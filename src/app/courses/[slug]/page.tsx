import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { COURSES, getCourseBySlug } from "@/data/courses";
import { CourseOverviewClient } from "@/components/CourseOverviewClient";

export function generateStaticParams() {
  return COURSES.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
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
  const course = getCourseBySlug(slug);
  if (!course) notFound();
  return <CourseOverviewClient course={course} />;
}
