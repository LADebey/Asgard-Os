import { UserIdentityWidget } from './UserIdentityWidget';
import { StatsWidget, type StatLevels } from './StatsWidget';
import { CategoryBentoBox } from './CategoryBentoBox';
import { HighPriorityTaskWidget } from './HighPriorityTaskWidget';
import { Activity, Brain, Heart, Shield } from 'lucide-react';
import { type PageName } from './Navigation';

interface ProfilePageProps {
  stats: StatLevels;
  onNavigate: (page: PageName) => void;
}

export function ProfilePage({ stats, onNavigate }: ProfilePageProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 pb-24">

      {/* Top Section: Identity + Radar */}
      <div className="md:col-span-2 xl:col-span-3">
        <UserIdentityWidget />
      </div>

      <div className="md:col-span-2 xl:col-span-1 min-h-[300px]">
        <StatsWidget stats={stats} />
      </div>

      {/* 4 Clickable Category Boxes */}
      <CategoryBentoBox
        title="Physique"
        level={stats.Physique}
        icon={Activity}
        description="Force, endurance et esthétique corporelle."
        colorClass="text-nature-400"
        targetPage="physique"
        onNavigate={onNavigate}
      />
      <CategoryBentoBox
        title="Santé"
        level={stats.Santé}
        icon={Heart}
        description="Nutrition, récupération et longévité."
        colorClass="text-emerald-400"
        targetPage="santé"
        onNavigate={onNavigate}
      />
      <CategoryBentoBox
        title="Mental"
        level={stats.Mental}
        icon={Brain}
        description="Apprentissage, focus et clarté d'esprit."
        colorClass="text-teal-400"
        targetPage="mental"
        onNavigate={onNavigate}
      />
      <CategoryBentoBox
        title="Discipline"
        level={stats.Discipline}
        icon={Shield}
        description="Régularité, routines et force mentale."
        colorClass="text-nature-300"
        targetPage="discipline"
        onNavigate={onNavigate}
      />

      {/* High Priority Tasks instead of Workout Split */}
      <div className="md:col-span-2 xl:col-span-4 min-h-[220px]">
        <HighPriorityTaskWidget />
      </div>

    </div>
  );
}
