import React, { useEffect, useState } from 'react';
import { Sparkles, CheckCircle2, Loader2, FileText, Cpu, Target, Award } from 'lucide-react';

export const ProcessingModal = ({ isOpen, totalFiles = 1, currentStageIndex = 0 }) => {
  if (!isOpen) return null;

  const stages = [
    { label: 'Uploading Resume', icon: FileText, desc: 'Sending document payload to screener pipeline...' },
    { label: 'Extracting Text', icon: Cpu, desc: 'Parsing PDF structure and raw text contents...' },
    { label: 'Analyzing Resume', icon: Sparkles, desc: 'Extracting skills, experience & education via LLM...' },
    { label: 'Matching Job Description', icon: Target, desc: 'Semantic comparison against job requirements...' },
    { label: 'Generating Score', icon: Award, desc: 'Computing match percentages & AI justification...' },
    { label: 'Completed', icon: CheckCircle2, desc: 'Candidates ranked and shortlisted successfully!' },
  ];

  const activeIndex = Math.min(currentStageIndex, stages.length - 1);
  const progressPercent = Math.round(((activeIndex + 1) / stages.length) * 100);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-900/80 backdrop-blur-md">
      <div className="glass-card rounded-2xl max-w-md w-full p-6 border border-indigo-500/30 shadow-2xl shadow-indigo-500/20 animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 p-0.5 shadow-lg shadow-indigo-500/30">
            <div className="w-full h-full bg-dark-900 rounded-[10px] flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-indigo-400 animate-pulse" />
            </div>
          </div>
          <div>
            <h3 className="font-bold text-lg text-white">Analyzing Candidates</h3>
            <p className="text-xs text-slate-400">Processing {totalFiles} resume document(s)...</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-xs font-semibold mb-2">
            <span className="text-indigo-400 font-mono">{progressPercent}% Completed</span>
            <span className="text-slate-400">Stage {activeIndex + 1} of {stages.length}</span>
          </div>
          <div className="h-2.5 w-full bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-700">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full transition-all duration-500 shadow-sm shadow-indigo-500/50"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Stages List */}
        <div className="space-y-3 mb-6">
          {stages.map((stage, idx) => {
            const Icon = stage.icon;
            const isDone = idx < activeIndex || activeIndex === stages.length - 1;
            const isCurrent = idx === activeIndex && activeIndex !== stages.length - 1;

            return (
              <div
                key={stage.label}
                className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${
                  isCurrent
                    ? 'bg-indigo-500/10 border-indigo-500/40 text-white shadow-md shadow-indigo-500/10'
                    : isDone
                    ? 'bg-slate-800/40 border-slate-700/40 text-slate-300'
                    : 'opacity-40 border-transparent text-slate-500'
                }`}
              >
                <div className="shrink-0">
                  {isDone ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  ) : isCurrent ? (
                    <Loader2 className="w-5 h-5 text-indigo-400 animate-spin" />
                  ) : (
                    <Icon className="w-5 h-5" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-semibold truncate ${isCurrent ? 'text-indigo-300' : ''}`}>
                    {stage.label}
                  </p>
                  {isCurrent && <p className="text-[11px] text-slate-400">{stage.desc}</p>}
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-center text-xs font-mono text-indigo-400/80 animate-pulse">
          ⚡ Smart Resume Screener AI Pipeline Active
        </p>

      </div>
    </div>
  );
};
