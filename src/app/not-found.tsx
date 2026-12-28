import Link from "next/link";
import { ArrowLeft, BookOpen, Compass, FlaskConical } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center sm:px-8">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
        <Compass className="h-8 w-8" />
      </div>
      <p className="mt-6 font-mono-code text-xs font-bold uppercase tracking-[0.25em] text-emerald-600 dark:text-emerald-400">
        404 · Page Not Found
      </p>
      <h1 className="mt-2 text-3xl font-extrabold text-[var(--text)] sm:text-4xl">
        এই পেজটি খুঁজে পাওয়া যায়নি
      </h1>
      <p className="mt-1 text-lg font-semibold text-[var(--text-muted)]">
        The page you are looking for does not exist or has moved.
      </p>
      <p className="mt-4 max-w-lg text-sm leading-relaxed text-[var(--text-muted)]">
        লিংকটি হয়তো পুরোনো, অথবা ঠিকানাটিতে কোনো ভুল আছে। নিচের শর্টকাট থেকে শেখা চালিয়ে যাও।
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-700"
        >
          <ArrowLeft className="h-4 w-4" />
          হোমে ফিরে যাও / Home
        </Link>
        <Link
          href="/courses"
          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-bold text-[var(--text)] transition hover:border-emerald-500"
        >
          <BookOpen className="h-4 w-4 text-emerald-500" />
          Courses
        </Link>
        <Link
          href="/practice"
          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-bold text-[var(--text)] transition hover:border-emerald-500"
        >
          <FlaskConical className="h-4 w-4 text-amber-500" />
          Practice
        </Link>
      </div>
    </div>
  );
}
