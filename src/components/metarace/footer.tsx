'use client';

import Image from 'next/image';
import { Twitter, Github, MessageCircle, Globe } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

const footerLinks = [
  {
    title: 'Company',
    links: ['About Us', 'White Paper', 'Career'],
  },
  {
    title: 'Resources',
    links: ['Documentation', 'Blog', 'Support'],
  },
  {
    title: 'Legal',
    links: ['Terms of Use', 'Privacy Policy', 'Code of Conduct'],
  },
] as const;

const socialIcons = [
  { icon: Twitter, label: 'Twitter' },
  { icon: Github, label: 'GitHub' },
  { icon: MessageCircle, label: 'Discord' },
  { icon: Globe, label: 'Website' },
] as const;

export function MetaRaceFooter() {
  return (
    <footer className="mt-auto border-t border-meta-border bg-[#08080f] py-8 px-4 md:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Top row: Logo + brand + copyright */}
        <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-3">
          <div className="flex items-center gap-2">
            <Image
              src="/logo.png"
              alt="MetaRace logo"
              width={28}
              height={28}
              className="shrink-0"
            />
            <span className="gradient-text text-sm font-semibold">
              METARACE
            </span>
          </div>
          <span className="text-xs text-muted-foreground">
            © 2025 MetaRace. All rights reserved.
          </span>
        </div>

        <Separator className="my-6 bg-meta-border" />

        {/* Bottom row: Social icons + link columns */}
        <div className="flex flex-col justify-between items-start gap-6 md:flex-row">
          {/* Social icons */}
          <div className="flex items-center gap-2">
            {socialIcons.map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className={cn(
                  'flex h-9 w-9 items-center justify-center rounded-full bg-meta-surface',
                  'text-muted-foreground hover:bg-meta-surface-hover hover:text-foreground',
                  'transition-colors'
                )}
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>

          {/* Footer link columns */}
          <div className="flex flex-wrap gap-8 md:gap-12">
            {footerLinks.map((column) => (
              <div key={column.title}>
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-foreground/70">
                  {column.title}
                </h3>
                <ul className="flex flex-col gap-2">
                  {column.links.map((link) => (
                    <li key={link}>
                      <button
                        type="button"
                        className={cn(
                          'cursor-pointer text-sm text-muted-foreground',
                          'hover:text-foreground transition-colors'
                        )}
                      >
                        {link}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
