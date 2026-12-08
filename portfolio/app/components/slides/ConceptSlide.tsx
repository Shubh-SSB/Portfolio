import React from "react";
import { CORE_VALUES, PROFILE } from "../../data/portfolio";
import SlideFrame from "./SlideFrame";

export default function ConceptSlide() {
  return (
    <SlideFrame id="concept">
      <div className="max-w-4xl mx-auto flex flex-col gap-8">
        <div
          className="slide-reveal"
          style={{ "--reveal-delay": "50ms" } as React.CSSProperties}
        >
          <span className="block text-[10px] font-mono uppercase tracking-[0.22em] text-muted mb-3">
            06 — Philosophy &amp; Ethos
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl tracking-tight uppercase">
            CONCEPT
          </h2>
        </div>

        <p
          className="slide-reveal text-base sm:text-xl md:text-2xl font-semibold tracking-tight leading-snug text-foreground max-w-3xl"
          style={{ "--reveal-delay": "140ms" } as React.CSSProperties}
        >
          {PROFILE.conceptLead}
        </p>

        <p
          className="slide-reveal text-xs sm:text-sm md:text-base text-muted leading-relaxed max-w-3xl"
          style={{ "--reveal-delay": "220ms" } as React.CSSProperties}
        >
          {PROFILE.conceptBody}
        </p>

        {/* Core Values Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-rule/45">
          {CORE_VALUES.map((value, idx) => (
            <div
              key={value.code}
              className="slide-reveal-up flex flex-col gap-2"
              style={
                { "--reveal-delay": `${280 + idx * 80}ms` } as React.CSSProperties
              }
            >
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono px-1.5 py-0.5 bg-foreground text-background font-semibold">
                  {value.code}
                </span>
                <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider">
                  {value.title}
                </h3>
              </div>
              <p className="text-xs text-muted leading-relaxed">{value.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
}
