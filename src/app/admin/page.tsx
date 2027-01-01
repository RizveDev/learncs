import React, { Suspense } from "react";
import type { Metadata } from "next";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";

export const metadata: Metadata = {
  title: "Admin Control Panel",
  description: "LearnCS certification, question bank, mentorship bookings, and right-rail banner management.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 text-center text-sm text-[var(--text-muted)]">
          Loading admin panel...
        </div>
      }
    >
      <AdminDashboardClient />
    </Suspense>
  );
}
