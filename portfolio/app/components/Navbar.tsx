"use client";

import React, { useEffect, useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { Sun, Moon, ArrowRight } from "lucide-react";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Prevent hydration mismatch
  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
    }, 0);
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 backdrop-blur-md right-0 z-50 transition-all duration-300 ${scrolled
          ? "py-4 glass-effect border-b border-card-border shadow-sm"
          : "py-6 bg-transparent"
        }`}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <a
          href="#"
          className="text-lg font-semibold tracking-wider font-mono hover:opacity-80 transition-opacity"
        >
          sb<span className="text-accent">.</span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
          <button
            onClick={() => scrollToSection("projects")}
            className="hover:text-accent transition-colors duration-200 cursor-pointer"
          >
            Projects
          </button>
          <button
            onClick={() => scrollToSection("about")}
            className="hover:text-accent transition-colors duration-200 cursor-pointer"
          >
            About
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="hover:text-accent transition-colors duration-200 cursor-pointer"
          >
            Contact
          </button>
        </nav>

        <div className="flex items-center gap-4">
          {mounted && (
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full border border-card-border hover:border-accent hover:text-accent transition-all duration-300 cursor-pointer bg-card/40"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun size={18} className="transition-transform duration-500 hover:rotate-45" />
              ) : (
                <Moon size={18} className="transition-transform duration-500 hover:-rotate-12" />
              )}
            </button>
          )}

          <button
            onClick={() => scrollToSection("contact")}
            className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-full bg-foreground text-background text-xs font-semibold tracking-wide hover:opacity-90 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
          >
            Hire Me
            <ArrowRight size={12} />
          </button>
        </div>
      </div>
    </header>
  );
}
