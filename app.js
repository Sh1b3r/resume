import { PORTFOLIO_DATA } from "./data.js";
import { detectLanguage, TRANSLATIONS } from "./i18n.js";

const lang = detectLanguage();
const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

let activeProjectFilter = "all";
let activeSkillFilter = "all";
let lastModalTrigger = null;

function getNested(obj, path) {
  return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : ""), obj);
}

/* ── 1. Live Local Clock ──────────────────────────────────────────────────── */
function updateClock() {
  const el = document.getElementById("timeLabel");
  if (!el) return;
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  el.textContent = `${hh}:${mm}`;
}

/* ── 2. Auto-i18n Static Copy ─────────────────────────────────────────────── */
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

/* ── 3. Hero Stats ────────────────────────────────────────────────────────── */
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

/* ── 4. Interactive Project Showcase + Category Filters + Modal ───────────── */
function renderProjectFilters() {
  const bar = document.getElementById("projectFilters");
  if (!bar) return;
  bar.innerHTML = "";

  const categories = ["all", "fullstack", "graphics", "frontend", "pwa"];
  categories.forEach((cat) => {
    const count =
      cat === "all"
        ? PORTFOLIO_DATA.projects.length
        : PORTFOLIO_DATA.projects.filter((p) => p.category === cat).length;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-pill";
    btn.setAttribute("aria-pressed", String(activeProjectFilter === cat));
    btn.innerHTML = `<span>${t.projects.filters[cat]}</span><span class="filter-count">${count}</span>`;

    btn.addEventListener("click", () => {
      activeProjectFilter = cat;
      renderProjectFilters();
      renderProjects(true);
    });

    bar.appendChild(btn);
  });
}

function attachCardPointerSheen(card) {
  card.addEventListener("pointermove", (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    card.style.setProperty("--my", `${e.clientY - rect.top}px`);
  });
}

function openProjectModal(proj, triggerEl) {
  const dialog = document.getElementById("projectModal");
  if (!dialog) return;
  lastModalTrigger = triggerEl || null;

  const copy = t.projects.items[proj.id];
  document.getElementById("modalRole").textContent = copy.role;
  document.getElementById("modalTitle").textContent = proj.name;
  document.getElementById("modalYear").textContent = proj.year;
  document.getElementById("modalSummary").textContent = copy.summary;

  const img = document.getElementById("modalImage");
  img.src = proj.preview;
  img.alt = `${proj.name} preview`;

  const hlList = document.getElementById("modalHighlights");
  hlList.innerHTML = "";
  copy.highlights.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    hlList.appendChild(li);
  });

  const tagsWrap = document.getElementById("modalTags");
  tagsWrap.innerHTML = "";
  proj.stack.forEach((tech) => {
    const span = document.createElement("span");
    span.className = "metric-chip";
    span.textContent = tech;
    tagsWrap.appendChild(span);
  });

  const actions = document.getElementById("modalActions");
  actions.innerHTML = "";

  if (proj.liveUrl) {
    const live = document.createElement("a");
    live.className = "cta-primary";
    live.href = proj.liveUrl;
    live.target = "_blank";
    live.rel = "noopener noreferrer";
    live.innerHTML = `<span>${t.projects.liveDemo}</span><span aria-hidden="true">↗</span>`;
    actions.appendChild(live);
  } else {
    const note = document.createElement("span");
    note.className = "modal-local-note";
    note.textContent = t.projects.modal.localNote;
    actions.appendChild(note);
  }

  if (proj.repoUrl) {
    const repo = document.createElement("a");
    repo.className = "cta-ghost";
    repo.href = proj.repoUrl;
    repo.target = "_blank";
    repo.rel = "noopener noreferrer";
    repo.innerHTML = `<span>${t.projects.sourceCode}</span><span aria-hidden="true">↗</span>`;
    actions.appendChild(repo);
  }

  dialog.showModal();
  document.getElementById("modalClose")?.focus();
}

function initProjectModal() {
  const dialog = document.getElementById("projectModal");
  const closeBtn = document.getElementById("modalClose");
  if (!dialog || !closeBtn) return;

  function closeModal() {
    dialog.close();
    if (lastModalTrigger) lastModalTrigger.focus();
  }

  closeBtn.addEventListener("click", closeModal);
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) closeModal();
  });
  dialog.addEventListener("cancel", () => {
    if (lastModalTrigger) setTimeout(() => lastModalTrigger.focus(), 0);
  });
}

