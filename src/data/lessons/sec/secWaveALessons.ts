import type { BiText, LessonData, ReadingRef } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

const REF_OWASP_TM: ReadingRef = {
  title: "OWASP Threat Modeling Project & Threat Dragon",
  author: "OWASP Foundation",
  section: t("STRIDE, Trust Boundaries & Data Flow Diagrams", "STRIDE, Trust Boundaries & Data Flow Diagrams"),
  isFree: true,
  url: "https://owasp.org/www-project-threat-dragon/",
};

const REF_OWASP_WSTG: ReadingRef = {
  title: "OWASP Web Security Testing Guide (WSTG)",
  author: "OWASP Foundation",
  section: t("Structured Authorized Penetration Testing Methodology", "Structured Authorized Penetration Testing Methodology"),
  isFree: true,
  url: "https://owasp.org/www-project-web-security-testing-guide/",
};

const REF_OWASP_CHEAT: ReadingRef = {
  title: "OWASP Cheat Sheet Series",
  author: "OWASP Foundation",
  section: t("Secure Coding, Input Validation & Cloud Security", "Secure Coding, Input Validation & Cloud Security"),
  isFree: true,
  url: "https://cheatsheetseries.owasp.org/",
};

export const SEC_WAVE_A_LESSONS: LessonData[] = [
  // 1. Threat Modeling (STRIDE)
  {
    slug: "sec-threat-modeling-stride",
    stageId: 7,
    order: 710,
    codeMode: "tri-lang",
    title: t(
      "থ্রেট মডেলিং (STRIDE): Trust Boundary, DFD ও কোড লেখার আগেই ঝুঁকি ধরা",
      "Threat Modeling (STRIDE): Trust Boundaries, DFDs & Designing Out Flaws",
    ),
    shortTitle: t("Threat Modeling (STRIDE)", "Threat Modeling (STRIDE)"),
    summary: t(
      "কোড শেষ হওয়ার পর পেনটেস্ট নয় — ডিজাইন পর্যায়েই **Data Flow Diagram (DFD)** এঁকে প্রতিটি **Trust Boundary**-তে **STRIDE** (Spoofing, Tampering, Repudiation, Info Disclosure, DoS, Elevation of Privilege) যাচাই করো।",
      "Catch architectural security flaws before writing code using Data Flow Diagrams, Trust Boundaries, and OWASP's STRIDE checklist.",
    ),
    readMinutes: 20,
    difficulty: "Intermediate",
    prerequisites: ["zero-trust-iam-firewall"],
    whyItMatters: t(
      "আর্কিটেকচার লেভেলের ভুল (যেমন ভুল অথেনটিকেশন বাউন্ডারি বা অ-এনক্রিপ্টেড ইন্টারনাল RPC) কোড ফিক্স করে ঠিক করা ১০× দামি! **STRIDE** মাত্র ৩০ মিনিটের ডিজাইন রিভিউতে ৮০% বড় ঝুঁকি আগেই ধরে ফেলে।",
      "Design flaws cost 10× more to patch after launch than during a 30-minute STRIDE whiteboard review before sprint 1.",
    ),
    mentalModel: {
      heading: t("৪টি প্রশ্ন + ৬ অক্ষরের STRIDE লেন্স", "4 Questions & The 6-Letter STRIDE Lens"),
      paragraphs: [
        t(
          "**৪টি মৌলিক প্রশ্ন:** (১) আমরা কী বানাচ্ছি? (DFD আঁকো) (২) কী ভুল হতে পারে? (**STRIDE**) (৩) আমরা কী করব? (Mitigation) (৪) কাজটা ঠিকমতো করেছি তো? (Verify/Test!)।",
          "**Four Questions:** What are we building (DFD)? What can go wrong (STRIDE)? What will we do about it? Did we verify our controls?",
        ),
        t(
          "**STRIDE = ৬টি আক্রমণ শ্রেণি:** **S**poofing (পরিচয় নকল), **T**ampering (ডেটা বদল), **R**epudiation (কাজ অস্বীকার করা), **I**nformation Disclosure (তথ্য ফাঁস), **D**enial of Service (সার্ভিস ডাউন), **E**levation of Privilege (অ্যাডমিন ক্ষমতা দখল)।",
          "**STRIDE:** Spoofing (identity), Tampering (integrity), Repudiation (audit trail), Information Disclosure (confidentiality), Denial of Service (availability), Elevation of Privilege (authorization).",
        ),
        t(
          "**Trust Boundary হলো আসল ফোকাস:** যেখানে কম-বিশ্বস্ত ডেটা বেশি-বিশ্বস্ত জোনে প্রবেশ করে (Browser → API, API → DB, Webhook → Worker, **Untrusted Doc → LLM!**) — ঠিক ওই লাইনের ওপরেই সব কন্ট্রোল বসাও!",
          "**Trust Boundaries:** Focus intensely wherever data crosses privilege zones — browser → gateway, webhook → worker, or untrusted text → LLM prompt.",
        ),
      ],
      analogy: t(
        "বাড়ি বানানোর পর চোর ঢুকলে তালা বদলানোর বদলে, **নকশা আঁকার সময়ই** জানালা-দরজায় গ্রিল ও সিসিটিভি কোথায় বসবে তা ঠিক করা হলো **Threat Modeling**!",
        "Threat modeling places locks, alarms, and lighting on the architectural blueprint instead of retrofitting after a break-in.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি পেমেন্ট অ্যাডমিন প্যানেলে শক্তিশালী JWT ও RBAC আছে, কিন্তু কোন ইউজার কখন কার রিফান্ড অনুমোদন করেছে তার **কোনো অডিট লগ নেই**! STRIDE-এর কোন অক্ষরটি এখানে ব্যর্থ হয়েছে?",
        "An admin panel enforces strong MFA & RBAC, yet stores **zero immutable audit logs** of who approved refunds. Which STRIDE threat applies?",
      ),
      answer: t(
        "**Repudiation (R)!** কোনো অ্যাডমিন (বা কম্প্রোমাইজড অ্যাকাউন্ট) পরে সহজেই অস্বীকার করতে পারবে *‘আমি রিফান্ড করিনি!’* — সমাধান: **অ্যাপেন্ড-অনলি, টেম্পার-এভিডেন্ট অডিট লগ** (`actor_id, action, target_id, trace_id, timestamp`)!",
        "**Repudiation (`R`)!** Without tamper-evident audit logs, nobody can prove who executed a sensitive action after an incident.",
      ),
    },
    visualizerId: "zero-trust",
    visualizerIntro: t(
      "প্রতিটি Trust Boundary-তে কীভাবে যাচাইকরণ (mTLS/JWT/RBAC) বসিয়ে ল্যাটারাল মুভমেন্ট আটকানো হয় দেখো।",
      "Inspect trust-boundary verification points directly mirroring DFD threat modeling.",
    ),
    codeExample: {
      title: t("STRIDE Control Mapping (Tamper-Evident Audit Entry) — C / Rust / C#", "Tamper-Evident Audit & Trust Guard — C / Rust / C#"),
      description: t("Repudiation (`R`) ও Tampering (`T`) ঠেকাতে স্ট্রাকচার্ড অডিট ইভেন্ট প্যাটার্ন।", "Structured immutable audit record addressing STRIDE Repudiation."),
      c: {
        code: `#include <stdio.h>
int main(void) {
    // Emit structured immutable audit event to write-once log sink
    printf("{\\"actor\\":\\"u_42\\",\\"action\\":\\"refund\\",\\"target\\":\\"ord_99\\",\\"amount\\":5000}\\n");
    return 0;
}`,
        note: t("অডিট লগে কখনো পাসওয়ার্ড, JWT বা কার্ড নম্বর রাখবে না (**I**nformation Disclosure!)।", "Never write secrets, tokens, or PII into audit logs."),
        runCmd: "gcc audit.c -o audit && ./audit",
      },
      rust: {
        code: `struct AuditEvent<'a> { actor: &'a str, action: &'a str, target: &'a str }
fn main() {
    let e = AuditEvent { actor: "u_42", action: "refund", target: "ord_99" };
    println!("actor={} action={} target={}", e.actor, e.action, e.target);
}`,
        note: t("টাইপড স্ট্রাক্ট দিয়ে প্রতিটি সেন্সিটিভ অ্যাকশনে অডিট ফিল্ড বাধ্যতামূলক করো।", "Require actor, action, and target fields via strong types."),
        runCmd: "rustc audit.rs && ./audit",
      },
      csharp: {
        code: `public sealed record AuditEvent(string ActorId, string Action, string TargetId, DateTimeOffset AtUtc);
var evt = new AuditEvent("u_42", "refund.approved", "ord_99", DateTimeOffset.UtcNow);
Console.WriteLine(evt);`,
        note: t("সার্ভার সাইড `UtcNow` ও ভেরিফায়েড JWT `sub` ছাড়া অডিট লগ বিশ্বাসযোগ্য নয়।", "Always populate actor and timestamp server-side from verified claims."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("Trust Boundary আগে আঁকো", "Map Trust Boundaries First"), detail: t("যেখানেই বিশ্বাসযোগ্যতা বদলায়, ঠিক সেখানেই STRIDE প্রশ্ন করো।", "Focus review effort on cross-boundary data flows.") },
      { title: t("সব `STRIDE` অক্ষর যাচাই", "Cover All 6 Threats"), detail: t("Auth ঠিক থাকলেও প্রায়ই `R` (audit) ও `D` (rate limit) বাদ পড়ে যায়।", "Check availability and non-repudiation alongside auth.") },
      { title: t("Threat Model = Living Doc", "Keep It With Code"), detail: t("প্রতিটি বড় নতুন ফিচার/MCP টুলের আগে ১০ মিনিট আপডেট করো।", "Version threat models inside the repo alongside ADRs.") },
    ],
    tradeoffColumns: ["STRIDE Threat", "Violated Property", "Typical Control"],
    tradeoffs: [
      { label: t("Spoofing / Tampering", "S / T"), c: t("Auth / Integrity", "Identity/Data"), rust: t("OIDC, mTLS, HMAC/TLS", "Crypto"), csharp: t("Verify signatures strictly", "No unsigned claims") },
      { label: t("Repudiation / Info Leak", "R / I"), c: t("Non-repudiation / Privacy", "Audit/Leak"), rust: t("Immutable logs, encryption", "KMS"), csharp: t("Mask PII, generic errors", "No stack traces") },
      { label: t("DoS / Elev. of Priv.", "D / E"), c: t("Availability / AuthZ", "Limit/Scope"), rust: t("Rate limits, timeouts, RBAC", "Policy"), csharp: t("Per-resource ownership check", "Least privilege") },
    ],
    quiz: [
      { id: "sec-st-q1", question: t("কোনো ইউজার তার অর্ডার নিজে বাতিল করে পরে বললো ‘আমি করিনি’ — এবং সিস্টেমে কোনো অ্যাকশন লগ নেই! কোন STRIDE থ্রেট?", "A user cancels an order and denies doing it because no action log exists. Which STRIDE threat?"), options: [t("**Repudiation**", "**Repudiation**"), t("Spoofing", "Spoofing"), t("Denial of Service", "DoS")], correctIndex: 0, explanation: t("অপরিবর্তনীয় অডিট লগই Repudiation ঠেকায়।", "Tamper-evident audit trails provide non-repudiation.") },
      { id: "sec-st-q2", question: t("একটি API-র এরর রেসপন্সে ফুল SQL স্টেটমেন্ট ও সার্ভার ফাইল-পাথ রিটার্ন হচ্ছে। কোন STRIDE শ্রেণি?", "Returning full SQL queries and stack traces in HTTP 500 responses is:"), options: [t("**Information Disclosure**", "**Information Disclosure**"), t("Spoofing", "Spoofing"), t("Tampering", "Tampering")], correctIndex: 0, explanation: t("ক্লায়েন্টকে জেনেরিক এরর/ProblemDetails দাও ও বিস্তারিত লগ শুধু সার্ভারে রাখো।", "Return sanitized error IDs to callers; log details internally.") },
      { id: "sec-st-q3", question: t("একটি পাবলিক পেমেন্ট Webhook সিগনেচার (`HMAC`) চেক ছাড়াই ইনকামিং JSON বিশ্বাস করছে। কোন ২টি থ্রেট সরাসরি খোলা?", "Accepting unsigned incoming payment webhooks directly exposes:"), options: [t("**Spoofing** ও **Tampering**!", "**Spoofing** and **Tampering**!"), t("শুধু DoS", "Only DoS"), t("কোনো থ্রেট নেই", "None")], correctIndex: 0, explanation: t("যেকোনো অ্যাটাকার ভুয়া `\"status\": \"paid\"` পাঠাতে পারবে।", "Always verify webhook HMAC signatures with constant-time compare.") },
      { id: "sec-st-q4", question: t("Threat Modeling করার **সেরা সময়** কখন?", "Highest-leverage moment to run a STRIDE threat model?"), options: [t("**ডিজাইন / PR স্পেক পর্যায়ে** (কোড লেখার আগেই!)", "**During design review**, before writing implementation code!"), t("প্রোডাকশন হ্যাক হওয়ার ১ সপ্তাহ পর", "After a breach"), t("সর্বদা রিলিজের পর", "Post-launch only")], correctIndex: 0, explanation: t("আর্কিটেকচারাল গ্যাপ কোড লেখার আগে ঠিক করা সবচেয়ে সস্তা ও দ্রুত।", "Early fixes eliminate costly rework.") },
      { id: "sec-st-q5", question: t("AI অ্যাপে (RAG) কোনো পাবলিক PDF-এর ভেতরের টেক্সট LLM প্রম্পটে ঢুকছে — এই লাইনটিকে DFD-তে কী হিসেবে আঁকতে হবে?", "Public PDF text flowing into an LLM system prompt crosses which DFD element?"), options: [t("একটি ক্রিটিক্যাল **Trust Boundary** (Untrusted Data → Agent!)", "A critical **Trust Boundary** (untrusted input → agent)!"), t("১০০% বিশ্বস্ত ডাটা স্টোর", "Trusted store"), t("বাদ দেওয়া যায়", "Can omit")], correctIndex: 0, explanation: t("ইনডাইরেক্ট প্রম্পট ইনজেকশন এই ট্রাস্ট বাউন্ডারি দিয়েই প্রবেশ করে।", "Always treat external documents entering LLM context as untrusted.") },
    ],
    furtherReading: [REF_OWASP_TM, REF_OWASP_CHEAT],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি কী-কনসেপ্ট:", "Core concepts:"), terms: [{ term: "DFD", meaning: t("ডেটা কীভাবে প্রসেস, স্টোর ও নেটওয়ার্কে চলাচল করে তার সহজ ডায়াগ্রাম।", "Data Flow Diagram mapping actors, processes, stores & flows.") }, { term: "Trust Boundary", meaning: t("একটি ড্যাশড লাইন যেখানে বিশ্বাসের স্তর বদলায় (যেমন Internet ↔ API)।", "Dashed boundary marking a privilege or trust shift.") }, { term: "Mitigation", meaning: t("চিহ্নিত থ্রেট আটকানোর বাস্তব কোড/কনফিগ কন্ট্রোল।", "Concrete defense neutralizing a threat.") }] },
      naiveExample: { heading: t("ভুল: ‘এটা ইন্টারনাল সার্ভিস, তাই Auth লাগবে না!’", "Naive: Trusting Internal Networks Blindly"), intro: t("১টি পড কম্প্রোমাইজ হলেই অ্যাটাকার পুরো ইন্টারনাল নেটওয়ার্কে ঘুরে বেড়ায়।", "Flat internal trust enables instant lateral movement."), lang: "c", code: `/* BAD assumption: "Only our frontend calls /internal/refund" */`, output: `SSRF or compromised pod grants unauthenticated full refunds!`, whyItFailed: [t("Zero Trust মেনে প্রতিটি বাউন্ডারিতে Auth + AuthZ বসাও।", "Authenticate & authorize every internal hop.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: 15-Minute STRIDE Table", "Step 1: Boundary-First Walkthrough"), explain: t("প্রতিটি অ্যারো যা ট্রাস্ট বাউন্ডারি পার করে তার পাশে শুধু `S/T/R/I/D/E` লিখে ১ লাইনের ফিক্স যুক্ত করো।", "Keep threat models crisp, specific, and linked to Jira/PR checks."), lang: "c", code: `/* [Boundary: Webhook -> API] S: HMAC-SHA256 | D: Rate limit | R: Audit row */`, output: `Actionable security backlog in 15 minutes`, breakdown: [t("থ্রেট মডেল মানে ৫০ পেজের PDF নয় — ১ পেজের কাজের তালিকা!", "Short, living docs beat unread 50-page reports.")] }],
      traps: [
        { title: t("Trap 1: Unsigned Webhooks", "Spoofed Payment Confirmation"), severity: "security", lang: "csharp", incorrectCode: `app.MapPost("/webhook", (PayEvent e) => MarkPaid(e.OrderId));`, errorOutput: `Anyone marks any order paid with a fake curl POST!`, correctCode: `// Verify raw body HMAC-SHA256 using CryptographicOperations.FixedTimeEquals`, explanation: t("সর্বদা কনস্ট্যান্ট-টাইম সিগনেচার চেক করো।", "Authenticate webhook payloads cryptographically.") },
        { title: t("Trap 2: Leaking Stack Traces in Prod", "Info Disclosure"), severity: "security", lang: "csharp", incorrectCode: `app.UseDeveloperExceptionPage(); // in Production!`, errorOutput: `Exposes DLL versions, SQL queries & file paths to attackers`, correctCode: `// Return RFC 9457 ProblemDetails with TraceId only in Production`, explanation: t("বিস্তারিত এরর কেবল ইন্টারনাল লগে রাখো।", "Sanitize public error payloads.") },
        { title: t("Trap 3: Zero Audit Trail for Admin Actions", "Repudiation Gap"), severity: "security", lang: "rust", incorrectCode: `// delete_account(target_id) with zero actor audit record`, errorOutput: `Impossible to investigate insider abuse or compromised token!`, correctCode: `// Persist immutable (actor, action, target, ts, trace_id) record`, explanation: t("সব হাই-রিস্ক অপারেশনে অডিট ট্রেল বাধ্যতামূলক।", "Log privileged mutations immutably.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("আরও গভীরে:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** STRIDE-এর ৬টি অক্ষর। **Senior:** অডিট লগকে **tamper-evident** রাখতে write-once storage / hash chaining কেন লাগে? **Staff+:** AI এজেন্ট + MCP টুলের জন্য একটি ১-পেজের STRIDE মডেল আঁকলে সবচেয়ে ক্রিটিক্যাল ২টি থ্রেট কী (`I` PII exfil, `E` excessive agency)?", "**Staff+:** Prioritize Indirect Prompt Injection (`T`), PII Exfiltration (`I`), and Excessive Agency (`E`) in agentic threat models.") }], checklist: [t("সকল Trust Boundary চিহ্নিত।", "All trust boundaries drawn."), t("প্রতিটি থ্রেটের সাথে ভেরিফাইযোগ্য টেস্ট যুক্ত।", "Mitigations backed by tests.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: 1-Page STRIDE for Login Flow", "Mini Challenge: STRIDE Table for Auth"), prompt: t("তোমার যেকোনো API-র `Login + Password Reset` ফ্লোর জন্য প্রতিটি STRIDE অক্ষরে ১টি করে বাস্তব ঝুঁকি ও ফিক্স লেখো।", "Write a 6-row STRIDE table covering your login and password-reset flow."), hint: t("Password Reset লিংকে **short TTL + single-use token + rate limit** মিস করবে না!", "Cover enumeration (`I`), brute force (`D`), and token reuse (`S`)."), lang: "c", sampleSolution: `// S: MFA/strong hash | T: HTTPS | R: login audit | I: generic msg | D: rate limit | E: claim check`, variationTwists: [{ title: t("Add Threat Dragon", "Visual DFD"), prompt: t("OWASP Threat Dragon বা Mermaid-এ `Browser → Gateway → Auth → DB` ট্রাস্ট বাউন্ডারি আঁকো।", "Sketch trust boundaries cleanly.") }, { title: t("MCP Threat", "AI Boundary"), prompt: t("একটি RAG চ্যাটবটের জন্য ৩টি নতুন থ্রেট যুক্ত করো।", "Extend the model for untrusted RAG documents.") }] },
      nextBridge: { text: t("এবার দেখো নিরাপদ ও অনুমোদিত পরিবেশে কীভাবে দুর্বলতা যাচাই করবে: **Penetration Testing Methodology (OWASP WSTG)**!", "Next: structured, authorized penetration testing methodology (OWASP WSTG)."), nextSlug: "sec-pentesting-methodology-labs", nextTitle: t("Penetration Testing Basics", "Penetration Testing Basics") },
    },
  },

  // 2. Penetration Testing Basics (Authorized Methodology)
  {
    slug: "sec-pentesting-methodology-labs",
    stageId: 7,
    order: 711,
    codeMode: "tri-lang",
    title: t(
      "পেনিট্রেশন টেস্টিং বেসিক (OWASP WSTG): অনুমোদিত স্কোপ, Recon, ভ্যালিডেশন ও রিপোর্টিং",
      "Penetration Testing Basics (OWASP WSTG): Scope, Recon, Validation & Reporting",
    ),
    shortTitle: t("Penetration Testing Basics", "Penetration Testing Basics"),
    summary: t(
      "লিখিত অনুমতি ছাড়া স্ক্যানিং নয়! **OWASP WSTG** মেনে পেশাদার এথিক্যাল পেনটেস্টিংয়ের ৫টি ধাপ — **Rules of Engagement → Recon → Hypothesis Testing → Proof-of-Concept → Remediation Report**।",
      "Learn ethical, authorized pentesting using OWASP WSTG: written scope/RoE, passive/active recon, verifying IDOR/auth/injection safely, and writing actionable remediation reports.",
    ),
    readMinutes: 20,
    difficulty: "Intermediate",
    prerequisites: ["sec-threat-modeling-stride"],
    whyItMatters: t(
      "পেনটেস্টিং মানে র‍্যান্ডম টুল চালানো নয় — এটি **শৃঙ্খলাবদ্ধ ইঞ্জিনিয়ারিং ভেরিফিকেশন**! আর নিজের API-তে ডেভেলপার হিসেবে বেসিক WSTG চেক চালাতে পারলেই রিলিজের আগে ৯০% ক্রিটিকাল বাগ ধরা পড়ে।",
      "Developers who run basic WSTG checks against their own staging apps catch broken access control, leaked secrets, and injection flaws long before external attackers do.",
    ),
    mentalModel: {
      heading: t("অনুমতি (Scope) → বোঝা (Recon) → প্রমাণ (PoC) → সমাধান (Report)", "Authorize → Map → Prove Safely → Fix"),
      paragraphs: [
        t(
          "**Golden Rule (লিখিত অনুমতি / RoE):** যেকোনো সিস্টেম (এমনকি ক্লাউডের নিজের সার্ভিসও!) স্ক্যান করার আগে **লিখিত Scope ও Rules of Engagement** বাধ্যতামূলক। শেখার জন্য কেবল **নিজের লোকাল অ্যাপ / OWASP Juice Shop / অনুমোদিত ল্যাব** ব্যবহার করো!",
          "**Authorization First:** Never test targets without explicit written scope. Practice strictly against your own local apps or intentionally vulnerable labs (e.g. OWASP Juice Shop).",
        ),
        t(
          "**৫টি কাঠামোবদ্ধ ধাপ (OWASP WSTG):** (1) **Recon & Mapping** (এন্ডপয়েন্ট, রোল, ইনপুট), (2) **Auth & Session Testing** (JWT/cookie/reset), (3) **AuthZ / IDOR Testing** (`User A` টোকেন দিয়ে `User B`-এর ID!), (4) **Input & Business Logic** (প্যারামিটার, রেট-লিমিট, নেগেটিভ পরিমাণ), (5) **Minimal PoC & Fix Report**।",
          "**WSTG Workflow:** Map endpoints & roles → test Auth/Sessions → test **AuthZ/IDOR** across two accounts → verify inputs & business logic (`qty = -1`) → write a minimal PoC + severity + exact fix.",
        ),
        t(
          "**বিজনেস লজিক বাগ (টুল যা ধরে না!):** অটোমেটেড স্ক্যানার `SQLi` খুঁজতে পারে — কিন্তু `quantity: -5` দিয়ে কার্টে টাকা *বাড়িয়ে নেওয়া* বা `coupon` দুবার অ্যাপ্লাই করা কেবল মানুষের চিন্তাশক্তিই ধরে!",
          "**Business Logic Testing:** Automated scanners catch syntax flaws; human testers catch `quantity: -5`, race-condition double coupons, and cross-tenant IDOR!",
        ),
      ],
      analogy: t(
        "এথিক্যাল পেনটেস্টার হলো **ব্যাংকের ভাড়া করা নিরাপত্তা পরীক্ষক** — সে তালা ভাঙতে পারে কিনা যাচাই করে **কোনো টাকা না নিয়েই** মালিককে রিপোর্ট দেয় ঠিক কীভাবে তালাটা শক্ত করতে হবে!",
        "An ethical pentester inspects the bank's doors under contract, proves a latch is weak without taking a cent, and hands over a blueprint to reinforce it.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি ই-কমার্স সাইটের `POST /cart/checkout` এন্ডপয়েন্টে WAF ও প্যারামিটারাইজড SQL আছে — কিন্তু একজন টেস্টার `{\"itemId\": 10, \"quantity\": -2, \"unitPrice\": 100}` পাঠিয়ে **`-200` ক্রেডিট** পেয়ে গেল! অটোমেটেড স্ক্যানার কেন এটি ধরেনি?",
        "An app passes automated DAST scans with parameterized SQL, yet sending `quantity: -2` produces a `-200` credit! Why did scanners miss it?",
      ),
      answer: t(
        "**এটি Business Logic Flaw!** স্ক্যানার `SQLi`/`XSS` সিনট্যাক্স পে-লোড টেস্ট করে; কিন্তু **`quantity > 0` ও সার্ভার-সাইড প্রাইস লুকআপ** না থাকা কেবল **ম্যানুয়াল WSTG বিজনেস-লজিক টেস্টেই** ধরা পড়ে!",
        "**Business Logic Flaw!** Scanners hunt syntax errors, not domain invariants like `quantity > 0` or server-derived prices.",
      ),
    },
    visualizerId: "web-owasp",
    visualizerIntro: t(
      "WSTG টেস্ট কেসগুলো কীভাবে OWASP Top 10 অ্যাটাক সারফেস (IDOR, Injection, Auth) ম্যাপ করে দেখে নাও।",
      "Cross-reference OWASP WSTG verification steps against core Top 10 risks.",
    ),
    codeExample: {
      title: t("Defensive Business-Logic & AuthZ Check — C / Rust / C#", "Preventing IDOR & Negative Quantity — C / Rust / C#"),
      description: t("পেনটেস্টে ধরা পড়া সবচেয়ে সাধারণ ২টি বাগ (নেগেটিভ পরিমাণ ও IDOR) রোধের ক্লিন কোড।", "Enforce positive quantities, server-side pricing, and tenant/owner checks."),
      c: {
        code: `#include <stdio.h>
static int validate_checkout(int qty, long user_id, long owner_id) {
    if (qty <= 0 || qty > 100) return 0;     /* block negative/absurd qty */
    if (user_id != owner_id) return 0;       /* block IDOR / BOLA */
    return 1;
}
int main(void) {
    printf("neg=%d idor=%d ok=%d\\n",
           validate_checkout(-2, 1, 1), validate_checkout(1, 2, 1), validate_checkout(2, 1, 1));
    return 0;
}`,
        note: t("ক্লায়েন্ট-প্রদত্ত `unitPrice` বা `total` কখনো বিশ্বাস করবে না — সবসময় DB থেকে নাও!", "Never accept unit price or total from the client payload."),
        runCmd: "gcc pentest_fix.c -o pentest_fix && ./pentest_fix",
      },
      rust: {
        code: `fn checkout_ok(qty: i32, caller: u64, owner: u64) -> Result<(), &'static str> {
    if !(1..=100).contains(&qty) { return Err("invalid qty"); }
    if caller != owner { return Err("forbidden"); }
    Ok(())
}
fn main() { println!("{:?} {:?}", checkout_ok(-1, 1, 1), checkout_ok(2, 1, 1)); }`,
        note: t("পজিটিভ রেঞ্জ গার্ড ও ওনারশিপ চেক সবসময় রিগ্রেশন টেস্টে পিন করে রাখো।", "Pin every pentest finding with a permanent automated regression test."),
        runCmd: "rustc pentest_fix.rs && ./pentest_fix",
      },
      csharp: {
        code: `bool CanCheckout(int qty, Guid callerId, Guid ownerId) =>
    qty is > 0 and <= 100 && callerId == ownerId;
Console.WriteLine($"neg={CanCheckout(-2, Guid.Empty, Guid.Empty)}");`,
        note: t("প্রতিটি ফিক্সড বাগের জন্য একটি xUnit নেগেটিভ টেস্ট যোগ করো যাতে রিগ্রেশন না হয়।", "Add negative authorization & invariant tests for every finding."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("লিখিত Scope = প্রথম শর্ত", "Authorization Always First"), detail: t("নিজের লোকাল/অনুমোদিত ল্যাব ছাড়া কখনোই অন্য সাইটে টেস্ট চালাবে না।", "Written Rules of Engagement protect both tester and target.") },
      { title: t("২-অ্যাকাউন্ট IDOR টেস্ট", "Test Cross-User Access"), detail: t("`User A` ও `User B` বানিয়ে `A`-এর টোকেন দিয়ে `B`-এর প্রতিটা এন্ডপয়েন্ট চেক করো।", "The single highest-yield manual API check.") },
      { title: t("Minimal PoC + Regression Test", "Never Only Report"), detail: t("ফিক্স করার পর সেটি যেন ফিরে না আসে — CI টেস্টে লক করে দাও।", "Turn every pentest report item into an automated CI test.") },
    ],
    tradeoffColumns: ["Testing Type", "Best At Catching", "Blind Spot"],
    tradeoffs: [
      { label: t("Automated DAST Scanner", "DAST"), c: t("Headers, known CVEs, XSS", "Breadth"), rust: t("Misses IDOR & logic flaws", "Context-blind"), csharp: t("Great CI baseline", "Fast repeat") },
      { label: t("Manual WSTG Pentest", "Manual WSTG"), c: t("IDOR, race, negative qty", "Depth"), rust: t("Time-intensive", "Cost"), csharp: t("Pre-launch critical APIs", "High signal") },
    ],
    quiz: [
      { id: "sec-pt-q1", question: t("যেকোনো পেনিট্রেশন টেস্ট শুরু করার আগে **বাধ্যতামূলক প্রথম ধাপ** কোনটি?", "Mandatory step zero before running any security test or scan?"), options: [t("লিখিত অনুমতি ও **Scope / Rules of Engagement** নিশ্চিত করা!", "Obtaining explicit written authorization and **Scope / RoE**!"), t("পোর্ট স্ক্যান চালু করা", "Start port scanning"), t("প্রোডাকশন DB ডাম্প নেওয়া", "Dump production DB")], correctIndex: 0, explanation: t("অনুমতি ছাড়া স্ক্যান করা বেআইনি ও অনৈতিক।", "Written scope defines allowed targets and limits.") },
      { id: "sec-pt-q2", question: t("কোন বাগটি **স্বয়ংক্রিয় DAST স্ক্যানার** প্রায়ই মিস করে কিন্তু ২টি টেস্ট অ্যাকাউন্ট দিয়ে ম্যানুয়ালি সাথে সাথে ধরা যায়?", "Which critical bug do automated scanners routinely miss that a 2-account manual check catches instantly?"), options: [t("**IDOR / Broken Object Level Authorization** (এবং নেগেটিভ `quantity` লজিক!)", "**IDOR / BOLA** and business-logic flaws (`quantity: -5`)!"), t("মেয়াদোত্তীর্ণ TLS সার্টিফিকেট", "Expired TLS cert"), t("মিসিং `X-Content-Type-Options`", "Missing header")], correctIndex: 0, explanation: t("স্ক্যানার জানে না কোন রিসোর্সটি কার মালিকানাধীন।", "Automated tools lack multi-tenant ownership semantics.") },
      { id: "sec-pt-q3", question: t("একটি ভালো পেনটেস্ট রিপোর্টে ‘Critical SQLi পাওয়া গেছে’ লেখার পর কী থাকলে ডেভেলপার টিম সবচেয়ে দ্রুত ফিক্স করতে পারে?", "What makes a pentest finding immediately actionable for engineers?"), options: [t("ন্যূনতম **Reproducible PoC**, Severity, প্রভাব এবং **স্পষ্ট Remediation**!", "Minimal reproducible **PoC**, severity, impact & **specific remediation**!"), t("শুধু ভয়ের ভাষায় স্ক্রিনশট", "Alarmist screenshot only"), t("হাজার লাইনের কাঁচা টুল আউটপুট", "Raw scanner dump")], correctIndex: 0, explanation: t("স্পষ্ট PoC ছাড়া বাগ রিপ্রোডিউস ও ভেরিফাই করা যায় না।", "Concise PoCs accelerate remediation drastically.") },
      { id: "sec-pt-q4", question: t("একটি কুপন কোড একই সেকেন্ডে ১০টি প্যারালাল রিকোয়েস্ট পাঠিয়ে ৫ বার রিডিম করা সম্ভব হলো! এটি কোন শ্রেণির বাগ?", "Redeeming a single-use coupon 5 times via 10 parallel requests is a:"), options: [t("**Race Condition (TOCTOU)** বিজনেস-লজিক দুর্বলতা!", "**Race Condition (TOCTOU)** flaw!"), t("XSS", "XSS"), t("DNS spoofing", "DNS spoofing")], correctIndex: 0, explanation: t("DB-তে `UPDATE ... WHERE used = false` বা ইউনিক কনস্ট্রেইন্ট দিয়ে অ্যাটমিক করো।", "Enforce single-use redemption atomically in the DB.") },
      { id: "sec-pt-q5", question: t("প্রোডাকশনে একটি বাগ ফিক্স করার পর সেটি ভবিষ্যতে আবার ফিরে আসা আটকানোর সেরা উপায়?", "Best way to ensure a patched pentest finding never silently regresses?"), options: [t("CI-তে একটি **স্বয়ংক্রিয় নেগেটিভ রিগ্রেশন টেস্ট** যোগ করা!", "Add an **automated negative regression test** to CI!"), t("উইকিতে নোট লিখে ভুলে যাওয়া", "Wiki note only"), t("বছরে ১ বার ম্যানুয়াল চেক", "Annual manual check")], correctIndex: 0, explanation: t("প্রতিটি সিকিউরিটি ফিক্সের জন্য ১টি অটোমেটেড টেস্ট = স্থায়ী সুরক্ষা।", "Lock fixes permanently in your test suite.") },
    ],
    furtherReading: [REF_OWASP_WSTG, REF_OWASP_CHEAT],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি কী-কনসেপ্ট:", "Core concepts:"), terms: [{ term: "RoE", meaning: t("Rules of Engagement — কোন IP/URL/সময়ে টেস্ট বৈধ তার লিখিত চুক্তি।", "Written rules bounding authorized testing.") }, { term: "TOCTOU", meaning: t("Time-Of-Check to Time-Of-Use — চেক ও আপডেটের মাঝের ফাঁকে রেস কন্ডিশন।", "Race window between validating and mutating state.") }, { term: "PoC", meaning: t("Proof of Concept — বাগটি সত্যিই আছে তা দেখানোর ক্ষুদ্রতম নিরাপদ প্রমাণ।", "Minimal harmless demonstration confirming a vulnerability.") }] },
      naiveExample: { heading: t("ভুল: ক্লায়েন্ট থেকে `price` নেওয়া ও Check-Then-Act কুপন", "Naive: Trusting Client Price & Non-Atomic Coupon Check"), intro: t("দুটিই বাস্তব প্রোডাকশনে লাখ লাখ টাকা ক্ষতির #১ কারণ।", "High-impact logic flaws missed by syntax scanners."), lang: "c", code: `/* BAD: if (!coupon.used) { apply_discount(); coupon.used = true; } */`, output: `10 parallel requests redeem one coupon 5 times!`, whyItFailed: [t("ডাটাবেস লেভেলে অ্যাটমিক শর্তযুক্ত `UPDATE` ও `RETURNING` ব্যবহার করো।", "Use atomic conditional DB update inside a transaction.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: Safe 2-Account Staging Drill", "Step 1: Self-Test Before Release"), explain: t("স্টেজিংয়ে ২টি টেস্ট ইউজার বানিয়ে `User A`-এর JWT দিয়ে `GET/PUT/DELETE /orders/{userB_orderId}` চেক করো।", "Five minutes catches BOLA before any attacker does."), lang: "c", code: `/* Expect HTTP 403/404 — NEVER 200 OK with User B data! */`, output: `Passes BOLA/IDOR check cleanly`, breakdown: [t("এটি CI-এর ইন্টিগ্রেশন টেস্টেও স্বয়ংক্রিয়ভাবে যুক্ত করা যায়।", "Automate cross-tenant denial assertions in CI.")] }],
      traps: [
        { title: t("Trap 1: Trusting Client-Sent `unitPrice`", "Price Tampering"), severity: "security", lang: "csharp", incorrectCode: `var total = req.UnitPrice * req.Qty;`, errorOutput: `Attacker pays $0.01 for a $1,000 laptop!`, correctCode: `var price = await db.Products.Where(p => p.Id == req.Id).Select(p => p.Price).SingleAsync();`, explanation: t("দাম ও ডিসকাউন্ট সবসময় সার্ভারে হিসাব করো।", "Derive all monetary math server-side.") },
        { title: t("Trap 2: Scanning Without Written Scope", "Legal & Outage Risk"), severity: "security", lang: "c", incorrectCode: `/* Running aggressive load/vuln scanner against unapproved live target */`, errorOutput: `Service outage & serious legal violation!`, correctCode: `/* Practice strictly on local Docker labs or written-scope staging */`, explanation: t("এথিক্যাল বাউন্ডারি কখনো লঙ্ঘন করবে না।", "Stay strictly inside written scope.") },
        { title: t("Trap 3: Check-Then-Act Coupon TOCTOU", "Multi-Redeem Race"), severity: "crash", lang: "rust", incorrectCode: `// SELECT used -> if !used -> UPDATE used = true (two queries!)`, errorOutput: `Concurrent requests redeem single-use promo repeatedly!`, correctCode: `// UPDATE coupons SET used = true WHERE code = $1 AND used = false RETURNING id`, explanation: t("একটি অ্যাটমিক SQL স্টেটমেন্টেই রেস বন্ধ হয়।", "Collapse check + update into one atomic DB write.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("আরও গভীরে:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** `DAST` বনাম `SAST` বনাম `Manual Pentest`? **Senior:** CVE প্যাচ আসার পর ডিপেন্ডেন্সি ট্রিতে লুকানো ট্রানজিটিভ বাগ কীভাবে ট্র্যাক করবে (**SBOM + Dependabot/Trivy**)? **Staff+:** Bug Bounty প্রোগ্রাম চালানোর সময় ডুপ্লিকেট/লো-ভ্যালু নয়েজ সামলে কীভাবে প্রোডাক্ট সিকিউরিটি টিমের ROI বাড়াবে?", "**Staff+:** Pair automated SAST/SCA gates in CI with scoped annual pentests focused on authZ and business logic.") }], checklist: [t("লিখিত RoE নিশ্চিত।", "Confirmed written scope."), t("IDOR, negative qty, ও TOCTOU রিগ্রেশন টেস্ট।", "Covered logic & authZ flaws.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Self-Audit 1 Endpoint", "Mini Challenge: Mini WSTG Checklist"), prompt: t("তোমার যেকোনো ১টি প্রজেক্ট API এন্ডপয়েন্টে ৪টি চেক চালাও: unauth, cross-user IDOR, negative/huge input, ও rate limit।", "Run 4 safe checks against your own local API endpoint and note fixes."), hint: t("প্রতিটি চেকের প্রত্যাশিত কোড (`401`/`403`/`400`/`429`) যাচাই করো।", "Confirm exact HTTP status codes."), lang: "c", sampleSolution: `// Unauth->401 | IDOR->403/404 | qty=-1->400 | burst->429`, variationTwists: [{ title: t("Race Test", "Coupon Concurrency"), prompt: t("একটি সিঙ্গেল-ইউজ রিসোর্সে ৫টি সমান্তরাল কল পাঠিয়ে ঠিক ১টি `200` নিশ্চিত করো।", "Verify atomic single-use semantics.") }, { title: t("Write Regression", "Automate in CI"), prompt: t("যেকোনো একটি চেককে অটোমেটেড ইউনিট/ইন্টিগ্রেশন টেস্টে রূপান্তর করো।", "Lock check into CI permanently.") }] },
      nextBridge: { text: t("এবার দেখো কোড ও ক্লাউড লেভেলে প্রতিরোধের মূল সূত্র: **Secure Coding Practices & Cloud Security**!", "Next: Secure Coding Practices & Cloud Security (IAM, KMS, CSPM & least privilege)."), nextSlug: "sec-secure-coding-cloud-iam", nextTitle: t("Secure Coding & Cloud Security", "Secure Coding & Cloud Security") },
    },
  },

  // 3. Secure Coding Practices & Cloud Security
  {
    slug: "sec-secure-coding-cloud-iam",
    stageId: 7,
    order: 712,
    codeMode: "tri-lang",
    title: t(
      "সিকিউর কোডিং প্র্যাকটিস ও ক্লাউড সিকিউরিটি: IAM Least Privilege, KMS, Secret Hygiene ও Metadata Defense",
      "Secure Coding & Cloud Security: Least-Privilege IAM, KMS & Secret Hygiene",
    ),
    shortTitle: t("Secure Coding & Cloud Security", "Secure Coding & Cloud Security"),
    summary: t(
      "Allowlist ইনপুট ভ্যালিডেশন, পাসওয়ার্ড হ্যাশিং (**Argon2id**), কনস্ট্যান্ট-টাইম তুলনা, **Cloud IAM Least Privilege** (কখনোই `\"Action\": \"*\"` নয়!), **KMS/Secrets**, **IMDSv2** ও **CSPM** গার্ডরেইল।",
      "Hardwire secure defaults: allowlist validation, Argon2id hashing, constant-time compares, least-privilege Cloud IAM, KMS secret rotation, IMDSv2, and automated CSPM scanning.",
    ),
    readMinutes: 21,
    difficulty: "Intermediate",
    prerequisites: ["sec-pentesting-methodology-labs"],
    whyItMatters: t(
      "আধুনিক ডেটা ব্রিচের ৭০%+ হয় কোনো জিরো-ডে নয় — বরং **পাবলিক S3/Blob বাকেট**, **ফাঁস হওয়া `.env` কী**, **`AdministratorAccess` ওভার-প্রিভিলেজড IAM রোল**, অথবা দুর্বল ইনপুট ভ্যালিডেশন থেকে!",
      "Most real-world breaches stem from basic misconfigurations — public storage buckets, wildcard IAM policies, leaked keys, or weak password hashing — not exotic zero-days.",
    ),
    mentalModel: {
      heading: t("ডিফেন্স-ইন-ডেপথ: কোডে নিরাপদ ডিফল্ট + ক্লাউডে সর্বনিম্ন অনুমতি", "Secure Code Defaults + Least-Privilege Cloud"),
      paragraphs: [
        t(
          "**সিকিউর কোডিংয়ের ৩টি সোনার নিয়ম:** (1) **Allowlist Validation** (যা অনুমোদিত শুধু তাই ঢুকবে, blocklist নয়!), (2) **Argon2id / bcrypt** (কখনোই MD5/SHA256 দিয়ে পাসওয়ার্ড নয়!), (3) **Constant-Time Compare** (API কী/HMAC মেলাতে টাইমিং অ্যাটাক বন্ধ!)।",
          "**Code Hygiene:** Prefer allowlists over blocklists, hash passwords strictly with Argon2id/scrypt/bcrypt, and verify tokens/HMACs using constant-time equality.",
        ),
        t(
          "**Cloud IAM Least Privilege:** কখনোই `" + `"Action": "*", "Resource": "*"` + "` দেবে না! প্রতিটি সার্ভিস অ্যাকাউন্টকে কেবল তার নির্দিষ্ট বাকেট/কিউ/টেবিলের অনুমতি দাও — আর **ক্লাউড কী-র বদলে OIDC / Managed Identity** ব্যবহার করো!",
          "**Least-Privilege IAM:** Ban wildcard `\"*\"` permissions. Scope service roles strictly to one bucket/queue/secret, and prefer short-lived OIDC/Managed Identity tokens over static IAM keys.",
        ),
        t(
          "**IMDSv2 ও Storage Defaults:** ক্লাউড VM-এ **IMDSv2** বাধ্যতামূলক করো যাতে SSRF করে মেটাডেটা টোকেন চুরি না হয়; সব বাকেটে **Block Public Access** ও **KMS Encryption** অন রাখো — আর **CSPM / Checkov / tfsec** দিয়ে CI-তেই ভুল কনফিগ আটকাও!",
          "**Cloud Guardrails:** Enforce IMDSv2 against SSRF credential theft, block public storage buckets by default, encrypt with KMS, and scan IaC automatically in CI.",
        ),
      ],
      analogy: t(
        "অফিসের ক্লিনারকে **মাস্টার চাবি (`*:*`)** দেওয়ার বদলে শুধু নির্দিষ্ট রুমের সময়সীমিত কার্ড দেওয়া = **Cloud IAM Least Privilege**!",
        "Handing a contractor a time-limited keycard for one room instead of the master skeleton key captures least-privilege IAM.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একজন ডেভেলপার `HMAC` সিগনেচার মেলাতে **`if (sig == expected)`** ব্যবহার করেছে — এবং পাসওয়ার্ড হ্যাশ করেছে **`SHA-256(password)`** দিয়ে। এখানে কয়টি গুরুতর নিরাপত্তা দুর্বলতা আছে?",
        "A service compares webhook HMACs using `sig == expected` and stores passwords as `SHA-256(password)`. Which two flaws exist?",
      ),
      answer: t(
        "**দুটোই মারাত্মক!** ১) `==` প্রথম অমিল বাইটেই রিটার্ন করে (**Timing Side-Channel Attack**) — কনস্ট্যান্ট-টাইম তুলনা (`FixedTimeEquals` / `hmac.compare_digest`) লাগে! ২) দ্রুত `SHA-256` (সাল্টহীন!) GPU দিয়ে বিলিয়ন/সেকেন্ডে ক্র্যাক হয় — **`Argon2id`** ব্যবহার করো!",
        "**Two classic flaws!** (1) Standard `==` leaks matching prefix bytes via timing — use constant-time comparison! (2) Fast unsalted `SHA-256` falls instantly to GPU cracking — use **`Argon2id`**!",
      ),
    },
    visualizerId: "zero-trust",
    visualizerIntro: t(
      "সর্বনিম্ন অনুমতি (Least Privilege) ও প্রতিটি বাউন্ডারিতে স্বাধীন কন্ট্রোল (Defense-in-Depth) দেখে নাও।",
      "Visualize layered least-privilege controls minimizing blast radius after compromise.",
    ),
    codeExample: {
      title: t("Constant-Time Secret Comparison & Safe Path Allowlist — C / Rust / C#", "Constant-Time Compare & Hygiene — C / Rust / C#"),
      description: t("টাইমিং অ্যাটাক-প্রতিরোধী বাইট তুলনা ও পাথ ট্রাভার্সাল (`../`) প্রতিরোধ।", "Prevent timing leaks when verifying HMACs/tokens across C, Rust, and C#."),
      c: {
        code: `#include <stddef.h>
#include <stdint.h>
#include <stdio.h>

static int ct_equal(const uint8_t *a, const uint8_t *b, size_t n) {
    uint8_t diff = 0;
    for (size_t i = 0; i < n; i++) diff |= (uint8_t)(a[i] ^ b[i]);
    return diff == 0; /* always inspects all n bytes! */
}
int main(void) {
    const uint8_t x[4] = {1,2,3,4}, y[4] = {1,2,3,5};
    printf("equal=%d\\n", ct_equal(x, y, 4));
    return 0;
}`,
        note: t("প্রোডাকশনে নিজের ক্রিপ্টো না লিখে OpenSSL `CRYPTO_memcmp` বা `libsodium` ব্যবহার করো!", "In production prefer audited primitives like `CRYPTO_memcmp` or `sodium_memcmp`."),
        runCmd: "gcc -O2 sec_cmp.c -o sec_cmp && ./sec_cmp",
      },
      rust: {
        code: `fn ct_eq(a: &[u8], b: &[u8]) -> bool {
    if a.len() != b.len() { return false; }
    a.iter().zip(b).fold(0u8, |acc, (x, y)| acc | (x ^ y)) == 0
}
fn main() { println!("eq={}", ct_eq(b"tok1", b"tok2")); }`,
        note: t("Rust-এ `subtle::ConstantTimeEq` ও `argon2` ক্রেট প্রোডাকশন স্ট্যান্ডার্ড।", "Use `subtle::ConstantTimeEq` and `argon2` crates in production."),
        runCmd: "rustc sec_cmp.rs && ./sec_cmp",
      },
      csharp: {
        code: `using System.Security.Cryptography;
bool ok = CryptographicOperations.FixedTimeEquals(
    "secret-a"u8, "secret-b"u8);
Console.WriteLine($"eq={ok}");`,
        note: t(".NET-এ বিল্ট-ইন `CryptographicOperations.FixedTimeEquals` আছে!", "Use .NET's built-in `FixedTimeEquals` directly."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("`Argon2id` > `SHA-256`/`MD5`", "Memory-Hard Password Hash"), detail: t("সাল্টেড ও মেমোরি-হার্ড হ্যাশ GPU ব্রুট-ফোর্সকে অকার্যকর করে।", "Fast hashes let attackers crack leaked tables in minutes.") },
      { title: t("`FixedTimeEquals`", "Zero Timing Leaks"), detail: t("সিগনেচার/টোকেন তুলনায় কখনো সাধারণ `==` ব্যবহার করবে না।", "Always compare cryptographic MACs in constant time.") },
      { title: t("No Wildcard IAM (`*:*`)", "Least-Privilege Cloud"), detail: t("OIDC/Managed Identity + Block Public Bucket + IMDSv2 + IaC স্ক্যানিং।", "Eliminate static keys and overly broad cloud roles.") },
    ],
    tradeoffColumns: ["Security Area", "Weak Shortcut", "Hardened Default"],
    tradeoffs: [
      { label: t("Password Hashing", "Passwords"), c: t("MD5 / plain SHA-256", "Cracked fast"), rust: t("Argon2id / bcrypt / scrypt", "Memory-hard"), csharp: t("OWASP standard", "Unique salt") },
      { label: t("Cloud Auth", "Cloud IAM"), c: t("Long-lived IAM key in .env", "Leaks easily"), rust: t("OIDC / Managed Identity", "Short-lived"), csharp: t("No static secret", "Auto-rotated") },
    ],
    quiz: [
      { id: "sec-cs-q1", question: t("পাসওয়ার্ড স্টোর করার জন্য `SHA-256(password)` নিরাপদ **নয়** কেন?", "Why is unsalted `SHA-256(password)` unsuitable for storing user passwords?"), options: [t("এটি অত্যন্ত **দ্রুত** ও সাল্টহীন — GPU/রেইনবো টেবিল দিয়ে বিলিয়ন হ্যাশ/সেকেন্ডে ক্র্যাক হয় (**Argon2id** লাগে!)", "It is far too **fast** and unsalted — crackable at billions/sec on GPUs!"), t("এটি রিভার্সিবল এনক্রিপশন", "It's reversible"), t("শুধু ৬ অক্ষর সাপোর্ট করে", "6-char limit")], correctIndex: 0, explanation: t("পাসওয়ার্ডে মেমোরি-হার্ড ও স্লো হ্যাশ (`Argon2id`/`bcrypt`) বাধ্যতামূলক।", "Use memory-hard salted hashes.") },
      { id: "sec-cs-q2", question: t("কোন AWS/Cloud কনফিগারেশনটি SSRF অ্যাটাক দিয়ে **VM মেটাডেটা টোকেন চুরি** নাটকীয়ভাবে কঠিন করে দেয়?", "Which VM metadata setting strongly hardens against SSRF credential theft?"), options: [t("**IMDSv2** বাধ্যতামূলক করা (`session token PUT` লাগে!)", "Enforcing **IMDSv2** (requires session-token `PUT`)!"), t("পোর্ট ২২ সবার জন্য খোলা রাখা", "Open SSH 0.0.0.0/0"), t("রুট অ্যাকাউন্ট ব্যবহার", "Use root user")], correctIndex: 0, explanation: t("সাধারণ GET-ভিত্তিক SSRF `IMDSv2`-এর সেশন টোকেন পায় না।", "IMDSv2 blocks simple GET-based SSRF metadata reads.") },
      { id: "sec-cs-q3", question: t("একটি ফাইল ডাউনলোড API `path = \"/uploads/\" + req.filename` ব্যবহার করছে — অ্যাটাকার কী পাঠালে `/etc/passwd` পড়বে?", "Joining `\"/uploads/\" + req.filename` allows reading `/etc/passwd` via:"), options: [t("**Path Traversal (`../../etc/passwd`)** — ক্যানোনিকাল পাথ বেস ডিরেক্টরির ভেতর আছে কি না যাচাই করো!", "**Path Traversal (`../../etc/passwd`)** — canonicalize & verify prefix!"), t("DNS spoofing", "DNS spoofing"), t("ARP poisoning", "ARP poisoning")], correctIndex: 0, explanation: t("`realpath` / `Path.GetFullPath` নিয়ে বেস ডিরেক্টরি বাউন্ডারি চেক করো।", "Canonicalize paths and enforce strict root-prefix containment.") },
      { id: "sec-cs-q4", question: t("একটি ব্যাকএন্ড সার্ভিসের IAM পলিসিতে `\"Action\": \"*\", \"Resource\": \"*\"` থাকলে কোন নিরাপত্তা নীতি ভঙ্গ হয়?", "Granting `\"Action\": \"*\", \"Resource\": \"*\"` to a microservice violates:"), options: [t("**Principle of Least Privilege** (১টি বাগ মানেই পুরো ক্লাউড অ্যাকাউন্ট দখল!)", "**Principle of Least Privilege**!"), t("DRY নীতি", "DRY"), t("Eventual Consistency", "Eventual consistency")], correctIndex: 0, explanation: t("সর্বদা ন্যূনতম প্রয়োজনীয় অ্যাকশন ও নির্দিষ্ট রিসোর্স ARN দাও।", "Scope permissions tightly to exact actions and ARNs.") },
      { id: "sec-cs-q5", question: t("গিট পুশের পরই যদি দুর্ঘটনাবশত একটি **AWS Access Key** কমিট হয়ে যায়, প্রথম কাজ কী?", "Accidentally pushed a live cloud API key to GitHub. First immediate step?"), options: [t("**কী-টা সাথে সাথে Revoke/Rotate করা!** (শুধু পরের কমিটে ডিলিট করলে গিট হিস্টোরিতে থেকে যায়!)", "**Immediately revoke/rotate the key** — deleting in a new commit leaves it exposed!"), t("পরের কমিটে লাইনটা মুছে দেওয়া", "Delete in next commit"), t("রিপো নাম বদলানো", "Rename repo")], correctIndex: 0, explanation: t("অটোমেটেড বট ৬০ সেকেন্ডের মধ্যে পাবলিক গিট কমিট স্ক্যান করে কী চুরি করে নেয়।", "Assume any committed secret is instantly compromised.") },
    ],
    furtherReading: [REF_OWASP_CHEAT, REF_OWASP_TM],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি কী-কনসেপ্ট:", "Core concepts:"), terms: [{ term: "Argon2id", meaning: t("পাসওয়ার্ড হ্যাশিংয়ের জন্য OWASP-সুপারিশকৃত মেমোরি-হার্ড অ্যালগরিদম।", "Memory-hard password hashing standard resisting GPU cracking.") }, { term: "IMDSv2", meaning: t("সেশন-টোকেনভিত্তিক ক্লাউড মেটাডেটা প্রোটোকল যা সাধারণ SSRF আটকায়।", "Session-oriented VM metadata endpoint defending SSRF.") }, { term: "CSPM", meaning: t("Cloud Security Posture Management — স্বয়ংক্রিয়ভাবে পাবলিক বাকেট ও ভুল IAM ধরে।", "Automated cloud misconfiguration scanning.") }] },
      naiveExample: { heading: t("ভুল: Blocklist ফাইলনেম চেক ও `MD5` পাসওয়ার্ড", "Naive: Blocklist Stripping `../` & Fast Password Hashes"), intro: t("`filename.replace(\"../\", \"\")` দিলে অ্যাটাকার **`....//`** পাঠিয়েই বাইপাস করে ফেলে!", "Blocklist sanitization is trivially bypassed via nested payloads."), lang: "c", code: `/* BAD: replacing "../" once lets "....//" collapse into "../"! */`, output: `Path traversal bypass reads arbitrary server files!`, whyItFailed: [t("ক্যানোনিকাল পাথ নিয়ে allowlist ও রুট-প্রিফিক্স যাচাই করো।", "Canonicalize and verify strict prefix match.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: Automated Secret Scanning", "Step 1: Block Leaks Before Push"), explain: t("CI ও pre-commit হুকে `gitleaks` / `trivy` চালু রাখলে ভুল করে কোনো সিক্রেট আর গিটে পৌঁছাতে পারে না।", "Automate secret & IaC checks on every PR."), lang: "c", code: `/* CI: gitleaks detect --source . && trivy fs . */`, output: `Fails PR before leaked key ever merges`, breakdown: [t("মানুষের স্মৃতির চেয়ে অটোমেটেড গার্ডরেইল সবসময় নির্ভরযোগ্য।", "Enforce guardrails in CI, not just wikis.")] }],
      traps: [
        { title: t("Trap 1: Wildcard IAM `Action: *`", "Full Account Takeover"), severity: "security", lang: "c", incorrectCode: `/* { "Effect": "Allow", "Action": "*", "Resource": "*" } */`, errorOutput: `One compromised Lambda/pod wipes entire AWS/Azure account!`, correctCode: `/* Allow strictly s3:GetObject on arn:aws:s3:::my-bucket/invoices/* */`, explanation: t("ন্যূনতম স্কোপ ব্লাস্ট-রেডিয়াস ছোট রাখে।", "Scope IAM strictly per workload.") },
        { title: t("Trap 2: Non-Constant-Time HMAC Compare", "Timing Side Channel"), severity: "security", lang: "csharp", incorrectCode: `if (incomingSig == computedSig) return Ok();`, errorOutput: `Leaks matching signature prefix timing byte-by-byte!`, correctCode: `if (CryptographicOperations.FixedTimeEquals(a, b)) return Ok();`, explanation: t("সবসময় ফিক্সড-টাইম ইকুয়ালিটি ব্যবহার করো।", "Use constant-time comparison.") },
        { title: t("Trap 3: Deleting Leaked Key Without Rotation", "Key Remains Live"), severity: "security", lang: "c", incorrectCode: `/* git commit -m "remove secret"  # without revoking! */`, errorOutput: `Key stays valid and stolen from Git history!`, correctCode: `/* Revoke key in IAM/Vault FIRST, then clean history */`, explanation: t("ফাঁস হওয়া কী = সাথে সাথে রোটেট।", "Always revoke immediately on leak.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("আরও গভীরে:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** `Allowlist` বনাম `Blocklist`? **Senior:** ক্লাউড KMS এনভেলপ এনক্রিপশন (DEK + KEK) কীভাবে ১ TB ডেটা দ্রুত ও নিরাপদে এনক্রিপ্ট করে? **Staff+:** মাল্টি-অ্যাকাউন্ট ক্লাউডে (AWS Organizations / Azure Management Groups) SCP/Policy দিয়ে কীভাবে প্রিভেন্টিভভাবে পাবলিক S3/Blob তৈরি করাই বন্ধ করবে?", "**Staff+:** Enforce preventive org-wide guardrails (SCPs / Azure Policy) so misconfigured public buckets cannot even be deployed.") }], checklist: [t("Argon2id + FixedTimeEquals + Allowlist।", "Hardened code primitives."), t("Least-privilege IAM + OIDC + IMDSv2।", "Hardened cloud defaults.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Narrow an IAM Policy", "Mini Challenge: Tighten Overbroad Policy"), prompt: t("একটি `s3:*` ও `Resource: *` পলিসিকে শুধু `my-app-uploads/reports/`-এর রিড/রাইটে সীমাবদ্ধ করো।", "Rewrite a wildcard IAM policy to strict least privilege."), hint: t("লিস্ট, রিড ও রাইট আলাদা করে কেবল প্রয়োজনীয় অ্যাকশন রাখো।", "List exact actions + prefix ARN."), lang: "c", sampleSolution: `// s3:GetObject + s3:PutObject on arn:aws:s3:::my-app-uploads/reports/*`, variationTwists: [{ title: t("Add Pre-Commit", "Stop Secret Leaks"), prompt: t("একটি প্রোজেক্টে `gitleaks` CI চেকের ধাপগুলো লেখো।", "Add secret scanning to PR checks.") }, { title: t("IMDSv2 Audit", "SSRF Defense"), prompt: t("তোমার ক্লাউড VM টেমপ্লেটে `http_tokens = required` কীভাবে সেট করবে যাচাই করো।", "Enforce IMDSv2 in Terraform/Bicep.") }] },
      nextBridge: { text: t("Cybersecurity ও AI Security ট্র্যাকের সবগুলো নতুন লেসন সম্পন্ন! এবার **DevOps, Cloud & Kubernetes** (`GitHub Actions`, `AWS/Azure`, `Prometheus/Grafana`, `Helm`)-এ যাও।", "Cybersecurity Wave A complete! Continue into DevOps (`GitHub Actions`, `AWS/Azure`, `Prometheus/Grafana`, `Helm`)."), nextSlug: "devops-github-actions-cicd", nextTitle: t("GitHub Actions CI/CD", "GitHub Actions CI/CD") },
    },
  },
];
