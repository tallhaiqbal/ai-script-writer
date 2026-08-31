import React, { useState } from 'react';
import { Download, FileText, Check, Copy, Sparkles, CheckCircle } from 'lucide-react';

export default function ScriptView({ title, script, onExport, exporting }) {
  const [copiedModule, setCopiedModule] = useState(null);
  const [allCopied, setAllCopied] = useState(false);

  // Normalize script structure
  const scriptData = script?.script || script || {};
  const videoTitle = scriptData.video_title || title;
  const modules = Array.isArray(scriptData.modules) ? scriptData.modules : [];

  // Copy individual module script to clipboard
  const handleCopyModule = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedModule(index);
    setTimeout(() => setCopiedModule(null), 2000);
  };

  // Copy entire script to clipboard
  const handleCopyAll = () => {
    const fullText = modules
      .map((mod, idx) => `Module ${mod.module_number ?? idx + 1} — ${mod.title}\n\n${mod.script}`)
      .join('\n\n---\n\n');
    navigator.clipboard.writeText(`${videoTitle}\n\n${fullText}`);
    setAllCopied(true);
    setTimeout(() => setAllCopied(false), 2000);
  };

  return (
    <div className="max-w-3xl mx-auto py-8 px-4 sm:px-6 animate-fadeIn">
      {/* Header section with Video Title & Actions */}
      <div className="mb-8 pb-6 border-b border-zinc-200">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2">
          <span className="w-2 h-2 rounded-full bg-blue-500"></span>
          <span>Stage 3 of 3 — Full Video Script</span>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900">
              {videoTitle}
            </h1>
            <p className="text-sm text-zinc-500 mt-1">
              Complete production script ({modules.length} modules)
            </p>
          </div>

          <button
            onClick={handleCopyAll}
            className="inline-flex items-center gap-1.5 self-start sm:self-center text-xs font-medium text-zinc-600 hover:text-zinc-900 bg-zinc-100 hover:bg-zinc-200/80 px-3 py-1.5 rounded-lg transition-colors"
            title="Copy full script"
          >
            {allCopied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700">Copied Full Script!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Full Script</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Script Modules List */}
      <div className="space-y-6 mb-12">
        {modules.map((mod, index) => {
          const modNum = mod.module_number ?? index + 1;
          const modTitle = mod.title || `Module ${modNum}`;
          const scriptContent = mod.script || '';

          return (
            <section
              key={index}
              className="bg-white rounded-2xl p-6 sm:p-7 border border-zinc-200/90 shadow-sm hover:border-zinc-300 transition-all"
            >
              {/* Module Header Bar */}
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-100">
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-zinc-900"></span>
                  <h2 className="text-base font-semibold text-zinc-900 tracking-tight">
                    Module {modNum} — {modTitle}
                  </h2>
                </div>

                <button
                  onClick={() => handleCopyModule(scriptContent, index)}
                  className="text-xs text-zinc-400 hover:text-zinc-700 p-1.5 rounded hover:bg-zinc-100 transition-colors flex items-center gap-1"
                  title="Copy module text"
                >
                  {copiedModule === index ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {/* Script Text with preserved whitespace linebreaks */}
              <div className="text-zinc-800 text-[15px] leading-relaxed font-normal whitespace-pre-line">
                {scriptContent || (
                  <span className="text-zinc-400 italic">No script generated for this module.</span>
                )}
              </div>
            </section>
          );
        })}

        {modules.length === 0 && (
          <div className="text-center py-10 bg-white rounded-2xl border border-zinc-200 p-6 text-zinc-500 text-sm">
            No script content found.
          </div>
        )}
      </div>

      {/* Sticky Bottom Export Bar */}
      <div className="sticky bottom-4 z-10 bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-zinc-200 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs text-zinc-500">
          <FileText className="w-4 h-4 text-blue-600" />
          <span>Export Word-compatible document formatted with all modules</span>
        </div>

        <button
          onClick={onExport}
          disabled={exporting || modules.length === 0}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-zinc-900 text-white font-medium text-sm hover:bg-zinc-800 active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm"
        >
          <Download className="w-4 h-4" />
          <span>{exporting ? 'Exporting...' : 'Export DOC'}</span>
        </button>
      </div>
    </div>
  );
}
