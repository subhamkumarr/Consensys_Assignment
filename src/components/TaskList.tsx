import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import TaskCard from './TaskCard';
import { Task } from '@/types/Task';
import { Trash2, CheckCircle2, AlertTriangle, Plus, Calendar, Target, Zap, Search } from 'lucide-react';

interface TaskListProps {
  tasks: Task[];
  filteredTasks: Task[];
  searchQuery: string;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onToggleComplete: (taskId: string) => void;
  onClearAll: () => void;
  onClearCompleted: () => void;
}

const TaskList: React.FC<TaskListProps> = ({
  tasks,
  filteredTasks,
  searchQuery,
  onEdit,
  onDelete,
  onToggleComplete,
  onClearAll,
  onClearCompleted
}) => {
  const completedTasks = filteredTasks.filter(task => task.isCompleted);
  const pendingTasks = filteredTasks.filter(task => !task.isCompleted);

  if (tasks.length === 0) {
    return (
      <Card className="border-dashed border-2 border-muted-foreground/20 bg-gradient-to-br from-gray-50 to-white">
        <CardContent className="flex flex-col items-center justify-center py-16 px-6 text-center">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6 animate-pulse">
            <Plus className="w-10 h-10 text-primary" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-3">No tasks yet</h3>
          <p className="text-gray-600 max-w-sm mb-6 leading-relaxed">
            Get started by creating your first task. Click the "Add Task" button above to begin organizing your work.
          </p>
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4" />
              <span>Set priorities</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>Track deadlines</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4" />
              <span>Stay organized</span>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Show search results message when searching
  if (searchQuery && filteredTasks.length === 0) {
    return (
      <Card className="border-dashed border-2 border-muted-foreground/20 bg-gradient-to-br from-gray-50 to-white">
        <CardContent className="flex flex-col items-center justify-center py-16 px-6 text-center">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6 animate-pulse">
            <Search className="w-10 h-10 text-primary" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-3">No tasks found</h3>
          <p className="text-gray-600 max-w-sm mb-6 leading-relaxed">
            No tasks match your search for "<span className="font-medium text-primary">{searchQuery}</span>".
            Try adjusting your search terms or browse all tasks.
          </p>
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4" />
              <span>Search titles</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>Search descriptions</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4" />
              <span>Search priorities</span>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-500">
      {/* Task Statistics */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-6 bg-gradient-to-r from-muted/30 to-muted/50 rounded-xl border border-muted/50 backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
        <div className="flex items-center gap-4">
          <Badge variant="outline" className="text-sm transition-all duration-200 hover:scale-105">
            {searchQuery ? `Found: ${filteredTasks.length}` : `Total: ${tasks.length}`}
          </Badge>
          <Badge variant="secondary" className="text-sm transition-all duration-200 hover:scale-105">
            Pending: {pendingTasks.length}
          </Badge>
          <Badge variant="default" className="text-sm transition-all duration-200 hover:scale-105">
            Completed: {completedTasks.length}
          </Badge>
          {searchQuery && (
            <Badge variant="outline" className="text-sm bg-primary/10 text-primary border-primary/20">
              Search: "{searchQuery}"
            </Badge>
          )}
        </div>
        
        <div className="flex items-center gap-2">
          {completedTasks.length > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={onClearCompleted}
              className="text-xs transition-all duration-200 hover:scale-105 hover:bg-green-50 hover:border-green-200 group"
            >
              <CheckCircle2 className="w-3 h-3 mr-1 transition-transform duration-200 group-hover:rotate-12" />
              Clear Completed
            </Button>
          )}
          {tasks.length > 0 && (
            <Button
              variant="destructive"
              size="sm"
              onClick={onClearAll}
              className="text-xs transition-all duration-200 hover:scale-105 hover:shadow-md group"
            >
              <Trash2 className="w-3 h-3 mr-1 transition-transform duration-200 group-hover:shake" />
              Clear All
            </Button>
          )}
        </div>
      </div>

      {/* Pending Tasks */}
      {pendingTasks.length > 0 && (
        <div className="space-y-4 animate-in slide-in-from-left-5 duration-500">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
            <AlertTriangle className="w-5 h-5 text-yellow-500" />
            Pending Tasks ({pendingTasks.length})
          </h3>
          <div className="grid gap-4">
            {pendingTasks.map((task, index) => (
              <div
                key={task.id}
                className="animate-in slide-in-from-left-5 duration-500"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <TaskCard
                  task={task}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  onToggleComplete={onToggleComplete}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Completed Tasks */}
      {completedTasks.length > 0 && (
        <div className="space-y-4 animate-in slide-in-from-right-5 duration-500">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <CheckCircle2 className="w-5 h-5 text-green-500" />
            Completed Tasks ({completedTasks.length})
          </h3>
          <div className="grid gap-4">
            {completedTasks.map((task, index) => (
              <div
                key={task.id}
                className="animate-in slide-in-from-right-5 duration-500"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <TaskCard
                  task={task}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  onToggleComplete={onToggleComplete}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Progress Indicator */}
      {tasks.length > 0 && (
        <div className="mt-8 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200/50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-blue-900">
              {searchQuery ? 'Search Results Progress' : 'Overall Progress'}
            </span>
            <span className="text-sm text-blue-700">
              {Math.round((completedTasks.length / filteredTasks.length) * 100)}%
            </span>
          </div>
          <div className="w-full bg-blue-200 rounded-full h-2 transition-all duration-500 ease-out">
            <div
              className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2 rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${(completedTasks.length / filteredTasks.length) * 100}%` }}
            ></div>
          </div>
          <p className="text-xs text-blue-600 mt-2">
            {completedTasks.length} of {filteredTasks.length} tasks completed
            {searchQuery && ` (filtered from ${tasks.length} total)`}
          </p>
        </div>
      )}
    </div>
  );
};

export default TaskList; 