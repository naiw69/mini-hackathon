-- =========================================================================
-- OrgPulse Database Schema - "Cyber Guild" Gamification System
-- Copy and paste this script directly into your Supabase SQL Editor.
-- =========================================================================

-- Enable UUID generation extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Create Members Table
CREATE TABLE public.members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    current_xp INTEGER DEFAULT 0 CHECK (current_xp >= 0),
    rank VARCHAR(100) DEFAULT 'Bronze Initiate-I' NOT NULL,
    role VARCHAR(50) DEFAULT 'member' CHECK (role IN ('member', 'hr', 'admin')) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Index to speed up leaderboard ranking queries
CREATE INDEX IF NOT EXISTS idx_members_current_xp ON public.members (current_xp DESC);

-- 2. Create Quests Table
CREATE TABLE public.quests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    points INTEGER DEFAULT 0 CHECK (points >= 0),
    category VARCHAR(100) NOT NULL, -- e.g., 'Marketing', 'Development', 'Design', 'Community', 'Operations'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 3. Create Quest Submissions Table
CREATE TABLE public.quest_submissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    quest_id UUID REFERENCES public.quests(id) ON DELETE CASCADE NOT NULL,
    member_id UUID REFERENCES public.members(id) ON DELETE CASCADE NOT NULL,
    status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')) NOT NULL,
    submission_notes TEXT DEFAULT 'I completed the task and logged my hours.', -- Stores actual proof notes submitted by the student!
    submitted_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Index to optimize HR pulse analytic computations (14-day window for ghosting)
CREATE INDEX IF NOT EXISTS idx_quest_submissions_member_date ON public.quest_submissions (member_id, submitted_at DESC);

-- 4. Create Skill Profiles Table
CREATE TABLE public.skill_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    member_id UUID REFERENCES public.members(id) ON DELETE CASCADE UNIQUE NOT NULL,
    skills_to_teach TEXT[] DEFAULT '{}'::TEXT[] NOT NULL,
    skills_to_learn TEXT[] DEFAULT '{}'::TEXT[] NOT NULL
);

-- 5. Create Feedback Posts Table
CREATE TABLE public.feedback_posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    member_id UUID REFERENCES public.members(id) ON DELETE CASCADE NOT NULL,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    upvotes_count INTEGER DEFAULT 0 CHECK (upvotes_count >= 0),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- =========================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =========================================================================

-- Enable RLS on all operational tables
ALTER TABLE public.members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quest_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skill_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.feedback_posts ENABLE ROW LEVEL SECURITY;

-- 1. members Table Policies
CREATE POLICY "Allow public read access to members profiles" ON public.members 
    FOR SELECT USING (true);

CREATE POLICY "Allow users and HR to update profiles" ON public.members 
    FOR UPDATE USING (
        auth.uid() = id 
        OR EXISTS (
            SELECT 1 FROM public.members 
            WHERE members.id = auth.uid() AND members.role = 'hr'
        )
    );

-- 2. quests Table Policies
CREATE POLICY "Allow public read access to all quests" ON public.quests 
    FOR SELECT USING (true);

CREATE POLICY "Allow HR and Admins to manage quests" ON public.quests 
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.members 
            WHERE id = auth.uid() AND (role = 'hr' OR role = 'admin')
        )
    );

-- 3. quest_submissions Table Policies
CREATE POLICY "Allow public read access to submissions" ON public.quest_submissions 
    FOR SELECT USING (true);

CREATE POLICY "Allow authenticated members to create submissions" ON public.quest_submissions 
    FOR INSERT WITH CHECK (auth.uid() = member_id);

CREATE POLICY "Allow HR and Admins to approve/reject submissions" ON public.quest_submissions 
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM public.members 
            WHERE id = auth.uid() AND (role = 'hr' OR role = 'admin')
        )
    );

-- 4. skill_profiles Table Policies
CREATE POLICY "Allow public read access to skill profiles" ON public.skill_profiles 
    FOR SELECT USING (true);

CREATE POLICY "Allow members to fully manage their own skill profiles" ON public.skill_profiles 
    FOR ALL USING (auth.uid() = member_id);

-- 5. feedback_posts Table Policies
CREATE POLICY "Allow public read access to feedback posts" ON public.feedback_posts 
    FOR SELECT USING (true);

