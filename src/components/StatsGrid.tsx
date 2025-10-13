import React from 'react';
import { useTaskContext } from '../hooks/useTaskContext';
import { StatsCard } from './StatsCard';
import { getOverallStats, getUserStats } from '../services/api';

export const StatsGrid: React.FC = () => {
  const { todos, users, selectedUserId, filteredTodos } = useTaskContext();

  const stats = selectedUserId ? getUserStats(todos, selectedUserId) : getOverallStats(todos);

  const selectedUser = selectedUserId ? users.find(u => u.id === selectedUserId) : null;

  const title = selectedUser ? `${selectedUser.name}'s Tasks` : 'All Tasks Overview';

  return (
    <div>
      <h2>{title}</h2>
      <div className="stats-grid">
        <StatsCard title="Total Tasks" value={stats.total} color="blue" />
        <StatsCard title="Completed" value={stats.completed} total={stats.total} color="green" />
        <StatsCard title="Pending" value={stats.pending} total={stats.total} color="orange" />
        <StatsCard
          title="Completion Rate"
          value={Math.round(stats.completionRate)}
          color="purple"
        />
      </div>

      {filteredTodos.length !== todos.length && (
        <p style={{ color: '#718096', fontSize: '0.9rem', marginTop: '0.5rem' }}>
          Showing {filteredTodos.length} of {selectedUserId ? stats.total : todos.length} tasks
        </p>
      )}
    </div>
  );
};
