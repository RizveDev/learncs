import type { BiText, CourseDef, CourseGroup, CourseModule, PlannedLesson } from "@/types/content";

function mod(
  id: string,
  order: number,
  badge: string,
  title: BiText,
  subtitle: BiText,
  plannedLessons: PlannedLesson[],
  lessonSlugs: string[] = [],
  books?: string,
): CourseModule {
  return { id, order, badge, title, subtitle, books, lessonSlugs, plannedLessons };
}

function pl(bn: string, en: string, sumBn: string, sumEn: string): PlannedLesson {
  return { title: { bn, en }, summary: { bn: sumBn, en: sumEn } };
}

export const EXTRA_COURSE_GROUPS: { id: CourseGroup; label: BiText }[] = [
  { id: "web-mobile", label: { bn: "ওয়েব ও মোবাইল", en: "Web & Mobile" } },
  { id: "cloud-devops", label: { bn: "ক্লাউড, DevOps ও DBA", en: "Cloud, DevOps & DBA" } },
  { id: "ai-data", label: { bn: "AI, ML ও ডেটা", en: "AI, ML & Data" } },
  { id: "specialized", label: { bn: "গেম, গ্রাফিক্স ও Web3", en: "Game, Graphics & Web3" } },
  { id: "product-leadership", label: { bn: "প্রোডাক্ট, ডিজাইন ও লিডারশিপ", en: "Product, Design & Leadership" } },
  { id: "world-languages", label: { bn: "বিশ্ব ভাষা ও কমিউনিকেশন", en: "World Languages" } },
];

