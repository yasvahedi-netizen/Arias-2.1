
import React from 'react';
import { Priority } from '../types';
import { PRIORITY_COLORS, Icons } from '../constants';

interface PriorityBadgeProps {
  priority: Priority;
}

const PriorityBadge: React.FC<PriorityBadgeProps> = ({ priority }) => {
  const colorClasses = PRIORITY_COLORS[priority];
  const icon = Icons[priority as keyof typeof Icons];

  return (
    <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-semibold ${colorClasses}`}>
      {icon}
      {priority}
    </div>
  );
};

export default PriorityBadge;
