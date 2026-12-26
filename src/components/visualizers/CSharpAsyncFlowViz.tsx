"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Cpu,
  Database,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Zap,
  Lock,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { RichText } from "@/components/RichText";

type AsyncMode = "async" | "blocking";
type ReqState = "queued" | "cpu-start" | "io-wait" | "blocked-thread" | "resuming" | "done" | "canceled";

interface ReqSnapshot {
  id: number;
  label: string;
  state: ReqState;
  progress: number;
  detail: { bn: string; en: string };
}

interface AsyncStep {
  timeMs: number;
  threadState: "idle" | "running" | "blocked" | "resuming";
  threadLabel: { bn: string; en: string };
  blockedMs: number;
  completedCount: number;
  canceledCount: number;
  requests: [ReqSnapshot, ReqSnapshot, ReqSnapshot];
  callout: { bn: string; en: string };
  severity: "info" | "success" | "warning" | "danger";
}

const ASYNC_NORMAL_STEPS: AsyncStep[] = [
  {
    timeMs: 0,
    threadState: "idle",
    threadLabel: { bn: "Worker #1: Idle (প্রস্তুত)", en: "Worker #1: Idle (Ready)" },
    blockedMs: 0,
    completedCount: 0,
    canceledCount: 0,
    requests: [
      { id: 1, label: "Req #1", state: "queued", progress: 0, detail: { bn: "অপেক্ষমাণ", en: "Queued" } },
      { id: 2, label: "Req #2", state: "queued", progress: 0, detail: { bn: "অপেক্ষমাণ", en: "Queued" } },
      { id: 3, label: "Req #3", state: "queued", progress: 0, detail: { bn: "অপেক্ষমাণ", en: "Queued" } },
    ],
    callout: {
      bn: "একটি **1-thread ThreadPool slice (`Worker #1`)**-এ ৩টি HTTP রিকোয়েস্ট এসেছে, প্রতিটির `120ms` DB I/O দরকার। **`await`** কীভাবে একটিমাত্র থ্রেড দিয়েই ৩টি রিকোয়েস্ট একসাথে সামলায় দেখো!",
      en: "3 HTTP requests arrive at a **1-thread ThreadPool slice (`Worker #1`)**, each needing `120ms` of DB I/O. Step forward to watch **`await`** handle all 3 concurrently on a single thread!",
    },
    severity: "info",
  },
  {
    timeMs: 5,
    threadState: "running",
    threadLabel: { bn: "Worker #1: Req #1 শুরু → রিলিজ!", en: "Worker #1: Starts Req #1 → Releases!" },
    blockedMs: 0,
    completedCount: 0,
    canceledCount: 0,
    requests: [
      { id: 1, label: "Req #1", state: "io-wait", progress: 25, detail: { bn: "DB I/O চলছে (120ms)", en: "DB I/O in-flight (120ms)" } },
      { id: 2, label: "Req #2", state: "queued", progress: 0, detail: { bn: "এখনি ধরবে", en: "Next up" } },
      { id: 3, label: "Req #3", state: "queued", progress: 0, detail: { bn: "অপেক্ষমাণ", en: "Queued" } },
    ],
    callout: {
      bn: "`Worker #1` **`Req #1`**-এর `await db.QueryAsync(ct)` কল করে DB সকেটে পাঠিয়ে দিল, continuation রেজিস্টার করল, এবং **সাথে সাথেই ThreadPool-এ ফিরে এল** — কোনো থ্রেড ব্লক হলো না!",
      en: "`Worker #1` starts **`Req #1`**, hits `await db.QueryAsync(ct)`, hands the socket wait to the OS/DB, and **immediately returns to the ThreadPool** — zero blocking!",
    },
    severity: "info",
  },
  {
    timeMs: 10,
    threadState: "running",
    threadLabel: { bn: "Worker #1: Req #2 শুরু → রিলিজ!", en: "Worker #1: Starts Req #2 → Releases!" },
    blockedMs: 0,
    completedCount: 0,
    canceledCount: 0,
    requests: [
      { id: 1, label: "Req #1", state: "io-wait", progress: 35, detail: { bn: "DB I/O (কোনো থ্রেড নেই)", en: "DB I/O (0 threads held)" } },
      { id: 2, label: "Req #2", state: "io-wait", progress: 25, detail: { bn: "DB I/O চলছে (120ms)", en: "DB I/O in-flight (120ms)" } },
      { id: 3, label: "Req #3", state: "queued", progress: 0, detail: { bn: "এখনি ধরবে", en: "Next up" } },
    ],
    callout: {
      bn: "ফ্রি হয়েই `Worker #1` **`Req #2`**-এর DB I/O শুরু করে আবার রিলিজ হলো! এখন **`Req #1` ও `Req #2`** সমান্তরালে DB-এর উত্তর অপেক্ষা করছে।",
      en: "Now free, `Worker #1` kicks off **`Req #2`**'s DB I/O and returns again. Both **`Req #1` and `Req #2`** now wait in parallel without occupying any ThreadPool thread!",
    },
    severity: "info",
  },
  {
    timeMs: 15,
    threadState: "idle",
    threadLabel: { bn: "Worker #1: Idle! (৩টি DB I/O সমান্তরালে)", en: "Worker #1: Idle! (All 3 DB I/Os Parallel)" },
    blockedMs: 0,
    completedCount: 0,
    canceledCount: 0,
    requests: [
      { id: 1, label: "Req #1", state: "io-wait", progress: 55, detail: { bn: "OS IOCP অপেক্ষায়", en: "OS IOCP waiting" } },
      { id: 2, label: "Req #2", state: "io-wait", progress: 50, detail: { bn: "OS IOCP অপেক্ষায়", en: "OS IOCP waiting" } },
      { id: 3, label: "Req #3", state: "io-wait", progress: 45, detail: { bn: "OS IOCP অপেক্ষায়", en: "OS IOCP waiting" } },
    ],
    callout: {
      bn: "**সুবর্ণ মুহূর্ত:** ৩টি DB কোয়েরিই এখন একসাথে চলছে, আর `Worker #1` পুরোপুরি **Idle** (`0ms` blocked) — চাইলে আরও শত শত রিকোয়েস্ট নিতে পারবে!",
      en: "**Peak efficiency:** All 3 DB queries are running concurrently on the network/DB while `Worker #1` sits **completely free** (`0ms` blocked) for even more incoming traffic!",
    },
    severity: "success",
  },
  {
    timeMs: 125,
    threadState: "resuming",
    threadLabel: { bn: "Worker #1: Continuations রিজিউম করছে", en: "Worker #1: Resuming Continuations" },
    blockedMs: 0,
    completedCount: 1,
    canceledCount: 0,
    requests: [
      { id: 1, label: "Req #1", state: "done", progress: 100, detail: { bn: "200 OK (সম্পন্ন)", en: "200 OK (Done)" } },
      { id: 2, label: "Req #2", state: "resuming", progress: 90, detail: { bn: "JSON রেসপন্স লিখছে", en: "Resuming JSON response" } },
      { id: 3, label: "Req #3", state: "resuming", progress: 85, detail: { bn: "রিজিউম অপেক্ষায়", en: "Ready to resume" } },
    ],
    callout: {
      bn: "DB থেকে ডেটা ফিরতেই OS IOCP সিগন্যাল দিল! `Worker #1` দ্রুত একে একে `Req #1`, `Req #2`, `Req #3`-এর continuation চালিয়ে HTTP রেসপন্স পাঠাচ্ছে।",
      en: "DB packets arrive and OS IOCP signals completion! `Worker #1` swiftly runs each request's continuation to serialize JSON and flush HTTP 200 responses.",
    },
    severity: "info",
  },
  {
    timeMs: 140,
    threadState: "idle",
    threadLabel: { bn: "Worker #1: Idle · ৩টিই ১৪০ms-এ সম্পন্ন!", en: "Worker #1: Idle · All 3 Done in 140ms!" },
    blockedMs: 0,
    completedCount: 3,
    canceledCount: 0,
    requests: [
      { id: 1, label: "Req #1", state: "done", progress: 100, detail: { bn: "200 OK", en: "200 OK" } },
      { id: 2, label: "Req #2", state: "done", progress: 100, detail: { bn: "200 OK", en: "200 OK" } },
      { id: 3, label: "Req #3", state: "done", progress: 100, detail: { bn: "200 OK", en: "200 OK" } },
    ],
    callout: {
      bn: "**Async জয়!** ৩টি রিকোয়েস্টই মাত্র **`140ms`**-এ শেষ (`Blocked = 0ms`)! থ্রেড কখনো বসে অপেক্ষা করেনি বলে একটি থ্রেডেই **~৩ গুণ থ্রুপুট** পাওয়া গেল।",
      en: "**Async victory!** All 3 requests completed in **`140ms`** total with **`0ms` blocked thread time** — delivering **~3× throughput** on a single ThreadPool worker!",
    },
    severity: "success",
  },
];

