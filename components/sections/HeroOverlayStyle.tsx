"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Button from "../Button";
import ContactModal from "../ContactModal";

const carouselImages = [
  { src: "/hero-carousel/catering.jpg", alt: "Live Party Catering with The Vibe House Staff" },
  { src: "/hero-carousel/aviator-stage.jpg", alt: "Aviator Theme Birthday Backdrop & Stage Decor" },
  { src: "/hero-carousel/cake.jpg", alt: "Custom Fairytale Castle Birthday Cake" },
  { src: "/hero-carousel/celebration.jpg", alt: "Family Birthday Celebration with Cake Cutting" },
  { src: "/hero-carousel/stage-decor.jpg", alt: "Theme Birthday Backdrop & Stage Decor" },
  { src: "/hero-carousel/animal-train-cake.jpg", alt: "Animal Train & Airplane Themed First Birthday Cake" },
];

export default function HeroOverlayStyle() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="relative pt-36 sm:pt-40 md:pt-44 pb-24 sm:pb-32 overflow-hidden transparent">
      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* Horizontal Background Photo Carousel */}
      <div 
        className="absolute top-[250px] sm:top-[270px] md:top-[285px] bottom-16 md:bottom-20 inset-x-0 overflow-hidden pointer-events-none z-0 flex items-start"
        style={{
          maskImage: "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)"
        }}
      >
        <motion.div
          className="flex gap-6 md:gap-8 shrink-0"
          animate={{ x: ["-50%", "0%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 56,
          }}
        >
          {[...carouselImages, ...carouselImages].map((item, idx) => (
            <div
              key={idx}
              className="relative w-[280px] sm:w-[360px] md:w-[410px] lg:w-[450px] h-[520px] sm:h-[660px] md:h-[720px] lg:h-[760px] rounded-[2.5rem] lg:rounded-[3rem] overflow-hidden border border-[#14140F]/10 dark:border-white/15 shadow-xl dark:shadow-[0_25px_60px_rgba(0,0,0,0.85)] bg-[#141414] shrink-0"
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30 dark:from-black/85 dark:via-black/45 dark:to-black/65 pointer-events-none" />
            </div>
          ))}
        </motion.div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10 text-center">
        
        {/* Main Content Block */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="max-w-4xl mx-auto mb-10 sm:mb-12 relative z-20"
        >
          {/* Top Section: India's Leading End-To-End Solution */}
          <div className="mb-6 sm:mb-10">
            <p className="text-xs sm:text-base md:text-xl font-black text-[#14140F] dark:text-white/90 mb-3 sm:mb-5 tracking-widest uppercase">
              <span className="text-xl sm:text-3xl md:text-5xl font-black text-[#4D7C0F] dark:text-brand-perk tracking-wider inline-block mr-1">INDIA&apos;S</span> LEADING END-TO-END SOLUTION FOR:
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              <span className="px-3.5 py-1.5 sm:px-6 sm:py-3 rounded-full font-bold text-xs sm:text-sm md:text-base text-[#14140F] dark:text-white/90 bg-white/90 dark:bg-white/10 border border-[#14140F]/10 dark:border-white/15 backdrop-blur-md shadow-sm">
                House Parties 🎉
              </span>
              <span className="px-3.5 py-1.5 sm:px-6 sm:py-3 rounded-full font-bold text-xs sm:text-sm md:text-base text-[#14140F] dark:text-white/90 bg-white/90 dark:bg-white/10 border border-[#14140F]/10 dark:border-white/15 backdrop-blur-md shadow-sm">
                Birthdays 🎂
              </span>
              <span className="px-3.5 py-1.5 sm:px-6 sm:py-3 rounded-full font-bold text-xs sm:text-sm md:text-base text-[#14140F] dark:text-white/90 bg-white/90 dark:bg-white/10 border border-[#14140F]/10 dark:border-white/15 backdrop-blur-md shadow-sm">
                Corporate Events 💼
              </span>
              <span className="px-3.5 py-1.5 sm:px-6 sm:py-3 rounded-full font-bold text-xs sm:text-sm md:text-base text-[#14140F]/70 dark:text-white/70 bg-white/70 dark:bg-white/5 border border-[#14140F]/10 dark:border-white/10 backdrop-blur-md shadow-sm">
                and more... ✨
              </span>
            </div>
          </div>
          
          {/* Headline + Subtitle + CTA Block */}
          <div className="relative">
            <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-[7.5rem] font-black text-[#14140F] dark:text-white leading-[1.08] mb-5 sm:mb-6 tracking-tight drop-shadow-[0_2px_12px_rgba(255,255,255,0.95)] dark:drop-shadow-xl">
              Party tumhari.<br/>
              <span className="text-[#4D7C0F] dark:text-brand-perk">Tension humari.</span>
            </h1>
            
            <p className="text-base sm:text-lg md:text-2xl text-[#1E293B] dark:text-white/80 mb-8 sm:mb-10 max-w-3xl mx-auto font-semibold drop-shadow-[0_1px_8px_rgba(255,255,255,0.95)] dark:drop-shadow-md px-2">
              Enjoy your own party. Food, decor, staff, and cleanup—delivered seamlessly.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <Button 
                size="lg" 
                onClick={() => setIsModalOpen(true)}
                className="w-full sm:w-auto font-bold px-10 bg-brand-perk text-[#14140F] hover:bg-[#a6e546] border-none shadow-[0_0_30px_rgba(190,255,80,0.3)] cursor-pointer"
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
                  className="w-full sm:w-auto font-bold px-10 text-[#14140F] dark:text-white border-[#14140F]/15 dark:border-white/20 bg-white/80 dark:bg-transparent hover:bg-white dark:hover:bg-white/10 backdrop-blur-sm shadow-sm"
                >
                  Download App
                </Button>
              </a>
            </div>

            <div className="mb-12">
              <div className="inline-block px-6 py-2 rounded-full bg-white/90 dark:bg-white/10 text-[#14140F] dark:text-white font-bold text-xs md:text-sm uppercase tracking-widest border border-[#14140F]/10 dark:border-white/15 shadow-sm backdrop-blur-sm">
                Stop Stressing. Start Celebrating.
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-[#14140F]/10 dark:border-white/10 max-w-2xl mx-auto flex items-center justify-center">
            <div className="flex items-center gap-4 sm:gap-6 bg-white/90 dark:bg-black/40 backdrop-blur-md px-6 sm:px-8 py-3.5 sm:py-4 rounded-3xl border border-[#14140F]/10 dark:border-white/15 shadow-xl hover:border-brand-perk/40 transition-colors">
              <span className="text-4xl sm:text-6xl font-black text-[#4D7C0F] dark:text-brand-perk tracking-tight drop-shadow-[0_0_25px_rgba(190,255,80,0.5)] leading-none">
                500+
              </span>
              <div className="text-left">
                <div className="text-sm sm:text-lg font-black text-[#14140F] dark:text-white uppercase tracking-wider leading-tight">
                  Successful Events
                </div>
                <div className="text-xs sm:text-sm text-[#4B5563] dark:text-white/70 font-semibold tracking-wide mt-0.5">
                  Trusted across Homes & Offices
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="w-full relative z-20 mt-20 md:mt-32 py-6 border-y border-white/5 bg-black/20 flex overflow-hidden">
        <motion.div 
          className="flex whitespace-nowrap gap-8 items-center"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
        >
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex gap-8 items-center">
              <span className="text-white/30 font-bold uppercase tracking-[0.2em] text-sm">✦ Premium Food</span>
              <span className="text-white/30 font-bold uppercase tracking-[0.2em] text-sm">✦ Immersive Decor</span>
              <span className="text-white/30 font-bold uppercase tracking-[0.2em] text-sm">✦ Live Chefs</span>
              <span className="text-white/30 font-bold uppercase tracking-[0.2em] text-sm">✦ Seamless Execution</span>
              <span className="text-white/30 font-bold uppercase tracking-[0.2em] text-sm">✦ End-To-End Management</span>
              <span className="text-white/30 font-bold uppercase tracking-[0.2em] text-sm">✦ Curated Playlists</span>
              <span className="text-white/30 font-bold uppercase tracking-[0.2em] text-sm">✦ Custom Cakes</span>
              <span className="text-white/30 font-bold uppercase tracking-[0.2em] text-sm">✦ Unforgettable Vibes</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
