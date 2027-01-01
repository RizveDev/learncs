"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertCircle,
  Award,
  Ban,
  BarChart3,
  BookOpen,
  CalendarCheck2,
  CheckCircle2,
  Database,
  DollarSign,
  Edit3,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  FolderGit2,
  LayoutDashboard,
  LayoutTemplate,
  Loader2,
  Menu,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  Search,
  Settings,
  Settings2,
  ShieldCheck,
  SlidersHorizontal,
  Trash2,
  Upload,
  Users,
  Video,
  X,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { COURSES } from "@/data/courses";
import { supabase } from "@/lib/supabase";
import type {
  AdminOverviewStats,
  BookingStatus,
  CertificateRecord,
  CertificateTier,
  ExamConfig,
  ExamDifficulty,
  ExamQuestionAdmin,
  MentorshipBooking,
} from "@/types/certification";
import type { AuditLogEntry } from "@/types/cms";
import { AdminCoursesPanel } from "./admin/AdminCoursesPanel";
import { AdminLessonsPanel } from "./admin/AdminLessonsPanel";
import { AdminPracticePanel } from "./admin/AdminPracticePanel";
import { AdminUsersPanel } from "./admin/AdminUsersPanel";
import { AdminAppearancePanel } from "./admin/AdminAppearancePanel";
import { AdminSettingsPanel } from "./admin/AdminSettingsPanel";
import { AdminServiceRequestsPanel } from "./admin/AdminServiceRequestsPanel";

type AdminSection =
  | "overview"
  | "courses"
  | "lessons"
  | "practice"
  | "exams"
  | "certificates"
  | "bookings"
  | "services"
  | "users"
  | "appearance"
  | "settings";

interface QuestionFormState {
  id?: string;
  courseSlug: string;
  moduleTag: string;
  difficulty: ExamDifficulty;
  questionBn: string;
  questionEn: string;
  options: { bn: string; en: string }[];
  correctIndex: number;
  explanationBn: string;
  explanationEn: string;
  isActive: boolean;
}

const EMPTY_QUESTION = (courseSlug: string): QuestionFormState => ({
  courseSlug,
  moduleTag: "core",
  difficulty: "Practitioner",
  questionBn: "",
  questionEn: "",
  options: [
    { bn: "", en: "" },
    { bn: "", en: "" },
    { bn: "", en: "" },
    { bn: "", en: "" },
  ],
  correctIndex: 0,
  explanationBn: "",
  explanationEn: "",
  isActive: true,
});

function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

function parseBulkQuestions(
  raw: string,
  defaultCourseSlug: string
): Partial<ExamQuestionAdmin>[] {
  const trimmed = raw.trim();
  if (!trimmed) return [];

  if (trimmed.startsWith("[") || trimmed.startsWith("{")) {
    const parsed = JSON.parse(trimmed);
    const arr = Array.isArray(parsed)
      ? parsed
      : Array.isArray(parsed.questions)
        ? parsed.questions
        : [parsed];
    return arr.map((item: Record<string, unknown>) => {
      const q = item.question as { bn?: string; en?: string } | string | undefined;
      const exp = item.explanation as { bn?: string; en?: string } | string | undefined;
      const opts = Array.isArray(item.options)
        ? item.options.map((o: unknown) =>
            typeof o === "string"
              ? { bn: o, en: o }
              : {
                  bn: String(
                    (o as { bn?: string; en?: string })?.bn ??
                      (o as { en?: string })?.en ??
                      ""
                  ),
                  en: String(
                    (o as { en?: string; bn?: string })?.en ??
                      (o as { bn?: string })?.bn ??
                      ""
                  ),
                }
          )
        : [];
      return {
        courseSlug: String(item.courseSlug || defaultCourseSlug),
        moduleTag: String(item.moduleTag || "imported"),
        difficulty: (item.difficulty as ExamDifficulty) || "Practitioner",
        question:
          typeof q === "string"
            ? { bn: q, en: q }
            : {
                bn: String(q?.bn ?? q?.en ?? item.question_bn ?? ""),
                en: String(q?.en ?? q?.bn ?? item.question_en ?? ""),
              },
        options: opts,
        correctIndex: Number(item.correctIndex ?? item.correct_index ?? 0),
        explanation:
          typeof exp === "string"
            ? { bn: exp, en: exp }
            : {
                bn: String(exp?.bn ?? exp?.en ?? item.explanation_bn ?? ""),
                en: String(exp?.en ?? exp?.bn ?? item.explanation_en ?? ""),
              },
        isActive: item.isActive !== false,
      };
    });
  }

  const lines = trimmed.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length === 0) return [];
  const startIdx = lines[0].toLowerCase().includes("question") ? 1 : 0;
  const out: Partial<ExamQuestionAdmin>[] = [];

  for (let i = startIdx; i < lines.length; i++) {
    const cols = parseCsvLine(lines[i]);
    if (cols.length < 11) continue;
    const diffRaw = cols[11] || "Practitioner";
    const difficulty: ExamDifficulty =
      diffRaw === "Apprentice" || diffRaw === "Expert" ? diffRaw : "Practitioner";
    out.push({
      courseSlug: defaultCourseSlug,
      moduleTag: cols[12] || "csv-import",
      difficulty,
      question: { bn: cols[0] || cols[1], en: cols[1] || cols[0] },
      options: [
        { bn: cols[2] || cols[3], en: cols[3] || cols[2] },
        { bn: cols[4] || cols[5], en: cols[5] || cols[4] },
        { bn: cols[6] || cols[7], en: cols[7] || cols[6] },
        { bn: cols[8] || cols[9], en: cols[9] || cols[8] },
      ],
      correctIndex: Math.max(0, Math.min(3, Number(cols[10]) || 0)),
      explanation: {
        bn: cols[13] || cols[14] || "",
        en: cols[14] || cols[13] || "",
      },
      isActive: true,
    });
  }
  return out;
}

