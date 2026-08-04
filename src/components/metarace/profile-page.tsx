'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Wallet,
  Coins,
  Trophy,
  Target,
  Star,
  Zap,
  Users,
  Crown,
  Medal,
  Pencil,
  Copy,
  Check,
  Clock,
  Rabbit,
  TrendingUp,
  Gamepad2,
  ExternalLink,
  Award,
  Shield,
  MapPin,
  Gift,
  Link2,
  Flag,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { useWalletStore } from '@/stores/wallet-store';
import { useNavigationStore } from '@/stores/navigation-store';
import { cn } from '@/lib/utils';

// ── Types ──────────────────────────────────────────────────────────────────

interface Achievement {
  icon: React.ComponentType<{ className?: string }>;
  name: string;
  description: string;
  unlocked: boolean;
}

// ── Data ───────────────────────────────────────────────────────────────────

const ACHIEVEMENTS: Achievement[] = [
  { icon: Flag, name: 'First Race', description: 'Complete your first race', unlocked: true },
  { icon: Trophy, name: 'First Win', description: 'Win your first race', unlocked: false },
  { icon: Zap, name: 'Speed Demon', description: 'Win in under 30 seconds', unlocked: false },
  { icon: Star, name: 'Perfect Score', description: 'Achieve maximum race score', unlocked: false },
  { icon: Target, name: 'Sharpshooter', description: 'Win 10 races', unlocked: false },
  { icon: Crown, name: 'Champion', description: 'Reach #1 on leaderboard', unlocked: false },
  { icon: Coins, name: 'High Roller', description: 'Earn 10,000 MRT', unlocked: false },
  { icon: Users, name: 'Social Butterfly', description: 'Refer 5 friends', unlocked: false },
];

const REFERRAL_URL = 'https://metarace.io/ref/0x1234...5678';

// ── Helpers ────────────────────────────────────────────────────────────────

function truncateAddress(addr: string | null): string {
  if (!addr) return '';
  return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
}

function getAddressInitials(addr: string | null): string {
  if (!addr) return '?';
  return addr.slice(2, 6).toUpperCase();
}

function getLastFour(addr: string | null): string {
  if (!addr) return '0000';
  return addr.slice(-4).toUpperCase();
}

// ── Sub-components ─────────────────────────────────────────────────────────

function ConnectWalletGate() {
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
          Link your MetaMask wallet to view your racing profile, stats, and achievements.
        </p>
        <p className="text-sm text-muted-foreground/60 mt-4">
          Your profile tracks race history, MRT earnings, and unlocked achievements.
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

function UsernameEditDialogContent({
  currentUsername,
  onSave,
  onClose,
}: {
  currentUsername: string;
  onSave: (name: string) => void;
  onClose: () => void;
}) {
  const [inputValue, setInputValue] = useState(currentUsername);

  const handleSave = useCallback(() => {
    const trimmed = inputValue.trim();
    if (trimmed) {
      onSave(trimmed);
      onClose();
    }
  }, [inputValue, onSave, onClose]);

  return (
    <>
      <DialogHeader>
        <DialogTitle>Edit Username</DialogTitle>
        <DialogDescription>Choose a display name for your profile</DialogDescription>
      </DialogHeader>
      <div className="mt-2">
        <Label htmlFor="username-input" className="sr-only">
          Username
        </Label>
        <Input
          id="username-input"
          placeholder="Enter username"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSave();
          }}
          className="mt-1"
        />
      </div>
      <DialogFooter>
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button onClick={handleSave}>Save</Button>
      </DialogFooter>
    </>
  );
}

function UsernameEditDialog({
  open,
  onOpenChange,
  currentUsername,
  onSave,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentUsername: string;
  onSave: (name: string) => void;
}) {
  const [inputValue, setInputValue] = useState(currentUsername);
  const [dialogKey, setDialogKey] = useState(0);

  const handleOpenChange = useCallback(
    (nextOpen: boolean) => {
      if (nextOpen) {
        setInputValue(currentUsername);
        setDialogKey((k) => k + 1);
      }
      onOpenChange(nextOpen);
    },
    [currentUsername, onOpenChange]
  );

  const handleSave = useCallback(() => {
    const trimmed = inputValue.trim();
    if (trimmed) {
      onSave(trimmed);
      handleOpenChange(false);
    }
  }, [inputValue, onSave, handleOpenChange]);

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="p-6">
        <UsernameEditDialogContent
          key={dialogKey}
          currentUsername={currentUsername}
          onSave={onSave}
          onClose={() => handleOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API not available
    }
  }, [text]);

  return (
    <Button
      variant="ghost"
      size="icon"
      className="size-7 shrink-0"
      onClick={handleCopy}
      aria-label={copied ? 'Copied' : 'Copy address'}
    >
      {copied ? <Check className="w-3.5 h-3.5 text-meta-success" /> : <Copy className="w-3.5 h-3.5" />}
    </Button>
  );
}

