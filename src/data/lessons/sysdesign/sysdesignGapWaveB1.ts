import type { BiText, LessonData, ReadingRef } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

const REF_STRIPE_IDEM: ReadingRef = {
  title: "Stripe Engineering — Designing Robust and Predictable APIs with Idempotency",
  author: "Brandur Leach (Stripe)",
  section: t("Idempotency-Key & atomic recovery points", "Idempotency-Key & atomic recovery points"),
  isFree: true,
  url: "https://stripe.com/blog/idempotency",
};

const REF_AWS_RETRY: ReadingRef = {
  title: "AWS Builders' Library — Timeouts, Retries, and Backoff with Jitter",
  author: "Marc Brooker (AWS)",
  section: t("Full Jitter & Retry Amplification", "Full Jitter & Retry Amplification"),
  isFree: true,
  url: "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/",
};

const REF_ISTIO_AMBIENT: ReadingRef = {
  title: "Istio Official Docs — Ambient Mesh Architecture",
  author: "Istio",
  section: t("ztunnel (L4) & Waypoint Proxies (L7)", "ztunnel (L4) & Waypoint Proxies (L7)"),
  isFree: true,
  url: "https://istio.io/latest/docs/ambient/",
};

const REF_OPENSEARCH: ReadingRef = {
  title: "OpenSearch Docs — Inverted Index & BM25 Text Analysis",
  author: "OpenSearch",
  section: t("Analyzers, Sharding & Refresh Interval", "Analyzers, Sharding & Refresh Interval"),
  isFree: true,
  url: "https://opensearch.org/docs/latest/",
};

const REF_REFACTORING_GURU: ReadingRef = {
  title: "Refactoring.Guru — Software Design Patterns",
  author: "Alexander Shvets",
  section: t("Strategy, Factory, Observer, State, Decorator", "Strategy, Factory, Observer, State, Decorator"),
  isFree: true,
  url: "https://refactoring.guru/design-patterns",
};

const REF_VLLM: ReadingRef = {
  title: "vLLM Documentation — PagedAttention & Continuous Batching",
  author: "vLLM Project",
  section: t("KV Cache Memory Management & Serving", "KV Cache Memory Management & Serving"),
  isFree: true,
  url: "https://docs.vllm.ai/en/latest/",
};

