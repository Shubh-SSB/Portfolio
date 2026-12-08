"use client";

import React, { useEffect, useRef, useState } from "react";

interface SlideFrameProps {
  id: string;
  children: React.ReactNode;
  className?: string;
}

export default function SlideFrame({
  id,
  children,
  className = "",
}: SlideFrameProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(id === "cover");

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.intersectionRatio >= 0.12) {
            setVisible(true);
          } else if (!entry.isIntersecting) {
            setVisible(false);
          }
        }
      },
      { threshold: [0, 0.12] }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id={id}
      data-slide-panel
      data-visible={visible ? "true" : "false"}
      className={`w-full h-full shrink-0 overflow-y-auto no-scrollbar px-6 sm:px-12 md:px-16 lg:px-24 py-6 md:py-8 flex flex-col ${className}`}
    >
      <div className="w-full max-w-6xl mx-auto my-auto select-text">
        {children}
      </div>
    </section>
  );
}
