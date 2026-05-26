import { BentoCard } from './BentoCard';
import { TrendingUp } from 'lucide-react';
import { cn } from '../utils';

export function StreaksWidget() {
  // Generate mock 30 days data
  const days = Array.from({ length: 30 }).map((_, i) => {
    // Random activity level 0-4
    // Make recent days more active to show the streak
    const isActive = i > 18; // last 11 days active streak
    const level = isActive ? Math.floor(Math.random() * 3) + 2 : Math.floor(Math.random() * 4);
    return { id: i, level };
  });

  const getOpacityClass = (level: number) => {
    switch (level) {
      case 0: return 'bg-zinc-950 border border-zinc-800';
      case 1: return 'bg-nature-900 border border-nature-800/50';
      case 2: return 'bg-nature-700 border border-nature-600/50';
      case 3: return 'bg-nature-500 border border-nature-400/50';
      case 4: return 'bg-nature-400 border border-nature-300/50';
      default: return 'bg-zinc-950 border border-zinc-800';
    }
  };

  return (
    <BentoCard className="p-6 flex flex-col justify-between h-full">
      <div>
        <h2 className="text-xl font-bold text-white flex items-center gap-2 mb-2">
          <TrendingUp className="w-5 h-5 text-nature-400" />
          Mur des Séries
        </h2>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-nature-950/50 border border-nature-900 rounded-full mb-6 text-sm font-medium text-nature-400 shadow-[0_0_15px_rgba(81,183,124,0.1)]">
          🔥 Série : 11 Jours
        </div>
      </div>

      <div className="flex gap-1.5 flex-wrap">
        {days.map((day) => (
          <div
            key={day.id}
            className={cn(
              "w-[calc(10%_-_5px)] aspect-square rounded-[4px] transition-all hover:scale-110 cursor-pointer",
              getOpacityClass(day.level)
            )}
            title={`Niveau d'activité: ${day.level}`}
          />
        ))}
      </div>
    </BentoCard>
  );
}
