"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GitFork,
  Terminal,
  LogOut,
  CheckCircle2,
  RotateCcw,
  ArrowRight,
  ArrowDown,
  ArrowUpLeft,
  Activity,
  Cpu,
  Clock,
  Layers,
  Info,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { RichText } from "@/components/RichText";

type VizTab = "state-machine" | "process-tree";

type ProcState = "NEW" | "READY" | "RUNNING" | "BLOCKED" | "ZOMBIE" | "REAPED";

type TransitionId =
  | "admit"
  | "dispatch"
  | "preempt"
  | "io-wait"
  | "io-complete"
  | "exit"
  | "wait";

interface TransitionDef {
  id: TransitionId;
  from: ProcState;
  to: ProcState;
  label: string;
  colorClass: string;
  explanation: { bn: string; en: string };
}

const STATE_ORDER: ProcState[] = ["NEW", "READY", "RUNNING", "BLOCKED", "ZOMBIE", "REAPED"];

const STATE_STYLES: Record<
  ProcState,
  { badge: string; cardActive: string; dot: string; subtitle: { bn: string; en: string } }
> = {
  NEW: {
    badge: "border-slate-500/40 bg-slate-500/15 text-slate-700 dark:text-slate-300",
    cardActive: "border-slate-500 bg-slate-500/15 shadow-md",
    dot: "bg-slate-500",
    subtitle: { bn: "PCB তৈরি হচ্ছে", en: "PCB allocated" },
  },
  READY: {
    badge: "border-blue-500/40 bg-blue-500/15 text-blue-700 dark:text-blue-300",
    cardActive: "border-blue-500 bg-blue-500/15 shadow-md",
    dot: "bg-blue-500",
    subtitle: { bn: "Run Queue-এ অপেক্ষা", en: "In Run Queue" },
  },
  RUNNING: {
    badge: "border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
    cardActive: "border-emerald-500 bg-emerald-500/15 shadow-md",
    dot: "bg-emerald-500",
    subtitle: { bn: "CPU-তে চলছে", en: "On CPU core" },
  },
  BLOCKED: {
    badge: "border-amber-500/40 bg-amber-500/15 text-amber-700 dark:text-amber-300",
    cardActive: "border-amber-500 bg-amber-500/15 shadow-md",
    dot: "bg-amber-500",
    subtitle: { bn: "I/O অপেক্ষায় ঘুমন্ত", en: "Sleeping on I/O" },
  },
  ZOMBIE: {
    badge: "border-rose-500/40 bg-rose-500/15 text-rose-700 dark:text-rose-300",
    cardActive: "border-rose-500 bg-rose-500/15 shadow-md",
    dot: "bg-rose-500",
    subtitle: { bn: "exit কোড জমা আছে", en: "Exit status retained" },
  },
  REAPED: {
    badge: "border-violet-500/40 bg-violet-500/15 text-violet-700 dark:text-violet-300",
    cardActive: "border-violet-500 bg-violet-500/15 shadow-md",
    dot: "bg-violet-500",
    subtitle: { bn: "PCB মুক্ত হয়েছে", en: "PCB slot freed" },
  },
};

