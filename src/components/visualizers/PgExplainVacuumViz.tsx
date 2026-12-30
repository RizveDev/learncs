"use client";

import React, { useState } from "react";
import { AlertTriangle, Database, Gauge, ShieldCheck } from "lucide-react";
import { useApp } from "@/context/AppContext";

type IndexType = "btree" | "skipscan" | "gin" | "gist" | "brin";

const INDEX_DATA: Record<
  IndexType,
  {
    label: string;
    sizeMb: string;
    sharedHits: string;
    sharedReads: string;
    noteBn: string;
    noteEn: string;
    query: string;
  }
> = {
  btree: {
    label: "B-Tree (UUIDv7)",
    sizeMb: "140 MB",
    sharedHits: "4",
    sharedReads: "0",
    noteBn: "PG 18-এর `uuidv7()` সময়-অনুযায়ী সাজানো থাকায় UUIDv4-এর তুলনায় B-Tree page-split ও WAL bloat অনেক কমে যায়!",
    noteEn: "PG 18 `uuidv7()` inserts monotonically, eliminating random UUIDv4 B-tree page splits and WAL bloat.",
    query: "SELECT * FROM orders WHERE id = '0195...';  -- Index Searches: 1",
  },
  skipscan: {
    label: "B-Tree Skip Scan (PG 18)",
    sizeMb: "140 MB",
    sharedHits: "12",
    sharedReads: "0",
    noteBn: "মাল্টিকলাম ইনডেক্স `(region, created_at)`-এ `region` ছাড়া শুধু `created_at` খুঁজলেও PG 18 Skip Scan ব্যবহার করতে পারে!",
    noteEn: "PG 18 B-tree Skip Scan uses `(region, created_at)` even when leading `region` (low cardinality) is omitted!",
    query: "EXPLAIN (ANALYZE, BUFFERS) SELECT * FROM orders WHERE created_at > now()-'1h';",
  },
  gin: {
    label: "GIN (JSONB / Full-Text)",
    sizeMb: "380 MB",
    sharedHits: "18",
    sharedReads: "1",
    noteBn: "JSONB `@>` ও `tsvector` সার্চের জন্য সেরা; কিন্তু লিখতে ধীর বলে `fastupdate` ও `gin_pending_list_limit` টিউন করতে হয়।",
    noteEn: "Optimal for JSONB `@>` & full-text search; tune `fastupdate` & `gin_pending_list_limit` for write bursts.",
    query: "SELECT * FROM menu WHERE tags @> '[\"spicy\",\"biryani\"]';",
  },
  gist: {
    label: "GiST (Ranges / Geo)",
    sizeMb: "220 MB",
    sharedHits: "9",
    sharedReads: "2",
    noteBn: "ওভারল্যাপিং সময়সীমা (`tsrange`), পোস্টGIS লোকেশন, ও `EXCLUDE USING gist` (ডাবল-বুকিং ঠেকানো!) এর জন্য সেরা।",
    noteEn: "Handles overlapping ranges (`tsrange`), PostGIS geometries, and `EXCLUDE USING gist` constraints.",
    query: "SELECT * FROM bookings WHERE stay && '[2026-12-30,2027-01-02)'::daterange;",
  },
  brin: {
    label: "BRIN (Time-Series TB)",
    sizeMb: "1.2 MB!",
    sharedHits: "6",
    sharedReads: "48",
    noteBn: "টেরাবাইট append-only লগ টেবিলে ৩০০ গুণ ছোট! শর্ত: টেবিলের physical correlation ~1.0 হতে হবে (`pg_stats`)।",
    noteEn: "Tiny summary index (~300× smaller than B-tree) for append-only tables with high physical correlation.",
    query: "SELECT count(*) FROM events WHERE created_at >= '2026-12-01';",
  },
};