CREATE POLICY "Allow members to insert feedback posts" ON public.feedback_posts 
    FOR INSERT WITH CHECK (auth.uid() = member_id);

-- Enable voting up from the client side for any authenticated user
CREATE POLICY "Allow all members to upvote suggestions" ON public.feedback_posts 
    FOR UPDATE USING (true);


-- =========================================================================
-- INITIAL SEED DATA (10 Members & Associated Activities)
-- =========================================================================

-- Seed 10 Members
INSERT INTO public.members (id, full_name, email, current_xp, rank, role) VALUES
('d1111111-1111-1111-1111-111111111111', 'Aiden "Cypher" Vance', 'aiden@cyberguild.org', 1450, 'Master Cyber Commander', 'hr'),
('d2222222-2222-2222-2222-222222222222', 'Lyra "Pixel" Vance', 'lyra@cyberguild.org', 950, 'Gold Knight-I', 'member'),
('d3333333-3333-3333-3333-333333333333', 'Neo "Glitch" Rivers', 'neo@cyberguild.org', 620, 'Silver Squire-II', 'member'),
('d4444444-4444-4444-4444-444444444444', 'Ember "Daemon" Sparks', 'ember@cyberguild.org', 0, 'Bronze Initiate-I', 'member'), -- Ghosting Risk (0 XP, no activity)
('d5555555-5555-5555-5555-555555555555', 'Zara "Spectrum" Chen', 'zara@cyberguild.org', 450, 'Silver Squire-I', 'member'),
('d6666666-6666-6666-6666-666666666666', 'Marcus "Aegis" Stone', 'marcus@cyberguild.org', 810, 'Gold Knight-I', 'member'),
('d7777777-7777-7777-7777-777777777777', 'Elena "Echo" Sterling', 'elena@cyberguild.org', 150, 'Bronze Initiate-I', 'member'), -- Ghosting Risk (Old activity, none in 14 days)
('d8888888-8888-8888-8888-888888888888', 'Devon "Vector" Cross', 'devon@cyberguild.org', 510, 'Silver Squire-I', 'member'),
('d9999999-9999-9999-9999-999999999999', 'Kira "Nova" Vance', 'kira@cyberguild.org', 1100, 'Master Cyber Commander', 'hr'),
('daaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Tariq "Apex" Al-Jamil', 'tariq@cyberguild.org', 290, 'Bronze Initiate-II', 'member')
ON CONFLICT (id) DO NOTHING;

-- Seed Quests
INSERT INTO public.quests (id, title, description, points, category) VALUES
('q1111111-1111-1111-1111-111111111111', 'Attend General Assembly', 'Participate in the GA on Friday and scan the secret check-in portal QR code.', 15, 'Community'),
('q2222222-2222-2222-2222-222222222222', 'Marketing Blitz Campaign', 'Share the recruitment banner on your personal social feeds and log 5 link shares.', 25, 'Marketing'),
('q3333333-3333-3333-3333-333333333333', 'Submit Pull Request', 'Submit an approved PR resolving a GitHub bug ticket on the main organization repository.', 50, 'Development'),
('q4444444-4444-4444-4444-444444444444', 'Design Brand Guide', 'Draft a high-fidelity color profile, style elements, and typographic design layout.', 35, 'Design')
ON CONFLICT (id) DO NOTHING;

