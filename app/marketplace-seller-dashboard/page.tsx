"use client";

import { cn } from "@/lib/utils";
import {
  CheckCircle2,
  Clock,
  Euro,
  MessageSquare,
  Package,
  TrendingUp
} from "lucide-react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

const stats = [
  {
    label: "Active Listings",
    value: "24",
    trend: "+3 this month",
    icon: Package,
  },
  {
    label: "Open Offers",
    value: "8",
    trend: "+2 this month",
    icon: MessageSquare,
  },
  {
    label: "Accepted Deals",
    value: "15",
    trend: "+5 this month",
    icon: CheckCircle2,
  },
  {
    label: "Revenue",
    value: "€12,450",
    trend: "+€1,200 this month",
    icon: Euro,
  },
];

const chartData = [
  { name: "Jan", value: 4500 },
  { name: "Feb", value: 5200 },
  { name: "Mar", value: 4800 },
  { name: "Apr", value: 6200 },
  { name: "May", value: 7400 },
  { name: "Jun", value: 8300 },
];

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

export default function MarketplaceOverviewPage() {
  return (
<div className="space-y-6 sm:space-y-8 pb-10 px-4 sm:px-0">
      <header className="text-center sm:text-left">
        <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">Overview</h1>
        <p className="text-zinc-500 mt-1 text-sm sm:text-base font-medium">Welcome back! Here&apos;s what&apos;s happening with your marketplace.</p>
      </header>

      {/* Top Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="bg-white rounded-lg p-5 sm:p-6 shadow-sm border border-zinc-100 flex items-start justify-between">
              <div className="space-y-2 sm:space-y-3">
                <p className="text-[11px] sm:text-sm font-bold text-zinc-400 uppercase tracking-widest leading-none">{stat.label}</p>
                <p className="text-2xl sm:text-3xl font-bold text-zinc-900 leading-none">{stat.value}</p>
                <div className="flex items-center gap-1.5 text-xs font-bold text-green-500">
                  <TrendingUp className="w-3.5 h-3.5" />
                  {stat.trend}
                </div>
              </div>
              <div className="w-12 h-12 bg-zinc-50 rounded-xl flex items-center justify-center border border-zinc-100">
                <Icon className="w-5 h-5 text-zinc-400" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Revenue Trend Chart */}
      <div className="bg-white rounded-lg p-5 sm:p-8 shadow-sm border border-zinc-100">
        <h2 className="text-base sm:text-lg font-bold text-zinc-800 mb-6 sm:mb-8 text-center sm:text-left">Revenue Trend</h2>
        <div className="h-[300px] sm:h-[350px] w-full font-sans">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f1f1" />
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#9ca3af', fontSize: 12 }}
                dy={10}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#9ca3af', fontSize: 12 }}
                dx={-10}
              />
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#D3AB50"
                strokeWidth={3}
                dot={{ r: 4, fill: '#D3AB50', strokeWidth: 2, stroke: '#fff' }}
                activeDot={{ r: 6, strokeWidth: 0 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Active Offers Table */}
      <div className="bg-white rounded-lg shadow-sm border border-zinc-100 overflow-hidden">
        <div className="px-5 py-5 sm:px-8 sm:py-6 border-b border-zinc-100">
          <h2 className="text-base sm:text-lg font-bold text-zinc-800 text-center sm:text-left">Active Offers (4)</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-50/50">
                <th className="px-8 py-6 text-[13px] font-bold text-zinc-400 uppercase tracking-widest leading-none">Product</th>
                <th className="px-8 py-6 text-[13px] font-bold text-zinc-400 uppercase tracking-widest leading-none">Buyer</th>
                <th className="px-8 py-6 text-[13px] font-bold text-zinc-400 uppercase tracking-widest leading-none">Customer Offer</th>
                <th className="px-8 py-6 text-[13px] font-bold text-zinc-400 uppercase tracking-widest leading-none">Your Counter</th>
                <th className="px-8 py-6 text-[13px] font-bold text-zinc-400 uppercase tracking-widest leading-none">Status</th>
                <th className="px-8 py-6 text-[13px] font-bold text-zinc-400 uppercase tracking-widest leading-none text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {activeOffers.map((offer, i) => (
                <tr key={i} className="hover:bg-zinc-50/50 transition-colors">
                  <td className="px-8 py-6 font-bold text-zinc-900 text-sm whitespace-nowrap">{offer.product}</td>
                  <td className="px-8 py-6 whitespace-nowrap">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-zinc-900 leading-none">{offer.buyer.name}</span>
                      <span className="text-xs font-bold text-zinc-400 mt-1">{offer.buyer.date}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-sm font-bold text-zinc-900 tabular-nums">{offer.customerOffer}</td>
                  <td className={cn(
                    "px-8 py-6 text-sm font-bold tabular-nums",
                    offer.yourCounter !== "—" ? "text-[#D3AB50]" : "text-zinc-400"
                  )}>
                    {offer.yourCounter}
                  </td>
                  <td className="px-8 py-6">
                    <div className={cn(
                      "inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[10px] font-bold tracking-wider",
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
                        <button className="px-4 py-2 bg-[#D3AB50] text-white rounded-sm cursor-pointer text-[11px] font-bold shadow-sm hover:brightness-110 active:scale-95 transition-all">
                          Accept
                        </button>
                        <button className="px-4 py-2 border border-[#D3AB50] text-[#D3AB50] rounded-sm cursor-pointer text-[11px] font-bold hover:bg-[#D3AB50] hover:text-white transition-all">
                          Counter
                        </button>
                        <button className="px-4 py-2 border border-zinc-200 text-zinc-500 rounded-sm cursor-pointer text-[11px] font-bold hover:bg-zinc-50 transition-all">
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