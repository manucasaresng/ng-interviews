import React from 'react';
import { useTaskContext } from '../hooks/useTaskContext';
import { UserList } from './UserList';
import { TaskControls } from './TaskControls';
import { TaskList } from './TaskList';
import { StatsGrid } from './StatsGrid';

export const TaskDashboard: React.FC = () => {
  const { isLoading, error } = useTaskContext();

  if (isLoading) {
    return (
      <div className="dashboard">
        <div className="loading">Loading tasks and users...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard">
        <div className="error">
          <h3>Error loading data</h3>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <UserList />
      </aside>

      <main className="main-content">
        <StatsGrid />
        <TaskControls />
        <TaskList />
      </main>
    </div>
  );
};
