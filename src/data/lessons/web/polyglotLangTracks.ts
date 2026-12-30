import type { BiText, LessonData, ReadingRef } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

const REF_FASTAPI_EVENTS: ReadingRef = {
  title: "FastAPI Official Docs — Lifespan Events & Dependencies",
  author: "Tiangolo",
  section: t("lifespan context manager ও scope='lifespan'", "lifespan context manager & scope='lifespan'"),
  isFree: true,
  url: "https://fastapi.tiangolo.com/advanced/events/",
};

const REF_FASTAPI_ASYNC: ReadingRef = {
  title: "FastAPI Official Docs — Concurrency and async / await",
  author: "Tiangolo",
  section: t("def বনাম async def ও threadpool", "def vs async def & threadpool execution"),
  isFree: true,
  url: "https://fastapi.tiangolo.com/async/",
};

const REF_GO_NETHTTP: ReadingRef = {
  title: "Go Standard Library — net/http ServeMux",
  author: "Go Team",
  section: t("Method & wildcard routing (Go 1.22+)", "Method & wildcard routing (Go 1.22+)"),
  isFree: true,
  url: "https://pkg.go.dev/net/http#ServeMux",
};

const REF_GO_CONTEXT: ReadingRef = {
  title: "Go Blog — Contexts and structs / Cancellation",
  author: "Go Team",
  section: t("context.Context & graceful shutdown", "context.Context & graceful shutdown"),
  isFree: true,
  url: "https://pkg.go.dev/context",
};

const REF_EXPRESS5: ReadingRef = {
  title: "Express 5 Official Migration & Docs",
  author: "OpenJS Foundation",
  section: t("Async error handling & router changes", "Async error handling & router changes"),
  isFree: true,
  url: "https://expressjs.com/en/guide/error-handling.html",
};

const REF_NESTJS: ReadingRef = {
  title: "NestJS Official Documentation",
  author: "Kamil Mysliwiec",
  section: t("Modules, DI Scopes, Guards & Lifecycle Hooks", "Modules, DI Scopes, Guards & Lifecycle Hooks"),
  isFree: true,
  url: "https://docs.nestjs.com/",
};

const REF_NODE_EVENTLOOP: ReadingRef = {
  title: "Node.js Docs — Don't Block the Event Loop",
  author: "Node.js",
  section: t("Event Loop starvation & worker threads", "Event Loop starvation & worker threads"),
  isFree: true,
  url: "https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop",
};

