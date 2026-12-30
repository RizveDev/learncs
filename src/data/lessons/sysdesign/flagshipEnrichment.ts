import type { BiText, LessonData, ReadingRef } from "@/types/content";

interface FlagshipEnrichmentEntry {
  interviewProbe: { title: BiText; body: BiText };
  variationTwists: { title: BiText; prompt: BiText }[];
  extraRefs?: ReadingRef[];
}

const t = (bn: string, en: string): BiText => ({ bn, en });

// Verified Online Official Docs & Big-Tech Production Blogs
const REF_FOWLER_CONWAY: ReadingRef = {
  title: "Conway's Law & Team Architecture",
  author: "Martin Fowler",
  section: t("Socio-Technical Boundaries", "Socio-Technical Boundaries"),
  isFree: true,
  url: "https://martinfowler.com/bliki/ConwaysLaw.html",
};

const REF_FOWLER_FITNESS: ReadingRef = {
  title: "Fitness Function-Driven Development",
  author: "Martin Fowler",
  section: t("Evolutionary Architectures", "Evolutionary Architectures"),
  isFree: true,
  url: "https://martinfowler.com/articles/fitness-functions.html",
};

const REF_FOWLER_STRANGLER: ReadingRef = {
  title: "Strangler Fig Application",
  author: "Martin Fowler",
  section: t("Zero-Downtime Migration", "Zero-Downtime Migration"),
  isFree: true,
  url: "https://martinfowler.com/bliki/StranglerFigApplication.html",
};

const REF_C4: ReadingRef = {
  title: "The C4 Model for Visualising Software Architecture",
  author: "Simon Brown",
  section: t("Context, Container, Component & Code", "Context, Container, Component & Code"),
  isFree: true,
  url: "https://c4model.com/",
};

const REF_ADR: ReadingRef = {
  title: "Architectural Decision Records (ADR)",
  author: "adr.github.io",
  section: t("Git-Versioned Decision Logs", "Git-Versioned Decision Logs"),
  isFree: true,
  url: "https://adr.github.io/",
};

const REF_AWS_CELL: ReadingRef = {
  title: "AWS Well-Architected: Cell-Based Architecture",
  author: "AWS",
  section: t("Reducing Scope of Impact", "Reducing Scope of Impact"),
  isFree: true,
  url: "https://docs.aws.amazon.com/wellarchitected/latest/reducing-scope-of-impact-with-cell-based-architecture/welcome.html",
};

const REF_AWS_SHUFFLE: ReadingRef = {
  title: "Workload Isolation Using Shuffle Sharding",
  author: "Colm MacCárthaigh (AWS Builders' Library)",
  section: t("Combinatorial Blast-Radius Isolation", "Combinatorial Blast-Radius Isolation"),
  isFree: true,
  url: "https://aws.amazon.com/builders-library/workload-isolation-using-shuffle-sharding/",
};

const REF_AWS_JITTER: ReadingRef = {
  title: "Timeouts, Retries, and Backoff with Jitter",
  author: "Marc Brooker (AWS Builders' Library)",
  section: t("Preventing Retry Storms", "Preventing Retry Storms"),
  isFree: true,
  url: "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/",
};

const REF_STRIPE_IDEM: ReadingRef = {
  title: "Designing Robust and Predictable APIs with Idempotency",
  author: "Stripe Engineering",
  section: t("Safe Retries & Keys", "Safe Retries & Keys"),
  isFree: true,
  url: "https://stripe.com/blog/idempotency",
};

const REF_STRIPE_RATE: ReadingRef = {
  title: "Scaling Your API with Rate Limiters",
  author: "Stripe Engineering",
  section: t("Token Bucket & Load Shedding", "Token Bucket & Load Shedding"),
  isFree: true,
  url: "https://stripe.com/blog/rate-limiters",
};

const REF_CF_RATE: ReadingRef = {
  title: "How We Built Rate Limiting Capable of Scaling to Millions of Domains",
  author: "Cloudflare Blog",
  section: t("Edge Sliding Window Counters", "Edge Sliding Window Counters"),
  isFree: true,
  url: "https://blog.cloudflare.com/how-we-built-rate-limiting-capable-of-scaling-to-millions-of-domains/",
};

const REF_CF_SAGA: ReadingRef = {
  title: "How We Built Saga Rollbacks for Cloudflare Workflows",
  author: "Cloudflare Blog",
  section: t("Durable Compensations", "Durable Compensations"),
  isFree: true,
  url: "https://blog.cloudflare.com/how-we-built-saga-rollbacks-for-cloudflare-workflows/",
};

const REF_NETFLIX_SHED: ReadingRef = {
  title: "Enhancing Netflix Reliability with Service-Level Prioritized Load Shedding",
  author: "Netflix TechBlog",
  section: t("Graceful Overload Degradation", "Graceful Overload Degradation"),
  isFree: true,
  url: "https://netflixtechblog.com/enhancing-netflix-reliability-with-service-level-prioritized-load-shedding-63640244ba0e",
};

const REF_SRE_PM: ReadingRef = {
  title: "Google SRE Book — Postmortem Culture",
  author: "Google SRE",
  section: t("Blameless Postmortems (Ch. 15)", "Blameless Postmortems (Ch. 15)"),
  isFree: true,
  url: "https://sre.google/sre-book/postmortem-culture/",
};

const REF_SRE_OVERLOAD: ReadingRef = {
  title: "Google SRE Book — Handling Overload",
  author: "Google SRE",
  section: t("Client Throttling & Retry Budgets (Ch. 21)", "Client Throttling & Retry Budgets (Ch. 21)"),
  isFree: true,
  url: "https://sre.google/sre-book/handling-overload/",
};

const REF_PRIMER: ReadingRef = {
  title: "The System Design Primer",
  author: "Donne Martin",
  section: t("Scalability & Trade-off Index", "Scalability & Trade-off Index"),
  isFree: true,
  url: "https://github.com/donnemartin/system-design-primer",
};

const REF_ALGOMASTER: ReadingRef = {
  title: "AlgoMaster System Design Guide",
  author: "Ashish Pratap Singh",
  section: t("Structured Architecture Patterns", "Structured Architecture Patterns"),
  isFree: true,
  url: "https://algomaster.io/",
};

const REF_ROADMAP_SD: ReadingRef = {
  title: "System Design Roadmap",
  author: "roadmap.sh",
  section: t("Interactive Map", "Interactive Map"),
  isFree: true,
  url: "https://roadmap.sh/system-design",
};

const REF_ROADMAP_SA: ReadingRef = {
  title: "Software Design & Architecture Roadmap",
  author: "roadmap.sh",
  section: t("DDD, SOLID & Architecture Patterns", "DDD, SOLID & Architecture Patterns"),
  isFree: true,
  url: "https://roadmap.sh/software-design-architecture",
};

const REF_MICROSERVICES_IO: ReadingRef = {
  title: "Microservices.io Pattern Language",
  author: "Chris Richardson",
  section: t("Saga, Outbox, CQRS & Decomposition", "Saga, Outbox, CQRS & Decomposition"),
  isFree: true,
  url: "https://microservices.io/patterns/index.html",
};

const REF_RAFT: ReadingRef = {
  title: "Raft Consensus Algorithm (Visualized)",
  author: "Diego Ongaro & John Ousterhout",
  section: t("Leader Election & Log Replication", "Leader Election & Log Replication"),
  isFree: true,
  url: "https://raft.github.io/",
};

const REF_UBER_H3: ReadingRef = {
  title: "H3: Uber's Hexagonal Hierarchical Spatial Index",
  author: "Uber Engineering",
  section: t("Marketplace Geospatial Indexing", "Marketplace Geospatial Indexing"),
  isFree: true,
  url: "https://www.uber.com/blog/h3/",
};

const REF_FINOPS: ReadingRef = {
  title: "FinOps Framework — Cloud Cost Optimization",
  author: "FinOps Foundation",
  section: t("Unit Economics & Cost-Aware Architecture", "Unit Economics & Cost-Aware Architecture"),
  isFree: true,
  url: "https://www.finops.org/framework/",
};

// Local EBooks Vault References (Verified present in d:\Personal\EBooks\knowledge-index\catalog.json)
const REF_BOOK_DDIA: ReadingRef = {
  title: "Designing Data-Intensive Applications (Local EBooks Vault)",
  author: "Martin Kleppmann",
  section: t("613 pp — Reliability, Storage, Replication & Consensus", "613 pp — Reliability, Storage, Replication & Consensus"),
  isFree: false,
};

const REF_BOOK_DB_INT: ReadingRef = {
  title: "Database Internals (Local EBooks Vault)",
  author: "Alex Petrov",
  section: t("590 pp — B-Trees, LSM-Trees, WAL & Distributed Consensus", "590 pp — B-Trees, LSM-Trees, WAL & Distributed Consensus"),
  isFree: false,
};

const REF_BOOK_SDI: ReadingRef = {
  title: "System Design Interview: An Insider's Guide, 2e (Local EBooks Vault)",
  author: "Alex Xu",
  section: t("269 pp — Scaling, Rate Limiter, Consistent Hashing & Case Studies", "269 pp — Scaling, Rate Limiter, Consistent Hashing & Case Studies"),
  isFree: false,
};

