import { BentoCard } from './BentoCard';
import { Heart, TrendingUp, ArrowUp, Apple } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { type StatLevels } from './StatsWidget';

const wellnessData = [
  { week: 'S1', score: 48 }, { week: 'S2', score: 50 }, { week: 'S3', score: 52 },
  { week: 'S4', score: 51 }, { week: 'S5', score: 53 }, { week: 'S6', score: 54 },
  { week: 'S7', score: 55 },
];

interface SantePageProps {
  stats: StatLevels;
}

export function SantePage({ stats }: SantePageProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 pb-24">

      {/* Header Card */}
      <BentoCard className="md:col-span-2 xl:col-span-3 p-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/20 via-transparent to-transparent pointer-events-none" />
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-emerald-900/40 border border-emerald-800/50">
            <Heart className="w-8 h-8 text-emerald-400" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Santé</h1>
            <p className="text-zinc-400 mt-0.5">Nutrition, récupération et longévité</p>
          </div>
          <div className="ml-auto text-right">
            <span className="text-5xl font-bold text-emerald-400">{stats.Santé}</span>
            <span className="text-zinc-500 ml-1">/100</span>
            <p className="text-xs text-zinc-500 mt-1 flex items-center justify-end gap-1">
              <ArrowUp className="w-3 h-3 text-emerald-500" /> +3 cette semaine
            </p>
          </div>
        </div>
        <div className="mt-6 w-full h-2 bg-zinc-950 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-700 to-emerald-400 rounded-full transition-all duration-1000"
            style={{ width: `${stats.Santé}%` }}
          />
        </div>
      </BentoCard>

      {/* Wellness Trend */}
      <BentoCard className="md:col-span-2 p-6 min-h-[280px] flex flex-col">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-emerald-400" />
          <h2 className="text-lg font-bold text-white">Score Bien-Être</h2>
        </div>
        <div className="flex-1 min-h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={wellnessData}>
              <defs>
                <linearGradient id="santeGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#34d399" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#34d399" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
              <XAxis dataKey="week" tick={{ fill: '#71717a', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#71717a', fontSize: 12 }} axisLine={false} tickLine={false} domain={[40, 65]} />
              <Tooltip contentStyle={{ background: '#18181b', border: '1px solid #3f3f46', borderRadius: '12px', color: '#e4e4e7' }} cursor={{ stroke: '#34d399', strokeWidth: 1, strokeDasharray: '4 4' }} />
              <Area type="monotone" dataKey="score" stroke="#34d399" strokeWidth={2} fill="url(#santeGrad)" dot={{ fill: '#34d399', strokeWidth: 0, r: 4 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </BentoCard>

      {/* Nutrition */}
      <BentoCard className="p-6 flex flex-col gap-4">
        <div className="flex items-center gap-2 mb-2">
          <Apple className="w-5 h-5 text-emerald-400" />
          <h2 className="text-lg font-bold text-white">Nutrition</h2>
        </div>
        {[
          { label: 'Calories / jour', value: '2 800 kcal' },
          { label: 'Protéines', value: '180 g' },
          { label: 'Hydratation', value: '2.5 L' },
          { label: 'Suppléments', value: 'Créatine, Vitamine D' },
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
