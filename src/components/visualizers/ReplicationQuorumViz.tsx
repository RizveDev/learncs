"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Server,
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
  Send,
  Search,
  Wrench,
  Wifi,
  WifiOff,
  ArrowRight,
  Clock,
  ShieldCheck,
  RotateCcw,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

type TabId = "leader_follower" | "quorum";
type ReadRouting = "follower" | "read_your_writes";

interface ReadAttemptResult {
  id: number;
  source: "Leader" | "Follower";
  value: string;
  version: number;
  stale: boolean;
  lagRemainingMs: number;
}

interface QuorumNode {
  id: number;
  online: boolean;
  version: number;
  value: string;
  lastRole: "idle" | "written" | "read_fresh" | "read_stale" | "repaired";
}

interface QuorumEvent {
  type: "info" | "success" | "stale" | "error" | "repair";
  bn: string;
  en: string;
}

function createInitialNodes(count: number): QuorumNode[] {
  return Array.from({ length: count }, (_, idx) => ({
    id: idx + 1,
    online: true,
    version: 1,
    value: "v1 (init)",
    lastRole: "idle",
  }));
}

export function ReplicationQuorumViz() {
  const { lang } = useApp();
  const [activeTab, setActiveTab] = useState<TabId>("leader_follower");

  // ── Tab 1: Leader-Follower Lag & Read-After-Write ─────────────────────────
  const [lagMs, setLagMs] = useState<number>(1200);
  const [routing, setRouting] = useState<ReadRouting>("follower");
  const [leaderVersion, setLeaderVersion] = useState<number>(1);
  const [leaderValue, setLeaderValue] = useState<string>('"Draft..."');
  const [followerVersion, setFollowerVersion] = useState<number>(1);
  const [followerValue, setFollowerValue] = useState<string>('"Draft..."');
  const [syncProgress, setSyncProgress] = useState<number>(100);
  const [isReplicating, setIsReplicating] = useState<boolean>(false);
  const [lastRead, setLastRead] = useState<ReadAttemptResult | null>(null);
  const readCounterRef = useRef<number>(0);
  const replicationStartRef = useRef<number>(0);
  const pendingValueRef = useRef<{ version: number; value: string } | null>(null);

  useEffect(() => {
    if (!isReplicating) return;
    if (lagMs === 0) {
      const id = window.setTimeout(() => {
        if (pendingValueRef.current) {
          setFollowerVersion(pendingValueRef.current.version);
          setFollowerValue(pendingValueRef.current.value);
          pendingValueRef.current = null;
        }
        setSyncProgress(100);
        setIsReplicating(false);
      }, 0);
      return () => window.clearTimeout(id);
    }

    const intervalId = window.setInterval(() => {
      const elapsed = Date.now() - replicationStartRef.current;
      const pct = Math.min(100, Math.round((elapsed / lagMs) * 100));
      setSyncProgress(pct);
      if (elapsed >= lagMs) {
        if (pendingValueRef.current) {
          setFollowerVersion(pendingValueRef.current.version);
          setFollowerValue(pendingValueRef.current.value);
          pendingValueRef.current = null;
        }
        setIsReplicating(false);
      }
    }, 50);

    return () => window.clearInterval(intervalId);
  }, [isReplicating, lagMs]);

  const handleLeaderWrite = () => {
    const nextVer = leaderVersion + 1;
    const nextVal = nextVer === 2 ? '"Fixed!"' : `"Fixed! (edit #${nextVer - 1})"`;
    setLeaderVersion(nextVer);
    setLeaderValue(nextVal);
    setLastRead(null);

    if (lagMs === 0) {
      setFollowerVersion(nextVer);
      setFollowerValue(nextVal);
      setSyncProgress(100);
      setIsReplicating(false);
      pendingValueRef.current = null;
    } else {
      pendingValueRef.current = { version: nextVer, value: nextVal };
      replicationStartRef.current = Date.now();
      setSyncProgress(0);
      setIsReplicating(true);
    }
  };

  const handleClientRead = () => {
    readCounterRef.current += 1;
    const useLeader = routing === "read_your_writes";
    const remaining = isReplicating
      ? Math.max(0, lagMs - (Date.now() - replicationStartRef.current))
      : 0;

    if (useLeader) {
      setLastRead({
        id: readCounterRef.current,
        source: "Leader",
        value: leaderValue,
        version: leaderVersion,
        stale: false,
        lagRemainingMs: remaining,
      });
    } else {
      setLastRead({
        id: readCounterRef.current,
        source: "Follower",
        value: followerValue,
        version: followerVersion,
        stale: followerVersion < leaderVersion,
        lagRemainingMs: remaining,
      });
    }
  };

  const handleResetTab1 = () => {
    setIsReplicating(false);
    pendingValueRef.current = null;
    setLeaderVersion(1);
    setLeaderValue('"Draft..."');
    setFollowerVersion(1);
    setFollowerValue('"Draft..."');
    setSyncProgress(100);
    setLastRead(null);
  };

  // ── Tab 2: Leaderless Dynamo Quorums (N, W, R) ────────────────────────────
  const [nCount, setNCount] = useState<3 | 5>(3);
  const [wQuorum, setWQuorum] = useState<number>(2);
  const [rQuorum, setRQuorum] = useState<number>(2);
  const [nodes, setNodes] = useState<QuorumNode[]>(() => createInitialNodes(3));
  const [latestClusterVersion, setLatestClusterVersion] = useState<number>(1);
  const [staleNodeIds, setStaleNodeIds] = useState<number[]>([]);
  const [quorumEvent, setQuorumEvent] = useState<QuorumEvent>({
    type: "info",
    bn: "প্রাথমিকভাবে সব নোডে v1 আছে। Write ক্লিক করে নতুন ভার্সন লিখুন, তারপর Read করে কোরাম ওভারল্যাপ পরীক্ষা করুন।",
    en: "All replicas start at v1. Click Write to store a new version, then Read to test quorum overlap & read repair.",
  });

  const isStrictQuorum = wQuorum + rQuorum > nCount;
  const onlineCount = useMemo(() => nodes.filter((n) => n.online).length, [nodes]);

  const handleChangeN = (nextN: 3 | 5) => {
    setNCount(nextN);
    setWQuorum((prev) => Math.min(prev, nextN));
    setRQuorum((prev) => Math.min(prev, nextN));
    setNodes(createInitialNodes(nextN));
    setLatestClusterVersion(1);
    setStaleNodeIds([]);
    setQuorumEvent({
      type: "info",
      bn: `রেপ্লিকা সংখ্যা N=${nextN} সেট করা হয়েছে। সব নোড v1 অবস্থায় রিসেট হলো।`,
      en: `Replica count set to N=${nextN}. All nodes reset to v1.`,
    });
  };

  const handleToggleNode = (id: number) => {
    setNodes((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, online: !n.online, lastRole: "idle" } : n
      )
    );
  };

  const handleQuorumWrite = () => {
    const onlineNodes = nodes.filter((n) => n.online);
    if (onlineNodes.length < wQuorum) {
      setQuorumEvent({
        type: "error",
        bn: `Write ব্যর্থ! W=${wQuorum} প্রয়োজন, কিন্তু মাত্র ${onlineNodes.length}টি নোড অনলাইন আছে।`,
        en: `Write FAILED! Need W=${wQuorum} acks, but only ${onlineNodes.length} node(s) are online.`,
      });
      return;
    }

    const nextVer = latestClusterVersion + 1;
    // Write to the first W online nodes so non-overlapping R reads clearly show stale risk
    const targetIds = new Set(onlineNodes.slice(0, wQuorum).map((n) => n.id));
    setLatestClusterVersion(nextVer);
    setStaleNodeIds([]);
    setNodes((prev) =>
      prev.map((n) => {
        if (targetIds.has(n.id)) {
          return {
            ...n,
            version: nextVer,
            value: `v${nextVer}`,
            lastRole: "written",
          };
        }
        return { ...n, lastRole: "idle" };
      })
    );

    const writtenList = Array.from(targetIds)
      .map((id) => `N${id}`)
      .join(", ");
    setQuorumEvent({
      type: "success",
      bn: `Write v${nextVer} সফল! W=${wQuorum}টি নোডে (${writtenList}) নতুন ভার্সন লেখা হয়েছে। বাকি নোডগুলোতে এখনো পুরোনো ভার্সন থাকতে পারে।`,
      en: `Write v${nextVer} succeeded! Stored on W=${wQuorum} nodes (${writtenList}). Remaining nodes still hold older versions.`,
    });
  };

  const handleQuorumRead = () => {
    const onlineNodes = nodes.filter((n) => n.online);
    if (onlineNodes.length < rQuorum) {
      setQuorumEvent({
        type: "error",
        bn: `Read ব্যর্থ! R=${rQuorum} প্রয়োজন, কিন্তু মাত্র ${onlineNodes.length}টি নোড অনলাইন আছে।`,
        en: `Read FAILED! Need R=${rQuorum} responses, but only ${onlineNodes.length} node(s) are online.`,
      });
      return;
    }

    // Pick R online nodes from the end so when W + R <= N, stale nodes are hit first (demonstrating the risk!)
    const queried = [...onlineNodes].reverse().slice(0, rQuorum);
    const queriedIds = new Set(queried.map((n) => n.id));
    const maxSeenVersion = Math.max(...queried.map((n) => n.version));
    const foundStaleInRead = queried
      .filter((n) => n.version < maxSeenVersion)
      .map((n) => n.id);

    setNodes((prev) =>
      prev.map((n) => {
        if (!queriedIds.has(n.id)) return { ...n, lastRole: "idle" };
        return {
          ...n,
          lastRole: n.version === maxSeenVersion ? "read_fresh" : "read_stale",
        };
      })
    );

    setStaleNodeIds(foundStaleInRead);

    const isActuallyStale = maxSeenVersion < latestClusterVersion;
    const summary = queried.map((n) => `N${n.id}:v${n.version}`).join(", ");

    if (isActuallyStale) {
      setQuorumEvent({
        type: "stale",
        bn: `STALE READ! ক্লায়েন্ট R=${rQuorum}টি নোড (${summary}) পড়ে v${maxSeenVersion} ফেরত পেয়েছে, অথচ সর্বশেষ ভার্সন v${latestClusterVersion}! কারণ W+R (${wQuorum + rQuorum}) ≤ N (${nCount})।`,
        en: `STALE READ! Client queried R=${rQuorum} nodes (${summary}) and returned v${maxSeenVersion}, missing latest v${latestClusterVersion}! Because W+R (${wQuorum + rQuorum}) ≤ N (${nCount}).`,
      });
    } else if (foundStaleInRead.length > 0) {
      setQuorumEvent({
        type: "success",
        bn: `সর্বশেষ v${maxSeenVersion} পাওয়া গেছে (${summary})! পুরোনো নোড (${foundStaleInRead
          .map((id) => `N${id}`)
          .join(", ")}) শনাক্ত হয়েছে — নিচে "Read Repair" চালিয়ে সিঙ্ক করুন!`,
        en: `Returned fresh v${maxSeenVersion} (${summary})! Detected stale node(s) (${foundStaleInRead
          .map((id) => `N${id}`)
          .join(", ")}) — trigger Read Repair to sync them!`,
      });
    } else {
      setQuorumEvent({
        type: "success",
        bn: `সর্বশেষ v${maxSeenVersion} পাওয়া গেছে (${summary})! পড়া সব নোডই আপ-টু-ডেট ছিল।`,
        en: `Returned fresh v${maxSeenVersion} (${summary})! All queried replicas were up to date.`,
      });
    }
  };

  const handleReadRepair = () => {
    if (staleNodeIds.length === 0) return;
    const repairSet = new Set(staleNodeIds);
    setNodes((prev) =>
      prev.map((n) =>
        repairSet.has(n.id) && n.online
          ? {
              ...n,
              version: latestClusterVersion,
              value: `v${latestClusterVersion}`,
              lastRole: "repaired",
            }
          : n
      )
    );
    const repairedText = staleNodeIds.map((id) => `N${id}`).join(", ");
    setStaleNodeIds([]);
    setQuorumEvent({
      type: "repair",
      bn: `Read Repair সম্পন্ন! স্টেল নোড (${repairedText}) ব্যাকগ্রাউন্ডে v${latestClusterVersion}-এ সিঙ্ক হয়েছে।`,
      en: `Read Repair complete! Stale replica(s) (${repairedText}) synced to v${latestClusterVersion} in the background.`,
    });
  };

  const handleResetTab2 = () => {
    setNodes(createInitialNodes(nCount));
    setLatestClusterVersion(1);
    setStaleNodeIds([]);
    setQuorumEvent({
      type: "info",
      bn: "সব নোড v1 এবং অনলাইন অবস্থায় রিসেট করা হয়েছে।",
      en: "All nodes reset to v1 and online.",
    });
  };

  return (
    <div className="space-y-4">
      {/* Tab Switcher */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => setActiveTab("leader_follower")}
          className={`cursor-pointer rounded-xl border p-3 text-left transition ${
            activeTab === "leader_follower"
              ? "border-blue-600 bg-blue-600/10 shadow-sm"
              : "border-[var(--border)] bg-[var(--surface)] hover:border-blue-500/50"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className={`text-xs font-bold ${
                activeTab === "leader_follower"
                  ? "text-blue-700 dark:text-blue-300"
                  : "text-[var(--text)]"
              }`}
            >
              {lang === "bn"
                ? "ট্যাব ১: Leader-Follower ল্যাগ ও Read-Your-Writes"
                : "Tab 1: Leader-Follower Lag & Read-After-Write"}
            </span>
          </div>
          <p className="mt-1 text-[11px] text-[var(--text-muted)]">
            {lang === "bn"
              ? "Async রেপ্লিকেশন ল্যাগে Stale Read বনাম Read-Your-Writes রাউটিং (DDIA Ch. 5)"
              : "Stale reads under async replication lag vs Read-Your-Writes routing (DDIA Ch. 5)"}
          </p>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("quorum")}
          className={`cursor-pointer rounded-xl border p-3 text-left transition ${
            activeTab === "quorum"
              ? "border-emerald-600 bg-emerald-600/10 shadow-sm"
              : "border-[var(--border)] bg-[var(--surface)] hover:border-emerald-500/50"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className={`text-xs font-bold ${
                activeTab === "quorum"
                  ? "text-emerald-700 dark:text-emerald-300"
                  : "text-[var(--text)]"
              }`}
            >
              {lang === "bn"
                ? "ট্যাব ২: Leaderless Dynamo কোরাম (N, W, R)"
                : "Tab 2: Leaderless Dynamo Quorums (N, W, R)"}
            </span>
          </div>
          <p className="mt-1 text-[11px] text-[var(--text-muted)]">
            {lang === "bn"
              ? "W + R > N ওভারল্যাপ সূত্র, নোড অফলাইন এবং Read Repair সিমুলেশন"
              : "W + R > N overlap formula, node failures, and Read Repair simulation"}
          </p>
        </button>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* TAB 1: LEADER-FOLLOWER LAG & READ-AFTER-WRITE                      */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      {activeTab === "leader_follower" && (
        <div className="space-y-4">
          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5">
            <div className="flex flex-wrap items-center gap-3">
              <label className="flex items-center gap-2 text-xs font-bold text-[var(--text)]">
                <Clock className="h-3.5 w-3.5 text-amber-500" />
                <span>{lang === "bn" ? "রেপ্লিকেশন ল্যাগ:" : "Async Lag:"}</span>
                <input
                  type="range"
                  min={0}
                  max={2000}
                  step={100}
                  value={lagMs}
                  onChange={(e) => setLagMs(Number(e.target.value))}
                  className="w-28 accent-blue-600"
                />
                <span className="min-w-[54px] rounded bg-[var(--surface-alt)] px-1.5 py-0.5 text-center font-mono-code text-[11px] font-bold">
                  {lagMs}ms
                </span>
              </label>

              <div className="flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-0.5">
                <button
                  type="button"
                  onClick={() => setRouting("follower")}
                  className={`cursor-pointer rounded-md px-2.5 py-1 text-[11px] font-bold transition ${
                    routing === "follower"
                      ? "bg-amber-600 text-white shadow-sm"
                      : "text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {lang === "bn" ? "Follower থেকে পড়ো" : "Read from Follower"}
                </button>
                <button
                  type="button"
                  onClick={() => setRouting("read_your_writes")}
                  className={`cursor-pointer rounded-md px-2.5 py-1 text-[11px] font-bold transition ${
                    routing === "read_your_writes"
                      ? "bg-emerald-600 text-white shadow-sm"
                      : "text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  Read-Your-Writes
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={handleLeaderWrite}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-blue-600 bg-blue-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-blue-700"
              >
                <Send className="h-3.5 w-3.5" />
                {lang === "bn" ? 'Write: "Fixed!"' : 'Write: "Fixed!"'}
              </button>
              <button
                type="button"
                onClick={handleClientRead}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-emerald-500/50 bg-emerald-500/15 px-3 py-1.5 text-xs font-bold text-emerald-700 hover:bg-emerald-500/25 dark:text-emerald-300"
              >
                <Search className="h-3.5 w-3.5" />
                {lang === "bn" ? "তাৎক্ষণিক Read" : "Read Immediately"}
              </button>
              <button
                type="button"
                onClick={handleResetTab1}
                aria-label="Reset"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)] hover:text-[var(--text)]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Topology Visual */}
          <div className="grid grid-cols-1 items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 md:grid-cols-3">
            {/* Leader Node */}
            <div className="rounded-xl border border-blue-500/40 bg-blue-500/5 p-3.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-blue-700 dark:text-blue-300">
                  <Server className="h-4 w-4" />
                  Leader (Primary)
                </span>
                <span className="rounded bg-blue-600 px-1.5 py-0.5 font-mono-code text-[10px] font-bold text-white">
                  v{leaderVersion}
                </span>
              </div>
              <div className="mt-2.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2 font-mono-code text-xs text-[var(--text)]">
                comment = <span className="font-bold">{leaderValue}</span>
              </div>
              <p className="mt-1.5 text-[10px] text-[var(--text-muted)]">
                {lang === "bn"
                  ? "সব Write এখানে আসে এবং সাথে সাথে কমিট হয়।"
                  : "All writes land here and commit immediately."}
              </p>
            </div>

            {/* Replication Channel */}
            <div className="flex flex-col items-center justify-center gap-2 px-2">
              <div className="flex items-center gap-1.5 font-mono-code text-[11px] font-bold text-[var(--text-muted)]">
                <span>Async WAL Stream</span>
                <ArrowRight className="h-3.5 w-3.5 text-blue-500" />
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full border border-[var(--border)] bg-[var(--surface-alt)]">
                <motion.div
                  className={`h-full ${
                    isReplicating ? "bg-amber-500" : "bg-emerald-500"
                  }`}
                  animate={{ width: `${syncProgress}%` }}
                  transition={{ duration: 0.08 }}
                />
              </div>
              <span className="font-mono-code text-[10px] font-bold text-[var(--text-muted)]">
                {isReplicating
                  ? lang === "bn"
                    ? `রেপ্লিকেট হচ্ছে... ${syncProgress}% (${lagMs}ms ল্যাগ)`
                    : `Replicating... ${syncProgress}% (${lagMs}ms lag)`
                  : lang === "bn"
                    ? "সিঙ্কড (0ms পেন্ডিং)"
                    : "In sync (0ms pending)"}
              </span>
            </div>

            {/* Follower Node */}
            <div
              className={`rounded-xl border p-3.5 transition ${
                followerVersion < leaderVersion
                  ? "border-amber-500/50 bg-amber-500/10"
                  : "border-emerald-500/40 bg-emerald-500/5"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[var(--text)]">
                  <Server className="h-4 w-4 text-emerald-500" />
                  Async Follower
                </span>
                <span
                  className={`rounded px-1.5 py-0.5 font-mono-code text-[10px] font-bold ${
                    followerVersion < leaderVersion
                      ? "bg-amber-500/20 text-amber-700 dark:text-amber-300"
                      : "bg-emerald-600 text-white"
                  }`}
                >
                  v{followerVersion}
                </span>
              </div>
              <div className="mt-2.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2 font-mono-code text-xs text-[var(--text)]">
                comment = <span className="font-bold">{followerValue}</span>
              </div>
              <p className="mt-1.5 text-[10px] text-[var(--text-muted)]">
                {followerVersion < leaderVersion
                  ? lang === "bn"
                    ? "ল্যাগের কারণে এখনো পুরোনো ডেটা আছে!"
                    : "Still holds stale data while WAL is in flight!"
                  : lang === "bn"
                    ? "লিডারের সাথে সম্পূর্ণ সিঙ্কড।"
                    : "Fully caught up with Leader."}
              </p>
            </div>
          </div>

          {/* Read Result Banner */}
          {lastRead ? (
            <motion.div
              key={lastRead.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex items-start gap-3 rounded-xl border p-4 ${
                lastRead.stale
                  ? "border-rose-500/50 bg-rose-500/10"
                  : "border-emerald-500/50 bg-emerald-500/10"
              }`}
            >
              {lastRead.stale ? (
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
              ) : (
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              )}
              <div className="text-xs leading-relaxed text-[var(--text)]">
                <div
                  className={`text-sm font-extrabold ${
                    lastRead.stale
                      ? "text-rose-700 dark:text-rose-300"
                      : "text-emerald-700 dark:text-emerald-300"
                  }`}
                >
                  {lastRead.stale
                    ? lang === "bn"
                      ? `STALE READ! Follower থেকে পুরোনো ${lastRead.value} (v${lastRead.version}) পাওয়া গেছে!`
                      : `STALE READ! Follower returned stale ${lastRead.value} (v${lastRead.version})!`
                    : lang === "bn"
                      ? `FRESH READ! ${lastRead.source} থেকে সর্বশেষ ${lastRead.value} (v${lastRead.version}) পাওয়া গেছে!`
                      : `FRESH READ! ${lastRead.source} returned latest ${lastRead.value} (v${lastRead.version})!`}
                </div>
                <p className="mt-1 text-[var(--text-muted)]">
                  {lastRead.stale
                    ? lang === "bn"
                      ? `ব্যবহারকারী নিজেই কমেন্ট পোস্ট করে সাথে সাথে রিফ্রেশ করায় নিজের লেখা দেখতে পেল না (রেপ্লিকেশন ল্যাগ ~${lastRead.lagRemainingMs}ms বাকি)! এটি সমাধান করতে "Read-Your-Writes" মোড চালু করুন।`
                      : `The user wrote a comment and immediately refreshed, seeing their own edit vanish (~${lastRead.lagRemainingMs}ms lag remaining)! Switch to "Read-Your-Writes" routing to fix this.`
                    : lastRead.source === "Leader"
                      ? lang === "bn"
                        ? "Read-Your-Writes রাউটিং ব্যবহারকারীর নিজের সাম্প্রতিক রিডকে সরাসরি Leader-এ পাঠিয়েছে, তাই ল্যাগ থাকা সত্ত্বেও সর্বশেষ ডেটা নিশ্চিত হয়েছে।"
                        : "Read-Your-Writes routing directed the user's own read to the Leader, guaranteeing freshness despite replication lag."
                      : lang === "bn"
                        ? "Follower ইতিমধ্যে Leader-এর সাথে সিঙ্ক হয়ে যাওয়ায় সঠিক ডেটা পাওয়া গেছে।"
                        : "The Follower had already caught up with the Leader, returning up-to-date data."}
                </p>
              </div>
            </motion.div>
          ) : (
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-alt)]/60 p-3.5 text-xs text-[var(--text-muted)]">
              {lang === "bn"
                ? 'টিপস: ল্যাগ 1200ms রেখে প্রথমে "Write: Fixed!" ক্লিক করুন এবং সাথে সাথে "তাৎক্ষণিক Read" ক্লিক করে Stale Read অনুভব করুন! তারপর "Read-Your-Writes" চালু করে আবার চেষ্টা করুন।'
                : 'Tip: With lag at 1200ms, click "Write: Fixed!" and immediately click "Read Immediately" to witness a Stale Read! Then switch to "Read-Your-Writes" and repeat.'}
            </div>
          )}
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* TAB 2: LEADERLESS DYNAMO QUORUMS (N, W, R)                         */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      {activeTab === "quorum" && (
        <div className="space-y-4">
          {/* N, W, R Controls + Live Formula Badge */}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-4">
                {/* N selector */}
                <div className="flex items-center gap-1.5">
                  <span className="font-mono-code text-xs font-bold text-[var(--text-muted)]">
                    N =
                  </span>
                  {([3, 5] as const).map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => handleChangeN(val)}
                      className={`h-7 w-7 cursor-pointer rounded-lg border font-mono-code text-xs font-bold transition ${
                        nCount === val
                          ? "border-blue-600 bg-blue-600 text-white"
                          : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text)]"
                      }`}
                    >
                      {val}
                    </button>
                  ))}
                </div>

                {/* W slider */}
                <label className="flex items-center gap-2 font-mono-code text-xs font-bold text-[var(--text)]">
                  <span>W = {wQuorum}</span>
                  <input
                    type="range"
                    min={1}
                    max={nCount}
                    step={1}
                    value={wQuorum}
                    onChange={(e) => setWQuorum(Number(e.target.value))}
                    className="w-20 accent-blue-600"
                  />
                </label>

                {/* R slider */}
                <label className="flex items-center gap-2 font-mono-code text-xs font-bold text-[var(--text)]">
                  <span>R = {rQuorum}</span>
                  <input
                    type="range"
                    min={1}
                    max={nCount}
                    step={1}
                    value={rQuorum}
                    onChange={(e) => setRQuorum(Number(e.target.value))}
                    className="w-20 accent-emerald-600"
                  />
                </label>
              </div>

              {/* Formula Badge */}
              <div
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono-code text-xs font-extrabold ${
                  isStrictQuorum
                    ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                    : "border-rose-500/50 bg-rose-500/15 text-rose-700 dark:text-rose-300"
                }`}
              >
                {isStrictQuorum ? (
                  <CheckCircle2 className="h-4 w-4" />
                ) : (
                  <AlertTriangle className="h-4 w-4" />
                )}
                <span>
                  W + R = {wQuorum + rQuorum} {isStrictQuorum ? ">" : "≤"} N ({nCount})
                </span>
                <span className="hidden text-[11px] font-bold sm:inline">
                  ·{" "}
                  {isStrictQuorum
                    ? lang === "bn"
                      ? "Strict Quorum"
                      : "Strict Overlap"
                    : lang === "bn"
                      ? "Stale Read ঝুঁকি!"
                      : "Stale Read Risk!"}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleQuorumWrite}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-blue-600 bg-blue-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-blue-700"
                >
                  <Send className="h-3.5 w-3.5" />
                  {lang === "bn"
                    ? `Write v${latestClusterVersion + 1} (W=${wQuorum})`
                    : `Write v${latestClusterVersion + 1} (W=${wQuorum})`}
                </button>
                <button
                  type="button"
                  onClick={handleQuorumRead}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-emerald-500/50 bg-emerald-500/15 px-3 py-1.5 text-xs font-bold text-emerald-700 hover:bg-emerald-500/25 dark:text-emerald-300"
                >
                  <Search className="h-3.5 w-3.5" />
                  {lang === "bn" ? `Read (R=${rQuorum})` : `Read (R=${rQuorum})`}
                </button>
                <button
                  type="button"
                  onClick={handleReadRepair}
                  disabled={staleNodeIds.length === 0}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-violet-500/50 bg-violet-500/15 px-3 py-1.5 text-xs font-bold text-violet-700 hover:bg-violet-500/25 disabled:cursor-not-allowed disabled:opacity-40 dark:text-violet-300"
                >
                  <Wrench className="h-3.5 w-3.5" />
                  {lang === "bn"
                    ? `Read Repair (${staleNodeIds.length})`
                    : `Read Repair (${staleNodeIds.length})`}
                </button>
              </div>

              <div className="flex items-center gap-2">
                <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
                  {lang === "bn" ? "অনলাইন:" : "Online:"} {onlineCount}/{nCount}
                </span>
                <button
                  type="button"
                  onClick={handleResetTab2}
                  aria-label="Reset Quorum"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)] hover:text-[var(--text)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Replica Nodes Grid */}
          <div
            className={`grid grid-cols-1 gap-3 ${
              nCount === 3 ? "sm:grid-cols-3" : "sm:grid-cols-5"
            }`}
          >
            {nodes.map((node) => {
              const isStale = node.version < latestClusterVersion;
              const roleBorder = !node.online
                ? "border-rose-500/40 bg-rose-500/5 opacity-65"
                : node.lastRole === "written"
                  ? "border-blue-500 bg-blue-500/10"
                  : node.lastRole === "read_fresh"
                    ? "border-emerald-500 bg-emerald-500/10"
                    : node.lastRole === "read_stale"
                      ? "border-amber-500 bg-amber-500/10"
                      : node.lastRole === "repaired"
                        ? "border-violet-500 bg-violet-500/10"
                        : "border-[var(--border)] bg-[var(--surface)]";

              return (
                <motion.div
                  key={node.id}
                  layout
                  className={`rounded-xl border p-3 transition ${roleBorder}`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="inline-flex items-center gap-1 font-mono-code text-xs font-extrabold text-[var(--text)]">
                      <Server className="h-3.5 w-3.5 text-blue-500" />
                      Node {node.id}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleToggleNode(node.id)}
                      title={
                        node.online
                          ? lang === "bn"
                            ? "অফলাইন করুন"
                            : "Take offline"
                          : lang === "bn"
                            ? "অনলাইন করুন"
                            : "Bring online"
                      }
                      className={`inline-flex cursor-pointer items-center gap-1 rounded-md border px-1.5 py-0.5 text-[10px] font-bold transition ${
                        node.online
                          ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                          : "border-rose-500/40 bg-rose-500/15 text-rose-700 dark:text-rose-300"
                      }`}
                    >
                      {node.online ? (
                        <>
                          <Wifi className="h-3 w-3" /> ON
                        </>
                      ) : (
                        <>
                          <WifiOff className="h-3 w-3" /> OFF
                        </>
                      )}
                    </button>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface-alt)]/70 px-2.5 py-2">
                    <span className="font-mono-code text-sm font-extrabold text-[var(--text)]">
                      v{node.version}
                    </span>
                    <span
                      className={`rounded px-1.5 py-0.5 font-mono-code text-[10px] font-bold ${
                        isStale
                          ? "bg-amber-500/20 text-amber-700 dark:text-amber-300"
                          : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                      }`}
                    >
                      {isStale ? "STALE" : "FRESH"}
                    </span>
                  </div>

                  <div className="mt-2 min-h-[16px] font-mono-code text-[10px] font-bold text-[var(--text-muted)]">
                    {node.lastRole === "written" && (
                      <span className="text-blue-600 dark:text-blue-400">
                        ✓ ACK Write
                      </span>
                    )}
                    {node.lastRole === "read_fresh" && (
                      <span className="text-emerald-600 dark:text-emerald-400">
                        ✓ Read (Latest)
                      </span>
                    )}
                    {node.lastRole === "read_stale" && (
                      <span className="text-amber-600 dark:text-amber-400">
                        ! Read (Stale)
                      </span>
                    )}
                    {node.lastRole === "repaired" && (
                      <span className="inline-flex items-center gap-1 text-violet-600 dark:text-violet-400">
                        <RefreshCw className="h-2.5 w-2.5" /> Read Repaired
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Live Quorum Event Banner */}
          <div
            className={`rounded-xl border p-3.5 text-xs leading-relaxed ${
              quorumEvent.type === "stale" || quorumEvent.type === "error"
                ? "border-rose-500/50 bg-rose-500/10 text-rose-800 dark:text-rose-200"
                : quorumEvent.type === "repair"
                  ? "border-violet-500/50 bg-violet-500/10 text-violet-800 dark:text-violet-200"
                  : quorumEvent.type === "success"
                    ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200"
                    : "border-[var(--border)] bg-[var(--surface-alt)]/60 text-[var(--text)]"
            }`}
          >
            {quorumEvent[lang]}
          </div>
        </div>
      )}
    </div>
  );
}
