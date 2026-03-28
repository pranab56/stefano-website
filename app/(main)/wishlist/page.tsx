'use client';

import { ShoppingCart, Bell } from 'lucide-react';
import Image from 'next/image';

const wishlistItems = [
  {
    id: 1,
    category: 'Bordeaux Red Wine',
    name: 'Château Margaux 2015',
    origin: 'Margaux, France',
    price: '$847.00',
    image: 'https://images.unsplash.com/photo-1585553616435-2dc0a54e271d?q=80&w=600',
    inStock: true
  },
  {
    id: 2,
    category: 'Single Malt Scotch',
    name: 'Macallan 25 Year Old',
    origin: 'Speyside, Scotland',
    price: '$2,450.00',
    image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?q=80&w=600',
    inStock: true
  },
  {
    id: 3,
    category: 'Vintage Champagne',
    name: 'Dom Pérignon 2008',
    origin: 'Champagne, France',
    price: '$385.00',
    image: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?q=80&w=600',
    inStock: false
  }
];

export default function WishlistPage() {
  return (
    <main className="min-h-screen bg-[#FBF8F1] pt-24 pb-20 font-sans">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        
        <div className="mb-12">
          <h1 className="text-[32px] text-[#2C2E33] font-normal mb-1">My Wishlist</h1>
          <p className="text-[#8F95A0] text-[15px]">{wishlistItems.length} items saved for later</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {wishlistItems.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col hover:shadow-md transition-shadow group">
              {/* Product Image */}
              <div className="relative h-[340px] w-full overflow-hidden bg-gray-50">
                <Image 
                  src={item.image} 
                  alt={item.name} 
                  fill
                  className={`object-cover group-hover:scale-105 transition-transform duration-700 ${!item.inStock ? 'opacity-40 grayscale-[20%]' : ''}`} 
                />
                
                {!item.inStock && (
                  <div className="absolute inset-0 flex items-center justify-center p-6">
                    <span className="bg-white/90 backdrop-blur-md text-[#2C2E33] text-[12px] font-bold px-5 py-2.5 rounded-full shadow-lg border border-white/50">
                      Out of Stock
                    </span>
                  </div>
                )}
              </div>

              {/* Product Info */}
              <div className="p-6 flex flex-col flex-1">
                <span className="text-[#D3AB50] text-[11px] font-medium uppercase tracking-wider mb-2">{item.category}</span>
                <h3 className="text-[17px] font-bold text-[#2C2E33] mb-1">{item.name}</h3>
                <p className="text-[#8F95A0] text-[13px] mb-6">{item.origin}</p>
                
                <div className="mt-auto">
                  <div className="text-[16px] font-bold text-[#2C2E33] mb-5">{item.price}</div>
                  
                  {item.inStock ? (
                    <button className="w-full bg-[#D3AB50] hover:bg-[#c29c48] text-[#2C2E33] font-bold py-3 rounded-xl transition-colors flex items-center justify-center gap-2 text-[13px]">
                      <ShoppingCart className="w-4 h-4" /> Add to Cart
                    </button>
                  ) : (
                    <button className="w-full bg-[#E5E7EB] text-[#9CA3AF] cursor-not-allowed font-bold py-3 rounded-xl flex items-center justify-center gap-2 text-[13px]">
                      <Bell className="w-4 h-4" /> Notify When Available
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}