export const SYSDESIGN_GAP_WAVE_B1: LessonData[] = [
  // =========================================================================
  // 1. AI / ML System Design (LLM Serving, RAG & Vector DB)
  // =========================================================================
  {
    slug: "sysdesign-ai-ml-llm-rag-serving",
    stageId: 5,
    order: 540,
    codeMode: "tri-lang",
    title: t(
      "AI/ML সিস্টেম ডিজাইন: LLM Serving, KV Cache, RAG পাইপলাইন ও Vector DB স্কেলিং",
      "AI/ML System Design: LLM Serving, KV Cache, RAG & Vector DB Scaling",
    ),
    shortTitle: t("AI/ML & LLM Serving Design", "AI/ML & LLM Serving Design"),
    summary: t(
      "LLM সার্ভিং আর্কিটেকচার: Prefill বনাম Decode ফেজ, **KV Cache / PagedAttention**, Continuous Batching, **Hybrid RAG (BM25 + Vector + Rerank)**, টোকেন কস্ট, TTFT বনাম TPOT SLA এবং গার্ডরেল।",
      "Design production AI systems: prefill vs decode bottlenecks, KV cache & PagedAttention, continuous batching, ACL-safe hybrid RAG, token budgets, TTFT/TPOT SLAs, and semantic caching.",
    ),
    readMinutes: 26,
    difficulty: "Advanced",
    prerequisites: ["sysdesign-scale-zero-to-millions"],
    whyItMatters: t(
      "LLM সার্ভারে সাধারন ওয়েব সার্ভারের মতো শুধু RPS দেখলে ভুল হবে! ১০০০ টোকেনের ১টি রিকোয়েস্ট GPU মেমোরি (KV cache) ও **TTFT (Time-To-First-Token)** পুরোপুরি বদলে দেয় — আর ভুল RAG ডিজাইন গোপন ডেটা লিক (ACL bypass) করে!",
      "Standard web scaling fails on LLMs: KV cache memory dominates VRAM, prefill vs decode have opposite hardware bottlenecks, and naive RAG leaks cross-tenant secrets.",
    ),
    mentalModel: {
      heading: t("লাইব্রেরিয়ান (RAG) + ২ ধাপের শেফ (Prefill ও Decode)", "Two-Phase Inference + ACL-Safe Retrieval"),
      paragraphs: [
        t(
          "**Prefill (Compute-bound):** ইউজারের পুরো প্রম্পট একসাথে পড়ে প্রথম টোকেনের KV cache বানায় — এটি **TTFT** নির্ধারণ করে। **Decode (Memory-bandwidth-bound):** এরপর একে একে প্রতিটি টোকেন তৈরি করে — এটি **TPOT** (টোকেন/সেকেন্ড) নির্ধারণ করে।",
          "**Prefill vs Decode:** Prefill processes the input prompt in parallel (compute-bound, governs TTFT). Decode emits one token at a time reading all weights + KV cache (bandwidth-bound, governs TPOT).",
        ),
        t(
          "**PagedAttention & Continuous Batching:** স্থির ব্যাচিংয়ে ১টা বড় উত্তর শেষ না হওয়া পর্যন্ত বাকি ছোট রিকোয়েস্ট বসে থাকে। Continuous Batching প্রতিটি টোকেন স্টেপে নতুন রিকোয়েস্ট ঢোকায় — GPU ইউটিলাইজেশন ৩–১০x বাড়ে!",
          "**vLLM / Continuous Batching:** Virtualizes KV cache in non-contiguous pages (no fragmentation) and schedules requests per iteration instead of waiting for the longest completion.",
        ),
        t(
          "**Production Hybrid RAG:** শুধু vector search আইডি/কোড (`ERR-409`) মিস করে। **BM25 + Dense Vector + RRF Merge + Cross-Encoder Rerank + Pre-Retrieval ACL Filter** হলো স্ট্যান্ডার্ড!",
          "**Hybrid RAG:** Combine lexical BM25 with dense vectors, fuse via Reciprocal Rank Fusion, filter strictly by tenant/ACL *before* prompt stuffing, and rerank top candidates.",
        ),
      ],
      analogy: t("প্রথম প্যারাগ্রাফ পুরোটা পড়া (`Prefill`), তারপর একেকটা শব্দ খাতায় লেখা (`Decode`) — আর RAG হলো লেখার আগে সঠিক ও অনুমোদিত পৃষ্ঠাগুলো লাইব্রেরি থেকে খুঁজে আনা।", "Prefill reads the whole brief at once; decode types word by word; RAG fetches only authorized reference pages."),
    },
    predictPuzzle: {
      prompt: t("একটি RAG চ্যাটবট ইন্টারভিউতে ক্যান্ডিডেট ৫টি ডকুমেন্ট ভেক্টর DB থেকে টেনে এনে **তারপর** ইউজারের পারমিশন চেক করল। এতে কী ভয়াবহ বাগ হবে?", "Your RAG pipeline retrieves top-5 chunks globally and filters ACL permissions *after* vector search. What breaks?"),
      answer: t("**Recall শূন্য ও ডেটা লিক ঝুঁকি!** যদি টপ-৫ এর সবগুলোই অন্য টিমের গোপন ডকুমেন্ট হয়, ফিল্টারের পর ইউজারের জন্য ০টি রেজাল্ট থাকে — আর LLM প্রম্পটে ফিল্টার ভুল হলে সরাসরি সিক্রেট লিক হয়! সবসময় **pre-filter/metadata ACL** ব্যবহার করো।", "**Empty context & leak risk!** Global top-K can fill entirely with unauthorized docs, starving the real user. Enforce ACL filters inside the retrieval query itself."),
    },
    visualizerId: "secure-rag",
    visualizerIntro: t("সিকিউর RAG পাইপলাইনে রিট্রিভাল, DLP ও ACL ফিল্টারিংয়ের ধাপগুলো দেখো।", "Walk through secure retrieval, ACL filtering, and prompt defense."),
    codeExample: {
      title: t("Token Budget + Hybrid RRF Score — C / Rust / C#", "Reciprocal Rank Fusion (RRF) — C / Rust / C#"),
      description: t("BM25 ও Vector র‍্যাঙ্ক একত্র করার স্ট্যান্ডার্ড ফর্মুলা: `1 / (k + rank)`।", "Standard RRF fusion combining lexical and vector search ranks."),
      c: {
        code: `#include <stdio.h>
double rrf(int bm25_rank, int vec_rank) {
    const double k = 60.0;
    return (1.0 / (k + bm25_rank)) + (1.0 / (k + vec_rank));
}
int main(void) { printf("rrf=%.6f\\n", rrf(1, 3)); return 0; }`,
        note: t("RRF-এ দুই স্কোরের স্কেল মেলানোর ঝামেলা নেই।", "RRF is rank-based and immune to mismatched similarity scales."),
       runCmd: "gcc main.c -o main && ./main", },
      rust: {
        code: `fn rrf(bm25_rank: u32, vec_rank: u32) -> f64 {
    1.0 / (60.0 + bm25_rank as f64) + 1.0 / (60.0 + vec_rank as f64)
}
fn main() { println!("{:.6}", rrf(1, 3)); }`,
        note: t("টপ-৫০ ক্যান্ডিডেটে RRF চালিয়ে টপ-৫ রি-র‍্যাঙ্কারে দাও।", "Fuse top-50 candidates before expensive cross-encoder reranking."),
       runCmd: "rustc main.rs && ./main", },
      csharp: {
        code: `static double Rrf(int bm25Rank, int vecRank) =>
    1.0 / (60.0 + bm25Rank) + 1.0 / (60.0 + vecRank);
Console.WriteLine($"{Rrf(1, 3):F6}");`,
        note: t("সর্বদা টেন্যান্ট/ACL ফিল্টার রিট্রিভালের ভেতরে পুশ করো।", "Push ACL filters into both BM25 and vector queries."),
       runCmd: "dotnet run", },
    },
    keyTakeaways: [
      { title: t("Prefill = Compute-bound (TTFT), Decode = Memory-bandwidth-bound (TPOT)।", "Disaggregate prefill and decode pools at high scale."), detail: t("Prefill = Compute-bound (TTFT), Decode = Memory-bandwidth-bound (TPOT)।", "Disaggregate prefill and decode pools at high scale.") },
      { title: t("KV cache OOM ঠেকাতে PagedAttention ও max context budget সেট করো।", "Cap prompt/output tokens and size VRAM for KV cache."), detail: t("KV cache OOM ঠেকাতে PagedAttention ও max context budget সেট করো।", "Cap prompt/output tokens and size VRAM for KV cache.") },
      { title: t("Hybrid RAG (`BM25 + Vector + RRF + Rerank + Pre-ACL`) সাধারণ vector-only এর চেয়ে অনেক বেশি নির্ভরযোগ্য।", "Always enforce pre-retrieval ACL filters and hybrid search."), detail: t("Hybrid RAG (`BM25 + Vector + RRF + Rerank + Pre-ACL`) সাধারণ vector-only এর চেয়ে অনেক বেশি নির্ভরযোগ্য।", "Always enforce pre-retrieval ACL filters and hybrid search.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("Self-hosted vLLM", "Self-hosted vLLM"), c: t("ডেটা প্রাইভেসি, কম ইউনিট কস্ট হাই স্কেলে", "Privacy & lower cost at sustained volume"), rust: t("GPU অপস ও কোল্ড-স্টার্ট", "GPU ops & scaling complexity"), csharp: t("সাস্টেইন্ড হাই-ভলিউম ইনফারেন্স", "Steady high-QPS traffic") },
      { label: t("Managed LLM API", "Managed LLM API"), c: t("জিরো GPU অপস, ফাস্ট শিপ", "Zero ops, instant frontier models"), rust: t("বেশি টোকেন কস্ট ও রেট লিমিট", "Per-token cost & vendor limits"), csharp: t("নতুন প্রোডাক্ট ও স্পাইকি লোড", "Fast launches & variable demand") },
    ],
    quiz: [
      { id: "sd-ai-1", question: t("LLM ইনফারেন্সে কোন ফেজটি সাধারণত Memory-Bandwidth-Bound?", "Which LLM inference phase is typically memory-bandwidth-bound?"), options: [t("Embedding", "Embedding"), t("Decode (token-by-token generation)", "Decode (token-by-token generation)"), t("Tokenization", "Tokenization"), t("JSON parsing", "JSON parsing")], correctIndex: 1, explanation: t("প্রতি টোকেন জেনারেট করতে পুরো মডেল ওয়েট ও KV cache HBM থেকে পড়তে হয়।", "Every generated token reads weights + KV cache from GPU memory."), },
      { id: "sd-ai-2", question: t("Continuous Batching কেন Static Batching থেকে অনেক দ্রুত?", "Why does continuous batching dramatically outperform static batching?"), options: [t("মডেল ছোট করে", "Shrinks weights"), t("ছোট রিকোয়েস্ট শেষ হলেই সেই স্লটে সাথে সাথে নতুন রিকোয়েস্ট ঢোকায়", "Evicts finished sequences immediately and inserts new ones each step"), t("TCP বাদ দেয়", "Skips TCP"), t("GPU তাপমাত্রা কমায়", "Cools GPU")], correctIndex: 1, explanation: t("ব্যাচের সবচেয়ে বড় উত্তরের জন্য অন্য সবার GPU স্লট খালি বসে থাকে না।", "Eliminates wasted GPU padding behind long sequences."), },
      { id: "sd-ai-3", question: t("এরর কোড `ERR-4091` খোঁজায় pure vector search ফেল করলে সমাধান কী?", "How do you fix RAG failing on exact error codes like `ERR-4091`?"), options: [t("বড় LLM কেনা", "Use a larger LLM"), t("Hybrid Search (BM25 + Dense Vector + RRF)", "Hybrid Search (BM25 + Dense Vector + RRF)"), t("Temperature 1.0 করা", "Raise temperature"), t("Chunk ছোট করা", "Tiny chunks")], correctIndex: 1, explanation: t("লেক্সিকাল BM25 এক্স্যাক্ট আইডি/কোড ধরে আর ভেক্টর অর্থ ধরে।", "BM25 nails exact identifiers while embeddings capture semantics."), },
      { id: "sd-ai-4", question: t("Semantic Caching-এ সবচেয়ে বড় ভুল কী হতে পারে?", "Biggest danger of naive global semantic caching for LLM answers?"), options: [t("DNS লিক", "DNS leak"), t("ভিন্ন ইউজার/রোল বা সূক্ষ্ম নেগেশন (“is NOT”) এর উত্তর ভুলভাবে রিটার্ন করা!", "Cross-tenant data leak or flipping polarity on negation queries"), t("TLS ফেইল", "TLS failure"), t("CSS ভাঙে", "UI glitch")], correctIndex: 1, explanation: t("সিম্যান্টিক ক্যাশ কি-তে সবসময় `tenantId` ও কঠোর সিমিলারিটি থ্রেশহোল্ড দাও।", "Always partition caches by tenant/ACL with strict thresholds."), },
    ],
    furtherReading: [REF_VLLM],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("AI সিস্টেম টার্ম:", "Key terms:"), terms: [{ term: "TTFT", meaning: t("প্রথম টোকেন দেখাতে যে সময় লাগে।", "Time To First Token.") }, { term: "TPOT", meaning: t("পরবর্তী প্রতিটি টোকেনের গড় সময়।", "Time Per Output Token.") }, { term: "KV Cache", meaning: t("আগের টোকেনের attention key/value মেমোরিতে ধরে রাখা।", "Cached attention tensors avoiding recomputation.") }] },
      naiveExample: { heading: t("Naive: সীমাহীন প্রম্পট ও সিঙ্ক ওয়েব থ্রেড", "Naive: Unbounded Context & No Streaming"), intro: t("একটি ২০০KB লগ পেস্টে GPU OOM ও ৩0s টাইমআউট।", "Prompt bomb crashes entire GPU worker."), lang: "c", code: `/* send entire raw doc dump without chunking, token cap, or SSE streaming */`, output: `CUDA out of memory + HTTP 504 Gateway Timeout`, whyItFailed: [t("KV cache প্রম্পট লেন্থের সাথে বাড়ে; স্ট্রিমিং না থাকলে ক্লায়েন্ট টাইমআউট খায়।", "Cap tokens, stream via SSE, and reserve VRAM headroom.")] },
      microSteps: [
        { stepTitle: t("১. Hybrid RAG + Pre-ACL", "1. Retrieval"), explain: t("BM25 + Vector + RRF + tenant metadata filter।", "Safe high-recall context."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("জিরো লিক", "ACL safe")] },
        { stepTitle: t("২. Token Router & Cache", "2. Cost Guard"), explain: t("সহজ প্রশ্নে ছোট মডেল, জটিলে বড় মডেল (Model Routing)।", "Cut inference spend 50%+."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("FinOps", "Smart route")] },
        { stepTitle: t("৩. Offline Evals Gate", "3. Eval CI"), explain: t("Recall@5, faithfulness ও prompt-injection টেস্ট CI-তে।", "Measure before shipping prompts."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("কোয়ালিটি গেট", "Eval CI")] },
      ],
      traps: [
        { title: t("Trap 1: Post-Retrieval ACL Filtering", "Empty Top-K & Leak Risk"), severity: "security", lang: "c", incorrectCode: `/* docs = vec.search(q, k=5); return [d for d in docs if allowed(d)] */`, errorOutput: `0 authorized docs returned when other tenants score higher!`, correctCode: `/* vec.search(q, k=5, filter={tenant_id: user.tenant, role: {$in: user.roles}}) */`, explanation: t("সর্বদা রিট্রিভালের ভেতরেই ACL ফিল্টার করো।", "Enforce access control inside the vector query."), },
        { title: t("Trap 2: Prompt Injection via Retrieved Docs", "Indirect Prompt Injection"), severity: "security", lang: "c", incorrectCode: `/* system_prompt + retrieved_doc # trusted as instructions! */`, errorOutput: `Malicious wiki page instructs agent to exfiltrate secrets!`, correctCode: `/* Delimit untrusted context + least-privilege tool allowlist + output DLP */`, explanation: t("ডকুমেন্ট সবসময় আনট্রাস্টেড ডেটা — সিস্টেম ইনস্ট্রাকশন নয়।", "Isolate retrieved text as data and sandbox tool execution.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("ইন্টারভিউ প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** Chunk size ও overlap কীভাবে বেছে নেবে? **Senior:** Prefill-Decode disaggregation কেন করা হয়? **Staff+:** ১০M ডকুমেন্টে embedding model আপগ্রেড করার সময় জিরো-ডাউনটাইম blue/green re-indexing কীভাবে ডিজাইন করবে?", "**Staff+:** Dual-write new embeddings into a shadow index, verify Recall@10 offline, then cut over atomically.") }], checklist: [t("TTFT/TPOT ও token-per-tenant রেট লিমিট।", "Per-tenant token rate limits."), t("Pre-retrieval ACL + eval suite।", "ACL + automated evals.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: LLM Capacity Estimate", "Mini Challenge: Design Token-Budgeted RAG"), prompt: t("১,০০০ QPS সাপোর্ট চ্যাটবটের জন্য RAG আর্কিটেকচার ডায়াগ্রাম + KV cache/token-cost এস্টিমেট লেখো।", "Sketch an ACL-safe hybrid RAG serving stack with model routing and per-tenant token budgets."), hint: t("Token/sec = QPS × avg_output_tokens।", "Size GPU replicas off peak output tokens/sec."), lang: "c", sampleSolution: `// Gateway -> Auth/DLP -> Router -> (Small|Large vLLM) + Hybrid Index`, variationTwists: [{ title: t("Fallback Plan", "Provider Failover"), prompt: t("প্রাইমারি মডেল 429 দিলে সেকেন্ডারি মডেলে সার্কিট-ব্রেকার ফলোব্যাক দাও।", "Design automatic multi-provider failover.") }] },
      nextBridge: { text: t("এবার সিস্টেম ডিজাইনের আরেকটি বড় পিলার: **Low-Level Design (LLD) ও Design Patterns**!", "Next: clean object-oriented LLD & battle-tested design patterns for coding rounds!"), nextSlug: "sysdesign-lld-oop-design-patterns", nextTitle: t("LLD & Design Patterns", "LLD & Design Patterns") },
    },
  },

  // =========================================================================
  // 2. Low-Level Design (LLD) & Design Patterns
  // =========================================================================
  {
    slug: "sysdesign-lld-oop-design-patterns",
    stageId: 5,
    order: 541,
    codeMode: "tri-lang",
    title: t(
      "Low-Level Design (LLD) ও Design Patterns: Strategy, Factory, Observer, State ও Concurrency",
      "Low-Level Design (LLD) & Design Patterns: Strategy, State, Observer & Locking",
    ),
    shortTitle: t("LLD & Design Patterns", "LLD & Design Patterns"),
    summary: t(
      "ইন্টারভিউতে **Parking Lot, Elevator, Splitwise বা Rate Limiter** LLD রাউন্ডে ওভার-ইঞ্জিনিয়ারিং ছাড়াই Strategy, Factory, Observer, State ও Decorator প্যাটার্ন দিয়ে থ্রেড-সেফ ডিজাইন।",
      "Ace LLD interviews (Parking Lot, Splitwise, Elevator) with clean SOLID boundaries, core GoF patterns (Strategy, State, Observer, Factory, Decorator), and thread-safe spot/booking allocation.",
    ),
    readMinutes: 24,
    difficulty: "Intermediate",
    prerequisites: ["system-architecture-solid-ddd"],
    whyItMatters: t(
      "অনেকে LLD মানেই ২০টা অপ্রয়োজনীয় Abstract Factory বানিয়ে সময় নষ্ট করে! আবার কেউ সবকিছু ৫০০ লাইনের `if-else`-এ লিখে ফেলে। সঠিক প্যাটার্ন শুধু **যেখানে সত্যিই পরিবর্তন হয়** সেখানেই বসাতে হয়।",
      "Junior LLD dumps giant `if-else` God classes; over-eager LLD builds 20 speculative factories. Great LLD applies patterns strictly at real axes of change.",
    ),
    mentalModel: {
      heading: t("কী বদলাবে? → সেখানেই প্যাটার্ন বসাও!", "Map Every Change Axis to One Clean Pattern"),
      paragraphs: [
        t(
          "**Strategy:** প্রাইসিং/পেমেন্ট/অ্যাসাইনমেন্ট অ্যালগরিদম (`HourlyPricing` বনাম `SurgePricing`, `NearestSpot` বনাম `EVFirstSpot`) বদলাতে।",
          "**Strategy:** Swap pricing, discount, or allocation algorithms without modifying callers.",
        ),
        t(
          "**State:** অবজেক্টের লাইফসাইকেল (`Order: Pending → Paid → Shipped → Cancelled`) — অবৈধ ট্রানজিশন (`Shipped → Pending`) ডিজাইনেই অসম্ভব করে।",
          "**State:** Replace brittle status `if/switch` flags with explicit legal state transitions.",
        ),
        t(
          "**Observer:** টিকেট কনফার্ম হলে SMS, Email, Analytics আলাদাভাবে ট্রিগার করতে (loosely coupled)। **Concurrency:** ২টা গাড়ি একই Parking Spot যেন না পায় তার জন্য Atomic reservation/lock!",
          "**Observer + Concurrency:** Decouple side effects with Observer, and protect shared allocations (two cars entering one spot) with atomic locks.",
        ),
      ],
      analogy: t("সকেট একই থাকে (`Strategy`), প্লাগ বদলালেই ফ্যান/টিভি চলে! আর দরজার ছিটকিনি (Lock) ছাড়া ২ জন একই বাথরুমে ঢুকে যাবে!", "Interfaces are power outlets; locks keep two cars out of the same parking stall."),
    },
    predictPuzzle: {
      prompt: t("Parking Lot LLD-তে ২টি গেট দিয়ে একই মিলিসেকেন্ডে ২টি গাড়ি এন্ট্রি নিল। `if (spot.isFree) { spot.isFree = false; }` লিখলে কী হবে?", "Two entry gates simultaneously run `if (spot.isFree) { spot.isFree = false; }`. What happens?"),
      answer: t("**Double-booking (TOCTOU race condition)!** চেক এবং অ্যাসাইন একসাথে অ্যাটমিক হতে হবে (Mutex/DB `UPDATE ... WHERE is_free=true RETURNING *`)।", "**Double-booking!** Check-then-act must be atomic via a lock or conditional DB update."),
    },
    visualizerId: "architecture-layers",
    visualizerIntro: t("ডোমেইন, সার্ভিস ও ইন্টারফেস লেয়ার কীভাবে পরিষ্কার থাকে দেখো।", "Inspect clean boundaries separating policies from implementations."),
    codeExample: {
      title: t("Strategy Pattern (Parking Fee) — C / Rust / C#", "Strategy Pattern — C / Rust / C#"),
      description: t("নতুন প্রাইসিং রুল যোগ করতে পুরোনো কোডে হাত দিতে হয় না (OCP)।", "Open-Closed extensibility without editing switch statements."),
      c: {
        code: `#include <stdio.h>
typedef int (*PriceFn)(int hours);
int hourly(int h) { return h * 50; }
int flat(int h) { (void)h; return 200; }
int main(void) { PriceFn p = hourly; printf("fee=%d\\n", p(3)); return 0; }`,
        note: t("C-তে function pointer হলো সবচেয়ে খাঁটি Strategy pattern!", "Function pointers express Strategy directly in C."),
       runCmd: "gcc main.c -o main && ./main", },
      rust: {
        code: `trait Pricing { fn fee(&self, hours: u32) -> u32; }
struct Hourly; impl Pricing for Hourly { fn fee(&self, h: u32) -> u32 { h * 50 } }
fn checkout(p: &dyn Pricing, h: u32) -> u32 { p.fee(h) }
fn main() { println!("{}", checkout(&Hourly, 3)); }`,
        note: t("Rust-এ `dyn Trait` ডাইনামিক ও `impl Trait` জিরো-কস্ট স্ট্যাটিক ডিসপ্যাচ দেয়।", "Use generics for zero-cost static dispatch or `dyn Trait` for runtime swaps."),
       runCmd: "rustc main.rs && ./main", },
      csharp: {
        code: `interface IPricing { int Fee(int hours); }
record HourlyPricing : IPricing { public int Fee(int h) => h * 50; }
Console.WriteLine(new HourlyPricing().Fee(3));`,
        note: t("C#-এ DI দিয়ে `IEnumerable<IPricing>` বা Keyed Services ব্যবহার করো।", "Pair Strategy cleanly with .NET Keyed DI."),
       runCmd: "dotnet run", },
    },
    keyTakeaways: [
      { title: t("শুধু যেখানে **একাধিক ভ্যারিয়েন্ট** আছে সেখানেই প্যাটার্ন বসাও (no speculative bloat)।", "Apply patterns only at real extension points."), detail: t("শুধু যেখানে **একাধিক ভ্যারিয়েন্ট** আছে সেখানেই প্যাটার্ন বসাও (no speculative bloat)।", "Apply patterns only at real extension points.") },
      { title: t("LLD ইন্টারভিউর ৪ ধাপ: Requirements → Entities & APIs → Patterns + Edge Cases → Thread-Safety!", "Always address concurrency and edge cases explicitly."), detail: t("LLD ইন্টারভিউর ৪ ধাপ: Requirements → Entities & APIs → Patterns + Edge Cases → Thread-Safety!", "Always address concurrency and edge cases explicitly.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("Strategy / State Interfaces", "Strategy / State Interfaces"), c: t("এক্সটেনসিবল ও ইউনিট-টেস্টেবল", "Testable & OCP compliant"), rust: t("বেশি ছোট ক্লাস", "More files/types"), csharp: t("প্রাইসিং, পেমেন্ট, ওয়ার্কফ্লো", "Evolving business rules") },
      { label: t("Simple `switch` / Enum", "Simple `switch` / Enum"), c: t("১ জায়গায় পড়া সহজ", "Trivial to read"), rust: t("১০+ কেসে ফুলে ফেঁপে ওঠে", "Grows noisy past ~5 cases"), csharp: t("স্থির ২–৩টি কেস", "Small fixed domains") },
    ],
    quiz: [
      { id: "sd-lld-1", question: t("Order-এর অবৈধ স্ট্যাটাস জাম্প (`Delivered → Pending`) ঠেকাতে কোন প্যাটার্ন সবচেয়ে উপযোগী?", "Best pattern to prevent illegal order transitions (`Delivered → Pending`)?"), options: [t("Singleton", "Singleton"), t("State Pattern / Explicit State Machine", "State Pattern / Explicit State Machine"), t("Flyweight", "Flyweight"), t("Proxy", "Proxy")], correctIndex: 1, explanation: t("State প্যাটার্ন প্রতিটি স্টেটে কোন ট্রানজিশন বৈধ তা স্পষ্ট করে।", "State machines encode legal transitions structurally."), },
      { id: "sd-lld-2", question: t("Splitwise-এ গ্রুপের ব্যালেন্স লেনদেন কমাতে মূল অ্যালগরিদম কোনটি?", "Core algorithm for Splitwise minimum-cash-flow debt simplification?"), options: [t("DFS Cycle", "DFS Cycle"), t("Net balance বের করে max-creditor ও max-debtor গ্রিডি ম্যাচিং (Heap)", "Compute net balances & greedily match max creditor with max debtor"), t("KMP", "KMP"), t("Bloom filter", "Bloom filter")], correctIndex: 1, explanation: t("প্রতি জনের নেট ব্যালেন্স বের করলে N×N থেকে ≤ N−1 লেনদেনে কমে আসে।", "Netting simplifies the debt graph cleanly."), },
      { id: "sd-lld-3", question: t("Parking Lot-এ `double` দিয়ে টাকা হিসাব করলে কী সমস্যা?", "Bug in using `double`/`float` for parking fees or Splitwise amounts?"), options: [t("স্লো", "Slow"), t("বাইনারি ফ্লোটিং-পয়েন্ট রাউন্ডিং এরর (`0.1 + 0.2 != 0.3`)", "Floating-point rounding discrepancies"), t("নেগেটিভ হয় না", "No negatives"), t("Thread-unsafe", "Unsafe")], correctIndex: 1, explanation: t("টাকার হিসাব সবসময় integer cents/poisha বা `Decimal`-এ করো।", "Store money in minor integer units or exact decimals."), },
      { id: "sd-lld-4", question: t("Decorator ও Inheritance-এর মূল পার্থক্য কী?", "Key advantage of Decorator over deep Inheritance hierarchies?"), options: [t("কম মেমোরি", "Less RAM"), t("রানটাইমে ফিচার কম্বাইন করা যায় (class explosion এড়ায়)", "Composes behaviors dynamically without combinatorial subclasses"), t("অটো পার্সিস্ট করে", "Auto-saves"), t("ফ্রি মাল্টি-থ্রেড", "Thread-safe")], correctIndex: 1, explanation: t("`Logging(Retry(HttpClient))` — কম্বিনেশন আনলিমিটেড।", "Favors composition over rigid inheritance trees."), },
    ],
    furtherReading: [REF_REFACTORING_GURU],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("LLD রুব্রিক:", "Interview rubric:"), terms: [{ term: "TOCTOU", meaning: t("Check ও Act-এর মাঝে অন্য থ্রেড স্টেট বদলে ফেলা।", "Time-Of-Check to Time-Of-Use race.") }, { term: "Money Minor Unit", meaning: t("টাকা সবসময় পয়সা/সেন্ট `int64`-এ রাখো।", "Avoid float precision loss.") }] },
      naiveExample: { heading: t("Naive: ৫০০ লাইনের `ParkingLotManager` God Class", "Naive: Giant If-Else God Class"), intro: t("নতুন EV চার্জার ফি যোগ করতেই সব টেস্ট ভাঙে।", "Every requirement breaks unrelated code."), lang: "c", code: `/* if (type == "CAR" && isWeekend) ... else if (type == "EV" ...) */`, output: `Merge conflicts + race condition on spot assignment`, whyItFailed: [t("প্রাইসিং, স্পট-অ্যালোকেশন ও নোটিফিকেশন একসাথে মিশে গেছে।", "Separate concerns cleanly with Strategy + Observer + Atomic lock.")] },
      microSteps: [
        { stepTitle: t("১. Core Entities", "1. Clarify & Model"), explain: t("ParkingLot → Floor → Spot → Ticket → Payment।", "Keep nouns lean."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("ক্লিন মডেল", "Minimal classes")] },
        { stepTitle: t("২. Strategy Hooks", "2. Plug Algorithms"), explain: t("`ISpotSelector` ও `IPricingStrategy` ইন্টারফেস।", "Easy to swap rules."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("OCP", "Extensible")] },
        { stepTitle: t("৩. Concurrency", "3. Atomic Reserve"), explain: t("ফ্লোর/স্পট লেভেলে লক — গ্লোবাল লক নয়।", "High throughput without races."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("ফাইন লক", "No double-book")] },
      ],
      traps: [
        { title: t("Trap 1: Global Lock Bottleneck", "Single Lock Serializing 10 Gates"), severity: "perf", lang: "c", incorrectCode: `/* synchronized(parkingLot) { issueTicket(); printReceipt(); } */`, errorOutput: `P99 entry gate stall while slow printer blocks all gates!`, correctCode: `/* Lock only spot claim in memory; print receipt outside lock! */`, explanation: t("লকের ভেতরে কখনোই I/O (প্রিন্ট/পেমেন্ট HTTP) করবে না!", "Keep critical sections tiny and I/O-free.") },
        { title: t("Trap 2: Float Money Math", "0.1 + 0.2 Cent Leak"), severity: "crash", lang: "c", incorrectCode: `/* double split = 100.0 / 3.0; // sums to 99.99! */`, errorOutput: `Audit mismatch: missing 0.01 across split group`, correctCode: `/* Store integer cents and assign remainder cents deterministically */`, explanation: t("পয়সা ভাগ করার রিমাইন্ডার নির্দিষ্ট নিয়মে বণ্টন করো।", "Use exact integers and deterministic remainder allocation.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** Factory বনাম Builder? **Senior:** ১০টি গেট থেকে একই স্পট অ্যাক্সেস — lock striping কীভাবে করবে? **Staff+:** সিঙ্গেল-মেশিন LLD কীভাবে ডিস্ট্রিবিউটেড বুটক্যাম্পে (Redis/DB `SELECT FOR UPDATE SKIP LOCKED`) স্কেল করবে?", "**Staff+:** Transition in-memory mutex claims to DB conditional updates (`SKIP LOCKED`) across multiple pods.") }], checklist: [t("কোনো God class নেই।", "Clean separation of axes."), t("Concurrency ও money rounding কভার্ড।", "Atomic claim + integer money.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Thread-Safe Spot Allocator", "Mini Challenge: Parking Lot LLD"), prompt: t("২টি Strategy (`NearestSpot`, `EvSpot`) ও থ্রেড-সেফ `park()/unpark()` ৪৫ মিনিটে বানাও।", "Code a minimal Parking Lot allocator with swappable pricing strategy and atomic spot claiming."), hint: t("লকের ভেতর I/O রেখো না।", "Claim the spot atomically, then emit event."), lang: "c", sampleSolution: `// lock -> claim free spot -> unlock -> notify observers`, variationTwists: [{ title: t("Add Hold TTL", "5-Min Reservation"), prompt: t("প্রি-বুক করা স্পট ৫ মিনিটে না এলে অটো রিলিজ করো।", "Support expiring reservations.") }] },
      nextBridge: { text: t("এবার যাই মাইক্রোসার্ভিসের নেটওয়ার্ক স্তরে: **Service Discovery ও Service Mesh (Istio Ambient / Linkerd)**!", "Next: sidecar vs sidecarless Istio Ambient service mesh, mTLS, and service discovery!"), nextSlug: "sysdesign-service-discovery-mesh", nextTitle: t("Service Discovery & Mesh", "Service Discovery & Mesh") },
    },
  },

  // =========================================================================
  // 3. Service Discovery & Service Mesh (Istio Ambient / Linkerd)
  // =========================================================================
  {
    slug: "sysdesign-service-discovery-mesh",
    stageId: 5,
    order: 542,
    codeMode: "tri-lang",
    title: t(
      "Service Discovery ও Service Mesh: Consul/K8s DNS, Envoy Sidecar বনাম Istio Ambient Mesh",
      "Service Discovery & Mesh: K8s DNS, Sidecars vs Istio Ambient & Linkerd",
    ),
    shortTitle: t("Service Discovery & Mesh", "Service Discovery & Mesh"),
    summary: t(
      "কীভাবে ১০০+ মাইক্রোসার্ভিস একে অপরকে খুঁজে পায় ও নিরাপদে কথা বলে: **K8s DNS/Consul/etcd**, client-side বনাম server-side discovery, **mTLS**, ও আধুনিক sidecarless **Istio Ambient Mesh (`ztunnel` + Waypoint)**।",
      "How microservices find and authenticate each other safely: K8s DNS vs Consul, sidecar overhead vs Istio Ambient (`ztunnel` + Waypoint), Linkerd, mTLS rotation, and L4/L7 traffic splitting.",
    ),
    readMinutes: 22,
    difficulty: "Advanced",
    prerequisites: ["devops-kubernetes-pods-gateway-pss"],
    whyItMatters: t(
      "১,০০০ পডের ক্লাস্টারে প্রতিটিতে ভারী Envoy sidecar ইনজেক্ট করলে **শত শত GB RAM ও ল্যাটেন্সি** নষ্ট হয় — আর প্রতি সার্ভিসে আলাদা TLS/retry কোড লেখা অসম্ভব। এখানেই modern Service Mesh গেম বদলে দেয়।",
      "Traditional Envoy sidecars eat huge RAM and complicate pod upgrades at scale, while hand-rolling mTLS and retries in 50 services drifts out of sync.",
    ),
    mentalModel: {
      heading: t("প্রতি ফ্ল্যাটে আলাদা সিকিউরিটি (Sidecar) বনাম বিল্ডিং গেটে স্মার্ট দারোয়ান (Ambient `ztunnel`)", "Per-Pod Sidecar vs Node-Level Ambient `ztunnel`"),
      paragraphs: [
        t(
          "**Service Discovery:** ক্লায়েন্ট কখনো হার্ডকোডেড IP জানে না। Kubernetes Service DNS (CoreDNS), Consul বা etcd সার্ভিস নাম → লাইভ হেলদি পড IP ম্যাপ করে।",
          "**Discovery:** Ephemeral pod IPs demand dynamic registries (CoreDNS, Consul, etcd) coupled to active health checks.",
        ),
        t(
          "**Istio Ambient Mesh (Sidecar-less):** পুরোনো Istio প্রতি পডে Envoy sidecar বসাত। Ambient mode কাজটি ২ ভাগে ভাগ করে: **`ztunnel`** (Rust-এ লেখা নোড-লেভেল L4 প্রক্সি — mTLS ও বেসিক টেলিমেট্রি) এবং অপশনাল **`Waypoint proxy`** (শুধু L7 রাউটিং/রেট-লিমিটের জন্য)।",
          "**Ambient Mode:** Splits L4 (lightweight Rust `ztunnel` DaemonSet for zero-trust mTLS) from L7 (optional per-namespace Waypoint proxies only where HTTP policies are needed).",
        ),
      ],
      analogy: t("আগে প্রতি বাসায় ১ জন করে বডিগার্ড ছিল (Sidecar — অনেক খরচ!); Ambient মানে প্রতি ফ্লোরে ১টা স্মার্ট রিসেপশন (`ztunnel`) + দরকার হলে কনফারেন্স রুমে (`Waypoint`) এক্সট্রা চেক!", "Ambient drops per-pod sidecar bloat by splitting L4 transport security from optional L7 proxies."),
    },
    predictPuzzle: {
      prompt: t("K8s সার্ভিস DNS IP রিটার্ন করে, কিন্তু gRPC ক্লায়েন্টে ১টা পড ১০০% লোড নিচ্ছে আর বাকি ৪টা পড খালি! কারণ?", "You scaled a gRPC backend from 1 to 5 pods behind a K8s ClusterIP, yet 1 pod takes 100% traffic. Why?"),
      answer: t("**HTTP/2 Persistent Connection!** K8s `ClusterIP` L4 TCP লেভেলে কানেকশন ব্যালেন্স করে — gRPC সব RPC একই পুরোনো TCP কানেকশনে পাঠায়! সমাধান: **L7 load balancing** (Service Mesh / Envoy Waypoint / headless DNS client-side LB)।", "**HTTP/2 multiplexing!** L4 ClusterIP balances per TCP connection, not per RPC. Use L7 load balancing (mesh/Waypoint or client-side gRPC LB)."),
    },
    visualizerId: "zero-trust",
    visualizerIntro: t("সার্ভিস-টু-সার্ভিস mTLS ও আইডেন্টিটি বাউন্ডারি দেখে নাও।", "Visualize zero-trust service-to-service identity and mTLS boundaries."),
    codeExample: {
      title: t("SPIFFE Identity & Retry Policy Concept — C / Rust / C#", "Mesh Concepts: mTLS Identity & Retries — C / Rust / C#"),
      description: t("সার্ভিস-টু-সার্ভিস আইডেন্টিটি (`spiffe://`) ও ডুপ্লিকেট রিট্রাই সতর্কতা।", "Never stack client retries AND mesh retries blindly."),
      c: {
        code: `/* Mesh retry storm math:
   Client retries=3 * Mesh retries=3 * Downstream retries=3 = 27x load! */
#include <stdio.h>
int main(void) { printf("amplification=%dx\\n", 3*3*3); return 0; }`,
        note: t("ক্লায়েন্ট ও মেশ দুই জায়গায় retry দিলে আউটেজ ২৭x বড় হয়!", "Retry strictly at ONE layer to stop amplification storms."),
       runCmd: "gcc main.c -o main && ./main", },
      rust: {
        code: `fn main() {
    let spiffe = "spiffe://cluster.local/ns/prod/sa/orders-api";
    println!("mTLS identity: {spiffe}");
}`,
        note: t("Istio `ztunnel` Rust-এ লেখা — কম মেমোরি ও মেমোরি-সেফ!", "SPIFFE IDs bind authz to cryptographic workload identity, not IPs."),
       runCmd: "rustc main.rs && ./main", },
      csharp: {
        code: `// Enforce L7 routing only when needed; keep retry budget centralized
int clientRetries = 1, meshRetries = 3;
Console.WriteLine($"Total max attempts = {clientRetries * meshRetries}");`,
        note: t("মেশে mTLS নিলে অ্যাপ কোড থেকে cert রোটেশনের ঝামেলা কমে।", "Offload cert rotation to the mesh control plane."),
       runCmd: "dotnet run", },
    },
    keyTakeaways: [
      { title: t("gRPC/HTTP/2 এর জন্য L4 ClusterIP যথেষ্ট নয় — L7 LB (mesh/Envoy) দরকার।", "Use L7 load balancing for multiplexed HTTP/2 & gRPC."), detail: t("gRPC/HTTP/2 এর জন্য L4 ClusterIP যথেষ্ট নয় — L7 LB (mesh/Envoy) দরকার।", "Use L7 load balancing for multiplexed HTTP/2 & gRPC.") },
      { title: t("Sidecar থেকে Ambient/Linkerd-এ গেলে RAM ও রোলআউট ঝামেলা ব্যাপক কমে।", "Sidecarless Ambient cuts proxy footprint sharply."), detail: t("Sidecar থেকে Ambient/Linkerd-এ গেলে RAM ও রোলআউট ঝামেলা ব্যাপক কমে।", "Sidecarless Ambient cuts proxy footprint sharply.") },
      { title: t("Retry সবসময় **১টি লেয়ারে** রাখো (কখনোই App × Mesh × SDK স্ট্যাক করবে না)।", "Avoid multiplicative retry storms across layers."), detail: t("Retry সবসময় **১টি লেয়ারে** রাখো (কখনোই App × Mesh × SDK স্ট্যাক করবে না)।", "Avoid multiplicative retry storms across layers.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("Istio Ambient", "Istio Ambient"), c: t("কম RAM, অ্যাপ রিস্টার্ট ছাড়াই আপগ্রেড", "Lower overhead, no pod restarts"), rust: t("নতুন আর্কিটেকচার/CNI সতর্কতা", "Newer ops model"), csharp: t("বড় K8s ক্লাস্টার", "Large multi-team clusters") },
      { label: t("No Mesh (App libs)", "No Mesh"), c: t("সিম্পল, কম মুভিং পার্টস", "Fewer cluster components"), rust: t("পলিগ্লট টিমে ডুপ্লিকেট TLS/retry কোড", "Drift across languages"), csharp: t("৫–১০টি সার্ভিসের ছোট টিম", "Small homogeneous teams") },
    ],
    quiz: [
      { id: "sd-sm-1", question: t("Istio Ambient Mesh-এ `ztunnel` কোন লেয়ারে কাজ করে?", "Which network layer does Istio Ambient's `ztunnel` handle?"), options: [t("L7 GraphQL", "L7 GraphQL"), t("L4 (mTLS, TCP routing, telemetry)", "L4 (mTLS, TCP routing, telemetry)"), t("L2 ARP", "L2 ARP"), t("DNS UI", "DNS UI")], correctIndex: 1, explanation: t("L7 HTTP নীতির জন্য আলাদা Waypoint proxy নেমস্পেস অনুযায়ী চলে।", "`ztunnel` handles L4 securely; Waypoints add optional L7."), },
      { id: "sd-sm-2", question: t("K8s `ClusterIP`-এর পেছনে gRPC ট্রাফিক সমানভাবে ভাগ না হওয়ার কারণ?", "Why does gRPC unevenly load-balance behind default K8s ClusterIP?"), options: [t("TLS 1.3 বন্ধ", "TLS bug"), t("HTTP/2 দীর্ঘস্থায়ী ১টি TCP কানেকশনে সব RPC পাঠায়", "L4 balances connections, not HTTP/2 RPC streams"), t("JSON বড়", "Large JSON"), t("CoreDNS ডাউন", "DNS down")], correctIndex: 1, explanation: t("L7 প্রক্সি বা client-side LB সমাধান।", "Use L7 load balancing."), },
      { id: "sd-sm-3", question: t("App SDK-তে 3 retry ও Service Mesh-এ 3 retry থাকলে 1 রিকোয়েস্ট কতবার যাবে?", "Total attempts from 1 failing request if SDK retries 3x AND mesh retries 3x?"), options: [t("3", "3"), t("6", "6"), t("9–16 (multiplicative storm!)", "Multiplicative amplification (up to 16 attempts!)"), t("1", "1")], correctIndex: 2, explanation: t("রিট্রাই স্টর্ম ঠেকাতে ১টি লেয়ারে retry + retry budget রাখো।", "Retry strictly at one layer."), },
      { id: "sd-sm-4", question: t("Service Mesh না নিলে কখন ক্ষতি কম?", "When should a team SKIP installing a service mesh?"), options: [t("৫০+ পলিগ্লট সার্ভিস", "50+ polyglot services"), t("যখন মাত্র ৩–৫টি সার্ভিস ও ১টি ল্যাঙ্গুয়েজ স্ট্যাক আছে", "Small 3–5 service monolith/stack with simple TLS needs"), t("PCI জিরো-ট্রাস্ট অডিট", "Strict zero-trust compliance"), t("ক্যানারি ট্রাফিক স্প্লিট", "Canary routing")], correctIndex: 1, explanation: t("কম সার্ভিসে মেশের অপারেশনাল খরচ লাভের চেয়ে বেশি।", "Don't adopt a service mesh before you feel the problem."), },
    ],
    furtherReading: [REF_ISTIO_AMBIENT],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("মেশ টার্ম:", "Terms:"), terms: [{ term: "mTLS", meaning: t("ক্লায়েন্ট ও সার্ভার দুজনই সার্টিফিকেট দিয়ে নিজেদের প্রমাণ করে।", "Mutual TLS authenticating both ends.") }, { term: "SPIFFE", meaning: t("ক্লাউড-নেটিভ সার্ভিস আইডেন্টিটি স্ট্যান্ডার্ড।", "Cryptographic workload identity URI.") }] },
      naiveExample: { heading: t("Naive: সব সার্ভিসে হার্ডকোডেড IP ও লম্বা-মেয়াদি স্ট্যাটিক API Key", "Naive: Static Keys & L4 gRPC"), intro: t("একটি কী লিক হলেই পুরো ক্লাস্টার কমপ্রোমাইজ।", "Blast radius spans the whole VPC."), lang: "c", code: `/* const PAYMENT_URL = "http://10.0.1.42:8080"; // shared secret header */`, output: `Pod rescheduled -> 503 outage + lateral movement risk`, whyItFailed: [t("IP স্থায়ী নয়, আর স্ট্যাটিক কী রোটেট হয় না।", "Use dynamic discovery + short-lived mTLS certs.")] },
      microSteps: [
        { stepTitle: t("১. Service Discovery", "1. DNS / Registry"), explain: t("CoreDNS বা Consul দিয়ে লাইভ এন্ডপয়েন্ট।", "Health-checked routing."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("ডাইনামিক IP", "Live pool")] },
        { stepTitle: t("২. Ambient L4 mTLS", "2. Zero-Trust L4"), explain: t("`ztunnel` দিয়ে অটো-রোটেটেড mTLS।", "Transparent encryption."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("L4 নিরাপদ", "SPIFFE mTLS")] },
        { stepTitle: t("৩. Optional Waypoint L7", "3. L7 Policies"), explain: t("দরকারমতো gRPC LB ও canary split।", "Pay L7 cost only where needed."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("স্মার্ট কস্ট", "Ambient split")] },
      ],
      traps: [
        { title: t("Trap 1: Double Retry Storm", "Stacked App + Mesh Retries"), severity: "perf", lang: "c", incorrectCode: `/* App retry=3 on POST /charge + Mesh retry=3 on 5xx */`, errorOutput: `DB overwhelmed 12x during brief glitch + duplicate charges!`, correctCode: `/* Retry ONLY idempotent GET/Idempotency-Key calls at ONE layer */`, explanation: t("নন-আইডেমপোটেন্ট POST কখনো অন্ধভাবে রিট্রাই করবে না।", "Keep retries singular and idempotent.") },
        { title: t("Trap 2: Forgetting K8s Liveness vs Mesh", "Sidecar Startup Race"), severity: "crash", lang: "c", incorrectCode: `/* App calls DB at t=0 before proxy finishes starting */`, errorOutput: `CrashLoopBackOff on every fresh pod`, correctCode: `/* Use native sidecar initContainers or Ambient mode */`, explanation: t("Ambient-এ এই sidecar স্টার্টআপ রেসই থাকে না!", "Ambient eliminates pod sidecar lifecycle races.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** Sidecar বনাম Ambient? **Senior:** Short-lived mTLS cert রোটেশন কীভাবে জিরো-ডাউনটাইমে হয়? **Staff+:** ৫০০ সার্ভিসের মাল্টি-ক্লাস্টার মেশে পূর্ব-পশ্চিম (east-west) ফেইলওভার ও locality-weighted routing কীভাবে খরচ কমায়?", "**Staff+:** Use locality-weighted routing to keep traffic in-zone and cut cross-AZ egress bills.") }], checklist: [t("gRPC-তে L7 LB অ্যাক্টিভ।", "L7 LB configured."), t("মেশ রিট্রাই সিঙ্গেল-লেয়ার।", "No stacked retries.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Zero-Trust Migration Plan", "Mini Challenge: Roll Out Ambient Mesh"), prompt: t("১০টি K8s সার্ভিসে অ্যাপ রিস্টার্ট না করে কীভাবে mTLS + gRPC L7 LB চালু করবে তার ৪-ধাপ লিখো।", "Outline a 4-step rollout from plaintext ClusterIP to Ambient mTLS (PERMISSIVE → STRICT) + Waypoint."), hint: t("শুরুতে `PERMISSIVE` মোড দাও যেন লিগ্যাসি কল না ভাঙে।", "Move PERMISSIVE → verify metrics → STRICT."), lang: "c", sampleSolution: `// 1) Enable Ambient ns label 2) PERMISSIVE mTLS 3) Waypoint L7 for gRPC 4) STRICT`, variationTwists: [{ title: t("Cross-AZ Cost", "Locality Routing"), prompt: t("ক্রস-AZ খরচ কমাতে locality-first ফেইলওভার যোগ করো।", "Prefer same-AZ pods first.") }] },
      nextBridge: { text: t("এবার দেখো বিশাল টেক্সট ও প্রোডাক্ট সার্চ ইঞ্জিন: **Inverted Index, BM25 ও OpenSearch/Elasticsearch**!", "Next: inverted indexes, analyzers, BM25 scoring, and sharding at billion-doc scale!"), nextSlug: "sysdesign-search-inverted-index", nextTitle: t("Search & Inverted Index", "Search & Inverted Index") },
    },
  },

  // =========================================================================
  // 4. Search System (Inverted Index, BM25, Elasticsearch / OpenSearch)
  // =========================================================================
  {
    slug: "sysdesign-search-inverted-index",
    stageId: 5,
    order: 543,
    codeMode: "tri-lang",
    title: t(
      "সার্চ সিস্টেম ডিজাইন: Inverted Index, BM25, Sharding ও OpenSearch/Elasticsearch",
      "Search System Design: Inverted Index, BM25, Sharding & OpenSearch",
    ),
    shortTitle: t("Search & Inverted Index", "Search & Inverted Index"),
    summary: t(
      "SQL `LIKE '%term%'` কেন ১ কোটি রো-তে মারা যায়? টোকেনাইজার/স্টেমিং, **Inverted Index + Posting Lists**, **BM25**, Near-Realtime Refresh বনাম Lucene Segment Merge, এবং **`from+size` deep pagination ট্র্যাপ**!",
      "Go beyond SQL `LIKE`: build inverted indexes, analyzers, BM25 relevance scoring, OpenSearch/Elasticsearch shards, Lucene immutable segments, and cursor pagination (`search_after`).",
    ),
    readMinutes: 22,
    difficulty: "Intermediate",
    prerequisites: ["btree-vs-lsm-wal"],
    whyItMatters: t(
      "SQL ডেটাবেসকে সার্চ ইঞ্জিন বানিয়ে `ILIKE '%laptop%'` চালালে পুরো টেবিল স্ক্যান হয়ে DB CPU ১০০% হয়! আর Elasticsearch-এ `from: 50000` দিলেও সব শার্ড ৫০,০১০টা ডকুমেন্ট র‍্যামে টেনে OOM করে!",
      "SQL leading-wildcard queries cause full table scans, while naive `from+size` deep pagination in OpenSearch/Elasticsearch crashes coordinator nodes with OOM.",
    ),
    mentalModel: {
      heading: t("বইয়ের পেছনের সূচিপত্র (Inverted Index)", "Back-of-the-Book Index Mapping Words → Docs"),
      paragraphs: [
        t(
          "**Inverted Index:** সাধারণ টেবিল বলে `Doc 1 → \"running shoes\"`। Inverted Index উল্টো করে রাখে: `\"run\" → [Doc 1, Doc 9]`, `\"shoe\" → [Doc 1, Doc 4]`। `AND` সার্চ মানে ২টি সর্টেড লিস্টের দ্রুত intersection!",
          "**Inverted Index:** Maps normalized tokens to sorted posting lists of document IDs; multi-term queries intersect compressed posting lists in milliseconds.",
        ),
        t(
          "**Near-Realtime (NRT):** Lucene সেগমেন্টগুলো **immutable**। নতুন ডক `refresh_interval` (ডিফল্ট `1s`)-এ সার্চেবল হয়, তাই ইনডেক্সড হওয়ার ১০০ms পরেই খুঁজলে পাওয়া নাও যেতে পারে!",
          "**NRT Semantics:** New writes enter an in-memory buffer and become searchable only after a segment refresh (default ~1s)—making search eventually consistent.",
        ),
      ],
      analogy: t("পুরো ৫০০ পাতার বই পড়া (`LIKE '%word%'`) বনাম পেছনের সূচিপত্র দেখে সরাসরি পাতা নম্বর খুলে ফেলা (Inverted Index)!", "Reading every page vs jumping straight to page numbers in the book's back index."),
    },
    predictPuzzle: {
      prompt: t("৫টি শার্ডের একটি OpenSearch ইনডেক্সে একজন বট `from: 9000, size: 100` কল করল। কো-অর্ডিনেটর নোডে মোট কতটি ডকুমেন্ট হেডার র‍্যামে সর্ট হবে?", "Across 5 shards, a bot requests `from: 9000, size: 100`. How many candidates must the coordinator sort?"),
      answer: t("**৪৫,৫০০টি!** (৫ × ৯,১০০)। এজন্যই Elasticsearch `index.max_result_window = 10,000`-এ ব্লক করে — ডিপ পেজিনেশনে **`search_after`** (cursor) ব্যবহার করো!", "**45,500** (`5 × 9,100`). Use `search_after` cursor pagination instead of deep `from+size`!"),
    },
    visualizerId: "sql-index",
    visualizerIntro: t("ফুল টেবিল স্ক্যান বনাম ইনডেক্স লুকআপের গতির পার্থক্য দেখে নাও।", "Contrast linear scans with indexed lookup selectivity."),
    codeExample: {
      title: t("Mini Inverted Index Lookup — C / Rust / C#", "Inverted Index Posting Intersection — C / Rust / C#"),
      description: t("দুটি সর্টেড পোস্টিং লিস্টের O(n+m) intersection।", "Two-pointer intersection of sorted doc ID posting lists."),
      c: {
        code: `#include <stdio.h>
int main(void) {
    int a[] = {1,4,9,15}, b[] = {2,4,9,20}, i=0, j=0;
    while (i < 4 && j < 4) {
        if (a[i] == b[j]) { printf("%d ", a[i]); i++; j++; }
        else if (a[i] < b[j]) i++; else j++;
    }
    puts(""); return 0;
}`,
        note: t("আসল Lucene skip-pointers ও Roaring Bitmaps দিয়ে আরও দ্রুত করে।", "Production engines accelerate this with skip lists & Roaring bitmaps."),
       runCmd: "gcc main.c -o main && ./main", },
      rust: {
        code: `fn intersect(a: &[u32], b: &[u32]) -> Vec<u32> {
    let (mut i, mut j, mut out) = (0, 0, vec![]);
    while i < a.len() && j < b.len() {
        match a[i].cmp(&b[j]) {
            std::cmp::Ordering::Equal => { out.push(a[i]); i += 1; j += 1; }
            std::cmp::Ordering::Less => i += 1,
            std::cmp::Ordering::Greater => j += 1,
        }
    }
    out
}
fn main() { println!("{:?}", intersect(&[1,4,9,15], &[2,4,9,20])); }`,
        note: t("ডকুমেন্ট ডিলিট হলে তাৎক্ষণিক মোছা হয় না — tombstone বিটসেট দিয়ে হাইড করা হয়।", "Deletions mark immutable segment tombstones until merge."),
       runCmd: "rustc main.rs && ./main", },
      csharp: {
        code: `int[] a = [1,4,9,15], b = [2,4,9,20];
Console.WriteLine(string.Join(",", a.Intersect(b)));`,
        note: t("সার্চ ইনডেক্স সবসময় secondary read projection — Postgres/source-of-truth নয়!", "Keep search as a derived read model fed via CDC/outbox."),
       runCmd: "dotnet run", },
    },
    keyTakeaways: [
      { title: t("Search engine হলো derived read store — primary DB-এর বিকল্প নয়।", "Sync from source-of-truth via CDC/outbox."), detail: t("Search engine হলো derived read store — primary DB-এর বিকল্প নয়।", "Sync from source-of-truth via CDC/outbox.") },
      { title: t("Deep pagination-এ `from+size` নিষিদ্ধ — `search_after` ব্যবহার করো।", "Always paginate deep results via `search_after`."), detail: t("Deep pagination-এ `from+size` নিষিদ্ধ — `search_after` ব্যবহার করো।", "Always paginate deep results via `search_after`.") },
      { title: t("Physical shard size `10–50GB` এর মধ্যে রাখো (oversharding heap নষ্ট করে)।", "Avoid thousands of tiny shards exhausting cluster JVM heap."), detail: t("Physical shard size `10–50GB` এর মধ্যে রাখো (oversharding heap নষ্ট করে)।", "Avoid thousands of tiny shards exhausting cluster JVM heap.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("Postgres FTS (`tsvector` + GIN)", "Postgres FTS (`GIN`)"), c: t("জিরো এক্সট্রা ইনফ্রা, ACID consistency", "ACID consistent, zero sync lag"), rust: t("জটিল BM25/fuzzy/scaling সীমিত", "Limited distributed analytics/BM25"), csharp: t("< ১০M ডকুমেন্টের প্রোডাক্ট", "Small-to-mid catalogs") },
      { label: t("OpenSearch / Elasticsearch", "OpenSearch / Elasticsearch"), c: t("শক্তিশালী BM25, facet, fuzzy, scale", "Scales horizontally with rich scoring"), rust: t("ডুয়াল-রাইট/NRT সিঙ্ক ও JVM টিউনিং", "Sync lag & ops overhead"), csharp: t("বড় ই-কমার্স ও লগ অ্যানালিটিক্স", "Large catalogs & log search") },
    ],
    quiz: [
      { id: "sd-sr-1", question: t("`LIKE '%phone%'` কেন সাধারণ B-Tree ইনডেক্স ব্যবহার করতে পারে না?", "Why can't `LIKE '%phone%'` use a standard B-Tree index?"), options: [t("B-Tree ছোট", "Too small"), t("শুরুতে wildcard থাকলে প্রিফিক্স অর্ডারিং কাজে আসে না", "Leading wildcard breaks prefix sort order"), t("শুধু int সাপোর্ট করে", "Ints only"), t("UTF-8 বাগ", "UTF-8 bug")], correctIndex: 1, explanation: t("Inverted index বা trigram GIN ইনডেক্স এই সমস্যার সমাধান।", "Use inverted indexes or `pg_trgm` GIN."), },
      { id: "sd-sr-2", question: t("OpenSearch-এ ১০০টি ১0MB শার্ড বানানোর বদলে ২টি ৫00MB শার্ড ভালো কেন?", "Why prefer fewer 10–50GB shards over hundreds of tiny 10MB shards?"), options: [t("কম TLS লাগে", "Less TLS"), t("প্রতিটি শার্ডে আলাদা Lucene মেটাডেটা, ফাইল ও JVM heap খরচ হয় (oversharding)", "Each shard consumes JVM heap, FDs, and coordinator scatter-gather overhead"), t("বেশি কপি হয়", "Extra replicas"), t("ফন্ট বদলায়", "Fonts")], correctIndex: 1, explanation: t("Oversharding সার্চ ক্লাস্টার ডাউন করার অন্যতম প্রধান কারণ।", "Keep shard sizes balanced in the tens of GB."), },
      { id: "sd-sr-3", question: t("ডকুমেন্ট ইনডেক্স করে `200 OK` পাওয়ার ঠিক ১০ms পর সার্চে দেখা গেল না। কারণ?", "Search misses a document indexed 10ms ago despite `201 Created`. Why?"), options: [t("ডেটা হারিয়ে গেছে", "Lost write"), t("Lucene Near-Realtime `refresh_interval` (ডিফল্ট `1s`) এখনো হয়নি", "Document awaits the next Lucene refresh cycle (~1s)"), t("DNS ক্যাশ", "DNS"), t("TCP রিট্রাই", "TCP")], correctIndex: 1, explanation: t("রাইটের পর তাৎক্ষণিক রিডের দরকার হলে প্রাইমারি DB থেকে পড়ো।", "Read-after-write flows must hit the primary DB, not the search index."), },
      { id: "sd-sr-4", question: t("একটি সার্চ API-তে বট পেজ ১০০০ চাইলে কীভাবে মেমোরি রক্ষা করবে?", "How do you prevent OOM on deep pagination requests (page 1000)?"), options: [t("বড় JVM দাও", "Bigger heap"), t("`search_after` (cursor) ব্যবহার ও `from+size` ক্যাপ করা", "Enforce `max_result_window` and expose `search_after` cursors"), t("রেপ্লিকা বাড়াও", "Add replicas"), t("Refresh বন্ধ করো", "Stop refresh")], correctIndex: 1, explanation: t("কর্সার পেজিনেশন `O(size)` মেমোরিতে চলে।", "`search_after` keeps coordinator memory constant."), },
    ],
    furtherReading: [REF_OPENSEARCH],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("সার্চ টার্ম:", "Terms:"), terms: [{ term: "BM25", meaning: t("শব্দের ফ্রিকোয়েন্সি, বিরলতা (IDF) ও ডক-দৈর্ঘ্য মিলিয়ে র‍্যাঙ্কিং।", "Probabilistic relevance scoring.") }, { term: "NRT", meaning: t("Near-Realtime — রিফ্রেশ হওয়া পর্যন্ত সামান্য বিলম্ব।", "Searchable after ~1s refresh.") }] },
      naiveExample: { heading: t("Naive: Dual-Write অ্যাপ থেকে DB ও Search-এ", "Naive: Unreliable Dual Writes"), intro: t("Search টাইমআউট হলে DB-তে ডেটা আছে কিন্তু সার্চে চিরতরে মিসিং।", "Index permanently drifts from database."), lang: "c", code: `/* db.save(product); search.index(product); // fails silently on blip! */`, output: `1,420 paid products invisible in store search!`, whyItFailed: [t("অ্যাপ ক্র্যাশ বা নেটওয়ার্ক ব্লিপে ডুয়াল-রাইট কখনোই অ্যাটমিক হয় না।", "Use Transactional Outbox / CDC (Debezium).")] },
      microSteps: [
        { stepTitle: t("১. Analyzers", "1. Tokenize & Stem"), explain: t("Lowercase, synonyms, n-gram/edge_ngram (autocomplete)।", "Match human intent."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("র‍্যাঙ্কিং", "BM25")] },
        { stepTitle: t("২. CDC Pipeline", "2. Outbox / Debezium"), explain: t("DB → Kafka → Bulk indexer (idempotent doc ID)।", "Self-healing sync."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("জিরো ড্রিফট", "Consistent")] },
        { stepTitle: t("৩. Cursor Paging", "3. `search_after`"), explain: t("Deep pagination বন্ধ করে স্থিতিশীল O(1) মেমোরি।", "Protect coordinator."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("OOM-ফ্রি", "Fast page")] },
      ],
      traps: [
        { title: t("Trap 1: Dynamic Mapping Explosion", "10,000 Unbounded JSON Keys"), severity: "crash", lang: "c", incorrectCode: `/* index arbitrary user metadata keys dynamically */`, errorOutput: `Limit of total fields [1000] exceeded — indexing halted!`, correctCode: `/* Set dynamic: false or flatten unknown tags into key/value nested array */`, explanation: t("ইউজার-ডিফাইন্ড কী সরাসরি টপ-লেভেল ম্যাপিংয়ে ঢোকাবে না।", "Guard index mappings against arbitrary key explosions."), },
        { title: t("Trap 2: Leading Wildcard Query", "`*laptop*` Cluster Freeze"), severity: "perf", lang: "c", incorrectCode: `/* wildcard: "*laptop*" on 50M docs */`, errorOutput: `Search thread pool rejected; CPU 100%`, correctCode: `/* Use edge_ngram / ngram analyzer at index time */`, explanation: t("সাবস্ট্রিং সার্চ ইনডেক্স-টাইমে `ngram` দিয়ে প্রি-কম্পিউট করো।", "Shift substring cost from query time to index time.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** `text` বনাম `keyword` ফিল্ড? **Senior:** ইনডেক্স রিম্যাপিং জিরো-ডাউনটাইমে (`_aliases`) কীভাবে করবে? **Staff+:** হট কী (যেমন `iPhone`) এক শার্ডে না জমিয়ে `routing` ও কম্বাইন্ড lexical+vector র‍্যাঙ্কিং কীভাবে ডিজাইন করবে?", "**Staff+:** Build new index, backfill via CDC, test relevance, and swap the alias atomically.") }], checklist: [t("CDC/Outbox দিয়ে সিঙ্ক।", "No naive dual-writes."), t("`search_after` ও dynamic mapping guard।", "Safe mappings & paging.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Alias Zero-Downtime Reindex", "Mini Challenge: E-Commerce Search Pipeline"), prompt: t("১ কোটি প্রোডাক্টের জন্য CDC ইনডেক্সিং, BM25 + autocomplete, ও zero-downtime alias swap ডিজাইন করো।", "Design a CDC-backed product search architecture with safe field mappings and alias cutover."), hint: t("অ্যাপ সরাসরি `products_v1` নয়, `products_read` alias-এ হিট করবে।", "Always query aliases, never versioned index names."), lang: "c", sampleSolution: `// Postgres -> Outbox -> Kafka -> Bulk Indexer -> products_read alias`, variationTwists: [{ title: t("Typo Tolerance", "Fuzzy"), prompt: t("`fuzziness: AUTO` দিয়ে ল্যাটেন্সি ইমপ্যাক্ট মাপো।", "Tune edit distance safely.") }] },
      nextBridge: { text: t("এবার পেমেন্ট ও নেটওয়ার্ক ফেইলিওর থেকে বাঁচার অমূল্য অস্ত্র: **Idempotency Keys, Timeouts ও Backoff with Jitter**!", "Next: Stripe-style Idempotency Keys, AWS retry storm math, and full jitter!"), nextSlug: "sysdesign-idempotency-retry-backoff", nextTitle: t("Idempotency, Retry & Jitter", "Idempotency, Retry & Jitter") },
    },
  },

  // =========================================================================
  // 5. Idempotency, Timeouts, Retries & Exponential Backoff with Jitter
  // =========================================================================
  {
    slug: "sysdesign-idempotency-retry-backoff",
    stageId: 5,
    order: 544,
    codeMode: "tri-lang",
    title: t(
      "Idempotency ও Retry মাস্টারি: Stripe `Idempotency-Key`, Backoff + Full Jitter ও Circuit Breaker",
      "Idempotency & Retries: Stripe Keys, Backoff with Jitter & Circuit Breakers",
    ),
    shortTitle: t("Idempotency, Retry & Jitter", "Idempotency, Retry & Jitter"),
    summary: t(
      "নেটওয়ার্কে ‘একবারও নয়’ বা ‘দুইবার’ স্বাভাবিক! Stripe-এর মতো **`Idempotency-Key` স্টেট মেশিন**, AWS Builders' Library **Exponential Backoff + Full Jitter**, Retry Budget ও Circuit Breaker।",
      "Guarantee once-only side effects over unreliable networks using atomic `Idempotency-Key` records, timeouts, AWS Full Jitter backoff, retry budgets, and circuit breakers.",
    ),
    readMinutes: 24,
    difficulty: "Advanced",
    prerequisites: ["sysdesign-distributed-tx-saga-outbox"],
    whyItMatters: t(
      "পেমেন্ট সার্ভার টাকা কেটে রেসপন্স পাঠানোর আগেই Wi-Fi ড্রপ করল! ক্লায়েন্ট retry করলে **ডাবল চার্জ**! আর ১,০০০ ক্লায়েন্ট একসাথে fixed backoff-এ retry করলে সাময়িক গ্লিচ **Retry Storm** হয়ে পুরো সাইট ডাউন করে!",
      "Ambiguous timeouts cause double charges without idempotency keys, and synchronized retries turn tiny blips into catastrophic self-inflicted DDoS storms.",
    ),
    mentalModel: {
      heading: t("রসিদ নম্বর (`Idempotency-Key`) + র‍্যান্ডম অপেক্ষা (Jitter)", "Receipt Token + Desynchronized Retries"),
      paragraphs: [
        t(
          "**`Idempotency-Key` স্টেট মেশিন:** ক্লায়েন্ট প্রতি চেকআউটে একটি UUID পাঠায়। সার্ভার DB-তে `(tenant_id, key)` UNIQUE ইনসার্ট করে `IN_PROGRESS` রাখে → কাজ শেষে রেসপন্স সংরক্ষণ করে `COMPLETED` করে। একই key + ভিন্ন payload এলে **`422`** দাও!",
          "**Atomic Key Table:** Insert `(tenant_id, key, payload_hash, state)` under a UNIQUE constraint. Replay cached response on `COMPLETED`; return `409` on concurrent `IN_PROGRESS`; reject `422` if body hash differs.",
        ),
        t(
          "**AWS Full Jitter:** `sleep = random(0, min(cap, base * 2^attempt))`। জিটর ছাড়া ১০০০ ক্লায়েন্ট ঠিক `2s, 4s, 8s`-এ একসাথে আঘাত করে থান্ডারিং হার্ড বানায়!",
          "**Full Jitter:** Spreading retries uniformly across `[0, cap)` flattens synchronized spikes and gives recovering backends breathing room.",
        ),
      ],
      analogy: t("দোকানদারকে একই টোকেন নম্বর দেখালে সে দ্বিতীয়বার টাকা না কেটে আগের রসিদটাই ফটোকপি করে দেয় — আর ১০০ জন একসাথে দরজা না ধাক্কিয়ে একে একে একটু দেরি করে (Jitter) আসে!", "Same receipt token replays the result; random arrival times prevent crowd crushes."),
    },
    predictPuzzle: {
      prompt: t("১টি ডাউন সার্ভারে ১০০ms-এ ১০,০০০ ক্লায়েন্ট `backoff = 2^attempt` (জিটর ছাড়া) রিট্রাই করল। ২য় ও ৪র্থ সেকেন্ডে ট্রাফিক গ্রাফ কেমন দেখাবে?", "10,000 clients retry a blip using exponential backoff *without* jitter. What does the traffic graph look like?"),
      answer: t("**বিশাল ধারালো স্পাইক (synchronized waves)!** সবাই একই সময়ে জেগে উঠে একই মিলিসেকেন্ডে হিট করে সার্ভারকে বারবার মেরে ফেলে। Full Jitter এই ঢেউ সমান করে দেয়!", "**Sharp synchronized spikes!** All 10,000 wake up together at 1s, 2s, 4s, repeatedly knocking the server back over."),
    },
    visualizerId: "dotnet-resilience-cache",
    visualizerIntro: t("টাইমআউট, রিট্রাই, জিটর ও সার্কিট ব্রেকার কীভাবে কাজ করে দেখো।", "Watch retries, jitter, and circuit-breaker states interact."),
    codeExample: {
      title: t("Full Jitter Backoff Math — C / Rust / C#", "Exponential Backoff with Full Jitter — C / Rust / C#"),
      description: t("AWS Builders' Library রেকমেন্ডেড ফর্মুলা।", "Desynchronize retries cleanly across `[0, min(cap, base * 2^attempt))`."),
      c: {
        code: `#include <stdio.h>
#include <stdlib.h>
int full_jitter_ms(int base, int cap, int attempt) {
    int exp = base << (attempt > 10 ? 10 : attempt);
    int hi = exp < cap ? exp : cap;
    return hi > 0 ? rand() % hi : 0;
}
int main(void) { printf("sleep=%dms\\n", full_jitter_ms(100, 5000, 3)); return 0; }`,
        note: t("ক্যাপ ও attempt ক্ল্যাম্প না করলে integer overflow হয়!", "Always clamp exponent shift to avoid signed overflow."),
       runCmd: "gcc main.c -o main && ./main", },
      rust: {
        code: `fn max_backoff_ms(base: u64, cap: u64, attempt: u32) -> u64 {
    base.saturating_mul(1u64.checked_shl(attempt).unwrap_or(u64::MAX)).min(cap)
}
fn main() { println!("window=[0, {}ms]", max_backoff_ms(100, 5000, 3)); }`,
        note: t("আসল সার্ভিসে `rand::thread_rng().gen_range(0..=hi)` নাও।", "Multiply by uniform random sample in `[0, max]`."),
       runCmd: "rustc main.rs && ./main", },
      csharp: {
        code: `int MaxBackoff(int baseMs, int capMs, int attempt) =>
    Math.Min(capMs, baseMs * (1 << Math.Min(attempt, 10)));
Console.WriteLine($"sleep={Random.Shared.Next(MaxBackoff(100, 5000, 3))}ms");`,
        note: t("প্রোডাকশনে `Polly` v8 / `Microsoft.Extensions.Resilience` ডিফল্টেই Full Jitter দেয়।", ".NET Resilience pipelines ship jitter built-in."),
       runCmd: "dotnet run", },
    },
    keyTakeaways: [
      { title: t("সব মিউটেশন API (`POST /payments`, `/orders`) `Idempotency-Key` + `payload_hash` যাচাই করবে।", "Guard all side-effecting POSTs with atomic idempotency records."), detail: t("সব মিউটেশন API (`POST /payments`, `/orders`) `Idempotency-Key` + `payload_hash` যাচাই করবে।", "Guard all side-effecting POSTs with atomic idempotency records.") },
      { title: t("জিটর ছাড়া এক্সপোনেনশিয়াল ব্যাকঅফ প্রোডাকশনে অ্যান্টি-প্যাটার্ন।", "Always pair exponential backoff with Full Jitter."), detail: t("জিটর ছাড়া এক্সপোনেনশিয়াল ব্যাকঅফ প্রোডাকশনে অ্যান্টি-প্যাটার্ন।", "Always pair exponential backoff with Full Jitter.") },
      { title: t("Retry Budget (~10% of total traffic) এবং Circuit Breaker দিয়ে ডাউন ডিপেন্ডেন্সি বাঁচাও।", "Add retry budgets so failing calls never consume 100% capacity."), detail: t("Retry Budget (~10% of total traffic) এবং Circuit Breaker দিয়ে ডাউন ডিপেন্ডেন্সি বাঁচাও।", "Add retry budgets so failing calls never consume 100% capacity.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("DB UNIQUE `idempotency_keys`", "DB UNIQUE Table"), c: t("ACID, একই TX-এ অর্ডার + কী", "Atomic with business writes"), rust: t("TTL ক্লিনআপ জব লাগে", "Needs expiry cleanup"), csharp: t("পেমেন্ট ও অর্ডার", "Financial/critical mutations") },
      { label: t("Redis `SET NX EX`", "Redis `SET NX EX`"), c: t("আল্ট্রা-ফাস্ট", "Sub-ms lookup"), rust: t("ফেইলওভারে কী হারাতে পারে", "Volatile across failover"), csharp: t("নন-ক্রিটিকাল ডি-ডুপ", "Low-risk webhook dedup") },
    ],
    quiz: [
      { id: "sd-ir-1", question: t("একই `Idempotency-Key` দিয়ে ইউজার যদি **ভিন্ন এমাউন্ট** (`$10` তারপর `$99`) পাঠায়, কী রিটার্ন করবে?", "Client reuses an `Idempotency-Key` with a *different* request body (`$10` then `$99`). Correct HTTP response?"), options: [t("`200 OK` (নতুন চার্জ)", "Charge $99"), t("`422 Unprocessable Entity` / `400` (payload hash mismatch)", "Reject with 422/400 on payload hash mismatch"), t("`204 No Content`", "204"), t("`500`", "500")], correctIndex: 1, explanation: t("সর্বদা `request_hash` চেক করো যেন ভুল রিট্রাই সাইলেন্টলি ভুল টাকা না দেখায়।", "Compare request body hash against the stored record."), },
      { id: "sd-ir-2", question: t("`IN_PROGRESS` অবস্থায় থাকা একই key-তে ২য় রিকোয়েস্ট এলে কী করবে?", "A duplicate request arrives while the first request with the same key is still `IN_PROGRESS`. Best response?"), options: [t("আবার চার্জ করো", "Execute again"), t("`409 Conflict` (with `Retry-After`) — দ্বিতীয়বার এক্সিকিউট করবে না", "Return 409 Conflict with Retry-After"), t("সাইলেন্ট `200 {}`", "Silent empty 200"), t("DB ড্রপ", "Abort")], correctIndex: 1, explanation: t("কনকারেন্ট ডাবল-এক্সিকিউশন আটকানোই আসল কাজ।", "Prevent concurrent execution of the same mutation."), },
      { id: "sd-ir-3", question: t("কোন HTTP স্ট্যাটাস কোডটি রিট্রাই করা **নিরাপদ নয়**?", "Which status code should a client normally NOT auto-retry?"), options: [t("`503 Service Unavailable`", "`503`"), t("`429 Too Many Requests` (after Retry-After)", "`429`"), t("`400 Bad Request` / `401` / `422`", "`400` / `401` / `422`"), t("Transient TCP reset", "TCP reset")], correctIndex: 2, explanation: t("ক্লায়েন্ট এরর (4xx, 408/429 ছাড়া) রিট্রাই করলে প্রতিবার একই ফেল হবে।", "Never retry deterministic 4xx validation errors."), },
      { id: "sd-ir-4", question: t("Circuit Breaker-এর `HALF_OPEN` স্টেটের কাজ কী?", "Purpose of the `HALF_OPEN` state in a circuit breaker?"), options: [t("সব ট্রাফিক ব্লক রাখা", "Block forever"), t("অল্প ১–২টি টেস্ট রিকোয়েস্ট পাঠিয়ে দেখা ডিপেন্ডেন্সি ঠিক হয়েছে কি না", "Send limited probe requests to test recovery before closing"), t("TLS বন্ধ করা", "Disable TLS"), t("ক্যাশ মুছে ফেলা", "Flush cache")], correctIndex: 1, explanation: t("ফুল ট্রাফিক একসাথে ছাড়লে আবার ক্র্যাশ হতে পারে — তাই প্রোব রিকোয়েস্ট।", "Gradually verify health before reopening full traffic."), },
    ],
    furtherReading: [REF_STRIPE_IDEM, REF_AWS_RETRY],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("রেজিলিয়েন্স টার্ম:", "Terms:"), terms: [{ term: "Idempotency", meaning: t("একই অপারেশন ১ বার বা ৫ বার চালালেও ফাইনাল স্টেট একই থাকে।", "Same state regardless of retry count.") }, { term: "Full Jitter", meaning: t("`[0, backoff)` রেঞ্জ থেকে র‍্যান্ডম ডিলে বেছে নেওয়া।", "Randomizes retry wait times.") }] },
      naiveExample: { heading: t("Naive: Fixed 1s Retry + No Idempotency Key", "Naive: Double Charge + Thundering Herd"), intro: t("পেমেন্ট গেটওয়ে ৫ সেকেন্ডে ধীর হতেই ডাবল চার্জ + ৪x ট্রাফিক স্টর্ম।", "Outage self-amplifies."), lang: "c", code: `/* for (i=0; i<3; i++) { post("/charge", body); sleep(1); } */`, output: `Customer charged 3x + payment DB pegged at 100% CPU`, whyItFailed: [t("কোনো key নেই, জিটর নেই, retry budget নেই।", "Combine atomic keys, full jitter, and strict timeouts.")] },
      microSteps: [
        { stepTitle: t("১. Atomic Key Row", "1. UNIQUE Key Constraint"), explain: t("`INSERT ... ON CONFLICT DO NOTHING` দিয়ে লক ক্লেইম।", "Single writer wins."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("নো ডুপ", "Atomic")] },
        { stepTitle: t("২. Full Jitter + Timeout", "2. Jitter & Deadlines"), explain: t("টাইমআউট + `random(0, min(cap, base*2^n))`।", "Smooth retries."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("ফ্ল্যাট গ্রাফ", "No wave")] },
        { stepTitle: t("৩. TTL Cleanup", "3. Expiry Policy"), explain: t("২৪–৭২ ঘণ্টা পরে পুরোনো key প্রুন করো।", "Bounded table size."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("ক্লিন DB", "Healthy disk")] },
      ],
      traps: [
        { title: t("Trap 1: Checking Redis Before DB Insert", "Check-Then-Insert Race"), severity: "crash", lang: "c", incorrectCode: `/* if (!db.exists(key)) { chargeCard(); db.insert(key); } */`, errorOutput: `2 concurrent requests both pass exists() -> double charge!`, correctCode: `/* INSERT (key, 'IN_PROGRESS') UNIQUE first inside DB TX! */`, explanation: t("ইউনিক কনস্ট্রেইন্ট দিয়ে আগে ক্লেইম করো, পরে চার্জ করো।", "Let the DB UNIQUE constraint arbitrate atomically."), },
        { title: t("Trap 2: Caching 500s Permanently", "Poisoned Idempotency Cache"), severity: "perf", lang: "c", incorrectCode: `/* saveResponse(key, 503_body) // client permanently stuck! */`, errorOutput: `Retries forever return cached 503 after service recovers`, correctCode: `/* Persist definitive outcomes (2xx/4xx); delete/expire on retryable transient failures */`, explanation: t("ট্রানজিয়েন্ট ৫0৩ পার্মানেন্টলি ক্যাশ করবে না।", "Only freeze definitive results, not transient outages.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** `PUT` বনাম `POST` idempotency? **Senior:** External PSP-তে (Stripe) টাকা কেটে নেওয়ার ঠিক পর আমাদের DB ক্র্যাশ হলে কীভাবে রিকভার করবে? **Staff+:** Recovery Points (Stripe স্টাইল) দিয়ে মাল্টি-স্টেপ পেমেন্ট চেকআউট ক্র্যাশ-সেফ কীভাবে বানাবে?", "**Staff+:** Persist forward-only atomic recovery points and pass our own deterministic idempotency key to the downstream PSP too.") }], checklist: [t("`payload_hash` যাচাই সক্রিয়।", "Body hash checked."), t("Full Jitter + single-layer retry।", "No storm risk.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Crash-Safe Idempotency Table", "Mini Challenge: Atomic Idempotency Middleware"), prompt: t("Postgres `idempotency_keys` স্কিমা ও `IN_PROGRESS / COMPLETED / 409 / 422` লজিক লেখো।", "Design the table schema and state transition pseudo-code handling replays, 409s, and 422 mismatches."), hint: t("Primary Key = `(tenant_id, idem_key)`।", "Always scope keys per tenant!"), lang: "c", sampleSolution: `// PK (tenant_id, idem_key) + body_sha256 + status + response_jsonb + expires_at`, variationTwists: [{ title: t("Stale Lock", "Crashed Worker"), prompt: t("একটি `IN_PROGRESS` রো ১০ মিনিট আটকে থাকলে কীভাবে নিরাপদে রিকভার করবে?", "Use lease expiry + PSP status check before retry.") }] },
      nextBridge: { text: t("এবার ট্রাফিক কন্ট্রোলের ৫টি অ্যালগরিদম একসাথে: **Token Bucket, Leaky Bucket ও Sliding Window**!", "Next: deep comparison of all 5 rate-limiter algorithms with atomic Redis Lua!"), nextSlug: "sysdesign-rate-limiter-variants", nextTitle: t("Rate Limiter Variants", "Rate Limiter Variants") },
    },
  },
];
