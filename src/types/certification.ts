import type { BiText } from "@/types/content";

export type ExamDifficulty = "Apprentice" | "Practitioner" | "Expert";

export interface ExamConfig {
  courseSlug: string;
  isEnabled: boolean;
  questionCount: number;
  passPercent: number;
  durationMinutes: number;
  minCourseProgressPercent: number;
  cooldownHours: number;
  maxTabSwitches: number;
  proInterviewPriceBdt: number;
  proInterviewPriceUsd: number;
  updatedAt?: string;
}

/**
 * Public question shape returned during an active exam.
 * Intentionally omits `correctIndex` and `explanation` so answers never leak to the browser.
 */
export interface ExamQuestionPublic {
  id: string;
  courseSlug: string;
  moduleTag: string;
  difficulty: ExamDifficulty;
  question: BiText;
  options: BiText[];
  codeLang?: string;
  codeSnippet?: string;
}

/**
 * Full question shape restricted to server grading & authenticated `/admin` endpoints.
 */
export interface ExamQuestionAdmin extends ExamQuestionPublic {
  correctIndex: number;
  explanation: BiText;
  isActive: boolean;
  sourceRef?: string;
  createdAt?: string;
}

export interface ExamStartRequest {
  courseSlug: string;
  completedLessonCount?: number;
  totalLessonCount?: number;
  recipientName?: string;
  previousSeenIds?: string[];
  demoBypass?: boolean;
}

export interface ExamStartResponse {
  attemptId: string;
  courseSlug: string;
  courseTitle: BiText;
  durationMinutes: number;
  passPercent: number;
  maxTabSwitches: number;
  startedAt: string;
  expiresAt: string;
  totalPoolSize: number;
  questionCount: number;
  questions: ExamQuestionPublic[];
  storageMode: "supabase" | "fallback";
}

export interface ExamSubmitRequest {
  attemptId: string;
  answers: Record<string, number>;
  tabSwitchCount: number;
  recipientName?: string;
}

export interface ExamReviewItem {
  questionId: string;
  question: BiText;
  options: BiText[];
  selectedIndex: number | null;
  correctIndex: number;
  isCorrect: boolean;
  explanation: BiText;
  difficulty: ExamDifficulty;
  moduleTag: string;
}

export type CertificateTier = "free_exam" | "paid_live_interview";
export type CertificateStatus = "active" | "revoked";

export interface CertificateRecord {
  id: string;
  certCode: string;
  recipientName: string;
  recipientEmail?: string | null;
  userId?: string | null;
  courseSlug: string;
  courseTitle: BiText;
  tier: CertificateTier;
  examAttemptId?: string | null;
  scorePercent: number;
  interviewerName?: string | null;
  interviewNotes?: string | null;
  zoomVerifiedAt?: string | null;
  status: CertificateStatus;
  revokeReason?: string | null;
  issuedAt: string;
}

export interface ExamSubmitResponse {
  attemptId: string;
  courseSlug: string;
  scorePercent: number;
  correctCount: number;
  totalQuestions: number;
  passPercent: number;
  passed: boolean;
  tabSwitchCount: number;
  flagged: boolean;
  submittedAt: string;
  certificate?: CertificateRecord;
  review: ExamReviewItem[];
}

export type MentorshipPlanType = "mentorship" | "live_interview_cert";

export interface MentorshipPlan {
  id: string;
  slug: string;
  title: BiText;
  description: BiText;
  planType: MentorshipPlanType;
  durationLabel: BiText;
  priceBdt: number;
  priceUsd: number;
  features: BiText[];
  calLink?: string | null;
  isActive: boolean;
  sortOrder: number;
}

export type PaymentMethod = "bkash" | "nagad" | "bank" | "sslcommerz" | "free";
export type BookingStatus =
  | "pending"
  | "approved"
  | "scheduled"
  | "completed"
  | "rejected";

export interface MentorshipBooking {
  id: string;
  userId?: string | null;
  planId: string;
  planSlug?: string;
  planTitle?: BiText;
  courseSlug?: string | null;
  fullName: string;
  email: string;
  whatsappOrPhone: string;
  goalNote: string;
  paymentMethod: PaymentMethod;
  trxId: string;
  senderNumber: string;
  amountPaid: number;
  currency: "BDT" | "USD";
  status: BookingStatus;
  meetingUrl?: string | null;
  scheduledAt?: string | null;
  adminNotes?: string | null;
  createdAt: string;
}

export type BannerPlacement =
  | "course_right_rail"
  | "lesson_right_rail"
  | "course_footer";
export type BannerAccent = "emerald" | "amber" | "navy";

export interface PromoBanner {
  id: string;
  placement: BannerPlacement;
  targetCourseSlug?: string | null;
  badge: BiText;
  title: BiText;
  body: BiText;
  ctaLabel: BiText;
  ctaHref: string;
  accent: BannerAccent;
  isActive: boolean;
  priority: number;
}

export interface AdminOverviewStats {
  totalQuestions: number;
  activeQuestions: number;
  coursesWithQuestions: number;
  totalAttempts: number;
  passedAttempts: number;
  totalCertificates: number;
  freeCertificates: number;
  paidGoldCertificates: number;
  pendingBookings: number;
  approvedBookings: number;
  totalRevenueBdt: number;
  activeBanners: number;
  storageMode: "supabase" | "fallback";
}
