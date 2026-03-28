"use client";

import { cn } from "@/lib/utils";
import { ArrowRight, Clock } from "lucide-react";

const offers = [
  {
    id: 1,
    product: "Château Margaux 2015",
    customerOffer: "€875",
    timeRemaining: "5h 20m",
    status: "Pending",
    isUrgent: true,
  },
  {
    id: 2,
    product: "Dom Pérignon Vintage 2012",
    customerOffer: "€230",
    timeRemaining: "2h 5m",
    status: "Auto-Accepted",
    isUrgent: true,
  },
  {
    id: 3,
    product: "Penfolds Grange 2016",
    customerOffer: "€620",
    timeRemaining: "1h 25m",
    status: "Countered",
    isUrgent: true,
  },
  {
    id: 4,
    product: "Sassicaia 2018",
    customerOffer: "€265",
    timeRemaining: "9h 40m",
    status: "Pending",
    isUrgent: false,
  },
  {
    id: 5,
    product: "Opus One 2017",
    customerOffer: "€385",
    timeRemaining: "25m",
    status: "Pending",
    isUrgent: true,
  },
];

export default function IncomingOffersPage() {
  return (
    <div className="space-y-6 sm:space-y-8 pb-10 px-4 sm:px-0">
      <header className="text-center sm:text-left">
        <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">Incoming Offers</h1>
        <p className="text-zinc-500 mt-1 text-sm sm:text-base font-medium leading-relaxed italic">Real-time negotiations and exclusive market responses</p>
      </header>

      <div className="bg-white rounded-2xl sm:rounded-xl shadow-sm border border-zinc-100 overflow-hidden">
        <div className="px-5 py-5 sm:px-8 sm:py-6 border-b border-zinc-100 bg-zinc-50/10">
          <h2 className="text-[13px] sm:text-sm font-bold text-zinc-800 uppercase tracking-widest text-center sm:text-left">Active Offers (5)</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-50/20 text-zinc-400">
                <th className="px-6 py-5 sm:px-8 sm:py-6 text-[11px] font-bold uppercase tracking-widest leading-none">Product</th>
                <th className="px-6 py-5 sm:px-8 sm:py-6 text-[11px] font-bold uppercase tracking-widest leading-none">Customer Offer</th>
                <th className="px-6 py-5 sm:px-8 sm:py-6 text-[11px] font-bold uppercase tracking-widest leading-none">Time Remaining</th>
                <th className="px-6 py-5 sm:px-8 sm:py-6 text-[11px] font-bold uppercase tracking-widest leading-none">Status</th>
                <th className="px-6 py-5 sm:px-8 sm:py-6"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {offers.map((offer) => (
                <tr key={offer.id} className="hover:bg-zinc-50/50 transition-colors group">
                  <td className="px-6 py-6 sm:px-8 sm:py-8 text-sm sm:text-[15px] font-bold text-zinc-800 whitespace-nowrap">{offer.product}</td>
                  <td className="px-6 py-6 sm:px-8 sm:py-8 text-base font-black text-[#D3AB50] tabular-nums whitespace-nowrap">{offer.customerOffer}</td>
                  <td className="px-6 py-6 sm:px-8 sm:py-8 whitespace-nowrap">
                    <div className={cn(
                      "inline-flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] sm:text-xs font-black tracking-widest shadow-sm transition-all group-hover:shadow-[#D3AB50]/10",
                      offer.isUrgent
                        ? "bg-[#D3AB50] text-[#1E2024] shadow-[#D3AB50]/20"
                        : "bg-[#F5F5F5] text-zinc-500"
                    )}>
                      <Clock className="w-3.5 h-3.5" strokeWidth={2.5} />
                      {offer.timeRemaining}
                    </div>
                  </td>
                  <td className="px-6 py-6 sm:px-8 sm:py-8 whitespace-nowrap">
                    <span className={cn(
                      "px-3.5 py-1.5 rounded-lg text-[9px] sm:text-[10px] font-black uppercase tracking-widest transition-all",
                      offer.status === "Pending" && "bg-zinc-100 text-zinc-400",
                      offer.status === "Auto-Accepted" && "bg-emerald-50 text-emerald-500",
                      offer.status === "Countered" && "bg-zinc-900 text-[#D3AB50]"
                    )}>
                      {offer.status}
                    </span>
                  </td>
                  <td className="px-6 py-6 sm:px-8 sm:py-8 text-right whitespace-nowrap">
                    <button className="text-[#D3AB50] text-sm font-black inline-flex items-center gap-2 hover:translate-x-1.5 transition-all cursor-pointer group/btn uppercase tracking-tighter">
                      View Details
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
