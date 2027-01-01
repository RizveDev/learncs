import type { BiText, LessonData, ReadingRef } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

const REF_ANG_SIGNALS: ReadingRef = {
  title: "Angular Official Docs — Signals Overview",
  author: "Angular Team",
  section: t("signal, computed, effect ও fine-grained reactivity", "signal, computed, effect & fine-grained reactivity"),
  isFree: true,
  url: "https://angular.dev/guide/signals",
};

const REF_ANG_ZONELESS: ReadingRef = {
  title: "Angular Official Docs — Zoneless Change Detection",
  author: "Angular Team",
  section: t("zone.js ছাড়াই সিগন্যাল-ভিত্তিক শিডিউলিং", "Signal-driven change detection without zone.js"),
  isFree: true,
  url: "https://angular.dev/guide/zoneless",
};

const REF_ANG_HTTP: ReadingRef = {
  title: "Angular Official Docs — HTTP & Functional Interceptors",
  author: "Angular Team",
  section: t("provideHttpClient ও HttpInterceptorFn", "provideHttpClient & functional interceptors"),
  isFree: true,
  url: "https://angular.dev/guide/http/interceptors",
};

const REF_ANG_RESOURCE: ReadingRef = {
  title: "Angular Official Docs — Reactive Data with httpResource",
  author: "Angular Team",
  section: t("Signal-backed HTTP fetching ও request cancellation", "Signal-backed HTTP fetching & automatic cancellation"),
  isFree: true,
  url: "https://angular.dev/guide/http/http-resource",
};

const REF_ANG_DEFER: ReadingRef = {
  title: "Angular Official Docs — Deferred Loading (@defer)",
  author: "Angular Team",
  section: t("@defer triggers, @placeholder, @loading, @error", "Declarative lazy loading with @defer blocks"),
  isFree: true,
  url: "https://angular.dev/guide/templates/defer",
};

const REF_ANG_SSR: ReadingRef = {
  title: "Angular Official Docs — Server-Side Rendering & Hydration",
  author: "Angular Team",
  section: t("provideClientHydration, Event Replay ও Incremental Hydration", "SSR, Event Replay & Incremental Hydration"),
  isFree: true,
  url: "https://angular.dev/guide/incremental-hydration",
};

const REF_ANG_TEST: ReadingRef = {
  title: "Angular Official Docs — Testing & HttpTestingController",
  author: "Angular Team",
  section: t("TestBed, Zoneless tick ও HTTP mocking", "TestBed, zoneless ticking & HttpTestingController"),
  isFree: true,
  url: "https://angular.dev/guide/testing",
};

const REF_ANG_ROOT: ReadingRef = {
  title: "Angular Official Docs — Control Flow & Standalone",
  author: "Angular Team",
  section: t("bootstrapApplication, @if, @for track ও @switch", "Standalone bootstrap & built-in control flow"),
  isFree: true,
  url: "https://angular.dev/guide/templates/control-flow",
};

const REF_MS_YARP: ReadingRef = {
  title: "Microsoft Learn — YARP Reverse Proxy & BFF",
  author: "Microsoft",
  section: t("SPA-এর জন্য Backend-for-Frontend (BFF) ও HttpOnly কুকি", "YARP reverse proxy & BFF auth pattern"),
  isFree: true,
  url: "https://learn.microsoft.com/en-us/aspnet/core/fundamentals/servers/yarp/yarp-overview",
};

