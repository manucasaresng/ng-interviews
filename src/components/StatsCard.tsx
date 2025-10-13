import React from 'react';
import type { StatsCardProps } from '../types';

export const StatsCard: React.FC<StatsCardProps> = ({ title, value, total, color }) => {
  const displayValue = title === 'Completion Rate' ? `${value}%` : value.toString();
  const percentage = total && total > 0 ? Math.round((value / total) * 100) : null;

  return (
    <div className="stats-card">
      <h4>{title}</h4>
      <p className={`stats-value ${color}`}>{displayValue}</p>
      {percentage !== null && title !== 'Completion Rate' && (
        <p style={{ fontSize: '0.8rem', color: '#718096', margin: '0.5rem 0 0 0' }}>
          {percentage}% of total
        </p>
      )}
    </div>
  );
};
