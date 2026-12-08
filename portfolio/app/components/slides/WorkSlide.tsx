"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, type Project } from "../../data/portfolio";
import ProjectMockup from "../ProjectMockup";
import SlideFrame from "./SlideFrame";

function LiveProjectPreview({ project }: { project: Project }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(0.26);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !project.url) return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setScale(width / 1280);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, [project.url]);

  return (
    <div
      ref={containerRef}
      className="relative aspect-[16/10] w-full overflow-hidden border border-foreground/25 bg-zinc-950 group-hover:border-foreground transition-colors duration-300"
    >
      {/* Base visual fallback / instant loading state */}
      <div className="absolute inset-0">
        <ProjectMockup
          type={project.mockupType}
          urlLabel={project.url}
          className="h-full border-0"
        />
      </div>

      {/* Live running preview from project URL */}
      {project.url && (
        <iframe
          src={project.url}
          title={`${project.name} live preview`}
          loading="lazy"
          tabIndex={-1}
          sandbox="allow-scripts allow-same-origin"
          onLoad={() => setLoaded(true)}
          style={{
            width: "1280px",
            height: "800px",
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
          className={`absolute top-0 left-0 border-0 bg-white pointer-events-none transition-opacity duration-500 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {/* Hover / Focus Info Overlay */}
      <div className="absolute inset-0 bg-zinc-950/85 backdrop-blur-[2px] text-zinc-100 p-3.5 sm:p-4 flex flex-col justify-between opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 pointer-events-none">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[9px] font-mono uppercase tracking-widest text-zinc-400">
            {project.index} / {project.category}
          </span>
          {project.url && (
            <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 border border-white/25 bg-white/10 text-white">
              Open <ArrowUpRight size={11} />
            </span>
          )}
        </div>

        <div className="flex flex-col gap-2.5">
          <p className="text-[11px] sm:text-xs text-zinc-200 leading-relaxed line-clamp-3">
            {project.tagline}
          </p>
          <div className="flex flex-wrap gap-1">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[8px] font-mono uppercase tracking-wider px-1.5 py-0.5 border border-white/20 text-zinc-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function WorkSlide() {
  return (
    <SlideFrame id="work">
      <div className="flex flex-col gap-5 sm:gap-6">
        {/* Section Header */}
        <div
          className="slide-reveal flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-rule/45 pb-3"
          style={{ "--reveal-delay": "40ms" } as React.CSSProperties}
        >
          <div>
            <span className="block text-[10px] font-mono uppercase tracking-[0.22em] text-muted mb-1">
              02 — Selected Projects
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl tracking-tight uppercase leading-none">
              WORK
            </h2>
          </div>
          <p className="text-[11px] font-mono uppercase tracking-wider text-muted">
            Hover for details • Tap preview to open
          </p>
        </div>

        {/* Merged 6-Project Live Preview Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-5">
          {PROJECTS.map((project, idx) => {
            const cardContent = (
              <>
                <LiveProjectPreview project={project} />
                <div className="mt-2.5 flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="font-display font-bold text-xs sm:text-sm tracking-tight uppercase group-hover:underline underline-offset-4 truncate">
                      {project.name}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-muted leading-snug mt-0.5 line-clamp-1">
                      {project.purpose}
                    </p>
                  </div>
                  {project.url && (
                    <ArrowUpRight
                      size={14}
                      className="shrink-0 mt-0.5 text-muted group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    />
                  )}
                </div>
              </>
            );

            return project.url ? (
              <a
                key={project.id}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="slide-reveal-scale group block focus:outline-none"
                style={
                  {
                    "--reveal-delay": `${90 + idx * 65}ms`,
                  } as React.CSSProperties
                }
              >
                {cardContent}
              </a>
            ) : (
              <div
                key={project.id}
                className="slide-reveal-scale group block"
                style={
                  {
                    "--reveal-delay": `${90 + idx * 65}ms`,
                  } as React.CSSProperties
                }
              >
                {cardContent}
              </div>
            );
          })}
        </div>
      </div>
    </SlideFrame>
  );
}
