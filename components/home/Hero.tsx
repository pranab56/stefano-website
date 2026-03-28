'use client';

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="bg-[#2C2E33] pt-32 lg:pt-40 pb-20 px-6 lg:px-12 relative overflow-hidden text-left border-b border-white/5">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-[500px]">
        {/* Left Content */}
        <div className="flex flex-col gap-6 lg:gap-8 z-10 max-w-xl lg:pr-4">
          <h1 className="text-[40px] md:text-5xl lg:text-[56px] text-white leading-[1.15] font-normal tracking-tight">
            Discover the World&apos;s<br/>Finest Spirits
          </h1>
          <p className="text-[15px] md:text-base text-[#8F95A0] leading-relaxed max-w-md font-medium">
            Connect with premium collectors and access exclusive bottles from the most prestigious vineyards and distilleries.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
            <Link href="/catalog" className="flex items-center justify-center gap-2 bg-[#D3AB50] hover:bg-[#c29c48] transition-colors text-[#2C2E33] px-8 py-3.5 rounded-full text-[13px] font-bold tracking-[0.03em] w-full sm:w-auto shadow-md">
              Explore Catalog <ArrowRight className="w-4 h-4 ml-0.5" />
            </Link>
            <Link href="/collections" className="flex items-center justify-center gap-2 bg-transparent border-[1.5px] border-[#D3AB50] text-[#D3AB50] hover:bg-[#D3AB50]/10 transition-colors px-8 py-3.5 rounded-full text-[13px] font-bold tracking-[0.03em] w-full sm:w-auto">
              View Collections
            </Link>
          </div>
        </div>

        {/* Right Image Container */}
        <div className="relative w-full aspect-[4/3] lg:h-[500px] lg:aspect-auto rounded-[24px] overflow-hidden shadow-2xl">
          <Image
            src="https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=1200"
            alt="World's Finest Spirits"
            fill
            className="object-cover object-center transform hover:scale-105 transition-transform duration-[2s] ease-out opacity-90"
          />
          {/* Fading overlay to blend smoothly into the dark background */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#2C2E33]/60 via-[#2C2E33]/20 to-transparent z-10 hidden lg:block" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2C2E33]/40 via-transparent to-transparent z-10 lg:hidden" />
        </div>
      </div>
    </section>
  );
}