const SIDEBAR_ITEMS: {
  id: AdminSection;
  icon: React.ComponentType<{ className?: string }>;
  bn: string;
  en: string;
  group: "core" | "content" | "ops" | "system";
}[] = [
  { id: "overview", icon: LayoutDashboard, bn: "১. ওভারভিউ ও অ্যানালিটিক্স", en: "1. Overview & Analytics", group: "core" },
  { id: "courses", icon: BookOpen, bn: "২. কোর্স ও মডিউল", en: "2. Courses & Modules", group: "content" },
  { id: "lessons", icon: FileText, bn: "৩. লেসন স্টুডিও", en: "3. Lessons Studio", group: "content" },
  { id: "practice", icon: FolderGit2, bn: "৪. প্র্যাকটিস ও প্রজেক্ট", en: "4. Practice & Projects", group: "content" },
  { id: "exams", icon: BarChart3, bn: "৫. এক্সাম ও প্রশ্নব্যাংক", en: "5. Exams & Question Bank", group: "ops" },
  { id: "certificates", icon: Award, bn: "৬. সার্টিফিকেট ও প্রো সিল", en: "6. Certificates & Gold Seal", group: "ops" },
  { id: "bookings", icon: CalendarCheck2, bn: "৭. মেন্টরশিপ ও TrxID বুকিং", en: "7. Mentorship & Bookings", group: "ops" },
  { id: "services", icon: FolderGit2, bn: "৮. স্টুডিও সার্ভিস রিকোয়েস্ট", en: "8. Service Requests", group: "ops" },
  { id: "users", icon: Users, bn: "৯. ইউজার ও রোল (RBAC)", en: "9. Users & Roles", group: "system" },
  { id: "appearance", icon: LayoutTemplate, bn: "১০. হোমপেজ, নেভ ও ব্যানার", en: "10. Homepage, Nav & Banners", group: "system" },
  { id: "settings", icon: Settings, bn: "১১. সেটিংস ও অডিট লগ", en: "11. Site Settings & Logs", group: "system" },
];

