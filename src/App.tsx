import { useState } from 'react';
import { HeaderWidget } from './components/HeaderWidget';
import { type Quest } from './components/DailyQuestsWidget';
import { type StatLevels } from './components/StatsWidget';
import { DashboardPage } from './components/DashboardPage';
import { ProfilePage } from './components/ProfilePage';
import { PhysiquePage } from './components/PhysiquePage';
import { SantePage } from './components/SantePage';
import { MentalPage } from './components/MentalPage';
import { DisciplinePage } from './components/DisciplinePage';
import { Navigation, type PageName } from './components/Navigation';

const INITIAL_QUESTS: Quest[] = [
  { id: '1', title: 'Musculation (Haut du corps)', completed: false, isDebt: false, category: 'Physique' },
  { id: '2', title: 'Lire 10 pages', completed: false, isDebt: false, category: 'Mental' },
  { id: '3', title: 'Prendre la Créatine', completed: false, isDebt: true, category: 'Santé' },
  { id: '4', title: 'Réveil à 6h00', completed: true, isDebt: false, category: 'Discipline' },
  { id: '5', title: 'Méditation 10 min', completed: false, isDebt: false, category: 'Mental' },
];

const INITIAL_STATS: StatLevels = {
  Physique: 65,
  Mental: 40,
  Discipline: 80,
  Santé: 55,
};

function App() {
  const [activePage, setActivePage] = useState<PageName>('dashboard');
  const [quests, setQuests] = useState<Quest[]>(INITIAL_QUESTS);
  const [stats, setStats] = useState<StatLevels>(INITIAL_STATS);

  const handleToggleQuest = (id: string) => {
    setQuests(currentQuests => {
      const quest = currentQuests.find(q => q.id === id);
      if (!quest) return currentQuests;
      const willBeCompleted = !quest.completed;
      setStats(currentStats => ({
        ...currentStats,
        [quest.category]: Math.min(100, Math.max(0, currentStats[quest.category] + (willBeCompleted ? 5 : -5)))
      }));
      return currentQuests.map(q =>
        q.id === id
          ? { ...q, completed: willBeCompleted, isDebt: willBeCompleted ? false : q.isDebt }
          : q
      );
    });
  };

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <DashboardPage quests={quests} stats={stats} onToggleQuest={handleToggleQuest} />;
      case 'profile':
        return <ProfilePage stats={stats} onNavigate={setActivePage} />;
      case 'physique':
        return <PhysiquePage stats={stats} />;
      case 'santé':
        return <SantePage stats={stats} />;
      case 'mental':
        return <MentalPage stats={stats} />;
      case 'discipline':
        return <DisciplinePage stats={stats} />;
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 p-4 md:p-8 selection:bg-nature-500/30 relative">
      <div className="max-w-7xl mx-auto space-y-6">
        {activePage === 'dashboard' && <HeaderWidget />}
        {renderPage()}
      </div>
      <Navigation activePage={activePage} onChange={setActivePage} />
    </div>
  );
}

export default App;
