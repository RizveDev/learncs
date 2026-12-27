import { Suspense } from "react";
import { CoursesCatalogClient } from "@/components/CoursesCatalogClient";

export default function CoursesPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 text-sm text-[var(--text-muted)]">
          Loading courses…
        </div>
      }
    >
      <CoursesCatalogClient />
    </Suspense>
  );
}
