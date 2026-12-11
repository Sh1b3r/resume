import { RESUME_DATA } from "./data.js";
import { detectLanguage, TRANSLATIONS } from "./i18n.js";

const lang = detectLanguage();
const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

/* ── Helper: Resolve nested translation key ───────────────────────────────── */
function getNested(obj, path) {
  return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : ""), obj);
}

/* ── 1. Clock & Global Solar Day/Night Theme on <body>
      Switches automatically at real local sunrise/sunset for any timezone on Earth.
      Only updates <body> class on initial load or when crossing sunrise/sunset,
      so changing class="theme-light" <-> "theme-dark" in DevTools (F12) sticks! */
let lastAutoIsDay = null;

function syncClockAndTheme(forceTheme = false) {
  const now = new Date();
  const hour = now.getHours();
  const isDay =
    window.SolarTheme && typeof window.SolarTheme.isCurrentlyDaylight === "function"
      ? window.SolarTheme.isCurrentlyDaylight(now)
      : hour >= 6 && hour < 18;

  if (forceTheme || (lastAutoIsDay !== null && lastAutoIsDay !== isDay)) {
    document.body.classList.remove("theme-light", "theme-dark");
    document.body.classList.add(isDay ? "theme-light" : "theme-dark");
    const metaTheme = document.getElementById("metaThemeColor");
    if (metaTheme) metaTheme.setAttribute("content", isDay ? "#FAF3EA" : "#0E131A");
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

function renderSkills() {
  const grid = document.getElementById("skillsGrid");
  if (!grid) return;
  grid.innerHTML = "";

  const groups = [
    {
      meta: t.skills.groups.frontend,
      items: RESUME_DATA.skills.frontend.map((name) => ({ label: name })),
    },
    {
      meta: t.skills.groups.tools,
      items: RESUME_DATA.skills.tools.map((name) => ({ label: name })),
    },
    {
      meta: t.skills.groups.languages,
      items: RESUME_DATA.skills.languages.map((item) => ({
        label: t.skills.languageNames[item.id] || item.id,
        level: t.skills.languageLevels[item.levelKey] || "",
      })),
    },
  ];

  groups.forEach((group, idx) => {
    const card = document.createElement("article");
    card.className = "skill-card reveal-card";
    card.setAttribute("data-reveal", "");
    card.style.setProperty("--stagger", `${idx * 100}ms`);

    const top = document.createElement("div");
    top.className = "direction-top";

    const num = document.createElement("span");
    num.className = "direction-index";
    num.textContent = group.meta.index;

    const title = document.createElement("span");
    title.className = "direction-eyebrow";
    title.textContent = group.meta.title;

    top.append(num, title);

    const ul = document.createElement("ul");
    ul.className = "skill-list";

    group.items.forEach((it) => {
      const li = document.createElement("li");
      li.className = "skill-item";

      const nameSpan = document.createElement("span");
      nameSpan.textContent = it.label;
      li.appendChild(nameSpan);

      if (it.level) {
        const lvl = document.createElement("span");
        lvl.className = "skill-lang-level";
        lvl.textContent = it.level;
        li.appendChild(lvl);
      }

      ul.appendChild(li);
    });

    card.append(top, ul);
    grid.appendChild(card);
  });
}

function buildProjectCard(proj, idx, mod) {
  const copy = t.projects.items[proj.id] || { role: "Web Project", description: "" };

  const card = document.createElement("article");
  card.className = `project-card reveal-card${proj.featured ? " is-featured" : ""}`;
  card.setAttribute("data-reveal", "");
  card.style.setProperty("--stagger", `${(idx % mod) * 100}ms`);

  const body = document.createElement("div");

  if (proj.preview) {
    const previewLink = document.createElement("a");
    previewLink.className = "project-preview";
    previewLink.href = proj.url;
    previewLink.target = "_blank";
    previewLink.rel = "noopener noreferrer";
    previewLink.setAttribute("aria-label", `${proj.name} — ${t.projects.visit}`);

    const img = document.createElement("img");
    img.src = proj.preview;
    img.alt = `${proj.name} preview`;
    img.loading = "lazy";
    img.width = 960;
    img.height = 600;
    previewLink.appendChild(img);
    body.appendChild(previewLink);
  }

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

  const links = document.createElement("div");
  links.className = "project-links";

  if (proj.repo) {
    const repoLink = document.createElement("a");
    repoLink.className = "project-link project-link--muted draw-line";
    repoLink.href = proj.repo;
    repoLink.target = "_blank";
    repoLink.rel = "noopener noreferrer";
    repoLink.textContent = t.projects.code;
    links.appendChild(repoLink);
  }

  const liveLink = document.createElement("a");
  liveLink.className = "project-link draw-line";
  liveLink.href = proj.url;
  liveLink.target = "_blank";
  liveLink.rel = "noopener noreferrer";
  liveLink.innerHTML = `<span>${t.projects.visit}</span><span aria-hidden="true">↗</span>`;
  links.appendChild(liveLink);

  foot.append(tags, links);
  card.append(body, foot);
  return card;
}

function renderProjects() {
  const featuredGrid = document.getElementById("projectsFeaturedGrid");
  const grid = document.getElementById("projectsGrid");
  if (!featuredGrid || !grid) return;
  featuredGrid.innerHTML = "";
  grid.innerHTML = "";

  const featured = RESUME_DATA.vercelProjects.filter((p) => p.featured);
  const rest = RESUME_DATA.vercelProjects.filter((p) => !p.featured);

  featured.forEach((proj, idx) => {
    featuredGrid.appendChild(buildProjectCard(proj, idx, 3));
  });

  rest.forEach((proj, idx) => {
    grid.appendChild(buildProjectCard(proj, idx, 2));
  });
}

function renderTimeline() {
  const grid = document.getElementById("timelineGrid");
  if (!grid) return;
  grid.innerHTML = "";

  t.timeline.steps.forEach((item, idx) => {
    const li = document.createElement("li");
    li.className = "timeline-card reveal-card";
    li.setAttribute("data-reveal", "");
    li.style.setProperty("--stagger", `${idx * 95}ms`);

    const meta = document.createElement("div");
    meta.className = "timeline-meta";

    const step = document.createElement("span");
    step.className = "timeline-step";
    step.textContent = item.step;

    const tag = document.createElement("span");
    tag.className = "timeline-tag";
    tag.textContent = item.tag;

    meta.append(step, tag);

    const h3 = document.createElement("h3");
    h3.className = "timeline-title";
    h3.textContent = item.title;

    const p = document.createElement("p");
    p.className = "timeline-text";
    p.textContent = item.text;

    li.append(meta, h3, p);
    grid.appendChild(li);
  });
}

function renderContacts() {
  const list = document.getElementById("contactList");
  if (!list) return;
  list.innerHTML = "";

  const rows = [];
  const { github, telegram, email } = RESUME_DATA.contacts || {};

  if (github) rows.push(github);
  if (telegram) rows.push(telegram);
  if (email) rows.push(email);

  rows.push({
    label: t.contact.locationLabel,
    value: t.contact.locationValue,
    url: null,
  });

  rows.forEach((item) => {
    const wrap = document.createElement("div");
    wrap.className = "contact-row";

    const dt = document.createElement("dt");
    dt.textContent = item.label;

    const dd = document.createElement("dd");
    if (item.url) {
      const a = document.createElement("a");
      a.className = "draw-line";
      a.href = item.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.innerHTML = `<span>${item.value}</span><span aria-hidden="true">↗</span>`;
      dd.appendChild(a);
    } else {
      dd.textContent = item.value;
    }

    wrap.append(dt, dd);
    list.appendChild(wrap);
  });
}

function initPrintButtons() {
  const headerBtn = document.getElementById("headerPdfBtn");
  if (headerBtn) headerBtn.setAttribute("aria-label", t.nav.pdfAria);

  document.querySelectorAll("[data-print-trigger]").forEach((btn) => {
    btn.addEventListener("click", () => window.print());
  });
}

function initCopyLinkButton() {
  const btn = document.getElementById("copyLinkBtn");
  const label = document.getElementById("copyLinkLabel");
  if (!btn || !label) return;

  let timer = null;

  btn.addEventListener("click", async () => {
    const url = window.location.href;
    let ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
        ok = true;
      }
    } catch (_) {
      ok = false;
    }

    if (!ok) {
      const input = document.createElement("input");
      input.value = url;
      document.body.appendChild(input);
      input.select();
      try {
        document.execCommand("copy");
      } catch (_) {}
      document.body.removeChild(input);
    }

    btn.classList.add("is-copied");
    label.textContent = t.contact.copiedCta;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      btn.classList.remove("is-copied");
      label.textContent = t.contact.copyCta;
    }, 2200);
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
  const progressBar = document.getElementById("readProgressBar");
  const portraitImg = document.querySelector(".portrait-img");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const navLinks = Array.from(document.querySelectorAll(".desktop-nav .nav-link"));
  const sections = navLinks
    .map((link) => document.getElementById(link.dataset.section))
    .filter(Boolean);

  let rafPending = false;

  function updateScrollUI() {
    rafPending = false;
    const y = window.scrollY;
    if (header) header.classList.toggle("scrolled", y > 36);
    if (scrollCue) scrollCue.classList.toggle("hidden", y > 60);

    // 2px reading progress bar
    if (progressBar) {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, y / maxScroll));
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    // Subtle portrait micro-parallax while hero is in view
    if (portraitImg && !reducedMotion && y < window.innerHeight * 1.2) {
      const shift = Math.min(18, Math.max(-18, y * 0.045));
      portraitImg.style.setProperty("--parallax-y", `${shift.toFixed(1)}px`);
    }

    const marker = y + window.innerHeight * 0.35;
    let activeId = "";
    for (const sec of sections) {
      if (sec.offsetTop <= marker) activeId = sec.id;
    }

    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.section === activeId);
    });
  }

  function onScroll() {
    if (!rafPending) {
      rafPending = true;
      window.requestAnimationFrame(updateScrollUI);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  updateScrollUI();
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
renderSkills();
renderProjects();
renderTimeline();
renderRoadmap();
renderAchievements();
renderContacts();
initPrintButtons();
initCopyLinkButton();
initScrollReveal();
initScrollBehaviors();
initMobileDrawer();

// Update clock every 15s; only auto-switch body theme class when crossing local sunrise or sunset
window.setInterval(() => syncClockAndTheme(false), 15_000);
