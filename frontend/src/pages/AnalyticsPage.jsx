import React, { useEffect, useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { getAnalytics } from '../services/api';
import { ScoreBadge } from '../components/ScoreBadge';
import { getRecommendationStyle } from '../utils/formatters';
import {
  BarChart3,
  TrendingUp,
  Sparkles,
  Users,
  Award,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from 'recharts';

export const AnalyticsPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const res = await getAnalytics();
        if (res.data && res.data.data) {
          setData(res.data.data);
        }
      } catch (e) {
        console.error('Failed to load analytics:', e);
      } finally {
        setLoading(false);
      }
    };
    fetchMetrics();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen bg-dark-900 text-slate-100">
        <Sidebar />
        <main className="flex-1 flex items-center justify-center p-8">
          <Sparkles className="w-8 h-8 text-indigo-400 animate-spin" />
        </main>
      </div>
    );
  }

  const commonSkills = data?.mostCommonSkills || [];
  const missingSkills = data?.mostMissingSkills || [];
  const topCandidates = data?.top5Candidates || [];

  return (
    <div className="flex min-h-screen bg-dark-900 text-slate-100">
      <Sidebar />

      <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-3">
            <BarChart3 className="w-7 h-7 text-indigo-400" />
            <span>Recruitment Analytics & Skill Demand</span>
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Aggregate insights on candidate skill distributions, qualification gaps, and score bell curve.
          </p>
        </div>

        {/* Summary Counter Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <div className="glass-card rounded-2xl p-6 border border-indigo-500/20 bg-gradient-to-br from-indigo-500/10 to-transparent">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Candidates Analyzed</p>
            <p className="text-3xl font-extrabold text-white mt-2">{data?.totalCandidates || 0}</p>
            <p className="text-xs text-indigo-400 mt-1">across {data?.totalScreenings || 1} screening sessions</p>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 to-transparent">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Shortlisted Candidates</p>
            <p className="text-3xl font-extrabold text-emerald-300 mt-2">{data?.shortlistedCandidates || 0}</p>
            <p className="text-xs text-emerald-400 mt-1">Score &ge; 70 threshold</p>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-purple-500/20 bg-gradient-to-br from-purple-500/10 to-transparent">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Average Match Score</p>
            <p className="text-3xl font-extrabold text-purple-300 mt-2">{data?.averageMatchScore || 0}%</p>
            <p className="text-xs text-purple-400 mt-1">semantic JD alignment</p>
          </div>
        </div>

        {/* Skill Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          
          {/* Most Common Skills */}
          <div className="glass-card rounded-2xl p-6 border border-slate-800">
            <h3 className="font-bold text-lg text-white mb-2 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span>Most Common Skills Extracted</span>
            </h3>
            <p className="text-xs text-slate-400 mb-6">Frequency of technical skills across all candidate resumes.</p>

            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={commonSkills} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <XAxis type="number" stroke="#64748B" fontSize={11} />
                  <YAxis dataKey="name" type="category" stroke="#64748B" fontSize={11} width={90} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', borderRadius: '0.75rem', color: '#FFF' }}
                  />
                  <Bar dataKey="count" fill="#6366F1" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Most Missing Skills */}
          <div className="glass-card rounded-2xl p-6 border border-slate-800">
            <h3 className="font-bold text-lg text-white mb-2 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
              <span>Most Frequently Missing Skills</span>
            </h3>
            <p className="text-xs text-slate-400 mb-6">Requirements required by JD but missing in applicant resumes.</p>

            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={missingSkills} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <XAxis type="number" stroke="#64748B" fontSize={11} />
                  <YAxis dataKey="name" type="category" stroke="#64748B" fontSize={11} width={90} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', borderRadius: '0.75rem', color: '#FFF' }}
                  />
                  <Bar dataKey="count" fill="#F43F5E" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

        {/* Top 5 Candidates Leaderboard */}
        <div className="glass-card rounded-2xl p-6 border border-slate-800">
          <h3 className="font-bold text-lg text-white mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-400" />
            <span>Top 5 Candidate Match Leaderboard</span>
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-800 text-xs font-bold text-slate-400 uppercase">
                  <th className="py-3 px-4">Rank</th>
                  <th className="py-3 px-4">Candidate</th>
                  <th className="py-3 px-4">Match Score</th>
                  <th className="py-3 px-4">Recommendation</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {topCandidates.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-4 font-bold font-mono text-indigo-400">#{c.rank}</td>
                    <td className="py-3 px-4 font-semibold text-white">{c.name}</td>
                    <td className="py-3 px-4"><ScoreBadge score={c.score} /></td>
                    <td className="py-3 px-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${getRecommendationStyle(c.recommendation)}`}>
                        {c.recommendation}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-xs font-bold text-emerald-400">{c.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </main>
    </div>
  );
};
