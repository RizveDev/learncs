---
name: learncs-course-authoring
description: >-
  Standard operating procedure for adding new courses, reorganizing outlines,
  researching live official docs + local EBooks, and writing zero-gap bilingual
  (Bengali/English) LearnCS lessons, interactive visualizers, triage exercises,
  and 15–45 min boring micro-builds across the 7-level ladder (L0–L2 → L8–L9+).
  Use whenever adding, expanding, auditing, or reorganizing any LearnCS course,
  wave, module, lesson, or roadmap track.
---

# LearnCS Course Authoring & Zero-Gap Content SOP

Always follow this exact workflow whenever creating, expanding, or reorganizing courses in `d:\Personal\learncs`.

## 1. Real Learning Structure (7-Level Ladder: Zero → Top 1%)

Never organize a course as a flat list of topics. Structure every course and role progressively across these 7 levels:

| Level | Goal / Mindset Shift | Required Elements |
| :--- | :--- | :--- |
| **1. Absolute Zero (`L0–L1`)** | Remove fear & ship first win | Everyday Bengali analogy, setup, first runnable output, 15–30 min Boring Starter |
| **2. Core Foundation (`L2`)** | Understand *how* it works | Syntax, core mental model, I/O, first common error |
| **3. Builder / Junior (`L3`)** | **Recognizing → Producing** | Blank-editor coding, small micro-builds, debugging habit |
| **4. Practical / Mid (`L4`)** | Real apps & APIs | Idiomatic libraries, tests, security basics, DB/network integration |
| **5. Production / Senior (`L5`)** | Handle failure & trade-offs | P99 tail latency, concurrency, retry/backoff/idempotency, Diagnose-First traps |
| **6. Scale / Staff (`L6–L7`)** | Multi-system architecture | Distributed scaling, real-world case studies, observability, safe rollouts |
| **7. Principal / Fellow (`L8–L9+`)** | Internals & strategic trade-offs | Engine internals, ADR/War-Room decisions, cost vs reliability trade-offs |

## 2. Zero-Guesswork Multi-Source Research (NEVER Write From Memory Alone)

