"use client";

import { cn } from "@/lib/utils";
import { CheckCircle2, Clock, Info } from "lucide-react";

const activeOffers = [
  {
    product: "Wireless Headphones Pro",
    buyer: { name: "John Smith", date: "2024-03-01" },
    customerOffer: "€220",
    yourCounter: "€235",
    status: "COUNTERED",
  },
  {
    product: "Smart Watch Series 5",
    buyer: { name: "Sarah Johnson", date: "2024-03-01" },
    customerOffer: "€350",
    yourCounter: "—",
    status: "PENDING",
  },
  {
    product: "USB-C Hub 7-in-1",
    buyer: { name: "Mike Chen", date: "2024-02-28" },
    customerOffer: "€38",
    yourCounter: "€45",
    status: "COUNTERED",
  },
  {
    product: "Wireless Charging Pad",
    buyer: { name: "Emma Davis", date: "2024-02-28" },
    customerOffer: "€32",
    yourCounter: "—",
    status: "PENDING",
  },
  {
    product: "Bluetooth Speaker Mini",
    buyer: { name: "Alex Brown", date: "2024-02-27" },
    customerOffer: "€55",
    yourCounter: "—",
    status: "ACCEPTED",
  },
];

export default function MarketplaceOffersPage() {
  return (
    <div className="space-y-6 sm:space-y-8 pb-10 px-4 sm:px-0">
      <header className="text-center sm:text-left">
        <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">Marketplace Offers</h1>
        <p className="text-zinc-500 mt-1 text-sm sm:text-base font-medium leading-relaxed">Review and negotiate offers from buyers</p>
      </header>

      {/* Info Banner */}
      <div className="bg-blue-50/50 border border-blue-100 rounded-2xl sm:rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4">
        <div className="p-2 sm:p-2.5 bg-blue-100 rounded-xl shrink-0">
          <Info className="w-5 h-5 sm:w-4 sm:h-4 text-blue-600" />
        </div>
        <p className="text-[13px] sm:text-sm font-medium text-blue-700 leading-relaxed max-w-2xl">
          These offers appear after the exclusivity phase ends. Use the eBay-style negotiation system to accept, reject, or counter offers.
        </p>
      </div>

      {/* Active Offers Table Wrap */}
      <div className="bg-white rounded-2xl sm:rounded-xl shadow-sm border border-zinc-100 overflow-hidden">
        <div className="px-5 py-5 sm:px-8 sm:py-6 border-b border-zinc-100 bg-zinc-50/10">
          <h2 className="text-[13px] sm:text-sm font-bold text-zinc-800 uppercase tracking-widest text-center sm:text-left">Active Offers (4)</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-50/20 text-zinc-400">
                <th className="px-8 py-5 text-[11px] font-bold uppercase tracking-widest leading-none">Product</th>
                <th className="px-8 py-5 text-[11px] font-bold uppercase tracking-widest leading-none">Buyer</th>
                <th className="px-8 py-5 text-[11px] font-bold uppercase tracking-widest leading-none text-center">Customer Offer</th>
                <th className="px-8 py-5 text-[11px] font-bold uppercase tracking-widest leading-none text-center">Your Counter</th>
                <th className="px-8 py-5 text-[11px] font-bold uppercase tracking-widest leading-none">Status</th>
                <th className="px-8 py-5 text-[11px] font-bold uppercase tracking-widest leading-none text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {activeOffers.map((offer, i) => (
                <tr key={i} className="hover:bg-zinc-50/50 transition-colors">
                  <td className="px-8 py-6 font-bold text-zinc-800 text-sm whitespace-nowrap">{offer.product}</td>
                  <td className="px-8 py-6 whitespace-nowrap">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-zinc-800 leading-none">{offer.buyer.name}</span>
                      <span className="text-xs font-bold text-zinc-400 mt-1">{offer.buyer.date}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-sm font-bold text-zinc-900 tabular-nums text-center">{offer.customerOffer}</td>
                  <td className={cn(
                    "px-8 py-6 text-sm font-bold tabular-nums text-center",
                    offer.yourCounter !== "—" ? "text-[#D3AB50]" : "text-zinc-400"
                  )}>
                    {offer.yourCounter}
                  </td>
                  <td className="px-8 py-6">
                    <div className={cn(
                      "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[9px] font-black tracking-widest",
                      offer.status === "COUNTERED" && "bg-blue-50 text-blue-500",
                      offer.status === "PENDING" && "bg-amber-50 text-amber-500",
                      offer.status === "ACCEPTED" && "bg-green-50 text-green-500"
                    )}>
                      {offer.status === "COUNTERED" || offer.status === "PENDING" ? (
                        <Clock className="w-3 h-3" />
                      ) : (
                        <CheckCircle2 className="w-3 h-3" />
                      )}
                      {offer.status}
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    {offer.status === "ACCEPTED" ? (
                      <span className="text-xs font-bold text-zinc-300">No actions available</span>
                    ) : (
                      <div className="flex items-center justify-end gap-2">
                        <button className="px-4 py-2 bg-[#D3AB50] text-white rounded-sm text-[10px] font-bold shadow-sm cursor-pointer hover:brightness-110 active:scale-95 transition-all">
                          Accept
                        </button>
                        <button className="px-4 py-2 border border-[#D3AB50] text-[#D3AB50] rounded-sm text-[10px] font-bold cursor-pointer hover:bg-[#D3AB50] hover:text-white transition-all">
                          Counter
                        </button>
                        <button className="px-4 py-2 border border-zinc-200 cursor-pointer text-zinc-500 rounded-sm text-[10px] font-bold hover:bg-zinc-50 transition-all">
                          Reject
                        </button>
                      </div>
                    )}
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