const TRANSITIONS: TransitionDef[] = [
  {
    id: "admit",
    from: "NEW",
    to: "READY",
    label: "Admit",
    colorClass: "border-blue-500/50 bg-blue-500/10 text-blue-700 dark:text-blue-300 hover:bg-blue-500/20",
    explanation: {
      bn: "OS কার্নেল নতুন প্রসেসের **PCB** (Process Control Block) ইনিশিয়ালাইজ করে, `PID` দেয়, ভার্চুয়াল অ্যাড্রেস স্পেস তৈরি করে এবং তাকে **Run Queue**-তে (`READY`) বসিয়ে দেয়। এখন সে CPU-র জন্য প্রস্তুত!",
      en: "The kernel finishes initializing the **PCB** (Process Control Block), assigns a `PID`, sets up its virtual address space, and enqueues it onto the **Run Queue** (`READY`).",
    },
  },
  {
    id: "dispatch",
    from: "READY",
    to: "RUNNING",
    label: "Dispatch",
    colorClass: "border-emerald-500/50 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20",
    explanation: {
      bn: "**Scheduler** Run Queue থেকে এই প্রসেসটিকে বেছে নিয়ে **Context Switch** চালায়: PCB থেকে রেজিস্টার, `PC` (Program Counter) ও পেজ টেবিল পয়েন্টার লোড করে CPU কন্ট্রোল প্রসেসটিকে দেয় (`READY → RUNNING`)।",
      en: "The **scheduler** picks this process and performs a **context switch**: restoring saved registers, `PC`, and page-table pointer from the PCB onto the CPU (`READY → RUNNING`).",
    },
  },
  {
    id: "preempt",
    from: "RUNNING",
    to: "READY",
    label: "Preempt / Timer IRQ",
    colorClass: "border-sky-500/50 bg-sky-500/10 text-sky-700 dark:text-sky-300 hover:bg-sky-500/20",
    explanation: {
      bn: "হার্ডওয়্যার **Timer Interrupt** বাজল! টাইম কোয়ান্টাম শেষ হওয়ায় OS প্রসেসের অনুমতি ছাড়াই CPU ফিরিয়ে নেয়, তার রেজিস্টার **PCB**-তে সেভ করে এবং Run Queue-এর পেছনে (`READY`) পাঠায় যাতে অন্যরা সুযোগ পায়।",
      en: "A hardware **timer interrupt** fires! The OS preempts the running process, saves its CPU registers into its **PCB**, and moves it back to the **Run Queue** (`READY`) for fairness.",
    },
  },
  {
    id: "io-wait",
    from: "RUNNING",
    to: "BLOCKED",
    label: "I/O Wait",
    colorClass: "border-amber-500/50 bg-amber-500/10 text-amber-700 dark:text-amber-300 hover:bg-amber-500/20",
    explanation: {
      bn: "প্রসেসটি ডিস্ক পড়া বা নেটওয়ার্ক রিকোয়েস্টের জন্য **System Call** করল। ধীর I/O-র জন্য CPU নষ্ট না করে OS তার PCB-কে Run Queue থেকে সরিয়ে **I/O Wait Queue**-তে (`BLOCKED`) রাখে ও অন্য `READY` প্রসেস চালায়।",
      en: "The process issues a slow **I/O syscall** (disk/network). Instead of idling the CPU, the OS moves its PCB off the CPU onto the **I/O Wait Queue** (`BLOCKED`) and dispatches another runnable job.",
    },
  },
  {
    id: "io-complete",
    from: "BLOCKED",
    to: "READY",
    label: "I/O Complete",
    colorClass: "border-teal-500/50 bg-teal-500/10 text-teal-700 dark:text-teal-300 hover:bg-teal-500/20",
    explanation: {
      bn: "ডিস্ক কন্ট্রোলার বা NIC থেকে **I/O Interrupt** এলো—ডেটা রেডি! OS ইন্টারাপ্ট হ্যান্ডলারে প্রসেসটিকে Wait Queue থেকে তুলে আবার **Run Queue**-তে (`READY`) বসিয়ে দেয় (সরাসরি `RUNNING` নয়—আগে Scheduler-এর সিদ্ধান্ত লাগবে)।",
      en: "The device raises an **I/O completion interrupt**! The kernel wakes the process, moving its PCB from the Wait Queue back to the **Run Queue** (`READY`)—awaiting the scheduler.",
    },
  },
  {
    id: "exit",
    from: "RUNNING",
    to: "ZOMBIE",
    label: "exit()",
    colorClass: "border-rose-500/50 bg-rose-500/10 text-rose-700 dark:text-rose-300 hover:bg-rose-500/20",
    explanation: {
      bn: "প্রসেসটি `exit(0)` কল করেছে! OS তার মেমোরি পেজ ও খোলা ফাইল ডিসক্রিপ্টর ছেড়ে দেয়, কিন্তু **PCB ও Exit Code (`0`) রেখে দেয়**। যতক্ষণ না Parent `wait()` কল করে, সে **`ZOMBIE`** অবস্থায় পড়ে থাকে।",
      en: "The process calls `exit(0)`! The OS frees its memory pages and open file descriptors, yet **keeps its PCB and exit code (`0`)** alive as a **`ZOMBIE`** until its parent calls `wait()`.",
    },
  },
  {
    id: "wait",
    from: "ZOMBIE",
    to: "REAPED",
    label: "wait()",
    colorClass: "border-violet-500/50 bg-violet-500/10 text-violet-700 dark:text-violet-300 hover:bg-violet-500/20",
    explanation: {
      bn: "Parent প্রসেস `wait()` কল করে সন্তানের **Exit Code** সংগ্রহ করল! এবার OS কার্নেল সন্তানের অবশিষ্ট **PCB স্লটটি সম্পূর্ণ মুক্ত** (`REAPED`) করে দেয়, যাতে ভবিষ্যতে সেই `PID` আবার ব্যবহার করা যায়।",
      en: "The parent calls `wait()` and collects the child's **exit status**! The kernel now **reaps and frees the PCB slot** (`REAPED`), releasing the `PID` for future reuse.",
    },
  },
];

/* ------------------ Process Tree Types & Initial State ------------------ */

type TreeState = "RUNNING" | "READY" | "ZOMBIE" | "REAPED";

interface TreeNode {
  pid: number;
  ppid: number;
  state: TreeState;
  image: string;
  exitCode: number | null;
  lastNote: string | null;
  memTag: string;
  execCount: number;
}

const MAX_ACTIVE_PROCS = 8;

const EXEC_IMAGES = [
  "/bin/ls",
  "/usr/bin/grep",
  "/bin/cat",
  "/usr/bin/python3",
  "/bin/echo",
];

function createInitialTree(): TreeNode[] {
  return [
    {
      pid: 1,
      ppid: 0,
      state: "RUNNING",
      image: "/sbin/init",
      exitCode: null,
      lastNote: null,
      memTag: "addr#1",
      execCount: 0,
    },
    {
      pid: 100,
      ppid: 1,
      state: "READY",
      image: "/bin/bash",
      exitCode: null,
      lastNote: null,
      memTag: "addr#100",
      execCount: 0,
    },
  ];
}

interface ForkBanner {
  parentPid: number;
  childPid: number;
  copiedImage: string;
}

/* ------------------ Component ------------------ */

