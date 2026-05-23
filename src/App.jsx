import React, { useState } from 'react';
import { AppProvider, useApp } from './AppContext';
import Login from './components/Login';
import MemberDashboard from './components/MemberDashboard';
import HRPulseDashboard from './components/HRPulseDashboard';
import SkillMatcher from './components/SkillMatcher';
import SuggestionBoard from './components/SuggestionBoard';
import { 
  Trophy, 
  ShieldAlert, 
  Users, 
  MessageSquare, 
  Cpu, 
  Database,
  Menu,
  X,
  LogOut,
  AlertTriangle,
  FileCode,
  CheckCircle
} from 'lucide-react';

function SetupGuide() {
  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 flex items-center justify-center p-4 relative overflow-hidden font-inter">
      {/* Glow backgrounds */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="w-full max-w-2xl space-y-6 relative z-10">
        
        {/* Header Title */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-slate-900 border-2 border-amber-500/80 shadow-[0_0_20px_rgba(245,158,11,0.2)] animate-pulse mb-2">
            <AlertTriangle className="w-7 h-7 text-amber-500" />
          </div>
          <h1 className="text-2xl font-orbitron font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-red-400">
            SERVER LINK BLOCKED
          </h1>
          <p className="text-xs font-orbitron tracking-widest text-slate-500 uppercase">
            System Initialization Failure • Configuration Required
          </p>
        </div>

        {/* Setup Card */}
        <div className="cyber-panel p-6 sm:p-8 bg-slate-800/80 border border-slate-700/60 backdrop-blur-md">
          <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-amber-500 via-orange-500 to-red-500" />

          <h2 className="text-sm font-orbitron font-bold text-slate-200 uppercase tracking-widest mb-4 flex items-center gap-2">
            <FileCode className="w-4 h-4 text-amber-400" />
            Vite Environment Protocol Block
          </h2>
          
          <p className="text-xs text-slate-400 leading-relaxed mb-6">
            The application is configured to strictly interact with your live Supabase cloud database, but no credentials were found in your local environment. Follow the terminal protocols below to establish the connection:
          </p>

          <div className="space-y-6 text-xs leading-relaxed">
            
            {/* Step 1 */}
            <div className="space-y-2">
              <span className="font-orbitron font-bold text-amber-400 block uppercase tracking-wider">
                Step 1: Create local configuration file
              </span>
              <p className="text-slate-400">
                In your project root folder (`c:\Users\Wian\Coderist-Yarn\orgpulse`), create a new file named <code className="bg-slate-900 border border-slate-700 px-1.5 py-0.5 rounded font-mono text-[11px] text-amber-300">.env</code>.
              </p>
            </div>

            {/* Step 2 */}
            <div className="space-y-2">
              <span className="font-orbitron font-bold text-amber-400 block uppercase tracking-wider">
                Step 2: Paste your Supabase API keys
              </span>
              <p className="text-slate-400">
                Open your new <code className="bg-slate-900 border border-slate-700 px-1 py-0.5 rounded font-mono text-[10px]">.env</code> file and copy-paste your live credentials:
              </p>
              
              <div className="bg-slate-950 p-4 border border-slate-700/60 rounded-lg relative overflow-hidden font-mono text-[10px] text-cyan-400 space-y-1.5">
                <div># OrgPulse Connection Environment</div>
                <div>VITE_SUPABASE_URL=https://your-project-id.supabase.co</div>
                <div>VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI...</div>
                
                {/* Visual tooltip */}
                <div className="absolute top-2 right-2 text-[8px] bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded text-slate-500 font-orbitron uppercase">
                  Paste Inside .env
                </div>
              </div>
              <p className="text-[10px] text-slate-500 italic mt-1">
                You can copy these parameters in your Supabase dashboard at Settings &rarr; API &rarr; Project API keys.
              </p>
            </div>

            {/* Step 3 */}
            <div className="space-y-2">
              <span className="font-orbitron font-bold text-amber-400 block uppercase tracking-wider">
                Step 3: Run the Database Seeder
              </span>
              <p className="text-slate-400">
                Open your terminal in the `orgpulse` folder and execute the seeder script to populate your tables with the 10 member profiles:
              </p>
              <code className="block bg-slate-950 p-3 border border-slate-800 rounded font-mono text-[10px] text-emerald-400">
                node seed.js
              </code>
            </div>

            {/* Step 4 */}
            <div className="space-y-2">
              <span className="font-orbitron font-bold text-amber-400 block uppercase tracking-wider">
                Step 4: Restart the Server
              </span>
              <p className="text-slate-400">
                Once saved, restart your local development server to force Vite to register the new environment:
              </p>
              <code className="block bg-slate-950 p-3 border border-slate-800 rounded font-mono text-[10px] text-emerald-400">
                npm run dev
              </code>
            </div>

          </div>

          <div className="mt-8 pt-5 border-t border-slate-700/40 flex justify-end">
            <button
              onClick={() => window.location.reload()}
              className="cyber-button-violet inline-flex items-center gap-1.5 bg-amber-600 hover:bg-amber-500 border-amber-400/40 shadow-[0_0_15px_rgba(245,158,11,0.2)] text-slate-900"
            >
              <CheckCircle className="w-4 h-4 fill-slate-900" />
              Reload & Sync System
            </button>
          </div>

        </div>

        {/* Footer info */}
        <div className="text-center text-[10px] font-mono text-slate-600">
          OrgPulse Protocol Link Matrix • Error Code: ERR_ENV_MISSING_PARAMS
        </div>

      </div>
    </div>
  );
}

function AppContent() {
  const { 
    session,
    currentMember, 
    members, 
    submissions, 
    checkIsAtRisk, 
    signOut,
    authLoading,
    isDbConfigured
  } = useApp();

  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // 1. If database credentials are not configured, display Setup Guide
  if (!isDbConfigured) {
    return <SetupGuide />;
  }

  // 2. Auth Loading state
  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#0F172A] flex flex-col items-center justify-center font-orbitron gap-4">
        <div className="w-10 h-10 border-4 border-violet-500 border-t-transparent rounded-full animate-spin" />
        <span className="text-xs text-slate-500 uppercase tracking-widest">Resolving Session...</span>
      </div>
    );
  }

  // 3. SECURE AUTH GUARD: Render login card if no session is logged in
  if (!session || !currentMember) {
    return <Login />;
  }

  // Check pending submissions count for alert badge
  const pendingCount = submissions.filter(s => s.status === 'pending').length;

  // Check if any member is currently flagged "At Risk of Ghosting"
  const atRiskCount = members.filter(m => checkIsAtRisk(m.id)).length;

  // STRICT UI RESTRICTION CHECK:
  // Show HR tab only if the current user profile has a role of "hr" or "admin" in database
  const isHrOrAdmin = currentMember.role === 'hr' || currentMember.role === 'admin';

  const tabs = [
    { id: 'dashboard', label: 'Member Deck', icon: Trophy, component: MemberDashboard, subtitle: 'Gamification Hub & Active Quests' },
    ...(isHrOrAdmin ? [{ id: 'hr', label: 'HR Pulse Control', icon: ShieldAlert, component: HRPulseDashboard, subtitle: 'Early Warning & Submission Audits', badge: pendingCount, warningBadge: atRiskCount }] : []),
    { id: 'skills', label: 'Peer Matcher', icon: Users, component: SkillMatcher, subtitle: 'Skill Matrix Connections' },
    { id: 'townhall', label: 'Town Hall Suggests', icon: MessageSquare, component: SuggestionBoard, subtitle: 'Broadcast Suggestions Board' }
  ];

  const activeTabDetails = tabs.find(t => t.id === activeTab) || tabs[0];
  const ActiveComponent = activeTabDetails.component;

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 flex flex-col xl:flex-row relative">
      
      {/* 1. DESKTOP SIDEBAR NAVIGATION */}
      <aside className="hidden xl:flex xl:w-72 bg-[#1E293B] border-r border-slate-800 flex-col justify-between shrink-0 p-6 relative animate-fade-in">
        {/* Glow edge indicator */}
        <div className="absolute top-0 right-0 w-[1px] h-full bg-gradient-to-b from-violet-500/50 via-cyan-500/20 to-transparent pointer-events-none" />

        <div className="space-y-6">
          {/* Glowing Cyber Title */}
          <div>
            <div className="flex items-center gap-2">
              <Cpu className="w-6 h-6 text-violet-500 filter drop-shadow-[0_0_8px_rgba(139,92,246,0.5)]" />
              <h1 className="text-xl font-orbitron font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-violet-300 to-cyan-300">
                ORGPULSE
              </h1>
            </div>
            <div className="h-[2px] bg-gradient-to-r from-violet-600 via-cyan-500 to-transparent mt-2.5 w-full" />
            <p className="text-[10px] font-orbitron tracking-wider text-slate-500 uppercase mt-1">
              Member Engagement Protocol
            </p>
          </div>

          {/* Active Profile Info (Displays actual authenticated username and roles) */}
          <div className="bg-slate-950/40 border border-slate-800/80 rounded-xl p-4 space-y-2">
            <span className="text-[9px] font-orbitron text-slate-500 uppercase tracking-widest block">Active Session</span>
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded bg-slate-800 border border-slate-700 flex items-center justify-center font-orbitron text-sm font-bold text-violet-400">
                {currentMember.full_name.substring(0, 2).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-bold text-xs text-slate-200 truncate">{currentMember.full_name}</div>
                <div className="text-[9px] font-mono text-slate-500 truncate">{currentMember.email}</div>
              </div>
            </div>
            <div className="flex items-center justify-between text-[10px] border-t border-slate-850 pt-2 font-orbitron text-cyan-400 font-bold mt-1.5">
              <span>LVL {Math.floor(currentMember.current_xp / 200) + 1} • {currentMember.role === 'hr' ? 'HR OFFICER' : 'STUDENT'}</span>
              <span className="font-mono text-slate-400">{currentMember.current_xp} XP</span>
            </div>
          </div>

          {/* Desktop Navigation Links (Restricted based on role) */}
          <nav className="space-y-1.5">
            <span className="text-[9px] font-orbitron font-bold tracking-widest text-slate-500 uppercase block mb-2.5 pl-2">
              Operational Protocols
            </span>
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                  }}
                  className={`w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-xs font-orbitron font-medium tracking-wider transition-all duration-200 group relative overflow-hidden ${
                    isActive
                      ? 'bg-violet-950/40 text-violet-300 border border-violet-500/50 shadow-[0_0_12px_rgba(139,92,246,0.15)]'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 transition-colors ${
                      isActive ? 'text-violet-400' : 'text-slate-500 group-hover:text-slate-400'
                    }`} />
                    <span>{tab.label}</span>
                  </div>

                  {/* Dynamic Alert and Audit Badges */}
                  <div className="flex gap-1 items-center">
                    {tab.warningBadge > 0 && (
                      <span className="bg-amber-500 text-slate-950 text-[9px] font-orbitron font-extrabold px-1.5 py-0.5 rounded-full shadow-[0_0_8px_rgba(245,158,11,0.4)] animate-pulse">
                        {tab.warningBadge}⚠️
                      </span>
                    )}
                    {tab.badge > 0 && (
                      <span className="bg-cyan-500 text-slate-900 text-[9px] font-orbitron font-extrabold px-1.5 py-0.5 rounded-full">
                        {tab.badge}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </nav>

        </div>

        {/* Desktop Footer Actions (Real De-Authorize Session) */}
        <div className="space-y-3">
          <button
            onClick={() => {
              signOut();
              setActiveTab('dashboard'); // reset tab
            }}
            className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 bg-slate-950 hover:bg-red-950/20 text-slate-400 hover:text-red-400 border border-slate-800 hover:border-red-900/40 rounded-lg font-orbitron text-xs transition-all cursor-pointer active:scale-95 animate-fade-in"
          >
            <LogOut className="w-4 h-4" />
            De-Authorize Session
          </button>

          <div className="bg-slate-950/40 border border-slate-850 rounded-lg p-2.5 text-[9px] font-mono text-slate-500 flex items-center gap-2">
            <Database className="w-3.5 h-3.5 shrink-0 text-emerald-500" />
            <div className="truncate">
              <span className="text-slate-400">ENGINE: </span>
              <span className="text-emerald-400 font-bold">SUPABASE_CLOUD</span>
            </div>
          </div>
        </div>

      </aside>

      {/* 2. MOBILE TOP BANNER & SLIDE MENU */}
      <header className="xl:hidden bg-[#1E293B] border-b border-slate-800 p-4 flex items-center justify-between z-40 relative animate-fade-in">
        <div className="flex items-center gap-2">
          <Cpu className="w-5 h-5 text-violet-500" />
          <span className="text-sm font-orbitron font-black tracking-widest text-slate-50">
            ORGPULSE
          </span>
          <span className="text-[8px] font-mono border px-1.5 py-0.5 rounded uppercase font-bold bg-emerald-950/40 border-emerald-800 text-emerald-400">
            CLOUD
          </span>
        </div>

        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-1 text-slate-300 hover:text-white"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* MOBILE SLIDE-OUT PANEL */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-[53px] z-30 bg-[#0F172A]/95 backdrop-blur-md xl:hidden flex flex-col justify-between p-6 animate-fade-in border-t border-slate-800">
          <div className="space-y-5 animate-fade-in">
            
            {/* Active Mobile Profile display */}
            <div className="flex items-center gap-3 p-3 bg-slate-900 border border-slate-800 rounded-lg">
              <div className="w-8 h-8 rounded bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-violet-400 text-xs">
                {currentMember.full_name.substring(0, 2).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1 text-xs">
                <div className="font-bold text-slate-200">{currentMember.full_name}</div>
                <div className="text-[10px] text-slate-500 truncate">{currentMember.email}</div>
              </div>
            </div>

            <nav className="space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between p-2.5 rounded-lg text-xs font-orbitron tracking-wider ${
                      isActive 
                        ? 'bg-violet-950/60 text-violet-300 border border-violet-500/50' 
                        : 'text-slate-400 border border-transparent bg-slate-800/40'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-4 h-4" />
                      <span>{tab.label}</span>
                    </div>

                    <div className="flex gap-1.5 items-center">
                      {tab.warningBadge > 0 && (
                        <span className="bg-amber-500 text-slate-900 text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                          {tab.warningBadge}⚠️
                        </span>
                      )}
                      {tab.badge > 0 && (
                        <span className="bg-cyan-500 text-slate-900 text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                          {tab.badge}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </nav>

          </div>

          <div className="space-y-3">
            <button
              onClick={() => {
                signOut();
                setMobileMenuOpen(false);
                setActiveTab('dashboard');
              }}
              className="w-full py-2 bg-slate-900 hover:bg-red-950/20 text-slate-400 hover:text-red-400 border border-slate-800 rounded-lg font-orbitron text-xs flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </button>
            <div className="text-center font-mono text-[9px] text-slate-650">
              OrgPulse Operational v1.0.0
            </div>
          </div>
        </div>
      )}

      {/* 3. MAIN CONTENT LAYER */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto space-y-6 flex flex-col justify-between animate-fade-in">
        
        <div className="space-y-6">
          
          {/* Operational Title Dashboard Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-slate-800/20 p-4 rounded-xl border border-slate-800/60 relative overflow-hidden">
            <div className="absolute top-0 left-0 h-full w-[3px] bg-gradient-to-b from-violet-500 to-cyan-500" />
            <div>
              <span className="text-[10px] font-orbitron font-bold text-violet-400 uppercase tracking-widest block">
                CYBERNET PROTOCOL VIEW
              </span>
              <h2 className="text-xl font-bold font-orbitron mt-0.5 text-slate-50 flex items-center gap-2">
                {activeTabDetails.label}
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                {activeTabDetails.subtitle}
              </p>
            </div>

            {/* Connection Engine pill */}
            <div className="px-3 py-1.5 rounded-lg border border-emerald-800/50 bg-emerald-950/30 text-emerald-400 text-[10px] font-mono font-bold shrink-0 self-start sm:self-center flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              CLOUD OPERATIONAL
            </div>
          </div>

          {/* ACTIVE ROUTE CONTAINER WITH TRANSITION */}
          <div className="relative">
            <ActiveComponent />
          </div>

        </div>

        {/* Unified Cyber Footer */}
        <footer className="pt-12 pb-4 text-center text-[10px] font-mono text-slate-600 border-t border-slate-800/40">
          <div>OrgPulse Protocol System • Managed by Student Engagement HR Guild</div>
          <div className="mt-1 text-[9px]">Designed with Cyber Guild Premium Glassmorphism</div>
        </footer>

      </main>

      {/* 4. MOBILE BOTTOM NAV STICKY SHIELD (xl:hidden) */}
      <div className="xl:hidden sticky bottom-0 z-40 bg-[#1E293B]/95 backdrop-blur-md border-t border-slate-800 flex justify-around p-3 text-slate-400">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center gap-1 ${
                isActive ? 'text-violet-400' : 'hover:text-slate-200'
              }`}
            >
              <div className="relative">
                <Icon className="w-5 h-5" />
                {(tab.badge > 0 || tab.warningBadge > 0) && (
                  <span className={`absolute -top-1.5 -right-1.5 w-2 h-2 rounded-full ${
                    tab.warningBadge > 0 ? 'bg-amber-500' : 'bg-cyan-500'
                  }`} />
                )}
              </div>
              <span className="text-[8px] font-orbitron uppercase tracking-wider">{tab.label.split(' ')[0]}</span>
            </button>
          );
        })}
      </div>

    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
