"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Crown,
  Server,
  Vote,
  WifiOff,
  Wifi,
  PlusCircle,
  Zap,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  GitCommitHorizontal,
  Power,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

type NodeRole = "LEADER" | "FOLLOWER" | "CANDIDATE";
type PartitionGroup = "A" | "B";

interface LogEntry {
  index: number;
  term: number;
  command: string;
}

interface RaftNode {
  id: string;
  role: NodeRole;
  term: number;
  commitIndex: number;
  log: LogEntry[];
  partition: PartitionGroup;
  isDead: boolean;
  votedFor: string | null;
  lastTruncatedCount: number;
}

type InvariantTag =
  | "MAJORITY QUORUM"
  | "ELECTION SAFETY"
  | "LOG MATCHING"
  | "SPLIT-BRAIN GUARD";

interface ClusterEvent {
  id: number;
  tag: InvariantTag;
  severity: "info" | "success" | "warning" | "danger";
  message: { bn: string; en: string };
}

const SAMPLE_COMMANDS = [
  "SET x=1",
  "SET y=2",
  "SET z=3",
  "SET k=7",
  "SET a=4",
  "SET b=9",
  "SET m=5",
  "SET p=8",
  "SET q=6",
  "SET r=2",
];

function createInitialNodes(): RaftNode[] {
  const initialEntry: LogEntry = { index: 1, term: 1, command: "SET x=1" };
  return [1, 2, 3, 4, 5].map((num) => ({
    id: `N${num}`,
    role: num === 1 ? "LEADER" : "FOLLOWER",
    term: 1,
    commitIndex: 1,
    log: [initialEntry],
    partition: "A",
    isDead: false,
    votedFor: num === 1 ? "N1" : null,
    lastTruncatedCount: 0,
  }));
}

function createInitialEvents(): ClusterEvent[] {
  return [
    {
      id: 1,
      tag: "MAJORITY QUORUM",
      severity: "success",
      message: {
        bn: "ক্লাস্টার শুরু হয়েছে (Term 1): N1 হলো LEADER। প্রাথমিক এন্ট্রি [t1:SET x=1] ৫/৫ নোডে রেপ্লিকেট ও কমিট হয়েছে (Quorum >= 3/5)।",
        en: "Cluster initialized (Term 1): N1 is LEADER. Initial entry [t1:SET x=1] is replicated and committed across 5/5 nodes (Quorum >= 3/5).",
      },
    },
  ];
}

