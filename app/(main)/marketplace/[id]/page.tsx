"use client";

import { cn } from "@/lib/utils";
import {
  ArrowLeft,
  Calendar,
  Info,
  MapPin,
  Send,
  ShoppingCart,
  Star
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import InnerImageZoom from 'react-inner-image-zoom';
import 'react-inner-image-zoom/lib/styles.min.css';

// Mock Product Database
const products = [
  {
    id: 1,
    name: 'Château Margaux 2015',
    vintage: '2015',
    location: 'Margaux, Bordeaux, France',
    bottleSize: '750ml',
    grapes: 'Cabernet Sauvignon 87%, Merlot 8%, Cabernet Franc 3%, Petit Verdot 2%',
    alcohol: '13.5%',
    format: '6 bottles per case',
    stockStatus: 'In Stock',
    marketPrice: '$1,250',
    exclusivePrice: '$1,125',
    platinumPrice: '$956',
    description: 'The 2015 Château Margaux is a wine of extraordinary depth and elegance. With its remarkable balance of power and finesse, this vintage represents the pinnacle of Bordeaux winemaking. The wine shows intense aromatics of blackcurrant, violets, and cedar, with a palate that is both rich and refined. Silky tannins provide structure, while the finish lingers with notes of dark fruit and subtle oak.',
    images: [
      'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=1200',
      'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=1200',
      'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1200'
    ]
  }
];

export default function ProductDetailPage() {
  const params = useParams();
  const productId = Number(params.id);
  // Default to first product if ID not found for demo purposes
  const product = products.find(p => p.id === productId) || products[0];

  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState('Description');

  return (
    <main className="min-h-screen bg-[#FDFBF7] pt-24 pb-20 ">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-8">

        {/* Header Navigation */}
        <Link href="/catalog" className="inline-flex items-center gap-2 text-zinc-400 text-[11px] font-medium hover:text-[#D3AB50] transition-colors mb-8 group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Catalog
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left: Image Section (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-zinc-100 flex items-center justify-center aspect-[4/5] overflow-hidden">
              <div className="w-full h-full cursor-zoom-in">
                <InnerImageZoom
                  src={product.images[selectedImage]}
                  zoomSrc={product.images[selectedImage]}
                  zoomType="hover"
                  zoomScale={1.5}
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            {/* Thumbnails Row */}
            <div className="flex gap-4">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={cn(
                    "w-32 h-32 rounded-xl overflow-hidden border transition-all bg-white p-2 relative",
                    selectedImage === idx ? "border-[#D3AB50]" : "border-zinc-100 hover:border-zinc-300"
                  )}
                >
                  <Image src={img} alt="Thumbnail" fill className="object-cover rounded-lg" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Info & Actions (7 cols) */}
          <div className="lg:col-span-7 space-y-10">

            {/* Title & Location */}
            <header className="space-y-4">
              <h1 className="text-3xl font-normal text-zinc-900">
                {product.name}
              </h1>
              <div className="flex flex-wrap items-center gap-6 text-zinc-400 text-[13px] font-medium">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" /> {product.vintage}
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4" /> {product.location}
                </div>
              </div>
            </header>

            {/* Pricing Table Card */}
            <div className="bg-white rounded-2xl border border-zinc-100 overflow-hidden shadow-sm">
              <div className="divide-y divide-zinc-50 px-8 py-2">
                <div className="flex items-center justify-between py-5">
                  <span className="text-[12px] text-zinc-400 font-medium">Bottle Size</span>
                  <span className="text-[12px] text-zinc-700 font-bold">{product.bottleSize}</span>
                </div>
                <div className="flex items-start justify-between py-5 gap-10">
                  <span className="text-[12px] text-zinc-400 font-medium shrink-0">Grapes</span>
                  <span className="text-[12px] text-zinc-700 font-bold text-right leading-relaxed">{product.grapes}</span>
                </div>
                <div className="flex items-center justify-between py-5">
                  <span className="text-[12px] text-zinc-400 font-medium">Alcohol Content</span>
                  <span className="text-[12px] text-zinc-700 font-bold">{product.alcohol}</span>
                </div>
                <div className="flex items-center justify-between py-5">
                  <span className="text-[12px] text-zinc-400 font-medium">Format</span>
                  <span className="text-[12px] text-zinc-700 font-bold">{product.format}</span>
                </div>
                <div className="flex items-center justify-between py-5 border-t-2 border-zinc-50 pt-6">
                  <span className="text-[12px] text-zinc-400 font-medium">Stock Status</span>
                  <span className="text-[12px] text-emerald-500 font-bold">{product.stockStatus}</span>
                </div>
                <div className="flex items-center justify-between py-5">
                  <span className="text-[12px] text-zinc-400 font-medium">Market Price</span>
                  <span className="text-[20px] text-zinc-900 font-black italic">{product.marketPrice}</span>
                </div>
              </div>

              {/* Price Tiers */}
              <div className="space-y-2 p-2 pt-0">
                <div className="bg-[#FAF7F2] rounded-xl flex items-center justify-between px-8 py-5">
                  <div className="flex items-center gap-2 text-[12px] text-[#D3AB50] font-bold">
                    <Star className="w-4 h-4 fill-[#D3AB50]" /> Exclusive Price
                  </div>
                  <span className="text-[20px] text-[#D3AB50] font-black italic">{product.exclusivePrice}</span>
                </div>

                <div className="bg-[#1E1F26] rounded-xl flex items-center justify-between px-8 py-5 group cursor-pointer transition-colors hover:bg-black">
                  <div className="flex items-center gap-2 text-[12px] text-[#D3AB50] font-bold">
                    <Star className="w-4 h-4 fill-[#D3AB50]" /> Platinum Member Price
                  </div>
                  <span className="text-[20px] text-[#D3AB50] font-black italic">{product.platinumPrice}</span>
                </div>
              </div>

              {/* Add to Cart Action */}
              <div className="p-4">
                <button className="w-full bg-white border border-zinc-100 h-14 rounded-xl flex items-center justify-center gap-3 text-[12px] font-bold text-zinc-600 hover:bg-zinc-50 transition-colors cursor-pointer shadow-sm">
                  <ShoppingCart className="w-4 h-4" /> Add to Cart
                </button>
              </div>
            </div>

            {/* Make Your Offer Section */}
            <div className="bg-[#2A2E35] rounded-3xl p-10 space-y-8 shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-40 h-40 bg-[#D3AB50]/5 rounded-full -mr-16 -mt-16 blur-3xl pointer-events-none group-hover:bg-[#D3AB50]/10 transition-all" />

              <div className="text-center space-y-2 relative z-10">
                <h3 className="text-[32px] text-[#D3AB50] font-normal">Make Your Offer</h3>
                <p className="text-zinc-400 text-[14px]">Submit your best offer and negotiate directly with the seller</p>
              </div>

              <div className="relative z-10">
                <div className="bg-white rounded-2xl flex items-center px-8 h-[60px] shadow-lg border border-white/5">
                  <span className="text-[32px] text-[#D3AB50]/30 mr-4 font-normal">$</span>
                  <input
                    type="text"
                    placeholder="Enter your offer amount"
                    className="w-full bg-transparent text-base text-zinc-400 focus:outline-none"
                  />
                </div>
              </div>

              <button className="w-full h-12 bg-[#D3AB50]/90 hover:bg-[#D3AB50] text-[#2C2E33] rounded-2xl flex items-center justify-center gap-3 font-bold text-[14px] transition-all relative z-10 shadow-lg cursor-pointer transform hover:scale-[1.01] active:scale-[0.99]">
                <Send className="w-4 h-4" /> Submit Offer
              </button>

              <div className="bg-white/5 border border-white/5 rounded-2xl p-6 flex gap-4 items-start relative z-10">
                <Info className="w-5 h-5 text-[#D3AB50] shrink-0 mt-0.5" />
                <p className="text-zinc-400 text-[11px] leading-relaxed">
                  Your offer will be reviewed within 48 hours. Sellers may accept, counter, or let it go public after the exclusivity period.
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* Tabs System */}
        <div className="mt-20 space-y-12">
          <div className="flex gap-12 border-b border-zinc-100">
            {['Description', 'Technical Sheet', 'Additional Details'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "pb-6 text-[13px] font-bold transition-all relative cursor-pointer",
                  activeTab === tab
                    ? "text-[#D3AB50] after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#D3AB50]"
                    : "text-zinc-400 hover:text-zinc-600"
                )}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="bg-white rounded-2xl p-12 border border-zinc-100 shadow-sm">
            <p className="text-zinc-600 leading-[1.8] text-[15px] font-medium max-w-4xl">
              {product.description}
            </p>
          </div>
        </div>

      </div>
    </main>
  );
}
