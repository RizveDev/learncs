import { randomUUID } from "node:crypto";
import type {
  CourseDef,
  CourseGroup,
  CourseLevel,
  LessonData,
  PortfolioProject,
  SkillTier,
  VisualizerId,
} from "@/types/content";
import type {
  AdminUserRecord,
  AuditLogEntry,
  CmsCourseRecord,
  CmsCourseStatus,
  CmsLessonRecord,
  CmsLessonStatus,
  CmsProjectRecord,
  CmsProjectStatus,
  SiteSettings,
  UserRole,
} from "@/types/cms";
import { COURSES, getCourseLessonSlugs } from "@/data/courses";
import { ALL_LESSONS } from "@/data/lessons";
import { PORTFOLIO_PROJECTS } from "@/data/projects";
import { MICRO_BUILDS } from "@/data/microBuilds";
import { EXERCISES } from "@/data/exercises";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { PAYMENT_INSTRUCTIONS } from "@/lib/exam-fallback";

if (typeof window !== "undefined") {
  throw new Error("cms-store.ts is server-only and cannot be imported on the client.");
}

export interface AuditActor {
  id?: string | null;
  email?: string | null;
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  general: {
    siteName: "LearnCS",
    taglineBn: "ইন্টারঅ্যাক্টিভ কম্পিউটার সায়েন্স, সিস্টেমস ও AI-যুগের সিকিউরিটি প্ল্যাটফর্ম",
    taglineEn: "Interactive Computer Science, Systems Engineering & AI-Era Security",
    supportEmail: "support@karmolabs.com",
    supportWhatsapp: "+8801700000000",
  },
  announcementBar: {
    enabled: false,
    badge: { bn: "নতুন", en: "NEW" },
    text: {
      bn: "ফ্রি ফাইনাল এক্সাম ও লাইভ Zoom গোল্ড সিল সার্টিফিকেশন এখন চালু!",
      en: "Free Final Exams & Live Zoom Gold Seal Certification are now live!",
    },
    ctaLabel: { bn: "মেন্টরশিপ দেখো", en: "Explore Mentorship" },
    href: "/mentorship",
  },
  navigation: [
    { id: "roles", href: "/roles", bn: "ক্যারিয়ার রোল", en: "Roles", visible: true, order: 1 },
    { id: "courses", href: "/courses", bn: "কোর্সসমূহ", en: "Courses", visible: true, order: 2 },
    { id: "practice", href: "/practice", bn: "প্র্যাকটিস", en: "Practice", visible: true, order: 3 },
    { id: "roadmap", href: "/roadmap", bn: "রোডম্যাপ", en: "Roadmap", visible: true, order: 4 },
    { id: "projects", href: "/projects", bn: "প্রজেক্ট", en: "Projects", visible: true, order: 5 },
    { id: "services", href: "/services", bn: "সার্ভিসেস", en: "Services", visible: true, order: 6 },
    { id: "mentorship", href: "/mentorship", bn: "মেন্টরশিপ", en: "Mentorship", visible: true, order: 7 },
  ],
  homepageHero: [
    {
      id: "engineering",
      badge: { bn: "নতুন — ২০-মিনিটের প্রজেক্ট", en: "NEW — 20-Min Micro-Builds" },
      title: {
        bn: "সহজ ভাষায় শেখো আসল কম্পিউটার সায়েন্স ও সিস্টেমস",
        en: "Master Real Computer Science & Systems Engineering",
      },
      subtitle: {
        bn: "C, Rust, Backend (Python · Go · Node.js), PostgreSQL, DevOps & Kubernetes — প্রতিটি টপিকে ভিজ্যুয়ালাইজার, কোড ও প্র্যাকটিস ল্যাব।",
        en: "C, Rust, Polyglot Backend, PostgreSQL 18/19, DevOps & Kubernetes — with interactive visualizers, quizzes & coding labs.",
      },
      primaryHref: "/projects?view=micro",
      primaryLabel: { bn: "২০-মিনিটের প্রজেক্ট বানাও", en: "Start a 20-Min Micro-Build" },
      secondaryHref: "/courses",
      secondaryLabel: { bn: "কোর্স লাইব্রেরি দেখো", en: "Browse Tutorials" },
      gradient: "from-[#0b2a1e] via-[#0f3d28] to-[var(--brand-deep)]",
      accentText: "text-[#c8f7d0]",
      highlights: [
        { label: "C & Pointers", href: "/courses/c" },
        { label: "Rust Ownership", href: "/courses/rust" },
        { label: "Backend Core", href: "/courses/backend-engineering-polyglot" },
        { label: "K8s & GitOps", href: "/courses/devops-cloud-kubernetes" },
      ],
      isActive: true,
    },
    {
      id: "backend",
      badge: { bn: "নতুন — WAVE 1 & 2 লাইভ", en: "NEW — WAVE 1 & 2 LIVE" },
      title: {
        bn: "Polyglot Backend, DevOps ও PostgreSQL DBA ট্র্যাক",
        en: "Polyglot Backend, DevOps & PostgreSQL DBA Tracks",
      },
      subtitle: {
        bn: "REST/gRPC/GraphQL, OAuth 2.0/OIDC, Redis Stampede Defense, OpenTelemetry, Gateway API, ArgoCD ও EXPLAIN ANALYZE।",
        en: "REST/gRPC/GraphQL, OAuth 2.0/OIDC, Redis Stampede Defense, OpenTelemetry, Gateway API, ArgoCD & EXPLAIN ANALYZE.",
      },
      primaryHref: "/courses/backend-engineering-polyglot",
      primaryLabel: { bn: "ব্যাকএন্ড শুরু করো", en: "Start Backend Track" },
      secondaryHref: "/courses/postgresql-internals-dba",
      secondaryLabel: { bn: "PostgreSQL ইন্টারনালস", en: "PostgreSQL Internals" },
      gradient: "from-[#0f1b2d] via-[#173154] to-[#0b4f6c]",
      accentText: "text-[#9be7ff]",
      highlights: [
        { label: "Python · Go · Node", href: "/courses/backend-engineering-polyglot" },
        { label: "Docker BuildKit", href: "/lessons/devops-docker-buildkit-supply-chain" },
        { label: "Autovacuum & PITR", href: "/lessons/pg-autovacuum-bloat-xid-mxid" },
        { label: "SRE & SLOs", href: "/lessons/devops-sre-reliability-incidents" },
      ],
      isActive: true,
    },
    {
      id: "career",
      badge: { bn: "সার্টিফিকেশন ও মেন্টরশিপ", en: "CERTIFICATION & MENTORSHIP" },
      title: {
        bn: "ফ্রি ভেরিফায়েড এক্সাম ও লাইভ Zoom গোল্ড সার্টিফিকেট",
        en: "Free Verified Exams & Live Zoom Gold Certificates",
      },
      subtitle: {
        bn: "কোর্স ১০০% ফ্রি! ৮০% লেসন শেষ করে ফ্রি এক্সামে QR + Open Badges 3.0 সার্টিফিকেট নাও, অথবা ১-অন-১ মেন্টরশিপ ও লাইভ ইন্টারভিউ বুক করো।",
        en: "Courses stay 100% free. Pass the online exam for a free QR + OBv3 certificate, or book 1-on-1 mentorship & live Zoom defense.",
      },
      primaryHref: "/mentorship",
      primaryLabel: { bn: "মেন্টরশিপ ও গোল্ড সিল", en: "Mentorship & Gold Seal" },
      secondaryHref: "/verify/LCS-2027-DEMO0001",
      secondaryLabel: { bn: "ডেমো সার্টিফিকেট দেখো", en: "View Sample Certificate" },
      gradient: "from-[#1e1b4b] via-[#312e81] to-[#1e3a5f]",
      accentText: "text-[#fde68a]",
      highlights: [
        { label: "Free Final Exam", href: "/courses/c/exam" },
        { label: "1-on-1 Mentorship", href: "/mentorship" },
        { label: "Gold Seal Zoom", href: "/mentorship?plan=live-interview-cert" },
        { label: "Verify Credential", href: "/verify/LCS-2027-DEMO0001" },
      ],
      isActive: true,
    },
  ],
  paymentMethods: {
    bkashNumber: PAYMENT_INSTRUCTIONS.bkash.number,
    bkashNoteBn: PAYMENT_INSTRUCTIONS.bkash.noteBn,
    bkashNoteEn: PAYMENT_INSTRUCTIONS.bkash.noteEn,
    nagadNumber: PAYMENT_INSTRUCTIONS.nagad.number,
    nagadNoteBn: PAYMENT_INSTRUCTIONS.nagad.noteBn,
    nagadNoteEn: PAYMENT_INSTRUCTIONS.nagad.noteEn,
    bankAccount: PAYMENT_INSTRUCTIONS.bank.number,
    bankNoteBn: PAYMENT_INSTRUCTIONS.bank.noteBn,
    bankNoteEn: PAYMENT_INSTRUCTIONS.bank.noteEn,
    calBookingUrl: "https://cal.com/learncs",
  },
  featureFlags: {
    maintenanceMode: false,
    examsEnabled: true,
    mentorshipEnabled: true,
    guestModeEnabled: true,
    registrationEnabled: true,
  },
  updatedAt: "2027-01-01T00:00:00.000Z",
};

