import { NextResponse } from "next/server";
import type { SiteConfigResponse } from "@/types/cms";
import {
  getEffectiveCourses,
  getEffectiveLessons,
  getEffectiveProjects,
  getEffectiveSiteSettings,
  getStaticPracticeCounts,
} from "@/lib/cms-store";

export const dynamic = "force-dynamic";

export async function GET() {
  const [{ settings, storageMode }, { courses }, { lessons }, { projects }] =
    await Promise.all([
      getEffectiveSiteSettings(),
      getEffectiveCourses(false),
      getEffectiveLessons({ includeHidden: false }),
      getEffectiveProjects(false),
    ]);

  const practice = getStaticPracticeCounts();

  const payload: SiteConfigResponse = {
    settings,
    counts: {
      courses: courses.length,
      lessons: lessons.length,
      projects: projects.length,
      microBuilds: practice.microBuilds,
      exercises: practice.exercises,
    },
    storageMode,
  };

  return NextResponse.json(payload);
}
