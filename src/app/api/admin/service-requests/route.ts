import { NextResponse, type NextRequest } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import {
  serviceRequestsFallback,
  type ServiceRequestRecord,
  type ServiceRequestStatus,
} from "@/lib/service-requests-fallback";

export const dynamic = "force-dynamic";

const ALLOWED_STATUSES: ServiceRequestStatus[] = [
  "new",
  "reviewing",
  "quoted",
  "in_progress",
  "completed",
  "archived",
];

function mapRow(row: Record<string, unknown>): ServiceRequestRecord {
  const rawStatus = String(row.status ?? "new");
  const status: ServiceRequestStatus = ALLOWED_STATUSES.includes(
    rawStatus as ServiceRequestStatus,
  )
    ? (rawStatus as ServiceRequestStatus)
    : "new";

  return {
    id: String(row.id),
    fullName: String(row.full_name ?? ""),
    email: String(row.email ?? ""),
    company: String(row.company ?? ""),
    serviceType: String(row.service_type ?? ""),
    budget: String(row.budget ?? ""),
    timeline: String(row.timeline ?? ""),
    projectBrief: String(row.project_brief ?? ""),
    status,
    adminNotes: String(row.admin_notes ?? ""),
    createdAt: String(row.created_at ?? ""),
    updatedAt: String(row.updated_at ?? ""),
  };
}

export async function GET(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.reason ?? "Unauthorized" }, { status: 401 });
  }

  const statusFilter = req.nextUrl.searchParams.get("status") ?? "all";
  const supabaseAdmin = getSupabaseAdmin();

  if (supabaseAdmin) {
    try {
      let query = supabaseAdmin
        .from("service_requests")
        .select("*")
        .order("created_at", { ascending: false });

      if (statusFilter !== "all" && ALLOWED_STATUSES.includes(statusFilter as ServiceRequestStatus)) {
        query = query.eq("status", statusFilter);
      }

      const { data, error } = await query;
      if (!error && data) {
        return NextResponse.json({
          requests: data.map((r) => mapRow(r as Record<string, unknown>)),
          storageMode: "supabase",
        });
      }
    } catch {
      // Fallback below
    }
  }

  return NextResponse.json({
    requests: serviceRequestsFallback.list(statusFilter),
    storageMode: "fallback",
  });
}

export async function PATCH(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.reason ?? "Unauthorized" }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const id = typeof body.id === "string" ? body.id.trim() : "";
  if (!id) {
    return NextResponse.json({ error: "Request id is required." }, { status: 400 });
  }

  const statusRaw = typeof body.status === "string" ? body.status.trim() : undefined;
  const status =
    statusRaw && ALLOWED_STATUSES.includes(statusRaw as ServiceRequestStatus)
      ? (statusRaw as ServiceRequestStatus)
      : undefined;
  const adminNotes =
    typeof body.adminNotes === "string" ? body.adminNotes.trim() : undefined;

  const supabaseAdmin = getSupabaseAdmin();
  if (supabaseAdmin) {
    try {
      const updatePayload: Record<string, unknown> = {
        updated_at: new Date().toISOString(),
      };
      if (status) updatePayload.status = status;
      if (adminNotes !== undefined) updatePayload.admin_notes = adminNotes;

      const { data, error } = await supabaseAdmin
        .from("service_requests")
        .update(updatePayload)
        .eq("id", id)
        .select("*")
        .single();

      if (!error && data) {
        return NextResponse.json({
          request: mapRow(data as Record<string, unknown>),
          storageMode: "supabase",
        });
      }
    } catch {
      // Fall back below
    }
  }

  const updated = serviceRequestsFallback.update(id, { status, adminNotes });
  if (!updated) {
    return NextResponse.json({ error: "Service request not found." }, { status: 404 });
  }
  return NextResponse.json({ request: updated, storageMode: "fallback" });
}