interface CmsFallbackStore {
  courses: Map<string, CmsCourseRecord>;
  deletedCourses: Set<string>;
  lessons: Map<string, CmsLessonRecord>;
  deletedLessons: Set<string>;
  projects: Map<string, CmsProjectRecord>;
  deletedProjects: Set<string>;
  settings: SiteSettings;
  users: Map<string, AdminUserRecord>;
  auditLogs: AuditLogEntry[];
}

declare global {
  var __learncsCmsFallbackStore: CmsFallbackStore | undefined;
}

function getCmsFallback(): CmsFallbackStore {
  if (!globalThis.__learncsCmsFallbackStore) {
    const sampleUsers = new Map<string, AdminUserRecord>();
    const demoUsers: AdminUserRecord[] = [
      {
        id: "user-super-admin-1",
        username: "rizve",
        displayName: "Rizve Rahman",
        email: "admin@learncs.dev",
        role: "super_admin",
        isSuspended: false,
        targetRole: "Principal Systems & AI Engineer",
        lessonsCompleted: 142,
        examsPassed: 6,
        certificatesCount: 6,
        lastSeenAt: "2027-01-01T09:00:00.000Z",
        updatedAt: "2027-01-01T09:00:00.000Z",
      },
      {
        id: "user-instructor-2",
        username: "tanvir_sys",
        displayName: "Tanvir Ahmed",
        email: "tanvir@learncs.dev",
        role: "instructor",
        isSuspended: false,
        targetRole: "C / Linux Systems Engineer",
        lessonsCompleted: 64,
        examsPassed: 2,
        certificatesCount: 2,
        lastSeenAt: "2027-01-01T08:15:00.000Z",
        updatedAt: "2027-01-01T08:15:00.000Z",
      },
      {
        id: "user-learner-3",
        username: "nusrat_dev",
        displayName: "Nusrat Jahan",
        email: "nusrat@learncs.dev",
        role: "learner",
        isSuspended: false,
        targetRole: "Senior .NET Backend Engineer",
        lessonsCompleted: 38,
        examsPassed: 1,
        certificatesCount: 1,
        lastSeenAt: "2027-01-01T07:45:00.000Z",
        updatedAt: "2027-01-01T07:45:00.000Z",
      },
      {
        id: "user-learner-4",
        username: "mahmud_cloud",
        displayName: "Mahmudul Hasan",
        email: "mahmud@example.com",
        role: "learner",
        isSuspended: false,
        targetRole: "DevOps & Kubernetes SRE",
        lessonsCompleted: 19,
        examsPassed: 0,
        certificatesCount: 0,
        lastSeenAt: "2027-01-01T06:30:00.000Z",
        updatedAt: "2027-01-01T06:30:00.000Z",
      },
    ];
    for (const u of demoUsers) sampleUsers.set(u.id, u);

    globalThis.__learncsCmsFallbackStore = {
      courses: new Map(),
      deletedCourses: new Set(),
      lessons: new Map(),
      deletedLessons: new Set(),
      projects: new Map(),
      deletedProjects: new Set(),
      settings: structuredClone(DEFAULT_SITE_SETTINGS),
      users: sampleUsers,
      auditLogs: [
        {
          id: "audit-seed-1",
          actorId: "user-super-admin-1",
          actorEmail: "admin@learncs.dev",
          action: "system.cms_initialized",
          entityType: "site_settings",
          entityId: "global",
          diffSummary: "Initialized Full-Website LMS Admin & CMS overlay with 31 courses, 293 lessons, and 46 projects.",
          createdAt: "2027-01-01T09:00:00.000Z",
        },
      ],
    };
  }
  return globalThis.__learncsCmsFallbackStore;
}