export const ANGULAR_LESSONS: LessonData[] = [
  // =========================================================================
  // 1. L0–L1: Standalone Components, bootstrapApplication & Control Flow
  // =========================================================================
  {
    slug: "angular-setup-standalone-control-flow",
    stageId: 9,
    order: 940,
    codeMode: "polyglot-backend",
    title: t(
      "Angular L0–L1: Standalone Components, bootstrapApplication ও Control Flow (`@if`/`@for track`)",
      "Angular L0–L1: Standalone Components, bootstrapApplication & Built-In Control Flow",
    ),
    shortTitle: t("Angular Standalone & @for", "Angular Standalone & @for"),
    summary: t(
      "পুরোনো `NgModule` ঝামেলা বাদ দিয়ে আধুনিক Standalone Angular, `bootstrapApplication`, এবং নতুন `@if`/`@for (track)`/`@switch`/`@empty` দিয়ে প্রথম দ্রুত ও পরিষ্কার UI বানানো।",
      "Start fresh with modern Angular: `bootstrapApplication`, standalone components, and built-in `@if`/`@for (track)`/`@switch`/`@empty` control flow without legacy `NgModule` boilerplate.",
    ),
    readMinutes: 20,
    difficulty: "Beginner",
    prerequisites: [],
    whyItMatters: t(
      "এন্টারপ্রাইজ .NET টিমে Angular এখনও সবচেয়ে জনপ্রিয় ফ্রন্টএন্ড। কিন্তু টিউটোরিয়ালের পুরোনো `NgModule` + `*ngFor` (trackBy ছাড়া) লিখলে বড় টেবিলেই পুরো DOM বারবার রেন্ডার হয়ে UI জ্যাম হয়ে যায়!",
      "Enterprise .NET teams rely heavily on Angular. Shipping legacy `NgModule` boilerplate or `@for` with a naive `track $index` destroys scroll state and focus on real data tables.",
    ),
    mentalModel: {
      heading: t("রেস্তোরাঁর স্বাধীন স্টেশন (Standalone) বনাম কেন্দ্রীয় বিশাল গুদাম (NgModule)", "Self-Contained Stations vs Giant Shared Warehouse"),
      paragraphs: [
        t(
          "**Standalone Component:** প্রতিটি কম্পোনেন্ট নিজের দরকারি `imports` নিজেই ঘোষণা করে — কোনো বিশাল `AppModule`-এ নাম নিবন্ধনের দরকার নেই। Tree-shaking ভালো হয় এবং নতুন ফিচার যোগ/সরাতে ঝামেলা কমে।",
          "**Standalone Components:** Each component declares its own template dependencies directly via `imports`, making lazy loading and tree-shaking deterministic without `NgModule` indirection.",
        ),
        t(
          "**`@for (item of items; track item.id)`:** Angular-কে বলে দেওয়া প্রতিটি কার্ডের আসল পরিচয় কোনটি। আইটেম reorder বা prepend হলে পুরো DOM মুছে না ফেলে শুধু জায়গা বদলায়!",
          "**Mandatory `track`:** `@for` forces an explicit identity key (`item.id`). Reordering or prepending rows reuses existing DOM nodes instead of tearing down inputs and focus.",
        ),
      ],
      analogy: t(
        "টিফিন বক্সের প্রতিটি খোপে নাম লেখা (`track item.id`) থাকলে কেউ খোপের ক্রম বদলালেও ভিতরের খাবার বদলে ফেলতে হয় না। `track $index` মানে খোপের নম্বর দেখে বদলানো — সামনে একটা নতুন খোপ ঢোকালেই পুরো বক্স খালি করে আবার ভরা!",
        "Tracking by `item.id` is like labeling each box by its order ID; tracking by `$index` relabels every row whenever one item is inserted at the top, forcing unnecessary DOM destruction.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি ১০০ রো-এর চ্যাট/অর্ডার লিস্টে `@for (row of rows; track $index)` লেখা আছে। প্রতিটি রো-তে একটি আন-সাবমিটেড `<input>` নোট বক্স আছে। তালিকার **শুরুতে** ১টি নতুন অর্ডার ঢুকলে কী ঘটবে?",
        "A 100-row order list uses `@for (row of rows; track $index)` where each row has an `<input>` box. A user types a note in row #0, then a live update prepends a new order at index 0. What happens?",
      ),
      answer: t(
        "ইউজারের টাইপ করা নোটটি **ভুল অর্ডারের** (`newOrder`!) গায়ে লেগে থাকবে! কারণ index `0` DOM নোডটা Angular পুনর্ব্যবহার করেছে, যদিও ডেটা বদলে গেছে! সমাধান: **`track row.id`**।",
        "The typed note stays attached to the **brand-new wrong order**! Angular reused DOM node #0 because its key (`$index = 0`) never changed. Always use `track row.id` for mutable lists.",
      ),
    },
    visualizerId: "architecture-layers",
    visualizerIntro: t("Standalone কম্পোনেন্ট ও রুট প্রোভাইডার কীভাবে লেয়ার হিসেবে জুড়ে থাকে দেখো।", "See how standalone bootstrap composes routes, providers, and UI components cleanly."),
    codeExample: {
      title: t("Standalone Angular Component + `@for (track)` + Backend তুলনা", "Angular Standalone & Control Flow (with API Counterparts)"),
      description: t("Angular TypeScript কম্পোনেন্ট ও এর সঙ্গে যুক্ত .NET/Go/Python স্টাইল JSON মডেল।", "Zero-NgModule Angular entry point with mandatory tracking and @empty state."),
      typescript: {
        code: `import { Component, signal } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";

interface OrderRow { id: string; sku: string; total: number; }

@Component({
  selector: "app-orders",
  standalone: true,
  template: \`
    <h2>Orders ({{ orders().length }})</h2>
    @for (row of orders(); track row.id) {
      <article class="row">
        <strong>{{ row.sku }}</strong> — \${{ row.total }}
      </article>
    } @empty {
      <p>No pending orders yet.</p>
    }
  \`,
})
export class OrdersComponent {
  orders = signal<OrderRow[]>([{ id: "ord-1", sku: "BK-10", total: 42 }]);
}

bootstrapApplication(OrdersComponent);`,
        note: t("`@empty` ব্লক থাকায় আলাদা `@if (orders().length === 0)` লিখতে হয় না — আর `track row.id` ফোকাস ও DOM ঠিক রাখে।", "`@empty` removes redundant length checks, and `track row.id` preserves DOM identity on live prepends."),
        runCmd: "ng serve",
      },
      python: {
        code: `# FastAPI JSON contract matching OrderRow
from pydantic import BaseModel

class OrderRow(BaseModel):
    id: str
    sku: str
    total: float`,
        note: t("ফ্রন্টএন্ড ইন্টারফেস আর ব্যাকএন্ড DTO-এর ফিল্ড নাম (camelCase) এক রাখলে ম্যাপিং বাগ কমে।", "Keep API JSON camelCase aligned with Angular TypeScript interfaces."),
        runCmd: "uvicorn main:app --reload",
      },
      go: {
        code: `// Go API DTO matching Angular OrderRow
type OrderRow struct {
    ID    string  \`json:"id"\`
    SKU   string  \`json:"sku"\`
    Total float64 \`json:"total"\`
}`,
        note: t("Go struct tag দিয়ে স্পষ্টভাবে `id`/`sku`/`total` JSON কন্ট্রাক্ট বেঁধে দাও।", "Explicit JSON tags keep Go/Angular contracts predictable."),
        runCmd: "go run main.go",
      },
    },
    keyTakeaways: [
      { title: t("Standalone এখন ডিফল্ট", "Standalone by Default"), detail: t("নতুন প্রজেক্টে `NgModule` নয়, `bootstrapApplication` + `provideRouter` + `provideHttpClient` ব্যবহার করো।", "Use `bootstrapApplication` and functional `provide*` APIs instead of `NgModule`.") },
      { title: t("`track row.id` বাধ্যতামূলক অভ্যাস", "Track by Stable ID"), detail: t("মিউটেবল বা রি-অর্ডার হওয়া তালিকায় কখনোই `track $index` বা `track row` ব্যবহার করবে না।", "Never use `track $index` on lists with inputs, animations, or prepends.") },
      { title: t("`@empty` ও `@if (val() as x)`", "Clean Control Flow"), detail: t("টেমপ্লেটে রিপিটেড নাল-চেক কমিয়ে রিয়েল টাইপ ন্যারোয়িং পাও।", "Built-in blocks eliminate `CommonModule` imports and give cleaner type narrowing.") },
    ],
    tradeoffColumns: ["Approach", "Pros", "Risk / Best For"],
    tradeoffs: [
      { label: t("Standalone Components", "Standalone Components"), c: t("কম বয়লারপ্লেট, স্পষ্ট tree-shaking ও lazy routes", "Less boilerplate, cleaner lazy loading"), rust: t("পুরোনো NgModule টিমে মাইগ্রেশন প্ল্যান লাগে", "Mixed legacy repos need incremental migration") , csharp: t("সব নতুন Angular 17+ / 19+ অ্যাপ", "All modern Angular apps") },
      { label: t("`track row.id` vs `track $index`", "`track row.id` vs `track $index`"), c: t("DOM ও ফোকাস অক্ষুণ্ণ রাখে, নোট অদলবদল হয় না", "Preserves focus & input state"), rust: t("`$index` শুধু static read-only লিস্টে নিরাপদ", "`$index` corrupts row state on prepend/delete"), csharp: t("API-ব্যাকড সব টেবিল ও চ্যাট ফিড", "Every dynamic data list") },
    ],
    quiz: [
      { id: "ang-01-q1", question: t("একটি অর্ডার লিস্টে ইউজার `<input>`-এ নোট লিখছে। লাইভ আপডেটে নতুন আইটেম উপরে যুক্ত হতেই নোটটি নতুন আইটেমে চলে গেল। রুট কজ কী?", "A typed note inside a row jumps onto a newly prepended order. What caused it?"), options: [t("CSS flexbox order বাগ", "CSS flexbox bug"), t("`@for`-এ `track $index` ব্যবহার করায় DOM নোড ভুল ডেটার সাথে পুনর্ব্যবহৃত হয়েছে", "`track $index` caused Angular to reuse DOM node #0 for a different entity"), t("`signal()` কাজ করেনি", "Signal failed to fire"), t("JSON ডাবল এনকোড হয়েছে", "JSON double-encoded")], correctIndex: 1, explanation: t("`track row.id` দিলে নতুন অর্ডার নতুন DOM তৈরি করবে, পুরোনো রো-এর ইনপুট নিরাপদ থাকবে।", "Keying by immutable `row.id` moves the existing DOM node intact instead of swapping data underneath it.") },
      { id: "ang-01-q2", question: t("Standalone Angular কম্পোনেন্টে `@if` ও `@for` ব্যবহার করতে কি `CommonModule` ইমপোর্ট করতে হয়?", "Do standalone components need `CommonModule` imported to use `@if` and `@for`?"), options: [t("হ্যাঁ, নইলে কম্পাইল হবে না", "Yes, compile error otherwise"), t("না — `@if`/`@for`/`@switch` বিল্ট-ইন টেমপ্লেট সিনট্যাক্স", "No — control flow syntax is built directly into the compiler"), t("শুধু SSR-এ লাগে", "Only for SSR"), t("শুধু Forms-এ লাগে", "Only with Forms")], correctIndex: 1, explanation: t("বিল্ট-ইন কন্ট্রোল ফ্লোতে `CommonModule` লাগে না; শুধু `DatePipe`/`CurrencyPipe` বা `ngClass`-এর মতো পাইপ/ডিরেক্টিভ লাগলে আলাদা ইমপোর্ট করো।", "Built-in `@if`/`@for`/`@switch` require zero imports; import pipes like `DatePipe` individually.") },
      { id: "ang-01-q3", question: t("Angular-এর `bootstrapApplication` ব্যবহারের সবচেয়ে বড় আর্কিটেকচারাল লাভ কোনটি?", "What is the primary architectural benefit of `bootstrapApplication` over `AppModule`?"), options: [t("CSS ফাইল মুছে দেয়", "Removes CSS files"), t("অ্যাপ-লেভেল প্রোভাইডার ফাংশনাল (`provideRouter`, `provideHttpClient`) এবং tree-shakeable", "Functional, tree-shakeable root providers & direct component dependency graphs"), t("Backend ছাড়া DB চালায়", "Runs SQL without a backend"), t("JavaScript ছাড়া চলে", "Skips JS entirely")], correctIndex: 1, explanation: t("প্রতিটি `provide*` ফাংশন অপশনাল ফিচার (যেমন `withInterceptors`) আলাদাভাবে tree-shake হতে দেয়।", "Functional providers expose granular tree-shakeable features like `withFetch()` and `withInterceptors()`.") },
      { id: "ang-01-q4", question: t("একটি খালি লিস্টের জন্য `@for`-এ সেরা ক্লিন প্যাটার্ন কোনটি?", "Which pattern handles an empty array most cleanly inside modern Angular templates?"), options: [t("আলাদা ২টি `*ngIf` ব্লক লেখা", "Duplicate `*ngIf` blocks"), t("`@for (...) { ... } @empty { ... }` ব্যবহার করা", "Pair `@for` with an `@empty` block"), t("`try/catch` টেমপ্লেটে লেখা", "Wrap HTML in `try/catch`"), t("API থেকে সবসময় fake row পাঠানো", "Return a fake dummy row from the API")], correctIndex: 1, explanation: t("`@empty` সরাসরি `@for`-এর সাথে যুক্ত, তাই ডুপ্লিকেট কন্ডিশন ও টাইপ ভুল এড়ায়।", "`@empty` renders declaratively whenever the tracked collection is empty.") },
    ],
    furtherReading: [REF_ANG_ROOT],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট শব্দকোষ", "Pre-Flight Glossary"), intro: t("Angular শুরুর আগে ৩টি মূল শব্দ:", "Three words to lock in first:"), terms: [{ term: "Standalone Component", meaning: t("`NgModule` ছাড়াই নিজের `imports` নিজে ঘোষণা করা কম্পোনেন্ট।", "Component that declares its own template dependencies.") }, { term: "`track` Expression", meaning: t("তালিকার প্রতিটি আইটেমকে ইউনিকলি চেনার আইডি (`item.id`)।", "Stable key enabling minimal DOM diffs inside `@for`.") }, { term: "`bootstrapApplication`", meaning: t("আধুনিক Angular অ্যাপ চালু করার ফাংশনাল এন্ট্রি পয়েন্ট।", "Functional root launcher replacing `platformBrowserDynamic`.") }] },
      naiveExample: { heading: t("Naive Bug: `track $index` + লিগ্যাসি `CommonModule` ওভারলোড", "Naive Bug: Mutable List with `track $index`"), intro: t("নতুন মেসেজ উপরে আসতেই ইউজারের টাইপ করা টেক্সট অন্য মেসেজে চলে যায়!", "Prepending a message silently corrupts sibling `<input>` values."), lang: "typescript", code: `@for (msg of messages(); track $index) {\n  <div>{{ msg.text }} <input placeholder="Reply..." /></div>\n}`, output: "Bug: reply typed for 'Order #101' now sits next to 'Order #102'!", whyItFailed: [t("DOM নোড আইডি হিসেবে `0, 1, 2` ব্যবহার করায় ডেটা শিফট হলেও `<input>` একই জায়গায় রয়ে যায়।", "Because keys stayed 0, 1, 2, the DOM `<input>` never moved with its entity.")] },
      microSteps: [
        { stepTitle: t("১. ফাংশনাল Bootstrap", "1. Functional Bootstrap"), explain: t("`app.config.ts`-এ `provideRouter(routes)` ও `provideHttpClient(withFetch())` যোগ করো।", "Register router and HTTP providers functionally in `app.config.ts`."), lang: "typescript", code: "export const appConfig = { providers: [provideRouter(routes)] };", output: "Clean standalone root ready", breakdown: [t("NgModule শূন্য", "Zero NgModule boilerplate")] },
        { stepTitle: t("২. Signal স্টেট", "2. Local Signal State"), explain: t("প্রাথমিক ডেটা `signal<OrderRow[]>([])` হিসেবে রাখো।", "Hold reactive UI state in a typed `signal`."), lang: "typescript", code: "readonly orders = signal<OrderRow[]>([]);", output: "Reactive template binding active", breakdown: [t("টাইপ-সেফ সিগন্যাল", "Strongly typed state")] },
        { stepTitle: t("৩. Safe `@for` ও `@empty`", "3. Safe `@for` + `@empty`"), explain: t("সব সময় `track row.id` এবং `@empty` ফলব্যাক দাও।", "Always specify a stable ID key and an empty state."), lang: "typescript", code: "@for (row of orders(); track row.id) { <li>{{ row.sku }}</li> } @empty { <li>Empty</li> }", output: "Focus-safe rendering verified", breakdown: [t("রি-অর্ডার সেফ", "Reorder & prepend safe")] },
      ],
      traps: [
        { title: t("Trap 1: `track $index` on Editable Rows", "`track $index` Corrupts Row Inputs"), severity: "crash", lang: "typescript", incorrectCode: "@for (item of items(); track $index) { <input [value]=\"item.note\" /> }", errorOutput: "Silent UX bug: user note attaches to wrong record on delete/prepend", correctCode: "@for (item of items(); track item.id) { <input [value]=\"item.note\" /> }", explanation: t("ডেটাবেস ID বা ইউনিক ক্লায়েন্ট UUID দিয়ে `track` করো।", "Always track mutable collections by immutable entity ID.") },
        { title: t("Trap 2: Forgetting `track` with Object Reference", "Recreating DOM on Immutable Copy"), severity: "perf", lang: "typescript", incorrectCode: "@for (item of items(); track item) { <app-heavy-card [item]=\"item\" /> }", errorOutput: "Every immutable API refresh destroys & recreates 200 card components!", correctCode: "@for (item of items(); track item.id) { <app-heavy-card [item]=\"item\" /> }", explanation: t("নতুন JSON অ্যারে এলেই অবজেক্ট রেফারেন্স বদলে যায়; তাই `track item` পুরো লিস্ট রি-ক্রিয়েট করে!", "New JSON responses create fresh object references—tracking by reference loses all DOM reuse.") },
        { title: t("Trap 3: `@if` with Falsy Zero (`0`)", "Hiding Valid `0` Values"), severity: "compile-error", lang: "typescript", incorrectCode: "@if (discount()) { <span>Discount: {{ discount() }}</span> }", errorOutput: "Bug: 0% discount completely hides the price badge!", correctCode: "@if (discount() !== null) { <span>Discount: {{ discount() }}%</span> }", explanation: t("সংখ্যা `0` JS-এ falsy — তাই `!== null` চেক করো।", "Guard numeric signals explicitly with `!== null` or `!== undefined`.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ ইন্টারভিউ প্রোব", "Mid → Staff+ Follow-Up Probes"), intro: t("গভীর প্রশ্ন:", "Interview depth:"), blocks: [{ title: t("Mid → Senior → Staff+", "Expectations"), body: t("**Mid:** `track item.id` বনাম `track item` কেন আলাদা? **Senior:** লিগ্যাসি `NgModule` অ্যাপকে জিরো-ডাউনটাইমে Standalone-এ মাইগ্রেট করার ধাপ কী (`ng generate @angular/core:standalone`)? **Staff+:** ৫০k রো-এর টেবিলে `@for` যথেষ্ট নয় কেন — CDK Virtual Scroll ও CSS `content-visibility` কখন বেছে নেবে?", "At 50k rows, even ideal `@for` diffing hits DOM layout ceilings—pair with CDK Virtual Scroll and pagination.") }], checklist: [t("কোনো মিউটেবল লিস্টে `track $index` নেই।", "Zero `track $index` on mutable lists."), t("সব `@for`-এ `@empty` স্টেট আছে।", "Every list defines an `@empty` UX state.")] },
      practicePrompt: { title: t("বোরিং চ্যালেঞ্জ: Order Queue Board", "Mini Challenge: Live Order Queue"), prompt: t("একটি Standalone কম্পোনেন্ট বানাও যাতে Add-to-Top, Delete ও Search ফিল্টার থাকে এবং প্রতি রো-তে `<input>` নোট থাকে।", "Build a standalone order queue with prepend, delete, search filter, and per-row note input."), hint: t("`track row.id` বনাম `track $index` বদলে নিজেই বাগটি দেখো!", "Toggle between `track row.id` and `track $index` to observe the input jump firsthand."), lang: "typescript", sampleSolution: "// orders = signal<OrderRow[]>([]); prepend via orders.update(list => [next, ...list]);", variationTwists: [{ title: t("Add `@empty`", "Search Empty State"), prompt: t("সার্চে কিছু না মিললে 'Clear Filter' বাটন দেখাও।", "Show a reset button inside `@empty`.") }, { title: t("Strict Zero", "Zero Price Case"), prompt: t("`0` টাকা ফ্রি আইটেম সঠিকভাবে ডিসপ্লে করো।", "Ensure `0` renders instead of disappearing.") }] },
      nextBridge: { text: t("পরের ধাপে শিখো **Signals, Computed, Effect ও Zoneless Change Detection**!", "Next: Signals reactivity & removing `zone.js` cleanly!"), nextSlug: "angular-signals-reactivity-zoneless", nextTitle: t("Signals & Zoneless", "Signals & Zoneless") },
    },
  },

  // =========================================================================
  // 2. L2–L3: Signals, computed, effect & Zoneless Change Detection
  // =========================================================================
  {
    slug: "angular-signals-reactivity-zoneless",
    stageId: 9,
    order: 941,
    codeMode: "polyglot-backend",
    title: t(
      "Angular L2–L3: Signals (`signal`/`computed`/`effect`), `input()` ও Zoneless Change Detection",
      "Angular L2–L3: Signals Reactivity & Zoneless Change Detection",
    ),
    shortTitle: t("Signals & Zoneless", "Signals & Zoneless"),
    summary: t(
      "`zone.js` ছাড়াই Angular-কে সুপার-ফাস্ট করার আসল অস্ত্র: `signal()`, `computed()`, `effect()`, `input()`/`output()`, আর `effect()`-এর ভেতর স্টেট মিউটেট করার ভয়াবহ ইনফিনিট লুপ ট্র্যাপ!",
      "Replace `zone.js` guesswork with fine-grained Angular Signals (`signal`, `computed`, `effect`, `linkedSignal`, signal `input()`/`output()`) and master zoneless scheduling without triggering feedback loops.",
    ),
    readMinutes: 24,
    difficulty: "Intermediate",
    prerequisites: ["angular-setup-standalone-control-flow"],
    whyItMatters: t(
      "পুরোনো `zone.js` যেকোনো `setTimeout` বা স্ক্রল ইভেন্টেই পুরো কম্পোনেন্ট ট্রি চেক করে! Zoneless + Signals শুধু সেই অংশটাই আপডেট করে যেখানে ডেটা আসলেই বদলেছে — বান্ডেল সাইজও ~15KB+ কমে।",
      "`zone.js` monkey-patches browser APIs and dirties whole component trees. Zoneless Angular refreshes only views notified by Signals, `AsyncPipe`, or `markForCheck()`, shrinking bundles and sharpening INP.",
    ),
    mentalModel: {
      heading: t("Excel ফর্মুলা (computed) বনাম পুরো খাতা আবার পড়া (Zone.js)", "Spreadsheet Formula Graph vs Re-Scanning the Whole Binder"),
      paragraphs: [
        t(
          "**`signal(val)`:** একটি সেলের আসল মান — বদলালে শুধু এর ওপর নির্ভরশীল ঘরগুলোকে নোটিফাই করে।",
          "**`signal`:** A reactive cell that tracks exactly which readers depend on it.",
        ),
        t(
          "**`computed(() => ...)`:** পিওর ফর্মুলা — Lazy এবং Memoized! ডিপেন্ডেন্সি না বদলালে পুনরায় হিসাব হয় না। কখনো এর ভেতর API কল বা সাইড-ইফেক্ট লিখবে না।",
          "**`computed`:** Pure, lazy, memoized derivation—automatically frees stale branches when conditionals flip.",
        ),
        t(
          "**`effect(() => ...)`:** শুধু সাইড-ইফেক্টের জন্য (যেমন `localStorage`, লগিং, চার্ট লাইব্রেরি)। স্টেট **derive** করতে `effect()` নয়, `computed()` ব্যবহার করো!",
          "**`effect`:** Strictly for synchronizing external systems (DOM canvas, `localStorage`, telemetry)—never for copying state from one signal to another.",
        ),
      ],
      analogy: t("দামের ঘরে (`price`) মান বদলালে মোট দামের ঘর (`total = computed`) আপনা-আপনি আপডেট হয়; এজন্য দোকানের সব রেজিস্টার খাতা পাতা উল্টে পড়তে হয় না।", "Changing cell A1 only recalculates formulas referencing A1 instead of repainting every sheet."),
    },
    predictPuzzle: {
      prompt: t(
        "একটি কম্পোনেন্টে `this.items().push(newItem)` কল করার পরও UI আপডেট হচ্ছে না — এমনকি `effect()`-ও ফায়ার করছে না! কেন?",
        "You call `this.items().push(newItem)` on a `signal<string[]>([])`. Neither the template nor an `effect()` re-runs. Why?",
      ),
      answer: t(
        "`.push()` **একই অ্যারে রেফারেন্স** ভেতরে মিউটেট করেছে! Signal `Object.is(oldRef, newRef)` দিয়ে দেখে মান বদলায়নি। সমাধান: **`this.items.update(list => [...list, newItem])`** (ইমিউটেবল আপডেট)।",
        "Mutating in place keeps the exact same array reference, so equality (`Object.is`) considers it unchanged. Always produce a new reference via `.update(list => [...list, newItem])`.",
      ),
    },
    visualizerId: "dotnet-pipeline",
    visualizerIntro: t("একটি সিগন্যাল চেঞ্জ হলে গ্রাফ ধরে কীভাবে ডিরাইভড স্টেট ফ্লো করে দেখো।", "Trace how reactive updates propagate strictly down dependent nodes."),
    codeExample: {
      title: t("Signals + `computed` + Signal `input()` (Zoneless Ready)", "Zoneless Angular Signals Cart Calculator"),
      description: t("ডিরাইভড টোটাল `computed()` দিয়ে — শূন্য `effect()` স্টেট-সিঙ্ক বাগ।", "Zero `zone.js` dependency, pure derived state, and clean signal inputs."),
      typescript: {
        code: `import { Component, computed, input, signal } from "@angular/core";

@Component({
  selector: "app-cart-summary",
  standalone: true,
  template: \`
    <p>Subtotal: \${{ subtotal() }} | Total: \${{ grandTotal() }}</p>
    <button (click)="addItem(25)">+ Add \$25</button>
  \`,
})
export class CartSummaryComponent {
  taxRate = input<number>(0.1); // signal input (read-only!)
  private prices = signal<number[]>([50, 30]);

  subtotal = computed(() => this.prices().reduce((a, b) => a + b, 0));
  grandTotal = computed(() => Number((this.subtotal() * (1 + this.taxRate())).toFixed(2)));

  addItem(price: number) {
    this.prices.update((list) => [...list, price]);
  }
}`,
        note: t("`taxRate` একটি read-only `InputSignal`; ইনপুট বদলালে `grandTotal()` আপনা-আপনি আপডেট হয় — কোনো `ngOnChanges` লাগে না!", "Signal inputs plug directly into `computed()`—eliminating boilerplate `ngOnChanges` handlers."),
        runCmd: "ng test",
      },
      python: {
        code: "# Pure derivation analogy in Python\ndef grand_total(prices: list[float], tax_rate: float) -> float:\n    return round(sum(prices) * (1 + tax_rate), 2)",
        note: t("`computed()` হলো ঠিক একটি memoized pure ফাংশন।", "`computed()` behaves like a memoized pure function."),
        runCmd: "python3 -c \"print('pure calc ok')\"",
      },
      go: {
        code: "// Go pure calculation equivalent\nfunc grandTotal(prices []float64, tax float64) float64 {\n    var sum float64\n    for _, p := range prices { sum += p }\n    return sum * (1 + tax)\n}",
        note: t("সর্বদা ডিরাইভড ডেটা স্টোর না করে হিসাব করো।", "Derive rather than duplicate mutable totals."),
        runCmd: "go test ./...",
      },
    },
    keyTakeaways: [
      { title: t("Derivation মানেই `computed()`, `effect()` নয়", "Prefer `computed()` over `effect()`"), detail: t("`effect()` দিয়ে অন্য signal আপডেট করলে এক্সট্রা চেঞ্জ-ডিটেকশন সাইকেল ও গ্লিচ বাগ হয়।", "Copying state inside `effect()` causes redundant renders and stale frames.") },
      { title: t("Zoneless-এ `markForCheck()` বা Signal", "Zoneless Scheduling Rules"), detail: t("প্লেইন ক্লাস প্রপার্টি (`count++`) `setTimeout`-এর ভেতর বদলালে Zoneless Angular জানবে না!", "Mutating plain fields inside async callbacks won't trigger CD without `zone.js`.") },
      { title: t("Immutable `.update()`", "Immutable Updates Only"), detail: t("অ্যারে/অবজেক্ট ইন-প্লেস মিউটেট না করে নতুন রেফারেন্স দাও।", "Use spread/filter/map so signal equality detects changes cleanly.") },
    ],
    tradeoffColumns: ["Primitive", "Strength", "Common Mistake"],
    tradeoffs: [
      { label: t("`computed()`", "`computed()`"), c: t("Lazy, memoized, glitch-free", "Lazy, memoized, zero extra cycles"), rust: t("ভেতরে HTTP কল বা `.set()` লেখা", "Performing side effects inside it"), csharp: t("সব derived UI ডেটা", "Totals, filters, badges") },
      { label: t("`effect()`", "`effect()`"), c: t("DOM, `localStorage`, analytics সিঙ্ক", "External side-effect sync"), rust: t("স্টেট-টু-স্টেট সিঙ্ক ও লুপ", "Infinite loops & redundant ticks"), csharp: t("অ্যাপের একেবারে এজ লেয়ার", "Logging, canvas, storage") },
    ],
    quiz: [
      { id: "ang-02-q1", question: t("Zoneless Angular অ্যাপে `setTimeout(() => this.status = 'Done', 500)` লেখার পর UI বদলায়নি। কেন?", "In a zoneless Angular app, `setTimeout(() => this.status = 'Done', 500)` never updates the template. Why?"), options: [t("`setTimeout` নিষিদ্ধ", "`setTimeout` is blocked"), t("প্লেইন ফিল্ড আপডেট হলে Zoneless Angular কোনো নোটিফিকেশন পায় না — `signal` ব্যবহার করতে হবে", "Without `zone.js`, plain property writes never notify the scheduler; use a signal or `markForCheck()`"), t("HTML ক্যাশ হয়েছে", "Browser cached HTML"), t("Strict mode বাগ", "TypeScript strict bug")], correctIndex: 1, explanation: t("Zoneless-এ শুধু Signal write, `AsyncPipe`, `ComponentRef.setInput()` বা `markForCheck()` রি-রেন্ডার শিডিউল করে।", "Zoneless change detection depends explicitly on framework notifications.") },
      { id: "ang-02-q2", question: t("নিচের কোন কারণে `computed()` ভেতর `this.items().push(x)` বা `http.get()` লেখা মারাত্মক ভুল?", "Why is calling `http.get()` or mutating signals inside `computed()` wrong?"), options: [t("সিনট্যাক্স এরর দেয়", "Syntax error"), t("`computed()` lazy ও memoized — কেউ না পড়লে চলেই না, আর সাইড-ইফেক্টে আনপ্রেডিক্টেবল বাগ তৈরি হয়", "`computed()` must be pure; it only runs when read and caches its output"), t("CSS ভেঙে যায়", "Breaks CSS"), t("শুধু IE-তে সমস্যা", "Legacy browser issue")], correctIndex: 1, explanation: t("পড়া না হলে `computed()` চলে না; সাইড-ইফেক্টের জন্য `effect()` বা `httpResource()` ব্যবহার করো।", "Keep `computed()` strictly pure and deterministic.") },
      { id: "ang-02-q3", question: t("`signal<number[]>([1,2])`-এ `nums().push(3)` দিলে UI আপডেট হয় না কেন?", "Why doesn't `nums().push(3)` trigger template updates on a signal?"), options: [t("নম্বর টাইপ ভুল", "Wrong number type"), t("একই অ্যারে রেফারেন্স থাকায় `Object.is` বলে মান বদলায়নি", "Same reference passes equality check; use `.update(a => [...a, 3])`"), t("Array max size ২", "Max array size is 2"), t("Compile-time freeze", "Frozen at compile time")], correctIndex: 1, explanation: t("নতুন রেফারেন্স তৈরি করতে `.update(arr => [...arr, 3])` ব্যবহার করো।", "Always replace collections immutably when updating signals.") },
      { id: "ang-02-q4", question: t("একটি `computed()`-এর ভেতর `@if`-এর মতো শর্তে প্রথমবার `b()` পড়া হয়নি। পরে `flag()` true হয়ে `b()` পড়লে কী হবে?", "Inside `computed(() => flag() ? a() : b())`, `flag()` starts `true`, then switches to `false`. What happens if `a()` later changes?"), options: [t("`computed` অযথা আবার চলবে", "Still recalculates unnecessarily"), t("ডায়নামিক ট্র্যাকিংয়ের কারণে `a()` থেকে unsubscribe হয়ে শুধু `b()` ট্র্যাক হবে!", "Dynamic dependency tracking drops `a()` and tracks only `b()`"), t("মেমোরি লিক হবে", "Memory leak"), t("রানটাইম ক্র্যাশ", "Runtime exception")], correctIndex: 1, explanation: t("Angular Signals রানটাইমে ডাইনামিক ডিপেন্ডেন্সি গ্রাফ আপডেট করে — এটাই Fine-Grained Reactivity!", "Signals rebuild dependencies dynamically on each evaluation.") },
    ],
    furtherReading: [REF_ANG_SIGNALS, REF_ANG_ZONELESS],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট শব্দকোষ", "Pre-Flight Glossary"), intro: t("৩টি মূল ধারণা:", "Key ideas:"), terms: [{ term: "Fine-Grained Reactivity", meaning: t("কোন মান বদলালে ঠিক কোন DOM টেক্সট বদলাবে তার নিখুঁত গ্রাফ।", "Targeted updates without scanning unrelated component subtrees.") }, { term: "Zoneless", meaning: t("`zone.js` পলিফিল বাদ দিয়ে Signal/AsyncPipe নোটিফিকেশনে চলা মোড।", "Removing `zone.js` monkey-patching for leaner, deterministic scheduling.") }, { term: "`untracked()`", meaning: t("`effect`-এর ভেতর কোনো signal-এর মান পড়া কিন্তু তাকে dependency না বানানো।", "Read a signal without subscribing to its future changes.") }] },
      naiveExample: { heading: t("Naive Bug: `effect()` দিয়ে স্টেট সিঙ্ক করা", "Naive Bug: Syncing Derived State via `effect()`"), intro: t("একটি অপ্রয়োজনীয় signal ও অতিরিক্ত render cycle তৈরি হচ্ছে!", "Causes extra frames and stale intermediate values."), lang: "typescript", code: `total = signal(0);\nconstructor() {\n  effect(() => this.total.set(this.price() * this.qty()));\n}`, output: "Warning / anti-pattern: extra change-detection pass on every keystroke!", whyItFailed: [t("`total` সম্পূর্ণভাবে `price` ও `qty` থেকে হিসাবযোগ্য — এটি অবশ্যই `computed()` হবে!", "Derived values belong in `computed()`, never imperative `effect()` writes.")] },
      microSteps: [
        { stepTitle: t("১. `provideZonelessChangeDetection()`", "1. Enable Zoneless Mode"), explain: t("`app.config.ts` থেকে `zone.js` সরিয়ে Zoneless প্রোভাইডার যুক্ত করো।", "Remove `zone.js` polyfill and enable zoneless scheduling."), lang: "typescript", code: "providers: [provideZonelessChangeDetection()]", output: "Smaller bundle, explicit scheduling", breakdown: [t("ক্লিনার স্ট্যাকট্রেস", "Cleaner async stack traces")] },
        { stepTitle: t("২. `computed()` দিয়ে Derive", "2. Pure Derivations"), explain: t("`subtotal`, `filteredRows`, `isValid` সব `computed()` বানাও।", "Express derived values as pure `computed()` graphs."), lang: "typescript", code: "readonly valid = computed(() => this.name().trim().length >= 3);", output: "Glitch-free updates", breakdown: [t("স্বয়ংক্রিয় memoization", "Automatic memoization")] },
        { stepTitle: t("৩. TestBed-এ `tick()`", "3. Deterministic Zoneless Tests"), explain: t("টেস্টে Signal আপডেটের পর `TestBed.tick()` বা `await fixture.whenStable()` কল করো।", "Flush effects and scheduling explicitly in zoneless unit tests."), lang: "typescript", code: "component.addItem(10); TestBed.tick();", output: "Template assertions pass deterministically", breakdown: [t("কোনো flaky wait নয়", "Zero `fakeAsync` zone hacks")] },
      ],
      traps: [
        { title: t("Trap 1: Mutating Array Inside Signal", "In-Place Mutation Skips Updates"), severity: "crash", lang: "typescript", incorrectCode: "this.tags().push('urgent');", errorOutput: "UI never updates because array reference stayed identical", correctCode: "this.tags.update(prev => [...prev, 'urgent']);", explanation: t("সর্বদা নতুন রেফারেন্স রিটার্ন করো।", "Immutable updates let `Object.is` fire dependants cleanly.") },
        { title: t("Trap 2: Accidental Loop in `effect()`", "Self-Triggering Effect"), severity: "perf", lang: "typescript", incorrectCode: "effect(() => {\n  if (this.count() > 0) this.logCount.set(this.logCount() + 1);\n});", errorOutput: "NG0600 / runaway microtask loop reading & writing logCount", correctCode: "effect(() => {\n  if (this.count() > 0) {\n    const prev = untracked(() => this.logCount());\n    this.logCount.set(prev + 1);\n  }\n});", explanation: t("যদি সত্যিই `effect`-এ অন্য signal পড়তে হয়, `untracked()` দিয়ে সাবস্ক্রিপশন আটকাও।", "Use `untracked()` when reading a signal solely inside a side-effect write.") },
        { title: t("Trap 3: Calling `effect()` Outside Injection Context", "NG0203 Runtime Crash"), severity: "crash", lang: "typescript", incorrectCode: "onClick() {\n  effect(() => console.log(this.count()));\n}", errorOutput: "NG0203: effect() can only be used within an injection context", correctCode: "private readonly injector = inject(Injector);\nonClick() { effect(() => console.log(this.count()), { injector: this.injector }); }", explanation: t("`effect()` সাধারণত `constructor`-এ বসাও অথবা স্পষ্ট `{ injector }` দাও।", "Create effects in injection context or pass `injector` explicitly.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ ইন্টারভিউ প্রোব", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Expectations:"), blocks: [{ title: t("Mid → Staff+", "Depth"), body: t("**Mid:** `computed` ও `effect`-এর মূল পার্থক্য? **Senior:** থার্ড-পার্টি লাইব্রেরি (Chart.js/Leaflet) Signal-এর সাথে কীভাবে যুক্ত করবে এবং `onCleanup` কেন জরুরি? **Staff+:** কখন Signal আর কখন RxJS (debounce/race/retry/multicast streams) ব্যবহার করবে — দুটোর ইন্টারঅপ (`toSignal`/`toObservable`) বাউন্ডারি কোথায়?", "**Rule of thumb:** Signals for synchronous state & UI reads; RxJS for asynchronous event streams and complex timing operators.") }], checklist: [t("কোনো `effect()`-এ derived state copy করা হয়নি।", "No `effect()` copying derived state."), t("অ্যারে/অবজেক্ট আপডেট ১০০% ইমিউটেবল।", "100% immutable signal updates.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Tax-Aware Cart", "Mini Challenge: Zoneless Cart"), prompt: t("Zoneless মোডে একটি কার্ট বানাও যাতে Qty পরিবর্তন, Coupon ডিসকাউন্ট ও Free-Shipping প্রগ্রেস বার সব `computed()` দিয়ে চলে।", "Build a zoneless cart with quantity steppers, coupon code, and free-shipping threshold driven solely by `computed()`."), hint: t("২টি Signal (`items`, `coupon`) রেখে বাকি সবকিছু derive করো।", "Keep only raw user inputs as writable signals."), lang: "typescript", sampleSolution: "// freeShipping = computed(() => this.subtotal() >= 100);", variationTwists: [{ title: t("`localStorage` Sync", "Persist Cart"), prompt: t("একটি `effect()` দিয়ে শুধু JSON save করো (কোনো state set নয়)।", "Add one clean persistence `effect()`.") }, { title: t("Double-Click Guard", "Max Quantity Cap"), prompt: t("Qty `0..20` সীমার বাইরে না যায়।", "Clamp quantities cleanly.") }] },
      nextBridge: { text: t("এরপর শিখো **Functional DI (`inject()`), Lazy Routing ও Typed Reactive Forms**!", "Next: `inject()`, DI scoping pitfalls, lazy routes, and typed Reactive Forms!"), nextSlug: "angular-di-routing-reactive-forms", nextTitle: t("DI, Routing & Forms", "DI, Routing & Forms") },
    },
  },

  // =========================================================================
  // 3. L3–L4: DI (`inject()`), Lazy Routing & Typed Reactive Forms
  // =========================================================================
  {
    slug: "angular-di-routing-reactive-forms",
    stageId: 9,
    order: 942,
    codeMode: "polyglot-backend",
    title: t(
      "Angular L3–L4: Functional DI (`inject()`), Lazy Routing ও Typed Reactive Forms",
      "Angular L3–L4: Dependency Injection, Lazy Routing & Typed Reactive Forms",
    ),
    shortTitle: t("DI, Routing & Forms", "DI, Routing & Forms"),
    summary: t(
      "`inject()` ফাংশনাল DI, `providedIn: 'root'` বনাম কম্পোনেন্ট-স্কোপ সার্ভিস লিক, `loadComponent` + Route Input Binding, এবং শূন্য `any`-সহ Typed Reactive Forms + `toSignal()`।",
      "Master hierarchical Angular DI with `inject()`, avoid duplicate service instances, ship lazy routes via `loadComponent`, and build strictly typed Reactive Forms connected to Signals.",
    ),
    readMinutes: 22,
    difficulty: "Intermediate",
    prerequisites: ["angular-signals-reactivity-zoneless"],
    whyItMatters: t(
      "একটি বড় এন্টারপ্রাইজ অ্যাপে ভুল জায়গায় `providers: [AuthService]` লিখলে একই অ্যাপে ২টি আলাদা AuthService তৈরি হয়ে যায় — লগইন করেও আরেক পেজে ইউজার logged-out দেখায়!",
      "Misplacing `providers: [StateService]` on a lazy feature or component silently splits your singleton state in two—one of Angular's most infamous production bugs.",
    ),
    mentalModel: {
      heading: t("কেন্দ্রীয় পাসপোর্ট অফিস (`root`) বনাম শাখা অফিস (`component provider`)", "Global Singleton vs Branch-Local Service"),
      paragraphs: [
        t(
          "**`providedIn: 'root'`:** পুরো অ্যাপে ঠিক **১টি** ইনস্ট্যান্স। ব্যবহার না হলে প্রোডাকশন বান্ডেল থেকে বাদ পড়ে (tree-shakeable)।",
          "**`providedIn: 'root'`:** Exactly one shared singleton across the entire app, tree-shakeable if unused.",
        ),
        t(
          "**Component `providers: [Foo]`:** প্রতিটি কম্পোনেন্ট মাউন্টে **নতুন** ইনস্ট্যান্স। এটি উইজার্ড/ফর্ম-ড্রাফটের মতো অস্থায়ী স্কোপের জন্য দারুণ, কিন্তু গ্লোবাল Auth বা Cart-এর জন্য মারাত্মক ভুল!",
          "**Element Injector:** Creates a fresh instance per component subtree—ideal for local wizard state, dangerous for auth/cart singletons.",
        ),
      ],
      analogy: t("পুরো শহরে ১টা ব্যাংক ডাটাবেস (`root`) থাকা উচিত; প্রতিটি বুথে আলাদা খাতা (`providers`) রাখলে এক বুথে টাকা জমা দিলে অন্য বুথে `0` দেখাবে!", "One shared ledger per app (`root`) vs a separate notebook per desk (`component providers`)."),
    },
    predictPuzzle: {
      prompt: t("একটি `OrderCartService`-এ `providedIn: 'root'` আছে। কিন্তু তুমি `CheckoutComponent`-এও `providers: [OrderCartService]` লিখে ফেলেছ। কার্টে ৩টি আইটেম রেখে `/checkout` রুটে গেলে কয়টি আইটেম দেখাবে?", "Your `OrderCartService` uses `providedIn: 'root'`, yet `CheckoutComponent` also lists `providers: [OrderCartService]`. User adds 3 items and navigates to `/checkout`. How many items show up?"),
      answer: t("**০টি!** কারণ `CheckoutComponent` রুটের জন্য Angular একটি **ব্র্যান্ড-নিউ শ্যাডো ইনস্ট্যান্স** তৈরি করে ফেলেছে!", "**0!** Angular's hierarchical injector shadows the root singleton with a fresh empty instance scoped to `CheckoutComponent`!"),
    },
    visualizerId: "dotnet-pipeline",
    visualizerIntro: t("রুট ইনজেক্টর থেকে চাইল্ড রাউট ও কম্পোনেন্টে ডিপেন্ডেন্সি রেজল্যুশন ফ্লো দেখো।", "Trace hierarchical resolution from EnvironmentInjector down to component element injectors."),
    codeExample: {
      title: t("`inject()` + Typed `NonNullableFormBuilder` + `loadComponent`", "Typed Reactive Form & Lazy Standalone Route"),
      description: t("Strict TypeScript ফর্ম মডেল ও জিরো-boilerplate রাউট ইনপুট।", "Zero `any`, non-nullable form controls, and lazy route splitting."),
      typescript: {
        code: `import { Component, inject } from "@angular/core";
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { Routes } from "@angular/router";

export const APP_ROUTES: Routes = [
  {
    path: "orders/:orderId",
    loadComponent: () => import("./order-detail.component").then((m) => m.OrderDetailComponent),
  },
];

@Component({
  selector: "app-create-order",
  standalone: true,
  imports: [ReactiveFormsModule],
  template: \`
    <form [formGroup]="form" (ngSubmit)="submit()">
      <input formControlName="sku" />
      <input type="number" formControlName="qty" />
      <button [disabled]="form.invalid">Save</button>
    </form>
  \`,
})
export class CreateOrderComponent {
  private readonly fb = inject(NonNullableFormBuilder);
  readonly form = this.fb.group({
    sku: ["", [Validators.required, Validators.minLength(3)]],
    qty: [1, [Validators.required, Validators.min(1), Validators.max(50)]],
  });

  submit() {
    if (this.form.invalid) return;
    const payload = this.form.getRawValue(); // typed: { sku: string; qty: number }
    console.log("POST /api/orders", payload);
  }
}`,
        note: t("`form.getRawValue()` সব ফিল্ড (এমনকি `disabled` ফিল্ডও!) স্ট্রিক্ট টাইপসহ ফেরত দেয়, আর `NonNullableFormBuilder` reset করলে `null` নয় বরং ডিফল্ট মানে ফেরে।", "`getRawValue()` preserves disabled fields and avoids partial-undefined surprises."),
        runCmd: "ng build",
      },
      python: {
        code: "# Matching server-side validation — never trust client validators!\nfrom pydantic import BaseModel, Field\nclass CreateOrderDto(BaseModel):\n    sku: str = Field(min_length=3)\n    qty: int = Field(ge=1, le=50)",
        note: t("ক্লায়েন্ট ভ্যালিডেশন শুধু UX; আসল সুরক্ষা সবসময় সার্ভারে (Zod/FluentValidation/Pydantic)।", "Client validation is UX; backend validation is security."),
        runCmd: "pytest",
      },
      go: {
        code: "// Go handler guard mirroring form bounds\nif len(req.SKU) < 3 || req.Qty < 1 || req.Qty > 50 {\n    http.Error(w, \"invalid order\", http.StatusBadRequest)\n    return\n}",
        note: t("একই বাউন্ডারি সার্ভারেও যাচাই করো।", "Mirror every form constraint on the backend."),
        runCmd: "go test ./...",
      },
    },
    keyTakeaways: [
      { title: t("`inject()` > Constructor DI", "Modern Functional `inject()`"), detail: t("টাইপ ইনফারেন্স ভালো, ইনহেরিটেন্স ও ফাংশনাল গার্ডে সরাসরি ব্যবহার করা যায়।", "Cleaner syntax that also powers functional route guards and interceptors.") },
      { title: t("Singleton মানেই `providedIn: 'root'`", "Guard Singleton Scope"), detail: t("কম্পোনেন্টে `providers` দিলেই নতুন কপি তৈরি হয় — ডুপ্লিকেট স্টেট বাগ থেকে সাবধান!", "Never re-provide a global singleton inside a child component.") },
      { title: t("`loadComponent` + `withComponentInputBinding`", "Lazy Routes & Input Binding"), detail: t("রাউট প্যারামিটার `:orderId` সরাসরি `input.required<string>()`-এ আসে।", "Bind route params directly to signal inputs instead of manual `ActivatedRoute` boilerplate.") },
    ],
    tradeoffColumns: ["Pattern", "Pros", "Pitfall"],
    tradeoffs: [
      { label: t("`form.value` vs `getRawValue()`", "`form.value` vs `getRawValue()`"), c: t("`getRawValue()` সব ফিল্ড ও `disabled` ফিল্ড ধরে", "`getRawValue()` returns complete strict shape"), rust: t("`form.value`-এ disabled ফিল্ড উধাও হয়ে `undefined` হয়", "`form.value` silently omits disabled controls"), csharp: t("API payload সাবমিশন", "Every submit handler") },
      { label: t("Lazy `loadComponent`", "Lazy `loadComponent`"), c: t("প্রথম লোড ছোট রাখে (LCP ভালো)", "Cuts initial JS payload"), rust: t("ভুল `providers` দিলে স্টেট ভাগ হয়", "Eager barrel imports can defeat splitting"), csharp: t("প্রতিটি পেজ রুট", "Feature routes") },
    ],
    quiz: [
      { id: "ang-03-q1", question: t("`OrderService`-এ `providedIn: 'root'` থাকা সত্ত্বেও `AdminComponent`-এ `providers: [OrderService]` যোগ করলে কী হয়?", "Adding `providers: [OrderService]` to `AdminComponent` while it already has `providedIn: 'root'` does what?"), options: [t("কোনো পরিবর্তন নেই", "No change"), t("`AdminComponent` সাবট্রির জন্য আলাদা নতুন ইনস্ট্যান্স তৈরি হয়ে স্টেট ভাগ হয়ে যায়", "Creates a separate shadowed instance for `AdminComponent` and its children"), t("কম্পাইল এরর দেয়", "Compile error"), t("সার্ভিস দ্রুত হয়", "Improves memory speed")], correctIndex: 1, explanation: t("এটাই Angular DI-এর সবচেয়ে বড় সাইলেন্টিস্ট ট্র্যাপ — শেয়ার্ড স্টেট সার্ভিস কখনোই কম্পোনেন্ট `providers`-এ লিখবে না।", "Hierarchical element injectors always shadow parent/root tokens.") },
      { id: "ang-03-q2", question: t("একটি ফর্মে `country` ফিল্ড `disabled` রাখা আছে, কিন্তু `POST /api/orders`-এ `country` যায়নি! কেন?", "A disabled `country` field is missing from the JSON sent to `/api/orders`. Why?"), options: [t("CORS ব্লক করেছে", "CORS dropped it"), t("`this.form.value` disabled কন্ট্রোল বাদ দেয় — `getRawValue()` লাগবে", "`form.value` excludes disabled controls; use `form.getRawValue()`"), t("HttpClient string বাদ দেয়", "HttpClient strips strings"), t("Validator ভুল", "Validator error")], correctIndex: 1, explanation: t("Disabled ফিল্ডসহ সম্পূর্ণ অবজেক্ট পেতে `form.getRawValue()` ব্যবহার করো।", "`getRawValue()` includes disabled controls with full strict typing.") },
      { id: "ang-03-q3", question: t("Angular-এর `form.reset()` কল করলে `NonNullableFormBuilder` কী দেয়?", "What does `form.reset()` set a control created with `NonNullableFormBuilder` to?"), options: [t("`null`", "`null`"), t("শুরুতে দেওয়া ডিফল্ট মান (যেমন `\"\"` বা `1`)", "Its initial non-null default value"), t("`undefined`", "`undefined`"), t("এরর থ্রো করে", "Throws an error")], correctIndex: 1, explanation: t("তাই TypeScript-এ `string | null` নাল-চেক করার ঝামেলা কমে।", "Non-nullable controls restore their original initial value on reset.") },
      { id: "ang-03-q4", question: t("একটি বড় ফিচার রুট `loadComponent` দিয়ে lazy করার পরও মেইন বান্ডেল সাইজ কমছে না! সবচেয়ে সম্ভাব্য কারণ কী?", "After converting a route to `loadComponent`, the main bundle didn't shrink at all. Most likely cause?"), options: [t("CSS ফাইল বড়", "Large CSS"), t("রুট কম্পোনেন্টটি অন্য কোথাও সরাসরি (static import) ইমপোর্ট করা আছে", "The component is statically imported elsewhere (e.g., barrel file or parent `imports`)"), t("Signal ব্যবহার করা হয়েছে", "Using Signals"), t("`ng serve` বাগ", "Dev server issue")], correctIndex: 1, explanation: t("একটি জায়গাতেও static import থাকলেই bundler ওটিকে মূল চাঙ্কে টেনে নেয়।", "Any eager import defeats dynamic `import()` code splitting.") },
    ],
    furtherReading: [REF_ANG_ROOT, REF_ANG_TEST],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট শব্দকোষ", "Pre-Flight Glossary"), intro: t("৩টি মূল শব্দ:", "Key concepts:"), terms: [{ term: "Hierarchical DI", meaning: t("Node → Parent → Route → Root ক্রমে ডিপেন্ডেন্সি খোঁজার নিয়ম।", "Tree-based injector lookup from element up to root.") }, { term: "`loadComponent`", meaning: t("ইউজার রুটে ঢুকলেই শুধু ওই JS চাঙ্ক ডাউনলোড করা।", "Lazy dynamic import for standalone route components.") }, { term: "`getRawValue()`", meaning: t("Disabled ফিল্ডসহ সম্পূর্ণ টাইপ-সেফ ফর্ম মান।", "Full typed snapshot including disabled controls.") }] },
      naiveExample: { heading: t("Naive Bug: Shadowed Service + Missing Disabled Field", "Naive Bug: Duplicated Service Scope"), intro: t("দুটি পেজ আলাদা মেমোরি দেখছে!", "Two routes silently read two different service instances."), lang: "typescript", code: "@Component({\n  standalone: true,\n  providers: [AuthSessionStore], // SHADOWS root singleton!\n  template: `...`,\n})\nexport class BillingPage {}", output: "User logs in at /login, visits /billing -> shows 'Guest'!", whyItFailed: [t("`AuthSessionStore` রুট সিঙ্গলটন হওয়া সত্ত্বেও `providers`-এ আবার দেওয়ায় নতুন ফাঁকা স্টোর বানানো হয়েছে।", "Element-level `providers` creates a fresh isolated instance per mount.")] },
      microSteps: [
        { stepTitle: t("১. `inject()` সার্ভিস", "1. Functional Injection"), explain: t("ক্লাস ফিল্ডেই `private readonly api = inject(OrdersApi);` লেখো।", "Inject dependencies directly as `private readonly` fields."), lang: "typescript", code: "private readonly api = inject(OrdersApi);", output: "Clean DI wiring", breakdown: [t("ফিল্ড-লেভেল টাইপ ইনফারেন্স", "Strong type inference")] },
        { stepTitle: t("২. Lazy Route + Input Binding", "2. Route Input Binding"), explain: t("`provideRouter(routes, withComponentInputBinding())` চালু করে `orderId = input.required<string>()` নাও।", "Bind route parameters directly to signal inputs."), lang: "typescript", code: "readonly orderId = input.required<string>();", output: "Zero ActivatedRoute subscribe boilerplate", breakdown: [t("স্বয়ংক্রিয় আনসাবস্ক্রাইব", "Zero leak risk")] },
        { stepTitle: t("৩. Non-Nullable Form", "3. Typed Reactive Form"), explain: t("`NonNullableFormBuilder` ও `getRawValue()` ব্যবহার করো।", "Guarantee strict types across submit and reset."), lang: "typescript", code: "const dto = this.form.getRawValue();", output: "Strict `{ sku: string; qty: number }`", breakdown: [t("শূন্য `any`", "Zero `any` escapes")] },
      ],
      traps: [
        { title: t("Trap 1: Shadowing Root Singletons", "Element Provider Shadows Root"), severity: "crash", lang: "typescript", incorrectCode: "providers: [UserSessionService]", errorOutput: "Silent split-brain state across routes", correctCode: "// Remove from component providers; keep providedIn: 'root'", explanation: t("গ্লোবাল স্টেট শুধু `providedIn: 'root'` রাখো।", "Reserve component providers strictly for isolated per-instance stores.") },
        { title: t("Trap 2: Relying on Route Guard Alone", "Client Guard ≠ Security"), severity: "security", lang: "typescript", incorrectCode: "canActivate: [() => inject(Auth).role() === 'admin']", errorOutput: "Bypassable in DevTools if backend API lacks `[Authorize(Roles = \"Admin\")]`!", correctCode: "// Keep guard for UX AND enforce authorization on every .NET endpoint", explanation: t("ব্রাউজারের গার্ড শুধু UX নেভিগেশনের জন্য; আসল অ্যাক্সেস কন্ট্রোল সার্ভারে হতেই হবে।", "Always enforce authorization strictly on the server API.") },
        { title: t("Trap 3: Disabled Form Value Lost", "`form.value` Drops Disabled Controls"), severity: "crash", lang: "typescript", incorrectCode: "this.api.save(this.form.value);", errorOutput: "400 Bad Request: missing required field 'currency'", correctCode: "this.api.save(this.form.getRawValue());", explanation: t("`getRawValue()` disabled কন্ট্রোলও অন্তর্ভুক্ত করে।", "Always serialize with `getRawValue()` on submission.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ প্রোব", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Expectations:"), blocks: [{ title: t("Mid → Staff+", "Depth"), body: t("**Mid:** `inject()` বনাম constructor DI? **Senior:** Lazy feature route-এ `providers` দিলে কী হয় (`EnvironmentInjector`)? **Staff+:** বড় মাল্টি-টিম Angular মনোরিপোতে `strictTemplates` ও ESLint boundary rule দিয়ে কোন আর্কিটেকচারাল গার্ডরেইল বসাবে?", "Use ESLint / Nx module boundaries so feature A cannot import feature B's private internals.") }], checklist: [t("কোনো রুট সিঙ্গলটন কম্পোনেন্টে re-provide হয়নি।", "No shadowed root singletons."), t("সব সাবমিশনে `getRawValue()` ও সার্ভার-সাইড ভ্যালিডেশন আছে।", "Both `getRawValue()` and backend validation present.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Lazy Order Editor", "Mini Challenge: Typed Order Editor"), prompt: t("`orders/:id` lazy route বানাও, `input.required<string>()` দিয়ে আইডি নাও, এবং NonNullable Form + custom validator বানাও।", "Create a lazy `orders/:id` form with signal route input, custom cross-field validator, and disabled currency field."), hint: t("`withComponentInputBinding()` চালু করে `id` পরীক্ষা করো।", "Enable `withComponentInputBinding()` in `app.config.ts`."), lang: "typescript", sampleSolution: "// provideRouter(routes, withComponentInputBinding())", variationTwists: [{ title: t("Dirty Guard", "Unsaved Changes Guard"), prompt: t("`canDeactivate` দিয়ে না-সেভ করা ফর্ম ছেড়ে যাওয়া ঠেকাও।", "Warn before navigating away from a dirty form.") }, { title: t("Disabled Field", "Verify Payload"), prompt: t("`getRawValue()` দিয়ে disabled `currency` ফিল্ড পাঠাও।", "Verify disabled field appears in payload.") }] },
      nextBridge: { text: t("এরপর শিখো **`HttpInterceptorFn`, `httpResource()` ও RxJS Race-Condition Prevention**!", "Next: functional HTTP interceptors, signal-backed `httpResource`, and RxJS cancellation!"), nextSlug: "angular-httpclient-rxjs-httpresource", nextTitle: t("HTTP, RxJS & httpResource", "HTTP, RxJS & httpResource") },
    },
  },

  // =========================================================================
  // 4. L4–L5: HttpClient, Interceptors, httpResource & RxJS Traps
  // =========================================================================
  {
    slug: "angular-httpclient-rxjs-httpresource",
    stageId: 9,
    order: 943,
    codeMode: "polyglot-backend",
    title: t(
      "Angular L4–L5: `HttpInterceptorFn`, `httpResource()`, `takeUntilDestroyed` ও RxJS রেস-কন্ডিশন",
      "Angular L4–L5: HttpInterceptorFn, httpResource & RxJS Operator Traps",
    ),
    shortTitle: t("HTTP, RxJS & httpResource", "HTTP, RxJS & httpResource"),
    summary: t(
      "ফাংশনাল ইন্টারসেপ্টর দিয়ে CSRF/Correlation/401 হ্যান্ডলিং, নতুন `httpResource()` দিয়ে সিগন্যাল-ভিত্তিক ফেচিং, আর সার্চ ও পেমেন্টে `switchMap` বনাম `concatMap`/`exhaustMap` না জানলে যে রেস বাগ হয়!",
      "Harden API calls with `HttpInterceptorFn`, reactive `httpResource()` auto-cancellation, `takeUntilDestroyed()`, and choosing `switchMap`, `concatMap`, or `exhaustMap` correctly.",
    ),
    readMinutes: 25,
    difficulty: "Intermediate",
    prerequisites: ["angular-di-routing-reactive-forms"],
    whyItMatters: t(
      "সার্চ বক্সে দ্রুত টাইপ করলে পুরোনো স্লো রেসপন্স নতুন ফলাফলকে ওভাররাইট করে (`switchMap` ছাড়া)। আর পেমেন্ট বাটনে ডাবল-ক্লিক করলে `switchMap` দিলেও ১ম চার্জ সার্ভারে শেষ হয়ে যায় — ওখানে লাগে **`exhaustMap`**!",
      "Wrong RxJS flattening causes stale search overwrites or double-charged credit cards. `httpResource()` automates stale read cancellation while `exhaustMap` guards mutation buttons.",
    ),
    mentalModel: {
      heading: t("৩টি ফোন লাইনের নিয়ম: `switchMap` vs `concatMap` vs `exhaustMap`", "Three Flattening Operator Rules"),
      paragraphs: [
        t("**`switchMap` (Search/GET):** নতুন প্রশ্ন এলে পুরোনো কল **বাতিল** করো — শুধু লেটেস্ট উত্তর চাই।", "**`switchMap`:** Cancels stale in-flight GETs on newer input (typeahead, filters)."),
        t("**`concatMap` (Ordered Writes):** আগেরটা শেষ না হওয়া পর্যন্ত পরেরটা লাইনে দাঁড়াবে — অর্ডার অক্ষুণ্ণ থাকে।", "**`concatMap`:** Queues calls sequentially to preserve write order."),
        t("**`exhaustMap` (Pay/Login Button):** একটা কল চলতে থাকলে নতুন ক্লিক **উপেক্ষা** করো — ডাবল চার্জ অসম্ভব!", "**`exhaustMap`:** Ignores duplicate clicks while one request is already in flight."),
      ],
      analogy: t("দোকানের অর্ডার পাল্টাতে চাইলে `switchMap` (পুরোনো চা বাদ), লাইনে ৫টা বিল প্রিন্ট করতে `concatMap`, আর লিফটের কল বাটনে বারবার চাপলে `exhaustMap`!", "Search cancels old calls (`switchMap`); printing queues (`concatMap`); elevator button ignores frantic mashing (`exhaustMap`)."),
    },
    predictPuzzle: {
      prompt: t("একজন ইউজার 'Pay \$500' বাটনে ০.২ সেকেন্ডে ২ বার ক্লিক করল। ডেভেলপার `switchMap` ব্যবহার করেছে। সার্ভারে কয়টি পেমেন্ট রিকোয়েস্ট যাবে?", "A user double-clicks 'Pay $500' within 200ms. The handler uses `switchMap`. How many charges can hit the server?"),
      answer: t("**২টিই চার্জ হতে পারে!** `switchMap` ব্রাউজারের সংযোগ কাটে, কিন্তু ১ম POST রিকোয়েস্ট ততক্ষণে সার্ভারে ঢুকে পেমেন্ট প্রসেস করে ফেলে! সমাধান: **`exhaustMap` + Server `Idempotency-Key`**।", "**Potentially both!** `switchMap` aborts client observation, NOT an already-received server POST transaction. Use **`exhaustMap` + backend `Idempotency-Key`**!"),
    },
    visualizerId: "auth-trace-flow",
    visualizerIntro: t("রিকোয়েস্ট → `HttpInterceptorFn` → BFF → API → এরর ম্যাপিং ফ্লো দেখো।", "Trace outgoing correlation headers, credentials, and retry/refresh guards through interceptors."),
    codeExample: {
      title: t("`httpResource()` + Functional `HttpInterceptorFn`", "Signal `httpResource()` & Credentials Interceptor"),
      description: t("সিগন্যাল বদলালে অটো-ফেচ ও পুরোনো রিকোয়েস্ট ক্যানসেল + কুকি ক্রেডেনশিয়াল ও ট্রেস হেডার।", "Reactive GET cancellation plus BFF-ready interceptor."),
      typescript: {
        code: `import { HttpInterceptorFn, httpResource } from "@angular/common/http";
import { Component, signal } from "@angular/core";

export const bffCredentialsInterceptor: HttpInterceptorFn = (req, next) => {
  const cloned = req.url.startsWith("/api/")
    ? req.clone({ withCredentials: true, setHeaders: { "X-Requested-With": "Angular" } })
    : req;
  return next(cloned);
};

interface OrderItem { id: string; sku: string; }

@Component({
  selector: "app-order-search",
  standalone: true,
  template: \`
    <input [value]="query()" (input)="query.set($any($event.target).value)" />
    @if (orders.isLoading()) { <p>Loading...</p> }
    @else if (orders.error()) { <p>Failed to load orders.</p> }
    @else {
      @for (o of orders.value() ?? []; track o.id) { <div>{{ o.sku }}</div> }
    }
  \`,
})
export class OrderSearchComponent {
  query = signal("");
  orders = httpResource<OrderItem[]>(() => \`/api/orders?q=\${encodeURIComponent(this.query())}\`);
}`,
        note: t("`withCredentials: true` শুধু নিজেদের `/api/` পথেই দাও — থার্ড-পার্টি URL-এ দিলে কুকি লিক ও CORS এরর হবে!", "Scope `withCredentials` strictly to your own BFF origin paths."),
        runCmd: "ng test",
      },
      python: {
        code: "# Matching server CSRF / X-Requested-With & correlation check\n# Always pair SameSite cookies with explicit CSRF header on mutations",
        note: t("BFF কুকি ব্যবহারে CSRF প্রতিরক্ষা বাধ্যতামূলক।", "Pair cookie auth with CSRF defense."),
        runCmd: "pytest",
      },
      go: {
        code: "// Go CORS middleware: never combine Allow-Origin:* with Credentials:true!\nw.Header().Set(\"Access-Control-Allow-Credentials\", \"true\")\nw.Header().Set(\"Access-Control-Allow-Origin\", \"https://app.example.com\")",
        note: t("Credentials চালু থাকলে wildcard origin `*` ব্রাউজার রিজেক্ট করে।", "Browsers reject wildcard origins alongside credentials."),
        runCmd: "go test ./...",
      },
    },
    keyTakeaways: [
      { title: t("Read-এ `httpResource()` বা `switchMap`", "Auto-Cancel Stale Reads"), detail: t("`query()` বদলালেই পুরোনো GET নিজেই abort হয় — শূন্য race overwrite।", "Cancelling stale GETs prevents out-of-order UI flickers.") },
      { title: t("Write/Pay-এ `exhaustMap` + Idempotency", "Double-Click Safe Writes"), detail: t("`switchMap` দিয়ে কখনোই পেমেন্ট/POST কন্ট্রোল করবে না।", "Never use `switchMap` for non-idempotent mutations.") },
      { title: t("`takeUntilDestroyed()` বাধ্যতামূলক", "Zero Memory Leaks"), detail: t("কম্পোনেন্ট destroy হওয়ার পরও সাবস্ক্রিপশন বেঁচে থাকলে লিক ও ডাবল কল হয়।", "Tie manual `.subscribe()` streams to component lifecycle.") },
    ],
    tradeoffColumns: ["Operator / Tool", "Behavior on New Event", "Best For"],
    tradeoffs: [
      { label: t("`httpResource()` / `switchMap`", "`httpResource()` / `switchMap`"), c: t("আগের GET বাতিল করে", "Cancels previous GET"), rust: t("নন-আইডেমপোটেন্ট POST-এ বিপজ্জনক", "Dangerous for payments"), csharp: t("Search, Filters, Detail fetch", "Reads & lookups") },
      { label: t("`exhaustMap`", "`exhaustMap`"), c: t("চলমান কল শেষ না হওয়া পর্যন্ত নতুনটা বাদ", "Ignores new triggers while busy"), rust: t("রিয়েল-টাইম সার্চে শেষ কীওয়ার্ড মিস", "Misses final keystroke in search"), csharp: t("Submit, Pay, Login", "Duplicate-sensitive actions") },
      { label: t("`concatMap`", "`concatMap`"), c: t("লাইনে দাঁড় করিয়ে ক্রম অনুযায়ী চালায়", "Executes strictly in order"), rust: t("ধীর কলের জন্য কিউ বড় হয়", "Head-of-line delay if slow"), csharp: t("Ordered audit/step saves", "Sequential writes") },
    ],
    quiz: [
      { id: "ang-04-q1", question: t("পেমেন্ট সাবমিট বাটনে ডাবল-ক্লিক ঠেকাতে কোন RxJS অপারেটর ব্যবহার করবে?", "Which RxJS operator protects a 'Pay Now' button against double-click submissions?"), options: [t("`switchMap`", "`switchMap`"), t("`exhaustMap`", "`exhaustMap`"), t("`mergeMap`", "`mergeMap`"), t("`shareReplay`", "`shareReplay`")], correctIndex: 1, explanation: t("`exhaustMap` প্রথম পেমেন্ট শেষ না হওয়া পর্যন্ত নতুন ক্লিক উপেক্ষা করে; পাশাপাশি সার্ভারে `Idempotency-Key` দাও।", "Always pair client `exhaustMap` with server-side idempotency.") },
      { id: "ang-04-q2", question: t("একটি `HttpInterceptorFn` সব রিকোয়েস্টে `withCredentials: true` এবং `Authorization` হেডার যোগ করছে — থার্ড-পার্টি CDN/API-তে কী ঝুঁকি?", "An interceptor attaches `withCredentials: true` and bearer tokens to ALL outgoing URLs. What is the risk?"), options: [t("কোনো ঝুঁকি নেই", "Zero risk"), t("টোকেন/কুকি থার্ড-পার্টি সার্ভারে **লিক** হয়ে যায় ও CORS ফেইল করে", "Exfiltrates credentials to third-party origins and breaks CORS"), t("CSS ফাইল নষ্ট হয়", "Corrupts CSS"), t("সার্ভার দ্রুত হয়", "Faster requests")], correctIndex: 1, explanation: t("সবসময় `req.url.startsWith('/api/')` বা allowlisted origin চেক করো।", "Restrict auth headers and credentials strictly to allowlisted API origins.") },
      { id: "ang-04-q3", question: t("`401 Unauthorized` রিফ্রেশ ইন্টারসেপ্টরে ৫টি সমান্তরাল API কল একসাথে 401 পেলে কী করা উচিত?", "Five parallel API calls return `401` simultaneously when the access token expires. What should the refresh interceptor do?"), options: [t("৫ বার আলাদা রিফ্রেশ কল পাঠাবে", "Fire 5 separate refresh calls"), t("একটি শেয়ার্ড in-flight রিফ্রেশ স্ট্রিম (`shareReplay`) চালিয়ে বাকি ৪টি অপেক্ষা করাবে — এবং রিফ্রেশ এন্ডপয়েন্টে নিজে রি-ট্রাই করবে না!", "Deduplicate into a single in-flight refresh stream and exclude the refresh URL itself"), t("পেজ ইনফিনিট রিলোড করবে", "Reload page endlessly"), t("কনসোল লগ মুছে দেবে", "Clear console")], correctIndex: 1, explanation: t("Refreshing Token Rotation-এ সমান্তরাল রিফ্রেশ কল সেশন রিভোক করে দেয়!", "Concurrent refresh calls break rotating refresh tokens and trigger forced logouts.") },
      { id: "ang-04-q4", question: t("`httpResource()` ব্যবহারের বড় সুবিধা কী?", "What does `httpResource()` give you out of the box compared to manual `HttpClient.get().subscribe()`?"), options: [t("GraphQL কম্পাইল করে", "Compiles GraphQL"), t("সিগন্যাল-ভিত্তিক loading/error/value স্টেট ও ডিপেন্ডেন্সি বদলালে অটো-ক্যান্সেলেশন", "Signal-based `isLoading`/`error`/`value` plus automatic abort of stale requests"), t("DB ট্রানজ্যাকশন চালায়", "Runs SQL transactions"), t("CSS ইনলাইন করে", "Inlines CSS")], correctIndex: 1, explanation: t("`httpResource()` `HttpClient` ইন্টারসেপ্টরের সাথেও কাজ করে এবং `HttpTestingController` দিয়ে টেস্ট করা যায়।", "Works seamlessly with interceptors and `HttpTestingController`.") },
    ],
    furtherReading: [REF_ANG_HTTP, REF_ANG_RESOURCE],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট শব্দকোষ", "Pre-Flight Glossary"), intro: t("৩টি মূল ধারণা:", "Key concepts:"), terms: [{ term: "`HttpInterceptorFn`", meaning: t("প্রতিটি HTTP কল সার্ভারে যাওয়ার আগে ও ফেরত আসার পরে হেডার/এরর হ্যান্ডেল করার ফাংশন।", "Functional pipeline middleware for Angular HTTP calls.") }, { term: "`httpResource`", meaning: t("সিগন্যাল-ভিত্তিক রিঅ্যাক্টিভ GET রিসোর্স — অটো abort সহ।", "Signal-backed reactive fetch primitive built on `HttpClient`.") }, { term: "`takeUntilDestroyed`", meaning: t("কম্পোনেন্ট destroy হলেই RxJS স্ট্রিম বন্ধ করার হেল্পার।", "Lifecycle-bound operator preventing leaked subscriptions.") }] },
      naiveExample: { heading: t("Naive Bug: Uncancelled Search + Nested Subscribe", "Naive Bug: Nested Subscribe & Race Overwrite"), intro: t("স্লো 'a' রেসপন্স দ্রুত 'abc' রেসপন্সকে মুছে ফেলে!", "Old slow query 'a' arrives late and overwrites 'abc' results."), lang: "typescript", code: "onInput(q: string) {\n  this.http.get('/api/items?q=' + q).subscribe(r => this.items.set(r));\n}", output: "User typed 'abc' -> sees results for 'a'!", whyItFailed: [t("প্রতিটি কি-স্ট্রোক আলাদা স্বাধীন GET পাঠাচ্ছে — আগেরটা বাতিল করার কোনো ব্যবস্থা নেই।", "Responses resolve out of order because previous GETs are never aborted.")] },
      microSteps: [
        { stepTitle: t("১. `provideHttpClient(withFetch(), withInterceptors([...]))`", "1. Wire Functional Interceptors"), explain: t("Fetch ব্যাকএন্ড (SSR-friendly) ও স্কোপড ইন্টারসেপ্টর চালু করো।", "Enable Fetch adapter and scoped credentials/error interceptors."), lang: "typescript", code: "provideHttpClient(withFetch(), withInterceptors([bffCredentialsInterceptor]))", output: "SSR-safe HTTP pipeline", breakdown: [t("কুকি/CSRF সুরক্ষা", "Scoped credentials")] },
        { stepTitle: t("২. `httpResource` দিয়ে Read", "2. Reactive GET via `httpResource`"), explain: t("`query()` সিগন্যাল বদলালেই পুরোনো GET বাতিল হয়ে নতুনটা শুরু হবে।", "Automatically tracks signal dependencies and aborts stale calls."), lang: "typescript", code: "orders = httpResource<OrderItem[]>(() => `/api/orders?q=${this.query()}`);", output: "Race-free search results", breakdown: [t("জিরো manual unsubscribe", "Auto-cleaned lifecycle")] },
        { stepTitle: t("৩. `exhaustMap` দিয়ে Submit", "3. Guard Mutations"), explain: t("POST বাটনে `exhaustMap` + `Idempotency-Key` হেডার রাখো।", "Block duplicate clicks and send idempotency keys."), lang: "typescript", code: "submit$.pipe(exhaustMap(dto => this.api.create(dto)), takeUntilDestroyed())", output: "Single charge under double-click", breakdown: [t("ডাবল-চার্জ প্রুফ", "Safe mutation path")] },
      ],
      traps: [
        { title: t("Trap 1: Infinite 401 Refresh Loop", "Interceptor Retries `/refresh` on 401"), severity: "crash", lang: "typescript", incorrectCode: "if (err.status === 401) return refresh().pipe(switchMap(() => next(req)));", errorOutput: "Browser DDoSs /api/auth/refresh forever when refresh cookie expires!", correctCode: "if (err.status === 401 && !req.url.includes('/auth/refresh')) { /* single-flight refresh */ }", explanation: t("`/auth/refresh` নিজেই 401 দিলে সরাসরি লগইন পেজে পাঠাও — রি-ট্রাই নয়!", "Exclude auth endpoints from retry logic and single-flight concurrent refreshes.") },
        { title: t("Trap 2: Missing Error Handler Kills Stream", "Unhandled Error Kills `submit$`"), severity: "crash", lang: "typescript", incorrectCode: "click$.pipe(exhaustMap(() => this.api.pay())).subscribe();", errorOutput: "After one 500 error, clicking Pay does nothing forever!", correctCode: "click$.pipe(exhaustMap(() => this.api.pay().pipe(catchError(() => EMPTY)))).subscribe();", explanation: t("`catchError` সবসময় **inner** observable-এ দাও; বাইরে দিলে পুরো `click$` স্ট্রিম মরে যায়!", "Handle errors inside the inner pipe so the outer button stream stays alive.") },
        { title: t("Trap 3: `mergeMap` on Order Search", "Unbounded Out-of-Order Responses"), severity: "perf", lang: "typescript", incorrectCode: "search$.pipe(mergeMap(q => this.api.search(q)))", errorOutput: "Stale slow responses overwrite latest typing & flood API", correctCode: "search$.pipe(debounceTime(250), distinctUntilChanged(), switchMap(q => this.api.search(q)))", explanation: t("সার্চে সবসময় `debounceTime` + `switchMap` বা `httpResource`।", "Debounce and cancel stale reads cleanly.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ প্রোব", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Expectations:"), blocks: [{ title: t("Mid → Staff+", "Depth"), body: t("**Mid:** `switchMap` vs `exhaustMap` vs `concatMap`? **Senior:** Inner বনাম outer `catchError` বাগ কেন Pay বাটন অকেজো করে? **Staff+:** HTTP 429/503 রিট্রাইতে jitter-সহ exponential backoff ও `Idempotency-Key` ফ্রন্টএন্ড না BFF — কোথায় রাখা নিরাপদ?", "Keep retries bounded with jitter only on idempotent requests (`GET`/`PUT`/keyed `POST`), preferably coordinated near the BFF/gateway.") }], checklist: [t("কোনো `mergeMap`/`switchMap` পেমেন্টে ব্যবহৃত হয়নি।", "Mutations guarded by `exhaustMap` + idempotency."), t("সব ইন্টারসেপ্টর origin-scoped।", "Interceptors scoped to allowlisted URLs.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Safe Typeahead + Pay Guard", "Mini Challenge: Race-Free Search & Pay"), prompt: t("একটি সার্চ বক্স বানাও (`httpResource`) এবং একটি Pay বাটন বানাও (`exhaustMap` + inner `catchError` যাতে ৫০০ এলেও বাটন পুনরায় কাজ করে)।", "Implement both a stale-cancelling search box and a double-click-safe submit button that survives a simulated 500 error."), hint: t("২টি বাটন রেজাল্ট কাউন্টার দিয়ে টেস্ট করো।", "Count outgoing calls and verify recovery after error."), lang: "typescript", sampleSolution: "// inner pipe(catchError(err => { showToast(err); return EMPTY; }))", variationTwists: [{ title: t("RFC 9457 Toast", "ProblemDetails Parser"), prompt: t(".NET `ProblemDetails` JSON পার্স করে ফিল্ড-লেভেল এরর দেখাও।", "Display structured `title`, `detail`, and `errors` map.") }, { title: t("Single-Flight 401", "Refresh Deduplication"), prompt: t("৩টি সমান্তরাল 401-এ শুধু ১টি রিফ্রেশ কল যায় প্রমাণ করো।", "Deduplicate concurrent refreshes.") }] },
      nextBridge: { text: t("এরপর শিখো **`@defer`, SSR ও Incremental Hydration**!", "Next: declarative `@defer` islands, Event Replay, and Incremental Hydration!"), nextSlug: "angular-defer-ssr-incremental-hydration", nextTitle: t("@defer & Incremental Hydration", "@defer & Incremental Hydration") },
    },
  },

  // =========================================================================
  // 5. L5–L6: @defer, SSR, Event Replay & Incremental Hydration
  // =========================================================================
  {
    slug: "angular-defer-ssr-incremental-hydration",
    stageId: 9,
    order: 944,
    codeMode: "polyglot-backend",
    title: t(
      "Angular L5–L6: `@defer`, SSR `provideClientHydration`, Event Replay ও Incremental Hydration",
      "Angular L5–L6: `@defer`, SSR Event Replay & Incremental Hydration",
    ),
    shortTitle: t("@defer & Incremental Hydration", "@defer & Incremental Hydration"),
    summary: t(
      "হেভি চার্ট/এডিটরকে `@defer (on viewport)` দিয়ে আলাদা চাঙ্কে ভাঙা, SSR-এর সময় `localStorage`/`window` ক্র্যাশ ঠেকানো, এবং Event Replay + Incremental Hydration দিয়ে INP ও LCP সুপার-ফাস্ট করা।",
      "Slash initial JS and boost Core Web Vitals with `@defer`, server-safe browser checks, `withEventReplay()`, and `withIncrementalHydration()`.",
    ),
    readMinutes: 22,
    difficulty: "Advanced",
    prerequisites: ["angular-httpclient-rxjs-httpresource"],
    whyItMatters: t(
      "SSR ছাড়া বড় ড্যাশবোর্ডে ইউজার ২–৪ সেকেন্ড সাদা স্ক্রিন দেখে। আবার SSR চালিয়ে পুরো পেজ একবারে hydrate করলে `INP` বেড়ে যায় ও প্রথম ক্লিক হারিয়ে যেতে পারে!",
      "Heavy SPAs hurt LCP; eager full-page SSR hydration hurts INP and drops early clicks. `@defer` paired with Incremental Hydration solves both.",
    ),
    mentalModel: {
      heading: t("আগে দোকানের সাজানো ছবি (SSR) → ক্লিক করলে ওই টেবিলটিই শুধু চালু (Incremental Hydration)", "Pre-Rendered Shopfront, Hydrate Tables On Demand"),
      paragraphs: [
        t("**`@defer (on viewport)`:** স্ক্রিনে না আসা পর্যন্ত ওই ভারী কম্পোনেন্টের JS ডাউনলোডই হবে না।", "**`@defer`:** Splits standalone components, directives, and pipes into separate lazy chunks automatically."),
        t("**Event Replay:** হাইড্রেশন শেষ হওয়ার আগেই ইউজার ক্লিক করলে Angular ওই ক্লিক মনে রেখে হাইড্রেশনের পর রিপ্লে করে!", "**Event Replay:** Buffers early clicks before hydration completes so users never feel a dead button."),
        t("**Incremental Hydration:** `@defer (hydrate on interaction)` অংশটি ব্রাউজারে SSR HTML হিসেবেই থাকে, ক্লিক বা viewport-এ এলেই শুধু ওটুকু JS হাইড্রেট হয়!", "**Incremental Hydration:** Keeps below-the-fold SSR HTML inert until its trigger fires."),
      ],
      analogy: t("পুরো ১০ তলা বিল্ডিংয়ের লাইট একসাথে জ্বালাতে না গিয়ে ইউজার যেই রুমে ঢুকবে শুধু সেই রুমের সুইচ অন করা!", "Light up the room only when the visitor walks in."),
    },
    predictPuzzle: {
      prompt: t("একটি কম্পোনেন্টে `constructor() { this.theme = localStorage.getItem('theme'); }` লেখা আছে। Client-only মোডে দিব্যি চলছে। SSR চালু করতেই প্রোডাকশনে 500 ক্র্যাশ! কেন?", "Your app works fine in CSR. You turn on Angular SSR, and every request crashes with HTTP 500 on `localStorage.getItem('theme')`. Why?"),
      answer: t("সার্ভারে (Node.js) কোনো **`window` বা `localStorage` নেই**! সমাধান: `afterNextRender()` বা `isPlatformBrowser(platformId)` দিয়ে ব্রাউজার-অনলি কোড গার্ড করো।", "Node.js has no `window` or `localStorage`. Guard browser globals inside `afterNextRender()` or `isPlatformBrowser()`!"),
    },
    visualizerId: "deploy-rollout-strategies",
    visualizerIntro: t("প্রাথমিক লোড বনাম ডিফারড হাইড্রেশন ফ্লো বুঝে নাও।", "Compare eager full hydration vs incremental `@defer` activation stages."),
    codeExample: {
      title: t("`@defer` + Incremental Hydration + `afterNextRender`", "Incremental Hydration & SSR-Safe Browser Access"),
      description: t("হেভি চার্টকে আলাদা হাইড্রেটেবল আইল্যান্ডে রূপান্তর।", "Defer download & hydration until viewport or click while preventing SSR crashes."),
      typescript: {
        code: `import { Component, afterNextRender, signal } from "@angular/core";
import { bootstrapApplication, provideClientHydration, withEventReplay, withIncrementalHydration } from "@angular/platform-browser";

// In app.config.ts:
export const ssrProviders = [
  provideClientHydration(withEventReplay(), withIncrementalHydration()),
];

@Component({
  selector: "app-analytics",
  standalone: true,
  template: \`
    <p>Theme: {{ theme() }}</p>
    @defer (on viewport; hydrate on interaction) {
      <app-heavy-chart />
    } @placeholder (minimum 200ms) {
      <div class="skeleton">Sales chart loads when scrolled or clicked</div>
    } @loading (after 100ms; minimum 300ms) {
      <p>Loading chart...</p>
    } @error {
      <p>Could not load chart module.</p>
    }
  \`,
})
export class AnalyticsComponent {
  theme = signal("light");
  constructor() {
    afterNextRender(() => {
      this.theme.set(localStorage.getItem("theme") ?? "light");
    });
  }
}`,
        note: t("`@placeholder` না দিলে `on viewport` কোথায় পর্যবেক্ষণ করবে তা Angular বুঝবে না, আর `minimum` ফ্লিকার কমায়!", "Always provide `@placeholder` for viewport triggers and `minimum` to prevent spinner flicker."),
        runCmd: "ng build",
      },
      python: {
        code: "# Backend SSR safety note:\n# Never emit personalized HTML with Cache-Control: public!\nheaders = {\"Cache-Control\": \"private, no-store\"}",
        note: t("ব্যক্তিগত ডেটাযুক্ত SSR HTML কখনোই CDN-এ `public` ক্যাশ করবে না।", "Never CDN-cache user-specific SSR HTML as `public`."),
        runCmd: "python3 -c \"print('cache safe')\"",
      },
      go: {
        code: "// Always preserve TransferState / security headers on SSR responses\nw.Header().Set(\"Cache-Control\", \"private, no-store\")",
        note: t("লগড-ইন ইউজারের SSR আউটপুটে প্রাইভেট ক্যাশ হেডার বাধ্যতামূলক।", "Mark authenticated SSR responses private."),
        runCmd: "go test ./...",
      },
    },
    keyTakeaways: [
      { title: t("`afterNextRender()` দিয়ে ব্রাউজার API", "SSR-Safe Browser APIs"), detail: t("`window`/`document`/`localStorage` সরাসরি constructor বা `ngOnInit`-এ লিখবে না।", "Keep DOM and storage reads strictly inside `afterNextRender()`.") },
      { title: t("`withEventReplay()` + `withIncrementalHydration()`", "Zero Dropped Clicks"), detail: t("আর্লি ক্লিক সংরক্ষণ করে এবং অপ্রয়োজনীয় JS হাইড্রেশন বিলম্বিত করে।", "Buffer user interactions and hydrate subtrees lazily.") },
      { title: t("`TransferState` দিয়ে ডাবল ফেচ বন্ধ", "Avoid Duplicate Hydration Fetches"), detail: t("সার্ভারে ফেচ করা ডেটা ক্লায়েন্টে পুনরায় GET না করে ট্রান্সফার স্টেট থেকে নেয়।", "HTTP TransferCache prevents double API calls on startup.") },
    ],
    tradeoffColumns: ["Strategy", "LCP / JS Cost", "When to Avoid"],
    tradeoffs: [
      { label: t("`@defer (on viewport)`", "`@defer (on viewport)`"), c: t("ইনিশিয়াল বান্ডেল অনেক ছোট", "Massive bundle savings"), rust: t("Above-the-fold হিরো ইমেজে নয়!", "Never defer the LCP hero element"), csharp: t("Charts, comments, maps", "Below-the-fold widgets") },
      { label: t("CSR vs SSR + Hydration", "CSR vs SSR + Hydration"), c: t("SSR দ্রুত FCP ও SEO দেয়", "Fast FCP, SEO & rich previews"), rust: t("সার্ভার CPU খরচ ও `window` বাগ ঝুঁকি", "Requires Node SSR runtime & strict platform safety"), csharp: t("Public storefront, docs, catalog", "SEO & fast first paint") },
    ],
    quiz: [
      { id: "ang-05-q1", question: t("LCP (Largest Contentful Paint) হিরো ব্যানার কম্পোনেন্টকে `@defer (on idle)` করলে কী হবে?", "What happens if you wrap your above-the-fold LCP hero banner in `@defer (on idle)`?"), options: [t("LCP অনেক দ্রুত হবে", "LCP becomes faster"), t("LCP **খারাপ** হবে কারণ মূল কনটেন্ট হাইড্রেশনের পর আলাদা চাঙ্কে লোড হবে", "LCP gets worse because the hero waits for lazy JS loading and idle time"), t("SEO বাড়বে", "SEO improves"), t("কোনো প্রভাব নেই", "No effect")], correctIndex: 1, explanation: t("হিরো/LCP কনটেন্ট সবসময় ইগারলি রেন্ডার করো; শুধু নিচের বা ভারী উইজেট `@defer` করো।", "Never defer critical above-the-fold LCP content.") },
      { id: "ang-05-q2", question: t("SSR চলাকালীন `localStorage` নিরাপদে পড়ার সেরা আধুনিক Angular API কোনটি?", "Which Angular API safely runs browser-only code like reading `localStorage` without crashing SSR?"), options: [t("`ngOnInit()`", "`ngOnInit()`"), t("`afterNextRender()` (বা `isPlatformBrowser`)", "`afterNextRender()` (or `isPlatformBrowser`)"), t("`computed()`", "`computed()`"), t("`window.onload`", "`window.onload`")], correctIndex: 1, explanation: t("`afterNextRender` শুধু ব্রাউজারেই চলে — Node.js SSR-এ স্কিপ হয়।", "`afterNextRender` never executes on the server.") },
      { id: "ang-05-q3", question: t("`withEventReplay()` কী সমস্যার সমাধান করে?", "What user-facing bug does `withEventReplay()` fix during SSR hydration?"), options: [t("CSS রঙ ঠিক করে", "Fixes CSS colors"), t("হাইড্রেশন শেষের আগে ক্লিক করা বাটনের ইভেন্ট হারিয়ে যাওয়া ঠেকায়", "Records and replays early clicks triggered before hydration finishes"), t("API টাইমআউট বাড়ায়", "Increases API timeout"), t("JWT সাইন করে", "Signs JWTs")], correctIndex: 1, explanation: t("ধীর মোবাইলে ইউজার দ্রুত ক্লিক করলেও অ্যাপ সাড়া দেয়।", "Prevents 'dead click' frustration on slow networks.") },
      { id: "ang-05-q4", question: t("`@defer` ব্লকের ভেতরের কম্পোনেন্টটি যদি একই ফাইলে eager `imports`-এ বা বাইরে ব্যবহৃত হয় তবে কী হবে?", "If a component inside `@defer` is also eagerly imported elsewhere on the same page, what happens?"), options: [t("তবুও আলাদা চাঙ্ক হবে", "Still split into a lazy chunk"), t("অটোমেটিক মেইন বান্ডেলেই রয়ে যাবে — বান্ডেল সাইজ কমবে না!", "It stays bundled eagerly, losing the lazy-loading savings"), t("রানটাইম ক্র্যাশ", "Runtime crash"), t("Angular warning ছাড়া মুছে দেবে", "Silently deleted")], correctIndex: 1, explanation: t("ডিফারড কম্পোনেন্ট অবশ্যই standalone ও শুধু lazy পথেই ব্যবহৃত হতে হবে।", "Keep deferred subtrees free of eager references.") },
    ],
    furtherReading: [REF_ANG_DEFER, REF_ANG_SSR],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট শব্দকোষ", "Pre-Flight Glossary"), intro: t("৩টি মূল শব্দ:", "Key terms:"), terms: [{ term: "Hydration", meaning: t("সার্ভারের তৈরি স্ট্যাটিক HTML-এ ক্লায়েন্ট Angular ইভেন্ট ও স্টেট জোড়া লাগানো।", "Attaching live Angular reactivity to server-rendered DOM.") }, { term: "Event Replay", meaning: t("হাইড্রেশনের আগের ক্লিক জমা রেখে পরে চালানো।", "Buffering pre-hydration DOM events for replay.") }, { term: "TransferCache", meaning: t("SSR-এ আনা HTTP GET রেসপন্স ব্রাউজারে ডাবল-ফেচ ছাড়া পুনর্ব্যবহার।", "Serializing SSR GET payloads to skip duplicate client fetches.") }] },
      naiveExample: { heading: t("Naive Bug: SSR Crash + Authenticated CDN Leak", "Naive Bug: Reading `window` & Caching User HTML"), intro: t("SSR-এ 500 ক্র্যাশ ও ভুল ইউজারের ড্যাশবোর্ড দেখার ঝুঁকি!", "Server crash on `window` access or cross-user HTML caching."), lang: "typescript", code: "constructor() {\n  this.w = window.innerWidth; // ReferenceError on Node SSR!\n}", output: "ERROR ReferenceError: window is not defined (HTTP 500)", whyItFailed: [t("Node.js সার্ভারে কোনো ব্রাউজার DOM বা `window` অবজেক্ট থাকে না।", "Browser globals do not exist inside server rendering.")] },
      microSteps: [
        { stepTitle: t("১. `provideClientHydration`", "1. Enable Event Replay & Incremental Hydration"), explain: t("`app.config.ts`-এ দুটি ফিচারই যুক্ত করো।", "Configure both hydration flags together."), lang: "typescript", code: "provideClientHydration(withEventReplay(), withIncrementalHydration())", output: "Non-destructive hydration active", breakdown: [t("কম INP ও জিরো dead click", "Better INP")] },
        { stepTitle: t("২. `@defer` আইল্যান্ড", "2. Wrap Heavy Below-the-Fold UI"), explain: t("চার্ট/ম্যাপে `@defer (on viewport; hydrate on interaction)` ও `@placeholder` বসাও।", "Keep heavy subtrees dehydrated until needed."), lang: "typescript", code: "@defer (on viewport; hydrate on interaction) { <app-map /> } @placeholder { <div>Map</div> }", output: "Lazy chunk verified in `ng build`", breakdown: [t("বান্ডেল স্প্লিট", "Smaller main JS")] },
        { stepTitle: t("৩. `afterNextRender`", "3. Guard DOM & Storage"), explain: t("ব্রাউজার API শুধু `afterNextRender`-এ রাখো।", "Defer all browser API reads safely."), lang: "typescript", code: "afterNextRender(() => this.width.set(window.innerWidth));", output: "Zero SSR 500 errors", breakdown: [t("প্ল্যাটফর্ম-সেফ", "SSR clean")] },
      ],
      traps: [
        { title: t("Trap 1: Hydration Mismatch from `Date.now()`", "Non-Deterministic SSR Markup"), severity: "crash", lang: "typescript", incorrectCode: "template: `<span>{{ Date.now() }}</span>`", errorOutput: "NG0500: Hydration node mismatch between server and client", correctCode: "// Render server timestamp passed via signal/API or format in UTC deterministically", explanation: t("সার্ভার ও ক্লায়েন্টের HTML একরকম না হলে Angular পুরো নোড ফেলে রি-রেন্ডার করে।", "Keep initial server and client renders deterministic (avoid raw `Math.random()` / local-tz `Date`).") },
        { title: t("Trap 2: Caching Personalized SSR Output", "Cross-User Data Leak at CDN"), severity: "security", lang: "typescript", incorrectCode: "// CDN Cache-Control: public, max-age=300 on /account", errorOutput: "User B sees User A's rendered account dashboard!", correctCode: "// Emit Cache-Control: private, no-store on all authenticated SSR routes", explanation: t("ব্যক্তিগত SSR পেজ কখনোই শেয়ার্ড CDN-এ ক্যাশ করবে না।", "Only public unauthenticated pages may carry `public` cache headers.") },
        { title: t("Trap 3: Heavy Widget Without `@error`", "Offline Chunk Failure Silent UX"), severity: "crash", lang: "typescript", incorrectCode: "@defer (on viewport) { <app-chart /> }", errorOutput: "Network blip leaves blank frozen space forever", correctCode: "@defer (on viewport) { <app-chart /> } @error { <p>Retry chart load</p> }", explanation: t("নতুন ডিপ্লয়মেন্টে পুরোনো চাঙ্ক হ্যাশ হারালে `@error` ইউজারকে পরিষ্কার বার্তা দেয়।", "Always handle failed chunk loads gracefully.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ প্রোব", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Expectations:"), blocks: [{ title: t("Mid → Staff+", "Depth"), body: t("**Mid:** `@defer` ও Lazy Route-এর পার্থক্য? **Senior:** Angular hydration mismatch (NG0500) ডিবাগ করার উপায় কী? **Staff+:** ডিপ্লয়মেন্টের সময় ইউজারের পুরোনো ট্যাবে `@defer` চাঙ্ক `404` দিলে কীভাবে ভার্সন-স্কিউ (version skew) ঠেকাবে?", "Guard chunk skew with versioned asset retention on CDN for older deploys plus a friendly reload banner inside `@error`.") }], checklist: [t("LCP এলিমেন্ট কখনোই `@defer`-এ নেই।", "Hero element is eagerly rendered."), t("ব্যক্তিগত SSR রেসপন্স `private, no-store`।", "No authenticated HTML cached publicly.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: SSR-Safe Dashboard", "Mini Challenge: Deferred Chart Island"), prompt: t("একটি পেজে হিরো হেডার (eager) + নিচে হেভি লিস্ট/চার্ট (`@defer (on viewport)` + `@placeholder` + `@error`) ও `afterNextRender` থিম রিডার বানাও।", "Build an SSR-safe analytics shell pairing an eager header with a viewport-deferred chart island and browser-safe theme reader."), hint: t("`ng build` আউটপুটে আলাদা `chunk-*.js` তৈরি হয়েছে কিনা যাচাই করো।", "Inspect `ng build` output to verify a distinct lazy chunk."), lang: "typescript", sampleSolution: "// Verify lazy chunk appears in build stats table", variationTwists: [{ title: t("Event Replay", "Early Click Test"), prompt: t("Slow 3G থ্রটল করে হাইড্রেশনের আগে বাটন ক্লিক টেস্ট করো।", "Confirm early click replays cleanly.") }, { title: t("Chunk Error", "Simulate Offline"), prompt: t("Network অফলাইন করে `@error` ব্লক যাচাই করো।", "Verify graceful fallback UI.") }] },
      nextBridge: { text: t("এরপর আসল এন্টারপ্রাইজ সিস্টেম: **Angular Feature-Slice + .NET Modular Monolith/VSA + YARP BFF**!", "Next: integrating Angular cleanly with an ASP.NET Core Modular Monolith + YARP BFF!"), nextSlug: "angular-modular-architecture-dotnet-bff", nextTitle: t("Angular + .NET BFF Architecture", "Angular + .NET BFF Architecture") },
    },
  },

  // =========================================================================
  // 6. L6–L7: Feature-Slice Angular + ASP.NET Core Modular Monolith & YARP BFF
  // =========================================================================
  {
    slug: "angular-modular-architecture-dotnet-bff",
    stageId: 9,
    order: 945,
    codeMode: "polyglot-backend",
    title: t(
      "Angular L6–L7: Feature-Slice আর্কিটেকচার + ASP.NET Core Modular Monolith/VSA ও YARP BFF",
      "Angular L6–L7: Feature-Slice Architecture with .NET Modular Monolith & YARP BFF",
    ),
    shortTitle: t("Angular + .NET BFF Architecture", "Angular + .NET BFF Architecture"),
    summary: t(
      "ব্রাউজারে কখনোই JWT `localStorage`-এ না রেখে **YARP BFF** (`HttpOnly` + `Secure` + `SameSite=Lax` কুকি), Angular Feature-Slice ফোল্ডার বাউন্ডারি, এবং .NET Modular Monolith/VSA `RFC 9457 ProblemDetails` কন্ট্রাক্ট!",
      "Pair feature-sliced Angular with an ASP.NET Core Modular Monolith + YARP Backend-for-Frontend using `HttpOnly` cookies (zero tokens in `localStorage`) and RFC 9457 ProblemDetails error mapping.",
    ),
    readMinutes: 26,
    difficulty: "Advanced",
    prerequisites: ["angular-defer-ssr-incremental-hydration"],
    whyItMatters: t(
      "কোম্পানির প্রোজেক্টে .NET Core (Modular Monolith + VSA) আর Angular একসাথে থাকলে সবচেয়ে বড় ২টা ভুল হয়: (১) JWT `localStorage`-এ রাখা (১টা XSS মানেই পুরো সেশন চুরি!), (২) Angular ফোল্ডারে `services/`/`models/` গাদাগাদি করে রাখা যাতে মডিউল বাউন্ডারি ভেঙে যায়!",
      "Storing OAuth tokens in `localStorage` turns any XSS into instant account takeover. Mixing all services globally breaks modularity just as badly in Angular as in .NET.",
    ),
    mentalModel: {
      heading: t("একই দরজায় সিকিউরিটি গার্ড (YARP BFF) + প্রতি ডিপার্টমেন্টে নিজের রুম (Feature Slice)", "Same-Origin BFF Guard + Feature-Sliced Rooms"),
      paragraphs: [
        t("**YARP BFF:** ব্রাউজার কখনোই সরাসরি `access_token` দেখে না! ব্রাউজার শুধু `HttpOnly` কুকি পাঠায় BFF-এ (`/api/**`), আর BFF ভেতরে নিরাপদে টোকেন বসিয়ে .NET মডিউলে প্রক্সি করে।", "**YARP BFF:** Keeps OAuth access/refresh tokens strictly server-side; the Angular SPA talks same-origin via `HttpOnly`, `Secure`, `SameSite=Lax` cookies."),
        t("**Feature-Slice Angular (`features/ordering/`):** ঠিক .NET-এর **Vertical Slice / Modular Monolith**-এর মতোই! `ordering` ফিচারের API ক্লায়েন্ট, সিগন্যাল স্টোর, রাউট আর UI একই ফোল্ডারে থাকবে — শুধু `index.ts` পাবলিক এক্সপোর্ট বাইরে ব্যবহার হবে।", "**Feature Boundaries:** Mirror .NET Modular Monolith boundaries on the frontend: `features/catalog`, `features/ordering`, `features/billing`, plus shared `core/` and `ui/`."),
      ],
      analogy: t("ব্যাংকের ভল্টের চাবি কাস্টমারের হাতে (`localStorage`) না দিয়ে সিকিউরিটি কাউন্টারের (BFF) ভেতরে রাখা — কাস্টমার শুধু ভ্যালিডেটেড পাস (`HttpOnly cookie`) দেখাবে!", "Leave the vault keys at the teller counter (BFF); customers only carry a sealed pass (cookie)."),
    },
    predictPuzzle: {
      prompt: t("একটি Angular অ্যাপে OAuth `access_token` `localStorage`-এ রাখা আছে। হঠাৎ একটি পুরোনো npm প্যাকেজ বা Markdown রেন্ডারারে XSS পাওয়া গেল। কী ঘটবে? আর YARP BFF (`HttpOnly` কুকি)-এ কী ঘটবে?", "An XSS vulnerability hits a page running an Angular SPA. Compare blast radius: JWT in `localStorage` vs `HttpOnly` BFF session cookie."),
      answer: t("`localStorage`-এ অ্যাটাকার সরাসরি `localStorage.getItem('token')` দিয়ে টোকেন **বাইরে পাচার** করে অফলাইনে যা খুশি চালাবে! BFF-এ `HttpOnly` কুকি JS দিয়ে পড়া **অসম্ভব** — সেশন টোকেন চুরি আটকায় (যদিও XSS ফিক্স + CSP + CSRF তবুও জরুরি!)।", "With `localStorage`, scripts immediately exfiltrate the bearer token for offline reuse. An `HttpOnly` cookie cannot be read by JavaScript, shrinking blast radius (still pair with CSP + CSRF defenses!)."),
    },
    visualizerId: "zero-trust",
    visualizerIntro: t("Angular SPA → YARP BFF → .NET Modular Monolith (`Identity`/`Catalog`/`Ordering`/`Billing`) ট্রাস্ট বাউন্ডারি দেখো।", "Visualize the same-origin BFF trust boundary protecting downstream .NET modules."),
    codeExample: {
      title: t("RFC 9457 ProblemDetails ম্যাপার + Angular Feature Boundary", "Angular RFC 9457 Error Mapper & BFF Contract"),
      description: t(".NET `ProblemDetails` রেসপন্সকে ক্লিন টাইপ-সেফ UI এররে রূপান্তর।", "Unified error schema connecting ASP.NET Core VSA endpoints to Angular forms."),
      typescript: {
        code: `// apps/web-angular/src/app/core/problem-details.ts
export interface ProblemDetails {
  type?: string;
  title: string;
  status: number;
  detail?: string;
  errors?: Record<string, string[]>;
  traceId?: string;
}

export function extractFieldErrors(err: unknown): Record<string, string[]> {
  if (typeof err === "object" && err !== null && "error" in err) {
    const body = (err as { error?: Partial<ProblemDetails> }).error;
    if (body?.errors) return body.errors;
  }
  return {};
}

// Strict feature boundary folder layout mirroring .NET Modular Monolith:
// src/app/features/ordering/{ordering.routes.ts, ordering.api.ts, ordering.store.ts, index.ts}`,
        note: t("কোনো ফিচার অন্য ফিচারের প্রাইভেট ফাইল নয় — শুধু `index.ts` ইমপোর্ট করবে (ESLint boundary rule দিয়ে এনফোর্স করো)।", "Enforce module isolation in Angular using ESLint/Nx boundary rules mirroring .NET module boundaries."),
        runCmd: "npm run lint",
      },
      python: {
        code: "# Matching RFC 9457 response structure\n{\"type\": \"about:blank\", \"title\": \"Validation Failed\", \"status\": 400, \"errors\": {\"qty\": [\"Must be 1..50\"]}}",
        note: t("সব ব্যাকএন্ডের জন্য একটাই RFC 9457 ফরম্যাট ফ্রন্টএন্ড কোড সহজ রাখে।", "Consistent RFC 9457 shapes simplify every frontend."),
        runCmd: "python3 -c \"print('rfc9457 ok')\"",
      },
      go: {
        code: "// Go BFF proxy forwards traceparent & strips hop-by-hop headers\nreq.Header.Set(\"X-Correlation-Id\", corrID)",
        note: t("প্রতিটি এররে `traceId` রাখলে লগ খোঁজা ১০× দ্রুত হয়।", "Propagate `traceId` end-to-end into UI error toasts."),
        runCmd: "go test ./...",
      },
    },
    keyTakeaways: [
      { title: t("ব্রাউজারে `localStorage`-এ টোকেন নয়", "Zero Tokens in `localStorage`"), detail: t("YARP BFF দিয়ে `HttpOnly` + `Secure` + `SameSite=Lax` কুকি ব্যবহার করো।", "Let the BFF own token exchange, storage, and refresh rotation.") },
      { title: t("Angular ও .NET-এ একরকম বাউন্ডারি", "Mirrored Module Boundaries"), detail: t("`features/ordering` ↔ `Modules.Ordering` ম্যাপিং টিম অটোনমি বাড়ায়।", "Mirror backend bounded contexts inside frontend feature slices.") },
      { title: t("RFC 9457 + `traceId`", "Structured ProblemDetails"), detail: t("ইউজারকে ভদ্র এরর + সাপোর্টের জন্য `traceId` দেখাও।", "Never display raw stack traces; surface `title`, `errors`, and `traceId`.") },
    ],
    tradeoffColumns: ["Auth Pattern", "XSS / Token Safety", "Complexity"],
    tradeoffs: [
      { label: t("JWT in `localStorage`", "JWT in `localStorage`"), c: t("কম — কোনো BFF লাগে না", "Low setup overhead"), rust: t("১টা XSS = চুরি ও অফলাইন রিপ্লে", "High blast radius on XSS"), csharp: t("কখনোই প্রোডাকশন এন্টারপ্রাইজে নয়", "Avoid for sensitive web apps") },
      { label: t("YARP BFF + `HttpOnly` Cookie", "YARP BFF + `HttpOnly` Cookie"), c: t("JS টোকেন পড়তেই পারে না + same-origin", "Tokens never reach browser JS"), rust: t("BFF হোস্টিং ও CSRF হেডার লাগে", "Requires CSRF check & BFF tier"), csharp: t(".NET + Angular এন্টারপ্রাইজ স্ট্যান্ডার্ড", "Production standard") },
    ],
    quiz: [
      { id: "ang-06-q1", question: t("Angular + .NET Core BFF আর্কিটেকচারে `HttpOnly` কুকির সাথে অতিরিক্ত কোন প্রতিরক্ষা অবশ্যই থাকতে হবে?", "When switching from bearer tokens to `HttpOnly` SameSite cookies in a YARP BFF, what extra defense must you enforce on POST/PUT/DELETE?"), options: [t("কিছুই লাগবে না", "Nothing else"), t("CSRF প্রোটেকশন (antiforgery token বা `X-CSRF` / custom header + Origin check)", "CSRF defense (`X-CSRF` custom header / antiforgery token + strict Origin check)"), t("Base64 এনকোডিং", "Base64 encoding"), t("`localStorage` ব্যাকআপ", "Backup copy in `localStorage`")], correctIndex: 1, explanation: t("কুকি ব্রাউজার স্বয়ংক্রিয়ভাবে পাঠায় — তাই CSRF টোকেন/কাস্টম হেডার বাধ্যতামূলক।", "Cookies auto-attach on cross-site requests; always pair with CSRF defenses.") },
      { id: "ang-06-q2", question: t("Angular `features/billing` থেকে `features/ordering/internal/cart.store.ts` সরাসরি ইমপোর্ট করলে কী সমস্যা হয়?", "Why forbid `features/billing` from importing `features/ordering/internal/cart.store.ts` directly?"), options: [t("CSS নষ্ট হয়", "Breaks CSS"), t("টাইট কাপলিং তৈরি হয় — Ordering বদলালেই Billing ভেঙে যাবে!", "Creates hidden tight coupling that breaks modular evolution"), t("HTTP বন্ধ হয়", "Blocks HTTP"), t("কোনো সমস্যা নেই", "Zero issue")], correctIndex: 1, explanation: t("ঠিক .NET `Modules.*.Contracts`-এর মতোই শুধু পাবলিক `index.ts` API ইমপোর্ট করো।", "Mirror .NET internal visibility rules on the frontend with ESLint boundaries.") },
      { id: "ang-06-q3", question: t("সাপোর্ট টিম ইউজারের স্ক্রিনশট দেখে ১ সেকেন্ডে OpenTelemetry ট্রেস খুঁজে পেতে .NET API → Angular এরর রেসপন্সে কী পাঠাবে?", "What single field in .NET RFC 9457 `ProblemDetails` lets support jump straight from a user screenshot to the failing OTel trace?"), options: [t("সার্ভারের পাসওয়ার্ড", "DB password"), t("`traceId` (W3C `traceparent` আইডি)", "`traceId` correlated with OpenTelemetry spans"), t("পুরো স্ট্যাকট্রেস", "Full raw stack trace"), t("র‍্যান্ডম CSS ক্লাস", "CSS class hash")], correctIndex: 1, explanation: t("সিকিউর এররে কখনো স্ট্যাকট্রেস না দেখিয়ে `traceId` দেখাও।", "Never leak internal stack traces—expose a safe `traceId` reference.") },
      { id: "ang-06-q4", question: t("Angular প্রোডাকশন বিল্ডে কোনো CORS ঝামেলা ছাড়াই YARP BFF চালানোর সবচেয়ে পরিষ্কার উপায় কোনটি?", "What is the cleanest topology to eliminate CORS preflights completely between Angular and YARP BFF?"), options: [t("`AllowAnyOrigin()` অন করা", "Enable `AllowAnyOrigin()`"), t("Same-origin হোস্টিং: `/` Angular স্ট্যাটিক ফাইল ও `/api/**` YARP প্রক্সি", "Serve Angular static assets and `/api/**` YARP routes under the same origin"), t("প্রতি API-তে আলাদা ডোমেইন", "Separate subdomain per API"), t("HTTP-তে নামিয়ে আনা", "Downgrade to HTTP")], correctIndex: 1, explanation: t("Same-origin হলেই কুকি ঝামেলাহীনভাবে কাজ করে এবং প্রিফ্লাইট ল্যাটেন্সি শূন্য হয়।", "Same-origin eliminates preflight latency and simplifies cookie security.") },
    ],
    furtherReading: [REF_MS_YARP, REF_ANG_HTTP],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট শব্দকোষ", "Pre-Flight Glossary"), intro: t("৩টি মূল শব্দ:", "Key terms:"), terms: [{ term: "BFF (Backend for Frontend)", meaning: t("SPA-এর জন্য ডেডিকেটেড গেটওয়ে যা টোকেন নিরাপদে সার্ভারে রাখে।", "Thin proxy keeping OAuth tokens strictly server-side.") }, { term: "RFC 9457 ProblemDetails", meaning: t("সার্ভার এররের স্ট্যান্ডার্ড JSON কাঠামো (`title`, `status`, `errors`, `traceId`)।", "Standard HTTP problem JSON format native to ASP.NET Core.") }, { term: "Feature Slice", meaning: t("টাইপ নয়, বিজনেস ফিচার অনুযায়ী কোড গুছিয়ে রাখা।", "Organizing code by domain capability instead of technical layer.") }] },
      naiveExample: { heading: t("Naive Bug: JWT in `localStorage` + `AllowAnyOrigin`", "Naive Bug: Token in `localStorage` & Open CORS"), intro: t("১টি XSS বা থার্ড-পার্টি স্ক্রিপ্টেই সব অ্যাডমিন অ্যাকাউন্ট দখল!", "Any script execution dumps every user's bearer token."), lang: "typescript", code: "localStorage.setItem('access_token', res.jwt); // Exposed to any XSS!", output: "Security audit FAIL: bearer token readable by arbitrary JS", whyItFailed: [t("ব্রাউজার JS `localStorage` অবাধে পড়তে পারে; কোনো টোকেন বাউন্ডিং নেই।", "Any injected script exfiltrates tokens silently.")] },
      microSteps: [
        { stepTitle: t("১. YARP Same-Origin রাউট", "1. Wire YARP BFF"), explain: t("`/api/**` রাউটগুলো YARP দিয়ে Modular Monolith API-তে প্রক্সি করো।", "Proxy `/api/**` from the BFF to internal .NET modules."), lang: "typescript", code: "// proxy.conf.json in dev: { '/api': { target: 'https://localhost:7001' } }", output: "Zero CORS errors locally & prod", breakdown: [t("ডেভ ও প্রোডে একই কনট্রাক্ট", "Dev/prod parity")] },
        { stepTitle: t("২. ProblemDetails ইন্টারসেপ্টর", "2. Map RFC 9457 Errors"), explain: t("400 validation errors সরাসরি Reactive Form কন্ট্রোলে ম্যাপ করো।", "Bind server `errors[field]` directly back onto Angular controls."), lang: "typescript", code: "control.setErrors({ server: messages[0] });", output: "Inline form feedback with traceId", breakdown: [t("ক্লিন UX", "Consistent error UX")] },
        { stepTitle: t("৩. ESLint Module Boundaries", "3. Lock Folder Boundaries"), explain: t("ক্রস-ফিচার প্রাইভেট ইমপোর্ট CI-তেই ফেল করাও।", "Block deep imports into sibling feature internals."), lang: "typescript", code: "// Allow only @features/ordering (index.ts)", output: "Clean modular graph", breakdown: [t("স্কেলেবল মনোরিপো", "Long-term maintainability")] },
      ],
      traps: [
        { title: t("Trap 1: Storing Refresh Tokens in Browser", "Browser-Side Refresh Token"), severity: "security", lang: "typescript", incorrectCode: "sessionStorage.setItem('refresh_token', token);", errorOutput: "High-severity OWASP finding: long-lived token exposed to JS", correctCode: "// Hold refresh tokens strictly inside encrypted BFF server session", explanation: t("`sessionStorage`-ও JS দিয়ে পড়া যায় — সমাধান শুধুই `HttpOnly` BFF সেশন।", "Both `localStorage` and `sessionStorage` are vulnerable to XSS.") },
        { title: t("Trap 2: Skipping CSRF Check on Cookie BFF", "Missing Antiforgery Header"), severity: "security", lang: "typescript", incorrectCode: "POST /api/orders (cookie attached, no CSRF check)", errorOutput: "Cross-site form submission creates orders silently", correctCode: "// Send X-CSRF: 1 / antiforgery token & verify Origin header on server", explanation: t("কাস্টম হেডার + Origin চেক ব্রাউজারের সাধারণ `<form>` CSRF আটকে দেয়।", "Enforce antiforgery + Origin validation on every state-changing endpoint.") },
        { title: t("Trap 3: Breaking Modularity via `shared/` Dumping Ground", "God `shared.service.ts`"), severity: "perf", lang: "typescript", incorrectCode: "import { EverythingStore } from '../../shared/everything.store';", errorOutput: "Every lazy feature pulls in the entire app's models & logic!", correctCode: "// Keep core/ tiny; push domain models inside their own feature slice", explanation: t("`shared/` ফুলে উঠলে বান্ডেল স্প্লিটিং অকেজো হয়ে যায়।", "Bloated shared folders defeat lazy chunk boundaries.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ প্রোব", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Expectations:"), blocks: [{ title: t("Mid → Staff+", "Depth"), body: t("**Mid:** `localStorage` বনাম `HttpOnly` কুকি? **Senior:** Angular `proxy.conf.json` আর প্রোডাকশন YARP BFF কীভাবে একরকম URL রাখে? **Staff+:** একাধিক BFF রেপ্লিকায় স্কেল করলে সেশন/অ্যান্টিফর্জারি কি কোথায় রাখবে (`IDataProtectionBuilder.PersistKeysTo...` + Redis)?", "Share DataProtection keys and session ticket stores across BFF replicas so rolling deploys never log users out.") }], checklist: [t("কোনো JWT/refresh token ব্রাউজার স্টোরেজে নেই।", "Zero tokens in web storage."), t("CSRF + RFC 9457 `traceId` সক্রিয়।", "CSRF and ProblemDetails active.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: RFC 9457 Form Bridge", "Mini Challenge: ProblemDetails Mapper"), prompt: t("একটি হেল্পার ফাংশন লেখো যা .NET `ProblemDetails` রেসপন্স নিয়ে Angular `FormGroup`-এ ফিল্ড-ভিত্তিক এরর সেট করে এবং `traceId` টোস্ট রিটার্ন করে।", "Write a typed `applyProblemDetailsToForm(form, problem)` utility that maps ASP.NET validation errors to controls and returns a safe `traceId` message."), hint: t("PascalCase (`Sku`) ও camelCase (`sku`) ম্যাচিংয়ের কথা ভেবে নাও!", "Normalize casing between .NET property names and Angular control names."), lang: "typescript", sampleSolution: "// match key.charAt(0).toLowerCase() + key.slice(1)", variationTwists: [{ title: t("Unknown Fields", "Summary Banner"), prompt: t("ফর্মে না থাকা এররগুলো (`general`) একটি summary alert-এ দেখাও।", "Collect unmatched errors into a form-level banner.") }, { title: t("500 Fallback", "Safe Generic Copy"), prompt: t("500 এররে `detail` হাইড করে শুধু `traceId` দেখাও।", "Never expose internal exception text.") }] },
      nextBridge: { text: t("শেষ ধাপ: **Angular Testing (`HttpTestingController`), Bundle Budgets ও Production War-Room**!", "Next: zoneless unit tests, `HttpTestingController`, Playwright E2E, and bundle budgets!"), nextSlug: "angular-testing-perf-production-warroom", nextTitle: t("Angular Testing & War-Room", "Angular Testing & War-Room") },
    },
  },

  // =========================================================================
  // 7. L8–L9+: Testing, HttpTestingController, Bundle Budgets & War-Room
  // =========================================================================
  {
    slug: "angular-testing-perf-production-warroom",
    stageId: 9,
    order: 946,
    codeMode: "polyglot-backend",
    title: t(
      "Angular L8–L9+: Signal Unit Tests, `HttpTestingController`, Bundle Budgets ও প্রোডাকশন War-Room",
      "Angular L8–L9+: Testing, Bundle Budgets & Production War-Room",
    ),
    shortTitle: t("Angular Testing & War-Room", "Angular Testing & War-Room"),
    summary: t(
      "Zoneless কম্পোনেন্ট টেস্ট (`TestBed.tick()`), `HttpTestingController` দিয়ে `httpResource` ভেরিফিকেশন, `angular.json` বান্ডেল বাজেট, আর লাইভ প্রোডাকশনে মেমোরি লিক ও স্লো রেন্ডারিং ট্রায়াজ।",
      "Ship Angular with confidence: zoneless signal tests, `HttpTestingController` verification, strict bundle budgets, and a war-room playbook for memory leaks and sluggish change detection.",
    ),
    readMinutes: 24,
    difficulty: "Advanced",
    prerequisites: ["angular-modular-architecture-dotnet-bff"],
    whyItMatters: t(
      "যেকোনো এন্টারপ্রাইজ টিমে ফিচার বানানো সহজ — কিন্তু ৬ মাস পর `500KB` থেকে `2.4MB` হয়ে যাওয়া বান্ডেল আর আনক্লোজড সাবস্ক্রিপশন লিক ধরা আসল প্রিন্সিপাল-লেভেল স্কিল!",
      "Unmonitored Angular bundles creep past 2MB and leaked RxJS subscriptions silently double API traffic over long work shifts.",
    ),
    mentalModel: {
      heading: t("এয়ারপোর্টের ওজন মেশিন (`budgets`) + টেস্ট সিমুলেটর (`HttpTestingController`)", "Automated Weight Gate + Deterministic Flight Simulator"),
      paragraphs: [
        t("**`HttpTestingController`:** কোনো আসল নেটওয়ার্ক ছাড়াই HTTP রিকোয়েস্ট আটকে ঠিক কোন URL/Header/Body গেছে তা অ্যাজার্ট করে, শেষে **`httpMock.verify()`** দিয়ে কোনো ভুতুড়ে এক্সট্রা কল নেই প্রমাণ করে!", "**`HttpTestingController`:** Intercepts both `HttpClient` and `httpResource`, asserting exact URLs/headers and verifying zero unexpected calls."),
        t("**`angular.json` Budgets:** PR-এ হঠাৎ `moment.js` বা পুরো `lodash` ঢুকলে বিল্ড অটোমেটিক **ফেইল** করে — প্রোডাকশনে স্লো লোড ঢুকতেই দেয় না!", "**Bundle Budgets:** Turns accidental bloat into a hard CI gate before it ever hits users."),
      ],
      analogy: t("ল্যাগেজ কাউন্টারে ওজন সীমা (CI budget) থাকলে ফ্লাইটে ওঠার আগেই অতিরিক্ত ওজন ধরা পড়ে!", "Catching overweight JS in CI beats diagnosing angry user reports in production."),
    },
    predictPuzzle: {
      prompt: t("একটি ডেভেলপার `OrderSearchComponent` টেস্টে `TestBed.flushEffects()` চালিয়ে `expect(httpMock.expectOne('/api/orders?q=tea'))` চেক করে পাস করল। কিন্তু প্রোডাকশনে সার্চ বক্সে ১টি টাইপেই **২টি** রিকোয়েস্ট যাচ্ছে! টেস্টে কেন ধরা পড়েনি?", "Your test passes using `httpMock.expectOne('/api/orders?q=tea')`. Yet in production, typing fires **2** calls. What check was missing at the end of the test?"),
      answer: t("`afterEach(() => httpMock.verify())` মিস ছিল! **`verify()`** না ডাকলে অতিরিক্ত আনম্যাচড HTTP কল টেস্টে নীরবে পার হয়ে যায়!", "Missing `httpMock.verify()`! Without it, stray unexpected requests never fail the test suite."),
    },
    visualizerId: "dotnet-gc-generations",
    visualizerIntro: t("মেমোরি লিক ও ডিটাচড সাবস্ক্রিপশন কীভাবে হিপ বাড়িয়ে দেয় তা বুঝে নাও।", "Relate retained detached DOM trees and leaked listeners to steadily climbing client heap memory."),
    codeExample: {
      title: t("Zoneless `HttpTestingController` + `httpMock.verify()`", "Testing `httpResource` & Zoneless Signals"),
      description: t("ডুপ্লিকেট বা ভুতুড়ে রিকোয়েস্ট ধরা এবং সিগন্যাল স্টেট যাচাই।", "Complete test skeleton for modern Angular signal components."),
      typescript: {
        code: `import { provideHttpClient } from "@angular/common/http";
import { HttpTestingController, provideHttpClientTesting } from "@angular/common/http/testing";
import { provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { OrderSearchComponent } from "./order-search.component";

describe("OrderSearchComponent", () => {
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [OrderSearchComponent],
      providers: [provideZonelessChangeDetection(), provideHttpClient(), provideHttpClientTesting()],
    });
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify()); // catches unexpected duplicate requests!

  it("loads orders when query signal updates", () => {
    const fixture = TestBed.createComponent(OrderSearchComponent);
    fixture.componentInstance.query.set("tea");
    TestBed.tick();
    const req = httpMock.expectOne("/api/orders?q=tea");
    req.flush([{ id: "1", sku: "TEA-01" }]);
    TestBed.tick();
    expect(fixture.nativeElement.textContent).toContain("TEA-01");
  });
});`,
        note: t("`afterEach(() => httpMock.verify())` ছাড়া টেস্ট লিখবে না — এটাই ডুপ্লিকেট কল গার্ড!", "`httpMock.verify()` catches hidden double-fetches immediately."),
        runCmd: "ng test",
      },
      python: {
        code: "# CI Bundle Budget mindset (angular.json equivalent):\n# initial <= 500kB error | anyComponentStyle <= 8kB error",
        note: t("পারফরম্যান্স বাজেট PR গেটেই এনফোর্স করো।", "Fail CI automatically on bundle regressions."),
        runCmd: "python3 -c \"print('budget gate ok')\"",
      },
      go: {
        code: "// Mirror CI strictness on backend response size & p95 latency tests\n// Keep API payloads small and paginated!",
        note: t("ফ্রন্টএন্ড ফাস্ট রাখতে বড় অ-পেজিনেটেড JSON রিটার্ন করা বন্ধ করো।", "Paginate large JSON lists at the API."),
        runCmd: "go test ./...",
      },
    },
    keyTakeaways: [
      { title: t("`httpMock.verify()` বাধ্যতামূলক", "Verify Zero Stray Requests"), detail: t("অপ্রত্যাশিত ডুপ্লিকেট API কল সাথে সাথেই ধরে ফেলে।", "Fails tests whenever unmatched requests remain open.") },
      { title: t("`angular.json` Bundle Budgets", "Hard CI Size Gates"), detail: t("ভুলে ভারী ডিপেন্ডেন্সি ঢুকলে বিল্ড আটকে দেয়।", "Prevents silent megabyte creep over quarters.") },
      { title: t("Playwright দিয়ে আসল ক্রিটিক্যাল ফ্লো", "Balanced Testing Pyramid"), detail: t("ইউনিট টেস্টে লজিক, `HttpTestingController`-এ কন্ট্রাক্ট, Playwright-এ লগইন/চেকআউট।", "Combine fast signal unit tests with targeted E2E user journeys.") },
    ],
    tradeoffColumns: ["Test Layer", "Speed / Scope", "Blind Spot"],
    tradeoffs: [
      { label: t("Signal / `HttpTestingController`", "Unit + HTTP Contract"), c: t("মিলিসেকেন্ডে চলে, ডুপ্লিকেট কল ধরে", "Fast, catches stray requests"), rust: t("আসল CSS/CORS/কুকি বাগ ধরে না", "Does not test real browser cookies/CORS"), csharp: t("লজিক, ফর্ম, ইন্টারসেপ্টর", "Components, stores, interceptors") },
      { label: t("Playwright E2E", "Playwright E2E"), c: t("BFF কুকি + .NET + DB এন্ড-টু-এন্ড যাচাই", "Verifies real auth, cookies & API"), rust: t("ধীর — শুধু টপ ক্রিটিক্যাল ফ্লো রাখো", "Slower; focus on critical paths"), csharp: t("Login, Checkout, RBAC", "Happy path + auth denial") },
    ],
    quiz: [
      { id: "ang-07-q1", question: t("সব HTTP টেস্টের `afterEach`-এ `httpMock.verify()` না লিখলে কোন মারাত্মক বাগ মিস হতে পারে?", "Which bug slips silently past unit tests when `httpMock.verify()` is omitted?"), options: [t("CSS টাইপো", "CSS typo"), t("অপ্রত্যাশিত অতিরিক্ত বা ডুপ্লিকেট API রিকোয়েস্ট", "Unexpected duplicate or leaked HTTP calls"), t("টাইপস্ক্রিপ্ট ফরম্যাটিং", "Formatting mismatch"), t("রাউট নাম", "Route name")], correctIndex: 1, explanation: t("`verify()` প্রমাণ করে ঠিক প্রত্যাশিত সংখ্যক HTTP কলই হয়েছে।", "It asserts zero stray requests were left pending or unmatched.") },
      { id: "ang-07-q2", question: t("একটি অপারেশনাল ড্যাশবোর্ড ৪ ঘণ্টা খোলা রাখার পর ট্যাবটি `1.8GB` RAM খেয়ে ক্র্যাশ করছে! সবচেয়ে সম্ভাব্য কারণ কী?", "An Angular dashboard tab climbs to `1.8GB` RAM after 4 hours of navigation. Most likely root cause?"), options: [t("`strict` মোড চালু", "Strict mode enabled"), t("অনির্ধারিত/আনক্লোজড RxJS সাবস্ক্রিপশন বা গ্লোবাল `window` ইভেন্ট লিসেনার লিক (Detached DOM)", "Unclosed RxJS subscriptions or DOM listeners retaining detached component trees"), t("`track row.id`", "Tracking by ID"), t("Standalone বিল্ড", "Standalone mode")], correctIndex: 1, explanation: t("`takeUntilDestroyed()` ব্যবহার ও Chrome DevTools Heap Snapshot-এ Detached Elements চেক করো।", "Inspect Detached HTMLDivElements in Heap Snapshots and enforce `takeUntilDestroyed()`.") },
      { id: "ang-07-q3", question: t("কোন CI চেক হঠাৎ `lodash`/`moment.js` ঢুকে মেইন বান্ডেল 400KB বাড়িয়ে দেওয়া আটকাবে?", "Which built-in Angular CLI feature fails CI automatically when an accidental import bloats the initial bundle?"), options: [t("Prettier", "Prettier"), t("`angular.json` → `budgets` (`maximumWarning` / `maximumError`)", "`angular.json` bundle `budgets`"), t("`ng version`", "`ng version`"), t("`git log`", "`git log`")], correctIndex: 1, explanation: t("পারফরম্যান্স বাজেট PR মার্জের আগেই সমস্যা ধরায়।", "Tight budgets catch regressions early with zero extra tooling.") },
      { id: "ang-07-q4", question: t("War-Room: প্রোডাকশনে `.NET` BFF + Angular ডিপ্লয়ের ঠিক পর পুরোনো ওপেন ট্যাবে ইউজাররা নতুন রাউটে ক্লিক করে `Failed to fetch dynamically imported module` পাচ্ছে! কেন ও ফিক্স কী?", "After deploying a new version, users with open tabs hit `Failed to fetch dynamically imported module`. Why and how do you fix it?"), options: [t("ডাটাবেস ডাউন", "Database down"), t("পুরোনো হ্যাশযুক্ত lazy JS চাঙ্ক সার্ভার থেকে মুছে গেছে — CDN-এ পুরোনো চাঙ্ক কিছুদিন রাখো এবং `error` হলে ১ বার সফট রিলোড অফার করো", "Old content-hashed JS chunks were purged too soon; retain previous deploy assets briefly and prompt a safe reload"), t("Signal বাগ", "Signal bug"), t("Browser cookie মুছে গেছে", "Cookie expired")], correctIndex: 1, explanation: t("Immutable হ্যাশড অ্যাসেট রোলিং উইন্ডোতে রেখে ভার্সন-স্কিউ ঠেকানোই এন্টারপ্রাইজ স্ট্যান্ডার্ড।", "Retain prior hashed chunks across deployments and handle chunk load errors cleanly.") },
    ],
    furtherReading: [REF_ANG_TEST, REF_ANG_ZONELESS],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট শব্দকোষ", "Pre-Flight Glossary"), intro: t("৩টি মূল শব্দ:", "Key terms:"), terms: [{ term: "`HttpTestingController`", meaning: t("Angular HTTP ও `httpResource` মক ও যাচাই করার অফিসিয়াল টেস্ট টুল।", "Official mock & assertion harness for Angular HTTP.") }, { term: "Bundle Budget", meaning: t("JS/CSS ফাইলের সর্বোচ্চ অনুমোদিত সাইজ সীমা CI-তে চেক করা।", "Build-time size threshold enforced by Angular CLI.") }, { term: "Version Skew", meaning: t("পুরোনো HTML ট্যাব নতুন ডিপ্লয়ের হ্যাশড চাঙ্ক খুঁজে না পাওয়া।", "Mismatch between cached SPA shell and newly deployed lazy chunks.") }] },
      naiveExample: { heading: t("Naive Bug: Unverified HTTP Tests + Unlimited Bundle", "Naive Bug: Missing `verify()` & Unbounded Initial JS"), intro: t("১০০% টেস্ট পাস দেখালেও ডুপ্লিকেট কল ও ২MB বান্ডেল প্রোডাকশনে চলে যায়!", "Silent duplicate traffic and bloated cold loads ship unchecked."), lang: "typescript", code: "it('fetches', () => {\n  fixture.detectChanges();\n  // No httpMock.verify()!\n});", output: "Passes even when the component fires 3 duplicate GETs!", whyItFailed: [t("আনম্যাচড এক্সট্রা কল কখনোই ধরা হয়নি।", "Unmatched requests go unnoticed without `verify()`.")] },
      microSteps: [
        { stepTitle: t("১. `httpMock.verify()`", "1. Enforce Verify"), explain: t("প্রতিটি HTTP টেস্ট স্যুটে `afterEach(() => httpMock.verify())` যোগ করো।", "Fail immediately on stray HTTP calls."), lang: "typescript", code: "afterEach(() => httpMock.verify());", output: "Strict request parity", breakdown: [t("জিরো ভুতুড়ে কল", "Zero hidden duplicates")] },
        { stepTitle: t("২. Bundle Budget CI", "2. Configure Budgets"), explain: t("`angular.json`-এ `initial` `maximumError: '500kB'` সেট করো।", "Turn bloat into a hard build error."), lang: "typescript", code: "// { type: 'initial', maximumWarning: '350kB', maximumError: '500kB' }", output: "Build fails on regression", breakdown: [t("সুরক্ষিত LCP", "Protected startup speed")] },
        { stepTitle: t("৩. Chunk Skew Handler", "3. Handle Chunk 404"), explain: t("রাউটার/এরর হ্যান্ডলারে lazy import error পেলে ইউজারকে নিরাপদ রিফ্রেশ প্রম্পট দাও।", "Handle version skew gracefully with one-shot reload UX."), lang: "typescript", code: "// router.onError: detect ChunkLoadError -> show Update Available banner", output: "Zero broken nav post-deploy", breakdown: [t("স্মুথ রোলআউট", "Zero-friction deploys")] },
      ],
      traps: [
        { title: t("Trap 1: Retaining Detached DOM via `window` Listener", "Memory Leak Over Long Shifts"), severity: "perf", lang: "typescript", incorrectCode: "window.addEventListener('resize', () => this.onResize());", errorOutput: "Heap grows every route switch until tab OOM crashes", correctCode: "const destroyRef = inject(DestroyRef);\nconst fn = () => this.onResize();\nwindow.addEventListener('resize', fn);\ndestroyRef.onDestroy(() => window.removeEventListener('resize', fn));", explanation: t("গ্লোবাল লিসেনার `DestroyRef.onDestroy()`-এ রিমুভ করতে ভুলবে না।", "Always clean up global event listeners and timers.") },
        { title: t("Trap 2: Mocking Away Real BFF Integration", "Unit-Only Blind Spot"), severity: "crash", lang: "typescript", incorrectCode: "// 200 mocked unit tests, 0 Playwright tests", errorOutput: "Prod outage: SameSite cookie rejected by reverse proxy!", correctCode: "// Keep 1 Playwright smoke test hitting real Angular + BFF + API", explanation: t("অন্তত লগইন ও ১টি ক্রিটিক্যাল মিউটেশন Playwright দিয়ে আসল BFF-এ চালাও।", "Always smoke-test real cookie, CSRF, and CORS wiring end-to-end.") },
        { title: t("Trap 3: Purging Old Hashed Chunks Immediately", "Post-Deploy 404 Storm"), severity: "crash", lang: "typescript", incorrectCode: "// rm -rf /var/www/app/* before copying new build", errorOutput: "Active users immediately hit ChunkLoadError on navigation", correctCode: "// Keep old hashed chunks 24–72h in CDN/storage + reload prompt", explanation: t("রোলিং ডিপ্লয়ে পুরোনো চাঙ্ক রেখে তারপর নতুন `index.html` সুইচ করো।", "Atomic shell switch with retained hashed assets prevents skew outages.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ ওয়ার-রুম", "Mid → Staff+ War-Room"), intro: t("গভীর প্রশ্ন:", "Expectations:"), blocks: [{ title: t("Mid → Staff+", "Depth"), body: t("**Mid:** `httpMock.verify()` কী করে? **Senior:** Chrome DevTools-এ Detached DOM ও INP long task কীভাবে আলাদা করবে? **Staff+:** ৫টি টিমের Angular অ্যাপে `ng build` বান্ডেল বাজেট ও ক্রিটিক্যাল Playwright স্যুট CI-তে কীভাবে ফাস্ট (≤5 min) রাখবে?", "Shard Playwright by feature, cache browser binaries, and fail PRs instantly on bundle budget violations.") }], checklist: [t("`httpMock.verify()` ও `budgets` সক্রিয়।", "Verified requests & budgets active."), t("লগইন/চেকআউট Playwright smoke test আছে।", "E2E smoke covers real BFF cookies.")] },
      practicePrompt: { title: t("ক্যাপস্টোন মাইলস্টোন প্রোব", "Final Angular Challenge"), prompt: t("তোমার `OrderSearchComponent`-এর জন্য `HttpTestingController` টেস্ট, `httpMock.verify()`, ও `angular.json` 500kB বাজেট কনফিগার করো।", "Write full zoneless unit tests asserting search URL, loading state, 500 error recovery, and zero stray requests."), hint: t("২টি টেস্ট শেষে `req.flush(..., { status: 500, statusText: 'Err' })` চালিয়ে এরর UI যাচাই করো।", "Flush a synthetic 500 error and assert the fallback UI renders."), lang: "typescript", sampleSolution: "// req.flush('boom', { status: 500, statusText: 'Server Error' });", variationTwists: [{ title: t("Chunk Reload", "Simulate Skew"), prompt: t("ChunkLoadError এলে ১ বার 'New version ready — Reload' দেখাও।", "Avoid infinite reload loops using `sessionStorage` flag.") }, { title: t("Leak Check", "Resize Listener Cleanup"), prompt: t("`DestroyRef` দিয়ে লিসেনার ক্লিনআপ টেস্ট করো।", "Verify listener count returns to zero.") }] },
      nextBridge: { text: t("এবার আসল ফুল-স্ট্যাক বিল্ড! **`.NET Modular Monolith + VSA` ও `Angular / Next.js` এন্ড-টু-এন্ড প্রজেক্ট** দেখো!", "Ready to build it end-to-end? Continue to the .NET Modular Monolith & VSA backend lesson!"), nextSlug: "dotnet-vsa-modular-monolith-outbox", nextTitle: t(".NET Modular Monolith & VSA", ".NET Modular Monolith & VSA") },
    },
  },
];
