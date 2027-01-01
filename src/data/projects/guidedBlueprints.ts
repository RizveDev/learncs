import type { BiText, PortfolioProject, ProjectLevel, ProjectMilestone, SkillTier } from "@/types/content";

function ms(
  id: string,
  order: number,
  title: BiText,
  goal: BiText,
  tasks: BiText[],
  verification: BiText,
  hint?: BiText,
  codeSkeleton?: { filename: string; lang: string; code: string },
): ProjectMilestone {
  return { id, order, title, goal, tasks, verification, hint, codeSkeleton };
}

function bp(opts: {
  slug: string;
  trackId: number;
  tier: SkillTier;
  level: ProjectLevel;
  roleSlugs: string[];
  nativeStack: string[];
  title: BiText;
  tagline: BiText;
  estimatedHours: string;
  deliverables: BiText[];
  interviewPitch: BiText;
  repoStructure?: string[];
  architectureDiagram?: string;
  milestones?: ProjectMilestone[];
  rubric?: BiText[];
}): PortfolioProject {
  const defaultMilestones: ProjectMilestone[] = [
    ms(
      "m1",
      1,
      { bn: "স্কোপ, আর্কিটেকচার ও রেপো সেটআপ", en: "Scope, Architecture & Repo Setup" },
      { bn: "পরিষ্কার ডিরেক্টরি কাঠামো, README ও মূল ট্রেড-অফ নথিভুক্ত করো।", en: "Set up clean scaffolding, README goals, and key architectural trade-offs." },
      [
        { bn: "Git রেপো, লিন্টার, ফরম্যাটার ও CI ওয়ার্কফ্লো চালু করো", en: "Initialize Git repo with linter, formatter & CI checks" },
        { bn: "আর্কিটেকচার ডায়াগ্রাম ও রিকোয়ারমেন্ট স্কোপ লিখে ফেলো", en: "Document scope, non-goals & architecture diagram" },
      ],
      { bn: "একটি কমান্ডে (`npm test` / `pytest` / `cargo test`) বেসলাইন বিল্ড পাস করে।", en: "Baseline build & test suite passes in one command." },
      { bn: "শুরুতে ওভার-ইঞ্জিনিয়ারিং না করে আগে সবচেয়ে ছোট ভার্টিক্যাল স্লাইস তৈরি করো।", en: "Ship the thinnest vertical slice before adding abstractions." },
    ),
    ms(
      "m2",
      2,
      { bn: "কোর ইমপ্লিমেন্টেশন ও এজ কেস", en: "Core Implementation & Edge Cases" },
      { bn: "মূল বিজনেস লজিক, ভ্যালিডেশন ও ফেইলিউর হ্যান্ডলিং তৈরি করো।", en: "Implement core logic with strict validation and failure handling." },
      opts.deliverables.slice(0, 2),
      { bn: "সফল ও ফেইলিউর — দুই ধরনের কেসেই অটোমেটেড টেস্ট পাস।", en: "Automated tests pass for both happy paths and failure modes." },
    ),
    ms(
      "m3",
      3,
      { bn: "হার্ডেনিং, বেঞ্চমার্ক ও প্রোডাকশন রিভিউ", en: "Hardening, Benchmarks & Defense" },
      { bn: "পারফরম্যান্স/সিকিউরিটি চেক, ডকুমেন্টেশন ও ইন্টারভিউ পিচ প্রস্তুত করো।", en: "Add metrics/security checks, polish docs, and prepare defense notes." },
      opts.deliverables.length > 2 ? opts.deliverables.slice(2) : [{ bn: "README-তে আর্কিটেকচার, রান করার ধাপ ও স্ক্রিনশট/বেঞ্চমার্ক যোগ করো", en: "Add architecture notes, reproducible run steps & metrics to README" }],
      { bn: "যেকোনো নতুন ডেভেলপার ৫ মিনিটে প্রজেক্টটি লোকালি চালাতে পারে।", en: "A fresh reviewer can clone and run everything in under 5 minutes." },
    ),
  ];

  return {
    slug: opts.slug,
    trackId: opts.trackId,
    tier: opts.tier,
    level: opts.level,
    roleSlugs: opts.roleSlugs,
    nativeStack: opts.nativeStack,
    title: opts.title,
    tagline: opts.tagline,
    skills: opts.nativeStack,
    estimatedHours: opts.estimatedHours,
    deliverables: opts.deliverables,
    interviewPitch: opts.interviewPitch,
    repoStructure: opts.repoStructure ?? ["README.md", "docs/architecture.md", "src/", "tests/", ".github/workflows/ci.yml"],
    architectureDiagram: opts.architectureDiagram,
    milestones: opts.milestones ?? defaultMilestones,
    rubric: opts.rubric ?? [
      { bn: "কেন এই টেক-স্ট্যাক/প্যাটার্ন বাছাই করলে এবং বিকল্প কী ছিল?", en: "Why this design/stack over simpler or alternative options?" },
      { bn: "ট্রাফিক বা ডেটা ১০× বাড়লে প্রথমে কোথায় বটলনেক হবে?", en: "What breaks first at 10× load or data scale?" },
      { bn: "সবচেয়ে বড় ফেইলিউর মোড কীভাবে শনাক্ত ও রিকভার করবে?", en: "How do you detect and recover from the worst failure mode?" },
    ],
  };
}

