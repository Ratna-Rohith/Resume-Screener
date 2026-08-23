import React, { useEffect, useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { StatCard } from '../components/StatCard';
import { CandidateTable } from '../components/CandidateTable';
import { useScreening } from '../context/ScreeningContext';
import { getAnalytics } from '../services/api';
import {
  Users,
  FileText,
  UserCheck,
  Award,
  Sparkles,
  PlusCircle,
  TrendingUp,
  PieChart as PieIcon,
  BarChart as BarIcon,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

export const Dashboard = () => {
  const { candidates, updateCandidateStatus, reloadCandidates } = useScreening();
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await getAnalytics();
        if (res.data && res.data.data) {
          setAnalyticsData(res.data.data);
        }
      } catch (e) {
        console.error('Failed to fetch analytics:', e);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [candidates]);

  // Derived stats fallback
  const totalCandidates = analyticsData?.totalCandidates ?? candidates.length;
  const resumesProcessed = analyticsData?.resumesProcessed ?? candidates.length;
  const shortlistedCount = analyticsData?.shortlistedCandidates ?? candidates.filter(c => c.status === 'Shortlisted').length;
  const avgScore = analyticsData?.averageMatchScore ?? (
    candidates.length > 0
      ? Math.round(candidates.reduce((acc, c) => acc + (c.scores?.overallScore || 0), 0) / candidates.length)
      : 0
  );

  // Score distribution chart data
  const dist = analyticsData?.scoreDistribution || { excellent: 0, good: 0, partial: 0, low: 0 };
  const scoreDistData = [
    { name: 'Excellent (80-100)', count: dist.excellent, color: '#10B981' },
    { name: 'Good (60-79)', count: dist.good, color: '#6366F1' },
    { name: 'Partial (40-59)', count: dist.partial, color: '#F59E0B' },
    { name: 'Low (<40)', count: dist.low, color: '#F43F5E' },
  ];

  // Status breakdown pie data
  const statusPieData = [
    { name: 'Shortlisted', value: analyticsData?.shortlistedCandidates ?? 0, color: '#10B981' },
    { name: 'Under Review', value: analyticsData?.underReviewCandidates ?? 0, color: '#F59E0B' },
    { name: 'Rejected', value: analyticsData?.rejectedCandidates ?? 0, color: '#F43F5E' },
  ];

  // Top candidates
  const topCandidates = [...candidates]
    .sort((a, b) => (b.scores?.overallScore || 0) - (a.scores?.overallScore || 0))
    .slice(0, 5);

  return (
    <div className="flex min-h-screen bg-dark-900 text-slate-100">
      <Sidebar />

      <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
        
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Recruiter Dashboard
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Overview of candidate resume processing & AI matching pipeline.
            </p>
          </div>

          <a
            href="/create-screening"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-lg shadow-indigo-500/25 transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Create New Screening</span>
          </a>
        </div>

        {/* Dashboard Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Candidates"
            value={totalCandidates}
            icon={Users}
            color="indigo"
            subtitle="Analyzed in system"
          />
          <StatCard
            title="Resumes Processed"
            value={resumesProcessed}
            icon={FileText}
            color="purple"
            subtitle="PDF & Text parsed"
          />
          <StatCard
            title="Shortlisted Candidates"
            value={shortlistedCount}
            icon={UserCheck}
            color="emerald"
            trend={`${totalCandidates > 0 ? Math.round((shortlistedCount / totalCandidates) * 100) : 0}% Ratio`}
            subtitle="Score ≥ 70 match threshold"
          />
          <StatCard
            title="Average Match Score"
            value={`${avgScore}%`}
            icon={Award}
            color="amber"
            subtitle="Semantic JD similarity"
          />
        </div>

        {/* Analytics Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          
          {/* Candidate Score Distribution Bar Chart */}
          <div className="glass-card rounded-2xl p-6 border border-slate-800">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-bold text-lg text-white flex items-center gap-2">
                  <BarIcon className="w-5 h-5 text-indigo-400" />
                  <span>Candidate Score Distribution</span>
                </h3>
                <p className="text-xs text-slate-400">Match score categories (0-100)</p>
              </div>
            </div>

            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={scoreDistData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <XAxis dataKey="name" stroke="#64748B" fontSize={11} tickLine={false} />
                  <YAxis stroke="#64748B" fontSize={11} tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', borderRadius: '0.75rem', color: '#FFF' }}
                  />
                  <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                    {scoreDistData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Shortlisted vs Rejected Pie Chart */}
          <div className="glass-card rounded-2xl p-6 border border-slate-800">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-bold text-lg text-white flex items-center gap-2">
                  <PieIcon className="w-5 h-5 text-purple-400" />
                  <span>Candidate Status Breakdown</span>
                </h3>
                <p className="text-xs text-slate-400">Shortlisted vs Rejected vs Under Review</p>
              </div>
            </div>

            <div className="h-64 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusPieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={85}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {statusPieData.map((entry, index) => (
                      <Cell key={`cell-pie-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', borderRadius: '0.75rem', color: '#FFF' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Custom Pie Legend */}
            <div className="flex items-center justify-center gap-6 text-xs font-semibold text-slate-300 border-t border-slate-800/80 pt-4">
              {statusPieData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span>{item.name}: {item.value}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Top Candidates Ranked Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-400" />
                <span>Top Ranked Candidates</span>
              </h2>
              <p className="text-xs text-slate-400">Highest matching talent ranked by AI screener score.</p>
            </div>

            <a
              href="/candidates"
              className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              View All Candidates →
            </a>
          </div>

          <CandidateTable
            candidates={topCandidates}
            onStatusChange={updateCandidateStatus}
          />
        </div>

      </main>
    </div>
  );
};
