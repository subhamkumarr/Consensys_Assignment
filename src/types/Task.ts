// TODO: Complete the Task interface
// Hint: What properties should a task have?

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  isCompleted: boolean;
  dueDate: string;
  createdAt: string;
}

export type Priority = 'high' | 'medium' | 'low';

export type TaskFormData = {
  title: string;
  description: string;
  priority: Priority;
  dueDate: string;
};