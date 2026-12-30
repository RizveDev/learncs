import type { BiText, LessonData } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

export const POLYGLOT_CACHE_OTEL_LESSONS: LessonData[] = [
  // =========================================================================
  // LESSON 3: backend-redis-caching-stampede
  // =========================================================================
  {
    slug: "backend-redis-caching-stampede",
    stageId: 9,
    order: 903,
    codeMode: "polyglot-backend",
    title: t(
      "লাখো ট্রাফিকে ক্র্যাশ-ফ্রি গতি: Redis Caching, Stampede, Avalanche, Penetration, RESP3 ও Redis 8.6/8.12",
      "High-Scale Caching: Redis, Stampede/XFetch, Avalanche, Penetration, Client-Side Caching & Redis 8.6/8.12",
    ),
    shortTitle: t("Redis Caching & Stampede", "Redis Caching & Stampede"),
    summary: t(
      "১ টাকার ফ্ল্যাশ সেলে ১০,০০০ মানুষ একসাথে এলে ডেটাবেস বাঁচাবে কীভাবে? শূন্য থেকে **Cache-Aside / Prefetch + CDC**, ৩টি ফেলিওর (**Stampede, Avalanche, Penetration**), **TTL Jitter**, **`Singleflight` + Lua `EVAL`**, **XFetch**, **Bloom Filter**, **`CLIENT TRACKING` (`BCAST` / `NOLOOP` / `REDIRECT` রেস ফিক্স)**, **`mem_not_counted_for_evict`**, **Redis 8.6 `LRM`**, **Redis 8.12 `BLESS NO-EVICT`**, ও **Valkey**!",
      "Survive a 10,000-user flash sale without melting Postgres. Master **Cache-Aside vs Prefetch + CDC**, all 3 failures (**Stampede, Avalanche, Penetration**), **TTL jitter**, **Singleflight & Lua `EVAL`**, **XFetch**, **Bloom filters**, **`CLIENT TRACKING` (`BCAST`, `NOLOOP`, `REDIRECT` race fix)**, **eviction buffer feedback loops**, **Redis 8.6 `LRM`**, **Redis 8.12 `BLESS NO-EVICT`**, and **Valkey**.",
    ),
    readMinutes: 32,
    difficulty: "Advanced",
    prerequisites: ["backend-oauth2-oidc-jwt-sessions"],
    whyItMatters: t(
      "প্রায় প্রতিটি হাই-ট্রাফিক আউটেজই শুরু হয় একটা ছোট্ট ক্যাশিং ভুল দিয়ে — একই TTL-এ লাখো কি একসাথে এক্সপায়ার (Avalanche), অস্তিত্বহীন আইডি সার্চে DB ওভারলোড (Penetration), অথবা হট-কি এক্সপায়ার হওয়ার মিলিসেকেন্ডেই থাণ্ডারিং হার্ড (Stampede)! শুধু `redis.get/set` জানলেই হবে না — প্রোডাকশন ক্যাশের ফেলিওর মোড ও Redis ইন্টারনালস জানা আবশ্যক।",
      "High-traffic outages routinely trace back to naive caching: uniform TTLs expiring in lockstep (Avalanche), bogus IDs bypassing cache (Penetration), or hot-key expiration unleashing a Stampede. Knowing failure modes and Redis internals separates production engineers from `get/set` users.",
    ),
    mentalModel: {
      heading: t(
        "বড় গুদাম (DB) বনাম সামনের সুপার-ফাস্ট টেবিল (Redis)!",
        "Warehouse (DB) vs Front-Counter Table (Redis Cache)",
      ),
      paragraphs: [
        t(
          "**`L0–L2` Absolute Zero:** প্রতিবার *“বিরিয়ানির দাম কত?”* জানতে ১০০ মিটার দূরের বড় গুদামে (Database ডিস্ক) যাওয়া খুব ধীর। তাই সবচেয়ে জনপ্রিয় জিনিসগুলো সামনের ছোট সুপার-ফাস্ট টেবিলে (Redis RAM) রেখে দাও — ১ সেকেন্ডের বদলে ১ মিলিসেকেন্ডেই উত্তর! এটাই **Cache-Aside** প্যাটার্ন।",
          "**`L0–L2` Absolute Zero:** Walking to the back warehouse (disk DB) for every biryani price lookup is slow. Put hot items on the front counter (Redis RAM) for sub-millisecond reads—that's **Cache-Aside**.",
        ),
        t(
          "**৩টি ক্যাশ বিপর্যয় আলাদা করে চেনো:**\n- **Cache Stampede (Thundering Herd):** ১টি জনপ্রিয় কি এক্সপায়ার হলো, আর ঠিক তখনই ১০,০০০ মানুষ একসাথে গুদামে দৌড় দিলো! সমাধান: **`Singleflight` / Lua Atomic Lock / `XFetch` (Probabilistic Early Refresh)**।\n- **Cache Avalanche:** লাখো কি একই `TTL=3600` নিয়ে একসাথে এক্সপায়ার হলো বা Redis রিস্টার্ট করলো। সমাধান: **TTL Jitter (`3600 ± random`)**, Hybrid L1+L2, Fail-Safe stale fallback।\n- **Cache Penetration:** হ্যাকার `user_id = -1` বা অস্তিত্বহীন আইডি পাঠাচ্ছে — ক্যাশ ও DB দুটোতেই নেই, তাই প্রতিবারই DB-তে হিট করছে! সমাধান: **Bloom Filter** + স্বল্পমেয়াদি **Null Caching**।",
          "**Three Distinct Cache Failures:**\n- **Stampede (Thundering Herd):** One hot key expires, sending 10,000 misses to the DB. Fix: **Singleflight**, atomic **Lua lock**, or **XFetch** early refresh.\n- **Avalanche:** Thousands of keys share the exact TTL and expire together (or Redis restarts). Fix: **TTL jitter**, L1+L2 hybrid caching, and stale fail-safe fallback.\n- **Penetration:** Queries for non-existent keys (`id=-1`) miss both cache and DB forever. Fix: **Bloom filter** + short-TTL **null caching**.",
        ),
        t(
          "**কোল্ড-স্টার্ট মিস শূন্য করা (`Prefetch Cache + CDC`):** `redis.io` অনুযায়ী মাস্টার/রেফারেন্স ডেটা স্টার্টআপে `HSET`/`MSET` পাইপলাইন করে প্রি-লোড করো এবং **CDC (Debezium / Kafka / Redis Streams `XADD`/`XREAD`)** দিয়ে সিঙ্ক রাখো + `SCAN` দিয়ে periodic reconciliation করো। আর পুরো বড় অবজেক্ট রাইট না করে Redis Hash (`HSET`/`HGET`) বা `JSON.SET` দিয়ে আংশিক ফিল্ড আপডেট করো।",
          "**Zero Cold-Start (`Prefetch + CDC`):** Preload reference data via pipelined `HSET`/`MSET`, stay synced via **CDC** (Debezium/Kafka/**Redis Streams `XADD`/`XREAD`**), and reconcile with non-blocking `SCAN`. Use hashes or JSON paths for partial-field updates.",
        ),
        t(
          "**অতি-গরম কি-র জন্য `CLIENT TRACKING` ও `RESP3`:** একটা Hot Key যদি একক Redis কোর স্যাচুরেট করে, তবে **Server-Assisted Client-Side Caching** অ্যাপের লোকাল RAM-এ (L1) ডেটা রাখে আর বদলালে Redis **RESP3 push** মেসেজে ইনভ্যালিডেট করে! Default মোড (per-key server tracking table) বনাম **`BCAST` + `PREFIX`** (সার্ভার RAM শূন্য!), এবং **`NOLOOP`** (নিজের রাইটে নিজেকে ইনভ্যালিডেট না করা) — তবে ২-কানেকশন `REDIRECT` রেস কন্ডিশন ঠেকাতে `\"caching-in-progress\"` প্লেসহোল্ডার ব্যবহার করতে হয় (`redis.io`)।",
          "**Hot Keys & `CLIENT TRACKING` (`RESP3`):** Cache ultra-hot keys in local app RAM (L1) and let Redis push invalidations over RESP3. Choose default tracking vs **`BCAST` + `PREFIX`** (zero server RAM) and **`NOLOOP`**—guarding the 2-connection `REDIRECT` race with a `\"caching-in-progress\"` placeholder.",
        ),
      ],
      analogy: t(
        "ফ্ল্যাশ-সেলে ১০,০০০ ক্রেতা দরজায় দাঁড়িয়ে আছে। **Stampede Defense** মানে দরজায় একজন দারোয়ান রাখা — সে **মাত্র ১ জনকে** গুদামে পাঠিয়ে দাম জেনে আনে, আর বাকি ৯,৯৯৯ জনকে সেই একই কাগজ ফটোকপি করে দিয়ে দেয়!",
        "During a flash sale, **Singleflight** puts one gatekeeper at the warehouse door: send **1 scout** to fetch the menu, then hand that exact answer to the other 9,999 callers!",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "তোমার Redis সার্ভারের RAM ১৬ GB এবং তুমি `maxmemory 12gb` + `allkeys-lru` দিয়ে রেখেছো যেন কখনোই Linux OOM killer Redis-কে না মারে। তবুও বিশাল ট্রাফিকে হঠাৎ Redis-এর মেমোরি ১৬ GB ছাড়িয়ে OOM-এ ক্র্যাশ করলো! কেন?",
        "Your 16 GB box runs Redis with `maxmemory 12gb` and `allkeys-lru`. Yet under heavy writes, Redis blows past 16 GB and gets OOM-killed! Why?",
      ),
      answer: t(
        "**Replication / AOF Buffer Feedback Loop!** `redis.io/docs/latest/develop/reference/eviction/` অনুযায়ী **replica output buffer ও AOF buffer** `maxmemory`-তে গোনা হয় না — কারণ ইভিকশন নিজেই ডিলিট কমান্ড তৈরি করে বাফার আরও বড় করে ফেলে! তাই সবসময় **`INFO memory` → `mem_not_counted_for_evict`** মনিটর করো এবং RAM-এর নিচে পর্যাপ্ত হেডরুম রাখো।",
        "**Replication / AOF buffer feedback loop!** Redis excludes replica and AOF output buffers from `maxmemory` because evictions themselves generate more writes into those buffers. Always monitor `mem_not_counted_for_evict` and keep generous RAM headroom.",
      ),
    },
    visualizerId: "api-cache-stampede",
    visualizerIntro: t(
      "**`Redis Stampede Lab`**-এ স্লাইডার দিয়ে ৫০০–১০০০ ইউজার বাড়াও এবং `No Defense` → `TTL Jitter` → `Singleflight / Lua` → `XFetch`-এর DB Queries ও P99 পার্থক্য দেখো!",
      "Drag the concurrency slider in **`Redis Stampede Lab`** below and compare `No Defense` vs `TTL Jitter` vs `Singleflight / Lua` vs `XFetch`.",
    ),
    codeExample: {
      title: t(
        "TTL Jitter + Null Cache + Singleflight + XFetch Early Refresh (Python · Go · Node.js)",
        "TTL Jitter + Null Cache + Singleflight + XFetch Early Refresh (Python · Go · Node.js)",
      ),
      description: t(
        "Stampede, Avalanche ও Penetration — তিনটি বিপর্যয় একসাথে ঠেকানোর আসল প্রোডাকশন প্যাটার্ন ৩ ভাষায় দেখো।",
        "Defend against Stampede, Avalanche, and Penetration simultaneously in Python, Go (`x/sync/singleflight`), and Node.js (TypeScript).",
      ),
      python: {
        code: `import json, math, random, time
import redis

r = redis.Redis(decode_responses=True)
NULL_SENTINEL = "__NULL__"

def with_jitter(base_ttl: int = 300) -> int:
    # Prevents Cache Avalanche (synchronized expirations)
    return base_ttl + random.randint(0, max(1, base_ttl // 5))

def get_menu_xfetch(key: str, fetch_db, base_ttl: int = 300, beta: float = 1.0):
    raw = r.get(key)
    now = time.time()
    if raw == NULL_SENTINEL:
        return None  # Negative cache blocks Penetration!

    if raw:
        entry = json.loads(raw)
        # XFetch (Probabilistic Early Expiration): -delta * beta * ln(rand) >= expiry - now
        delta = entry["compute_sec"]
        remaining = entry["expiry"] - now
        if remaining > 0 and (-delta * beta * math.log(random.random())) < remaining:
            return entry["val"]  # Fast hit; no lock needed!

    # Refresh path (in production, guard with Lua atomic lock / asyncio Future coalesce)
    t0 = time.time()
    val = fetch_db(key)
    compute_sec = max(0.005, time.time() - t0)
    if val is None:
        r.set(key, NULL_SENTINEL, ex=30)  # Short TTL for missing IDs
        return None

    ttl = with_jitter(base_ttl)
    payload = {"val": val, "compute_sec": compute_sec, "expiry": time.time() + ttl}
    r.set(key, json.dumps(payload), ex=ttl)
    return val`,
        note: t(
          "`XFetch` লক ছাড়াই এক্সপায়ার হওয়ার ঠিক আগে ১টি রিকোয়েস্টকে ব্যাকগ্রাউন্ডে রিফ্রেশ করতে পাঠায় — আর `NULL_SENTINEL` (৩০s TTL) অস্তিত্বহীন আইডি আক্রমণ থামায়।",
          "`XFetch` refreshes probabilistically before TTL hits zero (zero lock contention), while `NULL_SENTINEL` stops Cache Penetration.",
        ),
        runCmd: "python cache_xfetch.py",
      },
      go: {
        code: `package cache

import (
	"context"
	"math/rand/v2"
	"time"

	"github.com/redis/go-redis/v9"
	"golang.org/x/sync/singleflight"
)

const nullSentinel = "__NULL__"

type Service struct {
	rdb *redis.Client
	sf  singleflight.Group // Collapses 10,000 concurrent misses into 1 DB query!
}

func (s *Service) GetMenu(ctx context.Context, key string, dbFetch func(context.Context) (string, error)) (string, error) {
	if val, err := s.rdb.Get(ctx, key).Result(); err == nil {
		if val == nullSentinel {
			return "", nil // Penetration defense
		}
		return val, nil
	}

	// Singleflight: only 1 leader goroutine runs dbFetch per key in this process
	v, err, _ := s.sf.Do(key, func() (any, error) {
		val, err := dbFetch(ctx)
		if err != nil {
			return "", err
		}
		if val == "" {
			_ = s.rdb.Set(ctx, key, nullSentinel, 30*time.Second).Err()
			return "", nil
		}
		// Add 0–20% TTL jitter to avoid Avalanche
		ttl := 300*time.Second + time.Duration(rand.IntN(60))*time.Second
		_ = s.rdb.Set(ctx, key, val, ttl).Err()
		return val, nil
	})
	if err != nil {
		return "", err
	}
	return v.(string), nil
}`,
        note: t(
          "Go স্ট্যান্ডার্ড ইকোসিস্টেমের `golang.org/x/sync/singleflight` এক লাইনেই একই প্রসেসে ১০,০০০ মিসকে মাত্র ১টি DB কোয়েরিতে নামিয়ে আনে; মাল্টি-পড স্কেলে পাশে Lua atomic lock যোগ করো।",
          "`singleflight.Group` collapses in-process stampedes into 1 query; pair with Lua atomic locks or XFetch across multiple replicas.",
        ),
        runCmd: "go test ./cache/...",
      },
      typescript: {
        code: `import Redis from "ioredis";

const redis = new Redis();
const inflight = new Map<string, Promise<string | null>>();
const NULL_SENTINEL = "__NULL__";

// Atomic Lua release: ONLY delete the lock if WE still own the token!
const RELEASE_LOCK_LUA = \`
if redis.call("get", KEYS[1]) == ARGV[1] then
  return redis.call("del", KEYS[1])
else
  return 0
end\`;

export async function getMenu(key: string, fetchDb: () => Promise<string | null>) {
  const cached = await redis.get(key);
  if (cached === NULL_SENTINEL) return null; // Stop Cache Penetration
  if (cached !== null) return cached;

  // In-process request coalescing (Node.js equivalent of Go singleflight)
  const existing = inflight.get(key);
  if (existing) return existing;

  const work = (async () => {
    try {
      const val = await fetchDb();
      if (val === null) {
        await redis.set(key, NULL_SENTINEL, "EX", 30);
        return null;
      }
      const jitter = Math.floor(Math.random() * 60); // Avalanche defense
      await redis.set(key, val, "EX", 300 + jitter);
      return val;
    } finally {
      inflight.delete(key);
    }
  })();
  inflight.set(key, work);
  return work;
}
export { RELEASE_LOCK_LUA };`,
        note: t(
          "Node.js-এ `inflight` Map দিয়ে সহজেই in-process coalescing হয়; আর distributed lock কখনোই blindly `DEL` করবে না — Lua script দিয়ে owner token মিলিয়ে ছাড়তে হয়!",
          "An `inflight` Promise map gives Node.js singleflight semantics; always release distributed locks via atomic Lua token comparison.",
        ),
        runCmd: "npx tsx cache.ts",
      },
    },
    keyTakeaways: [
      { title: t("৩টি রোগ, ৩টি ওষুধ", "Match the Failure to the Cure"), detail: t("Stampede → Singleflight/XFetch/Lua; Avalanche → Jitter + Fail-Safe; Penetration → Bloom + Null Cache।", "Stampede→Singleflight/XFetch; Avalanche→Jitter; Penetration→Bloom/Null Cache.") },
      { title: t("Eviction ও Buffer ট্র্যাপ", "Watch `mem_not_counted_for_evict`"), detail: t("AOF ও Replica buffer `maxmemory`-এর বাইরে থাকে; Redis 8.6-এ `LRM` এবং 8.12-এ `BLESS NO-EVICT` আছে।", "Monitor `mem_not_counted_for_evict`; know Redis 8.6 `LRM` & 8.12 `BLESS NO-EVICT`.") },
      { title: t("Hot Keys → L1 Client-Side Caching", "Offload Hot Keys with RESP3 Tracking"), detail: t("`CLIENT TRACKING` (`BCAST` + `NOLOOP`) দিয়ে Redis CPU বাঁচাও, আর `REDIRECT` রেস প্লেসহোল্ডার দিয়ে ঠেকাও।", "Use `CLIENT TRACKING` (`BCAST`/`NOLOOP`) and guard `REDIRECT` races.") },
    ],
    tradeoffColumns: ["Python (redis-py)", "Go (go-redis · singleflight)", "Node.js (ioredis)"],
    tradeoffs: [
      { label: t("Stampede Coalescing", "Stampede Coalescing"), c: t("`asyncio.Future` ম্যাপ / Lua `EVAL`", "`asyncio.Future` map / Lua `EVAL`"), rust: t("নেটিভ `x/sync/singleflight`", "First-class `x/sync/singleflight`"), csharp: t("`inflight` Promise Map / Lua", "`inflight` Promise Map / Lua") },
      { label: t("RESP3 / Client Cache", "RESP3 / Client Cache"), c: t("`protocol=3` (redis-py 5+)", "`protocol=3` (redis-py 5+)"), rust: t("`Protocol: 3` + RESP3 push", "`Protocol: 3` + RESP3 push"), csharp: t("`ioredis` / `node-redis` RESP3", "`ioredis` / `node-redis` RESP3") },
      { label: t("Valkey কম্প্যাটিবিলিটি", "Valkey Compatibility"), c: t("ড্রপ-ইন (`redis://`)", "Drop-in (`redis://`)"), rust: t("ড্রপ-ইন (`go-redis`)", "Drop-in (`go-redis`)"), csharp: t("ড্রপ-ইন (`ioredis`)", "Drop-in (`ioredis`)") },
    ],
    quiz: [
      {
        id: "q-be-redis-1",
        question: t("অ্যাটাকার বারবার অস্তিত্বহীন আইডি (`user_id = -9999`) চেয়ে ক্যাশ বাইপাস করে ডেটাবেসে আঘাত করছে। একে কী বলে ও সমাধান কী?", "Repeatedly requesting non-existent IDs (`id=-9999`) to bypass cache and hit the DB is called what, and how do you fix it?"),
        options: [
          t("Cache Penetration → Bloom Filter + স্বল্পমেয়াদি Null Caching", "Cache Penetration → Bloom Filter + short-TTL Null Caching"),
          t("Cache Avalanche → `DEL` সব কি", "Cache Avalanche → `DEL` all keys"),
          t("TCP Slow Start", "TCP Slow Start"),
        ],
        correctIndex: 0,
        explanation: t("অস্তিত্বহীন ডেটা কখনো ক্যাশে জমা হয় না বলে প্রতিবার DB-তে যায় — Bloom Filter ও Null Sentinel দিয়ে এটি ঠেকাতে হয়।", "Bloom filters reject impossible keys immediately, and short-TTL null caching absorbs repeated lookups."),
      },
      {
        id: "q-be-redis-2",
        question: t("Redis 8.12-এ সেশনের মতো ক্রিটিক্যাল কি ইভিকশন থেকে সুরক্ষিত রাখার নতুন কমান্ড কোনটি?", "Which Redis 8.12 command pins critical keys (like sessions) so no eviction policy removes them?"),
        options: [t("`BLESS SET <key> NO-EVICT`", "`BLESS SET <key> NO-EVICT`"), t("`FLUSHALL PIN`", "`FLUSHALL PIN`"), t("`KEYS * LOCK`", "`KEYS * LOCK`")],
        correctIndex: 0,
        explanation: t("`redis.io` অনুযায়ী Redis 8.12-এর `BLESS SET <key> NO-EVICT` কি-কে সব ইভিকশন থেকে বাঁচায় (সর্বোচ্চ `1.25x maxmemory` ওভারশুট টলারেন্সসহ)।", "`BLESS SET <key> NO-EVICT` protects pinned keys across all eviction policies (up to 1.25x `maxmemory` overshoot)."),
      },
      {
        id: "q-be-redis-3",
        question: t("Redis 8.6-এ আসা `allkeys-lrm` / `volatile-lrm` (LRM) ইভিকশন পলিসি কোন সময়ের ওপর ভিত্তি করে কি মুছে ফেলে?", "What timestamp does Redis 8.6's `LRM` (Least Recently Modified) eviction policy track?"),
        options: [
          t("সর্বশেষ Read (GET) সময়", "Last read (GET) time"),
          t("সর্বশেষ Write/Modification সময় — পড়া হলেও পুরোনো আন-আপডেটেড ডেটা সরানো যায়", "Last modification/write time — ideal for evicting stale un-updated data"),
          t("ক্লায়েন্ট IP অ্যাড্রেস", "Client IP address"),
        ],
        correctIndex: 1,
        explanation: t("LRU রিডে আপডেট হয়, কিন্তু `LRM` কেবল রাইটে আপডেট হয় (`redis.io/docs/latest/develop/reference/eviction/`)।", "`LRM` updates only on writes, preventing heavily-read stale entries from clinging forever."),
      },
      {
        id: "q-be-redis-4",
        question: t("`CLIENT TRACKING ... REDIRECT` ব্যবহারে ইনভ্যালিডেশন মেসেজ `GET` উত্তরের আগেই চলে এলে কী হয় ও ফিক্স কী?", "In two-connection `CLIENT TRACKING REDIRECT`, what happens if an invalidation arrives before the stale `GET` reply?"),
        options: [
          t("ক্লায়েন্ট ভুল করে পুরোনো ডেটা ক্যাশ করে ফেলে — ফিক্স: `\"caching-in-progress\"` প্লেসহোল্ডার মুছে চেক করা", "Client caches stale data — fix with a `\"caching-in-progress\"` placeholder cleared by invalidation"),
          t("Redis নিজে রি-রাইট করে", "Redis automatically rolls back the write"),
          t("কোনো সমস্যা হয় না", "No race exists"),
        ],
        correctIndex: 0,
        explanation: t("ইনভ্যালিডেশন প্লেসহোল্ডার মুছে দিলে দেরিতে আসা `GET` রেসপন্সটা বাতিল (discard) করা হয় (`redis.io`)।", "If invalidation removes the placeholder before `GET` finishes, the client discards the stale reply."),
      },
      {
        id: "q-be-redis-5",
        question: t("XFetch (Probabilistic Early Expiration)-এর সবচেয়ে বড় সুবিধা কী?", "What is the main advantage of XFetch (probabilistic early expiration) over distributed locks?"),
        options: [
          t("এটি SQL ডেটাবেস ছাড়া চলে", "It removes the need for a database"),
          t("কোনো লক কনটেনশন ছাড়াই এক্সপায়ার হওয়ার একটু আগে ১টি রিকোয়েস্ট দিয়ে রিফ্রেশ করে এবং বাকিরা তাৎক্ষণিক উত্তর পায়", "Lock-free early refresh by ~1 caller while concurrent readers get instant cached responses"),
          t("এটি নেটওয়ার্ক ব্যান্ডউইথ ০ করে", "It reduces network bandwidth to zero"),
        ],
        correctIndex: 1,
        explanation: t("ফর্মুলা `-delta * beta * ln(rand) >= expiry - now` দিয়ে এক্সপায়ারের কাছাকাছি সময়ে প্রবাবিলিস্টিকভাবে ১টি রিকোয়েস্ট রিফ্রেশ করে।", "As TTL nears zero, probability grows smoothly so ~1 request recomputes early with zero lock blocking."),
      },
    ],
    furtherReading: [
      { title: "System Design Interview (Alex Xu)", author: "Alex Xu", section: t("Ch 4 (pp. 66, 70) Redis Race Conditions & Ch 6 (p. 109) KV Stores", "Ch 4 (pp. 66, 70) Redis Race Conditions & Ch 6 (p. 109) KV Stores") },
      { title: "OSTEP & APUE 3e (Thundering Herd)", author: "Arpaci-Dusseau / Stevens", section: t("OSTEP 34 (pp. 9, 12) & APUE 3e (p. 961) — Thundering Herd", "OSTEP 34 (pp. 9, 12) & APUE 3e (p. 961) — Thundering Herd") },
      { title: "Redis Cache-Aside & Prefetch Cache", author: "Redis Docs", section: t("Lua EVAL stampede mitigation, CDC Prefetch & Hybrid L1+L2", "Lua EVAL stampede mitigation, CDC Prefetch & Hybrid L1+L2"), isFree: true, url: "https://redis.io/docs/latest/develop/use-cases/cache-aside/" },
      { title: "Redis Eviction & Client-Side Caching", author: "Redis Docs", section: t("LFU Morris counter, `mem_not_counted_for_evict`, Redis 8.6 LRM, 8.12 BLESS & `CLIENT TRACKING`", "LFU Morris counter, `mem_not_counted_for_evict`, Redis 8.6 LRM, 8.12 BLESS & `CLIENT TRACKING`"), isFree: true, url: "https://redis.io/docs/latest/develop/reference/eviction/" },
    ],
    deepChapter: {
      primer: {
        title: t("প্রাথমিক পরিভাষা (Cache Basics)", "Pre-Flight Primer (Cache Basics)"),
        intro: t("ক্যাশিংয়ে ঢোকার আগে ৪টি মূল টার্ম:", "Four essentials before writing Redis code:"),
        terms: [
          { term: "TTL & Jitter", meaning: t("ডেটা কতক্ষণ ক্যাশে থাকবে + এলোমেলো কয়েক সেকেন্ড যোগ করে একসাথে এক্সপায়ার ঠেকানো।", "Expiry duration plus random offset preventing mass expiration.") },
          { term: "Stampede / Avalanche / Penetration", meaning: t("১টি হট কি মিস / অনেক কি একসাথে মিস / অস্তিত্বহীন কি মিস।", "One hot key / many keys together / non-existent keys missing DB.") },
          { term: "Singleflight", meaning: t("একই মুহূর্তের ১০,০০০ মিসকে ১টি DB কল করে সবার মাঝে ফলাফল ভাগ করা।", "Coalescing concurrent misses for the same key into 1 backend fetch.") },
          { term: "Valkey", meaning: t("Redis-এর ওপেন-সোর্স, RESP3-কম্প্যাটিবল কমিউনিটি ফর্ক/বিকল্প।", "Open-source, Linux Foundation community drop-in alternative to Redis.") },
        ],
      },
      naiveExample: {
        heading: t("সাধারণ ভুল চেষ্টা: Fixed TTL + কোনো Lock/Singleflight নেই + অন্ধ `DEL`", "Naive Attempt: Fixed TTL, No Coalescing & Blind Lock `DEL`"),
        intro: t("সবচেয়ে পরিচিত প্রোডাকশন বিপর্যয়ী ক্যাশ কোড:", "A flash-sale disaster waiting to happen:"),
        lang: "python",
        code: `def get_menu(key):
    data = redis.get(key)
    if data:
        return data
    # Bug 1: 10,000 callers miss simultaneously -> DB Stampede!
    # Bug 2: None (not found) isn't cached -> Penetration!
    data = db.query("SELECT * FROM menu WHERE id=%s", key)
    if data:
        # Bug 3: Fixed 300s TTL for every item -> Avalanche!
        redis.set(key, data, ex=300)
    return data`,
        output: `00:05:00.001 -> 9,842 concurrent SELECTs -> Postgres 100% CPU -> 504 Timeout!`,
        whyItFailed: [
          t("কোনো Singleflight/Lua Lock/XFetch না থাকায় DB সরাসরি Stampede-এ ধসে পড়বে।", "Zero stampede protection lets thousands of misses pile onto Postgres."),
          t("Fixed TTL-এ সব আইটেম একসাথে এক্সপায়ার হয় (`Avalanche`)।", "Identical TTLs synchronize expirations across the keyspace."),
          t("`None` ক্যাশ না করায় ভুয়া ID রিকোয়েস্ট প্রতিবারই DB-তে হিট করে (`Penetration`)।", "Uncached misses let bogus IDs bypass Redis indefinitely."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১ (`L3–L4`): Cache-Aside + Jitter + Null Sentinel", "Step 1 (`L3–L4`): Cache-Aside, Jitter & Null Sentinel"),
          explain: t("TTL-এ `random(0..60)` যোগ করো এবং `None`-কে ৩০ সেকেন্ডের জন্য `__NULL__` হিসেবে সেভ করো।", "Add random TTL jitter and cache empty misses briefly."),
          lang: "python",
          code: `redis.set(key, val if val else "__NULL__", ex=(300 + random.randint(0, 60)) if val else 30)`,
          output: `Avalanche & Penetration neutralized immediately!`,
          breakdown: [t("হাজারো কি আলাদা আলাদা সময়ে এক্সপায়ার হয় এবং অস্তিত্বহীন আইডি ক্যাশেই থেমে যায়।", "Expirations spread evenly and invalid IDs stop hitting SQL.")],
        },
        {
          stepTitle: t("ধাপ ২ (`L5 Senior`): Lua `EVAL` দিয়ে Atomic Lock", "Step 2 (`L5 Senior`): Atomic Stampede Lock via Lua `EVAL`"),
          explain: t("একটি সিঙ্গেল-স্টেপ `SET lock token NX PX 5000` নিয়ে ১ জনকে DB-তে পাঠাও, এবং ছাড়ার সময় Lua দিয়ে নিজের token মিলিয়ে `DEL` করো।", "Acquire with `SET NX PX` and release safely via Lua compare-and-delete."),
          lang: "go",
          code: `ok, _ := rdb.SetNX(ctx, "lock:"+key, token, 5*time.Second).Result()
// Release MUST compare token atomically in Lua so you don't delete someone else's lock!`,
          output: `Only 1 replica refreshes; zero stale-lock deletions!`,
          breakdown: [t("অন্য নোড লকটি নিয়ে ফেললে অন্ধ `DEL` করলে সেটি ভেঙে যেত — Lua তা অসম্ভব করে।", "Token-checked Lua release prevents accidentally unlocking another worker.")],
        },
        {
          stepTitle: t("ধাপ ৩ (`L6 Staff`): `CLIENT TRACKING` (`BCAST` + `NOLOOP`)", "Step 3 (`L6 Staff`): `CLIENT TRACKING` (`BCAST` + `NOLOOP`)"),
          explain: t("অতি-জনপ্রিয় রেফারেন্স ডেটা লোকাল RAM-এ (L1) রাখো ও Redis `BCAST` দিয়ে শুধু prefix-ভিত্তিক invalidation নাও।", "Pin ultra-hot keys in L1 RAM using RESP3 `BCAST` + `PREFIX` invalidation."),
          lang: "typescript",
          code: `// RESP3 connection:
await sub.call("CLIENT", "TRACKING", "ON", "BCAST", "PREFIX", "menu:");
// On invalidation push message -> delete key from local L1 Map!`,
          output: `99.9% of hot-key reads served from local RAM in ~50 nanoseconds!`,
          breakdown: [t("`BCAST` মোডে Redis-এ কোনো per-key tracking table রাখতে হয় না — বিশাল RAM বাঁচে।", "`BCAST` trades minor prefix matching for zero server-side tracking table RAM.")],
        },
      ],
      traps: [
        {
          title: t("অন্ধভাবে `DEL lock_key` দিয়ে অন্যের লক মুছে ফেলা!", "Blind `DEL lock_key` Deleting Another Worker's Lock"),
          severity: "crash",
          lang: "typescript",
          incorrectCode: `await redis.set("lock:order", "1", "NX", "PX", 2000);
await slowDbWork(); // took 3.5s! Lock already expired & Worker B took it!
await redis.del("lock:order"); // BUG: deletes Worker B's valid lock!`,
          errorOutput: `Mutual exclusion broken -> TWO workers mutate the same row!`,
          correctCode: `const token = crypto.randomUUID();
await redis.set("lock:order", token, "NX", "PX", 5000);
// Release ONLY via Lua comparing ARGV[1] == redis.call("get", KEYS[1])!`,
          explanation: t("একইভাবে দীর্ঘ GC pause-এ লক নিরাপদ রাখতে ডিস্ট্রিবিউটেড লকের সাথে স্টোরেজে **Fencing Token** রাখো।", "Always compare-and-delete via Lua, and enforce Fencing Tokens at the storage layer."),
        },
        {
          title: t("`KEYS *` বা বড় `HGETALL` প্রোডাকশনে চালানো", "Blocking Redis's Single Thread with `KEYS *`"),
          severity: "perf",
          lang: "python",
          incorrectCode: `all_menu_keys = redis.keys("menu:*")  # O(N) stops THE ENTIRE Redis event loop!`,
          errorOutput: `Redis frozen for 1.8s -> every microservice times out simultaneously!`,
          correctCode: `for k in redis.scan_iter("menu:*", count=500):  # Non-blocking cursor scan
    ...`,
          explanation: t("Redis সিঙ্গেল-থ্রেডেড কমান্ড এক্সিকিউট করে — একটি `KEYS *` পুরো ক্লাস্টার স্তব্ধ করে দিতে পারে।", "Never run `KEYS *` in prod; use incremental `SCAN` with bounded `COUNT`."),
        },
      ],
      advancedDive: {
        heading: t("সিনিয়র → স্টাফ → প্রিন্সিপাল → Fellow (`L5–L9+`)", "Senior → Staff → Principal → Fellow (`L5–L9+`)"),
        intro: t("`redis.io` (Redis 8.6 / 8.12 পর্যন্ত) ও প্রোডাকশন স্কেলের গভীরতম কৌশল:", "Deep Redis internals and 2025/2026 platform additions:"),
        blocks: [
          { title: t("`L5 Senior` · Approximated LRU, LFU Morris Counter ও `INFO stats`", "`L5 Senior` · LFU Morris Counter & Cache Diagnostics"), body: t("Redis আসল LRU নয়, **`maxmemory-samples`** দিয়ে approximated LRU চালায়। আর LFU-তে **Morris probabilistic counter** ব্যবহৃত হয় (`lfu-log-factor` ও `lfu-decay-time` টিউন করতে হয়)। `INFO stats`-এ `keyspace_hits`, `keyspace_misses` (মনে রাখো `EXISTS` মিসও এতে গোনা হয়!), `evicted_keys`, এবং `current_eviction_exceeded_time` নিয়মিত দেখো।", "Tune `maxmemory-samples` for approximated LRU, `lfu-log-factor`/`lfu-decay-time` for Morris LFU counters, and alert on `current_eviction_exceeded_time` & `evicted_keys`.") },
          { title: t("`L6 Staff` · Redlock বনাম Single-Leader ও Hybrid L1+L2", "`L6 Staff` · Redlock Assumptions & Hybrid L1+L2"), body: t("Async replication-এ সাধারণ failover লক দুই ক্লায়েন্টকে একসাথে লক দিতে পারে; **Redlock** ক্লিয়ার timing/clock assumption মানে (`redis.io/docs/latest/develop/clients/patterns/distributed-locks/`)। আর বাস্তবে **L1 In-Memory + L2 Redis + Fail-Safe stale fallback** (যেমন FusionCache প্যাটার্ন) সবচেয়ে স্থিতিশীল।", "Understand Redlock's timing assumptions vs fencing tokens (`DDIA Ch 8`) and deploy hybrid L1+L2 caches with fail-safe stale fallback.") },
          { title: t("`L7 Principal` · Prefetch/CDC, Redis 8.6 `LRM` ও 8.12 `BLESS`", "`L7 Principal` · Prefetch/CDC, Redis 8.6 `LRM` & 8.12 `BLESS`"), body: t("Redis 8.6-এ আসা **`allkeys-lrm` / `volatile-lrm`** শুধু *write* সময় দেখে পুরোনো আন-আপডেটেড ডেটা সরায়; আর **Redis 8.12-এর `BLESS SET <key> NO-EVICT`** সেশনের মতো ক্রিটিক্যাল কি ইভিকশন থেকে পিন করে (`1.25× maxmemory` পর্যন্ত সেফটি টলারেন্স)। পাশাপাশি Redis Cluster হট-কি শার্ডিং ও **Valkey** মাইগ্রেশন কৌশল রাখো।", "Adopt Redis 8.6 `LRM` for write-age eviction, Redis 8.12 `BLESS NO-EVICT` for critical keys (`blessed_keys`), and evaluate Valkey for open-source parity.") },
          { title: t("`L8–L9+ Fellow` · Single-Threaded Event Loop, `io_uring` ও Semantic Cache", "`L8–L9+ Fellow` · Event Loop Internals & Semantic Caching"), body: t("Redis কীভাবে একটি ইভেন্ট-লুপ থ্রেড + I/O threads দিয়ে লাখো RPS দেয় এবং আধুনিক LLM ওয়ার্কলোডে এম্বেডিং সিমিলারিটি দিয়ে **Semantic Cache** (`redis.io/docs/latest/develop/use-cases/`) কীভাবে কস্ট ও ল্যাটেন্সি কমায় তা বোঝা হলো টপ-লেভেল দক্ষতা।", "Master single-threaded execution vs threaded I/O, XFetch math, and modern LLM **Semantic Caching** by embedding similarity.") },
        ],
        checklist: [
          t("সব TTL-এ random Jitter এবং অস্তিত্বহীন আইডিতে Null/Bloom আছে কি?", "Jitter on all TTLs plus Bloom/Null caching for misses?"),
          t("Stampede-এ `Singleflight`, Lua lock বা `XFetch` চালু আছে কি?", "Stampede guarded by Singleflight, Lua lock, or XFetch?"),
          t("`mem_not_counted_for_evict` ও `current_eviction_exceeded_time` মনিটর হচ্ছে কি?", "Monitoring `mem_not_counted_for_evict` & eviction time?"),
          t("কোথাও প্রোডাকশনে `KEYS *` বা token-হীন লক `DEL` নেই তো?", "Zero `KEYS *` scans and zero unguarded lock `DEL`?"),
        ],
      },
      practicePrompt: {
        title: t("মিনি চ্যালেঞ্জ: Safe TTL Jitter + Null Guard", "Mini Challenge: Safe TTL Jitter Helper"),
        prompt: t("একটি ফাংশন লেখো যা `base_ttl` থেকে `±15%` Jitter দিয়ে নতুন TTL দেয় (সর্বনিম্ন `10s`) এবং `None`/খালি রেসপন্স পেলে `30s` Null Sentinel সেট করে।", "Write a helper returning `baseTtl ± 15%` (min 10s) and caching null values for 30s."),
        hint: t("`Math.floor((Math.random() * 0.3 - 0.15) * baseTtl)` ব্যবহার করো।", "Clamp the jittered result with `Math.max(10, ...)`."),
        lang: "typescript",
        sampleSolution: `export function jitteredTtl(baseTtl: number, isNull: boolean): number {
  if (isNull) return 30;
  const delta = Math.floor((Math.random() * 0.3 - 0.15) * baseTtl);
  return Math.max(10, baseTtl + delta);
}`,
      },
      nextBridge: {
        text: t("গতি ও নিরাপত্তা দুটোই পেলে! এখন শেষ প্রশ্ন: **রাত ৩টায় যখন ১% রিকোয়েস্ট হঠাৎ ৫ সেকেন্ড নিচ্ছে, তখন দোষী লাইনটা ১ মিনিটে ধরবে কীভাবে?**", "Now you have speed and security. Final piece: **At 3 AM, 1% of orders take 5 seconds—how do you pinpoint the exact line of code in 60 seconds?**"),
        nextSlug: "backend-opentelemetry-structured-logs",
        nextTitle: t("OpenTelemetry, Profiles ও Structured Logs", "OpenTelemetry, Profiles & Structured Logs"),
      },
    },
  },

  // =========================================================================
  // LESSON 4: backend-opentelemetry-structured-logs
  // =========================================================================
  {
    slug: "backend-opentelemetry-structured-logs",
    stageId: 9,
    order: 904,
    codeMode: "polyglot-backend",
    title: t(
      "১ মিনিটে রুট-কজ: OpenTelemetry (Logs/Metrics/Traces/Profiles), W3C TraceContext, Baggage Security ও SLO",
      "Observability Mastery: OpenTelemetry, 4th Signal (Profiles), Baggage Security, Sampling & SLOs — Zero to Fellow",
    ),
    shortTitle: t("OpenTelemetry & Logging", "OpenTelemetry & Logging"),
    summary: t(
      "পেছনে ৫টি সার্ভিস থাকলে “অর্ডার এরর দিলো!” বললে দোষী সার্ভিস ধরবে কীভাবে? শূন্য থেকে **JSON Structured Logging**, **Logs/Metrics/Traces + ৪র্থ সিগন্যাল `Profiles` (On-CPU, Off-CPU, Heap, Alloc + eBPF)**, **W3C `traceparent`**, **Exemplars**, **Baggage Security ও High-Cardinality ট্র্যাপ**, **Two-Stage Hybrid Sampling**, **Semantic Conventions v1/v2**, ও **Google SRE Burn-Rate Alerting**।",
      "When an order fails across 5 microservices, how do you find the culprit in 60 seconds? Master **JSON structured logs**, **Logs/Metrics/Traces + the 4th signal `Profiles` (eBPF)**, **W3C `traceparent`**, **Exemplars**, **Baggage security**, **high-cardinality traps**, **Head/Tail hybrid sampling**, **Semantic Conventions v1/v2**, and **SRE burn-rate alerting** in Python, Go & Node.js.",
    ),
    readMinutes: 30,
    difficulty: "Advanced",
    prerequisites: ["backend-redis-caching-stampede"],
    whyItMatters: t(
      "“আমার মেশিনে তো চলে!” — প্রোডাকশনে এই অজুহাত খাটে না। এলোমেলো `print(\"error\")` দিয়ে মাইক্রোসার্ভিস ডিবাগ করা অন্ধকারে সুই খোঁজার মতো; আবার অসতর্ক **Baggage** বা **`user_id` মেট্রিক লেবেল** দিয়ে ভুল অবজারভেবিলিটি বসালে মনিটরিং বিল ও মেমোরি রাতারাতি ১০০ গুণ হয়ে Prometheus ক্র্যাশ করে!",
      "Unstructured `print(\"err\")` fails catastrophically across distributed services, while careless telemetry—like putting `user_id` in metric labels or forwarding untrusted Baggage—explodes observability bills and crashes Prometheus overnight.",
    ),
    mentalModel: {
      heading: t(
        "কুরিয়ার পার্সেলের ট্র্যাকিং আইডি + ৪টি ডায়াগনস্টিক সেন্সর!",
        "Courier Tracking Number + Four Observability Signals",
      ),
      paragraphs: [
        t(
          "**`L0–L2` Absolute Zero:** ধরো তোমার Foodpanda অর্ডার ৫টা জায়গা ঘুরে ব্যর্থ হলো (`Gateway → Order → Redis → Payment → SMS`)। এলোমেলো ডায়েরি (`console.log(\"failed\")`) না লিখে যদি প্রতিটি রিকোয়েস্টের গায়ে একটি **ইউনিক ট্র্যাকিং নম্বর (`trace_id`)** লাগিয়ে দেওয়া হয়, তবে এক সার্চেই দেখা যায় ঠিক **Payment সার্ভিসে ৩৪২ms আটকে ছিল!**",
          "**`L0–L2` Absolute Zero:** Stamp every request with a single **tracking number (`trace_id`)** as it hops through `Gateway → Order → Redis → Payment → SMS`. One query immediately shows where those 342ms vanished.",
        ),
        t(
          "**OpenTelemetry-র ৪টি মূল সিগন্যাল (`opentelemetry.io` 2026):**\n1. **Structured Logs (JSON):** নির্দিষ্ট মুহূর্তের ঘটনা (`{level, trace_id, order_id, error}`) — PII মাস্ক করে!\n2. **Metrics (Counter/Gauge/Histogram):** সময়ের সাথে সংখ্যার গ্রাফ (*P99 latency কত? Error rate কত?*) — **Exemplars** দিয়ে গ্রাফের স্পাইকে ক্লিক করেই সরাসরি `trace_id`-তে যাওয়া যায়!\n3. **Traces (Spans):** একটি রিকোয়েস্টের পূর্ণ যাত্রা, সংযুক্ত থাকে **W3C `traceparent`** (`00-<trace_id>-<parent_id>-<flags>`) হেডারে।\n4. **Profiles (৪র্থ সিগন্যাল — Alpha, ২০২৬):** *“কোন ফাংশন বা লক CPU/RAM খাচ্ছে?”* — **On-CPU, Off-CPU, Heap, Allocations** প্রোফাইল **eBPF** দিয়ে জিরো-কোড মডিফিকেশনে ক্যাপচার করে `trace_id`-র সাথে যুক্ত করা যায় (Log/Metric/Trace → Profile)!",
          "**Four OTel Signals (`opentelemetry.io` 2026):**\n1. **Structured Logs (JSON):** Discrete events carrying `trace_id`/`span_id` (PII redacted).\n2. **Metrics:** Pre-aggregated counts/gauges/histograms—linked to slow traces via **Exemplars**.\n3. **Traces:** Hierarchical spans linked by **W3C `traceparent`** (`version-trace_id-parent_id-flags`).\n4. **Profiles (4th Signal, Alpha 2026):** Answers *which code burns CPU, blocks on locks (Off-CPU), or allocates heap*—bi-directionally correlated with `trace_id` via zero-code **eBPF**!",
        ),
        t(
          "**গোপন বিপদ — `Baggage` ও High-Cardinality বিস্ফোরণ:** OTel **Baggage** অটোমেটিক HTTP হেডারে পরের সব সার্ভিসে (এমনকি **থার্ড-পার্টি API পর্যন্ত!**) চলে যায় এবং এর কোনো বিল্ট-ইন ইন্টিগ্রিটি চেক নেই। তাই কখনোই এতে সিক্রেট রাখবে না, এক্সটারনাল গেটওয়েতে স্ট্রিপ করবে, authz-এ ব্যবহার করবে না, এবং allowlist (`Baggage Span Processor`) ছাড়া attribute-এ কপি করবে না — নইলে অ্যাটাকার হাজার হাজার র‍্যান্ডম ভ্যালু পাঠিয়ে তোমার **Cardinality** বিস্ফোরণ ঘটাবে!",
          "**Hidden Trap — `Baggage` Security:** Baggage propagates blindly—even to third-party APIs—with no integrity checks. Never store secrets in Baggage, strip it at outbound gateways, never trust it for authz, and **allowlist keys** before copying to span attributes (`opentelemetry.io/docs/concepts/signals/baggage/`).",
        ),
        t(
          "**Sampling ও খরচ নিয়ন্ত্রণ:** `opentelemetry.io` পরিভাষা অনুযায়ী **\"Sampled\" মানে export করা**, আর **\"Not sampled\" মানে drop করা**। সব ট্রাফিক সেভ করা অসম্ভব ব্যয়বহুল — তাই বিশাল ভলিউমে **Head Sampling** (Consistent Probability Sampling) দিয়ে পাইপলাইন বাঁচিয়ে, ডাউনস্ট্রিমে **Tail Sampling** (সব error ও slow trace ১০০% রেখে সুস্থ রিকোয়েস্ট ৫% রাখা) চালাও — এটাই **Two-Stage Hybrid Pipeline**।",
          "**Sampling Economics:** Remember OTel terminology: *Sampled = exported*, *Not sampled = dropped*. Pair low-cost **Head Sampling** (Consistent Probability Sampling) at massive volume with stateful **Tail Sampling** downstream (keep 100% errors & slow traces, drop healthy noise) in a **Two-Stage Hybrid Pipeline**.",
        ),
      ],
      analogy: t(
        "অসুস্থ রোগী এলে ডাক্তার যেমন ৪টা জিনিস দেখেন — **ডায়েরি (Logs)**, **জ্বর/পালস গ্রাফ (Metrics)**, **হাসপাতালের পুরো রুট-হিস্ট্রি (Traces)**, আর **X-Ray/MRI ভেতরের কোন অঙ্গ কাজ করছে না (Profiles)** — OpenTelemetry ঠিক সেভাবেই সার্ভারের রোগ ধরে!",
        "Diagnosing a server is like diagnosing a patient: **Logs** (symptom notes), **Metrics** (heart-rate chart), **Traces** (visit timeline), and **Profiles** (MRI pinpointing the exact slow function).",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একজন ইঞ্জিনিয়ার ড্যাশবোর্ডে ইউজার অনুযায়ী ল্যাটেন্সি দেখতে Prometheus হিস্টোগ্রাম মেট্রিকে `user_id` লেবেল যোগ করলো (`http_duration{user_id=\"u_99123\"}`)। ১ ঘণ্টার মধ্যেই পুরো মনিটরিং সার্ভার OOM-এ ক্র্যাশ করলো! কেন?",
        "An engineer adds `user_id` as a label on a Prometheus latency histogram (`http_duration{user_id=\"u_99123\"}`) to debug slow users. Within an hour the metrics server OOM-crashes! Why?",
      ),
      answer: t(
        "**High-Cardinality Explosion!** মেট্রিক ডাটাবেসে প্রতিটি ইউনিক লেবেল কম্বিনেশনের জন্য আলাদা টাইম-সিরিজ তৈরি হয়। ১০ লক্ষ ইউজার × ১০টি হিস্টোগ্রাম বাকেট = কোটি কোটি টাইম-সিরিজ → সরাসরি OOM! **`user_id`/`order_id` কখনো মেট্রিক লেবেলে দেবে না** — সেগুলো **Traces (Span Attribute)** ও **Structured Logs**-এ রাখো!",
        "**High-cardinality explosion!** Each unique label combination creates a brand-new time series in RAM (1M users × histogram buckets = instant OOM). Keep unbounded IDs (`user_id`, `order_id`, `request_id`) strictly in **Logs & Traces**, NEVER metric labels!",
      ),
    },
    visualizerId: "auth-trace-flow",
    visualizerIntro: t(
      "**`OTel Trace + Profiles + Baggage`** ট্যাবে ক্লিক করে `POST /orders`-এর ওয়াটারফল স্প্যান, `eBPF Profiles` এবং **Unsafe Baggage** বনাম **Allowlist Guard** পরীক্ষা করো।",
      "Switch to **`OTel Trace + Profiles + Baggage`** below to inspect the `traceparent` waterfall, click the eBPF Profile culprit span, and test **Baggage Allowlist** hardening.",
    ),
    codeExample: {
      title: t(
        "Structured JSON Logging + OTel Trace Correlation + Safe Span Attributes (Python · Go · Node.js)",
        "Structured JSON Logging + OTel Trace Correlation + Safe Span Attributes (Python · Go · Node.js)",
      ),
      description: t(
        "প্রতিটি লগ লাইনে স্বয়ংক্রিয়ভাবে `trace_id`/`span_id` যুক্ত করা, OpenTelemetry Semantic Conventions মেনে স্প্যান তৈরি এবং PII/high-cardinality ডেটা নিরাপদে হ্যান্ডেল করা — ৩ ভাষায়।",
        "Auto-correlate JSON structured logs with `trace_id`/`span_id`, emit Semantic Convention spans, and protect metrics from cardinality blowups in Python, Go & Node.js.",
      ),
      python: {
        code: `import logging, json
from opentelemetry import trace, baggage

tracer = trace.get_tracer("order-service")

def log_json(level: str, msg: str, **fields):
    span_ctx = trace.get_current_span().get_span_context()
    record = {
        "level": level,
        "msg": msg,
        "trace_id": format(span_ctx.trace_id, "032x") if span_ctx.is_valid else None,
        "span_id": format(span_ctx.span_id, "016x") if span_ctx.is_valid else None,
        **fields,  # Never dump raw passwords/tokens/card numbers!
    }
    print(json.dumps(record))

def place_order(order_id: str, item_count: int):
    # Semantic Conventions: low-cardinality route & bounded attrs
    with tracer.start_as_current_span("order.create") as span:
        # Allowlist baggage keys ONLY (never copy arbitrary external keys!)
        tier = baggage.get_baggage("tenant_tier")
        if tier in {"free", "pro", "enterprise"}:
            span.set_attribute("tenant.tier", tier)
        span.set_attribute("app.order.id", order_id)  # OK in TRACES, NEVER in metrics!
        span.set_attribute("app.item.count", item_count)
        log_json("INFO", "order_confirmed", order_id=order_id, item_count=item_count)`,
        note: t(
          "`order_id` ট্রেস স্প্যান ও JSON লগে নিরাপদ — কিন্তু কখনোই Prometheus মেট্রিক লেবেলে দেবে না! আর `baggage.get_baggage(\"tenant_tier\")` কেবল allowlist মিললেই কপি করো।",
          "`order_id` belongs in traces & JSON logs (never metric labels!). Validate allowlisted baggage values strictly before copying onto spans.",
        ),
        runCmd: "python otel_demo.py",
      },
      go: {
        code: `package obs

import (
	"context"
	"log/slog"
	"os"

	"go.opentelemetry.io/otel"
	"go.opentelemetry.io/otel/attribute"
	"go.opentelemetry.io/otel/baggage"
	"go.opentelemetry.io/otel/trace"
)

var (
	logger = slog.New(slog.NewJSONHandler(os.Stdout, nil))
	tracer = otel.Tracer("order-service")
)

var allowedTiers = map[string]bool{"free": true, "pro": true, "enterprise": true}

func CreateOrder(ctx context.Context, orderID string, items int) {
	ctx, span := tracer.Start(ctx, "order.create")
	defer span.End()

	// Allowlist baggage keys to block untrusted cardinality injection
	if tier := baggage.FromContext(ctx).Member("tenant_tier").Value(); allowedTiers[tier] {
		span.SetAttributes(attribute.String("tenant.tier", tier))
	}
	span.SetAttributes(
		attribute.String("app.order.id", orderID),
		attribute.Int("app.item.count", items),
	)

	sc := trace.SpanContextFromContext(ctx)
	logger.InfoContext(ctx, "order_confirmed",
		"trace_id", sc.TraceID().String(),
		"span_id", sc.SpanID().String(),
		"order_id", orderID,
		"items", items,
	)
}`,
        note: t(
          "Go 1.21+-এর বিল্ট-ইন `log/slog` JSON হ্যান্ডলার জিরো-ডিপেন্ডেন্সিতে সুপার-ফাস্ট structured logging দেয় — `trace_id`/`span_id` জুড়ে দিলেই Logs ↔ Traces লিংক হয়ে যায়।",
          "Go's stdlib `log/slog` JSONHandler emits ultra-fast structured logs natively correlated with OTel `TraceID` and `SpanID`.",
        ),
        runCmd: "go test ./obs/...",
      },
      typescript: {
        code: `import pino from "pino";
import { trace, baggage, context } from "@opentelemetry/api";

const logger = pino({
  // Automatically scrub sensitive keys before serialization!
  redact: ["req.headers.authorization", "req.headers.cookie", "password", "cardNumber"],
});
const tracer = trace.getTracer("order-service");
const ALLOWED_TIERS = new Set(["free", "pro", "enterprise"]);

export function createOrder(orderId: string, itemCount: number) {
  return tracer.startActiveSpan("order.create", (span) => {
    try {
      const tier = baggage.getBaggage(context.active())?.getEntry("tenant_tier")?.value;
      if (tier && ALLOWED_TIERS.has(tier)) {
        span.setAttribute("tenant.tier", tier);
      }
      span.setAttribute("app.order.id", orderId);
      const sc = span.spanContext();
      logger.info({
        trace_id: sc.traceId,
        span_id: sc.spanId,
        order_id: orderId,
        item_count: itemCount,
      }, "order_confirmed");
    } finally {
      span.end();
    }
  });
}`,
        note: t(
          "Node.js-এ `pino`-র `redact` অপশন দিয়ে পাসওয়ার্ড, কুকি ও Authorization হেডার লগে যাওয়ার আগেই অটোমেটিক মাস্ক করে দাও।",
          "`pino`'s `redact` option strips secrets before log bytes ever hit stdout or collectors.",
        ),
        runCmd: "npx tsx obs.ts",
      },
    },
    keyTakeaways: [
      { title: t("Logs + Metrics + Traces + Profiles", "Four Correlated Signals"), detail: t("OTel ২০২৬-এ **`Profiles`** (On-CPU/Off-CPU/Heap + eBPF) হলো ৪র্থ সিগন্যাল — `trace_id` দিয়ে সবার সাথে যুক্ত।", "Link JSON logs, low-cardinality metrics (with Exemplars), W3C traces, and eBPF `Profiles`.") },
      { title: t("Baggage অবিশ্বাসী ও Public!", "Treat Baggage as Untrusted Public Input"), detail: t("গোপন তথ্য রাখো না, আউটবাউন্ড গেটওয়েতে স্ট্রিপ করো, authz-এ নিষিদ্ধ এবং allowlist ছাড়া attribute-এ কপি কোরো না।", "No secrets, strip externally, never authz, and strictly allowlist keys before copying to spans.") },
      { title: t("Two-Stage Hybrid Sampling", "Control Cost with Hybrid Sampling"), detail: t("বিশাল ট্রাফিকে Head Sampling (Consistent Probability) + ডাউনস্ট্রিমে Tail Sampling (100% errors & slow)।", "Protect collectors with Head sampling and keep 100% errors/tail latency via Tail sampling.") },
    ],
    tradeoffColumns: ["Python (structlog · OTel)", "Go (slog · OTel SDK)", "Node.js (pino · OTel)"],
    tradeoffs: [
      { label: t("Structured Logger", "Structured Logger"), c: t("`structlog` / JSON formatter", "`structlog` / JSON formatter"), rust: t("Stdlib `log/slog` JSONHandler", "Stdlib `log/slog` JSONHandler"), csharp: t("`pino` (redact + ultra-fast)", "`pino` (redact + ultra-fast)") },
      { label: t("Zero-Code eBPF", "Zero-Code eBPF"), c: t("OTel eBPF profiler / Pyroscope", "OTel eBPF profiler / Pyroscope"), rust: t("OTel eBPF / Go pprof + trace links", "OTel eBPF / Go pprof + trace links"), csharp: t("OTel auto-instrumentation + eBPF", "OTel auto-instrumentation + eBPF") },
      { label: t("প্রধান ফাঁদ", "Top Pitfall"), c: t("Sync log flush / blocking I/O", "Sync log flush / blocking I/O"), rust: t("`ctx` পাস করতে ভুলে ট্রেস ভেঙে যাওয়া", "Dropping `ctx` breaks traceparent chain"), csharp: t("লগে raw `req.headers` (cookie/JWT) ডাম্প", "Dumping raw `req.headers` with tokens") },
    ],
    quiz: [
      {
        id: "q-be-otel-1",
        question: t("OpenTelemetry-র ৪র্থ সিগন্যাল (Alpha, ২০২৬) হিসেবে কোনটি `On-CPU`, `Off-CPU`, `Heap` ও `Allocations` ধরে?", "Which emerging 4th OpenTelemetry signal captures On-CPU, Off-CPU, Heap & Allocations linked to `trace_id`?"),
        options: [t("Profiles (Continuous Profiling)", "Profiles (Continuous Profiling)"), t("DNS Zone Files", "DNS Zone Files"), t("CORS Preflight", "CORS Preflight")],
        correctIndex: 0,
        explanation: t("`opentelemetry.io/docs/concepts/signals/profiles/` অনুযায়ী Profiles সিগন্যাল দেখায় ঠিক কোন ফাংশন বা লক রিসোর্স খাচ্ছে, এবং eBPF দিয়ে জিরো-কোড সংগ্রহ করা যায়।", "Profiles correlate code-level resource hotspots bi-directionally with logs, metrics & traces via eBPF."),
      },
      {
        id: "q-be-otel-2",
        question: t("OpenTelemetry **Baggage** সম্পর্কে কোন বক্তব্যটি সঠিক ও নিরাপদ?", "Which statement about OpenTelemetry **Baggage** is accurate and safe?"),
        options: [
          t("JWT-এর মতো ডিজিটাল সিগনেচারে সুরক্ষিত তাই authz-এ ব্যবহার নিরাপদ", "It is cryptographically signed and safe for authz"),
          t("এর কোনো ইন্টিগ্রিটি চেক নেই এবং থার্ড-পার্টি API-তেও যেতে পারে — তাই allowlist ও outbound strip বাধ্যতামূলক", "It lacks integrity checks and propagates to third-party APIs — strip externally and allowlist keys"),
          t("Baggage কখনো নেটওয়ার্ক দিয়ে যায় না", "Baggage never crosses the network"),
        ],
        correctIndex: 1,
        explanation: t("`opentelemetry.io/docs/concepts/signals/baggage/` স্পষ্টভাবে সতর্ক করে: সিক্রেট রাখবে না, authz-এ ব্যবহার করবে না, থার্ড-পার্টি কলে স্ট্রিপ করবে।", "Never put secrets in Baggage, never trust it for authz, and allowlist before copying to attributes."),
      },
      {
        id: "q-be-otel-3",
        question: t("Prometheus মেট্রিক লেবেলে কোনটি রাখলে High-Cardinality বিস্ফোরণ ঘটে?", "Which field causes a fatal High-Cardinality explosion when used as a metric label?"),
        options: [t("`user_id` বা `order_id`", "`user_id` or `order_id`"), t("`http.request.method` (`GET`/`POST`)", "`http.request.method` (`GET`/`POST`)"), t("`env` (`prod`/`staging`)", "`env` (`prod`/`staging`)")],
        correctIndex: 0,
        explanation: t("`user_id`/`order_id`-এর মান অসীম (unbounded); এগুলো Traces ও Logs-এ রাখো, মেট্রিক লেবেলে নয়।", "Unbounded IDs create millions of time series; store them in traces/logs instead."),
      },
      {
        id: "q-be-otel-4",
        question: t("মেট্রিক হিস্টোগ্রামে P99 স্পাইক দেখে ১ ক্লিকেই ঠিক সেই স্লো রিকোয়েস্টের Trace-এ যাওয়ার ফিচারটিকে কী বলে?", "What feature links a metric histogram latency spike directly to the exact offending `trace_id`?"),
        options: [t("Exemplars", "Exemplars"), t("ETags", "ETags"), t("Bloom Filters", "Bloom Filters")],
        correctIndex: 0,
        explanation: t("Exemplars মেট্রিক ডেটা-পয়েন্টের সাথে একটি নির্দিষ্ট `trace_id` জুড়ে দেয়।", "Exemplars attach sample trace IDs to metric buckets for instant drill-down."),
      },
      {
        id: "q-be-otel-5",
        question: t("OpenTelemetry Sampling-এর সঠিক আর্কিটেকচার কোনটি যাতে সব error ও slow ট্রেস ধরে রেখে খরচও কমে?", "Which sampling strategy preserves 100% of error/slow traces while controlling telemetry cost at massive scale?"),
        options: [
          t("সবকিছু ১০০% ড্রপ করা", "Drop 100% of all traces"),
          t("Two-Stage Hybrid Pipeline: Head Sampling (Consistent Probability) + Stateful Tail Sampling", "Two-Stage Hybrid Pipeline: Head Sampling + Stateful Tail Sampling"),
          t("প্রতি সার্ভারে শুধু `print()` চালানো", "Replace tracing with raw `print()`"),
        ],
        correctIndex: 1,
        explanation: t("Head sampling পাইপলাইন ওভারলোড ঠেকায়, আর Tail sampling পুরো ট্রেস দেখে error ও slow রিকোয়েস্ট রেখে বাকি সাধারণ ট্রাফিক ফেলে দেয়।", "Combine consistent probability head sampling with stateful tail sampling downstream (`opentelemetry.io/docs/concepts/sampling/`)."),
      },
    ],
    furtherReading: [
      { title: "UNIX & Linux SysAdmin Handbook", author: "Evi Nemeth et al.", section: t("Ch 10: Logging & Syslog foundations (p. 349)", "Ch 10: Logging & Syslog foundations (p. 349)") },
      { title: "OpenTelemetry Concepts & Signals", author: "CNCF / OTel", section: t("Traces, Metrics, Logs, Baggage, Profiles & Context Propagation (2026)", "Traces, Metrics, Logs, Baggage, Profiles & Context Propagation (2026)"), isFree: true, url: "https://opentelemetry.io/docs/concepts/signals/" },
      { title: "OTel Baggage Security & Sampling", author: "CNCF / OTel", section: t("Baggage hardening & Consistent Probability / Tail Sampling", "Baggage hardening & Consistent Probability / Tail Sampling"), isFree: true, url: "https://opentelemetry.io/docs/concepts/sampling/" },
      { title: "OTel Semantic Conventions", author: "CNCF / OTel", section: t("Standardized attribute registry v1 & v2", "Standardized attribute registry v1 & v2"), isFree: true, url: "https://opentelemetry.io/docs/concepts/semantic-conventions/" },
    ],
    deepChapter: {
      primer: {
        title: t("প্রাথমিক পরিভাষা (Observability Basics)", "Pre-Flight Primer (Observability Basics)"),
        intro: t("রাত ৩টায় সার্ভার বাঁচানোর ৪টি মূল শব্দ:", "Four core terms for real-world debugging:"),
        terms: [
          { term: "Structured Log", meaning: t("এলোমেলো টেক্সটের বদলে JSON কী-ভ্যালু লগ (`trace_id`, `order_id`, `latency_ms`)।", "Machine-searchable JSON log carrying correlation IDs.") },
          { term: "W3C `traceparent`", meaning: t("HTTP/gRPC হেডারের স্ট্যান্ডার্ড ট্র্যাকিং নম্বর (`00-<trace>-<parent>-<flags>`)।", "Standard header propagating trace & parent span IDs across hops.") },
          { term: "Cardinality", meaning: t("একটি মেট্রিক লেবেলে কতটি ইউনিক মান হতে পারে — বেশি হলে Prometheus OOM হয়!", "Unique value count of a metric label; unbounded values blow RAM.") },
          { term: "SLO & Burn Rate", meaning: t("সার্ভিস কত % নির্ভরযোগ্য হবে (যেমন `99.9%`) ও ত্রুটির বাজেট কত দ্রুত খরচ হচ্ছে।", "Reliability target and alert speed when error budget drains too fast.") },
        ],
      },
      naiveExample: {
        heading: t("সাধারণ ভুল চেষ্টা: `print(\"error\")` + Secret লিক + `user_id` মেট্রিক লেবেল", "Naive Attempt: Plain `print`, Leaked Token & `user_id` Metric Label"),
        intro: t("প্রোডাকশনে একই সাথে ৩টি বড় বিপর্যয়:", "Three classic observability anti-patterns in 5 lines:"),
        lang: "python",
        code: `def pay(req):
    # Bug 1: Unsearchable string, NO trace_id!
    # Bug 2: Logs raw Authorization header / user password!
    print("paying user", req.headers)
    # Bug 3: Unbounded user_id metric label -> Prometheus OOM!
    latency_hist.labels(user_id=req.user_id).observe(0.42)`,
        output: `1) Secrets leaked into log vendor!
2) Prometheus hits 40M time series -> OOM Crash!
3) Cannot correlate payment failure with API Gateway request!`,
        whyItFailed: [
          t("`trace_id` না থাকায় ৫টি সার্ভিসের লগ জোড়া লাগানো যায় না।", "Without `trace_id`, cross-service root-cause analysis is impossible."),
          t("লগে `req.headers` দিলে JWT ও কুকি সব থার্ড-পার্টি লগ ভেন্ডরে ফাঁস হয়।", "Dumping raw headers leaks credentials into centralized logs."),
          t("`user_id` মেট্রিক লেবেল অসীম টাইম-সিরিজ বানিয়ে মনিটরিং ক্র্যাশ করে।", "Unbounded labels trigger catastrophic cardinality explosions."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১ (`L3 Junior`): Plain Text → Redacted JSON Log", "Step 1 (`L3 Junior`): Redacted Structured JSON Logs"),
          explain: t("একই স্ট্যান্ডার্ড স্কিমায় `level`, `msg`, `order_id` লেখো এবং গোপন ফিল্ড বাদ দাও।", "Emit JSON logs with explicit safe fields—never dump raw headers."),
          lang: "typescript",
          code: `logger.error({ event: "payment_failed", order_id: "ord_881", code: "CARD_DECLINED" });`,
          output: `{"level":50,"event":"payment_failed","order_id":"ord_881","code":"CARD_DECLINED"}`,
          breakdown: [t("এখন ১টি কোয়েরিতেই গত ১০ মিনিটে `CARD_DECLINED` কত বার ঘটেছে বের করা যায়।", "Structured fields let you aggregate and filter instantly.")],
        },
        {
          stepTitle: t("ধাপ ২ (`L4–L5`): W3C `traceparent` + Logs ↔ Traces ↔ Exemplars", "Step 2 (`L4–L5`): W3C `traceparent` & Exemplars"),
          explain: t("সব HTTP/gRPC কলে Propagators API (`inject`/`extract`) দিয়ে `traceparent` পাস করো এবং হিস্টোগ্রামে `Exemplar` যুক্ত করো।", "Propagate W3C `traceparent` everywhere and attach trace Exemplars to histograms."),
          lang: "go",
          code: `// HTTP client auto-injects:
// traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01`,
          output: `Click P99 spike -> jumps straight to slow Payment gRPC span!`,
          breakdown: [t("লগ, মেট্রিক আর ট্রেস আলাদা দ্বীপ না থেকে এক ক্লিকেই একে অন্যের সাথে যুক্ত থাকে।", "Eliminates context switching between dashboards and logs.")],
        },
        {
          stepTitle: t("ধাপ ৩ (`L6 Staff`): OTel Collector Two-Stage Hybrid Sampling", "Step 3 (`L6 Staff`): Collector Two-Stage Hybrid Sampling"),
          explain: t("OTel Collector-এ `tail_sampling` পলিসি দিয়ে সব `ERROR` ও `latency > 500ms` ১০০% রাখো, বাকি হেলদি ট্রাফিক ৫%।", "Configure Collector tail sampling to retain 100% errors & slow traces while dropping healthy noise."),
          lang: "python",
          code: `# otel-collector-config.yaml (conceptual):
# processors:
#   tail_sampling:
#     policies:
#       - { name: errors, type: status_code, status_code: { status_codes: [ERROR] } }
#       - { name: slow,   type: latency,     latency: { threshold_ms: 500 } }
#       - { name: rest,   type: probabilistic, probabilistic: { sampling_percentage: 5 } }`,
          output: `95% lower storage bill, 100% visibility into real incidents!`,
          breakdown: [t("Tail sampling স্টেটফুল — তাই load-balancing exporter দিয়ে একই `trace_id`-র সব স্প্যান একই Collector পডে পাঠাতে হয়!", "Tail sampling requires trace-ID routing so one Collector sees the whole trace.")],
        },
      ],
      traps: [
        {
          title: t("অবিশ্বাসী Client Baggage সরাসরি Span Attribute-এ কপি করা", "Copying Untrusted Baggage Straight to Attributes"),
          severity: "security",
          lang: "go",
          incorrectCode: `for _, m := range baggage.FromContext(ctx).Members() {
    span.SetAttributes(attribute.String(m.Key(), m.Value())) // DANGER!
}`,
          errorOutput: `Attacker sends 10,000 random keys -> telemetry storage bill explodes!`,
          correctCode: `// Use an explicit allowlist & outbound gateway strip!
if tier := baggage.FromContext(ctx).Member("tenant_tier").Value(); allowedTiers[tier] {
    span.SetAttributes(attribute.String("tenant.tier", tier))
}`,
          explanation: t("`opentelemetry.io` স্পষ্টভাবে Baggage allowlisting ও থার্ড-পার্টি API-তে স্ট্রিপ করার নির্দেশ দেয়।", "Never blindly copy arbitrary Baggage keys; validate key, format, and length."),
        },
        {
          title: t("CPU-ভিত্তিক Alert Fatigue বনাম SLO Burn-Rate Alerting", "Paging on CPU% Instead of SLO Burn Rate"),
          severity: "perf",
          lang: "python",
          incorrectCode: `# Pages engineer at 3 AM even though 0 users are impacted!
if cpu_percent > 80:
    page_oncall()`,
          errorOutput: `Alert fatigue -> engineers start ignoring real outage pages!`,
          correctCode: `# Multi-window Burn Rate Alert (Google SRE):
# Page ONLY when error budget drains fast (e.g. 14.4x burn over 1h & 5m)
if burn_rate_1h > 14.4 and burn_rate_5m > 14.4:
    page_oncall()`,
          explanation: t("ইউজারের কোনো ক্ষতি না হলে ঘুম ভাঙাবে না — SLO / Error Budget Burn-Rate দিয়ে শুধু আসল ঝুঁকিতেই পেজ করো।", "Alert on user-facing symptom burn rate, not noisy cause metrics like CPU%."),
        },
      ],
      advancedDive: {
        heading: t("সিনিয়র → স্টাফ → প্রিন্সিপাল → Fellow (`L5–L9+`)", "Senior → Staff → Principal → Fellow (`L5–L9+`)"),
        intro: t("আধুনিক ২০২৬ অবজারভেবিলিটি স্ট্যাকের গভীরতম স্তরসমূহ:", "Latest OTel 2025/2026 platform architecture:"),
        blocks: [
          { title: t("`L5 Senior` · Consistent Probability Sampling ও `tracestate`", "`L5 Senior` · Consistent Probability Sampling"), body: t("পুরোনো OTEP-এর বদলে ২০২৫/২০২৬-এর `trace/tracestate-probability-sampling` স্পেক ডিস্ট্রিবিউটেড সার্ভিস জুড়ে সঠিক ওয়েটেড হেড-স্যাম্পলিং দেয় — যাতে স্যাম্পলড ডেটা থেকে নির্ভুল মোট কাউন্ট হিসাব করা যায়।", "Use consistent probability sampling (`tracestate`) so sampled trace counts stay statistically unbiased across services.") },
          { title: t("`L6 Staff` · Semantic Conventions v1/v2, Collector ও Resource Detectors", "`L6 Staff` · Semantic Conventions v1/v2 & Collector Pipelines"), body: t("Kubernetes Operator ও Resource Detectors দিয়ে সব সার্ভিসে ইউনিফর্ম `service.name`, `k8s.pod.name`, `http.route` অ্যাট্রিবিউট enforced রাখো; নইলে ভিন্ন টিমের ড্যাশবোর্ড একসাথে কাজ করবে না।", "Standardize schema via OTel Semantic Conventions (v1 & v2), Collector pipelines, and auto Resource Detectors across teams.") },
          { title: t("`L7 Principal` · Petabyte Telemetry Cost, PII Scrubbing ও MTTR", "`L7 Principal` · Cost Governance & Incident MTTR"), body: t("মাল্টি-সার্ভিস SLO/Error-Budget কালচার, Collector-লেভেলে PII রেড্যাকশন, ও হাই-ভলিউম লগকে cold object storage-এ টায়ারিং করে অবজারভেবিলিটি খরচ নিয়ন্ত্রণে রাখা (প্রোডাকশন বিলের বড় অংশ!)।", "Treat telemetry as a production system: tier cold logs, scrub PII at the Collector, and govern petabyte-scale costs alongside MTTR.") },
          { title: t("`L8–L9+ Fellow` · 4th Signal (`Profiles`), eBPF ও Events", "`L8–L9+ Fellow` · eBPF Zero-Code Profiling & Events"), body: t("২০২৬-এ OpenTelemetry **`Profiles`** (On-CPU, Off-CPU, Heap, Allocations) ও **`Events`** সিগন্যাল যুক্ত করছে — **eBPF** দিয়ে অ্যাপ কোডে হাত না দিয়েই কার্নেল থেকে স্ট্যাক ট্রেস তুলে `trace_id`-র সাথে জোড়া লাগানো যায়!", "OTel's 4th signal (`Profiles`, 2026) leverages Linux **eBPF** to tie kernel stack samples straight to `trace_id` with zero app code changes.") },
        ],
        checklist: [
          t("সব লগ JSON-এ এবং `trace_id`/`span_id` যুক্ত ও PII redacted কি?", "Logs emit redacted JSON carrying `trace_id`/`span_id`?"),
          t("কোনো মেট্রিক লেবেলে `user_id`/`order_id`-এর মতো unbounded মান নেই তো?", "Zero unbounded IDs inside metric labels?"),
          t("Baggage allowlist করা ও এক্সটারনাল গেটওয়েতে স্ট্রিপ করা হচ্ছে কি?", "Baggage allowlisted and stripped at outbound gateways?"),
          t("Head + Tail হাইব্রিড স্যাম্পলিং ও SLO Burn-Rate অ্যালার্ট চালু আছে কি?", "Hybrid sampling & SLO burn-rate alerts active?"),
        ],
      },
      practicePrompt: {
        title: t("মিনি চ্যালেঞ্জ: Safe Baggage Filter", "Mini Challenge: Safe Baggage Allowlist Filter"),
        prompt: t("একটি ফাংশন লেখো যা ইনকামিং Baggage ম্যাপ থেকে কেবল `tenant_tier` (মান: `free|pro|enterprise`) এবং `region` (`^[a-z]{2}-[a-z]+-[0-9]$`) অনুমোদন করবে, বাকি সব ড্রপ করবে।", "Filter an incoming Baggage map to allow only validated `tenant_tier` and `region` keys, dropping everything else."),
        hint: t("অন্য কোনো কি বা অতিরিক্ত লম্বা স্ট্রিং সরাসরি উপেক্ষা করো।", "Reject unknown keys and enforce strict value regex/set checks."),
        lang: "typescript",
        sampleSolution: `const TIERS = new Set(["free", "pro", "enterprise"]);
const REGION_RE = /^[a-z]{2}-[a-z]+-[0-9]$/;

export function sanitizeBaggage(raw: Record<string, string>): Record<string, string> {
  const out: Record<string, string> = {};
  if (raw.tenant_tier && TIERS.has(raw.tenant_tier)) out.tenant_tier = raw.tenant_tier;
  if (raw.region && REGION_RE.test(raw.region)) out.region = raw.region;
  return out;
}`,
      },
      nextBridge: {
        text: t("অভিনন্দন! তুমি **`backend-engineering-polyglot`**-এর ৪টি কোর জিরো-গ্যাপ লেসন শেষ করেছো — এবার `API Rate Limiter` ও `Batch/Stream Processing` দিয়ে পুরো ব্যাকএন্ড আর্কিটেকচার সম্পূর্ণ করো!", "Congrats! You finished all 4 zero-gap polyglot backend chapters—continue with `API Rate Limiter` to complete the production stack!"),
        nextSlug: "api-rate-limiter",
        nextTitle: t("API Rate Limiter ডিজাইন", "API Rate Limiter Design"),
      },
    },
  },
];
