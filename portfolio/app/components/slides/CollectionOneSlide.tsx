"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "../../data/portfolio";
import ProjectMockup from "../ProjectMockup";
import SlideFrame from "./SlideFrame";

export default function CollectionOneSlide() {
  const collectionOne = PROJECTS.slice(0, 3); // CROSSIYA CAFE, EYEKON-AI-WEB, DALGONA

  return (
    <SlideFrame id="collection-1">
      <div className="flex flex-col md:flex-row items-stretch gap-6 md:gap-10">
        {/* Vertical Rotated Editorial Label matching reference COLLECTION 01 */}
        <div
          className="slide-reveal flex md:flex-col items-center md:items-start justify-between shrink-0"
          style={{ "--reveal-delay": "50ms" } as React.CSSProperties}
        >
          <div className="md:vertical-label flex items-baseline gap-3">
            <span className="font-display font-extrabold text-2xl sm:text-4xl tracking-wider uppercase">
              COLLECTION
            </span>
            <span className="font-mono text-sm sm:text-base font-bold text-muted">
              01
            </span>
          </div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-muted md:hidden">
            07 — Featured Trio
          </span>
        </div>

        {/* Three Tall Showcase Columns matching reference */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-5">
          {collectionOne.map((project, idx) => (
            <a
              key={project.id}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="slide-reveal-scale group border border-foreground/25 bg-card p-4 sm:p-5 flex flex-col justify-between gap-4 hover:border-foreground transition-all duration-300"
              style={
                { "--reveal-delay": `${130 + idx * 95}ms` } as React.CSSProperties
              }
            >
              <div className="flex flex-col gap-3">
                <ProjectMockup
                  type={project.mockupType}
                  urlLabel={project.url}
                  className="h-44 sm:h-48"
                />

                <div className="flex items-start justify-between gap-2 pt-1">
                  <div>
                    <span className="text-[9px] font-mono uppercase tracking-widest text-muted">
                      {project.index} / {project.category}
                    </span>
                    <h3 className="font-display font-bold text-sm sm:text-base tracking-tight mt-0.5 group-hover:underline underline-offset-4">
                      {project.name}
                    </h3>
                  </div>
                  <span className="p-1.5 border border-card-border group-hover:bg-foreground group-hover:text-background transition-colors shrink-0">
                    <ArrowUpRight size={13} />
                  </span>
                </div>

                <p className="text-xs text-muted leading-relaxed">
                  {project.tagline}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-card-border">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 border border-card-border text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
}
