import { NextResponse, type NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import type { CmsProjectStatus } from "@/types/cms";
import type { PortfolioProject, SkillTier } from "@/types/content";
import { requireAdmin } from "@/lib/admin-auth";
import {
  deleteCmsProject,
  getEffectiveProjects,
  getStaticPracticeCounts,
  upsertCmsProject,
} from "@/lib/cms-store";

export const dynamic = "force-dynamic";

function safeRevalidate(paths: string[]) {
  for (const p of paths) {
    try {
      revalidatePath(p);
    } catch {
      // ignore
    }
  }
}

export async function GET(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!auth.authorized) {
    return NextResponse.json(
      { error: auth.reason ?? "Unauthorized" },
      { status: auth.user ? 403 : 401 },
    );
  }

  const search = req.nextUrl.searchParams.get("search")?.trim().toLowerCase() || "";
  const { projects, storageMode } = await getEffectiveProjects(true);

  const filtered = search
    ? projects.filter(
        (p) =>
          p.slug.toLowerCase().includes(search) ||
          p.title.en.toLowerCase().includes(search) ||
          p.title.bn.toLowerCase().includes(search) ||
          p.skills.some((s) => s.toLowerCase().includes(search)),
      )
    : projects;

  const stats = getStaticPracticeCounts();

  return NextResponse.json({
    projects: filtered,
    total: filtered.length,
    practiceStats: {
      exercises: stats.exercises,
      microBuilds: stats.microBuilds,
      projects: projects.length,
    },
    storageMode,
  });
}

export async function POST(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!auth.authorized) {
    return NextResponse.json(
      { error: auth.reason ?? "Unauthorized" },
      { status: auth.user ? 403 : 401 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const slug = typeof body.slug === "string" ? body.slug.trim() : "";
  if (!slug) {
    return NextResponse.json({ error: "Project slug is required." }, { status: 400 });
  }

  const { project, storageMode } = await upsertCmsProject(
    {
      slug,
      trackId: typeof body.trackId === "number" ? body.trackId : 1,
      tier: (body.tier as SkillTier) || "Practitioner",
      status: (body.status as CmsProjectStatus) || "published",
      title: body.title as { bn: string; en: string } | undefined,
      tagline: body.tagline as { bn: string; en: string } | undefined,
      estimatedHours:
        typeof body.estimatedHours === "string" ? body.estimatedHours : "6–10 hrs",
      skills: Array.isArray(body.skills)
        ? body.skills.filter((s): s is string => typeof s === "string")
        : undefined,
      data: body.data as Partial<PortfolioProject> | undefined,
    },
    auth.user,
  );

  safeRevalidate(["/", "/projects", "/practice"]);
  return NextResponse.json({ project, storageMode }, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!auth.authorized) {
    return NextResponse.json(
      { error: auth.reason ?? "Unauthorized" },
      { status: auth.user ? 403 : 401 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const slug = typeof body.slug === "string" ? body.slug.trim() : "";
  if (!slug) {
    return NextResponse.json({ error: "Project slug is required." }, { status: 400 });
  }

  const { project, storageMode } = await upsertCmsProject(
    {
      slug,
      trackId: typeof body.trackId === "number" ? body.trackId : undefined,
      tier: body.tier as SkillTier | undefined,
      status: body.status as CmsProjectStatus | undefined,
      title: body.title as { bn: string; en: string } | undefined,
      tagline: body.tagline as { bn: string; en: string } | undefined,
      estimatedHours:
        typeof body.estimatedHours === "string" ? body.estimatedHours : undefined,
      skills: Array.isArray(body.skills)
        ? body.skills.filter((s): s is string => typeof s === "string")
        : undefined,
      data: body.data as Partial<PortfolioProject> | undefined,
    },
    auth.user,
  );

  safeRevalidate(["/", "/projects", "/practice"]);
  return NextResponse.json({ project, storageMode });
}

export async function DELETE(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!auth.authorized) {
    return NextResponse.json(
      { error: auth.reason ?? "Unauthorized" },
      { status: auth.user ? 403 : 401 },
    );
  }

  let slug = req.nextUrl.searchParams.get("slug")?.trim() || "";
  if (!slug) {
    try {
      const body = (await req.json()) as { slug?: string };
      slug = typeof body.slug === "string" ? body.slug.trim() : "";
    } catch {
      // ignore
    }
  }
  if (!slug) {
    return NextResponse.json({ error: "Project slug is required." }, { status: 400 });
  }

  const res = await deleteCmsProject(slug, auth.user);
  safeRevalidate(["/", "/projects", "/practice"]);
  return NextResponse.json({ deleted: res.deleted, slug, storageMode: res.storageMode });
}