const ASYNC_CANCEL_STEPS: AsyncStep[] = [
  {
    timeMs: 0,
    threadState: "idle",
    threadLabel: { bn: "Worker #1: Idle (ct প্রোপাগেশন চালু)", en: "Worker #1: Idle (CancellationToken On)" },
    blockedMs: 0,
    completedCount: 0,
    canceledCount: 0,
    requests: [
      { id: 1, label: "Req #1", state: "queued", progress: 0, detail: { bn: "ct যুক্ত আছে", en: "With ct" } },
      { id: 2, label: "Req #2", state: "queued", progress: 0, detail: { bn: "ct যুক্ত আছে", en: "With ct" } },
      { id: 3, label: "Req #3", state: "queued", progress: 0, detail: { bn: "ct যুক্ত আছে", en: "With ct" } },
    ],
    callout: {
      bn: "**`CancellationToken`** চালু করা হয়েছে! প্রতিটি রিকোয়েস্ট `HttpContext.RequestAborted` টোকেন `await db.QueryAsync(ct)`-এ পাস করবে।",
      en: "**`CancellationToken`** is active! Each request forwards `HttpContext.RequestAborted` down into `await db.QueryAsync(ct)`.",
    },
    severity: "info",
  },
  {
    timeMs: 15,
    threadState: "idle",
    threadLabel: { bn: "Worker #1: Idle (৩টি DB I/O সমান্তরালে)", en: "Worker #1: Idle (All 3 In-Flight)" },
    blockedMs: 0,
    completedCount: 0,
    canceledCount: 0,
    requests: [
      { id: 1, label: "Req #1", state: "io-wait", progress: 30, detail: { bn: "DB I/O চলছে (ct)", en: "DB I/O running (ct)" } },
      { id: 2, label: "Req #2", state: "io-wait", progress: 25, detail: { bn: "DB I/O চলছে (ct)", en: "DB I/O running (ct)" } },
      { id: 3, label: "Req #3", state: "io-wait", progress: 20, detail: { bn: "DB I/O চলছে (ct)", en: "DB I/O running (ct)" } },
    ],
    callout: {
      bn: "`Worker #1` ১৫ms-এর মধ্যেই ৩টি অ্যাসিঙ্ক DB কোয়েরি পাঠিয়ে দিয়ে ফ্রি হয়ে গেছে — প্রতিটির সাথে `CancellationToken` বাঁধা আছে।",
      en: "Within `15ms`, `Worker #1` dispatches all 3 async DB queries with their `CancellationToken`s and returns to the pool.",
    },
    severity: "info",
  },
  {
    timeMs: 40,
    threadState: "running",
    threadLabel: { bn: "Worker #1: Req #2-এর ct.Cancel() হ্যান্ডেল!", en: "Worker #1: Handles Req #2 Cancellation!" },
    blockedMs: 0,
    completedCount: 0,
    canceledCount: 1,
    requests: [
      { id: 1, label: "Req #1", state: "io-wait", progress: 50, detail: { bn: "স্বাভাবিকভাবে চলছে", en: "Running normally" } },
      { id: 2, label: "Req #2", state: "canceled", progress: 35, detail: { bn: "40ms-এ বাতিল (DB বাঁচল!)", en: "Aborted at 40ms (DB saved!)" } },
      { id: 3, label: "Req #3", state: "io-wait", progress: 45, detail: { bn: "স্বাভাবিকভাবে চলছে", en: "Running normally" } },
    ],
    callout: {
      bn: "**t = 40ms-এ ক্লায়েন্ট Req #2 বন্ধ করে দিল!** `CancellationToken` সাথে সাথেই DB ড্রাইভারকে সিগন্যাল দেয় → `OperationCanceledException` ছুড়ে **বাকি `80ms` DB কাজ ও মেমোরি বাঁচিয়ে দিল!**",
      en: "**At `t = 40ms`, the client cancels Req #2!** `CancellationToken` signals the DB driver immediately → throws `OperationCanceledException` and **saves `80ms` of wasted DB work**!",
    },
    severity: "warning",
  },
  {
    timeMs: 135,
    threadState: "idle",
    threadLabel: { bn: "Worker #1: Idle · ২টি সম্পন্ন, ১টি নিরাপদে বাতিল", en: "Worker #1: Idle · 2 Done, 1 Cleanly Aborted" },
    blockedMs: 0,
    completedCount: 2,
    canceledCount: 1,
    requests: [
      { id: 1, label: "Req #1", state: "done", progress: 100, detail: { bn: "200 OK", en: "200 OK" } },
      { id: 2, label: "Req #2", state: "canceled", progress: 35, detail: { bn: "499 Canceled (0 অপচয়)", en: "499 Canceled (0 waste)" } },
      { id: 3, label: "Req #3", state: "done", progress: 100, detail: { bn: "200 OK", en: "200 OK" } },
    ],
    callout: {
      bn: "**ক্লিন ক্যানসেলেশন!** `Req #1` ও `Req #3` নির্বিঘ্নে শেষ হলো, আর `Req #2` ডেটাবেসে অযথা জম্বি কোয়েরি না চালিয়েই `40ms`-এ থেমে গেল (`Blocked = 0ms`)!",
      en: "**Graceful cancellation!** `Req #1` and `Req #3` finish cleanly in `135ms`, while `Req #2` aborted early at `40ms` with zero zombie DB load and **`0ms` blocked time**!",
    },
    severity: "success",
  },
];

