import { Suspense } from "react";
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
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-12 text-sm text-[var(--text-muted)]">
          Loading lesson…
        </div>
      }
    >
      <LessonClient lesson={lesson} prev={prev} next={next} />
    </Suspense>
  );
}
