import { BentoCard } from './BentoCard';
import { Shield, TrendingUp, ArrowUp, CalendarCheck } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { type StatLevels } from './StatsWidget';

const disciplineData = [
  { week: 'S1', score: 70 }, { week: 'S2', score: 72 }, { week: 'S3', score: 75 },
  { week: 'S4', score: 74 }, { week: 'S5', score: 77 }, { week: 'S6', score: 78 },
  { week: 'S7', score: 80 },
];

interface DisciplinePageProps {
  stats: StatLevels;
}

export function DisciplinePage({ stats }: DisciplinePageProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 pb-24">

      {/* Header Card */}
      <BentoCard className="md:col-span-2 xl:col-span-3 p-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-nature-900/20 via-transparent to-transparent pointer-events-none" />
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-nature-900/50 border border-nature-800/50">
            <Shield className="w-8 h-8 text-nature-300" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Discipline</h1>
            <p className="text-zinc-400 mt-0.5">Régularité, routines et force mentale</p>
          </div>
          <div className="ml-auto text-right">
            <span className="text-5xl font-bold text-nature-300">{stats.Discipline}</span>
            <span className="text-zinc-500 ml-1">/100</span>
            <p className="text-xs text-zinc-500 mt-1 flex items-center justify-end gap-1">
              <ArrowUp className="w-3 h-3 text-nature-400" /> +2 cette semaine
            </p>
          </div>
        </div>
        <div className="mt-6 w-full h-2 bg-zinc-950 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-nature-700 to-nature-300 rounded-full transition-all duration-1000"
            style={{ width: `${stats.Discipline}%` }}
          />
        </div>
      </BentoCard>

      {/* Discipline Trend */}
      <BentoCard className="md:col-span-2 p-6 min-h-[280px] flex flex-col">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-nature-400" />
          <h2 className="text-lg font-bold text-white">Score Discipline</h2>
        </div>
        <div className="flex-1 min-h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={disciplineData}>
              <defs>
                <linearGradient id="disciplineGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#84d2a3" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#84d2a3" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
              <XAxis dataKey="week" tick={{ fill: '#71717a', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#71717a', fontSize: 12 }} axisLine={false} tickLine={false} domain={[60, 90]} />
              <Tooltip contentStyle={{ background: '#18181b', border: '1px solid #3f3f46', borderRadius: '12px', color: '#e4e4e7' }} cursor={{ stroke: '#84d2a3', strokeWidth: 1, strokeDasharray: '4 4' }} />
              <Area type="monotone" dataKey="score" stroke="#84d2a3" strokeWidth={2} fill="url(#disciplineGrad)" dot={{ fill: '#84d2a3', strokeWidth: 0, r: 4 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </BentoCard>

      {/* Routines */}
      <BentoCard className="p-6 flex flex-col gap-4">
        <div className="flex items-center gap-2 mb-2">
          <CalendarCheck className="w-5 h-5 text-nature-400" />
          <h2 className="text-lg font-bold text-white">Routines</h2>
        </div>
        {[
          { label: 'Réveil', value: '6h00' },
          { label: 'Quêtes complètes / sem.', value: '28 / 35' },
          { label: 'Série actuelle', value: '🔥 11 jours' },
          { label: 'Meilleure série', value: '🏆 21 jours' },
        ].map((s) => (
          <div key={s.label} className="flex justify-between items-center p-3 rounded-xl bg-zinc-950/50 border border-zinc-800/40">
            <span className="text-zinc-400 text-sm">{s.label}</span>
            <span className="text-zinc-100 font-semibold text-sm">{s.value}</span>
          </div>
        ))}
      </BentoCard>

    </div>
  );
}
