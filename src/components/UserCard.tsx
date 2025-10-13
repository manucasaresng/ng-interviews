import React from 'react';
import type { UserCardProps } from '../types';

export const UserCard: React.FC<UserCardProps> = ({
  user,
  todoCount,
  completedCount,
  onSelect,
  isSelected,
}) => {
  const completionRate = todoCount > 0 ? Math.round((completedCount / todoCount) * 100) : 0;

  return (
    <div className={`user-card ${isSelected ? 'selected' : ''}`} onClick={onSelect}>
      <h4>{user.name}</h4>
      <p>@{user.username}</p>
      <p>{user.email}</p>

      <div className="user-stats">
        <span className="user-stat">Tasks: {todoCount}</span>
        <span className="user-stat">Done: {completedCount}</span>
        <span className="user-stat">{completionRate}% complete</span>
      </div>
    </div>
  );
};
