import { createClient } from "@supabase/supabase-js";
import type { NextRequest } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

if (typeof window !== "undefined") {
  throw new Error("admin-auth.ts is server-only and cannot be imported on the client.");
}

export interface AuthUser {
  id: string;
  email: string | null;
  role: "learner" | "admin";
  isLocalDemo?: boolean;
}

export interface AdminAuthResult {
  authorized: boolean;
  user: AuthUser | null;
  reason?: string;
}

function getConfiguredAdminEmails(): Set<string> {
  const raw = process.env.ADMIN_EMAILS ?? "";
  return new Set(
    raw
      .split(",")
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean),
  );
}

function extractBearerToken(req: NextRequest | Request): string | null {
  const authHeader = req.headers.get("authorization") ?? req.headers.get("Authorization");
  if (!authHeader) return null;
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  return match ? match[1].trim() : null;
}

/**
 * Verifies the Bearer JWT from the Authorization header via Supabase Admin or Anon client.
 * Returns `null` if unauthenticated or token is invalid.
 */
export async function getAuthUser(req: NextRequest | Request): Promise<AuthUser | null> {
  const token = extractBearerToken(req);
  if (!token) return null;

  const adminClient = getSupabaseAdmin();
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  const verifier =
    adminClient ??
    (url && anonKey
      ? createClient(url, anonKey, {
          auth: { persistSession: false, autoRefreshToken: false },
        })
      : null);

  if (!verifier) return null;

  try {
    const { data, error } = await verifier.auth.getUser(token);
    if (error || !data?.user) return null;

    const email = data.user.email?.toLowerCase() ?? null;
    const adminEmails = getConfiguredAdminEmails();
    let role: "learner" | "admin" =
      email && adminEmails.has(email) ? "admin" : "learner";

    if (role !== "admin" && adminClient) {
      const { data: profile } = await adminClient
        .from("profiles")
        .select("role")
        .eq("id", data.user.id)
        .maybeSingle();

      if (
        profile?.role === "admin" ||
        profile?.role === "super_admin" ||
        profile?.role === "instructor"
      ) {
        role = "admin";
      }
    }

    return {
      id: data.user.id,
      email: data.user.email ?? null,
      role,
    };
  } catch {
    return null;
  }
}

function isLocalhostRequest(req: NextRequest | Request): boolean {
  if (process.env.VERCEL === "1" || process.env.VERCEL_ENV === "production") {
    return false;
  }
  const forwardedHost = req.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
  const host = (forwardedHost || req.headers.get("host") || "").trim().toLowerCase();
  return /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(host);
}

/**
 * Enforces admin authorization for `/api/admin/*` endpoints.
 * Checks:
 *  1) Verified Supabase JWT with `profiles.role === 'admin'` OR email in `ADMIN_EMAILS`.
 *  2) When `SUPABASE_SERVICE_ROLE_KEY` is not configured locally AND the request host
 *     is `localhost` / `127.0.0.1` (strictly blocked on Vercel / non-localhost),
 *     allows local testing when header `x-local-admin-demo: 1` is sent.
 */
export async function requireAdmin(req: NextRequest | Request): Promise<AdminAuthResult> {
  const adminClient = getSupabaseAdmin();
  const demoHeader = req.headers.get("x-local-admin-demo");

  if (!adminClient && demoHeader === "1" && isLocalhostRequest(req)) {
    return {
      authorized: true,
      user: {
        id: "local-admin-demo",
        email: "admin@learncs.local",
        role: "admin",
        isLocalDemo: true,
      },
    };
  }

  const user = await getAuthUser(req);
  if (!user) {
    return {
      authorized: false,
      user: null,
      reason: adminClient
        ? "Missing or invalid Bearer token."
        : "Admin authentication required (send Bearer token or enable local demo mode on localhost).",
    };
  }

  if (user.role !== "admin") {
    return {
      authorized: false,
      user,
      reason: "Forbidden: admin role required.",
    };
  }

  return { authorized: true, user };
}
