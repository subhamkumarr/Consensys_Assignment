import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, X, Filter } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface TaskSearchProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onClearSearch: () => void;
  totalTasks: number;
  filteredTasks: number;
}

const TaskSearch: React.FC<TaskSearchProps> = ({
  searchQuery,
  onSearchChange,
  onClearSearch,
  totalTasks,
  filteredTasks
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const handleSearchChange = (value: string) => {
    onSearchChange(value);
  };

  const handleClearSearch = () => {
    onClearSearch();
  };

  return (
    <div className="mb-6 animate-in slide-in-from-top-4 duration-500">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <Input
          type="text"
          placeholder="Search tasks by title, description, priority, or status..."
          value={searchQuery}
          onChange={(e) => handleSearchChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={`pl-10 pr-12 transition-all duration-200 ${
            isFocused 
              ? 'ring-2 ring-primary/20 border-primary shadow-lg' 
              : 'border-gray-200 hover:border-gray-300'
          }`}
          aria-label="Search tasks"
        />
        {searchQuery && (
          <Button
            variant="ghost"
            size="icon"
            onClick={handleClearSearch}
            className="absolute inset-y-0 right-0 pr-3 hover:bg-transparent hover:text-gray-600 transition-colors duration-200"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>
      
      {/* Search Results Info */}
      {searchQuery && (
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-primary" />
            <span className="text-sm text-gray-600">
              Showing {filteredTasks} of {totalTasks} tasks
            </span>
          </div>
          
          {filteredTasks === 0 && totalTasks > 0 && (
            <Badge variant="secondary" className="text-xs">
              No results found
            </Badge>
          )}
          
          {filteredTasks > 0 && filteredTasks < totalTasks && (
            <Badge variant="default" className="text-xs">
              {Math.round((filteredTasks / totalTasks) * 100)}% match
            </Badge>
          )}
        </div>
      )}
      
      {/* Search Tips */}
      {!searchQuery && (
        <div className="mt-2 text-xs text-gray-500 text-center">
          💡 Try searching for task titles, descriptions, priorities (high/medium/low), or status (completed/pending)
        </div>
      )}
    </div>
  );
};

export default TaskSearch; 