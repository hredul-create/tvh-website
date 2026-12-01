"use client";

import Image from "next/image";
import { Instagram, Globe, ArrowUpRight } from "lucide-react";

// ============================================================================
// Gallery Items Partitioned into 3 Columns (4 unique curated photos each)
// ============================================================================
const column1Items = [
  {
    src: "/gallery/chat_fairytale_cake.jpg",
    title: "Fairytale Castle Cake",
    category: "Custom Cake",
    alt: "Custom two-tier fairy birthday cake with castle topper and pink fondant bow",
    objectPosition: "object-center",
  },
  {
    src: "/gallery/chat_balloon_arch.jpg",
    title: "Pastel Balloon Archway Entrance",
    category: "Entrance Decor",
    alt: "Grand pastel pink, lavender and chrome balloon arch entrance",
    objectPosition: "object-center",
  },
  {
    src: "/gallery/gdrive_event_2.jpg",
    title: "Artisanal Dessert Station",
    category: "Dessert Counter",
    alt: "Live dessert station featuring golden Kesar Lencha sweet bowl display",
    objectPosition: "object-center",
  },
  {
    src: "/gallery/chat_fairy_welcome.jpg",
    title: "Enchanted Welcome Board",
    category: "Welcome Decor",
    alt: "Fairy themed customized floral welcome arch and celebration standee",
    objectPosition: "object-center",
  },
];

const column2Items = [
  {
    src: "/gallery/gdrive_event_1.jpg",
    title: "Royal Brass Buffet Catering",
    category: "Live Catering",
    alt: "Live party catering buffet chafing dish with authentic Dal Amritsari",
    objectPosition: "object-center",
  },
  {
    src: "/gallery/gdrive_event_8.jpg",
    title: "Live Street Food & Chaat Counter",
    category: "Live Counter",
    alt: "Professional chef serving fresh bhel and savory snacks at live chaat counter",
    objectPosition: "object-center",
  },
  {
    src: "/gallery/gdrive_event_5.jpg",
    title: "Safari Train & Airplane Cake",
    category: "Custom Cake",
    alt: "Two-tier first birthday cake featuring animal train and blue airplane",
    objectPosition: "object-center",
  },
  {
    src: "/gallery/gdrive_event_7.jpg",
    title: "Festive Banquet Lighting & Dining",
    category: "Venue Setup",
    alt: "Indoor event hall with ambient lighting, table arrangements and party staff",
    objectPosition: "object-center",
  },
];

const column3Items = [
  {
    src: "/gallery/chat_stage_one.jpg",
    title: "Milestone Family Celebration",
    category: "Celebration",
    alt: "Mother and baby celebrating on lighted fairy stage with butterfly wings",
    objectPosition: "object-center",
  },
  {
    src: "/gallery/gdrive_event_4.jpg",
    title: "Aviator Theme Stage Decor",
    category: "Stage Decor",
    alt: "Advik's First Birthday Aviator Time Flies balloon arch and stage backdrop",
    objectPosition: "object-bottom",
  },
  {
    src: "/gallery/gdrive_event_6.jpg",
    title: "Shimmer Wall & Marquee Setup",
    category: "Stage Decor",
    alt: "Full birthday stage decor with illuminated shimmer backdrop and giant ONE letters",
    objectPosition: "object-center",
  },
  {
    src: "/gallery/gdrive_event_3.jpg",
    title: "Golden Sequin & Floral Backdrop",
    category: "Backdrop Decor",
    alt: "Grand celebration backdrop with golden balloon garlands and fairy lights",
    objectPosition: "object-center",
  },
];

// Duplicate each list for seamless infinite looping
const col1 = [...column1Items, ...column1Items];
const col2 = [...column2Items, ...column2Items];
const col3 = [...column3Items, ...column3Items];

interface GalleryItemType {
  src: string;
  title: string;
  category: string;
  alt: string;
  objectPosition: string;
}

