'use client';

import { TrendingUp, Shield } from 'lucide-react';

const WineGlassIcon = ({ className = "" }: { className?: string }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M8 22h8" />
    <path d="M12 15v7" />
    <path d="M12 15a7.5 7.5 0 0 0 7.5-7.5C19.5 4.5 16 2 12 2S4.5 4.5 4.5 7.5 12 15 12 15z" />
  </svg>
);

const steps = [
  {
    icon: <WineGlassIcon className="text-[#D3AB50] w-6 h-6" />,
    title: 'Browse Premium Selection',
    description: 'Discover rare and exclusive bottles from verified sellers worldwide.',
  },
  {
    icon: <TrendingUp className="text-[#D3AB50] w-6 h-6" strokeWidth={1.5} />,
    title: 'Make Your Offer',
    description: 'Submit competitive offers and negotiate directly with sellers.',
  },
  {
    icon: <Shield className="text-[#D3AB50] w-6 h-6" strokeWidth={1.5} />,
    title: 'Secure Transaction',
    description: 'Complete your purchase with protected payment and verified delivery.',
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-[#FBF8F1] py-24 px-6 lg:px-12 border-t border-gray-200/50">
      <div className="max-w-[1400px] mx-auto flex flex-col items-center">
        <div className="text-center flex flex-col gap-4 mb-20">
          <h2 className="text-3xl md:text-4xl text-[#2C2E33] font-normal tracking-tight">How It Works</h2>
          <p className="text-[#8F95A0] text-sm md:text-base">Three simple steps to acquire the finest spirits</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative w-full lg:px-8">
          {/* Connecting Line hidden on mobile */}
          <div className="hidden md:block absolute top-[60px] left-[15%] right-[15%] h-px bg-gray-200 z-0" />

          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center text-center relative z-10 bg-white shadow-sm hover:shadow-md transition-shadow duration-300 rounded-xl p-8 border border-gray-50/50">
              <div className="w-16 h-16 rounded-full bg-[#FAF4E5] flex items-center justify-center mb-6 shadow-sm ring-4 ring-white">
                {step.icon}
              </div>
              <h3 className="text-[17px] text-[#2C2E33] font-semibold mb-4">{step.title}</h3>
              <p className="text-[#8F95A0] text-[13px] leading-relaxed max-w-xs">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
