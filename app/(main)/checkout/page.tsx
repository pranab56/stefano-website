'use client';

import { useState } from 'react';
import { ArrowLeft, Check, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

type CheckoutStep = 1 | 2 | 3 | 4;

const OrderSummary = () => (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 lg:sticky lg:top-32">
      <h3 className="text-[18px] text-[#2C2E33] font-normal mb-6 border-b border-gray-100/80 pb-6">Order Summary</h3>
      <div className="flex flex-col gap-4 mb-6 text-[13px]">
        <div className="flex justify-between items-center text-[#8F95A0]">
          <span>Subtotal</span>
          <span className="text-[#2C2E33] font-bold">$2,430</span>
        </div>
        <div className="flex justify-between items-center text-[#8F95A0]">
          <span>Shipping</span>
          <span className="text-[#2C2E33] font-bold">$25.00</span>
        </div>
        <div className="flex justify-between items-center text-[#8F95A0]">
          <span>Tax</span>
          <span className="text-[#2C2E33] font-bold">$194.40</span>
        </div>
      </div>
      <div className="flex justify-between items-center border-t border-gray-100/80 pt-5 mb-8">
        <span className="text-[#4A4D53] font-semibold text-[15px]">Total</span>
        <span className="text-[#2C2E33] font-bold text-[22px]">$2,649.40</span>
      </div>
      <div className="bg-[#F9FAFB] rounded-xl p-4 flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-[#8F95A0] shrink-0 mt-0.5" />
        <div className="flex flex-col gap-1">
          <span className="text-[12px] font-bold text-[#2C2E33]">Secure Checkout</span>
          <span className="text-[11px] text-[#8F95A0]">Your payment is encrypted and secure</span>
        </div>
      </div>
    </div>
  );

const StepIndicator = ({ step }: { step: CheckoutStep }) => {
    const progressWidth = ((step - 1) / 3) * 100;

    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-10 overflow-x-auto">
        <div className="w-full max-w-[800px] mx-auto relative px-5 md:px-12">
          {/* Progress Lines Layer */}
          <div className="absolute top-5 left-[calc(1.25rem+20px)] md:left-[calc(3rem+20px)] right-[calc(1.25rem+20px)] md:right-[calc(3rem+20px)] h-0.5 bg-gray-200">
            <div 
              className="h-full bg-[#D3AB50] transition-all duration-500 ease-in-out" 
              style={{ width: `${progressWidth}%` }} 
            />
          </div>
          
          {/* Circles Layer */}
          <div className="flex justify-between relative z-10">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex flex-col items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-[14px] transition-all duration-500 shadow-sm ${step >= s ? 'bg-[#D3AB50] text-[#2C2E33]' : 'bg-gray-200 text-[#8F95A0]'}`}>
                  {step > s ? <Check className="w-5 h-5" strokeWidth={3} /> : s}
                </div>
                <span className={`text-[12px] font-semibold whitespace-nowrap transition-colors duration-500 ${step >= s ? 'text-[#2C2E33]' : 'text-[#8F95A0]'}`}>
                  {s === 1 ? 'Shipping' : s === 2 ? 'Billing' : s === 3 ? 'Payment' : 'Review'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

export default function CheckoutPage() {
  const [step, setStep] = useState<CheckoutStep>(1);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateStep = () => {
    const newErrors: Record<string, string> = {};
    if (step === 1) {
      if (!formData.firstName) newErrors.firstName = 'Required';
      if (!formData.lastName) newErrors.lastName = 'Required';
      if (!formData.address) newErrors.address = 'Required';
      if (!formData.city) newErrors.city = 'Required';
      if (!formData.state) newErrors.state = 'Required';
      if (!formData.zipCode) newErrors.zipCode = 'Required';
    } else if (step === 3) {
      if (!formData.cardNumber) newErrors.cardNumber = 'Required';
      if (!formData.expiryDate) newErrors.expiryDate = 'Required';
      if (!formData.cvv) newErrors.cvv = 'Required';
      if (!formData.cardholderName) newErrors.cardholderName = 'Required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleContinue = () => {
    if (validateStep()) {
      if (step < 4) setStep((step + 1) as CheckoutStep);
    }
  };

  const handleBack = () => {
    if (step > 1) setStep((step - 1) as CheckoutStep);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  return (
    <main className="min-h-screen bg-[#FBF8F1] pt-28 pb-24 font-sans text-left">
      <div className="max-w-[1100px] mx-auto px-6 lg:px-8">
        <div className="mb-10">
          <Link href="/cart" className="inline-flex items-center gap-2 text-[#D3AB50] text-[13px] font-semibold hover:text-[#c29c48] transition-colors mb-4">
            <ArrowLeft className="w-4 h-4" /> Back to Cart
          </Link>
          <h1 className="text-[32px] text-[#2C2E33] font-normal mb-1">Checkout</h1>
          <p className="text-[#8F95A0] text-[15px]">Complete your purchase securely</p>
        </div>

        <StepIndicator step={step} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-10">
              
              {step === 1 && (
                <div className="flex flex-col gap-8">
                  <div className="flex items-center justify-between">
                    <h2 className="text-[20px] text-[#2C2E33] font-normal">Shipping Information</h2>
                    <div className="flex items-center gap-2">
                       <div className="w-4 h-4 rounded-sm border border-gray-300 bg-gray-100" />
                       <span className="text-[12px] text-[#8F95A0] font-medium">Default Address</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-medium text-[#8F95A0] uppercase tracking-widest mb-2 ml-1">First Name</label>
                      <input name="firstName" value={formData.firstName} onChange={handleChange} className={`w-full h-12 bg-gray-50 border ${errors.firstName ? 'border-red-400' : 'border-gray-100'} rounded-lg px-4 text-[14px] focus:outline-none focus:border-[#D3AB50]`} />
                      {errors.firstName && <span className="text-red-400 text-[10px] mt-1 ml-1">{errors.firstName}</span>}
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-[#8F95A0] uppercase tracking-widest mb-2 ml-1">Last Name</label>
                      <input name="lastName" value={formData.lastName} onChange={handleChange} className={`w-full h-12 bg-gray-50 border ${errors.lastName ? 'border-red-400' : 'border-gray-100'} rounded-lg px-4 text-[14px] focus:outline-none focus:border-[#D3AB50]`} />
                      {errors.lastName && <span className="text-red-400 text-[10px] mt-1 ml-1">{errors.lastName}</span>}
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-[#8F95A0] uppercase tracking-widest mb-2 ml-1">Address</label>
                    <input name="address" value={formData.address} onChange={handleChange} className={`w-full h-12 bg-gray-50 border ${errors.address ? 'border-red-400' : 'border-gray-100'} rounded-lg px-4 text-[14px] focus:outline-none focus:border-[#D3AB50]`} />
                    {errors.address && <span className="text-red-400 text-[10px] mt-1 ml-1">{errors.address}</span>}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[11px] font-medium text-[#8F95A0] uppercase tracking-widest mb-2 ml-1">City</label>
                      <input name="city" value={formData.city} onChange={handleChange} className={`w-full h-12 bg-gray-50 border ${errors.city ? 'border-red-400' : 'border-gray-100'} rounded-lg px-4 text-[14px] focus:outline-none focus:border-[#D3AB50]`} />
                      {errors.city && <span className="text-red-400 text-[10px] mt-1 ml-1">{errors.city}</span>}
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-[#8F95A0] uppercase tracking-widest mb-2 ml-1">State</label>
                      <input name="state" value={formData.state} onChange={handleChange} className={`w-full h-12 bg-gray-50 border ${errors.state ? 'border-red-400' : 'border-gray-100'} rounded-lg px-4 text-[14px] focus:outline-none focus:border-[#D3AB50]`} />
                      {errors.state && <span className="text-red-400 text-[10px] mt-1 ml-1">{errors.state}</span>}
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-[#8F95A0] uppercase tracking-widest mb-2 ml-1">Zip Code</label>
                      <input name="zipCode" value={formData.zipCode} onChange={handleChange} className={`w-full h-12 bg-gray-50 border ${errors.zipCode ? 'border-red-400' : 'border-gray-100'} rounded-lg px-4 text-[14px] focus:outline-none focus:border-[#D3AB50]`} />
                      {errors.zipCode && <span className="text-red-400 text-[10px] mt-1 ml-1">{errors.zipCode}</span>}
                    </div>
                  </div>
                  <button onClick={handleContinue} className="w-full bg-[#D3AB50] hover:bg-[#c29c48] text-[#2C2E33] font-bold py-3.5 rounded-lg transition-colors text-[14px]">Continue</button>
                </div>
              )}

              {step === 2 && (
                <div className="flex flex-col gap-8">
                  <h2 className="text-[20px] text-[#2C2E33] font-normal">Billing Information</h2>
                  <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                    <span className="text-[14px] text-[#4A4D53] font-medium">Same as shipping address</span>
                  </div>
                  <div className="flex gap-4 pt-4 border-t border-gray-100">
                    <button onClick={handleBack} className="flex-1 bg-white border border-gray-200 text-[#2C2E33] font-bold py-3.5 rounded-lg transition-colors text-[14px]">Back</button>
                    <button onClick={handleContinue} className="flex-1 bg-[#D3AB50] hover:bg-[#c29c48] text-[#2C2E33] font-bold py-3.5 rounded-lg transition-colors text-[14px]">Continue</button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="flex flex-col gap-8">
                  <h2 className="text-[20px] text-[#2C2E33] font-normal">Payment Details</h2>
                  <div className="bg-[#F9FAFB] border border-gray-200 rounded-xl p-4 flex items-center gap-3">
                    <ShieldCheck className="w-5 h-5 text-[#8F95A0]" />
                    <span className="text-[12px] text-[#8F95A0]">Your payment information is secure and encrypted</span>
                  </div>
                  <div className="flex flex-col gap-6">
                    <div>
                      <label className="block text-[11px] font-medium text-[#8F95A0] uppercase tracking-widest mb-2 ml-1">Card Number</label>
                      <div className="relative">
                        <input name="cardNumber" value={formData.cardNumber} onChange={handleChange} placeholder="1234 5678 9012 3456" className={`w-full h-12 bg-gray-50 border ${errors.cardNumber ? 'border-red-400' : 'border-gray-100'} rounded-lg px-4 text-[14px] focus:outline-none focus:border-[#D3AB50]`} />
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-4 bg-gray-300 rounded-sm" />
                      </div>
                      {errors.cardNumber && <span className="text-red-400 text-[10px] mt-1 ml-1">{errors.cardNumber}</span>}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-medium text-[#8F95A0] uppercase tracking-widest mb-2 ml-1">Expiry Date</label>
                        <input name="expiryDate" value={formData.expiryDate} onChange={handleChange} placeholder="MM/YY" className={`w-full h-12 bg-gray-50 border ${errors.expiryDate ? 'border-red-400' : 'border-gray-100'} rounded-lg px-4 text-[14px] focus:outline-none focus:border-[#D3AB50]`} />
                        {errors.expiryDate && <span className="text-red-400 text-[10px] mt-1 ml-1">{errors.expiryDate}</span>}
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-[#8F95A0] uppercase tracking-widest mb-2 ml-1">CVV</label>
                        <input name="cvv" value={formData.cvv} onChange={handleChange} placeholder="123" className={`w-full h-12 bg-gray-50 border ${errors.cvv ? 'border-red-400' : 'border-gray-100'} rounded-lg px-4 text-[14px] focus:outline-none focus:border-[#D3AB50]`} />
                        {errors.cvv && <span className="text-red-400 text-[10px] mt-1 ml-1">{errors.cvv}</span>}
                      </div>
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-[#8F95A0] uppercase tracking-widest mb-2 ml-1">Cardholder Name</label>
                      <input name="cardholderName" value={formData.cardholderName} onChange={handleChange} className={`w-full h-12 bg-gray-50 border ${errors.cardholderName ? 'border-red-400' : 'border-gray-100'} rounded-lg px-4 text-[14px] focus:outline-none focus:border-[#D3AB50]`} />
                      {errors.cardholderName && <span className="text-red-400 text-[10px] mt-1 ml-1">{errors.cardholderName}</span>}
                    </div>
                  </div>
                  <div className="flex gap-4 pt-4 border-t border-gray-100">
                    <button onClick={handleBack} className="flex-1 bg-white border border-gray-200 text-[#2C2E33] font-bold py-3.5 rounded-lg transition-colors text-[14px]">Back</button>
                    <button onClick={handleContinue} className="flex-1 bg-[#D3AB50] hover:bg-[#c29c48] text-[#2C2E33] font-bold py-3.5 rounded-lg transition-colors text-[14px]">Continue</button>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="flex flex-col gap-8">
                  <h2 className="text-[20px] text-[#2C2E33] font-normal">Review Order</h2>
                  <div className="flex flex-col gap-6">
                    <div className="flex flex-col gap-2">
                       <span className="text-[11px] font-bold text-[#8F95A0] uppercase tracking-widest">Shipping Address</span>
                       <div className="bg-[#FDF9F0] p-6 rounded-xl border border-[#F4E3BE] text-[14px] text-[#2C2E33] leading-relaxed">
                         {formData.firstName} {formData.lastName}<br />
                         {formData.address}<br />
                         {formData.city}, {formData.state} {formData.zipCode}
                       </div>
                    </div>
                    <div className="flex flex-col gap-2">
                       <span className="text-[11px] font-bold text-[#8F95A0] uppercase tracking-widest">Payment Method</span>
                       <div className="bg-[#FDF9F0] p-6 rounded-xl border border-[#F4E3BE] text-[14px] text-[#2C2E33]">
                         Card ending in {formData.cardNumber.slice(-4)}
                       </div>
                    </div>
                  </div>
                  <div className="flex gap-4 pt-4 border-t border-gray-100">
                    <button onClick={handleBack} className="flex-1 bg-white border border-gray-200 text-[#2C2E33] font-bold py-3.5 rounded-lg transition-colors text-[14px]">Back</button>
                    <button onClick={() => alert('Order Placed Successfully!')} className="flex-1 bg-[#D3AB50] hover:bg-[#c29c48] text-[#2C2E33] font-bold py-3.5 rounded-lg transition-colors text-[14px]">Place Order</button>
                  </div>
                </div>
              )}

            </div>
          </div>

          <div className="lg:col-span-1">
            <OrderSummary />
          </div>
        </div>
      </div>
    </main>
  );
}
