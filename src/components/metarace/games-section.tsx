'use client';

import { motion } from 'framer-motion';
import { Gamepad2, Swords, Store } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useNavigationStore } from '@/stores/navigation-store';

interface GameCard {
  title: string;
  subtitle: string;
  description: string;
  gradient: string;
  icon: React.ReactNode;
  cta: {
    label: string;
    variant: 'default' | 'outline';
    disabled?: boolean;
    onClick?: () => void;
  };
}

const games: GameCard[] = [
  {
    title: 'Stutengarden',
    subtitle: 'Horse Catching RPG',
    description:
      'Catch, train, and race mystical horses in an immersive RPG world.',
    gradient: 'from-purple-900/40 to-background',
    icon: <Gamepad2 className="size-16 text-primary" />,
    cta: {
      label: 'Play Now',
      variant: 'default',
      onClick: () => useNavigationStore.getState().navigate('game'),
    },
  },
  {
    title: 'MetaRace Arena',
    subtitle: 'Competitive Racing',
    description:
      'Head-to-head competitive horse racing with real-time multiplayer action.',
    gradient: 'from-violet-900/40 to-background',
    icon: <Swords className="size-16 text-primary" />,
    cta: { label: 'Coming Soon', variant: 'outline', disabled: true },
  },
  {
    title: 'NFT Marketplace',
    subtitle: 'Trade & Collect',
    description:
      'Buy, sell, and trade unique NFT horses and accessories.',
    gradient: 'from-fuchsia-900/40 to-background',
    icon: <Store className="size-16 text-primary" />,
    cta: { label: 'Coming Soon', variant: 'outline', disabled: true },
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function GamesSection() {
  return (
    <section className="py-20 px-4 max-w-7xl mx-auto" id="games">
      {/* Section header */}
      <div className="text-center mb-12">
        <span className="text-xs uppercase tracking-widest text-meta-purple font-semibold">
          ECOSYSTEM
        </span>
        <h2 className="mt-2 text-3xl md:text-4xl font-bold">Games &amp; DApps</h2>
        <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
          Explore the growing MetaRace gaming ecosystem
        </p>
      </div>

      {/* Cards grid */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {games.map((game) => (
          <motion.div
            key={game.title}
            className={`relative overflow-hidden rounded-xl p-6 md:p-8 border border-meta-border group hover:border-meta-border-strong transition-all duration-300 min-h-[280px] flex flex-col justify-end bg-gradient-to-br ${game.gradient}`}
            variants={cardVariants}
          >
            {/* Decorative icon */}
            <div className="pointer-events-none absolute top-4 right-4 opacity-20">
              {game.icon}
            </div>

            <div className="relative z-10 flex flex-col gap-3">
              <Badge variant="secondary" className="w-fit text-xs">
                {game.subtitle}
              </Badge>
              <h3 className="text-xl font-bold">{game.title}</h3>
              <p className="text-sm text-muted-foreground">
                {game.description}
              </p>
              <div className="mt-2">
                <Button
                  variant={game.cta.variant}
                  disabled={game.cta.disabled}
                  onClick={game.cta.onClick}
                >
                  {game.cta.label}
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
