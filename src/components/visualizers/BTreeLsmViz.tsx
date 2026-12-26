"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Layers, RotateCcw } from "lucide-react";
import { useApp } from "@/context/AppContext";

export function BTreeLsmViz() {
  const { lang } = useApp();
  const [engine, setEngine] = useState<"btree" | "lsm">("lsm");
  const [writes, setWrites] = useState<string[]>(["k1=10", "k2=25"]);
  const [sstables, setSstables] = useState<string[][]>([["k0=5", "k1=1"]]);

  const addWrite = () => {
    const n = writes.length + 1;
    const entry = n % 2 === 0 ? `k1=${n * 10}` : `k${n}=${n * 7}`;
    if (writes.length >= 4 && engine === "lsm") {
      setSstables((prev) => [...prev, [...writes, entry]]);
      setWrites([]);
    } else {
      setWrites((prev) => [...prev, entry]);
    }
  };

  const compact = () => {
    const map = new Map<string, string>();
    [...sstables, writes].flat().forEach((e) => {
      const [k, v] = e.split("=");
      map.set(k, v);
    });
    const merged = Array.from(map.entries()).sort().map(([k, v]) => `${k}=${v}`);
    setSstables([merged]);
    setWrites([]);
  };

  const reset = () => {
    setWrites(["k1=10", "k2=25"]);
    setSstables([["k0=5", "k1=1"]]);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5 text-xs font-semibold">
          <button onClick={() => setEngine("lsm")} className={`rounded-md px-3 py-1.5 cursor-pointer ${engine === "lsm" ? "bg-violet-600 text-white" : "text-[var(--text-muted)]"}`}>
            LSM-Tree (RocksDB/Cassandra)
          </button>
          <button onClick={() => setEngine("btree")} className={`rounded-md px-3 py-1.5 cursor-pointer ${engine === "btree" ? "bg-blue-600 text-white" : "text-[var(--text-muted)]"}`}>
            B-Tree (Postgres/MySQL)
          </button>
        </div>

        <div className="flex gap-1.5">
          <button onClick={addWrite} className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white cursor-pointer">
            <Plus className="h-3.5 w-3.5" /> Write
          </button>
          {engine === "lsm" && (
            <button onClick={compact} className="inline-flex items-center gap-1 rounded-lg border border-violet-500/60 bg-violet-500/10 px-3 py-1.5 text-xs font-bold text-violet-700 dark:text-violet-300 cursor-pointer">
              <Layers className="h-3.5 w-3.5" /> Compact
            </button>
          )}
          <button aria-label="Reset" onClick={reset} className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1.5 cursor-pointer">
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {engine === "lsm" ? (
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4">
            <div className="text-xs font-bold text-amber-700 dark:text-amber-300">RAM: MemTable + WAL (fsync)</div>
            <div className="mt-2 flex flex-wrap gap-1.5 font-mono-code text-xs">
              {writes.length === 0 ? (
                <span className="text-[var(--text-muted)]">flushed → SSTable!</span>
              ) : (
                writes.map((w, i) => (
                  <motion.span key={`${w}-${i}`} initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="rounded bg-[var(--surface)] px-2 py-1 font-bold border border-amber-500/40">
                    {w}
                  </motion.span>
                ))
              )}
            </div>
          </div>
          <div className="rounded-xl border border-violet-500/40 bg-violet-500/10 p-4">
            <div className="text-xs font-bold text-violet-700 dark:text-violet-300">Disk: Immutable SSTables ({sstables.length})</div>
            <div className="mt-2 space-y-1.5 font-mono-code text-xs">
              {sstables.map((tb, idx) => (
                <div key={idx} className="rounded bg-[var(--surface)] px-2.5 py-1.5 border border-violet-500/30">
                  L{idx}: [{tb.join(", ")}]
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-blue-500/40 bg-blue-500/10 p-4 space-y-2">
          <div className="text-xs font-bold text-blue-700 dark:text-blue-300">Disk: Fixed 4–16KB Page (In-Place Update)</div>
          <div className="flex flex-wrap gap-2 font-mono-code text-xs">
            {Array.from(
              new Map(
                [...sstables, writes].flat().map((e) => {
                  const [k, v] = e.split("=");
                  return [k, v];
                })
              ).entries()
            )
              .sort()
              .map(([k, v]) => (
                <motion.div key={`${k}-${v}`} layout className="rounded-lg border border-blue-500/50 bg-[var(--surface)] px-3 py-2 font-bold">
                  {k}={v}
                </motion.div>
              ))}
          </div>
        </div>
      )}

      <p className="text-xs text-[var(--text-muted)]">
        {lang === "bn"
          ? engine === "lsm"
            ? "LSM-Tree প্রতিটি Write ডিস্কে সিকোয়েনশিয়াল অ্যাপেন্ড করে (সুপার ফাস্ট Write!), তারপর Compact চেপে পুরনো ডুপ্লিকেট কী মুছে ফেলো।"
            : "B-Tree সবসময় সাজানো পেজেই সরাসরি (in-place) আপডেট করে — তাই Read খুব দ্রুত ও প্রেডিক্টেবল!"
          : engine === "lsm"
          ? "LSM-Tree appends writes sequentially (ultra-fast!), then merges duplicate keys during compaction."
          : "B-Tree updates sorted pages in place — keeping reads fast and predictable."}
      </p>
    </div>
  );
}