function courseDefToCmsRecord(
  course: CourseDef,
  idx: number,
  source: CmsCourseRecord["source"],
  statusOverride?: CmsCourseStatus,
  isFeatured?: boolean,
  sortOrder?: number,
  updatedAt?: string,
): CmsCourseRecord {
  const lessonSlugs = getCourseLessonSlugs(course);
  const status: CmsCourseStatus =
    statusOverride ?? (lessonSlugs.length > 0 ? "published" : "blueprint");
  return {
    slug: course.slug,
    group: course.group,
    status,
    isFeatured: isFeatured ?? idx < 6,
    sortOrder: sortOrder ?? idx + 1,
    title: course.title,
    shortTitle: course.shortTitle,
    level: course.level,
    accent: course.accent,
    tagline: course.tagline,
    description: course.description,
    lessonCount: lessonSlugs.length,
    moduleCount: course.modules.length,
    source,
    data: course,
    updatedAt,
  };
}

function buildLessonCourseMap(): Map<string, string> {
  const map = new Map<string, string>();
  for (const c of COURSES) {
    for (const slug of getCourseLessonSlugs(c)) {
      if (!map.has(slug)) map.set(slug, c.slug);
    }
  }
  return map;
}

function lessonDataToCmsRecord(
  lesson: LessonData,
  courseSlug: string,
  source: CmsLessonRecord["source"],
  status: CmsLessonStatus = "published",
  updatedAt?: string,
): CmsLessonRecord {
  return {
    slug: lesson.slug,
    courseSlug,
    stageId: lesson.stageId,
    order: lesson.order,
    status,
    title: lesson.title,
    shortTitle: lesson.shortTitle,
    summary: lesson.summary,
    whyItMatters: lesson.whyItMatters,
    difficulty: lesson.difficulty,
    readMinutes: lesson.readMinutes,
    visualizerId: lesson.visualizerId,
    quizCount: lesson.quiz.length,
    source,
    data: lesson,
    updatedAt,
  };
}

function projectToCmsRecord(
  proj: PortfolioProject,
  source: CmsProjectRecord["source"],
  status: CmsProjectStatus = "published",
  updatedAt?: string,
): CmsProjectRecord {
  return {
    slug: proj.slug,
    trackId: proj.trackId,
    tier: proj.tier,
    status,
    title: proj.title,
    tagline: proj.tagline,
    estimatedHours: proj.estimatedHours,
    skills: proj.skills,
    source,
    data: proj,
    updatedAt,
  };
}

// ============================================================================
// Audit Logging
// ============================================================================
export async function logAdminAudit(input: {
  actor?: AuditActor | null;
  action: string;
  entityType: string;
  entityId: string;
  diffSummary: string;
}): Promise<AuditLogEntry> {
  const entry: AuditLogEntry = {
    id: `audit-${randomUUID()}`,
    actorId: input.actor?.id ?? null,
    actorEmail: input.actor?.email || "admin@learncs.local",
    action: input.action,
    entityType: input.entityType,
    entityId: input.entityId,
    diffSummary: input.diffSummary,
    createdAt: new Date().toISOString(),
  };

  const fb = getCmsFallback();
  fb.auditLogs.unshift(entry);
  if (fb.auditLogs.length > 300) fb.auditLogs.length = 300;

  const supabaseAdmin = getSupabaseAdmin();
  if (supabaseAdmin) {
    try {
      const { data } = await supabaseAdmin
        .from("admin_audit_logs")
        .insert({
          actor_id:
            entry.actorId && /^[0-9a-f-]{36}$/i.test(entry.actorId) ? entry.actorId : null,
          actor_email: entry.actorEmail,
          action: entry.action,
          entity_type: entry.entityType,
          entity_id: entry.entityId,
          diff_summary: entry.diffSummary,
        })
        .select("*")
        .single();

      if (data?.id) {
        entry.id = String(data.id);
        entry.createdAt = String(data.created_at ?? entry.createdAt);
      }
    } catch {
      // Ignore missing table in local dev
    }
  }

  return entry;
}

export async function listAdminAuditLogs(limit = 50): Promise<{
  logs: AuditLogEntry[];
  storageMode: "supabase" | "fallback";
}> {
  const clamped = Math.max(1, Math.min(200, limit));
  const supabaseAdmin = getSupabaseAdmin();
  if (supabaseAdmin) {
    try {
      const { data, error } = await supabaseAdmin
        .from("admin_audit_logs")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(clamped);

      if (!error && data) {
        return {
          logs: data.map((r) => ({
            id: String(r.id),
            actorId: r.actor_id ? String(r.actor_id) : null,
            actorEmail: String(r.actor_email ?? "admin"),
            action: String(r.action ?? ""),
            entityType: String(r.entity_type ?? ""),
            entityId: String(r.entity_id ?? ""),
            diffSummary: String(r.diff_summary ?? ""),
            createdAt: String(r.created_at),
          })),
          storageMode: "supabase",
        };
      }
    } catch {
      // Fall back below
    }
  }

  return {
    logs: getCmsFallback().auditLogs.slice(0, clamped),
    storageMode: "fallback",
  };
}

// ============================================================================
// Site Settings
// ============================================================================
export async function getEffectiveSiteSettings(): Promise<{
  settings: SiteSettings;
  storageMode: "supabase" | "fallback";
}> {
  const supabaseAdmin = getSupabaseAdmin();
  if (supabaseAdmin) {
    try {
      const { data, error } = await supabaseAdmin
        .from("site_settings")
        .select("key, value_json, updated_at");

      if (!error && data && data.length > 0) {
        const merged: SiteSettings = structuredClone(DEFAULT_SITE_SETTINGS);
        let latestUpdated = merged.updatedAt;
        for (const row of data) {
          const key = String(row.key);
          const val = row.value_json;
          if (!val || typeof val !== "object") continue;
          if (key === "general") merged.general = { ...merged.general, ...(val as SiteSettings["general"]) };
          if (key === "announcement_bar")
            merged.announcementBar = { ...merged.announcementBar, ...(val as SiteSettings["announcementBar"]) };
          if (key === "navigation" && Array.isArray(val))
            merged.navigation = val as SiteSettings["navigation"];
          if (key === "homepage_hero" && Array.isArray(val))
            merged.homepageHero = val as SiteSettings["homepageHero"];
          if (key === "payment_methods")
            merged.paymentMethods = { ...merged.paymentMethods, ...(val as SiteSettings["paymentMethods"]) };
          if (key === "feature_flags")
            merged.featureFlags = { ...merged.featureFlags, ...(val as SiteSettings["featureFlags"]) };
          if (typeof row.updated_at === "string" && (!latestUpdated || row.updated_at > latestUpdated)) {
            latestUpdated = row.updated_at;
          }
        }
        merged.updatedAt = latestUpdated;
        return { settings: merged, storageMode: "supabase" };
      }
    } catch {
      // Fall back below
    }
  }

  return {
    settings: structuredClone(getCmsFallback().settings),
    storageMode: "fallback",
  };
}

