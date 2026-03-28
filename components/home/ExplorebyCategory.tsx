'use client';

import { ChevronRight, Sparkles } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const WineGlassIcon = ({ className = "" }: { className?: string }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M8 22h8" />
    <path d="M12 15v7" />
    <path d="M12 15a7.5 7.5 0 0 0 7.5-7.5C19.5 4.5 16 2 12 2S4.5 4.5 4.5 7.5 12 15 12 15z" />
  </svg>
);

const categories = [
  {
    id: 1,
    title: 'Champagne',
    count: '1,243 bottles',
    image: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?q=80&w=800',
  },
  {
    id: 2,
    title: 'Whiskey & Bourbon',
    count: '1,092 bottles',
    image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?q=80&w=800',
  },
  {
    id: 3,
    title: 'Rare Spirits',
    count: '947 bottles',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?q=80&w=800',
  },
  {
    id: 4,
    title: 'Premium Sake',
    count: '324 bottles',
    image: 'https://images.unsplash.com/photo-1616422830883-206e2ea55da0?q=80&w=800',
  },
  {
    id: 5,
    title: 'Fine Wine',
    count: '2,847 bottles',
    image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=800',
  },
];

export default function ExplorebyCategory() {
  return (
    <section className="bg-[#FBF8F1] py-24 px-6 lg:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div className="flex flex-col gap-3">
            <h2 className="text-3xl md:text-4xl text-[#2C2E33] font-normal tracking-tight">Explore by Category</h2>
            <p className="text-[#8F95A0] text-sm md:text-base">Curated collections for discerning collectors</p>
          </div>
          <Link href="/catalog" className="flex items-center gap-1 text-[#D3AB50] text-sm font-semibold hover:text-[#c29c48] transition-colors">
            View All <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 auto-rows-[300px]">
          {/* Featured Card */}
          <div className="relative rounded-2xl bg-[#2C2E33] p-8 flex flex-col justify-between shadow-lg hover:shadow-xl transition-shadow group overflow-hidden border border-white/5">
            <div className="flex justify-between items-start z-10">
              <Sparkles className="text-[#D3AB50] w-8 h-8" strokeWidth={1.5} />
              <span className="bg-[#D3AB50] text-[#2C2E33] text-[10px] uppercase tracking-wider font-bold py-1.5 px-3 rounded-full">
                Premium
              </span>
            </div>
            <div className="z-10 mt-auto flex flex-col gap-2">
              <h3 className="text-2xl text-[#D3AB50] font-normal group-hover:translate-x-1 transition-transform">Exclusive Collection</h3>
              <p className="text-[#8F95A0] text-sm mb-6">156 bottles</p>
              <Link href="/exclusive" className="inline-flex items-center gap-2 text-[#D3AB50] text-xs font-semibold hover:text-[#c29c48] transition-colors w-max group/link">
                Explore Collection <ChevronRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#D3AB50]/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
          </div>

          {/* Regular Category Cards */}
          {categories.map((category) => (
            <Link href={`catalog`} key={category.id} className="relative rounded-2xl overflow-hidden group shadow-md hover:shadow-xl transition-all duration-300">
              <Image
                src={category.image}
                alt={category.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10 transition-opacity" />

              <div className="absolute top-6 right-6 z-10">
                <WineGlassIcon className="text-[#D3AB50] w-5 h-5 drop-shadow-md" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-8 z-10 flex flex-col gap-1.5 translate-y-2 group-hover:translate-y-0 transition-transform">
                <h3 className="text-2xl text-white font-normal drop-shadow-sm">{category.title}</h3>
                <p className="text-white/80 text-sm font-medium">{category.count}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
