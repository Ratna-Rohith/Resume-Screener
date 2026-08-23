import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { ScoreBadge } from '../components/ScoreBadge';
import { ResumeViewer } from '../components/ResumeViewer';
import { getCandidateById, updateCandidateStatus } from '../services/api';
import { getRecommendationStyle, getStatusBadgeStyle, formatDate } from '../utils/formatters';
import {
  ArrowLeft,
  Mail,
  Phone,
  Briefcase,
  GraduationCap,
  Sparkles,
  CheckCircle2,
  XCircle,
  PlusCircle,
  FileText,
  Award,
  AlertTriangle,
  ChevronRight,
  Brain,
} from 'lucide-react';

export const CandidateDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [candidate, setCandidate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showResumeModal, setShowResumeModal] = useState(false);
  const [status, setStatus] = useState('Under Review');
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const res = await getCandidateById(id);
        if (res.data && res.data.data) {
          setCandidate(res.data.data);
          setStatus(res.data.data.status || 'Under Review');
        }
      } catch (err) {
        console.error('Error fetching candidate:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [id]);

  const handleStatusChange = async (newStatus) => {
    setUpdating(true);
    try {
      await updateCandidateStatus(id, newStatus);
      setStatus(newStatus);
    } catch (err) {
      console.error('Failed to update status:', err);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen bg-dark-900 text-slate-100">
        <Sidebar />
        <main className="flex-1 flex items-center justify-center p-8">
          <div className="text-center">
            <Sparkles className="w-10 h-10 text-indigo-400 animate-spin mx-auto mb-3" />
            <p className="text-slate-400 text-sm font-mono">Loading Candidate AI Profile...</p>
          </div>
        </main>
      </div>
    );
  }

  if (!candidate) {
    return (
      <div className="flex min-h-screen bg-dark-900 text-slate-100">
        <Sidebar />
        <main className="flex-1 p-8 text-center">
          <p className="text-lg text-slate-400">Candidate record not found.</p>
          <button
            onClick={() => navigate('/candidates')}
            className="mt-4 px-4 py-2 bg-indigo-600 rounded-lg text-sm text-white"
          >
            Return to Candidates
          </button>
        </main>
      </div>
    );
  }

  const scores = candidate.scores || {};
  const matchingSkills = candidate.matchingSkills || [];
  const missingSkills = candidate.missingSkills || [];
  const extractedSkills = candidate.extractedData?.skills || [];
  const additionalSkills = extractedSkills.filter(s => !matchingSkills.includes(s));

  return (
    <div className="flex min-h-screen bg-dark-900 text-slate-100">
      <Sidebar />

      <main className="flex-1 p-6 lg:p-8 overflow-y-auto max-w-6xl">
        
        {/* Resume Viewer Modal */}
        <ResumeViewer
          isOpen={showResumeModal}
          onClose={() => setShowResumeModal(false)}
          candidate={candidate}
        />

        {/* Top Navigation */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate('/candidates')}
            className="flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Candidates</span>
          </button>

          {/* Status Change Selector */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-400 font-medium">Recruiter Action:</span>
            <div className="flex rounded-xl p-1 bg-slate-900 border border-slate-800 gap-1">
              {['Shortlisted', 'Under Review', 'Rejected'].map((st) => (
                <button
                  key={st}
                  disabled={updating}
                  onClick={() => handleStatusChange(st)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    status === st
                      ? getStatusBadgeStyle(st)
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Candidate Profile Header Card */}
        <div className="glass-card rounded-2xl p-6 border border-slate-800 mb-8 relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            
            {/* Overview */}
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white">{candidate.name}</h1>
                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getRecommendationStyle(candidate.recommendation)}`}>
                  {candidate.recommendation}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-medium mt-2">
                {candidate.email && (
                  <span className="flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-indigo-400" />
                    <span>{candidate.email}</span>
                  </span>
                )}
                {candidate.phone && (
                  <span className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-purple-400" />
                    <span>{candidate.phone}</span>
                  </span>
                )}
                <span className="flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{candidate.extractedData?.experience || 'Experience Specified'}</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-amber-400" />
                  <span>{candidate.extractedData?.education || 'Education Specified'}</span>
                </span>
              </div>
            </div>

            {/* Score & View Resume CTA */}
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-xs font-mono text-slate-400 uppercase tracking-wider">Overall AI Score</p>
                <div className="mt-1">
                  <ScoreBadge score={scores.overallScore || 0} size="large" />
                </div>
              </div>

              <button
                onClick={() => setShowResumeModal(true)}
                className="flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-indigo-300 hover:text-white border border-slate-700 text-xs font-bold transition-all shadow"
              >
                <FileText className="w-4 h-4 text-indigo-400" />
                <span>View Resume</span>
              </button>
            </div>

          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column (2 Cols wide): AI Analysis & Justification */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* AI Justification Box */}
            <div className="glass-card rounded-2xl p-6 border border-indigo-500/30 bg-gradient-to-br from-indigo-900/20 via-purple-900/10 to-transparent">
              <h3 className="font-bold text-lg text-white mb-3 flex items-center gap-2">
                <Brain className="w-5 h-5 text-indigo-400" />
                <span>AI Recommendation Justification</span>
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed italic">
                "{candidate.justification || 'Candidate matches core requirements based on experience and extracted technical skills.'}"
              </p>
            </div>

            {/* Skills Breakdown: Matching, Missing, Additional */}
            <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-6">
              <h3 className="font-bold text-lg text-white">Extracted Skills Breakdown</h3>

              {/* Matching Skills */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-3 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Matching Required Skills ({matchingSkills.length})</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {matchingSkills.length === 0 ? (
                    <span className="text-xs text-slate-500">None detected</span>
                  ) : (
                    matchingSkills.map(skill => (
                      <span key={skill} className="px-3 py-1 rounded-lg text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                        ✓ {skill}
                      </span>
                    ))
                  )}
                </div>
              </div>

              {/* Missing Skills */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-rose-400 mb-3 flex items-center gap-1.5">
                  <XCircle className="w-4 h-4" />
                  <span>Missing Skills ({missingSkills.length})</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {missingSkills.length === 0 ? (
                    <span className="text-xs text-slate-500">No major missing skills</span>
                  ) : (
                    missingSkills.map(skill => (
                      <span key={skill} className="px-3 py-1 rounded-lg text-xs font-semibold bg-rose-500/15 text-rose-300 border border-rose-500/30">
                        ✕ {skill}
                      </span>
                    ))
                  )}
                </div>
              </div>

              {/* Additional Skills */}
              {additionalSkills.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-400 mb-3 flex items-center gap-1.5">
                    <PlusCircle className="w-4 h-4" />
                    <span>Additional / Bonus Skills ({additionalSkills.length})</span>
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {additionalSkills.map(skill => (
                      <span key={skill} className="px-3 py-1 rounded-lg text-xs font-semibold bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                        + {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Strengths & Weaknesses */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Strengths */}
              <div className="glass-card rounded-2xl p-6 border border-emerald-500/20">
                <h4 className="font-bold text-base text-emerald-400 mb-4 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  <span>Candidate Strengths</span>
                </h4>
                <ul className="space-y-2 text-xs text-slate-300">
                  {candidate.strengths && candidate.strengths.length > 0 ? (
                    candidate.strengths.map((str, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-emerald-400 font-bold">•</span>
                        <span>{str}</span>
                      </li>
                    ))
                  ) : (
                    <li className="text-slate-500">No specific strengths highlighted.</li>
                  )}
                </ul>
              </div>

              {/* Weaknesses */}
              <div className="glass-card rounded-2xl p-6 border border-amber-500/20">
                <h4 className="font-bold text-base text-amber-400 mb-4 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Key Gaps & Weaknesses</span>
                </h4>
                <ul className="space-y-2 text-xs text-slate-300">
                  {candidate.weaknesses && candidate.weaknesses.length > 0 ? (
                    candidate.weaknesses.map((wk, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-amber-400 font-bold">•</span>
                        <span>{wk}</span>
                      </li>
                    ))
                  ) : (
                    <li className="text-slate-500">No major weaknesses identified.</li>
                  )}
                </ul>
              </div>

            </div>

          </div>

          {/* Right Column (1 Col wide): Score Breakdown Progress Bars */}
          <div className="space-y-6">
            
            <div className="glass-card rounded-2xl p-6 border border-slate-800">
              <h3 className="font-bold text-lg text-white mb-6 flex items-center gap-2">
                <Award className="w-5 h-5 text-indigo-400" />
                <span>AI Score Breakdown</span>
              </h3>

              <div className="space-y-5">
                {[
                  { label: 'Skills Match', score: scores.skillsScore || 0, color: 'from-indigo-500 to-purple-500' },
                  { label: 'Experience Match', score: scores.experienceScore || 0, color: 'from-purple-500 to-pink-500' },
                  { label: 'Education Match', score: scores.educationScore || 0, color: 'from-teal-500 to-emerald-500' },
                  { label: 'Project Relevance', score: scores.projectScore || 0, color: 'from-amber-500 to-orange-500' },
                  { label: 'Overall Score', score: scores.overallScore || 0, color: 'from-indigo-600 via-purple-600 to-pink-600' },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between text-xs font-semibold mb-1.5">
                      <span className="text-slate-300">{item.label}</span>
                      <span className="font-mono text-indigo-400">{item.score}%</span>
                    </div>
                    <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden p-0.5">
                      <div
                        className={`h-full bg-gradient-to-r ${item.color} rounded-full transition-all duration-500`}
                        style={{ width: `${item.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Extracted Projects & Certifications Card */}
            <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
              <h4 className="font-bold text-sm text-white">Extracted Projects & Certifications</h4>
              
              {candidate.extractedData?.projects && candidate.extractedData.projects.length > 0 ? (
                <div>
                  <p className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-2">Projects</p>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {candidate.extractedData.projects.map((proj, idx) => (
                      <li key={idx} className="flex items-center gap-1.5">
                        <ChevronRight className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                        <span>{proj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {candidate.extractedData?.certifications && candidate.extractedData.certifications.length > 0 ? (
                <div className="pt-2 border-t border-slate-800">
                  <p className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-2">Certifications</p>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {candidate.extractedData.certifications.map((cert, idx) => (
                      <li key={idx} className="flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>{cert}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>

          </div>

        </div>

      </main>
    </div>
  );
};
