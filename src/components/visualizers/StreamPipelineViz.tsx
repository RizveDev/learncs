"use client";

import React, { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Layers,
  Clock,
  Send,
  Play,
  RotateCcw,
  Users,
  FastForward,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Sparkles,
  Terminal,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

type ActiveTab = "partitions" | "watermarks";
type ConsumerCount = 1 | 2 | 3;
type LatePolicy = "allowed_lateness" | "drop";

interface PartitionRecord {
  offset: number;
  key: string;
  payload: string;
}

interface PartitionState {
  id: number;
  label: string;
  records: PartitionRecord[];
  committedOffset: number;
}

interface LogMessage {
  id: number;
  badge: string;
  tone: "emerald" | "blue" | "amber" | "rose" | "violet";
  text: { bn: string; en: string };
}

interface StreamEvent {
  id: number;
  label: string;
  eventTime: number;
  processingTime: number;
  windowId: "00-10" | "10-20";
  outcome: "ON_TIME" | "LATE_ACCEPTED" | "SIDE_OUTPUT" | "DROPPED";
  watermarkAtArrival: number;
}

const SAMPLE_KEYS = [
  { key: "user:alice", payload: "click" },
  { key: "user:bob", payload: "pay" },
  { key: "user:charlie", payload: "view" },
  { key: "order:402", payload: "ship" },
  { key: "order:519", payload: "cart" },
  { key: "pay:881", payload: "auth" },
];

function hashKeyToPartition(key: string): number {
  let sum = 0;
  for (let i = 0; i < key.length; i += 1) {
    sum = (sum * 31 + key.charCodeAt(i)) % 997;
  }
  return sum % 3;
}

function getConsumerAssignments(consumerCount: ConsumerCount): Record<number, number> {
  // Maps partitionIndex (0, 1, 2) -> consumerIndex (0, 1, 2)
  if (consumerCount === 1) return { 0: 0, 1: 0, 2: 0 };
  if (consumerCount === 2) return { 0: 0, 1: 0, 2: 1 };
  return { 0: 0, 1: 1, 2: 2 };
}

const CONSUMER_STYLES: {
  name: string;
  badgeCls: string;
  borderCls: string;
}[] = [
  {
    name: "C1",
    badgeCls: "border-blue-500/45 bg-blue-500/15 text-blue-700 dark:text-blue-300",
    borderCls: "border-blue-500/45",
  },
  {
    name: "C2",
    badgeCls: "border-violet-500/45 bg-violet-500/15 text-violet-700 dark:text-violet-300",
    borderCls: "border-violet-500/45",
  },
  {
    name: "C3",
    badgeCls: "border-emerald-500/45 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
    borderCls: "border-emerald-500/45",
  },
];

function createInitialPartitions(): PartitionState[] {
  return [
    {
      id: 0,
      label: "P0",
      committedOffset: 1,
      records: [
        { offset: 0, key: "user:charlie", payload: "view" },
        { offset: 1, key: "order:402", payload: "ship" },
      ],
    },
    {
      id: 1,
      label: "P1",
      committedOffset: 1,
      records: [
        { offset: 0, key: "user:alice", payload: "click" },
        { offset: 1, key: "user:alice", payload: "cart" },
        { offset: 2, key: "pay:881", payload: "auth" },
      ],
    },
    {
      id: 2,
      label: "P2",
      committedOffset: 1,
      records: [
        { offset: 0, key: "user:bob", payload: "pay" },
        { offset: 1, key: "order:519", payload: "cart" },
      ],
    },
  ];
}

function createInitialWatermarkEvents(): StreamEvent[] {
  return [
    {
      id: 1,
      label: "evt#1 (mobile)",
      eventTime: 2,
      processingTime: 3,
      windowId: "00-10",
      outcome: "ON_TIME",
      watermarkAtArrival: 2,
    },
    {
      id: 2,
      label: "evt#2 (web)",
      eventTime: 5,
      processingTime: 6,
      windowId: "00-10",
      outcome: "ON_TIME",
      watermarkAtArrival: 4,
    },
  ];
}

export function StreamPipelineViz() {
  const { lang } = useApp();
  const [activeTab, setActiveTab] = useState<ActiveTab>("partitions");

  // --- Tab 1: Partitioned Log & Consumer Groups ---
  const [partitions, setPartitions] = useState<PartitionState[]>(createInitialPartitions);
  const [consumerCount, setConsumerCount] = useState<ConsumerCount>(2);
  const [selectedKeyIdx, setSelectedKeyIdx] = useState<number>(0);
  const [publishSeq, setPublishSeq] = useState<number>(1);
  const [partitionLogs, setPartitionLogs] = useState<LogMessage[]>([
    {
      id: 1,
      badge: "GROUP INIT",
      tone: "blue",
      text: {
        bn: "টপিক 'orders-events'-এ ৩টি পার্টেশন (P0, P1, P2) এবং কনজিউমার গ্রুপে ২ জন কনজিউমার সক্রিয়: C1 → [P0, P1], C2 → [P2]।",
        en: "Topic 'orders-events' has 3 partitions (P0, P1, P2) with 2 consumers active: C1 → [P0, P1], C2 → [P2].",
      },
    },
  ]);

  // --- Tab 2: Event-Time vs Processing-Time & Watermarks ---
  const [watermark, setWatermark] = useState<number>(6);
  const [processingClock, setProcessingClock] = useState<number>(8);
  const [latePolicy, setLatePolicy] = useState<LatePolicy>("allowed_lateness");
  const [streamEvents, setStreamEvents] = useState<StreamEvent[]>(createInitialWatermarkEvents);
  const [wmLogs, setWmLogs] = useState<LogMessage[]>([
    {
      id: 1,
      badge: "WATERMARK",
      tone: "blue",
      text: {
        bn: "বর্তমান Watermark = 06s (Processing Time = 08s)। [00–10s] এবং [10–20s] উভয় টাম্বলিং উইন্ডোই এখন OPEN অবস্থায় আছে।",
        en: "Current Watermark = 06s (Processing Time = 08s). Both [00–10s] and [10–20s] tumbling windows are currently OPEN.",
      },
    },
  ]);

  const partLogIdRef = useRef<number>(2);
  const wmLogIdRef = useRef<number>(2);
  const streamEventIdRef = useRef<number>(3);

  const assignments = useMemo(
    () => getConsumerAssignments(consumerCount),
    [consumerCount]
  );

  const totalLag = useMemo(
    () =>
      partitions.reduce(
        (acc, p) => acc + Math.max(0, p.records.length - p.committedOffset),
        0
      ),
    [partitions]
  );

  const pushPartitionLog = (
    badge: string,
    tone: LogMessage["tone"],
    text: { bn: string; en: string }
  ) => {
    const id = partLogIdRef.current++;
    setPartitionLogs((prev) => [{ id, badge, tone, text }, ...prev].slice(0, 10));
  };

  const pushWmLog = (
    badge: string,
    tone: LogMessage["tone"],
    text: { bn: string; en: string }
  ) => {
    const id = wmLogIdRef.current++;
    setWmLogs((prev) => [{ id, badge, tone, text }, ...prev].slice(0, 10));
  };

  // Tab 1 Handlers
  const handlePublishKeyed = () => {
    const sample = SAMPLE_KEYS[selectedKeyIdx];
    const targetPartition = hashKeyToPartition(sample.key);
    const seq = publishSeq;
    const targetState = partitions.find((p) => p.id === targetPartition);
    const assignedOffset = targetState ? targetState.records.length : 0;

    setPublishSeq((s) => s + 1);
    setSelectedKeyIdx((idx) => (idx + 1) % SAMPLE_KEYS.length);
    setPartitions((prev) =>
      prev.map((p) => {
        if (p.id !== targetPartition) return p;
        return {
          ...p,
          records: [
            ...p.records,
            {
              offset: p.records.length,
              key: sample.key,
              payload: `${sample.payload}#${seq}`,
            },
          ],
        };
      })
    );

    pushPartitionLog("PRODUCER", "emerald", {
      bn: `hash("${sample.key}") % 3 = P${targetPartition} → অফসেট #${assignedOffset}-এ অ্যাপেন্ড হয়েছে! একই key-এর সব ইভেন্ট সর্বদা P${targetPartition}-এ গিয়ে অর্ডারিং বজায় রাখে।`,
      en: `hash("${sample.key}") % 3 = P${targetPartition} → appended at offset #${assignedOffset}! All events for the same key land in P${targetPartition}, guaranteeing per-key ordering.`,
    });
  };

  const handleConsumerCountChange = (nextCount: ConsumerCount) => {
    if (nextCount === consumerCount) return;
    setConsumerCount(nextCount);
    const nextMap = getConsumerAssignments(nextCount);
    const summary = Array.from({ length: nextCount }, (_, cIdx) => {
      const owned = [0, 1, 2]
        .filter((pId) => nextMap[pId] === cIdx)
        .map((pId) => `P${pId}`)
        .join(", ");
      return `C${cIdx + 1}→[${owned}]`;
    }).join(" · ");

    pushPartitionLog("REBALANCE", "violet", {
      bn: `Consumer Group Rebalance (${nextCount} কনজিউমার): ${summary}। প্রতিটি পার্টেশনের Committed Offset সংরক্ষিত থাকায় কাজ ঠিক আগের জায়গা থেকে শুরু হবে!`,
      en: `Consumer Group Rebalance (${nextCount} consumers): ${summary}. Committed offsets per partition are preserved so consumers resume cleanly!`,
    });
  };

  const handleConsumeNext = () => {
    // Each active consumer in parallel consumes 1 unread record from one of its lagging partitions
    const consumedDetails: string[] = [];

    const nextPartitions = partitions.map((p) => ({ ...p }));
    for (let cIdx = 0; cIdx < consumerCount; cIdx += 1) {
      const ownedLagging = nextPartitions
        .filter(
          (p) => assignments[p.id] === cIdx && p.committedOffset < p.records.length
        )
        .sort(
          (a, b) =>
            b.records.length - b.committedOffset - (a.records.length - a.committedOffset)
        );

      if (ownedLagging.length > 0) {
        const chosen = ownedLagging[0];
        const rec = chosen.records[chosen.committedOffset];
        chosen.committedOffset += 1;
        consumedDetails.push(
          `C${cIdx + 1} read ${chosen.label}#${rec.offset} (${rec.key})`
        );
      }
    }

    if (consumedDetails.length === 0) {
      pushPartitionLog("CAUGHT UP", "blue", {
        bn: "কোনো পেন্ডিং ইভেন্ট নেই — সব পার্টেশনের Consumer Lag = 0!",
        en: "No unread events remaining — Consumer Lag is 0 across all partitions!",
      });
      return;
    }

    setPartitions(nextPartitions);
    pushPartitionLog("CONSUME", "blue", {
      bn: `${consumerCount} কনজিউমার একসাথে প্রসেস করেছে: ${consumedDetails.join(" | ")}।`,
      en: `${consumerCount} consumer(s) processed in parallel: ${consumedDetails.join(" | ")}.`,
    });
  };

  const handleResetPartitions = () => {
    setPartitions(createInitialPartitions());
    setConsumerCount(2);
    setSelectedKeyIdx(0);
    setPublishSeq(1);
    setPartitionLogs([
      {
        id: partLogIdRef.current++,
        badge: "RESET",
        tone: "blue",
        text: {
          bn: "পার্টেশন লগ ও কনজিউমার গ্রুপ প্রাথমিক অবস্থায় ফিরে গেছে।",
          en: "Partitioned log and consumer group reset to initial state.",
        },
      },
    ]);
  };

  // Tab 2 Handlers
  const handleEmitOnTime = () => {
    if (watermark >= 20) {
      pushWmLog("CLOSED", "amber", {
        bn: "উভয় উইন্ডো [00–10s] এবং [10–20s] ইতোমধ্যেই WM ≥ 20s-এ বন্ধ হয়ে গেছে! নতুন করে শুরু করতে Reset চাপুন।",
        en: "Both [00–10s] and [10–20s] windows have already closed at WM ≥ 20s! Click Reset to replay.",
      });
      return;
    }

    const nextProc = Math.min(22, processingClock + 1);
    const eventTime = Math.min(19, Math.max(watermark, nextProc - 1));
    const windowId: "00-10" | "10-20" = eventTime < 10 ? "00-10" : "10-20";
    const id = streamEventIdRef.current++;

    const evt: StreamEvent = {
      id,
      label: `evt#${id} (sensor)`,
      eventTime,
      processingTime: nextProc,
      windowId,
      outcome: "ON_TIME",
      watermarkAtArrival: watermark,
    };

    setProcessingClock(nextProc);
    setStreamEvents((prev) => [evt, ...prev].slice(0, 12));
    pushWmLog("ON-TIME", "emerald", {
      bn: `${evt.label} সময়মতো এসেছে: EventTime=${eventTime}s, ProcTime=${nextProc}s (WM=${watermark}s) → উইন্ডো [${windowId}s]-এ যোগ হয়েছে।`,
      en: `${evt.label} arrived on time: EventTime=${eventTime}s, ProcTime=${nextProc}s (WM=${watermark}s) → accepted into window [${windowId}s].`,
    });
  };

  const handleEmitLateEvent = () => {
    const nextProc = Math.min(23, processingClock + 1);
    // Simulate a delayed mobile offline event originally generated at t=04s or t=07s (Window [00-10s])
    const eventTime = streamEventIdRef.current % 2 === 0 ? 4 : 7;
    const windowId: "00-10" | "10-20" = "00-10";
    const windowEnd = 10;
    const allowedLatenessWindow = 16; // +6s allowed lateness after window closes
    const id = streamEventIdRef.current++;

    let outcome: StreamEvent["outcome"];
    if (watermark < windowEnd) {
      outcome = "LATE_ACCEPTED";
    } else if (latePolicy === "allowed_lateness" && watermark <= allowedLatenessWindow) {
      outcome = "SIDE_OUTPUT";
    } else {
      outcome = "DROPPED";
    }

    const evt: StreamEvent = {
      id,
      label: `evt#${id} (delayed mobile)`,
      eventTime,
      processingTime: nextProc,
      windowId,
      outcome,
      watermarkAtArrival: watermark,
    };

    setProcessingClock(nextProc);
    setStreamEvents((prev) => [evt, ...prev].slice(0, 12));

    if (outcome === "LATE_ACCEPTED") {
      pushWmLog("LATE · ACCEPTED", "amber", {
        bn: `বিলম্বিত মোবাইল ইভেন্ট ${evt.label} (EventTime=${eventTime}s, ProcTime=${nextProc}s) Watermark (${watermark}s < 10s) পার হওয়ার আগেই আসায় [00–10s] উইন্ডোতে গৃহীত হয়েছে!`,
        en: `Delayed mobile event ${evt.label} (EventTime=${eventTime}s, ProcTime=${nextProc}s) arrived BEFORE Watermark (${watermark}s < 10s) closed [00–10s] → accepted into window!`,
      });
    } else if (outcome === "SIDE_OUTPUT") {
      pushWmLog("SIDE OUTPUT", "violet", {
        bn: `${evt.label} (EventTime=${eventTime}s) Watermark=${watermark}s-এর পরে এসেছে ([00–10s] বন্ধ)। Allowed Lateness / Side Output পলিসিতে এটি কারেকশন স্ট্রিমে রাউট হয়েছে!`,
        en: `${evt.label} (EventTime=${eventTime}s) arrived AFTER Watermark=${watermark}s closed [00–10s]. Routed via Allowed Lateness / Side Output as a late correction!`,
      });
    } else {
      pushWmLog("DROPPED", "rose", {
        bn: `${evt.label} (EventTime=${eventTime}s) Watermark=${watermark}s অতিক্রম করায় এবং ${
          latePolicy === "drop" ? "Drop পলিসি চালু থাকায়" : "Allowed Lateness (16s) পেরিয়ে যাওয়ায়"
        } বাদ (DROPPED) পড়েছে!`,
        en: `${evt.label} (EventTime=${eventTime}s) was DROPPED because Watermark=${watermark}s already passed [00–10s] ${
          latePolicy === "drop" ? "(Drop policy active)" : "(exceeded Allowed Lateness 16s)"
        }!`,
      });
    }
  };

  const handleAdvanceWatermark = () => {
    if (watermark >= 22) {
      pushWmLog("WATERMARK", "blue", {
        bn: "Watermark সর্বোচ্চ সীমা (22s)-এ পৌঁছেছে। আবার চেষ্টা করতে Reset চাপুন।",
        en: "Watermark reached the timeline end (22s). Click Reset to replay.",
      });
      return;
    }

    const prevWm = watermark;
    const nextWm = Math.min(22, watermark + 4);
    const nextProc = Math.max(processingClock + 2, nextWm + 2);
    setWatermark(nextWm);
    setProcessingClock(Math.min(24, nextProc));

    if (prevWm < 10 && nextWm >= 10) {
      pushWmLog("WINDOW CLOSED", "amber", {
        bn: `Watermark 10s অতিক্রম করেছে (WM=${nextWm}s)! টাম্বলিং উইন্ডো [00–10s] এখন CLOSED & EMITTED — এর পরের [00–10s] ইভেন্টগুলো Late Straggler হিসেবে গণ্য হবে!`,
        en: `Watermark crossed 10s (WM=${nextWm}s)! Tumbling Window [00–10s] is now CLOSED & EMITTED — any further [00–10s] events are late stragglers!`,
      });
    } else if (prevWm < 20 && nextWm >= 20) {
      pushWmLog("WINDOW CLOSED", "amber", {
        bn: `Watermark 20s অতিক্রম করেছে (WM=${nextWm}s)! উইন্ডো [10–20s] এখন CLOSED & EMITTED!`,
        en: `Watermark crossed 20s (WM=${nextWm}s)! Tumbling Window [10–20s] is now CLOSED & EMITTED!`,
      });
    } else {
      pushWmLog("WATERMARK", "blue", {
        bn: `Watermark এগিয়ে ${nextWm}s হয়েছে (ProcTime=${Math.min(24, nextProc)}s)। সিস্টেম ধরে নেয় ${nextWm}s-এর আগের প্রায় সব ইভেন্ট এসে গেছে।`,
        en: `Watermark advanced to ${nextWm}s (ProcTime=${Math.min(24, nextProc)}s). The stream engine asserts events before ${nextWm}s are mostly complete.`,
      });
    }
  };

  const handleResetWatermarks = () => {
    setWatermark(6);
    setProcessingClock(8);
    setStreamEvents(createInitialWatermarkEvents());
    streamEventIdRef.current = 3;
    setWmLogs([
      {
        id: wmLogIdRef.current++,
        badge: "RESET",
        tone: "blue",
        text: {
          bn: "টাইমলাইন ও ওয়াটারমার্ক রিসেট হয়েছে (WM = 06s, Proc = 08s)।",
          en: "Timeline and watermark reset (WM = 06s, Proc = 08s).",
        },
      },
    ]);
  };

  const toneBadgeClass = (tone: LogMessage["tone"]) => {
    if (tone === "emerald")
      return "border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300";
    if (tone === "amber")
      return "border-amber-500/45 bg-amber-500/15 text-amber-700 dark:text-amber-300";
    if (tone === "rose")
      return "border-rose-500/45 bg-rose-500/15 text-rose-700 dark:text-rose-300";
    if (tone === "violet")
      return "border-violet-500/45 bg-violet-500/15 text-violet-700 dark:text-violet-300";
    return "border-blue-500/40 bg-blue-500/15 text-blue-700 dark:text-blue-300";
  };

  const window0010Events = streamEvents.filter(
    (e) => e.windowId === "00-10" && (e.outcome === "ON_TIME" || e.outcome === "LATE_ACCEPTED")
  );
  const window0010Side = streamEvents.filter(
    (e) => e.windowId === "00-10" && e.outcome === "SIDE_OUTPUT"
  );
  const window0010Dropped = streamEvents.filter(
    (e) => e.windowId === "00-10" && e.outcome === "DROPPED"
  );
  const window1020Events = streamEvents.filter(
    (e) => e.windowId === "10-20" && e.outcome !== "DROPPED"
  );

  const nextKeySample = SAMPLE_KEYS[selectedKeyIdx];
  const nextKeyPartition = hashKeyToPartition(nextKeySample.key);

  return (
    <div className="space-y-4">
      {/* Tab Switcher */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => setActiveTab("partitions")}
          className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-3 text-left transition ${
            activeTab === "partitions"
              ? "border-emerald-600 bg-emerald-600/10 shadow-sm"
              : "border-[var(--border)] bg-[var(--surface)] hover:border-emerald-500/50"
          }`}
        >
          <Layers
            className={`mt-0.5 h-4 w-4 shrink-0 ${
              activeTab === "partitions"
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-[var(--text-muted)]"
            }`}
          />
          <div className="min-w-0">
            <div
              className={`text-xs font-extrabold ${
                activeTab === "partitions"
                  ? "text-emerald-700 dark:text-emerald-300"
                  : "text-[var(--text)]"
              }`}
            >
              {lang === "bn"
                ? "ট্যাব ১: পার্টেশনড লগ ও কনজিউমার গ্রুপ"
                : "Tab 1: Partitioned Log & Consumer Groups"}
            </div>
            <p className="mt-0.5 whitespace-normal break-words text-[11px] text-[var(--text-muted)]">
              {lang === "bn"
                ? "Kafka-স্টাইল ৩টি পার্টেশন, কী-হ্যাশিং, রিব্যালান্স ও কনজিউমার ল্যাগ"
                : "Kafka-style 3 partitions, keyed hashing, live rebalance & consumer lag"}
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("watermarks")}
          className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-3 text-left transition ${
            activeTab === "watermarks"
              ? "border-blue-600 bg-blue-600/10 shadow-sm"
              : "border-[var(--border)] bg-[var(--surface)] hover:border-blue-500/50"
          }`}
        >
          <Clock
            className={`mt-0.5 h-4 w-4 shrink-0 ${
              activeTab === "watermarks"
                ? "text-blue-600 dark:text-blue-400"
                : "text-[var(--text-muted)]"
            }`}
          />
          <div className="min-w-0">
            <div
              className={`text-xs font-extrabold ${
                activeTab === "watermarks"
                  ? "text-blue-700 dark:text-blue-300"
                  : "text-[var(--text)]"
              }`}
            >
              {lang === "bn"
                ? "ট্যাব ২: ইভেন্ট-টাইম বনাম প্রসেসিং-টাইম ও ওয়াটারমার্ক"
                : "Tab 2: Event-Time vs Processing-Time & Watermarks"}
            </div>
            <p className="mt-0.5 whitespace-normal break-words text-[11px] text-[var(--text-muted)]">
              {lang === "bn"
                ? "১০ সেকেন্ড টাম্বলিং উইন্ডো, বিলম্বিত ইভেন্ট, Allowed Lateness বনাম Drop"
                : "Tumbling 10s windows, stragglers, Allowed Lateness / Side Output vs Drop"}
            </p>
          </div>
        </button>
      </div>

      {/* ==================== TAB 1: PARTITIONED LOG & CONSUMER GROUPS ==================== */}
      {activeTab === "partitions" && (
        <div className="space-y-4">
          {/* Controls Bar */}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              {/* Producer & Consumer Action Buttons */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handlePublishKeyed}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-emerald-600 bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700"
                >
                  <Send className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    {lang === "bn" ? "ইভেন্ট পাবলিশ (Keyed)" : "Publish Event (Keyed)"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleConsumeNext}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-blue-500/50 bg-blue-500/15 px-3 py-1.5 text-xs font-bold text-blue-700 transition hover:bg-blue-500/25 dark:text-blue-300"
                >
                  <Play className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    {lang === "bn"
                      ? `Consume Next (${consumerCount}× প্যারালাল)`
                      : `Consume Next (${consumerCount}× parallel)`}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleResetPartitions}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1.5 text-xs font-bold text-[var(--text)] transition hover:border-emerald-500/60"
                >
                  <RotateCcw className="h-3.5 w-3.5 shrink-0" />
                  <span>{lang === "bn" ? "রিসেট" : "Reset"}</span>
                </button>
              </div>

              {/* Consumer Group Switcher */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[var(--text-muted)]">
                  <Users className="h-3.5 w-3.5" />
                  {lang === "bn" ? "কনজিউমার গ্রুপ:" : "Consumer Group:"}
                </span>
                {([1, 2, 3] as ConsumerCount[]).map((count) => {
                  const active = consumerCount === count;
                  return (
                    <button
                      key={count}
                      type="button"
                      onClick={() => handleConsumerCountChange(count)}
                      className={`cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-bold transition ${
                        active
                          ? "border-violet-600 bg-violet-600 text-white shadow-sm"
                          : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text)] hover:border-violet-500/60"
                      }`}
                    >
                      {count}{" "}
                      {lang === "bn"
                        ? "কনজিউমার"
                        : count === 1
                          ? "Consumer"
                          : "Consumers"}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Next Key Preview Strip */}
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-2.5 font-mono-code text-[11px] text-[var(--text-muted)]">
              <div className="min-w-0 whitespace-normal break-words">
                {lang === "bn" ? "পরবর্তী কী:" : "Next Key:"}{" "}
                <span className="font-bold text-[var(--text)]">{nextKeySample.key}</span> →{" "}
                <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-bold text-emerald-700 dark:text-emerald-300">
                  hash(key) % 3 = P{nextKeyPartition}
                </span>
              </div>
              <div>
                {lang === "bn" ? "মোট ল্যাগ:" : "Total Group Lag:"}{" "}
                <span
                  className={`font-extrabold ${
                    totalLag === 0
                      ? "text-emerald-700 dark:text-emerald-300"
                      : totalLag <= 3
                        ? "text-amber-700 dark:text-amber-300"
                        : "text-rose-700 dark:text-rose-300"
                  }`}
                >
                  {totalLag}
                </span>
              </div>
            </div>
          </div>

          {/* Live Consumer Group Assignment Strip */}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {Array.from({ length: consumerCount }, (_, cIdx) => {
              const style = CONSUMER_STYLES[cIdx];
              const ownedParts = partitions.filter((p) => assignments[p.id] === cIdx);
              const ownedLag = ownedParts.reduce(
                (acc, p) => acc + Math.max(0, p.records.length - p.committedOffset),
                0
              );
              return (
                <motion.div
                  key={style.name}
                  layout
                  className={`min-w-0 rounded-xl border bg-[var(--surface)] p-3 ${style.borderCls}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-md border px-2 py-0.5 font-mono-code text-xs font-extrabold ${style.badgeCls}`}
                    >
                      Consumer {style.name}
                    </span>
                    <span className="font-mono-code text-[11px] font-bold text-[var(--text-muted)]">
                      Lag: <strong className="text-[var(--text)]">{ownedLag}</strong>
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                    <span>{lang === "bn" ? "দায়িত্বপ্রাপ্ত:" : "Assigned:"}</span>
                    {ownedParts.map((p) => (
                      <span
                        key={p.id}
                        className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-1.5 py-0.5 font-mono-code text-[10px] font-bold text-[var(--text)]"
                      >
                        {p.label}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* 3 Append-Only Partition Lanes */}
          <div className="space-y-2.5">
            {partitions.map((part) => {
              const ownerIdx = assignments[part.id];
              const ownerStyle = CONSUMER_STYLES[ownerIdx];
              const endOffset = part.records.length;
              const lag = Math.max(0, endOffset - part.committedOffset);
              const lagBadgeCls =
                lag === 0
                  ? "border-emerald-500/45 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                  : lag <= 2
                    ? "border-amber-500/45 bg-amber-500/15 text-amber-700 dark:text-amber-300"
                    : "border-rose-500/45 bg-rose-500/15 text-rose-700 dark:text-rose-300";

              return (
                <div
                  key={part.id}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5"
                >
                  {/* Partition Header + Live Offset Badges */}
                  <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono-code text-sm font-extrabold text-[var(--text)]">
                        Partition {part.label}
                      </span>
                      <span
                        className={`rounded-md border px-1.5 py-0.5 font-mono-code text-[10px] font-bold ${ownerStyle.badgeCls}`}
                      >
                        {lang === "bn" ? `মালিক: ${ownerStyle.name}` : `Owner: ${ownerStyle.name}`}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 font-mono-code text-[10px]">
                      <span className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-2 py-0.5 font-bold text-[var(--text)]">
                        End Offset: {endOffset}
                      </span>
                      <span className="rounded border border-blue-500/40 bg-blue-500/15 px-2 py-0.5 font-bold text-blue-700 dark:text-blue-300">
                        Committed: {part.committedOffset}
                      </span>
                      <span className={`rounded border px-2 py-0.5 font-extrabold ${lagBadgeCls}`}>
                        Lag: {lag}
                      </span>
                    </div>
                  </div>

                  {/* Append-Only Records Strip */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {part.records.map((rec) => {
                      const isCommitted = rec.offset < part.committedOffset;
                      const isNextToRead = rec.offset === part.committedOffset;
                      return (
                        <motion.div
                          key={`${part.id}-${rec.offset}`}
                          initial={{ opacity: 0, scale: 0.94 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className={`min-w-0 rounded-lg border px-2.5 py-1.5 font-mono-code text-[11px] ${
                            isCommitted
                              ? "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)]"
                              : isNextToRead
                                ? "border-amber-500 bg-amber-500/15 text-[var(--text)] ring-1 ring-amber-500/35"
                                : "border-emerald-500/45 bg-emerald-500/10 text-[var(--text)]"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 text-[10px]">
                            <span className="font-extrabold">#{rec.offset}</span>
                            <span
                              className={`text-[9px] font-bold ${
                                isCommitted
                                  ? "text-blue-700 dark:text-blue-300"
                                  : "text-amber-700 dark:text-amber-300"
                              }`}
                            >
                              {isCommitted
                                ? lang === "bn"
                                  ? "পঠিত"
                                  : "COMMITTED"
                                : isNextToRead
                                  ? lang === "bn"
                                    ? "পরবর্তী"
                                    : "NEXT"
                                  : lang === "bn"
                                    ? "ল্যাগ"
                                    : "UNREAD"}
                            </span>
                          </div>
                          <div className="mt-0.5 whitespace-normal break-words text-[10px] font-bold text-[var(--text)]">
                            {rec.key}
                          </div>
                          <div className="text-[10px] text-[var(--text-muted)]">
                            {rec.payload}
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Partition Event Log */}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5">
            <div className="mb-2 flex items-center gap-1.5">
              <Terminal className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text)]">
                {lang === "bn"
                  ? "ব্রোকার ও কনজিউমার গ্রুপ লগ (DDIA Ch. 11)"
                  : "Broker & Consumer Group Log (DDIA Ch. 11)"}
              </h4>
            </div>
            <div className="max-h-40 space-y-1.5 overflow-y-auto pr-1">
              {partitionLogs.map((log) => (
                <div
                  key={log.id}
                  className="flex flex-col gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs sm:flex-row sm:items-start sm:gap-2"
                >
                  <span
                    className={`inline-block w-fit shrink-0 rounded border px-1.5 py-0.5 font-mono-code text-[10px] font-bold ${toneBadgeClass(
                      log.tone
                    )}`}
                  >
                    {log.badge}
                  </span>
                  <p className="min-w-0 whitespace-normal break-words leading-relaxed text-[var(--text)]">
                    {log.text[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 2: EVENT-TIME VS PROCESSING-TIME & WATERMARKS ==================== */}
      {activeTab === "watermarks" && (
        <div className="space-y-4">
          {/* Controls Bar */}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleEmitOnTime}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-emerald-600 bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700"
              >
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                <span>
                  {lang === "bn" ? "অন-টাইম ইভেন্ট পাঠাও" : "Emit On-Time Event"}
                </span>
              </button>

              <button
                type="button"
                onClick={handleEmitLateEvent}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-amber-500/55 bg-amber-500/15 px-3 py-1.5 text-xs font-bold text-amber-700 transition hover:bg-amber-500/25 dark:text-amber-300"
              >
                <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                <span>
                  {lang === "bn"
                    ? "বিলম্বিত (Late) ইভেন্ট পাঠাও"
                    : "Emit Late/Delayed Event"}
                </span>
              </button>

              <button
                type="button"
                onClick={handleAdvanceWatermark}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-blue-500/50 bg-blue-500/15 px-3 py-1.5 text-xs font-bold text-blue-700 transition hover:bg-blue-500/25 dark:text-blue-300"
              >
                <FastForward className="h-3.5 w-3.5 shrink-0" />
                <span>
                  {lang === "bn"
                    ? "ওয়াটারমার্ক বাড়াও (+4s)"
                    : "Advance Watermark (+4s)"}
                </span>
              </button>

              <button
                type="button"
                onClick={handleResetWatermarks}
                className="ml-auto inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1.5 text-xs font-bold text-[var(--text)] transition hover:border-blue-500/60"
              >
                <RotateCcw className="h-3.5 w-3.5 shrink-0" />
                <span>{lang === "bn" ? "রিসেট" : "Reset"}</span>
              </button>
            </div>

            {/* Late Event Policy Toggle */}
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-2.5 text-[11px]">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-bold text-[var(--text-muted)]">
                  {lang === "bn"
                    ? "ওয়াটারমার্ক-পরবর্তী Late পলিসি:"
                    : "Post-Watermark Late Policy:"}
                </span>
                <button
                  type="button"
                  onClick={() => setLatePolicy("allowed_lateness")}
                  className={`cursor-pointer rounded-md border px-2 py-1 font-mono-code text-[11px] font-bold transition ${
                    latePolicy === "allowed_lateness"
                      ? "border-violet-600 bg-violet-600 text-white"
                      : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text)]"
                  }`}
                >
                  {lang === "bn"
                    ? "Allowed Lateness / Side Output (+6s)"
                    : "Allowed Lateness / Side Output (+6s)"}
                </button>
                <button
                  type="button"
                  onClick={() => setLatePolicy("drop")}
                  className={`cursor-pointer rounded-md border px-2 py-1 font-mono-code text-[11px] font-bold transition ${
                    latePolicy === "drop"
                      ? "border-rose-600 bg-rose-600 text-white"
                      : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text)]"
                  }`}
                >
                  {lang === "bn" ? "Drop (বাদ দাও)" : "Drop Late Events"}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3 font-mono-code text-[11px]">
                <span className="font-bold text-blue-700 dark:text-blue-300">
                  Watermark: {String(watermark).padStart(2, "0")}s
                </span>
                <span className="font-bold text-[var(--text-muted)]">
                  Proc Time: {String(processingClock).padStart(2, "0")}s
                </span>
              </div>
            </div>
          </div>

          {/* Watermark Progress Timeline (00s -> 24s) */}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-bold uppercase tracking-wider text-[var(--text)]">
                {lang === "bn"
                  ? "ইভেন্ট-টাইম অক্ষ ও ওয়াটারমার্ক প্রগ্রেস (00s – 24s)"
                  : "Event-Time Axis & Watermark Progress (00s – 24s)"}
              </span>
              <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
                {lang === "bn"
                  ? "স্কিউ = Processing Time − Event Time"
                  : "Skew = Processing Time − Event Time"}
              </span>
            </div>

            <div className="relative h-12 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)]">
              {/* Window [00-10s] segment */}
              <div
                className="absolute inset-y-0 left-0 border-r border-dashed border-[var(--border)] bg-emerald-500/10"
                style={{ width: `${(10 / 24) * 100}%` }}
              >
                <span className="absolute left-2 top-1 font-mono-code text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                  [00–10s]
                </span>
              </div>

              {/* Window [10-20s] segment */}
              <div
                className="absolute inset-y-0 border-r border-dashed border-[var(--border)] bg-blue-500/10"
                style={{
                  left: `${(10 / 24) * 100}%`,
                  width: `${(10 / 24) * 100}%`,
                }}
              >
                <span className="absolute left-2 top-1 font-mono-code text-[10px] font-bold text-blue-700 dark:text-blue-300">
                  [10–20s]
                </span>
              </div>

              {/* Watermark Vertical Marker */}
              <motion.div
                animate={{ left: `${(watermark / 24) * 100}%` }}
                transition={{ type: "spring", stiffness: 260, damping: 28 }}
                className="absolute inset-y-0 z-10 w-0.5 bg-blue-600 dark:bg-blue-400"
              >
                <div className="absolute -bottom-1 -translate-x-1/2 whitespace-nowrap rounded bg-blue-600 px-1.5 py-0.5 font-mono-code text-[9px] font-extrabold text-white shadow">
                  WM={watermark}s
                </div>
              </motion.div>

              {/* Processing Time Marker */}
              <motion.div
                animate={{ left: `${(processingClock / 24) * 100}%` }}
                transition={{ type: "spring", stiffness: 260, damping: 28 }}
                className="absolute inset-y-0 z-10 w-0.5 bg-amber-500"
              >
                <div className="absolute -top-1 -translate-x-1/2 whitespace-nowrap rounded bg-amber-600 px-1.5 py-0.5 font-mono-code text-[9px] font-extrabold text-white shadow">
                  P={processingClock}s
                </div>
              </motion.div>
            </div>
          </div>

          {/* Tumbling 10s Windows Cards */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {/* Window [00–10s] */}
            <div
              className={`min-w-0 rounded-xl border p-3.5 transition ${
                watermark >= 10
                  ? "border-amber-500/55 bg-amber-500/5"
                  : "border-emerald-500/50 bg-emerald-500/5"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-code text-sm font-extrabold text-[var(--text)]">
                  Window [00–10s]
                </span>
                <span
                  className={`rounded-md border px-2 py-0.5 font-mono-code text-[10px] font-bold ${
                    watermark >= 10
                      ? "border-amber-500/50 bg-amber-500/15 text-amber-700 dark:text-amber-300"
                      : "border-emerald-500/45 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                  }`}
                >
                  {watermark >= 10
                    ? lang === "bn"
                      ? "CLOSED & EMITTED"
                      : "CLOSED & EMITTED"
                    : lang === "bn"
                      ? "OPEN (গ্রহণ করছে)"
                      : "OPEN"}
                </span>
              </div>

              <div className="mt-2.5 grid grid-cols-3 gap-2 font-mono-code text-[11px]">
                <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2">
                  <div className="text-[10px] text-[var(--text-muted)]">
                    {lang === "bn" ? "গৃহীত" : "Accepted"}
                  </div>
                  <div className="text-sm font-extrabold text-emerald-700 dark:text-emerald-300">
                    {window0010Events.length}
                  </div>
                </div>
                <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2">
                  <div className="text-[10px] text-[var(--text-muted)]">
                    {lang === "bn" ? "Side Output" : "Side Output"}
                  </div>
                  <div className="text-sm font-extrabold text-violet-700 dark:text-violet-300">
                    {window0010Side.length}
                  </div>
                </div>
                <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2">
                  <div className="text-[10px] text-[var(--text-muted)]">
                    {lang === "bn" ? "বাদ (Dropped)" : "Dropped"}
                  </div>
                  <div className="text-sm font-extrabold text-rose-700 dark:text-rose-300">
                    {window0010Dropped.length}
                  </div>
                </div>
              </div>

              <p className="mt-2 whitespace-normal break-words text-[11px] leading-relaxed text-[var(--text-muted)]">
                {watermark < 10
                  ? lang === "bn"
                    ? "ওয়াটারমার্ক এখনো 10s পার করেনি — তাই EventTime < 10s যুক্ত বিলম্বিত মোবাইল ইভেন্টও সরাসরি এই উইন্ডোতে ঢুকবে।"
                    : "Watermark < 10s — even delayed mobile events with EventTime < 10s are still accepted cleanly."
                  : lang === "bn"
                    ? "ওয়াটারমার্ক 10s অতিক্রম করায় মূল রেজাল্ট ইমিট হয়ে গেছে। এখন নতুন করে EventTime < 10s এলে তা পলিসি অনুযায়ী Side Output বা Drop হবে।"
                    : "Watermark passed 10s and emitted the window result. Late events now trigger Allowed Lateness / Side Output or get Dropped."}
              </p>
            </div>

            {/* Window [10–20s] */}
            <div
              className={`min-w-0 rounded-xl border p-3.5 transition ${
                watermark >= 20
                  ? "border-amber-500/55 bg-amber-500/5"
                  : "border-blue-500/50 bg-blue-500/5"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-code text-sm font-extrabold text-[var(--text)]">
                  Window [10–20s]
                </span>
                <span
                  className={`rounded-md border px-2 py-0.5 font-mono-code text-[10px] font-bold ${
                    watermark >= 20
                      ? "border-amber-500/50 bg-amber-500/15 text-amber-700 dark:text-amber-300"
                      : "border-blue-500/45 bg-blue-500/15 text-blue-700 dark:text-blue-300"
                  }`}
                >
                  {watermark >= 20
                    ? "CLOSED & EMITTED"
                    : lang === "bn"
                      ? "OPEN (গ্রহণ করছে)"
                      : "OPEN"}
                </span>
              </div>

              <div className="mt-2.5 grid grid-cols-2 gap-2 font-mono-code text-[11px]">
                <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2">
                  <div className="text-[10px] text-[var(--text-muted)]">
                    {lang === "bn" ? "গৃহীত ইভেন্ট" : "Accepted Events"}
                  </div>
                  <div className="text-sm font-extrabold text-blue-700 dark:text-blue-300">
                    {window1020Events.length}
                  </div>
                </div>
                <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2">
                  <div className="text-[10px] text-[var(--text-muted)]">
                    {lang === "bn" ? "বন্ধ হওয়ার সীমা" : "Closes At"}
                  </div>
                  <div className="text-sm font-extrabold text-[var(--text)]">
                    WM ≥ 20s
                  </div>
                </div>
              </div>

              <p className="mt-2 whitespace-normal break-words text-[11px] leading-relaxed text-[var(--text-muted)]">
                {lang === "bn"
                  ? "পরবর্তী ১০ সেকেন্ডের টাম্বলিং উইন্ডো। প্রসেসিং-টাইম নয়, বরং ইভেন্টের মূল Event-Time (10s–19s) অনুযায়ী ইভেন্ট এখানে যুক্ত হয়।"
                  : "Next 10-second tumbling window. Events are bucketed strictly by their Event-Time (10s–19s), never by arrival Processing-Time."}
              </p>
            </div>
          </div>

          {/* Arrived Events Table */}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5">
            <div className="mb-2.5 flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text)]">
                {lang === "bn"
                  ? "আগত ইভেন্ট স্ট্রিম (Event-Time বনাম Processing-Time)"
                  : "Arrived Event Stream (Event-Time vs Processing-Time)"}
              </h4>
            </div>

            <div className="space-y-1.5">
              {streamEvents.map((ev) => {
                const skew = ev.processingTime - ev.eventTime;
                const badge =
                  ev.outcome === "ON_TIME"
                    ? {
                        label: "ON-TIME",
                        cls: "border-emerald-500/45 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
                        icon: <CheckCircle2 className="h-3 w-3 shrink-0" />,
                      }
                    : ev.outcome === "LATE_ACCEPTED"
                      ? {
                          label: "LATE · ACCEPTED",
                          cls: "border-amber-500/45 bg-amber-500/15 text-amber-700 dark:text-amber-300",
                          icon: <CheckCircle2 className="h-3 w-3 shrink-0" />,
                        }
                      : ev.outcome === "SIDE_OUTPUT"
                        ? {
                            label: "SIDE OUTPUT / RETRACT",
                            cls: "border-violet-500/45 bg-violet-500/15 text-violet-700 dark:text-violet-300",
                            icon: <AlertTriangle className="h-3 w-3 shrink-0" />,
                          }
                        : {
                            label: "DROPPED",
                            cls: "border-rose-500/45 bg-rose-500/15 text-rose-700 dark:text-rose-300",
                            icon: <XCircle className="h-3 w-3 shrink-0" />,
                          };

                return (
                  <div
                    key={ev.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 font-mono-code text-[11px]"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-[var(--text)]">{ev.label}</span>
                      <span className="text-[var(--text-muted)]">
                        ET={String(ev.eventTime).padStart(2, "0")}s
                      </span>
                      <span className="text-[var(--text-muted)]">
                        PT={String(ev.processingTime).padStart(2, "0")}s
                      </span>
                      <span className="rounded bg-[var(--surface)] px-1.5 py-0.5 text-[10px] text-[var(--text-muted)]">
                        skew +{skew}s · [{ev.windowId}s]
                      </span>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] font-bold ${badge.cls}`}
                    >
                      {badge.icon}
                      <span>{badge.label}</span>
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Watermark Event Log */}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5">
            <div className="mb-2 flex items-center gap-1.5">
              <Terminal className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text)]">
                {lang === "bn"
                  ? "স্ট্রিম প্রসেসর ও ওয়াটারমার্ক লগ"
                  : "Stream Processor & Watermark Log"}
              </h4>
            </div>
            <div className="max-h-40 space-y-1.5 overflow-y-auto pr-1">
              {wmLogs.map((log) => (
                <div
                  key={log.id}
                  className="flex flex-col gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs sm:flex-row sm:items-start sm:gap-2"
                >
                  <span
                    className={`inline-block w-fit shrink-0 rounded border px-1.5 py-0.5 font-mono-code text-[10px] font-bold ${toneBadgeClass(
                      log.tone
                    )}`}
                  >
                    {log.badge}
                  </span>
                  <p className="min-w-0 whitespace-normal break-words leading-relaxed text-[var(--text)]">
                    {log.text[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
