import type { Locale } from "@/data/content";

export type ProjectIcon =
  | "code"
  | "graduation"
  | "bot"
  | "shield"
  | "clipboard"
  | "eye"
  | "home"
  | "heart"
  | "scan"
  | "users"
  | "vote"
  | "calculator"
  | "calendar"
  | "star"
  | "bank"
  | "school";

export type Project = {
  slug: string;
  name: string;
  year: string;
  icon: ProjectIcon;
  /** Two colours used to paint the generated cover */
  tint: [string, string];
  cover?: string;
  /** "phone" covers are already framed, so they are shown full-bleed */
  device?: "phone";
  stack: string[];
  repo: string;
  live?: string;
  featured?: boolean;
  text: Record<Locale, { kind: string; summary: string; points: string[] }>;
};

export const projects: Project[] = [
  {
    slug: "kodx",
    cover: "/projects/kodx.jpg",
    name: "kodx.uz",
    year: "2026",
    icon: "code",
    tint: ["#d4b373", "#6b4f1d"],
    stack: ["Django", "Judge0", "PostgreSQL", "Celery", "Docker"],
    repo: "https://github.com/SoliyevNurbek/kodx",
    featured: true,
    text: {
      uz: {
        kind: "Ta'lim platformasi · Online judge",
        summary:
          "Codeforces, Kep.uz va Robocontest uslubidagi dasturlash platformasi: masalalar, testlar, loyihalar va jonli musobaqalar bitta joyda.",
        points: ["146 ta vazifa: 72 kod masala, 48 test, 26 loyiha", "Judge0 orqali avtomatik tekshiruv", "ICPC/IOI kontestlar, Elo reyting, nishonlar"]
      },
      en: {
        kind: "EdTech platform · Online judge",
        summary:
          "A Codeforces-style programming platform with problems, quizzes, projects and live contests in one place.",
        points: ["146 tasks: 72 coding problems, 48 quizzes, 26 projects", "Automatic grading with Judge0", "ICPC/IOI contests, Elo rating, badges"]
      },
      ru: {
        kind: "EdTech-платформа · Online judge",
        summary:
          "Платформа по программированию в стиле Codeforces: задачи, тесты, проекты и живые контесты в одном месте.",
        points: ["146 заданий: 72 задачи, 48 тестов, 26 проектов", "Автопроверка через Judge0", "Контесты ICPC/IOI, Elo-рейтинг, награды"]
      }
    }
  },
  {
    slug: "eduverse",
    cover: "/projects/eduverse.jpg",
    name: "EDUVERSE",
    year: "2026",
    icon: "graduation",
    tint: ["#8fb4ff", "#1c2b55"],
    stack: ["Laravel 13", "React", "TypeScript", "Tailwind", "MySQL"],
    repo: "https://github.com/SoliyevNurbek/EDUVERSE-SAAS-",
    featured: true,
    text: {
      uz: {
        kind: "Multi-tenant SaaS · Ta'lim marketpleysi",
        summary:
          "O'quv markazlari uchun SaaS marketpleys: kurs studiyasi, yozilish, to'lov tasdiqlash, ota-ona portali va Telegram integratsiyasi.",
        points: ["OTP orqali kirish va rollar", "Kurs studiyasi va o'quvchi progressi", "Markaz va platforma admin panellari"]
      },
      en: {
        kind: "Multi-tenant SaaS · EdTech marketplace",
        summary:
          "A SaaS marketplace for learning centres: course studio, enrolment, payment confirmation, parent portal and Telegram linking.",
        points: ["OTP sign-in and role model", "Course studio and student progress", "Centre and platform admin consoles"]
      },
      ru: {
        kind: "Multi-tenant SaaS · EdTech-маркетплейс",
        summary:
          "SaaS-маркетплейс для учебных центров: студия курсов, запись, подтверждение оплаты, портал родителей и Telegram.",
        points: ["Вход по OTP и система ролей", "Студия курсов и прогресс учеников", "Админ-панели центра и платформы"]
      }
    }
  },
  {
    slug: "sellora",
    name: "Sellora AI",
    year: "2026",
    icon: "bot",
    tint: ["#7dd3fc", "#0b3b5c"],
    cover: "/projects/sellora.jpg",
    stack: ["Node.js", "TypeScript", "Prisma", "PostgreSQL", "Next.js", "LLM"],
    repo: "https://github.com/SoliyevNurbek/aisellora",
    featured: true,
    text: {
      uz: {
        kind: "AI SaaS · Telegram savdo yordamchisi",
        summary:
          "Har bir sotuvchiga alohida ish maydoni beradigan AI savdo yordamchisi: mahsulotlar, FAQ, lidlar va suhbatlar CRM bilan.",
        points: ["Telegram bot orqali 24/7 sotuv", "Har bir sotuvchi uchun izolyatsiya qilingan ma'lumot", "Next.js admin panel va CRM"]
      },
      en: {
        kind: "AI SaaS · Telegram sales assistant",
        summary:
          "A multi-tenant AI sales assistant: every seller gets an isolated workspace for products, FAQs, leads and conversations with CRM.",
        points: ["24/7 selling through a Telegram bot", "Isolated data per seller", "Next.js admin console and CRM"]
      },
      ru: {
        kind: "AI SaaS · Telegram-ассистент продаж",
        summary:
          "AI-ассистент продаж: у каждого продавца своё пространство для товаров, FAQ, лидов и диалогов с CRM.",
        points: ["Продажи 24/7 через Telegram-бота", "Изоляция данных каждого продавца", "Админ-панель на Next.js и CRM"]
      }
    }
  },
  {
    slug: "sentrashield",
    cover: "/projects/sentrashield.jpg",
    name: "SentraShield",
    year: "2026",
    icon: "shield",
    tint: ["#c4a1ff", "#2b1650"],
    stack: ["Python", "FastAPI", "WebSocket", "Next.js", "ML"],
    repo: "https://github.com/SoliyevNurbek/AI-fraud-detection",
    featured: true,
    text: {
      uz: {
        kind: "AI + FinTech · Firibgarlikni aniqlash",
        summary:
          "Tranzaksiyalarni real vaqtda tahlil qilib, AI va qoidalar asosida shubhali harakatlarni aniqlaydigan SaaS MVP.",
        points: ["Real vaqtli risk baholash", "WebSocket orqali jonli monitoring", "AI va qoida dvigateli birgalikda"]
      },
      en: {
        kind: "AI + FinTech · Fraud detection",
        summary:
          "A SaaS MVP that scores transactions in real time and flags suspicious activity with AI plus a rules engine.",
        points: ["Real-time risk scoring", "Live monitoring over WebSocket", "AI and rule engine combined"]
      },
      ru: {
        kind: "AI + FinTech · Антифрод",
        summary:
          "SaaS MVP, который в реальном времени оценивает транзакции и находит подозрительные действия с помощью AI и правил.",
        points: ["Оценка риска в реальном времени", "Живой мониторинг через WebSocket", "AI и движок правил вместе"]
      }
    }
  },
  {
    slug: "edu-test",
    cover: "/projects/edu-test.jpg",
    name: "EDU Test System",
    year: "2026",
    icon: "clipboard",
    tint: ["#6ee7b7", "#0f3d32"],
    stack: ["Laravel 13", "React 19", "Redis", "MySQL", "Docker", "CI/CD"],
    repo: "https://github.com/SoliyevNurbek/EDU-TEST-SYSTEM",
    featured: true,
    text: {
      uz: {
        kind: "Multi-tenant SaaS · Test tizimi",
        summary:
          "Ta'lim muassasalari uchun test SaaS: backend va frontend REST API orqali bog'langan ikki mustaqil ilova.",
        points: ["Laravel + Sanctum, Redis navbatlari", "React 19 + TanStack Query SPA", "Docker va GitHub Actions CI"]
      },
      en: {
        kind: "Multi-tenant SaaS · Testing system",
        summary:
          "A testing SaaS for schools: backend and frontend are two independent apps that talk only over a REST API.",
        points: ["Laravel + Sanctum, Redis queues", "React 19 + TanStack Query SPA", "Docker and GitHub Actions CI"]
      },
      ru: {
        kind: "Multi-tenant SaaS · Система тестирования",
        summary:
          "SaaS для тестирования в учебных заведениях: backend и frontend — два независимых приложения на REST API.",
        points: ["Laravel + Sanctum, очереди Redis", "SPA на React 19 + TanStack Query", "Docker и CI на GitHub Actions"]
      }
    }
  },
  {
    slug: "nazoratai",
    cover: "/projects/nazoratai.jpg",
    name: "NazoratAI",
    year: "2026",
    icon: "eye",
    tint: ["#fca5a5", "#4a1616"],
    stack: ["Python", "Flask", "SQLite", "JavaScript"],
    repo: "https://github.com/itcoder4243-sketch/2-nazoratai",
    featured: true,
    text: {
      uz: {
        kind: "EdTech · Onlayn nazorat ishi",
        summary:
          "Har bir o'quvchiga alohida savollar beriladigan, ko'chirishdan himoyalangan onlayn nazorat ishi tizimi.",
        points: ["Server tomonidagi taymer va avto-saqlash", "Ko'chirishga qarshi nazorat va suv belgisi", "Ustoz paneli: ball, izoh, statistika"]
      },
      en: {
        kind: "EdTech · Online exam system",
        summary:
          "An online exam system where every student gets their own questions, with built-in anti-cheating controls.",
        points: ["Server-side timer and autosave", "Anti-cheating controls and watermark", "Teacher console: grades, comments, stats"]
      },
      ru: {
        kind: "EdTech · Онлайн-контрольная",
        summary:
          "Система онлайн-контрольных: каждому ученику свои вопросы и встроенная защита от списывания.",
        points: ["Таймер на сервере и автосохранение", "Защита от списывания и водяной знак", "Панель учителя: баллы, комментарии, статистика"]
      }
    }
  },
  {
    slug: "smartplan",
    cover: "/projects/smartplan.jpg",
    name: "SmartPlanAI",
    year: "2026",
    icon: "home",
    tint: ["#fcd34d", "#4a3608"],
    stack: ["Python", "Flask", "3D", "Algorithms"],
    repo: "https://github.com/SoliyevNurbek/SmartPlanAI",
    text: {
      uz: { kind: "AI · Arxitektura", summary: "Parametrlar bo'yicha 2D va 3D uy rejalarini avtomatik yaratadigan veb-ilova.", points: [] },
      en: { kind: "AI · Architecture", summary: "A web app that generates 2D and 3D house plans from a few parameters.", points: [] },
      ru: { kind: "AI · Архитектура", summary: "Веб-приложение, которое по параметрам генерирует 2D и 3D планы дома.", points: [] }
    }
  },
  {
    slug: "aisymptom",
    cover: "/projects/aisymptom.jpg",
    name: "AI Symptom Assistant",
    year: "2026",
    icon: "heart",
    tint: ["#f9a8d4", "#4a1535"],
    stack: ["Python", "Flask", "Gemini API", "Telegram"],
    repo: "https://github.com/SoliyevNurbek/AISymptom",
    text: {
      uz: { kind: "AI · Sog'liq", summary: "Simptomlar bo'yicha umumiy yo'l-yo'riq beradigan veb-ilova va Telegram bot, 4 tilda.", points: [] },
      en: { kind: "AI · Health", summary: "A web app and Telegram bot that gives general triage guidance from symptoms, in 4 languages.", points: [] },
      ru: { kind: "AI · Здоровье", summary: "Веб-приложение и Telegram-бот с общими рекомендациями по симптомам на 4 языках.", points: [] }
    }
  },
  {
    slug: "cyberscan",
    cover: "/projects/cyberscan.jpg",
    name: "CyberScan Pro",
    year: "2026",
    icon: "scan",
    tint: ["#67e8f9", "#0c3640"],
    stack: ["JavaScript", "Vercel Serverless", "Security"],
    repo: "https://github.com/SoliyevNurbek/urlscan",
    live: "https://urlscan-roan.vercel.app",
    text: {
      uz: { kind: "Kiberxavfsizlik", summary: "Domenni malware, SSL, DNS, HTTP sarlavhalar va CVE bo'yicha 20+ tekshiruvdan o'tkazadigan skaner.", points: [] },
      en: { kind: "Cyber security", summary: "A scanner that runs 20+ checks on a domain: malware, SSL, DNS, HTTP headers and CVEs.", points: [] },
      ru: { kind: "Кибербезопасность", summary: "Сканер, который проверяет домен по 20+ параметрам: malware, SSL, DNS, заголовки HTTP и CVE.", points: [] }
    }
  },
  {
    slug: "safework",
    cover: "/projects/safework.jpg",
    name: "SafeWork System",
    year: "2026",
    icon: "users",
    tint: ["#a7f3d0", "#123a2c"],
    stack: ["Django", "RBAC", "PostgreSQL"],
    repo: "https://github.com/SoliyevNurbek/safework-system",
    text: {
      uz: { kind: "Korporativ platforma", summary: "Rahbar va ishchi rollari uchun alohida dashboardlar va huquqlar boshqaruviga ega platforma.", points: [] },
      en: { kind: "Enterprise platform", summary: "A multi-role platform with separate dashboards and permissions for managers and workers.", points: [] },
      ru: { kind: "Корпоративная платформа", summary: "Платформа с отдельными кабинетами и правами для руководителей и сотрудников.", points: [] }
    }
  },
  {
    slug: "openbudget",
    cover: "/projects/openbudget.jpg",
    device: "phone",
    name: "OpenBudget Bot",
    year: "2026",
    icon: "vote",
    tint: ["#93c5fd", "#10294f"],
    stack: ["aiogram 3", "FastAPI", "SQLAlchemy", "APScheduler"],
    repo: "https://github.com/SoliyevNurbek/openbudjetsn.uz",
    text: {
      uz: { kind: "Telegram bot", summary: "OpenBudget uchun ovoz, referal, reyting va admin statistikasiga ega production darajadagi bot.", points: [] },
      en: { kind: "Telegram bot", summary: "A production-grade OpenBudget bot with voting flow, referrals, leaderboard and admin stats.", points: [] },
      ru: { kind: "Telegram-бот", summary: "Production-бот для OpenBudget: голосование, рефералы, рейтинг и статистика для админа.", points: [] }
    }
  },
  {
    slug: "president-math",
    cover: "/projects/president-math.jpg",
    device: "phone",
    name: "President School Math",
    year: "2026",
    icon: "calculator",
    tint: ["#fde68a", "#47370c"],
    stack: ["Node.js", "Telegram Mini App", "SQLite"],
    repo: "https://github.com/itcoder4243-sketch/matematikatestbot",
    text: {
      uz: { kind: "Telegram Mini App", summary: "1–4-sinf o'quvchilarini Prezident maktablariga tayyorlaydigan matematika platformasi.", points: [] },
      en: { kind: "Telegram Mini App", summary: "A maths platform that prepares grade 1–4 pupils for Presidential Schools.", points: [] },
      ru: { kind: "Telegram Mini App", summary: "Платформа по математике для подготовки учеников 1–4 классов к Президентским школам.", points: [] }
    }
  },
  {
    slug: "planios",
    cover: "/projects/planios.jpg",
    device: "phone",
    name: "Planios",
    year: "2026",
    icon: "calendar",
    tint: ["#c7d2fe", "#1e2350"],
    stack: ["SwiftUI", "React Native", "Expo"],
    repo: "https://github.com/SoliyevNurbek/planios",
    text: {
      uz: { kind: "Mobil ilova", summary: "Real rejalashtirish, fokus vaqti va ko'rinadigan progress uchun iOS va Android ilova.", points: [] },
      en: { kind: "Mobile app", summary: "An iOS and Android app for realistic planning, protected focus time and visible progress.", points: [] },
      ru: { kind: "Мобильное приложение", summary: "Приложение для iOS и Android: реалистичное планирование, фокус-время и прогресс.", points: [] }
    }
  },
  {
    slug: "ratingnt",
    cover: "/projects/ratingnt.jpg",
    name: "RatingNT",
    year: "2026",
    icon: "star",
    tint: ["#fdba74", "#4a2408"],
    stack: ["PHP", "MySQL"],
    repo: "https://github.com/SoliyevNurbek/ratingnt.uz",
    text: {
      uz: { kind: "Ta'lim sifati", summary: "O'qituvchilarni anonim baholash va fikr-mulohaza qoldirish platformasi.", points: [] },
      en: { kind: "Education quality", summary: "A platform for anonymous teacher ratings and feedback.", points: [] },
      ru: { kind: "Качество обучения", summary: "Платформа анонимной оценки преподавателей и обратной связи.", points: [] }
    }
  },
  {
    slug: "bankilova",
    cover: "/projects/bankilova.jpg",
    name: "Bankilova",
    year: "2026",
    icon: "bank",
    tint: ["#86efac", "#0f3a1f"],
    stack: ["Python", "Flask", "SQL"],
    repo: "https://github.com/SoliyevNurbek/bankilova",
    text: {
      uz: { kind: "FinTech demo", summary: "Ro'yxatdan o'tish, pul o'tkazma, to'lovlar va tranzaksiya tarixiga ega onlayn bank.", points: [] },
      en: { kind: "FinTech demo", summary: "An online bank demo with sign-up, transfers, bill payments and transaction history.", points: [] },
      ru: { kind: "FinTech-демо", summary: "Демо онлайн-банка: регистрация, переводы, оплата услуг и история транзакций.", points: [] }
    }
  },
  {
    slug: "edumvp",
    cover: "/projects/edumvp.jpg",
    name: "EduMVP Portal",
    year: "2026",
    icon: "school",
    tint: ["#d8b4fe", "#36174d"],
    stack: ["Python", "Flask", "SQL"],
    repo: "https://github.com/SoliyevNurbek/EDU_NT",
    text: {
      uz: { kind: "Akademik portal", summary: "Talabalar, o'qituvchilar va dars jadvalini boshqarish uchun akademik portal.", points: [] },
      en: { kind: "Academic portal", summary: "An academic portal for managing students, teachers and timetables.", points: [] },
      ru: { kind: "Академический портал", summary: "Портал для управления студентами, преподавателями и расписанием.", points: [] }
    }
  }
];