export function RaftConsensusViz() {
  const { lang } = useApp();
  const [nodes, setNodes] = useState<RaftNode[]>(createInitialNodes);
  const [isPartitioned, setIsPartitioned] = useState<boolean>(false);
  const [isElecting, setIsElecting] = useState<boolean>(false);
  const [cmdCounter, setCmdCounter] = useState<number>(1);
  const [writeTarget, setWriteTarget] = useState<"majority" | "minority">("majority");
  const [splitBrainBanner, setSplitBrainBanner] = useState<{
    command: string;
    leaderId: string;
    acks: number;
  } | null>(null);
  const [events, setEvents] = useState<ClusterEvent[]>(createInitialEvents);

  const eventIdRef = useRef<number>(2);
  const electionTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (electionTimerRef.current !== null) {
        window.clearTimeout(electionTimerRef.current);
      }
    };
  }, []);

  const pushEvent = (
    tag: InvariantTag,
    severity: ClusterEvent["severity"],
    message: { bn: string; en: string }
  ) => {
    const nextId = eventIdRef.current++;
    setEvents((prev) => [{ id: nextId, tag, severity, message }, ...prev].slice(0, 12));
  };

  const highestTerm = useMemo(
    () => nodes.reduce((max, n) => Math.max(max, n.term), 1),
    [nodes]
  );

  const highestCommitIndex = useMemo(
    () => nodes.reduce((max, n) => Math.max(max, n.commitIndex), 0),
    [nodes]
  );

  const minorityNodes = useMemo(
    () => (isPartitioned ? nodes.filter((n) => n.partition === "A") : []),
    [nodes, isPartitioned]
  );

  const majorityNodes = useMemo(
    () => (isPartitioned ? nodes.filter((n) => n.partition === "B") : nodes),
    [nodes, isPartitioned]
  );

  const minorityLeader = useMemo(
    () =>
      isPartitioned
        ? nodes.find((n) => n.partition === "A" && n.role === "LEADER" && !n.isDead) ?? null
        : null,
    [nodes, isPartitioned]
  );

  const majorityLeader = useMemo(
    () =>
      nodes.find(
        (n) => (!isPartitioned || n.partition === "B") && n.role === "LEADER" && !n.isDead
      ) ?? null,
    [nodes, isPartitioned]
  );

  const activeLeader = useMemo(() => {
    if (!isPartitioned) return majorityLeader;
    if (majorityLeader && minorityLeader) {
      return writeTarget === "minority" ? minorityLeader : majorityLeader;
    }
    return majorityLeader ?? minorityLeader;
  }, [isPartitioned, majorityLeader, minorityLeader, writeTarget]);

  const handleClientWrite = () => {
    if (isElecting) return;

    const leader = activeLeader;
    if (!leader) {
      pushEvent("ELECTION SAFETY", "warning", {
        bn: "কোনো সক্রিয় LEADER নেই! প্রথমে Trigger Election Timeout চেপে নতুন লিডার নির্বাচন করুন।",
        en: "No active LEADER available! Click Trigger Election Timeout to elect a leader first.",
      });
      return;
    }

    const command = SAMPLE_COMMANDS[cmdCounter % SAMPLE_COMMANDS.length];
    setCmdCounter((c) => c + 1);

    const reachablePeers = nodes.filter(
      (n) => !n.isDead && (!isPartitioned || n.partition === leader.partition)
    );
    const reachableIds = new Set(reachablePeers.map((n) => n.id));
    const ackCount = reachablePeers.length;
    const hasQuorum = ackCount >= 3;
    const nextIndex = leader.log.length + 1;
    const newEntry: LogEntry = {
      index: nextIndex,
      term: leader.term,
      command,
    };

    const updatedLeaderLog = [...leader.log, newEntry];
    const nextCommitIndex = hasQuorum
      ? Math.max(leader.commitIndex, nextIndex)
      : leader.commitIndex;

    setNodes((prev) =>
      prev.map((n) => {
        if (!reachableIds.has(n.id)) return { ...n, lastTruncatedCount: 0 };
        return {
          ...n,
          term: Math.max(n.term, leader.term),
          log: [...updatedLeaderLog],
          commitIndex: nextCommitIndex,
          lastTruncatedCount: 0,
        };
      })
    );

    if (hasQuorum) {
      setSplitBrainBanner(null);
      pushEvent("MAJORITY QUORUM", "success", {
        bn: `Client Write [t${leader.term}:${command}] লিডার ${leader.id}-এ অ্যাপেন্ড হয়ে ${ackCount}/5 নোডে রেপ্লিকেট হয়েছে (>= 3/5 Quorum) → COMMITTED (commitIndex=${nextCommitIndex})!`,
        en: `Client Write [t${leader.term}:${command}] appended on Leader ${leader.id} and replicated to ${ackCount}/5 nodes (>= 3/5 Quorum) → COMMITTED (commitIndex=${nextCommitIndex})!`,
      });
    } else {
      setSplitBrainBanner({
        command: `t${leader.term}:${command}`,
        leaderId: leader.id,
        acks: ackCount,
      });
      pushEvent("SPLIT-BRAIN GUARD", "danger", {
        bn: `UNCOMMITTED — Split-Brain Prevented! বিচ্ছিন্ন লিডার ${leader.id} মাত্র ${ackCount}/5 নোডে [t${leader.term}:${command}] লিখতে পেরেছে। Quorum (>= 3/5) না পাওয়ায় commitIndex এগোয়নি!`,
        en: `UNCOMMITTED — Split-Brain Prevented! Isolated leader ${leader.id} replicated [t${leader.term}:${command}] to only ${ackCount}/5 nodes. Without majority quorum (>= 3/5), commitIndex stays frozen!`,
      });
    }
  };

  const handlePartitionLeader = () => {
    if (isElecting || isPartitioned) return;

    const currentLeader = nodes.find((n) => n.role === "LEADER" && !n.isDead) ?? nodes[0];

    // If N1 is leader, strictly isolate [N1, N2] vs [N3, N4, N5] as specified;
    // otherwise isolate [currentLeader, one neighbor] (2/5) vs remaining 3 nodes (3/5).
    let minoritySet: Set<string>;
    if (currentLeader.id === "N1") {
      minoritySet = new Set(["N1", "N2"]);
    } else {
      const partner = nodes.find((n) => n.id !== currentLeader.id && !n.isDead) ?? nodes[0];
      minoritySet = new Set([currentLeader.id, partner.id]);
    }

    const minorityList = nodes.filter((n) => minoritySet.has(n.id)).map((n) => n.id);
    const majorityList = nodes.filter((n) => !minoritySet.has(n.id)).map((n) => n.id);

    setIsPartitioned(true);
    setWriteTarget("minority");
    setSplitBrainBanner(null);
    setNodes((prev) =>
      prev.map((n) => ({
        ...n,
        partition: minoritySet.has(n.id) ? "A" : "B",
        lastTruncatedCount: 0,
      }))
    );

    pushEvent("SPLIT-BRAIN GUARD", "warning", {
      bn: `নেটওয়ার্ক পার্টেশন! লিডার ${currentLeader.id} সংখ্যালঘু অংশে [${minorityList.join(", ")}] (2/5) বিচ্ছিন্ন হয়ে পড়েছে। সংখ্যাগরিষ্ঠ অংশ [${majorityList.join(", ")}] (3/5) এখন লিডারহীন।`,
      en: `Network Partition! Leader ${currentLeader.id} is isolated in minority [${minorityList.join(", ")}] (2/5). Majority side [${majorityList.join(", ")}] (3/5) lost leader heartbeats.`,
    });
  };

  const handleTriggerElection = () => {
    if (isElecting) return;

    const targetPool = isPartitioned
      ? nodes.filter((n) => n.partition === "B" && !n.isDead)
      : nodes.filter((n) => !n.isDead);

    if (targetPool.length < 3) {
      pushEvent("ELECTION SAFETY", "danger", {
        bn: `নির্বাচন ব্যর্থ: সক্রিয় নোড মাত্র ${targetPool.length}/5। Raft-এ নতুন লিডার হতে ন্যূনতম 3/5 (Majority) ভোট প্রয়োজন!`,
        en: `Election failed: only ${targetPool.length}/5 live nodes reachable. Raft requires strict majority (>= 3/5 votes) to elect a leader!`,
      });
      return;
    }

    // Prefer a follower in the target pool with the most up-to-date log (Raft Log Up-to-Date check)
    const sortedCandidates = [...targetPool].sort((a, b) => {
      const aLastTerm = a.log[a.log.length - 1]?.term ?? 0;
      const bLastTerm = b.log[b.log.length - 1]?.term ?? 0;
      if (bLastTerm !== aLastTerm) return bLastTerm - aLastTerm;
      if (b.log.length !== a.log.length) return b.log.length - a.log.length;
      if (a.role === "LEADER" && b.role !== "LEADER") return 1;
      if (b.role === "LEADER" && a.role !== "LEADER") return -1;
      return a.id.localeCompare(b.id);
    });

    const candidate = sortedCandidates[0];
    const nextTerm = highestTerm + 1;
    const voterIds = new Set(targetPool.map((n) => n.id));
    const votes = targetPool.length;

    setIsElecting(true);
    setNodes((prev) =>
      prev.map((n) => {
        if (!voterIds.has(n.id)) return n;
        return {
          ...n,
          role: n.id === candidate.id ? "CANDIDATE" : "FOLLOWER",
          term: nextTerm,
          votedFor: candidate.id,
          lastTruncatedCount: 0,
        };
      })
    );

    pushEvent("ELECTION SAFETY", "info", {
      bn: `Election Timeout! ${candidate.id} এখন CANDIDATE (Term ${nextTerm}) — [${targetPool.map((n) => n.id).join(", ")}]-এর কাছে RequestVote RPC পাঠাচ্ছে...`,
      en: `Election Timeout! ${candidate.id} becomes CANDIDATE (Term ${nextTerm}) — sending RequestVote RPCs to [${targetPool.map((n) => n.id).join(", ")}]...`,
    });

    electionTimerRef.current = window.setTimeout(() => {
      setNodes((prev) =>
        prev.map((n) => {
          if (!voterIds.has(n.id)) return n;
          return {
            ...n,
            role: n.id === candidate.id ? "LEADER" : "FOLLOWER",
            term: nextTerm,
            votedFor: candidate.id,
          };
        })
      );
      setIsElecting(false);
      setWriteTarget("majority");
      electionTimerRef.current = null;

      pushEvent("ELECTION SAFETY", "success", {
        bn: `${candidate.id} মোট ${votes}/5 ভোট পেয়ে Term ${nextTerm}-এর নতুন LEADER নির্বাচিত হয়েছে! প্রতি Term-এ সর্বোচ্চ ১ জন লিডারই সম্ভব (Election Safety)।`,
        en: `${candidate.id} won ${votes}/5 votes and became the new LEADER for Term ${nextTerm}! At most one leader can be elected per term (Election Safety).`,
      });
    }, 550);
  };

  const handleHealPartition = () => {
    if (isElecting) return;

    const anyDead = nodes.some((n) => n.isDead);
    if (!isPartitioned && !anyDead) {
      pushEvent("LOG MATCHING", "info", {
        bn: "সব ৫টি নোড ইতোমধ্যেই সংযুক্ত ও সুস্থ রয়েছে।",
        en: "All 5 nodes are already connected and healthy.",
      });
      return;
    }

    // Determine authoritative leader: highest term leader (preferring majority side)
    const leaders = nodes.filter((n) => n.role === "LEADER" && !n.isDead);
    const authoritative =
      leaders.sort((a, b) => {
        if (b.term !== a.term) return b.term - a.term;
        if (b.commitIndex !== a.commitIndex) return b.commitIndex - a.commitIndex;
        return b.log.length - a.log.length;
      })[0] ??
      [...nodes].sort((a, b) => b.term - a.term || b.commitIndex - a.commitIndex)[0];

    const authLog = [...authoritative.log];
    const authTerm = authoritative.term;
    const authCommit =
      leaders.length === 1 && authoritative.log.length > authoritative.commitIndex
        ? authoritative.log.length
        : authoritative.commitIndex;

    let steppedDownLeader: string | null = null;
    let totalTruncated = 0;

    const nextNodes: RaftNode[] = nodes.map((n) => {
      const wasOldLeader = n.id !== authoritative.id && n.role === "LEADER";
      if (wasOldLeader) steppedDownLeader = n.id;

      // Count uncommitted divergent entries in minority node that must be truncated
      let truncated = 0;
      for (const entry of n.log) {
        const matching = authLog.find(
          (a) => a.index === entry.index && a.term === entry.term && a.command === entry.command
        );
        if (!matching) truncated += 1;
      }
      totalTruncated += truncated;

      return {
        ...n,
        role: n.id === authoritative.id ? "LEADER" : "FOLLOWER",
        term: authTerm,
        commitIndex: authCommit,
        log: [...authLog],
        partition: "A",
        isDead: false,
        votedFor: authoritative.id,
        lastTruncatedCount: truncated,
      };
    });

    setNodes(nextNodes);
    setIsPartitioned(false);
    setSplitBrainBanner(null);

    if (steppedDownLeader && totalTruncated > 0) {
      pushEvent("LOG MATCHING", "success", {
        bn: `পার্টেশন সেরেছে! পুরোনো লিডার ${steppedDownLeader} উচ্চতর Term ${authTerm} (${authoritative.id}) দেখে FOLLOWER হয়ে গেছে এবং ${totalTruncated}টি অকমিটেড মাইনরিটি এন্ট্রি ট্রাঙ্কেট (মুছে) করে লিডারের লগের সাথে মিলে গেছে!`,
        en: `Partition healed! Stale leader ${steppedDownLeader} saw higher Term ${authTerm} from ${authoritative.id}, stepped down to FOLLOWER, and truncated ${totalTruncated} uncommitted minority log entries to match the leader!`,
      });
    } else if (steppedDownLeader) {
      pushEvent("LOG MATCHING", "success", {
        bn: `পার্টেশন সেরেছে! পুরোনো লিডার ${steppedDownLeader} উচ্চতর Term ${authTerm} দেখে FOLLOWER হয়ে গেছে এবং ${authoritative.id}-এর AppendEntries থেকে লগ সিঙ্ক করেছে।`,
        en: `Partition healed! Old leader ${steppedDownLeader} observed higher Term ${authTerm}, stepped down to FOLLOWER, and synced logs from ${authoritative.id}.`,
      });
    } else if (authCommit > authoritative.commitIndex) {
      pushEvent("MAJORITY QUORUM", "success", {
        bn: `পার্টেশন সেরেছে! লিডার ${authoritative.id} পুনরায় ৫/৫ কোরাম ফিরে পেয়েছে এবং অপেক্ষমান এন্ট্রিগুলো সব নোডে রেপ্লিকেট করে commitIndex=${authCommit} কমিট করেছে!`,
        en: `Partition healed! Leader ${authoritative.id} regained 5/5 quorum, replicated pending entries to all nodes, and advanced commitIndex=${authCommit}!`,
      });
    } else {
      pushEvent("LOG MATCHING", "success", {
        bn: `নেটওয়ার্ক পুনরুদ্ধার হয়েছে! সব ৫টি নোড এখন লিডার ${authoritative.id} (Term ${authTerm}, commitIndex=${authCommit})-এর সাথে সিঙ্ক অবস্থায় আছে।`,
        en: `Network healed! All 5 nodes are back online and synchronized with Leader ${authoritative.id} (Term ${authTerm}, commitIndex=${authCommit}).`,
      });
    }
  };

  const handleToggleNodeCrash = (nodeId: string) => {
    if (isElecting) return;

    setNodes((prev) =>
      prev.map((n) => {
        if (n.id !== nodeId) return n;
        const nextDead = !n.isDead;
        return {
          ...n,
          isDead: nextDead,
          role: nextDead ? "FOLLOWER" : n.role,
          lastTruncatedCount: 0,
        };
      })
    );

    const target = nodes.find((n) => n.id === nodeId);
    if (!target) return;
    if (!target.isDead) {
      pushEvent("MAJORITY QUORUM", "warning", {
        bn: `${nodeId} ক্র্যাশ করেছে (DEAD)। ক্লাস্টার চালিয়ে যেতে এখনো >= 3/5 সুস্থ নোড প্রয়োজন।`,
        en: `${nodeId} crashed (DEAD). The cluster still needs >= 3/5 healthy nodes to maintain quorum.`,
      });
    } else {
      pushEvent("LOG MATCHING", "info", {
        bn: `${nodeId} পুনরায় চালু হয়েছে (FOLLOWER)। পরবর্তী AppendEntries-এ এটি লিডারের সাথে সিঙ্ক হবে।`,
        en: `${nodeId} restarted (FOLLOWER). It will catch up on the next AppendEntries RPC.`,
      });
    }
  };

  const handleReset = () => {
    if (electionTimerRef.current !== null) {
      window.clearTimeout(electionTimerRef.current);
      electionTimerRef.current = null;
    }
    setIsElecting(false);
    setIsPartitioned(false);
    setCmdCounter(1);
    setWriteTarget("majority");
    setSplitBrainBanner(null);
    setNodes(createInitialNodes());
    setEvents(createInitialEvents());
  };

  const renderNodeCard = (node: RaftNode) => {
    const isIsolatedMinority = isPartitioned && node.partition === "A";
    const isLeader = node.role === "LEADER" && !node.isDead;
    const isCandidate = node.role === "CANDIDATE" && !node.isDead;

    const borderClass = node.isDead
      ? "border-rose-500/50 bg-rose-500/5 opacity-80"
      : isIsolatedMinority
        ? "border-amber-500/60 bg-amber-500/5"
        : isLeader
          ? "border-emerald-500 bg-emerald-500/10 ring-1 ring-emerald-500/35 shadow-sm"
          : isCandidate
            ? "border-violet-500 bg-violet-500/10 ring-1 ring-violet-500/35"
            : "border-[var(--border)] bg-[var(--surface)]";

    const roleBadge = node.isDead
      ? {
          label: "DEAD",
          cls: "border-rose-500/45 bg-rose-500/15 text-rose-700 dark:text-rose-300",
          icon: <WifiOff className="h-3 w-3 shrink-0" />,
        }
      : isLeader
        ? {
            label: isIsolatedMinority ? "LEADER (STALE)" : "LEADER",
            cls: isIsolatedMinority
              ? "border-amber-500/50 bg-amber-500/20 text-amber-700 dark:text-amber-300"
              : "border-emerald-500/50 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
            icon: <Crown className="h-3 w-3 shrink-0" />,
          }
        : isCandidate
          ? {
              label: "CANDIDATE",
              cls: "border-violet-500/50 bg-violet-500/15 text-violet-700 dark:text-violet-300",
              icon: <Vote className="h-3 w-3 shrink-0" />,
            }
          : {
              label: "FOLLOWER",
              cls: "border-blue-500/40 bg-blue-500/15 text-blue-700 dark:text-blue-300",
              icon: <Server className="h-3 w-3 shrink-0" />,
            };

    return (
      <motion.div
        key={node.id}
        layout
        className={`flex min-w-0 flex-col rounded-xl border p-3 transition ${borderClass}`}
      >
        {/* Node header */}
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <div className="flex items-center gap-1.5">
            <span className="font-mono-code text-sm font-extrabold text-[var(--text)]">
              {node.id}
            </span>
            {isIsolatedMinority && !node.isDead && (
              <span className="rounded border border-rose-500/45 bg-rose-500/15 px-1.5 py-0.5 font-mono-code text-[9px] font-bold text-rose-700 dark:text-rose-300">
                PARTITIONED
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() => handleToggleNodeCrash(node.id)}
            disabled={isElecting}
            title={
              node.isDead
                ? lang === "bn"
                  ? "নোড চালু করুন"
                  : "Revive node"
                : lang === "bn"
                  ? "নোড ক্র্যাশ করুন"
                  : "Crash node"
            }
            className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)] transition hover:border-rose-500/60 hover:text-rose-600 dark:hover:text-rose-300 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Power className="h-3 w-3" />
          </button>
        </div>

        {/* Role badge */}
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          <span
            className={`inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 font-mono-code text-[10px] font-bold ${roleBadge.cls}`}
          >
            {roleBadge.icon}
            <span>{roleBadge.label}</span>
          </span>
        </div>

        {/* Term & Commit Index */}
        <div className="mt-2.5 grid grid-cols-2 gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-2 font-mono-code text-[10px]">
          <div className="min-w-0">
            <div className="text-[var(--text-muted)]">Term</div>
            <div className="font-extrabold text-[var(--text)]">T{node.term}</div>
          </div>
          <div className="min-w-0">
            <div className="text-[var(--text-muted)]">Commit</div>
            <div className="font-extrabold text-emerald-700 dark:text-emerald-300">
              #{node.commitIndex}
            </div>
          </div>
        </div>

        {/* Replicated Log Strip */}
        <div className="mt-2.5 flex-1">
          <div className="mb-1 flex items-center justify-between gap-1 text-[10px] font-bold text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1">
              <GitCommitHorizontal className="h-3 w-3" />
              {lang === "bn" ? "রেপ্লিকেটেড লগ" : "Replicated Log"}
            </span>
            {node.lastTruncatedCount > 0 && (
              <span className="rounded bg-rose-500/15 px-1 py-0.5 font-mono-code text-[9px] font-bold text-rose-700 dark:text-rose-300">
                -{node.lastTruncatedCount} {lang === "bn" ? "মুছেছে" : "truncated"}
              </span>
            )}
          </div>
          <div className="flex flex-wrap gap-1">
            {node.log.map((entry) => {
              const isCommitted = entry.index <= node.commitIndex;
              return (
                <motion.span
                  key={`${node.id}-${entry.index}-${entry.term}-${entry.command}`}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`inline-block max-w-full whitespace-normal break-words rounded border px-1.5 py-0.5 font-mono-code text-[10px] font-semibold ${
                    isCommitted
                      ? "border-emerald-500/45 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                      : "border-dashed border-amber-500/70 bg-amber-500/15 text-amber-700 dark:text-amber-300"
                  }`}
                >
                  [t{entry.term}:{entry.command}]
                </motion.span>
              );
            })}
          </div>
        </div>
      </motion.div>
    );
  };

  const liveCount = nodes.filter((n) => !n.isDead).length;

  return (
    <div className="space-y-4">
      {/* Cluster Status Strip */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <div className="min-w-0 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
          <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
            {lang === "bn" ? "বর্তমান Term" : "Cluster Term"}
          </div>
          <div className="mt-0.5 font-mono-code text-base font-extrabold text-[var(--text)]">
            Term {highestTerm}
          </div>
        </div>
        <div className="min-w-0 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
          <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
            {lang === "bn" ? "কমিট ইনডেক্স" : "Commit Index"}
          </div>
          <div className="mt-0.5 font-mono-code text-base font-extrabold text-emerald-700 dark:text-emerald-300">
            #{highestCommitIndex}
          </div>
        </div>
        <div className="min-w-0 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
          <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
            {lang === "bn" ? "কোরাম নিয়ম" : "Quorum Rule"}
          </div>
          <div className="mt-0.5 font-mono-code text-base font-extrabold text-blue-700 dark:text-blue-300">
            ≥ 3 / 5
          </div>
        </div>
        <div className="min-w-0 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
          <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
            {lang === "bn" ? "নেটওয়ার্ক অবস্থা" : "Network State"}
          </div>
          <div className="mt-0.5 flex items-center gap-1.5 font-mono-code text-xs font-extrabold">
            {isPartitioned ? (
              <span className="text-rose-700 dark:text-rose-300">
                {lang === "bn" ? "বিভক্ত (2 vs 3)" : "SPLIT (2 vs 3)"}
              </span>
            ) : (
              <span className="text-emerald-700 dark:text-emerald-300">
                {lang === "bn" ? `সুস্থ (${liveCount}/5)` : `HEALTHY (${liveCount}/5)`}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Interactive Control Bar */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleClientWrite}
            disabled={isElecting}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-emerald-600 bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <PlusCircle className="h-3.5 w-3.5 shrink-0" />
            <span>
              {lang === "bn"
                ? "Client Write (এন্ট্রি যোগ)"
                : "Client Write (Append Entry)"}
            </span>
          </button>

          <button
            type="button"
            onClick={handlePartitionLeader}
            disabled={isElecting || isPartitioned}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-rose-500/50 bg-rose-500/15 px-3 py-1.5 text-xs font-bold text-rose-700 transition hover:bg-rose-500/25 dark:text-rose-300 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <WifiOff className="h-3.5 w-3.5 shrink-0" />
            <span>
              {lang === "bn"
                ? "লিডার পার্টেশন (2 vs 3)"
                : "Kill / Partition Leader"}
            </span>
          </button>

          <button
            type="button"
            onClick={handleTriggerElection}
            disabled={isElecting}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-violet-500/50 bg-violet-500/15 px-3 py-1.5 text-xs font-bold text-violet-700 transition hover:bg-violet-500/25 dark:text-violet-300 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Zap className="h-3.5 w-3.5 shrink-0" />
            <span>
              {isElecting
                ? lang === "bn"
                  ? "নির্বাচন চলছে..."
                  : "Electing..."
                : lang === "bn"
                  ? "ইলেকশন টাইমআউট"
                  : "Trigger Election Timeout"}
            </span>
          </button>

          <button
            type="button"
            onClick={handleHealPartition}
            disabled={isElecting || (!isPartitioned && liveCount === 5)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-blue-500/50 bg-blue-500/15 px-3 py-1.5 text-xs font-bold text-blue-700 transition hover:bg-blue-500/25 dark:text-blue-300 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Wifi className="h-3.5 w-3.5 shrink-0" />
            <span>{lang === "bn" ? "পার্টেশন সারাও" : "Heal Partition"}</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="ml-auto inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1.5 text-xs font-bold text-[var(--text)] transition hover:border-emerald-500/60"
          >
            <RotateCcw className="h-3.5 w-3.5 shrink-0" />
            <span>{lang === "bn" ? "রিসেট" : "Reset"}</span>
          </button>
        </div>

        {/* Optional target switcher when BOTH stale minority leader and new majority leader exist */}
        {isPartitioned && minorityLeader && majorityLeader && (
          <div className="mt-2.5 flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-2.5 text-[11px]">
            <span className="font-bold text-[var(--text-muted)]">
              {lang === "bn" ? "ক্লায়েন্ট রাইট পাঠাও:" : "Send Client Write to:"}
            </span>
            <button
              type="button"
              onClick={() => setWriteTarget("majority")}
              className={`cursor-pointer rounded-md border px-2 py-1 font-mono-code text-[11px] font-bold transition ${
                writeTarget === "majority"
                  ? "border-emerald-600 bg-emerald-600 text-white"
                  : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text)]"
              }`}
            >
              {lang === "bn"
                ? `নতুন সংখ্যাগরিষ্ঠ লিডার (${majorityLeader.id}, 3/5)`
                : `New Majority Leader (${majorityLeader.id}, 3/5)`}
            </button>
            <button
              type="button"
              onClick={() => setWriteTarget("minority")}
              className={`cursor-pointer rounded-md border px-2 py-1 font-mono-code text-[11px] font-bold transition ${
                writeTarget === "minority"
                  ? "border-amber-600 bg-amber-600 text-white"
                  : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text)]"
              }`}
            >
              {lang === "bn"
                ? `পুরোনো বিচ্ছিন্ন লিডার (${minorityLeader.id}, 2/5)`
                : `Stale Minority Leader (${minorityLeader.id}, 2/5)`}
            </button>
          </div>
        )}
      </div>

      {/* Split-Brain Prevented Banner */}
      {splitBrainBanner && (
        <motion.div
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-start gap-3 rounded-xl border border-amber-500/60 bg-amber-500/15 p-3.5"
        >
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
          <div className="min-w-0">
            <div className="font-mono-code text-xs font-extrabold text-amber-800 dark:text-amber-300">
              {lang === "bn"
                ? "UNCOMMITTED — Split-Brain Prevented! (কোরাম নেই)"
                : "UNCOMMITTED — Split-Brain Prevented!"}
            </div>
            <p className="mt-1 whitespace-normal break-words text-xs leading-relaxed text-[var(--text)]">
              {lang === "bn"
                ? `বিচ্ছিন্ন লিডার ${splitBrainBanner.leaderId} তার এন্ট্রি [${splitBrainBanner.command}] মাত্র ${splitBrainBanner.acks}/5 নোডে রেপ্লিকেট করতে পেরেছে। সংখ্যাগরিষ্ঠ কোরাম (≥ 3/5) না থাকায় এটি কমিট হবে না এবং পার্টেশন সারলে রোলব্যাক হবে।`
                : `Partitioned leader ${splitBrainBanner.leaderId} only replicated [${splitBrainBanner.command}] to ${splitBrainBanner.acks}/5 nodes. Without a strict majority quorum (≥ 3/5), the entry stays uncommitted and will be truncated once the partition heals.`}
            </p>
          </div>
        </motion.div>
      )}

      {/* 5-Node Cluster Topology */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-alt)]/50 p-3.5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <span className="font-bold uppercase tracking-wider text-[var(--text)]">
            {lang === "bn"
              ? "৫-নোড Raft ক্লাস্টার (N1–N5)"
              : "5-Node Raft Cluster (N1–N5)"}
          </span>
          <div className="flex flex-wrap items-center gap-2 font-mono-code text-[10px]">
            <span className="inline-flex items-center gap-1 rounded border border-emerald-500/45 bg-emerald-500/15 px-1.5 py-0.5 font-bold text-emerald-700 dark:text-emerald-300">
              ● {lang === "bn" ? "কমিটেড এন্ট্রি" : "Committed"}
            </span>
            <span className="inline-flex items-center gap-1 rounded border border-dashed border-amber-500/70 bg-amber-500/15 px-1.5 py-0.5 font-bold text-amber-700 dark:text-amber-300">
              ○ {lang === "bn" ? "অকমিটেড (ঝুঁকিপূর্ণ)" : "Uncommitted"}
            </span>
          </div>
        </div>

        {isPartitioned ? (
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
            {/* Minority Partition */}
            <div className="min-w-0 rounded-xl border border-dashed border-rose-500/60 bg-rose-500/5 p-3 lg:col-span-5">
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-1.5">
                <span className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-extrabold text-rose-700 dark:text-rose-300">
                  <WifiOff className="h-3.5 w-3.5" />
                  {lang === "bn"
                    ? "সংখ্যালঘু পার্টেশন (2/5 — কোরাম অসম্ভব)"
                    : "Minority Partition (2/5 — No Quorum)"}
                </span>
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {minorityNodes.map(renderNodeCard)}
              </div>
            </div>

            {/* Majority Partition */}
            <div className="min-w-0 rounded-xl border border-dashed border-emerald-500/60 bg-emerald-500/5 p-3 lg:col-span-7">
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-1.5">
                <span className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-extrabold text-emerald-700 dark:text-emerald-300">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {lang === "bn"
                    ? "সংখ্যাগরিষ্ঠ পার্টেশন (3/5 — কোরাম সক্রিয়)"
                    : "Majority Partition (3/5 — Quorum Capable)"}
                </span>
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {majorityNodes.map(renderNodeCard)}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
            {nodes.map(renderNodeCard)}
          </div>
        )}
      </div>

      {/* Live Bilingual Raft Invariant Event Log */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <Terminal className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text)]">
              {lang === "bn"
                ? "লাইভ Raft ইভেন্ট ও ইনভ্যারিয়েন্ট লগ"
                : "Live Raft Event & Invariant Log"}
            </h4>
          </div>
          <span className="text-[10px] text-[var(--text-muted)]">
            {lang === "bn"
              ? "টিপ: যেকোনো নোডের পাওয়ার আইকনে ক্লিক করে ক্র্যাশ/রিভাইভ করা যাবে"
              : "Tip: Click any node's power icon to crash or revive it"}
          </span>
        </div>

        <div className="max-h-52 space-y-1.5 overflow-y-auto pr-1">
          {events.map((ev) => {
            const tagCls =
              ev.severity === "success"
                ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                : ev.severity === "danger"
                  ? "border-rose-500/45 bg-rose-500/15 text-rose-700 dark:text-rose-300"
                  : ev.severity === "warning"
                    ? "border-amber-500/45 bg-amber-500/15 text-amber-700 dark:text-amber-300"
                    : "border-blue-500/40 bg-blue-500/15 text-blue-700 dark:text-blue-300";

            return (
              <div
                key={ev.id}
                className="flex flex-col gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs sm:flex-row sm:items-start sm:gap-2"
              >
                <span
                  className={`inline-block w-fit shrink-0 rounded border px-1.5 py-0.5 font-mono-code text-[10px] font-bold ${tagCls}`}
                >
                  {ev.tag}
                </span>
                <p className="min-w-0 whitespace-normal break-words leading-relaxed text-[var(--text)]">
                  {ev.message[lang]}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
