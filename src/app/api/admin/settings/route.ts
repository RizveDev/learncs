import { NextResponse, type NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import type { SiteSettings } from "@/types/cms";
import { requireAdmin } from "@/lib/admin-auth";
import {
  getEffectiveSiteSettings,
  logAdminAudit,
  updateSiteSettings,
} from "@/lib/cms-store";

export const dynamic = "force-dynamic";

const GLOBAL_REVALIDATE_PATHS = [
  "/",
  "/courses",
  "/practice",
  "/roadmap",
  "/projects",
  "/roles",
  "/mentorship",
];

function revalidateAllPublicPaths(): string[] {
  for (const p of GLOBAL_REVALIDATE_PATHS) {
    try {
      revalidatePath(p);
    } catch {
      // ignore outside request context
    }
  }
  try {
    revalidatePath("/", "layout");
  } catch {
    // ignore
  }
  return GLOBAL_REVALIDATE_PATHS;
}

export async function GET(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!auth.authorized) {
    return NextResponse.json(
      { error: auth.reason ?? "Unauthorized" },
      { status: auth.user ? 403 : 401 },
    );
  }

  const { settings, storageMode } = await getEffectiveSiteSettings();
  return NextResponse.json({ settings, storageMode });
}

export async function PATCH(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!auth.authorized) {
    return NextResponse.json(
      { error: auth.reason ?? "Unauthorized" },
      { status: auth.user ? 403 : 401 },
    );
  }

  let body: Partial<SiteSettings>;
  try {
    body = (await req.json()) as Partial<SiteSettings>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const { settings, storageMode } = await updateSiteSettings(body, auth.user);
  revalidateAllPublicPaths();
  return NextResponse.json({ settings, storageMode });
}

export async function POST(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!auth.authorized) {
    return NextResponse.json(
      { error: auth.reason ?? "Unauthorized" },
      { status: auth.user ? 403 : 401 },
    );
  }

  let body: { action?: string } = {};
  try {
    body = (await req.json()) as { action?: string };
  } catch {
    // default action
  }

  if (body.action === "revalidate_all" || !body.action) {
    const paths = revalidateAllPublicPaths();
    const timestamp = new Date().toISOString();
    await logAdminAudit({
      actor: auth.user,
      action: "site.revalidate_all",
      entityType: "cache",
      entityId: "global",
      diffSummary: `Triggered 1-click On-Demand ISR revalidation for ${paths.length} public routes.`,
    });
    return NextResponse.json({ revalidated: true, paths, timestamp });
  }

  return NextResponse.json({ error: "Unknown action." }, { status: 400 });
}
