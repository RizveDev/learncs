"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useRef,
} from "react";
import type { User } from "@supabase/supabase-js";
import type {
  ActiveDayReps,
  CodeLang,
  DailyMinGoal,
  Lang,
  LessonStatus,
  PracticeLoopStep,
  QuizQuestion,
  ReviewItem,
  Theme,
  UserProfile,
} from "@/types/content";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import {
  enqueueOperation,
  mergeActivityLog,
  mergeLessonStatus,
  mergeProblemNotes,
  mergeProjectChecklist,
  mergeProjectLinks,
  mergeStringSets,
  operationsForUser,
  parseSyncQueue,
  removeOperation,
  type SyncOperation,
  type SyncOperationInput,
  type SyncStatus,
} from "@/lib/sync";

export type BnFont = "noto" | "anek" | "hind";

interface AppContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  bnFont: BnFont;
  setBnFont: (f: BnFont) => void;
  readerScale: number;
  setReaderScale: (s: number) => void;
  theme: Theme;
  toggleTheme: () => void;
  codeLang: CodeLang;
  setCodeLang: (c: CodeLang) => void;

  // Lesson progress (roadmap.sh-style learning / done / skip)
  lessonStatus: Record<string, LessonStatus>;
  completedLessons: string[];
  setLessonStatusValue: (slug: string, status: LessonStatus | null) => void;
  markLessonComplete: (slug: string) => void;
  toggleLessonComplete: (slug: string) => void;

  // Practice & Mystery challenges
  solvedExercises: string[];
  mysterySolved: string[];
  recordExerciseSolved: (id: string, tier: string, isMystery?: boolean) => void;

  // Spaced Repetition (SM-2) & Principal War-Room / ADR Labs
  reviewQueue: ReviewItem[];
  dueReviewItems: ReviewItem[];
  recordQuizResult: (q: QuizQuestion, lessonSlug: string, isCorrect: boolean) => void;
  answerReviewItem: (quizId: string, isCorrect: boolean) => void;
  completedWarRooms: string[];
  markWarRoomComplete: (slug: string) => void;
  completedAdrs: string[];
  markAdrComplete: (slug: string) => void;

  // Problem Solving Arena
  solvedProblems: string[];
  bookmarkedProblems: string[];
  problemNotes: Record<string, string>;
  toggleProblemSolved: (slug: string, forceSolved?: boolean) => void;
  toggleProblemBookmark: (slug: string) => void;
  saveProblemNote: (slug: string, note: string) => void;

  // Portfolio projects
  projectChecklist: Record<string, string[]>;
  projectLinks: Record<string, string>;
  toggleProjectStep: (slug: string, stepKey: string) => void;
  setProjectLink: (slug: string, url: string) => void;

  // Streaks & activity log (date YYYY-MM-DD -> count)
  activityLog: Record<string, number>;
  currentStreak: number;
  bestStreak: number;

  // Active-Thinking Loop, Tiny Daily Minimum & 100-Day Builder Identity
  dailyMinGoal: DailyMinGoal;
  setDailyMinGoal: (g: DailyMinGoal) => void;
  implementationIntention: string;
  setImplementationIntention: (text: string) => void;
  restDaysUsed: string[];
  toggleRestDayToday: () => void;
  practiceLoopLog: Record<string, PracticeLoopStep[]>;
  togglePracticeLoopStep: (key: string, step: PracticeLoopStep) => void;
  activeRepsLog: Record<string, ActiveDayReps>;
  recordActiveRep: (kind: "build" | "error" | "rebuild" | "vary") => void;
  microBuildsDone: string[];
  toggleMicroBuildDone: (slug: string) => void;
  builderStartDate: string | null;
  builderDayNumber: number;

  // Account & Profile (Guest localStorage + optional Supabase sync)
  profile: UserProfile;
  updateProfile: (patch: Partial<UserProfile>) => void;
  user: User | null;
  authEnabled: boolean;
  signOut: () => Promise<void>;

  // Cloud sync observability & retry
  syncStatus: SyncStatus;
  pendingSyncCount: number;
  lastSyncedAt: number | null;
  retrySync: () => Promise<boolean>;

  // Backup / Reset
  exportProgressJson: () => string;
  importProgressJson: (raw: string) => boolean;
  resetProgress: () => void;
  mounted: boolean;
}

const AppContext = createContext<AppContextValue | null>(null);

const K_LANG = "syslearn_lang";
const K_BN_FONT = "syslearn_bn_font";
const K_READER_SCALE = "syslearn_reader_scale";
const K_THEME = "syslearn_theme";

const ALLOWED_READER_SCALES = [0.95, 1, 1.1, 1.2] as const;

function normalizeReaderScale(value: number): number {
  return (ALLOWED_READER_SCALES as readonly number[]).includes(value) ? value : 1;
}
const K_CODE = "syslearn_codelang";
const K_OLD_DONE = "syslearn_completed";
const K_STATUS = "syslearn_lesson_status";
const K_EX = "syslearn_exercises_solved";
const K_MYSTERY = "syslearn_mystery_solved";
const K_PROB_SOLVED = "syslearn_problems_solved";
const K_PROB_SAVED = "syslearn_problems_saved";
const K_PROB_NOTES = "syslearn_problem_notes";
const K_PROJ_CHECK = "syslearn_proj_check";
const K_PROJ_LINKS = "syslearn_proj_links";
const K_ACTIVITY = "syslearn_activity";
const K_PROFILE = "syslearn_profile";
const K_REVIEW = "syslearn_review_queue";
const K_WAR_ROOMS = "syslearn_war_rooms";
const K_ADRS = "syslearn_adrs";
const K_DAILY_MIN = "syslearn_daily_min_goal";
const K_INTENTION = "syslearn_impl_intention";
const K_REST_DAYS = "syslearn_rest_days";
const K_LOOP_LOG = "syslearn_practice_loop";
const K_ACTIVE_REPS = "syslearn_active_reps";
const K_MICRO_BUILDS = "syslearn_micro_builds_done";
const K_BUILDER_START = "syslearn_builder_start_date";

const EMPTY_REPS: ActiveDayReps = {
  builds: 0,
  errorsDiagnosed: 0,
  rebuilds: 0,
  variations: 0,
};

function todayIsoKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function calcBuilderDay(startIso: string | null): number {
  if (!startIso) return 1;
  const start = new Date(`${startIso}T00:00:00`).getTime();
  const now = new Date(`${todayIsoKey()}T00:00:00`).getTime();
  if (!Number.isFinite(start) || !Number.isFinite(now)) return 1;
  const diff = Math.floor((now - start) / 86400000) + 1;
  return Math.max(1, diff);
}
const K_SYNC_QUEUE = "syslearn_sync_queue";
const K_LAST_SYNC = "syslearn_last_sync";

