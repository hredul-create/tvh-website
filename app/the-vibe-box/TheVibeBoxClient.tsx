"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Sparkles, ChefHat, Clock, ShieldCheck } from "lucide-react";
import PackageCustomizer from "@/components/sections/PackageCustomizer";
import Footer from "@/components/Footer";
import VibeBox3D from "@/components/3d/VibeBox3D";

export default function TheVibeBoxClient() {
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
                <Sparkles className="w-3.5 h-3.5 text-brand-perk" />
                <span>Signature Drop &amp; Go</span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-[1.08] mb-4">
                The Vibe <span className="text-brand-perk drop-shadow-[0_0_25px_rgba(190,255,80,0.35)]">Box</span>
              </h1>

              <p className="text-base sm:text-lg md:text-xl text-white/75 max-w-2xl font-medium leading-relaxed mb-6">
                Hosting a party for 6 to 15 people? The Vibe Box makes it completely hassle-free.
              </p>

              {/* Quick Feature Badges */}
              <div className="flex flex-wrap gap-3 sm:gap-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs sm:text-sm font-semibold text-white/80">
                  <ChefHat className="w-4 h-4 text-brand-perk" />
                  <span>Chef-Curated Menus</span>
                </div>
                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs sm:text-sm font-semibold text-white/80">
                  <Clock className="w-4 h-4 text-brand-perk" />
                  <span>Drop &amp; Go Delivery</span>
                </div>
                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs sm:text-sm font-semibold text-white/80">
                  <ShieldCheck className="w-4 h-4 text-brand-perk" />
                  <span>100% Quality Guaranteed</span>
                </div>
              </div>
            </div>

            {/* Right Hero Graphic: Large Interactive 3D Vibe Box */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="w-full max-w-[540px]"
              >
                <VibeBox3D size="lg" interactive={true} />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* The 3 Tiers Flow: Curated Collections, Choose & Customize, and Catalog Grid */}
      <PackageCustomizer initialService="the-vibe-box" />

      {/* Footer */}
      <Footer />
    </div>
  );
}
