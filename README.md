# SysLearn v2 — Interactive Systems, Network & AI-Era Security Platform

A bilingual (**বাংলা + English**) Next.js 15 platform combining the best patterns from `roadmap.sh`, `VisuAlgo`, `NeetCode`, `PortSwigger Web Security Academy`, and `samwho.dev` — built to take learners from bare bytes to **Systems Engineering, Network Engineering & AI-Era Cybersecurity**.

## What's Inside
- **8-Track Interactive Prerequisite DAG (`/roadmap`)** with slide-over Topic Drawer and `Learning / Done / Skip` pills.
- **16 Live Interactive Lessons & Visualizers (`/lessons/[slug]`)**:
  - Track 1–2: Bytes/Endianness, Pointers/Borrows/`ref`, Stack vs Heap, Memory Safety (`C` vs `Rust` vs `C#`), Virtual Memory, Paging/TLB, Race Conditions, Deadlocks.
  - Track 3–5: TCP 3-Way Handshake & TLS 1.3, B-Tree vs LSM-Tree/WAL, Consistent Hashing Ring, Token-Bucket Rate Limiter.
  - Track 7–8 (AI-Era Security): Zero Trust / IAM / mTLS, Web & API Security (`SQLi`, `IDOR`, `SSRF`), **OWASP LLM Top 10**, and **Secure RAG / DLP / AI Gateway Defense**.
- **Practice Hub & Mystery Triage Mode (`/practice`)**: 16 tiered exercises (`Apprentice / Practitioner / Expert`) plus blind Mystery Triage challenges.
- **6 Job-Ready Portfolio Blueprints (`/projects`)**: Checklists, GitHub URL storage, and interview pitches (including Secure RAG & Agent Hardening labs).
- **Dashboard (`/dashboard`) & Public Profile (`/u/[username]`)**: Multi-tier radial progress ring, 42-day streak heatmap, JSON backup/restore, and Verified ID proof cards.
- **Dual-Mode Accounts**: Runs immediately in **Guest Mode (`localStorage`)** with zero setup, or enables real Google/GitHub/Email accounts via Supabase.

## Local Run
```bash
npm install
npm run dev
```

## Production Build (Vercel)
```bash
npm run build
```

## Optional: Enable Supabase Cloud Accounts & Sync
1. Create a free Supabase project.
2. Run [`supabase/schema.sql`](supabase/schema.sql) in the Supabase SQL Editor (sets up RLS-protected tables for profiles, lesson progress, exercises, projects & streaks).
3. Copy `.env.example` to `.env.local` (or add in Vercel Environment Variables):
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```
4. Enable GitHub / Google / Email providers under Supabase Authentication.
