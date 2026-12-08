import React from "react";
import { SKILL_GROUPS } from "../../data/portfolio";
import SlideFrame from "./SlideFrame";

export default function SkillsSlide() {
  return (
    <SlideFrame id="skills">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-center">
        {/* Left Huge Title matching reference */}
        <div
          className="slide-reveal md:col-span-5 flex flex-col gap-3"
          style={{ "--reveal-delay": "60ms" } as React.CSSProperties}
        >
          <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted">
            04 — Capabilities
          </span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight uppercase">
            SKILLS
          </h2>
          <p className="text-xs sm:text-sm text-muted leading-relaxed max-w-xs mt-1">
            Core technical stack across modern frontend engineering, backend
            architecture, and real-time interfaces.
          </p>
        </div>

        {/* Right Rating Rows matching reference */}
        <div className="md:col-span-7 flex flex-col">
          {SKILL_GROUPS.map((group, idx) => (
            <div
              key={group.name}
              className="slide-reveal py-4 sm:py-5 border-b border-rule/50 first:border-t flex items-center justify-between gap-4"
              style={
                { "--reveal-delay": `${130 + idx * 80}ms` } as React.CSSProperties
              }
            >
              <div className="flex flex-col gap-1 min-w-0">
                <h3 className="font-display font-bold text-sm sm:text-base tracking-wider uppercase">
                  {group.name}
                </h3>
                <p className="text-xs text-muted truncate sm:whitespace-normal">
                  {group.detail}
                </p>
              </div>

              {/* 5-star editorial rating */}
              <div
                className="flex items-center gap-1 shrink-0 text-sm sm:text-base tracking-widest"
                aria-label={`${group.rating} out of 5`}
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={i}
                    className={
                      i < group.rating
                        ? "text-foreground"
                        : "text-foreground/20"
                    }
                  >
                    ★
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
}
