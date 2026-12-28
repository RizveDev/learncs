import type { Metadata } from "next";
import { DashboardClient } from "@/components/DashboardClient";
import { buildDashboardViewData } from "@/lib/dashboard-view";

export const metadata: Metadata = {
  title: "Learner Dashboard",
  description:
    "Track lesson progress, practice stats, spaced-repetition reviews, streaks, and cloud sync on LearnCS.",
};

export default function DashboardPage() {
  const data = buildDashboardViewData();
  return <DashboardClient data={data} />;
}
