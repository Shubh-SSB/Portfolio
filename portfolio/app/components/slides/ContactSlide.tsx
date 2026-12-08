"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, Send } from "lucide-react";
import { PROFILE } from "../../data/portfolio";
import SlideFrame from "./SlideFrame";

export default function ContactSlide() {
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
    }, 4000);
  };

  return (
    <SlideFrame id="contact">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Info, Email Copy, Social Links */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div
            className="slide-reveal"
            style={{ "--reveal-delay": "50ms" } as React.CSSProperties}
          >
            <span className="block text-[10px] font-mono uppercase tracking-[0.22em] text-muted mb-2">
              07 — Collaboration
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight uppercase leading-[1.05]">
              GET IN
              <br />
              TOUCH
            </h2>
          </div>

          <p
            className="slide-reveal text-xs sm:text-sm text-muted leading-relaxed"
            style={{ "--reveal-delay": "130ms" } as React.CSSProperties}
          >
            Whether you need a fullstack application, a refined interface
            system, or real-time architecture, feel free to send a transmission
            or copy my direct email below.
          </p>

          {/* Direct Email Copy Box */}
          <div
            className="slide-reveal-up border border-foreground/25 bg-card p-4 flex flex-col gap-2"
            style={{ "--reveal-delay": "200ms" } as React.CSSProperties}
          >
            <span className="text-[10px] font-mono uppercase tracking-widest text-muted">
              Direct Email
            </span>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs sm:text-sm font-mono truncate select-all">
                {PROFILE.email}
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="p-2 border border-card-border hover:border-foreground transition-colors cursor-pointer shrink-0"
                title="Copy email to clipboard"
              >
                {copied ? (
                  <Check
                    size={14}
                    className="text-emerald-600 dark:text-emerald-400"
                  />
                ) : (
                  <Copy size={14} />
                )}
              </button>
            </div>
          </div>

          {/* Social Buttons */}
          <div
            className="slide-reveal-up flex flex-wrap gap-3"
            style={{ "--reveal-delay": "270ms" } as React.CSSProperties}
          >
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 border border-foreground/25 hover:border-foreground bg-card text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              LinkedIn <ArrowUpRight size={13} />
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 border border-foreground/25 hover:border-foreground bg-card text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              GitHub <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        {/* Right Column: Minimalist Editorial Contact Form */}
        <div
          className="slide-reveal-scale lg:col-span-7 border border-foreground/25 bg-card p-6 sm:p-8"
          style={{ "--reveal-delay": "160ms" } as React.CSSProperties}
        >
          {formSubmitted ? (
            <div className="min-h-[280px] flex flex-col items-center justify-center text-center gap-3 animate-fade-in-up">
              <div className="w-11 h-11 rounded-full border border-emerald-500/40 bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                <Check size={22} />
              </div>
              <h3 className="font-display font-bold text-base uppercase tracking-wide">
                Message Transmitted
              </h3>
              <p className="text-xs text-muted max-w-xs leading-relaxed">
                Thank you for reaching out. Your transmission has been received
                and I will respond within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="flex items-center justify-between border-b border-card-border pb-3">
                <span className="text-xs font-bold uppercase tracking-wider">
                  Send a Direct Message
                </span>
                <span className="text-[10px] font-mono text-muted">
                  RESPONSE &lt; 24H
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-name"
                    className="text-[10px] font-mono uppercase tracking-wider text-muted"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Your name"
                    className="w-full bg-transparent border-b border-foreground/25 py-2 focus:border-foreground outline-none text-xs sm:text-sm transition-colors placeholder:text-subtle"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-email"
                    className="text-[10px] font-mono uppercase tracking-wider text-muted"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="name@domain.com"
                    className="w-full bg-transparent border-b border-foreground/25 py-2 focus:border-foreground outline-none text-xs sm:text-sm transition-colors placeholder:text-subtle"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-message"
                  className="text-[10px] font-mono uppercase tracking-wider text-muted"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={3}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Describe your project, timeline, or query..."
                  className="w-full bg-transparent border-b border-foreground/25 py-2 focus:border-foreground outline-none text-xs sm:text-sm transition-colors resize-none placeholder:text-subtle"
                />
              </div>

              <button
                type="submit"
                className="w-full mt-2 flex items-center justify-center gap-2 py-3 bg-foreground text-background text-xs font-semibold uppercase tracking-widest hover:opacity-85 transition-opacity cursor-pointer"
              >
                <Send size={13} />
                Transmit Message
              </button>
            </form>
          )}
        </div>
      </div>
    </SlideFrame>
  );
}
