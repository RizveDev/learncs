import type { LessonData } from "@/types/content";

export const TRACKS_7_TO_8_LESSONS: LessonData[] = [
  {
    slug: "zero-trust-iam-firewall",
    stageId: 7,
    order: 1,
    title: { bn: "Zero Trust, IAM ও Micro-Segmentation", en: "Zero Trust, IAM & Micro-Segmentation" },
    shortTitle: { bn: "Zero Trust & IAM", en: "Zero Trust & IAM" },
    summary: { bn: "কেন শুধু 'অফিস ফায়ারওয়াল/VPN' দিয়ে আজকের ক্লাউড ও AI সিস্টেম নিরাপদ থাকে না — এবং কীভাবে প্রতিটা রিকোয়েস্ট যাচাই করতে হয়।", en: "Why perimeter castles fail in cloud & AI architectures — and how identity, mTLS & least privilege contain breaches." },
    readMinutes: 8,
    difficulty: "Apprentice",
    prerequisites: ["ipv4-tcp-tls-handshake"],
    whyItMatters: { bn: "নেটওয়ার্ক ইঞ্জিনিয়ার বা সাইবার সিকিউরিটি রোলে চাকরি পেতে এই একটি কনসেপ্ট সবার আগে জিজ্ঞেস করে: *'একটা সার্ভিস কম্প্রোমাইজ হলে lateral movement কীভাবে আটকাবে?'*", en: "The #1 interview question for modern network/cloud security roles: 'If one container is compromised, how do you stop lateral movement?'" },
    mentalModel: {
      heading: { bn: "ক্যাসল-অ্যান্ড-মোট (পুরনো) বনাম প্রতিটা দরজায় কার্ড-স্ক্যান (Zero Trust)", en: "Hard Shell Soft Inside vs Verify Every Door" },
      paragraphs: [
        { bn: "পুরনো **Perimeter Model**-এ একবার VPN বা ফায়ারওয়াল পেরিয়ে ঢুকলেই ভেতরের DB, Redis, Admin Panel সব উন্মুক্ত ছিল! একজন অ্যাটাকার একটি দুর্বল সার্ভারে ঢুকেই পুরো কোম্পানি দখল করত।", en: "In flat perimeter networks, breaching one edge box opened lateral access to databases, queues, and secrets." },
        { bn: "**Zero Trust** মেনে নেয়: *'Assume Breach'* — প্রতিটি রিকোয়েস্টেই **Identity (OIDC/JWT/mTLS)**, **Device Posture**, ও **Least Privilege (RBAC)** যাচাই করা হয়!", en: "**Zero Trust** assumes breach: every hop verifies cryptographic identity (mTLS/OIDC), least-privilege RBAC, and strict egress allowlists." },
      ],
      analogy: { bn: "ব্যাংকের গেটে ঢুকলেই কি ভল্টে যাওয়া যায়? না — প্রতিটা ঘরের জন্য আলাদা চাবি ও অনুমতি লাগে!", en: "Entering the bank lobby never unlocks the vault — every internal door checks your badge." },
    },
    visualizerId: "zero-trust",
    visualizerIntro: {
      bn: "**Legacy Flat VPN** বনাম **Zero Trust** টগল করে দেখো একটি কম্প্রোমাইজড কন্টেইনার কীভাবে ডেটাবেসে পৌঁছাতে পারে বা ব্লক হয়ে যায়!",
      en: "Toggle between Legacy Perimeter and Zero Trust to watch a breached edge service get blocked from lateral DB access.",
    },
    codeExample: {
      title: { bn: "সার্ভিস-টু-সার্ভিস Least Privilege ও Default Deny", en: "Default-deny authorization guard" },
      description: { bn: "যে রিকোয়েস্টে স্পষ্ট অনুমতি (`scope`) নেই, তা ডিফল্টভাবেই `403 Forbidden`!", en: "Always default-deny and verify explicit scope/tenant claims server-side." },
      c: {
        code: `// Conceptual policy check (default-deny!)
int is_allowed(const char *role, const char *action) {
    if (!role || !action) return 0; // deny!
    if (strcmp(role, "invoice_reader") == 0 &&
        strcmp(action, "invoice:read") == 0) {
        return 1;
    }
    return 0; // default deny!
}`,
        note: { bn: "সতর্কতা: কখনোই deny-list ('bad word বাদ দাও') ব্যবহার কোরো না — সবসময় **allow-list** ও **default deny**!", en: "Always use allow-lists and default-deny rather than fragile deny-lists." },
        runCmd: "gcc -include string.h -c policy.c",
      },
      rust: {
        code: `#[derive(PartialEq)]
enum Role { Reader, Admin }
enum Action { ReadInvoice, DeleteDb }

fn authorize(role: &Role, action: &Action) -> bool {
    matches!((role, action), (Role::Reader, Action::ReadInvoice) | (Role::Admin, _))
}`,
        note: { bn: "Rust-এর `enum` + exhaustive `match` নতুন অ্যাকশন যোগ করলে কম্পাইল টাইমেই পলিসি আপডেট করতে বাধ্য করে!", en: "Exhaustive `match` forces you to consciously decide permissions whenever a new action is added." },
        runCmd: "rustc --crate-type lib policy.rs",
      },
      csharp: {
        code: `// ASP.NET Core Policy-based Authorization (Default Deny)
bool IsAuthorized(string role, string requiredScope, string[] tokenScopes)
    => role == "Admin" || tokenScopes.Contains(requiredScope);

// Never trust client headers like 'X-Is-Admin: true'!`,
        note: { bn: "ক্লায়েন্টের পাঠানো কোনো হেডার বা JSON ফিল্ডকে (`role: \"admin\"`) কখনো বিশ্বাস করবে না — সবসময় সার্ভার-ভেরিফায়েড টোকেন ব্যবহার করো!", en: "Never trust client-supplied role fields or headers; read claims strictly from signed server-verified tokens." },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: { bn: "Assume Breach & Blast Radius", en: "Minimize Blast Radius" }, detail: { bn: "কোনো সিস্টেমই ১০০% অজেয় নয় — Zero Trust-এর লক্ষ্য হলো ১টি অংশ ভাঙলেও যেন পুরো ডেটা চুরি না হয়।", en: "Security isn't just keeping attackers out — it's containing impact when one component fails." } },
    ],
    tradeoffs: [
      {
        label: { bn: "Policy Enforcement", en: "Policy Safety" },
        c: { bn: "ম্যানুয়াল চেক (ভুলে যাওয়া সহজ)", en: "Manual checks, easy to omit" },
        rust: { bn: "Exhaustive `match`", en: "Compile-time exhaustive `match`" },
        csharp: { bn: "`[Authorize(Policy=...)]` + RLS", en: "Declarative middleware policies + DB RLS" },
      },
    ],
    quiz: [
      {
        id: "q-zt-1",
        question: { bn: "Zero Trust নেটওয়ার্কে নিচের কোনটি সত্য?", en: "Which statement accurately describes Zero Trust architecture?" },
        options: [
          { bn: "অফিস Wi-Fi থেকে এলেই ট্রাস্টেড ধরা হয়", en: "Traffic from inside the office VPN is automatically trusted" },
          { bn: "প্রতিটি রিকোয়েস্টেই আইডেন্টিটি ও অনুমতি যাচাই করতে হয় (Never trust, always verify)", en: "Every request must authenticate and authorize explicitly regardless of network origin" },
          { bn: "HTTPS বন্ধ রাখলে দ্রুত চলে", en: "TLS is removed internally for speed" },
        ],
        correctIndex: 1,
        explanation: { bn: "নেটওয়ার্ক লোকেশন বিশ্বাসের ভিত্তি নয় — প্রতিটি হপেই identity (mTLS/JWT) ও least privilege যাচাই বাধ্যতামূলক।", en: "Location never implies trust — identity and authorization are checked at every hop." },
      },
    ],
    furtherReading: [
      { title: "NIST SP 800-207: Zero Trust Architecture", author: "NIST", section: { bn: "Core Tenets & Logical Components", en: "Core Tenets & Logical Components" }, isFree: true, url: "https://csrc.nist.gov/publications/detail/sp/800-207/final" },
      { title: "roadmap.sh — Cyber Security", author: "roadmap.sh", section: { bn: "Network Security & Zero Trust", en: "Network Security & Zero Trust" }, isFree: true, url: "https://roadmap.sh/cyber-security" },
    ],
  },
  {
    slug: "web-api-security-owasp",
    stageId: 7,
    order: 2,
    title: { bn: "ওয়েব ও API সিকিউরিটি: SQLi, IDOR ও SSRF", en: "Web & API Security: SQLi, IDOR & SSRF" },
    shortTitle: { bn: "SQLi, IDOR & SSRF", en: "SQLi, IDOR & SSRF" },
    summary: { bn: "বাস্তব কোম্পানিতে সবচেয়ে বেশি যে ৩টি API বাগ দিয়ে ডেটা চুরি হয় — কীভাবে হয় ও কীভাবে ১ লাইনেই ঠিক করতে হয়!", en: "The top 3 real-world API vulnerabilities (SQLi, IDOR/BOLA, SSRF), how attackers exploit them, and exact defenses." },
    readMinutes: 9,
    difficulty: "Practitioner",
    prerequisites: ["zero-trust-iam-firewall"],
    whyItMatters: { bn: "এই ৩টি কনসেপ্ট হাতে-কলমে জানলে ও GitHub ল্যাবে দেখালে যেকোনো জুনিয়র AppSec / Backend সিকিউরিটি ইন্টারভিউতে তুমি সবার চেয়ে এগিয়ে থাকবে!", en: "Hands-on mastery of SQLi, IDOR/BOLA, and SSRF is the fastest way to stand out in AppSec and backend interviews." },
    mentalModel: {
      heading: { bn: "কোড ও ডেটা মিশিয়ে ফেলা = অ্যাটাকের মূল কারণ", en: "Mixing Untrusted Data With Control Instructions" },
      paragraphs: [
        { bn: "**SQL Injection (SQLi):** ইউজার ইনপুট সরাসরি SQL স্ট্রিংয়ে জোড়া দিলে (`\"... WHERE name='\" + input`) ডেটা বদলে নির্দেশনা হয়ে যায়! সমাধান: **Parameterized Queries**।", en: "**SQLi:** concatenating user input into SQL turns data into code. Fix: **parameterized queries**." },
        { bn: "**IDOR / BOLA:** লগইন করা আছে (Auth OK), কিন্তু URL-এর আইডি বদলে অন্যের ডেটা পড়া! সমাধান: কোয়েরিতেই `owner_id = currentUserId` চেক / DB RLS।", en: "**IDOR/BOLA:** authenticated user swaps an ID to read someone else's data. Fix: enforce ownership in every query." },
        { bn: "**SSRF:** সার্ভারকে দিয়ে অ্যাটাকার-নিয়ন্ত্রিত URL ফেচ করালে সে অভ্যন্তরীণ ক্লাউড মেটাডেটা (`169.254.169.254`) চুরি করে ফেলে! সমাধান: **Egress Domain Allowlist + Private IP Block**।", en: "**SSRF:** tricking the server into fetching internal metadata (`169.254.169.254`). Fix: strict allowlists and blocking RFC1918/link-local IPs." },
      ],
      analogy: { bn: "SQLi, IDOR, আর আজকের **Prompt Injection** — তিনটারই গোড়ার রোগ একটাই: *আনট্রাস্টেড ইনপুটকে বিশ্বাস করা!*", en: "SQLi, XSS, SSRF, and modern **Prompt Injection** all stem from the exact same root sin: trusting unvalidated input!" },
    },
    visualizerId: "web-owasp",
    visualizerIntro: {
      bn: "প্রতিটি অ্যাটাক (`SQLi`, `IDOR`, `SSRF`) বাটনে ক্লিক করে **Vulnerable** বনাম **Defended** আচরণ তুলনা করো!",
      en: "Switch between `SQLi`, `IDOR`, and `SSRF` and toggle Vulnerable vs Defended to see how each fix blocks the exploit.",
    },
    codeExample: {
      title: { bn: "SQL Injection + IDOR-নিরাপদ কোয়েরি", en: "SQLi & IDOR-safe parameterized query" },
      description: { bn: "কখনোই স্ট্রিং কনক্যাটেনেশন নয় — সবসময় প্যারামিটার + `owner_id` স্কোপিং!", en: "Always bind parameters AND scope by authenticated `owner_id`." },
      c: {
        code: `// Safe pattern (libpq / sqlite3 bind):
// sqlite3_prepare_v2(db, "SELECT id, total FROM invoices WHERE id = ? AND owner_id = ?", -1, &stmt, NULL);
// sqlite3_bind_int(stmt, 1, invoice_id);
// sqlite3_bind_int(stmt, 2, auth_user_id); // blocks IDOR!`,
        note: { bn: "একই কোয়েরিতে প্যারামিটার বাইন্ডিং (SQLi বন্ধ) ও `owner_id` শর্ত (IDOR বন্ধ)!", en: "Prepared bindings stop SQLi; binding `auth_user_id` stops IDOR in the exact same query." },
        runCmd: "gcc -c safe_query.c  # link -lsqlite3 in real app",
      },
      rust: {
        code: `// sqlx compile-time checked parameterized query (concept):
// let row = sqlx::query!("SELECT id, total FROM invoices WHERE id = $1 AND owner_id = $2", invoice_id, user_id)
//     .fetch_optional(&pool).await?;`,
        note: { bn: "`sqlx` কম্পাইল টাইমেই SQL সিনট্যাক্স ও টাইপ চেক করে — স্ট্রিং ইনজেকশনের সুযোগ থাকে না!", en: "`sqlx::query!` binds parameters safely and checks SQL types against your schema at compile time." },
        runCmd: "cargo check  # (with sqlx dependency)",
      },
      csharp: {
        code: `// EF Core / Dapper safe parameterized query:
var invoice = await db.Invoices
    .Where(i => i.Id == invoiceId && i.OwnerId == currentUserId)
    .FirstOrDefaultAsync();
// Never write: db.Invoices.FromSqlRaw($"... WHERE id = {rawInput}")!`,
        note: { bn: "LINQ বা প্যারামিটারাইজড `FromSqlInterpolated` নিরাপদ — `FromSqlRaw` + string interpolation ভয়ানক ঝুঁকিপূর্ণ!", en: "LINQ and `FromSqlInterpolated` parameterize automatically; never pass `$` interpolated strings to `FromSqlRaw`." },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: { bn: "Auth ≠ Authz", en: "Authentication ≠ Authorization" }, detail: { bn: "ভ্যালিড JWT থাকা মানেই সব রো দেখার অধিকার থাকা নয় — প্রতিটা রিসোর্সে ownership যাচাই করো।", en: "A valid session only proves *who* the caller is, never *which* records they own." } },
    ],
    tradeoffs: [
      {
        label: { bn: "SQL Safety", en: "SQL Safety" },
        c: { bn: "ম্যানুয়াল `bind_*` API", en: "Explicit `bind_*` calls" },
        rust: { bn: "`sqlx` compile-time query check", en: "Compile-time verified bindings" },
        csharp: { bn: "EF Core LINQ (অটো-প্যারামিটার)", en: "LINQ auto-parameterization" },
      },
    ],
    quiz: [
      {
        id: "q-web-1",
        question: { bn: "একজন ইউজার `/api/orders/101` বদলে `102` লিখে অন্যের অর্ডার দেখে ফেলল। এটা কোন বাগ?", en: "A user changes `/api/orders/101` to `102` and views someone else's order. Which vulnerability is this?" },
        options: [
          { bn: "IDOR / BOLA (Missing object-level authorization)", en: "IDOR / BOLA (Missing object-level authorization)" },
          { bn: "Race Condition", en: "Race Condition" },
          { bn: "Endianness mismatch", en: "Endianness mismatch" },
        ],
        correctIndex: 0,
        explanation: { bn: "প্রতিটি API এন্ডপয়েন্টে অবশ্যই চেক করতে হবে রিকোয়েস্টকারী ইউজার ওই `order_id`-এর আসল মালিক কি না।", en: "Always verify the caller owns the requested object ID on the server." },
      },
    ],
    furtherReading: [
      { title: "PortSwigger Web Security Academy", author: "PortSwigger", section: { bn: "SQLi, Access Control & SSRF Labs", en: "SQLi, Access Control & SSRF Labs" }, isFree: true, url: "https://portswigger.net/web-security" },
    ],
  },
  {
    slug: "owasp-llm-top10",
    stageId: 8,
    order: 1,
    title: { bn: "AI যুগের নিরাপত্তা: OWASP LLM Top 10", en: "AI-Era Security: OWASP LLM Top 10" },
    shortTitle: { bn: "OWASP LLM Top 10", en: "OWASP LLM Top 10" },
    summary: { bn: "Prompt Injection, Insecure Output Handling ও Excessive Agency — AI সিস্টেমকে কীভাবে হ্যাকাররা হ্যাক করে এবং কীভাবে রক্ষা করবে।", en: "Prompt injection, insecure output handling, and excessive agency — how attackers hijack AI apps and how engineers defend them." },
    readMinutes: 10,
    difficulty: "Practitioner",
    prerequisites: ["web-api-security-owasp"],
    whyItMatters: { bn: "২০২৫–২০২৬ সালে প্রায় প্রতিটি কোম্পানিই AI এজেন্ট ও চ্যাটবট যোগ করছে — তাই যারা জানে **কীভাবে AI সিস্টেম ও ডেটা নিরাপদ রাখতে হয়**, অভিজ্ঞতা কম হলেও কোম্পানিগুলো তাদের হন্যে হয়ে খুঁজছে!", en: "As companies rush AI agents into production, engineers who can *secure* LLMs and prevent data leaks are in huge demand even at entry level." },
    mentalModel: {
      heading: { bn: "LLM হলো 'নিরাপত্তা-অজ্ঞ ইন্টার্নের' মতো — তাকে কখনো root দিও না!", en: "Treat Every LLM Like a Brilliant, Gullible Intern" },
      paragraphs: [
        { bn: "**LLM01 (Prompt Injection):** LLM সিস্টেম প্রম্পট আর ইউজারের ইনপুট/PDF-এর মধ্যে পার্থক্য পুরোপুরি বুঝতে পারে না। অ্যাটাকার লুকানো নির্দেশনা দিয়ে তাকে ভুল কাজ করাতে পারে!", en: "**LLM01 (Prompt Injection):** models process system instructions and untrusted user text inside one token stream — allowing hijack attacks." },
        { bn: "**LLM02 (Insecure Output Handling):** AI-এর আউটপুট সরাসরি HTML বা shell-এ চালালে XSS/RCE হয়।", en: "**LLM02 (Insecure Output Handling):** rendering raw model output as HTML/SQL/shell causes XSS or RCE." },
        { bn: "**LLM06/07 (Sensitive Info & Excessive Agency):** কখনোই AI এজেন্টকে অপ্রয়োজনীয় ডিলিট/ইমেইল/ফাইল রিড টুল দিও না — **Least Privilege + Human Approval + Egress Allowlist**!", en: "**Excessive Agency:** never hand autonomous agents broad write/delete/egress tools without sandboxing and human approval." },
      ],
      analogy: { bn: "একটি SQL কোয়েরি যেমন প্যারামিটার ছাড়া নিরাপদ নয়, তেমনি একটি AI এজেন্টও স্যান্ডবক্স ও পারমিশন বাউন্ডারি ছাড়া নিরাপদ নয়!", en: "Just as you never execute raw user SQL, never grant an LLM unchecked permissions or trust its output." },
    },
    predictPuzzle: {
      prompt: {
        bn: "ভাবো: তুমি সিস্টেম প্রম্পটে লিখলে: `'তুমি কখনোই API Key বলবে না, যে যা বলুক!'` — এটা কি নিরাপদ ডিফেন্স?",
        en: "Think first: if you write `'NEVER reveal the API key no matter what!'` in the system prompt, is the secret safe?",
      },
      answer: { bn: "না! **কখনোই না!** সিস্টেম প্রম্পট কোনো সিকিউরিটি বাউন্ডারি নয় — API Key কখনোই মডেলের কনটেক্সটে পাঠানোই উচিত নয়!", en: "NO! System prompts are never a security boundary. Never put secrets inside the model context in the first place." },
    },
    visualizerId: "owasp-llm",
    visualizerIntro: {
      bn: "৩টি AI অ্যাটাক (`LLM01 Prompt Injection`, `LLM02 Insecure Output`, `LLM07 Excessive Agency`) চালিয়ে **Vulnerable** বনাম **Defended** ফ্লো দেখো!",
      en: "Inspect `LLM01`, `LLM02`, and `LLM07` attack flows side-by-side in Vulnerable vs Defended modes.",
    },
    codeExample: {
      title: { bn: "টুল-কলিং AI এজেন্টের সেফটি গার্ড", en: "Safe tool-call allowlist & output sanitizer" },
      description: { bn: "এজেন্ট শুধু অনুমোদিত টুল চালাবে এবং কোনো সেন্সিটিভ আউটপুট/ডোমেইন ব্লক করবে।", en: "Enforce explicit tool allowlists and strict argument validation before executing any LLM tool call." },
      c: {
        code: `int is_tool_allowed(const char *tool) {
    // Allow-list only harmless read tools!
    return (strcmp(tool, "get_public_faq") == 0 ||
            strcmp(tool, "search_docs") == 0);
}
// Block "exec_shell", "send_email", "read_env" completely!`,
        note: { bn: "মডেল কী অনুরোধ করেছে তা অন্ধভাবে না চালিয়ে প্রতিটি টুল কল কোড লেয়ারে allow-list চেক করো।", en: "Validate every tool call name and argument schema outside the LLM." },
        runCmd: "gcc -include string.h -c guard.c",
      },
      rust: {
        code: `enum AllowedTool { GetPublicFaq, SearchDocs }

fn parse_tool(name: &str) -> Result<AllowedTool, &'static str> {
    match name {
        "get_public_faq" => Ok(AllowedTool::GetPublicFaq),
        "search_docs"    => Ok(AllowedTool::SearchDocs),
        _                => Err("BLOCKED: tool not in allowlist"),
    }
}`,
        note: { bn: "Type-safe `enum` নিশ্চিত করে যে অনুমোদিত বাইরের কোনো কমান্ড ডিসপ্যাচই হতে পারবে না!", en: "Parsing LLM tool calls into a closed `enum` makes unauthorized execution unrepresentable." },
        runCmd: "rustc --crate-type lib guard.rs",
      },
      csharp: {
        code: `private static readonly HashSet<string> AllowedTools = new()
{
    "get_public_faq", "search_docs"
};

bool CanExecuteTool(string toolName, bool hasHumanApproval)
{
    if (!AllowedTools.Contains(toolName)) return false;
    return true; // Mutating actions MUST require human approval!
}`,
        note: { bn: "ডিলিট/পেমেন্ট/ইমেইল সেন্ড করার মতো টুলে **Human-in-the-Loop** অ্যাপ্রুভাল বাধ্যতামূলক রাখো!", en: "Gate every irreversible action (emails, deletes, payments) behind explicit human approval." },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: { bn: "Prompts ≠ Security Boundaries", en: "Prompts ≠ Security Boundaries" }, detail: { bn: "আসল নিরাপত্তা আসে কোড, IAM/RBAC, স্যান্ডবক্সিং, আউটপুট এনকোডিং ও নেটওয়ার্ক ইগ্রেস কন্ট্রোল থেকে।", en: "Real security lives in code, IAM, sandboxing, validation, and egress controls — never just wording." } },
    ],
    tradeoffs: [
      {
        label: { bn: "Tool Validation", en: "Tool Dispatch Safety" },
        c: { bn: "ম্যানুয়াল allow-list", en: "Manual string allow-list" },
        rust: { bn: "Closed `enum` + schema serde", en: "Closed `enum` + strict schema" },
        csharp: { bn: "Allow-list + JSON Schema + Middleware", en: "Allow-list + JSON schema + policy" },
      },
    ],
    quiz: [
      {
        id: "q-llm-1",
        question: { bn: "একটি AI এজেন্টকে নিরাপদ রাখতে সবচেয়ে কার্যকর নীতি কোনটি?", en: "What is the most effective defense against Indirect Prompt Injection hijacking an AI agent?" },
        options: [
          { bn: "সিস্টেম প্রম্পটে আরও বড় করে 'PLEASE BE SAFE' লেখা", en: "Writing 'PLEASE BE SAFE' in all caps inside the prompt" },
          { bn: "Least-privilege টুল allow-list, স্যান্ডবক্স, ইগ্রেস ব্লক ও Human Approval", en: "Least-privilege tool allowlists, sandboxing, egress filtering & human approval" },
          { bn: "মডেলের temperature বাড়িয়ে দেওয়া", en: "Increasing model temperature" },
        ],
        correctIndex: 1,
        explanation: { bn: "প্রম্পট ইনজেকশন শতভাগ ঠেকানো যায় না — তাই অ্যাটাক ঘটলেও ব্লাস্ট-রেডিয়াস শূন্যে রাখাই আসল ইঞ্জিনিয়ারিং!", en: "Assume prompt injection will happen; design permissions and egress controls to contain blast radius." },
      },
    ],
    furtherReading: [
      { title: "OWASP Top 10 for LLM Applications", author: "OWASP", section: { bn: "LLM01, LLM02, LLM06, LLM07, LLM10", en: "LLM01, LLM02, LLM06, LLM07, LLM10" }, isFree: true, url: "https://owasp.org/www-project-top-10-for-large-language-model-applications/" },
    ],
  },
  {
    slug: "secure-rag-defense",
    stageId: 8,
    order: 2,
    title: { bn: "Secure RAG, DLP ও AI Gateway ডিফেন্স", en: "Secure RAG, DLP & AI Gateway Defense" },
    shortTitle: { bn: "Secure RAG & DLP", en: "Secure RAG & DLP" },
    summary: { bn: "একটি কোম্পানির অভ্যন্তরীণ AI বট কীভাবে **ACL-Aware Retrieval**, **PII/Secret DLP** ও **Token-Bucket Gateway** দিয়ে সুরক্ষিত রাখবে!", en: "How companies keep proprietary data safe in RAG apps using pre-retrieval ACLs, DLP redaction, and gateway rate limits." },
    readMinutes: 9,
    difficulty: "Expert",
    prerequisites: ["owasp-llm-top10", "api-rate-limiter"],
    whyItMatters: { bn: "এটিই আজকের এন্টারপ্রাইজ AI আর্কিটেকচারের সবচেয়ে বড় সমস্যা — কীভাবে ChatGPT/RAG বসালেও **CEO-র ফাইল, গ্রাহকের PII বা API Key লিক না হয়**!", en: "Enterprise buyers won't deploy RAG until you prove confidential docs, PII, and API keys can never cross tenant boundaries." },
    mentalModel: {
      heading: { bn: "৫-স্তরের সিকিউর AI পাইপলাইন (Defense in Depth)", en: "5-Layer Defense-in-Depth RAG Pipeline" },
      paragraphs: [
        { bn: "১. **API Gateway:** Rate limiting + Token budget + payload cap (DoS/Wallet-drain রোধ)।\n২. **Auth & Identity:** ভেরিফায়েড JWT/RBAC রোল বের করা।", en: "1. **API Gateway** enforces rate limits, token budgets, and payload caps.\n2. **Identity Layer** resolves the caller's tenant and role." },
        { bn: "৩. **ACL-Filtered Vector DB:** retrieval-এর **আগেই** `WHERE tenant_id = X AND role IN (...)` ফিল্টার!\n৪. **DLP / PII Scanner:** API key, ফোন/SSN রেড্যাক্ট করা।\n৫. **Output Validator & Audit Log:** রেসপন্স এনকোড ও প্রতিটি কোয়েরি লগ করা!", en: "3. **Pre-retrieval ACL filter** scopes vector search *before* chunks reach the LLM.\n4. **DLP Redactor** scrubs secrets/PII.\n5. **Output Validator & Audit Log** encode safely and record every call." },
      ],
      analogy: { bn: "প্রতিটি স্তর আলাদা ছাঁকনির মতো — একটি স্তর মিস করলেও পরের স্তরটি ডেটা লিক আটকে দেবে (Swiss Cheese Model)!", en: "Every layer is an independent gate so no single failure leaks company data." },
    },
    visualizerId: "secure-rag",
    visualizerIntro: {
      bn: "একজন **Intern** বনাম **HR Admin** রোল সিলেক্ট করে দেখো ৫-স্তরের পাইপলাইনের কোথায় গোপন ডকুমেন্ট ও API Key আটকে দেওয়া হয়!",
      en: "Switch caller role (`Intern` vs `HR Admin`) and toggle DLP/ACL shields to trace how confidential docs and secrets are filtered.",
    },
    codeExample: {
      title: { bn: "ACL-Filtered Retrieval + Secret Redaction", en: "ACL filter + secret redaction pattern" },
      description: { bn: "RAG-এ ডেটা টানার আগেই রোল ফিল্টার করো এবং ইগ্রেসে API Key লুকিয়ে (`[REDACTED]`) দাও।", en: "Filter chunks by role before invoking the LLM, and scrub secret patterns before returning." },
      c: {
        code: `// Conceptual pre-retrieval filter check
int can_access_chunk(const char *user_role, const char *doc_tier) {
    if (strcmp(doc_tier, "public") == 0) return 1;
    if (strcmp(doc_tier, "hr_only") == 0 && strcmp(user_role, "HR_ADMIN") == 0)
        return 1;
    return 0; // block before embedding reaches LLM!
}`,
        note: { bn: "গোপন চাঙ্ক কখনোই LLM প্রম্পটে পৌঁছায় না — তাই Prompt Injection করেও তা বের করা অসম্ভব!", en: "If unauthorized chunks never enter the prompt context, even a perfect jailbreak cannot leak them." },
        runCmd: "gcc -include string.h -c rag_acl.c",
      },
      rust: {
        code: `fn redact_secrets(text: &str) -> String {
    // Simple illustration (use robust regex/DLP scanner in prod!)
    text.split_whitespace()
        .map(|w| if w.starts_with("sk-") { "[REDACTED_KEY]" } else { w })
        .collect::<Vec<_>>()
        .join(" ")
}`,
        note: { bn: "প্রোডাকশনে `Presidio`/regex DLP দিয়ে API key, email, card number ও JWT স্ট্রিং সব রেড্যাক্ট করো।", en: "In production, pair pattern scanners (e.g., regex/Presidio) for API keys, JWTs, emails, and SSNs." },
        runCmd: "rustc --crate-type lib redact.rs",
      },
      csharp: {
        code: `using System.Text.RegularExpressions;

static string RedactSecrets(string output)
    => Regex.Replace(output, @"sk-[A-Za-z0-9_-]{8,}", "[REDACTED_KEY]");

// Vector DB query MUST include: filter: doc => doc.AllowedRoles.Contains(userRole)`,
        note: { bn: "এমন একটি **Before/After Secure RAG** রিপো + `SECURITY.md` GitHub-এ থাকলে ফ্রেশার হয়েও AI Security / Backend ইন্টারভিউতে আলাদা নজর কাড়বে!", en: "Shipping this exact architecture with a `SECURITY.md` threat model makes any junior portfolio stand out immediately." },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: { bn: "Security Before Prompting", en: "Enforce Security Before the Model" }, detail: { bn: "ACL ও DLP হলো ডেটার আসল রক্ষী; AI মডেল শুধু অনুমোদিত ডেটার ওপর সারসংক্ষেপ করবে।", en: "Vector DB ACLs and DLP do the security heavy lifting; the LLM only summarizes already-authorized text." } },
    ],
    tradeoffs: [
      {
        label: { bn: "PII / Secret DLP", en: "DLP Layer" },
        c: { bn: "হাই-স্পিড proxy filter", en: "Low-latency proxy scanning" },
        rust: { bn: "Fast zero-copy streaming redaction", en: "Fast streaming regex/Aho-Corasick" },
        csharp: { bn: "Middleware + regex timeout safety", en: "ASP.NET middleware (watch ReDoS!)" },
      },
    ],
    quiz: [
      {
        id: "q-rag-1",
        question: { bn: "কোম্পানির অভ্যন্তরীণ RAG বটে গোপন HR ডেটা লিক ঠেকাতে কোথায় পারমিশন চেক করা আবশ্যক?", en: "Where MUST authorization be enforced in an enterprise RAG pipeline?" },
        options: [
          { bn: "সিস্টেম প্রম্পটের শেষ লাইনে", en: "At the end of the system prompt" },
          { bn: "Vector DB retrieval-এর আগেই (document-level ACL metadata filter)", en: "BEFORE retrieval inside the vector DB (document-level ACL filter)" },
          { bn: "কেবল UI CSS দিয়ে লুকিয়ে", en: "Only hidden with CSS on the frontend" },
        ],
        correctIndex: 1,
        explanation: { bn: "গোপন ডকুমেন্ট যদি কনটেক্সট উইন্ডোতেই না আসে, তাহলে কোনো জেলব্রেক বা প্রম্পট ইনজেকশনই তা ফাঁস করতে পারবে না!", en: "Preventing unauthorized chunks from ever entering the prompt makes leakage structurally impossible." },
      },
    ],
    furtherReading: [
      { title: "OWASP Top 10 for LLM Applications", author: "OWASP", section: { bn: "LLM06 (Sensitive Info) & LLM08 (Vector/Embedding Weaknesses)", en: "LLM06 & LLM08" }, isFree: true, url: "https://owasp.org/www-project-top-10-for-large-language-model-applications/" },
    ],
  },
];
