'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Info,
  Copy,
  Check,
  Lock,
  Coins,
  TrendingUp,
  Shield,
  Gem,
  Award,
  ArrowUpRight,
} from 'lucide-react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useWalletStore } from '@/stores/wallet-store';
import { useNavigationStore } from '@/stores/navigation-store';
import { cn } from '@/lib/utils';

// ── Types ───────────────────────────────────────────────────────────────────

type StakingMode = 'stake' | 'unstake';

interface TokenomicsEntry {
  label: string;
  percentage: number;
  color: string;
  trackColor: string;
}

interface StakingTier {
  name: string;
  range: string;
  apy: string;
  badgeClass: string;
  icon: React.ReactNode;
}

// ── Constants ───────────────────────────────────────────────────────────────

const EXCHANGE_RATE = 100;

const TOKENOMICS: TokenomicsEntry[] = [
  {
    label: 'Ecosystem & Rewards',
    percentage: 40,
    color: 'bg-primary',
    trackColor: 'bg-primary/20',
  },
  {
    label: 'Staking Pools',
    percentage: 25,
    color: 'bg-meta-violet',
    trackColor: 'bg-meta-violet/20',
  },
  {
    label: 'Team & Advisors',
    percentage: 15,
    color: 'bg-meta-magenta',
    trackColor: 'bg-meta-magenta/20',
  },
  {
    label: 'Liquidity',
    percentage: 20,
    color: 'bg-meta-gold',
    trackColor: 'bg-meta-gold/20',
  },
];

const CONTRACT_ADDRESS = '0x1234567890abcdef1234567890abcdef12345678';
const TRUNCATED_CONTRACT = `${CONTRACT_ADDRESS.slice(0, 6)}...${CONTRACT_ADDRESS.slice(-4)}`;

const STAKING_TIERS: StakingTier[] = [
  {
    name: 'Bronze',
    range: '0 - 999 MRT',
    apy: '8% APY',
    badgeClass: '',
    icon: <Shield className="size-5 text-muted-foreground" />,
  },
  {
    name: 'Silver',
    range: '1,000 - 9,999 MRT',
    apy: '12% APY',
    badgeClass: '',
    icon: <Award className="size-5 text-muted-foreground" />,
  },
  {
    name: 'Gold',
    range: '10,000 - 99,999 MRT',
    apy: '16% APY',
    badgeClass: '',
    icon: <Coins className="size-5 text-meta-gold" />,
  },
  {
    name: 'Diamond',
    range: '100,000+ MRT',
    apy: '20% APY',
    badgeClass: 'bg-meta-gold/10 text-meta-gold border-meta-gold/30',
    icon: <Gem className="size-5 text-meta-gold" />,
  },
];

// ── Component ───────────────────────────────────────────────────────────────

