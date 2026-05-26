import { BentoCard } from './BentoCard';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { Activity } from 'lucide-react';

export interface StatLevels {
  Physique: number;
  Mental: number;
  Discipline: number;
  Santé: number;
}

interface StatsWidgetProps {
  stats: StatLevels;
}

export function StatsWidget({ stats }: StatsWidgetProps) {
  const data = [
    { subject: 'Physique', A: stats.Physique, fullMark: 100 },
    { subject: 'Mental', A: stats.Mental, fullMark: 100 },
    { subject: 'Discipline', A: stats.Discipline, fullMark: 100 },
    { subject: 'Santé', A: stats.Santé, fullMark: 100 },
  ];

  return (
    <BentoCard className="p-6 flex flex-col h-full min-h-[300px]">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Activity className="w-5 h-5 text-nature-500" />
          Statistiques
        </h2>
      </div>
      
      <div className="flex-1 w-full min-h-[220px] -ml-4">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
            <PolarGrid stroke="#27272a" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: '#a1a1aa', fontSize: 12 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
            <Radar
              name="Niveau"
              dataKey="A"
              stroke="#51b77c"
              strokeWidth={2}
              fill="#51b77c"
              fillOpacity={0.4}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </BentoCard>
  );
}
