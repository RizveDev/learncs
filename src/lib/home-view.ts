import type { BiText, CourseLevel, SkillTier } from "@/types/content";
import { ALL_LESSONS } from "@/data/lessons";
import { EXERCISES } from "@/data/exercises";
import { PORTFOLIO_PROJECTS } from "@/data/projects";
import { ROLES } from "@/data/roles";
import {
  COURSES,
  getCourseLessonSlugs,
  getCourseStats,
} from "@/data/courses";

/**
 * Builds the compact view model consumed by the homepage client component.
 * Keeping the heavy content datasets on the server removes them from the
 * homepage client bundle while preserving live progress bars.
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

export interface HomeViewData {
  roles: HomeRoleCard[];
  courses: HomeCourseCard[];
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

  const skillTiers: Record<SkillTier, number> = {
    Apprentice: EXERCISES.filter((exercise) => exercise.tier === "Apprentice").length,
    Practitioner: EXERCISES.filter((exercise) => exercise.tier === "Practitioner").length,
    Expert: EXERCISES.filter((exercise) => exercise.tier === "Expert").length,
  };

  return {
    roles,
    courses,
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
