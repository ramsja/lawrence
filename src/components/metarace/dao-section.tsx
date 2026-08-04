'use client';

import { motion } from 'framer-motion';
import { Vote, Coins, Gift, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface DaoFeature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const features: DaoFeature[] = [
  {
    icon: <Vote className="size-5 text-primary" />,
    title: 'Proposal Voting',
    description:
      'Stake MRT to vote on platform development and game mechanics.',
  },
  {
    icon: <Coins className="size-5 text-primary" />,
    title: 'Treasury Management',
    description:
      'Community-controlled treasury for ecosystem growth and partnerships.',
  },
  {
    icon: <Gift className="size-5 text-primary" />,
    title: 'Reward Distribution',
    description:
      'DAO members earn a share of platform revenue and exclusive NFTs.',
  },
  {
    icon: <FileText className="size-5 text-primary" />,
    title: 'Transparent Governance',
    description:
      'All proposals and voting records are publicly verifiable on-chain.',
  },
];

const featureGridVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const featureCardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const ctaVariants = {
  hidden: { opacity: 0, x: 24 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
};

export function DaoSection() {
  return (
    <section className="relative py-20 px-4 max-w-7xl mx-auto bg-radial-violet" id="dao">
      {/* Section header */}
      <div className="text-center mb-12">
        <span className="text-xs uppercase tracking-widest text-meta-purple font-semibold">
          GOVERNANCE
        </span>
        <h2 className="mt-2 text-3xl md:text-4xl font-bold">MetaRace DAO</h2>
        <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
          Community-driven governance that shapes the future of the MetaRace
          platform
        </p>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left — feature cards grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          variants={featureGridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              className="p-4 rounded-xl bg-meta-surface border border-meta-border"
              variants={featureCardVariants}
            >
              <div className="w-10 h-10 rounded-lg bg-background border border-meta-border flex items-center justify-center mb-3">
                {feature.icon}
              </div>
              <h3 className="font-semibold text-foreground text-sm">
                {feature.title}
              </h3>
              <p className="text-xs text-muted-foreground mt-1">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Right — CTA card */}
        <motion.div
          className="gradient-border rounded-2xl bg-background border border-meta-border p-8 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={ctaVariants}
        >
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-2xl bg-meta-surface border border-meta-border flex items-center justify-center">
              <Vote className="size-8 text-primary" />
            </div>
          </div>
          <h3 className="text-xl font-bold">Shape the Future of MetaRace</h3>
          <p className="text-muted-foreground mt-2">
            Join the DAO and have a say in the platform's direction.
          </p>
          <Button variant="outline" disabled className="mt-6">
            View Governance
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
