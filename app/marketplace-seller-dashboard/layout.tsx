"use client";

import { MarketplaceSidebar } from "@/components/marketplace-seller-dashboard/Sidebar";
import { Menu, X } from "lucide-react";
import React, { useState } from "react";
import { cn } from "@/lib/utils";

export default function MarketplaceSellerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FDFBF7] flex">
      {/* Sidebar - Desktop (Fixed) & Mobile (Slide-over) */}
      <div 
        className={cn(
          "fixed inset-y-0 left-0 w-72 z-[100] transition-transform duration-300 lg:translate-x-0",
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <MarketplaceSidebar onClose={() => setIsSidebarOpen(false)} />
      </div>

      {/* Overlay for Mobile Sidebar */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-[90] lg:hidden animate-in fade-in duration-300"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-72 flex flex-col min-h-screen w-full overflow-hidden">
        
        {/* Mobile Header */}
        <header className="lg:hidden h-20 bg-[#1E1F26] px-6 flex items-center justify-between sticky top-0 z-50 border-b border-white/5 shadow-lg">
           <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#D3AB50] rounded-lg flex items-center justify-center shadow-lg shadow-[#D3AB50]/10">
                 <span className="text-white text-lg font-bold italic">S</span>
              </div>
              <span className="text-white font-bold text-sm uppercase tracking-widest">Marketplace</span>
           </div>
           
           <button 
             onClick={() => setIsSidebarOpen(!isSidebarOpen)}
             className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white active:scale-95 transition-all"
           >
             {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
           </button>
        </header>

        <main className="flex-1 w-full max-w-full overflow-x-hidden">
          <div className="p-4 sm:p-6 lg:p-8 xl:p-12 max-w-[1600px] mx-auto w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
