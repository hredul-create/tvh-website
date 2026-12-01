"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Flame, ChefHat, UtensilsCrossed, ShieldCheck } from "lucide-react";
import PackageCustomizer from "@/components/sections/PackageCustomizer";
import Footer from "@/components/Footer";

export default function BuffetLiveClient() {
  return (
    <div className="min-h-screen bg-[#0F0F12] text-white">
      {/* Top Banner / Hero Header */}
      <section className="pt-28 sm:pt-36 pb-10 sm:pb-14 relative overflow-hidden">
        {/* Ambient background glows */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-brand-perk/10 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
          {/* Breadcrumb & Back Link */}
          <div className="mb-6 sm:mb-8">
            <Link 
              href="/"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-white/60 hover:text-brand-perk transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span>Back to Home</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-perk/10 border border-brand-perk/30 text-brand-perk font-bold text-xs uppercase tracking-widest mb-4 shadow-[0_0_20px_rgba(190,255,80,0.15)]">
                <Flame className="w-3.5 h-3.5 text-brand-perk" />
                <span>Hot Spreads &amp; Live Chefs</span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-[1.08] mb-4">
                Buffet + <span className="text-brand-perk drop-shadow-[0_0_25px_rgba(190,255,80,0.35)]">Live</span>
              </h1>

              <p className="text-base sm:text-lg md:text-xl text-white/75 max-w-2xl font-medium leading-relaxed mb-6">
                Elevate your gathering with live culinary chef counters, sizzling food stations, and hot gourmet buffet spreads served in polished brass chafers with full service.
              </p>

              {/* Quick Feature Badges */}
              <div className="flex flex-wrap gap-3 sm:gap-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs sm:text-sm font-semibold text-white/80">
                  <ChefHat className="w-4 h-4 text-brand-perk" />
                  <span>Live Uniformed Chefs</span>
                </div>
                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs sm:text-sm font-semibold text-white/80">
                  <UtensilsCrossed className="w-4 h-4 text-brand-perk" />
                  <span>Polished Brass Chafers</span>
                </div>
                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs sm:text-sm font-semibold text-white/80">
                  <ShieldCheck className="w-4 h-4 text-brand-perk" />
                  <span>Full Service &amp; Cleanup</span>
                </div>
              </div>
            </div>

            {/* Right Hero Graphic: Large Buffet & Live Asset */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[480px] aspect-[4/3] flex items-center justify-center">
                <div className="absolute inset-0 bg-brand-perk/10 rounded-full blur-[80px] pointer-events-none" />
                <Image
                  src="/3d-elements/buffet_live_final.png"
                  alt="Buffet and Live Counters Gourmet Catering"
                  width={500}
                  height={400}
                  className="object-contain drop-shadow-[0_25px_45px_rgba(0,0,0,0.55)] relative z-10 hover:scale-105 transition-transform duration-500 ease-out"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The 3 Tiers Flow: Curated Collections, Choose & Customize, and Catalog Grid */}
      <PackageCustomizer initialService="the-vibe-buffet" />

      {/* Footer */}
      <Footer />
    </div>
  );
}
