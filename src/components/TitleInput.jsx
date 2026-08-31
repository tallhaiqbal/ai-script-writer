import React from 'react';
import { ArrowRight, Sparkles, Wand2 } from 'lucide-react';

const EXAMPLE_IDEAS = [
  "5 Signs You're Financially Ready to Retire",
  "How I Organized My Life with a Second Brain",
  "Why Most Programmers Fail at System Design"
];

export default function TitleInput({ title, setTitle, onSubmit, loading }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || loading) return;
    onSubmit();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 animate-fadeIn">
      {/* Brand & Hero Title */}
      <div className="text-center mb-8 max-w-xl">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-zinc-900 text-white mb-5 shadow-md shadow-zinc-900/10">
          <Sparkles className="w-6 h-6 text-zinc-100" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 mb-3">
          ScriptAI
        </h1>
        <p className="text-base sm:text-lg text-zinc-500 font-normal">
          Turn a video idea into a structured script.
        </p>
      </div>

      {/* Main Input Card (ChatGPT / Perplexity-style prompt bar) */}
      <div className="w-full max-w-2xl">
        <form
          onSubmit={handleSubmit}
          className="relative bg-white rounded-2xl border border-zinc-200/90 shadow-lg shadow-zinc-200/40 hover:border-zinc-300 focus-within:border-zinc-400 focus-within:ring-4 focus-within:ring-zinc-100 transition-all p-2.5 sm:p-3"
        >
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Enter your video title..."
              disabled={loading}
              autoFocus
              className="flex-1 bg-transparent text-zinc-900 placeholder:text-zinc-400 text-base sm:text-lg font-normal px-3 py-2 outline-none disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={!title.trim() || loading}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-zinc-900 text-white font-medium text-sm hover:bg-zinc-800 active:scale-[0.98] disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-zinc-900 transition-all shrink-0 shadow-sm"
              title="Generate Outline"
            >
              <span>Generate Outline</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>

        {/* Quick Example Suggestions */}
        <div className="mt-5 text-center">
          <p className="text-xs text-zinc-400 mb-2.5 flex items-center justify-center gap-1">
            <Wand2 className="w-3 h-3 text-zinc-400" />
            <span>Or try an example topic:</span>
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {EXAMPLE_IDEAS.map((idea, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setTitle(idea)}
                disabled={loading}
                className="text-xs px-3 py-1.5 rounded-full bg-zinc-100 hover:bg-zinc-200/80 text-zinc-600 hover:text-zinc-900 transition-colors border border-zinc-200/50 truncate max-w-[280px] sm:max-w-none"
              >
                {idea}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
