import { NextResponse, type NextRequest } from "next/server";
import type { UserRole } from "@/types/cms";
import { requireAdmin } from "@/lib/admin-auth";
import { listAdminUsers, updateAdminUser } from "@/lib/cms-store";

export const dynamic = "force-dynamic";

const ALLOWED_ROLES: UserRole[] = ["learner", "instructor", "super_admin"];

export async function GET(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!auth.authorized) {
    return NextResponse.json(
      { error: auth.reason ?? "Unauthorized" },
      { status: auth.user ? 403 : 401 },
    );
  }

  const search = req.nextUrl.searchParams.get("search")?.trim() || undefined;
  const { users, storageMode } = await listAdminUsers(search);

  return NextResponse.json({
    users,
    total: users.length,
    storageMode,
  });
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

  const id = typeof body.id === "string" ? body.id.trim() : "";
  if (!id) {
    return NextResponse.json({ error: "User id is required." }, { status: 400 });
  }

  const roleRaw = typeof body.role === "string" ? body.role.trim() : undefined;
  const role: UserRole | undefined =
    roleRaw && ALLOWED_ROLES.includes(roleRaw as UserRole)
      ? (roleRaw as UserRole)
      : undefined;
  const isSuspended =
    typeof body.isSuspended === "boolean" ? body.isSuspended : undefined;

  if (!role && isSuspended === undefined) {
    return NextResponse.json(
      { error: "Provide role or isSuspended to update." },
      { status: 400 },
    );
  }

  const { user, storageMode } = await updateAdminUser(
    id,
    { role, isSuspended },
    auth.user,
  );
  if (!user) {
    return NextResponse.json({ error: "User not found." }, { status: 404 });
  }

  return NextResponse.json({ user, storageMode });
}
