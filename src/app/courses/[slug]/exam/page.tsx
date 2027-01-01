import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { COURSES, getCourseBySlug } from "@/data/courses";
import { ExamRunnerClient } from "@/components/ExamRunnerClient";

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
    return { title: "Exam Not Found | LearnCS" };
  }
  return {
    title: `${course.shortTitle} Final Exam & Certification | LearnCS`,
    description: `Take the server-verified online certification exam for ${course.title.en} on LearnCS.`,
  };
}

export default async function CourseExamPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) notFound();
  return <ExamRunnerClient course={course} />;
}
