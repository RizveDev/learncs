import type { RoleItem } from "@/types/content";
import { buildLadderLevel, lessonRef, planned, projectRef } from "./ladderMeta";

export const ENGINEERING_ROLES: RoleItem[] = [
  {
    slug: "frontend",
    title: { bn: "ফ্রন্টএন্ড ডেভেলপার", en: "Frontend Developer" },
    shortTitle: { bn: "ফ্রন্টএন্ড", en: "Frontend" },
    status: "live",
    category: "Software Engineering",
    icon: "Monitor",
    accent: "cyan",
    nativeStack: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "Playwright"],
    roadmapRef: "https://roadmap.sh/frontend",
    deepContentStatus: "blueprint",
    waveNumber: 1,
    tagline: {
      bn: "আধুনিক ওয়েব UI, অ্যাক্সেসিবিলিটি, পারফরম্যান্স ও প্রোডাকশন React/Next.js অ্যাপ্লিকেশন তৈরি করা।",
      en: "Build fast, accessible, responsive web interfaces and production React/Next.js applications.",
    },
    whatTopLevelDoes: {
      bn: "একজন **টপ-লেভেল Frontend / Principal UI ইঞ্জিনিয়ার** শুধু সুন্দর বাটন বানান না — তিনি ব্রাউজার রেন্ডারিং পাইপলাইন, Core Web Vitals, স্টেট মেশিন, ডিজাইন সিস্টেম আর্কিটেকচার, অ্যাক্সেসিবিলিটি (WCAG AAA), বান্ডেল স্প্লিটিং ও XSS-প্রতিরোধী নিরাপদ UI ডিজাইন করেন।",
      en: "A **Principal Frontend Engineer** goes far beyond styling screens — they architect browser rendering performance, Core Web Vitals, design systems, accessibility (WCAG), state machines, build pipelines, and client-side security across dozens of product teams.",
    },
    levels: [
      buildLadderLevel("zero", { bn: "ইন্টারনেট, HTML5 সিমান্টিক ট্যাগ, CSS লেআউট ও প্রথম ওয়েবপেজ।", en: "How the web works, semantic HTML5, CSS layout fundamentals & first webpage." }, [
        planned("ইন্টারনেট, HTTP, ব্রাউজার ও DNS কীভাবে কাজ করে", "How the Internet, HTTP, Browsers & DNS Work"),
        planned("সিমান্টিক HTML5, ফর্মস ও অ্যাক্সেসিবিলিটি বেসিক (ARIA)", "Semantic HTML5, Forms & Accessibility Basics (ARIA)"),
        planned("মডার্ন CSS: Flexbox, Grid, Responsive ও Custom Properties", "Modern CSS: Flexbox, Grid, Responsive & Custom Properties"),
        projectRef("accessible-portfolio-ui", "প্রজেক্ট: Accessible Responsive Portfolio UI", "Project: Accessible Responsive Portfolio UI"),
      ]),
      buildLadderLevel("junior", { bn: "JavaScript (ES2024+), DOM ম্যানিপুলেশন, Git ও প্রথম React অ্যাপ।", en: "Modern JavaScript, DOM APIs, Git workflows & building your first React app." }, [
        planned("JavaScript কোর: Closures, Promises, Async/Await ও Event Loop", "JavaScript Core: Closures, Promises, Async/Await & Event Loop"),
        planned("DOM, Fetch API, Client Storage ও ব্রাউজার DevTools ডিবাগিং", "DOM, Fetch API, Storage & Browser DevTools Debugging"),
        planned("TypeScript ফান্ডামেন্টাল: Types, Generics ও Narrowing", "TypeScript Fundamentals: Types, Generics & Narrowing"),
        planned("React বেসিক: Components, Props, State, Hooks ও Routing", "React Basics: Components, Props, State, Hooks & Routing"),
      ]),
      buildLadderLevel("mid", { bn: "Next.js, স্টেট ম্যানেজমেন্ট, ডেটা ফেচিং, ফর্ম ও টেস্টিং।", en: "Next.js, state management, data fetching, forms & automated UI testing." }, [
        planned("Next.js App Router: RSC, SSR, SSG ও ক্যাশিং স্ট্র্যাটেজি", "Next.js App Router: RSC, SSR, SSG & Caching"),
        planned("Server State (TanStack Query), Forms ও Validation (Zod)", "Server State (TanStack Query), Forms & Zod Validation"),
        lessonRef("web-api-security-owasp", "ওয়েব সিকিউরিটি: XSS, CSRF ও CSP হেডার", "Web Security: XSS, CSRF & CSP Headers", "recommended"),
        projectRef("realtime-kanban-nextjs", "প্রজেক্ট: Real-Time Kanban Board (Next.js + TS)", "Project: Real-Time Kanban Board (Next.js + TS)"),
      ]),
      buildLadderLevel("senior", { bn: "পারফরম্যান্স টিউনিং, E2E টেস্টিং, ডিজাইন সিস্টেম ও অবজারভেবিলিটি।", en: "Performance tuning, E2E testing, design systems & RUM observability." }, [
        planned("Core Web Vitals (LCP/INP/CLS), Hydration ও Bundle Optimization", "Core Web Vitals (LCP/INP/CLS), Hydration & Bundle Tuning"),
        planned("Accessibility Deep Dive, Keyboard Navigation ও RTL/i18n", "Deep Accessibility, Keyboard UX & i18n/RTL"),
        planned("Unit, Integration ও Playwright E2E টেস্টিং স্ট্র্যাটেজি", "Vitest, Testing Library & Playwright E2E Strategy"),
        lessonRef("locks-deadlock-event-loop", "ব্রাউজার ইভেন্ট লুপ ও মেইন-থ্রেড কনকারেন্সি", "Browser Event Loop & Main-Thread Scheduling", "recommended"),
      ]),
      buildLadderLevel("staff", { bn: "মাল্টি-টিম ডিজাইন সিস্টেম, মাইক্রো-ফ্রন্টএন্ড ও বিল্ড টুলিং আর্কিটেকচার।", en: "Multi-team design systems, micro-frontends & build platform architecture." }, [
        planned("টোকেন-ভিত্তিক ডিজাইন সিস্টেম, ভার্সনিং ও গভর্ন্যান্স", "Token-Based Design Systems, Versioning & Governance"),
        planned("Micro-Frontends, Monorepos (Turborepo) ও CI পারফরম্যান্স বাজেট", "Micro-Frontends, Monorepos & CI Perf Budgets"),
        projectRef("design-system-monorepo", "প্রজেক্ট: Production Design System Monorepo", "Project: Production Design System Monorepo"),
      ]),
      buildLadderLevel("principal", { bn: "কোম্পানি-ওয়াইড UI প্ল্যাটফর্ম, রেন্ডারিং স্ট্র্যাটেজি ও এজ আর্কিটেকচার।", en: "Company-wide UI platform, rendering architecture & edge delivery." }, [
        lessonRef("sysdesign-scale-zero-to-millions", "CDN, Edge Caching ও মিলিয়ন-ইউজার ওয়েব স্কেল", "CDN, Edge Caching & Million-User Web Scale", "recommended"),
        planned("WebAssembly, Web Workers ও হাই-ফ্রিকোয়েন্সি Canvas/WebGL UI", "WebAssembly, Web Workers & High-FPS UI Engines"),
        planned("ফ্রন্টএন্ড ADR/RFC ও প্ল্যাটফর্ম মাইগ্রেশন স্ট্র্যাটেজি", "Frontend RFC/ADRs & Zero-Downtime Migrations"),
      ]),
      buildLadderLevel("distinguished", { bn: "ফ্রেমওয়ার্ক ইন্টারনালস, কম্পাইলার, ওয়েব স্ট্যান্ডার্ড ও ইন্ডাস্ট্রি স্পেক।", en: "Framework internals, UI compilers, web standards & industry specs." }, [
        planned("Virtual DOM, Signals, Fine-Grained Reactivity ও UI কম্পাইলার", "Virtual DOM, Signals, Reactivity & UI Compilers"),
        planned("W3C/TC39 স্ট্যান্ডার্ড প্রপোজাল ও ওপেন-সোর্স প্ল্যাটফর্ম লিডারশিপ", "W3C/TC39 Proposals & Open-Source Ecosystem Leadership"),
      ]),
    ],
  },
  {
    slug: "backend",
    title: { bn: "ব্যাকএন্ড ডেভেলপার (Polyglot)", en: "Backend Developer" },
    shortTitle: { bn: "ব্যাকএন্ড", en: "Backend" },
    status: "live",
    category: "Software Engineering",
    icon: "Server",
    accent: "emerald",
    nativeStack: ["Python", "Go", "Java", "Node.js", "PostgreSQL", "Redis", "Docker"],
    roadmapRef: "https://roadmap.sh/backend",
    deepContentStatus: "live",
    waveNumber: 1,
    tagline: {
      bn: "ল্যাঙ্গুয়েজ-নিরপেক্ষ API ডিজাইন, ডেটাবেস, ক্যাশিং, মেসেজ কিউ ও স্কেলেবল সার্ভার আর্কিটেকচার।",
      en: "Master language-agnostic API design, relational/NoSQL databases, caching, queues, and scalable backend services.",
    },
    whatTopLevelDoes: {
      bn: "একজন **টপ-লেভেল Backend ইঞ্জিনিয়ার** শুধু একটি ফ্রেমওয়ার্ক জানেন না — তিনি প্রোটোকল, ডেটাবেস স্টোরেজ ইন্টারনালস, ডিস্ট্রিবিউটেড কনসিসটেন্সি, রেট লিমিটিং, আইডেম্পোটেন্সি, কনকারেন্সি এবং অবজারভেবিলিটি দিয়ে হাই-থ্রুপুট সিস্টেম ডিজাইন করেন।",
      en: "A **Principal Backend Engineer** transcends any single framework — mastering protocols, database storage engines, distributed consistency, idempotency, rate limiting, observability, and cost-efficient scaling.",
    },
    levels: [
      buildLadderLevel("zero", { bn: "ইন্টারনেট, HTTP, Git, লিনাক্স টার্মিনাল ও প্রোগ্রামিং লজিক।", en: "Internet, HTTP, Git, Linux CLI & core programming logic." }, [
        planned("একটি ব্যাকএন্ড ভাষা বাছাই: Python, Go, Node.js বা Java", "Pick a Native Backend Language: Python, Go, Node.js or Java"),
        lessonRef("bytes-and-addresses", "বাইট, এনকোডিং ও মেমোরি বেসিক", "Bytes, Encoding & Memory Basics"),
        lessonRef("problem-solving-big-o", "অ্যালগরিদম ও Big-O কমপ্লেক্সিটি", "Algorithms & Big-O Complexity"),
        projectRef("cli-task-tracker-api", "প্রজেক্ট: CLI Task Tracker & JSON Store", "Project: CLI Task Tracker & JSON Store"),
      ]),
      buildLadderLevel("junior", { bn: "REST API, CRUD, অথেনটিকেশন ও রিলেশনাল ডেটাবেস (SQL)।", en: "REST APIs, CRUD, authentication & relational SQL databases." }, [
        lessonRef("backend-rest-grpc-graphql", "REST (RFC 9457), gRPC ও GraphQL (Trusted Docs)", "REST (RFC 9457), gRPC & GraphQL (Trusted Docs)"),
        lessonRef("backend-oauth2-oidc-jwt-sessions", "OAuth 2.1, OIDC, BFF, DPoP ও হার্ডেনড JWT", "OAuth 2.1, OIDC, BFF, DPoP & Hardened JWT"),
        lessonRef("ipv4-tcp-tls-handshake", "TCP/IP, DNS ও TLS 1.3 হ্যান্ডশেক", "TCP/IP, DNS & TLS 1.3 Handshake"),
      ]),
      buildLadderLevel("mid", { bn: "ক্যাশিং, মেসেজ কিউ, ইনডেক্স টিউনিং, অবজারভেবিলিটি ও Docker।", en: "Caching, queues, SQL indexing, observability & Docker." }, [
        lessonRef("backend-redis-caching-stampede", "Redis Caching, Stampede/XFetch ও Redis 8.6/8.12", "Redis Caching, Stampede/XFetch & Redis 8.6/8.12"),
        lessonRef("backend-opentelemetry-structured-logs", "OpenTelemetry (Profiles/Baggage) ও Structured Logs", "OpenTelemetry (Profiles/Baggage) & Structured Logs"),
        lessonRef("ddia-data-models-encoding-evolution", "ডেটা মডেল ও স্কিমা ইভোলিউশন (DDIA)", "Data Models & Schema Evolution (DDIA)"),
        lessonRef("efcore-sql-query-tuning", "SQL কোয়েরি টিউনিং, ইনডেক্স ও N+1 নির্মূল", "SQL Query Tuning, Indexing & Killing N+1"),
        lessonRef("web-api-security-owasp", "OWASP API Top 10 ও ইনপুট ভ্যালিডেশন", "OWASP API Top 10 & Security Hardening"),
        projectRef("gateway-rate-limiter", "প্রজেক্ট: Token-Bucket API Rate Limiter", "Project: Token-Bucket API Rate Limiter"),
      ]),
      buildLadderLevel("senior", { bn: "স্টোরেজ ইঞ্জিন, ট্রানজেকশন, কনকারেন্সি ও রেজিলিয়েন্স।", en: "Storage engines, MVCC transactions, concurrency & resilience." }, [
        lessonRef("btree-vs-lsm-wal", "B-Tree বনাম LSM-Tree ও WAL", "B-Tree vs LSM-Tree & WAL"),
        lessonRef("ddia-transactions-mvcc-isolation", "ট্রানজেকশন, MVCC ও Isolation Levels", "Transactions, MVCC & Isolation Levels"),
        lessonRef("threads-and-race-conditions", "কনকারেন্সি, থ্রেড ও রেস কন্ডিশন", "Concurrency, Threads & Race Conditions"),
        projectRef("distributed-job-queue", "প্রজেক্ট: Distributed Job Queue & Worker System", "Project: Distributed Job Queue & Worker System"),
      ]),
      buildLadderLevel("staff", { bn: "মাল্টি-সার্ভিস আর্কিটেকচার, শার্টিং, স্ট্রিমিং ও SLO।", en: "Multi-service design, sharding, streaming & SLO governance." }, [
        lessonRef("ddia-replication-partitioning-sharding", "রেপ্লিকেশন, পার্টিশনিং ও শার্টিং", "Replication, Partitioning & Sharding"),
        lessonRef("ddia-batch-stream-processing", "ব্যাচ ও স্ট্রিম প্রসেসিং (Kafka/CDC)", "Batch & Stream Processing (Kafka/CDC)"),
        lessonRef("consistent-hashing-ring", "কনসিস্টেন্ট হ্যাশিং রিং", "Consistent Hashing Ring"),
      ]),
      buildLadderLevel("principal", { bn: "ডিস্ট্রিবিউটেড কনসেনসাস, ফল্ট টলারেন্স ও হাইপার-স্কেল।", en: "Distributed consensus, fault isolation & hyper-scale platforms." }, [
        lessonRef("ddia-distributed-faults-clocks", "ডিস্ট্রিবিউটেড ফল্ট, ক্লক ও লিনিয়ারেবিলিটি", "Distributed Faults, Clocks & Linearizability"),
        lessonRef("ddia-consistency-consensus-raft", "কনসেনসাস ও Raft অ্যালগরিদম", "Consensus & Raft Algorithm"),
        projectRef("raft-consensus-kv", "প্রজেক্ট: Mini Raft Consensus KV Store", "Project: Mini Raft Consensus KV Store"),
      ]),
      buildLadderLevel("distinguished", { bn: "নতুন ডেটাবেস/প্রোটোকল ডিজাইন ও ইন্ডাস্ট্রি RFC।", en: "Storage/protocol invention, formal verification & industry RFCs." }, [
        planned("Formal Methods (TLA+) ও ডিস্ট্রিবিউটেড সিস্টেম প্রুফ", "Formal Methods (TLA+) & Distributed Correctness Proofs"),
        planned("গ্লোবাল মাল্টি-রিজিয়ন প্ল্যাটফর্ম স্ট্যান্ডার্ড ও ওপেন-সোর্স RFC", "Global Multi-Region Standards & Open-Source RFCs"),
      ]),
    ],
  },
  {
    slug: "android",
    title: { bn: "অ্যান্ড্রয়েড ডেভেলপার", en: "Android Developer" },
    shortTitle: { bn: "Android", en: "Android" },
    status: "live",
    category: "Software Engineering",
    icon: "Smartphone",
    accent: "emerald",
    nativeStack: ["Kotlin", "Jetpack Compose", "Coroutines", "Room", "Hilt", "Gradle"],
    roadmapRef: "https://roadmap.sh/android",
    deepContentStatus: "blueprint",
    waveNumber: 4,
    tagline: {
      bn: "Kotlin, Jetpack Compose, অফলাইন-ফার্স্ট আর্কিটেকচার ও Google Play স্কেলের অ্যান্ড্রয়েড অ্যাপ।",
      en: "Build modern native Android apps with Kotlin, Jetpack Compose, Coroutines, and offline-first architecture.",
    },
    whatTopLevelDoes: {
      bn: "একজন **Principal Android Engineer** মেমোরি লিক, 120Hz ফ্রেম ড্রপ, ব্যাটারি ড্রেইন, মাল্টি-মডিউল Gradle বিল্ড টাইম এবং কোটি কোটি ডিভাইসের অফলাইন সিঙ্ক আর্কিটেকচার নিয়ন্ত্রণ করেন।",
      en: "A **Principal Android Engineer** masters ART memory/GC, 120fps Compose rendering, offline-first sync, multi-module Gradle build systems, app security, and Play Store release engineering at massive scale.",
    },
    levels: [
      buildLadderLevel("zero", { bn: "Kotlin ফান্ডামেন্টাল, Android Studio ও প্রথম UI স্ক্রিন।", en: "Kotlin basics, Android Studio setup & your first screen." }, [
        planned("Kotlin কোর: Null Safety, Data Classes, Sealed Classes ও Lambdas", "Kotlin Core: Null Safety, Data/Sealed Classes & Lambdas"),
        planned("Android অ্যাপ কম্পোনেন্ট ও Activity/Lifecycle মডেল", "Android Components & Lifecycle Fundamentals"),
      ]),
      buildLadderLevel("junior", { bn: "Jetpack Compose, নেভিগেশন, REST API ও লোকাল স্টোরেজ।", en: "Jetpack Compose, Navigation, networking & Room DB." }, [
        planned("Jetpack Compose: State, Effects, Lists ও Material 3", "Jetpack Compose: State, Effects, LazyLists & Material 3"),
        planned("Retrofit/Ktor নেটওয়ার্কিং ও Room অফলাইন ডেটাবেস", "Retrofit/Ktor Networking & Room Local Persistence"),
        projectRef("android-offline-notes", "প্রজেক্ট: Offline-First Android Notes App", "Project: Offline-First Android Notes App"),
      ]),
      buildLadderLevel("mid", { bn: "Coroutines, Flow, MVVM/MVI, Hilt DI ও টেস্টিং।", en: "Coroutines, Flow, MVVM/MVI, Hilt DI & testing." }, [
        planned("Kotlin Coroutines, Structured Concurrency ও StateFlow", "Kotlin Coroutines, Structured Concurrency & StateFlow"),
        planned("Hilt Dependency Injection ও Unit/UI Testing", "Hilt DI, MockK & Compose UI Testing"),
      ]),
      buildLadderLevel("senior", { bn: "মাল্টি-মডিউল আর্কিটেকচার, WorkManager, পারফরম্যান্স ও সিকিউরিটি।", en: "Multi-module architecture, WorkManager, perf & mobile security." }, [
        planned("Baseline Profiles, LeakCanary ও Compose Recomposition টিউনিং", "Baseline Profiles, LeakCanary & Recomposition Tuning"),
        planned("Certificate Pinning, Keystore ও Play Integrity সিকিউরিটি", "Certificate Pinning, Keystore & Play Integrity"),
      ]),
      buildLadderLevel("staff", { bn: "বিল্ড ইনফ্রা, Kotlin Multiplatform (KMP) ও রিলিজ ট্রেন।", en: "Build platforms, Kotlin Multiplatform (KMP) & release trains." }, [
        planned("Convention Plugins, Gradle Build Cache ও KMP শেয়ার্ড লজিক", "Gradle Convention Plugins, Build Cache & KMP"),
        planned("ফিচার ফ্ল্যাগ, ক্র্যাশ অ্যানালিটিক্স ও স্টেজড রোলআউট", "Feature Flags, ANR Budgets & Staged Rollouts"),
      ]),
      buildLadderLevel("principal", { bn: "মোবাইল প্ল্যাটফর্ম আর্কিটেকচার, রিয়েল-টাইম সিঙ্ক ও SDK ডিজাইন।", en: "Mobile platform architecture, sync engines & public SDKs." }, [
        planned("CRDT/Conflict-Resolution অফলাইন সিঙ্ক ইঞ্জিন ডিজাইন", "Offline Sync Engines & Conflict Resolution"),
        planned("কোটি ডিভাইসের SDK বাইনারি সাইজ ও API কম্প্যাটিবিলিটি", "SDK Binary Size, ABI Stability & Backward Compatibility"),
      ]),
      buildLadderLevel("distinguished", { bn: "AOSP/ART রানটাইম, কম্পাইলার প্লাগইন ও মোবাইল স্ট্যান্ডার্ড।", en: "AOSP/ART internals, compiler plugins & ecosystem innovation." }, [
        planned("ART/GC টিউনিং, Compose Compiler Plugin ও ওপেন-সোর্স কন্ট্রিবিউশন", "ART Internals, Compiler Plugins & Ecosystem Specs"),
      ]),
    ],
  },
  {
    slug: "ios",
    title: { bn: "iOS ডেভেলপার", en: "iOS Developer" },
    shortTitle: { bn: "iOS", en: "iOS" },
    status: "live",
    category: "Software Engineering",
    icon: "Smartphone",
    accent: "blue",
    nativeStack: ["Swift", "SwiftUI", "UIKit", "Swift Concurrency", "CoreData/SwiftData", "XCTest"],
    roadmapRef: "https://roadmap.sh/ios",
    deepContentStatus: "blueprint",
    waveNumber: 4,
    tagline: {
      bn: "Swift, SwiftUI, ARC মেমোরি ও Apple ইকোসিস্টেমের প্রোডাকশন iOS অ্যাপ তৈরি করা।",
      en: "Build smooth, secure native iOS applications using Swift, SwiftUI, UIKit, and Swift Concurrency.",
    },
    whatTopLevelDoes: {
      bn: "একজন **Principal iOS Engineer** ARC মেমোরি গ্রাফ, Swift Actor কনকারেন্সি, Instruments প্রোফাইলিং, Keychain/Secure Enclave এবং App Store স্কেলের মডুলার আর্কিটেকচার নেতৃত্ব দেন।",
      en: "A **Principal iOS Engineer** commands ARC & value semantics, Swift Actors, Instruments profiling, Secure Enclave cryptography, and modular SPM architectures shipped to millions of iPhones.",
    },
    levels: [
      buildLadderLevel("zero", { bn: "Swift সিনট্যাক্স, Xcode ও প্রথম SwiftUI ভিউ।", en: "Swift syntax, Xcode basics & your first SwiftUI view." }, [
        planned("Swift কোর: Optionals, Struct vs Class, Protocols ও Generics", "Swift Core: Optionals, Value Types, Protocols & Generics"),
        planned("Xcode, Simulator ও SwiftUI Layout প্রিভিউ", "Xcode, Simulator & SwiftUI Layout Basics"),
      ]),
      buildLadderLevel("junior", { bn: "SwiftUI স্টেট, নেভিগেশন, URLSession ও SwiftData।", en: "SwiftUI state, navigation, URLSession & persistence." }, [
        planned("State, Binding, Observable ও NavigationStack", "State, Binding, @Observable & NavigationStack"),
        planned("URLSession, Codable REST API ও SwiftData/CoreData", "URLSession, Codable APIs & SwiftData Persistence"),
        projectRef("ios-habit-sync-app", "প্রজেক্ট: SwiftUI Habit Tracker & Local Sync", "Project: SwiftUI Habit Tracker & Local Sync"),
      ]),
      buildLadderLevel("mid", { bn: "Swift Concurrency (async/await, Actors), MVVM ও UIKit ব্রিজ।", en: "Swift Concurrency, Actors, MVVM & UIKit interoperability." }, [
        planned("async/await, Tasks, Actors ও Data-Race Safety", "async/await, Task Groups, Actors & Sendable"),
        planned("UIKit ইন্টারঅপারেবিলিটি ও XCTest/Snapshot Testing", "UIKit Interop, XCTest & Snapshot Testing"),
      ]),
      buildLadderLevel("senior", { bn: "ARC, Instruments প্রোফাইলিং, Keychain ও অ্যাক্সেসিবিলিটি।", en: "ARC internals, Instruments profiling, security & VoiceOver." }, [
        planned("ARC, Retain Cycles, Instruments (Time/Allocations/Hitches)", "ARC, Retain Cycles & Instruments Profiling"),
        planned("Keychain, FaceID/Biometrics, Privacy Manifests ও VoiceOver", "Keychain, Biometrics, Privacy Manifests & VoiceOver"),
      ]),
      buildLadderLevel("staff", { bn: "SPM মডুলারাইজেশন, CI/CD (Xcode Cloud/Fastlane) ও SDK ডিজাইন।", en: "SPM modularization, release automation & internal SDKs." }, [
        planned("Swift Package Manager (SPM) ও Build Time Optimization", "SPM Modularization & Build Optimization"),
        planned("Fastlane/Xcode Cloud, TestFlight ও Crashlytics/MetricKit", "CI/CD, TestFlight & MetricKit Telemetry"),
      ]),
      buildLadderLevel("principal", { bn: "মাল্টি-প্ল্যাটফর্ম Apple স্ট্র্যাটেজি ও হাই-রিস্ক মাইগ্রেশন।", en: "Apple ecosystem strategy & large-scale migrations." }, [
        planned("UIKit → SwiftUI ও Objective-C → Swift শূন্য-ক্র্যাশ মাইগ্রেশন", "Incremental UIKit→SwiftUI & Obj-C→Swift Migrations"),
        planned("Core Animation/Metal পারফরম্যান্স ও App Clip/Widget আর্কিটেকচার", "Metal/Core Animation & Extensions Architecture"),
      ]),
      buildLadderLevel("distinguished", { bn: "Swift রানটাইম, LLVM ও ইন্ডাস্ট্রি মোবাইল ফ্রেমওয়ার্ক।", en: "Swift compiler/runtime, LLVM & open-source standards." }, [
        planned("Swift Evolution, ABI Stability ও কম্পাইলার কন্ট্রিবিউশন", "Swift Evolution, ABI Stability & Compiler Internals"),
      ]),
    ],
  },
  {
    slug: "game-developer",
    title: { bn: "গেম ডেভেলপার", en: "Game Developer" },
    shortTitle: { bn: "Game Dev", en: "Game Dev" },
    status: "live",
    category: "Software Engineering",
    icon: "Gamepad2",
    accent: "fuchsia",
    nativeStack: ["C++", "C#", "Unity", "Unreal Engine", "GLSL/HLSL", "Linear Algebra"],
    roadmapRef: "https://roadmap.sh/game-developer",
    deepContentStatus: "blueprint",
    waveNumber: 5,
    tagline: {
      bn: "গেম লুপ, ফিজিক্স, ৩ডি ম্যাথ, শেডার ও Unity/Unreal ইঞ্জিনে রিয়েল-টাইম গেম তৈরি।",
      en: "Build real-time interactive worlds with game loops, 3D math, physics, shaders, Unity, and Unreal Engine.",
    },
    whatTopLevelDoes: {
      bn: "একজন **Principal Game / Engine Architect** ১৬.৬ms (60fps) বা ৮.৩ms (120fps) ফ্রেম বাজেটের মধ্যে রেন্ডারিং পাইপলাইন, ডেটা-ওরিয়েন্টেড ECS, কাস্টম ফিজিক্স, GPU শেডার ও অ্যাসেট স্ট্রিমিং ডিজাইন করেন।",
      en: "A **Principal Game / Engine Architect** designs data-oriented ECS architectures, GPU rendering pipelines, custom physics, shader systems, and zero-hitch asset streaming inside strict 8–16ms frame budgets.",
    },
    levels: [
      buildLadderLevel("zero", { bn: "গেম লুপ, ২ডি ম্যাথ, স্প্রাইট ও প্রথম মিনি-গেম।", en: "Game loops, 2D vector math, sprites & your first playable game." }, [
        planned("ভেক্টর, ম্যাট্রিক্স, কোয়াটারনিয়ন ও গেম ফিজিক্স বেসিক", "Vectors, Matrices, Quaternions & Game Math Basics"),
        planned("Unity (C#) বা Godot/Unreal দিয়ে প্রথম ২ডি প্রোটোটাইপ", "First 2D Playable Prototype in Unity/Godot/Unreal"),
      ]),
      buildLadderLevel("junior", { bn: "ইনপুট, অ্যানিমেশন, UI, সাউন্ড ও স্টেট মেশিন।", en: "Input handling, animation state machines, audio & UI." }, [
        planned("গেম লুপ, Fixed Timestep, Collision ও Raycasting", "Fixed Timestep, Collisions, Triggers & Raycasting"),
        projectRef("mini-2d-ecs-engine", "প্রজেক্ট: 2D ECS Arcade Game Engine", "Project: 2D ECS Arcade Game Engine"),
      ]),
      buildLadderLevel("mid", { bn: "৩ডি রেন্ডারিং, AI প্যাথফাইন্ডিং (A*), ও অ্যাসেট ম্যানেজমেন্ট।", en: "3D scene graphs, A* pathfinding, lighting & asset loading." }, [
        lessonRef("graphs-bfs-dfs", "গ্রাফ, BFS/DFS ও A* প্যাথফাইন্ডিং", "Graphs, BFS/DFS & A* Pathfinding"),
        planned("৩ডি লাইটিং, PBR ম্যাটেরিয়াল ও AI Behavior Trees", "3D PBR Materials, Lighting & AI Behavior Trees"),
      ]),
      buildLadderLevel("senior", { bn: "শেডার (GLSL/HLSL), মেমোরি পুল, প্রোফাইলিং ও ফ্রেম বাজেট।", en: "Shaders, custom allocators, GPU profiling & frame budgets." }, [
        planned("Vertex/Fragment/Compute Shaders (GLSL/HLSL)", "Vertex, Fragment & Compute Shaders (GLSL/HLSL)"),
        lessonRef("stack-vs-heap", "জিরো-অ্যালোকেশন মেমোরি ও ক্যাশ-ফ্রেন্ডলি লেআউট", "Zero-Alloc Memory & Cache-Friendly Data Layout"),
      ]),
      buildLadderLevel("staff", { bn: "কাস্টম ইঞ্জিন সাবসিস্টেম, ECS ও মাল্টি-থ্রেডেড জব সিস্টেম।", en: "Custom engine subsystems, ECS & fiber/job systems." }, [
        planned("Data-Oriented Design (DOD), ECS ও SIMD অপ্টিমাইজেশন", "Data-Oriented Design (DOD), ECS & SIMD"),
        planned("কনসোল/মোবাইল পোর্টিং ও মেমোরি/অ্যাসেট স্ট্রিমিং", "Cross-Platform Porting & World Streaming"),
      ]),
      buildLadderLevel("principal", { bn: "রেন্ডারিং আর্কিটেকচার (Vulkan/DX12), টুলিং পাইপলাইন ও Ray Tracing।", en: "Low-level graphics APIs, ray tracing & studio pipelines." }, [
        planned("Vulkan / DirectX 12 / Metal ফ্রেম গ্রাফ ও Ray Tracing", "Vulkan / DX12 / Metal Frame Graphs & Ray Tracing"),
      ]),
      buildLadderLevel("distinguished", { bn: "ইঞ্জিন ইনভেনশন, ফিজিক্স সলভার ও ইন্ডাস্ট্রি গ্রাফিক্স পেপার।", en: "Engine architecture, SIGGRAPH-grade rendering & simulation." }, [
        planned("Global Illumination, Neural Rendering ও SIGGRAPH রিসার্চ", "Real-Time GI, Neural Rendering & SIGGRAPH Research"),
      ]),
    ],
  },
  {
    slug: "server-side-game-developer",
    title: { bn: "সার্ভার-সাইড গেম ডেভেলপার", en: "Server-Side Game Developer" },
    shortTitle: { bn: "Game Server", en: "Game Server" },
    status: "live",
    category: "Software Engineering",
    icon: "Gamepad2",
    accent: "indigo",
    nativeStack: ["C++", "Go", "Rust", "UDP/QUIC", "Redis", "Kubernetes", "Agones"],
    roadmapRef: "https://roadmap.sh/server-side-game-developer",
    deepContentStatus: "blueprint",
    waveNumber: 5,
    tagline: {
      bn: "মাল্টিপ্লেয়ার নেটকোড, UDP/QUIC টিকরেট সার্ভার, ম্যাচমেকিং, লিডারবোর্ড ও অ্যান্টি-চিট সিস্টেম।",
      en: "Engineer authoritative multiplayer servers, UDP/QUIC netcode, matchmaking, sharded worlds, and anti-cheat.",
    },
    whatTopLevelDoes: {
      bn: "একজন **Principal Multiplayer Server Engineer** ১০০ms-এর নিচে ল্যাটেন্সিতে লাখো কনকারেন্ট প্লেয়ারের জন্য স্টেট সিঙ্ক, ক্লায়েন্ট-সাইড প্রেডিকশন, ল্যাগ কম্পেনসেশন ও রিজিয়ন-ওয়াইড শার্টিং ডিজাইন করেন।",
      en: "A **Principal Game Server Engineer** architects authoritative tick loops, client prediction, lag compensation, interest management, and globally sharded game fleets sustaining millions of concurrent players.",
    },
    levels: [
      buildLadderLevel("zero", { bn: "নেটওয়ার্কিং বেসিক, TCP বনাম UDP ও ক্লায়েন্ট-সার্ভার মডেল।", en: "Networking fundamentals, TCP vs UDP & client-server loops." }, [
        lessonRef("ipv4-tcp-tls-handshake", "TCP/IP, UDP ও ল্যাটেন্সির মূলনীতি", "TCP/IP, UDP & Latency Fundamentals"),
        planned("Authoritative Server বনাম Peer-to-Peer মডেল", "Authoritative Server vs Peer-to-Peer Models"),
      ]),
      buildLadderLevel("junior", { bn: "রিয়েল-টাইম সকেট সার্ভার, সিরিয়ালাইজেশন ও চ্যাট/লবি।", en: "Socket servers, binary serialization & lobby services." }, [
        planned("Protobuf/FlatBuffers দিয়ে বাইনারি প্যাকেট ডিজাইন", "Binary Protocol Packing (Protobuf/FlatBuffers)"),
        planned("লবি, অথেনটিকেশন ও বেসিক ম্যাচমেকিং কিউ", "Lobbies, Player Auth & Basic Matchmaking"),
      ]),
      buildLadderLevel("mid", { bn: "ফিক্সড টিকরেট, স্ন্যাপশট ইন্টারপোলেশন ও লিডারবোর্ড।", en: "Fixed tickrate loops, interpolation & leaderboards." }, [
        planned("Fixed Tick Simulation (20–128Hz) ও State Delta Compression", "Fixed Tick Simulation & Delta Compression"),
        planned("Redis Sorted Sets দিয়ে গ্লোবাল লিডারবোর্ড ও সিজনাল র‍্যাংক", "Redis Leaderboards & MMR Matchmaking"),
      ]),
      buildLadderLevel("senior", { bn: "ল্যাগ কম্পেনসেশন, রিওয়াইন্ড হিট-রেজিস্ট্রেশন ও অ্যান্টি-চিট।", en: "Lag compensation, client prediction & anti-cheat." }, [
        planned("Client-Side Prediction, Reconciliation ও Server Rewind", "Client Prediction, Reconciliation & Server Rewind"),
        lessonRef("api-rate-limiter", "DDoS প্রোটেকশন, প্যাকেট রেট লিমিটিং ও অ্যান্টি-চিট", "DDoS Protection, Packet Rate Limiting & Anti-Cheat"),
      ]),
      buildLadderLevel("staff", { bn: "ডিস্ট্রিবিউটেড ওয়ার্ল্ড শার্টিং, Agones/K8s ফ্লিট অটোস্কেলিং।", en: "Sharded worlds, Agones/Kubernetes fleets & cost scaling." }, [
        lessonRef("consistent-hashing-ring", "স্প্যাশিয়াল শার্টিং ও কনসিস্টেন্ট হ্যাশিং", "Spatial Sharding & Consistent Hashing"),
        planned("Agones/Kubernetes Dedicated Game Server Fleet ম্যানেজমেন্ট", "Agones/K8s Dedicated Server Fleets"),
      ]),
      buildLadderLevel("principal", { bn: "গ্লোবাল এজ রাউটিং, গ্লোবাল ইকোনমি ট্রানজেকশন ও লাইভ-অপস।", en: "Global edge relay networks & ACID in-game economies." }, [
        lessonRef("ddia-transactions-mvcc-isolation", "ডুপ্লিকেশন-প্রুফ ইন-গেম ইকোনমি ট্রানজেকশন", "Dupe-Proof In-Game Economy Transactions"),
        projectRef("multiplayer-tick-server", "প্রজেক্ট: Authoritative UDP Tick-Rate Server", "Project: Authoritative UDP Tick-Rate Server"),
      ]),
      buildLadderLevel("distinguished", { bn: "নতুন নেটকোড প্রোটোকল, রোলব্যাক ইঞ্জিন ও সিমুলেশন স্কেল।", en: "Novel netcode protocols & massive single-shard worlds." }, [
        planned("ম্যাসিভ সিঙ্গেল-শার্ড MMO আর্কিটেকচার ও রোলব্যাক নেটকোড গবেষণা", "Single-Shard MMO Worlds & Rollback Netcode Research"),
      ]),
    ],
  },
  {
    slug: "blockchain",
    title: { bn: "ব্লকচেইন ও Web3 ডেভেলপার", en: "Blockchain Developer" },
    shortTitle: { bn: "Blockchain", en: "Blockchain" },
    status: "live",
    category: "Software Engineering",
    icon: "Blocks",
    accent: "amber",
    nativeStack: ["Solidity", "Rust", "Foundry", "TypeScript", "Ethers/Viem", "Cryptography"],
    roadmapRef: "https://roadmap.sh/blockchain",
    deepContentStatus: "blueprint",
    waveNumber: 5,
    tagline: {
      bn: "ক্রিপ্টোগ্রাফি, কনসেনসাস, স্মার্ট কন্ট্র্যাক্ট সিকিউরিটি, Layer-2 ও বিকেন্দ্রীকৃত সিস্টেম।",
      en: "Master cryptography, consensus, Solidity/Rust smart contracts, auditing, and decentralized systems.",
    },
    whatTopLevelDoes: {
      bn: "একজন **Principal Protocol / Smart Contract Engineer** অপরিবর্তনীয় (immutable) ফিন্যান্সিয়াল কোডে জিরো-বাগ গ্যারান্টি, MEV রেজিস্ট্যান্স, ক্রিপ্টোগ্রাফিক প্রুফ (ZK) ও ফরমাল ভেরিফিকেশন নিশ্চিত করেন।",
      en: "A **Principal Blockchain / Protocol Engineer** designs adversarial-safe consensus mechanisms, gas-optimal audited contracts, ZK proof systems, and Layer-2 bridges protecting billions in TVL.",
    },
    levels: [
      buildLadderLevel("zero", { bn: "হ্যাশিং, পাবলিক-কি ক্রিপ্টোগ্রাফি, Merkle Tree ও ব্লকচেইন বেসিক।", en: "Hashing, public-key crypto, Merkle trees & ledger basics." }, [
        planned("SHA-256, ECDSA/Ed25519 ডিজিটাল সিগনেচার ও Merkle Proofs", "SHA-256, ECDSA/Ed25519 Signatures & Merkle Proofs"),
        planned("ব্লক, ওয়ালেট, গ্যাস, নন্স ও ট্রানজেকশন লাইফসাইকেল", "Blocks, Wallets, Gas, Nonce & Transaction Lifecycle"),
      ]),
      buildLadderLevel("junior", { bn: "Solidity ফান্ডামেন্টাল, ERC স্ট্যান্ডার্ড ও Foundry/Hardhat।", en: "Solidity basics, ERC tokens & Foundry testing." }, [
        planned("Solidity সিনট্যাক্স, Storage Layout ও ERC-20/ERC-721", "Solidity, Storage Layout & ERC-20/721 Standards"),
        planned("Foundry দিয়ে ইউনিট/ফাজ টেস্টিং ও Viem/Ethers ফ্রন্টএন্ড", "Foundry Fuzzing & Viem/Ethers dApp Integration"),
      ]),
      buildLadderLevel("mid", { bn: "স্মার্ট কন্ট্র্যাক্ট সিকিউরিটি, অডিটিং ও ইনডেক্সিং।", en: "Contract security, common exploits & event indexing." }, [
        planned("Reentrancy, Overflow, Flash Loans ও Access Control অডিট", "Reentrancy, Flash Loans & Access Control Audits"),
        projectRef("audited-escrow-contract", "প্রজেক্ট: Fuzz-Tested On-Chain Escrow Protocol", "Project: Fuzz-Tested On-Chain Escrow Protocol"),
      ]),
      buildLadderLevel("senior", { bn: "গ্যাস অপ্টিমাইজেশন, আপগ্রেডেবিলিটি ও কনসেনসাস ইন্টারনালস।", en: "Gas tuning, proxies, DeFi math & consensus internals." }, [
        lessonRef("ddia-consistency-consensus-raft", "BFT, PoS কনসেনসাস ও লিনিয়ারেবিলিটি", "BFT, PoS Consensus & Finality"),
        planned("EVM Opcodes, Yul/Assembly ও Proxy Upgrade Patterns", "EVM Opcodes, Assembly & Proxy Patterns"),
      ]),
      buildLadderLevel("staff", { bn: "ক্রস-চেইন ব্রিজ, Layer-2 Rollups ও প্রোটোকল ইনভ্যারিয়েন্ট।", en: "Cross-chain bridges, L2 rollups & invariant verification." }, [
        planned("Optimistic ও ZK Rollups আর্কিটেকচার এবং Bridge Security", "Optimistic vs ZK Rollups & Bridge Threat Models"),
        planned("Invariant Testing, Symbolic Execution ও Bug Bounty প্রক্রিয়া", "Invariant Testing & Formal Audits"),
      ]),
      buildLadderLevel("principal", { bn: "কোর প্রোটোকল ডিজাইন (Rust/Go), MEV ও ক্রিপ্টোইকোনমিক্স।", en: "Core protocol engineering, MEV mitigation & cryptoeconomics." }, [
        planned("নোড ক্লায়েন্ট আর্কিটেকচার, P2P Gossip ও MEV প্রোটেকশন", "Node Clients, P2P Gossip & MEV Mitigation"),
      ]),
      buildLadderLevel("distinguished", { bn: "জিরো-নলেজ ক্রিপ্টোগ্রাফি (ZK-SNARK/STARK) ও নতুন কনসেনসাস।", en: "ZK cryptography research & next-gen consensus specs." }, [
        planned("ZK Circuits, Polynomial Commitments ও EIP/RFC লিডারশিপ", "ZK-SNARK/STARK Circuits & EIP/RFC Standards"),
      ]),
    ],
  },
  {
    slug: "forward-deployed-engineer",
    title: { bn: "ফরওয়ার্ড ডিপ্লয়েড ইঞ্জিনিয়ার (FDE)", en: "Forward Deployed Engineer" },
    shortTitle: { bn: "FDE", en: "FDE" },
    status: "live",
    category: "Software Engineering",
    icon: "Compass",
    accent: "teal",
    nativeStack: ["Python", "TypeScript", "SQL", "APIs", "LLMs/RAG", "Cloud/Docker"],
    roadmapRef: "https://roadmap.sh/forward-deployed-engineer",
    deepContentStatus: "blueprint",
    waveNumber: 5,
    tagline: {
      bn: "কাস্টমারের জটিল এন্টারপ্রাইজ সমস্যাকে দ্রুত প্রোডাকশন সফটওয়্যার, ইন্টিগ্রেশন ও AI সলিউশনে রূপান্তর।",
      en: "Bridge core product engineering and real enterprise customer environments to ship high-impact solutions fast.",
    },
    whatTopLevelDoes: {
      bn: "একজন **Principal Forward Deployed Engineer** সরাসরি এন্টারপ্রাইজ ক্লায়েন্টের সাথে বসে অগোছালো ডেটা, লেগাসি ERP/API ও কমপ্লায়েন্স সীমার ভেতরে কাজ করে প্রোডাক্টকে বাস্তবে চালান এবং কোর প্ল্যাটফর্মের নতুন ফিচার আবিষ্কার করেন।",
      en: "A **Principal FDE** embeds with high-value enterprise customers, untangles messy legacy data/auth/compliance constraints, ships working production systems fast, and feeds reusable primitives back into core engineering.",
    },
    levels: [
      buildLadderLevel("zero", { bn: "ফুল-স্ট্যাক বেসিক, API/JSON, SQL ও প্রবলেম ডিসকভারি।", en: "Full-stack basics, APIs, SQL & problem discovery." }, [
        planned("Python/TypeScript স্ক্রিপ্টিং, REST API ও JSON ট্রান্সফরমেশন", "Python/TS Scripting, REST APIs & Data Wrangling"),
        lessonRef("problem-solving-big-o", "সমস্যা বিশ্লেষণ ও সিস্টেম্যাটায়াইজেশন", "Structured Problem Decomposition"),
      ]),
      buildLadderLevel("junior", { bn: "কাস্টমার ইন্টিগ্রেশন, ওয়েবহুক, ETL স্ক্রিপ্ট ও ডিপ্লয়মেন্ট।", en: "Integrations, webhooks, ETL connectors & Docker deploys." }, [
        planned("OAuth/SAML SSO ইন্টিগ্রেশন, Webhooks ও Retry Logic", "SSO/OAuth Integration, Webhooks & Idempotent Retries"),
        planned("Docker Compose, এনভায়রনমেন্ট কনফিগ ও কাস্টমার ডিবাগিং", "Docker Deploys & Customer-Side Debugging"),
      ]),
      buildLadderLevel("mid", { bn: "এন্টারপ্রাইজ RAG/AI ওয়ার্কফ্লো, SQL অপ্টিমাইজেশন ও সিকিউরিটি।", en: "Enterprise AI/RAG pipelines, SQL tuning & security reviews." }, [
        lessonRef("secure-rag-defense", "নিরাপদ এন্টারপ্রাইজ RAG ও ডকুমেন্ট ACL", "Secure Enterprise RAG & Document ACLs"),
        lessonRef("web-api-security-owasp", "কাস্টমার সিকিউরিটি ও ডেটা গভর্ন্যান্স", "API Security & Data Governance"),
        projectRef("enterprise-connector-hub", "প্রজেক্ট: Enterprise Data Connector & Sync Hub", "Project: Enterprise Data Connector & Sync Hub"),
      ]),
      buildLadderLevel("senior", { bn: "প্রোডাকশন আর্কিটেকচার, VPC/On-Prem ডিপ্লয়মেন্ট ও স্টেকহোল্ডার লিডিং।", en: "VPC/air-gapped deploys, solution architecture & exec demos." }, [
        lessonRef("zero-trust-iam-firewall", "VPC, PrivateLink, Zero Trust ও On-Prem সীমাবদ্ধতা", "VPC, PrivateLink & On-Prem Deployments"),
        lessonRef("system-thinking-tradeoffs", "কাস্টমার কাস্টমাইজেশন বনাম প্রোডাক্ট স্কেল ট্রেড-অফ", "Custom Solution vs Reusable Product Trade-offs"),
      ]),
      buildLadderLevel("staff", { bn: "একাধিক অ্যাকাউন্ট থেকে রিইউজেবল প্ল্যাটফর্ম প্রিমিটিভ এক্সট্র্যাক্ট।", en: "Turning bespoke field solutions into core platform primitives." }, [
        lessonRef("ddd-strategic-bounded-contexts", "কোর প্রোডাক্ট বাউন্ডারি ও এক্সটেনশন পয়েন্ট ডিজাইন", "Extension Points & Strategic Domain Boundaries"),
      ]),
      buildLadderLevel("principal", { bn: "ক্রিটিক্যাল স্ট্র্যাটেজিক অ্যাকাউন্ট ও ফিল্ড-টু-কোর টেক স্ট্র্যাটেজি।", en: "Flagship enterprise architectures & field-to-core strategy." }, [
        planned("C-suite টেকনিক্যাল অ্যাডভাইজরি ও মাল্টি-ইয়ার ট্রান্সফরমেশন রোডম্যাপ", "Executive Technical Advisory & Field Engineering Strategy"),
      ]),
      buildLadderLevel("distinguished", { bn: "নতুন ইন্ডাস্ট্রি ভার্টিক্যাল ও প্ল্যাটফর্ম ইকোসিস্টেম আর্কিটেকচার।", en: "Defining new enterprise verticals & deployment paradigms." }, [
        planned("মিশন-ক্রিটিক্যাল এন্টারপ্রাইজ ওপেন স্পেক ও AI ডিপ্লয়মেন্ট মডেল", "Mission-Critical Industry Specs & Deployment Models"),
      ]),
    ],
  },
];
