'use client';

import { 
  User, 
  ShoppingBag, 
  MapPin, 
  CreditCard, 
  Heart, 
  Settings, 
  LogOut,
  ShieldAlert
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const sidebarLinks = [
  { name: 'Overview', href: '/account/overview', icon: User },
  { name: 'Order History', href: '/account/orders', icon: ShoppingBag },
  { name: 'Addresses', href: '/account/addresses', icon: MapPin },
  { name: 'Payment Methods', href: '/account/payments', icon: CreditCard },
  { name: 'Wishlist', href: '/account/wishlist', icon: Heart },
  { name: 'Settings', href: '/account/settings', icon: Settings },
];

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <main className="min-h-screen bg-[#FBF8F1] pt-20 sm:pt-24 pb-12 sm:pb-20 font-sans">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-8 sm:mb-10 text-center sm:text-left">
          <h1 className="text-2xl sm:text-[32px] text-[#2C2E33] font-normal mb-1">My Account</h1>
          <p className="text-[#8F95A0] text-sm sm:text-[15px]">Manage your profile and preferences</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 sm:gap-8 items-start">
          {/* Account Sidebar */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden lg:sticky lg:top-28">
            {/* Profile Brief */}
            <div className="p-6 sm:p-8 border-b border-gray-100 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-[#D3AB50]/20 flex items-center justify-center text-[#D3AB50] text-[20px] font-bold mb-4">
                AC
              </div>
              <h3 className="text-[17px] font-bold text-[#2C2E33] mb-0.5">Alexander Chen</h3>
              <p className="text-[#8F95A0] text-[13px] mb-4">alexander.chen@email.com</p>
              <div className="bg-[#FDF9F0] border border-[#F4E3BE] rounded-full px-4 py-1 flex items-center gap-1.5">
                <div className="w-3.5 h-3.5 rounded-sm border border-[#D3AB50]/50 flex items-center justify-center">
                  <ShieldAlert className="w-2 h-2 text-[#D3AB50]" />
                </div>
                <span className="text-[10px] uppercase font-bold text-[#D3AB50] tracking-wider">VIP Member</span>
              </div>
            </div>

            {/* Nav Links */}
            <div className="flex flex-col">
              <div className="overflow-x-auto lg:overflow-visible no-scrollbar">
                <div className="flex lg:flex-col min-w-max lg:min-w-0">
                  {sidebarLinks.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                      <Link 
                        key={link.name} 
                        href={link.href}
                        className={`flex items-center gap-3 sm:gap-4 px-6 sm:px-8 py-3 sm:py-3.5 text-[13px] sm:text-[14px] font-medium transition-all relative whitespace-nowrap lg:whitespace-normal ${
                          isActive 
                            ? 'text-[#2C2E33] bg-[#D3AB50]/10 border-b-2 lg:border-b-0 lg:border-l-4 border-[#D3AB50]' 
                            : 'text-[#8F95A0] hover:text-[#2C2E33] hover:bg-gray-50 border-b-2 lg:border-b-0 lg:border-l-4 border-transparent'
                        }`}
                      >
                        <link.icon className={`w-4 h-4 sm:w-5 sm:h-5 ${isActive ? 'text-[#D3AB50]' : 'text-[#8F95A0]'}`} strokeWidth={isActive ? 2 : 1.5} />
                        {link.name}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Logout */}
            <div className="border-t border-gray-100 hidden lg:block">
               <button className="w-full flex items-center gap-4 px-8 py-3.5 text-[14px] font-medium text-red-500 hover:bg-red-50 transition-colors">
                 <LogOut className="w-5 h-5" strokeWidth={1.5} />
                 Logout
               </button>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3">
            {children}
          </div>
        </div>

      </div>
    </main>
  );
}