const DAY_MS = 86400000;

function nextSm2Interval(current: number): number {
  if (current < 3) return 3;
  if (current < 7) return 7;
  return 14;
}

const DEFAULT_PROFILE: UserProfile = {
  username: "guest",
  displayName: "Guest Learner",
  bio: "Building deep foundations in Systems, Networking & AI-Era Security.",
  targetRole: "Systems & AI Security Engineer",
  isPublic: true,
};

function todayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function calcStreaks(log: Record<string, number>): { current: number; best: number } {
  const dates = Object.keys(log)
    .filter((k) => log[k] > 0)
    .sort();
  if (dates.length === 0) return { current: 0, best: 0 };

  let best = 1;
  let run = 1;
  for (let i = 1; i < dates.length; i++) {
    const prev = new Date(dates[i - 1] + "T00:00:00").getTime();
    const curr = new Date(dates[i] + "T00:00:00").getTime();
    const diffDays = Math.round((curr - prev) / 86400000);
    if (diffDays === 1) {
      run++;
      best = Math.max(best, run);
    } else if (diffDays > 1) {
      run = 1;
    }
  }

  const today = new Date(todayKey() + "T00:00:00").getTime();
  const last = new Date(dates[dates.length - 1] + "T00:00:00").getTime();
  const gap = Math.round((today - last) / 86400000);
  if (gap > 1) return { current: 0, best };

  let current = 1;
  for (let i = dates.length - 2; i >= 0; i--) {
    const d1 = new Date(dates[i] + "T00:00:00").getTime();
    const d2 = new Date(dates[i + 1] + "T00:00:00").getTime();
    if (Math.round((d2 - d1) / 86400000) === 1) current++;
    else break;
  }
  return { current, best };
}

function safeWrite(key: string, val: unknown) {
  try {
    localStorage.setItem(key, typeof val === "string" ? val : JSON.stringify(val));
  } catch {}
}

/**
 * State container that keeps a synchronously-updated ref alongside React
 * state. Mutations can therefore compute the next value exactly once, persist
 * it, and queue network writes *outside* of React state updaters (which must
 * stay pure and may run twice under StrictMode).
 */
function useRefState<T>(initial: T) {
  const [state, setState] = useState<T>(initial);
  const ref = useRef<T>(initial);
  const update = useCallback((next: T | ((prev: T) => T)): T => {
    const prev = ref.current;
    const value =
      typeof next === "function" ? (next as (previous: T) => T)(prev) : next;
    ref.current = value;
    setState(value);
    return value;
  }, []);
  return [state, ref, update] as const;
}

type SyncResult = { error: { message?: string } | null };

