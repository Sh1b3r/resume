import { RESUME_DATA } from "./data.js";
import { detectLanguage, TRANSLATIONS } from "./i18n.js";

const lang = detectLanguage();
const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

/* ── Helper: Resolve nested translation key ───────────────────────────────── */
function getNested(obj, path) {
  return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : ""), obj);
}

/* ── 1. Clock & Automatic Time-Based Body Class (06:00–17:59 light, else dark)
      Only updates <body> class on initial load or when crossing 06:00 / 18:00,
      so changing class="theme-light" <-> "theme-dark" in DevTools (F12) sticks! */
let lastAutoIsDay = null;

function syncClockAndTheme(forceTheme = false) {
  const now = new Date();
  const hour = now.getHours();
  const isDay = hour >= 6 && hour < 18;

  if (forceTheme || (lastAutoIsDay !== null && lastAutoIsDay !== isDay)) {
    document.body.classList.remove("theme-light", "theme-dark");
    document.body.classList.add(isDay ? "theme-light" : "theme-dark");
  }
  lastAutoIsDay = isDay;

  const timeLabel = document.getElementById("timeLabel");
  if (timeLabel) {
    const hh = String(hour).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    timeLabel.textContent = `${hh}:${mm}`;
  }
}

/* ── 2. Apply Automatic Language (No Manual Language Switcher) ────────────── */
function applyStaticTranslations() {
  document.documentElement.lang = lang;
  document.title = t.meta.title;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", t.meta.description);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const val = getNested(t, el.getAttribute("data-i18n"));
    if (typeof val === "string") el.textContent = val;
  });

  document.querySelectorAll("[data-i18n-multiline]").forEach((el) => {
    const val = getNested(t, el.getAttribute("data-i18n-multiline"));
    if (typeof val === "string") el.textContent = val;
  });
}

/* ── 3. Render Dynamic Sections ───────────────────────────────────────────── */
function renderHeroStats() {
  const container = document.getElementById("heroStats");
  if (!container) return;
  container.innerHTML = "";

  t.hero.stats.forEach((stat) => {
    const wrap = document.createElement("div");
    wrap.className = "stat-item";

    const dt = document.createElement("dt");
    dt.textContent = stat.value;

    const dd = document.createElement("dd");
    dd.textContent = stat.label;

    wrap.append(dt, dd);
    container.appendChild(wrap);
  });
}

function renderDirections() {
  const grid = document.getElementById("directionsGrid");
  if (!grid) return;
  grid.innerHTML = "";

  t.directions.cards.forEach((card, idx) => {
    const article = document.createElement("article");
    article.className = "direction-card reveal-card";
    article.setAttribute("data-reveal", "");
    article.style.setProperty("--stagger", `${idx * 110}ms`);

    const top = document.createElement("div");
    top.className = "direction-top";

    const num = document.createElement("span");
    num.className = "direction-index";
    num.textContent = card.index;

    const eyebrow = document.createElement("span");
    eyebrow.className = "direction-eyebrow";
    eyebrow.textContent = card.eyebrow;

    top.append(num, eyebrow);

    const h3 = document.createElement("h3");
    h3.className = "direction-title";
    h3.textContent = card.title;

    const p = document.createElement("p");
    p.className = "direction-text";
    p.textContent = card.text;

    article.append(top, h3, p);
    grid.appendChild(article);
  });
}

function renderAboutFacts() {
  const dl = document.getElementById("aboutFacts");
  if (!dl) return;
  dl.innerHTML = "";

  t.about.facts.forEach((fact) => {
    const row = document.createElement("div");
    row.className = "about-fact-row";

    const dt = document.createElement("dt");
    dt.textContent = fact.label;

    const dd = document.createElement("dd");
    dd.textContent = fact.value;

    row.append(dt, dd);
    dl.appendChild(row);
  });
}

function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;
  grid.innerHTML = "";

  RESUME_DATA.vercelProjects.forEach((proj, idx) => {
    const copy = t.projects.items[proj.id] || { role: "Web Project", description: "" };

    const card = document.createElement("article");
    card.className = `project-card reveal-card${proj.featured ? " is-featured" : ""}`;
    card.setAttribute("data-reveal", "");
    card.style.setProperty("--stagger", `${(idx % 2) * 110}ms`);

    const body = document.createElement("div");

    const head = document.createElement("div");
    head.className = "project-head";

    const role = document.createElement("span");
    role.className = "project-role";
    role.textContent = copy.role;

    const year = document.createElement("span");
    year.className = "project-year";
    year.textContent = proj.year;

    head.append(role, year);

    const h3 = document.createElement("h3");
    h3.className = "project-name";
    h3.textContent = proj.name;

    const desc = document.createElement("p");
    desc.className = "project-desc";
    desc.textContent = copy.description;

    body.append(head, h3, desc);

    const foot = document.createElement("div");
    foot.className = "project-foot";

    const tags = document.createElement("div");
    tags.className = "project-tags";
    proj.stack.forEach((tech) => {
      const span = document.createElement("span");
      span.className = "project-tag";
      span.textContent = tech;
      tags.appendChild(span);
    });

    const link = document.createElement("a");
    link.className = "project-link draw-line";
    link.href = proj.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.innerHTML = `<span>${t.projects.visit}</span><span aria-hidden="true">↗</span>`;

    foot.append(tags, link);
    card.append(body, foot);
    grid.appendChild(card);
  });
}

