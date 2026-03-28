'use client';

import { ArrowRight, Check, Crown, Gift, Phone, Clock, Star, Truck, Award } from 'lucide-react';

const plans = [
  {
    name: 'Silver',
    price: 'Free',
    description: 'Start your premium journey',
    features: [
      'Access to exclusive catalog',
      'Priority customer support',
      'Members-only pricing on select items',
      'Quarterly newsletter with tasting notes'
    ],
    buttonText: 'Upgrade Now',
    buttonClass: 'bg-[#2C2E33] hover:bg-[#1E2024] text-white',
    cardClass: 'border-white/0 shadow-sm hover:shadow-md bg-white',
  },
  {
    name: 'Gold',
    price: '$199/year',
    description: 'Enhanced collector benefits',
    features: [
      'All Silver benefits',
      'Early access to new releases (48h)',
      'Free shipping on orders over $500',
      '10% discount on all purchases',
      'Invitation to virtual tastings',
      'Dedicated account manager',
      'Access to limited edition releases'
    ],
    buttonText: 'Current Plan',
    buttonClass: 'bg-gray-200 text-gray-500 cursor-default pointer-events-none',
    cardClass: 'border-[1.5px] border-[#D3AB50] shadow-xl relative bg-white scale-105 z-10',
    popular: true,
    current: true,
  },
  {
    name: 'Platinum',
    price: '$499/year',
    description: 'Ultimate luxury experience',
    features: [
      'All Gold benefits',
      '72-hour early access to new releases',
      'Free shipping on all orders',
      '15% discount on all purchases',
      'Complimentary concierge service',
      'Private tasting events & masterclasses',
      'Exclusive access to auction-grade bottles',
      'Personalized collection curation',
      'Priority allocation on rare releases'
    ],
    buttonText: 'Upgrade Now',
    buttonClass: 'bg-[#2C2E33] hover:bg-[#1E2024] text-white',
    cardClass: 'border-[#2C2E33]/10 shadow-md hover:shadow-xl bg-white relative',
    premium: true,
  }
];

const benefits = [
  {
    icon: <Star className="w-5 h-5 text-[#D3AB50]" />,
    title: 'Early Access',
    desc: 'Be the first to discover new arrivals and limited releases before public launch.'
  },
  {
    icon: <Gift className="w-5 h-5 text-[#D3AB50]" />,
    title: 'Exclusive Pricing',
    desc: 'Enjoy members-only discounts and special pricing on premium selections.'
  },
  {
    icon: <Truck className="w-5 h-5 text-[#D3AB50]" />,
    title: 'Premium Shipping',
    desc: 'Complimentary expedited shipping with white-glove delivery service.'
  },
  {
    icon: <Phone className="w-5 h-5 text-[#D3AB50]" />,
    title: 'Concierge Service',
    desc: 'Personal sommelier assistance for collection building and recommendations.'
  },
  {
    icon: <Clock className="w-5 h-5 text-[#D3AB50]" />,
    title: 'Private Events',
    desc: 'Exclusive invitations to tastings, masterclasses, and vineyard tours.'
  },
  {
    icon: <Award className="w-5 h-5 text-[#D3AB50]" />,
    title: 'Rare Allocations',
    desc: 'Priority access to auction-grade bottles and investment-worthy vintages.'
  }
];

const releases = [
  {
    name: 'Château Lafite Rothschild 2019',
    date: 'March 15, 2026',
    allocation: '45 bottles',
    price: '$1,285'
  },
  {
    name: 'Yamazaki 25 Year Single Malt',
    date: 'March 22, 2026',
    allocation: '24 bottles',
    price: '$3,850'
  },
  {
    name: 'Dom Pérignon Plénitude P3 1988',
    date: 'April 5, 2026',
    allocation: '36 bottles',
    price: '$2,450'
  }
];

