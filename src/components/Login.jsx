import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { Cpu, Lock, Mail, User, Shield, ArrowRight } from 'lucide-react';

export default function Login() {
  const { signIn, signUp } = useApp();
  const [isSignUp, setIsSignUp] = useState(false);
  
  // Input fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState('member'); // 'member' or 'hr'

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) return;
    setLoading(true);

    if (isSignUp) {
      await signUp(email, password, fullName || email.split('@')[0], role);
    } else {
      await signIn(email, password);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#0F172A] flex items-center justify-center p-4 relative overflow-hidden font-inter selection:bg-violet-500/30 selection:text-violet-200">
      
      {/* Background neon ambient visuals */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-600/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Auth Portal Panel */}
      <div className="w-full max-w-md space-y-6 relative z-10">
        
        {/* Glowing Title Emblems */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-slate-900 border-2 border-violet-500/80 shadow-[0_0_20px_rgba(139,92,246,0.4)] animate-pulse-glow mb-2">
            <Cpu className="w-7 h-7 text-violet-400" />
          </div>
          <h1 className="text-3xl font-orbitron font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-violet-300 to-cyan-300">
            ORGPULSE
          </h1>
          <p className="text-xs font-orbitron tracking-widest text-slate-500 uppercase">
            MEMBER ENGAGEMENT SYSTEMS ACCESS
          </p>
        </div>

        {/* Console Card */}
        <div className="cyber-panel p-6 sm:p-8 bg-slate-800/70 border border-slate-700/60 backdrop-blur-md">
          <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-violet-500 via-cyan-500 to-emerald-500" />
          
          {/* Header Selector Tabs */}
          <div className="grid grid-cols-2 gap-2 mb-6 p-1 bg-slate-950 border border-slate-800 rounded-lg">
            <button
              onClick={() => setIsSignUp(false)}
              className={`py-2 text-xs font-orbitron font-bold tracking-wider rounded-md transition-all ${
                !isSignUp 
                  ? 'bg-violet-950/60 border border-violet-500/30 text-violet-300 shadow'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              ACCESS DECK
            </button>
            <button
              onClick={() => setIsSignUp(true)}
              className={`py-2 text-xs font-orbitron font-bold tracking-wider rounded-md transition-all ${
                isSignUp 
                  ? 'bg-violet-950/60 border border-violet-500/30 text-violet-300 shadow'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              INITIATE RECRUIT
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && (
              <>
                {/* Full Name Input */}
                <div>
                  <label className="block text-[10px] font-orbitron font-semibold text-slate-400 uppercase tracking-widest mb-1.5">
                    Member Name
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 pointer-events-none">
                      <User className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ember Sparks"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-10 pr-4 py-2.5 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                    />
                  </div>
                </div>

                {/* Role Selector Toggle */}
                <div>
                  <label className="block text-[10px] font-orbitron font-semibold text-slate-400 uppercase tracking-widest mb-1.5">
                    Security Credentials Level
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setRole('member')}
                      className={`py-2 text-xs font-orbitron border rounded-lg flex items-center justify-center gap-1.5 transition-colors ${
                        role === 'member'
                          ? 'bg-cyan-950/30 border-cyan-500 text-cyan-400 font-bold'
                          : 'bg-slate-950 border-slate-800 text-slate-500 hover:border-slate-700'
                      }`}
                    >
                      <User className="w-3.5 h-3.5" />
                      Member Rank
                    </button>
                    <button
                      type="button"
                      onClick={() => setRole('hr')}
                      className={`py-2 text-xs font-orbitron border rounded-lg flex items-center justify-center gap-1.5 transition-colors ${
                        role === 'hr'
                          ? 'bg-violet-950/30 border-violet-500 text-violet-400 font-bold'
                          : 'bg-slate-950 border-slate-800 text-slate-500 hover:border-slate-700'
                      }`}
                    >
                      <Shield className="w-3.5 h-3.5" />
                      HR Officer
                    </button>
                  </div>
                </div>
              </>
            )}

            {/* Email Input */}
            <div>
              <label className="block text-[10px] font-orbitron font-semibold text-slate-400 uppercase tracking-widest mb-1.5">
                Cyber Address (Email)
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 pointer-events-none">
                  <Mail className="w-4 h-4" />
                </span>
                <input
                  type="email"
                  required
                  placeholder="e.g. member@cyberguild.org"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-10 pr-4 py-2.5 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-[10px] font-orbitron font-semibold text-slate-400 uppercase tracking-widest mb-1.5">
                Security Key (Password)
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 pointer-events-none">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-10 pr-4 py-2.5 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full cyber-button-violet flex items-center justify-center gap-1.5 py-3 mt-4"
            >
              <span>{loading ? 'SYNCING PROTOCOLS...' : isSignUp ? 'INITIATE REGISTRY' : 'ESTABLISH ACCESS LINK'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

        </div>

        {/* Database Status indicator */}
        <div className="text-center text-[10px] font-mono text-slate-500">
          OrgPulse Secure Authentication Matrix • Cloud Database Active
        </div>

      </div>

    </div>
  );
}