export async function updateSiteSettings(
  patch: Partial<SiteSettings>,
  actor?: AuditActor | null,
): Promise<{ settings: SiteSettings; storageMode: "supabase" | "fallback" }> {
  const currentRes = await getEffectiveSiteSettings();
  const next: SiteSettings = {
    ...currentRes.settings,
    general: patch.general ? { ...currentRes.settings.general, ...patch.general } : currentRes.settings.general,
    announcementBar: patch.announcementBar
      ? { ...currentRes.settings.announcementBar, ...patch.announcementBar }
      : currentRes.settings.announcementBar,
    navigation: Array.isArray(patch.navigation) ? patch.navigation : currentRes.settings.navigation,
    homepageHero: Array.isArray(patch.homepageHero)
      ? patch.homepageHero
      : currentRes.settings.homepageHero,
    paymentMethods: patch.paymentMethods
      ? { ...currentRes.settings.paymentMethods, ...patch.paymentMethods }
      : currentRes.settings.paymentMethods,
    featureFlags: patch.featureFlags
      ? { ...currentRes.settings.featureFlags, ...patch.featureFlags }
      : currentRes.settings.featureFlags,
    updatedAt: new Date().toISOString(),
  };

  // Keep local fallback + PAYMENT_INSTRUCTIONS in sync
  const fb = getCmsFallback();
  fb.settings = structuredClone(next);
  PAYMENT_INSTRUCTIONS.bkash.number = next.paymentMethods.bkashNumber;
  PAYMENT_INSTRUCTIONS.bkash.noteBn = next.paymentMethods.bkashNoteBn;
  PAYMENT_INSTRUCTIONS.bkash.noteEn = next.paymentMethods.bkashNoteEn;
  PAYMENT_INSTRUCTIONS.nagad.number = next.paymentMethods.nagadNumber;
  PAYMENT_INSTRUCTIONS.nagad.noteBn = next.paymentMethods.nagadNoteBn;
  PAYMENT_INSTRUCTIONS.nagad.noteEn = next.paymentMethods.nagadNoteEn;
  PAYMENT_INSTRUCTIONS.bank.number = next.paymentMethods.bankAccount;
  PAYMENT_INSTRUCTIONS.bank.noteBn = next.paymentMethods.bankNoteBn;
  PAYMENT_INSTRUCTIONS.bank.noteEn = next.paymentMethods.bankNoteEn;

  const changedKeys = Object.keys(patch).filter((k) => k !== "updatedAt");
  let storageMode: "supabase" | "fallback" = "fallback";
  const supabaseAdmin = getSupabaseAdmin();
  if (supabaseAdmin) {
    try {
      const actorUuid =
        actor?.id && /^[0-9a-f-]{36}$/i.test(actor.id) ? actor.id : null;
      const rows: Array<{ key: string; value_json: unknown; updated_by: string | null; updated_at: string }> = [];
      const now = next.updatedAt as string;
      if (patch.general) rows.push({ key: "general", value_json: next.general, updated_by: actorUuid, updated_at: now });
      if (patch.announcementBar) rows.push({ key: "announcement_bar", value_json: next.announcementBar, updated_by: actorUuid, updated_at: now });
      if (patch.navigation) rows.push({ key: "navigation", value_json: next.navigation, updated_by: actorUuid, updated_at: now });
      if (patch.homepageHero) rows.push({ key: "homepage_hero", value_json: next.homepageHero, updated_by: actorUuid, updated_at: now });
      if (patch.paymentMethods) rows.push({ key: "payment_methods", value_json: next.paymentMethods, updated_by: actorUuid, updated_at: now });
      if (patch.featureFlags) rows.push({ key: "feature_flags", value_json: next.featureFlags, updated_by: actorUuid, updated_at: now });

      if (rows.length > 0) {
        const { error } = await supabaseAdmin
          .from("site_settings")
          .upsert(rows, { onConflict: "key" });
        if (!error) storageMode = "supabase";
      }
    } catch {
      // Fallback already updated
    }
  }

  await logAdminAudit({
    actor,
    action: "settings.update",
    entityType: "site_settings",
    entityId: changedKeys.join(",") || "global",
    diffSummary: `Updated site settings sections: ${changedKeys.join(", ") || "none"}`,
  });

  return { settings: next, storageMode };
}

// ============================================================================
// Effective Courses (DB Overlay + Repo Baseline)
// ============================================================================
export async function getEffectiveCourses(includeHidden = true): Promise<{
  courses: CmsCourseRecord[];
  storageMode: "supabase" | "fallback";
}> {
  const bySlug = new Map<string, CmsCourseRecord>();
  COURSES.forEach((c, idx) => {
    bySlug.set(c.slug, courseDefToCmsRecord(c, idx, "repo"));
  });

  let storageMode: "supabase" | "fallback" = "fallback";
  const supabaseAdmin = getSupabaseAdmin();
  if (supabaseAdmin) {
    try {
      const { data, error } = await supabaseAdmin
        .from("cms_courses")
        .select("*")
        .order("sort_order", { ascending: true });

      if (!error && data) {
        storageMode = "supabase";
        for (const row of data) {
          const slug = String(row.slug);
          const json = row.data_json as CourseDef;
          if (!json || typeof json !== "object") continue;
          const isRepo = bySlug.has(slug);
          const statusRaw = String(row.status ?? "published");
          const status: CmsCourseStatus =
            statusRaw === "blueprint" || statusRaw === "hidden" ? statusRaw : "published";
          bySlug.set(
            slug,
            courseDefToCmsRecord(
              json,
              Number(row.sort_order ?? 100),
              isRepo ? "cms_override" : "cms_custom",
              status,
              Boolean(row.is_featured),
              Number(row.sort_order ?? 100),
              typeof row.updated_at === "string" ? row.updated_at : undefined,
            ),
          );
        }
      }
    } catch {
      // Fall back to local overlay below
    }
  }

  if (storageMode === "fallback") {
    const fb = getCmsFallback();
    for (const delSlug of fb.deletedCourses) bySlug.delete(delSlug);
    for (const [slug, rec] of fb.courses.entries()) {
      bySlug.set(slug, rec);
    }
  }

  let list = Array.from(bySlug.values());
  if (!includeHidden) {
    list = list.filter((c) => c.status !== "hidden");
  }
  list.sort((a, b) => a.sortOrder - b.sortOrder);
  return { courses: list, storageMode };
}

