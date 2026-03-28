'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Instagram, Facebook, Twitter } from 'lucide-react';

const WineGlassIcon = ({ className = "" }: { className?: string }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M8 22h8" />
    <path d="M12 15v7" />
    <path d="M12 15a7.5 7.5 0 0 0 7.5-7.5C19.5 4.5 16 2 12 2S4.5 4.5 4.5 7.5 12 15 12 15z" />
  </svg>
);

function Logo() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-[#D3AB50] flex items-center justify-center shrink-0">
          <WineGlassIcon className="text-[#2C2E33] w-5 h-5" />
        </div>
        <span className="text-xl font-bold text-white tracking-tight">Sommelière</span>
      </div>
      <p className="text-[#8F95A0] text-sm leading-relaxed max-w-xs">
        Premium alcohol & beverage marketplace connecting collectors with exclusive selections.
      </p>
    </div>
  );
}

export default function Footer() {
  const pathname = usePathname();

  if (
    pathname.startsWith('/partner-dashboard') ||
    pathname.startsWith('/hotels-partner-dashboard') ||
    pathname.startsWith('/transport-Partner-dashboard') ||
    pathname.startsWith('/transport-partner-dashboard')
  ) {
    return null;
  }

  return (
    <footer className="bg-[#2C2E33] text-white pt-16 pb-8 px-6 lg:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 md:gap-12 lg:gap-16">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Logo />
          </div>

          {/* Shop Column */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h3 className="text-[15px] font-semibold text-white">Shop</h3>
            <div className="flex flex-col gap-3.5 text-[#8F95A0] text-[13px] font-medium mt-1">
              <Link href="/products" className="hover:text-white transition-colors">All Products</Link>
              <Link href="/collections" className="hover:text-white transition-colors">Collections</Link>
              <Link href="/exclusive" className="hover:text-white transition-colors">Exclusive</Link>
              <Link href="/wishlist" className="hover:text-white transition-colors">Wishlist</Link>
            </div>
          </div>

          {/* Support Column */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h3 className="text-[15px] font-semibold text-white">Support</h3>
            <div className="flex flex-col gap-3.5 text-[#8F95A0] text-[13px] font-medium mt-1">
              <Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link>
              <Link href="/faq" className="hover:text-white transition-colors">FAQ</Link>
              <Link href="/help" className="hover:text-white transition-colors">Help Center</Link>
              <Link href="/about" className="hover:text-white transition-colors">About Us</Link>
            </div>
          </div>

          {/* Legal Column */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h3 className="text-[15px] font-semibold text-white">Legal</h3>
            <div className="flex flex-col gap-3.5 text-[#8F95A0] text-[13px] font-medium mt-1">
              <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
              <Link href="/verification" className="hover:text-white transition-colors">Age Verification</Link>
              <Link href="/responsible" className="hover:text-white transition-colors">Responsible Drinking</Link>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-20 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-[#8F95A0] text-xs font-medium text-center md:text-left">
            © 2026 Sommelière. All rights reserved.
          </p>
          <div className="flex items-center gap-5 text-[#8F95A0]">
            <Link href="#" className="hover:text-white transition-colors">
              <Instagram className="w-4 h-4" strokeWidth={2} />
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              <Facebook className="w-4 h-4" strokeWidth={2} />
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              <Twitter className="w-4 h-4" strokeWidth={2} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
