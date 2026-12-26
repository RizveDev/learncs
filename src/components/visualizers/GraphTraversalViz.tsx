"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Play, Pause, RotateCcw, StepForward, ArrowLeft } from "lucide-react";
import { useApp } from "@/context/AppContext";

type Mode = "bfs" | "dfs";

interface GraphNode {
  id: string;
  x: number;
  y: number;
}

const NODES: GraphNode[] = [
  { id: "A", x: 64, y: 125 },
  { id: "B", x: 185, y: 50 },
  { id: "C", x: 185, y: 200 },
  { id: "D", x: 315, y: 50 },
  { id: "E", x: 315, y: 125 },
  { id: "F", x: 315, y: 200 },
  { id: "G", x: 446, y: 125 },
];

const NODE_MAP = Object.fromEntries(NODES.map((n) => [n.id, n]));

const EDGES: [string, string][] = [
  ["A", "B"],
  ["A", "C"],
  ["B", "D"],
  ["B", "E"],
  ["C", "E"],
  ["C", "F"],
  ["D", "G"],
  ["E", "G"],
  ["F", "G"],
];

const ADJ: Record<string, string[]> = {
  A: ["B", "C"],
  B: ["A", "D", "E"],
  C: ["A", "E", "F"],
  D: ["B", "G"],
  E: ["B", "C", "G"],
  F: ["C", "G"],
  G: ["D", "E", "F"],
};

interface StepFrame {
  current: string | null;
  visited: string[];
  frontier: string[];
  discoveredEdge: [string, string] | null;
  note: { bn: string; en: string };
}

function buildSteps(mode: Mode): StepFrame[] {
  const frames: StepFrame[] = [];
  const visited: string[] = [];
  const visitedSet = new Set<string>();
  const frontier: string[] = ["A"];

  frames.push({
    current: null,
    visited: [],
    frontier: ["A"],
    discoveredEdge: null,
    note:
      mode === "bfs"
        ? {
            bn: "শুরু: Queue (FIFO)-তে স্টার্ট নোড A রাখা হলো। প্রতিবার সামনের (front) নোড বের হবে।",
            en: "Start: pushed start node A into the Queue (FIFO). We always dequeue from the front.",
          }
        : {
            bn: "শুরু: Stack (LIFO)-তে স্টার্ট নোড A রাখা হলো। প্রতিবার উপরের (top) নোড বের হবে।",
            en: "Start: pushed start node A onto the Stack (LIFO). We always pop from the top.",
          },
  });

  while (frontier.length > 0) {
    const node = mode === "bfs" ? frontier.shift()! : frontier.pop()!;
    if (visitedSet.has(node)) continue;

    visitedSet.add(node);
    visited.push(node);

    const neighbors = mode === "bfs" ? ADJ[node] : [...ADJ[node]].reverse();
    const added: string[] = [];
    for (const nb of neighbors) {
      if (!visitedSet.has(nb) && !frontier.includes(nb)) {
        frontier.push(nb);
        added.push(nb);
      }
    }

    const firstEdge: [string, string] | null = added.length > 0 ? [node, added[0]] : null;

    frames.push({
      current: node,
      visited: [...visited],
      frontier: [...frontier],
      discoveredEdge: firstEdge,
      note:
        mode === "bfs"
          ? {
              bn:
                added.length > 0
                  ? `Dequeue: ${node} ভিজিট হলো → নতুন প্রতিবেশী [${added.join(", ")}] Queue-এর পেছনে যোগ হলো।`
                  : `Dequeue: ${node} ভিজিট হলো → কোনো নতুন প্রতিবেশী বাকি নেই।`,
              en:
                added.length > 0
                  ? `Dequeued ${node} → enqueued unseen neighbors [${added.join(", ")}] to the back of the Queue.`
                  : `Dequeued ${node} → no unseen neighbors left to enqueue.`,
            }
          : {
              bn:
                added.length > 0
                  ? `Pop: ${node} ভিজিট হলো → নতুন প্রতিবেশী [${added.join(", ")}] Stack-এর উপরে পুশ হলো।`
                  : `Pop: ${node} ভিজিট হলো → কোনো নতুন প্রতিবেশী নেই, এখন ব্যাকট্র্যাক করবে।`,
              en:
                added.length > 0
                  ? `Popped ${node} → pushed unseen neighbors [${added.join(", ")}] onto the top of the Stack.`
                  : `Popped ${node} → dead end for new nodes, backtracking via Stack.`,
            },
    });
  }

  return frames;
}

