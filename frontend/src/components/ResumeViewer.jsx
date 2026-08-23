import React from 'react';
import { X, FileText, Download, Copy, Check } from 'lucide-react';

export const ResumeViewer = ({ isOpen, onClose, candidate }) => {
  const [copied, setCopied] = React.useState(false);

  if (!isOpen || !candidate) return null;

  const handleCopy = () => {
    if (candidate.resumeText) {
      navigator.clipboard.writeText(candidate.resumeText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-900/80 backdrop-blur-md">
      <div className="glass-card rounded-2xl max-w-3xl w-full max-h-[85vh] flex flex-col border border-slate-700/60 shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-slate-900/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center text-indigo-400">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">{candidate.name}'s Resume</h3>
              <p className="text-xs text-slate-400 font-mono">{candidate.resumeFile || 'Uploaded Resume Document'}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 text-xs font-medium transition-all"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied' : 'Copy Text'}</span>
            </button>

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto font-mono text-sm text-slate-300 whitespace-pre-wrap leading-relaxed bg-dark-900/60 select-text">
          {candidate.resumeText || (
            <div className="text-center py-12 text-slate-500 font-sans">
              <FileText className="w-12 h-12 mx-auto mb-3 opacity-40" />
              <p>No plain text payload saved for this candidate.</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/50 flex justify-between items-center text-xs text-slate-400">
          <span>Candidate Email: <strong className="text-slate-200">{candidate.email || 'N/A'}</strong></span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all"
          >
            Close Viewer
          </button>
        </div>

      </div>
    </div>
  );
};
