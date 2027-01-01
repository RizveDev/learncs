import type { BiText, LessonData, ReadingRef } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

const REF_NX_APP: ReadingRef = {
  title: "Next.js Official Docs — App Router Architecture",
  author: "Vercel / Next.js",
  section: t("Layouts, Pages, Loading, Error & Route Groups", "App Router file conventions & nesting"),
  isFree: true,
  url: "https://nextjs.org/docs/app",
};

const REF_NX_RSC: ReadingRef = {
  title: "Next.js Official Docs — Server and Client Components",
  author: "Vercel / Next.js",
  section: t("RSC boundary, 'use client' ও props serialization", "Server vs Client Component boundaries"),
  isFree: true,
  url: "https://nextjs.org/docs/app/getting-started/server-and-client-components",
};

const REF_NX_CACHE: ReadingRef = {
  title: "Next.js Official Docs — Caching & Revalidating (`use cache`)",
  author: "Vercel / Next.js",
  section: t("cacheComponents, cacheLife, cacheTag ও updateTag", "Explicit `use cache`, `cacheLife` & `cacheTag`"),
  isFree: true,
  url: "https://nextjs.org/docs/app/getting-started/caching-and-revalidating",
};

const REF_NX_REVALIDATE: ReadingRef = {
  title: "Next.js Official Docs — revalidateTag API Reference",
  author: "Vercel / Next.js",
  section: t("revalidateTag(tag, profile) ও on-demand invalidation", "Two-argument `revalidateTag` signature"),
  isFree: true,
  url: "https://nextjs.org/docs/app/api-reference/functions/revalidateTag",
};

const REF_NX_SECURITY: ReadingRef = {
  title: "Next.js Official Docs — Data Security Guide",
  author: "Vercel / Next.js",
  section: t("DAL, Server Actions authz ও `server-only`", "Zero-trust Server Actions & Data Access Layer"),
  isFree: true,
  url: "https://nextjs.org/docs/app/guides/data-security",
};

const REF_NX_PROXY: ReadingRef = {
  title: "Next.js Official Docs — proxy.ts Convention",
  author: "Vercel / Next.js",
  section: t("`proxy.ts` (middleware প্রতিস্থাপন), headers/CSP/redirects", "Request interception with `proxy.ts`"),
  isFree: true,
  url: "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
};

const REF_REACT_COMPILER: ReadingRef = {
  title: "React Official Docs — useActionState & Compiler",
  author: "React Team",
  section: t("useActionState, Suspense ও automatic memoization", "Progressive forms & React Compiler"),
  isFree: true,
  url: "https://react.dev/reference/react/useActionState",
};

