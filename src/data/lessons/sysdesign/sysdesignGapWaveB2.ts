import type { BiText, LessonData, ReadingRef } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

const REF_KLEPPMANN_REDLOCK: ReadingRef = {
  title: "How to do distributed locking (Redlock Critique)",
  author: "Martin Kleppmann",
  section: t("Clock drift, GC pauses & Fencing Tokens", "Clock drift, GC pauses & Fencing Tokens"),
  isFree: true,
  url: "https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html",
};

const REF_RFC_HLS: ReadingRef = {
  title: "RFC 8216 — HTTP Live Streaming (HLS)",
  author: "IETF / Apple",
  section: t("Playlists, TS/fMP4 Segments & ABR", "Playlists, TS/fMP4 Segments & ABR"),
  isFree: true,
  url: "https://datatracker.ietf.org/doc/html/rfc8216",
};

const REF_CHAOS: ReadingRef = {
  title: "Principles of Chaos Engineering",
  author: "principlesofchaos.org",
  section: t("Steady state, Blast radius & Game Days", "Steady state, Blast radius & Game Days"),
  isFree: true,
  url: "https://principlesofchaos.org/",
};

const REF_REDIS_RL: ReadingRef = {
  title: "Redis Docs — Rate Limiting & Lua Scripts",
  author: "Redis",
  section: t("Atomic EVALSHA & Sliding Windows", "Atomic EVALSHA & Sliding Windows"),
  isFree: true,
  url: "https://redis.io/docs/latest/develop/programmability/",
};

const REF_CLOUDFLARE_ANYCAST: ReadingRef = {
  title: "Cloudflare Learning — What is Anycast?",
  author: "Cloudflare",
  section: t("BGP Anycast vs GeoDNS", "BGP Anycast vs GeoDNS"),
  isFree: true,
  url: "https://www.cloudflare.com/learning/cdn/glossary/anycast-network/",
};

const REF_STRIPE_IDEM: ReadingRef = {
  title: "Stripe Engineering — Designing Robust and Predictable APIs with Idempotency",
  author: "Brandur Leach (Stripe)",
  section: t("Idempotency-Key & atomic recovery points", "Idempotency-Key & atomic recovery points"),
  isFree: true,
  url: "https://stripe.com/blog/idempotency",
};

