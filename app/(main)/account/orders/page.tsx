'use client';

import { ShoppingBag, ChevronRight } from 'lucide-react';

const orders = [
  { id: 'ORD-2024-1847', date: 'Feb 18, 2026', items: 3, total: '$2,847.00', status: 'Delivered', statusColor: 'bg-green-100 text-green-700' },
  { id: 'ORD-2024-1823', date: 'Feb 10, 2026', items: 2, total: '$1,245.00', status: 'In Transit', statusColor: 'bg-blue-100 text-blue-700' },
  { id: 'ORD-2024-1789', date: 'Jan 28, 2026', items: 5, total: '$3,980.00', status: 'Delivered', statusColor: 'bg-green-100 text-green-700' },
];

export default function OrderHistoryPage() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-8">
        <h2 className="text-[20px] text-[#2C2E33] font-normal mb-8">Order History</h2>
        
        <div className="flex flex-col gap-4">
          {orders.map((order) => (
            <div key={order.id} className="p-6 md:p-8 rounded-xl border border-gray-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-6 flex-1">
                <div className="w-12 h-12 rounded-full bg-[#D3AB50]/10 flex items-center justify-center shrink-0">
                  <ShoppingBag className="w-5 h-5 text-[#D3AB50]" />
                </div>
                <div className="flex flex-col gap-1">
                   <div className="flex items-center gap-4">
                     <span className="text-[17px] font-bold text-[#2C2E33]">{order.id}</span>
                     <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider ${order.statusColor}`}>
                       {order.status}
                     </span>
                   </div>
                   <span className="text-[13px] text-[#8F95A0]">{order.date} • {order.items} items</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between md:justify-end w-full md:w-auto gap-12 pr-4 pl-4 md:pl-0 md:pr-0">
                <span className="text-[18px] font-bold text-[#2C2E33]">{order.total}</span>
                <button className="text-[#D3AB50] hover:bg-gray-50 p-2 rounded-full transition-colors">
                   <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