const BLOCKING_NORMAL_STEPS: AsyncStep[] = [
  {
    timeMs: 0,
    threadState: "idle",
    threadLabel: { bn: "Worker #1: Idle (কিন্তু কোডে `.Result` আছে!)", en: "Worker #1: Idle (Code Uses `.Result`!)" },
    blockedMs: 0,
    completedCount: 0,
    canceledCount: 0,
    requests: [
      { id: 1, label: "Req #1", state: "queued", progress: 0, detail: { bn: "অপেক্ষমাণ", en: "Queued" } },
      { id: 2, label: "Req #2", state: "queued", progress: 0, detail: { bn: "অপেক্ষমাণ", en: "Queued" } },
      { id: 3, label: "Req #3", state: "queued", progress: 0, detail: { bn: "অপেক্ষমাণ", en: "Queued" } },
    ],
    callout: {
      bn: "এবার ধরো কেউ `await`-এর বদলে **`db.QueryAsync().Result`** বা **`.Wait()`** (sync-over-async) লিখেছে! ধাপে ধাপে দেখো কীভাবে ThreadPool Starvation ও Deadlock ঝুঁকি তৈরি হয়।",
      en: "Now suppose the code calls **`db.QueryAsync().Result`** or **`.Wait()`** (sync-over-async)! Step forward to watch ThreadPool starvation unfold.",
    },
    severity: "warning",
  },
  {
    timeMs: 5,
    threadState: "blocked",
    threadLabel: { bn: "Worker #1: BLOCKED on Req #1 (.Result)!", en: "Worker #1: BLOCKED on Req #1 (.Result)!" },
    blockedMs: 120,
    completedCount: 0,
    canceledCount: 0,
    requests: [
      { id: 1, label: "Req #1", state: "blocked-thread", progress: 40, detail: { bn: "থ্রেড আটকে DB অপেক্ষা!", en: "Pinning thread for DB!" } },
      { id: 2, label: "Req #2", state: "queued", progress: 0, detail: { bn: "⚠️ Starving (আটকে আছে)", en: "⚠️ Starving in queue" } },
      { id: 3, label: "Req #3", state: "queued", progress: 0, detail: { bn: "⚠️ Starving (আটকে আছে)", en: "⚠️ Starving in queue" } },
    ],
    callout: {
      bn: "**সর্বনাশ শুরু!** `Worker #1` **`Req #1`**-এর `.Result`-এ গিয়ে পুরো `120ms` জমে রইল! `Req #2` ও `Req #3` কিউতে দাঁড়িয়ে না খেয়ে মরছে (**ThreadPool Starvation**)। *UI বা পুরনো ASP.NET SynchronizationContext-এ এখানেই সরাসরি **Deadlock** হয়ে অ্যাপ হ্যাং হয়ে যায়!*",
      en: "**Starvation begins!** `Worker #1` freezes on **`Req #1`**'s `.Result` for `120ms`, leaving `Req #2` & `Req #3` starving in the queue! *(With a single-threaded `SynchronizationContext`, `.Result` causes an instant **Deadlock**!)*",
    },
    severity: "danger",
  },
  {
    timeMs: 130,
    threadState: "blocked",
    threadLabel: { bn: "Worker #1: আবার BLOCKED on Req #2!", en: "Worker #1: BLOCKED Again on Req #2!" },
    blockedMs: 240,
    completedCount: 1,
    canceledCount: 0,
    requests: [
      { id: 1, label: "Req #1", state: "done", progress: 100, detail: { bn: "১৩০ms পর শেষ", en: "Done at 130ms" } },
      { id: 2, label: "Req #2", state: "blocked-thread", progress: 40, detail: { bn: "থ্রেড আটকে DB অপেক্ষা!", en: "Pinning thread for DB!" } },
      { id: 3, label: "Req #3", state: "queued", progress: 0, detail: { bn: "⚠️ এখনো শুরুই হয়নি!", en: "⚠️ Still not started!" } },
    ],
    callout: {
      bn: "`130ms` পর `Req #1` শেষ হলো — এবার `Worker #1` **`Req #2`** ধরে আবার `.Result`-এ `120ms` ব্লক হয়ে গেল! `Req #3` এখনো শুরুই করতে পারেনি।",
      en: "`Req #1` finally finishes at `130ms`, only for `Worker #1` to block **again** on **`Req #2`**'s `.Result`! `Req #3` still has not even sent its DB query.",
    },
    severity: "danger",
  },
  {
    timeMs: 260,
    threadState: "blocked",
    threadLabel: { bn: "Worker #1: তৃতীয়বার BLOCKED on Req #3!", en: "Worker #1: BLOCKED a 3rd Time on Req #3!" },
    blockedMs: 360,
    completedCount: 2,
    canceledCount: 0,
    requests: [
      { id: 1, label: "Req #1", state: "done", progress: 100, detail: { bn: "সম্পন্ন", en: "Done" } },
      { id: 2, label: "Req #2", state: "done", progress: 100, detail: { bn: "২৬০ms পর শেষ", en: "Done at 260ms" } },
      { id: 3, label: "Req #3", state: "blocked-thread", progress: 45, detail: { bn: "থ্রেড আটকে DB অপেক্ষা!", en: "Pinning thread for DB!" } },
    ],
    callout: {
      bn: "একই কাজ সিরিয়ালি একটার পর একটা চলছে! প্রতিটি রিকোয়েস্টের পুরো DB ওয়েট টাইম যোগ হয়ে যাচ্ছে।",
      en: "Everything executes strictly serially! Every single DB wait stacks end-to-end instead of overlapping.",
    },
    severity: "danger",
  },
  {
    timeMs: 390,
    threadState: "idle",
    threadLabel: { bn: "Worker #1: শেষ — ৩৯০ms লাগল (৩৬০ms ব্লকড!)", en: "Worker #1: Finished — 390ms (360ms Blocked!)" },
    blockedMs: 360,
    completedCount: 3,
    canceledCount: 0,
    requests: [
      { id: 1, label: "Req #1", state: "done", progress: 100, detail: { bn: "130ms", en: "130ms" } },
      { id: 2, label: "Req #2", state: "done", progress: 100, detail: { bn: "260ms", en: "260ms" } },
      { id: 3, label: "Req #3", state: "done", progress: 100, detail: { bn: "390ms (3× ধীর!)", en: "390ms (3× slower!)" } },
    ],
    callout: {
      bn: "**ভয়াবহ ফলাফল!** `await`-এর `140ms`-এর জায়গায় `.Result` নিল **`390ms`** (`360ms` থ্রেড ব্লকড)! প্রোডাকশনে ট্রাফিক বাড়লেই ThreadPool খালি হয়ে **HTTP 503 Timeout / Deadlock** নেমে আসে — তাই নিয়ম: **Async all the way down!**",
      en: "**Disaster at scale!** `.Result` took **`390ms`** with **`360ms` wasted blocking** (nearly 3× slower than `await`'s `140ms`)! Under load spikes this triggers **ThreadPool starvation, HTTP 503 timeouts, or Deadlocks**. Always go **async all the way down**!",
    },
    severity: "danger",
  },
];

