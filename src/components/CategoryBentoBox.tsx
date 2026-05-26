import { BentoCard } from './BentoCard';
import { type LucideIcon } from 'lucide-react';
import { ChevronRight } from 'lucide-react';
import { cn } from '../utils';
import { type PageName } from './Navigation';

interface CategoryBentoBoxProps {
  title: string;
  level: number;
  icon: LucideIcon;
  description: string;
  colorClass: string;
  targetPage: PageName;
  onNavigate: (page: PageName) => void;
}

export function CategoryBentoBox({ title, level, icon: Icon, description, colorClass, targetPage, onNavigate }: CategoryBentoBoxProps) {
  return (
    <BentoCard
      className="p-5 flex flex-col justify-between h-full group transition-all hover:border-zinc-700 cursor-pointer"
      onClick={() => onNavigate(targetPage)}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={cn("p-2.5 rounded-lg bg-zinc-950", colorClass)}>
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex items-center gap-1">
          <div className="flex flex-col items-end">
            <span className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">Niveau</span>
            <span className="text-xl font-bold text-zinc-200">{level}</span>
          </div>
          <ChevronRight className="w-4 h-4 text-zinc-700 group-hover:text-zinc-400 transition-colors ml-1 mt-2" />
        </div>
      </div>

      <div>
        <h3 className="text-lg font-bold text-white mb-1">{title}</h3>
        <p className="text-sm text-zinc-400 line-clamp-2">{description}</p>
      </div>

      {/* Progress bar visual */}
      <div className="mt-4 w-full h-1.5 bg-zinc-950 rounded-full overflow-hidden">
        <div
          className={cn("h-full rounded-full transition-all duration-1000", colorClass.replace('text-', 'bg-'))}
          style={{ width: `${level}%` }}
        />
      </div>
    </BentoCard>
  );
}
