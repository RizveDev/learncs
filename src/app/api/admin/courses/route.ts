import { NextResponse, type NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import type { CmsCourseStatus } from "@/types/cms";
import type { CourseDef, CourseGroup } from "@/types/content";
import { requireAdmin } from "@/lib/admin-auth";
import {
  deleteCmsCourse,
  getEffectiveCourses,
  upsertCmsCourse,
} from "@/lib/cms-store";

export const dynamic = "force-dynamic";

function safeRevalidate(paths: string[]) {
  for (const p of paths) {
    try {
      revalidatePath(p);
    } catch {
      // Ignore outside request context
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
  const statusParam = req.nextUrl.searchParams.get("status")?.trim() || "";

  const { courses, storageMode } = await getEffectiveCourses(true);
  let filtered = courses;
  if (statusParam && statusParam !== "all") {
    filtered = filtered.filter((c) => c.status === statusParam);
  }
  if (search) {
    filtered = filtered.filter(
      (c) =>
        c.slug.toLowerCase().includes(search) ||
        c.shortTitle.toLowerCase().includes(search) ||
        c.title.en.toLowerCase().includes(search) ||
        c.title.bn.toLowerCase().includes(search),
    );
  }

  return NextResponse.json({
    courses: filtered,
    total: filtered.length,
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
    return NextResponse.json({ error: "Course slug is required." }, { status: 400 });
  }

  const titleObj = body.title as { bn?: string; en?: string } | undefined;
  const taglineObj = body.tagline as { bn?: string; en?: string } | undefined;
  const descObj = body.description as { bn?: string; en?: string } | undefined;

  const { course, storageMode } = await upsertCmsCourse(
    {
      slug,
      group: (body.group as CourseGroup) || "languages",
      status: (body.status as CmsCourseStatus) || "published",
      isFeatured: Boolean(body.isFeatured ?? false),
      sortOrder: typeof body.sortOrder === "number" ? body.sortOrder : undefined,
      title: titleObj
        ? {
            bn: String(titleObj.bn ?? titleObj.en ?? slug),
            en: String(titleObj.en ?? titleObj.bn ?? slug),
          }
        : undefined,
      shortTitle:
        typeof body.shortTitle === "string" && body.shortTitle.trim()
          ? body.shortTitle.trim()
          : titleObj?.en || slug,
      level: typeof body.level === "string" ? body.level : "Zero → Top 1%",
      accent: (body.accent as CourseDef["accent"]) || "emerald",
      tagline: taglineObj
        ? { bn: String(taglineObj.bn ?? ""), en: String(taglineObj.en ?? "") }
        : undefined,
      description: descObj
        ? { bn: String(descObj.bn ?? ""), en: String(descObj.en ?? "") }
        : undefined,
      data: body.data as Partial<CourseDef> | undefined,
    },
    auth.user,
  );

  safeRevalidate(["/", "/courses", `/courses/${course.slug}`]);
  return NextResponse.json({ course, storageMode }, { status: 201 });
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
    return NextResponse.json({ error: "Course slug is required." }, { status: 400 });
  }

  const { course, storageMode } = await upsertCmsCourse(
    {
      slug,
      group: body.group as CourseGroup | undefined,
      status: body.status as CmsCourseStatus | undefined,
      isFeatured: typeof body.isFeatured === "boolean" ? body.isFeatured : undefined,
      sortOrder: typeof body.sortOrder === "number" ? body.sortOrder : undefined,
      title: body.title as { bn: string; en: string } | undefined,
      shortTitle: typeof body.shortTitle === "string" ? body.shortTitle : undefined,
      level: typeof body.level === "string" ? body.level : undefined,
      accent: body.accent as CourseDef["accent"] | undefined,
      tagline: body.tagline as { bn: string; en: string } | undefined,
      description: body.description as { bn: string; en: string } | undefined,
      data: body.data as Partial<CourseDef> | undefined,
    },
    auth.user,
  );

  safeRevalidate(["/", "/courses", `/courses/${course.slug}`]);
  return NextResponse.json({ course, storageMode });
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
    return NextResponse.json({ error: "Course slug is required." }, { status: 400 });
  }

  const res = await deleteCmsCourse(slug, auth.user);
  safeRevalidate(["/", "/courses", `/courses/${slug}`]);
  return NextResponse.json({ deleted: res.deleted, slug, storageMode: res.storageMode });
}
