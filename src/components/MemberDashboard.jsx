import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { Trophy, Award, Zap, CheckCircle2, ChevronRight, Play, Terminal, HelpCircle } from 'lucide-react';

export default function MemberDashboard() {
  const { currentMember, quests, submissions, submitQuest, members } = useApp();
  const [selectedQuest, setSelectedQuest] = useState(null);
  const [submissionNotes, setSubmissionNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Gamification formulas
  const xp = currentMember.current_xp;
  const level = Math.floor(xp / 200) + 1;
  const levelXp = xp % 200;
  const progressPercent = Math.min((levelXp / 200) * 100, 100);

  // Sorting members for leaderboard
  const sortedLeaderboard = [...members].sort((a, b) => b.current_xp - a.current_xp);

  // Find if user already has a pending or approved submission for a quest
  const getQuestStatus = (questId) => {
    const sub = submissions.find(s => s.quest_id === questId && s.member_id === currentMember.id);
    return sub ? sub.status : null;
  };

  const handleQuestSubmit = async (e) => {
    e.preventDefault();
    if (!selectedQuest) return;
    setSubmitting(true);
    const success = await submitQuest(selectedQuest.id, submissionNotes);
    if (success) {
      setSubmissionNotes('');
      setSelectedQuest(null);
    }
    setSubmitting(false);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 animate-fade-in">
      
      {/* COLUMN 1 & 2: User HUD and Quest Deck */}
      <div className="xl:col-span-2 space-y-6">
        
        {/* GAMER HUD (Member Profile Card) */}
        <div className="cyber-panel cyber-glow-violet p-6 bg-gradient-to-br from-[#1E293B] to-[#151D30]">
          <div className="absolute top-0 right-0 w-24 h-24 bg-violet-500/5 blur-2xl rounded-full pointer-events-none" />
          
          <div className="flex flex-col sm:flex-row items-center gap-6">
            {/* Gamified Avatar Block */}
            <div className="relative">
              <div className="w-20 h-20 rounded-xl bg-slate-800 border-2 border-violet-500 flex items-center justify-center font-orbitron text-2xl font-black text-violet-400 shadow-[0_0_15px_rgba(139,92,246,0.2)]">
                {currentMember.full_name.substring(0, 2).toUpperCase()}
              </div>
              <div className="absolute -bottom-2 -right-2 bg-violet-600 border border-violet-400 text-white text-xs font-orbitron px-2 py-0.5 rounded-md font-bold shadow-md">
                LVL {level}
              </div>
            </div>

            {/* Profile Info & XP Meter */}
            <div className="flex-1 w-full text-center sm:text-left">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="text-xl font-bold flex items-center justify-center sm:justify-start gap-2">
                    {currentMember.full_name}
                    <span className="text-xs bg-slate-700/80 px-2 py-1 rounded text-violet-400 border border-violet-500/20 font-mono font-medium">
                      {currentMember.role.toUpperCase()}
                    </span>
                  </h2>
                  <p className="text-sm text-slate-400 font-orbitron font-medium tracking-wider mt-1 text-cyan-400">
                    Rank: {currentMember.rank}
                  </p>
                </div>
                <div className="text-xs font-mono bg-cyan-950/40 text-cyan-400 border border-cyan-800/30 px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5 self-center">
                  <Zap className="w-3.5 h-3.5 fill-cyan-400" />
                  <span>{xp} Total XP</span>
                </div>
              </div>

              {/* XP Progress Bar */}
              <div className="mt-5">
                <div className="flex justify-between text-xs font-mono text-slate-400 mb-1.5">
                  <span>{levelXp} / 200 XP</span>
                  <span>{Math.round(progressPercent)}% to LVL {level + 1}</span>
                </div>
                <div className="w-full h-3 bg-slate-900 border border-slate-700/50 rounded-full overflow-hidden p-0.5">
                  <div 
                    className="h-full bg-gradient-to-r from-violet-600 via-violet-500 to-cyan-400 rounded-full transition-all duration-500 ease-out shadow-[0_0_8px_rgba(139,92,246,0.6)]"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* User Badges Collection */}
          <div className="mt-6 pt-5 border-t border-slate-700/40">
            <h3 className="text-xs font-orbitron font-semibold tracking-widest text-slate-400 uppercase mb-3">Earned Achievements</h3>
            <div className="flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs bg-slate-800 border border-amber-500/30 text-amber-300 px-2.5 py-1 rounded-md font-medium">
                🛡️ <span className="font-orbitron font-bold">Founding Pioneer</span>
              </span>
              {xp >= 300 && (
                <span className="inline-flex items-center gap-1.5 text-xs bg-slate-800 border border-cyan-500/30 text-cyan-300 px-2.5 py-1 rounded-md font-medium animate-pulse-glow">
                  ⚡ <span className="font-orbitron font-bold">Code Commando</span>
                </span>
              )}
              {xp >= 800 && (
                <span className="inline-flex items-center gap-1.5 text-xs bg-slate-800 border border-violet-500/30 text-violet-300 px-2.5 py-1 rounded-md font-medium">
                  🔮 <span className="font-orbitron font-bold">Quest Master</span>
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 text-xs bg-slate-800/40 border border-slate-700 text-slate-500 px-2.5 py-1 rounded-md font-medium">
                🏆 <span className="font-orbitron">Hackathon Champ (Locked)</span>
              </span>
            </div>
          </div>

        </div>

        {/* QUEST BOARD (Active Tasks) */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <Trophy className="w-5 h-5 text-violet-400" />
              Active Quest Board
            </h2>
            <span className="text-xs text-slate-400 font-mono">{quests.length} Available Missions</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {quests.map((quest) => {
              const status = getQuestStatus(quest.id);
              return (
                <div 
                  key={quest.id} 
                  className={`cyber-panel p-5 flex flex-col justify-between hover:-translate-y-1 ${
                    status === 'approved' 
                      ? 'border-emerald-500/20 bg-slate-800/30' 
                      : status === 'pending'
                      ? 'border-amber-500/20 bg-slate-800/40'
                      : 'hover:border-violet-500/30'
                  }`}
                >
                  <div>
                    <div className="flex justify-between items-start gap-2 mb-3">
                      <span className="text-[10px] font-orbitron font-bold uppercase px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300 tracking-wider">
                        {quest.category}
                      </span>
                      <span className="text-xs font-orbitron font-extrabold text-cyan-400 bg-cyan-950/40 border border-cyan-800/40 px-2 py-0.5 rounded shadow-[0_0_8px_rgba(6,182,212,0.1)]">
                        +{quest.points} XP
                      </span>
                    </div>
                    <h3 className="font-bold text-slate-100 group-hover:text-violet-400 transition-colors">
                      {quest.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                      {quest.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-700/20 flex items-center justify-between">
                    {status === 'approved' ? (
                      <span className="text-xs font-orbitron text-emerald-400 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Complete
                      </span>
                    ) : status === 'pending' ? (
                      <span className="text-xs font-orbitron text-amber-400 flex items-center gap-1.5">
                        <Terminal className="w-3.5 h-3.5 animate-pulse" /> Pending HR
                      </span>
                    ) : (
                      <button 
                        onClick={() => setSelectedQuest(quest)}
                        className="cyber-button-ghost inline-flex items-center gap-1 hover:text-white"
                      >
                        <Play className="w-3 h-3 fill-slate-300" /> Start Quest
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* CLAIM QUEST FORM MODAL OVERLAY */}
        {selectedQuest && (
          <div className="fixed inset-0 z-50 bg-[#0F172A]/85 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="cyber-panel cyber-glow-violet w-full max-w-md p-6 bg-slate-900 border border-slate-700 animate-slide-in">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-[10px] font-orbitron bg-cyan-950/50 text-cyan-400 border border-cyan-800/40 px-2 py-0.5 rounded font-extrabold uppercase tracking-widest">
                    Claim Mission Log
                  </span>
                  <h3 className="text-lg font-bold text-slate-50 mt-1">{selectedQuest.title}</h3>
                </div>
                <button 
                  onClick={() => setSelectedQuest(null)}
                  className="text-slate-400 hover:text-white font-bold"
                >
                  ✕
                </button>
              </div>

              <div className="bg-slate-800/60 border border-slate-700/50 rounded-lg p-3 text-xs mb-4 leading-relaxed text-slate-300">
                {selectedQuest.description}
                <div className="mt-2 text-cyan-400 font-orbitron font-bold">
                  Bounty Reward: +{selectedQuest.points} XP Points
                </div>
              </div>

              <form onSubmit={handleQuestSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-orbitron font-medium text-slate-400 mb-1.5">
                    Quest Submission Log / Proof Notes
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Provide proof of completion (e.g. 'I posted it on IG, here is a screenshot' or 'Pull request #42 approved on Github')"
                    value={submissionNotes}
                    onChange={(e) => setSubmissionNotes(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                  />
                </div>

                <div className="flex gap-3 justify-end pt-2">
                  <button 
                    type="button"
                    onClick={() => setSelectedQuest(null)}
                    className="cyber-button-ghost"
                  >
                    Abort
                  </button>
                  <button 
                    type="submit"
                    disabled={submitting}
                    className="cyber-button-violet flex items-center gap-1.5"
                  >
                    {submitting ? 'Transmitting...' : 'Upload Submision Data'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>

      {/* COLUMN 3: Real-Time Leaderboard */}
      <div>
        <div className="cyber-panel p-6 bg-slate-800/40 border border-slate-700/50 relative">
          <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-violet-500 to-cyan-500" />
          
          <h2 className="text-base font-bold font-orbitron tracking-wider flex items-center gap-2 mb-6">
            <Trophy className="w-5 h-5 text-amber-400 fill-amber-400/20" />
            CYBER GUILD LEADERBOARD
          </h2>

          <div className="space-y-3">
            {sortedLeaderboard.map((member, index) => {
              const isActiveUser = member.id === currentMember.id;
              const lvl = Math.floor(member.current_xp / 200) + 1;
              const place = index + 1;
              
              return (
                <div 
                  key={member.id}
                  className={`flex items-center justify-between p-3 rounded-lg border transition-all duration-200 ${
                    isActiveUser 
                      ? 'bg-violet-950/40 border-violet-500 shadow-[0_0_10px_rgba(139,92,246,0.15)]' 
                      : 'bg-slate-800 border-slate-700/50 hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {/* Rank Number Icon */}
                    <div className="flex-shrink-0">
                      {place === 1 ? (
                        <div className="w-7 h-7 rounded-full bg-amber-500/20 border border-amber-500 flex items-center justify-center font-bold text-sm text-amber-400 font-orbitron shadow-[0_0_8px_rgba(245,158,11,0.3)]">
                          1st
                        </div>
                      ) : place === 2 ? (
                        <div className="w-7 h-7 rounded-full bg-slate-300/20 border border-slate-300 flex items-center justify-center font-bold text-sm text-slate-300 font-orbitron">
                          2nd
                        </div>
                      ) : place === 3 ? (
                        <div className="w-7 h-7 rounded-full bg-orange-700/20 border border-orange-600 flex items-center justify-center font-bold text-sm text-orange-400 font-orbitron">
                          3rd
                        </div>
                      ) : (
                        <div className="w-7 h-7 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-xs text-slate-400 font-mono">
                          {place}
                        </div>
                      )}
                    </div>

                    <div>
                      <h4 className="font-bold text-sm text-slate-100 flex items-center gap-1.5">
                        {member.full_name.split(' "')[0]}
                        {isActiveUser && (
                          <span className="text-[9px] bg-violet-600 text-white font-orbitron px-1 rounded uppercase font-extrabold tracking-wider">
                            You
                          </span>
                        )}
                      </h4>
                      <p className="text-[10px] font-orbitron text-slate-400 tracking-wider">
                        LVL {lvl} • {member.rank}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-xs font-orbitron font-extrabold text-cyan-400">
                      {member.current_xp} <span className="text-[9px] font-medium text-slate-400 font-mono">XP</span>
                    </span>
                  </div>

                </div>
              );
            })}
          </div>

          <div className="mt-6 text-center text-xs text-slate-500 bg-slate-950/40 p-2.5 rounded border border-slate-800 font-mono">
            XP resets every term. Top 3 earn VIP roles!
          </div>

        </div>
      </div>

    </div>
  );
}
