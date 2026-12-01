"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Button from "../Button";
import ContactModal from "../ContactModal";

const carouselImages = [
  { src: "/hero-carousel/catering.jpg", alt: "Gourmet Live Catering" },
  { src: "/hero-carousel/cake.jpg", alt: "Custom Theme Cakes" },
  { src: "/hero-carousel/aviator-stage.jpg", alt: "Immersive Stage & Decor" },
  { src: "/hero-carousel/celebration.jpg", alt: "Family Celebrations" },
  { src: "/hero-carousel/stage-decor.jpg", alt: "Complete Setup & Staff" },
  { src: "/hero-carousel/animal-train-cake.jpg", alt: "Bespoke Birthday Themes" },
];

export default function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="relative pt-24 sm:pt-28 md:pt-32 pb-12 sm:pb-16 overflow-hidden bg-transparent">
      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* Crisp Dotted Background Grid with Center Spotlight Gradient Mask */}
      <div 
        className="hero-dot-grid absolute inset-0 pointer-events-none z-0" 
        style={{
          maskImage: "radial-gradient(ellipse 55% 55% at 50% 40%, black 15%, rgba(0,0,0,0.6) 45%, rgba(0,0,0,0.15) 70%, transparent 85%)",
          WebkitMaskImage: "radial-gradient(ellipse 55% 55% at 50% 40%, black 15%, rgba(0,0,0,0.6) 45%, rgba(0,0,0,0.15) 70%, transparent 85%)"
        }}
      />

      {/* Soft Top Ambient Accent */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[250px] bg-brand-perk/5 dark:bg-brand-perk/10 rounded-full blur-3xl pointer-events-none" />

      {/* Hero Text & CTA Container (Clean, Centered, Spacious) */}
      <div className="container mx-auto px-4 sm:px-6 max-w-5xl relative z-10 text-center">
        
        {/* Social Proof Pill Badge (Matching Image 1) */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white dark:bg-white/10 border border-[#14140F]/10 dark:border-white/15 shadow-sm mb-3.5 sm:mb-4"
        >
          {/* Avatar Stack */}
          <div className="flex -space-x-2 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=64&h=64&fit=crop&crop=faces" 
              className="inline-block w-6 h-6 rounded-full ring-2 ring-white dark:ring-[#14140F] object-cover" 
              alt="Host" 
            />
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=faces" 
              className="inline-block w-6 h-6 rounded-full ring-2 ring-white dark:ring-[#14140F] object-cover" 
              alt="Host" 
            />
            <img 
              src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=64&h=64&fit=crop&crop=faces" 
              className="inline-block w-6 h-6 rounded-full ring-2 ring-white dark:ring-[#14140F] object-cover" 
              alt="Host" 
            />
          </div>
          {/* Star Rating */}
          <div className="flex items-center text-amber-500 text-xs gap-0.5">
            <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
            <span className="font-bold text-[#14140F] dark:text-white ml-1">4.9</span>
          </div>
          <span className="text-[#14140F]/20 dark:text-white/20">|</span>
          <span className="text-xs font-semibold text-[#14140F]/80 dark:text-white/80">
            500+ Celebrations Hosted
          </span>
        </motion.div>

        {/* Categories Tag Pills */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-4 sm:mb-5"
        >
          <span className="px-3.5 py-1.5 rounded-full font-medium text-xs sm:text-sm text-[#14140F] dark:text-white/90 bg-white dark:bg-white/10 border border-[#14140F]/10 dark:border-white/15 shadow-sm">
            House Parties 🎉
          </span>
          <span className="px-3.5 py-1.5 rounded-full font-medium text-xs sm:text-sm text-[#14140F] dark:text-white/90 bg-white dark:bg-white/10 border border-[#14140F]/10 dark:border-white/15 shadow-sm">
            Birthdays 🎂
          </span>
          <span className="px-3.5 py-1.5 rounded-full font-medium text-xs sm:text-sm text-[#14140F] dark:text-white/90 bg-white dark:bg-white/10 border border-[#14140F]/10 dark:border-white/15 shadow-sm">
            Corporate Events 💼
          </span>
          <span className="px-3.5 py-1.5 rounded-full font-medium text-xs sm:text-sm text-[#14140F]/70 dark:text-white/70 bg-white/70 dark:bg-white/5 border border-[#14140F]/10 dark:border-white/10 shadow-sm">
            and more... ✨
          </span>
        </motion.div>

        {/* Main Prominent Headline Matching Image 1 Typography */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.75rem] font-medium text-[#14140F] dark:text-white leading-[1.08] tracking-[-0.035em] mb-4 sm:mb-4"
        >
          Party tumhari.<br />
          <span className="font-serif italic font-normal text-[#4D7C0F] dark:text-brand-perk tracking-normal text-[1.08em]">
            Tension humari.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18 }}
          className="text-base sm:text-lg md:text-xl text-[#4B5563] dark:text-white/80 mb-6 sm:mb-7 max-w-2xl mx-auto font-medium leading-relaxed"
        >
          Enjoy your own party. Food, decor, staff, and cleanup—delivered seamlessly.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-3.5 mb-3"
        >
          <Button
            size="lg"
            onClick={() => setIsModalOpen(true)}
            className="w-full sm:w-auto font-bold px-8 sm:px-10 py-3.5 bg-brand-perk text-[#14140F] hover:bg-[#a6e546] border border-[#14140F]/20 dark:border-none shadow-[0_4px_20px_rgba(190,255,80,0.35)] cursor-pointer rounded-2xl"
          >
            Book an Event
          </Button>
          <a
            href="https://play.google.com/store/apps/details?id=com.localzi.nxtmeal&pcampaignid=web_share"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto"
          >
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto font-bold px-8 sm:px-10 py-3.5 text-[#14140F] dark:text-white border-[#14140F]/15 dark:border-white/20 bg-white dark:bg-white/5 hover:bg-gray-50 dark:hover:bg-white/10 shadow-sm rounded-2xl"
            >
              Download App
            </Button>
          </a>
        </motion.div>

        {/* Stop Stressing Tagline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-8 sm:mb-10 md:mb-12"
        >
          <span className="inline-block text-[11px] sm:text-xs uppercase tracking-widest font-bold text-[#14140F]/50 dark:text-white/40">
            STOP STRESSING. START CELEBRATING.
          </span>
        </motion.div>

      </div>

      {/* Horizontal Card Showcase (Placed Below Text Like Image 1) */}
      <div 
        className="relative w-full overflow-hidden pt-2 pb-6"
        style={{
          maskImage: "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)"
        }}
      >
        <motion.div
          className="flex gap-5 sm:gap-6 md:gap-7 shrink-0"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 48,
          }}
        >
          {[...carouselImages, ...carouselImages].map((item, idx) => (
            <div
              key={idx}
              className="relative w-[280px] sm:w-[340px] md:w-[380px] lg:w-[420px] h-[320px] sm:h-[380px] md:h-[420px] rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden border border-[#14140F]/10 dark:border-white/12 shadow-[0_12px_32px_-4px_rgba(20,20,15,0.08)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.7)] bg-white dark:bg-[#141414] shrink-0 group hover:scale-[1.02] transition-transform duration-300"
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              {/* Subtle Bottom Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
              {/* Clean Floating Badge at bottom */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                <span className="px-3.5 py-1.5 rounded-full bg-white/95 dark:bg-black/80 text-[#14140F] dark:text-white backdrop-blur-md border border-[#14140F]/10 dark:border-white/20 text-xs font-bold tracking-wide shadow-md">
                  {item.alt}
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

    </section>
  );
}
