import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background text-foreground transition-colors duration-500 overflow-hidden flex flex-col justify-between">
      {/* Structural UI Navigation and Page Sections */}
      <div>
        <Navbar />
        <main className="max-w-6xl mx-auto w-full px-0">
          <Hero />
          <Projects />
          <About />
          <Contact />
        </main>
      </div>

      {/* Classy minimal footer */}
      <footer className="w-full border-t border-card-border py-8 mt-16 bg-card/10 relative z-10">
        <div className="max-w-6xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 font-mono">
          <span>© {new Date().getFullYear()} Shubham Bhatnagar. All rights reserved.</span>
          <div className="flex gap-4">
            <a
              href="https://nextjs.org"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors duration-200"
            >
              Next.js
            </a>
            <span>•</span>
            <a
              href="https://tailwindcss.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors duration-200"
            >
              Tailwind CSS 4
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
