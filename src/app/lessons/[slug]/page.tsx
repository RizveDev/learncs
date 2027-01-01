import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ALL_LESSONS, getAdjacentLessons } from "@/data/lessons";
import { getEffectiveLessonBySlug } from "@/lib/cms-store";
import { LessonClient } from "@/components/LessonClient";

export const dynamicParams = true;

export function generateStaticParams() {
  return ALL_LESSONS.map((lesson) => ({ slug: lesson.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lesson = await getEffectiveLessonBySlug(slug);
  if (!lesson) {
    return { title: "Lesson Not Found" };
  }
  const description = lesson.summary.en.slice(0, 300);
  return {
    title: `${lesson.title.en} (${lesson.difficulty})`,
    description,
    openGraph: {
      title: `${lesson.title.en} | LearnCS`,
      description,
      type: "article",
    },
  };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = await getEffectiveLessonBySlug(slug);
  if (!lesson) notFound();
  const { prev, next } = getAdjacentLessons(slug);
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-12 text-sm text-[var(--text-muted)]">
          Loading lesson.
        </div>
      }
    >
      <LessonClient lesson={lesson} prev={prev} next={next} />
    </Suspense>
  );
}