function renderProjects(instantVisible = false) {
  const grid = document.getElementById("projectsShowcase");
  if (!grid) return;
  grid.innerHTML = "";

  const list =
    activeProjectFilter === "all"
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((p) => p.category === activeProjectFilter);

  grid.setAttribute("data-count", String(list.length));

  list.forEach((proj, idx) => {
    const copy = t.projects.items[proj.id];

    const card = document.createElement("article");
    card.className = `project-card reveal-card${instantVisible ? " is-visible" : ""}`;
    if (!instantVisible) {
      card.setAttribute("data-reveal", "");
      card.style.setProperty("--stagger", `${(idx % 3) * 90}ms`);
    }
    attachCardPointerSheen(card);

    // Interactive preview button opens technical deep-dive modal
    const previewBtn = document.createElement("button");
    previewBtn.type = "button";
    previewBtn.className = "project-preview-btn";
    previewBtn.setAttribute("aria-label", `${proj.name} — ${t.projects.inspect}`);
    previewBtn.addEventListener("click", () => openProjectModal(proj, previewBtn));

    const img = document.createElement("img");
    img.src = proj.preview;
    img.alt = `${proj.name} screenshot`;
    img.loading = "lazy";
    img.width = 960;
    img.height = 600;
    previewBtn.appendChild(img);

    if (!proj.liveUrl) {
      const badge = document.createElement("span");
      badge.className = "project-preview-badge";
      badge.textContent = t.projects.localBadge;
      previewBtn.appendChild(badge);
    }

    const body = document.createElement("div");
    body.className = "project-body";

    const meta = document.createElement("div");
    meta.className = "project-meta";

    const role = document.createElement("span");
    role.className = "project-role";
    role.textContent = copy.role;

    const year = document.createElement("span");
    year.className = "project-year";
    year.textContent = proj.year;

    meta.append(role, year);

    const h3 = document.createElement("h3");
    h3.className = "project-name";
    h3.textContent = proj.name;

    const summary = document.createElement("p");
    summary.className = "project-summary";
    summary.textContent = copy.summary;

    const metrics = document.createElement("div");
    metrics.className = "project-metrics";
    proj.metrics.forEach((m) => {
      const span = document.createElement("span");
      span.className = "metric-chip";
      span.textContent = m;
      metrics.appendChild(span);
    });

    const foot = document.createElement("div");
    foot.className = "project-foot";

    const inspectBtn = document.createElement("button");
    inspectBtn.type = "button";
    inspectBtn.className = "inspect-btn draw-line";
    inspectBtn.innerHTML = `<span>${t.projects.inspect}</span><span aria-hidden="true">→</span>`;
    inspectBtn.addEventListener("click", () => openProjectModal(proj, inspectBtn));

    const links = document.createElement("div");
    links.className = "project-links";

    if (proj.repoUrl) {
      const repo = document.createElement("a");
      repo.className = "project-link project-link--muted draw-line";
      repo.href = proj.repoUrl;
      repo.target = "_blank";
      repo.rel = "noopener noreferrer";
      repo.textContent = t.projects.sourceCode;
      links.appendChild(repo);
    }

    if (proj.liveUrl) {
      const live = document.createElement("a");
      live.className = "project-link draw-line";
      live.href = proj.liveUrl;
      live.target = "_blank";
      live.rel = "noopener noreferrer";
      live.innerHTML = `<span>${t.projects.liveDemo}</span><span aria-hidden="true">↗</span>`;
      links.appendChild(live);
    }

    foot.append(inspectBtn, links);
    body.append(meta, h3, summary, metrics, foot);
    card.append(previewBtn, body);
    grid.appendChild(card);
  });
}

/* ── 5. Filterable Skills Matrix & Languages ──────────────────────────────── */
function renderSkillFilters() {
  const bar = document.getElementById("skillFilters");
  if (!bar) return;
  bar.innerHTML = "";

  const categories = ["all", "frontend", "graphics", "backend", "tooling"];
  categories.forEach((cat) => {
    const count =
      cat === "all"
        ? PORTFOLIO_DATA.skills.length
        : PORTFOLIO_DATA.skills.filter((s) => s.category === cat).length;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-pill";
    btn.setAttribute("aria-pressed", String(activeSkillFilter === cat));
    btn.innerHTML = `<span>${t.skills.filters[cat]}</span><span class="filter-count">${count}</span>`;

    btn.addEventListener("click", () => {
      activeSkillFilter = cat;
      renderSkillFilters();
      renderSkills(true);
    });

    bar.appendChild(btn);
  });
}

