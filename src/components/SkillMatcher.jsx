import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { Search, Mail, Filter, Edit, Save, BookOpen, Check } from 'lucide-react';

const COMMON_SKILLS = [
  'React', 'Vue', 'Next.js', 'Tailwind CSS', 'CSS Gradients', 
  'Git', 'GitHub', 'Python', 'Flask', 'SQL', 'Supabase',
  'UI/UX Design', 'Figma', 'Illustrator', 'Public Speaking', 
  'Marketing', 'Technical Writing', 'Data Structures'
];

export default function SkillMatcher() {
  const { members, skillProfiles, currentMember, updateSkillProfile, showToast } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTeachFilter, setSelectedTeachFilter] = useState('');
  const [selectedLearnFilter, setSelectedLearnFilter] = useState('');
  const [isEditingOwnProfile, setIsEditingOwnProfile] = useState(false);

  // Load current user's profile details
  const myProfile = skillProfiles.find(sp => sp.member_id === currentMember.id) || {
    skills_to_teach: [],
    skills_to_learn: []
  };

  const [teachInput, setTeachInput] = useState(myProfile.skills_to_teach);
  const [learnInput, setLearnInput] = useState(myProfile.skills_to_learn);

  const handleToggleTeachSkill = (skill) => {
    if (teachInput.includes(skill)) {
      setTeachInput(prev => prev.filter(s => s !== skill));
    } else {
      setTeachInput(prev => [...prev, skill]);
    }
  };

  const handleToggleLearnSkill = (skill) => {
    if (learnInput.includes(skill)) {
      setLearnInput(prev => prev.filter(s => s !== skill));
    } else {
      setLearnInput(prev => [...prev, skill]);
    }
  };

  const handleSaveProfile = async () => {
    const success = await updateSkillProfile(teachInput, learnInput);
    if (success) {
      setIsEditingOwnProfile(false);
    }
  };

  const handleConnect = (member, skill) => {
    const subject = `⚡ [OrgPulse Peer Connection] Let's share some skills!`;
    const body = `Hi ${member.full_name.split(' ')[0]},\n\n` +
      `I saw your skill profile on OrgPulse! I'm interested in connecting regarding ${skill || 'your skills'}.\n\n` +
      `I would love to learn more or share what I know. Let's find some time to sync up!\n\n` +
      `Best,\n` +
      `${currentMember.full_name}`;

    const mailtoUrl = `mailto:${member.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
    showToast(`Connecting with ${member.full_name} via mail!`, 'success');
  };

  // Compile directory list matching member profiles with their skill records
  const directory = members.map(m => {
    const sp = skillProfiles.find(profile => profile.member_id === m.id) || {
      skills_to_teach: [],
      skills_to_learn: []
    };
    return {
      member: m,
      skills_to_teach: sp.skills_to_teach,
      skills_to_learn: sp.skills_to_learn
    };
  });

  // Filter directory list
  const filteredDirectory = directory.filter(entry => {
    // 1. Search Query
    const nameMatch = entry.member.full_name.toLowerCase().includes(searchQuery.toLowerCase());
    const teachMatch = entry.skills_to_teach.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    const learnMatch = entry.skills_to_learn.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    const queryMatches = nameMatch || teachMatch || learnMatch;

    // 2. Teach Skill Filter
    const matchesTeachFilter = selectedTeachFilter === '' || entry.skills_to_teach.includes(selectedTeachFilter);

    // 3. Learn Skill Filter
    const matchesLearnFilter = selectedLearnFilter === '' || entry.skills_to_learn.includes(selectedLearnFilter);

    return queryMatches && matchesTeachFilter && matchesLearnFilter;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-lg font-bold font-orbitron tracking-wider flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-violet-400" />
            Peer Skill Matcher Directory
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Discover peer mentors, teach skills, and bridge engagement gaps across the guild.
          </p>
        </div>

        {/* Edit Own Profile Toggle Button */}
        <button
          onClick={() => {
            setTeachInput(myProfile.skills_to_teach);
            setLearnInput(myProfile.skills_to_learn);
            setIsEditingOwnProfile(!isEditingOwnProfile);
          }}
          className={`cyber-button-ghost inline-flex items-center gap-1.5 ${
            isEditingOwnProfile ? 'bg-violet-950 border-violet-500 text-violet-300' : ''
          }`}
        >
          <Edit className="w-3.5 h-3.5" />
          {isEditingOwnProfile ? 'Close Editor' : 'Update My Skill Profile'}
        </button>
      </div>

      {/* OWN SKILL PROFILE CONSOLE PANEL */}
      {isEditingOwnProfile && (
        <div className="cyber-panel p-6 bg-slate-800/60 border border-violet-500/30 animate-slide-in relative">
          <div className="absolute top-0 left-0 w-full h-[3px] bg-violet-500" />
          
          <h3 className="font-bold text-slate-100 flex items-center gap-2 mb-4">
            🛡️ Skill Matrix Profiler
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Skills to Teach */}
            <div className="space-y-3">
              <label className="block text-xs font-orbitron font-medium text-slate-400">
                Skills I can Teach (Select skills)
              </label>
              <div className="flex flex-wrap gap-1.5 max-h-48 overflow-y-auto p-3 bg-slate-900/60 border border-slate-700/50 rounded-lg">
                {COMMON_SKILLS.map(skill => {
                  const active = teachInput.includes(skill);
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => handleToggleTeachSkill(skill)}
                      className={`text-[10px] font-mono px-2 py-1 rounded transition-colors ${
                        active 
                          ? 'bg-cyan-950 border border-cyan-500 text-cyan-400' 
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-400 border border-slate-700'
                      }`}
                    >
                      {skill} {active && '✓'}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Skills to Learn */}
            <div className="space-y-3">
              <label className="block text-xs font-orbitron font-medium text-slate-400">
                Skills I want to Learn (Select skills)
              </label>
              <div className="flex flex-wrap gap-1.5 max-h-48 overflow-y-auto p-3 bg-slate-900/60 border border-slate-700/50 rounded-lg">
                {COMMON_SKILLS.map(skill => {
                  const active = learnInput.includes(skill);
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => handleToggleLearnSkill(skill)}
                      className={`text-[10px] font-mono px-2 py-1 rounded transition-colors ${
                        active 
                          ? 'bg-violet-950 border border-violet-500 text-violet-400' 
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-400 border border-slate-700'
                      }`}
                    >
                      {skill} {active && '✓'}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-700/40 flex justify-end gap-3">
            <button
              onClick={() => setIsEditingOwnProfile(false)}
              className="cyber-button-ghost"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveProfile}
              className="cyber-button-violet inline-flex items-center gap-1.5"
            >
              <Save className="w-4 h-4" />
              Save Matrix Settings
            </button>
          </div>
        </div>
      )}

      {/* FILTER & SEARCH PANEL */}
      <div className="cyber-panel p-4 bg-slate-800/30 border border-slate-700/60 flex flex-col md:flex-row gap-4 items-center justify-between">
        
        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 pointer-events-none">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Search by name or specific skill..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-4 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-violet-500"
          />
        </div>

        {/* Dropdown Filters */}
        <div className="flex flex-wrap gap-3 w-full md:w-auto justify-end">
          
          <div className="flex items-center gap-2">
            <Filter className="w-3.5 h-3.5 text-cyan-400" />
            <select
              value={selectedTeachFilter}
              onChange={(e) => setSelectedTeachFilter(e.target.value)}
              className="bg-slate-900 border border-slate-700 text-slate-300 text-xs px-2 py-1.5 rounded focus:outline-none focus:border-cyan-500"
            >
              <option value="">Filter by Teach Skill</option>
              {COMMON_SKILLS.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-3.5 h-3.5 text-violet-400" />
            <select
              value={selectedLearnFilter}
              onChange={(e) => setSelectedLearnFilter(e.target.value)}
              className="bg-slate-900 border border-slate-700 text-slate-300 text-xs px-2 py-1.5 rounded focus:outline-none focus:border-violet-500"
            >
              <option value="">Filter by Learn Skill</option>
              {COMMON_SKILLS.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

        </div>

      </div>

      {/* MATCH DIRECTORY GRID */}
      {filteredDirectory.length === 0 ? (
        <div className="text-center py-16 text-slate-500 bg-slate-800/10 rounded-xl border border-slate-800 font-mono text-xs">
          No matches found for the active search criteria. Try a different search!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDirectory.map((entry) => {
            const { member, skills_to_teach, skills_to_learn } = entry;
            const isMe = member.id === currentMember.id;
            const lvl = Math.floor(member.current_xp / 200) + 1;
            
            return (
              <div 
                key={member.id} 
                className={`cyber-panel p-5 bg-gradient-to-b from-[#1E293B] to-[#131B2A] flex flex-col justify-between hover:scale-[1.02] ${
                  isMe ? 'border-violet-500/50 shadow-violet-500/5' : ''
                }`}
              >
                <div>
                  {/* Card Header Profile Details */}
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center font-orbitron text-base font-bold text-violet-400">
                      {member.full_name.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-50 text-sm flex items-center gap-1.5">
                        {member.full_name}
                        {isMe && (
                          <span className="text-[8px] bg-violet-600 font-orbitron font-extrabold uppercase px-1 rounded">
                            You
                          </span>
                        )}
                      </h4>
                      <p className="text-[10px] font-orbitron text-slate-400 mt-0.5">
                        LVL {lvl} • {member.rank}
                      </p>
                    </div>
                  </div>

                  {/* Skills to Teach (Cyan) */}
                  <div className="space-y-1.5 mb-4">
                    <span className="text-[9px] font-orbitron font-extrabold uppercase text-cyan-400 tracking-wider block">
                      Can Teach
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {skills_to_teach.length === 0 ? (
                        <span className="text-[10px] font-mono text-slate-500 italic">No skills listed yet</span>
                      ) : (
                        skills_to_teach.map(s => (
                          <button
                            key={s}
                            onClick={() => handleConnect(member, s)}
                            className="text-[9px] font-mono font-semibold px-2 py-0.5 rounded bg-cyan-950/40 text-cyan-300 border border-cyan-900/30 hover:border-cyan-500 transition-colors"
                          >
                            {s}
                          </button>
                        ))
                      )}
                    </div>
                  </div>

                  {/* Skills to Learn (Violet) */}
                  <div className="space-y-1.5 mb-5">
                    <span className="text-[9px] font-orbitron font-extrabold uppercase text-violet-400 tracking-wider block">
                      Wants to Learn
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {skills_to_learn.length === 0 ? (
                        <span className="text-[10px] font-mono text-slate-500 italic">No goals listed yet</span>
                      ) : (
                        skills_to_learn.map(s => (
                          <span 
                            key={s} 
                            className="text-[9px] font-mono px-2 py-0.5 rounded bg-violet-950/40 text-violet-300 border border-violet-900/30"
                          >
                            {s}
                          </span>
                        ))
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Action Connector */}
                <div className="pt-3 border-t border-slate-700/30 flex justify-end">
                  {isMe ? (
                    <span className="text-[10px] font-orbitron text-slate-500 italic">Your public bio card</span>
                  ) : (
                    <button
                      onClick={() => handleConnect(member, null)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-slate-50 border border-slate-700 rounded-lg text-xs font-orbitron transition-all active:scale-95"
                    >
                      <Mail className="w-3.5 h-3.5 text-slate-400" />
                      Connect via Mail
                    </button>
                  )}
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
