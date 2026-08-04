'use client';

import { motion } from 'framer-motion';
import { Gamepad2, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigationStore } from '@/stores/navigation-store';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export function HeroSection() {
  const navigate = useNavigationStore((s) => s.navigate);

  const scrollToGames = () => {
    document.getElementById('games')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center bg-radial-purple">
      {/* Decorative blurred gradient circles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-meta-purple opacity-20 blur-[120px]" />
        <div className="absolute top-1/3 -right-32 h-80 w-80 rounded-full bg-meta-magenta opacity-20 blur-[120px]" />
        <div className="absolute -bottom-16 left-1/3 h-72 w-72 rounded-full bg-meta-purple opacity-20 blur-[120px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-meta-surface border border-meta-border px-3 py-1.5 text-xs font-medium text-muted-foreground">
            🏆 Web3 Horse Racing on Polygon
          </span>
        </motion.div>

        <motion.h1
          className="mt-6 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight gradient-text"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Race. Stake. Earn.
        </motion.h1>

        <motion.p
          className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          Build your NFT horse stable, compete in live races, and earn MRT
          tokens in the MetaRace universe.
        </motion.p>

        <motion.div
          className="mt-8 flex gap-4 justify-center"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Button
            size="lg"
            className="px-8 py-3"
            onClick={() => navigate('game')}
          >
            <Gamepad2 className="size-5" />
            Play Now
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="px-8 py-3 border-meta-border"
            onClick={scrollToGames}
          >
            <ChevronDown className="size-5" />
            Learn More
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
