/**
 * Автоматическое определение языка браузера без ручного переключателя.
 * Поддерживаются: украинский (uk), русский (ru) и английский (en).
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
  ru: {
    meta: {
      title: "Морозов Иван Дмитриевич — Резюме",
      description:
        "Портфолио и академические достижения Ивана Морозова: веб-разработка на Vercel, технический стек, похвальные листы, олимпиады Хмельницкой области и образовательный маршрут.",
    },
    brand: {
      monogram: "Иван Морозов",
      subtitle: "РЕЗЮМЕ",
    },
    nav: {
      about: "О себе",
      skills: "Стек",
      projects: "Проекты",
      roadmap: "Маршрут",
      achievements: "Достижения",
      contact: "Контакты",
      menu: "Меню",
      close: "Закрыть",
      pdf: "PDF",
      pdfAria: "Сохранить или распечатать резюме в PDF",
    },
    hero: {
      eyebrow: "ХМЕЛЬНИЦКАЯ ОБЛАСТЬ · 8 КЛАСС · FRONTEND & 3D WEB",
      nameFirst: "Морозов Иван",
      namePatronymic: "Дмитриевич",
      tagline:
        "Создаю интерактивные веб-приложения и 3D-интерфейсы, соединяя инженерную точность алгебры и физики с визуальным вкусом и смелостью нестандартных решений.",
      ctaPrimary: "Смотреть веб-проекты",
      ctaSecondary: "Академические достижения",
      photoCaptionTitle: "Портрет автора",
      photoCaptionSub: "Хмельницкая область, 2026",
      stats: [
        { value: "7+", label: "проектов на Vercel" },
        { value: "6", label: "олимпиад I этапа" },
        { value: "4×1", label: "первых места" },
        { value: "5–7", label: "кл. похвальные листы" },
      ],
    },
    directions: {
      eyebrow: "ТРИ ГРАНИ РАЗВИТИЯ",
      title: "Точность науки.\nСвобода веб-дизайна.",
      intro:
        "Мне одинаково близки алгоритмы, физические законы и визуальная гармония. От школьных олимпиад до собственных продакшн-проектов — каждый вызов превращается в опыт.",
      cards: [
        {
          index: "01",
          eyebrow: "FRONTEND & 3D",
          title: "Интерфейсы и 3D-веб",
          text: "Разрабатываю приложения на React, Three.js и PWA с плавной хореографией анимаций, адаптивной вёрсткой и публикацией на Vercel.",
        },
        {
          index: "02",
          eyebrow: "ТОЧНЫЕ НАУКИ",
          title: "Алгебра, физика и системность",
          text: "Аналитическое мышление и любовь к нестандартным решениям, подтверждённые первыми местами по математике, физике, географии и 2-м местом по биологии.",
        },
        {
          index: "03",
          eyebrow: "ЯЗЫК И ЭСТЕТИКА",
          title: "Литература, аргументация и вкус",
          text: "Первое место по украинскому языку и литературе и вдохновение классической научной фантастикой 80-х помогают делать цифровые продукты выразительными.",
        },
      ],
    },
    about: {
      eyebrow: "О СЕБЕ",
      title: "Инженерный подход\nи живой интерес к деталям",
      body1:
        "Меня зовут Морозов Иван Дмитриевич. Я учусь в 8 классе в Хмельницкой области и в свободное время проектирую собственные веб-сервисы — от 3D-симуляторов и PWA-читалок до аналитических платформ.",
      body2:
        "Я искренне обожаю узнавать что-то новое: если тема или технология цепляет, сразу разбираюсь в ней на практике — именно из этого интереса рождаются и мои веб-проекты, и победы на олимпиадах. Среди моих сильных качеств — пунктуальность, системность и умение раскладывать сложные задачи на понятные шаги; на уроках алгебры и украинского языка я люблю открытые дискуссии и часто защищаю собственные нестандартные решения.",
      body3:
        "Вне учёбы меня вдохновляют видеоигры, поп-культура, комиксы и классический сай-фай 80-х (один из любимых фильмов — «Назад в будущее»). В работе я стремлюсь к выверенному результату, где каждая деталь на своём месте.",
      facts: [
        { label: "Статус", value: "Ученик 8 класса" },
        { label: "Профиль EPAM", value: "Frontend Software Engineer" },
        { label: "Ориентир", value: "НАУ «ХАИ» · Инженерия и IT" },
        { label: "Регион", value: "Хмельницкая область, Украина" },
      ],
    },
    skills: {
      eyebrow: "ТЕХНИЧЕСКИЙ СТЕК И ЯЗЫКИ",
      title: "Инструменты, на которых\nстрою проекты",
      subtitle:
        "Практический стек, проверенный в реальных деплоях на Vercel — без искусственных процентов, только то, чем пользуюсь в коде.",
      groups: {
        frontend: { index: "01", title: "Frontend и 3D-веб" },
        tools: { index: "02", title: "Инструменты и бэкенд" },
        languages: { index: "03", title: "Языки общения" },
      },
      languageNames: {
        uk: "Украинский",
        ru: "Русский",
        en: "Английский",
      },
      languageLevels: {
        native: "Родной · олимпиадный уровень",
        fluent: "Свободное владение",
        technical: "Технический / документация",
      },
    },
    projects: {
      eyebrow: "ДОСТИЖЕНИЯ В ВЕБЕ · VERCEL",
      title: "Опубликованные проекты",
      subtitle:
        "Реальные веб-приложения, собранные с нуля и развёрнутые в продакшн на Vercel.",
      visit: "Открыть сайт",
      code: "Код",
      items: {
        nousmatrix: {
          role: "Аналитическая платформа · Full-stack",
          description:
            "Интерактивный аудитор сборок и боевой симулятор с таблицами лидеров, кэшированием в Upstash Redis, автоопределением языка и экспортом карточек.",
        },
        potionscraft: {
          role: "Интерактивный 3D-симулятор",
          description:
            "Интерактивный справочник и симулятор зельеварения Minecraft с объёмными 3D-флаконами на React Three Fiber и Three.js.",
        },
        comicflow: {
          role: "PWA-приложение для чтения",
          description:
            "Прогрессивное веб-приложение для чтения комиксов с умной нарезкой панелей, офлайн-режимом через Service Worker и плавной навигацией.",
        },
        popshop: {
          role: "Интерактивная 3D-витрина",
          description:
            "Экспериментальный онлайн-магазин с 3D-сценами на Three.js, плавными микроинтеракциями и валидацией данных.",
        },
        sugario: {
          role: "Брендовый лендинг · Motion UI",
          description:
            "Атмосферный лендинг крафтового бренда конфет с фоновым видео, glassmorphism-карточками и плавной хореографией появления элементов при прокрутке.",
        },
        justbetterimages: {
          role: "Школьный веб-инструмент",
          description:
            "Лёгкий браузерный сервис для быстрого улучшения и обработки изображений прямо на стороне клиента.",
        },
        filmspace: {
          role: "Медиа-каталог",
          description:
            "Веб-приложение для удобного поиска, просмотра подборок и знакомства с миром кино.",
        },
      },
    },
    timeline: {
      eyebrow: "ЛИНИЯ ПРОГРЕССА",
      title: "От первого сайта\nк системной инженерии",
      subtitle:
        "Короткая хронология ключевых этапов роста — от первых страниц на HTML до 3D-приложений и региональных олимпиад.",
      steps: [
        {
          step: "01",
          tag: "СТАРТ",
          title: "Первые шаги в вебе",
          text: "Собрал первые веб-страницы (my-first-site, FilmSpace), освоил HTML, CSS, JavaScript и деплой на Vercel.",
        },
        {
          step: "02",
          tag: "3D И PWA",
          title: "Собственные продукты",
          text: "Перешёл к сложным интерфейсам: 3D-симулятор PotionsCraft, PWA-читалка ComicFlow, аналитика NousMatrix с Redis и анимационный Sugario.",
        },
        {
          step: "03",
          tag: "ОЛИМПИАДЫ",
          title: "Академическая база",
          text: "Похвальные листы за 5–7 классы, 6 олимпиад I этапа в Хмельницкой области (4 первых места) и выход на II этап по физике, математике и языку/литературе.",
        },
        {
          step: "04",
          tag: "ВЕКТОР",
          title: "Курс на НАУ «ХАИ»",
          text: "Углублённые физика и математика, профильный лицей/колледж после 9 класса и развитие на стыке Frontend-инженерии и практического ИИ.",
        },
      ],
    },
    roadmap: {
      eyebrow: "ПРОФОРИЕНТАЦИЯ И ВЕКТОР",
      title: "Мир профессий\nи образовательный маршрут",
      intro:
        "Свой профессиональный вектор я вижу на пересечении точных наук, фронтенд-инженерии и систем «человек — машина» с практическим применением ИИ.",
      cards: [
        {
          index: "01",
          eyebrow: "EPAM CAREER TEST",
          title: "Frontend Software Engineer",
          text: "Результат профориентационного теста EPAM Campus точно совпал с моим интересом к сочетанию визуального дизайна и логики кода. Рассматривал инженерию, криминалистику и адвокатуру, но именно техническое направление даёт мне максимум точности и системности.",
          points: [
            "Синтез эстетики интерфейса, алгоритмов и ИИ",
            "Настойчивость, гибкость мышления и аргументация идей",
            "Внимание к деталям пользовательского опыта",
          ],
          linkLabel: "Тест EPAM Campus",
          linkUrl: "https://campus.epam.ua/ua/career-test",
        },
        {
          index: "02",
          eyebrow: "ОБРАЗОВАТЕЛЬНЫЙ МАРШРУТ",
          title: "Курс на НАУ «ХАИ»",
          text: "Базовый ориентир — сильная инженерно-математическая школа Национального аэрокосмического университета «ХАИ». Главный фокус в ближайшие годы — углублённые физика и математика.",
          points: [
            "После 9 класса — профильный лицей или колледж при ХАИ",
            "Поступление на профильную инженерно-техническую специальность",
            "Начало практической работы в индустрии на старших курсах",
          ],
        },
        {
          index: "03",
          eyebrow: "ЦЕННОСТИ И ПЛАН",
          title: "Баланс качества и интереса",
          text: "Для меня важны зрелое профессиональное окружение без токсичности, автономия в решениях и живая динамика задач, защищающая от монотонной рутины.",
          points: [
            "Сузить выбор до 2–3 конкретных технических специализаций",
            "Изучить реальные рабочие задачи и рынок труда",
            "Проверить направления на практике и принять взвешенное решение",
          ],
        },
      ],
    },
    achievements: {
      eyebrow: "АКАДЕМИЧЕСКИЙ ПУТЬ",
      title: "Учёба и олимпиады",
      subtitle:
        "Похвальные листы и результаты предметных олимпиад Хмельницкой области.",
      cards: {
        honors: {
          title: "Похвальные листы",
          caption: "Высокие достижения в учёбе",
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
      eyebrow: "СВЯЗЬ И ДОКУМЕНТ",
      title: "Открыт к новым\nзадачам и проектам.",
      intro:
        "Все исходники открыты на GitHub, а само резюме можно в один клик сохранить в аккуратный PDF-документ для конкурсов, олимпиад или портфолио.",
      printCta: "Сохранить резюме в PDF",
      copyCta: "Скопировать ссылку",
      copiedCta: "Скопировано ✓",
      locationLabel: "Локация",
      locationValue: "Хмельницкая область, Украина",
      reposLabel: "Репозитории",
      reposValue: "Открытый код проектов",
    },
    footer: {
      rights: "Морозов Иван Дмитриевич",
      location: "Хмельницкая область · 2026",
      backToTop: "Наверх",
    },
  },

  uk: {
    meta: {
      title: "Морозов Іван Дмитрович — Резюме",
      description:
        "Портфоліо та академічні досягнення Івана Морозова: веброзробка на Vercel, технічний стек, похвальні листи, олімпіади Хмельницької області та освітній маршрут.",
    },
    brand: {
      monogram: "Іван Морозов",
      subtitle: "РЕЗЮМЕ",
    },
    nav: {
      about: "Про мене",
      skills: "Стек",
      projects: "Проєкти",
      roadmap: "Маршрут",
      achievements: "Досягнення",
      contact: "Контакти",
      menu: "Меню",
      close: "Закрити",
      pdf: "PDF",
      pdfAria: "Зберегти або роздрукувати резюме у PDF",
    },
    hero: {
      eyebrow: "ХМЕЛЬНИЦЬКА ОБЛАСТЬ · 8 КЛАС · FRONTEND & 3D WEB",
      nameFirst: "Морозов Іван",
      namePatronymic: "Дмитрович",
      tagline:
        "Створюю інтерактивні вебзастосунки та 3D-інтерфейси, поєднуючи інженерну точність алгебри й фізики з візуальним смаком і сміливістю нестандартних рішень.",
      ctaPrimary: "Переглянути вебпроєкти",
      ctaSecondary: "Академічні досягнення",
      photoCaptionTitle: "Портрет автора",
      photoCaptionSub: "Хмельницька область, 2026",
      stats: [
        { value: "7+", label: "проєктів на Vercel" },
        { value: "6", label: "олімпіад I етапу" },
        { value: "4×1", label: "перших місця" },
        { value: "5–7", label: "кл. похвальні листи" },
      ],
    },
    directions: {
      eyebrow: "ТРИ ГРАНІ РОЗВИТКУ",
      title: "Точність науки.\nСвобода вебдизайну.",
      intro:
        "Мені однаково близькі алгоритми, фізичні закони та візуальна гармонія. Від шкільних олімпіад до власних продакшн-проєктів — кожен виклик стає новим досвідом.",
      cards: [
        {
          index: "01",
          eyebrow: "FRONTEND & 3D",
          title: "Інтерфейси та 3D-веб",
          text: "Розробляю застосунки на React, Three.js і PWA з плавною хореографією анімацій, адаптивною версткою й публікацією на Vercel.",
        },
        {
          index: "02",
          eyebrow: "ТОЧНІ НАУКИ",
          title: "Алгебра, фізика та системність",
          text: "Аналітичне мислення та любов до нестандартних рішень, підтверджені першими місцями з математики, фізики, географії та 2-м місцем із біології.",
        },
        {
          index: "03",
          eyebrow: "МОВА Й ЕСТЕТИКА",
          title: "Література, аргументація та смак",
          text: "Перше місце з української мови та літератури й натхнення класичною науковою фантастикою 80-х допомагають робити цифрові продукти виразними.",
        },
      ],
    },
    about: {
      eyebrow: "ПРО МЕНЕ",
      title: "Інженерний підхід\nі живий інтерес до деталей",
      body1:
        "Мене звати Морозов Іван Дмитрович. Я навчаюся у 8 класі на Хмельниччині та у вільний час проєктую власні вебсервіси — від 3D-симуляторів і PWA-читалок до аналітичних платформ.",
      body2:
        "Я щиро обожнюю дізнаватися щось нове: якщо тема чи технологія чіпляє, одразу занурююсь і перевіряю її на практиці — саме з цього інтересу народжуються і мої вебпроєкти, і результати на олімпіадах. Серед моїх сильних рис — пунктуальність, системність і вміння розкладати складні задачі на зрозумілі складові; на уроках алгебри та української мови люблю відкриті дискусії й аргументовано захищаю власні нестандартні рішення.",
      body3:
        "Поза навчанням мене надихають відеоігри, попкультура, комікси та класичний сай-фай 80-х (зокрема «Назад у майбутнє»). У роботі прагну вивіреного результату, де кожна деталь на своєму місці.",
      facts: [
        { label: "Статус", value: "Учень 8 класу" },
        { label: "Профіль EPAM", value: "Frontend Software Engineer" },
        { label: "Орієнтир", value: "НАУ «ХАІ» · Інженерія та IT" },
        { label: "Регіон", value: "Хмельницька область, Україна" },
      ],
    },
    skills: {
      eyebrow: "ТЕХНІЧНИЙ СТЕК І МОВИ",
      title: "Інструменти, на яких\nбудую проєкти",
      subtitle:
        "Практичний стек, перевірений у реальних деплоях на Vercel — без штучних відсотків, лише те, чим користуюся в коді.",
      groups: {
        frontend: { index: "01", title: "Frontend та 3D-веб" },
        tools: { index: "02", title: "Інструменти й бекенд" },
        languages: { index: "03", title: "Мови спілкування" },
      },
      languageNames: {
        uk: "Українська",
        ru: "Російська",
        en: "Англійська",
      },
      languageLevels: {
        native: "Рідна · олімпіадний рівень",
        fluent: "Вільне володіння",
        technical: "Технічна / документація",
      },
    },
    projects: {
      eyebrow: "ДОСЯГНЕННЯ У ВЕБІ · VERCEL",
      title: "Опубліковані проєкти",
      subtitle:
        "Реальні вебзастосунки, створені з нуля та розгорнуті в продакшн на Vercel.",
      visit: "Відкрити сайт",
      code: "Код",
      items: {
        nousmatrix: {
          role: "Аналітична платформа · Full-stack",
          description:
            "Інтерактивний аудитор білдів і бойовий симулятор із таблицями лідерів, кешуванням в Upstash Redis, автовизначенням мови та експортом карток.",
        },
        potionscraft: {
          role: "Інтерактивний 3D-симулятор",
          description:
            "Інтерактивний посібник і симулятор зіллєваріння Minecraft з об’ємними 3D-пляшками на React Three Fiber та Three.js.",
        },
        comicflow: {
          role: "PWA-застосунок для читання",
          description:
            "Прогресивний вебзастосунок для читання коміксів із розумною нарізкою панелей, офлайн-режимом через Service Worker і плавною навігацією.",
        },
        popshop: {
          role: "Інтерактивна 3D-вітрина",
          description:
            "Експериментальний онлайн-магазин із 3D-сценами на Three.js, плавними мікровзаємодіями та валідацією даних.",
        },
        sugario: {
          role: "Брендовий лендінг · Motion UI",
          description:
            "Атмосферний лендінг крафтового бренду цукерок із фоновим відео, glassmorphism-картками та плавною хореографією появи елементів під час прокручування.",
        },
        justbetterimages: {
          role: "Шкільний вебінструмент",
          description:
            "Легкий браузерний сервіс для швидкого покращення та обробки зображень безпосередньо на стороні клієнта.",
        },
        filmspace: {
          role: "Медіа-каталог",
          description:
            "Вебзастосунок для зручного пошуку, перегляду добірок і знайомства зі світом кіно.",
        },
      },
    },
    timeline: {
      eyebrow: "ЛІНІЯ ПРОГРЕСУ",
      title: "Від першого сайту\nдо системної інженерії",
      subtitle:
        "Коротка хронологія ключових етапів росту — від перших сторінок на HTML до 3D-застосунків і обласних олімпіад.",
      steps: [
        {
          step: "01",
          tag: "СТАРТ",
          title: "Перші кроки у вебі",
          text: "Створив перші вебсторінки (my-first-site, FilmSpace), опанував HTML, CSS, JavaScript та деплой на Vercel.",
        },
        {
          step: "02",
          tag: "3D ТА PWA",
          title: "Власні продукти",
          text: "Перейшов до складних інтерфейсів: 3D-симулятор PotionsCraft, PWA-читалка ComicFlow, аналітика NousMatrix із Redis та анімаційний Sugario.",
        },
        {
          step: "03",
          tag: "ОЛІМПІАДИ",
          title: "Академічна база",
          text: "Похвальні листи за 5–7 класи, 6 олімпіад I етапу на Хмельниччині (4 перших місця) та вихід на II етап із фізики, математики й мови/літератури.",
        },
        {
          step: "04",
          tag: "ВЕКТОР",
          title: "Курс на НАУ «ХАІ»",
          text: "Поглиблені фізика та математика, профільний ліцей/коледж після 9 класу й розвиток на перетині Frontend-інженерії та практичного ШІ.",
        },
      ],
    },
    roadmap: {
      eyebrow: "ПРОФОРІЄНТАЦІЯ ТА ВЕКТОР",
      title: "Світ професій\nі освітній маршрут",
      intro:
        "Свій майбутній вектор я бачу на перетині точних наук, фронтенд-інженерії та систем «людина — машина» з практичним застосуванням штучного інтелекту.",
      cards: [
        {
          index: "01",
          eyebrow: "EPAM CAREER TEST",
          title: "Frontend Software Engineer",
          text: "Результат профорієнтаційного тесту EPAM Campus точно збігся з моїм захопленням вебдизайном і логікою коду. Розглядав інженерію, криміналістику та адвокатуру, але саме технічний напрям розкриває мої сильні сторони найповніше.",
          points: [
            "Поєднання візуалу, логіки коду та практичного ШІ",
            "Наполегливість, гнучке мислення й аргументація ідей",
            "Уважність до деталей користувацького досвіду",
          ],
          linkLabel: "Тест EPAM Campus",
          linkUrl: "https://campus.epam.ua/ua/career-test",
        },
        {
          index: "02",
          eyebrow: "ОСВІТНІЙ МАРШРУТ",
          title: "Курс на НАУ «ХАІ»",
          text: "Базовий орієнтир — сильна інженерна й математична школа Національного аерокосмічного університету «ХАІ». Ключовий акцент на найближчі роки — поглиблені фізика та математика.",
          points: [
            "Після 9 класу — профільний ліцей або коледж при ХАІ",
            "Вступ на профільну інженерно-технічну спеціальність",
            "Початок практичної роботи в індустрії на старших курсах",
          ],
        },
        {
          index: "03",
          eyebrow: "ЦІННОСТІ ТА ПЛАН",
          title: "Баланс якості й інтересу",
          text: "Для мене важливі зріле професійне оточення без токсичності, автономія в рішеннях і динамічні задачі без монотонної рутини.",
          points: [
            "Звузити вибір до 2–3 конкретних технічних спеціалізацій",
            "Дослідити ринок праці та реальні робочі обов’язки",
            "Перевірити напрями на практиці й ухвалити зважене рішення",
          ],
        },
      ],
    },
    achievements: {
      eyebrow: "АКАДЕМІЧНИЙ ШЛЯХ",
      title: "Навчання та олімпіади",
      subtitle:
        "Похвальні листи та результати предметних олімпіад Хмельницької області.",
      cards: {
        honors: {
          title: "Похвальні листи",
          caption: "Високі досягнення у навчанні",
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
      eyebrow: "ЗВ’ЯЗОК ТА ДОКУМЕНТ",
      title: "Відкритий до нових\nзадач і проєктів.",
      intro:
        "Увесь відкритий код доступний на GitHub, а резюме можна в один клік зберегти в охайний PDF-документ для конкурсів, МАН чи портфоліо.",
      printCta: "Зберегти резюме у PDF",
      copyCta: "Скопіювати посилання",
      copiedCta: "Скопійовано ✓",
      locationLabel: "Локація",
      locationValue: "Хмельницька область, Україна",
      reposLabel: "Репозиторії",
      reposValue: "Відкритий код проєктів",
    },
    footer: {
      rights: "Морозов Іван Дмитрович",
      location: "Хмельницька область · 2026",
      backToTop: "Догори",
    },
  },

  en: {
    meta: {
      title: "Ivan Morozov — Resume & Portfolio",
      description:
        "Resume and academic achievements of Ivan Dmytrovych Morozov: Vercel web engineering projects, tech stack, honor certificates, Khmelnytskyi regional olympiad awards, and career roadmap.",
    },
    brand: {
      monogram: "Ivan Morozov",
      subtitle: "RESUME",
    },
    nav: {
      about: "About",
      skills: "Stack",
      projects: "Projects",
      roadmap: "Roadmap",
      achievements: "Achievements",
      contact: "Contact",
      menu: "Menu",
      close: "Close",
      pdf: "PDF",
      pdfAria: "Save or print resume as PDF",
    },
    hero: {
      eyebrow: "KHMELNYTSKYI REGION · GRADE 8 · FRONTEND & 3D WEB",
      nameFirst: "Ivan Morozov",
      namePatronymic: "Dmytrovych",
      tagline:
        "Building interactive web applications and 3D interfaces—pairing the precision of algebra and physics with visual taste and unconventional problem-solving.",
      ctaPrimary: "Explore web projects",
      ctaSecondary: "Academic achievements",
      photoCaptionTitle: "Author Portrait",
      photoCaptionSub: "Khmelnytskyi Region, 2026",
      stats: [
        { value: "7+", label: "Vercel deployments" },
        { value: "6", label: "Stage I olympiads" },
        { value: "4×1st", label: "first-place awards" },
        { value: "5–7", label: "grades with honors" },
      ],
    },
    directions: {
      eyebrow: "THREE PERSPECTIVES",
      title: "Scientific precision.\nExpressive web craft.",
      intro:
        "Algorithms, physical laws, and visual composition inspire me equally. From academic olympiads to live production web apps, every challenge becomes hands-on craft.",
      cards: [
        {
          index: "01",
          eyebrow: "FRONTEND & 3D",
          title: "Interactive UI & 3D Web",
          text: "Building modern applications with React, Three.js, and PWA standards—crafted with fluid scroll choreography and deployed on Vercel.",
        },
        {
          index: "02",
          eyebrow: "EXACT SCIENCES",
          title: "Algebra, Physics & Systems",
          text: "Structured analytical thinking and non-standard solutions backed by 1st-place finishes in Mathematics, Physics, and Geography, plus 2nd in Biology.",
        },
        {
          index: "03",
          eyebrow: "LANGUAGE & TASTE",
          title: "Literature, Debate & Aesthetics",
          text: "A 1st-place finish in Ukrainian Language & Literature—and a love for classic 80s sci-fi—sharpens my storytelling and editorial sense on the web.",
        },
      ],
    },
    about: {
      eyebrow: "ABOUT",
      title: "Engineering discipline\nand curiosity for details",
      body1:
        "My name is Ivan Dmytrovych Morozov. I am an 8th-grade student in the Khmelnytskyi region of Ukraine who designs and ships real web applications—from 3D simulators and offline-ready PWA readers to analytical platforms.",
      body2:
        "I genuinely love learning new things: whenever an idea or technology sparks my interest, I dive straight in and test it in practice—which is what drives both my web builds and my olympiad results. My core strengths are punctuality, systemic thinking, and breaking complex problems into clear steps; in algebra and language classes, I enjoy open discussions and defending original approaches outside the standard template.",
      body3:
        "Outside class, I am drawn to video games, pop culture, comics, and classic 1980s sci-fi cinema (especially Back to the Future). In every build, I aim for a crafted result where every detail belongs.",
      facts: [
        { label: "Status", value: "8th-Grade Student" },
        { label: "EPAM Profile", value: "Frontend Software Engineer" },
        { label: "Target Track", value: "KhAI · Engineering & IT" },
        { label: "Location", value: "Khmelnytskyi Oblast, Ukraine" },
      ],
    },
    skills: {
      eyebrow: "TECH STACK & LANGUAGES",
      title: "Tools powering\nmy shipped work",
      subtitle:
        "A practical stack battle-tested in live Vercel deployments—no arbitrary percentage bars, only technologies used in real code.",
      groups: {
        frontend: { index: "01", title: "Frontend & 3D Web" },
        tools: { index: "02", title: "Tools & Infrastructure" },
        languages: { index: "03", title: "Spoken Languages" },
      },
      languageNames: {
        uk: "Ukrainian",
        ru: "Russian",
        en: "English",
      },
      languageLevels: {
        native: "Native · Olympiad 1st place",
        fluent: "Fluent",
        technical: "Technical / Documentation",
      },
    },
    projects: {
      eyebrow: "WEB ACHIEVEMENTS · VERCEL",
      title: "Shipped Projects",
      subtitle:
        "Real-world web applications designed, engineered, and deployed live on Vercel.",
      visit: "Visit live site",
      code: "Code",
      items: {
        nousmatrix: {
          role: "Analytical Platform · Full-stack",
          description:
            "Interactive build auditor and combat simulator featuring leaderboards, Upstash Redis caching, automatic language detection, and shareable card exports.",
        },
        potionscraft: {
          role: "Interactive 3D Simulator",
          description:
            "Interactive Minecraft potions guide and brewing simulator with real-time 3D bottles built in React Three Fiber and Three.js.",
        },
        comicflow: {
          role: "Progressive Web App Reader",
          description:
            "Offline-capable PWA comic reader engineered with smart panel slicing, Service Worker caching, and fluid reading controls.",
        },
        popshop: {
          role: "Interactive 3D Storefront",
          description:
            "Experimental 3D e-commerce experience powered by React 19, Three.js scenes, responsive micro-interactions, and schema validation.",
        },
        sugario: {
          role: "Brand Landing · Motion UI",
          description:
            "Atmospheric artisanal candy brand landing page featuring looping ambient video, glassmorphic cards, and smooth blur-to-sharp scroll-reveal choreography.",
        },
        justbetterimages: {
          role: "School Web Utility",
          description:
            "Lightweight client-side web tool built to enhance and process image quality directly in the browser.",
        },
        filmspace: {
          role: "Cinema Discovery App",
          description:
            "Curated web interface for exploring films, collections, and visual cinema metadata.",
        },
      },
    },
    timeline: {
      eyebrow: "PROGRESS TIMELINE",
      title: "From first webpage\nto systems engineering",
      subtitle:
        "A brief chronology of key milestones—from early HTML experiments to 3D web apps and regional academic olympiads.",
      steps: [
        {
          step: "01",
          tag: "START",
          title: "First Steps on the Web",
          text: "Built initial websites (my-first-site, FilmSpace), mastering core HTML, CSS, JavaScript, and Vercel deployments.",
        },
        {
          step: "02",
          tag: "3D & PWA",
          title: "Interactive Products",
          text: "Advanced to rich applications: 3D PotionsCraft simulator, offline PWA ComicFlow, Redis-backed NousMatrix, and motion-driven Sugario.",
        },
        {
          step: "03",
          tag: "OLYMPIADS",
          title: "Academic Foundation",
          text: "Honor Certificates in grades 5–7, 6 Stage I olympiads in Khmelnytskyi Region (four 1st places), advancing to Stage II in Physics, Math & Language/Lit.",
        },
        {
          step: "04",
          tag: "HORIZON",
          title: "Course to KhAI",
          text: "Deepening Physics & Math, aiming for KhAI lyceum/college after Grade 9 and a career uniting Frontend Engineering with practical AI.",
        },
      ],
    },
    roadmap: {
      eyebrow: "CAREER VECTOR & PLAN",
      title: "Future Professions\n& Educational Roadmap",
      intro:
        "I envision my future at the intersection of exact sciences, frontend engineering, and human–machine systems enhanced by practical AI.",
      cards: [
        {
          index: "01",
          eyebrow: "EPAM CAREER TEST",
          title: "Frontend Software Engineer",
          text: "The EPAM Campus career assessment matched my passion for combining visual design with code logic. Having weighed engineering, forensics, and law, technology gives me the strongest fit for analytical precision.",
          points: [
            "Blending interface aesthetics, code logic, and practical AI",
            "Persistence, flexible thinking, and clear argumentation",
            "Careful attention to user-experience details",
          ],
          linkLabel: "EPAM Career Test",
          linkUrl: "https://campus.epam.ua/ua/career-test",
        },
        {
          index: "02",
          eyebrow: "EDUCATIONAL ROUTE",
          title: "Path to KhAI University",
          text: "My primary academic goal is the National Aerospace University (KhAI), known for its rigorous engineering and mathematics foundation, built on deep Physics and Math preparation.",
          points: [
            "After Grade 9: specialized technical lyceum or college at KhAI",
            "University degree in an engineering & technology field",
            "Early industry experience alongside upper-level studies",
          ],
        },
        {
          index: "03",
          eyebrow: "VALUES & NEXT STEPS",
          title: "Craft, Autonomy & Growth",
          text: "I value a mature, non-toxic professional environment, room for thoughtful solutions over rigid micromanagement, and dynamic work free from monotony.",
          points: [
            "Narrow down to 2–3 focused technical specializations",
            "Analyze the real job market and day-to-day responsibilities",
            "Validate choices through hands-on projects before committing",
          ],
        },
      ],
    },
    achievements: {
      eyebrow: "ACADEMIC RECORD",
      title: "Honors & Olympiads",
      subtitle:
        "Certificates of Merit and Khmelnytskyi regional subject olympiad results.",
      cards: {
        honors: {
          title: "Honor Certificates",
          caption: "Academic excellence across grades",
          gradeSuffix: "Grade",
          completedText: "Certificate of Merit for high academic achievement",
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
      eyebrow: "CONTACT & DOCUMENT",
      title: "Open to new\nchallenges & projects.",
      intro:
        "All public source code lives on GitHub, and this resume exports cleanly to a print-ready PDF document in a single click.",
      printCta: "Save resume as PDF",
      copyCta: "Copy resume link",
      copiedCta: "Copied ✓",
      locationLabel: "Location",
      locationValue: "Khmelnytskyi Region, Ukraine",
      reposLabel: "Repositories",
      reposValue: "Open-source project code",
    },
    footer: {
      rights: "Ivan Dmytrovych Morozov",
      location: "Khmelnytskyi Region · 2026",
      backToTop: "Back to top",
    },
  },
};