function renderRoadmap() {
  const grid = document.getElementById("roadmapGrid");
  if (!grid) return;
  grid.innerHTML = "";

  t.roadmap.cards.forEach((card, idx) => {
    const article = document.createElement("article");
    article.className = "roadmap-card reveal-card";
    article.setAttribute("data-reveal", "");
    article.style.setProperty("--stagger", `${idx * 110}ms`);

    const top = document.createElement("div");
    top.className = "direction-top";

    const num = document.createElement("span");
    num.className = "direction-index";
    num.textContent = card.index;

    const eyebrow = document.createElement("span");
    eyebrow.className = "direction-eyebrow";
    eyebrow.textContent = card.eyebrow;

    top.append(num, eyebrow);

    const h3 = document.createElement("h3");
    h3.className = "direction-title";
    h3.textContent = card.title;

    const p = document.createElement("p");
    p.className = "direction-text";
    p.textContent = card.text;

    const ul = document.createElement("ul");
    ul.className = "roadmap-points";
    card.points.forEach((pt) => {
      const li = document.createElement("li");
      li.textContent = pt;
      ul.appendChild(li);
    });

    article.append(top, h3, p, ul);

    if (card.linkUrl && card.linkLabel) {
      const a = document.createElement("a");
      a.className = "roadmap-link draw-line";
      a.href = card.linkUrl;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.innerHTML = `<span>${card.linkLabel}</span><span aria-hidden="true">↗</span>`;
      article.appendChild(a);
    }

    grid.appendChild(article);
  });
}

function placeVariant(place) {
  if (place === null || place === undefined) return "place-pill--pending";
  if (place === 1) return "place-pill--gold";
  if (place === 2) return "place-pill--silver";
  return "place-pill--other";
}

function createAchievementCard({ iconSvg, title, caption, rows, delayMs }) {
  const card = document.createElement("article");
  card.className = "achievement-card reveal-card";
  card.setAttribute("data-reveal", "");
  card.style.setProperty("--stagger", `${delayMs}ms`);

  const head = document.createElement("div");
  head.className = "achievement-head";

  const badge = document.createElement("div");
  badge.className = "achievement-badge";
  badge.setAttribute("aria-hidden", "true");
  badge.innerHTML = iconSvg;

  const h3 = document.createElement("h3");
  h3.className = "achievement-title";
  h3.textContent = title;

  const cap = document.createElement("p");
  cap.className = "achievement-caption";
  cap.textContent = caption;

  head.append(badge, h3, cap);

  const list = document.createElement("ul");
  list.className = "achievement-list";

  rows.forEach((r) => {
    const li = document.createElement("li");
    li.className = "achievement-row";

    const pill = document.createElement("span");
    pill.className = `place-pill ${r.pillClass}`;
    pill.textContent = r.pillText;

    const info = document.createElement("div");
    const itemTitle = document.createElement("div");
    itemTitle.className = "achievement-item-title";
    itemTitle.textContent = r.title;
    info.appendChild(itemTitle);

    if (r.sub) {
      const itemSub = document.createElement("div");
      itemSub.className = "achievement-item-sub";
      itemSub.textContent = r.sub;
      info.appendChild(itemSub);
    }

    li.append(pill, info);
    list.appendChild(li);
  });

  card.append(head, list);
  return card;
}