export const NEXTJS_LESSONS: LessonData[] = [
  // =========================================================================
  // 1. L0–L1: App Router, Layouts, Route Groups & Error Boundaries
  // =========================================================================
  {
    slug: "nextjs-app-router-setup-layouts",
    stageId: 9,
    order: 950,
    codeMode: "polyglot-backend",
    title: t(
      "Next.js L0–L1: App Router, `layout`/`loading`/`error`/`not-found` ও Route Groups",
      "Next.js L0–L1: App Router Setup, Layouts & Error Boundaries",
    ),
    shortTitle: t("Next.js App Router Basics", "Next.js App Router Basics"),
    summary: t(
      "ফাইল-বেসড App Router-এ `layout.tsx` (পুনরায় মাউন্ট হয় না), `loading.tsx` স্ট্রিমিং, `error.tsx` রিকভারি, `not-found.tsx` এবং `(marketing)`/`(app)` Route Groups দিয়ে ক্লিন আর্কিটেকচার।",
      "Organize scalable Next.js apps with nested `layout.tsx`, instant `loading.tsx` shells, `error.tsx` recovery boundaries, `not-found.tsx`, and URL-invisible Route Groups.",
    ),
    readMinutes: 19,
    difficulty: "Beginner",
    prerequisites: [],
    whyItMatters: t(
      "App Router-এ `layout.tsx` নেভিগেশনে স্টেট ধরে রাখে — কিন্তু auth চেক শুধু `layout.tsx`-এ রাখলে বড় নিরাপত্তা ফাঁদ তৈরি হয় (সাব-পেজ প্যারালাল রেন্ডারে নতুন auth যাচাই নাও হতে পারে!)।",
      "Knowing what re-renders on navigation vs what stays mounted saves you from lost scroll state, broken error boundaries, and dangerous layout-only auth assumptions.",
    ),
    mentalModel: {
      heading: t("নেস্টেড পিকচার ফ্রেম (`layout.tsx`) ও আলাদা ক্যানভাস (`page.tsx`)", "Persistent Frame vs Swappable Canvas"),
      paragraphs: [
        t("**`layout.tsx`:** সাইডবার/হেডার এক জায়গায় থাকে — এক সাব-রুট থেকে অন্যটায় গেলে পুনরায় মাউন্ট হয় না।", "**`layout.tsx`:** Persists across child navigations; preserves state and avoids re-fetching chrome."),
        t("**`(group)` Route Groups:** ফোল্ডারের নাম URL-এ আসে না! `(marketing)/page.tsx` ও `(dashboard)/orders/page.tsx` আলাদা হেডার/লেআউট রাখতে পারে।", "**Route Groups:** Parenthesized folders separate layouts cleanly without changing public URLs."),
        t("**`error.tsx`:** অবশ্যই `'use client'`! নাহলে `reset()` বাটন রিকভার করতে পারবে না।", "**`error.tsx`:** Must be a Client Component so React can mount an interactive recovery boundary."),
      ],
      analogy: t("দোকানের সাইনবোর্ড ও কাউন্টার (`layout.tsx`) স্থায়ী থাকে; কাস্টমার চাইলে শুধু স্ক্রিনের ভেতরের প্রোডাক্ট লিস্ট (`page.tsx`) বদলে যায়!", "The building shell stays put while only the active room swaps out."),
    },
    predictPuzzle: {
      prompt: t("একটি `app/dashboard/error.tsx` ফাইল বানিয়েছ — কিন্তু `app/dashboard/layout.tsx`-এর ভেতরেই একটি এক্সেপশন থ্রো হলো। `dashboard/error.tsx` কি ওটা ধরবে?", "You add `app/dashboard/error.tsx`, and an uncaught error is thrown inside `app/dashboard/layout.tsx`. Does `dashboard/error.tsx` catch it?"),
      answer: t("**না!** `error.tsx` শুধু তার ভেতরের **`page.tsx` ও চাইল্ড সেগমেন্ট** ধরে — একই ফোল্ডারের `layout.tsx`-এর এরর ধরতে হলে **এক ধাপ উপরের** `error.tsx` (বা `global-error.tsx`) লাগে!", "**No!** `error.tsx` wraps children *inside* the same segment's layout. Errors thrown in `layout.tsx` bubble up to the parent segment's `error.tsx` (or `global-error.tsx`)."),
    },
    visualizerId: "architecture-layers",
    visualizerIntro: t("রুট লেআউট → গ্রুপ লেআউট → `error.tsx` → `loading.tsx` → `page.tsx` নেস্টিং ক্রম দেখো।", "Visualize the nested React component hierarchy generated by App Router conventions."),
    codeExample: {
      title: t("App Router `error.tsx` + Route Group Layout", "Nested Route Group Layout & Error Recovery"),
      description: t("সেলফ-হিলিং `error.tsx` এবং `(dashboard)` লেআউট স্ক্যাফোল্ড।", "Clean URL-invisible grouping with interactive error recovery."),
      typescript: {
        code: `// app/(dashboard)/error.tsx
"use client";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section role="alert">
      <h2>Something went wrong</h2>
      {error.digest && <p>Ref: {error.digest}</p>}
      <button onClick={() => reset()}>Try again</button>
    </section>
  );
}`,
        note: t("প্রোডাকশনে আসল এরর মেসেজ হাইড হয়; ইউজারকে **`error.digest`** দাও যাতে সার্ভার লগে খুঁজে পাওয়া যায়!", "Surface `error.digest` in production instead of raw internal error strings."),
        runCmd: "npm run dev",
      },
      python: {
        code: "# Matching server error boundary mindset:\n# Log full stack internally, return safe digest/traceId to browser",
        note: t("ক্লায়েন্টকে কখনোই DB স্ট্যাকট্রেস পাঠাবে না।", "Never expose server stack traces to users."),
        runCmd: "python3 -c \"print('digest safe')\"",
      },
      go: {
        code: "// Go recover middleware logs stack + returns safe request ID",
        note: t("সব ফ্রেমওয়ার্কেই digest/traceId দিয়ে লগ কোরিলেট করো।", "Correlate UI error screens with server logs."),
        runCmd: "go test ./...",
      },
    },
    keyTakeaways: [
      { title: t("`layout.tsx` পুনরায় মাউন্ট হয় না", "Layouts Persist Across Routes"), detail: t("Auth চেক শুধু `layout.tsx`-এ রাখবে না — প্রতিটি DAL/Action-এ করো।", "Never rely on layout checks as your sole security gate.") },
      { title: t("`(group)` URL বদলায় না", "Clean Layout Separation"), detail: t("`(auth)`, `(marketing)`, `(app)` দিয়ে আলাদা UI শেল সাজাও।", "Split marketing and authenticated chrome cleanly.") },
      { title: t("`error.tsx` → Client Component + `digest`", "Safe Recovery UX"), detail: t("`reset()` দিয়ে রিকভার করো ও প্রোডাকশনে `error.digest` দেখাও।", "Always provide recovery and a safe support digest.") },
    ],
    tradeoffColumns: ["File", "Role", "Gotcha"],
    tradeoffs: [
      { label: t("`layout.tsx`", "`layout.tsx`"), c: t("নেভিগেশনে স্টেট ধরে রাখে", "Preserves state across transitions"), rust: t("Auth check/freshness মিস হতে পারে", "Does not re-run on soft sub-route moves"), csharp: t("Shell, Nav, Footer", "Persistent UI chrome") },
      { label: t("`template.tsx`", "`template.tsx`"), c: t("প্রতি নেভিগেশনে নতুন মাউন্ট", "Remounts on every route change"), rust: t("স্টেট রিসেট হয়", "Loses scroll/input state"), csharp: t("Page animations, fresh tracking", "Per-navigation resets") },
    ],
    quiz: [
      { id: "nx-01-q1", question: t("`app/orders/layout.tsx`-এ এরর থ্রো হলে `app/orders/error.tsx` কি ওটা ক্যাচ করবে?", "Does `app/orders/error.tsx` catch an error thrown inside `app/orders/layout.tsx`?"), options: [t("হ্যাঁ, সবসময়", "Yes, always"), t("না — এররটি প্যারেন্ট সেগমেন্টের `error.tsx`-এ যাবে", "No — `error.tsx` sits inside `layout.tsx`, so it bubbles to the parent"), t("শুধু dev মোডে", "Only in dev"), t("404 পেজ দেখাবে", "Shows 404")], correctIndex: 1, explanation: t("`layout.tsx`-এর এরর ধরতে প্যারেন্ট `error.tsx` বা রুট `global-error.tsx` লাগে।", "React Error Boundaries only catch descendants.") },
      { id: "nx-01-q2", question: t("`app/(admin)/users/page.tsx` ফাইলের আসল ব্রাউজার URL কী?", "What URL maps to `app/(admin)/users/page.tsx`?"), options: [t("`/(admin)/users`", "`/(admin)/users`"), t("`/admin/users`", "`/admin/users`"), t("`/users`", "`/users`"), t("৪০৪ এরর", "404 error")], correctIndex: 2, explanation: t("প্রথম বন্ধনীযুক্ত `(admin)` হলো Route Group — এটি URL-এ যুক্ত হয় না।", "Parenthesized route groups organize layouts without adding URL segments.") },
      { id: "nx-01-q3", question: t("শুধু `app/dashboard/layout.tsx`-এ `if (!session) redirect('/login')` রাখলে কী ঝুঁকি?", "Why is checking auth ONLY inside `app/dashboard/layout.tsx` unsafe?"), options: [t("কোনো ঝুঁকি নেই", "Zero risk"), t("সাব-পেজ নেভিগেশনে `layout` পুনরায় নাও চলতে পারে — প্রতিটি ডেটা ফাংশন ও Server Action-এ চেক করা বাধ্যতামূলক!", "Layouts do not re-execute on every soft navigation; verify auth inside each DAL/page/action"), t("CSS লোড হবে না", "CSS fails"), t("SEO নষ্ট হবে", "SEO penalty")], correctIndex: 1, explanation: t("সর্বদা Data Access Layer (DAL)-এ authz যাচাই করো।", "Enforce authorization right next to the data.") },
      { id: "nx-01-q4", question: t("দুটি Route Group-এ দুটো আলাদা `page.tsx` যদি একই `/` URL-এ ম্যাপ করে তবে কী হয়?", "What happens if `(a)/page.tsx` and `(b)/page.tsx` both resolve to `/`?"), options: [t("প্রথমটা চলে", "First wins"), t("বিল্ড টাইমে রুট কনফ্লিক্ট এরর দেয়", "Build-time parallel route conflict error"), t("র‍্যান্ডমলি চলে", "Random choice"), t("মার্জ হয়ে যায়", "Auto-merges")], correctIndex: 1, explanation: t("Route Group URL বাদ দেয় বলে একই পথ দুবার থাকা যাবে না।", "Route paths across groups must remain unique.") },
    ],
    furtherReading: [REF_NX_APP],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট শব্দকোষ", "Pre-Flight Glossary"), intro: t("৩টি মূল শব্দ:", "Key terms:"), terms: [{ term: "Route Group `(name)`", meaning: t("URL না বদলে ফোল্ডার ও লেআউট ভাগ করার নিয়ম।", "Folder grouping invisible to URL paths.") }, { term: "`error.digest`", meaning: t("প্রোডাকশনে এরর মেসেজ লুকিয়ে রাখার সেফ রেফারেন্স হ্যাশ।", "Safe correlation hash for hidden server exceptions.") }, { term: "`notFound()`", meaning: t("নিকটতম `not-found.tsx` দেখিয়ে সঠিক HTTP 404 পাঠানো।", "Trigger semantic 404 UI and HTTP status.") }] },
      naiveExample: { heading: t("Naive Bug: Missing `'use client'` in `error.tsx`", "Naive Bug: Server `error.tsx` Build Error"), intro: t("বিল্ড ফেইল করে!", "Fails compilation immediately."), lang: "typescript", code: "// app/error.tsx (forgot 'use client'!)\nexport default function Err({ reset }: { reset: () => void }) {\n  return <button onClick={reset}>Retry</button>;\n}", output: "Error: app/error.tsx must be a Client Component. Add \"use client\"", whyItFailed: [t("ইন্টারেক্টিভ `onClick={reset}` ও ErrorBoundary ক্লায়েন্টে চলে।", "Error boundaries require React client lifecycle.")] },
      microSteps: [
        { stepTitle: t("১. Route Groups", "1. Split Layouts"), explain: t("`(marketing)` ও `(app)` আলাদা করে আলাদা হেডার দাও।", "Isolate public chrome from dashboard shell."), lang: "typescript", code: "// app/(marketing)/layout.tsx & app/(app)/layout.tsx", output: "Clean layout separation", breakdown: [t("URL অপরিবর্তিত", "Zero URL pollution")] },
        { stepTitle: t("২. Error + Not Found", "2. Resilient Boundaries"), explain: t("`error.tsx` ও `not-found.tsx` যোগ করো।", "Return real 404 status and retryable error screens."), lang: "typescript", code: "if (!order) notFound();", output: "HTTP 404 with custom UI", breakdown: [t("সঠিক স্ট্যাটাস কোড", "SEO-safe 404")] },
        { stepTitle: t("৩. Loading Shell", "3. Instant Skeleton"), explain: t("`loading.tsx` যোগ করে স্বয়ংক্রিয় Suspense fallback দাও।", "Stream route shells immediately."), lang: "typescript", code: "export default function Loading() { return <div className='skeleton' />; }", output: "Fast perceived navigation", breakdown: [t("কোনো ফ্রোজেন ক্লিক নয়", "Responsive nav transitions")] },
      ],
      traps: [
        { title: t("Trap 1: Wrapping `redirect()` in `try/catch`", "Swallowing Next.js Control Errors"), severity: "crash", lang: "typescript", incorrectCode: "try { redirect('/login'); } catch (e) { return <p>Error!</p>; }", errorOutput: "redirect() never runs — user sees 'Error!' instead!", correctCode: "redirect('/login'); // call outside try/catch (or rethrow internal error)", explanation: t("Next.js-এ `redirect()` ও `notFound()` ভেতরে বিশেষ এরর throw করে; `catch` করলে তা নষ্ট হয়ে যায়!", "`redirect()` and `notFound()` work by throwing special framework signals.") },
        { title: t("Trap 2: Auth Only in `layout.tsx`", "Soft-Nav Auth Bypass"), severity: "security", lang: "typescript", incorrectCode: "// auth check solely inside dashboard/layout.tsx", errorOutput: "Data leaks if child Server Actions / RSC routes skip verification", correctCode: "// Call requireSession() inside every DAL query & Server Action", explanation: t("সর্বদা ডেটার সবচেয়ে কাছাকাছি authz চেক করো।", "Enforce zero-trust checks inside your DAL.") },
        { title: t("Trap 3: Missing `global-error.tsx`", "Root Layout Unhandled Crash"), severity: "crash", lang: "typescript", incorrectCode: "// Root app/layout.tsx throws with no global-error.tsx", errorOutput: "Blank unstyled Next.js 500 error page", correctCode: "// app/global-error.tsx ('use client') rendering <html><body>", explanation: t("রুট লেআউট ক্র্যাশ করলে `global-error.tsx` নিজস্ব `<html>`/`<body>` দেয়।", "Must include root `html` and `body` tags.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ প্রোব", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Expectations:"), blocks: [{ title: t("Mid → Staff+", "Depth"), body: t("**Mid:** `layout.tsx` vs `template.tsx`? **Senior:** `redirect()` কেন `try/catch`-এর ভেতরে লিখতে নেই? **Staff+:** Parallel Routes (`@modal`) ও Intercepting Routes (`(.)orders/[id]`) কখন URL-backed modal UX-এর জন্য অপরিহার্য?", "Pair `@modal` + intercepting routes so clicking an item opens a modal while hard refresh renders the full page.") }], checklist: [t("`redirect()`/`notFound()` কখনোই `try/catch`-এ আটকায়নি।", "Control errors never swallowed."), t("`error.tsx`-এ `digest` আছে।", "Support digest exposed safely.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Dual-Shell App", "Mini Challenge: Route Groups"), prompt: t("`(marketing)` (ফ্রি পাবলিক লেআউট) ও `(app)` (সাইডবার + `error.tsx` + `loading.tsx` + `not-found.tsx`) সাজাও।", "Create dual route groups with distinct layouts, loading skeleton, error reset, and real `notFound()` handling."), hint: t("`/` এবং `/orders/999` দুটো URL যাচাই করো।", "Test `/` and missing `/orders/999` status code."), lang: "typescript", sampleSolution: "// app/(marketing)/page.tsx -> '/', app/(app)/orders/[id]/page.tsx -> notFound()", variationTwists: [{ title: t("Digest Copy", "Copy Support ID"), prompt: t("`error.digest` কপি করার বাটন দাও।", "Improve incident triage UX.") }, { title: t("Simulate Error", "Test Reset"), prompt: t("`reset()` দিয়ে রিকভারি প্রমাণ করো।", "Confirm retry restores page.") }] },
      nextBridge: { text: t("এরপর শিখো **RSC vs `'use client'` এবং Next.js 15/16 Async APIs**!", "Next: Server/Client boundaries & async `params`/`cookies()`/`headers()`!"), nextSlug: "nextjs-rsc-client-boundaries-async-apis", nextTitle: t("RSC & Async APIs", "RSC & Async APIs") },
    },
  },

  // =========================================================================
  // 2. L2–L3: RSC vs 'use client' & Async params/cookies/headers
  // =========================================================================
  {
    slug: "nextjs-rsc-client-boundaries-async-apis",
    stageId: 9,
    order: 951,
    codeMode: "polyglot-backend",
    title: t(
      "Next.js L2–L3: RSC vs `'use client'` Boundary ও Async `params`/`cookies()`/`headers()`",
      "Next.js L2–L3: Server vs Client Boundaries & Async Request APIs",
    ),
    shortTitle: t("RSC & Async APIs", "RSC & Async APIs"),
    summary: t(
      "সার্ভার কম্পোনেন্টে জিরো-JS ডেটা ফেচিং, `'use client'` পাতা (leaf)-এ রাখা, `children` পাস করে কম্পোজিশন, এবং Next.js 15/16-এ `await params`/`searchParams`/`cookies()` বাধ্যতামূলক হওয়ার কারণ।",
      "Keep bundles tiny by pushing `'use client'` to leaf nodes, composing Server Components as `children`, and mastering Next.js 15/16 async `params`, `searchParams`, `cookies()`, and `headers()`.",
    ),
    readMinutes: 23,
    difficulty: "Intermediate",
    prerequisites: ["nextjs-app-router-setup-layouts"],
    whyItMatters: t(
      "১টি `page.tsx`-এর মাথায় `'use client'` বসালে পুরো সাবট্রির বিশাল Markdown/SQL/Chart লাইব্রেরি ব্রাউজার JS বান্ডেলে চলে যায় — LCP ও INP দুটোই ধ্বংস হয়!",
      "Adding `'use client'` at the top of a page pulls every imported dependency into the browser bundle and forfeits server-only database access and zero-JS rendering.",
    ),
    mentalModel: {
      heading: t("কিচেন (Server Component) বনাম টেবিলের বেল (Client Component)", "Kitchen (RSC) vs Table Controls (Client)"),
      paragraphs: [
        t("**Server Component (ডিফল্ট):** শুধু সার্ভারে চলে — DB/Secret পড়তে পারে, কিন্তু `useState`/`onClick` নেই। আউটপুট JS বান্ডেলে **0 KB**!", "**RSC:** Runs solely on the server; zero JS shipped to the browser."),
        t("**Client Component (`'use client'`):** ইন্টারঅ্যাক্টিভ দ্বীপ (`SearchInput`, `BuyButton`)। **সবার আগে নিচের পাতায় (leaf)** রাখো।", "**Client Island:** Needed only for state, effects, event listeners, and browser APIs."),
        t("**Composition Trick:** Client Component সরাসরি RSC ইমপোর্ট করতে পারে না — কিন্তু **`children` prop** হিসেবে রিসিভ করতে পারে!", "**Slot Composition:** Pass Server Components into Client wrappers via `children` props."),
      ],
      analogy: t("পুরো খাবার কিচেনে (Server) রান্না হয়ে আসে; টেবিলে শুধু লবণদানি/বাটনটা (Client leaf) থাকে।", "Cook on the server; ship only interactive utensils to the table."),
    },
    predictPuzzle: {
      prompt: t("একটি `OrderCard.tsx` (Client Component)-এর ভেতরে `import { HeavyDocs } from './HeavyDocs'` (যাতে `'use client'` লেখা নেই) লিখেছ। `HeavyDocs` কি সার্ভারে চলবে নাকি ব্রাউজারে?", "`OrderCard.tsx` has `'use client'` and imports `HeavyDocs.tsx` (which has NO directive). Where does `HeavyDocs` run?"),
      answer: t("**ব্রাউজারে!** `'use client'` একটি **ইমপোর্ট বাউন্ডারি** — ওর নিচে ইমপোর্ট করা সব মডিউল ক্লায়েন্ট বান্ডেলে ঢুকে যায়! সমাধান: `HeavyDocs`-কে **`children`** হিসেবে পাস করো।", "**In the browser!** `'use client'` marks the boundary for its entire static import graph. Pass server subtrees through `children` instead!"),
    },
    visualizerId: "dotnet-pipeline",
    visualizerIntro: t("সার্ভার রেন্ডার পে-লোড (RSC Flight) থেকে ক্লায়েন্ট আইল্যান্ডে ডেটা কীভাবে নামে দেখো।", "See how server components serialize minimal props across the RSC boundary."),
    codeExample: {
      title: t("Next.js 15/16 Async `params` + Slot Composition", "Async `params` & Leaf Client Boundary"),
      description: t("সার্ভার পেজে `await params` ও ছোট ইন্টারঅ্যাক্টিভ বাটন কম্পোনেন্ট।", "Zero-JS detail view paired with a tiny client action island."),
      typescript: {
        code: `// app/orders/[id]/page.tsx (Server Component — 0 KB extra JS)
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { OrderActions } from "./OrderActions"; // tiny 'use client' leaf

export default async function OrderPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ tab?: string }>;
}) {
  const { id } = await params;
  const { tab = "items" } = await searchParams;
  const sessionId = (await cookies()).get("bff_sid")?.value;
  if (!sessionId || id === "missing") notFound();

  return (
    <main>
      <h1>Order {id} ({tab})</h1>
      <OrderActions orderId={id} />
    </main>
  );
}`,
        note: t("Next.js 15/16-এ `params`, `searchParams`, `cookies()`, `headers()` সবই **`Promise`** — অবশ্যই `await` করবে!", "Always `await` dynamic request APIs in modern Next.js."),
        runCmd: "npm run build",
      },
      python: {
        code: "# Matching server-side principle:\n# Never serialize DB entities/secrets directly into client props!\npublic_dto = {\"id\": order.id, \"total\": order.total}",
        note: t("ক্লায়েন্ট কম্পোনেন্টে শুধুই প্রয়োজনীয় DTO পাস করো — পুরো ORM অবজেক্ট নয়!", "Pass minimal DTOs, never full DB records, across the client boundary."),
        runCmd: "pytest",
      },
      go: {
        code: "// Explicit response DTO prevents leaking passwordHash / internalNotes",
        note: t("সার্ভার→ক্লায়েন্ট প্রপ্স সবসময় HTTP রেসপন্সের মতোই পাবলিক ডেটা।", "Every prop passed to `'use client'` is visible in browser HTML!"),
        runCmd: "go test ./...",
      },
    },
    keyTakeaways: [
      { title: t("`'use client'` ইম্পোর্ট বাউন্ডারি", "Client Boundary Pulls Imports"), detail: t("পাতায় (leaf) রাখো ও RSC-কে `children` হিসেবে পাস করো।", "Keep client islands small and wrap RSCs via `children`.") },
      { title: t("Props = Public Browser Data", "Serialization Leaks"), detail: t("RSC → Client প্রপ্স HTML-এ চলে যায়; কখনোই `apiKey` বা `passwordHash` পাস করবে না।", "Never pass raw ORM entities or secrets into Client Components.") },
      { title: t("Async `params`/`cookies()`", "Await Request APIs"), detail: t("সিনক্রোনাস এক্সেস বাদ দিয়ে `await` করো।", "Dynamic route params and cookies are async Promises in Next.js 15/16.") },
    ],
    tradeoffColumns: ["Boundary Choice", "Bundle Impact", "When to Use"],
    tradeoffs: [
      { label: t("Server Component (default)", "Server Component"), c: t("0 KB ক্লায়েন্ট JS + নিরাপদ secrets", "0 KB JS + direct server access"), rust: t("No `useState`, no `onClick`", "Static/data views only"), csharp: t("Pages, tables, docs, markdown", "Default for 80%+ of UI") },
      { label: t("`'use client'` Leaf", "`'use client'` Leaf"), c: t("ইন্টারঅ্যাক্টিভ স্টেট ও ইভেন্ট", "Full browser interactivity"), rust: t("বড় প্রপ্স HTML-এ ভারী হয়", "Large serialized props bloat HTML"), csharp: t("Forms, modals, charts", "Interactive leaves only") },
    ],
    quiz: [
      { id: "nx-02-q1", question: t("একটি Server Component থেকে `<ClientButton user={dbUser} />` পাস করলে `dbUser.passwordHash` ব্রাউজারে দেখা যাবে কি?", "If an RSC passes `<ClientButton user={dbUser} />`, is `dbUser.passwordHash` visible to users even if the JSX never renders it?"), options: [t("না, JSX-এ না দেখালে নিরাপদ", "No, safe if unrendered"), t("হ্যাঁ! সব সিরিয়ালাইজড প্রপ্স RSC Flight পে-লোডে HTML-এর ভেতর ব্রাউজারে চলে যায়!", "YES — every prop serialized across the boundary appears in browser HTML/payload!"), t("শুধু dev মোডে", "Dev only"), t("React এনক্রিপ্ট করে", "Auto-encrypted")], correctIndex: 1, explanation: t("সর্বদা ক্লিন পাবলিক DTO (`{ id, name }`) পাস করো।", "Project only explicitly allowed fields before passing to Client Components.") },
      { id: "nx-02-q2", question: t("`'use client'` কম্পোনেন্টে একটি বড় Server Component রেন্ডার করার সঠিক উপায় কোনটি?", "How do you display a Server Component inside a `'use client'` sidebar toggle wrapper without turning it into client JS?"), options: [t("সরাসরি `import` করে", "Import it directly"), t("প্যারেন্ট Server Component থেকে `children` prop হিসেবে পাস করো", "Compose it from a parent Server Component via `children`"), t("`eval()` দিয়ে", "Use `eval()`"), t("করা অসম্ভব", "Impossible")], correctIndex: 1, explanation: t("স্লট কম্পোজিশন সার্ভার অংশকে ০ KB ক্লায়েন্ট বান্ডেলেই রাখে।", "Slot composition preserves zero-JS server rendering.") },
      { id: "nx-02-q3", question: t("Next.js 15/16-এ `params.id` `await` ছাড়া সরাসরি পড়লে কী হয়?", "What happens when accessing `params.id` synchronously in Next.js 15/16?"), options: [t("দ্রুত কাজ করে", "Works faster"), t("ডিপ্রিকেশন ওয়ার্নিং বা রানটাইম/টাইপ এরর (`params` একটি `Promise`)", "Type/runtime failure — `params` is now an async `Promise`"), t("CSS ভেঙে যায়", "CSS breaks"), t("সর্বদা `0` দেয়", "Returns `0`")], correctIndex: 1, explanation: t("`const { id } = await params;` বাধ্যতামূলক অভ্যাস।", "Await `params`, `searchParams`, `cookies()`, and `headers()`.") },
      { id: "nx-02-q4", question: t("একটি Server Component-এ নন-সিরিয়ালাইজেবল `onClick={() => console.log(1)}` Client কম্পোনেন্টে পাস করলে কী হবে?", "Passing an inline function `onClick={() => {}}` from a Server Component to a Client Component causes what?"), options: [t("দিব্যি চলে", "Works cleanly"), t("বিল্ড/রানটাইম এরর: functions cannot be passed to Client Components", "Error: functions cannot be serialized across the RSC boundary"), t("শুধু মোবাইলে ফেইল", "Mobile only"), t("স্বয়ংক্রিয়ভাবে Server Action হয়", "Auto Server Action")], correctIndex: 1, explanation: t("শুধু `'use server'` ফাংশন (Server Action) ও সিরিয়ালাইজেবল ডেটা ক্রস করতে পারে।", "Only serializable JSON-like values and Server Actions cross the boundary.") },
    ],
    furtherReading: [REF_NX_RSC, REF_NX_SECURITY],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট শব্দকোষ", "Pre-Flight Glossary"), intro: t("৩টি মূল শব্দ:", "Key terms:"), terms: [{ term: "RSC Flight Payload", meaning: t("সার্ভার কম্পোনেন্টের রেন্ডার করা স্ট্রিমড ডেটা ফরম্যাট যা ব্রাউজার পড়তে পারে।", "Serialized tree format streamed from server to browser.") }, { term: "`'use client'`", meaning: t("ইমপোর্ট গ্রাফকে ক্লায়েন্ট বান্ডেলে আনার ডিরেক্টিভ।", "Directive marking the server-to-browser module boundary.") }, { term: "`server-only`", meaning: t("ক্লায়েন্টে ভুল করে সার্ভার মডিউল ইমপোর্ট হলেই বিল্ড ফেইল করানো প্যাকেজ।", "Build guard blocking server secrets from client bundles.") }] },
      naiveExample: { heading: t("Naive Bug: Full ORM User Passed as Client Prop", "Naive Bug: Secret Field Leaked in Flight Payload"), intro: t("View Source করলেই ইমেইল/রোল/টোকেন বেরিয়ে আসে!", "Leaks hidden database columns in raw HTML."), lang: "typescript", code: "// page.tsx (RSC)\nconst user = await db.user.findUnique({ where: { id } });\nreturn <ProfileHeader user={user} />; // includes passwordHash & apiSecret!", output: "HTML source contains: \"passwordHash\":\"$2b$10$...\"", whyItFailed: [t("Client প্রপ্স JSON হিসেবে HTML-এ সিরিয়ালাইজ হয়ে যায় — JSX না দেখালেও!", "Unrendered fields on client props are still serialized publicly.")] },
      microSteps: [
        { stepTitle: t("১. `await params` & `cookies()`", "1. Async Request APIs"), explain: t("ডায়নামিক প্যারামিটার ও কুকি await করে পড়ো।", "Unwrap all dynamic request Promises cleanly."), lang: "typescript", code: "const { id } = await params; const store = await cookies();", output: "Next.js 15/16 clean build", breakdown: [t("জিরো sync warning", "Future-proof")] },
        { stepTitle: t("২. DTO Projection", "2. Project Minimal Props"), explain: t("শুধু প্রয়োজনীয় ফিল্ডগুলো Client Component-এ পাঠাও।", "Strip internal DB fields in your DAL."), lang: "typescript", code: "return <ProfileHeader displayName={user.name} role={user.role} />;", output: "Zero secret leakage", breakdown: [t("কম HTML ওজন", "Lean Flight payload")] },
        { stepTitle: t("৩. `import 'server-only'`", "3. Guard Server Modules"), explain: t("DB ক্লায়েন্ট ও BFF হেল্পার ফাইলের ১ম লাইনে `import \"server-only\";` বসাও।", "Fail builds if a client file imports server helpers."), lang: "typescript", code: "import \"server-only\";", output: "Compile-time safety net", breakdown: [t("সিক্রেট সুরক্ষা", "Hard boundary")] },
      ],
      traps: [
        { title: t("Trap 1: `'use client'` on Root Page", "Whole Tree Turned Into JS"), severity: "perf", lang: "typescript", incorrectCode: "// app/orders/page.tsx\n\"use client\";\nimport { parseMarkdown } from \"huge-md-lib\";", errorOutput: "Initial bundle jumps +320KB for static text!", correctCode: "// Keep page.tsx RSC; isolate only <FilterInput /> with 'use client'", explanation: t("পার্সার সার্ভারেই রাখো, শুধু ইনপুটকে ক্লায়েন্টে নাও।", "Push `'use client'` as far down the tree as possible.") },
        { title: t("Trap 2: Hydration Mismatch from `new Date()`", "Server vs Browser Locale Diff"), severity: "crash", lang: "typescript", incorrectCode: "return <p>{new Date(ts).toLocaleString()}</p>;", errorOutput: "Hydration failed because initial UI didn't match server HTML", correctCode: "return <time dateTime={ts}>{formatUtc(ts)}</time>; // or suppressHydrationWarning for relative clock", explanation: t("UTC সার্ভার ও BST/IST ব্রাউজারের লোকাল টাইম ভিন্ন হয়!", "Format dates deterministically across server and browser timezones.") },
        { title: t("Trap 3: Passing Raw Prisma/EF Object to Client", "Oversharing Sensitive Columns"), severity: "security", lang: "typescript", incorrectCode: "return <UserMenu user={fullDbUser} />;", errorOutput: "Internal billing IDs and hashes exposed in __next_f script", correctCode: "return <UserMenu user={{ id: fullDbUser.id, name: fullDbUser.name }} />;", explanation: t("ডাটা এক্সেস লেয়ারে (DAL) স্পষ্ট DTO রিটার্ন করো।", "Always whitelist fields crossing the RSC boundary.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ প্রোব", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Expectations:"), blocks: [{ title: t("Mid → Staff+", "Depth"), body: t("**Mid:** `children` কম্পোজিশন কেন জরুরি? **Senior:** Flight payload ফুলে উঠলে LCP/TTFB কীভাবে ক্ষতিগ্রস্ত হয় এবং `select` DTO কীভাবে বাঁচায়? **Staff+:** বড় টিমে `eslint` + `server-only` + `taintUniqueValue` দিয়ে সিক্রেট লিক কীভাবে CI-তে ব্লক করবে?", "Enforce `server-only` on DAL/BFF modules and disallow passing ORM model types into client props.") }], checklist: [t("সব DAL ফাইলে `import 'server-only'` আছে।", "`server-only` guards server modules."), t("ক্লায়েন্টে কোনো raw DB অবজেক্ট যায়নি।", "Strict DTO projection enforced.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Leaf Client Refactor", "Mini Challenge: Shrink Client Boundary"), prompt: t("একটি `'use client'` পেজ ভেঙে সার্ভার পেজ + ছোট `<SearchBox />` + `children` ড্রয়ার বানাও, আর `params` async ভাবে পড়ো।", "Refactor a bloated client page into an RSC shell wrapping a tiny interactive leaf via `children`."), hint: t("`next build` এর First Load JS তুলনা করো!", "Compare build output JS before and after refactor."), lang: "typescript", sampleSolution: "// <ClientDrawer><ServerOrderList /></ClientDrawer>", variationTwists: [{ title: t("Leak Test", "Inspect `__next_f`"), prompt: t("View Source খুলে প্রমাণ করো কোনো `secret` ফিল্ড নেই।", "Audit rendered Flight payload.") }, { title: t("Guard Import", "Test `server-only`"), prompt: t("ভুলে Client-এ DB ফাইল ইমপোর্ট করে বিল্ড ফেইল দেখো।", "Confirm guard triggers.") }] },
      nextBridge: { text: t("এরপর শিখো **Streaming, Suspense ও Request Waterfall ধ্বংস করা**!", "Next: eliminate sequential fetch waterfalls with `Promise.all` and Suspense streaming!"), nextSlug: "nextjs-streaming-suspense-waterfalls", nextTitle: t("Streaming & Waterfalls", "Streaming & Waterfalls") },
    },
  },

  // =========================================================================
  // 3. L3–L4: Streaming, Suspense & Eliminating Waterfalls
  // =========================================================================
  {
    slug: "nextjs-streaming-suspense-waterfalls",
    stageId: 9,
    order: 952,
    codeMode: "polyglot-backend",
    title: t(
      "Next.js L3–L4: Streaming, `<Suspense>` ও Sequential Waterfall ধ্বংস করা",
      "Next.js L3–L4: Streaming, Suspense & Eliminating Data Waterfalls",
    ),
    shortTitle: t("Streaming & Waterfalls", "Streaming & Waterfalls"),
    summary: t(
      "পরপর ৩টি `await` লিখে TTFB ৪× ধীর করা ঠেকাতে `Promise.all`, ইনডিপেন্ডেন্ট `<Suspense>` স্ট্রিমিং বাউন্ডারি, এবং `React.cache()` দিয়ে একই রেন্ডারে ডুপ্লিকেট DB কোয়েরি বন্ধ!",
      "Stop chaining sequential awaits that wreck TTFB: parallelize with `Promise.all`, stream slow widgets independently behind `<Suspense>`, and dedupe per-request calls with `React.cache()`.",
    ),
    readMinutes: 20,
    difficulty: "Intermediate",
    prerequisites: ["nextjs-rsc-client-boundaries-async-apis"],
    whyItMatters: t(
      "সার্ভারে `await getUser()` (200ms) → `await getOrders()` (300ms) → `await getRecs()` (900ms) পরপর লিখলে ইউজার **১.৪ সেকেন্ড** কিছুই দেখে না! সমান্তরালে + Suspense-এ দিলে হেডার ২০০ms-এ, অর্ডার ৩০০ms-এ চলে আসে!",
      "Sequential `await` chains stack latency additively. Streaming lets fast sections paint immediately while slow analytics or recommendations arrive right behind them.",
    ),
    mentalModel: {
      heading: t("একই ট্রে-তে সব খাবার অপেক্ষা (Waterfall) বনাম যেটা রেডি আগে সার্ভ করা (Streaming)", "Hold the Whole Table vs Serve Ready Dishes First"),
      paragraphs: [
        t("**`Promise.all`:** স্বাধীন ডেটা ফেচগুলো একসাথে শুরু করো — মোট সময় = সবচেয়ে ধীর কল, যোগফল নয়!", "**`Promise.all`:** Parallelizes independent fetches so total time equals `max(...)`, not `sum(...)`."),
        t("**`<Suspense>` Streaming:** ধীর অংশটাকে আলাদা async চাইল্ড কম্পোনেন্টে রেখে `<Suspense fallback={...}>` দাও।", "**Streaming:** Isolate slow queries into separate RSC children so HTML flushes progressively."),
        t("**`React.cache(fn)`:** একই HTTP রিকোয়েস্টে `layout`, `header`, আর `page` ৩ জনই `getCurrentUser()` ডাকলেও DB হিট হবে **১ বার**!", "**Per-Request Memo:** `cache()` deduplicates identical helper calls inside a single render pass."),
      ],
      analogy: t("পিজ্জা তৈরি হতে ১৫ মিনিট লাগলেও কোল্ড ড্রিঙ্কটা ১ মিনিটে টেবিলে দিলেই কাস্টমার খুশি থাকে!", "Deliver drinks immediately while the oven finishes baking."),
    },
    predictPuzzle: {
      prompt: t("একটি `page.tsx`-এ ৩টি API কল আছে: `A` (300ms), `B` (400ms), `C` (1200ms)। কিন্তু `const a = await getA(); const b = await getB(); const c = await getC();` লেখা হয়েছে — `C`-এর কোনো প্রয়োজন নেই `A` বা `B`-তে! কত সময় বাঁচবে `Promise.all` + `<Suspense>` দিলে?", "Sequential fetches take 300ms + 400ms + 1200ms = 1900ms. Switching to `Promise.all([getA(), getB()])` + `<Suspense>` around `<SlowC />`, when does the main UI appear?"),
      answer: t("মেইন UI মাত্র **৪০০ms**-এ (`max(300, 400)`) চলে আসবে — অর্থাৎ **১.৫ সেকেন্ড ফাস্ট**! আর `C` নিজের স্কেলেটন শেষে ১.২s-এ স্ট্রিম হবে!", "The main shell paints in **400ms** (nearly **5× faster TTFB**), while `<SlowC />` streams in at 1200ms!"),
    },
    visualizerId: "api-cache-stampede",
    visualizerIntro: t("সিরিয়াল ল্যাটেন্সি যোগফল বনাম প্যারালাল ফ্লো দেখে নাও।", "Compare stacked serial waits against parallel streaming."),
    codeExample: {
      title: t("Parallel `Promise.all` + `<Suspense>` + `React.cache()`", "Zero-Waterfall Server Page"),
      description: t("ডুপ্লিকেট `getSession()` বন্ধ ও ধীর রিকমেন্ডেশন স্ট্রিমিং।", "Fast shell, deduplicated auth read, progressive slow widget."),
      typescript: {
        code: `import { cache, Suspense } from "react";

const getUser = cache(async () => {
  // Called in layout + header + page -> executes ONCE per request!
  return { id: "u-1", name: "Rafi" };
});

async function SlowRecommendations({ userId }: { userId: string }) {
  const res = await fetch(\`http://api.internal/recs/\${userId}\`, { cache: "no-store" });
  const items: string[] = await res.json();
  return <ul>{items.map((x) => <li key={x}>{x}</li>)}</ul>;
}

export default async function HomePage() {
  const [user, orders] = await Promise.all([
    getUser(),
    fetch("http://api.internal/orders", { cache: "no-store" }).then((r) => r.json()),
  ]);

  return (
    <main>
      <h1>Welcome, {user.name} ({orders.length})</h1>
      <Suspense fallback={<p>Loading picks...</p>}>
        <SlowRecommendations userId={user.id} />
      </Suspense>
    </main>
  );
}`,
        note: t("সবসময় `Promise.all` দিয়ে স্বাধীন কল চালাও — কিন্তু মনে রেখো `Promise.all`-এ ১টা reject হলেই সব ফেইল করে; অপশনাল ডেটার জন্য `Promise.allSettled`!", "Use `Promise.allSettled` when one optional widget failing shouldn't crash the whole page."),
        runCmd: "npm run dev",
      },
      python: {
        code: "import asyncio\n# Equivalent parallel fan-out in FastAPI\nuser, orders = await asyncio.gather(get_user(), get_orders())",
        note: t("ব্যাকএন্ডেও `asyncio.gather` / `errgroup` দিয়ে ওয়াটারফল বন্ধ করো।", "Eliminate waterfalls on both BFF and backend APIs."),
        runCmd: "python3 -c \"print('parallel ok')\"",
      },
      go: {
        code: "// Go equivalent: errgroup.WithContext(ctx)\n// Cancels sibling calls immediately if a required call fails",
        note: t("Go-তে `errgroup` প্যারালাল কল ও ক্যান্সেলেশন নিরাপদ রাখে।", "Always propagate request context into fan-out calls."),
        runCmd: "go test ./...",
      },
    },
    keyTakeaways: [
      { title: t("`await` চেইন ভেঙে `Promise.all`", "Parallelize Independent I/O"), detail: t("যোগফল (`sum`) নয়, সর্বোচ্চ কলটাই (`max`) মোট সময়।", "Start independent promises before awaiting.") },
      { title: t("ধীর উইজেটে `<Suspense>`", "Isolate Slow Subtrees"), detail: t("পুরো পেজ আটকে না রেখে HTML ধাপে ধাপে স্ট্রিম করো।", "Move slow fetches down into dedicated async components.") },
      { title: t("`React.cache()` = Request Dedupe", "Per-Request Deduplication"), detail: t("ORM/DB ফাংশনকে র‍্যাপ করলে `layout`+`page` মিলিয়ে ১ বারই চলে।", "Prevent duplicate DB reads across shared layout and page.") },
    ],
    tradeoffColumns: ["Pattern", "Speed / Fault", "Trap"],
    tradeoffs: [
      { label: t("`Promise.all`", "`Promise.all`"), c: t("সবচেয়ে দ্রুত required fan-out", "Fast parallel load"), rust: t("১টি ফেইল = পুরো পেজ ক্র্যাশ", "Fail-fast drops whole page"), csharp: t("Critical paired queries", "Required data") },
      { label: t("`<Suspense>` boundary", "`<Suspense>` boundary"), c: t("দ্রুত TTFB + স্কেলেটন UX", "Instant shell paint"), rust: t("HTTP 200 ফ্লাশ হয়ে যাওয়ার পর 404/500 স্ট্যাটাস বদলানো যায় না!", "Cannot change HTTP status after stream starts"), csharp: t("Recs, analytics, reviews", "Slow secondary panels") },
    ],
    quiz: [
      { id: "nx-03-q1", question: t("`<Suspense>` স্ট্রিমিং শুরু হয়ে যাওয়ার পর (HTTP 200 headers flushed) ভেতরের একটি কম্পোনেন্ট `notFound()` কল করলে ব্রাউজারে আসল HTTP স্ট্যাটাস কী হবে?", "After streaming starts flushing HTTP 200 headers, a deferred component inside `<Suspense>` calls `notFound()`. What HTTP status code does the crawler see?"), options: [t("HTTP 404", "HTTP 404"), t("HTTP **200** (headers আগেই চলে গেছে! — soft 404)", "HTTP **200** (headers were already sent!)"), t("HTTP 500", "HTTP 500"), t("HTTP 302", "HTTP 302")], correctIndex: 1, explanation: t("SEO-জরুরি মূল এন্টিটি (`order`/`product` exist কিনা) সবসময় `<Suspense>`-এর **বাইরে** `await` করে `notFound()` দাও!", "Check existence of the main resource before starting the Suspense stream.") },
      { id: "nx-03-q2", question: t("একটি `page.tsx`-এ `const p = fetchSlow();` না করে সরাসরি `await fetchSlow();` দিয়ে তারপর `<Suspense>` দিলে কী হবে?", "If you `await fetchSlow()` inside `page.tsx` and only put JSX rendering inside `<Suspense>`, does streaming help?"), options: [t("হ্যাঁ, দারুণ স্ট্রিম হবে", "Yes, streams instantly"), t("না! `page.tsx` নিজেই ব্লক হয়ে বসে থাকবে", "No — awaiting in the parent blocks the entire response before `<Suspense>` ever renders!"), t("দুবার কল হবে", "Runs twice"), t("ক্র্যাশ করবে", "Crashes")], correctIndex: 1, explanation: t("`await` অবশ্যই `<Suspense>`-এর ভেতরের চাইল্ড কম্পোনেন্টের মধ্যে হতে হবে।", "Push the `await` inside the suspended child component.") },
      { id: "nx-03-q3", question: t("`React.cache()` কি সব ইউজারের মধ্যে ডেটা শেয়ার করে (cross-request cache)?", "Does `React.cache()` share cached data across different users and HTTP requests?"), options: [t("হ্যাঁ, Redis-এর মতো", "Yes, global cache"), t("না — এটি শুধু **একটি** রেন্ডার/রিকোয়েস্টের জন্য memoize করে!", "No — it scopes strictly to a single server render pass"), t("শুধু GET-এ", "Only GET"), t("২৪ ঘণ্টা রাখে", "Caches 24 hours")], correctIndex: 1, explanation: t("Cross-request ক্যাশিংয়ের জন্য Next.js 16-এ `" + "use cache" + "` + `cacheLife` ব্যবহার করো।", "Use explicit `use cache` for cross-request caching.") },
      { id: "nx-03-q4", question: t("একটি অপশনাল 'Promo Banner' API ডাউন হলে পুরো হোমপেজ ক্র্যাশ করছে (`Promise.all`)। সেরা ফিক্স?", "One optional Promo Banner fetch failing crashes the entire homepage inside `Promise.all`. Best fix?"), options: [t("`Promise.all` মুছে সিরিয়াল করো", "Switch back to serial awaits"), t("`Promise.allSettled` বা `<Suspense>` + নিজস্ব ErrorBoundary ব্যবহার করো", "Isolate it behind `Promise.allSettled` or its own ErrorBoundary + Suspense"), t("Timeout ১ ঘণ্টা দাও", "Increase timeout"), t("পেজ হাইড করো", "Hide homepage")], correctIndex: 1, explanation: t("অপশনাল উইজেটের ব্যর্থতা কখনোই কোর কন্টেন্ট ডাউন করবে না।", "Contain blast radius of non-critical widgets.") },
    ],
    furtherReading: [REF_NX_APP, REF_NX_RSC],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট শব্দকোষ", "Pre-Flight Glossary"), intro: t("৩টি মূল শব্দ:", "Key terms:"), terms: [{ term: "Request Waterfall", meaning: t("একটার পর একটা `await` করে মোট সময় যোগ করে ফেলা।", "Additive latency from serial dependent awaits.") }, { term: "Streaming SSR", meaning: t("HTTP রেসপন্স চাঙ্ক করে দ্রুত শেল পাঠিয়ে পরে ধীর অংশ পাঠানো।", "Flushing HTML chunks progressively as data resolves.") }, { term: "`React.cache()`", meaning: t("একটি রিকোয়েস্টের ভেতরে ডুপ্লিকেট ফাংশন কল কমানোর মেমো।", "Per-request memoization helper.") }] },
      naiveExample: { heading: t("Naive Bug: Sequential Awaits & Soft-404 Trap", "Naive Bug: Serial Waterfall in `page.tsx`"), intro: t("৩টি স্বাধীন কল পরপর চলছে — ১.৯s TTFB!", "Additive latency stalls first byte badly."), lang: "typescript", code: "const user = await getUser();\nconst orders = await getOrders();\nconst recs = await getRecs();", output: "TTFB: 1,920ms (even though all 3 queries are independent!)", whyItFailed: [t("প্রতিটি কল আগেরটি শেষ হওয়ার অপেক্ষা করছে অকারণে।", "Independent I/O must run concurrently.")] },
      microSteps: [
        { stepTitle: t("১. `React.cache` on Auth/DAL", "1. Dedupe Shared Reads"), explain: t("`getUser` র‍্যাপ করো যাতে layout+page ১ বারই কল করে।", "Eliminate redundant DB hits per request."), lang: "typescript", code: "export const getUser = cache(async () => fetchMe());", output: "1 DB query instead of 3", breakdown: [t("কম DB লোড", "Fewer round-trips")] },
        { stepTitle: t("২. `Promise.all` on Core Data", "2. Fan-Out Core Data"), explain: t("মূল অত্যাবশ্যক ডেটা প্যারালালে এনে দ্রুত `notFound()` চেক করো।", "Parallelize core fetches before flushing stream."), lang: "typescript", code: "const [user, order] = await Promise.all([getUser(), getOrder(id)]); if (!order) notFound();", output: "Real HTTP 404 + fast TTFB", breakdown: [t("SEO ও গতি", "Correct status & speed")] },
        { stepTitle: t("৩. Isolate Slow Widgets", "3. Stream Secondary Panels"), explain: t("রিকমেন্ডেশন আলাদা `<SlowRecs />`-এ সরিয়ে `<Suspense>` দাও।", "Stream non-critical data progressively."), lang: "typescript", code: "<Suspense fallback={<Skeleton />}><SlowRecs id={id} /></Suspense>", output: "Sub-300ms shell paint", breakdown: [t("ভালো perceived speed", "Instant shell")] },
      ],
      traps: [
        { title: t("Trap 1: Blocking Before `<Suspense>`", "Awaiting Too High"), severity: "perf", lang: "typescript", incorrectCode: "const recs = await getRecs(); return <Suspense><Recs data={recs} /></Suspense>;", errorOutput: "Fallback never shows — user waits full 1.2s blank!", correctCode: "return <Suspense fallback={<Sk />}><Recs userId={id} /></Suspense>;", explanation: t("`await` অবশ্যই `<Suspense>` বাউন্ডারির ভেতরে রাখো।", "Move async fetching inside the suspended child.") },
        { title: t("Trap 2: Soft-404 From Deferred `notFound()`", "SEO Status Bug"), severity: "crash", lang: "typescript", incorrectCode: "<Suspense><ProductPageThatCallsNotFound /></Suspense>", errorOutput: "Crawler gets HTTP 200 for deleted products!", correctCode: "// Verify product existence in page.tsx before returning Suspense shell", explanation: t("হেডার ফ্লাশ হওয়ার পর HTTP স্ট্যাটাস আর পাল্টানো যায় না।", "Validate entity existence before streaming starts.") },
        { title: t("Trap 3: Unbounded Parallel DB Calls", "Pool Exhaustion"), severity: "perf", lang: "typescript", incorrectCode: "await Promise.all(ids.map(id => db.order.findUnique({ where: { id } })));", errorOutput: "Exhausts Postgres connection pool with 200 concurrent queries!", correctCode: "// Batch into one WHERE id = ANY($1) query", explanation: t("`Promise.all` দিয়ে N+1 তৈরি করবে না — ডেটাবেসে সবসময় batch query দাও।", "Never replace batch SQL with 100 parallel single-row queries.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ প্রোব", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Expectations:"), blocks: [{ title: t("Mid → Staff+", "Depth"), body: t("**Mid:** `Promise.all` vs `Suspense`? **Senior:** Stream শুরু হওয়ার পর `notFound()` করলে HTTP স্ট্যাটাস কী থাকে? **Staff+:** `use()` হুক দিয়ে Client Component-এ Promise স্ট্রিম করলে কবে TTFB ভালো হয় এবং কবে over-fetching বাড়ে?", "Pass unawaited promises selectively to avoid double serialization and pool spikes.") }], checklist: [t("কোনো অপ্রয়োজনীয় সিরিয়াল `await` নেই।", "Zero serial independent awaits."), t("`notFound()` স্ট্রিম শুরুর আগেই যাচাই হয়।", "Real 404 headers preserved.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Waterfall Fix", "Mini Challenge: Speed Up Slow Page"), prompt: t("একটি ৩-কল ড্যাশবোর্ডকে `Promise.all` + `React.cache()` + `<Suspense>` দিয়ে রিফ্যাক্টর করো এবং `console.time` দিয়ে TTFB মাপো।", "Refactor a 3-fetch dashboard to parallelize core reads and stream the slowest widget."), hint: t("২টি মক কল ৩০০ms আর ১টি ১২০০ms দাও।", "Measure shell flush vs slow panel arrival."), lang: "typescript", sampleSolution: "// Core 300ms shell + 1200ms streamed recommendations", variationTwists: [{ title: t("Error Containment", "Widget Failure"), prompt: t("ধীর উইজেট ফেল করলেও বাকি পেজ সচল রাখো।", "Wrap Suspense in ErrorBoundary.") }, { title: t("Dedupe Verify", "Query Counter"), prompt: t("এক রিকোয়েস্টে `getUser` ১ বারই চলেছে প্রমাণ করো।", "Log call count inside `React.cache`.") }] },
      nextBridge: { text: t("এরপর সবচেয়ে বড় Next.js 15/16 পরিবর্তন: **Caching (`\"use cache\"`), `cacheLife`, `cacheTag` ও `revalidateTag`/`updateTag`**!", "Next: explicit Next.js 15/16 caching & on-demand invalidation!"), nextSlug: "nextjs-caching-use-cache-revalidatetag", nextTitle: t("Caching & use cache", "Caching & use cache") },
    },
  },

  // =========================================================================
  // 4. L4–L5: Caching (no-store default, "use cache", revalidateTag/updateTag)
  // =========================================================================
  {
    slug: "nextjs-caching-use-cache-revalidatetag",
    stageId: 9,
    order: 953,
    codeMode: "polyglot-backend",
    title: t(
      "Next.js L4–L5: Caching বিপ্লব — `no-store` ডিফল্ট, `\"use cache\"`, `cacheTag` ও `revalidateTag`",
      "Next.js L4–L5: Explicit Caching with `\"use cache\"`, `cacheTag` & `revalidateTag`",
    ),
    shortTitle: t("Caching & use cache", "Caching & use cache"),
    summary: t(
      "পুরোনো Next.js 14-এর লুকানো স্টেইল ক্যাশ বিভ্রান্তি শেষ! Next.js 15-এর `no-store` ডিফল্ট, Next.js 16-এর `cacheComponents` + `\"use cache\"`, `cacheLife`, `cacheTag`, আর `revalidateTag(tag, profile)` বনাম `updateTag`।",
      "Unlearn stale Next.js 14 defaults: master Next.js 15 opt-in caching (`no-store`), Next.js 16 `\"use cache\"` (`cacheComponents: true`), `cacheLife`, `cacheTag`, two-arg `revalidateTag(tag, \"max\")`, and immediate `updateTag`.",
    ),
    readMinutes: 25,
    difficulty: "Intermediate",
    prerequisites: ["nextjs-streaming-suspense-waterfalls"],
    whyItMatters: t(
      "প্রোডাকশনে ২টি বিপরীত ডিজাস্টার ঘটে: (১) ভুলবশত প্রাইভেট ইউজার ডেটা `" + "use cache" + "`-এ ঢুকে ইউজার A-র ইনভয়েস ইউজার B দেখে ফেলে! (২) প্রোডাক্ট দাম বদলানোর পরও পুরোনো দাম ক্যাশে আটকে থাকে!",
      "Caching mistakes cause either catastrophic cross-user data leaks or stale prices refusing to refresh after an update.",
    ),
    mentalModel: {
      heading: t("পাবলিক শোরুম ক্যাটালগ (`\"use cache\"`) বনাম ব্যক্তিগত রসিদ (`no-store`)", "Public Catalog Cache vs Private Receipts"),
      paragraphs: [
        t("**Opt-In Explicit Caching:** Next.js 15/16-এ `fetch()` ডিফল্টভাবে ক্যাশ **হয় না**। তুমি নিজেই স্পষ্টভাবে `" + "use cache" + "` লিখে ফাংশন বা কম্পোনেন্ট ক্যাশ করবে (যাতে `cacheComponents: true` লাগে)।", "**Explicit opt-in:** Nothing silently caches until you declare `\"use cache\"` with `cacheLife` and `cacheTag`."),
        t("**`revalidateTag(tag, 'max')` vs `updateTag(tag)`:** Route Handler বা background webhook থেকে SWR স্টাইল ইনভ্যালিডেশনে `revalidateTag(tag, 'max')` (২-আর্গুমেন্ট সিগনেচার!), আর Server Action-এ **সাথে সাথে** নিজের আপডেট দেখতে **`updateTag(tag)`**!", "**Two invalidators:** `revalidateTag(tag, \"max\")` triggers background SWR refresh; `updateTag(tag)` gives immediate read-your-own-writes inside Server Actions."),
      ],
      analogy: t("দোকানের প্রিন্টেড মেনু কার্ড (`public` + `cacheTag('menu')`) সবাই একসাথে দেখতে পারে; দাম বদলালে শুধু মেনু কার্ডটা পাল্টে দাও (`updateTag('menu')`)। কিন্তু ব্যাংক স্টেটমেন্ট কখনোই ফটোকপি করে কাউন্টারে রাখবে না!", "Cache the shared menu card, never another customer's bank statement."),
    },
    predictPuzzle: {
      prompt: t("একটি ফাংশনের মাথায় `\"use cache\"` লিখে তার ভেতরে সরাসরি `const token = (await cookies()).get('sid')` কল করে ইউজারের প্রাইভেট ইনভয়েস আনলে কী হবে?", "You place `\"use cache\"` at the top of a helper that reads `cookies()` internally to fetch a user's private invoices. What happens?"),
      answer: t("**Runtime/Build ERROR!** `\"use cache\"` স্কোপের ভেতরে `cookies()` / `headers()` পড়া **নিষিদ্ধ** — কারণ এতে ইউজার A-র ডেটা সবার জন্য ক্যাশ হয়ে যেত! সর্বদা রিকোয়েস্ট-স্কোপ ডেটা **বাইরে** পড়ে `userId` আর্গুমেন্ট হিসেবে পাস করো (আর ব্যক্তিগত ডেটা পাবলিক ক্যাশে রেখো না!)।", "**Rejected by Next.js!** Dynamic APIs (`cookies()`, `headers()`) cannot run inside `\"use cache\"` to prevent accidental cross-user cache poisoning. Read outside and pass explicit keys (prefer `\"use cache: private\"` or uncached for sensitive per-user data)."),
    },
    visualizerId: "cache-storage-policies",
    visualizerIntro: t("TTL, SWR ও tag-based invalidation কীভাবে কাজ করে তা দেখে নাও।", "Compare TTL freshness, stale-while-revalidate, and tag invalidation."),
    codeExample: {
      title: t("Next.js 16 `\"use cache\"`, `cacheTag`, `cacheLife` & `updateTag`", "Explicit Caching & Read-Your-Own-Writes"),
      description: t("ক্যাটালগ ক্যাশিং এবং প্রোডাক্ট এডিটের পর তৎক্ষণাৎ ট্যাগ রিফ্রেশ।", "Requires `cacheComponents: true` in `next.config.ts`."),
      typescript: {
        code: `// next.config.ts: { cacheComponents: true }
import { cacheLife, cacheTag, revalidateTag, updateTag } from "next/cache";

export async function getPublicCatalog() {
  "use cache";
  cacheLife("hours");
  cacheTag("catalog");
  const res = await fetch("http://api.internal/catalog");
  return res.json();
}

// Inside a Server Action (immediate read-your-own-writes):
export async function updateCatalogPrice(sku: string, price: number) {
  "use server";
  // ...verify auth & persist to .NET API...
  updateTag("catalog");
}

// Inside a webhook Route Handler (background SWR refresh):
export function onCatalogWebhook() {
  revalidateTag("catalog", "max");
}`,
        note: t("`revalidateTag` এখন **২টি আর্গুমেন্ট** নেয় (`revalidateTag(tag, \"max\")`); আর Server Action-এ ইনস্ট্যান্ট রিফ্রেশের জন্য **`updateTag(tag)`**!", "Pass the profile second argument (`\"max\"`) to `revalidateTag` for SWR invalidation."),
        runCmd: "npm run build",
      },
      python: {
        code: "# Matching backend cache key discipline:\n# key = f'catalog:v1' (public) vs NEVER cache unkeyed auth responses",
        note: t("ক্যাশ-কিতে টেন্যান্ট/লোকাল বাউন্ডারি না থাকলে ক্রস-টেন্যান্ট লিক হয়।", "Always scope cache keys by tenant and locale."),
        runCmd: "python3 -c \"print('cache key ok')\"",
      },
      go: {
        code: "// Equivalent HTTP CDN header for public catalog\nw.Header().Set(\"Cache-Control\", \"public, s-maxage=3600, stale-while-revalidate=60\")",
        note: t("HTTP `s-maxage` + `stale-while-revalidate` CDN লেয়ারে একই নীতি দেয়।", "Align app tags with upstream CDN cache headers."),
        runCmd: "go test ./...",
      },
    },
    keyTakeaways: [
      { title: t("`cacheComponents: true` + `\"use cache\"`", "Opt-In Explicit Caching"), detail: t("লুকানো ক্যাশিং বাদ দিয়ে প্রতি ফাংশনের ক্যাশ চুক্তি স্পষ্টভাবে লেখো।", "Declare `cacheLife` and `cacheTag` next to the cached function.") },
      { title: t("`updateTag` vs `revalidateTag(tag, 'max')`", "Right Invalidation Primitive"), detail: t("Action-এ read-your-own-writes → `updateTag`; webhook/cron-এ SWR → `revalidateTag(..., 'max')`।", "Pick immediate invalidation for mutations and SWR for background webhooks.") },
      { title: t("`\"use cache\"` ভেতরে `cookies()` নয়", "Prevent Cross-User Leaks"), detail: t("কখনোই প্রাইভেট ডেটা আন-কীড শেয়ার্ড ক্যাশে রেখো না।", "Keep secrets and user-scoped reads cleanly isolated.") },
    ],
    tradeoffColumns: ["API", "Refresh Style", "Best For"],
    tradeoffs: [
      { label: t("`updateTag(tag)`", "`updateTag(tag)`"), c: t("তৎক্ষণাৎ ফ্রেশ (read-your-own-writes)", "Immediate expiry inside Actions"), rust: t("Route Handler-এ ব্যবহৃত হয় না", "Server Actions only"), csharp: t("Edit profile, save order", "User-triggered mutations") },
      { label: t("`revalidateTag(tag, 'max')`", "`revalidateTag(tag, 'max')`"), c: t("ব্যাকগ্রাউন্ড SWR (কোনো স্পাইক নেই)", "Non-blocking SWR refresh"), rust: t("১ম ভিজিটর ১ বার পুরোনো মান দেখে", "One stale read before update"), csharp: t("CMS webhooks, cron sync", "External webhooks") },
    ],
    quiz: [
      { id: "nx-04-q1", question: t("Next.js 16-এ একটি অ্যাডমিন Server Action প্রোডাক্টের দাম আপডেট করেছে। অ্যাডমিন সাথে সাথেই রিডাইরেক্ট হয়ে **নতুন** দাম দেখতে চায়। কোনটি ব্যবহার করবে?", "An admin updates a product price via Server Action and expects to see the new price immediately. Which function guarantees read-your-own-writes?"), options: [t("`updateTag('products')`", "`updateTag('products')`"), t("`setTimeout`", "`setTimeout`"), t("`Math.random()`", "`Math.random()`"), t("কিছুই লাগবে না", "Nothing needed")], correctIndex: 0, explanation: t("Server Action-এ তাৎক্ষণিক ক্যাশ এক্সপায়ারের জন্য `updateTag`; আর webhook-এ `revalidateTag('products', 'max')`।", "`updateTag` expires cached entries immediately for read-your-own-writes.") },
      { id: "nx-04-q2", question: t("`\"use cache\"` ফাংশনের ভেতরে সরাসরি `await headers()` কল করলে Next.js কী করে?", "What happens when you call `await headers()` directly inside a `\"use cache\"` function?"), options: [t("সব হেডার গ্লোবালি ক্যাশ হয়", "Caches headers globally"), t("এরর দিয়ে ব্লক করে — ক্রস-ইউজার ক্যাশ পয়জনিং ঠেকাতে!", "Throws an error to prevent accidental cross-user cache leaks"), t("CSS রিসেট হয়", "Resets CSS"), t("স্লো করে কিন্তু চলে", "Runs slowly")], correctIndex: 1, explanation: t("ডাইনামিক রিকোয়েস্ট ভ্যালু বাইরে পড়ে শুধু দরকারি প্যারামিটার পাস করো।", "Dynamic request APIs belong strictly outside shared `\"use cache\"` scopes.") },
      { id: "nx-04-q3", question: t("একটি মাল্টি-টেন্যান্ট অ্যাপে `getSettings()` ফাংশনে `\"use cache\"` দেওয়া হলো কিন্তু `tenantId` আর্গুমেন্ট পাস করা হলো না। কী ভয়াবহ বিপর্যয় ঘটবে?", "A multi-tenant app adds `\"use cache\"` to `getSettings()` without passing `tenantId` as a parameter. What happens?"), options: [t("শুধু ফাস্ট হবে", "Just runs faster"), t("টেন্যান্ট A-র সেটিংস টেন্যান্ট B দেখতে পাবে (Cross-Tenant Cache Leak!)", "Cross-tenant cache poisoning — Tenant B receives Tenant A's cached settings!"), t("CORS এরর", "CORS error"), t("৪০৪ এরর", "404 error")], correctIndex: 1, explanation: t("ক্যাশ-কি আর্গুমেন্ট থেকে তৈরি হয়; তাই `tenantId` অবশ্যই ফাংশন প্যারামিটার হতে হবে।", "Arguments form the cache key—always pass `tenantId` explicitly.") },
      { id: "nx-04-q4", question: t("হোমপেজের ১,০০০ ক্যাশড ইউজার একসাথে হিট করার মুহূর্তে ক্যাশ এক্সপায়ার হলে `stale-while-revalidate` (`'max'`) কী বাঁচায়?", "Why use `revalidateTag(tag, 'max')` (SWR) instead of hard-purging everything on a busy public CMS webhook?"), options: [t("HTML ছোট করে", "Shrinks HTML"), t("DB থান্ডারিং হার্ড/স্ট্যাম্পিড ঠেকায় — পুরোনো পেজ সার্ভ করে ব্যাকগ্রাউন্ডে রিফ্রেশ করে", "Prevents cache stampedes by serving stale data while refreshing asynchronously"), t("HTTPS বন্ধ করে", "Disables TLS"), t("JS মুছে দেয়", "Removes JS")], correctIndex: 1, explanation: t("হাই-ট্রাফিক পেজে SWR থান্ডারিং হার্ড আটকায়।", "SWR keeps tail latency flat during invalidations.") },
    ],
    furtherReading: [REF_NX_CACHE, REF_NX_REVALIDATE],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট শব্দকোষ", "Pre-Flight Glossary"), intro: t("৩টি মূল শব্দ:", "Key terms:"), terms: [{ term: "`\"use cache\"`", meaning: t("Next.js 16-এ ফাংশন বা কম্পোনেন্ট ক্যাশ করার স্পষ্ট ডিরেক্টিভ।", "Explicit opt-in directive enabled by `cacheComponents: true`.") }, { term: "`cacheLife`", meaning: t("কতক্ষণ fresh/stale/expire থাকবে তার প্রোফাইল (`hours`, `days`)।", "Declarative TTL profile for cached components.") }, { term: "`cacheTag` / `updateTag`", meaning: t("ট্যাগ দিয়ে গ্রুপ করে এক কমান্ডে ইনভ্যালিডেট করা।", "Granular tag-based invalidation and read-your-own-writes.") }] },
      naiveExample: { heading: t("Naive Bug: Missing Tenant Argument & Old 1-Arg Revalidate", "Naive Bug: Shared Cache Without Tenant Key"), intro: t("এক কোম্পানির ডেটা অন্য কোম্পানিতে দেখা যাচ্ছে!", "Catastrophic multi-tenant data exposure."), lang: "typescript", code: "export async function getBrandTheme() {\n  \"use cache\";\n  return fetch(\"http://api.internal/theme\").then(r => r.json());\n}", output: "SECURITY INCIDENT: Tenant B sees Tenant A's logo & contact email!", whyItFailed: [t("`tenantId` আর্গুমেন্টে নেই, তাই সব টেন্যান্ট ১টাই ক্যাশ এন্ট্রি শেয়ার করেছে।", "Function arguments determine cache key isolation.")] },
      microSteps: [
        { stepTitle: t("১. `cacheComponents: true`", "1. Enable Cache Components"), explain: t("`next.config.ts`-এ স্পষ্ট ক্যাশিং চালু করো।", "Opt into explicit caching configuration."), lang: "typescript", code: "const nextConfig = { cacheComponents: true };", output: "Explicit caching enabled", breakdown: [t("কোনো লুকানো ক্যাশ নয়", "Predictable cache behavior")] },
        { stepTitle: t("২. Tagged Public Helper", "2. Tag With Tenant Key"), explain: t("সবসময় `tenantId` পাস করো ও `cacheTag(\`catalog-\${tenantId}\`)` দাও।", "Isolate cache keys and tags cleanly."), lang: "typescript", code: "cacheLife('hours'); cacheTag(`catalog-${tenantId}`);", output: "Zero cross-tenant leakage", breakdown: [t("টার্গেটেড পার্জ", "Surgical invalidation")] },
        { stepTitle: t("৩. Invalidate Right", "3. `updateTag` vs `revalidateTag`"), explain: t("Action-এ `updateTag`, webhook-এ `revalidateTag(tag, 'max')`।", "Match API to consistency need."), lang: "typescript", code: "updateTag(`catalog-${tenantId}`);", output: "Fresh UI after mutation", breakdown: [t("সঠিক কনসিসটেন্সি", "Read-your-own-writes")] },
      ],
      traps: [
        { title: t("Trap 1: Caching Random/Current Time", "Frozen `Date.now()` in Cache"), severity: "crash", lang: "typescript", incorrectCode: "export async function Banner() { \"use cache\"; return <p>{new Date().toISOString()}</p>; }", errorOutput: "Shows yesterday's timestamp forever until redeploy!", correctCode: "cacheLife('minutes'); // or render dynamic clock outside 'use cache'", explanation: t("লাইভ ঘড়ি বা কাউন্টার কখনোই লম্বা `cacheLife`-এ রেখো না।", "Match `cacheLife` explicitly to data volatility.") },
        { title: t("Trap 2: Passing Secrets/Cookies Inside Cache", "Cross-User Contamination"), severity: "security", lang: "typescript", incorrectCode: "async function getMe() { \"use cache\"; return cookies(); }", errorOutput: "Build/Runtime error protecting against cross-user leak", correctCode: "// Read cookies() outside cache; keep private session reads uncached", explanation: t("পার-ইউজার প্রাইভেট ডেটা সাধারণত `no-store` রাখো।", "Never mix user cookies inside public cache scopes.") },
        { title: t("Trap 3: Ignoring Tag Prefix Collisions", "Coarse Over-Invalidation"), severity: "perf", lang: "typescript", incorrectCode: "revalidateTag('all', 'max'); // wipes entire site on every typo fix!", errorOutput: "Origin DB spikes 20× on minor edits", correctCode: "revalidateTag(`post-${slug}`, 'max');", explanation: t("ফাইন-গ্রেইন্ড ট্যাগ দিয়ে শুধু বদলানো অংশটাই ইনভ্যালিডেট করো।", "Invalidate narrowly to preserve cache hit ratio.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ প্রোব", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Expectations:"), blocks: [{ title: t("Mid → Staff+", "Depth"), body: t("**Mid:** `updateTag` বনাম `revalidateTag(tag, 'max')`? **Senior:** সেলফ-হোস্টেড মাল্টি-পড Kubernetes-এ ইন-মেমোরি Next.js ক্যাশ কেন কাজ করে না? **Staff+:** Redis/shared `cacheHandler` ছাড়া `revalidateTag` শুধু ১টি পডে কাজ করবে — মাল্টি-রেপ্লিকা কনসিসটেন্সি কীভাবে এনফোর্স করবে?", "Self-hosted multi-replica Next.js MUST configure a shared cache handler (Redis) so tag invalidations propagate across every pod.") }], checklist: [t("মাল্টি-টেন্যান্ট কী আর্গুমেন্টে পাস হয়েছে।", "All keys scoped by tenant/locale."), t("কোনো প্রাইভেট ডেটা শেয়ার্ড ক্যাশে নেই।", "Private reads remain uncached.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Tagged Catalog + Action", "Mini Challenge: Cached Catalog & Refresh"), prompt: t("একটি পাবলিক ক্যাটালগ লিস্ট (`\"use cache\"` + `cacheTag`) ও একটি অ্যাডমিন প্রাইস আপডেট ফাংশন (`updateTag`) বানাও।", "Build a tenant-scoped cached catalog loader paired with an immediate invalidating Server Action and webhook SWR route."), hint: t("২টি ভিন্ন `tenantId` দিয়ে ক্যাশ আইসোলেশন টেস্ট করো।", "Verify updating Tenant A never evicts Tenant B."), lang: "typescript", sampleSolution: "// cacheTag(`catalog-${tenantId}`); updateTag(`catalog-${tenantId}`);", variationTwists: [{ title: t("Webhook Route", "HMAC Secret Check"), prompt: t("`/api/revalidate` রুটে HMAC সিগনেচার যাচাই করো।", "Never expose unauthenticated revalidate endpoints.") }, { title: t("Cache Key", "Locale Twist"), prompt: t("`bn`/`en` ভাষা অনুযায়ী আলাদা ক্যাশ কী দাও।", "Add `locale` parameter.") }] },
      nextBridge: { text: t("এরপর সবচেয়ে গুরুত্বপূর্ণ সিকিউরিটি লেসন: **Server Actions — পাবলিক POST এন্ডপয়েন্ট ফাঁদ, Zod ও `useActionState`**!", "Next: securing `'use server'` actions against direct HTTP POST attacks!"), nextSlug: "nextjs-server-actions-validation-security", nextTitle: t("Server Actions & Security", "Server Actions & Security") },
    },
  },

  // =========================================================================
  // 5. L5–L6: Server Actions, Auth/Authz Trap, Zod & useActionState
  // =========================================================================
  {
    slug: "nextjs-server-actions-validation-security",
    stageId: 9,
    order: 954,
    codeMode: "polyglot-backend",
    title: t(
      "Next.js L5–L6: Server Actions — পাবলিক HTTP POST ফাঁদ, Zod ভ্যালিডেশন ও `useActionState`",
      "Next.js L5–L6: Securing Server Actions, Zod & `useActionState`",
    ),
    shortTitle: t("Server Actions & Security", "Server Actions & Security"),
    summary: t(
      "`'use server'` ফাংশন মানে কোনো গোপন অভ্যন্তরীণ মেথড নয় — এটি একটি **পাবলিক HTTP POST এন্ডপয়েন্ট**! তাই প্রতিটি অ্যাকশনের ভেতরে auth, authz, Zod ভ্যালিডেশন, ও `useActionState` কীভাবে বাধ্যতামূলক।",
      "Treat every `'use server'` function as an internet-reachable HTTP POST endpoint: enforce auth, ownership/RBAC checks, Zod validation, safe error shapes, and `useActionState`.",
    ),
    readMinutes: 23,
    difficulty: "Advanced",
    prerequisites: ["nextjs-caching-use-cache-revalidatetag"],
    whyItMatters: t(
      "হ্যাকাররা বাটন `disabled` করে রাখলেও `curl` দিয়ে সরাসরি Server Action POST কল করতে পারে — টাইপস্ক্রিপ্ট রানটাইমে নেই! Auth/RBAC বাদ দিলে যেকোনো ইউজার অন্যের অর্ডার ডিলিট করতে পারবে!",
      "Hiding a button or typing an argument as `id: string` provides zero security. Anyone can craft direct POST requests to a Server Action with arbitrary payloads.",
    ),
    mentalModel: {
      heading: t("UI বাটন লুকানো মানে ঘরের দরজা খোলা রেখে পর্দা টানা", "Hidden UI Is Not Access Control"),
      paragraphs: [
        t("**প্রতিটি `'use server'` = `POST /endpoint`:** যাকে যে কেউ `curl` দিয়ে ডাকতে পারে (সঠিক CSRF/Action ID-সহ)।", "**Public Endpoint:** Treat every Server Action identically to a public REST controller."),
        t("**৪-ধাপ চেকলিস্ট:** (১) `requireSession()`, (২) `Zod.safeParse()`, (৩) **Ownership/Role** চেক, (৪) ভদ্র এরর রিটার্ন (কখনোই `throw` দিয়ে প্রোডাকশন তথ্য ফাঁস নয়)।", "**Four gates:** Auth → Schema validation → Authorization/ownership → Safe return shape."),
      ],
      analogy: t("রেস্টুরেন্টের কিচেন দরজায় শুধু 'Staff Only' পোস্টার (UI hide) না দিয়ে তালা ও কার্ড-স্ক্যানার (server authz check) লাগাও!", "Check IDs at the vault door, not just at the storefront sign."),
    },
    predictPuzzle: {
      prompt: t("একটি `'use server'` ফাংশন `deleteOrder(orderId: string)` শুধু অ্যাডমিন ড্যাশবোর্ডে ব্যবহৃত হয়, যেখানে `layout.tsx` চেক করে `isAdmin`। সাধারণ ইউজার কি `deleteOrder('ord-99')` কল করতে পারবে?", "Your `'use server'` `deleteOrder(orderId: string)` is imported only on an admin page guarded by `layout.tsx`. Can a normal logged-in user invoke `deleteOrder` directly?"),
      answer: t("**হ্যাঁ, অনায়াসে!** Server Action হলো স্বাধীন পাবলিক POST এন্ডপয়েন্ট — `layout.tsx` এর সাথে ওর কোনো লক নেই! অ্যাকশনের ১ম লাইনেই **`requireRole('admin')`** থাকতে হবে!", "**YES!** Layouts do not gate direct Server Action POST invocations. Always verify authentication and role/ownership inside the action body itself!"),
    },
    visualizerId: "web-owasp",
    visualizerIntro: t("BOLA/IDOR ও মিসিং-অথজ আক্রমণ কীভাবে Server Action-এ ঢোকে তা দেখো।", "Review authorization and input validation defenses against direct POST attacks."),
    codeExample: {
      title: t("Hardened Server Action + Zod + `useActionState`", "Zero-Trust Server Action Skeleton"),
      description: t("অথ, ভ্যালিডেশন, ওউনারশিপ, ও ক্লিন UI স্টেট ফিডব্যাক।", "Safe validation without crashing the ErrorBoundary on user typos."),
      typescript: {
        code: `// app/orders/actions.ts
"use server";
import { z } from "zod";
import { updateTag } from "next/cache";
import { requireSession } from "@/lib/auth-dal"; // marked 'server-only'

const UpdateQtySchema = z.object({
  orderId: z.string().uuid(),
  qty: z.coerce.number().int().min(1).max(50),
});

export type ActionState = { ok: boolean; message: string; fieldErrors?: Record<string, string[]> };

export async function updateOrderQty(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const session = await requireSession(); // 1. Auth
  const parsed = UpdateQtySchema.safeParse({
    orderId: formData.get("orderId"),
    qty: formData.get("qty"),
  }); // 2. Runtime validation
  if (!parsed.success) {
    return { ok: false, message: "Invalid input", fieldErrors: parsed.error.flatten().fieldErrors };
  }
  // 3. Forward to .NET API with user's server-held token so backend enforces ownership (4. Authz)
  const res = await fetch(\`http://api.internal/orders/\${parsed.data.orderId}\`, {
    method: "PATCH",
    headers: { Authorization: \`Bearer \${session.accessToken}\`, "Content-Type": "application/json" },
    body: JSON.stringify({ qty: parsed.data.qty }),
  });
  if (!res.ok) return { ok: false, message: "Could not update order" };
  updateTag(\`orders-\${session.tenantId}\`); // 5. Read-your-own-writes
  return { ok: true, message: "Quantity updated" };
}`,
        note: t("প্রত্যাশিত ভ্যালিডেশন এররে `throw` না করে `{ ok: false, fieldErrors }` রিটার্ন করো — **`useActionState`** সরাসরি ইনলাইন ফর্মে দেখাবে!", "Return expected validation failures as data instead of throwing exceptions."),
        runCmd: "npm run build",
      },
      python: {
        code: "# Matching backend rule: ALWAYS enforce ownership in SQL/EF too!\n# WHERE id = :order_id AND tenant_id = :tenant_id",
        note: t("BFF ও ব্যাকএন্ড API — দুই স্তরেই (Defense in Depth) অথজ যাচাই করো।", "Enforce authorization on both Server Action and downstream API."),
        runCmd: "pytest",
      },
      go: {
        code: "// Return 403/404 when caller does not own the orderId\nif order.OwnerID != caller.UserID { http.Error(w, \"forbidden\", 403); return }",
        note: t("অন্যের ID দিয়ে কল হলেই ৪0৩/৪০৪ দাও।", "Block IDOR/BOLA deterministically at the data owner."),
        runCmd: "go test ./...",
      },
    },
    keyTakeaways: [
      { title: t("`'use server'` = Public POST", "Always Auth + Authz Inside"), detail: t("প্রথম লাইনেই `requireSession()` + role/ownership চেক।", "Never trust client buttons, hidden inputs, or layout checks.") },
      { title: t("Zod `safeParse` > TS Types", "Validate at Runtime"), detail: t("রানটাইমে যেকোনো স্ট্রিং বা নেগেটিভ সংখ্যা আসতে পারে।", "TypeScript evaporates at runtime; Zod protects your edge.") },
      { title: t("Data Returned, Not Thrown", "Pair With `useActionState`"), detail: t("ভুল ইনপুটে `{ ok: false, fieldErrors }` ফেরত দাও।", "Reserve `throw` strictly for unexpected 500 crashes.") },
    ],
    tradeoffColumns: ["Pattern", "Security / UX", "Use Case"],
    tradeoffs: [
      { label: t("Server Action (`useActionState`)", "Server Action"), c: t("ফর্ম প্রগ্রেসিভ ও `updateTag` সহজ", "Seamless forms + `updateTag`"), rust: t("পাবলিক GET/Webhook/বড় ফাইল আপলোডে নয়", "Not for external APIs/webhooks"), csharp: t("UI-driven mutations", "In-app forms") },
      { label: t("Route Handler (`route.ts`)", "Route Handler"), c: t("Webhook, OAuth callback, CORS/REST", "Full HTTP control & status codes"), rust: t("নিজেই CSRF/body parsing হ্যান্ডেল", "Manual wiring"), csharp: t("Webhooks, streams, BFF proxy", "External/BFF endpoints") },
    ],
    quiz: [
      { id: "nx-05-q1", question: t("একটি Server Action `changePrice(id: string, price: number)`-এ `price` TypeScript `number` টাইপ দেওয়া আছে। কেউ `-500` পাঠাতে পারবে?", "A Server Action types `price: number` in TypeScript. Can an attacker send `-500` or `\"hacked\"` directly over HTTP?"), options: [t("না, TypeScript আটকে দেয়", "No, TypeScript blocks it"), t("হ্যাঁ! TypeScript রানটাইমে মুছে যায় — Zod `z.number().positive()` বাধ্যতামূলক!", "YES — TypeScript types are erased at runtime; validate every input with Zod"), t("Next.js অটো-ক্ল্যাম্প করে", "Next.js clamps numbers"), t("শুধু GET-এ সম্ভব", "GET only")], correctIndex: 1, explanation: t("সার্ভার বাউন্ডারিতে রানটাইম ভ্যালিডেশন ছাড়া কখনোই ইনপুট বিশ্বাস করবে না।", "Always enforce runtime schemas on every Server Action.") },
      { id: "nx-05-q2", question: t("কোন ডেটা চেঞ্জের জন্য `price` hidden `<input name='price' value='50' />` Server Action-এ পাঠানো বিপজ্জনক?", "Why is passing item `price` in a hidden form field to a checkout Server Action a critical bug?"), options: [t("CSS ভেঙে যায়", "Breaks CSS"), t("ইউজার DevTools দিয়ে `price` বদলে `0.01` করে ফেলতে পারে — দাম সবসময় সার্ভার/DB থেকে পড়ো!", "Users can tamper hidden inputs to `0.01` — always compute price server-side"), t("স্লো হয়", "Slower form"), t("Zod সাপোর্ট করে না", "Zod rejects it")], correctIndex: 1, explanation: t("ক্লায়েন্ট থেকে শুধু `sku` ও `qty` নাও; দাম, ডিসকাউন্ট ও ট্যাক্স সার্ভারে হিসাব করো।", "Never trust client-supplied totals, roles, or `userId`s.") },
      { id: "nx-05-q3", question: t("বাইরের Stripe Webhook রিসিভ করার জন্য কোনটি ব্যবহার করবে — Server Action নাকি `route.ts`?", "Which endpoint should receive incoming Stripe webhook POST calls?"), options: [t("Server Action", "Server Action"), t("Route Handler (`app/api/webhooks/stripe/route.ts`) + Raw Body HMAC check", "Route Handler with raw body HMAC verification"), t("Client Component", "Client Component"), t("`proxy.ts`", "`proxy.ts`")], correctIndex: 1, explanation: t("Webhook হলো এক্সটার্নাল সিস্টেমের HTTP কল — এর জন্য `route.ts` + raw body সিগনেচার চেক লাগবে।", "Server Actions are coupled to React UI; external webhooks belong in Route Handlers.") },
      { id: "nx-05-q4", question: t("ইউজারের ভ্যালিডেশন এররের (যেমন 'Password too short') জন্য `throw new Error(...)` না করে `{ ok: false, fieldErrors }` রিটার্ন করা কেন ভালো?", "Why return `{ ok: false, fieldErrors }` instead of throwing an error for validation mistakes?"), options: [t("সার্ভার ক্র্যাশ করে", "Avoids server crash"), t("`throw` করলে প্রোডাকশনে মেসেজ মাস্ক হয়ে `error.tsx` পেজ ওপেন হয়ে যায়; রিটার্ন করলে `useActionState` ফর্মেই ক্লিন মেসেজ দেখায়!", "Thrown errors trigger `error.tsx` and mask messages in prod; returned state keeps the form intact"), t("SQL ফাস্ট হয়", "Faster SQL"), t("সিনট্যাক্স রুল", "Syntax rule")], correctIndex: 1, explanation: t("Expected domain/validation errors = return values; unexpected bugs = thrown exceptions.", "Return structured results for expected UX errors.") },
    ],
    furtherReading: [REF_NX_SECURITY, REF_REACT_COMPILER],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট শব্দকোষ", "Pre-Flight Glossary"), intro: t("৩টি মূল শব্দ:", "Key terms:"), terms: [{ term: "BOLA / IDOR", meaning: t("অন্যের ID পাঠিয়ে তার ডেটা দেখা বা মুছে ফেলা।", "Broken Object Level Authorization on unowned IDs.") }, { term: "`useActionState`", meaning: t("Server Action-এর pending/error/success স্টেট ফর্মে দেখানোর React হুক।", "React hook binding form actions to inline state.") }, { term: "DAL (Data Access Layer)", meaning: t("auth চেক ও DTO প্রোজেকশন করা একক সার্ভার লেয়ার।", "Centralized server-only gateway guarding all data reads/writes.") }] },
      naiveExample: { heading: t("Naive Bug: Unchecked Hidden `userId` & `price`", "Naive Bug: Tamperable Checkout Action"), intro: t("`price: 0.01` পাঠালেই ফ্রি অর্ডার হয়ে যায়!", "DevTools edits steal inventory instantly."), lang: "typescript", code: "'use server';\nexport async function checkout(fd: FormData) {\n  const price = Number(fd.get('price')); // TRUSTED CLIENT PRICE!\n  const userId = String(fd.get('userId')); // SPOOFABLE!\n  await createOrder(userId, price);\n}", output: "SECURITY P0: attacker buys $999 laptop for $0.01 as admin!", whyItFailed: [t("কোনো session auth নেই, আর `userId`/`price` ব্রাউজার থেকে নেওয়া হয়েছে।", "Server blindly trusted client-supplied identity and price.")] },
      microSteps: [
        { stepTitle: t("১. `requireSession()`", "1. Verify Session Inside Action"), explain: t("সার্ভার সেশন থেকে `userId` ও `tenantId` বের করো।", "Derive identity strictly from server-verified cookies."), lang: "typescript", code: "const session = await requireSession();", output: "Unauthenticated calls rejected", breakdown: [t("জিরো client userId spoof", "Trusted identity")] },
        { stepTitle: t("২. Zod `safeParse`", "2. Validate Schema"), explain: t("শুধু `sku` ও `qty` নাও — বাউন্ডারি চেক করে।", "Reject negative/huge/malformed inputs."), lang: "typescript", code: "const parsed = OrderSchema.safeParse(raw);", output: "Typed clean DTO", breakdown: [t("রানটাইম সুরক্ষা", "Strict bounds")] },
        { stepTitle: t("৩. Inline `useActionState`", "3. Progressive Form UX"), explain: t("ভ্যালিডেশন এরর রিটার্ন করে `useActionState`-এ দেখাও।", "Display per-field feedback without losing typed values."), lang: "typescript", code: "const [state, action, pending] = useActionState(updateOrderQty, init);", output: "Pending spinner + inline errors", breakdown: [t("স্মুথ UX", "No error boundary takeover")] },
      ],
      traps: [
        { title: t("Trap 1: Sequential Action Serialization Bottleneck", "Slow Parallel Actions?"), severity: "perf", lang: "typescript", incorrectCode: "// Polling live status every 2s via Server Action!", errorOutput: "Queues user clicks behind background polls!", correctCode: "// Use Route Handler GET / SSE for polling; keep Actions for user mutations", explanation: t("Next.js ক্লায়েন্টে Server Action গুলো **একটা একটা সিরিয়ালি** ডিসপ্যাচ করে — পোলিংয়ে ব্যবহার করবে না!", "Server Actions queue sequentially per client; never use them for background reads/polling.") },
        { title: t("Trap 2: Returning Raw Exceptions", "Leaking SQL Errors"), severity: "security", lang: "typescript", incorrectCode: "catch (err: any) { return { ok: false, message: err.message }; }", errorOutput: "Exposes Postgres table/constraint names to attacker!", correctCode: "catch (err) { log.error(err); return { ok: false, message: 'Request failed' }; }", explanation: t("অজানা এরর লগে লেখো, ইউজারকে জেনেরিক বার্তা দাও।", "Never reflect raw backend exceptions to the UI.") },
        { title: t("Trap 3: Missing Re-Check After `await`", "Closure Capturing Secrets"), severity: "security", lang: "typescript", incorrectCode: "const secret = process.env.STRIPE_KEY;\nasync function pay() { 'use server'; /* Next encrypts closure — avoid! */ }", errorOutput: "Risky inline closure captures increase attack surface", correctCode: "// Keep Server Actions top-level in actions.ts, read env inside", explanation: t("`actions.ts` ফাইলে টপ-লেভেল অ্যাকশন রাখলে সিক্রেট ক্লোজার-ক্যাপচার ঝুঁকি শূন্য থাকে।", "Prefer dedicated top-level `'use server'` modules.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ প্রোব", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Expectations:"), blocks: [{ title: t("Mid → Staff+", "Depth"), body: t("**Mid:** `useActionState` ও Zod `safeParse`? **Senior:** পোলিংয়ের জন্য Server Action নয় কেন (serial queue)? **Staff+:** মাল্টি-পড Kubernetes-এ রোলিং ডিপ্লয়ের সময় `NEXT_SERVER_ACTIONS_ENCRYPTION_KEY` শেয়ার না করলে ইউজারদের কী এরর হয়?", "Pin a shared `NEXT_SERVER_ACTIONS_ENCRYPTION_KEY` across pods so rolling deploys don't break in-flight encrypted action references.") }], checklist: [t("সব অ্যাকশনে auth + Zod + authz আছে।", "All 3 gates present in every action."), t("পোলিংয়ে Route Handler ব্যবহৃত হয়েছে।", "Zero polling via Server Actions.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Hardened Order Action", "Mini Challenge: Zero-Trust Form"), prompt: t("`updateOrderQty` Action + Zod + `useActionState` বানাও যাতে `qty = -5` দিলে ফর্ম রিসেট না হয়ে ইনলাইন এরর দেখায়।", "Build a progressive quantity editor returning structured `fieldErrors` on invalid input and calling `updateTag` on success."), hint: t("হ্যান্ডলারে `pending` দিয়ে সাবমিট বাটন ডিসেবল করো।", "Use the 3rd tuple item `pending` from `useActionState`."), lang: "typescript", sampleSolution: "// disabled={pending} + state.fieldErrors?.qty?.[0]", variationTwists: [{ title: t("Admin Gate", "Role Check"), prompt: t("`role !== 'admin'` হলে 403 এরর স্টেট দেখাও।", "Simulate unauthorized POST.") }, { title: t("Idempotency", "Double Submit"), prompt: t("হিডেন `idempotencyKey` দিয়ে ডাবল ক্লিক ঠেকাও।", "Prevent duplicate writes.") }] },
      nextBridge: { text: t("এবার আসল ফুল-স্ট্যাক ইন্টিগ্রেশন: **`proxy.ts`, Next.js Native BFF ও .NET Core Modular Monolith**!", "Next: `proxy.ts` (replacing `middleware.ts`), CSP nonces, and integrating Next.js directly with ASP.NET Core!"), nextSlug: "nextjs-proxy-bff-dotnet-integration", nextTitle: t("proxy.ts & .NET BFF", "proxy.ts & .NET BFF") },
    },
  },

  // =========================================================================
  // 6. L6–L7: proxy.ts, CSP Nonces & Next.js Native BFF for .NET Core
  // =========================================================================
  {
    slug: "nextjs-proxy-bff-dotnet-integration",
    stageId: 9,
    order: 955,
    codeMode: "polyglot-backend",
    title: t(
      "Next.js L6–L7: `proxy.ts`, CSP Nonces ও ASP.NET Core Modular Monolith Native BFF",
      "Next.js L6–L7: `proxy.ts` & Native BFF Integration with .NET Modular Monolith",
    ),
    shortTitle: t("proxy.ts & .NET BFF", "proxy.ts & .NET BFF"),
    summary: t(
      "Next.js 16-এর নতুন **`proxy.ts`** কনভেনশন (`middleware.ts`-এর প্রতিস্থাপন), হেডার/নন্স CSP ইনজেকশন, কেন `proxy.ts`-এ ভারী DB বা `use cache` চলে না, এবং Next.js-কে ASP.NET Core-এর নিজস্ব BFF বানানো।",
      "Use Next.js 16 `proxy.ts` cleanly for redirects, CSP nonces, and tracing headers—never as your sole auth system—and run Next.js as a native `HttpOnly`-cookie BFF in front of ASP.NET Core.",
    ),
    readMinutes: 25,
    difficulty: "Advanced",
    prerequisites: ["nextjs-server-actions-validation-security"],
    whyItMatters: t(
      "পুরোনো টিউটোরিয়াল এখনও `middleware.ts`-এ DB কল ও পুরো auth বসাতে বলে — এতে লেটেন্সি বেড়ে যায়, আর রাউট ম্যাচার সামান্য বদলালেই পুরো অ্যাডমিন প্যানেল ওপেন হয়ে যায়!",
      "Treating `proxy.ts` as a heavy auth firewall slows every asset request and leaves bypass gaps whenever route matchers drift.",
    ),
    mentalModel: {
      heading: t("রিসেপশন ডেস্ক (`proxy.ts`) বনাম ভল্টের তালা (DAL & .NET API)", "Lobby Reception vs Vault Lock"),
      paragraphs: [
        t("**`proxy.ts` (Fast & Thin):** শুধু URL redirect, `x-request-id` যোগ, আর CSP `nonce` বানানো। **কোনো `use cache`, `use server` বা ভারী DB কল এখানে কাজ করে না/উচিত নয়!**", "**`proxy.ts`:** Lightweight pre-route hook for rewrites, redirects, CSP nonces, and correlation IDs—not heavy data fetching."),
        t("**Next.js Native BFF:** ব্রাউজার কখনোই .NET Bearer টোকেন দেখে না; Next.js সার্ভার `HttpOnly` কুকি পড়ে ভেতরে `Authorization: Bearer ...` বসিয়ে .NET মডিউল কল করে!", "**Zero-Token Browser:** Next.js Route Handlers & Server Components exchange tokens privately against `Identity` and call `Catalog`/`Ordering`/`Billing`."),
      ],
      analogy: t("রিসেপশনিস্ট দ্রুত পাস দেখে সঠিক ফ্লোরে পাঠায় (`proxy.ts`), কিন্তু আসল ফাইল খোলার আগে অফিসার আবার আইডি যাচাই করে (DAL + .NET API)!", "Reception routes you fast; the office verifies permissions before unlocking files."),
    },
    predictPuzzle: {
      prompt: t("একটি `proxy.ts` ফাইলে `if (path.startsWith('/admin') && !hasCookie) redirect('/login')` লেখা আছে, কিন্তু `/api/admin/export` ম্যাচারে বাদ পড়ে গেছে এবং হ্যান্ডলারে auth চেক নেই। কী ঘটবে?", "Your `proxy.ts` guards `/admin`, but `/api/admin/export` was excluded from `config.matcher` and has no internal auth check. What happens?"),
      answer: t("যে কেউ লগইন ছাড়াই `curl https://app/api/admin/export` করে সব ডেটা **ডাউনলোড** করে নেবে! **`proxy.ts` শুধু অপটিমিস্টিক রাউটিং** — আসল auth প্রতিটি DAL/API/Action-এ বাধ্যতামূলক!", "**Complete data breach!** Never rely on `proxy.ts` matchers as your security boundary. Always enforce auth inside every Route Handler, Action, and downstream .NET endpoint!"),
    },
    visualizerId: "zero-trust",
    visualizerIntro: t("ব্রাউজার → Next.js `proxy.ts` / BFF → .NET Modular Monolith ট্রাস্ট বাউন্ডারি দেখো।", "Trace token isolation from browser cookies through Next.js BFF to .NET modules."),
    codeExample: {
      title: t("Next.js 16 `proxy.ts` (CSP Nonce + Trace ID) & BFF Route", "`proxy.ts` + Safe .NET BFF Proxy Handler"),
      description: t("থিন `proxy.ts` কনভেনশন ও স্ট্রিমড `.NET` API প্রক্সি।", "Zero token exposure to browser JS and end-to-end correlation ID."),
      typescript: {
        code: `// proxy.ts (Next.js 16 convention replacing middleware.ts)
import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const requestId = request.headers.get("x-request-id") ?? crypto.randomUUID();
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const csp = \`default-src 'self'; script-src 'self' 'nonce-\${nonce}' 'strict-dynamic';\`;

  const reqHeaders = new Headers(request.headers);
  reqHeaders.set("x-request-id", requestId);
  reqHeaders.set("x-nonce", nonce);

  const res = NextResponse.next({ request: { headers: reqHeaders } });
  res.headers.set("Content-Security-Policy", csp);
  res.headers.set("x-request-id", requestId);
  return res;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};`,
        note: t("`matcher` দিয়ে স্ট্যাটিক ইমেজ/JS স্কিপ রাখো, নাহলে প্রতি আইকনেও `proxy.ts` চলবে — আর মনে রেখো `proxy.ts`-এ `use cache` / `use server` কোনো কাজ করে না!", "Exclude static assets from `matcher`, and never treat `proxy.ts` as your sole auth check."),
        runCmd: "npm run build",
      },
      python: {
        code: "# Matching BFF header propagation:\n# Forward x-request-id to downstream API so OTel traces link seamlessly!",
        note: t("ব্রাউজার → BFF → .NET — এক `traceId` রাখলে ডিবাগিং পানির মতো সহজ।", "Propagate correlation IDs end-to-end."),
        runCmd: "python3 -c \"print('trace ok')\"",
      },
      go: {
        code: "// Go equivalent reverse-proxy note:\n// Strip incoming spoofed Authorization header from browser before injecting server token!",
        note: t("ব্রাউজার থেকে আসা সন্দেহজনক `X-User-Id` হেডার প্রক্সি লেয়ারেই **strip** করো!", "Always strip untrusted identity headers at the gateway."),
        runCmd: "go test ./...",
      },
    },
    keyTakeaways: [
      { title: t("`proxy.ts` > লিগ্যাসি `middleware.ts`", "Thin `proxy.ts` Hook"), detail: t("Redirects, rewrites, CSP nonces ও `x-request-id`-এ সীমাবদ্ধ রাখো।", "No heavy DB calls; `use cache` / `use server` don't work here.") },
      { title: t("Optimistic Cookie ≠ Verified Session", "Verify in DAL & .NET"), detail: t("কুকির নাম থাকা মানেই ভ্যালিড JWT নয় — সার্ভারে সিগনেচার যাচাই করো।", "Always validate session integrity inside protected handlers and .NET.") },
      { title: t("Next.js = Zero-Token BFF", "Cookie In, Bearer Internal"), detail: t("কুকি → Next.js সার্ভার → .NET `Authorization: Bearer` — XSS-এ টোকেন নিরাপদ!", "Tokens never touch browser JavaScript.") },
    ],
    tradeoffColumns: ["Layer", "Responsibility", "Never Put Here"],
    tradeoffs: [
      { label: t("`proxy.ts`", "`proxy.ts`"), c: t("Redirects, CSP nonce, `x-request-id`", "Fast edge-adjacent routing"), rust: t("DB queries, sole authz gate", "No `use cache` or heavy ORM"), csharp: t("Routing & headers", "Pre-route framing") },
      { label: t("BFF Route / DAL", "BFF Route / DAL"), c: t("Session verify, token swap, DTO map", "Zero-trust server boundary"), rust: t("Unvalidated forwarding", "Always strip spoofed headers"), csharp: t("Next.js ↔ .NET Core", "Auth & aggregation") },
    ],
    quiz: [
      { id: "nx-06-q1", question: t("`proxy.ts`-এর ভেতরে `\"use cache\"` বা `\"use server\"` লিখলে কী হয়?", "What happens if you place `\"use cache\"` or `\"use server\"` inside `proxy.ts`?"), options: [t("সুপার-ফাস্ট ক্যাশ হয়", "Ultra-fast caching"), t("কোনো প্রভাব পড়ে না — ডিরেক্টিভ ট্রান্সফর্ম `proxy.ts`-এ চলে না", "No effect — directive transforms do not run inside `proxy.ts`"), t("DB অটো কানেক্ট হয়", "Auto DB connect"), t("TLS চালু হয়", "Enables TLS")], correctIndex: 1, explanation: t("ক্যাশিং ও অ্যাকশন সবসময় RSC/DAL/actions ফাইলে রাখো।", "Keep `proxy.ts` strictly thin for headers, nonces, and routing.") },
      { id: "nx-06-q2", question: t("একটি BFF প্রক্সি ব্রাউজার থেকে আসা রিকোয়েস্টে `X-Tenant-Id` হেডার সরাসরি .NET সার্ভিসে ফরওয়ার্ড করে দিচ্ছে। কী ঝুঁকি?", "A Next.js BFF forwards the browser's incoming `X-Tenant-Id` header verbatim to the .NET API. What is the risk?"), options: [t("কোনো ঝুঁকি নেই", "Zero risk"), t("অ্যাটাকার নিজের হেডারে অন্য কোম্পানির `X-Tenant-Id` পাঠিয়ে ডেটা চুরি করতে পারবে (Header Spoofing)!", "Spoofable tenant header lets attackers read another company's data"), t("CSS লোড হবে না", "CSS breaks"), t("JSON এরর", "JSON error")], correctIndex: 1, explanation: t("সবসময় অবিশ্বস্ত ইনকামিং আইডেন্টিটি হেডার strip করে ভেরিফায়েড সেশন থেকে নতুন করে সেট করো।", "Strip untrusted identity headers and derive `tenantId` strictly from the verified session.") },
      { id: "nx-06-q3", question: t("`proxy.ts` ম্যাচারে `_next/static` বাদ না দিলে কী ক্ষতি হয়?", "What happens if `config.matcher` forgets to exclude `/_next/static` and images?"), options: [t("কোনো ক্ষতি নেই", "No impact"), t("প্রতিটি CSS/JS/ইমেজ ফাইলেও `proxy.ts` রান হয়ে অযথা CPU ও ল্যাটেন্সি বাড়ায় (এবং nonce ভাঙতে পারে!)", "Adds latency & compute cost on every static asset request"), t("DB মুছে যায়", "Drops DB"), t("HTML মুছে যায়", "Deletes HTML")], correctIndex: 1, explanation: t("সবসময় static assets, `_next/image`, ও favicon বাদ দিয়ে ম্যাচার লেখো।", "Keep static assets outside proxy execution.") },
      { id: "nx-06-q4", question: t("CSP `nonce` বসানো `proxy.ts` দিয়ে প্রোডাকশনে একটি ইনলাইন `<script>` যোগ করার পরও ব্লক হচ্ছে না — কী ভুল হতে পারে?", "Your `proxy.ts` generates a CSP nonce per request, yet your page renders statically at build time. What breaks?"), options: [t("কিছুই না", "Nothing"), t("স্ট্যাটিক পেজে বিল্ড-টাইম HTML থাকায় প্রতি রিকোয়েস্টে নতুন nonce মেলে না — nonce-based CSP-তে ডাইনামিক রেন্ডারিং লাগে!", "Static HTML cannot carry a fresh per-request nonce — scripts break or require dynamic rendering"), t("CSS কালার বদলায়", "Color shift"), t("Node বন্ধ হয়", "Node exits")], correctIndex: 1, explanation: t("Per-request nonce ব্যবহার করলে সংশ্লিষ্ট পেজ ডাইনামিক হতে হয়।", "Pair per-request CSP nonces with dynamic rendering.") },
    ],
    furtherReading: [REF_NX_PROXY, REF_NX_SECURITY],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট শব্দকোষ", "Pre-Flight Glossary"), intro: t("৩টি মূল শব্দ:", "Key terms:"), terms: [{ term: "`proxy.ts`", meaning: t("Next.js 16-এর নতুন রিকোয়েস্ট ইন্টারসেপ্টর ফাইল (আগের `middleware.ts`)।", "Official pre-request hook replacing `middleware.ts`.") }, { term: "CSP Nonce", meaning: t("প্রতি রিকোয়েস্টে তৈরি এককালীন টোকেন যা শুধু বৈধ `<script>` চালাতে দেয়।", "One-time cryptographic token hardening against XSS.") }, { term: "Header Stripping", meaning: t("ব্রাউজার থেকে আসা নকল `X-User-Id`/`X-Tenant-Id` মুছে ফেলা।", "Preventing identity spoofing at BFF boundaries.") }] },
      naiveExample: { heading: t("Naive Bug: Forwarding Browser Identity Headers", "Naive Bug: Trusting Incoming `X-User-Id`"), intro: t("`curl -H 'X-User-Id: admin'` দিলেই অ্যাডমিন অ্যাক্সেস!", "Instant privilege escalation via spoofed header."), lang: "typescript", code: "// BFF route blindly forwarding all request headers!\nreturn fetch(dotnetUrl, { headers: req.headers });", output: "CRITICAL: spoofed X-Tenant-Id bypasses tenant isolation!", whyItFailed: [t("ইনকামিং ব্রাউজার হেডার কখনোই বিশ্বস্ত নয় — শুধু কুকি থেকে সার্ভার ভেরিফাই করা টোকেন পাঠাবে।", "Blindly cloning request headers forwards attacker-controlled claims.")] },
      microSteps: [
        { stepTitle: t("১. `proxy.ts` + Matcher", "1. Thin `proxy.ts`"), explain: t("স্ট্যাটিক ফাইল বাদ দিয়ে `x-request-id` ও CSP `nonce` সেট করো।", "Set tracing and CSP headers cleanly."), lang: "typescript", code: "res.headers.set('x-request-id', requestId);", output: "Low-overhead edge hook", breakdown: [t("কোনো DB কল নয়", "Zero blocking I/O")] },
        { stepTitle: t("২. Allowlist Proxy Headers", "2. Strip & Rebuild Headers"), explain: t("শুধু প্রয়োজনীয় হেডার + সার্ভার-ভেরিফায়েড Bearer টোকেন .NET-এ পাঠাও।", "Never clone raw browser headers to internal APIs."), lang: "typescript", code: "headers: { Authorization: `Bearer ${token}`, 'x-request-id': reqId }", output: "Zero header spoofing", breakdown: [t("জিরো-ট্রাস্ট BFF", "Hardened gateway")] },
        { stepTitle: t("৩. Handle RFC 9457", "3. Forward ProblemDetails"), explain: t(".NET এরর স্ট্যাটাস ও নিরাপদ JSON ফ্রন্টএন্ডে রিটার্ন করো।", "Keep structured error contract intact."), lang: "typescript", code: "return NextResponse.json(problem, { status: upstream.status });", output: "Consistent error handling", breakdown: [t("ক্লিন UI ম্যাপিং", "Safe traceId surfaced")] },
      ],
      traps: [
        { title: t("Trap 1: Heavy Auth/DB in `proxy.ts`", "Slow Every Route"), severity: "perf", lang: "typescript", incorrectCode: "export async function proxy(req) { await db.user.findUnique(...); }", errorOutput: "Adds +80ms to every single page transition!", correctCode: "// Keep proxy.ts stateless; verify session inside DAL / API routes", explanation: t("সবার আগে দ্রুত রুট রেজল্যুশন; ডেটাবেস যাচাই হবে DAL-এ।", "Avoid DB round-trips inside `proxy.ts`.") },
        { title: t("Trap 2: Cookie Without `HttpOnly; Secure; SameSite`", "Weak Session Cookie"), severity: "security", lang: "typescript", incorrectCode: "res.cookies.set('sid', value);", errorOutput: "Cookie readable by JS (XSS) & sent over plain HTTP!", correctCode: "res.cookies.set('sid', value, { httpOnly: true, secure: true, sameSite: 'lax', path: '/' });", explanation: t("সব সেশন কুকিতে ৪টি ফ্ল্যাগই আবশ্যক।", "Always enforce all cookie security flags.") },
        { title: t("Trap 3: SSRF via Unvalidated Proxy Path", "Open Reverse Proxy"), severity: "security", lang: "typescript", incorrectCode: "return fetch(`http://${req.nextUrl.searchParams.get('host')}/api`);", errorOutput: "Attacker probes internal cloud metadata `169.254.169.254`!", correctCode: "// Always proxy strictly to fixed env DOTNET_API_BASE_URL + allowlisted path", explanation: t("কখনোই ক্লায়েন্ট প্যারামিটার দিয়ে আপস্ট্রিম হোস্ট নেম তৈরি করবে না।", "Pin upstream origins strictly via server environment config.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ প্রোব", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Expectations:"), blocks: [{ title: t("Mid → Staff+", "Depth"), body: t("**Mid:** `middleware.ts` → `proxy.ts` কেন বদলাল? **Senior:** Next.js BFF দিয়ে স্ট্রিমিং বা SSE ফরওয়ার্ড করার সময় কোন হেডার (`Content-Encoding`/`Transfer-Encoding`) সমস্যা করে? **Staff+:** একই .NET Core Modular Monolith-এর সামনে **Angular + YARP BFF** আর **Next.js Native BFF** দুটোই চললে টোকেন কন্ট্রাক্ট ও CSRF নীতি কীভাবে ইউনিফাই করবে?", "Both frontends share one Identity cookie/token contract, one RFC 9457 schema, and one W3C `traceparent` tracing pipeline.") }], checklist: [t("কোনো `Authorization` বা `X-Tenant-Id` ব্রাউজার থেকে blind forward হয়নি।", "Headers stripped & rebuilt."), t("কুকিতে `HttpOnly`, `Secure`, `SameSite=Lax` আছে।", "Hardened session cookies.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Safe BFF Proxy Route", "Mini Challenge: `.NET` Proxy Handler"), prompt: t("একটি `app/api/orders/route.ts` লেখো যা `HttpOnly` কুকি পড়ে, `x-request-id` ফরওয়ার্ড করে, অজানা হেডার strip করে এবং `.NET` `ProblemDetails` নিরাপদে রিটার্ন করে।", "Implement a hardened GET/POST BFF route handler pinning `DOTNET_API_BASE_URL`, stripping untrusted headers, and forwarding `x-request-id`."), hint: t("`req.headers.get('origin')` যাচাই করে POST CSRF আটকাও।", "Validate Origin header on mutations."), lang: "typescript", sampleSolution: "// Verify Origin -> read HttpOnly cookie -> rebuild clean headers -> fetch pinned base URL", variationTwists: [{ title: t("Upstream Timeout", "AbortSignal Timeout"), prompt: t("`AbortSignal.timeout(5000)` দিয়ে ৫s-এ 504 দাও।", "Prevent hung backend sockets.") }, { title: t("Stream Body", "Pass-Through"), prompt: t("ডাউনলোড স্ট্রিম মেমোরিতে বাফার না করে ফরওয়ার্ড করো।", "Stream `upstream.body` directly.") }] },
      nextBridge: { text: t("শেষ ধাপ: **Turbopack, React Compiler, Core Web Vitals ও Hydration War-Room**!", "Next: Turbopack builds, React Compiler, CWV tuning, and production debugging!"), nextSlug: "nextjs-testing-turbopack-cwv-warroom", nextTitle: t("Turbopack, CWV & War-Room", "Turbopack, CWV & War-Room") },
    },
  },

  // =========================================================================
  // 7. L8–L9+: Turbopack, React Compiler, CWV & Hydration War-Room
  // =========================================================================
  {
    slug: "nextjs-testing-turbopack-cwv-warroom",
    stageId: 9,
    order: 956,
    codeMode: "polyglot-backend",
    title: t(
      "Next.js L8–L9+: Turbopack, React Compiler, Core Web Vitals (`LCP`/`INP`/`CLS`) ও War-Room",
      "Next.js L8–L9+: Turbopack, React Compiler, CWV & Production War-Room",
    ),
    shortTitle: t("Turbopack, CWV & War-Room", "Turbopack, CWV & War-Room"),
    summary: t(
      "Turbopack ফাস্ট ডেভ/বিল্ড, React Compiler অটো-মেমোয়াইজেশন, `next/image` ও `next/font` দিয়ে `LCP`/`CLS` ফিক্স, Playwright E2E, আর প্রোডাকশনে 413/Hydration/Memory লিক ওয়ার-রুম।",
      "Keep Next.js lightning fast in production: Turbopack & React Compiler tuning, fixing real `LCP`/`INP`/`CLS` regressions, Playwright E2E across BFF cookies, and triaging hydration/memory incidents.",
    ),
    readMinutes: 23,
    difficulty: "Advanced",
    prerequisites: ["nextjs-proxy-bff-dotnet-integration"],
    whyItMatters: t(
      "অনেক টিমে ডেভেলপমেন্টে সব ফাস্ট মনে হয় — কিন্তু প্রোডাকশনে ইমেজ `unoptimized`, হিরোতে `priority` নেই, আর Client মেমোরি ও CLS শিফট SEO এবং কনভার্সন দুটোই ফেলে দেয়!",
      "Unmeasured Next.js apps quietly regress LCP, INP, and memory footprint until organic traffic drops or containers OOM-kill.",
    ),
    mentalModel: {
      heading: t("৩টি CWV পিলার: কত দ্রুত দেখা যায় (`LCP`), কত দ্রুত সাড়া দেয় (`INP`), নড়ে না তো (`CLS`)", "The Three Web Vital Signals"),
      paragraphs: [
        t("**LCP (≤2.5s):** হিরো ইমেজে `priority` + `sizes` + `next/font` দিয়ে প্রথম পেইন্ট দ্রুত করো।", "**LCP:** Preload hero media, avoid client-side waterfalls, serve right-sized images."),
        t("**INP (≤200ms):** ভারী ক্লায়েন্ট JS কমিয়ে React Compiler ও ছোট leaf আইল্যান্ড রাখো।", "**INP:** Break up long main-thread tasks and stop unneeded full-tree re-renders."),
        t("**CLS (≤0.1):** প্রতিটি ইমেজ, অ্যাড, ও স্কেলেটনে নির্দিষ্ট `width`/`height` বা `aspect-ratio` রাখো।", "**CLS:** Reserve explicit dimensions before dynamic content arrives."),
      ],
      analogy: t("দোকানের দরজা খুলতেই প্রধান ডিসপ্লে রেডি (`LCP`), বাটনে চাপলেই সাড়া (`INP`), আর তাকগুলো জায়গা থেকে নড়ে না (`CLS`)!", "Fast display, instant response, zero shifting shelves."),
    },
    predictPuzzle: {
      prompt: t("একটি `app/products/[id]/page.tsx`-এ সব `next/image` ব্যবহার করেছ, কিন্তু Lighthouse-এ হিরো ইমেজের LCP **৪.২ সেকেন্ড** দেখাচ্ছে (যদিও ইমেজ মাত্র 90KB)! সবচেয়ে সাধারণ ২টি কারণ কী?", "A 90KB hero image using `next/image` still reports a **4.2s LCP** in Lighthouse. What are the two most likely culprits?"),
      answer: t("১) **`priority` / `preload` দেওয়া হয়নি** — ফলে ব্রাউজার ওটিকে **lazy-load** ভেবে JS পার্সের পর ডাউনলোড শুরু করেছে! ২) সঠিক **`sizes`** না দেওয়ায় ৪K ডেস্কটপ ইমেজ মোবাইলে ডাউনলোড হচ্ছে!", "Missing **`priority`** (causing accidental lazy-loading on the LCP element!) and missing **`sizes`** (sending oversized desktop assets to mobile viewports)."),
    },
    visualizerId: "big-o",
    visualizerIntro: t("লোড ও ক্লায়েন্ট বান্ডেল বৃদ্ধির সাথে লেটেন্সি ও মেইন-থ্রেড কাজ কীভাবে বাড়ে দেখো।", "Correlate payload growth and render complexity with p95 interaction latency."),
    codeExample: {
      title: t("CWV-Ready Hero + Playwright E2E Cookie Smoke", "LCP-Tuned Image & Real BFF Smoke Test"),
      description: t("হিরো `priority` + `sizes` ও `next/image` অটো-রিজার্ভড আসপেক্ট।", "Zero CLS, eager hero paint, and reproducible Playwright verification."),
      typescript: {
        code: `import Image from "next/image";

export function ProductHero({ src, alt }: { src: string; alt: string }) {
  return (
    <figure className="relative aspect-[16/9] w-full max-w-3xl overflow-hidden rounded-xl">
      <Image
        src={src}
        alt={alt}
        fill
        priority
        sizes="(max-width: 768px) 100vw, 768px"
        className="object-cover"
      />
    </figure>
  );
}

// Playwright smoke test (tests/e2e/checkout.spec.ts):
// 1. Login -> verify HttpOnly cookie set (invisible to document.cookie!)
// 2. Mutate quantity -> hard reload -> assert updated qty persisted from .NET API`,
        note: t("`document.cookie`-তে সেশন কুকি **দেখা না যাওয়াই** প্রমাণ করে `HttpOnly` ঠিকমতো কাজ করছে!", "Assert in Playwright that `document.cookie` does NOT expose the session cookie."),
        runCmd: "npx playwright test",
      },
      python: {
        code: "# Matching backend perf note:\n# Emit Server-Timing header from .NET/BFF to split DB vs render latency!",
        note: t("`Server-Timing` হেডার দিয়ে DevTools-েই কোন মডিউল ধীর বোঝা যায়।", "Measure upstream latency right inside DevTools Network tab."),
        runCmd: "python3 -c \"print('cwv ok')\"",
      },
      go: {
        code: "// Graceful container shutdown: handle SIGTERM & keep /health lightweight",
        note: t("Next.js সেলফ-হোস্টেড কন্টেইনারে `output: 'standalone'` দিয়ে ইমেজ সাইজ ৫× কমাও।", "Enable `output: 'standalone'` for lean Docker images."),
        runCmd: "go test ./...",
      },
    },
    keyTakeaways: [
      { title: t("হিরো ইমেজে `priority` + `sizes`", "Fix LCP in 2 Props"), detail: t("কখনোই LCP ইমেজকে lazy-load হতে দেবে না।", "Explicit `sizes` avoids shipping 4K files to phones.") },
      { title: t("`output: 'standalone'` Docker-এ", "Lean Production Images"), detail: t("Kubernetes/Azure কন্টেইনার ইমেজ অনেক ছোট ও দ্রুত স্টার্ট হয়।", "Bundles only traced runtime dependencies.") },
      { title: t("Playwright + `HttpOnly` Check", "Real Auth Verification"), detail: t("মক নয় — আসল কুকি, রিলোড, ও CSRF ব্লক যাচাই করো।", "Verify both happy path and cross-origin denial.") },
    ],
    tradeoffColumns: ["Optimization", "Win", "Gotcha"],
    tradeoffs: [
      { label: t("React Compiler", "React Compiler"), c: t("স্বয়ংক্রিয় memoization (কম re-render)", "Auto-memoizes components/hooks"), rust: t("ইমপিওর রেন্ডার বাগ (mutating props) ধরে ফেলে", "Requires pure Rules of React"), csharp: t("Data-rich interactive dashboards", "INP-sensitive UIs") },
      { label: t("`output: 'standalone'`", "`output: 'standalone'`"), c: t("ছোট Docker ইমেজ ও দ্রুত স্কেল", "Tiny self-hosted containers"), rust: t("`public/` ও `.next/static/` আলাদা কপি করতে হয়", "Copy static assets explicitly"), csharp: t("Docker / K8s / Azure Container Apps", "Self-hosted prod") },
    ],
    quiz: [
      { id: "nx-07-q1", question: t("`next.config.ts`-এ `output: 'standalone'` ব্যবহার করে Docker ইমেজ বানানোর পর সাইটে কোনো CSS বা ইমেজ লোড হচ্ছে না (404)! কেন?", "After enabling `output: 'standalone'` in Docker, HTML renders but CSS/JS under `/_next/static` returns 404. Why?"), options: [t("Turbopack বাগ", "Turbopack bug"), t("Standalone বিল্ডে `public/` এবং `.next/static/` আলাদাভাবে Dockerfile-এ কপি করতে হয় (বা CDN-এ দিতে হয়)", "Standalone output excludes `public/` and `.next/static/` — copy them explicitly in the Dockerfile"), t("HTTPS বন্ধ", "TLS off"), t("Node পুরোনো", "Old Node version")], correctIndex: 1, explanation: t("Production Dockerfile-এ `COPY --from=builder /app/.next/static ./.next/static` ও `public/` দিতেই হবে।", "Always copy `.next/static` and `public` (or serve via CDN)."), },
      { id: "nx-07-q2", question: t("একটি `next/image` হিরো ব্যানারে `priority` না দিলে Lighthouse-এ কোন মেট্রিক সবচেয়ে বেশি ক্ষতিগ্রস্ত হয়?", "Omitting `priority` on the above-the-fold hero `<Image>` primarily hurts which Core Web Vital?"), options: [t("TTFB", "TTFB"), t("LCP (Largest Contentful Paint)", "LCP (Largest Contentful Paint)"), t("SEO Robots", "Robots.txt"), t("Cookie Size", "Cookie size")], correctIndex: 1, explanation: t("ডিফল্ট lazy-loading মূল হিরো ইমেজ ডাউনলোড দেরি করিয়ে দেয়।", "Always mark the LCP hero image with `priority` and accurate `sizes`.") },
      { id: "nx-07-q3", question: t("War-Room: প্রোডাকশনে একটি Next.js পড ৬ ঘণ্টা পর পর `OOMKilled` হচ্ছে, যদিও CPU কম! সবচেয়ে সম্ভাব্য কারণ?", "A self-hosted Next.js pod gets `OOMKilled` every 6 hours while CPU stays low. First culprit to inspect?"), options: [t("CSS ফন্ট", "Web font"), t("আনবাউন্ডেড ইন-মেমোরি ক্যাশ/ম্যাপ অথবা Module-level অ্যারেতে রিকোয়েস্ট ডেটা জমা হওয়া (memory leak)", "Unbounded module-level Map/cache or growing in-memory data retention"), t("`priority` prop", "`priority` prop"), t("Playwright", "Playwright")], correctIndex: 1, explanation: t("সার্ভার মডিউলে গ্লোবাল মিউটেবল `Map`/`Array` না রেখে Redis বা bounded LRU ব্যবহার করো।", "Inspect `--heap-prof` / heap snapshots and cap server caches.") },
      { id: "nx-07-q4", question: t("সার্ভার-সাইডে `Math.random()` বা লোকাল টাইমজোন দিয়ে HTML জেনারেট করলে কোন এররটি প্রোডাকশনে ফ্লাড করে?", "Rendering `Math.random()` or unformatted local `new Date()` inside a Client Component causes what error?"), options: [t("404 Not Found", "404 Not Found"), t("React Hydration Mismatch (#418/#425)", "React Hydration Mismatch error (#418/#425)"), t("CORS Error", "CORS error"), t("502 Bad Gateway", "502 error")], correctIndex: 1, explanation: t("SSR HTML ও ক্লায়েন্ট প্রথম রেন্ডার ১০০% ডিটারমিনিস্টিক রাখো।", "Ensure server and initial client markup match byte-for-byte.") },
    ],
    furtherReading: [REF_NX_APP, REF_REACT_COMPILER],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট শব্দকোষ", "Pre-Flight Glossary"), intro: t("৩টি মূল শব্দ:", "Key terms:"), terms: [{ term: "LCP / INP / CLS", meaning: t("পেজ লোড স্পিড, ক্লিক রেসপন্সিভনেস ও লেআউট স্থিতিশীলতার মূল ৩ মেট্রিক।", "Google Core Web Vitals measuring UX speed and stability.") }, { term: "React Compiler", meaning: t("স্বয়ংক্রিয়ভাবে নিরাপদ মেমোয়াইজেশন বসিয়ে অযথা re-render কমানোর বিল্ড টুল।", "Build-time optimizer enforcing pure render memoization.") }, { term: "`output: 'standalone'`", meaning: t("ন্যূনতম ফাইলসহ Docker-রেডি Next.js সার্ভার বান্ডেল।", "Minimal traced server artifact for container deploys.") }] },
      naiveExample: { heading: t("Naive Bug: Lazy Hero Image + Global Module Cache Leak", "Naive Bug: Module-Level Unbounded `Map`"), intro: t("৬ ঘণ্টায় পড `OOMKilled`!", "Every user request appends entries that are never evicted."), lang: "typescript", code: "const requestAuditLog: string[] = []; // GLOBAL LEAK across requests!\nexport function record(msg: string) { requestAuditLog.push(msg); }", output: "Pod RAM climbs: 256MB -> 1.1GB -> OOMKilled (Exit 137)!", whyItFailed: [t("মডিউল-স্কোপ অ্যারে সার্ভার বন্ধ না হওয়া পর্যন্ত GC হয় না।", "Long-lived module arrays grow forever under traffic.")] },
      microSteps: [
        { stepTitle: t("১. `priority` + `sizes`", "1. Tune LCP Hero"), explain: t("হিরো ইমেজে `aspect-[16/9]` ও `priority` দাও।", "Preload hero media and prevent CLS shifts."), lang: "typescript", code: "<Image src={hero} alt='' fill priority sizes='(max-width:768px) 100vw, 768px' />", output: "LCP < 1.8s, CLS = 0", breakdown: [t("জিরো লেআউট জাম্প", "Stable viewport")] },
        { stepTitle: t("২. Standalone Dockerfile", "2. Slim Container Build"), explain: t("`output: 'standalone'` চালু করে `.next/static` ও `public` কপি করো।", "Build fast, secure non-root Docker images."), lang: "typescript", code: "// Dockerfile: COPY --from=build /app/.next/static ./.next/static", output: "Image drops from 1.2GB -> ~180MB", breakdown: [t("দ্রুত কন্টেইনার স্কেল", "Fast cold start")] },
        { stepTitle: t("৩. Playwright Auth Smoke", "3. Real E2E Verification"), explain: t("কুকি ফ্ল্যাগ ও .NET persistence রিলোডসহ যাচাই করো।", "Assert cookies aren't readable by JS and mutations survive reload."), lang: "typescript", code: "// expect(await page.evaluate(() => document.cookie)).not.toContain('bff_sid')", output: "End-to-end verified", breakdown: [t("প্রোডাকশন আত্মবিশ্বাস", "Real security proof")] },
      ],
      traps: [
        { title: t("Trap 1: Unoptimized Giant Images", "Missing `sizes` Prop"), severity: "perf", lang: "typescript", incorrectCode: "<Image src={url} fill alt='banner' />", errorOutput: "Downloads 2400px desktop image onto 390px phone screen!", correctCode: "<Image src={url} fill sizes='(max-width: 768px) 100vw, 50vw' alt='banner' />", explanation: t("`fill` দিলে অবশ্যই সঠিক `sizes` দাও।", "Always supply responsive `sizes` with `fill`.") },
        { title: t("Trap 2: Forgetting `public/` in Standalone Docker", "404 Static Assets"), severity: "crash", lang: "typescript", incorrectCode: "COPY --from=builder /app/.next/standalone ./", errorOutput: "404 on every CSS/JS/logo asset after deploy", correctCode: "// Also copy .next/static and public into standalone directory", explanation: t("Standalone ফোল্ডারে স্ট্যাটিক ফাইল অটোমেটিক কপি হয় না।", "Explicitly copy static folders or serve from CDN.") },
        { title: t("Trap 3: Large Unbounded `useState` / Global Maps", "Client & Server OOM"), severity: "perf", lang: "typescript", incorrectCode: "const cache = new Map(); // never pruned", errorOutput: "Container restarts cyclically with Exit 137", correctCode: "// Use Redis or bounded LRU cache with explicit maxEntries & TTL", explanation: t("সার্ভার মেমোরি সবসময় বাউন্ডেড রাখো।", "Never store unbounded per-request state in module scope.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ ওয়ার-রুম", "Mid → Staff+ War-Room"), intro: t("গভীর প্রশ্ন:", "Expectations:"), blocks: [{ title: t("Mid → Staff+", "Depth"), body: t("**Mid:** `LCP`, `INP`, `CLS` ফিক্স করার প্রধান লিভারগুলো? **Senior:** Hydration mismatch `#418` আর Standalone Dockerfile 404 কীভাবে ৫ মিনিটে ধরা যায়? **Staff+:** কন্টেইনার OOM (`Exit 137`) বনাম CPU থ্রটলিং আলাদা করে OpenTelemetry + Node heap profile দিয়ে কীভাবে রুট-কজ বের করবে?", "Correlate `process_resident_memory_bytes` against route RPM and inspect retained closures before blindly bumping pod RAM.") }], checklist: [t("`output: 'standalone'` ও static copy যাচাই করা।", "Standalone container verified."), t("Playwright `HttpOnly` + reload smoke test পাস।", "E2E smoke green.")] },
      practicePrompt: { title: t("ক্যাপস্টোন মাইলস্টোন প্রোব", "Final Next.js Challenge"), prompt: t("একটি `next.config.ts` (`cacheComponents`, `output: 'standalone'`), `ProductHero` (`priority`+`sizes`), ও Playwright `HttpOnly` smoke test লেখো।", "Ship a CWV-tuned hero component, standalone config, and Playwright E2E verifying login cookie protection and data persistence across reload."), hint: t("ডেভটুলস Throttling → Slow 4G দিয়ে LCP দেখো।", "Test LCP and CLS under throttled mobile viewport."), lang: "typescript", sampleSolution: "// aspect-[16/9] + priority + sizes + HttpOnly check", variationTwists: [{ title: t("Simulated Leak", "Verify Memory Flat"), prompt: t("১০০ বার পেজ রিলোডে Node RSS বাড়ে না যাচাই করো।", "Ensure RSS stabilizes.") }, { title: t("Error Recovery", "API 503 Test"), prompt: t(".NET API বন্ধ রেখে `error.tsx` ও `digest` যাচাই করো।", "Confirm graceful fallback.") }] },
      nextBridge: { text: t("এবার দুটো ফ্রন্টএন্ড + `.NET Modular Monolith/VSA` একসাথে জোড়া দাও! **স্টার্ট-টু-এন্ড প্রজেক্ট ব্লুপ্রিন্ট** দেখো এবং .NET VSA লেসনটি পড়ো!", "Ready for the full-stack build? Continue to the .NET Modular Monolith & VSA architecture chapter!"), nextSlug: "dotnet-vsa-modular-monolith-outbox", nextTitle: t(".NET Modular Monolith & VSA", ".NET Modular Monolith & VSA") },
    },
  },
];
