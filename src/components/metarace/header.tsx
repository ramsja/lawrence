'use client';

import Image from 'next/image';
import {
  Wallet,
  Menu,
  X,
  ChevronDown,
  AlertTriangle,
  Gamepad2,
  Coins,
  Store,
  User,
  LogOut,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
  SheetFooter,
} from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import { useWalletStore } from '@/stores/wallet-store';
import { useNavigationStore, type PageView } from '@/stores/navigation-store';
import { cn } from '@/lib/utils';

interface NavLink {
  label: string;
  view: PageView;
  icon: React.ReactNode;
  hasDropdown?: boolean;
}

const navLinks: NavLink[] = [
  {
    label: 'Game',
    view: 'game',
    icon: <Gamepad2 className="size-4" />,
    hasDropdown: true,
  },
  { label: 'Token', view: 'token', icon: <Coins className="size-4" /> },
  { label: 'Marketplace', view: 'marketplace', icon: <Store className="size-4" /> },
  { label: 'Profile', view: 'profile', icon: <User className="size-4" /> },
];

function truncateAddress(address: string): string {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

function WalletButton() {
   const { status, address, connect, switchNetwork, disconnect } =
    useWalletStore();

  if (status === 'connecting') {
    return (
      <Skeleton
        className="h-9 w-32 rounded-full"
        aria-label="Connecting wallet"
      />
    );
  }

  if (status === 'connected' && address) {
    return (
      <button
        onClick={disconnect}
        className="flex items-center gap-2 rounded-full border border-meta-border bg-meta-surface px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-meta-surface-hover"
        aria-label={`Wallet connected: ${truncateAddress(address)}. Click to disconnect.`}
      >
        <span className="size-2 rounded-full bg-meta-success" />
        <span className="max-w-[120px] truncate">{truncateAddress(address)}</span>
        <LogOut className="size-3.5 text-muted-foreground" />
      </button>
    );
  }

  if (status === 'wrong-network') {
    return (
      <button
        onClick={switchNetwork}
        className="flex items-center gap-2 rounded-full border border-meta-danger/30 bg-meta-danger/10 px-3 py-1.5 text-sm font-medium text-meta-danger transition-colors hover:bg-meta-danger/20"
        aria-label="Wrong network detected. Click to switch to Polygon."
      >
        <AlertTriangle className="size-3.5" />
        <span>Switch to Polygon</span>
      </button>
    );
  }

  if (status === 'error') {
    return (
      <Button
        variant="outline"
        className="border-meta-danger/30 text-meta-danger hover:bg-meta-danger/10 hover:text-meta-danger"
        onClick={connect}
        aria-label="Wallet connection failed. Click to retry."
      >
        <X className="size-4" />
        Retry
      </Button>
    );
  }

  // disconnected (default)
  return (
    <Button
      onClick={connect}
      className="bg-gradient-to-r from-meta-purple to-meta-magenta font-semibold text-white shadow-lg shadow-meta-purple/25 hover:shadow-meta-purple/40 hover:brightness-110"
      aria-label="Connect wallet"
    >
      <Wallet className="size-4" />
      Connect Wallet
    </Button>
  );
}

function DesktopNav() {
  const { currentView, navigate } = useNavigationStore();

  return (
    <nav
      className="hidden md:flex items-center gap-1"
      aria-label="Main navigation"
    >
      {navLinks.map((link) => {
        const isActive = currentView === link.view;

        if (link.hasDropdown) {
          return (
            <DropdownMenu key={link.view}>
              <DropdownMenuTrigger asChild>
                <button
                  className={cn(
                    'relative flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50',
                    isActive ? 'text-primary' : 'text-muted-foreground'
                  )}
                  aria-label={`Game menu`}
                  aria-expanded="false"
                >
                  {link.label}
                  <ChevronDown className="size-3.5" />
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-primary" />
                  )}
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="center" className="w-48">
                <DropdownMenuItem
                  onClick={() => navigate('game')}
                  className="cursor-pointer"
                >
                  <Gamepad2 className="size-4" />
                  Stutengarden
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem disabled className="cursor-not-allowed">
                  <Coins className="size-4" />
                  MetaRace Arena
                  <Badge
                    variant="secondary"
                    className="ml-auto text-[10px] px-1.5 py-0"
                  >
                    Soon
                  </Badge>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem disabled className="cursor-not-allowed">
                  <Store className="size-4" />
                  M-Deed
                  <Badge
                    variant="secondary"
                    className="ml-auto text-[10px] px-1.5 py-0"
                  >
                    Soon
                  </Badge>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          );
        }

        return (
          <button
            key={link.view}
            onClick={() => navigate(link.view)}
            className={cn(
              'relative flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50',
              isActive ? 'text-primary' : 'text-muted-foreground'
            )}
            aria-label={`Navigate to ${link.label}`}
            aria-current={isActive ? 'page' : undefined}
          >
            {link.icon}
            {link.label}
            {isActive && (
              <span className="absolute bottom-0 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-primary" />
            )}
          </button>
        );
      })}
    </nav>
  );
}

