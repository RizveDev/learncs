import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ALL_PROBLEMS, getAdjacentProblems, getProblemBySlug } from "@/data/problems";
import { ProblemSolverClient } from "@/components/ProblemSolverClient";

export function generateStaticParams() {
  return ALL_PROBLEMS.map((problem) => ({ slug: problem.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const problem = getProblemBySlug(slug);
  if (!problem) {
    return { title: "Problem Not Found — SysLearn Arena" };
  }
  return {
    title: `#${problem.number} ${problem.title.en} (${problem.rating}) — SysLearn Arena`,
    description: problem.summary.en,
  };
}

export default async function ProblemSolverPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const problem = getProblemBySlug(slug);
  if (!problem) notFound();
  const { prev, next } = getAdjacentProblems(slug);
  return <ProblemSolverClient key={problem.slug} problem={problem} prev={prev} next={next} />;
}
