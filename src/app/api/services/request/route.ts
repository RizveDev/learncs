import { NextResponse, type NextRequest } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import {
  serviceRequestsFallback,
  type ServiceRequestRecord,
} from "@/lib/service-requests-fallback";

export const dynamic = "force-dynamic";

const ALLOWED_SERVICES = new Set([
  "custom-saas",
  "architecture-audit",
  "modernization",
  "advisory",
]);

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const company = typeof body.company === "string" ? body.company.trim().slice(0, 120) : "";
  const serviceTypeRaw =
    typeof body.serviceType === "string" ? body.serviceType.trim() : "custom-saas";
  const serviceType = ALLOWED_SERVICES.has(serviceTypeRaw) ? serviceTypeRaw : "custom-saas";
  const budget = typeof body.budget === "string" ? body.budget.trim().slice(0, 80) : "";
  const timeline = typeof body.timeline === "string" ? body.timeline.trim().slice(0, 80) : "";
  const projectBrief =
    typeof body.projectBrief === "string" ? body.projectBrief.trim().slice(0, 4000) : "";

  if (fullName.length < 2) {
    return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
  }
  if (!email || !email.includes("@")) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (projectBrief.length < 10) {
    return NextResponse.json(
      { error: "Please describe your project (at least 10 characters)." },
      { status: 400 },
    );
  }

  const supabaseAdmin = getSupabaseAdmin();
  if (supabaseAdmin) {
    try {
      const { data, error } = await supabaseAdmin
        .from("service_requests")
        .insert({
          full_name: fullName,
          email,
          company,
          service_type: serviceType,
          budget,
          timeline,
          project_brief: projectBrief,
          status: "new",
        })
        .select("*")
        .single();

      if (!error && data) {
        const record: ServiceRequestRecord = {
          id: String(data.id),
          fullName: String(data.full_name),
          email: String(data.email),
          company: String(data.company ?? ""),
          serviceType: String(data.service_type),
          budget: String(data.budget ?? ""),
          timeline: String(data.timeline ?? ""),
          projectBrief: String(data.project_brief),
          status: "new",
          adminNotes: String(data.admin_notes ?? ""),
          createdAt: String(data.created_at),
          updatedAt: String(data.updated_at),
        };
        return NextResponse.json(
          { request: record, storageMode: "supabase" },
          { status: 201 },
        );
      }
    } catch {
      // Fall back to in-memory store if table isn't migrated yet
    }
  }

  const record = serviceRequestsFallback.create({
    fullName,
    email,
    company,
    serviceType,
    budget,
    timeline,
    projectBrief,
  });

  return NextResponse.json(
    { request: record, storageMode: "fallback" },
    { status: 201 },
  );
}
