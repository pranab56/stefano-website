"use client";

import React from "react";
import { 
  Package, 
  Mail, 
  CheckCircle2, 
  Euro, 
  TrendingUp,
  Clock,
  ArrowRight
} from "lucide-react";
import { cn } from "@/lib/utils";

const stats = [
  {
    value: "24",
    label: "Active Products",
    icon: Package,
  },
  {
    value: "5",
    label: "Active Exclusive Offers",
    icon: Mail,
  },
  {
    value: "3",
    label: "Auto-Accept Triggered Today",
    icon: CheckCircle2,
  },
  {
    value: "€52,100",
    label: "Revenue (Net)",
    icon: Euro,
    highlightValue: true,
  },
  {
    value: "3",
    label: "Pending Negotiations",
    icon: TrendingUp,
  },
];

const expiringOffers = [
  {
    id: 1,
    title: "Opus One 2017",
    offer: "Offer: €385",
    timeLeft: "25m",
    isUrgent: true,
  },
  {
    id: 2,
    title: "Château Margaux 2015",
    offer: "Offer: €875",
    timeLeft: "5h 20m",
    isUrgent: false,
  },
];

const autoAccepted = [
  {
    id: 1,
    title: "Dom Pérignon Vintage 2012",
    details: "Auto-accepted at €230",
  },
];

export default function ExclusiveOverviewPage() {
  return (
    <div className="space-y-6 sm:space-y-10 pb-10 px-4 sm:px-0">
      <header className="text-center sm:text-left">
        <h1 className="text-2xl sm:text-3xl font-bold text-zinc-800 tracking-tight">Overview</h1>
        <p className="text-zinc-500 mt-1 text-sm sm:text-base font-medium leading-relaxed">Your exclusive marketplace performance indicators</p>
      </header>

      {/* Top Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="bg-white rounded-2xl sm:rounded-xl p-5 sm:p-6 shadow-sm border border-zinc-100 flex flex-col gap-4 group hover:shadow-md transition-shadow">
              <Icon className="w-5 h-5 text-zinc-400 group-hover:text-[#D3AB50] transition-colors" />
              <div className="space-y-1">
                <p className={cn(
                  "text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 leading-none",
                  stat.highlightValue && "text-[#D3AB50]"
                )}>
                  {stat.value}
                </p>
                <p className="text-[10px] sm:text-[11px] font-bold text-zinc-400 uppercase tracking-widest leading-none mt-1.5 opacity-60">
                  {stat.label}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Middle Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        {/* Offers Expiring Soon */}
        <div className="bg-white rounded-2xl sm:rounded-xl p-6 sm:p-8 shadow-sm border border-zinc-100 flex flex-col h-full">
          <div className="flex items-center justify-between mb-8 sm:mb-10">
            <h2 className="text-[17px] sm:text-[18px] font-bold text-zinc-800 tracking-tight text-center sm:text-left">Offers Expiring Soon</h2>
            <Clock className="w-5 h-5 text-[#D3AB50]" />
          </div>

          <div className="flex-1 space-y-6">
            {expiringOffers.map((offer) => (
              <div key={offer.id} className="relative pl-6 py-1 group">
                <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-[#D3AB50] rounded-full shadow-[2px_0_10px_rgba(211,171,80,0.3)] transition-all duration-300 group-hover:w-[5px]" />
                
                <div className="flex items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="text-[15px] sm:text-[16px] font-bold text-zinc-900 leading-tight">{offer.title}</h3>
                    <p className="text-zinc-500 text-xs sm:text-sm font-bold opacity-60 italic">{offer.offer}</p>
                  </div>
                  
                  <div className={cn(
                    "px-4 sm:px-5 py-2 rounded-xl text-[10px] sm:text-[11px] font-bold shadow-lg shadow-[#D3AB50]/10 whitespace-nowrap uppercase tracking-widest",
                    offer.isUrgent 
                      ? "bg-[#D3AB50] text-[#1E2024] shadow-[#D3AB50]/30" 
                      : "bg-[#F5F5F5] text-zinc-600"
                  )}>
                    {offer.timeLeft}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 sm:mt-auto pt-8 sm:pt-10 flex justify-center sm:justify-end">
            <button className="text-[#D3AB50] text-sm font-bold flex items-center gap-2 hover:translate-x-1.5 transition-transform group uppercase tracking-widest">
              View All Offers
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Recent Auto-Accepted */}
        <div className="bg-white rounded-2xl sm:rounded-xl p-6 sm:p-8 shadow-sm border border-zinc-100 flex flex-col h-full">
          <div className="flex items-center justify-between mb-8 sm:mb-10">
            <h2 className="text-[17px] sm:text-[18px] font-bold text-zinc-800 tracking-tight text-center sm:text-left">Recent Auto-Accepted</h2>
            <CheckCircle2 className="w-5 h-5 text-[#D3AB50]" />
          </div>

          <div className="flex-1 space-y-4">
            {autoAccepted.map((item) => (
              <div key={item.id} className="bg-[#FAF9F6] border border-zinc-100 rounded-2xl p-5 sm:p-7 flex flex-col sm:flex-row items-center sm:justify-between gap-4 sm:gap-6 group hover:border-[#D3AB50]/30 transition-all duration-500">
                <div className="space-y-1 text-center sm:text-left">
                  <h3 className="text-[15px] sm:text-[16px] font-bold text-zinc-900 leading-tight">{item.title}</h3>
                  <p className="text-zinc-500 text-xs sm:text-sm font-bold opacity-60 uppercase tracking-widest italic">{item.details}</p>
                </div>
                <div className="p-2.5 rounded-xl bg-white shadow-xl shadow-zinc-200/50 shrink-0 transform group-hover:scale-110 transition-transform">
                  <CheckCircle2 className="w-5 h-5 text-[#D3AB50]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
