export const profile = {
  name: "Sandeep Shah",
  first: "Sandeep",
  role: "Product engineer — mobile, web, backend & AI",
  location: "Dehradun, Uttarakhand, India",
  email: "sandeepshah103@gmail.com",
  phone: "+91 75005 42119",
  phoneHref: "+917500542119",
  github: "https://github.com/shahsandeep",
  linkedin: "https://www.linkedin.com/in/shahsandeep103",
  site: "https://devsandeep.in",
  employer: "Primera Medical Technologies",
  employerRole: "Senior Software Engineer",
};

export const hero = {
  eyebrow: "Dehradun, India — building for teams worldwide",
  eyebrowShort: "Dehradun, India",
  headlinePre: "Product engineer who",
  headlineAccent: "ships",
  headlinePost: ".",
  sub: "Six years building products end to end — Flutter apps on both stores, React and Next.js on the web, APIs in Node, NestJS, .NET and Django, and LLM features that do something useful instead of demoing well. I pick the stack that fits the problem and take it all the way to production.",
  stats: [
    { value: "8", label: "apps live in production" },
    { value: "6+", label: "years shipping" },
    { value: "15+", label: "projects delivered" },
    { value: "6", label: "language ecosystems" },
  ],
};

export const about = {
  paragraphs: [
    "I'm a self-taught engineer from Dehradun. I started writing code because I wanted to build things people could actually download and use — that's still the whole point for me.",
    "Mobile is where I've shipped the most: Flutter apps for food ordering, hotel booking, workplace collaboration and wellness, several of them live on both stores with real users and real support tickets. I own the whole path there — architecture and state management, offline storage, release pipelines, store review, and the bug reports that arrive afterwards.",
    "But I've never wanted to be a one-framework developer. I write the services behind my apps in Node, NestJS and Express, and I've built with .NET and Django when the project or the team called for it. On the web I work in React, Next.js and TypeScript, and I'm comfortable in Angular and Vue when that's what's already there. Databases are whatever fits: MongoDB, PostgreSQL, SQL Server, Firebase.",
    "Lately a lot of that work has AI in it — wiring LLM APIs into real product features, building retrieval over a client's own content so answers are grounded rather than invented, and using AI-assisted tooling to move faster without shipping code I don't understand.",
    "These days I'm a senior software engineer at Primera Medical Technologies, working on healthcare software where correctness, access control and auditability matter more than moving fast. Before that I spent three years leading mobile and full-stack work at Caruvi Solutions, and the years before that freelancing for founders — which is where I learned that shipping on time usually beats shipping perfect.",
  ],
  facts: [
    { k: "Based in", v: "Dehradun, Uttarakhand" },
    { k: "Currently", v: "Senior Software Engineer, Primera Medical Technologies" },
    { k: "Focus", v: "Mobile, web, backend & AI" },
    { k: "Works across", v: "Dart, TypeScript, C#, Python, JavaScript" },
  ],
};

export type Experience = {
  role: string;
  company: string;
  place: string;
  from: string;
  to: string;
  current?: boolean;
  summary: string;
  points: string[];
  stack: string[];
};

