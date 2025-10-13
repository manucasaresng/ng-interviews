import type { User, Todo } from '../types';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

const handleApiError = async (response: Response): Promise<never> => {
  const errorText = await response.text();
  throw new Error(`API Error ${response.status}: ${errorText || response.statusText}`);
};

const apiRequest = async <T>(endpoint: string, options?: RequestInit): Promise<T> => {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    });

    if (!response.ok) {
      await handleApiError(response);
    }

    return await response.json();
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Network error occurred');
  }
};

// Users API
export const fetchUsers = async (): Promise<User[]> => {
  return apiRequest<User[]>('/users');
};

export const fetchUser = async (id: number): Promise<User> => {
  return apiRequest<User>(`/users/${id}`);
};

// Todos API
export const fetchTodos = async (): Promise<Todo[]> => {
  return apiRequest<Todo[]>('/todos');
};

export const fetchUserTodos = async (userId: number): Promise<Todo[]> => {
  return apiRequest<Todo[]>(`/users/${userId}/todos`);
};

export const createTodo = async (todo: Omit<Todo, 'id'>): Promise<Todo> => {
  return apiRequest<Todo>('/todos', {
    method: 'POST',
    body: JSON.stringify(todo),
  });
};

export const updateTodo = async (id: number, updates: Partial<Todo>): Promise<Todo> => {
  return apiRequest<Todo>(`/todos/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(updates),
  });
};

// Utility functions for data processing
export const getUserStats = (todos: Todo[], userId: number) => {
  const userTodos = todos.filter(todo => todo.userId === userId);
  const completedTodos = userTodos.filter(todo => todo.completed);

  return {
    total: userTodos.length,
    completed: completedTodos.length,
    pending: userTodos.length - completedTodos.length,
    completionRate: userTodos.length > 0 ? (completedTodos.length / userTodos.length) * 100 : 0,
  };
};

export const getOverallStats = (todos: Todo[]) => {
  const completed = todos.filter(todo => todo.completed).length;
  const total = todos.length;

  return {
    total,
    completed,
    pending: total - completed,
    completionRate: total > 0 ? (completed / total) * 100 : 0,
  };
};
