"use client";

import { motion } from "framer-motion";
import { Check, X, Sparkles, Users, UtensilsCrossed, Palette, ShieldCheck, ArrowRight } from "lucide-react";

const comparisonData = [
  {
    icon: Users,
    feature: "Vendor Coordination",
    subtitle: "Single point of contact",
    diy: "Juggling 5+ separate vendors (caterer, tent house, DJ, baker, cleaner) with endless calls & delay stress.",
    vibe: "1 Dedicated Event Manager handles everything from arrival to pack-up. Zero coordination headaches."
  },
  {
    icon: UtensilsCrossed,
    feature: "Food Taste & Freshness",
    subtitle: "Live chef culinary stations",
    diy: "Cold delivery app containers or static catering trays sitting cold for hours.",
    vibe: "Live chef cooking stations, authentic hot brass chafing buffets & sizzling Delhi street chaat."
  },
  {
    icon: Palette,
    feature: "Party Staging & Decor",
    subtitle: "Bespoke 3D theme backdrops",
    diy: "Cheap flimsy balloons taped to walls that deflate, tangled wires, and dull lighting.",
    vibe: "Bespoke 3D themed backdrops, gold sequin shimmer walls, neon signs & ambient photo lighting."
  },
  {
    icon: Sparkles,
    feature: "Post-Party Cleanup",
    subtitle: "Spotless post-event packup",
    diy: "Exhausting 1 AM garbage clearing, spilled drinks, and waking up to dirty dishes.",
    vibe: "Spotless post-event cleanup included standard. You enjoy the night, we handle the mess."
  },
  {
    icon: ShieldCheck,
    feature: "Price Transparency",
    subtitle: "100% itemized à la carte",
    diy: "Hidden service charges, surprise overtime fees, and unexpected vendor markups.",
    vibe: "100% transparent itemized à la carte pricing with real-time tally and zero hidden fees."
  }
];

