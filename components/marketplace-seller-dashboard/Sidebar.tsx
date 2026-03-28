"use client";

import { cn } from "@/lib/utils";
import {
  BarChart3,
  LayoutGrid,
  MessageSquare,
  Package,
  Store,
  User,
  X
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const menuItems = [
  {
    label: "Overview",
    icon: LayoutGrid,
    href: "/marketplace-seller-dashboard",
  },
  {
    label: "My Listings",
    icon: Package,
    href: "/marketplace-seller-dashboard/listing",
  },
  {
    label: "Marketplace Offers",
    icon: MessageSquare,
    href: "/marketplace-seller-dashboard/offers",
  },
  {
    label: "Analytics",
    icon: BarChart3,
    href: "/marketplace-seller-dashboard/analytics",
  },
  {
    label: "Profile",
    icon: User,
    href: "/marketplace-seller-dashboard/profile",
  },
];

interface MarketplaceSidebarProps {
  onClose?: () => void;
}

export const MarketplaceSidebar = ({ onClose }: MarketplaceSidebarProps) => {
  const pathname = usePathname();

  return (
    <aside className="w-72 bg-[#1E1F26] h-screen flex flex-col pt-10 lg:pt-14 border-r border-white/5 shadow-2xl relative overflow-hidden group/sidebar">
      
      {/* Mobile Close Button (Visible on mobile only) */}
      <div className="lg:hidden absolute top-6 right-6">
        <button 
          onClick={onClose}
          className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-zinc-400 transition-all active:scale-95"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Top Branding Section */}
      <div className="px-8 mb-16">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-[#D3AB50] rounded-xl flex items-center justify-center shadow-lg shadow-[#D3AB50]/20 transform hover:rotate-12 transition-transform duration-500">
            <Store className="w-6 h-6 text-[#1E1F26]" />
          </div>
          <div>
            <h2 className="text-white text-[18px] font-bold leading-tight">Marketplace<br />Seller</h2>
            <p className="text-[#D3AB50] text-[10px] font-bold mt-1 tracking-widest uppercase opacity-60">Dashboard</p>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-4 space-y-1 sm:space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn(
                "group relative flex items-center px-6 py-4 rounded-xl transition-all duration-300",
                isActive
                  ? "bg-white/[0.08] text-white"
                  : "text-zinc-500 hover:text-white hover:bg-white/[0.03]"
              )}
            >
              {/* Active Indicator Bar */}
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-8 bg-[#D3AB50] rounded-full shadow-[0_0_15px_#D3AB50] animate-in slide-in-from-left-2 duration-500" />
              )}

              <Icon className={cn(
                "w-5 h-5 mr-4 transition-all duration-500 shrink-0",
                isActive ? "text-[#D3AB50] scale-110" : "text-zinc-600 group-hover:text-zinc-300 group-hover:scale-105"
              )} />

              <span className={cn(
                "text-[13px] font-bold tracking-wide flex-1 transition-all",
                isActive ? "text-white" : "text-zinc-500"
              )}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Account Card */}
      <div className="p-4 mb-4">
        <div className="bg-gradient-to-br from-white/[0.05] to-transparent rounded-2xl p-6 border border-white/[0.03] space-y-3">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-full bg-[#D3AB50]/20 flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-[#D3AB50] animate-pulse" />
             </div>
             <div className="flex flex-col">
                <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest leading-none mb-1">Status</p>
                <p className="text-[12px] font-bold text-white leading-none uppercase">Seller Pro</p>
             </div>
          </div>
        </div>
      </div>
    </aside>
  );
};
