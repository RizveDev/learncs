import type { Metadata } from "next";
import { Suspense } from "react";
import { PracticeClient } from "@/components/PracticeClient";

export const metadata: Metadata = {
  title: "All Coding Problems — Practice Arena, Companies & Principal Labs",
  description:
    "Solve 90 live DSA problems across 18 patterns in JavaScript, C, C#, and Rust with TutorialsPoint topics, 20 top tech company tags (Google, Amazon, Meta, Microsoft, Apple, Stripe), Blind 75 / NeetCode 150 / Top Interview 150 sheets, plus war-rooms and ADR labs.",
};

export default function PracticePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto w-full max-w-full px-4 py-12 sm:px-6 lg:px-8 text-sm text-[var(--text-muted)]">
          Loading practice arena.
        </div>
      }
    >
      <PracticeClient />
    </Suspense>
  );
}
