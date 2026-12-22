/**
 * ============================================================================
 *  PORTFOLIO DATA — Ivan Morozov (Sh1b3r)
 * ============================================================================
 *  All 5 flagship projects are verified directly from C:\Users\Vanya\Documents\WEB.
 *  - To add Stage II Olympiad results, update `place: null` -> 1, 2, 3... below.
 *  - To add Telegram or Email to Contacts, fill in `contacts.telegram` / `email`.
 * ============================================================================
 */

export const PORTFOLIO_DATA = {
  // ── 1. Flagship Projects (Verified from local workspaces & Vercel) ─────────
  projects: [
    {
      id: "valvelogic",
      name: "ValveLogic",
      category: "graphics",
      year: "2026",
      liveUrl: "https://valvelogic.vercel.app",
      repoUrl: null,
      preview: "./assets/previews/valvelogic.jpg",
      metrics: ["Three.js 3D", "Boolean Sim", "Custom ICs"],
      stack: [
        "Three.js (WebGL)",
        "Vanilla ES6+ JS",
        "Vite 6",
        "Web Audio API",
        "Circuit Simulator",
        "PWA Service Worker",
      ],
      featured: true,
    },
    {
      id: "nousmatrix",
      name: "Nous Matrix",
      category: "fullstack",
      year: "2026",
      liveUrl: "https://nous-matrix.vercel.app",
      repoUrl: "https://github.com/Sh1b3r/nousmatrix",
      preview: "./assets/previews/nousmatrix.jpg",
      metrics: ["React 19", "Upstash Redis", "Serverless API"],
      stack: [
        "React 19",
        "Vite 6",
        "Upstash Redis",
        "Vercel Functions",
        "html2canvas",
        "Vercel Analytics",
        "Node Test Runner",
      ],
      featured: true,
    },
    {
      id: "crimsonecho",
      name: "Crimson Echo",
      category: "graphics",
      year: "2026",
      liveUrl: "https://crimson-echo-game.vercel.app",
      repoUrl: "https://github.com/Sh1b3r/crimson-echo",
      preview: "./assets/previews/crimsonecho.jpg",
      metrics: ["60 FPS Raycaster", "50 Levels", "Web Audio Synth"],
      stack: [
        "HTML5 Canvas 2D",
        "Vanilla ES6+ JS",
        "Web Audio API",
        "2D Raycasting",
        "Node.js HTTP",
        "Vercel Functions",
      ],
      featured: true,
    },
    {
      id: "potionscraft",
      name: "PotionsCraft",
      category: "frontend",
      year: "2026",
      liveUrl: "https://potions-craft.vercel.app",
      repoUrl: "https://github.com/Sh1b3r/PotionsCraft",
      preview: "./assets/previews/potionscraft.jpg",
      metrics: ["135 Variants", "12 Languages", "Vitest Suite"],
      stack: [
        "React 19.2",
        "Vite 7",
        "Vitest 5",
        "PWA Service Worker",
        "12-Lang i18n",
        "Vercel Analytics",
      ],
      featured: true,
    },
    {
      id: "comicflow",
      name: "ComicFlow",
      category: "pwa",
      year: "2026",
      liveUrl: "https://c0m1cfl0w.vercel.app",
      repoUrl: "https://github.com/Sh1b3r/ComicFlow",
      preview: "./assets/previews/comicflow.jpg",
      metrics: ["Offline PWA", "Sharp Panel Slicer", "Zero Framework"],
      stack: [
        "Vanilla JS",
        "PWA & Service Worker",
        "Node.js",
        "Sharp Image Pipeline",
        "CSS3",
        "Vercel",
      ],
      featured: false,
    },
    {
      id: "filmspace",
      name: "FilmSpace",
      category: "fullstack",
      year: "2026",
      liveUrl: "https://filmspace-cinema.vercel.app",
      repoUrl: "https://github.com/Sh1b3r/FIlmSpace",
      preview: "./assets/previews/filmspace.jpg",
      metrics: ["Supabase Auth", "Cinemeta API", "Capacitor Mobile"],
      stack: [
        "Vanilla JS",
        "Supabase",
        "Cinemeta API",
        "Capacitor",
        "PWA Manifest",
        "WebP Assets",
        "Vercel",
      ],
      featured: false,
    },
  ],

  // ── 2. Filterable Skills Matrix (Mapped to real projects) ──────────────────
  skills: [
    { name: "React 19", category: "frontend", projects: ["Nous Matrix", "PotionsCraft"] },
    { name: "JavaScript (ES6+)", category: "frontend", projects: ["ValveLogic", "Nous Matrix", "Crimson Echo", "PotionsCraft", "ComicFlow", "FilmSpace"] },
    { name: "HTML5 & Semantic A11y", category: "frontend", projects: ["ValveLogic", "Nous Matrix", "Crimson Echo", "PotionsCraft", "ComicFlow", "FilmSpace"] },
    { name: "CSS3 & Responsive Systems", category: "frontend", projects: ["ValveLogic", "Nous Matrix", "Crimson Echo", "PotionsCraft", "ComicFlow", "FilmSpace"] },
    { name: "Multi-Language i18n", category: "frontend", projects: ["ValveLogic", "Nous Matrix", "Crimson Echo", "PotionsCraft", "FilmSpace"] },
    { name: "PWA & Service Workers", category: "frontend", projects: ["ValveLogic", "PotionsCraft", "ComicFlow", "FilmSpace"] },

    { name: "Three.js (WebGL 3D)", category: "graphics", projects: ["ValveLogic"] },
    { name: "HTML5 Canvas 2D", category: "graphics", projects: ["Crimson Echo"] },
    { name: "2D Raycasting & Physics", category: "graphics", projects: ["Crimson Echo"] },
    { name: "Web Audio API Synthesis", category: "graphics", projects: ["ValveLogic", "Crimson Echo", "PotionsCraft"] },
    { name: "Motion & Scroll Choreography", category: "graphics", projects: ["ValveLogic", "Nous Matrix", "PotionsCraft", "ComicFlow"] },
    { name: "html2canvas Export", category: "graphics", projects: ["Nous Matrix"] },

    { name: "Node.js & HTTP Servers", category: "backend", projects: ["Crimson Echo", "ComicFlow", "Nous Matrix"] },
    { name: "Vercel Serverless Functions", category: "backend", projects: ["Nous Matrix", "Crimson Echo"] },
    { name: "Upstash Redis", category: "backend", projects: ["Nous Matrix"] },
    { name: "Supabase Auth & Sync", category: "backend", projects: ["FilmSpace"] },
    { name: "REST & Cinemeta / Enka APIs", category: "backend", projects: ["Nous Matrix", "FilmSpace"] },

    { name: "Vite 6 / 7", category: "tooling", projects: ["ValveLogic", "Nous Matrix", "PotionsCraft"] },
    { name: "Vitest & Node Test Runner", category: "tooling", projects: ["PotionsCraft", "Nous Matrix"] },
    { name: "Sharp Image Pipelines", category: "tooling", projects: ["ComicFlow"] },
    { name: "Capacitor (Mobile Packaging)", category: "tooling", projects: ["FilmSpace"] },
    { name: "Git, GitHub & Vercel", category: "tooling", projects: ["ValveLogic", "Nous Matrix", "Crimson Echo", "PotionsCraft", "ComicFlow", "FilmSpace"] },
  ],

  languages: [
    { id: "uk", levelKey: "native" },
    { id: "ru", levelKey: "fluent" },
    { id: "en", levelKey: "technical" },
  ],

  // ── 3. Academic Honors & Olympiads (Khmelnytskyi Region) ───────────────────
  schoolHonors: [
    { grade: 5, status: "completed" },
    { grade: 6, status: "completed" },
    { grade: 7, status: "completed" },
    { grade: 8, status: "in_progress" },
  ],

  stage1Olympiads: [
    { id: "math",      place: 1 },
    { id: "physics",   place: 1 },
    { id: "ukrainian", place: 1 },
    { id: "geography", place: 1 },
    { id: "biology",   place: 2 },
    { id: "chemistry", place: 4 },
  ],

  // 👇 Fill in Stage II places when results arrive (e.g., place: 1, 2, or 3)
  stage2Olympiads: [
    { id: "ukrainian", place: 3, score: "49 / 100" },
    { id: "physics",   place: null },
    { id: "math",      place: null },
  ],

  // ── 4. Contacts & Socials ──────────────────────────────────────────────────
  // 👇 Add Telegram or Email anytime — they appear automatically in #contact
  contacts: {
    github: {
      label: "GitHub",
      value: "github.com/Sh1b3r",
      url: "https://github.com/Sh1b3r",
    },
    telegram: null, // Example: { label: "Telegram", value: "@handle", url: "https://t.me/handle" }
    email: null,    // Example: { label: "Email", value: "ivan@example.com", url: "mailto:ivan@example.com" }
  },
};
