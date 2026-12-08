"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "../../data/portfolio";
import ProjectMockup from "../ProjectMockup";
import SlideFrame from "./SlideFrame";

export default function CollectionTwoSlide() {
  const vyra = PROJECTS[3]; // VYRA
  const metaboard = PROJECTS[4]; // METABOARD

  return (
    <SlideFrame id="collection-2">
      <div className="flex flex-col md:flex-row items-stretch gap-6 md:gap-10">
        {/* Vertical Rotated Editorial Label matching reference COLLECTION 02 */}
        <div
          className="slide-reveal flex md:flex-col items-center md:items-start justify-between shrink-0"
          style={{ "--reveal-delay": "50ms" } as React.CSSProperties}
        >
          <div className="md:vertical-label flex items-baseline gap-3">
            <span className="font-display font-extrabold text-2xl sm:text-4xl tracking-wider uppercase">
              COLLECTION
            </span>
            <span className="font-mono text-sm sm:text-base font-bold text-muted">
              02
            </span>
          </div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-muted md:hidden">
            08 — Real-time Platforms
          </span>
        </div>

        {/* Asymmetric 2-Panel Showcase matching reference */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Primary Wide Showcase */}
          <a
            href={vyra.url}
            target="_blank"
            rel="noopener noreferrer"
            className="slide-reveal-scale lg:col-span-7 group border border-foreground/25 bg-card p-5 flex flex-col justify-between gap-4 hover:border-foreground transition-all duration-300"
            style={{ "--reveal-delay": "130ms" } as React.CSSProperties}
          >
            <ProjectMockup
              type={vyra.mockupType}
              urlLabel={vyra.url}
              className="h-52 sm:h-64"
            />

            <div className="flex flex-col gap-3">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[9px] font-mono uppercase tracking-widest text-muted">
                    {vyra.index} / {vyra.category}
                  </span>
                  <h3 className="font-display font-bold text-lg sm:text-xl tracking-tight mt-0.5 group-hover:underline underline-offset-4">
                    {vyra.name}
                  </h3>
                </div>
                <span className="p-2 border border-card-border group-hover:bg-foreground group-hover:text-background transition-colors shrink-0">
                  <ArrowUpRight size={14} />
                </span>
              </div>

              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                {vyra.tagline}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-card-border">
                {vyra.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 border border-card-border text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </a>

          {/* Secondary Showcase */}
          <a
            href={metaboard.url}
            target="_blank"
            rel="noopener noreferrer"
            className="slide-reveal-scale lg:col-span-5 group border border-foreground/25 bg-card p-5 flex flex-col justify-between gap-4 hover:border-foreground transition-all duration-300"
            style={{ "--reveal-delay": "240ms" } as React.CSSProperties}
          >
            <ProjectMockup
              type={metaboard.mockupType}
              urlLabel={metaboard.url}
              className="h-52 sm:h-64"
            />

            <div className="flex flex-col gap-3">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[9px] font-mono uppercase tracking-widest text-muted">
                    {metaboard.index} / {metaboard.category}
                  </span>
                  <h3 className="font-display font-bold text-lg sm:text-xl tracking-tight mt-0.5 group-hover:underline underline-offset-4">
                    {metaboard.name}
                  </h3>
                </div>
                <span className="p-2 border border-card-border group-hover:bg-foreground group-hover:text-background transition-colors shrink-0">
                  <ArrowUpRight size={14} />
                </span>
              </div>

              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                {metaboard.tagline}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-card-border">
                {metaboard.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 border border-card-border text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </a>
        </div>
      </div>
    </SlideFrame>
  );
}