export function AdminDashboardClient() {
  const { lang, user } = useApp();

  const [activeSection, setActiveSection] = useState<AdminSection>("overview");
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [demoMode, setDemoMode] = useState<boolean>(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const [toast, setToast] = useState<{ kind: "ok" | "err"; text: string } | null>(null);

  // Overview + Recent Audit Logs + Top Course Question Counts
  const [overview, setOverview] = useState<AdminOverviewStats | null>(null);
  const [recentLogs, setRecentLogs] = useState<AuditLogEntry[]>([]);
  const [loadingOverview, setLoadingOverview] = useState(false);

  // Section 5: Exams & Question Bank
  const [selectedCourse, setSelectedCourse] = useState<string>(COURSES[0]?.slug ?? "c");
  const [questions, setQuestions] = useState<ExamQuestionAdmin[]>([]);
  const [courseCounts, setCourseCounts] = useState<Record<string, number>>({});
  const [questionSearch, setQuestionSearch] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState<"ALL" | ExamDifficulty>("ALL");
  const [loadingQuestions, setLoadingQuestions] = useState(false);

  const [showQuestionForm, setShowQuestionForm] = useState(false);
  const [questionForm, setQuestionForm] = useState<QuestionFormState>(
    EMPTY_QUESTION(COURSES[0]?.slug ?? "c")
  );
  const [savingQuestion, setSavingQuestion] = useState(false);

  const [showBulkImport, setShowBulkImport] = useState(false);
  const [bulkRaw, setBulkRaw] = useState("");
  const [importingBulk, setImportingBulk] = useState(false);

  const [showConfigEditor, setShowConfigEditor] = useState(false);
  const [examConfig, setExamConfig] = useState<ExamConfig>({
    courseSlug: COURSES[0]?.slug ?? "c",
    isEnabled: true,
    questionCount: 35,
    passPercent: 75,
    durationMinutes: 35,
    minCourseProgressPercent: 80,
    cooldownHours: 12,
    maxTabSwitches: 5,
    proInterviewPriceBdt: 1500,
    proInterviewPriceUsd: 19,
  });
  const [savingConfig, setSavingConfig] = useState(false);

  // Section 6: Certificates
  const [certificates, setCertificates] = useState<CertificateRecord[]>([]);
  const [certTierFilter, setCertTierFilter] = useState<"all" | CertificateTier>("all");
  const [loadingCerts, setLoadingCerts] = useState(false);
  const [certForm, setCertForm] = useState({
    courseSlug: COURSES[0]?.slug ?? "c",
    recipientName: "",
    recipientEmail: "",
    scorePercent: 92,
    tier: "paid_live_interview" as CertificateTier,
    interviewerName: "LearnCS Principal Mentor",
    interviewNotes: "",
  });
  const [issuingCert, setIssuingCert] = useState(false);

  // Section 7: Bookings
  const [bookings, setBookings] = useState<MentorshipBooking[]>([]);
  const [bookingRevenueBdt, setBookingRevenueBdt] = useState(0);
  const [bookingStatusFilter, setBookingStatusFilter] = useState<"all" | BookingStatus>("all");
  const [loadingBookings, setLoadingBookings] = useState(false);
  const [editingBookingId, setEditingBookingId] = useState<string | null>(null);
  const [bookingMeetingUrl, setBookingMeetingUrl] = useState("");
  const [bookingScheduledAt, setBookingScheduledAt] = useState("");
  const [bookingAdminNotes, setBookingAdminNotes] = useState("");
  const [updatingBooking, setUpdatingBooking] = useState(false);

  const notify = useCallback((kind: "ok" | "err", text: string) => {
    setToast({ kind, text });
    window.setTimeout(() => {
      setToast((prev) => (prev?.text === text ? null : prev));
    }, 4000);
  }, []);

  const getAdminHeaders = useCallback(async (): Promise<Record<string, string>> => {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (supabase) {
      try {
        const { data } = await supabase.auth.getSession();
        const token = data.session?.access_token;
        if (token) {
          headers.Authorization = `Bearer ${token}`;
        }
      } catch {
        // fallback to demo header
      }
    }
    if (demoMode) {
      headers["x-local-admin-demo"] = "1";
    }
    return headers;
  }, [demoMode]);

  const adminFetch = useCallback(
    async (url: string, init?: RequestInit) => {
      const headers = await getAdminHeaders();
      const res = await fetch(url, {
        ...init,
        headers: {
          ...headers,
          ...(init?.headers ?? {}),
        },
        cache: "no-store",
      });
      if (res.status === 401 || res.status === 403) {
        const body = await res.json().catch(() => ({}));
        setAuthError(
          body.error ||
            "Admin authorization required. Sign in with an admin account or enable Local Dev Demo Mode."
        );
        throw new Error(body.error || "Unauthorized");
      }
      setAuthError(null);
      return res;
    },
    [getAdminHeaders]
  );

  const loadOverview = useCallback(async () => {
    setLoadingOverview(true);
    try {
      const [ovRes, logRes, qRes] = await Promise.all([
        adminFetch("/api/admin/overview"),
        adminFetch("/api/admin/audit-logs?limit=8"),
        adminFetch(`/api/admin/questions?courseSlug=${encodeURIComponent(selectedCourse)}`),
      ]);
      if (ovRes.ok) {
        const data = await ovRes.json();
        setOverview(data.stats ?? null);
      }
      if (logRes.ok) {
        const lData = await logRes.json();
        setRecentLogs(Array.isArray(lData.logs) ? lData.logs : []);
      }
      if (qRes.ok) {
        const qData = await qRes.json();
        if (qData.courseCounts && typeof qData.courseCounts === "object") {
          setCourseCounts(qData.courseCounts);
        }
      }
    } catch {
      // handled
    } finally {
      setLoadingOverview(false);
    }
  }, [adminFetch, selectedCourse]);

  const loadQuestionsAndConfig = useCallback(async () => {
    setLoadingQuestions(true);
    try {
      const params = new URLSearchParams();
      if (selectedCourse) params.set("courseSlug", selectedCourse);
      if (questionSearch.trim()) params.set("search", questionSearch.trim());

      const [qRes, cRes] = await Promise.all([
        adminFetch(`/api/admin/questions?${params.toString()}`),
        adminFetch(`/api/admin/configs?courseSlug=${encodeURIComponent(selectedCourse)}`),
      ]);

      if (qRes.ok) {
        const qData = await qRes.json();
        setQuestions(Array.isArray(qData.questions) ? qData.questions : []);
        if (qData.courseCounts && typeof qData.courseCounts === "object") {
          setCourseCounts(qData.courseCounts);
        }
      }
      if (cRes.ok) {
        const cData = await cRes.json();
        const found = Array.isArray(cData.configs)
          ? cData.configs.find((cfg: ExamConfig) => cfg.courseSlug === selectedCourse) ??
            cData.configs[0]
          : null;
        if (found) {
          setExamConfig(found);
        } else {
          setExamConfig({
            courseSlug: selectedCourse,
            isEnabled: true,
            questionCount: 35,
            passPercent: 75,
            durationMinutes: 35,
            minCourseProgressPercent: 80,
            cooldownHours: 12,
            maxTabSwitches: 5,
            proInterviewPriceBdt: 1500,
            proInterviewPriceUsd: 19,
          });
        }
      }
    } catch {
      // handled
    } finally {
      setLoadingQuestions(false);
    }
  }, [adminFetch, selectedCourse, questionSearch]);

  const loadCertificates = useCallback(async () => {
    setLoadingCerts(true);
    try {
      const params = new URLSearchParams();
      if (certTierFilter !== "all") params.set("tier", certTierFilter);
      const res = await adminFetch(`/api/admin/certificates?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setCertificates(Array.isArray(data.certificates) ? data.certificates : []);
      }
    } catch {
      // handled
    } finally {
      setLoadingCerts(false);
    }
  }, [adminFetch, certTierFilter]);

  const loadBookings = useCallback(async () => {
    setLoadingBookings(true);
    try {
      const params = new URLSearchParams();
      if (bookingStatusFilter !== "all") params.set("status", bookingStatusFilter);
      const res = await adminFetch(`/api/admin/bookings?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setBookings(Array.isArray(data.bookings) ? data.bookings : []);
        setBookingRevenueBdt(Number(data.totalRevenueBdt ?? 0));
      }
    } catch {
      // handled
    } finally {
      setLoadingBookings(false);
    }
  }, [adminFetch, bookingStatusFilter]);

  useEffect(() => {
    void loadOverview();
  }, [loadOverview]);

  useEffect(() => {
    if (activeSection === "exams") void loadQuestionsAndConfig();
    if (activeSection === "certificates") void loadCertificates();
    if (activeSection === "bookings") void loadBookings();
  }, [activeSection, loadQuestionsAndConfig, loadCertificates, loadBookings]);

  const filteredQuestions = useMemo(() => {
    if (difficultyFilter === "ALL") return questions;
    return questions.filter((q) => q.difficulty === difficultyFilter);
  }, [questions, difficultyFilter]);

  const topCourseBars = useMemo(() => {
    const entries = Object.entries(courseCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);
    const max = entries[0]?.[1] || 1;
    return entries.map(([slug, count]) => ({
      slug,
      count,
      pct: Math.max(8, Math.round((count / max) * 100)),
    }));
  }, [courseCounts]);

  // --- Handlers: Exams ---
  const handleSaveQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingQuestion(true);
    try {
      const payload = {
        id: questionForm.id,
        courseSlug: questionForm.courseSlug,
        moduleTag: questionForm.moduleTag.trim() || "core",
        difficulty: questionForm.difficulty,
        question: {
          bn: questionForm.questionBn.trim() || questionForm.questionEn.trim(),
          en: questionForm.questionEn.trim() || questionForm.questionBn.trim(),
        },
        options: questionForm.options.map((o) => ({
          bn: o.bn.trim() || o.en.trim(),
          en: o.en.trim() || o.bn.trim(),
        })),
        correctIndex: questionForm.correctIndex,
        explanation: {
          bn: questionForm.explanationBn.trim() || questionForm.explanationEn.trim(),
          en: questionForm.explanationEn.trim() || questionForm.explanationBn.trim(),
        },
        isActive: questionForm.isActive,
      };
      const isEdit = Boolean(questionForm.id);
      const res = await adminFetch("/api/admin/questions", {
        method: isEdit ? "PATCH" : "POST",
        body: JSON.stringify(isEdit ? payload : { question: payload }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save question");
      notify("ok", isEdit ? "Question updated." : "New MCQ added.");
      setShowQuestionForm(false);
      setQuestionForm(EMPTY_QUESTION(selectedCourse));
      await Promise.all([loadQuestionsAndConfig(), loadOverview()]);
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Could not save question.");
    } finally {
      setSavingQuestion(false);
    }
  };

  const handleDeleteQuestion = async (id: string) => {
    try {
      const res = await adminFetch(`/api/admin/questions?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed");
      notify("ok", "Question removed.");
      await Promise.all([loadQuestionsAndConfig(), loadOverview()]);
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Could not delete question.");
    }
  };

  const handleBulkImport = async () => {
    setImportingBulk(true);
    try {
      const parsed = parseBulkQuestions(bulkRaw, selectedCourse);
      if (parsed.length === 0) throw new Error("No valid questions found.");
      const res = await adminFetch("/api/admin/questions", {
        method: "POST",
        body: JSON.stringify({ questions: parsed }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Bulk import failed");
      notify("ok", `Imported ${data.inserted ?? parsed.length} questions.`);
      setBulkRaw("");
      setShowBulkImport(false);
      await Promise.all([loadQuestionsAndConfig(), loadOverview()]);
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Invalid JSON/CSV format.");
    } finally {
      setImportingBulk(false);
    }
  };

  const handleBulkFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setBulkRaw(reader.result);
    };
    reader.readAsText(file);
  };

  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingConfig(true);
    try {
      const res = await adminFetch("/api/admin/configs", {
        method: "PATCH",
        body: JSON.stringify({ ...examConfig, courseSlug: selectedCourse }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save config");
      if (data.config) setExamConfig(data.config);
      notify("ok", `Exam config saved for ${selectedCourse}.`);
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Could not save exam config.");
    } finally {
      setSavingConfig(false);
    }
  };

  // --- Handlers: Certificates ---
  const handleIssueCertificate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!certForm.recipientName.trim()) {
      notify("err", "Recipient name is required.");
      return;
    }
    setIssuingCert(true);
    try {
      const res = await adminFetch("/api/admin/certificates", {
        method: "POST",
        body: JSON.stringify({
          recipientName: certForm.recipientName.trim(),
          recipientEmail: certForm.recipientEmail.trim() || undefined,
          courseSlug: certForm.courseSlug,
          tier: certForm.tier,
          scorePercent: Number(certForm.scorePercent) || 90,
          interviewerName: certForm.interviewerName.trim() || undefined,
          interviewNotes: certForm.interviewNotes.trim() || undefined,
          zoomVerifiedAt:
            certForm.tier === "paid_live_interview" ? new Date().toISOString() : undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not issue certificate");
      notify("ok", `Certificate issued: ${data.certificate?.certCode ?? "Success"}`);
      setCertForm((p) => ({ ...p, recipientName: "", recipientEmail: "", interviewNotes: "" }));
      await Promise.all([loadCertificates(), loadOverview()]);
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Could not issue certificate.");
    } finally {
      setIssuingCert(false);
    }
  };

  const handleToggleCertStatus = async (cert: CertificateRecord) => {
    const nextStatus = cert.status === "active" ? "revoked" : "active";
    try {
      const res = await adminFetch("/api/admin/certificates", {
        method: "PATCH",
        body: JSON.stringify({
          id: cert.id,
          status: nextStatus,
          revokeReason: nextStatus === "revoked" ? "Revoked by admin" : "",
        }),
      });
      if (!res.ok) throw new Error("Status update failed");
      notify("ok", `Certificate ${cert.certCode} → ${nextStatus}`);
      await Promise.all([loadCertificates(), loadOverview()]);
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Could not update certificate.");
    }
  };

  // --- Handlers: Bookings ---
  const handleUpdateBooking = async (
    id: string,
    status: BookingStatus,
    meetingUrl?: string,
    scheduledAt?: string,
    adminNotes?: string
  ) => {
    setUpdatingBooking(true);
    try {
      const res = await adminFetch("/api/admin/bookings", {
        method: "PATCH",
        body: JSON.stringify({
          id,
          status,
          meetingUrl: meetingUrl?.trim() || undefined,
          scheduledAt: scheduledAt?.trim() || undefined,
          adminNotes: adminNotes?.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Booking update failed");
      notify("ok", `Booking marked as ${status}.`);
      setEditingBookingId(null);
      await Promise.all([loadBookings(), loadOverview()]);
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Could not update booking.");
    } finally {
      setUpdatingBooking(false);
    }
  };

  const renderSidebarNav = () => (
    <nav aria-label="Admin Sections" className="space-y-1 p-3">
      <div className="mb-3 px-2.5 pt-1">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--brand-soft)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--brand)]">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>Enterprise CMS</span>
        </div>
        <p className="mt-1.5 text-xs font-bold text-[var(--text)]">
          {lang === "bn" ? "অ্যাডমিন কন্ট্রোল সেন্টার" : "Admin Control Center"}
        </p>
      </div>

      {SIDEBAR_ITEMS.map((item) => {
        const Icon = item.icon;
        const active = activeSection === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setActiveSection(item.id);
              setMobileSidebarOpen(false);
            }}
            className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-semibold transition cursor-pointer ${
              active
                ? "bg-[var(--brand)] text-[var(--on-brand)]"
                : "text-[var(--text-muted)] hover:bg-[var(--surface-alt)] hover:text-[var(--text)]"
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span className="truncate">{item[lang]}</span>
          </button>
        );
      })}
    </nav>
  );

  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-1">
      {/* Desktop Sticky Left Sidebar */}
      <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-64 shrink-0 overflow-y-auto border-r border-[var(--border)] bg-[var(--surface)] lg:block">
        {renderSidebarNav()}
      </aside>

      {/* Mobile Drawer */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <aside className="relative z-10 h-full w-72 max-w-[85vw] overflow-y-auto bg-[var(--surface)] shadow-2xl">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(false)}
              className="absolute right-3 top-3 rounded p-1 text-[var(--text-muted)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            {renderSidebarNav()}
          </aside>
        </div>
      )}

      {/* Main Admin Workspace */}
      <div className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
        {/* Top Utility Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] lg:hidden cursor-pointer"
              aria-label="Open admin navigation"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-[var(--text)] sm:text-2xl">
                {SIDEBAR_ITEMS.find((s) => s.id === activeSection)?.[lang]}
              </h1>
              <p className="text-xs text-[var(--text-muted)]">
                {lang === "bn"
                  ? `স্টোরেজ: ${overview?.storageMode ?? "fallback"} · কোড পুশ ছাড়াই লাইভ কন্ট্রোল`
                  : `Storage: ${overview?.storageMode ?? "fallback"} · Live CMS + On-Demand ISR`}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setDemoMode((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                demoMode
                  ? "border-amber-500/50 bg-amber-500/15 text-[var(--accent-amber)]"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]"
              }`}
            >
              <Database className="h-3.5 w-3.5" />
              <span>{demoMode ? "Dev Demo: ON" : "Live Auth"}</span>
            </button>

            <button
              type="button"
              onClick={() => void loadOverview()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text)] hover:border-[var(--brand)] cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loadingOverview ? "animate-spin" : ""}`} />
              <span>{lang === "bn" ? "রিফ্রেশ" : "Refresh"}</span>
            </button>
          </div>
        </div>

        {/* Auth Error or Local Dev Info */}
        {authError ? (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-700 dark:text-red-300">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{authError}</span>
            </div>
            <div className="flex gap-2">
              {!demoMode && (
                <button
                  type="button"
                  onClick={() => setDemoMode(true)}
                  className="rounded bg-[var(--brand)] px-3 py-1 font-bold text-[var(--on-brand)] cursor-pointer"
                >
                  Enable Dev Demo
                </button>
              )}
              <Link href="/auth" className="rounded border border-current px-3 py-1 font-semibold">
                Sign In
              </Link>
            </div>
          </div>
        ) : (
          !user &&
          demoMode && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-2 text-xs text-[var(--text-muted)]">
              <span>
                Local Dev Demo Mode active (`x-local-admin-demo: 1`). Sign in with an admin account in production.
              </span>
              <Link href="/auth" className="font-semibold text-[var(--brand)] hover:underline">
                Admin Login →
              </Link>
            </div>
          )
        )}

        {/* Toast */}
        {toast && (
          <div
            className={`mt-4 flex items-center justify-between rounded-lg border px-4 py-2.5 text-xs font-semibold ${
              toast.kind === "ok"
                ? "border-[var(--brand)] bg-[var(--brand-soft)] text-[var(--brand)]"
                : "border-red-500/40 bg-red-500/10 text-red-700 dark:text-red-300"
            }`}
          >
            <span>{toast.text}</span>
            <button type="button" onClick={() => setToast(null)} className="cursor-pointer">
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {/* ================= SECTION 1: OVERVIEW & ANALYTICS ================= */}
        {activeSection === "overview" && (
          <div className="mt-6 space-y-6">
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-muted)]">
                  <span>{lang === "bn" ? "মোট প্রশ্নব্যাংক" : "Question Bank"}</span>
                  <BookOpen className="h-4 w-4 text-[var(--brand)]" />
                </div>
                <p className="mt-2 font-mono-code text-2xl font-bold text-[var(--text)]">
                  {overview?.totalQuestions ?? "—"}
                </p>
                <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                  {overview ? `${overview.coursesWithQuestions} active courses` : "—"}
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-muted)]">
                  <span>{lang === "bn" ? "সার্টিফিকেট" : "Certificates"}</span>
                  <Award className="h-4 w-4 text-[var(--accent-amber)]" />
                </div>
                <p className="mt-2 font-mono-code text-2xl font-bold text-[var(--text)]">
                  {overview?.totalCertificates ?? "—"}
                </p>
                <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                  {overview
                    ? `${overview.freeCertificates} Free · ${overview.paidGoldCertificates} Gold`
                    : "—"}
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-muted)]">
                  <span>{lang === "bn" ? "পেন্ডিং বুকিং" : "Pending Bookings"}</span>
                  <Users className="h-4 w-4 text-[var(--brand)]" />
                </div>
                <p className="mt-2 font-mono-code text-2xl font-bold text-[var(--text)]">
                  {overview?.pendingBookings ?? "—"}
                </p>
                <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                  {overview ? `${overview.approvedBookings} approved` : "—"}
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-muted)]">
                  <span>{lang === "bn" ? "মোট রেভিনিউ" : "Verified Revenue"}</span>
                  <DollarSign className="h-4 w-4 text-[var(--brand)]" />
                </div>
                <p className="mt-2 font-mono-code text-2xl font-bold text-[var(--brand)]">
                  ৳{(overview?.totalRevenueBdt ?? 0).toLocaleString()}
                </p>
                <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                  {overview ? `${overview.activeBanners} live banners` : "—"}
                </p>
              </div>
            </div>

            {/* Visual Bar Breakdown + Recent Audit Logs */}
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3">
                <h3 className="flex items-center gap-2 text-sm font-bold text-[var(--text)]">
                  <BarChart3 className="h-4 w-4 text-[var(--brand)]" />
                  <span>Top Flagship Question Banks</span>
                </h3>
                <div className="space-y-2.5">
                  {topCourseBars.map((bar) => (
                    <div key={bar.slug} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono-code font-semibold text-[var(--text)]">
                          {bar.slug}
                        </span>
                        <span className="font-mono-code font-bold text-[var(--brand)]">
                          {bar.count} Qs
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--surface-alt)]">
                        <div
                          className="h-full rounded-full bg-[var(--brand)]"
                          style={{ width: `${bar.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-[var(--text)]">
                    <Activity className="h-4 w-4 text-[var(--brand)]" />
                    <span>Recent Admin Activity</span>
                  </h3>
                  <button
                    type="button"
                    onClick={() => setActiveSection("settings")}
                    className="text-xs font-semibold text-[var(--brand)] hover:underline cursor-pointer"
                  >
                    View all →
                  </button>
                </div>
                {recentLogs.length === 0 ? (
                  <p className="text-xs text-[var(--text-muted)]">No audit events recorded yet.</p>
                ) : (
                  <div className="divide-y divide-[var(--border-subtle)] text-xs">
                    {recentLogs.map((l) => (
                      <div key={l.id} className="py-2 flex items-start justify-between gap-2">
                        <div>
                          <span className="rounded bg-[var(--brand-soft)] px-1.5 py-0.5 font-mono-code text-[10px] font-bold text-[var(--brand)]">
                            {l.action}
                          </span>
                          <span className="ml-2 text-[var(--text)]">{l.diffSummary}</span>
                        </div>
                        <span className="shrink-0 font-mono-code text-[10px] text-[var(--text-muted)]">
                          {new Date(l.createdAt).toLocaleTimeString()}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ================= SECTION 2: COURSES & MODULES ================= */}
        {activeSection === "courses" && (
          <div className="mt-6">
            <AdminCoursesPanel
              lang={lang}
              adminFetch={adminFetch}
              notify={notify}
              onMutated={() => void loadOverview()}
            />
          </div>
        )}

        {/* ================= SECTION 3: LESSONS STUDIO ================= */}
        {activeSection === "lessons" && (
          <div className="mt-6">
            <AdminLessonsPanel
              lang={lang}
              adminFetch={adminFetch}
              notify={notify}
              onMutated={() => void loadOverview()}
            />
          </div>
        )}

        {/* ================= SECTION 4: PRACTICE & PROJECTS ================= */}
        {activeSection === "practice" && (
          <div className="mt-6">
            <AdminPracticePanel
              lang={lang}
              adminFetch={adminFetch}
              notify={notify}
              onMutated={() => void loadOverview()}
            />
          </div>
        )}

        {/* ================= SECTION 5: EXAMS & QUESTION BANK ================= */}
        {activeSection === "exams" && (
          <div className="mt-6 space-y-5">
            <div className="flex flex-col gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                <select
                  value={selectedCourse}
                  onChange={(e) => {
                    setSelectedCourse(e.target.value);
                    setShowQuestionForm(false);
                  }}
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs font-semibold text-[var(--text)]"
                >
                  {COURSES.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.title[lang]} ({courseCounts[c.slug] ?? 0} Qs)
                    </option>
                  ))}
                </select>
                <span className="rounded-full bg-[var(--brand-soft)] px-2.5 py-1 font-mono-code text-xs font-bold text-[var(--brand)]">
                  {courseCounts[selectedCourse] ?? questions.length} Qs
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setQuestionForm(EMPTY_QUESTION(selectedCourse));
                    setShowQuestionForm((v) => !v);
                    setShowBulkImport(false);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-3 py-2 text-xs font-bold text-[var(--on-brand)] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add MCQ</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowBulkImport((v) => !v);
                    setShowQuestionForm(false);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs font-bold text-[var(--text)] cursor-pointer"
                >
                  <Upload className="h-3.5 w-3.5 text-[var(--brand)]" />
                  <span>Bulk JSON/CSV</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowConfigEditor((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs font-bold text-[var(--text)] cursor-pointer"
                >
                  <Settings2 className="h-3.5 w-3.5 text-[var(--brand)]" />
                  <span>Exam Config</span>
                </button>
              </div>
            </div>

            {showConfigEditor && (
              <form
                onSubmit={handleSaveConfig}
                className="rounded-xl border border-[var(--brand)]/50 bg-[var(--surface)] p-5 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-[var(--text)]">
                    <SlidersHorizontal className="h-4 w-4 text-[var(--brand)]" />
                    <span>Exam Config — {selectedCourse}</span>
                  </h3>
                  <label className="inline-flex items-center gap-2 text-xs font-bold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={examConfig.isEnabled}
                      onChange={(e) =>
                        setExamConfig((p) => ({ ...p, isEnabled: e.target.checked }))
                      }
                      className="h-4 w-4 accent-[var(--brand)]"
                    />
                    <span>Enabled</span>
                  </label>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                  <div>
                    <label className="mb-1 block text-[11px] text-[var(--text-muted)]">Questions</label>
                    <input
                      type="number"
                      value={examConfig.questionCount}
                      onChange={(e) =>
                        setExamConfig((p) => ({ ...p, questionCount: Number(e.target.value) }))
                      }
                      className="w-full rounded border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1.5 font-mono-code text-xs"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] text-[var(--text-muted)]">Pass %</label>
                    <input
                      type="number"
                      value={examConfig.passPercent}
                      onChange={(e) =>
                        setExamConfig((p) => ({ ...p, passPercent: Number(e.target.value) }))
                      }
                      className="w-full rounded border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1.5 font-mono-code text-xs"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] text-[var(--text-muted)]">Minutes</label>
                    <input
                      type="number"
                      value={examConfig.durationMinutes}
                      onChange={(e) =>
                        setExamConfig((p) => ({ ...p, durationMinutes: Number(e.target.value) }))
                      }
                      className="w-full rounded border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1.5 font-mono-code text-xs"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] text-[var(--text-muted)]">Min Prog %</label>
                    <input
                      type="number"
                      value={examConfig.minCourseProgressPercent}
                      onChange={(e) =>
                        setExamConfig((p) => ({
                          ...p,
                          minCourseProgressPercent: Number(e.target.value),
                        }))
                      }
                      className="w-full rounded border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1.5 font-mono-code text-xs"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] text-[var(--text-muted)]">Cooldown h</label>
                    <input
                      type="number"
                      value={examConfig.cooldownHours}
                      onChange={(e) =>
                        setExamConfig((p) => ({ ...p, cooldownHours: Number(e.target.value) }))
                      }
                      className="w-full rounded border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1.5 font-mono-code text-xs"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] text-[var(--text-muted)]">Pro BDT</label>
                    <input
                      type="number"
                      value={examConfig.proInterviewPriceBdt}
                      onChange={(e) =>
                        setExamConfig((p) => ({
                          ...p,
                          proInterviewPriceBdt: Number(e.target.value),
                        }))
                      }
                      className="w-full rounded border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1.5 font-mono-code text-xs"
                    />
                  </div>
                </div>
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={savingConfig}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-4 py-1.5 text-xs font-bold text-[var(--on-brand)] cursor-pointer"
                  >
                    <Save className="h-3.5 w-3.5" />
                    <span>Save Config</span>
                  </button>
                </div>
              </form>
            )}

            {showBulkImport && (
              <div className="rounded-xl border border-[var(--brand)]/50 bg-[var(--surface)] p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-[var(--text)]">
                    <FileSpreadsheet className="h-4 w-4 text-[var(--brand)]" />
                    <span>Bulk JSON / CSV Import ({selectedCourse})</span>
                  </h3>
                  <label className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1 text-xs font-semibold cursor-pointer">
                    <span>Upload .json/.csv</span>
                    <input
                      type="file"
                      accept=".json,.csv"
                      onChange={handleBulkFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>
                <textarea
                  rows={6}
                  value={bulkRaw}
                  onChange={(e) => setBulkRaw(e.target.value)}
                  placeholder="Paste JSON array or CSV rows..."
                  className="w-full rounded border border-[var(--border)] bg-[var(--surface-alt)] p-3 font-mono-code text-xs"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    disabled={importingBulk || !bulkRaw.trim()}
                    onClick={handleBulkImport}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-4 py-2 text-xs font-bold text-[var(--on-brand)] cursor-pointer"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    <span>Run Import</span>
                  </button>
                </div>
              </div>
            )}

            {showQuestionForm && (
              <form
                onSubmit={handleSaveQuestion}
                className="rounded-xl border border-[var(--brand)]/50 bg-[var(--surface)] p-5 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold">
                    {questionForm.id ? "Edit MCQ" : "Add New MCQ"}
                  </h3>
                  <button type="button" onClick={() => setShowQuestionForm(false)} className="cursor-pointer">
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  <input
                    type="text"
                    placeholder="Module Tag"
                    value={questionForm.moduleTag}
                    onChange={(e) => setQuestionForm((p) => ({ ...p, moduleTag: e.target.value }))}
                    className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-1.5 text-xs"
                  />
                  <select
                    value={questionForm.difficulty}
                    onChange={(e) =>
                      setQuestionForm((p) => ({
                        ...p,
                        difficulty: e.target.value as ExamDifficulty,
                      }))
                    }
                    className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-1.5 text-xs"
                  >
                    <option value="Apprentice">Apprentice</option>
                    <option value="Practitioner">Practitioner</option>
                    <option value="Expert">Expert</option>
                  </select>
                  <select
                    value={questionForm.correctIndex}
                    onChange={(e) =>
                      setQuestionForm((p) => ({ ...p, correctIndex: Number(e.target.value) }))
                    }
                    className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-1.5 text-xs"
                  >
                    <option value={0}>Correct: A (0)</option>
                    <option value={1}>Correct: B (1)</option>
                    <option value={2}>Correct: C (2)</option>
                    <option value={3}>Correct: D (3)</option>
                  </select>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <textarea
                    rows={2}
                    required
                    placeholder="Question (বাংলা)"
                    value={questionForm.questionBn}
                    onChange={(e) => setQuestionForm((p) => ({ ...p, questionBn: e.target.value }))}
                    className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-1.5 text-xs"
                  />
                  <textarea
                    rows={2}
                    required
                    placeholder="Question (English)"
                    value={questionForm.questionEn}
                    onChange={(e) => setQuestionForm((p) => ({ ...p, questionEn: e.target.value }))}
                    className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-1.5 text-xs"
                  />
                </div>
                {questionForm.options.map((opt, idx) => (
                  <div key={idx} className="grid gap-2 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      placeholder={`Option ${String.fromCharCode(65 + idx)} (বাংলা)`}
                      value={opt.bn}
                      onChange={(e) => {
                        const next = [...questionForm.options];
                        next[idx] = { ...next[idx], bn: e.target.value };
                        setQuestionForm((p) => ({ ...p, options: next }));
                      }}
                      className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-1.5 text-xs"
                    />
                    <input
                      type="text"
                      required
                      placeholder={`Option ${String.fromCharCode(65 + idx)} (English)`}
                      value={opt.en}
                      onChange={(e) => {
                        const next = [...questionForm.options];
                        next[idx] = { ...next[idx], en: e.target.value };
                        setQuestionForm((p) => ({ ...p, options: next }));
                      }}
                      className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-1.5 text-xs"
                    />
                  </div>
                ))}
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={savingQuestion}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-4 py-1.5 text-xs font-bold text-[var(--on-brand)] cursor-pointer"
                  >
                    <Save className="h-3.5 w-3.5" />
                    <span>Save MCQ</span>
                  </button>
                </div>
              </form>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="relative flex-1 max-w-sm">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
                <input
                  type="text"
                  value={questionSearch}
                  onChange={(e) => setQuestionSearch(e.target.value)}
                  placeholder="Search questions..."
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] py-2 pl-9 pr-3 text-xs"
                />
              </div>
              <div className="flex gap-1.5">
                {(["ALL", "Apprentice", "Practitioner", "Expert"] as const).map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDifficultyFilter(d)}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                      difficultyFilter === d
                        ? "border-[var(--brand)] bg-[var(--brand-soft)] text-[var(--brand)]"
                        : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]"
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] divide-y divide-[var(--border-subtle)]">
              {loadingQuestions ? (
                <div className="flex items-center justify-center gap-2 p-10 text-xs text-[var(--text-muted)]">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Loading questions...</span>
                </div>
              ) : (
                filteredQuestions.slice(0, 40).map((q, idx) => (
                  <div key={q.id} className="p-4 flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-[11px]">
                        <span className="font-mono-code text-[var(--text-muted)]">#{idx + 1}</span>
                        <span className="rounded bg-[var(--brand-soft)] px-2 py-0.5 font-bold text-[var(--brand)]">
                          {q.difficulty}
                        </span>
                        <span className="text-[var(--text-muted)]">{q.moduleTag}</span>
                      </div>
                      <p className="text-xs font-bold text-[var(--text)]">{q.question[lang]}</p>
                    </div>
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          setQuestionForm({
                            id: q.id,
                            courseSlug: q.courseSlug,
                            moduleTag: q.moduleTag,
                            difficulty: q.difficulty,
                            questionBn: q.question.bn,
                            questionEn: q.question.en,
                            options:
                              q.options.length >= 4
                                ? q.options.slice(0, 4)
                                : [
                                    ...q.options,
                                    ...Array(4 - q.options.length).fill({ bn: "", en: "" }),
                                  ],
                            correctIndex: q.correctIndex,
                            explanationBn: q.explanation.bn,
                            explanationEn: q.explanation.en,
                            isActive: q.isActive,
                          });
                          setShowQuestionForm(true);
                        }}
                        className="rounded border border-[var(--border)] p-1.5 text-[var(--text-muted)] hover:text-[var(--brand)] cursor-pointer"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteQuestion(q.id)}
                        className="rounded border border-[var(--border)] p-1.5 text-[var(--text-muted)] hover:text-red-500 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ================= SECTION 6: CERTIFICATES & GOLD SEAL ================= */}
        {activeSection === "certificates" && (
          <div className="mt-6 space-y-5">
            <form
              onSubmit={handleIssueCertificate}
              className="rounded-xl border border-amber-500/40 bg-[var(--surface)] p-5 space-y-3"
            >
              <h3 className="flex items-center gap-2 text-sm font-bold text-[var(--text)]">
                <Award className="h-4 w-4 text-[var(--accent-amber)]" />
                <span>Issue Paid Live-Interview Gold Certificate</span>
              </h3>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <select
                  value={certForm.courseSlug}
                  onChange={(e) => setCertForm((p) => ({ ...p, courseSlug: e.target.value }))}
                  className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs"
                >
                  {COURSES.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.shortTitle} ({c.slug})
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  required
                  placeholder="Recipient Full Name *"
                  value={certForm.recipientName}
                  onChange={(e) => setCertForm((p) => ({ ...p, recipientName: e.target.value }))}
                  className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs"
                />
                <input
                  type="email"
                  placeholder="Recipient Email"
                  value={certForm.recipientEmail}
                  onChange={(e) => setCertForm((p) => ({ ...p, recipientEmail: e.target.value }))}
                  className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs"
                />
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={certForm.scorePercent}
                  onChange={(e) =>
                    setCertForm((p) => ({ ...p, scorePercent: Number(e.target.value) }))
                  }
                  className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 font-mono-code text-xs"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <input
                  type="text"
                  placeholder="Interviewer Name"
                  value={certForm.interviewerName}
                  onChange={(e) => setCertForm((p) => ({ ...p, interviewerName: e.target.value }))}
                  className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  placeholder="Interviewer Evaluation Notes"
                  value={certForm.interviewNotes}
                  onChange={(e) => setCertForm((p) => ({ ...p, interviewNotes: e.target.value }))}
                  className="sm:col-span-2 rounded border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs"
                />
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={issuingCert}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-4 py-2 text-xs font-bold text-[var(--on-brand)] cursor-pointer"
                >
                  <Award className="h-3.5 w-3.5" />
                  <span>Issue Gold Certificate</span>
                </button>
              </div>
            </form>

            <div className="flex gap-1.5">
              {(["all", "free_exam", "paid_live_interview"] as const).map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setCertTierFilter(tier)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                    certTierFilter === tier
                      ? "border-[var(--brand)] bg-[var(--brand-soft)] text-[var(--brand)]"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]"
                  }`}
                >
                  {tier === "all" ? "All" : tier === "free_exam" ? "Free Verified" : "Gold Pro"}
                </button>
              ))}
            </div>

            <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface)]">
              {loadingCerts ? (
                <div className="p-8 text-center text-xs text-[var(--text-muted)]">Loading...</div>
              ) : (
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[var(--border)] bg-[var(--surface-alt)] text-[11px] uppercase text-[var(--text-muted)]">
                    <tr>
                      <th className="px-4 py-3">Code</th>
                      <th className="px-4 py-3">Recipient</th>
                      <th className="px-4 py-3">Course</th>
                      <th className="px-4 py-3">Tier</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-subtle)]">
                    {certificates.map((cert) => (
                      <tr key={cert.id}>
                        <td className="px-4 py-3 font-mono-code font-bold text-[var(--brand)]">
                          <Link href={`/verify/${cert.certCode}`} className="inline-flex items-center gap-1 hover:underline">
                            {cert.certCode}
                            <ExternalLink className="h-3 w-3" />
                          </Link>
                        </td>
                        <td className="px-4 py-3 font-semibold">{cert.recipientName}</td>
                        <td className="px-4 py-3">{cert.courseTitle?.[lang] ?? cert.courseSlug}</td>
                        <td className="px-4 py-3">{cert.tier}</td>
                        <td className="px-4 py-3 font-bold">{cert.status}</td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={() => handleToggleCertStatus(cert)}
                            className="inline-flex items-center gap-1 rounded border border-[var(--border)] px-2.5 py-1 text-[11px] font-semibold cursor-pointer"
                          >
                            {cert.status === "active" ? (
                              <>
                                <Ban className="h-3 w-3 text-red-500" />
                                <span>Revoke</span>
                              </>
                            ) : (
                              <>
                                <RotateCcw className="h-3 w-3 text-[var(--brand)]" />
                                <span>Reinstate</span>
                              </>
                            )}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}

        {/* ================= SECTION 7: MENTORSHIP & TRXID BOOKINGS ================= */}
        {activeSection === "bookings" && (
          <div className="mt-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
              <div className="flex flex-wrap gap-1.5">
                {(["all", "pending", "approved", "scheduled", "completed", "rejected"] as const).map(
                  (st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setBookingStatusFilter(st)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-semibold capitalize cursor-pointer ${
                        bookingStatusFilter === st
                          ? "border-[var(--brand)] bg-[var(--brand-soft)] text-[var(--brand)]"
                          : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)]"
                      }`}
                    >
                      {st}
                    </button>
                  )
                )}
              </div>
              <div className="font-mono-code text-xs font-bold text-[var(--brand)]">
                Revenue: ৳{bookingRevenueBdt.toLocaleString()} BDT
              </div>
            </div>

            <div className="space-y-3">
              {loadingBookings ? (
                <div className="p-8 text-center text-xs text-[var(--text-muted)]">Loading...</div>
              ) : (
                bookings.map((b) => {
                  const isEditing = editingBookingId === b.id;
                  return (
                    <div
                      key={b.id}
                      className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4"
                    >
                      <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="rounded-full bg-[var(--brand-soft)] px-2 py-0.5 font-bold uppercase text-[var(--brand)]">
                              {b.status}
                            </span>
                            <span className="font-bold text-[var(--text)]">
                              {b.planTitle?.[lang] ?? b.planSlug ?? b.planId}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-x-4 text-xs text-[var(--text-muted)]">
                            <span>
                              <strong className="text-[var(--text)]">{b.fullName}</strong> ({b.email})
                            </span>
                            <span>WA: {b.whatsappOrPhone}</span>
                            <span className="font-mono-code font-semibold text-[var(--brand)]">
                              {b.paymentMethod.toUpperCase()} · {b.trxId}
                            </span>
                            <span className="font-mono-code font-bold text-[var(--text)]">
                              {b.currency === "USD" ? `$${b.amountPaid}` : `৳${b.amountPaid}`}
                            </span>
                          </div>
                          {b.meetingUrl && (
                            <p className="flex items-center gap-1 text-xs text-[var(--brand)]">
                              <Video className="h-3.5 w-3.5" />
                              <a href={b.meetingUrl} target="_blank" rel="noreferrer" className="hover:underline">
                                {b.meetingUrl}
                              </a>
                            </p>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingBookingId(isEditing ? null : b.id);
                              setBookingMeetingUrl(b.meetingUrl ?? "");
                              setBookingScheduledAt(b.scheduledAt ?? "");
                              setBookingAdminNotes(b.adminNotes ?? "");
                            }}
                            className="inline-flex items-center gap-1 rounded-lg bg-[var(--brand)] px-3 py-1.5 text-xs font-bold text-[var(--on-brand)] cursor-pointer"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span>Approve + Zoom</span>
                          </button>
                          {b.status !== "rejected" && (
                            <button
                              type="button"
                              disabled={updatingBooking}
                              onClick={() => handleUpdateBooking(b.id, "rejected")}
                              className="rounded-lg border border-red-500/40 px-3 py-1.5 text-xs font-semibold text-red-600 cursor-pointer"
                            >
                              Reject
                            </button>
                          )}
                        </div>
                      </div>

                      {isEditing && (
                        <div className="mt-3 grid gap-2.5 rounded-lg border border-[var(--brand)]/40 bg-[var(--surface-alt)] p-3 sm:grid-cols-3">
                          <input
                            type="url"
                            placeholder="Zoom / Cal.com URL"
                            value={bookingMeetingUrl}
                            onChange={(e) => setBookingMeetingUrl(e.target.value)}
                            className="rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs"
                          />
                          <input
                            type="text"
                            placeholder="Scheduled Slot"
                            value={bookingScheduledAt}
                            onChange={(e) => setBookingScheduledAt(e.target.value)}
                            className="rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs"
                          />
                          <input
                            type="text"
                            placeholder="Admin Notes"
                            value={bookingAdminNotes}
                            onChange={(e) => setBookingAdminNotes(e.target.value)}
                            className="rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs"
                          />
                          <div className="flex justify-end gap-2 sm:col-span-3">
                            <button
                              type="button"
                              disabled={updatingBooking}
                              onClick={() =>
                                handleUpdateBooking(
                                  b.id,
                                  bookingMeetingUrl.trim() ? "scheduled" : "approved",
                                  bookingMeetingUrl,
                                  bookingScheduledAt,
                                  bookingAdminNotes
                                )
                              }
                              className="rounded bg-[var(--brand)] px-3.5 py-1.5 text-xs font-bold text-[var(--on-brand)] cursor-pointer"
                            >
                              Confirm & Save
                            </button>
                            <button
                              type="button"
                              disabled={updatingBooking}
                              onClick={() =>
                                handleUpdateBooking(
                                  b.id,
                                  "completed",
                                  bookingMeetingUrl,
                                  bookingScheduledAt,
                                  bookingAdminNotes
                                )
                              }
                              className="rounded border border-[var(--brand)] px-3.5 py-1.5 text-xs font-bold text-[var(--brand)] cursor-pointer"
                            >
                              Mark Completed
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* ================= SECTION 8: STUDIO SERVICE REQUESTS ================= */}
        {activeSection === "services" && (
          <div className="mt-6">
            <AdminServiceRequestsPanel
              lang={lang}
              adminFetch={adminFetch}
              notify={notify}
            />
          </div>
        )}

        {/* ================= SECTION 9: USERS & ROLES (RBAC) ================= */}
        {activeSection === "users" && (
          <div className="mt-6">
            <AdminUsersPanel
              lang={lang}
              adminFetch={adminFetch}
              notify={notify}
              onMutated={() => void loadOverview()}
            />
          </div>
        )}

        {/* ================= SECTION 9: HOMEPAGE, NAV & BANNERS ================= */}
        {activeSection === "appearance" && (
          <div className="mt-6">
            <AdminAppearancePanel
              lang={lang}
              adminFetch={adminFetch}
              notify={notify}
              onMutated={() => void loadOverview()}
            />
          </div>
        )}

        {/* ================= SECTION 10: SITE SETTINGS & AUDIT LOGS ================= */}
        {activeSection === "settings" && (
          <div className="mt-6">
            <AdminSettingsPanel
              lang={lang}
              adminFetch={adminFetch}
              notify={notify}
              onMutated={() => void loadOverview()}
            />
          </div>
        )}
      </div>
    </div>
  );
}
