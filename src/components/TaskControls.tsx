import React, { useState } from 'react';
import { useTaskContext } from '../hooks/useTaskContext';

export const TaskControls: React.FC = () => {
  const {
    searchTerm,
    setSearchTerm,
    filterStatus,
    setFilterStatus,
    createTodo,
    selectedUserId,
    users,
  } = useTaskContext();

  const [isCreating, setIsCreating] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskUserId, setNewTaskUserId] = useState<number>(selectedUserId || 1);

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!newTaskTitle.trim()) return;

    try {
      setIsCreating(true);
      await createTodo(newTaskTitle.trim(), newTaskUserId);
      setNewTaskTitle('');
      setIsCreating(false);
    } catch (error) {
      console.error('Failed to create task:', error);
      setIsCreating(false);
    }
  };

  const selectedUser = users.find(u => u.id === selectedUserId);

  return (
    <div className="controls">
      <input
        type="text"
        placeholder="Search tasks..."
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
        className="search-input"
      />

      <div className="filter-buttons">
        <button
          className={`filter-button ${filterStatus === 'all' ? 'active' : ''}`}
          onClick={() => setFilterStatus('all')}
        >
          All
        </button>
        <button
          className={`filter-button ${filterStatus === 'pending' ? 'active' : ''}`}
          onClick={() => setFilterStatus('pending')}
        >
          Pending
        </button>
        <button
          className={`filter-button ${filterStatus === 'completed' ? 'active' : ''}`}
          onClick={() => setFilterStatus('completed')}
        >
          Completed
        </button>
      </div>

      <form
        onSubmit={handleCreateTask}
        style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}
      >
        <input
          type="text"
          placeholder="New task title..."
          value={newTaskTitle}
          onChange={e => setNewTaskTitle(e.target.value)}
          style={{
            padding: '0.75rem 1rem',
            border: '2px solid #e2e8f0',
            borderRadius: '8px',
            minWidth: '200px',
          }}
        />

        <select
          value={newTaskUserId}
          onChange={e => setNewTaskUserId(Number(e.target.value))}
          style={{
            padding: '0.75rem 1rem',
            border: '2px solid #e2e8f0',
            borderRadius: '8px',
            background: 'white',
          }}
        >
          {users.map(user => (
            <option key={user.id} value={user.id}>
              {user.name}
            </option>
          ))}
        </select>

        <button
          type="submit"
          disabled={isCreating || !newTaskTitle.trim()}
          className="create-button"
        >
          {isCreating ? 'Creating...' : 'Add Task'}
        </button>
      </form>

      {selectedUser && (
        <p style={{ fontSize: '0.9rem', color: '#718096' }}>
          Viewing tasks for: <strong>{selectedUser.name}</strong>
        </p>
      )}
    </div>
  );
};
