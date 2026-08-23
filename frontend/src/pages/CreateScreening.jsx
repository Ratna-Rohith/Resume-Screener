import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { ProcessingModal } from '../components/ProcessingModal';
import { uploadAndAnalyze } from '../services/api';
import { useScreening } from '../context/ScreeningContext';
import {
  UploadCloud,
  FileText,
  Trash2,
  Sparkles,
  ArrowRight,
  Briefcase,
  AlertCircle,
} from 'lucide-react';

export const CreateScreening = () => {
  const navigate = useNavigate();
  const { reloadCandidates } = useScreening();

  const [title, setTitle] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [files, setFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [stageIndex, setStageIndex] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');

  // Sample default Job Description loader helper
  const handleLoadSampleJD = () => {
    setTitle('Senior Full Stack Software Engineer (React & Node.js)');
    setJobDescription(`Senior Full Stack Software Engineer (React & Node.js)

About the Role:
We are looking for an experienced Senior Full Stack Software Engineer to build scalable web applications. You will work with modern JavaScript technologies including React, Node.js, Express, MongoDB, and Tailwind CSS.

Key Responsibilities:
- Design and build responsive frontend user interfaces using React.js and modern CSS frameworks.
- Build resilient REST APIs and microservices using Node.js and Express.js.
- Optimize database schemas and queries in MongoDB / Mongoose.
- Collaborate with product managers and cross-functional engineering teams.
- Write clean, maintainable, and well-tested JavaScript code.

Requirements:
- 4+ years of hands-on experience in full-stack web development.
- Strong proficiency in JavaScript (ES6+), HTML5, CSS3, and React.js.
- Deep experience with Node.js, Express, REST APIs, and MongoDB.
- Experience with Git, state management, and modern CSS (Tailwind CSS preferred).
- Familiarity with CI/CD, Docker, and AI/LLM API integrations is a huge plus.
- Bachelor's degree in Computer Science or equivalent practical experience.`);
  };

  // Drag & drop handlers
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      addFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleFileSelect = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      addFiles(Array.from(e.target.files));
    }
  };

  const addFiles = (newFiles) => {
    const valid = newFiles.filter(f => f.type === 'application/pdf' || f.name.endsWith('.pdf') || f.name.endsWith('.txt'));
    if (valid.length < newFiles.length) {
      setErrorMsg('Some files were skipped. Only .pdf and .txt files are supported.');
    } else {
      setErrorMsg('');
    }
    setFiles(prev => [...prev, ...valid]);
  };

  const handleRemoveFile = (index) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  // Trigger Analyze Candidates
  const handleAnalyze = async () => {
    if (!title.trim()) {
      setErrorMsg('Please enter a Screening Session Title.');
      return;
    }
    if (!jobDescription.trim()) {
      setErrorMsg('Please enter or paste a Job Description.');
      return;
    }
    if (files.length === 0) {
      setErrorMsg('Please upload at least one candidate resume PDF file.');
      return;
    }

    setErrorMsg('');
    setIsProcessing(true);
    setStageIndex(0);

    // Simulate progressive processing stage animations
    const interval = setInterval(() => {
      setStageIndex(prev => {
        if (prev < 4) return prev + 1;
        return prev;
      });
    }, 1200);

    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('jobDescription', jobDescription);
      files.forEach((file) => {
        formData.append('resumes', file);
      });

      const res = await uploadAndAnalyze(formData);

      clearInterval(interval);
      setStageIndex(5); // Completed

      setTimeout(() => {
        setIsProcessing(false);
        reloadCandidates();
        navigate('/candidates');
      }, 1000);
    } catch (err) {
      clearInterval(interval);
      setIsProcessing(false);
      console.error('Error analyzing resumes:', err);
      setErrorMsg(err.response?.data?.error || err.message || 'Failed to process resumes.');
    }
  };

  return (
    <div className="flex min-h-screen bg-dark-900 text-slate-100">
      <Sidebar />

      <main className="flex-1 p-6 lg:p-8 overflow-y-auto max-w-5xl">
        
        {/* Processing Visualizer Modal */}
        <ProcessingModal
          isOpen={isProcessing}
          totalFiles={files.length}
          currentStageIndex={stageIndex}
        />

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-3">
            <Sparkles className="w-7 h-7 text-indigo-400" />
            <span>Create New Screening Session</span>
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Enter the role requirements and upload candidate resumes for automated AI matching.
          </p>
        </div>

        {errorMsg && (
          <div className="mb-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="space-y-6">
          
          {/* Section 1: Screening Title & Job Description */}
          <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-bold text-white flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-indigo-400" />
                <span>Screening Session Name</span>
              </label>

              <button
                type="button"
                onClick={handleLoadSampleJD}
                className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 underline"
              >
                + Load Sample Software Engineer JD
              </button>
            </div>

            <input
              type="text"
              placeholder="e.g. Senior Full Stack Software Engineer (React & Node.js)"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-slate-900/80 border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
            />

            <div className="pt-2">
              <label className="block text-sm font-bold text-white mb-2">
                Job Description (JD)
              </label>
              <textarea
                rows={8}
                placeholder="Paste the full job description here including responsibilities, required skills, tools, experience years, and education requirements..."
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                className="w-full bg-slate-900/80 border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>
          </div>

          {/* Section 2: Drag and Drop Resume PDF Upload */}
          <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
            <label className="text-sm font-bold text-white flex items-center gap-2">
              <UploadCloud className="w-4 h-4 text-purple-400" />
              <span>Upload Candidate Resumes (PDF / Plain Text)</span>
            </label>

            {/* Dropzone Box */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all cursor-pointer ${
                isDragging
                  ? 'border-indigo-500 bg-indigo-500/10'
                  : 'border-slate-700 hover:border-slate-500 bg-slate-900/40'
              }`}
            >
              <input
                type="file"
                multiple
                accept=".pdf,.txt"
                onChange={handleFileSelect}
                className="hidden"
                id="file-upload-input"
              />
              <label htmlFor="file-upload-input" className="cursor-pointer">
                <UploadCloud className="w-12 h-12 mx-auto text-indigo-400 mb-3 animate-bounce" />
                <p className="text-base font-semibold text-white">
                  Drag & Drop candidate PDF resumes here
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  or <span className="text-indigo-400 underline font-semibold">browse files</span> from your computer
                </p>
                <p className="text-[11px] font-mono text-slate-500 mt-2">
                  Supports multiple .pdf and .txt documents up to 10MB each
                </p>
              </label>
            </div>

            {/* Display Uploaded File Chips */}
            {files.length > 0 && (
              <div className="space-y-2 pt-2">
                <div className="flex justify-between items-center text-xs font-semibold text-slate-300">
                  <span>Uploaded Files ({files.length})</span>
                  <button
                    type="button"
                    onClick={() => setFiles([])}
                    className="text-rose-400 hover:text-rose-300 text-xs"
                  >
                    Clear All
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {files.map((file, idx) => (
                    <div
                      key={`${file.name}-${idx}`}
                      className="flex items-center justify-between p-3 rounded-xl bg-slate-900/80 border border-slate-700/80 text-xs text-slate-200"
                    >
                      <div className="flex items-center gap-2.5 truncate">
                        <FileText className="w-4 h-4 text-indigo-400 shrink-0" />
                        <span className="truncate font-mono">{file.name}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveFile(idx)}
                        className="text-slate-400 hover:text-rose-400 transition-colors p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Section 3: Action Button */}
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleAnalyze}
              disabled={isProcessing}
              className="flex items-center gap-2 px-8 py-4 rounded-xl text-base font-bold text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:-translate-y-0.5 transition-all disabled:opacity-50"
            >
              <Sparkles className="w-5 h-5" />
              <span>Analyze Candidates with AI</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

        </div>

      </main>
    </div>
  );
};
