import fs from 'fs';
import path from 'path';
import { createClient } from '@supabase/supabase-js';

// 1. Locate and parse .env file manually (avoids requiring npm dotenv)
const envPath = path.resolve(process.cwd(), '.env');
if (!fs.existsSync(envPath)) {
  console.error('❌ Error: No .env file found in project root!');
  console.log('Please copy .env.example to .env and fill in your Supabase credentials.');
  process.exit(1);
}

const envContent = fs.readFileSync(envPath, 'utf8');
const envVars = {};
envContent.split('\n').forEach(line => {
  const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
  if (match) {
    const key = match[1];
    let value = match[2] ? match[2].trim() : '';
    // Remove enclosing quotes if present
    if (value.startsWith('"') && value.endsWith('"')) value = value.slice(1, -1);
    if (value.startsWith("'") && value.endsWith("'")) value = value.slice(1, -1);
    envVars[key] = value;
  }
});

const supabaseUrl = envVars.VITE_SUPABASE_URL;
// Use SERVICE_ROLE_KEY if available (bypasses RLS for seeding), otherwise fallback to Anon Key
const supabaseKey = envVars.SUPABASE_SERVICE_ROLE_KEY || envVars.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey || supabaseUrl.includes('YOUR_SUPABASE_URL')) {
  console.error('❌ Error: Supabase keys not properly configured in .env!');
  console.log('Check VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
  process.exit(1);
}

console.log('🔌 Connecting to Supabase Cloud Instance:', supabaseUrl);
const supabase = createClient(supabaseUrl, supabaseKey);

// Data to insert (matching local mock arrays)
const MEMBERS = [
  { id: 'd1111111-1111-1111-1111-111111111111', full_name: 'Aiden "Cypher" Vance', email: 'aiden@cyberguild.org', current_xp: 1450, rank: 'Master Cyber Commander', role: 'hr' },
  { id: 'd2222222-2222-2222-2222-222222222222', full_name: 'Lyra "Pixel" Vance', email: 'lyra@cyberguild.org', current_xp: 950, rank: 'Gold Knight-I', role: 'member' },
  { id: 'd3333333-3333-3333-3333-333333333333', full_name: 'Neo "Glitch" Rivers', email: 'neo@cyberguild.org', current_xp: 620, rank: 'Silver Squire-II', role: 'member' },
  { id: 'd4444444-4444-4444-4444-444444444444', full_name: 'Ember "Daemon" Sparks', email: 'ember@cyberguild.org', current_xp: 0, rank: 'Bronze Initiate-I', role: 'member' },
  { id: 'd5555555-5555-5555-5555-555555555555', full_name: 'Zara "Spectrum" Chen', email: 'zara@cyberguild.org', current_xp: 450, rank: 'Silver Squire-I', role: 'member' },
  { id: 'd6666666-6666-6666-6666-666666666666', full_name: 'Marcus "Aegis" Stone', email: 'marcus@cyberguild.org', current_xp: 810, rank: 'Gold Knight-I', role: 'member' },
  { id: 'd7777777-7777-7777-7777-777777777777', full_name: 'Elena "Echo" Sterling', email: 'elena@cyberguild.org', current_xp: 150, rank: 'Bronze Initiate-I', role: 'member' },
  { id: 'd8888888-8888-8888-8888-888888888888', full_name: 'Devon "Vector" Cross', email: 'devon@cyberguild.org', current_xp: 510, rank: 'Silver Squire-I', role: 'member' },
  { id: 'd9999999-9999-9999-9999-999999999999', full_name: 'Kira "Nova" Vance', email: 'kira@cyberguild.org', current_xp: 1100, rank: 'Master Cyber Commander', role: 'hr' },
  { id: 'daaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', full_name: 'Tariq "Apex" Al-Jamil', email: 'tariq@cyberguild.org', current_xp: 290, rank: 'Bronze Initiate-II', role: 'member' }
];

const QUESTS = [
  { id: 'q1111111-1111-1111-1111-111111111111', title: 'Attend the General Assembly', description: 'Participate in the campus GA meeting this Friday and scan the portal check-in QR code.', points: 15, category: 'Community' },
  { id: 'q2222222-2222-2222-2222-222222222222', title: 'Marketing Social Campaign', description: 'Share the OrgPulse recruitment banner on your personal social feed and log 5 link clicks.', points: 25, category: 'Marketing' },
  { id: 'q3333333-3333-3333-3333-333333333333', title: 'Submit Pull Request', description: 'Submit an approved pull request solving a GitHub bug ticket on the main organization repository.', points: 50, category: 'Development' },
  { id: 'q4444444-4444-4444-4444-444444444444', title: 'Design Brand Guide Layout', description: 'Create a high-fidelity visual layout detailing font scales, neon color profiles, and logo placement styles.', points: 35, category: 'Design' }
];

const SUBMISSIONS = [
  { id: 's1111111-1111-1111-1111-111111111111', quest_id: 'q1111111-1111-1111-1111-111111111111', member_id: 'd2222222-2222-2222-2222-222222222222', status: 'approved', submitted_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 's2222222-2222-2222-2222-222222222222', quest_id: 'q2222222-2222-2222-2222-222222222222', member_id: 'd3333333-3333-3333-3333-333333333333', status: 'approved', submitted_at: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 's3333333-3333-3333-3333-333333333333', quest_id: 'q4444444-4444-4444-4444-444444444444', member_id: 'd5555555-5555-5555-5555-555555555555', status: 'approved', submitted_at: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 's4444444-4444-4444-4444-444444444444', quest_id: 'q3333333-3333-3333-3333-333333333333', member_id: 'd6666666-6666-6666-6666-666666666666', status: 'approved', submitted_at: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 's5555555-5555-5555-5555-555555555555', quest_id: 'q3333333-3333-3333-3333-333333333333', member_id: 'd8888888-8888-8888-8888-888888888888', status: 'approved', submitted_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 's6666666-6666-6666-6666-666666666666', quest_id: 'q1111111-1111-1111-1111-111111111111', member_id: 'daaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', status: 'approved', submitted_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 's7777777-7777-7777-7777-777777777777', quest_id: 'q1111111-1111-1111-1111-111111111111', member_id: 'd7777777-7777-7777-7777-777777777777', status: 'approved', submitted_at: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString() }
];

const SKILL_PROFILES = [
  { member_id: 'd1111111-1111-1111-1111-111111111111', skills_to_teach: ['Git', 'React', 'Supabase'], skills_to_learn: ['UI/UX Design', 'Next.js'] },
  { member_id: 'd2222222-2222-2222-2222-222222222222', skills_to_teach: ['Figma', 'UI/UX Design', 'CSS Gradients'], skills_to_learn: ['React', 'Git'] },
  { member_id: 'd3333333-3333-3333-3333-333333333333', skills_to_teach: ['Python', 'Flask', 'SQL'], skills_to_learn: ['Git', 'Tailwind CSS', 'Public Speaking'] },
  { member_id: 'd4444444-4444-4444-4444-444444444444', skills_to_teach: ['Public Speaking', 'Marketing'], skills_to_learn: ['Figma', 'React'] },
  { member_id: 'd5555555-5555-5555-5555-555555555555', skills_to_teach: ['UI/UX Design', 'Figma', 'Illustrator'], skills_to_learn: ['CSS Gradients', 'Tailwind CSS'] },
  { member_id: 'd6666666-6666-6666-6666-666666666666', skills_to_teach: ['Docker', 'AWS', 'Python', 'SQL'], skills_to_learn: ['React', 'Supabase'] },
  { member_id: 'd7777777-7777-7777-7777-777777777777', skills_to_teach: ['Public Relations', 'Technical Writing'], skills_to_learn: ['Git', 'Figma'] },
  { member_id: 'd8888888-8888-8888-8888-888888888888', skills_to_teach: ['React', 'Tailwind CSS', 'Vite'], skills_to_learn: ['SQL', 'Technical Writing'] },
  { member_id: 'd9999999-9999-9999-9999-999999999999', skills_to_teach: ['Project Management', 'Public Speaking'], skills_to_learn: ['UI/UX Design', 'React'] },
  { member_id: 'daaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', skills_to_teach: ['SQL', 'Data Structures', 'Python'], skills_to_learn: ['Vite', 'CSS Gradients'] }
];

const SUGGESTIONS = [
  { member_id: 'd2222222-2222-2222-2222-222222222222', title: 'Weekly Co-Working Hack Nights', content: 'We should host a weekly late-night Pizza & Co-working event in the campus lab. Perfect for project collaboration and learning git!', upvotes_count: 14 },
  { member_id: 'd3333333-3333-3333-3333-333333333333', title: 'Git Rebase Hands-on Workshop', content: 'A lot of newer recruits struggle with git merges. Let\'s organize a hands-on interactive workshop led by our senior members.', upvotes_count: 8 },
  { member_id: 'd6666666-6666-6666-6666-666666666666', title: 'Guild Capture The Flag (CTF) Night', content: 'Let\'s run a cybersecurity CTF game for the members to learn ethical hacking concepts. I can write the challenges.', upvotes_count: 18 }
];

async function runSeeder() {
  console.log('🚀 Seeding process initiated...');
  
  try {
    // 1. Seed members
    console.log('Seeding members...');
    const { error: mErr } = await supabase.from('members').upsert(MEMBERS, { onConflict: 'id' });
    if (mErr) throw mErr;
    
    // 2. Seed quests
    console.log('Seeding quests...');
    const { error: qErr } = await supabase.from('quests').upsert(QUESTS, { onConflict: 'id' });
    if (qErr) throw qErr;

    // 3. Seed submissions
    console.log('Seeding quest submissions...');
    const { error: sErr } = await supabase.from('quest_submissions').upsert(SUBMISSIONS, { onConflict: 'id' });
    if (sErr) throw sErr;

    // 4. Seed skill profiles
    console.log('Seeding skill profiles...');
    const { error: skErr } = await supabase.from('skill_profiles').upsert(SKILL_PROFILES, { onConflict: 'member_id' });
    if (skErr) throw skErr;

    // 5. Seed suggestions
    console.log('Seeding feedback posts...');
    const { error: sugErr } = await supabase.from('feedback_posts').upsert(SUGGESTIONS);
    if (sugErr) throw sugErr;

    console.log('🎉 Seeding successfully executed! 10 members and their activities are live on your Supabase Cloud.');
  } catch (err) {
    console.error('❌ Seeding failed with error:', err.message);
  }
}

runSeeder();
