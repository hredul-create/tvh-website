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

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`relative w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 focus:outline-none cursor-pointer ${
        isDark
          ? "text-[#D4DFD5] hover:text-white hover:bg-white/[0.08]"
          : "text-[#515E53] hover:text-[#14140F] hover:bg-black/[0.05]"
      } ${className}`}
    >
      <span className="sr-only">
        {isDark ? "Switch to light mode" : "Switch to dark mode"}
      </span>
      {isDark ? (
        <Sun className="w-[19px] h-[19px] stroke-[2]" />
      ) : (
        <Moon className="w-[19px] h-[19px] stroke-[2]" />
      )}
    </button>
  );
}
