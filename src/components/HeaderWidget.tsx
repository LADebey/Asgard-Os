import { useEffect, useState } from 'react';
import { BentoCard } from './BentoCard';

export function HeaderWidget() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatter = new Intl.DateTimeFormat('fr-FR', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const dateFormatter = new Intl.DateTimeFormat('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  return (
    <BentoCard className="col-span-full h-64 md:h-72 flex flex-col justify-end relative">
      <div className="absolute inset-0 z-0">
        <img 
          src="/banner.png" 
          alt="Forest Cover" 
          className="w-full h-full object-cover opacity-80 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-900/60 to-transparent"></div>
      </div>
      
      <div className="relative z-10 p-6 flex items-end justify-between w-full">
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-zinc-900 shadow-xl bg-zinc-800">
            <img src="/avatar.png" alt="Avatar" className="w-full h-full object-cover" />
          </div>
          <div className="flex flex-col">
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-1">
              Bonjour, Louis
            </h1>
            <p className="text-zinc-400 font-medium capitalize">
              {dateFormatter.format(time)}
            </p>
          </div>
        </div>
        
        <div className="hidden md:flex flex-col items-end">
          <span className="text-5xl font-bold text-white tracking-tighter">
            {formatter.format(time)}
          </span>
          <span className="text-nature-400 font-medium tracking-widest uppercase text-sm mt-1">
            Focus Mode
          </span>
        </div>
      </div>
    </BentoCard>
  );
}