export const SYSDESIGN_GAP_WAVE_B2: LessonData[] = [
  // =========================================================================
  // 6. Rate Limiter Variants (Deep Comparison + Redis Lua)
  // =========================================================================
  {
    slug: "sysdesign-rate-limiter-variants",
    stageId: 5,
    order: 545,
    codeMode: "tri-lang",
    title: t(
      "Rate Limiter ভ্যারিয়েন্ট: Token Bucket বনাম Leaky Bucket বনাম Fixed/Sliding Window",
      "Rate Limiter Variants: Token Bucket, Leaky Bucket & Sliding Windows",
    ),
    shortTitle: t("Rate Limiter Variants", "Rate Limiter Variants"),
    summary: t(
      "একটি `api-rate-limiter` এর পর গভীর তুলনা: **Token Bucket**, **Leaky Bucket**, **Fixed Window Counter (boundary burst bug)**, **Sliding Window Log**, **Sliding Window Counter**, ও Redis Lua অ্যাটমিসিটি।",
      "Compare all 5 production rate-limiting algorithms side by side—burstiness, RAM footprint, boundary spikes, Redis Lua atomicity, and fail-open vs fail-closed trade-offs.",
    ),
    readMinutes: 22,
    difficulty: "Intermediate",
    prerequisites: ["api-rate-limiter"],
    whyItMatters: t(
      "Fixed Window-এ `00:59`-এ ১০০টা আর `01:01`-এ ১০০টা রিকোয়েস্ট পাঠিয়ে অ্যাটাকার **২ সেকেন্ডে ২০০ রিকোয়েস্ট (2× লিমিট)** মেরে দেয়! আবার Sliding Window Log প্রতি ইউজারের সব timestamp রাখলে কোটি ইউজারে RAM ফেটে যায়!",
      "Fixed windows allow 2× bursts across minute boundaries, while Sliding Window Logs blow up RAM at high RPS. Picking the right variant matters in both interviews and prod.",
    ),
    mentalModel: {
      heading: t("বাকেট, ফানেল ও স্লাইডিং ফ্রেম", "Pick Burst Tolerance vs Exactness vs RAM"),
      paragraphs: [
        t(
          "**Token Bucket:** সাময়িক বার্স্ট অনুমোদন করে (`capacity`), দীর্ঘমেয়াদে `refill_rate` বজায় রাখে — Stripe/AWS API Gateway-এর ডিফল্ট।",
          "**Token Bucket:** Permits short bursts up to bucket capacity while bounding sustained average rate.",
        ),
        t(
          "**Leaky Bucket:** বার্স্টকে সমান গতিতে (`out_rate`) মসৃণ করে বের করে — ডাউনস্ট্রিম ধীর পেমেন্ট/ইমেইল সার্ভিসের জন্য সেরা।",
          "**Leaky Bucket:** Smooths spiky bursts into a steady fixed outflow rate.",
        ),
        t(
          "**Sliding Window Counter (Cloudflare স্টাইল):** মাত্র ২টি সংখ্যা রাখে (`prev_count`, `curr_count`) ও ওভারল্যাপ অনুপাত দিয়ে **প্রায় নির্ভুল + O(1) RAM** দেয়!",
          "**Sliding Window Counter:** Approximates exact rolling counts in O(1) memory per key using weighted previous + current window counters.",
        ),
      ],
      analogy: t("Token Bucket = রিচার্জেবল ওয়ালেট (জমানো কয়েন একবারে খরচ করা যায়); Leaky Bucket = সরু ফানেল (যতই ঢালো ফোঁটায় ফোঁটায় বের হবে)।", "Token Bucket lets saved credits burst; Leaky Bucket drips steadily."),
    },
    predictPuzzle: {
      prompt: t("লিমিট `100 req/min` (Fixed Window)। একজন ইউজার `00:59`-এ ১০০টি ও `01:00`-এ ১০০টি রিকোয়েস্ট পাঠাল — ২ সেকেন্ডে মোট কতটি পাস হলো?", "Fixed window limit is 100 req/min. A client sends 100 at 00:59 and 100 at 01:00. How many pass in 2 seconds?"),
      answer: t("**২০০টি (2× লিমিট)!** এটিই Fixed Window-এর বিখ্যাত **boundary spike** সমস্যা। Sliding Window Counter বা Token Bucket ব্যবহার করো।", "**200 requests (2× burst)** across the window seam! Fix with Sliding Window Counter or Token Bucket."),
    },
    visualizerId: "rate-limiter",
    visualizerIntro: t("রিকোয়েস্ট বার্স্টের সময় বাকেট ও উইন্ডো স্টেট দেখে নাও।", "Test burst handling in the live rate-limiter visualizer."),
    codeExample: {
      title: t("Sliding Window Counter Formula — C / Rust / C#", "Sliding Window Counter — C / Rust / C#"),
      description: t("O(1) মেমোরিতে প্রায়-নিখুঁত রোলিং রেট লিমিট।", "O(1) approximation blending previous and current windows."),
      c: {
        code: `#include <stdio.h>
double est(int prev, int curr, double elapsed_frac) {
    return prev * (1.0 - elapsed_frac) + curr;
}
int main(void) { printf("est=%.1f\\n", est(80, 30, 0.25)); return 0; }`,
        note: t("Redis-এ এই হিসাব `EVALSHA` Lua স্ক্রিপ্টে অ্যাটমিকালি চালাও।", "Execute check-and-increment atomically in a Redis Lua script."),
       runCmd: "gcc main.c -o main && ./main", },
      rust: {
        code: `fn est(prev: f64, curr: f64, frac: f64) -> f64 { prev * (1.0 - frac) + curr }
fn main() { println!("{:.1}", est(80.0, 30.0, 0.25)); }`,
        note: t("`prev` ও `curr` মাত্র দুটি integer — RAM নগন্য!", "Only two counters needed per key."),
       runCmd: "rustc main.rs && ./main", },
      csharp: {
        code: `double Est(int prev, int curr, double frac) => prev * (1.0 - frac) + curr;
Console.WriteLine($"{Est(80, 30, 0.25):F1}");`,
        note: t("ASP.NET Core-এ বিল্ট-ইন `System.Threading.RateLimiting` আছে।", "In-process .NET ships Fixed/Sliding/Token/Concurrency limiters."),
       runCmd: "dotnet run", },
    },
    keyTakeaways: [
      { title: t("Token Bucket → API burst-friendly; Leaky Bucket → smooth outflow; Sliding Window Counter → best memory/accuracy balance।", "Match algorithm to burst tolerance and RAM budget."), detail: t("Token Bucket → API burst-friendly; Leaky Bucket → smooth outflow; Sliding Window Counter → best memory/accuracy balance।", "Match algorithm to burst tolerance and RAM budget.") },
      { title: t("ডিস্ট্রিবিউটেড Redis-এ read-then-write রেস এড়াতে **Lua script** ব্যবহার করো।", "Always make Redis counter updates atomic."), detail: t("ডিস্ট্রিবিউটেড Redis-এ read-then-write রেস এড়াতে **Lua script** ব্যবহার করো।", "Always make Redis counter updates atomic.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("Token Bucket", "Token Bucket"), c: t("ন্যাচারাল বার্স্ট সাপোর্ট, O(1) RAM", "Burst friendly, O(1) memory"), rust: t("২টি প্যারামিটার টিউনিং", "Two parameters"), csharp: t("পাবলিক REST/GraphQL API", "General API gateways") },
      { label: t("Sliding Window Log", "Sliding Window Log"), c: t("১০০% নির্ভুল", "Exact rolling count"), rust: t("প্রতি রিকোয়েস্টে timestamp → বেশি RAM", "O(R) memory per user"), csharp: t("লো-QPS সিকিউরিটি (OTP/login)", "Sensitive auth endpoints") },
    ],
    quiz: [
      { id: "sd-rlv-1", question: t("Redis রেট-লিমিটিং Redis ক্র্যাশ করলে `Auth Login` এন্ডপয়েন্টে কী পলিসি নিরাপদ?", "If Redis goes down, which policy suits `/auth/login` vs `/catalog`?"), options: [t("দুটোই fail-open", "Both fail-open"), t("Auth → fail-closed (brute force ঠেকাতে), Catalog → fail-open (রেভিনিউ বাঁচাতে)", "Auth fail-closed; Catalog fail-open"), t("দুটোই fail-closed", "Both fail-closed"), t("সাইট বন্ধ", "Shut down")], correctIndex: 1, explanation: t("সিকিউরিটি এন্ডপয়েন্টে অ্যাটাক থামাতে fail-closed ও নন-ক্রিটিকালে fail-open।", "Match failure mode to risk profile."), },
      { id: "sd-rlv-2", question: t("Redis-এ `GET count` তারপর `INCR count` আলাদা করলে কী হয়?", "Bug in separate Redis `GET` followed by `INCR` under concurrency?"), options: [t("স্লো", "Slightly slow"), t("Race condition — ১০টি রিকোয়েস্ট একসাথে পাস হয়ে লিমিট ভাঙে", "TOCTOU race lets excess requests bypass the limit"), t("RAM লিক", "Memory leak"), t("Key ডিলিট", "Deletes key")], correctIndex: 1, explanation: t("Lua স্ক্রিপ্ট বা `INCR` প্রথম করে চেক করো।", "Combine check and increment atomically via Lua."), },
      { id: "sd-rlv-3", question: t("Sliding Window Counter-এ কতটুকু মেমোরি লাগে?", "Space complexity per key for Sliding Window Counter?"), options: [t("O(N requests)", "O(N)"), t("O(1) — মাত্র ২টি কাউন্টার", "O(1) — just two counters"), t("O(N²)", "O(N²)"), t("O(log N)", "O(log N)")], correctIndex: 1, explanation: t("Sliding Window Log-এর বদলে Counter দিলে ৯৯% RAM বাঁচে।", "Massive RAM savings over storing every timestamp."), },
      { id: "sd-rlv-4", question: t("হঠাৎ ১0x বার্স্ট এলে কোন অ্যালগরিদম ডাউনস্ট্রিম সার্ভিসকে **একদম স্থির গতিতে** রক্ষা করে?", "Which limiter enforces a strictly smooth constant outflow to protect a fragile downstream service?"), options: [t("Fixed Window", "Fixed Window"), t("Leaky Bucket", "Leaky Bucket"), t("Token Bucket", "Token Bucket"), t("No limit", "None")], correctIndex: 1, explanation: t("Leaky Bucket ফানেলের মতো ফিক্সড হারে রিকোয়েস্ট ছাড়ে।", "Leaky Bucket absorbs spikes into a queue and drips steadily."), },
    ],
    furtherReading: [REF_REDIS_RL],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("রেট লিমিট:", "Terms:"), terms: [{ term: "Boundary Burst", meaning: t("Fixed Window সীমার দুপাশে ২× ট্রাফিক ঢুকে পড়া।", "Double rate across window edge.") }, { term: "Retry-After", meaning: t("429 এর সাথে ক্লায়েন্টকে কত সেকেন্ড অপেক্ষা করতে হবে জানায়।", "HTTP header pacing clients politely.") }] },
      naiveExample: { heading: t("Naive: শুধু IP-ভিত্তিক লিমিট (NAT/Campus অফিস)", "Naive: IP-Only Global Limit"), intro: t("একটি ইউনিভার্সিটির ৫,০০০ স্টুডেন্ট একই NAT IP-তে ব্লক!", "Legitimate users banned together."), lang: "c", code: `/* key = "rl:" + req.ip */`, output: `429 Too Many Requests for an entire corporate office!`, whyItFailed: [t("অথেনটিকেটেড API-তে `user_id`/`tenant_id` ব্যবহার করো।", "Layer per-IP edge limit with per-tenant/API-key limits.")] },
      microSteps: [
        { stepTitle: t("১. সঠিক Key বেছে নাও", "1. Composite Key"), explain: t("Anon = IP/subnet; Auth = `tenant_id:route_tier`।", "Fair quota isolation."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("নো কোল্যাটারাল", "Fairness")] },
        { stepTitle: t("২. Atomic Redis Lua", "2. Lua Check+Inc"), explain: t("একটি রাউন্ডট্রিপে এক্স্যাক্ট আপডেট ও TTL।", "Zero race conditions."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("অ্যাটমিক", "1 RTT")] },
        { stepTitle: t("৩. Headers + Mode", "3. `429` + Fail Mode"), explain: t("`Retry-After`, `X-RateLimit-Remaining`, ও লোকাল ইন-মেমোরি ফলব্যাক।", "Graceful degradation."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("রেজিলিয়েন্ট", "Clear UX")] },
      ],
      traps: [
        { title: t("Trap 1: Non-Atomic GET + INCR", "Burst Bypass Race"), severity: "security", lang: "c", incorrectCode: `/* if (redis.get(k) < 100) redis.incr(k) */`, errorOutput: `Concurrent flood sends 180 reqs past a 100 cap`, correctCode: `/* Run check + INCR + EXPIRE inside a single Redis Lua script */`, explanation: t("Lua Redis-এ সিঙ্গেল-থ্রেডেড ও অ্যাটমিক।", "Always execute atomically."), },
        { title: t("Trap 2: Missing Local Fallback", "Redis Blip Takes Down API"), severity: "perf", lang: "c", incorrectCode: `/* if (redis.timeout) return 500 */`, errorOutput: `Redis hiccup causes 100% API outage`, correctCode: `/* Fall back to per-pod in-memory limiter when Redis times out (5ms) */`, explanation: t("ছোট ইন-মেমোরি লোকাল লিমিটার থাকলে Redis ডাউনেও API বাঁচে।", "Pair short Redis timeout with local fallback limiter.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** ৫টি অ্যালগরিদমের তুলনা? **Senior:** Edge (Cloudflare) বনাম App-tier লিমিটের কাজ কী? **Staff+:** ১০টি রিজিয়নে Redis সিঙ্ক না করে কীভাবে **eventual eventual-sync local batching** দিয়ে সাব-মিলিসেকেন্ড গ্লোবাল রেট লিমিট বানাবে?", "**Staff+:** Serve fast checks locally and gossip batched counters every 100–500ms across regions.") }], checklist: [t("Lua অ্যাটমিসিটি ও `Retry-After`।", "Atomic + standard headers."), t("Fail-open/closed রিস্ক অনুযায়ী।", "Explicit failure mode.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Sliding Window Counter Lua", "Mini Challenge: Atomic Limiter"), prompt: t("`EVAL` স্ক্রিপ্টে Sliding Window Counter লিখে `allowed, remaining, retry_after` ফেরত দাও।", "Write the atomic check/increment logic for Sliding Window Counter."), hint: t("২টি কী-এ `2 * window` TTL দাও।", "Expire previous window cleanly."), lang: "c", sampleSolution: `// Lua: est = prev*(1-frac)+curr; if est>=limit return 0 else INCR curr`, variationTwists: [{ title: t("Weighted Cost", "Cost-Based Limits"), prompt: t("সাধারণ GET = 1 টোকেন, হেভি এক্সপোর্ট = 10 টোকেন চার্জ করো।", "Charge variable token weights.") }] },
      nextBridge: { text: t("এবার ডিস্ট্রিবিউটেড লকের সবচেয়ে বড় বিতর্ক: **Redlock, Clock Drift ও Fencing Tokens (Kleppmann)**!", "Next: distributed locking traps, Redlock critique, GC pauses, and fencing tokens!"), nextSlug: "sysdesign-distributed-locks-redlock", nextTitle: t("Distributed Locks & Redlock", "Distributed Locks & Redlock") },
    },
  },

  // =========================================================================
  // 7. Distributed Locks (Redlock, Kleppmann Critique & Fencing Tokens)
  // =========================================================================
  {
    slug: "sysdesign-distributed-locks-redlock",
    stageId: 5,
    order: 546,
    codeMode: "tri-lang",
    title: t(
      "ডিস্ট্রিবিউটেড লক: Redis `SET NX PX`, Redlock, Kleppmann সমালোচনা ও Fencing Tokens",
      "Distributed Locks: `SET NX PX`, Redlock, Kleppmann Critique & Fencing Tokens",
    ),
    shortTitle: t("Distributed Locks & Redlock", "Distributed Locks & Redlock"),
    summary: t(
      "কখন ডিস্ট্রিবিউটেড লক **efficiency** বনাম **correctness** এর জন্য? Redis `SET NX PX` + owner token, **Redlock** অ্যালগরিদম, **Martin Kleppmann**-এর GC pause ও clock-jump সমালোচনা, এবং etcd/ZooKeeper **Fencing Tokens**!",
      "Understand efficiency vs correctness locks, safe Redis unlock via Lua owner tokens, Redlock quorum assumptions, Kleppmann's GC-pause proof, and monotonic fencing tokens.",
    ),
    readMinutes: 22,
    difficulty: "Advanced",
    prerequisites: ["ddia-distributed-faults-clocks"],
    whyItMatters: t(
      "লক নিয়ে **GC pause**-এ ৫ সেকেন্ড আটকে থাকলেই লকের lease মেয়াদ শেষ! অন্য ওয়ার্কার লক নিয়ে ডেটা লেখার পর প্রথম ওয়ার্কার ঘুম ভেঙে **পুরোনো লক দিয়ে ডেটা ওভাররাইট** করে দেয়!",
      "Leases alone cannot prevent split-brain writes when a paused client wakes up after expiration—you MUST verify monotonic fencing tokens on the storage layer.",
    ),
    mentalModel: {
      heading: t("লাইব্রেরির চাবি + ক্রমিক টোকেন নম্বর (Fencing Token)", "Lease Locks Need a Monotonic Fencing Token"),
      paragraphs: [
        t(
          "**Efficiency বনাম Correctness:** একই রিপোর্ট দুবার জেনারেট না করা = *efficiency* (Redis `SET NX PX` ঠিক আছে)। টাকা/ইনভেন্টরি যেন ডাবল-রাইট না হয় = *correctness* (এখানে **fencing token** বা DB transaction ছাড়া Redis লক অসুরক্ষিত!)।",
          "**Efficiency vs Correctness:** Use best-effort Redis locks to avoid duplicate work; use consensus + fencing tokens (or DB constraints) whenever dual writes corrupt state.",
        ),
        t(
          "**Kleppmann's Redlock Critique:** Redlock ধরে নেয় নেটওয়ার্ক ডিলে, GC pause ও প্রসেস ক্লক স্থির। কিন্তু VM মাইগ্রেশন, NTP ক্লক জাম্প বা stop-the-world GC ঘটলে দুজন ক্লায়েন্ট একই সময়ে লক হোল্ড করতে পারে!",
          "**Fencing Token:** Consensus stores (etcd/ZooKeeper) return an ever-increasing token (`#33`, `#34`). Storage rejects any write bearing a token lower than the highest seen (`#33 < #34`).",
        ),
      ],
      analogy: t("হোটেল রুমের কার্ডের মেয়াদ শেষে নতুন গেস্টকে রুম দেওয়া হলো; কিন্তু প্রথম গেস্টের ঘড়ি স্লো হলে সে পুরোনো কার্ডে ঢুকে পড়ে! দরজায় **ক্রমিক জেনারেশন নম্বর** (Fencing Token) থাকলে পুরোনো কার্ড কাজই করবে না!", "A stale keycard fails instantly if the door lock checks generation numbers."),
    },
    predictPuzzle: {
      prompt: t("Client A লক (`TTL=10s`) নিল। এরপর ১২ সেকেন্ড **GC pause**-এ চলে গেল। Client B লক নিয়ে ব্যালেন্স `$100` করল। Client A জেগে উঠে ব্যালেন্স `$50` লিখল! Redis কি ওকে থামাতে পেরেছে?", "Client A takes a 10s Redis lock, pauses 12s in GC, Client B takes the lock and writes, then Client A resumes and writes. Does Redis stop Client A?"),
      answer: t("**না!** Redis শুধু লক দিয়েছে — সে জানেই না স্টোরেজে কে লিখছে! সমাধান: **Fencing Token** যা স্টোরেজ লেয়ার (`WHERE version < token`) চেক করে!", "**Never!** Redis can't block a stale write already past the lock check; the storage engine must enforce fencing tokens."),
    },
    visualizerId: "raft-consensus",
    visualizerIntro: t("ডিস্ট্রিবিউটেড কোরাম ও টার্ম/জেনারেশন নম্বরের (Fencing) ধারণা দেখে নাও।", "See how monotonic terms/tokens reject stale leaders in distributed consensus."),
    codeExample: {
      title: t("Safe Redis Unlock (Owner Token Check) — C / Rust / C#", "Safe Unlock & Fencing Check — C / Rust / C#"),
      description: t("অন্য ক্লায়েন্টের লক ভুল করে `DEL` করা ঠেকাও!", "Never call blind `DEL lock_key`—verify owner token atomically."),
      c: {
        code: `/* Redis Lua safe unlock:
   if redis.call("get", KEYS[1]) == ARGV[1] then return redis.call("del", KEYS[1]) else return 0 end */
#include <stdio.h>
int accept_write(long last_token, long incoming) { return incoming >= last_token; }
int main(void) { printf("accept stale=%d\\n", accept_write(34, 33)); return 0; }`,
        note: t("স্টোরেজে `last_token` চেক না করলে lease লক অপূর্ণ!", "Enforce `incoming >= last_token` atomically at storage."),
       runCmd: "gcc main.c -o main && ./main", },
      rust: {
        code: `fn apply(last: &mut u64, tok: u64) -> bool {
    if tok < *last { return false; }
    *last = tok; true
}
fn main() { let mut l = 34; println!("{}", apply(&mut l, 33)); }`,
        note: t("etcd/ZooKeeper lease + revision নম্বর fencing token হিসেবে কাজ করে।", "etcd revision numbers serve as built-in fencing tokens."),
       runCmd: "rustc main.rs && ./main", },
      csharp: {
        code: `static bool CanWrite(long currentToken, long incoming) => incoming >= currentToken;
Console.WriteLine($"stale(33 vs 34)={CanWrite(34, 33)}");`,
        note: t("বেশিরভাগ ক্ষেত্রে Redis লকের বদলে DB `UNIQUE` বা Optimistic `RowVersion` বেশি সহজ ও নিরাপদ!", "Prefer DB constraints or optimistic concurrency before adding distributed locks."),
       runCmd: "dotnet run", },
    },
    keyTakeaways: [
      { title: t("অন্ধ `DEL lock_key` লিখো না — Lua দিয়ে owner UUID মিলিয়ে আনলক করো।", "Always unlock with an atomic owner-token compare-and-delete."), detail: t("অন্ধ `DEL lock_key` লিখো না — Lua দিয়ে owner UUID মিলিয়ে আনলক করো।", "Always unlock with an atomic owner-token compare-and-delete.") },
      { title: t("Strict correctness-এ **Fencing Token** (etcd/DB version) বাধ্যতামূলক।", "Pair leases with storage-checked fencing tokens for safety."), detail: t("Strict correctness-এ **Fencing Token** (etcd/DB version) বাধ্যতামূলক।", "Pair leases with storage-checked fencing tokens for safety.") },
      { title: t("৯০% অ্যাপে ডিস্ট্রিবিউটেড লকের চেয়ে DB `UNIQUE` / `SELECT FOR UPDATE` / `optimistic lock` অনেক বেশি নির্ভরযোগ্য।", "Reach for database ACID invariants first."), detail: t("৯০% অ্যাপে ডিস্ট্রিবিউটেড লকের চেয়ে DB `UNIQUE` / `SELECT FOR UPDATE` / `optimistic lock` অনেক বেশি নির্ভরযোগ্য।", "Reach for database ACID invariants first.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("Redis `SET NX PX`", "Redis `SET NX PX`"), c: t("সাব-ms, খুব সহজ", "Fast & simple"), rust: t("কোনো fencing token নেই", "Unsafe for strict mutual exclusion"), csharp: t("Efficiency / duplicate work avoidance", "Best-effort dedup") },
      { label: t("etcd / ZooKeeper / DB TX", "etcd / ZK / DB TX"), c: t("কনসেনসাস + fencing token", "Linearizable + fencing"), rust: t("বেশি ল্যাটেন্সি/অপস", "Higher latency"), csharp: t("লিডার ইলেকশন ও ক্রিটিকাল রাইট", "Strict correctness") },
    ],
    quiz: [
      { id: "sd-dl-1", question: t("Client A-এর TTL শেষ হওয়ার পর Client B লক নিল; তখন Client A `DEL lock` চালালে কী হয়?", "Client A blindly calls `DEL lock` after its TTL expired and Client B acquired it. Result?"), options: [t("Redis ব্লক করে", "Blocked"), t("Client A ভুল করে Client B-এর লাইভ লক মুছে দেয় → Client C-ও ঢুকে যায়!", "Deletes Client B's active lock, letting Client C acquire too!"), t("কিছুই না", "No-op"), t("TTL বাড়ে", "Extends TTL")], correctIndex: 1, explanation: t("আনলক করার আগে owner token (Lua) যাচাই বাধ্যতামূলক।", "Use compare-and-delete via Lua."), },
      { id: "sd-dl-2", question: t("Martin Kleppmann Redlock-এর বিরুদ্ধে মূল কোন তাত্ত্বিক যুক্তি দেন?", "Core flaw Martin Kleppmann identified in Redlock?"), options: [t("Redis সিঙ্গেল-থ্রেড", "Single thread"), t("Redlock ফিজিক্যাল ক্লক/বাউন্ডেড ডিলে ধরে নেয় ও fencing token দেয় না", "Relies on timing assumptions (GC/NTP drift) and lacks fencing tokens"), t("TCP ব্যবহার করে", "Uses TCP"), t("C ভাষায় লেখা", "Written in C")], correctIndex: 1, explanation: t("সঠিক মিউচুয়াল এক্সক্লুশনে fencing token ছাড়া lease যথেষ্ট নয়।", "Storage must reject stale writers using fencing tokens."), },
      { id: "sd-dl-3", question: t("কোন ক্ষেত্রে ডিস্ট্রিবিউটেড লক **লাগে না**?", "When is a distributed lock usually unnecessary?"), options: [t("পেমেন্ট ডাবল-রাইট ঠেকাতে যেখানে DB `UNIQUE(idem_key)` আছে", "When a DB UNIQUE constraint or optimistic version already guarantees invariants"), t("স্লো গ্লোবাল রিপোর্ট", "Slow cron dedup"), t("লিডার ইলেকশন", "Leader election"), t("কার্ড হোল্ড", "Seat hold")], correctIndex: 0, explanation: t("ACID কনস্ট্রেইন্ট থাকলে আলাদা Redis লক শুধু জটিলতা বাড়ায়।", "Let the database enforce uniqueness directly."), },
      { id: "sd-dl-4", question: t("Fencing Token কোথায় ভেরিফাই করতে হয়?", "Where MUST a fencing token be verified to actually prevent stale writes?"), options: [t("ক্লায়েন্ট ব্রাউজারে", "Browser"), t("টার্গেট স্টোরেজ/DB লেয়ারে (যেখানে ডেটা লেখা হচ্ছে)", "On the storage/database server performing the write"), t("DNS-এ", "DNS"), t("লগ ফাইলে", "Logs")], correctIndex: 1, explanation: t("স্টোরেজ পুরোনো টোকেন রিজেক্ট করলেই তবেই স্প্লিট-ব্রেইন সেফ।", "Validation at the lock server alone is too late."), },
    ],
    furtherReading: [REF_KLEPPMANN_REDLOCK],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("লক টার্ম:", "Terms:"), terms: [{ term: "Fencing Token", meaning: t("প্রতি লকে ক্রমবর্ধমান সংখ্যা (1, 2, 3...)।", "Monotonic counter rejecting stale writers.") }, { term: "GC Pause", meaning: t("Stop-the-world মেমোরি ক্লিনআপে প্রসেস থেমে থাকা।", "Unpredictable process freeze.") }] },
      naiveExample: { heading: t("Naive: `SETNX` + Blind `DEL`", "Naive: Non-Atomic SETNX & Blind DEL"), intro: t("ক্র্যাশ হলে চিরতরে ডেডলক, নইলে অন্যের লক ডিলিট!", "Either leaks lock forever or breaks mutual exclusion."), lang: "c", code: `/* redis.setnx(k, 1); doWork(); redis.del(k); // no TTL, no token! */`, output: `Pod crash -> lock stuck forever!`, whyItFailed: [t("`SET key uuid NX PX 30000` + Lua unlock ছাড়া Redis লক সম্পূর্ণ ভাঙা।", "Combine atomic TTL + unique token + Lua delete.")] },
      microSteps: [
        { stepTitle: t("১. Need Check", "1. Skip Lock If Possible"), explain: t("DB `UNIQUE` বা `CAS version` দিয়ে সমাধান হয় কি দেখো।", "Simplest wins."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("ACID ফার্স্ট", "DB invariant")] },
        { stepTitle: t("২. Safe Lease", "2. Atomic Acquire/Release"), explain: t("`SET k uuid NX PX ttl` + Lua CAS delete।", "No stuck locks."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("সেফ লিজ", "Owner UUID")] },
        { stepTitle: t("৩. Fencing Token", "3. Storage Guard"), explain: t("Strict safety-তে etcd token + DB check।", "Immune to GC pauses."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("জিরো করাপশন", "Fenced write")] },
      ],
      traps: [
        { title: t("Trap 1: Checking Expiry Locally", "Clock Skew Double-Lock"), severity: "crash", lang: "c", incorrectCode: `/* if (Date.now() < lockExpiry) writeToDb(); // NTP jumped! */`, errorOutput: `Two servers simultaneously believe they still hold the lock`, correctCode: `/* Storage checks monotonic fencing token atomically on write */`, explanation: t("সিস্টেমের ঘড়ি কখনোই মনোটনিক বা নির্ভুল নয়।", "Never trust wall-clock time for distributed safety."), },
        { title: t("Trap 2: `SETNX` + Separate `EXPIRE`", "Crash Between Two Commands"), severity: "crash", lang: "c", incorrectCode: `/* redis.setnx(k, id); redis.expire(k, 30); */`, errorOutput: `Deadlock forever if client crashes between lines`, correctCode: `/* redis.set(k, id, "NX", "PX", 30000) */`, explanation: t("একটি অ্যাটমিক কমান্ডে ভ্যালু ও TTL দাও।", "Always acquire with combined `NX PX`.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** Redlock-এ ৫ নোড কেন লাগে? **Senior:** S3-তে conditional PUT (`If-None-Match: *`) কীভাবে fencing দেয়? **Staff+:** লক-রিনিউয়াল watchdog (lease extension) কখনোই কি GC pause ঠেকাতে পারে?", "**Staff+:** Watchdogs still pause with the thread—only storage-side fencing tokens make correctness airtight.") }], checklist: [t("Owner token Lua unlock।", "Safe release."), t("Correctness কাজের জন্য fencing বা DB TX।", "No bare Redis locks for money.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Fencing-Safe Worker", "Mini Challenge: Safe Lease + Fencing"), prompt: t("Postgres `leases` টেবিলে `fencing_token BIGSERIAL` দিয়ে একটি ক্রিটিকাল জব লক ডিজাইন করো।", "Write SQL for an atomic lease acquire with incrementing `fencing_token`."), hint: t("`ON CONFLICT DO UPDATE ... WHERE expires_at < now()`।", "Increment token on every takeover."), lang: "c", sampleSolution: `// INSERT leases ... ON CONFLICT (name) DO UPDATE SET owner=$1, token=leases.token+1 WHERE leases.expires_at < now()`, variationTwists: [{ title: t("Token Reject", "Guard Write"), prompt: t("টার্গেট টেবিলে `WHERE last_token < $tok` চেক যোগ করো।", "Complete the fencing proof.") }] },
      nextBridge: { text: t("এবার গ্লোবাল স্কেলে: **Multi-Region, GeoDNS বনাম Anycast ও Active-Active ফেইলওভার**!", "Next: multi-region architectures, GeoDNS vs Anycast BGP, data residency, and split-brain defense!"), nextSlug: "sysdesign-multi-region-geo-routing", nextTitle: t("Multi-Region & Geo-Routing", "Multi-Region & Geo-Routing") },
    },
  },

  // =========================================================================
  // 8. Multi-Region, Geo-Routing (DNS / Anycast) & Disaster Recovery
  // =========================================================================
  {
    slug: "sysdesign-multi-region-geo-routing",
    stageId: 5,
    order: 547,
    codeMode: "tri-lang",
    title: t(
      "মাল্টি-রিজিয়ন ও Geo-Routing: Active-Active, GeoDNS বনাম Anycast ও RPO/RTO",
      "Multi-Region & Geo-Routing: Active-Active, GeoDNS vs Anycast & DR",
    ),
    shortTitle: t("Multi-Region & Geo-Routing", "Multi-Region & Geo-Routing"),
    summary: t(
      "একটি পুরো AWS রিজিয়ন ডাউন হলে সাইট কীভাবে বেঁচে থাকবে? **Backup/Restore vs Pilot Light vs Warm Standby vs Active-Active**, **GeoDNS বনাম Anycast BGP**, ডেটা রেসিডেন্সি (GDPR), এবং **RPO/RTO**।",
      "Survive full regional outages: compare DR tiers from Pilot Light to Active-Active, route users via GeoDNS vs Anycast BGP, respect data residency, and verify RPO/RTO targets.",
    ),
    readMinutes: 22,
    difficulty: "Advanced",
    prerequisites: ["net-dns-internals-dnssec-anycast"],
    whyItMatters: t(
      "মাল্টি-রিজিয়ন শুধু `2×` সার্ভার বসানো নয়! **ক্রস-রিজিয়ন DB ল্যাটেন্সি (~80–150ms)**, স্প্লিট-ব্রেইন কনফ্লিক্ট, আর অ-পরীক্ষিত ফেইলওভার রানবুক — এগুলোই ৯৯.৯৯% আপটাইমের আসল শত্রু।",
      "Cross-region write latency obeys the speed of light (~100ms across oceans), and an untested DR failover plan almost always breaks under real outage pressure.",
    ),
    mentalModel: {
      heading: t("খরচ বনাম ডাউনটাইম ল্যাডার (RPO/RTO)", "DR Ladder: Cost Rises as RPO/RTO Shrink"),
      paragraphs: [
        t(
          "**GeoDNS বনাম Anycast:** **GeoDNS** ইউজারের লোকেশন/ল্যাটেন্সি দেখে আলাদা IP দেয় (সার্ভার কনফিগ সহজ, কিন্তু TTL ক্যাশিং স্লো)। **Anycast** সারা বিশ্বে **একই IP** ঘোষণা করে — BGP অটোমেটিক সবচেয়ে কাছের সুস্থ PoP-এ পাঠায় (তাৎক্ষণিক ফেইলওভার ও DDoS শোষণ!)।",
          "**GeoDNS vs Anycast:** GeoDNS maps users to regional IPs (bound by DNS TTLs). Anycast advertises one IP globally via BGP for instant edge failover and DDoS absorption.",
        ),
        t(
          "**Data Residency & Home Region:** Active-Active-এ ইউরোপের ইউজার ডেটা যদি US-এও লেখা হয়, GDPR ভাঙে এবং রাইট ল্যাটেন্সি ১০০ms+ হয়। আধুনিক প্যাটার্ন: **Read globally, write to user's Home Region (Regional Cells)**!",
          "**Home-Region Pattern:** Pin each tenant's authoritative writes to their home region to meet residency laws and keep writes fast while replicating read replicas globally.",
        ),
      ],
      analogy: t("GeoDNS মানে শহরের ঠিকানা জিজ্ঞেস করে ভিন্ন ভিন্ন শাখার ঠিকানা দেওয়া; Anycast মানে সারা দেশে একই হটলাইন নম্বর — ফোন করলেই কাছের ব্রাঞ্চে রিং বাজে!", "GeoDNS hands out local branch addresses; Anycast gives every branch the same phone number."),
    },
    predictPuzzle: {
      prompt: t("দুটি রিজিয়নে Active-Active সিঙ্গেল-ডেটাবেস চালাচ্ছ। US ও EU দুই প্রান্তে একই সময়ে ১টি সিট বুক হলে (ক্রস-রিজিয়ন সিঙ্ক) ন্যূনতম কত ল্যাটেন্সি লাগবে?", "Users in US-East and EU-West book the last seat simultaneously with strong consistency. Minimum physical latency floor?"),
      answer: t("**কমপক্ষে ~৭০–১০০ms (আলোর গতি + ফাইবার RTT)!** কোনো আর্কিটেকচার পদার্থবিজ্ঞান ভাঙতে পারে না — এজন্যই সিঙ্গেল-হোম রিজিয়ন বা প্যাকড সেল ব্যবহার করা হয়।", "**~70–100ms physics floor** for cross-ocean consensus RTT! Pin writes to a home region when sub-20ms writes matter."),
    },
    visualizerId: "geo-prob-scale",
    visualizerIntro: t("রিজিয়নাল রাউটিং ও জিও-স্কেলিং ধারণাটি ভিজ্যুয়ালাইজ করো।", "Explore multi-region distribution and latency trade-offs."),
    codeExample: {
      title: t("RPO/RTO SLA Tier Lookup — C / Rust / C#", "DR Tier Decision Matrix — C / Rust / C#"),
      description: t("ব্যবসার ক্ষতি অনুযায়ী সঠিক মাল্টি-রিজিয়ন টায়ার বাছাই।", "Align DR spend with quantified RPO/RTO loss."),
      c: {
        code: `#include <stdio.h>
int main(void) {
    /* Tier cost vs RTO: Backup(hrs), Pilot(30m), Warm(5m), Active-Active(<30s) */
    printf("Home-region cell cuts cross-ocean write latency!\\n");
    return 0;
}`,
        note: t("প্রাইমারি ও সেকেন্ডারি রিজিয়নের DNS রেকর্ড TTL আগেই `60s` রাখো।", "Pre-lower failover DNS TTLs to 60s before outages occur."),
       runCmd: "gcc main.c -o main && ./main", },
      rust: {
        code: `fn home_region(tenant: &str) -> &'static str {
    if tenant.starts_with("eu_") { "eu-central-1" } else { "us-east-1" }
}
fn main() { println!("{}", home_region("eu_acme")); }`,
        note: t("রিজিয়নাল টেন্যান্ট রাউটিং GDPR ও লো-ল্যাটেন্সি দুটোই সহজ করে।", "Cell/home-region routing respects residency laws cleanly."),
       runCmd: "rustc main.rs && ./main", },
      csharp: {
        code: `static string HomeRegion(string tenant) => tenant.StartsWith("eu_") ? "eu-central-1" : "us-east-1";
Console.WriteLine(HomeRegion("eu_acme"));`,
        note: t("সর্বদা রিজিয়ন-ডাউন গেম ডে (Game Day) করে ফেইলওভার টেস্ট করো!", "Schedule quarterly live region failover drills."),
       runCmd: "dotnet run", },
    },
    keyTakeaways: [
      { title: t("**RPO** = সর্বোচ্চ কতটুকু ডেটা হারাতে পারা যাবে; **RTO** = কত সময়ের মধ্যে সাইট আবার উঠবে।", "Define RPO (data loss) and RTO (downtime) before buying Active-Active."), detail: t("**RPO** = সর্বোচ্চ কতটুকু ডেটা হারাতে পারা যাবে; **RTO** = কত সময়ের মধ্যে সাইট আবার উঠবে।", "Define RPO (data loss) and RTO (downtime) before buying Active-Active.") },
      { title: t("Active-Active সব সময় সঠিক নয় — **Home-Region Cells** বেশিরভাগ সময় সস্তা ও নিরাপদ।", "Prefer home-region pinning over global multi-master writes."), detail: t("Active-Active সব সময় সঠিক নয় — **Home-Region Cells** বেশিরভাগ সময় সস্তা ও নিরাপদ।", "Prefer home-region pinning over global multi-master writes.") },
      { title: t("Anycast = দ্রুত ফেইলওভার + DDoS; GeoDNS = সহজ কন্ট্রোল কিন্তু TTL-সীমাবদ্ধ।", "Pair Anycast edge with regional backend health routing."), detail: t("Anycast = দ্রুত ফেইলওভার + DDoS; GeoDNS = সহজ কন্ট্রোল কিন্তু TTL-সীমাবদ্ধ।", "Pair Anycast edge with regional backend health routing.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("Warm Standby", "Warm Standby"), c: t("কম খরচ, কোনো স্প্লিট-ব্রেইন নেই", "Lower cost, single write authority"), rust: t("RTO কয়েক মিনিট", "Minutes to promote"), csharp: t("বেশিরভাগ SaaS (99.95%)", "Most B2B SaaS") },
      { label: t("Active-Active Multi-Region", "Active-Active"), c: t("তাৎক্ষণিক ফেইলওভার, লো রিড ল্যাটেন্সি", "Near-zero RTO"), rust: t("২–৩× খরচ ও কনফ্লিক্ট জটিলতা", "Complex write conflict resolution"), csharp: t("গ্লোবাল ৯৯.৯৯%+ ফিনটেক/এজ", "Tier-0 global platforms") },
    ],
    quiz: [
      { id: "sd-mr-1", question: t("`RPO = 5 min` এবং `RTO = 30 min` এর অর্থ কী?", "What do `RPO = 5 min` and `RTO = 30 min` mean?"), options: [t("৫ মিঃ ডাউনটাইম, ৩০ মিঃ ডেটা লস", "5m downtime, 30m data loss"), t("সর্বোচ্চ ৫ মিনিটের ডেটা লস ও ৩০ মিনিটের মধ্যে সার্ভিস রিস্টোর", "At most 5m data loss; restored within 30m"), t("ক্যাশ TTL", "Cache TTL"), t("সাপ্তাহিক ব্যাকআপ", "Weekly backup")], correctIndex: 1, explanation: t("RPO = Point (data age); RTO = Time (recovery speed).", "RPO governs backup/replication lag; RTO governs failover speed."), },
      { id: "sd-mr-2", question: t("একটি ডেটাবেসের **Control Plane** (AWS console/IAM/terraform) অন্য রিজিয়নে কপি না করে ড্রিল করলে কী ধরা পড়ে?", "What classic trap kills multi-region failover during a real AWS regional outage?"), options: [t("CSS ভাঙে", "CSS"), t("সেকেন্ডারি রিজিয়ন প্রাইমারি রিজিয়নের IAM/KMS/Route53 API-এর ওপর নির্ভরশীল ছিল!", "Hidden cross-region dependency on primary's control plane/KMS/Auth"), t("DNS দ্রুত", "Fast DNS"), t("SSL ফ্রি", "Free SSL")], correctIndex: 1, explanation: t("Data plane এবং Control plane আলাদা রাখো — আসল ড্রিল ছাড়া এটা ধরা যায় না।", "Eliminate hard dependencies back to the failed region."), },
      { id: "sd-mr-3", question: t("BGP Anycast-এ একটি PoP ডাউন হলে ট্রাফিক কীভাবে সরে?", "How does Anycast divert traffic away from a dead edge PoP?"), options: [t("ইউজারের DNS TTL শেষে", "After DNS TTL"), t("ওই PoP BGP রুট প্রত্যাহার করলে ইন্টারনেট রাউটারগুলো পরের কাছের PoP-এ পাঠায়", "Withdrawing the BGP route shifts packets automatically to the next nearest PoP"), t("ম্যানুয়াল SSH করে", "Manual SSH"), t("ব্রাউজার রিলোড", "Browser refresh")], correctIndex: 1, explanation: t("DNS TTL-এর জন্য অপেক্ষা করতে হয় না।", "Fast network-layer failover without client DNS caching lag."), },
      { id: "sd-mr-4", question: t("Active-Active মাল্টি-মাস্টার ডেটাবেসে বড় বিপদ কী?", "Biggest correctness hazard of active-active multi-master writes?"), options: [t("DNS স্লো", "DNS"), t("নেটওয়ার্ক পার্টিশনে একই রো-তে কনফ্লিক্টিং আপডেট (split-brain / lost update)", "Concurrent conflicting updates during partitions"), t("বড় ফন্ট", "Fonts"), t("TLS হ্যান্ডশেক", "TLS")], correctIndex: 1, explanation: t("একই রাইট-অথরিটি (home region) বা CRDT ছাড়া ডেটা করাপ্ট হয়।", "Use single-region write homes or CRDTs where appropriate."), },
    ],
    furtherReading: [REF_CLOUDFLARE_ANYCAST],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("DR টার্ম:", "Terms:"), terms: [{ term: "RPO", meaning: t("Recovery Point Objective — ডেটা লস সহ্যসীমা।", "Max acceptable data loss window.") }, { term: "RTO", meaning: t("Recovery Time Objective — রিস্টোর সময়সীমা।", "Max acceptable outage duration.") }] },
      naiveExample: { heading: t("Naive: ‘আমাদের সেকেন্ডারি রিজিয়ন রেডি আছে’ (কখনো টেস্ট করা হয়নি)", "Naive: Untested Failover Runbook"), intro: t("আসল আউটেজে সেকেন্ডারি রিজিয়নের DB কানেকশন লিমিট ও কোটা কম!", "Failover fails due to stale AWS service quotas."), lang: "c", code: `/* untested failover script written 18 months ago */`, output: `QuotaExceededException + missing KMS key alias in dr-region!`, whyItFailed: [t("নিয়মিত গেম-ডে না চালালে কনফিগ ও কোটা ড্রিফট হয়।", "Run automated scheduled failover drills.")] },
      microSteps: [
        { stepTitle: t("১. Define RPO/RTO", "1. Business SLA"), explain: t("প্রতিটি টায়ারে টার্গেট লিখে খরচ মেলাও।", "Quantify outage cost."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("ক্লিয়ার SLA", "Targets")] },
        { stepTitle: t("২. Home Region Cells", "2. Pin Writes"), explain: t("টেন্যান্ট-ভিত্তিক হোম রিজিয়ন ও গ্লোবাল এজ ক্যাশ।", "Fast + compliant."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("GDPR সেফ", "Low latency")] },
        { stepTitle: t("৩. Automated Game Day", "3. Drill Quarterly"), explain: t("আসল ট্রাফিক ৫% সেকেন্ডারিতে ঘুরিয়ে টেস্ট করো।", "Prove it works."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("ভেরিফায়েড DR", "Zero surprise")] },
      ],
      traps: [
        { title: t("Trap 1: Async Replication Lag Data Loss", "Silent RPO Violation"), severity: "crash", lang: "c", incorrectCode: `/* Promote standby while replication lag is 12 minutes! */`, errorOutput: `Committed customer orders vanish after failover`, correctCode: `/* Monitor lag < RPO continuously; alert loudly before lag grows */`, explanation: t("ল্যাগ মনিটর না করলে RPO কাগজেই থেকে যায়।", "Alert on replication lag against RPO budget."), },
        { title: t("Trap 2: Cold DR Service Quotas", "Throttled Failover"), severity: "perf", lang: "c", incorrectCode: `/* Secondary region never scaled to peak capacity */`, errorOutput: `Auto-scaling hits AWS vCPU quota during failover!`, correctCode: `/* Pre-request matching quotas in DR region and test scale-up */`, explanation: t("DR রিজিয়নে সবসময় প্রাইমারি-সমান কোটা রাখো।", "Pre-provision service quotas and certs in DR.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** Warm Standby বনাম Pilot Light? **Senior:** Failback (প্রাইমারি ফিরে আসার পর) কেন failover-এর চেয়ে কঠিন? **Staff+:** Cross-region egress খরচ কমাতে CDN + read-through cache কীভাবে আর্কিটেক্ট করবে?", "**Staff+:** Failback demands draining new writes safely and re-syncing without losing deltas.") }], checklist: [t("RPO/RTO ও কোটা ভেরিফায়েড।", "Drilled & quota-checked."), t("কন্ট্রোল প্লেন ডিপেন্ডেন্সি মুক্ত।", "Independent regions.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: DR Runbook Design", "Mini Challenge: Region Failover Drill"), prompt: t("একটি SaaS অ্যাপের `us-east-1` থেকে `eu-central-1` ফেইলওভার ও **failback** এর ৬-ধাপ লেখো।", "Write a concise failover & failback runbook checking lag, quotas, TTL, and read-only fence."), hint: t("পুরোনো প্রাইমারি ফেন্স না করলে split-brain হবে!", "Fence the old primary before promoting standby."), lang: "c", sampleSolution: `// 1) Freeze writes/fence old primary 2) Drain/record lag 3) Promote DR 4) Flip routing 5) Verify 6) Resync for failback`, variationTwists: [{ title: t("Read-Only Mode", "Degrade Gracefully"), prompt: t("ফেইলওভারের ২ মিনিট read-only ব্যানার দিয়ে জিরো ডেটা লস নিশ্চিত করো।", "Prefer temporary read-only over split-brain.") }] },
      nextBridge: { text: t("এবার নেটফ্লিক্স ও ইউটিউব কীভাবে বাফার-ফ্রি ভিডিও স্ট্রিম করে: **HLS (RFC 8216), MPEG-DASH ও ABR**!", "Next: transcoding DAGs, HLS/DASH segments, adaptive bitrate ladders, and CDN caching!"), nextSlug: "sysdesign-video-streaming-hls-dash", nextTitle: t("Video Streaming: HLS & DASH", "Video Streaming: HLS & DASH") },
    },
  },

  // =========================================================================
  // 9. Video Streaming (HLS RFC 8216, MPEG-DASH & Adaptive Bitrate)
  // =========================================================================
  {
    slug: "sysdesign-video-streaming-hls-dash",
    stageId: 5,
    order: 548,
    codeMode: "tri-lang",
    title: t(
      "ভিডিও স্ট্রিমিং ডিজাইন: Transcoding DAG, HLS (RFC 8216), MPEG-DASH ও ABR",
      "Video Streaming Design: Transcoding DAG, HLS (RFC 8216), DASH & ABR",
    ),
    shortTitle: t("Video Streaming: HLS & DASH", "Video Streaming: HLS & DASH"),
    summary: t(
      "বড় MP4 ফাইল সরাসরি পাঠালে কেন বাফারিং হয়? **Chunked transcoding DAG**, **HLS `.m3u8` (RFC 8216)** বনাম **MPEG-DASH `.mpd`**, **fMP4** শেয়ার্ড সেগমেন্ট, **ABR (Adaptive Bitrate)** এবং **LL-HLS** লাইভ স্ট্রিমিং।",
      "Architect YouTube/Netflix-style delivery: DAG chunk transcoding, HLS (RFC 8216) vs MPEG-DASH, CMAF/fMP4 single-storage reuse, adaptive bitrate ladders, and CDN chunk caching.",
    ),
    readMinutes: 20,
    difficulty: "Intermediate",
    prerequisites: ["sysdesign-specialized-dbs-storage-cdn"],
    whyItMatters: t(
      "মোবাইলে ৩G থেকে ৪G-তে ঢুকলে ১টি সিঙ্গেল 4K MP4 স্ট্রিম জমে যাবে! আর ১টি জনপ্রিয় ভিডিওর জন্য HLS ও DASH আলাদা কপি রাখলে **CDN ও S3 স্টোরেজ খরচ দ্বিগুণ** হয়!",
      "Monolithic MP4 files stall on mobile shifts, and storing duplicate HLS+DASH renditions doubles origin storage and cuts CDN cache hit rates in half.",
    ),
    mentalModel: {
      heading: t("ছোট ছোট টুকরো (Segments) + মেনু লিস্ট (Manifest)", "Manifest Points to Tiny CDN-Cached Chunks"),
      paragraphs: [
        t(
          "**HLS (RFC 8216) ও DASH:** ভিডিওকে ২–৬ সেকেন্ডের টুকরো (`seg_001.m4s`) করে একাধিক কোয়ালিটিতে (360p, 720p, 1080p) ভাগ করা হয়। প্লেয়ার `.m3u8` বা `.mpd` মেনিফেস্ট পড়ে **প্রতি চাঙ্কে** নেটওয়ার্ক স্পিড মেপে কোয়ালিটি বদলায় (**ABR**)!",
          "**ABR Streaming:** Videos are segmented into 2–6s chunks across bitrate ladders. Players dynamically switch quality chunk-by-chunk based on throughput and buffer health.",
        ),
        t(
          "**CMAF / fMP4:** আধুনিক সিস্টেমে একই `.m4s` চাঙ্ক ফাইল **HLS এবং DASH দুই মেনিফেস্টেই** শেয়ার করা হয় — স্টোরেজ ৫০% বাঁচে ও CDN hit ratio আকাশচুম্বী!",
          "**CMAF Reuse:** Store one fMP4 segment set referenced by both `.m3u8` and `.mpd` manifests—halving storage and maximizing CDN cache hits.",
        ),
      ],
      analogy: t("পুরো ৫ ঘণ্টা রান্নার বিরিয়ানি একবারে না পাঠিয়ে (MP4) ছোট ছোট টিফিন-বক্সে (`4s chunk`) পাঠানো — রাস্তা ফাঁকা হলে বড় বক্স (1080p), জ্যাম হলে ছোট বক্স (360p)!", "Send bite-sized chunks so slow networks step down smoothly instead of freezing."),
    },
    predictPuzzle: {
      prompt: t("একটি ১ ঘণ্টার ভিডিওকে ১টি Worker-এ সিরিয়ালি 4K/1080p/720p/360p ট্রান্সকোড করতে ৪ ঘণ্টা লাগছে। আপলোডের ২ মিনিটেই কীভাবে প্লে করবে?", "Serially transcoding a 1-hour video into 4 qualities takes 4 hours. How does YouTube make it playable in minutes?"),
      answer: t("**Split → Parallel DAG!** ভিডিওকে GOP-aligned ছোট চাঙ্কে কেটে ১০০টি ওয়ার্কারে প্যারালালে ট্রান্সকোড করো, আর প্রথমেই **360p/720p** রেডি করে পাবলিশ করো!", "**Chunk-and-parallelize!** Split on keyframes (GOP) and fan out across a worker DAG, publishing lower renditions first."),
    },
    visualizerId: "cache-storage-policies",
    visualizerIntro: t("CDN এজ ক্যাশিং ও হট-অবজেক্ট হিট-রেট ধারণাটি দেখে নাও।", "Inspect how segment immutability yields high CDN cache hit ratios."),
    codeExample: {
      title: t("HLS Master Playlist & Bandwidth Step — C / Rust / C#", "ABR Ladder Selector — C / Rust / C#"),
      description: t("মাপকৃত ব্যান্ডউইথের ~৮০% সেফটি মার্জিনে সঠিক রেজোলিউশন বাছাই।", "Conservative ABR step-down prevents rebuffer stalls."),
      c: {
        code: `#include <stdio.h>
const char* pick_abr(int kbps) {
    if (kbps > 6000) return "1080p";
    if (kbps > 3000) return "720p";
    return "360p";
}
int main(void) { printf("quality=%s\\n", pick_abr((int)(4000 * 0.8))); return 0; }`,
        note: t("মাপকৃত স্পিডের ৮০% ধরলে হঠাৎ স্পিড ড্রপে বাফার হয় না।", "Apply a safety margin below measured throughput."),
       runCmd: "gcc main.c -o main && ./main", },
      rust: {
        code: `fn pick_abr(kbps: u32) -> &'static str {
    let safe = kbps * 8 / 10;
    if safe > 5000 { "1080p" } else if safe > 2500 { "720p" } else { "360p" }
}
fn main() { println!("{}", pick_abr(4000)); }`,
        note: t("CDN-এ immutable `.m4s` চাঙ্কে `Cache-Control: immutable, max-age=31536000` দাও।", "Cache media segments aggressively; keep live `.m3u8` TTL tiny (~1–2s)."),
       runCmd: "rustc main.rs && ./main", },
      csharp: {
        code: `static string PickAbr(int kbps) => (kbps * 0.8) switch { > 5000 => "1080p", > 2500 => "720p", _ => "360p" };
Console.WriteLine(PickAbr(4000));`,
        note: t("লাইভ মেনিফেস্টে ছোট TTL, আর চাঙ্ক ফাইলে ১ বছরের ক্যাশ।", "Short TTL on manifests, long immutable TTL on chunks."),
       runCmd: "dotnet run", },
    },
    keyTakeaways: [
      { title: t("Immutability + CMAF/fMP4 = অর্ধেক স্টোরেজ ও ৯৫%+ CDN cache hit rate।", "Reuse fMP4 chunks across HLS and DASH."), detail: t("Immutability + CMAF/fMP4 = অর্ধেক স্টোরেজ ও ৯৫%+ CDN cache hit rate।", "Reuse fMP4 chunks across HLS and DASH.") },
      { title: t("VOD-তে চাঙ্ক `4–6s`; Live LL-HLS-এ `part` sub-second চাঙ্ক দিয়ে ~২–৩s ল্যাটেন্সি।", "Smaller chunks lower live latency at the cost of extra HTTP overhead."), detail: t("VOD-তে চাঙ্ক `4–6s`; Live LL-HLS-এ `part` sub-second চাঙ্ক দিয়ে ~২–৩s ল্যাটেন্সি।", "Smaller chunks lower live latency at the cost of extra HTTP overhead.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("2s Chunks (Low Latency)", "2s Chunks"), c: t("কম লাইভ ডিলে ও দ্রুত কোয়ালিটি সুইচ", "Fast startup & low live lag"), rust: t("বেশি HTTP রিকোয়েস্ট ও খারাপ কম্প্রেশন", "More manifest churn & slightly lower compression"), csharp: t("লাইভ স্পোর্টস/গেমিং", "Live events") },
      { label: t("6s Chunks (VOD)", "6s Chunks"), c: t("সেরা কম্প্রেশন ও CDN দক্ষতা", "Better compression & CDN efficiency"), rust: t("বেশি লাইভ ডিলে", "Too slow for live"), csharp: t("মুভি/কোর্স VOD", "On-demand catalogs") },
    ],
    quiz: [
      { id: "sd-vs-1", question: t("লাইভ HLS-এ `.m3u8` মেনিফেস্টে `max-age=86400` দিলে কী হয়?", "What breaks if a live `.m3u8` playlist gets cached with `max-age=86400`?"), options: [t("দ্রুত লোড হয়", "Faster"), t("ইউজারের ভিডিও কয়েক সেকেন্ড পর আটকে যায় (নতুন চাঙ্ক দেখতেই পায় না!)", "Playback stalls because clients never see newly added chunks"), t("কোয়ালিটি বাড়ে", "Better HD"), t("DRM ভাঙে", "DRM")], correctIndex: 1, explanation: t("লাইভ মেনিফেস্টে ছোট `Cache-Control`, আর চাঙ্কে লম্বা `immutable` ক্যাশ।", "Keep live playlist TTL short; cache immutable segments forever."), },
      { id: "sd-vs-2", question: t("CMAF/fMP4 ব্যবহারের সবচেয়ে বড় সুবিধা?", "Main engineering benefit of CMAF/fMP4?"), options: [t("TLS ছাড়া চলে", "No TLS"), t("একই ভিডিও সেগমেন্ট HLS ও DASH উভয়ে শেয়ার করে স্টোরেজ ও CDN মিস ৫০% কমায়", "Single segment set serves both HLS and DASH"), t("অডিও বাদ দেয়", "Drops audio"), t("লাইভ বন্ধ", "VOD only")], correctIndex: 1, explanation: t("একবার স্টোর ও ক্যাশ করে সব ডিভাইসে (iOS/Android/Web) চালাও।", "Maximizes CDN cache hit ratio."), },
      { id: "sd-vs-3", question: t("ভিডিও স্ট্রিমিংয়ে ‘Cold Upload’ ট্রান্সকোডিংয়ে কোনটি সময় সবচেয়ে বেশি বাঁচায়?", "What slashes end-to-end transcoding time for a 2-hour video?"), options: [t("বড় `.mp4` রাখা", "Skip transcoding"), t("GOP-aligned চাঙ্কে ভেঙে ডিস্ট্রিবিউটেড DAG ওয়ার্কারে প্যারালাল ট্রান্সকোড", "Split by GOP keyframes and transcode chunks in parallel"), t("একটা বিশাল RAM VM", "One huge VM"), t("HTTP/1.1", "HTTP/1.1")], correctIndex: 1, explanation: t("ভিডিও প্রসেসিং naturally embarrassingly parallel।", "Parallel DAG processing brings hours down to minutes."), },
      { id: "sd-vs-4", question: t("YouTube-এ আপলোড করা ভিডিওর DRM বা সাইনড কুকি কেন লাগে?", "Why use CDN signed URLs/cookies for paid course videos?"), options: [t("রঙ ঠিক করতে", "Color"), t("লিংক শেয়ার করে বিনামূল্যে হটলিংকিং/পাইরেসি ঠেকাতে", "Prevent unauthorized direct segment downloads and hotlinking"), t("কম CPU", "Less CPU"), t("SEO", "SEO")], correctIndex: 1, explanation: t("অ্যাপ সার্ভার প্রতিবার ভিডিও না দিয়ে টাইম-লিমিটেড সাইনড কুকি দেয়।", "Signed cookies let CDN serve segments securely at edge."), },
    ],
    furtherReading: [REF_RFC_HLS],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("ভিডিও টার্ম:", "Terms:"), terms: [{ term: "ABR", meaning: t("Adaptive Bitrate — নেট স্পিড বুঝে রেজোলিউশন বদল।", "Dynamic bitrate switching per chunk.") }, { term: "GOP", meaning: t("Group of Pictures — keyframe থেকে keyframe নিরাপদ কাট পয়েন্ট।", "Safe keyframe chunk boundary.") }] },
      naiveExample: { heading: t("Naive: অ্যাপ সার্ভার দিয়ে পুরো MP4 স্ট্রিম", "Naive: Streaming Raw MP4 Through API"), intro: t("৫০০ ইউজারেই সার্ভারের ব্যান্ডউইথ ও মেমোরি শেষ!", "App egress explodes."), lang: "c", code: `/* GET /video/1 -> fs.createReadStream("movie_4k.mp4").pipe(res) */`, output: `Origin egress bill 10x + constant buffering on 4G`, whyItFailed: [t("অ্যাপ সার্ভার মিডিয়া বাইট বইবে না — CDN + HLS/DASH ব্যবহার করো।", "Offload media bytes to object storage + CDN edge.")] },
      microSteps: [
        { stepTitle: t("১. Presigned Upload", "1. Direct S3 Upload"), explain: t("ব্রাউজার সরাসরি S3-তে আপলোড করবে, API-তে নয়।", "Keep API lightweight."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("জিরো প্রক্সি", "Direct upload")] },
        { stepTitle: t("২. Chunked DAG", "2. Parallel Transcode"), explain: t("GOP স্প্লিট → 360p/720p/1080p fMP4 → মেনিফেস্ট।", "Fast availability."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("CMAF/fMP4", "Shared chunks")] },
        { stepTitle: t("৩. CDN + Signed Cookies", "3. Edge Delivery"), explain: t("মেনিফেস্ট ও চাঙ্ক CDN এজ থেকে নিরাপদ ডেলিভারি।", "95%+ cache hit."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("বাফার-ফ্রি", "Global edge")] },
      ],
      traps: [
        { title: t("Trap 1: Non-Aligned Keyframes", "Visual Glitch on Quality Switch"), severity: "crash", lang: "c", incorrectCode: `/* Encode 720p and 1080p with unaligned GOP intervals */`, errorOutput: `Black frame / stutter every time player switches ABR!`, correctCode: `/* Force fixed aligned GOP (e.g., 2s keyframe interval across all renditions) */`, explanation: t("সব রেজোলিউশনে একই সময়ে keyframe না থাকলে নির্বিঘ্নে সুইচ হয় না।", "Align keyframes across the entire ABR ladder."), },
        { title: t("Trap 2: Caching Live Manifest", "Frozen Live Stream"), severity: "perf", lang: "c", incorrectCode: `/* Cache-Control: public, max-age=3600 on live.m3u8 */`, errorOutput: `Viewers loop the same 6 seconds forever`, correctCode: `/* Manifest: max-age=1; Segments: immutable, max-age=31536000 */`, explanation: t("মেনিফেস্ট আর চাঙ্কের ক্যাশ পলিসি আলাদা রাখো।", "Differentiate manifest TTL from segment TTL.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** HLS বনাম WebRTC? **Senior:** Per-title encoding (Netflix) কেন ফিক্সড বিটরেট ল্যাডারের চেয়ে ৪০% ব্যান্ডউইথ বাঁচায়? **Staff+:** কোটি ভিউয়ারের পপুলার ভিডিওর জন্য Origin Shield + Multi-CDN switching কীভাবে ডিজাইন করবে?", "**Staff+:** Add Origin Shielding and dynamic CDN steering based on real-time client QoE telemetry.") }], checklist: [t("CMAF fMP4 + aligned GOP।", "Seamless ABR."), t("Signed cookies + manifest TTL split।", "Secure & fresh.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: S3 → Transcode → CDN Flow", "Mini Challenge: Course Video Pipeline"), prompt: t("একটি লার্নিং প্ল্যাটফর্মের পেইড ভিডিও আপলোড → ট্রান্সকোড → সাইনড CDN প্লেব্যাক ফ্লো লেখো।", "Design an upload-to-playback pipeline with signed cookies and aligned ABR rungs."), hint: t("মেনিফেস্ট ও চাঙ্ক একই সাবডোমেইন হলে signed cookie সহজ হয়।", "Use CloudFront/CDN signed cookies for segment access."), lang: "c", sampleSolution: `// Presigned PUT -> Event -> GOP DAG -> CMAF fMP4 -> Signed Cookie CDN`, variationTwists: [{ title: t("Live Event", "Low Latency"), prompt: t("লাইভ ক্লাসের জন্য WebRTC বনাম LL-HLS ট্রেড-অফ দাও।", "Compare ~300ms vs ~2.5s delay.") }] },
      nextBridge: { text: t("শেষ চ্যাপ্টারে দুটি প্রোডাকশন সুপারপাওয়ার: **Chaos Engineering ও Payment Double-Entry Ledger**!", "Next: validate resilience with Chaos Engineering and design audit-proof double-entry payment ledgers!"), nextSlug: "sysdesign-chaos-payment-ledger", nextTitle: t("Chaos Eng & Payment Ledger", "Chaos Eng & Payment Ledger") },
    },
  },

  // =========================================================================
  // 10. Chaos Engineering & Payment Double-Entry Ledger
  // =========================================================================
  {
    slug: "sysdesign-chaos-payment-ledger",
    stageId: 5,
    order: 549,
    codeMode: "tri-lang",
    title: t(
      "Chaos Engineering ও Payment Ledger: Game Days, Blast Radius ও Double-Entry Accounting",
      "Chaos Engineering & Payment Systems: Blast Radius & Double-Entry Ledger",
    ),
    shortTitle: t("Chaos Eng & Payment Ledger", "Chaos Eng & Payment Ledger"),
    summary: t(
      "আসল আউটেজের আগেই দুর্বলতা ধরা (**Chaos Engineering** — `principlesofchaos.org`, steady state, blast radius, abort switch) + **Stripe-মানের Payment System** (immutable **double-entry ledger**, PSP reconciliation, integer cents)।",
      "Prove resilience proactively via Chaos Engineering game days and build auditable payment systems using immutable double-entry ledgers and daily PSP reconciliation.",
    ),
    readMinutes: 26,
    difficulty: "Advanced",
    prerequisites: ["sysdesign-idempotency-retry-backoff"],
    whyItMatters: t(
      "`UPDATE accounts SET balance = balance - 100` লিখলে কোনোদিন অডিটে মিলবে না — ১টা বাগ হলে টাকা হাওয়ায় উড়ে যাবে! আর রিকভারি প্ল্যান কখনো Chaos ড্রিল না করলে আসল ব্ল্যাক-ফ্রাইডেতে ১০০% ফেল করবে!",
      "Mutable `balance` columns lose audit trails and invite silent discrepancies, while unverified resilience code fails during real dependency outages.",
    ),
    mentalModel: {
      heading: t("খাতার উভয় পাশ সমান (`Debit + Credit = 0`) + নিয়ন্ত্রিত ভ্যাকসিন (Chaos)", "Append-Only Balanced Ledger + Controlled Fault Injection"),
      paragraphs: [
        t(
          "**Double-Entry Ledger (Immutable):** কখনোই আগের রো `UPDATE` বা `DELETE` করবে না! প্রতিটি লেনদেনে `SUM(entries) == 0` (এক অ্যাকাউন্ট থেকে `-1000` পয়সা, অন্যটিতে `+1000` পয়সা)। ভুল হলে নতুন **reversal entry** লেখো।",
          "**Double-Entry Accounting:** Every journal transaction is immutable and sums strictly to zero (balanced debits & credits). Corrections post reversing entries—never mutate history.",
        ),
        t(
          "**Chaos Engineering (এলোমেলো পড ডিলিট নয়!):** ৪ ধাপ: ১) **Steady-State** মেট্রিক ঠিক করো (p99 < 200ms, error < 0.1%), ২) হাইপোথিসিস, ৩) **ক্ষুদ্র Blast Radius** (১% ট্রাফিক/১ AZ) + অটো **Abort Switch**, ৪) শেখা ফিক্সগুলো কোডে স্থায়ী করো!",
          "**Disciplined Chaos:** Define steady state, state a falsifiable hypothesis, inject faults with minimal blast radius and an automated kill switch, and fix discovered weaknesses.",
        ),
      ],
      analogy: t("ব্যাংকের পাকা খাতায় কখনো হোয়াইটনার (`UPDATE`) দেওয়া যায় না — ভুল হলে লাল কালিতে উল্টো এন্ট্রি (Reversal) দিতে হয়! আর Chaos হলো আগে থেকেই ফায়ার ড্রিল করা!", "Real ledgers never use white-out; chaos drills test fire exits before a real fire."),
    },
    predictPuzzle: {
      prompt: t("একটি ই-কমার্স ওয়ালেটে `UPDATE wallets SET balance = balance + 500` লিখেছে, কিন্তু ১ মাস পর ব্যাংক স্টেটমেন্টের সাথে **৳২৫,০০০ অমিল**! কোথায় ভুল হয়েছে তা কি বের করা যাবে?", "A wallet used mutable `UPDATE wallets SET balance += 500`. A month later, bank cash is off by $2,500. Can you audit which order drifted?"),
      answer: t("**প্রায় অসম্ভব!** মিউটেবল কলাম আগের ইতিহাস মুছে ফেলে। এজন্যই ফিনটেক সিস্টেমে **immutable double-entry journal** ও প্রতিদিনের **3-way reconciliation** (Internal Ledger ↔ PSP ↔ Bank) বাধ্যতামূলক!", "**No!** Overwriting a single column destroys history. Immutable double-entry journals + daily reconciliation catch every cent."),
    },
    visualizerId: "mvcc-isolation",
    visualizerIntro: t("কনকারেন্ট ফিন্যান্সিয়াল ট্রানজ্যাকশন ও আইসোলেশন কীভাবে ব্যালেন্স রক্ষা করে দেখো।", "See how isolation prevents concurrent double-spend anomalies."),
    codeExample: {
      title: t("Double-Entry Zero-Sum Validator — C / Rust / C#", "Balanced Ledger Entry Check — C / Rust / C#"),
      description: t("প্রতিটি জার্নাল এন্ট্রি কমিট করার আগে `sum == 0` ইনভ্যারিয়েন্ট যাচাই।", "Enforce exact integer minor units and zero-sum balance."),
      c: {
        code: `#include <stdio.h>
#include <stdint.h>
int is_balanced(int64_t debit, int64_t credit) { return (debit + credit) == 0; }
int main(void) { printf("balanced=%d\\n", is_balanced(-50000, 50000)); return 0; }`,
        note: t("সবসময় `int64` পয়সা/সেন্টে হিসাব করো — কখনো `float`/`double` নয়!", "Zero floating-point math anywhere in money code."),
       runCmd: "gcc main.c -o main && ./main", },
      rust: {
        code: `fn is_balanced(entries: &[i64]) -> bool { entries.iter().sum::<i64>() == 0 }
fn main() { println!("balanced={}", is_balanced(&[-50000, 48500, 1500])); } // user, seller, fee`,
        note: t("ইউজার −500৳ = সেলার +485৳ + প্ল্যাটফর্ম ফি +15৳ → যোগফল ঠিক `0`!", "Split platform fees naturally as balanced ledger legs."),
       runCmd: "rustc main.rs && ./main", },
      csharp: {
        code: `long[] legs = [-50000, 48500, 1500];
Console.WriteLine($"balanced={legs.Sum() == 0}");`,
        note: t("Stripe-এর মতো প্রতিটি প্লেসমেন্টে DB `SERIALIZABLE` বা অ্যাকাউন্ট লক (ordered ID) দাও।", "Acquire multi-account locks in deterministic ID order to stop deadlocks!"),
       runCmd: "dotnet run", },
    },
    keyTakeaways: [
      { title: t("Payment = Immutable Double-Entry (`sum == 0`) + `Idempotency-Key` + Daily Reconciliation।", "Auditability demands immutable balanced entries."), detail: t("Payment = Immutable Double-Entry (`sum == 0`) + `Idempotency-Key` + Daily Reconciliation।", "Auditability demands immutable balanced entries.") },
      { title: t("Chaos Engineering = Hypothesis + Steady State + Tiny Blast Radius + Kill Switch।", "Never run blind chaos in production without abort criteria."), detail: t("Chaos Engineering = Hypothesis + Steady State + Tiny Blast Radius + Kill Switch।", "Never run blind chaos in production without abort criteria.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("Double-Entry Ledger", "Double-Entry Ledger"), c: t("১০০% অডিটেবল, স্প্লিট ফি সহজ", "Full audit trail & clean splits"), rust: t("বেশি স্টোরেজ ও ব্যালেন্স ক্যাশ", "More rows + snapshot rollups"), csharp: t("পেমেন্ট, ওয়ালেট, মার্কেটপ্লেস", "Any real money movement") },
      { label: t("Single Mutable Balance", "Mutable Balance"), c: t("সহজ ১টি রো", "Simple schema"), rust: t("অডিট অসম্ভব, সাইলেন্ট ড্রিফট", "Zero audit trail"), csharp: t("খেলার পয়েন্ট/লাইক কাউন্টার", "Non-financial counters") },
    ],
    quiz: [
      { id: "sd-cp-1", question: t("পেমেন্ট লেজারে ২টি অ্যাকাউন্ট একসাথে লক করে ট্রান্সফার করলে ডেডলক এড়ানোর নিয়ম?", "How do you prevent deadlocks when locking two ledger accounts for a transfer?"), options: [t("র‍্যান্ডম অর্ডারে লক", "Random order"), t("সবসময় ছোট `account_id` থেকে বড় `account_id` ক্রমে লক করা!", "Always lock accounts in deterministic sorted `account_id` order"), t("লক বাদ দাও", "Remove locks"), t("GC বন্ধ", "Stop GC")], correctIndex: 1, explanation: t("Canonical lock ordering সার্কুলার ওয়েট ভেঙে ডেডলক অসম্ভব করে।", "Consistent ordering breaks Coffman's circular wait."), },
      { id: "sd-cp-2", question: t("ভুল করে কাস্টমারকে ৫00৳ বেশি রিফান্ড হয়ে গেলে লেজারে কী করবে?", "How should a ledger fix an erroneous extra refund?"), options: [t("`DELETE FROM ledger_entries`", "DELETE the row"), t("`UPDATE amount = 0`", "UPDATE amount to 0"), t("নতুন বিপরীত **Reversal Entry** পোস্ট করা (মূল রো অক্ষত রেখে)", "Append a new balancing reversal entry"), t("টেবিল ড্রপ", "Drop table")], correctIndex: 2, explanation: t("ইমিউটেবল অডিট লগ কখনো মুছা বা এডিট করা যায় না।", "History stays append-only for financial compliance."), },
      { id: "sd-cp-3", question: t("Chaos Engineering এক্সপেরিমেন্ট কখন **অবিলম্বে থামিয়ে** দেবে?", "When MUST a production chaos experiment automatically abort?"), options: [t("১ ঘণ্টা পার হলে", "After 1h"), t("Steady-State মেট্রিক (যেমন error rate / p99 SLA) থ্রেশহোল্ড ছাড়ালে", "The moment steady-state SLO thresholds breach"), t("সাপ্তাহিক শেষে", "End of week"), t("CPU ১০% হলে", "10% CPU")], correctIndex: 1, explanation: t("অটো-অ্যাবর্ট ছাড়া নিয়ন্ত্রিত এক্সপেরিমেন্ট আসল আউটেজ হয়ে যায়।", "Always enforce automated stop triggers."), },
      { id: "sd-cp-4", question: t("ব্যাংক ও PSP স্টেটমেন্টের সাথে আমাদের লেজার মেলানোর প্রক্রিয়ার নাম কী?", "Process matching internal ledger records against PSP and bank settlement files?"), options: [t("Sharding", "Sharding"), t("Reconciliation", "Reconciliation"), t("Compaction", "Compaction"), t("Tokenization", "Tokenization")], correctIndex: 1, explanation: t("দৈনিক স্বয়ংক্রিয় reconciliation ১ পয়সার অমিলও দ্রুত ধরে ফেলে।", "Automated reconciliation catches missing webhooks or fee mismatches."), },
    ],
    furtherReading: [REF_CHAOS, REF_STRIPE_IDEM],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("মূল টার্ম:", "Terms:"), terms: [{ term: "Double-Entry", meaning: t("প্রতি ট্রানজ্যাকশনে debit + credit = 0।", "Balanced journal legs.") }, { term: "Blast Radius", meaning: t("কোনো এক্সপেরিমেন্ট বা বাগে সর্বোচ্চ কত ইউজার প্রভাবিত হতে পারে।", "Bounded failure impact zone.") }] },
      naiveExample: { heading: t("Naive: Float + UPDATE Balance + Blind Chaos", "Naive: Mutable Wallet & No Abort Switch"), intro: t("রিফান্ড ও ডাবল-ওয়েবহুকে ব্যালেন্স মিলছে না।", "Corrupted financial state."), lang: "c", code: `/* UPDATE accounts SET balance = balance - 99.99 WHERE id = 1; */`, output: `Concurrent webhook + refund race leaves negative balance!`, whyItFailed: [t("না আছে `>= 0` চেক, না আছে অডিট লেজার, না আছে idempotency।", "Use append-only entries + serializable/locked check.")] },
      microSteps: [
        { stepTitle: t("১. Journal Schema", "1. `journals` + `entries`"), explain: t("`amount_minor BIGINT` + trigger/app check `SUM == 0`।", "Enforce zero-sum."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("অডিটেবল", "Immutable")] },
        { stepTitle: t("২. PSP Webhook Dedup", "2. Idempotent Callbacks"), explain: t("PSP event ID UNIQUE + সাইন ভেরিফিকেশন।", "Safe replays."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("জিরো ডাবল", "Verified")] },
        { stepTitle: t("৩. Daily Recon + Chaos", "3. Reconcile & Drill"), explain: t("প্রতিদিনের অটো রিকনসিলিয়েশন + স্টেজিং/১% Chaos ড্রিল।", "Proven resilience."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("নির্ভরযোগ্য", "Battle-tested")] },
      ],
      traps: [
        { title: t("Trap 1: Trusting Client Amount", "Client Tampered Price"), severity: "security", lang: "c", incorrectCode: `/* chargeCard(req.body.totalAmount) // sent from browser! */`, errorOutput: `User buys $500 laptop for $0.01!`, correctCode: `/* Recompute authoritative price on server from DB SKU catalog */`, explanation: t("টাকার অঙ্ক সবসময় সার্ভার DB থেকে হিসাব করো।", "Never trust client-supplied prices."), },
        { title: t("Trap 2: Chaos in Peak Unannounced", "Friday Evening Outage"), severity: "crash", lang: "c", incorrectCode: `/* kill random prod pods during flash sale with no rollback */`, errorOutput: `Unplanned P1 incident across 100% users`, correctCode: `/* Run scoped game-days during staffed hours with instant abort button */`, explanation: t("Chaos মানে প্রফেশনাল ডিসিপ্লিন, এলোমেলো ভাঙচুর নয়।", "Staffed, bounded, reversible experiments only.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** `Ledger Entry` বনাম `Balance Snapshot`? **Senior:** Hot platform fee account (প্রতি সেকেন্ডে ৫০০০ রাইট) কীভাবে লক কনটেনশন ছাড়া স্কেল করবে? **Staff+:** Sharded sub-accounts (100 fee buckets) দিয়ে কনটেনশন ১০০x কমানোর প্যাটার্ন ব্যাখ্যা করো।", "**Staff+:** Shard hot internal ledger accounts across N buckets and sum asynchronously for reporting.") }], checklist: [t("Immutable `sum == 0` ledger।", "Zero-sum enforced."), t("Daily recon + Chaos abort criteria।", "Proven resilience.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Hot Fee Account Ledger", "Mini Challenge: Mini Double-Entry Engine"), prompt: t("`journals` ও `entries` স্কিমা লিখে একটি প্লেসমেন্টের (`buyer -500`, `seller +485`, `fee +15`) অ্যাটমিক TX লেখো।", "Design the SQL schema + transfer transaction checking `balance >= amount` and `sum == 0`."), hint: t("Account locks সবসময় `ORDER BY id` ক্রমে নাও।", "Use sorted lock order to stop deadlocks."), lang: "c", sampleSolution: `// BEGIN; SELECT ... FOR UPDATE ORDER BY id; INSERT journal + 3 entries; COMMIT;`, variationTwists: [{ title: t("Shard Hot Account", "16 Fee Buckets"), prompt: t("প্ল্যাটফর্ম ফি অ্যাকাউন্ট ১৬টি বাকেটে ভাগ করে লক কনটেনশন কমাও।", "Avoid single-row hot spot.") }] },
      nextBridge: { text: t("সিস্টেম ডিজাইনের ১০টি মিসিং ডিপ লেসন শেষ! এবার দেখে নাও **FinOps, Postmortems ও ২০২৭ AI-Native সিস্টেমস**!", "Next: connect architecture economics, blameless postmortems, and AI-native design trade-offs!"), nextSlug: "sysdesign-finops-postmortems-ai-2027", nextTitle: t("FinOps & Postmortems 2027", "FinOps & Postmortems 2027") },
    },
  },
];
