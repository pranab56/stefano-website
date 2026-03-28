'use client';

import { ArrowLeft, Check, Clock, Info } from 'lucide-react';
import Link from 'next/link';

export default function OfferNegotiationPage() {
  return (
    <main className="min-h-screen bg-[#FBF8F1] pt-24 pb-20 font-sans">
      <div className="max-w-[1100px] mx-auto px-6 lg:px-8">
        
        <Link href="/marketplace/1" className="inline-flex items-center gap-2 text-[#D3AB50] text-[13px] font-semibold hover:text-[#c29c48] transition-colors mb-6">
          <ArrowLeft className="w-4 h-4" /> Back to Product
        </Link>
        
        <div className="mb-12">
          <h1 className="text-3xl text-[#2C2E33] font-normal mb-2">Offer Negotiation</h1>
          <p className="text-[#8F95A0] text-sm md:text-base">Château Margaux 2015</p>
        </div>

        {/* Progress Bar Container */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 flex flex-col items-center justify-center mb-10 overflow-x-auto relative z-10">
          <div className="flex w-full max-w-[800px] justify-between relative px-6 z-10">
            {/* Progress Line Background */}
            <div className="absolute top-5 left-12 right-12 h-0.5 bg-gray-200 -z-10" />
            {/* Active Progress Line */}
            <div className="absolute top-5 left-12 right-1/2 h-0.5 bg-[#D3AB50] -z-10" />
            
            {/* Steps */}
            <div className="flex flex-col items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#D3AB50] text-white flex items-center justify-center shadow-md">
                <Check className="w-5 h-5" strokeWidth={3} />
              </div>
              <span className="text-[12px] text-[#2C2E33] font-semibold">Offer Sent</span>
            </div>

            <div className="flex flex-col items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#D3AB50] text-white flex items-center justify-center shadow-md">
                <Check className="w-5 h-5" strokeWidth={3} />
              </div>
              <span className="text-[12px] text-[#2C2E33] font-semibold">Counteroffer</span>
            </div>

            <div className="flex flex-col items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gray-200 text-[#8F95A0] flex items-center justify-center font-bold text-[14px]">
                3
              </div>
              <span className="text-[12px] text-[#8F95A0] font-semibold">Accept Offer</span>
            </div>

            <div className="flex flex-col items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gray-200 text-[#8F95A0] flex items-center justify-center font-bold text-[14px]">
                4
              </div>
              <span className="text-[12px] text-[#8F95A0] font-semibold">Complete</span>
            </div>
            
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Negotiation Flow & Actions */}
          <div className="lg:col-span-2 flex flex-col gap-6 w-full">
            
            {/* Conversation History Block */}
            <div className="flex flex-col gap-6">
              
              {/* You (Initial Offer) */}
              <div className="flex flex-col items-end gap-2 pr-4 lg:pr-12">
                <div className="flex items-center gap-3 bg-white border border-[#D3AB50]/30 shadow-sm rounded-xl rounded-tr-sm p-5 max-w-[80%] hover:shadow-md transition-shadow relative">
                  <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-[#D3AB50] flex items-center justify-center text-white text-[12px] font-bold border-2 border-[#FBF8F1] shadow-sm">
                    You
                  </div>
                  <div className="flex flex-col gap-1 items-end">
                    <span className="text-[11px] text-[#8F95A0] font-medium flex items-center gap-1 uppercase tracking-widest mb-1">
                      <Clock className="w-3 h-3" /> 2 days ago
                    </span>
                    <span className="text-[11px] text-[#8F95A0] font-semibold">INITIAL OFFER</span>
                    <span className="text-[28px] font-bold text-[#2C2E33]">$1,150</span>
                  </div>
                </div>
              </div>

              {/* Seller (Counteroffer) */}
              <div className="flex flex-col items-start gap-2 pl-4 lg:pl-0">
                <div className="flex flex-col gap-3 bg-white shadow-sm border border-gray-100 rounded-xl rounded-tl-sm p-6 w-full relative">
                  <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-[#4A4D53] text-[12px] font-bold border-2 border-[#FBF8F1] shadow-sm">
                    S
                  </div>
                  <div className="ml-2 flex flex-col gap-1 z-10">
                    <div className="flex items-center justify-between mb-2">
                       <span className="text-[14px] text-[#2C2E33] font-bold flex items-center gap-2">
                         Seller <span className="text-[11px] text-[#8F95A0] font-medium uppercase tracking-widest"><Clock className="w-3 h-3 inline-block -mt-[2px] mr-1" /> 1 hour ago</span>
                       </span>
                    </div>
                    <div className="flex flex-col gap-3 p-4 bg-[#F9FAFB] border border-gray-100/80 rounded-lg">
                      <span className="text-[11px] text-[#8F95A0] font-semibold">LAST COUNTEROFFER</span>
                      <span className="text-[28px] font-bold text-[#2C2E33]">$1,200</span>
                      <p className="text-[13px] text-[#4A4D53] leading-relaxed mt-2 border-t border-gray-200/60 pt-3">
                        Thank you for your interest. I can accept $1,200 for this exceptional vintage.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Action Box: Accept, Counter, Reject */}
            <div className="bg-white border-2 border-[#D3AB50] p-6 lg:p-8 rounded-2xl shadow-xl mt-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#D3AB50]/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
              
              <div className="flex flex-col gap-2 relative z-10 mb-6 border-b border-gray-100 pb-5">
                <h3 className="text-[18px] text-[#2C2E33] font-bold flex items-center gap-2">
                  <span className="text-[#D3AB50] text-xl leading-none">↗</span> Seller has made a counteroffer
                </h3>
                <p className="text-[#8F95A0] text-[13px]">
                  Current offer: $1,200 | Market price: $1,250
                </p>
              </div>

              <div className="relative z-10 flex flex-col gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-semibold text-[#8F95A0] uppercase tracking-widest ml-1">Your Counteroffer (Optional)</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      placeholder="e.g. 1180" 
                      className="w-full h-12 bg-[#F9FAFB] border border-gray-200 rounded-lg pl-10 pr-4 text-[14px] text-[#2C2E33] font-semibold focus:outline-none focus:border-[#D3AB50] focus:ring-1 focus:ring-[#D3AB50]"
                    />
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8F95A0] font-bold">$</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 mt-2">
                  <button className="flex-1 flex items-center justify-center gap-2 bg-[#D3AB50] hover:bg-[#c29c48] text-[#2C2E33] font-bold py-3.5 px-4 rounded-lg transition-colors shadow-sm text-[13px]">
                    <Check className="w-4 h-4" strokeWidth={3} /> Accept $1,200
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 bg-white hover:bg-gray-50 border-[1.5px] border-[#D3AB50] text-[#D3AB50] font-bold py-3.5 px-4 rounded-lg transition-colors text-[13px]">
                    Submit Counter
                  </button>
                  <button className="sm:w-auto flex items-center justify-center bg-white hover:bg-gray-50 border border-gray-200 text-[#4A4D53] font-bold py-3.5 px-6 rounded-lg transition-colors text-[13px]">
                    <span className="text-xl leading-none mr-2 font-light">×</span> Reject
                  </button>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Summary & Tips */}
          <div className="lg:col-span-1 flex flex-col gap-6 mt-4 lg:mt-0">
            
            {/* Offer Summary Box */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 flex flex-col gap-5">
              <h3 className="text-[16px] text-[#2C2E33] font-semibold mb-2 border-b border-gray-100 pb-4">Offer Summary</h3>
              
              <div className="flex justify-between items-center text-[13px]">
                <span className="text-[#8F95A0] font-medium">Your Initial Offer</span>
                <span className="text-[#2C2E33] font-bold">$1,150</span>
              </div>
              
              <div className="flex justify-between items-center text-[13px]">
                <span className="text-[#D3AB50] font-bold">Current Offer</span>
                <span className="text-[#D3AB50] font-bold text-[18px]">$1,200</span>
              </div>
              
              <div className="flex justify-between items-center text-[13px] border-b border-gray-100 pb-5">
                <span className="text-[#8F95A0] font-medium">Market Price</span>
                <span className="text-[#2C2E33] font-bold line-through ml-2 text-gray-400">$1,250</span>
              </div>

              <div className="bg-green-50/50 border border-green-100 p-4 rounded-xl flex items-center justify-between mt-2">
                <div className="flex flex-col gap-0.5">
                  <span className="text-[#2C2E33] text-[12px] font-semibold flex items-center gap-1.5"><Info className="w-3.5 h-3.5 text-green-600" /> Potential Savings</span>
                  <span className="text-[#8F95A0] text-[11px]">vs. market price</span>
                </div>
                <span className="text-green-600 font-bold text-[20px]">$50</span>
              </div>
            </div>

            {/* Negotiation Tips Box */}
            <div className="bg-[#2C2E33] rounded-2xl shadow-sm px-6 py-8 md:p-8 flex flex-col gap-4">
              <h3 className="text-[16px] text-white font-semibold mb-2">Negotiation Tips</h3>
              <ul className="flex flex-col gap-3">
                <li className="flex items-start gap-2.5 text-[12.5px] text-[#8F95A0] leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D3AB50] shrink-0 mt-[7px]" /> Be respectful and professional in your offers.
                </li>
                <li className="flex items-start gap-2.5 text-[12.5px] text-[#8F95A0] leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D3AB50] shrink-0 mt-[7px]" /> Consider market prices and vintage ratings.
                </li>
                <li className="flex items-start gap-2.5 text-[12.5px] text-[#8F95A0] leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D3AB50] shrink-0 mt-[7px]" /> Respond promptly to maintain seller interest.
                </li>
                <li className="flex items-start gap-2.5 text-[12.5px] text-[#8F95A0] leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D3AB50] shrink-0 mt-[7px]" /> Rejections will be made quickly since pages burn fast.
                </li>
              </ul>
            </div>

          </div>

        </div>

      </div>
    </main>
  );
}
