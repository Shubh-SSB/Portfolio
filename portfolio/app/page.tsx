"use client";

import React, { useCallback, useRef, useState } from "react";
import type Lenis from "lenis";
import DeckShell from "./components/DeckShell";
import CoverSlide from "./components/slides/CoverSlide";
import WorkSlide from "./components/slides/WorkSlide";
import ProfileSlide from "./components/slides/ProfileSlide";
import SkillsSlide from "./components/slides/SkillsSlide";
import JourneySlide from "./components/slides/JourneySlide";
import ConceptSlide from "./components/slides/ConceptSlide";
import ContactSlide from "./components/slides/ContactSlide";

export default function Home() {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const navigateToSlide = useCallback((index: number) => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const targetLeft = index * container.clientWidth;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetLeft, { duration: 1.1 });
    } else {
      container.scrollTo({ left: targetLeft, behavior: "smooth" });
    }
    setActiveSlide(index);
  }, []);

  return (
    <DeckShell
      activeSlide={activeSlide}
      onSlideChange={setActiveSlide}
      scrollContainerRef={scrollContainerRef}
      lenisRef={lenisRef}
    >
      <CoverSlide onNavigate={navigateToSlide} />
      <WorkSlide />
      <ProfileSlide />
      <SkillsSlide />
      <JourneySlide />
      <ConceptSlide />
      <ContactSlide />
    </DeckShell>
  );
}
