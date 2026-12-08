"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { PROFILE } from "../../data/portfolio";
import SlideFrame from "./SlideFrame";

interface CoverSlideProps {
  onNavigate: (slideIndex: number) => void;
}

export default function CoverSlide({ onNavigate }: CoverSlideProps) {
  return (
    <SlideFrame id="cover" className="relative">
      <div className="flex flex-col items-center justify-center text-center py-6">
        {/* Availability Indicator */}
        <div
          className="slide-reveal-up inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-card-border bg-card/60 text-[10px] font-mono uppercase tracking-[0.18em] text-muted mb-8"
          style={{ "--reveal-delay": "40ms" } as React.CSSProperties}
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          {PROFILE.availability}
        </div>

        {/* User's Name as Giant Editorial Title */}
        <h1
          className="slide-reveal-up font-display font-black text-3xl sm:text-5xl md:text-6xl lg:text-[4.25rem] tracking-[0.03em] leading-[1.04] uppercase text-foreground max-w-5xl"
          style={{ "--reveal-delay": "110ms" } as React.CSSProperties}
        >
          {PROFILE.name}
        </h1>

        {/* Three Outlined Pill Capsules matching reference */}
        <div
          className="slide-reveal-up mt-7 sm:mt-9 flex flex-wrap items-center justify-center gap-3 sm:gap-5"
          style={{ "--reveal-delay": "190ms" } as React.CSSProperties}
        >
          {PROFILE.badges.map((badge) => (
            <span
              key={badge}
              className="px-4 sm:px-6 py-1.5 rounded-full border border-foreground/75 text-[10px] sm:text-xs font-medium tracking-[0.14em] uppercase text-foreground"
            >
              {badge}
            </span>
          ))}
        </div>

        {/* Subtitle & Interactive Slide Actions */}
        <p
          className="slide-reveal-up mt-8 max-w-lg text-xs sm:text-sm text-muted leading-relaxed"
          style={{ "--reveal-delay": "270ms" } as React.CSSProperties}
        >
          Crafting minimal, high-fidelity digital spaces — fullstack web
          platforms, real-time collaborative workspaces, and interactive UI.
        </p>

        <div
          className="slide-reveal-up mt-8 flex flex-wrap items-center justify-center gap-3"
          style={{ "--reveal-delay": "340ms" } as React.CSSProperties}
        >
          <button
            type="button"
            onClick={() => onNavigate(1)}
            className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-foreground text-background text-xs font-semibold tracking-wider uppercase hover:opacity-85 transition-all cursor-pointer"
          >
            View Selected Work
            <ArrowRight
              size={14}
              className="group-hover:translate-x-0.5 transition-transform"
            />
          </button>
          <button
            type="button"
            onClick={() => onNavigate(6)}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-foreground/35 hover:border-foreground text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer"
          >
            Get In Touch
          </button>
        </div>
      </div>
    </SlideFrame>
  );
}
