import { BentoCard } from './BentoCard';
import { motion } from 'framer-motion';
import { Check, Flame, AlertCircle } from 'lucide-react';
import { cn } from '../utils';

export interface Quest {
  id: string;
  title: string;
  completed: boolean;
  isDebt: boolean;
  category: 'Physique' | 'Mental' | 'Discipline' | 'Santé';
}

interface DailyQuestsWidgetProps {
  quests: Quest[];
  onToggle: (id: string) => void;
}

export function DailyQuestsWidget({ quests, onToggle }: DailyQuestsWidgetProps) {
  return (
    <BentoCard className="p-6 flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Flame className="w-5 h-5 text-nature-500" />
          Quêtes Journalières
        </h2>
        <span className="text-sm font-medium text-zinc-500">
          {quests.filter(q => q.completed).length} / {quests.length}
        </span>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto pr-2 scrollbar-hide">
        {quests.map((quest) => (
          <motion.button
            key={quest.id}
            layout
            onClick={() => onToggle(quest.id)}
            className={cn(
              "w-full flex items-center p-4 rounded-xl text-left transition-all duration-300 relative overflow-hidden group",
              quest.completed 
                ? "bg-nature-900/30 border-nature-800/50" 
                : quest.isDebt
                  ? "bg-zinc-900/50 border-red-900/30 shadow-[0_0_15px_rgba(220,38,38,0.1)] border"
                  : "bg-zinc-800/50 hover:bg-zinc-800 border-zinc-800/50 border hover:border-zinc-700"
            )}
          >
            {quest.isDebt && !quest.completed && (
              <div className="absolute top-0 right-0 p-1.5 bg-red-950/50 rounded-bl-lg">
                <AlertCircle className="w-3 h-3 text-red-500" />
              </div>
            )}
            
            <div 
              className={cn(
                "w-6 h-6 rounded-md border-2 flex items-center justify-center mr-4 shrink-0 transition-colors duration-300",
                quest.completed 
                  ? "bg-nature-500 border-nature-500" 
                  : quest.isDebt
                    ? "border-red-900/50 bg-zinc-900"
                    : "border-zinc-700 bg-zinc-900 group-hover:border-zinc-500"
              )}
            >
              <motion.div
                initial={false}
                animate={{ scale: quest.completed ? 1 : 0, opacity: quest.completed ? 1 : 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <Check className="w-4 h-4 text-white" strokeWidth={3} />
              </motion.div>
            </div>

            <div className="relative flex-1">
              <span 
                className={cn(
                  "block font-medium transition-colors duration-300",
                  quest.completed 
                    ? "text-nature-400" 
                    : quest.isDebt 
                      ? "text-zinc-300" 
                      : "text-zinc-200"
                )}
              >
                {quest.title}
              </span>
              
              {/* Strikethrough line */}
              <motion.div
                className="absolute top-1/2 left-0 h-0.5 bg-nature-500/50"
                initial={false}
                animate={{ width: quest.completed ? '100%' : '0%' }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              />
            </div>
            
            <div className="text-xs font-semibold px-2 py-1 rounded-md bg-zinc-950/50 text-zinc-500 ml-2">
              {quest.category}
            </div>
          </motion.button>
        ))}
      </div>
    </BentoCard>
  );
}
