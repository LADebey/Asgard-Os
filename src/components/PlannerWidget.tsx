import { useState } from 'react';
import { BentoCard } from './BentoCard';
import { CalendarDays, Circle } from 'lucide-react';
import { cn } from '../utils';

export function PlannerWidget() {
  const [activeTab, setActiveTab] = useState<'week' | 'month'>('week');

  const weekTasks = [
    { id: '1', title: 'Terminer le livre (Chapitres 4-6)' },
    { id: '2', title: 'Préparer le repas du dimanche' },
    { id: '3', title: 'Séance HIIT' },
  ];

  const monthTasks = [
    { id: '4', title: 'Finir le projet "Life OS"' },
    { id: '5', title: 'Courir 50km au total' },
    { id: '6', title: 'Méditer 20 jours' },
  ];

  const tasks = activeTab === 'week' ? weekTasks : monthTasks;

  return (
    <BentoCard className="p-6 flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <CalendarDays className="w-5 h-5 text-zinc-400" />
          Planification
        </h2>
        
        <div className="flex p-1 bg-zinc-950 rounded-lg">
          <button
            onClick={() => setActiveTab('week')}
            className={cn(
              "px-3 py-1.5 text-xs font-medium rounded-md transition-colors",
              activeTab === 'week' ? "bg-zinc-800 text-white shadow-sm" : "text-zinc-500 hover:text-zinc-300"
            )}
          >
            Cette Semaine
          </button>
          <button
            onClick={() => setActiveTab('month')}
            className={cn(
              "px-3 py-1.5 text-xs font-medium rounded-md transition-colors",
              activeTab === 'month' ? "bg-zinc-800 text-white shadow-sm" : "text-zinc-500 hover:text-zinc-300"
            )}
          >
            Ce Mois
          </button>
        </div>
      </div>

      <div className="flex-1 space-y-3">
        {tasks.map((task) => (
          <div key={task.id} className="flex items-center p-3 rounded-lg hover:bg-zinc-800/50 transition-colors group cursor-pointer border border-transparent hover:border-zinc-800">
            <Circle className="w-4 h-4 text-zinc-600 group-hover:text-nature-500 transition-colors mr-3 shrink-0" />
            <span className="text-zinc-300 group-hover:text-zinc-100 transition-colors text-sm font-medium">
              {task.title}
            </span>
          </div>
        ))}
      </div>
    </BentoCard>
  );
}
