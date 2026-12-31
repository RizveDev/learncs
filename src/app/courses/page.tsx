import type { Metadata } from "next";
import { Suspense } from "react";
import { CoursesCatalogClient } from "@/components/CoursesCatalogClient";

export const metadata: Metadata = {
  title: "Structured CS & Systems Courses",
  description:
    "Browse 12 structured, bilingual Computer Science and Systems Engineering courses — C, Rust, C#, OS internals, databases, networking, system design, and AI-era security.",
};

export default function CoursesPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto w-full max-w-full px-4 py-12 sm:px-6 lg:px-8 text-sm text-[var(--text-muted)]">
          Loading courses.
        </div>
      }
    >
      <CoursesCatalogClient />
    </Suspense>
  );
}
