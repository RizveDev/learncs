import { notFound } from "next/navigation";
import { COURSES, getCourseBySlug } from "@/data/courses";
import { CourseOverviewClient } from "@/components/CourseOverviewClient";

export function generateStaticParams() {
  return COURSES.map((course) => ({ slug: course.slug }));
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
