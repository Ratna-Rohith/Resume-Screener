import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import {
  Sparkles,
  ArrowRight,
  UploadCloud,
  FileCheck,
  Brain,
  TrendingUp,
  ShieldCheck,
  Layers,
  Zap,
  CheckCircle,
  BarChart2,
  Users,
  Code2,
} from 'lucide-react';

export const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-dark-900 text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-12 pb-24 overflow-hidden">
        {/* Glowing Background Radial */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-radial from-indigo-600/20 via-purple-600/10 to-transparent blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
          {/* AI Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold mb-8 animate-pulse">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>Next-Gen AI Resume Screening & Assessment Platform</span>
          </div>

          {/* Hero Title */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-tight max-w-5xl mx-auto">
            Find the Right Talent with <span className="text-gradient">AI Power</span>
          </h1>

          {/* Hero Subtitle */}
          <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed">
            Upload resumes, add your job description, and let AI intelligently analyze, rank, and shortlist the best candidates.
          </p>

          {/* Hero CTA Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => navigate('/create-screening')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-bold text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:-translate-y-1 transition-all"
            >
              <Sparkles className="w-5 h-5" />
              <span>Get Started Now</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              onClick={() => navigate('/dashboard')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-bold text-slate-200 bg-slate-800/80 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 transition-all"
            >
              <span>View Dashboard</span>
            </button>
          </div>

          {/* Hero Live Mockup Visual Preview */}
          <div className="mt-16 relative max-w-5xl mx-auto">
            <div className="gradient-border shadow-2xl shadow-indigo-500/20">
              <div className="p-6 bg-dark-800/90 backdrop-blur-xl rounded-2xl border border-slate-800">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                    <span className="ml-2 text-xs font-mono text-slate-400">smart-screener-dashboard.ai</span>
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    Live AI Engine Demo
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
                  <div className="glass-card p-4 rounded-xl border border-indigo-500/20">
                    <p className="text-xs text-slate-400">Total Analyzed</p>
                    <p className="text-2xl font-bold text-white mt-1">128 Resumes</p>
                    <p className="text-[11px] text-emerald-400 mt-1">↑ 98% Extraction Accuracy</p>
                  </div>
                  <div className="glass-card p-4 rounded-xl border border-purple-500/20">
                    <p className="text-xs text-slate-400">Auto Shortlisted</p>
                    <p className="text-2xl font-bold text-indigo-300 mt-1">32 Candidates</p>
                    <p className="text-[11px] text-purple-400 mt-1">Score &ge; 70 Threshold</p>
                  </div>
                  <div className="glass-card p-4 rounded-xl border border-pink-500/20">
                    <p className="text-xs text-slate-400">Avg Match Score</p>
                    <p className="text-2xl font-bold text-emerald-400 mt-1">84% Match</p>
                    <p className="text-[11px] text-slate-400 mt-1">Semantic JD Alignment</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-dark-800/50 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">How Smart Screener Works</h2>
            <p className="mt-4 text-slate-400">Screen hundreds of candidate resumes in 4 simple steps.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Upload Resumes',
                desc: 'Upload multiple PDF candidate resumes or paste plain text documents.',
                icon: UploadCloud,
              },
              {
                step: '02',
                title: 'Enter Job Description',
                desc: 'Define role requirements, required skills, and key qualifications.',
                icon: FileCheck,
              },
              {
                step: '03',
                title: 'AI Analysis & Matching',
                desc: 'LLM extracts skills, experience, education, and computes semantic match score.',
                icon: Brain,
              },
              {
                step: '04',
                title: 'Rank & Shortlist',
                desc: 'View ranked table, automated shortlisting (>70 score), and AI justifications.',
                icon: TrendingUp,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="glass-card rounded-2xl p-6 relative border border-slate-800">
                  <span className="text-4xl font-extrabold text-indigo-500/20 font-mono absolute top-4 right-4">
                    {item.step}
                  </span>
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center text-indigo-400 mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-400">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Engineered for High-Velocity Recruiter Teams
            </h2>
            <p className="mt-4 text-slate-400">Everything you need to automate candidate evaluation objectively.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'PDF Text Extraction',
                desc: 'Parse single and multi-page PDF resumes seamlessly into structured clean data.',
                icon: Layers,
              },
              {
                title: 'Configurable LLM AI Engine',
                desc: 'Works with Gemini API, OpenAI, or custom LLMs configured via environment variables.',
                icon: Zap,
              },
              {
                title: 'Automated Shortlisting',
                desc: 'Automatically flag high-fit candidates with scores above 70% for immediate review.',
                icon: ShieldCheck,
              },
              {
                title: 'AI Score Breakdown',
                desc: 'Detailed breakdown of Skills, Experience, Education, and Project scores (0-100).',
                icon: BarChart2,
              },
              {
                title: 'Strengths & Weaknesses',
                desc: 'AI-generated justification outlining candidate pros and missing critical requirements.',
                icon: Sparkles,
              },
              {
                title: 'Recruitment Analytics',
                desc: 'Aggregate charts for skill supply/demand, score distributions, and candidate trends.',
                icon: Users,
              },
            ].map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="glass-card glass-card-hover rounded-2xl p-6 border border-slate-800">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-sm text-slate-400">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section id="tech-stack" className="py-16 bg-dark-800/40 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-xs font-mono uppercase tracking-widest text-indigo-400 mb-8">
            Built with Pure Modern JavaScript Full-Stack Tech Stack
          </h3>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-semibold text-slate-300">
            {['React.js', 'Node.js', 'Express.js', 'MongoDB Atlas', 'Mongoose', 'Tailwind CSS', 'Lucide React', 'Google Gemini LLM', 'pdf-parse', 'Axios'].map((tech) => (
              <span key={tech} className="px-4 py-2 rounded-xl bg-slate-800/80 border border-slate-700/80 flex items-center gap-2">
                <Code2 className="w-4 h-4 text-indigo-400" />
                <span>{tech}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Footer Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="glass-card rounded-3xl p-10 sm:p-16 border border-indigo-500/30 bg-gradient-to-br from-indigo-900/40 via-purple-900/30 to-pink-900/20 shadow-2xl shadow-indigo-500/20">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Ready to Accelerate Your Hiring?
            </h2>
            <p className="mt-4 text-slate-300 text-lg max-w-2xl mx-auto">
              Start screening candidate resumes with AI intelligence in seconds.
            </p>
            <div className="mt-8 flex justify-center">
              <button
                onClick={() => navigate('/create-screening')}
                className="px-8 py-4 rounded-xl text-base font-bold text-white bg-gradient-to-r from-indigo-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:-translate-y-0.5 transition-all flex items-center gap-2"
              >
                <Sparkles className="w-5 h-5" />
                <span>Create Screening Session</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-dark-900 border-t border-slate-800 text-center text-xs text-slate-500">
        <p>© 2026 Smart Resume Screener • AI Recruitment Software (JavaScript Stack)</p>
      </footer>
    </div>
  );
};
