
import React, { useState } from 'react';
import { Plus, Trash2, Check, Hammer, Droplets } from 'lucide-react';
import { Task, ContrabandItem } from '../types';

interface TaskListProps {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  onTaskComplete: () => void;
  equippedItems?: ContrabandItem[];
  lastWateredDate?: string;
  onWaterPlant?: () => void;
}

const TaskList: React.FC<TaskListProps> = ({ 
    tasks, 
    setTasks, 
    onTaskComplete, 
    equippedItems = [], 
    lastWateredDate,
    onWaterPlant
}) => {
  const [newTask, setNewTask] = useState('');
  const [smashingTaskId, setSmashingTaskId] = useState<string | null>(null);

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks([...tasks, { id: Date.now().toString(), text: newTask, completed: false }]);
    setNewTask('');
  };

  const toggleTask = (id: string) => {
    if (smashingTaskId === id) return;

    const task = tasks.find(t => t.id === id);
    if (!task) return;

    if (!task.completed) {
        setSmashingTaskId(id);
        setTimeout(() => {
            setTasks(tasks.map(t => {
                if (t.id === id) {
                    onTaskComplete();
                    return { ...t, completed: true };
                }
                return t;
            }));
            setSmashingTaskId(null);
        }, 500);
    } else {
        setTasks(tasks.map(t => {
            if (t.id === id) {
                return { ...t, completed: false };
            }
            return t;
        }));
    }
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  // Plant Logic
  const hasPlant = equippedItems.some(i => i.visualId === 'decor_plant');
  const today = new Date().toISOString().split('T')[0];
  const isWatered = lastWateredDate === today;

  return (
    <div className="bg-slate-800 border-4 border-slate-700 p-6 h-full">
      <div className="flex items-center gap-3 mb-6">
        <Hammer className="text-orange-500" size={24} />
        <h2 className="text-2xl text-slate-100 font-bold uppercase tracking-widest">Daily Labor</h2>
      </div>

      {/* LIFE SUPPORT TASKS */}
      {hasPlant && (
          <div className="mb-6 p-4 bg-green-900/20 border-2 border-green-800 rounded">
               <div className="flex items-center justify-between mb-2">
                   <h3 className="text-xs font-bold uppercase text-green-500 tracking-wider flex items-center gap-2">
                       <Droplets size={12} /> Life Support
                   </h3>
                   {isWatered && <span className="text-[10px] text-green-400 font-bold uppercase">Completed</span>}
               </div>
               
               <button
                  onClick={() => {
                      if (!isWatered && onWaterPlant) {
                          onWaterPlant();
                      }
                  }}
                  disabled={isWatered}
                  className={`
                    w-full flex items-center justify-between p-3 border-l-4 transition-all
                    ${isWatered 
                        ? 'bg-green-900/30 border-green-500 opacity-50 cursor-default' 
                        : 'bg-slate-900 border-green-600 hover:bg-slate-800 cursor-pointer'}
                  `}
               >
                   <span className="font-mono text-sm text-slate-200">Water Potted Plant</span>
                   <div className={`
                       w-5 h-5 border-2 flex items-center justify-center
                       ${isWatered ? 'bg-green-600 border-green-600' : 'border-green-600'}
                   `}>
                       {isWatered && <Check size={14} className="text-white" />}
                   </div>
               </button>
               {!isWatered && <div className="text-[10px] text-green-600 mt-1 italic">+5 Cigarettes Bonus</div>}
          </div>
      )}

      <form onSubmit={addTask} className="flex gap-2 mb-6">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Assign new labor task..."
          className="flex-1 bg-slate-900 border-2 border-slate-600 p-2 text-slate-200 focus:outline-none focus:border-orange-500 font-mono placeholder-slate-600"
        />
        <button
          type="submit"
          className="bg-slate-700 border-2 border-slate-600 p-2 text-orange-500 hover:bg-slate-600 transition-colors"
        >
          <Plus size={24} />
        </button>
      </form>

      <ul className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
        {tasks.length === 0 && (
          <li className="text-slate-500 text-center italic py-4">No labor assigned. The warden is watching.</li>
        )}
        {tasks.map((task) => (
          <li 
            key={task.id} 
            className={`
              flex items-center gap-3 p-3 border-l-4 transition-all duration-300 relative overflow-hidden
              ${task.completed 
                ? 'bg-slate-900/50 border-green-600 opacity-50' 
                : 'bg-slate-900 border-orange-500'}
            `}
          >
            {smashingTaskId === task.id && (
                <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                    <Hammer size={48} className="text-orange-500 animate-hammer" />
                </div>
            )}

            <button
              onClick={() => toggleTask(task.id)}
              className={`
                w-6 h-6 border-2 flex items-center justify-center transition-colors relative z-10
                ${task.completed ? 'bg-green-600 border-green-600 text-white' : 'border-slate-500 hover:border-orange-500'}
              `}
            >
              {task.completed && <Check size={16} />}
            </button>
            
            <span className={`flex-1 font-mono text-lg transition-all ${task.completed ? 'line-through text-slate-500' : 'text-slate-200'} relative z-10`}>
              {task.text}
            </span>

            <button 
              onClick={() => deleteTask(task.id)}
              className="text-slate-600 hover:text-red-500 transition-colors relative z-10"
            >
              <Trash2 size={18} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList;
