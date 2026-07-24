"use client";

import React from "react";
import { Layers, ArrowUpRight } from "lucide-react";

interface Project {
  id: string;
  name: string;
  url: string;
  tagline: string;
  tags: string[];
  color: string;
  mockupType: "chat" | "cafe" | "ai" | "game" | "lms" | "board";
}

const projects: Project[] = [
  {
    id: "crossiya",
    name: "CROSSIYA CAFE",
    url: "https://crossiya.vercel.app/",
    tagline: "Elegant menu, ordering experience, and spatial reservation platform for a premium cafe.",
    tags: ["React", "Node.js", "Tailwind", "CSS Transitions"],
    color: "from-amber-600/30 to-orange-700/30",
    mockupType: "cafe",
  },
  {
    id: "eyekon",
    name: "EYEKON-AI-WEB",
    url: "https://eyekon-web.vercel.app/",
    tagline: "Ultra-fast developer showcase portal for AI assets and model generations.",
    tags: ["Next.js", "Three.js", "Tailwind CSS", "Framer-Style"],
    color: "from-cyan-600/30 to-blue-600/30",
    mockupType: "ai",
  },
  {
    id: "dalgona",
    name: "DALGONA",
    url: "https://improved-waddle-eta.vercel.app/",
    tagline: "A playful, minimalist retro interactive dashboard and honeycomb game board.",
    tags: ["React", "HTML5 Canvas", "Tailwind CSS", "Web Audio"],
    color: "from-pink-500/30 to-rose-600/30",
    mockupType: "game",
  },
  {
    id: "metalms",
    name: "METALMS",
    url: "https://meta-lms.vercel.app/",
    tagline: "Comprehensive learning environment with progress tracking and course catalog builders.",
    tags: ["React", "Express", "Chart.js", "Tailwind CSS"],
    color: "from-emerald-600/30 to-teal-600/30",
    mockupType: "lms",
  },
  {
    id: "metaboard",
    name: "METABOARD",
    url: "https://metaboard.com/",
    tagline: "Collaborative canvas dashboard with draggable boards and real-time cursor indicators.",
    tags: ["Next.js", "Liveblocks", "tRPC", "Tailwind CSS"],
    color: "from-fuchsia-600/30 to-purple-600/30",
    mockupType: "board",
  },
  {
    id: "vyra",
    name: "VYRA",
    url: "https://vyra-theta-navy.vercel.app/",
    tagline: "Next-generation collaboration & real-time chat platform built for modern workspaces.",
    tags: ["Next.js", "WebSockets", "Prisma", "Tailwind CSS"],
    color: "from-indigo-600/30 to-violet-600/30",
    mockupType: "chat",
  }
];

