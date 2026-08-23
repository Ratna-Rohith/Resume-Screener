import React from 'react';
import { getScoreCategory } from '../utils/formatters';

export const ScoreBadge = ({ score, showLabel = true, size = 'normal' }) => {
  const category = getScoreCategory(score);

  const sizeClasses = size === 'large' 
    ? 'px-4 py-2 text-base font-extrabold gap-2.5' 
    : 'px-2.5 py-1 text-xs font-bold gap-1.5';

  return (
    <div className={`inline-flex items-center rounded-full border ${category.bg} ${category.color} ${sizeClasses}`}>
      <span className="font-mono">{score}%</span>
      {showLabel && (
        <span className="font-medium text-slate-300">
          • {category.label}
        </span>
      )}
    </div>
  );
};
