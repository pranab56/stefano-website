"use client";

import { cn } from "@/lib/utils";
import {
  Clock,
  Euro,
  Target,
  TrendingUp
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

import { useSyncExternalStore } from "react";

const stats = [
  {
    value: "68%",
    label: "Conversion Rate",
    trend: "+5%",
    trendColor: "text-green-500",
    icon: Target,
  },
  {
    value: "42%",
    label: "Auto-Accept Rate",
    trend: "+12%",
    trendColor: "text-green-500",
    icon: TrendingUp,
  },
  {
    value: "3.5h",
    label: "Avg Negotiation Time",
    trend: "-0.8h",
    trendColor: "text-blue-500",
    icon: Clock,
  },
];

const data = [
  { name: "Sep", revenue: 28000 },
  { name: "Oct", revenue: 35000 },
  { name: "Nov", revenue: 32000 },
  { name: "Dec", revenue: 47000 },
  { name: "Jan", revenue: 40000 },
  { name: "Feb", revenue: 53000 },
];

export default function AnalyticsPage() {
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  if (!mounted) {
    return (
      <div className="space-y-6 sm:space-y-8 pb-10 px-4 sm:px-0 animate-pulse">
        <header className="text-center sm:text-left">
          <div className="h-8 w-48 bg-zinc-200 rounded mb-2"></div>
          <div className="h-4 w-64 bg-zinc-100 rounded"></div>
        </header>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 bg-white rounded-2xl border border-zinc-100"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 sm:space-y-8 pb-10 px-4 sm:px-0">
      <header className="text-center sm:text-left">
        <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">Analytics</h1>
        <p className="text-zinc-500 mt-1 text-sm sm:text-base font-medium leading-relaxed italic">In-depth performance insights for exclusive sales</p>
      </header>

      {/* Top Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="bg-white rounded-2xl sm:rounded-xl p-6 sm:p-8 shadow-sm border border-zinc-100 flex flex-col gap-4 relative group hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div className="p-2.5 sm:p-3 bg-zinc-50 rounded-xl group-hover:bg-[#D3AB50]/10 transition-colors">
                  <Icon className="w-5 h-5 text-[#D3AB50]" />
                </div>
                <span className={cn("text-[11px] sm:text-xs font-black uppercase tracking-widest", stat.trendColor)}>
                  {stat.trend}
                </span>
              </div>
              <div className="space-y-1">
                <p className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-900 leading-none">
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

      {/* Revenue Trend Line Chart */}
      <div className="bg-white rounded-2xl sm:rounded-xl p-6 sm:p-8 shadow-sm border border-zinc-100">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 sm:mb-10">
          <div className="flex items-center gap-3">
            <Euro className="w-5 h-5 text-[#D3AB50]" />
            <h2 className="text-[17px] sm:text-[18px] font-bold text-zinc-800 tracking-tight">Revenue Trend</h2>
          </div>
          <div className="flex gap-2">
             <span className="px-3 py-1 bg-zinc-100 rounded-full text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Last 6 Months</span>
          </div>
        </div>

        <div className="h-[280px] sm:h-[350px] w-full font-sans">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f5f5f5" />
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#9ca3af', fontSize: 10, fontWeight: 700 }}
                dy={10}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#9ca3af', fontSize: 10, fontWeight: 700 }}
                dx={-10}
              />
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', fontSize: '12px' }}
              />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#D3AB50"
                strokeWidth={3}
                dot={{ r: 4, fill: '#D3AB50', strokeWidth: 2, stroke: '#fff' }}
                activeDot={{ r: 6, strokeWidth: 0 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Monthly Breakdown Bar Chart */}
      <div className="bg-white rounded-2xl sm:rounded-xl p-6 sm:p-8 shadow-sm border border-zinc-100">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 sm:mb-10">
          <div className="flex items-center gap-3">
            <TrendingUp className="w-5 h-5 text-[#D3AB50]" />
            <h2 className="text-[17px] sm:text-[18px] font-bold text-zinc-800 tracking-tight">Monthly Breakdown</h2>
          </div>
        </div>

        <div className="h-[280px] sm:h-[350px] w-full font-sans">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f5f5f5" />
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#9ca3af', fontSize: 10, fontWeight: 700 }}
                dy={10}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#9ca3af', fontSize: 10, fontWeight: 700 }}
                dx={-10}
              />
              <Tooltip
                cursor={{ fill: '#f8f9fa' }}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', fontSize: '12px' }}
              />
              <Bar
                dataKey="revenue"
                fill="#D3AB50"
                radius={[6, 6, 0, 0]}
                barSize={typeof window !== 'undefined' && window.innerWidth < 640 ? 30 : 60}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Performance Summary Pill Sections */}
      <div className="bg-white rounded-2xl sm:rounded-xl p-6 sm:p-8 shadow-sm border border-zinc-100 space-y-6 sm:space-y-8">
        <h2 className="text-[17px] sm:text-[18px] font-bold text-zinc-800 tracking-tight text-center sm:text-left">Performance Summary</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-[#FAF9F6] rounded-2xl sm:rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row items-center sm:justify-between border border-zinc-100/50 gap-2 sm:gap-4 transition-all hover:bg-zinc-50">
            <span className="text-xs sm:text-sm font-bold text-zinc-500 uppercase tracking-widest text-center sm:text-left">Total Revenue (6m)</span>
            <span className="text-xl sm:text-2xl font-black text-[#D3AB50] tabular-nums tracking-tighter">€231,300</span>
          </div>
          <div className="bg-[#FAF9F6] rounded-2xl sm:rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row items-center sm:justify-between border border-zinc-100/50 gap-2 sm:gap-4 transition-all hover:bg-zinc-50">
            <span className="text-xs sm:text-sm font-bold text-zinc-500 uppercase tracking-widest text-center sm:text-left">Avg Monthly Net</span>
            <span className="text-xl sm:text-2xl font-black text-[#D3AB50] tabular-nums tracking-tighter">€38,550</span>
          </div>
        </div>
      </div>
    </div>
  );
}
