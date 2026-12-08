"use client";

import React from "react";
import type { Project } from "../data/portfolio";

interface ProjectMockupProps {
  type: Project["mockupType"];
  urlLabel?: string;
  className?: string;
}

export default function ProjectMockup({
  type,
  urlLabel = "https://secure.app",
  className = "h-44",
}: ProjectMockupProps) {
  return (
    <div
      className={`relative w-full ${className} border border-foreground/20 bg-zinc-950 text-zinc-100 overflow-hidden flex flex-col transition-all duration-500 group-hover:border-foreground`}
    >
      {/* Minimal Browser Top Bar */}
      <div className="flex items-center justify-between gap-2 px-3 py-2 border-b border-white/10 bg-zinc-900/90">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-rose-400/80" />
          <span className="w-2 h-2 rounded-full bg-amber-400/80" />
          <span className="w-2 h-2 rounded-full bg-emerald-400/80" />
        </div>
        <div className="flex-1 max-w-[180px] h-4 rounded-sm bg-zinc-800/90 border border-white/10 text-[8px] text-zinc-400 flex items-center justify-center font-mono truncate px-2 select-none">
          {urlLabel.replace(/^https?:\/\//, "").replace(/\/$/, "")}
        </div>
        <span className="text-[7px] font-mono text-zinc-500 uppercase">LIVE</span>
      </div>

      {/* Browser Client Window */}
      <div className="flex-1 p-3.5 relative overflow-hidden flex flex-col justify-between bg-gradient-to-br from-zinc-950 via-zinc-900/95 to-zinc-950">
        {type === "chat" && (
          <div className="flex flex-col gap-3 w-full h-full justify-between">
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-indigo-500/25 border border-indigo-400/40 flex items-center justify-center text-[8px] text-indigo-300 font-bold">
                    V
                  </span>
                  <span className="text-[10px] font-semibold text-zinc-200">
                    # general-chat
                  </span>
                </div>
                <span className="text-[8px] font-mono text-indigo-300/80">
                  WS Connected
                </span>
              </div>
              <div className="flex flex-col gap-2 pl-7">
                <div className="py-1.5 px-2.5 rounded bg-indigo-500/15 border border-indigo-400/20 text-[8px] text-zinc-300">
                  Hey team, checking out the new VYRA workspace!
                </div>
                <div className="py-1.5 px-2.5 w-4/5 rounded bg-zinc-800/70 border border-white/10 text-[8px] text-zinc-400">
                  Latency feels instant. Real-time sync is live.
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-white/10">
              <span className="text-[8px] font-mono text-zinc-500">
                Type a message...
              </span>
              <div className="px-2 py-0.5 rounded border border-indigo-400/30 bg-indigo-500/15 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[8px] text-indigo-200 font-mono">
                  14 online
                </span>
              </div>
            </div>
          </div>
        )}

        {type === "cafe" && (
          <div className="flex flex-col gap-2.5 w-full h-full justify-between">
            <div className="flex justify-between items-center border-b border-white/10 pb-2">
              <span className="text-[11px] font-serif italic text-amber-400">
                Crossiya Atelier
              </span>
              <span className="text-[8px] text-zinc-400 font-mono">
                Menu • Reserve
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="p-2 rounded border border-amber-500/25 bg-amber-500/10 flex flex-col gap-1.5">
                <div className="h-1.5 w-full rounded bg-amber-400/40" />
                <div className="h-1.5 w-3/4 rounded bg-zinc-500/30" />
                <span className="text-[8px] text-amber-300 font-semibold font-mono mt-1">
                  $4.50
                </span>
              </div>
              <div className="p-2 rounded border border-white/10 bg-white/5 flex flex-col gap-1.5">
                <div className="h-1.5 w-full rounded bg-zinc-500/35" />
                <div className="h-1.5 w-1/2 rounded bg-zinc-500/20" />
                <span className="text-[8px] text-zinc-400 font-semibold font-mono mt-1">
                  $6.00
                </span>
              </div>
            </div>
            <div className="text-[7px] font-mono text-zinc-500 uppercase tracking-wider">
              Spatial Table Booking Active
            </div>
          </div>
        )}

        {type === "ai" && (
          <div className="flex flex-col gap-2.5 w-full h-full justify-between">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-mono font-semibold tracking-wider text-cyan-400">
                EYEKON // AI
              </span>
              <span className="text-[8px] text-cyan-300 px-1.5 py-0.5 rounded border border-cyan-500/30 bg-cyan-500/10 font-mono">
                v1.2
              </span>
            </div>
            <div className="flex-1 border border-cyan-500/20 bg-cyan-950/25 rounded relative flex flex-col items-center justify-center gap-1.5">
              <div className="w-20 h-10 rounded-full bg-cyan-400/15 blur-md absolute" />
              <span className="text-[8px] text-cyan-200 font-mono tracking-widest text-center animate-pulse relative">
                RENDERING MODEL...
              </span>
              <span className="text-[7px] text-zinc-500 font-mono relative">
                Three.js WebGL Pipeline
              </span>
            </div>
          </div>
        )}

        {type === "game" && (
          <div className="flex flex-col gap-2.5 w-full h-full items-center justify-center">
            <div className="text-[9px] font-mono text-pink-400 font-semibold uppercase tracking-widest">
              DALGONA HONEYCOMB
            </div>
            <div className="flex gap-2 mt-1">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`w-8 h-8 rounded border ${
                    i === 2
                      ? "border-pink-400/60 bg-pink-500/20 scale-105"
                      : "border-white/15 bg-white/5"
                  } flex items-center justify-center`}
                >
                  <span
                    className={`text-[9px] font-bold font-mono ${
                      i === 2 ? "text-pink-300" : "text-zinc-500"
                    }`}
                  >
                    {i * 10}
                  </span>
                </div>
              ))}
            </div>
            <span className="text-[7px] text-zinc-500 mt-1 font-mono">
              Canvas Precision Mode
            </span>
          </div>
        )}

        {type === "lms" && (
          <div className="flex flex-col gap-3 w-full h-full justify-between">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-semibold text-emerald-400">
                MetaLMS Dashboard
              </span>
              <span className="text-[8px] font-mono text-zinc-400">
                Progress: 68%
              </span>
            </div>
            <div className="w-full bg-white/5 rounded border border-white/10 p-2.5 flex flex-col gap-2">
              <div className="h-2 w-full bg-zinc-800 rounded overflow-hidden">
                <div className="w-2/3 h-full bg-emerald-400/70 rounded" />
              </div>
              <div className="flex justify-between items-center text-[8px] font-mono text-zinc-300">
                <span>Unit 4: Advanced React</span>
                <span className="text-emerald-400">Completed</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {["12 Courses", "84% Avg", "24 Labs"].map((stat) => (
                <div
                  key={stat}
                  className="py-1.5 px-2 rounded bg-white/5 border border-white/10 text-[7px] font-mono text-zinc-400 text-center"
                >
                  {stat}
                </div>
              ))}
            </div>
          </div>
        )}

        {type === "board" && (
          <div className="flex flex-col gap-2.5 w-full h-full justify-between">
            <div className="flex justify-between items-center pb-1.5 border-b border-white/10">
              <span className="text-[9px] font-mono font-bold text-fuchsia-400">
                METABOARD Canvas
              </span>
              <div className="flex gap-1">
                <span className="w-2 h-2 rounded-full bg-pink-400" />
                <span className="w-2 h-2 rounded-full bg-purple-400" />
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 flex-1">
              {["Backlog", "In Progress", "Done"].map((col, idx) => (
                <div
                  key={col}
                  className="p-1.5 rounded bg-white/5 border border-white/10 flex flex-col gap-1.5"
                >
                  <span className="text-[6px] text-zinc-400 font-mono uppercase">
                    {col}
                  </span>
                  {idx === 0 && (
                    <div className="p-1 rounded border border-white/10 bg-zinc-800/80 text-[6px] text-zinc-300 font-mono">
                      Schema v2
                    </div>
                  )}
                  {idx === 1 && (
                    <div className="p-1 rounded border border-fuchsia-400/40 bg-fuchsia-500/15 text-[6px] text-fuchsia-200 font-mono">
                      Build API
                    </div>
                  )}
                  {idx === 2 && (
                    <div className="p-1 rounded border border-white/10 bg-zinc-900 text-[6px] text-zinc-500 line-through font-mono">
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
}
