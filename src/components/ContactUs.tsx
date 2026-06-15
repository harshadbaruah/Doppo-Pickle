/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, FormEvent } from "react";
import { Mail, Phone, MapPin, Send, HelpCircle, ChevronDown, ChevronUp, CheckCircle } from "lucide-react";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Wholesale Inquiry",
    message: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // FAQ Accordion items
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "Where is Doppo based and where do you ship?",
      a: "Our master fermenting kitchen is located in Santa Cruz, California. We ship our fresh, cold-packed artisanal glass jars nationwide using secure insulated packaging and red-brand padding sleeves."
    },
    {
      q: "Why do Doppo Pickles stay so exceptionally crunchy?",
      a: "We perform a patented fast sunrise-to-ice cure method. Selecting high-density miniature cucumbers and cold brine filling blocks them from becoming soft or mushy like conventional, mass-boiled grocery store varieties."
    },
    {
      q: "Do your pickles need to remain refrigerated?",
      a: "Yes! Because we craft our specialty pickles naturally with zero chemical preservatives or high-heat sterilization that kills natural taste, Doppo jars must be stored in the refrigerator to sustain the ultimate snap."
    },
    {
      q: "Can I place wholesale orders for my gourmet deli or grocery?",
      a: "Absolutely. We supply high-end cheese shops, charcuterie bars, and local organic grocers. Please submit an inquiry using our Contact Form with the 'Wholesale Partner' option selected."
    }
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", email: "", subject: "Wholesale Inquiry", message: "" });
    }, 5000);
  };

  return (
    <div className="space-y-16 py-4 md:py-8">
      {/* Page Title Header */}
      <section className="text-center max-w-2xl mx-auto px-4">
        <span className="text-red-700 font-bold text-xs tracking-widest block uppercase">
          GET IN TOUCH
        </span>
        <h1 className="text-3xl md:text-4.5xl font-black text-slate-950 uppercase tracking-tight mt-4">
          Reach Our Pickling Kitchen
        </h1>
        <p className="text-slate-500 text-xs mt-2 leading-relaxed font-semibold uppercase tracking-wide">
          Have an inquiry about wholesale rates, orders, or custom batch spice strengths? Drop Julian Doppo and his crew a line below.
        </p>
      </section>

      {/* Main Two-column layout */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Contact Info and Map pin mockup */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-red-50/20 rounded-3xl p-6 border border-red-100/60 space-y-6">
            <h2 className="text-xs font-black text-slate-950 uppercase tracking-widest">
              Doppo Head Office & Kitchen
            </h2>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-red-655 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[9px] text-slate-400 block uppercase font-bold tracking-widest">Workshop Address</span>
                  <span className="text-xs text-slate-800 font-bold uppercase tracking-wide leading-relaxed">108 Fermenting Lane, Santa Cruz, CA 95060, USA</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-red-655 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[9px] text-slate-400 block uppercase font-bold tracking-widest">Customer Support</span>
                  <span className="text-xs text-slate-800 font-bold uppercase tracking-wide hover:text-red-600 transition-colors">hello@doppopickles.co</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-red-655 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[9px] text-slate-400 block uppercase font-bold tracking-widest">Pickle Hotline</span>
                  <span className="text-xs text-slate-800 font-bold uppercase tracking-wide">+1 (831) 555-DIL_CRUNCH</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Map mockup with Red pin */}
          <div className="relative h-64 bg-slate-50 rounded-3xl overflow-hidden border border-red-100/60 group">
            {/* Absolute grid lines to look like stylized modern abstract mapping */}
            <div className="absolute inset-0 bg-[radial-gradient(#f1f5f9_1.5px,transparent_1.5px)] [background-size:20px_20px] opacity-70" />
            <div className="absolute inset-x-0 top-1/2 h-[1px] bg-red-100" />
            <div className="absolute inset-y-0 left-1/3 w-[1px] bg-red-100" />

            {/* Live glowing pulse pin */}
            <div className="absolute left-1/3 top-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10">
              <div className="relative">
                <span className="absolute inline-flex h-8 w-8 rounded-full bg-red-400 opacity-65 animate-ping" />
                <span className="relative flex rounded-full h-4 w-4 bg-red-600 border border-white" />
              </div>
              <div className="mt-2.5 bg-white border border-red-100 rounded-full py-1.5 px-3 text-[9px] font-black text-red-655 shadow-md uppercase tracking-wider">
                Doppo HQ Workshop
              </div>
            </div>
            {/* Map metadata tags */}
            <div className="absolute bottom-3 left-3 bg-white/95 px-3 py-1.5 text-[8px] text-slate-400 font-bold uppercase tracking-widest rounded-full border border-red-50">
              California Pacific Coast Reference
            </div>
          </div>
        </div>

        {/* The message Form block */}
        <div className="lg:col-span-7 bg-white border border-red-100/60 rounded-3xl p-6 md:p-8">
          {isSubmitted ? (
            <div className="text-center py-12 space-y-4">
              <CheckCircle className="w-16 h-16 text-red-600 mx-auto" />
              <h3 className="text-lg font-black text-slate-950 uppercase tracking-tight">Message Received</h3>
              <p className="text-slate-500 text-xs max-w-sm mx-auto font-medium">
                Thanks for reaching out. Julian or a member of the Santa Cruz cure team will respond to your inquiry via email within 24 hours.
              </p>
              <button
                id="reset-form-btn"
                onClick={() => setIsSubmitted(false)}
                className="mt-4 bg-red-600 hover:bg-red-700 text-white text-[10px] tracking-widest font-black uppercase py-3.5 px-6 rounded-full transition-colors cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <h2 className="text-xs font-black text-slate-950 pb-3 border-b border-red-15 uppercase tracking-widest">
                Send a Direct Message
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 text-xs bg-slate-50 border border-red-50 rounded-full focus:bg-white focus:border-red-655 outline-none uppercase tracking-wide"
                    placeholder="e.g. John Doe"
                  />
                </div>

                <div>
                  <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 text-xs bg-slate-50 border border-red-50 rounded-full focus:bg-white focus:border-red-655 outline-none uppercase tracking-wide"
                    placeholder="e.g. john@domain.com"
                  />
                </div>
              </div>

              <div>
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                  Inquiry Topic
                </label>
                <select
                  id="contact-subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-2.5 text-xs bg-slate-50 border border-red-50 rounded-full focus:bg-white focus:border-red-655 outline-none cursor-pointer uppercase tracking-wide font-medium"
                >
                  <option>Wholesale Partner Inquiry</option>
                  <option>E-commerce Order Support</option>
                  <option>Custom Spice Strengths</option>
                  <option>Farm Sourcing Feedback</option>
                </select>
              </div>

              <div>
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                  Message Content
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4.5 py-3 text-xs bg-slate-50 border border-red-50 rounded-3xl focus:bg-white focus:border-red-655 outline-none resize-none uppercase tracking-wide font-medium"
                  placeholder="Tell us about your deli, custom flavor desires, or order questions..."
                />
              </div>

              <button
                id="submit-contact-btn"
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white text-[10px] tracking-widest font-black uppercase py-4 rounded-full transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Transmit To Chef Team</span>
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Accordion FAQ Block */}
      <section className="space-y-8 max-w-4xl mx-auto">
        <div className="text-center">
          <HelpCircle className="w-10 h-10 text-red-600 mx-auto" />
          <h2 className="text-2xl md:text-3xl font-black text-slate-950 uppercase tracking-tight mt-4">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-400 text-xs uppercase tracking-widest font-bold">Essential knowledge for premium pickling owners</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div 
                id={`faq-item-${index}`}
                key={index} 
                className="bg-white border border-red-100/60 rounded-3xl overflow-hidden transition-all hover:border-red-400"
              >
                <button
                  id={`faq-btn-${index}`}
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left text-xs font-black uppercase tracking-wider text-slate-900 focus:outline-none cursor-pointer"
                >
                  <span className="pr-4">{faq.q}</span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-red-600 shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />}
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-slate-500 text-xs leading-relaxed border-t border-red-50/50 bg-red-50/10 animate-none font-medium">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
