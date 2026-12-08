import React from "react";
import { ArrowUpRight, MapPin, Terminal } from "lucide-react";
import { PROFILE } from "../../data/portfolio";
import SlideFrame from "./SlideFrame";

export default function ProfileSlide() {
  return (
    <SlideFrame id="profile">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
        {/* Left Studio Plate / Architectural Portrait Card matching reference */}
        <div
          className="slide-reveal-scale md:col-span-5"
          style={{ "--reveal-delay": "60ms" } as React.CSSProperties}
        >
          <div className="aspect-[4/4.3] w-full max-w-sm mx-auto border border-foreground/25 bg-card paper-grid p-6 flex flex-col justify-between relative">
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-muted">
              <span>STUDIO PLATE</span>
              <span>ID // SB-01</span>
            </div>

            {/* Typographic Architectural Monogram */}
            <div className="my-auto flex flex-col items-center justify-center py-4">
              <div className="w-28 h-28 sm:w-32 sm:h-32 border border-foreground/40 rounded-full flex items-center justify-center bg-background/80">
                <span className="font-display font-black text-3xl sm:text-4xl tracking-tighter">
                  SB
                </span>
              </div>
              <div className="mt-4 inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider text-muted">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                {PROFILE.availability}
              </div>
            </div>

            <div className="pt-4 border-t border-card-border flex items-center justify-between text-[11px] font-mono text-muted">
              <span className="inline-flex items-center gap-1">
                <MapPin size={11} />
                {PROFILE.location}
              </span>
              <span className="inline-flex items-center gap-1">
                <Terminal size={11} />
                Fullstack
              </span>
            </div>
          </div>
        </div>

        {/* Right Profile Copy matching reference */}
        <div className="md:col-span-7 flex flex-col gap-5">
          <div
            className="slide-reveal"
            style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
          >
            <span className="block text-[10px] font-mono uppercase tracking-[0.22em] text-muted mb-2">
              03 — Engineer Bio
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight uppercase">
              PROFILE
            </h2>
          </div>

          <div
            className="slide-reveal flex flex-wrap items-baseline gap-x-3 gap-y-1"
            style={{ "--reveal-delay": "180ms" } as React.CSSProperties}
          >
            <span className="text-base sm:text-lg font-bold tracking-tight">
              {PROFILE.name}
            </span>
            <span className="text-xs font-mono text-muted uppercase tracking-wider">
              / {PROFILE.specialty}
            </span>
          </div>

          <p
            className="slide-reveal text-xs sm:text-sm text-muted leading-relaxed"
            style={{ "--reveal-delay": "240ms" } as React.CSSProperties}
          >
            {PROFILE.bioLead}
          </p>
          <p
            className="slide-reveal text-xs sm:text-sm text-muted leading-relaxed"
            style={{ "--reveal-delay": "300ms" } as React.CSSProperties}
          >
            {PROFILE.bioBody}
          </p>

          <div
            className="slide-reveal-up pt-4 border-t border-rule/40 flex flex-wrap items-center justify-between gap-4"
            style={{ "--reveal-delay": "360ms" } as React.CSSProperties}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-foreground/25 bg-card text-[11px] font-mono">
              <span className="text-muted uppercase">Next Focus:</span>
              <span className="font-semibold text-foreground">
                {PROFILE.nextProject}
              </span>
            </div>

            <div className="flex items-center gap-4 text-xs font-semibold uppercase tracking-wider">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:opacity-65 transition-opacity"
              >
                GitHub <ArrowUpRight size={13} />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:opacity-65 transition-opacity"
              >
                LinkedIn <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
