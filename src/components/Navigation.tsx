import { Home, User, ChevronLeft } from 'lucide-react';
import { cn } from '../utils';

export type PageName = 'dashboard' | 'profile' | 'physique' | 'santé' | 'mental' | 'discipline';

interface NavigationProps {
  activePage: PageName;
  onChange: (page: PageName) => void;
}

const DETAIL_PAGES: PageName[] = ['physique', 'santé', 'mental', 'discipline'];

export function Navigation({ activePage, onChange }: NavigationProps) {
  const isDetailPage = DETAIL_PAGES.includes(activePage);

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-2 p-2 bg-zinc-900/80 backdrop-blur-xl border border-zinc-800/80 rounded-full shadow-2xl">
        
        {isDetailPage ? (
          <button
            onClick={() => onChange('profile')}
            className="flex items-center gap-2 px-5 py-3 rounded-full transition-all duration-300 font-medium text-sm text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50"
          >
            <ChevronLeft className="w-5 h-5" />
            <span className="hidden sm:inline">Retour</span>
          </button>
        ) : null}

        <button
          onClick={() => onChange('dashboard')}
          className={cn(
            "flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300 font-medium text-sm",
            activePage === 'dashboard'
              ? "bg-nature-500/20 text-nature-400 shadow-[0_0_15px_rgba(81,183,124,0.1)]"
              : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50"
          )}
        >
          <Home className="w-5 h-5" />
          <span className="hidden sm:inline">Dashboard</span>
        </button>

        {!isDetailPage && (
          <button
            onClick={() => onChange('profile')}
            className={cn(
              "flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300 font-medium text-sm",
              activePage === 'profile'
                ? "bg-nature-500/20 text-nature-400 shadow-[0_0_15px_rgba(81,183,124,0.1)]"
                : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50"
            )}
          >
            <User className="w-5 h-5" />
            <span className="hidden sm:inline">Profile</span>
          </button>
        )}

      </div>
    </div>
  );
}
