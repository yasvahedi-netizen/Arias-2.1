
import React, { useState } from 'react';
import { Task } from '../types';
import { Icons } from '../constants';
import PriorityBadge from './PriorityBadge';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle, onDelete }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className={`group bg-white border rounded-xl mb-3 overflow-hidden transition-all ${
      task.completed ? 'opacity-60 grayscale-[0.3]' : 'shadow-sm hover:shadow-md'
    } ${isExpanded ? 'border-blue-200' : 'border-gray-100'}`}>
      
      {/* Header Row */}
      <div className="flex items-center gap-3 p-4">
        <button
          onClick={() => onToggle(task.id)}
          className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
            task.completed 
              ? 'bg-blue-600 border-blue-600 text-white' 
              : 'border-gray-300 hover:border-blue-400'
          }`}
        >
          {task.completed && Icons.Check}
        </button>

        <div 
          className="flex-grow cursor-pointer"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <h3 className={`text-base font-semibold text-gray-900 transition-all ${
              task.completed ? 'line-through text-gray-400' : ''
            }`}>
              {task.title}
            </h3>
            <div className="flex items-center gap-2">
              <PriorityBadge priority={task.priority} />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
          >
            {isExpanded ? Icons.Collapse : Icons.Expand}
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            {Icons.Delete}
          </button>
        </div>
      </div>

      {/* Expanded Details */}
      {isExpanded && (
        <div className="px-4 pb-4 pt-0 border-t border-gray-50 bg-gray-50/30 animate-in fade-in slide-in-from-top-1 duration-200">
          <div className="mt-3">
            <h4 className="text-xs font-bold text-gray-400 uppercase mb-2">Description</h4>
            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">
              {task.description || "No description provided."}
            </p>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
            <span className="text-[10px] text-gray-400 font-medium italic">
              Created on {new Date(task.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskItem;
