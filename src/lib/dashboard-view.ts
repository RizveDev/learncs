import type { BiText } from "@/types/content";
import { ALL_LESSONS } from "@/data/lessons";
import { EXERCISES } from "@/data/exercises";
import { ALL_PROBLEMS } from "@/data/problems";
import { PORTFOLIO_PROJECTS } from "@/data/projects";
import { WAR_ROOM_SCENARIOS } from "@/data/warRoom";
import { ADR_LABS } from "@/data/adrLabs";
import {
  COURSES,
  getCourseLessonSlugs,
  resolveCourseContext,
} from "@/data/courses";

export interface DashboardLesson {
  slug: string;
  title: BiText;
  summary: BiText;
  readMinutes: number;
}

export interface DashboardCourse {
  slug: string;
  shortTitle: string;
  lessonSlugs: string[];
}

export interface DashboardViewData {
  lessons: DashboardLesson[];
  courses: DashboardCourse[];
  exerciseTiers: { tier: "Apprentice" | "Practitioner" | "Expert"; total: number }[];
  arenaDifficulties: { difficulty: "Easy" | "Medium" | "Hard"; total: number }[];
  exerciseTierById: Record<string, "Apprentice" | "Practitioner" | "Expert">;
  problemDifficultyBySlug: Record<string, "Easy" | "Medium" | "Hard">;
  exercisesCount: number;
  problemsCount: number;
  projects: { slug: string; deliverableCount: number }[];
  projectsCount: number;
  warRoomsCount: number;
  adrLabsCount: number;
  lessonDefaultCourse: Record<string, { slug: string; shortTitle: string }>;
}

/**
 * Server-side view model for the dashboard. Keeps all heavy lesson/problem/
 * project datasets out of the `/dashboard` client bundle.
 */
export function buildDashboardViewData(): DashboardViewData {
  const lessonDefaultCourse: DashboardViewData["lessonDefaultCourse"] = {};
  for (const lesson of ALL_LESSONS) {
    const context = resolveCourseContext(lesson.slug);
    if (context) {
      lessonDefaultCourse[lesson.slug] = {
        slug: context.course.slug,
        shortTitle: context.course.shortTitle,
      };
    }
  }

  return {
    lessons: ALL_LESSONS.map((lesson) => ({
      slug: lesson.slug,
      title: lesson.title,
      summary: lesson.summary,
      readMinutes: lesson.readMinutes,
    })),
    courses: COURSES.map((course) => ({
      slug: course.slug,
      shortTitle: course.shortTitle,
      lessonSlugs: getCourseLessonSlugs(course),
    })),
    exerciseTiers: (["Apprentice", "Practitioner", "Expert"] as const).map((tier) => ({
      tier,
      total: EXERCISES.filter((exercise) => exercise.tier === tier).length,
    })),
    arenaDifficulties: (["Easy", "Medium", "Hard"] as const).map((difficulty) => ({
      difficulty,
      total: ALL_PROBLEMS.filter((problem) => problem.difficulty === difficulty).length,
    })),
    exerciseTierById: Object.fromEntries(
      EXERCISES.map((exercise) => [exercise.id, exercise.tier])
    ),
    problemDifficultyBySlug: Object.fromEntries(
      ALL_PROBLEMS.map((problem) => [problem.slug, problem.difficulty])
    ),
    exercisesCount: EXERCISES.length,
    problemsCount: ALL_PROBLEMS.length,
    projects: PORTFOLIO_PROJECTS.map((project) => ({
      slug: project.slug,
      deliverableCount: project.deliverables.length,
    })),
    projectsCount: PORTFOLIO_PROJECTS.length,
    warRoomsCount: WAR_ROOM_SCENARIOS.length,
    adrLabsCount: ADR_LABS.length,
    lessonDefaultCourse,
  };
}
