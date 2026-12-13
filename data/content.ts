export type Locale = "uz" | "en" | "ru";

export const defaultLocale: Locale = "uz";
export const locales: Locale[] = ["uz", "en", "ru"];

export const SITE_URL = "https://www.soliyevnurbek.uz";

export const profile = {
  name: "Nurbek Soliyev",
  altName: "Soliyev Nurbek",
  email: "soliyevnurbek4243@gmail.com",
  phone: "+998937394243",
  phoneDisplay: "+998 93 739 42 43",
  github: "https://github.com/SoliyevNurbek",
  github2: "https://github.com/itcoder4243-sketch",
  telegram: "https://t.me/SoliyevNurbek",
  instagram: "https://instagram.com/nurbek_42_43",
  linkedin: "https://www.linkedin.com/in/nurbek-soliyev-a987b8302/",
  upwork: "https://www.upwork.com/freelancers/~017af7bf97bb2b4b6b"
};

const uz = {
  meta: {
    title: "Nurbek Soliyev — AI va Full-Stack dasturchi | Portfolio",
    description:
      "Nurbek Soliyev (Soliyev Nurbek) — AI, SaaS va Full-Stack dasturchi. Ta'lim platformalari, AI yordamchilar, Telegram botlar va biznes tizimlarini quraman. Loyihalar va aloqa."
  },
  nav: {
    about: "Men haqimda",
    work: "Loyihalar",
    services: "Xizmatlar",
    skills: "Stack",
    contact: "Aloqa",
    cta: "Loyiha boshlash"
  },
  hero: {
    status: "Yangi loyihalarga ochiqman",
    kicker: "AI · SaaS · Full-Stack",
    titleA: "Biznes uchun",
    titleB: "aqlli tizimlar",
    titleC: "quraman.",
    lead:
      "Men Nurbek Soliyev — sun'iy intellekt, SaaS platformalar va Telegram ekotizimi bo'yicha dasturchiman. G'oyani arxitekturadan to ishlaydigan mahsulotgacha olib boraman.",
    primary: "Loyihalarni ko'rish",
    secondary: "Bog'lanish",
    location: "Jizzax · O'zbekiston",
    role: "AI & Full-Stack Developer",
    stats: [
      { value: "85+", label: "GitHub repozitoriy" },
      { value: "15+", label: "To'liq mahsulot" },
      { value: "2023", label: "Yildan beri kod yozaman" }
    ]
  },
  about: {
    eyebrow: "Men haqimda",
    title: "Chiroyli ekran emas — ishlaydigan tizim.",
    body: [
      "Mening ishim — murakkab jarayonni oddiy va ishonchli mahsulotga aylantirish. Ta'lim markazlari, o'quv platformalari, savdo va moliya uchun to'liq tizimlar quraman: backend arxitekturasi, admin panellar, AI integratsiya va Telegram botlar.",
      "Har bir loyihada xavfsizlik, tezlik va kengayuvchanlik birinchi o'rinda turadi. Kod toza, hujjatlashtirilgan va real foydalanuvchilarga tayyor bo'lishi kerak."
    ],
    facts: [
      { label: "Ta'lim", value: "Samarqand davlat universiteti", sub: "Axborot texnologiyalari" },
      { label: "Yo'nalish", value: "AI, SaaS, EdTech", sub: "Telegram Mini App va botlar" },
      { label: "Ish uslubi", value: "G'oyadan productiongacha", sub: "Arxitektura → MVP → deploy" }
    ]
  },
  work: {
    eyebrow: "Tanlangan ishlar",
    title: "Real foydalanuvchilar uchun qurilgan mahsulotlar.",
    lead: "Quyidagilar — GitHub'dagi eng kuchli loyihalarim. Har biri arxitekturadan deploygacha o'zim tomonimdan ishlab chiqilgan.",
    more: "Boshqa loyihalar",
    repo: "Kodni ko'rish",
    live: "Jonli demo",
    allRepos: "Barcha repozitoriylar"
  },
  services: {
    eyebrow: "Nima qila olaman",
    title: "G'oyangizni mahsulotga aylantiraman.",
    items: [
      { title: "AI integratsiya", body: "LLM yordamchilar, RAG, tasniflash va avtomatlashtirish — AI'ni real biznes jarayoniga ulayman." },
      { title: "SaaS platformalar", body: "Multi-tenant arxitektura, rollar, to'lovlar va admin panellar bilan to'liq platformalar." },
      { title: "Telegram botlar va Mini App", body: "Savdo, ta'lim va xizmat ko'rsatish uchun bot va Mini App'lar — admin panel bilan." },
      { title: "Ta'lim texnologiyalari", body: "Online judge, test tizimlari, LMS va o'quv markazlari uchun boshqaruv platformalari." }
    ]
  },
  process: {
    eyebrow: "Jarayon",
    title: "Aniq bosqichlar, kutilmagan holatlarsiz.",
    steps: [
      { title: "Tahlil", body: "Muammoni, foydalanuvchini va maqsadni aniqlaymiz." },
      { title: "Arxitektura", body: "Ma'lumotlar modeli, API va xavfsizlik rejasi." },
      { title: "Ishlab chiqish", body: "Tez iteratsiyalar, har bosqichda ko'rinadigan natija." },
      { title: "Ishga tushirish", body: "Deploy, monitoring va keyingi rivojlanish." }
    ]
  },
  skills: {
    eyebrow: "Texnologiyalar",
    title: "Ishonchli stack — har bir vazifaga mos vosita.",
    groups: [
      { title: "AI va ma'lumotlar", items: ["Machine Learning", "Computer Vision", "LLM / RAG", "PyTorch", "TensorFlow", "OpenCV"] },
      { title: "Backend", items: ["Python", "Django", "FastAPI", "Flask", "Laravel", "Node.js"] },
      { title: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"] },
      { title: "Infra va ma'lumotlar bazasi", items: ["PostgreSQL", "MySQL", "Redis", "Docker", "Vercel", "GitHub Actions"] }
    ]
  },
  contact: {
    eyebrow: "Aloqa",
    title: "Kuchli g'oyangiz bormi? Keling, uni birga quramiz.",
    lead: "Loyiha, hamkorlik yoki maslahat uchun yozing — odatda 24 soat ichida javob beraman.",
    write: "Telegram'da yozish",
    email: "Email yuborish"
  },
  footer: {
    rights: "Barcha huquqlar himoyalangan.",
    built: "Next.js bilan qurilgan"
  }
};

type Content = typeof uz;

const en: Content = {
  meta: {
    title: "Nurbek Soliyev — AI & Full-Stack Developer | Portfolio",
    description:
      "Nurbek Soliyev is an AI, SaaS and full-stack developer from Uzbekistan building education platforms, AI assistants, Telegram bots and business systems."
  },
  nav: { about: "About", work: "Work", services: "Services", skills: "Stack", contact: "Contact", cta: "Start a project" },
  hero: {
    status: "Available for new projects",
    kicker: "AI · SaaS · Full-Stack",
    titleA: "I build",
    titleB: "intelligent systems",
    titleC: "for business.",
    lead:
      "I'm Nurbek Soliyev — a developer focused on AI, SaaS platforms and the Telegram ecosystem. I take ideas from architecture all the way to a product that runs in production.",
    primary: "View my work",
    secondary: "Get in touch",
    location: "Jizzakh · Uzbekistan",
    role: "AI & Full-Stack Developer",
    stats: [
      { value: "85+", label: "GitHub repositories" },
      { value: "15+", label: "Complete products" },
      { value: "2023", label: "Writing code since" }
    ]
  },
  about: {
    eyebrow: "About",
    title: "Not just a pretty screen — a system that works.",
    body: [
      "My job is to turn complex processes into simple, reliable products. I build complete systems for learning centres, education platforms, commerce and finance: backend architecture, admin consoles, AI integration and Telegram bots.",
      "Security, speed and scalability come first in every project. Code should be clean, documented and ready for real users."
    ],
    facts: [
      { label: "Education", value: "Samarkand State University", sub: "Information technology" },
      { label: "Focus", value: "AI, SaaS, EdTech", sub: "Telegram Mini Apps and bots" },
      { label: "Approach", value: "Idea to production", sub: "Architecture → MVP → deploy" }
    ]
  },
  work: {
    eyebrow: "Selected work",
    title: "Products built for real users.",
    lead: "These are the strongest projects on my GitHub. Each one I designed and built end to end, from architecture to deployment.",
    more: "More projects",
    repo: "View code",
    live: "Live demo",
    allRepos: "All repositories"
  },
  services: {
    eyebrow: "What I do",
    title: "I turn your idea into a product.",
    items: [
      { title: "AI integration", body: "LLM assistants, RAG, classification and automation — AI wired into real business workflows." },
      { title: "SaaS platforms", body: "Complete platforms with multi-tenant architecture, roles, payments and admin consoles." },
      { title: "Telegram bots & Mini Apps", body: "Bots and Mini Apps for sales, education and service — with an admin panel." },
      { title: "Education technology", body: "Online judges, testing systems, LMS and management platforms for learning centres." }
    ]
  },
  process: {
    eyebrow: "Process",
    title: "Clear steps, no surprises.",
    steps: [
      { title: "Discovery", body: "We define the problem, the users and the goal." },
      { title: "Architecture", body: "Data model, API and security plan." },
      { title: "Build", body: "Fast iterations with visible progress at every step." },
      { title: "Launch", body: "Deployment, monitoring and what comes next." }
    ]
  },
  skills: {
    eyebrow: "Technology",
    title: "A dependable stack — the right tool for each job.",
    groups: [
      { title: "AI & data", items: ["Machine Learning", "Computer Vision", "LLM / RAG", "PyTorch", "TensorFlow", "OpenCV"] },
      { title: "Backend", items: ["Python", "Django", "FastAPI", "Flask", "Laravel", "Node.js"] },
      { title: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"] },
      { title: "Infra & databases", items: ["PostgreSQL", "MySQL", "Redis", "Docker", "Vercel", "GitHub Actions"] }
    ]
  },
  contact: {
    eyebrow: "Contact",
    title: "Have a strong idea? Let's build it together.",
    lead: "Write to me about a project, a partnership or advice — I usually reply within 24 hours.",
    write: "Message on Telegram",
    email: "Send an email"
  },
  footer: { rights: "All rights reserved.", built: "Built with Next.js" }
};

const ru: Content = {
  meta: {
    title: "Нурбек Солиев — AI и Full-Stack разработчик | Портфолио",
    description:
      "Нурбек Солиев (Nurbek Soliyev) — AI, SaaS и full-stack разработчик из Узбекистана. Образовательные платформы, AI-ассистенты, Telegram-боты и бизнес-системы."
  },
  nav: { about: "Обо мне", work: "Проекты", services: "Услуги", skills: "Стек", contact: "Контакты", cta: "Начать проект" },
  hero: {
    status: "Открыт для новых проектов",
    kicker: "AI · SaaS · Full-Stack",
    titleA: "Создаю",
    titleB: "умные системы",
    titleC: "для бизнеса.",
    lead:
      "Я Нурбек Солиев — разработчик в области AI, SaaS-платформ и экосистемы Telegram. Довожу идею от архитектуры до работающего продукта.",
    primary: "Смотреть проекты",
    secondary: "Связаться",
    location: "Джизак · Узбекистан",
    role: "AI & Full-Stack Developer",
    stats: [
      { value: "85+", label: "Репозиториев на GitHub" },
      { value: "15+", label: "Готовых продуктов" },
      { value: "2023", label: "Пишу код с" }
    ]
  },
  about: {
    eyebrow: "Обо мне",
    title: "Не просто красивый экран — работающая система.",
    body: [
      "Моя задача — превращать сложные процессы в простые и надёжные продукты. Я строю полноценные системы для учебных центров, образовательных платформ, торговли и финансов: архитектура backend, админ-панели, интеграция AI и Telegram-боты.",
      "Безопасность, скорость и масштабируемость — в приоритете каждого проекта. Код должен быть чистым, задокументированным и готовым к реальным пользователям."
    ],
    facts: [
      { label: "Образование", value: "Самаркандский госуниверситет", sub: "Информационные технологии" },
      { label: "Направление", value: "AI, SaaS, EdTech", sub: "Telegram Mini Apps и боты" },
      { label: "Подход", value: "От идеи до продакшена", sub: "Архитектура → MVP → деплой" }
    ]
  },
  work: {
    eyebrow: "Избранные работы",
    title: "Продукты для реальных пользователей.",
    lead: "Это самые сильные проекты на моём GitHub. Каждый я спроектировал и разработал сам — от архитектуры до деплоя.",
    more: "Другие проекты",
    repo: "Смотреть код",
    live: "Живое демо",
    allRepos: "Все репозитории"
  },
  services: {
    eyebrow: "Что я делаю",
    title: "Превращаю вашу идею в продукт.",
    items: [
      { title: "Интеграция AI", body: "LLM-ассистенты, RAG, классификация и автоматизация — AI в реальных бизнес-процессах." },
      { title: "SaaS-платформы", body: "Полноценные платформы: multi-tenant архитектура, роли, платежи и админ-панели." },
      { title: "Telegram-боты и Mini Apps", body: "Боты и Mini Apps для продаж, обучения и сервиса — с админ-панелью." },
      { title: "EdTech", body: "Online judge, системы тестирования, LMS и платформы управления учебными центрами." }
    ]
  },
  process: {
    eyebrow: "Процесс",
    title: "Понятные этапы, без сюрпризов.",
    steps: [
      { title: "Анализ", body: "Определяем задачу, пользователей и цель." },
      { title: "Архитектура", body: "Модель данных, API и план безопасности." },
      { title: "Разработка", body: "Быстрые итерации и видимый результат на каждом этапе." },
      { title: "Запуск", body: "Деплой, мониторинг и дальнейшее развитие." }
    ]
  },
  skills: {
    eyebrow: "Технологии",
    title: "Надёжный стек — правильный инструмент для каждой задачи.",
    groups: [
      { title: "AI и данные", items: ["Machine Learning", "Computer Vision", "LLM / RAG", "PyTorch", "TensorFlow", "OpenCV"] },
      { title: "Backend", items: ["Python", "Django", "FastAPI", "Flask", "Laravel", "Node.js"] },
      { title: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"] },
      { title: "Инфраструктура и БД", items: ["PostgreSQL", "MySQL", "Redis", "Docker", "Vercel", "GitHub Actions"] }
    ]
  },
  contact: {
    eyebrow: "Контакты",
    title: "Есть сильная идея? Давайте построим её вместе.",
    lead: "Пишите по проекту, сотрудничеству или за советом — обычно отвечаю в течение 24 часов.",
    write: "Написать в Telegram",
    email: "Отправить email"
  },
  footer: { rights: "Все права защищены.", built: "Сделано на Next.js" }
};

export const content: Record<Locale, Content> = { uz, en, ru };
export type SiteContent = Content;
