import React from "react";
import { JOURNEY_STEPS } from "../../data/portfolio";
import SlideFrame from "./SlideFrame";

export default function JourneySlide() {
  return (
    <SlideFrame id="journey">
      <div className="flex flex-col items-center text-center gap-10 sm:gap-14">
        <div
          className="slide-reveal-up"
          style={{ "--reveal-delay": "50ms" } as React.CSSProperties}
        >
          <span className="block text-[10px] font-mono uppercase tracking-[0.22em] text-muted mb-3">
            05 — Engineering Workflow
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl tracking-tight uppercase leading-[1.08]">
            THE BUILD
            <br />
            JOURNEY
          </h2>
        </div>

        {/* Horizontal Timeline Track matching reference */}
        <div className="w-full relative">
          {/* Connecting Line (Desktop) */}
          <div
            aria-hidden="true"
            className="slide-reveal hidden md:block absolute top-4 left-[12.5%] right-[12.5%] h-[1.5px] bg-rule/70"
            style={{ "--reveal-delay": "140ms" } as React.CSSProperties}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-6 relative z-10">
            {JOURNEY_STEPS.map((item, idx) => (
              <div
                key={item.step}
                className="slide-reveal-up flex flex-col items-center text-center"
                style={
                  { "--reveal-delay": `${180 + idx * 90}ms` } as React.CSSProperties
                }
              >
                {/* Numbered Dark Square Badge */}
                <div className="w-8 h-8 bg-foreground text-background font-mono text-xs font-bold flex items-center justify-center mb-4">
                  {item.step}
                </div>

                <h3 className="text-sm sm:text-base font-bold tracking-tight mb-2.5">
                  {item.title}
                </h3>

                <ul className="flex flex-col gap-1.5 text-xs text-muted leading-relaxed">
                  {item.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start justify-center gap-1.5"
                    >
                      <span aria-hidden="true">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
