'use client';

import Hero from '@/components/home/Hero';
import ExplorebyCategory from '@/components/home/ExplorebyCategory';
import HowItWorks from '@/components/home/HowItWorks';
import CTA from '@/components/home/CTA';

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen pb-0">
      <Hero />
      <ExplorebyCategory />
      <HowItWorks />
      <CTA />
    </main>
  );
}
