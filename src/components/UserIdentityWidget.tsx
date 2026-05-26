import { BentoCard } from './BentoCard';
import { User, Ruler, Weight, Target } from 'lucide-react';

export function UserIdentityWidget() {
  return (
    <BentoCard className="p-6 flex flex-col justify-between h-full relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-nature-500/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none" />
      
      <div className="flex items-start gap-4 mb-8">
        <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-nature-900 bg-zinc-800 shrink-0">
          <img src="/avatar.png" alt="Profile" className="w-full h-full object-cover" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Louis</h2>
          <p className="text-nature-500 font-medium text-sm flex items-center gap-1.5 mt-1">
            <Target className="w-4 h-4" />
            Athlete in Training
          </p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="flex flex-col gap-1 p-3 rounded-xl bg-zinc-950/50 border border-zinc-800/50">
          <span className="text-zinc-500 text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5">
            <User className="w-3.5 h-3.5" /> Age
          </span>
          <span className="text-zinc-200 font-medium">28</span>
        </div>
        <div className="flex flex-col gap-1 p-3 rounded-xl bg-zinc-950/50 border border-zinc-800/50">
          <span className="text-zinc-500 text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5">
            <Ruler className="w-3.5 h-3.5" /> Taille
          </span>
          <span className="text-zinc-200 font-medium">180 cm</span>
        </div>
        <div className="flex flex-col gap-1 p-3 rounded-xl bg-zinc-950/50 border border-zinc-800/50">
          <span className="text-zinc-500 text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5">
            <Weight className="w-3.5 h-3.5" /> Poids
          </span>
          <span className="text-zinc-200 font-medium">78 kg</span>
        </div>
      </div>
    </BentoCard>
  );
}
