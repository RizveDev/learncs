import type { BiText, LessonData } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

export const SYSDESIGN_CASE_STUDIES_2027: LessonData[] = [
  {
    slug: "sysdesign-cases-uber-youtube-notify-booking",
    stageId: 5,
    order: 636,
    codeMode: "tri-lang",
    title: t(
      "System Design Case Studies (2027): Uber/Food Dispatch, Notification, YouTube ও Ticketmaster",
      "System Design Case Studies (2027): Uber Dispatch, Notifications, YouTube & Ticketmaster",
    ),
    shortTitle: t("Case Studies: 4 Designs", "4 Real-World Case Studies"),
    summary: t(
      "৪টি হাই-ডিমান্ড রিয়েল-ওয়ার্ল্ড ইন্টারভিউ ডিজাইন — প্রতিটিতেই Clarifying Questions, Back-of-the-Envelope Math, Deep Dive (Approach 1 vs Preferred) এবং Mid / Senior / Staff expectations!",
      "4 classic Staff-level system designs: Uber/Food Delivery (H3 + WS), Multi-Channel Notifications (Kafka + DLQ), YouTube Streaming (S3 + HLS/CDN), and Ticketmaster Double-Booking Defense.",
    ),
    readMinutes: 26,
    difficulty: "Advanced",
    prerequisites: ["sysdesign-deployment-strategies-prod"],
    whyItMatters: t(
      "আলাদা আলাদা বিল্ডিং ব্লক জানা আর ৪৫ মিনিটে পুরো একটি বাস্তব সিস্টেম ডিজাইন করা এক নয়। এই ৪টি কেস স্টাডি শিখলে ইন্টারভিউয়ের ৮০% প্রশ্ন সহজেই ভেঙে সমাধান করতে পারবে!",
      "Connecting all 7 layers into working architectures turns memorized terms into interview-ready mastery.",
    ),
    mentalModel: {
      heading: t("৪টি কেস স্টাডি — কোনটাতে কোন কোর প্যাটার্ন জেতে?", "4 Architectures & Their Winning Core Pattern"),
      paragraphs: [
        t("**Case A — Uber / Food Delivery Dispatch:** প্রতি ৪ সেকেন্ডে ১০ লাখ রাইডারের লোকেশন আপডেট (`250K writes/sec`)! Postgres ডিস্ক নয় — **In-Memory Redis/Geo + H3 Hexagon Cells**, রাইডার লোকেশন **WebSocket**, এবং একই রাইড দুজন ড্রাইভার না পেতে **Atomic Redis Lua / Lease Lock (TTL 15s)**।", "**Uber / Food Delivery:** 250K loc writes/sec → in-memory **H3 cell index** + WS tracking + short-TTL atomic offer leases."),
        t("**Case B — Multi-Channel Notification System (Push/SMS/Email):** API সাথে সাথে `202 Accepted` দেয় → **Kafka priority topics** (`otp` আলাদা!) → টেমপ্লেট রেন্ডার + প্রোভাইডার ওয়ার্কার → **Per-User Rate Limit + Idempotency Key + Retry/DLQ**। *(Mid: Queue + Worker; Senior: Priority isolation + Opt-out; Staff: Multi-provider failover + backpressure!)*", "**Notifications:** Async Kafka priority queues (isolate OTPs from promo blasts!), dedup keys, rate limits, DLQ, and provider failover."),
        t("**Case C — YouTube / Video Streaming:** **Pre-signed Resumable Upload → S3 Raw** → **Kafka → DAG Transcoding Workers** (1080p/720p/480p/360p HLS/DASH চাঙ্ক) → **CDN Edge**। কখনোই API সার্ভার দিয়ে ভিডিও স্ট্রিম করবে না!", "**YouTube:** Chunked S3 uploads, async DAG transcoding to ABR HLS/DASH segments, served strictly via CDN edge caches."),
        t("**Case D — Ticketmaster / Flash-Sale Double-Booking:** কনসার্ট টিকিটে এক সেকেন্ডে ৫ লক্ষ রিকোয়েস্ট! **Virtual Waiting Room (CDN/Queue)** → সিট হোল্ডে **Redis Lua / Postgres `SELECT ... FOR UPDATE SKIP LOCKED` + ১০ মিনিটের TTL** → পেমেন্ট কনফার্মে **Idempotency-Key + Unique Seat Booking Constraint**।", "**Ticketmaster:** Virtual waiting room absorbs spikes; atomic 10-min seat holds (`SKIP LOCKED` / Lua) + unique DB constraint kill double-booking."),
      ],
      analogy: t("সিনেমার টিকিট কাউন্টারে ১০ জন একসাথে শেষ সিট চাইলেও ক্যাশিয়ার একজনের হাতে ১০ মিনিটের টোকেন দিয়ে বাকিদের অপেক্ষায় রাখে = Ticketmaster Atomic Hold!", "One seat, ten buyers: hand out a single 10-minute hold token atomically while queuing the rest."),
    },
    predictPuzzle: {
      prompt: t("Ticketmaster-এ Redis সিট হোল্ড করে ১০ মিনিটের জন্য, কিন্তু ইউজার পেমেন্ট শেষ করতে ১১ মিনিট নিল — ঠিক ১০:০৫-এ অন্য ইউজার একই সিট কিনে নিল! কোন শেষ প্রতিরক্ষা ডাবল-বুকিং আটকাবে?", "User A's 10m Redis hold expired while payment finished at 10m05s, and User B grabbed the seat. What final layer stops double-booking?"),
      answer: t("**PostgreSQL `UNIQUE(event_id, seat_id)` + Status Guard (`WHERE status = 'HELD' AND hold_owner = ?`)!** ক্যাশ হোল্ড শুধু স্পিডের জন্য — চূড়ান্ত সত্য (Source of Truth) সবসময় ACID ডেটাবেস কনস্ট্রেইন্ট!", "A **DB `UNIQUE(event_id, seat_id)` constraint + atomic owner check**—Redis holds are optimizations; Postgres is the source of truth."),
    },
    visualizerId: "consistent-hashing",
    visualizerIntro: t("রাইডার, ইউজার বা হট-ইভেন্ট শার্ডগুলো নোডের মাঝে কীভাবে সুষমভাবে ভাগ হয় দেখে নাও।", "Explore how shards distribute hot seats, drivers, and notifications evenly."),
    codeExample: {
      title: t("Atomic Seat-Hold Guard (Zero Double-Booking) — C / Rust / C#", "Atomic Seat-Hold Lease Guard — C / Rust / C#"),
      description: t("Approach 1 (Check-then-Set রেস কন্ডিশন) বনাম Preferred (Atomic Check-and-Hold + Expiry Check)।", "Atomic seat hold check preventing two buyers from reserving the same seat concurrently."),
      c: {
        code: `#include <stdio.h>
typedef struct { int owner; long expires_at; } Seat;
static int try_hold(Seat *s, int user, long now, long ttl) {
    if (s->owner == 0 || s->expires_at <= now || s->owner == user) {
        s->owner = user; s->expires_at = now + ttl; return 1;
    }
    return 0; /* already held by another buyer */
}
int main(void) {
    Seat seat = {0, 0};
    printf("A=%d, B=%d\\n", try_hold(&seat, 1, 100, 600), try_hold(&seat, 2, 101, 600));
    return 0;
}`,
        note: t("বাস্তব প্রোডাকশনে এটি সিঙ্গেল Lua স্ক্রিপ্ট বা DB ট্রানজ্যাকশনের ভেতর অ্যাটমিকভাবে চলে।", "Run atomically via Redis Lua or Postgres row-level locking."),
        runCmd: "gcc -O2 -Wall seat_hold.c -o seat_hold && ./seat_hold",
      },
      rust: {
        code: `struct Seat { owner: Option<u64>, expires_at: u64 }
impl Seat {
    fn try_hold(&mut self, user: u64, now: u64, ttl: u64) -> bool {
        if self.owner.is_none() || self.expires_at <= now || self.owner == Some(user) {
            self.owner = Some(user); self.expires_at = now + ttl; true
        } else { false }
    }
}
fn main() {
    let mut s = Seat { owner: None, expires_at: 0 };
    println!("A={}, B={}", s.try_hold(1, 100, 600), s.try_hold(2, 101, 600));
}`,
        note: t("ইডেমপোটেন্ট — একই ইউজার রিট্রাই করলে আবার হোল্ড পায়।", "Idempotent if the same buyer retries before expiry."),
        runCmd: "rustc seat_hold.rs && ./seat_hold",
      },
      csharp: {
        code: `int owner = 0; long expiresAt = 0;
bool TryHold(int user, long now, long ttl) {
    if (owner == 0 || expiresAt <= now || owner == user) {
        owner = user; expiresAt = now + ttl; return true;
    }
    return false;
}
Console.WriteLine($"A={TryHold(1, 100, 600)}, B={TryHold(2, 101, 600)}");`,
        note: t("SQL-এ `UNIQUE(event_id, seat_id)` ছাড়া কখনো ডাবল-বুকিং নিশ্চিত হবে না!", "Always back leases with a DB unique constraint."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("OTP ও Promo আলাদা Topic!", "Isolate Priority Queues"), detail: t("ঈদের প্রোমোশনাল ১ কোটি মেসেজ যেন OTP-কে ৩০ মিনিট দেরি না করায়!", "Never mix bulk marketing and time-critical OTPs in one queue.") },
      { title: t("ভিডিও সরাসরি S3 → CDN", "Never Proxy Video"), detail: t("র আপলোড Pre-signed URL দিয়ে S3-তে; প্লেব্যাক Adaptive HLS/DASH CDN থেকে।", "Keep media bytes completely off your API servers.") },
      { title: t("DB হলো চূড়ান্ত সত্য", "ACID DB as Final Guard"), detail: t("Redis lock ফাস্ট, কিন্তু Ticketmaster-এ UNIQUE DB constraint অপরিহার্য।", "Never rely solely on TTL caches for financial invariants.") },
    ],
    tradeoffColumns: ["Mid-Level Answer", "Senior-Level Answer", "Staff+ Answer"],
    tradeoffs: [
      { label: t("Notifications", "Notifications"), c: t("Queue + Worker + Retry", "Queue + Worker + Retry"), rust: t("Priority Queues + Dedup + Opt-out", "Priority Queues + Dedup"), csharp: t("Multi-provider failover + Backpressure", "Provider failover + SLOs") },
      { label: t("Ticketmaster", "Booking"), c: t("DB Transaction + Status", "DB Tx + Status"), rust: t("Redis TTL hold + Waiting Room", "Lua TTL hold + Queue"), csharp: t("Idempotent payment + DB UNIQUE + Refund Saga", "Full fencing + refund Saga") },
    ],
    quiz: [
      { id: "sd27-cs-q1", question: t("Notification সিস্টেমে ১ কোটি প্রোমো ইমেইল চলার সময় OTP ১ সেকেন্ডে পাঠাতে কী করবে?", "How do you keep OTPs instant during a 10M promotional email blast?"), options: [t("OTP ও Promo আলাদা Priority Kafka Topic/Worker পুলে রাখা", "Separate priority topics & worker pools"), t("একই FIFO কিউতে রাখা", "One shared FIFO queue"), t("ডাটাবেস রিস্টার্ট দেওয়া", "Restart DB")], correctIndex: 0, explanation: t("Priority isolation (Bulkhead) ছাড়া হেড-অব-লাইন ব্লকিং হবে।", "Strict queue isolation prevents noisy-neighbor starvation.") },
      { id: "sd27-cs-q2", question: t("YouTube-এ ধীর ও দ্রুত ইন্টারনেটের ইউজারদের জন্য কোন প্লেব্যাক টেকনিক ব্যবহৃত হয়?", "Technique adapting video quality seamlessly to network speed?"), options: [t("HLS / DASH Adaptive Bitrate Streaming", "HLS / DASH Adaptive Bitrate"), t("একটাই 4K MP4 ফাইল", "Single 4K MP4"), t("WebSocket JSON", "WebSocket JSON")], correctIndex: 0, explanation: t("ছোট ২–৬ সেকেন্ডের সেগমেন্টে একাধিক রেজোলিউশন CDN থেকে আসে।", "Players switch bitrate chunks dynamically per network conditions.") },
      { id: "sd27-cs-q3", question: t("Uber-এ প্রতি ৪ সেকেন্ডে ১০ লাখ ড্রাইভারের লোকেশন আপডেট কোথায় রাখা সবচেয়ে বাস্তবসম্মত?", "Best place for hot ephemeral driver locations at 250K writes/sec?"), options: [t("In-Memory Geo/H3 Index (Redis/Custom shards)", "In-Memory H3/Geo Index"), t("S3 Glacier", "S3 Glacier"), t("প্রতিটি পিং-এ PostgreSQL JOIN", "PostgreSQL JOIN every ping")], correctIndex: 0, explanation: t("লোকেশন স্বল্পস্থায়ী হট ডেটা — ইন-মেমরি ইনডেক্সে মিলিসেকেন্ডে আপডেট হয়।", "Hot ephemeral coordinates belong in sharded memory indexes.") },
      { id: "sd27-cs-q4", question: t("Ticketmaster-এ ডাবল-বুকিং ঠেকাতে চূড়ান্ত Source of Truth কোনটি?", "Ultimate source of truth stopping double-booking?"), options: [t("ACID DB `UNIQUE(event_id, seat_id)` + Owner Check", "DB UNIQUE constraint + owner check"), t("ফ্রন্টএন্ড বাটন ডিজেবল করা", "Disabling frontend button"), t("Cookie-তে সিট সেভ", "Browser cookie")], correctIndex: 0, explanation: t("UI বা TTL লক বাইপাস হলেও DB constraint গ্যারান্টি দেয়।", "Database invariants remain unbreakable under races.") },
      { id: "sd27-cs-q5", question: t("Uber রাইড অফার একই সময়ে ২ জন ড্রাইভার Accept করলে কী ব্যবহার করবে?", "Two drivers tap Accept simultaneously — what prevents assigning both?"), options: [t("Atomic Compare-and-Swap / Short-TTL Lease Lock", "Atomic CAS / Lease Lock"), t("Short Polling", "Short Polling"), t("CDN Cache", "CDN Cache")], correctIndex: 0, explanation: t("প্রথম CAS/UPDATE যে জিতবে সেই রাইড পাবে; অন্যজন `409 Conflict`।", "Exactly one atomic state transition succeeds.") },
    ],
    furtherReading: [
      { title: "Uber Engineering: H3 Spatial Index", author: "Uber", section: t("H3 Marketplace Dispatch", "H3 Marketplace Dispatch"), isFree: true, url: "https://www.uber.com/blog/h3/" },
      { title: "System Design Primer: Case Studies", author: "Donne Martin", section: t("Twitter, Pastebin & Mint", "Twitter, Pastebin & Mint"), isFree: true, url: "https://github.com/donnemartin/system-design-primer" },
    ],
    deepChapter: {
      primer: { title: t("ইন্টারভিউয়ের ৭-ধাপের চেকলিস্ট", "7-Step Interview Playbook"), intro: t("৪৫ মিনিটে যেকোনো কেস স্টাডি এই ক্রমে সাজাও:", "Structure every interview cleanly:"), terms: [{ term: "1. Clarify", meaning: t("Functional, Non-Functional ও Out-of-Scope নির্ধারণ।", "Lock requirements before drawing.") }, { term: "2. Estimate", meaning: t("QPS, Storage ও Bandwidth রাফ হিসাব।", "Back-of-the-envelope capacity check.") }, { term: "3. Deep Dive", meaning: t("সবচেয়ে কঠিন ২টি বটলনেক সমাধান (Approach 1 vs Preferred)।", "Compare approaches explicitly on trade-offs.") }] },
      naiveExample: { heading: t("সাধারণ ভুল: ফ্ল্যাশ-সেলে সব ট্রাফিক সরাসরি DB-তে পাঠানো", "Naive Mistake: Letting Flash-Sale Spikes Hit DB"), intro: t("৫ লাখ মানুষ একই সেকেন্ডে `BEGIN; SELECT ...` চালালে কনসার্ট শুরুর আগেই Postgres ডাউন!", "Raw flash spikes knock down relational databases instantly."), lang: "csharp", code: `// Bad: 500k concurrent hits directly lock the same seat rows!`, output: `DB CPU 100%, connection pool exhausted -> total site outage!`, whyItFailed: [t("Virtual Waiting Room + Redis Hold + Rate Limit দিয়ে DB-তে শুধু আসল বায়ারদের ঢুকতে দাও।", "Shield DB with waiting rooms and atomic edge holds.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: Postgres `SKIP LOCKED` Pattern", "Step 1: Non-Blocking Ticket Queue"), explain: t("একই সিট বা জবে ওয়ার্কাররা আটকে না থেকে পরের ফ্রি রো নিয়ে কাজ করে।", "Claim next available row without waiting on locked rows."), lang: "c", code: `// SELECT id FROM seats WHERE status='FREE' LIMIT 1 FOR UPDATE SKIP LOCKED;`, output: `Zero lock pile-up under high concurrency`, breakdown: [t("জব কিউ ও জেনারেল-অ্যাডমিশন বুকিংয়ে দুর্দান্ত।", "Eliminates convoy lock waits cleanly.")] }],
      traps: [{ title: t("বুকিং পেমেন্ট সফল কিন্তু সিট আগেই এক্সপায়ারড!", "Payment Arrives After Seat Hold Expired"), severity: "security", lang: "rust", incorrectCode: `charge_card(user, price)?; // blindly charge before verifying seat!`, errorOutput: `Customer charged for seat already sold to Buyer B!`, correctCode: `// Verify seat lease/DB claim atomically BEFORE capture; if lost -> void/refund Saga!`, explanation: t("পেমেন্ট ক্যাপচার করার আগে DB-তে সিট ক্লেম লক করো; না হলে অটো-রিফান্ড Saga চালাও।", "Re-verify reservation ownership or trigger an automatic refund Saga.") }],
      advancedDive: { heading: t("সিনিয়র ডিপ ডাইভ: Multi-Region Flash Sale ও Idempotency", "Senior Deep Dive: Global Fairness & Fencing"), intro: t("একই জনপ্রিয় ইভেন্টে গ্লোবাল ইউজারদের জন্য রিজিয়নাল ওয়েটিং রুম ও ফেন্সিং টোকেন।", "Combine regional edge queues with single-writer seat authority."), blocks: [{ title: t("Authoritative Seat Partition", "Shard by `event_id`"), body: t("একই ইভেন্টের সব সিট ১টি প্রাইমারি শার্ডে রাখলে ক্রস-শার্ড লকিং লাগে না।", "Pin each event to one shard to keep bookings locally ACID.") }], checklist: [t("প্রতিটি কেস স্টাডিতে বটলনেক ও ফেইল-মোড ব্যাখ্যা করা।", "Bottlenecks & failure modes explicitly stated."), t("Mid/Senior/Staff ট্রেড-অফ পরিষ্কার।", "Trade-offs justified with numbers."), t("ইডেমপোটেন্সি ও রিফান্ড পাথ কভার্ড।", "Failure recovery & idempotency designed.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Whiteboarding 1 New System", "Mini Challenge: Design Foodpanda Live ETA"), prompt: t("৬-ধাপের লুপ ব্যবহার করে খালি কাগজে (অথবা নোটে) **Foodpanda লাইভ ডেলিভারি ট্র্যাকিং** ডিজাইন করো: Functional Req, QPS, H3 cell, WS, Fallback।", "Sketch **Food Delivery Live Tracking** from a blank page covering QPS, H3 cells, WS, and fallback."), hint: t("আগে রাইডার পিং QPS হিসাব করো (`active_riders / 4s`), তারপর DB বনাম In-memory সিদ্ধান্ত নাও।", "Compute write QPS first, then place hot locations in memory."), lang: "csharp", sampleSolution: `// Active riders: 100,000, ping every 4s => 25,000 writes/sec
// Store: Sharded Redis Geo / H3 res-8 -> Stream updates via WS/SSE to active order channel
// Fallback: If WS drops, client falls back to HTTP GET /orders/{id}/location every 5s`, variationTwists: [{ title: t("Rain Surge", "Peak Rain Surge (5x)"), prompt: t("বৃষ্টির সময় ৫x অর্ডার বাড়লে কোন সার্ভিস আগে Load Shed করবে?", "Which non-critical features do you shed first during a 5x storm surge?") }] },
      nextBridge: { text: t("অভিনন্দন! তুমি ৭-লেয়ার System Design + ৪টি ক্যাপস্টোন কেস স্টাডি শেষ করেছো। এবার `/projects?view=micro`-তে গিয়ে **Bloom Filter / Consistent Hash Ring / Webhook Queue** হাতে-কলমে বানাও!", "Congratulations! Now build the **Bloom Filter, Consistent Hash Ring & Webhook Queue** micro-builds!"), nextSlug: "sysdesign-scale-zero-to-millions", nextTitle: t("Zero → Millions রিভিশন", "Zero → Millions Review") },
    },
  },
];
