import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  PlusCircle,
  Users,
  UserCheck,
  BarChart3,
  Settings,
  BrainCircuit,
  Sparkles,
} from 'lucide-react';

export const Sidebar = () => {
  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { label: 'Create Screening', path: '/create-screening', icon: PlusCircle },
    { label: 'Candidates', path: '/candidates', icon: Users },
    { label: 'Shortlisted', path: '/shortlisted', icon: UserCheck },
    { label: 'Analytics', path: '/analytics', icon: BarChart3 },
    { label: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-dark-800/80 border-r border-slate-800 flex flex-col justify-between shrink-0 h-screen sticky top-0">
      <div>
        {/* Brand */}
        <div className="p-6 border-b border-slate-800">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 p-0.5 shadow-md shadow-indigo-500/20">
              <div className="w-full h-full bg-dark-900 rounded-[10px] flex items-center justify-center">
                <BrainCircuit className="w-5 h-5 text-indigo-400" />
              </div>
            </div>
            <div>
              <span className="font-bold text-lg text-white">
                Smart<span className="text-indigo-400">Screener</span>
              </span>
              <span className="text-[10px] block font-mono text-purple-400 tracking-wider">RECRUITER SUITE</span>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-indigo-600/90 to-purple-600/90 text-white shadow-lg shadow-indigo-500/20 border border-indigo-500/30'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`
                }
              >
                <Icon className="w-5 h-5 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Quick Action Footer Card */}
      <div className="p-4 border-t border-slate-800/60">
        <div className="glass-card rounded-xl p-4 bg-gradient-to-br from-indigo-900/30 to-purple-900/20 border border-indigo-500/20">
          <div className="flex items-center gap-2 text-indigo-300 font-semibold text-xs mb-1">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>AI Screener Engine</span>
          </div>
          <p className="text-slate-400 text-xs mb-3">
            Active LLM model: <span className="text-slate-200 font-mono">Gemini 1.5 Flash</span>
          </p>
          <Link
            to="/create-screening"
            className="block text-center text-xs font-semibold py-2 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white shadow transition-all"
          >
            + New Screening
          </Link>
        </div>
      </div>
    </aside>
  );
};
