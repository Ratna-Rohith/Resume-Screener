import React, { useEffect } from 'react';
import { Sidebar } from '../components/Sidebar';
import { CandidateTable } from '../components/CandidateTable';
import { useScreening } from '../context/ScreeningContext';
import { Users, Sparkles, RefreshCw } from 'lucide-react';

export const CandidatesPage = () => {
  const { candidates, loadingCandidates, reloadCandidates, updateCandidateStatus } = useScreening();

  useEffect(() => {
    reloadCandidates();
  }, []);

  return (
    <div className="flex min-h-screen bg-dark-900 text-slate-100">
      <Sidebar />

      <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-3">
              <Users className="w-7 h-7 text-indigo-400" />
              <span>All Evaluated Candidates</span>
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Search, filter, rank, and manage applicant status across screenings.
            </p>
          </div>

          <button
            onClick={() => reloadCandidates()}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-semibold border border-slate-700 transition-colors"
          >
            <RefreshCw className={`w-4 h-4 ${loadingCandidates ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>

        {/* Candidate Table */}
        <CandidateTable
          candidates={candidates}
          onStatusChange={updateCandidateStatus}
        />

      </main>
    </div>
  );
};
