import React from 'react';
import { useTaskContext } from '../hooks/useTaskContext';
import { TodoItem } from './TodoItem';

export const TaskList: React.FC = () => {
  const { filteredTodos, updateTodo } = useTaskContext();

  const handleToggleComplete = async (id: number, completed: boolean) => {
    try {
      // make optimistic update
      await updateTodo(id, { completed: !completed });
    } catch (error) {
      console.error('Failed to update task:', error);
    }
  };

  if (filteredTodos.length === 0) {
    return (
      <div className="todo-list">
        <div className="empty-state">
          <h3>No tasks found</h3>
          <p>Try adjusting your search or filter criteria</p>
        </div>
      </div>
    );
  }

  return (
    <div className="todo-list">
      <h3>Tasks ({filteredTodos.length})</h3>

      {filteredTodos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={() => handleToggleComplete(todo.id, todo.completed)}
        />
      ))}
    </div>
  );
};
