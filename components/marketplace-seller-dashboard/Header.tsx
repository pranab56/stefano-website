"use client";

import React from "react";
import { Search, Bell, User } from "lucide-react";

export const MarketplaceHeader = () => {
  return (
    <header className="h-20 bg-white border-b border-zinc-100 flex items-center justify-between px-10 shadow-sm sticky top-0 z-40">
      {/* Search Input Area */}
      <div className="flex-1 max-w-lg">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 group-focus-within:text-[#D3AB50] transition-colors" />
          <input
            type="text"
            placeholder="Search marketplace..."
            className="w-full h-11 pl-12 pr-6 bg-[#F8F9FA] border border-zinc-100 rounded-2xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#D3AB50]/10 focus:border-[#D3AB50] transition-all placeholder:text-zinc-400 text-zinc-700"
          />
        </div>
      </div>

      {/* Right User/Notification Area */}
      <div className="flex items-center gap-8">
        {/* Notifications */}
        <button className="relative p-2.5 rounded-xl hover:bg-zinc-50 transition-colors group">
          <Bell className="w-5 h-5 text-zinc-500 group-hover:text-zinc-700 transition-colors" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-[#D3AB50] rounded-full ring-2 ring-white shadow-[0_0_8px_#D3AB50]" />
        </button>

        {/* Vertical Divider */}
        <div className="w-[1px] h-8 bg-zinc-100" />

        {/* User Card */}
        <div className="flex items-center gap-4 group cursor-pointer lg:hover:bg-zinc-50 lg:p-2 lg:rounded-2xl transition-all">
          <div className="text-right hidden sm:flex flex-col">
            <span className="text-sm font-bold text-zinc-900 leading-none">Admin User</span>
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mt-1">Super Admin</span>
          </div>
          
          <div className="w-12 h-12 rounded-full bg-[#fdf8ed] flex items-center justify-center border-2 border-[#D3AB50]/10 shadow-inner group-hover:scale-105 transition-transform duration-300">
            <User className="w-6 h-6 text-[#D3AB50]" />
          </div>
        </div>
      </div>
    </header>
  );
};