function renderSkills(instantVisible = false) {
  const matrix = document.getElementById("skillsMatrix");
  if (!matrix) return;
  matrix.innerHTML = "";

  const list =
    activeSkillFilter === "all"
      ? PORTFOLIO_DATA.skills
      : PORTFOLIO_DATA.skills.filter((s) => s.category === activeSkillFilter);

  list.forEach((skill, idx) => {
    const tile = document.createElement("article");
    tile.className = `skill-tile reveal-card${instantVisible ? " is-visible" : ""}`;
    if (!instantVisible) {
      tile.setAttribute("data-reveal", "");
      tile.style.setProperty("--stagger", `${(idx % 3) * 55}ms`);
    }

    const top = document.createElement("div");
    top.className = "skill-tile-top";

    const name = document.createElement("span");
    name.className = "skill-name";
    name.textContent = skill.name;

    const tag = document.createElement("span");
    tag.className = "skill-cat-tag";
    tag.textContent = t.skills.filters[skill.category];

    top.append(name, tag);

    const used = document.createElement("p");
    used.className = "skill-used";
    used.textContent = `${t.skills.usedIn} ${skill.projects.join(" · ")}`;

    tile.append(top, used);
    matrix.appendChild(tile);
  });
}

function renderLanguages() {
  const ul = document.getElementById("languagesList");
  if (!ul) return;
  ul.innerHTML = "";

  PORTFOLIO_DATA.languages.forEach((item) => {
    const li = document.createElement("li");

    const name = document.createElement("strong");
    name.textContent = t.skills.languageNames[item.id] || item.id;

    const lvl = document.createElement("span");
    lvl.className = "lang-level";
    lvl.textContent = t.skills.languageLevels[item.levelKey] || "";

    li.append(name, lvl);
    ul.appendChild(li);
  });
}

/* ── 6. About Facts & Academic Achievements ───────────────────────────────── */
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

  const honorsIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15l-3.5 2 .7-3.9L6.3 10.3l3.9-.6L12 6l1.8 3.7 3.9.6-2.9 2.8.7 3.9z"/><circle cx="12" cy="12" r="9.5"/></svg>`;
  const stage1Icon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M7 6H4v2a3 3 0 0 0 3 3"/><path d="M17 6h3v2a3 3 0 0 1-3 3"/></svg>`;
  const stage2Icon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 16.4 6.7 19.1l1-5.8-4.2-4.1 5.9-.9z"/></svg>`;

  const honorsRows = PORTFOLIO_DATA.schoolHonors.map((item) => {
    const done = item.status === "completed";
    const gradeLabel =
      lang === "en"
        ? `${t.achievements.cards.honors.gradeSuffix} ${item.grade}`
        : `${item.grade} ${t.achievements.cards.honors.gradeSuffix}`;
    return {
      pillText: gradeLabel,
      pillClass: done ? "place-pill--gold" : "place-pill--pending",
      title: done ? t.achievements.cards.honors.completedText : t.achievements.cards.honors.inProgressText,
      sub: "",
    };
  });

  const stage1Rows = PORTFOLIO_DATA.stage1Olympiads.map((item) => ({
    pillText: t.achievements.placeFormat(item.place),
    pillClass: placeVariant(item.place),
    title: t.achievements.subjects[item.id] || item.id,
    sub: "",
  }));

  const stage2Rows = PORTFOLIO_DATA.stage2Olympiads.map((item) => {
    const hasResult = item.place !== null && item.place !== undefined;
    const scoreText = item.score && t.achievements.scoreFormat ? t.achievements.scoreFormat(item.score) : "";
    return {
      pillText: hasResult ? t.achievements.placeFormat(item.place) : t.achievements.cards.stage2.pendingLabel,
      pillClass: placeVariant(item.place),
      title: t.achievements.subjects[item.id] || item.id,
      sub: hasResult ? (scoreText || item.note || "") : t.achievements.cards.stage2.pendingNote,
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
      delayMs: 100,
    }),
    createAchievementCard({
      iconSvg: stage2Icon,
      title: t.achievements.cards.stage2.title,
      caption: t.achievements.cards.stage2.caption,
      rows: stage2Rows,
      delayMs: 200,
    })
  );
}

