import { randomBytes, randomInt, randomUUID } from "node:crypto";
import type { BiText } from "@/types/content";
import type {
  AdminOverviewStats,
  BookingStatus,
  CertificateRecord,
  CertificateStatus,
  CertificateTier,
  ExamConfig,
  ExamDifficulty,
  ExamQuestionAdmin,
  ExamQuestionPublic,
  ExamReviewItem,
  ExamSubmitResponse,
  MentorshipBooking,
  MentorshipPlan,
  PaymentMethod,
  PromoBanner,
} from "@/types/certification";
import { COURSES, getCourseBySlug, getCourseLessonSlugs } from "@/data/courses";
import { ALL_LESSONS } from "@/data/lessons";
import { EXERCISES } from "@/data/exercises";
import { FLAGSHIP_EXTRA_QUESTIONS } from "@/data/exams/flagshipExtraQuestions";

if (typeof window !== "undefined") {
  throw new Error("exam-fallback.ts is server-only and cannot be imported on the client.");
}

export const PAYMENT_INSTRUCTIONS = {
  bkash: {
    label: "bKash (Personal / Send Money)",
    number: process.env.NEXT_PUBLIC_BKASH_NUMBER ?? "01700-000000",
    noteBn: "Send Money করে TrxID ও প্রেরকের নম্বর নিচে দাও।",
    noteEn: "Use Send Money and enter the TrxID and sender number below.",
  },
  nagad: {
    label: "Nagad (Personal / Send Money)",
    number: process.env.NEXT_PUBLIC_NAGAD_NUMBER ?? "01700-000000",
    noteBn: "Nagad Send Money করে TrxID সাবমিট করো।",
    noteEn: "Use Nagad Send Money and submit your TrxID below.",
  },
  bank: {
    label: "Bank Transfer / NPSB / BEFTN",
    number: process.env.NEXT_PUBLIC_BANK_ACCOUNT ?? "LearnCS BD · A/C 0000-0000-0000 (City Bank)",
    noteBn: "ব্যাংক ট্রান্সফার রেফারেন্স নম্বর TrxID ঘরে দাও।",
    noteEn: "Enter your bank transfer reference number in the TrxID field.",
  },
};

export interface FallbackAttemptRecord {
  id: string;
  userId: string | null;
  recipientName: string;
  courseSlug: string;
  questionIds: string[];
  optionShuffles: Record<string, number[]>;
  answers: Record<string, number>;
  scorePercent: number;
  correctCount: number;
  totalQuestions: number;
  passPercent: number;
  maxTabSwitches: number;
  passed: boolean;
  tabSwitchCount: number;
  status: "in_progress" | "submitted" | "expired" | "flagged";
  startedAt: string;
  expiresAt: string;
  submittedAt: string | null;
}

interface FallbackStore {
  initialized: boolean;
  questions: ExamQuestionAdmin[];
  configs: Map<string, ExamConfig>;
  attempts: Map<string, FallbackAttemptRecord>;
  certificates: Map<string, CertificateRecord>;
  plans: MentorshipPlan[];
  bookings: MentorshipBooking[];
  banners: PromoBanner[];
}

declare global {
  var __learncsFallbackStore: FallbackStore | undefined;
}

export function getCourseTitle(courseSlug: string): BiText {
  const course = getCourseBySlug(courseSlug);
  if (course) return course.title;
  return {
    bn: courseSlug,
    en: courseSlug
      .split("-")
      .map((part) => (part ? part[0].toUpperCase() + part.slice(1) : part))
      .join(" "),
  };
}

export function defaultExamConfig(courseSlug: string): ExamConfig {
  return {
    courseSlug,
    isEnabled: true,
    questionCount: 35,
    passPercent: 75,
    durationMinutes: 35,
    minCourseProgressPercent: 80,
    cooldownHours: 12,
    maxTabSwitches: 5,
    proInterviewPriceBdt: 1500,
    proInterviewPriceUsd: 19,
    updatedAt: new Date().toISOString(),
  };
}

export function generateCertCode(): string {
  const year = new Date().getUTCFullYear();
  const hex = randomBytes(4).toString("hex").toUpperCase();
  return `LCS-${year}-${hex}`;
}

