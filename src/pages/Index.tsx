import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Plus, Database, CheckCircle2, AlertTriangle, Sparkles, X } from 'lucide-react';
import { useTasks } from '@/hooks/useTasks';
import TaskForm from '@/components/TaskForm';
import TaskList from '@/components/TaskList';
import TaskSearch from '@/components/TaskSearch';
import { Task, TaskFormData } from '@/types/Task';

const Index: React.FC = () => {
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  
  const {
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
    getTasksCount,
    getFilteredTasksCount,
    clearAllTasks,
    clearCompletedTasks,
    clearSearch,
    clearError
  } = useTasks();

  const handleAddTask = (taskData: TaskFormData) => {
    try {
      addTask(taskData);
      setShowForm(false);
    } catch (error) {
      console.error('Failed to add task:', error);
      // Error is already handled in the hook
    }
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleUpdateTask = (taskData: TaskFormData) => {
    if (editingTask) {
      const success = updateTask(editingTask.id, taskData);
      if (success) {
        setEditingTask(null);
        setShowForm(false);
      }
    }
  };

  const handleDeleteTask = (taskId: string) => {
    if (confirm('Are you sure you want to delete this task?')) {
      const success = deleteTask(taskId);
      if (!success) {
        // Error is already handled in the hook
        console.error('Failed to delete task');
      }
    }
  };

  const handleToggleComplete = (taskId: string) => {
    const success = toggleTaskComplete(taskId);
    if (!success) {
      // Error is already handled in the hook
      console.error('Failed to toggle task completion');
    }
  };

  const handleClearAll = () => {
    if (confirm('Are you sure you want to delete all tasks? This action cannot be undone.')) {
      clearAllTasks();
    }
  };

  const handleClearCompleted = () => {
    if (confirm('Are you sure you want to delete all completed tasks?')) {
      clearCompletedTasks();
    }
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  const { total, completed, pending } = getTasksCount();
  const { filtered } = getFilteredTasksCount();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex items-center justify-center">
        <div className="text-center animate-in fade-in-50 duration-500">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin mx-auto mb-6"></div>
            <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-t-primary/40 rounded-full animate-ping"></div>
          </div>
          <p className="text-gray-600 text-lg font-medium">Loading your tasks...</p>
          <p className="text-gray-500 text-sm mt-2">Please wait while we fetch your data</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50/30">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-b border-primary/20">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                Task Management App
              </h1>
              <Sparkles className="w-8 h-8 text-primary animate-pulse" />
            </div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Organize your work, track priorities, and stay productive with our intuitive task management system
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Error Display */}
          {error && (
            <div className="mb-6 animate-in slide-in-from-top-4 duration-500">
              <Alert className="border-red-200 bg-red-50">
                <AlertTriangle className="h-4 w-4 text-red-600" />
                <AlertDescription className="text-red-800">
                  {error}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearError}
                    className="ml-2 h-6 px-2 text-red-600 hover:bg-red-100"
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </AlertDescription>
              </Alert>
            </div>
          )}

          {/* Action Bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 p-6 bg-white/80 backdrop-blur-sm rounded-xl border border-white/50 shadow-lg animate-in slide-in-from-top-4 duration-500">
            <div className="flex items-center gap-4">
              <Button
                onClick={() => setShowForm(true)}
                className="bg-primary hover:bg-primary/90 transition-all duration-200 hover:scale-105 hover:shadow-lg group"
                size="lg"
              >
                <Plus className="h-5 w-5 mr-2 transition-transform duration-200 group-hover:rotate-90" />
                Add Task
              </Button>
              <div className="hidden sm:flex items-center gap-2 text-sm text-gray-600 bg-gray-100 px-3 py-2 rounded-lg">
                <Database className="h-4 w-4 text-primary" />
                <span>Tasks stored in localStorage</span>
              </div>
            </div>
            
            {total > 0 && (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 text-sm bg-yellow-50 px-3 py-2 rounded-lg border border-yellow-200">
                  <AlertTriangle className="h-4 w-4 text-yellow-600" />
                  <span className="text-yellow-800 font-medium">Pending: {pending}</span>
                </div>
                <div className="flex items-center gap-1 text-sm bg-green-50 px-3 py-2 rounded-lg border border-green-200">
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  <span className="text-green-800 font-medium">Completed: {completed}</span>
                </div>
                {searchQuery && (
                  <div className="flex items-center gap-1 text-sm bg-blue-50 px-3 py-2 rounded-lg border border-blue-200">
                    <span className="text-blue-800 font-medium">Found: {filtered}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Task Form */}
          <div className="animate-in slide-in-from-top-4 duration-500">
            <TaskForm
              onSubmit={editingTask ? handleUpdateTask : handleAddTask}
              onCancel={handleCancelForm}
              isVisible={showForm}
              editingTask={editingTask}
            />
          </div>

          {/* Task Search */}
          {total > 0 && (
            <TaskSearch
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onClearSearch={clearSearch}
              totalTasks={total}
              filteredTasks={filtered}
            />
          )}

          {/* Task List */}
          <div className="animate-in fade-in-50 duration-700 delay-200">
            <TaskList
              tasks={tasks}
              filteredTasks={filteredTasks}
              searchQuery={searchQuery}
              onEdit={handleEditTask}
              onDelete={handleDeleteTask}
              onToggleComplete={handleToggleComplete}
              onClearAll={handleClearAll}
              onClearCompleted={handleClearCompleted}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;