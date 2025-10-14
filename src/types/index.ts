export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

export interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

export interface TaskContextType {
  users: User[];
  todos: Todo[];
  filteredTodos: Todo[];
  selectedUserId: number | null;
  searchTerm: string;
  filterStatus: 'all' | 'completed' | 'pending';
  isLoading: boolean;
  error: string | null;
  setSelectedUserId: (userId: number | null) => void;
  setSearchTerm: (term: string) => void;
  setFilterStatus: (status: 'all' | 'completed' | 'pending') => void;
  createTodo: (title: string, userId: number) => Promise<void>;
  updateTodo: (id: number, updates: Partial<Todo>) => Promise<void>;
  refreshData: () => Promise<void>;
}

export interface UserCardProps {
  user: User;
  todoCount: number;
  completedCount: number;
  onSelect: () => void;
  isSelected: boolean;
}

export interface TodoItemProps {
  todo: Todo;
  handleChange: (id: number, completed: boolean) => Promise<void>;
}

export interface StatsCardProps {
  title: string;
  value: number;
  total?: number;
  color: string;
}

export interface ApiError {
  message: string;
  status?: number;
}
