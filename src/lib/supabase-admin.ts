import { createClient, type SupabaseClient } from "@supabase/supabase-js";

if (typeof window !== "undefined") {
  throw new Error("supabase-admin.ts is server-only and cannot be imported on the client.");
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

export const isSupabaseAdminConfigured = Boolean(url && serviceRoleKey);

let cachedAdminClient: SupabaseClient | null = null;

/**
 * Returns a server-only Supabase client with `service_role` privileges,
 * or `null` gracefully when `SUPABASE_SERVICE_ROLE_KEY` is not configured locally.
 */
export function getSupabaseAdmin(): SupabaseClient | null {
  if (!isSupabaseAdminConfigured) return null;
  if (!cachedAdminClient) {
    cachedAdminClient = createClient(url as string, serviceRoleKey as string, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    });
  }
  return cachedAdminClient;
}

export const supabaseAdmin: SupabaseClient | null = getSupabaseAdmin();