const REF_BOOK_DDD: ReadingRef = {
  title: "Domain-Driven Design (Local EBooks Vault)",
  author: "Eric Evans",
  section: t("359 pp — Entities, Aggregates & Bounded Contexts", "359 pp — Entities, Aggregates & Bounded Contexts"),
  isFree: false,
};

const REF_BOOK_SIMP: ReadingRef = {
  title: "Code Simplicity (Local EBooks Vault)",
  author: "Max Kanat-Alexander",
  section: t("90 pp — Equation of Software Design & Maintenance Cost", "90 pp — Equation of Software Design & Maintenance Cost"),
  isFree: false,
};

const REF_BOOK_THINK: ReadingRef = {
  title: "Asking the Right Questions, 8e (Local EBooks Vault)",
  author: "Browne & Keeley",
  section: t("226 pp — Critical Thinking & Hidden Assumptions", "226 pp — Critical Thinking & Hidden Assumptions"),
  isFree: false,
};

const ENRICHMENT_MAP: Record<string, FlagshipEnrichmentEntry> = {
  // Tier 0: Systems Thinking
  "system-thinking-tradeoffs": {
    interviewProbe: {
      title: t("Mid → Staff Follow-Up Probe", "Mid → Staff Follow-Up Probe"),
      body: t(
        "**Mid:** CAP ও PACELC-র পার্থক্য বলো। **Senior:** কোন রিট্রাই লুপ সিস্টেমকে সুস্থ করার বদলে DDoS করে ফেলে? **Staff+:** তোমার দলের কোন ফিচারে *PC/EC* (consistency) ছেড়ে *PA/EL* (latency) বেছে নেবে এবং কোন মেট্রিকে সেটা রিভিউ করবে?",
        "**Mid:** Contrast CAP vs PACELC. **Senior:** How do retries amplify outages? **Staff+:** Where would you consciously pick PA/EL over PC/EC, and what SLO proves the trade-off held?",
      ),
    },
    variationTwists: [
      { title: t("Add Feedback Delay", "Add Feedback Delay"), prompt: t("অটো-স্কেলিং ৩ মিনিট দেরিতে চালু হলে কী ধরনের ওভারশুট (oscillation) ঘটে?", "Explain oscillation when autoscaling lags traffic spikes by 3 minutes.") },
      { title: t("Retry Budget Rule", "Add Retry Budget"), prompt: t("প্রতিটি ক্লায়েন্টে ৩ বার রিট্রাই না দিয়ে গ্লোবাল ১০% রিট্রাই বাজেট কীভাবে কাজ করবে?", "Replace fixed 3x retries with a 10% retry budget cap.") },
    ],
    extraRefs: [REF_AWS_JITTER, REF_SRE_OVERLOAD, REF_BOOK_THINK],
  },
  "code-simplicity-design-laws": {
    interviewProbe: {
      title: t("Mid → Staff Follow-Up Probe", "Mid → Staff Follow-Up Probe"),
      body: t(
        "**Mid:** DRY কখন কোডকে উল্টো কঠিন করে ফেলে? **Senior:** ভবিষ্যতের ‘হয়তো লাগবে’ ফিচারের জন্য আজ অ্যাবস্ট্রাকশন বানালে রক্ষণাবেক্ষণ খরচ কীভাবে বাড়ে? **Staff+:** Code Simplicity সমীকরণ দিয়ে একটি ওভার-ইঞ্জিনিয়ারড মাইক্রোসার্ভিস রিজেক্ট করে দেখাও।",
        "**Mid:** When does premature DRY hurt clarity? **Senior:** Quantify the maintenance tax of speculative abstractions. **Staff+:** Reject an over-engineered rewrite using the Equation of Software Design.",
      ),
    },
    variationTwists: [
      { title: t("Rule of Three Check", "Rule of Three Refactor"), prompt: t("একই লজিক ২ জায়গায় থাকলে কপি রাখা নাকি কমন ফাংশন বানানো ভালো — কারণসহ দেখাও।", "Justify keeping 2 small duplicated blocks until a third real case appears.") },
      { title: t("Delete Test", "Measure Cost of Deletion"), prompt: t("একটি নতুন ফিচার যোগ করার আগে জিজ্ঞেস করো: ৬ মাস পর এটা মুছে ফেলতে কয়টি ফাইল বদলাতে হবে?", "Trace how many files must change to delete your proposed abstraction cleanly.") },
    ],
    extraRefs: [REF_ROADMAP_SA, REF_FOWLER_FITNESS, REF_BOOK_SIMP],
  },
  "sysdesign-interview-framework-tradeoffs": {
    interviewProbe: {
      title: t("Mid → Staff Follow-Up Probe", "Mid → Staff Follow-Up Probe"),
      body: t(
        "**Mid:** প্রথম ৫ মিনিটে কোন ৩টি NFR জিজ্ঞেস না করলে ডিজাইন ভুল পথে যায়? **Senior:** ব্যাক-অফ-দ্য-এনভেলপ হিসাব কখন ডিজাইন বদলায় (যেমন ডিস্ক vs RAM)? **Staff+:** ৪৫ মিনিটে পুরো ডায়াগ্রামের বদলে কোন ২টি বটলনেক ডিপ-ডাইভ করলে সর্বোচ্চ সিগন্যাল মেলে?",
        "**Mid:** Which 3 NFRs reshape architecture in minute 5? **Senior:** Give a math result that flips storage from Postgres to Redis/S3. **Staff+:** Which 2 deep-dives yield maximum Senior/Staff signal in 45 minutes?",
      ),
    },
    variationTwists: [
      { title: t("10x Spike Twist", "10x Read/Write Flip"), prompt: t("যদি রিড-হেভি (100:1) সিস্টেমটি হঠাৎ রাইট-হেভি (1:10) হয়ে যায়, কোন ২টি লেয়ার প্রথম বদলাবে?", "Flip the workload from 100:1 read-heavy to 1:10 write-heavy — what breaks first?") },
      { title: t("Budget Half Twist", "Cut Infra Budget 50%"), prompt: t("বাজেট অর্ধেক করে দিলে কোন প্রিমিয়াম SLA আগে ছাড়বে?", "Which non-critical requirement relaxes first if monthly budget drops 50%?") },
    ],
    extraRefs: [REF_PRIMER, REF_ALGOMASTER, REF_ROADMAP_SD, REF_BOOK_SDI],
  },

  // Tier 1: Architecture Blueprint & DDD
  "system-architecture-solid-ddd": {
    interviewProbe: {
      title: t("Mid → Staff Follow-Up Probe", "Mid → Staff Follow-Up Probe"),
      body: t(
        "**Mid:** Clean Architecture আর Layered Architecture-এ ডিপেন্ডেন্সির তীর কোন দিকে ঘুরে? **Senior:** ছোট CRUD অ্যাপে Hexagonal কখন ওভারকিল হয়? **Staff+:** Modular Monolith ভেঙে আলাদা মাইক্রোসার্ভিস বের করার ৩টি বাস্তব শর্ত বলো।",
        "**Mid:** Which direction do dependencies point in Clean/Hexagonal? **Senior:** When is Ports & Adapters pure boilerplate? **Staff+:** Name 3 concrete triggers to extract a module into its own deployable service.",
      ),
    },
    variationTwists: [
      { title: t("Swap DB Adapter", "Swap Postgres → SQLite"), prompt: t("ডোমেইন কোডের ১ লাইনও না ছুঁয়ে ডেটাবেস অ্যাডাপ্টার কীভাবে বদলাবে দেখাও।", "Prove domain rules stay untouched when swapping persistence adapters.") },
      { title: t("Enforce With CI", "Add Fitness Check"), prompt: t("একটি স্বয়ংক্রিয় টেস্ট লেখার ধারণা দাও যা `Domain → Infra` ইমপোর্ট আটকাবে।", "Specify a CI architecture rule preventing domain-to-infra imports.") },
    ],
    extraRefs: [REF_C4, REF_ADR, REF_FOWLER_FITNESS, REF_ROADMAP_SA, REF_BOOK_DDD],
  },
  "ddd-tactical-entities-aggregates": {
    interviewProbe: {
      title: t("Mid → Staff Follow-Up Probe", "Mid → Staff Follow-Up Probe"),
      body: t(
        "**Mid:** Entity বনাম Value Object-এর আসল পার্থক্য কী? **Senior:** একটি বিশাল `Order` Aggregate-এ ১,০০০ লাইন আইটেম রাখলে কী কনকারেন্সি সমস্যা হয়? **Staff+:** ক্রস-অ্যাগ্রিগেট ইনভ্যারিয়েন্ট স্ট্রংলি কনসিস্টেন্ট না রেখে Eventual Consistency ও Domain Events দিয়ে কীভাবে সারাবে?",
        "**Mid:** Entity vs Value Object equality? **Senior:** Why do bloated Aggregates cause optimistic-lock contention? **Staff+:** Split one giant Aggregate into two coordinated via Domain Events without 2PC.",
      ),
    },
    variationTwists: [
      { title: t("Aggregate Split", "Shrink Lock Contention"), prompt: t("একই Aggregate-এ ৫০ জন ইউজার একসাথে লিখলে লক কনটেনশন কমাতে বাউন্ডারি কোথায় কাটবে?", "Redraw the Aggregate boundary so concurrent buyers stop colliding on one version row.") },
      { title: t("Money Value Object", "Immutable Money Type"), prompt: t("ফ্লোট নয়, `Money(amount_minor, currency)` Value Object বানালে কোন ২টি বাগ স্থায়ীভাবে মরবে?", "Model currency safely so USD and BDT can never silently add together.") },
    ],
    extraRefs: [REF_MICROSERVICES_IO, REF_ROADMAP_SA, REF_BOOK_DDD],
  },
  "ddd-strategic-bounded-contexts": {
    interviewProbe: {
      title: t("Mid → Staff Follow-Up Probe", "Mid → Staff Follow-Up Probe"),
      body: t(
        "**Mid:** দুটো Bounded Context-এ একই শব্দ (`Customer` বা `Order`) ভিন্ন অর্থ রাখতে পারে কেন? **Senior:** লিগ্যাসি API-র সাথে Anti-Corruption Layer (ACL) না রাখলে কী ঘটে? **Staff+:** Context Map-এ Customer-Supplier বনাম Conformist বনাম Published Language কখন বেছে নেবে?",
        "**Mid:** Why can `Product` mean two different things in Catalog vs Shipping? **Senior:** What breaks without an Anti-Corruption Layer over a legacy API? **Staff+:** Match Context Map relationships to actual org power dynamics.",
      ),
    },
    variationTwists: [
      { title: t("Conway Audit", "Overlay Team Chart"), prompt: t("তোমার Context Map-এর ওপরে টিমের অর্গ-চার্ট বসালে কোথায় ক্রস-টিম বটলনেক দেখা যাচ্ছে?", "Map team ownership directly onto bounded contexts to expose handoff pain.") },
      { title: t("ACL Translation", "Quarantine Legacy Schema"), prompt: t("পুরনো ERP সিস্টেমের অদ্ভুত ফিল্ড নামগুলো (`CUST_FLG_09`) ACL দিয়ে ডোমেইনের বাইরে রাখো।", "Sketch an ACL translator shielding core domain types from legacy field names.") },
    ],
    extraRefs: [REF_FOWLER_CONWAY, REF_C4, REF_ROADMAP_SA, REF_BOOK_DDD],
  },
  "dotnet-aspnetcore-di": {
    interviewProbe: {
      title: t("Mid → Staff Follow-Up Probe", "Mid → Staff Follow-Up Probe"),
      body: t(
        "**Mid:** Singleton-এর ভেতরে Scoped `DbContext` ইনজেক্ট করলে কী হয়? **Senior:** `IDisposable` Transient রেজোলিউশনে মেমোরি লিক কীভাবে ঘটে? **Staff+:** প্রোডাকশনে `ValidateOnBuild`/`ValidateScopes` বন্ধ রাখলে কোন সাইলেন্ট ক্র্যাশ ঘুমিয়ে থাকে?",
        "**Mid:** Why does capturing a Scoped `DbContext` inside a Singleton break concurrency? **Senior:** How do undisposed Transient services leak memory? **Staff+:** Enforce DI graph validation strictly in CI/staging startup.",
      ),
    },
    variationTwists: [
      { title: t("Background Worker Scope", "Add `IServiceScopeFactory`"), prompt: t("একটি `BackgroundService`-এ নিরাপদে Scoped রিপোজিটরি ব্যবহারের সঠিক প্যাটার্ন দেখাও।", "Use `IServiceScopeFactory` inside a long-lived worker loop safely.") },
      { title: t("Keyed Adapter Swap", "Multi-Tenant Strategy"), prompt: t("একই ইন্টারফেসের ২টি পেমেন্ট গেটওয়ে (Stripe ও bKash) Keyed DI দিয়ে কীভাবে সুইচ করবে?", "Resolve payment providers dynamically per tenant without service-locator antipatterns.") },
    ],
    extraRefs: [REF_ADR, REF_FOWLER_FITNESS],
  },

  // Tier 2: Core Traffic, Protocols & Real-Time
  "sysdesign-core-metrics-lb-ha": {
    interviewProbe: {
      title: t("Mid → Staff Follow-Up Probe", "Mid → Staff Follow-Up Probe"),
      body: t(
        "**Mid:** Average ল্যাটেন্সি ভালো হলেও P99 খারাপ কেন হয়? **Senior:** L4 বনাম L7 Load Balancer-এর কোন ক্ষেত্রে HTTP/2 keep-alive আনব্যালেন্সিং ঘটায়? **Staff+:** Active-Passive বনাম Active-Active মাল্টি-AZ ফেইলওভারে RTO/RPO কীভাবে হিসাব করবে?",
        "**Mid:** Why can mean latency look great while P99 destroys UX? **Senior:** How does HTTP/2 multiplexing defeat naive L4 connection balancing? **Staff+:** Calculate failover capacity headroom so losing 1 of 3 AZs doesn't cascade the other 2.",
      ),
    },
    variationTwists: [
      { title: t("N+1 Capacity Math", "Lose 1 AZ Under Peak"), prompt: t("৩টি AZ-এর ১টি হঠাৎ ডাউন হলে বাকি ২টিতে CPU সর্বোচ্চ কত রাখতে হবে যাতে সিস্টেম না ভেঙে পড়ে?", "Size baseline utilization so surviving AZs absorb 50% surge safely.") },
      { title: t("Fan-Out Tail Math", "30-Service Fan-Out"), prompt: t("৩০টি প্যারালাল কলের প্রতিটির P99 = 400ms হলে পুরো পেজের অন্তত ১টি কল ধীর হওয়ার সম্ভাবনা কত?", "Compute overall tail hit probability across 30 parallel RPC calls.") },
    ],
    extraRefs: [REF_NETFLIX_SHED, REF_SRE_OVERLOAD, REF_PRIMER],
  },
  "sysdesign-scale-zero-to-millions": {
    interviewProbe: {
      title: t("Mid → Staff Follow-Up Probe", "Mid → Staff Follow-Up Probe"),
      body: t(
        "**Mid:** রিড রেপ্লিকা অ্যাড করার পরও ইউজার নিজের নতুন পোস্ট দেখতে না পেলে কী ঘটেছে? **Senior:** কখন একটি সিঙ্গেল Postgres নোড ছেড়ে শার্ডিংয়ে যাওয়া উচিত (এবং কখন উচিত নয়!)? **Staff+:** ১০M DAU-এর জন্য DNS → CDN → LB → Stateless App → Cache → DB-এর প্রতিটি স্তরের SPOF তালিকা দাও।",
        "**Mid:** Why can a user not see their own post immediately after adding read replicas? **Senior:** Name 3 optimizations to exhaust before painful DB sharding. **Staff+:** Eliminate every single point of failure across all 6 scaling tiers.",
      ),
    },
    variationTwists: [
      { title: t("Read-Your-Writes", "Fix Replica Lag UX"), prompt: t("রেপ্লিকা ল্যাগ ২ সেকেন্ড থাকলেও একজন ইউজারকে তার নিজের আপডেট সাথে সাথে দেখানোর কৌশল দাও।", "Guarantee read-your-own-writes while routing bulk reads to replicas.") },
      { title: t("Early Sharding Trap", "Delay Sharding Safely"), prompt: t("শার্ডিংয়ের আগে ভার্টিক্যাল স্কেল, ইনডেক্স, ক্যাশ ও রিড রেপ্লিকা দিয়ে কতদূর যাওয়া যায় হিসাব করো।", "List 4 lower-complexity steps before accepting cross-shard query pain.") },
    ],
    extraRefs: [REF_PRIMER, REF_ROADMAP_SD, REF_BOOK_SDI],
  },
  "ipv4-tcp-tls-handshake": {
    interviewProbe: {
      title: t("Mid → Staff Follow-Up Probe", "Mid → Staff Follow-Up Probe"),
      body: t(
        "**Mid:** TLS 1.3 কীভাবে হ্যান্ডশেক ল্যাটেন্সি ১-RTT-তে নামিয়ে আনে? **Senior:** TCP Head-of-Line (HoL) blocking-এর কারণে HTTP/2 লসি মোবাইলে ধীর কেন হয়? **Staff+:** `TIME_WAIT` পোর্ট নিঃশেষ (ephemeral port exhaustion) হলে উচ্চ-QPS রিভার্স প্রক্সি কীভাবে টিউন করবে?",
        "**Mid:** How does TLS 1.3 cut handshake round trips? **Senior:** Why does 1% packet loss hurt HTTP/2 more than HTTP/3 (QUIC)? **Staff+:** Solve ephemeral port exhaustion at 50k outbound connections/sec.",
      ),
    },
    variationTwists: [
      { title: t("Keep-Alive Pooling", "Eliminate Cold Handshakes"), prompt: t("প্রতি রিকোয়েস্টে নতুন TLS হ্যান্ডশেক হলে P99-এ কত ms বাড়তি যোগ হবে?", "Quantify tail latency savings from persistent connection pooling across regions.") },
      { title: t("0-RTT Replay Risk", "Spot TLS 1.3 0-RTT Hazard"), prompt: t("কোন ধরনের HTTP মেথডে (`GET` vs `POST /pay`) TLS 1.3 0-RTT চালু করা বিপজ্জনক?", "Explain why non-idempotent POST requests must never be sent in TLS 0-RTT.") },
    ],
    extraRefs: [REF_STRIPE_IDEM, REF_PRIMER],
  },
  "backend-rest-grpc-graphql": {
    interviewProbe: {
      title: t("Mid → Staff Follow-Up Probe", "Mid → Staff Follow-Up Probe"),
      body: t(
        "**Mid:** পাবলিক ব্রাউজার API-র জন্য REST ও ইন্টারনাল মাইক্রোসার্ভিসে gRPC কেন জেতে? **Senior:** GraphQL-এ `N+1` ও গভীর নেস্টেড কুয়েরি DoS কীভাবে আটকাবে? **Staff+:** ব্রেকিং API চেঞ্জ ছাড়া ৫০০ ক্লায়েন্ট মাইগ্রেট করতে তোমার ভার্সনিং ও ডেপ্রিকেশন কৌশল কী?",
        "**Mid:** REST for public edge vs gRPC for east-west RPCs? **Senior:** Stop GraphQL nested-query DoS and resolver N+1 storms. **Staff+:** Evolve protobuf/REST contracts with zero coordinated lock-step deploys.",
      ),
    },
    variationTwists: [
      { title: t("Idempotency Key", "Safe POST Retries"), prompt: t("পেমেন্ট REST POST-এ `Idempotency-Key` হেডার রাখলে নেটওয়ার্ক টাইমআউটের পরে কী ঘটবে?", "Trace duplicate POST retry handling with persisted idempotency keys.") },
      { title: t("Payload Budget", "Bound GraphQL Cost"), prompt: t("Query depth নয়, **Query Cost Score** দিয়ে একটি অ্যাবিউজিভ GraphQL রিকোয়েস্ট আটকাও।", "Reject expensive GraphQL queries using complexity weights instead of simple depth.") },
    ],
    extraRefs: [REF_STRIPE_IDEM, REF_ALGOMASTER],
  },
  "backend-oauth2-oidc-jwt-sessions": {
    interviewProbe: {
      title: t("Mid → Staff Follow-Up Probe", "Mid → Staff Follow-Up Probe"),
      body: t(
        "**Mid:** OAuth2 (Authorization) ও OIDC (Authentication)-এর মূল পার্থক্য? **Senior:** JWT স্ট্যাটলেস হলে একজন চুরি যাওয়া সেশন বা চাকরিচ্যুত কর্মীর অ্যাক্সেস ৫ সেকেন্ডে কীভাবে বাতিল করবে? **Staff+:** SPA-তে `localStorage`-এ JWT রাখার ঝুঁকি বনাম BFF + `HttpOnly; SameSite` কুকির নিরাপত্তা বিশ্লেষণ করো।",
        "**Mid:** Authentication (OIDC) vs Authorization (OAuth2)? **Senior:** How do you revoke a compromised stateless JWT immediately? **Staff+:** Defend BFF + HttpOnly cookie sessions over `localStorage` tokens for high-value web apps.",
      ),
    },
    variationTwists: [
      { title: t("Refresh Reuse Attack", "Detect Stolen Refresh Token"), prompt: t("একই রোটেটেড রিফ্রেশ টোকেন দ্বিতীয়বার ব্যবহৃত হলে পুরো টোকেন ফ্যামিলি বাতিল করার ফ্লো দেখাও।", "Revoke the entire session family when refresh-token reuse is detected.") },
      { title: t("Key Rotation", "Zero-Downtime JWKS Roll"), prompt: t("JWKS সিগনিং কী রোটেট করার সময় চলমান সব ভ্যালিড ইউজারকে লগআউট না করে কীভাবে সুইচ করবে?", "Support overlapping `kid` keys during graceful JWKS rotation.") },
    ],
    extraRefs: [REF_ADR],
  },
  "sysdesign-realtime-polling-sse-ws-webrtc": {
    interviewProbe: {
      title: t("Mid → Staff Follow-Up Probe", "Mid → Staff Follow-Up Probe"),
      body: t(
        "**Mid:** LLM টোকেন স্ট্রিমিংয়ে WebSocket-এর বদলে SSE কেন সহজ? **Senior:** ১ লাখ কানেক্টেড WebSocket ক্লায়েন্ট থাকা অবস্থায় ১টি গেটওয়ে পড রিস্টার্ট হলে থান্ডারিং হার্ড কীভাবে থামাবে? **Staff+:** চ্যাট/নোটিফিকেশনে ডিসকানেক্ট হওয়া সময়ের মিসড মেসেজগুলো কীভাবে গ্যাপ-ফ্রি ডেলিভার করবে?",
        "**Mid:** Why is SSE simpler than WebSocket for unidirectional LLM streams? **Senior:** Prevent reconnect thundering herds when a WS gateway pod drains. **Staff+:** Replay missed events cleanly after transient disconnects using cursor IDs.",
      ),
    },
    variationTwists: [
      { title: t("Graceful WS Drain", "Staggered Reconnect Jitter"), prompt: t("ডিপ্লয়ের সময় ১০০k সকেট একসাথে ডিসকানেক্ট না করে ৩০ সেকেন্ডে ধীরে ধীরে রিকানেক্ট করাও।", "Drain connections gradually with client-side random jittered backoff.") },
      { title: t("Webhook Signature", "Harden Outbound Webhooks"), prompt: t("ওয়েবহুকে HMAC সিগনেচার ও টাইমস্ট্যাম্প চেক না করলে কী রিপ্লে অ্যাটাক সম্ভব?", "Add HMAC + timestamp skew checks plus retry/DLQ backoff to webhooks.") },
    ],
    extraRefs: [REF_AWS_JITTER, REF_STRIPE_IDEM],
  },

  // Tier 3: Storage, Caching, Rate Limiting & Queues
  "sysdesign-specialized-dbs-storage-cdn": {
    interviewProbe: {
      title: t("Mid → Staff Follow-Up Probe", "Mid → Staff Follow-Up Probe"),
      body: t(
        "**Mid:** কখন Write-Back ক্যাশ ভয়ঙ্কর ডেটা-লস ঘটায়? **Senior:** S3-তে বিশাল ভিডিও বা ফাইল API সার্ভার দিয়ে প্রক্সি না করে Pre-Signed URL কেন বাধ্যতামূলক? **Staff+:** পলিস্টার্ট ডেটা স্টোরেজের ক্ষেত্রে ‘Polyglot Persistence’ অপারেশনাল খরচ ও সুবিধা কীভাবে ভারসাম্য করবে?",
        "**Mid:** Where is Write-Back caching strictly forbidden? **Senior:** Explain why streaming S3 uploads through API pods kills throughput. **Staff+:** Balance polyglot DB fit against operational burden (backups, patching, on-call).",
      ),
    },
    variationTwists: [
      { title: t("Tier Cold Storage", "Cut S3 Costs 70%"), prompt: t("৯০ দিন পর ব্যবহার না হওয়া লগ ও ব্যাকআপ অটোমেটিক Glacier/IA-তে সরানোর লাইফসাইকেল রুল বানাও।", "Design lifecycle tiering across hot, infrequent-access, and cold archive tiers.") },
      { title: t("CDN Cache Bust", "Stale Private Response Trap"), prompt: t("ইউজার-স্পেসিফিক JSON ভুল করে CDN-এ ক্যাশ হলে কীভাবে প্রাইভেসি লিক হয় ও তা ঠেকাবে কীভাবে?", "Use `Cache-Control: private, no-store` strictly on authenticated payloads.") },
    ],
    extraRefs: [REF_FINOPS, REF_BOOK_DDIA],
  },
  "backend-redis-caching-stampede": {
    interviewProbe: {
      title: t("Mid → Staff Follow-Up Probe", "Mid → Staff Follow-Up Probe"),
      body: t(
        "**Mid:** Cache Penetration (না থাকা ID বারবার খোঁজা) বনাম Cache Stampede (হট কী এক্সপায়ার)? **Senior:** Distributed Mutex, Probabilistic Early Expiration (XFetch) ও Request Coalescing (`singleflight`)-এর ট্রেড-অফ বলো। **Staff+:** Redis পুরো ডাউন হলেও Postgres যেন সাথে সাথে ১০০% CPU-তে ক্র্যাশ না করে — কী সার্কিট ব্রেকার বসাবে?",
        "**Mid:** Cache penetration vs cache stampede vs cache avalanche? **Senior:** Compare `singleflight`, distributed lock, and probabilistic early refresh. **Staff+:** Keep Postgres alive when an entire Redis cluster disappears during peak traffic.",
      ),
    },
    variationTwists: [
      { title: t("Null Caching + Bloom", "Stop Missing-Key Floods"), prompt: t("একজন বট ১ মিলিয়ন ভুয়া `user_id` পাঠালে Redis মিস হয়ে DB-তে আঘাত করা কীভাবে থামাবে?", "Combine short-TTL negative caching with a Bloom filter gate.") },
      { title: t("TTL Jitter", "Kill Cache Avalanche"), prompt: t("রাত ১২টায় ১০ লাখ কী একসাথে এক্সপায়ার হওয়া ঠেকাতে TTL ফর্মুলা লেখো।", "Add `±15%` random jitter to every cached TTL.") },
    ],
    extraRefs: [REF_AWS_JITTER, REF_NETFLIX_SHED],
  },
  "btree-vs-lsm-wal": {
    interviewProbe: {
      title: t("Mid → Staff Follow-Up Probe", "Mid → Staff Follow-Up Probe"),
      body: t(
        "**Mid:** রাইট-হেভি ওয়ার্কলোডে LSM-Tree কেন B-Tree-র চেয়ে দ্রুত? **Senior:** LSM-এ Write Stall ও Compaction Spike প্রোডাকশন P99 কীভাবে ধসিয়ে দেয়? **Staff+:** Read Amplification, Write Amplification ও Space Amplification — RUM কনজেকচার দিয়ে ব্যাখ্যা করো।",
        "**Mid:** Why do sequential SSTable flushes beat random B-Tree page writes? **Senior:** Diagnose production write stalls caused by lagging LSM compaction. **Staff+:** Trade off Read, Write, and Space amplification (pair with War-Room `lsm-compaction-write-stall`).",
      ),
    },
    variationTwists: [
      { title: t("Tombstone Trap", "Fix Slow Deletes"), prompt: t("LSM-এ লাখ লাখ রো ডিলিট করার পরও `SELECT` ধীর হয়ে যায় কেন? (Tombstone scan!)", "Explain why heavy deletes degrade LSM point/range reads until compaction clears tombstones.") },
      { title: t("Fsync Crash Test", "Power-Cut Durability"), prompt: t("OS `write()` সফল কিন্তু `fsync()`-এর আগে বিদ্যুৎ গেলে WAL-এ কী ক্ষতি হতে পারে?", "Trace torn-page vs WAL-checksum recovery after sudden power loss.") },
    ],
    extraRefs: [REF_BOOK_DB_INT, REF_BOOK_DDIA, REF_PRIMER],
  },
  "consistent-hashing-ring": {
    interviewProbe: {
      title: t("Mid → Staff Follow-Up Probe", "Mid → Staff Follow-Up Probe"),
      body: t(
        "**Mid:** সাধারণ `hash(key) % N`-এর তুলনায় Consistent Hashing রিংয়ে নোড যোগ করলে কত অংশ ডেটা সরে? **Senior:** Virtual Nodes (vnodes) ছাড়া ক্লাস্টারে ডেটা ও CPU স্কিউ হয় কেন? **Staff+:** ১টি সেলিব্রিটি হট-কী (Taylor Swift/World Cup) রিংয়ের ১টি শার্ড পুড়িয়ে ফেললে Consistent Hashing একা বাঁচাতে পারে না কেন? (পড়ো War-Room `consistent-hash-hotkey-cascade`!)",
        "**Mid:** How many keys move on `hash % N` vs consistent hashing when scaling `N → N+1`? **Senior:** Why are virtual nodes essential for even load? **Staff+:** Defend against one celebrity hot-key that defeats consistent hashing completely.",
      ),
    },
    variationTwists: [
      { title: t("Bounded Load", "Cap Hot-Node Spillover"), prompt: t("একটি নোডের লোড গড় লোডের `1.25×` পার হলে পরের নোডে রাউট করার ধারণা দেখাও।", "Apply consistent hashing with bounded loads to prevent single-node overload.") },
      { title: t("Key Salting", "Split One Hot Key"), prompt: t("হট কাউন্টার কী `post:99` কে ১০টি সাব-কী (`post:99#0..9`)-এ ভাগ করে রিড/রাইট ব্যালেন্স করো।", "Shard a single celebrity hot key with suffix salting and async roll-up.") },
    ],
    extraRefs: [REF_AWS_SHUFFLE, REF_BOOK_SDI, REF_BOOK_DDIA, REF_PRIMER],
  },
  "pg-indexes-gin-gist-brin-skipscan": {
    interviewProbe: {
      title: t("Mid → Staff Follow-Up Probe", "Mid → Staff Follow-Up Probe"),
      body: t(
        "**Mid:** JSONB বা ফুল-টেক্সট সার্চে B-Tree-র বদলে GIN কেন? **Senior:** BRIN ইনডেক্স কখন B-Tree-র চেয়ে ১০০× ছোট ও দ্রুত হয় (এবং কখন পুরোপুরি ব্যর্থ হয়!)? **Staff+:** প্রোডাকশনে `CREATE INDEX` (lock!) বনাম `CREATE INDEX CONCURRENTLY`-র ট্রেড-অফ ও ফেইলড ইনভ্যালিড ইনডেক্স ক্লিনআপ বলো।",
        "**Mid:** Why GIN over B-Tree for JSONB containment? **Senior:** When does BRIN beat B-Tree by 100× in size — and when does random row correlation destroy it? **Staff+:** Zero-downtime index builds with `CONCURRENTLY` and recovery from invalid indexes.",
      ),
    },
    variationTwists: [
      { title: t("Composite Order", "Fix Leading-Column Miss"), prompt: t("`(tenant_id, created_at)` ইনডেক্স থাকা সত্ত্বেও শুধু `WHERE created_at > ...` কুয়েরি ধীর হলে কীভাবে ঠিক করবে?", "Explain leading-column selectivity and partial index wins for multi-tenant tables.") },
      { title: t("Write Tax Audit", "Prune Unused Indexes"), prompt: t("একটি টেবিলে ১৮টি ইনডেক্স থাকলে `INSERT/UPDATE` থ্রুপুট ও HOT-update কীভাবে ক্ষতিগ্রস্ত হয়?", "Audit and drop unused indexes that punish write amplification and block HOT updates.") },
    ],
    extraRefs: [REF_BOOK_DB_INT],
  },
  "api-rate-limiter": {
    interviewProbe: {
      title: t("Mid → Staff Follow-Up Probe", "Mid → Staff Follow-Up Probe"),
      body: t(
        "**Mid:** Fixed Window-এর বাউন্ডারি বার্স্ট ট্র্যাপ কী এবং Sliding Window/Token Bucket কীভাবে তা সারায়? **Senior:** ১০টি API গেটওয়ে নোডের মাঝে Redis INCR রেস কন্ডিশন কীভাবে Lua স্ক্রিপ্ট দিয়ে অ্যাটমিক করবে? **Staff+:** গ্লোবাল রেট লিমিটার নিজেই ল্যাটেন্সি বটলনেক বা SPOF হলে Cloudflare-স্টাইল লোকাল মেমোরি + ইভেনচুয়াল সিঙ্ক ও Fail-Open/Fail-Closed সিদ্ধান্ত কীভাবে নেবে?",
        "**Mid:** Fixed Window boundary burst vs Token Bucket vs Sliding Window Counter? **Senior:** Fix distributed check-then-increment races atomically with Redis Lua. **Staff+:** Decide fail-open vs fail-closed and local-edge counting when central Redis lags (Cloudflare/Stripe pattern).",
      ),
    },
    variationTwists: [
      { title: t("Fail-Open vs Closed", "Pick Outage Mode"), prompt: t("পেমেন্ট লিমিটার বনাম নিউজফিড লিমিটারে Redis ডাউন হলে কোনটা Fail-Open আর কোনটা Fail-Closed হবে?", "Contrast fail-open (availability) vs fail-closed (abuse/security) per endpoint risk.") },
      { title: t("Retry-After Header", "Polite Backpressure"), prompt: t("`429 Too Many Requests`-এর সাথে `Retry-After` + jitter না দিলে ক্লায়েন্ট কী করবে?", "Prevent synchronized retry waves after returning HTTP 429.") },
    ],
    extraRefs: [REF_STRIPE_RATE, REF_CF_RATE, REF_BOOK_SDI],
  },
  "sysdesign-async-queues-kafka-rabbitmq": {
    interviewProbe: {
      title: t("Mid → Staff Follow-Up Probe", "Mid → Staff Follow-Up Probe"),
      body: t(
        "**Mid:** RabbitMQ (smart broker/dumb consumer) বনাম Kafka (dumb broker/append-only log)? **Senior:** Kafka-তে ৩টি পার্টিশনে ৮টি কনজিউমার চালালে কী হয়? **Staff+:** ১টি ‘Poison Pill’ মেসেজ বারবার ক্র্যাশ করে কনজিউমার ল্যাগ ১ কোটিতে তুললে Retry Topic + DLQ + Idempotent Sink কীভাবে ডিজাইন করবে?",
        "**Mid:** Push queue (RabbitMQ) vs durable commit log (Kafka)? **Senior:** Why does partition count cap consumer-group parallelism? **Staff+:** Isolate poison pills with non-blocking retry topics, DLQ alerts, and idempotent sinks.",
      ),
    },
    variationTwists: [
      { title: t("Ordering vs Scale", "Hot Partition Fix"), prompt: t("একই `tenant_id` দিয়ে সব মেসেজ পার্টিশন করলে অর্ডারিং থাকে কিন্তু ১টি পার্টিশন গরম হয় — কীভাবে ব্যালেন্স করবে?", "Trade off strict global ordering against hot-partition throughput.") },
      { title: t("Rebalance Storm", "Stop Stop-The-World"), prompt: t("ধীর কনজিউমারের কারণে `max.poll.interval.ms` পার হলে রি-ব্যালেন্স স্টর্ম কীভাবে থামাবে?", "Decouple long work from poll loops and enable cooperative sticky assignment.") },
    ],
    extraRefs: [REF_BOOK_DDIA, REF_ALGOMASTER],
  },

  // Tier 4: Distributed Reliability & Contention
  "locks-deadlock-event-loop": {
    interviewProbe: {
      title: t("Mid → Staff Follow-Up Probe", "Mid → Staff Follow-Up Probe"),
      body: t(
        "**Mid:** Deadlock-এর ৪টি Coffman শর্তের কোন ১টি ভাঙা বাস্তবে সবচেয়ে সহজ? **Senior:** Node.js/asyncio সিঙ্গেল-থ্রেড ইভেন্ট লুপে ১টি CPU-হেভি JSON পার্স বা sync I/O সবার P99 ধ্বংস করে কেন? **Staff+:** হাই-কনটেনশন গ্লোবাল মিউটেক্সের বদলে Lock Striping, Actor/Channel বা Lock-Free ডিজাইন কখন নেবে?",
        "**Mid:** Which Coffman condition is cheapest to break globally (lock ordering)? **Senior:** Why does one synchronous loop starve 5,000 concurrent async users? **Staff+:** Replace coarse global locks with sharded/striped locks or message-passing actors.",
      ),
    },
    variationTwists: [
      { title: t("Lock Timeout", "Turn Deadlock → Retry"), prompt: t("লক অর্ডারিং অসম্ভব হলে `try_lock` টাইমআউট + র্যান্ডম ব্যাকঅফ কীভাবে লাইভলক এড়ায়?", "Add bounded wait timeouts + jittered backoff to break cycle stalls.") },
      { title: t("Offload Worker Pool", "Keep Event Loop Crisp"), prompt: t("ইভেন্ট লুপে ৫০ms-এর বেশি CPU কাজ আলাদা ওয়ার্কার পুলে পাঠিয়ে পিক P99 কত কমে দেখাও।", "Isolate blocking CPU work onto a bounded worker thread pool.") },
    ],
    extraRefs: [REF_AWS_JITTER, REF_BOOK_DDIA],
  },
  "sysdesign-architecture-microservices-patterns": {
    interviewProbe: {
      title: t("Mid → Staff Follow-Up Probe", "Mid → Staff Follow-Up Probe"),
      body: t(
        "**Mid:** API Gateway বনাম BFF (Backend for Frontend) কখন আলাদা করতে হয়? **Senior:** Circuit Breaker আর Bulkhead কীভাবে আলাদা ফেইলিউর ঠেকায়? **Staff+:** ৫টি সার্ভিসের সিনক্রোনাস চেইনের প্রাপ্যতা `0.99^5 ≈ 95%`! এটা ৯৯.৯%-এ ফেরাতে কোন প্যাটার্ন নেবে?",
        "**Mid:** API Gateway vs BFF trade-offs? **Senior:** Contrast Circuit Breaker (fail fast) vs Bulkhead (isolate pools). **Staff+:** Break long synchronous RPC chains whose availability multiplies down (`0.99^5`).",
      ),
    },
    variationTwists: [
      { title: t("Half-Open Probe", "Prevent Breaker Flap"), prompt: t("Circuit Breaker Half-Open অবস্থায় ১০০টি রিকোয়েস্ট একসাথে ছাড়লে কী হয়?", "Gate Half-Open recovery with a tiny probe quota before closing fully.") },
      { title: t("CQRS Lag UX", "Show Pending State"), prompt: t("CQRS রিড-মডেল ৫০০ms পিছিয়ে থাকলে ইউজার অর্ডার সাবমিটের পর ‘অর্ডার পাওয়া যায়নি’ না দেখাতে কী করবে?", "Design optimistic UI / read-your-write hints over eventual CQRS projections.") },
    ],
    extraRefs: [REF_MICROSERVICES_IO, REF_NETFLIX_SHED, REF_FOWLER_STRANGLER],
  },
  "ddia-distributed-faults-clocks": {
    interviewProbe: {
      title: t("Mid → Staff Follow-Up Probe", "Mid → Staff Follow-Up Probe"),
      body: t(
        "**Mid:** টাইমআউট বা লিজ মেয়াদ মাপতে `Wall Clock (NTP)` ব্যবহার করলে কী বিপদ ঘটে? **Senior:** GC pause-এর কারণে পুরনো লিডার জেগে উঠে নতুন লিডারের ডেটা ওভাররাইট করলে **Fencing Token** কীভাবে বাঁচায়? **Staff+:** ‘Last-Write-Wins (LWW)’ দিয়ে টাইমস্ট্যাম্প কম্পেয়ার করলে চুপিসারে ডেটা হারায় কেন?",
        "**Mid:** Monotonic clock vs NTP wall clock for lease/timeout math? **Senior:** Walk through a GC pause defeating lease locks unless storage verifies fencing tokens. **Staff+:** Prove why clock-skewed LWW silently drops valid concurrent updates.",
      ),
    },
    variationTwists: [
      { title: t("Fencing Enforcement", "Server-Side Token Check"), prompt: t("ক্লায়েন্ট নয়, স্টোরেজ সার্ভার নিজেই পুরনো `token < max_seen_token` বাতিল না করলে নিরাপত্তা কেন থাকে না?", "Show why fencing checks must live at the durable storage engine, not callers.") },
      { title: t("Hybrid Logical Clock", "Causal Ordering Fix"), prompt: t("Wall clock জাম্প করলেও ইভেন্টের কার্যকারণ (causality) ধরে রাখতে HLC বা Lamport clock কীভাবে সাহায্য করে?", "Compare physical clocks vs Lamport / Hybrid Logical Clocks.") },
    ],
    extraRefs: [REF_BOOK_DDIA, REF_BOOK_DB_INT, REF_PRIMER],
  },
  "ddia-consistency-consensus-raft": {
    interviewProbe: {
      title: t("Mid → Staff Follow-Up Probe", "Mid → Staff Follow-Up Probe"),
      body: t(
        "**Mid:** ৫-নোড Raft ক্লাস্টারে সর্বোচ্চ কয়টি নোড ডাউন থাকলেও লেখা (write) চলবে? **Senior:** ইভেন সংখ্যার (যেমন ৪-নোড) বদলে অড সংখ্যার (৩ বা ৫) ক্লাস্টার কেন নেওয়া হয়? **Staff+:** Split-Brain আটকাতে Leader Election, Term Number ও Quorum Intersection কীভাবে একসাথে কাজ করে?",
        "**Mid:** Fault tolerance of a 3-node vs 5-node Raft cluster (`2f + 1`)? **Senior:** Why does adding a 4th node *reduce* relative availability vs 3? **Staff+:** Prove via quorum intersection why two leaders in the same term can never both commit.",
      ),
    },
    variationTwists: [
      { title: t("Stale Leader Read", "Avoid Split-Brain Read"), prompt: t("নেটওয়ার্ক পার্টিশনে বিচ্ছিন্ন পুরনো লিডার থেকে `GET` পড়লে লিনিয়ারাইজেবিলিটি ভাঙে কেন? (`ReadIndex` / lease read!)", "Ensure linearizable reads verify current leadership via ReadIndex quorum heartbeat.") },
      { title: t("Cross-Region Latency", "Raft RTT Cost"), prompt: t("৩টি নোড ৩ মহাদেশে রাখলে প্রতি রাইট ল্যাটেন্সিতে কী ঘটে?", "Quantify speed-of-light quorum RTT when stretching Raft globally.") },
    ],
    extraRefs: [REF_RAFT, REF_BOOK_DDIA, REF_BOOK_DB_INT],
  },
  "sysdesign-distributed-tx-saga-outbox": {
    interviewProbe: {
      title: t("Mid → Staff Follow-Up Probe", "Mid → Staff Follow-Up Probe"),
      body: t(
        "**Mid:** DB-তে কমিট আর Kafka-তে পাবলিশ আলাদা স্টেপে করলে ডুয়াল-রাইট বাগ কীভাবে হয়? **Senior:** Orchestration বনাম Choreography Saga কখন নেবে (আর কোথায় সাইক্লিক ডিবাগিং নরক তৈরি হয়!)? **Staff+:** Saga-র `Compensating Transaction` নিজেই ফেল করলে কীভাবে সিস্টেমকে সুস্থ অবস্থায় ফেরাবে (Cloudflare Workflows / retryable pivot)?",
        "**Mid:** Why do separate DB commit + Kafka publish drop or duplicate events? **Senior:** Choreography vs Orchestration Saga as workflows grow past 5 steps. **Staff+:** Make compensating actions idempotent and retryable until convergence.",
      ),
    },
    variationTwists: [
      { title: t("Relay Dupes", "At-Least-Once Consumer"), prompt: t("Outbox রিলে Kafka-তে পাঠানোর পর ‘sent’ আপডেট করার আগে ক্র্যাশ করলে ডুপ্লিকেট মেসেজ সামলাবে কীভাবে?", "Pair Outbox with an idempotent consumer inbox table (`processed_event_id`).") },
      { title: t("Pivot Transaction", "Order Saga Steps"), prompt: t("একটি ই-কমার্স অর্ডার সাগায় কোন স্টেপটি ‘Pivot’ (পয়েন্ট অব নো রিটার্ন) হিসেবে বেছে নেবে?", "Identify compensatable, pivot, and retryable steps explicitly.") },
    ],
    extraRefs: [REF_CF_SAGA, REF_MICROSERVICES_IO, REF_STRIPE_IDEM],
  },
  "zero-trust-iam-firewall": {
    interviewProbe: {
      title: t("Mid → Staff Follow-Up Probe", "Mid → Staff Follow-Up Probe"),
      body: t(
        "**Mid:** ক্লাসিক Perimeter Firewall (`castle & moat`) ও Zero Trust-এর মূল পার্থক্য? **Senior:** Kubernetes ক্লাস্টারে ১টি পড কম্প্রোমাইজড হলে ল্যাটারাল মুভমেন্ট আটকাতে mTLS ও NetworkPolicy কীভাবে কাজ করে? **Staff+:** Break-Glass জরুরি অ্যাক্সেস ও শর্ট-লিভড ক্রেডেনশিয়াল কীভাবে ডিজাইন করবে যাতে অন-কল আটকেও না পড়ে ও লিক হলেও ক্ষতি কমে?",
        "**Mid:** Perimeter trust vs continuous Zero Trust verification? **Senior:** Stop lateral movement inside a VPC using workload identity (mTLS) + deny-by-default NetworkPolicies. **Staff+:** Design audited short-lived break-glass access without leaving permanent admin keys.",
      ),
    },
    variationTwists: [
      { title: t("SSRF Metadata Block", "Protect IMDSv2"), prompt: t("একটি সার্ভারে SSRF বাগ পাওয়া গেলে `169.254.169.254` থেকে IAM রোল চুরি আটকাবে কীভাবে?", "Enforce IMDSv2 hop-limit=1 and least-privilege workload roles.") },
      { title: t("Egress Allowlist", "Stop Data Exfil"), prompt: t("পড থেকে ইন্টারনেটের যেকোনো IP-তে আউটবাউন্ড ট্রাফিক খোলা না রেখে ইগ্রেস পলিসি কীভাবে সাজাবে?", "Replace open egress with strict domain/service allowlists.") },
    ],
    extraRefs: [REF_AWS_CELL, REF_ADR],
  },

  // Tier 5: Scale, Evolution & Prod Ops
  "sysdesign-geospatial-probabilistic-lakehouse": {
    interviewProbe: {
      title: t("Mid → Staff Follow-Up Probe", "Mid → Staff Follow-Up Probe"),
      body: t(
        "**Mid:** HyperLogLog (HLL) দিয়ে ১ বিলিয়ন ইউনিক ইউজার মাত্র ১২ KB RAM-এ গোনা সম্ভব কীভাবে (এবং ট্রেড-অফ কী)? **Senior:** Quadtree / Geohash-এর বাউন্ডারি এজ কেস বনাম Uber H3 হেক্সাগন সেলের সুবিধা কী? **Staff+:** Bloom Filter কি আইটেম ডিলিট সাপোর্ট করে — না করলে কোন ভ্যারিয়েন্ট নেবে?",
        "**Mid:** How does HyperLogLog count 1B uniques in ~12 KB memory? **Senior:** Why does H3 hexagonal tessellation beat Geohash rectangles for rider ETA radii? **Staff+:** Handle deletions with Counting/Cuckoo filters instead of vanilla Bloom filters.",
      ),
    },
    variationTwists: [
      { title: t("False Positive Math", "Tune Bloom Size"), prompt: t("ফিনটেক ফ্রড ব্লকে Bloom Filter ভুল করে ‘ভালো ইউজার’ ব্লক করলে কী ফলব্যাক রাখবে?", "Always confirm Bloom positive hits against exact durable storage.") },
      { title: t("H3 Resolution Choice", "Pick Cell Size"), prompt: t("রাইড ডিসপ্যাচে অতি ছোট বনাম অতি বড় H3 রেজোলিউশন নিলে কুয়েরি কস্ট ও অ্যাকুরেসি কীভাবে বদলায়?", "Compare memory churn vs neighbor scan radius across H3 resolutions.") },
    ],
    extraRefs: [REF_UBER_H3, REF_FINOPS],
  },
  "ddia-batch-stream-processing": {
    interviewProbe: {
      title: t("Mid → Staff Follow-Up Probe", "Mid → Staff Follow-Up Probe"),
      body: t(
        "**Mid:** Event Time ও Processing Time গুলিয়ে ফেললে অফলাইন/লেইট মোবাইল ইভেন্টে কী ভুল হিসাব আসে? **Senior:** ডাবল-কাউন্টিং ছাড়াই Kafka → Analytics পাইপলাইনে CDC (Debezium) কেন পোলিংয়ের চেয়ে নিরাপদ? **Staff+:** Watermark পার হওয়ার পর দেরিতে আসা পেমেন্ট ইভেন্ট (`late data`) কীভাবে সামলাবে?",
        "**Mid:** Event-time vs processing-time windowing bugs on flaky mobile networks? **Senior:** Why log-based CDC beats periodic `SELECT WHERE updated_at > ?` polling? **Staff+:** Configure watermarks, allowed lateness, and side-outputs for late-arriving revenue data.",
      ),
    },
    variationTwists: [
      { title: t("Reprocess Backfill", "Zero-Downtime Replay"), prompt: t("গত ৬ মাসের বাগি লজিক ঠিক করে লাইভ ট্রাফিক না থামিয়ে পুরো ডেটা রিপ্লে করবে কীভাবে?", "Replay immutable log topics into a versioned sink table before atomic cutover.") },
      { title: t("Window OOM Defense", "Bound Stateful Streams"), prompt: t("১ কোটি ইউজারের ৭ দিনের সেশন উইন্ডো RAM-এ রাখলে OOM ঠেকাতে কী করবে?", "Use disk-backed state stores (e.g., RocksDB) with TTL eviction.") },
    ],
    extraRefs: [REF_BOOK_DDIA, REF_PRIMER],
  },
  "sysdesign-deployment-strategies-prod": {
    interviewProbe: {
      title: t("Mid → Staff Follow-Up Probe", "Mid → Staff Follow-Up Probe"),
      body: t(
        "**Mid:** Blue-Green, Canary ও Shadow (Dark) ডিপ্লয়মেন্টের আসল ঝুঁকি ও খরচের পার্থক্য? **Senior:** প্রোডাকশনে `ALTER TABLE RENAME COLUMN` এক স্টেপে চালালে রোলিং আপডেটে ৫০% পড ক্র্যাশ করে কেন? **Staff+:** অটোমেটেড Canary Analysis-এ কোন ৩টি মেট্রিক দেখলে মানুষ ঘুম থেকে ওঠার আগেই রোলব্যাক ট্রিগার করবে?",
        "**Mid:** Cost vs blast radius of Blue-Green, Canary, and Shadow traffic? **Senior:** Why single-step column renames break rolling deploys instantly? **Staff+:** Automate canary rollback triggers on SLO burn rate, 5xx spike, and P99 shift.",
      ),
    },
    variationTwists: [
      { title: t("Shadow Write Hazard", "Guard Dark Traffic"), prompt: t("Shadow মোডে নতুন ভার্সন টেস্ট করার সময় ইমেইল বা কার্ড চার্জ দুবার না হতে কীভাবে আটকাবে?", "Stub or dry-run all external side effects during shadow traffic mirroring.") },
      { title: t("Feature Flag Kill", "Decouple Deploy/Release"), prompt: t("ডিপ্লয় না করেই ১ সেকেন্ডে বাগি পেমেন্ট চেকআউট বন্ধ করার ফ্ল্যাগ আর্কিটেকচার দেখাও।", "Wrap risky rollouts in kill-switch flags independent of container rollbacks.") },
    ],
    extraRefs: [REF_FOWLER_STRANGLER, REF_SRE_PM, REF_AWS_CELL],
  },
  "devops-kubernetes-pods-gateway-pss": {
    interviewProbe: {
      title: t("Mid → Staff Follow-Up Probe", "Mid → Staff Follow-Up Probe"),
      body: t(
        "**Mid:** `readinessProbe` আর `livenessProbe`-এ ভুল করলে কীভাবে সুস্থ পড ক্র্যাশলুপে ঢোকে? **Senior:** CPU `limits` বসালে আন্ডার-ইউটিলাইজড নোডেও CFS throttling-এ P99 স্পাইক হয় কেন? **Staff+:** জিরো-ডাউনটাইম পড রিস্টার্টের জন্য `preStop` sleep, `terminationGracePeriodSeconds` ও `PodDisruptionBudget` কীভাবে সাজাবে?",
        "**Mid:** How does pointing `livenessProbe` at an external DB trigger cluster-wide crash loops? **Senior:** Diagnose CFS CPU throttling latency spikes with strict CPU limits. **Staff+:** Sequence `preStop` drain, readiness removal, and PDBs for zero dropped requests.",
      ),
    },
    variationTwists: [
      { title: t("Zone Topology Spread", "Stop Single-AZ Clumping"), prompt: t("৩টি রেপ্লিকা যেন একই AZ-এ বসে না পড়ে তা কীভাবে এনফোর্স করবে?", "Configure `topologySpreadConstraints` across AZs.") },
      { title: t("Noisy Neighbor QoS", "Guaranteed vs Burstable"), prompt: t("মেমোরি প্রেশারে OOMKiller কোন পডকে আগে মারবে এবং ক্রিটিক্যাল সার্ভিস বাঁচাবে কীভাবে?", "Align memory requests/limits for Guaranteed QoS on critical workloads.") },
    ],
    extraRefs: [REF_FINOPS, REF_AWS_CELL],
  },
  "backend-opentelemetry-structured-logs": {
    interviewProbe: {
      title: t("Mid → Staff Follow-Up Probe", "Mid → Staff Follow-Up Probe"),
      body: t(
        "**Mid:** Logs, Metrics ও Distributed Traces — একটি আউটেজে কোনটা প্রথম খুলবে এবং কেন? **Senior:** Metric লেবেলে `user_id` বসালে TSDB/বিল কীভাবে বিস্ফোরিত হয়? **Staff+:** `traceparent` কনটেক্সট Kafka মেসেজ হেডার দিয়ে প্রোপাগেট না করলে ডিস্ট্রিবিউটেড ট্রেসিং ভেঙে যায় কেন?",
        "**Mid:** Metrics vs logs vs traces triage order during an incident? **Senior:** Explain high-cardinality label explosions in Prometheus/OTel metrics. **Staff+:** Propagate W3C `traceparent` across async queues and tailor tail-based sampling.",
      ),
    },
    variationTwists: [
      { title: t("PII Redaction Gate", "Scrub Logs at Collector"), prompt: t("অ্যাপে কেউ পাসওয়ার্ড বা টোকেন লগ করে ফেললেও OTel Collector-এ তা আটকে দাও।", "Drop sensitive fields centrally in the OTel Collector processor pipeline.") },
      { title: t("Tail Sampling Budget", "Cut Bill 75%"), prompt: t("৯৫% ফাস্ট `200 OK` ড্রপ করে ১০০% এরর ও P99 ট্রেস রাখলে কী ফলাফল পাবে?", "Design tail-based sampling preserving every failure while shrinking storage cost.") },
    ],
    extraRefs: [REF_FINOPS, REF_SRE_PM],
  },

  // Tier 6: Capstone Case Studies
  "sysdesign-kv-store-unique-id-url": {
    interviewProbe: {
      title: t("Mid → Staff Follow-Up Probe", "Mid → Staff Follow-Up Probe"),
      body: t(
        "**Mid:** URL Shortener-এ Base62 কাউন্টার বনাম MD5 হ্যাশে কলিশন ও অনুমানযোগ্যতার (enumeration) ট্রেড-অফ? **Senior:** Snowflake ID-তে NTP ক্লক ৫ms পেছনে গেলে ডুপ্লিকেট ID ঠেকাতে কী করবে? **Staff+:** Dynamo-style KV স্টোরে `N, W, R` কোরাম (`W + R > N`) এবং Sloppy Quorum + Hinted Handoff + Anti-Entropy Merkle Tree কীভাবে কাজ করে?",
        "**Mid:** Base62 counter vs hash prefix in URL shorteners (enumeration & collisions)? **Senior:** Handle backward NTP clock jumps inside Snowflake ID generators. **Staff+:** Combine `W + R > N` quorums, vector clocks, and Merkle-tree anti-entropy repair.",
      ),
    },
    variationTwists: [
      { title: t("Prevent Scraping", "Non-Sequential Short URLs"), prompt: t("প্রতিদ্বন্দ্বী যেন ক্রমিক ID স্ক্র্যাপ করে তোমার মোট অর্ডার/লিংক সংখ্যা না জানতে পারে — কী বদলাবে?", "Obfuscate monotonic IDs using Feistel/format-preserving permutation.") },
      { title: t("Read Hot Shortlink", "1M RPS Viral Link"), prompt: t("১টি ভাইরাল শর্টলিংকে সেকেন্ডে ১০ লাখ হিট হলে কোন ক্যাশ লেয়ার বাঁচাবে?", "Serve viral redirects from CDN edge cache with immutable 301/302 headers.") },
    ],
    extraRefs: [REF_PRIMER, REF_ALGOMASTER, REF_BOOK_SDI, REF_BOOK_DDIA],
  },
  "sysdesign-feed-chat-drive-patterns": {
    interviewProbe: {
      title: t("Mid → Staff Follow-Up Probe", "Mid → Staff Follow-Up Probe"),
      body: t(
        "**Mid:** News Feed-এ Fan-out-on-Write (Push) কখন ১০ কোটি ফলোয়ারের সেলিব্রিটির জন্য ধসে পড়ে? **Senior:** Chat সিস্টেমে `last_seen` / Presence স্ট্যাটাস ফ্যান-আউট স্টর্ম কীভাবে থামাবে? **Staff+:** Google Drive-এ ৪MB চাঙ্ক ডিডুপ্লিকেশন ও অফলাইন কনফ্লিক্ট রিজোলিউশন কীভাবে ডিজাইন করবে?",
        "**Mid:** Why pure push fan-out melts down for 50M-follower accounts? **Senior:** Control presence heartbeat amplification in group chats. **Staff+:** Design content-addressed chunk deduplication and conflict resolution for cloud sync drives.",
      ),
    },
    variationTwists: [
      { title: t("Hybrid Fan-Out", "Celebrity Cutoff Tune"), prompt: t("কোন ফলোয়ার সীমার ওপরে Push বন্ধ করে Pull চালু করবে এবং মিউট করা/ইনঅ্যাক্টিভ ইউজার কীভাবে বাদ দেবে?", "Combine push for regular users with pull for celebrities + active-user pruning.") },
      { title: t("Large Group Chat", "100K Member Channel"), prompt: t("৫০০ জন না, ১ লক্ষ মেম্বারের গ্রুপে প্রতি মেসেজ ফ্যান-আউট করার খরচ কীভাবে সামলাবে?", "Switch very large channels from per-member fan-out writes to shared read logs.") },
    ],
    extraRefs: [REF_PRIMER, REF_ALGOMASTER, REF_BOOK_SDI],
  },
  "sysdesign-cases-uber-youtube-notify-booking": {
    interviewProbe: {
      title: t("Mid → Staff Follow-Up Probe", "Mid → Staff Follow-Up Probe"),
      body: t(
        "**Mid:** YouTube-এ কখনো API সার্ভার দিয়ে ভিডিও স্ট্রিম করা হয় না কেন? **Senior:** Notification সিস্টেমে ১ কোটি প্রোমো ইমেইল চললেও OTP কীভাবে ১ সেকেন্ডে পৌঁছায়? **Staff+:** Ticketmaster-এ পেমেন্ট সফল কিন্তু ১০-মিনিটের Redis সিট হোল্ড ১ সেকেন্ড আগে এক্সপায়ারড — ডেটাবেস কনস্ট্রেইন্ট ও অটো-রিফান্ড Saga কীভাবে সামলাবে?",
        "**Mid:** Why must video uploads/playback bypass application servers completely? **Senior:** Isolate urgent OTPs from 10M marketing blasts. **Staff+:** Defend Ticketmaster against expired-hold races with ACID UNIQUE + refund Saga.",
      ),
    },
    variationTwists: [
      { title: t("Multi-SMS Failover", "Provider Outage Switch"), prompt: t("প্রাইমারি SMS প্রোভাইডার ডাউন হলে অটো-ফেইলওভার ও ডুপ্লিকেট SMS রোধ করো।", "Fail over across SMS gateways while tracking per-notification idempotency.") },
      { title: t("Region Pin Event", "Shard Hot Concert"), prompt: t("মেগা-কনসার্টের সব সিট ১টি অথরিটেটিভ রিজিয়নে/পার্টিশনে পিন করে ক্রস-রিজিয়ন লক এড়াও।", "Pin each event to one shard behind global virtual waiting rooms.") },
    ],
    extraRefs: [REF_STRIPE_IDEM, REF_NETFLIX_SHED, REF_BOOK_SDI],
  },
};