const BLOCKING_CANCEL_STEPS: AsyncStep[] = [
  {
    timeMs: 0,
    threadState: "idle",
    threadLabel: { bn: "Worker #1: Idle (`.Result` + CancellationToken)", en: "Worker #1: Idle (`.Result` + CancellationToken)" },
    blockedMs: 0,
    completedCount: 0,
    canceledCount: 0,
    requests: [
      { id: 1, label: "Req #1", state: "queued", progress: 0, detail: { bn: "অপেক্ষমাণ", en: "Queued" } },
      { id: 2, label: "Req #2", state: "queued", progress: 0, detail: { bn: "অপেক্ষমাণ", en: "Queued" } },
      { id: 3, label: "Req #3", state: "queued", progress: 0, detail: { bn: "অপেক্ষমাণ", en: "Queued" } },
    ],
    callout: {
      bn: "`.Result` দিয়ে ব্লক করলে `CancellationToken` থাকলেও কী হয় দেখো — `Worker #1` আটকে থাকায় কিউয়ের অন্য রিকোয়েস্টগুলো সময়মতো শুরুই হতে পারে না!",
      en: "Watch what happens when `CancellationToken` meets blocking `.Result` — `Worker #1` stays pinned so queued requests cannot even react promptly!",
    },
    severity: "warning",
  },
  {
    timeMs: 40,
    threadState: "blocked",
    threadLabel: { bn: "Worker #1: BLOCKED on Req #1 (Req #2 বাতিল হলো কিউতেই!)", en: "Worker #1: BLOCKED on Req #1 (Req #2 Canceled in Queue!)" },
    blockedMs: 120,
    completedCount: 0,
    canceledCount: 1,
    requests: [
      { id: 1, label: "Req #1", state: "blocked-thread", progress: 45, detail: { bn: "থ্রেড আটকে আছে!", en: "Pinning thread!" } },
      { id: 2, label: "Req #2", state: "canceled", progress: 0, detail: { bn: "40ms-এ কিউতেই বাতিল", en: "Canceled while starving" } },
      { id: 3, label: "Req #3", state: "queued", progress: 0, detail: { bn: "⚠️ এখনো ব্লকড!", en: "⚠️ Still starving!" } },
    ],
    callout: {
      bn: "`t = 40ms`-এ `Req #2` ক্যানসেল হলো — কিন্তু `Worker #1` এখনো `Req #1`-এর `.Result`-এ জমে থাকায় `Req #3`-কে এখনো ধরতেই পারছে না!",
      en: "At `t = 40ms`, `Req #2` cancels while still stuck in the queue — yet `Worker #1` remains frozen on `Req #1`'s `.Result`, starving `Req #3`!",
    },
    severity: "danger",
  },
  {
    timeMs: 130,
    threadState: "blocked",
    threadLabel: { bn: "Worker #1: Req #2 স্কিপ করে Req #3-এ আবার BLOCKED!", en: "Worker #1: Skips Req #2 → BLOCKED on Req #3!" },
    blockedMs: 240,
    completedCount: 1,
    canceledCount: 1,
    requests: [
      { id: 1, label: "Req #1", state: "done", progress: 100, detail: { bn: "130ms পর শেষ", en: "Done at 130ms" } },
      { id: 2, label: "Req #2", state: "canceled", progress: 0, detail: { bn: "বাতিল (স্কিপড)", en: "Canceled (skipped)" } },
      { id: 3, label: "Req #3", state: "blocked-thread", progress: 40, detail: { bn: "আবার থ্রেড আটকাল!", en: "Pinning thread again!" } },
    ],
    callout: {
      bn: "`130ms` পর `Req #1` শেষ হলে তবে `Req #2` স্কিপ হলো এবং `Req #3` শুরু হয়ে আবার `.Result`-এ ব্লক হয়ে গেল!",
      en: "Only at `130ms` does `Worker #1` skip canceled `Req #2` and start `Req #3`, immediately blocking for another `120ms`!",
    },
    severity: "danger",
  },
  {
    timeMs: 255,
    threadState: "idle",
    threadLabel: { bn: "Worker #1: ২৫৫ms লাগল (২৪০ms ব্লকড!)", en: "Worker #1: 255ms Total (240ms Blocked!)" },
    blockedMs: 240,
    completedCount: 2,
    canceledCount: 1,
    requests: [
      { id: 1, label: "Req #1", state: "done", progress: 100, detail: { bn: "130ms", en: "130ms" } },
      { id: 2, label: "Req #2", state: "canceled", progress: 0, detail: { bn: "499 Canceled", en: "499 Canceled" } },
      { id: 3, label: "Req #3", state: "done", progress: 100, detail: { bn: "255ms", en: "255ms" } },
    ],
    callout: {
      bn: "একটি রিকোয়েস্ট ক্যানসেল হওয়ার পরও `.Result`-এর কারণে **`255ms`** লাগল (`240ms` ব্লকড) — অথচ Non-blocking `await` + `CancellationToken` মাত্র **`135ms`**-এ (`0ms` ব্লকড) শেষ করেছিল!",
      en: "Even with `Req #2` canceled, blocking `.Result` still took **`255ms`** (`240ms` blocked) — nearly twice as slow as non-blocking `await` + `CancellationToken` (`135ms`, `0ms` blocked)!",
    },
    severity: "danger",
  },
];