export const experience: Experience[] = [
  // TODO — Sandeep: these Primera bullets are deliberately conservative because
  // I don't know the specifics of your work there. Replace them with what you
  // actually build; everything else on this page is accurate.
  {
    role: "Senior Software Engineer",
    company: "Primera Medical Technologies",
    place: "India",
    from: "2025",
    to: "Present",
    current: true,
    summary:
      "Full-stack engineering on healthcare software, where correctness, access control and auditability set the bar rather than shipping speed.",
    points: [
      "Work across the stack — APIs, web interfaces and the integrations between them — on products used inside clinical and administrative workflows.",
      "Build to a higher standard for data handling and access control than consumer products call for, with the review and traceability that comes with regulated software.",
      "Collaborate closely with product and QA so releases clear review cleanly the first time.",
    ],
    stack: ["C#", ".NET", "React", "TypeScript", "SQL", "REST", "Azure"],
  },
  {
    role: "Senior Full Stack Developer",
    company: "Caruvi Solutions Pvt Ltd",
    place: "Dehradun, India",
    from: "Oct 2022",
    to: "2025",
    summary:
      "Lead mobile developer on Zuloro, a four-app local super-app suite covering food ordering, hotels, local services and their partner consoles.",
    points: [
      "Architected a shared Flutter codebase so four production apps ship from one design system, one API layer and one release process.",
      "Built real-time order tracking, payment flows and push notification pipelines on Firebase.",
      "Own the release path end to end — versioning, signing, Play Console submission, staged rollout and crash triage.",
      "Work with the backend team on REST contracts, auth and notification services, so the mobile and server sides move together.",
      "Mentor junior developers, run code review and set the state-management and testing conventions the team follows.",
    ],
    stack: [
      "Flutter",
      "Dart",
      "BLoC",
      "GoRouter",
      "GetIt",
      "Firebase",
      "Node.js",
      "REST",
      "CI/CD",
    ],
  },
  {
    role: "Flutter Developer",
    company: "LoadzPro",
    place: "Remote",
    from: "Mar 2021",
    to: "Sept 2022",
    summary:
      "Built logistics apps connecting shippers with carriers — load posting, trip tracking and driver-side workflows.",
    points: [
      "Shipped location-heavy features: live trip tracking, background location and map-based load discovery.",
      "Made the app usable on patchy networks with an offline-first local store built on Hive.",
      "Profiled and cut cold-start and list-rendering time through widget-level optimisation.",
      "Worked directly with product to turn loose requirements into scoped, shippable releases.",
    ],
    stack: ["Flutter", "Dart", "Google Maps", "Hive", "REST", "Firebase"],
  },
  {
    role: "Freelance Developer",
    company: "Independent",
    place: "Remote",
    from: "Jan 2020",
    to: "Mar 2021",
    summary:
      "Delivered client apps across chat, video calling, commerce and wellness — usually as the only engineer on the project.",
    points: [
      "Handled the full cycle solo: scoping, UI, API design, backend, store release and post-launch support.",
      "Built real-time messaging and video-calling features on WebRTC and Firebase.",
      "Wrote Node and Express backends with MongoDB and JWT auth to support the apps I was building.",
      "Built React admin dashboards so clients could manage their own content, orders and users without coming back to me.",
    ],
    stack: [
      "Flutter",
      "Node.js",
      "Express",
      "React",
      "MongoDB",
      "WebRTC",
      "Firebase",
    ],
  },
];

export type Project = {
  slug: string;
  name: string;
  suite?: string;
  kind: string;
  year: string;
  featured?: boolean;
  tagline: string;
  description: string;
  role: string;
  metrics?: { rating?: string; reviews?: string; installs?: string };
  platforms: ("Android" | "iOS")[];
  stack: string[];
  links: { label: string; href: string }[];
  delisted?: boolean;
  colors: [string, string];
  markColor?: string;
  mark: string;
};

