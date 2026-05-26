import { DailyQuestsWidget, type Quest } from './DailyQuestsWidget';
import { PlannerWidget } from './PlannerWidget';
import { StatsWidget, type StatLevels } from './StatsWidget';
import { StreaksWidget } from './StreaksWidget';

interface DashboardPageProps {
  quests: Quest[];
  stats: StatLevels;
  onToggleQuest: (id: string) => void;
}

export function DashboardPage({ quests, stats, onToggleQuest }: DashboardPageProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* Left Column: Daily Quests (Tall) */}
      <div className="lg:col-span-1 flex flex-col h-[600px] lg:h-auto">
        <DailyQuestsWidget quests={quests} onToggle={onToggleQuest} />
      </div>

      {/* Right Column Group */}
      <div className="lg:col-span-2 flex flex-col gap-6">
        
        {/* Top Row: Planner & Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1 min-h-[300px]">
          <PlannerWidget />
          <StatsWidget stats={stats} />
        </div>

        {/* Bottom Row: Streaks */}
        <div className="min-h-[200px]">
          <StreaksWidget />
        </div>

      </div>

    </div>
  );
}