/* ── 7. Contacts, Print PDF & Copy Link ───────────────────────────────────── */
function renderContacts() {
  const list = document.getElementById("contactList");
  if (!list) return;
  list.innerHTML = "";

  const rows = [];
  const { github, telegram, email } = PORTFOLIO_DATA.contacts || {};
  if (github) rows.push(github);
  if (telegram) rows.push(telegram);
  if (email) rows.push(email);

  rows.push(
    { label: t.contact.vercelLabel, value: t.contact.vercelValue, url: "#projects", internal: true },
    { label: t.contact.locationLabel, value: t.contact.locationValue, url: null }
  );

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
      if (!item.internal) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      a.innerHTML = `<span>${item.value}</span><span aria-hidden="true">${item.internal ? "↓" : "↗"}</span>`;
      dd.appendChild(a);
    } else {
      dd.textContent = item.value;
    }

    wrap.append(dt, dd);
    list.appendChild(wrap);
  });
}

function initPrintAndCopy() {
  const headerBtn = document.getElementById("headerPdfBtn");
  if (headerBtn) headerBtn.setAttribute("aria-label", t.nav.pdfAria);

  document.querySelectorAll("[data-print-trigger]").forEach((btn) => {
    btn.addEventListener("click", () => window.print());
  });

  const copyBtn = document.getElementById("copyLinkBtn");
  const copyLabel = document.getElementById("copyLinkLabel");
  if (!copyBtn || !copyLabel) return;

  let timer = null;
  copyBtn.addEventListener("click", async () => {
    const url = window.location.href;
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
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
      try { document.execCommand("copy"); } catch (_) {}
      document.body.removeChild(input);
    }

    copyBtn.classList.add("is-copied");
    copyLabel.textContent = t.contact.copiedCta;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      copyBtn.classList.remove("is-copied");
      copyLabel.textContent = t.contact.copyCta;
    }, 2200);
  });
}

/* ── 8. Scroll Reveal, Progress Bar, Parallax & Scroll-Spy ────────────────── */
function initScrollReveal() {
  const targets = Array.from(document.querySelectorAll("[data-reveal]"));
  if (!targets.length) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !("IntersectionObserver" in window)) {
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
    { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
  );

  targets.forEach((el) => observer.observe(el));

  requestAnimationFrame(() => {
    document.querySelectorAll(".hero-chapter [data-reveal]").forEach((el) => {
      el.classList.add("is-visible");
    });
  });
}

function initScrollBehaviors() {
  const header = document.getElementById("siteHeader");
  const scrollCue = document.getElementById("scrollCue");
  const progressBar = document.getElementById("readProgressBar");
  const portraitImg = document.querySelector(".portrait-img");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const navLinks = Array.from(document.querySelectorAll(".desktop-nav .nav-link"));
  const sections = navLinks.map((l) => document.getElementById(l.dataset.section)).filter(Boolean);

  let rafPending = false;

  function update() {
    rafPending = false;
    const y = window.scrollY;
    if (header) header.classList.toggle("scrolled", y > 36);
    if (scrollCue) scrollCue.classList.toggle("hidden", y > 60);

    if (progressBar) {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, y / max)).toFixed(4)})`;
    }

    if (portraitImg && !reduced && y < window.innerHeight * 1.2) {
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
      window.requestAnimationFrame(update);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  update();
}

/* ── 9. Accessible Mobile Drawer ──────────────────────────────────────────── */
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
  drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("open")) setOpen(false);
  });
}

/* ── Boot ─────────────────────────────────────────────────────────────────── */
applyStaticTranslations();
updateClock();
renderHeroStats();
renderProjectFilters();
renderProjects(false);
initProjectModal();
renderSkillFilters();
renderSkills(false);
renderLanguages();
renderAboutFacts();
renderAchievements();
renderContacts();
initPrintAndCopy();
initScrollReveal();
initScrollBehaviors();
initMobileDrawer();

window.setInterval(updateClock, 15_000);