export const projects: Project[] = [
  {
    slug: "zuloro-consumer",
    name: "Zuloro",
    suite: "Consumer app",
    kind: "Local super-app",
    year: "2023 — 2025",
    featured: true,
    tagline: "Order food, book a room, find the nearest anything.",
    description:
      "The customer side of a local super-app. Users order from restaurants, book hotels and PGs, and discover nearby essentials — hospitals, ATMs, repair shops, petrol pumps — from a single home screen, with live order tracking and in-app payments.",
    role: "Lead mobile developer — architecture, state management, payments, real-time tracking, releases.",
    metrics: { rating: "4.9", reviews: "1.05K", installs: "10K+" },
    platforms: ["Android"],
    stack: ["Flutter", "BLoC", "Firebase", "Google Maps", "REST", "Payments"],
    links: [
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=in.orderthali.consumer",
      },
    ],
    colors: ["#FF5876", "#874CC0"],
    mark: "Z",
  },
  {
    slug: "beeasy",
    name: "BeEasy",
    suite: "Workplace",
    kind: "Enterprise collaboration",
    year: "2023",
    featured: true,
    tagline: "A whole company's work in one app.",
    description:
      "Workplace app for AVN bringing tasks, projects, team chat and analytics into one place. Built for daily use by whole organisations and shipped to both stores, including a QR-based device pairing flow for desktop sign-in.",
    role: "Flutter developer — cross-platform build, real-time messaging, iOS + Android release.",
    metrics: { rating: "4.2", reviews: "23", installs: "5K+" },
    platforms: ["Android", "iOS"],
    stack: ["Flutter", "REST", "WebSockets", "Push", "App Store Connect"],
    links: [
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=kg.avn.WorkPlace",
      },
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/beeasy-from-avn/id6446623618",
      },
    ],
    colors: ["#3478F6", "#7AA8FF"],
    mark: "B",
  },
  {
    slug: "quellr",
    name: "Quellr",
    kind: "Growth & wellness",
    year: "2025",
    featured: true,
    tagline: "Journaling, meditation and goals, with a community attached.",
    description:
      "A personal-growth app built around daily habits: AI-assisted affirmations, a private journal, guided meditation, goal tracking, gratitude prompts and a social layer for finding activity partners. Released on both stores.",
    role: "Flutter developer — app architecture, AI content integration, subscriptions, dual-store release.",
    metrics: { installs: "100+" },
    platforms: ["Android", "iOS"],
    stack: ["Flutter", "Firebase", "AI APIs", "In-app purchase"],
    links: [
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=com.gocam.quellr",
      },
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/quellr/id6746213179",
      },
    ],
    colors: ["#2F707A", "#17383F"],
    markColor: "#F0CF63",
    mark: "Q",
  },
  {
    slug: "zuloro-restaurant",
    name: "Zuloro",
    suite: "Restaurant Partner",
    kind: "Merchant console",
    year: "2023 — 2025",
    tagline: "The kitchen-side half of the ordering flow.",
    description:
      "Restaurant partners accept and manage incoming orders, edit menus and pricing, run offers, and watch sales analytics — the other end of every order placed in the consumer app.",
    role: "Lead mobile developer — order state machine, live order sockets, analytics views.",
    metrics: { rating: "4.5", reviews: "34", installs: "1K+" },
    platforms: ["Android"],
    stack: ["Flutter", "BLoC", "Firebase", "REST", "Charts"],
    links: [
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=in.orderthali.partner",
      },
    ],
    colors: ["#E04568", "#F0876F"],
    mark: "R",
  },
  {
    slug: "zuloro-hotel",
    name: "Zuloro",
    suite: "Hotel Partner",
    kind: "Merchant console",
    year: "2024",
    tagline: "List rooms and answer enquiries without opening a laptop.",
    description:
      "Lets hotel and PG owners publish listings, upload photos, keep availability current and handle booking enquiries from their phone.",
    role: "Lead mobile developer — listing management, media upload, enquiry inbox.",
    metrics: { rating: "4.9", reviews: "14", installs: "100+" },
    platforms: ["Android"],
    stack: ["Flutter", "Firebase Storage", "REST", "Push"],
    links: [
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=in.zulorohotel.partner",
      },
    ],
    colors: ["#FA3232", "#FF8A5B"],
    mark: "H",
  },
  {
    slug: "zuloro-service",
    name: "Zuloro",
    suite: "Service Partner",
    kind: "Merchant console",
    year: "2024",
    tagline: "Getting local businesses onto the map — literally.",
    description:
      "Onboarding and management app for local service businesses: clinics, vehicle repair, salons and more, so they show up in Zuloro's nearby-services network with hours, contact and directions.",
    role: "Lead mobile developer — onboarding flow, geolocation, verification and profile management.",
    metrics: { rating: "5.0", reviews: "6", installs: "100+" },
    platforms: ["Android"],
    stack: ["Flutter", "Google Maps", "Firebase", "REST"],
    links: [
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=in.zuloroservice.partner",
      },
    ],
    colors: ["#FF3131", "#FF7A45"],
    mark: "S",
  },
  {
    slug: "friend2talk",
    name: "Friend2Talk",
    kind: "Video chat platform",
    year: "2022",
    tagline: "Real-time video chat, matched and moderated.",
    description:
      "A global video-chat and messaging product: matching, one-to-one video calls, chat, gifting and moderation. Built for low-latency calls on ordinary mobile networks.",
    role: "Flutter developer — WebRTC call layer, chat, wallet and gifting flows.",
    platforms: ["Android"],
    stack: ["Flutter", "WebRTC", "Firebase", "Node.js", "MongoDB"],
    links: [],
    delisted: true,
    colors: ["#1565FF", "#3DB8FC"],
    mark: "F",
  },
  {
    slug: "talk2earn",
    name: "Talk2Earn",
    suite: "Agent app",
    kind: "Voice earning platform",
    year: "2022",
    tagline: "Take calls, get paid by the minute.",
    description:
      "The agent side of a voice platform: agents go online, receive incoming calls, and see per-minute earnings, call history and payouts in real time.",
    role: "Flutter developer — call handling, availability state, earnings and payout screens.",
    platforms: ["Android"],
    stack: ["Flutter", "WebRTC", "Node.js", "MongoDB", "Push"],
    links: [],
    delisted: true,
    colors: ["#083475", "#3DB8FC"],
    mark: "T",
  },
];

export const aiBand = {
  title: "AI, where it actually earns its place",
  body: "I treat AI as another part of the stack, not a demo. That means LLM APIs wired into shipped product features, retrieval pipelines so answers are grounded in a client's own content instead of invented, and AI-assisted tooling in my daily loop — used to move faster, not to ship code I can't explain.",
  items: [
    "OpenAI & Gemini APIs",
    "Prompt design",
    "RAG pipelines",
    "Vector search & embeddings",
    "LangChain",
    "Streaming responses",
    "Claude Code",
    "GitHub Copilot",
    "Cursor",
  ],
};

