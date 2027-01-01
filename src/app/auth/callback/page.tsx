"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function AuthCallbackPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!supabase) {
      router.replace("/dashboard");
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const errDesc = params.get("error_description") || params.get("error");
    if (errDesc) {
      setError(errDesc);
      return;
    }

    const code = params.get("code");
    const run = async () => {
      if (code) {
        const { error: exchangeError } = await supabase!.auth.exchangeCodeForSession(code);
        if (exchangeError) {
          setError(exchangeError.message);
          return;
        }
      } else {
        await supabase!.auth.getSession();
      }
      router.replace("/dashboard");
    };

    run();
  }, [router]);

  if (error) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center gap-4 px-4 text-center">
        <p className="text-sm font-bold text-rose-500">Sign-in failed</p>
        <p className="text-xs text-[var(--text-muted)]">{error}</p>
        <Link
          href="/auth"
          className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
        >
          Back to Login
        </Link>
      </div>
    );
  }

  return (
    <div className="flex min-h-[60vh] items-center justify-center text-sm font-semibold text-[var(--text-muted)]">
      Signing you in...
    </div>
  );
}
