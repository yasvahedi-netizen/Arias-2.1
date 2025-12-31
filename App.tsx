
import React, { useState, useEffect, useCallback } from 'react';
import { Task, Priority } from './types';
import TaskForm from './components/TaskForm';
import TaskItem from './components/TaskItem';

const STORAGE_KEY = 'taskvault_data_v1';

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [isInitialized, setIsInitialized] = useState(false);

  // Load tasks from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setTasks(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load tasks", e);
      }
    }
    setIsInitialized(true);
  }, []);

  // Save tasks to localStorage when they change
  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    }
  }, [tasks, isInitialized]);

  const handleAddTask = (taskData: Omit<Task, 'id' | 'completed' | 'createdAt'>) => {
    const newTask: Task = {
      ...taskData,
      id: crypto.randomUUID(),
      completed: false,
      createdAt: Date.now(),
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const handleToggleTask = (id: string) => {
    setTasks(prev => prev.map(t => 
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  };

  const handleDeleteTask = (id: string) => {
    if (window.confirm("Are you sure you want to permanently delete this task?")) {
      setTasks(prev => prev.filter(t => t.id !== id));
    }
  };

  const filteredTasks = tasks.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const stats = {
    total: tasks.length,
    active: tasks.filter(t => !t.completed).length,
    completed: tasks.filter(t => t.completed).length,
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white border-b border-gray-200 px-4 py-6 shadow-sm">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">TaskVault</h1>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mt-1">
              Secure Local Storage
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-blue-600">{stats.active}</div>
            <div className="text-[10px] font-bold text-gray-400 uppercase">Tasks Left</div>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8">
        {/* Statistics Bar */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm text-center">
            <div className="text-lg font-bold text-gray-800">{stats.total}</div>
            <div className="text-[10px] text-gray-400 font-bold uppercase">Total</div>
          </div>
          <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm text-center">
            <div className="text-lg font-bold text-blue-600">{stats.active}</div>
            <div className="text-[10px] text-gray-400 font-bold uppercase">Active</div>
          </div>
          <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm text-center">
            <div className="text-lg font-bold text-emerald-600">{stats.completed}</div>
            <div className="text-[10px] text-gray-400 font-bold uppercase">Done</div>
          </div>
        </div>

        {/* Add Task Form */}
        <TaskForm onAdd={handleAddTask} />

        {/* Filter Controls */}
        <div className="flex bg-gray-100 p-1 rounded-lg mb-6 sticky top-28 z-10 shadow-sm">
          {(['all', 'active', 'completed'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`flex-1 py-1.5 px-3 rounded-md text-sm font-semibold capitalize transition-all ${
                filter === f 
                  ? 'bg-white text-blue-600 shadow-sm' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Task List */}
        <div className="space-y-1">
          {filteredTasks.length > 0 ? (
            filteredTasks.map(task => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={handleToggleTask}
                onDelete={handleDeleteTask}
              />
            ))
          ) : (
            <div className="text-center py-12 px-4 bg-white rounded-2xl border-2 border-dashed border-gray-200">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gray-50 mb-3">
                <span className="text-2xl text-gray-400">📝</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">No tasks found</h3>
              <p className="text-sm text-gray-500 max-w-xs mx-auto mt-2">
                {filter === 'all' 
                  ? "Start by adding a new task using the form above. Everything stays on your device." 
                  : `You don't have any ${filter} tasks right now.`}
              </p>
            </div>
          )}
        </div>
      </main>

      {/* Footer Info */}
      <footer className="mt-auto text-center py-8">
        <p className="text-xs text-gray-400 font-medium">
          TaskVault &bull; Secure Local Task Manager
        </p>
        <p className="text-[10px] text-gray-300 mt-1 uppercase tracking-widest">
          100% Offline &bull; Text Only
        </p>
      </footer>
    </div>
  );
};

export default App;
