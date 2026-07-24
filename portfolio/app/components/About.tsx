"use client";

import React from "react";
import { User, Cpu, Shield, GraduationCap } from "lucide-react";

export default function About() {
  const skills = [
    "TypeScript", "React / Next.js", "Tailwind CSS",
    "Node.js / Express", "PostgreSQL / Prisma", "Git / GitHub",
    "REST & WebSockets", "UI/UX Prototyping", "Performance Opt."
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-card/10">
      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="max-w-xl mb-16">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono tracking-widest text-accent uppercase mb-2">
            <User size={12} />
            Background & Ethos
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
            About Me
          </h2>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Box 1: Biography (Spans 2 columns on desktop) */}
          <div className="md:col-span-2 rounded-2xl glass-effect p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold tracking-tight mb-4 flex items-center gap-2">
                <span className="text-accent">01.</span> Philosophy
              </h3>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed mb-4">
                I believe that software should not just run—it should feel seamless and tactile. I work at the intersection of logical backend stability and frontend precision.
              </p>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">
                By focusing on minimalism and layout harmony, I construct experiences where interaction is intuitive, page weight is minimal, and transition velocities are carefully calibrated.
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-card-border flex items-center justify-between text-xs text-zinc-500 font-mono">
              <span>LOCATION: New Delhi, India</span>
              <span>SPECIALTY: Fullstack & UI</span>
            </div>
          </div>

          {/* Box 2: Tech Stack (Spans 1 column on desktop, but taller) */}
          <div className="rounded-2xl glass-effect p-8 flex flex-col justify-between md:row-span-2 bg-gradient-to-b from-card/80 to-accent-dim">
            <div>
              <h3 className="text-xl font-bold tracking-tight mb-6 flex items-center gap-2">
                <Cpu size={18} className="text-accent" />
                Stack
              </h3>
              <div className="flex flex-col gap-4">
                {skills.map((skill) => (
                  <div key={skill} className="flex items-center justify-between border-b border-card-border/50 pb-2">
                    <span className="text-xs font-medium">{skill}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-8 text-center text-[10px] font-mono text-zinc-400">
              Constantly refining & expanding
            </div>
          </div>

          {/* Box 3: Values / Quality */}
          <div className="rounded-2xl glass-effect p-8">
            <h3 className="text-xl font-bold tracking-tight mb-4 flex items-center gap-2">
              <Shield size={18} className="text-accent" />
              Core Values
            </h3>
            <ul className="text-xs text-zinc-500 dark:text-zinc-400 flex flex-col gap-3 leading-relaxed">
              <li className="flex gap-2">
                <span className="text-accent font-semibold">✓</span>
                <span>**Pixel Perfection**: Ensuring grids, borders, and margins align perfectly across screens.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-accent font-semibold">✓</span>
                <span>**Performance First**: Lazy loading, image compression, and minimal DOM sizes.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-accent font-semibold">✓</span>
                <span>**Accessibility**: Readable contrast ratios, semantic markdown, and keyboard navigation.</span>
              </li>
            </ul>
          </div>

          {/* Box 4: Focus Area (Spans 1 column on desktop) */}
          <div className="rounded-2xl glass-effect p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold tracking-tight mb-4 flex items-center gap-2">
                <GraduationCap size={18} className="text-accent" />
                Current Focus
              </h3>
              <p className="text-zinc-500 dark:text-zinc-400 text-xs leading-relaxed">
                Currently exploring generative AI pipelines, serverless databases, and WebGL transitions to bring immersive interactive components into next-gen web workspaces.
              </p>
            </div>
            <div className="mt-6 text-[10px] font-mono text-accent bg-accent/10 py-1.5 px-3 rounded-full text-center">
              Next project: AI canvas workspace
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
