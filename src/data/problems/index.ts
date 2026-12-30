import type { DsaProblem } from "@/types/content";
import { BATCH1_LINEAR_PROBLEMS } from "./batch1Linear";
import { BATCH1_TREES_GRAPHS_PROBLEMS } from "./batch1TreesGraphs";
import { BATCH1_DP_MATH_PROBLEMS } from "./batch1DpMath";
import { BATCH2_GROUP_A_PROBLEMS } from "./batch2GroupA";
import { BATCH2_GROUP_B_PROBLEMS } from "./batch2GroupB";
import { BATCH2_GROUP_C_PROBLEMS } from "./batch2GroupC";
import { BATCH2_GROUP_D_PROBLEMS } from "./batch2GroupD";
import { BATCH2_GROUP_E_PROBLEMS } from "./batch2GroupE";
import { BATCH2_GROUP_F_PROBLEMS } from "./batch2GroupF";
import { BATCH3_GROUP_A_PROBLEMS } from "./batch3GroupA";
import { BATCH3_GROUP_B_PROBLEMS } from "./batch3GroupB";
import { BATCH3_GROUP_C_PROBLEMS } from "./batch3GroupC";
import { BATCH4_ARRAYS_WINDOW_PROBLEMS } from "./batch4ArraysWindow";
import { BATCH4_STACK_SEARCH_LIST_PROBLEMS } from "./batch4StackSearchList";
import { BATCH4_TREES_DP_MATH_PROBLEMS } from "./batch4TreesDpMath";
import { applyProblemMetadata } from "./metadata";

export const ALL_PROBLEMS: DsaProblem[] = [
  ...BATCH1_LINEAR_PROBLEMS,
  ...BATCH1_TREES_GRAPHS_PROBLEMS,
  ...BATCH1_DP_MATH_PROBLEMS,
  ...BATCH2_GROUP_A_PROBLEMS,
  ...BATCH2_GROUP_B_PROBLEMS,
  ...BATCH2_GROUP_C_PROBLEMS,
  ...BATCH2_GROUP_D_PROBLEMS,
  ...BATCH2_GROUP_E_PROBLEMS,
  ...BATCH2_GROUP_F_PROBLEMS,
  ...BATCH3_GROUP_A_PROBLEMS,
  ...BATCH3_GROUP_B_PROBLEMS,
  ...BATCH3_GROUP_C_PROBLEMS,
  ...BATCH4_ARRAYS_WINDOW_PROBLEMS,
  ...BATCH4_STACK_SEARCH_LIST_PROBLEMS,
  ...BATCH4_TREES_DP_MATH_PROBLEMS,
]
  .map(applyProblemMetadata)
  .sort((a, b) => a.number - b.number);

export function getProblemBySlug(slug: string): DsaProblem | undefined {
  return ALL_PROBLEMS.find((problem) => problem.slug === slug);
}

export function getAdjacentProblems(slug: string): {
  prev: DsaProblem | null;
  next: DsaProblem | null;
} {
  const index = ALL_PROBLEMS.findIndex((problem) => problem.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? ALL_PROBLEMS[index - 1] : null,
    next: index < ALL_PROBLEMS.length - 1 ? ALL_PROBLEMS[index + 1] : null,
  };
}
