"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { useApp } from "@/context/AppContext";

const KEYS = [
  { id: "user:1", pos: 25 },
  { id: "user:2", pos: 95 },
  { id: "img:7", pos: 150 },
  { id: "cart:4", pos: 210 },
  { id: "feed:9", pos: 280 },
  { id: "tok:3", pos: 335 },
];

const ALL_NODES = [
  { id: "S1", pos: 45, color: "text-emerald-500 border-emerald-500 bg-emerald-500/15" },
  { id: "S2", pos: 165, color: "text-blue-500 border-blue-500 bg-blue-500/15" },
  { id: "S3", pos: 295, color: "text-violet-500 border-violet-500 bg-violet-500/15" },
  { id: "S4", pos: 110, color: "text-amber-500 border-amber-500 bg-amber-500/15" },
  { id: "S5", pos: 230, color: "text-rose-500 border-rose-500 bg-rose-500/15" },
];

function ownerOf(keyPos: number, nodes: typeof ALL_NODES) {
  const sorted = [...nodes].sort((a, b) => a.pos - b.pos);
  return sorted.find((n) => n.pos >= keyPos) ?? sorted[0];
}

export function ConsistentHashingViz() {
  const { lang } = useApp();
  const [count, setCount] = useState(3);
  const activeNodes = ALL_NODES.slice(0, count);
  const prevNodes = ALL_NODES.slice(0, 3);

  const movedCount = KEYS.filter((k) => ownerOf(k.pos, activeNodes).id !== ownerOf(k.pos, prevNodes).id).length;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCount((c) => Math.max(2, c - 1))}
            disabled={count <= 2}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-bold disabled:opacity-40 cursor-pointer"
          >
            <Minus className="h-3.5 w-3.5" /> Remove Node
          </button>
          <span className="font-mono-code text-xs font-bold">{count} nodes</span>
          <button
            onClick={() => setCount((c) => Math.min(5, c + 1))}
            disabled={count >= 5}
            className="inline-flex items-center gap-1 rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-bold text-white disabled:opacity-40 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" /> Add Node
          </button>
        </div>

        <span className="rounded-full bg-emerald-500/15 px-3 py-1 font-mono-code text-xs font-bold text-emerald-700 dark:text-emerald-300">
          {lang === "bn" ? `সরানো কী (vs 3 nodes): ${movedCount}/${KEYS.length}` : `Moved keys (vs 3 nodes): ${movedCount}/${KEYS.length}`}
        </span>
      </div>

      {/* Ring bar mapped 0..360 */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <div className="relative h-14 rounded-full bg-gradient-to-r from-slate-200 via-slate-300 to-slate-200 dark:from-slate-800 dark:via-slate-700 dark:to-slate-800">
          {activeNodes.map((n) => (
            <div
              key={n.id}
              style={{ left: `${(n.pos / 360) * 100}%` }}
              className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 px-2 py-1 font-mono-code text-[10px] font-extrabold shadow ${n.color}`}
            >
              {n.id}
            </div>
          ))}
        </div>
        <div className="mt-1 flex justify-between font-mono-code text-[10px] text-[var(--text-muted)]">
          <span>0°</span><span>90°</span><span>180°</span><span>270°</span><span>360° → 0°</span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 font-mono-code text-xs">
          {KEYS.map((k) => {
            const own = ownerOf(k.pos, activeNodes);
            const moved = own.id !== ownerOf(k.pos, prevNodes).id;
            return (
              <div
                key={k.id}
                className={`flex items-center justify-between rounded-lg border px-2.5 py-2 ${
                  moved ? "border-amber-500 bg-amber-500/15" : "border-[var(--border)] bg-[var(--surface-alt)]"
                }`}
              >
                <span>{k.id} ({k.pos}°)</span>
                <span className="font-bold">→ {own.id}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
