import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Task, Priority } from '@/types/Task';
import { Calendar, Edit, Trash2, CheckCircle, Circle } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onToggleComplete: (taskId: string) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onEdit, onDelete, onToggleComplete }) => {
  const getPriorityColor = (priority: Priority) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-200 hover:bg-red-200 transition-colors duration-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200 hover:bg-yellow-200 transition-colors duration-200';
      case 'low':
        return 'bg-green-100 text-green-800 border-green-200 hover:bg-green-200 transition-colors duration-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200 hover:bg-gray-200 transition-colors duration-200';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <Card className="group w-full transition-all duration-300 ease-in-out hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1 border-2 hover:border-primary/30 bg-gradient-to-br from-white to-gray-50/50">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <CardTitle className="text-lg font-semibold text-gray-900 mb-2 transition-colors duration-200 group-hover:text-primary">
              {task.title}
            </CardTitle>
            <CardDescription className="text-gray-600 mb-3 line-clamp-2 transition-colors duration-200 group-hover:text-gray-700">
              {task.description}
            </CardDescription>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onToggleComplete(task.id)}
            className="ml-2 flex-shrink-0 transition-all duration-200 hover:scale-110 hover:bg-primary/10 group/toggle"
            aria-label={task.isCompleted ? 'Mark as incomplete' : 'Mark as complete'}
          >
            {task.isCompleted ? (
              <CheckCircle className="h-5 w-5 text-green-600 transition-all duration-200 group-hover/toggle:scale-110" />
            ) : (
              <Circle className="h-5 w-5 text-gray-400 transition-all duration-200 group-hover/toggle:scale-110 group-hover/toggle:text-primary" />
            )}
          </Button>
        </div>
      </CardHeader>

      <CardContent className="pb-3">
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <Badge className={`${getPriorityColor(task.priority)} border capitalize transition-all duration-200 hover:scale-105`}>
            {task.priority}
          </Badge>
          <div className="flex items-center gap-1 text-sm text-gray-500 transition-colors duration-200 group-hover:text-gray-600">
            <Calendar className="h-4 w-4 transition-transform duration-200 group-hover:rotate-12" />
            <span>Due: {formatDate(task.dueDate)}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2 text-sm text-gray-500 transition-colors duration-200 group-hover:text-gray-600">
          <span>Status: </span>
          <Badge 
            variant={task.isCompleted ? "default" : "secondary"}
            className="transition-all duration-200 hover:scale-105"
          >
            {task.isCompleted ? 'Completed' : 'Pending'}
          </Badge>
        </div>
      </CardContent>

      <CardFooter className="pt-0">
        <div className="flex w-full gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onEdit(task)}
            className="flex-1 transition-all duration-200 hover:bg-primary hover:text-primary-foreground hover:scale-105 hover:shadow-md group/edit"
            aria-label="Edit task"
          >
            <Edit className="h-4 w-4 mr-2 transition-transform duration-200 group-hover/edit:rotate-12" />
            Edit
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={() => onDelete(task.id)}
            className="flex-1 transition-all duration-200 hover:scale-105 hover:shadow-md group/delete"
            aria-label="Delete task"
          >
            <Trash2 className="h-4 w-4 mr-2 transition-transform duration-200 group-hover/delete:shake" />
            Delete
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default TaskCard;