export async function getEffectiveCourseBySlug(slug: string): Promise<CourseDef | null> {
  const { courses } = await getEffectiveCourses(false);
  const found = courses.find((c) => c.slug === slug);
  return found ? found.data : null;
}

function normalizeCourseLevel(raw?: string): CourseLevel {
  if (raw === "Beginner" || raw === "Intermediate" || raw === "Advanced") {
    return raw;
  }
  return "Zero → Top 1%";
}

export async function upsertCmsCourse(
  input: {
    slug: string;
    group?: CourseGroup;
    status?: CmsCourseStatus;
    isFeatured?: boolean;
    sortOrder?: number;
    title?: { bn: string; en: string };
    shortTitle?: string;
    level?: string;
    accent?: CourseDef["accent"];
    tagline?: { bn: string; en: string };
    description?: { bn: string; en: string };
    data?: Partial<CourseDef>;
  },
  actor?: AuditActor | null,
): Promise<{ course: CmsCourseRecord; storageMode: "supabase" | "fallback" }> {
  const slug = input.slug.trim().toLowerCase().replace(/[^a-z0-9-]/g, "-");
  const { courses } = await getEffectiveCourses(true);
  const existing = courses.find((c) => c.slug === slug);

  const baseData: CourseDef = existing?.data ?? {
    slug,
    group: input.group ?? "languages",
    level: normalizeCourseLevel(input.level),
    accent: input.accent ?? "emerald",
    title: input.title ?? { bn: slug, en: slug },
    shortTitle: input.shortTitle ?? input.title?.en ?? slug,
    tagline: input.tagline ?? { bn: "", en: "" },
    description: input.description ?? { bn: "", en: "" },
    outcomes: [],
    prerequisites: { bn: "কোনো পূর্বশর্ত নেই", en: "No prerequisites required" },
    modules: [],
    relatedProjectSlugs: [],
  };

  const mergedData: CourseDef = {
    ...baseData,
    ...(input.data ?? {}),
    slug,
    group: input.group ?? input.data?.group ?? baseData.group,
    level: input.level ? normalizeCourseLevel(input.level) : (input.data?.level ?? baseData.level),
    accent: input.accent ?? input.data?.accent ?? baseData.accent,
    title: input.title ?? input.data?.title ?? baseData.title,
    shortTitle: input.shortTitle ?? input.data?.shortTitle ?? baseData.shortTitle,
    tagline: input.tagline ?? input.data?.tagline ?? baseData.tagline,
    description: input.description ?? input.data?.description ?? baseData.description,
  };

  const status: CmsCourseStatus = input.status ?? existing?.status ?? "published";
  const isFeatured = input.isFeatured ?? existing?.isFeatured ?? false;
  const sortOrder = input.sortOrder ?? existing?.sortOrder ?? courses.length + 1;
  const now = new Date().toISOString();
  const isRepo = COURSES.some((c) => c.slug === slug);
  const record = courseDefToCmsRecord(
    mergedData,
    sortOrder,
    isRepo ? "cms_override" : "cms_custom",
    status,
    isFeatured,
    sortOrder,
    now,
  );

  let storageMode: "supabase" | "fallback" = "fallback";
  const supabaseAdmin = getSupabaseAdmin();
  if (supabaseAdmin) {
    try {
      const actorUuid =
        actor?.id && /^[0-9a-f-]{36}$/i.test(actor.id) ? actor.id : null;
      const { error } = await supabaseAdmin.from("cms_courses").upsert(
        {
          slug,
          group_id: mergedData.group,
          status,
          is_featured: isFeatured,
          sort_order: sortOrder,
          data_json: mergedData,
          updated_by: actorUuid,
          updated_at: now,
        },
        { onConflict: "slug" },
      );
      if (!error) storageMode = "supabase";
    } catch {
      // Fall back below
    }
  }

  const fb = getCmsFallback();
  fb.deletedCourses.delete(slug);
  fb.courses.set(slug, record);

  await logAdminAudit({
    actor,
    action: existing ? "course.update" : "course.create",
    entityType: "cms_course",
    entityId: slug,
    diffSummary: `${existing ? "Updated" : "Created"} course "${mergedData.shortTitle}" (status=${status}, featured=${isFeatured})`,
  });

  return { course: record, storageMode };
}

export async function deleteCmsCourse(
  slug: string,
  actor?: AuditActor | null,
): Promise<{ deleted: boolean; storageMode: "supabase" | "fallback" }> {
  let storageMode: "supabase" | "fallback" = "fallback";
  const supabaseAdmin = getSupabaseAdmin();
  if (supabaseAdmin) {
    try {
      const { error } = await supabaseAdmin.from("cms_courses").delete().eq("slug", slug);
      if (!error) storageMode = "supabase";
    } catch {
      // Fall back below
    }
  }

  const fb = getCmsFallback();
  fb.courses.delete(slug);
  fb.deletedCourses.add(slug);

  await logAdminAudit({
    actor,
    action: "course.delete",
    entityType: "cms_course",
    entityId: slug,
    diffSummary: `Removed/reverted CMS course "${slug}"`,
  });

  return { deleted: true, storageMode };
}

