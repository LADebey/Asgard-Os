import { BentoCard } from './BentoCard';
import { Brain, TrendingUp, ArrowUp, BookOpen } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { type StatLevels } from './StatsWidget';

const mentalData = [
  { week: 'S1', score: 30 }, { week: 'S2', score: 32 }, { week: 'S3', score: 31 },
  { week: 'S4', score: 35 }, { week: 'S5', score: 37 }, { week: 'S6', score: 38 },
  { week: 'S7', score: 40 },
];

interface MentalPageProps {
  stats: StatLevels;
}

export function MentalPage({ stats }: MentalPageProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 pb-24">

      {/* Header Card */}
      <BentoCard className="md:col-span-2 xl:col-span-3 p-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-900/20 via-transparent to-transparent pointer-events-none" />
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-teal-900/40 border border-teal-800/50">
            <Brain className="w-8 h-8 text-teal-400" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Mental</h1>
            <p className="text-zinc-400 mt-0.5">Apprentissage, focus et clarté d'esprit</p>
          </div>
          <div className="ml-auto text-right">
            <span className="text-5xl font-bold text-teal-400">{stats.Mental}</span>
            <span className="text-zinc-500 ml-1">/100</span>
            <p className="text-xs text-zinc-500 mt-1 flex items-center justify-end gap-1">
              <ArrowUp className="w-3 h-3 text-teal-500" /> +7 cette semaine
            </p>
          </div>
        </div>
        <div className="mt-6 w-full h-2 bg-zinc-950 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-teal-700 to-teal-400 rounded-full transition-all duration-1000"
            style={{ width: `${stats.Mental}%` }}
          />
        </div>
      </BentoCard>

      {/* Focus Trend */}
      <BentoCard className="md:col-span-2 p-6 min-h-[280px] flex flex-col">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-teal-400" />
          <h2 className="text-lg font-bold text-white">Score Mental</h2>
        </div>
        <div className="flex-1 min-h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={mentalData}>
              <defs>
                <linearGradient id="mentalGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2dd4bf" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#2dd4bf" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
              <XAxis dataKey="week" tick={{ fill: '#71717a', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#71717a', fontSize: 12 }} axisLine={false} tickLine={false} domain={[20, 50]} />
              <Tooltip contentStyle={{ background: '#18181b', border: '1px solid #3f3f46', borderRadius: '12px', color: '#e4e4e7' }} cursor={{ stroke: '#2dd4bf', strokeWidth: 1, strokeDasharray: '4 4' }} />
              <Area type="monotone" dataKey="score" stroke="#2dd4bf" strokeWidth={2} fill="url(#mentalGrad)" dot={{ fill: '#2dd4bf', strokeWidth: 0, r: 4 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </BentoCard>

      {/* Reading & Learning */}
      <BentoCard className="p-6 flex flex-col gap-4">
        <div className="flex items-center gap-2 mb-2">
          <BookOpen className="w-5 h-5 text-teal-400" />
          <h2 className="text-lg font-bold text-white">Apprentissage</h2>
        </div>
        {[
          { label: 'Pages lues / jour', value: '10 pages' },
          { label: 'Méditation', value: '10 min / jour' },
          { label: 'Livres ce mois', value: '1 en cours' },
          { label: 'Journaling', value: '3x / semaine' },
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
