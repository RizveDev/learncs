import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCourseBySlug } from "@/data/courses";

export const metadata: Metadata = {
  title: "Topics",
  robots: { index: false, follow: true },
};

export default async function TopicsPage({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string }>;
}) {
  const { cat } = await searchParams;
  const course = cat ? getCourseBySlug(cat) : undefined;
  redirect(course ? `/courses/${course.slug}` : "/courses");
}
