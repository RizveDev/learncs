import type { PortfolioProject, ProjectLevel } from "@/types/content";
import { GUIDED_PROJECT_BLUEPRINTS } from "./projects/guidedBlueprints";

const CORE_PORTFOLIO_PROJECTS: PortfolioProject[] = [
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
  {
    slug: "mini-unix-shell",
    trackId: 2,
    tier: "Practitioner",
    title: {
      bn: "Mini UNIX Shell (fork/execvp, পাইপ, রিডাইরেকশন ও জব কন্ট্রোল)",
      en: "Mini UNIX Shell (Pipelines, Redirection & Job Control)",
    },
    tagline: {
      bn: "শূন্য থেকে নিজের POSIX শেল বানাও যা `cmd1 | cmd2 > out.txt`, ব্যাকগ্রাউন্ড জব (`&`), এবং `SIGINT`/`SIGTSTP` জব কন্ট্রোল সাপোর্ট করে!",
      en: "Build a real POSIX shell in C/Rust supporting `fork`/`execvp`/`waitpid`, multi-stage pipes, I/O redirection, and `SIGINT`/`SIGTSTP` job control.",
    },
    skills: ["POSIX Process API", "fork/exec/waitpid", "Pipes & dup2", "Signals & PGID", "Job Control"],
    estimatedHours: "10–14 hrs",
    deliverables: [
      { bn: "টোকেনাইজার + বিল্ট-ইন কমান্ড (`cd`, `exit`, `jobs`, `fg`, `bg`) এবং `fork`/`execvp`/`waitpid` লুপ", en: "Command parser, built-ins (`cd`, `exit`, `jobs`, `fg`, `bg`), and `fork`/`execvp`/`waitpid` execution loop" },
      { bn: "`pipe()` + `dup2()` দিয়ে মাল্টি-স্টেজ পাইপলাইন (`ls -la | grep .c | wc -l`) ও `<`, `>`, `>>` ফাইল রিডাইরেকশন", en: "Multi-stage pipelines (`pipe()` + `dup2()`) and `<`, `>`, `>>` file redirection with zero leaked FDs" },
      { bn: "`setpgid()` ও `tcsetpgrp()` দিয়ে ফোরগ্রাউন্ড/ব্যাকগ্রাউন্ড জব কন্ট্রোল, জম্বি-মুক্ত `SIGCHLD` রিপিং ও `SIGINT`/`SIGTSTP` হ্যান্ডলিং", en: "Foreground/background job control via `setpgid()`/`tcsetpgrp()`, zombie-free `SIGCHLD` reaping, and safe `SIGINT`/`SIGTSTP` handling" },
    ],
    interviewPitch: {
      bn: "যেকোনো সিস্টেমস বা ব্যাকএন্ড ইন্টারভিউতে প্রমাণ করে তুমি `fork`, FD টেবিল, পাইপ ও সিগন্যাল — লিনাক্স প্রসেস মডেলের সব স্তর হাতে-কলমে বোঝো!",
      en: "Instantly proves deep mastery of the UNIX process model, file descriptor tables, pipelines, and terminal signal groups.",
    },
  },
  {
    slug: "epoll-http-daemon",
    trackId: 2,
    tier: "Expert",
    title: {
      bn: "Production UNIX HTTP Daemon (setsid + epoll Event Loop)",
      en: "Production UNIX HTTP Daemon (setsid + epoll)",
    },
    tagline: {
      bn: "ডাবল-ফর্ক ডেমনাইজেশন, `syslog`, `fcntl` PID লকফাইল এবং নন-ব্লকিং `epoll` ইভেন্ট লুপ দিয়ে একটি হাই-কনকারেন্সি স্ট্যাটিক HTTP ডেমন বানাও!",
      en: "Engineer a single-instance UNIX daemon with double-fork `setsid`, `syslog`, `fcntl` PID lockfile, and a non-blocking `epoll` HTTP server.",
    },
    skills: ["Daemonization", "epoll / Non-blocking I/O", "fcntl Lockfile", "syslog", "Graceful Reload"],
    estimatedHours: "14–18 hrs",
    deliverables: [
      { bn: "APUE-কমপ্লায়েন্ট ডাবল-ফর্ক ডেমনাইজার (`umask`, `setsid`, `chdir(\"/\")`, `/dev/null` রিডাইরেক্ট) + `syslog` লগিং", en: "APUE-compliant double-fork daemonizer (`umask`, `setsid`, `chdir(\"/\")`, `/dev/null` redirect) with `syslog` logging" },
      { bn: "`fcntl(F_SETLK)` দিয়ে সিঙ্গেল-ইনস্ট্যান্স PID লকফাইল যাতে একসাথে দুটি ডেমন চালু না হয়", en: "Single-instance PID lockfile enforced with `fcntl(F_SETLK)`" },
      { bn: "নন-ব্লকিং সকেট + `epoll` ইভেন্ট লুপ (`wrk`/`ab` বেঞ্চমার্ক সহ) এবং `SIGTERM` গ্রেসফুল শাটডাউন / `SIGHUP` কনফিগ রিলোড", en: "Non-blocking `epoll` HTTP event loop benchmarked with `wrk`/`ab`, plus `SIGTERM` graceful shutdown and `SIGHUP` reload" },
    ],
    interviewPitch: {
      bn: "Nginx/Redis-এর মতো বাস্তব সার্ভার কীভাবে ডেমন হিসেবে চলে ও হাজার হাজার কানেকশন সিঙ্গেল ইভেন্ট লুপে সামলায়—তা সরাসরি কোড ও বেঞ্চমার্কে দেখাবে!",
      en: "Shows you can architect real Linux network daemons like Nginx/Redis from scratch—handling daemon lifecycles, locking, and C10K non-blocking I/O.",
    },
  },
  {
    slug: "toy-vsfs-disk-tool",
    trackId: 2,
    tier: "Practitioner",
    title: {
      bn: "Toy VSFS Disk Image & Inode Inspector (mkfs / ls / ln / unlink)",
      en: "Toy VSFS Binary Disk Image & Inode Tool",
    },
    tagline: {
      bn: "একটি ফ্ল্যাট বাইনারি ফাইলের ভেতর সুপারব্লক, ইনোড/ডেটা বিটম্যাপ, ইনোড টেবিল এবং হার্ড/সিম্বলিক লিঙ্কসহ নিজস্ব মিনি ফাইল সিস্টেম বানাও!",
      en: "Implement a binary VSFS disk image format with superblock, inode/data bitmaps, inode table, hard/symbolic links, and `unlink` block reclamation.",
    },
    skills: ["File Systems (VSFS)", "Inodes & Bitmaps", "Binary I/O", "Hard & Symlinks", "Crash Consistency"],
    estimatedHours: "12–16 hrs",
    deliverables: [
      { bn: "অন-ডিস্ক লেআউট (`mkfs`): Superblock, Inode Bitmap, Data Bitmap, Inode Table ও Data Region ফরম্যাট করা", en: "On-disk binary layout (`mkfs`): Superblock, Inode/Data Bitmaps, Inode Table, and Data Blocks" },
      { bn: "`create`, `write`, `cat`, `ls`, `stat` এবং ডিরেক্টরি-এন্ট্রি ↔ ইনোড ম্যাপিং", en: "CLI commands (`create`, `write`, `cat`, `ls`, `stat`) backed by directory-entry-to-inode lookup" },
      { bn: "হার্ড লিঙ্ক (`ln`), সিম্বলিক লিঙ্ক (`ln -s`) এবং `unlink` যা কেবল `nlink == 0` হলেই ইনোড ও ডেটা বিটম্যাপ ফ্রি করে + `fsck` ভ্যালিডেটর", en: "Hard links (`ln`), symlinks (`ln -s`), `unlink` reclaiming blocks only at `nlink == 0`, plus a basic `fsck` consistency checker" },
    ],
    interviewPitch: {
      bn: "ফাইল সিস্টেম, ইনোড আর হার্ড-লিঙ্ক নিয়ে যেকোনো সিস্টেমস বা স্টোরেজ ইন্টারভিউ প্রশ্নে তুমি নিজের হাতে বানানো বাইনারি ফাইল সিস্টেমের রেফারেন্স দিতে পারবে!",
      en: "Proves concrete mastery of on-disk storage structures, inode indirection, link counts, and filesystem consistency checking.",
    },
  },
  {
    slug: "two-pass-mini-assembler",
    trackId: 1,
    tier: "Expert",
    title: {
      bn: "Two-Pass Mini Assembler & Relocation Engine (Donovan)",
      en: "Two-Pass Mini Assembler & Relocation Engine",
    },
    tagline: {
      bn: "Donovan-এর আর্কিটেকচার মেনে MOT, POT, ওপেন-অ্যাড্রেসিং Symbol Table এবং Relocation Table সহ পূর্ণাঙ্গ Two-Pass অ্যাসেম্বলার বানাও!",
      en: "Build a Donovan-style Two-Pass Assembler with MOT/POT tables, open-addressing Symbol Table, forward-reference resolution, and a Relocation Table.",
    },
    skills: ["Two-Pass Assembler", "Open-Addressing Hashing", "MOT/POT/LC", "Object Code", "Relocation Table"],
    estimatedHours: "12–16 hrs",
    deliverables: [
      { bn: "Pass 1 ইঞ্জিন: Location Counter (`LC`) ট্র্যাকিং, MOT/POT লুকআপ এবং Linear/Quadratic Probing ওপেন-অ্যাড্রেসিং Symbol Table (Tombstone ডিলিশনসহ)", en: "Pass 1 engine: Location Counter (`LC`) tracking, MOT/POT lookup, and open-addressing Symbol Table with tombstone support" },
      { bn: "Pass 2 ইঞ্জিন: Forward Reference রিজলভ করে মেশিন অবজেক্ট কোড এবং আনরিজলভড এক্সটার্নাল সিম্বলের জন্য Relocation Table জেনারেট করা", en: "Pass 2 engine: resolving forward references into binary/hex object code and emitting a Relocation Table for external symbols" },
      { bn: "ডায়াগনস্টিক ডাম্প (`--dump-symtab`, `--dump-reloc`) ও স্যাম্পল অ্যাসেম্বলি প্রোগ্রামের এন্ড-টু-এন্ড টেস্ট সুইট", en: "Diagnostic dump flags (`--dump-symtab`, `--dump-reloc`) and an end-to-end test suite of sample assembly programs" },
    ],
    interviewPitch: {
      bn: "কম্পাইলার, টুলচেইন ও লো-লেভেল সিস্টেমস টিমের জন্য গোল্ড-স্ট্যান্ডার্ড প্রজেক্ট — দেখায় তুমি সোর্স কোড থেকে অবজেক্ট বাইনারি পর্যন্ত পুরো পাইপলাইন বানাতে পারো!",
      en: "A standout systems/toolchain project showing you can engineer the full path from assembly mnemonics to relocatable object code.",
    },
  },
  {
    slug: "raft-consensus-kv",
    trackId: 5,
    tier: "Expert",
    title: {
      bn: "Raft Consensus Replicated Key-Value Store",
      en: "Raft Consensus Replicated Key-Value Store",
    },
    tagline: {
      bn: "লিডার নির্বাচন, লগ রেপ্লিকেশন, Term Fencing এবং Split-Brain পার্টিশন টেস্টসহ একটি ফল্ট-টলারেন্ট ৩/৫-নোড রেপ্লিকেটেড KV স্টোর তৈরি করো!",
      en: "Build a fault-tolerant 3/5-node replicated KV store implementing Raft leader election, log replication, term fencing, and automated split-brain chaos tests.",
    },
    skills: ["Raft Consensus", "Leader Election", "Log Replication", "Term Fencing", "Fault Injection"],
    estimatedHours: "18–24 hrs",
    deliverables: [
      { bn: "RPC ভিত্তিক Raft কোর: `RequestVote` (up-to-date log চেকসহ), হার্টবিট ও র‍্যান্ডমাইজড ইলেকশন টাইমআউট", en: "RPC-based Raft core: `RequestVote` with log up-to-date checks, heartbeats, and randomized election timeouts" },
      { bn: "`AppendEntries` লগ রেপ্লিকেশন, majority commit index ট্র্যাকিং ও স্টেট মেশিন (`GET`/`PUT`/`DEL`) অ্যাপ্লাই লুপ", en: "`AppendEntries` log replication, majority commit-index tracking, and deterministic KV state-machine apply loop" },
      { bn: "Term fencing, stale leader step-down এবং পার্টিশন সিমুলেটর (২-বনাম-৩ split-brain ও ক্র্যাশ-রিকভারি টেস্ট সুইট)", en: "Term fencing, stale-leader step-down, and automated network-partition tests (2-vs-3 split-brain & node crash recovery)" },
    ],
    interviewPitch: {
      bn: "প্রুভ করে তুমি etcd/CockroachDB-র পেছনের ডিস্ট্রিবিউটেড কনসেনসাস শুধু পড়োনি — split-brain, stale term ও log conflict হাতে-কলমে সামলে চালিয়ে দেখিয়েছ!",
      en: "Signals top-tier distributed systems depth: you didn't just read Raft — you built election safety, log replication, fencing, and split-brain chaos tests.",
    },
  },
  {
    slug: "mvcc-transactional-store",
    trackId: 4,
    tier: "Practitioner",
    title: {
      bn: "In-Memory MVCC Transactional Key-Value Store",
      en: "In-Memory MVCC Transactional Store",
    },
    tagline: {
      bn: "ভার্সন চেইন, Snapshot Isolation, রাইট-রাইট কনফ্লিক্ট ডিটেকশন এবং SSI Write-Skew প্রতিরোধসহ একটি কনকারেন্ট ডেটাবেস ট্রানজ্যাকশন ইঞ্জিন বানাও!",
      en: "Engineer a concurrent in-memory MVCC store featuring version chains, Snapshot Isolation, write-conflict detection, and SSI write-skew prevention.",
    },
    skills: ["MVCC", "Snapshot Isolation", "Write-Skew / SSI", "Concurrency Control", "Deterministic Tests"],
    estimatedHours: "12–16 hrs",
    deliverables: [
      { bn: "প্রতিটি কী-এর জন্য timestamped version chain (`begin_ts`, `end_ts`, value/tombstone) যাতে রিডার রাইটারকে ব্লক না করে", en: "Per-key timestamped version chains (`begin_ts`, `end_ts`, value/tombstone) so readers never block writers" },
      { bn: "`BEGIN` / `READ` / `WRITE` / `COMMIT` / `ABORT` ইঞ্জিন + Snapshot Isolation ও প্রথম-কমিট জয়ী (write-write conflict) ডিটেকশন", en: "`BEGIN`/`READ`/`WRITE`/`COMMIT`/`ABORT` API with Snapshot Isolation and first-committer-wins conflict detection" },
      { bn: "হসপিটাল অন-কল Write-Skew রিপ্রো টেস্ট এবং হালকা `SIREAD`/rw-antidependency ট্র্যাকিং দিয়ে SSI মোড চালু করে বাগটি আটকানো + পুরনো ভার্সন GC", en: "Hospital on-call Write-Skew repro test defeated by an SSI rw-antidependency detector, plus safe garbage collection of dead versions" },
    ],
    interviewPitch: {
      bn: "ব্যাকএন্ড ও ডেটাবেস ইন্টারভিউতে PostgreSQL/MySQL আইসোলেশন লেভেল নিয়ে যেকোনো প্রশ্নে তুমি নিজের বানানো MVCC ও SSI কোডের রেফারেন্স দিতে পারবে!",
      en: "Turns abstract isolation-level questions into concrete code you shipped: version chains, non-blocking snapshots, conflict aborts, and SSI write-skew prevention.",
    },
  },
  {
    slug: "event-driven-order-ddd",
    trackId: 6,
    tier: "Expert",
    title: {
      bn: "Event-Driven Order Platform with DDD & Outbox",
      en: "Event-Driven Order Platform with DDD & Outbox",
    },
    tagline: {
      bn: "আলাদা DDD Bounded Context, Aggregate ইনভ্যারিয়েন্ট, Transactional Outbox, Idempotent Consumer এবং একটি পরিচ্ছন্ন Anti-Corruption Layer দিয়ে প্রোডাকশন-মানের অর্ডার সিস্টেম গড়ো!",
      en: "Architect an order platform spanning DDD bounded contexts with aggregate roots, transactional outbox, idempotent consumers, and an anti-corruption layer.",
    },
    skills: ["DDD Tactical/Strategic", "Aggregates", "Transactional Outbox", "Idempotent Consumers", "Anti-Corruption Layer"],
    estimatedHours: "14–18 hrs",
    deliverables: [
      { bn: "কমপক্ষে ২টি আলাদা Bounded Context (`Orders`, `Billing/Inventory`) — প্রতিটির নিজের Entity, Value Object ও Aggregate Root ইনভ্যারিয়েন্ট", en: "At least 2 decoupled Bounded Contexts (`Orders`, `Billing/Inventory`), each enforcing Entity, Value Object, and Aggregate Root invariants" },
      { bn: "ডুয়াল-রাইট বাগ এড়াতে Transactional Outbox টেবিল + ব্যাকগ্রাউন্ড রিলে পাবলিশার ও `message_id` দিয়ে Idempotent Consumer", en: "Transactional Outbox table + relay worker eliminating dual-write bugs, paired with deduplicating idempotent consumers" },
      { bn: "একটি ইচ্ছাকৃত অগোছালো মক লেগ্যাসি ERP/পেমেন্ট অ্যাডাপ্টার এবং তার সামনে পরিষ্কার Anti-Corruption Layer (ACL) + কন্ট্রাক্ট টেস্ট", en: "Mock messy legacy ERP adapter wrapped behind a strict Anti-Corruption Layer (ACL) verified by contract tests" },
    ],
    interviewPitch: {
      bn: "সিনিয়র আর্কিটেকচার ও সিস্টেম ডিজাইন ইন্টারভিউতে প্রমাণ করে তুমি শুধু মাইক্রোসার্ভিস আঁকো না — ডুয়াল-রাইট, ডুপ্লিকেট ইভেন্ট ও লেগ্যাসি ড্রিফট প্রোডাকশন-গ্রেড প্যাটার্নে সমাধান করো!",
      en: "Demonstrates senior architectural maturity: real bounded contexts, zero dual-write data loss via Outbox, safe message retries, and clean legacy isolation via ACL.",
    },
  },
];

function inferProjectLevel(project: PortfolioProject): ProjectLevel {
  if (project.level) return project.level;
  if (project.tier === "Apprentice") return "Beginner";
  if (project.tier === "Practitioner") return "Intermediate";
  return "Advanced";
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  ...CORE_PORTFOLIO_PROJECTS.map((p) => ({
    ...p,
    level: inferProjectLevel(p),
  })),
  ...GUIDED_PROJECT_BLUEPRINTS,
];

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
}

export function getProjectsForRole(roleSlug: string): PortfolioProject[] {
  return PORTFOLIO_PROJECTS.filter((p) => p.roleSlugs?.includes(roleSlug));
}
