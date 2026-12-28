import type { LessonStatus, UserProfile } from "@/types/content";

/**
 * Pure state-merge and sync-queue helpers shared by the React provider and
 * the Node test-suite. Keeping these free of browser/Supabase imports makes
 * the offline -> cloud reconciliation rules deterministic and testable.
 */

export type SyncStatus = "local" | "syncing" | "synced" | "queued" | "offline" | "error";

export type SyncOperation =
  | {
      id: string;
      userId: string;
      kind: "lesson";
      slug: string;
      status: LessonStatus | null;
    }
  | {
      id: string;
      userId: string;
      kind: "exercise";
      exerciseId: string;
      tier: string;
      isMystery: boolean;
    }
  | {
      id: string;
      userId: string;
      kind: "activity";
      date: string;
      count: number;
    }
  | {
      id: string;
      userId: string;
      kind: "problem";
      slug: string;
      solved: boolean;
      bookmarked: boolean;
      note: string;
    }
  | {
      id: string;
      userId: string;
      kind: "project";
      slug: string;
      completedSteps: string[];
      githubUrl: string;
    }
  | {
      id: string;
      userId: string;
      kind: "profile";
      profile: UserProfile;
    };

export type SyncOperationInput =
  | Omit<Extract<SyncOperation, { kind: "lesson" }>, "id" | "userId">
  | Omit<Extract<SyncOperation, { kind: "exercise" }>, "id" | "userId">
  | Omit<Extract<SyncOperation, { kind: "activity" }>, "id" | "userId">
  | Omit<Extract<SyncOperation, { kind: "problem" }>, "id" | "userId">
  | Omit<Extract<SyncOperation, { kind: "project" }>, "id" | "userId">
  | Omit<Extract<SyncOperation, { kind: "profile" }>, "id" | "userId">;

const MAX_QUEUE_LENGTH = 500;

/**
 * Operations that mutate the same remote row share a coalescing key so an
 * offline burst of edits flushes as one upsert instead of a long replay.
 */
export function syncOperationKey(op: SyncOperation): string {
  switch (op.kind) {
    case "lesson":
      return `${op.userId}:lesson:${op.slug}`;
    case "exercise":
      return `${op.userId}:exercise:${op.exerciseId}`;
    case "activity":
      return `${op.userId}:activity:${op.date}`;
    case "problem":
      return `${op.userId}:problem:${op.slug}`;
    case "project":
      return `${op.userId}:project:${op.slug}`;
    case "profile":
      return `${op.userId}:profile`;
  }
}

export function enqueueOperation(
  queue: SyncOperation[],
  op: SyncOperation
): SyncOperation[] {
  const key = syncOperationKey(op);
  const next = queue.filter((item) => syncOperationKey(item) !== key);
  next.push(op);
  return next.length > MAX_QUEUE_LENGTH ? next.slice(next.length - MAX_QUEUE_LENGTH) : next;
}

export function removeOperation(queue: SyncOperation[], id: string): SyncOperation[] {
  return queue.filter((op) => op.id !== id);
}

export function operationsForUser(queue: SyncOperation[], userId: string): SyncOperation[] {
  return queue.filter((op) => op.userId === userId);
}

const LESSON_STATUS_RANK: Record<LessonStatus, number> = {
  skip: 1,
  learning: 2,
  done: 3,
};

/**
 * Lesson statuses merge monotonically: the stronger status wins on conflict
 * (done > learning > skip) so a stale device can never demote completed work.
 */
export function mergeLessonStatus(
  local: Record<string, LessonStatus>,
  remote: Record<string, LessonStatus>
): Record<string, LessonStatus> {
  const merged: Record<string, LessonStatus> = { ...local };
  for (const [slug, remoteStatus] of Object.entries(remote)) {
    const localStatus = merged[slug];
    if (!localStatus) {
      merged[slug] = remoteStatus;
    } else if (LESSON_STATUS_RANK[remoteStatus] > LESSON_STATUS_RANK[localStatus]) {
      merged[slug] = remoteStatus;
    }
  }
  return merged;
}

/** Ordered union used for solved-exercise / solved-problem / bookmark sets. */
export function mergeStringSets(local: string[], remote: string[]): string[] {
  return Array.from(new Set([...local, ...remote]));
}

/** Daily action counts are additive progress, so keep the larger counter. */
export function mergeActivityLog(
  local: Record<string, number>,
  remote: Record<string, number>
): Record<string, number> {
  const merged: Record<string, number> = { ...local };
  for (const [date, count] of Object.entries(remote)) {
    merged[date] = Math.max(merged[date] ?? 0, count);
  }
  return merged;
}

/** Project checklists are toggle sets without ordering significance. */
export function mergeProjectChecklist(
  local: Record<string, string[]>,
  remote: Record<string, string[]>
): Record<string, string[]> {
  const merged: Record<string, string[]> = { ...local };
  for (const [slug, steps] of Object.entries(remote)) {
    merged[slug] = Array.from(new Set([...(merged[slug] ?? []), ...steps]));
  }
  return merged;
}

/**
 * Text fields are remote-authoritative when the remote value is present;
 * local-only entries are preserved so guest edits are not discarded.
 */
export function mergeProjectLinks(
  local: Record<string, string>,
  remote: Record<string, string>
): Record<string, string> {
  const merged: Record<string, string> = { ...local };
  for (const [slug, url] of Object.entries(remote)) {
    if (url.trim().length > 0) merged[slug] = url;
  }
  return merged;
}

export function mergeProblemNotes(
  local: Record<string, string>,
  remote: Record<string, string>
): Record<string, string> {
  const merged: Record<string, string> = { ...local };
  for (const [slug, note] of Object.entries(remote)) {
    if (note.length > 0) merged[slug] = note;
  }
  return merged;
}

const QUEUE_KINDS = new Set([
  "lesson",
  "exercise",
  "activity",
  "problem",
  "project",
  "profile",
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

/** Defensive parser for the localStorage-backed offline queue. */
export function parseSyncQueue(raw: string | null): SyncOperation[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is SyncOperation => {
      if (!isRecord(item)) return false;
      if (typeof item.id !== "string" || typeof item.userId !== "string") return false;
      if (typeof item.kind !== "string" || !QUEUE_KINDS.has(item.kind)) return false;
      switch (item.kind) {
        case "lesson":
          return (
            typeof item.slug === "string" &&
            (item.status === null ||
              item.status === "learning" ||
              item.status === "done" ||
              item.status === "skip")
          );
        case "exercise":
          return (
            typeof item.exerciseId === "string" &&
            typeof item.tier === "string" &&
            typeof item.isMystery === "boolean"
          );
        case "activity":
          return typeof item.date === "string" && typeof item.count === "number";
        case "problem":
          return (
            typeof item.slug === "string" &&
            typeof item.solved === "boolean" &&
            typeof item.bookmarked === "boolean" &&
            typeof item.note === "string"
          );
        case "project":
          return (
            typeof item.slug === "string" &&
            Array.isArray(item.completedSteps) &&
            item.completedSteps.every((step) => typeof step === "string") &&
            typeof item.githubUrl === "string"
          );
        case "profile":
          return isRecord(item.profile) && typeof item.profile.username === "string";
        default:
          return false;
      }
    });
  } catch {
    return [];
  }
}
