"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Database, Search, Zap, AlertCircle, Layers, ArrowRightLeft } from "lucide-react";
import { useApp } from "@/context/AppContext";

type MainMode = "index" | "nplusone";

const TOTAL_ROWS = 1_000_000;
const TOTAL_PAGES = 10_000; // ~100 rows per 8KB page
const SAMPLE_GRID = 40; // visual cells representing 10,000 pages (each cell = 250 pages)
const TARGET_CELL = 29; // row 742,190 sits roughly here
const N_ITEMS = 100;

export function SqlIndexViz() {
  const { lang } = useApp();
  const [mode, setMode] = useState<MainMode>("index");
  const [useIndex, setUseIndex] = useState(true);
  const [useJoin, setUseJoin] = useState(true);

  const pagesScanned = useIndex ? 4 : TOTAL_PAGES;
  const kbRead = useIndex ? "32 KB" : "80 MB";
  const latencyMs = useIndex ? "0.4 ms" : "420 ms";
  const speedup = Math.round(TOTAL_PAGES / 4);

  const nPlusOneTrips = N_ITEMS + 1;
  const rttMs = 2; // realistic LAN/AZ round trip
  const tripCount = useJoin ? 1 : nPlusOneTrips;
  const networkMs = useJoin ? 2.4 : nPlusOneTrips * rttMs;

  return (
    <div className="space-y-4">
      {/* Top Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setMode("index")}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 cursor-pointer transition-colors ${
              mode === "index"
                ? "bg-blue-600 text-white"
                : "text-[var(--text-muted)] hover:text-[var(--text)]"
            }`}
          >
            <Search className="h-3.5 w-3.5" />
            {lang === "bn" ? "Table Scan vs Index Seek" : "Table Scan vs Index Seek"}
          </button>
          <button
            type="button"
            onClick={() => setMode("nplusone")}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 cursor-pointer transition-colors ${
              mode === "nplusone"
                ? "bg-violet-600 text-white"
                : "text-[var(--text-muted)] hover:text-[var(--text)]"
            }`}
          >
            <ArrowRightLeft className="h-3.5 w-3.5" />
            {lang === "bn" ? "N+1 Query vs JOIN" : "N+1 Query vs JOIN"}
          </button>
        </div>

        <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono-code text-[11px] font-bold text-[var(--text-muted)]">
          {mode === "index"
            ? `${TOTAL_ROWS.toLocaleString()} rows • ${TOTAL_PAGES.toLocaleString()} pages`
            : `${N_ITEMS} orders • ${rttMs}ms RTT`}
        </span>
      </div>

      <AnimatePresence mode="wait">
        {mode === "index" ? (
          <motion.div
            key="index-mode"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)] p-4"
          >
            {/* Sub-toggle */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setUseIndex(false)}
                  className={`rounded-md px-3 py-1.5 cursor-pointer transition-colors ${
                    !useIndex ? "bg-rose-600 text-white" : "text-[var(--text-muted)]"
                  }`}
                >
                  {lang === "bn" ? "Full Table Scan" : "Full Table Scan"}
                </button>
                <button
                  type="button"
                  onClick={() => setUseIndex(true)}
                  className={`rounded-md px-3 py-1.5 cursor-pointer transition-colors ${
                    useIndex ? "bg-emerald-600 text-white" : "text-[var(--text-muted)]"
                  }`}
                >
                  {lang === "bn" ? "B-Tree Index Seek" : "B-Tree Index Seek"}
                </button>
              </div>
              <code className="rounded bg-[var(--surface)] px-2.5 py-1 font-mono-code text-[11px] text-[var(--text)] border border-[var(--border)]">
                SELECT * FROM Orders WHERE OrderId = 742190;
              </code>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 text-center">
                <div className="text-[11px] text-[var(--text-muted)]">
                  {lang === "bn" ? "পেজ স্ক্যান হয়েছে" : "Pages Scanned"}
                </div>
                <div
                  className={`mt-1 font-mono-code text-lg font-extrabold ${
                    useIndex
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-rose-600 dark:text-rose-400"
                  }`}
                >
                  {pagesScanned.toLocaleString()}
                </div>
              </div>
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 text-center">
                <div className="text-[11px] text-[var(--text-muted)]">
                  {lang === "bn" ? "ডিস্ক I/O রিড" : "Disk I/O Read"}
                </div>
                <div className="mt-1 font-mono-code text-lg font-extrabold text-[var(--text)]">
                  {kbRead}
                </div>
              </div>
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 text-center">
                <div className="text-[11px] text-[var(--text-muted)]">
                  {lang === "bn" ? "আনুমানিক সময়" : "Est. Latency"}
                </div>
                <div
                  className={`mt-1 font-mono-code text-lg font-extrabold ${
                    useIndex
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-rose-600 dark:text-rose-400"
                  }`}
                >
                  {latencyMs}
                </div>
              </div>
            </div>

            {/* Visual Plan */}
            {useIndex ? (
              <div className="space-y-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/5 p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                  <Layers className="h-4 w-4" />
                  {lang === "bn"
                    ? "B-Tree পথ: মাত্র ৪টি পেজ পড়ে সরাসরি #742190 রো-তে জাম্প (O(log N))"
                    : "B-Tree path: jumps straight to row #742190 in just 4 page reads (O(log N))"}
                </div>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {[
                    { lvl: "Page 1 • Root", range: "Keys 1..1,000,000" },
                    { lvl: "Page 2 • Branch L1", range: "Keys 500k..800k" },
                    { lvl: "Page 3 • Leaf", range: "Keys 742,100..742,200" },
                    { lvl: "Page 4 • Heap Row", range: "OrderId = 742,190 ✓" },
                  ].map((node, i) => (
                    <motion.div
                      key={node.lvl}
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.08 }}
                      className={`rounded-lg border p-2.5 text-center ${
                        i === 3
                          ? "border-emerald-500 bg-emerald-500/20 text-emerald-800 dark:text-emerald-200"
                          : "border-emerald-500/40 bg-[var(--surface)] text-[var(--text)]"
                      }`}
                    >
                      <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                        {node.lvl}
                      </div>
                      <div className="mt-1 font-mono-code text-[11px] font-semibold">
                        {node.range}
                      </div>
                    </motion.div>
                  ))}
                </div>
                <p className="text-[11px] text-[var(--text-muted)]">
                  {lang === "bn"
                    ? `ফলাফল: Full Scan-এর তুলনায় ${speedup.toLocaleString()}× কম পেজ রিড! EF Core-এ Read-only কোয়েরিতে AsNoTracking() যোগ করলে মেমোরি ওভারহেডও কমে।`
                    : `Result: ${speedup.toLocaleString()}× fewer pages read than a Full Table Scan! Pair with AsNoTracking() in EF Core for fast read-only queries.`}
                </p>
              </div>
            ) : (
              <div className="space-y-2.5 rounded-xl border border-rose-500/40 bg-rose-500/5 p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-rose-700 dark:text-rose-300">
                  <AlertCircle className="h-4 w-4" />
                  {lang === "bn"
                    ? "ইনডেক্স নেই! ডাটাবেস বাধ্য হয়ে ১০,০০০টি পেজই একে একে পড়ছে (O(N))"
                    : "No index! Engine must scan all 10,000 pages sequentially (O(N))"}
                </div>
                <div className="grid grid-cols-10 gap-1">
                  {Array.from({ length: SAMPLE_GRID }).map((_, i) => {
                    const isHit = i === TARGET_CELL;
                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0.2 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: Math.min(i * 0.012, 0.4) }}
                        className={`h-4 rounded-sm ${
                          isHit
                            ? "bg-emerald-500 ring-2 ring-emerald-300"
                            : "bg-rose-500/55"
                        }`}
                        title={isHit ? "Target row #742190 found here" : "Scanned wastefully"}
                      />
                    );
                  })}
                </div>
                <p className="text-[11px] text-[var(--text-muted)]">
                  {lang === "bn"
                    ? "প্রতিটি লাল বক্স ≈ ২৫০টি পেজ যা অযথা ডিস্ক ও RAM-এ লোড হয়েছে। সবুজ বক্সটিই একমাত্র দরকারি পেজ!"
                    : "Each red cell represents ~250 pages loaded wastefully into buffer pool just to find the single green target row."}
                </p>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="nplusone-mode"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)] p-4"
          >
            {/* Sub-toggle */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setUseJoin(false)}
                  className={`rounded-md px-3 py-1.5 cursor-pointer transition-colors ${
                    !useJoin ? "bg-rose-600 text-white" : "text-[var(--text-muted)]"
                  }`}
                >
                  {lang === "bn" ? "N+1 Query (101 ট্রিপ)" : "N+1 Query (101 trips)"}
                </button>
                <button
                  type="button"
                  onClick={() => setUseJoin(true)}
                  className={`rounded-md px-3 py-1.5 cursor-pointer transition-colors ${
                    useJoin ? "bg-emerald-600 text-white" : "text-[var(--text-muted)]"
                  }`}
                >
                  {lang === "bn" ? "JOIN / Include (1 ট্রিপ)" : "JOIN / Include (1 trip)"}
                </button>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--surface)] border border-[var(--border)] px-2.5 py-1 text-[11px] font-bold">
                <Zap className={`h-3.5 w-3.5 ${useJoin ? "text-emerald-500" : "text-rose-500"}`} />
                {useJoin
                  ? lang === "bn"
                    ? "~৮৪× দ্রুত নেটওয়ার্ক টাইম!"
                    : "~84× faster network time!"
                  : lang === "bn"
                  ? "নেটওয়ার্ক ল্যাটেন্সি বিস্ফোরণ!"
                  : "Network latency explosion!"}
              </span>
            </div>

            {/* Round trip cards */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 text-center">
                <div className="text-[11px] text-[var(--text-muted)]">
                  {lang === "bn" ? "মোট DB Round Trips" : "Total DB Round Trips"}
                </div>
                <div
                  className={`mt-1 font-mono-code text-xl font-extrabold ${
                    useJoin
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-rose-600 dark:text-rose-400"
                  }`}
                >
                  {tripCount}
                </div>
              </div>
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 text-center">
                <div className="text-[11px] text-[var(--text-muted)]">
                  {lang === "bn" ? "শুধু নেটওয়ার্ক সময়" : "Pure Network Wait"}
                </div>
                <div
                  className={`mt-1 font-mono-code text-xl font-extrabold ${
                    useJoin
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-rose-600 dark:text-rose-400"
                  }`}
                >
                  {networkMs} ms
                </div>
              </div>
              <div className="col-span-2 sm:col-span-1 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 text-center">
                <div className="text-[11px] text-[var(--text-muted)]">
                  {lang === "bn" ? "EF Core প্যাটার্ন" : "EF Core Pattern"}
                </div>
                <div className="mt-1 font-mono-code text-xs font-bold text-[var(--text)]">
                  {useJoin ? ".Include(o => o.Customer)" : "foreach { o.Customer.Name }"}
                </div>
              </div>
            </div>

            {/* Visual Waterfall */}
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="inline-flex items-center gap-1.5">
                  <Database className="h-4 w-4 text-violet-500" />
                  {lang === "bn"
                    ? "App Server ↔ Database রাউন্ড-ট্রিপ ভিজুয়ালাইজার"
                    : "App Server ↔ Database Round-Trip Waterfall"}
                </span>
                <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
                  {useJoin ? "1 SQL query" : "1 + 100 SQL queries"}
                </span>
              </div>

              {useJoin ? (
                <div className="space-y-2">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    style={{ originX: 0 }}
                    className="h-7 w-1/4 min-w-[140px] rounded-lg bg-emerald-500/85 px-3 flex items-center text-[11px] font-bold text-white"
                  >
                    1× LEFT JOIN (2.4 ms)
                  </motion.div>
                  <code className="block overflow-x-auto rounded-lg bg-[var(--surface-alt)] p-2.5 font-mono-code text-[11px] text-[var(--text)]">
                    SELECT o.Id, c.Name FROM Orders o LEFT JOIN Customers c ON o.CustomerId = c.Id;
                  </code>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-1">
                    <span className="rounded bg-blue-600 px-1.5 py-0.5 font-mono-code text-[10px] font-bold text-white">
                      Q1: SELECT 100 Orders
                    </span>
                    {Array.from({ length: 24 }).map((_, i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: i * 0.015 }}
                        className="rounded bg-rose-500/80 px-1 py-0.5 font-mono-code text-[9px] font-bold text-white"
                      >
                        Q{i + 2}
                      </motion.span>
                    ))}
                    <span className="rounded bg-rose-500/20 px-1.5 py-0.5 font-mono-code text-[10px] font-bold text-rose-700 dark:text-rose-300">
                      ... +76 more queries!
                    </span>
                  </div>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    {lang === "bn"
                      ? "লুপের ভেতর Lazy Loading-এর কারণে প্রতিটি অর্ডারের জন্য আলাদা করে `SELECT * FROM Customers WHERE Id = @p` যাচ্ছে — ১০০ অর্ডারে ১০১ বার নেটওয়ার্ক যাওয়া-আসা!"
                      : "Lazy loading inside a loop fires a separate `SELECT * FROM Customers WHERE Id = @p` per order — turning 1 query into 101 sequential network round trips!"}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
