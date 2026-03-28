'use client';

import { ArrowLeft, Check, MessageCircle, MessageSquare, Search, Shield, ShoppingBag, SlidersHorizontal, X } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

interface Product {
  id: number;
  name: string;
  seller: string;
  isCertified: boolean;
  price: string;
  stock: number;
  condition?: string;
  image: string;
}

const products: Product[] = [
  {
    id: 1,
    name: 'Barolo Riserva 2016',
    seller: 'Enoteca Milano',
    isCertified: true,
    price: '$145.00',
    stock: 12,
    condition: 'New',
    image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=600'
  },
  {
    id: 2,
    name: 'Dom Pérignon 2008',
    seller: 'Private Collector - John D.',
    isCertified: false,
    price: '$320.00',
    stock: 1,
    condition: 'Used - Excellent',
    image: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?q=80&w=600'
  },
  {
    id: 3,
    name: 'Macallan 18 Year',
    seller: 'Spirits Gallery',
    isCertified: true,
    price: '$425.00',
    stock: 8,
    condition: 'New',
    image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?q=80&w=600'
  },
  {
    id: 4,
    name: 'Château Latour 2010',
    seller: 'Private Collector - Maria R.',
    isCertified: false,
    price: '$890.00',
    stock: 2,
    condition: 'Used - Mint',
    image: 'https://images.unsplash.com/photo-1585553616435-2dc0a54e271d?q=80&w=600'
  }
];

// Checkbox Component for Filters Modal
const CustomCheckbox = ({ label, checked, icon }: { label: string, checked?: boolean, onChange?: () => void, icon?: React.ReactNode }) => (
  <label className="flex items-center gap-3 cursor-pointer group">
    <div className={`w-[18px] h-[18px] rounded-[4px] border flex items-center justify-center transition-colors ${checked ? 'bg-[#D3AB50] border-[#D3AB50]' : 'border-gray-300 bg-gray-50 group-hover:border-[#D3AB50]/50'}`}>
      {checked && <Check strokeWidth={3} className="w-3.5 h-3.5 text-white" />}
    </div>
    <div className="flex items-center gap-1.5">
      {icon}
      <span className="text-[13px] text-[#2C2E33]">{label}</span>
    </div>
  </label>
);

