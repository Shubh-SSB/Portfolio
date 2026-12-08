"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "../../data/portfolio";
import ProjectMockup from "../ProjectMockup";
import SlideFrame from "./SlideFrame";

export default function CommercialSlide() {
  const metalms = PROJECTS[5]; // METALMS

  return (
    <SlideFrame id="commercial">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Title & Featured LMS Info matching reference COMMERCIAL PROJECTS */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <div
            className="slide-reveal"
            style={{ "--reveal-delay": "50ms" } as React.CSSProperties}
          >
            <span className="block text-[10px] font-mono uppercase tracking-[0.22em] text-muted mb-2">
              09 — Systems &amp; Archive
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight uppercase leading-[1.05]">
              COMMERCIAL
              <br />
              PROJECTS
            </h2>
          </div>

          <p
            className="slide-reveal text-xs sm:text-sm text-muted leading-relaxed"
            style={{ "--reveal-delay": "130ms" } as React.CSSProperties}
          >
            Featured Spotlight:{" "}
            <strong className="text-foreground">{metalms.name}</strong> —{" "}
            {metalms.tagline}
          </p>

          <div
            className="slide-reveal flex flex-wrap gap-1.5"
            style={{ "--reveal-delay": "190ms" } as React.CSSProperties}
          >
            {metalms.tags.map((tag) => (
              <span
                key={tag}
                className="text-[9px] font-mono uppercase tracking-wider px-2.5 py-0.5 border border-foreground/25 text-muted"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Complete 01-06 Project Directory */}
          <div
            className="slide-reveal-up pt-4 border-t border-rule/45"
            style={{ "--reveal-delay": "260ms" } as React.CSSProperties}
          >
            <span className="block text-[10px] font-mono uppercase tracking-widest text-muted mb-2.5">
              Complete Project Index
            </span>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
              {PROJECTS.map((project) => (
                <a
                  key={project.id}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-1 border-b border-card-border text-xs hover:text-foreground text-muted transition-colors"
                >
                  <span className="font-mono text-[11px] truncate">
                    {project.index}. {project.name}
                  </span>
                  <ArrowUpRight
                    size={12}
                    className="shrink-0 opacity-50 group-hover:opacity-100 transition-opacity"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Featured Preview matching reference image composition */}
        <div
          className="slide-reveal-scale lg:col-span-7"
          style={{ "--reveal-delay": "160ms" } as React.CSSProperties}
        >
          <a
            href={metalms.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block border border-foreground/25 bg-card p-5 sm:p-6 hover:border-foreground transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-mono uppercase tracking-widest text-muted">
                06 / Learning Management Architecture
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider group-hover:underline underline-offset-4">
                Launch App <ArrowUpRight size={13} />
              </span>
            </div>

            <ProjectMockup
              type={metalms.mockupType}
              urlLabel={metalms.url}
              className="h-56 sm:h-72"
            />
          </a>
        </div>
      </div>
    </SlideFrame>
  );
}