-- Seed Quest Submissions (Approved within last 14 days, and older records)
INSERT INTO public.quest_submissions (id, quest_id, member_id, status, submission_notes, submitted_at) VALUES
-- Lyra active 5 days ago
('s1111111-1111-1111-1111-111111111111', 'q1111111-1111-1111-1111-111111111111', 'd2222222-2222-2222-2222-222222222222', 'approved', 'Participated in the general assembly and scanned check-in QR code.', NOW() - INTERVAL '5 days'),
-- Neo active 8 days ago
('s2222222-2222-2222-2222-222222222222', 'q2222222-2222-2222-2222-222222222222', 'd3333333-3333-3333-3333-333333333333', 'approved', 'Shared marketing banner on my personal IG and Twitter feeds.', NOW() - INTERVAL '8 days'),
-- Zara active 4 days ago
('s3333333-3333-3333-3333-333333333333', 'q4444444-4444-4444-4444-444444444444', 'd5555555-5555-5555-5555-555555555555', 'approved', 'Drafted brand guide colors and typography styles on Figma.', NOW() - INTERVAL '4 days'),
-- Marcus active 10 days ago
('s4444444-4444-4444-4444-444444444444', 'q3333333-3333-3333-3333-333333333333', 'd6666666-6666-6666-6666-666666666666', 'approved', 'PR #20 approved, merged git branches to main production repository.', NOW() - INTERVAL '10 days'),
-- Devon active 3 days ago
('s5555555-5555-5555-5555-555555555555', 'q3333333-3333-3333-3333-333333333333', 'd8888888-8888-8888-8888-888888888888', 'approved', 'Resolved CSS responsive alignment issue and committed to dev.', NOW() - INTERVAL '3 days'),
-- Tariq active 2 days ago
('s6666666-6666-6666-6666-666666666666', 'q1111111-1111-1111-1111-111111111111', 'daaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'approved', 'Logged GA check-in code.', NOW() - INTERVAL '2 days'),
-- Elena active 20 days ago (Old submission - no approved ones in last 14 days, placing her at risk!)
('s7777777-7777-7777-7777-777777777777', 'q1111111-1111-1111-1111-111111111111', 'd7777777-7777-7777-7777-777777777777', 'approved', 'Attended GA check-in.', NOW() - INTERVAL '20 days')
ON CONFLICT (id) DO NOTHING;

-- Seed Skill Profiles
INSERT INTO public.skill_profiles (member_id, skills_to_teach, skills_to_learn) VALUES
('d1111111-1111-1111-1111-111111111111', ARRAY['Git', 'React', 'Supabase'], ARRAY['UI/UX Design', 'Next.js']),
('d2222222-2222-2222-2222-222222222222', ARRAY['Figma', 'UI/UX Design', 'CSS Gradients'], ARRAY['React', 'Git']),
('d3333333-3333-3333-3333-333333333333', ARRAY['Python', 'Flask', 'SQL'], ARRAY['Git', 'Tailwind CSS', 'Public Speaking']),
('d4444444-4444-4444-4444-444444444444', ARRAY['Public Speaking', 'Marketing'], ARRAY['Figma', 'React']),
('d5555555-5555-5555-5555-555555555555', ARRAY['UI/UX Design', 'Figma', 'Illustrator'], ARRAY['CSS Gradients', 'Tailwind CSS']),
('d6666666-6666-6666-6666-666666666666', ARRAY['Docker', 'AWS', 'Python', 'SQL'], ARRAY['React', 'Supabase']),
('d7777777-7777-7777-7777-777777777777', ARRAY['Public Relations', 'Technical Writing'], ARRAY['Git', 'Figma']),
('d8888888-8888-8888-8888-888888888888', ARRAY['React', 'Tailwind CSS', 'Vite'], ARRAY['SQL', 'Technical Writing']),
('d9999999-9999-9999-9999-999999999999', ARRAY['Project Management', 'Public Speaking'], ARRAY['UI/UX Design', 'React']),
('daaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', ARRAY['SQL', 'Data Structures', 'Python'], ARRAY['Vite', 'CSS Gradients'])
ON CONFLICT (member_id) DO NOTHING;

-- Seed Feedback/Suggestions
INSERT INTO public.feedback_posts (id, member_id, title, content, upvotes_count) VALUES
('f1111111-1111-1111-1111-111111111111', 'd2222222-2222-2222-2222-222222222222', 'Weekly Hack Nights', 'We should host a weekly late-night Pizza & Co-working event in the campus lab. Perfect for project collaboration.', 14),
('f2222222-2222-2222-2222-222222222222', 'd3333333-3333-3333-3333-333333333333', 'Git Rebase Workshop', 'A lot of newer recruits struggle with Git merges. Let''s organize a hands-on interactive workshop.', 8),
('f3333333-3333-3333-3333-333333333333', 'd6666666-6666-6666-6666-666666666666', 'Guild Capture The Flag (CTF) Night', 'Let''s run a cybersecurity CTF game for the members to learn ethical hacking concepts. I can write the challenges.', 18)
ON CONFLICT (id) DO NOTHING;
