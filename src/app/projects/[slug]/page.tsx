import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PORTFOLIO_PROJECTS, getProjectBySlug } from "@/data/projects";
import { ProjectWorkspaceClient } from "@/components/ProjectWorkspaceClient";

export function generateStaticParams() {
  return PORTFOLIO_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title.en} — Guided Project`,
    description: project.tagline.en,
    openGraph: {
      title: `${project.title.en} | LearnCS Projects`,
      description: project.tagline.en,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  return <ProjectWorkspaceClient project={project} />;
}