// ============================================================================
// Effective Lessons (DB Overlay + Repo Baseline)
// ============================================================================
export async function getEffectiveLessons(filters?: {
  courseSlug?: string;
  search?: string;
  status?: CmsLessonStatus;
  includeHidden?: boolean;
}): Promise<{
  lessons: CmsLessonRecord[];
  storageMode: "supabase" | "fallback";
}> {
  const courseMap = buildLessonCourseMap();
  const bySlug = new Map<string, CmsLessonRecord>();
  for (const l of ALL_LESSONS) {
    bySlug.set(l.slug, lessonDataToCmsRecord(l, courseMap.get(l.slug) ?? "c", "repo"));
  }

  let storageMode: "supabase" | "fallback" = "fallback";
  const supabaseAdmin = getSupabaseAdmin();
  if (supabaseAdmin) {
    try {
      const { data, error } = await supabaseAdmin
        .from("cms_lessons")
        .select("*")
        .order("updated_at", { ascending: false });

      if (!error && data) {
        storageMode = "supabase";
        for (const row of data) {
          const slug = String(row.slug);
          const json = row.data_json as LessonData;
          if (!json || typeof json !== "object") continue;
          const statusRaw = String(row.status ?? "published");
          const status: CmsLessonStatus =
            statusRaw === "draft" || statusRaw === "hidden" ? statusRaw : "published";
          bySlug.set(
            slug,
            lessonDataToCmsRecord(
              json,
              String(row.course_slug ?? courseMap.get(slug) ?? "c"),
              bySlug.has(slug) ? "cms_override" : "cms_custom",
              status,
              typeof row.updated_at === "string" ? row.updated_at : undefined,
            ),
          );
        }
      }
    } catch {
      // Fall back below
    }
  }

  if (storageMode === "fallback") {
    const fb = getCmsFallback();
    for (const delSlug of fb.deletedLessons) bySlug.delete(delSlug);
    for (const [slug, rec] of fb.lessons.entries()) {
      bySlug.set(slug, rec);
    }
  }

  let list = Array.from(bySlug.values());
  if (!filters?.includeHidden) {
    list = list.filter((l) => l.status === "published");
  }
  if (filters?.courseSlug && filters.courseSlug !== "all") {
    list = list.filter((l) => l.courseSlug === filters.courseSlug);
  }
  if (filters?.status) {
    list = list.filter((l) => l.status === filters.status);
  }
  if (filters?.search?.trim()) {
    const needle = filters.search.trim().toLowerCase();
    list = list.filter(
      (l) =>
        l.slug.toLowerCase().includes(needle) ||
        l.title.en.toLowerCase().includes(needle) ||
        l.title.bn.toLowerCase().includes(needle) ||
        l.courseSlug.toLowerCase().includes(needle),
    );
  }

  list.sort((a, b) => a.stageId - b.stageId || a.order - b.order);
  return { lessons: list, storageMode };
}

export async function getEffectiveLessonBySlug(slug: string): Promise<LessonData | null> {
  const { lessons } = await getEffectiveLessons({ includeHidden: false });
  const found = lessons.find((l) => l.slug === slug);
  return found ? found.data : null;
}

export async function upsertCmsLesson(
  input: {
    slug: string;
    courseSlug?: string;
    stageId?: number;
    order?: number;
    status?: CmsLessonStatus;
    title?: { bn: string; en: string };
    shortTitle?: { bn: string; en: string };
    summary?: { bn: string; en: string };
    whyItMatters?: { bn: string; en: string };
    difficulty?: SkillTier;
    readMinutes?: number;
    visualizerId?: VisualizerId;
    data?: Partial<LessonData>;
  },
  actor?: AuditActor | null,
): Promise<{ lesson: CmsLessonRecord; storageMode: "supabase" | "fallback" }> {
  const slug = input.slug.trim().toLowerCase().replace(/[^a-z0-9-]/g, "-");
  const { lessons } = await getEffectiveLessons({ includeHidden: true });
  const existing = lessons.find((l) => l.slug === slug);

  const courseSlug = input.courseSlug?.trim() || existing?.courseSlug || "c";
  const baseData: LessonData = existing?.data ?? {
    slug,
    stageId: input.stageId ?? 1,
    order: input.order ?? lessons.length + 1,
    title: input.title ?? { bn: slug, en: slug },
    shortTitle: input.shortTitle ?? input.title ?? { bn: slug, en: slug },
    summary: input.summary ?? { bn: "", en: "" },
    whyItMatters: input.whyItMatters ?? { bn: "", en: "" },
    prerequisites: [],
    readMinutes: input.readMinutes ?? 12,
    difficulty: input.difficulty ?? "Practitioner",
    visualizerId: input.visualizerId ?? "byte-memory",
    visualizerIntro: {
      bn: "ইন্টারঅ্যাক্টিভ ভিজ্যুয়ালাইজার দিয়ে ধারণাটি হাতে-কলমে দেখো।",
      en: "Explore the concept interactively with the visualizer below.",
    },
    mentalModel: {
      heading: { bn: "মেন্টাল মডেল", en: "Mental Model" },
      paragraphs: [input.summary ?? { bn: "", en: "" }],
      analogy: input.whyItMatters ?? { bn: "", en: "" },
    },
    codeExample: {
      title: { bn: "কোড উদাহরণ", en: "Code Example" },
      description: input.summary ?? { bn: "", en: "" },
    },
    tradeoffs: [],
    quiz: [],
    keyTakeaways: [],
    furtherReading: [],
  };

  const mergedData: LessonData = {
    ...baseData,
    ...(input.data ?? {}),
    slug,
    stageId: input.stageId ?? input.data?.stageId ?? baseData.stageId,
    order: input.order ?? input.data?.order ?? baseData.order,
    title: input.title ?? input.data?.title ?? baseData.title,
    shortTitle: input.shortTitle ?? input.data?.shortTitle ?? baseData.shortTitle,
    summary: input.summary ?? input.data?.summary ?? baseData.summary,
    whyItMatters: input.whyItMatters ?? input.data?.whyItMatters ?? baseData.whyItMatters,
    difficulty: input.difficulty ?? input.data?.difficulty ?? baseData.difficulty,
    readMinutes: input.readMinutes ?? input.data?.readMinutes ?? baseData.readMinutes,
    visualizerId: input.visualizerId ?? input.data?.visualizerId ?? baseData.visualizerId,
  };

  const status: CmsLessonStatus = input.status ?? existing?.status ?? "published";
  const now = new Date().toISOString();
  const isRepo = ALL_LESSONS.some((l) => l.slug === slug);
  const record = lessonDataToCmsRecord(
    mergedData,
    courseSlug,
    isRepo ? "cms_override" : "cms_custom",
    status,
    now,
  );

  let storageMode: "supabase" | "fallback" = "fallback";
  const supabaseAdmin = getSupabaseAdmin();
  if (supabaseAdmin) {
    try {
      const actorUuid =
        actor?.id && /^[0-9a-f-]{36}$/i.test(actor.id) ? actor.id : null;
      const { error } = await supabaseAdmin.from("cms_lessons").upsert(
        {
          slug,
          course_slug: courseSlug,
          stage_id: mergedData.stageId,
          status,
          data_json: mergedData,
          updated_by: actorUuid,
          updated_at: now,
        },
        { onConflict: "slug" },
      );
      if (!error) storageMode = "supabase";
    } catch {
      // Fall back below
    }
  }

  const fb = getCmsFallback();
  fb.deletedLessons.delete(slug);
  fb.lessons.set(slug, record);

  await logAdminAudit({
    actor,
    action: existing ? "lesson.update" : "lesson.create",
    entityType: "cms_lesson",
    entityId: slug,
    diffSummary: `${existing ? "Updated" : "Created"} lesson "${mergedData.title.en}" in course "${courseSlug}" (status=${status})`,
  });

  return { lesson: record, storageMode };
}

