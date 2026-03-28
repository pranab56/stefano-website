'use client';

import { Plus, Edit2, Trash2 } from 'lucide-react';

const addresses = [
  {
    id: 1,
    title: 'Home',
    default: true,
    name: 'Alexander Chen',
    address: '742 Park Avenue, Apt 12B',
    city: 'New York, NY 10021'
  },
  {
    id: 2,
    title: 'Office',
    default: false,
    name: 'Alexander Chen',
    address: '1285 Avenue of the Americas',
    city: 'New York, NY 10019'
  }
];

export default function AddressesPage() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-[20px] text-[#2C2E33] font-normal">Saved Addresses</h2>
        <button className="flex items-center gap-2 bg-[#D3AB50] hover:bg-[#c29c48] text-[#2C2E33] px-5 py-2.5 rounded-lg text-[13px] font-bold shadow-sm transition-colors">
          <Plus className="w-4 h-4" /> Add Address
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {addresses.map((address) => (
          <div key={address.id} className="p-6 rounded-xl border border-gray-100 flex flex-col gap-5 hover:shadow-md transition-shadow relative">
            <div className="flex items-start justify-between">
              <div className="flex flex-col gap-1">
                 <h3 className="text-[14px] font-bold text-[#D3AB50]">{address.title}</h3>
                 <span className="text-[15px] font-bold text-[#2C2E33]">{address.name}</span>
              </div>
              {address.default && (
                <span className="bg-[#D3AB50] text-[#2C2E33] text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">Default</span>
              )}
            </div>
            
            <div className="flex flex-col text-[14px] text-[#8F95A0] leading-relaxed">
               <span>{address.address}</span>
               <span>{address.city}</span>
            </div>

            <div className="flex gap-4 border-t border-gray-100 pt-5">
              <button className="flex-1 flex items-center justify-center gap-2 bg-gray-50 border border-gray-100 text-[#2C2E33] font-bold py-2.5 rounded-lg transition-all hover:bg-gray-100 text-[13px]">
                <Edit2 className="w-4 h-4 text-[#8F95A0]" /> Edit
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 bg-gray-50 border border-gray-100 text-[#2C2E33] font-bold py-2.5 rounded-lg transition-all hover:bg-red-50 hover:text-red-500 hover:border-red-100 text-[13px]">
                <Trash2 className="w-4 h-4 text-[#8F95A0]" /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
