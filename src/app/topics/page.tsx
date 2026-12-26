import { Suspense } from "react";
import { TopicsClient } from "@/components/TopicsClient";

export default function TopicsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 text-sm text-[var(--text-muted)]">
          Loading topics…
        </div>
      }
    >
      <TopicsClient />
    </Suspense>
  );
}
