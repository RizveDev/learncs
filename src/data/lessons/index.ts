import type { DeepChapterContent, LessonData } from "@/types/content";
import { STAGE1_LESSONS } from "./stage1";
import { STAGE2_LESSONS } from "./stage2";
import { TRACKS_3_TO_5_LESSONS } from "./tracks3to5";
import { TRACKS_7_TO_8_LESSONS } from "./tracks7to8";
import { V3_LESSONS } from "./v3_lessons";
import { CSHARP_TIER0_LESSONS } from "./csharp/tier0Basics";
import { CSHARP_TIER1_LESSONS } from "./csharp/tier1Oop";
import { CSHARP_TIER2_A_LESSONS } from "./csharp/tier2PartA";
import { CSHARP_TIER2_B_LESSONS } from "./csharp/tier2PartB";
import { CSHARP_TIER3_A_LESSONS } from "./csharp/tier3PartA";
import { CSHARP_TIER3_B_LESSONS } from "./csharp/tier3PartB";
import { CSHARP_TIER4_A_LESSONS } from "./csharp/tier4PartA";
import { CSHARP_TIER4_B_LESSONS } from "./csharp/tier4PartB";
import { C_TIER0_LESSONS } from "./c/cTier0Basics";
import { C_TIER1_LESSONS } from "./c/cTier1Core";
import { C_TIER2_LESSONS } from "./c/cTier2MemoryModules";
import { C_TIER3_LESSONS } from "./c/cTier3PosixSystems";
import { C_TIER4_LESSONS } from "./c/cTier4Top1Internals";
import { RUST_TIER0_LESSONS } from "./rust/rustTier0Basics";
import { RUST_TIER1_LESSONS } from "./rust/rustTier1Core";
import { RUST_TIER2_LESSONS } from "./rust/rustTier2Abstractions";
import { RUST_TIER3_LESSONS } from "./rust/rustTier3AsyncWeb";
import { RUST_TIER4_LESSONS } from "./rust/rustTier4Top1Internals";
import { OS_TIER0_LESSONS } from "./os/osTier0Cpu";
import { OS_TIER1_LESSONS } from "./os/osTier1VmBasics";
import { OS_TIER2_LESSONS } from "./os/osTier2VmDeep";
import { OS_TIER3_LESSONS } from "./os/osTier3Concurrency";
import { OS_TIER4_LESSONS } from "./os/osTier4PersistenceDist";
import { APUE_FILES_ENV_LESSONS } from "./apue/apueFilesEnv";
import { APUE_DAEMONS_IO_LESSONS } from "./apue/apueDaemonsIo";
import { APUE_IPC_TERMINALS_LESSONS } from "./apue/apueIpcTerminals";
import { DONOVAN_SYSTEMS_LESSONS } from "./systems/donovanSystems";
import { DB_STORAGE_DEEP_LESSONS } from "./data/dbStorageDeep";
import { DB_TX_REPLICATION_LESSONS } from "./data/dbTxReplication";
import { DDIA_DISTRIBUTED_LESSONS } from "./data/ddiaDistributed";
import { SYSTEM_DESIGN_CASES_LESSONS } from "./data/systemDesignCases";
import { DDD_SIMPLICITY_LESSONS } from "./arch/dddSimplicity";
import { POINTERS_DEEP } from "./deep/pointersDeep";
import { STACK_HEAP_DEEP } from "./deep/stackHeapDeep";
import { DOTNET_DI_DEEP } from "./deep/dotnetDiDeep";
import { OWASP_LLM_DEEP } from "./deep/owaspLlmDeep";
import { MEMORY_OS_DEEP_MAP } from "./deep/memoryOsDeep";
import { NET_DIST_DEEP_MAP } from "./deep/netDistDeep";
import { SEC_DATA_DEEP_MAP } from "./deep/secDataDeep";
import { DSA_ARCH_DEEP_MAP } from "./deep/dsaArchDeep";

const DEEP_CHAPTER_MAP: Record<string, DeepChapterContent> = {
  "pointers-and-references": POINTERS_DEEP,
  "stack-vs-heap": STACK_HEAP_DEEP,
  "dotnet-aspnetcore-di": DOTNET_DI_DEEP,
  "owasp-llm-top10": OWASP_LLM_DEEP,
  ...MEMORY_OS_DEEP_MAP,
  ...NET_DIST_DEEP_MAP,
  ...SEC_DATA_DEEP_MAP,
  ...DSA_ARCH_DEEP_MAP,
};

function attachDeepChapter(lesson: LessonData): LessonData {
  const deep = DEEP_CHAPTER_MAP[lesson.slug] ?? lesson.deepChapter;
  if (!deep) return lesson;
  const existingQuizIds = new Set(lesson.quiz.map((q) => q.id));
  const extraQuiz = (deep.extraQuiz ?? []).filter((q) => !existingQuizIds.has(q.id));
  return {
    ...lesson,
    deepChapter: deep,
    tradeoffs: deep.extraTradeoffs
      ? [...lesson.tradeoffs, ...deep.extraTradeoffs]
      : lesson.tradeoffs,
    quiz: extraQuiz.length > 0 ? [...lesson.quiz, ...extraQuiz] : lesson.quiz,
  };
}

export const ALL_LESSONS: LessonData[] = [
  ...STAGE1_LESSONS,
  ...STAGE2_LESSONS,
  ...TRACKS_3_TO_5_LESSONS,
  ...TRACKS_7_TO_8_LESSONS,
  ...V3_LESSONS,
  ...CSHARP_TIER0_LESSONS,
  ...CSHARP_TIER1_LESSONS,
  ...CSHARP_TIER2_A_LESSONS,
  ...CSHARP_TIER2_B_LESSONS,
  ...CSHARP_TIER3_A_LESSONS,
  ...CSHARP_TIER3_B_LESSONS,
  ...CSHARP_TIER4_A_LESSONS,
  ...CSHARP_TIER4_B_LESSONS,
  ...C_TIER0_LESSONS,
  ...C_TIER1_LESSONS,
  ...C_TIER2_LESSONS,
  ...C_TIER3_LESSONS,
  ...C_TIER4_LESSONS,
  ...RUST_TIER0_LESSONS,
  ...RUST_TIER1_LESSONS,
  ...RUST_TIER2_LESSONS,
  ...RUST_TIER3_LESSONS,
  ...RUST_TIER4_LESSONS,
  ...OS_TIER0_LESSONS,
  ...OS_TIER1_LESSONS,
  ...OS_TIER2_LESSONS,
  ...OS_TIER3_LESSONS,
  ...OS_TIER4_LESSONS,
  ...APUE_FILES_ENV_LESSONS,
  ...APUE_DAEMONS_IO_LESSONS,
  ...APUE_IPC_TERMINALS_LESSONS,
  ...DONOVAN_SYSTEMS_LESSONS,
  ...DB_STORAGE_DEEP_LESSONS,
  ...DB_TX_REPLICATION_LESSONS,
  ...DDIA_DISTRIBUTED_LESSONS,
  ...SYSTEM_DESIGN_CASES_LESSONS,
  ...DDD_SIMPLICITY_LESSONS,
].map(attachDeepChapter);

export function getLessonBySlug(slug: string): LessonData | undefined {
  return ALL_LESSONS.find((l) => l.slug === slug);
}

export function getAdjacentLessons(slug: string): {
  prev: LessonData | null;
  next: LessonData | null;
} {
  const idx = ALL_LESSONS.findIndex((l) => l.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? ALL_LESSONS[idx - 1] : null,
    next: idx < ALL_LESSONS.length - 1 ? ALL_LESSONS[idx + 1] : null,
  };
}
