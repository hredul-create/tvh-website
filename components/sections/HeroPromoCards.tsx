"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HeroPromoCards() {
  return (
    <>
      <section id="quick-promo" className="relative z-20 pt-8 sm:pt-12 pb-14 sm:pb-20 overflow-hidden">
        {/* Crisp Dotted Background Grid with Center Spotlight Gradient Mask */}
        <div 
          className="hero-dot-grid absolute inset-0 pointer-events-none z-0" 
          style={{
            maskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, black 20%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0.15) 75%, transparent 90%)",
            WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, black 20%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0.15) 75%, transparent 90%)"
          }}
        />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
          
          {/* Section Heading on top of the cards */}
          <div className="text-center mb-10 sm:mb-12 md:mb-14 max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-block px-5 py-2 rounded-full bg-brand-perk/10 border border-brand-perk/30 text-brand-perk font-bold text-xs sm:text-sm uppercase tracking-widest mb-4 shadow-[0_0_20px_rgba(190,255,80,0.15)]"
            >
              Choose Your Experience
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl font-medium text-white tracking-[-0.03em] leading-tight mb-4"
            >
              How Do You Want to <span className="font-serif italic font-normal text-brand-perk">Celebrate?</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg md:text-xl text-white/75 max-w-2xl mx-auto font-medium leading-relaxed"
            >
              Order gourmet party boxes, experience live chef buffets, or plan a complete turnkey celebration with our experts.
            </motion.p>
          </div>

          {/* Cards Grid: 3 Responsive Square Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-6 lg:gap-8 max-w-6xl mx-auto">
            
            {/* CARD 1: THE VIBE BOX */}
            <Link href="/the-vibe-box" className="block h-full group focus:outline-none">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="bg-white/[0.04] hover:bg-white/[0.06] backdrop-blur-md rounded-[28px] sm:rounded-[34px] md:rounded-[36px] p-6 sm:p-7 lg:p-8 relative overflow-hidden flex flex-col justify-between aspect-square min-h-[340px] sm:min-h-[360px] cursor-pointer shadow-[0_12px_32px_rgba(0,0,0,0.35)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.55)] border border-white/10 hover:border-brand-perk/40 transition-all duration-300 h-full"
              >
                {/* Subtle Top-Right Watermark Number matching site steps */}
                <div className="absolute -top-2 -right-1 sm:-top-3 sm:-right-2 text-7xl sm:text-8xl font-black text-white/[0.03] group-hover:text-brand-perk/[0.06] select-none transition-colors pointer-events-none">
                  01
                </div>

                {/* Text Content */}
                <div className="relative z-20 w-full pr-2">
                  <h3 className="font-medium text-xl sm:text-2xl lg:text-[26px] xl:text-[28px] text-white uppercase tracking-[-0.02em] leading-tight group-hover:text-brand-perk transition-colors duration-200 whitespace-nowrap">
                    THE VIBE BOX
                  </h3>
                  <p className="text-[11px] sm:text-xs md:text-[11px] lg:text-xs font-bold text-white/60 uppercase tracking-wider mt-1 sm:mt-1.5 whitespace-nowrap">
                    FROM RESTAURANTS &amp; CHEFS
                  </p>
                  <div className="mt-2.5 sm:mt-3 flex flex-wrap gap-2 items-center">
                    <span className="inline-flex items-center px-2.5 sm:px-3 py-1 rounded-full bg-brand-perk text-[#14140F] font-black text-[10px] sm:text-[11px] tracking-wide uppercase shadow-sm whitespace-nowrap">
                      SIGNATURE DROP &amp; GO
                    </span>
                  </div>
                </div>

                {/* Bottom Circular Action Button */}
                <div className="relative z-20 mt-auto pt-4 sm:pt-6">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full bg-white/[0.06] border border-white/10 text-brand-perk group-hover:bg-brand-perk group-hover:text-[#14140F] group-hover:border-transparent flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:shadow-[0_0_25px_rgba(190,255,80,0.4)] transition-all duration-300">
                    <ArrowRight className="w-5 h-5 sm:w-5 sm:h-5 stroke-[2.75] group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>

                {/* Real Vibe Box Packaging Asset at Bottom Right with Enhanced Drop Shadow */}
                <div className="absolute bottom-2 right-1 sm:bottom-2.5 sm:right-1.5 lg:bottom-2.5 lg:right-2 w-[185px] sm:w-[215px] md:w-[195px] lg:w-[235px] xl:w-[255px] h-[150px] sm:h-[175px] md:h-[160px] lg:h-[195px] xl:h-[210px] pointer-events-none group-hover:scale-105 group-hover:-rotate-1 transition-transform duration-500 ease-out">
                  <Image
                    src="/3d-elements/the_vibe_box_shadow.png"
                    alt="The Vibe Box Real Party Box"
                    fill
                    className="object-contain object-bottom-right drop-shadow-[0_18px_32px_rgba(0,0,0,0.32)]"
                    sizes="(max-width: 640px) 200px, (max-width: 1024px) 220px, 260px"
                    priority
                  />
                </div>
              </motion.div>
            </Link>

            {/* CARD 2: EVENT360 */}
            <Link href="/event360" className="block h-full group focus:outline-none">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3, ease: "easeOut", delay: 0.08 }}
                className="bg-white/[0.04] hover:bg-white/[0.06] backdrop-blur-md rounded-[28px] sm:rounded-[34px] md:rounded-[36px] p-6 sm:p-7 lg:p-8 relative overflow-hidden flex flex-col justify-between aspect-square min-h-[340px] sm:min-h-[360px] cursor-pointer shadow-[0_12px_32px_rgba(0,0,0,0.35)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.55)] border border-white/10 hover:border-brand-perk/40 transition-all duration-300 h-full"
              >
                {/* Subtle Top-Right Watermark Number matching site steps */}
                <div className="absolute -top-2 -right-1 sm:-top-3 sm:-right-2 text-7xl sm:text-8xl font-black text-white/[0.03] group-hover:text-brand-perk/[0.06] select-none transition-colors pointer-events-none">
                  02
                </div>

                {/* Text Content */}
                <div className="relative z-20 w-full pr-2">
                  <h3 className="font-medium text-xl sm:text-2xl lg:text-[26px] xl:text-[28px] text-white uppercase tracking-[-0.02em] leading-tight group-hover:text-brand-perk transition-colors duration-200 whitespace-nowrap">
                    EVENT360
                  </h3>
                  <p className="text-[11px] sm:text-xs md:text-[11px] lg:text-xs font-bold text-white/60 uppercase tracking-wider mt-1 sm:mt-1.5 whitespace-nowrap">
                    END-TO-END CELEBRATIONS
                  </p>
                  <div className="mt-2.5 sm:mt-3 flex flex-wrap gap-2 items-center">
                    <span className="inline-flex items-center px-2.5 sm:px-3 py-1 rounded-full bg-brand-perk text-[#14140F] font-black text-[10px] sm:text-[11px] tracking-wide uppercase shadow-sm whitespace-nowrap">
                      ALL-IN-ONE SETUP
                    </span>
                  </div>
                </div>

                {/* Bottom Circular Action Button */}
                <div className="relative z-20 mt-auto pt-4 sm:pt-6">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full bg-white/[0.06] border border-white/10 text-brand-perk group-hover:bg-brand-perk group-hover:text-[#14140F] group-hover:border-transparent flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:shadow-[0_0_25px_rgba(190,255,80,0.4)] transition-all duration-300">
                    <ArrowRight className="w-5 h-5 sm:w-5 sm:h-5 stroke-[2.75] group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>

                {/* Realistic Event360 Vibrant Celebration Elements at Bottom Right */}
                <div className="absolute bottom-1 right-0 sm:bottom-1.5 sm:right-0.5 lg:bottom-2 lg:right-1 w-[165px] sm:w-[195px] md:w-[175px] lg:w-[215px] xl:w-[235px] h-[160px] sm:h-[190px] md:h-[170px] lg:h-[210px] xl:h-[230px] pointer-events-none group-hover:scale-105 group-hover:-rotate-1 transition-transform duration-500 ease-out">
                  <Image
                    src="/3d-elements/event360_vibrant_final.png"
                    alt="Event360 Colorful Celebration Elements"
                    fill
                    className="object-contain object-bottom-right drop-shadow-[0_15px_26px_rgba(0,0,0,0.25)]"
                    sizes="(max-width: 640px) 190px, (max-width: 1024px) 210px, 240px"
                    priority
                  />
                </div>
              </motion.div>
            </Link>

            {/* CARD 3: BUFFET + LIVE */}
            <Link href="/buffet-live" className="block h-full group focus:outline-none">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3, ease: "easeOut", delay: 0.16 }}
                className="bg-white/[0.04] hover:bg-white/[0.06] backdrop-blur-md rounded-[28px] sm:rounded-[34px] md:rounded-[36px] p-6 sm:p-7 lg:p-8 relative overflow-hidden flex flex-col justify-between aspect-square min-h-[340px] sm:min-h-[360px] cursor-pointer shadow-[0_12px_32px_rgba(0,0,0,0.35)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.55)] border border-white/10 hover:border-brand-perk/40 transition-all duration-300 h-full"
              >
                {/* Subtle Top-Right Watermark Number matching site steps */}
                <div className="absolute -top-2 -right-1 sm:-top-3 sm:-right-2 text-7xl sm:text-8xl font-black text-white/[0.03] group-hover:text-brand-perk/[0.06] select-none transition-colors pointer-events-none">
                  03
                </div>

                {/* Text Content */}
                <div className="relative z-20 w-full pr-2">
                  <h3 className="font-medium text-xl sm:text-2xl lg:text-[26px] xl:text-[28px] text-white uppercase tracking-[-0.02em] leading-tight group-hover:text-brand-perk transition-colors duration-200 whitespace-nowrap">
                    BUFFET + LIVE
                  </h3>
                  <p className="text-[11px] sm:text-xs md:text-[11px] lg:text-xs font-bold text-white/60 uppercase tracking-wider mt-1 sm:mt-1.5 whitespace-nowrap">
                    HOT SPREADS &amp; LIVE CHEFS
                  </p>
                  <div className="mt-2.5 sm:mt-3 flex flex-wrap gap-2 items-center">
                    <span className="inline-flex items-center px-2.5 sm:px-3 py-1 rounded-full bg-brand-perk text-[#14140F] font-black text-[10px] sm:text-[11px] tracking-wide uppercase shadow-sm whitespace-nowrap">
                      LIVE FOOD STATIONS
                    </span>
                  </div>
                </div>

                {/* Bottom Circular Action Button */}
                <div className="relative z-20 mt-auto pt-4 sm:pt-6">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full bg-white/[0.06] border border-white/10 text-brand-perk group-hover:bg-brand-perk group-hover:text-[#14140F] group-hover:border-transparent flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:shadow-[0_0_25px_rgba(190,255,80,0.4)] transition-all duration-300">
                    <ArrowRight className="w-5 h-5 sm:w-5 sm:h-5 stroke-[2.75] group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>

                {/* Gourmet Buffet & Live Catering Asset at Bottom Right */}
                <div className="absolute bottom-1 right-0.5 sm:bottom-1.5 sm:right-1 lg:bottom-2 lg:right-1.5 w-[185px] sm:w-[215px] md:w-[195px] lg:w-[240px] xl:w-[260px] h-[155px] sm:h-[180px] md:h-[165px] lg:h-[200px] xl:h-[215px] pointer-events-none group-hover:scale-105 group-hover:-rotate-1 transition-transform duration-500 ease-out">
                  <Image
                    src="/3d-elements/buffet_live_final.png"
                    alt="Buffet and Live Counters Gourmet Catering"
                    fill
                    className="object-contain object-bottom-right drop-shadow-[0_16px_28px_rgba(0,0,0,0.32)]"
                    sizes="(max-width: 640px) 200px, (max-width: 1024px) 220px, 260px"
                    priority
                  />
                </div>
              </motion.div>
            </Link>

          </div>
        </div>
      </section>
    </>
  );
}
