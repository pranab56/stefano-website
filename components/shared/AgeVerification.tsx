"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import { Wine } from 'lucide-react';
import { useState } from 'react';

export default function AgeVerification() {
  // Initialize state directly with localStorage value
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window !== 'undefined') {
      return !localStorage.getItem('stefano-age-verified');
    }
    return true; // Default to showing on server
  });

  const [step, setStep] = useState(1);
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [termsConfirmed, setTermsConfirmed] = useState(false);

  const handleEnterSite = () => {
    if (step === 1 && ageConfirmed) {
      setStep(2);
    } else if (step === 2 && termsConfirmed) {
      localStorage.setItem('stefano-age-verified', 'true');
      setIsVisible(false);
    }
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-[#1E1F26] flex items-center justify-center p-6 animate-in fade-in duration-500 font-sans">
      <div className="bg-white w-full max-w-[480px] rounded-[32px] p-8 lg:p-12 shadow-2xl space-y-8 text-center animate-in zoom-in-95 duration-500">

        {/* Step Indicator / Logo */}
        <div className="flex justify-center">
          <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-[#D3AB50] flex items-center justify-center shadow-xl shadow-[#D3AB50]/20">
            <Wine className="w-8 h-8 lg:w-10 lg:h-10 text-[#1E1F26]" />
          </div>
        </div>

        {step === 1 ? (
          <div className="space-y-6 lg:space-y-8">
            <div className="space-y-3">
              <h2 className="text-2xl lg:text-3xl font-normal text-[#1E1F26] tracking-tight">
                Age Verification Required
              </h2>
              <p className="text-[#8F95A0] text-sm font-medium leading-relaxed px-4">
                You must be 18 years or older to access this website. Please confirm your age to continue.
              </p>
            </div>

            <div className="flex items-center justify-center gap-3">
              <div className="flex items-center gap-3 bg-[#FDFBF7] border border-zinc-100 px-6 py-4 rounded-2xl group cursor-pointer" onClick={() => setAgeConfirmed(!ageConfirmed)}>
                <Checkbox
                  id="age-confirm"
                  checked={ageConfirmed}
                  onCheckedChange={(checked) => setAgeConfirmed(!!checked)}
                  className="border-zinc-300 data-[state=checked]:bg-[#D3AB50] data-[state=checked]:border-[#D3AB50]"
                />
                <label htmlFor="age-confirm" className="text-xs font-bold text-[#8F95A0] group-hover:text-[#1E1F26] transition-colors cursor-pointer">
                  I confirm that I am 18 years of age or older
                </label>
              </div>
            </div>

            <button
              onClick={handleEnterSite}
              disabled={!ageConfirmed}
              className={cn(
                "w-full h-12 rounded-2xl font-medium text-[16px] transition-all transform active:scale-[0.98] shadow-xl cursor-pointer",
                ageConfirmed
                  ? "bg-[#D3AB50] text-[#1E1F26] hover:bg-[#c29c48] shadow-[#D3AB50]/20"
                  : "bg-zinc-100 text-zinc-400 cursor-not-allowed shadow-none"
              )}
            >
              Enter Site
            </button>
          </div>
        ) : (
          <div className="space-y-6 lg:space-y-8">
            <div className="space-y-3">
              <h2 className="text-2xl lg:text-3xl font-normal text-[#1E1F26] tracking-tight">
                Final Confirmations
              </h2>
              <p className="text-[#8F95A0] text-sm font-medium leading-relaxed px-4">
                You must accept the Terms of Services and Privacy Policy. Please confirm before you continue.
              </p>
            </div>

            <div className="flex items-center justify-center gap-3">
              <div className="flex items-center gap-3 bg-[#FDFBF7] border border-zinc-100 px-6 py-4 rounded-2xl group cursor-pointer text-left" onClick={() => setTermsConfirmed(!termsConfirmed)}>
                <Checkbox
                  id="terms-confirm"
                  checked={termsConfirmed}
                  onCheckedChange={(checked) => setTermsConfirmed(!!checked)}
                  className="border-zinc-300 data-[state=checked]:bg-[#D3AB50] data-[state=checked]:border-[#D3AB50]"
                />
                <label htmlFor="terms-confirm" className="text-xs font-bold text-[#8F95A0] group-hover:text-[#1E1F26] transition-colors cursor-pointer">
                  I agree to the <span className="text-[#D3AB50]">Terms of Service</span> and <span className="text-[#D3AB50]">Privacy Policy</span>.
                </label>
              </div>
            </div>

            <button
              onClick={handleEnterSite}
              disabled={!termsConfirmed}
              className={cn(
                "w-full h-12 rounded-2xl font-medium text-[16px] transition-all transform active:scale-[0.98] shadow-xl cursor-pointer",
                termsConfirmed
                  ? "bg-[#D3AB50] text-[#1E1F26] hover:bg-[#c29c48] shadow-[#D3AB50]/20"
                  : "bg-zinc-100 text-zinc-400 cursor-not-allowed shadow-none"
              )}
            >
              Enter Site
            </button>
          </div>
        )}

        <div className="pt-2">
          <p className="text-[#8F95A0] text-xs font-medium tracking-wide">
            Please drink responsibly. Do not share with minors.
          </p>
        </div>
      </div>
    </div>
  );
}