export async function deleteCmsLesson(
  slug: string,
  actor?: AuditActor | null,
): Promise<{ deleted: boolean; storageMode: "supabase" | "fallback" }> {
  let storageMode: "supabase" | "fallback" = "fallback";
  const supabaseAdmin = getSupabaseAdmin();
  if (supabaseAdmin) {
    try {
      const { error } = await supabaseAdmin.from("cms_lessons").delete().eq("slug", slug);
      if (!error) storageMode = "supabase";
    } catch {
      // Fall back below
    }
  }

  const fb = getCmsFallback();
  fb.lessons.delete(slug);
  fb.deletedLessons.add(slug);

  await logAdminAudit({
    actor,
    action: "lesson.delete",
    entityType: "cms_lesson",
    entityId: slug,
    diffSummary: `Removed/reverted CMS lesson "${slug}"`,
  });

  return { deleted: true, storageMode };
}

// ============================================================================
// Effective Projects (DB Overlay + Repo Baseline)
// ============================================================================
export async function getEffectiveProjects(includeHidden = true): Promise<{
  projects: CmsProjectRecord[];
  storageMode: "supabase" | "fallback";
}> {
  const bySlug = new Map<string, CmsProjectRecord>();
  for (const p of PORTFOLIO_PROJECTS) {
    bySlug.set(p.slug, projectToCmsRecord(p, "repo"));
  }

  let storageMode: "supabase" | "fallback" = "fallback";
  const supabaseAdmin = getSupabaseAdmin();
  if (supabaseAdmin) {
    try {
      const { data, error } = await supabaseAdmin
        .from("cms_projects")
        .select("*")
        .order("updated_at", { ascending: false });

      if (!error && data) {
        storageMode = "supabase";
        for (const row of data) {
          const slug = String(row.slug);
          const json = row.data_json as PortfolioProject;
          if (!json || typeof json !== "object") continue;
          const status: CmsProjectStatus = row.status === "hidden" ? "hidden" : "published";
          bySlug.set(
            slug,
            projectToCmsRecord(
              json,
              bySlug.has(slug) ? "cms_override" : "cms_custom",
              status,
              typeof row.updated_at === "string" ? row.updated_at : undefined,
            ),
          );
        }
      }
    } catch {
      // Fall back below
    }
  }

  if (storageMode === "fallback") {
    const fb = getCmsFallback();
    for (const delSlug of fb.deletedProjects) bySlug.delete(delSlug);
    for (const [slug, rec] of fb.projects.entries()) {
      bySlug.set(slug, rec);
    }
  }

  let list = Array.from(bySlug.values());
  if (!includeHidden) {
    list = list.filter((p) => p.status === "published");
  }
  return { projects: list, storageMode };
}

export async function upsertCmsProject(
  input: {
    slug: string;
    trackId?: number;
    tier?: SkillTier;
    status?: CmsProjectStatus;
    title?: { bn: string; en: string };
    tagline?: { bn: string; en: string };
    estimatedHours?: string;
    skills?: string[];
    data?: Partial<PortfolioProject>;
  },
  actor?: AuditActor | null,
): Promise<{ project: CmsProjectRecord; storageMode: "supabase" | "fallback" }> {
  const slug = input.slug.trim().toLowerCase().replace(/[^a-z0-9-]/g, "-");
  const { projects } = await getEffectiveProjects(true);
  const existing = projects.find((p) => p.slug === slug);

  const baseData: PortfolioProject = existing?.data ?? {
    slug,
    trackId: input.trackId ?? 1,
    tier: input.tier ?? "Practitioner",
    title: input.title ?? { bn: slug, en: slug },
    tagline: input.tagline ?? { bn: "", en: "" },
    skills: input.skills ?? [],
    owaspTags: [],
    estimatedHours: input.estimatedHours ?? "6–10 hrs",
    deliverables: [],
    interviewPitch: { bn: "", en: "" },
  };

  const mergedData: PortfolioProject = {
    ...baseData,
    ...(input.data ?? {}),
    slug,
    trackId: input.trackId ?? input.data?.trackId ?? baseData.trackId,
    tier: input.tier ?? input.data?.tier ?? baseData.tier,
    title: input.title ?? input.data?.title ?? baseData.title,
    tagline: input.tagline ?? input.data?.tagline ?? baseData.tagline,
    estimatedHours: input.estimatedHours ?? input.data?.estimatedHours ?? baseData.estimatedHours,
    skills: input.skills ?? input.data?.skills ?? baseData.skills,
  };

  const status: CmsProjectStatus = input.status ?? existing?.status ?? "published";
  const now = new Date().toISOString();
  const isRepo = PORTFOLIO_PROJECTS.some((p) => p.slug === slug);
  const record = projectToCmsRecord(
    mergedData,
    isRepo ? "cms_override" : "cms_custom",
    status,
    now,
  );

  let storageMode: "supabase" | "fallback" = "fallback";
  const supabaseAdmin = getSupabaseAdmin();
  if (supabaseAdmin) {
    try {
      const actorUuid =
        actor?.id && /^[0-9a-f-]{36}$/i.test(actor.id) ? actor.id : null;
      const { error } = await supabaseAdmin.from("cms_projects").upsert(
        {
          slug,
          status,
          data_json: mergedData,
          updated_by: actorUuid,
          updated_at: now,
        },
        { onConflict: "slug" },
      );
      if (!error) storageMode = "supabase";
    } catch {
      // Fall back below
    }
  }

  const fb = getCmsFallback();
  fb.deletedProjects.delete(slug);
  fb.projects.set(slug, record);

  await logAdminAudit({
    actor,
    action: existing ? "project.update" : "project.create",
    entityType: "cms_project",
    entityId: slug,
    diffSummary: `${existing ? "Updated" : "Created"} project "${mergedData.title.en}" (status=${status})`,
  });

  return { project: record, storageMode };
}

