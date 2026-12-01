"use client";

import React, { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeProvider";

interface ThemeToggleProps {
  variant?: "pill" | "icon" | "compact";
  className?: string;
}

export default function ThemeToggle({ variant = "pill", className = "" }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted ? theme === "dark" : true;

  if (variant === "icon") {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        title={isDark ? "Switch to white/light mode" : "Switch to dark mode"}
        className={`relative w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-300 border focus:outline-none cursor-pointer ${
          isDark
            ? "bg-white/[0.08] hover:bg-white/[0.15] border-white/15 text-yellow-300 shadow-[0_0_15px_rgba(253,224,71,0.15)]"
            : "bg-black/[0.05] hover:bg-black/[0.1] border-black/10 text-slate-800 shadow-sm"
        } ${className}`}
      >
        <span className="sr-only">{isDark ? "Light mode" : "Dark mode"}</span>
        {isDark ? (
          <Sun className="w-4 h-4 sm:w-4.5 sm:h-4.5 stroke-[2.2] animate-in fade-in zoom-in duration-200" />
        ) : (
          <Moon className="w-4 h-4 sm:w-4.5 sm:h-4.5 stroke-[2.2] animate-in fade-in zoom-in duration-200" />
        )}
      </button>
    );
  }

  if (variant === "compact") {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        title={isDark ? "Switch to white/light mode" : "Switch to dark mode"}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold transition-all duration-300 border focus:outline-none cursor-pointer ${
          isDark
            ? "bg-white/[0.08] hover:bg-white/[0.14] border-white/15 text-white/90"
            : "bg-black/[0.05] hover:bg-black/[0.1] border-black/10 text-slate-900"
        } ${className}`}
      >
        {isDark ? (
          <>
            <Sun className="w-3.5 h-3.5 text-yellow-400" />
            <span className="text-[11px]">Light</span>
          </>
        ) : (
          <>
            <Moon className="w-3.5 h-3.5 text-slate-700" />
            <span className="text-[11px]">Dark</span>
          </>
        )}
      </button>
    );
  }

  // Default "pill" design with interactive switch track
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Dark mode active. Click for white/light mode" : "Light mode active. Click for dark mode"}
      title={isDark ? "Switch to white/light mode" : "Switch to dark mode"}
      className={`group relative inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-300 border shadow-sm cursor-pointer select-none focus:outline-none ${
        isDark
          ? "bg-white/[0.08] hover:bg-white/[0.15] border-white/15 text-white shadow-[0_0_20px_rgba(255,255,255,0.05)]"
          : "bg-black/[0.05] hover:bg-black/[0.08] border-black/10 text-slate-900 shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
      } ${className}`}
    >
      <div className="flex items-center gap-1.5">
        {isDark ? (
          <Moon className="w-3.5 h-3.5 text-blue-300 transition-transform group-hover:-rotate-12 duration-300" />
        ) : (
          <Sun className="w-3.5 h-3.5 text-amber-500 transition-transform group-hover:rotate-45 duration-300" />
        )}
        <span className="tracking-tight font-extrabold text-[11px] sm:text-xs">
          {isDark ? "Dark" : "Light"}
        </span>
      </div>

      {/* Mini Slider Switch Track Indicator */}
      <div
        className={`w-7 h-4 rounded-full transition-colors duration-300 p-0.5 relative flex items-center ${
          isDark ? "bg-white/20" : "bg-black/15"
        }`}
      >
        <div
          className={`w-3 h-3 rounded-full transition-all duration-300 shadow-sm ${
            isDark
              ? "translate-x-3 bg-blue-300"
              : "translate-x-0 bg-amber-500"
          }`}
        />
      </div>
    </button>
  );
}