function MobileNav() {
  const { currentView, navigate } = useNavigationStore();
  const { status, address, connect, switchNetwork, disconnect } =
    useWalletStore();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden text-foreground"
          aria-label="Open navigation menu"
        >
          <Menu className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-72 border-meta-border bg-background p-0">
        <SheetHeader className="border-b border-meta-border px-4 py-4">
          <SheetTitle className="gradient-text text-lg tracking-wide">
            METARACE
          </SheetTitle>
        </SheetHeader>

        <div className="flex flex-col gap-1 p-3">
          {navLinks.map((link) => {
            const isActive = currentView === link.view;

            if (link.hasDropdown) {
              return (
                <button
                  key={link.view}
                  onClick={() => navigate('game')}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-meta-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50',
                    isActive
                      ? 'bg-meta-surface text-primary'
                      : 'text-muted-foreground'
                  )}
                  aria-label={`Navigate to ${link.label}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {link.icon}
                  {link.label}
                  <ChevronDown className="ml-auto size-3.5" />
                </button>
              );
            }

            return (
              <button
                key={link.view}
                onClick={() => navigate(link.view)}
                className={cn(
                  'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-meta-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50',
                  isActive
                    ? 'bg-meta-surface text-primary'
                    : 'text-muted-foreground'
                )}
                aria-label={`Navigate to ${link.label}`}
                aria-current={isActive ? 'page' : undefined}
              >
                {link.icon}
                {link.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-2 p-4">
          <Separator className="bg-meta-border" />
          <div className="pt-2">
            {status === 'connecting' && (
              <Skeleton
                className="h-11 w-full rounded-lg"
                aria-label="Connecting wallet"
              />
            )}
            {status === 'connected' && address && (
              <div className="flex items-center gap-3 rounded-lg border border-meta-border bg-meta-surface px-3 py-2.5">
                <span className="size-2 rounded-full bg-meta-success" />
                <span className="flex-1 truncate text-sm font-medium">
                  {truncateAddress(address)}
                </span>
                <SheetClose asChild>
                  <button
                    onClick={disconnect}
                    className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-meta-surface-hover hover:text-foreground"
                    aria-label="Disconnect wallet"
                  >
                    <LogOut className="size-4" />
                  </button>
                </SheetClose>
              </div>
            )}
            {status === 'wrong-network' && (
              <button
                onClick={switchNetwork}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-meta-danger/30 bg-meta-danger/10 px-3 py-2.5 text-sm font-medium text-meta-danger transition-colors hover:bg-meta-danger/20"
                aria-label="Switch to Polygon network"
              >
                <AlertTriangle className="size-4" />
                Switch to Polygon
              </button>
            )}
            {status === 'error' && (
              <SheetClose asChild>
                <Button
                  variant="outline"
                  className="w-full border-meta-danger/30 text-meta-danger hover:bg-meta-danger/10 hover:text-meta-danger"
                  onClick={connect}
                  aria-label="Retry wallet connection"
                >
                  <X className="size-4" />
                  Retry
                </Button>
              </SheetClose>
            )}
            {status === 'disconnected' && (
              <SheetClose asChild>
                <Button
                  onClick={connect}
                  className="w-full bg-gradient-to-r from-meta-purple to-meta-magenta font-semibold text-white shadow-lg shadow-meta-purple/25 hover:shadow-meta-purple/40 hover:brightness-110"
                  aria-label="Connect wallet"
                >
                  <Wallet className="size-4" />
                  Connect Wallet
                </Button>
              </SheetClose>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export function Header() {
  return (
    <header
      className={cn(
        'sticky top-0 z-50 flex h-14 items-center border-b border-meta-border bg-background/80 px-4 backdrop-blur-xl md:h-16 md:px-6'
      )}
    >
      <div className="flex w-full items-center justify-between gap-4">
        {/* Left: Logo + Brand */}
        <div className="flex items-center gap-2.5">
          <Image
            src="/logo.png"
            alt="MetaRace logo"
            width={32}
            height={32}
            className="size-8 rounded-md md:size-8"
            priority
          />
          <span className="hidden text-lg font-semibold gradient-text md:block">
            METARACE
          </span>
        </div>

        {/* Center: Desktop Navigation */}
        <DesktopNav />

        {/* Right: Wallet + Mobile Menu */}
        <div className="flex items-center gap-2">
          <div className="hidden md:block">
            <WalletButton />
          </div>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
