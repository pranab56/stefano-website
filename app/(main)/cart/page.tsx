'use client';

import { Minus, Plus, Trash2, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

const initialItems = [
  {
    id: 1,
    name: 'Château Margaux',
    details: '2015 · Bordeaux, France',
    price: 1250,
    qty: 1,
    img: 'https://images.unsplash.com/photo-1585553616435-2dc0a54e271d?q=80&w=200'
  },
  {
    id: 2,
    name: 'Dom Pérignon',
    details: '2012 · Champagne, France',
    price: 450,
    qty: 2,
    img: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?q=80&w=200'
  },
  {
    id: 3,
    name: 'Barolo Riserva',
    details: '2016 · Piedmont, Italy',
    price: 280,
    qty: 1,
    img: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=200'
  }
];

export default function CartPage() {
  const [items, setItems] = useState(initialItems);

  const subtotal = items.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const shipping = 25.00;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const updateQty = (id: number, delta: number) => {
    setItems(items.map(item => {
      if (item.id === id) {
         const newQty = item.qty + delta;
         return { ...item, qty: newQty > 0 ? newQty : 1 };
      }
      return item;
    }));
  };

  const removeItem = (id: number) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <main className="min-h-screen bg-[#FBF8F1] pt-20 sm:pt-28 pb-12 sm:pb-24 font-sans text-left">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <h1 className="text-2xl sm:text-[32px] text-[#2C2E33] font-normal mb-1">Shopping Cart</h1>
            <p className="text-[#8F95A0] text-sm sm:text-[15px]">{items.length} items in your cart</p>
          </div>
          {items.length > 0 && (
            <Link href="/catalog" className="text-[#D3AB50] text-sm font-bold hover:underline hidden sm:block">
              Continue Shopping
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-start">
          
          {/* Cart Items List */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {items.map((item) => (
              <div key={item.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6 hover:shadow-md transition-shadow">
                
                <div className="flex flex-row items-center sm:items-center gap-4 sm:gap-6 flex-1">
                  <div className="w-16 h-16 sm:w-[84px] sm:h-[84px] bg-gray-50 rounded-lg overflow-hidden shrink-0 border border-gray-100 relative">
                    <Image src={item.img} alt={item.name} fill className="object-cover" />
                  </div>
                  <div className="flex flex-col gap-0.5 sm:gap-1 flex-1">
                    <h3 className="text-[14px] sm:text-[15px] text-[#2C2E33] font-bold leading-tight">{item.name}</h3>
                    <p className="text-[#8F95A0] text-[11px] sm:text-[12px]">{item.details}</p>
                    
                    {/* Mobile Quantity Control (Visible only on very small screens) */}
                    <div className="sm:hidden flex items-center gap-3 mt-2">
                      <button onClick={() => updateQty(item.id, -1)} className="w-[26px] h-[26px] rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:border-gray-400">
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-[13px] font-bold text-[#2C2E33] min-w-[10px] text-center">{item.qty}</span>
                      <button onClick={() => updateQty(item.id, 1)} className="w-[26px] h-[26px] rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:border-gray-400">
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="hidden sm:flex items-center gap-4 shrink-0 px-4">
                  <button onClick={() => updateQty(item.id, -1)} className="w-[30px] h-[30px] rounded-full border border-gray-200 flex items-center justify-center text-[#8F95A0] hover:text-[#2C2E33] hover:border-gray-300 transition-colors">
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[14px] font-bold text-[#2C2E33] min-w-[16px] text-center">{item.qty}</span>
                  <button onClick={() => updateQty(item.id, 1)} className="w-[30px] h-[30px] rounded-full border border-gray-200 flex items-center justify-center text-[#8F95A0] hover:text-[#2C2E33] hover:border-gray-300 transition-colors">
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center w-full sm:w-auto shrink-0 gap-1 sm:pl-4 border-t sm:border-t-0 border-gray-50 pt-3 sm:pt-0">
                  <div className="flex flex-col items-start sm:items-end">
                    <span className="text-[16px] sm:text-[17px] text-[#2C2E33] font-bold">${(item.price * item.qty).toLocaleString()}</span>
                    {item.qty > 1 && <span className="text-[#8F95A0] text-[10px] mt-0.5">${item.price} each</span>}
                  </div>
                  <button onClick={() => removeItem(item.id)} className="text-[#8F95A0] hover:text-red-500 transition-colors p-2 -mr-2 sm:-mr-0">
                    <Trash2 className="w-[18px] h-[18px]" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            ))}

            {items.length === 0 && (
              <div className="bg-white rounded-xl p-8 sm:p-12 text-center shadow-sm border border-gray-100 flex flex-col items-center">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                  <Trash2 className="w-8 h-8 text-gray-300" />
                </div>
                <h3 className="text-lg text-[#2C2E33] font-bold mb-2">Your cart is empty</h3>
                <Link href="/catalog" className="text-[#D3AB50] text-sm font-bold hover:underline">Continue Shopping</Link>
              </div>
            )}
          </div>

          {/* Right Column: Order Summary */}
          {items.length > 0 && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 lg:sticky lg:top-32">
              <h3 className="text-[17px] sm:text-[18px] text-[#2C2E33] font-normal mb-6 border-b border-gray-100/80 pb-6">Order Summary</h3>
              
              <div className="flex flex-col gap-4 mb-6 text-[13px]">
                <div className="flex justify-between items-center text-[#8F95A0]">
                  <span>Subtotal</span>
                  <span className="text-[#2C2E33] font-bold">${subtotal.toLocaleString(undefined, {minimumFractionDigits: 0, maximumFractionDigits: 0})}</span>
                </div>
                <div className="flex justify-between items-center text-[#8F95A0]">
                  <span>Shipping</span>
                  <span className="text-[#2C2E33] font-bold">${shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-[#8F95A0]">
                  <span>Tax (8%)</span>
                  <span className="text-[#2C2E33] font-bold">${tax.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                </div>
              </div>

              <div className="flex justify-between items-center border-t border-gray-100/80 pt-5 mb-8">
                <span className="text-[#4A4D53] font-semibold text-[14px] sm:text-[15px]">Total</span>
                <span className="text-[#2C2E33] font-bold text-[20px] sm:text-[22px]">${total.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
              </div>

              <div className="flex flex-col gap-4">
                <Link href="/checkout" className="flex items-center justify-center gap-2 bg-[#D3AB50] hover:bg-[#c29c48] text-[#2C2E33] font-bold py-3.5 px-6 rounded-lg transition-colors shadow-sm text-[13px] w-full transform active:scale-[0.98]">
                  Proceed to Checkout <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
                <Link href="/marketplace" className="text-center text-[#8F95A0] hover:text-[#2C2E33] text-[12px] sm:text-[13px] font-medium transition-colors">
                  Continue Shopping
                </Link>
              </div>
            </div>
          )}

        </div>
      </div>
    </main>
  );
}
