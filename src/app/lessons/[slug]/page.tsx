import { notFound } from "next/navigation";
import { ALL_LESSONS, getAdjacentLessons, getLessonBySlug } from "@/data/lessons";
import { LessonClient } from "@/components/LessonClient";

export function generateStaticParams() {
  return ALL_LESSONS.map((lesson) => ({ slug: lesson.slug }));
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getLessonBySlug(slug);
  if (!lesson) notFound();
  const { prev, next } = getAdjacentLessons(slug);
  return <LessonClient lesson={lesson} prev={prev} next={next} />;
}
