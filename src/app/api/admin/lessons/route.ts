import { NextResponse, type NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import type { CmsLessonStatus } from "@/types/cms";
import type { LessonData, SkillTier, VisualizerId } from "@/types/content";
import { requireAdmin } from "@/lib/admin-auth";
import {
  deleteCmsLesson,
  getEffectiveLessons,
  upsertCmsLesson,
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

  const courseSlug = req.nextUrl.searchParams.get("courseSlug")?.trim() || undefined;
  const search = req.nextUrl.searchParams.get("search")?.trim() || undefined;
  const statusParam = req.nextUrl.searchParams.get("status")?.trim() || "";
  const status: CmsLessonStatus | undefined =
    statusParam === "published" || statusParam === "draft" || statusParam === "hidden"
      ? statusParam
      : undefined;

  const { lessons, storageMode } = await getEffectiveLessons({
    courseSlug,
    search,
    status,
    includeHidden: true,
  });

  return NextResponse.json({
    lessons,
    total: lessons.length,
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
    return NextResponse.json({ error: "Lesson slug is required." }, { status: 400 });
  }

  const { lesson, storageMode } = await upsertCmsLesson(
    {
      slug,
      courseSlug: typeof body.courseSlug === "string" ? body.courseSlug.trim() : "c",
      stageId: typeof body.stageId === "number" ? body.stageId : undefined,
      order: typeof body.order === "number" ? body.order : undefined,
      status: (body.status as CmsLessonStatus) || "published",
      title: body.title as { bn: string; en: string } | undefined,
      shortTitle: body.shortTitle as { bn: string; en: string } | undefined,
      summary: body.summary as { bn: string; en: string } | undefined,
      whyItMatters: body.whyItMatters as { bn: string; en: string } | undefined,
      difficulty: body.difficulty as SkillTier | undefined,
      readMinutes: typeof body.readMinutes === "number" ? body.readMinutes : undefined,
      visualizerId: body.visualizerId as VisualizerId | undefined,
      data: body.data as Partial<LessonData> | undefined,
    },
    auth.user,
  );

  safeRevalidate(["/", "/courses", `/courses/${lesson.courseSlug}`, `/lessons/${lesson.slug}`]);
  return NextResponse.json({ lesson, storageMode }, { status: 201 });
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
    return NextResponse.json({ error: "Lesson slug is required." }, { status: 400 });
  }

  const { lesson, storageMode } = await upsertCmsLesson(
    {
      slug,
      courseSlug: typeof body.courseSlug === "string" ? body.courseSlug.trim() : undefined,
      stageId: typeof body.stageId === "number" ? body.stageId : undefined,
      order: typeof body.order === "number" ? body.order : undefined,
      status: body.status as CmsLessonStatus | undefined,
      title: body.title as { bn: string; en: string } | undefined,
      shortTitle: body.shortTitle as { bn: string; en: string } | undefined,
      summary: body.summary as { bn: string; en: string } | undefined,
      whyItMatters: body.whyItMatters as { bn: string; en: string } | undefined,
      difficulty: body.difficulty as SkillTier | undefined,
      readMinutes: typeof body.readMinutes === "number" ? body.readMinutes : undefined,
      visualizerId: body.visualizerId as VisualizerId | undefined,
      data: body.data as Partial<LessonData> | undefined,
    },
    auth.user,
  );

  safeRevalidate(["/", "/courses", `/courses/${lesson.courseSlug}`, `/lessons/${lesson.slug}`]);
  return NextResponse.json({ lesson, storageMode });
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
    return NextResponse.json({ error: "Lesson slug is required." }, { status: 400 });
  }

  const res = await deleteCmsLesson(slug, auth.user);
  safeRevalidate(["/", "/courses", `/lessons/${slug}`]);
  return NextResponse.json({ deleted: res.deleted, slug, storageMode: res.storageMode });
}
