import { useState, useEffect, useMemo, useCallback } from 'react';
import { Task, TaskFormData } from '@/types/Task';

// Sample data for demonstration
const sampleTasks: Task[] = [
  {
    id: '1',
    title: 'Complete Frontend Assignment',
    description: 'Build a task management application with React, TypeScript, and Tailwind CSS. Implement all required components and functionality.',
    priority: 'high',
    isCompleted: false,
    dueDate: '2024-12-20',
    createdAt: '2024-12-15T10:00:00Z'
  },
  {
    id: '2',
    title: 'Review Code Changes',
    description: 'Go through the pull request and provide feedback on the implementation.',
    priority: 'medium',
    isCompleted: true,
    dueDate: '2024-12-18',
    createdAt: '2024-12-15T09:00:00Z'
  },
  {
    id: '3',
    title: 'Update Documentation',
    description: 'Update the README and API documentation to reflect recent changes.',
    priority: 'low',
    isCompleted: false,
    dueDate: '2024-12-25',
    createdAt: '2024-12-15T08:00:00Z'
  }
];

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Load tasks from localStorage on component mount
  useEffect(() => {
    const loadTasks = async () => {
      try {
        setError(null);
        const savedTasks = localStorage.getItem('tasks');
        
        if (savedTasks) {
          const parsedTasks = JSON.parse(savedTasks);
          if (Array.isArray(parsedTasks)) {
            setTasks(parsedTasks);
          } else {
            throw new Error('Invalid task data format');
          }
        } else {
          // Initialize with sample data if no tasks exist
          setTasks(sampleTasks);
          localStorage.setItem('tasks', JSON.stringify(sampleTasks));
        }
      } catch (error) {
        console.error('Error loading tasks from localStorage:', error);
        setError('Failed to load tasks. Using sample data instead.');
        // Fallback to sample data if localStorage fails
        setTasks(sampleTasks);
      } finally {
        setLoading(false);
      }
    };

    loadTasks();
  }, []);

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    try {
      localStorage.setItem('tasks', JSON.stringify(tasks));
    } catch (error) {
      console.error('Error saving tasks to localStorage:', error);
      setError('Failed to save tasks to localStorage.');
    }
  }, [tasks]);

  // Filter tasks based on search query
  const filteredTasks = useMemo(() => {
    if (!searchQuery.trim()) {
      return tasks;
    }
    
    const query = searchQuery.toLowerCase().trim();
    return tasks.filter(task => 
      task.title.toLowerCase().includes(query) ||
      task.description.toLowerCase().includes(query) ||
      task.priority.toLowerCase().includes(query) ||
      (task.isCompleted ? 'completed' : 'pending').includes(query)
    );
  }, [tasks, searchQuery]);

  // Add new task
  const addTask = useCallback((taskData: TaskFormData): Task => {
    try {
      const newTask: Task = {
        id: crypto.randomUUID(),
        ...taskData,
        isCompleted: false,
        createdAt: new Date().toISOString()
      };
      
      setTasks(prevTasks => [newTask, ...prevTasks]);
      setError(null);
      return newTask;
    } catch (error) {
      console.error('Error adding task:', error);
      setError('Failed to add task. Please try again.');
      throw error;
    }
  }, []);

  // Update existing task
  const updateTask = useCallback((taskId: string, updates: Partial<TaskFormData>): boolean => {
    try {
      setTasks(prevTasks => 
        prevTasks.map(task => 
          task.id === taskId 
            ? { ...task, ...updates }
            : task
        )
      );
      setError(null);
      return true;
    } catch (error) {
      console.error('Error updating task:', error);
      setError('Failed to update task. Please try again.');
      return false;
    }
  }, []);

  // Toggle task completion status
  const toggleTaskComplete = useCallback((taskId: string): boolean => {
    try {
      setTasks(prevTasks => 
        prevTasks.map(task => 
          task.id === taskId 
            ? { ...task, isCompleted: !task.isCompleted }
            : task
        )
      );
      setError(null);
      return true;
    } catch (error) {
      console.error('Error toggling task completion:', error);
      setError('Failed to update task status. Please try again.');
      return false;
    }
  }, []);

  // Delete task
  const deleteTask = useCallback((taskId: string): boolean => {
    try {
      setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
      setError(null);
      return true;
    } catch (error) {
      console.error('Error deleting task:', error);
      setError('Failed to delete task. Please try again.');
      return false;
    }
  }, []);

  // Get task by ID
  const getTaskById = useCallback((taskId: string): Task | undefined => {
    return tasks.find(task => task.id === taskId);
  }, [tasks]);

  // Get tasks count by status
  const getTasksCount = useCallback(() => {
    const total = tasks.length;
    const completed = tasks.filter(task => task.isCompleted).length;
    const pending = total - completed;
    
    return { total, completed, pending };
  }, [tasks]);

  // Get filtered tasks count
  const getFilteredTasksCount = useCallback(() => {
    const total = tasks.length;
    const filtered = filteredTasks.length;
    
    return { total, filtered };
  }, [tasks, filteredTasks]);

  // Clear all tasks
  const clearAllTasks = useCallback(() => {
    try {
      setTasks([]);
      setError(null);
    } catch (error) {
      console.error('Error clearing all tasks:', error);
      setError('Failed to clear tasks. Please try again.');
    }
  }, []);

  // Clear completed tasks
  const clearCompletedTasks = useCallback(() => {
    try {
      setTasks(prevTasks => prevTasks.filter(task => !task.isCompleted));
      setError(null);
    } catch (error) {
      console.error('Error clearing completed tasks:', error);
      setError('Failed to clear completed tasks. Please try again.');
    }
  }, []);

  // Clear search query
  const clearSearch = useCallback(() => {
    setSearchQuery('');
  }, []);

  // Clear error
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    tasks,
    filteredTasks,
    loading,
    error,
    searchQuery,
    setSearchQuery,
    addTask,
    updateTask,
    toggleTaskComplete,
    deleteTask,
    getTaskById,
    getTasksCount,
    getFilteredTasksCount,
    clearAllTasks,
    clearCompletedTasks,
    clearSearch,
    clearError
  };
}; 