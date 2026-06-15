/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, FormEvent } from "react";
import { Send, MapPin, Heart, Share2, Star } from "lucide-react";
import { ViewTab } from "../types";

interface FooterProps {
  setActiveTab: (tab: ViewTab) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const [emailSub, setEmailSub] = useState("");
  const [isJoined, setIsJoined] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!emailSub.trim()) return;
    setIsJoined(true);
    setTimeout(() => {
      setIsJoined(false);
      setEmailSub("");
    }, 4000);
  };

  return (
    <footer className="bg-white border-t border-red-100 mt-20">
      <div className="max-w-7xl mx-auto px-10 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Col 1: Brand details */}
          <div className="md:col-span-4 space-y-4">
            <button 
              id="footer-logo"
              onClick={() => setActiveTab("home")}
              className="flex items-center space-x-2 group cursor-pointer text-left"
            >
              <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                <span className="text-white font-black text-xl italic">D</span>
              </div>
              <span className="text-xl font-black tracking-tighter text-red-600 uppercase">
                Doppo
              </span>
            </button>
            
            <p className="text-slate-500 text-xs leading-relaxed">
              We specialize in the meticulous small-batch curing of farm-to-jar crisp baby cucumbers and earthy crimson beetroot preserves. High crisp, organic brine, and zero compromises.
            </p>
            
            <div className="flex items-center space-x-1.5 text-3xs text-slate-400 font-bold uppercase tracking-wider">
              <span>California Crafted</span>
              <Heart className="w-3.5 h-3.5 text-red-600 fill-red-600" />
              <span>Organic Crops</span>
            </div>
          </div>

          {/* Col 2: Navigation shortcuts */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-xs font-black uppercase tracking-[0.16em] text-slate-400">
              Directory
            </h3>
            <div className="flex flex-col space-y-2.5 text-xs">
              <button 
                id="foot-go-home"
                onClick={() => setActiveTab("home")} 
                className="text-slate-500 hover:text-red-600 transition-colors cursor-pointer text-left uppercase font-bold tracking-wider"
              >
                Home
              </button>
              <button 
                id="foot-go-products"
                onClick={() => setActiveTab("products")} 
                className="text-slate-500 hover:text-red-600 transition-colors cursor-pointer text-left uppercase font-bold tracking-wider"
              >
                Our Pickles
              </button>
              <button 
                id="foot-go-about"
                onClick={() => setActiveTab("about")} 
                className="text-slate-500 hover:text-red-600 transition-colors cursor-pointer text-left uppercase font-bold tracking-wider"
              >
                About Us
              </button>
              <button 
                id="foot-go-contact"
                onClick={() => setActiveTab("contact")} 
                className="text-slate-500 hover:text-red-600 transition-colors cursor-pointer text-left uppercase font-bold tracking-wider"
              >
                Contact
              </button>
            </div>
          </div>

          {/* Col 3: Newsletter input */}
          <div className="md:col-span-5 space-y-4">
            <h3 className="text-xs font-black uppercase tracking-[0.16em] text-slate-400">
              The Chronicle
            </h3>
            <p className="text-slate-500 text-xs">
              Subscribe to unlock Julian&apos;s personal pickling recipe, spicy seasoning reports, and early discount codes.
            </p>

            {isJoined ? (
              <div className="p-3 bg-red-50 border border-red-100 text-red-600 rounded-lg text-xxs font-bold uppercase transition-all tracking-wide">
                🎉 Welcome! Check your inbox for the recipe books.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={emailSub}
                  onChange={(e) => setEmailSub(e.target.value)}
                  placeholder="Enter email..."
                  className="flex-1 bg-slate-50 border border-red-50 rounded-full px-4 py-2.5 text-xs focus:bg-white focus:border-red-600 outline-none uppercase tracking-wide"
                />
                <button
                  id="newsletter-submit"
                  type="submit"
                  className="bg-red-600 hover:bg-red-700 px-5 py-2.5 text-white font-bold rounded-full flex items-center justify-center transition-colors cursor-pointer uppercase text-xxs tracking-wider"
                >
                  Join
                </button>
              </form>
            )}
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-black">
              *Zero Spam • Recipes Only
            </p>
          </div>
        </div>

        {/* Bottom branding and licensing */}
        <div className="border-t border-red-50 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">
          <div>
            &copy; {new Date().getFullYear()} Doppo Pickles Co. All rights reserved.
          </div>
          <div className="flex gap-6">
            <span className="hover:text-red-600 transition-colors cursor-pointer">Privacy</span>
            <span className="hover:text-red-600 transition-colors cursor-pointer">Terms</span>
            <span className="hover:text-red-600 transition-colors cursor-pointer">Accessibility</span>
          </div>
          <div className="text-red-600">Free shipping on orders over $40</div>
        </div>
      </div>
    </footer>
  );
}
