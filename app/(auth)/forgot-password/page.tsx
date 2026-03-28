'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Lock, Mail, Wine, EyeOff, Eye } from 'lucide-react';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

const emailSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
});

const passwordSchema = z.object({
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string().min(1, 'Please confirm your password'),
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

type EmailFormValues = z.infer<typeof emailSchema>;
type PasswordFormValues = z.infer<typeof passwordSchema>;

export default function ForgotPasswordPage() {
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [otpError, setOtpError] = useState('');
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  const emailForm = useForm<EmailFormValues>({
    resolver: zodResolver(emailSchema),
    defaultValues: { email: '' },
  });

  const passwordForm = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { password: '', confirmPassword: '' },
  });

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setOtpError('');

    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const onEmailSubmit = (data: EmailFormValues) => {
    console.log('Reset Email:', data);
    setStep(2);
  };

  const onVerifyOtp = () => {
    if (otp.some(digit => digit === '')) {
      setOtpError('Please enter the full 6-digit code');
      return;
    }
    setStep(3);
  };

  const onPasswordSubmit = (data: PasswordFormValues) => {
    console.log('New Password Data:', data);
    // Redirect to login after success
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-[#FDFBF7]">
      
      {/* Left Column: Form Section */}
      <div className="flex flex-col items-center justify-center p-8 lg:p-20 relative min-h-screen">
        
        {/* Logo Section */}
        <div className="absolute top-12 left-8 lg:left-20 flex items-center gap-3 group cursor-pointer text-[#1E1F26]">
          <div className="w-10 h-10 rounded-full bg-[#1E1F26] flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
            <Wine className="w-5 h-5 text-[#D3AB50]" />
          </div>
          <span className="text-xl font-bold tracking-tight">Sommelière</span>
        </div>

        <div className="w-full max-w-md">
          <AnimatePresence mode="wait">
            
            {/* Step 1: Email Request */}
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-10"
              >
                <header className="space-y-3 text-center lg:text-left">
                  <h1 className="text-3xl lg:text-4xl font-normal text-[#1E1F26] leading-tight">
                    Forgot Password
                  </h1>
                  <p className="text-[#8F95A0] font-medium text-sm leading-relaxed">
                    Enter your email address and we&apos;ll send you a recovery link to regain access.
                  </p>
                </header>

                <form className="space-y-6" onSubmit={emailForm.handleSubmit(onEmailSubmit)}>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#1E1F26] ml-1">Email Address</label>
                    <div className="relative group">
                      <div className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-300 group-focus-within:text-[#D3AB50] transition-colors">
                        <Mail className="w-4 h-4" />
                      </div>
                      <input 
                        type="email"
                        placeholder="you@example.com"
                        {...emailForm.register('email')}
                        className="w-full h-14 bg-white border border-zinc-100 rounded-2xl pl-14 pr-6 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#D3AB50]/20 focus:border-[#D3AB50] transition-all shadow-sm"
                      />
                    </div>
                    {emailForm.formState.errors.email && <p className="text-rose-500 text-[12px] font-bold ml-2">{emailForm.formState.errors.email.message}</p>}
                  </div>

                  <button type="submit" className="w-full h-12 bg-[#D3AB50] font-medium text-[16px] cursor-pointer text-[#1E1F26] rounded-2xl flex items-center justify-center gap-2 transition-all shadow-xl shadow-[#D3AB50]/20 active:scale-[0.98]">
                    Send Reset Link <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="pt-4 text-center">
                    <Link href="/login" className="inline-flex items-center gap-2 text-[#D3AB50] text-sm font-bold hover:underline">
                       Back to Login
                    </Link>
                  </div>
                </form>
              </motion.div>
            )}

            {/* Step 2: OTP Verification */}
            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-10"
              >
                <header className="space-y-3 text-center lg:text-left">
                  <h1 className="text-3xl lg:text-4xl font-normal text-[#1E1F26] leading-tight">
                    Verify Account
                  </h1>
                  <p className="text-[#8F95A0] font-medium text-sm leading-relaxed">
                    Enter the 6-digit code sent to your email address to continue.
                  </p>
                </header>

                <div className="space-y-8">
                  <div className="grid grid-cols-6 gap-3">
                    {otp.map((digit, idx) => (
                      <input
                        key={idx}
                        ref={(el) => { otpRefs.current[idx] = el; }}
                        type="text"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpChange(idx, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(idx, e)}
                        className="w-full aspect-square text-center text-xl font-bold text-[#1E1F26] bg-white border border-zinc-100 rounded-xl focus:ring-2 focus:ring-[#D3AB50] focus:border-[#D3AB50] transition-all outline-none shadow-sm"
                      />
                    ))}
                  </div>
                  {otpError && <p className="text-rose-500 text-[12px] font-bold text-center">{otpError}</p>}
                  
                  <button onClick={onVerifyOtp} className="w-full h-12 bg-[#D3AB50] font-medium text-[16px] cursor-pointer text-[#1E1F26] rounded-2xl flex items-center justify-center gap-2 transition-all shadow-xl shadow-[#D3AB50]/20 active:scale-[0.98]">
                    Verify & Continue <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="text-center">
                    <button onClick={() => setStep(1)} className="text-[#8F95A0] text-xs font-bold hover:text-[#1E1F26] transition-colors hover:underline">
                      Resend link or try another email
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 3: New Password */}
            {step === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-10"
              >
                <header className="space-y-3 text-center lg:text-left">
                  <h1 className="text-3xl lg:text-4xl font-normal text-[#1E1F26] leading-tight">
                    New Password
                  </h1>
                  <p className="text-[#8F95A0] font-medium text-sm leading-relaxed">
                    Please create a new, secure password for your Sommelière account.
                  </p>
                </header>

                <form className="space-y-6" onSubmit={passwordForm.handleSubmit(onPasswordSubmit)}>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#1E1F26] ml-1">New Password</label>
                    <div className="relative group">
                      <div className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-300 group-focus-within:text-[#D3AB50] transition-colors">
                        <Lock className="w-4 h-4" />
                      </div>
                      <input 
                        type={showPassword ? 'text' : 'password'}
                        placeholder="MIN. 6 CHARACTERS"
                        {...passwordForm.register('password')}
                        className="w-full h-14 bg-white border border-zinc-100 rounded-2xl pl-14 pr-12 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#D3AB50]/20 focus:border-[#D3AB50] transition-all shadow-sm"
                      />
                      <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-5 top-1/2 -translate-y-1/2 text-zinc-300 hover:text-[#1E1F26]">
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    {passwordForm.formState.errors.password && <p className="text-rose-500 text-[12px] font-bold ml-2">{passwordForm.formState.errors.password.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#1E1F26] ml-1">Confirm Password</label>
                    <div className="relative group">
                      <div className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-300 group-focus-within:text-[#D3AB50] transition-colors">
                        <Lock className="w-4 h-4" />
                      </div>
                      <input 
                        type={showConfirmPassword ? 'text' : 'password'}
                        placeholder="REPEAT PASSWORD"
                        {...passwordForm.register('confirmPassword')}
                        className="w-full h-14 bg-white border border-zinc-100 rounded-2xl pl-14 pr-12 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#D3AB50]/20 focus:border-[#D3AB50] transition-all shadow-sm"
                      />
                      <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-5 top-1/2 -translate-y-1/2 text-zinc-300 hover:text-[#1E1F26]">
                        {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    {passwordForm.formState.errors.confirmPassword && <p className="text-rose-500 text-[12px] font-bold ml-2">{passwordForm.formState.errors.confirmPassword.message}</p>}
                  </div>

                  <button type="submit" className="w-full h-12 bg-[#D3AB50] font-medium text-[16px] cursor-pointer text-[#1E1F26] rounded-2xl flex items-center justify-center gap-2 transition-all shadow-xl shadow-[#D3AB50]/20 active:scale-[0.98]">
                    Update Password <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              </motion.div>
            )}

          </AnimatePresence>
          
          {/* Back Home */}
          <div className="mt-12 text-center">
            <Link href="/" className="inline-flex items-center gap-2 text-zinc-400 text-xs font-bold hover:text-[#1E1F26] transition-colors group">
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Home
            </Link>
          </div>
        </div>
      </div>

      {/* Right Column: Branding (Synchronized) */}
      <div className="hidden lg:flex flex-col items-center justify-center bg-[#1E1F26] relative overflow-hidden p-20">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#D3AB50]/5 rounded-full -mr-48 -mt-48 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#D3AB50]/5 rounded-full -ml-48 -mb-48 blur-3xl" />

        <div className="max-w-md w-full text-center space-y-12 relative z-10">
           <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-[#D3AB50] shadow-2xl shadow-[#D3AB50]/20 transform hover:rotate-12 transition-transform cursor-pointer">
              <Wine className="w-10 h-10 text-[#1E1F26]" />
           </div>

           <div className="space-y-6">
              <h2 className="text-4xl lg:text-5xl font-normal text-white leading-tight">
                Discover Rare Spirits
              </h2>
              <p className="text-zinc-400 font-medium leading-relaxed">
                Join thousands of collectors accessing the world&apos;s most exclusive wine and spirits marketplace.
              </p>
           </div>

           <div className="space-y-6 text-left pt-8">
              {[
                { title: 'Verified Sellers', sub: 'All sellers are authenticated and vetted for quality' },
                { title: 'Secure Transactions', sub: 'Protected payments and guaranteed authenticity' },
                { title: 'Exclusive Access', sub: 'First access to rare vintages and limited releases' }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4 group">
                   <div className="w-6 h-6 rounded-full bg-[#D3AB50]/10 border border-[#D3AB50]/20 flex items-center justify-center shrink-0 mt-1 group-hover:bg-[#D3AB50] transition-colors">
                      <div className="w-2 h-2 rounded-full bg-[#D3AB50] group-hover:bg-[#1E1F26] transition-colors" />
                   </div>
                   <div className="space-y-1">
                      <h4 className="text-white font-bold text-sm uppercase tracking-widest">{item.title}</h4>
                      <p className="text-zinc-500 text-[13px] font-medium leading-relaxed">{item.sub}</p>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </div>

    </div>
  );
}