export default function ValueComparison() {
  return (
    <section id="why-us" className="py-16 sm:py-24 relative transparent overflow-hidden scroll-mt-24">
      {/* Ambient background glow accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-brand-perk/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-brand-orange/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-16 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-perk/15 border border-brand-perk/30 text-[#2D5005] dark:text-brand-perk text-xs font-bold uppercase tracking-wider mb-4"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Honest Side-by-Side Comparison</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-medium mb-4 tracking-[-0.03em] text-[#14140F] dark:text-white leading-tight"
          >
            Why Us: <span className="font-serif italic font-normal text-[#4D7C0F] dark:text-brand-perk">The Difference</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg md:text-xl text-[#4B5563] dark:text-white/75 font-medium max-w-2xl mx-auto leading-relaxed"
          >
            Here is why 500+ Bangalore hosts choose The Vibe House over traditional catering &amp; DIY stress.
          </motion.p>
        </div>

        {/* ============================================================ */}
        {/* MOBILE VIEW (< md): Vertical Stacked Feature Cards           */}
        {/* ============================================================ */}
        <div className="block md:hidden space-y-4 mb-14">
          {comparisonData.map((row, index) => {
            const IconComponent = row.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-white/95 dark:bg-[#161614] rounded-3xl p-5 border border-[#14140F]/10 dark:border-white/10 shadow-lg"
              >
                {/* Feature Title & Icon */}
                <div className="flex items-center gap-3 mb-4 pb-3 border-b border-[#14140F]/10 dark:border-white/10">
                  <div className="w-9 h-9 rounded-xl bg-brand-perk/15 dark:bg-brand-perk/20 flex items-center justify-center shrink-0 border border-brand-perk/30">
                    <IconComponent className="w-4 h-4 text-[#355B09] dark:text-brand-perk" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#14140F] dark:text-white text-base tracking-tight">
                      {row.feature}
                    </h3>
                    <p className="text-[11px] text-[#64748B] dark:text-white/50 font-normal">
                      {row.subtitle}
                    </p>
                  </div>
                </div>

                {/* The Vibe House (Hero Highlight) */}
                <div className="bg-[#F4FDDE] dark:bg-[#15230E] border-2 border-brand-perk/50 dark:border-brand-perk/40 rounded-2xl p-4 mb-3 shadow-[0_4px_18px_rgba(190,255,80,0.12)]">
                  <div className="flex items-center gap-1.5 text-[#355B09] dark:text-brand-perk text-[11px] font-black uppercase tracking-wider mb-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>The Vibe House</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-brand-perk flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                      <Check className="w-3.5 h-3.5 text-[#14140F] stroke-[3]" />
                    </div>
                    <p className="text-[#14140F] dark:text-white text-xs sm:text-sm font-semibold leading-relaxed">
                      {row.vibe}
                    </p>
                  </div>
                </div>

                {/* Regular / DIY */}
                <div className="bg-red-500/[0.04] dark:bg-red-500/[0.07] border border-red-500/15 dark:border-red-500/20 rounded-2xl p-3.5">
                  <div className="flex items-center gap-1.5 text-red-600 dark:text-red-400 text-[11px] font-bold uppercase tracking-wider mb-1.5">
                    <X className="w-3 h-3 stroke-[2.5]" />
                    <span>Regular / DIY</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-red-500/15 flex items-center justify-center shrink-0 mt-0.5">
                      <X className="w-3 h-3 text-red-500 dark:text-red-400 stroke-[2.5]" />
                    </div>
                    <p className="text-[#4B5563] dark:text-white/70 text-xs sm:text-[13px] font-medium leading-relaxed">
                      {row.diy}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ============================================================ */}
        {/* DESKTOP VIEW (>= md): Full 3-Column Comparison Table          */}
        {/* ============================================================ */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="hidden md:block bg-white/95 dark:bg-gradient-to-b dark:from-[#161614]/95 dark:via-[#131311]/95 dark:to-[#10100E]/95 backdrop-blur-xl rounded-[2.5rem] p-7 lg:p-10 shadow-[0_12px_45px_-10px_rgba(0,0,0,0.07)] dark:shadow-[0_0_60px_rgba(0,0,0,0.85)] border border-[#14140F]/10 dark:border-white/10 mb-16 relative overflow-hidden"
        >
          {/* Subtle Ambient Glow */}
          <div className="absolute -top-32 -right-32 w-80 h-80 bg-brand-perk/15 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-brand-orange/10 rounded-full blur-[100px] pointer-events-none" />

          {/* Table Header */}
          <div className="grid grid-cols-12 gap-0 pb-5 border-b border-[#14140F]/10 dark:border-white/10 items-end">
            <div className="col-span-4 pr-6">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#64748B] dark:text-white/45 block mb-1">
                Evaluation Metric
              </span>
              <h3 className="text-lg lg:text-xl font-bold text-[#14140F] dark:text-white">
                What Matters Most
              </h3>
            </div>

            <div className="col-span-4 px-6 border-l border-[#14140F]/5 dark:border-white/5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-xs font-bold uppercase tracking-wider mb-1.5">
                <X className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Regular / DIY</span>
              </div>
              <p className="text-xs text-[#64748B] dark:text-white/50 font-medium">
                Unpredictable &amp; fragmented vendors
              </p>
            </div>

            <div className="col-span-4 px-6 bg-brand-perk/[0.08] dark:bg-brand-perk/[0.06] rounded-t-2xl border-t-2 border-x-2 border-brand-perk/40 dark:border-brand-perk/30 pt-3 pb-2 -mb-5 shadow-[0_-5px_20px_rgba(190,255,80,0.06)]">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-brand-perk text-[#14140F] text-xs font-black uppercase tracking-wider shadow-[0_0_15px_rgba(190,255,80,0.4)] mb-1">
                <Sparkles className="w-3.5 h-3.5 fill-[#14140F]" />
                <span>The Vibe House</span>
              </div>
              <p className="text-xs text-[#2D5005] dark:text-brand-perk font-semibold">
                100% turnkey, all-inclusive hospitality
              </p>
            </div>
          </div>

          {/* Comparison Rows */}
          <div className="divide-y divide-[#14140F]/5 dark:divide-white/5">
            {comparisonData.map((row, index) => {
              const IconComponent = row.icon;
              const isLast = index === comparisonData.length - 1;
              return (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="grid grid-cols-12 gap-0 items-stretch group hover:bg-black/[0.015] dark:hover:bg-white/[0.02] transition-colors"
                >
                  {/* Feature Info (Left) */}
                  <div className="col-span-4 flex items-center gap-3.5 py-5 pr-6">
                    <div className="w-11 h-11 rounded-2xl bg-[#14140F]/[0.04] dark:bg-white/[0.06] border border-[#14140F]/[0.08] dark:border-white/10 flex items-center justify-center shrink-0 group-hover:border-brand-perk/40 transition-colors">
                      <IconComponent className="w-5 h-5 text-[#355B09] dark:text-brand-perk" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#14140F] dark:text-white text-base leading-snug">
                        {row.feature}
                      </h4>
                      <p className="text-xs text-[#64748B] dark:text-white/50 font-normal mt-0.5">
                        {row.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Regular / DIY (Middle) */}
                  <div className="col-span-4 flex items-start gap-3 py-5 px-6 border-l border-[#14140F]/5 dark:border-white/5">
                    <div className="w-5 h-5 rounded-full bg-red-500/10 dark:bg-red-500/20 flex items-center justify-center shrink-0 mt-0.5 border border-red-500/20">
                      <X className="w-3 h-3 text-red-500 dark:text-red-400 stroke-[3]" />
                    </div>
                    <span className="text-xs lg:text-[13px] text-[#4B5563] dark:text-white/70 font-medium leading-relaxed">
                      {row.diy}
                    </span>
                  </div>

                  {/* The Vibe House (Right - Continuous Column Highlight) */}
                  <div className={`col-span-4 flex items-start gap-3 py-5 px-6 bg-brand-perk/[0.08] dark:bg-brand-perk/[0.06] border-x-2 border-brand-perk/40 dark:border-brand-perk/30 ${isLast ? "rounded-b-2xl border-b-2 shadow-[0_10px_25px_rgba(190,255,80,0.08)]" : ""}`}>
                    <div className="w-5 h-5 rounded-full bg-brand-perk flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                      <Check className="w-3.5 h-3.5 text-[#14140F] stroke-[3]" />
                    </div>
                    <span className="text-xs lg:text-[13px] text-[#14140F] dark:text-white font-semibold leading-relaxed">
                      {row.vibe}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom Callout & Fast CTA Bar */}
          <div className="mt-8 pt-6 border-t border-[#14140F]/10 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 bg-black/[0.02] dark:bg-white/[0.02] rounded-2xl p-4 lg:px-6">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#4B5563] dark:text-white/80 font-medium">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-perk shadow-[0_0_8px_#BEFF50]" />
              <span>
                <strong>Zero vendor stress guarantee:</strong> 100% on-time setup, verified live chefs, and spotless departure.
              </span>
            </div>
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-perk text-[#14140F] text-xs sm:text-sm font-extrabold shadow-md hover:bg-[#aef53d] hover:scale-[1.02] transition-all shrink-0 cursor-pointer"
            >
              <span>Build Your Event Package</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </a>
          </div>
        </motion.div>

        {/* Bento Grid: 4 Core Value Cards (Using The Vibe House Website Brand Colors) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
          
          {/* CARD 1: Brand Perk Lime (#BEFF50) with Organic Wave Graphic */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-5 bg-[#F2FDE2] dark:bg-[#121E0B] rounded-[28px] sm:rounded-[34px] p-7 sm:p-9 lg:p-10 relative overflow-hidden flex flex-col justify-between min-h-[220px] sm:min-h-[260px] border border-[#BEFF50]/40 dark:border-[#BEFF50]/20 group hover:shadow-lg transition-all duration-300"
          >
            <div className="relative z-10 max-w-[260px] sm:max-w-[290px]">
              <h3 className="text-xl sm:text-2xl lg:text-[26px] font-bold text-[#14140F] dark:text-white tracking-[-0.02em] leading-tight mb-2.5">
                Save 15+ Hours of Planning
              </h3>
              <p className="text-xs sm:text-[14px] text-[#2C4A08] dark:text-white/80 font-normal leading-relaxed">
                From theme styling to live counters and cleanup, our Bangalore team executes the complete experience so you can truly enjoy your party.
              </p>
            </div>

            {/* Organic Brand Perk Lime (#BEFF50) Wave */}
            <svg 
              className="absolute -bottom-1 -right-1 w-44 h-44 sm:w-56 sm:h-56 pointer-events-none" 
              viewBox="0 0 200 200" 
              fill="none"
            >
              <path 
                d="M30 200 C65 125, 130 105, 200 95 L200 200 Z" 
                fill="url(#brandPerkWave1)" 
                opacity="0.8" 
              />
              <path 
                d="M85 200 C115 140, 155 125, 200 120 L200 200 Z" 
                fill="url(#brandPerkWave2)" 
                opacity="0.95" 
              />
              <defs>
                <linearGradient id="brandPerkWave1" x1="30" y1="95" x2="200" y2="200" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#BEFF50" />
                  <stop offset="1" stopColor="#7CCB14" />
                </linearGradient>
                <linearGradient id="brandPerkWave2" x1="85" y1="120" x2="200" y2="200" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#96E220" />
                  <stop offset="1" stopColor="#3B6506" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>

          {/* CARD 2: Brand Purple (#C8A0FF) with 3D Connected Isometric Cubes Graphic */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="md:col-span-7 bg-[#F7F2FF] dark:bg-[#1A1428] rounded-[28px] sm:rounded-[34px] p-7 sm:p-9 lg:p-10 relative overflow-hidden flex flex-col justify-between min-h-[220px] sm:min-h-[260px] border border-[#C8A0FF]/35 dark:border-[#C8A0FF]/20 group hover:shadow-lg transition-all duration-300"
          >
            <div className="relative z-10 max-w-xs sm:max-w-sm">
              <h3 className="text-xl sm:text-2xl lg:text-[26px] font-bold text-[#14140F] dark:text-white tracking-[-0.02em] leading-tight mb-2.5">
                500+ Events & 100% Reliability
              </h3>
              <p className="text-xs sm:text-[14px] text-[#423164] dark:text-white/80 font-normal leading-relaxed">
                Bangalore's trusted home & venue party partner with verified on-time arrival guarantee and zero vendor no-shows.
              </p>
            </div>

            {/* Connected Isometric Cubes in Brand Purple (#C8A0FF) */}
            <div className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-44 sm:w-56 h-44 sm:h-52 pointer-events-none flex items-center justify-center opacity-90">
              <svg viewBox="0 0 180 180" className="w-full h-full" fill="none">
                {/* Connecting links */}
                <line x1="50" y1="45" x2="135" y2="45" stroke="#C8A0FF" strokeWidth="6" strokeLinecap="round" opacity="0.75" />
                <line x1="50" y1="45" x2="50" y2="130" stroke="#C8A0FF" strokeWidth="6" strokeLinecap="round" opacity="0.75" />
                <line x1="135" y1="45" x2="135" y2="130" stroke="#C8A0FF" strokeWidth="6" strokeLinecap="round" opacity="0.75" />
                <line x1="50" y1="130" x2="135" y2="130" stroke="#C8A0FF" strokeWidth="6" strokeLinecap="round" opacity="0.75" />

                {/* Isometric Cube 1: Top-Left (Center: 50, 45) */}
                <g transform="translate(30, 25)">
                  <polygon points="20,0 38,10 20,20 2,10" fill="#E4D3FF" stroke="#A770FF" strokeWidth="2" strokeLinejoin="round" />
                  <polygon points="2,10 20,20 20,40 2,30" fill="#C8A0FF" stroke="#A770FF" strokeWidth="2" strokeLinejoin="round" />
                  <polygon points="20,20 38,10 38,30 20,40" fill="#9D65F5" stroke="#A770FF" strokeWidth="2" strokeLinejoin="round" />
                </g>

                {/* Isometric Cube 2: Top-Right (Center: 135, 45) */}
                <g transform="translate(115, 25)">
                  <polygon points="20,0 38,10 20,20 2,10" fill="#E4D3FF" stroke="#A770FF" strokeWidth="2" strokeLinejoin="round" />
                  <polygon points="2,10 20,20 20,40 2,30" fill="#C8A0FF" stroke="#A770FF" strokeWidth="2" strokeLinejoin="round" />
                  <polygon points="20,20 38,10 38,30 20,40" fill="#9D65F5" stroke="#A770FF" strokeWidth="2" strokeLinejoin="round" />
                </g>

                {/* Isometric Cube 3: Bottom-Left (Center: 50, 130) */}
                <g transform="translate(30, 110)">
                  <polygon points="20,0 38,10 20,20 2,10" fill="#E4D3FF" stroke="#A770FF" strokeWidth="2" strokeLinejoin="round" />
                  <polygon points="2,10 20,20 20,40 2,30" fill="#C8A0FF" stroke="#A770FF" strokeWidth="2" strokeLinejoin="round" />
                  <polygon points="20,20 38,10 38,30 20,40" fill="#9D65F5" stroke="#A770FF" strokeWidth="2" strokeLinejoin="round" />
                </g>

                {/* Isometric Cube 4: Bottom-Right (Center: 135, 130) */}
                <g transform="translate(115, 110)">
                  <polygon points="20,0 38,10 20,20 2,10" fill="#E4D3FF" stroke="#A770FF" strokeWidth="2" strokeLinejoin="round" />
                  <polygon points="2,10 20,20 20,40 2,30" fill="#C8A0FF" stroke="#A770FF" strokeWidth="2" strokeLinejoin="round" />
                  <polygon points="20,20 38,10 38,30 20,40" fill="#9D65F5" stroke="#A770FF" strokeWidth="2" strokeLinejoin="round" />
                </g>
              </svg>
            </div>
          </motion.div>

          {/* CARD 3: Brand Orange (#FF5500 / #FF8C5F) with Concentric Ripples Graphic */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="md:col-span-7 bg-[#FFF2EB] dark:bg-[#25150E] rounded-[28px] sm:rounded-[34px] p-7 sm:p-9 lg:p-10 relative overflow-hidden flex flex-col justify-between min-h-[220px] sm:min-h-[260px] border border-[#FF8C5F]/35 dark:border-[#FF8C5F]/20 group hover:shadow-lg transition-all duration-300"
          >
            <div className="relative z-10 max-w-xs sm:max-w-sm">
              <h3 className="text-xl sm:text-2xl lg:text-[26px] font-bold text-[#14140F] dark:text-white tracking-[-0.02em] leading-tight mb-2.5">
                Live Gourmet Dining
              </h3>
              <p className="text-xs sm:text-[14px] text-[#542B1B] dark:text-white/80 font-normal leading-relaxed">
                Sizzling live street chaat, slow-cooked royal curries in warm brass chafing dishes, and artisanal fresh mithai that guests rave about.
              </p>
            </div>

            {/* Concentric Aroma Rings in Website's Exact Brand Orange (#FF5500 & #FF8C5F) */}
            <div className="absolute right-[-20px] sm:right-[-10px] top-1/2 -translate-y-1/2 w-48 sm:w-64 h-48 sm:h-64 pointer-events-none opacity-90">
              <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
                {/* Outer Ring */}
                <ellipse 
                  cx="150" 
                  cy="100" 
                  rx="75" 
                  ry="92" 
                  stroke="#FF8C5F" 
                  strokeWidth="15" 
                  opacity="0.75" 
                />
                {/* Middle Ring */}
                <ellipse 
                  cx="150" 
                  cy="100" 
                  rx="52" 
                  ry="65" 
                  stroke="#FF7034" 
                  strokeWidth="14" 
                  opacity="0.88" 
                />
                {/* Inner Ring */}
                <ellipse 
                  cx="150" 
                  cy="100" 
                  rx="30" 
                  ry="38" 
                  stroke="#FF5500" 
                  strokeWidth="13" 
                  opacity="0.98" 
                />
              </svg>
            </div>
          </motion.div>

          {/* CARD 4: Brand Yellow (#FFBE00) with Overlapping Circular Discs Graphic */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="md:col-span-5 bg-[#FFF9E6] dark:bg-[#241E0F] rounded-[28px] sm:rounded-[34px] p-7 sm:p-9 lg:p-10 relative overflow-hidden flex flex-col justify-between min-h-[220px] sm:min-h-[260px] border border-[#FFBE00]/35 dark:border-[#FFBE00]/20 group hover:shadow-lg transition-all duration-300"
          >
            <div className="relative z-10 max-w-[260px] sm:max-w-[290px]">
              <h3 className="text-xl sm:text-2xl lg:text-[26px] font-bold text-[#14140F] dark:text-white tracking-[-0.02em] leading-tight mb-2.5">
                Instagram-Worthy Aesthetic
              </h3>
              <p className="text-xs sm:text-[14px] text-[#4F3C12] dark:text-white/80 font-normal leading-relaxed">
                Golden shimmer walls, customized neon typography, curated photo corners, and viral reel coverage built for social media.
              </p>
            </div>

            {/* Overlapping Discs in Website's Exact Brand Yellow (#FFBE00) */}
            <div className="absolute right-[-15px] bottom-[-15px] sm:bottom-[-10px] w-48 sm:w-56 h-48 sm:h-56 pointer-events-none opacity-90">
              <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
                <circle cx="110" cy="80" r="50" fill="#FFD04D" opacity="0.65" />
                <circle cx="145" cy="135" r="46" fill="#FFBE00" opacity="0.8" />
                <circle cx="70" cy="145" r="38" fill="#FFE58F" opacity="0.5" />
              </svg>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
