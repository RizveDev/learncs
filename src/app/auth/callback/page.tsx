"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function AuthCallbackPage() {
  const router = useRouter();

  useEffect(() => {
    if (!supabase) {
      router.replace("/dashboard");
      return;
    }
    supabase.auth.getSession().then(() => {
      router.replace("/dashboard");
    });
  }, [router]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center text-sm font-semibold text-[var(--text-muted)]">
      Signing you in...
    </div>
  );
}
