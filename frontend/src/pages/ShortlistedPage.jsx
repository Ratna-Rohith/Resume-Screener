import React, { useEffect } from 'react';
import { Sidebar } from '../components/Sidebar';
import { CandidateTable } from '../components/CandidateTable';
import { useScreening } from '../context/ScreeningContext';
import { UserCheck, Sparkles } from 'lucide-react';

export const ShortlistedPage = () => {
  const { candidates, reloadCandidates, updateCandidateStatus } = useScreening();

  useEffect(() => {
    reloadCandidates();
  }, []);

  const shortlistedOnly = candidates.filter(c => c.status === 'Shortlisted');

  return (
    <div className="flex min-h-screen bg-dark-900 text-slate-100">
      <Sidebar />

      <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-3">
            <UserCheck className="w-7 h-7 text-emerald-400" />
            <span>Shortlisted Candidates</span>
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Top candidate talent automatically flagged or manually shortlisted (Score &ge; 70 threshold).
          </p>
        </div>

        {/* Candidate Table */}
        <CandidateTable
          candidates={shortlistedOnly}
          onStatusChange={updateCandidateStatus}
        />

      </main>
    </div>
  );
};
