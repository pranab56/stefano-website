"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Building2,
  ChevronRight,
  CreditCard,
  Lock,
  Save,
  User,
  X
} from "lucide-react";
import { useState } from "react";

export default function ProfileSettingsPage() {
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);

  return (
    <div className="max-w-5xl space-y-6 sm:space-y-8 pb-10 px-4 sm:px-0">
      <header className="text-center sm:text-left">
        <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">Profile Settings</h1>
        <p className="text-zinc-500 mt-1 text-sm sm:text-base font-medium leading-relaxed italic">Manage your exclusive business identity and security</p>
      </header>

      {/* Business Information Section */}
      <section className="bg-white rounded-2xl sm:rounded-xl p-6 sm:p-10 shadow-sm border border-zinc-100 space-y-6 sm:space-y-8">
        <div className="flex items-center gap-3 border-b border-zinc-50 pb-5 sm:pb-6">
          <div className="p-2 sm:p-2.5 bg-zinc-50 rounded-lg">
            <Building2 className="w-5 h-5 text-[#D3AB50]" />
          </div>
          <h2 className="text-[17px] sm:text-lg font-bold text-zinc-800 tracking-tight">Business Information</h2>
        </div>

        <div className="space-y-5 sm:space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] sm:text-[11px] font-bold text-zinc-400 uppercase tracking-widest ml-1 opacity-60">
              Business Legal Name
            </label>
            <input
              type="text"
              defaultValue="Premium Wine Collection Ltd."
              className="w-full h-12 px-6 bg-[#FAF9F6] border border-zinc-100 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#D3AB50]/10 focus:border-[#D3AB50] transition-all text-zinc-700 hover:border-zinc-200"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] sm:text-[11px] font-bold text-zinc-400 uppercase tracking-widest ml-1 opacity-60">
              Registered Address
            </label>
            <textarea
              rows={4}
              defaultValue="15 Rue de la Paix, Paris, France"
              className="w-full p-6 bg-[#FAF9F6] border border-zinc-100 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#D3AB50]/10 focus:border-[#D3AB50] transition-all text-zinc-700 resize-none hover:border-zinc-200"
            />
          </div>
        </div>
      </section>

      {/* Contact Information Section */}
      <section className="bg-white rounded-2xl sm:rounded-xl p-6 sm:p-10 shadow-sm border border-zinc-100 space-y-6 sm:space-y-8">
        <div className="flex items-center gap-3 border-b border-zinc-50 pb-5 sm:pb-6">
          <div className="p-2 sm:p-2.5 bg-zinc-50 rounded-lg">
            <User className="w-5 h-5 text-[#D3AB50]" />
          </div>
          <h2 className="text-[17px] sm:text-lg font-bold text-zinc-800 tracking-tight">Contact Information</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
          <div className="space-y-2">
            <label className="text-[10px] sm:text-[11px] font-bold text-zinc-400 uppercase tracking-widest ml-1 opacity-60">
              Direct Email Address
            </label>
            <input
              type="email"
              defaultValue="seller@premiumwines.com"
              className="w-full h-12 px-6 bg-[#FAF9F6] border border-zinc-100 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#D3AB50]/10 focus:border-[#D3AB50] transition-all text-zinc-700 hover:border-zinc-200"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] sm:text-[11px] font-bold text-zinc-400 uppercase tracking-widest ml-1 opacity-60">
              Verified Phone Number
            </label>
            <input
              type="text"
              defaultValue="+33 1 23 45 67 89"
              className="w-full h-12 px-6 bg-[#FAF9F6] border border-zinc-100 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#D3AB50]/10 focus:border-[#D3AB50] transition-all text-zinc-700 hover:border-zinc-200"
            />
          </div>
        </div>
      </section>

      {/* Banking Information Section */}
      <section className="bg-white rounded-2xl sm:rounded-xl p-6 sm:p-10 shadow-sm border border-zinc-100 space-y-6 sm:space-y-8">
        <div className="flex items-center gap-3 border-b border-zinc-50 pb-5 sm:pb-6">
          <div className="p-2 sm:p-2.5 bg-zinc-50 rounded-lg">
            <CreditCard className="w-5 h-5 text-[#D3AB50]" />
          </div>
          <h2 className="text-[17px] sm:text-lg font-bold text-zinc-800 tracking-tight">Banking Information</h2>
        </div>

        <div className="space-y-5 sm:space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] sm:text-[11px] font-bold text-zinc-400 uppercase tracking-widest ml-1 opacity-60">
              International Bank Account Number (IBAN)
            </label>
            <input
              type="text"
              defaultValue="FR76 1234 5678 9012 3456 7890 123"
              className="w-full h-12 px-6 bg-[#FAF9F6] border border-zinc-100 rounded-xl text-sm font-bold tracking-widest focus:outline-none focus:ring-2 focus:ring-[#D3AB50]/10 focus:border-[#D3AB50] transition-all text-zinc-700 hover:border-zinc-200 tabular-nums"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] sm:text-[11px] font-bold text-zinc-400 uppercase tracking-widest ml-1 opacity-60">
              BIC / SWIFT Transit Code
            </label>
            <input
              type="text"
              defaultValue="BNPAFRRPXXX"
              className="w-full h-12 px-6 bg-[#FAF9F6] border border-zinc-100 rounded-xl text-sm font-bold tracking-widest focus:outline-none focus:ring-2 focus:ring-[#D3AB50]/10 focus:border-[#D3AB50] transition-all text-zinc-700 hover:border-zinc-200"
            />
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section className="bg-white rounded-2xl sm:rounded-xl p-6 sm:p-10 shadow-sm border border-zinc-100 space-y-6 sm:space-y-8">
        <div className="flex items-center gap-3 border-b border-zinc-50 pb-5 sm:pb-6">
          <div className="p-2 sm:p-2.5 bg-zinc-50 rounded-lg">
            <Lock className="w-5 h-5 text-[#D3AB50]" />
          </div>
          <h2 className="text-[17px] sm:text-lg font-bold text-zinc-800 tracking-tight">Account Security</h2>
        </div>

        <button
          onClick={() => setIsPasswordModalOpen(true)}
          className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 border border-[#D3AB50]/30 text-[#D3AB50] rounded-xl sm:rounded-sm cursor-pointer text-[13px] font-black uppercase tracking-widest hover:bg-[#D3AB50] hover:text-[#1E2024] transition-all group active:scale-[0.98]"
        >
          Change Password
          <ChevronRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" strokeWidth={2.5} />
        </button>
      </section>

      {/* Final Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center gap-4 pt-6 sm:pt-8 bg-black/[0.02] p-6 sm:bg-transparent sm:p-0 rounded-2xl sm:rounded-none">
        <button className="w-full sm:w-auto px-12 py-4.5 sm:py-4 bg-[#D3AB50] text-[#1E1F26] rounded-xl sm:rounded-sm cursor-pointer text-sm font-black uppercase tracking-widest hover:brightness-105 active:scale-[0.98] transition-all shadow-xl shadow-[#D3AB50]/20 flex items-center justify-center gap-3">
          <Save className="w-5 h-5" strokeWidth={2.5} />
          Save All Changes
        </button>
        <button className="w-full sm:w-auto px-12 py-4.5 sm:py-4 bg-white border border-zinc-200 text-zinc-400 rounded-xl sm:rounded-sm cursor-pointer text-sm font-black uppercase tracking-widest hover:bg-zinc-50 active:scale-[0.98] transition-all flex items-center justify-center gap-3">
          <X className="w-5 h-5" strokeWidth={2.5} />
          Discard Changes
        </button>
      </div>

      {/* Password Reset Modal */}
      <Dialog open={isPasswordModalOpen} onOpenChange={setIsPasswordModalOpen}>
        <DialogContent className="sm:max-w-[500px] rounded-2xl bg-white p-10">
          <DialogHeader className="mb-8">
            <DialogTitle className="text-2xl font-bold text-zinc-900 flex items-center gap-3">
              <div className="p-2 bg-amber-50 rounded-lg">
                <Lock className="w-5 h-5 text-[#D3AB50]" />
              </div>
              Update Password
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            <div className="space-y-2">
              <Label className="text-[11px] font-bold text-zinc-400 tracking-widest ml-1">Current Password</Label>
              <Input
                type="password"
                placeholder="Enter current password"
                className="h-12 bg-[#FAF9F6] border-zinc-100 rounded-xl focus:ring-[#D3AB50]"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-[11px] font-bold text-zinc-400 tracking-widest ml-1">New Password</Label>
              <Input
                type="password"
                placeholder="Enter new password"
                className="h-12 bg-[#FAF9F6] border-zinc-100 rounded-xl focus:ring-[#D3AB50]"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-[11px] font-bold text-zinc-400 tracking-widest ml-1">Confirm New Password</Label>
              <Input
                type="password"
                placeholder="Confirm new password"
                className="h-12 bg-[#FAF9F6] border-zinc-100 rounded-xl focus:ring-[#D3AB50]"
              />
            </div>
          </div>

          <DialogFooter className="mt-10 flex gap-3">
            <Button
              variant="outline"
              onClick={() => setIsPasswordModalOpen(false)}
              className="flex-1 h-12 rounded-xl text-xs font-bold"
            >
              Cancel
            </Button>
            <Button
              className="flex-1 bg-[#D3AB50] hover:bg-[#B89442] cursor-pointer text-white h-12 rounded-xl text-xs font-bold"
              onClick={() => setIsPasswordModalOpen(false)}
            >
              Update Password
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
