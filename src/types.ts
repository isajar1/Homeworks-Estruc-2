export interface Task {
  id: string;
  title: string;
  done: boolean;
}

export interface Contact {
  id: number;
  name: string;
  phone: string;
}

export interface AppUser {
  uid: string;
  email: string | null;
}

export interface AuthContextType {
  user: AppUser | null;
  loading: boolean;
  error: string;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
}

export interface TasksContextType {
  tasks: Task[];
  addTask: (title: string) => void;
  deleteTask: (id: string) => void;
  toggleTask: (id: string) => void;
  updateTask: (id: string, title: string) => void;
}