export const GUIDED_PROJECT_BLUEPRINTS: PortfolioProject[] = [
  bp({
    slug: "accessible-portfolio-ui",
    trackId: 1,
    tier: "Apprentice",
    level: "Beginner",
    roleSlugs: ["frontend", "fullstack-developer"],
    nativeStack: ["HTML5", "CSS3", "ARIA", "Responsive Grid", "Lighthouse"],
    title: { bn: "Accessible Responsive Portfolio UI", en: "Accessible Responsive Portfolio UI" },
    tagline: { bn: "WCAG AA, কিবোর্ড নেভিগেশন ও 95+ Lighthouse স্কোরসহ রেসপন্সিভ ওয়েবসাইট।", en: "Build a semantic, keyboard-first responsive portfolio scoring 95+ on Lighthouse." },
    estimatedHours: "5–8 hrs",
    deliverables: [
      { bn: "সিমান্টিক HTML5 ল্যান্ডমার্ক ও স্কিপ-টু-কনটেন্ট লিংক", en: "Semantic HTML5 landmarks, headings & skip-to-content link" },
      { bn: "CSS Grid/Flexbox ও Dark/Light টোকেন থিমিং", en: "Fluid CSS Grid/Flexbox with custom-property theming" },
      { bn: "Lighthouse Accessibility ও Performance ≥ 95 রিপোর্ট", en: "Verified Lighthouse Accessibility & Perf ≥ 95 screenshot" },
    ],
    interviewPitch: { bn: "প্রমাণ করে তুমি শুধু সুন্দর UI না, অ্যাক্সেসিবল ও দ্রুত রেন্ডার হওয়া ক্লিন ফাউন্ডেশন বানাতে পারো।", en: "Shows rock-solid web fundamentals, WCAG empathy & clean semantic architecture." },
    architectureDiagram: `flowchart LR\n  HTML["Semantic HTML5 + ARIA"] --> CSS["CSS Design Tokens + Grid"]\n  CSS --> A11y["Keyboard Focus + Contrast"]\n  A11y --> CWV["Lighthouse 95+ Audit"]`,
  }),
  bp({
    slug: "realtime-kanban-nextjs",
    trackId: 1,
    tier: "Practitioner",
    level: "Intermediate",
    roleSlugs: ["frontend", "fullstack-developer"],
    nativeStack: ["Next.js", "TypeScript", "React", "PostgreSQL", "Zod", "Playwright"],
    title: { bn: "Real-Time Kanban Board (Next.js + TS)", en: "Real-Time Kanban Board (Next.js + TS)" },
    tagline: { bn: "Optimistic UI, ড্র্যাগ-অ্যান্ড-ড্রপ, Auth ও PostgreSQL সিঙ্কসহ ফুল-স্ট্যাক টাস্ক বোর্ড।", en: "Full-stack Kanban board with optimistic updates, auth, Zod validation & Playwright tests." },
    estimatedHours: "12–16 hrs",
    deliverables: [
      { bn: "RSC + Optimistic drag/drop ও সার্ভার রিকনসিলিয়েশন", en: "RSC data loading + optimistic card moves with rollback" },
      { bn: "PostgreSQL স্কিমা, Zod ভ্যালিডেশন ও সেশন অথ", en: "Normalized SQL schema, Zod validation & secure session auth" },
      { bn: "মূল ইউজার ফ্লোর Playwright E2E টেস্ট সুইট", en: "Playwright E2E tests covering create, move & auth guards" },
    ],
    interviewPitch: { bn: "ফুল-স্ট্যাক ও ফ্রন্টএন্ড ইন্টারভিউতে অপ্টিমিস্টিক স্টেট, রোলব্যাক এবং টেস্ট কাভারেজ প্রমাণের দারুণ প্রজেক্ট।", en: "Proves full-stack ownership across optimistic UI, schema design, auth & E2E verification." },
    architectureDiagram: `flowchart LR\n  UI["Next.js RSC + Client DnD"] --> API["Server Actions + Zod"]\n  API --> DB[("PostgreSQL")]\n  API --> Test["Playwright E2E Suite"]`,
    milestones: [
      ms(
        "m1",
        1,
        { bn: "Next.js ও ডেটা মডেল সেটআপ", en: "Next.js & Database Schema" },
        { bn: "Boards, Columns ও Tasks টেবিল এবং fractional ordering ডিজাইন করো।", en: "Design Boards, Columns, and Tasks tables with safe ordering." },
        [
          { bn: "Next.js App Router + TypeScript strict mode চালু করো", en: "Initialize Next.js App Router with TypeScript strict mode" },
          { bn: "Tasks অর্ডারিংয়ের জন্য numeric rank/position ডিজাইন করো", en: "Use fractional rank/position so moves update 1 row" },
        ],
        { bn: "মাইগ্রেশন চালিয়ে সিড ডেটা রেন্ডার হয়।", en: "Migrations run cleanly and seed cards render via RSC." },
        { bn: "প্রতিবার পুরো কলাম রি-অর্ডার না করে float/lexorank ব্যবহার করো।", en: "Prefer lexicographical or fractional ranking over re-indexing all rows." },
        { filename: "src/lib/schema.ts", lang: "typescript", code: `import { z } from "zod";\n\nexport const moveCardSchema = z.object({\n  cardId: z.string().uuid(),\n  targetColumnId: z.string().uuid(),\n  newRank: z.number().finite(),\n});\n` },
      ),
      ms(
        "m2",
        2,
        { bn: "Optimistic UI ও রোলব্যাক", en: "Optimistic UI & Rollback" },
        { bn: "নেটওয়ার্ক ধীর বা ফেইল হলেও UI ঝটপট রেসপন্স ও নিরাপদ রোলব্যাক দেখাবে।", en: "Make card dragging feel instant and roll back cleanly on API failure." },
        [
          { bn: "ক্লায়েন্ট স্টেট ইনস্ট্যান্ট আপডেট করো ও এররে আগের অবস্থায় ফেরত নাও", en: "Apply optimistic update and revert state on 4xx/5xx error" },
        ],
        { bn: "DevTools-এ offline মোডে কার্ড মুভ করলে নিরাপদ এরর + রোলব্যাক হয়।", en: "Simulating offline triggers error toast & reverts card order." },
      ),
      ms(
        "m3",
        3,
        { bn: "Auth ও Playwright E2E", en: "Auth & Playwright E2E" },
        { bn: "মাল্টি-ইউজার আইসোলেশন ও অটোমেটেড টেস্ট যোগ করো।", en: "Enforce board ownership checks and verify critical flows in Playwright." },
        [
          { bn: "প্রতিটি মিউটেশনে server-side owner check যোগ করো", en: "Verify user owns board inside every mutation" },
          { bn: "Playwright টেস্ট CI-তে যুক্ত করো", en: "Add Playwright E2E test workflow in GitHub Actions" },
        ],
        { bn: "অন্য ইউজারের `cardId` দিয়ে মিউটেশন কল করলে 403/404 দেয়।", en: "Cross-tenant mutation returns 403/404 and Playwright passes green." },
      ),
    ],
  }),
  bp({
    slug: "design-system-monorepo",
    trackId: 1,
    tier: "Expert",
    level: "Staff+",
    roleSlugs: ["frontend", "product-design"],
    nativeStack: ["TypeScript", "React", "Turborepo", "Storybook", "Design Tokens", "WCAG"],
    title: { bn: "Production Design System Monorepo", en: "Production Design System Monorepo" },
    tagline: { bn: "টোকেন পাইপলাইন, ভার্সনড UI প্যাকেজ, Storybook ও অ্যাক্সেসিবিলিটি CI গেট।", en: "Token pipeline, versioned UI packages, Storybook docs & automated WCAG regression gates." },
    estimatedHours: "16–22 hrs",
    deliverables: [
      { bn: "JSON টোকেন → CSS Variables ও Theme Switching পাইপলাইন", en: "Design tokens compiled to CSS vars & multi-theme presets" },
      { bn: "কমপক্ষে ১০টি কিবোর্ড-অ্যাক্সেসিবল কম্পোনেন্ট ও Storybook", en: "10+ accessible headless primitives documented in Storybook" },
      { bn: "Changesets ভার্সনিং ও বান্ডেল-সাইজ বাজেট চেক CI", en: "Automated Changesets versioning & bundle-size CI checks" },
    ],
    interviewPitch: { bn: "Staff+ Frontend ইঞ্জিনিয়ারিংয়ের প্রমাণ: কীভাবে একাধিক টিমের UI মান ও ভেলোসিটি বাড়ানো যায়।", en: "Demonstrates Staff+ leverage: unifying multi-team UI coherence, a11y & release safety." },
  }),
  bp({
    slug: "cli-task-tracker-api",
    trackId: 2,
    tier: "Apprentice",
    level: "Beginner",
    roleSlugs: ["backend"],
    nativeStack: ["Python / Go / Node.js", "REST API", "JSON", "CLI", "Unit Tests"],
    title: { bn: "CLI Task Tracker & REST API", en: "CLI Task Tracker & REST API" },
    tagline: { bn: "নিজের পছন্দের ব্যাকএন্ড ভাষায় (Python/Go/Node) ক্র্যাশ-সেফ CLI ও REST API।", en: "Build an atomic-write CLI task store backed by a clean tested REST API." },
    estimatedHours: "5–8 hrs",
    deliverables: [
      { bn: "Atomic temp-file rename দিয়ে ক্র্যাশ-সেফ ডেটা স্টোর", en: "Atomic file persistence avoiding corrupted partial writes" },
      { bn: "Validation ও পরিষ্কার HTTP status code সহ CRUD REST API", en: "REST endpoints with strict validation & proper HTTP codes" },
      { bn: "ইউনিট ও ইন্টিগ্রেশন টেস্ট সুইট", en: "Automated unit & integration tests" },
    ],
    interviewPitch: { bn: "যেকোনো জুনিয়র ব্যাকএন্ড ইন্টারভিউতে পরিষ্কার API ডিজাইন ও ফাইল সেফটি প্রমাণের সেরা শুরু।", en: "Clean beginner backend artifact proving API contracts, persistence safety & testing." },
  }),
  bp({
    slug: "distributed-job-queue",
    trackId: 5,
    tier: "Expert",
    level: "Advanced",
    roleSlugs: ["backend", "system-architect"],
    nativeStack: ["Go / Python / Rust", "Redis", "PostgreSQL", "Retries", "Dead-Letter Queue"],
    title: { bn: "Distributed Job Queue & Worker System", en: "Distributed Job Queue & Worker System" },
    tagline: { bn: "Exponential backoff, DLQ, idempotency key ও graceful shutdown সহ ডিস্ট্রিবিউটেড কিউ।", en: "Reliable distributed task queue with retries, DLQ, leases & idempotent workers." },
    estimatedHours: "14–18 hrs",
    deliverables: [
      { bn: "Visibility timeout / lease যাতে ক্র্যাশড ওয়ার্কারের জব হারিয়ে না যায়", en: "Lease-based visibility timeout so crashed workers never lose jobs" },
      { bn: "Exponential backoff + jitter ও Dead-Letter Queue (DLQ)", en: "Exponential backoff with jitter & inspectable DLQ" },
      { bn: "Idempotency key ও লোড-টেস্ট থ্রুপুট রিপোর্ট", en: "Idempotency enforcement & throughput benchmark report" },
    ],
    interviewPitch: { bn: "সিনিয়র ব্যাকএন্ড ইন্টারভিউতে at-least-once ডেলিভারি ও ফেইলিউর রিকভারি বাস্তবে দেখাতে পারবে।", en: "Proves real distributed-systems instincts: leases, retries, DLQs & idempotency." },
  }),
  bp({
    slug: "android-offline-notes",
    trackId: 1,
    tier: "Practitioner",
    level: "Intermediate",
    roleSlugs: ["android"],
    nativeStack: ["Kotlin", "Jetpack Compose", "Coroutines", "Room", "Hilt"],
    title: { bn: "Offline-First Android Notes App", en: "Offline-First Android Notes App" },
    tagline: { bn: "Room SSOT, WorkManager ব্যাকগ্রাউন্ড সিঙ্ক ও Compose UI টেস্টিংসহ নেটিভ অ্যাপ।", en: "Native Android app using Room as SSOT, WorkManager sync & Compose tests." },
    estimatedHours: "12–16 hrs",
    deliverables: [
      { bn: "Room + Flow দিয়ে রিঅ্যাক্টিভ অফলাইন-ফার্স্ট আর্কিটেকচার", en: "Room + StateFlow single-source-of-truth architecture" },
      { bn: "WorkManager দিয়ে অফলাইন-টু-অনলাইন রিট্রাই সিঙ্ক", en: "Background sync queue via WorkManager with backoff" },
      { bn: "Hilt DI ও Compose UI টেস্ট", en: "Hilt modules & instrumented/unit Compose tests" },
    ],
    interviewPitch: { bn: "প্রোডাকশন অ্যান্ড্রয়েড অ্যাপ কীভাবে নেটওয়ার্ক ছাড়াও নির্ভরযোগ্য থাকে তার প্রমাণ।", en: "Shows true mobile engineering maturity around offline reliability & state flow." },
  }),
  bp({
    slug: "ios-habit-sync-app",
    trackId: 1,
    tier: "Practitioner",
    level: "Intermediate",
    roleSlugs: ["ios"],
    nativeStack: ["Swift", "SwiftUI", "Swift Concurrency", "SwiftData", "XCTest"],
    title: { bn: "SwiftUI Habit Tracker & Local Sync", en: "SwiftUI Habit Tracker & Local Sync" },
    tagline: { bn: "Actors, SwiftData, Widget ও VoiceOver অ্যাক্সেসিবিলিটিসহ ক্লিন iOS অ্যাপ।", en: "Native SwiftUI app with Swift Actors, SwiftData persistence, widgets & VoiceOver." },
    estimatedHours: "12–16 hrs",
    deliverables: [
      { bn: "`@Observable` ও `actor` দিয়ে ডেটা-রেস-মুক্ত স্টেট লেয়ার", en: "Race-free state & sync layer using Swift Actors" },
      { bn: "SwiftData মডেলের সাথে ইন্টারেক্টিভ Home Widget", en: "SwiftData persistence paired with interactive home widget" },
      { bn: "VoiceOver সাপোর্ট ও XCTest কাভারেজ", en: "VoiceOver labels + XCTest unit test coverage" },
    ],
    interviewPitch: { bn: "মডার্ন Swift Concurrency ও Apple ইকোসিস্টেম আর্কিটেকচারে দক্ষতা প্রমাণ করে।", en: "Highlights modern Swift Concurrency, value semantics & polished Apple HIG UX." },
  }),
  bp({
    slug: "mini-2d-ecs-engine",
    trackId: 2,
    tier: "Practitioner",
    level: "Intermediate",
    roleSlugs: ["game-developer"],
    nativeStack: ["C++ / C# / Rust", "ECS", "Fixed Timestep", "AABB Physics", "Shaders"],
    title: { bn: "2D ECS Arcade Game Engine", en: "2D ECS Arcade Game Engine" },
    tagline: { bn: "শূন্য থেকে ডেটা-ওরিয়েন্টেড ECS, fixed-timestep ফিজিক্স ও একটি সম্পূর্ণ playable গেম।", en: "Build a cache-friendly ECS runtime with fixed-timestep physics & a playable arcade game." },
    estimatedHours: "14–20 hrs",
    deliverables: [
      { bn: "Entity-Component-System স্টোরেজ ও স্পার্স সেট", en: "Sparse-set or archetype ECS storage with O(1) lookup" },
      { bn: "Fixed-timestep ফিজিক্স লুপ ও কলিশন ডিটেকশন", en: "Deterministic fixed-timestep loop & broad-phase collisions" },
      { bn: "60fps+ প্রোফাইলিং ডেটাসহ playable মিনি-গেম", en: "Playable demo showing frame-time metrics in README" },
    ],
    interviewPitch: { bn: "ক্যাশ লোকালিটি, মেমোরি লেআউট ও রিয়েল-টাইম ফ্রেম বাজেটে গভীর দক্ষতার প্রমাণ।", en: "Proves real systems & performance intuition under strict 16.6ms frame budgets." },
  }),
  bp({
    slug: "multiplayer-tick-server",
    trackId: 5,
    tier: "Expert",
    level: "Staff+",
    roleSlugs: ["server-side-game-developer"],
    nativeStack: ["Go / Rust / C++", "UDP", "Binary Packets", "Prediction", "Rewind"],
    title: { bn: "Authoritative UDP Tick-Rate Server", en: "Authoritative UDP Tick-Rate Server" },
    tagline: { bn: "60Hz ফিক্সড টিকরেট, ডেল্টা কম্প্রেশন ও ল্যাগ কম্পেনসেশনসহ মাল্টিপ্লেয়ার সার্ভার।", en: "Authoritative 60Hz UDP game server with binary delta snapshots & lag compensation." },
    estimatedHours: "16–22 hrs",
    deliverables: [
      { bn: "বাইনারি প্যাকেট এনকোডিং ও 60Hz সিমুলেশন লুপ", en: "Compact binary protocol & 60Hz authoritative tick loop" },
      { bn: "Packet loss/latency সিমুলেটরে ক্লায়েন্ট প্রেডিকশন ও রিকনসিলিয়েশন", en: "Client prediction & reconciliation under simulated jitter" },
      { bn: "রিওয়াইন্ড হিট-রেজিস্ট্রেশন ও ব্যান্ডউইথ বেঞ্চমার্ক", en: "Server-rewind hit check & bandwidth-per-player table" },
    ],
    interviewPitch: { bn: "রিয়েল-টাইম নেটওয়ার্কিং ও অ্যান্টি-চিট থিংকিংয়ে টপ ১% পোর্টফোলিও পিস।", en: "Rare standout artifact proving low-latency UDP netcode mastery." },
  }),
  bp({
    slug: "audited-escrow-contract",
    trackId: 7,
    tier: "Expert",
    level: "Advanced",
    roleSlugs: ["blockchain"],
    nativeStack: ["Solidity", "Foundry", "Fuzz Testing", "Invariants", "Security"],
    title: { bn: "Fuzz-Tested On-Chain Escrow Protocol", en: "Fuzz-Tested On-Chain Escrow Protocol" },
    tagline: { bn: "Reentrancy-সেফ Escrow কন্ট্র্যাক্ট, Foundry ইনভ্যারিয়েন্ট ফাজিং ও সিকিউরিটি অডিট নোট।", en: "Exploit-resistant Solidity escrow audited with Foundry invariant fuzzing & threat model." },
    estimatedHours: "12–16 hrs",
    deliverables: [
      { bn: "Checks-Effects-Interactions মেনে স্টেট-মেশিন Escrow কন্ট্র্যাক্ট", en: "State-machine escrow contract enforcing CEI & access control" },
      { bn: "Foundry unit + stateful invariant fuzz টেস্ট সুইট", en: "Foundry unit + stateful invariant fuzz tests" },
      { bn: "গ্যাস প্রোফাইল ও থ্রেট-মডেল অডিট রিপোর্ট", en: "Gas snapshot report & formal threat-model audit markdown" },
    ],
    interviewPitch: { bn: "Web3-তে নিরাপত্তা মানেই সব — ফাজিং ও ইনভ্যারিয়েন্ট প্রুফ সরাসরি দেখাবে।", en: "Demonstrates adversarial security engineering rather than tutorial copy-paste." },
  }),
  bp({
    slug: "enterprise-connector-hub",
    trackId: 5,
    tier: "Practitioner",
    level: "Intermediate",
    roleSlugs: ["forward-deployed-engineer"],
    nativeStack: ["Python / TypeScript", "REST/Webhooks", "OAuth", "PostgreSQL", "Docker"],
    title: { bn: "Enterprise Data Connector & Sync Hub", en: "Enterprise Data Connector & Sync Hub" },
    tagline: { bn: "আইডেম্পোটেন্ট ওয়েবহুক, OAuth রোটেশন ও রেট-লিমিটসহ মাল্টি-সিস্টেম সিঙ্ক ইঞ্জিন।", en: "Sync legacy enterprise APIs via idempotent webhooks, token refresh & retry backoff." },
    estimatedHours: "10–14 hrs",
    deliverables: [
      { bn: "প্লাগেবল কানেক্টর ইন্টারফেস (কমপক্ষে ২টি সোর্স API অ্যাডাপ্টার)", en: "Pluggable adapter interface syncing 2 mock enterprise APIs" },
      { bn: "Webhook signature verification, deduplication ও retry", en: "HMAC webhook verification, deduping & dead-letter retries" },
      { bn: "কাস্টমার-ফেসিং রানবুক ও Docker Compose ডিপ্লয়", en: "One-command Docker Compose & customer onboarding runbook" },
    ],
    interviewPitch: { bn: "FDE রোলে প্রমাণ করে তুমি অগোছালো ক্লায়েন্ট ইন্টিগ্রেশন দ্রুত প্রোডাকশনে তুলতে পারো।", en: "Shows practical FDE velocity: clean adapters, auth hygiene & customer runbooks." },
  }),
  bp({
    slug: "llm-eval-gateway",
    trackId: 8,
    tier: "Expert",
    level: "Staff+",
    roleSlugs: ["ai-engineer"],
    nativeStack: ["Python / TypeScript", "LLM Routing", "Caching", "Evals", "Tracing"],
    title: { bn: "Multi-Model AI Gateway & Eval Harness", en: "Multi-Model AI Gateway & Eval Harness" },
    tagline: { bn: "ফলব্যাক রাউটিং, কস্ট-ট্র্যাকিং, রিগ্রেশন ইভ্যাল ও ট্রেস অবজারভেবিলিটিসহ AI গেটওয়ে।", en: "Production AI gateway with fallback routing, token budgets, tracing & automated evals." },
    estimatedHours: "14–18 hrs",
    deliverables: [
      { bn: "মডেল ফলব্যাক ও প্রতি-টেন্যান্ট টোকেন বাজেট লিমিটার", en: "Provider fallback router with per-tenant cost/token budgets" },
      { bn: "Golden dataset-এর ওপর অটোমেটেড রিগ্রেশন ইভ্যাল রানার", en: "CI-ready eval harness scoring latency, cost & accuracy" },
      { bn: "OpenTelemetry ট্রেস ও কস্ট/কোয়ালিটি ড্যাশবোর্ড", en: "Structured traces comparing models on cost vs quality" },
    ],
    interviewPitch: { bn: "AI ইঞ্জিনিয়ারিংয়ের আসল পরিপক্বতা — শুধু প্রম্পট নয়, মেজারেবল ইভ্যাল ও কস্ট কন্ট্রোল।", en: "Proves Principal AI judgment: eval-driven quality, cost control & graceful fallbacks." },
  }),
  bp({
    slug: "quantized-vllm-bench",
    trackId: 8,
    tier: "Expert",
    level: "Advanced",
    roleSlugs: ["inference-engineering"],
    nativeStack: ["Python", "vLLM", "FP8/AWQ", "Benchmarking", "Profiling"],
    title: { bn: "Quantized LLM Serving Benchmark Lab", en: "Quantized LLM Serving Benchmark Lab" },
    tagline: { bn: "BF16 বনাম FP8 বনাম INT4-এর TTFT, TPOT, VRAM ও অ্যাকুরেসি তুলনামূলক বেঞ্চমার্ক।", en: "Benchmark BF16 vs FP8 vs INT4 in vLLM measuring TTFT, TPOT, VRAM & quality." },
    estimatedHours: "10–14 hrs",
    deliverables: [
      { bn: "রিপ্রোডিউসিবল লোড-জেনারেটর স্ক্রিপ্ট (কনকারেন্সি সুইপ)", en: "Reproducible concurrency-sweep load script for TTFT/TPOT" },
      { bn: "BF16 / FP8 / AWQ কোয়ান্টাইজেশন ট্রেড-অফ টেবিল", en: "Memory, throughput & eval-accuracy trade-off matrix" },
      { bn: "KV-cache বটলনেক ও কস্ট-পার-মিলিয়ন-টোকেন রিপোর্ট", en: "KV-cache sizing & $/1M tokens optimization report" },
    ],
    interviewPitch: { bn: "ইনফারেন্স ইন্টারভিউতে বাস্তব রুফলাইন ও টোকেন-ইকোনমিক্স ডেটা দিয়ে কথা বলতে পারবে।", en: "Brings hard latency, VRAM & $/token benchmarks straight to inference interviews." },
  }),
  bp({
    slug: "ml-fraud-detector",
    trackId: 8,
    tier: "Apprentice",
    level: "Beginner",
    roleSlugs: ["ml-ai-engineer"],
    nativeStack: ["Python", "Scikit-Learn", "XGBoost", "Pandas", "FastAPI"],
    title: { bn: "End-to-End Tabular Fraud Detector", en: "End-to-End Tabular Fraud Detector" },
    tagline: { bn: "ডেটা লিকেজ-মুক্ত ফিচার পাইপলাইন, থ্রেশহোল্ড টিউনিং ও FastAPI ইনফারেন্স সার্ভিস।", en: "Leak-free tabular ML pipeline with PR-AUC tuning, explainability & FastAPI serving." },
    estimatedHours: "8–12 hrs",
    deliverables: [
      { bn: "Time-aware split ও লিকেজ-মুক্ত sklearn Pipeline", en: "Time-aware validation preventing leakage & class imbalance traps" },
      { bn: "Cost-sensitive threshold টিউনিং ও SHAP এক্সপ্লেইন্যাবিলিটি", en: "Precision/recall business threshold + SHAP feature drivers" },
      { bn: "FastAPI সার্ভিং এন্ডপয়েন্ট ও ইনপুট ভ্যালিডেশন", en: "Tested FastAPI scoring endpoint in Docker" },
    ],
    interviewPitch: { bn: "দেখায় তুমি শুধু `model.fit()` জানো না — বিজনেস কস্ট ও প্রোডাকশন ভ্যালিডেশনও বোঝো।", en: "Proves rigorous ML hygiene: leakage defense, business thresholds & serving." },
  }),
  bp({
    slug: "ab-experiment-platform",
    trackId: 4,
    tier: "Practitioner",
    level: "Intermediate",
    roleSlugs: ["ai-data-scientist"],
    nativeStack: ["Python", "SciPy", "SQL", "Statistics", "Experimentation"],
    title: { bn: "Statistical A/B Test Analyzer", en: "Statistical A/B Test Analyzer" },
    tagline: { bn: "SRM চেক, পাওয়ার ক্যালকুলেশন, CUPED ও কনফিডেন্স ইন্টারভালসহ এক্সপেরিমেন্ট টুল।", en: "Automated A/B analyzer detecting SRM, computing power, CUPED uplift & decision notes." },
    estimatedHours: "8–12 hrs",
    deliverables: [
      { bn: "Sample Ratio Mismatch (SRM) স্বয়ংক্রিয় ডায়াগনস্টিক", en: "Automatic Chi-square SRM gate flagging broken randomization" },
      { bn: "Frequentist + Bootstrap + CUPED variance reduction", en: "Confidence intervals, power calculator & CUPED adjustment" },
      { bn: "সিদ্ধান্ত নেওয়ার জন্য এক-পৃষ্ঠার এক্সিকিউটিভ মেমো টেমপ্লেট", en: "Auto-generated ship/iterate/rollback executive summary" },
    ],
    interviewPitch: { bn: "ডেটা সায়েন্স ইন্টারভিউতে এক্সপেরিমেন্টাল রিগোর ও স্ট্যাটিস্টিক্যাল পিটফল জ্ঞান প্রমাণ করে।", en: "Directly demonstrates real-world experimentation rigor beyond toy p-values." },
  }),
  bp({
    slug: "lakehouse-elt-pipeline",
    trackId: 4,
    tier: "Practitioner",
    level: "Intermediate",
    roleSlugs: ["data-engineer"],
    nativeStack: ["SQL", "Python", "dbt", "DuckDB/Iceberg", "Data Quality"],
    title: { bn: "Modern ELT Lakehouse (dbt + DuckDB/Iceberg)", en: "Modern ELT Lakehouse (dbt + Iceberg)" },
    tagline: { bn: "ব্রোঞ্জ-সিলভার-গোল্ড মেডালিয়ন লেকহাউস, dbt টেস্ট ও আইডেম্পোটেন্ট ব্যাকফিল।", en: "Medallion ELT pipeline with incremental dbt models, quality gates & lineage docs." },
    estimatedHours: "12–16 hrs",
    deliverables: [
      { bn: "Parquet ব্রোঞ্জ → সিলভার (dedup/SCD2) → গোল্ড মার্ট", en: "Bronze/Silver/Gold layers with SCD Type 2 history" },
      { bn: "dbt schema/freshness টেস্ট ও আইডেম্পোটেন্ট রি-রান প্রমাণ", en: "dbt tests proving idempotent backfills with zero duplicates" },
      { bn: "ডাটা লিনিয়েজ ডায়াগ্রাম ও কোয়েরি পারফরম্যান্স নোট", en: "Lineage graph & columnar scan benchmark" },
    ],
    interviewPitch: { bn: "ডেটা ইঞ্জিনিয়ারিংয়ের মূল দক্ষতা: পরিষ্কার মডেলিং, কোয়ালিটি গেট ও ব্যাকফিল সেফটি।", en: "Shows production ELT craftsmanship with clean layers, tests & idempotency." },
  }),
  bp({
    slug: "saas-metrics-analytics-case",
    trackId: 4,
    tier: "Apprentice",
    level: "Beginner",
    roleSlugs: ["data-analyst"],
    nativeStack: ["SQL", "Python", "Pandas", "Cohorts", "Storytelling"],
    title: { bn: "SaaS Retention & Revenue Analytics Case", en: "SaaS Retention & Revenue Analytics Case" },
    tagline: { bn: "MRR, Churn, Cohort রিটেনশন ও রুট-কজ অ্যানালাইসিসসহ বাস্তব বিজনেস কেস স্টাডি।", en: "SQL + Python analytics case uncovering churn drivers, cohort curves & growth levers." },
    estimatedHours: "6–10 hrs",
    deliverables: [
      { bn: "SQL CTE ও Window Function দিয়ে কোহর্ট ও MRR ওয়াটারফল", en: "Reproducible SQL queries computing MRR, NRR & cohorts" },
      { bn: "চার্ট ও ভিজ্যুয়ালাইজেশনসহ অ্যাকশনেবল ৩টি রিকমেন্ডেশন", en: "Executive deck with 3 quantified retention recommendations" },
    ],
    interviewPitch: { bn: "হায়ারিং ম্যানেজারকে দেখায় তুমি শুধু কোয়েরি লেখো না — রেভিনিউ প্রবলেম সমাধান করো।", en: "Demonstrates business acumen linking SQL analysis directly to revenue decisions." },
  }),
  bp({
    slug: "executive-bi-star-schema",
    trackId: 4,
    tier: "Practitioner",
    level: "Intermediate",
    roleSlugs: ["bi-analyst"],
    nativeStack: ["SQL", "Power BI", "DAX", "Star Schema", "RLS"],
    title: { bn: "Executive BI Star Schema & RLS Suite", en: "Executive BI Star Schema & RLS Suite" },
    tagline: { bn: "দ্রুতগতির স্টার-স্কিমা মডেল, DAX মেজার্স ও রোল-বেজড রো-লেভেল সিকিউরিটি।", en: "Governed executive BI model with star schema, documented DAX KPIs & RLS roles." },
    estimatedHours: "8–12 hrs",
    deliverables: [
      { bn: "Fact/Dimension ERD ও KPI ডিকশনারি ডকুমেন্ট", en: "Star-schema ERD + single-source-of-truth KPI dictionary" },
      { bn: "ডাইনামিক RLS টেস্টিং ও ড্যাশবোর্ড লেআউট গাইড", en: "Tested RLS security roles & clean executive dashboard" },
    ],
    interviewPitch: { bn: "দেখায় তুমি এন্টারপ্রাইজ-গ্রেড রিপোর্টিং ও ডেটা গভর্ন্যান্স ডিজাইন করতে জানো।", en: "Proves enterprise semantic-layer discipline, speed & role-level security." },
  }),
  bp({
    slug: "mlops-drift-pipeline",
    trackId: 8,
    tier: "Expert",
    level: "Advanced",
    roleSlugs: ["mlops"],
    nativeStack: ["Python", "Docker", "MLflow", "Prometheus", "CI/CT/CD"],
    title: { bn: "Reproducible MLOps & Drift Pipeline", en: "Reproducible MLOps & Drift Pipeline" },
    tagline: { bn: "অটোমেটেড ট্রেনিং, MLflow রেজিস্ট্রি, ক্যানারি ডিপ্লয় ও ড্রিফট অ্যালার্টিং পাইপলাইন।", en: "Automated training, MLflow registry, canary rollout & drift monitoring stack." },
    estimatedHours: "14–18 hrs",
    deliverables: [
      { bn: "ডেটা ও মডেল ভার্সনিংসহ ওয়ান-কমান্ড রিপ্রোডিউসিবল ট্রেনিং", en: "Versioned training run logged end-to-end in MLflow" },
      { bn: "ড্রিফট সিমুলেশন যা Prometheus/Grafana-তে অ্যালার্ট ট্রিগার করে", en: "Simulated drift event firing monitored alerts" },
      { bn: "অটোমেটেড রোলব্যাক CI ওয়ার্কফ্লো", en: "Quality-gated promotion & rollback CI pipeline" },
    ],
    interviewPitch: { bn: "ML মডেল প্রোডাকশনে নেওয়া ও নীরব ডিগ্রেডেশন ধরার পূর্ণ প্রমাণ।", en: "Shows complete production ML lifecycle ownership from retrain to rollback." },
  }),
  bp({
    slug: "gitops-k8s-observability",
    trackId: 5,
    tier: "Expert",
    level: "Advanced",
    roleSlugs: ["devops"],
    nativeStack: ["Kubernetes", "Helm", "ArgoCD", "Terraform", "OpenTelemetry", "Grafana"],
    title: { bn: "GitOps Kubernetes & OpenTelemetry Stack", en: "GitOps Kubernetes & OpenTelemetry Stack" },
    tagline: { bn: "Terraform + ArgoCD GitOps, SLO অ্যালার্ট ও ফুল OTel ট্রেস/মেট্রিক/লগ স্ট্যাক।", en: "Complete local/cloud K8s platform with Terraform, ArgoCD GitOps & OTel SLO alerts." },
    estimatedHours: "14–18 hrs",
    deliverables: [
      { bn: "Terraform ও Helm দিয়ে রিপ্রোডিউসিবল ক্লাস্টার কনফিগ", en: "Modular Terraform + Helm charts defining apps declaratively" },
      { bn: "ArgoCD সিঙ্ক, ক্যানারি প্রোব ও রোলব্যাক ডেমো", en: "GitOps sync loop + automated health rollback demo" },
      { bn: "OpenTelemetry + Prometheus/Grafana SLO ড্যাশবোর্ড", en: "Full trace/metric dashboard tracking SLO error budgets" },
    ],
    interviewPitch: { bn: "যেকোনো DevOps/SRE ইন্টারভিউতে মডার্ন প্ল্যাটফর্ম ইঞ্জিনিয়ারিংয়ের প্রমাণ।", en: "Flagship DevOps/SRE artifact proving IaC, GitOps & SLO-driven observability." },
  }),
  bp({
    slug: "vpc-bgp-lab",
    trackId: 7,
    tier: "Practitioner",
    level: "Intermediate",
    roleSlugs: ["network-engineer"],
    nativeStack: ["Containerlab/Docker", "BGP", "OSPF", "nftables", "Wireshark"],
    title: { bn: "Containerized BGP & Firewall Routing Lab", en: "Containerized BGP & Firewall Routing Lab" },
    tagline: { bn: "মাল্টি-রাউটার BGP পেয়ারিং, লিংক ফেইলওভার ও প্যাকেট ক্যাপচার ডায়াগনস্টিক ল্যাব।", en: "Multi-router virtual lab demonstrating BGP peering, failover & nftables policy." },
    estimatedHours: "10–14 hrs",
    deliverables: [
      { bn: "৩+ ভার্চুয়াল রাউটারের মধ্যে কার্যকর BGP/OSPF টপোলজি", en: "3-AS virtual routing topology with FRR/Containerlab" },
      { bn: "ইচ্ছাকৃত লিংক ফেইল করে কনভার্জেন্স টাইম পরিমাপ", en: "Measured failover convergence + Wireshark proof" },
      { bn: "ফায়ারওয়াল সেগমেন্টেশন ও টপোলজি ডায়াগ্রাম", en: "Least-privilege firewall rules & network diagram" },
    ],
    interviewPitch: { bn: "থিওরির বদলে আসল রাউটিং টেবিল ও প্যাকেট ক্যাপচার দেখিয়ে নেটওয়ার্কিং প্রমাণ।", en: "Turns BGP/OSPF theory into concrete failover & packet-capture proof." },
  }),
  bp({
    slug: "pg-ha-tuning-lab",
    trackId: 4,
    tier: "Expert",
    level: "Advanced",
    roleSlugs: ["postgresql-dba"],
    nativeStack: ["PostgreSQL", "PgBouncer", "Patroni", "pgbench", "EXPLAIN"],
    title: { bn: "Postgres HA + PgBouncer + Load Bench", en: "Postgres HA + PgBouncer + Load Bench" },
    tagline: { bn: "প্রাইমারি-রেপ্লিকা ফেইলওভার, কানেকশন পুলিং ও `pgbench` টিউনিং রিপোর্ট।", en: "HA Postgres cluster with PgBouncer, PITR drills & before/after pgbench tuning." },
    estimatedHours: "12–16 hrs",
    deliverables: [
      { bn: "Docker-এ প্রাইমারি + রেপ্লিকা + PgBouncer ও PITR ব্যাকআপ", en: "Streaming replica + PgBouncer + verified PITR restore drill" },
      { bn: "ধীর কোয়েরির Before/After `EXPLAIN (ANALYZE, BUFFERS)` প্রমাণ", en: "Before/after EXPLAIN BUFFERS showing >10× speedup" },
      { bn: "`pgbench` থ্রুপুট ও p95 ল্যাটেন্সি রিপোর্ট", en: "Documented pgbench TPS & latency under load" },
    ],
    interviewPitch: { bn: "প্রোডাকশন DBA ও ব্যাকএন্ড ইন্টারভিউতে মাপা-জোকা প্রমাণসহ উত্তর দিতে পারবে।", en: "Demonstrates real database ops mastery: failover, pooling, PITR & EXPLAIN tuning." },
  }),
  bp({
    slug: "slsa-supply-chain-ci",
    trackId: 7,
    tier: "Expert",
    level: "Advanced",
    roleSlugs: ["devsecops-engineer"],
    nativeStack: ["GitHub Actions", "Trivy", "Semgrep", "Syft SBOM", "Cosign", "OPA"],
    title: { bn: "Signed SLSA CI/CD Supply Chain Lab", en: "Signed SLSA CI/CD Supply Chain Lab" },
    tagline: { bn: "স্বয়ংক্রিয় SAST, SBOM, কন্টেইনার সাইনিং ও OPA অ্যাডমিশন চেকসহ নিরাপদ পাইপলাইন।", en: "Hardened CI/CD pipeline emitting SBOMs, Cosign signatures & OPA policy verification." },
    estimatedHours: "10–14 hrs",
    deliverables: [
      { bn: "Semgrep + Trivy + Secret স্ক্যান গেট (PR ব্লকিংসহ)", en: "PR-blocking SAST, SCA & secret-scanning workflow" },
      { bn: "Syft SBOM ও Cosign কী-লেস ইমেজ সাইনিং", en: "Generated SBOM + keyless OIDC Cosign signature verification" },
      { bn: "আন-সাইনড ইমেজ ব্লক করার OPA পলিসি টেস্ট", en: "Policy test proving unsigned images are rejected" },
    ],
    interviewPitch: { bn: "সিকিউরিটিকে ম্যানুয়াল রিভিউ নয়, অটোমেটেড কোড গার্ডরেইলে রূপান্তরের প্রমাণ।", en: "Direct proof of shift-left supply-chain security engineering." },
  }),
  bp({
    slug: "playwright-api-qa-suite",
    trackId: 5,
    tier: "Practitioner",
    level: "Intermediate",
    roleSlugs: ["qa"],
    nativeStack: ["Playwright", "TypeScript", "k6", "GitHub Actions", "Visual Diff"],
    title: { bn: "Production Playwright + k6 QA Harness", en: "Production Playwright + k6 QA Harness" },
    tagline: { bn: "শার্ডেড E2E, API অটোমেশন ও p95 লোড-বাজেট গেটসহ কমপ্লিট কোয়ালিটি স্যুট।", en: "Sharded Playwright E2E, API verification & k6 latency gates wired into CI." },
    estimatedHours: "10–14 hrs",
    deliverables: [
      { bn: "POM ও রিইউজেবল Auth Fixture সহ Playwright স্যুট", en: "Clean Playwright suite with reusable auth storage & traces" },
      { bn: "p95/error-rate থ্রেশহোল্ডসহ k6 লোড স্ক্রিপ্ট", en: "k6 stress script enforcing p95 & error-rate budgets" },
      { bn: "HTML ট্রেস আর্টিফ্যাক্টসহ CI রিপোর্টিং", en: "CI pipeline uploading failure traces automatically" },
    ],
    interviewPitch: { bn: "ফ্লেক-মুক্ত অটোমেশন ও CI স্পিড অপ্টিমাইজেশনে বাস্তব দক্ষতা দেখায়।", en: "Proves modern SDET craft: speed, determinism & measurable load gates." },
  }),
  bp({
    slug: "em-team-operating-manual",
    trackId: 6,
    tier: "Expert",
    level: "Staff+",
    roleSlugs: ["engineering-manager"],
    nativeStack: ["Team Charter", "DORA", "RFC/ADR", "Hiring Rubric", "On-Call"],
    title: { bn: "Engineering Team Operating Manual", en: "Engineering Team Operating Manual" },
    tagline: { bn: "হায়ারিং রুব্রিক, ১:১ টেমপ্লেট, পোস্টমর্টেম ও ডেলিভারি গার্ডরেইলের পূর্ণ হ্যান্ডবুক।", en: "Open-source team handbook covering hiring rubrics, RFCs, SLOs & blameless incidents." },
    estimatedHours: "8–12 hrs",
    deliverables: [
      { bn: "স্বচ্ছ PR/RFC প্রসেস ও কোড রিভিউ চার্টার", en: "Lightweight RFC/ADR & PR review norms" },
      { bn: "সিনিয়র ও স্টাফ ইঞ্জিনিয়ারের স্ট্রাকচার্ড হায়ারিং রুব্রিক", en: "Bias-reduced interview scorecard & leveling rubric" },
      { bn: "ব্লেমলেস পোস্টমর্টেম ও অন-কল হেলথ টেমপ্লেট", en: "Incident severity matrix & blameless postmortem doc" },
    ],
    interviewPitch: { bn: "EM/Director ইন্টারভিউতে কীভাবে তুমি হাই-ট্রাস্ট টিম স্কেল করো তার বাস্তব প্রমাণ।", en: "Gives hiring executives concrete artifacts proving how you scale engineering teams." },
  }),
  bp({
    slug: "saas-prd-discovery-pack",
    trackId: 6,
    tier: "Practitioner",
    level: "Intermediate",
    roleSlugs: ["product-manager"],
    nativeStack: ["PRD", "Discovery", "Metrics", "Prioritization", "GTM"],
    title: { bn: "Full SaaS Discovery & PRD Launch Pack", en: "Full SaaS Discovery & PRD Launch Pack" },
    tagline: { bn: "সমস্যা ফ্রেমিং, ইউজার ইন্টারভিউ সিন্থেসিস, PRD, মেট্রিক ট্রি ও লঞ্চ প্ল্যান।", en: "End-to-end PM portfolio pack from user discovery to PRD, metrics tree & GTM plan." },
    estimatedHours: "8–12 hrs",
    deliverables: [
      { bn: "Opportunity Solution Tree ও প্রায়োরিটাইজেশন ম্যাট্রিক্স", en: "Opportunity tree with explicit rejected alternatives" },
      { bn: "ক্রিস্প PRD: স্কোপ, নন-গোল, এজ-কেস ও সাফল্য মেট্রিক", en: "Crisp PRD with scope, non-goals & acceptance criteria" },
      { bn: "রোলআউট ও A/B এক্সপেরিমেন্ট প্ল্যান", en: "Phased rollout & success-metric instrumentation plan" },
    ],
    interviewPitch: { bn: "PM ইন্টারভিউতে শুধু আইডিয়া নয়, পরিমাপযোগ্য ট্রেড-অফ ও প্রোডাক্ট জাজমেন্ট প্রমাণ করে।", en: "Proves structured product thinking, trade-off rigor & launch discipline." },
  }),
  bp({
    slug: "figma-token-design-system",
    trackId: 1,
    tier: "Practitioner",
    level: "Intermediate",
    roleSlugs: ["product-design"],
    nativeStack: ["Figma", "Variables/Tokens", "Auto-Layout", "WCAG", "Handoff"],
    title: { bn: "Multi-Theme Tokenized Design System Kit", en: "Multi-Theme Tokenized Design System Kit" },
    tagline: { bn: "Light/Dark Figma ভ্যারিয়েবল, ১৫টি কোর কম্পোনেন্ট ও ডেভ-রেডি হ্যান্ডঅফ স্পেক।", en: "Light/Dark Figma variables, 15 accessible components & developer handoff specs." },
    estimatedHours: "10–14 hrs",
    deliverables: [
      { bn: "Semantic colour, spacing ও typography Figma variables", en: "Semantic Light/Dark token library in Figma Variables" },
      { bn: "সব স্টেটসহ (hover/focus/error/disabled) ১৫টি কম্পোনেন্ট", en: "15 components covering all states & responsive rules" },
      { bn: "WCAG কনট্রাস্ট চেক ও ডেভেলপার টোকেন JSON এক্সপোর্ট", en: "WCAG contrast audit & JSON token handoff sheet" },
    ],
    interviewPitch: { bn: "প্রোডাক্ট ডিজাইনে সিস্টেমেটিক চিন্তা ও ইঞ্জিনিয়ারিংয়ের সাথে মসৃণ কাজের প্রমাণ।", en: "Shows true systems craft bridging visual polish and developer handoff." },
  }),
  bp({
    slug: "ux-research-audit-case",
    trackId: 6,
    tier: "Practitioner",
    level: "Intermediate",
    roleSlugs: ["ux-design"],
    nativeStack: ["User Interviews", "Heuristics", "Wireflows", "Usability Testing"],
    title: { bn: "UX Research & Redesign Case Study", en: "UX Research & Redesign Case Study" },
    tagline: { bn: "রিয়েল অ্যাপ অডিট, ৫টি ইউজেবিলিটি টেস্ট, Before/After ফ্লো ও টাস্ক-সাকসেস মেট্রিক।", en: "Evidence-backed UX case study with heuristic audit, 5 usability tests & redesign." },
    estimatedHours: "8–12 hrs",
    deliverables: [
      { bn: "Nielsen হিউরিস্টিক অডিট ও ইন্টারভিউ সিন্থেসিস", en: "Heuristic audit & affinity-mapped research insights" },
      { bn: "Before/After ওয়্যারফ্লো ও রিডিজাইন প্রোটোটাইপ", en: "Before/after wireflows addressing top friction points" },
      { bn: "টাস্ক কমপ্লিশন রেট ও সময়ের তুলনা রিপোর্ট", en: "Measured usability improvement summary" },
    ],
    interviewPitch: { bn: "প্রমাণ করে তুমি ব্যক্তিগত পছন্দে নয়, ইউজার এভিডেন্সের ভিত্তিতে ডিজাইন সিদ্ধান্ত নাও।", en: "Turns visual redesigns into measurable evidence-backed UX outcomes." },
  }),
  bp({
    slug: "docs-as-code-openapi-portal",
    trackId: 6,
    tier: "Practitioner",
    level: "Intermediate",
    roleSlugs: ["technical-writer"],
    nativeStack: ["MDX", "OpenAPI 3.1", "Diátaxis", "Vale Linter", "GitHub Actions"],
    title: { bn: "Docs-as-Code + OpenAPI Developer Portal", en: "Docs-as-Code Developer Portal" },
    tagline: { bn: "Diátaxis স্ট্রাকচার, ভ্যালিডেটেড OpenAPI প্লেগ্রাউন্ড ও CI লিংক/স্টাইল চেকার।", en: "Developer docs portal with Diátaxis IA, OpenAPI 3.1 specs & CI lint gates." },
    estimatedHours: "8–12 hrs",
    deliverables: [
      { bn: "Tutorial, How-To, Reference ও Explanation — ৪ সেকশন", en: "Complete 4-quadrant Diátaxis information architecture" },
      { bn: "ইন্টারঅ্যাক্টিভ OpenAPI 3.1 স্পেক ও কপি-রেডি কোড স্যাম্পল", en: "Validated OpenAPI 3.1 spec with multi-lang samples" },
      { bn: "লিংক চেকার ও Vale স্টাইল লিন্টার CI", en: "Automated broken-link & Vale prose lint CI workflow" },
    ],
    interviewPitch: { bn: "প্রমাণ করে তুমি ডকুমেন্টেশনকে ইঞ্জিনিয়ারিং-গ্রেড অটোমেশনের সাথে পরিচালনা করো।", en: "Demonstrates modern Docs-as-Code engineering & crisp developer empathy." },
  }),
  bp({
    slug: "devrel-dx-demo-kit",
    trackId: 6,
    tier: "Practitioner",
    level: "Intermediate",
    roleSlugs: ["devrel"],
    nativeStack: ["Starter Repo", "DX Friction Log", "Technical Blog", "Workshop"],
    title: { bn: "DX Friction Audit & Starter Demo Kit", en: "DX Audit & Starter Demo Kit" },
    tagline: { bn: "৫-মিনিটের কুইকস্টার্ট, ফ্রিকশন লগ রিপোর্ট, ডেমো অ্যাপ ও কনফারেন্স টক ডেক।", en: "5-minute quickstart repo, crisp DX friction log, demo app & workshop talk deck." },
    estimatedHours: "8–12 hrs",
    deliverables: [
      { bn: "যেকোনো API/টুলের ১৫+ স্টেপ ফ্রিকশন লগ ও ফিক্স প্রপোজাল", en: "Structured DX friction log with actionable product fixes" },
      { bn: "এক কমান্ডে চলা ওপেন-সোর্স স্টার্টার ডেমো অ্যাপ", en: "Working OSS starter app runnable in under 5 minutes" },
      { bn: "পাবলিশ-রেডি ব্লগ পোস্ট ও ১৫ মিনিটের স্লাইড ডেক", en: "Technical tutorial article + 15-minute talk outline" },
    ],
    interviewPitch: { bn: "DevRel-এ কোড + কমিউনিকেশন + প্রোডাক্ট ফিডব্যাকের পূর্ণ সমন্বয় দেখায়।", en: "Proves authentic DevRel impact across code, storytelling & DX improvements." },
  }),
  bp({
    slug: "technical-seo-audit-kit",
    trackId: 6,
    tier: "Practitioner",
    level: "Intermediate",
    roleSlugs: ["seo"],
    nativeStack: ["Python / Node.js", "JSON-LD", "Sitemaps", "CWV", "Crawler"],
    title: { bn: "Automated Technical SEO & Schema Auditor", en: "Automated Technical SEO Auditor" },
    tagline: { bn: "ব্রোকেন লিংক, ক্যানোনিকাল, JSON-LD স্কিমা, robots.txt ও CWV যাচাইয়ের অটোমেশন স্ক্রিপ্ট।", en: "CLI auditor validating canonicals, JSON-LD schema, sitemaps, headers & CWV metrics." },
    estimatedHours: "8–12 hrs",
    deliverables: [
      { bn: "Robots, sitemap, canonical ও redirect-chain চেকার", en: "Automated crawl checks for redirects, canonicals & indexability" },
      { bn: "JSON-LD Schema.org ভ্যালিডেটর ও রিচ-রেজাল্ট সামারি", en: "JSON-LD schema validation + missing meta diagnostics" },
      { bn: "প্রায়োরিটাইজড ফিক্স রিপোর্ট (Impact vs Effort)", en: "Actionable prioritized SEO remediation report" },
    ],
    interviewPitch: { bn: "দেখায় তুমি টেকনিক্যাল SEO-কে স্কেলেবল ইঞ্জিনিয়ারিং টুল দিয়ে অটোমেট করতে পারো।", en: "Elevates SEO beyond checklists into repeatable automated engineering audits." },
  }),
  bp({
    slug: "dotnet-modular-monolith-angular-nextjs",
    trackId: 9,
    tier: "Expert",
    level: "Advanced",
    roleSlugs: ["backend", "frontend"],
    nativeStack: [
      ".NET 10",
      "ASP.NET Core",
      "Modular Monolith",
      "VSA",
      "EF Core + PostgreSQL",
      "YARP BFF",
      "Angular 19+",
      "Next.js 16",
      "Outbox",
      "OpenTelemetry",
      "Playwright",
    ],
    title: {
      bn: "End-to-End .NET Modular Monolith + VSA with Angular & Next.js BFF",
      en: "End-to-End .NET Modular Monolith (VSA) + Angular & Next.js BFF",
    },
    tagline: {
      bn: "একটি আসল এন্টারপ্রাইজ SaaS সিস্টেম: `Identity`/`Catalog`/`Ordering`/`Billing` আলাদা Postgres স্কিমা, Transactional Outbox, `HttpOnly` BFF কুকি, এবং Angular ও Next.js দুটি ক্লায়েন্টই শুরু থেকে প্রোডাকশন পর্যন্ত!",
      en: "Build an enterprise SaaS commerce backbone from scratch: 4 isolated .NET Modular Monolith/VSA modules over PostgreSQL schemas, Transactional Outbox, YARP BFF (`HttpOnly` cookies), plus both Angular and Next.js frontends.",
    },
    estimatedHours: "24–36 hrs",
    repoStructure: [
      "README.md",
      "docker-compose.yml",
      "docs/adr/0001-modular-monolith-and-bff.md",
      "src/BuildingBlocks/{Domain,Outbox,Observability,Contracts}/",
      "src/Modules/Identity/{Features,Data,IdentityModule.cs}",
      "src/Modules/Catalog/{Features,Data,CatalogModule.cs}",
      "src/Modules/Ordering/{Features,Data,OrderingModule.cs}",
      "src/Modules/Billing/{Features,Data,BillingModule.cs}",
      "src/Gateway.Bff/{Program.cs,appsettings.json}",
      "src/Host.Api/{Program.cs}",
      "apps/web-angular/src/app/{core,features/{catalog,ordering,billing}}/",
      "apps/web-nextjs/src/{proxy.ts,app/{(public),(app),api/bff}}/",
      "tests/{ArchitectureTests,IntegrationTests,e2e-playwright}/",
      ".github/workflows/ci.yml",
    ],
    architectureDiagram: `flowchart LR
  User["Browser (HttpOnly Cookie)"] --> NG["Angular 19+ SPA"]
  User --> NX["Next.js 16 Native BFF"]
  NG -->|"/api/** + X-CSRF"| YARP["YARP BFF"]
  YARP -->|"Bearer + traceparent"| API[".NET Host.Api (VSA)"]
  NX -->|"Bearer + x-request-id"| API
  subgraph MODS["Isolated PG Schemas"]
    ID["Identity"]
    CAT["Catalog"]
    ORD["Ordering"]
    BIL["Billing"]
  end
  API --> MODS
  ORD -->|"Outbox"| OB["Worker"]
  OB -->|"Idempotent"| BIL
  MODS --> PG[("PostgreSQL 18")]
  API --> OTEL["OpenTelemetry"]`,
    deliverables: [
      { bn: "৪টি আলাদা Postgres স্কিমাযুক্ত .NET মডিউল (`Identity`, `Catalog`, `Ordering`, `Billing`) + NetArchTest বাউন্ডারি গার্ড", en: "4 schema-isolated .NET VSA modules enforced by NetArchTest architecture rules" },
      { bn: "Transactional Outbox + Idempotent Consumer (`Ordering` → `Billing`) ও RFC 9457 `ProblemDetails`", en: "Crash-safe Transactional Outbox bridging Ordering to Billing with RFC 9457 error contracts" },
      { bn: "YARP BFF + Next.js Native BFF — ব্রাউজারে শূন্য JWT (`HttpOnly; Secure; SameSite=Lax` + CSRF + header stripping)", en: "Dual BFF security boundary keeping OAuth tokens strictly server-side" },
      { bn: "Angular Feature-Slice (`signal`/`httpResource`/`exhaustMap`) ও Next.js (`use cache`/Server Actions/`proxy.ts`)", en: "Both Angular & Next.js apps implementing identical commerce workflows" },
      { bn: "Testcontainers + `HttpTestingController` + Playwright E2E + GitHub Actions CI + OTel ট্রেস কোরিলেশন", en: "Full test pyramid, OpenTelemetry trace correlation, and CI pipeline" },
    ],
    milestones: [
      ms(
        "m1",
        1,
        { bn: "মনোরিপো, ADR ও PostgreSQL স্কিমা বাউন্ডারি", en: "Monorepo, ADR & Isolated PG Schemas" },
        { bn: "একটি ADR লিখে ৪টি মডিউলের সীমানা ও `docker-compose.yml` (Postgres + Redis + OTel Collector) চালু করো।", en: "Lock architectural boundaries in ADR-0001 and boot Postgres, Redis, and OTel Collector locally." },
        [
          { bn: "`src/Modules/{Identity,Catalog,Ordering,Billing}` ও আলাদা `DbContext` (নিজস্ব Postgres স্কিমা) তৈরি করো", en: "Create 4 module projects each owning its own EF Core `DbContext` and Postgres schema" },
          { bn: "`NetArchTest` লিখে নিষিদ্ধ ক্রস-মডিউল ইমপোর্ট (`Ordering` → `Billing.Internal`) CI-তেই ফেল করাও", en: "Add NetArchTest rule failing CI on forbidden cross-module references" },
          { bn: "`docs/adr/0001-modular-monolith-and-bff.md`-এ Modular Monolith বনাম Microservices ট্রেড-অফ লেখো", en: "Record Modular Monolith + Dual BFF rationale in ADR-0001" },
        ],
        { bn: "`docker compose up -d` ও `dotnet test` সবুজ; ইচ্ছাকৃতভাবে ক্রস-মডিউল রেফারেন্স দিলে NetArchTest লাল হয়।", en: "`dotnet test` passes and deliberately referencing another module's internal type breaks NetArchTest." },
        { bn: "মডিউলগুলোর মধ্যে শেয়ার করবে শুধুই `*.Contracts` ইভেন্ট/DTO — কোনো EF Entity নয়!", en: "Share only immutable Contracts/events across modules, never EF entities." },
        {
          filename: "tests/ArchitectureTests/ModuleBoundaryTests.cs",
          lang: "csharp",
          code: `using NetArchTest.Rules;
using Xunit;

public sealed class ModuleBoundaryTests
{
    [Fact]
    public void Ordering_Should_Not_Depend_On_Billing_Internals()
    {
        var result = Types.InAssembly(typeof(Modules.Ordering.OrderingModule).Assembly)
            .ShouldNot()
            .HaveDependencyOn("Modules.Billing.Features")
            .GetResult();

        Assert.True(result.IsSuccessful, "Use Integration Events / Contracts instead!");
    }
}`,
        },
      ),
      ms(
        "m2",
        2,
        { bn: "Vertical Slice ফিচার, FluentValidation ও RFC 9457", en: "Vertical Slices, Validation & RFC 9457" },
        { bn: "`Catalog` ও `Ordering`-এ ফোল্ডার-ভিত্তিক VSA স্লাইস বানাও (`CreateOrder`, `GetOrder`, `ListOrders`)।", en: "Ship clean self-contained VSA slices returning consistent RFC 9457 ProblemDetails." },
        [
          { bn: "প্রতিটি স্লাইসে Command/Query, Validator, Endpoint, এবং DTO একই ফাইলে/ফোল্ডারে রাখো", en: "Colocate Request, FluentValidation, Handler, and Minimal API route per slice" },
          { bn: "সার্ভার-সাইড দাম গণনা (ক্লায়েন্ট `price` সম্পূর্ণ উপেক্ষা) ও `Idempotency-Key` হেডার যুক্ত করো", en: "Recompute totals strictly server-side and enforce `Idempotency-Key` on order creation" },
          { bn: "Global Exception Handler দিয়ে সব এররে `ProblemDetails` + `traceId` ফেরত দাও", en: "Map domain/validation errors to RFC 9457 `ProblemDetails` with W3C `traceId`" },
        ],
        { bn: "একই `Idempotency-Key` দিয়ে ২ বার `POST /api/orders` করলে ১টিই অর্ডার তৈরি হয় এবং ২য় বারে `409`/`200` cached উত্তর দেয়।", en: "Duplicate `Idempotency-Key` POST creates strictly 1 order row in PostgreSQL." },
        { bn: "Controller-ভিত্তিক বড় `OrderService` বানিও না — ছোট ও ফোকাসড স্লাইস রাখো।", en: "Keep slices cohesive; avoid god `OrderService` classes." },
        {
          filename: "src/Modules/Ordering/Features/CreateOrder/CreateOrderEndpoint.cs",
          lang: "csharp",
          code: `app.MapPost("/api/orders", async (
    CreateOrderRequest req,
    [FromHeader(Name = "Idempotency-Key")] string idempotencyKey,
    OrderingDbContext db,
    CancellationToken ct) =>
{
    if (string.IsNullOrWhiteSpace(idempotencyKey))
        return Results.Problem(title: "Missing Idempotency-Key", statusCode: 400);

    var order = Order.CreateServerPriced(req.Items, idempotencyKey);
    db.Orders.Add(order);
    await db.SaveChangesAsync(ct); // writes Order + OutboxMessage atomically!
    return Results.Created($"/api/orders/{order.Id}", new { order.Id, order.Total });
}).RequireAuthorization();`,
        },
      ),
      ms(
        "m3",
        3,
        { bn: "Transactional Outbox (`Ordering` → `Billing`)", en: "Transactional Outbox & Idempotent Billing" },
        { bn: "অর্ডার সেভ আর ইনভয়েস ইভেন্টের মাঝখানে সার্ভার ক্র্যাশ করলেও ডেটা যেন কখনোই হারিয়ে না যায়!", en: "Guarantee zero lost events between order persistence and billing invoice generation." },
        [
          { bn: "একই DB ট্রানজ্যাকশনে `ordering.orders` এবং `ordering.outbox_messages` লিখো", en: "Persist domain row and outbox record inside the same EF Core transaction" },
          { bn: "ব্যাকগ্রাউন্ড ওয়ার্কার দিয়ে `FOR UPDATE SKIP LOCKED` ব্যাচ পোল করে `OrderPlaced` ডিসপ্যাচ করো", en: "Poll pending messages safely across replicas with `SKIP LOCKED`" },
          { bn: "`Billing` মডিউলে `processed_messages(event_id PK)` দিয়ে ডুপ্লিকেট ইনভয়েস ঠেকাও", en: "Deduplicate consumer retries via primary-key inbox tracking" },
        ],
        { bn: "অর্ডার ক্রিয়েটের পর ওয়ার্কার কিল করে আবার চালু করলেও ১টিই ইনভয়েস তৈরি হয় — ০ লস, ০ ডুপ্লিকেট।", en: "Kill/restart worker mid-flight and confirm exactly 1 invoice is generated." },
        { bn: "কখনোই `SaveChangesAsync()`-এর পরে ব্রোকার `Publish()` সরাসরি করবে না (dual-write bug!)।", en: "Avoid dual writes by committing outbox messages in the same SQL transaction." },
      ),
      ms(
        "m4",
        4,
        { bn: "YARP BFF ও Zero-Token Auth (`HttpOnly` কুকি)", en: "YARP BFF & Zero-Token Auth Boundary" },
        { bn: "ব্রাউজার থেকে JWT সরিয়ে `HttpOnly; Secure; SameSite=Lax` কুকি + CSRF + DataProtection চালু করো।", en: "Keep OAuth tokens strictly server-side behind YARP and hardened cookies." },
        [
          { bn: "`src/Gateway.Bff`-এ YARP কনফিগার করে `/api/**` রিকোয়েস্ট `Host.Api`-তে প্রক্সি করো", en: "Configure YARP reverse proxy routes forwarding `/api/**` to `Host.Api`" },
          { bn: "ইনকামিং ব্রাউজার `X-User-Id`/`X-Tenant-Id`/`Authorization` হেডার strip করে ভেরিফায়েড সেশন থেকে বসাও", en: "Strip spoofable client headers and inject server-held bearer token" },
          { bn: "সব POST/PATCH/DELETE-এ `X-CSRF` / Origin যাচাই ও Redis DataProtection কি শেয়ারিং সেট করো", en: "Enforce CSRF/Origin checks and Redis-backed DataProtection keys" },
        ],
        { bn: "`document.cookie` চেক করলে সেশন টোকেন পাওয়া যায় না, এবং নকল `X-Tenant-Id` হেডার দিয়েও অন্যের ডেটা পড়া যায় না।", en: "Zero session token visible in JS; spoofed tenant headers cleanly ignored/rejected." },
        { bn: "সার্ভার-সাইডে `X-Tenant-Id`, `X-User-Id`, ও `Authorization` strip করে নতুন করে বসাও।", en: "Always strip untrusted browser identity headers before injecting server tokens." },
        {
          filename: "src/Gateway.Bff/Program.cs",
          lang: "csharp",
          code: `builder.Services.AddReverseProxy()
    .LoadFromConfig(builder.Configuration.GetSection("ReverseProxy"))
    .AddTransforms(ctx => ctx.AddRequestTransform(transform =>
    {
        transform.ProxyRequest.Headers.Remove("X-Tenant-Id");
        transform.ProxyRequest.Headers.Remove("X-User-Id");
        transform.ProxyRequest.Headers.Remove("Authorization");
        // Attach server-verified token & W3C traceparent here
        return ValueTask.CompletedTask;
    }));`,
        },
      ),
      ms(
        "m5",
        5,
        { bn: "Angular 19+ ও Next.js 16 ফ্রন্টএন্ড ইমপ্লিমেন্টেশন", en: "Build Angular & Next.js Frontends" },
        { bn: "একই .NET ব্যাকএন্ডের সাথে দুটি স্ট্যান্ডার্ড ফ্রন্টএন্ড অপশনই তৈরি ও যাচাই করো।", en: "Implement Catalog, Order Creation, Live Search, and RFC 9457 error handling in both stacks." },
        [
          { bn: "**Angular (`apps/web-angular`):** Standalone + Zoneless + Signals, `features/ordering`, `httpResource` সার্চ, `exhaustMap` সাবমিট, `HttpInterceptorFn`, RFC 9457 Form ম্যাপার ও `@defer` চার্ট", en: "**Angular:** Zoneless signals, `httpResource` search, `exhaustMap` checkout, `ProblemDetails` form mapper, `@defer` island" },
          { bn: "**Next.js (`apps/web-nextjs`):** App Router `(public)`/`(app)`, RSC `children` কম্পোজিশন, `\"use cache\"` + `cacheTag` ক্যাটালগ, Zod + `useActionState` + `updateTag` অ্যাকশন ও `proxy.ts` CSP nonce", en: "**Next.js:** RSC composition, explicit `use cache` catalog, zero-trust Server Actions (`useActionState` + `updateTag`), thin `proxy.ts`" },
        ],
        { bn: "Angular-এ `HttpTestingController` + `httpMock.verify()` এবং Next.js-এ `output: 'standalone'` + `npm run build` পাস।", en: "Both frontends compile cleanly, enforce strict boundaries, and surface `traceId` on errors." },
        { bn: "`proxy.ts` শুধু routing, CSP nonce ও `x-request-id`-এ রাখো; ভারী DB কল DAL/API-তে করো।", en: "Keep `proxy.ts` thin and verify auth inside DAL, Actions, and `.NET` endpoints." },
        {
          filename: "apps/web-nextjs/src/proxy.ts",
          lang: "typescript",
          code: `import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const reqId = request.headers.get("x-request-id") ?? crypto.randomUUID();
  const headers = new Headers(request.headers);
  headers.set("x-request-id", reqId);
  const res = NextResponse.next({ request: { headers } });
  res.headers.set("x-request-id", reqId);
  return res;
}

export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };`,
        },
      ),
      ms(
        "m6",
        6,
        { bn: "Testcontainers, Playwright E2E, OTel ও CI/CD", en: "Full Tests, Observability & CI Pipeline" },
        { bn: "রোলিং ডিপ্লয়ের আগে আসল Postgres, কুকি ও ডিস্ট্রিবিউটেড ট্রেসিং এন্ড-টু-এন্ড প্রমাণ করো।", en: "Verify the entire vertical stack automatically on every PR with CI gates." },
        [
          { bn: "Testcontainers দিয়ে আসল PostgreSQL-এ `CreateOrder` → Outbox → `Billing` ইন্টিগ্রেশন টেস্ট চালাও", en: "Run Testcontainers Postgres integration test verifying atomic Outbox + Billing invoice" },
          { bn: "Playwright E2E: লগইন → অর্ডার তৈরি → রিলোড → `document.cookie` চেক → ডাবল-ক্লিক টেস্ট", en: "Playwright smoke covering login, order creation, reload persistence & `HttpOnly` cookie check" },
          { bn: "GitHub Actions CI: `dotnet test` + Angular `budgets` + Next.js build + OTel `traceId` যাচাই", en: "Automate backend tests, frontend budgets, and E2E checks in `.github/workflows/ci.yml`" },
        ],
        { bn: "নতুন ক্লোনে ১টি `docker compose up` ও CI রান সবুজ; যেকোনো ব্যর্থ অর্ডারের `traceId` OTel ড্যাশবোর্ডে Angular/Next.js → BFF → .NET → Postgres জুড়ে দেখা যায়!", en: "End-to-end distributed trace visible from browser request through BFF and .NET into Postgres." },
        { bn: "যেকোনো নতুন মডিউল ভাগ করার আগে লোড/টিম মেট্রিক দেখো — আগে থেকেই Microservices নয়!", en: "Extract a module to its own service only when scaling or team ownership genuinely justifies it." },
      ),
    ],
    rubric: [
      { bn: "কেন Microservices-এর বদলে Modular Monolith + VSA বেছে নিলে, এবং কোন সিগন্যাল পেলে `Billing` মডিউল আলাদা সার্ভিসে ভাঙবে?", en: "Why start with a Modular Monolith + VSA over Microservices, and what concrete signal triggers extracting `Billing`?" },
      { bn: "ব্রাউজারে `localStorage`-এর বদলে Angular-এ YARP BFF আর Next.js-এ Native BFF কীভাবে XSS ব্লাস্ট রেডিয়াস কমায় — আর CSRF কেন তবুও দরকার?", en: "How do YARP BFF and Next.js Native BFF shrink XSS blast radius, and why is CSRF protection still mandatory?" },
      { bn: "অর্ডার সেভ হওয়ার ঠিক ১ms পর `.NET` পড ক্র্যাশ করলে Transactional Outbox + Idempotent Inbox কীভাবে ঠিক ১টি ইনভয়েস নিশ্চিত করে?", en: "How do Transactional Outbox and Idempotent Inbox guarantee exactly-once invoice creation if the pod crashes right after commit?" },
      { bn: "একই API কল Angular (`httpResource` + `exhaustMap`) আর Next.js (RSC + `useActionState` + `updateTag`)-এ কীভাবে রেস-কন্ডিশন ও ডাবল-সাবমিট ঠেকায়?", en: "Compare how Angular and Next.js each handle stale reads, double-submit writes, and cache freshness." },
    ],
    interviewPitch: {
      bn: "একটি সিঙ্গেল প্রজেক্টেই প্রমাণ করে তুমি বাস্তব কোম্পানির এন্টারপ্রাইজ আর্কিটেকচার — .NET Modular Monolith/VSA, Outbox, YARP/Next.js BFF, Angular Signals, Next.js 16 RSC/Caching, OpenTelemetry ও Playwright E2E — সব একসাথে প্রোডাকশন-লেভেলে বানাতে ও ডিফেন্ড করতে পারো!",
      en: "A flagship enterprise portfolio piece demonstrating end-to-end command of .NET Modular Monolith/VSA, Transactional Outbox, zero-token BFF security, Angular Signals, Next.js 16 RSC/caching, OpenTelemetry tracing, and full-stack testing.",
    },
  }),
  bp({
    slug: "russia-survival-fluency-playbook",
    trackId: 12,
    tier: "Practitioner",
    level: "Beginner",
    roleSlugs: ["frontend", "backend"],
    nativeStack: [
      "Cyrillic (33 Letters)",
      "Akanie Phonetics",
      "6 Russian Cases",
      "3 Tenses + Aspect",
      "Verbs of Motion",
      "TORFL A1 → C1",
    ],
    title: {
      bn: "৩০–৯০ দিনের রাশিয়া যাত্রা ও প্রো-ফ্লুয়েন্সি প্র্যাকটিস প্লেবুক",
      en: "30–90 Day Russia Arrival & Pro Fluency Playbook",
    },
    tagline: {
      bn: "শূন্য থেকে (শুধু বাংলা পড়ে) রাশিয়ায় টিকে থাকা, অফিস/ইউনিভার্সিটিতে কথা বলা ও TORFL B1–C1 অর্জনের ৬-মাইলস্টোন ব্যক্তিগত অ্যাকশন প্লেবুক!",
      en: "A 6-milestone practical roadmap taking a Bengali reader from 33 Cyrillic letters to confident arrival in Russia and B1–C1 fluency.",
    },
    estimatedHours: "30–90 days (25 min/day)",
    repoStructure: [
      "Week-1/33-cyrillic-flashcards.md",
      "Week-2/top-300-survival-words.md",
      "Week-3-4/self-intro-60s-audio.mp3",
      "Month-2/6-case-cheatbook.md",
      "Month-2/russia-arrival-scripts/{airport,metro,sim-bank,cafe,flat,clinic}.md",
      "Month-3/aspect-and-motion-pairs.md",
      "Month-4-6/workplace-emails-and-news-notes.md",
    ],
    architectureDiagram: `flowchart LR
  M1["M1: 33 Letters & Stress"] --> M2["M2: Gender, Plurals & 300 Words"]
  M2 --> M3["M3: 3 Tenses & First Sentences"]
  M3 --> M4["M4: All 6 Cases Engine"]
  M4 --> M5["M5: Russia Survival Roleplays"]
  M5 --> M6["M6: Aspect, Motion & Pro B2-C1"]`,
    deliverables: [
      { bn: "৭ দিনে ৩৩ সিরিলিক অক্ষর + ২০টি আসল মস্কো সাইনবোর্ড ঝরঝরে পড়া", en: "Sight-read all 33 Cyrillic letters and 20 Moscow street signs in Week 1" },
      { bn: "নিজের ১-মিনিটের রাশিয়ান পরিচয় অডিও + ৩০০ কোর শব্দের নোটবুক", en: "Recorded 60s Russian self-introduction + 300 high-frequency words" },
      { bn: "১-পাতার ৬-কারক ও ৩-কালের ব্যক্তিগত ব্যাকরণ চিট-শিট", en: "Personal 1-page 6-Case & 3-Tense formula reference sheet" },
      { bn: "এয়ারপোর্ট, মেট্রো, দোকান, হালাল ক্যাফে, বাসা ও ডাক্তার — ৬টি রোলপ্লে স্ক্রিপ্ট", en: "6 rehearsed survival dialogues for landing and living in Russia" },
      { bn: "টপ ৫০ Aspect জোড়া + Verbs of Motion প্রিফিক্স + প্রফেশনাল ইমেইল প্যাক", en: "Top 50 Aspect pairs, Motion verbs & Russian work email templates" },
    ],
    milestones: [
      ms(
        "m1",
        1,
        { bn: "সপ্তাহ ১: ৩৩ বর্ণমালা, ৭ ছদ্মবেশী অক্ষর ও `Аканье`", en: "Week 1: 33 Cyrillic Letters & Stress" },
        { bn: "যেকোনো ছাপার রাশিয়ান সাইনবোর্ড ইংরেজি/বাংলা ট্রান্সলেশন ছাড়াই পড়া।", en: "Decode printed Russian signs accurately without looking up letters." },
        [
          { bn: "অধ্যায় ১ ও ২ শেষ করো এবং ভিজ্যুয়ালাইজারে সব ৩৩ অক্ষরের অডিও শোনো", en: "Complete Chapters 1–2 and shadow all 33 audio letters in the interactive lab" },
          { bn: "৭টি ছদ্মবেশী অক্ষর (`В, Е, Н, Р, С, У, Х`) ও ২০টি মস্কো সাইনবোর্ড খাতায় লেখো", en: "Hand-write the 7 False Friends and decode 20 real street/metro signs" },
        ],
        { bn: "`ВХОД`, `ВЫХОД`, `АПТЕКА`, `ВОКЗАЛ`, `РЕСТОРАН`, `МОЛОКО` (মালাকো) ২ সেকেন্ডে পড়তে পারো।", en: "Read 20 Cyrillic signs aloud smoothly under 2 seconds each." },
        { bn: "প্রথম সপ্তাহে হাতের লেখা (cursive) নয় — আগে ছাপার অক্ষর ১০০% পাকা করো!", en: "Master block print 100% before touching Russian cursive." },
      ),
      ms(
        "m2",
        2,
        { bn: "সপ্তাহ ২–৩: লিঙ্গ, সংখ্যা (১–১০০০), SVO ও ৩ কাল", en: "Weeks 2–3: Gender, Numbers & 3 Tenses" },
        { bn: "৩০০ কোর শব্দ, দাম বলা ও নিজের ১-মিনিটের পরিচয় তৈরি করা।", en: "Build a 300-word core vocabulary and speak in Present, Past, and Future." },
        [
          { bn: "অধ্যায় ৩, ৪, ও ৫ শেষ করো (`мой/моя́/моё`, `У меня́ есть`, `-л/-ла/-ли`)", en: "Finish Chapters 3–5 covering gender, SVO, `У меня́ есть`, and all 3 tenses" },
          { bn: "দোকানের দাম (`1 рубль / 2–4 рубля́ / 5+ рубле́й`) ও ৬ বাক্যের নিজের পরিচয় অডিও রেকর্ড করো", en: "Practice prices and record your 60-second Russian introduction" },
        ],
        { bn: "না দেখে গতকাল, আজ ও আগামীকাল নিয়ে ৬টি সঠিক বাক্য বলতে পারো।", en: "Speak 6 cold sentences across yesterday, today, and tomorrow." },
        { bn: "ইংরেজির `is/am/are` ও `do/does` ভুলে গিয়ে সরাসরি রাশিয়ান SVO ফর্মুলা অনুসরণ করো।", en: "Drop auxiliary `is/do` and trust the Russian pitch question rule." },
      ),
      ms(
        "m3",
        3,
        { bn: "সপ্তাহ ৪–৬: সম্পূর্ণ ৬-কারক (Cases) ইঞ্জিন", en: "Weeks 4–6: Complete 6-Case Engine" },
        { bn: "বাংলা বিভক্তির মতো করে ৬টি কারকের শেষ অক্ষর অটোমেটিক করে ফেলা।", en: "Make Nominative through Instrumental feel automatic in real speech." },
        [
          { bn: "অধ্যায় ৬ ও ৭ শেষ করো এবং ৬-কেস ভিজ্যুয়ালাইজারে ১০টি প্রিয় শব্দ রূপান্তর করো", en: "Complete Chapters 6–7 and drill 10 daily nouns across all 6 cases" },
          { bn: "১ পাতার নিজের `6-Case Cheatbook` বানাও (`в Москве́` vs `в Москву́`, `нет + Gen`, `Мне + Dat`, `с + Inst`)", en: "Write your personal 1-page 6-case cheat sheet" },
        ],
        { bn: "`Мне ну́жен ко́фе без са́хара, с молоко́м` এবং `Я живу́ в Москве́ / е́ду в Москву́` না ভেবেই বলতে পারো।", en: "Produce location, destination, absence, age, and profession sentences effortlessly." },
        { bn: "প্রিপজিশন (`без/из/для` = Gen, `с` = Inst, `в/на` = Prep/Acc) সাথে জুড়ে মুখস্থ করো!", en: "Always learn prepositions paired with their required case." },
      ),
      ms(
        "m4",
        4,
        { bn: "সপ্তাহ ৭–৮: রাশিয়া অ্যারাইভাল ও দৈনন্দিন ৬টি রোলপ্লে", en: "Weeks 7–8: 6 Real-Life Arrival Roleplays" },
        { bn: "রাশিয়ায় ল্যান্ড করার প্রথম ২৪ ঘণ্টা থেকে মাসিক জীবনযাপন একাই সামলানো।", en: "Handle immigration, metro, SIM, dining, housing, and emergencies solo." },
        [
          { bn: "অধ্যায় ৮-এর ৬টি সংলাপ (এয়ারপোর্ট, মেট্রো/ট্রয়কা, সুপারমার্কেট, হালাল ক্যাফে, ফ্ল্যাট, ডাক্তার/112) শ্যাডো করো", en: "Shadow all 6 dialogues in Chapter 8 aloud" },
          { bn: "`ФИО` ফর্ম ফিলআপ ও `Паке́т ну́жен? Ка́ртой и́ли нали́чными?` দ্রুত উত্তর দেওয়ার ড্রিল করো", en: "Drill rapid checkout and official `ФИО` form vocabulary" },
        ],
        { bn: "ইংরেজি ছাড়াই ৬টি পরিস্থিতির প্রতিটি রোলপ্লেতে স্বচ্ছন্দে উত্তর দিতে পারো।", en: "Complete all 6 arrival roleplays entirely in Russian." },
      ),
      ms(
        "m5",
        5,
        { bn: "মাস ৩: Verb Aspect ও Verbs of Motion (TORFL B1)", en: "Month 3: Aspect & Verbs of Motion (B1)" },
        { bn: "চলমান বনাম সম্পন্ন কাজ এবং পায়ে/গাড়িতে + প্রিফিক্স ক্রিয়া আয়ত্ত করা।", en: "Cross the A2 → B1 fluency threshold with aspect pairs and prefixed motion." },
        [
          { bn: "অধ্যায় ৯ শেষ করে টপ ৫০ Imperfective/Perfective জোড়া ফ্ল্যাশকার্ড বানাও", en: "Build flashcards for the top 50 НСВ/СВ aspect pairs" },
          { bn: "রোজ ৫ মিনিট `идти́/ходи́ть`, `е́хать/е́здить`, ও `при-/у-/в-/вы-/пере-` দিয়ে নিজের দিনের গল্প বলো", en: "Narrate your daily commute aloud using 2×2 motion verbs and prefixes" },
        ],
        { bn: "`бу́ду` + Perfective ভুল শূন্য; `Вы выхо́дите?` ও স্ট্যান্ডআপ আপডেট ঝরঝরে।", en: "Zero `бу́ду` + Perfective errors; natural commute & work updates." },
      ),
      ms(
        "m6",
        6,
        { bn: "মাস ৪–৬: প্রো ফ্লুয়েন্সি (B2 → C1/C2) ও অফিস/মিডিয়া", en: "Months 4–6: Pro Russian (B2 → C1/C2)" },
        { bn: "জটিল বাক্য, অফিস ইমেইল, সংবাদ ও নেটিভ কথোপকথনে সাবলীল হওয়া।", en: "Operate comfortably in Russian workplaces, universities, and native media." },
        [
          { bn: "অধ্যায় ১০ শেষ করে `что́бы` (+Past), `е́сли бы`, `кото́рый`, ও Participles অনুশীলন করো", en: "Master `что́бы`, `е́сли бы`, declined `кото́рый`, and news participles" },
          { bn: "প্রতিদিন ১৫ মিনিট রাশিয়ান পডকাস্ট/সংবাদ শোনো ও সপ্তাহে ২টি রাশিয়ান ইমেইল/ডায়েরি লেখো", en: "Immerse 15 min/day in Russian media and write 2 short workplace/diary pieces weekly" },
        ],
        { bn: "৩–৫ মিনিট টানা নিজের কাজ/লক্ষ্য নিয়ে রাশিয়ানে বলতে পারো এবং সহজ সংবাদ পড়ে ৮০%+ বোঝো।", en: "Hold a 5-minute unscripted Russian conversation and read standard news smoothly." },
      ),
    ],
    rubric: [
      { bn: "তুমি কি ট্রান্সলেটর ছাড়াই যেকোনো ছাপার রাশিয়ান সাইনবোর্ড ও মেনু পড়ে উচ্চারণ করতে পারো?", en: "Can you read printed Russian signs and menus aloud without a translator?" },
      { bn: "`в Москве́` বনাম `в Москву́`, `нет + Gen`, `Мне + Dat`, ও `с/рабо́тать + Inst` কি স্বতঃস্ফূর্তভাবে আসে?", en: "Do all 6 cases trigger naturally on everyday nouns and prepositions?" },
      { bn: "ক্যাফে, মেট্রো, সুপারমার্কেট ও অফিসে বিনয়ী `Вы` ও `Я бы хоте́л(а)` ব্যবহার করতে পারো?", en: "Can you navigate Russia politely using `Вы` and `Я бы хоте́л(а)`?" },
    ],
    interviewPitch: {
      bn: "এই ৬-মাইলস্টোন প্লেবুক অনুসরণ করলে শুধু বাংলা জানা একজন শিক্ষার্থীও শূন্য থেকে শুরু করে রাশিয়ায় সম্পূর্ণ স্বাধীনভাবে চলাফেরা, পড়াশোনা ও প্রফেশনাল কাজ করার মতো প্রো-লেভেল রাশিয়ান আয়ত্ত করতে পারবে!",
      en: "A structured, zero-to-pro personal mastery plan turning Cyrillic beginners into independent, workplace-ready Russian speakers.",
    },
  }),
];
