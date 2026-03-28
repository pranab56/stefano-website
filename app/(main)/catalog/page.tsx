'use client';

import { Search, SlidersHorizontal, Sparkles, Wine, Beer, Beaker, CupSoda, UtensilsCrossed } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function CatalogPage() {
  return (
    <main className="min-h-screen bg-[#FBF8F1] pt-24 pb-20 font-sans">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        
        {/* Search Header */}
        <div className="mb-12">
          <h1 className="text-xl text-[#2C2E33] font-medium mb-4">Search</h1>
          <div className="relative shadow-sm rounded-xl overflow-hidden border border-gray-100 flex items-center bg-white pl-4">
            <Search className="h-5 w-5 text-gray-400" />
            <input
              type="text"
              className="w-full pl-3 pr-4 py-4 focus:outline-none text-[15px] placeholder-gray-400"
              placeholder="Search for wines, spirits, or brands..."
            />
            <button className="flex items-center gap-2 px-5 py-2 mr-2 rounded-lg bg-[#F9FAFB] border border-gray-200 text-[13px] font-medium text-[#2C2E33] hover:bg-gray-100 transition-colors whitespace-nowrap">
              <SlidersHorizontal className="w-4 h-4" /> Filters
            </button>
          </div>
        </div>

        {/* Catalog Grid */}
        <div className="text-center mb-8">
          <h2 className="text-3xl text-[#2C2E33] font-normal">Explore Our Catalog</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Featured Wide Card */}
          <Link href="/exclusive" className="col-span-1 md:col-span-3 h-[300px] rounded-2xl relative overflow-hidden group shadow-md hover:shadow-xl transition-all">
            <Image src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1200" alt="Exclusive Products" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition-colors" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 z-10">
               <div className="w-12 h-12 rounded-full bg-[#D3AB50] flex items-center justify-center mb-4">
                 <Sparkles className="w-6 h-6 text-[#2C2E33]" strokeWidth={1.5} />
               </div>
               <h3 className="text-3xl text-[#D3AB50] font-normal mb-2">Exclusive Products</h3>
               <p className="text-white/90 text-sm mb-6 max-w-sm">Limited editions and rare finds curated by our sommeliers</p>
               <span className="px-6 py-2.5 rounded-full border border-[#D3AB50] text-[#D3AB50] text-[12px] font-semibold backdrop-blur-sm hover:bg-[#D3AB50] hover:text-[#2C2E33] transition-colors">
                 Explore Collection <span className="ml-1">↗</span>
               </span>
            </div>
          </Link>

          {/* Row of 3 Cards */}
          <Link href="/marketplace" className="h-[200px] rounded-2xl relative overflow-hidden group shadow-sm hover:shadow-md transition-all">
            <Image src="https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=600" alt="Wines" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 z-10">
               <div className="w-10 h-10 rounded-full bg-[#D3AB50] flex items-center justify-center mb-3">
                 <Wine className="w-5 h-5 text-[#2C2E33]" />
               </div>
               <h3 className="text-xl text-white font-normal">Wines</h3>
            </div>
          </Link>

          <Link href="/marketplace" className="h-[200px] rounded-2xl relative overflow-hidden group shadow-sm hover:shadow-md transition-all">
            <Image src="https://images.unsplash.com/photo-1535958636474-b021ee887b13?q=80&w=600" alt="Beers" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 z-10">
               <div className="w-10 h-10 rounded-full bg-[#D3AB50] flex items-center justify-center mb-3">
                 <Beer className="w-5 h-5 text-[#2C2E33]" />
               </div>
               <h3 className="text-xl text-white font-normal">Beers</h3>
            </div>
          </Link>

          <Link href="/marketplace" className="h-[200px] rounded-2xl relative overflow-hidden group shadow-sm hover:shadow-md transition-all">
            <Image src="https://images.unsplash.com/photo-1616422830883-206e2ea55da0?q=80&w=600" alt="Spirits & Liqueurs" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 z-10">
               <div className="w-10 h-10 rounded-full bg-[#D3AB50] flex items-center justify-center mb-3">
                 <Beaker className="w-5 h-5 text-[#2C2E33]" />
               </div>
               <h3 className="text-xl text-white font-normal">Spirits & Liqueurs</h3>
            </div>
          </Link>

        </div>
        
        {/* Row of 2 Cards (Centered) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[800px] mx-auto mt-6">
          <Link href="/marketplace" className="h-[200px] rounded-2xl relative overflow-hidden group shadow-sm hover:shadow-md transition-all">
            <Image src="https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=600" alt="Soft Drinks" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 z-10">
               <div className="w-10 h-10 rounded-full bg-[#D3AB50] flex items-center justify-center mb-3">
                 <CupSoda className="w-5 h-5 text-[#2C2E33]" />
               </div>
               <h3 className="text-xl text-white font-normal">Soft Drinks</h3>
            </div>
          </Link>

          <Link href="/marketplace" className="h-[200px] rounded-2xl relative overflow-hidden group shadow-sm hover:shadow-md transition-all">
            <Image src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=600" alt="Equipment" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 z-10">
               <div className="w-10 h-10 rounded-full bg-[#D3AB50] flex items-center justify-center mb-3">
                 <UtensilsCrossed className="w-5 h-5 text-[#2C2E33]" />
               </div>
               <h3 className="text-xl text-white font-normal">Equipment</h3>
            </div>
          </Link>
        </div>
      </div>
    </main>
  );
}