function mergeReadingRefs(base: ReadingRef[] = [], extra: ReadingRef[] = []): ReadingRef[] {
  const seen = new Set(base.map((r) => `${r.url ?? ""}::${r.title.toLowerCase()}`));
  const merged = [...base];
  for (const ref of extra) {
    const key = `${ref.url ?? ""}::${ref.title.toLowerCase()}`;
    if (!seen.has(key)) {
      seen.add(key);
      merged.push(ref);
    }
  }
  return merged;
}

export function applyFlagshipEnrichment(lesson: LessonData): LessonData {
  const e = ENRICHMENT_MAP[lesson.slug];
  if (!e) return lesson;

  const nextRefs = e.extraRefs ? mergeReadingRefs(lesson.furtherReading, e.extraRefs) : lesson.furtherReading;

  if (!lesson.deepChapter) {
    return { ...lesson, furtherReading: nextRefs };
  }

  const existingBlocks = lesson.deepChapter.advancedDive?.blocks ?? [];
  const hasProbe = existingBlocks.some(
    (b) =>
      b.title.en.toLowerCase().includes("follow-up probe") ||
      b.title.en.toLowerCase().includes("mid → staff"),
  );
  const nextBlocks = hasProbe ? existingBlocks : [...existingBlocks, e.interviewProbe];

  const existingPractice = lesson.deepChapter.practicePrompt;
  const existingTwists = existingPractice?.variationTwists ?? [];
  const nextPractice = existingPractice
    ? {
        ...existingPractice,
        variationTwists:
          existingTwists.length >= 2
            ? existingTwists
            : [
                ...existingTwists,
                ...e.variationTwists.filter(
                  (tw) => !existingTwists.some((x) => x.title.en === tw.title.en),
                ),
              ].slice(0, 3),
      }
    : undefined;

  return {
    ...lesson,
    furtherReading: nextRefs,
    deepChapter: {
      ...lesson.deepChapter,
      advancedDive: {
        ...lesson.deepChapter.advancedDive,
        blocks: nextBlocks,
      },
      practicePrompt: nextPractice,
    },
  };
}
