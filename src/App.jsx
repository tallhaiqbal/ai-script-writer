import React, { useState } from 'react';
import Header from './components/Header';
import TitleInput from './components/TitleInput';
import OutlineView from './components/OutlineView';
import ScriptView from './components/ScriptView';
import LoadingState from './components/LoadingState';
import ErrorMessage from './components/ErrorMessage';
import { generateOutline, generateScript, exportScript } from './services/api';

export default function App() {
  const [title, setTitle] = useState("");
  const [outline, setOutline] = useState(null);
  const [script, setScript] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState("");
  const [error, setError] = useState("");

  // Handler: Stage 1 -> Generate Outline
  const handleGenerateOutline = async () => {
    if (!title.trim() || loading) return;

    setLoading(true);
    setLoadingMessage("Generating outline...");
    setError("");

    try {
      const data = await generateOutline(title);
      // Accommodate data.outline or direct data response
      if (data && (data.outline || data.modules)) {
        setOutline(data.outline || data);
      } else {
        setOutline(data);
      }
    } catch (err) {
      console.error("Error generating outline:", err);
      const errorMsg =
        err.response?.data?.message ||
        err.message ||
        "Unable to generate outline. Please try again.";
      setError(`Unable to generate outline. ${errorMsg}`);
    } finally {
      setLoading(false);
    }
  };

  // Handler: Stage 2 -> Approve Outline & Generate Script
  const handleGenerateScript = async () => {
    if (!outline || loading) return;

    setLoading(true);
    setLoadingMessage("Writing your script...");
    setError("");

    try {
      const data = await generateScript(title, outline);
      if (data && (data.script || data.modules)) {
        setScript(data.script || data);
      } else {
        setScript(data);
      }
    } catch (err) {
      console.error("Error generating script:", err);
      const errorMsg =
        err.response?.data?.message ||
        err.message ||
        "Unable to generate script. Please try again.";
      setError(`Unable to generate script. ${errorMsg}`);
    } finally {
      setLoading(false);
    }
  };

  // Handler: Stage 3 -> Export Word Document
  const handleExportScript = async () => {
    if (!script || loading) return;

    setLoading(true);
    setLoadingMessage("Exporting document...");
    setError("");

    try {
      await exportScript(title, script);
    } catch (err) {
      console.error("Error exporting script:", err);
      const errorMsg =
        err.response?.data?.message ||
        err.message ||
        "Unable to export script.";
      setError(`Unable to export script. ${errorMsg}`);
    } finally {
      setLoading(false);
    }
  };

  // Handler: Reset flow
  const handleReset = () => {
    if (loading) return;
    setTitle("");
    setOutline(null);
    setScript(null);
    setError("");
  };

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col font-sans">
      {/* Top Navigation */}
      <Header
        showReset={Boolean(outline || script)}
        onReset={handleReset}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col justify-center max-w-4xl w-full mx-auto px-4">
        {/* Global Error Banner */}
        <ErrorMessage
          message={error}
          onDismiss={() => setError("")}
        />

        {/* Global Loading View (when generating next stage) */}
        {loading ? (
          <LoadingState message={loadingMessage} />
        ) : (
          <>
            {/* Stage 1: Title Input */}
            {!outline && (
              <TitleInput
                title={title}
                setTitle={setTitle}
                onSubmit={handleGenerateOutline}
                loading={loading}
              />
            )}

            {/* Stage 2: Generated Outline Review */}
            {outline && !script && (
              <OutlineView
                title={title}
                outline={outline}
                onApprove={handleGenerateScript}
                loading={loading}
              />
            )}

            {/* Stage 3: Full Generated Script & Export */}
            {script && (
              <ScriptView
                title={title}
                script={script}
                onExport={handleExportScript}
                exporting={loading}
              />
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="w-full py-6 text-center text-xs text-zinc-400 border-t border-zinc-200/60 mt-auto">
        <span>Powered by n8n workflows &bull; Built with React & Tailwind CSS</span>
      </footer>
    </div>
  );
}
