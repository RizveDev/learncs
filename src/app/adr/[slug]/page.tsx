import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ADR_LABS, getAdrBySlug } from "@/data/adrLabs";
import { AdrReviewClient } from "@/components/AdrReviewClient";

export function generateStaticParams() {
  return ADR_LABS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lab = getAdrBySlug(slug);
  if (!lab) {
    return { title: "ADR Not Found — LearnCS" };
  }
  return {
    title: `${lab.code}: ${lab.title.en} — LearnCS Principal ADR`,
    description: lab.context.en,
  };
}

export default async function AdrReviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lab = getAdrBySlug(slug);
  if (!lab) notFound();
  return <AdrReviewClient key={lab.slug} lab={lab} />;
}
