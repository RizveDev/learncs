import { notFound } from "next/navigation";
import { ROLES, getRoleBySlug } from "@/data/roles";
import { RoleDetailClient } from "@/components/RoleDetailClient";

export function generateStaticParams() {
  return ROLES.filter((r) => r.status === "live").map((role) => ({
    slug: role.slug,
  }));
}

export default async function RoleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const role = getRoleBySlug(slug);
  if (!role || role.status !== "live") notFound();
  return <RoleDetailClient role={role} />;
}