async function executeSyncOperation(
  sb: NonNullable<typeof supabase>,
  op: SyncOperation
): Promise<SyncResult> {
  switch (op.kind) {
    case "lesson":
      if (op.status === null) {
        return await sb
          .from("lesson_progress")
          .delete()
          .match({ user_id: op.userId, lesson_slug: op.slug });
      }
      return await sb.from("lesson_progress").upsert({
        user_id: op.userId,
        lesson_slug: op.slug,
        status: op.status,
        updated_at: new Date().toISOString(),
      });
    case "exercise":
      return await sb.from("exercise_attempts").upsert({
        user_id: op.userId,
        exercise_id: op.exerciseId,
        tier: op.tier,
        is_mystery: op.isMystery,
        passed: true,
        solved_at: new Date().toISOString(),
      });
    case "activity":
      return await sb.from("daily_activity").upsert({
        user_id: op.userId,
        activity_date: op.date,
        actions_count: op.count,
      });
    case "problem":
      return await sb.from("problem_progress").upsert({
        user_id: op.userId,
        problem_slug: op.slug,
        solved: op.solved,
        bookmarked: op.bookmarked,
        note: op.note,
        updated_at: new Date().toISOString(),
      });
    case "project":
      return await sb.from("project_progress").upsert({
        user_id: op.userId,
        project_slug: op.slug,
        completed_steps: op.completedSteps,
        github_url: op.githubUrl,
        updated_at: new Date().toISOString(),
      });
    case "profile":
      return await sb.from("profiles").upsert({
        id: op.userId,
        username: op.profile.username,
        display_name: op.profile.displayName,
        bio: op.profile.bio,
        target_role: op.profile.targetRole,
        is_public: op.profile.isPublic,
        updated_at: new Date().toISOString(),
      });
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("bn");
  const [bnFont, setBnFontState] = useState<BnFont>("noto");
  const [readerScale, setReaderScaleState] = useState<number>(1);
  const [theme, setThemeState] = useState<Theme>("light");
  const [codeLang, setCodeLangState] = useState<CodeLang>("c");

  const [lessonStatus, lessonStatusRef, setLessonStatus] = useRefState<
    Record<string, LessonStatus>
  >({});
  const [solvedExercises, solvedExercisesRef, setSolvedExercises] = useRefState<string[]>([]);
  const [mysterySolved, mysterySolvedRef, setMysterySolved] = useRefState<string[]>([]);
  const [solvedProblems, solvedProblemsRef, setSolvedProblems] = useRefState<string[]>([]);
  const [bookmarkedProblems, bookmarkedProblemsRef, setBookmarkedProblems] = useRefState<string[]>([]);
  const [problemNotes, problemNotesRef, setProblemNotes] = useRefState<Record<string, string>>({});
  const [projectChecklist, projectChecklistRef, setProjectChecklist] = useRefState<
    Record<string, string[]>
  >({});
  const [projectLinks, projectLinksRef, setProjectLinks] = useRefState<Record<string, string>>({});
  const [activityLog, activityLogRef, setActivityLog] = useRefState<Record<string, number>>({});
  const [reviewQueue, reviewQueueRef, setReviewQueue] = useRefState<ReviewItem[]>([]);
  const [completedWarRooms, , setCompletedWarRooms] = useRefState<string[]>([]);
  const [completedAdrs, , setCompletedAdrs] = useRefState<string[]>([]);
  const [dailyMinGoal, , setDailyMinGoalState] = useRefState<DailyMinGoal>("10-min");
  const [implementationIntention, , setImplementationIntentionState] = useRefState<string>("");
  const [restDaysUsed, restDaysRef, setRestDaysUsed] = useRefState<string[]>([]);
  const [practiceLoopLog, practiceLoopRef, setPracticeLoopLog] = useRefState<
    Record<string, PracticeLoopStep[]>
  >({});
  const [activeRepsLog, activeRepsRef, setActiveRepsLog] = useRefState<
    Record<string, ActiveDayReps>
  >({});
  const [microBuildsDone, microBuildsRef, setMicroBuildsDone] = useRefState<string[]>([]);
  const [builderStartDate, , setBuilderStartDate] = useRefState<string | null>(null);
  const [profile, profileRef, setProfile] = useRefState<UserProfile>(DEFAULT_PROFILE);
  const [syncQueue, syncQueueRef, setSyncQueue] = useRefState<SyncOperation[]>([]);

  const [nowMs, setNowMs] = useState<number>(0);
  const [user, setUser] = useState<User | null>(null);
  const [mounted, setMounted] = useState(false);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>("local");
  const [lastSyncedAt, setLastSyncedAt] = useState<number | null>(null);

  const userRef = useRef<User | null>(null);
  const flushingRef = useRef(false);
  const lastPulledUserRef = useRef<string | null>(null);
  const opCounterRef = useRef(0);

  // Hydrate from localStorage
  useEffect(() => {
    try {
      const sLang = localStorage.getItem(K_LANG) as Lang | null;
      if (sLang === "bn" || sLang === "en") setLangState(sLang);

      const sBnFont = localStorage.getItem(K_BN_FONT) as BnFont | null;
      if (sBnFont === "noto" || sBnFont === "anek" || sBnFont === "hind") {
        setBnFontState(sBnFont);
      }

      const sScale = localStorage.getItem(K_READER_SCALE);
      if (sScale !== null) {
        const parsed = Number(sScale);
        if (Number.isFinite(parsed)) setReaderScaleState(normalizeReaderScale(parsed));
      }

      const sTheme = localStorage.getItem(K_THEME) as Theme | null;
      if (sTheme === "light" || sTheme === "dark") {
        setThemeState(sTheme);
        document.documentElement.classList.toggle("dark", sTheme === "dark");
      } else {
        document.documentElement.classList.remove("dark");
      }

      const sCode = localStorage.getItem(K_CODE) as CodeLang | null;
      if (sCode === "c" || sCode === "rust" || sCode === "csharp") setCodeLangState(sCode);

      const sStatus = localStorage.getItem(K_STATUS);
      if (sStatus) {
        setLessonStatus(JSON.parse(sStatus));
      } else {
        const oldDone = localStorage.getItem(K_OLD_DONE);
        if (oldDone) {
          const arr = JSON.parse(oldDone);
          if (Array.isArray(arr)) {
            const migrated: Record<string, LessonStatus> = {};
            arr.forEach((slug) => {
              migrated[slug] = "done";
            });
            setLessonStatus(migrated);
            safeWrite(K_STATUS, migrated);
          }
        }
      }

      const sEx = localStorage.getItem(K_EX);
      if (sEx) setSolvedExercises(JSON.parse(sEx));
      const sDailyMin = localStorage.getItem(K_DAILY_MIN);
      if (sDailyMin === "1-bug" || sDailyMin === "1-function" || sDailyMin === "10-min") {
        setDailyMinGoalState(sDailyMin);
      }
      const sIntention = localStorage.getItem(K_INTENTION);
      if (sIntention) setImplementationIntentionState(sIntention);
      const sRest = localStorage.getItem(K_REST_DAYS);
      if (sRest) setRestDaysUsed(JSON.parse(sRest));
      const sLoop = localStorage.getItem(K_LOOP_LOG);
      if (sLoop) setPracticeLoopLog(JSON.parse(sLoop));
      const sReps = localStorage.getItem(K_ACTIVE_REPS);
      if (sReps) setActiveRepsLog(JSON.parse(sReps));
      const sMicro = localStorage.getItem(K_MICRO_BUILDS);
      if (sMicro) setMicroBuildsDone(JSON.parse(sMicro));
      const sStart = localStorage.getItem(K_BUILDER_START);
      if (sStart) {
        setBuilderStartDate(sStart);
      } else {
        const init = todayIsoKey();
        setBuilderStartDate(init);
        try {
          localStorage.setItem(K_BUILDER_START, init);
        } catch {}
      }
      const sMys = localStorage.getItem(K_MYSTERY);
      if (sMys) setMysterySolved(JSON.parse(sMys));
      const sProbSolved = localStorage.getItem(K_PROB_SOLVED);
      if (sProbSolved) {
        const parsed = JSON.parse(sProbSolved);
        if (Array.isArray(parsed)) setSolvedProblems(parsed);
      }
      const sProbSaved = localStorage.getItem(K_PROB_SAVED);
      if (sProbSaved) {
        const parsed = JSON.parse(sProbSaved);
        if (Array.isArray(parsed)) setBookmarkedProblems(parsed);
      }
      const sProbNotes = localStorage.getItem(K_PROB_NOTES);
      if (sProbNotes) {
        const parsed = JSON.parse(sProbNotes);
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
          setProblemNotes(parsed);
        }
      }
      const sPC = localStorage.getItem(K_PROJ_CHECK);
      if (sPC) setProjectChecklist(JSON.parse(sPC));
      const sPL = localStorage.getItem(K_PROJ_LINKS);
      if (sPL) setProjectLinks(JSON.parse(sPL));
      const sAct = localStorage.getItem(K_ACTIVITY);
      if (sAct) setActivityLog(JSON.parse(sAct));
      const sReview = localStorage.getItem(K_REVIEW);
      if (sReview) {
        const parsed = JSON.parse(sReview);
        if (Array.isArray(parsed)) setReviewQueue(parsed);
      }
      const sWarRooms = localStorage.getItem(K_WAR_ROOMS);
      if (sWarRooms) {
        const parsed = JSON.parse(sWarRooms);
        if (Array.isArray(parsed)) setCompletedWarRooms(parsed);
      }
      const sAdrs = localStorage.getItem(K_ADRS);
      if (sAdrs) {
        const parsed = JSON.parse(sAdrs);
        if (Array.isArray(parsed)) setCompletedAdrs(parsed);
      }
      const sProf = localStorage.getItem(K_PROFILE);
      if (sProf) setProfile({ ...DEFAULT_PROFILE, ...JSON.parse(sProf) });
      setSyncQueue(parseSyncQueue(localStorage.getItem(K_SYNC_QUEUE)));
      const sLastSync = localStorage.getItem(K_LAST_SYNC);
      if (sLastSync) {
        const parsed = Number(sLastSync);
        if (Number.isFinite(parsed)) setLastSyncedAt(parsed);
      }
    } catch {
      document.documentElement.classList.add("dark");
    }
    setNowMs(Date.now());
    setMounted(true);
    const timer = window.setInterval(() => setNowMs(Date.now()), 60000);
    return () => window.clearInterval(timer);
  }, [
    setActiveRepsLog,
    setActivityLog,
    setBookmarkedProblems,
    setBuilderStartDate,
    setCompletedAdrs,
    setCompletedWarRooms,
    setDailyMinGoalState,
    setImplementationIntentionState,
    setLessonStatus,
    setMicroBuildsDone,
    setMysterySolved,
    setPracticeLoopLog,
    setProblemNotes,
    setProfile,
    setProjectChecklist,
    setProjectLinks,
    setRestDaysUsed,
    setReviewQueue,
    setSolvedExercises,
    setSolvedProblems,
    setSyncQueue,
  ]);

  /**
   * Flush queued writes for the signed-in user. Failed operations remain in
   * the persisted queue and are retried on reconnect / manual retry.
   */
  const flushSyncQueue = useCallback(async () => {
    const sb = supabase;
    const currentUser = userRef.current;
    if (!sb || !currentUser) return;
    if (flushingRef.current) return;

    const pendingForUser = operationsForUser(syncQueueRef.current, currentUser.id);
    if (pendingForUser.length === 0) {
      setSyncStatus("synced");
      return;
    }
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      setSyncStatus("offline");
      return;
    }

    flushingRef.current = true;
    setSyncStatus("syncing");
    let failed = false;

    const snapshot = [...syncQueueRef.current];
    for (const op of snapshot) {
      if (op.userId !== currentUser.id) continue;
      try {
        const { error } = await executeSyncOperation(sb, op);
        if (error) {
          failed = true;
          console.warn(`Supabase ${op.kind} sync failed:`, error.message);
          break;
        }
        const nextQueue = removeOperation(syncQueueRef.current, op.id);
        setSyncQueue(nextQueue);
        safeWrite(K_SYNC_QUEUE, nextQueue);
      } catch (err) {
        failed = true;
        console.warn(`Supabase ${op.kind} sync threw:`, err);
        break;
      }
    }

    flushingRef.current = false;

    const remaining = operationsForUser(syncQueueRef.current, currentUser.id);
    if (failed) {
      setSyncStatus(
        typeof navigator !== "undefined" && navigator.onLine === false
          ? "offline"
          : "error"
      );
      return;
    }
    if (remaining.length > 0) {
      // New work arrived while the previous batch was flushing.
      void flushSyncQueue();
      return;
    }
    const now = Date.now();
    setLastSyncedAt(now);
    safeWrite(K_LAST_SYNC, now);
    setSyncStatus("synced");
  }, [setSyncQueue, syncQueueRef]);

  const enqueueSync = useCallback(
    (input: SyncOperationInput) => {
      const currentUser = userRef.current;
      if (!supabase || !currentUser) return;
      opCounterRef.current += 1;
      const op = {
        ...input,
        id: `${currentUser.id}:${Date.now()}:${opCounterRef.current}`,
        userId: currentUser.id,
      } as SyncOperation;
      const nextQueue = enqueueOperation(syncQueueRef.current, op);
      setSyncQueue(nextQueue);
      safeWrite(K_SYNC_QUEUE, nextQueue);
      void flushSyncQueue();
    },
    [flushSyncQueue, setSyncQueue, syncQueueRef]
  );

  /**
   * Pull and merge remote state. Additive progress is unioned/max-merged;
   * remote text fields win when present, while local-only values are retained.
   */
  const pullRemoteData = useCallback(
    async (nextUser: User): Promise<boolean> => {
      const sb = supabase;
      if (!sb) return false;
      const uid = nextUser.id;
      try {
        const [profRes, lessonRes, exRes, projRes, actRes, probRes] = await Promise.all([
          sb.from("profiles").select("*").eq("id", uid).maybeSingle(),
          sb.from("lesson_progress").select("lesson_slug, status").eq("user_id", uid),
          sb.from("exercise_attempts").select("exercise_id, is_mystery, passed").eq("user_id", uid),
          sb
            .from("project_progress")
            .select("project_slug, github_url, completed_steps")
            .eq("user_id", uid),
          sb.from("daily_activity").select("activity_date, actions_count").eq("user_id", uid),
          sb
            .from("problem_progress")
            .select("problem_slug, solved, bookmarked, note")
            .eq("user_id", uid),
        ]);

        const firstError =
          profRes.error ||
          lessonRes.error ||
          exRes.error ||
          projRes.error ||
          actRes.error ||
          probRes.error;
        if (firstError) throw firstError;

        if (profRes.data) {
          const remoteProfile: UserProfile = {
            username: profRes.data.username,
            displayName: profRes.data.display_name,
            bio: profRes.data.bio,
            targetRole: profRes.data.target_role,
            isPublic: profRes.data.is_public,
          };
          const mergedProfile = { ...profileRef.current, ...remoteProfile };
          setProfile(mergedProfile);
          safeWrite(K_PROFILE, mergedProfile);
        }

        if (lessonRes.data && lessonRes.data.length > 0) {
          const remoteStatuses: Record<string, LessonStatus> = {};
          for (const row of lessonRes.data) {
            if (row.status === "learning" || row.status === "done" || row.status === "skip") {
              remoteStatuses[row.lesson_slug] = row.status;
            }
          }
          const merged = mergeLessonStatus(lessonStatusRef.current, remoteStatuses);
          setLessonStatus(merged);
          safeWrite(K_STATUS, merged);
          safeWrite(
            K_OLD_DONE,
            Object.entries(merged)
              .filter(([, v]) => v === "done")
              .map(([k]) => k)
          );
        }

        if (exRes.data && exRes.data.length > 0) {
          const solved = exRes.data.filter((r) => r.passed).map((r) => r.exercise_id);
          const mystery = exRes.data
            .filter((r) => r.passed && r.is_mystery)
            .map((r) => r.exercise_id);
          if (solved.length > 0) {
            const merged = mergeStringSets(solvedExercisesRef.current, solved);
            setSolvedExercises(merged);
            safeWrite(K_EX, merged);
          }
          if (mystery.length > 0) {
            const merged = mergeStringSets(mysterySolvedRef.current, mystery);
            setMysterySolved(merged);
            safeWrite(K_MYSTERY, merged);
          }
        }

        if (projRes.data && projRes.data.length > 0) {
          const remoteChecklist: Record<string, string[]> = {};
          const remoteLinks: Record<string, string> = {};
          for (const row of projRes.data) {
            if (Array.isArray(row.completed_steps)) {
              remoteChecklist[row.project_slug] = row.completed_steps;
            }
            if (row.github_url) remoteLinks[row.project_slug] = row.github_url;
          }
          const mergedChecklist = mergeProjectChecklist(
            projectChecklistRef.current,
            remoteChecklist
          );
          setProjectChecklist(mergedChecklist);
          safeWrite(K_PROJ_CHECK, mergedChecklist);

          const mergedLinks = mergeProjectLinks(projectLinksRef.current, remoteLinks);
          setProjectLinks(mergedLinks);
          safeWrite(K_PROJ_LINKS, mergedLinks);
        }

        if (actRes.data && actRes.data.length > 0) {
          const remoteActivity: Record<string, number> = {};
          for (const row of actRes.data) {
            remoteActivity[row.activity_date] = row.actions_count ?? 0;
          }
          const merged = mergeActivityLog(activityLogRef.current, remoteActivity);
          setActivityLog(merged);
          safeWrite(K_ACTIVITY, merged);
        }

        if (probRes.data && probRes.data.length > 0) {
          const remoteSolved = probRes.data.filter((r) => r.solved).map((r) => r.problem_slug);
          const remoteSaved = probRes.data
            .filter((r) => r.bookmarked)
            .map((r) => r.problem_slug);
          if (remoteSolved.length > 0) {
            const merged = mergeStringSets(solvedProblemsRef.current, remoteSolved);
            setSolvedProblems(merged);
            safeWrite(K_PROB_SOLVED, merged);
          }
          if (remoteSaved.length > 0) {
            const merged = mergeStringSets(bookmarkedProblemsRef.current, remoteSaved);
            setBookmarkedProblems(merged);
            safeWrite(K_PROB_SAVED, merged);
          }
          const remoteNotes: Record<string, string> = {};
          for (const row of probRes.data) {
            if (row.note) remoteNotes[row.problem_slug] = row.note;
          }
          const mergedNotes = mergeProblemNotes(problemNotesRef.current, remoteNotes);
          setProblemNotes(mergedNotes);
          safeWrite(K_PROB_NOTES, mergedNotes);
        }
        return true;
      } catch (err) {
        console.warn("Supabase initial sync failed:", err);
        return false;
      }
    },
    [
      activityLogRef,
      bookmarkedProblemsRef,
      lessonStatusRef,
      mysterySolvedRef,
      problemNotesRef,
      profileRef,
      projectChecklistRef,
      projectLinksRef,
      setActivityLog,
      setBookmarkedProblems,
      setLessonStatus,
      setMysterySolved,
      setProblemNotes,
      setProfile,
      setProjectChecklist,
      setProjectLinks,
      setSolvedExercises,
      setSolvedProblems,
      solvedExercisesRef,
      solvedProblemsRef,
    ]
  );

  const retrySync = useCallback(async (): Promise<boolean> => {
    const sb = supabase;
    const currentUser = userRef.current;
    if (!sb || !currentUser) return false;
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      setSyncStatus("offline");
      return false;
    }
    setSyncStatus("syncing");
    const pulled = await pullRemoteData(currentUser);
    if (!pulled) {
      setSyncStatus("error");
      return false;
    }
    await flushSyncQueue();
    return operationsForUser(syncQueueRef.current, currentUser.id).length === 0;
  }, [flushSyncQueue, pullRemoteData, syncQueueRef]);

  // Optional Supabase auth listener & full initial pull
  useEffect(() => {
    if (!supabase) {
      setSyncStatus("local");
      return;
    }
    const sb = supabase;

    const handleUser = (nextUser: User | null) => {
      userRef.current = nextUser;
      setUser(nextUser);
      if (!nextUser) {
        lastPulledUserRef.current = null;
        setSyncStatus("local");
        return;
      }
      const hasPending = operationsForUser(syncQueueRef.current, nextUser.id).length > 0;
      setSyncStatus(hasPending ? "queued" : "syncing");
      if (lastPulledUserRef.current !== nextUser.id) {
        lastPulledUserRef.current = nextUser.id;
        void (async () => {
          const pulled = await pullRemoteData(nextUser);
          if (!pulled) {
            setSyncStatus("error");
            return;
          }
          await flushSyncQueue();
        })();
      } else {
        void flushSyncQueue();
      }
    };

    sb.auth.getSession().then(({ data }) => {
      handleUser(data.session?.user ?? null);
    });
    const { data: sub } = sb.auth.onAuthStateChange((_ev, session) => {
      handleUser(session?.user ?? null);
    });
    return () => {
      sub.subscription.unsubscribe();
    };
  }, [flushSyncQueue, pullRemoteData, syncQueueRef]);

  // Connectivity events: reflect offline state and auto-retry on reconnect.
  useEffect(() => {
    const onOnline = () => {
      if (!userRef.current) return;
      if (operationsForUser(syncQueueRef.current, userRef.current.id).length > 0) {
        void flushSyncQueue();
      } else {
        setSyncStatus((prev) => (prev === "offline" || prev === "error" ? "synced" : prev));
      }
    };
    const onOffline = () => {
      if (userRef.current) setSyncStatus("offline");
    };
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);
    return () => {
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, [flushSyncQueue, syncQueueRef]);

  const bumpActivity = useCallback(() => {
    const key = todayKey();
    const nextCount = (activityLogRef.current[key] ?? 0) + 1;
    const next = { ...activityLogRef.current, [key]: nextCount };
    setActivityLog(next);
    safeWrite(K_ACTIVITY, next);
    enqueueSync({ kind: "activity", date: key, count: nextCount });
  }, [activityLogRef, enqueueSync, setActivityLog]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    safeWrite(K_LANG, l);
    document.documentElement.lang = l;
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => {
      const next: Lang = prev === "bn" ? "en" : "bn";
      return next;
    });
  }, []);

  const setBnFont = useCallback((f: BnFont) => {
    setBnFontState(f);
    safeWrite(K_BN_FONT, f);
    document.documentElement.dataset.bnFont = f;
  }, []);

  const setReaderScale = useCallback((s: number) => {
    const normalized = normalizeReaderScale(s);
    setReaderScaleState(normalized);
    safeWrite(K_READER_SCALE, String(normalized));
    document.documentElement.style.setProperty("--reader-scale", String(normalized));
  }, []);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.lang = lang;
    safeWrite(K_LANG, lang);
  }, [lang, mounted]);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.dataset.bnFont = bnFont;
    safeWrite(K_BN_FONT, bnFont);
  }, [bnFont, mounted]);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.style.setProperty("--reader-scale", String(readerScale));
    safeWrite(K_READER_SCALE, String(readerScale));
  }, [readerScale, mounted]);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: Theme = prev === "dark" ? "light" : "dark";
      return next;
    });
  }, []);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.classList.toggle("dark", theme === "dark");
    safeWrite(K_THEME, theme);
  }, [theme, mounted]);

  const setCodeLang = useCallback((c: CodeLang) => {
    setCodeLangState(c);
    safeWrite(K_CODE, c);
  }, []);

  const setLessonStatusValue = useCallback(
    (slug: string, status: LessonStatus | null) => {
      const next = { ...lessonStatusRef.current };
      if (status === null) delete next[slug];
      else next[slug] = status;
      setLessonStatus(next);
      safeWrite(K_STATUS, next);
      safeWrite(
        K_OLD_DONE,
        Object.entries(next)
          .filter(([, v]) => v === "done")
          .map(([k]) => k)
      );
      enqueueSync({ kind: "lesson", slug, status });
      if (status === "done" || status === "learning") bumpActivity();
    },
    [
      bumpActivity,
      enqueueSync,
      lessonStatusRef,
      setLessonStatus,
    ]
  );

  const markLessonComplete = useCallback(
    (slug: string) => setLessonStatusValue(slug, "done"),
    [setLessonStatusValue]
  );

  const toggleLessonComplete = useCallback(
    (slug: string) => {
      const curr = lessonStatusRef.current[slug];
      setLessonStatusValue(slug, curr === "done" ? null : "done");
    },
    [lessonStatusRef, setLessonStatusValue]
  );

  const recordExerciseSolved = useCallback(
    (id: string, tier: string, isMystery = false) => {
      const prevSolved = solvedExercisesRef.current;
      if (!prevSolved.includes(id)) {
        const next = [...prevSolved, id];
        setSolvedExercises(next);
        safeWrite(K_EX, next);
      }
      if (isMystery && !mysterySolvedRef.current.includes(id)) {
        const next = [...mysterySolvedRef.current, id];
        setMysterySolved(next);
        safeWrite(K_MYSTERY, next);
      }
      enqueueSync({
        kind: "exercise",
        exerciseId: id,
        tier,
        isMystery,
      });
      bumpActivity();
    },
    [
      bumpActivity,
      enqueueSync,
      mysterySolvedRef,
      setMysterySolved,
      setSolvedExercises,
      solvedExercisesRef,
    ]
  );

  const recordQuizResult = useCallback(
    (q: QuizQuestion, lessonSlug: string, isCorrect: boolean) => {
      const now = Date.now();
      setNowMs(now);
      const prev = reviewQueueRef.current;
      const idx = prev.findIndex((item) => item.quizId === q.id);
      let next: ReviewItem[];
      if (!isCorrect) {
        const item: ReviewItem = {
          quizId: q.id,
          lessonSlug,
          question: q.question,
          options: q.options,
          correctIndex: q.correctIndex,
          explanation: q.explanation,
          intervalDays: 1,
          nextReviewAt: now,
          streak: 0,
        };
        if (idx >= 0) {
          next = [...prev];
          next[idx] = item;
        } else {
          next = [...prev, item];
        }
      } else {
        if (idx < 0) return;
        const existing = prev[idx];
        if (existing.intervalDays >= 14) {
          next = prev.filter((item) => item.quizId !== q.id);
        } else {
          const nextInterval = nextSm2Interval(existing.intervalDays);
          next = [...prev];
          next[idx] = {
            ...existing,
            streak: existing.streak + 1,
            intervalDays: nextInterval,
            nextReviewAt: now + nextInterval * DAY_MS,
          };
        }
      }
      setReviewQueue(next);
      safeWrite(K_REVIEW, next);
    },
    [reviewQueueRef, setReviewQueue]
  );

  const answerReviewItem = useCallback(
    (quizId: string, isCorrect: boolean) => {
      const now = Date.now();
      setNowMs(now);
      const prev = reviewQueueRef.current;
      const idx = prev.findIndex((item) => item.quizId === quizId);
      if (idx >= 0) {
        const existing = prev[idx];
        let next: ReviewItem[];
        if (!isCorrect) {
          next = [...prev];
          next[idx] = {
            ...existing,
            intervalDays: 1,
            nextReviewAt: now,
            streak: 0,
          };
        } else if (existing.intervalDays >= 14) {
          next = prev.filter((item) => item.quizId !== quizId);
        } else {
          const nextInterval = nextSm2Interval(existing.intervalDays);
          next = [...prev];
          next[idx] = {
            ...existing,
            streak: existing.streak + 1,
            intervalDays: nextInterval,
            nextReviewAt: now + nextInterval * DAY_MS,
          };
        }
        setReviewQueue(next);
        safeWrite(K_REVIEW, next);
      }
      bumpActivity();
    },
    [bumpActivity, reviewQueueRef, setReviewQueue]
  );

  const markWarRoomComplete = useCallback(
    (slug: string) => {
      if (completedWarRooms.includes(slug)) return;
      const next = [...completedWarRooms, slug];
      setCompletedWarRooms(next);
      safeWrite(K_WAR_ROOMS, next);
      bumpActivity();
    },
    [bumpActivity, completedWarRooms, setCompletedWarRooms]
  );

  const markAdrComplete = useCallback(
    (slug: string) => {
      if (completedAdrs.includes(slug)) return;
      const next = [...completedAdrs, slug];
      setCompletedAdrs(next);
      safeWrite(K_ADRS, next);
      bumpActivity();
    },
    [bumpActivity, completedAdrs, setCompletedAdrs]
  );

  const toggleProblemSolved = useCallback(
    (slug: string, forceSolved?: boolean) => {
      const prevSolved = solvedProblemsRef.current;
      const isSolved = prevSolved.includes(slug);
      const nextSolved = forceSolved !== undefined ? forceSolved : !isSolved;
      if (nextSolved !== isSolved) {
        const next = nextSolved
          ? [...prevSolved, slug]
          : prevSolved.filter((s) => s !== slug);
        setSolvedProblems(next);
        safeWrite(K_PROB_SOLVED, next);
      }
      enqueueSync({
        kind: "problem",
        slug,
        solved: nextSolved,
        bookmarked: bookmarkedProblemsRef.current.includes(slug),
        note: problemNotesRef.current[slug] ?? "",
      });
      if (!isSolved && nextSolved) bumpActivity();
    },
    [
      bookmarkedProblemsRef,
      bumpActivity,
      enqueueSync,
      problemNotesRef,
      setSolvedProblems,
      solvedProblemsRef,
    ]
  );

  const toggleProblemBookmark = useCallback(
    (slug: string) => {
      const prev = bookmarkedProblemsRef.current;
      const nextBookmarked = !prev.includes(slug);
      const next = nextBookmarked ? [...prev, slug] : prev.filter((s) => s !== slug);
      setBookmarkedProblems(next);
      safeWrite(K_PROB_SAVED, next);
      enqueueSync({
        kind: "problem",
        slug,
        solved: solvedProblemsRef.current.includes(slug),
        bookmarked: nextBookmarked,
        note: problemNotesRef.current[slug] ?? "",
      });
    },
    [
      bookmarkedProblemsRef,
      enqueueSync,
      problemNotesRef,
      setBookmarkedProblems,
      solvedProblemsRef,
    ]
  );

  const saveProblemNote = useCallback(
    (slug: string, note: string) => {
      const next = { ...problemNotesRef.current };
      if (note.length === 0) delete next[slug];
      else next[slug] = note;
      setProblemNotes(next);
      safeWrite(K_PROB_NOTES, next);
      enqueueSync({
        kind: "problem",
        slug,
        solved: solvedProblemsRef.current.includes(slug),
        bookmarked: bookmarkedProblemsRef.current.includes(slug),
        note,
      });
    },
    [
      bookmarkedProblemsRef,
      enqueueSync,
      problemNotesRef,
      setProblemNotes,
      solvedProblemsRef,
    ]
  );

  const toggleProjectStep = useCallback(
    (slug: string, stepKey: string) => {
      const list = projectChecklistRef.current[slug] ?? [];
      const updated = list.includes(stepKey)
        ? list.filter((x) => x !== stepKey)
        : [...list, stepKey];
      const next = { ...projectChecklistRef.current, [slug]: updated };
      setProjectChecklist(next);
      safeWrite(K_PROJ_CHECK, next);
      enqueueSync({
        kind: "project",
        slug,
        completedSteps: updated,
        githubUrl: projectLinksRef.current[slug] ?? "",
      });
      bumpActivity();
    },
    [
      bumpActivity,
      enqueueSync,
      projectChecklistRef,
      projectLinksRef,
      setProjectChecklist,
    ]
  );

  const setProjectLink = useCallback(
    (slug: string, url: string) => {
      const next = { ...projectLinksRef.current, [slug]: url };
      setProjectLinks(next);
      safeWrite(K_PROJ_LINKS, next);
      enqueueSync({
        kind: "project",
        slug,
        completedSteps: projectChecklistRef.current[slug] ?? [],
        githubUrl: url,
      });
    },
    [
      enqueueSync,
      projectChecklistRef,
      projectLinksRef,
      setProjectLinks,
    ]
  );

  const updateProfile = useCallback(
    (patch: Partial<UserProfile>) => {
      const next = { ...profileRef.current, ...patch };
      setProfile(next);
      safeWrite(K_PROFILE, next);
      if (next.username.length >= 3) {
        enqueueSync({ kind: "profile", profile: next });
      }
    },
    [enqueueSync, profileRef, setProfile]
  );

  const signOut = useCallback(async () => {
    if (supabase) await supabase.auth.signOut();
    userRef.current = null;
    lastPulledUserRef.current = null;
    setUser(null);
    setSyncStatus("local");
  }, []);

  const exportProgressJson = useCallback(() => {
    return JSON.stringify(
      {
        version: 4,
        exportedAt: new Date().toISOString(),
        profile,
        lessonStatus,
        solvedExercises,
        mysterySolved,
        solvedProblems,
        bookmarkedProblems,
        problemNotes,
        projectChecklist,
        projectLinks,
        activityLog,
        reviewQueue,
        completedWarRooms,
        completedAdrs,
      },
      null,
      2
    );
  }, [
    profile,
    lessonStatus,
    solvedExercises,
    mysterySolved,
    solvedProblems,
    bookmarkedProblems,
    problemNotes,
    projectChecklist,
    projectLinks,
    activityLog,
    reviewQueue,
    completedWarRooms,
    completedAdrs,
  ]);

  const importProgressJson = useCallback(
    (raw: string): boolean => {
      try {
        const data = JSON.parse(raw);
        if (data.lessonStatus && typeof data.lessonStatus === "object") {
          setLessonStatus(data.lessonStatus);
          safeWrite(K_STATUS, data.lessonStatus);
        }
        if (Array.isArray(data.solvedExercises)) {
          setSolvedExercises(data.solvedExercises);
          safeWrite(K_EX, data.solvedExercises);
        }
        if (Array.isArray(data.mysterySolved)) {
          setMysterySolved(data.mysterySolved);
          safeWrite(K_MYSTERY, data.mysterySolved);
        }
        if (Array.isArray(data.solvedProblems)) {
          setSolvedProblems(data.solvedProblems);
          safeWrite(K_PROB_SOLVED, data.solvedProblems);
        }
        if (Array.isArray(data.bookmarkedProblems)) {
          setBookmarkedProblems(data.bookmarkedProblems);
          safeWrite(K_PROB_SAVED, data.bookmarkedProblems);
        }
        if (
          data.problemNotes &&
          typeof data.problemNotes === "object" &&
          !Array.isArray(data.problemNotes)
        ) {
          setProblemNotes(data.problemNotes);
          safeWrite(K_PROB_NOTES, data.problemNotes);
        }
        if (data.projectChecklist && typeof data.projectChecklist === "object") {
          setProjectChecklist(data.projectChecklist);
          safeWrite(K_PROJ_CHECK, data.projectChecklist);
        }
        if (data.projectLinks && typeof data.projectLinks === "object") {
          setProjectLinks(data.projectLinks);
          safeWrite(K_PROJ_LINKS, data.projectLinks);
        }
        if (data.activityLog && typeof data.activityLog === "object") {
          setActivityLog(data.activityLog);
          safeWrite(K_ACTIVITY, data.activityLog);
        }
        if (Array.isArray(data.reviewQueue)) {
          setReviewQueue(data.reviewQueue);
          safeWrite(K_REVIEW, data.reviewQueue);
          setNowMs(Date.now());
        }
        if (Array.isArray(data.completedWarRooms)) {
          setCompletedWarRooms(data.completedWarRooms);
          safeWrite(K_WAR_ROOMS, data.completedWarRooms);
        }
        if (Array.isArray(data.completedAdrs)) {
          setCompletedAdrs(data.completedAdrs);
          safeWrite(K_ADRS, data.completedAdrs);
        }
        if (data.profile && typeof data.profile === "object") {
          const p = { ...DEFAULT_PROFILE, ...data.profile };
          setProfile(p);
          safeWrite(K_PROFILE, p);
        }
        return true;
      } catch {
        return false;
      }
    },
    [
      setActivityLog,
      setBookmarkedProblems,
      setCompletedAdrs,
      setCompletedWarRooms,
      setLessonStatus,
      setMysterySolved,
      setProblemNotes,
      setProfile,
      setProjectChecklist,
      setProjectLinks,
      setReviewQueue,
      setSolvedExercises,
      setSolvedProblems,
    ]
  );

  const resetProgress = useCallback(() => {
    setLessonStatus({});
    setSolvedExercises([]);
    setMysterySolved([]);
    setSolvedProblems([]);
    setBookmarkedProblems([]);
    setProblemNotes({});
    setProjectChecklist({});
    setProjectLinks({});
    setActivityLog({});
    setReviewQueue([]);
    setCompletedWarRooms([]);
    setCompletedAdrs([]);
    [
      K_STATUS,
      K_OLD_DONE,
      K_EX,
      K_MYSTERY,
      K_PROB_SOLVED,
      K_PROB_SAVED,
      K_PROB_NOTES,
      K_PROJ_CHECK,
      K_PROJ_LINKS,
      K_ACTIVITY,
      K_REVIEW,
      K_WAR_ROOMS,
      K_ADRS,
    ].forEach((k) => {
      try {
        localStorage.removeItem(k);
      } catch {}
    });
  }, [
    setActivityLog,
    setBookmarkedProblems,
    setCompletedAdrs,
    setCompletedWarRooms,
    setLessonStatus,
    setMysterySolved,
    setProblemNotes,
    setProjectChecklist,
    setProjectLinks,
    setReviewQueue,
    setSolvedExercises,
    setSolvedProblems,
  ]);

  const setDailyMinGoal = useCallback(
    (g: DailyMinGoal) => {
      setDailyMinGoalState(g);
      try {
        localStorage.setItem(K_DAILY_MIN, g);
      } catch {}
    },
    [setDailyMinGoalState],
  );

  const setImplementationIntention = useCallback(
    (text: string) => {
      setImplementationIntentionState(text);
      try {
        localStorage.setItem(K_INTENTION, text);
      } catch {}
    },
    [setImplementationIntentionState],
  );

  const recordActiveRep = useCallback(
    (kind: "build" | "error" | "rebuild" | "vary") => {
      const key = todayIsoKey();
      const prev = activeRepsRef.current[key] ?? EMPTY_REPS;
      const nextDay: ActiveDayReps = {
        builds: prev.builds + (kind === "build" ? 1 : 0),
        errorsDiagnosed: prev.errorsDiagnosed + (kind === "error" ? 1 : 0),
        rebuilds: prev.rebuilds + (kind === "rebuild" ? 1 : 0),
        variations: prev.variations + (kind === "vary" ? 1 : 0),
      };
      const next = { ...activeRepsRef.current, [key]: nextDay };
      setActiveRepsLog(next);
      safeWrite(K_ACTIVE_REPS, next);
    },
    [activeRepsRef, setActiveRepsLog],
  );

  const toggleRestDayToday = useCallback(() => {
    const today = todayIsoKey();
    const cur = restDaysRef.current;
    const next = cur.includes(today)
      ? cur.filter((d) => d !== today)
      : [...cur, today];
    setRestDaysUsed(next);
    safeWrite(K_REST_DAYS, next);
  }, [restDaysRef, setRestDaysUsed]);

  const togglePracticeLoopStep = useCallback(
    (key: string, step: PracticeLoopStep) => {
      const cur = practiceLoopRef.current[key] ?? [];
      const has = cur.includes(step);
      const nextSteps = has ? cur.filter((s) => s !== step) : [...cur, step];
      const next = { ...practiceLoopRef.current, [key]: nextSteps };
      setPracticeLoopLog(next);
      safeWrite(K_LOOP_LOG, next);
      if (!has) {
        if (step === "build") recordActiveRep("build");
        else if (step === "stuck" || step === "investigate" || step === "fix") recordActiveRep("error");
        else if (step === "rebuild") recordActiveRep("rebuild");
        else if (step === "vary") recordActiveRep("vary");
      }
    },
    [practiceLoopRef, setPracticeLoopLog, recordActiveRep],
  );

  const toggleMicroBuildDone = useCallback(
    (slug: string) => {
      const cur = microBuildsRef.current;
      const has = cur.includes(slug);
      const next = has ? cur.filter((s) => s !== slug) : [...cur, slug];
      setMicroBuildsDone(next);
      safeWrite(K_MICRO_BUILDS, next);
      if (!has) {
        recordActiveRep("build");
      }
    },
    [microBuildsRef, setMicroBuildsDone, recordActiveRep],
  );

  const completedLessons = Object.entries(lessonStatus)
    .filter(([, v]) => v === "done")
    .map(([k]) => k);
  const { current: currentStreak, best: bestStreak } = calcStreaks(activityLog);
  const builderDayNumber = mounted ? calcBuilderDay(builderStartDate) : 1;
  const dueReviewItems = mounted
    ? reviewQueue.filter((item) => item.nextReviewAt <= nowMs)
    : [];
  const pendingSyncCount = user
    ? operationsForUser(syncQueue, user.id).length
    : 0;

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        bnFont,
        setBnFont,
        readerScale,
        setReaderScale,
        theme,
        toggleTheme,
        codeLang,
        setCodeLang,
        lessonStatus,
        completedLessons,
        setLessonStatusValue,
        markLessonComplete,
        toggleLessonComplete,
        solvedExercises,
        mysterySolved,
        recordExerciseSolved,
        reviewQueue,
        dueReviewItems,
        recordQuizResult,
        answerReviewItem,
        completedWarRooms,
        markWarRoomComplete,
        completedAdrs,
        markAdrComplete,
        solvedProblems,
        bookmarkedProblems,
        problemNotes,
        toggleProblemSolved,
        toggleProblemBookmark,
        saveProblemNote,
        projectChecklist,
        projectLinks,
        toggleProjectStep,
        setProjectLink,
        activityLog,
        currentStreak,
        bestStreak,
        dailyMinGoal,
        setDailyMinGoal,
        implementationIntention,
        setImplementationIntention,
        restDaysUsed,
        toggleRestDayToday,
        practiceLoopLog,
        togglePracticeLoopStep,
        activeRepsLog,
        recordActiveRep,
        microBuildsDone,
        toggleMicroBuildDone,
        builderStartDate,
        builderDayNumber,
        profile,
        updateProfile,
        user,
        authEnabled: isSupabaseConfigured,
        signOut,
        syncStatus,
        pendingSyncCount,
        lastSyncedAt,
        retrySync,
        exportProgressJson,
        importProgressJson,
        resetProgress,
        mounted,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
