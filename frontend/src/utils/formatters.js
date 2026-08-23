export const getScoreCategory = (score) => {
  if (score >= 80) return { label: 'Excellent Match', color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/30' };
  if (score >= 60) return { label: 'Good Match', color: 'text-indigo-400', bg: 'bg-indigo-500/10 border-indigo-500/30' };
  if (score >= 40) return { label: 'Partial Match', color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/30' };
  return { label: 'Low Match', color: 'text-rose-400', bg: 'bg-rose-500/10 border-rose-500/30' };
};

export const getStatusBadgeStyle = (status) => {
  switch (status) {
    case 'Shortlisted':
      return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-emerald-500/10';
    case 'Rejected':
      return 'bg-rose-500/20 text-rose-300 border-rose-500/40 shadow-rose-500/10';
    case 'Under Review':
    default:
      return 'bg-amber-500/20 text-amber-300 border-amber-500/40 shadow-amber-500/10';
  }
};

export const getRecommendationStyle = (recommendation) => {
  switch (recommendation) {
    case 'Highly Recommended':
      return 'bg-gradient-to-r from-emerald-500/20 to-teal-500/20 text-emerald-300 border-emerald-500/40';
    case 'Recommended':
      return 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40';
    case 'Consider':
      return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
    case 'Not Recommended':
    default:
      return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
  }
};

export const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};
