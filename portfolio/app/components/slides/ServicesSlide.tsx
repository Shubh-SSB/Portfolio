import React from "react";
import { SERVICES } from "../../data/portfolio";
import SlideFrame from "./SlideFrame";

export default function ServicesSlide() {
  return (
    <SlideFrame id="services">
      <div className="flex flex-col items-center gap-10 sm:gap-12">
        <div
          className="slide-reveal-up text-center"
          style={{ "--reveal-delay": "50ms" } as React.CSSProperties}
        >
          <span className="block text-[10px] font-mono uppercase tracking-[0.22em] text-muted mb-3">
            06 — Scope &amp; Craft
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight uppercase">
            ENGINEERING SERVICES
          </h2>
        </div>

        {/* 3 Clean Outlined Panels matching reference DESIGN SERVICES */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES.map((service, idx) => (
            <div
              key={service.title}
              className="slide-reveal-scale border border-foreground/25 bg-card/40 p-6 sm:p-7 flex flex-col items-center text-center justify-between gap-6 hover:border-foreground transition-colors duration-300"
              style={
                { "--reveal-delay": `${140 + idx * 95}ms` } as React.CSSProperties
              }
            >
              <span className="text-[10px] font-mono text-muted uppercase tracking-widest">
                0{idx + 1}
              </span>

              {/* Centered Inner Boxed Title matching reference */}
              <div className="w-40 h-32 border border-foreground/35 bg-background flex items-center justify-center px-4">
                <h3 className="text-sm sm:text-base font-semibold tracking-tight whitespace-pre-line leading-snug">
                  {service.title}
                </h3>
              </div>

              <div className="flex flex-col gap-3">
                <p className="text-xs text-muted leading-relaxed">
                  {service.description}
                </p>
                <span className="text-[10px] font-mono uppercase tracking-wider text-foreground/70 pt-3 border-t border-card-border">
                  {service.deliverables}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
}
