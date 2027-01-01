import React, { Suspense } from "react";
import type { Metadata } from "next";
import { MentorshipClient } from "@/components/MentorshipClient";

export const metadata: Metadata = {
  title: "1-on-1 Mentorship & Live Zoom Certification",
  description:
    "Book 1-on-1 engineering mentorship, career & roadmap audits, or a paid Live Zoom Technical Interview for a Gold Seal verified LearnCS certificate.",
};

export default function MentorshipPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-12 text-center text-sm text-[var(--text-muted)]">
          Loading mentorship plans...
        </div>
      }
    >
      <MentorshipClient />
    </Suspense>
  );
}
