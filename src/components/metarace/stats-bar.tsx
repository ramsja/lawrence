'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, TrendingUp } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

interface StatItem {
  label: string;
  value: string;
  suffix: string;
  trend: string;
  trendUp: boolean;
}

const stats: StatItem[] = [
  { label: 'Total ETH Locked', value: '1,024', suffix: 'ETH', trend: '+12.5%', trendUp: true },
  { label: 'MRT Staked', value: '2.4M', suffix: 'MRT', trend: '+8.3%', trendUp: true },
  { label: 'NFT Holders', value: '12,847', suffix: '', trend: '+5.1%', trendUp: true },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function StatsBar() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="py-6 px-4 border-y border-meta-border bg-meta-surface/50">
      <motion.div
        className="max-w-5xl mx-auto flex flex-wrap justify-between items-center gap-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {stats.map((stat) => (
          <motion.div
            key={stat.label}
            className="flex flex-col items-center sm:items-start"
            variants={itemVariants}
          >
            <span className="text-xs text-muted-foreground uppercase tracking-wider font-medium">
              {stat.label}
            </span>
            <div className="flex items-baseline gap-1.5 mt-1">
              {loaded ? (
                <>
                  <span className="text-2xl md:text-3xl font-bold text-foreground">
                    {stat.value}
                  </span>
                  {stat.suffix && (
                    <span className="text-sm text-meta-purple font-medium">
                      {stat.suffix}
                    </span>
                  )}
                </>
              ) : (
                <Skeleton className="h-8 w-28 rounded-md" />
              )}
            </div>
            <div className="flex items-center gap-1 mt-1">
              <TrendingUp className="size-3.5 text-meta-success" />
              <span className={`text-xs font-medium ${stat.trendUp ? 'text-meta-success' : 'text-meta-danger'}`}>
                {stat.trend}
              </span>
              {stat.trendUp ? (
                <ArrowUpRight className="size-3 text-meta-success" />
              ) : null}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
