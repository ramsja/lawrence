'use client';

import { HeroSection } from './hero-section';
import { StatsBar } from './stats-bar';
import { GamesSection } from './games-section';
import { MetaHorseSection } from './metahorse-section';
import { DaoSection } from './dao-section';
import { PartnersSection } from './partners-section';
import { MetaRaceFooter } from './footer';

export function LandingPage() {
  return (
    <div>
      <HeroSection />
      <StatsBar />
      <GamesSection />
      <MetaHorseSection />
      <DaoSection />
      <PartnersSection />
      <MetaRaceFooter />
    </div>
  );
}
