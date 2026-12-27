"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import type { User } from "@supabase/supabase-js";
import type {
  CodeLang,
  Lang,
  LessonStatus,
  QuizQuestion,
  ReviewItem,
  Theme,
  UserProfile,
} from "@/types/content";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

interface AppContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggleLang: () => void;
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

  // Account & Profile (Guest localStorage + optional Supabase sync)
  profile: UserProfile;
  updateProfile: (patch: Partial<UserProfile>) => void;
  user: User | null;
  authEnabled: boolean;
  signOut: () => Promise<void>;

  // Backup / Reset
  exportProgressJson: () => string;
  importProgressJson: (raw: string) => boolean;
  resetProgress: () => void;
  mounted: boolean;
}

const AppContext = createContext<AppContextValue | null>(null);

const K_LANG = "syslearn_lang";
const K_THEME = "syslearn_theme";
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

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("bn");
  const [theme, setThemeState] = useState<Theme>("dark");
  const [codeLang, setCodeLangState] = useState<CodeLang>("c");
  const [lessonStatus, setLessonStatus] = useState<Record<string, LessonStatus>>({});
  const [solvedExercises, setSolvedExercises] = useState<string[]>([]);
  const [mysterySolved, setMysterySolved] = useState<string[]>([]);
  const [solvedProblems, setSolvedProblems] = useState<string[]>([]);
  const [bookmarkedProblems, setBookmarkedProblems] = useState<string[]>([]);
  const [problemNotes, setProblemNotes] = useState<Record<string, string>>({});
  const [projectChecklist, setProjectChecklist] = useState<Record<string, string[]>>({});
  const [projectLinks, setProjectLinks] = useState<Record<string, string>>({});
  const [activityLog, setActivityLog] = useState<Record<string, number>>({});
  const [reviewQueue, setReviewQueue] = useState<ReviewItem[]>([]);
  const [completedWarRooms, setCompletedWarRooms] = useState<string[]>([]);
  const [completedAdrs, setCompletedAdrs] = useState<string[]>([]);
  const [nowMs, setNowMs] = useState<number>(0);
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [user, setUser] = useState<User | null>(null);
  const [mounted, setMounted] = useState(false);

  // Hydrate from localStorage
  useEffect(() => {
    try {
      const sLang = localStorage.getItem(K_LANG) as Lang | null;
      if (sLang === "bn" || sLang === "en") setLangState(sLang);

      const sTheme = localStorage.getItem(K_THEME) as Theme | null;
      if (sTheme === "light" || sTheme === "dark") {
        setThemeState(sTheme);
        document.documentElement.classList.toggle("dark", sTheme === "dark");
      } else {
        document.documentElement.classList.add("dark");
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
    } catch {
      document.documentElement.classList.add("dark");
    }
    setNowMs(Date.now());
    setMounted(true);
    const timer = window.setInterval(() => setNowMs(Date.now()), 60000);
    return () => window.clearInterval(timer);
  }, []);

  // Optional Supabase auth listener & full initial pull
  useEffect(() => {
    if (!supabase) return;
    const sb = supabase;

    const pullRemoteData = async (nextUser: User) => {
      const uid = nextUser.id;
      try {
        const [profRes, lessonRes, exRes, projRes, actRes, probRes] = await Promise.all([
          sb.from("profiles").select("*").eq("id", uid).maybeSingle(),
          sb.from("lesson_progress").select("lesson_slug, status").eq("user_id", uid),
          sb.from("exercise_attempts").select("exercise_id, is_mystery, passed").eq("user_id", uid),
          sb.from("project_progress").select("project_slug, github_url, completed_steps").eq("user_id", uid),
          sb.from("daily_activity").select("activity_date, actions_count").eq("user_id", uid),
          sb.from("problem_progress").select("problem_slug, solved, bookmarked, note").eq("user_id", uid),
        ]);

        if (profRes.data) {
          const p: UserProfile = {
            username: profRes.data.username,
            displayName: profRes.data.display_name,
            bio: profRes.data.bio,
            targetRole: profRes.data.target_role,
            isPublic: profRes.data.is_public,
          };
          setProfile(p);
          safeWrite(K_PROFILE, p);
        }

        if (lessonRes.data && lessonRes.data.length > 0) {
          setLessonStatus((prev) => {
            const next = { ...prev };
            for (const row of lessonRes.data) {
              if (row.status === "learning" || row.status === "done" || row.status === "skip") {
                next[row.lesson_slug] = row.status;
              }
            }
            safeWrite(K_STATUS, next);
            safeWrite(
              K_OLD_DONE,
              Object.entries(next)
                .filter(([, v]) => v === "done")
                .map(([k]) => k)
            );
            return next;
          });
        }

        if (exRes.data && exRes.data.length > 0) {
          const solved = exRes.data.filter((r) => r.passed).map((r) => r.exercise_id);
          const mystery = exRes.data.filter((r) => r.passed && r.is_mystery).map((r) => r.exercise_id);
          if (solved.length > 0) {
            setSolvedExercises((prev) => {
              const next = Array.from(new Set([...prev, ...solved]));
              safeWrite(K_EX, next);
              return next;
            });
          }
          if (mystery.length > 0) {
            setMysterySolved((prev) => {
              const next = Array.from(new Set([...prev, ...mystery]));
              safeWrite(K_MYSTERY, next);
              return next;
            });
          }
        }

        if (projRes.data && projRes.data.length > 0) {
          setProjectChecklist((prev) => {
            const next = { ...prev };
            for (const row of projRes.data) {
              if (Array.isArray(row.completed_steps)) {
                next[row.project_slug] = Array.from(
                  new Set([...(next[row.project_slug] ?? []), ...row.completed_steps])
                );
              }
            }
            safeWrite(K_PROJ_CHECK, next);
            return next;
          });
          setProjectLinks((prev) => {
            const next = { ...prev };
            for (const row of projRes.data) {
              if (row.github_url) next[row.project_slug] = row.github_url;
            }
            safeWrite(K_PROJ_LINKS, next);
            return next;
          });
        }

        if (actRes.data && actRes.data.length > 0) {
          setActivityLog((prev) => {
            const next = { ...prev };
            for (const row of actRes.data) {
              next[row.activity_date] = Math.max(next[row.activity_date] ?? 0, row.actions_count ?? 0);
            }
            safeWrite(K_ACTIVITY, next);
            return next;
          });
        }

        if (probRes.data && probRes.data.length > 0) {
          const remoteSolved = probRes.data.filter((r) => r.solved).map((r) => r.problem_slug);
          const remoteSaved = probRes.data.filter((r) => r.bookmarked).map((r) => r.problem_slug);
          if (remoteSolved.length > 0) {
            setSolvedProblems((prev) => {
              const next = Array.from(new Set([...prev, ...remoteSolved]));
              safeWrite(K_PROB_SOLVED, next);
              return next;
            });
          }
          if (remoteSaved.length > 0) {
            setBookmarkedProblems((prev) => {
              const next = Array.from(new Set([...prev, ...remoteSaved]));
              safeWrite(K_PROB_SAVED, next);
              return next;
            });
          }
          setProblemNotes((prev) => {
            const next = { ...prev };
            for (const row of probRes.data) {
              if (row.note) next[row.problem_slug] = row.note;
            }
            safeWrite(K_PROB_NOTES, next);
            return next;
          });
        }
      } catch (err) {
        console.warn("Supabase initial sync skipped:", err);
      }
    };

    sb.auth.getSession().then(({ data }) => {
      const nextUser = data.session?.user ?? null;
      setUser(nextUser);
      if (nextUser) void pullRemoteData(nextUser);
    });
    const { data: sub } = sb.auth.onAuthStateChange((_ev, session) => {
      const nextUser = session?.user ?? null;
      setUser(nextUser);
      if (nextUser) void pullRemoteData(nextUser);
    });
    return () => {
      sub.subscription.unsubscribe();
    };
  }, []);

  const bumpActivity = useCallback(() => {
    const key = todayKey();
    setActivityLog((prev) => {
      const next = { ...prev, [key]: (prev[key] ?? 0) + 1 };
      safeWrite(K_ACTIVITY, next);
      if (supabase && user) {
        void supabase
          .from("daily_activity")
          .upsert({
            user_id: user.id,
            activity_date: key,
            actions_count: next[key],
          })
          .then(({ error }) => {
            if (error) console.warn("daily_activity sync failed:", error.message);
          });
      }
      return next;
    });
  }, [user]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    safeWrite(K_LANG, l);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => {
      const next: Lang = prev === "bn" ? "en" : "bn";
      safeWrite(K_LANG, next);
      return next;
    });
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: Theme = prev === "dark" ? "light" : "dark";
      document.documentElement.classList.toggle("dark", next === "dark");
      safeWrite(K_THEME, next);
      return next;
    });
  }, []);

  const setCodeLang = useCallback((c: CodeLang) => {
    setCodeLangState(c);
    safeWrite(K_CODE, c);
  }, []);

  const setLessonStatusValue = useCallback(
    (slug: string, status: LessonStatus | null) => {
      setLessonStatus((prev) => {
        const next = { ...prev };
        if (status === null) delete next[slug];
        else next[slug] = status;
        safeWrite(K_STATUS, next);
        safeWrite(
          K_OLD_DONE,
          Object.entries(next)
            .filter(([, v]) => v === "done")
            .map(([k]) => k)
        );
        if (supabase && user) {
          if (status === null) {
            void supabase
              .from("lesson_progress")
              .delete()
              .match({ user_id: user.id, lesson_slug: slug })
              .then(({ error }) => {
                if (error) console.warn("lesson_progress delete failed:", error.message);
              });
          } else {
            void supabase
              .from("lesson_progress")
              .upsert({
                user_id: user.id,
                lesson_slug: slug,
                status,
                updated_at: new Date().toISOString(),
              })
              .then(({ error }) => {
                if (error) console.warn("lesson_progress upsert failed:", error.message);
              });
          }
        }
        return next;
      });
      if (status === "done" || status === "learning") bumpActivity();
    },
    [bumpActivity, user]
  );

  const markLessonComplete = useCallback(
    (slug: string) => setLessonStatusValue(slug, "done"),
    [setLessonStatusValue]
  );

  const toggleLessonComplete = useCallback(
    (slug: string) => {
      const curr = lessonStatus[slug];
      setLessonStatusValue(slug, curr === "done" ? null : "done");
    },
    [lessonStatus, setLessonStatusValue]
  );

  const recordExerciseSolved = useCallback(
    (id: string, tier: string, isMystery = false) => {
      setSolvedExercises((prev) => {
        if (prev.includes(id)) return prev;
        const next = [...prev, id];
        safeWrite(K_EX, next);
        return next;
      });
      if (isMystery) {
        setMysterySolved((prev) => {
          if (prev.includes(id)) return prev;
          const next = [...prev, id];
          safeWrite(K_MYSTERY, next);
          return next;
        });
      }
      if (supabase && user) {
        void supabase
          .from("exercise_attempts")
          .upsert({
            user_id: user.id,
            exercise_id: id,
            tier,
            is_mystery: isMystery,
            passed: true,
            solved_at: new Date().toISOString(),
          })
          .then(({ error }) => {
            if (error) console.warn("exercise_attempts upsert failed:", error.message);
          });
      }
      bumpActivity();
    },
    [bumpActivity, user]
  );

  const recordQuizResult = useCallback(
    (q: QuizQuestion, lessonSlug: string, isCorrect: boolean) => {
      const now = Date.now();
      setNowMs(now);
      setReviewQueue((prev) => {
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
          if (idx < 0) return prev;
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
        safeWrite(K_REVIEW, next);
        return next;
      });
    },
    []
  );

  const answerReviewItem = useCallback(
    (quizId: string, isCorrect: boolean) => {
      const now = Date.now();
      setNowMs(now);
      setReviewQueue((prev) => {
        const idx = prev.findIndex((item) => item.quizId === quizId);
        if (idx < 0) return prev;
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
        safeWrite(K_REVIEW, next);
        return next;
      });
      bumpActivity();
    },
    [bumpActivity]
  );

  const markWarRoomComplete = useCallback(
    (slug: string) => {
      setCompletedWarRooms((prev) => {
        if (prev.includes(slug)) return prev;
        const next = [...prev, slug];
        safeWrite(K_WAR_ROOMS, next);
        return next;
      });
      bumpActivity();
    },
    [bumpActivity]
  );

  const markAdrComplete = useCallback(
    (slug: string) => {
      setCompletedAdrs((prev) => {
        if (prev.includes(slug)) return prev;
        const next = [...prev, slug];
        safeWrite(K_ADRS, next);
        return next;
      });
      bumpActivity();
    },
    [bumpActivity]
  );

  const toggleProblemSolved = useCallback(
    (slug: string, forceSolved?: boolean) => {
      const isSolved = solvedProblems.includes(slug);
      const nextSolved = forceSolved !== undefined ? forceSolved : !isSolved;
      setSolvedProblems((prev) => {
        const exists = prev.includes(slug);
        if (nextSolved && exists) return prev;
        if (!nextSolved && !exists) return prev;
        const next = nextSolved ? [...prev, slug] : prev.filter((s) => s !== slug);
        safeWrite(K_PROB_SOLVED, next);
        return next;
      });
      if (supabase && user) {
        void supabase
          .from("problem_progress")
          .upsert({
            user_id: user.id,
            problem_slug: slug,
            solved: nextSolved,
            bookmarked: bookmarkedProblems.includes(slug),
            note: problemNotes[slug] ?? "",
            updated_at: new Date().toISOString(),
          })
          .then(({ error }) => {
            if (error) console.warn("problem_progress solved sync failed:", error.message);
          });
      }
      if (!isSolved && nextSolved) bumpActivity();
    },
    [solvedProblems, bookmarkedProblems, problemNotes, bumpActivity, user]
  );

  const toggleProblemBookmark = useCallback(
    (slug: string) => {
      const nextBookmarked = !bookmarkedProblems.includes(slug);
      setBookmarkedProblems((prev) => {
        const next = prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug];
        safeWrite(K_PROB_SAVED, next);
        return next;
      });
      if (supabase && user) {
        void supabase
          .from("problem_progress")
          .upsert({
            user_id: user.id,
            problem_slug: slug,
            solved: solvedProblems.includes(slug),
            bookmarked: nextBookmarked,
            note: problemNotes[slug] ?? "",
            updated_at: new Date().toISOString(),
          })
          .then(({ error }) => {
            if (error) console.warn("problem_progress bookmark sync failed:", error.message);
          });
      }
    },
    [bookmarkedProblems, solvedProblems, problemNotes, user]
  );

  const saveProblemNote = useCallback(
    (slug: string, note: string) => {
      setProblemNotes((prev) => {
        const next = { ...prev };
        if (note.length === 0) delete next[slug];
        else next[slug] = note;
        safeWrite(K_PROB_NOTES, next);
        return next;
      });
      if (supabase && user) {
        void supabase
          .from("problem_progress")
          .upsert({
            user_id: user.id,
            problem_slug: slug,
            solved: solvedProblems.includes(slug),
            bookmarked: bookmarkedProblems.includes(slug),
            note,
            updated_at: new Date().toISOString(),
          })
          .then(({ error }) => {
            if (error) console.warn("problem_progress note sync failed:", error.message);
          });
      }
    },
    [solvedProblems, bookmarkedProblems, user]
  );

  const toggleProjectStep = useCallback(
    (slug: string, stepKey: string) => {
      setProjectChecklist((prev) => {
        const list = prev[slug] ?? [];
        const updated = list.includes(stepKey) ? list.filter((x) => x !== stepKey) : [...list, stepKey];
        const next = { ...prev, [slug]: updated };
        safeWrite(K_PROJ_CHECK, next);
        if (supabase && user) {
          void supabase
            .from("project_progress")
            .upsert({
              user_id: user.id,
              project_slug: slug,
              completed_steps: updated,
              github_url: projectLinks[slug] ?? "",
              updated_at: new Date().toISOString(),
            })
            .then(({ error }) => {
              if (error) console.warn("project_progress sync failed:", error.message);
            });
        }
        return next;
      });
      bumpActivity();
    },
    [bumpActivity, projectLinks, user]
  );

  const setProjectLink = useCallback(
    (slug: string, url: string) => {
      setProjectLinks((prev) => {
        const next = { ...prev, [slug]: url };
        safeWrite(K_PROJ_LINKS, next);
        if (supabase && user) {
          void supabase
            .from("project_progress")
            .upsert({
              user_id: user.id,
              project_slug: slug,
              github_url: url,
              completed_steps: projectChecklist[slug] ?? [],
              updated_at: new Date().toISOString(),
            })
            .then(({ error }) => {
              if (error) console.warn("project_progress link sync failed:", error.message);
            });
        }
        return next;
      });
    },
    [projectChecklist, user]
  );

  const updateProfile = useCallback(
    (patch: Partial<UserProfile>) => {
      setProfile((prev) => {
        const next = { ...prev, ...patch };
        safeWrite(K_PROFILE, next);
        if (supabase && user && next.username.length >= 3) {
          void supabase
            .from("profiles")
            .upsert({
              id: user.id,
              username: next.username,
              display_name: next.displayName,
              bio: next.bio,
              target_role: next.targetRole,
              is_public: next.isPublic,
              updated_at: new Date().toISOString(),
            })
            .then(({ error }) => {
              if (error) console.warn("profiles upsert failed:", error.message);
            });
        }
        return next;
      });
    },
    [user]
  );

  const signOut = useCallback(async () => {
    if (supabase) await supabase.auth.signOut();
    setUser(null);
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

  const importProgressJson = useCallback((raw: string): boolean => {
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
      if (data.problemNotes && typeof data.problemNotes === "object" && !Array.isArray(data.problemNotes)) {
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
  }, []);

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
  }, []);

  const completedLessons = Object.entries(lessonStatus)
    .filter(([, v]) => v === "done")
    .map(([k]) => k);
  const { current: currentStreak, best: bestStreak } = calcStreaks(activityLog);
  const dueReviewItems = mounted
    ? reviewQueue.filter((item) => item.nextReviewAt <= nowMs)
    : [];

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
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
        profile,
        updateProfile,
        user,
        authEnabled: isSupabaseConfigured,
        signOut,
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
