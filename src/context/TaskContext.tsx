import React, { useState, useEffect, useCallback, useMemo } from 'react';
import type { ReactNode } from 'react';
import { useDebounce } from '@react-hook/debounce';
import type { TaskContextType, User, Todo } from '../types';
import * as api from '../services/api';
import { TaskContext } from './TaskContextDefinition';

interface TaskProviderProps {
  children: ReactNode;
}

export const TaskProvider: React.FC<TaskProviderProps> = ({ children }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [todos, setTodos] = useState<Todo[]>([]);
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'completed' | 'pending'>('all');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchFilter, setSearchFilter] = useDebounce('', 300);

  useEffect(() => {
    setSearchFilter(searchTerm);
  }, [searchTerm, setSearchFilter]);

  // Load initial data
  const loadData = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const [usersData, todosData] = await Promise.all([api.fetchUsers(), api.fetchTodos()]);

      setUsers(usersData);
      setTodos(todosData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load data');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const filteredTodos = useMemo(() => {
    let filtered = todos;

    if (selectedUserId !== null) {
      filtered = filtered.filter(todo => todo.userId === selectedUserId);
    }

    if (filterStatus !== 'all') {
      filtered = filtered.filter(todo =>
        filterStatus === 'completed' ? todo.completed : !todo.completed
      );
    }

    if (searchFilter.trim()) {
      const searchLower = searchFilter.toLowerCase();
      filtered = filtered.filter(todo => todo.title.toLowerCase().includes(searchLower));
    }

    return filtered;
  }, [todos, selectedUserId, filterStatus, searchFilter]);

  // CRUD operations
  const createTodo = useCallback(
    async (title: string, userId: number) => {
      try {
        const newTodo = await api.createTodo({
          title,
          userId,
          completed: false,
        });

        // Add to local state (JSONPlaceholder returns id 201 for all new items)
        const todoWithRealId = {
          ...newTodo,
          id: Math.max(...todos.map(t => t.id)) + 1, // Generate a unique ID locally
        };

        setTodos(prev => [todoWithRealId, ...prev]);
      } catch (err) {
        throw new Error(err instanceof Error ? err.message : 'Failed to create todo');
      }
    },
    [todos]
  );

  const updateTodo = useCallback(async (id: number, updates: Partial<Todo>) => {
    try {
      await api.updateTodo(id, updates);

      setTodos(prev => {
        const todoToUpdateIndex = prev.findIndex(todo => todo.id === id);
        if (todoToUpdateIndex !== -1) {
          prev[todoToUpdateIndex] = { ...prev[todoToUpdateIndex], ...updates };
        }
        return [...prev];
      });
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to update todo');
    }
  }, []);

  const refreshData = useCallback(async () => {
    await loadData();
  }, [loadData]);

  // Load data on mount
  useEffect(() => {
    loadData();
  }, [loadData]);

  const value: TaskContextType = {
    users,
    todos,
    filteredTodos,
    selectedUserId,
    searchTerm,
    filterStatus,
    isLoading,
    error,
    setSelectedUserId,
    setSearchTerm,
    setFilterStatus,
    createTodo,
    updateTodo,
    refreshData,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};
