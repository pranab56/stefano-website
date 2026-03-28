"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
  AlertCircle
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name) newErrors.name = "Full Name is required";
    if (!formData.email) newErrors.email = "Email Address is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email is invalid";
    if (!formData.phone) newErrors.phone = "Phone Number is required";
    if (!formData.subject) newErrors.subject = "Subject is required";
    if (!formData.message) newErrors.message = "Message is required";
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setIsSubmitting(true);
      // Simulate API call
      setTimeout(() => {
        alert("Message sent successfully!");
        setIsSubmitting(false);
        setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
        setErrors({});
      }, 1500);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7]">
      {/* Header Section */}
      <header className="bg-[#1E1F26] py-24 px-6 text-center pt-40">
        <div className="max-w-3xl mx-auto space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold text-white font-sans tracking-tight">Get in Touch</h1>
          <p className="text-zinc-400 text-base md:text-base font-medium leading-relaxed">
            Have questions? We&apos;re here to help. Reach out to our team and we&apos;ll get back to you within 24 hours.
          </p>
        </div>
      </header>

      <div className="container mx-auto px-6 mt-10 pb-24 grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Left Column: Contact Form */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-zinc-100 p-10 h-fit space-y-8">
          <h2 className="text-2xl font-bold text-zinc-900 font-sans">Send Us a Message</h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[13px] font-bold text-zinc-500 uppercase tracking-widest ml-1">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  className={cn(
                    "w-full h-12 px-6 bg-[#FAF9F6] border rounded-xl text-sm font-medium focus:outline-none transition-all text-zinc-700",
                    errors.name ? "border-rose-500 ring-1 ring-rose-500/10" : "border-zinc-100 focus:ring-2 focus:ring-[#D3AB50]/10 focus:border-[#D3AB50]"
                  )}
                />
                {errors.name && (
                  <p className="text-[11px] font-bold text-rose-500 ml-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.name}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <label className="text-[13px] font-bold text-zinc-500 uppercase tracking-widest ml-1">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className={cn(
                    "w-full h-12 px-6 bg-[#FAF9F6] border rounded-xl text-sm font-medium focus:outline-none transition-all text-zinc-700",
                    errors.email ? "border-rose-500 ring-1 ring-rose-500/10" : "border-zinc-100 focus:ring-2 focus:ring-[#D3AB50]/10 focus:border-[#D3AB50]"
                  )}
                />
                {errors.email && (
                  <p className="text-[11px] font-bold text-rose-500 ml-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[13px] font-bold text-zinc-500 uppercase tracking-widest ml-1">Phone Number *</label>
                <input
                  type="text"
                  name="phone"
                  placeholder="+1 (555) 000-0000"
                  value={formData.phone}
                  onChange={handleChange}
                  className={cn(
                    "w-full h-12 px-6 bg-[#FAF9F6] border rounded-xl text-sm font-medium focus:outline-none transition-all text-zinc-700",
                    errors.phone ? "border-rose-500 ring-1 ring-rose-500/10" : "border-zinc-100 focus:ring-2 focus:ring-[#D3AB50]/10 focus:border-[#D3AB50]"
                  )}
                />
                {errors.phone && (
                  <p className="text-[11px] font-bold text-rose-500 ml-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.phone}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <label className="text-[13px] font-bold text-zinc-500 uppercase tracking-widest ml-1">Subject *</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className={cn(
                    "w-full h-12 px-6 bg-[#FAF9F6] border rounded-xl text-sm font-medium focus:outline-none transition-all text-zinc-700",
                    errors.subject ? "border-rose-500 ring-1 ring-rose-500/10" : "border-zinc-100 focus:ring-2 focus:ring-[#D3AB50]/10 focus:border-[#D3AB50]"
                  )}
                />
                {errors.subject && (
                  <p className="text-[11px] font-bold text-rose-500 ml-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.subject}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[13px] font-bold text-zinc-500 uppercase tracking-widest ml-1">Message *</label>
              <textarea
                rows={6}
                name="message"
                placeholder="Tell us how we can help you..."
                value={formData.message}
                onChange={handleChange}
                className={cn(
                  "w-full p-6 bg-[#FAF9F6] border rounded-xl text-sm font-medium focus:outline-none transition-all text-zinc-700 resize-none",
                  errors.message ? "border-rose-500 ring-1 ring-rose-500/10" : "border-zinc-100 focus:ring-2 focus:ring-[#D3AB50]/10 focus:border-[#D3AB50]"
                )}
              />
              {errors.message && (
                <p className="text-[11px] font-bold text-rose-500 ml-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {errors.message}
                </p>
              )}
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="flex items-center cursor-pointer gap-2 px-8 py-4 bg-[#D3AB50] text-white rounded-xl text-sm font-bold shadow-lg shadow-[#D3AB50]/20 hover:brightness-110 active:scale-95 transition-all w-fit disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                "Sending..."
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Send Message
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right Column: Info & Departments */}
        <div className="space-y-8">
          {/* Contact Info Card */}
          <div className="bg-white rounded-lg shadow-sm border border-zinc-100 p-5 space-y-8">
            <h2 className="text-xl font-bold text-zinc-900 font-sans">Contact Information</h2>

            <div className="space-y-8">
              <div className="flex gap-4 group cursor-pointer">
                <div className="w-10 h-10 bg-[#FCFBF8] border border-[#D3AB50]/10 rounded-lg flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <Mail className="w-4 h-4 text-[#D3AB50]" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1 leading-none">Email Us</p>
                  <p className="text-sm font-bold text-zinc-800">support@sommelliere.com</p>
                </div>
              </div>

              <div className="flex gap-4 group cursor-pointer">
                <div className="w-10 h-10 bg-[#FCFBF8] border border-[#D3AB50]/10 rounded-lg flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <Phone className="w-4 h-4 text-[#D3AB50]" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1 leading-none">Call Us</p>
                  <p className="text-sm font-bold text-zinc-800">+1 (555) 123-4567</p>
                </div>
              </div>

              <div className="flex gap-4 group cursor-pointer">
                <div className="w-10 h-10 bg-[#FCFBF8] border border-[#D3AB50]/10 rounded-lg flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <MapPin className="w-4 h-4 text-[#D3AB50]" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1 leading-none">Visit Us</p>
                  <p className="text-sm font-bold text-zinc-800">742 Park Avenue, New York, NY 10021</p>
                </div>
              </div>

              <div className="flex gap-4 group cursor-pointer border-t border-zinc-50 pt-8">
                <div className="w-10 h-10 bg-[#FCFBF8] border border-[#D3AB50]/10 rounded-lg flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4 text-[#D3AB50]" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1 leading-none">Business Hours</p>
                  <p className="text-sm font-bold text-zinc-800">Mon-Fri: 9AM-6PM EST</p>
                </div>
              </div>
            </div>
          </div>

          {/* Departments Card */}
          <div className="bg-[#1E1F26] rounded-lg p-5 space-y-5">
            <h2 className="text-xl font-bold text-white font-sans">Departments</h2>

            <div className="space-y-5">
              <div className="space-y-2">
                <h3 className="text-[#D3AB50] font-bold text-sm">General Inquiries</h3>
                <p className="text-white font-bold text-sm leading-none">info@sommelliere.com</p>
                <p className="text-zinc-500 text-[10px] font-bold">Questions about our platform and services</p>
              </div>

              <div className="space-y-2 border-t border-white/5 pt-5">
                <h3 className="text-[#D3AB50] font-bold text-sm">Sales & Partnerships</h3>
                <p className="text-white font-bold text-sm leading-none">sales@sommelliere.com</p>
                <p className="text-zinc-500 text-[10px] font-bold">Become a verified seller or partner</p>
              </div>

              <div className="space-y-2 border-t border-white/5 pt-5">
                <h3 className="text-[#D3AB50] font-bold text-sm">Customer Support</h3>
                <p className="text-white font-bold text-sm leading-none">support@sommelliere.com</p>
                <p className="text-zinc-500 text-[10px] font-bold">Help with orders, shipping, and account</p>
              </div>

              <div className="space-y-2 border-t border-white/5 pt-5">
                <h3 className="text-[#D3AB50] font-bold text-sm">VIP Membership</h3>
                <p className="text-white font-bold text-sm leading-none">vip@sommelliere.com</p>
                <p className="text-zinc-500 text-[10px] font-bold">Exclusive membership inquiries</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom CTA Section */}
      <div className="max-w-7xl mx-auto px-6 pb-24">
        <div className="bg-white rounded-lg border border-zinc-100 p-16 text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-zinc-900 font-sans tracking-tight">Looking for Quick Answers?</h2>
            <p className="text-zinc-500 font-medium">Check out our FAQ and Help Center for instant answers to common questions</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button className="px-10 py-4 bg-[#D3AB50] text-white rounded-lg text-sm font-bold shadow-lg shadow-[#D3AB50]/10 hover:brightness-110 transition-all flex items-center gap-2">
              View FAQ
              <ArrowRight className="w-4 h-4" />
            </button>
            <button className="px-10 py-4 border border-zinc-200 text-zinc-600 rounded-lg text-sm font-bold hover:bg-zinc-50 transition-all">
              Help Center
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}