const GalleryCard = ({ item }: { item: GalleryItemType }) => (
  <div className="group relative aspect-square rounded-xl sm:rounded-2xl lg:rounded-3xl overflow-hidden bg-neutral-100 dark:bg-neutral-900 border border-black/[0.06] dark:border-white/[0.08] shadow-xs hover:shadow-xl transition-all duration-300 shrink-0">
    <Image
      src={item.src} 
      alt={item.alt}
      fill
      sizes="(max-width: 640px) 33vw, (max-width: 1024px) 33vw, 33vw"
      className={`object-cover ${item.objectPosition} transition-transform duration-500 ease-out group-hover:scale-105`}
    />

    {/* Subtle Hover Gradient & Information Pill */}
    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-2.5 sm:p-5 pointer-events-none">
      <span className="inline-block self-start px-2 py-0.5 rounded-full text-[9px] sm:text-[11px] font-bold uppercase tracking-wider bg-[#BEFF50] text-[#14140F] mb-1 shadow-sm">
        {item.category}
      </span>
      <p className="text-white font-semibold text-[11px] sm:text-base leading-snug drop-shadow-sm line-clamp-2">
        {item.title}
      </p>
    </div>
  </div>
);

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 sm:py-28 relative transparent w-full overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10 w-full">
        
        {/* Header Layout: Title on left, Action/Social badges on right */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 gap-6">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#64748B] dark:text-white/50 font-bold block mb-2.5">
              WORKS
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#14140F] dark:text-white leading-[1.12]">
              Collaboration that <br className="hidden sm:inline" />
              <span className="font-serif italic font-normal text-[#4D7C0F] dark:text-brand-perk">moved the needle.</span>
            </h2>
          </div>

          {/* Social / Portfolio Links matching the top-right icon buttons */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a 
              href="https://www.instagram.com/thevibehouse.in" 
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="Instagram"
              title="Instagram"
              className="w-10 h-10 rounded-xl border border-black/10 dark:border-white/15 bg-white/70 dark:bg-white/[0.04] backdrop-blur-sm flex items-center justify-center text-[#14140F]/70 dark:text-white/70 hover:border-[#4D7C0F] dark:hover:border-brand-perk hover:text-[#3B6506] dark:hover:text-brand-perk transition-all shadow-xs"
            >
              <Instagram className="w-4 h-4" />
            </a>

            <a 
              href="#packages" 
              aria-label="Explore Catalog"
              title="Explore Catalog"
              className="w-10 h-10 rounded-xl border border-black/10 dark:border-white/15 bg-white/70 dark:bg-white/[0.04] backdrop-blur-sm flex items-center justify-center text-[#14140F]/70 dark:text-white/70 hover:border-[#4D7C0F] dark:hover:border-brand-perk hover:text-[#3B6506] dark:hover:text-brand-perk transition-all shadow-xs"
            >
              <Globe className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 3-COLUMN ANIMATED PARALLAX MARQUEE VIEWPORT                   */}
        {/* Col 1: Moving to TOP                                         */}
        {/* Col 2: Moving to BOTTOM                                      */}
        {/* Col 3: Moving to TOP                                         */}
        {/* ============================================================ */}
        <div className="relative overflow-hidden h-[540px] sm:h-[640px] md:h-[700px] lg:h-[760px] gallery-marquee-viewport rounded-2xl sm:rounded-3xl">
          
          {/* Top Fade Gradient Overlay */}
          <div className="absolute top-0 inset-x-0 h-20 sm:h-28 bg-gradient-to-b from-[#F8F9FA] dark:from-[#0a0a0c] via-[#F8F9FA]/80 dark:via-[#0a0a0c]/80 to-transparent pointer-events-none z-20" />

          {/* Bottom Fade Gradient Overlay */}
          <div className="absolute bottom-0 inset-x-0 h-24 sm:h-32 bg-gradient-to-t from-[#F8F9FA] dark:from-[#0a0a0c] via-[#F8F9FA]/80 dark:via-[#0a0a0c]/80 to-transparent pointer-events-none z-20" />

          {/* Grid of 3 Moving Columns */}
          <div className="grid grid-cols-3 gap-3 sm:gap-5 lg:gap-6 h-full">
            
            {/* COLUMN 1: Moving to TOP */}
            <div className="overflow-hidden h-full">
              <div className="flex flex-col gap-3 sm:gap-5 lg:gap-6 animate-gallery-up-1">
                {col1.map((item, idx) => (
                  <GalleryCard key={`col1-${idx}`} item={item} />
                ))}
              </div>
            </div>

            {/* COLUMN 2: Moving to BOTTOM (DOWN) */}
            <div className="overflow-hidden h-full">
              <div className="flex flex-col gap-3 sm:gap-5 lg:gap-6 animate-gallery-down">
                {col2.map((item, idx) => (
                  <GalleryCard key={`col2-${idx}`} item={item} />
                ))}
              </div>
            </div>

            {/* COLUMN 3: Moving to TOP */}
            <div className="overflow-hidden h-full">
              <div className="flex flex-col gap-3 sm:gap-5 lg:gap-6 animate-gallery-up-2">
                {col3.map((item, idx) => (
                  <GalleryCard key={`col3-${idx}`} item={item} />
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Action Button centered below the animated marquee */}
        <div className="text-center mt-8 sm:mt-10 relative z-20">
          <a
            href="https://www.instagram.com/thevibehouse.in"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white dark:bg-white/[0.08] border border-black/15 dark:border-white/20 hover:border-[#4D7C0F] dark:hover:border-brand-perk text-[#14140F] dark:text-white font-medium text-xs sm:text-sm tracking-wide shadow-xs hover:shadow-md transition-all active:scale-95 cursor-pointer"
          >
            <Instagram className="w-4 h-4 text-[#E1306C]" />
            <span>Follow @thevibehouse.in for Daily Moments</span>
            <ArrowUpRight className="w-4 h-4 opacity-60" />
          </a>
        </div>

      </div>
    </section>
  );
}
