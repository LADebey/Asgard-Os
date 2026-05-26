import { BentoCard } from './BentoCard';
import { WorkoutSplitWidget } from './WorkoutSplitWidget';
import { Dumbbell, TrendingUp, Zap, ArrowUp } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { type StatLevels } from './StatsWidget';

const strengthData = [
  { week: 'S1', force: 52 }, { week: 'S2', force: 55 }, { week: 'S3', force: 54 },
  { week: 'S4', force: 58 }, { week: 'S5', force: 61 }, { week: 'S6', force: 63 },
  { week: 'S7', force: 65 },
];

interface PhysiquePageProps {
  stats: StatLevels;
}

export function PhysiquePage({ stats }: PhysiquePageProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 pb-24">

      {/* Header Card */}
      <BentoCard className="md:col-span-2 xl:col-span-3 p-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-nature-900/20 via-transparent to-transparent pointer-events-none" />
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-nature-900/50 border border-nature-800/50">
            <Dumbbell className="w-8 h-8 text-nature-400" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Physique</h1>
            <p className="text-zinc-400 mt-0.5">Force, endurance et esthétique corporelle</p>
          </div>
          <div className="ml-auto text-right">
            <span className="text-5xl font-bold text-nature-400">{stats.Physique}</span>
            <span className="text-zinc-500 ml-1">/100</span>
            <p className="text-xs text-zinc-500 mt-1 flex items-center justify-end gap-1">
              <ArrowUp className="w-3 h-3 text-nature-500" /> +5 cette semaine
            </p>
          </div>
        </div>
        {/* Progress bar */}
        <div className="mt-6 w-full h-2 bg-zinc-950 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-nature-700 to-nature-400 rounded-full transition-all duration-1000"
            style={{ width: `${stats.Physique}%` }}
          />
        </div>
      </BentoCard>

      {/* Progression Chart */}
      <BentoCard className="md:col-span-2 p-6 min-h-[280px] flex flex-col">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-nature-400" />
          <h2 className="text-lg font-bold text-white">Progression Force</h2>
        </div>
        <div className="flex-1 min-h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={strengthData}>
              <defs>
                <linearGradient id="strengthGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#51b77c" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#51b77c" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
              <XAxis dataKey="week" tick={{ fill: '#71717a', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#71717a', fontSize: 12 }} axisLine={false} tickLine={false} domain={[45, 75]} />
              <Tooltip
                contentStyle={{ background: '#18181b', border: '1px solid #3f3f46', borderRadius: '12px', color: '#e4e4e7' }}
                cursor={{ stroke: '#51b77c', strokeWidth: 1, strokeDasharray: '4 4' }}
              />
              <Area type="monotone" dataKey="force" stroke="#51b77c" strokeWidth={2} fill="url(#strengthGrad)" dot={{ fill: '#51b77c', strokeWidth: 0, r: 4 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </BentoCard>

      {/* Quick Stats */}
      <BentoCard className="p-6 flex flex-col gap-4">
        <div className="flex items-center gap-2 mb-2">
          <Zap className="w-5 h-5 text-nature-400" />
          <h2 className="text-lg font-bold text-white">Stats Clés</h2>
        </div>
        {[
          { label: 'Séances / semaine', value: '5' },
          { label: 'Volume total', value: '~18 000 kg' },
          { label: 'Récupération', value: '7.5 / 10' },
          { label: 'PR Soulevé de Terre', value: '140 kg' },
        ].map((s) => (
          <div key={s.label} className="flex justify-between items-center p-3 rounded-xl bg-zinc-950/50 border border-zinc-800/40">
            <span className="text-zinc-400 text-sm">{s.label}</span>
            <span className="text-zinc-100 font-semibold text-sm">{s.value}</span>
          </div>
        ))}
      </BentoCard>

      {/* Workout Split - Full Width */}
      <div className="md:col-span-2 xl:col-span-3 min-h-[400px]">
        <WorkoutSplitWidget />
      </div>

    </div>
  );
}
