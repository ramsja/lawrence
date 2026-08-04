'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Wallet,
  Coins,
  Trophy,
  Rabbit,
  Zap,
  CheckCircle2,
  Settings2,
  ExternalLink,
  Gamepad2,
  Medal,
  Swords,
  Star,
  Clock,
  Target,
  MapPin,
  Gauge,
  Users,
  Crown,
  Award,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import { useWalletStore } from '@/stores/wallet-store';
import { useNavigationStore } from '@/stores/navigation-store';
import { cn } from '@/lib/utils';

// ── Types ──────────────────────────────────────────────────────────────────

interface Track {
  name: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  distance: string;
  difficultyColor: string;
  icon: MapPin;
}

interface LeaderboardEntry {
  rank: number;
  address: string;
  score: string;
  isCurrentUser?: boolean;
}

// ── Constants ──────────────────────────────────────────────────────────────

const TRACKS: Track[] = [
  {
    name: 'Green Valley',
    difficulty: 'Easy',
    distance: '1200m',
    difficultyColor: 'text-meta-success',
    icon: MapPin,
  },
  {
    name: 'Desert Storm',
    difficulty: 'Medium',
    distance: '1600m',
    difficultyColor: 'text-meta-gold',
    icon: MapPin,
  },
  {
    name: 'Mountain Peak',
    difficulty: 'Hard',
    distance: '2000m',
    difficultyColor: 'text-meta-danger',
    icon: MapPin,
  },
];

const LEADERBOARD_DATA: LeaderboardEntry[] = [
  { rank: 1, address: '0x7a3b...f29d', score: '3,840 MRT' },
  { rank: 2, address: '0x1c5e...8a42', score: '2,915 MRT' },
  { rank: 3, address: '0xb84f...d1c7', score: '2,480 MRT' },
  { rank: 4, address: '0x9e2a...4f63', score: '1,740 MRT' },
  { rank: 5, address: '0x3d6c...7b8e', score: '1,520 MRT' },
  { rank: 6, address: '0xf1a9...c3d5', score: '1,240 MRT', isCurrentUser: true },
  { rank: 7, address: '0x5e8b...2a16', score: '980 MRT' },
  { rank: 8, address: '0xa4d7...6e93', score: '750 MRT' },
];

const FREE_RACES = 5;
const ENTRY_FEE = 20;

// ── Helpers ────────────────────────────────────────────────────────────────

function truncateAddress(addr: string | null): string {
  if (!addr) return '';
  return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
}

function getDifficultyBadgeClass(difficulty: 'Easy' | 'Medium' | 'Hard'): string {
  switch (difficulty) {
    case 'Easy':
      return 'border-meta-success/40 text-meta-success bg-meta-success/10';
    case 'Medium':
      return 'border-meta-gold/40 text-meta-gold bg-meta-gold/10';
    case 'Hard':
      return 'border-meta-danger/40 text-meta-danger bg-meta-danger/10';
  }
}

function getRankColor(rank: number): string {
  if (rank === 1) return 'text-meta-gold';
  if (rank === 2) return 'text-muted-foreground';
  if (rank === 3) return 'text-amber-700';
  return 'text-muted-foreground';
}

function RankDisplay({ rank }: { rank: number }) {
  const colorClass = getRankColor(rank);
  if (rank === 1) {
    return <Crown className="w-4 h-4 mx-auto text-meta-gold" />;
  }
  if (rank === 2) {
    return <Award className="w-4 h-4 mx-auto text-muted-foreground" />;
  }
  if (rank === 3) {
    return <Medal className="w-4 h-4 mx-auto text-amber-700" />;
  }
  return <span className={colorClass}>{rank}</span>;
}

// ── Sub-components ─────────────────────────────────────────────────────────

function GateScreen() {
  const connect = useWalletStore((s) => s.connect);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="max-w-md mx-auto mt-16 text-center"
    >
      <Card className="p-8 rounded-2xl bg-meta-surface border border-meta-border">
        <Wallet className="w-16 h-16 text-primary mx-auto mb-4" />
        <h2 className="text-xl font-semibold">Connect Your Wallet</h2>
        <p className="text-muted-foreground mt-2">
          Link your MetaMask wallet to enter the race lobby and start competing.
        </p>
        <p className="text-sm text-muted-foreground/60 mt-4">
          You&apos;ll need MRT tokens to enter races. New players get 5 free races!
        </p>
        <Button className="mt-6" size="lg" onClick={connect}>
          <Wallet />
          Connect Wallet
        </Button>
        <p className="text-sm text-muted-foreground mt-6">
          Don&apos;t have MetaMask?{' '}
          <a
            href="https://metamask.io"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:text-primary/80 underline underline-offset-4 transition-colors"
          >
            Download here
          </a>
        </p>
      </Card>
    </motion.div>
  );
}

