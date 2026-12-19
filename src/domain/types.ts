export type Priority = 'low' | 'medium' | 'high';
export type StatusFilter = 'all' | 'completed' | 'incomplete';
export type PriorityFilter = 'all' | Priority;
export type SortOption = 'due' | 'newest' | 'oldest' | 'az' | 'za';

export interface Task {
  id: string;
  userId: string;
  title: string;
  description: string;
  dueDate: string;
  priority: Priority;
  isCompleted: boolean;
  createdAt: string;
}

export interface UserProfile {
  uid: string;
  email: string | null;
  displayName?: string | null;
}