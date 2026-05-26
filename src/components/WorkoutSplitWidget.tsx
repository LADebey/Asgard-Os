import { BentoCard } from './BentoCard';
import { Dumbbell } from 'lucide-react';

export function WorkoutSplitWidget() {
  const split = [
    { day: 'Lundi', focus: 'Push (Pecs, Épaules, Triceps)' },
    { day: 'Mardi', focus: 'Pull (Dos, Biceps, Arrière d\'épaule)' },
    { day: 'Mercredi', focus: 'Legs (Quadriceps, Ischios, Mollets)' },
    { day: 'Jeudi', focus: 'Repos Actif (Cardio léger)' },
    { day: 'Vendredi', focus: 'Upper (Haut du corps complet)' },
    { day: 'Samedi', focus: 'Lower (Bas du corps complet)' },
    { day: 'Dimanche', focus: 'Repos Total' },
  ];

  return (
    <BentoCard className="p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Dumbbell className="w-5 h-5 text-nature-400" />
          Programme Actuel
        </h2>
        <span className="text-xs font-medium px-2 py-1 bg-nature-950/50 text-nature-500 border border-nature-900 rounded-md">
          PPL / Upper Lower
        </span>
      </div>

      <div className="flex-1 space-y-2">
        {split.map((item, i) => (
          <div 
            key={i} 
            className="flex items-center p-3 rounded-xl bg-zinc-950/30 border border-zinc-800/30 hover:border-zinc-700 transition-colors"
          >
            <div className="w-24 shrink-0 font-semibold text-sm text-zinc-400">
              {item.day}
            </div>
            <div className="text-sm font-medium text-zinc-200">
              {item.focus}
            </div>
          </div>
        ))}
      </div>
    </BentoCard>
  );
}
