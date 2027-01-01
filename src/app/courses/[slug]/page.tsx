import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { COURSES } from "@/data/courses";
import { getEffectiveCourseBySlug } from "@/lib/cms-store";
import { CourseOverviewClient } from "@/components/CourseOverviewClient";

export const dynamicParams = true;

export function generateStaticParams() {
  return COURSES.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = await getEffectiveCourseBySlug(slug);
  if (!course) {
    return { title: "Course Not Found" };
  }
  return {
    title: `${course.title.en} — ${course.shortTitle}`,
    description: course.description.en,
    openGraph: {
      title: `${course.title.en} | LearnCS`,
      description: course.description.en,
    },
  };
}

export default async function CourseOverviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = await getEffectiveCourseBySlug(slug);
  if (!course) notFound();
  return <CourseOverviewClient course={course} />;
}