export default function MarketplacePage() {
  const [filterType, setFilterType] = useState('all');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#FBF8F1] pt-24 pb-20 font-sans relative">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">

        {/* Top Header */}
        <div className="mb-8">
          <Link href="/catalog" className="inline-flex items-center gap-2 text-[#D3AB50] text-[13px] font-semibold hover:text-[#c29c48] transition-colors mb-4">
            <ArrowLeft className="w-4 h-4" /> Back to Categories
          </Link>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <h1 className="text-4xl text-[#2C2E33] font-normal tracking-tight">Wines</h1>

            <button className="flex items-center justify-center gap-2 bg-[#2C2E33] hover:bg-[#1E2024] text-white px-6 py-3 rounded-full text-[13px] font-medium transition-colors shadow-sm">
              <MessageCircle className="w-4 h-4" /> Not sure what you&apos;re looking for? Ask our sommelier
            </button>
          </div>
        </div>

        {/* Global Search */}
        <div className="relative mb-10 shadow-sm rounded-xl overflow-hidden border border-gray-100">
          <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-12 pr-4 py-4 md:py-5 bg-white border-none focus:ring-2 focus:ring-[#D3AB50] text-[15px] placeholder-gray-400"
            placeholder="Search for products, brands, regions..."
          />
        </div>

        {/* Results Info & Action Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <span className="text-[13px] text-[#8F95A0] font-medium">4 products found</span>

          <button
            onClick={() => setIsFilterOpen(true)}
            className="flex items-center gap-2 bg-white border border-gray-200 px-5 py-2.5 rounded-lg text-[13px] font-medium text-[#2C2E33] hover:bg-gray-50 transition-colors shadow-sm"
          >
            <SlidersHorizontal className="w-4 h-4" /> Filters
          </button>
        </div>

        {/* Tabs Row */}
        <div className="flex items-center gap-3 mb-8">
          <button className="flex items-center gap-2 bg-[#D3AB50] text-[#2C2E33] px-6 py-2.5 rounded-full text-[13px] font-bold shadow-sm">
            <ShoppingBag className="w-4 h-4" /> Seller Products
          </button>
          <button className="flex items-center gap-2 bg-white border border-gray-200 text-[#4A4D53] px-6 py-2.5 rounded-full text-[13px] font-bold hover:bg-gray-50 transition-colors">
            <MessageSquare className="w-4 h-4" /> My Offers
          </button>
        </div>

        {/* Quick Filter Bar */}
        <div className="bg-white border border-gray-100 p-3 md:p-4 rounded-xl flex flex-col md:flex-row items-start md:items-center gap-4 mb-8 shadow-sm">
          <span className="text-[13px] text-[#8F95A0] font-medium whitespace-nowrap md:pl-2">Filter by Seller Type:</span>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setFilterType('all')}
              className={`px-4 py-2 rounded-lg text-[12px] font-bold transition-colors ${filterType === 'all' ? 'bg-[#D3AB50] text-[#2C2E33]' : 'bg-[#F9FAFB] text-[#8F95A0] hover:bg-gray-100'}`}
            >
              All Sellers
            </button>
            <button
              onClick={() => setFilterType('certified')}
              className={`px-4 py-2 rounded-lg text-[12px] font-bold transition-colors flex items-center gap-1.5 ${filterType === 'certified' ? 'bg-[#D3AB50] text-[#2C2E33]' : 'bg-[#F9FAFB] text-[#8F95A0] hover:bg-gray-100'}`}
            >
              <Shield className={`w-3.5 h-3.5 ${filterType === 'certified' ? 'text-[#2C2E33]' : 'text-[#D3AB50]'}`} strokeWidth={2.5} /> Certified Sellers (VAT)
            </button>
            <button
              onClick={() => setFilterType('private')}
              className={`px-4 py-2 rounded-lg text-[12px] font-bold transition-colors ${filterType === 'private' ? 'bg-[#D3AB50] text-[#2C2E33]' : 'bg-[#F9FAFB] text-[#8F95A0] hover:bg-gray-100'}`}
            >
              Private Sellers
            </button>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/marketplace/${product.id}`}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 group flex flex-col hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 cursor-pointer"
            >
              {/* Product Image */}
              <div className="relative h-[280px] w-full overflow-hidden bg-[#FCFBF8]">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                />

                {/* Interactive Overlay */}
                <div className="absolute inset-0 bg-black/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-white/90 backdrop-blur-md px-6 py-3 rounded-full text-[11px] font-black text-zinc-900 tracking-[0.2em] shadow-2xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    VIEW DETAILS
                  </div>
                </div>

                {/* Badges */}
                <div className="absolute top-4 left-4 right-4 flex justify-between items-start pointer-events-none">
                  {product.isCertified ? (
                    <div className="bg-[#2C2E33] text-white text-[9px] font-black px-3 py-2 rounded-full flex items-center gap-1.5 shadow-xl border border-white/10 uppercase tracking-widest">
                      <Shield className="w-3 h-3 text-[#D3AB50]" /> STEFANO VERIFIED
                    </div>
                  ) : <div />}
                  {product.condition && (
                    <div className="bg-white/95 backdrop-blur-md text-zinc-900 text-[9px] font-black px-3 py-2 rounded-full shadow-lg border border-zinc-100 uppercase tracking-widest">
                      {product.condition}
                    </div>
                  )}
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6 flex flex-col flex-1 border-t border-zinc-50">
                <div className="flex justify-between items-start gap-4 mb-2">
                  <h3 className="text-[16px] font-bold text-zinc-900 leading-snug group-hover:text-[#D3AB50] transition-colors">{product.name}</h3>
                  <span className="text-[16px] font-black text-zinc-900 tabular-nums">{product.price}</span>
                </div>
                <div className="text-[11px] font-black text-[#8F95A0] uppercase tracking-widest mt-auto pt-4 flex items-center justify-between">
                  <span>Seller: <span className="text-[#D3AB50]">{product.seller}</span></span>
                  <span className="text-zinc-400 font-bold">{product.stock} BOTTLES</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>

      {/* Filters Modal Overlay */}
      {isFilterOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-[#2C2E33]/60 backdrop-blur-sm transition-opacity"
            onClick={() => setIsFilterOpen(false)}
          />

          <div className="bg-white w-full max-w-[600px] max-h-[90vh] rounded-2xl shadow-2xl relative z-10 flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-8 py-6 border-b border-gray-100">
              <h2 className="text-[18px] text-[#2C2E33] font-medium">Filters</h2>
              <button
                onClick={() => setIsFilterOpen(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-200 text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="px-8 py-6 overflow-y-auto flex-1 flex flex-col gap-8">

              {/* Filter Section: Seller Type */}
              <div>
                <h3 className="text-[13px] font-semibold text-[#2C2E33] mb-4">Seller Type</h3>
                <div className="flex flex-col gap-3.5">
                  <CustomCheckbox label="All Sellers" checked />
                  <CustomCheckbox label="Certified Sellers (VAT)" icon={<Shield className="w-3.5 h-3.5 text-[#D3AB50]" />} />
                  <CustomCheckbox label="Private Sellers" />
                </div>
              </div>

              <div className="w-full h-px bg-gray-100" />

              {/* Filter Section: Price Range */}
              <div>
                <h3 className="text-[13px] font-semibold text-[#2C2E33] mb-4">Price Range</h3>
                <div className="flex flex-col gap-3.5">
                  <CustomCheckbox label="Under $100" />
                  <CustomCheckbox label="$100-$500" />
                  <CustomCheckbox label="$500-$1,000" />
                  <CustomCheckbox label="$1,000-$2,500" />
                  <CustomCheckbox label="Over $2,500" />
                </div>
              </div>

              <div className="w-full h-px bg-gray-100" />

              {/* Filter Section: Region */}
              <div>
                <h3 className="text-[13px] font-semibold text-[#2C2E33] mb-4">Region</h3>
                <div className="flex flex-col gap-3.5">
                  <CustomCheckbox label="France" />
                  <CustomCheckbox label="Italy" />
                  <CustomCheckbox label="Spain" />
                  <CustomCheckbox label="Scotland" />
                  <CustomCheckbox label="USA" />
                  <CustomCheckbox label="Australia" />
                </div>
              </div>

              <div className="w-full h-px bg-gray-100" />

              {/* Filter Section: Condition */}
              <div>
                <h3 className="text-[13px] font-semibold text-[#2C2E33] mb-4">Condition</h3>
                <div className="flex flex-col gap-3.5">
                  <CustomCheckbox label="New" />
                  <CustomCheckbox label="Used - Mint" />
                  <CustomCheckbox label="Used - Excellent" />
                  <CustomCheckbox label="Used - Good" />
                </div>
              </div>

            </div>

            {/* Modal Footer Actions */}
            <div className="p-6 border-t border-gray-100 bg-white flex items-center gap-4">
              <button
                onClick={() => setIsFilterOpen(false)}
                className="flex-1 bg-[#D3AB50] hover:bg-[#c29c48] text-[#2C2E33] font-bold text-[14px] py-3.5 rounded-lg transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-[#D3AB50] focus:ring-offset-2"
              >
                Apply Filters
              </button>
              <button
                onClick={() => setIsFilterOpen(false)}
                className="flex-[0.7] bg-[#F9FAFB] hover:bg-gray-100 border border-gray-200 text-[#2C2E33] font-bold text-[14px] py-3.5 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-gray-200 focus:ring-offset-2"
              >
                Clear All
              </button>
            </div>

          </div>
        </div>
      )}

    </main>
  );
}