export function PgExplainVacuumViz() {
  const { lang } = useApp();
  const [tab, setTab] = useState<"index" | "vacuum">("index");
  const [idx, setIdx] = useState<IndexType>("btree");
  const [xidAgeM, setXidAgeM] = useState(400); // millions remaining before wraparound? Actually consumed: 0..2147M

  const remainingM = Math.max(0, 2147 - xidAgeM);
  const status =
    remainingM < 3 ? "freeze" : remainingM < 100 ? "warn" : "ok";
  const cur = INDEX_DATA[idx];

  return (
    <div className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
      <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-1">
        <button
          type="button"
          onClick={() => setTab("index")}
          className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
            tab === "index"
              ? "bg-indigo-600 text-white shadow-sm"
              : "text-[var(--text-muted)] hover:text-[var(--text)]"
          }`}
        >
          <Database className="h-3.5 w-3.5" />
          {lang === "bn" ? "Indexes ও EXPLAIN BUFFERS" : "Indexes & EXPLAIN BUFFERS"}
        </button>
        <button
          type="button"
          onClick={() => setTab("vacuum")}
          className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
            tab === "vacuum"
              ? "bg-rose-600 text-white shadow-sm"
              : "text-[var(--text-muted)] hover:text-[var(--text)]"
          }`}
        >
          <Gauge className="h-3.5 w-3.5" />
          {lang === "bn" ? "XID Wraparound ও Autovacuum" : "XID Wraparound & Autovacuum"}
        </button>
      </div>

      {tab === "index" ? (
        <div className="space-y-3.5">
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(INDEX_DATA) as IndexType[]).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setIdx(k)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                  idx === k
                    ? "border-indigo-500 bg-indigo-500/15 text-indigo-700 dark:text-indigo-300"
                    : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                {INDEX_DATA[k].label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-2.5 text-xs">
            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-3">
              <div className="text-[10px] uppercase text-[var(--text-muted)]">Index Size</div>
              <div className="mt-1 font-mono-code text-base font-black text-indigo-500">
                {cur.sizeMb}
              </div>
            </div>
            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-3">
              <div className="text-[10px] uppercase text-[var(--text-muted)]">Buffers: Shared Hit</div>
              <div className="mt-1 font-mono-code text-base font-black text-emerald-500">
                {cur.sharedHits} blks
              </div>
            </div>
            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-3">
              <div className="text-[10px] uppercase text-[var(--text-muted)]">Shared Read (Disk)</div>
              <div className="mt-1 font-mono-code text-base font-black text-sky-500">
                {cur.sharedReads} blks
              </div>
            </div>
          </div>

          <pre className="overflow-x-auto rounded-lg border border-[var(--border)] bg-[#1a1a1a] p-3 font-mono-code text-[11px] text-emerald-300">
            {cur.query}
          </pre>

          <p className="rounded-lg border border-indigo-500/25 bg-indigo-500/[0.06] p-3 text-xs leading-relaxed text-[var(--text-muted)]">
            {lang === "bn" ? cur.noteBn : cur.noteEn}
          </p>
        </div>
      ) : (
        <div className="space-y-3.5">
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-3 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span>
                {lang === "bn"
                  ? "ডাটাবেস Transaction ID Age (`age(datfrozenxid)`)"
                  : "Database XID Age (`age(datfrozenxid)`)"}
              </span>
              <span className="font-mono-code text-rose-500">
                {xidAgeM}M / 2,147M
              </span>
            </div>
            <input
              type="range"
              min={50}
              max={2146}
              step={10}
              value={xidAgeM}
              onChange={(e) => setXidAgeM(Number(e.target.value))}
              className="w-full accent-rose-500"
            />
            <div className="flex flex-wrap gap-1.5 pt-1 text-[11px]">
              <button
                type="button"
                onClick={() => setXidAgeM(400)}
                className="rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 cursor-pointer"
              >
                Healthy (400M)
              </button>
              <button
                type="button"
                onClick={() => setXidAgeM(2060)}
                className="rounded border border-amber-500/50 bg-amber-500/10 px-2 py-0.5 cursor-pointer"
              >
                Warning (&lt;100M left)
              </button>
              <button
                type="button"
                onClick={() => setXidAgeM(2145)}
                className="rounded border border-rose-500/50 bg-rose-500/10 px-2 py-0.5 cursor-pointer"
              >
                READ-ONLY (&lt;3M left!)
              </button>
            </div>
          </div>

          <div className="rounded-lg border border-[var(--border)] bg-[#1a1a1a] p-3.5 text-xs space-y-2 text-slate-200">
            <div className="flex items-center justify-between font-mono-code text-[11px]">
              <span>Remaining XIDs before wraparound</span>
              <span
                className={
                  status === "freeze"
                    ? "text-rose-400"
                    : status === "warn"
                      ? "text-amber-400"
                      : "text-emerald-400"
                }
              >
                {remainingM}M ({status === "freeze" ? "WRITES REFUSED!" : status === "warn" ? "WARNING!" : "OK"})
              </span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className={`h-full transition-all ${
                  status === "freeze"
                    ? "bg-rose-500"
                    : status === "warn"
                      ? "bg-amber-400"
                      : "bg-emerald-500"
                }`}
                style={{ width: `${Math.min(100, Math.round((xidAgeM / 2147) * 100))}%` }}
              />
            </div>
            <div className="flex items-start gap-2 pt-1 text-xs leading-relaxed">
              {status === "ok" ? (
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              ) : (
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              )}
              <span>
                {status === "ok" &&
                  (lang === "bn"
                    ? "স্বাভাবিক। PG 19-এ `pg_stat_autovacuum_scores` প্রাইওরিটি স্কোর দিয়ে ব্যস্ত টেবিল আগে ভ্যাকুয়াম করে, আর `REPACK (CONCURRENTLY)` লক-ফ্রি ব্লট পরিষ্কার করে!"
                    : "Healthy. PG 19 prioritizes urgent tables via `pg_stat_autovacuum_scores`, and `REPACK (CONCURRENTLY)` reclaims bloat online.")}
                {status === "warn" &&
                  (lang === "bn"
                    ? "সতর্কতা (<100M বাকি)! এখনই ব্লকার খুঁজে বের করো: `pg_prepared_xacts`, লং-রানিং `pg_stat_activity` (`age(backend_xid)`), ও stale `pg_replication_slots`।"
                    : "Warning (<100M remaining)! Clear blockers immediately: old `pg_prepared_xacts`, long open transactions, and stale `pg_replication_slots`.")}
                {status === "freeze" &&
                  (lang === "bn"
                    ? "জরুরি (<3M বাকি — Read-Only)! অফিসিয়াল PG ডকস অনুযায়ী **single-user mode-এ যাবে না** এবং **`VACUUM FULL` বা `FREEZE` চালাবে না** (XID নষ্ট করে)! আগে ব্লকার কেটে superuser দিয়ে সাধারণ `VACUUM` চালাও।"
                    : "Emergency (<3M left — writes refused)! Official docs warn: do NOT enter single-user mode and do NOT run `VACUUM FULL`/`FREEZE`. Clear blockers and run plain superuser `VACUUM`!")}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