export function ProcessForkTreeViz() {
  const { lang } = useApp();
  const [activeTab, setActiveTab] = useState<VizTab>("state-machine");

  /* ---- Tab 1: State Machine ---- */
  const [procState, setProcState] = useState<ProcState>("NEW");
  const [lastTransition, setLastTransition] = useState<TransitionDef | null>(null);
  const [transitionCount, setTransitionCount] = useState(0);
  const [history, setHistory] = useState<ProcState[]>(["NEW"]);
  const [timeSlices, setTimeSlices] = useState(0);
  const [waitQueue, setWaitQueue] = useState<string>("—");
  const [exitCode, setExitCode] = useState<string>("—");

  const handleTransition = (t: TransitionDef) => {
    if (procState !== t.from) return;
    setProcState(t.to);
    setLastTransition(t);
    setTransitionCount((c) => c + 1);
    setHistory((prev) => [...prev.slice(-6), t.to]);

    if (t.id === "dispatch") {
      setTimeSlices((s) => s + 1);
      setWaitQueue("—");
    } else if (t.id === "io-wait") {
      setWaitQueue("disk-0");
    } else if (t.id === "io-complete" || t.id === "admit" || t.id === "preempt") {
      setWaitQueue("—");
    } else if (t.id === "exit") {
      setExitCode("0");
      setWaitQueue("—");
    } else if (t.id === "wait") {
      setExitCode("collected (0)");
    }
  };

  const resetStateMachine = () => {
    setProcState("NEW");
    setLastTransition(null);
    setTransitionCount(0);
    setHistory(["NEW"]);
    setTimeSlices(0);
    setWaitQueue("—");
    setExitCode("—");
  };

  const smExplanation = lastTransition
    ? lastTransition.explanation[lang]
    : lang === "bn"
      ? "একটি নতুন প্রসেস মাত্র তৈরি হলো (`NEW`)। নিচের **`Admit`** বাটনে ক্লিক করে তাকে OS-এর **Run Queue**-তে পাঠাও, আর প্রতিটি ধাপে **PCB**-তে কী বদলাচ্ছে তা দেখো!"
      : "A brand-new process was just created (`NEW`). Click **`Admit`** below to place it on the OS **Run Queue**, and inspect how the **PCB** changes at every transition.";

  /* ---- Tab 2: fork() / exec() / wait() Tree ---- */
  const [nodes, setNodes] = useState<TreeNode[]>(createInitialTree);
  const [reapedNodes, setReapedNodes] = useState<TreeNode[]>([]);
  const [selectedPid, setSelectedPid] = useState<number>(100);
  const [nextPid, setNextPid] = useState<number>(101);
  const [nextMemId, setNextMemId] = useState<number>(200);
  const [chosenExitCode, setChosenExitCode] = useState<number>(0);
  const [forkBanner, setForkBanner] = useState<ForkBanner | null>(null);
  const [treeLog, setTreeLog] = useState<{ bn: string; en: string }>({
    bn: "`PID 100 (/bin/bash)` সিলেক্ট করা আছে। প্রথমে **`fork()`** ক্লিক করে একটা চাইল্ড প্রসেস তৈরি করো—দেখবে parent পায় `child_pid`, আর child পায় `0`!",
    en: "`PID 100 (/bin/bash)` is selected. Click **`fork()`** to spawn a child process—watch parent receive `child_pid` while child receives `0`!",
  });

  const selectedNode = useMemo(
    () => nodes.find((n) => n.pid === selectedPid) ?? nodes[0] ?? null,
    [nodes, selectedPid]
  );

  const zombieChildrenOfSelected = useMemo(
    () =>
      selectedNode
        ? nodes.filter((n) => n.ppid === selectedNode.pid && n.state === "ZOMBIE")
        : [],
    [nodes, selectedNode]
  );

  const canFork =
    selectedNode !== null &&
    (selectedNode.state === "RUNNING" || selectedNode.state === "READY") &&
    nodes.length < MAX_ACTIVE_PROCS;

  const canExec =
    selectedNode !== null &&
    selectedNode.pid !== 1 &&
    (selectedNode.state === "RUNNING" || selectedNode.state === "READY");

  const canExit =
    selectedNode !== null &&
    selectedNode.pid !== 1 &&
    (selectedNode.state === "RUNNING" || selectedNode.state === "READY");

  const canWait = selectedNode !== null && zombieChildrenOfSelected.length > 0;

  const handleFork = () => {
    if (!selectedNode || !canFork) return;
    const childPid = nextPid;
    const parentPid = selectedNode.pid;

    const childNode: TreeNode = {
      pid: childPid,
      ppid: parentPid,
      state: "READY",
      image: selectedNode.image,
      exitCode: null,
      lastNote: "fork() → 0",
      memTag: `${selectedNode.memTag} (CoW)`,
      execCount: 0,
    };

    setNodes((prev) => [
      ...prev.map((n) =>
        n.pid === parentPid ? { ...n, lastNote: `fork() → ${childPid}` } : n
      ),
      childNode,
    ]);
    setNextPid((p) => p + 1);
    setForkBanner({
      parentPid,
      childPid,
      copiedImage: selectedNode.image,
    });
    setSelectedPid(childPid);
    setTreeLog({
      bn: `\`fork()\` সফল! Parent \`PID ${parentPid}\`-এর রিটার্ন ভ্যালু **\`${childPid}\`** (নতুন চাইল্ডের PID), আর Child \`PID ${childPid}\`-এর রিটার্ন ভ্যালু **\`0\`**। চাইল্ডটি একই \`${selectedNode.image}\` অ্যাড্রেস স্পেসের কপি নিয়ে তৈরি হয়েছে (এখন চাইল্ড সিলেক্ট করা আছে)।`,
      en: `\`fork()\` succeeded! Parent \`PID ${parentPid}\` returns **\`${childPid}\`** (the child PID), while Child \`PID ${childPid}\` returns **\`0\`**. The child inherits a copy of \`${selectedNode.image}\` (now auto-selected).`,
    });
  };

  const handleExec = () => {
    if (!selectedNode || !canExec) return;
    const targetPid = selectedNode.pid;
    const nextIdx = selectedNode.execCount % EXEC_IMAGES.length;
    let newImage = EXEC_IMAGES[nextIdx];
    if (newImage === selectedNode.image) {
      newImage = EXEC_IMAGES[(nextIdx + 1) % EXEC_IMAGES.length];
    }
    const newMemTag = `addr#${nextMemId}`;

    setNodes((prev) =>
      prev.map((n) =>
        n.pid === targetPid
          ? {
              ...n,
              image: newImage,
              state: "RUNNING",
              memTag: newMemTag,
              execCount: n.execCount + 1,
              lastNote: `exec() → same PID`,
            }
          : n
      )
    );
    setNextMemId((m) => m + 1);
    setForkBanner(null);
    setTreeLog({
      bn: `\`exec("${newImage}")\` সম্পন্ন! লক্ষ্য করো—**\`PID ${targetPid}\` একদম একই আছে**, কিন্তু পুরোনো প্রোগ্রাম ইমেজ (\`${selectedNode.image}\`) সম্পূর্ণ মুছে গিয়ে নতুন \`${newImage}\` লোড হয়েছে (\`${newMemTag}\`)!`,
      en: `\`exec("${newImage}")\` completed! Notice **\`PID ${targetPid}\` stayed identical**, while the old program image (\`${selectedNode.image}\`) was completely replaced with \`${newImage}\` (\`${newMemTag}\`).`,
    });
  };

  const handleExit = () => {
    if (!selectedNode || !canExit) return;
    const targetPid = selectedNode.pid;
    const orphanedCount = nodes.filter((n) => n.ppid === targetPid).length;

    setNodes((prev) =>
      prev.map((n) => {
        if (n.pid === targetPid) {
          return {
            ...n,
            state: "ZOMBIE",
            exitCode: chosenExitCode,
            lastNote: `exit(${chosenExitCode}) → ZOMBIE`,
          };
        }
        if (n.ppid === targetPid) {
          return {
            ...n,
            ppid: 1,
            lastNote: "adopted by PID 1",
          };
        }
        return n;
      })
    );
    setForkBanner(null);
    const parentPid = selectedNode.ppid;
    setTreeLog({
      bn:
        orphanedCount > 0
          ? `\`PID ${targetPid}\` \`exit(${chosenExitCode})\` কল করে **\`ZOMBIE\`** হলো! এর ${orphanedCount}টি এতিম (orphan) চাইল্ডকে \`PID 1 (/sbin/init)\` দত্তক নিল। এখন Parent \`PID ${parentPid}\` সিলেক্ট করে **\`wait()\`** কল করো।`
          : `\`PID ${targetPid}\` \`exit(${chosenExitCode})\` কল করে **\`ZOMBIE\`** অবস্থায় আছে! তার Exit Code (\`${chosenExitCode}\`) সংরক্ষিত আছে—Parent \`PID ${parentPid}\` সিলেক্ট করে **\`wait()\`** কল করলে PCB মুক্ত হবে।`,
      en:
        orphanedCount > 0
          ? `\`PID ${targetPid}\` called \`exit(${chosenExitCode})\` and became a **\`ZOMBIE\`**! Its ${orphanedCount} orphaned child(ren) were adopted by \`PID 1 (/sbin/init)\`. Select Parent \`PID ${parentPid}\` and call **\`wait()\`**.`
          : `\`PID ${targetPid}\` called \`exit(${chosenExitCode})\` and is now a **\`ZOMBIE\`**! Its exit code (\`${chosenExitCode}\`) remains in the PCB until Parent \`PID ${parentPid}\` calls **\`wait()\`**.`,
    });
  };

  const handleWait = (parentOverridePid?: number) => {
    const parentPid = parentOverridePid ?? selectedNode?.pid;
    if (parentPid === undefined) return;
    const zombieChild = nodes.find((n) => n.ppid === parentPid && n.state === "ZOMBIE");
    if (!zombieChild) return;

    const collectedCode = zombieChild.exitCode ?? 0;
    const reapedRecord: TreeNode = {
      ...zombieChild,
      state: "REAPED",
      lastNote: `reaped by PID ${parentPid}`,
    };

    setNodes((prev) =>
      prev
        .filter((n) => n.pid !== zombieChild.pid)
        .map((n) =>
          n.pid === parentPid
            ? {
                ...n,
                lastNote: `wait() → PID ${zombieChild.pid} (${collectedCode})`,
              }
            : n
        )
    );
    setReapedNodes((prev) => [reapedRecord, ...prev].slice(0, 4));
    setSelectedPid(parentPid);
    setForkBanner(null);
    setTreeLog({
      bn: `Parent \`PID ${parentPid}\` **\`wait()\`** কল করে Zombie \`PID ${zombieChild.pid}\`-কে Reap করল এবং Exit Code **\`${collectedCode}\`** পেল! স্লটটি এখন আবার নতুন \`fork()\`-এর জন্য মুক্ত।`,
      en: `Parent \`PID ${parentPid}\` called **\`wait()\`**, reaped Zombie \`PID ${zombieChild.pid}\`, and collected exit code **\`${collectedCode}\`**. Its PCB slot is now freed!`,
    });
  };

  const resetTree = () => {
    setNodes(createInitialTree());
    setReapedNodes([]);
    setSelectedPid(100);
    setNextPid(101);
    setNextMemId(200);
    setChosenExitCode(0);
    setForkBanner(null);
    setTreeLog({
      bn: "প্রসেস ট্রি রিসেট হয়েছে। `PID 100 (/bin/bash)` সিলেক্ট করা আছে—`fork()` দিয়ে শুরু করো!",
      en: "Process tree reset. `PID 100 (/bin/bash)` is selected—start by calling `fork()`!",
    });
  };

  /* Build parent -> children lookup for recursive rendering */
  const childrenMap = useMemo(() => {
    const map = new Map<number, TreeNode[]>();
    for (const node of nodes) {
      const list = map.get(node.ppid) ?? [];
      list.push(node);
      map.set(node.ppid, list);
    }
    return map;
  }, [nodes]);

  const renderTreeBranch = (node: TreeNode, depth: number): React.ReactNode => {
    const isSelected = node.pid === selectedNode?.pid;
    const isForkParent = forkBanner?.parentPid === node.pid;
    const isForkChild = forkBanner?.childPid === node.pid;
    const children = childrenMap.get(node.pid) ?? [];

    const stateColor =
      node.state === "RUNNING"
        ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
        : node.state === "READY"
          ? "border-blue-500/40 bg-blue-500/15 text-blue-700 dark:text-blue-300"
          : "border-rose-500/50 bg-rose-500/15 text-rose-700 dark:text-rose-300";

    return (
      <div key={node.pid} className="relative">
        <motion.div
          layout
          initial={{ opacity: 0, x: -10, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.2 }}
          className={depth > 0 ? "flex items-start" : ""}
        >
          {depth > 0 && (
            <div className="mt-5 h-0.5 w-4 shrink-0 bg-[var(--border)] sm:w-6" />
          )}
          <button
            type="button"
            onClick={() => setSelectedPid(node.pid)}
            className={`group flex w-full max-w-md cursor-pointer flex-wrap items-center justify-between gap-2 rounded-xl border-2 px-3 py-2.5 text-left transition ${
              isSelected
                ? "border-emerald-500 bg-emerald-500/10 shadow-sm"
                : node.state === "ZOMBIE"
                  ? "border-rose-500/50 bg-rose-500/5 hover:border-rose-500"
                  : "border-[var(--border)] bg-[var(--surface)] hover:border-blue-500/50"
            }`}
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-mono-code text-xs font-bold text-[var(--text)]">
                  PID {node.pid}
                </span>
                <span
                  className={`rounded border px-1.5 py-0.5 font-mono-code text-[10px] font-bold ${stateColor}`}
                >
                  {node.state}
                </span>
                {node.exitCode !== null && (
                  <span className="rounded bg-rose-500/20 px-1.5 py-0.5 font-mono-code text-[10px] font-bold text-rose-700 dark:text-rose-300">
                    exit={node.exitCode}
                  </span>
                )}
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-2 font-mono-code text-[11px] text-[var(--text-muted)]">
                <span className="font-semibold text-[var(--text)]">{node.image}</span>
                <span className="text-[10px] opacity-80">PPID:{node.ppid}</span>
                <span className="text-[10px] opacity-75">{node.memTag}</span>
              </div>
            </div>

            <div className="flex flex-col items-end gap-1">
              {isForkParent && (
                <span className="rounded-md border border-blue-500/50 bg-blue-500/15 px-2 py-0.5 font-mono-code text-[10px] font-bold text-blue-700 dark:text-blue-300">
                  ret = {forkBanner.childPid}
                </span>
              )}
              {isForkChild && (
                <span className="rounded-md border border-emerald-500/50 bg-emerald-500/15 px-2 py-0.5 font-mono-code text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                  ret = 0
                </span>
              )}
              {!isForkParent && !isForkChild && node.lastNote && (
                <span className="rounded bg-[var(--surface-alt)] px-1.5 py-0.5 font-mono-code text-[10px] text-[var(--text-muted)]">
                  {node.lastNote}
                </span>
              )}
            </div>
          </button>
        </motion.div>

        {children.length > 0 && (
          <div className="ml-4 mt-2 space-y-2 border-l-2 border-[var(--border)] pl-1 sm:ml-6">
            {children.map((child) => renderTreeBranch(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  const rootNodes = childrenMap.get(0) ?? [];

  /* State card helper for Tab 1 */
  const renderStateCard = (state: ProcState) => {
    const isActive = procState === state;
    const style = STATE_STYLES[state];
    return (
      <motion.div
        animate={{ scale: isActive ? 1.04 : 1 }}
        transition={{ type: "spring", stiffness: 320, damping: 24 }}
        className={`relative rounded-xl border-2 px-3 py-2.5 text-center transition ${
          isActive
            ? style.cardActive
            : "border-[var(--border)] bg-[var(--surface)] opacity-70"
        }`}
      >
        <div className="flex items-center justify-center gap-1.5">
          <span
            className={`h-2 w-2 rounded-full ${isActive ? `${style.dot} animate-pulse` : "bg-[var(--text-muted)]/40"}`}
          />
          <span className="font-mono-code text-xs font-bold text-[var(--text)]">
            {state}
          </span>
        </div>
        <div className="mt-1 text-[10px] font-medium text-[var(--text-muted)]">
          {style.subtitle[lang]}
        </div>
      </motion.div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Tabs */}
      <div
        role="tablist"
        aria-label={lang === "bn" ? "প্রসেস ভিজুয়ালাইজার ট্যাব" : "Process visualizer tabs"}
        className="flex flex-wrap items-center justify-between gap-2"
      >
        <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-1">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "state-machine"}
            onClick={() => setActiveTab("state-machine")}
            className={`flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              activeTab === "state-machine"
                ? "bg-[var(--surface)] text-emerald-700 shadow-sm dark:text-emerald-300"
                : "text-[var(--text-muted)] hover:text-[var(--text)]"
            }`}
          >
            <Activity className="h-3.5 w-3.5" />
            {lang === "bn" ? "Process State Machine" : "Process State Machine"}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "process-tree"}
            onClick={() => setActiveTab("process-tree")}
            className={`flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              activeTab === "process-tree"
                ? "bg-[var(--surface)] text-blue-700 shadow-sm dark:text-blue-300"
                : "text-[var(--text-muted)] hover:text-[var(--text)]"
            }`}
          >
            <GitFork className="h-3.5 w-3.5" />
            {lang === "bn" ? "fork() / exec() / wait() Tree" : "fork() / exec() / wait() Tree"}
          </button>
        </div>

        <button
          type="button"
          onClick={activeTab === "state-machine" ? resetStateMachine : resetTree}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text-muted)] transition hover:text-[var(--text)]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === "state-machine" ? (
          <motion.div
            key="tab-state-machine"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="space-y-4"
          >
            {/* State Diagram */}
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)]/50 p-4">
              {/* Main horizontal row */}
              <div className="grid grid-cols-2 items-center gap-2 sm:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr]">
                {renderStateCard("NEW")}
                <ArrowRight className="hidden h-4 w-4 justify-self-center text-[var(--text-muted)] sm:block" />
                {renderStateCard("READY")}
                <div className="hidden flex-col items-center justify-center text-[10px] text-[var(--text-muted)] sm:flex">
                  <ArrowRight className="h-3.5 w-3.5 text-emerald-500" />
                  <ArrowRight className="h-3.5 w-3.5 rotate-180 text-sky-500" />
                </div>
                {renderStateCard("RUNNING")}
                <ArrowRight className="hidden h-4 w-4 justify-self-center text-[var(--text-muted)] sm:block" />
                {renderStateCard("ZOMBIE")}
                <ArrowRight className="hidden h-4 w-4 justify-self-center text-[var(--text-muted)] sm:block" />
                <div className="col-span-2 sm:col-span-1">{renderStateCard("REAPED")}</div>
              </div>

              {/* BLOCKED branch lane aligned under READY ↔ RUNNING */}
              <div className="mt-3 flex flex-wrap items-center justify-center gap-3 sm:flex-nowrap">
                <div className="hidden items-center gap-1 text-[10px] font-semibold text-teal-600 dark:text-teal-400 sm:flex">
                  <ArrowUpLeft className="h-4 w-4" />
                  <span>I/O Complete (→ READY)</span>
                </div>
                <div className="w-full max-w-[200px]">
                  {renderStateCard("BLOCKED")}
                </div>
                <div className="hidden items-center gap-1 text-[10px] font-semibold text-amber-600 dark:text-amber-400 sm:flex">
                  <ArrowDown className="h-4 w-4 rotate-45" />
                  <span>I/O Wait (← RUNNING)</span>
                </div>
              </div>

              {/* State legend/order breadcrumb */}
              <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-[var(--border)] pt-3 text-[11px] text-[var(--text-muted)]">
                <span className="font-semibold">
                  {lang === "bn" ? "ট্রানজিশন হিস্ট্রি:" : "History:"}
                </span>
                {history.map((s, idx) => (
                  <React.Fragment key={`${s}-${idx}`}>
                    {idx > 0 && <span className="opacity-50">→</span>}
                    <span
                      className={`rounded border px-1.5 py-0.5 font-mono-code text-[10px] font-bold ${
                        idx === history.length - 1
                          ? STATE_STYLES[s].badge
                          : "border-[var(--border)] bg-[var(--surface)]"
                      }`}
                    >
                      {s}
                    </span>
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Transition Buttons */}
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {lang === "bn"
                  ? "পরবর্তী OS ট্রানজিশন বেছে নাও"
                  : "Trigger an OS Transition"}
              </div>
              <div className="flex flex-wrap gap-2">
                {TRANSITIONS.map((t) => {
                  const enabled = procState === t.from;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      disabled={!enabled}
                      onClick={() => handleTransition(t)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                        enabled
                          ? `${t.colorClass} cursor-pointer shadow-sm`
                          : "cursor-not-allowed border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)] opacity-45"
                      }`}
                    >
                      <span>{t.label}</span>
                      <span className="font-mono-code text-[10px] opacity-75">
                        ({t.from}→{t.to})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live PCB snapshot + Explanation */}
            <div className="grid gap-3 md:grid-cols-3">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 font-mono-code text-xs">
                <div className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase text-[var(--text-muted)]">
                  <Cpu className="h-3.5 w-3.5 text-emerald-500" />
                  Live PCB (PID 412)
                </div>
                <dl className="space-y-1.5 text-[11px]">
                  <div className="flex justify-between">
                    <dt className="text-[var(--text-muted)]">state</dt>
                    <dd className="font-bold text-[var(--text)]">{procState}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[var(--text-muted)]">time_slices</dt>
                    <dd className="font-bold text-[var(--text)]">{timeSlices}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[var(--text-muted)]">wait_queue</dt>
                    <dd className="font-bold text-[var(--text)]">{waitQueue}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[var(--text-muted)]">exit_code</dt>
                    <dd className="font-bold text-[var(--text)]">{exitCode}</dd>
                  </div>
                  <div className="flex justify-between border-t border-[var(--border)] pt-1">
                    <dt className="text-[var(--text-muted)]">pcb_slot</dt>
                    <dd
                      className={`font-bold ${
                        procState === "REAPED"
                          ? "text-violet-600 dark:text-violet-400"
                          : "text-emerald-600 dark:text-emerald-400"
                      }`}
                    >
                      {procState === "REAPED" ? "freed" : "allocated"}
                    </dd>
                  </div>
                </dl>
              </div>

              <motion.div
                key={`sm-exp-${transitionCount}`}
                initial={{ opacity: 0.65, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 md:col-span-2"
              >
                <div className="mb-1.5 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/40 bg-emerald-500/10 px-2 py-0.5 font-mono-code text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                    <Clock className="h-3 w-3" />
                    {lastTransition
                      ? `${lastTransition.label}: ${lastTransition.from} → ${lastTransition.to}`
                      : lang === "bn"
                        ? "প্রাথমিক অবস্থা: NEW"
                        : "Initial State: NEW"}
                  </span>
                  {procState === "REAPED" && (
                    <span className="text-[11px] font-semibold text-violet-600 dark:text-violet-400">
                      {lang === "bn"
                        ? "✓ পূর্ণ লাইফসাইকেল শেষ! Reset দিয়ে আবার চেষ্টা করো।"
                        : "✓ Full lifecycle complete! Click Reset to replay."}
                    </span>
                  )}
                </div>
                <p className="text-xs leading-relaxed text-[var(--text)] sm:text-sm">
                  <RichText text={smExplanation} />
                </p>
              </motion.div>
            </div>

            {/* Quick reference strip */}
            <div className="flex flex-wrap items-center gap-2 text-[11px] text-[var(--text-muted)]">
              <Info className="h-3.5 w-3.5 shrink-0" />
              <span>
                {lang === "bn"
                  ? "মনে রাখো: `BLOCKED` থেকে কখনো সরাসরি `RUNNING` হয় না—আগে `READY` Queue-তে ফিরতে হয়!"
                  : "Key rule: a process never jumps directly from `BLOCKED` to `RUNNING`—it returns to `READY` first!"}
              </span>
              <span className="ml-auto hidden font-mono-code text-[10px] sm:inline">
                {STATE_ORDER.length} states
              </span>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="tab-process-tree"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="space-y-4"
          >
            {/* Syscall Control Bar */}
            <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
              <span className="mr-1 rounded-lg bg-[var(--surface-alt)] px-2.5 py-1 font-mono-code text-[11px] font-bold text-[var(--text)]">
                {selectedNode ? `PID ${selectedNode.pid}` : "—"}
              </span>

              <button
                type="button"
                disabled={!canFork}
                onClick={handleFork}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                  canFork
                    ? "cursor-pointer border-blue-500/50 bg-blue-500/15 text-blue-700 hover:bg-blue-500/25 dark:text-blue-300"
                    : "cursor-not-allowed border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)] opacity-45"
                }`}
              >
                <GitFork className="h-3.5 w-3.5" />
                fork()
              </button>

              <button
                type="button"
                disabled={!canExec}
                onClick={handleExec}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                  canExec
                    ? "cursor-pointer border-amber-500/50 bg-amber-500/15 text-amber-700 hover:bg-amber-500/25 dark:text-amber-300"
                    : "cursor-not-allowed border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)] opacity-45"
                }`}
              >
                <Terminal className="h-3.5 w-3.5" />
                exec()
              </button>

              <div className="inline-flex items-center overflow-hidden rounded-lg border border-[var(--border)]">
                <button
                  type="button"
                  disabled={!canExit}
                  onClick={handleExit}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold transition ${
                    canExit
                      ? "cursor-pointer bg-rose-500/15 text-rose-700 hover:bg-rose-500/25 dark:text-rose-300"
                      : "cursor-not-allowed bg-[var(--surface-alt)] text-[var(--text-muted)] opacity-45"
                  }`}
                >
                  <LogOut className="h-3.5 w-3.5" />
                  exit({chosenExitCode})
                </button>
                <select
                  aria-label="Exit code"
                  value={chosenExitCode}
                  onChange={(e) => setChosenExitCode(Number(e.target.value))}
                  className="cursor-pointer border-l border-[var(--border)] bg-[var(--surface)] px-1.5 py-1.5 font-mono-code text-[11px] font-semibold text-[var(--text)] focus:outline-none"
                >
                  <option value={0}>0</option>
                  <option value={1}>1</option>
                  <option value={42}>42</option>
                </select>
              </div>

              <button
                type="button"
                disabled={!canWait}
                onClick={() => handleWait()}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                  canWait
                    ? "cursor-pointer border-emerald-500/50 bg-emerald-500/15 text-emerald-700 hover:bg-emerald-500/25 dark:text-emerald-300"
                    : "cursor-not-allowed border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)] opacity-45"
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                wait()
              </button>

              {selectedNode?.state === "ZOMBIE" && (
                <button
                  type="button"
                  onClick={() => handleWait(selectedNode.ppid)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-emerald-500/60 bg-emerald-500/10 px-2.5 py-1.5 text-[11px] font-bold text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-300"
                >
                  {lang === "bn"
                    ? `Parent PID ${selectedNode.ppid} দিয়ে wait()`
                    : `Call wait() from PID ${selectedNode.ppid}`}
                </button>
              )}

              <span className="ml-auto font-mono-code text-[11px] font-semibold text-[var(--text-muted)]">
                {nodes.length} / {MAX_ACTIVE_PROCS}
              </span>
            </div>

            {/* fork() Dual Return-Value Banner */}
            <AnimatePresence>
              {forkBanner && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="grid gap-2 rounded-xl border border-blue-500/40 bg-blue-500/5 p-3 sm:grid-cols-2"
                >
                  <div className="flex items-center justify-between rounded-lg border border-blue-500/30 bg-[var(--surface)] px-3 py-2 text-xs">
                    <span className="font-semibold text-[var(--text-muted)]">
                      {lang === "bn"
                        ? `Parent (PID ${forkBanner.parentPid}) রিটার্ন:`
                        : `Parent (PID ${forkBanner.parentPid}) gets:`}
                    </span>
                    <span className="font-mono-code font-bold text-blue-600 dark:text-blue-400">
                      rc = {forkBanner.childPid}
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-emerald-500/30 bg-[var(--surface)] px-3 py-2 text-xs">
                    <span className="font-semibold text-[var(--text-muted)]">
                      {lang === "bn"
                        ? `Child (PID ${forkBanner.childPid}) রিটার্ন:`
                        : `Child (PID ${forkBanner.childPid}) gets:`}
                    </span>
                    <span className="font-mono-code font-bold text-emerald-600 dark:text-emerald-400">
                      rc = 0
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Tree Canvas + Live PCB Table */}
            <div className="grid gap-4 lg:grid-cols-5">
              {/* Visual Process Tree */}
              <div className="overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)]/50 p-4 lg:col-span-3">
                <div className="mb-3 flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    <Layers className="h-3.5 w-3.5" />
                    {lang === "bn"
                      ? "প্রসেস ট্রি (সিলেক্ট করতে ক্লিক করো)"
                      : "Process Tree (Click to select)"}
                  </span>
                  {nodes.length >= MAX_ACTIVE_PROCS && (
                    <span className="rounded bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold text-amber-700 dark:text-amber-300">
                      {lang === "bn" ? "সর্বোচ্চ ৮টি প্রসেস" : "Max 8 active"}
                    </span>
                  )}
                </div>
                <div className="space-y-2">
                  {rootNodes.map((root) => renderTreeBranch(root, 0))}
                </div>
              </div>

              {/* Live PCB Table */}
              <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] lg:col-span-2">
                <div className="border-b border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  {lang === "bn" ? "লাইভ PCB টেবিল" : "Live PCB Table"}
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left font-mono-code text-[11px]">
                    <thead>
                      <tr className="border-b border-[var(--border)] text-[10px] text-[var(--text-muted)]">
                        <th className="px-2.5 py-2">PID</th>
                        <th className="px-2 py-2">PPID</th>
                        <th className="px-2 py-2">State</th>
                        <th className="px-2 py-2">Image</th>
                        <th className="px-2.5 py-2 text-right">Exit</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border)]/60">
                      {nodes.map((n) => (
                        <tr
                          key={n.pid}
                          onClick={() => setSelectedPid(n.pid)}
                          className={`cursor-pointer transition ${
                            n.pid === selectedNode?.pid
                              ? "bg-emerald-500/10"
                              : "hover:bg-[var(--surface-alt)]/60"
                          }`}
                        >
                          <td className="px-2.5 py-1.5 font-bold">{n.pid}</td>
                          <td className="px-2 py-1.5 text-[var(--text-muted)]">{n.ppid}</td>
                          <td className="px-2 py-1.5">
                            <span
                              className={`font-bold ${
                                n.state === "RUNNING"
                                  ? "text-emerald-600 dark:text-emerald-400"
                                  : n.state === "READY"
                                    ? "text-blue-600 dark:text-blue-400"
                                    : "text-rose-600 dark:text-rose-400"
                              }`}
                            >
                              {n.state}
                            </span>
                          </td>
                          <td className="max-w-[110px] truncate px-2 py-1.5 text-[var(--text-muted)]">
                            {n.image}
                          </td>
                          <td className="px-2.5 py-1.5 text-right">
                            {n.exitCode !== null ? n.exitCode : "—"}
                          </td>
                        </tr>
                      ))}
                      {reapedNodes.map((r) => (
                        <tr
                          key={`reaped-${r.pid}`}
                          className="bg-[var(--surface-alt)]/30 text-[var(--text-muted)] opacity-60"
                        >
                          <td className="px-2.5 py-1.5 line-through">{r.pid}</td>
                          <td className="px-2 py-1.5">{r.ppid}</td>
                          <td className="px-2 py-1.5 font-bold text-violet-600 dark:text-violet-400">
                            REAPED
                          </td>
                          <td className="max-w-[110px] truncate px-2 py-1.5">{r.image}</td>
                          <td className="px-2.5 py-1.5 text-right">{r.exitCode ?? 0}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Live Explanation */}
            <p className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-xs leading-relaxed sm:text-sm">
              <RichText text={treeLog[lang]} />
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
