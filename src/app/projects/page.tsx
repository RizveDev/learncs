import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ProjectsClient } from "@/components/ProjectsClient";

export const metadata: Metadata = {
  title: "Projects & Boring Starter Builds",
  description:
    "12 quick 15–45 min boring starter builds + 44 guided real-world portfolio project workspaces.",
};

export default function ProjectsPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-sm text-[var(--text-muted)]">Loading projects...</div>}>
      <ProjectsClient />
    </Suspense>
  );
}
