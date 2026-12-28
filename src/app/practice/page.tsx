import type { Metadata } from "next";
import { Suspense } from "react";
import { PracticeClient } from "@/components/PracticeClient";

export const metadata: Metadata = {
  title: "Practice Arena, Triage & Principal Labs",
  description:
    "Solve 72 DSA problems across 18 patterns in JavaScript, C, C#, and Rust, plus tiered systems triage challenges, production war-rooms, and staff ADR reviews.",
};

export default function PracticePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 text-sm text-[var(--text-muted)]">
          Loading practice arena.
        </div>
      }
    >
      <PracticeClient />
    </Suspense>
  );
}
