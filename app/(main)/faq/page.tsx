"use client";

import { cn } from "@/lib/utils";
import {
  CheckCircle2,
  ChevronDown,
  CreditCard,
  Crown,
  HelpCircle,
  Lock,
  RotateCcw,
  Search,
  Truck,
  XCircle
} from "lucide-react";
import { useMemo, useState } from "react";

const categories = [
  { id: "ordering", title: "Ordering & Payments", questions: 4, icon: CreditCard },
  { id: "shipping", title: "Shipping & Delivery", questions: 4, icon: Truck },
  { id: "auth", title: "Authentication & Quality", questions: 4, icon: CheckCircle2 },
  { id: "returns", title: "Returns & Refunds", questions: 3, icon: RotateCcw },
  { id: "vip", title: "VIP Membership", questions: 4, icon: Crown },
  { id: "account", title: "Account & Privacy", questions: 4, icon: Lock },
];

const faqsData = {
  ordering: [
    { q: "How do I place an order?", a: "You can place an order by browsing our catalog, adding items to your cart, and proceeding to checkout. You'll need to create an account for age verification." },
    { q: "What payment methods do you accept?", a: "We accept all major credit cards, bank transfers, and premium digital payment methods including Apple Pay and luxury financing options." },
    { q: "Can I negotiate the price?", a: "For items listed in our Marketplace, you can use the 'Make an Offer' feature. Exclusive Catalog items are fixed price." },
    { q: "Is my payment information secure?", a: "Yes, we use industry-standard SSL encryption and reputable payment processors like Stripe to handle all transactions safely." },
  ],
  shipping: [
    { q: "What are the shipping costs?", a: "Shipping costs vary based on destination and order value. Standard shipping starts at €25. VIP Gold and Platinum members receive discounted or free shipping on qualifying orders." },
    { q: "How long does delivery take?", a: "Standard luxury beverage delivery takes 3-5 business days. Express overnight options are available for selected European cities." },
    { q: "Do you ship internationally?", a: "Yes, we ship to over 50 countries worldwide with specialized climate-controlled logistics to ensure optimal storage temperature." },
    { q: "How do I track my order?", a: "Once your order is white-glove shipped, you'll receive a tracking number via email and in your private dashboard for live updates." },
  ],
  auth: [
    { q: "How do you verify authenticity?", a: "Every bottle goes through a rigorous multi-point inspection by our certified sommeliers and counterfeit experts before being listed." },
    { q: "What if I receive a counterfeit product?", a: "In the rare case of a dispute, we offer a 100% authenticity guarantee and full refund including all shipping and inspection costs." },
    { q: "Are all sellers verified?", a: "Yes, all marketplace sellers undergo a strict criminal background and provenance history verification process." },
    { q: "Can I see provenance documentation?", a: "Detailed provenance reports and HD photos of cellar conditions are available upon request for high-value items." },
  ],
  returns: [
    { q: "What is your return policy?", a: "Due to the sensitive nature of vintage luxury beverages, returns are only accepted for damaged or incorrect items reported within 48 hours." },
    { q: "What if my bottle arrives damaged?", a: "Please document the damage with high-resolution photos and contact our VIP support immediately. We will arrange a secure pick-up." },
    { q: "How long do refunds take?", a: "Refunds are processed within 5-7 business days after the claim is approved by our quality control team." },
  ],
  vip: [
    { q: "What are the benefits of VIP membership?", a: "VIP members get early access to exclusive drops, lower marketplace fees, and a dedicated concierge sommelier." },
    { q: "How much does membership cost?", a: "We offer several tiers starting from €49/month. Bespoke cellar management levels are available for private collectors." },
    { q: "Can I cancel my membership?", a: "Yes, memberships are flexible and can be managed or cancelled anytime through your account settings panel." },
    { q: "How do I upgrade my membership?", a: "Upgrades are available instantly in the 'Membership' section of your profile to unlock premium features." },
  ],
  account: [
    { q: "How do I create an account?", a: "Click the 'Sign Up' button and follow the secure steps for age verification and identity profile setup." },
    { q: "Is my personal information safe?", a: "We use military-grade encryption and strict privacy protocols. Your collector data is never shared with third parties." },
    { q: "How do I reset my password?", a: "Use the 'Forgot Password' link on the login page to receive a secure, one-time reset link via your registered email address." },
    { q: "Can I delete my account?", a: "Yes, you can request account deletion and data scrubbing through our support team or privacy settings dashboard." },
  ],
};

