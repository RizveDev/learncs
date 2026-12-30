"use client";

import React, { useMemo, useState } from "react";
import { Filter, MapPin, RotateCcw } from "lucide-react";
import { useApp } from "@/context/AppContext";

const BIT_SIZE = 16;

function hashIndices(input: string): [number, number, number] {
  let h1 = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h1 ^= input.charCodeAt(i);
    h1 = Math.imul(h1, 16777619);
  }
  const a = Math.abs(h1) % BIT_SIZE;
  const b = Math.abs((h1 >> 5) ^ (input.length * 31)) % BIT_SIZE;
  const c = Math.abs((h1 >> 11) + input.charCodeAt(0) * 7) % BIT_SIZE;
  return [a, b, c];
}

export function GeoProbScaleViz() {
  const { lang } = useApp();
  const [tab, setTab] = useState<"bloom" | "geo">("bloom");

  // Bloom Filter Lab
  const [inserted, setInserted] = useState<string[]>(["dhaka", "foodpanda"]);
  const [query, setQuery] = useState("uber");
  const [newWord, setNewWord] = useState("");

  const bits = useMemo(() => {
    const arr = Array<boolean>(BIT_SIZE).fill(false);
    for (const w of inserted) {
      for (const idx of hashIndices(w)) arr[idx] = true;
    }
    return arr;
  }, [inserted]);

  const queryBits = query.trim() ? hashIndices(query.trim().toLowerCase()) : null;
  const maybeIn = queryBits ? queryBits.every((i) => bits[i]) : false;
  const actuallyIn = inserted.includes(query.trim().toLowerCase());

  // Geo Grid Lab
  const [riderCell, setRiderCell] = useState(14); // 6x6 grid (0..35)
  const neighbors = useMemo(() => {
    const r = Math.floor(riderCell / 6);
    const c = riderCell % 6;
    const set = new Set<number>();
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= 0 && nr < 6 && nc >= 0 && nc < 6) set.add(nr * 6 + nc);
      }
    }
    return set;
  }, [riderCell]);

  return (
    <div className="space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-bold text-[var(--text)]">
          {tab === "bloom" ? (
            <Filter className="h-4 w-4 text-[#40a944]" />
          ) : (
            <MapPin className="h-4 w-4 text-[#40a944]" />
          )}
          <span>
            {lang === "bn"
              ? "Bloom Filter ও Geospatial H3/Geohash ল্যাব"
              : "Bloom Filter & Geospatial Grid Lab"}
          </span>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setTab("bloom")}
            className={`rounded-lg px-3 py-1 text-xs font-bold cursor-pointer ${
              tab === "bloom" ? "bg-[#40a944] text-white" : "bg-[var(--surface-alt)] text-[var(--text-muted)]"
            }`}
          >
            Bloom Filter
          </button>
          <button
            type="button"
            onClick={() => setTab("geo")}
            className={`rounded-lg px-3 py-1 text-xs font-bold cursor-pointer ${
              tab === "geo" ? "bg-[#40a944] text-white" : "bg-[var(--surface-alt)] text-[var(--text-muted)]"
            }`}
          >
            Geohash / H3 Grid
          </button>
        </div>
      </div>

      {tab === "bloom" ? (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            <input
              type="text"
              value={newWord}
              onChange={(e) => setNewWord(e.target.value)}
              placeholder={lang === "bn" ? "নতুন শব্দ যোগ করো..." : "Add key (e.g. redis)..."}
              className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs outline-none focus:border-[#40a944]"
            />
            <button
              type="button"
              onClick={() => {
                const w = newWord.trim().toLowerCase();
                if (w && !inserted.includes(w)) setInserted((p) => [...p, w]);
                setNewWord("");
              }}
              className="rounded-lg bg-[#40a944] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#369b3d] cursor-pointer"
            >
              Insert
            </button>
            <button
              type="button"
              onClick={() => {
                setInserted(["dhaka", "foodpanda"]);
                setQuery("uber");
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] px-2.5 py-1.5 text-xs text-[var(--text-muted)] cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" /> Reset
            </button>
          </div>

          <div className="grid grid-cols-8 gap-1.5 sm:grid-cols-16">
            {bits.map((on, i) => {
              const checked = queryBits?.includes(i);
              return (
                <div
                  key={i}
                  className={`flex flex-col items-center rounded-md border py-1.5 font-mono-code text-xs font-bold ${
                    checked
                      ? "border-amber-500 ring-2 ring-amber-400/50"
                      : "border-[var(--border)]"
                  } ${on ? "bg-[#40a944] text-white" : "bg-[var(--bg)] text-[var(--text-muted)]"}`}
                >
                  <span className="text-[9px] opacity-70">{i}</span>
                  <span>{on ? "1" : "0"}</span>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-[var(--text-muted)]">Query:</span>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs outline-none focus:border-[#40a944]"
            />
            {query.trim() && (
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  !maybeIn
                    ? "bg-sky-500/15 text-sky-700 dark:text-sky-300"
                    : actuallyIn
                      ? "bg-[#40a944]/15 text-[#2f8a33] dark:text-[#6fcf73]"
                      : "bg-amber-500/15 text-amber-800 dark:text-amber-300"
                }`}
              >
                {!maybeIn
                  ? lang === "bn"
                    ? "১০০% নিশ্চিত — নেই! (DB স্কিপ)"
                    : "DEFINITELY NOT present (Skip DB)"
                  : actuallyIn
                    ? lang === "bn"
                      ? "হয়তো আছে — সত্যিই আছে!"
                      : "MAYBE present (True Positive)"
                    : lang === "bn"
                      ? "False Positive! (ছিল না, তবু সব বিট 1)"
                      : "FALSE POSITIVE! (all hashed bits happened to be 1)"}
              </span>
            )}
          </div>
          <p className="text-[11.5px] text-[var(--text-muted)]">
            Inserted keys: <span className="font-mono-code font-semibold">{inserted.join(", ")}</span>
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          <p className="text-xs text-[var(--text-muted)]">
            {lang === "bn"
              ? "যেকোনো সেলে ক্লিক করে ইউজারকে সরাও — শুধু কাছের ৯টি সেল স্ক্যান করেই রাইডার খুঁজে বের করা যায়!"
              : "Click any cell to move the rider — only the center cell + 8 neighbors are scanned instead of the whole city."}
          </p>
          <div className="grid max-w-sm grid-cols-6 gap-1.5">
            {Array.from({ length: 36 }).map((_, idx) => {
              const isCenter = idx === riderCell;
              const isNbr = neighbors.has(idx);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setRiderCell(idx)}
                  className={`flex h-10 items-center justify-center rounded-md border font-mono-code text-[10.5px] font-bold transition cursor-pointer ${
                    isCenter
                      ? "border-[#40a944] bg-[#40a944] text-white"
                      : isNbr
                        ? "border-[#40a944]/40 bg-[#eef8ef] text-[#2f8a33] dark:bg-[#1d311f] dark:text-[#6fcf73]"
                        : "border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)] hover:border-[#40a944]"
                  }`}
                >
                  {isCenter ? "YOU" : `g${idx}`}
                </button>
              );
            })}
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs sm:max-w-sm">
            <div className="rounded-lg border border-rose-500/25 bg-rose-500/[0.06] p-2.5">
              <div className="text-[10px] font-bold uppercase text-rose-600 dark:text-rose-400">Naive Full Scan</div>
              <div className="mt-0.5 font-mono-code font-bold">1,000,000 drivers</div>
            </div>
            <div className="rounded-lg border border-[#40a944]/35 bg-[#eef8ef] p-2.5 dark:bg-[#1d311f]">
              <div className="text-[10px] font-bold uppercase text-[#2f8a33] dark:text-[#6fcf73]">Geohash / H3</div>
              <div className="mt-0.5 font-mono-code font-bold">~9 cells (~42 drivers)</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
