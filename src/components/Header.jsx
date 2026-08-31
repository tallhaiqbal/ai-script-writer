import React from 'react';
import { Sparkles, RotateCcw } from 'lucide-react';

export default function Header({ showReset, onReset }) {
  return (
    <header className="w-full border-b border-zinc-200/80 bg-white/70 backdrop-blur-md sticky top-0 z-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-zinc-900 flex items-center justify-center text-white shadow-sm">
            <Sparkles className="w-4 h-4" />
          </div>
          <span className="font-semibold text-zinc-900 tracking-tight text-base">
            ScriptAI
          </span>
          <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-400 bg-zinc-100 px-2 py-0.5 rounded-full ml-1">
            Studio
          </span>
        </div>

        {showReset && (
          <button
            onClick={onReset}
            className="flex items-center gap-1.5 text-xs font-medium text-zinc-600 hover:text-zinc-900 bg-zinc-100 hover:bg-zinc-200/80 px-3 py-1.5 rounded-lg transition-colors"
            title="Start a new video script"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>New Script</span>
          </button>
        )}
      </div>
    </header>
  );
}
