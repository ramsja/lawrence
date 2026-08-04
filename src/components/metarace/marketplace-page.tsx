'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Search,
  Store,
  TrendingUp,
  Package,
  Rabbit,
  Shield,
  Gem,
  ArrowRight,
  Filter,
  SlidersHorizontal,
  ChevronDown,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { useWalletStore } from '@/stores/wallet-store';
import { useNavigationStore } from '@/stores/navigation-store';
import { cn } from '@/lib/utils';
import { MetaRaceFooter } from './footer';

const FILTER_CATEGORIES = ['All', 'Horses', 'Accessories', 'Tracks'] as const;
type FilterCategory = (typeof FILTER_CATEGORIES)[number];

interface CollectionPreview {
  name: string;
  items: string;
  icon: typeof Rabbit;
}

const COLLECTIONS: CollectionPreview[] = [
  { name: 'MetaHorses Gen 1', items: '0 items', icon: Rabbit },
  { name: 'Racing Accessories', items: '0 items', icon: Shield },
  { name: 'Legendary Tracks', items: '0 items', icon: Gem },
];

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
};

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.4, ease: 'easeOut' },
  }),
};

export default function MarketplacePage() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigationStore((s) => s.navigate);

  return (
    <div className="min-h-screen flex flex-col">
      <div className="py-8 px-4 max-w-7xl mx-auto w-full">
        <motion.div
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          {/* Page Header */}
          <div className="flex items-center gap-3 mb-8">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate('landing')}
              aria-label="Back to landing"
            >
              <ArrowLeft className="size-5" />
            </Button>
            <h1 className="text-2xl font-bold">Marketplace</h1>
            <Badge variant="outline">Beta</Badge>
          </div>

          {/* Top Bar */}
          <div className="flex flex-wrap items-center gap-4 mb-8">
            {/* Search Input */}
            <div className="relative flex-1 min-w-[200px] max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
              <Input
                placeholder="Search horses, items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>

            {/* Filter Buttons */}
            <div className="flex gap-2">
              {FILTER_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveFilter(category)}
                  className={cn(
                    'px-3 py-1.5 rounded-md text-sm font-medium transition-colors',
                    activeFilter === category
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-meta-surface border border-meta-border hover:bg-meta-surface-hover text-foreground'
                  )}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Sort Display (non-interactive placeholder) */}
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <SlidersHorizontal className="size-4" />
              <span>Sort: Recently Added</span>
              <ChevronDown className="size-3.5" />
            </div>
          </div>

          {/* Empty State */}
          <div className="py-20 text-center">
            <Store className="w-20 h-20 text-muted-foreground/20 mx-auto mb-6" />
            <h2 className="text-xl font-semibold text-foreground">
              Marketplace Coming Soon
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto mt-3">
              The MetaRace NFT marketplace is under development. Stake your MRT
              tokens and get ready to trade unique horses and accessories.
            </p>
            <div className="flex gap-3 justify-center mt-8">
              <Button
                variant="outline"
                onClick={() => navigate('token')}
              >
                <TrendingUp className="size-4" />
                Stake MRT
              </Button>
              <Button disabled>
                <Package className="size-4" />
                View Collections
              </Button>
            </div>
          </div>

          {/* Featured Collections Preview */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold mb-6">
              Featured Collections
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {COLLECTIONS.map((collection, index) => {
                const IconComponent = collection.icon;
                return (
                  <motion.div
                    key={collection.name}
                    custom={index}
                    variants={cardVariants}
                    initial="hidden"
                    animate="visible"
                    className={cn(
                      'p-6 rounded-xl bg-meta-surface border border-meta-border',
                      'hover:border-meta-border-strong transition-all duration-300',
                      'group cursor-pointer'
                    )}
                  >
                    {/* Top: Icon + Info */}
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-meta-magenta/20 flex items-center justify-center">
                        <IconComponent className="size-6 text-primary" />
                      </div>
                      <div>
                        <div className="font-semibold">{collection.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {collection.items}
                        </div>
                      </div>
                    </div>

                    {/* Bottom: Floor Price + Arrow */}
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">
                        Floor: -- MRT
                      </span>
                      <ArrowRight className="size-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>

      <MetaRaceFooter />
    </div>
  );
}