function StatCard({
  icon: Icon,
  value,
  label,
}: {
  icon: React.ComponentType<{ className?: string }>;
  value: string;
  label: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="p-4 rounded-xl bg-meta-surface border border-meta-border text-center"
    >
      <Icon className="w-5 h-5 mx-auto mb-2 text-primary" />
      <p className="text-xl font-bold text-foreground">{value}</p>
      <p className="text-xs text-muted-foreground mt-1">{label}</p>
    </motion.div>
  );
}

function AchievementCard({ achievement, index }: { achievement: Achievement; index: number }) {
  const Icon = achievement.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className={cn(
        'p-4 rounded-xl bg-meta-surface border border-meta-border text-center group transition-all',
        'hover:border-meta-border-strong'
      )}
    >
      <div
        className={cn(
          'w-12 h-12 rounded-full bg-meta-surface border border-meta-border mx-auto mb-3 flex items-center justify-center',
          achievement.unlocked && 'glow-purple-sm'
        )}
      >
        <Icon
          className={cn(
            'w-5 h-5',
            achievement.unlocked ? 'text-meta-gold' : 'text-muted-foreground/30'
          )}
        />
      </div>
      <p
        className={cn(
          'text-sm font-medium',
          achievement.unlocked ? 'text-foreground' : 'text-muted-foreground/50'
        )}
      >
        {achievement.name}
      </p>
      <p className="text-xs text-muted-foreground mt-1">{achievement.description}</p>
    </motion.div>
  );
}

// ── Tab: Overview ──────────────────────────────────────────────────────────

function OverviewTab() {
  const navigate = useNavigationStore((s) => s.navigate);
  const [referralCopied, setReferralCopied] = useState(false);

  const handleCopyReferral = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(REFERRAL_URL);
      setReferralCopied(true);
      setTimeout(() => setReferralCopied(false), 2000);
    } catch {
      // Clipboard API not available
    }
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="grid grid-cols-1 md:grid-cols-2 gap-6"
    >
      {/* Staking Info Card */}
      <div className="p-6 rounded-xl bg-meta-surface border border-meta-border">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-primary" />
          Staking Info
        </h3>
        <div className="flex justify-between py-2 text-sm border-b border-border">
          <span className="text-muted-foreground">Total Staked</span>
          <span className="font-medium">0 MRT</span>
        </div>
        <div className="flex justify-between py-2 text-sm border-b border-border">
          <span className="text-muted-foreground">Pending Rewards</span>
          <span className="font-medium">0 MRT</span>
        </div>
        <div className="flex justify-between py-2 text-sm border-b border-border">
          <span className="text-muted-foreground">Current Tier</span>
          <Badge variant="outline">None</Badge>
        </div>
        <div className="flex justify-between py-2 text-sm">
          <span className="text-muted-foreground">Lock Period</span>
          <span className="font-medium">30 Days</span>
        </div>
        <Button variant="outline" className="mt-4" onClick={() => navigate('token')}>
          <ExternalLink className="w-4 h-4" />
          Go to Staking
        </Button>
      </div>

      {/* Referral Card */}
      <div className="p-6 rounded-xl bg-meta-surface border border-meta-border">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <Users className="w-4 h-4 text-primary" />
          Referral Program
        </h3>
        <p className="text-sm text-muted-foreground">
          Share your referral link and earn 5% of your friends&apos; race earnings.
        </p>
        <div className="flex gap-2 mt-4">
          <Input
            readOnly
            value={REFERRAL_URL}
            className="text-sm font-mono flex-1"
          />
          <Button variant="outline" size="default" onClick={handleCopyReferral}>
            {referralCopied ? (
              <Check className="w-4 h-4 text-meta-success" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
            {referralCopied ? 'Copied' : 'Copy'}
          </Button>
        </div>
        <div className="flex gap-4 mt-4 text-sm text-muted-foreground">
          <span>Referrals: <span className="text-foreground font-medium">0</span></span>
          <span>Earned: <span className="text-foreground font-medium">0 MRT</span></span>
        </div>
      </div>
    </motion.div>
  );
}

// ── Tab: Race History ──────────────────────────────────────────────────────

function RaceHistoryTab() {
  const navigate = useNavigationStore((s) => s.navigate);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="py-16 text-center"
    >
      <Clock className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
      <h3 className="text-lg font-medium text-muted-foreground">No Races Yet</h3>
      <p className="text-sm text-muted-foreground/60 mt-1">
        Complete your first race to see your history here.
      </p>
      <Button variant="outline" className="mt-4" onClick={() => navigate('game')}>
        <Gamepad2 className="w-4 h-4" />
        Go to Race Lobby
      </Button>
    </motion.div>
  );
}

