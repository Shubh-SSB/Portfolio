"use client";

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Lenis from "lenis";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Moon,
  Sun,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { PROFILE, SLIDES } from "../data/portfolio";

interface DeckShellProps {
  children: React.ReactNode;
  activeSlide: number;
  onSlideChange: (index: number) => void;
  scrollContainerRef: React.RefObject<HTMLDivElement | null>;
  lenisRef: React.MutableRefObject<Lenis | null>;
}

const emptySubscribe = () => () => {};

export default function DeckShell({
  children,
  activeSlide,
  onSlideChange,
  scrollContainerRef,
  lenisRef,
}: DeckShellProps) {
  const { theme, toggleTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const dragState = useRef({ active: false, startX: 0, startScrollLeft: 0 });
  const activeSlideRef = useRef(activeSlide);

  useEffect(() => {
    activeSlideRef.current = activeSlide;
  }, [activeSlide]);

  const scrollToSlide = useCallback(
    (index: number) => {
      const container = scrollContainerRef.current;
      if (!container) return;

      const clamped = Math.max(0, Math.min(SLIDES.length - 1, index));
      const targetLeft = clamped * container.clientWidth;

      if (lenisRef.current) {
        lenisRef.current.scrollTo(targetLeft, {
          duration: 1.1,
          userData: { initiator: "nav" },
        });
      } else {
        container.scrollTo({ left: targetLeft, behavior: "smooth" });
      }
      onSlideChange(clamped);
    },
    [lenisRef, onSlideChange, scrollContainerRef]
  );

  // Initialize Lenis with slow, smooth, weighted horizontal scrolling
  useEffect(() => {
    const wrapper = scrollContainerRef.current;
    const content = contentRef.current;
    if (!wrapper || !content) return;

    const lenis = new Lenis({
      wrapper,
      content,
      orientation: "horizontal",
      gestureOrientation: "both",
      smoothWheel: true,
      lerp: 0.055,
      wheelMultiplier: 0.8,
      allowNestedScroll: true,
      autoRaf: true,
    });

    lenisRef.current = lenis;

    const unsubscribeScroll = lenis.on("scroll", (instance) => {
      const width = wrapper.clientWidth || 1;
      const idx = Math.round(instance.scroll / width);
      onSlideChange(Math.max(0, Math.min(SLIDES.length - 1, idx)));
      setScrollProgress(instance.limit > 0 ? instance.progress : 0);
    });

    const handleResize = () => {
      lenis.resize();
      lenis.scrollTo(activeSlideRef.current * (wrapper.clientWidth || 1), {
        immediate: true,
        userData: { initiator: "resize" },
      });
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      unsubscribeScroll();
      lenis.destroy();
      if (lenisRef.current === lenis) {
        lenisRef.current = null;
      }
    };
  }, [lenisRef, onSlideChange, scrollContainerRef]);

  // Keyboard navigation (Left / Right / PageUp / PageDown / Home / End)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.key === "ArrowRight" || e.key === "PageDown") {
        e.preventDefault();
        scrollToSlide(activeSlide + 1);
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        scrollToSlide(activeSlide - 1);
      } else if (e.key === "Home") {
        e.preventDefault();
        scrollToSlide(0);
      } else if (e.key === "End") {
        e.preventDefault();
        scrollToSlide(SLIDES.length - 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeSlide, scrollToSlide]);

  // Click-and-drag horizontal panning synced with Lenis
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (
      target.closest("a, button, input, textarea, select, label") ||
      e.button !== 0
    ) {
      return;
    }
    const container = scrollContainerRef.current;
    if (!container) return;

    dragState.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: lenisRef.current?.scroll ?? container.scrollLeft,
    };
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dragState.current.active) return;
    const container = scrollContainerRef.current;
    if (!container) return;
    const dx = e.clientX - dragState.current.startX;
    const nextScroll = dragState.current.startScrollLeft - dx;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(nextScroll, { immediate: true });
    } else {
      container.scrollLeft = nextScroll;
    }
  };

  const stopDragging = () => {
    if (!dragState.current.active) return;
    dragState.current.active = false;
    setIsDragging(false);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const navQuickLinks = [
    { label: "Cover", index: 0 },
    { label: "Work", index: 1 },
    { label: "Profile", index: 2 },
    { label: "Skills", index: 3 },
    { label: "Journey", index: 4 },
    { label: "Concept", index: 5 },
    { label: "Contact", index: 6 },
  ];

  return (
    <div className="h-screen w-screen flex flex-col bg-background text-foreground overflow-hidden select-none">
      {/* Persistent Top Editorial Frame Bar */}
      <header className="shrink-0 w-full px-5 sm:px-10 md:px-14 pt-4 pb-3 border-b border-rule/60 flex items-center justify-between gap-4 bg-background/95 backdrop-blur-sm z-30">
        <button
          type="button"
          onClick={() => scrollToSlide(0)}
          className="text-xs sm:text-[13px] font-medium tracking-tight text-foreground hover:opacity-70 transition-opacity cursor-pointer truncate"
        >
          {PROFILE.archiveTitle}
        </button>

        {/* Center Slide Index Navigation (Desktop) */}
        <nav
          aria-label="Slide navigation"
          className="hidden lg:flex items-center gap-5 text-[11px] font-mono uppercase tracking-wider"
        >
          {navQuickLinks.map((item) => {
            const active = activeSlide === item.index;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => scrollToSlide(item.index)}
                className={`relative py-1 transition-colors cursor-pointer ${
                  active
                    ? "text-foreground font-semibold"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-foreground" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Metadata & Theme Toggle */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <span className="text-[11px] font-mono text-muted">
            {SLIDES[activeSlide]?.number ?? "01"} /{" "}
            {String(SLIDES.length).padStart(2, "0")}
          </span>
          <span className="hidden sm:inline text-xs text-muted">
            {PROFILE.dateLabel}
          </span>
          {mounted && (
            <button
              type="button"
              onClick={toggleTheme}
              className="p-1.5 rounded-full border border-card-border hover:border-foreground transition-colors cursor-pointer"
              aria-label="Toggle color theme"
              title="Toggle light/dark paper theme"
            >
              {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
            </button>
          )}
        </div>
      </header>

      {/* Continuous Horizontal Progress Hairline */}
      <div
        aria-hidden="true"
        className="w-full h-[2px] bg-transparent shrink-0 z-30 pointer-events-none"
      >
        <div
          className="h-full bg-foreground/80 transition-[width] duration-75 ease-out"
          style={{ width: `${Math.round(scrollProgress * 1000) / 10}%` }}
        />
      </div>

      {/* Main Horizontal Lenis Scroll Wrapper */}
      <main
        ref={scrollContainerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        className={`relative flex-1 w-full overflow-x-auto overflow-y-hidden no-scrollbar ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {/* Lenis Content Track */}
        <div ref={contentRef} className="flex flex-row h-full w-full">
          {children}
        </div>
      </main>

      {/* Persistent Bottom Editorial Frame Bar */}
      <footer className="shrink-0 w-full px-5 sm:px-10 md:px-14 py-3 border-t border-rule/60 flex items-center justify-between gap-4 bg-background/95 backdrop-blur-sm z-30 text-[11px] sm:text-xs text-muted">
        {/* Left: GitHub Handle */}
        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-foreground transition-colors font-medium truncate"
        >
          {PROFILE.handle}
        </a>

        {/* Center: Slide Controls + Progress Dots */}
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => scrollToSlide(activeSlide - 1)}
            disabled={activeSlide === 0}
            aria-label="Previous slide"
            className="p-1 rounded-full border border-card-border hover:border-foreground hover:text-foreground disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            <ArrowLeft size={13} />
          </button>

          <div
            className="flex items-center gap-1.5"
            role="tablist"
            aria-label="Slides"
          >
            {SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={activeSlide === idx}
                aria-label={`Go to ${slide.label}`}
                title={`${slide.number} — ${slide.label}`}
                onClick={() => scrollToSlide(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  activeSlide === idx
                    ? "w-6 bg-foreground"
                    : "w-1.5 bg-foreground/25 hover:bg-foreground/55"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollToSlide(activeSlide + 1)}
            disabled={activeSlide === SLIDES.length - 1}
            aria-label="Next slide"
            className="p-1 rounded-full border border-card-border hover:border-foreground hover:text-foreground disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            <ArrowRight size={13} />
          </button>

          <span className="hidden md:inline text-[10px] font-mono uppercase tracking-wider text-subtle pl-2">
            Scroll / Drag / ← →
          </span>
        </div>

        {/* Right: Email (Click to Copy) */}
        <button
          type="button"
          onClick={handleCopyEmail}
          className="flex items-center gap-1.5 hover:text-foreground transition-colors cursor-pointer truncate max-w-[160px] sm:max-w-none"
          title="Copy email address"
        >
          <span className="truncate">{PROFILE.email}</span>
          {copiedEmail ? (
            <Check
              size={12}
              className="shrink-0 text-emerald-600 dark:text-emerald-400"
            />
          ) : (
            <Copy size={11} className="shrink-0 opacity-60" />
          )}
        </button>
      </footer>

      {/* Toast Notification for Email Copy */}
      <div
        className={`fixed bottom-14 right-6 z-50 transition-all duration-300 ${
          copiedEmail
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-2 pointer-events-none"
        }`}
      >
        <div className="px-4 py-2 rounded-full border border-foreground/25 bg-card text-foreground text-xs font-mono shadow-lg flex items-center gap-2">
          <Check
            size={13}
            className="text-emerald-600 dark:text-emerald-400"
          />
          Email copied to clipboard
        </div>
      </div>
    </div>
  );
}
