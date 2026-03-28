import React from "react";
import { Lock, FileText, Eye, Share2, Shield, Calendar, Mail, Phone, MapPin } from "lucide-react";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      {/* Header Section */}
      <header className="bg-[#1E1F26] py-16 px-6 text-center pt-30">
        <div className="max-w-4xl mx-auto space-y-4">
          <div className="flex justify-center mb-6">
            <div className="w-12 h-12 border-2 border-[#D3AB50]/30 rounded-xl flex items-center justify-center">
              <Shield className="w-6 h-6 text-[#D3AB50]" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white font-sans">Privacy Policy</h1>
          <div className="flex items-center justify-center gap-2 text-zinc-500 text-sm font-medium">
            <Calendar className="w-4 h-4" />
            Last Updated: February 22, 2024
          </div>
        </div>
      </header>

      {/* Content Container */}
      <main className="max-w-5xl mx-auto px-6 pt-4 pb-24">
        <div className="bg-white rounded-sm  border border-zinc-100 p-8 md:p-14 space-y-12">
          
          {/* Section: Commitment */}
          <section className="space-y-4">
            <div className="flex items-center gap-3 text-[#D3AB50]">
              <Lock className="w-5 h-5" />
              <h2 className="text-xl font-bold font-sans">Our Commitment to Privacy</h2>
            </div>
            <p className="text-zinc-600 leading-relaxed">
              At Sommelier, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our Platform. Please read this policy carefully.
            </p>
          </section>

          {/* Section 1: Information We Collect */}
          <section className="space-y-6">
            <div className="flex items-center gap-3 text-[#D3AB50]">
              <FileText className="w-5 h-5" />
              <h2 className="text-xl font-bold font-sans">1. Information We Collect</h2>
            </div>
            
            <div className="space-y-4">
              <h3 className="font-bold text-zinc-900">Personal Information</h3>
              <p className="text-zinc-600">When you create an account or make a purchase, we collect:</p>
              <ul className="list-disc list-inside space-y-2 text-zinc-600 pl-4">
                <li>Name, email address, and phone number</li>
                <li>Shipping and billing addresses</li>
                <li>Payment information (processed securely by third-party processors)</li>
                <li>Date of birth (for age verification)</li>
                <li>Government-issued ID (for age verification, stored securely)</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-bold text-zinc-900">Automatically Collected Information</h3>
              <p className="text-zinc-600">We automatically collect certain information when you use our Platform:</p>
              <ul className="list-disc list-inside space-y-2 text-zinc-600 pl-4">
                <li>IP address and device information</li>
                <li>Browser type and operating system</li>
                <li>Pages visited and time spent on pages</li>
                <li>Referring URLs and search terms</li>
                <li>Cookies and similar tracking technologies</li>
              </ul>
            </div>
          </section>

          {/* Section 2: How We Use Your Information */}
          <section className="space-y-6">
            <div className="flex items-center gap-3 text-[#D3AB50]">
              <Eye className="w-5 h-5" />
              <h2 className="text-xl font-bold font-sans">2. How We Use Your Information</h2>
            </div>
            <p className="text-zinc-600">We use your information to:</p>
            <ul className="list-disc list-inside space-y-2 text-zinc-600 pl-4">
              <li>Process and fulfill your orders</li>
              <li>Verify your age and identity</li>
              <li>Communicate with you about orders, offers, and account updates</li>
              <li>Personalize your experience and provide recommendations</li>
              <li>Improve our Platform and services</li>
              <li>Detect and prevent fraud and security threats</li>
              <li>Comply with legal obligations</li>
              <li>Send marketing communications (with your consent)</li>
            </ul>
          </section>

          {/* Section 3: Information Sharing */}
          <section className="space-y-6">
            <div className="flex items-center gap-3 text-[#D3AB50]">
              <Share2 className="w-5 h-5" />
              <h2 className="text-xl font-bold font-sans">3. Information Sharing</h2>
            </div>
            <p className="text-zinc-600">We may share your information with:</p>
            <ul className="space-y-4 pl-4">
              <li className="text-zinc-600"><span className="font-bold text-zinc-900">Sellers:</span> We share necessary information to fulfill your orders.</li>
              <li className="text-zinc-600"><span className="font-bold text-zinc-900">Service Providers:</span> Payment processors, shipping companies, and analytics providers.</li>
              <li className="text-zinc-600"><span className="font-bold text-zinc-900">Legal Authorities:</span> When required by law or to protect our rights.</li>
              <li className="text-zinc-600"><span className="font-bold text-zinc-900">Business Transfers:</span> In connection with mergers, acquisitions, or asset sales.</li>
            </ul>
            <p className="text-zinc-500 italic text-sm mt-4">We do not sell your personal information to third parties for marketing purposes.</p>
          </section>

          {/* Additional Sections simplified for brevity but matching the style */}
          {[
            { id: 4, title: "Cookies and Tracking" },
            { id: 5, title: "Data Security" },
            { id: 6, title: "Your Rights and Choices" },
            { id: 7, title: "Data Retention" },
            { id: 8, title: "Children's Privacy" },
            { id: 9, title: "International Transfers" },
            { id: 10, title: "California Privacy Rights" },
            { id: 11, title: "Changes to This Policy" },
          ].map((sec) => (
            <section key={sec.id} className="pt-6 border-t border-zinc-50 space-y-4">
              <h2 className="text-xl font-bold text-zinc-900 font-sans">{sec.id}. {sec.title}</h2>
              <p className="text-zinc-600 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
            </section>
          ))}

          {/* Section 12: Contact Us */}
          <section className="pt-10 border-t-2 border-zinc-100 space-y-8">
            <h2 className="text-2xl font-bold text-zinc-900 font-sans">12. Contact Us</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-zinc-50 rounded-lg flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#D3AB50]" />
                </div>
                <div>
                  <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1">Address</p>
                  <p className="text-sm font-medium text-zinc-600 leading-tight">742 Park Avenue,<br />New York, NY 10021</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-zinc-50 rounded-lg flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-[#D3AB50]" />
                </div>
                <div>
                  <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1">Email</p>
                  <p className="text-sm font-medium text-zinc-600">privacy@sommelier.com</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-zinc-50 rounded-lg flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-[#D3AB50]" />
                </div>
                <div>
                  <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1">Phone</p>
                  <p className="text-sm font-medium text-zinc-600">+1 (555) 123-4567</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}