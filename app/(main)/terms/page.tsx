import { Calendar, FileCheck, Gavel, Mail, MapPin, Phone, Scale, Shield, ShieldAlert } from "lucide-react";

export default function TermsPage() {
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
          <h1 className="text-4xl md:text-5xl font-bold text-white font-sans">Terms & Conditions</h1>
          <div className="flex items-center justify-center gap-2 text-zinc-500 text-sm font-medium">
            <Calendar className="w-4 h-4" />
            Last Updated: February 22, 2024
          </div>
        </div>
      </header>

      {/* Content Container */}
      <main className="max-w-5xl mx-auto px-6 mt-4 pb-24">
        <div className="bg-white rounded-sm border border-zinc-100 p-8 md:p-14 space-y-12">

          {/* Section: Welcome */}
          <section className="space-y-4">
            <div className="flex items-center gap-3 text-[#D3AB50]">
              <Scale className="w-5 h-5" />
              <h2 className="text-xl font-bold font-sans">Agreement to Terms</h2>
            </div>
            <p className="text-zinc-600 leading-relaxed">
              These Terms & Conditions constitute a legally binding agreement made between you, whether personally or on behalf of an entity (you), and STEFANO (we, us), concerning your access to and use of our Platform. Please read these terms carefully.
            </p>
          </section>

          {/* Section 1: User Accounts */}
          <section className="space-y-6">
            <div className="flex items-center gap-3 text-[#D3AB50]">
              <FileCheck className="w-5 h-5" />
              <h2 className="text-xl font-bold font-sans">1. User Accounts</h2>
            </div>

            <div className="space-y-4">
              <p className="text-zinc-600">To access certain features of the Platform, you may be required to register for an account. You agree to:</p>
              <ul className="list-disc list-inside space-y-2 text-zinc-600 pl-4">
                <li>Provide accurate, current, and complete information</li>
                <li>Maintain the security of your password</li>
                <li>Promptly update account information</li>
                <li>Accept responsibility for all activities under your account</li>
              </ul>
            </div>
          </section>

          {/* Section 2: Intellectual Property */}
          <section className="space-y-6">
            <div className="flex items-center gap-3 text-[#D3AB50]">
              <ShieldAlert className="w-5 h-5" />
              <h2 className="text-xl font-bold font-sans">2. Intellectual Property</h2>
            </div>
            <p className="text-zinc-600 leading-relaxed">
              Unless otherwise indicated, the Platform is our proprietary property and all source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics are owned or controlled by us or licensed to us.
            </p>
          </section>

          {/* Section 3: Prohibited Activities */}
          <section className="space-y-6">
            <div className="flex items-center gap-3 text-[#D3AB50]">
              <Gavel className="w-5 h-5" />
              <h2 className="text-xl font-bold font-sans">3. Prohibited Activities</h2>
            </div>
            <p className="text-zinc-600">You may not access or use the Platform for any purpose other than that for which we make the Platform available. Prohibited activities include:</p>
            <ul className="list-disc list-inside space-y-2 text-zinc-600 pl-4">
              <li>Systematically retrieving data to create a database</li>
              <li>Circumventing security features of the Platform</li>
              <li>Uploading or transmitting viruses or other malicious code</li>
              <li>Engaging in any automated use of the system</li>
              <li>Impersonating another user or person</li>
            </ul>
          </section>

          {/* Additional Sections simplified for style */}
          {[
            { id: 4, title: "Limitation of Liability" },
            { id: 5, title: "Termination" },
            { id: 6, title: "Governing Law" },
            { id: 7, title: "Dispute Resolution" },
            { id: 8, title: "Modifications to Terms" },
            { id: 9, title: "Electronic Communications" },
            { id: 10, title: "Indemnification" },
          ].map((sec) => (
            <section key={sec.id} className="pt-6 border-t border-zinc-50 space-y-4">
              <h2 className="text-xl font-bold text-zinc-900 font-sans">{sec.id}. {sec.title}</h2>
              <p className="text-zinc-600 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam nec elementum diam. Sed auctor, neque eu imperdiet rhoncus, sem ipsum mollis magna, sed accumsan nisi nisl eget tellus.
              </p>
            </section>
          ))}

          {/* Section 11: Contact Us */}
          <section className="pt-10 border-t-2 border-zinc-100 space-y-8">
            <h2 className="text-2xl font-bold text-zinc-900 font-sans">11. Contact Us</h2>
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
                  <p className="text-sm font-medium text-zinc-600">legal@stefano.com</p>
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