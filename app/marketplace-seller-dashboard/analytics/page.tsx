"use client";

import {
  Euro,
  ShoppingCart,
  TrendingUp,
  Users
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

const stats = [
  {
    label: "Total Revenue",
    value: "€48,350",
    trend: "+12.5% from last month",
    icon: Euro,
  },
  {
    label: "Total Orders",
    value: "263",
    trend: "+8.3% from last month",
    icon: ShoppingCart,
  },
  {
    label: "Conversion Rate",
    value: "3.2%",
    trend: "+0.4% from last month",
    icon: TrendingUp,
  },
  {
    label: "Unique Buyers",
    value: "184",
    trend: "+15.2% from last month",
    icon: Users,
  },
];

const data = [
  { name: "Jan", revenue: 4500, orders: 32 },
  { name: "Feb", revenue: 5200, orders: 38 },
  { name: "Mar", revenue: 4800, orders: 35 },
  { name: "Apr", revenue: 6200, orders: 45 },
  { name: "May", revenue: 7400, orders: 52 },
  { name: "Jun", revenue: 8300, orders: 61 },
];

import { useSyncExternalStore } from "react";

export default function MarketplaceAnalyticsPage() {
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-24 bg-white rounded-2xl border border-zinc-100"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 sm:space-y-8 pb-10 px-4 sm:px-0">
      <header className="text-center sm:text-left">
        <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">Analytics</h1>
        <p className="text-zinc-500 mt-1 text-sm sm:text-base font-medium leading-relaxed">Track your marketplace performance and insights</p>
      </header>

      {/* Top Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="bg-white rounded-2xl sm:rounded-xl p-5 sm:p-6 shadow-sm border border-zinc-100 flex items-start justify-between">
              <div className="space-y-2 sm:space-y-3">
                <p className="text-[10px] sm:text-xs font-bold text-zinc-400 uppercase tracking-widest leading-none">{stat.label}</p>
                <p className="text-2xl sm:text-2xl font-black text-zinc-900 leading-none">{stat.value}</p>
                <p className="text-[10px] sm:text-[11px] font-bold text-emerald-500 leading-none">
                  {stat.trend}
                </p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-zinc-50 rounded-xl flex items-center justify-center border border-zinc-100/50 shrink-0">
                <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-zinc-400" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Secondary Tabs Navigation */}
      <div className="flex items-center gap-6 sm:gap-8 border-b border-zinc-100/50 pb-1 px-1 overflow-x-auto no-scrollbar">
        <button className="text-[13px] sm:text-sm font-bold text-zinc-900 border-b-2 border-zinc-900 pb-4 relative top-px whitespace-nowrap">Sales Trends</button>
        <button className="text-[13px] sm:text-sm font-bold text-zinc-400 pb-4 hover:text-zinc-600 transition-colors whitespace-nowrap">Categories</button>
        <button className="text-[13px] sm:text-sm font-bold text-zinc-400 pb-4 hover:text-zinc-600 transition-colors whitespace-nowrap">Top Products</button>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        {/* Revenue Over Time Line Chart */}
        <div className="bg-white rounded-2xl sm:rounded-xl p-6 sm:p-10 shadow-sm border border-zinc-100">
          <h2 className="text-[13px] sm:text-sm font-bold text-zinc-800 mb-6 sm:mb-10 text-center sm:text-left uppercase tracking-widest">Revenue Over Time</h2>
          <div className="h-[280px] sm:h-[350px] w-full font-sans">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f5f5f5" />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#9ca3af', fontSize: 10, fontWeight: 600 }}
                  dy={10}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#9ca3af', fontSize: 10, fontWeight: 600 }}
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

        {/* Orders Over Time Bar Chart */}
        <div className="bg-white rounded-2xl sm:rounded-xl p-6 sm:p-10 shadow-sm border border-zinc-100">
          <h2 className="text-[13px] sm:text-sm font-bold text-zinc-800 mb-6 sm:mb-10 text-center sm:text-left uppercase tracking-widest">Orders Over Time</h2>
          <div className="h-[280px] sm:h-[350px] w-full font-sans">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f5f5f5" />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#9ca3af', fontSize: 10, fontWeight: 600 }}
                  dy={10}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#9ca3af', fontSize: 10, fontWeight: 600 }}
                  dx={-10}
                />
                <Tooltip
                  cursor={{ fill: '#f8f9fa' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', fontSize: '12px' }}
                />
                <Bar
                  dataKey="orders"
                  fill="#8b5cf6"
                  radius={[6, 6, 0, 0]}
                  barSize={40}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
