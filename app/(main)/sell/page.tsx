'use client';

import { useState } from 'react';
import { Store, Shield, Check, Upload, Info, FileText, X, CheckCircle2 } from 'lucide-react';

type SellerType = 'private' | 'certified';

export default function SellPage() {
  const [sellerType, setSellerType] = useState<SellerType>('private');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    postalCode: '',
    taxCode: '',
    iban: '',
    declaration: false,
  });

  // File Uploads State
  const [frontDoc, setFrontDoc] = useState<File | null>(null);
  const [backDoc, setBackDoc] = useState<File | null>(null);

  // Errors State
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, side: 'front' | 'back') => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 5 * 1024 * 1024) {
        setErrors(prev => ({ ...prev, [`${side}Doc`]: 'File must be under 5MB' }));
        return;
      }
      if (side === 'front') setFrontDoc(file);
      else setBackDoc(file);
      
      if (errors[`${side}Doc`]) {
        setErrors(prev => ({ ...prev, [`${side}Doc`]: '' }));
      }
    }
  };

  const removeFile = (side: 'front' | 'back') => {
    if (side === 'front') setFrontDoc(null);
    else setBackDoc(null);
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.firstName.trim()) newErrors.firstName = 'First Name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email Address is required';
    else if (!emailRegex.test(formData.email)) newErrors.email = 'Enter a valid email';
    if (!formData.phone.trim()) newErrors.phone = 'Phone Number is required';
    
    if (!formData.street.trim()) newErrors.street = 'Street Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.state.trim()) newErrors.state = 'State/Province is required';
    if (!formData.postalCode.trim()) newErrors.postalCode = 'Postal Code is required';

    if (!formData.taxCode.trim()) newErrors.taxCode = 'Tax Code is required';
    
    if (!frontDoc) newErrors.frontDoc = 'Front of Identity Document is required';
    if (!backDoc) newErrors.backDoc = 'Back of Identity Document is required';

    if (!formData.iban.trim()) newErrors.iban = 'Personal IBAN is required';
    if (!formData.declaration) newErrors.declaration = 'You must declare an occasional sale';

    setErrors(newErrors);
    
    // Smooth scroll to first error visually
    if (Object.keys(newErrors).length > 0) {
      window.scrollTo({ top: window.scrollY - 100, behavior: 'smooth' });
    }

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      // Form matches criteria, "simulate API request"
      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (isSubmitted) {
    return (
      <main className="min-h-screen bg-[#FBF8F1] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-6">
          <CheckCircle2 className="w-8 h-8 text-green-600" />
        </div>
        <h1 className="text-3xl text-[#2C2E33] mb-4">Application Submitted!</h1>
        <p className="text-[#8F95A0] text-sm max-w-md">Thank you for completely providing your information. Our team will review your application and get back to you within 2-3 business days.</p>
        <button onClick={() => window.location.href = '/'} className="mt-8 bg-[#D3AB50] hover:bg-[#c29c48] text-[#2C2E33] font-bold py-3 px-8 rounded-lg shadow-sm">
          Return to Home
        </button>
      </main>
    );
  }

  return (
    <main className="flex flex-col min-h-screen bg-[#FBF8F1] font-sans">
      
      {/* Hero Header */}
      <section className="bg-[#2C2E33] pt-32 pb-24 px-6 text-center shadow-sm z-10">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full border border-[#D3AB50]/30 mb-6 bg-[#D3AB50]/5">
          <Store className="w-6 h-6 text-[#D3AB50]" />
        </div>
        <h1 className="text-3xl md:text-4xl text-white font-normal tracking-tight mb-4">Become a Seller</h1>
        <p className="text-[#8F95A0] text-[15px] font-medium max-w-sm mx-auto">Join our marketplace and start selling premium spirits to collectors worldwide</p>
      </section>

      {/* Main Content Body */}
      <section className="pb-32 px-4 md:px-6 relative">
        <div className="max-w-[760px] mx-auto -mt-8">
          
          {/* Seller Type Selection */}
          <div className="mb-12">
            <h2 className="text-center text-[17px] text-[#2C2E33] font-medium mb-6 pt-12">Choose Your Seller Type</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
              {/* Private Seller Card */}
              <div 
                onClick={() => setSellerType('private')}
                className={`relative rounded-xl p-6 cursor-pointer transition-all duration-200 border-2 ${sellerType === 'private' ? 'bg-[#FDF9F0] border-[#D3AB50] shadow-sm' : 'bg-white border-transparent shadow-[0_2px_15px_-3px_rgba(0,0,0,0.05)] hover:border-[#D3AB50]/30'}`}
              >
                {sellerType === 'private' && (
                  <div className="absolute top-4 right-4 text-[#D3AB50]">
                    <CheckCircle2 className="w-5 h-5" fill="currentColor" stroke="white" />
                  </div>
                )}
                <div className="w-10 h-10 rounded-lg bg-[#D3AB50]/10 flex items-center justify-center mb-5">
                  <Store className="w-5 h-5 text-[#D3AB50]" />
                </div>
                <h3 className="text-[16px] text-[#2C2E33] font-bold mb-1.5">Private Seller</h3>
                <p className="text-[12px] text-[#8F95A0] mb-5">Sell your personal collection occasionally</p>
                <ul className="flex flex-col gap-2">
                  <li className="text-[11px] text-[#4A4D53] flex items-center gap-2"><span className="w-1 h-1 bg-[#D3AB50] rounded-full shrink-0" /> Max 10 active listings</li>
                  <li className="text-[11px] text-[#4A4D53] flex items-center gap-2"><span className="w-1 h-1 bg-[#D3AB50] rounded-full shrink-0" /> No business license required</li>
                  <li className="text-[11px] text-[#4A4D53] flex items-center gap-2"><span className="w-1 h-1 bg-[#D3AB50] rounded-full shrink-0" /> Simple registration</li>
                  <li className="text-[11px] text-[#4A4D53] flex items-center gap-2"><span className="w-1 h-1 bg-[#D3AB50] rounded-full shrink-0" /> Personal IBAN payment</li>
                </ul>
              </div>

              {/* Certified Seller Card */}
              <div 
                onClick={() => setSellerType('certified')}
                className={`relative rounded-xl p-6 cursor-pointer transition-all duration-200 border-2 ${sellerType === 'certified' ? 'bg-[#FDF9F0] border-[#D3AB50] shadow-sm' : 'bg-white border-transparent shadow-[0_2px_15px_-3px_rgba(0,0,0,0.05)] hover:border-[#D3AB50]/30'}`}
              >
                {sellerType === 'certified' && (
                  <div className="absolute top-4 right-4 text-[#D3AB50]">
                    <CheckCircle2 className="w-5 h-5" fill="currentColor" stroke="white" />
                  </div>
                )}
                <div className="w-10 h-10 rounded-lg bg-[#D3AB50]/10 flex items-center justify-center mb-5">
                  <Shield className="w-5 h-5 text-[#D3AB50]" />
                </div>
                <h3 className="text-[16px] text-[#2C2E33] font-bold mb-1.5">Certified Seller (PRO)</h3>
                <p className="text-[12px] text-[#8F95A0] mb-5">Professional seller with verified credentials</p>
                <ul className="flex flex-col gap-2">
                  <li className="text-[11px] text-[#4A4D53] flex items-center gap-2"><span className="w-1 h-1 bg-gray-400 rounded-full shrink-0" /> Unlimited listings</li>
                  <li className="text-[11px] text-[#4A4D53] flex items-center gap-2"><span className="w-1 h-1 bg-gray-400 rounded-full shrink-0" /> Verified badge on profile</li>
                  <li className="text-[11px] text-[#4A4D53] flex items-center gap-2"><span className="w-1 h-1 bg-gray-400 rounded-full shrink-0" /> Priority in search results</li>
                  <li className="text-[11px] text-[#4A4D53] flex items-center gap-2"><span className="w-1 h-1 bg-gray-400 rounded-full shrink-0" /> Business IBAN payment</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Registration Form */}
          <form className="bg-white rounded-2xl shadow-[0_5px_30px_-10px_rgba(0,0,0,0.05)] p-6 md:p-10 border border-gray-100" onSubmit={handleSubmit}>
            <h3 className="text-[18px] text-[#2C2E33] font-normal mb-8 border-b border-gray-100 pb-5">
              {sellerType === 'private' ? 'Private Seller Registration' : 'Certified Seller Registration'}
            </h3>

            {/* Step 1: Personal Information */}
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-[22px] h-[22px] rounded-full bg-[#D3AB50] flex items-center justify-center text-[#2C2E33] text-[11px] font-bold shrink-0">1</div>
                <h4 className="text-[14px] font-bold text-[#2C2E33]">Personal Information</h4>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-medium text-[#4A4D53] mb-1.5 ml-1">First Name *</label>
                    <input 
                      name="firstName" value={formData.firstName} onChange={handleInputChange}
                      className={`w-full h-[42px] bg-[#F9FAFB] border ${errors.firstName ? 'border-red-400 focus:border-red-500' : 'border-gray-200 focus:border-[#D3AB50]'} rounded-lg px-4 text-[13px] text-[#2C2E33] focus:outline-none focus:ring-1 ${errors.firstName ? 'focus:ring-red-500' : 'focus:ring-[#D3AB50]'} transition-colors`} 
                    />
                    {errors.firstName && <span className="text-[10px] text-red-500 mt-1 ml-1">{errors.firstName}</span>}
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-[#4A4D53] mb-1.5 ml-1">Last Name *</label>
                    <input 
                      name="lastName" value={formData.lastName} onChange={handleInputChange}
                      className={`w-full h-[42px] bg-[#F9FAFB] border ${errors.lastName ? 'border-red-400 focus:border-red-500' : 'border-gray-200 focus:border-[#D3AB50]'} rounded-lg px-4 text-[13px] text-[#2C2E33] focus:outline-none focus:ring-1 ${errors.lastName ? 'focus:ring-red-500' : 'focus:ring-[#D3AB50]'} transition-colors`} 
                    />
                    {errors.lastName && <span className="text-[10px] text-red-500 mt-1 ml-1">{errors.lastName}</span>}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-[#4A4D53] mb-1.5 ml-1">Email Address *</label>
                  <input 
                    name="email" type="email" value={formData.email} onChange={handleInputChange}
                    className={`w-full h-[42px] bg-[#F9FAFB] border ${errors.email ? 'border-red-400 focus:border-red-500' : 'border-gray-200 focus:border-[#D3AB50]'} rounded-lg px-4 text-[13px] text-[#2C2E33] focus:outline-none focus:ring-1 ${errors.email ? 'focus:ring-red-500' : 'focus:ring-[#D3AB50]'} transition-colors`} 
                  />
                  {errors.email && <span className="text-[10px] text-red-500 mt-1 ml-1">{errors.email}</span>}
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-[#4A4D53] mb-1.5 ml-1">Phone Number *</label>
                  <input 
                    name="phone" type="tel" value={formData.phone} onChange={handleInputChange}
                    className={`w-full h-[42px] bg-[#F9FAFB] border ${errors.phone ? 'border-red-400 focus:border-red-500' : 'border-gray-200 focus:border-[#D3AB50]'} rounded-lg px-4 text-[13px] text-[#2C2E33] focus:outline-none focus:ring-1 ${errors.phone ? 'focus:ring-red-500' : 'focus:ring-[#D3AB50]'} transition-colors`} 
                  />
                  {errors.phone && <span className="text-[10px] text-red-500 mt-1 ml-1">{errors.phone}</span>}
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-[#4A4D53] mb-1.5 ml-1">Shipping Address *</label>
                  <input 
                    name="street" placeholder="Street address" value={formData.street} onChange={handleInputChange}
                    className={`w-full h-[42px] mb-3 bg-[#F9FAFB] border ${errors.street ? 'border-red-400 focus:border-red-500' : 'border-gray-200 focus:border-[#D3AB50]'} rounded-lg px-4 text-[13px] text-[#2C2E33] focus:outline-none focus:ring-1 ${errors.street ? 'focus:ring-red-500' : 'focus:ring-[#D3AB50]'} transition-colors placeholder:text-[#A8AFB9]`} 
                  />
                  {errors.street && <span className="text-[10px] text-red-500 -mt-2 mb-2 ml-1 block">{errors.street}</span>}
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <input 
                        name="city" placeholder="City" value={formData.city} onChange={handleInputChange}
                        className={`w-full h-[42px] bg-[#F9FAFB] border ${errors.city ? 'border-red-400' : 'border-gray-200 focus:border-[#D3AB50]'} rounded-lg px-4 text-[13px] text-[#2C2E33] focus:outline-none focus:ring-1 transition-colors placeholder:text-[#A8AFB9]`} 
                      />
                      {errors.city && <span className="text-[10px] text-red-500 mt-1 ml-1 block">{errors.city}</span>}
                    </div>
                    <div>
                      <input 
                        name="state" placeholder="State/Province" value={formData.state} onChange={handleInputChange}
                        className={`w-full h-[42px] bg-[#F9FAFB] border ${errors.state ? 'border-red-400' : 'border-gray-200 focus:border-[#D3AB50]'} rounded-lg px-4 text-[13px] text-[#2C2E33] focus:outline-none focus:ring-1 transition-colors placeholder:text-[#A8AFB9]`} 
                      />
                      {errors.state && <span className="text-[10px] text-red-500 mt-1 ml-1 block">{errors.state}</span>}
                    </div>
                    <div>
                      <input 
                        name="postalCode" placeholder="Postal Code" value={formData.postalCode} onChange={handleInputChange}
                        className={`w-full h-[42px] bg-[#F9FAFB] border ${errors.postalCode ? 'border-red-400' : 'border-gray-200 focus:border-[#D3AB50]'} rounded-lg px-4 text-[13px] text-[#2C2E33] focus:outline-none focus:ring-1 transition-colors placeholder:text-[#A8AFB9]`} 
                      />
                      {errors.postalCode && <span className="text-[10px] text-red-500 mt-1 ml-1 block">{errors.postalCode}</span>}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2: Tax & Identity Verification */}
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-[22px] h-[22px] rounded-full bg-[#D3AB50] flex items-center justify-center text-[#2C2E33] text-[11px] font-bold shrink-0">2</div>
                <h4 className="text-[14px] font-bold text-[#2C2E33]">Tax & Identity Verification</h4>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-[11px] font-medium text-[#4A4D53] mb-1.5 ml-1">Tax Code *</label>
                  <input 
                    name="taxCode" placeholder="For payment tracking" value={formData.taxCode} onChange={handleInputChange}
                    className={`w-full h-[42px] bg-[#F9FAFB] border ${errors.taxCode ? 'border-red-400 focus:border-red-500' : 'border-gray-200 focus:border-[#D3AB50]'} rounded-lg px-4 text-[13px] text-[#2C2E33] focus:outline-none focus:ring-1 ${errors.taxCode ? 'focus:ring-red-500' : 'focus:ring-[#D3AB50]'} transition-colors placeholder:text-[#A8AFB9]`} 
                  />
                  {errors.taxCode && <span className="text-[10px] text-red-500 mt-1 ml-1">{errors.taxCode}</span>}
                </div>

                {/* File Upload: Front */}
                <div>
                  <label className="block text-[11px] font-medium text-[#4A4D53] mb-1.5 ml-1">Identity Document (Front) *</label>
                  {frontDoc ? (
                    <div className="border border-green-200 bg-green-50 rounded-lg p-4 flex items-center justify-between">
                       <div className="flex items-center gap-3 overflow-hidden">
                         <div className="p-2 bg-white rounded shadow-sm shrink-0">
                           <FileText className="w-5 h-5 text-green-600" />
                         </div>
                         <div className="truncate text-sm font-medium text-[#2C2E33]">{frontDoc.name}</div>
                       </div>
                       <button type="button" onClick={() => removeFile('front')} className="p-2 hover:bg-green-100 rounded-full text-green-700 transition-colors">
                         <X className="w-4 h-4" />
                       </button>
                    </div>
                  ) : (
                    <div className={`border border-dashed ${errors.frontDoc ? 'border-red-400 bg-red-50' : 'border-gray-300 hover:bg-gray-50 bg-transparent'} rounded-xl p-8 flex flex-col items-center justify-center text-center transition-colors cursor-pointer relative`}>
                      <input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" accept=".pdf,.png,.jpg,.jpeg" onChange={(e) => handleFileChange(e, 'front')} />
                      <Upload className={`w-6 h-6 mb-3 ${errors.frontDoc ? 'text-red-400' : 'text-gray-400'}`} strokeWidth={1.5} />
                      <span className={`text-[12px] font-medium ${errors.frontDoc ? 'text-red-500' : 'text-[#4A4D53]'}`}>Click to upload or drag and drop</span>
                      <span className="text-[10px] text-[#8F95A0] mt-1.5">PDF, PNG, JPG (max 5MB)</span>
                    </div>
                  )}
                  {errors.frontDoc && <span className="text-[10px] text-red-500 mt-1 ml-1">{errors.frontDoc}</span>}
                </div>

                {/* File Upload: Back */}
                <div>
                  <label className="block text-[11px] font-medium text-[#4A4D53] mb-1.5 ml-1">Identity Document (Back) *</label>
                  {backDoc ? (
                    <div className="border border-green-200 bg-green-50 rounded-lg p-4 flex items-center justify-between">
                       <div className="flex items-center gap-3 overflow-hidden">
                         <div className="p-2 bg-white rounded shadow-sm shrink-0">
                           <FileText className="w-5 h-5 text-green-600" />
                         </div>
                         <div className="truncate text-sm font-medium text-[#2C2E33]">{backDoc.name}</div>
                       </div>
                       <button type="button" onClick={() => removeFile('back')} className="p-2 hover:bg-green-100 rounded-full text-green-700 transition-colors">
                         <X className="w-4 h-4" />
                       </button>
                    </div>
                  ) : (
                    <div className={`border border-dashed ${errors.backDoc ? 'border-red-400 bg-red-50' : 'border-gray-300 hover:bg-gray-50 bg-transparent'} rounded-xl p-8 flex flex-col items-center justify-center text-center transition-colors cursor-pointer relative`}>
                      <input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" accept=".pdf,.png,.jpg,.jpeg" onChange={(e) => handleFileChange(e, 'back')} />
                      <Upload className={`w-6 h-6 mb-3 ${errors.backDoc ? 'text-red-400' : 'text-gray-400'}`} strokeWidth={1.5} />
                      <span className={`text-[12px] font-medium ${errors.backDoc ? 'text-red-500' : 'text-[#4A4D53]'}`}>Click to upload or drag and drop</span>
                      <span className="text-[10px] text-[#8F95A0] mt-1.5">PDF, PNG, JPG (max 5MB)</span>
                    </div>
                  )}
                  {errors.backDoc && <span className="text-[10px] text-red-500 mt-1 ml-1">{errors.backDoc}</span>}
                </div>
              </div>
            </div>

            {/* Step 3: Payment & Declaration */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-[22px] h-[22px] rounded-full bg-[#D3AB50] flex items-center justify-center text-[#2C2E33] text-[11px] font-bold shrink-0">3</div>
                <h4 className="text-[14px] font-bold text-[#2C2E33]">Payment & Declaration</h4>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-[11px] font-medium text-[#4A4D53] mb-1.5 ml-1">Personal IBAN *</label>
                  <input 
                    name="iban" placeholder="IT00 0000 0000 0000 0000 0000 000" value={formData.iban} onChange={handleInputChange}
                    className={`w-full h-[42px] bg-[#F9FAFB] border ${errors.iban ? 'border-red-400 focus:border-red-500' : 'border-gray-200 focus:border-[#D3AB50]'} rounded-lg px-4 text-[13px] text-[#2C2E33] focus:outline-none focus:ring-1 ${errors.iban ? 'focus:ring-red-500' : 'focus:ring-[#D3AB50]'} transition-colors placeholder:text-[#A8AFB9]`} 
                  />
                  {errors.iban && <span className="text-[10px] text-red-500 mt-1 ml-1">{errors.iban}</span>}
                </div>

                <div 
                  onClick={() => {
                    setFormData(p => ({...p, declaration: !p.declaration}));
                    if (errors.declaration) setErrors(prev => ({...prev, declaration: ''}));
                  }}
                  className={`p-5 rounded-xl border cursor-pointer transition-colors ${formData.declaration ? 'border-[#D3AB50] bg-[#D3AB50]/5' : 'border-gray-100 bg-[#F9FAFB] hover:bg-gray-50'} flex gap-4 ${errors.declaration && !formData.declaration ? '!border-red-400 !bg-red-50' : ''}`}
                >
                  <div className="mt-0.5">
                    <div className={`w-[18px] h-[18px] rounded-[5px] border flex items-center justify-center transition-colors ${formData.declaration ? 'bg-[#D3AB50] border-[#D3AB50]' : errors.declaration ? 'border-red-400 bg-white' : 'border-gray-300 bg-white'}`}>
                      {formData.declaration && <Check strokeWidth={3} className="w-3.5 h-3.5 text-white" />}
                    </div>
                  </div>
                  <div>
                    <h5 className="text-[13px] text-[#2C2E33] font-semibold mb-1 leading-none pt-[1px]">{sellerType === 'certified' ? 'Commercial Sale Declaration *' : 'Occasional Sale Declaration *'}</h5>
                    <p className="text-[11px] text-[#8F95A0] leading-snug">
                      {sellerType === 'certified' ? 'I declare that I am operating as a registered business entity.' : 'I declare that this sale does not constitute a regular commercial activity and is an occasional transaction.'}
                    </p>
                  </div>
                </div>
                {errors.declaration && <span className="text-[10px] text-red-500 -mt-2 ml-1 block">{errors.declaration}</span>}

                {/* Info Notice */}
                {sellerType === 'private' && (
                  <div className="bg-[#FFFDF3] border border-[#F4E3BE] rounded-xl p-4 flex gap-3 mt-8">
                    <Info className="w-4 h-4 text-[#D3AB50] shrink-0 mt-0.5" />
                    <div className="flex flex-col gap-0.5">
                       <h6 className="text-[12px] font-bold text-[#8B6E32]">Listing Limitation</h6>
                       <p className="text-[12px] text-[#8B6E32]/80 leading-snug">Private sellers are limited to a maximum of 10 active listings to ensure marketplace quality.</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Submit */}
            <div className="mt-10">
              <button type="submit" className="w-full bg-[#D3AB50] hover:bg-[#c29c48] text-[#2C2E33] font-bold text-[14px] py-[14px] rounded-lg transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-[#D3AB50] focus:ring-offset-2">
                Submit Application
              </button>
              <p className="text-center text-[10px] text-[#8F95A0] mt-4 font-medium tracking-wide">
                Your application will be reviewed within 2-3 business days
              </p>
            </div>
            
          </form>
        </div>
      </section>

    </main>
  );
}