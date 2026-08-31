import React from 'react';
import { AlertCircle, X } from 'lucide-react';

export default function ErrorMessage({ message, onDismiss, onRetry }) {
  if (!message) return null;

  return (
    <div className="w-full max-w-2xl mx-auto my-4 p-4 rounded-xl bg-red-50 border border-red-200/80 text-red-800 text-sm flex items-start gap-3 shadow-sm transition-all animate-fadeIn">
      <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
      <div className="flex-1">
        <p className="font-medium text-red-900">{message}</p>
        <p className="text-red-700/80 text-xs mt-1">
          Make sure your n8n workflow is active and reachable.
        </p>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        {onRetry && (
          <button
            onClick={onRetry}
            className="text-xs font-semibold text-red-700 hover:text-red-900 px-2 py-1 rounded bg-red-100 hover:bg-red-200 transition-colors"
          >
            Retry
          </button>
        )}
        {onDismiss && (
          <button
            onClick={onDismiss}
            className="text-red-400 hover:text-red-700 p-1 rounded-md transition-colors"
            title="Dismiss error"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
