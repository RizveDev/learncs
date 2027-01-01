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
import { CSHARP_NEW_UPGRADE_LESSONS } from "./csharp/tierNewUpgrades";
import { CSHARP_PHASE2_WEB_DATA_LESSONS } from "./csharp/tierPhase2WebData";
import { CSHARP_PHASE2_CLOUD_AI_LESSONS } from "./csharp/tierPhase2CloudAi";
import { CSHARP_GAP_WAVE_B_LESSONS } from "./csharp/csharpGapWaveB";
import { applyCsharpEnrichment } from "./csharp/upgradesEnrichment";
import { C_TIER0_LESSONS } from "./c/cTier0Basics";
import { C_TIER1_LESSONS } from "./c/cTier1Core";
import { C_TIER2_LESSONS } from "./c/cTier2MemoryModules";
import { C_TIER3_LESSONS } from "./c/cTier3PosixSystems";
import { C_TIER4_LESSONS } from "./c/cTier4Top1Internals";
import { C_NEW_UPGRADE_LESSONS } from "./c/cNewUpgrades";
import { applyCEnrichment } from "./c/cUpgradesEnrichment";
import { RUST_TIER0_LESSONS } from "./rust/rustTier0Basics";
import { RUST_TIER1_LESSONS } from "./rust/rustTier1Core";
import { RUST_TIER2_LESSONS } from "./rust/rustTier2Abstractions";
import { RUST_TIER3_LESSONS } from "./rust/rustTier3AsyncWeb";
import { RUST_TIER4_LESSONS } from "./rust/rustTier4Top1Internals";
import { RUST_NEW_UPGRADE_LESSONS } from "./rust/rustNewUpgrades";
import { applyRustEnrichment } from "./rust/rustUpgradesEnrichment";
import { OS_TIER0_LESSONS } from "./os/osTier0Cpu";
import { OS_TIER1_LESSONS } from "./os/osTier1VmBasics";
import { OS_TIER2_LESSONS } from "./os/osTier2VmDeep";
import { OS_TIER3_LESSONS } from "./os/osTier3Concurrency";
import { OS_TIER4_LESSONS } from "./os/osTier4PersistenceDist";
import { OS_CONTAINERS_EBPF_LESSONS } from "./os/osContainersEbpf";
import { COMPILER_INTERPRETER_LESSONS } from "./systems/compilerInterpreter";
import { C_GAP_WAVE_B_LESSONS } from "./c/cGapWaveB";
import { RUST_GAP_WAVE_B_LESSONS } from "./rust/rustGapWaveB";
import { APUE_FILES_ENV_LESSONS } from "./apue/apueFilesEnv";
import { APUE_DAEMONS_IO_LESSONS } from "./apue/apueDaemonsIo";
import { APUE_IPC_TERMINALS_LESSONS } from "./apue/apueIpcTerminals";
import { DONOVAN_SYSTEMS_LESSONS } from "./systems/donovanSystems";
import { DB_STORAGE_DEEP_LESSONS } from "./data/dbStorageDeep";
import { DB_TX_REPLICATION_LESSONS } from "./data/dbTxReplication";
import { DDIA_DISTRIBUTED_LESSONS } from "./data/ddiaDistributed";
import { SYSTEM_DESIGN_CASES_LESSONS } from "./data/systemDesignCases";
import { DDD_SIMPLICITY_LESSONS } from "./arch/dddSimplicity";
import { POLYGLOT_API_AUTH_LESSONS } from "./web/polyglotApiAuth";
import { POLYGLOT_CACHE_OTEL_LESSONS } from "./web/polyglotCacheOtel";
import { POLYGLOT_LANG_TRACKS_LESSONS } from "./web/polyglotLangTracks";
import { DEVOPS_CORE_LESSONS } from "./devops/devopsCore";
import { DEVOPS_GITOPS_SRE_LESSONS } from "./devops/devopsGitopsSre";
import { PG_TUNING_EXPLAIN_LESSONS } from "./postgres/pgTuningExplain";
import { PG_VACUUM_HA_LESSONS } from "./postgres/pgVacuumHa";
import { PG_GAP_WAVE_B_LESSONS } from "./postgres/pgGapWaveB";
import { SYSDESIGN_LAYERS_1_TO_3 } from "./sysdesign/sysdesignLayers1to3";
import { SYSDESIGN_LAYERS_4_TO_7 } from "./sysdesign/sysdesignLayers4to7";
import { SYSDESIGN_CASE_STUDIES_2027 } from "./sysdesign/sysdesignCaseStudies2027";
import { SYSDESIGN_FLAGSHIP_UPGRADES } from "./sysdesign/flagshipUpgrades";
import { SYSDESIGN_GAP_WAVE_B1 } from "./sysdesign/sysdesignGapWaveB1";
import { SYSDESIGN_GAP_WAVE_B2 } from "./sysdesign/sysdesignGapWaveB2";
import { DB_GAP_WAVE_B_LESSONS } from "./data/dbGapWaveB";
import { applyFlagshipEnrichment } from "./sysdesign/flagshipEnrichment";
import { DSA_PART1_LESSONS } from "./dsa/dsaPart1Basics";
import { DSA_PART2_LESSONS } from "./dsa/dsaPart2TreesGraphs";
import { DSA_PART3_LESSONS } from "./dsa/dsaPart3DpAdv";
import { DSA_PART4_LESSONS } from "./dsa/dsaPart4BitsMatrixLca";
import { DSA_PART5_LESSONS } from "./dsa/dsaPart5GraphDpAdv";
import { DSA_GAP_WAVE_B_LESSONS } from "./dsa/dsaGapWaveB";
import { applyDsaEnrichment } from "./dsa/dsaEnrichment";
import { CPP_PART1_LESSONS } from "./cpp/cppPart1Core";
import { CPP_PART2_LESSONS } from "./cpp/cppPart2Modern";
import { CPP_PART3_LESSONS } from "./cpp/cppPart3Systems";
import { CPP_PART4_LESSONS } from "./cpp/cppPart4BasicsStlTest";
import { CPP_PART5_LESSONS } from "./cpp/cppPart5NetCpp26Perf";
import { CPP_GAP_WAVE_B_LESSONS } from "./cpp/cppGapWaveB";
import { NET_WAVE_A_LESSONS } from "./net/netWaveALessons";
import { SEC_WAVE_A_LESSONS } from "./sec/secWaveALessons";
import { DEVOPS_WAVE_A_LESSONS } from "./devops/devopsWaveALessons";
import { POINTERS_DEEP } from "./deep/pointersDeep";
import { STACK_HEAP_DEEP } from "./deep/stackHeapDeep";
import { DOTNET_DI_DEEP } from "./deep/dotnetDiDeep";
import { OWASP_LLM_DEEP } from "./deep/owaspLlmDeep";
import { MEMORY_OS_DEEP_MAP } from "./deep/memoryOsDeep";
import { NET_DIST_DEEP_MAP } from "./deep/netDistDeep";
import { SEC_DATA_DEEP_MAP } from "./deep/secDataDeep";
import { DSA_ARCH_DEEP_MAP } from "./deep/dsaArchDeep";
import { ANGULAR_LESSONS } from "./frontend/angularLessons";
import { NEXTJS_LESSONS } from "./frontend/nextjsLessons";
import { RUSSIAN_PART1_LESSONS } from "./languages/russianPart1";
import { RUSSIAN_PART2_LESSONS } from "./languages/russianPart2";
import { MATH_PART1_LESSONS } from "./math/mathPart1Discrete";
import { MATH_PART2_LESSONS } from "./math/mathPart2LinAlgCalcProb";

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
  const applyAll = (item: LessonData) =>
    applyDsaEnrichment(
      applyFlagshipEnrichment(
        applyRustEnrichment(applyCEnrichment(applyCsharpEnrichment(item))),
      ),
    );
  if (!deep) return applyAll(lesson);
  const existingQuizIds = new Set(lesson.quiz.map((q) => q.id));
  const extraQuiz = (deep.extraQuiz ?? []).filter((q) => !existingQuizIds.has(q.id));
  return applyAll({
    ...lesson,
    deepChapter: deep,
    tradeoffs: deep.extraTradeoffs
      ? [...lesson.tradeoffs, ...deep.extraTradeoffs]
      : lesson.tradeoffs,
    quiz: extraQuiz.length > 0 ? [...lesson.quiz, ...extraQuiz] : lesson.quiz,
  });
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
  ...CSHARP_NEW_UPGRADE_LESSONS,
  ...CSHARP_PHASE2_WEB_DATA_LESSONS,
  ...CSHARP_PHASE2_CLOUD_AI_LESSONS,
  ...C_TIER0_LESSONS,
  ...C_TIER1_LESSONS,
  ...C_TIER2_LESSONS,
  ...C_TIER3_LESSONS,
  ...C_TIER4_LESSONS,
  ...C_NEW_UPGRADE_LESSONS,
  ...RUST_TIER0_LESSONS,
  ...RUST_TIER1_LESSONS,
  ...RUST_TIER2_LESSONS,
  ...RUST_TIER3_LESSONS,
  ...RUST_TIER4_LESSONS,
  ...RUST_NEW_UPGRADE_LESSONS,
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
  ...POLYGLOT_API_AUTH_LESSONS,
  ...POLYGLOT_CACHE_OTEL_LESSONS,
  ...DEVOPS_CORE_LESSONS,
  ...DEVOPS_GITOPS_SRE_LESSONS,
  ...PG_TUNING_EXPLAIN_LESSONS,
  ...PG_VACUUM_HA_LESSONS,
  ...SYSDESIGN_LAYERS_1_TO_3,
  ...SYSDESIGN_LAYERS_4_TO_7,
  ...SYSDESIGN_CASE_STUDIES_2027,
  ...SYSDESIGN_FLAGSHIP_UPGRADES,
  ...DSA_PART1_LESSONS,
  ...DSA_PART2_LESSONS,
  ...DSA_PART3_LESSONS,
  ...DSA_PART4_LESSONS,
  ...DSA_PART5_LESSONS,
  ...CPP_PART1_LESSONS,
  ...CPP_PART2_LESSONS,
  ...CPP_PART3_LESSONS,
  ...CPP_PART4_LESSONS,
  ...CPP_PART5_LESSONS,
  ...NET_WAVE_A_LESSONS,
  ...SEC_WAVE_A_LESSONS,
  ...DEVOPS_WAVE_A_LESSONS,
  ...POLYGLOT_LANG_TRACKS_LESSONS,
  ...SYSDESIGN_GAP_WAVE_B1,
  ...SYSDESIGN_GAP_WAVE_B2,
  ...PG_GAP_WAVE_B_LESSONS,
  ...DB_GAP_WAVE_B_LESSONS,
  ...OS_CONTAINERS_EBPF_LESSONS,
  ...COMPILER_INTERPRETER_LESSONS,
  ...C_GAP_WAVE_B_LESSONS,
  ...RUST_GAP_WAVE_B_LESSONS,
  ...CSHARP_GAP_WAVE_B_LESSONS,
  ...CPP_GAP_WAVE_B_LESSONS,
  ...DSA_GAP_WAVE_B_LESSONS,
  ...ANGULAR_LESSONS,
  ...NEXTJS_LESSONS,
  ...RUSSIAN_PART1_LESSONS,
  ...RUSSIAN_PART2_LESSONS,
  ...MATH_PART1_LESSONS,
  ...MATH_PART2_LESSONS,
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
