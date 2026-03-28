'use client';

import { Checkbox } from '@/components/ui/checkbox';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, ArrowRight, Lock, Mail, Wine } from 'lucide-react';
import Link from 'next/link';
import { Controller, useForm } from 'react-hook-form';
import * as z from 'zod';

const loginSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  remember: z.boolean().optional(),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      remember: false,
    },
  });

  const onSubmit = (data: LoginFormValues) => {
    console.log('Login Form Data:', data);
    // Handle login action here
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-[#FDFBF7]">

      {/* Left Column: Login Form */}
      <div className="flex flex-col items-center justify-center p-8 lg:p-20 relative min-h-screen">

        {/* Logo Section */}
        <div className="absolute top-12 left-8 lg:left-20 flex items-center gap-3 group cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-[#1E1F26] flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
            <Wine className="w-5 h-5 text-[#D3AB50]" />
          </div>
          <span className="text-xl font-bold text-[#1E1F26]">Sommelière</span>
        </div>

        <div className="w-full max-w-md space-y-10">
          <header className="space-y-3">
            <h1 className="text-3xl lg:text-4xl font-normal text-[#1E1F26]">
              Welcome Back
            </h1>
            <p className="text-[#8F95A0] font-medium text-sm">
              Sign in to access your collection
            </p>
          </header>

          <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>

            {/* Email Field */}
            <div className="space-y-2">
              <label className="text-sm font-medium  text-[#1E1F26] ml-1">
                Email Address
              </label>
              <div className="relative group">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-300 group-focus-within:text-[#D3AB50] transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  placeholder="you@example.com"
                  {...register('email')}
                  className="w-full h-14 bg-white border border-zinc-100 rounded-2xl pl-14 pr-6 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#D3AB50]/20 focus:border-[#D3AB50] transition-all shadow-sm"
                />
              </div>
              {errors.email && <p className="text-rose-500 text-[12px] font-bold ml-2">{errors.email.message}</p>}
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label className="text-sm font-medium  text-[#1E1F26] ml-1">
                Password
              </label>
              <div className="relative group">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-300 group-focus-within:text-[#D3AB50] transition-colors">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type="password"
                  placeholder="........"
                  {...register('password')}
                  className="w-full h-14 bg-white border border-zinc-100 rounded-2xl pl-14 pr-6 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#D3AB50]/20 focus:border-[#D3AB50] transition-all shadow-sm"
                />
              </div>
              {errors.password && <p className="text-rose-500 text-[12px] font-bold ml-2">{errors.password.message}</p>}
            </div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-3 group cursor-pointer">
                <Controller
                  name="remember"
                  control={control}
                  render={({ field }) => (
                    <Checkbox
                      id="remember"
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      className="border-zinc-200 data-[state=checked]:bg-[#D3AB50] data-[state=checked]:border-[#D3AB50]"
                    />
                  )}
                />
                <label
                  htmlFor="remember"
                  className="text-xs font-bold text-[#8F95A0] group-hover:text-[#1E1F26] transition-colors cursor-pointer"
                >
                  Remember me
                </label>
              </div>
              <Link href="/forgot-password" className="text-xs font-black text-[#D3AB50] hover:underline">
                Forgot password?
              </Link>
            </div>

            <button type="submit" className="w-full h-12 bg-[#D3AB50] font-medium text-[16px] cursor-pointer text-base hover:bg-[#c29c48] text-[#1E1F26] text-xs rounded-2xl flex items-center justify-center gap-2 transition-all shadow-xl shadow-[#D3AB50]/20 active:scale-[0.98]">
              Sign In <ArrowRight className="w-4 h-4" />
            </button>

            <div className="text-center pt-4">
              <p className="text-sm font-medium text-[#8F95A0]">
                Don&apos;t have an account? <Link href="/register" className="text-[#D3AB50] font-bold hover:underline">Sign Up</Link>
              </p>
            </div>
          </form>

          {/* Back Home */}
          <div className="pt-8 text-center">
            <Link href="/" className="inline-flex items-center gap-2 text-zinc-400 text-xs font-bold hover:text-[#1E1F26] transition-colors group">
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Home
            </Link>
          </div>
        </div>
      </div>

      {/* Right Column: Branding */}
      <div className="hidden lg:flex flex-col items-center justify-center bg-[#1E1F26] relative overflow-hidden p-20">

        {/* Background Accents */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#D3AB50]/5 rounded-full -mr-48 -mt-48 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#D3AB50]/5 rounded-full -ml-48 -mb-48 blur-3xl" />

        <div className="max-w-md w-full text-center space-y-12 relative z-10">

          {/* Center Icon */}
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-[#D3AB50] shadow-2xl shadow-[#D3AB50]/20 transform hover:rotate-12 transition-transform cursor-pointer">
            <Wine className="w-10 h-10 text-[#1E1F26]" />
          </div>

          <div className="space-y-6">
            <h2 className="text-4xl lg:text-5xl font-normal text-white ">
              Discover Rare Spirits
            </h2>
            <p className="text-zinc-400 font-medium">
              Join thousands of collectors accessing the world&apos;s most exclusive wine and spirits marketplace.
            </p>
          </div>

          {/* Features List */}
          <div className="space-y-6 text-left pt-8">
            {[
              { title: 'Verified Sellers', sub: 'All sellers are authenticated and vetted for quality' },
              { title: 'Secure Transactions', sub: 'Protected payments and guaranteed authenticity' },
              { title: 'Exclusive Access', sub: 'First access to rare vintages and limited releases' }
            ].map((item, idx) => (
              <div key={idx} className="flex gap-4 group">
                <div className="w-6 h-6 rounded-full bg-[#D3AB50]/10 border border-[#D3AB50]/20 flex items-center justify-center shrink-0 mt-1 group-hover:bg-[#D3AB50] transition-colors duration-500">
                  <div className="w-2 h-2 rounded-full bg-[#D3AB50] group-hover:bg-[#1E1F26] transition-colors" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-white font-bold text-sm uppercase tracking-widest">{item.title}</h4>
                  <p className="text-zinc-500 text-[13px] font-medium">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
