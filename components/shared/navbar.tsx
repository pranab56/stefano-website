'use client';

import { cn } from '@/lib/utils';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, Search, ShoppingCart, User, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const WineGlassIcon = ({ className = "" }: { className?: string }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M8 22h8" />
    <path d="M12 15v7" />
    <path d="M12 15a7.5 7.5 0 0 0 7.5-7.5C19.5 4.5 16 2 12 2S4.5 4.5 4.5 7.5 12 15 12 15z" />
  </svg>
);

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const pathname = usePathname();

  const menuItems = [
    { name: 'CATALOG', href: '/catalog' },
    { name: 'MARKETPLACE', href: '/marketplace' },
    { name: 'EXCLUSIVE', href: '/exclusive' },
    { name: 'BECOME A SELLER', href: '/sell' },
  ];

  const isDashboardRoute =
    pathname.startsWith('/dashboard') ||
    pathname.startsWith('/admin') ||
    pathname.startsWith('/partner-dashboard') ||
    pathname.startsWith('/hotels-partner-dashboard') ||
    pathname.startsWith('/transport-Partner-dashboard') ||
    pathname.startsWith('/transport-partner-dashboard');

  if (isDashboardRoute) {
    return null;
  }

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 transition-all duration-300">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 rounded-full bg-[#2C2E33] flex items-center justify-center shrink-0">
              <WineGlassIcon className="text-[#D3AB50] w-5 h-5" />
            </div>
            <span className="text-xl font-bold text-[#2C2E33] tracking-tight">Sommelière</span>
          </Link>

          {/* Desktop Menu Items */}
          <div className="hidden md:flex items-center gap-6 lg:gap-12">
            {menuItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "text-xs lg:text-sm font-semibold transition-colors tracking-wide",
                    isActive ? "text-[#2C2E33]" : "text-[#8F95A0] hover:text-[#2C2E33]"
                  )}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* Right Side Actions */}
          <div className="hidden md:flex items-center gap-5 lg:gap-6">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="text-[#8F95A0] hover:text-[#2C2E33] transition-colors"
            >
              <Search className="w-5 h-5 cursor-pointer" strokeWidth={1.5} />
            </button>
            <Link href="/wishlist" className="text-[#8F95A0] hover:text-[#2C2E33] transition-colors">
              <Heart className="w-5 h-5" strokeWidth={1.5} />
            </Link>
            <Link href="/account/overview" className="text-[#8F95A0] hover:text-[#2C2E33] transition-colors">
              <User className="w-5 h-5" strokeWidth={1.5} />
            </Link>
            <Link href="/cart" className="text-[#8F95A0] hover:text-[#2C2E33] transition-colors relative">
              <ShoppingCart className="w-5 h-5" strokeWidth={1.5} />
              <span className="absolute -top-1.5 -right-2 bg-[#D3AB50] text-[#2C2E33] text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                3
              </span>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-4">
            <Link href="/cart" className="text-[#8F95A0] hover:text-[#2C2E33] transition-colors relative">
              <ShoppingCart className="w-5 h-5" strokeWidth={1.5} />
              <span className="absolute -top-1.5 -right-2 bg-[#D3AB50] text-[#2C2E33] text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                3
              </span>
            </Link>
            <button
              className="text-[#2C2E33] hover:text-[#D3AB50] transition-colors"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
            >
              <div className="px-4 py-4 flex flex-col gap-4">
                {menuItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="text-sm font-semibold text-[#8F95A0] py-2 hover:text-[#2C2E33] transition-colors"
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="flex items-center gap-6 pt-4 border-t border-gray-100">
                  <button
                    onClick={() => { setIsOpen(false); setIsSearchOpen(true); }}
                    className="text-[#8F95A0] cursor-pointer hover:text-[#2C2E33] transition-colors flex items-center gap-2"
                  >
                    <Search className="w-5 h-5 cursor-pointer" strokeWidth={1.5} /> Search
                  </button>
                  <Link href="/wishlist" onClick={() => setIsOpen(false)} className="text-[#8F95A0] hover:text-[#2C2E33] transition-colors flex items-center gap-2">
                    <Heart className="w-5 h-5" strokeWidth={1.5} /> Wishlist
                  </Link>
                  <Link href="/account/overview" onClick={() => setIsOpen(false)} className="text-[#8F95A0] hover:text-[#2C2E33] transition-colors flex items-center gap-2">
                    <User className="w-5 h-5" strokeWidth={1.5} /> Profile
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#2C2E33]/95 backdrop-blur-sm flex flex-col"
          >
            <div className="max-w-[1000px] mx-auto w-full pt-12 md:pt-24 px-6 md:px-8">
              <div className="flex justify-between items-center mb-10 md:mb-16">
                <span className="text-[12px] font-bold text-[#D3AB50] uppercase tracking-widest">Search Sommelière</span>
                <button
                  onClick={() => setIsSearchOpen(false)}
                  className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="relative">
                <Search className="absolute left-0 top-1/2 -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 text-[#D3AB50]" />
                <input
                  autoFocus
                  type="text"
                  placeholder="Search for fine wines, spirits, brands..."
                  className="w-full bg-transparent border-b-2 border-white/10 pb-6 pl-12 md:pl-16 text-[24px] md:text-[42px] text-white font-normal placeholder:text-white/20 focus:outline-none focus:border-[#D3AB50] transition-colors"
                />
              </div>

              <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                  <h3 className="text-[14px] font-bold text-[#D3AB50] uppercase tracking-wider mb-6">Popular Searches</h3>
                  <div className="flex flex-wrap gap-3">
                    {['Château Margaux', 'Vintage 2015', 'Red Bordeaux', 'Champagne', 'Macallan', 'Italian Wines'].map((tag) => (
                      <button key={tag} className="px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-white/80 text-[13px] hover:bg-[#D3AB50] hover:text-[#2C2E33] hover:border-[#D3AB50] transition-all">
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-[14px] font-bold text-[#D3AB50] uppercase tracking-wider mb-6">Popular Categories</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {['Red Wines', 'White Wines', 'Single Malts', 'Champagnes'].map((cat) => (
                      <Link key={cat} href="/marketplace" onClick={() => setIsSearchOpen(false)} className="group flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10 hover:border-[#D3AB50] transition-colors">
                        <span className="text-white text-[14px]">{cat}</span>
                        <ChevronRight className="w-4 h-4 text-white/30 group-hover:text-[#D3AB50] transition-colors" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// Helper to fix the missing ChevronRight in imports
import { ChevronRight } from 'lucide-react';