export const POLYGLOT_LANG_TRACKS_LESSONS: LessonData[] = [
  // =========================================================================
  // 1. Python (FastAPI) — Async, Lifespan DI & Pydantic v2
  // =========================================================================
  {
    slug: "backend-python-fastapi-async-di",
    stageId: 9,
    order: 910,
    codeMode: "polyglot-backend",
    title: t(
      "Python (FastAPI): Async/Await, Lifespan DI, Pydantic v2 ও Event-Loop ট্র্যাপ",
      "Python (FastAPI): Async/Await, Lifespan DI, Pydantic v2 & Event-Loop Traps",
    ),
    shortTitle: t("FastAPI Async & Lifespan DI", "FastAPI Async & Lifespan DI"),
    summary: t(
      "FastAPI-তে `async def` বনাম `def`, `lifespan` কনটেক্সট ম্যানেজার (`scope=\"lifespan\"`), Pydantic v2 ভ্যালিডেশন, এবং SQLAlchemy async পুলিং — সাথে প্রোডাকশনে Event Loop ব্লক করার ভয়াবহ ফাঁদ।",
      "Master FastAPI's `async def` vs `def`, `lifespan` dependency cleanup, Pydantic v2 strict validation, and async DB pooling without freezing the asyncio event loop.",
    ),
    readMinutes: 24,
    difficulty: "Intermediate",
    prerequisites: ["backend-rest-grpc-graphql"],
    whyItMatters: t(
      "Python ব্যাকএন্ডে সবচেয়ে বড় প্রোডাকশন আউটেজ আসে ১টা ভুল থেকে: `async def` এন্ডপয়েন্টের ভেতরে ব্লকিং `requests.get()` বা `time.sleep()` কল করা! এতে পুরো Uvicorn ওয়ার্কারের Event Loop জমে যায় আর সব ইউজারের রিকোয়েস্ট টাইমআউট হয়।",
      "The #1 FastAPI production outage is calling blocking I/O (`requests`, sync ORM, `time.sleep`) inside `async def`—stalling every concurrent request on that worker.",
    ),
    mentalModel: {
      heading: t("একজন স্মার্ট ওয়েটার (Event Loop) বনাম আলাদা কিচেন হেল্পার (Threadpool)", "Single Event Loop vs AnyIO Threadpool"),
      paragraphs: [
        t(
          "**`async def`:** তোমার ফাংশন যদি `await httpx_client.get(...)` বা `await db.execute(...)` ব্যবহার করে, তাহলে ওয়েটার ডেটাবেস থেকে উত্তর আসার সময় অন্য টেবিলের অর্ডার নিতে পারে। কিন্তু ভেতরে **ব্লকিং** `time.sleep(2)` লিখলে ওয়েটার নিজেই ২ সেকেন্ড দাঁড়িয়ে থাকে — পুরো রেস্টুরেন্ট বন্ধ!",
          "**`async def`:** Runs directly on the asyncio event loop thread. Non-blocking `await` yields control; any blocking call freezes every other in-flight request on that process.",
        ),
        t(
          "**সাধারণ `def`:** FastAPI সাধারণ `def` এন্ডপয়েন্টকে স্বয়ংক্রিয়ভাবে **AnyIO worker threadpool** (ডিফল্ট ৪০ থ্রেড)-এ চালায়। লিগ্যাসি সিঙ্ক লাইব্রেরি (`boto3`, `psycopg` sync) এখানে নিরাপদ, তবে CPU-heavy কাজের জন্য Process pool বা Celery দরকার।",
          "**Plain `def`:** Automatically dispatched to a worker threadpool so legacy sync libraries do not freeze the event loop (though GIL limits CPU-bound scaling).",
        ),
        t(
          "**Lifespan ও `yield` DI:** পুরোনো `@app.on_event(\"startup\")` বাদ দিয়ে আধুনিক FastAPI-তে `lifespan` কনটেক্সট ম্যানেজার বা `Depends(..., scope=\"lifespan\")` ব্যবহার করে `AsyncClient` ও DB পুল একবার বানিয়ে নিরাপদে ক্লোজ করা হয়।",
          "**Lifespan DI:** Create shared connection pools and `httpx.AsyncClient` exactly once at startup and tear them down cleanly on shutdown via `lifespan` or `scope=\"lifespan\"`.",
        ),
      ],
      analogy: t(
        "Event Loop হলো চায়ের দোকানের একমাত্র দক্ষ কারিগর: কেটলি ফুটার সময় (`await`) সে অন্য কাপ সাজায়। কিন্তু `time.sleep()` মানে সে নিজেই কেটলির দিকে তাকিয়ে বসে আছে — লাইন জমে শেষ!",
        "The event loop is one fast barista who starts milk steaming (`await`) and takes the next order; blocking I/O forces the barista to stare at the kettle while the line stalls.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "তোমার FastAPI সার্ভারে `async def report()` এর ভেতরে ১ সেকেন্ডের ব্লকিং `requests.get()` আছে। ১০ জন ইউজার একসাথে কল করলে মোট কত সেকেন্ড লাগবে? আর শুধু `async` শব্দটা মুছে `def report()` লিখলে?",
        "Ten users simultaneously hit `async def report()` containing a 1s blocking `requests.get()`. How long does the 10th user wait? What if you remove `async`?",
      ),
      answer: t(
        "`async def`-এ **১০ সেকেন্ড**! কারণ একই Event Loop সিরিয়ালি ব্লক হয়। শুধু `def report()` লিখলে ১০টি রিকোয়েস্ট AnyIO threadpool-এ সমান্তরালে চলে **~১ সেকেন্ডে** শেষ হবে!",
        "**~10s** with `async def` (loop serialized!). Removing `async` moves it to the threadpool so all 10 run concurrently in **~1s**!",
      ),
    },
    visualizerId: "api-cache-stampede",
    visualizerIntro: t("রিকোয়েস্ট কিউয়িং ও ল্যাটেন্সি স্পাইক কীভাবে জমে তা দেখো।", "Observe how serialized stalls amplify queue wait time under concurrency."),
    codeExample: {
      title: t("FastAPI Lifespan + Async Client + Go/Node তুলনা", "FastAPI Lifespan & Async DI vs Go/TS"),
      description: t("রিসোর্স লিক-ফ্রি FastAPI স্টার্টআপ ও টাইপ-সেফ ইনজেকশন।", "Proper shared client lifecycle & Pydantic v2 validation."),
      python: {
        code: `from contextlib import asynccontextmanager
from typing import Annotated
from fastapi import Depends, FastAPI, Request
from httpx import AsyncClient
from pydantic import BaseModel, Field

@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.http = AsyncClient(timeout=5.0)
    yield
    await app.state.http.aclose()

app = FastAPI(lifespan=lifespan)

def get_http(request: Request) -> AsyncClient:
    return request.app.state.http

class OrderIn(BaseModel):
    sku: str = Field(min_length=2, max_length=32)
    qty: int = Field(gt=0, le=50)

@app.post("/orders")
async def create_order(body: OrderIn, http: Annotated[AsyncClient, Depends(get_http)]):
    return {"sku": body.sku, "qty": body.qty, "client_open": not http.is_closed}`,
        note: t("কখনোই প্রতি রিকোয়েস্টে `AsyncClient()` বানাবে না — এতে TCP পোর্ট শেষ (`EADDRNOTAVAIL`) হয়ে যায়!", "Never construct a new `AsyncClient` per request—reuse it via `lifespan`."),
        runCmd: "uvicorn app:app --reload",
      },
      go: {
        code: `// Go equivalent: shared *http.Client with explicit Timeout
client := &http.Client{Timeout: 5 * time.Second}`,
        note: t("Go-তেও ডিফল্ট `http.Client` এর কোনো টাইমআউট থাকে না!", "Always set an explicit Timeout on Go's `http.Client`."),
       runCmd: "go run main.go", },
      typescript: {
        code: `// Node/TS equivalent: Zod schema + Undici pooled fetch
import { z } from "zod";
const OrderIn = z.object({ sku: z.string().min(2).max(32), qty: z.number().int().positive().max(50) });`,
        note: t("TypeScript-এ রানটাইম ভ্যালিডেশনের জন্য Zod/TypeBox ব্যবহার করো।", "Pair compile-time TS types with runtime Zod validation."),
       runCmd: "npx tsx server.ts", },
    },
    keyTakeaways: [
      { title: t("`async def`-এ শুধু non-blocking `await` চালাও; সিঙ্ক I/O-তে `def` বা `run_in_threadpool`।", "Keep `async def` purely non-blocking."), detail: t("`async def`-এ শুধু non-blocking `await` চালাও; সিঙ্ক I/O-তে `def` বা `run_in_threadpool`।", "Keep `async def` purely non-blocking.") },
      { title: t("`lifespan` দিয়ে DB পুল ও HTTP ক্লায়েন্ট একবার বানিয়ে শাটডাউনে বন্ধ করো।", "Manage shared pools via `lifespan`."), detail: t("`lifespan` দিয়ে DB পুল ও HTTP ক্লায়েন্ট একবার বানিয়ে শাটডাউনে বন্ধ করো।", "Manage shared pools via `lifespan`.") },
      { title: t("Pydantic v2 Rust-core ভ্যালিডেশন দিয়ে ইনপুট বাউন্ডারি শক্ত রাখো।", "Enforce strict bounds at edge with Pydantic v2."), detail: t("Pydantic v2 Rust-core ভ্যালিডেশন দিয়ে ইনপুট বাউন্ডারি শক্ত রাখো।", "Enforce strict bounds at edge with Pydantic v2.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("`async def` + `httpx`", "`async def` + `httpx`"), c: t("হাজারো I/O কানেকশন কম RAM-এ", "High I/O concurrency, low RAM"), rust: t("একটা ব্লকিং কলেই পুরো লুপ জমে", "Any sync call stalls all requests"), csharp: t("API Gateway, DB/HTTP orchestration", "I/O-bound microservices") },
      { label: t("Plain `def` (threadpool)", "Plain `def` (threadpool)"), c: t("সিঙ্ক SDK-তে নিরাপদ", "Safe with legacy sync SDKs"), rust: t("ডিফল্ট ৪০ থ্রেডে সীমাবদ্ধ", "Capped threadpool (40 default)"), csharp: t("লিগ্যাসি DB/ব্লকিং লাইব্রেরি", "Sync I/O endpoints") },
    ],
    quiz: [
      { id: "bp-fa-1", question: t("`async def` FastAPI রুটে `time.sleep(5)` দিলে কী হয়?", "What happens when `time.sleep(5)` runs inside `async def`?"), options: [t("শুধু ওই ইউজার অপেক্ষা করে", "Only that request waits"), t("পুরো ওয়ার্কারের Event Loop ৫ সেকেন্ড ব্লক হয়", "Entire worker event loop freezes for 5s"), t("FastAPI নিজেই threadpool-এ সরায়", "FastAPI auto-offloads it"), t("Pydantic এরর দেয়", "Pydantic raises ValidationError")], correctIndex: 1, explanation: t("`async def` সরাসরি Event Loop থ্রেডে চলে — তাই সিঙ্ক স্লিপ পুরো প্রসেস আটকে দেয়।", "`async def` runs on the main loop thread; use `await asyncio.sleep(5)` instead.") },
      { id: "bp-fa-2", question: t("প্রতিটি রিকোয়েস্টে নতুন `httpx.AsyncClient()` বানালে কী সমস্যা হয়?", "What breaks if you instantiate `AsyncClient()` per request?"), options: [t("কিছুই না, GC দ্রুত ক্লিন করে", "Nothing, GC cleans it"), t("TLS হ্যান্ডশেক/কানেকশন পুল অপচয় ও ephemeral port exhaustion", "Lost connection pooling, TLS overhead & socket exhaustion"), t("CORS বন্ধ হয়", "CORS breaks"), t("JSON ডাবল এনকোড হয়", "JSON double-encodes")], correctIndex: 1, explanation: t("`lifespan` দিয়ে ১টি শেয়ার্ড ক্লায়েন্ট পুনর্ব্যবহার করাই স্ট্যান্ডার্ড।", "Reuse a pooled client across requests via `lifespan`.") },
      { id: "bp-fa-3", question: t("কোন কারণে `yield` নির্ভর Dependency-এর cleanup নিরাপদ?", "Why use `yield` in a FastAPI `lifespan` or dependency?"), options: [t("দ্রুত JSON পাঠায়", "Faster JSON serialization"), t("এক্সেপশন হলেও `finally`-এর মতো DB/HTTP রিসোর্স বন্ধ হয়", "Guarantees teardown even if exceptions occur"), t("GIL বন্ধ করে", "Disables Python GIL"), t("Cache তৈরি করে", "Adds Redis caching")], correctIndex: 1, explanation: t("`yield` এর পরের কোড রিকোয়েস্ট/অ্যাপ শেষে এরর হলেও চলে।", "Code after `yield` executes reliably during teardown.") },
      { id: "bp-fa-4", question: t("CPU-heavy ইমেজ রিসাইজ `async def`-এ কীভাবে চালাবে?", "How should CPU-heavy image resizing be handled in FastAPI?"), options: [t("সরাসরি `async def` লুপে", "Directly inline"), t("Background queue (Celery/ARQ) বা ProcessPoolExecutor-এ", "Offload to worker queue (Celery/ARQ) or ProcessPoolExecutor"), t("শুধু `await` যোগ করে", "Wrap with `async` keyword"), t("`print()` সরিয়ে", "Remove print logs")], correctIndex: 1, explanation: t("GIL-এর কারণে CPU কাজ আলাদা প্রসেস/ওয়ার্কারে পাঠাতে হয়।", "Offload CPU-bound work out of the event loop process.") },
    ],
    furtherReading: [REF_FASTAPI_EVENTS, REF_FASTAPI_ASYNC],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি মূল শব্দ:", "Core concepts:"), terms: [{ term: "ASGI", meaning: t("Python async ওয়েব ইন্টারফেস (Uvicorn/Hypercorn)।", "Async Server Gateway Interface.") }, { term: "GIL", meaning: t("একই প্রসেসে ১ সময়ে ১টি থ্রেড Python bytecode চালায়।", "Global Interpreter Lock for CPU threads.") }, { term: "Lifespan", meaning: t("অ্যাপ চালু ও বন্ধের এককালীন হুক।", "Startup/shutdown resource lifecycle hook.") }] },
      naiveExample: { heading: t("Naive Bug: প্রতি রিকোয়েস্টে DB ও HTTP ক্লায়েন্ট তৈরি", "Naive Bug: Sync I/O & Unpooled Client"), intro: t("লোড টেস্টেই `TimeoutError` ও CPU ১০০%।", "Crashes under moderate concurrency."), lang: "c", code: `/* @app.get("/u") async def get_u(): return requests.get(URL).json() */`, output: `p99 latency: 12,400ms (all other routes /health timing out!)`, whyItFailed: [t("ব্লকিং `requests` Event Loop-কে জিম্মি করে — /health প্রোবও আটকে যায়!", "Blocking HTTP freezes the event loop, failing K8s readiness probes too.")] },
      microSteps: [
        { stepTitle: t("১. Lifespan সেটআপ", "1. Wire Lifespan"), explain: t("`AsyncClient` ও SQLAlchemy `AsyncEngine` once-per-process তৈরি করো।", "Initialize pools once on startup."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("রিসোর্স শেয়ার্ড", "Shared pool")] },
        { stepTitle: t("২. Strict Pydantic", "2. Strict Pydantic v2"), explain: t("সব ইনপুট মডেল `Field` লিমিট ও `ConfigDict(extra='forbid')` দিয়ে বাঁধো।", "Reject unexpected fields and unbounded strings."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("ইনপুট সুরক্ষা", "Edge guard")] },
        { stepTitle: t("৩. Async DB Session", "3. Request-Scoped DB Session"), explain: t("`yield` ডিপেন্ডেন্সি দিয়ে প্রতিটি রিকোয়েস্টে আলাদা `AsyncSession` দাও।", "Never share one ORM session across concurrent tasks."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("সেশন আইসোলেশন", "Per-request session")] },
      ],
      traps: [
        { title: t("Trap 1: Blocking ORM Call in `async def`", "Sync SQLAlchemy in Async Route"), severity: "perf", lang: "c", incorrectCode: `/* async def items(): return db.query(Item).all() */`, errorOutput: `Event loop stalled under 50 concurrent users`, correctCode: `/* async def items(): return (await db.execute(select(Item))).scalars().all() */`, explanation: t("`async def`-এ সবসময় async driver (`asyncpg`) ও `await` ব্যবহার করো।", "Pair `AsyncSession` with `asyncpg` and explicit `await`.") },
        { title: t("Trap 2: MissingGreenlet Lazy Load", "Lazy Load Crash in Async SQLAlchemy"), severity: "crash", lang: "c", incorrectCode: `/* return user.orders  # lazy load after await! */`, errorOutput: `sqlalchemy.exc.MissingGreenlet: greenlet_spawn has not been called`, correctCode: `/* select(User).options(selectinload(User.orders)) */`, explanation: t("Async SQLAlchemy-তে সম্পর্কগুলো আগেই `selectinload`/`joinedload` দিয়ে লোড করো।", "Eager-load relationships explicitly in async mode.") },
        { title: t("Trap 3: Shared Mutable `AsyncSession`", "Session Race Under `gather()`"), severity: "crash", lang: "c", incorrectCode: `/* await asyncio.gather(q1(session), q2(session)) */`, errorOutput: `InvalidRequestError: This session is provisioning a new connection`, correctCode: `/* Create separate session per concurrent coroutine */`, explanation: t("একটি `AsyncSession` কখনোই `asyncio.gather`-এ শেয়ার করবে না।", "Each concurrent task needs its own `AsyncSession`.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("গভীর ইন্টারভিউ ফলো-আপ:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** `def` বনাম `async def` কখন? **Senior:** `MissingGreenlet` কেন হয় এবং `expire_on_commit=False` কেন জরুরি? **Staff+:** K8s-এ Gunicorn+Uvicorn workers বনাম ১টা Uvicorn প্রক্রিয়া per container (cgroup CPU limit অনুযায়ী) কোনটি বেশি প্রেডিক্টেবল?", "**Staff+:** Prefer 1 Uvicorn process per small container sized to cgroup CPU, enabling graceful SIGTERM drains and isolated OOM blast radius.") }], checklist: [t("কোনো `requests`/`time.sleep` `async def`-এ নেই।", "Zero blocking I/O in async routes."), t("`lifespan` দিয়ে পুল ক্লোজ হচ্ছে।", "Pools closed cleanly on shutdown.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Hardened FastAPI Orders Endpoint", "Mini Challenge: Pool-Safe Orders API"), prompt: t("`lifespan`-এ `AsyncClient` খুলে `POST /orders` বানাও যাতে Pydantic `extra='forbid'` ও টাইমআউট এরর হ্যান্ডলিং থাকে।", "Build `POST /orders` with lifespan-managed `AsyncClient`, strict Pydantic v2 bounds, and 504 timeout mapping."), hint: t("`httpx.TimeoutException` ধরে `504 Gateway Timeout` দাও।", "Map `TimeoutException` to HTTP 504."), lang: "c", sampleSolution: `// lifespan -> app.state.http -> try/except TimeoutException -> HTTPException(504)`, variationTwists: [{ title: t("Add Idempotency", "Idempotency Header"), prompt: t("`Idempotency-Key` হেডার চেক করে ডুপ্লিকেট অর্ডার আটকাও।", "Deduplicate retries safely.") }, { title: t("Eager Load", "Fix MissingGreenlet"), prompt: t("`selectinload` দিয়ে ইউজারের অর্ডার লিস্ট ফেরত দাও।", "Avoid implicit lazy loading.") }] },
      nextBridge: { text: t("এরপর শিখো **FastAPI Testing, Background Jobs ও প্রোডাকশন Worker মডেল**!", "Next: testing with `httpx.AsyncClient`, background task traps, and production Uvicorn tuning!"), nextSlug: "backend-python-fastapi-testing-prod", nextTitle: t("FastAPI Testing & Prod", "FastAPI Testing & Prod") },
    },
  },

  // =========================================================================
  // 2. Python (FastAPI) — Testing, Background Workers & Prod Deployment
  // =========================================================================
  {
    slug: "backend-python-fastapi-testing-prod",
    stageId: 9,
    order: 911,
    codeMode: "polyglot-backend",
    title: t(
      "Python (FastAPI) প্রোডাকশন: httpx Async টেস্ট, BackgroundTasks ফাঁদ ও Worker টিউনিং",
      "Python (FastAPI) Production: Async Tests, BackgroundTasks Traps & Workers",
    ),
    shortTitle: t("FastAPI Testing & Prod", "FastAPI Testing & Prod"),
    summary: t(
      "`pytest` + `httpx.AsyncClient` ও `dependency_overrides` দিয়ে দ্রুত টেস্ট, ইন-প্রসেস `BackgroundTasks` বনাম Celery/ARQ ডুরেবল কিউ, এবং Uvicorn/Gunicorn শাটডাউন টিউনিং।",
      "Test FastAPI reliably with `httpx.AsyncClient` and `dependency_overrides`, know when `BackgroundTasks` loses jobs, and configure production workers safely.",
    ),
    readMinutes: 20,
    difficulty: "Intermediate",
    prerequisites: ["backend-python-fastapi-async-di"],
    whyItMatters: t(
      "পেমেন্ট ইমেইল বা ইনভয়েস জেনারেশন `BackgroundTasks`-এ দিলে ডিপ্লয়ের সময় পড রিস্টার্ট হলেই জব চিরতরে হারিয়ে যায়! প্রোডাকশনে ডুরেবিলিটি ও ফাস্ট টেস্ট হারনেস অপরিহার্য।",
      "Putting critical jobs (invoices, webhooks) inside in-process `BackgroundTasks` silently drops work whenever a pod restarts or OOM-kills.",
    ),
    mentalModel: {
      heading: t("খাতায় লেখা নোট (`BackgroundTasks`) বনাম পোস্ট-অফিস রসিদ (Durable Queue)", "In-Memory Sticky Note vs Durable Queue"),
      paragraphs: [
        t(
          "**`BackgroundTasks`:** রিকোয়েস্ট `200 OK` দেওয়ার পর একই প্রসেসে কাজ চালায়। হালকা লগিং/মেট্রিকের জন্য ঠিক আছে, কিন্তু রিস্টার্টে হারিয়ে যায় এবং কোনো retry/DLQ নেই।",
          "**`BackgroundTasks`:** Fire-and-forget inside the web process—lost on crash, no retries, no dead-letter queue.",
        ),
        t(
          "**`dependency_overrides`:** টেস্টে আসল Stripe বা Postgres-এর বদলে ফেক/টেস্ট DB ইনজেক্ট করার সবচেয়ে ক্লিন উপায় — টেস্ট শেষে `clear()` করতে ভুলবে না!",
          "**`app.dependency_overrides`:** Swap real clients for deterministic fakes during `pytest`, always clearing overrides after each test.",
        ),
      ],
      analogy: t("রেস্টুরেন্টের কাস্টমার যাওয়ার পর ক্যাশিয়ার নিজে চিঠি পোস্ট করবে ভাবলে দোকানে আগুন লাগলে চিঠিও পুড়ে যাবে; কুরিয়ার অফিসে (Redis/RabbitMQ) রসিদ দিলে তবেই গ্যারান্টি!", "In-memory tasks burn with the process; a brokered queue persists until acknowledged."),
    },
    predictPuzzle: {
      prompt: t("একটি pytest ফাইলে `app.dependency_overrides[get_db] = fake_db` সেট করে ১ম টেস্ট পাস করলে। কিন্তু পরের টেস্টে আসল DB টেস্ট করতে গিয়েও `fake_db` রান হচ্ছে! কেন?", "Test 1 overrides `get_db` with `fake_db`, and Test 2 mysteriously still uses `fake_db`. Why?"),
      answer: t("`app.dependency_overrides` হলো **গ্লোবাল মিউটেবল ডিকশনারি**! pytest fixture-এ `yield` এর পরে `app.dependency_overrides.clear()` না দিলে পরের সব টেস্টে লিক করে!", "`app.dependency_overrides` mutates the global app object—always clear it in fixture teardown!"),
    },
    visualizerId: "auth-trace-flow",
    visualizerIntro: t("সার্ভিস বাউন্ডারি ও টেস্টেবল ডিপেন্ডেন্সি ফ্লো দেখে নাও।", "Trace clean request/dependency boundaries from test harness to handler."),
    codeExample: {
      title: t("FastAPI pytest + AsyncClient vs Go/Node টেস্ট", "Async API Testing — Python / Go / TS"),
      description: t("ডুপ্লিকেট HTTP সার্ভার ছাড়াই ASGI ট্রান্সপোর্ট টেস্ট।", "Fast in-memory ASGI integration testing."),
      python: {
        code: `import pytest
from httpx import ASGITransport, AsyncClient
from app import app, get_http

@pytest.mark.asyncio
async def test_create_order_validates():
    app.dependency_overrides[get_http] = lambda: object()
    try:
        async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as ac:
            r = await ac.post("/orders", json={"sku": "BK1", "qty": 2})
        assert r.status_code == 200
    finally:
        app.dependency_overrides.clear()`,
        note: t("`httpx` 0.28+ এ `ASGITransport(app=app)` ব্যবহার করতে হয় (পুরোনো `app=` আর্গুমেন্ট রিমুভড)।", "Use `ASGITransport(app=app)` on modern `httpx`."),
        runCmd: "pytest -q",
      },
      go: {
        code: `// Go equivalent: httptest.NewRequest + NewRecorder (zero socket needed)
rec := httptest.NewRecorder()
mux.ServeHTTP(rec, httptest.NewRequest("GET", "/health", nil))`,
        note: t("Go-র `httptest` পোর্ট ওপেন ছাড়াই ন্যানোসেকেন্ডে হ্যান্ডলার টেস্ট করে।", "Zero-port testing with stdlib `net/http/httptest`."),
       runCmd: "go run main.go", },
      typescript: {
        code: `// Node/TS equivalent: supertest / app.inject() (Fastify)
const res = await app.inject({ method: "POST", url: "/orders", payload: { sku: "BK1", qty: 2 } });`,
        note: t("Fastify `inject()` ও NestJS `Test.createTestingModule()` সকেট ছাড়াই টেস্ট চালায়।", "Fast in-memory injection without binding ports."),
       runCmd: "npx tsx server.ts", },
    },
    keyTakeaways: [
      { title: t("ক্রিটিক্যাল জব সবসময় ডুরেবল কিউ (Celery/ARQ/Kafka)-তে দাও, `BackgroundTasks`-এ নয়।", "Use durable queues for anything that must not vanish on crash."), detail: t("ক্রিটিক্যাল জব সবসময় ডুরেবল কিউ (Celery/ARQ/Kafka)-তে দাও, `BackgroundTasks`-এ নয়।", "Use durable queues for anything that must not vanish on crash.") },
      { title: t("`app.dependency_overrides.clear()` সবসময় `finally`/fixture teardown-এ রাখো।", "Always clear dependency overrides after each test."), detail: t("`app.dependency_overrides.clear()` সবসময় `finally`/fixture teardown-এ রাখো।", "Always clear dependency overrides after each test.") },
      { title: t("প্রোডাকশনে `--timeout-keep-alive` লোড ব্যালেন্সারের idle timeout-এর চেয়ে বেশি রাখো।", "Avoid 502 race conditions by aligning keep-alive timeouts with ALB/Nginx."), detail: t("প্রোডাকশনে `--timeout-keep-alive` লোড ব্যালেন্সারের idle timeout-এর চেয়ে বেশি রাখো।", "Avoid 502 race conditions by aligning keep-alive timeouts with ALB/Nginx.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("`BackgroundTasks`", "`BackgroundTasks`"), c: t("জিরো ইনফ্রা সেটআপ", "Zero extra infra"), rust: t("রিস্টার্টে হারায়, retry নেই", "Lost on crash, no retries"), csharp: t("বেস্ট-এফোর্ট অডিট/লগ", "Best-effort telemetry") },
      { label: t("Celery / ARQ / SQS", "Celery / ARQ / SQS"), c: t("Retry, DLQ, durability", "Retries, DLQ & durability"), rust: t("ব্রোকার মেইনটেন্যান্স", "Broker ops overhead"), csharp: t("ইমেইল, পেমেন্ট ওয়েবহুক, রিপোর্ট", "Business-critical jobs") },
    ],
    quiz: [
      { id: "bp-fp-1", question: t("ক্লায়েন্ট মাঝে মাঝে `502 Bad Gateway` পায় ঠিক idle কানেকশন পুনর্ব্যবহারের সময়। কারণ?", "Intermittent 502s happen when an ALB reuses an idle keep-alive connection to Uvicorn. Root cause?"), options: [t("Python GC বন্ধ", "GC disabled"), t("Uvicorn `timeout_keep_alive` (5s) লোড ব্যালেন্সারের idle timeout (60s)-এর চেয়ে কম!", "Uvicorn closes idle TCP socket before ALB stops sending to it"), t("TLS 1.3 বন্ধ", "TLS disabled"), t("Pydantic ধীর", "Slow Pydantic")], correctIndex: 1, explanation: t("সার্ভারের keep-alive সবসময় লোড ব্যালেন্সারের চেয়ে বড় (যেমন 65s vs 60s) রাখতে হয়।", "Keep backend idle timeout higher than the proxy/ALB idle timeout.") },
      { id: "bp-fp-2", question: t("পেমেন্ট কনফার্মেশন ইমেইল পাঠাতে কোনটি সঠিক?", "Where should payment confirmation email jobs run?"), options: [t("`BackgroundTasks`", "`BackgroundTasks`"), t("Outbox + ডুরেবল কিউ (Celery/ARQ/SQS)", "Transactional Outbox + durable queue"), t("`async def`-এ `time.sleep`", "Sleep inside route"), t("ফ্রন্টএন্ড JS লুপ", "Frontend retry loop")], correctIndex: 1, explanation: t("DB রিস্টার্ট বা ডিপ্লয়ে জব হারাতে না চাইলে ডুরেবল কিউ জরুরি।", "Durable queues preserve jobs across deployments and crashes.") },
      { id: "bp-fp-3", question: t("`httpx` দিয়ে FastAPI টেস্টে `ASGITransport` ব্যবহার করলে কী সুবিধা?", "Benefit of `ASGITransport(app=app)` in tests?"), options: [t("নেটওয়ার্ক পোর্ট খোলে না, দ্রুত ও ডিটারমিনিস্টিক", "In-memory, fast, no port conflicts"), t("Redis অটো চালু হয়", "Starts Redis"), t("CPU স্পিড দ্বিগুণ", "2x CPU"), t("স্কিমা মাইগ্রেট করে", "Runs Alembic")], correctIndex: 0, explanation: t("ASGI সরাসরি মেমোরিতে চলে বলে CI-তে পোর্ট কনফ্লিক্ট হয় না।", "Runs ASGI app in-process with zero socket flakiness.") },
      { id: "bp-fp-4", question: t("প্রোডাকশনে `--reload` ফ্ল্যাগ চালু রাখলে কী বিপদ?", "What goes wrong if `--reload` is left on in production?"), options: [t("শুধু লগ বাড়ে", "Only extra logs"), t("ফাইল ওয়াচার মেমোরি/CPU খায় ও অপ্রত্যাশিত প্রসেস রিস্টার্ট ঘটায়", "File watcher overhead and unsafe restarts"), t("HTTPS বন্ধ হয়", "Breaks TLS"), t("JSON ভাঙে", "Corrupts JSON")], correctIndex: 1, explanation: t("`--reload` শুধুই লোকাল ডেভেলপমেন্টের জন্য।", "Never enable auto-reload in production containers.") },
    ],
    furtherReading: [REF_FASTAPI_EVENTS, REF_FASTAPI_ASYNC],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("মূল ধারণা:", "Terms:"), terms: [{ term: "Keep-Alive Race", meaning: t("সার্ভার আগে সকেট ক্লোজ করে দিলে প্রক্সি ৫0২ পায়।", "Upstream closes socket as proxy sends a request.") }, { term: "DLQ", meaning: t("বারবার ব্যর্থ জব রাখার Dead-Letter Queue।", "Queue isolating poison messages after max retries.") }] },
      naiveExample: { heading: t("Naive: In-process BackgroundTasks-এ পেমেন্ট ওয়েবহুক", "Naive: Billing Inside BackgroundTasks"), intro: t("রোলআউটের সময় ১২% ওয়েবহুক হারিয়ে গেল।", "Rolling deploy silently dropped jobs."), lang: "c", code: `/* bg.add_task(charge_and_notify, order_id) */`, output: `Pod SIGTERM -> 14 pending tasks evaporated with zero logs!`, whyItFailed: [t("প্রসেস মরলে মেমোরি টাস্কও মরে!", "No persistence, retry, or observability.")] },
      microSteps: [
        { stepTitle: t("১. Async টেস্ট হারনেস", "1. ASGITransport Harness"), explain: t("`dependency_overrides` ও `try/finally clear()` স্ট্যান্ডার্ড বানাও।", "Isolate test overrides strictly."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("নির্ভরযোগ্য CI", "Clean CI")] },
        { stepTitle: t("২. Keep-Alive টিউনিং", "2. Timeout Alignment"), explain: t("ALB 60s হলে Uvicorn `--timeout-keep-alive 65`।", "Prevent 502 idle races."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("জিরো ৫0২", "No 502 spike")] },
        { stepTitle: t("৩. Durable Worker", "3. Move Critical Jobs"), explain: t("ARQ/Celery + idempotency key দিয়ে রিট্রাই-সেফ জব।", "Survive deploys cleanly."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("জিরো লস", "At-least-once")] },
      ],
      traps: [
        { title: t("Trap 1: Override Leak Across Pytest", "Leaked `dependency_overrides`"), severity: "crash", lang: "c", incorrectCode: `/* app.dependency_overrides[get_db] = fake_db # never cleared */`, errorOutput: `Subsequent integration test silently talks to fake stub!`, correctCode: `/* try: yield client  finally: app.dependency_overrides.clear() */`, explanation: t("গ্লোবাল অ্যাপ মিউটেশন সবসময় পরিষ্কার করো।", "Clear overrides in fixture teardown.") },
        { title: t("Trap 2: Keep-Alive 502 Storm", "Upstream Timeout Shorter Than Proxy"), severity: "perf", lang: "c", incorrectCode: `/* ALB idle=60s, uvicorn --timeout-keep-alive 5 */`, errorOutput: `Random HTTP 502s during low-traffic bursts`, correctCode: `/* uvicorn --timeout-keep-alive 65 --timeout-graceful-shutdown 25 */`, explanation: t("সার্ভার সবসময় প্রক্সির পরে কানেকশন ক্লোজ করবে।", "Keep server idle timeout strictly greater than LB timeout.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** `BackgroundTasks` বনাম Celery? **Senior:** Uvicorn workers সংখ্যা `2*CPU+1` না করে async I/O-তে `1` per container কেন ভালো? **Staff+:** Alembic migration + rolling deploy-এ Expand-Contract না করলে পুরোনো পড ক্র্যাশ করে কীভাবে?", "**Staff+:** Pair graceful SIGTERM drains with backward-compatible schema migrations.") }], checklist: [t("কোনো ক্রিটিক্যাল জব `BackgroundTasks`-এ নেই।", "Critical work uses durable queue."), t("Keep-alive > LB timeout।", "Timeout alignment verified.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Zero-Leak Async Test Suite", "Mini Challenge: Clean FastAPI Test Harness"), prompt: t("`pytest` ফিক্সচার বানাও যা `ASGITransport` ও `dependency_overrides` দিয়ে ভ্যালিড/ইনভ্যালিড অর্ডার টেস্ট করে।", "Build a leak-free async pytest fixture testing 200 and 422 cases."), hint: t("`finally`-তে `clear()` রাখো।", "Guarantee cleanup on failure."), lang: "c", sampleSolution: `// pytest_asyncio.fixture -> yield AsyncClient -> clear overrides`, variationTwists: [{ title: t("Timeout Test", "504 Test"), prompt: t("ফেক ক্লায়েন্ট থেকে `TimeoutException` ছুড়ে `504` ভেরিফাই করো।", "Test error mapping paths.") }] },
      nextBridge: { text: t("এবার Python থেকে **Go `net/http` (`ServeMux` + Middleware + `context.Context`)**-এ যাই!", "Next: Go's zero-dependency `net/http` `ServeMux` routing, middleware, and context cancellation!"), nextSlug: "backend-go-nethttp-servemux-middleware", nextTitle: t("Go net/http & Middleware", "Go net/http & Middleware") },
    },
  },

  // =========================================================================
  // 3. Go — net/http ServeMux, Middleware & Context Cancellation
  // =========================================================================
  {
    slug: "backend-go-nethttp-servemux-middleware",
    stageId: 9,
    order: 912,
    codeMode: "polyglot-backend",
    title: t(
      "Go ব্যাকএন্ড: আধুনিক `net/http` ServeMux, Middleware চেইন ও `context.Context`",
      "Go Backend: Modern `net/http` ServeMux, Middleware & `context.Context`",
    ),
    shortTitle: t("Go net/http & Middleware", "Go net/http & Middleware"),
    summary: t(
      "Go 1.22+ এর উন্নত `http.ServeMux` (`GET /orders/{id}`), কোনো ফ্রেমওয়ার্ক ছাড়াই Middleware চেইন, `http.Server` টাইমআউট ফিক্স এবং `r.Context()` ক্যান্সেলেশন প্রোপাগেশন।",
      "Build production Go APIs with Go 1.22+ `ServeMux` method/wildcard routing, idiomatic middleware, safe `http.Server` timeouts, and `r.Context()` propagation.",
    ),
    readMinutes: 22,
    difficulty: "Intermediate",
    prerequisites: ["backend-rest-grpc-graphql"],
    whyItMatters: t(
      "Go-তে `http.ListenAndServe(\":8080\", mux)` লিখলে **কোনো Read/Write/Idle টাইমআউটই থাকে না!** ১টি ধীর ক্লায়েন্ট (Slowloris) সব মেমোরি/সকেট আটকে পুরো সার্ভার ফেলে দিতে পারে।",
      "Using bare `http.ListenAndServe` leaves zero timeouts—exposing your Go server directly to Slowloris attacks and leaked goroutines.",
    ),
    mentalModel: {
      heading: t("পেঁয়াজের স্তর (Middleware) + বাতিল ঘড়ি (`context.Context`)", "Onion Middleware + Shared Cancellation Clock"),
      paragraphs: [
        t(
          "**Go 1.22+ `ServeMux`:** এখন আর সাধারণ API-তে ভারী রাউটার বাধ্যতামূলক নয় — `mux.HandleFunc(\"GET /orders/{id}\", ...)` এবং `r.PathValue(\"id\")` স্ট্যান্ডার্ড লাইব্রেরিতেই আছে!",
          "**Modern `ServeMux`:** Method matching (`GET`, `POST`), path wildcards (`{id}`), and `r.PathValue(\"id\")` ship directly in stdlib.",
        ),
        t(
          "**`r.Context()`:** ক্লায়েন্ট কানেকশন কেটে দিলে `r.Context().Done()` ফায়ার করে — ওই কনটেক্সট DB কোয়েরি ও ডাউনস্ট্রিম HTTP কলে পাস করলে অযথা কাজ বন্ধ হয়।",
          "**`r.Context()`:** Pass the request context into every DB query and outbound HTTP call so client disconnects stop wasted downstream work immediately.",
        ),
      ],
      analogy: t("অর্ডার ক্যান্সেল করে কাস্টমার বেরিয়ে গেলে রান্নাঘরে (DB) বেল বাজিয়ে (`ctx.Done()`) রান্না থামানো — যেন গ্যাস ও সময় নষ্ট না হয়!", "Canceling a kitchen ticket when the diner walks out prevents wasting effort on a dead request."),
    },
    predictPuzzle: {
      prompt: t("Go হ্যান্ডলারে তুমি `db.Query(sql)` কল করলে (`QueryContext` নয়), আর ইউজার ২ সেকেন্ড পরে ব্রাউজার বন্ধ করল। DB কোয়েরিটা কি থামবে?", "Your handler calls `db.Query(sql)` instead of `db.QueryContext(r.Context(), sql)`. The client disconnects. Does Postgres cancel the heavy query?"),
      answer: t("**না!** `context.Background()` বা নন-কনটেক্সট কল কখনো ক্যান্সেলেশন সিগন্যাল পায় না — DB CPU ১০০% জ্বলতেই থাকবে।", "**No!** Without `r.Context()`, the driver never receives cancellation and Postgres burns CPU to completion."),
    },
    visualizerId: "tcp-tls",
    visualizerIntro: t("কানেকশন লাইফসাইকেল ও রিকোয়েস্ট টাইমআউট বাউন্ডারি দেখো।", "Visualize TCP connection lifetime alongside HTTP server timeouts."),
    codeExample: {
      title: t("Go 1.22+ ServeMux + Safe Timeouts vs Python/TS", "Modern `net/http` Server — Go / Python / TS"),
      description: t("রিসোর্স-সেফ `http.Server` এবং মিডলওয়্যার র‍্যাপিং।", "Explicit timeouts, `PathValue`, and logging middleware."),
      python: {
        code: `# Python FastAPI equivalent
@app.get("/orders/{order_id}")
async def get_order(order_id: str): return {"id": order_id}`,
        note: t("FastAPI-তেও `httpx` ও DB কলে টাইমআউট স্পষ্ট করে দাও।", "Always pass explicit timeouts to downstream calls."),
       runCmd: "python3 app.py", },
      go: {
        code: `package main

import (
    "log/slog"
    "net/http"
    "time"
)

func logMW(next http.Handler) http.Handler {
    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        start := time.Now()
        next.ServeHTTP(w, r)
        slog.Info("req", "method", r.Method, "path", r.URL.Path, "ms", time.Since(start).Milliseconds())
    })
}

func main() {
    mux := http.NewServeMux()
    mux.HandleFunc("GET /orders/{id}", func(w http.ResponseWriter, r *http.Request) {
        id := r.PathValue("id")
        w.Write([]byte("order:" + id))
    })
    srv := &http.Server{
        Addr:              ":8080",
        Handler:           logMW(mux),
        ReadHeaderTimeout: 5 * time.Second,
        ReadTimeout:       10 * time.Second,
        WriteTimeout:      15 * time.Second,
        IdleTimeout:       60 * time.Second,
    }
    _ = srv.ListenAndServe()
}`,
        note: t("`ReadHeaderTimeout` Slowloris অ্যাটাক আটকায় — প্রোডাকশনে সবসময় সেট করো!", "`ReadHeaderTimeout` stops Slowloris header-dribbling attacks."),
        runCmd: "go run main.go",
      },
      typescript: {
        code: `// Express 5 / Node equivalent
app.get("/orders/:id", (req, res) => res.send("order:" + req.params.id));`,
        note: t("Node-এ `server.headersTimeout` ও `server.requestTimeout` যাচাই করো।", "Configure HTTP timeouts explicitly in Node too."),
       runCmd: "npx tsx server.ts", },
    },
    keyTakeaways: [
      { title: t("`http.Server` এ সবসময় `ReadHeaderTimeout`, `ReadTimeout`, `WriteTimeout`, `IdleTimeout` দাও।", "Never use bare `http.ListenAndServe` in production."), detail: t("`http.Server` এ সবসময় `ReadHeaderTimeout`, `ReadTimeout`, `WriteTimeout`, `IdleTimeout` দাও।", "Never use bare `http.ListenAndServe` in production.") },
      { title: t("`r.Context()` সব DB ও outbound HTTP কলে প্রোপাগেট করো।", "Propagate `r.Context()` everywhere."), detail: t("`r.Context()` সব DB ও outbound HTTP কলে প্রোপাগেট করো।", "Propagate `r.Context()` everywhere.") },
      { title: t("Go 1.22+ `ServeMux` অনেক ক্ষেত্রেই থার্ড-পার্টি রাউটার ছাড়াই যথেষ্ট।", "Prefer stdlib `ServeMux` before adding router deps."), detail: t("Go 1.22+ `ServeMux` অনেক ক্ষেত্রেই থার্ড-পার্টি রাউটার ছাড়াই যথেষ্ট।", "Prefer stdlib `ServeMux` before adding router deps.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("Stdlib `net/http`", "Stdlib `net/http`"), c: t("জিরো ডিপেন্ডেন্সি, স্থিতিশীল", "Zero deps, rock-solid"), rust: t("ম্যানুয়াল মিডলওয়্যার/ভ্যালিডেশন", "Manual middleware helpers"), csharp: t("মাইক্রোসার্ভিস ও হাই-পারফর্ম্যান্স API", "Production Go APIs") },
      { label: t("Gin / Echo / Fiber", "Gin / Echo / Fiber"), c: t("দ্রুত বাইন্ডিং ও হেল্পার", "Ergonomic binding helpers"), rust: t("Fiber `fasthttp`-এ stdlib অমিল", "Fiber's fasthttp breaks net/http ecosystem"), csharp: t("বড় CRUD টিম", "Rapid CRUD teams") },
    ],
    quiz: [
      { id: "bp-go1-1", question: t("Go-তে `http.ListenAndServe(\":8080\", mux)` সরাসরি প্রোডাকশনে চালালে কী ঝুঁকি?", "Biggest risk of calling `http.ListenAndServe` directly in prod?"), options: [t("HTTPS কাজ করে না", "No TLS"), t("ডিফল্টে কোনো Read/Write/Idle টাইমআউট নেই (Slowloris/goroutine leak)", "Zero default timeouts allow Slowloris & hung goroutines"), t("JSON বন্ধ", "No JSON"), t("মাল্টি-কোর বন্ধ", "Single core only")], correctIndex: 1, explanation: t("`&http.Server{}` তৈরি করে explicit timeouts দাও।", "Always configure explicit timeouts on `http.Server`."), },
      { id: "bp-go1-2", question: t("`http.ResponseWriter`-এ ভুল করে `defer` না করে `resp.Body.Close()` মিস করলে কী হয়?", "What leaks when forgetting `defer resp.Body.Close()` on an outbound Go HTTP client call?"), options: [t("কিছুই না", "Nothing"), t("TCP কানেকশন পুল ও ফাইল ডেসক্রিপ্টর লিক হয়", "Connection pool reuse breaks & FD/goroutine leaks"), t("বাইনারি বড় হয়", "Bigger binary"), t("TLS সার্টিফিকেট বদলায়", "Breaks cert")], correctIndex: 1, explanation: t("Body না পড়া ও বন্ধ না করলে keep-alive কানেকশন পুনর্ব্যবহার হয় না।", "Always `defer resp.Body.Close()` after checking `err == nil`."), },
      { id: "bp-go1-3", question: t("`ServeMux`-এ `GET /orders/{id}` থেকে আইডি কীভাবে পড়বে?", "How do you read `{id}` from Go 1.22+ `ServeMux`?"), options: [t("`r.URL.Query().Get(\"id\")`", "`r.URL.Query().Get(\"id\")`"), t("`r.PathValue(\"id\")`", "`r.PathValue(\"id\")`"), t("`r.Header.Get(\"id\")`", "`r.Header.Get(\"id\")`"), t("`os.Getenv(\"id\")`", "`os.Getenv(\"id\")`")], correctIndex: 1, explanation: t("Go 1.22+ এ `r.PathValue` বিল্ট-ইন।", "Go 1.22 introduced `r.PathValue(name)`."), },
      { id: "bp-go1-4", question: t("ডাউনস্ট্রিম কলের জন্য হ্যান্ডলার থেকে ব্যাকগ্রাউন্ড goroutine চালু করলে `r.Context()` পাস করা কেন বিপদজনক?", "Why is passing `r.Context()` to a fire-and-forget goroutine dangerous?"), options: [t("রেস কন্ডিশন", "Panic"), t("হ্যান্ডলার রিটার্ন করা মাত্রই `r.Context()` ক্যান্সেল হয়ে যায়!", "It cancels immediately when the HTTP response finishes"), t("JSON ভাঙে", "Corrupts JSON"), t("CPU ১০০%", "100% CPU")], correctIndex: 1, explanation: t("Go 1.21+ এ `context.WithoutCancel(r.Context())` বা আলাদা timeout context ব্যবহার করো।", "Use `context.WithoutCancel(r.Context())` plus an explicit timeout if async work must outlive the request."), },
    ],
    furtherReading: [REF_GO_NETHTTP, REF_GO_CONTEXT],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("Go HTTP মূল টার্ম:", "Key terms:"), terms: [{ term: "http.Handler", meaning: t("`ServeHTTP(w, r)` মেথডযুক্ত একটি মাত্র ইন্টারফেস।", "Single-method HTTP contract.") }, { term: "context.Context", meaning: t("টাইমআউট, ক্যান্সেলেশন ও ট্রেস মান বহন করে।", "Carries deadlines, cancel signals, and trace IDs.") }] },
      naiveExample: { heading: t("Naive: Timeout-হীন `http.Get()` ও `ListenAndServe`", "Naive: Zero-Timeout HTTP Client & Server"), intro: t("একটি ডাউনস্ট্রিম সার্ভিস হ্যাং করলে ১০,০০০ goroutine জমে OOM।", "Hung upstream exhausts all goroutines."), lang: "c", code: `/* resp, _ := http.Get(url) // infinite timeout + leaked Body! */`, output: `goroutines: 48,200 -> OOMKilled`, whyItFailed: [t("`http.DefaultClient` এর Timeout = 0 (অসীম)!", "DefaultClient waits forever.")] },
      microSteps: [
        { stepTitle: t("১. `http.Server` Timeouts", "1. Set Server Timeouts"), explain: t("`ReadHeaderTimeout: 5s` বাধ্যতামূলক।", "Defend against Slowloris."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("নিরাপদ এজ", "Protected edge")] },
        { stepTitle: t("২. `slog` Structured Logging", "2. Middleware + `slog`"), explain: t("রিকোয়েস্ট ল্যাটেন্সি ও স্ট্যাটাস কোড স্ট্রাকচার্ড JSON-এ লগ করো।", "Wrap `ResponseWriter` to capture status code."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("অবজারভেবিলিটি", "JSON logs")] },
        { stepTitle: t("৩. Context Propagation", "3. Pass `r.Context()`"), explain: t("DB ও `http.NewRequestWithContext` ব্যবহার করো।", "Cancel cleanly on client disconnect."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("নো ওয়েস্ট", "Clean cancel")] },
      ],
      traps: [
        { title: t("Trap 1: Calling `WriteHeader` Twice", "Double `WriteHeader` Bug"), severity: "crash", lang: "c", incorrectCode: `/* w.Write([]byte("ok")); w.WriteHeader(400) */`, errorOutput: `http: superfluous response.WriteHeader call`, correctCode: `/* Set headers + WriteHeader BEFORE calling Write() */`, explanation: t("প্রথম `Write()` স্বয়ংক্রিয়ভাবে `200 OK` পাঠিয়ে দেয়!", "Once body bytes start writing, status code is locked to 200.") },
        { title: t("Trap 2: Missing `defer resp.Body.Close()`", "FD & Socket Leak"), severity: "perf", lang: "c", incorrectCode: `/* resp, err := client.Do(req); return io.ReadAll(resp.Body) */`, errorOutput: `too many open files`, correctCode: `/* if err != nil { return err }; defer resp.Body.Close() */`, explanation: t("HTTP/1.1 keep-alive পুনর্ব্যবহারের জন্য Body ক্লোজ বাধ্যতামূলক।", "Always close response body when err == nil.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("ইন্টারভিউ প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** `http.StripPrefix` ও `ServeMux` precedence? **Senior:** `http.MaxBytesReader` ছাড়া বড় JSON বডি OOM ঘটায় কীভাবে? **Staff+:** `http.Transport`-এ `MaxIdleConnsPerHost` ডিফল্ট মাত্র **2** — উচ্চ RPS-এ এটি কীভাবে পোর্ট ও TIME_WAIT স্টর্ম ঘটায়?", "**Staff+:** Bump `MaxIdleConnsPerHost` (default is 2!) to eliminate TIME_WAIT churn on hot upstream hosts.") }], checklist: [t("`http.Server` টাইমআউট ও `MaxBytesReader` সেট।", "Timeouts and body size cap active."), t("`defer resp.Body.Close()` ও `r.Context()`।", "Zero leaked connections.") ] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Timeout-Safe Go API Gateway", "Mini Challenge: Go ServeMux + Middleware"), prompt: t("`GET /items/{id}` ও JSON logging + `recover()` panic middleware সহ safe `http.Server` লেখো।", "Write a Go 1.22+ `ServeMux` server with panic-recovery middleware, `slog`, and all 4 timeouts."), hint: t("Panic হলে `500` JSON দিয়ে কানেকশন বাঁচাও।", "Use `defer recover()` inside middleware."), lang: "c", sampleSolution: `// recoverMW -> logMW -> mux -> &http.Server{ReadHeaderTimeout: 5s, ...}`, variationTwists: [{ title: t("Body Cap", "Limit Request Size"), prompt: t("`http.MaxBytesReader` দিয়ে 1MB লিমিট দাও।", "Reject oversized payloads cleanly.") }] },
      nextBridge: { text: t("এবার দেখো **Go Goroutines, Bounded Worker Pool, `-race` ও Graceful Shutdown**!", "Next: Go concurrency safety, `errgroup`, `-race` detector, and zero-drop `SIGTERM` drains!"), nextSlug: "backend-go-goroutines-graceful-prod", nextTitle: t("Go Concurrency & Shutdown", "Go Concurrency & Shutdown") },
    },
  },

  // =========================================================================
  // 4. Go — Goroutines, Worker Pools, -race & Graceful Shutdown
  // =========================================================================
  {
    slug: "backend-go-goroutines-graceful-prod",
    stageId: 9,
    order: 913,
    codeMode: "polyglot-backend",
    title: t(
      "Go কনকারেন্সি ও প্রোডাকশন: Goroutine Leak, Worker Pool, `-race` ও Graceful Shutdown",
      "Go Concurrency & Prod: Goroutine Leaks, Worker Pools, `-race` & Graceful Shutdown",
    ),
    shortTitle: t("Go Concurrency & Shutdown", "Go Concurrency & Shutdown"),
    summary: t(
      "আনবাউন্ডেড `go func()` এর বিপদ, `errgroup` বাউন্ডেড কনকারেন্সি, চ্যানেল ব্লকিং লিক, `go test -race` এবং Kubernetes-এ জিরো-ড্রপ `signal.NotifyContext` + `srv.Shutdown`।",
      "Prevent goroutine leaks, bound parallelism with `errgroup`, catch data races with `-race`, and drain active requests cleanly on `SIGTERM`.",
    ),
    readMinutes: 22,
    difficulty: "Intermediate",
    prerequisites: ["backend-go-nethttp-servemux-middleware"],
    whyItMatters: t(
      "একটি Goroutine মাত্র ~2KB মেমোরি নেয়, কিন্তু **Garbage Collector লিক হওয়া goroutine কখনো মুছতে পারে না!** আনবাউন্ডেড `go fn()` আর আন-ড্রেইনড শাটডাউন প্রতিটি ডিপ্লয়ে ৫0২ ও OOM ঘটায়।",
      "Go's GC never collects blocked goroutines. Unbounded `go` spawns and abrupt shutdowns cause silent memory climbs and 502 drops on every deploy.",
    ),
    mentalModel: {
      heading: t("সীমিত কর্মী-দল (Worker Pool) + দোকান বন্ধের নিয়ম (`SIGTERM` Drain)", "Bounded Worker Pool + Closing-Time Drain"),
      paragraphs: [
        t(
          "**Goroutine Leak:** একটি unbuffered channel-এ পাঠানোর সময় কেউ রিসিভ না করলে ওই goroutine অনন্তকাল আটকে থাকে। সবসময় `select { case ch <- v: case <-ctx.Done(): }` লেখো।",
          "**Channel Leak Prevention:** Always pair channel send/receive with `ctx.Done()` so stalled consumers never trap producers forever.",
        ),
        t(
          "**Graceful Shutdown:** `signal.NotifyContext` দিয়ে `SIGTERM` ধরে নতুন রিকোয়েস্ট নেওয়া বন্ধ করো, আর চলমান রিকোয়েস্টগুলোকে ১০–২৫ সেকেন্ড সময় দিয়ে `srv.Shutdown(shutdownCtx)` শেষ করো।",
          "**Graceful Drain:** Listen for `SIGTERM` with `signal.NotifyContext` and give in-flight requests a bounded timeout via `srv.Shutdown`.",
        ),
      ],
      analogy: t("দোকান বন্ধের ঘণ্টা (`SIGTERM`) বাজলে শাটার নামাও, কিন্তু যারা ইতিমধ্যে বিরিয়ানি খাচ্ছে তাদের বের করে না দিয়ে বিল চুকিয়ে বের হতে দাও!", "Close the door to new diners at closing time, but let seated guests finish before turning off the lights."),
    },
    predictPuzzle: {
      prompt: t("একটি Go ফাংশনে `ch := make(chan int)` (unbuffered) বানিয়ে কনকারেন্ট কল করলে। কিন্তু আর্লি-রিটার্ন এরর হলে রিসিভার আগেই বের হয়ে গেল — সেন্ডার goroutine-এর কী হবে?", "Receiver returns early on error while sender calls `ch <- result` on an unbuffered channel. What happens to the sender goroutine?"),
      answer: t("**চিরতরে লিক হয়ে যাবে!** আনবাফারড চ্যানেলে কেউ রিসিভ না করা পর্যন্ত সেন্ডার ব্লকড থাকে। সমাধান: `make(chan int, 1)` অথবা `select` + `<-ctx.Done()`!", "**Forever leaked!** Buffered capacity 1 or `select` with `<-ctx.Done()` prevents the eternal block."),
    },
    visualizerId: "race-condition",
    visualizerIntro: t("শেয়ার্ড স্টেটে ডেটা রেস কীভাবে ঘটে ও মিউটেক্স/চ্যানেল দিয়ে ফিক্স হয় দেখো।", "Visualize concurrent data races caught by `go test -race`."),
    codeExample: {
      title: t("Go Graceful Shutdown + Signal Handling", "Graceful Shutdown — Go / Python / TS"),
      description: t("Kubernetes রোলিং আপডেটে জিরো-ড্রপ শাটডাউন।", "Zero-drop `SIGTERM` handling with bounded drain timeout."),
      python: {
        code: `# Python: uvicorn handles SIGTERM via lifespan teardown automatically
# Set --timeout-graceful-shutdown 20`,
        note: t("Python-এ `asyncio.Semaphore(n)` দিয়ে বাউন্ডেড কনকারেন্সি রাখো।", "Bound fan-out with `asyncio.Semaphore`."),
       runCmd: "python3 app.py", },
      go: {
        code: `ctx, stop := signal.NotifyContext(context.Background(), syscall.SIGINT, syscall.SIGTERM)
defer stop()

go func() {
    if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
        slog.Error("server crashed", "err", err)
        os.Exit(1)
    }
}()

<-ctx.Done()
shutdownCtx, cancel := context.WithTimeout(context.Background(), 15*time.Second)
defer cancel()
if err := srv.Shutdown(shutdownCtx); err != nil {
    slog.Error("forced shutdown", "err", err)
}`,
        note: t("`http.ErrServerClosed` স্বাভাবিক শাটডাউন — এটিকে ফ্যাটাল এরর ভেবো না!", "Ignore `http.ErrServerClosed` during expected graceful shutdown."),
        runCmd: "go test -race ./...",
      },
      typescript: {
        code: `process.on("SIGTERM", () => server.close(() => process.exit(0)));`,
        note: t("Node-এও ইন-ফ্লাইট রিকোয়েস্ট ড্রেইন করতে `close()` ও fallback timer দাও।", "Always pair `SIGTERM` with a hard fallback exit timer."),
       runCmd: "npx tsx server.ts", },
    },
    keyTakeaways: [
      { title: t("CI-তে সবসময় `go test -race ./...` চালাও।", "Always run `-race` in CI."), detail: t("CI-তে সবসময় `go test -race ./...` চালাও।", "Always run `-race` in CI.") },
      { title: t("Goroutine চালানোর আগে ঠিক করো: **এটি কীভাবে ও কখন থামবে?**", "Never start a goroutine without a clear exit path."), detail: t("Goroutine চালানোর আগে ঠিক করো: **এটি কীভাবে ও কখন থামবে?**", "Never start a goroutine without a clear exit path.") },
      { title: t("K8s `terminationGracePeriodSeconds` > `srv.Shutdown` timeout রাখো।", "Keep K8s grace period longer than your server drain window."), detail: t("K8s `terminationGracePeriodSeconds` > `srv.Shutdown` timeout রাখো।", "Keep K8s grace period longer than your server drain window.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("`sync.Mutex`", "`sync.Mutex`"), c: t("সিম্পল কাউন্টার/ম্যাপে দ্রুত", "Fast & clear for shared state"), rust: t("ডেডলক/ভুল আনলক ঝুঁকি", "Lock ordering discipline needed"), csharp: t("ইন-মেমোরি ক্যাশ/কাউন্টার", "Protecting short critical sections") },
      { label: t("Channels / `errgroup`", "Channels / `errgroup`"), c: t("ডেটা ওনারশিপ/ফ্যান-আউট ক্লিন", "Clean fan-out & cancellation"), rust: t("ভুল করলে ডেডলক/লিক", "Leak risk if consumer exits early"), csharp: t("ওয়ার্ক পাইপলাইন ও বাউন্ডেড প্যারালাল কল", "Task orchestration") },
    ],
    quiz: [
      { id: "bp-go2-1", question: t("`map[string]int`-এ একই সাথে একাধিক goroutine থেকে লিখলে কী হয়?", "What happens when two goroutines concurrently write to a plain Go `map`?"), options: [t("স্লো হয় কিন্তু সেফ", "Slow but safe"), t("Fatal runtime crash (`concurrent map writes`) যা `recover()`-ও আটকাতে পারে না!", "Fatal unrecoverable runtime crash"), t("একটা কী বাদ পড়ে", "Silently drops one key"), t("অটো লক হয়", "Auto-locked")], correctIndex: 1, explanation: t("`sync.RWMutex` বা `sync.Map` ব্যবহার করো — সাধারণ ম্যাপ থ্রেড-সেফ নয়।", "Go maps are not concurrency-safe; guard with mutex."), },
      { id: "bp-go2-2", question: t("`errgroup.SetLimit(10)` কী নিশ্চিত করে?", "What does `g.SetLimit(10)` provide on `errgroup.Group`?"), options: [t("১০MB RAM", "10MB memory"), t("একই সময়ে সর্বোচ্চ ১০টি goroutine চলবে (bounded pool)", "Bounds active goroutines to at most 10"), t("১০ সেকেন্ড টাইমআউট", "10s timeout"), t("১০টা retry", "10 retries")], correctIndex: 1, explanation: t("ডাউনস্ট্রিম DB/API ওভারলোড ঠেকাতে বাউন্ডেড কনকারেন্সি অপরিহার্য।", "Prevents thundering herd fan-out."), },
      { id: "bp-go2-3", question: t("`srv.Shutdown()` কল করলে `srv.ListenAndServe()` কী এরর রিটার্ন করে?", "What error does `ListenAndServe()` immediately return once `Shutdown()` starts?"), options: [t("`nil`", "`nil`"), t("`http.ErrServerClosed`", "`http.ErrServerClosed`"), t("`io.EOF`", "`io.EOF`"), t("`context.Canceled`", "`context.Canceled`")], correctIndex: 1, explanation: t("`errors.Is(err, http.ErrServerClosed)` চেক করে স্বাভাবিক এক্সিট শনাক্ত করো।", "Expect `http.ErrServerClosed` on clean shutdown."), },
      { id: "bp-go2-4", question: t("বাজে `go test -race` প্রোডাকশনে সবসময় চালু রাখি না কেন?", "Why isn't `-race` usually enabled in production binaries?"), options: [t("ভুল রেজাল্ট দেয়", "Inaccurate"), t("CPU ও মেমোরি ওভারহেড (৫–১০x মেমোরি ও ~২–২০x CPU)", "Heavy memory & CPU overhead"), t("HTTPS বন্ধ", "Breaks TLS"), t("Linux-এ চলে না", "No Linux support")], correctIndex: 1, explanation: t("`-race` CI, স্টেজিং ও স্ট্রেস টেস্টে চালাও।", "Run `-race` in CI and canary/staging tests."), },
    ],
    furtherReading: [REF_GO_CONTEXT, REF_GO_NETHTTP],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("Go কনকারেন্সি:", "Core terms:"), terms: [{ term: "errgroup", meaning: t("একটি goroutine ফেল করলে বাকিগুলো ক্যান্সেল করে।", "Coordinates goroutines with shared error & context.") }, { term: "Data Race", meaning: t("অসুরক্ষিত কনকারেন্ট মেমোরি অ্যাক্সেস।", "Unsynchronized concurrent read/write.") }] },
      naiveExample: { heading: t("Naive: লুপে আনবাউন্ডেড `go fetch(id)`", "Naive: Unbounded Fan-Out"), intro: t("১ লাখ আইডিতে ১ লাখ goroutine ও DB কানেকশন শেষ।", "Exhausts DB pool & memory instantly."), lang: "c", code: `/* for _, id := range ids { go fetch(id) } // unbounded + no WaitGroup! */`, output: `FATAL: sorry, too many clients already`, whyItFailed: [t("না আছে লিমিট, না আছে ক্যান্সেলেশন, না আছে এরর রিটার্ন।", "Zero backpressure or lifecycle tracking.")] },
      microSteps: [
        { stepTitle: t("১. `errgroup.WithContext`", "1. Bounded Fan-Out"), explain: t("`g.SetLimit(8)` দিয়ে কনকারেন্সি বেঁধে দাও।", "Cap parallel upstream calls."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("কন্ট্রোলড লোড", "Backpressure")] },
        { stepTitle: t("২. `-race` Test", "2. Race Check"), explain: t("CI পাইপলাইনে `go test -race ./...` যোগ করো।", "Catch races before merge."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("রেস-ফ্রি", "Safe state")] },
        { stepTitle: t("৩. Signal Drain", "3. `SIGTERM` Shutdown"), explain: t("K8s preStop + `srv.Shutdown(15s)` সেট করো।", "Zero dropped requests."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("জিরো ৫0২", "Clean deploy")] },
      ],
      traps: [
        { title: t("Trap 1: Blocking Send on Early Return", "Leaked Sender Goroutine"), severity: "perf", lang: "c", incorrectCode: `/* ch := make(chan Result); go func() { ch <- doWork() }() */`, errorOutput: `Goroutine count climbs steadily every hour until OOM`, correctCode: `/* ch := make(chan Result, 1) // or select with <-ctx.Done() */`, explanation: t("আনবাফারড চ্যানেল রিসিভার না পেলে goroutine চিরতরে ঝুলে থাকে।", "Buffer by 1 or select on `ctx.Done()`.") },
        { title: t("Trap 2: `log.Fatal` Skipping `defer`", "Abrupt Exit Loses Cleanup"), severity: "crash", lang: "c", incorrectCode: `/* defer db.Close(); if err != nil { log.Fatal(err) } */`, errorOutput: `db.Close() never executed!`, correctCode: `/* return err from run() so defers unwind in main() */`, explanation: t("`log.Fatal` সরাসরি `os.Exit(1)` ডাকে — কোনো `defer` চলে না!", "Return errors from `run()` instead of calling `os.Exit` directly.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** unbuffered বনাম buffered channel? **Senior:** Go 1.22-তে loop variable capture ফিক্স কীভাবে রেস কমালো? **Staff+:** কন্টেইনারে `GOMAXPROCS` (Go 1.25 auto-cgroup aware!) ভুল হলে CFS CPU throttling P99 ল্যাটেন্সি কীভাবে দ্বিগুণ করে?", "**Staff+:** Keep `GOMAXPROCS` aligned to container cgroup CPU limits to avoid CFS throttling.") }], checklist: [t("CI-তে `-race` পাস।", "Race detector enabled in CI."), t("`SIGTERM` ড্রেইন ভেরিফাইড।", "Graceful shutdown tested.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Bounded Parallel Fetcher", "Mini Challenge: `errgroup` Pool"), prompt: t("`errgroup.SetLimit(5)` দিয়ে ২০টি কাজ চালিয়ে প্রথম এররেই বাকিগুলো ক্যান্সেল করো।", "Process 20 tasks with max 5 concurrent workers and fast-fail cancellation."), hint: t("`g, ctx := errgroup.WithContext(parent)` ব্যবহার করো।", "Pass `ctx` inside every worker closure."), lang: "c", sampleSolution: `// g.SetLimit(5); for _, x := range items { g.Go(func() error { ... }) }`, variationTwists: [{ title: t("Graceful Exit", "SIGINT Cancel"), prompt: t("Ctrl+C দিলে চলমান ওয়ার্কারগুলো ১ সেকেন্ডে থামাও।", "Wire `signal.NotifyContext`.") }] },
      nextBridge: { text: t("এবার যাই **Node.js (Express 5 + Event Loop + Streams/Backpressure)**-এ!", "Next: Node.js Event Loop pitfalls, Express 5 native async error handling, and Zod validation!"), nextSlug: "backend-node-express5-eventloop", nextTitle: t("Node.js Express 5 & Event Loop", "Node.js Express 5 & Event Loop") },
    },
  },

  // =========================================================================
  // 5. Node.js — Express 5, Event Loop Blocking & Streams
  // =========================================================================
  {
    slug: "backend-node-express5-eventloop",
    stageId: 9,
    order: 914,
    codeMode: "polyglot-backend",
    title: t(
      "Node.js ও Express 5: Event Loop ব্লকিং, নেটিভ Async এরর ও Streams/Backpressure",
      "Node.js & Express 5: Event Loop Blocking, Async Errors & Streams",
    ),
    shortTitle: t("Express 5 & Event Loop", "Express 5 & Event Loop"),
    summary: t(
      "Express 5-এর নেটিভ rejected-Promise হ্যান্ডলিং, `JSON.parse`/ReDoS/`crypto.pbkdf2Sync` দিয়ে Event Loop আটকে যাওয়ার ফাঁদ, `worker_threads`, এবং `stream.pipeline` ব্যাকপ্রেশার।",
      "Upgrade cleanly to Express 5 async error handling, avoid blocking Node's single JS thread (ReDoS, sync crypto, giant JSON), and stream large payloads safely.",
    ),
    readMinutes: 22,
    difficulty: "Intermediate",
    prerequisites: ["backend-rest-grpc-graphql"],
    whyItMatters: t(
      "Node.js-এর একটা **catastrophic regex (ReDoS)** বা **`fs.readFileSync`** কল করলে সিঙ্গেল জাভাস্ক্রিপ্ট থ্রেড ১০০% ব্লক হয়ে ১০,০০০ ইউজারের সব API একসাথে থেমে যায়!",
      "A single blocking sync call, huge `JSON.parse`, or ReDoS regex halts Node's event loop and drops every concurrent user.",
    ),
    mentalModel: {
      heading: t("একটি JS থ্রেড + libuv ওয়ার্কার পুল", "One JS Thread + libuv Worker Pool"),
      paragraphs: [
        t(
          "**Express 5 (স্টেবল):** Express 4-এ `async` হ্যান্ডলারে এরর থ্রো হলে `unhandledRejection` হয়ে রিকোয়েস্ট ঝুলে থাকত! Express 5 নিজেই rejected promise ধরে এরর মিডলওয়্যারে পাঠায়।",
          "**Express 5:** Automatically forwards rejected promises from `async` route handlers and middleware straight to your 4-arg error handler.",
        ),
        t(
          "**`pipeline()` Streams:** ১GB ফাইল র‍্যামে লোড (`readFile`) না করে `stream.pipeline` দিয়ে চাঙ্ক-বাই-চাঙ্ক পাঠালে মাত্র কয়েক MB মেমোরিতেই ডাউনলোড চলে এবং ব্যাকপ্রেশার অটো হ্যান্ডল হয়।",
          "**Streams & Backpressure:** Use `node:stream/promises` `pipeline()` so slow clients never cause Node's heap to explode.",
        ),
      ],
      analogy: t("১টা কুরিয়ার পাইপলাইনে বড় পানির ট্যাংক (`readFile`) একবারে ঢাললে ঘর ভেসে যাবে (OOM); ট্যাপ ঘুরিয়ে (`pipeline` stream) পরিমাণমতো দিলে আরামসে পার হয়!", "Streams meter memory flow like a valve instead of flooding RAM."),
    },
    predictPuzzle: {
      prompt: t("একজন ইউজার Express 5 রুটে ৫০MB ফাইল আপলোড/ডাউনলোডের সময় `fs.readFileSync()` কল করল। অন্য ইউজারের `GET /health` এর কী হবে?", "One user triggers `fs.readFileSync()` on a 50MB file. What happens to another user's `GET /health`?"),
      answer: t("**আটকে যাবে (টাইমআউট/K8s restart)!** সিঙ্ক ফাইল I/O মূল JS থ্রেড ব্লক করে। `fs.createReadStream` + `pipeline()` ব্যবহার করো।", "**Blocked until the read completes!** Always stream or use async `fs/promises`."),
    },
    visualizerId: "dotnet-pipeline",
    visualizerIntro: t("রিকোয়েস্ট মিডলওয়্যার ও এরর-হ্যান্ডলিং পাইপলাইন ফ্লো দেখে নাও।", "Trace middleware progression and centralized error handling."),
    codeExample: {
      title: t("Express 5 Async Error Handler + Safe Stream", "Express 5 Async & Streaming — TS / Go / Python"),
      description: t("জিরো unhandledRejection এবং OOM-নিরাপদ স্ট্রিমিং।", "Centralized 4-arg error middleware and `pipeline` streaming."),
      python: {
        code: `# Python FastAPI equivalent: StreamingResponse
return StreamingResponse(file_iterator(), media_type="text/csv")`,
        note: t("বড় CSV/PDF জেনারেট করতে সবসময় স্ট্রিমিং ব্যবহার করো।", "Stream large exports instead of buffering in RAM."),
       runCmd: "python3 app.py", },
      go: {
        code: `// Go equivalent: io.Copy streams directly with tiny 32KB buffer
_, err := io.Copy(w, file)`,
        note: t("Go-র `io.Copy` ডিফল্ট ৩২KB বাফারেই স্ট্রিম করে।", "Idiomatic constant-memory streaming in Go."),
       runCmd: "go run main.go", },
      typescript: {
        code: `import express, { Request, Response, NextFunction } from "express";
import { pipeline } from "node:stream/promises";
import { createReadStream } from "node:fs";

const app = express();
app.use(express.json({ limit: "256kb" }));

app.get("/export", async (_req, res) => {
  res.type("text/csv");
  await pipeline(createReadStream("./report.csv"), res);
});

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  res.status(500).json({ error: err.message });
});`,
        note: t("`express.json({ limit: '256kb' })` বড় JSON বোমা থেকে মেমোরি বাঁচায়!", "Cap JSON body size explicitly at middleware level."),
        runCmd: "npx tsx server.ts",
      },
    },
    keyTakeaways: [
      { title: t("Express 5-এ `async` এরর নেটিভলি 4-arg error middleware-এ যায়।", "Express 5 natively catches rejected async handlers."), detail: t("Express 5-এ `async` এরর নেটিভলি 4-arg error middleware-এ যায়।", "Express 5 natively catches rejected async handlers.") },
      { title: t("কখনোই `readFileSync`/`pbkdf2Sync`/ReDoS মূল Event Loop-এ চালাবে না।", "Keep sync & CPU-heavy work off the event loop."), detail: t("কখনোই `readFileSync`/`pbkdf2Sync`/ReDoS মূল Event Loop-এ চালাবে না।", "Keep sync & CPU-heavy work off the event loop.") },
      { title: t("বড় ফাইলের জন্য `pipeline()` দিয়ে ব্যাকপ্রেশার-সেফ স্ট্রিমিং করো।", "Use `stream/promises` `pipeline()` for large I/O."), detail: t("বড় ফাইলের জন্য `pipeline()` দিয়ে ব্যাকপ্রেশার-সেফ স্ট্রিমিং করো।", "Use `stream/promises` `pipeline()` for large I/O.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("Express 5", "Express 5"), c: t("বিশাল ইকোসিস্টেম, সহজ লার্নিং", "Huge ecosystem, minimal API"), rust: t("ম্যানুয়াল TS/DI/schema", "Less built-in architecture"), csharp: t("দ্রুত API ও মিডলওয়্যার অ্যাপ", "Lightweight REST APIs") },
      { label: t("Fastify", "Fastify"), c: t("দ্রুত স্কিমা সিরিয়ালাইজেশন", "High throughput & JSON schema speed"), rust: t("Express প্লাগিন অমিল হতে পারে", "Different plugin model"), csharp: t("হাই-RPS JSON মাইক্রোসার্ভিস", "Performance-critical Node APIs") },
    ],
    quiz: [
      { id: "bp-n1-1", question: t("Express 4 থেকে Express 5-এ আসার সবচেয়ে বড় সেফটি আপগ্রেড কোনটি?", "Major async safety upgrade in Express 5 over Express 4?"), options: [t("মাল্টি-থ্রেড JS", "Multi-threaded JS"), t("`async` হ্যান্ডলারে rejected promise অটোমেটিক error middleware-এ যায়", "Rejected promises from async handlers auto-forward to error middleware"), t("SQL বিল্ট-ইন", "Built-in SQL"), t("Python রান করে", "Runs Python")], correctIndex: 1, explanation: t("Express 4-এ `express-async-errors` বা `try/catch` লাগত; Express 5-এ নেটিভ।", "Eliminates silent hanging requests on thrown async errors."), },
      { id: "bp-n1-2", question: t("কোন কলটি Node.js Event Loop-কে মারাত্মকভাবে ব্লক করে?", "Which call directly blocks Node's event loop?"), options: [t("`await fs.promises.readFile()`", "`await fs.promises.readFile()`"), t("`crypto.pbkdf2Sync()`", "`crypto.pbkdf2Sync()`"), t("`setTimeout(fn, 10)`", "`setTimeout(fn, 10)`"), t("`fetch(url)`", "`fetch(url)`")], correctIndex: 1, explanation: t("যেকোনো `*Sync` CPU/crypto কল JS থ্রেড পুরোপুরি আটকে দেয়।", "Use async `crypto.pbkdf2` or `worker_threads`."), },
      { id: "bp-n1-3", question: t("বড় ফাইল পাঠাতে `res.write(chunk)` না করে `pipeline()` ভালো কেন?", "Why prefer `stream.pipeline()` over naive `.pipe()` or manual `res.write`?"), options: [t("ক্লায়েন্ট ডিসকানেক্ট করলে এরর ধরে ও স্ট্রিম ক্লিনআপ করে (জিরো FD লিক)", "Propagates errors & destroys streams on disconnect to prevent leaks"), t("Gzip অটো চালু করে", "Enables gzip"), t("JWT চেক করে", "Checks JWT"), t("DNS ক্যাশ করে", "Caches DNS")], correctIndex: 0, explanation: t("`pipeline()` ব্যাকপ্রেশার ও এরর ক্লিনআপ দুটোই গ্যারান্টি করে।", "Prevents dangling streams and memory leaks."), },
      { id: "bp-n1-4", question: t("`app.use((err, req, res) => ...)` (৩টি প্যারামিটার) কাজ করে না কেন?", "Why won't a 3-parameter Express error handler catch errors?"), options: [t("Express ৪টি আর্গুমেন্ট (`err, req, res, next`) দেখে error middleware চেনে!", "Express detects error middleware strictly by `fn.length === 4`"), t("TS এরর", "TS only"), t("শুধু POST-এ কাজ করে", "POST only"), t("CORS ব্লক", "CORS")], correctIndex: 0, explanation: t("`_next` না লিখলেও ৪র্থ প্যারামিটার থাকতেই হবে।", "Always declare all 4 parameters `(err, req, res, _next)`."), },
    ],
    furtherReading: [REF_EXPRESS5, REF_NODE_EVENTLOOP],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("Node মূল কনসেপ্ট:", "Terms:"), terms: [{ term: "ReDoS", meaning: t("খারাপ Regex-এ এক্সপোনেনশিয়াল ব্যাকট্র্যাকিং হয়ে CPU ১০০%।", "Regex Denial of Service freezing the JS thread.") }, { term: "Backpressure", meaning: t("ধীর রিসিভারের কারণে দ্রুত প্রডিউসারকে থামানো।", "Throttling fast producer to match slow consumer.") }] },
      naiveExample: { heading: t("Naive: Express 4 Style Sync Crypto & Unbounded JSON", "Naive: Sync Crypto & Unbounded Body"), intro: t("লগইন ট্রাফিকে `/health` টাইমআউট ও পড ক্র্যাশ।", "Auth bursts freeze entire API."), lang: "c", code: `/* const hash = crypto.pbkdf2Sync(pw, salt, 310000, 32, 'sha256'); */`, output: `Event loop lag: 1,850ms — K8s liveness probe killed pod!`, whyItFailed: [t("প্রতি লগইনে মূল থ্রেড ~250ms ব্লক হয়।", "Use async `pbkdf2` / `argon2` inside libuv pool.")] },
      microSteps: [
        { stepTitle: t("১. Async-Only Audit", "1. Ban `*Sync` in Handlers"), explain: t("ESLint রুল দিয়ে রিকোয়েস্ট পাথে `*Sync` বন্ধ করো।", "Keep loop lag < 20ms."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("ফাস্ট লুপ", "Low lag")] },
        { stepTitle: t("২. Body & Timeouts", "2. Payload Cap"), explain: t("`express.json({ limit: '256kb' })` + Zod ভ্যালিডেশন।", "Defend heap early."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("মেমোরি গার্ড", "Safe RAM")] },
        { stepTitle: t("৩. Stream Pipeline", "3. `pipeline()`"), explain: t("`node:stream/promises` দিয়ে বড় রেসপন্স পাঠাও।", "Constant RAM."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("O(1) RAM", "No OOM")] },
      ],
      traps: [
        { title: t("Trap 1: Catastrophic Regex (ReDoS)", "Event-Loop Freeze via Regex"), severity: "security", lang: "c", incorrectCode: `/* /^(a+)+$/.test(userInput) */`, errorOutput: `Single 35-char string freezes server for 10+ seconds!`, correctCode: `/* Use flat linear regex / RE2 / length check first */`, explanation: t("নেস্টেড কোয়ান্টিফায়ার রিমুভ করো এবং ইনপুট লেংথ লিমিট রাখো।", "Avoid nested quantifiers and cap input lengths.") },
        { title: t("Trap 2: 3-Arg Error Middleware", "Missing `next` Param"), severity: "crash", lang: "c", incorrectCode: `/* app.use((err, req, res) => res.status(500).end()) */`, errorOutput: `Express treats it as normal middleware; errors leak stack trace!`, correctCode: `/* app.use((err, req, res, _next) => res.status(500).end()) */`, explanation: t("Express `fn.length === 4` চেক করে।", "Keep the 4th parameter.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** `process.nextTick` বনাম `setImmediate`? **Senior:** `UV_THREADPOOL_SIZE` ডিফল্ট **4** — বেশি `crypto`/`fs`/DNS-এ এটি কীভাবে বটলনেক হয়? **Staff+:** Node.js `perf_hooks.monitorEventLoopDelay()` দিয়ে P99 লুপ ল্যাগ অ্যালার্ট কীভাবে ডিজাইন করবে?", "**Staff+:** Export `monitorEventLoopDelay` histograms to Prometheus so stalls trigger alerts before 502s.") }], checklist: [t("কোনো `*Sync` কল রুটে নেই।", "Zero blocking calls."), t("Express 5 + 4-arg error handler।", "Safe async error boundary.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Safe Stream Export Endpoint", "Mini Challenge: Backpressure-Safe Express 5"), prompt: t("`GET /export` রুট ও 4-arg error handler বানাও যা `pipeline()` দিয়ে ফাইল স্ট্রিম করে ও JSON limit `256kb` রাখে।", "Build an Express 5 streaming export route with Zod validation and centralized error handling."), hint: t("`node:stream/promises` থেকে `pipeline` ইমপোর্ট করো।", "Always await `pipeline()`."), lang: "c", sampleSolution: `// await pipeline(createReadStream(p), res); + 4-arg error middleware`, variationTwists: [{ title: t("Lag Monitor", "Event Loop Metric"), prompt: t("`monitorEventLoopDelay` দিয়ে `/health`-এ p99 ল্যাগ দাও।", "Expose loop lag in ms.") }] },
      nextBridge: { text: t("এবার Express থেকে এন্টারপ্রাইজ **NestJS (DI Scopes, Guards/Interceptors & Fastify Adapter)**!", "Next: scalable Node.js architecture with NestJS modules, DI scopes, interceptors, and shutdown hooks!"), nextSlug: "backend-node-nestjs-di-microservices", nextTitle: t("NestJS DI & Architecture", "NestJS DI & Architecture") },
    },
  },

  // =========================================================================
  // 6. Node.js — NestJS Modules, DI Scopes & Production Hooks
  // =========================================================================
  {
    slug: "backend-node-nestjs-di-microservices",
    stageId: 9,
    order: 915,
    codeMode: "polyglot-backend",
    title: t(
      "NestJS আর্কিটেকচার: Modules, DI Scopes, Guards/Interceptors ও Fastify Adapter",
      "NestJS Architecture: Modules, DI Scopes, Guards/Interceptors & Fastify",
    ),
    shortTitle: t("NestJS DI & Architecture", "NestJS DI & Architecture"),
    summary: t(
      "বড় TypeScript টিমের জন্য NestJS মডিউল ডিজাইন, **Singleton বনাম Request-scoped DI পারফরম্যান্স ট্র্যাপ**, Request Lifecycle (Middleware → Guard → Interceptor → Pipe), এবং `enableShutdownHooks()`।",
      "Structure large TypeScript backends with NestJS modules, avoid the Request-scoped DI cascade trap, master the lifecycle pipeline, and shut down gracefully.",
    ),
    readMinutes: 20,
    difficulty: "Intermediate",
    prerequisites: ["backend-node-express5-eventloop"],
    whyItMatters: t(
      "একটি সিঙ্গেল প্রোভাইডারকে `Scope.REQUEST` করে দিলে **ওর ওপর নির্ভরশীল প্রতিটি কন্ট্রোলার ও সার্ভিস প্রতি রিকোয়েস্টে নতুন করে তৈরি হয়** — থ্রুপুট অর্ধেক ও GC চাপ ৩x বেড়ে যায়!",
      "One `Scope.REQUEST` provider silently bubbles up the entire dependency graph, recreating controllers and services on every single HTTP request.",
    ),
    mentalModel: {
      heading: t("এন্টারপ্রাইজ পোস্ট-অফিস (Pipeline Order)", "NestJS Exact Request Pipeline"),
      paragraphs: [
        t(
          "**সঠিক ক্রম:** `Middleware → Guard (Auth/Role) → Interceptor (before) → Pipe (Validate/Transform) → Controller → Interceptor (after) → Exception Filter`।",
          "**Execution Order:** Middleware runs first, then Guards (authorization), Interceptors (before), Pipes (validation), Handler, Interceptors (after), and Exception Filters.",
        ),
        t(
          "**DI Scopes:** ডিফল্ট `Scope.DEFAULT` (Singleton) সবচেয়ে দ্রুত। Request-scoped ডেটা (যেমন `traceId`, `tenantId`) রাখতে `Scope.REQUEST` এর বদলে **`AsyncLocalStorage`** (`nestjs-cls`) ব্যবহার করাই আধুনিক সিনিয়র প্যাটার্ন!",
          "**Singleton + ALS:** Keep providers singleton for speed and propagate `tenantId`/`traceId` via Node's `AsyncLocalStorage` instead of `Scope.REQUEST` bubbling.",
        ),
      ],
      analogy: t("সিকিউরিটি গার্ড (`Guard`) গেটে দাঁড়ায়, রিসেপশনিস্ট (`Pipe`) ফর্ম চেক করে, ম্যানেজার (`Controller`) কাজ করে — আর `Scope.REQUEST` মানে প্রতি কাস্টমারের জন্য পুরো অফিসের ফার্নিচার নতুন করে বানানো!", "Scope bubbling rebuilds the office desk for every visitor; AsyncLocalStorage just hands them a badge."),
    },
    predictPuzzle: {
      prompt: t("তোমার NestJS অ্যাপে `@Injectable({ scope: Scope.REQUEST })` যোগ করার পর মেমোরি ও ল্যাটেন্সি হঠাৎ বেড়ে গেল। কেন?", "Adding `Scope.REQUEST` to one low-level repository suddenly doubled API latency. Why?"),
      answer: t("NestJS-এ **scope bubbling** হয়: যে কন্ট্রোলার/সার্ভিস ওই রিপোজিটরি ইনজেক্ট করে, তারাও প্রতি রিকোয়েস্টে নতুন ইনস্ট্যান্স বানায়! `AsyncLocalStorage` ব্যবহার করো।", "**Scope bubbling** forces every dependent service and controller to instantiate per request instead of reusing singletons!"),
    },
    visualizerId: "dotnet-pipeline",
    visualizerIntro: t("সমান্তরাল DI ও মিডলওয়্যার পাইপলাইন অর্ডার দেখে নাও।", "Compare NestJS request pipeline stages with ASP.NET Core DI."),
    codeExample: {
      title: t("NestJS ValidationPipe + Shutdown Hooks + Fastify", "NestJS Hardened Bootstrap — TS / Go / Python"),
      description: t("হোয়াইটলিস্টেড ভ্যালিডেশন ও গ্রেসফুল শাটডাউন।", "Strict DTO validation and SIGTERM lifecycle hooks."),
      python: {
        code: `# Python FastAPI equivalent: ConfigDict(extra='forbid') + lifespan`,
        note: t("দুই ল্যাঙ্গুয়েজেই অজানা JSON ফিল্ড ব্লক করা স্ট্যান্ডার্ড।", "Block unexpected mass-assignment fields everywhere."),
       runCmd: "python3 app.py", },
      go: {
        code: `// Go equivalent: dec := json.NewDecoder(r.Body); dec.DisallowUnknownFields()`,
        note: t("Go-তে `DisallowUnknownFields()` দিয়ে mass-assignment আটকাও।", "Strict JSON decoding prevents unexpected fields."),
       runCmd: "go run main.go", },
      typescript: {
        code: `import { NestFactory } from "@nestjs/core";
import { ValidationPipe } from "@nestjs/common";
import { FastifyAdapter, NestFastifyApplication } from "@nestjs/platform-fastify";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(AppModule, new FastifyAdapter());
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }));
  app.enableShutdownHooks();
  await app.listen(3000, "0.0.0.0");
}
bootstrap();`,
        note: t("`0.0.0.0` বাইন্ড না করলে Docker/K8s-এ Fastify কানেকশন পায় না!", "Fastify defaults to `127.0.0.1` — bind `0.0.0.0` inside containers!"),
        runCmd: "npm run start:prod",
      },
    },
    keyTakeaways: [
      { title: t("সবসময় `whitelist: true` ও `forbidNonWhitelisted: true` চালু রাখো।", "Block mass-assignment via strict `ValidationPipe`."), detail: t("সবসময় `whitelist: true` ও `forbidNonWhitelisted: true` চালু রাখো।", "Block mass-assignment via strict `ValidationPipe`.") },
      { title: t("`Scope.REQUEST` এড়িয়ে `AsyncLocalStorage` (`nestjs-cls`) ব্যবহার করো।", "Prefer singleton DI + `AsyncLocalStorage`."), detail: t("`Scope.REQUEST` এড়িয়ে `AsyncLocalStorage` (`nestjs-cls`) ব্যবহার করো।", "Prefer singleton DI + `AsyncLocalStorage`.") },
      { title: t("Fastify + Docker-এ `listen(3000, '0.0.0.0')` ও `enableShutdownHooks()` বাধ্যতামূলক।", "Bind `0.0.0.0` and enable SIGTERM hooks."), detail: t("Fastify + Docker-এ `listen(3000, '0.0.0.0')` ও `enableShutdownHooks()` বাধ্যতামূলক।", "Bind `0.0.0.0` and enable SIGTERM hooks.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("`Scope.DEFAULT` + ALS", "`Scope.DEFAULT` + ALS"), c: t("সর্বোচ্চ স্পিড, কম GC", "Fastest throughput & low GC"), rust: t("ALS কনটেক্সট সেটআপ", "Small ALS setup"), csharp: t("প্রোডাকশন মাল্টি-টেন্যান্ট API", "High-scale NestJS") },
      { label: t("`Scope.REQUEST`", "`Scope.REQUEST`"), c: t("সহজ ইমপ্লিমেন্টেশন", "Simple syntax"), rust: t("পুরো DI গ্রাফ বাবলিং হয়", "Slows every caller"), csharp: t("খুবই রেয়ার কেস", "Rare isolated endpoints") },
    ],
    quiz: [
      { id: "bp-n2-1", question: t("NestJS রিকোয়েস্ট পাইপলাইনে কোনটি সবার আগে চলে?", "Which runs first in NestJS request lifecycle?"), options: [t("Pipe", "Pipe"), t("Guard", "Guard"), t("Middleware", "Middleware"), t("Controller", "Controller")], correctIndex: 2, explanation: t("ক্রম: Middleware → Guard → Interceptor → Pipe → Handler।", "Middleware executes before Guards, Interceptors, and Pipes."), },
      { id: "bp-n2-2", question: t("`whitelist: true` ছাড়া `ValidationPipe` দিলে কী সিকিউরিটি ঝুঁকি?", "Security risk of omitting `whitelist: true` on `ValidationPipe`?"), options: [t("CORS এরর", "CORS fails"), t("Mass assignment (ইউজার `role: \"admin\"` পাঠিয়ে দিতে পারে)", "Mass assignment via extra untrusted properties"), t("TLS ডাউন", "Breaks TLS"), t("পোর্ট বন্ধ", "Port closed")], correctIndex: 1, explanation: t("অজানা প্রোপার্টি বাদ দেওয়া বা রিজেক্ট করা অপরিহার্য।", "Always strip or reject unknown properties."), },
      { id: "bp-n2-3", question: t("Fastify অ্যাডাপ্টার দিয়ে Docker-এ অ্যাপ চালানোর পর বাইরে থেকে কানেক্ট হচ্ছে না। কেন?", "NestJS + Fastify starts in Docker but refuses external traffic. Why?"), options: [t("Fastify HTTPS ছাড়া চলে না", "TLS required"), t("Fastify ডিফল্টে `127.0.0.1`-এ লিসেন করে (`0.0.0.0` দিতে হয়)", "Fastify binds localhost by default unless passed `0.0.0.0`"), t("Pipe ব্লক করেছে", "Pipe blocked"), t("DI ফেইল", "DI failed")], correctIndex: 1, explanation: t("কন্টেইনারে `app.listen(port, \"0.0.0.0\")` লিখতে হয়।", "Explicitly bind `0.0.0.0`."), },
      { id: "bp-n2-4", question: t("`app.enableShutdownHooks()` ছাড়া `SIGTERM` এলে কী মিস হয়?", "What gets skipped if `app.enableShutdownHooks()` is omitted?"), options: [t("Middleware", "Middleware"), t("`onModuleDestroy` ও `onApplicationShutdown` (DB ক্লোজ হয় না)", "Lifecycle destroy hooks like DB pool draining"), t("JWT চেক", "Auth"), t("Routing", "Routes")], correctIndex: 1, explanation: t("গ্রেসফুল শাটডাউনের জন্য শাটডাউন হুক চালু রাখা বাধ্যতামূলক।", "Enable hooks so Prisma/TypeORM pools drain cleanly."), },
    ],
    furtherReading: [REF_NESTJS, REF_NODE_EVENTLOOP],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("NestJS টার্ম:", "Key terms:"), terms: [{ term: "Scope Bubbling", meaning: t("একটি Request-scoped সার্ভিস ওর সব কনজিউমারকে Request-scoped বানিয়ে দেয়।", "Per-request lifecycle propagates upward.") }, { term: "AsyncLocalStorage", meaning: t("Node.js-এর থ্রেড-সেফ async কনটেক্সট স্টোর।", "Propagates per-request metadata across awaits.") }] },
      naiveExample: { heading: t("Naive: `Scope.REQUEST` Logger Service", "Naive: Request-Scoped Logger"), intro: t("পুরো অ্যাপের প্রতিটি কন্ট্রোলার প্রতি রিকোয়েস্টে রি-ইনস্ট্যান্সিয়েট হচ্ছে।", "Throughput drops sharply under load."), lang: "c", code: `/* @Injectable({ scope: Scope.REQUEST }) export class AppLogger {} */`, output: `RPS dropped 45%, heap GC pauses 3x higher!`, whyItFailed: [t("Logger সব জায়গায় ইনজেক্ট হয় — ফলে গোটা অ্যাপই Request-scoped হয়ে গেছে।", "Use singleton logger + ALS traceId.")] },
      microSteps: [
        { stepTitle: t("১. Modular Boundaries", "1. Feature Modules"), explain: t("প্রতিটি ডোমেইনের আলাদা module ও explicit `exports`।", "Prevent circular dependencies."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("ক্লিন গ্রাফ", "Clean DAG")] },
        { stepTitle: t("২. Strict DTO Pipeline", "2. Whitelist Pipe"), explain: t("`whitelist: true, forbidNonWhitelisted: true`।", "Block extra payload keys."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("জিরো মাস-অ্যাসাইন", "Hardened DTO")] },
        { stepTitle: t("৩. Fastify + Shutdown", "3. Prod Bootstrap"), explain: t("`0.0.0.0` বাইন্ড ও `enableShutdownHooks()`।", "Safe Docker/K8s exits."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("কন্টেইনার রেডি", "Prod ready")] },
      ],
      traps: [
        { title: t("Trap 1: Circular Module Imports", "Undefined Provider Injection"), severity: "compile-error", lang: "c", incorrectCode: `/* ModuleA imports ModuleB and ModuleB imports ModuleA */`, errorOutput: `Nest can't resolve dependencies of ServiceA (?)`, correctCode: `/* Extract shared logic into a 3rd domain module (avoid forwardRef hacks) */`, explanation: t("সার্কুলার ডিপেন্ডেন্সি দূর করতে কমন অংশ আলাদা মডিউলে নাও।", "Break cycles with shared modules or domain events.") },
        { title: t("Trap 2: Fastify Localhost Bind", "Docker Connection Refused"), severity: "crash", lang: "c", incorrectCode: `/* await app.listen(3000); // Fastify binds 127.0.0.1! */`, errorOutput: `K8s probe: connection refused on container IP`, correctCode: `/* await app.listen(3000, '0.0.0.0'); */`, explanation: t("Fastify-তে হোস্ট স্পষ্ট করে দাও।", "Always pass `0.0.0.0` in containerized deploys.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** Guard বনাম Interceptor? **Senior:** `forwardRef` ছাড়া সার্কুলার DI কীভাবে সল্ভ করবে? **Staff+:** বড় NestJS মনোলিথে `nestjs-cls` (ALS) দিয়ে মাল্টি-টেন্যান্ট DB রাউটিং ও OTel trace propagation কীভাবে ডিজাইন করবে?", "**Staff+:** Keep core DI singleton, inject tenant context via ALS, and enforce module boundary linting.") }], checklist: [t("কোনো অপ্রয়োজনীয় `Scope.REQUEST` নেই।", "Singleton DI preserved."), t("`forbidNonWhitelisted: true` ও `0.0.0.0`।", "Container & DTO safe.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Singleton-Safe Tenant Context", "Mini Challenge: NestJS Fastify Bootstrap"), prompt: t("`ValidationPipe` (strict), `FastifyAdapter` (`0.0.0.0`), এবং `enableShutdownHooks()` দিয়ে বুটস্ট্র্যাপ সেটআপ করো।", "Configure a hardened NestJS + Fastify entrypoint with strict DTO validation and graceful shutdown."), hint: t("`@nestjs/platform-fastify` ইমপোর্ট করো।", "Remember `0.0.0.0` host."), lang: "c", sampleSolution: `// NestFactory.create(AppModule, new FastifyAdapter()) + strict pipe + hooks`, variationTwists: [{ title: t("ALS Request ID", "Trace Header"), prompt: t("`x-request-id` ধরে প্রতি লগে অটো প্রিন্ট করো।", "Propagate correlation ID via ALS.") }] },
      nextBridge: { text: t("ব্যাকএন্ডের ৩টি ভাষা শেষ! এবার দেখো **Redis Caching ও Stampede প্রতিরোধ**।", "Next: defend Redis under flash-sale load against cache stampede, avalanche, and penetration!"), nextSlug: "backend-redis-caching-stampede", nextTitle: t("Redis Caching & Stampede", "Redis Caching & Stampede") },
    },
  },
];