function renderAchievements() {
  const grid = document.getElementById("achievementsGrid");
  if (!grid) return;
  grid.innerHTML = "";

  const honorsIcon = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 15l-3.5 2 .7-3.9L6.3 10.3l3.9-.6L12 6l1.8 3.7 3.9.6-2.9 2.8.7 3.9z"/>
      <circle cx="12" cy="12" r="9.5"/>
    </svg>`;

  const honorsRows = RESUME_DATA.schoolHonors.map((item) => {
    const isCompleted = item.status === "completed";
    const gradeLabel =
      lang === "en"
        ? `${t.achievements.cards.honors.gradeSuffix} ${item.grade}`
        : `${item.grade} ${t.achievements.cards.honors.gradeSuffix}`;

    return {
      pillText: gradeLabel,
      pillClass: isCompleted ? "place-pill--gold" : "place-pill--pending",
      title: isCompleted
        ? t.achievements.cards.honors.completedText
        : t.achievements.cards.honors.inProgressText,
      sub: "",
    };
  });

  const stage1Icon = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">
      <path d="M8 21h8"/>
      <path d="M12 17v4"/>
      <path d="M7 4h10v5a5 5 0 0 1-10 0V4z"/>
      <path d="M7 6H4v2a3 3 0 0 0 3 3"/>
      <path d="M17 6h3v2a3 3 0 0 1-3 3"/>
    </svg>`;

  const stage1Rows = RESUME_DATA.stage1Olympiads.map((item) => ({
    pillText: t.achievements.placeFormat(item.place),
    pillClass: placeVariant(item.place),
    title: t.achievements.subjects[item.id] || item.id,
    sub: "",
  }));

  const stage2Icon = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 3l2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 16.4 6.7 19.1l1-5.8-4.2-4.1 5.9-.9z"/>
    </svg>`;

  const stage2Rows = RESUME_DATA.stage2Olympiads.map((item) => {
    const hasResult = item.place !== null && item.place !== undefined;
    return {
      pillText: hasResult
        ? t.achievements.placeFormat(item.place)
        : t.achievements.cards.stage2.pendingLabel,
      pillClass: placeVariant(item.place),
      title: t.achievements.subjects[item.id] || item.id,
      sub: hasResult ? (item.note || "") : t.achievements.cards.stage2.pendingNote,
    };
  });

  grid.append(
    createAchievementCard({
      iconSvg: honorsIcon,
      title: t.achievements.cards.honors.title,
      caption: t.achievements.cards.honors.caption,
      rows: honorsRows,
      delayMs: 0,
    }),
    createAchievementCard({
      iconSvg: stage1Icon,
      title: t.achievements.cards.stage1.title,
      caption: t.achievements.cards.stage1.caption,
      rows: stage1Rows,
      delayMs: 110,
    }),
    createAchievementCard({
      iconSvg: stage2Icon,
      title: t.achievements.cards.stage2.title,
      caption: t.achievements.cards.stage2.caption,
      rows: stage2Rows,
      delayMs: 220,
    })
  );
}

/* ── 4. Sugario-Inspired Scroll Reveal Observer ───────────────────────────── */
function initScrollReveal() {
  const targets = Array.from(document.querySelectorAll("[data-reveal]"));
  if (!targets.length) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -36px 0px",
    }
  );

  targets.forEach((el) => observer.observe(el));

  requestAnimationFrame(() => {
    document.querySelectorAll(".hero-chapter [data-reveal]").forEach((el) => {
      el.classList.add("is-visible");
    });
  });
}

/* ── 5. Sticky Header Shrink, Scroll Cue & Active Section Scroll-Spy ──────── */
function initScrollBehaviors() {
  const header = document.getElementById("siteHeader");
  const scrollCue = document.getElementById("scrollCue");
  const navLinks = Array.from(document.querySelectorAll(".desktop-nav .nav-link"));
  const sections = navLinks
    .map((link) => document.getElementById(link.dataset.section))
    .filter(Boolean);

  function onScroll() {
    const y = window.scrollY;
    if (header) header.classList.toggle("scrolled", y > 36);
    if (scrollCue) scrollCue.classList.toggle("hidden", y > 60);

    const marker = y + window.innerHeight * 0.35;
    let activeId = "";
    for (const sec of sections) {
      if (sec.offsetTop <= marker) activeId = sec.id;
    }

    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.section === activeId);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ── 6. Mobile Drawer Navigation ──────────────────────────────────────────── */
function initMobileDrawer() {
  const toggle = document.getElementById("menuToggle");
  const closeBtn = document.getElementById("drawerClose");
  const drawer = document.getElementById("mobileDrawer");
  const backdrop = document.getElementById("drawerBackdrop");
  if (!toggle || !closeBtn || !drawer || !backdrop) return;

  function setOpen(open) {
    drawer.classList.toggle("open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    toggle.setAttribute("aria-expanded", String(open));
    backdrop.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
    if (open) closeBtn.focus();
    else toggle.focus();
  }

  toggle.addEventListener("click", () => setOpen(true));
  closeBtn.addEventListener("click", () => setOpen(false));
  backdrop.addEventListener("click", () => setOpen(false));

  drawer.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("open")) {
      setOpen(false);
    }
  });
}

/* ── Boot ─────────────────────────────────────────────────────────────────── */
applyStaticTranslations();
syncClockAndTheme(true);
renderHeroStats();
renderDirections();
renderAboutFacts();
renderProjects();
renderRoadmap();
renderAchievements();
initScrollReveal();
initScrollBehaviors();
initMobileDrawer();

// Update clock every 15s; only auto-switch body theme class when crossing 06:00 or 18:00
window.setInterval(() => syncClockAndTheme(false), 15_000);