function TrackCard({
  track,
  index,
  isSelected,
  onSelect,
}: {
  track: Track;
  index: number;
  isSelected: boolean;
  onSelect: () => void;
}) {
  const TrackIcon = track.icon;
  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onSelect}
      className={cn(
        'p-3 rounded-lg border text-center cursor-pointer transition-all w-full',
        isSelected
          ? 'border-primary bg-primary/10 glow-purple-sm'
          : 'border-meta-border bg-background hover:border-meta-border-strong hover:bg-meta-surface'
      )}
    >
      <TrackIcon className={cn('w-5 h-5 mx-auto mb-2', isSelected ? 'text-primary' : 'text-muted-foreground')} />
      <p className="text-sm font-medium">{track.name}</p>
      <Badge
        variant="outline"
        className={cn('mt-1.5 text-[10px] px-1.5 py-0', getDifficultyBadgeClass(track.difficulty))}
      >
        {track.difficulty}
      </Badge>
      <p className="text-xs text-muted-foreground mt-1.5">{track.distance}</p>
    </motion.button>
  );
}

function HorseSelectionCard() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: 0.1 }}
      className="flex items-center gap-4 p-4 rounded-lg border border-primary bg-primary/5"
    >
      <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 shrink-0">
        <Rabbit className="w-12 h-12 text-primary" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-sm font-semibold truncate">Shadow Runner</p>
          <Badge variant="outline" className="text-meta-gold border-meta-gold/40 bg-meta-gold/10 text-[10px] shrink-0">
            Legendary
          </Badge>
        </div>
        <p className="text-xs text-muted-foreground mt-1 flex items-center gap-3">
          <span className="flex items-center gap-1">
            <Gauge className="w-3 h-3" />
            Speed: 95
          </span>
          <span className="flex items-center gap-1">
            <Target className="w-3 h-3" />
            Stamina: 88
          </span>
        </p>
      </div>
      <CheckCircle2 className="w-5 h-5 text-meta-success shrink-0" />
    </motion.div>
  );
}

function LeaderboardSkeleton() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="flex items-center gap-3">
          <Skeleton className="w-6 h-4 rounded" />
          <Skeleton className="w-7 h-7 rounded-full" />
          <Skeleton className="h-4 flex-1 rounded" />
          <Skeleton className="w-16 h-4 rounded" />
        </div>
      ))}
    </div>
  );
}

function LeaderboardRow({ entry }: { entry: LeaderboardEntry }) {
  const initials = entry.address.slice(2, 4).toUpperCase();

  return (
    <div
      className={cn(
        'flex items-center gap-3 py-2.5 border-b border-border last:border-0',
        entry.isCurrentUser && 'bg-primary/5 rounded-lg px-2 -mx-2'
      )}
    >
      <span className="text-sm font-bold w-6 text-center shrink-0">
        <RankDisplay rank={entry.rank} />
      </span>
      <div className="bg-primary/20 rounded-full w-7 h-7 flex items-center justify-center text-xs text-primary font-bold shrink-0">
        {initials}
      </div>
      <span className="text-sm flex-1 truncate">{entry.address}</span>
      <span className="text-sm font-semibold text-meta-gold shrink-0">{entry.score}</span>
    </div>
  );
}

// ── Lobby Screen ───────────────────────────────────────────────────────────

