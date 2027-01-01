import { NextResponse, type NextRequest } from "next/server";
import type {
  BookingStatus,
  MentorshipBooking,
  PaymentMethod,
} from "@/types/certification";
import { requireAdmin } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { fallbackStore } from "@/lib/exam-fallback";

export const dynamic = "force-dynamic";

const ALLOWED_STATUSES: BookingStatus[] = [
  "pending",
  "approved",
  "scheduled",
  "completed",
  "rejected",
];

function mapDbBooking(row: Record<string, unknown>): MentorshipBooking {
  const planObj =
    row.mentorship_plans && typeof row.mentorship_plans === "object"
      ? (row.mentorship_plans as Record<string, unknown>)
      : null;

  const statusRaw = String(row.status ?? "pending");
  const status: BookingStatus = ALLOWED_STATUSES.includes(statusRaw as BookingStatus)
    ? (statusRaw as BookingStatus)
    : "pending";

  const pmRaw = String(row.payment_method ?? "bkash");
  const paymentMethod: PaymentMethod =
    pmRaw === "nagad" || pmRaw === "bank" || pmRaw === "sslcommerz" || pmRaw === "free"
      ? pmRaw
      : "bkash";

  return {
    id: String(row.id),
    userId: row.user_id ? String(row.user_id) : null,
    planId: String(row.plan_id),
    planSlug: planObj?.slug ? String(planObj.slug) : undefined,
    planTitle: planObj
      ? {
          bn: String(planObj.title_bn ?? ""),
          en: String(planObj.title_en ?? ""),
        }
      : undefined,
    courseSlug: row.course_slug ? String(row.course_slug) : null,
    fullName: String(row.full_name ?? ""),
    email: String(row.email ?? ""),
    whatsappOrPhone: String(row.whatsapp_or_phone ?? ""),
    goalNote: String(row.goal_note ?? ""),
    paymentMethod,
    trxId: String(row.trx_id ?? ""),
    senderNumber: String(row.sender_number ?? ""),
    amountPaid: Number(row.amount_paid ?? 0),
    currency: row.currency === "USD" ? "USD" : "BDT",
    status,
    meetingUrl: row.meeting_url ? String(row.meeting_url) : null,
    scheduledAt: row.scheduled_at ? String(row.scheduled_at) : null,
    adminNotes: row.admin_notes ? String(row.admin_notes) : null,
    createdAt: String(row.created_at),
  };
}

function calcRevenueBdt(bookings: MentorshipBooking[]): number {
  return bookings
    .filter((b) => ["approved", "scheduled", "completed"].includes(b.status))
    .reduce(
      (sum, b) => sum + (b.currency === "USD" ? b.amountPaid * 120 : b.amountPaid),
      0,
    );
}

export async function GET(req: NextRequest) {
  const auth = await requireAdmin(req);
  if (!auth.authorized) {
    return NextResponse.json(
      { error: auth.reason ?? "Unauthorized" },
      { status: auth.user ? 403 : 401 },
    );
  }

  const statusParam = req.nextUrl.searchParams.get("status")?.trim() || undefined;
  const status: BookingStatus | undefined = ALLOWED_STATUSES.includes(
    statusParam as BookingStatus,
  )
    ? (statusParam as BookingStatus)
    : undefined;

  const supabaseAdmin = getSupabaseAdmin();
  if (supabaseAdmin) {
    try {
      let query = supabaseAdmin
        .from("mentorship_bookings")
        .select("*, mentorship_plans(slug, title_bn, title_en)")
        .order("created_at", { ascending: false })
        .limit(200);

      if (status) query = query.eq("status", status);

      const { data, error } = await query;
      if (!error && data) {
        const bookings = data.map((r) => mapDbBooking(r as Record<string, unknown>));
        return NextResponse.json({
          bookings,
          totalRevenueBdt: calcRevenueBdt(bookings),
          storageMode: "supabase",
        });
      }
    } catch {
      // Fall back below
    }
  }

  const bookings = fallbackStore.listBookings(status);
  return NextResponse.json({
    bookings,
    totalRevenueBdt: calcRevenueBdt(bookings),
    storageMode: "fallback",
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
    return NextResponse.json({ error: "Booking id is required." }, { status: 400 });
  }

  const statusRaw = typeof body.status === "string" ? body.status.trim() : undefined;
  const status: BookingStatus | undefined =
    statusRaw && ALLOWED_STATUSES.includes(statusRaw as BookingStatus)
      ? (statusRaw as BookingStatus)
      : undefined;
  const meetingUrl =
    body.meetingUrl === undefined
      ? undefined
      : typeof body.meetingUrl === "string" && body.meetingUrl.trim()
        ? body.meetingUrl.trim()
        : null;
  const scheduledAt =
    body.scheduledAt === undefined
      ? undefined
      : typeof body.scheduledAt === "string" && body.scheduledAt.trim()
        ? body.scheduledAt.trim()
        : null;
  const adminNotes =
    body.adminNotes === undefined
      ? undefined
      : typeof body.adminNotes === "string" && body.adminNotes.trim()
        ? body.adminNotes.trim()
        : null;

  const supabaseAdmin = getSupabaseAdmin();
  if (supabaseAdmin && !id.startsWith("book-")) {
    try {
      const patch: Record<string, unknown> = {};
      if (status) patch.status = status;
      if (meetingUrl !== undefined) patch.meeting_url = meetingUrl;
      if (scheduledAt !== undefined) patch.scheduled_at = scheduledAt;
      if (adminNotes !== undefined) patch.admin_notes = adminNotes;

      const { data, error } = await supabaseAdmin
        .from("mentorship_bookings")
        .update(patch)
        .eq("id", id)
        .select("*, mentorship_plans(slug, title_bn, title_en)")
        .maybeSingle();

      if (!error && data) {
        return NextResponse.json({
          booking: mapDbBooking(data as Record<string, unknown>),
          storageMode: "supabase",
        });
      }
    } catch {
      // Fall back below
    }
  }

  const updated = fallbackStore.updateBooking(id, {
    status,
    meetingUrl,
    scheduledAt,
    adminNotes,
  });
  if (!updated) {
    return NextResponse.json({ error: "Booking not found." }, { status: 404 });
  }
  return NextResponse.json({ booking: updated, storageMode: "fallback" });
}
