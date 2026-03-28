'use client';

import { ShoppingBag, Heart, Calendar, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function AccountOverviewPage() {
  return (
    <div className="flex flex-col gap-6">
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center gap-5">
           <div className="w-12 h-12 rounded-full bg-[#D3AB50]/10 flex items-center justify-center">
             <ShoppingBag className="w-5 h-5 text-[#D3AB50]" />
           </div>
           <div>
             <span className="text-[11px] font-bold text-[#8F95A0] uppercase tracking-wider block mb-0.5">Total Orders</span>
             <span className="text-[28px] font-bold text-[#2C2E33]">47</span>
           </div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center gap-5">
           <div className="w-12 h-12 rounded-full bg-[#D3AB50]/10 flex items-center justify-center">
             <Heart className="w-5 h-5 text-[#D3AB50]" />
           </div>
           <div>
             <span className="text-[11px] font-bold text-[#8F95A0] uppercase tracking-wider block mb-0.5">Wishlist Items</span>
             <span className="text-[28px] font-bold text-[#2C2E33]">12</span>
           </div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center gap-5">
           <div className="w-12 h-12 rounded-full bg-[#D3AB50]/10 flex items-center justify-center">
             <Calendar className="w-5 h-5 text-[#D3AB50]" />
           </div>
           <div>
             <span className="text-[11px] font-bold text-[#8F95A0] uppercase tracking-wider block mb-0.5">Member Since</span>
             <span className="text-[28px] font-bold text-[#2C2E33]">2024</span>
           </div>
        </div>
      </div>

      {/* Recent Orders Table List */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-8 pb-4 flex items-center justify-between">
          <h2 className="text-[20px] text-[#2C2E33] font-normal">Recent Orders</h2>
          <Link href="/account/orders" className="text-[#D3AB50] text-[13px] font-bold hover:underline flex items-center gap-1">
            View All <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        
        <div className="flex flex-col">
          {[
            { id: 'ORD-2024-1847', date: 'Feb 18, 2026', items: 3, total: '$2,847.00', status: 'Delivered', statusColor: 'bg-green-100 text-green-700' },
            { id: 'ORD-2024-1823', date: 'Feb 10, 2026', items: 2, total: '$1,245.00', status: 'In Transit', statusColor: 'bg-blue-100 text-blue-700' },
            { id: 'ORD-2024-1789', date: 'Jan 28, 2026', items: 5, total: '$3,980.00', status: 'Delivered', statusColor: 'bg-green-100 text-green-700' },
          ].map((order) => (
            <div key={order.id} className={`p-8 flex items-center justify-between border-t border-gray-50 hover:bg-gray-50/50 transition-colors`}>
              <div className="flex flex-col gap-1">
                 <span className="text-[15px] font-bold text-[#2C2E33]">{order.id}</span>
                 <span className="text-[12px] text-[#8F95A0]">{order.date} • {order.items} items</span>
              </div>
              <div className="flex flex-col items-end gap-2 text-right">
                <span className="text-[16px] font-bold text-[#2C2E33]">{order.total}</span>
                <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${order.statusColor}`}>
                  {order.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
