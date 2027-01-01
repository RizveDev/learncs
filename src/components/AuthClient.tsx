"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShieldCheck, Mail, Github, UserCircle2, LogOut, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { supabase } from "@/lib/supabase";
import { RichText } from "./RichText";

function GoogleIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

export function AuthClient() {
  const { lang, user, authEnabled, profile, updateProfile, signOut } = useApp();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [oauthLoading, setOauthLoading] = useState<"github" | "google" | null>(null);

  const handleMagicLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !email) return;
    setErrorMsg("");
    setStatus("");
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
    });
    if (error) {
      setErrorMsg(error.message);
    } else {
      setStatus(lang === "bn" ? "লগইন লিংক ইমেইলে পাঠানো হয়েছে!" : "Magic sign-in link sent to your email!");
    }
  };

  const handleOAuth = async (provider: "github" | "google") => {
    if (!supabase) return;
    setErrorMsg("");
    setStatus("");
    setOauthLoading(provider);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
          queryParams:
            provider === "google"
              ? { access_type: "offline", prompt: "consent" }
              : undefined,
        },
      });
      if (error) {
        setErrorMsg(error.message);
        setOauthLoading(null);
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "OAuth sign-in failed.");
      setOauthLoading(null);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-8 space-y-6">
      <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 shadow-sm space-y-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 font-mono-code text-xs font-bold text-emerald-700 dark:text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5" /> {authEnabled ? "Supabase Cloud Auth" : "Guest Local Mode"}
          </span>
          <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">
            {lang === "bn" ? "অ্যাকাউন্ট ও পাবলিক প্রোফাইল সেটিংস" : "Account & Public Profile"}
          </h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            <RichText text={authEnabled
              ? lang === "bn" ? "GitHub, Google বা Email দিয়ে সাইন ইন করে সব ডিভাইসে প্রগ্রেস সিঙ্ক করো!" : "Sign in to sync lessons, streaks, and projects across every device."
              : lang === "bn" ? "Supabase `.env` এখনো সেট করা হয়নি — তাই পুরো প্ল্যাটফর্ম এখন নিরাপদ Guest Mode-এ (localStorage) চলছে! চাইলে তোমার ডিসপ্লে নাম ও টার্গেট রোল আপডেট করো।" : "Supabase env vars are not configured yet — running cleanly in Guest Mode (localStorage). Customize your profile below!"} />
          </p>
        </div>

        {/* Cloud Auth controls when configured */}
        {authEnabled && !user && (
          <div className="space-y-3 border-t border-[var(--border)] pt-5">
            <h2 className="text-sm font-bold">
              {lang === "bn" ? "সাইন ইন করুন" : "Sign in to your account"}
            </h2>
            <div className="grid gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                disabled={oauthLoading !== null}
                onClick={() => handleOAuth("github")}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-2.5 text-sm font-bold transition hover:border-emerald-500 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
              >
                {oauthLoading === "github" ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Github className="h-4 w-4" />
                )}
                Continue with GitHub
              </button>
              <button
                type="button"
                disabled={oauthLoading !== null}
                onClick={() => handleOAuth("google")}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-2.5 text-sm font-bold transition hover:border-emerald-500 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
              >
                {oauthLoading === "google" ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <GoogleIcon className="h-4 w-4" />
                )}
                Continue with Google
              </button>
            </div>
            <div className="flex items-center gap-3 py-1">
              <div className="h-px flex-1 bg-[var(--border)]" />
              <span className="text-[11px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                {lang === "bn" ? "অথবা ইমেইল" : "or email"}
              </span>
              <div className="h-px flex-1 bg-[var(--border)]" />
            </div>
            <form onSubmit={handleMagicLink} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="flex-1 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-sm outline-none focus:border-emerald-500"
              />
              <button type="submit" className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-bold text-white cursor-pointer">
                <Mail className="h-4 w-4" /> Send Link
              </button>
            </form>
            {status && (
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-500">
                <CheckCircle2 className="h-4 w-4" /> {status}
              </p>
            )}
            {errorMsg && (
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-500">
                <AlertCircle className="h-4 w-4 shrink-0" /> {errorMsg}
              </p>
            )}
          </div>
        )}

        {/* Profile quick editor */}
        <div className="space-y-3 border-t border-[var(--border)] pt-5">
          <h2 className="text-sm font-bold">{lang === "bn" ? "তোমার প্রোফাইল তথ্য" : "Your Profile Details"}</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="text-[11px] font-bold text-[var(--text-muted)]">Display Name</label>
              <input
                value={profile.displayName}
                onChange={(e) => updateProfile({ displayName: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-sm outline-none focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-[var(--text-muted)]">Username (/u/username)</label>
              <input
                value={profile.username}
                onChange={(e) => updateProfile({ username: e.target.value.toLowerCase().replace(/[^a-z0-9-_]/g, "") || "guest" })}
                className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 font-mono-code text-sm outline-none focus:border-emerald-500"
              />
            </div>
          </div>
          <div>
            <label className="text-[11px] font-bold text-[var(--text-muted)]">Target Role</label>
            <input
              value={profile.targetRole}
              onChange={(e) => updateProfile({ targetRole: e.target.value })}
              className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-sm outline-none focus:border-emerald-500"
            />
          </div>
          <div>
            <label className="text-[11px] font-bold text-[var(--text-muted)]">Short Bio</label>
            <textarea
              rows={2}
              value={profile.bio}
              onChange={(e) => updateProfile({ bio: e.target.value })}
              className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-sm outline-none focus:border-emerald-500"
            />
          </div>
          <Link href={`/u/${profile.username}`} className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:underline dark:text-emerald-400">
            <UserCircle2 className="h-4 w-4" />
            {lang === "bn" ? `পাবলিক প্রোফাইল দেখো (/u/${profile.username}) →` : `Preview public profile (/u/${profile.username}) →`}
          </Link>
        </div>

        {user && (
          <div className="flex items-center justify-between border-t border-[var(--border)] pt-4">
            <span className="text-xs font-medium text-[var(--text-muted)]">Signed in as {user.email}</span>
            <button onClick={signOut} className="inline-flex items-center gap-1 rounded-lg border border-rose-500/40 px-3 py-1.5 text-xs font-bold text-rose-500 cursor-pointer">
              <LogOut className="h-3.5 w-3.5" /> Sign Out
            </button>
          </div>
        )}

        <div className="flex justify-end border-t border-[var(--border)] pt-4">
          <button onClick={() => router.push("/dashboard")} className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-700 cursor-pointer">
            {lang === "bn" ? "ড্যাশবোর্ডে যাও →" : "Go to Dashboard →"}
          </button>
        </div>
      </div>
    </div>
  );
}