export function TokenPage() {
  const { navigate } = useNavigationStore();
  const { address, status, balance, mrtBalance, connect } = useWalletStore();

  const isConnected = status === 'connected';

  // Buy tab state
  const [buyAmount, setBuyAmount] = useState('');
  const [contractCopied, setContractCopied] = useState(false);

  // Staking tab state
  const [stakingMode, setStakingMode] = useState<StakingMode>('stake');
  const [stakeAmount, setStakeAmount] = useState('');

  // Derived values
  const numericBuyAmount = parseFloat(buyAmount) || 0;
  const mrtToReceive = numericBuyAmount * EXCHANGE_RATE;

  const handleCopyContract = async () => {
    try {
      await navigator.clipboard.writeText(CONTRACT_ADDRESS);
      setContractCopied(true);
      setTimeout(() => setContractCopied(false), 2000);
    } catch {
      // Clipboard API may not be available
    }
  };

  const handleBuyMax = () => {
    if (balance) {
      setBuyAmount(balance);
    }
  };

  const handleStakeMax = () => {
    if (stakingMode === 'stake' && mrtBalance) {
      setStakeAmount(mrtBalance);
    }
    // For unstake, we don't have staked balance, so keep empty
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="py-8 px-4 max-w-6xl mx-auto"
    >
      {/* ── Page Header ─────────────────────────────────────────────────── */}
      <div className="flex items-center gap-3 mb-8">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate('landing')}
          aria-label="Go back"
        >
          <ArrowLeft className="size-5" />
        </Button>
        <h1 className="text-2xl font-bold">MRT Token</h1>
        <Badge variant="outline">Polygon</Badge>
      </div>

      {/* ── Tabs ────────────────────────────────────────────────────────── */}
      <Tabs defaultValue="buy" className="w-full">
        <TabsList>
          <TabsTrigger value="buy" className="gap-1.5">
            <ArrowUpRight className="size-4" />
            Buy MRT
          </TabsTrigger>
          <TabsTrigger value="staking" className="gap-1.5">
            <Coins className="size-4" />
            Staking
          </TabsTrigger>
        </TabsList>

        {/* Tab 1: Buy MRT */}
        <TabsContent value="buy">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mt-4">
            {/* ── Left Column: Buy Form ──────────────────────────────────── */}
            <Card className="lg:col-span-3 p-6 rounded-xl bg-meta-surface border border-meta-border gap-0">
              {/* Wallet not connected alert */}
              {!isConnected && (
                <Alert className="mb-6 border-meta-border bg-meta-surface">
                  <Info className="size-4 text-meta-purple" />
                  <AlertDescription>
                    Connect your wallet to buy MRT tokens
                  </AlertDescription>
                </Alert>
              )}

              <h2 className="text-xl font-semibold mb-6">Buy MRT Tokens</h2>

              {/* Amount input */}
              <div className="space-y-2">
                <label
                  htmlFor="buy-amount"
                  className="text-sm font-medium text-foreground"
                >
                  Amount (MATIC)
                </label>
                <div className="relative">
                  <Input
                    id="buy-amount"
                    type="number"
                    placeholder="Enter amount in MATIC"
                    value={buyAmount}
                    onChange={(e) => setBuyAmount(e.target.value)}
                    min="0"
                    step="any"
                    className="pr-16"
                  />
                  <button
                    type="button"
                    onClick={handleBuyMax}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-primary font-medium hover:text-primary/80 transition-colors"
                  >
                    MAX
                  </button>
                </div>
              </div>

              {/* Exchange rate */}
              <p className="text-sm text-muted-foreground mt-2">
                1 MATIC ≈ {EXCHANGE_RATE} MRT
              </p>

              <Separator className="my-6" />

              {/* You will receive */}
              <div className="space-y-1">
                <label className="text-sm text-muted-foreground">
                  You will receive
                </label>
                <p className="text-2xl font-bold gradient-text-gold">
                  {mrtToReceive.toLocaleString('en-US', {
                    maximumFractionDigits: 2,
                  })}{' '}
                  MRT
                </p>
              </div>

              <Separator className="my-6" />

              {/* Wallet balances */}
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">
                  Your MATIC Balance:
                </span>
                <span
                  className={cn(
                    'font-medium',
                    !isConnected && 'text-meta-purple'
                  )}
                >
                  {isConnected
                    ? `${parseFloat(balance ?? '0').toFixed(4)} MATIC`
                    : 'Connect wallet'}
                </span>
              </div>
              <div className="flex justify-between items-center text-sm mt-2">
                <span className="text-muted-foreground">
                  Your MRT Balance:
                </span>
                <span className="font-medium">
                  {mrtBalance ?? '0'} MRT
                </span>
              </div>

              {/* Buy button */}
              <Button
                className={cn(
                  'w-full mt-6',
                  isConnected &&
                    'bg-gradient-to-r from-meta-purple to-meta-violet hover:from-meta-purple/90 hover:to-meta-violet/90 text-white'
                )}
                size="lg"
                disabled={!isConnected || !buyAmount || numericBuyAmount <= 0}
              >
                Buy MRT
              </Button>
            </Card>

            {/* ── Right Column: Token Info ───────────────────────────────── */}
            <Card className="lg:col-span-2 p-6 rounded-xl bg-meta-surface border border-meta-border gap-0">
              <h3 className="font-semibold mb-4">Token Info</h3>

              <div>
                {(
                  [
                    ['Token Name', 'MetaRace Token'],
                    ['Symbol', 'MRT'],
                    ['Network', 'Polygon'],
                    ['Total Supply', '100,000,000 MRT'],
                  ] as const
                ).map(([key, value]) => (
                  <div
                    key={key}
                    className="flex justify-between py-3 border-b border-border last:border-0"
                  >
                    <span className="text-sm text-muted-foreground">
                      {key}
                    </span>
                    <span className="text-sm font-medium">{value}</span>
                  </div>
                ))}

                {/* Contract address with copy */}
                <div className="flex justify-between py-3 items-center">
                  <span className="text-sm text-muted-foreground">
                    Contract
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyContract}
                    className="flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-primary transition-colors"
                  >
                    {TRUNCATED_CONTRACT}
                    {contractCopied ? (
                      <Check className="size-3.5 text-meta-success" />
                    ) : (
                      <Copy className="size-3.5 text-muted-foreground" />
                    )}
                  </button>
                </div>
              </div>

              {/* ── Tokenomics ──────────────────────────────────────────── */}
              <div className="mt-6">
                <h4 className="text-sm font-semibold mb-4">Tokenomics</h4>
                <div className="space-y-4">
                  {TOKENOMICS.map((entry) => (
                    <div key={entry.label}>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="text-muted-foreground">
                          {entry.label}
                        </span>
                        <span className="font-medium">{entry.percentage}%</span>
                      </div>
                      {/* Custom progress bar for color customization */}
                      <div
                        className={cn(
                          'relative h-2 w-full overflow-hidden rounded-full',
                          entry.trackColor
                        )}
                      >
                        <div
                          className={cn(
                            'h-full rounded-full transition-all duration-500',
                            entry.color
                          )}
                          style={{ width: `${entry.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>

        {/* Tab 2: Staking */}
        <TabsContent value="staking">
          {!isConnected ? (
            /* ── Empty State ─────────────────────────────────────────── */
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center justify-center py-20 text-center"
            >
              <div className="size-16 rounded-full bg-meta-surface border border-meta-border flex items-center justify-center mb-6">
                <Lock className="size-8 text-meta-purple" />
              </div>
              <h2 className="text-xl font-semibold mb-2">
                Connect Wallet to Stake
              </h2>
              <p className="text-sm text-muted-foreground max-w-sm mb-6">
                Link your wallet to view staking options and your staked tokens.
              </p>
              <Button onClick={connect}>Connect Wallet</Button>
            </motion.div>
          ) : (
            /* ── Staking Dashboard ────────────────────────────────────── */
            <div className="mt-4 space-y-6">
              {/* ── Top Stats Row ──────────────────────────────────── */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                {/* Staked MRT */}
                <Card className="p-5 rounded-xl bg-meta-surface border border-meta-border gap-0">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="size-4 text-primary" />
                    <span className="text-sm text-muted-foreground">
                      Staked MRT
                    </span>
                  </div>
                  <p className="text-3xl font-bold gradient-text">0</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Currently staked
                  </p>
                </Card>

                {/* Earned Rewards */}
                <Card className="p-5 rounded-xl bg-meta-surface border border-meta-border gap-0">
                  <div className="flex items-center gap-2 mb-2">
                    <Coins className="size-4 text-meta-gold" />
                    <span className="text-sm text-muted-foreground">
                      Earned Rewards
                    </span>
                  </div>
                  <p className="text-3xl font-bold text-meta-gold">
                    0 MRT
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Claimable rewards
                  </p>
                </Card>

                {/* APY */}
                <Card className="p-5 rounded-xl bg-meta-surface border border-meta-border gap-0">
                  <div className="flex items-center gap-2 mb-2">
                    <ArrowUpRight className="size-4 text-meta-success" />
                    <span className="text-sm text-muted-foreground">
                      APY
                    </span>
                  </div>
                  <p className="text-3xl font-bold text-meta-success">
                    12.5%
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Annual percentage yield
                  </p>
                </Card>
              </div>

              {/* ── Stake / Unstake Card ────────────────────────────── */}
              <Card className="p-6 rounded-xl bg-meta-surface border border-meta-border gap-0">
                {/* Mode toggle */}
                <div className="flex gap-2 mb-6">
                  <Button
                    variant={stakingMode === 'stake' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => {
                      setStakingMode('stake');
                      setStakeAmount('');
                    }}
                    className={cn(
                      stakingMode === 'stake'
                        ? 'bg-primary hover:bg-primary/90'
                        : 'bg-meta-surface hover:bg-meta-surface-hover'
                    )}
                  >
                    Stake
                  </Button>
                  <Button
                    variant={stakingMode === 'unstake' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => {
                      setStakingMode('unstake');
                      setStakeAmount('');
                    }}
                    className={cn(
                      stakingMode === 'unstake'
                        ? 'bg-primary hover:bg-primary/90'
                        : 'bg-meta-surface hover:bg-meta-surface-hover'
                    )}
                  >
                    Unstake
                  </Button>
                </div>

                {/* Amount input */}
                <div className="space-y-2">
                  <label
                    htmlFor="stake-amount"
                    className="text-sm font-medium text-foreground"
                  >
                    Amount (MRT)
                  </label>
                  <div className="relative">
                    <Input
                      id="stake-amount"
                      type="number"
                      placeholder="Enter amount"
                      value={stakeAmount}
                      onChange={(e) => setStakeAmount(e.target.value)}
                      min="0"
                      step="any"
                      className="pr-16"
                    />
                    <button
                      type="button"
                      onClick={handleStakeMax}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-primary font-medium hover:text-primary/80 transition-colors"
                    >
                      MAX
                    </button>
                  </div>
                </div>

                {/* Balance info */}
                <p className="text-sm text-muted-foreground mt-2">
                  {stakingMode === 'stake'
                    ? `Available: ${mrtBalance ?? '0'} MRT`
                    : 'Staked: 0 MRT'}
                </p>

                {/* Action button */}
                <Button
                  className={cn(
                    'w-full mt-6',
                    'bg-gradient-to-r from-meta-purple to-meta-violet hover:from-meta-purple/90 hover:to-meta-violet/90 text-white'
                  )}
                  size="lg"
                  disabled={!stakeAmount || parseFloat(stakeAmount) <= 0}
                >
                  {stakingMode === 'stake' ? 'Stake MRT' : 'Unstake MRT'}
                </Button>
              </Card>

              {/* ── Staking Tiers Card ──────────────────────────────── */}
              <Card className="mt-6 p-6 rounded-xl bg-meta-surface border border-meta-border gap-0">
                <h3 className="font-semibold mb-4">Staking Tiers</h3>

                <div className="space-y-1">
                  {STAKING_TIERS.map((tier) => (
                    <div
                      key={tier.name}
                      className="flex items-center justify-between p-3 rounded-lg hover:bg-meta-surface-hover transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center size-10 rounded-lg bg-muted">
                          {tier.icon}
                        </div>
                        <div>
                          <p className="text-sm font-medium">{tier.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {tier.range}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold">
                          {tier.apy}
                        </span>
                        <Badge
                          variant="outline"
                          className={cn(tier.badgeClass)}
                        >
                          {tier.name}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
