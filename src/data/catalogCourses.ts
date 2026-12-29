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
    level: "Intermediate",
    accent: "blue",
    contentStatus: "blueprint",
    waveNumber: 1,
    nativeStack: ["React", "Next.js", "TypeScript", "TanStack Query", "PostgreSQL", "Zod"],
    title: { bn: "React, Next.js ও ফুল-স্ট্যাক ওয়েব অ্যাপ", en: "React, Next.js & Full-Stack Web" },
    shortTitle: "React & Next.js",
    tagline: {
      bn: "RSC, SSR/ISR, ক্যাশিং, অথেনটিকেশন, ফর্ম ও প্রোডাকশন ফুল-স্ট্যাক আর্কিটেকচার।",
      en: "Ship production full-stack apps with React, Next.js App Router, RSC, caching, auth & SQL.",
    },
    description: {
      bn: "আধুনিক React ও Next.js ব্যবহার করে সার্ভার-সাইড রেন্ডারিং, রিয়েল-টাইম UI, স্টেট আর্কিটেকচার, সেশন/OAuth অথেনটিকেশন এবং এন্ড-টু-এন্ড ফুল-স্ট্যাক অ্যাপ্লিকেশন তৈরি।",
      en: "Build modern full-stack products with React Server Components, App Router caching, mutations, auth, database modeling, and automated E2E tests.",
    },
    outcomes: [
      { bn: "RSC, SSR, SSG ও ISR-এর সঠিক ট্রেড-অফ নির্ধারণ", en: "Choose rightly between RSC, SSR, SSG & ISR" },
      { bn: "সিকিউর অথেনটিকেশন, ভ্যালিডেশন ও রিয়ায়েবল মিউটেশন", en: "Implement auth, validation & resilient mutations" },
    ],
    prerequisites: { bn: "HTML/CSS, JavaScript ও TypeScript বেসিক।", en: "HTML/CSS, JavaScript & TypeScript basics." },
    modules: [
      mod("rn-m1", 1, "REACT", { bn: "React আর্কিটেকচার ও স্টেট", en: "React Architecture & State" }, { bn: "হুকস, রেন্ডারিং ও প্যাটার্ন", en: "Hooks, rendering & patterns" }, [
        pl("React Reconciliation ও Re-Render Control", "Reconciliation & Render Optimization", "স্টেট কোলোকেশন ও মেমোয়াইজেশন।", "State colocation & avoiding wasted renders."),
        pl("TanStack Query, Optimistic UI ও Forms", "Server State, Optimistic UI & Zod", "রেসিলিয়েন্ট ডেটা ফেচিং ও ভ্যালিডেশন।", "Robust client-server sync & validation."),
      ]),
      mod("rn-m2", 2, "NEXT", { bn: "Next.js App Router ও ক্যাশিং", en: "Next.js App Router & Caching" }, { bn: "সার্ভার ও ক্লায়েন্ট বাউন্ডারি", en: "Server/client boundaries" }, [
        pl("Server Components, Streaming ও Suspense", "RSC, Streaming & Suspense", "শূন্য-ওয়াটারফল লেআউট ও ডেটা লোডিং।", "Eliminate waterfalls with streaming."),
        pl("Caching, Revalidation ও Edge Delivery", "Caching, Revalidation & Edge", "হাইব্রিড স্ট্যাটিক + ডায়নামিক স্কেলিং।", "Tag-based invalidation & CDN caching."),
      ], ["sysdesign-scale-zero-to-millions"]),
    ],
    relatedProjectSlugs: ["realtime-kanban-nextjs", "design-system-monorepo"],
  },
  {
    slug: "backend-engineering-polyglot",
    group: "web-mobile",
    level: "Zero → Top 1%",
    accent: "emerald",
    contentStatus: "blueprint",
    waveNumber: 1,
    nativeStack: ["Python", "Go", "Node.js", "Java", "REST/gRPC/GraphQL", "Redis"],
    title: { bn: "ব্যাকএন্ড ইঞ্জিনিয়ারিং (Python · Go · Node · Java)", en: "Polyglot Backend Engineering" },
    shortTitle: "Backend Core",
    tagline: {
      bn: "REST/gRPC/GraphQL API, অথ, ক্যাশিং, মেসেজ কিউ ও ল্যাঙ্গুয়েজ-নিরপেক্ষ সার্ভার প্যাটার্ন।",
      en: "Language-agnostic backend mastery across REST/gRPC/GraphQL, auth, queues, caching & observability.",
    },
    description: {
      bn: "একটি নির্দিষ্ট ফ্রেমওয়ার্কের বাইরে গিয়ে পুরো ইন্ডাস্ট্রির ব্যাকএন্ড আর্কিটেকচার — Node.js, Go, Python (FastAPI) ও Java (Spring Boot)-এর মূল শক্তি ও প্রোডাকশন প্যাটার্নসমূহ।",
      en: "Learn core backend engineering independently of any single vendor framework, comparing real production idioms across Go, Python, Node.js, and Java.",
    },
    outcomes: [
      { bn: "ইন্ডাস্ট্রি-স্ট্যান্ডার্ড API ও Idempotent ওয়ার্কার ডিজাইন", en: "Design resilient APIs, webhooks & idempotent workers" },
      { bn: "Redis ক্যাশিং, রেট লিমিটিং ও কনকারেন্ট জব কিউ", en: "Implement caching, rate limiting & bounded queues" },
    ],
    prerequisites: { bn: "যেকোনো ১টি প্রোগ্রামিং ভাষার বেসিক।", en: "Basic programming in any language." },
    modules: [
      mod("be-m1", 1, "API", { bn: "API প্রোটোকল ও অথেনটিকেশন", en: "API Protocols & Auth" }, { bn: "REST, gRPC, GraphQL ও OAuth 2.0", en: "Protocols & security" }, [
        pl("REST বনাম gRPC বনাম GraphQL", "REST vs gRPC vs GraphQL", "সঠিক সার্ভিস-টু-সার্ভিস প্রোটোকল বাছাই।", "Picking the right contract per workload."),
        pl("OAuth 2.0, OIDC, JWT ও Session Security", "OAuth 2.0, OIDC & Session Security", "নিরাপদ টোকেন ও রিফ্রেশ রোটেশন।", "Token rotation & threat defenses."),
      ], ["ipv4-tcp-tls-handshake", "web-api-security-owasp"]),
      mod("be-m2", 2, "SCALE", { bn: "ক্যাশিং, কিউ ও অবজারভেবিলিটি", en: "Caching, Queues & Observability" }, { bn: "হাই-থ্রুপুট সার্ভার অপারেশন", en: "High-throughput operations" }, [
        pl("Redis ক্যাশিং প্যাটার্ন ও Cache Stampede", "Redis Patterns & Stampede Defense", "Cache-aside, TTL ও সিঙ্গেলফ্লাইট।", "Preventing thundering herds."),
        pl("OpenTelemetry Tracing ও Structured Logs", "OpenTelemetry & Structured Logging", "সিস্টেম জুড়ে রিকোয়েস্ট ট্রেসিং।", "End-to-end distributed tracing."),
      ], ["api-rate-limiter", "ddia-batch-stream-processing"]),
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
    contentStatus: "blueprint",
    waveNumber: 2,
    nativeStack: ["Linux", "Bash", "Docker", "Kubernetes", "Terraform", "ArgoCD", "Prometheus"],
    title: { bn: "Linux, Docker, Kubernetes ও DevOps/SRE", en: "Linux, Cloud, Kubernetes & SRE" },
    shortTitle: "DevOps & K8s",
    tagline: {
      bn: "Linux SysAdmin, Docker, Kubernetes, Terraform IaC, GitOps ও SLO-ভিত্তিক SRE অপারেশন।",
      en: "Automate production cloud infrastructure with Linux, Docker, Kubernetes, Terraform, GitOps & SRE.",
    },
    description: {
      bn: "তোমার EBooks লাইব্রেরির `UNIX and Linux System Administration Handbook (1226p)` ও `Linux Pocket Guide` ভিত্তি করে বাস্তব প্রোডাকশন DevOps ও SRE প্ল্যাটফর্ম ইঞ্জিনিয়ারিং ট্র্যাক।",
      en: "Grounded in industry-classic Linux administration plus modern cloud-native tooling: Docker, Kubernetes, Terraform, ArgoCD GitOps, OpenTelemetry, and SLO reliability.",
    },
    outcomes: [
      { bn: "প্রোডাকশন Linux ও কন্টেইনার ফ্লিট পরিচালনা", en: "Administer production Linux & container workloads" },
      { bn: "Terraform ও GitOps দিয়ে পুনরাবৃত্তিমূলক ইনফ্রা", en: "Automate repeatable infrastructure with Terraform & GitOps" },
    ],
    prerequisites: { bn: "টার্মিনাল বেসিক সহায়ক, বাধ্যতামূলক নয়।", en: "Helpful to know CLI basics, not required." },
    modules: [
      mod("ops-m1", 1, "LINUX", { bn: "Linux ও শেল অটোমেশন", en: "Linux & Shell Automation" }, { bn: "SysAdmin ভিত্তি", en: "Systems administration core" }, [
        pl("systemd, Processes, Permissions ও SSH", "systemd, Permissions & SSH Hardening", "লিনাক্স সার্ভিস লাইফসাইকেল ও নিরাপত্তা।", "Service management and host hygiene."),
        pl("Bash স্ক্রিপ্টিং ও লগ/নেটওয়ার্ক ডিবাগিং", "Bash Scripting & Host Diagnostics", "`journalctl`, `ss`, `strace` দিয়ে ডিবাগ।", "Rapid triage on live Linux hosts."),
      ], ["ipv4-tcp-tls-handshake"], "UNIX & Linux SysAdmin Handbook (Nemeth), Linux Pocket Guide"),
      mod("ops-m2", 2, "K8S", { bn: "Docker, Kubernetes ও Terraform", en: "Docker, Kubernetes & Terraform" }, { bn: "ক্লাউড-নেটিভ অর্কেস্ট্রেশন", en: "Cloud-native orchestration" }, [
        pl("Docker Multi-Stage ও Image Hardening", "Docker Multi-Stage & Hardening", "ছোট ও নিরাপদ কন্টেইনার বিল্ড।", "Distroless builds and minimal attack surface."),
        pl("Kubernetes Core, Helm ও Ingress", "Kubernetes Core, Helm & Ingress", "রোলআউট, প্রোব ও রিসোর্স লিমিট।", "Production deployments, probes & limits."),
        pl("Terraform Modules ও Remote State", "Terraform IaC & State Locking", "মাল্টি-এনভায়রনমেন্ট ইনফ্রা অটোমেশন।", "Safe repeatable cloud provisioning."),
      ]),
    ],
    relatedProjectSlugs: ["zero-trust-reverse-proxy", "gitops-k8s-observability"],
  },
  {
    slug: "postgresql-internals-dba",
    group: "cloud-devops",
    level: "Intermediate",
    accent: "indigo",
    contentStatus: "blueprint",
    waveNumber: 2,
    nativeStack: ["PostgreSQL", "SQL", "EXPLAIN", "MVCC", "VACUUM", "Patroni", "PgBouncer"],
    title: { bn: "PostgreSQL ইন্টারনালস ও প্রোডাকশন DBA", en: "PostgreSQL Internals & DBA" },
    shortTitle: "PostgreSQL DBA",
    tagline: {
      bn: "EXPLAIN প্ল্যান, B-Tree/GIN ইনডেক্স, MVCC, Autovacuum, WAL, PITR ও Patroni HA।",
      en: "Operate multi-terabyte Postgres with EXPLAIN tuning, MVCC/VACUUM, WAL PITR & Patroni failover.",
    },
    description: {
      bn: "আধুনিক ব্যাকএন্ডের সবচেয়ে জনপ্রিয় ডেটাবেস PostgreSQL-কে পেজ লেভেল থেকে Patroni হাই-অ্যাভেইলেবিলিটি ক্লাস্টার ও শার্টিং পর্যন্ত গভীরভাবে শেখার পূর্ণাঙ্গ ট্র্যাক।",
      en: "Deep-dive into PostgreSQL operations and internals: slotted pages, GIN/GiST/BRIN indexing, Autovacuum bloat control, connection pooling, PITR, and zero-downtime DDL.",
    },
    outcomes: [
      { bn: "EXPLAIN (ANALYZE, BUFFERS) দেখে স্লো কোয়েরি টিউন", en: "Read EXPLAIN plans and optimize heavy SQL" },
      { bn: "VACUUM, WAL, PITR ও Patroni HA পরিচালনা", en: "Manage VACUUM, WAL replication & HA failover" },
    ],
    prerequisites: { bn: "বেসিক SQL SELECT/JOIN।", en: "Basic SQL SELECT/JOIN knowledge." },
    modules: [
      mod("pg-m1", 1, "TUNING", { bn: "ইনডেক্স ও কোয়েরি অপ্টিমাইজার", en: "Indexes & Query Planner" }, { bn: "পারফরম্যান্স টিউনিং", en: "Performance diagnostics" }, [
        pl("GIN, GiST, BRIN ও Partial/Covering ইনডেক্স", "GIN, GiST, BRIN & Covering Indexes", "সঠিক ওয়ার্কলোডে সঠিক ইনডেক্স বাছাই।", "Picking optimal index structures."),
        pl("EXPLAIN (ANALYZE, BUFFERS) গভীর পাঠ", "Mastering EXPLAIN BUFFERS", "Seq Scan বনাম Index Scan ও মেমোরি হিট।", "Spotting spills, bloat & bad estimates."),
      ], ["db-slotted-pages-btree-splits", "efcore-sql-query-tuning"]),
      mod("pg-m2", 2, "OPS", { bn: "VACUUM, PITR ও HA ফেইলওভার", en: "VACUUM, PITR & HA Failover" }, { bn: "প্রোডাকশন রিলায়েবিলিটি", en: "Production resilience" }, [
        pl("Autovacuum, Bloat ও XID Wraparound", "Autovacuum & Wraparound Defense", "প্রোডাকশন Postgres ডাউনটাইম প্রতিরোধ।", "Preventing catastrophic wraparound freezes."),
        pl("PgBouncer, Patroni HA ও Zero-Downtime DDL", "PgBouncer, Patroni & Safe DDL", "লক-ফ্রি মাইগ্রেশন ও কানেকশন পুলিং।", "Lock-safe migrations & high availability."),
      ], ["ddia-transactions-mvcc-isolation", "db-wal-recovery-aries-compaction"]),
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
];
