import type { ExerciseItem } from "@/types/content";

/**
 * 18 mysteryHint triage exercises for the unified Systems Thinking,
 * Architecture & Design flagship course (/courses/system-design):
 * 6 Apprentice · 6 Practitioner · 6 Expert
 */
export const SYSTEMS_FLAGSHIP_EXERCISES: ExerciseItem[] = [
  // ---- APPRENTICE (6) ----
  {
    id: "ex-sf-meadows-1",
    trackId: 6,
    lessonSlug: "systems-thinking-leverage-cynefin-wardley",
    tier: "Apprentice",
    category: "Systems Thinking",
    mysteryHint: {
      bn: "একটি টিম প্রতি মাসে API টাইমআউট বাড়িয়ে ২s → ৫s → ১০s করছে, কিন্তু পরের সপ্তাহেই আউটেজ আরও বড় হয়ে ফিরছে!",
      en: "A team keeps bumping API timeouts (2s → 5s → 10s), yet outages keep growing longer each month.",
    },
    title: { bn: "Meadows Leverage Point চেনো", en: "Spot the Weak Leverage Point" },
    scenario: {
      bn: "বারবার টাইমআউট বাড়ানোকে Donella Meadows-এর লিভারেজ স্কেলে কী বলা হয় এবং কোনটি এর চেয়ে শক্তিশালী ফিক্স?",
      en: "On Donella Meadows' leverage ladder, what is bumping timeouts, and what out-leverages it?",
    },
    options: [
      { bn: "টাইমআউট = দুর্বল Parameter ফিক্স; শক্তিশালী ফিক্স = Bounded Retry Budget (Rule) + মালিক টিমের সামনে P99/এরর-বাজেট দেখানো (Information Flow)", en: "Weak parameter tweak; stronger fix = bounded retry budget (rule) + surfacing team error budgets (information flow)" },
      { bn: "টাইমআউট = সবচেয়ে শক্তিশালী Paradigm Shift", en: "Bumping timeouts is a paradigm shift" },
      { bn: "টাইমআউট বাড়িয়ে ৬০ মিনিট করা", en: "Raise timeout to 60 minutes" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "প্যারামিটার টিউনিং কেবল উপসর্গ লুকায় ও রিসোর্স আটকে রাখে; Rule ও Information Flow বদলালে আচরণ ও স্থিতিশীলতা স্থায়ীভাবে বদলায়।",
      en: "Weak parameter tweaks mask root causes and pile up threads; rules and information flows reshape behavior permanently.",
    },
    xp: 25,
  },
  {
    id: "ex-sf-gall-2",
    trackId: 6,
    lessonSlug: "systems-thinking-leverage-cynefin-wardley",
    tier: "Apprentice",
    category: "Systems Thinking",
    mysteryHint: {
      bn: "৫ জন ডেভেলপারের স্টার্টআপ প্রথম ইউজার পাওয়ার আগেই ১৮টি মাইক্রোসার্ভিস ও ২টি Kafka ক্লাস্টার বসিয়েছে — ৯ মাস পরও লঞ্চ হয়নি!",
      en: "A 5-person startup designed 18 microservices and Kafka before user #1 — 9 months later, nothing has shipped.",
    },
    title: { bn: "Gall's Law লঙ্ঘন শনাক্ত করো", en: "Diagnose the Gall's Law Failure" },
    scenario: {
      bn: "সবচেয়ে সঠিক আর্কিটেকচারাল রোগ নির্ণয় কোনটি?",
      en: "Which systems law explains this stall directly?",
    },
    options: [
      { bn: "Gall's Law লঙ্ঘন — সরল কার্যকর Modular Monolith ছাড়াই শূন্য থেকে জটিল সিস্টেম ডিজাইন (Big Design Up Front)", en: "Violating Gall's Law — skipping a simple working modular monolith for upfront complexity" },
      { bn: "Moore's Law ধীর হয়ে গেছে", en: "Moore's Law slowed down" },
      { bn: "আরও ৬টি Kubernetes সার্ভিস যোগ করতে হবে", en: "They just need 6 more services" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "কার্যকর জটিল সিস্টেম সবসময় সরল কার্যকর সিস্টেম থেকে বিবর্তিত হয়। আগে ছোট ভ্যালু শিপ করো, বাস্তব সীমা দেখে স্প্লিট করো।",
      en: "Working complex systems always evolve from working simple ones.",
    },
    xp: 25,
  },
  {
    id: "ex-sf-cynefin-3",
    trackId: 6,
    lessonSlug: "systems-thinking-leverage-cynefin-wardley",
    tier: "Apprentice",
    category: "Systems Thinking",
    mysteryHint: {
      bn: "একটি নতুন AI ফিচারের ইউজার ফিডব্যাক সম্পূর্ণ অজানা — টিম ৬০ পাতার স্পেক লিখে ৩ মাস কোড লক করে ফেলেছে!",
      en: "User behavior for a brand-new recommendation flow is unpredictable, yet the team locked a 60-page upfront spec.",
    },
    title: { bn: "Cynefin ডোমেইন ভুল চেনা", en: "Match Action to Cynefin Domain" },
    scenario: {
      bn: "অনিশ্চিত প্রোডাক্ট/বিহেভিয়ার সমস্যাটি Cynefin-এ কোন ডোমেইনে পড়ে এবং সঠিক কৌশল কী?",
      en: "Which Cynefin domain fits emergent user behavior and what should the team do?",
    },
    options: [
      { bn: "Complex — ছোট নিরাপদ এক্সপেরিমেন্ট চালাও (Probe → Sense → Respond)", en: "Complex — run small safe-to-fail experiments (Probe → Sense → Respond)" },
      { bn: "Clear — স্ট্যাটিক চেকলিস্ট দিয়েই লক করে দাও", en: "Clear — lock forever via checklist" },
      { bn: "Chaotic — সব প্রোডাকশন সার্ভার বন্ধ রাখো", en: "Chaotic — shut down all production servers" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "Complex ডোমেইনে Cause-and-Effect শুধু পরে বোঝা যায়; তাই বড় স্পেক নয়, ছোট ফিচার-ফ্ল্যাগড প্রোব চালাও।",
      en: "In Complex domains, learn empirically via small reversible probes before committing heavy investment.",
    },
    xp: 25,
  },
  {
    id: "ex-sf-wardley-4",
    trackId: 6,
    lessonSlug: "systems-thinking-leverage-cynefin-wardley",
    tier: "Apprentice",
    category: "Systems Thinking",
    mysteryHint: {
      bn: "একটি হেলথটেক টিম গত ৬ মাস ধরে নিজেরাই শূন্য থেকে SMTP ইমেইল সার্ভার ও OAuth2 পাসওয়ার্ড ফ্লো লিখছে!",
      en: "A healthtech team spent 6 months hand-rolling SMTP delivery and an OAuth2 password engine.",
    },
    title: { bn: "Wardley Map অপচয় ধরো", en: "Catch Wardley Commodity Waste" },
    scenario: {
      bn: "Wardley Mapping অনুযায়ী এখানে মূল ভুল কী?",
      en: "What mistake does Wardley Mapping expose immediately?",
    },
    options: [
      { bn: "Commodity ইউটিলিটি (ইমেইল/অথ) নিজে বানিয়ে মূল ডোমেইন ভ্যালুতে সময় নষ্ট করা", en: "Custom-building Commodity utilities instead of investing in differentiating core capabilities" },
      { bn: "নিজস্ব TLS সাইফার না বানানো", en: "Not writing a custom TLS cipher too" },
      { bn: "সার্ভার সংখ্যা দ্বিগুণ না করা", en: "Not doubling server count" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "Genesis/Custom ডিফারেনশিয়েটর নিজে বানাও; Commodity সার্ভিস সবসময় মানসম্মত SaaS/ওপেন-স্ট্যান্ডার্ড থেকে নাও।",
      en: "Buy or reuse proven commodities so scarce engineering effort stays focused on differentiation.",
    },
    xp: 25,
  },
  {
    id: "ex-sf-c4-5",
    trackId: 6,
    lessonSlug: "arch-c4-adr-quanta-fitness-functions",
    tier: "Apprentice",
    category: "System Architecture",
    mysteryHint: {
      bn: "নতুন অনবোর্ডিংয়ের ডায়াগ্রামে একই পাতায় `Customer`, `Kafka Broker` ও `OrderValidator.cs` একসাথে আঁকা!",
      en: "An onboarding diagram draws `Customer`, `Kafka Broker`, and `OrderValidator.cs` side by side.",
    },
    title: { bn: "C4 Abstraction Mismatch", en: "Fix Mixed C4 Zoom Levels" },
    scenario: {
      bn: "Simon Brown-এর C4 Model অনুযায়ী কীভাবে এই ডায়াগ্রাম পরিষ্কার করবে?",
      en: "How does the C4 model untangle this confusing diagram?",
    },
    options: [
      { bn: "আলাদা লেভেলে ভাগ করো: L1 Context (`Customer`), L2 Container (`Kafka`/`API`), L3 Component (`OrderValidator`)", en: "Split into zoom levels: L1 Context (`Customer`), L2 Container (`Kafka`/API), L3 Component (`OrderValidator`)" },
      { bn: "সব ক্লাসের নাম আরও ছোট ফন্টে একই পাতায় বসাও", en: "Shrink the font to fit even more classes on the same page" },
      { bn: "তীরের সব লেবেল মুছে দাও", en: "Remove all arrow protocol labels" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "প্রতিটি C4 ভিউ আলাদা অডিয়েন্স ও জুম লেভেলের জন্য; জুম না মেশালে রিভিউ ও অনবোর্ডিং অনেক দ্রুত হয়।",
      en: "Keeping each C4 diagram at one strict zoom level prevents cognitive overload.",
    },
    xp: 25,
  },
  {
    id: "ex-sf-adr-6",
    trackId: 6,
    lessonSlug: "arch-c4-adr-quanta-fitness-functions",
    tier: "Apprentice",
    category: "System Architecture",
    mysteryHint: {
      bn: "একটি ADR-এ শুধু লেখা: ‘আমরা MongoDB বেছে নিলাম কারণ এটি আধুনিক ও ফাস্ট।’ কোনো ট্রেড-অফ বা বিকল্প নেই!",
      en: "An ADR says: 'We chose MongoDB because it is modern and fast.' Zero rejected options or trade-offs.",
    },
    title: { bn: "দুর্বল ADR রিজেক্ট করো", en: "Spot the Missing ADR Core" },
    scenario: {
      bn: "ভবিষ্যতের ইঞ্জিনিয়ারদের জন্য এই ADR-এ কোন ২টি তথ্য যোগ করা সবচেয়ে জরুরি?",
      en: "Which two missing sections turn this slogan into a real engineering ADR?",
    },
    options: [
      { bn: "Rejected Alternatives (যেমন Postgres) ও Negative Consequences (কোন সীমাবদ্ধতা/কষ্ট মেনে নেওয়া হলো)", en: "Rejected alternatives (e.g. Postgres) and honest negative consequences/revisit triggers" },
      { bn: "কোম্পানির লোগো ও ফন্ট সাইজ", en: "Company logo and font choices" },
      { bn: "ম্যানেজারের প্রিয় কোটেশন", en: "An inspirational quote" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "‘সবকিছুই ট্রেড-অফ’ — কোন বিকল্প বাদ দেওয়া হলো ও কোন ঝুঁকি গ্রহণ করা হলো তা না লিখলে ADR সিদ্ধান্তের স্মৃতি ধরে রাখতে পারে না।",
      en: "ADRs exist to preserve *why* you rejected alternatives and *what* pain you knowingly accepted.",
    },
    xp: 25,
  },

  // ---- PRACTITIONER (6) ----
  {
    id: "ex-sf-conway-7",
    trackId: 6,
    lessonSlug: "systems-thinking-leverage-cynefin-wardley",
    tier: "Practitioner",
    category: "Systems Thinking",
    mysteryHint: {
      bn: "৩টি ‘স্বাধীন’ সার্ভিস একই `orders_core` টেবিলে সরাসরি JOIN করে; ১টি কলাম বদলালেই ৩টি টিম একসাথে ক্র্যাশ করে!",
      en: "Three 'independent' teams query the same raw `orders_core` table; renaming one column crashes all three.",
    },
    title: { bn: "Conway's Law Schema Lock", en: "Break Shared-Table Coupling" },
    scenario: {
      bn: "কোন পরিবর্তনে আসল স্বাধীনতা (Quantum Isolation) ফিরবে?",
      en: "What move restores real team and deployment independence?",
    },
    options: [
      { bn: "Inverse Conway + ডেটা মালিকানা: কেবল ১টি টিম `orders_core`-এর মালিক; বাকি ২টি ভার্সনড API বা Event দিয়ে কথা বলবে", en: "One owning team owns `orders_core`; other teams integrate solely via versioned API/event contracts" },
      { bn: "রিলিজের আগে প্রতি সপ্তাহে ২ ঘণ্টার টেবিল-রিনেম মিটিং", en: "Run a 2-hour weekly column-rename approval meeting" },
      { bn: "একই টেবিলে আরও ৫টি নতুন সার্ভিস JOIN করা", en: "Let 5 more services JOIN the same table" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "শেয়ার্ড ডাটাবেস মানেই ৩টি সার্ভিস আসলে মাত্র ১টি Quantum (Distributed Monolith)। কন্ট্রাক্ট ও ডেটা ওনারশিপ আলাদা করো।",
      en: "Direct cross-service SQL joins turn separate repos into one fragile distributed monolith.",
    },
    xp: 40,
  },
  {
    id: "ex-sf-fitness-8",
    trackId: 6,
    lessonSlug: "arch-c4-adr-quanta-fitness-functions",
    tier: "Practitioner",
    category: "System Architecture",
    mysteryHint: {
      bn: "৬ মাস আগে Clean Architecture সেটআপ হয়েছিল; আজ দেখা যাচ্ছে `Domain` মডিউল সরাসরি `SqlClient` ইমপোর্ট করছে!",
      en: "Six months after adopting Clean Architecture, `Domain` classes now directly import `SqlClient`.",
    },
    title: { bn: "Architecture Drift ঠেকাও", en: "Enforce Architectural Fitness in CI" },
    scenario: {
      bn: "উইকি বা মৌখিক সতর্কবার্তার বদলে কোন স্বয়ংক্রিয় ব্যবস্থা এটি চিরতরে আটকাবে?",
      en: "What automated safeguard stops this layer drift permanently?",
    },
    options: [
      { bn: "Executable CI Fitness Function (যেমন `ArchUnit` / `NetArchTest` / Rust workspace crates) যা অবৈধ ইমপোর্টে PR ফেল করাবে", en: "An executable CI fitness function (`ArchUnit`/`NetArchTest`/crate boundary) failing violating PRs" },
      { bn: "স্ল্যাকে পিন করা PDF গাইড", en: "Pinning a PDF diagram in Slack" },
      { bn: "বছরে একবার আর্কিটেকচার অডিট", en: "An annual manual review meeting" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "ডেডলাইনের চাপে সবাই উইকি ভুলে যায় — লাল CI বিল্ড তাৎক্ষণিকভাবে বাউন্ডারি রক্ষা করে।",
      en: "Automated dependency checks convert slide rules into instant PR guardrails.",
    },
    xp: 40,
  },
  {
    id: "ex-sf-connascence-9",
    trackId: 6,
    lessonSlug: "arch-c4-adr-quanta-fitness-functions",
    tier: "Practitioner",
    category: "System Architecture",
    mysteryHint: {
      bn: "CSV/টাপল দিয়ে `(price, tax, discount)` পাঠানোর পর কলার `tax` আর `discount` উল্টো পাঠাচ্ছে — কম্পাইল পাস, বিল ভুল!",
      en: "A service passes `(price, tax, discount)` positionally; caller swapped `tax` and `discount`, silently misbilling orders.",
    },
    title: { bn: "Connascence of Position বাগ", en: "Upgrade Fragile Positional Coupling" },
    scenario: {
      bn: "এই নীরব ডেটা করাপশন স্থায়ীভাবে সারানোর সঠিক রিফ্যাক্টরিং কোনটি?",
      en: "Which Connascence upgrade eliminates this silent bug?",
    },
    options: [
      { bn: "Connascence of Position → Name/Type: Named Struct/Record/JSON Schema ব্যবহার করো", en: "Upgrade to Connascence of Name/Type using explicit named structs/records or typed schemas" },
      { bn: "আর্গুমেন্টের ওপর কমেন্টে `// be careful` লিখে রাখা", en: "Add a `// be careful` comment" },
      { bn: "আরও ২টি পজিশনাল ফ্লোট আর্গুমেন্ট যোগ করা", en: "Add 2 more positional float parameters" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "শক্তিশালী নামযুক্ত টাইপ কম্পাইল/স্কিমা-লেভেলেই উল্টোপাল্টা অর্ডার ধরে ফেলে।",
      en: "Named fields move error detection from angry customer invoices back to compile/validation time.",
    },
    xp: 40,
  },
  {
    id: "ex-sf-strangler-10",
    trackId: 5,
    lessonSlug: "arch-strangler-cells-shuffle-sharding",
    tier: "Practitioner",
    category: "Evolution & Migration",
    mysteryHint: {
      bn: "Strangler Fig মাইগ্রেশনে অ্যাপ একই রিকোয়েস্টে পুরনো ও নতুন DB-তে ডুয়াল-রাইট করছে — নেটওয়ার্ক ব্লিপে ৩% রেকর্ড মিসম্যাচ!",
      en: "During a Strangler Fig cutover, uncoordinated app dual-writes silently drift 3% of records on transient blips.",
    },
    title: { bn: "Dual-Write ড্রিফট সারাও", en: "Fix Strangler Fig Dual-Write Drift" },
    scenario: {
      bn: "ডেটা হারানো ছাড়া নিরাপদ সিঙ্ক প্যাটার্ন কোনটি?",
      en: "Which pattern guarantees consistent replication during migration?",
    },
    options: [
      { bn: "Single Source of Truth + Transactional Outbox / CDC (Debezium) + Shadow Read ডিফ ভ্যালিডেশন", en: "One source of truth + CDC/Transactional Outbox replication plus shadow read diff checks" },
      { bn: "এরর হলে লগ ডিলিট করে দেওয়া", en: "Ignore failed secondary writes" },
      { bn: "দুই DB-তেই কোনো লক ছাড়া প্যারালাল আপডেট চালানো", en: "Keep uncoordinated parallel writes forever" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "অসমন্বিত Dual Write নিশ্চিতভাবে ডেটা ড্রিফট ঘটায়; সবসময় ১টি অথরিটি থেকে CDC/Outbox দিয়ে সিঙ্ক করো।",
      en: "Uncoordinated dual writes always drift; replicate strictly from one authoritative log.",
    },
    xp: 40,
  },
  {
    id: "ex-sf-stripe-11",
    trackId: 5,
    lessonSlug: "arch-strangler-cells-shuffle-sharding",
    tier: "Practitioner",
    category: "Reliability & APIs",
    mysteryHint: {
      bn: "মোবাইল নেটওয়ার্কে `POST /charge` টাইমআউট হওয়ায় অ্যাপ অটো-রিট্রাই করেছে — কাস্টমারের কার্ড থেকে ২ বার টাকা কেটে গেছে!",
      en: "A mobile `POST /charge` timed out and retried automatically — the customer was billed twice!",
    },
    title: { bn: "Double-Charge Retry ট্র্যাপ", en: "Make Payment Retries Safe" },
    scenario: {
      bn: "Stripe-স্টাইল প্রোডাকশন সমাধান কোনটি?",
      en: "Which Stripe-style defense eliminates duplicate charges on retries?",
    },
    options: [
      { bn: "ক্লায়েন্ট-জেনারেটেড `Idempotency-Key` + সার্ভারে অ্যাটমিক ট্রানজ্যাকশন রেকর্ড ও সেম রেসপন্স রিপ্লে", en: "Client-generated `Idempotency-Key` persisted atomically on the server to replay the original outcome" },
      { bn: "সার্ভার টাইমআউট কমিয়ে ১০০ms করা", en: "Lower server timeout to 100ms" },
      { bn: "ফ্রন্টএন্ডে শুধু বাটন ডিজেবল করা", en: "Disable the checkout button in CSS" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "নেটওয়ার্ক টাইমআউটের মানেই ‘কাজ হয়নি’ নয় — ইডেমপোটেন্সি কী ছাড়া রিট্রাই মানেই ডুপ্লিকেট সাইড-ইফেক্ট!",
      en: "Network timeouts mean outcome unknown; idempotency keys turn blind retries into safe replays.",
    },
    xp: 40,
  },
  {
    id: "ex-sf-postmortem-12",
    trackId: 5,
    lessonSlug: "sysdesign-finops-postmortems-ai-2027",
    tier: "Practitioner",
    category: "SRE Culture",
    mysteryHint: {
      bn: "বড় আউটেজের পোস্টমর্টেমে লেখা হলো: ‘Root Cause: জুনিয়র ইঞ্জিনিয়ার ভুল ড্রপ কমান্ড চালিয়েছে। Action: আরও সতর্ক থাকা।’",
      en: "A postmortem concludes: 'Root cause: junior engineer ran the wrong script. Action: be more careful.'",
    },
    title: { bn: "Blameless Postmortem ফিক্স", en: "Replace Human Blame With Guardrails" },
    scenario: {
      bn: "Google SRE নীতিতে আসল সিস্টেমিক Action Item কোনটি হওয়া উচিত?",
      en: "What concrete systemic fix aligns with Google SRE blameless postmortems?",
    },
    options: [
      { bn: "প্রোড/স্টেজিং ক্লিয়ার সেপারেশন, ড্রাই-রান + টু-ম্যান কনফার্মেশন গেট এবং স্বয়ংক্রিয় ব্যাকআপ রিস্টোর টেস্ট", en: "Distinct prod/staging safeguards, dry-run/confirmation gates, and least-privilege automation" },
      { bn: "জুনিয়রকে সবার সামনে ভর্ৎসনা করা", en: "Publicly reprimand the junior engineer" },
      { bn: "পরের পোস্টমর্টেম বন্ধ করে দেওয়া", en: "Stop writing postmortems altogether" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "মানুষকে দোষ দিলে সত্য লুকানো হয় — সিস্টেমের গার্ডরেইল শক্ত করলে একই ভুল পুরো কোম্পানির জন্য অসম্ভব হয়ে যায়।",
      en: "Human error is a symptom of missing guardrails; fix the system so mistakes cannot wipe production.",
    },
    xp: 40,
  },

  // ---- EXPERT (6) ----
  {
    id: "ex-sf-cell-13",
    trackId: 5,
    lessonSlug: "arch-strangler-cells-shuffle-sharding",
    tier: "Expert",
    category: "Fault Isolation",
    mysteryHint: {
      bn: "১টি বিষাক্ত এন্টারপ্রাইজ টেন্যান্টের ম্যালফর্মড PDF পুরো প্ল্যাটফর্মের ৫০টি ওয়ার্কারকে OOM-ক্র্যাশ লুপে ফেলে দিয়েছে!",
      en: "One tenant's malformed PDF triggers an OOM crash loop across all 50 shared workers globally.",
    },
    title: { bn: "Cell-Based Blast Radius", en: "Contain a Poison-Pill Outage" },
    scenario: {
      bn: "ভবিষ্যতে এই ধরনের ঘটনাকে সর্বোচ্চ `1/N` অংশে আটকে রাখতে সেরা আর্কিটেকচার কোনটি (এবং কোন ভুল রাউটারে করবে না)?",
      en: "How do you cap blast radius at `1/N`, and what mistake would ruin it?",
    },
    options: [
      { bn: "Share-nothing Nটি Cell + পাতলা deterministic Cell Router (কখনো রাউটারে শেয়ার্ড DB লুকআপ বা ভারী লজিক নয়!) + DLQ retry cap", en: "N share-nothing cells behind a thin deterministic Cell Router (no shared DB lookups!) plus bounded DLQ retries" },
      { bn: "১টি বিশাল গ্লোবাল কিউতে আরও ১০০টি পড যোগ করা", en: "Add 100 more workers to the same global queue" },
      { bn: "Cell Router-এর ভেতরেই সব PDF পার্সিং চালানো", en: "Parse PDFs inside the global Cell Router" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "সেল রাউটার পাতলা না হলে সেটাই গ্লোবাল SPOF হয়; আর DLQ ছাড়া বিষাক্ত জব বারবার সুস্থ ওয়ার্কারকে মারে।",
      en: "True cell isolation pairs independent cells with a trivially thin router and strict poison-pill DLQs.",
    },
    xp: 55,
  },
  {
    id: "ex-sf-shuffle-14",
    trackId: 5,
    lessonSlug: "arch-strangler-cells-shuffle-sharding",
    tier: "Expert",
    category: "Fault Isolation",
    mysteryHint: {
      bn: "কোনো বাড়তি সার্ভার না কিনেই `10`টি ওয়ার্কারে `2`টি করে নোড দিয়ে বিষাক্ত টেন্যান্টের প্রভাব কমাতে চাও!",
      en: "Without buying extra servers, assign 2 of 10 workers per tenant via Shuffle Sharding.",
    },
    title: { bn: "Shuffle Sharding ম্যাথ ট্রিয়াজ", en: "Calculate Shuffle-Shard Blast Radius" },
    scenario: {
      bn: "স্ট্যাটিক ২-নোড শার্ড (৫টি শার্ড) বনাম `C(10,2)` Shuffle Sharding-এ ১টি বিষাক্ত টেন্যান্ট তার ২টি নোডই ক্র্যাশ করালে অন্য কত % গ্রাহক পুরোপুরি ডাউন হবে?",
      en: "Compare static 2-node shards vs `C(10,2)` shuffle sharding when 1 poison tenant kills both of its workers:",
    },
    options: [
      { bn: "স্ট্যাটিক: ২০% (`1/5`) বনাম Shuffle Sharding: মাত্র ~২.২% (`1/45`) — ৯× উন্নতি!", en: "Static: 20% (`1/5`) vs Shuffle Sharding: ~2.2% (`1/45`) — 9× smaller worst-case outage!" },
      { bn: "দুটোতেই ১০০% ডাউন হবে", en: "Both lose 100%" },
      { bn: "Shuffle Sharding-এ বেশি সার্ভার লাগে তাই ৫০% ডাউন হবে", en: "Shuffle sharding hits 50%" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "শূন্য হার্ডওয়্যার খরচে কম্বিনেশনাল অ্যাসাইনমেন্ট (`C(10,2) = 45`) নোইজি-নেইবার আঘাত নাটকীয়ভাবে কমিয়ে দেয়।",
      en: "Combinatorial worker subsets shrink complete overlap exponentially at zero extra server cost.",
    },
    xp: 55,
  },
  {
    id: "ex-sf-cf-rate-15",
    trackId: 5,
    lessonSlug: "api-rate-limiter",
    tier: "Expert",
    category: "Edge Scale",
    mysteryHint: {
      bn: "গ্লোবাল API-তে প্রতিটি এজ রিকোয়েস্ট সেন্ট্রাল Redis-এ সিঙ্ক্রোনাসভাবে INCR করায় ল্যাটেন্সি ১২০ms বেড়ে গেছে ও Redis ক্র্যাশ!",
      en: "Global edge nodes synchronously hit one central Redis cluster for rate limits, adding 120ms and causing outages.",
    },
    title: { bn: "Cloudflare-স্টাইল Edge Rate Limit", en: "Decentralize Global Rate Limiting" },
    scenario: {
      bn: "মিলিয়ন ডোমেইন ও হাই-থ্রুপুটে কোন ডিজাইন ল্যাটেন্সি ও অ্যাকুরেসির সেরা ভারসাম্য দেয়?",
      en: "Which design mirrors Cloudflare's global edge rate-limit architecture?",
    },
    options: [
      { bn: "এজ নোডে লোকাল ইন-মেমোরি Sliding Window Counter + অ্যাসিঙ্ক ব্যাচ সিঙ্ক (এবং এন্ডপয়েন্টভেদে Fail-Open/Closed পলিসি)", en: "Local edge in-memory sliding-window counters with async batched sync + explicit fail-open/closed policy" },
      { bn: "সব ট্রাফিক ১টি সিঙ্গেল-AZ Redis নোডে পাঠাতে থাকো", en: "Keep forcing global traffic through one Redis primary" },
      { bn: "সব রেট লিমিট স্থায়ীভাবে বন্ধ করে দাও", en: "Delete rate limiting permanently" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "লোকেল এজ কাউন্টার `<1ms`-এ সিদ্ধান্ত নেয়; হালকা ইভেনচুয়াল সিঙ্ক ল্যাগ মেনে নিলে গ্লোবাল SPOF ও ক্রস-রিজিয়ন RTT দূর হয়।",
      en: "Local counters keep latency sub-millisecond while async batching syncs approximate global totals safely.",
    },
    xp: 55,
  },
  {
    id: "ex-sf-netflix-16",
    trackId: 5,
    lessonSlug: "arch-strangler-cells-shuffle-sharding",
    tier: "Expert",
    category: "Resilience",
    mysteryHint: {
      bn: "মেগা-ইভেন্টে ক্লাস্টার CPU ৯৬% এবং কিউ বাড়ছে; অ্যানালাইটিক্স ও রেকমেন্ডেশন কল কোর প্লেব্যাককে মেরে ফেলছে!",
      en: "During a live event spike, cluster CPU hits 96%; personalization enrichment starves core playback.",
    },
    title: { bn: "Netflix Prioritized Load Shedding", en: "Shed Low-Value Traffic First" },
    scenario: {
      bn: "এই অবস্থায় সিস্টেমকে বাঁচাতে সবচেয়ে কার্যকর ওভারলোড রেসপন্স কী?",
      en: "Which overload control preserves user experience and revenue?",
    },
    options: [
      { bn: "প্রায়োরিটি-ভিত্তিক Load Shedding: নন-ক্রিটিক্যাল রিকোয়েস্ট (রেকমেন্ডেশন/প্রিফেচ) আগেই ড্রপ করে কোর প্লেব্যাক বাঁচিয়ে রাখা", en: "Prioritized load shedding: drop non-critical enrichments early while safeguarding core playback" },
      { bn: "সবার ওপর সমানভাবে র‍্যান্ডম ৫০% এরর ছুড়ে দেওয়া", en: "Randomly reject 50% of all requests regardless of criticality" },
      { bn: "ক্লায়েন্টে ১০× রিট্রাই চালু করা", en: "Enable 10× client retries immediately" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "গ্রেড করা সার্ভিস লেভেল (`CRITICAL` vs `DEGRADABLE`) চরম পিকেও কোর প্রোডাক্টকে সচল রাখে।",
      en: "Graceful degradation drops optional work first so critical revenue flows stay fast and available.",
    },
    xp: 55,
  },
  {
    id: "ex-sf-finops-17",
    trackId: 5,
    lessonSlug: "sysdesign-finops-postmortems-ai-2027",
    tier: "Expert",
    category: "FinOps & Cost",
    mysteryHint: {
      bn: "EC2 ও S3 স্টোরেজ খরচ স্থির, অথচ AWS মাসিক বিল হঠাৎ \$৩৫,০০০ বেড়ে গেছে — প্রতিদিন ৮০ TB ডেটা প্রাইভেট পড থেকে S3-তে যাচ্ছে!",
      en: "EC2 and S3 storage stayed flat, yet the AWS bill jumped \$35k/mo while private pods pushed 80 TB/day to S3.",
    },
    title: { bn: "Silent Cloud Bill ট্রিয়াজ", en: "Diagnose the Hidden \$35k AWS Leak" },
    scenario: {
      bn: "এই অদৃশ্য বিলের মূল উৎস ও দ্রুততম আর্কিটেকচারাল ফিক্স কোনটি?",
      en: "What silent cost trap fired, and how do you eliminate it immediately?",
    },
    options: [
      { bn: "NAT Gateway প্রসেসিং ফি! ফ্রি **S3 Gateway VPC Endpoint** বসিয়ে প্রাইভেট ট্রাফিক NAT এড়িয়ে সরাসরি ব্যাকবোনে পাঠাও", en: "NAT Gateway per-GB tolls — attach a free S3 Gateway VPC Endpoint to bypass NAT completely" },
      { bn: "সব S3 ফাইল RAM-এ ক্যাশ করো", en: "Store all 80 TB in Redis RAM" },
      { bn: "লগ লেভেল আরও বাড়িয়ে TRACE করো", en: "Turn all logs up to TRACE level" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "প্রাইভেট সাবনেটে VPC Gateway Endpoint না থাকলে S3 ট্রাফিকেও NAT Gateway প্রসেসিং ফি গুনতে হয় — ১টি কনফিগ চেঞ্জেই বিশাল বিল সাশ্রয়!",
      en: "Missing S3/DynamoDB VPC Gateway Endpoints quietly funnel massive data volumes through paid NAT Gateways.",
    },
    xp: 55,
  },
  {
    id: "ex-sf-ai-budget-18",
    trackId: 5,
    lessonSlug: "sysdesign-finops-postmortems-ai-2027",
    tier: "Expert",
    category: "2027 AI Systems",
    mysteryHint: {
      bn: "HTTP `100 req/min` রেট লিমিটার থাকার পরও এক রাতে একটি LLM এন্ডপয়েন্টে \$৯,০০০ বিল পুড়ে গেছে ও GPU কিউ জ্যাম!",
      en: "Despite a `100 req/min` rate limit, an LLM chatbot burned \$9,000 overnight and jammed latency.",
    },
    title: { bn: "AI Gateway Token-Budget রানঅ্যাওয়ে", en: "Stop Runaway LLM Token Spend" },
    scenario: {
      bn: "কেন সাধারণ QPS রেট লিমিটার ব্যর্থ হলো এবং কোন ৩টি গার্ডরেইল একসাথে বসাবে?",
      en: "Why did QPS limiting fail, and which 3 AI-gateway defenses fix it?",
    },
    options: [
      { bn: "১টি প্রম্পটে ১ লক্ষ টোকেন ১,০০০× দামি! Fix: Tokens-Per-Minute + ডলার বাজেট ব্রেকার, `max_tokens` ক্যাপ এবং Small→Frontier মডেল রাউটিং + Semantic Cache", en: "100k-token prompts cost 1,000× normal calls. Fix: TPM + USD spend breakers, hard `max_tokens`, and tiered routing + semantic cache" },
      { bn: "DNS TTL কমিয়ে ১ সেকেন্ড করো", en: "Lower DNS TTL to 1s" },
      { bn: "HTTP/1.1 বন্ধ করে TLS 1.2 করো", en: "Downgrade TLS to 1.2" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "AI API-তে প্রতিটি কলের খরচ ও সময় সমান নয় — টোকেন ও ডলার বাজেট ছাড়া রিকোয়েস্ট-কাউন্ট লিমিটার একদম অসহায়।",
      en: "LLM calls have hugely asymmetric cost; govern them with token limits, hard dollar budgets, caching, and tiered routing.",
    },
    xp: 55,
  },
];
