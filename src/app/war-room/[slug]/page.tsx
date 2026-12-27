import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WAR_ROOM_SCENARIOS, getWarRoomBySlug } from "@/data/warRoom";
import { WarRoomClient } from "@/components/WarRoomClient";

export function generateStaticParams() {
  return WAR_ROOM_SCENARIOS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const scenario = getWarRoomBySlug(slug);
  if (!scenario) {
    return { title: "Incident Not Found — LearnCS Principal War-Room" };
  }
  return {
    title: `${scenario.code} (${scenario.severity}) ${scenario.title.en} — LearnCS War-Room`,
    description: scenario.alertSummary.en,
  };
}

export default async function WarRoomScenarioPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const scenario = getWarRoomBySlug(slug);
  if (!scenario) notFound();
  return <WarRoomClient key={scenario.slug} scenario={scenario} />;
}
