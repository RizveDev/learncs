"use client";

import { Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { COURSES } from "@/data/courses";

function TopicsRedirectInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { lang } = useApp();

  const cat = searchParams.get("cat");

  useEffect(() => {
    const matchedCourse = cat ? COURSES.find((c) => c.slug === cat) : undefined;
    if (matchedCourse) {
      router.replace(`/courses/${matchedCourse.slug}`);
    } else {
      router.replace("/courses");
    }
  }, [cat, router]);

  return (
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-2 px-4 py-20 text-center sm:px-8">
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent" />
      <p className="text-sm font-semibold text-[var(--text-muted)]">
        {lang === "bn" ? "কোর্স ক্যাটালগে নিয়ে যাওয়া হচ্ছে..." : "Redirecting to Courses..."}
      </p>
    </div>
  );
}

export default function TopicsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-2 px-4 py-20 text-center sm:px-8">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent" />
          <p className="text-sm font-semibold text-[var(--text-muted)]">
            Redirecting to Courses...
          </p>
        </div>
      }
    >
      <TopicsRedirectInner />
    </Suspense>
  );
}
