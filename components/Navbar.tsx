"use client";

import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X } from "lucide-react";
import Button from "./Button";
import Link from "next/link";
import ContactModal from "./ContactModal";
import ThemeToggle from "./ThemeToggle";

import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { scrollY } = useScroll();
  const pathname = usePathname();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 20);
  });

  const navItems = ["Testimonials", "Pricing", "Why Us", "App", "FAQ"];
  const getHref = (item: string) => {
    const hash = `#${item.toLowerCase().replace(/\s+/g, '-')}`;
    return pathname === "/" ? hash : `/${hash}`;
  };

  if (pathname === "/event360") {
    return null;
  }

  return (
    <>
      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <div className="fixed top-0 left-0 right-0 z-40">
        <header
          className={`transition-all duration-300 ${
            isScrolled ? "bg-[#1A1A1A]/95 backdrop-blur-md rounded-full m-3 max-w-6xl mx-auto p-2 shadow-[0_10px_30px_rgba(0,0,0,0.5)] border border-white/10" : "bg-transparent py-3 border border-transparent m-0"
          }`}
        >
        <div className={`flex items-center justify-between transition-all duration-300 ${
          isScrolled ? "w-full px-0" : "container mx-auto px-6 max-w-7xl"
        }`}>
          <Link href="/" className="flex items-center gap-3 cursor-pointer hover:scale-105 transition-transform">
            <div className="h-10 w-10 md:h-12 md:w-12 shrink-0 rounded-full overflow-hidden shadow-[0_0_10px_rgba(255,255,255,0.1)] border border-white/20 flex items-center justify-center bg-white">
              <img 
                src="/logo-light-mode.png" 
                alt="The Vibe House Logo" 
                className="w-[120%] h-[120%] object-cover"
              />
            </div>
            <span className="hidden sm:block font-bold text-white text-base md:text-lg tracking-tight">
              THE VIBE HOUSE
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link 
                key={item} 
                href={getHref(item)}
                className="text-sm font-semibold text-white/70 hover:text-white transition-colors"
              >
                {item}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle variant="pill" />
            <Button 
              onClick={() => setIsModalOpen(true)}
              className="font-semibold bg-brand-perk text-[#14140F] hover:bg-[#a6e546] shadow-md border-none cursor-pointer"
            >
              Book Event
            </Button>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle variant="icon" />
            <button 
              className="p-1 rounded-full text-white focus:outline-none"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-[#111111] border-b border-white/10 p-6 flex flex-col gap-4 shadow-xl rounded-b-3xl">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <span className="text-sm font-bold text-white/80">Appearance</span>
              <ThemeToggle variant="pill" />
            </div>
            {navItems.map((item) => (
              <Link 
                key={item} 
                href={getHref(item)}
                className="text-lg font-semibold text-white py-2 border-b border-white/5"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </Link>
            ))}
            <div className="flex flex-col gap-2 mt-4">
              <Button 
                onClick={() => { setIsMobileMenuOpen(false); setIsModalOpen(true); }}
                className="w-full justify-center bg-brand-perk text-[#14140F] font-semibold border-none cursor-pointer"
              >
                Book Event
              </Button>
            </div>
          </div>
        )}
        </header>
      </div>
    </>
  );
}
