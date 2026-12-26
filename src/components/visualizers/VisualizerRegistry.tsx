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
import { useApp } from "@/context/AppContext";

function PlannedVisualizerCard({
  wave,
  titleBn,
  titleEn,
}: {
  wave: string;
  titleBn: string;
  titleEn: string;
}) {
  const { lang } = useApp();
  return (
    <div className="rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface-alt)] p-6 text-center space-y-1.5">
      <span className="inline-block rounded-full bg-amber-500/15 px-2.5 py-0.5 font-mono-code text-[10px] font-bold text-amber-700 dark:text-amber-300">
        {wave}
      </span>
      <div className="text-sm font-bold text-[var(--text)]">
        {lang === "bn" ? titleBn : titleEn}
      </div>
      <p className="text-xs text-[var(--text-muted)]">
        {lang === "bn"
          ? "এই ইন্টারেক্টিভ ভিজ্যুয়ালাইজারটি পরবর্তী ওয়েভে যুক্ত হবে।"
          : "This interactive visualizer is scheduled for an upcoming wave."}
      </p>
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
      return (
        <PlannedVisualizerCard
          wave="WAVE 4"
          titleBn="টু-পাস অ্যাসেম্বলার সিমুলেটর"
          titleEn="Two-Pass Assembler Simulator"
        />
      );
  }
}