function reqStyle(state: ReqState) {
  switch (state) {
    case "io-wait":
      return {
        border: "border-cyan-500/60 bg-cyan-500/10",
        bar: "bg-cyan-500",
        text: "text-cyan-700 dark:text-cyan-300",
      };
    case "blocked-thread":
      return {
        border: "border-rose-500 bg-rose-500/15",
        bar: "bg-rose-500",
        text: "text-rose-700 dark:text-rose-300",
      };
    case "resuming":
      return {
        border: "border-violet-500 bg-violet-500/15",
        bar: "bg-violet-500",
        text: "text-violet-700 dark:text-violet-300",
      };
    case "done":
      return {
        border: "border-emerald-500/60 bg-emerald-500/10",
        bar: "bg-emerald-500",
        text: "text-emerald-700 dark:text-emerald-300",
      };
    case "canceled":
      return {
        border: "border-amber-500/60 bg-amber-500/12",
        bar: "bg-amber-500",
        text: "text-amber-700 dark:text-amber-300",
      };
    default:
      return {
        border: "border-[var(--border)] bg-[var(--surface)]",
        bar: "bg-slate-400",
        text: "text-[var(--text-muted)]",
      };
  }
}

export function CSharpAsyncFlowViz() {
  const { lang } = useApp();
  const [mode, setMode] = useState<AsyncMode>("async");
  const [cancelEnabled, setCancelEnabled] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);

  const steps =
    mode === "async"
      ? cancelEnabled
        ? ASYNC_CANCEL_STEPS
        : ASYNC_NORMAL_STEPS
      : cancelEnabled
      ? BLOCKING_CANCEL_STEPS
      : BLOCKING_NORMAL_STEPS;

  const clampedStep = Math.min(stepIdx, steps.length - 1);
  const current = steps[clampedStep];

  const handleModeChange = (nextMode: AsyncMode) => {
    setMode(nextMode);
    setStepIdx(0);
  };

  const handleToggleCancel = () => {
    setCancelEnabled((prev) => !prev);
    setStepIdx(0);
  };

  return (
    <div className="space-y-4">
      {/* Controls bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5 text-xs font-semibold">
            <button
              type="button"
              onClick={() => handleModeChange("async")}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 transition cursor-pointer ${
                mode === "async"
                  ? "bg-emerald-600 text-white"
                  : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              <Zap className="h-3.5 w-3.5" />
              <span>{lang === "bn" ? "Non-blocking await" : "Non-blocking await"}</span>
            </button>
            <button
              type="button"
              onClick={() => handleModeChange("blocking")}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 transition cursor-pointer ${
                mode === "blocking"
                  ? "bg-rose-600 text-white"
                  : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              <Lock className="h-3.5 w-3.5" />
              <span>{lang === "bn" ? "Blocking .Result / .Wait()" : "Blocking .Result / .Wait()"}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleToggleCancel}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
              cancelEnabled
                ? "border-amber-500 bg-amber-500/15 text-amber-800 dark:text-amber-300"
                : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]"
            }`}
          >
            <XCircle className="h-3.5 w-3.5" />
            <span>
              {lang === "bn"
                ? `Cancel (CancellationToken): ${cancelEnabled ? "ON" : "OFF"}`
                : `Cancel (CancellationToken): ${cancelEnabled ? "ON" : "OFF"}`}
            </span>
          </button>
        </div>

        {/* Step buttons */}
        <div className="inline-flex items-center gap-1">
          <button
            type="button"
            aria-label={lang === "bn" ? "আগের ধাপ" : "Previous step"}
            onClick={() => setStepIdx((s) => Math.max(0, s - 1))}
            disabled={clampedStep === 0}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text)] disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Prev</span>
          </button>
          <span className="min-w-[54px] text-center font-mono-code text-xs font-bold text-[var(--text)]">
            {clampedStep + 1}/{steps.length}
          </span>
          <button
            type="button"
            aria-label={lang === "bn" ? "পরের ধাপ" : "Next step"}
            onClick={() => setStepIdx((s) => Math.min(steps.length - 1, s + 1))}
            disabled={clampedStep === steps.length - 1}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text)] disabled:opacity-40 cursor-pointer"
          >
            <span>Next</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            aria-label={lang === "bn" ? "রিসেট" : "Reset"}
            onClick={() => setStepIdx(0)}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1.5 text-[var(--text)] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Live C# Handler Snippet */}
      <pre className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 font-mono-code text-xs leading-relaxed text-[var(--text)]">
        {mode === "async" ? (
          <>
            <span className="text-emerald-700 dark:text-emerald-300 font-bold">
              app.MapGet(&quot;/orders/{"{id}"}&quot;, async (int id, Db db, CancellationToken ct) =&gt;
            </span>
            {"\n"}
            <span>{"  "}var order = </span>
            <span className="rounded bg-emerald-500/15 px-1 font-bold text-emerald-700 dark:text-emerald-300">
              await db.QueryAsync(id, {cancelEnabled ? "ct" : "CancellationToken.None"})
            </span>
            <span>;  // Thread released during 120ms I/O!</span>
            {"\n"}
            <span>{"  "}return Results.Ok(order);</span>
            {"\n"}
            <span>);</span>
          </>
        ) : (
          <>
            <span className="text-rose-700 dark:text-rose-300 font-bold">
              app.MapGet(&quot;/orders/{"{id}"}&quot;, (int id, Db db, CancellationToken ct) =&gt;
            </span>
            {"\n"}
            <span>{"  "}var order = </span>
            <span className="rounded bg-rose-500/20 px-1 font-bold text-rose-700 dark:text-rose-300">
              db.QueryAsync(id, {cancelEnabled ? "ct" : "CancellationToken.None"}).Result
            </span>
            <span>;  // BLOCKS ThreadPool worker!</span>
            {"\n"}
            <span>{"  "}return Results.Ok(order);</span>
            {"\n"}
            <span>);</span>
          </>
        )}
      </pre>

      {/* Main Simulator Stage */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)] p-4 space-y-4">
        {/* ThreadPool Worker Status Banner */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <motion.div
            key={`${mode}-${current.threadState}-${current.timeMs}`}
            initial={{ scale: 0.98, opacity: 0.85 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`flex items-center justify-between rounded-xl border-2 px-3.5 py-3 ${
              current.threadState === "blocked"
                ? "border-rose-500 bg-rose-500/15"
                : current.threadState === "running" || current.threadState === "resuming"
                ? "border-blue-500 bg-blue-500/10"
                : "border-emerald-500/60 bg-emerald-500/10"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Cpu
                className={`h-5 w-5 shrink-0 ${
                  current.threadState === "blocked"
                    ? "text-rose-600 dark:text-rose-400"
                    : current.threadState === "idle"
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-blue-600 dark:text-blue-400"
                }`}
              />
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  ThreadPool (1-Thread Slice)
                </div>
                <div className="text-xs font-extrabold text-[var(--text)]">
                  {lang === "bn" ? current.threadLabel.bn : current.threadLabel.en}
                </div>
              </div>
            </div>
            <span
              className={`rounded-full px-2 py-0.5 font-mono-code text-[10px] font-bold ${
                current.threadState === "blocked"
                  ? "bg-rose-600 text-white"
                  : current.threadState === "idle"
                  ? "bg-emerald-600 text-white"
                  : "bg-blue-600 text-white"
              }`}
            >
              {current.threadState.toUpperCase()}
            </span>
          </motion.div>

          {/* OS IOCP / DB I/O Status */}
          <div className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-3">
            <div className="flex items-center gap-2.5">
              <Database className="h-5 w-5 shrink-0 text-cyan-600 dark:text-cyan-400" />
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  OS I/O Completion Port / DB Socket
                </div>
                <div className="text-xs font-bold text-[var(--text)]">
                  {current.requests.filter((r) => r.state === "io-wait" || r.state === "blocked-thread").length}{" "}
                  {lang === "bn" ? "টি সক্রিয় DB কোয়েরি চলছে" : "active DB query in-flight"}
                </div>
              </div>
            </div>
            <span className="font-mono-code text-xs font-extrabold text-cyan-700 dark:text-cyan-300">
              t = {current.timeMs}ms
            </span>
          </div>
        </div>

        {/* 3 Incoming HTTP Requests lanes */}
        <div className="space-y-2.5">
          <div className="text-[11px] font-bold uppercase tracking-wide text-[var(--text-muted)]">
            {lang === "bn"
              ? "৩টি HTTP রিকোয়েস্ট লেন (প্রতিটি 120ms DB I/O)"
              : "3 Incoming HTTP Request Lanes (120ms DB I/O each)"}
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {current.requests.map((req) => {
              const st = reqStyle(req.state);
              return (
                <motion.div
                  key={req.id}
                  layout
                  className={`rounded-xl border-2 p-3 space-y-2 transition-colors ${st.border}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-code text-xs font-extrabold text-[var(--text)]">
                      {req.label}
                    </span>
                    <span className={`font-mono-code text-[10px] font-bold ${st.text}`}>
                      {lang === "bn" ? req.detail.bn : req.detail.en}
                    </span>
                  </div>

                  {/* Progress track */}
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--surface)] border border-[var(--border)]">
                    <motion.div
                      className={`h-full rounded-full ${st.bar}`}
                      initial={false}
                      animate={{ width: `${req.progress}%` }}
                      transition={{ duration: 0.25 }}
                    />
                  </div>

                  <div className="flex items-center justify-between font-mono-code text-[10px] text-[var(--text-muted)]">
                    <span>GET /orders/10{req.id}</span>
                    <span>{req.progress}%</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Metrics row */}
        <div className="grid grid-cols-3 gap-2.5">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 text-center">
            <div className="text-[10px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
              {lang === "bn" ? "মোট সময়" : "Elapsed Time"}
            </div>
            <div
              className={`mt-0.5 font-mono-code text-lg font-extrabold ${
                current.timeMs >= 250
                  ? "text-rose-600 dark:text-rose-400"
                  : "text-blue-600 dark:text-blue-400"
              }`}
            >
              {current.timeMs}ms
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 text-center">
            <div className="text-[10px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
              {lang === "bn" ? "থ্রেড ব্লকড সময়" : "Thread Blocked"}
            </div>
            <div
              className={`mt-0.5 font-mono-code text-lg font-extrabold ${
                current.blockedMs > 0
                  ? "text-rose-600 dark:text-rose-400"
                  : "text-emerald-600 dark:text-emerald-400"
              }`}
            >
              {current.blockedMs}ms
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 text-center">
            <div className="text-[10px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
              {lang === "bn" ? "ফলাফল" : "Completed"}
            </div>
            <div className="mt-0.5 font-mono-code text-lg font-extrabold text-emerald-600 dark:text-emerald-400">
              {current.completedCount}/3
              {current.canceledCount > 0 && (
                <span className="ml-1 text-xs font-bold text-amber-600 dark:text-amber-400">
                  ({current.canceledCount}✗)
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Explanatory Callout */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${mode}-${cancelEnabled}-${clampedStep}`}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.16 }}
          className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs leading-relaxed ${
            current.severity === "danger"
              ? "border-rose-500/60 bg-rose-500/12 text-rose-950 dark:text-rose-100"
              : current.severity === "warning"
              ? "border-amber-500/60 bg-amber-500/12 text-amber-950 dark:text-amber-100"
              : current.severity === "success"
              ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-950 dark:text-emerald-100"
              : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"
          }`}
        >
          {current.severity === "danger" || current.severity === "warning" ? (
            <AlertTriangle
              className={`mt-0.5 h-4 w-4 shrink-0 ${
                current.severity === "danger"
                  ? "text-rose-600 dark:text-rose-400"
                  : "text-amber-600 dark:text-amber-400"
              }`}
            />
          ) : (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
          )}
          <p>
            <RichText text={lang === "bn" ? current.callout.bn : current.callout.en} />
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
