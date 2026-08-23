import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ScoreBadge } from './ScoreBadge';
import { getStatusBadgeStyle, getRecommendationStyle } from '../utils/formatters';
import {
  Search,
  Filter,
  ArrowUpDown,
  Eye,
  CheckCircle2,
  XCircle,
  Clock,
  Award,
  Sparkles,
} from 'lucide-react';

export const CandidateTable = ({ candidates = [], onStatusChange }) => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [recommendationFilter, setRecommendationFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [scoreFilter, setScoreFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState('SCORE_DESC');

  // Filter candidates
  const filteredCandidates = candidates.filter((cand) => {
    // Search
    const matchesSearch =
      searchTerm === '' ||
      cand.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (cand.email && cand.email.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (cand.matchingSkills && cand.matchingSkills.some(s => s.toLowerCase().includes(searchTerm.toLowerCase())));

    // Recommendation
    const matchesRec =
      recommendationFilter === 'ALL' || cand.recommendation === recommendationFilter;

    // Status
    const matchesStatus = statusFilter === 'ALL' || cand.status === statusFilter;

    // Score Category
    const score = cand.scores?.overallScore || 0;
    let matchesScore = true;
    if (scoreFilter === 'EXCELLENT') matchesScore = score >= 80;
    else if (scoreFilter === 'GOOD') matchesScore = score >= 60 && score < 80;
    else if (scoreFilter === 'PARTIAL') matchesScore = score >= 40 && score < 60;
    else if (scoreFilter === 'LOW') matchesScore = score < 40;

    return matchesSearch && matchesRec && matchesStatus && matchesScore;
  });

  // Sort candidates
  const sortedCandidates = [...filteredCandidates].sort((a, b) => {
    const scoreA = a.scores?.overallScore || 0;
    const scoreB = b.scores?.overallScore || 0;
    if (sortBy === 'SCORE_DESC') return scoreB - scoreA;
    if (sortBy === 'SCORE_ASC') return scoreA - scoreB;
    if (sortBy === 'NAME_ASC') return a.name.localeCompare(b.name);
    return 0;
  });

  return (
    <div className="space-y-4">
      
      {/* Controls Bar: Search, Filters & Sorting */}
      <div className="glass-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
        
        {/* Search */}
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search candidate name, email or skills..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-900/80 border border-slate-700/80 rounded-xl pl-10 pr-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
          />
        </div>

        {/* Filter Dropdowns */}
        <div className="flex flex-wrap items-center gap-3">
          
          {/* Score Category Filter */}
          <select
            value={scoreFilter}
            onChange={(e) => setScoreFilter(e.target.value)}
            className="bg-slate-900/80 border border-slate-700/80 rounded-xl px-3 py-2 text-xs font-medium text-slate-300 focus:outline-none focus:border-indigo-500 cursor-pointer"
          >
            <option value="ALL">All Score Ranges</option>
            <option value="EXCELLENT">Excellent (80-100)</option>
            <option value="GOOD">Good (60-79)</option>
            <option value="PARTIAL">Partial (40-59)</option>
            <option value="LOW">Low (&lt;40)</option>
          </select>

          {/* Recommendation Filter */}
          <select
            value={recommendationFilter}
            onChange={(e) => setRecommendationFilter(e.target.value)}
            className="bg-slate-900/80 border border-slate-700/80 rounded-xl px-3 py-2 text-xs font-medium text-slate-300 focus:outline-none focus:border-indigo-500 cursor-pointer"
          >
            <option value="ALL">All Recommendations</option>
            <option value="Highly Recommended">Highly Recommended</option>
            <option value="Recommended">Recommended</option>
            <option value="Consider">Consider</option>
            <option value="Not Recommended">Not Recommended</option>
          </select>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-900/80 border border-slate-700/80 rounded-xl px-3 py-2 text-xs font-medium text-slate-300 focus:outline-none focus:border-indigo-500 cursor-pointer"
          >
            <option value="ALL">All Statuses</option>
            <option value="Shortlisted">Shortlisted</option>
            <option value="Under Review">Under Review</option>
            <option value="Rejected">Rejected</option>
          </select>

          {/* Sort By */}
          <div className="flex items-center gap-1 bg-slate-900/80 border border-slate-700/80 rounded-xl px-3 py-2">
            <ArrowUpDown className="w-3.5 h-3.5 text-indigo-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent text-xs font-medium text-slate-300 focus:outline-none cursor-pointer"
            >
              <option value="SCORE_DESC">Highest Score First</option>
              <option value="SCORE_ASC">Lowest Score First</option>
              <option value="NAME_ASC">Name (A-Z)</option>
            </select>
          </div>

        </div>

      </div>

      {/* Table Container */}
      <div className="glass-card rounded-2xl overflow-hidden border border-slate-800">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900/60 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-4 px-4 text-center w-14">Rank</th>
                <th className="py-4 px-5">Candidate Name</th>
                <th className="py-4 px-5">Extracted Skills</th>
                <th className="py-4 px-5">Experience</th>
                <th className="py-4 px-5">Match Score</th>
                <th className="py-4 px-5">AI Recommendation</th>
                <th className="py-4 px-5">Status</th>
                <th className="py-4 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-sm">
              {sortedCandidates.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-500">
                    <Sparkles className="w-8 h-8 mx-auto mb-2 opacity-40 text-indigo-400" />
                    <p className="font-semibold">No candidates found matching filters.</p>
                  </td>
                </tr>
              ) : (
                sortedCandidates.map((cand, idx) => {
                  const score = cand.scores?.overallScore || 0;
                  const skills = cand.matchingSkills || cand.extractedData?.skills || [];
                  const displayRank = cand.rank || idx + 1;

                  return (
                    <tr
                      key={cand._id}
                      className="hover:bg-slate-800/40 transition-colors group"
                    >
                      {/* Rank */}
                      <td className="py-4 px-4 text-center font-bold font-mono">
                        <span className={`inline-flex items-center justify-center w-7 h-7 rounded-lg ${
                          displayRank === 1 ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                          displayRank === 2 ? 'bg-slate-700/50 text-slate-200 border border-slate-600' :
                          displayRank === 3 ? 'bg-amber-800/30 text-amber-400 border border-amber-700/40' :
                          'text-slate-400 bg-slate-800/40'
                        }`}>
                          #{displayRank}
                        </span>
                      </td>

                      {/* Name & Contact */}
                      <td className="py-4 px-5">
                        <div className="font-semibold text-white group-hover:text-indigo-300 transition-colors">
                          {cand.name}
                        </div>
                        <div className="text-xs text-slate-400 font-mono">
                          {cand.email || cand.phone || 'No contact specified'}
                        </div>
                      </td>

                      {/* Skills */}
                      <td className="py-4 px-5 max-w-xs">
                        <div className="flex flex-wrap gap-1">
                          {skills.slice(0, 3).map((skill) => (
                            <span
                              key={skill}
                              className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-800 text-indigo-300 border border-slate-700/60"
                            >
                              {skill}
                            </span>
                          ))}
                          {skills.length > 3 && (
                            <span className="text-[11px] font-mono text-slate-500 self-center">
                              +{skills.length - 3} more
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Experience */}
                      <td className="py-4 px-5 text-xs text-slate-300 max-w-[160px] truncate">
                        {cand.extractedData?.experience || 'N/A'}
                      </td>

                      {/* Score Badge */}
                      <td className="py-4 px-5">
                        <ScoreBadge score={score} />
                      </td>

                      {/* Recommendation */}
                      <td className="py-4 px-5">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${getRecommendationStyle(cand.recommendation)}`}>
                          {cand.recommendation}
                        </span>
                      </td>

                      {/* Status Toggle Dropdown */}
                      <td className="py-4 px-5">
                        <select
                          value={cand.status || 'Under Review'}
                          onChange={(e) => onStatusChange && onStatusChange(cand._id, e.target.value)}
                          className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors cursor-pointer focus:outline-none ${getStatusBadgeStyle(cand.status)}`}
                        >
                          <option value="Shortlisted" className="bg-dark-900 text-emerald-300">Shortlisted</option>
                          <option value="Under Review" className="bg-dark-900 text-amber-300">Under Review</option>
                          <option value="Rejected" className="bg-dark-900 text-rose-300">Rejected</option>
                        </select>
                      </td>

                      {/* View Details Action */}
                      <td className="py-4 px-4 text-right">
                        <button
                          onClick={() => navigate(`/candidates/${cand._id}`)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600/80 hover:bg-indigo-600 text-white text-xs font-semibold transition-all hover:shadow-lg hover:shadow-indigo-500/25"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Details</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
