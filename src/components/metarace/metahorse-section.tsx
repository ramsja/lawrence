'use client';

import { motion } from 'framer-motion';
import { Sparkles, Shield, Zap, Palette, Rabbit } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: <Sparkles className="size-5 text-primary" />,
    title: 'Unique Breeds',
    description:
      '5 distinct horse classes from Common to Legendary, each with unique traits and abilities.',
  },
  {
    icon: <Shield className="size-5 text-primary" />,
    title: 'Provably Rare',
    description:
      'On-chain rarity scores and verifiable traits powered by Polygon smart contracts.',
  },
  {
    icon: <Zap className="size-5 text-primary" />,
    title: 'Racing Bonuses',
    description:
      'Higher-tier horses earn multiplier bonuses on race rewards and staking yields.',
  },
  {
    icon: <Palette className="size-5 text-primary" />,
    title: 'Customizable',
    description:
      'Equip accessories, change appearances, and build your dream stable.',
  },
];

const featureVariants = {
  hidden: { opacity: 0, x: 24 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
};

const leftVariants = {
  hidden: { opacity: 0, x: -24 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
};

export function MetaHorseSection() {
  return (
    <section className="py-20 px-4 max-w-7xl mx-auto" id="metahorse">
      {/* Section header */}
      <div className="text-center mb-12">
        <span className="text-xs uppercase tracking-widest text-meta-purple font-semibold">
          NFT COLLECTION
        </span>
        <h2 className="mt-2 text-3xl md:text-4xl font-bold">MetaHorse Classes</h2>
        <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
          Discover and collect unique NFT horses with verifiable rarity and
          on-chain traits
        </p>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Left — image / visual area */}
        <motion.div
          className="relative aspect-video rounded-2xl bg-gradient-to-br from-meta-purple/20 via-background to-meta-magenta/10 border border-meta-border overflow-hidden"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={leftVariants}
        >
          {/* Radial purple glow behind icon */}
          <div className="absolute inset-0 bg-radial-purple" />

          {/* Centered Horse icon placeholder */}
          <div className="relative z-10 flex flex-col items-center justify-center h-full">
            <Rabbit className="w-48 h-48 opacity-20 text-primary" />
          </div>

          {/* Overlaid badge */}
          <div className="absolute bottom-4 left-4 z-20">
            <span className="gradient-border inline-flex items-center bg-background/80 backdrop-blur px-4 py-2 rounded-lg text-sm font-medium">
              Legendary Collection
            </span>
          </div>
        </motion.div>

        {/* Right — feature list */}
        <div className="flex flex-col gap-5">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.title}
              className="flex items-start gap-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={featureVariants}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-meta-surface border border-meta-border flex items-center justify-center">
                {feature.icon}
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{feature.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
