"use client";

import React from "react";
import dynamic from "next/dynamic";
import type { VisualizerId } from "@/types/content";

function VisualizerLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[16rem] flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-[var(--border)] bg-[var(--surface)]/60 p-6 text-center"
    >
      <span className="h-6 w-6 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent" />
      <span className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
        Loading interactive visualizer...
      </span>
    </div>
  );
}

function lazyVisualizer<M extends Record<string, React.ComponentType>>(
  loader: () => Promise<M>,
  exportName: keyof M & string
) {
  return dynamic(() => loader().then((mod) => ({ default: mod[exportName] })), {
    ssr: false,
    loading: VisualizerLoading,
  });
}

/**
 * Every visualizer lives in its own client chunk. A lesson only downloads the
 * one interactive widget it renders instead of all 42 visualizers up front.
 */
const VISUALIZERS: Record<VisualizerId, React.ComponentType> = {
  "byte-memory": lazyVisualizer(() => import("./ByteMemoryViz"), "ByteMemoryViz"),
  "pointer-swap": lazyVisualizer(() => import("./PointerSwapViz"), "PointerSwapViz"),
  "stack-heap": lazyVisualizer(() => import("./StackHeapViz"), "StackHeapViz"),
  "safety-compare": lazyVisualizer(() => import("./SafetyCompareViz"), "SafetyCompareViz"),
  "virtual-memory": lazyVisualizer(() => import("./VirtualMemoryViz"), "VirtualMemoryViz"),
  "paging-tlb": lazyVisualizer(() => import("./PagingTlbViz"), "PagingTlbViz"),
  "race-condition": lazyVisualizer(() => import("./RaceConditionViz"), "RaceConditionViz"),
  deadlock: lazyVisualizer(() => import("./DeadlockViz"), "DeadlockViz"),
  "tcp-tls": lazyVisualizer(() => import("./TcpTlsViz"), "TcpTlsViz"),
  "btree-lsm": lazyVisualizer(() => import("./BTreeLsmViz"), "BTreeLsmViz"),
  "consistent-hashing": lazyVisualizer(
    () => import("./ConsistentHashingViz"),
    "ConsistentHashingViz"
  ),
  "rate-limiter": lazyVisualizer(() => import("./RateLimiterViz"), "RateLimiterViz"),
  "zero-trust": lazyVisualizer(() => import("./ZeroTrustViz"), "ZeroTrustViz"),
  "web-owasp": lazyVisualizer(() => import("./WebOwaspViz"), "WebOwaspViz"),
  "owasp-llm": lazyVisualizer(() => import("./OwaspLlmViz"), "OwaspLlmViz"),
  "secure-rag": lazyVisualizer(() => import("./SecureRagViz"), "SecureRagViz"),
  "dotnet-pipeline": lazyVisualizer(() => import("./DotnetPipelineViz"), "DotnetPipelineViz"),
  "sql-index": lazyVisualizer(() => import("./SqlIndexViz"), "SqlIndexViz"),
  "big-o": lazyVisualizer(() => import("./BigOViz"), "BigOViz"),
  "graph-traversal": lazyVisualizer(() => import("./GraphTraversalViz"), "GraphTraversalViz"),
  "architecture-layers": lazyVisualizer(
    () => import("./ArchitectureLayersViz"),
    "ArchitectureLayersViz"
  ),
  "system-thinking": lazyVisualizer(() => import("./SystemThinkingViz"), "SystemThinkingViz"),
  "csharp-vars-boxes": lazyVisualizer(
    () => import("./CSharpVarsBoxesViz"),
    "CSharpVarsBoxesViz"
  ),
  "csharp-loop-array": lazyVisualizer(
    () => import("./CSharpLoopArrayViz"),
    "CSharpLoopArrayViz"
  ),
  "csharp-oop-heap": lazyVisualizer(() => import("./CSharpOopHeapViz"), "CSharpOopHeapViz"),
  "csharp-linq-pipeline": lazyVisualizer(
    () => import("./CSharpLinqPipelineViz"),
    "CSharpLinqPipelineViz"
  ),
  "csharp-async-flow": lazyVisualizer(
    () => import("./CSharpAsyncFlowViz"),
    "CSharpAsyncFlowViz"
  ),
  "dotnet-resilience-cache": lazyVisualizer(
    () => import("./DotnetResilienceCacheViz"),
    "DotnetResilienceCacheViz"
  ),
  "dotnet-gc-generations": lazyVisualizer(
    () => import("./DotnetGcGenerationsViz"),
    "DotnetGcGenerationsViz"
  ),
  "dotnet-span-slice": lazyVisualizer(
    () => import("./DotnetSpanSliceViz"),
    "DotnetSpanSliceViz"
  ),
  "c-pointer-string": lazyVisualizer(
    () => import("./CPointerStringViz"),
    "CPointerStringViz"
  ),
  "rust-ownership-move": lazyVisualizer(
    () => import("./RustOwnershipMoveViz"),
    "RustOwnershipMoveViz"
  ),
  "process-fork-tree": lazyVisualizer(
    () => import("./ProcessForkTreeViz"),
    "ProcessForkTreeViz"
  ),
  "cpu-scheduler": lazyVisualizer(() => import("./CpuSchedulerViz"), "CpuSchedulerViz"),
  "page-replacement": lazyVisualizer(
    () => import("./PageReplacementViz"),
    "PageReplacementViz"
  ),
  "cv-semaphore-lab": lazyVisualizer(
    () => import("./CvSemaphoreLabViz"),
    "CvSemaphoreLabViz"
  ),
  "fs-inode-layout": lazyVisualizer(() => import("./FsInodeLayoutViz"), "FsInodeLayoutViz"),
  "two-pass-assembler": lazyVisualizer(
    () => import("./TwoPassAssemblerViz"),
    "TwoPassAssemblerViz"
  ),
  "mvcc-isolation": lazyVisualizer(() => import("./MvccIsolationViz"), "MvccIsolationViz"),
  "replication-quorum": lazyVisualizer(
    () => import("./ReplicationQuorumViz"),
    "ReplicationQuorumViz"
  ),
  "raft-consensus": lazyVisualizer(() => import("./RaftConsensusViz"), "RaftConsensusViz"),
  "stream-pipeline": lazyVisualizer(() => import("./StreamPipelineViz"), "StreamPipelineViz"),
  "api-cache-stampede": lazyVisualizer(
    () => import("./ApiCacheStampedeViz"),
    "ApiCacheStampedeViz"
  ),
  "auth-trace-flow": lazyVisualizer(
    () => import("./AuthTraceFlowViz"),
    "AuthTraceFlowViz"
  ),
  "k8s-rollout-probes": lazyVisualizer(
    () => import("./K8sRolloutProbeViz"),
    "K8sRolloutProbeViz"
  ),
  "pg-explain-vacuum": lazyVisualizer(
    () => import("./PgExplainVacuumViz"),
    "PgExplainVacuumViz"
  ),
  "realtime-protocols": lazyVisualizer(
    () => import("./RealtimeProtocolsViz"),
    "RealtimeProtocolsViz"
  ),
  "cache-storage-policies": lazyVisualizer(
    () => import("./CacheStoragePoliciesViz"),
    "CacheStoragePoliciesViz"
  ),
  "geo-prob-scale": lazyVisualizer(
    () => import("./GeoProbScaleViz"),
    "GeoProbScaleViz"
  ),
  "deploy-rollout-strategies": lazyVisualizer(
    () => import("./DeployRolloutStrategiesViz"),
    "DeployRolloutStrategiesViz"
  ),
  "russian-cyrillic-cases": lazyVisualizer(
    () => import("./RussianCyrillicCasesViz"),
    "RussianCyrillicCasesViz"
  ),
};

export function VisualizerRegistry({ id }: { id: VisualizerId }) {
  const Visualizer = VISUALIZERS[id];
  if (!Visualizer) return null;
  return <Visualizer />;
}