export default function Projects() {
  const renderMockup = (type: Project["mockupType"]) => {
    // Elegant browser mockup window wrapper
    return (
      <div className={`relative w-full h-44 mt-4 rounded-t-lg border border-card-border bg-card/60 overflow-hidden flex flex-col group-hover:border-accent/30 transition-all duration-500`}>
        {/* Browser Top Bar */}
        <div className="flex items-center gap-1.5 px-3 py-2 border-b border-card-border bg-card/30">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
          <div className="flex-1 mx-4 h-3.5 rounded bg-card/60 border border-card-border/50 text-[8px] text-zinc-500 flex items-center justify-center font-mono select-none">
            https://secure.app
          </div>
        </div>

        {/* Browser Client Window */}
        <div className="flex-1 p-3 bg-zinc-950/20 dark:bg-zinc-950/40 relative overflow-hidden flex flex-col justify-start">
          {type === "chat" && (
            <div className="flex flex-col gap-2.5 w-full">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-indigo-500/30 border border-indigo-500/30 flex items-center justify-center text-[7px] text-indigo-400 font-bold">V</span>
                <span className="text-[9px] font-semibold text-zinc-300"># general-chat</span>
              </div>
              <div className="flex flex-col gap-1.5 pl-7">
                <div className="h-2 w-3/4 rounded bg-indigo-500/10 border border-indigo-500/10 flex items-center pl-1.5"><span className="text-[6px] text-zinc-400">Hey guys, checking out the new VYRA dashboard!</span></div>
                <div className="h-2 w-1/2 rounded bg-zinc-700/10 border border-card-border/40 flex items-center pl-1.5"><span className="text-[6px] text-zinc-500">Looks extremely fast. Love the theme.</span></div>
              </div>
              {/* Floating element */}
              <div className="absolute right-3 bottom-3 w-16 h-8 rounded border border-indigo-500/20 bg-indigo-500/5 flex items-center justify-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[7px] text-indigo-300 font-mono">14 online</span>
              </div>
            </div>
          )}

          {type === "cafe" && (
            <div className="flex flex-col gap-2.5 w-full">
              <div className="flex justify-between items-center border-b border-card-border/40 pb-1.5">
                <span className="text-[9px] font-serif italic text-amber-500">Crossiya</span>
                <span className="text-[7px] text-zinc-500 font-mono">Menu • Reserve</span>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-1">
                <div className="p-1.5 rounded border border-amber-600/10 bg-amber-600/5 flex flex-col gap-1">
                  <div className="h-1.5 w-full rounded bg-amber-500/20" />
                  <div className="h-1.5 w-3/4 rounded bg-zinc-500/10" />
                  <span className="text-[7px] text-amber-400 font-semibold font-mono">$4.50</span>
                </div>
                <div className="p-1.5 rounded border border-card-border bg-card/20 flex flex-col gap-1">
                  <div className="h-1.5 w-full rounded bg-zinc-500/20" />
                  <div className="h-1.5 w-1/2 rounded bg-zinc-500/10" />
                  <span className="text-[7px] text-zinc-500 font-semibold font-mono">$6.00</span>
                </div>
              </div>
            </div>
          )}

          {type === "ai" && (
            <div className="flex flex-col gap-2.5 w-full">
              <div className="flex justify-between items-center">
                <span className="text-[9px] font-mono font-semibold tracking-wider text-cyan-400">EYEKON // AI</span>
                <span className="text-[7px] text-cyan-500/80 px-1 rounded border border-cyan-500/20 bg-cyan-500/5 font-mono">v1.2</span>
              </div>
              <div className="flex-1 mt-1 border border-cyan-500/10 bg-cyan-950/20 rounded relative flex items-center justify-center">
                <div className="w-16 h-8 rounded-full bg-cyan-500/5 blur-md" />
                <span className="text-[7px] text-zinc-400 font-mono tracking-widest text-center animate-pulse">GENERATING MOCKUP...</span>
              </div>
            </div>
          )}

          {type === "game" && (
            <div className="flex flex-col gap-2 w-full h-full items-center justify-center">
              <div className="text-[8px] font-mono text-pink-400 font-semibold uppercase tracking-widest">DALGONA HONEYCOMB</div>
              <div className="flex gap-1.5 mt-1">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className={`w-6 h-6 rounded-md border ${i === 2
                        ? "border-pink-500/40 bg-pink-500/10 scale-105"
                        : "border-card-border bg-card/20"
                      } flex items-center justify-center`}
                  >
                    <span className={`text-[8px] font-bold ${i === 2 ? "text-pink-400" : "text-zinc-500"}`}>{i * 10}</span>
                  </div>
                ))}
              </div>
              <span className="text-[6px] text-zinc-500 mt-1 font-mono">Click space to break edge</span>
            </div>
          )}

          {type === "lms" && (
            <div className="flex flex-col gap-2.5 w-full">
              <div className="flex justify-between items-center">
                <span className="text-[9px] font-semibold text-emerald-400">MetaLMS Dashboard</span>
                <span className="text-[7px] text-zinc-500">Progress: 68%</span>
              </div>
              <div className="w-full bg-card/20 rounded border border-card-border p-1.5 flex flex-col gap-1.5">
                <div className="h-1.5 w-full bg-zinc-700/20 rounded overflow-hidden">
                  <div className="w-2/3 h-full bg-emerald-500/40 rounded" />
                </div>
                <div className="flex justify-between items-center text-[7px] font-mono text-zinc-400">
                  <span>Unit 4: Advanced React</span>
                  <span className="text-emerald-400">Completed</span>
                </div>
              </div>
            </div>
          )}

          {type === "board" && (
            <div className="flex flex-col gap-2 w-full">
              <div className="flex justify-between items-center pb-1 border-b border-card-border/40">
                <span className="text-[8px] font-mono font-bold text-fuchsia-400">METABOARD Canvas</span>
                <div className="flex gap-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-pink-400" />
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-1.5 mt-1.5">
                {["Backlog", "In Progress", "Done"].map((col, idx) => (
                  <div key={col} className="p-1 rounded bg-zinc-950/30 border border-card-border/50 flex flex-col gap-1 min-h-[35px]">
                    <span className="text-[5px] text-zinc-400 font-semibold">{col}</span>
                    {idx === 1 && (
                      <div className="p-0.5 rounded border border-fuchsia-500/30 bg-fuchsia-500/5 text-[4px] text-fuchsia-300 font-mono">
                        Build API
                      </div>
                    )}
                    {idx === 2 && (
                      <div className="p-0.5 rounded border border-card-border bg-card/40 text-[4px] text-zinc-500 line-through">
                        Draft UI
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-full h-[400px] ambient-glow-bottom" />
      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-1 text-[11px] font-mono tracking-widest text-accent uppercase mb-2">
              <Layers size={12} />
              Featured Showcase
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
              Selected Projects
            </h2>
          </div>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm max-w-sm">
            A curated index of production-ready web platforms, interactive web experiences, and collaboration tools.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <a
              key={project.id}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-2xl glass-effect p-6 glass-card-hover hover:cursor-pointer flex flex-col justify-between"
            >
              <div>
                {/* Accent Background Gradient behind mockup */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`} />

                {/* Card Title & Link */}
                <div className="flex items-center justify-between gap-4 mb-2">
                  <h3 className="text-lg font-bold tracking-tight group-hover:text-accent transition-colors duration-300">
                    {project.name}
                  </h3>
                  <div className="p-1.5 rounded-full border border-card-border group-hover:border-accent group-hover:text-accent transition-all duration-300">
                    <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                  </div>
                </div>

                {/* Project Tagline */}
                <p className="text-zinc-500 dark:text-zinc-400 text-xs leading-relaxed mb-4">
                  {project.tagline}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[9px] font-mono tracking-wider px-2 py-0.5 rounded-full border border-card-border bg-card/40 text-zinc-500 dark:text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Render Beautiful Visual Mockup */}
              {renderMockup(project.mockupType)}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
