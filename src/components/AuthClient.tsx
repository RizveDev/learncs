"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShieldCheck, Mail, Github, UserCircle2, LogOut, CheckCircle2 } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { supabase } from "@/lib/supabase";
import { RichText } from "./RichText";

export function AuthClient() {
  const { lang, user, authEnabled, profile, updateProfile, signOut } = useApp();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const handleMagicLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !email) return;
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
    });
    setStatus(error ? error.message : lang === "bn" ? "লগইন লিংক ইমেইলে পাঠানো হয়েছে!" : "Magic sign-in link sent to your email!");
  };

  const handleOAuth = async (provider: "github" | "google") => {
    if (!supabase) return;
    await supabase.auth.signInWithOAuth({
      provider,
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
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

        {/* Cloud Auth controls when configured */}
        {authEnabled && !user && (
          <div className="space-y-3 border-t border-[var(--border)] pt-5">
            <div className="grid gap-2 sm:grid-cols-2">
              <button onClick={() => handleOAuth("github")} className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] py-2.5 text-sm font-bold hover:border-emerald-500 cursor-pointer">
                <Github className="h-4 w-4" /> Continue with GitHub
              </button>
              <button onClick={() => handleOAuth("google")} className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] py-2.5 text-sm font-bold hover:border-emerald-500 cursor-pointer">
                Continue with Google
              </button>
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
          </div>
        )}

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
