"use client";

import { CheckCircle2, Search, XCircle } from "lucide-react";

const products = [
  {
    id: 1,
    sellerName: "Fine Wines Ltd",
    productName: "Château Margaux 2015",
    category: "Red Wine",
    status: "Pending",
  },
  {
    id: 2,
    sellerName: "Premium Spirits Co",
    productName: "Dom Pérignon 2008",
    category: "Champagne",
    status: "Pending",
  },
  {
    id: 3,
    sellerName: "Elite Beverages",
    productName: "Macallan 25 Year",
    category: "Whisky",
    status: "Pending",
  },
  {
    id: 4,
    sellerName: "Vintage Collection",
    productName: "Bordeaux Grand Cru 2018",
    category: "Red Wine",
    status: "Pending",
  },
  {
    id: 5,
    sellerName: "Grand Reserve Inc",
    productName: "Penfolds Grange 2012",
    category: "Red Wine",
    status: "Pending",
  },
  {
    id: 6,
    sellerName: "Premium Spirits Co",
    productName: "Hennessy Paradis",
    category: "Cognac",
    status: "Pending",
  },
];

export default function CatalogControlPage() {
  return (
    <div className="space-y-6 sm:space-y-8 pb-10 px-4 sm:px-0">
      <header className="text-center sm:text-left">
        <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">Catalog Control</h1>
        <p className="text-zinc-500 mt-1 text-sm sm:text-base font-medium leading-relaxed italic">Review and manage elite product entries for the exclusive marketplace</p>
      </header>

      {/* Search Bar */}
      <div className="bg-white rounded-2xl sm:rounded-xl p-5 sm:p-6 shadow-sm border border-zinc-100 transition-all hover:shadow-md">
        <div className="relative group w-full max-w-5xl mx-auto sm:mx-0">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 group-focus-within:text-[#D3AB50] transition-colors" strokeWidth={2.5} />
          <input
            type="text"
            placeholder="Filter by product, seller, or vintage..."
            className="w-full h-12 pl-12 pr-6 bg-[#FAF9F6] border border-zinc-100 rounded-xl text-[13px] sm:text-sm font-bold focus:outline-none focus:ring-4 focus:ring-[#D3AB50]/5 focus:border-[#D3AB50] transition-all placeholder:text-zinc-400 text-zinc-700 hover:border-zinc-200"
          />
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-2xl sm:rounded-xl shadow-sm border border-zinc-100 overflow-hidden">
        <div className="px-5 py-5 sm:px-8 sm:py-6 border-b border-zinc-100 bg-zinc-50/10">
           <h2 className="text-[13px] sm:text-sm font-bold text-zinc-800 uppercase tracking-widest text-center sm:text-left">Pending Approvals ({products.length})</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-50/20 text-zinc-400">
                <th className="px-6 py-5 sm:px-8 sm:py-6 text-[11px] font-bold uppercase tracking-widest leading-none">Seller Name</th>
                <th className="px-6 py-5 sm:px-8 sm:py-6 text-[11px] font-bold uppercase tracking-widest leading-none">Product Title</th>
                <th className="px-6 py-5 sm:px-8 sm:py-6 text-[11px] font-bold uppercase tracking-widest leading-none">Category</th>
                <th className="px-6 py-5 sm:px-8 sm:py-6 text-[11px] font-bold uppercase tracking-widest leading-none text-center">Status</th>
                <th className="px-6 py-5 sm:px-8 sm:py-6 text-[11px] font-bold uppercase tracking-widest leading-none">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-zinc-50/50 transition-colors group">
                  <td className="px-6 py-6 sm:px-8 sm:py-8 text-sm sm:text-[15px] font-bold text-zinc-400 whitespace-nowrap italic">{product.sellerName}</td>
                  <td className="px-6 py-6 sm:px-8 sm:py-8 text-sm sm:text-[15px] font-bold text-zinc-900 whitespace-nowrap">{product.productName}</td>
                  <td className="px-6 py-6 sm:px-8 sm:py-8 text-sm sm:text-[15px] font-bold text-zinc-600 whitespace-nowrap">{product.category}</td>
                  <td className="px-6 py-6 sm:px-8 sm:py-8 text-center whitespace-nowrap">
                    <span className="px-3.5 py-1.5 rounded-lg bg-amber-50 text-amber-500 text-[10px] font-black tracking-widest uppercase">
                      {product.status}
                    </span>
                  </td>
                  <td className="px-6 py-6 sm:px-8 sm:py-8 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <button className="flex items-center gap-2.5 px-5 py-3 cursor-pointer bg-[#D3AB50] text-[#1E2024] rounded-xl sm:rounded-sm text-[11px] font-black uppercase tracking-widest hover:brightness-105 active:scale-95 transition-all shadow-xl shadow-[#D3AB50]/10 whitespace-nowrap">
                        <CheckCircle2 className="w-4 h-4" strokeWidth={2.5} />
                        Approve
                      </button>
                      <button className="flex items-center gap-2.5 px-5 py-3 cursor-pointer bg-white border border-zinc-200 text-zinc-400 rounded-xl sm:rounded-sm text-[11px] font-black uppercase tracking-widest hover:bg-zinc-50 active:scale-90 transition-all whitespace-nowrap">
                        <XCircle className="w-4 h-4" strokeWidth={2.5} />
                        Reject
                      </button>
                    </div>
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