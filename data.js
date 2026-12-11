/**
 * ============================================================================
 *  ДАННЫЕ РЕЗЮМЕ — Морозов Иван Дмитриевич
 * ============================================================================
 *  Чтобы добавить результаты II этапа олимпиад, просто найди секцию
 *  `STAGE_2_OLYMPIADS` ниже и поменяй `place: null` на нужное число (1, 2, 3...)
 *  и при желании добавь `note` или `year`. Сайт автоматически переведёт
 *  место на нужный язык (RU / UK / EN) и подсветит медаль!
 * ============================================================================
 */

export const RESUME_DATA = {
  // ── 1. Похвальные листы (5–7 классы, 8-й класс в процессе) ─────────────────
  schoolHonors: [
    {
      grade: 5,
      status: "completed",
    },
    {
      grade: 6,
      status: "completed",
    },
    {
      grade: 7,
      status: "completed",
    },
    {
      grade: 8,
      status: "in_progress",
    },
  ],

  // ── 2. Олимпиады — I этап (Хмельницкая область, 6 предметов) ───────────────
  stage1Olympiads: [
    { id: "math",       place: 1 },
    { id: "physics",    place: 1 },
    { id: "ukrainian",  place: 1 },
    { id: "geography",  place: 1 },
    { id: "biology",    place: 2 },
    { id: "chemistry",  place: 4 },
  ],

  // ── 3. Олимпиады — II этап (Хмельницкая область) ───────────────────────────
  // 👇 ДОПИШИ СЮДА МЕСТА, КОГДА БУДУТ РЕЗУЛЬТАТЫ II ЭТАПА!
  //    Пример: { id: "physics", place: 1 }  или  { id: "math", place: 2 }
  //    Пока стоит `place: null`, отображается статус «Ожидается результат».
  stage2Olympiads: [
    {
      id: "physics",
      place: null, // <-- Впиши место по физике (например: 1, 2 или 3)
    },
    {
      id: "math",
      place: null, // <-- Впиши место по математике (например: 1, 2 или 3)
    },
    {
      id: "ukrainian",
      place: null, // <-- Впиши место по укр. языку и литературе (например: 1, 2 или 3)
    },
  ],

  // ── 4. Веб-проекты на Vercel ───────────────────────────────────────────────
  vercelProjects: [
    {
      id: "nousmatrix",
      name: "NousMatrix",
      url: "https://nous-matrix.vercel.app",
      year: "2026",
      stack: ["React 19", "Upstash Redis", "i18n", "Vercel"],
      featured: true,
    },
    {
      id: "potionscraft",
      name: "PotionsCraft",
      url: "https://potions-craft.vercel.app",
      year: "2026",
      stack: ["React 19", "Three.js", "R3F", "3D UI"],
      featured: true,
    },
    {
      id: "comicflow",
      name: "ComicFlow",
      url: "https://c0m1cfl0w.vercel.app",
      year: "2026",
      stack: ["PWA", "Service Worker", "Sharp", "JS"],
      featured: true,
    },
    {
      id: "popshop",
      name: "POP! Shop",
      url: "https://pop-shop-legacy.vercel.app",
      year: "2026",
      stack: ["React 19", "Three.js", "Tailwind", "Zod"],
      featured: false,
    },
    {
      id: "sugario",
      name: "Sugario",
      url: "https://sugario.vercel.app",
      year: "2026",
      stack: ["Motion", "Scroll Reveal", "UI/UX", "Vercel"],
      featured: false,
    },
    {
      id: "justbetterimages",
      name: "Just Better Images",
      url: "https://just-better-images.vercel.app",
      year: "2026",
      stack: ["Canvas", "Web Tool", "HTML/CSS/JS"],
      featured: false,
    },
    {
      id: "filmspace",
      name: "FilmSpace",
      url: "https://filmspace-seven.vercel.app",
      year: "2026",
      stack: ["Web App", "Media UI", "Vercel"],
      featured: false,
    },
  ],
};