export function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = randomInt(0, i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

export function toPublicQuestion(
  q: ExamQuestionAdmin,
  shuffleOrder?: number[],
): ExamQuestionPublic {
  const options = shuffleOrder
    ? shuffleOrder.map((origIdx) => q.options[origIdx]).filter(Boolean)
    : q.options;

  return {
    id: q.id,
    courseSlug: q.courseSlug,
    moduleTag: q.moduleTag,
    difficulty: q.difficulty,
    question: q.question,
    options,
    codeLang: q.codeLang,
    codeSnippet: q.codeSnippet,
  };
}

function buildDefaultPlans(): MentorshipPlan[] {
  return [
    {
      id: "plan-career-roadmap-audit",
      slug: "career-roadmap-audit",
      title: {
        bn: "১-অন-১ ক্যারিয়ার ও রোডম্যাপ অডিট",
        en: "1-on-1 Career & Roadmap Audit",
      },
      description: {
        bn: "তোমার CV, GitHub প্রোফাইল ও বর্তমান স্কিল যাচাই করে পরবর্তী ৬ মাসের বাস্তবসম্মত ইঞ্জিনিয়ারিং রোডম্যাপ তৈরি করে দেওয়া হবে।",
        en: "Live review of your CV, GitHub portfolio, and current skill level with a tailored 6-month engineering roadmap.",
      },
      planType: "mentorship",
      durationLabel: { bn: "৪৫ মিনিট · লাইভ Zoom", en: "45 min · Live Zoom" },
      priceBdt: 1000,
      priceUsd: 12,
      features: [
        { bn: "৪৫ মিনিট ১-অন-১ লাইভ Zoom সেশন", en: "45-minute 1-on-1 live Zoom session" },
        { bn: "CV, GitHub ও প্রোজেক্ট আর্কিটেকচার রিভিউ", en: "CV, GitHub & project architecture audit" },
        { bn: "কাস্টম ৬-মাসের স্টাডি ও ইন্টারভিউ রোডম্যাপ", en: "Custom 6-month study & interview roadmap" },
        { bn: "সেশনের পরে লিখিত অ্যাকশন-প্ল্যান নোট", en: "Written action-plan summary after the call" },
      ],
      calLink: null,
      isActive: true,
      sortOrder: 1,
    },
    {
      id: "plan-monthly-engineering-mentorship",
      slug: "monthly-engineering-mentorship",
      title: {
        bn: "মাসিক ১-অন-১ ইঞ্জিনিয়ারিং মেন্টরশিপ",
        en: "Monthly 1-on-1 Engineering Mentorship",
      },
      description: {
        bn: "প্রতি সপ্তাহে লাইভ ১-অন-১ কল, কোড ও PR রিভিউ, সিস্টেম ডিজাইন মক ইন্টারভিউ এবং ডাইরেক্ট WhatsApp/Discord গাইডেন্স।",
        en: "Weekly live 1-on-1 coaching calls, deep code/PR reviews, system design mock interviews, and direct async guidance.",
      },
      planType: "mentorship",
      durationLabel: { bn: "৪টি সাপ্তাহিক কল · ১ মাস", en: "4 Weekly Calls · 1 Month" },
      priceBdt: 5000,
      priceUsd: 59,
      features: [
        { bn: "প্রতি সপ্তাহে ১টি করে মাসে ৪টি লাইভ Zoom কল", en: "4 live weekly Zoom mentorship calls per month" },
        { bn: "রিয়েল প্রোজেক্ট কোড রিভিউ ও PR ফিডব্যাক", en: "Hands-on project code review & PR feedback" },
        { bn: "DSA ও System Design মক ইন্টারভিউ প্র্যাকটিস", en: "DSA & System Design mock interview drills" },
        { bn: "সরাসরি প্রাইভেট WhatsApp/Discord সাপোর্ট", en: "Direct private WhatsApp/Discord support" },
      ],
      calLink: null,
      isActive: true,
      sortOrder: 2,
    },
    {
      id: "plan-live-interview-cert",
      slug: "live-interview-cert",
      title: {
        bn: "লাইভ Zoom ইন্টারভিউ ও প্রো গোল্ড সার্টিফিকেট",
        en: "Live Zoom Interview & Pro Gold Certificate",
      },
      description: {
        bn: "অনলাইন এক্সামের পর সরাসরি লাইভ Zoom টেকনিক্যাল ইন্টারভিউ ও প্রোক্টরড অ্যাসেসমেন্ট — পাস করলে গোল্ড সিল ভেরিফায়েড সার্টিফিকেট।",
        en: "Proctored live Zoom technical interview & deep code defense after the online exam — earn the Gold Seal Verified Certificate.",
      },
      planType: "live_interview_cert",
      durationLabel: {
        bn: "৪৫ মিনিট · লাইভ প্রোক্টরড ইন্টারভিউ",
        en: "45 min · Live Proctored Interview",
      },
      priceBdt: 1500,
      priceUsd: 19,
      features: [
        { bn: "৪৫ মিনিট লাইভ Zoom টেকনিক্যাল ও কোড ডিফেন্স ইন্টারভিউ", en: "45-min live Zoom technical & code defense interview" },
        { bn: "প্রিমিয়াম গোল্ড সিল সার্টিফিকেট (/verify/[code])", en: "Premium Gold Seal Certificate (/verify/[code])" },
        { bn: "ইন্টারভিউয়ার স্কোর ও বিস্তারিত স্কিল ফিডব্যাক রিপোর্ট", en: "Interviewer score & written technical feedback" },
        { bn: "LinkedIn ভেরিফিকেশন + Open Badges 3.0 JSON-LD", en: "LinkedIn verification + Open Badges 3.0 JSON-LD" },
      ],
      calLink: null,
      isActive: true,
      sortOrder: 3,
    },
  ];
}

function buildDefaultBanners(): PromoBanner[] {
  return [
    {
      id: "banner-mentorship-rail",
      placement: "course_right_rail",
      targetCourseSlug: null,
      badge: { bn: "১-অন-১ মেন্টরশিপ", en: "1-ON-1 MENTORSHIP" },
      title: {
        bn: "সিনিয়র ইঞ্জিনিয়ারের সাথে সরাসরি গাইডেন্স নাও",
        en: "Accelerate with 1-on-1 Engineering Mentorship",
      },
      body: {
        bn: "কোর্স ১০০% ফ্রি। রোডম্যাপ অডিট, কোড রিভিউ ও ইন্টারভিউ প্রিপারেশনের জন্য লাইভ মেন্টরশিপ বুক করো।",
        en: "Courses stay 100% free. Book live 1-on-1 coaching for roadmap audits, PR reviews & interview prep.",
      },
      ctaLabel: { bn: "মেন্টরশিপ দেখো", en: "Explore Mentorship" },
      ctaHref: "/mentorship",
      accent: "emerald",
      isActive: true,
      priority: 1,
    },
    {
      id: "banner-gold-cert-rail",
      placement: "course_right_rail",
      targetCourseSlug: null,
      badge: { bn: "গোল্ড সিল সার্টিফিকেট", en: "GOLD SEAL CERT" },
      title: {
        bn: "লাইভ Zoom ইন্টারভিউ ভেরিফায়েড সার্টিফিকেট",
        en: "Earn the Live Zoom Interview Gold Seal",
      },
      body: {
        bn: "রিক্রুটারদের কাছে দক্ষতা প্রমাণ করো — লাইভ প্রোক্টরড ইন্টারভিউ পাস করে গোল্ড সিল সার্টিফিকেট নাও।",
        en: "Stand out to recruiters with a live proctored Zoom technical interview & Gold Seal verification.",
      },
      ctaLabel: { bn: "স্লট বুক করো", en: "Book Live Interview" },
      ctaHref: "/mentorship?plan=live-interview-cert",
      accent: "amber",
      isActive: true,
      priority: 2,
    },
    {
      id: "banner-free-exam-rail",
      placement: "course_right_rail",
      targetCourseSlug: null,
      badge: { bn: "ফ্রি ভেরিফায়েড এক্সাম", en: "FREE FINAL EXAM" },
      title: {
        bn: "অনলাইন এক্সাম দিয়ে ফ্রি সার্টিফিকেট নাও",
        en: "Pass the Final Exam, Get Certified Free",
      },
      body: {
        bn: "৮০% লেসন শেষ করে ৩৫টি র‍্যান্ডম MCQ এক্সামে ৭৫%+ স্কোর করো — QR ও Open Badges 3.0 সার্টিফিকেট ফ্রি!",
        en: "Complete 80% of lessons and score 75%+ on 35 randomized MCQs for a free QR + OBv3 certificate.",
      },
      ctaLabel: { bn: "ফাইনাল এক্সাম দাও", en: "Take Final Exam" },
      ctaHref: "/courses/{{courseSlug}}/exam",
      accent: "navy",
      isActive: true,
      priority: 3,
    },
  ];
}

function cleanModuleTag(raw: string | undefined, fallback = "Core"): string {
  const cleaned = (raw ?? "").replace(/`/g, "").replace(/\s+/g, " ").trim();
  return cleaned || fallback;
}

function isExerciseCompatibleWithCourse(
  courseSlug: string,
  ex: { codeLang?: string; category?: string; title?: { en?: string } },
): boolean {
  const lang = (ex.codeLang ?? "").toLowerCase();
  const cat = `${ex.category ?? ""} ${ex.title?.en ?? ""}`;

  if (courseSlug === "c") {
    if (["rust", "csharp", "typescript", "python", "go"].includes(lang)) return false;
    if (/\b(rust|borrow checker|c#|csharp|\.net)\b/i.test(cat)) return false;
  } else if (courseSlug === "rust") {
    if (["c", "csharp", "typescript", "python", "go"].includes(lang)) return false;
    if (/\b(c#|csharp|\.net|glibc|posix)\b/i.test(cat)) return false;
  } else if (courseSlug === "csharp-dotnet") {
    if (["c", "rust", "python", "go"].includes(lang)) return false;
    if (/\b(rust|borrow checker|posix|valgrind)\b/i.test(cat)) return false;
  } else if (courseSlug === "cpp") {
    if (["rust", "csharp", "typescript", "python", "go"].includes(lang)) return false;
    if (/\b(rust|borrow checker|c#|csharp|\.net)\b/i.test(cat)) return false;
  }
  return true;
}

function seedQuestionsFromRepo(): ExamQuestionAdmin[] {
  const results: ExamQuestionAdmin[] = [];
  const seenKeys = new Set<string>();
  const lessonToCourses = new Map<string, string[]>();

  for (const course of COURSES) {
    const slugs = getCourseLessonSlugs(course);
    for (const slug of slugs) {
      const list = lessonToCourses.get(slug) ?? [];
      if (!list.includes(course.slug)) list.push(course.slug);
      lessonToCourses.set(slug, list);
    }
  }

  // 1. Collect all quizzes from ALL_LESSONS
  for (const lesson of ALL_LESSONS) {
    const courseSlugs = lessonToCourses.get(lesson.slug) ?? [];
    if (courseSlugs.length === 0) continue;

    for (const quiz of lesson.quiz) {
      if (!quiz.options || quiz.options.length < 2) continue;
      for (const courseSlug of courseSlugs) {
        const dedupeKey = `${courseSlug}::quiz::${quiz.id}`;
        if (seenKeys.has(dedupeKey)) continue;
        seenKeys.add(dedupeKey);

        results.push({
          id: `q-${courseSlug}-${quiz.id}`,
          courseSlug,
          moduleTag: cleanModuleTag(lesson.title.en, "Core"),
          difficulty: "Practitioner",
          question: quiz.question,
          options: quiz.options,
          correctIndex: quiz.correctIndex,
          explanation: quiz.explanation,
          isActive: true,
          sourceRef: dedupeKey,
          createdAt: "2027-01-01T00:00:00.000Z",
        });
      }
    }
  }

  // 2. Collect all EXERCISES mapped to courses via lessonSlug
  for (const ex of EXERCISES) {
    if (!ex.lessonSlug) continue;
    const courseSlugs = lessonToCourses.get(ex.lessonSlug) ?? [];
    if (courseSlugs.length === 0 || !ex.options || ex.options.length < 2) continue;

    for (const courseSlug of courseSlugs) {
      if (!isExerciseCompatibleWithCourse(courseSlug, ex)) continue;
      const dedupeKey = `${courseSlug}::ex::${ex.id}`;
      if (seenKeys.has(dedupeKey)) continue;
      seenKeys.add(dedupeKey);

      const difficulty: ExamDifficulty =
        ex.tier === "Apprentice" || ex.tier === "Expert" ? ex.tier : "Practitioner";

      results.push({
        id: `ex-${courseSlug}-${ex.id}`,
        courseSlug,
        moduleTag: cleanModuleTag(ex.category, "Exercise"),
        difficulty,
        question: {
          bn: ex.scenario.bn ? `${ex.title.bn} — ${ex.scenario.bn}` : ex.title.bn,
          en: ex.scenario.en ? `${ex.title.en} — ${ex.scenario.en}` : ex.title.en,
        },
        options: ex.options,
        correctIndex: ex.correctIndex,
        explanation: ex.explanation,
        codeLang: ex.codeLang,
        codeSnippet: ex.codeSnippet,
        isActive: true,
        sourceRef: dedupeKey,
        createdAt: "2027-01-01T00:00:00.000Z",
      });
    }
  }

  // 3. Include flagship extra scenario-based MCQs (200+ per top-5 flagship course)
  for (const fq of FLAGSHIP_EXTRA_QUESTIONS) {
    const dedupeKey = `${fq.courseSlug}::flagship::${fq.id}`;
    if (seenKeys.has(dedupeKey)) continue;
    seenKeys.add(dedupeKey);

    results.push({
      id: fq.id,
      courseSlug: fq.courseSlug,
      moduleTag: cleanModuleTag(fq.moduleTag, "Core"),
      difficulty: fq.difficulty,
      question: fq.question,
      options: fq.options,
      correctIndex: fq.correctIndex,
      explanation: fq.explanation,
      isActive: true,
      sourceRef: dedupeKey,
      createdAt: "2027-01-01T00:00:00.000Z",
    });
  }

  return results;
}

function getStore(): FallbackStore {
  if (!globalThis.__learncsFallbackStore) {
    const demoCerts = new Map<string, CertificateRecord>();
    demoCerts.set("LCS-2027-DEMO0001", {
      id: "cert-demo-0001",
      certCode: "LCS-2027-DEMO0001",
      recipientName: "Tanvir Ahmed",
      recipientEmail: "tanvir@learncs.dev",
      userId: null,
      courseSlug: "c",
      courseTitle: getCourseTitle("c"),
      tier: "paid_live_interview",
      examAttemptId: null,
      scorePercent: 94,
      interviewerName: "Rizve Rahman · Principal Engineer",
      interviewNotes:
        "Demonstrated mastery of pointer arithmetic, POSIX fork/exec lifecycle, virtual memory page tables, and Valgrind leak triage during live Zoom defense.",
      zoomVerifiedAt: "2027-01-01T02:00:00.000Z",
      status: "active",
      revokeReason: null,
      issuedAt: "2027-01-01T02:30:00.000Z",
    });

    demoCerts.set("LCS-2027-FREE0001", {
      id: "cert-free-0001",
      certCode: "LCS-2027-FREE0001",
      recipientName: "Nusrat Jahan",
      recipientEmail: "nusrat@learncs.dev",
      userId: null,
      courseSlug: "csharp-dotnet",
      courseTitle: getCourseTitle("csharp-dotnet"),
      tier: "free_exam",
      examAttemptId: null,
      scorePercent: 86,
      interviewerName: null,
      interviewNotes: null,
      zoomVerifiedAt: null,
      status: "active",
      revokeReason: null,
      issuedAt: "2027-01-01T01:15:00.000Z",
    });

    const plans = buildDefaultPlans();

    globalThis.__learncsFallbackStore = {
      initialized: false,
      questions: [],
      configs: new Map<string, ExamConfig>(),
      attempts: new Map<string, FallbackAttemptRecord>(),
      certificates: demoCerts,
      plans,
      bookings: [
        {
          id: "booking-demo-0001",
          userId: null,
          planId: plans[2].id,
          planSlug: plans[2].slug,
          planTitle: plans[2].title,
          courseSlug: "csharp-dotnet",
          fullName: "Mahmudul Hasan",
          email: "mahmud@example.com",
          whatsappOrPhone: "+8801711000001",
          goalNote: "Completed C# & .NET track (92% exam score). Ready for Live Zoom Gold Seal interview.",
          paymentMethod: "bkash",
          trxId: "BKX9284DEMO",
          senderNumber: "01711000001",
          amountPaid: 1500,
          currency: "BDT",
          status: "pending",
          meetingUrl: null,
          scheduledAt: null,
          adminNotes: null,
          createdAt: "2027-01-01T02:00:00.000Z",
        },
      ],
      banners: buildDefaultBanners(),
    };
  }

  const store = globalThis.__learncsFallbackStore;
  if (!store.initialized) {
    store.questions = seedQuestionsFromRepo();
    store.initialized = true;
  }
  return store;
}

/**
 * Registers extra questions (e.g. from flagship expansion packs) into the fallback pool safely.
 */
export function registerExtraFallbackQuestions(extra: ExamQuestionAdmin[]): void {
  const store = getStore();
  const existingIds = new Set(store.questions.map((q) => q.id));
  for (const item of extra) {
    if (!existingIds.has(item.id)) {
      store.questions.push(item);
      existingIds.add(item.id);
    }
  }
}

export const fallbackStore = {
  // ---------------- Configs ----------------
  getConfig(courseSlug: string): ExamConfig {
    const store = getStore();
    return store.configs.get(courseSlug) ?? defaultExamConfig(courseSlug);
  },

  listConfigs(courseSlug?: string): ExamConfig[] {
    const store = getStore();
    if (courseSlug) return [this.getConfig(courseSlug)];
    return COURSES.map((c) => store.configs.get(c.slug) ?? defaultExamConfig(c.slug));
  },

  upsertConfig(patch: Partial<ExamConfig> & { courseSlug: string }): ExamConfig {
    const store = getStore();
    const current = this.getConfig(patch.courseSlug);
    const updated: ExamConfig = {
      ...current,
      ...patch,
      courseSlug: patch.courseSlug,
      updatedAt: new Date().toISOString(),
    };
    store.configs.set(patch.courseSlug, updated);
    return updated;
  },

  // ---------------- Questions ----------------
  listQuestions(filters?: { courseSlug?: string; search?: string; activeOnly?: boolean }): {
    questions: ExamQuestionAdmin[];
    courseCounts: Record<string, number>;
  } {
    const store = getStore();
    const courseCounts: Record<string, number> = {};
    for (const q of store.questions) {
      if (q.isActive) {
        courseCounts[q.courseSlug] = (courseCounts[q.courseSlug] ?? 0) + 1;
      }
    }

    let list = store.questions;
    if (filters?.activeOnly) {
      list = list.filter((q) => q.isActive);
    }
    if (filters?.courseSlug && filters.courseSlug !== "all") {
      list = list.filter((q) => q.courseSlug === filters.courseSlug);
    }
    if (filters?.search?.trim()) {
      const needle = filters.search.trim().toLowerCase();
      list = list.filter(
        (q) =>
          q.question.en.toLowerCase().includes(needle) ||
          q.question.bn.toLowerCase().includes(needle) ||
          q.moduleTag.toLowerCase().includes(needle) ||
          q.id.toLowerCase().includes(needle),
      );
    }

    return { questions: list, courseCounts };
  },

  addQuestions(
    items: Array<Omit<ExamQuestionAdmin, "id" | "createdAt"> & { id?: string }>,
  ): ExamQuestionAdmin[] {
    const store = getStore();
    const created: ExamQuestionAdmin[] = [];
    for (const item of items) {
      const record: ExamQuestionAdmin = {
        ...item,
        id: item.id?.trim() || `q-custom-${randomUUID()}`,
        isActive: item.isActive ?? true,
        createdAt: new Date().toISOString(),
      };
      store.questions.unshift(record);
      created.push(record);
    }
    return created;
  },

  updateQuestion(
    id: string,
    patch: Partial<ExamQuestionAdmin>,
  ): ExamQuestionAdmin | null {
    const store = getStore();
    const idx = store.questions.findIndex((q) => q.id === id);
    if (idx === -1) return null;
    const updated: ExamQuestionAdmin = {
      ...store.questions[idx],
      ...patch,
      id,
    };
    store.questions[idx] = updated;
    return updated;
  },

  deleteQuestion(id: string): boolean {
    const store = getStore();
    const before = store.questions.length;
    store.questions = store.questions.filter((q) => q.id !== id);
    return store.questions.length < before;
  },

  // ---------------- Exam Engine ----------------
  getLastAttemptForUser(userId: string, courseSlug: string): FallbackAttemptRecord | null {
    const store = getStore();
    let latest: FallbackAttemptRecord | null = null;
    for (const attempt of store.attempts.values()) {
      if (attempt.userId === userId && attempt.courseSlug === courseSlug) {
        if (!latest || attempt.startedAt > latest.startedAt) {
          latest = attempt;
        }
      }
    }
    return latest;
  },

  getSeenQuestionIds(userId: string | null, courseSlug: string, extraSeen: string[] = []): Set<string> {
    const seen = new Set<string>(extraSeen);
    if (!userId) return seen;
    const store = getStore();
    for (const attempt of store.attempts.values()) {
      if (attempt.userId === userId && attempt.courseSlug === courseSlug) {
        for (const qId of attempt.questionIds) seen.add(qId);
      }
    }
    return seen;
  },

  startExamAttempt(params: {
    courseSlug: string;
    userId: string | null;
    recipientName: string;
    previousSeenIds?: string[];
  }): {
    attempt: FallbackAttemptRecord;
    publicQuestions: ExamQuestionPublic[];
    totalPoolSize: number;
    config: ExamConfig;
  } | null {
    const store = getStore();
    const config = this.getConfig(params.courseSlug);
    const pool = store.questions.filter(
      (q) => q.courseSlug === params.courseSlug && q.isActive,
    );
    if (pool.length === 0) return null;

    const targetCount = Math.min(config.questionCount, pool.length);
    const seenIds = this.getSeenQuestionIds(
      params.userId,
      params.courseSlug,
      params.previousSeenIds ?? [],
    );

    const unseen = shuffleArray(pool.filter((q) => !seenIds.has(q.id)));
    const previouslySeen = shuffleArray(pool.filter((q) => seenIds.has(q.id)));

    const selected = [...unseen, ...previouslySeen].slice(0, targetCount);

    const optionShuffles: Record<string, number[]> = {};
    const publicQuestions: ExamQuestionPublic[] = [];

    for (const q of selected) {
      const indices = q.options.map((_, idx) => idx);
      const shuffledIndices = shuffleArray(indices);
      optionShuffles[q.id] = shuffledIndices;
      publicQuestions.push(toPublicQuestion(q, shuffledIndices));
    }

    const now = new Date();
    const expires = new Date(now.getTime() + config.durationMinutes * 60 * 1000);
    const attempt: FallbackAttemptRecord = {
      id: `att-${randomUUID()}`,
      userId: params.userId,
      recipientName: params.recipientName,
      courseSlug: params.courseSlug,
      questionIds: selected.map((q) => q.id),
      optionShuffles,
      answers: {},
      scorePercent: 0,
      correctCount: 0,
      totalQuestions: selected.length,
      passPercent: config.passPercent,
      maxTabSwitches: config.maxTabSwitches,
      passed: false,
      tabSwitchCount: 0,
      status: "in_progress",
      startedAt: now.toISOString(),
      expiresAt: expires.toISOString(),
      submittedAt: null,
    };

    store.attempts.set(attempt.id, attempt);
    return {
      attempt,
      publicQuestions,
      totalPoolSize: pool.length,
      config,
    };
  },

  submitExamAttempt(params: {
    attemptId: string;
    answers: Record<string, number>;
    tabSwitchCount: number;
    recipientName?: string;
    userEmail?: string | null;
  }): ExamSubmitResponse | null {
    const store = getStore();
    const attempt = store.attempts.get(params.attemptId);
    if (!attempt) return null;

    const questionById = new Map<string, ExamQuestionAdmin>();
    for (const q of store.questions) {
      questionById.set(q.id, q);
    }

    const review: ExamReviewItem[] = [];
    let correctCount = 0;

    for (const qId of attempt.questionIds) {
      const q = questionById.get(qId);
      if (!q) continue;

      const shuffleOrder = attempt.optionShuffles[qId] ?? q.options.map((_, i) => i);
      const shownSelected =
        typeof params.answers[qId] === "number" ? params.answers[qId] : null;
      const originalSelected =
        shownSelected !== null && shownSelected >= 0 && shownSelected < shuffleOrder.length
          ? shuffleOrder[shownSelected]
          : null;

      const isCorrect = originalSelected === q.correctIndex;
      if (isCorrect) correctCount++;

      review.push({
        questionId: q.id,
        question: q.question,
        options: q.options,
        selectedIndex: originalSelected,
        correctIndex: q.correctIndex,
        isCorrect,
        explanation: q.explanation,
        difficulty: q.difficulty,
        moduleTag: q.moduleTag,
      });
    }

    const totalQuestions = review.length || attempt.totalQuestions || 1;
    const scorePercent = Math.round((correctCount / totalQuestions) * 100);
    const flagged = params.tabSwitchCount > attempt.maxTabSwitches;
    const passed = scorePercent >= attempt.passPercent && !flagged;
    const submittedAt = new Date().toISOString();

    attempt.answers = params.answers;
    attempt.correctCount = correctCount;
    attempt.totalQuestions = totalQuestions;
    attempt.scorePercent = scorePercent;
    attempt.tabSwitchCount = params.tabSwitchCount;
    attempt.passed = passed;
    attempt.status = flagged ? "flagged" : "submitted";
    attempt.submittedAt = submittedAt;
    if (params.recipientName?.trim()) {
      attempt.recipientName = params.recipientName.trim();
    }

    let certificate: CertificateRecord | undefined;
    if (passed) {
      certificate = this.issueCertificate({
        recipientName: attempt.recipientName || "LearnCS Learner",
        recipientEmail: params.userEmail ?? null,
        userId: attempt.userId,
        courseSlug: attempt.courseSlug,
        tier: "free_exam",
        examAttemptId: attempt.id,
        scorePercent,
      });
    }

    return {
      attemptId: attempt.id,
      courseSlug: attempt.courseSlug,
      scorePercent,
      correctCount,
      totalQuestions,
      passPercent: attempt.passPercent,
      passed,
      tabSwitchCount: params.tabSwitchCount,
      flagged,
      submittedAt,
      certificate,
      review,
    };
  },

  // ---------------- Certificates ----------------
  getCertificateByCode(code: string): CertificateRecord | null {
    const store = getStore();
    return store.certificates.get(code.trim().toUpperCase()) ?? null;
  },

  listCertificates(filters?: { courseSlug?: string; tier?: CertificateTier }): CertificateRecord[] {
    const store = getStore();
    let list = Array.from(store.certificates.values());
    if (filters?.courseSlug && filters.courseSlug !== "all") {
      list = list.filter((c) => c.courseSlug === filters.courseSlug);
    }
    if (filters?.tier) {
      list = list.filter((c) => c.tier === filters.tier);
    }
    return list.sort((a, b) => b.issuedAt.localeCompare(a.issuedAt));
  },

  issueCertificate(input: {
    recipientName: string;
    recipientEmail?: string | null;
    userId?: string | null;
    courseSlug: string;
    tier: CertificateTier;
    examAttemptId?: string | null;
    scorePercent: number;
    interviewerName?: string | null;
    interviewNotes?: string | null;
    zoomVerifiedAt?: string | null;
  }): CertificateRecord {
    const store = getStore();
    const certCode = generateCertCode();
    const record: CertificateRecord = {
      id: `cert-${randomUUID()}`,
      certCode,
      recipientName: input.recipientName.trim() || "LearnCS Learner",
      recipientEmail: input.recipientEmail ?? null,
      userId: input.userId ?? null,
      courseSlug: input.courseSlug,
      courseTitle: getCourseTitle(input.courseSlug),
      tier: input.tier,
      examAttemptId: input.examAttemptId ?? null,
      scorePercent: Math.max(0, Math.min(100, Math.round(input.scorePercent))),
      interviewerName: input.interviewerName ?? null,
      interviewNotes: input.interviewNotes ?? null,
      zoomVerifiedAt:
        input.tier === "paid_live_interview"
          ? input.zoomVerifiedAt ?? new Date().toISOString()
          : null,
      status: "active",
      revokeReason: null,
      issuedAt: new Date().toISOString(),
    };
    store.certificates.set(certCode, record);
    return record;
  },

  updateCertificateStatus(
    idOrCode: string,
    status: CertificateStatus,
    revokeReason?: string | null,
  ): CertificateRecord | null {
    const store = getStore();
    for (const cert of store.certificates.values()) {
      if (cert.id === idOrCode || cert.certCode === idOrCode) {
        cert.status = status;
        cert.revokeReason = status === "revoked" ? revokeReason ?? "Revoked by admin" : null;
        return cert;
      }
    }
    return null;
  },

  // ---------------- Mentorship ----------------
  listPlans(includeInactive = false): MentorshipPlan[] {
    const store = getStore();
    return store.plans
      .filter((p) => includeInactive || p.isActive)
      .sort((a, b) => a.sortOrder - b.sortOrder);
  },

  createPlan(input: Omit<MentorshipPlan, "id">): MentorshipPlan {
    const store = getStore();
    const plan: MentorshipPlan = {
      ...input,
      id: `plan-${randomUUID()}`,
    };
    store.plans.push(plan);
    return plan;
  },

  updatePlan(id: string, patch: Partial<MentorshipPlan>): MentorshipPlan | null {
    const store = getStore();
    const idx = store.plans.findIndex((p) => p.id === id || p.slug === id);
    if (idx === -1) return null;
    store.plans[idx] = { ...store.plans[idx], ...patch, id: store.plans[idx].id };
    return store.plans[idx];
  },

  deletePlan(id: string): boolean {
    const store = getStore();
    const before = store.plans.length;
    store.plans = store.plans.filter((p) => p.id !== id && p.slug !== id);
    return store.plans.length < before;
  },

  createBooking(input: {
    userId?: string | null;
    planId?: string;
    planSlug?: string;
    courseSlug?: string | null;
    fullName: string;
    email: string;
    whatsappOrPhone: string;
    goalNote?: string;
    paymentMethod: PaymentMethod;
    trxId: string;
    senderNumber?: string;
    amountPaid?: number;
    currency?: "BDT" | "USD";
  }): MentorshipBooking {
    const store = getStore();
    const plan =
      store.plans.find((p) => p.id === input.planId || p.slug === input.planSlug) ??
      store.plans[0];

    const booking: MentorshipBooking = {
      id: `book-${randomUUID()}`,
      userId: input.userId ?? null,
      planId: plan.id,
      planSlug: plan.slug,
      planTitle: plan.title,
      courseSlug: input.courseSlug ?? null,
      fullName: input.fullName.trim(),
      email: input.email.trim(),
      whatsappOrPhone: input.whatsappOrPhone.trim(),
      goalNote: (input.goalNote ?? "").trim(),
      paymentMethod: input.paymentMethod,
      trxId: input.trxId.trim(),
      senderNumber: (input.senderNumber ?? "").trim(),
      amountPaid:
        typeof input.amountPaid === "number" && input.amountPaid >= 0
          ? input.amountPaid
          : input.currency === "USD"
            ? plan.priceUsd
            : plan.priceBdt,
      currency: input.currency === "USD" ? "USD" : "BDT",
      status: "pending",
      meetingUrl: null,
      scheduledAt: null,
      adminNotes: null,
      createdAt: new Date().toISOString(),
    };

    store.bookings.unshift(booking);
    return booking;
  },

  listBookings(status?: BookingStatus): MentorshipBooking[] {
    const store = getStore();
    const list = status
      ? store.bookings.filter((b) => b.status === status)
      : store.bookings;
    return [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  },

  updateBooking(
    id: string,
    patch: {
      status?: BookingStatus;
      meetingUrl?: string | null;
      scheduledAt?: string | null;
      adminNotes?: string | null;
    },
  ): MentorshipBooking | null {
    const store = getStore();
    const booking = store.bookings.find((b) => b.id === id);
    if (!booking) return null;
    if (patch.status) booking.status = patch.status;
    if (patch.meetingUrl !== undefined) booking.meetingUrl = patch.meetingUrl;
    if (patch.scheduledAt !== undefined) booking.scheduledAt = patch.scheduledAt;
    if (patch.adminNotes !== undefined) booking.adminNotes = patch.adminNotes;
    return booking;
  },

  // ---------------- Banners ----------------
  listBanners(filters?: {
    activeOnly?: boolean;
    courseSlug?: string;
    placement?: PromoBanner["placement"];
  }): PromoBanner[] {
    const store = getStore();
    let list = [...store.banners];
    if (filters?.activeOnly) {
      list = list.filter((b) => b.isActive);
    }
    if (filters?.placement) {
      list = list.filter((b) => b.placement === filters.placement);
    }
    if (filters?.courseSlug) {
      const slug = filters.courseSlug;
      list = list
        .filter((b) => !b.targetCourseSlug || b.targetCourseSlug === slug)
        .map((b) => ({
          ...b,
          ctaHref: b.ctaHref.replaceAll("{{courseSlug}}", slug),
        }));
    } else {
      list = list.map((b) => ({
        ...b,
        ctaHref: b.ctaHref.replaceAll("{{courseSlug}}", "c"),
      }));
    }
    return list.sort((a, b) => a.priority - b.priority);
  },

  createBanner(input: Omit<PromoBanner, "id">): PromoBanner {
    const store = getStore();
    const banner: PromoBanner = {
      ...input,
      id: `banner-${randomUUID()}`,
    };
    store.banners.push(banner);
    return banner;
  },

  updateBanner(id: string, patch: Partial<PromoBanner>): PromoBanner | null {
    const store = getStore();
    const idx = store.banners.findIndex((b) => b.id === id);
    if (idx === -1) return null;
    store.banners[idx] = { ...store.banners[idx], ...patch, id };
    return store.banners[idx];
  },

  deleteBanner(id: string): boolean {
    const store = getStore();
    const before = store.banners.length;
    store.banners = store.banners.filter((b) => b.id !== id);
    return store.banners.length < before;
  },

  // ---------------- Overview ----------------
  getOverviewStats(): AdminOverviewStats {
    const store = getStore();
    const activeQuestions = store.questions.filter((q) => q.isActive);
    const coursesWithQuestions = new Set(activeQuestions.map((q) => q.courseSlug)).size;
    const attempts = Array.from(store.attempts.values());
    const certs = Array.from(store.certificates.values()).filter(
      (c) => c.status === "active",
    );
    const pendingBookings = store.bookings.filter((b) => b.status === "pending").length;
    const approvedBookings = store.bookings.filter((b) =>
      ["approved", "scheduled", "completed"].includes(b.status),
    );
    const totalRevenueBdt = approvedBookings.reduce(
      (sum, b) => sum + (b.currency === "BDT" ? b.amountPaid : b.amountPaid * 120),
      0,
    );

    return {
      totalQuestions: store.questions.length,
      activeQuestions: activeQuestions.length,
      coursesWithQuestions,
      totalAttempts: attempts.length,
      passedAttempts: attempts.filter((a) => a.passed).length,
      totalCertificates: certs.length,
      freeCertificates: certs.filter((c) => c.tier === "free_exam").length,
      paidGoldCertificates: certs.filter((c) => c.tier === "paid_live_interview").length,
      pendingBookings,
      approvedBookings: approvedBookings.length,
      totalRevenueBdt,
      activeBanners: store.banners.filter((b) => b.isActive).length,
      storageMode: "fallback",
    };
  },
};
