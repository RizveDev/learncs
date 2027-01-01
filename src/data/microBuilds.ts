import type { MicroBuildSpec } from "@/types/content";

/**
 * 12 curated 15–45 minute "boring starter" micro-builds inspired by
 * "The Boring Secret of Great Programmers". Every build forces blank-editor
 * production, real error investigation, cold rebuilding, and constraint twists.
 */
export const MICRO_BUILDS: MicroBuildSpec[] = [
  {
    id: "mb-cli-calc",
    slug: "cli-calculator-parser",
    track: "c",
    courseSlug: "c",
    estimatedMinutes: 25,
    level: "Boring Starter",
    title: { bn: "CLI Calculator ও Safe Input Parser", en: "CLI Calculator & Safe Input Parser" },
    boringGoal: {
      bn: "দেখতে সাধারণ, কিন্তু `scanf`, buffer overflow, division-by-zero আর invalid input হ্যান্ডেল করতে গিয়েই আসল C পয়েন্টার ও এরর ইনটুইশন তৈরি হয়।",
      en: "Looks simple, yet handling `scanf`, leftover newlines, division-by-zero, and bad inputs wires real C discipline.",
    },
    constraints: [
      { bn: "কোনো AI কোড কপি করবে না — খালি `calc.c` থেকে শুরু করো।", en: "Start from an empty `calc.c` — zero AI-generated boilerplate." },
      { bn: "`scanf` নয়, `fgets` + `strtod` ব্যবহার করো।", en: "Use `fgets` + `strtod` instead of raw `scanf`." },
      { bn: "অবৈধ ইনপুটে (`abc`, `10 / 0`) ক্র্যাশ না করে স্পষ্ট এরর দাও।", en: "Never crash on `abc` or `10 / 0` — print clear diagnostics." },
    ],
    stuckScenarios: [
      { bn: "Buffer-এ আটকে থাকা `\\n` পরের ইনপুট স্কিপ করে দিচ্ছে।", en: "Trailing `\\n` in `stdin` causes the next prompt to skip." },
      { bn: "`endptr` চেক না করলে `12abc` ভ্যালিড `12` হিসেবে পাস হয়ে যায়।", en: "Skipping `endptr` check silently accepts `12abc` as `12`." },
    ],
    aiTeacherPrompt: {
      bn: "I am writing a safe CLI calculator in C using fgets and strtod. Do NOT write the code. Ask me 1 question about edge cases when parsing numbers and operators.",
      en: "I am writing a safe CLI calculator in C using fgets and strtod. Do NOT write the code. Ask me 1 question about edge cases when parsing numbers and operators.",
    },
    variations: [
      { title: { bn: "হিস্টোরি মোড", en: "History Mode" }, twist: { bn: "শেষ ৫টি হিসাব array-তে রেখে `hist` কমান্ডে দেখাও।", en: "Store the last 5 results in a ring buffer and print on `hist`." } },
      { title: { bn: "মেমোরি রেজিস্টার", en: "Memory Slot" }, twist: { bn: "`ans` ব্যবহার করে আগের রেজাল্ট পরের অঙ্কে ব্যবহার করো।", en: "Support `ans` to reuse the previous output in the next expression." } },
    ],
    verificationChecklist: [
      { bn: "`10 / 0` দিলে স্পষ্ট এরর দেখায় কিন্তু প্রোগ্রাম বন্ধ হয় না।", en: "`10 / 0` prints an error without crashing." },
      { bn: "`gcc -Wall -Wextra -Werror` এ শূন্য ওয়ার্নিং।", en: "Compiles cleanly with `gcc -Wall -Wextra -Werror`." },
      { bn: "ফাইল বন্ধ করে না দেখে ১০ মিনিটে আবার লিখতে পারো।", en: "Can rebuild cleanly from memory without peeking." },
    ],
  },
  {
    id: "mb-stopwatch",
    slug: "stopwatch-lap-timer",
    track: "js",
    courseSlug: "backend-engineering-polyglot",
    estimatedMinutes: 20,
    level: "Boring Starter",
    title: { bn: "Stopwatch ও Lap Timer (Zero Drift)", en: "Stopwatch & Lap Timer (Zero Drift)" },
    boringGoal: {
      bn: "`setInterval` এর টাইম ড্রিফ্ট ও Double-Start বাগ ধরতে পারলেই টাইমার/ইভেন্ট-লুপ নিয়ে তোমার ধারণা পরিষ্কার হয়ে যাবে।",
      en: "Fixing `setInterval` drift and double-start bugs teaches real state machines and event-loop timing.",
    },
    constraints: [
      { bn: "কোনো ফ্রেমওয়ার্ক ছাড়া শুধু ভ্যানিলা JS/TS বা CLI।", en: "Vanilla JS/TS or single-file HTML — zero frameworks." },
      { bn: "`count++` নয়, `Date.now()` / `performance.now()` ডেল্টা ব্যবহার করো।", en: "Compute elapsed time from timestamps, never blindly increment counters." },
    ],
    stuckScenarios: [
      { bn: "দুবার `Start` চাপলে দুটি ইন্টারভাল চালু হয়ে স্পিড দ্বিগুণ হয়!", en: "Clicking Start twice spawns two intervals and doubles speed." },
      { bn: "Pause করে Resume করলে পজ থাকার সময়টাও যোগ হয়ে যায়।", en: "Resuming after Pause accidentally counts the paused duration." },
    ],
    aiTeacherPrompt: {
      bn: "I am building a drift-free stopwatch in JS. Why does incrementing inside setInterval(10ms) drift over time? Explain with a 2-sentence analogy, no code.",
      en: "I am building a drift-free stopwatch in JS. Why does incrementing inside setInterval(10ms) drift over time? Explain with a 2-sentence analogy, no code.",
    },
    variations: [
      { title: { bn: "Lap Delta", en: "Lap Split Delta" }, twist: { bn: "প্রতিটা ল্যাপে আগের ল্যাপের সাথে সময়ের পার্থক্য দেখাও।", en: "Show both total elapsed time and delta from the previous lap." } },
      { title: { bn: "Keyboard Shortcut", en: "Keyboard Controls" }, twist: { bn: "`Space` = Start/Pause, `L` = Lap, `R` = Reset যুক্ত করো।", en: "Add `Space` start/pause, `L` lap, and `R` reset bindings." } },
    ],
    verificationChecklist: [
      { bn: "১০ বার দ্রুত Start/Pause করলেও টাইমার ড্রিফ্ট করে না।", en: "Repeated Start/Pause cycles never drift or double-tick." },
      { bn: "Pause → 5s wait → Resume করলে ঠিক আগের জায়গা থেকে শুরু হয়।", en: "Resumes from the exact paused millisecond." },
    ],
  },
  {
    id: "mb-todo-rust",
    slug: "cli-todo-json-store",
    track: "rust",
    courseSlug: "rust",
    estimatedMinutes: 35,
    level: "Boring Starter",
    title: { bn: "CLI Todo Store (Rust + File Recovery)", en: "CLI Todo Store (Rust + File Recovery)" },
    boringGoal: {
      bn: "ফাইল রিড/রাইট, ownership, `Result`, আর ভাঙা ডেটা রিকভারি — রিয়েল Rust এরর বারবার ফেস করার সেরা ছোট প্রজেক্ট।",
      en: "Trains Rust ownership, `Result` propagation, atomic saves, and corrupt-file recovery in one tiny app.",
    },
    constraints: [
      { bn: "`unwrap()` বা `expect()` ব্যবহার করবে না — সব এরর হ্যান্ডেল করো।", en: "Ban `.unwrap()` and `.expect()` — handle every error explicitly." },
      { bn: "ডুপ্লিকেট বা খালি টাস্ক অ্যাড হলে ফিরিয়ে দাও।", en: "Reject empty task titles and invalid task IDs gracefully." },
    ],
    stuckScenarios: [
      { bn: "ডেটা ফাইল না থাকলে প্রথম রানেই `No such file or directory`।", en: "First run fails when the backing file doesn't exist yet." },
      { bn: "ফাইলের ভেতরে ভাঙা টেক্সট থাকলে পার্সিং এরর হ্যান্ডেলিং।", en: "Corrupted file lines break naive parsing without safe recovery." },
    ],
    aiTeacherPrompt: {
      bn: "I am building a Rust CLI todo app with zero unwrap(). Challenge my error handling strategy and ask 2 questions about atomic file writes without giving me code.",
      en: "I am building a Rust CLI todo app with zero unwrap(). Challenge my error handling strategy and ask 2 questions about atomic file writes without giving me code.",
    },
    variations: [
      { title: { bn: "Atomic Save", en: "Crash-Safe Write" }, twist: { bn: "আগে `.tmp` ফাইলে লিখে তারপর `rename` করো।", en: "Write to a `.tmp` file first, then atomically rename into place." } },
      { title: { bn: "Tag Filter", en: "Tag Filtering" }, twist: { bn: "`todo list --tag work` ফিল্টার সাপোর্ট যোগ করো।", en: "Support filtering tasks by `#tag` flags." } },
    ],
    verificationChecklist: [
      { bn: "নতুন খালি ফোল্ডারে প্রথমবার চালালেই কাজ করে।", en: "Runs cleanly in a fresh directory with no pre-created file." },
      { bn: "`cargo clippy` এ কোনো warning নেই।", en: "Passes `cargo clippy` with clean warnings." },
    ],
  },
  {
    id: "mb-password-py",
    slug: "password-strength-checker",
    track: "python",
    courseSlug: "cybersecurity-ai",
    estimatedMinutes: 20,
    level: "Boring Starter",
    title: { bn: "Password Strength Checker (Entropy)", en: "Password Strength Checker (Entropy)" },
    boringGoal: {
      bn: "শুধু `len >= 8` নয় — আসল entropy, dictionary pattern আর Unicode edge case বোঝার জন্য ২০ মিনিটের দুর্দান্ত রেপ।",
      en: "Move beyond naive regexes to real entropy math, repeated patterns, and common-word penalties.",
    },
    constraints: [
      { bn: "কোনো এক্সটার্নাল পাসওয়ার্ড লাইব্রেরি ছাড়া Python stdlib।", en: "Pure Python stdlib — zero third-party packages." },
      { bn: "পাসওয়ার্ড দুর্বল হলে ঠিক *কেন* দুর্বল তা রিজন লিস্টে দাও।", en: "Return specific actionable reasons why a password scored low." },
    ],
    stuckScenarios: [
      { bn: "`P@ssw0rd123!` সব regex পাস করে ফেলে, তবু এটা ভয়ঙ্কর দুর্বল!", en: "`P@ssw0rd123!` passes naive regex checks despite being trivially cracked." },
      { bn: "রিপিটেড অক্ষর (`aaaaAAAA`) entropy ফুলিয়ে দেখায়।", en: "Naive character-pool entropy massively overestimates `aaaaAAAA1111`." },
    ],
    aiTeacherPrompt: {
      bn: "I built a Python password checker using character classes. Give me 3 deceptive passwords that fool naive checks and ask me how to catch them without writing code.",
      en: "I built a Python password checker using character classes. Give me 3 deceptive passwords that fool naive checks and ask me how to catch them without writing code.",
    },
    variations: [
      { title: { bn: "Passphrase Bonus", en: "Passphrase Scoring" }, twist: { bn: "৪+ র্যান্ডম শব্দের লম্বা পাসফ্রেজকে সঠিক স্কোর দাও।", en: "Properly reward 4+ word diceware-style passphrases." } },
      { title: { bn: "CLI Mask", en: "Hidden Input" }, twist: { bn: "`getpass` দিয়ে ইনপুট লুকিয়ে নাও যেন টার্মিনালে না দেখায়।", en: "Use `getpass` so passwords never echo in terminal history." } },
    ],
    verificationChecklist: [
      { bn: "`Password123!` কে Strong বলে না।", en: "Correctly flags `Password123!` as weak/common." },
      { bn: "খালি স্ট্রিং ও শুধু স্পেস দিলে ক্র্যাশ করে না।", en: "Handles empty strings and whitespace cleanly." },
    ],
  },
  {
    id: "mb-csv-grep",
    slug: "csv-grep-filter",
    track: "c",
    courseSlug: "c",
    estimatedMinutes: 30,
    level: "Core Rep",
    title: { bn: "Mini CSV Grep & Column Filter", en: "Mini CSV Grep & Column Filter" },
    boringGoal: {
      bn: "বড় ফাইল একবারে RAM-এ না তুলে লাইন-বাই-লাইন স্ট্রিমিং ও কোট করা কমা (`\"Dhaka, BD\"`) পার্সিং শিখবে।",
      en: "Learn line-by-line streaming, memory bounds, and quoted-comma CSV parsing traps.",
    },
    constraints: [
      { bn: "১০ MB ফাইলেও কনস্ট্যান্ট বাফার মেমোরি (`< 64KB`) রাখো।", en: "Stream line-by-line using bounded memory (`< 64KB`)." },
      { bn: "কোটের ভেতরের কমা (`\"Dhaka, BD\"`) যেন কলাম না ভাঙে।", en: "Do not split commas inside double-quoted fields." },
    ],
    stuckScenarios: [
      { bn: "সাধারণ `strtok(line, \",\")` পরপর দুই কমা (`a,,c`) স্কিপ করে দেয়!", en: "`strtok(line, \",\")` silently collapses empty fields (`a,,c`)." },
      { bn: "বাফার সাইজের চেয়ে লম্বা লাইন দু'ভাগে কেটে যায়।", en: "Lines longer than the fixed buffer split mid-record." },
    ],
    aiTeacherPrompt: {
      bn: "I am writing a streaming CSV filter in C. Why does strtok break on empty columns and quoted commas? Guide me toward a tiny state machine without writing code.",
      en: "I am writing a streaming CSV filter in C. Why does strtok break on empty columns and quoted commas? Guide me toward a tiny state machine without writing code.",
    },
    variations: [
      { title: { bn: "Column Pick", en: "Select Columns" }, twist: { bn: "`--cols 1,3` দিয়ে শুধু নির্দিষ্ট কলাম প্রিন্ট করো।", en: "Support `--cols 1,3` projection output." } },
      { title: { bn: "Case Insensitive", en: "`-i` Flag" }, twist: { bn: "বড়/ছোট হাতের অক্ষর উপেক্ষা করে সার্চ করো।", en: "Add `-i` case-insensitive substring matching." } },
    ],
    verificationChecklist: [
      { bn: "`a,,\"b,c\",d` ঠিক ৪টি কলাম হিসেবে পার্স হয়।", en: "`a,,\"b,c\",d` parses cleanly into 4 fields." },
      { bn: "ফাইল না থাকলে non-zero exit code দেয়।", en: "Returns non-zero exit code on missing file." },
    ],
  },
  {
    id: "mb-mini-lru",
    slug: "mini-lru-cache",
    track: "js",
    courseSlug: "dsa-problem-solving",
    estimatedMinutes: 30,
    level: "Core Rep",
    title: { bn: "Mini LRU Cache (O(1) Get/Put)", en: "Mini LRU Cache (O(1) Get/Put)" },
    boringGoal: {
      bn: "সিস্টেম ডিজাইন ও ইন্টারভিউয়ের ক্লাসিক প্রবলেম — নিজে শূন্য থেকে বানালে Eviction ও Recency অর্ডার আর কখনো ভুল হবে না।",
      en: "Classic systems/DSA rep — writing eviction invariants from scratch locks in O(1) cache mechanics.",
    },
    constraints: [
      { bn: "`get` এবং `put` দুটোই `O(1)` হতে হবে।", en: "Both `get` and `put` must run in O(1) time." },
      { bn: "`capacity = 0` ও existing key update ঠিকমতো হ্যান্ডেল করো।", en: "Handle `capacity = 0` and updating existing keys cleanly." },
    ],
    stuckScenarios: [
      { bn: "আগের কি-ই আপডেট করলে ডুপ্লিকেট সাইজ বেড়ে ভুল আইটেম ইভিক্ট হয়।", en: "Updating an existing key accidentally increments size or evicts wrong item." },
      { bn: "`get(key)` কল করার পরও recency আপডেট করতে ভুলে যাওয়া।", en: "Forgetting to promote a key to most-recently-used on `get()`." },
    ],
    aiTeacherPrompt: {
      bn: "I am implementing an O(1) LRU cache from scratch. Don't give code. Give me a 4-step sequence of get/put calls that usually breaks buggy LRU caches.",
      en: "I am implementing an O(1) LRU cache from scratch. Don't give code. Give me a 4-step sequence of get/put calls that usually breaks buggy LRU caches.",
    },
    variations: [
      { title: { bn: "TTL Expiry", en: "Add Per-Key TTL" }, twist: { bn: "সময় পেরিয়ে গেলে `get` রিটার্ন করবে `null`।", en: "Add optional `ttlMs` expiration checked lazily on `get`." } },
      { title: { bn: "Hit/Miss Stats", en: "Observability" }, twist: { bn: "`stats()` মেথড দিয়ে `hitRate` দেখাও।", en: "Track `hits`, `misses`, and `evictions` counters." } },
    ],
    verificationChecklist: [
      { bn: "৬টি এজ-কেস টেস্ট লিখে সব পাস করেছো।", en: "Passes 6 edge-case tests including `capacity=1` and overwrites." },
      { bn: "১ বার দেখে বোঝার পর না দেখে আবার বানিয়েছো।", en: "Rebuilt cleanly once from memory." },
    ],
  },
  {
    id: "mb-url-parser",
    slug: "url-query-parser",
    track: "rust",
    courseSlug: "networking",
    estimatedMinutes: 25,
    level: "Boring Starter",
    title: { bn: "URL & Query String Parser", en: "URL & Query String Parser" },
    boringGoal: {
      bn: "প্রতিদিনের HTTP API বাগ (ডাবল স্ল্যাশ, `+` vs `%20`, duplicate query keys) নিজে পার্স না করলে বোঝা যায় না।",
      en: "Demystifies daily web bugs: `+` vs `%20`, missing `=`, fragments `#hash`, and duplicate keys.",
    },
    constraints: [
      { bn: "কোনো `url` ক্রেট বা বিল্টইন `URL` ক্লাস ছাড়া লেখো।", en: "Do not use stdlib/third-party URL parsers." },
      { bn: "ডুপ্লিকেট কি (`?tag=a&tag=b`) লিস্ট হিসেবে রাখো।", en: "Preserve repeated query keys like `?tag=a&tag=b`." },
    ],
    stuckScenarios: [
      { bn: "`#fragment` বাদ না দিলে শেষ query value-তে `#section` ঢুকে যায়!", en: "Forgetting to strip `#fragment` pollutes the last query param." },
      { bn: "`?a=1=2` এ `split('=')` করলে `=2` কেটে যায়।", en: "Using `split('=')` instead of `split_once('=')` drops `=2`." },
    ],
    aiTeacherPrompt: {
      bn: "I am parsing URL query strings from scratch without a library. Ask me 3 nasty edge-case URLs that break naive string splits.",
      en: "I am parsing URL query strings from scratch without a library. Ask me 3 nasty edge-case URLs that break naive string splits.",
    },
    variations: [
      { title: { bn: "Percent Decode", en: "`%20` Decoding" }, twist: { bn: "ভুল `%ZZ` থাকলে ক্র্যাশ না করে নিরাপদভাবে হ্যান্ডেল করো।", en: "Decode valid `%XX` bytes and safely reject malformed `%ZZ`." } },
    ],
    verificationChecklist: [
      { bn: "`/search?q=a+b&k=1=2#top` ঠিকমতো ভাগ হয়।", en: "Correctly splits path, params, repeated keys, and fragment." },
    ],
  },
  {
    id: "mb-token-bucket",
    slug: "token-bucket-cli",
    track: "backend",
    courseSlug: "backend-engineering-polyglot",
    estimatedMinutes: 30,
    level: "Core Rep",
    title: { bn: "Token Bucket Rate Limiter Simulator", en: "Token Bucket Rate Limiter Simulator" },
    boringGoal: {
      bn: "ব্যাকএন্ড API সুরক্ষার মূল অ্যালগরিদম ৩০ মিনিটে নিজে কোড করলে DDoS/429 ডিজাইন একদম পরিষ্কার হবে।",
      en: "Builds intuition for API burst limits, refill math, and clock monotonicity.",
    },
    constraints: [
      { bn: "মোনোটোনিক ক্লক দিয়ে ফ্লোট টোকেন রিফিল হিসাব করো।", en: "Use monotonic clock deltas with fractional token refill." },
      { bn: "`capacity`-এর বেশি টোকেন যেন জমা না হয়।", en: "Clamp refilled tokens to max bucket capacity." },
    ],
    stuckScenarios: [
      { bn: "সিস্টেম ঘড়ি পিছিয়ে গেলে নেগেটিভ elapsed time আসে!", en: "Wall-clock jumps produce negative `elapsed` deltas." },
      { bn: "Burst=5 এর পর সাথে সাথে ৬ নম্বর রিকোয়েস্টকে `429` না দেওয়া।", en: "Off-by-one `>= 1` vs `> 0` lets fractional tokens pass." },
    ],
    aiTeacherPrompt: {
      bn: "I am coding a Token Bucket rate limiter. Don't give code. Explain why wall-clock time breaks refill math and how to test burst limits deterministically.",
      en: "I am coding a Token Bucket rate limiter. Don't give code. Explain why wall-clock time breaks refill math and how to test burst limits deterministically.",
    },
    variations: [
      { title: { bn: "Per-User Key", en: "Multi-Tenant Buckets" }, twist: { bn: "`user_id` প্রতি আলাদা bucket ও `Retry-After` সেকেন্ড রিটার্ন করো।", en: "Track per-user buckets and compute exact `Retry-After` seconds." } },
    ],
    verificationChecklist: [
      { bn: "বার্স্ট রিকোয়েস্টে ঠিক limit পর্যন্ত Allow এবং তারপর 429।", en: "Allows exact burst, rejects overflow, refills accurately." },
    ],
  },
  {
    id: "mb-log-counter",
    slug: "log-error-counter",
    track: "python",
    courseSlug: "devops-cloud-kubernetes",
    estimatedMinutes: 20,
    level: "Boring Starter",
    title: { bn: "Server Log Error Counter (Top-N)", en: "Server Log Error Counter (Top-N)" },
    boringGoal: {
      bn: "প্রোডাকশনে আউটেজ হলে যে কাজটা আসলেই করতে হয় — হাজার লাইনের লগ থেকে দ্রুত আসল কালপ্রিট বের করা!",
      en: "Real on-call muscle: extract top failing endpoints and status codes from noisy logs in seconds.",
    },
    constraints: [
      { bn: "পুরো ফাইল `.readlines()` না করে লাইন ধরে স্ট্রিম করো।", en: "Stream lines instead of loading the entire log into RAM." },
      { bn: "ভুল ফরম্যাটের লাইন স্কিপ করে কাউন্ট দেখাও।", en: "Count malformed lines instead of crashing mid-scan." },
    ],
    stuckScenarios: [
      { bn: "একই এন্ডপয়েন্ট `/orders/123` ও `/orders/456` আলাদা দেখাচ্ছে!", en: "Dynamic IDs (`/orders/123` vs `/orders/456`) split counts unless normalized." },
    ],
    aiTeacherPrompt: {
      bn: "I am building a streaming server log analyzer. Give me 1 hint on grouping URLs like /orders/123 and /orders/456 together without writing the regex.",
      en: "I am building a streaming server log analyzer. Give me 1 hint on grouping URLs like /orders/123 and /orders/456 together without writing the regex.",
    },
    variations: [
      { title: { bn: "5xx Alert", en: "Error Ratio Check" }, twist: { bn: "`5xx` হার > 2% হলে নন-জিরো এক্সিট কোড রিটার্ন করো।", en: "Exit with code `1` if the 5xx rate exceeds 2%." } },
    ],
    verificationChecklist: [
      { bn: "১০,০০০ লাইনের মক লগে Top-5 5xx রুট বের করে।", en: "Outputs Top-5 failing routes and malformed line count." },
    ],
  },
  {
    id: "mb-sql-detective",
    slug: "sql-slow-query-detective",
    track: "sql",
    courseSlug: "postgresql-internals-dba",
    estimatedMinutes: 25,
    level: "Core Rep",
    title: { bn: "SQL Slow-Query Detective (3 Fixes)", en: "SQL Slow-Query Detective (3 Fixes)" },
    boringGoal: {
      bn: "৩টি স্লো কোয়েরি নিজে `EXPLAIN ANALYZE` পড়ে ঠিক করলে ইনডেক্স ও `Seq Scan` নিয়ে ভয় চিরতরে চলে যাবে।",
      en: "Diagnose and fix 3 classic slow queries by reading `EXPLAIN (ANALYZE, BUFFERS)` yourself.",
    },
    constraints: [
      { bn: "আগে আনুমানিক কারণ খাতায় লিখো, তারপর ইনডেক্স দাও।", en: "Predict the plan bottleneck before creating any index." },
      { bn: "SARGable নয় এমন `WHERE date(created_at) = ...` ঠিক করো।", en: "Rewrite non-SARGable `WHERE func(col) = ...` predicates." },
    ],
    stuckScenarios: [
      { bn: "ইনডেক্স বানানোর পরও Postgres `Seq Scan` করছে! (কম ডেটা বা টাইপ মিসম্যাচ)", en: "Postgres still picks `Seq Scan` after adding an index due to selectivity or cast mismatch." },
    ],
    aiTeacherPrompt: {
      bn: "My PostgreSQL query still uses Seq Scan even with an index on created_at. Do NOT write the SQL fix. List 3 hypotheses I should check in EXPLAIN output.",
      en: "My PostgreSQL query still uses Seq Scan even with an index on created_at. Do NOT write the SQL fix. List 3 hypotheses I should check in EXPLAIN output.",
    },
    variations: [
      { title: { bn: "Covering Index", en: "Index-Only Scan" }, twist: { bn: "`INCLUDE (...)` দিয়ে `Heap Fetches: 0` আনার চেষ্টা করো।", en: "Add `INCLUDE` columns to achieve an Index-Only Scan." } },
    ],
    verificationChecklist: [
      { bn: "৩টি কোয়েরিতেই `shared read/hit` buffers কমেছে।", en: "Measurably reduced buffer reads across all 3 queries." },
    ],
  },
  {
    id: "mb-json-validator",
    slug: "json-config-validator",
    track: "js",
    courseSlug: "backend-engineering-polyglot",
    estimatedMinutes: 25,
    level: "Boring Starter",
    title: { bn: "JSON Config Validator (Friendly Errors)", en: "JSON Config Validator (Friendly Errors)" },
    boringGoal: {
      bn: "`Cannot read properties of undefined` এরর এড়াতে ফাইল লোডের সময়ই সব কনফিগ বাগ পরিষ্কারভাবে ধরো।",
      en: "Stop runtime crashes at startup by validating nested configs with clear path-based errors.",
    },
    constraints: [
      { bn: "Zod/Ajv ছাড়া নিজে ভ্যালিডেশন ফাংশন লেখো।", en: "No Zod/Ajv — write the validator from scratch." },
      { bn: "প্রথম এররে না থেমে *সব* এরর একসাথে পাথসহ (`db.port`) রিটার্ন করো।", en: "Collect ALL errors (e.g. `db.port must be 1..65535`) instead of stopping at the first." },
    ],
    stuckScenarios: [
      { bn: "`typeof null === 'object'` JS-এর ক্লাসিক ফাঁদে পড়ে ক্র্যাশ।", en: "`typeof null === 'object'` causes null dereference bugs in JS." },
    ],
    aiTeacherPrompt: {
      bn: "I am writing a dependency-free JSON config validator in JS/TS. Challenge my checks for null, arrays, NaN, and unknown keys without giving code.",
      en: "I am writing a dependency-free JSON config validator in JS/TS. Challenge my checks for null, arrays, NaN, and unknown keys without giving code.",
    },
    variations: [
      { title: { bn: "Unknown Keys", en: "Strict Typo Check" }, twist: { bn: "অজানা কি (`prot` vs `port`) থাকলে ওয়ার্নিং দাও।", en: "Warn on unknown keys to catch typos like `prot` vs `port`." } },
    ],
    verificationChecklist: [
      { bn: "`null`, array, ও নেগেটিভ পোর্ট দিলে স্পষ্ট এরর লিস্ট আসে।", en: "Rejects null, arrays, and out-of-range ports with exact paths." },
    ],
  },
  {
    id: "mb-mini-http",
    slug: "mini-http-request-parser",
    track: "c",
    courseSlug: "networking",
    estimatedMinutes: 45,
    level: "Twist Rep",
    title: { bn: "Mini HTTP/1.1 Request Parser", en: "Mini HTTP/1.1 Request Parser" },
    boringGoal: {
      bn: "একবার নিজে হাতে HTTP রিকোয়েস্ট টেক্সট পার্স করলে REST, Header, Body ও Keep-Alive আর কখনো ম্যাজিক মনে হবে না।",
      en: "Parsing raw HTTP/1.1 bytes turns REST headers, `Content-Length`, and partial reads from magic into clarity.",
    },
    constraints: [
      { bn: "র-স্ট্রিং থেকে method, path, headers, body আলাদা করো।", en: "Parse method, target path, case-insensitive headers, and body from raw text." },
      { bn: "হেডার কি case-insensitive (`Content-Length` == `content-length`) করো।", en: "Treat header names case-insensitively per RFC." },
    ],
    stuckScenarios: [
      { bn: "হেডারের ভ্যালুতে কোলন থাকে (`Host: localhost:3000`) — `split(':')` ভাঙে!", en: "`Host: localhost:3000` breaks naive `split(':')` calls." },
      { bn: "`\\r\\n\\r\\n` না এলে হেডার এখনো অসম্পূর্ণ (TCP partial read)।", en: "TCP can split a request right in the middle of a header line." },
    ],
    aiTeacherPrompt: {
      bn: "I am building a minimal HTTP/1.1 request parser from scratch. Do NOT give code. Ask me 2 security questions about malformed Content-Length or oversized headers.",
      en: "I am building a minimal HTTP/1.1 request parser from scratch. Do NOT give code. Ask me 2 security questions about malformed Content-Length or oversized headers.",
    },
    variations: [
      { title: { bn: "Partial Chunks", en: "Split Buffer Test" }, twist: { bn: "রিকোয়েস্টটাকে ৫ বাইট করে চাঙ্ক আকারে ফিড করে পার্স করো।", en: "Feed the raw request 5 bytes at a time to simulate real TCP streaming." } },
    ],
    verificationChecklist: [
      { bn: "`Host: localhost:8080` ও `Content-Length` ঠিকমতো পার্স হয়।", en: "Parses colons in header values and exact body byte length." },
    ],
  },
  {
    id: "mb-bloom-filter",
    slug: "bloom-filter-scratch",
    track: "c",
    courseSlug: "system-design",
    estimatedMinutes: 25,
    level: "Core Rep",
    title: { bn: "Bloom Filter From Scratch (Bit-Array)", en: "Bloom Filter From Scratch (Bit-Array)" },
    boringGoal: {
      bn: "বিট-অ্যারে আর `k`টি হ্যাশ দিয়ে নিজে Bloom Filter বানালে LSM-Tree ও DB ডিস্ক-রিড অপ্টিমাইজেশন চিরতরে বুঝে যাবে।",
      en: "Build a real bit-array Bloom Filter to internalize false positives, zero false negatives, and memory savings.",
    },
    constraints: [
      { bn: "কোনো রেডিমেড হ্যাশ লাইব্রেরি ছাড়া `FNV-1a` / double-hashing ব্যবহার করো।", en: "Use your own double-hash indices over a raw byte array." },
      { bn: "১,০০০ কী ইনসার্ট করে ফস-পজিটিভ হার মাপো।", en: "Measure empirical false-positive rate across 1,000 missing keys." },
    ],
    stuckScenarios: [
      { bn: "বিট পজিশন `h % (bytes * 8)`-এ নেগেটিভ signed int ওভারফ্লো ক্র্যাশ!", en: "Signed overflow creates negative array indices." },
    ],
    aiTeacherPrompt: {
      bn: "I am implementing a Bloom Filter in C/Rust/C#. Don't give code. Ask me why deleting an item by clearing bits breaks other keys.",
      en: "I am implementing a Bloom Filter in C/Rust/C#. Don't give code. Ask me why deleting an item by clearing bits breaks other keys.",
    },
    variations: [
      { title: { bn: "Counting Bloom", en: "Support Deletions" }, twist: { bn: "১-বিটের বদলে ৪-বিট কাউন্টার দিয়ে নিরাপদ `remove()` যোগ করো।", en: "Replace bits with counters so `remove()` works safely." } },
    ],
    verificationChecklist: [
      { bn: "ইনসার্ট করা ১০০% কী-তে `true` (০ false negative)।", en: "Zero false negatives on all inserted keys." },
    ],
  },
  {
    id: "mb-chash-ring",
    slug: "consistent-hash-ring-sim",
    track: "rust",
    courseSlug: "system-design",
    estimatedMinutes: 30,
    level: "Core Rep",
    title: { bn: "Consistent Hashing Ring Simulator", en: "Consistent Hashing Ring Simulator" },
    boringGoal: {
      bn: "১টি সার্ভার যোগ বা বাদ দিলে `mod N`-এ প্রায় সব কী মুভ হয় — রিং + virtual nodes বানালেই পার্থক্যটা চোখে দেখবে!",
      en: "Compare `key % N` vs a virtual-node hash ring by measuring moved keys when a node drops.",
    },
    constraints: [
      { bn: "প্রতিটি শার্ডে অন্তত `100`টি Virtual Node রাখো।", en: "Support configurable virtual nodes per physical shard." },
      { bn: "১টি নোড সরালে ঠিক কত % কী মুভ হলো প্রিন্ট করো।", en: "Measure exact % of keys reassigned after node removal." },
    ],
    stuckScenarios: [
      { bn: "রিং-এর শেষ প্রান্ত থেকে শুরুতে (`wrap-around` to node 0) ঘুরতে ভুলে যাওয়া!", en: "Forgetting clockwise wrap-around to index 0 crashes or misroutes keys." },
    ],
    aiTeacherPrompt: {
      bn: "I built a Consistent Hash Ring. Without giving code, ask me why 100 virtual nodes reduce skew compared to 1 node per server.",
      en: "I built a Consistent Hash Ring. Without giving code, ask me why 100 virtual nodes reduce skew compared to 1 node per server.",
    },
    variations: [
      { title: { bn: "Weighted Shards", en: "Heterogeneous Nodes" }, twist: { bn: "বড় সার্ভারকে ২x virtual nodes দিয়ে ডাবল ট্রাফিক দাও।", en: "Assign 2x vnodes to larger servers." } },
    ],
    verificationChecklist: [
      { bn: "৪→৩ নোডে ~২৫% কী মুভ হয় (`mod N`-এর ~৭৫% নয়!)।", en: "~25% keys move instead of ~75% under naive modulo." },
    ],
  },
  {
    id: "mb-webhook-dlq",
    slug: "webhook-retry-queue-dlq",
    track: "backend",
    courseSlug: "system-design",
    estimatedMinutes: 35,
    level: "Twist Rep",
    title: { bn: "Webhook Retry Queue + DLQ + HMAC", en: "Webhook Retry Queue + DLQ + HMAC" },
    boringGoal: {
      bn: "প্রোডাকশন পেমেন্ট ইন্টিগ্রেশনের পুরো লুপ: HMAC সাইন, টাইমস্ট্যাম্প চেক, এক্সপোনেনশিয়াল ব্যাকঅফ ও DLQ!",
      en: "Replicate real payment webhook reliability: HMAC signing, backoff retries, idempotency, and DLQ.",
    },
    constraints: [
      { bn: "৩০% ফেক `500` ফেইলিউর সিমুলেট করে রিট্রাই ও DLQ টেস্ট করো।", en: "Simulate 30% endpoint failures and prove poison pills hit DLQ." },
      { bn: "একই `event_id` দুবার এলে স্কিপ করো।", en: "Deduplicate identical `event_id`s idempotently." },
    ],
    stuckScenarios: [
      { bn: "রিট্রাই কিউয়ে `jitter` না থাকায় সব ফেইলড ইভেন্ট একসাথে হিট করে!", en: "Missing jitter causes synchronized retry storms." },
    ],
    aiTeacherPrompt: {
      bn: "I am coding a webhook dispatcher with retries and a DLQ. Don't give code. Ask me 2 questions about replay attacks and slow receivers.",
      en: "I am coding a webhook dispatcher with retries and a DLQ. Don't give code. Ask me 2 questions about replay attacks and slow receivers.",
    },
    variations: [
      { title: { bn: "DLQ Redrive", en: "Manual Redrive" }, twist: { bn: "`redrive()` কমান্ডে DLQ থেকে সব মেসেজ আবার মূল কিউয়ে পাঠাও।", en: "Add a redrive command replaying DLQ items once fixed." } },
    ],
    verificationChecklist: [
      { bn: "সর্বোচ্চ রিট্রাইয়ের পর পয়জন মেসেজ DLQ-তে জমা হয়।", en: "Unrecoverable events move cleanly into DLQ." },
    ],
  },
  // ===== C# & .NET Complete Track — 7 Boring Micro-Builds (L0–L1 → L8–L9+) =====
  {
    id: "mb-cs-cli-expense",
    slug: "csharp-single-file-expense-splitter",
    track: "csharp",
    courseSlug: "csharp-dotnet",
    estimatedMinutes: 20,
    level: "Boring Starter",
    title: { bn: "Single-File Expense Splitter (`dotnet run expense.cs`)", en: "Single-File Expense Splitter (`dotnet run expense.cs`)" },
    boringGoal: {
      bn: "দেখতে ছোট বিল-ভাগ করা CLI, কিন্তু `decimal` বনাম `double`, রাউন্ডিং গ্যাপ, আর `TryParse` দিয়ে অবৈধ ইনপুট ঠেকাতেই C# ফাউন্ডেশন শক্ত হয়।",
      en: "A tiny bill-splitting script that drills `decimal` precision, rounding remainders, `TryParse` safety, and `.NET 10` file-based apps.",
    },
    constraints: [
      { bn: "কোনো `.csproj` ছাড়া একটি মাত্র `expense.cs` ফাইল (.NET 10) দিয়ে বানাও।", en: "Build in a single `expense.cs` file with zero `.csproj` (.NET 10)." },
      { bn: "`double` নয় — সব টাকার হিসাব `decimal` ও `CultureInfo.InvariantCulture`-এ করো।", en: "Use `decimal` + `CultureInfo.InvariantCulture` (never `double` for money)." },
      { bn: "`100 / 3` হলে `33.33 * 3 = 99.99` হারিয়ে না ফেলে বাকি `0.01` প্রথম জনকে দাও।", en: "Reconcile the leftover `0.01` penny so splits always sum to the exact total." },
    ],
    stuckScenarios: [
      { bn: "`int.Parse(\"abc\")` দিলে প্রোগ্রাম `FormatException`-এ ক্র্যাশ করে।", en: "`int.Parse(\"abc\")` crashes with `FormatException`." },
      { bn: "`double` দিয়ে `0.1 + 0.2` করলে `0.30000000000000004` চলে আসে!", en: "`double` rounding leaks floating-point dust (`0.30000000000000004`)." },
    ],
    aiTeacherPrompt: {
      bn: "I am building a single-file C# expense splitter using decimal and TryParse. Do NOT write code. Ask me 2 questions about edge cases with rounding remainders and zero/negative inputs.",
      en: "I am building a single-file C# expense splitter using decimal and TryParse. Do NOT write code. Ask me 2 questions about edge cases with rounding remainders and zero/negative inputs.",
    },
    variations: [
      { title: { bn: "CSV Output", en: "CSV Export" }, twist: { bn: "`--csv` ফ্ল্যাগ দিলে প্রতিটি অংশগ্রহণকারীর শেয়ার CSV লাইনে প্রিন্ট করো।", en: "Print each participant's share as CSV when `--csv` is passed." } },
      { title: { bn: "Tip Percentage", en: "Tip Support" }, twist: { bn: "ঐচ্ছিক টিপ পার্সেন্টেজ যোগ করে আবার পেনি রিকনসিলিয়েশন ভেরিফাই করো।", en: "Add an optional tip percentage and still guarantee exact total sum." } },
    ],
    verificationChecklist: [
      { bn: "`100` টাকা ৩ জনে ভাগ করলে `[33.34, 33.33, 33.33]` হয় (মোট ঠিক `100.00`)।", en: "Splitting `100` across `3` sums strictly to `100.00`." },
      { bn: "`0` জন বা `-50` টাকা দিলে ক্র্যাশ না করে পরিষ্কার এরর দেখায়।", en: "Zero people or negative totals exit cleanly with an error." },
    ],
  },
  {
    id: "mb-cs-oop-ledger",
    slug: "csharp-immutable-bank-ledger",
    track: "csharp",
    courseSlug: "csharp-dotnet",
    estimatedMinutes: 30,
    level: "Boring Starter",
    title: { bn: "Immutable Bank Ledger (`field` + `Result<T>`)", en: "Immutable Bank Ledger (`field` + `Result<T>`)" },
    boringGoal: {
      bn: "OOP মানে শুধু getter/setter নয় — অবৈধ ট্রান্সফার অসম্ভব করা এবং এক্সেপশন ছাড়াই `Result<T>` ফেরত দেওয়া।",
      en: "Practice real encapsulation: block invalid states via private mutations and return explicit `Result<T>` errors instead of throwing.",
    },
    constraints: [
      { bn: "পাবলিক `set;` সম্পূর্ণ নিষিদ্ধ — সব ব্যালেন্স বদল `Deposit()` / `Withdraw()` মেথডে।", en: "Zero public setters; mutate balances only through invariant-guarded methods." },
      { bn: "Insufficient balance হলে `throw` নয়, `Result.Fail(\"InsufficientFunds\")` রিটার্ন করো।", en: "Return `Result.Fail` for insufficient funds instead of throwing exceptions." },
      { bn: "C# 14 `field` কিওয়ার্ড দিয়ে অ্যাকাউন্ট নাম ট্রিম ও ভ্যালিডেট করো।", en: "Validate account holder names with C# 14's `field` keyword." },
    ],
    stuckScenarios: [
      { bn: "নেগেটিভ `Deposit(-500)` কল করে গোপনে টাকা চুরি করা যাচ্ছে!", en: "Calling `Deposit(-500)` silently subtracts money if unguarded." },
      { bn: "ট্রানজ্যাকশন লগ `List<Entry>` সরাসরি রিটার্ন করলে বাইরের কোড `.Clear()` করতে পারে!", en: "Exposing `List<Entry>` directly lets callers mutate history externally." },
    ],
    aiTeacherPrompt: {
      bn: "I am designing an immutable C# bank ledger with Result<T> and private state. Challenge my invariants without writing code.",
      en: "I am designing an immutable C# bank ledger with Result<T> and private state. Challenge my invariants without writing code.",
    },
    variations: [
      { title: { bn: "IReadOnlyList Shield", en: "History Shield" }, twist: { bn: "হিস্টোরি প্রপার্টি `.AsReadOnly()` করে এক্সটার্নাল মিউটেশন বন্ধ করো।", en: "Expose history as `IReadOnlyList<Entry>` backed by `AsReadOnly()`." } },
      { title: { bn: "Transfer Rollback", en: "Atomic Transfer" }, twist: { bn: "`Transfer(to, amount)` লেখো যেন উইথড্র ফেইল করলে ডিপোজিট না হয়।", en: "Add `Transfer(to, amount)` guaranteeing debit/credit never half-apply." } },
    ],
    verificationChecklist: [
      { bn: "বাইরের কোড কোনোভাবেই ব্যালেন্স নেগেটিভ করতে বা হিস্টোরি মুছতে পারে না।", en: "No external caller can corrupt balance or mutate ledger history." },
      { bn: "সব ডোমেইন এরর টাইপড `Result` দিয়ে রিটার্ন হয়।", en: "Expected business failures return typed `Result` objects." },
    ],
  },
  {
    id: "mb-cs-linq-log",
    slug: "csharp-streaming-linq-log-analyzer",
    track: "csharp",
    courseSlug: "csharp-dotnet",
    estimatedMinutes: 35,
    level: "Core Rep",
    title: { bn: "Streaming Log Analyzer (`yield` + `CountBy`)", en: "Streaming Log Analyzer (`yield` + `CountBy`)" },
    boringGoal: {
      bn: "`ReadAllLines` দিয়ে RAM উড়িয়ে না দিয়ে স্ট্রিমিং `yield return` ও `.NET 9` `CountBy`/`AggregateBy` দিয়ে দ্রুত লগ রিপোর্ট বানাও।",
      en: "Process large log files in constant memory using `yield return` streams and `.NET 9` `CountBy`/`AggregateBy`.",
    },
    constraints: [
      { bn: "`File.ReadAllLines()` নিষিদ্ধ — `File.ReadLines()` দিয়ে স্ট্রিম করো।", en: "Ban `File.ReadAllLines()` — stream line-by-line via `File.ReadLines()`." },
      { bn: "`GroupBy(...).ToDictionary(...)` নয়, `.NET 9` `CountBy()` ব্যবহার করো।", en: "Aggregate status codes using `.NET 9` `CountBy()` instead of `GroupBy`." },
      { bn: "ম্যালফর্মড লাইনে ক্র্যাশ না করে `skippedCount` ট্র্যাক করো।", en: "Skip malformed lines safely while counting how many were skipped." },
    ],
    stuckScenarios: [
      { bn: "`IEnumerable` দুবার লুপ করে (`Any()` + `Count()`) পুরো ফাইল দুবার রিড হয়ে যাচ্ছে!", en: "Calling `.Any()` then `.Count()` silently reads the file twice." },
      { bn: "`yield return` মেথডে রাখা `ArgumentNullException` `MoveNext()` না ডাকা পর্যন্ত ফায়ার করে না।", en: "Argument validation inside an iterator runs too late until enumerated." },
    ],
    aiTeacherPrompt: {
      bn: "I am building a streaming C# log analyzer with yield return and CountBy. Don't give code. Ask me 2 questions about eager validation and multiple enumeration bugs.",
      en: "I am building a streaming C# log analyzer with yield return and CountBy. Don't give code. Ask me 2 questions about eager validation and multiple enumeration bugs.",
    },
    variations: [
      { title: { bn: "Top-3 Endpoints", en: "Top-3 Slowest Paths" }, twist: { bn: "`AggregateBy` দিয়ে প্রতিটি রুটের মোট ও গড় ল্যাটেন্সি বের করো।", en: "Use `AggregateBy` to compute total and average latency per route." } },
      { title: { bn: "Async Stream", en: "Convert to `IAsyncEnumerable`" }, twist: { bn: "`File.ReadLinesAsync` + `await foreach` + `CancellationToken` যোগ করো।", en: "Upgrade to `IAsyncEnumerable<LogEntry>` with cancellation support." } },
    ],
    verificationChecklist: [
      { bn: "১ লাখ লাইনের ফাইলে `ReadLines` ব্যবহার করে মাত্র ১ পাসেই রিপোর্ট বের হয়।", en: "Processes 100k synthetic lines in a single streaming pass." },
      { bn: "`null` ফাইলপাথ দিলে enumeration ছাড়াই সাথে সাথে এরর দেয়।", en: "Null/empty path fails eagerly before enumeration." },
    ],
  },
  {
    id: "mb-cs-minimal-api-di",
    slug: "csharp-minimal-api-hybridcache-di",
    track: "csharp",
    courseSlug: "csharp-dotnet",
    estimatedMinutes: 40,
    level: "Core Rep",
    title: { bn: "Minimal API + `HybridCache` + DI Lifetime Validator", en: "Minimal API + `HybridCache` + DI Validator" },
    boringGoal: {
      bn: "একটি বাস্তব ASP.NET Core 9/10 API-তে ইচ্ছা করেই Captive Dependency ঘটিয়ে ধরা, Keyed Services যোগ করা ও `HybridCache` দিয়ে stampede ঠেকানো।",
      en: "Trigger and fix a real DI captive dependency, register Keyed Services, and prove `HybridCache` stampede protection under load.",
    },
    constraints: [
      { bn: "`ValidateScopes = true` এবং `ValidateOnBuild = true` চালু রাখো।", en: "Enable `ValidateScopes` and `ValidateOnBuild` on startup." },
      { bn: "`GetOrCreateAsync`-এ ১০০টি কনকারেন্ট রিকোয়েস্ট পাঠিয়ে ফ্যাক্টরি কল `== 1` প্রমাণ করো।", en: "Send 100 concurrent cache misses and assert the factory runs strictly once." },
      { bn: "`IPayment` ইন্টারফেসের `bkash`/`stripe` দুটো Keyed Service বানাও।", en: "Register two `IPayment` strategies via `AddKeyedScoped`." },
    ],
    stuckScenarios: [
      { bn: "একটি `Singleton` কাউন্টারে `Scoped` সার্ভিস ইনজেক্ট করলে বুট-টাইমেই `InvalidOperationException`!", en: "Injecting a `Scoped` service into a `Singleton` fails startup validation." },
      { bn: "`IOptions<T>` ব্যবহার করায় কনফিগ বদলালেও অ্যাপ রিস্টার্ট ছাড়া আপডেট হয় না।", en: "`IOptions<T>` stays stale inside singletons instead of `IOptionsMonitor<T>`." },
    ],
    aiTeacherPrompt: {
      bn: "I am testing ASP.NET Core DI captive dependencies and HybridCache stampede protection. No code. Ask me what happens if my API scales to 3 pods without a Redis backplane.",
      en: "I am testing ASP.NET Core DI captive dependencies and HybridCache stampede protection. No code. Ask me what happens if my API scales to 3 pods without a Redis backplane.",
    },
    variations: [
      { title: { bn: "Tag Eviction Endpoint", en: "Tag Invalidation" }, twist: { bn: "`DELETE /cache/{tag}` বানিয়ে `RemoveByTagAsync` ভেরিফাই করো।", en: "Add an admin endpoint calling `RemoveByTagAsync` for instant invalidation." } },
      { title: { bn: "ProblemDetails Handler", en: "Global `IExceptionHandler`" }, twist: { bn: "একটি `IExceptionHandler` জুড়ে অপ্রত্যাশিত এক্সেপশনকে RFC 9457 `ProblemDetails`-এ বদলাও।", en: "Wire an `IExceptionHandler` emitting clean `ProblemDetails` JSON." } },
    ],
    verificationChecklist: [
      { bn: "CI/Production এনভায়রনমেন্টে `ValidateOnBuild` পাস করে।", en: "Service graph validates cleanly even with `ASPNETCORE_ENVIRONMENT=Production`." },
      { bn: "১০০ কনকারেন্ট মিসেও ডেটাবেস ফ্যাক্টরি কল ঠিক `1` থাকে।", en: "Factory hit counter stays strictly `1` under 100 concurrent misses." },
    ],
  },
  {
    id: "mb-cs-efcore-nplus1",
    slug: "csharp-efcore-nplus1-detective",
    track: "csharp",
    courseSlug: "csharp-dotnet",
    estimatedMinutes: 40,
    level: "Core Rep",
    title: { bn: "EF Core N+1 Query Detective (`LogTo` + `AsSplitQuery`)", en: "EF Core N+1 Query Detective (`LogTo` + `AsSplitQuery`)" },
    boringGoal: {
      bn: "নিজের হাতে একটি ভয়াবহ ৫০১-কুয়েরি N+1 লুপ বানিয়ে SQLite/Postgres-এ `LogTo` দিয়ে ধরা এবং ১টি অপটিমাইজড প্রজেকশনে নামানো!",
      en: "Build a deliberate 501-query N+1 bottleneck, catch it with `LogTo`, and collapse it down to 1 indexed projection.",
    },
    constraints: [
      { bn: "আসল SQLite/Postgres ব্যবহার করো (`InMemory` প্রোভাইডার নিষিদ্ধ!)।", en: "Use real SQLite or Postgres (never EF InMemory)." },
      { bn: "আগে N+1 ও `CreatedAt.Year == 2026` রান করে কুয়েরি কাউন্ট রেকর্ড করো।", en: "Log baseline query count & latency before applying any fix." },
      { bn: "ফিক্সের পর `.AsNoTracking()` + `.Select()` দিয়ে SQL রাউন্ড-ট্রিপ `1` করো।", en: "Collapse the fixed read path down to strictly `1` SQL query." },
    ],
    stuckScenarios: [
      { bn: "দুটো `.Include()` একসাথে দিলে রো-কাউন্ট গুণ হয়ে যায় (`Cartesian Explosion`)।", en: "Dual collection `.Include()` silently multiplies rows." },
      { bn: "EF Core `InMemory`-তে পাস করা টেস্ট আসল ডাটাবেসে `unique constraint` বা SQL ট্রান্সলেশনে ফেইল করে।", en: "EF InMemory masks SQL translation & unique-index bugs." },
    ],
    aiTeacherPrompt: {
      bn: "I fixed an EF Core N+1 query using AsSplitQuery and .Select(). Challenge my fix without code: when can AsSplitQuery return inconsistent snapshots?",
      en: "I fixed an EF Core N+1 query using AsSplitQuery and .Select(). Challenge my fix without code: when can AsSplitQuery return inconsistent snapshots?",
    },
    variations: [
      { title: { bn: "EF 10 `LeftJoin`", en: "EF Core 10 `LeftJoin`" }, twist: { bn: "একটি অর্ডার+কাস্টমার কোয়েরি `LeftJoin` দিয়ে লিখে জেনারেটেড SQL পরীক্ষা করো।", en: "Write an explicit `LeftJoin` query and inspect the generated SQL plan." } },
      { title: { bn: "SARGable Range", en: "Kill `YEAR()` Scan" }, twist: { bn: "`o.CreatedAt.Year == 2026` বদলে `>= start && < end` রেঞ্জ দিয়ে `EXPLAIN` প্ল্যান মেলাও।", en: "Rewrite `.Year == 2026` into a half-open range and verify index usage." } },
    ],
    verificationChecklist: [
      { bn: "Before vs After SQL কাউন্ট: `501` → `1` লগে প্রমাণিত।", en: "Logged SQL count drops from `501` down to `1`." },
      { bn: "কম্পোজিট ইনডেক্স `(TenantId, CreatedAt)` যোগ করা আছে।", en: "Composite index `(TenantId, CreatedAt)` exists in migrations." },
    ],
  },
  {
    id: "mb-cs-bounded-channel",
    slug: "csharp-bounded-channel-worker-queue",
    track: "csharp",
    courseSlug: "csharp-dotnet",
    estimatedMinutes: 35,
    level: "Twist Rep",
    title: { bn: "Backpressure Job Queue (`Channel.CreateBounded`)", en: "Backpressure Job Queue (`Channel.CreateBounded`)" },
    boringGoal: {
      bn: "ThreadPool starvation ও OOM ছাড়াই একটি হাই-থ্রুপুট প্রডিউসার-কনজ্যুমার পাইপলাইন তৈরি করা — সম্পূর্ণ `async/await` + `CancellationToken`।",
      en: "Wire a crash-safe producer-consumer worker queue with bounded backpressure, graceful drain, and zero `.Result` blocking.",
    },
    constraints: [
      { bn: "`CreateUnbounded()` ও `.Result`/`.Wait()` সম্পূর্ণ নিষিদ্ধ।", en: "Ban `CreateUnbounded()` and every `.Result`/`.Wait()` call." },
      { bn: "বাউন্ডেড ক্যাপাসিটি `10` রেখে ধীর কনজ্যুমারে প্রডিউসারকে ব্যাকপ্রেশারে থামাও।", en: "Cap capacity at `10` and prove a slow consumer throttles producers." },
      { bn: "`Ctrl+C` চাপলে বাকি কিউড জব শেষ করে তবেই শাটডাউন করো।", en: "Complete the writer and drain in-flight jobs cleanly on `Ctrl+C`." },
    ],
    stuckScenarios: [
      { bn: "`writer.Complete()` না ডাকলে কনজ্যুমারের `await foreach` চিরকাল ঝুলে থাকে!", en: "Forgetting `writer.Complete()` hangs the consumer loop forever." },
      { bn: "একটি জবে এক্সেপশন হলে পুরো ব্যাকগ্রাউন্ড টাস্ক নীরবে মরে যায়।", en: "An unhandled exception kills the background reader silently." },
    ],
    aiTeacherPrompt: {
      bn: "I am building a bounded System.Threading.Channels job queue in C#. Do NOT write code. Ask me how to choose between Wait, DropOldest, and DropWrite full modes.",
      en: "I am building a bounded System.Threading.Channels job queue in C#. Do NOT write code. Ask me how to choose between Wait, DropOldest, and DropWrite full modes.",
    },
    variations: [
      { title: { bn: "Multi-Consumer Fanout", en: "3 Worker Readers" }, twist: { bn: "একই চ্যানেলে `3`টি কনকারেন্ট কনজ্যুমার চালিয়ে থ্রুপুট ৩× করো (`SingleReader = false`)।", en: "Run 3 concurrent reader tasks with `SingleReader = false`." } },
      { title: { bn: "Poison-Pill Guard", en: "Retry + DLQ" }, twist: { bn: "৩ বার ফেইল করা জব আলাদা `_dlq` চ্যানেলে পাঠাও।", en: "Route jobs failing 3 times into a separate dead-letter channel." } },
    ],
    verificationChecklist: [
      { bn: "ধীর কনজ্যুমারে মেমোরি স্থির থাকে — কখনো ১০টির বেশি জব জমে না।", en: "Queue depth never exceeds `10` under fast producer bursts." },
      { bn: "শাটডাউনে কোনো কিউড জব হারিয়ে যায় না।", en: "Zero queued items are dropped during graceful shutdown." },
    ],
  },
  {
    id: "mb-cs-span-parser",
    slug: "csharp-zero-alloc-span-log-parser",
    track: "csharp",
    courseSlug: "csharp-dotnet",
    estimatedMinutes: 45,
    level: "Twist Rep",
    title: { bn: "Zero-Alloc Log Parser (`ReadOnlySpan<char>` + Benchmark)", en: "Zero-Alloc Log Parser (`ReadOnlySpan<char>` + Benchmark)" },
    boringGoal: {
      bn: "`Substring()` ও `Split()`-কে হটিয়ে `ReadOnlySpan<char>`, `SearchValues` ও `BenchmarkDotNet` দিয়ে `Allocated: 0 B` অর্জন করা!",
      en: "Eliminate heap allocations parsing structured log lines using `ReadOnlySpan<char>`, `SearchValues<char>`, and `[MemoryDiagnoser]`.",
    },
    constraints: [
      { bn: "আগে নাইভ `line.Split(' ')` ভার্সনের `Allocated Bytes` মাপো।", en: "Measure the naive `line.Split(' ')` allocation baseline first." },
      { bn: "নতুন ভার্সনে `Substring`, `Split(char)` বা `new string(...)` নিষিদ্ধ।", en: "Ban `Substring`, array `Split`, and `new string` inside the parser." },
      { bn: "`int.TryParse(span, ...)` ও `ReadOnlySpan<char>.Split` (.NET 9+) ব্যবহার করো।", en: "Use `int.TryParse(span, ...)` and span slicing for zero heap bytes." },
    ],
    stuckScenarios: [
      { bn: "`ReadOnlySpan<char>` কে ফিল্ডে বা `async` মেথডে রাখতে গেলে `CS8345`/`CS4012` এরর!", en: "Trying to store `ReadOnlySpan<char>` on a class or across `await` fails compilation." },
      { bn: "লগিংয়ের জন্য `span.ToString()` বারবার কল করলে আসল লাভটাই হারিয়ে যায়!", en: "Calling `.ToString()` inside the loop erases the zero-alloc win." },
    ],
    aiTeacherPrompt: {
      bn: "I rewrote a C# log parser using ReadOnlySpan<char> to hit 0 B allocated. Without code, ask me 2 tricky questions about UTF-8 vs UTF-16 spans and escaping across async boundaries.",
      en: "I rewrote a C# log parser using ReadOnlySpan<char> to hit 0 B allocated. Without code, ask me 2 tricky questions about UTF-8 vs UTF-16 spans and escaping across async boundaries.",
    },
    variations: [
      { title: { bn: "UTF-8 Byte Span", en: "Parse `ReadOnlySpan<byte>`" }, twist: { bn: "ডাইরেক্ট UTF-8 বাইট (`Utf8Parser.TryParse`) থেকে পার্স করে ডিকোডিং কস্টও বাদ দাও।", en: "Parse directly from UTF-8 bytes using `Utf8Parser`." } },
      { title: { bn: "SIMD Delimiters", en: "`SearchValues<char>`" }, twist: { bn: "মাল্টি-ডেলিমিটার খোঁজার জন্য `static readonly SearchValues<char>` ব্যবহার করো।", en: "Replace delimiter scans with a hoisted `SearchValues<char>`." } },
    ],
    verificationChecklist: [
      { bn: "`BenchmarkDotNet` (`[MemoryDiagnoser]`) রিপোর্টে `Allocated = 0 B` দেখায়।", en: "BenchmarkDotNet reports `0 B` allocated per parsed log line." },
      { bn: "খালি বা ভাঙা লগ লাইনে `IndexOutOfRangeException` ছাড়াই `false` রিটার্ন করে।", en: "Malformed or truncated lines return `false` safely." },
    ],
  },
  // ===== C & POSIX Systems Programming — 5 New Boring Micro-Builds (2 → 7 total) =====
  {
    id: "mb-c-mini-hexdump",
    slug: "c-binary-hexdump-cli",
    track: "c",
    courseSlug: "c",
    estimatedMinutes: 25,
    level: "Boring Starter",
    title: { bn: "Binary Hexdump CLI (`uint8_t` + `errno`)", en: "Binary Hexdump CLI (`uint8_t` + `errno`)" },
    boringGoal: {
      bn: "দেখতে সাধারণ ১৬-বাইট লাইন প্রিন্টার, কিন্তু `char` বনাম `unsigned char`, `0xFF` EOF বাগ ও `fread` partial read চেনার সেরা অনুশীলন।",
      en: "A compact 16-bytes-per-row binary inspector that permanently drills `uint8_t` vs signed `char`, `fread` partial reads, and `errno` hygiene.",
    },
    constraints: [
      { bn: "`fopen(path, \"rb\")` ব্যবহার করো — `fgets` নয়, `fread` দিয়ে ১৬ বাইট চাঙ্কে পড়ো।", en: "Open with `\"rb\"` and read 16-byte chunks using `fread`." },
      { bn: "কখনোই `char` দিয়ে বাইট প্রিন্ট কোরো না — `uint8_t`/`unsigned char` ব্যবহার করো।", en: "Use `uint8_t` so `0xFF` never sign-extends to `fffffffe`." },
      { bn: "ফাইল না থাকলে `perror` দিয়ে স্পষ্ট এরর ও exit code `1` দাও।", en: "Handle missing files via `perror` and return non-zero." },
    ],
    stuckScenarios: [
      { bn: "`0x80`–`0xFF` বাইট `%02x`-এ প্রিন্ট করলে `ffffff80` দেখায়!", en: "Signed `char` sign-extends `0x80..0xFF` to `ffffff80`." },
      { bn: "লুপ শেষে `ferror(fp)` চেক না করলে রিড এরর নিঃশব্দে EOF হয়ে যায়।", en: "Skipping `ferror(fp)` hides disk read failures." },
    ],
    aiTeacherPrompt: {
      bn: "I am writing a binary hexdump CLI in C. No code. Ask me 2 questions about why signed char breaks %02x and why ferror matters after fread.",
      en: "I am writing a binary hexdump CLI in C. No code. Ask me 2 questions about why signed char breaks %02x and why ferror matters after fread.",
    },
    variations: [
      { title: { bn: "ASCII Gutter", en: "Printable ASCII Column" }, twist: { bn: "ডান পাশে printable (`isprint(b)`) ক্যারেক্টার দেখাও, নাহলে `.`।", en: "Print ASCII column on the right, using `.` for non-printable bytes (cast to `unsigned char` before `isprint`!)." } },
      { title: { bn: "Offset Cap", en: "`-n <bytes>` Limit" }, twist: { bn: "`-n 64` দিলে প্রথম ৬৪ বাইট পড়েই থামো।", en: "Support stopping after `-n` bytes." } },
    ],
    verificationChecklist: [
      { bn: "`0x00` ও `0xFF` বাইটযুক্ত ফাইলে হুবহু `00` ও `ff` প্রিন্ট হয়।", en: "Binary bytes `0x00` and `0xFF` render cleanly as `00` and `ff`." },
      { bn: "`gcc -Wall -Wextra -Werror -fsanitize=address,undefined` শূন্য এরর।", en: "Runs cleanly under ASan and UBSan." },
    ],
  },
  {
    id: "mb-c-arena-alloc",
    slug: "c-fixed-arena-allocator",
    track: "c",
    courseSlug: "c",
    estimatedMinutes: 35,
    level: "Core Rep",
    title: { bn: "Fixed-Buffer Arena Allocator (`ckd_add` + `alignas`)", en: "Fixed-Buffer Arena Allocator (`ckd_add` + `alignas`)" },
    boringGoal: {
      bn: "১০০০ ছোট `malloc`/`free` বাদ দিয়ে একটি bump arena বানানো — যেখানে অ্যালাইনমেন্ট ও C23 `ckd_add` ওভারফ্লো গার্ড হাতে-কলমে শিখবে।",
      en: "Replace thousands of fragmented `malloc`/`free` calls with a clean bump arena enforcing alignment and C23 overflow checks.",
    },
    constraints: [
      { bn: "`arena_alloc(Arena *a, size_t size, size_t align)`-এ `align` অবশ্যই power of 2 হতে হবে।", en: "Validate `align` is a power of 2 (`(align & (align - 1)) == 0`)." },
      { bn: "সব অ্যাডিশনে `<stdckdint.h>` `ckd_add` ব্যবহার করো — কোনো wrap-around UB নয়।", en: "Use `ckd_add` for offset alignment arithmetic." },
      { bn: "`arena_reset()` করে O(1)-এ সব মেমোরি পুনঃব্যবহারযোগ্য করো।", en: "Support O(1) `arena_reset()`." },
    ],
    stuckScenarios: [
      { bn: "অ্যালাইনমেন্ট রাউন্ডিং ভুল হলে `uint64_t*` write UBSan-এ misaligned error দেয়!", en: "Bad padding math triggers UBSan misaligned pointer errors." },
      { bn: "`size = SIZE_MAX - 2` দিলে `(offset + size)` wrap হয়ে ছোট হয়ে যায়!", en: "Unchecked `offset + size` wraps around and hands out OOB memory." },
    ],
    aiTeacherPrompt: {
      bn: "I am building a C23 bump arena allocator with alignment and ckd_add. Do NOT write code. Ask me 2 questions about pointer alignment formulas and overflow edge cases.",
      en: "I am building a C23 bump arena allocator with alignment and ckd_add. Do NOT write code. Ask me 2 questions about pointer alignment formulas and overflow edge cases.",
    },
    variations: [
      { title: { bn: "Save/Restore Mark", en: "Arena Scoped Marks" }, twist: { bn: "`arena_mark()` / `arena_rewind(mark)` যোগ করো।", en: "Add temporary checkpoint rewind for nested parsing." } },
      { title: { bn: "Zero Init", en: "`arena_calloc` Helper" }, twist: { bn: "`ckd_mul` দিয়ে overflow-safe zero-initialized array allocator যোগ করো।", en: "Add `arena_calloc(a, n, sz)` guarded by `ckd_mul`." } },
    ],
    verificationChecklist: [
      { bn: "`SIZE_MAX` দিলে `nullptr` রিটার্ন করে — কখনো wrap করে না।", en: "Overflowing requests return `NULL`/`nullptr` safely." },
      { bn: "ASan + UBSan-এ `char` এর পর `uint64_t` অ্যালোকেট করেও শূন্য এরর।", en: "Mixed alignments pass UBSan cleanly." },
    ],
  },
  {
    id: "mb-c-safe-shell-spawn",
    slug: "c-safe-fork-exec-runner",
    track: "c",
    courseSlug: "c",
    estimatedMinutes: 40,
    level: "Core Rep",
    title: { bn: "Safe Fork-Exec Runner (`pipe2` + `EINTR` + `fflush`)", en: "Safe Fork-Exec Runner (`pipe2` + `EINTR` + `fflush`)" },
    boringGoal: {
      bn: "একটি চাইল্ড কমান্ড চালিয়ে stdout ক্যাপচার করা — এখানেই `fork`, `pipe2(O_CLOEXEC)`, `fflush(NULL)`, `_exit()` ও `EINTR`-সেফ `waitpid` একসাথে পাকা হয়।",
      en: "Launch a child command and capture stdout without FD leaks, double-flushes, zombie processes, or `EINTR` bugs.",
    },
    constraints: [
      { bn: "`pipe2(fds, O_CLOEXEC)` ও `dup3` ব্যবহার করো (`oldfd != newfd` চেকসহ)।", en: "Use atomic `pipe2(..., O_CLOEXEC)` and guarded `dup3`." },
      { bn: "`fork()`-এর আগে `fflush(NULL)` এবং `execvp` ফেইলে `_exit(127)` কল করো।", en: "Flush before `fork()` and call `_exit(127)` if `execvp` fails." },
      { bn: "প্যারেন্ট `read()` ও `waitpid()` উভয়ই `EINTR` লুপে চালাও।", en: "Retry both `read()` and `waitpid()` on `EINTR`." },
    ],
    stuckScenarios: [
      { bn: "প্যারেন্টে `fds[1]` (write-end) বন্ধ করতে ভুলে গেলে `read()` চিরকাল ঝুলে থাকে!", en: "Leaving the pipe write-end open in the parent deadlocks EOF forever." },
      { bn: "`exec` ফেইলে `exit()` দিলে প্যারেন্টের `stdout` বাফার দুইবার প্রিন্ট হয়।", en: "Calling `exit()` instead of `_exit()` flushes inherited stdio twice." },
    ],
    aiTeacherPrompt: {
      bn: "I am writing a POSIX fork+exec stdout capture helper with pipe2 and EINTR loops. No code. Ask me why the parent must close the write end and why _exit beats exit.",
      en: "I am writing a POSIX fork+exec stdout capture helper with pipe2 and EINTR loops. No code. Ask me why the parent must close the write end and why _exit beats exit.",
    },
    variations: [
      { title: { bn: "Error Pipe Trick", en: "Report `exec` `errno`" }, twist: { bn: "দ্বিতীয় `O_CLOEXEC` পাইপ দিয়ে চাইল্ডের `execvp` ফেইলিউর `errno` প্যারেন্টে পাঠাও।", en: "Use a second `O_CLOEXEC` pipe to forward `execvp` failure `errno` back cleanly." } },
      { title: { bn: "`posix_spawn` Swap", en: "Compare `posix_spawn`" }, twist: { bn: "`posix_spawn` দিয়ে একই কাজ লিখে তুলনা করো।", en: "Implement an equivalent launcher with `posix_spawn`." } },
    ],
    verificationChecklist: [
      { bn: "চাইল্ড এক্সিট হলে `ps` তালিকায় কোনো `<defunct>` zombie থাকে না।", en: "Zero zombie processes left behind." },
      { bn: "অবৈধ কমান্ড দিলে `127` স্ট্যাটাস ও ডুপ্লিকেট প্রিন্ট ছাড়া ক্লিন রিটার্ন।", en: "Non-existent binary returns exit code 127 cleanly." },
    ],
  },
  {
    id: "mb-c-epoll-echo",
    slug: "c-epoll-edge-triggered-echo",
    track: "c",
    courseSlug: "c",
    estimatedMinutes: 45,
    level: "Twist Rep",
    title: { bn: "Edge-Triggered `epoll` Echo Server (`EPOLLET`)", en: "Edge-Triggered `epoll` Echo Server (`EPOLLET`)" },
    boringGoal: {
      bn: "Nginx/Redis-এর মূল ইঞ্জিনটি নিজে ৪০–৬০ লাইন C-তে বানাও: `O_NONBLOCK`, `EPOLLET`, `EAGAIN` ড্রেনিং, `SOCK_CLOEXEC` ও `SIGPIPE` হ্যান্ডলিং!",
      en: "Build the core event loop behind Nginx and Redis: non-blocking sockets, `EPOLLET`, `EAGAIN` drain loops, and `MSG_NOSIGNAL`.",
    },
    constraints: [
      { bn: "`socket(..., SOCK_NONBLOCK | SOCK_CLOEXEC)` ও `accept4(..., SOCK_NONBLOCK | SOCK_CLOEXEC)` ব্যবহার করো।", en: "Use atomic non-blocking + CLOEXEC flags everywhere." },
      { bn: "`EPOLLET` মোডে `accept4` ও `read` দুটোই `EAGAIN` না আসা পর্যন্ত লুপ করো।", en: "Drain both `accept4` and `read` until `EAGAIN`/`EWOULDBLOCK`." },
      { bn: "`SIGPIPE` ইগনোর বা `MSG_NOSIGNAL` দিয়ে ড্রপড ক্লায়েন্টে সার্ভার বাঁচাও।", en: "Use `MSG_NOSIGNAL` so dropped peers return `EPIPE` instead of killing the server." },
    ],
    stuckScenarios: [
      { bn: "১৬ বাইট বাফার রেখে ১০০ বাইট পাঠালে লুপ না থাকলে বাকি ৮৪ বাইট চিরকাল আটকে থাকে!", en: "Without a drain loop, small buffers permanently stall under `EPOLLET`." },
      { bn: "ড্রপড ক্লায়েন্টে `write()` দিলে পুরো সার্ভার `SIGPIPE`-এ বন্ধ হয়ে যায়।", en: "Unmasked `SIGPIPE` kills the process on peer disconnect." },
    ],
    aiTeacherPrompt: {
      bn: "I am building a Linux edge-triggered epoll echo server. No code. Ask me 2 questions about draining partial writes and preventing FD leaks.",
      en: "I am building a Linux edge-triggered epoll echo server. No code. Ask me 2 questions about draining partial writes and preventing FD leaks.",
    },
    variations: [
      { title: { bn: "Tiny 16-Byte Buffer", en: "16-Byte Stress Test" }, twist: { bn: "বাফার মাত্র `16` বাইট রেখে ৫ KB মেসেজ পাঠিয়ে ড্রেনিং ভেরিফাই করো।", en: "Verify full echo integrity with a 16-byte stack read buffer." } },
      { title: { bn: "Safe `SIGTERM`", en: "Self-Pipe Shutdown" }, twist: { bn: "`sig_atomic_t` ফ্ল্যাগ ও শর্ট `epoll_wait` টাইমআউট দিয়ে ক্লিন শাটডাউন যোগ করো।", en: "Shut down cleanly on `SIGTERM` without calling `printf` inside the handler." } },
    ],
    verificationChecklist: [
      { bn: "৫০টি কনকারেন্ট ক্লায়েন্টেও `ls /proc/<PID>/fd` স্থির থাকে (০ লিক)।", en: "FD count returns to baseline after clients disconnect." },
      { bn: "ক্লায়েন্ট হঠাৎ `RST` পাঠালেও সার্ভার জীবিত থাকে।", en: "Abrupt client disconnects never crash the server." },
    ],
  },
  {
    id: "mb-c-asan-ubsan-hunt",
    slug: "c-sanitizer-bug-hunt-lab",
    track: "c",
    courseSlug: "c",
    estimatedMinutes: 30,
    level: "Twist Rep",
    title: { bn: "Sanitizer Bug-Hunt Lab (ASan + UBSan + TSan)", en: "Sanitizer Bug-Hunt Lab (ASan + UBSan + TSan)" },
    boringGoal: {
      bn: "নিজে ৪টি কুখ্যাত C বাগ (heap OOB, UAF, signed overflow, data race) বানিয়ে ASan, UBSan ও TSan-এর আসল রিপোর্ট পড়া ও ফিক্স করা!",
      en: "Plant and hunt 4 classic C bugs—heap OOB, UAF, signed overflow, and data race—reading real ASan, UBSan, and TSan output.",
    },
    constraints: [
      { bn: "দুটি আলাদা বিল্ড বানাও: `ASan+UBSan` এবং `TSan` (দুটো একসাথে কম্পাইল করা যায় না!)।", en: "Build two separate targets: `-fsanitize=address,undefined` and `-fsanitize=thread`." },
      { bn: "প্রতিটি বাগের প্রথম stack frame নোট করে তারপর ফিক্স করো।", en: "Log the exact failing report line before applying each fix." },
    ],
    stuckScenarios: [
      { bn: "`-fsanitize=address,thread` একসাথে দিলে কম্পাইলার এরর দেয়।", en: "ASan and TSan shadow memory layouts are incompatible." },
      { bn: "`-O2` ছাড়া signed overflow বাগ সবসময় চোখে পড়ে না — UBSan দিয়ে ধরতে হয়।", en: "Silent UB hides without UBSan or optimizer traps." },
    ],
    aiTeacherPrompt: {
      bn: "I just ran ASan and TSan on 4 planted C bugs. Do NOT fix them. Ask me to explain the difference between shadow memory errors and data races.",
      en: "I just ran ASan and TSan on 4 planted C bugs. Do NOT fix them. Ask me to explain the difference between shadow memory errors and data races.",
    },
    variations: [
      { title: { bn: "Add `gcc -fanalyzer`", en: "Static Analysis Pass" }, twist: { bn: "একটি মিসিং `free` রেখে `gcc -fanalyzer` দিয়ে রান না করেই ধরো।", en: "Catch a leak at compile time using `gcc -fanalyzer`." } },
      { title: { bn: "CI Gate", en: "`halt_on_error=1`" }, twist: { bn: "`UBSAN_OPTIONS=halt_on_error=1:print_stacktrace=1` দিয়ে কঠোর ফেইল-ফাস্ট টেস্ট চালাও।", en: "Enforce fail-fast UB crashes in CI using `UBSAN_OPTIONS`." } },
    ],
    verificationChecklist: [
      { bn: "চারটি বাগই আগে স্যানিটাইজারে ধরা পড়েছে এবং ফিক্সের পর exit code `0`।", en: "All 4 bugs reproduced loudly, then pass cleanly with zero warnings." },
    ],
  },
  // ===== Rust Zero to Top 1% — 6 New Boring Micro-Builds (1 → 7 total) =====
  {
    id: "mb-rs-word-freq",
    slug: "rust-utf8-word-freq-cli",
    track: "rust",
    courseSlug: "rust",
    estimatedMinutes: 20,
    level: "Boring Starter",
    title: { bn: "UTF-8 Word Frequency CLI (`entry()` API)", en: "UTF-8 Word Frequency CLI (`entry()` API)" },
    boringGoal: {
      bn: "সাধারণ শব্দ-গণনার CLI কিন্তু বাংলা/ইমোজি UTF-8 স্লাইসিং, `HashMap::entry`, ও শূন্য `unwrap()` অভ্যাস প্রথম দিনেই পাকা করে।",
      en: "A tiny word counter that drills UTF-8 safety, `HashMap::entry`, zero `unwrap()`, and clean iterator sorting.",
    },
    constraints: [
      { bn: "`unwrap()` ও `expect()` সম্পূর্ণ নিষিদ্ধ — `main() -> Result<(), Box<dyn Error>>` ব্যবহার করো।", en: "Zero `.unwrap()` / `.expect()` — propagate errors cleanly." },
      { bn: "`if !map.contains_key(...)` নয় — `entry(word).and_modify(...).or_insert(1)` ব্যবহার করো।", en: "Count words in one lookup via `HashMap::entry`." },
    ],
    stuckScenarios: [
      { bn: "বাংলা বা ইমোজি স্ট্রিংয়ে `&s[0..1]` দিলে রানটাইম প্যানিক!", en: "Byte-slicing UTF-8 characters panics at runtime." },
      { bn: "`&str` কী হিসেবে রেখে পরে লুপের লোকাল `String` ড্রপ করলে লাইফটাইম এরর (`E0597`)।", en: "Storing borrowed `&str` keys from a temporary line fails borrow checking." },
    ],
    aiTeacherPrompt: {
      bn: "I am writing a Rust UTF-8 word counter with HashMap::entry and zero unwrap(). No code. Ask me 2 questions about borrowed vs owned keys and sorting ties deterministically.",
      en: "I am writing a Rust UTF-8 word counter with HashMap::entry and zero unwrap(). No code. Ask me 2 questions about borrowed vs owned keys and sorting ties deterministically.",
    },
    variations: [
      { title: { bn: "Top-K Flag", en: "`--top N` Flag" }, twist: { bn: "শুধু শীর্ষ Nটি শব্দ দেখাও এবং সমান কাউন্টে বর্ণানুক্রমে সাজাও।", en: "Print top N words with deterministic alphabetical tie-breaking." } },
      { title: { bn: "Bangla Unicode Test", en: "Unicode Smoke Test" }, twist: { bn: "বাংলা ও ইমোজি মিশ্রিত ইনপুট ফাইলে ইউনিট টেস্ট পাস করাও।", en: "Verify Bangla text and emoji tokenize cleanly with zero panics." } },
    ],
    verificationChecklist: [
      { bn: "`cargo clippy -- -D warnings` শূন্য ওয়ার্নিং।", en: "Passes `cargo clippy -- -D warnings` cleanly." },
      { bn: "বাংলা টেক্সট ও খালি ফাইলে ক্র্যাশ ছাড়াই সঠিক আউটপুট দেয়।", en: "Handles Bangla UTF-8 and empty files gracefully." },
    ],
  },
  {
    id: "mb-rs-config-parser",
    slug: "rust-zero-copy-kv-parser",
    track: "rust",
    courseSlug: "rust",
    estimatedMinutes: 30,
    level: "Core Rep",
    title: { bn: "Zero-Copy KV Parser (`&'a str` + `let` Chains)", en: "Zero-Copy KV Parser (`&'a str` + `let` Chains)" },
    boringGoal: {
      bn: "একটিও `String` অ্যালোকেট না করে `&'a str` স্লাইস, লাইফটাইম `'a`, Rust 2024 `let` chains ও `thiserror` দিয়ে কনফিগ পার্সার বানাও।",
      en: "Parse `key=value` configs with zero heap string clones using `&'a str` lifetimes and Rust 2024 `let` chains.",
    },
    constraints: [
      { bn: "আউটপুট `HashMap<&'a str, &'a str>` — কোনো `.to_string()` বা `.clone()` নয়!", en: "Return borrowed `HashMap<&'a str, &'a str>` with zero string clones." },
      { bn: "লাইন নাম্বারসহ টাইপড `ParseError` রিটার্ন করো।", en: "Return typed errors containing the failing 1-based line number." },
    ],
    stuckScenarios: [
      { bn: "রিটার্ন করা `HashMap`-এ লোকাল `String` থেকে স্লাইস রাখলে `E0515`!", en: "Returning slices into a locally owned `String` fails borrow check." },
      { bn: "ভ্যালুর ভেতরে `=` থাকলে (`url=https://a?x=1`) `split('=')` ভেঙে যায় — `split_once('=')` ব্যবহার করো!", en: "Use `split_once('=')` so values containing `=` stay intact." },
    ],
    aiTeacherPrompt: {
      bn: "I am building a zero-copy key=value parser in Rust 2024 using &'a str. Do NOT write code. Ask me 2 questions about split_once edge cases and comment lines.",
      en: "I am building a zero-copy key=value parser in Rust 2024 using &'a str. Do NOT write code. Ask me 2 questions about split_once edge cases and comment lines.",
    },
    variations: [
      { title: { bn: "RPIT `use<'a>`", en: "Iterator With `use<'a>`" }, twist: { bn: "`impl Iterator<Item = Result<(&'a str, &'a str), ParseError>> + use<'a>` রিটার্ন করো।", en: "Yield parsed entries lazily with Rust 2024 `+ use<'a>`." } },
      { title: { bn: "Comment Support", en: "Ignore `#` & Blank Lines" }, twist: { bn: "`#` কমেন্ট ও খালি লাইন স্কিপ করো (কিন্তু আসল লাইন নম্বর ঠিক রাখো!)।", en: "Skip blank and `#` lines while preserving accurate error line numbers." } },
    ],
    verificationChecklist: [
      { bn: "`url=https://a.com?x=1` ঠিকভাবে `(\"url\", \"https://a.com?x=1\")` পার্স হয়।", en: "Preserves embedded `=` inside values." },
      { bn: "ভুল লাইনে সঠিক লাইন নম্বরসহ `Err` রিটার্ন করে।", en: "Malformed lines report exact 1-based line numbers." },
    ],
  },
  {
    id: "mb-rs-arc-cache",
    slug: "rust-arc-rwlock-ttl-cache",
    track: "rust",
    courseSlug: "rust",
    estimatedMinutes: 35,
    level: "Core Rep",
    title: { bn: "Thread-Safe Cache (`Arc<RwLock>` + `Weak`)", en: "Thread-Safe Cache (`Arc<RwLock>` + `Weak`)" },
    boringGoal: {
      bn: "`Arc<RwLock<HashMap>>`, `Send`/`Sync` ও `Weak<T>` দিয়ে সাইকেল-মুক্ত প্যারেন্ট-চাইল্ড গ্রাফ ও TTL এক্সপায়ারি তৈরি করো।",
      en: "Combine `Arc<RwLock<T>>`, `Weak<T>` back-references, and TTL expiry without deadlocks or reference cycles.",
    },
    constraints: [
      { bn: "রিড ও রাইট গার্ড একই থ্রেডে ওভারল্যাপ করবে না (নাহলে `RwLock` deadlock!)।", en: "Never hold a read guard while requesting a write guard on the same thread." },
      { bn: "প্যারেন্ট-চাইল্ড নোড লিংকে `Weak<Node>` ব্যবহার করে `strong_count == 1` প্রমাণ করো।", en: "Use `Weak<Node>` for parent links to prevent cycle leaks." },
    ],
    stuckScenarios: [
      { bn: "`read()` গার্ড বেঁচে থাকা অবস্থায় `write()` কল করলে চিরতরে হ্যাং!", en: "Upgrading a `RwLockReadGuard` to write deadlocks the thread." },
      { bn: "দুদিকেই `Arc` রাখলে ড্রপ শেষেও মেমোরি ফ্রি হয় না।", en: "Mutual `Arc` edges leak permanently." },
    ],
    aiTeacherPrompt: {
      bn: "I am implementing a thread-safe TTL cache using Arc<RwLock<HashMap>> and Weak links. No code. Ask me 2 questions about RwLock write starvation and reference cycles.",
      en: "I am implementing a thread-safe TTL cache using Arc<RwLock<HashMap>> and Weak links. No code. Ask me 2 questions about RwLock write starvation and reference cycles.",
    },
    variations: [
      { title: { bn: "Bounded Eviction", en: "Max Capacity Cap" }, twist: { bn: "ক্যাপাসিটি পূর্ণ হলে পুরোনো/মেয়াদোত্তীর্ণ এন্ট্রি আগে সরাও।", en: "Evict expired entries before accepting new keys at capacity." } },
      { title: { bn: "Multi-Thread Test", en: "8-Thread Stress Test" }, twist: { bn: "`thread::scope` দিয়ে ৮টি থ্রেডে কনকারেন্ট রিড/রাইট টেস্ট করো।", en: "Hammer get/set concurrently across 8 scoped threads." } },
    ],
    verificationChecklist: [
      { bn: "রুট নোড ড্রপ হওয়ার পর `Weak::upgrade()` `None` দেয়।", en: "`Weak::upgrade()` returns `None` once the owner drops." },
      { bn: "৮টি থ্রেডেও কোনো ডেডলক বা প্যানিক নেই।", en: "Passes 8-thread stress test with zero deadlocks." },
    ],
  },
  {
    id: "mb-rs-tokio-timeout-proxy",
    slug: "rust-tokio-cancel-safe-relay",
    track: "rust",
    courseSlug: "rust",
    estimatedMinutes: 45,
    level: "Twist Rep",
    title: { bn: "Cancel-Safe Async Relay (`tokio::select!` + `reserve`)", en: "Cancel-Safe Async Relay (`tokio::select!` + `reserve`)" },
    boringGoal: {
      bn: "প্রোডাকশন Async Rust-এর মূল পরীক্ষা: `select!` ক্যান্সেলেশন, `tx.reserve().await`, শর্ট `std::sync::Mutex` স্কোপ ও `spawn_blocking`!",
      en: "Build a rock-solid Tokio worker racing shutdown against channel traffic using `reserve()`, tight sync locks, and graceful drain.",
    },
    constraints: [
      { bn: "`tokio::select!`-এ `write_all` বা `Mutex::lock()` রাখবে না!", en: "Keep only cancel-safe branches inside `tokio::select!`." },
      { bn: "কাউন্টারে `std::sync::Mutex` ব্যবহার করে `.await`-এর আগেই গার্ড ড্রপ করো।", en: "Use `std::sync::Mutex` and drop guards before `.await`." },
      { bn: "শাটডাউনে কিউতে থাকা সব মেসেজ ড্রেন করে তবেই রিটার্ন করো।", en: "Drain all remaining queued messages on graceful shutdown." },
    ],
    stuckScenarios: [
      { bn: "`MutexGuard` ধরে `.await` করলে `tokio::spawn` `!Send` এরর দেয়।", en: "Holding `std::sync::MutexGuard` across `.await` fails `Send` check." },
      { bn: "একই ফিউচারকে `select!` লুপে বারবার পোল করতে `tokio::pin!` লাগে।", en: "Forgetting `tokio::pin!` restarts the timer every loop iteration." },
    ],
    aiTeacherPrompt: {
      bn: "I am building a cancel-safe Tokio message relay using select! and tx.reserve(). No code. Challenge how my relay handles slow downstream receivers during shutdown.",
      en: "I am building a cancel-safe Tokio message relay using select! and tx.reserve(). No code. Challenge how my relay handles slow downstream receivers during shutdown.",
    },
    variations: [
      { title: { bn: "Timeout Drain", en: "5s Shutdown Deadline" }, twist: { bn: "ড্রেনিংয়ে `tokio::time::timeout` বসিয়ে ধীর কনজ্যুমারেও প্রসেস আটকাতে দিও না।", en: "Cap shutdown draining with a hard deadline." } },
      { title: { bn: "Blocking Hash Job", en: "Add `spawn_blocking`" }, twist: { bn: "ভারী CPU কাজের অংশটুকু `spawn_blocking`-এ পাঠিয়ে ল্যাটেন্সি বাঁচাও।", en: "Offload CPU-heavy work via `spawn_blocking`." } },
    ],
    verificationChecklist: [
      { bn: "শাটডাউন টেস্টে `1000` পাঠানো মেসেজের সবকটি (`1000`) রিসিভ হয়।", en: "All 1,000 sent messages survive graceful shutdown." },
      { bn: "`cargo clippy` পাস এবং টাস্ক `tokio::spawn` (`Send`)-এ কম্পাইল হয়।", en: "Compiles cleanly inside `tokio::spawn` (`Send`)." },
    ],
  },
  {
    id: "mb-rs-proc-derive",
    slug: "rust-hygienic-macro-builder",
    track: "rust",
    courseSlug: "rust",
    estimatedMinutes: 40,
    level: "Core Rep",
    title: { bn: "Hygienic `macro_rules!` Map & Struct Builder", en: "Hygienic `macro_rules!` Map & Struct Builder" },
    boringGoal: {
      bn: "`$crate::`, `::core::`, trailing comma সাপোর্ট ও পরিষ্কার compile-error ডিজাইন শিখে Rust ম্যাক্রো ভীতি দূর করো।",
      en: "Author hygienic declarative macros handling trailing commas, shadowed names, and clean repetition syntax.",
    },
    constraints: [
      { bn: "কলার `HashMap` বা `Result` শ্যাডো করলেও ম্যাক্রো যেন না ভাঙে (`::std::...`)।", en: "Use fully-qualified `::std::` / `$crate::` paths everywhere." },
      { bn: "Trailing comma (`map!{ \"a\" => 1, }`) এবং খালি ইনপুট (`map!{}`) দুটোই সাপোর্ট করো।", en: "Support both empty input and optional trailing commas." },
    ],
    stuckScenarios: [
      { bn: "ট্রেলিং কমা দিলে `$(,)?` বাদ পড়ায় সিনট্যাক্স এরর!", en: "Missing `$(,)?` rejects idiomatic trailing commas." },
      { bn: "রিপিটেড আর্গুমেন্ট (`$expr`) দুবার ইভালুয়েট করলে সাইড-ইফেক্ট দুবার ঘটে।", en: "Evaluate expression fragments strictly once." },
    ],
    aiTeacherPrompt: {
      bn: "I am writing a hygienic macro_rules! builder in Rust. No code. Ask me 2 questions about shadowing safety and fragment specifier choices ($expr vs $tt).",
      en: "I am writing a hygienic macro_rules! builder in Rust. No code. Ask me 2 questions about shadowing safety and fragment specifier choices ($expr vs $tt).",
    },
    variations: [
      { title: { bn: "Pre-Count Capacity", en: "Zero Realloc `map!`" }, twist: { bn: "`with_capacity` দিয়ে রিপিটেশন সংখ্যা আগেই গুনে নাও!", en: "Count macro arms at compile time to pre-allocate exact capacity." } },
      { title: { bn: "Shadowing Test", en: "Break Hygiene Test" }, twist: { bn: "টেস্টে `struct HashMap;` ডিফাইন করে প্রমাণ করো তোমার ম্যাক্রো তবুও কাজ করে।", en: "Define a dummy `struct HashMap;` in a test and verify the macro still works." } },
    ],
    verificationChecklist: [
      { bn: "খালি, সিঙ্গেল ও ট্রেলিং-কমা তিনটি কেসই টেস্টে পাস।", en: "Empty, single, and trailing-comma invocations all compile." },
      { bn: "নাম শ্যাডো করলেও কোনো কম্পাইল এরর আসে না।", en: "Survives local type shadowing cleanly." },
    ],
  },
  {
    id: "mb-rs-miri-ringbuf",
    slug: "rust-miri-maybeuninit-ringbuf",
    track: "rust",
    courseSlug: "rust",
    estimatedMinutes: 40,
    level: "Twist Rep",
    title: { bn: "Sound `MaybeUninit<T>` RingBuffer (Miri Verified)", en: "Sound `MaybeUninit<T>` RingBuffer (Miri Verified)" },
    boringGoal: {
      bn: "একটি বাস্তব safe wrapper over `unsafe` লেখো যা `cargo +nightly miri test` এবং `MIRIFLAGS=\"-Zmiri-tree-borrows\"` উভয়েই ০ UB ও ০ leak-এ পাস করে!",
      en: "Write a fixed-capacity ring buffer over `[MaybeUninit<T>; N]` with proper `Drop` and pass Miri under both Stacked & Tree Borrows.",
    },
    constraints: [
      { bn: "প্রতিটি `unsafe` ব্লকের উপরে স্পষ্ট `// SAFETY:` কমেন্ট বাধ্যতামূলক।", en: "Document every `unsafe` block with an explicit `// SAFETY:` proof." },
      { bn: "`Drop` ইমপ্লিমেন্টেশনে কেবল live `[head..len]` আইটেমগুলোই `assume_init_drop()` করো।", en: "Drop strictly live elements in `Drop::drop` — zero leaks, zero double-drops." },
    ],
    stuckScenarios: [
      { bn: "পুরো বাফার `drop_in_place` করলে আন-ইনিশিয়ালাইজড স্লটে Miri সাথে সাথেই UB ধরে!", en: "Dropping empty slots triggers instant Miri UB." },
      { bn: "পুষে ওভারফ্লো হলে পুরোনো `T` ওভাররাইটের আগে `drop` না করলে মেমোরি লিক!", en: "Overwriting a full slot without dropping leaks `T`." },
    ],
    aiTeacherPrompt: {
      bn: "I am building a MaybeUninit<T> RingBuffer verified under Miri. No code. Ask me 2 soundness questions about Drop ordering and zero-sized types (ZSTs).",
      en: "I am building a MaybeUninit<T> RingBuffer verified under Miri. No code. Ask me 2 soundness questions about Drop ordering and zero-sized types (ZSTs).",
    },
    variations: [
      { title: { bn: "Tree Borrows Check", en: "Verify Both Models" }, twist: { bn: "ডিফল্ট Stacked Borrows ও `-Zmiri-tree-borrows` উভয়েই পাস করো।", en: "Run Miri with both Stacked Borrows and Tree Borrows." } },
      { title: { bn: "Non-Copy `String` Test", en: "Test Drop Counting" }, twist: { bn: "`String` ঢুকিয়ে/বের করে ও আংশিক অবস্থায় ড্রপ করে Miri-তে ০ লিক প্রমাণ করো।", en: "Push/pop `String` items and verify zero leaked heap allocations." } },
    ],
    verificationChecklist: [
      { bn: "`cargo +nightly miri test` -> `0 UB, 0 leaks`।", en: "Zero UB and zero leaks under default Miri." },
      { bn: "`MIRIFLAGS=\"-Zmiri-tree-borrows\" cargo +nightly miri test` -> পাস।", en: "Passes under Miri Tree Borrows too." },
    ],
  },
  {
    id: "mb-sd-tradeoff-matrix",
    slug: "systems-leverage-connascence-audit",
    track: "backend",
    courseSlug: "system-design",
    estimatedMinutes: 25,
    level: "Boring Starter",
    title: { bn: "Leverage & Cynefin Bottleneck Audit Kata", en: "Leverage & Cynefin Bottleneck Audit Kata" },
    boringGoal: {
      bn: "একটি বাস্তব রিকারিং প্রজেক্ট বাগ বেছে নিয়ে দুর্বল Parameter ফিক্স বনাম Donella Meadows-এর উচ্চ-লিভারেজ Rule/Information-Flow ফিক্স ১ পাতায় আলাদা করা।",
      en: "Take one recurring bottleneck and separate weak parameter tweaks from high-leverage feedback/rule changes under Cynefin and Conway's Law.",
    },
    constraints: [
      { bn: "প্রথম ১০ মিনিটে কোনো টুল বা নতুন ফ্রেমওয়ার্কের নাম নেবে না।", en: "Do not propose any new tool or framework in the first 10 minutes." },
      { bn: "অন্তত ১টি Reinforcing Feedback Loop ও ১টি Second-Order Effect আঁকো।", en: "Sketch 1 reinforcing feedback loop and 1 unintended second-order effect." },
    ],
    stuckScenarios: [
      { bn: "প্রথম সমাধানটা ঘুরেফিরে ‘আরও বড় সার্ভার বা টাইমআউট বাড়াও’ (weak parameter) হয়ে যাচ্ছে!", en: "Falling back to weak parameter tweaks (bigger box, longer timeout) instead of changing information flows or rules." },
      { bn: "নতুন KPI বসালে টিম সেটা কীভাবে গেম করতে পারে (Goodhart's Law) ভাবতে ভুলে যাওয়া।", en: "Forgetting to pair a new target metric with a balancing counter-metric." },
    ],
    aiTeacherPrompt: {
      bn: "I drafted a 1-page systems bottleneck audit with a Cynefin classification and a proposed rule change. Do NOT rewrite it. Ask me 2 challenging questions about second-order effects and Goodhart's Law.",
      en: "I drafted a 1-page systems bottleneck audit with a Cynefin classification and a proposed rule change. Do NOT rewrite it. Ask me 2 challenging questions about second-order effects and Goodhart's Law.",
    },
    variations: [
      { title: { bn: "Wardley Check", en: "Build vs Buy Audit" }, twist: { bn: "তোমার সিস্টেমের ৫টি কম্পোনেন্টকে Genesis/Custom বনাম Commodity হিসেবে চিহ্নিত করো।", en: "Classify 5 components into Custom differentiators vs Commodity utilities." } },
      { title: { bn: "Conway Overlay", en: "Org-Boundary Check" }, twist: { bn: "কোন টিম-হ্যান্ডঅফ সবচেয়ে বড় ডিলে তৈরি করছে তা তীর দিয়ে দেখাও।", en: "Highlight the single cross-team handoff delaying deployments most." } },
    ],
    verificationChecklist: [
      { bn: "Cynefin ডোমেইন, Reinforcing Loop ও ১টি Strong Rule/Info-Flow ফিক্স স্পষ্ট।", en: "Cynefin domain, reinforcing loop, and high-leverage fix all explicitly named." },
      { bn: "Goodhart Counter-Metric যুক্ত করা আছে।", en: "Includes at least one balancing counter-metric." },
    ],
  },
  {
    id: "mb-sd-c4-blueprint",
    slug: "c4-context-container-blueprint-kata",
    track: "backend",
    courseSlug: "system-design",
    estimatedMinutes: 25,
    level: "Core Rep",
    title: { bn: "C4 Context + Container Blueprint Kata", en: "C4 Context + Container Blueprint Kata" },
    boringGoal: {
      bn: "অস্পষ্ট বক্স-ও-অ্যারো বাদ দিয়ে Foodpanda/bKash-স্টাইল চেকআউট সিস্টেমের পরিষ্কার C4 Level 1 ও Level 2 ডায়াগ্রাম (Mermaid/Structurizr) গিটে তৈরি করো।",
      en: "Replace hand-wavy whiteboard boxes with crisp, protocol-labeled C4 Level 1 (Context) and Level 2 (Container) diagrams as code.",
    },
    constraints: [
      { bn: "L1 এবং L2 কখনো একই ডায়াগ্রামে মিশাবে না।", en: "Never mix C4 Context and Container zoom levels on one diagram." },
      { bn: "প্রতিটি তীরে (arrow) প্রোটোকল ও স্পষ্ট দায়িত্ব লেবেল বাধ্যতামূলক (যেমন `HTTPS/JSON`, `AMQP OrderPaid`)।", en: "Label every single arrow with both protocol and business intent." },
    ],
    stuckScenarios: [
      { bn: "অভ্যন্তরীণ ক্লাস (`OrderHelper`) ভুল করে L2 Container ডায়াগ্রামে ঢুকে পড়া।", en: "Accidentally drawing internal classes inside a Level 2 Container diagram." },
      { bn: "কোন ডেটা স্টোরের মালিক কোন সার্ভিস (Architectural Quantum) তা অস্পষ্ট থাকা।", en: "Leaving shared DB ownership ambiguous across multiple containers." },
    ],
    aiTeacherPrompt: {
      bn: "Review my C4 Level 1 and Level 2 Mermaid diagram text for an e-commerce checkout system. Do NOT redraw it. Point out any mixed abstraction levels or unlabeled arrows.",
      en: "Review my C4 Level 1 and Level 2 Mermaid diagram text for an e-commerce checkout system. Do NOT redraw it. Point out any mixed abstraction levels or unlabeled arrows.",
    },
    variations: [
      { title: { bn: "Failure Overlay", en: "Mark Single Points of Failure" }, twist: { bn: "কোন ১টি কন্টেইনার ডাউন হলে পুরো চেকআউট থেমে যাবে তা লাল রঙে চিহ্নিত করো।", en: "Annotate every container whose failure causes total checkout outage." } },
      { title: { bn: "Quantum Count", en: "Count Architectural Quanta" }, twist: { bn: "তোমার ডায়াগ্রামে ঠিক কয়টি স্বাধীন Quantum আছে প্রমাণসহ লিখো।", en: "Count true independently deployable quanta with isolated DB boundaries." } },
    ],
    verificationChecklist: [
      { bn: "L1 ও L2 আলাদা দুটি স্পষ্ট Mermaid/Text ডায়াগ্রাম।", en: "Separate clean L1 Context and L2 Container diagrams." },
      { bn: "কোনো লেবেলবিহীন তীর নেই ও প্রতিটি DB-র একক মালিক নির্ধারিত।", en: "Zero unlabeled arrows; every datastore has one clear owner." },
    ],
  },
  {
    id: "mb-sd-1page-adr",
    slug: "one-page-adr-fitness-function-kata",
    track: "backend",
    courseSlug: "system-design",
    estimatedMinutes: 20,
    level: "Core Rep",
    title: { bn: "1-Page ADR + CI Fitness Function Kata", en: "1-Page ADR + CI Fitness Function Kata" },
    boringGoal: {
      bn: "Modular Monolith বনাম Microservices নিয়ে ১ পাতার একটি বাস্তব Git ADR লিখো — যাতে Rejected Alternatives, accepted pain ও ১টি স্বয়ংক্রিয় Fitness Function থাকবে।",
      en: "Draft a brutal, honest 1-page ADR comparing Modular Monolith vs Microservices, paired with an executable CI fitness check to prevent drift.",
    },
    constraints: [
      { bn: "কমপক্ষে ২টি Rejected Alternative ও ৩টি Negative Consequence লিখতেই হবে।", en: "Must include at least 2 rejected options and 3 honest negative consequences." },
      { bn: "ডিজাইন রিভিউয়ের জন্য ১টি স্পষ্ট Revisit Trigger সংখ্যা দাও (যেমন QPS/টিম সাইজ)।", en: "Include a concrete numeric revisit trigger (team size, QPS, or SLO gap)." },
    ],
    stuckScenarios: [
      { bn: "সব ‘Consequences’ পজিটিভ লিখে ফেলা — আসল ট্রেড-অফ এড়িয়ে যাওয়া!", en: "Listing only pros under Consequences instead of naming the pain accepted." },
      { bn: "Fitness Function হিসেবে ‘মানুষকে কোড রিভিউ করতে বলা’র মতো ম্যানুয়াল রুল লেখা।", en: "Writing a manual wiki rule instead of an automated CI check." },
    ],
    aiTeacherPrompt: {
      bn: "I wrote a 1-page ADR choosing Modular Monolith over Microservices. Play the role of a skeptical Principal Architect and ask 3 tough questions about my rejected alternatives and fitness check.",
      en: "I wrote a 1-page ADR choosing Modular Monolith over Microservices. Play the role of a skeptical Principal Architect and ask 3 tough questions about my rejected alternatives and fitness check.",
    },
    variations: [
      { title: { bn: "Supersede Chain", en: "Practice ADR-0002" }, twist: { bn: "ধরো টিম ১০ → ৪৫ জন হয়েছে; ADR-0001 কে `Superseded` করে নতুন এক্সট্রাকশন ADR লেখো।", en: "Mark ADR-0001 Superseded and draft ADR-0002 extracting the Payments quantum." } },
    ],
    verificationChecklist: [
      { bn: "Status, Context, Decision, Rejected Options, Consequences ও Fitness Check — ৬টি অংশই আছে।", en: "All 6 sections complete and kept strictly under 1 page." },
    ],
  },
  {
    id: "mb-sd-cell-blast-sim",
    slug: "cell-based-shuffle-sharding-sim",
    track: "rust",
    courseSlug: "system-design",
    estimatedMinutes: 40,
    level: "Twist Rep",
    title: { bn: "Cell-Based & Shuffle Sharding Blast-Radius Sim", en: "Cell-Based & Shuffle Sharding Blast-Radius Sim" },
    boringGoal: {
      bn: "১০০টি টেন্যান্ট ও ১২টি ওয়ার্কার দিয়ে সিমুলেট করো কীভাবে ১টি Poison Pill টেন্যান্ট শেয়ার্ড পুলে ১০০% গ্রাহককে ডুবিয়ে দেয়, আর Shuffle Sharding `C(12,2)`-তে প্রভাব মাত্র ১.৫%-এ নামিয়ে আনে!",
      en: "Simulate 100 tenants across 12 workers comparing shared pool, static cells, and `C(12,2)` shuffle sharding when 1 poison tenant crashes its assigned nodes.",
    },
    constraints: [
      { bn: "কোনো এক্সটার্নাল লাইব্রেরি ছাড়া Rust/C/C#/TS যেকোনো ভাষায় ১টি CLI সিমুলেটর লেখো।", en: "Build a zero-dependency CLI simulation returning % fully downed tenants." },
      { bn: "রাউটিং অবশ্যই deterministic হতে হবে (`hash(tenant_id)` ভিত্তিক)।", en: "Use deterministic tenant-to-worker assignment." },
    ],
    stuckScenarios: [
      { bn: "একই টেন্যান্টকে ভুল করে দুবার একই ওয়ার্কার অ্যাসাইন করা (duplicate index in shard)।", en: "Sampling workers with replacement collapses effective shard diversity." },
      { bn: "আউটপুট শুধু ‘১টি নোড মরেছে’ গুনছে — আসল মেট্রিক হলো ‘যাদের **সব** অ্যাসাইনড নোড মরেছে’!", en: "Counting partial loss instead of tenants who lost ALL assigned workers." },
    ],
    aiTeacherPrompt: {
      bn: "I am simulating shuffle sharding C(12,2) blast radius for 100 tenants. Without writing code, ask me 2 edge-case questions about whale tenants and deterministic hashing without replacement.",
      en: "I am simulating shuffle sharding C(12,2) blast radius for 100 tenants. Without writing code, ask me 2 edge-case questions about whale tenants and deterministic hashing without replacement.",
    },
    variations: [
      { title: { bn: "Whale Tenant", en: "Isolate Elephant Tenant" }, twist: { bn: "টেন্যান্ট `#0` কে ৪× বড় লোড দিয়ে ডেডিকেটেড VIP সেলে সরানোর রুল যোগ করো।", en: "Detect elephant tenants exceeding load threshold and pin them to dedicated cells." } },
      { title: { bn: "Add Retry Jitter", en: "Wave Recovery Check" }, twist: { bn: "১টি ক্র্যাশড নোড ফেরার পর রিট্রাই স্টর্ম ও Full Jitter-এর পিক CPU পার্থক্য প্রিন্ট করো।", en: "Compare synchronized backoff spikes against full-jitter recovery load." } },
    ],
    verificationChecklist: [
      { bn: "Shared Pool (~100%) বনাম Static (25% / 16%) বনাম Shuffle `C(12,2)` (~1.5%) পার্থক্য প্রিন্ট হয়।", en: "Clearly demonstrates drastic blast-radius drop from shared pool to shuffle shards." },
      { bn: "প্রতিটি টেন্যান্টের ২টি ইউনিক ওয়ার্কার ইনডেক্স গ্যারান্টি করা আছে।", en: "Guarantees distinct worker indices per tenant." },
    ],
  },
  {
    id: "mb-dsa-dynamic-array-hashmap",
    slug: "open-addressing-hashmap-tombstones",
    track: "c",
    courseSlug: "dsa-problem-solving",
    estimatedMinutes: 25,
    level: "Boring Starter",
    title: { bn: "Open-Addressing Hash Map (Tombstones)", en: "Open-Addressing Hash Map (Tombstones)" },
    boringGoal: {
      bn: "বিল্ট-ইন `Map` ছাড়াই Linear Probing, Load Factor Resize (0.7) ও Tombstone Delete নিজে লিখলে `O(1)` হ্যাশিংয়ের ভেতরের আসল সত্য বুঝবে।",
      en: "Build a linear-probing hash table from scratch to master load-factor doubling and tombstone deletion invariants.",
    },
    constraints: [
      { bn: "`EMPTY`, `OCCUPIED`, `TOMBSTONE` তিনটি আলাদা স্টেট রাখো।", en: "Maintain distinct `EMPTY`, `OCCUPIED`, and `TOMBSTONE` slot states." },
      { bn: "লোড ফ্যাক্টর >= 0.7 হলে ক্যাপাসিটি দ্বিগুণ করে rehash করো।", en: "Double capacity and rehash cleanly whenever load factor reaches 0.7." },
    ],
    stuckScenarios: [
      { bn: "ডিলিট করার সময় স্লটকে `EMPTY` করে দিলে পরের বাকেটের কী হারিয়ে যায়!", en: "Marking deleted slots `EMPTY` severs probe chains and hides live keys." },
      { bn: "নেগেটিভ হ্যাশ ভ্যালুতে `% capacity` নেগেটিভ ইনডেক্স দেয়।", en: "Negative hash codes crash modulo array indexing." },
    ],
    aiTeacherPrompt: {
      bn: "I am implementing a linear-probing hash map with tombstones in C/Rust/C#. Do NOT give code. Ask me 2 questions about tombstone accumulation and probe-chain wrap-around.",
      en: "I am implementing a linear-probing hash map with tombstones in C/Rust/C#. Do NOT give code. Ask me 2 questions about tombstone accumulation and probe-chain wrap-around.",
    },
    variations: [
      { title: { bn: "Rehash Tombstones", en: "Clear Dead Slots" }, twist: { bn: "rehash-এর সময় কেবল `OCCUPIED` কীগুলো কপি করে সব `TOMBSTONE` মুছে ফেলো।", en: "Drop tombstones during resize so lookup speed resets cleanly." } },
    ],
    verificationChecklist: [
      { bn: "১০০টি ইনসার্ট → ৫০টি ডিলিট → ৫০টি লুকআপ টেস্টে ১০০% পাস।", en: "Passes insert/delete/lookup interleaved stress tests." },
    ],
  },
  {
    id: "mb-dsa-dijkstra-heap",
    slug: "binary-minheap-lazy-dijkstra",
    track: "rust",
    courseSlug: "dsa-problem-solving",
    estimatedMinutes: 35,
    level: "Core Rep",
    title: { bn: "Binary Min-Heap + Lazy Dijkstra Router", en: "Binary Min-Heap + Lazy Dijkstra Router" },
    boringGoal: {
      bn: "নিজের হাতে `sift_up` / `sift_down` Min-Heap ও stale-skip Dijkstra বানালে Google Maps ও নেটওয়ার্ক রাউটিং আর কখনো জটিল লাগবে না।",
      en: "Write a compact array-backed min-heap and power a shortest-path router with lazy stale-entry skipping.",
    },
    constraints: [
      { bn: "`if (d > dist[u]) continue;` গার্ড অবশ্যই রাখো।", en: "Skip stale heap entries strictly on dequeue." },
      { bn: "ঋণাত্মক এজ পেলে স্পষ্ট এরর দাও (চুপিসারে ভুল উত্তর নয়!)।", en: "Reject negative edge weights explicitly instead of returning wrong distances." },
    ],
    stuckScenarios: [
      { bn: "`INT_MAX + w` যোগ করে ওভারফ্লো হয়ে ফেক নেগেটিভ ডিস্ট্যান্স!", en: "Adding edge weight to `INT_MAX` overflows to a fake shorter negative path." },
    ],
    aiTeacherPrompt: {
      bn: "I built a binary min-heap and lazy Dijkstra router. Without code, ask me 2 edge-case questions about disconnected nodes and duplicate heap pushes.",
      en: "I built a binary min-heap and lazy Dijkstra router. Without code, ask me 2 edge-case questions about disconnected nodes and duplicate heap pushes.",
    },
    variations: [
      { title: { bn: "Path Reconstruction", en: "Print Route Nodes" }, twist: { bn: "`parent[]` অ্যারে রেখে শুধু দূরত্ব নয়, পুরো রুট (`0 → 2 → 1 → 3`) প্রিন্ট করো।", en: "Track predecessors to reconstruct the exact shortest route." } },
    ],
    verificationChecklist: [
      { bn: "সকল ডিসকানেক্টেড ও মাল্টি-এজ টেস্টে সঠিক দূরত্ব দেয়।", en: "Handles disconnected vertices, parallel edges, and dense graphs cleanly." },
    ],
  },
  {
    id: "mb-dsa-fenwick-kmp",
    slug: "fenwick-bit-and-kmp-matcher",
    track: "rust",
    courseSlug: "dsa-problem-solving",
    estimatedMinutes: 40,
    level: "Twist Rep",
    title: { bn: "Fenwick Tree (BIT) + KMP Matcher", en: "Fenwick Tree (BIT) + KMP Matcher" },
    boringGoal: {
      bn: "মাত্র ২০ লাইনের Fenwick BIT দিয়ে ডাইনামিক রেঞ্জ সাম (`O(log n)`) এবং KMP দিয়ে ব্যাকট্র্যাকমুক্ত `O(n + m)` স্ট্রিং সার্চ নিজে তৈরি ও ডিফারেনশিয়াল টেস্ট করো!",
      en: "Build both a 1-indexed Fenwick Tree (`i & -i`) and a backtrack-free KMP matcher, differential-tested against naive brute force.",
    },
    constraints: [
      { bn: "Fenwick অভ্যন্তরীণভাবে কঠোরভাবে `1-indexed` রাখো।", en: "Keep BIT strictly 1-indexed internally." },
      { bn: "৫০০টি র‍্যান্ডম আপডেট/কুয়েরিতে brute-force-এর সাথে ১০০% মিল যাচাই করো।", en: "Differential-test 500 random updates and queries against naive prefix scans." },
    ],
    stuckScenarios: [
      { bn: "ইনডেক্স `0` পাঠিয়ে `i += i & -i` অসীম লুপে আটকে যাওয়া!", en: "Index `0` hangs `i += i & -i` indefinitely." },
      { bn: "KMP-তে `\"aaa...b\"` ইনপুটে মিসম্যাচে `j = 0` লিখে O(n·m) হয়ে যাওয়া।", en: "Resetting `j = 0` instead of `lps[j - 1]` breaks linear matching." },
    ],
    aiTeacherPrompt: {
      bn: "I implemented a Fenwick Tree and KMP matcher. No code. Ask me 2 tricky questions about LPS borders and non-invertible range-min queries.",
      en: "I implemented a Fenwick Tree and KMP matcher. No code. Ask me 2 tricky questions about LPS borders and non-invertible range-min queries.",
    },
    variations: [
      { title: { bn: "Inversion Count", en: "Count Array Inversions" }, twist: { bn: "একই BIT দিয়ে `O(n log n)` সময়ে ইনভার্শন কাউন্ট বের করো।", en: "Compute inversions `(i < j, a[i] > a[j])` with your BIT." } },
    ],
    verificationChecklist: [
      { bn: "৫০০টি র‍্যান্ডম আপডেটে brute-force-এর সাথে ০ মিসম্যাচ।", en: "Zero mismatches across 500 randomized differential tests." },
      { bn: "`\"a\"*100k + \"b\"` সার্চ `< 5ms`-এ শেষ হয়।", en: "Adversarial KMP input finishes instantly." },
    ],
  },
  {
    id: "mb-cpp-raii-buffer",
    slug: "cpp-raii-rule-of-five-buffer",
    track: "c",
    courseSlug: "cpp",
    estimatedMinutes: 25,
    level: "Boring Starter",
    title: { bn: "RAII Unique Buffer (Rule of Five + ASan)", en: "RAII Unique Buffer (Rule of Five + ASan)" },
    boringGoal: {
      bn: "কাস্টম ডাইনামিক `int[]` র‍্যাপারে Copy, Move (`noexcept`), Copy-and-Swap ও self-assignment নিজে লিখলেই C++ মেমোরি ওনারশিপের আসল শক্তি বুঝবে।",
      en: "Write a clean Rule-of-Five heap buffer verified leak-free and double-free-free under ASan.",
    },
    constraints: [
      { bn: "`g++ -std=c++23 -Wall -Wextra -Werror -fsanitize=address,undefined` ক্লিন পাস করতে হবে।", en: "Must compile cleanly with `-Werror` and pass ASan+UBSan." },
      { bn: "Move Constructor ও Assignment অবশ্যই `noexcept` মার্ক করো।", en: "Mark move operations strictly `noexcept`." },
    ],
    stuckScenarios: [
      { bn: "`a = a;` self-assignment করলে নিজের বাফার ডিলিট হয়ে গিয়ে UB!", en: "Self-assignment without guard or copy-and-swap frees active data." },
      { bn: "Move করার পর সোর্স পয়েন্টার `nullptr` না করলে double-free ক্র্যাশ!", en: "Forgetting to null out moved-from raw pointers triggers double-free." },
    ],
    aiTeacherPrompt: {
      bn: "I am implementing a Rule-of-Five Buffer class in C++23. Do NOT write code. Ask me 2 questions about copy-and-swap exception safety and why noexcept matters for std::vector.",
      en: "I am implementing a Rule-of-Five Buffer class in C++23. Do NOT write code. Ask me 2 questions about copy-and-swap exception safety and why noexcept matters for std::vector.",
    },
    variations: [
      { title: { bn: "Move-Only Variant", en: "Delete Copy Ops" }, twist: { bn: "কপি `= delete` করে `std::vector<Buffer>`-এ `emplace_back` টেস্ট করো।", en: "Make buffer move-only and verify storage inside `std::vector`." } },
    ],
    verificationChecklist: [
      { bn: "`a = a`, copy, move, ও destructor — ASan/LSan রিপোর্টে `0` error ও `0` leak।", en: "Zero ASan/LSan issues under self-assign, copy, and move tests." },
    ],
  },
  {
    id: "mb-cpp-span-parser",
    slug: "cpp-zero-copy-span-log-parser",
    track: "c",
    courseSlug: "cpp",
    estimatedMinutes: 30,
    level: "Core Rep",
    title: { bn: "Zero-Copy `std::string_view` & `std::span` Log Parser", en: "Zero-Copy `std::string_view` & `std::span` Log Parser" },
    boringGoal: {
      bn: "কোনো হিপ `std::string` কপি না করেই `\"LEVEL|TIMESTAMP|MSG\"` লগ লাইন পার্স করে `std::expected<Entry, ParseErr>` রিটার্ন করো।",
      en: "Parse structured log lines into non-owning views and `std::expected` errors with zero per-line heap allocations.",
    },
    constraints: [
      { bn: "পার্সিং লুপে কোনো `new`, `malloc`, বা নতুন `std::string` তৈরি করবে না।", en: "Zero heap allocations inside the line-parsing routine." },
      { bn: "ভাঙা বা খালি লাইন পেলে এক্সেপশন না ছুড়ে `std::unexpected` রিটার্ন করো।", en: "Return typed `std::unexpected` errors instead of throwing." },
    ],
    stuckScenarios: [
      { bn: "`sv.data()` কে null-terminated ভেবে `printf(\"%s\")` দিলে বাফার ওভাররিড!", en: "Assuming `string_view::data()` is null-terminated causes overreads." },
    ],
    aiTeacherPrompt: {
      bn: "I built a zero-copy log parser returning std::string_view slices inside std::expected. No code. Give me 2 lifetime scenarios where callers could create dangling views.",
      en: "I built a zero-copy log parser returning std::string_view slices inside std::expected. No code. Give me 2 lifetime scenarios where callers could create dangling views.",
    },
    variations: [
      { title: { bn: "Benchmark Allocations", en: "Compare vs `std::string`" }, twist: { bn: "১০০,০০০ লগ লাইনে কপি-বেসড বনাম `string_view` পার্সারের সময় তুলনা করো।", en: "Benchmark zero-copy views against allocating substrings." } },
    ],
    verificationChecklist: [
      { bn: "ASan+UBSan-এ ১০টি ভালো ও ভাঙা লগ লাইন টেস্ট পাস।", en: "Passes valid and malformed cases cleanly under ASan/UBSan." },
    ],
  },
  {
    id: "mb-cpp-jthread-pool",
    slug: "cpp-jthread-cooperative-pool",
    track: "c",
    courseSlug: "cpp",
    estimatedMinutes: 40,
    level: "Twist Rep",
    title: { bn: "Cooperative `std::jthread` Work Queue Pool", en: "Cooperative `std::jthread` Work Queue Pool" },
    boringGoal: {
      bn: "একটি মাল্টিথ্রেডেড ওয়ার্কার পুল বানাও যা আর্লি রিটার্ন বা স্কোপ এক্সিটেও `stop_token` + `jthread` দিয়ে হ্যাং না করে পরিষ্কারভাবে বন্ধ হয় ও TSan ক্লিন পাস করে।",
      en: "Implement a bounded thread pool using `std::jthread`, `std::stop_token`, and predicate `condition_variable`, passing ThreadSanitizer cleanly.",
    },
    constraints: [
      { bn: "`volatile` নয় — সকল শেয়ার্ড কাউন্টার `std::atomic` অথবা মিউটেক্সের ভেতর রাখো।", en: "Zero `volatile` hacks — protect shared state with mutex or atomics." },
      { bn: "ডেস্ট্রাক্টরে কোনো ম্যানুয়াল `join()` লুপ লাগবে না (`std::jthread` নিজেই করবে!)।", en: "Rely on `std::jthread` RAII shutdown with `cv.notify_all()`." },
    ],
    stuckScenarios: [
      { bn: "স্টপ রিকোয়েস্ট পাঠিয়ে `cv.notify_all()` না করলে ওয়ার্কার চিরকাল ঘুমিয়ে থাকে!", en: "Workers hang on `cv.wait` if shutdown forgets `notify_all()`." },
    ],
    aiTeacherPrompt: {
      bn: "I built a C++20 jthread worker pool with condition_variable. No code. Ask me 2 questions about spurious wakeups and shutdown race conditions.",
      en: "I built a C++20 jthread worker pool with condition_variable. No code. Ask me 2 questions about spurious wakeups and shutdown race conditions.",
    },
    variations: [
      { title: { bn: "Cache-Pad Counters", en: "Fix False Sharing" }, twist: { bn: "প্রতিটি ওয়ার্কারের `doneCount` `alignas(64)` দিয়ে প্যাড করে থ্রুপুট মাপো।", en: "Compare throughput with vs without `alignas(64)` per-worker counters." } },
    ],
    verificationChecklist: [
      { bn: "`-fsanitize=thread` বিল্ডে ১০,০০০ টাস্ক সাবমিট ও শাটডাউনে `0` data race।", en: "Passes ThreadSanitizer with zero races or deadlocks." },
    ],
  },
  {
    id: "mb-dsa-bitmask-bloom",
    slug: "dsa-bitmask-bloom-filter",
    track: "rust",
    courseSlug: "dsa-problem-solving",
    estimatedMinutes: 30,
    level: "Core Rep",
    title: { bn: "Bitmask Subsets + Mini Bloom Filter (Double Hashing)", en: "Bitmask Subsets + Mini Bloom Filter" },
    boringGoal: {
      bn: "বিটমাস্ক সাবসেট ট্রিক এবং `h1 + i*h2` ডাবল-হ্যাশিং দিয়ে শূন্য থেকে ১% FP Bloom Filter বানালে মেমোরি-এফিশিয়েন্ট প্রোবাবিলিস্টিক সেট একদম পরিষ্কার হবে।",
      en: "Build a zero-dependency Bloom filter with double hashing and measure real false-positive rates against theoretical `m`/`k` sizing.",
    },
    constraints: [
      { bn: "কোনো এক্সটার্নাল Bloom ক্রেট/লাইব্রেরি নয় — `Vec<u64>` / `ulong[]` বিট অ্যারে থেকে লেখো।", en: "Implement directly over a packed 64-bit word array." },
      { bn: "`mightContain()`-এ `false` এলে কখনোই False Negative হওয়া যাবে না।", en: "Verify 0 false negatives across 10,000 inserted keys." },
    ],
    stuckScenarios: [
      { bn: "সাইনড ইন্টিজারে `1 << bitIdx` শিফট করে ৬৩-বিট পার হতেই ওভারফ্লো/র‍্যাপ!", en: "Shifting a 32-bit `1` past bit 31 corrupts the wrong bit lane." },
    ],
    aiTeacherPrompt: {
      bn: "I built a Bloom filter over a packed u64 array. No code. Ask me 2 questions about why deleting a key breaks the invariant and how to compute optimal k.",
      en: "I built a Bloom filter over a packed u64 array. No code. Ask me 2 questions about why deleting a key breaks the invariant and how to compute optimal k.",
    },
    variations: [
      { title: { bn: "Counting Bloom", en: "Support Deletes" }, twist: { bn: "বিটের বদলে `u8` কাউন্টার রেখে `remove()` যোগ করো।", en: "Swap bits for saturating byte counters to support safe deletes." } },
    ],
    verificationChecklist: [
      { bn: "১০,০০০ ইনসার্টেড কী-তে `0` False Negative এবং মাপা FP হার তাত্ত্বিক মানের কাছাকাছি।", en: "0% false negatives and measured FP rate near target." },
    ],
  },
  {
    id: "mb-dsa-lca-tarjan",
    slug: "dsa-lca-tarjan-bridges",
    track: "c",
    courseSlug: "dsa-problem-solving",
    estimatedMinutes: 35,
    level: "Twist Rep",
    title: { bn: "Binary Lifting LCA + Tarjan Bridges Checker", en: "Binary Lifting LCA + Tarjan Bridges Checker" },
    boringGoal: {
      bn: "একই সাথে ট্রিতে `O(log n)` `LCA`/Distance এবং সাধারণ নেটওয়ার্ক গ্রাফে `O(V + E)` Single-Point-of-Failure এজ (Bridges) শনাক্তকারী টুল তৈরি করো।",
      en: "Code both logarithmic Binary Lifting LCA and linear-time Tarjan Bridge detection from blank files and stress-test against brute force.",
    },
    constraints: [
      { bn: "রুট প্যারেন্ট সেল্ফ-লুপ (`up[root][0] = root`) এবং প্যারালাল-এজ সেফ `edgeId` ব্যবহার করো।", en: "Handle multigraph parallel edges via unique edge IDs." },
      { bn: "১০০টি ছোট র‍্যান্ডম গ্রাফে ব্রুট-ফোর্স এজ-রিমুভাল টেস্টের সাথে মিলিয়ে দেখো।", en: "Cross-check bridges against brute-force edge removal on random graphs." },
    ],
    stuckScenarios: [
      { bn: "`low[to] >= tin[v]` লেখায় সাইকেল এজও ভুল করে Bridge দেখায়!", en: "Using `>=` instead of strict `>` flags cycle edges as bridges." },
    ],
    aiTeacherPrompt: {
      bn: "I implemented Binary Lifting LCA and Tarjan Bridges. No code. Give me a tricky 5-node multigraph example that breaks naive parent-vertex checks.",
      en: "I implemented Binary Lifting LCA and Tarjan Bridges. No code. Give me a tricky 5-node multigraph example that breaks naive parent-vertex checks.",
    },
    variations: [
      { title: { bn: "Articulation Points", en: "Cut Vertices" }, twist: { bn: "এজের বদলে কোন নোড মুছলে গ্রাফ ভেঙে যায় তা বের করো।", en: "Extend to articulation points including the root 2-child rule." } },
    ],
    verificationChecklist: [
      { bn: "ডিসকানেক্টেড ও প্যারালাল-এজ গ্রাফসহ সব র‍্যান্ডম টেস্ট ১০০% পাস।", en: "Matches brute-force oracle across disconnected & parallel-edge graphs." },
    ],
  },
  {
    id: "mb-dotnet-yarp-health",
    slug: "dotnet-yarp-split-health-gateway",
    track: "csharp",
    courseSlug: "csharp-dotnet",
    estimatedMinutes: 35,
    level: "Core Rep",
    title: { bn: "YARP API Gateway + Split Health Probes", en: "YARP API Gateway + Split Health Probes" },
    boringGoal: {
      bn: "দুটি মিনিমাল API-র সামনে YARP বসিয়ে `/health/live`, `/health/ready`, `UseForwardedHeaders()` ও Per-Route Rate Limit কনফিগ হাতে-কলমে তৈরি করো।",
      en: "Front two Minimal APIs with YARP, wire split `/health/live` vs `/health/ready` probes, forwarded headers, and per-route rate limits.",
    },
    constraints: [
      { bn: "`/health/live`-এ কোনো DB/Redis চেক রাখা যাবে না (`Predicate = _ => false`)।", en: "Keep `/health/live` strictly free of external dependencies." },
      { bn: "সব ট্রাফিক রেট-লিমিটিংয়ে আসল ক্লায়েন্ট IP (`X-Forwarded-For`) যাচাই করো।", en: "Configure trusted `ForwardedHeadersOptions` before rate limiting." },
    ],
    stuckScenarios: [
      { bn: "একটি ডাউনস্ট্রিম API বন্ধ থাকলে YARP তবুও তাতে ট্রাফিক পাঠিয়ে ৫xx দিচ্ছে — Active Health Check চালু করতে ভুলে গেছ!", en: "YARP keeps routing traffic to a stopped replica without active health probes." },
    ],
    aiTeacherPrompt: {
      bn: "I placed YARP in front of two ASP.NET Core Minimal APIs with rate limiting. No code. Ask me 2 questions about X-Forwarded-For spoofing and liveness vs readiness.",
      en: "I placed YARP in front of two ASP.NET Core Minimal APIs with rate limiting. No code. Ask me 2 questions about X-Forwarded-For spoofing and liveness vs readiness.",
    },
    variations: [
      { title: { bn: "Aspire AppHost", en: "Wire in Aspire" }, twist: { bn: "৩টি প্রোজেক্টকেই একক Aspire AppHost-এ `.WaitFor()` সহ চালাও।", en: "Orchestrate gateway + both services in one Aspire AppHost." } },
    ],
    verificationChecklist: [
      { bn: "একটি ব্যাকএন্ড বন্ধ করলে `/health/ready` ফেল করে কিন্তু `/health/live` `200 OK` থাকে।", en: "Readiness detects failure while liveness stays `200 OK`." },
    ],
  },
  {
    id: "mb-dotnet-mcp-tool-server",
    slug: "dotnet-scoped-mcp-tool-server",
    track: "csharp",
    courseSlug: "csharp-dotnet",
    estimatedMinutes: 40,
    level: "Twist Rep",
    title: { bn: "Scoped Read-Only C# MCP Tool Server", en: "Scoped Read-Only C# MCP Tool Server" },
    boringGoal: {
      bn: "কাঁচা SQL নয় — `tenantId`-স্কোপড, প্যারামিটারাইজড ও `[LoggerMessage]`-অডিটেড C# MCP টুল বানিয়ে Prompt Injection ও Excessive Agency ডিফেন্স হাতে-কলমে শেখো।",
      en: "Build a least-privilege, read-only C# MCP tool with schema validation, tenant scoping, and structured audit logging.",
    },
    constraints: [
      { bn: "কোনো `ExecuteRawSql` বা শেল কমান্ড টুল থাকবে না — কেবল টাইপড রিড-অনলি টুল।", en: "Strictly zero raw SQL or shell execution tools." },
      { bn: "প্রতিটি টুল কল `[LoggerMessage]` দিয়ে `TenantId` ও `ToolName` লগ করবে।", en: "Audit every tool invocation with source-generated structured logs." },
    ],
    stuckScenarios: [
      { bn: "LLM আর্গুমেন্টে অন্য টেন্যান্টের `orderId` দিলে `tenantId` ফিল্টার না থাকলে IDOR লিক হয়!", en: "Missing server-side tenant filtering leaks another customer's record." },
    ],
    aiTeacherPrompt: {
      bn: "I designed a read-only C# MCP server with 2 tools for order lookups. No code. Try to break my tool contract with 2 realistic indirect prompt injection scenarios.",
      en: "I designed a read-only C# MCP server with 2 tools for order lookups. No code. Try to break my tool contract with 2 realistic indirect prompt injection scenarios.",
    },
    variations: [
      { title: { bn: "GitHub Actions CI", en: "SHA-Tagged Build" }, twist: { bn: "PR-এ `dotnet test` + `:github.sha` Docker ট্যাগ পুশ YAML যুক্ত করো।", en: "Add a GitHub Actions workflow publishing immutable SHA tags." } },
    ],
    verificationChecklist: [
      { bn: "ভুল `tenantId` বা অনির্দিষ্ট আর্গুমেন্ট দিলে নিরাপদ খালি/এরর রেসপন্স দেয় ও অডিট লগ পড়ে।", en: "Rejects cross-tenant reads cleanly and emits structured audit logs." },
    ],
  },
  {
    id: "mb-cpp-cli-wordcount-boring",
    slug: "cpp-cli-wordcount-fstream",
    track: "c",
    courseSlug: "cpp",
    estimatedMinutes: 20,
    level: "Boring Starter",
    title: { bn: "CLI Word & Line Counter (`wc` with `fstream` + `gdb`)", en: "CLI Word & Line Counter (`wc` with `fstream`)" },
    boringGoal: {
      bn: "একদম খালি `wc.cpp` থেকে `cout`/`cin`, লুপ, ফাংশন ও `std::ifstream` দিয়ে লাইন, শব্দ ও বাইট গণনা — এবং ইচ্ছাকৃত ক্র্যাশে `gdb bt` চালানো শেখো।",
      en: "Build a clean mini `wc` utility from scratch using `std::ifstream`, `while (std::getline(...))`, and zero `!f.eof()` bugs.",
    },
    constraints: [
      { bn: "`while (!file.eof())` সম্পূর্ণ নিষিদ্ধ — `while (std::getline(file, line))` ব্যবহার করো।", en: "Ban `while (!f.eof())` — loop directly on the stream read." },
      { bn: "ফাইল না থাকলে স্পষ্ট `std::cerr` মেসেজ ও `return 1;` দাও।", en: "Print clear error to `std::cerr` and exit non-zero on missing files." },
    ],
    stuckScenarios: [
      { bn: "`cin >>` এর পর `getline` খালি রিটার্ন করে — `std::ws` দিতে ভুলে গেছ!", en: "Mixing `cin >>` with `getline` skips input without `std::ws`." },
    ],
    aiTeacherPrompt: {
      bn: "I am building a C++23 word counter using std::ifstream. No code. Ask me 2 questions about edge cases like empty files, trailing newlines, and multiple consecutive spaces.",
      en: "I am building a C++23 word counter using std::ifstream. No code. Ask me 2 questions about edge cases like empty files, trailing newlines, and multiple consecutive spaces.",
    },
    variations: [
      { title: { bn: "GDB Backtrace Drill", en: "Debug a Segfault" }, twist: { bn: "ইচ্ছাকৃত `nullptr` ডিরেফারেন্স ঘটিয়ে `gdb ./wc` → `run` → `bt` দিয়ে লাইন ধরো।", en: "Trigger a crash and pinpoint the exact line via `gdb bt`." } },
    ],
    verificationChecklist: [
      { bn: "খালি ফাইল, ১ শব্দের ফাইল ও মিসিং ফাইলে নির্ভুল আউটপুট এবং `-Wall -Wextra -Werror` ক্লিন।", en: "Handles empty, single-word, and missing files with zero warnings." },
    ],
  },
  {
    id: "mb-cpp-sqlite-retry-bench",
    slug: "cpp-sqlite-retry-benchmark",
    track: "c",
    courseSlug: "cpp",
    estimatedMinutes: 40,
    level: "Twist Rep",
    title: { bn: "Hexagonal SQLite Idempotent Repo + Full-Jitter Retry", en: "Hexagonal SQLite Repo + Jittered Retry" },
    boringGoal: {
      bn: "একটি `IOrderRepo` পোর্ট, RAII `sqlite3_stmt` অ্যাডাপ্টার, `INSERT OR IGNORE` ইডেমপোটেন্সি, Full Jitter রিট্রাই এবং `GoogleTest` ফেক টেস্ট হাতে-কলমে তৈরি করো।",
      en: "Wire a Hexagonal repository port over parameterized SQLite (`WAL`), full-jitter backoff, and unit tests using an in-memory fake.",
    },
    constraints: [
      { bn: "কোনো স্ট্রিং-কনক্যাট SQL নয় — শুধু `sqlite3_prepare_v2` + `sqlite3_bind_*`।", en: "Zero concatenated SQL — bind every parameter strictly." },
      { bn: "বেঞ্চমার্ক লুপে অবশ্যই `DoNotOptimize` ব্যবহার করবে।", en: "Guard any throughput micro-benchmark against dead-code elimination." },
    ],
    stuckScenarios: [
      { bn: "`1 << attempt` বড় `attempt`-এ ওভারফ্লো/UB ঘটায় — ক্ল্যাম্প করতে ভুলো না!", en: "Unclamped `1 << attempt` triggers signed shift UB." },
    ],
    aiTeacherPrompt: {
      bn: "I wrapped SQLite behind a C++ IOrderRepo port with exponential backoff. No code. Challenge me on jitter, SQLITE_BUSY handling, and RAII cleanup.",
      en: "I wrapped SQLite behind a C++ IOrderRepo port with exponential backoff. No code. Challenge me on jitter, SQLITE_BUSY handling, and RAII cleanup.",
    },
    variations: [
      { title: { bn: "Benchmark AoS vs SoA", en: "Honest Micro-Bench" }, twist: { bn: "`perf stat` দিয়ে ক্যাশ-মিস ম্যাপে AoS বনাম SoA লুপের তুলনা করো।", en: "Compare cache-miss counts with `perf stat`." } },
    ],
    verificationChecklist: [
      { bn: "একই `Idempotency-Key` ৩ বার চালালে ঠিক ১টি রো তৈরি হয় এবং ASan ক্লিন পাস করে।", en: "Duplicate keys stay idempotent with zero leaks under ASan." },
    ],
  },
  {
    id: "mb-net-dns-pcap-audit",
    slug: "net-dns-mtu-pcap-audit",
    track: "backend",
    courseSlug: "networking",
    estimatedMinutes: 25,
    level: "Boring Starter",
    title: { bn: "DNS + `tcpdump` + MTU Triage Lab", en: "DNS + `tcpdump` + MTU Triage Lab" },
    boringGoal: {
      bn: "`dig +trace`, `dig HTTPS`, `ss -tulpn`, ও `tcpdump -nn -c 20` দিয়ে অনুমান ছাড়াই DNS → L4 → L7 ট্রাবলশুটিং মাসল তৈরি করো।",
      en: "Build real bottom-up network triage habits with `dig`, `ss`, bounded `tcpdump`, and MTU checks.",
    },
    constraints: [
      { bn: "সবসময় `-nn` ও `-c` লিমিটসহ `tcpdump` চালাবে — কখনো আনবাউন্ডেড ক্যাপচার নয়।", en: "Always run bounded numeric captures (`-nn -c`)." },
      { bn: "`RST` বনাম `Timeout` আলাদা করে নোট করো।", en: "Distinguish immediate `RST` from silent firewall `DROP`." },
    ],
    stuckScenarios: [
      { bn: "`-nn` ছাড়া `tcpdump` DNS রিভার্স লুকআপে আটকে থাকে!", en: "Omitting `-nn` stalls live capture on reverse DNS lookups." },
    ],
    aiTeacherPrompt: {
      bn: "I ran dig, ss, and tcpdump to troubleshoot an HTTPS hang over VPN. No commands dumped. Ask me 2 diagnostic questions to isolate PMTU black holes.",
      en: "I ran dig, ss, and tcpdump to troubleshoot an HTTPS hang over VPN. No commands dumped. Ask me 2 diagnostic questions to isolate PMTU black holes.",
    },
    variations: [
      { title: { bn: "HTTP/3 Check", en: "Verify Alt-Svc" }, twist: { bn: "`curl -sI` দিয়ে `Alt-Svc: h3` হেডার চেক করো।", en: "Confirm HTTP/3 advertisement with TCP fallback intact." } },
    ],
    verificationChecklist: [
      { bn: "১টি ডোমেইনের TTL, `h3` সাপোর্ট ও লোকাল লিসেনিং পোর্ট (`0.0.0.0` vs `127.0.0.1`) নোট করেছো।", en: "Documented TTL, ALPN `h3`, and local listener bindings." },
    ],
  },
  {
    id: "mb-sec-stride-auth-lab",
    slug: "sec-stride-auth-audit-lab",
    track: "backend",
    courseSlug: "cybersecurity-ai",
    estimatedMinutes: 30,
    level: "Core Rep",
    title: { bn: "1-Page STRIDE + 2-Account IDOR Audit", en: "1-Page STRIDE + 2-Account IDOR Audit" },
    boringGoal: {
      bn: "তোমার নিজের লোকাল API-র জন্য ১ পেজের STRIDE টেবিল আঁকো এবং ২টি টেস্ট ইউজার বানিয়ে cross-user IDOR ও `quantity: -1` চেক চালাও।",
      en: "Write a focused STRIDE threat model and verify BOLA/IDOR and business-logic invariants safely against your own staging app.",
    },
    constraints: [
      { bn: "কেবল নিজের লোকাল বা লিখিত-অনুমোদিত স্টেজিং অ্যাপে টেস্ট করবে।", en: "Test strictly on local or explicitly authorized targets." },
      { bn: "প্রতিটি চিহ্নিত ঝুঁকির সাথে ১টি অটোমেটেড নেগেটিভ টেস্ট যুক্ত করো।", en: "Pair every finding with a regression test." },
    ],
    stuckScenarios: [
      { bn: "অটোমেটেড স্ক্যানার `IDOR` ও নেগেটিভ `quantity` মিস করে — ২-অ্যাকাউন্ট চেক নিজেই করতে হয়!", en: "Automated scanners miss BOLA and logic invariants." },
    ],
    aiTeacherPrompt: {
      bn: "I wrote a 6-row STRIDE model for a payment webhook endpoint. No code. Play attacker and suggest 2 subtle bypasses I missed.",
      en: "I wrote a 6-row STRIDE model for a payment webhook endpoint. No code. Play attacker and suggest 2 subtle bypasses I missed.",
    },
    variations: [
      { title: { bn: "AI Boundary", en: "RAG Threat Row" }, twist: { bn: "একটি আনট্রাস্টেড PDF RAG পাইপলাইনের জন্য STRIDE টেবিলে ২টি রো যোগ করো।", en: "Add Prompt Injection and PII exfiltration rows." } },
    ],
    verificationChecklist: [
      { bn: "STRIDE-এর ৬টি অক্ষরেই সুনির্দিষ্ট মিটিগেশন ও রিগ্রেশন টেস্ট আছে।", en: "All 6 STRIDE categories mapped to concrete controls." },
    ],
  },
  {
    id: "mb-devops-gha-helm-prom",
    slug: "devops-gha-oidc-helm-prom-kata",
    track: "backend",
    courseSlug: "devops-cloud-kubernetes",
    estimatedMinutes: 35,
    level: "Twist Rep",
    title: { bn: "Hardened GitHub Actions + Helm `--atomic` + PromQL", en: "Hardened GHA + Helm `--atomic` + PromQL" },
    boringGoal: {
      bn: "একটি সিক্রেট-মুক্ত CI YAML (`permissions: read`, OIDC, SHA pin), `helm lint/template --atomic` এবং ৩টি Golden Signals PromQL কোয়েরি হাতে-কলমে তৈরি করো।",
      en: "Combine least-privilege OIDC GitHub Actions, safe Helm upgrades, and accurate Golden Signals PromQL queries.",
    },
    constraints: [
      { bn: "কোনো স্ট্যাটিক ক্লাউড কী, `:latest` ট্যাগ বা `user_id` মেট্রিক লেবেল থাকবে না।", en: "Zero static secrets, `:latest` tags, or high-cardinality labels." },
      { bn: "P99 অবশ্যই `histogram_quantile(0.99, sum by (le) ...)` দিয়ে হিসাব করবে।", en: "Compute cluster P99 from aggregated histogram buckets." },
    ],
    stuckScenarios: [
      { bn: "`values-prod.yaml`-এ প্লেইনটেক্সট পাসওয়ার্ড কমিট করা — External Secrets ব্যবহার করো!", en: "Never store plaintext secrets inside Git values files." },
    ],
    aiTeacherPrompt: {
      bn: "Review my GitHub Actions workflow + Helm upgrade step conceptually. No YAML rewritten. Ask me 2 questions about expression injection and DB rollbacks.",
      en: "Review my GitHub Actions workflow + Helm upgrade step conceptually. No YAML rewritten. Ask me 2 questions about expression injection and DB rollbacks.",
    },
    variations: [
      { title: { bn: "Burn-Rate Alert", en: "SLO Alert Rule" }, twist: { bn: "`5xx` হার > 2% (`for: 5m`) অ্যালার্ট রুল যোগ করো।", en: "Add a symptom-based SLO burn alert." } },
    ],
    verificationChecklist: [
      { bn: "OIDC, SHA পিন, `helm template`, `--atomic` ও সঠিক PromQL সবগুলো যাচাইকৃত।", en: "All CI, Helm, and PromQL invariants verified." },
    ],
  },
  // ---- Wave B Boring Starter Micro-Builds (+10) ----
  {
    id: "mb-wb-fastapi", slug: "fastapi-lifespan-orders", track: "python", courseSlug: "backend-engineering-polyglot", estimatedMinutes: 30, level: "Boring Starter",
    title: { bn: "FastAPI Lifespan + Strict Pydantic Orders API", en: "FastAPI Lifespan + Strict Orders API" },
    boringGoal: { bn: "জিরো-ব্লকিং `async def`, `lifespan` শেয়ার্ড ক্লায়েন্ট ও `ASGITransport` লিক-ফ্রি pytest।", en: "Ship a pool-safe async FastAPI endpoint with leak-free `dependency_overrides` tests." },
    constraints: [{ bn: "কোনো `requests` বা `time.sleep` নয়।", en: "Zero blocking calls inside async routes." }],
    stuckScenarios: [{ bn: "`dependency_overrides.clear()` ভুলে গেলে ২য় টেস্টে ফেক লিক হয়।", en: "Global override leaks break later tests." }],
    aiTeacherPrompt: { bn: "Review my FastAPI lifespan setup conceptually without writing code. Ask 1 question about shutdown cleanup.", en: "Review my FastAPI lifespan setup conceptually without writing code. Ask 1 question about shutdown cleanup." },
    variations: [{ title: { bn: "504 Timeout", en: "Timeout Mapping" }, twist: { bn: "`httpx.TimeoutException` ধরে `504` রিটার্ন করো।", en: "Return HTTP 504 on upstream timeout." } }],
    verificationChecklist: [{ bn: "`pytest` সবুজ ও `clear()` নিশ্চিত।", en: "All async tests pass with clean teardown." }],
  },
  {
    id: "mb-wb-go-srv", slug: "go-servemux-graceful", track: "backend", courseSlug: "backend-engineering-polyglot", estimatedMinutes: 30, level: "Core Rep",
    title: { bn: "Go `net/http` ServeMux + Graceful Shutdown", en: "Go ServeMux + Graceful Shutdown" },
    boringGoal: { bn: "৪টি explicit timeout, `slog` middleware, `errgroup.SetLimit` ও `SIGTERM` ড্রেইন।", en: "Zero-dependency Go server immune to Slowloris and rolling-deploy 502 drops." },
    constraints: [{ bn: "কখনোই `http.ListenAndServe` সরাসরি নয়।", en: "Always configure `&http.Server{}` timeouts." }],
    stuckScenarios: [{ bn: "`http.ErrServerClosed`-কে ফ্যাটাল এরর ভেবে `os.Exit(1)` দেওয়া।", en: "Treating `http.ErrServerClosed` as a crash." }],
    aiTeacherPrompt: { bn: "I built a Go HTTP server with graceful shutdown. Ask 2 questions about `r.Context()` and `MaxIdleConnsPerHost`.", en: "I built a Go HTTP server with graceful shutdown. Ask 2 questions about `r.Context()` and `MaxIdleConnsPerHost`." },
    variations: [{ title: { bn: "Race Check", en: "`-race` CI" }, twist: { bn: "`go test -race ./...` চালিয়ে ক্লিন প্রমাণ করো।", en: "Pass race detector cleanly." } }],
    verificationChecklist: [{ bn: "Ctrl+C দিলে ইন-ফ্লাইট রিকোয়েস্ট শেষ হয়েই বন্ধ হয়।", en: "Drains active requests before exit." }],
  },
  {
    id: "mb-wb-idem", slug: "idempotency-key-lab", track: "sql", courseSlug: "system-design", estimatedMinutes: 35, level: "Core Rep",
    title: { bn: "Crash-Safe `Idempotency-Key` + Full Jitter", en: "Atomic `Idempotency-Key` + Full Jitter" },
    boringGoal: { bn: "Stripe-স্টাইল UNIQUE key টেবিল (`409` / `422` / replay) ও AWS Full Jitter ব্যাকঅফ।", en: "Eliminate double charges and synchronized retry storms." },
    constraints: [{ bn: "`payload_hash` যাচাই বাধ্যতামূলক।", en: "Reject conflicting body reuse with 422." }],
    stuckScenarios: [{ bn: "`if (!exists)` চেক-দেন-ইনসার্ট রেসে ডাবল চার্জ!", en: "Check-then-insert fails under concurrency." }],
    aiTeacherPrompt: { bn: "Challenge my idempotency table state machine. Ask what happens if the server crashes while `IN_PROGRESS`.", en: "Challenge my idempotency table state machine. Ask what happens if the server crashes while `IN_PROGRESS`." },
    variations: [{ title: { bn: "TTL Prune", en: "Expiry Cleanup" }, twist: { bn: "৪৮ ঘণ্টা পুরোনো কি ব্যাচে ডিলিট করো।", en: "Prune expired rows in small batches." } }],
    verificationChecklist: [{ bn: "রিপ্লে, `409` ও `422` তিনটিই টেস্ট করা।", en: "All 3 edge responses verified." }],
  },
  {
    id: "mb-wb-pgvec", slug: "pgvector-hybrid-rrf", track: "sql", courseSlug: "postgresql-internals-dba", estimatedMinutes: 35, level: "Twist Rep",
    title: { bn: "pgvector HNSW + `tsvector` Hybrid RRF SQL", en: "pgvector HNSW + `tsvector` Hybrid SQL" },
    boringGoal: { bn: "একটি SQL কোয়েরিতেই BM25/FTS + cosine vector + RRF + pre-ACL টেন্যান্ট ফিল্টার।", en: "Combine lexical and semantic search inside Postgres with exact opclass matching." },
    constraints: [{ bn: "অপারেটর `<=>` ও `vector_cosine_ops` মিলবে।", en: "Verify Index Scan via EXPLAIN ANALYZE." }],
    stuckScenarios: [{ bn: "খালি টেবিলে IVFFlat বানালে রিকল ভেঙে যায়।", en: "Empty-table IVFFlat kills recall." }],
    aiTeacherPrompt: { bn: "Review my hybrid SQL retrieval design without writing SQL. Ask how I prevent tenant starvation.", en: "Review my hybrid SQL retrieval design without writing SQL. Ask how I prevent tenant starvation." },
    variations: [{ title: { bn: "Halfvec", en: "Cut RAM 50%" }, twist: { bn: "`halfvec` দিয়ে ইনডেক্স সাইজ মাপো।", en: "Measure size savings." } }],
    verificationChecklist: [{ bn: "`EXPLAIN` এ `Index Scan` নিশ্চিত।", en: "No accidental Seq Scan." }],
  },
  {
    id: "mb-wb-ns", slug: "linux-unshare-mini-container", track: "c", courseSlug: "os-memory", estimatedMinutes: 25, level: "Boring Starter",
    title: { bn: "Mini Container Lab (`unshare` + cgroups v2)", en: "Mini Container Lab (`unshare` + cgroups)" },
    boringGoal: { bn: "Docker ছাড়াই PID/mount namespace বানিয়ে `/sys/fs/cgroup/memory.max` পড়ো।", en: "Demystify container primitives directly in Linux/WSL." },
    constraints: [{ bn: "হোস্টের `/proc/meminfo` নয়, cgroup ফাইল পড়বে।", en: "Inspect cgroup v2 stats explicitly." }],
    stuckScenarios: [{ bn: "PID 1 হিসেবে bash না থাকলে SIGTERM ইগনোর হয়।", en: "PID 1 ignores default SIGTERM." }],
    aiTeacherPrompt: { bn: "Guide me to explain the difference between namespaces and cgroups using an apartment analogy. No commands.", en: "Guide me to explain the difference between namespaces and cgroups using an apartment analogy. No commands." },
    variations: [{ title: { bn: "bpftrace", en: "`openat` Count" }, twist: { bn: "`bpftrace` দিয়ে টপ-৫ ফাইল ওপেনার গোনো।", en: "Observe live syscalls safely." } }],
    verificationChecklist: [{ bn: "আইসোলেটেড শেলে `ps aux` এ PID 1 দেখা যায়।", en: "Confirmed isolated PID 1 view." }],
  },
  {
    id: "mb-wb-c-lex", slug: "c-kv-zerocopy-lexer", track: "c", courseSlug: "c", estimatedMinutes: 30, level: "Core Rep",
    title: { bn: "C Zero-Copy `key=value` Lexer (ASan Clean)", en: "C Zero-Copy KV Lexer (ASan Clean)" },
    boringGoal: { bn: "`strtok` ছাড়াই `(ptr, len)` স্লাইস পার্সার ও `-Wl,--wrap=malloc` OOM টেস্ট।", en: "Allocation-free C parsing tested under ASan/UBSan." },
    constraints: [{ bn: "০ `malloc` এবং `(unsigned char)` কাস্ট।", en: "Zero heap allocations; UB-free `<ctype.h>`." }],
    stuckScenarios: [{ bn: "`%s` দিলে পুরো বাকি বাফার প্রিন্ট হয়ে যায়! (`%.*s`)", en: "Slices aren't NUL-terminated." }],
    aiTeacherPrompt: { bn: "I wrote a zero-copy C lexer. Give me 3 malformed inputs that break naive scanners without writing code.", en: "I wrote a zero-copy C lexer. Give me 3 malformed inputs that break naive scanners without writing code." },
    variations: [{ title: { bn: "Unity Test", en: "Add Unit Tests" }, twist: { bn: "৫টি এজ-কেস অ্যাসন সহ CI-তে চালাও।", en: "Pass ASan + UBSan cleanly." } }],
    verificationChecklist: [{ bn: "`-fsanitize=address,undefined` ০ এরর।", en: "Clean sanitizer run." }],
  },
  {
    id: "mb-wb-rs-serde", slug: "rust-serde-criterion-lab", track: "rust", courseSlug: "rust", estimatedMinutes: 30, level: "Core Rep",
    title: { bn: "Rust `Cow` Serde + Criterion Benchmark", en: "Rust `Cow` Serde + Criterion Bench" },
    boringGoal: { bn: "এস্কেপ-সেফ `Cow<'de, str>` পার্সিং বনাম `String` Criterion.rs দিয়ে পরিমাপ।", en: "Prove zero-copy deserialization wins statistically with `black_box`." },
    constraints: [{ bn: "`black_box` ইনপুট ও আউটপুট উভয়েই।", en: "No dead-code-eliminated fake timings." }],
    stuckScenarios: [{ bn: "`\\n` থাকা JSON `&'de str`-এ ক্র্যাশ করে।", en: "Escapes break plain `&str` borrowing." }],
    aiTeacherPrompt: { bn: "Challenge my Criterion benchmark setup. Ask 2 questions about warmups and setup allocations.", en: "Challenge my Criterion benchmark setup. Ask 2 questions about warmups and setup allocations." },
    variations: [{ title: { bn: "Enum Tag", en: "Tagged Schema" }, twist: { bn: "`#[serde(tag = \"type\")]` ও `#[serde(other)]` যোগ করো।", en: "Forward-compatible enum." } }],
    verificationChecklist: [{ bn: "এস্কেপড ও ক্লিন উভয় JSON পাস করে।", en: "Both clean and escaped cases pass." }],
  },
  {
    id: "mb-wb-cs-mock", slug: "dotnet-nsubstitute-timeprovider", track: "csharp", courseSlug: "csharp-dotnet", estimatedMinutes: 25, level: "Boring Starter",
    title: { bn: "C# `OtpService` + NSubstitute + `FakeTimeProvider`", en: "C# OTP Test: NSubstitute & FakeTime" },
    boringGoal: { bn: "`DateTime.Now` বাদ দিয়ে ডিটারমিনিস্টিক টাইম টেস্ট ও এক্স্যাক্ট মক ভেরিফিকেশন।", en: "Replace flaky sleeps with `FakeTimeProvider` and clean AAA NSubstitute tests." },
    constraints: [{ bn: "`Arg.Any<string>()` নয়, আসল আর্গুমেন্ট যাচাই করো।", en: "Verify exact expected arguments." }],
    stuckScenarios: [{ bn: "নন-ভার্চুয়াল মেথড মক করতে গেলে এক্সেপশন।", en: "Mock only interfaces or virtual members." }],
    aiTeacherPrompt: { bn: "Review my C# unit test approach. Ask why `Task.Delay` shouldn't appear inside expiry tests.", en: "Review my C# unit test approach. Ask why `Task.Delay` shouldn't appear inside expiry tests." },
    variations: [{ title: { bn: "Fake Class", en: "No Mock Library" }, twist: { bn: "১৫ লাইনের `FakeSmsSender` লিখে তুলনা করো।", en: "Compare clarity vs NSubstitute." } }],
    verificationChecklist: [{ bn: "৬ মিনিট অ্যাডভান্স করে এক্সপায়ার প্রমাণিত।", en: "Zero flaky time checks." }],
  },
  {
    id: "mb-wb-cpp-ip", slug: "cpp-inplace-fixed-vec", track: "c", courseSlug: "cpp", estimatedMinutes: 30, level: "Core Rep",
    title: { bn: "C++ `FixedVec<T, N>` + Segment Intersect", en: "Zero-Heap `FixedVec<T, N>`" },
    boringGoal: { bn: "`-fno-exceptions -fno-rtti` স্টাইলে হিপ-ফ্রি `try_push` / `pop` বাফার তৈরি করো।", en: "Practice deterministic freestanding C++ storage with zero heap churn." },
    constraints: [{ bn: "`static_assert(sizeof(v) <= 256)` রাখো।", en: "Enforce strict stack size ceiling." }],
    stuckScenarios: [{ bn: "`std::destroy_at` বাদ দিলে নন-ট্রিভিয়াল ডেস্ট্রাক্টর লিক হয়।", en: "Destroy only constructed `[0..len)` slots." }],
    aiTeacherPrompt: { bn: "Ask me 2 questions about object lifetime when building a fixed-capacity inline vector in C++.", en: "Ask me 2 questions about object lifetime when building a fixed-capacity inline vector in C++." },
    variations: [{ title: { bn: "No Drops", en: "Drop Counter" }, twist: { bn: "ফুল অবস্থায় ড্রপ কাউন্টার ইনক্রিমেন্ট করো।", en: "Never drop silently." } }],
    verificationChecklist: [{ bn: "ASan/UBSan ক্লিন।", en: "Zero sanitizer warnings." }],
  },
  {
    id: "mb-wb-dsa-geo", slug: "dsa-heap-reservoir-ccw-lab", track: "js", courseSlug: "dsa-problem-solving", estimatedMinutes: 25, level: "Boring Starter",
    title: { bn: "DSA Trio: Min-Heap Top-K + Fisher-Yates + CCW", en: "Top-K Heap + Fisher-Yates + CCW" },
    boringGoal: { bn: "৩টি ইন্টারভিউ ক্লাসিক ২৫ মিনিটে শূন্য থেকে কোড করে নিজের হাতে বায়াস ও overflow যাচাই করো।", en: "Lock in O(n) heapify, unbiased shuffling, and integer cross-product checks." },
    constraints: [{ bn: "স্লোপ ভাগ ও `rand()%n` সাফল নিষিদ্ধ।", en: "Zero slope division; unbiased Fisher-Yates only." }],
    stuckScenarios: [{ bn: "১০০k রানে naive shuffle বায়াস স্পষ্ট ধরা পড়ে।", en: "Naive shuffle fails uniformity test." }],
    aiTeacherPrompt: { bn: "Give me 3 nasty collinear test cases for my segment-intersection function without giving code.", en: "Give me 3 nasty collinear test cases for my segment-intersection function without giving code." },
    variations: [{ title: { bn: "Convex Hull", en: "Monotone Chain" }, twist: { bn: "Andrew's hull লিখে পেরিমিটার বের করো।", en: "Verify outer hull vertices." } }],
    verificationChecklist: [{ bn: "৩টি মডিউলের এজ-কেস টেস্ট পাস।", en: "All 3 classics verified." }],
  },
  {
    id: "mb-fe-ang-queue",
    slug: "angular-signal-order-queue",
    track: "js",
    courseSlug: "angular-enterprise-fullstack",
    estimatedMinutes: 30,
    level: "Boring Starter",
    title: { bn: "Angular Standalone Order Queue (`@for` + Signals)", en: "Angular Signal Order Queue" },
    boringGoal: {
      bn: "খালি Standalone কম্পোনেন্টে `signal`, `computed`, `@for (track row.id)` ও রো-ভিত্তিক `<input>` নোট বানিয়ে `track $index` বাগ নিজেই দেখে ফিক্স করো।",
      en: "Build a zoneless standalone order queue with prepend, delete, live search, and per-row notes to internalize `track row.id` and immutable updates.",
    },
    constraints: [
      { bn: "`NgModule` ও `zone.js` ব্যবহার করবে না।", en: "Zero `NgModule` and zoneless change detection only." },
      { bn: "প্রতি রো-তে একটি আন-সাবমিটেড `<input>` নোট থাকবে।", en: "Each row holds an editable inline note input." },
    ],
    stuckScenarios: [
      { bn: "`track $index` দিলে উপরে নতুন অর্ডার আসতেই নোট ভুল রো-তে চলে যায়!", en: "`track $index` scrambles typed notes on prepend." },
      { bn: "`orders().push(...)` দিলে UI আপডেটই হয় না!", en: "In-place array `.push()` never fires Signal subscribers." },
    ],
    aiTeacherPrompt: {
      bn: "I am building a zoneless Angular order queue with signals. Do NOT write code. Ask me 2 questions about why tracking by $index corrupts editable rows.",
      en: "I am building a zoneless Angular order queue with signals. Do NOT write code. Ask me 2 questions about why tracking by $index corrupts editable rows.",
    },
    variations: [
      { title: { bn: "Computed Badge", en: "Zero-Safe Badge" }, twist: { bn: "`0` আইটেম হলেও ব্যাজটি যেন লুকিয়ে না যায় (`!== null`)।", en: "Render `0` count cleanly inside `@if`." } },
      { title: { bn: "`@empty` Reset", en: "Empty Reset UX" }, twist: { bn: "সার্চ ফাঁকা হলে 'Clear Search' বাটন দেখাও।", en: "Add filter reset inside `@empty`." } },
    ],
    verificationChecklist: [
      { bn: "নতুন অর্ডার উপরে এলেও টাইপ করা নোট সঠিক আইটেমেই থাকে।", en: "Notes stay pinned to the right `row.id` on prepend/delete." },
      { bn: "মোট সংখ্যা ও টোটাল `computed()` দিয়ে চলে।", en: "Totals derived purely via `computed()`." },
    ],
  },
  {
    id: "mb-fe-ang-bff-bridge",
    slug: "angular-rfc9457-bff-bridge",
    track: "backend",
    courseSlug: "angular-enterprise-fullstack",
    estimatedMinutes: 35,
    level: "Core Rep",
    title: { bn: "Angular RFC 9457 Mapper + `HttpTestingController`", en: "Angular ProblemDetails & HTTP Test" },
    boringGoal: {
      bn: ".NET `ProblemDetails` JSON পার্স করে Reactive Form-এ ফিল্ড এরর ও নিরাপদ `traceId` দেখাও এবং `httpMock.verify()` দিয়ে টেস্ট করো।",
      en: "Connect a typed Reactive Form to RFC 9457 errors, guard submit with `exhaustMap`, and verify zero stray requests with `HttpTestingController`.",
    },
    constraints: [
      { bn: "`localStorage`-এ কোনো টোকেন রাখবে না।", en: "Zero tokens stored in `localStorage`." },
      { bn: "সব টেস্টের `afterEach`-এ `httpMock.verify()` থাকবে।", en: "Include `httpMock.verify()` in every test teardown." },
    ],
    stuckScenarios: [
      { bn: "PascalCase `.NET` ফিল্ড (`Qty`) আর camelCase কন্ট্রোল (`qty`) ম্যাচ করে না।", en: "Case mismatch drops backend field errors." },
      { bn: "outer `catchError` দিলে ১টি 500 এররের পর সাবমিট বাটন চিরতরে মরে যায়।", en: "Outer `catchError` kills the submit stream after one failure." },
    ],
    aiTeacherPrompt: {
      bn: "Challenge my Angular exhaustMap submit handler. Ask me what happens if a 500 error escapes outside the inner observable.",
      en: "Challenge my Angular exhaustMap submit handler. Ask me what happens if a 500 error escapes outside the inner observable.",
    },
    variations: [
      { title: { bn: "Double Click", en: "2× Click Test" }, twist: { bn: "১ ক্লিকের পর ২য় ক্লিক উপেক্ষিত হয়েছে `httpMock` দিয়ে প্রমাণ করো।", en: "Prove only 1 POST fires under rapid double-click." } },
    ],
    verificationChecklist: [
      { bn: "400 এরর সরাসরি ফিল্ডের নিচে দেখা যায় ও 500-এ শুধু `traceId`।", en: "Clean 400 field errors + safe 500 `traceId`." },
    ],
  },
  {
    id: "mb-fe-nx-boundary",
    slug: "nextjs-rsc-leaf-refactor",
    track: "js",
    courseSlug: "react-nextjs-fullstack",
    estimatedMinutes: 25,
    level: "Boring Starter",
    title: { bn: "Next.js Leaf `'use client'` + Async `params`", en: "Next.js RSC Boundary Refactor" },
    boringGoal: {
      bn: "একটি মোটা `'use client'` পেজ ভেঙে সার্ভার পেজ + `children` স্লট + `Promise.all` + `<Suspense>` স্ট্রিমিং বানিয়ে ফার্স্ট-লোড JS কমাও।",
      en: "Shrink client JS by converting a client page into an async RSC shell wrapping a tiny leaf via `children` and streaming slow data with `<Suspense>`.",
    },
    constraints: [
      { bn: "`params` ও `searchParams` অবশ্যই `await` করবে।", en: "Await `params` and `searchParams` explicitly." },
      { bn: "Client Component-এ কোনো raw DB/secret ফিল্ড পাস করবে না।", en: "Project clean minimal DTO props across boundary." },
    ],
    stuckScenarios: [
      { bn: "`try/catch`-এ `notFound()` আটকে গেলে 404 কাজ করে না।", en: "Swallowing `notFound()` breaks real HTTP 404 status." },
      { bn: "`await` যদি `<Suspense>`-এর বাইরে থাকে তবে fallback দেখায়ই না।", en: "Awaiting too high blocks progressive streaming." },
    ],
    aiTeacherPrompt: {
      bn: "I refactored a Next.js page to use Server Components and Suspense. Ask me 2 tricky questions about Flight payload leaks and soft-404 status codes.",
      en: "I refactored a Next.js page to use Server Components and Suspense. Ask me 2 tricky questions about Flight payload leaks and soft-404 status codes.",
    },
    variations: [
      { title: { bn: "`server-only` Gate", en: "Add `server-only`" }, twist: { bn: "DAL ফাইলে `import 'server-only'` বসিয়ে ক্লায়েন্ট ইমপোর্ট টেস্ট করো।", en: "Prove client import fails at build time." } },
    ],
    verificationChecklist: [
      { bn: "`next build` সফল এবং View Source-এ কোনো প্রাইভেট ফিল্ড নেই।", en: "Clean build & zero leaked fields in Flight payload." },
    ],
  },
  {
    id: "mb-fe-nx-action",
    slug: "nextjs-zero-trust-action-bff",
    track: "backend",
    courseSlug: "react-nextjs-fullstack",
    estimatedMinutes: 35,
    level: "Core Rep",
    title: { bn: "Next.js Hardened Server Action + `proxy.ts` BFF", en: "Hardened Server Action & `proxy.ts`" },
    boringGoal: {
      bn: "Zod + `requireSession()` + `useActionState` + `updateTag` দিয়ে জিরো-ট্রাস্ট ফর্ম এবং স্ট্রিপড-হেডার BFF রুট বানাও।",
      en: "Build a zero-trust Server Action with Zod validation and `updateTag`, paired with a thin `proxy.ts` injecting CSP nonce and `x-request-id`.",
    },
    constraints: [
      { bn: "ক্লায়েন্ট থেকে `price` বা `userId` গ্রহণ করবে না।", en: "Never trust hidden `price` or `userId` inputs." },
      { bn: "ভ্যালিডেশন এররে `throw` না করে `{ ok: false, fieldErrors }` রিটার্ন করো।", en: "Return structured validation errors as data." },
    ],
    stuckScenarios: [
      { bn: "ব্রাউজার থেকে পাঠানো `X-Tenant-Id` strip না করলে হেডার স্পুফিং সম্ভব!", en: "Forwarding raw headers enables tenant spoofing." },
      { bn: "`proxy.ts` ম্যাচারে `_next/static` বাদ না দিলে CPU বেড়ে যায়।", en: "Missing matcher exclusions runs proxy on every asset." },
    ],
    aiTeacherPrompt: {
      bn: "Audit my Next.js Server Action and proxy.ts design. Do NOT write code. Ask 3 attacker questions to try to bypass my authorization or spoof tenant headers.",
      en: "Audit my Next.js Server Action and proxy.ts design. Do NOT write code. Ask 3 attacker questions to try to bypass my authorization or spoof tenant headers.",
    },
    variations: [
      { title: { bn: "Webhook SWR", en: "HMAC Revalidate" }, twist: { bn: "HMAC-সুরক্ষিত `/api/revalidate` রুট যোগ করে `revalidateTag(tag, 'max')` চালাও।", en: "Add signed webhook using 2-arg `revalidateTag`." } },
    ],
    verificationChecklist: [
      { bn: "অবৈধ ইনপুটে ফর্ম রিসেট না হয়ে ইনলাইন এরর দেখায়।", en: "Inline validation preserves typed user input." },
      { bn: "`curl` স্পুফড হেডার দিয়েও ডেটা অ্যাক্সেস ব্লক হয়।", en: "Direct spoofed calls safely denied." },
    ],
  },
  {
    id: "mb-ru-alphabet-signs",
    slug: "russian-33-letters-street-signs",
    track: "js",
    courseSlug: "russian-language",
    estimatedMinutes: 20,
    level: "Boring Starter",
    title: { bn: "২০ মিনিটে ৩৩ অক্ষর ও ১০টি মস্কো সাইনবোর্ড পড়া", en: "Decode 33 Cyrillic Letters & 10 Moscow Signs" },
    boringGoal: {
      bn: "কাগজে-কলমে ৭টি ছদ্মবেশী অক্ষর (`В, Е, Н, Р, С, У, Х`) ও ১০টি আসল রাশিয়ান সাইনবোর্ড বাংলা উচ্চারণসহ লিখে আজই সিরিলিকের ভয় কাটাও।",
      en: "Eliminate Cyrillic hesitation in 20 minutes by hand-decoding the 7 False Friends and 10 real street signs.",
    },
    constraints: [
      { bn: "ট্রান্সলেটর ছাড়াই শুধু বর্ণমালা দেখে ১০টি শব্দ পড়বে।", en: "Decode all 10 signs without a translator app." },
      { bn: "প্রতিটি শব্দ জোরে জোরে ৩ বার উচ্চারণ করবে।", en: "Speak every decoded word aloud 3 times." },
    ],
    stuckScenarios: [
      { bn: "`ВХОД` কে 'বক্সড' বা `РЕСТОРАН` কে 'পেস্তোপাহ' পড়া।", en: "Misreading `В`, `Р`, `Н`, `С`, `Х` as Latin letters." },
      { bn: "`молоко́` কে 'মোলোকো' পড়া (`Аканье` ভুলে যাওয়া)।", en: "Forgetting unstressed `о` reduces to 'a'." },
    ],
    aiTeacherPrompt: {
      bn: "Quiz me on 5 real Russian street signs in Cyrillic one by one (without giving answers first). Correct my Bengali pronunciation gently.",
      en: "Quiz me on 5 real Russian street signs in Cyrillic one by one (without giving answers first). Correct my pronunciation gently.",
    },
    variations: [
      { title: { bn: "নিজের নাম", en: "Write Your Name" }, twist: { bn: "নিজের নাম, শহর ও পেশা সিরিলিক অক্ষরে খাতায় লেখো।", en: "Transliterate your name and city into Cyrillic." } },
    ],
    verificationChecklist: [
      { bn: "`ВХОД`, `ВЫХОД`, `АПТЕКА`, `МЕТРО`, `ВОКЗАЛ` এক পলকে পড়তে পারো।", en: "Read 5 core signs under 2 seconds each." },
    ],
  },
  {
    id: "mb-ru-self-intro-cases",
    slug: "russian-60sec-intro-6cases",
    track: "js",
    courseSlug: "russian-language",
    estimatedMinutes: 25,
    level: "Core Rep",
    title: { bn: "১-মিনিটের রাশিয়ান পরিচয় + ৬-কেস শিট", en: "60-Second Self-Intro & 6-Case Sheet" },
    boringGoal: {
      bn: "নিজের নাম, দেশ, বয়স (`Мне ... лет`), পেশা (`рабо́таю ...-ом`), কোথায় থাকো ও কোথায় যাচ্ছো — সব ৬ কেস মিলিয়ে ১ মিনিটের স্পিচ তৈরি করো।",
      en: "Combine all 6 Russian cases into a natural 60-second personal bio you can actually deliver on arrival.",
    },
    constraints: [
      { bn: "৬টি কেসের প্রতিটি অন্তত ১ বার করে ব্যবহার করবে।", en: "Use every one of the 6 cases at least once." },
      { bn: "নিজের ফোনে রেকর্ড করে `Аканье` ও স্ট্রেস শুনবে।", en: "Record a 60s voice memo and self-check stress." },
    ],
    stuckScenarios: [
      { bn: "বয়সে `Я 25` বলে ফেলা (`Мне 25 лет` না বলে)।", en: "Saying `Я` instead of Dative `Мне` for age." },
      { bn: "`нет`-এর পর Nominative রাখা।", en: "Forgetting Genitive after `нет`." },
    ],
    aiTeacherPrompt: {
      bn: "I will send my 6-sentence Russian self-introduction. Check only my gender, case endings, and verb tense, and explain mistakes in simple Bengali.",
      en: "I will send my 6-sentence Russian self-introduction. Check only my gender, case endings, and verb tense, and explain mistakes simply.",
    },
    variations: [
      { title: { bn: "অতীত ও ভবিষ্যৎ", en: "3-Tense Twist" }, twist: { bn: "গতকাল কী করেছ ও রাশিয়ায় কী করবে যোগ করো।", en: "Add past `-л/-ла` and future sentences." } },
    ],
    verificationChecklist: [
      { bn: "না দেখে ১ মিনিট একটানা নিজের পরিচয় বলতে পারো।", en: "Deliver the 60s bio cold without reading notes." },
    ],
  },
  {
    id: "mb-ru-arrival-roleplay",
    slug: "russian-airport-metro-cafe-roleplay",
    track: "js",
    courseSlug: "russian-language",
    estimatedMinutes: 30,
    level: "Twist Rep",
    title: { bn: "রাশিয়া এয়ারপোর্ট → মেট্রো → ক্যাফে রোলপ্লে", en: "Airport → Metro → Cafe Roleplay" },
    boringGoal: {
      bn: "পাসপোর্ট কন্ট্রোল, ট্রয়কা কার্ড, সিম কার্ড, হালাল/খাবার ফিল্টার (`Я не ем свини́ну`) ও কার্ড পেমেন্ট — বাস্তব ৪ দৃশ্য মুখে বলার অনুশীলন।",
      en: "Rehearse the exact 4 arrival scenes so your first 24 hours in Russia feel effortless.",
    },
    constraints: [
      { bn: "সব দৃশ্যে বিনয়ী `Вы` ও `Пожа́луйста` ব্যবহার করবে।", en: "Use polite `Вы` and `Мо́жно ..., пожа́луйста?` throughout." },
      { bn: "Aspect (`сде́лаю` vs `бу́ду де́лать`) ও `Вы выхо́дите?` যুক্ত করো।", en: "Include `Вы выхо́дите?` and a polite `Я бы хоте́л`." },
    ],
    stuckScenarios: [
      { bn: "ক্যাশিয়ার দ্রুত `Паке́т ну́жен? Ка́ртой и́ли нали́чными?` বললে থতমত খাওয়া।", en: "Freezing at rapid supermarket checkout questions." },
    ],
    aiTeacherPrompt: {
      bn: "Act as a Moscow airport officer, then a Troika metro cashier, then a cafe waiter. Speak simple Russian one turn at a time and help me in Bengali if I get stuck.",
      en: "Act as a Moscow airport officer, then a Troika metro cashier, then a cafe waiter. Speak simple Russian one turn at a time.",
    },
    variations: [
      { title: { bn: "বাসা ও ডাক্তার", en: "Flat & Clinic Scene" }, twist: { bn: "বাসা ভাড়া (`коммуна́льные услу́ги`) ও ফার্মেসি দৃশ্য যোগ করো।", en: "Add rental and pharmacy dialogue turns." } },
    ],
    verificationChecklist: [
      { bn: "সব ৪ দৃশ্যে ইংরেজি ছাড়াই উত্তর দিতে পারো।", en: "Complete all 4 scenes purely in Russian." },
    ],
  },
  {
    id: "mb-math-bayes",
    slug: "math-micro-bayes-spam-filter",
    track: "python",
    courseSlug: "math-for-cs-ai",
    estimatedMinutes: 30,
    level: "Boring Starter",
    title: { bn: "Naive Bayes Spam Filter (Log-Space)", en: "Naive Bayes Spam Filter (Log-Space)" },
    boringGoal: {
      bn: "মাত্র ৫০ লাইনের Python-এ Laplace Smoothing + log-probability ব্যবহার করে সত্যিকারের Bayes ক্লাসিফায়ার বানানো — কোনো scikit-learn ছাড়া!",
      en: "Build a real Naive Bayes classifier from scratch with Laplace smoothing and log-probabilities—no ML frameworks.",
    },
    constraints: [
      { bn: "কোনো ML লাইব্রেরি নয় — শুধু Python `math.log` ও `Counter`।", en: "Use only Python stdlib (`math.log`, `collections.Counter`)." },
      { bn: "অচেনা শব্দের জন্য `+1` Laplace smoothing বাধ্যতামূলক।", en: "Handle unseen tokens with add-1 Laplace smoothing." },
    ],
    stuckScenarios: [
      { bn: "সরাসরি সম্ভাবনা গুণ করতে গিয়ে সব স্কোর `0.0` (underflow) হয়ে যাওয়া।", en: "Multiplying raw probabilities underflows to `0.0`." },
      { bn: "অচেনা শব্দে `KeyError` বা `log(0)` ক্র্যাশ।", en: "Missing vocabulary words crash with `log(0)`." },
    ],
    aiTeacherPrompt: {
      bn: "I am building a tiny Naive Bayes spam filter in Python with log-probabilities and Laplace smoothing. Do NOT write the code. Ask me 1 question about why summing logs beats multiplying probabilities.",
      en: "I am building a tiny Naive Bayes spam filter in Python with log-probabilities. Do NOT write the code; ask me 1 guiding question.",
    },
    variations: [
      { title: { bn: "Base-Rate Shift", en: "Base-Rate Shift" }, twist: { bn: "স্প্যাম prior `0.5` থেকে `0.01`-এ নামিয়ে false positive দেখো।", en: "Drop prior to `0.01` and observe precision changes." } },
    ],
    verificationChecklist: [
      { bn: "অচেনা শব্দ থাকলেও ক্র্যাশ ছাড়াই ক্লাসিফাই করে।", en: "Handles unseen words without crashing or returning 0." },
      { bn: "Log-space যোগ ব্যবহৃত হয়েছে।", en: "Scores computed strictly in log-space." },
    ],
  },
  {
    id: "mb-math-gd",
    slug: "math-micro-gradient-descent-lab",
    track: "python",
    courseSlug: "math-for-cs-ai",
    estimatedMinutes: 35,
    level: "Core Rep",
    title: { bn: "1D/2D Gradient Descent ও Divergence Lab", en: "1D/2D Gradient Descent & Divergence Lab" },
    boringGoal: {
      bn: "নিজের হাতে GD ও Momentum লিখে দেখো ঠিক কোন Learning Rate-এ লস `0`-তে নামে আর কখন `NaN` হয়ে ফেটে পড়ে!",
      en: "Implement GD and Momentum from scratch and observe exact stability boundaries and divergence traps.",
    },
    constraints: [
      { bn: "PyTorch/NumPy ছাড়া বিশুদ্ধ Python/TS লুপে লেখো।", en: "Pure Python or TypeScript—zero ML libraries." },
      { bn: "`isfinite(loss)` গার্ড দিয়ে ডাইভারজেন্স হলে নিরাপদে থামাও।", en: "Abort cleanly with a clear error when loss becomes non-finite." },
    ],
    stuckScenarios: [
      { bn: "`lr = 1.5` দিলে `-20, +40, -80` হয়ে বিস্ফোরণ।", en: "`lr = 1.5` oscillates and diverges exponentially." },
    ],
    aiTeacherPrompt: {
      bn: "I am coding gradient descent on f(x,y) = x^2 + 25y^2 with momentum. Do NOT give me the code. Ask me 1 question about why the y-axis oscillates.",
      en: "I am coding gradient descent on x^2 + 25y^2. Do NOT write the code; ask me 1 question about ravine oscillations.",
    },
    variations: [
      { title: { bn: "Compare Momentum", en: "Compare Momentum" }, twist: { bn: "Momentum (`beta=0.9`) যোগ করে iteration count তুলনা করো।", en: "Add momentum and compare convergence steps." } },
    ],
    verificationChecklist: [
      { bn: "`lr = 0.1`-এ `loss < 0.01` পৌঁছায়।", en: "Converges cleanly at `lr = 0.1`." },
      { bn: "`lr = 1.5` দিলে পরিষ্কার divergence এরর ধরে।", en: "Detects and aborts cleanly on `lr = 1.5`." },
    ],
  },
];

export function getMicroBuildsForCourse(courseSlug: string): MicroBuildSpec[] {
  return MICRO_BUILDS.filter((m) => m.courseSlug === courseSlug);
}
