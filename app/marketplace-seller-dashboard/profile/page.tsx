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
import { cn } from "@/lib/utils";
import {
  Building2,
  Globe,
  Lock,
  Mail,
  MapPin,
  Phone,
  Save,
  User,
  X
} from "lucide-react";
import { useState } from "react";

export default function MarketplaceProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);

  // Profile data state
  const [profile, setProfile] = useState({
    name: "Alex Thompson",
    email: "alex.thompson@email.com",
    phone: "+1 (555) 123-4567",
    company: "Tech Supplies Co.",
    location: "San Francisco, CA",
    website: "www.techsupplies.com",
    bio: "Passionate about providing high-quality tech gear to enthusiasts worldwide."
  });

  const [tempProfile, setTempProfile] = useState({ ...profile });

  const handleEditClick = () => {
    setTempProfile({ ...profile });
    setIsEditing(true);
  };

  const handleSave = () => {
    setProfile({ ...tempProfile });
    setIsEditing(false);
    // Ideally, send to backend here
  };

  const handleCancel = () => {
    setTempProfile({ ...profile });
    setIsEditing(false);
  };

  return (
    <div className="space-y-6 sm:space-y-8 pb-10 px-4 sm:px-0">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 sm:gap-4">
        <div className="text-center sm:text-left">
          <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">Profile</h1>
          <p className="text-zinc-500 mt-1 text-sm sm:text-base font-medium leading-relaxed">Manage your seller profile and account settings</p>
        </div>
        {!isEditing && (
          <button
            onClick={handleEditClick}
            className="w-full sm:w-auto px-6 py-3.5 sm:py-2.5 bg-[#D3AB50] cursor-pointer text-white rounded-xl sm:rounded-sm text-sm font-bold shadow-xl shadow-[#D3AB50]/20 hover:brightness-110 active:scale-95 transition-all"
          >
            Edit Profile
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-start">
        {/* Left Card: Summary */}
        <div className="bg-white rounded-2xl sm:rounded-xl shadow-sm border border-zinc-100 p-6 sm:p-8 flex flex-col items-center">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#FCFBF8] border-2 border-[#D3AB50]/20 flex items-center justify-center mb-5 sm:mb-6 shadow-inner">
            <span className="text-xl sm:text-2xl font-bold text-[#D3AB50]">
              {profile.name.split(" ").map(n => n[0]).join("")}
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-zinc-900">{profile.name}</h2>
          <p className="text-zinc-500 text-sm sm:text-base font-medium">{profile.company}</p>
          <div className="mt-3 sm:mt-4 px-4 py-1.5 sm:py-1 bg-amber-50 text-amber-500 rounded-full text-[9px] sm:text-[10px] font-black tracking-widest uppercase">
            MARKETPLACE SELLER
          </div>

          <div className="w-full mt-8 sm:mt-10 pt-8 sm:mt-10 border-t border-zinc-100 grid grid-cols-2 sm:flex sm:flex-col gap-6 ">
            <div className="space-y-1">
              <p className="text-[10px] sm:text-[11px] font-bold text-zinc-400 tracking-widest uppercase">Member Since</p>
              <p className="text-[13px] sm:text-sm font-bold text-zinc-800">January 2023</p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] sm:text-[11px] font-bold text-zinc-400 tracking-widest uppercase">Total Sales</p>
              <p className="text-[13px] sm:text-sm font-bold text-zinc-800 tabular-nums">€48,350</p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] sm:text-[11px] font-bold text-zinc-400 tracking-widest uppercase">Listed Products</p>
              <p className="text-[13px] sm:text-sm font-bold text-zinc-800">24</p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] sm:text-[11px] font-bold text-zinc-400 tracking-widest uppercase">Seller Rating</p>
              <p className="text-[13px] sm:text-sm font-bold text-zinc-800">4.8/5.0</p>
            </div>
          </div>
        </div>

        {/* Right Card: Profile Information Form */}
        <div className="lg:col-span-2 bg-white rounded-2xl sm:rounded-xl shadow-sm border border-zinc-100 p-6 sm:p-10">
          <h3 className="text-[13px] sm:text-sm font-bold text-zinc-800 mb-6 sm:mb-8 border-b border-zinc-50 pb-5 sm:pb-6 tracking-widest uppercase text-center sm:text-left">
            Profile Information
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-zinc-600">
                <User className="w-4 h-4" />
                <label className="text-xs font-bold  tracking-widest">Full Name</label>
              </div>
              <input
                type="text"
                value={tempProfile.name}
                onChange={(e) => setTempProfile({ ...tempProfile, name: e.target.value })}
                disabled={!isEditing}
                className={cn(
                  "w-full h-11 px-4 border border-zinc-100 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#D3AB50]/10 focus:border-[#D3AB50] transition-all",
                  isEditing ? "bg-white text-zinc-900 border-[#D3AB50]/20" : "bg-[#FCFBF8] text-zinc-400"
                )}
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-zinc-600">
                <Mail className="w-4 h-4" />
                <label className="text-xs font-bold tracking-widest">Email</label>
              </div>
              <input
                type="email"
                value={tempProfile.email}
                onChange={(e) => setTempProfile({ ...tempProfile, email: e.target.value })}
                disabled={!isEditing}
                className={cn(
                  "w-full h-11 px-4 border border-zinc-100 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#D3AB50]/10 focus:border-[#D3AB50] transition-all",
                  isEditing ? "bg-white text-zinc-900 border-[#D3AB50]/20" : "bg-[#FCFBF8] text-zinc-400"
                )}
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-zinc-600">
                <Phone className="w-4 h-4" />
                <label className="text-xs font-bold tracking-widest">Phone</label>
              </div>
              <input
                type="text"
                value={tempProfile.phone}
                onChange={(e) => setTempProfile({ ...tempProfile, phone: e.target.value })}
                disabled={!isEditing}
                className={cn(
                  "w-full h-11 px-4 border border-zinc-100 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#D3AB50]/10 focus:border-[#D3AB50] transition-all",
                  isEditing ? "bg-white text-zinc-900 border-[#D3AB50]/20" : "bg-[#FCFBF8] text-zinc-400"
                )}
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-zinc-600">
                <Building2 className="w-4 h-4" />
                <label className="text-xs font-bold tracking-widest">Company</label>
              </div>
              <input
                type="text"
                value={tempProfile.company}
                onChange={(e) => setTempProfile({ ...tempProfile, company: e.target.value })}
                disabled={!isEditing}
                className={cn(
                  "w-full h-11 px-4 border border-zinc-100 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#D3AB50]/10 focus:border-[#D3AB50] transition-all",
                  isEditing ? "bg-white text-zinc-900 border-[#D3AB50]/20" : "bg-[#FCFBF8] text-zinc-400"
                )}
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-zinc-600">
                <MapPin className="w-4 h-4" />
                <label className="text-xs font-bold tracking-widest">Location</label>
              </div>
              <input
                type="text"
                value={tempProfile.location}
                onChange={(e) => setTempProfile({ ...tempProfile, location: e.target.value })}
                disabled={!isEditing}
                className={cn(
                  "w-full h-11 px-4 border border-zinc-100 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#D3AB50]/10 focus:border-[#D3AB50] transition-all",
                  isEditing ? "bg-white text-zinc-900 border-[#D3AB50]/20" : "bg-[#FCFBF8] text-zinc-400"
                )}
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-zinc-600">
                <Globe className="w-4 h-4" />
                <label className="text-xs font-bold tracking-widest">Website</label>
              </div>
              <input
                type="text"
                value={tempProfile.website}
                onChange={(e) => setTempProfile({ ...tempProfile, website: e.target.value })}
                disabled={!isEditing}
                className={cn(
                  "w-full h-11 px-4 border border-zinc-100 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#D3AB50]/10 focus:border-[#D3AB50] transition-all",
                  isEditing ? "bg-white text-zinc-900 border-[#D3AB50]/20" : "bg-[#FCFBF8] text-zinc-400"
                )}
              />
            </div>
          </div>

          <div className="mt-8 space-y-2">
            <label className="text-xs font-bold tracking-widest text-zinc-600">Bio</label>
            <textarea
              rows={4}
              value={tempProfile.bio}
              onChange={(e) => setTempProfile({ ...tempProfile, bio: e.target.value })}
              disabled={!isEditing}
              className={cn(
                "w-full p-4 border border-zinc-100 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#D3AB50]/10 focus:border-[#D3AB50] transition-all resize-none",
                isEditing ? "bg-white text-zinc-900 border-[#D3AB50]/20" : "bg-[#FCFBF8] text-zinc-400"
              )}
            />
          </div>

          {isEditing && (
            <div className="flex flex-col sm:flex-row items-center gap-4 mt-8 sm:mt-10 p-5 sm:p-6 bg-zinc-50/50 rounded-2xl border border-dashed border-zinc-100 transition-all duration-300">
              <button
                onClick={handleSave}
                className="w-full sm:w-auto px-10 py-3.5 bg-[#D3AB50] cursor-pointer text-[#1E1F26] rounded-xl sm:rounded-lg text-[13px] font-bold flex items-center justify-center gap-2.5 hover:brightness-105 active:scale-[0.98] transition-all shadow-xl shadow-[#D3AB50]/20 whitespace-nowrap"
              >
                <Save className="w-4 h-4" strokeWidth={2.5} />
                Save Changes
              </button>
              <button
                onClick={handleCancel}
                className="w-full sm:w-auto px-10 py-3.5 bg-white cursor-pointer border border-zinc-200 text-zinc-500 rounded-xl sm:rounded-lg text-[13px] font-bold hover:bg-zinc-50 active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 whitespace-nowrap"
              >
                <X className="w-4 h-4" strokeWidth={2.5} />
                Cancel
              </button>
            </div>
          )}
        </div>

        {/* Bottom Section: Account Settings */}
        <div className="lg:col-span-3 bg-white rounded-2xl sm:rounded-xl shadow-sm border border-zinc-100 p-6 sm:p-10 mt-2 sm:mt-8">
          <h3 className="text-[13px] sm:text-sm font-bold text-zinc-800 mb-6 sm:mb-8 tracking-widest uppercase text-center sm:text-left">
            Account Settings
          </h3>

          <div className="space-y-4">
            <div className="bg-[#FCFBF8] rounded-xl p-5 sm:p-6 border border-zinc-50 flex flex-col sm:flex-row items-center sm:justify-between text-center sm:text-left group hover:border-[#D3AB50]/10 transition-colors gap-4">
              <div>
                <p className="text-sm font-bold text-zinc-900 leading-none">Email Notifications</p>
                <p className="text-xs font-bold text-zinc-400 mt-2.5">Receive email updates about offers and orders</p>
              </div>
              <button className="w-full sm:w-auto px-5 py-2.5 bg-white border border-zinc-100 cursor-pointer rounded-sm text-[11px] font-black tracking-widest text-zinc-900 shadow-sm hover:bg-zinc-50 transition-colors uppercase">
                Manage
              </button>
            </div>
            <div className="bg-[#FCFBF8] rounded-xl p-5 sm:p-6 border border-zinc-100/50 flex flex-col sm:flex-row items-center sm:justify-between text-center sm:text-left group hover:border-[#D3AB50]/10 transition-colors gap-4">
              <div>
                <p className="text-sm font-bold text-zinc-900 leading-none">Security</p>
                <p className="text-xs font-bold text-zinc-400 mt-2.5">Update password and security settings</p>
              </div>
              <button
                onClick={() => setIsPasswordModalOpen(true)}
                className="w-full sm:w-auto px-5 py-2.5 bg-white border border-zinc-100 cursor-pointer rounded-sm text-[11px] font-black tracking-widest text-zinc-900 shadow-sm hover:bg-zinc-50 transition-colors uppercase"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Password Modal */}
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
              <Label className="text-xs font-black tracking-widest text-zinc-400">Current Password</Label>
              <Input
                type="password"
                placeholder="Enter current password"
                className="h-12 bg-[#FCFBF8] border-zinc-100 rounded-xl focus:ring-[#D3AB50]"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-black tracking-widest text-zinc-400">New Password</Label>
              <Input
                type="password"
                placeholder="Enter new password"
                className="h-12 bg-[#FCFBF8] border-zinc-100 rounded-xl focus:ring-[#D3AB50]"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-black tracking-widest text-zinc-400">Confirm New Password</Label>
              <Input
                type="password"
                placeholder="Confirm new password"
                className="h-12 bg-[#FCFBF8] border-zinc-100 rounded-xl focus:ring-[#D3AB50]"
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
