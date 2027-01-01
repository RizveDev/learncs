import type {
  BiText,
  CourseDef,
  CourseGroup,
  LessonData,
  PortfolioProject,
  SkillTier,
  VisualizerId,
} from "@/types/content";

export type CmsCourseStatus = "published" | "blueprint" | "hidden";
export type CmsLessonStatus = "published" | "draft" | "hidden";
export type CmsProjectStatus = "published" | "hidden";
export type UserRole = "learner" | "instructor" | "super_admin";

export interface CmsCourseRecord {
  slug: string;
  group: CourseGroup;
  status: CmsCourseStatus;
  isFeatured: boolean;
  sortOrder: number;
  title: BiText;
  shortTitle: string;
  level: string;
  accent: CourseDef["accent"];
  tagline: BiText;
  description: BiText;
  lessonCount: number;
  moduleCount: number;
  source: "repo" | "cms_override" | "cms_custom";
  data: CourseDef;
  updatedAt?: string;
}

export interface CmsLessonRecord {
  slug: string;
  courseSlug: string;
  stageId: number;
  order: number;
  status: CmsLessonStatus;
  title: BiText;
  shortTitle: BiText;
  summary: BiText;
  whyItMatters: BiText;
  difficulty: LessonData["difficulty"];
  readMinutes: number;
  visualizerId: VisualizerId;
  quizCount: number;
  source: "repo" | "cms_override" | "cms_custom";
  data: LessonData;
  updatedAt?: string;
}

export interface CmsProjectRecord {
  slug: string;
  trackId: number;
  tier: SkillTier;
  status: CmsProjectStatus;
  title: BiText;
  tagline: BiText;
  estimatedHours: string;
  skills: string[];
  source: "repo" | "cms_override" | "cms_custom";
  data: PortfolioProject;
  updatedAt?: string;
}

export interface NavItemConfig {
  id: string;
  href: string;
  bn: string;
  en: string;
  visible: boolean;
  order: number;
}

export interface HeroSlideConfig {
  id: string;
  badge: BiText;
  title: BiText;
  subtitle: BiText;
  primaryHref: string;
  primaryLabel: BiText;
  secondaryHref: string;
  secondaryLabel: BiText;
  gradient: string;
  accentText: string;
  highlights: { label: string; href: string }[];
  isActive?: boolean;
}

export interface AnnouncementBarConfig {
  enabled: boolean;
  badge: BiText;
  text: BiText;
  ctaLabel: BiText;
  href: string;
}

export interface PaymentMethodsConfig {
  bkashNumber: string;
  bkashNoteBn: string;
  bkashNoteEn: string;
  nagadNumber: string;
  nagadNoteBn: string;
  nagadNoteEn: string;
  bankAccount: string;
  bankNoteBn: string;
  bankNoteEn: string;
  calBookingUrl: string;
}

export interface FeatureFlagsConfig {
  maintenanceMode: boolean;
  examsEnabled: boolean;
  mentorshipEnabled: boolean;
  guestModeEnabled: boolean;
  registrationEnabled: boolean;
}

export interface GeneralSiteConfig {
  siteName: string;
  taglineBn: string;
  taglineEn: string;
  supportEmail: string;
  supportWhatsapp: string;
}

export interface SiteSettings {
  general: GeneralSiteConfig;
  announcementBar: AnnouncementBarConfig;
  navigation: NavItemConfig[];
  homepageHero: HeroSlideConfig[];
  paymentMethods: PaymentMethodsConfig;
  featureFlags: FeatureFlagsConfig;
  updatedAt?: string;
}

export interface SiteConfigResponse {
  settings: SiteSettings;
  counts: {
    courses: number;
    lessons: number;
    projects: number;
    microBuilds: number;
    exercises: number;
  };
  storageMode: "supabase" | "fallback";
}

export interface AdminUserRecord {
  id: string;
  username: string;
  displayName: string;
  email: string | null;
  role: UserRole;
  isSuspended: boolean;
  targetRole: string;
  lessonsCompleted: number;
  examsPassed: number;
  certificatesCount: number;
  lastSeenAt: string | null;
  updatedAt: string;
}

export interface AuditLogEntry {
  id: string;
  actorId: string | null;
  actorEmail: string;
  action: string;
  entityType: string;
  entityId: string;
  diffSummary: string;
  createdAt: string;
}