// ── Tab: Achievements ─────────────────────────────────────────────────────

function AchievementsTab() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4"
    >
      {ACHIEVEMENTS.map((achievement, index) => (
        <AchievementCard key={achievement.name} achievement={achievement} index={index} />
      ))}
    </motion.div>
  );
}

// ── Tab: Stable ────────────────────────────────────────────────────────────

function StableTab() {
  const navigate = useNavigationStore((s) => s.navigate);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="py-16 text-center"
    >
      <Rabbit className="w-16 h-16 text-muted-foreground/20 mx-auto mb-4" />
      <h3 className="text-lg font-medium text-muted-foreground">Your Stable is Empty</h3>
      <p className="text-sm text-muted-foreground/60 mt-1">
        Stake NFTs or purchase horses to build your racing stable.
      </p>
      <Button variant="outline" className="mt-4" onClick={() => navigate('marketplace')}>
        <ExternalLink className="w-4 h-4" />
        Visit Marketplace
      </Button>
    </motion.div>
  );
}

// ── Connected Profile ──────────────────────────────────────────────────────

function ProfileContent() {
  const address = useWalletStore((s) => s.address);
  const mrtBalance = useWalletStore((s) => s.mrtBalance);
  const [username, setUsername] = useState('');
  const [editDialogOpen, setEditDialogOpen] = useState(false);

  const displayName = username || `Racer #${getLastFour(address)}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      {/* Profile Header Card */}
      <div className="p-6 rounded-2xl bg-meta-surface border border-meta-border mb-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          {/* Avatar */}
          <div className="flex flex-col items-center gap-1">
            <Avatar className="w-16 h-16">
              <AvatarImage src={undefined} alt="Profile" />
              <AvatarFallback className="bg-primary/20 gradient-text text-sm font-bold">
                {getAddressInitials(address)}
              </AvatarFallback>
            </Avatar>
            <button
              type="button"
              className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Edit avatar"
            >
              <Pencil className="w-3 h-3" />
              Edit
            </button>
          </div>

          {/* Center: User info */}
          <div className="flex-1 min-w-0">
            {/* Username row */}
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-semibold truncate">{displayName}</h2>
              <button
                type="button"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors shrink-0"
                onClick={() => setEditDialogOpen(true)}
                aria-label="Edit username"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
            </div>
            {/* Wallet address + copy */}
            <div className="flex items-center gap-1 mt-1">
              <span className="text-sm text-muted-foreground font-mono">
                {address ? truncateAddress(address) : ''}
              </span>
              {address && <CopyButton text={address} />}
            </div>
            {/* Joined date */}
            <p className="text-xs text-muted-foreground mt-1">Joined January 2025</p>
          </div>

          {/* Right: MRT Balance card */}
          <div className="p-3 rounded-xl bg-background border border-meta-border text-center min-w-[100px] shrink-0">
            <Coins className="w-5 h-5 text-meta-gold mx-auto mb-1" />
            <p className="text-lg font-bold gradient-text-gold">{mrtBalance ?? '0'}</p>
            <p className="text-xs text-muted-foreground">MRT Balance</p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        <StatCard icon={Target} value="0" label="Total Races" />
        <StatCard icon={Trophy} value="0" label="Wins" />
        <StatCard icon={Star} value="0%" label="Win Rate" />
        <StatCard icon={Coins} value="0" label="MRT Earned" />
        <StatCard icon={Star} value="0" label="Best Score" />
        <StatCard icon={Zap} value="5" label="Free Plays" />
      </div>

      {/* Tabs Section */}
      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="race-history">Race History</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="stable">Stable</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
          <OverviewTab />
        </TabsContent>
        <TabsContent value="race-history">
          <RaceHistoryTab />
        </TabsContent>
        <TabsContent value="achievements">
          <AchievementsTab />
        </TabsContent>
        <TabsContent value="stable">
          <StableTab />
        </TabsContent>
      </Tabs>

      {/* Username Edit Dialog */}
      <UsernameEditDialog
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
        currentUsername={username}
        onSave={(name) => setUsername(name)}
      />
    </motion.div>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────

export default function ProfilePage() {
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
        <h1 className="text-2xl font-bold">Profile</h1>
      </header>

      <AnimatePresence mode="wait">
        {!isConnected ? (
          <ConnectWalletGate key="gate" />
        ) : (
          <ProfileContent key="profile" />
        )}
      </AnimatePresence>
    </div>
  );
}
