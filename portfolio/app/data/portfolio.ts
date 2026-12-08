export interface Project {
  id: string;
  index: string;
  name: string;
  category: string;
  url?: string;
  purpose: string;
  tagline: string;
  tags: string[];
  mockupType: "chat" | "cafe" | "ai" | "game" | "lms" | "board";
}

export interface SkillGroup {
  name: string;
  detail: string;
  rating: number; // out of 5
}

export interface JourneyStep {
  step: string;
  title: string;
  bullets: string[];
}

export interface SlideMeta {
  id: string;
  number: string;
  label: string;
}

export const PROFILE = {
  archiveTitle: "Shubham's Engineering Archive",
  dateLabel: "Portfolio — 2026",
  name: "Shubham Bhatnagar",
  handle: "@Shubh-SSB",
  websiteLabel: "shubham.dev",
  email: "shubham.bhatnagar234@gmail.com",
  location: "New Delhi, India",
  specialty: "Fullstack & UI Architecture",
  availability: "Available for new opportunities",
  githubUrl: "https://github.com/Shubh-SSB",
  linkedinUrl: "https://www.linkedin.com/in/shubham-bhatnagar-/",
  badges: ["SOFTWARE ENGINEER", "FULLSTACK DEVELOPER", "UI ARCHITECT"],
  conceptLead:
    "Software should not just run—it should feel seamless, tactile, and alive.",
  conceptBody:
    "I work at the intersection of clean structural engineering and state-of-the-art UI aesthetics. By focusing on minimalism and layout harmony, I construct digital spaces where interaction is intuitive, page weight is minimal, and transition velocities are carefully calibrated.",
  bioLead:
    "Software engineer focused on logical backend stability and frontend precision, building production-ready web platforms and real-time collaboration tools.",
  bioBody:
    "Currently exploring generative AI pipelines, serverless databases, and WebGL transitions to bring immersive interactive components into next-gen web workspaces.",
  nextProject: "AI canvas workspace",
};

export const CORE_VALUES = [
  {
    code: "01",
    title: "Pixel Perfection",
    desc: "Ensuring grids, borders, and margins align cleanly across every screen.",
  },
  {
    code: "02",
    title: "Performance First",
    desc: "Lazy loading, minimal DOM weight, and carefully calibrated transitions.",
  },
  {
    code: "03",
    title: "Accessibility",
    desc: "Readable contrast ratios, semantic markup, and full keyboard navigation.",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    name: "FRONTEND",
    detail: "TypeScript, React, Next.js, Tailwind CSS",
    rating: 5,
  },
  {
    name: "BACKEND",
    detail: "Node.js, Express, PostgreSQL, Prisma",
    rating: 4,
  },
  {
    name: "INTERACTIVE",
    detail: "WebSockets, Three.js, Liveblocks, HTML5 Canvas",
    rating: 4,
  },
  {
    name: "SYSTEMS",
    detail: "REST & tRPC, Git / GitHub, Performance Opt., UI/UX",
    rating: 5,
  },
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    step: "01",
    title: "Analysis",
    bullets: ["System architecture & scope", "Database schema & API contracts"],
  },
  {
    step: "02",
    title: "Ideation",
    bullets: ["Minimalist editorial grids", "Interactive UI prototyping"],
  },
  {
    step: "03",
    title: "Engineering",
    bullets: ["Fullstack Next.js & TypeScript", "Real-time sockets & state sync"],
  },
  {
    step: "04",
    title: "Finalize",
    bullets: ["Performance & contrast audit", "Production deploy & polish"],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "crossiya",
    index: "01",
    name: "CROSSIYA CAFE",
    category: "Hospitality & Commerce",
    url: "https://crossiya.vercel.app/",
    purpose: "Menu, ordering & spatial table reservation platform.",
    tagline:
      "Elegant menu, ordering experience, and spatial reservation platform for a premium cafe.",
    tags: ["React", "Node.js", "Tailwind", "CSS Transitions"],
    mockupType: "cafe",
  },
  {
    id: "eyekon",
    index: "02",
    name: "EYEKON-AI-WEB",
    category: "AI Asset Portal",
    url: "https://eyekon-web.vercel.app/",
    purpose: "Developer showcase portal for AI assets & generations.",
    tagline:
      "Ultra-fast developer showcase portal for AI assets and model generations.",
    tags: ["Next.js", "Three.js", "Tailwind CSS", "Motion"],
    mockupType: "ai",
  },
  {
    id: "dalgona",
    index: "03",
    name: "DALGONA",
    category: "Interactive Game",
    url: "https://improved-waddle-eta.vercel.app/",
    purpose: "Minimalist retro interactive honeycomb canvas game.",
    tagline:
      "A playful, minimalist retro interactive dashboard and honeycomb game board.",
    tags: ["React", "HTML5 Canvas", "Tailwind CSS", "Web Audio"],
    mockupType: "game",
  },
  {
    id: "vyra",
    index: "04",
    name: "VYRA",
    category: "Real-Time Workspace",
    url: "https://vyra-theta-navy.vercel.app/",
    purpose: "Real-time collaboration & instant messaging workspace.",
    tagline:
      "Next-generation collaboration & real-time chat platform built for modern workspaces.",
    tags: ["Next.js", "WebSockets", "Prisma", "Tailwind CSS"],
    mockupType: "chat",
  },
  {
    id: "metaboard",
    index: "05",
    name: "METABOARD",
    category: "Collaborative Canvas",
    url: "https://metaboard.com/",
    purpose: "Draggable canvas boards with live cursor indicators.",
    tagline:
      "Collaborative canvas dashboard with draggable boards and real-time cursor indicators.",
    tags: ["Next.js", "Liveblocks", "tRPC", "Tailwind CSS"],
    mockupType: "board",
  },
  {
    id: "metalms",
    index: "06",
    name: "METALMS",
    category: "Commercial Platform",
    url: "https://meta-lms.vercel.app/",
    purpose: "Learning platform with progress tracking & course builders.",
    tagline:
      "Comprehensive learning environment with progress tracking and course catalog builders.",
    tags: ["React", "Express", "Chart.js", "Tailwind CSS"],
    mockupType: "lms",
  },
];

export const SLIDES: SlideMeta[] = [
  { id: "cover", number: "01", label: "Cover" },
  { id: "work", number: "02", label: "Work" },
  { id: "profile", number: "03", label: "Profile" },
  { id: "skills", number: "04", label: "Skills" },
  { id: "journey", number: "05", label: "Journey" },
  { id: "concept", number: "06", label: "Concept" },
  { id: "contact", number: "07", label: "Contact" },
];
