'use client';

import { Heart, Search } from 'lucide-react';
import Link from 'next/link';

export default function AccountWishlistPage() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 min-h-[500px] flex flex-col">
       <div className="flex items-center justify-between mb-8">
        <h2 className="text-[20px] text-[#2C2E33] font-normal tracking-tight">Wishlist</h2>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center text-center p-12">
        <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6 border border-gray-100/50">
          <Heart className="w-10 h-10 text-gray-200" strokeWidth={1.5} />
        </div>
        <h3 className="text-[18px] text-[#2C2E33] font-bold mb-2">Your wishlist is empty</h3>
        <p className="text-[#8F95A0] text-[14px] max-w-[280px] mb-8 leading-relaxed">
          Looks like you haven&apos;t saved any items yet. Start exploring our fine selection.
        </p>
        <Link href="/catalog" className="bg-[#D3AB50] hover:bg-[#c29c48] text-[#2C2E33] font-bold py-3.5 px-8 rounded-lg transition-colors shadow-sm text-[13px] flex items-center gap-2">
          <Search className="w-4 h-4" /> Browse Catalog
        </Link>
      </div>
    </div>
  );
}
