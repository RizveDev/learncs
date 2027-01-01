import { NextResponse, type NextRequest } from "next/server";
import type {
  MentorshipBooking,
  MentorshipPlan,
  PaymentMethod,
} from "@/types/certification";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { getAuthUser } from "@/lib/admin-auth";
import { fallbackStore, PAYMENT_INSTRUCTIONS } from "@/lib/exam-fallback";

export const dynamic = "force-dynamic";

const ALLOWED_PAYMENT_METHODS: PaymentMethod[] = [
  "bkash",
  "nagad",
  "bank",
  "sslcommerz",
  "free",
];

function mapDbPlan(row: Record<string, unknown>): MentorshipPlan {
  const rawFeatures = Array.isArray(row.features_json) ? row.features_json : [];
  const features = rawFeatures.map((f) => {
    const obj = (f && typeof f === "object" ? f : {}) as Record<string, unknown>;
    return {
      bn: String(obj.bn ?? obj.en ?? ""),
      en: String(obj.en ?? obj.bn ?? ""),
    };
  });

  return {
    id: String(row.id),
    slug: String(row.slug),
    title: {
      bn: String(row.title_bn ?? ""),
      en: String(row.title_en ?? ""),
    },
    description: {
      bn: String(row.description_bn ?? ""),
      en: String(row.description_en ?? ""),
    },
    planType:
      row.plan_type === "live_interview_cert" ? "live_interview_cert" : "mentorship",
    durationLabel: {
      bn: String(row.duration_label_bn ?? ""),
      en: String(row.duration_label_en ?? ""),
    },
    priceBdt: Number(row.price_bdt ?? 0),
    priceUsd: Number(row.price_usd ?? 0),
    features,
    calLink: row.cal_link ? String(row.cal_link) : null,
    isActive: Boolean(row.is_active ?? true),
    sortOrder: Number(row.sort_order ?? 10),
  };
}

export async function GET() {
  const supabaseAdmin = getSupabaseAdmin();
  if (supabaseAdmin) {
    try {
      const { data, error } = await supabaseAdmin
        .from("mentorship_plans")
        .select("*")
        .eq("is_active", true)
        .order("sort_order", { ascending: true });

      if (!error && data && data.length > 0) {
        return NextResponse.json({
          plans: data.map((r) => mapDbPlan(r as Record<string, unknown>)),
          paymentInstructions: PAYMENT_INSTRUCTIONS,
          storageMode: "supabase",
        });
      }
    } catch {
      // Fall back below
    }
  }

  return NextResponse.json({
    plans: fallbackStore.listPlans(),
    paymentInstructions: PAYMENT_INSTRUCTIONS,
    storageMode: "fallback",
  });
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const whatsappOrPhone =
    typeof body.whatsappOrPhone === "string" ? body.whatsappOrPhone.trim() : "";
  const goalNote = typeof body.goalNote === "string" ? body.goalNote.trim() : "";
  const planId = typeof body.planId === "string" ? body.planId.trim() : undefined;
  const planSlug = typeof body.planSlug === "string" ? body.planSlug.trim() : undefined;
  const courseSlug =
    typeof body.courseSlug === "string" && body.courseSlug.trim()
      ? body.courseSlug.trim()
      : null;
  const paymentMethodRaw =
    typeof body.paymentMethod === "string" ? body.paymentMethod.trim().toLowerCase() : "bkash";
  const paymentMethod: PaymentMethod = ALLOWED_PAYMENT_METHODS.includes(
    paymentMethodRaw as PaymentMethod,
  )
    ? (paymentMethodRaw as PaymentMethod)
    : "bkash";
  const trxId = typeof body.trxId === "string" ? body.trxId.trim() : "";
  const senderNumber =
    typeof body.senderNumber === "string" ? body.senderNumber.trim() : "";
  const currency = body.currency === "USD" ? "USD" : "BDT";
  const amountPaid =
    typeof body.amountPaid === "number" && Number.isFinite(body.amountPaid)
      ? Math.max(0, Math.round(body.amountPaid))
      : undefined;

  if (fullName.length < 2) {
    return NextResponse.json({ error: "Full name is required." }, { status: 400 });
  }
  if (!email || !email.includes("@")) {
    return NextResponse.json({ error: "Valid email is required." }, { status: 400 });
  }
  if (whatsappOrPhone.length < 6) {
    return NextResponse.json(
      { error: "Valid WhatsApp or phone number is required." },
      { status: 400 },
    );
  }
  if (
    (paymentMethod === "bkash" || paymentMethod === "nagad" || paymentMethod === "bank") &&
    trxId.length < 4
  ) {
    return NextResponse.json(
      {
        error:
          "Please provide a valid bKash / Nagad / Bank Transaction ID (at least 4 characters).",
      },
      { status: 400 },
    );
  }

  const authUser = await getAuthUser(req);
  const supabaseAdmin = getSupabaseAdmin();

  if (supabaseAdmin) {
    try {
      let planQuery = supabaseAdmin.from("mentorship_plans").select("*");
      if (planId) {
        planQuery = planQuery.eq("id", planId);
      } else if (planSlug) {
        planQuery = planQuery.eq("slug", planSlug);
      } else {
        planQuery = planQuery.eq("is_active", true).order("sort_order", { ascending: true }).limit(1);
      }

      const { data: planRows, error: planErr } = await planQuery;
      if (!planErr && planRows && planRows.length > 0) {
        const plan = mapDbPlan(planRows[0] as Record<string, unknown>);
        const computedAmount =
          amountPaid ?? (currency === "USD" ? plan.priceUsd : plan.priceBdt);

        const { data: inserted, error: insErr } = await supabaseAdmin
          .from("mentorship_bookings")
          .insert({
            user_id: authUser?.id ?? null,
            plan_id: plan.id,
            course_slug: courseSlug,
            full_name: fullName,
            email,
            whatsapp_or_phone: whatsappOrPhone,
            goal_note: goalNote,
            payment_method: paymentMethod,
            trx_id: trxId,
            sender_number: senderNumber,
            amount_paid: computedAmount,
            currency,
            status: "pending",
          })
          .select("*")
          .single();

        if (!insErr && inserted) {
          const booking: MentorshipBooking = {
            id: String(inserted.id),
            userId: inserted.user_id ? String(inserted.user_id) : null,
            planId: plan.id,
            planSlug: plan.slug,
            planTitle: plan.title,
            courseSlug,
            fullName,
            email,
            whatsappOrPhone,
            goalNote,
            paymentMethod,
            trxId,
            senderNumber,
            amountPaid: computedAmount,
            currency,
            status: "pending",
            meetingUrl: null,
            scheduledAt: null,
            adminNotes: null,
            createdAt: String(inserted.created_at),
          };
          return NextResponse.json(
            { booking, storageMode: "supabase" },
            { status: 201 },
          );
        }
      }
    } catch {
      // Fall back to in-memory store
    }
  }

  const booking = fallbackStore.createBooking({
    userId: authUser?.id ?? null,
    planId,
    planSlug,
    courseSlug,
    fullName,
    email,
    whatsappOrPhone,
    goalNote,
    paymentMethod,
    trxId,
    senderNumber,
    amountPaid,
    currency,
  });

  return NextResponse.json({ booking, storageMode: "fallback" }, { status: 201 });
}
