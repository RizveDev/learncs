# LearnCS — Interactive Computer Science, Systems & AI-Era Security

A bilingual (**বাংলা + English**) Next.js 15 learning platform that takes learners from bare bytes to **Systems Engineering, Network Engineering & AI-Era Cybersecurity**. It combines deep bilingual lessons with 42 step-by-step visualizers, a multi-language problem arena, tiered practice, and production-style principal labs.

## What's Inside

- **146 deep bilingual lessons** across **12 structured courses** and an **8-stage prerequisite DAG** (`/roadmap`), with `Learning / Done / Skip` progress pills, quizzes, and spaced-repetition review.
- **42 interactive visualizers** covering memory/pointers, virtual memory, CPU scheduling, concurrency, networking, TLS, B-Trees/LSM trees, consistent hashing, rate limiting, zero trust, OWASP, LLM security, and RAG defense — each lazy-loaded on demand.
- **72 DSA problems across 18 patterns** (`/practice`) with 360 test cases and reference solutions in JavaScript, C, C#, and Rust. JavaScript runs instantly in a browser Web Worker; compiled languages use `/api/judge` (Judge0 CE or a localhost-only compiler).
- **86 tiered practice exercises** (`Apprentice / Practitioner / Expert`), including blind Mystery Triage challenges.
- **6 incident War-Rooms & 4 Staff ADR Labs** (`/practice?mode=principal`) for principal-level production reasoning.
- **13 portfolio project blueprints** (`/projects`) with deliverable checklists, GitHub URL storage, and interview pitches.
- **8 career role roadmaps** (`/roles`, 6 live + 2 planned), plus full-text search (`Ctrl/Cmd+K`).
- **Dashboard (`/dashboard`) & public profile (`/u/[username]`)**: progress rings, streaks/activity heatmap, JSON backup/restore with validation, and shareable profile cards.
- **Dual-mode accounts**: runs immediately in **Guest Mode (`localStorage`)** with zero setup, or enables Google/GitHub/Email accounts and cloud sync through Supabase. Progress writes are queued locally, coalesced, and retried automatically after failures or reconnects with a visible sync status badge.

## Local Development

Requires Node.js 22+.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Content Audit & Tests

```bash
npm run audit:content   # dataset integrity, references, stage consistency, 990 JS solution test runs
npm test                # Node test suite (content audit, sync merge/queue, judge validation)
npm run check           # lint + typecheck + audit + tests
```

`node scripts/audit-content.mjs --json` emits machine-readable audit results, and `--no-solutions` skips executing the reference solutions. The same checks run in CI via `.github/workflows/ci.yml`.

## Production Build

```bash
npm run build
npm run start
```

Set `NEXT_PUBLIC_SITE_URL` to your production origin so sitemap, robots, canonical metadata, and Open Graph image URLs resolve correctly.

## Optional: Supabase Accounts & Cloud Sync

1. Create a Supabase project.
2. Run [`supabase/schema.sql`](supabase/schema.sql) in the Supabase SQL Editor to create the RLS-protected tables (`profiles`, `lesson_progress`, `exercise_attempts`, `project_progress`, `daily_activity`, `problem_progress`).
3. Copy `.env.example` to `.env.local` (or configure the variables in Vercel) and add:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```
4. Enable GitHub / Google / Email providers under Supabase Authentication and add your deployed `/auth/callback` URL to the redirect allow-list.

Leave Supabase variables blank to keep the app fully local.

## Optional: Compiled Language Judge

The Arena executes JavaScript in the browser. C, C#, and Rust submissions are sent to `POST /api/judge`:

- **Production (Judge0 CE)**: set `JUDGE0_API_URL` and `JUDGE0_API_KEY`.
- **Local development**: set `ENABLE_LOCAL_JUDGE=true` on localhost. The route compiles with `dotnet`, `gcc`, or `rustc` if installed.
- If neither backend is configured, the route returns `503` with a bilingual fallback message instead of failing silently.

The judge route validates payloads, enforces 64 KB code/stdin and 128 KB body limits, applies basic per-IP rate limiting (20 requests/minute) and local concurrency limits (2 simultaneous compilations), and never stores submissions. For public multi-instance deployments, add a shared edge/WAF rate limiter in front of the route.

## Tech Stack

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4, Supabase Auth/Postgres, Judge0 (optional), CodeMirror, Framer Motion, Lucide icons.
