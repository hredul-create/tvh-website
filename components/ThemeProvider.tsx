"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type Theme = "dark" | "light";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: "dark",
  toggleTheme: () => {},
  setTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Read from documentElement class (set by inline head script), localStorage, or URL
    try {
      const params = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
      const urlTheme = params?.get("theme") as Theme | null;
      const savedTheme = (urlTheme === "light" || urlTheme === "dark")
        ? urlTheme
        : (localStorage.getItem("tvh-theme") as Theme | null);

      const htmlHasLight = typeof document !== "undefined" && document.documentElement.classList.contains("light");
      const htmlHasDark = typeof document !== "undefined" && document.documentElement.classList.contains("dark");

      let resolvedTheme: Theme = "dark";
      if (urlTheme === "light" || urlTheme === "dark") {
        resolvedTheme = urlTheme;
      } else if (savedTheme === "light" || savedTheme === "dark") {
        resolvedTheme = savedTheme;
      } else if (htmlHasLight) {
        resolvedTheme = "light";
      } else if (htmlHasDark) {
        resolvedTheme = "dark";
      } else {
        const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
        resolvedTheme = prefersLight ? "light" : "dark";
      }

      setThemeState(resolvedTheme);
      applyTheme(resolvedTheme);
      try {
        localStorage.setItem("tvh-theme", resolvedTheme);
      } catch {}
    } catch {
      applyTheme("dark");
    }
    setMounted(true);
  }, []);

  const applyTheme = (newTheme: Theme) => {
    if (typeof document !== "undefined") {
      const root = document.documentElement;
      root.classList.remove("light", "dark");
      root.classList.add(newTheme);
      root.setAttribute("data-theme", newTheme);
      root.style.colorScheme = newTheme;
    }
  };

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    try {
      localStorage.setItem("tvh-theme", newTheme);
    } catch {}
    applyTheme(newTheme);
  };

  const toggleTheme = () => {
    const nextTheme: Theme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  return context;
}