export const CATALOG_BLUEPRINT_COURSES: CourseDef[] = [
  {
    slug: "web-foundations-frontend",
    group: "web-mobile",
    level: "Zero → Top 1%",
    accent: "cyan",
    contentStatus: "blueprint",
    waveNumber: 1,
    nativeStack: ["HTML5", "CSS3", "JavaScript", "TypeScript", "WCAG", "Playwright"],
    title: { bn: "ওয়েব ফাউন্ডেশন ও মডার্ন ফ্রন্টএন্ড", en: "Web Foundations & Modern Frontend" },
    shortTitle: "Frontend Core",
    tagline: {
      bn: "HTML5, CSS Grid/Flexbox, JS ইন্টারনালস, TypeScript ও ব্রাউজার রেন্ডারিং আর্কিটেকচার।",
      en: "From semantic HTML5 & CSS layout to JS event loops, TypeScript, accessibility & Core Web Vitals.",
    },
    description: {
      bn: "যেকোনো ফ্রন্টএন্ড বা ফুল-স্ট্যাক ক্যারিয়ারের মূল ভিত্তি — শূন্য থেকে ব্রাউজার রেন্ডারিং, টাইপ-সেফ TypeScript, WCAG অ্যাক্সেসিবিলিটি এবং প্রিন্সিপাল-লেভেল পারফরম্যান্স অপ্টিমাইজেশন পর্যন্ত পূর্ণাঙ্গ সিলেবাস।",
      en: "The complete Role-Native frontend foundation spanning semantic markup, responsive CSS, JavaScript internals, TypeScript narrowing, browser rendering, accessibility, and Core Web Vitals.",
    },
    outcomes: [
      { bn: "অ্যাক্সেসিবল ও রেসপন্সিভ UI তৈরি করা (HTML5/CSS3/ARIA)", en: "Build accessible, responsive layouts with semantic HTML5 & CSS" },
      { bn: "JS Event Loop, Closures ও TypeScript টাইপ সিস্টেমে দক্ষতা", en: "Master JS event loop internals & type-safe TypeScript" },
      { bn: "Core Web Vitals (LCP/INP/CLS) ও বান্ডেল টিউনিং", en: "Optimize Core Web Vitals, hydration & bundle payloads" },
    ],
    prerequisites: { bn: "কোনো পূর্ব অভিজ্ঞতা লাগবে না।", en: "No prior experience required." },
    modules: [
      mod("fe-m1", 1, "ZERO", { bn: "ওয়েব, HTML5 ও CSS লেআউট", en: "Web, HTML5 & CSS Layout" }, { bn: "ফান্ডামেন্টালস ও রেসপন্সিভ ডিজাইন", en: "Fundamentals & responsive layout" }, [
        pl("ইন্টারনেট, HTTP ও ব্রাউজার রেন্ডারিং", "How HTTP & Browsers Render Pages", "DNS থেকে DOM/CSSOM/Paint পাইপলাইন।", "From DNS lookup to DOM/CSSOM paint."),
        pl("সিমান্টিক HTML5 ও ARIA অ্যাক্সেসিবিলিটি", "Semantic HTML5 & ARIA", "স্ক্রিন রিডার ও কিবোর্ড নেভিগেশনসহ ফর্ম।", "Accessible forms and keyboard navigation."),
        pl("CSS Flexbox, Grid ও Design Tokens", "CSS Flexbox, Grid & Tokens", "রেসপন্সিভ ও ফ্লুইড লেআউট আর্কিটেকচার।", "Fluid responsive layouts with CSS variables."),
      ]),
      mod("fe-m2", 2, "CORE", { bn: "JavaScript ও TypeScript গভীরতা", en: "JavaScript & TypeScript Depth" }, { bn: "ইভেন্ট লুপ, প্রমিজ ও টাইপ-সেফটি", en: "Event loop, async & type safety" }, [
        pl("Closures, Prototypes ও Event Loop", "Closures, Prototypes & Event Loop", "মাইক্রো-টাস্ক বনাম ম্যাক্রো-টাস্কের আচরণ।", "Microtasks vs macrotasks and frame timing."),
        pl("TypeScript Generics ও Narrowing", "TypeScript Generics & Narrowing", "ডিসক্রিমিনেটেড ইউনিয়ন ও টাইপ-সেফ API।", "Discriminated unions & strict typing."),
      ], ["locks-deadlock-event-loop"]),
      mod("fe-m3", 3, "SCALE", { bn: "পারফরম্যান্স, সিকিউরিটি ও টেস্টিং", en: "Perf, Security & Testing" }, { bn: "প্রোডাকশন UI হার্ডেনিং", en: "Production UI engineering" }, [
        pl("Core Web Vitals ও Rendering Budget", "Core Web Vitals & Perf Budgets", "LCP, INP, CLS প্রোফাইলিং ও ফিক্স।", "Diagnose and eliminate layout/input jank."),
        pl("XSS, CSP ও Client-Side Security", "XSS, CSP & Client Security", "নিরাপদ ব্রাউজার এক্সিকিউশন গার্ডরেইল।", "Hardening browser execution boundaries."),
      ], ["web-api-security-owasp"]),
    ],
    relatedProjectSlugs: ["accessible-portfolio-ui", "design-system-monorepo"],
  },
  {
    slug: "react-nextjs-fullstack",
    group: "web-mobile",
    level: "Zero → Top 1%",
    accent: "blue",
    contentStatus: "complete",
    waveNumber: 1,
    nativeStack: ["React 19", "Next.js 16", "TypeScript", "Zod", "RSC", "Playwright", ".NET BFF"],
    title: { bn: "React, Next.js ও ফুল-স্ট্যাক ওয়েব অ্যাপ", en: "React, Next.js & Full-Stack Web" },
    shortTitle: "React & Next.js",
    tagline: {
      bn: "App Router, RSC vs `'use client'`, `\"use cache\"`, Server Actions, `proxy.ts` ও .NET Core Native BFF — Zero থেকে Production পর্যন্ত।",
      en: "Complete 7-level Next.js 15/16 mastery: App Router, RSC boundaries, explicit `use cache`, hardened Server Actions, `proxy.ts`, .NET BFF & CWV.",
    },
    description: {
      bn: "আধুনিক Next.js 15/16 ও React 19 দিয়ে শূন্য (L0–L1) থেকে প্রোডাকশন ওয়ার-রুম (L8–L9+) পর্যন্ত পূর্ণাঙ্গ সিলেবাস — async `params`/`cookies()`, Streaming Suspense, `cacheComponents`/`updateTag`, জিরো-ট্রাস্ট Server Actions, `proxy.ts` CSP nonces, ASP.NET Core Modular Monolith BFF ইন্টিগ্রেশন এবং Core Web Vitals টিউনিংসহ।",
      en: "A complete 7-level bilingual curriculum covering Next.js 15/16 App Router, RSC leaf boundaries, zero-waterfall Suspense streaming, explicit `use cache` + `updateTag`, zero-trust Server Actions, `proxy.ts` CSP nonces, ASP.NET Core BFF integration, Turbopack, and Core Web Vitals war-room drills.",
    },
    outcomes: [
      { bn: "App Router Route Groups, `error.tsx`/`not-found.tsx` ও async `params`/`cookies()` আয়ত্ত করা", en: "Structure nested App Router layouts, safe error boundaries & async request APIs" },
      { bn: "RSC Flight লিক ঠেকিয়ে `Promise.all` + `<Suspense>` স্ট্রিমিং ও `\"use cache\"`/`updateTag` বাস্তবায়ন", en: "Eliminate waterfalls & prevent cross-tenant leaks with explicit `use cache`" },
      { bn: "জিরো-ট্রাস্ট Server Actions, `proxy.ts` CSP nonces এবং .NET Core Native BFF প্রোডাকশনে চালানো", en: "Ship zero-trust Server Actions, `proxy.ts` & `.NET` `HttpOnly`-cookie BFF flows" },
    ],
    prerequisites: { bn: "HTML/CSS, JavaScript ও TypeScript বেসিক।", en: "HTML/CSS, JavaScript & TypeScript basics." },
    modules: [
      mod("rn-m1", 1, "L0–L2", { bn: "App Router, RSC ও Streaming", en: "App Router, RSC & Streaming" }, { bn: "লেআউট, ক্লায়েন্ট বাউন্ডারি ও ওয়াটারফল ফিক্স", en: "Layouts, client leaves & streaming" }, [], [
        "nextjs-app-router-setup-layouts",
        "nextjs-rsc-client-boundaries-async-apis",
        "nextjs-streaming-suspense-waterfalls",
      ]),
      mod("rn-m2", 2, "L4–L6", { bn: "Caching, Server Actions ও BFF", en: "Caching, Server Actions & BFF" }, { bn: "`use cache`, Zod, `proxy.ts` ও .NET ইন্টিগ্রেশন", en: "Explicit caching, security & .NET BFF" }, [], [
        "nextjs-caching-use-cache-revalidatetag",
        "nextjs-server-actions-validation-security",
        "nextjs-proxy-bff-dotnet-integration",
      ]),
      mod("rn-m3", 3, "L8–L9+", { bn: "Turbopack, CWV ও War-Room", en: "Turbopack, CWV & War-Room" }, { bn: "LCP/INP/CLS, Standalone Docker ও Playwright E2E", en: "CWV tuning, Docker & E2E smoke tests" }, [], [
        "nextjs-testing-turbopack-cwv-warroom",
      ]),
    ],
    relatedProjectSlugs: ["dotnet-modular-monolith-angular-nextjs", "realtime-kanban-nextjs", "design-system-monorepo"],
  },
  {
    slug: "angular-enterprise-fullstack",
    group: "web-mobile",
    level: "Zero → Top 1%",
    accent: "rose",
    contentStatus: "complete",
    waveNumber: 1,
    nativeStack: ["Angular 19+", "Signals", "Zoneless", "RxJS", "TypeScript", "Playwright", "YARP BFF"],
    title: { bn: "Angular এন্টারপ্রাইজ ও .NET BFF ফুল-স্ট্যাক", en: "Angular Enterprise & .NET BFF" },
    shortTitle: "Angular",
    tagline: {
      bn: "Standalone, Signals/Zoneless, `httpResource`, `@defer`/Incremental Hydration ও .NET Core Modular Monolith + YARP BFF।",
      en: "Complete 7-level modern Angular mastery: Standalone, Signals/Zoneless, `httpResource`, `@defer` hydration & `.NET` YARP BFF.",
    },
    description: {
      bn: "আধুনিক Angular (L0–L1 → L8–L9+)-এর পূর্ণাঙ্গ বাংলা+ইংরেজি ট্র্যাক — `NgModule`-মুক্ত Standalone ও `@for (track)` থেকে শুরু করে Signals/Zoneless, `inject()` DI, Typed Reactive Forms, `HttpInterceptorFn`/`httpResource`/RxJS রেস-গার্ড, Incremental Hydration, Feature-Slice + ASP.NET Core YARP BFF এবং `HttpTestingController` + Bundle Budgets ওয়ার-রুম পর্যন্ত।",
      en: "Zero-to-Principal modern Angular engineering tailored for enterprise `.NET` teams: Standalone bootstrap, Signals & Zoneless CD, hierarchical DI, typed Reactive Forms, `httpResource` & RxJS race prevention, `@defer` Incremental Hydration, Feature-Slice + YARP BFF (`HttpOnly` cookies, RFC 9457), and CI bundle/testing war-rooms.",
    },
    outcomes: [
      { bn: "Standalone, `@if`/`@for (track)`, Signals ও Zoneless দিয়ে সুপার-ফাস্ট UI তৈরি", en: "Build fast zoneless UIs with Standalone components, control flow & Signals" },
      { bn: "`httpResource`, `HttpInterceptorFn`, `exhaustMap` ও `@defer`/SSR দিয়ে প্রোডাকশন বাগ নির্মূল", en: "Eliminate race conditions, SSR crashes & dead clicks with `httpResource` and `@defer`" },
      { bn: "Feature-Slice Angular + ASP.NET Core Modular Monolith/VSA + YARP BFF নিরাপদে যুক্ত করা", en: "Pair feature-sliced Angular with `.NET` Modular Monolith & YARP BFF (`HttpOnly` cookies)" },
    ],
    prerequisites: { bn: "HTML/CSS, JavaScript ও TypeScript বেসিক।", en: "HTML/CSS, JavaScript & TypeScript basics." },
    modules: [
      mod("ng-m1", 1, "L0–L3", { bn: "Standalone, Signals ও DI/Forms", en: "Standalone, Signals & DI/Forms" }, { bn: "মডার্ন Angular ফাউন্ডেশন ও Zoneless", en: "Control flow, zoneless & typed forms" }, [], [
        "angular-setup-standalone-control-flow",
        "angular-signals-reactivity-zoneless",
        "angular-di-routing-reactive-forms",
      ]),
      mod("ng-m2", 2, "L4–L7", { bn: "HTTP/RxJS, SSR ও .NET YARP BFF", en: "HTTP/RxJS, SSR & .NET YARP BFF" }, { bn: "`httpResource`, `@defer` ও এন্টারপ্রাইজ বাউন্ডারি", en: "Interceptors, hydration & BFF security" }, [], [
        "angular-httpclient-rxjs-httpresource",
        "angular-defer-ssr-incremental-hydration",
        "angular-modular-architecture-dotnet-bff",
      ]),
      mod("ng-m3", 3, "L8–L9+", { bn: "Testing, Budgets ও War-Room", en: "Testing, Budgets & War-Room" }, { bn: "`HttpTestingController`, লিক ও চাঙ্ক স্কিউ", en: "Zoneless testing, budgets & ops" }, [], [
        "angular-testing-perf-production-warroom",
      ]),
    ],
    relatedProjectSlugs: ["dotnet-modular-monolith-angular-nextjs", "design-system-monorepo"],
  },
  {
    slug: "backend-engineering-polyglot",
    group: "web-mobile",
    level: "Zero → Top 1%",
    accent: "emerald",
    contentStatus: "complete",
    waveNumber: 1,
    nativeStack: ["Python", "Go", "Node.js", "Java", "REST/gRPC/GraphQL", "Redis", "OTel"],
    title: { bn: "ব্যাকএন্ড ইঞ্জিনিয়ারিং (Python · Go · Node · Java)", en: "Polyglot Backend Engineering" },
    shortTitle: "Backend Core",
    tagline: {
      bn: "REST (RFC 9457)/gRPC/GraphQL, OAuth 2.1/DPoP/BFF, Redis Stampede/8.6–8.12 ও OpenTelemetry (Profiles সহ)।",
      en: "Zero-to-Fellow backend mastery: REST/gRPC/GraphQL, OAuth 2.1/DPoP, Redis Stampede/LRM/BLESS & OpenTelemetry.",
    },
    description: {
      bn: "একটি নির্দিষ্ট ফ্রেমওয়ার্কের বাইরে গিয়ে পুরো ইন্ডাস্ট্রির ব্যাকএন্ড আর্কিটেকচার — Python (FastAPI), Go ও Node.js (TypeScript)-এ পাশাপাশি তুলনাসহ ২০২৬ সালের আধুনিক স্ট্যান্ডার্ড (`RFC 9457`, `RFC 9700/10017/10027`, `DPoP`, `Redis 8.6/8.12`, `OTel Profiles`)।",
      en: "Language-agnostic production backend engineering compared side-by-side in Python (FastAPI), Go, and Node.js (TypeScript), covering 2025/2026 specs (`RFC 9457`, `RFC 9700/10017/10027`, `DPoP`, `Redis 8.6/8.12`, `OTel Profiles`).",
    },
    outcomes: [
      { bn: "ইন্ডাস্ট্রি-স্ট্যান্ডার্ড REST (RFC 9457), gRPC ও GraphQL (Trusted Docs) ডিজাইন", en: "Design resilient REST (RFC 9457), gRPC & hardened GraphQL APIs" },
      { bn: "OAuth 2.1, BFF, DPoP ও নিখুঁত JWT ভেরিফিকেশন বাস্তবায়ন", en: "Implement OAuth 2.1, BFF, DPoP & hardened JWT verification" },
      { bn: "Redis Stampede/Avalanche/Penetration ও OpenTelemetry (Profiles সহ) পরিচালনা", en: "Defend Redis under flash-sale load & observe via OTel + Profiles" },
    ],
    prerequisites: { bn: "যেকোনো ১টি প্রোগ্রামিং ভাষার বেসিক।", en: "Basic programming in any language." },
    modules: [
      mod("be-m1", 1, "API", { bn: "API প্রোটোকল ও অথেনটিকেশন", en: "API Protocols & Auth" }, { bn: "REST/gRPC/GraphQL ও OAuth 2.1/DPoP/JWT", en: "Protocols & modern identity" }, [], ["backend-rest-grpc-graphql", "backend-oauth2-oidc-jwt-sessions", "ipv4-tcp-tls-handshake", "web-api-security-owasp"]),
      mod("be-m2", 2, "SCALE", { bn: "ক্যাশিং, অবজারভেবিলিটি ও স্কেলিং", en: "Caching, Observability & Scaling" }, { bn: "হাই-থ্রুপুট সার্ভার অপারেশন", en: "High-throughput operations" }, [], ["backend-redis-caching-stampede", "backend-opentelemetry-structured-logs", "api-rate-limiter", "ddia-batch-stream-processing"]),
      mod("be-m3", 3, "PYTHON", { bn: "Python (FastAPI) ট্র্যাক", en: "Python (FastAPI) Track" }, { bn: "Async/Lifespan DI, Pydantic v2 ও Worker টিউনিং", en: "Async DI, testing & prod workers" }, [], ["backend-python-fastapi-async-di", "backend-python-fastapi-testing-prod"]),
      mod("be-m4", 4, "GO", { bn: "Go (net/http ও Concurrency) ট্র্যাক", en: "Go (net/http & Concurrency) Track" }, { bn: "ServeMux, Middleware, errgroup ও Graceful Shutdown", en: "Stdlib servers, pools & drains" }, [], ["backend-go-nethttp-servemux-middleware", "backend-go-goroutines-graceful-prod"]),
      mod("be-m5", 5, "NODE", { bn: "Node.js (Express 5 ও NestJS) ট্র্যাক", en: "Node.js (Express 5 & NestJS) Track" }, { bn: "Event Loop, Streams, DI Scopes ও Fastify", en: "Async errors, streams & NestJS DI" }, [], ["backend-node-express5-eventloop", "backend-node-nestjs-di-microservices"]),
    ],
    relatedProjectSlugs: ["cli-task-tracker-api", "distributed-job-queue", "gateway-rate-limiter"],
  },
  {
    slug: "mobile-android-ios",
    group: "web-mobile",
    level: "Zero → Top 1%",
    accent: "indigo",
    contentStatus: "blueprint",
    waveNumber: 4,
    nativeStack: ["Kotlin", "Jetpack Compose", "Swift", "SwiftUI", "Flutter", "KMP"],
    title: { bn: "মোবাইল অ্যাপ ডেভেলপমেন্ট (Android ও iOS)", en: "Mobile Engineering (Android & iOS)" },
    shortTitle: "Mobile Dev",
    tagline: {
      bn: "Kotlin/Jetpack Compose, Swift/SwiftUI, অফলাইন-ফার্স্ট সিঙ্ক ও মোবাইল সিকিউরিটি।",
      en: "Build smooth native Android & iOS apps with Kotlin, SwiftUI, offline-first sync & release engineering.",
    },
    description: {
      bn: "আধুনিক মোবাইল ইঞ্জিনিয়ারিংয়ের সম্পূর্ণ ট্র্যাক — নেটিভ Android, নেটিভ iOS এবং ক্রস-প্ল্যাটফর্ম KMP/Flutter ট্রেড-অফ, মেমোরি ও ব্যাটারি অপ্টিমাইজেশনসহ।",
      en: "Covers modern mobile development across Android (Kotlin/Compose) and iOS (Swift/SwiftUI), covering concurrency, offline sync, profiling, and app store delivery.",
    },
    outcomes: [
      { bn: "অফলাইন-ফার্স্ট নেটিভ মোবাইল অ্যাপ তৈরি", en: "Ship offline-first Android & iOS apps" },
      { bn: "মোবাইল মেমোরি, 120fps UI ও সিকিউরিটি টিউনিং", en: "Profile memory, frame pacing & mobile security" },
    ],
    prerequisites: { bn: "প্রোগ্রামিং বেসিক।", en: "Basic programming fundamentals." },
    modules: [
      mod("mob-m1", 1, "ANDROID", { bn: "Kotlin ও Jetpack Compose", en: "Kotlin & Jetpack Compose" }, { bn: "আধুনিক Android আর্কিটেকচার", en: "Modern Android stack" }, [
        pl("Kotlin Coroutines ও StateFlow", "Kotlin Coroutines & StateFlow", "স্ট্রাকচার্ড কনকারেন্সি ও UI স্টেট।", "Structured concurrency & reactive UI."),
        pl("Room, Offline Sync ও Hilt DI", "Room, Offline Sync & Hilt", "নেটওয়ার্ক বিচ্ছিন্ন থাকলেও নির্ভুল ডেটা।", "Local-first caching and background sync."),
      ]),
      mod("mob-m2", 2, "IOS", { bn: "Swift ও SwiftUI", en: "Swift & SwiftUI" }, { bn: "Apple প্ল্যাটফর্ম ইঞ্জিনিয়ারিং", en: "Apple ecosystem engineering" }, [
        pl("Swift Actors, ARC ও Value Semantics", "Swift Concurrency, Actors & ARC", "ডেটা-রেস ফ্রি মোবাইল কোড।", "Memory graphs and race-free actors."),
        pl("Instruments Profiling ও Keychain Security", "Instruments & Keychain Security", "হিটচ ফিক্স ও বায়োমেট্রিক অথ।", "Fix frame hitches and protect tokens."),
      ]),
    ],
    relatedProjectSlugs: ["android-offline-notes", "ios-habit-sync-app"],
  },
  {
    slug: "devops-cloud-kubernetes",
    group: "cloud-devops",
    level: "Zero → Top 1%",
    accent: "cyan",
    contentStatus: "complete",
    waveNumber: 2,
    nativeStack: ["Linux", "Bash", "Docker", "Kubernetes", "Terraform", "ArgoCD", "Prometheus"],
    title: { bn: "Linux, Docker, Kubernetes ও DevOps/SRE", en: "Linux, Cloud, Kubernetes & SRE" },
    shortTitle: "DevOps & K8s",
    tagline: {
      bn: "Linux/systemd, Docker/BuildKit/SLSA, K8s Gateway API/PSS/Cilium, Terraform/OpenTofu, Argo CD ও Google SRE।",
      en: "Production Linux, hardened Docker/SLSA, K8s Gateway API/PSS, Terraform/GitOps & Google SRE Golden Signals.",
    },
    description: {
      bn: "তোমার EBooks লাইব্রেরির `UNIX and Linux System Administration Handbook (1226p)` ও ২০২৬ সালের লাইভ অফিসিয়াল ডকস (`kubernetes.io`, `docs.docker.com`, `terraform`, `argo-cd`, `sre.google`) ভিত্তি করে বাস্তব প্রোডাকশন DevOps ও SRE ট্র্যাক।",
      en: "Grounded in the UNIX & Linux SysAdmin Handbook plus 2026 official docs (`kubernetes.io`, `docs.docker.com`, Terraform v1.17, Argo CD, Google SRE Book).",
    },
    outcomes: [
      { bn: "প্রোডাকশন Linux, hardened Docker (SBOM/SLSA) ও K8s (Gateway API/PSS) পরিচালনা", en: "Run hardened Linux, signed Docker images & K8s Gateway API/PSS" },
      { bn: "Terraform `ephemeral`/state locking, Argo CD GitOps ও SRE Burn-Rate অ্যালার্টিং", en: "Automate safe IaC, GitOps ApplicationSets & SRE SLO reliability" },
    ],
    prerequisites: { bn: "টার্মিনাল বেসিক সহায়ক, বাধ্যতামূলক নয়।", en: "Helpful to know CLI basics, not required." },
    modules: [
      mod("ops-m1", 1, "LINUX", { bn: "Linux ও শেল অটোমেশন", en: "Linux & Shell Automation" }, { bn: "SysAdmin ভিত্তি", en: "Systems administration core" }, [], ["devops-linux-systemd-diagnostics", "ipv4-tcp-tls-handshake"], "UNIX & Linux SysAdmin Handbook (Nemeth), Linux Pocket Guide"),
      mod("ops-m2", 2, "K8S", { bn: "Docker, CI/CD, Cloud, Kubernetes, Helm, Monitoring ও SRE", en: "Docker, CI/CD, Cloud, Kubernetes, Helm, Monitoring & SRE" }, { bn: "ক্লাউড-নেটিভ অর্কেস্ট্রেশন ও অবজারভেবিলিটি", en: "Cloud-native orchestration, CI/CD & observability" }, [], ["devops-docker-buildkit-supply-chain", "devops-github-actions-cicd", "devops-aws-azure-core-services", "devops-kubernetes-pods-gateway-pss", "devops-helm-charts-rollbacks", "devops-prometheus-grafana-alerting", "devops-terraform-gitops-secrets", "devops-sre-reliability-incidents"]),
    ],
    relatedProjectSlugs: ["zero-trust-reverse-proxy", "gitops-k8s-observability"],
  },
  {
    slug: "postgresql-internals-dba",
    group: "cloud-devops",
    level: "Intermediate",
    accent: "indigo",
    contentStatus: "complete",
    waveNumber: 2,
    nativeStack: ["PostgreSQL", "SQL", "EXPLAIN", "MVCC", "VACUUM", "Patroni", "PgBouncer"],
    title: { bn: "PostgreSQL ইন্টারনালস ও প্রোডাকশন DBA", en: "PostgreSQL Internals & DBA" },
    shortTitle: "PostgreSQL DBA",
    tagline: {
      bn: "PG 18/19: B-Tree/GIN/GiST/BRIN/uuidv7/Skip Scan, EXPLAIN BUFFERS/IO/SERIALIZE, Wraparound/REPACK, PgBouncer ও Patroni 5.0।",
      en: "Operate multi-terabyte PG 18/19: indexes, EXPLAIN IO/WAL, Wraparound/REPACK, PgBouncer, Patroni 5.0 & PITR.",
    },
    description: {
      bn: "অফিসিয়াল PostgreSQL 18 ও 19 (Nov 2026), PgBouncer ও Patroni 5.0 ডকস এবং DDIA ভিত্তি করে পেজ লেভেল থেকে টেরাবাইট HA ক্লাস্টার ও জিরো-ডাউনটাইম DDL পর্যন্ত সম্পূর্ণ DBA ট্র্যাক।",
      en: "Deep-dive grounded in PostgreSQL 18/19, PgBouncer, Patroni 5.0 docs & DDIA: indexes, EXPLAIN diagnostics, XID/MXID wraparound, PITR, pooling, and zero-downtime DDL.",
    },
    outcomes: [
      { bn: "PG 18/19 ইনডেক্স (`uuidv7`/Skip Scan) ও `EXPLAIN (BUFFERS, SERIALIZE, IO, WAL)` টিউনিং", en: "Tune PG 18/19 indexes & full `EXPLAIN` diagnostics" },
      { bn: "XID/MXID wraparound, `REPACK (CONCURRENTLY)`, PgBouncer, Patroni 5.0 ও PITR পরিচালনা", en: "Run online `REPACK`, Patroni 5.0 HA, PgBouncer & PITR recovery" },
    ],
    prerequisites: { bn: "বেসিক SQL SELECT/JOIN।", en: "Basic SQL SELECT/JOIN knowledge." },
    modules: [
      mod("pg-m1", 1, "TUNING", { bn: "ইনডেক্স ও কোয়েরি অপ্টিমাইজার", en: "Indexes & Query Planner" }, { bn: "পারফরম্যান্স টিউনিং", en: "Performance diagnostics" }, [], ["pg-indexes-gin-gist-brin-skipscan", "pg-explain-analyze-buffers-io", "db-slotted-pages-btree-splits", "efcore-sql-query-tuning"]),
      mod("pg-m2", 2, "OPS", { bn: "VACUUM, PITR ও HA ফেইলওভার", en: "VACUUM, PITR & HA Failover" }, { bn: "প্রোডাকশন রিলায়েবিলিটি", en: "Production resilience" }, [], ["pg-autovacuum-bloat-xid-mxid", "pg-pgbouncer-patroni-pitr-zero-downtime", "ddia-transactions-mvcc-isolation", "db-wal-recovery-aries-compaction"]),
      mod("pg-m3", 3, "SCALE", { bn: "pgvector, Partitioning ও Logical Replication", en: "pgvector, Partitioning & Logical Repl" }, { bn: "মাল্টি-টেরাবাইট ও AI-রেডি Postgres", en: "Multi-TB & vector-ready Postgres" }, [], ["pg-pgvector-hnsw-ivfflat-rag", "pg-declarative-partitioning-pruning", "pg-logical-replication-failover-slots"]),
    ],
    relatedProjectSlugs: ["pg-ha-tuning-lab", "mvcc-transactional-store"],
  },
  {
    slug: "qa-sdet-automation",
    group: "cloud-devops",
    level: "Zero → Top 1%",
    accent: "emerald",
    contentStatus: "blueprint",
    waveNumber: 4,
    nativeStack: ["Playwright", "TypeScript", "Pytest", "k6", "Pact", "CI/CD"],
    title: { bn: "QA অটোমেশন ও SDET ইঞ্জিনিয়ারিং", en: "QA Automation & SDET Engineering" },
    shortTitle: "QA & SDET",
    tagline: {
      bn: "Playwright E2E, API ও কন্ট্রাক্ট টেস্টিং (Pact), k6 লোড টেস্ট ও ফ্লেক-মুক্ত CI গেট।",
      en: "Build reliable Playwright E2E, API contract tests, k6 load suites & fast CI quality gates.",
    },
    description: {
      bn: "ম্যানুয়াল টেস্টিং থেকে শুরু করে প্রিন্সিপাল-লেভেল টেস্ট ইনফ্রাস্ট্রাকচার, শূন্য-ফ্লেক অটোমেশন ও প্রোডাকশন রেজিলিয়েন্স ভেরিফিকেশন।",
      en: "Progress from foundational test design to Playwright automation, Pact contract testing, k6 performance budgets, and sharded CI test infrastructure.",
    },
    outcomes: [
      { bn: "ফ্লেক-মুক্ত Playwright ও API অটোমেশন স্যুট তৈরি", en: "Build fast, reliable Playwright & API suites" },
      { bn: "k6 দিয়ে p95/p99 লোড ও স্ট্রেস টেস্টিং", en: "Verify p95/p99 latency budgets with k6" },
    ],
    prerequisites: { bn: "প্রোগ্রামিং বেসিক।", en: "Basic programming familiarity." },
    modules: [
      mod("qa-m1", 1, "AUTO", { bn: "Playwright E2E ও API টেস্টিং", en: "Playwright E2E & API Testing" }, { bn: "টেস্ট পিরামিড", en: "Automated test pyramid" }, [
        pl("Playwright Fixtures, POM ও Visual Regression", "Playwright Architecture & Visual Diffs", "রক্ষণাবেক্ষণযোগ্য E2E টেস্ট প্যাটার্ন।", "Clean locators, fixtures & trace viewer."),
        pl("k6 লোড টেস্টিং ও Pact Contract Testing", "k6 Load & Pact Contract Testing", "API কন্ট্রাক্ট ও বটলনেক ডিটেকশন।", "Catch breaking changes & latency cliffs early."),
      ]),
    ],
    relatedProjectSlugs: ["playwright-api-qa-suite"],
  },
  {
    slug: "ai-llm-engineering",
    group: "ai-data",
    level: "Zero → Top 1%",
    accent: "violet",
    contentStatus: "blueprint",
    waveNumber: 3,
    nativeStack: ["Python", "TypeScript", "LLM APIs", "RAG", "MCP", "Evals"],
    title: { bn: "AI ইঞ্জিনিয়ারিং: LLM, RAG, Agents ও Evals", en: "AI Engineering: LLMs, RAG & Agents" },
    shortTitle: "AI Engineering",
    tagline: {
      bn: "কনটেক্সট ইঞ্জিনিয়ারিং, হাইব্রিড RAG, নিরাপদ AI এজেন্ট, MCP এবং অটোমেটেড ইভ্যালুয়েশন।",
      en: "Build reliable production AI apps with context engineering, secure RAG, agents, MCP & evals.",
    },
    description: {
      bn: "ডেমো চ্যাটবট থেকে প্রোডাকশন AI সিস্টেমে যাওয়ার সম্পূর্ণ রোডম্যাপ — স্ট্রাকচার্ড আউটপুট, হাইব্রিড রিট্রিভাল, OWASP LLM সিকিউরিটি, এজেন্ট স্যান্ডবক্সিং ও ইভ্যাল হারনেস।",
      en: "Go beyond prompt demos into reliable production LLM engineering: retrieval pipelines, structured outputs, sandboxed tool-calling agents, prompt-injection security, and eval gates.",
    },
    outcomes: [
      { bn: "সিকিউর RAG ও ACL-ফিল্টার্ড রিট্রিভাল আর্কিটেকচার", en: "Build ACL-safe hybrid RAG pipelines" },
      { bn: "অটোমেটেড ইভ্যাল হারনেস ও এজেন্ট স্যান্ডবক্সিং", en: "Ship automated eval suites & safe MCP agents" },
    ],
    prerequisites: { bn: "Python বা TypeScript বেসিক।", en: "Basic Python or TypeScript." },
    modules: [
      mod("ai-m1", 1, "CORE", { bn: "কনটেক্সট ইঞ্জিনিয়ারিং ও সিকিউর RAG", en: "Context Eng & Secure RAG" }, { bn: "প্রোডাকশন রিট্রিভাল", en: "Production retrieval" }, [
        pl("Chunking, Hybrid Search (BM25+Vector) ও Reranking", "Hybrid RAG & Reranking", "উচ্চ-নির্ভুল রিট্রিভাল পাইপলাইন।", "Boosting precision & recall safely."),
        pl("Structured Output, Tool Use ও MCP", "Structured Output, Tools & MCP", "ডিটারমিনিস্টিক টুল-কলিং ইন্টিগ্রেশন।", "Safe tool schemas and MCP servers."),
      ], ["owasp-llm-top10", "secure-rag-defense"]),
      mod("ai-m2", 2, "EVAL", { bn: "ইভ্যালুয়েশন ও এজেন্ট স্কেলিং", en: "Evals & Agent Scaling" }, { bn: "কোয়ালিটি ও কস্ট কন্ট্রোল", en: "Quality & cost control" }, [
        pl("LLM-as-a-Judge ও Regression Eval Suites", "Eval Harnesses & Regression Suites", "প্রতি প্রম্পট/মডেল চেঞ্জে স্বয়ংক্রিয় যাচাই।", "Measuring quality before shipping."),
      ]),
    ],
    relatedProjectSlugs: ["secure-rag-guardrails", "agent-mcp-hardening", "llm-eval-gateway"],
  },
  {
    slug: "inference-mlops",
    group: "ai-data",
    level: "Advanced",
    accent: "rose",
    contentStatus: "blueprint",
    waveNumber: 3,
    nativeStack: ["Python", "PyTorch", "vLLM", "CUDA/Triton", "Kubernetes", "MLflow"],
    title: { bn: "LLM ইনফারেন্স অপ্টিমাইজেশন ও MLOps", en: "Inference Engineering & MLOps" },
    shortTitle: "Inference & MLOps",
    tagline: {
      bn: "VRAM/KV Cache গণিত, কোয়ান্টাইজেশন, vLLM, Triton কার্নেল ও GPU ক্লাস্টার MLOps।",
      en: "Slash token latency & GPU cost with quantization, PagedAttention, vLLM & production MLOps.",
    },
    description: {
      bn: "প্রোডাকশনে ওপেন-ওয়েট ও কাস্টম ML মডেল চালানোর হাই-পারফরম্যান্স ইঞ্জিনিয়ারিং — GPU রুফলাইন মডেল, FP8/INT4 কোয়ান্টাইজেশন, কন্টিনিউয়াস ব্যাচিং এবং অটোমেটেড ড্রিফট মনিটরিং।",
      en: "Bridge ML models and high-throughput systems engineering: VRAM budgeting, KV cache math, continuous batching, speculative decoding, CI/CT/CD, and drift observability.",
    },
    outcomes: [
      { bn: "মডেলের জন্য সঠিক GPU VRAM ও থ্রুপুট হিসাব", en: "Model VRAM, KV-cache & throughput accurately" },
      { bn: "রিপ্রোডিউসিবল MLOps ও ড্রিফট-মনিটরড সার্ভিং", en: "Deploy reproducible, drift-monitored ML services" },
    ],
    prerequisites: { bn: "Python ও Docker/Linux বেসিক।", en: "Python, Linux & Docker basics." },
    modules: [
      mod("inf-m1", 1, "SERVE", { bn: "LLM সার্ভিং ও কোয়ান্টাইজেশন", en: "LLM Serving & Quantization" }, { bn: "vLLM ও VRAM অপ্টিমাইজেশন", en: "vLLM & memory optimization" }, [
        pl("Prefill/Decode, PagedAttention ও Prefix Caching", "Prefill/Decode & PagedAttention", "TTFT ও TPOT ল্যাটেন্সি কমিয়ে আনা।", "Cutting tail latency with KV paging."),
        pl("FP8, AWQ ও GPTQ কোয়ান্টাইজেশন", "FP8, AWQ & GPTQ Quantization", "কোয়ালিটি ধরে রেখে ২×–৪× মেমোরি সাশ্রয়।", "2x–4x VRAM savings with minimal loss."),
      ]),
      mod("inf-m2", 2, "MLOPS", { bn: "MLOps পাইপলাইন ও GPU ক্লাস্টার", en: "MLOps Pipelines & GPU Clusters" }, { bn: "অটোমেশন ও ড্রিফট", en: "Automation & drift" }, [
        pl("MLflow, DVC ও Automated CT/CD", "MLflow, DVC & CT/CD", "ভার্সনড ডেটা ও ক্যানারি মডেল রোলআউট।", "Safe reproducible model releases."),
      ]),
    ],
    relatedProjectSlugs: ["quantized-vllm-bench", "mlops-drift-pipeline"],
  },
  {
    slug: "machine-learning-math",
    group: "ai-data",
    level: "Zero → Top 1%",
    accent: "fuchsia",
    contentStatus: "blueprint",
    waveNumber: 3,
    nativeStack: ["Python", "NumPy", "Linear Algebra", "Probability", "Scikit-Learn", "PyTorch"],
    title: { bn: "মেশিন লার্নিং ও ডিপ লার্নিং ফাউন্ডেশন", en: "Machine Learning & Deep Learning" },
    shortTitle: "ML & DL",
    tagline: {
      bn: "লিনিয়ার অ্যালজেব্রা, প্রোবাবিলিটি, ক্লাসিক্যাল ML, PyTorch ও ট্রান্সফরমার আর্কিটেকচার।",
      en: "Grounded in Bishop PRML, Alpaydin & CIML: ML math, classical models, PyTorch & transformers.",
    },
    description: {
      bn: "তোমার EBooks লাইব্রেরির `Machine learning` ফোল্ডারের ক্লাসিক বইগুলোকে (Bishop, Alpaydin, Duda, CIML) মডার্ন PyTorch ও ট্রান্সফরমারের সাথে যুক্ত করে পূর্ণাঙ্গ ট্র্যাক।",
      en: "Combines timeless mathematical rigor from classic ML texts with hands-on modern PyTorch, fine-tuning, and transformer implementations.",
    },
    outcomes: [
      { bn: "ম্যাথ ইনটুইশনসহ ক্লাসিক্যাল ও ডিপ মডেল তৈরি", en: "Build classical & deep models with math intuition" },
      { bn: "LoRA/QLoRA ফাইন-টিউনিং ও ডিস্ট্রিবিউটেড ট্রেনিং", en: "Fine-tune transformers with LoRA & DDP/FSDP" },
    ],
    prerequisites: { bn: "হাইস্কুল ম্যাথ ও Python বেসিক।", en: "High-school math & Python basics." },
    modules: [
      mod("ml-m1", 1, "MATH", { bn: "ML গণিত ও ক্লাসিক্যাল অ্যালগরিদম", en: "ML Math & Classical Models" }, { bn: "ভিত্তি ও ইনটুইশন", en: "Foundations & intuition" }, [
        pl("Linear Algebra, Gradients ও Bayes Rule", "Linear Algebra, Calculus & Bayes", "ব্যাকপ্রপ ও মডেল অনুমানের জ্যামিতি।", "Geometric intuition behind optimization."),
        pl("Trees, XGBoost ও Validation Hygiene", "Trees, XGBoost & Validation", "ডাটা লিকেজ ও ওভারফিটিং প্রতিরোধ।", "Robust CV splits & feature pipelines."),
      ], [], "Bishop PRML, Alpaydin, Duda, CIML"),
      mod("ml-m2", 2, "DL", { bn: "PyTorch ও Transformers", en: "PyTorch & Transformers" }, { bn: "আধুনিক ডিপ লার্নিং", en: "Modern deep learning" }, [
        pl("Autograd, Attention ও Transformer Block", "Autograd, Attention & Transformers", "শূন্য থেকে মিনি-ট্রান্সফরমার লেখা।", "Build a mini-GPT block from scratch."),
      ]),
    ],
    relatedProjectSlugs: ["ml-fraud-detector"],
  },
  {
    slug: "data-engineering-analytics",
    group: "ai-data",
    level: "Zero → Top 1%",
    accent: "amber",
    contentStatus: "blueprint",
    waveNumber: 3,
    nativeStack: ["SQL", "Python", "dbt", "Airflow", "Spark", "Kafka", "Iceberg"],
    title: { bn: "ডেটা ইঞ্জিনিয়ারিং, লেকহাউস ও স্ট্রিমিং", en: "Data Engineering & Lakehouse" },
    shortTitle: "Data Eng",
    tagline: {
      bn: "SQL, ডাইমেনশনাল মডেলিং, dbt, Airflow, Apache Spark, Kafka ও Iceberg লেকহাউস।",
      en: "Build reliable ELT pipelines, dimensional warehouses, Kafka streams & Iceberg lakehouses.",
    },
    description: {
      bn: "আধুনিক ডেটা স্ট্যাকের সম্পূর্ণ প্র্যাকটিক্যাল রোডম্যাপ — র-ডেটা ইনজেশন থেকে শুরু করে পেটাবাইট-স্কেল অ্যানালিটিক্স ও ML ফিচার পাইপলাইন।",
      en: "End-to-end modern data engineering from SQL analytics and dbt modeling to Airflow orchestration, Spark tuning, CDC streaming, and Iceberg tables.",
    },
    outcomes: [
      { bn: "আইডেম্পোটেন্ট ELT পাইপলাইন ও dbt টেস্টিং", en: "Ship idempotent ELT pipelines with dbt tests" },
      { bn: "স্ট্রিমিং ও ওপেন টেবিল ফরম্যাট (Iceberg) ডিজাইন", en: "Design streaming & Apache Iceberg architectures" },
    ],
    prerequisites: { bn: "SQL ও Python বেসিক।", en: "Basic SQL and Python." },
    modules: [
      mod("de-m1", 1, "ELT", { bn: "SQL, Parquet ও dbt মডেলিং", en: "SQL, Parquet & dbt Modeling" }, { bn: "ওয়ারহাউস ভিত্তি", en: "Warehouse fundamentals" }, [
        pl("Star Schema, SCD Type 2 ও Columnar Storage", "Star Schema, SCD2 & Parquet", "অ্যানালিটিকাল ডেটা মডেলিং ও কম্প্রেশন।", "Fast analytical schemas & columnar reads."),
        pl("Airflow/Dagster ও Idempotent Backfills", "Orchestration & Safe Backfills", "ফেইলিউর-সেফ DAG ও ডেটা কন্ট্র্যাক্ট।", "Reliable scheduling & schema contracts."),
      ], ["ddia-data-models-encoding-evolution", "ddia-batch-stream-processing"]),
    ],
    relatedProjectSlugs: ["lakehouse-elt-pipeline", "saas-metrics-analytics-case"],
  },
  {
    slug: "bi-data-science",
    group: "ai-data",
    level: "Zero → Top 1%",
    accent: "teal",
    contentStatus: "blueprint",
    waveNumber: 3,
    nativeStack: ["SQL", "Statistics", "Power BI", "DAX", "A/B Testing", "Causal Inference"],
    title: { bn: "ডেটা সায়েন্স, স্ট্যাটিসটিক্স ও BI অ্যানালিটিক্স", en: "Data Science, Stats & BI Analytics" },
    shortTitle: "BI & Data Sci",
    tagline: {
      bn: "পরিসংখ্যান, A/B এক্সপেরিমেন্ট, কজাল ইনফারেন্স, Power BI/DAX ও এক্সিকিউটিভ ড্যাশবোর্ড।",
      en: "Turn messy business data into causal insights, A/B decisions & executive BI dashboards.",
    },
    description: {
      bn: "ডেটা অ্যানালিস্ট, BI অ্যানালিস্ট ও ডেটা সায়েন্টিস্ট রোলের সম্মিলিত প্র্যাকটিক্যাল ট্র্যাক — ডিসিশন সায়েন্স থেকে সেমান্টিক BI লেয়ার পর্যন্ত।",
      en: "Unified track for Data Analysts, BI Developers & Data Scientists covering SQL cohorts, experimentation pitfalls, causal inference, and governed Power BI/Looker semantic models.",
    },
    outcomes: [
      { bn: "সঠিক A/B টেস্ট ও স্ট্যাটিস্টিক্যাল ইনফারেন্স পরিচালনা", en: "Run rigorous A/B tests & causal analyses" },
      { bn: "RLS-সুরক্ষিত এক্সিকিউটিভ স্টার-স্কিমা BI তৈরি", en: "Design fast governed BI star-schema models" },
    ],
    prerequisites: { bn: "স্প্রেডশিট বা SQL বেসিক।", en: "Basic spreadsheets or SQL." },
    modules: [
      mod("bi-m1", 1, "STATS", { bn: "এক্সপেরিমেন্টেশন ও কজাল ইনফারেন্স", en: "Experimentation & Causal Inference" }, { bn: "বৈজ্ঞানিক সিদ্ধান্ত", en: "Decision science" }, [
        pl("A/B Testing, SRM ও Simpson's Paradox", "A/B Pitfalls & Power Analysis", "ভুল কনভার্সন সিদ্ধান্ত থেকে সুরক্ষা।", "Avoid peeking, SRM & confounding traps."),
        pl("Power BI DAX ও Semantic Layer", "DAX Modeling & Semantic Layers", "সেলফ-সার্ভ এক্সিকিউটিভ KPI গভর্ন্যান্স।", "Trusted enterprise KPIs with RLS."),
      ]),
    ],
    relatedProjectSlugs: ["ab-experiment-platform", "executive-bi-star-schema", "saas-metrics-analytics-case"],
  },
  {
    slug: "game-dev-graphics",
    group: "specialized",
    level: "Zero → Top 1%",
    accent: "fuchsia",
    contentStatus: "blueprint",
    waveNumber: 5,
    nativeStack: ["C++", "C#", "Unity", "Unreal", "GLSL/HLSL", "ECS"],
    title: { bn: "গেম ডেভেলপমেন্ট ও কম্পিউটার গ্রাফিক্স", en: "Game Dev & Computer Graphics" },
    shortTitle: "Game & Graphics",
    tagline: {
      bn: "গেম লুপ, ৩ডি ম্যাথ, ECS, শেডার ও রিয়েল-টাইম রেন্ডারিং পাইপলাইন।",
      en: "Master real-time 2D/3D math, game loops, ECS engines, shaders & graphics pipelines.",
    },
    description: {
      bn: "তোমার EBooks লাইব্রেরির `Computer Graphics` ফোল্ডারের বইগুলোর ওপর ভিত্তি করে শূন্য থেকে 60/120fps গেম ও রেন্ডারিং ইঞ্জিন তৈরি করার ট্র্যাক।",
      en: "Grounded in classic computer graphics fundamentals paired with modern ECS architecture, shaders (GLSL/HLSL), physics loops, and frame-budget profiling.",
    },
    outcomes: [
      { bn: "ডেটা-ওরিয়েন্টেড ECS গেম লুপ ও ফিজিক্স", en: "Build cache-friendly ECS game engines" },
      { bn: "কাস্টম শেডার ও রিয়েল-টাইম লাইটিং", en: "Write custom vertex/fragment/compute shaders" },
    ],
    prerequisites: { bn: "C++, C# বা যেকোনো ভাষার বেসিক।", en: "Basic C++, C# or similar programming." },
    modules: [
      mod("gd-m1", 1, "GFX", { bn: "৩ডি ম্যাথ, শেডার ও ECS", en: "3D Math, Shaders & ECS" }, { bn: "রিয়েল-টাইম রেন্ডারিং", en: "Real-time rendering" }, [
        pl("ট্রান্সফরমেশন ম্যাট্রিক্স, কোয়াটারনিয়ন ও রে-কাস্টিং", "Matrices, Quaternions & Raycasting", "৩ডি ক্যামেরা ও স্পেস গণিত।", "Model-View-Projection math clearly."),
        pl("PBR শেডার ও Data-Oriented ECS", "PBR Shaders & Data-Oriented ECS", "ফ্রেম বাজেট রক্ষা করে স্মুথ অ্যানিমেশন।", "Keeping 16.6ms budgets under load."),
      ], ["graphs-bfs-dfs", "stack-vs-heap"]),
    ],
    relatedProjectSlugs: ["mini-2d-ecs-engine"],
  },
  {
    slug: "server-side-game-dev",
    group: "specialized",
    level: "Intermediate",
    accent: "indigo",
    contentStatus: "blueprint",
    waveNumber: 5,
    nativeStack: ["C++", "Go", "Rust", "UDP/QUIC", "Redis", "Agones/K8s"],
    title: { bn: "মাল্টিপ্লেয়ার গেম সার্ভার ও নেটকোড", en: "Multiplayer Game Servers & Netcode" },
    shortTitle: "Game Netcode",
    tagline: {
      bn: "Authoritative UDP টিক-সার্ভার, ল্যাগ কম্পেনসেশন, ম্যাচমেকিং ও ওয়ার্ল্ড শার্টিং।",
      en: "Engineer low-latency authoritative servers, lag compensation, matchmaking & sharded worlds.",
    },
    description: {
      bn: "কনকারেন্ট মাল্টিপ্লেয়ার গেমের ব্যাকএন্ড আর্কিটেকচার — ডেল্টা কম্প্রেশন, ক্লায়েন্ট প্রেডিকশন, রোলব্যাক নেটকোড, অ্যান্টি-চিট ও Agones/Kubernetes ফ্লিট স্কেলিং।",
      en: "Build real-time multiplayer infrastructure covering fixed tickrate loops, UDP serialization, server rewind, MMR matchmaking, and cheat-resistant economies.",
    },
    outcomes: [
      { bn: "Authoritative UDP টিকরেট সার্ভার ও প্রেডিকশন", en: "Implement authoritative tick loops & prediction" },
      { bn: "অ্যান্টি-চিট ও শর্ডেড ম্যাচমেকিং আর্কিটেকচার", en: "Design cheat-resistant economies & sharding" },
    ],
    prerequisites: { bn: "নেটওয়ার্কিং ও কনকারেন্সি বেসিক।", en: "Basic networking & concurrency." },
    modules: [
      mod("gs-m1", 1, "NET", { bn: "রিয়েল-টাইম নেটকোড ও শার্টিং", en: "Real-Time Netcode & Sharding" }, { bn: "লো-ল্যাটেন্সি সার্ভার", en: "Low-latency architecture" }, [
        pl("State Delta Compression ও Interpolation", "Delta Compression & Interpolation", "সীমিত ব্যান্ডউইথে স্মুথ সিঙ্ক।", "Packing packets for 60Hz games."),
        pl("Client Prediction ও Server Rewind", "Prediction & Lag Compensation", "হাই-পিং প্লেয়ারে ন্যায্য হিট-ডিটেকশন।", "Fair hit registration across regions."),
      ], ["ipv4-tcp-tls-handshake", "consistent-hashing-ring"]),
    ],
    relatedProjectSlugs: ["multiplayer-tick-server"],
  },
  {
    slug: "blockchain-web3",
    group: "specialized",
    level: "Intermediate",
    accent: "amber",
    contentStatus: "blueprint",
    waveNumber: 5,
    nativeStack: ["Solidity", "Rust", "Foundry", "Cryptography", "EVM", "ZK"],
    title: { bn: "ব্লকচেইন, ক্রিপ্টোগ্রাফি ও স্মার্ট কন্ট্র্যাক্ট", en: "Blockchain, Crypto & Smart Contracts" },
    shortTitle: "Blockchain",
    tagline: {
      bn: "হ্যাশিং, ডিজিটাল সিগনেচার, Solidity/Foundry অডিটিং, L2 Rollups ও ZK প্রুফ।",
      en: "Master applied cryptography, audited Solidity/Rust contracts, L2 rollups & ZK basics.",
    },
    description: {
      bn: "বিকেন্দ্রীকৃত ও অ্যাডভারসারিয়াল-সেফ সিস্টেম ডিজাইন — পাবলিক-কি ক্রিপ্টোগ্রাফি থেকে ফাজ-টেস্টেড স্মার্ট কন্ট্র্যাক্ট, MEV ও জিরো-নলেজ প্রুফ।",
      en: "Deep engineering track on cryptographic ledgers, BFT consensus, gas-safe Solidity with Foundry fuzzing, bridge security, and zero-knowledge rollups.",
    },
    outcomes: [
      { bn: "অডিটেবল ও ফাজ-টেস্টেড স্মার্ট কন্ট্র্যাক্ট লেখা", en: "Write fuzz-tested, exploit-resistant contracts" },
      { bn: "ক্রস-চেইন ব্রিজ ও L2 সিকিউরিটি মূল্যায়ন", en: "Analyze rollup & bridge threat models" },
    ],
    prerequisites: { bn: "যেকোনো প্রোগ্রামিং ভাষার বেসিক।", en: "Basic programming experience." },
    modules: [
      mod("bc-m1", 1, "CRYPTO", { bn: "ক্রিপ্টোগ্রাফি ও কনসেনসাস", en: "Cryptography & Consensus" }, { bn: "সিকিউর লেজার ভিত্তি", en: "Ledger security core" }, [
        pl("ECDSA/Ed25519, Merkle Tree ও Signatures", "Signatures & Merkle Proofs", "ইমিউটেবল ভেরিফিকেশনের গণিত।", "Verifiable integrity without central trust."),
        pl("Reentrancy, Invariant Fuzzing ও L2 Rollups", "Contract Audits & L2 Rollups", "বড় DeFi এক্সপ্লয়েট প্রতিরোধ।", "Defending against real exploit classes."),
      ], ["ddia-consistency-consensus-raft"]),
    ],
    relatedProjectSlugs: ["audited-escrow-contract"],
  },
  {
    slug: "devsecops-cloud-security",
    group: "security-ai",
    level: "Intermediate",
    accent: "rose",
    contentStatus: "blueprint",
    waveNumber: 4,
    nativeStack: ["SAST/DAST", "SBOM", "Sigstore", "OPA/Kyverno", "Vault", "IAM"],
    title: { bn: "DevSecOps ও ক্লাউড সিকিউরিটি ইঞ্জিনিয়ারিং", en: "DevSecOps & Cloud Security" },
    shortTitle: "DevSecOps",
    tagline: {
      bn: "CI/CD সাপ্লাই-চেইন (SBOM/SLSA), Policy-as-Code, K8s হার্ডেনিং ও Zero Trust।",
      en: "Automate supply-chain security (SBOM/SLSA), SAST/DAST, OPA policies & cloud hardening.",
    },
    description: {
      bn: "তোমার EBooks লাইব্রেরির `Cryptography and network security (Stallings 4e 983p)` ও আধুনিক SLSA/Sigstore স্ট্যান্ডার্ড মিলিয়ে স্বয়ংক্রিয় সিকিউরিটি ইঞ্জিনিয়ারিং ট্র্যাক।",
      en: "Combines classic cryptography/network security foundations with modern CI/CD supply-chain signing, keyless OIDC, Policy-as-Code, and runtime container defense.",
    },
    outcomes: [
      { bn: "SLSA L3 সাইনড CI/CD সাপ্লাই-চেইন তৈরি", en: "Build signed SLSA L3 CI/CD pipelines" },
      { bn: "OPA/Kyverno দিয়ে Kubernetes পলিসি অটোমেশন", en: "Enforce K8s guardrails with OPA/Kyverno" },
    ],
    prerequisites: { bn: "Docker, Git ও বেসিক নেটওয়ার্কিং।", en: "Docker, Git & basic networking." },
    modules: [
      mod("dso-m1", 1, "SEC", { bn: "সাপ্লাই-চেইন ও পলিসি-অ্যাজ-কোড", en: "Supply Chain & Policy-as-Code" }, { bn: "শিফট-লেফট গার্ডরেইল", en: "Automated guardrails" }, [
        pl("SAST/SCA/DAST ও Secret Scanning", "SAST/SCA/DAST Pipelines", "CI-তেই ভালনারেবিলিটি ব্লক করা।", "Catching CVEs and leaks before merge."),
        pl("SBOM, Cosign ও OPA/Kyverno", "SBOM, Cosign & OPA Policies", "ক্লাস্টারে শুধু ভেরিফায়েড ইমেজ রান।", "Enforcing signed provenance in Kubernetes."),
      ], ["zero-trust-iam-firewall", "web-api-security-owasp"]),
    ],
    relatedProjectSlugs: ["slsa-supply-chain-ci", "zero-trust-reverse-proxy"],
  },
  {
    slug: "engineering-management-staff",
    group: "product-leadership",
    level: "Advanced",
    accent: "indigo",
    contentStatus: "blueprint",
    waveNumber: 6,
    nativeStack: ["RFC/ADR", "OKRs", "DORA", "Team Topologies", "Hiring", "Org Design"],
    title: { bn: "ইঞ্জিনিয়ারিং ম্যানেজমেন্ট ও Staff+ লিডারশিপ", en: "Engineering Leadership & Staff+ Track" },
    shortTitle: "EM & Staff+",
    tagline: {
      bn: "হায়ারিং, ১:১ কোচিং, DORA মেট্রিকস, RFC/ADR লিডারশিপ ও অর্গানাইজেশনাল ডিজাইন।",
      en: "Master Staff+ influence, RFCs/ADRs, hiring bars, 1:1 coaching, DORA metrics & org topology.",
    },
    description: {
      bn: "Senior থেকে Staff, Principal, EM এবং VP/CTO পথে ওঠার প্র্যাকটিক্যাল নন-কোডিং ও টেক-স্ট্র্যাটেজি প্লেবুক।",
      en: "Practical playbook for Senior-to-Staff/Principal ICs and Engineering Managers covering execution, org topology, RFC persuasion, budgeting, and executive alignment.",
    },
    outcomes: [
      { bn: "মাল্টি-টিম RFC/ADR ও অর্গ-ডিজাইন ডকুমেন্ট লেখা", en: "Write persuasive RFCs & org design docs" },
      { bn: "DORA ও SLO দিয়ে হাই-ট্রাস্ট টিম পরিচালনা", en: "Lead high-trust teams with DORA & SLOs" },
    ],
    prerequisites: { bn: "যেকোনো সফটওয়্যার টিমে কাজের অভিজ্ঞতা।", en: "Experience shipping software on a team." },
    modules: [
      mod("em-m1", 1, "LEAD", { bn: "লিডারশিপ ও অর্গ-অপারেটিং মডেল", en: "Leadership & Operating Model" }, { bn: "Staff+ ও EM ফাউন্ডেশন", en: "Influence & execution" }, [
        pl("১:১, ফিডব্যাক ও ক্যারিয়ার ল্যাডার কোচিং", "1:1s, Feedback & Growth Ladders", "ইঞ্জিনিয়ারদের আস্থা ও গ্রোথ তৈরি।", "Coaching engineers to the next level."),
        pl("Team Topologies ও DORA Metrics", "Team Topologies & DORA", "কনওয়ের ল ও ডেলিভারি ভেলোসিটি।", "Designing low-friction team boundaries."),
      ], ["system-thinking-tradeoffs"]),
    ],
    relatedProjectSlugs: ["em-team-operating-manual"],
  },
  {
    slug: "product-design-growth",
    group: "product-leadership",
    level: "Zero → Top 1%",
    accent: "amber",
    contentStatus: "blueprint",
    waveNumber: 6,
    nativeStack: ["Product Discovery", "Figma", "UX Research", "Diátaxis", "DevRel", "Technical SEO"],
    title: { bn: "প্রোডাক্ট, UX/UI ডিজাইন, টেক রাইটিং, DevRel ও SEO", en: "Product, Design, Docs, DevRel & SEO" },
    shortTitle: "Product & Growth",
    tagline: {
      bn: "PRD, Figma ডিজাইন সিস্টেম, ইউজার রিসার্চ, OpenAPI ডকস, DevRel ও টেকনিক্যাল SEO।",
      en: "Complete non-coding tech career core: PM, Product/UX Design, Docs-as-Code, DevRel & SEO.",
    },
    description: {
      bn: "কোডিং ছাড়াই (বা টেক-অ্যাডজাসেন্ট হিসেবে) টেক ইন্ডাস্ট্রির ৬টি হাই-ডিমান্ড ক্যারিয়ার — Product Manager, Product Designer, UX Researcher, Technical Writer, DevRel ও Technical SEO।",
      en: "Equips learners for high-impact product, design, developer-experience, and growth careers with real portfolio artifacts: PRDs, token kits, UX studies, API portals & SEO audits.",
    },
    outcomes: [
      { bn: "ডেটা-ব্যাকড PRD, UX রিসার্চ কেস ও ডিজাইন সিস্টেম তৈরি", en: "Ship PRDs, UX case studies & tokenized kits" },
      { bn: "Docs-as-Code, DevRel ডেমো ও টেকনিক্যাল SEO অডিট", en: "Build API doc portals, DX demos & SEO audits" },
    ],
    prerequisites: { bn: "কোনো পূর্ব অভিজ্ঞতা লাগবে না।", en: "No prior experience required." },
    modules: [
      mod("pd-m1", 1, "PM/UX", { bn: "প্রোডাক্ট ডিসকভারি, UI ও UX", en: "Product Discovery, UI & UX" }, { bn: "কাস্টমার ও ডিজাইন", en: "Customer & craft" }, [
        pl("PRD লেখা ও Opportunity Trees", "PRDs & Opportunity Solution Trees", "সঠিক সমস্যা বাছাই ও প্রায়োরিটাইজেশন।", "Prioritizing high-leverage user bets."),
        pl("Figma Tokens ও Usability Testing", "Figma Tokens & Usability Testing", "প্রমাণভিত্তিক ইন্টারফেস ও অ্যাক্সেসিবিলিটি।", "Evidence-driven UI & accessibility."),
      ]),
      mod("pd-m2", 2, "GROWTH", { bn: "টেক রাইটিং, DevRel ও SEO", en: "Docs, DevRel & Technical SEO" }, { bn: "অ্যাডপশন ও ডিসকভারি", en: "Adoption & discovery" }, [
        pl("Diátaxis, OpenAPI ও Docs-as-Code", "Diátaxis & OpenAPI Portals", "ডেভেলপার-প্রিয় সেলফ-সার্ভ ডকস।", "Shipping verified developer documentation."),
        pl("Technical SEO, JSON-LD ও DX Audits", "Technical SEO & DX Friction Logs", "সার্চ ও AI ডিসকভারি আর্কিটেকচার।", "Crawlability, CWV & AI search readiness."),
      ]),
    ],
    relatedProjectSlugs: [
      "saas-prd-discovery-pack",
      "figma-token-design-system",
      "ux-research-audit-case",
      "docs-as-code-openapi-portal",
      "devrel-dx-demo-kit",
      "technical-seo-audit-kit",
    ],
  },
  {
    slug: "russian-language",
    group: "world-languages",
    level: "Zero → Top 1%",
    accent: "rose",
    contentStatus: "complete",
    waveNumber: 1,
    nativeStack: ["33 Cyrillic", "Akanie", "6 Cases", "3 Tenses", "Aspect", "Verbs of Motion", "TORFL A1–C2"],
    title: {
      bn: "রাশিয়ান ভাষা কমপ্লিট বই (শূন্য থেকে প্রো · বাংলা ব্যাখ্যাসহ)",
      en: "Complete Russian Language (Zero → Pro C1/C2)",
    },
    shortTitle: "Russian (Русский)",
    tagline: {
      bn: "শুধু বাংলা পড়তে জানলেই ৩৩ বর্ণমালা → শব্দ গঠন → ব্যাকরণ ও ৬ কারক → রাশিয়া সারভাইভাল → প্রো (TORFL A1–C2)!",
      en: "From 33 Cyrillic letters & word building to 6 cases, 3 tenses, Russia survival scripts, Aspect, Motion & Pro C1/C2 fluency.",
    },
    description: {
      bn: "রাশিয়া যাত্রা ও প্রো-লেভেল দক্ষতার জন্য একদম শূন্য থেকে বাংলা বইয়ের মতো ধাপে ধাপে সাজানো পূর্ণাঙ্গ রাশিয়ান কোর্স — ৩৩ অক্ষরের ইন্টারঅ্যাক্টিভ অডিও ল্যাব, ছদ্মবেশী অক্ষর, `Аканье` উচ্চারণ, শব্দ-লিঙ্গ, SVO বাক্য গঠন, ৩ কাল, বাংলা বিভক্তির সাথে মিলিয়ে ৬টি কারক, এয়ারপোর্ট-মেট্রো-ক্যাফে-হাসপাতাল সংলাপ, Verb Aspect, Verbs of Motion এবং B2–C2 প্রফেশনাল সাবলীলতা!",
      en: "A textbook-clear bilingual Russian mastery course designed so anyone who reads Bengali can go from zero to Pro (TORFL A1–C2): interactive 33-letter audio lab, syllable building & stress (`akanie`), gender & numbers, English-style sentence formulas, all 3 tenses, all 6 cases, real Russia survival dialogues, Verb Aspect, Verbs of Motion, and B2–C2 workplace fluency.",
    },
    outcomes: [
      { bn: "১ দিনেই ৩৩টি সিরিলিক অক্ষর, ৭ ছদ্মবেশী অক্ষর ও `Аканье` উচ্চারণ শিখে মস্কোর সাইনবোর্ড পড়া", en: "Decode all 33 Cyrillic letters, vowel reduction (`akanie`), and Moscow street signs from day one" },
      { bn: "ইংরেজি ব্যাকরণের মতো পরিষ্কার ফর্মুলায় লিঙ্গ, সংখ্যা, SVO বাক্য, ৩ কাল ও ৬টি কারক আয়ত্ত করা", en: "Build sentences effortlessly with gender rules, 3 tenses, and the complete 6-case engine" },
      { bn: "এয়ারপোর্ট, মেট্রো, সিম/ব্যাংক, ক্যাফে, বাসা ও হাসপাতাল একাই সামলে B1–C1 প্রো স্তরে পৌঁছানো", en: "Navigate daily life in Russia solo and master Aspect, Verbs of Motion, and B2–C1 workplace Russian" },
    ],
    prerequisites: {
      bn: "কোনো পূর্ব রাশিয়ান বা ইংরেজি জ্ঞান লাগবে না — শুধু বাংলা পড়তে জানলেই শুরু করতে পারবে!",
      en: "Zero prior Russian needed — anyone who can read Bengali can start from Chapter 1!",
    },
    modules: [
      mod("ru-m1", 1, "L0–L1", { bn: "পর্ব ১: ৩৩ বর্ণমালা, শব্দ বানানো ও উচ্চারণ", en: "Part 1: 33 Cyrillic Letters, Syllables & Stress" }, { bn: "চেনা/ছদ্মবেশী অক্ষর, `Аканье` ও `Ь`/`Ъ`", en: "Reading Cyrillic, akanie & signs" }, [], [
        "russian-cyrillic-alphabet-sounds",
        "russian-syllables-stress-hard-soft",
      ]),
      mod("ru-m2", 2, "L2 · A1", { bn: "পর্ব ২: শব্দের লিঙ্গ, সংখ্যা ও প্রথম বাক্য গঠন", en: "Part 2: Gender, Numbers & First Sentences" }, { bn: "লিঙ্গ, বহুবচন, SVO, `У меня́ есть` ও প্রশ্ন", en: "Gender, plurals, SVO & questions" }, [], [
        "russian-word-gender-plurals-pronouns",
        "russian-first-sentences-svo-questions",
      ]),
      mod("ru-m3", 3, "L3–L4 · A2", { bn: "পর্ব ৩: ক্রিয়ার ৩ কাল ও সম্পূর্ণ ৬ কারক (Cases)", en: "Part 3: 3 Tenses & All 6 Russian Cases" }, { bn: "বর্তমান/অতীত/ভবিষ্যৎ + ৬ বিভক্তি ইঞ্জিন", en: "Verbs + Nominative to Instrumental" }, [], [
        "russian-verbs-present-past-future",
        "russian-cases-nom-acc-prep",
        "russian-cases-gen-dat-inst",
      ]),
      mod("ru-m4", 4, "L5 · LIFE", { bn: "পর্ব ৪: রাশিয়া ভ্রমণ ও দৈনন্দিন সারভাইভাল কিট", en: "Part 4: Real-Life Russia Survival Kit" }, { bn: "এয়ারপোর্ট, মেট্রো, সিম, হালাল ক্যাফে, বাসা ও ডাক্তার", en: "Airport, metro, shops, flat & 112" }, [], [
        "russian-survival-airport-metro-life",
      ]),
      mod("ru-m5", 5, "L6–L9+ · PRO", { bn: "পর্ব ৫: Aspect, Verbs of Motion ও প্রো লেভেল (B1 → C2)", en: "Part 5: Aspect, Motion & Pro Fluency (B1–C2)" }, { bn: "চলমান/সম্পন্ন, প্রিফিক্স, `что́бы`, Participles ও রোডম্যাপ", en: "Aspect pairs, prefixes, clauses & emails" }, [], [
        "russian-aspect-verbs-of-motion",
        "russian-pro-fluency-participles-registers",
      ]),
    ],
    relatedProjectSlugs: ["russia-survival-fluency-playbook"],
  },
  {
    slug: "math-for-cs-ai",
    group: "ai-data",
    level: "Zero → Top 1%",
    accent: "indigo",
    contentStatus: "complete",
    waveNumber: 1,
    nativeStack: ["Discrete Math", "Number Theory", "Linear Algebra", "Calculus", "Probability", "IEEE-754 & SLO Math"],
    title: {
      bn: "ম্যাথ ফর CS, ইঞ্জিনিয়ারিং ও AI (শূন্য থেকে টপ ১%)",
      en: "Math for CS, Engineering & AI (Zero → Top 1%)",
    },
    shortTitle: "Math for CS & AI",
    tagline: {
      bn: "Discrete Math → Number Theory & Crypto → Linear Algebra → Calculus & Gradients → Probability & Info Theory → Practical Engineering Math!",
      en: "From logic, proofs, and RSA math through linear algebra, backprop, Bayes, entropy, IEEE-754 stability, and capacity/SLO math.",
    },
    description: {
      bn: "স্কুলের শুকনো সূত্র নয় — MIT 6.042J, 3Blue1Brown, MIT 18.06, Mathematics for Machine Learning, Rosen ও Concrete Mathematics থেকে যাচাইকৃত ১২টি ডিপ লেসন, যেখানে প্রতিটি গণিত সরাসরি প্রোডাকশন বাগ ও AI/সিস্টেমসের সাথে যুক্ত।",
      en: "Twelve deep bilingual lessons grounded in MIT 6.042J, 3Blue1Brown, MIT 18.06, MML Book, Rosen, Concrete Mathematics, Goldberg IEEE-754, and Google SRE.",
    },
    outcomes: [
      { bn: "De Morgan, Induction, Pigeonhole ও RSA ক্রিপ্টো ম্যাথ দিয়ে বাগ-মুক্ত গার্ড ও ID সাইজিং", en: "Write bug-free logic guards, inductive proofs, and collision-safe ID sizing" },
      { bn: "Cosine Similarity, SVD/PCA, Chain Rule/Backprop ও Gradient Descent হাতে-কলমে বোঝা", en: "Master embeddings, SVD/PCA, backpropagation, and stable optimization" },
      { bn: "Bayes, Entropy, IEEE-754 Softmax/Log-Sum-Exp, Little’s Law ও P99 ক্যাপাসিটি প্ল্যানিং", en: "Apply Bayes, cross-entropy, Log-Sum-Exp, Little’s Law, Amdahl, and SLO budgets" },
    ],
    prerequisites: {
      bn: "হাইস্কুল বেসিক গণিত ও যেকোনো একটি প্রোগ্রামিং ভাষার প্রাথমিক ধারণা।",
      en: "High-school algebra and basic familiarity with any programming language.",
    },
    modules: [
      mod("math-m1", 1, "L0–L1 · DISCRETE", { bn: "পর্ব ১: লজিক, প্রুফ, সেট ও ইনডাকশন", en: "Part 1: Logic, Proofs, Sets & Induction" }, { bn: "De Morgan, quantifiers, invariants", en: "Boolean guards & recursion proofs" }, [], [
        "math-logic-truth-tables-proofs",
        "math-sets-relations-induction",
      ], "Rosen, MIT 6.042J"),
      mod("math-m2", 2, "L2 · CRYPTO & COUNT", { bn: "পর্ব ২: Combinatorics ও Number Theory / Crypto", en: "Part 2: Combinatorics & Number Theory / Crypto" }, { bn: "Birthday Paradox, `-1 % 5`, RSA", en: "Collisions, modular math & RSA" }, [], [
        "math-combinatorics-pigeonhole-recurrences",
        "math-number-theory-crypto-foundations",
      ], "Concrete Mathematics, Clark NT"),
      mod("math-m3", 3, "L3–L4 · LINALG", { bn: "পর্ব ৩: Linear Algebra (AI ও 3D জ্যামিতি)", en: "Part 3: Linear Algebra (Vectors, SVD & PCA)" }, { bn: "Cosine similarity, eigenvalues, SVD", en: "Embeddings & dimensionality reduction" }, [], [
        "math-vectors-matrices-transformations",
        "math-eigenvalues-svd-pca",
      ], "3Blue1Brown, MIT 18.06, MML Book"),
      mod("math-m4", 4, "L5 · CALCULUS", { bn: "পর্ব ৪: Calculus, Gradients ও Optimization", en: "Part 4: Calculus, Gradients & Optimization" }, { bn: "Chain rule, backprop, GD/AdamW", en: "Derivatives to stable training" }, [], [
        "math-derivatives-chain-rule-backprop",
        "math-optimization-gradient-descent-convexity",
      ], "3Blue1Brown, MML Book"),
      mod("math-m5", 5, "L6 · PROB & INFO", { bn: "পর্ব ৫: Probability, Statistics ও Info Theory", en: "Part 5: Probability, Bayes & Info Theory" }, { bn: "Base-rate fallacy, entropy, A/B tests", en: "Bayes, cross-entropy & p-hacking" }, [], [
        "math-probability-bayes-distributions",
        "math-information-theory-entropy-estimation",
      ], "Bishop PRML, MML Book"),
      mod("math-m6", 6, "L7–L9+ · ENG MATH", { bn: "পর্ব ৬: Practical Engineering Math", en: "Part 6: Practical Engineering Math" }, { bn: "IEEE-754, Log-Sum-Exp, Little’s Law, P99", en: "Stability, quantization & SLO math" }, [], [
        "math-floating-point-numerical-stability",
        "math-capacity-queueing-slo-engineering",
      ], "Goldberg IEEE-754, Google SRE Book"),
    ],
    relatedProjectSlugs: [],
  },
];
