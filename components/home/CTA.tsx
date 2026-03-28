'use client';

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function CTA() {
  return (
    <section className="bg-[#2C2E33] py-28 px-6 lg:px-12 text-center border-t border-white/5">
      <div className="max-w-[700px] mx-auto flex flex-col items-center gap-6">
        <h2 className="text-3xl md:text-5xl text-white font-normal leading-tight tracking-tight">
          Ready to Start Your Collection?
        </h2>
        <p className="text-[#8F95A0] text-sm md:text-base leading-relaxed mb-4 max-w-lg">
          Join thousands of collectors accessing the world&apos;s most exclusive spirits marketplace.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <Link href="/catalog" className="flex items-center justify-center gap-2 bg-[#D3AB50] hover:bg-[#c29c48] transition-colors text-[#2C2E33] px-8 py-3.5 rounded-full text-sm font-bold tracking-wide w-full sm:w-auto shadow-md">
            Browse Collection <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
          <Link href="/register" className="flex items-center justify-center gap-2 bg-transparent border border-[#D3AB50] text-[#D3AB50] hover:bg-[#D3AB50]/10 transition-colors px-8 py-3.5 rounded-full text-sm font-bold tracking-wide w-full sm:w-auto">
            Create Account
          </Link>
        </div>
      </div>
    </section>
  );
}
