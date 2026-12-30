import type { BiText, CourseGroup, CourseLevel, SkillTier } from "@/types/content";
import { ALL_LESSONS } from "@/data/lessons";
import { EXERCISES } from "@/data/exercises";
import { PORTFOLIO_PROJECTS } from "@/data/projects";
import { ROLES } from "@/data/roles";
import {
  COURSE_GROUPS,
  COURSES,
  getCourseLessonSlugs,
  getCourseStats,
} from "@/data/courses";

/**
 * Compact view model consumed by the homepage client component.
 * Keeps heavy content datasets on the server while powering live
 * TutorialsPoint-style catalog tabs, featured tracks, and practice tables.
 */
export interface HomeRoleCard {
  slug: string;
  status: "live" | "planned";
  accent: string;
  icon: string;
  title: BiText;
  tagline: BiText;
  lessonSlugs: string[];
}

export interface HomeCourseCard {
  slug: string;
  group: CourseGroup;
  shortTitle: string;
  contentStatus?: "complete" | "blueprint";
  level: CourseLevel;
  accent: string;
  title: BiText;
  tagline: BiText;
  lessonSlugs: string[];
  moduleCount: number;
  lessonCount: number;
  quizCount: number;
  totalMinutes: number;
  deepCount: number;
}

export interface HomeCourseGroup {
  id: CourseGroup;
  label: BiText;
  count: number;
}

export interface HomeExercisePreview {
  id: string;
  title: BiText;
  tier: SkillTier;
  type: string;
  lessonSlug: string;
}

export interface HomeViewData {
  roles: HomeRoleCard[];
  courses: HomeCourseCard[];
  courseGroups: HomeCourseGroup[];
  practicePreview: HomeExercisePreview[];
  counts: {
    lessons: number;
    exercises: number;
    projects: number;
    courses: number;
    liveRoles: number;
    plannedRoles: number;
    skillTiers: Record<SkillTier, number>;
  };
}

function uniqueLessonSlugsForRole(role: (typeof ROLES)[number]): string[] {
  const seen = new Set<string>();
  for (const level of role.levels) {
    for (const item of level.items) {
      if (item.lessonSlug) seen.add(item.lessonSlug);
    }
  }
  return Array.from(seen);
}

export function buildHomeViewData(): HomeViewData {
  const roles: HomeRoleCard[] = ROLES.map((role) => ({
    slug: role.slug,
    status: role.status,
    accent: role.accent,
    icon: role.icon,
    title: role.title,
    tagline: role.tagline,
    lessonSlugs: uniqueLessonSlugsForRole(role),
  }));

  const courses: HomeCourseCard[] = COURSES.map((course) => {
    const stats = getCourseStats(course);
    return {
      slug: course.slug,
      group: course.group,
      shortTitle: course.shortTitle,
      contentStatus: course.contentStatus,
      level: course.level,
      accent: course.accent,
      title: course.title,
      tagline: course.tagline,
      lessonSlugs: getCourseLessonSlugs(course),
      moduleCount: stats.moduleCount,
      lessonCount: stats.lessonCount,
      quizCount: stats.quizCount,
      totalMinutes: stats.totalMinutes,
      deepCount: stats.deepCount,
    };
  });

  const courseGroups: HomeCourseGroup[] = COURSE_GROUPS.map((g) => ({
    id: g.id,
    label: g.label,
    count: courses.filter((c) => c.group === g.id).length,
  })).filter((g) => g.count > 0);

  const byTier = (tier: SkillTier, limit: number) =>
    EXERCISES.filter((e) => e.tier === tier && Boolean(e.lessonSlug)).slice(-limit);

  const practicePreview: HomeExercisePreview[] = [
    ...byTier("Apprentice", 4),
    ...byTier("Practitioner", 4),
    ...byTier("Expert", 4),
  ].map((e) => ({
    id: e.id,
    title: e.title,
    tier: e.tier,
    type: e.category,
    lessonSlug: e.lessonSlug ?? "",
  }));

  const skillTiers: Record<SkillTier, number> = {
    Apprentice: EXERCISES.filter((exercise) => exercise.tier === "Apprentice").length,
    Practitioner: EXERCISES.filter((exercise) => exercise.tier === "Practitioner").length,
    Expert: EXERCISES.filter((exercise) => exercise.tier === "Expert").length,
  };

  return {
    roles,
    courses,
    courseGroups,
    practicePreview,
    counts: {
      lessons: ALL_LESSONS.length,
      exercises: EXERCISES.length,
      projects: PORTFOLIO_PROJECTS.length,
      courses: COURSES.length,
      liveRoles: roles.filter((role) => role.status === "live").length,
      plannedRoles: roles.filter((role) => role.status === "planned").length,
      skillTiers,
    },
  };
}
