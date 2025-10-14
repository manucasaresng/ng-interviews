import React, { memo } from 'react';
import type { TodoItemProps } from '../types';
import { CustomCheckbox } from './CustomCheckbox';

export const TodoItem: React.FC<TodoItemProps> = memo(({ todo, handleChange }) => {
  console.log(`[tagged] ${todo.id}`);

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <CustomCheckbox
        checked={todo.completed}
        onChange={() => handleChange(todo.id, todo.completed)}
      />

      <span className={`todo-title ${todo.completed ? 'completed' : ''}`}>{todo.title}</span>
    </div>
  );
});