export function GraphTraversalViz() {
  const { lang } = useApp();
  const [mode, setMode] = useState<Mode>("bfs");
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const steps = useMemo(() => buildSteps(mode), [mode]);
  const safeIdx = Math.min(stepIdx, steps.length - 1);
  const frame = steps[safeIdx];
  const isDone = safeIdx === steps.length - 1;

  useEffect(() => {
    if (!playing) return;
    if (safeIdx >= steps.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((prev) => Math.min(prev + 1, steps.length - 1));
    }, 900);
    return () => window.clearTimeout(timer);
  }, [playing, safeIdx, steps.length]);

  const switchMode = (next: Mode) => {
    setMode(next);
    setStepIdx(0);
    setPlaying(false);
  };

  const handleReset = () => {
    setPlaying(false);
    setStepIdx(0);
  };

  const handleStep = () => {
    setPlaying(false);
    setStepIdx((prev) => (prev + 1 < steps.length ? prev + 1 : prev));
  };

  const handleBack = () => {
    setPlaying(false);
    setStepIdx((prev) => Math.max(0, prev - 1));
  };

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => switchMode("bfs")}
            className={`rounded-md px-3 py-1.5 cursor-pointer transition-colors ${
              mode === "bfs" ? "bg-sky-600 text-white" : "text-[var(--text-muted)]"
            }`}
          >
            {lang === "bn" ? "BFS (Queue - FIFO)" : "BFS (Queue - FIFO)"}
          </button>
          <button
            type="button"
            onClick={() => switchMode("dfs")}
            className={`rounded-md px-3 py-1.5 cursor-pointer transition-colors ${
              mode === "dfs" ? "bg-violet-600 text-white" : "text-[var(--text-muted)]"
            }`}
          >
            {lang === "bn" ? "DFS (Stack - LIFO)" : "DFS (Stack - LIFO)"}
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label={lang === "bn" ? "আগের ধাপ" : "Previous step"}
            onClick={handleBack}
            disabled={safeIdx === 0}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1.5 disabled:opacity-40 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleStep}
            disabled={isDone}
            className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white disabled:opacity-40 cursor-pointer"
          >
            <StepForward className="h-3.5 w-3.5" />
            {lang === "bn" ? "ধাপ" : "Step"}
          </button>
          <button
            type="button"
            aria-label={playing ? "Pause traversal" : "Auto-play traversal"}
            onClick={() => {
              if (isDone) {
                setStepIdx(0);
                setPlaying(true);
              } else {
                setPlaying((p) => !p);
              }
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-blue-500/50 bg-blue-500/10 px-2.5 py-1.5 text-xs font-bold text-blue-700 dark:text-blue-300 cursor-pointer"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing
              ? lang === "bn"
                ? "বিরতি"
                : "Pause"
              : lang === "bn"
              ? "চালাও"
              : "Play"}
          </button>
          <button
            type="button"
            aria-label={lang === "bn" ? "রিসেট" : "Reset"}
            onClick={handleReset}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1.5 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Graph SVG + Legend */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)] p-3">
        <svg
          viewBox="0 0 510 250"
          className="mx-auto w-full max-w-[540px]"
          role="img"
          aria-label="Graph traversal SVG diagram"
        >
          {/* Edges */}
          {EDGES.map(([u, v]) => {
            const nu = NODE_MAP[u];
            const nv = NODE_MAP[v];
            const bothVisited = frame.visited.includes(u) && frame.visited.includes(v);
            const isHighlighted =
              frame.discoveredEdge &&
              ((frame.discoveredEdge[0] === u && frame.discoveredEdge[1] === v) ||
                (frame.discoveredEdge[0] === v && frame.discoveredEdge[1] === u));

            return (
              <line
                key={`${u}-${v}`}
                x1={nu.x}
                y1={nu.y}
                x2={nv.x}
                y2={nv.y}
                stroke={
                  isHighlighted
                    ? "#f59e0b"
                    : bothVisited
                    ? "#10b981"
                    : "currentColor"
                }
                strokeOpacity={isHighlighted ? 0.95 : bothVisited ? 0.75 : 0.22}
                strokeWidth={isHighlighted ? 3.5 : bothVisited ? 3 : 2}
              />
            );
          })}

          {/* Nodes */}
          {NODES.map((node) => {
            const isCurrent = frame.current === node.id;
            const isVisited = frame.visited.includes(node.id);
            const inFrontier = frame.frontier.includes(node.id);
            const orderNum = frame.visited.indexOf(node.id);

            let fill = "var(--surface)";
            let stroke = "var(--border)";
            let textColor = "var(--text)";

            if (isCurrent) {
              fill = "#7c3aed";
              stroke = "#5b21b6";
              textColor = "#ffffff";
            } else if (isVisited) {
              fill = "#10b981";
              stroke = "#047857";
              textColor = "#ffffff";
            } else if (inFrontier) {
              fill = "#f59e0b";
              stroke = "#b45309";
              textColor = "#ffffff";
            }

            return (
              <g key={node.id}>
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r={isCurrent ? 25 : 22}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={isCurrent ? 3.5 : 2.5}
                  animate={{ r: isCurrent ? 25 : 22 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                />
                <text
                  x={node.x}
                  y={node.y + 5}
                  textAnchor="middle"
                  fontSize="14"
                  fontWeight="800"
                  fill={textColor}
                >
                  {node.id}
                </text>
                {orderNum !== -1 && (
                  <g>
                    <circle
                      cx={node.x + 17}
                      cy={node.y - 17}
                      r={9}
                      fill="#0f172a"
                      stroke="#ffffff"
                      strokeWidth="1.5"
                    />
                    <text
                      x={node.x + 17}
                      y={node.y - 13.5}
                      textAnchor="middle"
                      fontSize="9"
                      fontWeight="700"
                      fill="#ffffff"
                    >
                      {orderNum + 1}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>

        <div className="mt-2 flex flex-wrap justify-center gap-4 text-[11px] font-semibold text-[var(--text-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-violet-600" />
            {lang === "bn" ? "বর্তমান (Current)" : "Current"}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-amber-500" />
            {lang === "bn" ? "ফ্রন্টিয়ার (Queue/Stack)" : "Frontier (Queue/Stack)"}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-emerald-500" />
            {lang === "bn" ? "ভিজিটেড (Visited)" : "Visited"}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full border border-[var(--border)] bg-[var(--surface)]" />
            {lang === "bn" ? "অদেখা" : "Unvisited"}
          </span>
        </div>
      </div>

      {/* Frontier & Order Readouts */}
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold">
            <span>
              {mode === "bfs"
                ? lang === "bn"
                  ? "Queue (সামনে ← … → পেছনে)"
                  : "Queue (front ← … → back)"
                : lang === "bn"
                ? "Stack (নিচে … → উপরে/Top)"
                : "Stack (bottom … → top)"}
            </span>
            <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
              len = {frame.frontier.length}
            </span>
          </div>
          <div className="flex min-h-[30px] flex-wrap items-center gap-1.5 font-mono-code text-xs">
            {frame.frontier.length === 0 ? (
              <span className="text-[var(--text-muted)]">
                {lang === "bn" ? "খালি (সম্পন্ন!)" : "Empty (done!)"}
              </span>
            ) : (
              frame.frontier.map((item, idx) => {
                const isNext = mode === "bfs" ? idx === 0 : idx === frame.frontier.length - 1;
                return (
                  <motion.span
                    key={`${item}-${idx}`}
                    layout
                    initial={{ scale: 0.85, opacity: 0.5 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className={`rounded-md px-2.5 py-1 font-bold border ${
                      isNext
                        ? "border-amber-500 bg-amber-500/20 text-amber-800 dark:text-amber-200 ring-1 ring-amber-400"
                        : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text)]"
                    }`}
                  >
                    {item}
                    {isNext ? (mode === "bfs" ? " (front)" : " (top)") : ""}
                  </motion.span>
                );
              })
            )}
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold">
            <span>{lang === "bn" ? "Traversal অর্ডার" : "Traversal Order"}</span>
            <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
              {safeIdx}/{steps.length - 1}
            </span>
          </div>
          <div className="flex min-h-[30px] flex-wrap items-center gap-1.5 font-mono-code text-xs">
            {frame.visited.length === 0 ? (
              <span className="text-[var(--text-muted)]">
                {lang === "bn" ? "এখনও কোনো নোড ভিজিট হয়নি" : "No nodes visited yet"}
              </span>
            ) : (
              frame.visited.map((item, i) => (
                <span key={item} className="inline-flex items-center gap-1">
                  {i > 0 && <span className="text-[var(--text-muted)]">→</span>}
                  <span className="rounded-md bg-emerald-500/15 border border-emerald-500/40 px-2 py-0.5 font-bold text-emerald-700 dark:text-emerald-300">
                    {item}
                  </span>
                </span>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Step Note */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-3 text-xs leading-relaxed text-[var(--text)]">
        <span className="font-bold text-blue-600 dark:text-blue-400">
          {mode.toUpperCase()} •{" "}
        </span>
        {frame.note[lang]}
      </div>
    </div>
  );
}
