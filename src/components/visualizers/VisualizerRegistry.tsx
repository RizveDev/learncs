"use client";

import React from "react";
import type { VisualizerId } from "@/types/content";
import { ByteMemoryViz } from "./ByteMemoryViz";
import { PointerSwapViz } from "./PointerSwapViz";
import { StackHeapViz } from "./StackHeapViz";
import { SafetyCompareViz } from "./SafetyCompareViz";
import { VirtualMemoryViz } from "./VirtualMemoryViz";
import { PagingTlbViz } from "./PagingTlbViz";
import { RaceConditionViz } from "./RaceConditionViz";
import { DeadlockViz } from "./DeadlockViz";
import { TcpTlsViz } from "./TcpTlsViz";
import { BTreeLsmViz } from "./BTreeLsmViz";
import { ConsistentHashingViz } from "./ConsistentHashingViz";
import { RateLimiterViz } from "./RateLimiterViz";
import { ZeroTrustViz } from "./ZeroTrustViz";
import { WebOwaspViz } from "./WebOwaspViz";
import { OwaspLlmViz } from "./OwaspLlmViz";
import { SecureRagViz } from "./SecureRagViz";
import { DotnetPipelineViz } from "./DotnetPipelineViz";
import { SqlIndexViz } from "./SqlIndexViz";
import { BigOViz } from "./BigOViz";
import { GraphTraversalViz } from "./GraphTraversalViz";
import { ArchitectureLayersViz } from "./ArchitectureLayersViz";
import { SystemThinkingViz } from "./SystemThinkingViz";
import { CSharpVarsBoxesViz } from "./CSharpVarsBoxesViz";
import { CSharpLoopArrayViz } from "./CSharpLoopArrayViz";
import { CSharpOopHeapViz } from "./CSharpOopHeapViz";
import { CSharpLinqPipelineViz } from "./CSharpLinqPipelineViz";
import { CSharpAsyncFlowViz } from "./CSharpAsyncFlowViz";
import { DotnetResilienceCacheViz } from "./DotnetResilienceCacheViz";
import { DotnetGcGenerationsViz } from "./DotnetGcGenerationsViz";
import { DotnetSpanSliceViz } from "./DotnetSpanSliceViz";
import { CPointerStringViz } from "./CPointerStringViz";
import { RustOwnershipMoveViz } from "./RustOwnershipMoveViz";
import { ProcessForkTreeViz } from "./ProcessForkTreeViz";
import { CpuSchedulerViz } from "./CpuSchedulerViz";
import { PageReplacementViz } from "./PageReplacementViz";
import { CvSemaphoreLabViz } from "./CvSemaphoreLabViz";
import { FsInodeLayoutViz } from "./FsInodeLayoutViz";
import { TwoPassAssemblerViz } from "./TwoPassAssemblerViz";
import { MvccIsolationViz } from "./MvccIsolationViz";
import { ReplicationQuorumViz } from "./ReplicationQuorumViz";

function PlannedVisualizerCard({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-900/50 p-6 text-center">
      <div className="text-sm font-semibold text-slate-800 dark:text-slate-100">{title}</div>
      <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">{subtitle}</div>
    </div>
  );
}

export function VisualizerRegistry({ id }: { id: VisualizerId }) {
  switch (id) {
    case "byte-memory":
      return <ByteMemoryViz />;
    case "pointer-swap":
      return <PointerSwapViz />;
    case "stack-heap":
      return <StackHeapViz />;
    case "safety-compare":
      return <SafetyCompareViz />;
    case "virtual-memory":
      return <VirtualMemoryViz />;
    case "paging-tlb":
      return <PagingTlbViz />;
    case "race-condition":
      return <RaceConditionViz />;
    case "deadlock":
      return <DeadlockViz />;
    case "tcp-tls":
      return <TcpTlsViz />;
    case "btree-lsm":
      return <BTreeLsmViz />;
    case "consistent-hashing":
      return <ConsistentHashingViz />;
    case "rate-limiter":
      return <RateLimiterViz />;
    case "zero-trust":
      return <ZeroTrustViz />;
    case "web-owasp":
      return <WebOwaspViz />;
    case "owasp-llm":
      return <OwaspLlmViz />;
    case "secure-rag":
      return <SecureRagViz />;
    case "dotnet-pipeline":
      return <DotnetPipelineViz />;
    case "sql-index":
      return <SqlIndexViz />;
    case "big-o":
      return <BigOViz />;
    case "graph-traversal":
      return <GraphTraversalViz />;
    case "architecture-layers":
      return <ArchitectureLayersViz />;
    case "system-thinking":
      return <SystemThinkingViz />;
    case "csharp-vars-boxes":
      return <CSharpVarsBoxesViz />;
    case "csharp-loop-array":
      return <CSharpLoopArrayViz />;
    case "csharp-oop-heap":
      return <CSharpOopHeapViz />;
    case "csharp-linq-pipeline":
      return <CSharpLinqPipelineViz />;
    case "csharp-async-flow":
      return <CSharpAsyncFlowViz />;
    case "dotnet-resilience-cache":
      return <DotnetResilienceCacheViz />;
    case "dotnet-gc-generations":
      return <DotnetGcGenerationsViz />;
    case "dotnet-span-slice":
      return <DotnetSpanSliceViz />;
    case "c-pointer-string":
      return <CPointerStringViz />;
    case "rust-ownership-move":
      return <RustOwnershipMoveViz />;
    case "process-fork-tree":
      return <ProcessForkTreeViz />;
    case "cpu-scheduler":
      return <CpuSchedulerViz />;
    case "page-replacement":
      return <PageReplacementViz />;
    case "cv-semaphore-lab":
      return <CvSemaphoreLabViz />;
    case "fs-inode-layout":
      return <FsInodeLayoutViz />;
    case "two-pass-assembler":
      return <TwoPassAssemblerViz />;
    case "mvcc-isolation":
      return <MvccIsolationViz />;
    case "replication-quorum":
      return <ReplicationQuorumViz />;
    case "raft-consensus":
      return (
        <PlannedVisualizerCard
          title="Raft Consensus & Leader Election Simulator"
          subtitle="Interactive Raft terms, heartbeats, and log replication lab (Wave B)."
        />
      );
    case "stream-pipeline":
      return (
        <PlannedVisualizerCard
          title="Log-Based Stream Processing & CDC Pipeline"
          subtitle="Interactive partitioned log, consumer groups, and backpressure lab (Wave B)."
        />
      );
  }
}
