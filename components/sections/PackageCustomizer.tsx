"use client";

import { useState, useRef, useMemo } from "react";
import { motion } from "framer-motion";
import { 
  Check, 
  ChevronRight, 
  ChevronLeft 
} from "lucide-react";
import ContactModal from "../ContactModal";
import CustomizablePackagesGrid, { packagesData } from "./CustomizablePackagesGrid";

interface Occasion {
  id: string;
  title: string;
  tag: string;
  packagesCount: number;
  fromPrice: number;
  fromPriceVeg: number;
  image: string;
}

interface ServiceFormat {
  id: string;
  name: string;
  subtitle: string;
  tag: string;
  image: string;
  minGuests: string;
  setupTime: string;
  description: string;
  inclusions: string[];
  isVegAvailable: boolean;
}

const occasions: Occasion[] = [
  {
    id: "chaat-box-live",
    title: "Chaat box + Live",
    tag: "CHAAT + LIVE",
    packagesCount: 14,
    fromPrice: 449,
    fromPriceVeg: 449,
    image: "/catalog/chaat-box-live-chef.jpg",
  },
  {
    id: "pan-asian-box-live",
    title: "Pan Asian Box + Live",
    tag: "PAN ASIAN + LIVE",
    packagesCount: 16,
    fromPrice: 649,
    fromPriceVeg: 649,
    image: "/catalog/pan-asian-box-live-chef.jpg",
  },
  {
    id: "children-birthday-special",
    title: "Children Birthday Special Box",
    tag: "KIDS SPECIAL",
    packagesCount: 12,
    fromPrice: 349,
    fromPriceVeg: 349,
    image: "/catalog/children-birthday-box-hero.jpg",
  },
];

const serviceFormats: ServiceFormat[] = [
  {
    id: "snackbox-platter",
    name: "Snackbox & Platter",
    subtitle: "Curated Starters & Platter",
    tag: "STARTING AT ₹4500",
    image: "/catalog/service-snackbox-platter.jpg",
    minGuests: "Starting at ₹4500",
    setupTime: "Ready to Eat",
    description: "The Snack Box & Platter is a curated selection of delicious party starters and finger food, perfect for gatherings.",
    inclusions: [
      "Curated gourmet finger starters & dips",
      "Signature party box presentation",
      "Biodegradable luxury cutlery & napkins",
      "Ready-to-serve platter tabletop layout"
    ],
    isVegAvailable: true,
  },
  {
    id: "the-vibe-box",
    name: "The Vibe Box",
    subtitle: "Signature Drop & Go",
    tag: "STARTING AT ₹4500",
    image: "/catalog/service-the-vibe-box.jpg",
    minGuests: "Starting at ₹4500",
    setupTime: "Ready to Eat",
    description: "The Vibe Box is our signature Drop & Go food box, designed for seamless home parties with hot gourmet meals.",
    inclusions: [
      "Signature Vibe Box party packaging with Ludo lid",
      "Hot insulated disposable catering trays",
      "Curated starters, mains, breads, rice & dessert",
      "Biodegradable luxury cutlery & napkins"
    ],
    isVegAvailable: true,
  },
  {
    id: "the-vibe-box-live",
    name: "The Vibe Box + Live",
    subtitle: "Drop & Go + Live Chef",
    tag: "STARTING AT ₹4500",
    image: "/catalog/service-the-vibe-box-live.jpg",
    minGuests: "Starting at ₹4500",
    setupTime: "45 Mins Setup",
    description: "The Vibe Box + Live combines our signature Drop & Go food box with an interactive live chef counter on-site.",
    inclusions: [
      "1 Professional uniform live chef",
      "Live interactive counter (chaat / sizzler / tawa)",
      "Hot main courses in insulated chafers",
      "Complete disposable cutlery & cleanup"
    ],
    isVegAvailable: true,
  },
  {
    id: "the-vibe-buffet",
    name: "The Vibe Buffet",
    subtitle: "Full Buffet Service",
    tag: "STARTING AT ₹4500",
    image: "/catalog/service-the-vibe-buffet.jpg",
    minGuests: "Starting at ₹4500",
    setupTime: "60 Mins Setup",
    description: "The Vibe Buffet brings people together with a thoughtful, lavish buffet spread served in polished brass chafers with full service.",
    inclusions: [
      "Polished brass & copper chafing warmers setup",
      "Professional service stewards & live chefs",
      "Complete buffet runner and premium tableware",
      "Full post-meal cleanup & disposal"
    ],
    isVegAvailable: true,
  },
];