export default function ExclusivePage() {
  return (
    <main className="flex flex-col min-h-screen bg-[#FBF8F1] pt-20">
      
      {/* Hero Section */}
      <section className="bg-[#2C2E33] py-24 px-6 relative text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[#D3AB50] text-[#D3AB50] text-xs font-semibold uppercase tracking-widest mb-8">
          <Crown className="w-3.5 h-3.5" /> Members Only
        </div>
        <h1 className="text-4xl md:text-5xl text-white font-normal mb-6">Exclusive Access</h1>
        <p className="text-[#8F95A0] text-sm md:text-base max-w-2xl leading-relaxed mb-10">
          Join our prestigious community and unlock unparalleled access to the world&apos;s most sought-after spirits, limited releases, and white-glove services.
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <button className="flex items-center justify-center gap-2 bg-[#D3AB50] hover:bg-[#c29c48] transition-colors text-[#2C2E33] px-8 py-3.5 rounded-full text-[13px] font-bold tracking-wide w-full sm:w-auto">
            Become a Member <ArrowRight className="w-4 h-4 ml-0.5" />
          </button>
          <button className="flex items-center justify-center gap-2 bg-transparent border-[1.5px] border-[#D3AB50] text-[#D3AB50] hover:bg-[#D3AB50]/10 transition-colors px-8 py-3.5 rounded-full text-[13px] font-bold tracking-wide w-full sm:w-auto">
            Learn More
          </button>
        </div>
      </section>

      {/* Membership Tiers */}
      <section className="py-24 px-6 lg:px-12 max-w-[1200px] mx-auto w-full">
        <div className="text-center mb-16">
          <h2 className="text-3xl text-[#2C2E33] font-normal mb-3">Membership Tiers</h2>
          <p className="text-[#8F95A0] text-sm md:text-base">Choose the level that best suits your collecting journey</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start pt-4">
          {plans.map((plan, i) => (
            <div key={i} className={`rounded-xl p-8 flex flex-col h-full ${plan.cardClass}`}>
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#D3AB50] text-[#2C2E33] text-[10px] font-bold uppercase tracking-widest py-1 px-4 rounded-full shadow-sm">
                  Most Popular
                </div>
              )}
              {plan.current && (
                <div className="absolute top-4 right-4 bg-green-100 text-green-700 text-[9px] font-bold uppercase tracking-wider py-1 px-2.5 rounded-full">
                  Current Plan
                </div>
              )}
              {plan.premium && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#2C2E33] text-[#D3AB50] text-[10px] font-bold uppercase tracking-widest py-1 px-4 rounded-full shadow-sm flex items-center gap-1.5">
                  <Crown className="w-3 h-3" /> Premium
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-xl text-[#2C2E33] font-semibold mb-2">{plan.name}</h3>
                <div className="text-2xl text-[#D3AB50] font-normal mb-2">{plan.price}</div>
                <p className="text-[#8F95A0] text-[13px]">{plan.description}</p>
              </div>

              <div className="flex-1">
                <ul className="flex flex-col gap-3.5 mb-8">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-[#D3AB50] shrink-0 mt-0.5" strokeWidth={3} />
                      <span className="text-[13px] text-[#4A4D53] font-medium leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button className={`w-full py-3 rounded-lg text-[13px] font-bold tracking-wide transition-colors mt-auto ${plan.buttonClass}`}>
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Member Benefits */}
      <section className="py-16 px-6 lg:px-12 max-w-[1200px] mx-auto w-full">
        <div className="text-center mb-16">
          <h2 className="text-3xl text-[#2C2E33] font-normal mb-3">Member Benefits</h2>
          <p className="text-[#8F95A0] text-sm md:text-base">Elevate your collecting experience with exclusive perks</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, i) => (
            <div key={i} className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full border border-[#D3AB50]/30 flex items-center justify-center mb-5 bg-[#D3AB50]/5">
                {benefit.icon}
              </div>
              <h3 className="text-base font-semibold text-[#2C2E33] mb-2">{benefit.title}</h3>
              <p className="text-[13px] text-[#8F95A0] leading-relaxed">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Upcoming Releases */}
      <section className="py-20 px-6 lg:px-12 max-w-[1200px] mx-auto w-full">
        <div className="bg-[#2C2E33] rounded-2xl p-8 md:p-12 shadow-2xl">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl text-white font-normal mb-3">Upcoming Exclusive Releases</h2>
            <p className="text-[#8F95A0] text-sm md:text-base">Premium members get priority allocation on these rare bottles</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {releases.map((release, i) => (
              <div key={i} className="bg-white rounded-xl p-6">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-[15px] font-bold text-[#2C2E33] leading-snug pr-4">{release.name}</h3>
                  <Star className="w-4 h-4 text-[#D3AB50] shrink-0" fill="currentColor" />
                </div>
                
                <div className="flex flex-col gap-3 mb-6">
                  <div className="flex justify-between items-center text-[12px]">
                    <span className="text-[#8F95A0]">Release Date</span>
                    <span className="font-semibold text-[#2C2E33]">{release.date}</span>
                  </div>
                  <div className="flex justify-between items-center text-[12px]">
                    <span className="text-[#8F95A0]">Allocation</span>
                    <span className="font-semibold text-[#2C2E33]">{release.allocation}</span>
                  </div>
                  <div className="flex justify-between items-center text-[12px]">
                    <span className="text-[#8F95A0]">Member Price</span>
                    <span className="font-bold text-[#D3AB50] text-[14px]">{release.price}</span>
                  </div>
                </div>

                <button className="w-full bg-[#D3AB50] hover:bg-[#c29c48] transition-colors text-[#2C2E33] py-2.5 rounded-lg text-[13px] font-bold tracking-wide">
                  Request Allocation
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ready to Join / CTA */}
      <section className="py-20 px-6 max-w-[800px] mx-auto w-full text-center">
        <div className="bg-white rounded-2xl p-12 md:p-16 shadow-lg border border-gray-100 flex flex-col items-center">
          <Crown className="w-10 h-10 text-[#D3AB50] mb-6" strokeWidth={1.5} />
          <h2 className="text-3xl text-[#2C2E33] font-normal mb-4">Ready to Join?</h2>
          <p className="text-[#8F95A0] text-sm leading-relaxed max-w-sm mx-auto mb-8">
            Contact our membership team to discuss which tier is right for you and start enjoying exclusive benefits today.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <button className="flex items-center justify-center gap-2 bg-[#D3AB50] hover:bg-[#c29c48] transition-colors text-[#2C2E33] px-8 py-3.5 rounded-full text-[13px] font-bold tracking-wide w-full sm:w-auto">
              Apply for Membership <ArrowRight className="w-4 h-4 ml-0.5" />
            </button>
            <button className="flex items-center justify-center bg-transparent border border-gray-200 hover:border-gray-300 text-[#2C2E33] px-8 py-3.5 rounded-full text-[13px] font-bold tracking-wide w-full sm:w-auto transition-colors">
              Contact Us
            </button>
          </div>
        </div>
      </section>

    </main>
  );
}