export async function deleteCmsProject(
  slug: string,
  actor?: AuditActor | null,
): Promise<{ deleted: boolean; storageMode: "supabase" | "fallback" }> {
  let storageMode: "supabase" | "fallback" = "fallback";
  const supabaseAdmin = getSupabaseAdmin();
  if (supabaseAdmin) {
    try {
      const { error } = await supabaseAdmin.from("cms_projects").delete().eq("slug", slug);
      if (!error) storageMode = "supabase";
    } catch {
      // Fall back below
    }
  }

  const fb = getCmsFallback();
  fb.projects.delete(slug);
  fb.deletedProjects.add(slug);

  await logAdminAudit({
    actor,
    action: "project.delete",
    entityType: "cms_project",
    entityId: slug,
    diffSummary: `Removed/reverted CMS project "${slug}"`,
  });

  return { deleted: true, storageMode };
}

// ============================================================================
// Admin Users & RBAC
// ============================================================================
function normalizeUserRole(raw: unknown): UserRole {
  const s = String(raw ?? "learner");
  if (s === "super_admin" || s === "admin") return "super_admin";
  if (s === "instructor") return "instructor";
  return "learner";
}

export async function listAdminUsers(search?: string): Promise<{
  users: AdminUserRecord[];
  storageMode: "supabase" | "fallback";
}> {
  const supabaseAdmin = getSupabaseAdmin();
  if (supabaseAdmin) {
    try {
      const [profilesRes, progressRes, attemptsRes, certsRes] = await Promise.all([
        supabaseAdmin.from("profiles").select("*").order("updated_at", { ascending: false }).limit(200),
        supabaseAdmin.from("lesson_progress").select("user_id, status").eq("status", "done"),
        supabaseAdmin.from("exam_attempts").select("user_id, passed").eq("passed", true),
        supabaseAdmin.from("certificates").select("user_id, status").eq("status", "active"),
      ]);

      if (!profilesRes.error && profilesRes.data) {
        const lessonCountByUser = new Map<string, number>();
        for (const r of progressRes.data ?? []) {
          const uid = String(r.user_id);
          lessonCountByUser.set(uid, (lessonCountByUser.get(uid) ?? 0) + 1);
        }
        const examCountByUser = new Map<string, number>();
        for (const r of attemptsRes.data ?? []) {
          if (!r.user_id) continue;
          const uid = String(r.user_id);
          examCountByUser.set(uid, (examCountByUser.get(uid) ?? 0) + 1);
        }
        const certCountByUser = new Map<string, number>();
        for (const r of certsRes.data ?? []) {
          if (!r.user_id) continue;
          const uid = String(r.user_id);
          certCountByUser.set(uid, (certCountByUser.get(uid) ?? 0) + 1);
        }

        let users: AdminUserRecord[] = profilesRes.data.map((p) => {
          const uid = String(p.id);
          return {
            id: uid,
            username: String(p.username ?? uid.slice(0, 8)),
            displayName: String(p.display_name ?? "LearnCS Learner"),
            email: null,
            role: normalizeUserRole(p.role),
            isSuspended: Boolean(p.is_suspended ?? false),
            targetRole: String(p.target_role ?? ""),
            lessonsCompleted: lessonCountByUser.get(uid) ?? 0,
            examsPassed: examCountByUser.get(uid) ?? 0,
            certificatesCount: certCountByUser.get(uid) ?? 0,
            lastSeenAt: p.last_seen_at ? String(p.last_seen_at) : null,
            updatedAt: String(p.updated_at ?? new Date().toISOString()),
          };
        });

        if (search?.trim()) {
          const needle = search.trim().toLowerCase();
          users = users.filter(
            (u) =>
              u.displayName.toLowerCase().includes(needle) ||
              u.username.toLowerCase().includes(needle) ||
              (u.email ?? "").toLowerCase().includes(needle),
          );
        }
        return { users, storageMode: "supabase" };
      }
    } catch {
      // Fall back below
    }
  }

  let users = Array.from(getCmsFallback().users.values());
  if (search?.trim()) {
    const needle = search.trim().toLowerCase();
    users = users.filter(
      (u) =>
        u.displayName.toLowerCase().includes(needle) ||
        u.username.toLowerCase().includes(needle) ||
        (u.email ?? "").toLowerCase().includes(needle),
    );
  }
  return { users, storageMode: "fallback" };
}

export async function updateAdminUser(
  id: string,
  patch: { role?: UserRole; isSuspended?: boolean },
  actor?: AuditActor | null,
): Promise<{ user: AdminUserRecord | null; storageMode: "supabase" | "fallback" }> {
  const supabaseAdmin = getSupabaseAdmin();
  if (supabaseAdmin && /^[0-9a-f-]{36}$/i.test(id)) {
    try {
      const dbPatch: Record<string, unknown> = { updated_at: new Date().toISOString() };
      if (patch.role) dbPatch.role = patch.role;
      if (typeof patch.isSuspended === "boolean") dbPatch.is_suspended = patch.isSuspended;

      const { data, error } = await supabaseAdmin
        .from("profiles")
        .update(dbPatch)
        .eq("id", id)
        .select("*")
        .maybeSingle();

      if (!error && data) {
        const user: AdminUserRecord = {
          id: String(data.id),
          username: String(data.username ?? ""),
          displayName: String(data.display_name ?? ""),
          email: null,
          role: normalizeUserRole(data.role),
          isSuspended: Boolean(data.is_suspended ?? false),
          targetRole: String(data.target_role ?? ""),
          lessonsCompleted: 0,
          examsPassed: 0,
          certificatesCount: 0,
          lastSeenAt: data.last_seen_at ? String(data.last_seen_at) : null,
          updatedAt: String(data.updated_at),
        };
        await logAdminAudit({
          actor,
          action: "user.update",
          entityType: "profile",
          entityId: id,
          diffSummary: `Updated user ${user.username}: role=${user.role}, suspended=${user.isSuspended}`,
        });
        return { user, storageMode: "supabase" };
      }
    } catch {
      // Fall back below
    }
  }

  const fb = getCmsFallback();
  const existing = fb.users.get(id);
  if (!existing) return { user: null, storageMode: "fallback" };
  if (patch.role) existing.role = patch.role;
  if (typeof patch.isSuspended === "boolean") existing.isSuspended = patch.isSuspended;
  existing.updatedAt = new Date().toISOString();

  await logAdminAudit({
    actor,
    action: "user.update",
    entityType: "profile",
    entityId: id,
    diffSummary: `Updated user ${existing.username}: role=${existing.role}, suspended=${existing.isSuspended}`,
  });

  return { user: existing, storageMode: "fallback" };
}

export function getStaticPracticeCounts() {
  return {
    exercises: EXERCISES.length,
    microBuilds: MICRO_BUILDS.length,
    projects: PORTFOLIO_PROJECTS.length,
  };
}
