'use client';

import { useState } from 'react';

export default function AccountSettingsPage() {
  const [formData, setFormData] = useState({
    fullName: 'Alexander Chen',
    email: 'alexander.chen@email.com',
    phone: '+1 (555) 123-4567'
  });

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-10">
      <h2 className="text-[20px] text-[#2C2E33] font-normal mb-10 tracking-tight">Account Settings</h2>
      
      <form className="flex flex-col gap-6 max-w-[600px]">
        {/* Full Name */}
        <div className="flex flex-col gap-2">
          <label className="text-[12px] font-medium text-[#8F95A0] ml-1">Full Name</label>
          <input 
            type="text" 
            value={formData.fullName}
            onChange={(e) => setFormData({...formData, fullName: e.target.value})}
            className="w-full h-12 bg-gray-50 border border-gray-100 rounded-xl px-5 text-[14px] text-[#2C2E33] focus:outline-none focus:border-[#D3AB50] focus:ring-1 focus:ring-[#D3AB50] transition-all"
          />
        </div>

        {/* Email Address */}
        <div className="flex flex-col gap-2">
          <label className="text-[12px] font-medium text-[#8F95A0] ml-1">Email Address</label>
          <input 
            type="email" 
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            className="w-full h-12 bg-gray-50 border border-gray-100 rounded-xl px-5 text-[14px] text-[#2C2E33] focus:outline-none focus:border-[#D3AB50] focus:ring-1 focus:ring-[#D3AB50] transition-all"
          />
        </div>

        {/* Phone Number */}
        <div className="flex flex-col gap-2">
          <label className="text-[12px] font-medium text-[#8F95A0] ml-1">Phone Number</label>
          <input 
            type="tel" 
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
            className="w-full h-12 bg-gray-50 border border-gray-100 rounded-xl px-5 text-[14px] text-[#2C2E33] focus:outline-none focus:border-[#D3AB50] focus:ring-1 focus:ring-[#D3AB50] transition-all"
          />
        </div>

        {/* Save Button */}
        <div className="mt-4">
           <button 
             type="button"
             className="bg-[#D3AB50] hover:bg-[#c29c48] text-[#2C2E33] cursor-pointer font-bold py-3 px-10 rounded-xl transition-all shadow-sm text-[13px] active:scale-[0.98]"
           >
             Save Changes
           </button>
        </div>
      </form>

    </div>
  );
}
