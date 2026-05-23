import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { AlertTriangle, Mail, Check, X, ShieldAlert, Award, FileSpreadsheet, Send, Search } from 'lucide-react';

export default function HRPulseDashboard() {
  const { 
    members, 
    quests, 
    submissions, 
    checkIsAtRisk, 
    approveSubmission, 
    rejectSubmission, 
    showToast 
  } = useApp();

  const [activeCheckInMember, setActiveCheckInMember] = useState(null);
  const [emailSubject, setEmailSubject] = useState('');
  const [emailBody, setEmailBody] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // 14-day calculation helpers
  const fourteenDaysAgo = Date.now() - 14 * 24 * 60 * 60 * 1000;

  const countRecentApprovedSubs = (memberId) => {
    return submissions.filter(s => 
      s.member_id === memberId && 
      s.status === 'approved' && 
      new Date(s.submitted_at).getTime() >= fourteenDaysAgo
    ).length;
  };

  const getLastActiveDate = (memberId) => {
    const memberApproved = submissions
      .filter(s => s.member_id === memberId && s.status === 'approved')
      .sort((a, b) => new Date(b.submitted_at).getTime() - new Date(a.submitted_at).getTime());
    
    if (memberApproved.length === 0) return 'Never';
    return new Date(memberApproved[0].submitted_at).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const handleOpenCheckInModal = (member) => {
    setActiveCheckInMember(member);
    setEmailSubject(`⚡ [OrgPulse Check-in] We miss you in the Guild, ${member.full_name.split(' ')[0]}!`);
    setEmailBody(
      `Hi ${member.full_name},\n\n` +
      `We noticed you haven't logged any quests or event check-ins on OrgPulse in the last 14 days.\n\n` +
      `Your presence and skills are incredibly valuable to our organization, and we want to make sure you have everything you need to feel engaged and supported.\n\n` +
      `Let's catch up sometime this week. Are you free for a quick virtual coffee or chat?\n\n` +
      `Best regards,\n` +
      `Aiden & the OrgPulse HR Guild Team`
    );
  };

  const handleSendPulseCheckIn = (e) => {
    e.preventDefault();
    if (!activeCheckInMember) return;
    
    // Construct mailto link for direct client launch
    const mailtoUrl = `mailto:${activeCheckInMember.email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
    window.location.href = mailtoUrl;

    showToast(`Pulse Check-In transmission initiated to ${activeCheckInMember.full_name}!`, 'success');
    setActiveCheckInMember(null);
  };

  // Get pending submissions for quest approval panel
  const pendingSubmissions = submissions
    .filter(s => s.status === 'pending')
    .map(s => {
      const q = quests.find(q => q.id === s.quest_id);
      const m = members.find(m => m.id === s.member_id);
      return { ...s, quest: q, member: m };
    })
    .filter(s => s.quest && s.member); // sanity filter

  // Filter members based on search
  const filteredMembers = members.filter(m => 
    m.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.rank.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* HEADER HUD STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="cyber-panel p-5 bg-slate-800/40 flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-violet-950/50 border border-violet-500/40 flex items-center justify-center text-violet-400">
            <FileSpreadsheet className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-orbitron text-slate-400 uppercase">Total Roster</div>
            <div className="text-xl font-bold font-orbitron mt-0.5 text-slate-50">{members.length} Members</div>
          </div>
        </div>

        <div className="cyber-panel p-5 bg-slate-800/40 flex items-center gap-4 border-amber-500/20">
          <div className="w-10 h-10 rounded-lg bg-amber-950/50 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-orbitron text-slate-400 uppercase">At Risk of Ghosting</div>
            <div className="text-xl font-bold font-orbitron mt-0.5 text-amber-400">
              {members.filter(m => checkIsAtRisk(m.id)).length} At-Risk
            </div>
          </div>
        </div>

        <div className="cyber-panel p-5 bg-slate-800/40 flex items-center gap-4 border-cyan-500/20">
          <div className="w-10 h-10 rounded-lg bg-cyan-950/50 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
            <ShieldAlert className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="text-xs font-orbitron text-slate-400 uppercase">Pending Audits</div>
            <div className="text-xl font-bold font-orbitron mt-0.5 text-cyan-400">{pendingSubmissions.length} Claims</div>
          </div>
        </div>
      </div>

      {/* TWO COLUMN INTERACTION LAYER */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* MEMBERS DATABASE TABLE (2 cols on large screen) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <h2 className="text-lg font-bold font-orbitron tracking-wider">Operational Registry</h2>
            
            {/* Search Filter */}
            <div className="relative w-full sm:w-64">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 pointer-events-none">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                placeholder="Search registry by name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700/60 rounded-lg pl-9 pr-4 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-violet-500"
              />
            </div>
          </div>

          <div className="cyber-panel overflow-x-auto bg-slate-800/20">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-900/60 border-b border-slate-700/60 text-slate-400 font-orbitron uppercase text-[10px] tracking-wider">
                  <th className="p-4">Member Agent</th>
                  <th className="p-4">Rank / Tier</th>
                  <th className="p-4">14d Active Logs</th>
                  <th className="p-4">Last Sync</th>
                  <th className="p-4 text-center">Pulse Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {filteredMembers.map((member) => {
                  const isAtRisk = checkIsAtRisk(member.id);
                  const recentCount = countRecentApprovedSubs(member.id);
                  const lastActive = getLastActiveDate(member.id);
                  
                  return (
                    <tr 
                      key={member.id}
                      className={`hover:bg-slate-800/30 transition-colors ${
                        isAtRisk ? 'bg-amber-950/5 border-l-2 border-l-amber-500' : ''
                      }`}
                    >
                      {/* Name & Email */}
                      <td className="p-4">
                        <div className="font-bold text-slate-200">{member.full_name}</div>
                        <div className="text-[10px] text-slate-400 font-mono mt-0.5">{member.email}</div>
                      </td>

                      {/* Rank / Role */}
                      <td className="p-4">
                        <div className="font-orbitron font-semibold text-slate-300">{member.rank}</div>
                        <div className="text-[9px] uppercase tracking-wider text-slate-500 font-mono mt-0.5">{member.role}</div>
                      </td>

                      {/* 14d Active Logs */}
                      <td className="p-4 font-mono font-medium text-slate-300">
                        {recentCount} approved
                      </td>

                      {/* Last Sync */}
                      <td className="p-4 font-mono text-slate-400 text-[10px]">
                        {lastActive}
                      </td>

                      {/* Pulse Indicator */}
                      <td className="p-4 text-center">
                        {isAtRisk ? (
                          <span className="inline-flex items-center gap-1 text-[9px] font-orbitron font-extrabold border border-amber-500/40 bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded shadow-[0_0_8px_rgba(245,158,11,0.1)]">
                            <AlertTriangle className="w-3 h-3 text-amber-500 fill-amber-500/10" />
                            GHOSTING RISK
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[9px] font-orbitron font-extrabold border border-emerald-500/40 bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded">
                            <Check className="w-3 h-3 text-emerald-400" />
                            ENGAGED
                          </span>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="p-4 text-right">
                        {isAtRisk ? (
                          <button
                            onClick={() => handleOpenCheckInModal(member)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 bg-amber-500 hover:bg-amber-400 text-slate-900 border border-amber-400/50 rounded font-orbitron text-[10px] font-bold shadow-[0_0_10px_rgba(245,158,11,0.2)] active:scale-95 transition-all"
                          >
                            <Mail className="w-3.5 h-3.5 fill-slate-900" /> Check-In
                          </button>
                        ) : (
                          <span className="text-[10px] font-orbitron text-slate-500">Nominal</span>
                        )}
                      </td>

                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* QUEST APPROVAL TERMINAL */}
        <div>
          <div className="cyber-panel p-6 bg-slate-800/40 border border-slate-700/50 relative h-full">
            <div className="absolute top-0 left-0 w-full h-[3px] bg-cyan-500" />
            
            <h2 className="text-base font-bold font-orbitron tracking-wider flex items-center gap-2 mb-6">
              <Award className="w-5 h-5 text-cyan-400" />
              QUEST CLAIM AUDITS
            </h2>

            {pendingSubmissions.length === 0 ? (
              <div className="text-center py-12 text-slate-500 bg-slate-950/20 rounded-lg border border-slate-800 font-mono text-xs">
                No active claims waiting for verification. Good work!
              </div>
            ) : (
              <div className="space-y-4">
                {pendingSubmissions.map((sub) => (
                  <div 
                    key={sub.id} 
                    className="p-4 bg-slate-900 border border-slate-700 rounded-lg space-y-3 relative hover:border-cyan-500/30 transition-colors"
                  >
                    <div>
                      <div className="flex justify-between items-center text-[10px] mb-1">
                        <span className="font-bold text-cyan-400 uppercase tracking-widest font-orbitron">
                          {sub.quest.category}
                        </span>
                        <span className="font-mono text-slate-500">
                          {new Date(sub.submitted_at).toLocaleDateString()}
                        </span>
                      </div>
                      
                      <h4 className="font-bold text-slate-100 text-sm">
                        {sub.quest.title}
                      </h4>
                      <p className="text-xs text-slate-400 mt-1">
                        Claimant: <span className="text-violet-400 font-medium">{sub.member.full_name}</span>
                      </p>
                    </div>

                    <div className="bg-slate-950/80 p-2.5 rounded border border-slate-800 text-[11px] font-mono leading-relaxed text-slate-300">
                      <span className="text-[9px] uppercase tracking-wider text-slate-500 font-bold block mb-1">Claimant Logs:</span>
                      "{sub.submission_notes || 'No verification notes provided.'}"
                    </div>

                    <div className="flex gap-2 justify-end pt-2 border-t border-slate-800">
                      <button
                        onClick={() => rejectSubmission(sub.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 bg-red-950/40 hover:bg-red-900/40 text-red-400 border border-red-800/40 hover:border-red-600 rounded font-orbitron text-[10px]"
                      >
                        <X className="w-3.5 h-3.5" /> Deny
                      </button>
                      <button
                        onClick={() => approveSubmission(sub.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 bg-cyan-950/60 hover:bg-cyan-900/60 text-cyan-400 border border-cyan-800/40 hover:border-cyan-500 rounded font-orbitron text-[10px] font-bold shadow-[0_0_8px_rgba(6,182,212,0.15)]"
                      >
                        <Check className="w-3.5 h-3.5" /> Approve (+{sub.quest.points} XP)
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>

      {/* PULSE CHECK-IN MODAL PREFILLED EMAIL TEMPLATE */}
      {activeCheckInMember && (
        <div className="fixed inset-0 z-50 bg-[#0F172A]/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="cyber-panel cyber-glow-cyan w-full max-w-lg p-6 bg-slate-900 border border-slate-700 animate-slide-in">
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-[10px] font-orbitron bg-amber-950/50 text-amber-400 border border-amber-800/40 px-2 py-0.5 rounded font-extrabold uppercase tracking-widest">
                  Early Warning Operations
                </span>
                <h3 className="text-lg font-bold text-slate-50 mt-1">Pulse Check-In Transmitter</h3>
              </div>
              <button 
                onClick={() => setActiveCheckInMember(null)}
                className="text-slate-400 hover:text-white font-bold"
              >
                ✕
              </button>
            </div>

            <div className="text-xs text-slate-400 mb-4 leading-relaxed">
              Verify the message details below. Clicking **"Transmit check-in"** launches your mail client prefilled with cyber encouragement.
            </div>

            <form onSubmit={handleSendPulseCheckIn} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-orbitron font-medium text-slate-500 mb-1">Recipient</label>
                  <input
                    type="text"
                    disabled
                    value={`${activeCheckInMember.full_name} (${activeCheckInMember.email})`}
                    className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-xs text-slate-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-orbitron font-medium text-slate-500 mb-1">Status Class</label>
                  <input
                    type="text"
                    disabled
                    value="In-Memory Ghosting Risk"
                    className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-xs text-amber-400 font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-orbitron font-medium text-slate-400 mb-1">Subject Header</label>
                <input
                  type="text"
                  required
                  value={emailSubject}
                  onChange={(e) => setEmailSubject(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-xs font-orbitron font-medium text-slate-400 mb-1">Email Body Payload</label>
                <textarea
                  required
                  rows={8}
                  value={emailBody}
                  onChange={(e) => setEmailBody(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-xs font-mono text-slate-100 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 leading-relaxed"
                />
              </div>

              <div className="flex gap-3 justify-end pt-2">
                <button 
                  type="button"
                  onClick={() => setActiveCheckInMember(null)}
                  className="cyber-button-ghost"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="cyber-button-cyan flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5 fill-slate-900" /> Transmit Check-In
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