interface PackageCustomizerProps {
  initialService?: string;
  initialOccasion?: string;
}

export default function PackageCustomizer({
  initialService = "snackbox-platter",
  initialOccasion = "chaat-box-live",
}: PackageCustomizerProps = {}) {
  const [selectedOccasion, setSelectedOccasion] = useState<string>(initialOccasion);
  const [selectedService, setSelectedService] = useState<string>(initialService);
  const [isVegOnly, setIsVegOnly] = useState<boolean>(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState<boolean>(false);
  const [externalActivePackageId, setExternalActivePackageId] = useState<string | null>(null);

  const serviceScrollRef = useRef<HTMLDivElement>(null);

  const scroll = (ref: React.RefObject<HTMLDivElement>, direction: "left" | "right") => {
    if (ref.current) {
      const scrollAmount = direction === "left" ? -320 : 320;
      ref.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const currentOccasion = occasions.find((o) => o.id === selectedOccasion) || occasions[0];
  const currentService = serviceFormats.find((s) => s.id === selectedService) || serviceFormats[0];

  // Dynamically compute package count for selected service & veg toggle
  const matchingPackagesCount = useMemo(() => {
    return packagesData.filter((p) => {
      const activeService = (currentService?.name || "").toLowerCase();
      const pService = p.serviceType.toLowerCase();
      const matchesService =
        pService === activeService ||
        (activeService.includes("snackbox") && pService.includes("snackbox")) ||
        (activeService.includes("live") && pService.includes("live")) ||
        (activeService.includes("buffet") && pService.includes("buffet")) ||
        (activeService === "the vibe box" && pService === "the vibe box");

      if (!matchesService) return false;
      if (isVegOnly && !p.isVeg) return false;
      return true;
    }).length;
  }, [currentService?.name, isVegOnly]);

  return (
    <section id="packages" className="py-16 sm:py-24 relative overflow-hidden bg-[#0F0F12] border-t border-b border-white/10 scroll-mt-24">
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-brand-perk/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -right-48 w-96 h-96 bg-brand-perk/5 rounded-full blur-3xl pointer-events-none" />

      {/* Booking Form Modal */}
      <ContactModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        topic={`${currentOccasion.title} with ${currentService.name} (${isVegOnly ? "Pure Veg" : "Non-Veg & Veg"})`}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1440px] relative z-10">
        
        {/* ======================================================== */}
        {/* TIER 1: OCCASION PACKAGES CAROUSEL */}
        {/* ======================================================== */}
        <div className="relative mb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="inline-block px-5 py-2 rounded-full bg-brand-perk/10 border border-brand-perk/30 text-brand-perk font-bold text-xs sm:text-sm uppercase tracking-widest mb-4 shadow-[0_0_20px_rgba(190,255,80,0.15)]"
              >
                Curated Collections
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-[1.08] mb-3"
              >
                Popular Occasion <span className="text-brand-perk drop-shadow-[0_0_25px_rgba(190,255,80,0.35)]">Packages.</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-base sm:text-lg md:text-xl text-white/75 max-w-2xl font-medium leading-relaxed"
              >
                Select your celebration to explore chef-crafted menus, turnkey live setups, and guaranteed zero-stress catering.
              </motion.p>
            </div>
          </div>

          {/* Cards Grid: Exactly 3 boxes arranged evenly across the container */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 pt-5 pb-6">
            {occasions.map((occasion) => {
              const price = isVegOnly ? occasion.fromPriceVeg : occasion.fromPrice;

              return (
                <motion.div
                  key={occasion.id}
                  onClick={() => {
                    setSelectedOccasion(occasion.id);
                    if (
                      occasion.id === "chaat-box-live" ||
                      occasion.id === "pan-asian-box-live" ||
                      occasion.id === "children-birthday-special"
                    ) {
                      setExternalActivePackageId(occasion.id);
                    }
                  }}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  className="relative w-full rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 group border-2 border-white/10 hover:border-brand-perk/40 bg-[#141419]"
                >
                  {/* Card Thumbnail Image */}
                  <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-black/60">
                    <img
                      src={occasion.image}
                      alt={occasion.title}
                      className="w-full h-full object-cover object-[center_25%] group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                    {/* Badge Overlay Bottom-Left */}
                    <div className="absolute bottom-3 left-3 z-10">
                      <span className="px-2.5 py-1 rounded text-[10px] font-black uppercase tracking-wider bg-black/80 text-white/90 border border-white/20 backdrop-blur-md shadow-sm">
                        {occasion.tag}
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-4 sm:p-5 flex flex-col justify-between">
                    <div>
                      <h4 className="font-bold text-white text-base sm:text-lg tracking-tight mb-1 group-hover:text-brand-perk transition-colors">
                        {occasion.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-white/60 font-medium">
                        {occasion.packagesCount} packages · from{" "}
                        <span className="text-brand-perk font-black">₹{price}</span>
                      </p>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between">
                      <span className="text-xs font-bold text-brand-perk group-hover:underline flex items-center gap-1.5">
                        <span>View Details</span>
                        <span className="text-sm">→</span>
                      </span>
                      <span className="text-[10px] uppercase font-bold text-white/40 tracking-wider">
                        Chef Curated
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ======================================================== */}
        {/* TIER 2: CHOOSE & CUSTOMIZE YOUR PACKAGE (MAIN HEADER) */}
        {/* ======================================================== */}
        <div className="relative pt-6 pb-4 mb-8">

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            {/* Title & Accent Subtitle */}
            <div>
              <div className="flex items-center gap-3">
                <span className="text-2xl sm:text-3xl animate-bounce" role="img" aria-label="celebration">
                  🪔
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight">
                  Choose &amp; Customize Your Package
                </h2>
              </div>

              {/* Dotted Accent Divider Line with Diya/Star motif */}
              <div className="flex items-center gap-2 text-white/30 mt-3">
                <span className="tracking-[0.3em] text-xs">•••••••••••</span>
                <span className="text-brand-perk text-xs">✦</span>
                <span className="tracking-[0.3em] text-xs">•••••••••••</span>
              </div>
            </div>

            {/* Right Side: Veg Toggle & Available Count */}
            <div className="flex items-center gap-4 sm:gap-6 self-start md:self-auto bg-white/5 border border-white/10 px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl backdrop-blur-md shadow-lg">
              {/* Entire toggle area clickable as a unified switch */}
              <button
                type="button"
                role="switch"
                aria-checked={isVegOnly}
                onClick={() => setIsVegOnly((prev) => !prev)}
                className="flex items-center gap-3 cursor-pointer group select-none focus:outline-none"
                title={isVegOnly ? "Click to show all options" : "Click to filter vegetarian only"}
              >
                <div className="flex items-center gap-1.5">
                  <span
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      isVegOnly
                        ? "bg-green-500 ring-2 ring-green-500/40 shadow-[0_0_8px_rgba(34,197,94,0.6)]"
                        : "bg-green-500/70"
                    }`}
                  />
                  <span
                    className={`text-sm font-bold transition-colors ${
                      isVegOnly
                        ? "text-green-400 font-black"
                        : "text-white group-hover:text-green-400"
                    }`}
                  >
                    Veg Only
                  </span>
                </div>

                {/* Custom Toggle Switch Track */}
                <div
                  className={`w-12 h-6 rounded-full transition-all duration-300 relative flex items-center px-0.5 ${
                    isVegOnly
                      ? "bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.45)]"
                      : "bg-white/20 group-hover:bg-white/30"
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform duration-200 ease-out pointer-events-none ${
                      isVegOnly ? "translate-x-6" : "translate-x-0"
                    }`}
                  />
                </div>
              </button>

              <div className="h-6 w-px bg-white/10" />

              <span className="text-xs font-semibold text-white/70 whitespace-nowrap">
                <span className="text-brand-perk font-black text-sm">{matchingPackagesCount}</span>{" "}
                {isVegOnly ? "veg packages" : "packages"} available
              </span>
            </div>
          </div>
        </div>

        {/* ======================================================== */}
        {/* TIER 3: SELECT SERVICE CARDS ROW */}
        {/* ======================================================== */}
        <div className="relative mb-10">
          {/* SELECT SERVICE label placed close to the service cards */}
          <div className="mb-2.5">
            <span className="text-xs sm:text-sm font-black text-brand-perk tracking-[0.25em] uppercase">
              SELECT SERVICE
            </span>
          </div>

          <div
            ref={serviceScrollRef}
            className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 overflow-x-auto sm:overflow-visible pt-1.5 pb-6 px-3 -mx-3 sm:px-0 sm:mx-0 scrollbar-none scroll-smooth snap-x snap-mandatory"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {serviceFormats.map((service) => {
              const isActive = service.id === selectedService;

              return (
                <div
                  key={service.id}
                  onClick={() => setSelectedService(service.id)}
                  className={`relative flex-shrink-0 w-[190px] sm:w-auto rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 snap-start flex flex-col justify-between group border-2 ${
                    isActive
                      ? "border-brand-perk bg-[#1E1E26] shadow-[0_10px_30px_rgba(190,255,80,0.2)]"
                      : "border-white/10 hover:border-white/25 bg-[#141419]"
                  }`}
                >
                  {/* Service Thumbnail */}
                  <div className="relative h-36 w-full overflow-hidden bg-black/60">
                    <img
                      src={service.image}
                      alt={service.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                    {/* Active Pill Badge in Top-Left (Matches screenshot) */}
                    {isActive && (
                      <div className="absolute top-2 left-2 z-10">
                        <span className="flex items-center gap-1 bg-[#FF4545] text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-md">
                          <Check size={10} strokeWidth={3} /> Active
                        </span>
                      </div>
                    )}

                    {/* Pure Veg Badge on Top-Right when Veg Only is active */}
                    {isVegOnly && (
                      <div className="absolute top-2 right-2 z-10">
                        <span className="flex items-center gap-1 bg-[#0D2411]/90 border border-green-500/50 text-green-400 text-[10px] font-black px-2 py-0.5 rounded-full shadow-md backdrop-blur-md">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" /> Pure Veg
                        </span>
                      </div>
                    )}

                    {/* Quick Info Chip */}
                    <div className="absolute bottom-2 left-2">
                      <span className="text-[10px] font-semibold text-white/80 bg-black/60 px-2 py-0.5 rounded backdrop-blur-sm">
                        {service.minGuests}
                      </span>
                    </div>
                  </div>

                  {/* Card Label */}
                  <div className="p-3">
                    <h4 className="font-black text-white text-sm tracking-tight truncate group-hover:text-brand-perk transition-colors">
                      {service.name}
                    </h4>
                    <p className="text-[11px] text-white/60 truncate mt-0.5">
                      {service.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ======================================================== */}
        {/* TIER 4: CUSTOMIZABLE PACKAGES CATALOG (BUDGET, STARTERS, CARDS) */}
        {/* ======================================================== */}
        <CustomizablePackagesGrid 
          selectedServiceName={currentService.name} 
          isVegOnly={isVegOnly} 
          externalActivePackageId={externalActivePackageId}
          onCloseExternalPackage={() => setExternalActivePackageId(null)}
        />

      </div>
    </section>
  );
}