export default function FAQPage() {
  const [activeQuestion, setActiveQuestion] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const toggleQuestion = (q: string) => {
    setActiveQuestion(activeQuestion === q ? null : q);
  };

  // Search Logic
  const filteredResults = useMemo(() => {
    if (!searchQuery.trim()) return null;

    const query = searchQuery.toLowerCase();
    const results: { q: string; a: string; cat: string }[] = [];

    Object.entries(faqsData).forEach(([catKey, questions]) => {
      questions.forEach(item => {
        if (item.q.toLowerCase().includes(query) || item.a.toLowerCase().includes(query)) {
          results.push({ ...item, cat: categories.find(c => c.id === catKey)?.title || "" });
        }
      });
    });

    return results;
  }, [searchQuery]);

  const clearSearch = () => setSearchQuery("");

  return (
    <div className="min-h-screen bg-[#FDFBF7] pb-24">
      {/* Header Section */}
      <header className="bg-[#1E1F26] pt-30 pb-20 px-6 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-[#D3AB50]/10 border border-[#D3AB50]/20 rounded-full flex items-center justify-center">
              <HelpCircle className="w-8 h-8 text-[#D3AB50]" />
            </div>
          </div>
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white font-sans tracking-tight">
              Frequently Asked Questions
            </h1>
            <p className="text-zinc-400 text-base md:text-lg font-medium leading-relaxed max-w-2xl mx-auto">
              Find answers to common questions about ordering, shipping, authentication, and more
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400 group-focus-within:text-[#D3AB50] transition-colors" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for answers..."
              className="w-full h-14 pl-16 pr-12 bg-white rounded-xl shadow-xl text-zinc-700 font-medium placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#D3AB50]/20 transition-all border-none"
            />
            {searchQuery && (
              <button
                onClick={clearSearch}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 hover:bg-zinc-50 rounded-full transition-colors"
              >
                <XCircle className="w-5 h-5 text-zinc-300" />
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 mt-10 space-y-16">

        {!searchQuery ? (
          <>
            {/* Category Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    const el = document.getElementById(cat.id);
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-white rounded-xl p-8 border border-zinc-100 shadow-sm text-left hover:shadow-md transition-all group cursor-pointer"
                >
                  <div className="w-12 h-12 bg-[#FCFBF8] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <cat.icon className="w-6 h-6 text-[#D3AB50]" />
                  </div>
                  <h3 className="text-lg font-bold text-zinc-900 mb-1">{cat.title}</h3>
                  <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">{cat.questions} questions</p>
                </button>
              ))}
            </div>

            {/* Default FAQ List (Categorized) */}
            <div className="space-y-16 pt-10">
              {(Object.entries(faqsData) as [keyof typeof faqsData, { q: string; a: string }[]][]).map(([key, questions]) => {
                const category = categories.find(c => c.id === key);
                if (!category) return null;

                return (
                  <section key={key} id={key} className="space-y-8 scroll-mt-32">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-[#D3AB50]/5 rounded-lg flex items-center justify-center">
                        <category.icon className="w-5 h-5 text-[#D3AB50]" />
                      </div>
                      <h2 className="text-2xl font-bold text-zinc-800 font-sans tracking-tight">
                        {category.title}
                      </h2>
                    </div>

                    <div className="space-y-4">
                      {questions.map((item) => (
                        <div key={item.q} className="bg-white border border-zinc-100 rounded-xl overflow-hidden transition-all shadow-sm">
                          <button onClick={() => toggleQuestion(item.q)} className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-zinc-50/50 transition-colors">
                            <span className="text-base font-bold text-zinc-700">{item.q}</span>
                            <ChevronDown className={cn("w-5 h-5 text-zinc-400 transition-transform duration-300", activeQuestion === item.q && "rotate-180 text-[#D3AB50]")} />
                          </button>
                          <div className={cn("grid transition-all duration-300 ease-in-out", activeQuestion === item.q ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                            <div className="overflow-hidden">
                              <div className="px-8 pb-8 text-zinc-500 font-medium leading-relaxed max-w-4xl border-t border-zinc-50/50 pt-4 mt-1">
                                {item.a}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          </>
        ) : (
          /* Search Results View */
          <div className="space-y-10 pt-10 min-h-[400px]">
            <div className="flex items-center justify-between border-b border-zinc-100 pb-6">
              <p className="text-zinc-500 font-medium">
                Found <span className="font-bold text-zinc-900">{filteredResults?.length}</span> results for &quot;<span className="text-zinc-900 font-bold">{searchQuery}</span>&quot;
              </p>
              <button
                onClick={clearSearch}
                className="text-xs font-bold text-[#D3AB50] uppercase tracking-widest hover:underline"
              >
                Clear Search
              </button>
            </div>

            {filteredResults && filteredResults.length > 0 ? (
              <div className="space-y-4">
                {filteredResults.map((item) => (
                  <div key={item.q} className="bg-white border border-zinc-100 rounded-xl overflow-hidden transition-all shadow-sm">
                    <button onClick={() => toggleQuestion(item.q)} className="w-full px-8 py-6 flex flex-col gap-2 text-left hover:bg-zinc-50/50 transition-colors group">
                      <div className="flex items-center justify-between w-full">
                        <span className="text-base font-bold text-zinc-700">{item.q}</span>
                        <ChevronDown className={cn("w-5 h-5 text-zinc-400 transition-transform duration-300", activeQuestion === item.q && "rotate-180 text-[#D3AB50]")} />
                      </div>
                      <span className="text-[10px] font-black text-[#D3AB50] opacity-50 tracking-widest uppercase">{item.cat}</span>
                    </button>
                    <div className={cn("grid transition-all duration-300 ease-in-out", activeQuestion === item.q ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                      <div className="overflow-hidden">
                        <div className="px-8 pb-8 text-zinc-500 font-medium leading-relaxed max-w-4xl border-t border-zinc-50/50 pt-4">
                          {item.a}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-20 text-center flex flex-col items-center gap-4">
                <div className="w-20 h-20 bg-zinc-50 rounded-full flex items-center justify-center">
                  <Search className="w-8 h-8 text-zinc-200" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-zinc-800">No results found</h3>
                  <p className="text-zinc-400 mt-1">Try different keywords or browse our categories below</p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Still Have Questions? */}
        <div className="bg-[#1E1F26] rounded-xl p-16 text-center space-y-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#D3AB50]/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#D3AB50]/5 rounded-full -ml-32 -mb-32 blur-3xl"></div>

          <div className="relative z-10 space-y-4">
            <h2 className="text-3xl font-bold text-white font-sans tracking-tight">Still Have Questions?</h2>
            <p className="text-zinc-400 font-medium">Our support team is here to help you with any inquiries</p>
          </div>
          <div className="relative z-10 flex flex-wrap items-center justify-center gap-4">
            <button className="px-10 py-4 bg-[#D3AB50] cursor-pointer text-white rounded-lg text-sm font-bold shadow-lg shadow-[#D3AB50]/20 hover:brightness-110 active:scale-95 transition-all">
              Contact Support
            </button>
            <button className="px-10 py-4 border border-white/20 cursor-pointer text-white rounded-lg text-sm font-bold hover:bg-white/5 transition-all">
              Visit Help Center
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}