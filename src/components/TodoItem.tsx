import React from 'react';
import type { TodoItemProps } from '../types';
import { CustomCheckbox } from './CustomCheckbox';

export const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle }) => {
  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <CustomCheckbox checked={todo.completed} onChange={onToggle} />

      <span className={`todo-title ${todo.completed ? 'completed' : ''}`}>{todo.title}</span>
    </div>
  );
};
