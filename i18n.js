/**
 * Auto-detected localization (EN / UK / RU) based on browser preferences.
 * Defaults cleanly to English for international visitors.
 */

export function detectLanguage() {
  if (typeof window === "undefined" || !window.navigator) return "en";
  const langs =
    Array.isArray(window.navigator.languages) && window.navigator.languages.length > 0
      ? window.navigator.languages
      : [window.navigator.language || "en"];

  for (const raw of langs) {
    const code = String(raw || "").toLowerCase();
    if (code.startsWith("uk")) return "uk";
    if (code.startsWith("ru") || code.startsWith("be")) return "ru";
    if (code.startsWith("en")) return "en";
  }
  return "en";
}

export const TRANSLATIONS = {
  en: {
    meta: {
      title: "Ivan Morozov",
      description:
        "Interactive developer portfolio of Ivan Morozov (Sh1b3r): ValveLogic, Nous Matrix, Crimson Echo, PotionsCraft, ComicFlow, and FilmSpace — built with Three.js, React 19, Canvas 2D, Web Audio, Upstash Redis, Supabase, and PWA.",
    },
    skipLink: "Skip to main content",
    brand: {
      monogram: "Ivan Morozov",
      subtitle: "DEV PORTFOLIO",
    },
    nav: {
      projects: "Projects",
      skills: "Skills",
      about: "About",
      achievements: "Honors",
      contact: "Contact",
      menu: "Menu",
      close: "Close",
      pdf: "PDF",
      pdfAria: "Print or save portfolio as PDF",
    },
    hero: {
      eyebrow: "FRONTEND ENGINEER · INTERACTIVE WEB · KHMELNYTSKYI, UA",
      nameFirst: "Ivan Morozov",
      nameSecond: "Engineering interfaces that feel alive.",
      tagline:
        "I build high-craft web applications, 2D Canvas physics games, offline-first PWAs, and serverless data tools—combining olympiad-level math & physics rigor with sharp editorial UI.",
      ctaPrimary: "Explore Projects",
      ctaSecondary: "Contact & Links",
      photoCaptionTitle: "Ivan Morozov (Sh1b3r)",
      photoCaptionSub: "Khmelnytskyi, Ukraine · 2026",
      stats: [
        { value: "06", label: "Flagship builds" },
        { value: "135+", label: "Simulated variants" },
        { value: "60fps", label: "3D & 2D engines" },
        { value: "4×1st", label: "Regional olympiads" },
      ],
    },
    projects: {
      eyebrow: "SELECTED ENGINEERING WORK",
      title: "Shipped Systems & Interactive Builds",
      subtitle:
        "Every project below is built from scratch with real architecture—filter by domain or open any card to inspect its technical breakdown.",
      filters: {
        all: "All",
        fullstack: "Full-Stack & Data",
        graphics: "3D, Canvas & Games",
        frontend: "React & Simulators",
        pwa: "PWA & Pipelines",
      },
      inspect: "Inspect build",
      liveDemo: "Live Demo",
      sourceCode: "GitHub",
      localBadge: "Local Engine · Node.js",
      modal: {
        architecture: "Architecture & Key Features",
        stack: "Verified Tech Stack",
        close: "Close details",
        localNote: "Runs locally via Node.js HTTP server (`npm run dev`)",
      },
      items: {
        valvelogic: {
          role: "3D Hydraulic Boolean Logic Game",
          summary:
            "Tactile Three.js 3D tabletop puzzle game & infinite workshop where players wire hydraulic valves, build Boolean logic gates, package custom ICs, and verify live truth tables.",
          highlights: [
            "Full-screen Three.js WebGL 3D tabletop renderer with tactile valves, pipes, levers, and an in-world smartphone HUD & task clipboard.",
            "Custom Boolean circuit graph & simulation engine (CircuitGraph, Simulator, GateRegistry, PlacementSolver) with Undo/Redo HistoryStack.",
            "Reusable CustomChipRegistry + shareable BlueprintCodec, procedural Web Audio sound effects, 11 campaign levels + infinite Sandbox, i18n, and offline PWA.",
          ],
        },
        nousmatrix: {
          role: "Full-Stack Analytics & Simulator",
          summary:
            "Honkai: Star Rail character build auditor, combat damage simulator, and global Redis-backed leaderboard with MiHoMo/Enka serverless proxy and PNG card export.",
          highlights: [
            "Serverless API layer (api/mihomo.js, api/leaderboard.js, api/bot.js) deployed on Vercel with Upstash Redis caching.",
            "Real-time combat simulation, relic scoring engine, and automated damage leaderboard scenarios.",
            "Zero-switcher auto-detected i18n, shareable html2canvas profile cards, and Node test suite.",
          ],
        },
        crimsonecho: {
          role: "2D Acoustic Physics Puzzle Game",
          summary:
            "Daredevil-inspired 2D echolocation puzzle game where sound waves bounce, refract, and scatter across 4 physical wall materials to reveal hidden silhouettes.",
          highlights: [
            "Custom 2D raycasting engine locked at 60 FPS (up to 2,500 active wave particles, 4 bounces, additive trail blending).",
            "4 physically modeled acoustic materials: Concrete, Glass, Wood, and Acoustic Foam with reflection/transmission/scatter math.",
            "Procedural Web Audio API sonar synthesis (zero audio files), 50 levels, built-in level editor, and Node.js JSON leaderboard server.",
          ],
        },
        potionscraft: {
          role: "Interactive Simulator & 12-Lang PWA",
          summary:
            "Pixel-art Minecraft Brewing Stand & 3×3 Crafting Table simulator tracking all 135 potion variants (including 1.21 Trial Chambers) across 12 auto-detected languages.",
          highlights: [
            "Complete brewing & modifier engine (Redstone, Glowstone, Fermented Spider Eye inversions, Splash/Lingering, 1.21 Trial Chambers).",
            "135-variant Advancements checklist with JSON Import/Export, Ctrl+K instant search, and deep URL links (?potion=...).",
            "Vitest unit test suite covering brewing/crafting logic and 12-language i18n integrity, plus offline PWA Service Worker.",
          ],
        },
        comicflow: {
          role: "Offline PWA Reader & Sharp Pipeline",
          summary:
            "Zero-framework Progressive Web App comic reader paired with a Node.js + sharp smart panel-slicing and cloud-media preprocessing pipeline.",
          highlights: [
            "Automated Node.js image pipeline (smart_slice_comic.cjs, find_panels.cjs) using sharp to detect and slice comic panels cleanly.",
            "Installable offline-first PWA with custom Service Worker caching and responsive touch/keyboard navigation.",
            "Lightweight vanilla JS/CSS architecture delivering instant cold starts on Vercel.",
          ],
        },
        filmspace: {
          role: "Cinema Discovery App & Mobile PWA",
          summary:
            "Cosmic cinema explorer combining Cinemeta catalog APIs, Supabase authentication, custom search, movie trivia, and Capacitor mobile packaging.",
          highlights: [
            "Live catalog integration via Cinemeta & Metahub APIs with custom client-side search engine and WebP poster optimization.",
            "Supabase user authentication & cloud persistence paired with interactive movie trivia and multi-language i18n.",
            "Cross-platform ready: installable PWA Service Worker plus Capacitor configuration for native mobile builds.",
          ],
        },
      },
    },
    skills: {
      eyebrow: "TECHNICAL CAPABILITIES",
      title: "Filterable Stack & Engineering Tools",
      subtitle:
        "Only technologies proven in the shipped codebases above—filter by discipline to see where each tool is used in production.",
      filters: {
        all: "All Skills",
        frontend: "Frontend",
        graphics: "Graphics & Audio",
        backend: "Backend & Data",
        tooling: "Tooling & DevOps",
      },
      usedIn: "Used in:",
      languagesTitle: "Spoken Languages",
      languageNames: {
        uk: "Ukrainian",
        ru: "Russian",
        en: "English",
      },
      languageLevels: {
        native: "Native · Olympiad 1st Place",
        fluent: "Fluent",
        technical: "Technical / Documentation",
      },
    },
    about: {
      eyebrow: "BACKGROUND & APPROACH",
      title: "Curiosity-driven engineering,\nbacked by exact sciences.",
      body1:
        "I’m Ivan Morozov, an 8th-grade student and self-taught developer from Khmelnytskyi Oblast, Ukraine. I love learning new technologies by building real things—from custom 2D raycasting engines and Web Audio synthesizers to React 19 apps backed by Redis and Supabase.",
      body2:
        "My technical direction sits at the intersection of exact sciences, frontend engineering, and human–machine / AI systems (EPAM Campus Career Test: Frontend Software Engineer). Next up: deepening Physics & Mathematics on the track toward National Aerospace University (KhAI).",
      facts: [
        { label: "Profile", value: "Frontend & Interactive Web" },
        { label: "EPAM Match", value: "Frontend Software Engineer" },
        { label: "Academic Track", value: "KhAI · Engineering & IT" },
        { label: "Location", value: "Khmelnytskyi, Ukraine" },
      ],
    },
    achievements: {
      eyebrow: "ACADEMIC CREDENTIALS",
      title: "Honors & Regional Olympiads",
      subtitle:
        "Certificates of Merit and Khmelnytskyi Oblast subject olympiad results.",
      cards: {
        honors: {
          title: "Honor Certificates",
          caption: "Consistent academic distinction",
          gradeSuffix: "Grade",
          completedText: "Certificate of Merit for high achievement",
          inProgressText: "Current academic year (in progress)",
        },
        stage1: {
          title: "Olympiads · Stage I",
          caption: "Khmelnytskyi Region · 6 subjects",
        },
        stage2: {
          title: "Olympiads · Stage II",
          caption: "Khmelnytskyi Region · Qualified subjects",
          pendingLabel: "Upcoming",
          pendingNote: "Stage II qualifier · result slot ready",
        },
      },
      placeFormat: (n) => {
        if (n === 1) return "1st place";
        if (n === 2) return "2nd place";
        if (n === 3) return "3rd place";
        return `${n}th place`;
      },
      scoreFormat: (s) => `${s} pts`,
      subjects: {
        math: "Mathematics",
        physics: "Physics",
        ukrainian: "Ukrainian Language & Literature",
        geography: "Geography",
        biology: "Biology",
        chemistry: "Chemistry",
      },
    },
    contact: {
      eyebrow: "CONTACT & SOCIALS",
      title: "Let’s build something\nworth exploring.",
      intro:
        "Browse the open-source repositories on GitHub, copy a direct link to this portfolio, or export a clean A4 PDF copy in one click.",
      printCta: "Export PDF",
      copyCta: "Copy portfolio link",
      copiedCta: "Copied ✓",
      locationLabel: "Location",
      locationValue: "Khmelnytskyi Region, Ukraine",
      vercelLabel: "Live Deploys",
      vercelValue: "6 Production Apps on Vercel",
    },
    footer: {
      rights: "Ivan Morozov",
      location: "Khmelnytskyi, UA · 2026",
      backToTop: "Back to top",
    },
  },

  uk: {
    meta: {
      title: "Ivan Morozov",
      description:
        "Інтерактивне портфоліо розробника Івана Морозова (Sh1b3r): ValveLogic, Nous Matrix, Crimson Echo, PotionsCraft, ComicFlow та FilmSpace — Three.js, React 19, Canvas 2D, Web Audio, Upstash Redis, Supabase і PWA.",
    },
    skipLink: "Перейти до основного змісту",
    brand: {
      monogram: "Іван Морозов",
      subtitle: "ПОРТФОЛІО",
    },
    nav: {
      projects: "Проєкти",
      skills: "Стек",
      about: "Про мене",
      achievements: "Досягнення",
      contact: "Контакти",
      menu: "Меню",
      close: "Закрити",
      pdf: "PDF",
      pdfAria: "Зберегти або роздрукувати портфоліо у PDF",
    },
    hero: {
      eyebrow: "FRONTEND ENGINEER · INTERACTIVE WEB · ХМЕЛЬНИЦЬКА ОБЛ., UA",
      nameFirst: "Морозов Іван",
      nameSecond: "Проєктую інтерфейси, що оживають.",
      tagline:
        "Створюю сучасні вебзастосунки, 2D-ігри на Canvas із власною фізикою, офлайн-PWA та serverless-інструменти — поєднуючи олімпіадну точність математики й фізики з виразним UI.",
      ctaPrimary: "Дивитись проєкти",
      ctaSecondary: "Контакти та GitHub",
      photoCaptionTitle: "Іван Морозов (Sh1b3r)",
      photoCaptionSub: "Хмельницька область · 2026",
      stats: [
        { value: "06", label: "Ключових проєктів" },
        { value: "135+", label: "Варіантів у симуляторі" },
        { value: "60fps", label: "3D і 2D рушії" },
        { value: "4×1", label: "Перших місця" },
      ],
    },
    projects: {
      eyebrow: "ВИБРАНІ ІНЖЕНЕРНІ РОБОТИ",
      title: "Живі системи та інтерактивні проєкти",
      subtitle:
        "Кожен проєкт зібраний з нуля з реальною архітектурою — фільтруй за напрямом або натисни на картку, щоб відкрити технічний розбір.",
      filters: {
        all: "Усі",
        fullstack: "Full-Stack і Дані",
        graphics: "3D, Canvas та Ігри",
        frontend: "React і Симулятори",
        pwa: "PWA та Пайплайни",
      },
      inspect: "Детальніше",
      liveDemo: "Відкрити сайт",
      sourceCode: "GitHub",
      localBadge: "Локальний рушій · Node.js",
      modal: {
        architecture: "Архітектура та ключові можливості",
        stack: "Перевірений стек технологій",
        close: "Закрити вікно",
        localNote: "Запускається локально через Node.js HTTP-сервер (`npm run dev`)",
      },
      items: {
        valvelogic: {
          role: "3D-гра з гідравлічної булевої логіки",
          summary:
            "Тактильна 3D-головоломка на Three.js і нескінченна майстерня, де гравці з’єднують гідравлічні клапани, будують логічні вентилі, створюють власні мікросхеми й перевіряють таблиці істинності.",
          highlights: [
            "Повноекранний Three.js WebGL 3D-стіл із тактильними клапанами, трубами, важелями та внутрішньоігровим смартфоном HUD і планшетом завдань.",
            "Власний граф і симулятор булевих схем (CircuitGraph, Simulator, GateRegistry, PlacementSolver) зі стеком скасування/повтору HistoryStack.",
            "Створення власних чипів (CustomChipRegistry) та серіалізація креслень (BlueprintCodec), Web Audio звук, 11 рівнів + пісочниця, i18n та офлайн PWA.",
          ],
        },
        nousmatrix: {
          role: "Full-Stack аналітика та симулятор",
          summary:
            "Аудитор білдів Honkai: Star Rail, бойовий симулятор і глобальна таблиця лідерів на Upstash Redis із serverless-проксі MiHoMo/Enka та експортом карток у PNG.",
          highlights: [
            "Serverless API (api/mihomo.js, api/leaderboard.js, api/bot.js) на Vercel із кешуванням у Upstash Redis.",
            "Бойовий симулятор, система оцінки реліквій та автоматичні сценарії лідерборду шкоди.",
            "Автовизначення мови, експорт карток через html2canvas і тести на Node Test Runner.",
          ],
        },
        crimsonecho: {
          role: "2D-головоломка з акустичною фізикою",
          summary:
            "2D-гра про ехолокацію (у дусі радара Шибайголови), де звукові хвилі відбиваються, заломлюються й розсіюються від 4 фізичних матеріалів стін, проявляючи приховані фігури.",
          highlights: [
            "Власний 2D raycasting-рушій на 60 FPS (до 2 500 активних частинок хвиль, 4 відбиття, адитивне змішування слідів).",
            "4 фізичні матеріали стін: Бетон, Скло, Дерево та Акустичний поролон із реальними коефіцієнтами відбиття й поглинання.",
            "Процедурний синтез сонара на Web Audio API (без аудіофайлів), 50 рівнів, редактор рівнів і Node.js-сервер лідерборду.",
          ],
        },
        potionscraft: {
          role: "Інтерактивний симулятор і 12-мовний PWA",
          summary:
            "Піксельний симулятор зіллєваріння Minecraft і верстака 3×3 з обліком усіх 135 варіантів зілля (включно з 1.21 Trial Chambers) та автоперекладом на 12 мов.",
          highlights: [
            "Повна механіка зіллєваріння (редстоун, світлокамінь, інверсії, 1.21 Trial Chambers) і верстак 3×3.",
            "Чекліст досягнень на 135 варіантів із JSON-експортом/імпортом, миттєвим пошуком Ctrl+K і прямими посиланнями (?potion=...).",
            "Набір тестів Vitest для логіки крафту й 12-мовного i18n, плюс офлайн PWA Service Worker.",
          ],
        },
        comicflow: {
          role: "Офлайн PWA-читалка та Sharp-пайплайн",
          summary:
            "Легкий Progressive Web App для читання коміксів без важких фреймворків у парі з Node.js + sharp пайплайном розумної нарізки панелей.",
          highlights: [
            "Автоматизований Node.js пайплайн (smart_slice_comic.cjs, find_panels.cjs) на sharp для точного розпізнавання й нарізки панелей.",
            "Встановлюваний офлайн-PWA із Service Worker кешуванням і плавною навігацією.",
            "Мінімалістична архітектура на чистому JS/CSS із миттєвим завантаженням на Vercel.",
          ],
        },
        filmspace: {
          role: "Медіа-каталог кіно та мобільний PWA",
          summary:
            "Космічний каталог кіно, що поєднує Cinemeta API, авторизацію через Supabase, власний пошук, кіновікторину та пакування під Capacitor.",
          highlights: [
            "Інтеграція з Cinemeta та Metahub API, власний клієнтський пошуковий рушій і WebP-оптимізація постерів.",
            "Авторизація користувачів і збереження списків у Supabase, інтерактивна вікторина й багатомовний i18n.",
            "Кросплатформна готовність: PWA Service Worker плюс конфігурація Capacitor для мобільної збірки.",
          ],
        },
      },
    },
    skills: {
      eyebrow: "ТЕХНІЧНІ МОЖЛИВОСТІ",
      title: "Фільтрований стек та інструменти",
      subtitle:
        "Лише технології, реально використані у проєктах вище — обери категорію, щоб побачити, де саме застосовується кожен інструмент.",
      filters: {
        all: "Увесь стек",
        frontend: "Frontend",
        graphics: "Графіка й Аудіо",
        backend: "Бекенд і Дані",
        tooling: "Інструменти",
      },
      usedIn: "Проєкти:",
      languagesTitle: "Мови спілкування",
      languageNames: {
        uk: "Українська",
        ru: "Російська",
        en: "Англійська",
      },
      languageLevels: {
        native: "Рідна · 1 місце на олімпіаді",
        fluent: "Вільне володіння",
        technical: "Технічна / документація",
      },
    },
    about: {
      eyebrow: "ПІДХІД ТА ВЕКТОР",
      title: "Інженерія з допитливості,\nпідкріплена точними науками.",
      body1:
        "Мене звати Морозов Іван, я учень 8 класу й веброзробник із Хмельниччини. Я щиро обожнюю дізнаватися нове через практику: від власних 2D raycasting-рушіїв і синтезаторів на Web Audio до застосунків на React 19 з Redis і Supabase.",
      body2:
        "Свій вектор бачу на перетині точних наук, фронтенд-інженерії та систем «людина — машина» з практичним ШІ (результат тесту EPAM Campus: Frontend Software Engineer). Наступний крок — поглиблені фізика й математика та маршрут до НАУ «ХАІ».",
      facts: [
        { label: "Профіль", value: "Frontend та Інтерактивний Веб" },
        { label: "EPAM Тест", value: "Frontend Software Engineer" },
        { label: "Орієнтир", value: "НАУ «ХАІ» · Інженерія та IT" },
        { label: "Локація", value: "Хмельницька область, Україна" },
      ],
    },
    achievements: {
      eyebrow: "АКАДЕМІЧНІ ДОСЯГНЕННЯ",
      title: "Похвальні листи та олімпіади",
      subtitle:
        "Похвальні листи й результати предметних олімпіад Хмельницької області.",
      cards: {
        honors: {
          title: "Похвальні листи",
          caption: "Стабільні високі досягнення",
          gradeSuffix: "клас",
          completedText: "Похвальний лист за відмінне навчання",
          inProgressText: "Поточний навчальний рік (у процесі)",
        },
        stage1: {
          title: "Олімпіади · I етап",
          caption: "Хмельницька область · 6 предметів",
        },
        stage2: {
          title: "Олімпіади · II етап",
          caption: "Хмельницька область · відбіркові напрями",
          pendingLabel: "Очікується",
          pendingNote: "Учасник II етапу · результат буде додано",
        },
      },
      placeFormat: (n) => `${n} місце`,
      scoreFormat: (s) => `${s} балів`,
      subjects: {
        math: "Математика",
        physics: "Фізика",
        ukrainian: "Українська мова та література",
        geography: "Географія",
        biology: "Біологія",
        chemistry: "Хімія",
      },
    },
    contact: {
      eyebrow: "КОНТАКТИ ТА ПОСИЛАННЯ",
      title: "Відкритий до нових\nідей і проєктів.",
      intro:
        "Переглядай відкритий код на GitHub, копіюй посилання на портфоліо або збережи охайну A4 PDF-версію в один клік.",
      printCta: "Зберегти PDF",
      copyCta: "Скопіювати посилання",
      copiedCta: "Скопійовано ✓",
      locationLabel: "Локація",
      locationValue: "Хмельницька область, Україна",
      vercelLabel: "Деплої",
      vercelValue: "6 живих проєктів на Vercel",
    },
    footer: {
      rights: "Морозов Іван Дмитрович",
      location: "Хмельницька область · 2026",
      backToTop: "Догори",
    },
  },

  ru: {
    meta: {
      title: "Ivan Morozov",
      description:
        "Интерактивное портфолио разработчика Ивана Морозова (Sh1b3r): ValveLogic, Nous Matrix, Crimson Echo, PotionsCraft, ComicFlow и FilmSpace — Three.js, React 19, Canvas 2D, Web Audio, Upstash Redis, Supabase и PWA.",
    },
    skipLink: "Перейти к основному содержимому",
    brand: {
      monogram: "Иван Морозов",
      subtitle: "ПОРТФОЛИО",
    },
    nav: {
      projects: "Проекты",
      skills: "Стек",
      about: "О себе",
      achievements: "Достижения",
      contact: "Контакты",
      menu: "Меню",
      close: "Закрыть",
      pdf: "PDF",
      pdfAria: "Сохранить или распечатать портфолио в PDF",
    },
    hero: {
      eyebrow: "FRONTEND ENGINEER · INTERACTIVE WEB · ХМЕЛЬНИЦКАЯ ОБЛ., UA",
      nameFirst: "Морозов Иван",
      nameSecond: "Создаю интерфейсы, которые оживают.",
      tagline:
        "Разрабатываю современные веб-приложения, 2D-игры на Canvas с собственной физикой, офлайн-PWA и serverless-инструменты — соединяя олимпиадную точность математики и физики с выразительным UI.",
      ctaPrimary: "Смотреть проекты",
      ctaSecondary: "Контакты и GitHub",
      photoCaptionTitle: "Иван Морозов (Sh1b3r)",
      photoCaptionSub: "Хмельницкая область · 2026",
      stats: [
        { value: "06", label: "Ключевых проектов" },
        { value: "135+", label: "Вариантов в симуляторе" },
        { value: "60fps", label: "3D и 2D движки" },
        { value: "4×1", label: "Первых места" },
      ],
    },
    projects: {
      eyebrow: "ИЗБРАННЫЕ ИНЖЕНЕРНЫЕ РАБОТЫ",
      title: "Живые системы и интерактивные проекты",
      subtitle:
        "Каждый проект собран с нуля с реальной архитектурой — фильтруй по направлению или нажми на карточку, чтобы открыть технический разбор.",
      filters: {
        all: "Все",
        fullstack: "Full-Stack и Данные",
        graphics: "3D, Canvas и Игры",
        frontend: "React и Симуляторы",
        pwa: "PWA и Пайплайны",
      },
      inspect: "Подробнее",
      liveDemo: "Открыть сайт",
      sourceCode: "GitHub",
      localBadge: "Локальный движок · Node.js",
      modal: {
        architecture: "Архитектура и ключевые возможности",
        stack: "Проверенный стек технологий",
        close: "Закрыть окно",
        localNote: "Запускается локально через Node.js HTTP-сервер (`npm run dev`)",
      },
      items: {
        valvelogic: {
          role: "3D-игра по гидравлической булевой логике",
          summary:
            "Тактильная 3D-головоломка на Three.js и бесконечная мастерская, где игроки соединяют гидравлические клапаны, собирают логические вентили, создают кастомные чипы и проверяют таблицы истинности.",
          highlights: [
            "Полноэкранный Three.js WebGL 3D-стол с тактильными клапанами, трубами, рычагами и внутриигровым смартфоном HUD и планшетом заданий.",
            "Собственный граф и симулятор булевых схем (CircuitGraph, Simulator, GateRegistry, PlacementSolver) со стеком отмены/повтора HistoryStack.",
            "Свои переиспользуемые чипы (CustomChipRegistry) и сериализация чертежей (BlueprintCodec), Web Audio звук, 11 уровней + песочница, i18n и офлайн PWA.",
          ],
        },
        nousmatrix: {
          role: "Full-Stack аналитика и симулятор",
          summary:
            "Аудитор сборок Honkai: Star Rail, боевой симулятор и глобальная таблица лидеров на Upstash Redis с serverless-прокси MiHoMo/Enka и экспортом карточек в PNG.",
          highlights: [
            "Serverless API (api/mihomo.js, api/leaderboard.js, api/bot.js) на Vercel с кэшированием в Upstash Redis.",
            "Боевой симулятор, система оценки реликвий и автоматические сценарии лидерборда урона.",
            "Автоопределение языка, экспорт карточек через html2canvas и тесты на Node Test Runner.",
          ],
        },
        crimsonecho: {
          role: "2D-головоломка с акустической физикой",
          summary:
            "2D-игра об эхолокации (в духе радара Сорвиголовы), где звуковые волны отражаются, преломляются и рассеиваются от 4 физических материалов стен, проявляя скрытые фигуры.",
          highlights: [
            "Собственный 2D raycasting-движок на 60 FPS (до 2 500 активных частиц волн, 4 отражения, аддитивное смешивание следов).",
            "4 физических материала стен: Бетон, Стекло, Дерево и Акустический поролон с реальными коэффициентами отражения и поглощения.",
            "Процедурный синтез сонара на Web Audio API (без аудиофайлов), 50 уровней, редактор уровней и Node.js-сервер лидерборда.",
          ],
        },
        potionscraft: {
          role: "Интерактивный симулятор и 12-язычный PWA",
          summary:
            "Пиксельный симулятор зельеварения Minecraft и верстака 3×3 с учётом всех 135 вариантов зелий (включая 1.21 Trial Chambers) и автопереводом на 12 языков.",
          highlights: [
            "Полная механика зельеварения (редстоун, светокамень, инверсии, 1.21 Trial Chambers) и верстак 3×3.",
            "Чеклист достижений на 135 вариантов с JSON-экспортом/импортом, мгновенным поиском Ctrl+K и прямыми ссылками (?potion=...).",
            "Набор тестов Vitest для логики крафта и 12-язычного i18n, плюс офлайн PWA Service Worker.",
          ],
        },
        comicflow: {
          role: "Офлайн PWA-читалка и Sharp-пайплайн",
          summary:
            "Лёгкий Progressive Web App для чтения комиксов без тяжёлых фреймворков в паре с Node.js + sharp пайплайном умной нарезки панелей.",
          highlights: [
            "Автоматизированный Node.js пайплайн (smart_slice_comic.cjs, find_panels.cjs) на sharp для точного распознавания и нарезки панелей.",
            "Устанавливаемый офлайн-PWA с Service Worker кэшированием и плавной навигацией.",
            "Минималистичная архитектура на чистом JS/CSS с мгновенным холодным стартом на Vercel.",
          ],
        },
        filmspace: {
          role: "Медиа-каталог кино и мобильный PWA",
          summary:
            "Космический каталог кино, объединяющий Cinemeta API, авторизацию через Supabase, собственный поиск, киновикторину и упаковку под Capacitor.",
          highlights: [
            "Интеграция с Cinemeta и Metahub API, собственный клиентский поисковый движок и WebP-оптимизация постеров.",
            "Авторизация пользователей и сохранение списков в Supabase, интерактивная викторина и многоязычный i18n.",
            "Кроссплатформенная готовность: PWA Service Worker плюс конфигурация Capacitor для мобильной сборки.",
          ],
        },
      },
    },
    skills: {
      eyebrow: "ТЕХНИЧЕСКИЕ ВОЗМОЖНОСТИ",
      title: "Фильтруемый стек и инструменты",
      subtitle:
        "Только технологии, реально использованные в проектах выше — выбери категорию, чтобы увидеть, где применяется каждый инструмент.",
      filters: {
        all: "Весь стек",
        frontend: "Frontend",
        graphics: "Графика и Аудио",
        backend: "Бэкенд и Данные",
        tooling: "Инструменты",
      },
      usedIn: "Проекты:",
      languagesTitle: "Языки общения",
      languageNames: {
        uk: "Украинский",
        ru: "Русский",
        en: "Английский",
      },
      languageLevels: {
        native: "Родной · 1 место на олимпиаде",
        fluent: "Свободное владение",
        technical: "Технический / документация",
      },
    },
    about: {
      eyebrow: "ПОДХОД И ВЕКТОР",
      title: "Инженерия из любознательности,\nподкреплённая точными науками.",
      body1:
        "Меня зовут Морозов Иван, я ученик 8 класса и веб-разработчик из Хмельницкой области. Я искренне обожаю узнавать новое через практику: от собственных 2D raycasting-движков и синтезаторов на Web Audio до приложений на React 19 с Redis и Supabase.",
      body2:
        "Свой вектор вижу на стыке точных наук, фронтенд-инженерии и систем «человек — машина» с практическим ИИ (результат теста EPAM Campus: Frontend Software Engineer). Следующий шаг — углублённые физика и математика и курс на НАУ «ХАИ».",
      facts: [
        { label: "Профиль", value: "Frontend и Интерактивный Веб" },
        { label: "EPAM Тест", value: "Frontend Software Engineer" },
        { label: "Ориентир", value: "НАУ «ХАИ» · Инженерия и IT" },
        { label: "Локация", value: "Хмельницкая область, Украина" },
      ],
    },
    achievements: {
      eyebrow: "АКАДЕМИЧЕСКИЕ ДОСТИЖЕНИЯ",
      title: "Похвальные листы и олимпиады",
      subtitle:
        "Похвальные листы и результаты предметных олимпиад Хмельницкой области.",
      cards: {
        honors: {
          title: "Похвальные листы",
          caption: "Стабильно высокие достижения",
          gradeSuffix: "класс",
          completedText: "Похвальный лист за отличную учёбу",
          inProgressText: "Текущий учебный год (в процессе)",
        },
        stage1: {
          title: "Олимпиады · I этап",
          caption: "Хмельницкая область · 6 предметов",
        },
        stage2: {
          title: "Олимпиады · II этап",
          caption: "Хмельницкая область · отборочные направления",
          pendingLabel: "Ожидается",
          pendingNote: "Участник II этапа · результат будет добавлен",
        },
      },
      placeFormat: (n) => `${n} место`,
      scoreFormat: (s) => `${s} баллов`,
      subjects: {
        math: "Математика",
        physics: "Физика",
        ukrainian: "Украинский язык и литература",
        geography: "География",
        biology: "Биология",
        chemistry: "Химия",
      },
    },
    contact: {
      eyebrow: "КОНТАКТЫ И ССЫЛКИ",
      title: "Открыт к новым\nидеям и проектам.",
      intro:
        "Смотри открытый код на GitHub, копируй ссылку на портфолио или сохрани аккуратную A4 PDF-версию в один клик.",
      printCta: "Сохранить PDF",
      copyCta: "Скопировать ссылку",
      copiedCta: "Скопировано ✓",
      locationLabel: "Локация",
      locationValue: "Хмельницкая область, Украина",
      vercelLabel: "Деплои",
      vercelValue: "6 живых проектов на Vercel",
    },
    footer: {
      rights: "Морозов Иван Дмитриевич",
      location: "Хмельницкая область · 2026",
      backToTop: "Наверх",
    },
  },
};