**Strict Rule:** NEVER invent, improvise, or write any topic solely from AI memory. Every single lesson MUST be researched, cross-checked, and synthesized BEFORE writing a single line of content from **all 3 source tiers**:
1. **Official Docs, RFCs & Latest Specs:** Search/browse live official docs (e.g., `postgresql.org`, `kubernetes.io`, `grpc.io`, `redis.io`, `developer.mozilla.org`, `docs.docker.com`, `sre.google`, RFCs) so versions, flags, limits, and APIs match 2026/2027 reality.
2. **Books (Local EBooks + Online Books):** Query `d:\Personal\EBooks\knowledge-index\` (e.g., `DDIA`, `OSTEP`, `APUE`, `Database Internals`, `UNIX & Linux System Admin Handbook`) AND check respected free/standard online books (`System Design Primer`, `Google SRE Book/Workbook`, `Pro Git`, `The Rust Book`, `Modern C`) for foundational depth and exact chapter/page citations.
3. **Top Engineering Websites & Real-World Articles:** Inspect proven references & production engineering blogs (e.g., `algomaster.io`, `roadmap.sh`, `martinfowler.com`, `microservices.io`, `uber.com/blog`, `netflixtechblog`, `blog.cloudflare.com`, `stripe.com/blog`, `aws.amazon.com/architecture`) to capture real-world edge cases, battle scars, and failure modes nobody learns from toy tutorials.
4. **Gap Matrix & Source Citations:**
   - Compare findings against existing `src/data/topics.ts` and `src/data/courses.ts`. Classify every sub-topic as **Already Covered**, **Shallow**, or **Missing**. **Never duplicate** existing strong lessons — cross-link them instead and write deep lessons only for genuine gaps.
   - Cite real verified source links and book chapters in every lesson's `furtherReading` array (no fabricated URLs — verify URLs exist or came directly from search/browser output!).
   - If a source is paywalled, CAPTCHA-gated, or unreachable, stop and note it honestly instead of guessing its contents.

## 3. Zero-Gap Lesson Format (`deepChapter`) & Tricky Real-World Questions

Every lesson MUST be bilingual (`bn`/`en`), explain concepts with **simple everyday Bengali analogies first** (e.g., Foodpanda, tea shop, toll plaza) before technical jargon, and include:
- **Pre-Flight Primer:** Plain-language definitions of unfamiliar terms.
- **Naive Attempt:** Realistic beginner mistake, failing code/output, and *why* it breaks.
- **Micro-Steps:** Step-by-step buildup from simple to real-world.
- **Predict Puzzle (Tricky Question #1):** A counter-intuitive, interview-grade prediction trap *before* opening the visualizer.
- **Interactive Visualizer:** Step-by-step controls (`Play/Pause`/`Step`, live counters, or interactive simulation).
- **Code Example:** Respect course `codeMode` (`tri-lang`: `c`/`rust`/`csharp`; `polyglot-backend`: `python`/`go`/`typescript`; `devops-sre`: `bash`/`yaml`/`hcl`; `postgres-dba`: `sql`).
- **Diagnose-First Error Traps (Real-World Outage Bugs):** Broken code + real error output + severity (`compile-error` | `crash` | `security` | `perf`) + root-cause explanation. The UI hides the fix until the learner guesses the failure mode. Include subtle bugs that actually break production (race conditions, timeouts, retry storms, silent corruption, security bypasses, off-by-one/scale traps).
- **Senior Deep Dive + Workload Decision Table + Interview Follow-Up Probes:** Clear trade-off matrix (`Mid / Senior / Staff+` expectations where relevant) showing the *exact tricky follow-up questions* interviewers ask ("What happens if X crashes right between step 2 and 3?", "What if traffic spikes 10x?", "Why not just use Y?").
- **Practice Prompt + `variationTwists`:** Pairs automatically with the **6-Step Practice Loop** (`Build → Get Stuck → Investigate → Fix → Rebuild → Change & Vary`) and **AI Socratic Teacher Prompt**.
- **Tricky Scenario-Based SM-2 Quizzes:** Globally unique `quiz.id` values (never duplicate IDs!). **NO trivial definition-recall questions** (like "What does HTTP stand for?"). Every quiz MUST be a realistic **tricky interview or production debugging scenario** where wrong options represent common misconceptions.
- **Further Reading:** Real verified official docs, books, and top engineering articles with working URLs.

## 4. Codebase Wiring Checklist (Non-Destructive)

1. **Lessons:** Create under `src/data/lessons/<domain>/<topic>.ts` and register in `src/data/lessons/index.ts`.
   - Use an existing valid `stageId` from `src/data/curriculum.ts` (never invent an unregistered `stageId`).
   - **Never delete or rename live lesson slugs** (preserves bookmarks, SEO, and user progress).
2. **Course Outline:** Update `src/data/courses.ts` (or `src/data/catalogCourses.ts`):
   - Organize modules cleanly by Layer / Tier.
   - Move misplaced lessons out cleanly only if they already live in their proper course.
   - Set `contentStatus: "complete"` (never `"live"`) when a catalog course finishes.
   - Keep `CourseOverviewClient` & `CourseReaderSidebar` behavior where only the active/first module expands by default.
3. **Curriculum & Topics:** Add all new slugs to `src/data/curriculum.ts` and `src/data/topics.ts`.
4. **Visualizers (when adding new ones):** Maintain exact 1:1 parity between `VisualizerId` in `src/types/content.ts` and `VISUALIZERS` in `src/components/visualizers/VisualizerRegistry.tsx`. Avoid raw `->` inside JSX text (use `→`).
5. **Active Practice (Required for every course/wave):**
   - Add **Apprentice / Practitioner / Expert** triage exercises in `src/data/exercises<Domain>.ts` and register in `src/data/exercises.ts`. Focus **Practitioner/Expert** exercises on **tricky real-world production incidents & interview curveballs** (`mysteryHint` debugging clues, subtle edge cases, failure recovery).
   - Add **1–3 Boring Starter Micro-Builds (`15–45 min`)** in `src/data/microBuilds.ts` with anti-tutorial constraints, expected stuck errors, Socratic AI prompts, `variations`, and self-check verification.

## 5. Mandatory Anti-Tutorial-Hell & Psychology Rules

- Lead with **Active Reps > Passive Reading**: push learners to build, hit errors, investigate, rebuild cold, and apply twists.
- Keep daily goals tiny & guilt-free (`1 bug fix`, `1 function`, or `10 min focus`; Rest Day Shield preserved).
- Frame AI as a **Socratic Teacher**, never a copy-paste solver.
- Respect both **Light Mode** (TutorialsPoint default `#f5f5f5`, `#40a944`, `#fffef8`) and **Dark Mode** (`#1a1a1a`, `#2d2d2d`) contrast.

## 6. Mandatory Verification Before Reporting Done

Run inside `d:\Personal\learncs` (PowerShell 5.1 — use `;`, not `&&`):
```powershell
npx tsc --noEmit
npx eslint <all-created-and-modified-files>
node scripts/audit-content.mjs --no-solutions   # Must report: PASS - 0 issues
npm run build                                   # Must exit 0 with all static pages generated
```
Then start `npx next start -p 3100`, run live **browser QA** on every new/modified route, visualizer, trap, micro-build, and mobile/desktop header alignment — confirming **0 console errors** and **0 failed HTTP requests (4xx/5xx)**.
