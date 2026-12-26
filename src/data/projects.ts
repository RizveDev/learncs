import type { PortfolioProject } from "@/types/content";

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: "secure-rag-guardrails",
    trackId: 8,
    tier: "Practitioner",
    title: {
      bn: "Secure RAG Pipeline & Prompt-Injection Guardrails",
      en: "Secure RAG Pipeline with Guardrails",
    },
    tagline: {
      bn: "এমন একটি ডকুমেন্ট চ্যাটবট বানাও যা Prompt Injection, PII Leak এবং Permission Bypass আটকায় — এবং সাথে পূর্ণাঙ্গ `SECURITY.md`!",
      en: "Build a RAG API enforcing document-level ACLs, PII redaction, and prompt-injection checks — shipped with a real `SECURITY.md`.",
    },
    skills: ["RAG", "RBAC/ACL", "DLP", "OWASP LLM01/02/06", "Threat Modeling"],
    owaspTags: ["LLM01", "LLM02", "LLM06", "LLM08"],
    estimatedHours: "10–14 hrs",
    deliverables: [
      { bn: "ভেক্টর সার্চের আগেই ইউজার রোল/Tenant ACL ফিল্টারিং", en: "Pre-retrieval tenant/role ACL filtering in vector search" },
      { bn: "ইগ্রেস PII/Secret regex + redaction মিডলওয়্যার (API key, email, phone)", en: "Egress DLP middleware redacting API keys, emails & PII" },
      { bn: "System prompt ও untrusted context আলাদা করার ডিফেন্স + অ্যাটাক টেস্ট সুইট", en: "Automated prompt-injection test suite proving defenses work" },
      { bn: "পাবলিক GitHub-এ আর্কিটেকচার ডায়াগ্রামসহ `SECURITY.md` থ্রেট মডেল", en: "Architecture diagram & `SECURITY.md` threat model in GitHub" },
    ],
    interviewPitch: {
      bn: "ইন্টারভিউতে বলবে: 'আমি শুধু RAG বানাইনি — সিস্টেম প্রম্পটকে সিকিউরিটি বাউন্ডারি না ভেবে Retrieval স্তরে ACL ও Output স্তরে DLP বসিয়েছি!'",
      en: "Pitch: 'I treated the LLM as untrusted compute — enforcing ACLs at retrieval time, DLP on egress, and automated adversarial tests.'",
    },
  },
  {
    slug: "agent-mcp-hardening",
    trackId: 8,
    tier: "Expert",
    title: {
      bn: "AI Agent Tool-Scope & Egress Allowlist Lab",
      en: "AI Agent Tool-Scope & MCP Hardening Lab",
    },
    tagline: {
      bn: "একটি AI এজেন্টকে স্যান্ডবক্স করো যেন প্রম্পট ইনজেকশন হলেও সে ফাইল সিস্টেম বা গোপন `.env` পড়তে ও বাইরে ডেটা পাঠাতে না পারে।",
      en: "Sandbox a tool-calling AI agent with strict least-privilege permissions, egress domain allowlists, and human-in-the-loop approvals.",
    },
    skills: ["Zero Trust", "Sandboxing", "Egress Filtering", "Excessive Agency", "Audit Logs"],
    owaspTags: ["LLM06", "LLM07", "SSRF"],
    estimatedHours: "8–12 hrs",
    deliverables: [
      { bn: "ইচ্ছাকৃত দুর্বল বনাম হার্ডেনড ২টি ব্রাঞ্চ/কনফিগ (Before/After প্রমাণ)", en: "Reproducible Before/After demo showing blocked exfiltration" },
      { bn: "URL/Domain Egress Allowlist ও প্রাইভেট IP ব্লকিং (SSRF প্রতিরোধ)", en: "Strict egress allowlist blocking internal IPs (169.254.169.254, RFC1918)" },
      { bn: "প্রতিটি টুল কলের অপরিবর্তনীয় অডিট লগ (structured JSON)", en: "Structured JSON audit log for every tool invocation" },
    ],
    interviewPitch: {
      bn: "অনেক কোম্পানি AI এজেন্ট লঞ্চ করতে ভয় পায় — তুমি Before/After লগ দেখিয়ে প্রমাণ করবে কীভাবে এজেন্টের ব্লাস্ট-রেডিয়াস শূন্যে নামানো যায়!",
      en: "Shows employers you can safely deploy autonomous AI agents by minimizing blast radius and preventing SSRF/exfiltration.",
    },
  },
  {
    slug: "gateway-rate-limiter",
    trackId: 5,
    tier: "Practitioner",
    title: {
      bn: "API Gateway Token-Bucket Rate Limiter (C / Rust / C#)",
      en: "API Gateway Rate Limiter (Token Bucket)",
    },
    tagline: {
      bn: "মাল্টি-থ্রেড সেফ ও ডিস্ট্রিবিউটেড Token-Bucket রেট লিমিটার বানিয়ে Model/API DoS আক্রমণ ব্লক করে বেঞ্চমার্ক করো।",
      en: "Implement a thread-safe token-bucket rate limiter and simulate a burst/DoS flood with latency metrics & HTTP 429 logs.",
    },
    skills: ["System Design", "Concurrency", "HTTP 429", "DoS Defense", "Benchmarking"],
    owaspTags: ["LLM10", "API4"],
    estimatedHours: "6–10 hrs",
    deliverables: [
      { bn: "থ্রেড-সেফ Token Bucket ইমপ্লিমেন্টেশন (`Rust` বা `C#`-এ)", en: "Thread-safe Token Bucket core with atomic/lock safety" },
      { bn: "ফ্লাড টেস্ট স্ক্রিপ্ট যা দেখায় সীমার বাইরে রিকোয়েস্ট `429 Too Many Requests` পায়", en: "Load script proving bursts trigger clean `429` responses" },
      { bn: "README-তে p50 / p95 / p99 ল্যাটেন্সি ও মেমোরি খরচ টেবিল", en: "README benchmark table with p50/p95/p99 latency metrics" },
    ],
    interviewPitch: {
      bn: "সিস্টেম ডিজাইন ও সিকিউরিটি — দুই ইন্টারভিউতেই সরাসরি কাজে লাগে, কারণ এটি DoS ও LLM বিল বিস্ফোরণ দুটোই আটকায়!",
      en: "Bridges backend scalability and security engineering — proving you defend expensive APIs and LLM endpoints under load.",
    },
  },
  {
    slug: "mini-kv-wal-engine",
    trackId: 4,
    tier: "Expert",
    title: {
      bn: "Mini Key-Value Store (LSM MemTable + WAL Recovery)",
      en: "Mini LSM Key-Value Store with WAL",
    },
    tagline: {
      bn: "শূন্য থেকে একটি ক্র্যাশ-সেফ Key-Value ডেটাবেস বানাও যা `SIGKILL`-এর পরও রিস্টার্ট করে সব ডেটা পুনরুদ্ধার করতে পারে!",
      en: "Build a crash-safe key-value engine using an append-only WAL, in-memory index, and periodic compaction.",
    },
    skills: ["Storage Engines", "File I/O", "Checksums", "Crash Recovery", "C / Rust / C#"],
    estimatedHours: "14–20 hrs",
    deliverables: [
      { bn: "`SET` / `GET` / `DEL` কমান্ড ও CRC32 চেকসামসহ append-only WAL", en: "Append-only WAL with CRC32 checksums and `SET`/`GET`/`DEL`" },
      { bn: "ইচ্ছাকৃত ক্র্যাশ টেস্ট (`kill -9`) → রিস্টার্ট → ডেটা ১০০% অক্ষত থাকার প্রমাণ", en: "Crash recovery test (`kill -9` → replay WAL → 0 data loss)" },
      { bn: "SSTable compaction যা ডিলিটেড/পুরনো কী পরিষ্কার করে ডিস্ক জায়গা বাঁচায়", en: "Log compaction shrinking disk usage cleanly" },
    ],
    interviewPitch: {
      bn: "একজন জুনিয়র/ফ্রেশার ক্যান্ডিডেট যদি নিজে WAL + compaction বানিয়ে GitHub-এ রাখে, তবে যেকোনো সিরিয়াস ব্যাকএন্ড টিম সাথে সাথে ইন্টারভিউ কল দেবে!",
      en: "Rare standout portfolio piece: proves you truly understand how databases work under the hood rather than just calling ORMs.",
    },
  },
  {
    slug: "zero-trust-reverse-proxy",
    trackId: 7,
    tier: "Apprentice",
    title: {
      bn: "Zero-Trust Reverse Proxy & Hardened Headers Lab",
      en: "Zero-Trust Reverse Proxy & Security Headers",
    },
    tagline: {
      bn: "Docker + Nginx/Caddy দিয়ে একটি হার্ডেনড রিভার্স প্রক্সি, mTLS, CSP হেডার ও অটোমেটেড সিকিউরিটি চেকলিস্ট তৈরি করো।",
      en: "Deploy a hardened reverse proxy enforcing TLS 1.3, mTLS service auth, HSTS/CSP headers, and structured access logs.",
    },
    skills: ["Networking", "TLS 1.3", "mTLS", "Security Headers", "Docker"],
    estimatedHours: "5–8 hrs",
    deliverables: [
      { bn: "Docker Compose দিয়ে ২টি আইসোলেটেড নেটওয়ার্ক সেগমেন্ট (Frontend ↔ Internal DB)", en: "Isolated Docker networks preventing direct DB exposure" },
      { bn: "HSTS, CSP, `X-Frame-Options` ও TLS 1.3 কনফিগ যাচাই স্ক্রিপ্ট", en: "Automated header & TLS verification script" },
      { bn: "আর্কিটেকচার ডায়াগ্রাম + কোনো এক্সপোজড পোর্ট না থাকার প্রমাণ", en: "Network diagram & port-scan proof of least exposure" },
    ],
    interviewPitch: {
      bn: "নেটওয়ার্ক ইঞ্জিনিয়ারিং, ক্লাউড ও AppSec — সব জুনিয়র রোলে সরাসরি হাতে-কলমে দেখানোর মতো পরিষ্কার প্রজেক্ট!",
      en: "Clean, demonstrable networking & security lab that immediately proves practical infrastructure hygiene.",
    },
  },
  {
    slug: "deadlock-free-worker-pool",
    trackId: 2,
    tier: "Practitioner",
    title: {
      bn: "Deadlock-Free Multi-Threaded Job Queue",
      en: "Deadlock-Free Worker Pool & Queue",
    },
    tagline: {
      bn: "কন্ডিশন ভ্যারিয়েবল / চ্যানেল ব্যবহার করে শূন্য ডেডলক ও গ্রেসফুল শাটডাউনসহ একটি ওয়ার্কার পুল বানাও (`C` / `Rust` / `C#`)।",
      en: "Build a bounded concurrent job queue with worker threads, backpressure, and clean graceful shutdown.",
    },
    skills: ["Threads", "Mutex/CV", "Backpressure", "Graceful Shutdown", "Testing"],
    estimatedHours: "6–9 hrs",
    deliverables: [
      { bn: "Bounded queue যা ফুল হলে প্রোডিউসারকে ব্লক করে (OOM প্রতিরোধ)", en: "Bounded queue providing backpressure to avoid OOM" },
      { bn: "ASan/TSan (`C`), `cargo test` (`Rust`), বা স্ট্রেস টেস্ট (`C#`) পাস রিপোর্ট", en: "Stress test proving zero lost jobs & clean shutdown" },
    ],
    interviewPitch: {
      bn: "প্রুভ করে তুমি শুধু থ্রেড তৈরি নয়, কনকারেন্সি বাগ ও প্রোডাকশন শাটডাউনও সামলাতে পারো!",
      en: "Demonstrates real systems maturity: bounded queues, backpressure, and race-free shutdown.",
    },
  },
];
