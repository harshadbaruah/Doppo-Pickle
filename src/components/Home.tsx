/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Flame, Star, ShoppingBag, ShieldCheck, HelpCircle, ArrowRight, CornerDownRight, Percent } from "lucide-react";
import { Product, ViewTab } from "../types";
import ProductCarousel from "./ProductCarousel";
import { REVIEWS } from "../data/products";

interface HomeProps {
  setActiveTab: (tab: ViewTab) => void;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
  setSelectedCategory: (cat: "All" | "Classic" | "Spicy" | "Sweet" | "Specialty") => void;
}

export default function Home({
  setActiveTab,
  onAddToCart,
  onQuickView,
  setSelectedCategory
}: HomeProps) {
  
  const flavorProfiles = [
    {
      name: "The Classic Dill",
      desc: "Raw garlic cloves, clean garden seed pods, crisp white vinegar.",
      tag: "Classic" as const,
      color: "bg-neutral-50 hover:bg-neutral-100",
      image: "https://images.unsplash.com/photo-1622484211148-716598e04141?q=80&w=200&auto=format&fit=crop"
    },
    {
      name: "The Crimson Fire",
      desc: "Bird's eye chili, crushed cayenne flakes, warm pepper brine.",
      tag: "Spicy" as const,
      color: "bg-red-50 hover:bg-red-100 border-red-200 hover:border-red-400",
      image: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?q=80&w=200&auto=format&fit=crop"
    },
    {
      name: "The Ruby Sweet",
      desc: "Earthy organic beetroot, spices, wildflower honey nectar.",
      tag: "Sweet" as const,
      color: "bg-neutral-50 hover:bg-neutral-100",
      image: "https://images.unsplash.com/photo-1590157133179-19e49eb72c0c?q=80&w=200&auto=format&fit=crop"
    },
    {
      name: "The Specialty Blends",
      desc: "Ginger turmerics, harvest cauliflowers, complex aromatics.",
      tag: "Specialty" as const,
      color: "bg-neutral-50 hover:bg-neutral-100",
      image: "https://images.unsplash.com/photo-1589135794174-88481ff2306d?q=80&w=200&auto=format&fit=crop"
    }
  ];

  const handleProfileClick = (category: "Classic" | "Spicy" | "Sweet" | "Specialty") => {
    setSelectedCategory(category);
    setActiveTab("products");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="space-y-20 pb-12">
      {/* 1. HERO BANNER - Split Red-White layout */}
      <section className="relative overflow-hidden bg-white border border-red-100 rounded-3xl p-6 md:p-12 lg:p-16 flex flex-col md:flex-row items-center gap-10">
        
        {/* Red decorative shapes */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-red-650/5 -skew-x-12 origin-top-right pointer-events-none" />
        
        {/* Left hero typography panel */}
        <div className="flex-1 space-y-6 z-10 text-center md:text-left">
          
          <div className="inline-flex items-center gap-1.5 bg-red-50 border border-red-100 rounded-full px-3.5 py-1 text-red-655 font-bold text-[9px] uppercase tracking-widest">
            <Percent className="w-3.5 h-3.5 text-red-600" />
            <span>Summer Harvest: Use code DOPPORED for 15% off</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tighter leading-none uppercase">
            Uncompromising <br />
            <span className="text-red-600">Locked Crunch</span>, <br />
            Hand-Poured.
          </h1>

          <p className="text-slate-500 text-sm sm:text-base leading-relaxed max-w-lg">
            Say goodbye to soft, mushy, chemically treated supermarket jars. Doppo pickles are cold-packed within 4 hours of sunrise to capture the purest, crispest snap with every single bite.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
            <button
              id="hero-shop-btn"
              onClick={() => {
                setSelectedCategory("All");
                setActiveTab("products");
              }}
              className="w-full sm:w-auto bg-red-600 hover:bg-neutral-900 text-white font-bold text-[10px] tracking-widest uppercase py-4 px-8 rounded-full transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Explore The Harvest</span>
            </button>
            <button
              id="hero-about-btn"
              onClick={() => setActiveTab("about")}
              className="w-full sm:w-auto bg-white hover:bg-slate-50 border border-red-100 text-red-600 font-bold text-[10px] tracking-widest uppercase py-4 px-8 rounded-full transition-all cursor-pointer"
            >
              Julian&apos;s Recipe Story
            </button>
          </div>

          {/* Quick trust specifications */}
          <div className="pt-4 grid grid-cols-3 gap-2 border-t border-red-50">
            <div>
              <span className="font-black text-red-600 text-sm md:text-lg block">100%</span>
              <span className="text-[9px] text-slate-400 font-bold tracking-widest uppercase block">Organic Crops</span>
            </div>
            <div className="border-x border-red-100 px-2">
              <span className="font-black text-red-600 text-sm md:text-lg block">4 Hours</span>
              <span className="text-[9px] text-slate-400 font-bold tracking-widest uppercase block">Sunrise to jar</span>
            </div>
            <div className="pl-2">
              <span className="font-black text-red-600 text-sm md:text-lg block">90 Days</span>
              <span className="text-[9px] text-slate-400 font-bold tracking-widest uppercase block">Max Freshness</span>
            </div>
          </div>
        </div>

        {/* Right hero image panel */}
        <div className="flex-1 w-full md:w-auto relative z-10">
          <div className="rounded-3xl overflow-hidden aspect-square border border-red-100 bg-slate-50 relative group">
            <img
              src="https://images.unsplash.com/photo-1590157133179-19e49eb72c0c?q=80&w=600&auto=format&fit=crop"
              alt="Gourmet pickles macro"
              className="w-full h-full object-cover transform duration-500 group-hover:scale-102"
              referrerPolicy="no-referrer"
            />
            {/* Overlay badge with Crimson Fire branding info */}
            <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-xs px-4 py-3 rounded-2xl border border-red-100 max-w-xs shadow-sm">
              <span className="bg-red-600 text-white text-[8px] font-extrabold uppercase py-0.5 px-2.5 rounded tracking-widest block w-max">
                DOPPO SIGNATURE
              </span>
              <p className="text-xs text-slate-900 font-bold mt-1 text-left">Cured in Chili Red Vinegar Brine</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CHOOSE YOUR FLAVOR STYLE - Quick redirection filters */}
      <section className="space-y-8">
        <div className="text-center max-w-xl mx-auto">
          <span className="text-red-600 font-bold text-xs tracking-widest block uppercase">
            HOW DO YOU PREFER YOUR SNAP?
          </span>
          <h2 className="text-3xl font-black text-slate-900 mt-2 uppercase tracking-tight">
            Pick Your Brine Intensity
          </h2>
          <p className="text-slate-500 text-xs mt-1 leading-normal font-medium">
            Whether you desire sweet wildflower-infused honeys, pure classic seed garden mixes, or heavy chili-smoked wildfires, Doppo has your jar ready.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {flavorProfiles.map((pf) => (
            <div
              id={`profile-card-${pf.tag}`}
              key={pf.name}
              onClick={() => handleProfileClick(pf.tag)}
              className="border border-red-100/60 rounded-3xl p-6 text-left flex flex-col justify-between cursor-pointer bg-white hover:border-red-500 transition-all duration-300"
            >
              <div className="space-y-4">
                <div className="h-28 w-full rounded-2xl overflow-hidden bg-slate-50 border border-neutral-100/60">
                  <img
                    src={pf.image}
                    alt={pf.name}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-350"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-950 flex items-center gap-1 uppercase tracking-wider">
                    {pf.name}
                    <ArrowRight className="w-3.5 h-3.5 text-red-650" />
                  </h3>
                  <p className="text-slate-500 text-[10px] mt-1.5 leading-relaxed font-medium">{pf.desc}</p>
                </div>
              </div>
              
              <div className="pt-4 border-t border-red-50 mt-4 flex items-center justify-between text-[9px] font-black uppercase text-red-600 tracking-wider">
                <span>Filter Collection</span>
                <CornerDownRight className="w-3 h-3" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. PRODUCT SPOTLIGHTS CAROUSEL - Reusable carousel right here */}
      <section className="space-y-6">
        <div className="text-center md:text-left mb-6">
          <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">
            The Spotlight <span className="text-red-600">Cures</span>
          </h2>
          <p className="text-slate-500 text-xs uppercase tracking-widest font-bold">A collection of our highest reviewed signature creations</p>
        </div>
        
        <ProductCarousel onAddToCart={onAddToCart} onQuickView={onQuickView} />
      </section>

      {/* 4. VERIFIED TESTIMONIALS */}
      <section className="bg-red-50/20 rounded-3xl p-8 md:p-12 border border-red-100/60 space-y-10">
        <div className="text-center max-w-md mx-auto">
          <h2 className="text-2xl font-black text-slate-950 uppercase tracking-tight">
            Endorsed by True Crunch Lovers
          </h2>
          <p className="text-slate-500 text-xs mt-1.5 uppercase tracking-widest font-bold">Real reviews left by certified verified Doppo fans</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {REVIEWS.map((rev) => (
            <div 
              id={`review-box-${rev.id}`}
              key={rev.id} 
              className="bg-white border border-red-100/60 p-6 rounded-2xl space-y-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-bold text-xs text-slate-950 block uppercase tracking-wide">{rev.userName}</span>
                  <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider mt-0.5">Verified Cured Purchase • {rev.date}</span>
                </div>
                
                {/* Micro Star feedback */}
                <div className="flex text-red-600">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-red-600 text-red-600" />
                  ))}
                </div>
              </div>

              <p className="text-slate-600 text-xs italic leading-relaxed">
                &ldquo;{rev.comment}&rdquo;
              </p>
              
              <div className="flex items-center justify-between pt-3 border-t border-red-50 text-[9px] font-black text-red-650 uppercase tracking-widest">
                <span>DOPPO LOCKED-CRUNCH RATIO OK</span>
                <span className="bg-red-50 px-2 py-0.5 rounded-full border border-red-100 text-red-600">100% Snap</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. BRAND PROMISE ICONS */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
        <div className="text-center p-6 bg-white border border-red-100/50 rounded-2xl">
          <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center text-red-600 font-bold text-lg mx-auto mb-3 border border-red-100">
            ✓
          </div>
          <h3 className="font-bold text-xs text-slate-950 uppercase tracking-widest mb-1">Cold-Vacuum Sealed</h3>
          <p className="text-slate-500 text-[10px] leading-relaxed max-w-xs mx-auto">We use high-security lock jar seals to keep deep pressure natural aromatics trapped inside safely.</p>
        </div>

        <div className="text-center p-6 bg-white border border-red-100/50 rounded-2xl">
          <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center text-red-600 font-bold text-lg mx-auto mb-3 border border-red-100">
            🚚
          </div>
          <h3 className="font-bold text-xs text-slate-950 uppercase tracking-widest mb-1 font-bold">Insulated Transit</h3>
          <p className="text-slate-500 text-[10px] leading-relaxed max-w-xs mx-auto">Shipped inside shock-absorbent red paper wraps, preserving physical glass structure from sudden bumps.</p>
        </div>

        <div className="text-center p-6 bg-white border border-red-100/50 rounded-2xl">
          <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center text-red-600 font-bold text-lg mx-auto mb-3 border border-red-100">
            ☆
          </div>
          <h3 className="font-bold text-xs text-slate-950 uppercase tracking-widest mb-1">Chefs Selection Brines</h3>
          <p className="text-slate-500 text-[10px] leading-relaxed max-w-xs mx-auto">Every vinegar batch uses organic fermented apples and wildflower honey, never synthetic acetic acids.</p>
        </div>
      </section>
    </div>
  );
}
