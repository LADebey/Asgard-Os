import { BentoCard } from './BentoCard';
import { AlertTriangle, ChevronRight } from 'lucide-react';

interface HighPriorityTask {
  id: string;
  title: string;
  description: string;
  category: string;
}

const PRIORITY_TASKS: HighPriorityTask[] = [
  {
    id: '1',
    title: 'Prendre la Créatine',
    description: 'Tâche manquée hier — Priorité absolue aujourd\'hui.',
    category: 'Santé',
  },
  {
    id: '2',
    title: 'Revoir le plan d\'alimentation',
    description: 'Aligner l\'apport calorique avec les objectifs de prise de masse.',
    category: 'Physique',
  },
];

export function HighPriorityTaskWidget() {
  return (
    <BentoCard className="p-6 flex flex-col h-full">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 rounded-lg bg-red-950/50">
          <AlertTriangle className="w-5 h-5 text-red-400" />
        </div>
        <h2 className="text-xl font-bold text-white">Tâches Prioritaires</h2>
      </div>

      <div className="flex-1 space-y-3">
        {PRIORITY_TASKS.map((task) => (
          <div
            key={task.id}
            className="group flex items-center gap-4 p-4 rounded-xl border border-red-900/30 bg-red-950/10 hover:bg-red-950/20 hover:border-red-800/50 transition-all cursor-pointer shadow-[0_0_20px_rgba(220,38,38,0.05)] hover:shadow-[0_0_20px_rgba(220,38,38,0.12)]"
          >
            <div className="flex-1">
              <p className="font-semibold text-zinc-100 mb-0.5">{task.title}</p>
              <p className="text-xs text-zinc-500">{task.description}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold px-2 py-1 rounded-md bg-red-950/60 text-red-400 border border-red-900/50">
                {task.category}
              </span>
              <ChevronRight className="w-4 h-4 text-zinc-600 group-hover:text-red-400 transition-colors" />
            </div>
          </div>
        ))}
      </div>
    </BentoCard>
  );
}
