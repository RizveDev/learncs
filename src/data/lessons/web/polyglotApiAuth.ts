import type { BiText, LessonData } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

export const POLYGLOT_API_AUTH_LESSONS: LessonData[] = [
  // =========================================================================
  // LESSON 1: backend-rest-grpc-graphql
  // =========================================================================
  {
    slug: "backend-rest-grpc-graphql",
    stageId: 9,
    order: 901,
    codeMode: "polyglot-backend",
    title: t(
      "অ্যাপ ও সার্ভারের কথা বলার নিয়ম: REST (RFC 9457), gRPC ও GraphQL — শূন্য থেকে Fellow",
      "API Protocols Deep Dive: REST (RFC 9457), gRPC & GraphQL — Zero to Fellow",
    ),
    shortTitle: t("REST vs gRPC vs GraphQL", "REST vs gRPC vs GraphQL"),
    summary: t(
      "একটি Foodpanda অর্ডার কীভাবে ফোন থেকে সার্ভারে এবং সার্ভার থেকে পেমেন্ট সার্ভিসে যায়? শূন্য থেকে শুরু করে **REST (`RFC 9457`, `ETag`, `Idempotency-Key`, SSE)**, **gRPC (৪টি স্ট্রিমিং মোড, Deadlines, Keepalive, Request Hedging)** এবং **GraphQL (DataLoader, Trusted Documents, Alias/Depth/Complexity DoS প্রতিরক্ষা ও Federation)** — সবকিছু **`Python | Go | Node.js`**-এ হাতে-কলমে শিখো।",
      "How does a Foodpanda order travel from mobile phone to API edge to payment microservices? Master **REST (`RFC 9457`, `ETag`, `Idempotency-Key`, SSE)**, **gRPC (4 streaming modes, deadlines, keepalive, hedging)**, and **GraphQL (DataLoader, Trusted Documents, alias/depth/complexity defense & federation)** in **`Python | Go | Node.js`** from L0 to L9+.",
    ),
    readMinutes: 30,
    difficulty: "Intermediate",
    prerequisites: ["ipv4-tcp-tls-handshake"],
    whyItMatters: t(
      "নতুনরা সব জায়গাতেই চোখ বন্ধ করে REST JSON বানায় — ফলে মোবাইলে অতিরিক্ত ডেটা খরচ হয়, মাইক্রোসার্ভিসের মধ্যে ল্যাটেন্সি বেড়ে যায়, অথবা GraphQL চালু করে ১ সপ্তাহেই Alias DoS-এ ডেটাবেস ক্র্যাশ করে! কোন ওয়ার্কলোডে কোন প্রোটোকল বাছতে হবে, আর এরর/টাইমআউট/ক্যান্সেলেশন/স্কিমা বিবর্তন কীভাবে সামলাতে হবে — এটিই জুনিয়র থেকে প্রিন্সিপাল ব্যাকএন্ড ইঞ্জিনিয়ারের মূল পার্থক্য।",
      "Defaulting blindly to one API style wastes mobile bandwidth, bloats internal microservice latency, or crashes databases with unguarded GraphQL alias bombs. Picking the right contract—and hardening errors, idempotency, deadlines, and schema evolution—separates junior CRUD writers from Staff/Principal backend architects.",
    ),
    mentalModel: {
      heading: t(
        "Foodpanda রেস্টুরেন্টে ৩ রকমের অর্ডার-ভাষা!",
        "Three Ways to Order at a Restaurant: REST, gRPC & GraphQL",
      ),
      paragraphs: [
        t(
          "**`L0–L2` Absolute Zero:** তুমি যখন Foodpanda অ্যাপে *“বিরিয়ানি”* সার্চ করো, তোমার ফোন সার্ভারকে একটা প্রশ্ন (**Request**) পাঠায় আর সার্ভার উত্তর (**Response**) ফেরত দেয়। এই প্রশ্ন-উত্তরের স্ট্যান্ডার্ড নিয়মকে বলে **API Protocol**। দুনিয়ায় সবচেয়ে জনপ্রিয় ৩টি নিয়ম হলো REST, gRPC ও GraphQL।",
          "**`L0–L2` Absolute Zero:** Every time you tap *“Biryani”* in Foodpanda, your phone sends a **Request** and the server returns a **Response**. The agreed grammar for that conversation is an **API protocol**. The three industry pillars are REST, gRPC, and GraphQL.",
        ),
        t(
          "**REST = মেনু কার্ডের নির্দিষ্ট ডিশ (`GET /restaurants/42/menu`):** সবচেয়ে পরিচিত, ব্রাউজার ও CDN-এ সরাসরি ক্যাশ হয় (`ETag`, `Cache-Control`)। পাবলিক API ও ওয়েবসাইটের জন্য সেরা। আধুনিক প্রোডাকশন REST-এ এলোমেলো এরর JSON-এর বদলে **`RFC 9457` Problem Details** (`application/problem+json`) এবং পেমেন্ট রিট্রাইয়ে ডাবল চার্জ ঠেকাতে **`Idempotency-Key`** হেডার ব্যবহার করা হয়। রিয়েল-টাইম একমুখী আপডেটে **SSE (Server-Sent Events)** বা **Webhooks** দারুণ কাজ করে।",
          "**REST = Fixed Menu Items (`GET /restaurants/42/menu`):** Resource-oriented, universal across browsers, natively cached by CDNs (`ETag`, `Cache-Control`). Modern production REST standardizes errors with **`RFC 9457` Problem Details** (`application/problem+json`), guards retry-safe mutations with **`Idempotency-Key`**, and pushes unidirectional updates via **SSE** or **Webhooks**.",
        ),
        t(
          "**gRPC = কিচেনের ভেতর ওয়াকি-টকির শর্টকোড (HTTP/2 + Protobuf):** যখন `Order Service` আর `Payment Service` নিজেদের মধ্যে সেকেন্ডে ৫০,০০০ বার কথা বলে, তখন বড় JSON টেক্সট পাঠানো অপচয়। gRPC ছোট বাইনারি **Protobuf** পেলোড ব্যবহার করে এবং ৪টি নেটিভ মোড দেয়: *Unary, Server Streaming, Client Streaming, Bidirectional Streaming*। **বড় সত্য:** ক্লায়েন্ট `DEADLINE_EXCEEDED` দিয়ে কল বাতিল করলেও সার্ভার কাজ শেষ করে টাকা কেটে ফেলতে পারে — *Cancellation কখনোই আগের side-effect rollback করে না!* (`grpc.io` core concepts)।",
          "**gRPC = Kitchen Walkie-Talkie Shorthand (HTTP/2 + Protobuf):** For high-frequency internal hops (`Order ↔ Payment`), verbose JSON wastes CPU and bytes. gRPC packs binary **Protobuf** over multiplexed HTTP/2 with four modes (Unary, Server/Client/Bi-di streaming). **Critical truth:** client and server terminate independently—cancelling on `DEADLINE_EXCEEDED` stops *further* work but **never rolls back already-committed side effects** (`grpc.io`).",
        ),
        t(
          "**GraphQL = কাস্টম বুফে অর্ডার (যা চাও ঠিক তাই নাও):** মোবাইল ড্যাশবোর্ডে শুধু নাম আর দাম চাইলে REST-এ অনেক অপ্রয়োজনীয় ফিল্ড আসে (**Over-fetching**) বা ৫টা আলাদা API ডাকতে হয় (**Under-fetching**)। GraphQL-এ ক্লায়েন্ট ঠিক প্রয়োজনীয় ফিল্ড চায়। কিন্তু `graphql.org/learn/security/` অনুযায়ী এর সবচেয়ে বড় ঝুঁকি হলো **DoS ও N+1** — তাই প্রোডাকশনে **DataLoader**, **Trusted Documents** (build-time allowlist hash + `GET` CDN caching), **Depth/List-Depth/Alias/Batch Limits**, **Weighted Complexity**, এবং **Business-Logic-Layer Rate Limiting** বাধ্যতামূলক।",
          "**GraphQL = Custom Buffet Plate (Ask Exactly for What You Need):** Solves over-fetching and under-fetching for rich mobile/web screens. Yet `graphql.org` highlights two critical traps: cascading **N+1** queries (fixed by request-scoped **DataLoader**) and malicious graph queries that bypass request-count rate limits—requiring **Trusted Documents** (hashed allowlists over HTTP `GET` for CDN caching), **depth/list-depth/alias/batch limits**, and **weighted complexity scoring**.",
        ),
      ],
      analogy: t(
        "REST হলো রেস্টুরেন্টের প্রিন্টেড মেনু, gRPC হলো ওয়েটার আর শেফের মধ্যে দ্রুত বাইনারি কোড (“#42 × 2!”), আর GraphQL হলো নিজের প্লেটে ঠিক কোন কোন আইটেম নেবে তা বলে দেওয়া — তবে প্লেটে ১০০টা বিরিয়ানি (Alias Bomb) চাইলে ক্যাশিয়ারকে (Complexity Limiter) থামাতেই হবে!",
        "REST is the printed menu, gRPC is kitchen shorthand (`#42 x 2!`), and GraphQL is ordering custom exact fields—provided your server stops someone ordering 100 nested aliases at once!",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি GraphQL সার্ভারে তুমি REST-এর মতোই IP প্রতি মিনিটে ১০০টি HTTP রিকোয়েস্টের Rate Limit বসালে। তবুও একজন অ্যাটাকার মাত্র **১টি HTTP POST** পাঠিয়ে তোমার ডেটাবেস ১০০% CPU করে ডাউন করে দিল! কীভাবে?",
        "You put a classic rate limit of 100 req/min on your `/graphql` endpoint. Yet an attacker crashes your DB with **just ONE HTTP POST**! How?",
      ),
      answer: t(
        "কারণ GraphQL-এ **১টি HTTP রিকোয়েস্টের ভেতরেই** নেস্টেড লিস্ট (`user { friends { friends { ... } } }`), **Alias Bomb** (`a1: user(id:1) {...} a2: user(id:2) {...} ... a500:`) অথবা বিশাল **Batch array** পাঠানো যায়! তাই GraphQL-এ শুধু নেটওয়ার্ক-লেয়ার request count কাজ করে না — **Trusted Documents + Depth/Alias/Batch Limit + Weighted Query Complexity** (business-logic-layer rate limiting) দিতে হয়।",
        "Because **one GraphQL HTTP request** can hide deeply nested lists, 500 aliased fields (`a1: ... a500:`), or a huge batch payload! Network-layer request counting fails completely; you must enforce **Trusted Documents, depth/list-depth/alias/batch limits, and weighted query complexity**.",
      ),
    },
    visualizerId: "api-cache-stampede",
    visualizerIntro: t(
      "নিচের ল্যাবে **`REST vs gRPC vs GraphQL`** ট্যাবে ক্লিক করে প্রতিটি প্রোটোকলের পেলোড সাইজ, রাউন্ড-ট্রিপ, CDN ক্যাশিং ও প্রধান ফাঁদ পাশাপাশি তুলনা করো।",
      "Switch to the **`REST vs gRPC vs GraphQL`** tab below to compare wire payload size, round-trips, CDN caching, streaming modes, and production traps.",
    ),
    codeExample: {
      title: t(
        "RFC 9457 Problem Details + Idempotency-Key + gRPC Deadline (Python · Go · Node.js)",
        "RFC 9457 Problem Details + Idempotency-Key + gRPC Deadline (Python · Go · Node.js)",
      ),
      description: t(
        "একই অর্ডার API-তে কীভাবে স্ট্যান্ডার্ড এরর (`RFC 9457`), ডাবল-পেমেন্ট ঠেকাতে `Idempotency-Key` এবং প্রোটোকল-নিরপেক্ষ হেলথ/ডেডলাইন প্যাটার্ন লেখা হয় তা ৩ ভাষায় দেখো।",
        "See production-grade `RFC 9457` errors, `Idempotency-Key` replay safety, and deadline propagation across Python (FastAPI), Go, and Node.js (TypeScript).",
      ),
      python: {
        code: `from fastapi import FastAPI, Header, HTTPException
from fastapi.responses import JSONResponse

app = FastAPI()
IDEMPOTENCY_STORE: dict[str, dict] = {}  # Use Redis/Postgres in production

def problem_response(status: int, prob_type: str, title: str, detail: str, instance: str):
    return JSONResponse(
        status_code=status,
        media_type="application/problem+json",  # RFC 9457
        content={
            "type": f"https://api.food.test/probs/{prob_type}",
            "title": title,
            "status": status,
            "detail": detail,
            "instance": instance,
        },
    )

@app.post("/v1/orders")
async def place_order(
    item: str,
    idempotency_key: str | None = Header(default=None, alias="Idempotency-Key"),
):
    if not idempotency_key:
        return problem_response(400, "missing-idempotency", "Missing Key",
                                "Idempotency-Key header is required.", "/v1/orders")
    if idempotency_key in IDEMPOTENCY_STORE:
        return IDEMPOTENCY_STORE[idempotency_key]  # Safe retry!

    if item.lower() == "kacchi" and False:  # stock check placeholder
        return problem_response(409, "sold-out", "Item Sold Out",
                                f"{item} is out of stock.", "/v1/orders")

    result = {"order_id": "ord_881", "item": item, "status": "CONFIRMED"}
    IDEMPOTENCY_STORE[idempotency_key] = result
    return result`,
        note: t(
          "`application/problem+json` (RFC 9457) দিলে যেকোনো ক্লায়েন্ট এক নিয়মেই এরর বুঝতে পারে। প্রোডাকশনে `IDEMPOTENCY_STORE` হবে Redis/DB-তে atomic unique constraint সহ।",
          "Returning `application/problem+json` (RFC 9457) gives every client a uniform error contract. Back idempotency storage with an atomic DB constraint or Redis lock in production.",
        ),
        runCmd: "uvicorn main:app --reload",
      },
      go: {
        code: `package main

import (
	"context"
	"encoding/json"
	"net/http"
	"sync"
	"time"
)

type Problem struct {
	Type     string \`json:"type"\`
	Title    string \`json:"title"\`
	Status   int    \`json:"status"\`
	Detail   string \`json:"detail"\`
	Instance string \`json:"instance"\`
}

var (
	mu   sync.Mutex
	seen = map[string]map[string]string{}
)

func writeProblem(w http.ResponseWriter, p Problem) {
	w.Header().Set("Content-Type", "application/problem+json") // RFC 9457
	w.WriteHeader(p.Status)
	_ = json.NewEncoder(w).Encode(p)
}

func placeOrder(w http.ResponseWriter, r *http.Request) {
	// Propagate strict deadline into downstream gRPC/DB calls
	ctx, cancel := context.WithTimeout(r.Context(), 150*time.Millisecond)
	defer cancel()

	key := r.Header.Get("Idempotency-Key")
	if key == "" {
		writeProblem(w, Problem{
			Type: "https://api.food.test/probs/missing-key",
			Title: "Missing Idempotency Key", Status: 400,
			Detail: "Send Idempotency-Key for safe retries.", Instance: r.URL.Path,
		})
		return
	}
	mu.Lock()
	if prev, ok := seen[key]; ok {
		mu.Unlock()
		_ = json.NewEncoder(w).Encode(prev)
		return
	}
	res := map[string]string{"order_id": "ord_881", "deadline_ok": "true"}
	if ctx.Err() == nil {
		seen[key] = res
	}
	mu.Unlock()
	_ = json.NewEncoder(w).Encode(res)
}`,
        note: t(
          "Go-তে `context.WithTimeout` সরাসরি gRPC ডেডলাইন (`grpc-timeout`) হিসেবে নিচের সব সার্ভিসে ছড়িয়ে যায় — তবে ক্যান্সেল হওয়ার আগে যে DB commit হয়ে গেছে, সেটি কিন্তু rollback হয় না!",
          "In Go, `context.WithTimeout` automatically propagates as gRPC deadlines across hops—just remember cancellation never rolls back side effects already committed.",
        ),
        runCmd: "go run main.go",
      },
      typescript: {
        code: `import express, { Request, Response } from "express";

const app = express();
app.use(express.json());
const idempStore = new Map<string, { orderId: string; status: string }>();

function sendProblem(res: Response, status: number, slug: string, title: string, detail: string, instance: string) {
  return res.status(status).type("application/problem+json").json({
    type: \`https://api.food.test/probs/\${slug}\`,
    title,
    status,
    detail,
    instance,
  });
}

app.post("/v1/orders", async (req: Request, res: Response) => {
  const key = req.header("Idempotency-Key");
  if (!key) {
    return sendProblem(res, 400, "missing-key", "Missing Key",
      "Idempotency-Key header is required.", req.path);
  }
  const cached = idempStore.get(key);
  if (cached) return res.status(200).json(cached);

  // Use AbortSignal.timeout(150) for downstream fetch/RPC deadlines
  const signal = AbortSignal.timeout(150);
  if (signal.aborted) {
    return sendProblem(res, 504, "timeout", "Upstream Timeout",
      "Order deadline exceeded.", req.path);
  }
  const created = { orderId: "ord_881", status: "CONFIRMED" };
  idempStore.set(key, created);
  return res.status(201).json(created);
});`,
        note: t(
          "Node.js 20+-এ `AbortSignal.timeout(150)` দিয়ে বিল্ট-ইন ডেডলাইন হ্যান্ডেল করা যায়; একই `Idempotency-Key` এলে নতুন অর্ডার না বানিয়ে আগের রেসপন্স ফেরত দাও।",
          "Node.js 20+ supports built-in `AbortSignal.timeout(150)` for deadline propagation; returning the cached result for duplicate `Idempotency-Key` prevents double billing.",
        ),
        runCmd: "npx tsx server.ts",
      },
    },
    keyTakeaways: [
      {
        title: t("হাইব্রিড আর্কিটেকচারই বাস্তব সমাধান", "Hybrid Edge + Mesh Wins in Practice"),
        detail: t(
          "বাইরে ব্রাউজার/মোবাইলের জন্য REST বা GraphQL (Trusted Docs সহ), আর ভেতরের সার্ভিস-টু-সার্ভিস যোগাযোগে gRPC (Protobuf + HTTP/2)।",
          "Expose REST or GraphQL (with Trusted Documents) at the public edge, and run typed binary gRPC internally.",
        ),
      },
      {
        title: t("Error ও Retry কন্ট্রাক্ট স্ট্যান্ডার্ড রাখো", "Standardize Errors & Safe Retries"),
        detail: t(
          "`RFC 9457` Problem Details + `Idempotency-Key` + `ETag` ছাড়া প্রোডাকশন REST অসম্পূর্ণ।",
          "Ship `RFC 9457` Problem Details, `Idempotency-Key`, and conditional `ETag` caching on production REST APIs.",
        ),
      },
      {
        title: t("gRPC Cancellation ≠ Rollback", "gRPC Cancellation Never Rolls Back Side Effects"),
        detail: t(
          "ক্লায়েন্ট ডেডলাইন পেরিয়ে বাতিল করলেও সার্ভার আগের লেখা ডেটা ফিরিয়ে নেয় না — তাই idempotency অপরিহার্য।",
          "Server and client terminate independently; always design downstream writes to be idempotent.",
        ),
      },
    ],
    tradeoffColumns: ["Python (FastAPI)", "Go (net/http · gRPC)", "Node.js (TypeScript)"],
    tradeoffs: [
      {
        label: t("সেরা ব্যবহার", "Sweet Spot"),
        c: t("দ্রুত REST/GraphQL API ও ML/AI সার্ভিসের সাথে ইন্টিগ্রেশন", "Fast REST/GraphQL APIs & AI/ML service integration"),
        rust: t("হাই-থ্রুপুট gRPC মাইক্রোসার্ভিস, গেটওয়ে ও স্ট্রিমিং", "High-throughput gRPC microservices, gateways & streaming"),
        csharp: t("BFF, GraphQL/REST ওয়েব এজ ও রিয়েল-টাইম SSE/WS", "BFF, GraphQL/REST edge layers & real-time SSE/WS"),
      },
      {
        label: t("ডেডলাইন/ক্যান্সেলেশন", "Deadlines & Cancellation"),
        c: t("`asyncio.wait_for` / AnyIO cancel scopes", "AnyIO cancel scopes / `asyncio.wait_for`"),
        rust: t("প্রথম-শ্রেণির `context.Context` (gRPC-তে নেটিভ)", "First-class `context.Context` across HTTP & gRPC"),
        csharp: t("`AbortSignal.timeout()` / `grpc-js` deadlines", "`AbortSignal.timeout()` & `grpc-js` deadlines"),
      },
      {
        label: t("প্রধান সতর্কতা", "Watch Out For"),
        c: t("GIL / CPU-bound সিরিয়ালাইজেশন বটলনেক", "CPU-bound serialization & GIL contention"),
        rust: t("Error wrapping ও strict `.proto` governance", "Verbose error wrapping & strict `.proto` governance"),
        csharp: t("বড় JSON পার্সিংয়ে ইভেন্ট-লুপ ব্লকিং", "Event-loop blocking on huge JSON payloads"),
      },
    ],
    quiz: [
      {
        id: "q-be-api-1",
        question: t("HTTP API-তে কাস্টম এরর ফরম্যাটের বদলে আধুনিক IETF স্ট্যান্ডার্ড কোনটি?", "Which modern IETF standard replaces ad-hoc JSON error formats in HTTP APIs?"),
        options: [
          t("RFC 9457 (`application/problem+json`)", "RFC 9457 (`application/problem+json`)"),
          t("RFC 1918 Private Addressing", "RFC 1918 Private Addressing"),
          t("HTML 404 String Bodies", "HTML 404 String Bodies"),
        ],
        correctIndex: 0,
        explanation: t("RFC 9457 (যা RFC 7807-কে আপডেট করেছে) `type`, `title`, `status`, `detail` ও `instance` ফিল্ডসহ ইউনিফর্ম এরর JSON নির্ধারণ করে।", "RFC 9457 (superseding RFC 7807) defines `type`, `title`, `status`, `detail`, and `instance` under `application/problem+json`."),
      },
      {
        id: "q-be-api-2",
        question: t("gRPC কল চলার সময় ক্লায়েন্ট `DEADLINE_EXCEEDED` দিয়ে কল বাতিল করলে সার্ভারের আগে করা DB write কী হয়?", "When a gRPC client hits `DEADLINE_EXCEEDED` and cancels, what happens to DB writes already executed by the server?"),
        options: [
          t("স্বয়ংক্রিয়ভাবে rollback হয়ে যায়", "They roll back automatically"),
          t("Rollback হয় না — client ও server স্বাধীনভাবে terminate হতে পারে", "They do NOT roll back — client and server terminate independently"),
          t("gRPC DNS রি-সেট করে", "gRPC resets DNS cache"),
        ],
        correctIndex: 1,
        explanation: t("`grpc.io` অনুযায়ী cancellation শুধু বাকি কাজ থামায়; ইতিমধ্যে হয়ে যাওয়া side-effect ফিরিয়ে নেয় না। তাই idempotency অপরিহার্য।", "Per `grpc.io` core concepts, cancellation stops future work but never undoes committed side effects—always pair retries with idempotency."),
      },
      {
        id: "q-be-api-3",
        question: t("GraphQL API-তে মাত্র ১টি HTTP রিকোয়েস্ট দিয়ে DoS অ্যাটাক ঠেকাতে কোন কৌশলটি সবচেয়ে কার্যকর?", "Which layered defense best stops single-request GraphQL DoS attacks (alias bombs & nested lists)?"),
        options: [
          t("শুধু IP প্রতি request-count rate limit", "IP-based request-count rate limiting alone"),
          t("Trusted Documents + Depth/List-Depth/Alias/Batch limit + Weighted Complexity", "Trusted Documents + Depth/List-Depth/Alias/Batch limits + Weighted Complexity"),
          t("শুধু CORS চালু রাখা", "Enabling CORS headers"),
        ],
        correctIndex: 1,
        explanation: t("একটি GraphQL POST-এ শত শত অ্যালিয়াস বা নেস্টেড লিস্ট থাকতে পারে; তাই request count নয়, query shape ও cost সীমিত করতে হয় (`graphql.org`).", "One GraphQL POST can conceal hundreds of aliases or nested lists, so shape/complexity limits and Trusted Documents are mandatory (`graphql.org`)."),
      },
      {
        id: "q-be-api-4",
        question: t("gRPC Metadata-তে কোনো বাইনারি ভ্যালু পাঠাতে হলে হেডার নামের শেষে কী থাকতে বাধ্য?", "What suffix is mandatory on a gRPC metadata key carrying binary values?"),
        options: [t("`-raw`", "`-raw`"), t("`-bin`", "`-bin`"), t("`grpc-`", "`grpc-`")],
        correctIndex: 1,
        explanation: t("`grpc.io` ওয়্যার রুল অনুযায়ী বাইনারি metadata key-এর শেষে `-bin` থাকা বাধ্যতামূলক; `grpc-` প্রিফিক্স gRPC নিজে ব্যবহার করে।", "Binary metadata keys must end in `-bin` (and the `grpc-` prefix is reserved for gRPC internals)."),
      },
      {
        id: "q-be-api-5",
        question: t("প্রোডাকশন GraphQL-এ HTTP CDN ক্যাশিং পাওয়ার আধুনিক নিরাপদ উপায় কোনটি?", "What is the modern secure way to enable HTTP/CDN caching for GraphQL queries?"),
        options: [
          t("সব Mutation-কে `GET` করে দেওয়া", "Convert every mutation into HTTP `GET`"),
          t("Trusted Documents (SHA-256 hash allowlist) HTTP `GET` রিকোয়েস্টে পাঠানো", "Send allowlisted Trusted Document SHA-256 hashes over HTTP `GET`"),
          t("ক্লায়েন্টে raw SQL পাঠানো", "Send raw SQL from browsers"),
        ],
        correctIndex: 1,
        explanation: t("বড় GraphQL query URL-এ আঁটে না এবং নিরাপত্তা ঝুঁকিও বাড়ায়; তাই build-time hashed Trusted Document `GET` দিয়ে পাঠালে CDN ক্যাশিং ও allowlist নিরাপত্তা দুটোই পাওয়া যায়।", "Trusted Documents avoid URL length limits, block arbitrary untrusted queries, and make `GET` responses CDN-cacheable."),
      },
    ],
    furtherReading: [
      { title: "Designing Data-Intensive Applications (Final 2017 Ed.)", author: "Martin Kleppmann", section: t("Ch 4: Encoding and Evolution — REST, RPC, gRPC & Compatibility (pp. 155–158)", "Ch 4: Encoding and Evolution — REST, RPC, gRPC & Compatibility (pp. 155–158)") },
      { title: "API Beginner Guide (EBooks)", author: "Local Library", section: t("Project study material/apibegineer.pdf (p. 47 — REST vs SOAP)", "Project study material/apibegineer.pdf (p. 47 — REST vs SOAP)") },
      { title: "gRPC Core Concepts & Guides", author: "gRPC Project", section: t("Channels, Deadlines, Metadata, Hedging & Metrics", "Channels, Deadlines, Metadata, Hedging & Metrics"), isFree: true, url: "https://grpc.io/docs/what-is-grpc/core-concepts/" },
      { title: "GraphQL Security & Performance", author: "GraphQL Foundation", section: t("Trusted Documents, Alias/Depth Limits & DataLoader", "Trusted Documents, Alias/Depth Limits & DataLoader"), isFree: true, url: "https://graphql.org/learn/security/" },
      { title: "RFC 9457: Problem Details for HTTP APIs", author: "IETF", section: t("Standard HTTP API error payload schema", "Standard HTTP API error payload schema"), isFree: true, url: "https://www.rfc-editor.org/rfc/rfc9457" },
    ],
    deepChapter: {
      primer: {
        title: t("প্রাথমিক পরিভাষা (শূন্য থেকে শুরু)", "Pre-Flight Primer (Zero Assumptions)"),
        intro: t("কঠিন শব্দে ভয় পাওয়ার কিছু নেই — মাত্র ৪টি মূল শব্দ বুঝলেই পুরো অধ্যায় পরিষ্কার:", "Just four terms unlock the entire chapter:"),
        terms: [
          { term: "Idempotency", meaning: t("একই অর্ডার রিকোয়েস্ট নেটওয়ার্ক ভুলে ২ বার গেলেও টাকা মাত্র ১ বার কাটা।", "Repeating the same request produces the exact same side effect once.") },
          { term: "Over / Under-fetching", meaning: t("দরকারের চেয়ে বেশি ডেটা পাওয়া বা ১টি স্ক্রিনের জন্য অনেকবার API ডাকা।", "Getting too much unused data, or needing many extra round-trips.") },
          { term: "Deadline", meaning: t("“এই সময়ের মধ্যে উত্তর না এলে থামো” — পুরো কল-চেইনে ছড়িয়ে পড়া সময়সীমা।", "End-to-end absolute cutoff propagated across downstream RPC hops.") },
          { term: "Trusted Document", meaning: t("সার্ভারে আগে থেকে রেজিস্টার্ড GraphQL query hash — অচেনা query সরাসরি ব্লক!", "Build-time allowlisted GraphQL query hash blocking arbitrary client queries.") },
        ],
      },
      naiveExample: {
        heading: t("সাধারণ ভুল চেষ্টা: নগ্ন REST POST + কাস্টম এরর + কোনো টাইমআউট নেই", "Naive Attempt: Bare REST POST, Ad-Hoc Errors, No Timeout"),
        intro: t("বিগিনাররা প্রায়ই রিট্রাই ও টাইমআউট ছাড়াই পেমেন্ট/অর্ডার POST লেখে:", "A classic bug: retrying payments without idempotency or standardized errors."),
        lang: "python",
        code: `@app.post("/order")
async def create_order(amount: int):
    # Bug 1: No Idempotency-Key -> Wi-Fi drop + retry = DOUBLE CHARGE!
    # Bug 2: No timeout/deadline -> hung Payment API eats all workers!
    charge = await call_payment(amount)
    if not charge["ok"]:
        # Bug 3: Random string error; clients grep text!
        return {"err": "something went wrong pls try again"}
    return {"ok": True}`,
        output: `Client retry #2 after 3G blip:
  -> Charge #1: -320 BDT (committed)
  -> Charge #2: -320 BDT (DUPLICATE CHARGE!)`,
        whyItFailed: [
          t("নেটওয়ার্ক টাইমআউটে ক্লায়েন্ট রিট্রাই করলে একই অর্ডারে ২ বার টাকা কেটে যাবে (`Idempotency-Key` নেই)।", "Network retries silently double-charge without `Idempotency-Key`."),
          t("পেমেন্ট সার্ভিস হ্যাং করলে সব সার্ভার ওয়ার্কার আটকে পুরো সাইট ডাউন হবে (Deadline নেই)।", "Missing deadlines let one slow dependency exhaust all worker pools."),
          t("কাস্টম `{ err: '...' }` মেশিন-রিডেবল নয়; `RFC 9457` ব্যবহার করা উচিত।", "Ad-hoc error strings break automated clients; use `RFC 9457`."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১ (`L3 Junior`): পরিষ্কার Resource + Status Code + `RFC 9457`", "Step 1 (`L3 Junior`): Clean Resource, Status Code & `RFC 9457`"),
          explain: t("একটি ইউনিফর্ম এরর রেসপন্স ফাংশন বানাও এবং `400/404/409/429/503` সঠিকভাবে ব্যবহার করো।", "Standardize error payloads with `application/problem+json` and exact HTTP codes."),
          lang: "typescript",
          code: `res.status(409).type("application/problem+json").json({
  type: "https://api.food.test/probs/sold-out",
  title: "Sold Out", status: 409,
  detail: "Only 0 plates left", instance: "/v1/orders"
});`,
          output: `HTTP/1.1 409 Conflict (Content-Type: application/problem+json)`,
          breakdown: [t("`type` মেশিন-রিডেবল ইউনিক এরর কোড, `detail` মানুষের পড়ার জন্য।", "`type` is a stable machine key; `detail` is human-readable context.")],
        },
        {
          stepTitle: t("ধাপ ২ (`L4 Mid`): Cursor Pagination ও `ETag` ক্যাশিং", "Step 2 (`L4 Mid`): Cursor Pagination & `ETag` Conditional GET"),
          explain: t("বড় টেবিলে `OFFSET 100000` ডেটাবেসকে ধীর করে; Cursor pagination ও `304 Not Modified` ব্যবহার করো।", "Replace slow large offsets with stable keyset cursors and `ETag` revalidation."),
          lang: "go",
          code: `// Keyset cursor: WHERE (created_at, id) < ($1, $2) ORDER BY created_at DESC, id DESC LIMIT 20
if r.Header.Get("If-None-Match") == \`"menu-v14"\` {
    w.WriteHeader(http.StatusNotModified) // 0-byte body!
    return
}
w.Header().Set("ETag", \`"menu-v14"\`)`,
          output: `HTTP/1.1 304 Not Modified (saved 99% bandwidth!)`,
          breakdown: [t("`ETag` মিলে গেলে ব্রাউজার/CDN শূন্য বাইট ডাউনলোডেই cached ডেটা দেখায়।", "Matching `ETag` returns `304` with zero payload bytes.")],
        },
        {
          stepTitle: t("ধাপ ৩ (`L5 Senior`): GraphQL DataLoader + gRPC `.proto` কন্ট্রাক্ট", "Step 3 (`L5 Senior`): GraphQL DataLoader & gRPC `.proto` Evolution"),
          explain: t("N+1 বন্ধে DataLoader ব্যাচিং করো এবং `.proto`-তে কখনোই পুরোনো field number পুনর্ব্যবহার কোরো না (`reserved` ব্যবহার করো)।", "Batch GraphQL lookups per request and mark removed `.proto` numbers `reserved`."),
          lang: "python",
          code: `# Protobuf evolution rule:
# message Order {
#   reserved 3;              // NEVER reuse deleted field #3!
#   string order_id = 1;
#   int64  total_paisa = 2;
# }`,
          output: `Backward & Forward compatible across rolling deploys!`,
          breakdown: [t("`DDIA Ch 4` অনুযায়ী রোলিং ডিপ্লয়ে পুরোনো ও নতুন সার্ভার একই সাথে চলে — তাই ফিল্ড নাম নয়, **ফিল্ড নম্বর** আসল চুক্তি।", "Per DDIA Ch 4, Protobuf evolves by tag number—reusing a tag silently corrupts old readers.")],
        },
      ],
      traps: [
        {
          title: t("GraphQL Alias Bomb / Unbounded List Depth", "GraphQL Alias Bomb & Unbounded List Nesting"),
          severity: "security",
          lang: "typescript",
          incorrectCode: `// No depth, list-depth, alias, or trusted-doc guard!
query {
  a1: user(id: "1") { friends { friends { name } } }
  a2: user(id: "1") { friends { friends { name } } }
  # ... repeated 500 times in ONE HTTP POST
}`,
          errorOutput: `DB Pool Exhausted -> 503 Outage from 1 single request!`,
          correctCode: `// Layered defense (graphql.org/learn/security):
// 1. Trusted Documents allowlist in production
// 2. Separate strict limit for nested LIST fields
// 3. Max aliases <= 10, max batch <= 5, weighted cost cap`,
          explanation: t("শুধু IP rate limit এই আক্রমণ থামাতে পারে না — query shape ও cost অবশ্যই সীমাবদ্ধ করতে হবে।", "Enforce Trusted Documents, alias/batch caps, list-depth caps, and cost scoring."),
        },
        {
          title: t("gRPC Deadlines ছাড়া Unbounded Retries = Retry Storm", "gRPC Retries Without Deadlines Cause Retry Storms"),
          severity: "perf",
          lang: "go",
          incorrectCode: `// No timeout + infinite retry loop on overloaded upstream!
for {
    _, err := client.Charge(context.Background(), req)
    if err == nil { break }
}`,
          errorOutput: `Cascading outage: 10x traffic amplification onto dying Payment DB!`,
          correctCode: `// Bounded deadline + retry budget / exponential backoff + jitter
ctx, cancel := context.WithTimeout(parentCtx, 200*time.Millisecond)
defer cancel()
// Configure gRPC Service Config maxAttempts & hedgingPolicy safely!`,
          explanation: t("স্লো সার্ভারে অন্ধভাবে রিট্রাই করলে লোড বহুগুণ বেড়ে রিকভারি অসম্ভব হয়ে যায়।", "Always propagate deadlines and cap retry amplification via Service Config."),
        },
        {
          title: t("gRPC Binary Metadata-তে `-bin` বাদ দেওয়া", "Missing `-bin` Suffix on Binary gRPC Metadata"),
          severity: "compile-error",
          lang: "go",
          incorrectCode: `md := metadata.Pairs("trace-blob", string([]byte{0x00, 0xFF}))`,
          errorOutput: `rpc error: invalid header field value (corrupted / rejected!)`,
          correctCode: `md := metadata.Pairs("trace-blob-bin", string([]byte{0x00, 0xFF}))`,
          explanation: t("HTTP/2 হেডার টেক্সট-নিরাপদ; তাই gRPC বাইনারি ডেটা base64 এনকোড করতে `-bin` সাফিক্স বাধ্যতামূলক করে।", "gRPC base64-encodes binary metadata only when the key ends with `-bin`."),
        },
      ],
      advancedDive: {
        heading: t("সিনিয়র → স্টাফ → প্রিন্সিপাল → Fellow (`L5–L9+`)", "Senior → Staff → Principal → Fellow (`L5–L9+`)"),
        intro: t("`grpc.io`, `graphql.org` ও `DDIA Ch 4` অনুযায়ী বড় কোম্পানির আসল আর্কিটেকচার সিদ্ধান্তগুলো:", "Production architecture & protocol decisions from official specs:"),
        blocks: [
          {
            title: t("`L5 Senior` · gRPC Channels, Keepalive ও Request Hedging", "`L5 Senior` · gRPC Channels, Keepalive & Request Hedging"),
            body: t("gRPC লং-লিভড HTTP/2 **Channel** মাল্টিপ্লেক্স করে; তাই লুড-ব্যালান্সিং L4 (TCP) করলে সব ট্রাফিক ১টি পডে জমে যায় — **L7 proxy (Envoy)** বা client-side LB লাগবে। `PING` **Keepalive** দিয়ে ডেড কানেকশন দ্রুত ধরা যায়, `Wait-for-Ready` দিয়ে transient reconnect অপেক্ষা করা যায়, আর **Request Hedging** (idempotent read-এর জন্য) টেল-ল্যাটেন্সি (P99) কমায় স্পেকুলেটিভ ডুপ্লিকেট রিকোয়েস্ট পাঠিয়ে।", "Multiplexed HTTP/2 channels break naive L4 load balancing—use L7 (Envoy) or client-side LB. Combine HTTP/2 PING Keepalive, Graceful Shutdown, and `hedgingPolicy` (idempotent reads only) to shave P99 tail latency."),
          },
          {
            title: t("`L6 Staff` · Multi-Team Schema Governance ও GraphQL Federation", "`L6 Staff` · Multi-Team Schema Governance & Federation"),
            body: t("একাধিক টিম যখন একই গ্রাফ বা `.proto` রিপোতে কাজ করে, তখন **breaking-change CI diff (`buf breaking` / GraphQL schema check)**, **nullable-by-default** গ্রাফ ফিল্ড (যাতে ১টি সাব-সার্ভিস মরলে partial data পাওয়া যায়), এবং **Custom Backend Load Metrics** (ORB/gRPC load reporting) দিয়ে স্মার্ট লোড ব্যালান্সিং চালু করতে হয়।", "Enforce `buf breaking` / schema diffs in CI, nullable-by-default GraphQL fields for partial degradation, and gRPC custom backend metrics for load-aware balancing."),
          },
          {
            title: t("`L7 Principal` · Hybrid API Gateway, BFF ও Zero-Downtime Migration", "`L7 Principal` · Hybrid Gateway, BFF & Zero-Downtime Migration"),
            body: t("পাবলিক ক্লায়েন্টের জন্য **BFF (Backend-for-Frontend)** + REST/GraphQL (Trusted Documents সহ), আর ভেতরে **gRPC Service Mesh**। প্রোটোকল মাইগ্রেশনে কখনোই big-bang কাটওভার না করে **Dual-Stack Proxy + Shadow Traffic** দিয়ে সমান আউটপুট যাচাই করা হয়।", "Terminate REST/GraphQL+Trusted Docs at edge BFFs, translate to internal gRPC mesh, and migrate zero-downtime via dual-stack proxies and shadow traffic."),
          },
          {
            title: t("`L8–L9+ Fellow` · Wire Protocols, HTTP/3 (QUIC) ও Industry Specs", "`L8–L9+ Fellow` · Wire Internals, HTTP/3 (QUIC) & Open Specs"),
            body: t("HTTP/2-তে TCP Head-of-Line Blocking থাকে; **HTTP/3 (QUIC/UDP)** প্রতি স্ট্রিম আলাদা করে সেটা দূর করে। OpenTelemetry-র সাথে মিলিয়ে `grpcdebug`, Server Reflection ও **GraphQL-over-HTTP Trusted Documents** স্পেক নির্ধারণ করা হলো ইন্ডাস্ট্রি-লেভেলের কাজ।", "HTTP/3 over QUIC eliminates TCP HoL blocking across multiplexed streams; leading open specs (RFC 9457, GraphQL-over-HTTP Trusted Docs, Protobuf Editions) defines Fellow-level impact."),
          },
        ],
        checklist: [
          t("সব REST এরর `application/problem+json` (`RFC 9457`) ফরম্যাটে দিচ্ছে কি?", "All REST errors follow `RFC 9457` Problem Details?"),
          t("পেমেন্ট/অর্ডার POST-এ `Idempotency-Key` atomic চেক আছে কি?", "Mutating endpoints enforce atomic `Idempotency-Key`?"),
          t("gRPC কলে Deadline প্রপাগেশন ও L7 load balancing কনফিগার করা আছে কি?", "gRPC propagates deadlines with L7 LB & keepalive?"),
          t("GraphQL-এ Trusted Docs, Alias/List-Depth Limit ও DataLoader চালু আছে কি?", "GraphQL enforces Trusted Docs, alias/list-depth limits & DataLoader?"),
        ],
      },
      practicePrompt: {
        title: t("মিনি চ্যালেঞ্জ: Payment Retry + RFC 9457", "Mini Challenge: Safe Payment Retry + RFC 9457"),
        prompt: t("একটি `POST /v1/payments` হ্যান্ডলার লেখো যা `Idempotency-Key` না থাকলে `400 application/problem+json` দেয় এবং একই `Idempotency-Key` দ্বিতীয়বার এলে ডাবল চার্জ না করে প্রথম ট্রানজ্যাকশন আইডি রিটার্ন করে।", "Write a `POST /v1/payments` handler that rejects missing `Idempotency-Key` with `400 application/problem+json` and safely replays the original transaction on retries."),
        hint: t("প্রথমে header চেক করো, তারপর cache/map-এ key খুঁজে পেলে সাথে সাথে `200` দিয়ে আগের JSON ফেরত দাও।", "Validate header first, then look up the key atomically before charging."),
        lang: "go",
        sampleSolution: `func pay(w http.ResponseWriter, r *http.Request) {
    key := r.Header.Get("Idempotency-Key")
    if key == "" {
        w.Header().Set("Content-Type", "application/problem+json")
        w.WriteHeader(400)
        _, _ = w.Write([]byte(\`{"type":"missing-key","title":"Bad Request","status":400}\`))
        return
    }
    if prev, ok := lookup(key); ok {
        _ = json.NewEncoder(w).Encode(prev)
        return
    }
    tx := chargeOnce(key)
    _ = json.NewEncoder(w).Encode(tx)
}`,
      },
      nextBridge: {
        text: t("ক্লায়েন্ট ও সার্ভার কীভাবে কথা বলে শিখলে! এবার প্রশ্ন: **কে এই রিকোয়েস্ট পাঠাল — সে কি আসল মানুষ, নাকি হ্যাকার?**", "You now know how services talk. Next: **Who sent this request, and what are they allowed to do?**"),
        nextSlug: "backend-oauth2-oidc-jwt-sessions",
        nextTitle: t("OAuth 2.1, OIDC ও JWT নিরাপত্তা", "OAuth 2.1, OIDC & JWT Security"),
      },
    },
  },

  // =========================================================================
  // LESSON 2: backend-oauth2-oidc-jwt-sessions
  // =========================================================================
  {
    slug: "backend-oauth2-oidc-jwt-sessions",
    stageId: 9,
    order: 902,
    codeMode: "polyglot-backend",
    title: t(
      "নিরাপদ লগইন ও অনুমতি: OAuth 2.1 (RFC 9700), OIDC, JWT, DPoP ও BFF — শূন্য থেকে Fellow",
      "Modern Auth & Identity: OAuth 2.1 (RFC 9700), OIDC, JWT, DPoP & BFF — Zero to Fellow",
    ),
    shortTitle: t("OAuth 2.1, OIDC & JWT", "OAuth 2.1, OIDC & JWT"),
    summary: t(
      "“Continue with Google” বাটনে ক্লিক করার পর ভেতরে কী ঘটে? শূন্য থেকে **`Argon2id`**, **BFF + HttpOnly Cookie**, **OAuth 2.1 (`RFC 9700`, `RFC 10017`)**, **PKCE Downgrade ডিফেন্স**, **PAR (`RFC 9126`)**, **Mix-Up (`RFC 9207`)**, **DPoP (`RFC 9449`)**, **Device Code Phishing (`RFC 10027`)**, **`at+jwt` (`RFC 9068`)**, এবং **Token Status List** — `OWASP` ও সাম্প্রতিক RFC অনুযায়ী জিরো-গ্যাপ গাইড।",
      "What actually happens behind 'Continue with Google'? Master `Argon2id`, the **BFF pattern**, **OAuth 2.1 (`RFC 9700`, `RFC 10017`)**, **PKCE downgrade defense**, **PAR (`RFC 9126`)**, **Mix-Up (`RFC 9207`)**, **DPoP (`RFC 9449`)**, **Device Code phishing (`RFC 10027`)**, **`at+jwt` (`RFC 9068`)**, and **Token Status List** revocation across Python, Go & Node.js.",
    ),
    readMinutes: 32,
    difficulty: "Advanced",
    prerequisites: ["backend-rest-grpc-graphql"],
    whyItMatters: t(
      "একটি ছোট অথেনটিকেশন ভুল (যেমন `localStorage`-এ JWT রাখা, `alg` কনফিউশন, `typ` চেক বাদ দেওয়া, বা raw JWT hash ব্ল্যাকলিস্টে রাখা) পুরো কোম্পানির সব ইউজারের অ্যাকাউন্ট ফাঁস করে দিতে পারে। ২০২৫–২০২৬ সালে OWASP ও RFC 9700/10017/10027 পুরো লগইন সিকিউরিটি বার অনেক উপরে তুলে নিয়েছে — তাই পুরোনো ২০১৬ সালের ব্লগ পড়ে কোড লেখা আজ বিপজ্জনক!",
      "One auth flaw—`localStorage` tokens, `RS256→HS256` confusion, missing `typ` checks, or hashing raw JWT strings in denylists—exposes every user account. Modern RFCs (9700, 10017, 10027, 9449) and OWASP make 2016-era OAuth tutorials actively dangerous.",
    ),
    mentalModel: {
      heading: t(
        "হোটেলের চাবি, পাসপোর্ট আর ভ্যালেট-পার্কিং কি!",
        "Hotel Keycard (Session), Passport (OIDC) & Valet Key (OAuth 2.1)",
      ),
      paragraphs: [
        t(
          "**`L0–L2` Absolute Zero:** প্রতিবার লগইন করতে গিয়ে দুটো আলাদা প্রশ্ন মেলাবে না — **(১) Authentication (AuthN):** *“তুমি আসলে কে?”* (**OIDC** `id_token` এটার উত্তর দেয়)। **(২) Authorization (AuthZ):** *“তুমি কী কী করতে পারবে?”* (**OAuth 2.0 / 2.1** `access_token` এটার উত্তর দেয়)। কখনোই `id_token` দিয়ে API কল করবে না বা `access_token` দিয়ে ইউজার লগইন ধরে নেবে না!",
          "**`L0–L2` Absolute Zero:** Never confuse the two questions: **(1) Authentication (AuthN)** — *“Who are you?”* (**OIDC** `id_token`), and **(2) Authorization (AuthZ)** — *“What can you touch?”* (**OAuth 2.1** `access_token`).",
        ),
        t(
          "**Session Cookie বনাম JWT বনাম BFF:** সার্ভার-সাইড **Opaque Session** হলো হোটেলের চাবি — রিসেপশন (Redis/DB) এক ক্লিকেই বাতিল করতে পারে। **JWT** হলো সিলমোহরযুক্ত ভিসা — সার্ভারে DB হিট না করেই যাচাই করা যায়, কিন্তু মেয়াদ শেষ হওয়ার আগে বাতিল করা কঠিন। তাই ওয়েব/SPA-র জন্য **`RFC 10017` অনুযায়ী সেরা আর্কিটেকচার হলো BFF (Backend-for-Frontend):** টোকেন কখনোই ব্রাউজার JS বা `localStorage`-এ থাকে না; BFF সেগুলো `HttpOnly; Secure; SameSite=Strict` সেশন কুকির পেছনে নিরাপদে লুকিয়ে রাখে।",
          "**Sessions vs JWT vs BFF:** An opaque session is a hotel keycard you can revoke instantly; a JWT is a stamped visa verifiable offline yet hard to revoke. Per **`RFC 10017`**, browser apps should use a **BFF (Backend-for-Frontend)**: keep tokens off JavaScript/`localStorage` behind `HttpOnly; Secure; SameSite=Strict` session cookies.",
        ),
        t(
          "**OAuth 2.1 & `RFC 9700` কী নিষিদ্ধ করল?** পুরোনো **Implicit Grant (`response_type=token`)** এবং **ROPC (Password Grant)** সম্পূর্ণ নিষিদ্ধ! এখন সব ক্লায়েন্টে **PKCE (`S256`)** বাধ্যতামূলক, `redirect_uri` হতে হবে হুবহু (exact) ম্যাচ, **PAR (`RFC 9126`)** দিয়ে auth প্যারামিটার ব্যাক-চ্যানেলে পাঠানো হয়, আর **Mix-Up Attack** ঠেকাতে `iss` (`RFC 9207`) যাচাই করতে হয়।",
          "**OAuth 2.1 & `RFC 9700` Mandates:** Implicit Grant and ROPC are banned. Enforce **PKCE (`S256`)** everywhere (including confidential clients), exact `redirect_uri` matching, back-channel **PAR (`RFC 9126`)**, and issuer validation via `iss` (**`RFC 9207`**) to block mix-up attacks.",
        ),
        t(
          "**টোকেন চুরি হলেও যেন হ্যাকার ব্যবহার করতে না পারে — DPoP (`RFC 9449`)!** সাধারণ Bearer টোকেন যার হাতে পড়বে সেই মালিক। কিন্তু **DPoP** বা **mTLS (`RFC 8705`)** টোকেনকে ক্লায়েন্টের প্রাইভেট কি-এর (`cnf.jkt` thumbprint) সাথে বেঁধে দেয় — ফলে টোকেন লিক হলেও প্রাইভেট কি ছাড়াAPI সাথে সাথে `401` দেয়!",
          "**Sender-Constrained Tokens (`DPoP` RFC 9449 / `mTLS` RFC 8705):** Plain bearer tokens work for whoever steals them. DPoP cryptographically binds tokens to the client's private key via `cnf.jkt`, rendering stolen tokens useless without the matching proof JWT.",
        ),
      ],
      analogy: t(
        "গাড়ির **Valet Key** হলো OAuth: পার্কিংয়ের ছেলেটি শুধু গাড়ি স্টার্ট করে পার্ক করতে পারবে, গ্লাভ-বক্স বা ট্রাংক খুলতে পারবে না। আর **DPoP** হলো ফিঙ্গারপ্রিন্ট-লক করা চাবি — চুরি করলেও চোরের আঙুল না মিললে গাড়ি স্টার্ট হবে না!",
        "OAuth is a **valet key** (park only, no trunk access). **DPoP** is a biometric key—even if stolen, it refuses to start without the owner's private key!",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একজন ডেভেলপার ইউজার লগআউট করলে চুরি হওয়া JWT বাতিল করার জন্য Redis-এ `SHA-256(raw_jwt_string)` সেভ করে ব্ল্যাকলিস্ট করল। তবুও একজন অ্যাটাকার ওই একই লগআউট করা টোকেন দিয়ে API-তে ঢুকে গেল! কীভাবে?",
        "On logout, a developer blacklists `SHA-256(raw_jwt_string)` in Redis to revoke a leaked JWT. Yet an attacker STILL bypasses the denylist with the exact same revoked token! How?",
      ),
      answer: t(
        "**ECDSA Signature Malleability / non-strict parsing!** টোকেনের বাইট একটু বদলে (যেমন Base64URL padding বা ECDSA `(r, s)` → `(r, n-s)`) নতুন স্ট্রিং বানালে `SHA-256(raw_jwt)` বদলে গিয়ে Redis-এ miss হয়, কিন্তু ক্রিপ্টোগ্রাফিক সিগনেচার তখনও বৈধ থাকে! তাই OWASP JWT Cheat Sheet অনুযায়ী কখনোই raw JWT হ্যাশ করবে না — সবসময় **`(jti, iss)` + `exp`** (অথবা স্কেলে **`Token Status List`**) দিয়ে ব্ল্যাকলিস্ট করো।",
        "**ECDSA signature malleability & non-strict parsing!** Mutating signature encoding changes `SHA-256(raw_jwt)` while staying cryptographically valid. Always key denylists on **`(jti, iss)` + `exp`** (or use **Token Status List** `status.status_list`), never raw token hashes!",
      ),
    },
    visualizerId: "auth-trace-flow",
    visualizerIntro: t(
      "**`OAuth 2.1 + PKCE + DPoP`** ট্যাবে প্রতিটি হ্যান্ডশেক ধাপ দেখো এবং নিচের **Attack Simulator**-এ `PKCE Downgrade`, `RS256 → HS256 Confusion` ও `DPoP vs Bearer` টেস্ট করো।",
      "Walk through the **`OAuth 2.1 + PKCE + DPoP`** handshake below and toggle attacks (`PKCE Downgrade`, `RS256→HS256`, `Stolen Token`) to see defenses live.",
    ),
    codeExample: {
      title: t(
        "Hardened JWT Verification (`at+jwt`, Allowlist, `(jti, iss)` Revocation) — Python · Go · Node.js",
        "Hardened JWT Verification (`at+jwt`, Allowlist, `(jti, iss)` Revocation) — Python · Go · Node.js",
      ),
      description: t(
        "OWASP JWT Cheat Sheet ও `RFC 9068` মেনে নিরাপদ ভেরিফিকেশন: নির্দিষ্ট অ্যালগরিদম (`ES256`/`RS256`), `typ === \"at+jwt\"`, `iss`, `aud`, `exp`, এবং `(jti, iss)` রেভোকেশন চেক — ৩ ভাষায়।",
        "Hardened verification enforcing pinned asymmetric algorithms, `typ === \"at+jwt\"` (`RFC 9068`), `iss`, `aud`, `exp`, and `(jti, iss)` revocation across Python, Go & Node.js.",
      ),
      python: {
        code: `import jwt  # PyJWT
from jwt import PyJWKClient

ISSUER = "https://auth.food.test"
AUDIENCE = "https://api.food.test"
jwks_client = PyJWKClient(f"{ISSUER}/.well-known/jwks.json", cache_jwk_set=True, lifespan=300)

def verify_access_token(token: str, revoked_jtis: set[tuple[str, str]]) -> dict:
    # 1. Inspect header ONLY for typ (never trust alg from header!)
    unverified_hdr = jwt.get_unverified_header(token)
    if unverified_hdr.get("typ") != "at+jwt":  # RFC 9068: block ID tokens!
        raise ValueError("Invalid token type; expected at+jwt")

    # 2. Fetch trusted key by kid ONLY from pinned issuer JWKS (ignore jku/jwk/x5u!)
    signing_key = jwks_client.get_signing_key_from_jwt(token)

    # 3. Hard-pin asymmetric allowlist (NO 'none', NO 'HS256' mix!)
    claims = jwt.decode(
        token,
        signing_key.key,
        algorithms=["ES256"],
        issuer=ISSUER,
        audience=AUDIENCE,
        options={"require": ["exp", "iss", "aud", "sub", "jti"]},
    )

    # 4. Revocation key MUST be (jti, iss) — NEVER SHA-256(raw_token)!
    if (claims["jti"], claims["iss"]) in revoked_jtis:
        raise ValueError("Token has been revoked")
    return claims`,
        note: t(
          "`algorithms=[\"ES256\"]` হার্ড-পিন করায় `HS256` কী-কনফিউশন বা `alg: none` অসম্ভব; `typ == \"at+jwt\"` থাকায় ID token এখানে কাজ করবে না।",
          "Pinning `algorithms=[\"ES256\"]` kills key-type confusion (`CVE-2022-29217`); requiring `typ=\"at+jwt\"` prevents cross-JWT substitution (`RFC 8725`).",
        ),
        runCmd: "python verify_jwt.py",
      },
      go: {
        code: `package auth

import (
	"errors"
	"fmt"
	"github.com/golang-jwt/jwt/v5"
)

const (
	ExpectedIssuer   = "https://auth.food.test"
	ExpectedAudience = "https://api.food.test"
)

func VerifyAccessToken(tokenStr string, keyFunc jwt.Keyfunc, isRevoked func(jti, iss string) bool) (jwt.MapClaims, error) {
	// WithValidMethods rejects HS256 / none algorithm confusion attacks!
	tok, err := jwt.Parse(tokenStr, func(t *jwt.Token) (any, error) {
		if t.Header["typ"] != "at+jwt" { // RFC 9068
			return nil, errors.New("unexpected typ; expected at+jwt")
		}
		if t.Method.Alg() != jwt.SigningMethodES256.Alg() {
			return nil, fmt.Errorf("disallowed alg: %v", t.Header["alg"])
		}
		return keyFunc(t) // Look up ONLY inside pinned JWKS cache
	},
		jwt.WithValidMethods([]string{jwt.SigningMethodES256.Alg()}),
		jwt.WithIssuer(ExpectedIssuer),
		jwt.WithAudience(ExpectedAudience),
		jwt.WithExpirationRequired(),
	)
	if err != nil || !tok.Valid {
		return nil, fmt.Errorf("invalid token: %w", err)
	}
	claims := tok.Claims.(jwt.MapClaims)
	jti, _ := claims["jti"].(string)
	if jti == "" || isRevoked(jti, ExpectedIssuer) {
		return nil, errors.New("token revoked or missing jti")
	}
	return claims, nil
}`,
        note: t(
          "`jwt.WithValidMethods` ও `t.Header[\"typ\"] == \"at+jwt\"` দুটোই একসাথে না থাকলে algorithm বা token-type confusion ঘটে।",
          "Combine `WithValidMethods`, `WithIssuer`, `WithAudience`, `typ=\"at+jwt\"`, and `(jti, iss)` denylist lookup.",
        ),
        runCmd: "go test ./auth/...",
      },
      typescript: {
        code: `import { createRemoteJWKSet, jwtVerify, decodeProtectedHeader } from "jose";

const ISSUER = "https://auth.food.test";
const AUDIENCE = "https://api.food.test";
const JWKS = createRemoteJWKSet(new URL(\`\${ISSUER}/.well-known/jwks.json\`));

export async function verifyAccessToken(
  token: string,
  isRevoked: (jti: string, iss: string) => Promise<boolean>,
) {
  const hdr = decodeProtectedHeader(token);
  if (hdr.typ !== "at+jwt") { // RFC 9068: block ID tokens / reset JWTs
    throw new Error("Invalid token type; expected at+jwt");
  }

  // jose pins algorithms + issuer + audience + ignores untrusted jku/jwk headers
  const { payload } = await jwtVerify(token, JWKS, {
    algorithms: ["ES256"],
    issuer: ISSUER,
    audience: AUDIENCE,
    typ: "at+jwt",
  });

  if (!payload.jti || (await isRevoked(payload.jti, ISSUER))) {
    throw new Error("Token revoked or missing jti");
  }
  return payload;
}`,
        note: t(
          "Node.js-এ `jose` লাইব্রেরি `createRemoteJWKSet` দিয়ে স্বয়ংক্রিয়ভাবে JWKS ক্যাশ ও `kid` rollover সামলায় এবং untrusted `jku`/`x5u` উপেক্ষা করে।",
          "`jose` handles cached JWKS rollover, refuses untrusted `jku`/`jwk` headers, and validates `typ=\"at+jwt\"` natively.",
        ),
        runCmd: "npx tsx verify.ts",
      },
    },
    keyTakeaways: [
      { title: t("AuthN ≠ AuthZ এবং `typ` চেক বাধ্যতামূলক", "Never Mix AuthN & AuthZ Tokens"), detail: t("`id_token` শুধু লগইনের জন্য; API-তে শুধু `typ=\"at+jwt\"` গ্রহণ করো।", "Accept only `typ=\"at+jwt\"` at resource APIs (`RFC 9068`).") },
      { title: t("ব্রাউজারের জন্য BFF + `HttpOnly` Cookie", "Use the BFF Pattern for Web Apps"), detail: t("`localStorage`-এ টোকেন রাখা XSS-কে সরাসরি টোকেন উপহার দেওয়া (`RFC 10017`)।", "Keep tokens out of browser JavaScript per `RFC 10017`.") },
      { title: t("PKCE + DPoP + `(jti, iss)` Revocation", "Defense-in-Depth Token Binding"), detail: t("Implicit/ROPC নিষিদ্ধ; `S256` PKCE, DPoP (`RFC 9449`) এবং `(jti, iss)` রেভোকেশন চালু রাখো।", "Enforce `S256` PKCE everywhere, bind tokens with DPoP/mTLS, and revoke via `(jti, iss)` or Token Status List.") },
    ],
    tradeoffColumns: ["Python (FastAPI)", "Go (net/http · JWT)", "Node.js (TypeScript)"],
    tradeoffs: [
      { label: t("প্রস্তাবিত লাইব্রেরি", "Recommended Lib"), c: t("`PyJWT` / `joserfc` + `argon2-cffi`", "`PyJWT` / `joserfc` + `argon2-cffi`"), rust: t("`golang-jwt/v5` / `go-oidc` + `argon2`", "`golang-jwt/v5` / `go-oidc` + `argon2`"), csharp: t("`jose` + `argon2` / `openid-client`", "`jose` + `argon2` / `openid-client`") },
      { label: t("JWKS Rollover", "JWKS Rollover"), c: t("`PyJWKClient(lifespan=300)`", "`PyJWKClient(lifespan=300)`"), rust: t("`keyfunc/v3` auto-refresh", "`keyfunc/v3` auto-refresh"), csharp: t("`createRemoteJWKSet` built-in", "`createRemoteJWKSet` built-in") },
      { label: t("সর্বোচ্চ সতর্কতা", "Top Pitfall"), c: t("`algorithms` লিস্টে `HS256` ও `RS256` একসাথে মেশানো", "Mixing `HS256` & `RS256` in `algorithms`"), rust: t("`WithValidMethods` ও `typ` চেক বাদ দেওয়া", "Skipping `WithValidMethods` or `typ`"), csharp: t("SPA `localStorage`-এ টোকেন রাখা", "Storing tokens in SPA `localStorage`") },
    ],
    quiz: [
      {
        id: "q-be-auth-1",
        question: t("OAuth 2.1 ও `RFC 9700` অনুযায়ী কোন দুটি পুরোনো গ্র্যান্ট সম্পূর্ণ নিষিদ্ধ / বাতিল করা হয়েছে?", "Which two legacy OAuth grants are forbidden under OAuth 2.1 & `RFC 9700`?"),
        options: [
          t("Implicit Grant এবং ROPC (Password) Grant", "Implicit Grant and ROPC (Password) Grant"),
          t("Authorization Code + PKCE ও Client Credentials", "Authorization Code + PKCE and Client Credentials"),
          t("mTLS এবং DPoP", "mTLS and DPoP"),
        ],
        correctIndex: 0,
        explanation: t("Implicit URL-এ টোকেন ফাঁস করে আর ROPC ক্লায়েন্টকে সরাসরি ইউজারের পাসওয়ার্ড দেয় — তাই OAuth 2.1 ও RFC 9700 এ দুটি নিষিদ্ধ করেছে।", "Implicit exposes tokens in browser history/URLs, and ROPC exposes raw passwords to clients."),
      },
      {
        id: "q-be-auth-2",
        question: t("ব্রাউজার অ্যাপে টোকেন চুরি হলেও অ্যাটাকার যেন API-তে ব্যবহার করতে না পারে, সেজন্য কোন RFC sender-constrained টোকেন দেয়?", "Which RFC binds an OAuth access token to the client's private key to stop replay if stolen?"),
        options: [t("DPoP (`RFC 9449`) ও mTLS (`RFC 8705`)", "DPoP (`RFC 9449`) and mTLS (`RFC 8705`)"), t("Basic Auth (`RFC 7617`)", "Basic Auth (`RFC 7617`)"), t("Base64 URL Encoding", "Base64 URL Encoding")],
        correctIndex: 0,
        explanation: t("DPoP টোকেনের `cnf.jkt` ক্লেইমে ক্লায়েন্টের পাবলিক কি-এর থাম্বপ্রিন্ট বেঁধে দেয়; তাই প্রাইভেট কি-স্বাক্ষরিত প্রুফ ছাড়া টোকেন অকার্যকর।", "DPoP binds tokens via `cnf.jkt` so leaked tokens fail without a matching private-key proof."),
      },
      {
        id: "q-be-auth-3",
        question: t("লগআউট করা JWT বাতিল করতে কখনোই `SHA-256(raw_jwt)` ব্ল্যাকলিস্টে রাখা উচিত নয় কেন?", "Why must you NEVER store `SHA-256(raw_jwt)` in a JWT revocation denylist?"),
        options: [
          t("SHA-256 Redis-এ চলে না", "Redis rejects SHA-256 strings"),
          t("ECDSA malleability / encoding পার্থক্যে টোকেনের বাইট বদলে ব্ল্যাকলিস্ট বাইপাস করা যায়", "ECDSA malleability / encoding tweaks mutate bytes while staying valid, bypassing the denylist"),
          t("JWT সবসময় এনক্রিপ্টেড থাকে", "JWT payloads are always encrypted"),
        ],
        correctIndex: 1,
        explanation: t("OWASP JWT Cheat Sheet অনুযায়ী সর্বদা `(jti, iss)` + `exp` (বা `Token Status List`) ব্যবহার করতে হয়।", "Key revocation on `(jti, iss)` with TTL=`exp`, or adopt compressed Token Status Lists (`status.status_list`)."),
      },
      {
        id: "q-be-auth-4",
        question: t("মাল্টি-IdP (Google, GitHub ইত্যাদি) লগইনে Mix-Up Attack ঠেকাতে কোন প্যারামিটার যাচাই করতে হয়?", "Which authorization response parameter prevents Mix-Up Attacks across multiple IdPs (`RFC 9207`)?"),
        options: [t("`iss` (Issuer)", "`iss` (Issuer)"), t("`theme`", "`theme`"), t("`nonce_len`", "`nonce_len`")],
        correctIndex: 0,
        explanation: t("`RFC 9207` অনুযায়ী প্রত্যাশিত issuer-এর সাথে auth response-এ আসা `iss` হুবহু মিলিয়ে দেখতে হয় (বা প্রতি IdP-তে আলাদা redirect URI)।", "Validate the returned `iss` parameter against the expected issuer bound to the session (`RFC 9207`)."),
      },
      {
        id: "q-be-auth-5",
        question: t("একটি OIDC `id_token` যেন ভুলে API-তে `access_token` হিসেবে গৃহীত না হয়, তার সেরা প্রতিরক্ষা কী?", "What header check best prevents an OIDC `id_token` from being accepted as an API `access_token`?"),
        options: [
          t("`typ === \"at+jwt\"` (`RFC 9068`) + আলাদা `aud`", "`typ === \"at+jwt\"` (`RFC 9068`) plus distinct `aud`"),
          t("টোকেনের দৈর্ঘ্য চেক করা", "Checking token string length"),
          t("`kid` উপেক্ষা করা", "Ignoring the `kid` header"),
        ],
        correctIndex: 0,
        explanation: t("`RFC 9068` অনুযায়ী অ্যাক্সেস টোকেনে `typ: \"at+jwt\"` থাকে; ফলে cross-JWT type confusion আটকানো যায়।", "Checking `typ === \"at+jwt\"` plus strict `aud` stops ID tokens and reset JWTs from authenticating API calls."),
      },
    ],
    furtherReading: [
      { title: "API Beginner Guide (EBooks)", author: "Local Library", section: t("Project study material/apibegineer.pdf — Ch 5: OAuth 1 vs 2 (pp. 38–44)", "Project study material/apibegineer.pdf — Ch 5: OAuth 1 vs 2 (pp. 38–44)") },
      { title: "OWASP OAuth 2.0 Security Cheat Sheet", author: "OWASP", section: t("RFC 9700, PKCE Downgrade, Mix-Up, DPoP & Device Code Phishing", "RFC 9700, PKCE Downgrade, Mix-Up, DPoP & Device Code Phishing"), isFree: true, url: "https://cheatsheetseries.owasp.org/cheatsheets/OAuth2_Cheat_Sheet.html" },
      { title: "OWASP JSON Web Token Cheat Sheet", author: "OWASP", section: t("Algorithm Confusion, `typ`, `jti`, Token Status List", "Algorithm Confusion, `typ`, `jti`, Token Status List"), isFree: true, url: "https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_Cheat_Sheet.html" },
    ],
    deepChapter: {
      primer: {
        title: t("প্রাথমিক পরিভাষা (AuthN vs AuthZ)", "Pre-Flight Primer (AuthN vs AuthZ)"),
        intro: t("লগইন সিস্টেমের ৪টি মূল স্তম্ভ:", "Four building blocks before reading any OAuth code:"),
        terms: [
          { term: "AuthN / AuthZ", meaning: t("AuthN = পরিচয় প্রমাণ (`OIDC`); AuthZ = অনুমতি (`OAuth 2.1`)।", "AuthN verifies identity (`OIDC`); AuthZ grants permissions (`OAuth 2.1`).") },
          { term: "BFF", meaning: t("ব্রাউজার JS-এর বদলে ব্যাকএন্ড সার্ভারে টোকেন রেখে শুধু HttpOnly cookie দেওয়া।", "Backend-for-Frontend keeping tokens off browser JavaScript (`RFC 10017`).") },
          { term: "PKCE (S256)", meaning: t("চুরি হওয়া authorization code যেন অন্য কেউ ভাঙাতে না পারে তার ক্রিপ্টোগ্রাফিক তালা।", "Cryptographic verifier proving the redeemer started the auth flow.") },
          { term: "JWKS", meaning: t("পাবলিক কি-গুলোর তালিকা (key rotation-এর জন্য) — issuer-এর পিন করা URL থেকে আনতে হয়।", "Public key set endpoint used to verify signatures & rotate keys safely.") },
        ],
      },
      naiveExample: {
        heading: t("সাধারণ ভুল চেষ্টা: `localStorage` JWT + `alg` যাচাই নেই + MD5 পাসওয়ার্ড", "Naive Attempt: `localStorage` JWT + Unpinned `alg` + Weak Hash"),
        intro: t("সবচেয়ে সাধারণ ৩টি Auth ভুল একসাথে:", "Three textbook vulnerabilities bundled into one snippet:"),
        lang: "typescript",
        code: `// Browser: localStorage.setItem("token", jwt) -> 1 XSS steals all users!
// Server:
const payload = jwt.decode(req.header("Authorization")!.slice(7)); // NO signature verify!
// Even worse: jwt.verify(token, publicKeyPem) with no algorithms allowlist -> HS256 forgery!
const passwordHash = crypto.createHash("md5").update(pw).digest("hex");`,
        output: `ATTACK: Sign {"sub":"admin"} with HS256 using publicKeyPem -> 200 OK Admin Access!`,
        whyItFailed: [
          t("`jwt.decode()` শুধু Base64 খুলে দেয় — সিগনেচার যাচাই করে না!", "`jwt.decode()` does NOT verify signatures!"),
          t("`algorithms` allowlist না থাকায় `RS256` পাবলিক কি দিয়ে `HS256` forgery সম্ভব (`CVE-2022-29217`)।", "Unpinned algorithms enable public-key-as-HMAC forgery."),
          t("MD5 দ্রুতগতির — GPU দিয়ে সেকেন্ডে বিলিয়ন পাসওয়ার্ড ক্র্যাক হয়; `Argon2id` ব্যবহার করো।", "MD5 is crackable at billions/sec; use `Argon2id`."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১ (`L3 Junior`): `Argon2id` + Secure Cookie", "Step 1 (`L3 Junior`): `Argon2id` & Hardened Cookies"),
          explain: t("পাসওয়ার্ড `Argon2id`-এ হ্যাশ করো এবং সেশন কুকিতে `HttpOnly; Secure; SameSite=Strict` দাও।", "Hash passwords with `Argon2id` and lock down cookie flags."),
          lang: "typescript",
          code: `res.cookie("sid", opaqueSessionId, {
  httpOnly: true, secure: true, sameSite: "strict", maxAge: 15 * 60_000,
});`,
          output: `document.cookie -> "" (hidden from JavaScript XSS!)`,
          breakdown: [t("`HttpOnly` JS অ্যাক্সেস বন্ধ করে, `SameSite=Strict` CSRF কমায়।", "`HttpOnly` blocks XSS reads; `SameSite=Strict` blunts CSRF.")],
        },
        {
          stepTitle: t("ধাপ ২ (`L5 Senior`): Refresh Token Rotation + Reuse Detection", "Step 2 (`L5 Senior`): Refresh Token Rotation & Reuse Detection"),
          explain: t("প্রতিবার রিফ্রেশ টোকেন ব্যবহারে পুরোনোটা বাতিল করে নতুন দাও। পুরোনোটা আবার এলে বুঝে নাও চুরি হয়েছে — পুরো **token family** বাতিল করো!", "Rotate refresh tokens on every use; replay of a spent token revokes the entire token family."),
          lang: "python",
          code: `def rotate_refresh(presented_rt_id: str, db):
    rt = db.get(presented_rt_id)
    if rt.used:
        db.revoke_family(rt.family_id)  # Theft detected!
        raise SecurityError("Refresh token reuse detected")
    rt.used = True
    return db.mint_new_in_family(rt.family_id)`,
          output: `Replay detected -> Entire family revoked, user forced to re-login!`,
          breakdown: [t("এতে চোর ও আসল ইউজারের মধ্যে যে-ই দ্বিতীয়বার পুরোনো টোকেন ব্যবহার করুক, সাথে সাথেই সেশন লক হয়।", "Replaying a spent token immediately nukes the attacker's cloned session too.")],
        },
        {
          stepTitle: t("ধাপ ৩ (`L6 Staff`): PAR + Exact Redirect + `iss` Validation", "Step 3 (`L6 Staff`): Back-Channel PAR & `iss` Binding"),
          explain: t("`RFC 9126` PAR দিয়ে ব্রাউজার URL থেকে সংবেদনশীল `scope`/`code_challenge` লুকাও ও `RFC 9207` `iss` যাচাই করো।", "Push auth parameters back-channel via PAR and assert matching `iss` on callback."),
          lang: "go",
          code: `if r.URL.Query().Get("iss") != expectedIssuerForSession {
    http.Error(w, "mix-up attack blocked (RFC 9207)", http.StatusForbidden)
    return
}`,
          output: `Mismatch blocked before code exchange ever runs!`,
          breakdown: [t("এতে একাধিক IdP ব্যবহারে কোনো অ্যাটাকার ভুয়া সার্ভারের code অন্য সার্ভারে পাঠাতে পারে না।", "Blocks authorization code redirection across issuers.")],
        },
      ],
      traps: [
        {
          title: t("PKCE Downgrade Attack (`RFC 9700 §2.1.1`)", "PKCE Downgrade Attack (`RFC 9700`)"),
          severity: "security",
          lang: "python",
          incorrectCode: `# AS skips PKCE check if code_challenge wasn't sent originally
if saved_auth.code_challenge and not verify_pkce(verifier, saved_auth.code_challenge):
    raise AuthError()`,
          errorOutput: `Attacker drops code_challenge -> redeems stolen code without verifier!`,
          correctCode: `# Require code_challenge on ALL auth requests; reject verifier mismatch OR absence!
if not saved_auth.code_challenge or not verify_pkce(verifier, saved_auth.code_challenge):
    raise AuthError("PKCE S256 mandatory")`,
          explanation: t("অথ রিকোয়েস্টে `code_challenge` না থাকলে `code_verifier` সহ বা ছাড়া টোকেন ইস্যু করবে না।", "Mandate `S256` PKCE unconditionally on both authorization and token endpoints."),
        },
        {
          title: t("Untrusted `jku` / `jwk` / `kid` Path Traversal", "Untrusted `jku` / `jwk` / `kid` Header Attacks"),
          severity: "security",
          lang: "typescript",
          incorrectCode: `// Fetches attacker's own JWKS server!
const jwks = createRemoteJWKSet(new URL(header.jku));`,
          errorOutput: `Attacker signs arbitrary admin JWT with their own key!`,
          correctCode: `// Always pin jwks_uri from trusted discovery metadata, NEVER token header!
const jwks = createRemoteJWKSet(new URL("https://auth.food.test/.well-known/jwks.json"));`,
          explanation: t("টোকেনের ভেতরের `jku`, `jwk`, `x5u` কখনো বিশ্বাস করবে না; `kid` কেবল cached map lookup-এ ব্যবহার করো (ফাইল পাথ বা SQL-এ নয়!)।", "Ignore embedded key URLs and never pass `kid` into filesystem paths or SQL."),
        },
      ],
      advancedDive: {
        heading: t("সিনিয়র → স্টাফ → প্রিন্সিপাল → Fellow (`L5–L9+`)", "Senior → Staff → Principal → Fellow (`L5–L9+`)"),
        intro: t("এন্টারপ্রাইজ ও ২০২৫–২০২৬ স্ট্যান্ডার্ডের পূর্ণ নিরাপত্তা মানচিত্র:", "Complete modern identity architecture beyond basic JWT:"),
        blocks: [
          { title: t("`L5 Senior` · Device Code Phishing (`RFC 8628` ও `RFC 10027` / BCP 247)", "`L5 Senior` · Device Code Phishing (`RFC 10027` / BCP 247)"), body: t("২০২৫-এর Storm-2372 ক্যাম্পেইনের মতো আক্রমণে অ্যাটাকাররা Device Code লিংক ফিশিং করে। প্রতিরোধ: Device Grant কেবল input-constrained ডিভাইসে (TV/CLI) সীমাবদ্ধ রাখো, user code high-entropy ও short-lived করো, আর IP/geo-কে কখনোই physical proximity প্রমাণ ধরে নেবে না।", "Restrict Device Grant to input-constrained devices, use short-lived high-entropy codes, and never treat IP/geo alone as physical proximity proof (`RFC 10027`).") },
          { title: t("`L6 Staff` · Asymmetric Client Auth ও Fine-Grained Authz", "`L6 Staff` · Asymmetric Client Auth & RAR"), body: t("শেয়ার্ড `client_secret`-এর বদলে **`private_key_jwt`** বা **mTLS** ব্যবহার করো। শুধু broad scope নয় — single-RS `aud`/`resource` ও **`authorization_details` (Rich Authorization Requests)** দিয়ে প্রতিটি অ্যাকশন যাচাই করো।", "Prefer `private_key_jwt` over shared secrets, narrow `aud`/`resource` per RS, and validate `authorization_details` per action.") },
          { title: t("`L7 Principal` · Zero-Trust Identity, Passkeys/WebAuthn ও JWS vs JWE", "`L7 Principal` · Zero-Trust, Passkeys & JWS vs JWE"), body: t("মনে রাখো **JWS (Signed JWT)**-এর পেলোড সবার জন্য পাঠযোগ্য — গোপন তথ্য রাখতে **JWE** লাগে! আর পাসওয়ার্ড-ফিশিং নির্মূলে **Passkeys (WebAuthn / FIDO2)** ও সার্ভিস-টু-সার্ভিস ওয়ার্কলোডে **SPIFFE JWT-SVID** ব্যবহার করো।", "JWS is readable by anyone—use JWE for confidentiality, Passkeys/WebAuthn against phishing, and SPIFFE JWT-SVID for workload identity.") },
          { title: t("`L8–L9+ Fellow` · Token Status List ও OAuth 2.1 Spec", "`L8–L9+ Fellow` · Token Status List & Open Standards"), body: t("কোটি কোটি টোকেন কম ব্যান্ডউইথে বাতিল করতে নতুন **Token Status List (`status.status_list`)** কমপ্রেসড বিটম্যাপ ব্যবহার হয়। OAuth 2.1 এবং FAPI (Financial-grade API) প্রোফাইল হলো গ্লোবাল আইডেন্টিটি বেঞ্চমার্ক।", "Stateless revocation at scale uses compressed **Token Status List** claims (`idx`, `uri`); FAPI & OAuth 2.1 unify financial-grade security defaults.") },
        ],
        checklist: [
          t("Implicit ও ROPC গ্র্যান্ট সম্পূর্ণ বন্ধ এবং সব ক্লায়েন্টে `S256` PKCE সক্রিয় কি?", "Implicit/ROPC disabled and `S256` PKCE enforced everywhere?"),
          t("ব্রাউজার টোকেন `localStorage`-এর বদলে BFF `HttpOnly` cookie-তে আছে কি?", "Web tokens kept behind BFF `HttpOnly` cookies (`RFC 10017`)?"),
          t("JWT ভেরিফিকেশনে pinned `algorithms`, `typ=\"at+jwt\"`, `iss`, `aud`, `exp` ও `(jti, iss)` চালু আছে কি?", "Verifier pins `algorithms`, `typ=\"at+jwt\"`, `iss`, `aud`, `exp` & `(jti, iss)`?"),
          t("Refresh Token rotation + reuse detection চালু আছে কি?", "Refresh rotation with family reuse detection enabled?"),
        ],
      },
      practicePrompt: {
        title: t("মিনি চ্যালেঞ্জ: Safe Revocation Key", "Mini Challenge: Safe JWT Denylist Check"),
        prompt: t("একটি ফাংশন লেখো যা যাচাই করবে টোকেনটি রিভোকড কি না — raw JWT হ্যাশ না করে `(jti, iss)` ব্যবহার করে এবং `exp` পার হলে Redis TTL স্বয়ংক্রিয়ভাবে মুছে যাবে।", "Write a Redis revocation helper keyed strictly by `revoked:{iss}:{jti}` with TTL equal to remaining `exp - now`."),
        hint: t("`ttl = max(1, claims.exp - now)` হলে Redis-এ মেমোরি লিক হয় না।", "Set Redis `EX` to `exp - now` so expired JTIs clean themselves up."),
        lang: "python",
        sampleSolution: `import time

def revoke_jti(redis_client, iss: str, jti: str, exp: int) -> None:
    ttl = exp - int(time.time())
    if ttl > 0:
        redis_client.set(f"revoked:{iss}:{jti}", "1", ex=ttl)

def is_revoked(redis_client, iss: str, jti: str) -> bool:
    return bool(redis_client.exists(f"revoked:{iss}:{jti}"))`,
      },
      nextBridge: {
        text: t("নিরাপদ লগইন শেষ! এবার ধরো **ফ্ল্যাশ সেলে ১ সেকেন্ডে ৫০,০০০ লগইন করা ইউজার** মেনু খুঁজছে — ডেটাবেস বাঁচাবে কীভাবে?", "Auth is locked down. Now: **50,000 logged-in users hit your menu in 1 second**—how do you keep the DB alive?"),
        nextSlug: "backend-redis-caching-stampede",
        nextTitle: t("Redis Caching ও Stampede Defense", "Redis Caching & Stampede Defense"),
      },
    },
  },
];