function LobbyScreen() {
  const [selectedTrack, setSelectedTrack] = useState(0);
  const [leaderboardLoading, setLeaderboardLoading] = useState(true);
  const [leaderboardTab, setLeaderboardTab] = useState('daily');
  const address = useWalletStore((s) => s.address);
  const mrtBalance = useWalletStore((s) => s.mrtBalance);

  useEffect(() => {
    const timer = setTimeout(() => setLeaderboardLoading(false), 1200);
    return () => clearTimeout(timer);
  }, [leaderboardTab]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      {/* Player Info Bar */}
      <div className="flex flex-wrap gap-4 mb-8">
        {/* Player chip */}
        <div className="flex items-center gap-2">
          <Avatar className="w-8 h-8">
            <AvatarImage src={undefined} alt="Player" />
            <AvatarFallback className="bg-primary/20 text-primary text-xs font-bold">
              {address ? address.slice(2, 4).toUpperCase() : '?'}
            </AvatarFallback>
          </Avatar>
          <span className="text-sm truncate max-w-24">{truncateAddress(address)}</span>
          <span className="w-2 h-2 rounded-full bg-meta-success animate-pulse" />
        </div>

        {/* Balance chip */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-meta-surface border border-meta-border text-sm">
          <Coins className="w-4 h-4 text-meta-gold" />
          <span>{mrtBalance ?? '0'} MRT</span>
        </div>

        {/* Free races chip */}
        <Badge variant="outline" className="text-meta-success border-meta-success/40 bg-meta-success/10">
          {FREE_RACES} Free Races
        </Badge>

        {/* Entry cost chip */}
        <span className="text-sm text-muted-foreground flex items-center gap-1.5">
          <Zap className="w-3.5 h-3.5" />
          Entry: {ENTRY_FEE} MRT
        </span>
      </div>

      {/* Two-column layout */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* ── Left Column: Race Setup ── */}
        <div className="lg:col-span-2">
          <Card className="p-6 rounded-xl bg-meta-surface border border-meta-border gap-0">
            <h3 className="font-semibold mb-6 flex items-center gap-2">
              <Settings2 className="w-4 h-4 text-muted-foreground" />
              Race Setup
            </h3>

            {/* Track Selection */}
            <div className="mb-6">
              <p className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                Select Track
              </p>
              <div className="grid grid-cols-3 gap-3">
                {TRACKS.map((track, idx) => (
                  <TrackCard
                    key={track.name}
                    track={track}
                    index={idx}
                    isSelected={selectedTrack === idx}
                    onSelect={() => setSelectedTrack(idx)}
                  />
                ))}
              </div>
            </div>

            {/* Horse Selection */}
            <div className="mb-6">
              <p className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-1.5">
                <Rabbit className="w-3.5 h-3.5" />
                Select Horse
              </p>
              <RabbitSelectionCard />
            </div>

            <Separator className="my-4" />

            {/* Race Entry */}
            <div className="mt-4">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-muted-foreground">Entry Fee</p>
                  <p className="text-lg font-bold gradient-text-gold">{ENTRY_FEE} MRT</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Multiplier</p>
                  <p className="text-lg font-bold text-meta-success">
                    {TRACKS[selectedTrack].difficulty === 'Easy'
                      ? '1.0x'
                      : TRACKS[selectedTrack].difficulty === 'Medium'
                        ? '1.5x'
                        : '2.5x'}
                  </p>
                </div>
              </div>
              <Button className="w-full mt-4" size="lg" onClick={() => {}}>
                <Zap />
                Start Race
              </Button>
              <p className="text-xs text-muted-foreground text-center mt-2">
                Free races remaining: {FREE_RACES}
              </p>
            </div>
          </Card>
        </div>

        {/* ── Right Column: Leaderboard ── */}
        <div className="lg:col-span-1">
          <Card className="p-6 rounded-xl bg-meta-surface border border-meta-border gap-0">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Trophy className="w-4 h-4 text-meta-gold" />
              Leaderboard
            </h3>

            {/* Tab switcher - underline style */}
            <div className="flex gap-4 mb-4 border-b border-border">
              {(['daily', 'weekly', 'alltime'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setLeaderboardTab(tab)}
                  className={cn(
                    'text-xs font-medium pb-2.5 transition-colors capitalize',
                    leaderboardTab === tab
                      ? 'text-foreground border-b-2 border-primary'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  {tab === 'alltime' ? 'All Time' : tab}
                </button>
              ))}
            </div>

            {/* Leaderboard list */}
            <ScrollArea className="max-h-96">
              <AnimatePresence mode="wait">
                {leaderboardLoading ? (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <LeaderboardSkeleton />
                  </motion.div>
                ) : (
                  <motion.div
                    key={leaderboardTab}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                  >
                    {LEADERBOARD_DATA.map((entry) => (
                      <LeaderboardRow key={entry.rank} entry={entry} />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </ScrollArea>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────

export default function GamePage() {
  const isConnected = useWalletStore((s) => s.status === 'connected');
  const navigate = useNavigationStore((s) => s.navigate);

  return (
    <div className="py-8 px-4 max-w-6xl mx-auto">
      {/* Page Header */}
      <header className="flex items-center gap-3 mb-8">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate('landing')}
          aria-label="Go back to landing"
        >
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <h1 className="text-2xl font-bold">Race Lobby</h1>
        <Badge variant="outline" className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-meta-success animate-pulse" />
          Live
        </Badge>
      </header>

      <AnimatePresence mode="wait">
        {!isConnected ? (
          <GateScreen key="gate" />
        ) : (
          <LobbyScreen key="lobby" />
        )}
      </AnimatePresence>
    </div>
  );
}
