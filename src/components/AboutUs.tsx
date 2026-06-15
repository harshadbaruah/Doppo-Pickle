/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Calendar, ShieldCheck, Heart, Leaf, HelpCircle, Flame } from "lucide-react";

export default function AboutUs() {
  const values = [
    {
      icon: <Leaf className="w-6 h-6 text-red-600" />,
      title: "100% Organic Sourcing",
      desc: "All baby cucumbers, heirloom carrots, and whole garlic knobs are hand-harvested from certified local ecological partner farms."
    },
    {
      icon: <Flame className="w-6 h-6 text-red-600" />,
      title: "Vibrant Chili Curing",
      desc: "No artificial dyes or color powders. Our signature Ruby and Crimson profiles derive their rich, warm blood-orange accents from real sweet bell peppers and sun-dried organic chilis."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-red-600" />,
      title: "The 3-Vow Crunch Guarantee",
      desc: "We strictly cold-pack our jars within 4 hours of picking. No high-heat cooking and zero chemical crisping agents are ever permitted."
    }
  ];

  const processSteps = [
    {
      step: "01",
      title: "Sunrise Hand-Picking",
      desc: "Cucumbers are selected strictly below 10cm length for cellular density and high structural crunch integrity."
    },
    {
      step: "02",
      title: "Ice-Water Bathing",
      desc: "Harvested crops immediately enter a purified ice-water soak for 90 minutes to capture and lock raw natural moisture."
    },
    {
      step: "03",
      title: "Bouquet Spicing",
      desc: "Each jar is manually seeded with custom garlic, peppercorns, bird's eye chilis, and wild baby dill before brine pouring."
    },
    {
      step: "04",
      title: "Traditional Curing",
      desc: "A patient 21-day slow fermentation inside optimal light-shield locker chambers ensures a complex tang and maximum bite."
    }
  ];

  return (
    <div className="space-y-16 py-4 md:py-8">
      {/* Editorial Header Block */}
      <section className="text-center max-w-4xl mx-auto px-4">
        <span className="text-red-700 font-bold text-xs tracking-widest block uppercase">
          OUR HERITAGE
        </span>
        <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tighter mt-6 leading-none uppercase">
          Crafting the Ultimate <br className="hidden md:inline" />
          <span className="text-red-655">Crimson Crunch</span> Since 2012
        </h1>
        <p className="text-slate-500 text-sm md:text-base max-w-2xl mx-auto mt-6 leading-relaxed font-semibold uppercase tracking-wide">
          At Doppo, we believe pickling is not a preservation method—it is a fine culinary science. Under constant heat checks and spice blends, we produce small-batch luxury jars for pickle purists.
        </p>
      </section>

      {/* Decorative Grid Image & Text Split */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-red-50/20 rounded-3xl p-6 md:p-12 border border-red-100/60">
        <div className="space-y-6">
          <span className="text-red-655 font-bold text-xs tracking-widest uppercase rounded-full bg-white border border-red-100 px-4 py-2 inline-block">
            HOW IT STARTED
          </span>
          <h2 className="text-3xl font-black text-slate-950 leading-tight uppercase tracking-tight">
            The Legend of <span className="text-red-600">The Red Brine</span>
          </h2>
          <p className="text-slate-550 text-xs leading-relaxed font-medium">
            Founded by culinary chemist turned Master Curer Julian Doppo, our brand was built inside a simple red-brick shed in the coastal valley. Disappointed by the soft, overly sweetened, mushy commercial grocery storefront items, Julian leveraged natural organic acidity ratios to formulate what pickle lovers now call the <strong>Doppo Lock-Crunch</strong>.
          </p>
          <p className="text-slate-555 text-xs leading-relaxed font-semibold uppercase tracking-wide">
            By infusing natural apple ciders, wildflower honey nectar, and heavy amounts of sun-ripened red garden peppers, Doppo Pickles delivered a striking visual presentation that looked like glowing rubies on the pantry shelf.
          </p>

          <div className="border-t border-red-50 pt-6 flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full border-2 border-red-600 flex items-center justify-center font-bold text-red-600">
              JD
            </div>
            <div>
              <span className="text-xs font-black block text-slate-950 uppercase tracking-widest">Julian Doppo</span>
              <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">Founder & Chief Curer</span>
            </div>
          </div>
        </div>

        {/* Big styled image container */}
        <div className="relative">
          <div className="rounded-3xl overflow-hidden border-2 border-red-100 shadow-xl aspect-video bg-red-100">
            <img
              src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=600&auto=format&fit=crop"
              className="w-full h-full object-cover"
              alt="Artisanal pickle kitchen"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden sm:block bg-red-600 text-white rounded-3xl p-5 shadow-lg border border-red-500 max-w-xs">
            <Heart className="w-6 h-6 text-white mb-2" />
            <p className="text-xs font-black leading-tight uppercase tracking-widest mb-1">Small Batch Promise</p>
            <p className="text-[10px] text-white/90 leading-normal font-bold uppercase tracking-wide">Each batch is restricted to exactly 200 jars, personally sampled and initialed by our master curer before shipping.</p>
          </div>
        </div>
      </section>

      {/* Brand Values bento-style highlights */}
      <section className="space-y-8">
        <div className="text-center">
          <h2 className="text-2xl md:text-3xl font-black text-slate-950 uppercase tracking-tight">
            Our Three Golden Vows
          </h2>
          <p className="text-slate-400 text-xs mt-1 uppercase tracking-widest font-bold">What separates a Doppo jar from any ordinary preserve</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {values.map((v, idx) => (
            <div 
              id={`value-box-${idx}`}
              key={idx} 
              className="bg-white border border-red-100/60 hover:border-red-600 rounded-3xl p-6 transition-all text-center md:text-left"
            >
              <div className="w-12 h-12 rounded-full bg-red-50/20 flex items-center justify-center mx-auto md:mx-0 mb-4 border border-red-100/60">
                {v.icon}
              </div>
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider mb-2">{v.title}</h3>
              <p className="text-slate-500 text-xs leading-relaxed font-medium">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* The Step process banner */}
      <section className="bg-red-600 text-white rounded-3xl p-8 md:p-12 shadow-xl relative overflow-hidden">
        {/* Abstract design elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-bl-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-tr-full pointer-events-none" />

        <div className="text-center max-w-xl mx-auto mb-10 md:mb-12">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] border border-white/20 rounded-full px-4 py-2 bg-white/10">
            21-DAY HARVEST & CURE MAP
          </span>
          <h2 className="text-2xl md:text-3.5xl font-black mt-6 uppercase tracking-tight">
            How Doppo Cucumbers Earn Their Crunch
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
          {processSteps.map((step, index) => (
            <div 
              id={`step-${step.step}`}
              key={index} 
              className="bg-white/10 backdrop-blur-xs border border-white/10 rounded-2xl p-5 hover:bg-white/15 transition-colors"
            >
              <div className="text-3xl font-black text-white/50 mb-2">{step.step}</div>
              <h3 className="text-xs font-black text-white uppercase tracking-wider mb-2">{step.title}</h3>
              <p className="text-white/80 text-[11px] leading-normal font-bold uppercase tracking-wide">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