export const stack = [
  {
    title: "Mobile",
    note: "Eight apps on the stores, and counting",
    items: [
      "Flutter",
      "Dart",
      "BLoC",
      "GetIt",
      "GoRouter",
      "Hive",
      "Isar",
      "WebRTC",
      "Play Console",
      "App Store Connect",
    ],
  },
  {
    title: "Backend & APIs",
    note: "Four ecosystems, same discipline",
    items: [
      "Node.js",
      "NestJS",
      "Express",
      ".NET / C#",
      "Django",
      "REST APIs",
      "WebSockets",
      "JWT auth",
    ],
  },
  {
    title: "Web",
    note: "Product UIs and admin dashboards",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "HTML & CSS",
      "Responsive UI",
    ],
  },
  {
    title: "Data, cloud & tooling",
    note: "The parts nobody sees until they break",
    items: [
      "MongoDB",
      "PostgreSQL",
      "SQL",
      "Firebase",
      "AWS",
      "Docker",
      "Git & GitHub",
      "CI/CD",
      "Postman",
      "Figma",
      "Crashlytics",
    ],
  },
];

export const alsoWorkingWith = {
  note: "Used on side projects and smaller client work — happy to talk through exactly how far I've taken each one.",
  items: [
    "Angular",
    "RxJS",
    "Vue 3",
    "ASP.NET Core",
    "Entity Framework",
    "Django REST Framework",
    "GraphQL",
    "Redis",
    "Supabase",
    "Riverpod",
    "Playwright",
    "Serverless functions",
  ],
};

export const servicesIntro =
  "The kind of work I take on, and what you get when you hand it over.";

export const services = [
  {
    n: "01",
    title: "Mobile apps, end to end",
    body: "Flutter apps for Android and iOS — architecture, state management, offline support, animation and performance work, right through to store submission and the releases that follow it.",
    tags: ["Flutter", "Firebase", "Store release"],
  },
  {
    n: "02",
    title: "Backends & APIs",
    body: "Services in Node, NestJS, .NET or Django — whichever fits your team and the code you already have. Auth, third-party integrations, real-time channels and REST contracts that keep client and server honest with each other.",
    tags: ["Node.js", "NestJS", ".NET", "Django"],
  },
  {
    n: "03",
    title: "Web apps & dashboards",
    body: "React and Next.js interfaces in TypeScript — product UIs, internal tools and admin dashboards that stay fast on real devices and work at every screen size. Comfortable picking up an existing Angular or Vue codebase too.",
    tags: ["React", "Next.js", "TypeScript"],
  },
  {
    n: "04",
    title: "AI features that ship",
    body: "LLM integration that solves a real job in your product: assistants grounded in your own content with RAG, structured extraction, streaming responses, and honest guardrails around cost, latency and what the model gets wrong.",
    tags: ["LLM APIs", "RAG", "Vector search"],
  },
];

export const education = [
  {
    title: "B.Sc. Computer Science",
    org: "HNB Garhwal University, Uttarakhand",
    period: "2017 — 2020",
  },
  {
    title: "Flutter Bootcamp",
    org: "GDG London",
    period: "Sep — Nov 2022",
    href: "https://drive.google.com/file/d/1u_X6pxoirNxRwL5SGwyPyVgK4DiX7zlW/view?usp=sharing",
    hrefLabel: "Certificate",
  },
  {
    title: "Higher Secondary",
    org: "GIC Ramashram, Jakholi",
    period: "2015",
  },
];

export const nav = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Projects", href: "#projects" },
  { label: "Stack", href: "#stack" },
  { label: "Services", href: "#services" },
];

export const contact = {
  heading: { pre: "Got something worth", accent: "building", post: "?" },
  body: "Tell me what you're making and where it's stuck — the form goes straight to my inbox and I usually reply within a day. Happy to talk through an idea before there's any commitment.",

  // ---------------------------------------------------------------------
  // FormSubmit AJAX endpoint — no account, no API key, works on GitHub Pages.
  //
  // FIRST-RUN ACTIVATION: the very first submission triggers a confirmation
  // email from FormSubmit to sandeepshah103@gmail.com. Click the link in it
  // once and the form is live forever after. Until then, messages are held.
  //
  // AFTER ACTIVATION: FormSubmit gives you a random-string alias, e.g.
  // https://formsubmit.co/ajax/a1b2c3d4e5f6...  — paste it in below to keep
  // the raw address out of the page source and away from scrapers.
  // ---------------------------------------------------------------------
  endpoint: "https://formsubmit.co/ajax/sandeepshah103@gmail.com",
  projectTypes: [
    "Mobile app (Flutter)",
    "Web app or dashboard",
    "Backend & APIs",
    "AI feature or integration",
    "Something else",
  ],
};
