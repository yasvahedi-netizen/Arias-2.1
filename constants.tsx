
import React from 'react';
import { AlertCircle, Clock, CheckCircle2, Trash2, Plus, ChevronDown, ChevronUp, Check } from 'lucide-react';
import { Priority } from './types';

export const PRIORITY_COLORS = {
  [Priority.HIGH]: 'text-red-600 bg-red-50 border-red-100',
  [Priority.MEDIUM]: 'text-amber-600 bg-amber-50 border-amber-100',
  [Priority.LOW]: 'text-emerald-600 bg-emerald-50 border-emerald-100'
};

export const Icons = {
  High: <AlertCircle className="w-4 h-4" />,
  Medium: <Clock className="w-4 h-4" />,
  Low: <CheckCircle2 className="w-4 h-4" />,
  Delete: <Trash2 className="w-5 h-5" />,
  Add: <Plus className="w-5 h-5" />,
  Expand: <ChevronDown className="w-5 h-5" />,
  Collapse: <ChevronUp className="w-5 h-5" />,
  Check: <Check className="w-5 h-5" />
};
