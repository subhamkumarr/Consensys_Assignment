import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Task, TaskFormData, Priority } from '@/types/Task';
import { Plus, X, AlertCircle, CheckCircle, Sparkles } from 'lucide-react';

interface TaskFormProps {
  onSubmit: (taskData: TaskFormData) => void;
  onCancel: () => void;
  isVisible: boolean;
  editingTask?: Task | null;
}

interface ValidationErrors {
  title?: string;
  description?: string;
  dueDate?: string;
}

const TaskForm: React.FC<TaskFormProps> = ({ onSubmit, onCancel, isVisible, editingTask }) => {
  const [formData, setFormData] = useState<TaskFormData>({
    title: '',
    description: '',
    priority: 'medium',
    dueDate: new Date().toISOString().split('T')[0]
  });

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Update form data when editing task changes
  useEffect(() => {
    if (editingTask) {
      setFormData({
        title: editingTask.title,
        description: editingTask.description,
        priority: editingTask.priority,
        dueDate: editingTask.dueDate
      });
      setErrors({});
      setShowSuccess(false);
    } else {
      setFormData({
        title: '',
        description: '',
        priority: 'medium',
        dueDate: new Date().toISOString().split('T')[0]
      });
      setErrors({});
      setShowSuccess(false);
    }
  }, [editingTask]);

  const validateField = (field: keyof TaskFormData, value: string): string | undefined => {
    switch (field) {
      case 'title':
        if (!value.trim()) {
          return 'Title is required';
        }
        if (value.length > 100) {
          return 'Title must be 100 characters or less';
        }
        return undefined;
      
      case 'description':
        if (value && value.length > 500) {
          return 'Description must be 500 characters or less';
        }
        return undefined;
      
      case 'dueDate':
        if (!value) {
          return 'Due date is required';
        }
        const selectedDate = new Date(value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (selectedDate < today) {
          return 'Due date cannot be in the past';
        }
        return undefined;
      
      default:
        return undefined;
    }
  };

  const validateForm = (): boolean => {
    const newErrors: ValidationErrors = {};
    
    newErrors.title = validateField('title', formData.title);
    newErrors.description = validateField('description', formData.description);
    newErrors.dueDate = validateField('dueDate', formData.dueDate);

    // Remove undefined errors
    Object.keys(newErrors).forEach(key => {
      if (newErrors[key as keyof ValidationErrors] === undefined) {
        delete newErrors[key as keyof ValidationErrors];
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      setIsSubmitting(true);
      
      try {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 500));
        
        onSubmit(formData);
        
        if (!editingTask) {
          // Only show success and reset form for new tasks
          setShowSuccess(true);
          setTimeout(() => {
            setShowSuccess(false);
            setFormData({
              title: '',
              description: '',
              priority: 'medium',
              dueDate: new Date().toISOString().split('T')[0]
            });
            setErrors({});
          }, 2000);
        } else {
          // For editing, just close the form
          onCancel();
        }
      } catch (error) {
        console.error('Error submitting form:', error);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleInputChange = (field: keyof TaskFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors[field as keyof ValidationErrors]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
    
    // Hide success message when user starts editing
    if (showSuccess) {
      setShowSuccess(false);
    }
  };

  const handleBlur = (field: keyof TaskFormData) => {
    const error = validateField(field, formData[field]);
    if (error) {
      setErrors(prev => ({ ...prev, [field]: error }));
    }
  };

  const getCharacterCountColor = (current: number, max: number) => {
    if (current === 0) return 'text-muted-foreground';
    if (current > max * 0.8) return 'text-orange-500';
    if (current > max * 0.9) return 'text-red-500';
    return 'text-green-500';
  };

  if (!isVisible) return null;

  return (
    <Card className="mb-6 border-2 border-primary/20 bg-gradient-to-br from-white to-primary/5 shadow-lg animate-in slide-in-from-top-4 duration-500">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
        <div className="flex items-center gap-2">
          <CardTitle className="flex items-center gap-2">
            {editingTask ? 'Edit Task' : 'Add New Task'}
            {showSuccess && (
              <CheckCircle className="h-5 w-5 text-green-500 animate-in zoom-in-50 duration-300" />
            )}
            {!editingTask && (
              <Sparkles className="h-5 w-5 text-primary animate-pulse" />
            )}
          </CardTitle>
        </div>
        <CardDescription className="text-sm text-muted-foreground">
          {editingTask 
            ? 'Update your task details below' 
            : 'Fill out the form below to create a new task'
          }
        </CardDescription>
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={onCancel}
          className="transition-all duration-200 hover:scale-110 hover:bg-red-50 hover:text-red-600"
        >
          <X className="h-4 w-4" />
        </Button>
      </CardHeader>
      
      <CardContent>
        {showSuccess && (
          <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg animate-in slide-in-from-top-2 duration-300">
            <div className="flex items-center gap-2 text-green-800">
              <CheckCircle className="h-4 w-4 animate-bounce" />
              <span className="text-sm font-medium">Task {editingTask ? 'updated' : 'created'} successfully!</span>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title Field */}
          <div className="space-y-2 group">
            <Label htmlFor="title" className="flex items-center gap-2 text-sm font-medium">
              Title <span className="text-red-500">*</span>
            </Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => handleInputChange('title', e.target.value)}
              onBlur={() => handleBlur('title')}
              placeholder="Enter task title (required)"
              className={`transition-all duration-200 focus:scale-[1.02] ${
                errors.title 
                  ? 'border-red-500 focus:ring-red-500 shadow-red-100' 
                  : 'border-input focus:ring-primary focus:border-primary shadow-primary/20'
              }`}
              disabled={isSubmitting}
            />
            <div className="flex items-center justify-between">
              {errors.title && (
                <div className="flex items-center gap-1 text-sm text-red-500 animate-in slide-in-from-left-2 duration-200">
                  <AlertCircle className="h-3 w-3" />
                  <span>{errors.title}</span>
                </div>
              )}
              <span className={`text-xs transition-colors duration-200 ${getCharacterCountColor(formData.title.length, 100)}`}>
                {formData.title.length}/100
              </span>
            </div>
          </div>

          {/* Description Field */}
          <div className="space-y-2 group">
            <Label htmlFor="description" className="text-sm font-medium">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              onBlur={() => handleBlur('description')}
              placeholder="Enter task description (optional)"
              rows={3}
              className={`transition-all duration-200 focus:scale-[1.01] resize-none ${
                errors.description 
                  ? 'border-red-500 focus:ring-red-500 shadow-red-100' 
                  : 'border-input focus:ring-primary focus:border-primary shadow-primary/20'
              }`}
              disabled={isSubmitting}
            />
            <div className="flex items-center justify-between">
              {errors.description && (
                <div className="flex items-center gap-1 text-sm text-red-500 animate-in slide-in-from-left-2 duration-200">
                  <AlertCircle className="h-3 w-3" />
                  <span>{errors.description}</span>
                </div>
              )}
              <span className={`text-xs transition-colors duration-200 ${getCharacterCountColor(formData.description.length, 500)}`}>
                {formData.description.length}/500
              </span>
            </div>
          </div>

          {/* Priority Field */}
          <div className="space-y-2 group">
            <Label htmlFor="priority" className="text-sm font-medium">Priority</Label>
            <Select
              value={formData.priority}
              onValueChange={(value: Priority) => handleInputChange('priority', value)}
              disabled={isSubmitting}
            >
              <SelectTrigger className="border-input transition-all duration-200 focus:scale-[1.02] focus:ring-primary focus:border-primary shadow-primary/20">
                <SelectValue placeholder="Select priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low" className="flex items-center gap-2 transition-colors duration-200 hover:bg-green-50">
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                  Low Priority
                </SelectItem>
                <SelectItem value="medium" className="flex items-center gap-2 transition-colors duration-200 hover:bg-yellow-50">
                  <div className="w-3 h-3 rounded-full bg-yellow-500 animate-pulse"></div>
                  Medium Priority
                </SelectItem>
                <SelectItem value="high" className="flex items-center gap-2 transition-colors duration-200 hover:bg-red-50">
                  <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></div>
                  High Priority
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Due Date Field */}
          <div className="space-y-2 group">
            <Label htmlFor="dueDate" className="flex items-center gap-2 text-sm font-medium">
              Due Date <span className="text-red-500">*</span>
            </Label>
            <Input
              id="dueDate"
              type="date"
              value={formData.dueDate}
              onChange={(e) => handleInputChange('dueDate', e.target.value)}
              onBlur={() => handleBlur('dueDate')}
              className={`transition-all duration-200 focus:scale-[1.02] ${
                errors.dueDate 
                  ? 'border-red-500 focus:ring-red-500 shadow-red-100' 
                  : 'border-input focus:ring-primary focus:border-primary shadow-primary/20'
              }`}
              disabled={isSubmitting}
            />
            {errors.dueDate && (
              <div className="flex items-center gap-1 text-sm text-red-500 animate-in slide-in-from-left-2 duration-200">
                <AlertCircle className="h-3 w-3" />
                <span>{errors.dueDate}</span>
              </div>
            )}
          </div>

          {/* Form Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button 
              type="submit" 
              className="flex-1 transition-all duration-200 hover:scale-105 hover:shadow-lg disabled:scale-100" 
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  {editingTask ? 'Updating...' : 'Adding...'}
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4 mr-2 transition-transform duration-200 group-hover:rotate-90" />
                  {editingTask ? 'Update Task' : 'Add Task'}
                </>
              )}
            </Button>
            <Button 
              type="button" 
              variant="outline" 
              onClick={onCancel} 
              className="flex-1 transition-all duration-200 hover:scale-105 hover:shadow-md disabled:scale-100"
              disabled={isSubmitting}
            >
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default TaskForm;