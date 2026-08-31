import React from 'react';
import { ArrowRight, CheckCircle2, ListChecks, Sparkles } from 'lucide-react';

export default function OutlineView({ title, outline, onApprove, loading }) {
  // Normalize outline data structure in case n8n returns nested or direct object
  const outlineData = outline?.outline || outline || {};
  const videoTitle = outlineData.video_title || title;
  const modules = Array.isArray(outlineData.modules) ? outlineData.modules : [];

  return (
    <div className="max-w-3xl mx-auto py-8 px-4 sm:px-6 animate-fadeIn">
      {/* Header section with Video Title and Stage Title */}
      <div className="mb-8 pb-6 border-b border-zinc-200">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          <span>Stage 2 of 3 — Review Outline</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 mb-2">
          {videoTitle}
        </h1>
        <h2 className="text-sm font-medium text-zinc-500">
          Generated Outline ({modules.length} modules)
        </h2>
      </div>

      {/* Modules List */}
      <div className="space-y-4 mb-10">
        {modules.map((mod, index) => {
          const modNum = mod.module_number ?? index + 1;
          const formattedNum = String(modNum).padStart(2, '0');
          const modTitle = mod.title || `Module ${modNum}`;
          const modPurpose = mod.purpose || '';
          const keyPoints = Array.isArray(mod.key_points) ? mod.key_points : [];

          return (
            <div
              key={index}
              className="bg-white rounded-2xl p-5 sm:p-6 border border-zinc-200/90 shadow-sm hover:border-zinc-300 transition-all"
            >
              {/* Module Header */}
              <div className="flex items-baseline gap-3 mb-2.5">
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-md bg-zinc-100 text-zinc-600 border border-zinc-200">
                  {formattedNum}
                </span>
                <h3 className="text-lg font-semibold text-zinc-900">
                  {modTitle}
                </h3>
              </div>

              {/* Purpose */}
              {modPurpose && (
                <p className="text-sm text-zinc-600 mb-4 leading-relaxed pl-1 font-normal">
                  {modPurpose}
                </p>
              )}

              {/* Key Points */}
              {keyPoints.length > 0 && (
                <div className="mt-3 pt-3 border-t border-zinc-100">
                  <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <ListChecks className="w-3.5 h-3.5 text-zinc-400" />
                    <span>Key Points</span>
                  </p>
                  <ul className="space-y-1.5 pl-1">
                    {keyPoints.map((point, ptIdx) => (
                      <li
                        key={ptIdx}
                        className="text-sm text-zinc-700 flex items-start gap-2 leading-snug"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 mt-2 shrink-0"></span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}

        {modules.length === 0 && (
          <div className="text-center py-10 bg-white rounded-2xl border border-zinc-200 p-6 text-zinc-500 text-sm">
            No modules found in the generated outline.
          </div>
        )}
      </div>

      {/* Bottom Action Footer */}
      <div className="sticky bottom-4 z-10 bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-zinc-200 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs text-zinc-500">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Outline reviewed and ready for script generation</span>
        </div>

        <button
          onClick={onApprove}
          disabled={loading || modules.length === 0}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-zinc-900 text-white font-medium text-sm hover:bg-zinc-800 active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm"
        >
          <Sparkles className="w-4 h-4" />
          <span>Approve & Generate Script</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
