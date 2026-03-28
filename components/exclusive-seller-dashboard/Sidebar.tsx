"use client";

import { cn } from "@/lib/utils";
import {
  BarChart3,
  LayoutGrid,
  Mail,
  Package,
  User,
  Wine,
  X
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const menuItems = [
  {
    label: "Overview",
    icon: LayoutGrid,
    href: "/exclusive-seller-dashboard",
  },
  {
    label: "My Exclusive Catalog",
    icon: Wine,
    href: "/exclusive-seller-dashboard/exclusive-catalog",
  },
  {
    label: "Incoming Offers",
    icon: Mail,
    href: "/exclusive-seller-dashboard/offers",
  },
  {
    label: "Analytics",
    icon: BarChart3,
    href: "/exclusive-seller-dashboard/analytics",
  },
  {
    label: "Profile Settings",
    icon: User,
    href: "/exclusive-seller-dashboard/profile",
  },
  {
    label: "Catalog Control",
    icon: Package,
    href: "/exclusive-seller-dashboard/catalog-control",
  },
];

interface ExclusiveSidebarProps {
  onClose?: () => void;
}

export const ExclusiveSidebar = ({ onClose }: ExclusiveSidebarProps) => {
  const pathname = usePathname();

  return (
    <aside className="w-72 bg-[#1E2024] h-screen flex flex-col pt-8 lg:pt-14 border-r border-white/5 shadow-2xl relative overflow-hidden group/sidebar">
      
      {/* Mobile Close Button (Visible on mobile only) */}
      <div className="lg:hidden absolute top-6 right-6">
        <button 
          onClick={onClose}
          className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-zinc-400 transition-all active:scale-95"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="px-10 mb-16">
        <div className="flex items-center gap-3">
           <div className="w-10 h-10 bg-[#D3AB50] rounded-lg flex items-center justify-center shadow-lg shadow-[#D3AB50]/20">
              <Wine className="w-5 h-5 text-[#1E2024]" />
           </div>
           <div>
              <h2 className="text-[#D3AB50] text-lg font-bold tracking-tighter leading-none italic">Exclusive</h2>
              <p className="text-zinc-500 text-[10px] uppercase font-bold tracking-widest mt-1">Seller Hub</p>
           </div>
        </div>
      </div>

      <nav className="flex-1 space-y-0.5 sm:space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn(
                "group relative flex items-center px-10 py-5 transition-all duration-300",
                isActive
                  ? "bg-white/[0.04] text-[#D3AB50]"
                  : "text-zinc-500 hover:text-white hover:bg-white/[0.02]"
              )}
            >
              {/* Active Indicator Bar */}
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[4px] h-10 bg-[#D3AB50] rounded-r-full shadow-[4px_0_15px_#D3AB50] animate-in slide-in-from-left-2 duration-500" />
              )}

              <Icon className={cn(
                "w-5 h-5 mr-4 transition-all duration-500",
                isActive ? "text-[#D3AB50] scale-110" : "text-zinc-600 group-hover:text-zinc-300 group-hover:scale-105"
              )} />

              <span className={cn(
                "text-sm font-semibold tracking-wide transition-all duration-300",
                isActive ? "text-white" : "text-inherit"
              )}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Profile Preview */}
      <div className="p-6 mb-4">
         <div className="bg-[#FAF9F6]/[0.02] border border-white/[0.04] rounded-2xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#D3AB50] flex items-center justify-center font-bold text-[#1E2024] text-sm">AT</div>
            <div className="flex flex-col">
               <span className="text-white text-xs font-bold leading-none">Alex Thompson</span>
               <span className="text-[#D3AB50] text-[10px] font-bold mt-1 uppercase tracking-widest opacity-60 italic">Exclusive Partner</span>
            </div>
         </div>
      </div>
    </aside>
  );
};
