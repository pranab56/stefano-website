'use client';

import { CreditCard, Edit2, Plus, Trash2 } from 'lucide-react';

const methods = [
  {
    id: 1,
    type: 'Visa',
    last4: '4242',
    expiry: '12/2027',
    default: true
  },
  {
    id: 2,
    type: 'Mastercard',
    last4: '8888',
    expiry: '08/2026',
    default: false
  }
];

export default function PaymentMethodsPage() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-[20px] text-[#2C2E33] font-normal">Payment Methods</h2>
        <button className="flex items-center gap-2 bg-[#D3AB50] cursor-pointer hover:bg-[#c29c48] text-[#2C2E33] px-5 py-2.5 rounded-lg text-[13px] font-bold shadow-sm transition-colors">
          <Plus className="w-4 h-4" /> Add Payment Method
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {methods.map((method) => (
          <div key={method.id} className="p-6 rounded-xl border border-gray-100 flex flex-col gap-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center shrink-0">
                  <CreditCard className="w-6 h-6 text-[#D3AB50]" />
                </div>
                <div className="flex flex-col gap-0.5">
                  <h3 className="text-[15px] font-bold text-[#2C2E33]">{method.type}</h3>
                  <p className="text-[#8F95A0] text-[13px]">•••• {method.last4}</p>
                </div>
              </div>
              {method.default && (
                <span className="bg-[#D3AB50] text-[#2C2E33] text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">Default</span>
              )}
            </div>

            <div className="text-[13px] text-[#8F95A0]">
              Expires {method.expiry}
            </div>

            <div className="flex gap-4 border-t border-gray-100 pt-5 mt-auto">
              <button className="flex-1 flex items-center justify-center gap-2 bg-gray-50 border border-gray-100 text-[#2C2E33] font-bold py-2.5 rounded-lg cursor-pointer transition-all hover:bg-gray-100 text-[13px]">
                <Edit2 className="w-4 h-4 text-[#8F95A0]" /> Edit
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 bg-gray-50 border border-gray-100 text-[#2C2E33] font-bold cursor-pointer py-2.5 rounded-lg transition-all hover:bg-red-50 hover:text-red-500 hover:border-red-100 text-[13px]">
                <Trash2 className="w-4 h-4 text-[#8F95A0]" /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
