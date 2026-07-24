"use client";

import { ArrowDown } from "lucide-react";

// Inline brand SVGs for reliability across different lucide-react package versions
const GithubIcon = ({ size = 20, className = "" }: { size?: number; className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 20, className = "" }: { size?: number; className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Hero() {
  const scrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center pt-32 pb-16 overflow-hidden">
      {/* Visual background details */}
      <div className="absolute inset-0 grid-pattern" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] ambient-glow" />

      <div className="relative max-w-4xl mx-auto px-6 md:px-12 text-center md:text-left flex flex-col items-center md:items-start gap-8 animate-fade-in-up">
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-effect text-[11px] font-mono tracking-wider text-accent uppercase bg-card/30">
          <span className="relative flex h-2 w-2">
            <span className="animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          Available for new opportunities
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.1] max-w-3xl">
          Crafting minimal, <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-foreground via-accent to-foreground">
            high-fidelity
          </span>{" "}
          digital spaces.
        </h1>

        {/* Hero Description */}
        <p className="text-md sm:text-lg text-zinc-500 dark:text-zinc-400 max-w-xl leading-relaxed">
          I am a software engineer focused on the intersection of clean structural engineering and state-of-the-art UI aesthetics. Creating premium interfaces that feel responsive, organic, and alive.
        </p>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-2">
          <button
            onClick={scrollToProjects}
            className="group flex items-center gap-2 px-6 py-3 rounded-full bg-foreground text-background text-sm font-semibold tracking-wide hover:opacity-90 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer shadow-md"
          >
            Explore Work
            <ArrowDown size={16} className="group-hover:translate-y-0.5 transition-transform duration-300" />
          </button>
          
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="flex items-center gap-2 px-6 py-3 rounded-full border border-card-border hover:border-accent hover:text-accent bg-card/20 text-sm font-semibold tracking-wide transition-all duration-300 cursor-pointer"
          >
            Get in touch
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-6 mt-8 text-zinc-400 dark:text-zinc-500">
          <a
            href="https://github.com/Shubh-SSB"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors duration-200"
            aria-label="GitHub"
          >
            <GithubIcon size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/shubham-bhatnagar-/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors duration-200"
            aria-label="LinkedIn"
          >
            <LinkedinIcon size={20} />
          </a>
        </div>
      </div>

      {/* Floating Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:block animate-float">
        <button
          onClick={scrollToProjects}
          className="p-2 rounded-full border border-card-border text-zinc-400 hover:text-accent hover:border-accent transition-all duration-300 bg-card/20 cursor-pointer"
          aria-label="Scroll Down"
        >
          <ArrowDown size={18} />
        </button>
      </div>
    </section>
  );
}
