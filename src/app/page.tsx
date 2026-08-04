'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useNavigationStore } from '@/stores/navigation-store';
import { Header } from '@/components/metarace/header';
import GamePage from '@/components/metarace/game-page';
import { TokenPage } from '@/components/metarace/token-page';
import ProfilePage from '@/components/metarace/profile-page';
import MarketplacePage from '@/components/metarace/marketplace-page';
import { LandingPage } from '@/components/metarace/landing-page';

const viewComponents: Record<string, React.ComponentType> = {
  landing: LandingPage,
  game: GamePage,
  token: TokenPage,
  profile: ProfilePage,
  marketplace: MarketplacePage,
};

export default function Home() {
  const currentView = useNavigationStore((s) => s.currentView);
  const ViewComponent = viewComponents[currentView] || LandingPage;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <ViewComponent />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
