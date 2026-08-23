import React, { useEffect, useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { getHealth } from '../services/api';
import { Settings, Server, Database, BrainCircuit, CheckCircle2, AlertCircle } from 'lucide-react';

export const SettingsPage = () => {
  const [health, setHealth] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const res = await getHealth();
        setHealth(res.data);
      } catch (e) {
        console.error('Failed to get health status:', e);
      } finally {
        setLoading(false);
      }
    };
    fetchStatus();
  }, []);

  return (
    <div className="flex min-h-screen bg-dark-900 text-slate-100">
      <Sidebar />

      <main className="flex-1 p-6 lg:p-8 overflow-y-auto max-w-4xl">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-3">
            <Settings className="w-7 h-7 text-indigo-400" />
            <span>Platform Settings & Health</span>
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            System status overview, LLM model configuration, and database connection.
          </p>
        </div>

        <div className="space-y-6">
          
          {/* Server & API Status */}
          <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
            <h3 className="font-bold text-lg text-white flex items-center gap-2">
              <Server className="w-5 h-5 text-indigo-400" />
              <span>Backend API Server Status</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-700/80">
                <span className="text-slate-400 block mb-1">Server Status</span>
                <span className="text-emerald-400 font-bold flex items-center gap-1.5 text-sm">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>ONLINE (Port 5000)</span>
                </span>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-700/80">
                <span className="text-slate-400 block mb-1">Stack Framework</span>
                <span className="text-slate-200 font-bold text-sm">Express.js + Node.js (JavaScript)</span>
              </div>
            </div>
          </div>

          {/* Database Connection */}
          <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
            <h3 className="font-bold text-lg text-white flex items-center gap-2">
              <Database className="w-5 h-5 text-purple-400" />
              <span>Database Connection (Mongoose / MongoDB Atlas)</span>
            </h3>

            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-700/80 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-white">MongoDB Connection State</p>
                <p className="text-xs text-slate-400 mt-0.5">
                  {health?.databaseConnected
                    ? 'Connected to live MongoDB Atlas instance via Mongoose'
                    : 'Operating in Memory Fallback Mode (Seed demo dataset active)'}
                </p>
              </div>

              <span className={`px-3 py-1.5 rounded-full text-xs font-bold border ${
                health?.databaseConnected
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
              }`}>
                {health?.databaseConnected ? 'MongoDB Connected' : 'In-Memory Fallback Active'}
              </span>
            </div>
          </div>

          {/* AI Model Configuration */}
          <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
            <h3 className="font-bold text-lg text-white flex items-center gap-2">
              <BrainCircuit className="w-5 h-5 text-pink-400" />
              <span>AI LLM Screener Integration</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-700/80 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-white">LLM API Key Status</p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {health?.aiConfigured
                      ? 'LLM API key detected. Active generative AI resume scoring enabled.'
                      : 'No LLM_API_KEY set. Intelligent Heuristic AI Engine active.'}
                  </p>
                </div>

                <span className={`px-3 py-1.5 rounded-full text-xs font-bold border ${
                  health?.aiConfigured
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                    : 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40'
                }`}>
                  {health?.aiConfigured ? 'LLM API Active' : 'Heuristic Engine Active'}
                </span>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-700/80">
                <span className="text-slate-400 block mb-1">Configurable Environment Variables (.env)</span>
                <pre className="font-mono text-indigo-300 bg-dark-900 p-3 rounded-lg border border-slate-800 text-[11px]">
                  MONGODB_URI=mongodb+srv://...{"\n"}
                  LLM_API_KEY=your_gemini_key{"\n"}
                  LLM_MODEL=gemini-1.5-flash{"\n"}
                  PORT=5000
                </pre>
              </div>
            </div>
          </div>

        </div>

      </main>
    </div>
  );
};
