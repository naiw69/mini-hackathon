import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { MessageSquare, ArrowUp, Send, CheckCircle2, User, HelpCircle } from 'lucide-react';

export default function SuggestionBoard() {
  const { feedbackPosts, members, submitFeedbackPost, upvoteFeedbackPost } = useApp();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    setSubmitting(true);
    const success = await submitFeedbackPost(title, content, isAnonymous);
    if (success) {
      setTitle('');
      setContent('');
      setIsAnonymous(false);
    }
    setSubmitting(false);
  };

  // Helper to find member who made the post
  const getPosterDetails = (memberId) => {
    if (!memberId) return { name: 'Anonymous Agent', rank: 'Shadow Operator', initials: '??' };
    const m = members.find(mem => mem.id === memberId);
    if (!m) return { name: 'Unknown Agent', rank: 'Novice', initials: 'UN' };
    return {
      name: m.full_name,
      rank: m.rank,
      initials: m.full_name.substring(0, 2).toUpperCase()
    };
  };

  // Sort feedback posts by upvotes count descending
  const sortedPosts = [...feedbackPosts].sort((a, b) => b.upvotes_count - a.upvotes_count);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
      
      {/* COLUMN 1: Post a Suggestion Console */}
      <div className="lg:col-span-1">
        <div className="cyber-panel p-6 bg-gradient-to-br from-[#1E293B] to-[#151D30] border border-slate-700/60 relative">
          <div className="absolute top-0 left-0 w-full h-[3px] bg-violet-500" />
          
          <h2 className="text-base font-bold font-orbitron tracking-wider flex items-center gap-2 mb-4">
            <MessageSquare className="w-5 h-5 text-violet-400" />
            Suggester Console
          </h2>
          <p className="text-xs text-slate-400 mb-6 leading-relaxed">
            Transmit ideas, policy suggestions, or co-working requests directly to the student council town hall board.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-orbitron font-medium text-slate-400 mb-1.5">
                Suggestion Title
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Host a campus Web Dev Hackathon"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2.5 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-violet-500"
              />
            </div>

            <div>
              <label className="block text-xs font-orbitron font-medium text-slate-400 mb-1.5">
                Description / Core Proposal
              </label>
              <textarea
                required
                rows={4}
                placeholder="Detail your request. Include the 'why' and structural benefits to the student guild..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-violet-500 leading-relaxed"
              />
            </div>

            {/* Anonymous Toggle Option */}
            <div className="flex items-center justify-between p-2.5 bg-slate-900 border border-slate-800 rounded-lg">
              <span className="text-[11px] font-orbitron text-slate-400 flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5 text-slate-500" />
                Post Anonymously
              </span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={isAnonymous} 
                  onChange={(e) => setIsAnonymous(e.target.checked)}
                  className="sr-only peer" 
                />
                <div className="w-9 h-5 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-400 after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-violet-600 peer-checked:after:bg-white peer-checked:after:border-violet-400"></div>
              </label>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full cyber-button-violet flex items-center justify-center gap-1.5 mt-2"
            >
              <Send className="w-4 h-4" />
              {submitting ? 'Transmitting Idea...' : 'Transmit to Board'}
            </button>
          </form>
        </div>
      </div>

      {/* COLUMN 2 & 3: Town Hall Suggestions Feed */}
      <div className="lg:col-span-2 space-y-4">
        
        <div className="flex items-center justify-between">
          <h2 className="text-base font-orbitron tracking-wider text-slate-200">
            Suggestive Broadcasts Feed
          </h2>
          <span className="text-xs text-slate-400 font-mono">
            Sorted by Top Upvotes ({feedbackPosts.length} posts)
          </span>
        </div>

        {sortedPosts.length === 0 ? (
          <div className="text-center py-20 text-slate-500 bg-slate-800/10 rounded-xl border border-slate-800 font-mono text-xs">
            Town Hall board is currently clear. Be the first to post an idea!
          </div>
        ) : (
          <div className="space-y-4">
            {sortedPosts.map((post) => {
              const poster = getPosterDetails(post.member_id);
              const dateStr = new Date(post.created_at).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              });

              return (
                <div 
                  key={post.id}
                  className="cyber-panel p-5 bg-gradient-to-r from-[#1E293B] to-[#162030] flex gap-5 hover:border-violet-500/20"
                >
                  
                  {/* Upvote Arrow Module */}
                  <div className="flex flex-col items-center justify-center flex-shrink-0">
                    <button
                      onClick={() => upvoteFeedbackPost(post.id)}
                      className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-700/60 hover:border-cyan-500 hover:bg-cyan-950/20 text-slate-400 hover:text-cyan-400 flex items-center justify-center transition-all duration-200 active:scale-90 group shadow-md"
                    >
                      <ArrowUp className="w-5 h-5 group-hover:animate-bounce" />
                    </button>
                    <span className="text-xs font-orbitron font-extrabold text-cyan-400 mt-1.5 tracking-wider">
                      +{post.upvotes_count}
                    </span>
                  </div>

                  {/* Message Details */}
                  <div className="flex-1 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
                      <div className="flex items-center gap-2">
                        {post.member_id ? (
                          <div className="w-6 h-6 rounded bg-slate-800 border border-slate-700 flex items-center justify-center text-[10px] font-bold text-violet-400">
                            {poster.initials}
                          </div>
                        ) : (
                          <div className="w-6 h-6 rounded bg-slate-900 border border-slate-800 flex items-center justify-center text-[10px] font-bold text-amber-500">
                            👤
                          </div>
                        )}
                        <div>
                          <span className={`text-xs font-bold ${post.member_id ? 'text-slate-200' : 'text-amber-400 font-orbitron'}`}>
                            {poster.name}
                          </span>
                          <span className="text-[9px] text-slate-500 ml-2 font-mono">
                            {poster.rank}
                          </span>
                        </div>
                      </div>
                      <span className="text-[10px] text-slate-500 font-mono">{dateStr}</span>
                    </div>

                    <h3 className="text-sm font-bold text-slate-100">{post.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{post.content}</p>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>

    </div>
  );
}
