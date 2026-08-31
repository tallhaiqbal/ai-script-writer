import React from 'react';
import { Loader2 } from 'lucide-react';

export default function LoadingState({ message = "Generating content..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 transition-all animate-fadeIn">
      <div className="relative flex items-center justify-center">
        {/* Subtle glowing background pulse */}
        <div className="absolute w-12 h-12 bg-zinc-200 rounded-full animate-ping opacity-40"></div>
        <Loader2 className="w-8 h-8 text-zinc-800 animate-spin relative" />
      </div>
      <p className="mt-5 text-sm font-medium text-zinc-600 tracking-wide">
        {message}
      </p>
      <p className="mt-1 text-xs text-zinc-400">
        This might take a few seconds depending on AI model response time
      </p>
    </div>
  );
}
