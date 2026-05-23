import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase, isConfigured } from './supabaseClient';

const AppContext = createContext(null);

// XP to Rank Mapping Helper
export const calculateRank = (xp) => {
  if (xp >= 1000) return 'Master Cyber Commander';
  if (xp >= 800) return 'Gold Knight-I';
  if (xp >= 600) return 'Silver Squire-II';
  if (xp >= 400) return 'Silver Squire-I';
  if (xp >= 200) return 'Bronze Initiate-II';
  return 'Bronze Initiate-I';
};

export const AppProvider = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Track if database credentials are fully configured
  const [isDbConfigured, setIsDbConfigured] = useState(isConfigured);

  // Live Database States
  const [members, setMembers] = useState([]);
  const [quests, setQuests] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [skillProfiles, setSkillProfiles] = useState([]);
  const [feedbackPosts, setFeedbackPosts] = useState([]);

  // Active Session & User Profile from Supabase
  const [session, setSession] = useState(null);
  const [currentMember, setCurrentMember] = useState(null);

  // UI Toast helper
  const [toast, setToast] = useState(null);
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  // Auth observer - syncs public profile row dynamically on login
  useEffect(() => {
    if (!isDbConfigured || !supabase) {
      setAuthLoading(false);
      return;
    }

    // 1. Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) {
        syncProfileAndData(session.user.id);
      } else {
        setAuthLoading(false);
      }
    }).catch(err => {
      console.error('Error resolving session:', err);
      setAuthLoading(false);
    });

    // 2. Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) {
        syncProfileAndData(session.user.id);
      } else {
        setCurrentMember(null);
        setMembers([]);
        setQuests([]);
        setSubmissions([]);
        setSkillProfiles([]);
        setFeedbackPosts([]);
        setAuthLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, [isDbConfigured]);

  const syncProfileAndData = async (userId) => {
    setLoading(true);
    try {
      // Fetch currently authenticated member profile from public.members
      const { data: profile, error: pErr } = await supabase
        .from('members')
        .select('*')
        .eq('id', userId)
        .single();
      
      if (pErr) throw pErr;
      setCurrentMember(profile);

      // Now fetch all operational datasets
      await fetchRealData();
    } catch (err) {
      console.error('Error syncing profile session:', err.message);
      showToast('Profile sync failed. Ensure your account exists in the members table.', 'error');
    } finally {
      setAuthLoading(false);
      setLoading(false);
    }
  };

  const fetchRealData = async () => {
    try {
      // 1. Fetch Members
      const { data: mData, error: mErr } = await supabase
        .from('members')
        .select('*')
        .order('current_xp', { ascending: false });
      if (mErr) throw mErr;
      setMembers(mData || []);

      // 2. Fetch Quests
      const { data: qData, error: qErr } = await supabase
        .from('quests')
        .select('*')
        .order('created_at', { ascending: false });
      if (qErr) throw qErr;
      setQuests(qData || []);

      // 3. Fetch Submissions
      const { data: sData, error: sErr } = await supabase
        .from('quest_submissions')
        .select('*')
        .order('submitted_at', { ascending: false });
      if (sErr) throw sErr;
      setSubmissions(sData || []);

      // 4. Fetch Skill Profiles
      const { data: skData, error: skErr } = await supabase
        .from('skill_profiles')
        .select('*');
      if (skErr) throw skErr;
      setSkillProfiles(skData || []);

      // 5. Fetch Feedback Posts
      const { data: fData, error: fErr } = await supabase
        .from('feedback_posts')
        .select('*')
        .order('upvotes_count', { ascending: false });
      if (fErr) throw fErr;
      setFeedbackPosts(fData || []);

    } catch (err) {
      console.error('Database fetch failure:', err.message);
      setError(err.message);
    }
  };

  // ----------------------------------------------------
  // AUTHENTICATION INTERFACES (Strictly Supabase)
  // ----------------------------------------------------

  const signIn = async (email, password) => {
    if (!supabase) return { success: false, error: 'Database connection offline.' };
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      showToast('Access link verified! Loading session...', 'success');
      return { success: true };
    } catch (err) {
      showToast(err.message, 'error');
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (email, password, fullName, role = 'member') => {
    if (!supabase) return { success: false, error: 'Database connection offline.' };
    setLoading(true);
    try {
      // 1. Sign up user via Auth
      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) throw error;

      if (data.user) {
        // 2. Create the associated profile row in public.members
        const { error: pErr } = await supabase
          .from('members')
          .insert([{
            id: data.user.id,
            full_name: fullName,
            email: email,
            role: role,
            current_xp: 0,
            rank: 'Bronze Initiate-I'
          }]);
        if (pErr) throw pErr;

        // 3. Provision a blank skill profile record
        const { error: skErr } = await supabase
          .from('skill_profiles')
          .insert([{
            member_id: data.user.id,
            skills_to_teach: [],
            skills_to_learn: []
          }]);
        if (skErr) throw skErr;

        showToast('Registry created successfully! Establishing access...', 'success');
        return { success: true };
      }
    } catch (err) {
      showToast(err.message, 'error');
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    if (!supabase) return;
    setLoading(true);
    try {
      await supabase.auth.signOut();
      setSession(null);
      setCurrentMember(null);
      showToast('Session de-authorized safely.', 'warning');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  // ----------------------------------------------------
  // MUTATION ACTIONS (Exclusively Supabase Cloud)
  // ----------------------------------------------------

  // Submit a Quest
  const submitQuest = async (questId, notes) => {
    if (!currentMember) return false;
    const newSub = {
      quest_id: questId,
      member_id: currentMember.id,
      status: 'pending',
      submission_notes: notes || 'No verification notes provided.',
      submitted_at: new Date().toISOString()
    };

    try {
      const { data, error } = await supabase
        .from('quest_submissions')
        .insert([newSub])
        .select();
      if (error) throw error;
      
      if (data) {
        setSubmissions(prev => [data[0], ...prev]);
        showToast('Claim log transmitted! Awaiting HR audit verification.', 'success');
        return true;
      }
    } catch (err) {
      showToast(err.message, 'error');
      return false;
    }
  };

  // Approve Quest Submission (HR Action)
  const approveSubmission = async (submissionId) => {
    const sub = submissions.find(s => s.id === submissionId);
    if (!sub) return;

    const quest = quests.find(q => q.id === sub.quest_id);
    const member = members.find(m => m.id === sub.member_id);
    if (!quest || !member) return;

    const addedXp = quest.points;
    const newXp = member.current_xp + addedXp;
    const newRank = calculateRank(newXp);

    try {
      // 1. Update submission status to approved
      const { error: subErr } = await supabase
        .from('quest_submissions')
        .update({ status: 'approved' })
        .eq('id', submissionId);
      if (subErr) throw subErr;

      // 2. Update Member XP & Rank on public.members
      const { error: memErr } = await supabase
        .from('members')
        .update({ current_xp: newXp, rank: newRank })
        .eq('id', sub.member_id);
      if (memErr) throw memErr;

      // Update local React state to reflect changes instantly
      setSubmissions(prev => prev.map(s => s.id === submissionId ? { ...s, status: 'approved' } : s));
      setMembers(prev => prev.map(m => m.id === sub.member_id ? { ...m, current_xp: newXp, rank: newRank } : m));
      
      // If we approved our own submission, update the current member state
      if (sub.member_id === currentMember.id) {
        setCurrentMember(prev => ({ ...prev, current_xp: newXp, rank: newRank }));
      }

      showToast(`Approved! Awarded +${addedXp} XP to ${member.full_name}.`, 'success');
      return true;
    } catch (err) {
      showToast(err.message, 'error');
      return false;
    }
  };

  // Reject Quest Submission (HR Action)
  const rejectSubmission = async (submissionId) => {
    try {
      const { error } = await supabase
        .from('quest_submissions')
        .update({ status: 'rejected' })
        .eq('id', submissionId);
      if (error) throw error;

      setSubmissions(prev => prev.map(s => s.id === submissionId ? { ...s, status: 'rejected' } : s));
      showToast('Quest submission denied.', 'warning');
      return true;
    } catch (err) {
      showToast(err.message, 'error');
      return false;
    }
  };

  // Create a new Suggestion Post
  const submitFeedbackPost = async (title, content, isAnonymous) => {
    if (!currentMember) return false;
    const newPost = {
      title,
      content,
      member_id: isAnonymous ? null : currentMember.id,
      upvotes_count: 0,
      created_at: new Date().toISOString()
    };

    try {
      const { data, error } = await supabase
        .from('feedback_posts')
        .insert([newPost])
        .select();
      if (error) throw error;
      
      if (data) {
        setFeedbackPosts(prev => [data[0], ...prev]);
        showToast('Suggestion added to the Town Hall Board!', 'success');
        return true;
      }
    } catch (err) {
      showToast(err.message, 'error');
      return false;
    }
  };

  // Upvote Suggestion Post
  const upvoteFeedbackPost = async (postId) => {
    const targetPost = feedbackPosts.find(p => p.id === postId);
    if (!targetPost) return;
    const nextVotes = targetPost.upvotes_count + 1;

    try {
      const { error } = await supabase
        .from('feedback_posts')
        .update({ upvotes_count: nextVotes })
        .eq('id', postId);
      if (error) throw error;

      setFeedbackPosts(prev => prev.map(p => p.id === postId ? { ...p, upvotes_count: nextVotes } : p));
      showToast('Upvote recorded in cloud registry!', 'success');
      return true;
    } catch (err) {
      showToast(err.message, 'error');
      return false;
    }
  };

  // Update Skill Profile
  const updateSkillProfile = async (skillsToTeach, skillsToLearn) => {
    if (!currentMember) return false;
    try {
      const profile = skillProfiles.find(sp => sp.member_id === currentMember.id);
      
      if (profile) {
        const { error } = await supabase
          .from('skill_profiles')
          .update({ skills_to_teach: skillsToTeach, skills_to_learn: skillsToLearn })
          .eq('member_id', currentMember.id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('skill_profiles')
          .insert([{ member_id: currentMember.id, skills_to_teach: skillsToTeach, skills_to_learn: skillsToLearn }]);
        if (error) throw error;
      }

      // Sync local profiles state
      setSkillProfiles(prev => {
        const exists = prev.some(sp => sp.member_id === currentMember.id);
        if (exists) {
          return prev.map(sp => sp.member_id === currentMember.id ? { ...sp, skills_to_teach: skillsToTeach, skills_to_learn: skillsToLearn } : sp);
        } else {
          return [...prev, { id: `sp-${Date.now()}`, member_id: currentMember.id, skills_to_teach: skillsToTeach, skills_to_learn: skillsToLearn }];
        }
      });

      showToast('Skill Matrix settings updated on Supabase!', 'success');
      return true;
    } catch (err) {
      showToast(err.message, 'error');
      return false;
    }
  };

  const checkIsAtRisk = (memberId) => {
    const fourteenDaysAgo = Date.now() - 14 * 24 * 60 * 60 * 1000;
    const memberApprovedSubs = submissions.filter(s => 
      s.member_id === memberId && 
      s.status === 'approved' && 
      new Date(s.submitted_at).getTime() >= fourteenDaysAgo
    );
    return memberApprovedSubs.length === 0;
  };

  return (
    <AppContext.Provider value={{
      loading,
      authLoading,
      error,
      isDbConfigured,
      members,
      quests,
      submissions,
      skillProfiles,
      feedbackPosts,
      currentMember,
      session,
      signIn,
      signUp,
      signOut,
      submitQuest,
      approveSubmission,
      rejectSubmission,
      submitFeedbackPost,
      upvoteFeedbackPost,
      updateSkillProfile,
      checkIsAtRisk,
      toast,
      showToast
    }}>
      {children}
      
      {toast && (
        <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-lg border shadow-2xl transition-all duration-300 font-orbitron text-xs animate-slide-in ${
          toast.type === 'success' 
            ? 'bg-cyan-950/90 border-cyan-500 text-cyan-400 shadow-cyan-500/10' 
            : toast.type === 'warning'
            ? 'bg-amber-950/90 border-amber-500 text-amber-400 shadow-amber-500/10'
            : 'bg-red-950/90 border-red-500 text-red-400 shadow-red-500/10'
        }`}>
          <div className={`w-2 h-2 rounded-full animate-ping ${
            toast.type === 'success' ? 'bg-cyan-400' : toast.type === 'warning' ? 'bg-amber-400' : 'bg-red-400'
          }`} />
          <span>{toast.message}</span>
        </div>
      )}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
