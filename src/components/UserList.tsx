import React from 'react';
import { useTaskContext } from '../hooks/useTaskContext';
import { UserCard } from './UserCard';
import { getUserStats } from '../services/api';

export const UserList: React.FC = () => {
  const { users, todos, selectedUserId, setSelectedUserId } = useTaskContext();

  const handleShowAll = () => {
    setSelectedUserId(null);
  };

  return (
    <div>
      <h3>Users</h3>

      <div className="user-list">
        <div
          className={`user-card ${selectedUserId === null ? 'selected' : ''}`}
          onClick={handleShowAll}
        >
          <h4>All Users</h4>
          <p>View all tasks</p>
          <div className="user-stats">
            <span className="user-stat">Total: {todos.length}</span>
            <span className="user-stat">Completed: {todos.filter(t => t.completed).length}</span>
          </div>
        </div>

        {users.map(user => {
          const stats = getUserStats(todos, user.id);
          return (
            <UserCard
              key={user.id}
              user={user}
              todoCount={stats.total}
              completedCount={stats.completed}
              onSelect={() => setSelectedUserId(user.id)}
              isSelected={selectedUserId === user.id}
            />
          );
        })}
      </div>
    </div>
  );
};
