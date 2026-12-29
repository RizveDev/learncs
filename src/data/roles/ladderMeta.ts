import type { BiText, RoleCategory, RoleLevel, RoleLevelId, RoleTopicRef } from "@/types/content";

export interface LadderLevelMeta {
  id: Exclude<RoleLevelId, "architect">;
  code: string;
  step: number;
  label: BiText;
  shortLabel: string;
  scope: BiText;
  autonomy: BiText;
  impactRubric: BiText[];
  badgeCls: string;
}

export const GLOBAL_IC_LADDER: LadderLevelMeta[] = [
  {
    id: "zero",
    code: "L0–L2",
    step: 1,
    label: { bn: "শূন্য থেকে ভিত্তি (Absolute Zero)", en: "Absolute Zero (L0–L2)" },
    shortLabel: "Zero",
    scope: { bn: "ব্যক্তিগত শেখা ও ফান্ডামেন্টালস", en: "Personal learning & core mental models" },
    autonomy: { bn: "গাইডেড টিউটোরিয়াল ও স্টেপ-বাই-স্টেপ ল্যাব", en: "Follows guided tutorials & step-by-step labs" },
    impactRubric: [
      { bn: "টুলিং সেটআপ, মূল টার্মিনোলজি ও বেসিক ওয়ার্কফ্লো আয়ত্ত", en: "Master toolchain setup, vocabulary & core workflow" },
      { bn: "ছোট অনুশীলন ও প্রথম Beginner প্রজেক্ট নিজে শেষ করা", en: "Complete small drills and ship a first Beginner project" },
    ],
    badgeCls: "bg-slate-500/15 text-slate-700 dark:text-slate-300 border-slate-500/30",
  },
  {
    id: "junior",
    code: "L3",
    step: 2,
    label: { bn: "জুনিয়র (Junior · L3)", en: "Junior (L3)" },
    shortLabel: "Junior",
    scope: { bn: "স্পষ্টভাবে নির্ধারিত ছোট টাস্ক ও বাগ ফিক্স", en: "Well-scoped tasks, bug fixes & tests" },
    autonomy: { bn: "সিনিয়র মেন্টরের রিভিউতে নিরাপদ ডেলিভারি", en: "Delivers safely with senior review & pairing" },
    impactRubric: [
      { bn: "রিলায়েবল ইউনিট টেস্ট ও পরিষ্কার PR লেখা", en: "Write clean PRs with reliable tests & error handling" },
      { bn: "একটি স্কোপড ফিচার বা Apprentice প্রজেক্ট ডেলিভার করা", en: "Ship a scoped real-world Apprentice project" },
    ],
    badgeCls: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
  },
  {
    id: "mid",
    code: "L4",
    step: 3,
    label: { bn: "মিড-লেভেল (Mid · L4)", en: "Mid-Level (L4)" },
    shortLabel: "Mid",
    scope: { bn: "সম্পূর্ণ ফিচার বা ছোট সার্ভিসের এন্ড-টু-এন্ড ওনারশিপ", en: "End-to-end feature or service ownership" },
    autonomy: { bn: "দৈনন্দিন কাজে স্বাধীন, অস্পষ্ট রিকোয়ারমেন্ট স্পষ্ট করে", en: "Independent day-to-day; resolves routine ambiguity" },
    impactRubric: [
      { bn: "প্রোডাকশন ফিচার ডিজাইন, টেস্টিং, ডিপ্লয় ও মনিটরিং", en: "Design, test, ship & monitor production features" },
      { bn: "সক্রিয় কোড রিভিউ ও পারফরম্যান্স/সিকিউরিটি বেসিক প্রয়োগ", en: "Conduct meaningful reviews applying perf & security hygiene" },
    ],
    badgeCls: "bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30",
  },
  {
    id: "senior",
    code: "L5",
    step: 4,
    label: { bn: "সিনিয়র (Senior · L5)", en: "Senior (L5)" },
    shortLabel: "Senior",
    scope: { bn: "একটি টিমের সিস্টেম, স্কেল ও টেকনিক্যাল ডেট ওনারশিপ", en: "Team-level systems, reliability & tech debt" },
    autonomy: { bn: "বড় অস্পষ্ট সমস্যাকে মাইলস্টোনে ভেঙে নিজে নেতৃত্ব দেয়", en: "Breaks large ambiguous problems into milestones independently" },
    impactRubric: [
      { bn: "কমপ্লেক্স সিস্টেম ডিজাইন, ইনসিডেন্ট ডিবাগিং ও SLO রক্ষা", en: "Lead complex designs, incident response & SLO reliability" },
      { bn: "জুনিয়র/মিড ইঞ্জিনিয়ারদের মেন্টরশিপ ও টিমের মান উন্নয়ন", en: "Mentor peers and raise team engineering quality bar" },
    ],
    badgeCls: "bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30",
  },
  {
    id: "staff",
    code: "L6",
    step: 5,
    label: { bn: "স্টাফ (Staff · L6)", en: "Staff (L6)" },
    shortLabel: "Staff",
    scope: { bn: "মাল্টি-টিম আর্কিটেকচার, মাইগ্রেশন ও স্ট্যান্ডার্ড", en: "Multi-team architecture, migrations & standards" },
    autonomy: { bn: "সমস্যা আগে থেকেই খুঁজে বের করে ক্রস-টিম অ্যালাইনমেন্ট তৈরি", en: "Proactively discovers high-leverage problems across teams" },
    impactRubric: [
      { bn: "RFC/ADR লিখে একাধিক টিমের টেকনিক্যাল ট্রেড-অফ মীমাংসা", en: "Author RFCs/ADRs aligning multi-team architectural trade-offs" },
      { bn: "হাই-রিস্ক মাইগ্রেশন ও অর্গানাইজেশনাল ফ্রিকশন কমানো", en: "De-risk major migrations & act as a force multiplier" },
    ],
    badgeCls: "bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30",
  },
  {
    id: "principal",
    code: "L7",
    step: 6,
    label: { bn: "প্রিন্সিপাল (Principal · L7)", en: "Principal (L7)" },
    shortLabel: "Principal",
    scope: { bn: "কোম্পানি-ওয়াইড টেকনিক্যাল স্ট্র্যাটেজি ও কোর ইনফ্রাস্ট্রাকচার", en: "Company-wide technical strategy & core platform" },
    autonomy: { bn: "এক্সিকিউটিভ ও ইঞ্জিনিয়ারিংয়ের মাঝে টেকনিক্যাল অথরিটি", en: "Bridges executive vision and deep technical execution" },
    impactRubric: [
      { bn: "৩–৫ বছরের আর্কিটেকচারাল দিকনির্দেশনা ও মেক-বনাম-বাই সিদ্ধান্ত", en: "Own 3–5 year architecture bets & build-vs-buy strategy" },
      { bn: "বড় আউটেজ/War-Room নেতৃত্ব ও ইঞ্জিনিয়ারিং কালচার গড়ে তোলা", en: "Lead critical War-Rooms and shape engineering culture" },
    ],
    badgeCls: "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30",
  },
  {
    id: "distinguished",
    code: "L8–L9+",
    step: 7,
    label: { bn: "ডিস্টিংগুইশড / ফেলো (Distinguished · Fellow)", en: "Distinguished / Fellow (L8–L9+)" },
    shortLabel: "Fellow",
    scope: { bn: "ইন্ডাস্ট্রি-ওয়াইড প্যারাডাইম শিফট ও রিসার্চ-গ্রেড ইনোভেশন", en: "Industry-wide paradigm shifts, specs & open-source" },
    autonomy: { bn: "কোনো স্ট্রাকচারাল সীমা ছাড়াই দীর্ঘমেয়াদি ব্রেকথ্রু নির্ধারণ", en: "Operates without boundaries on company-defining bets" },
    impactRubric: [
      { bn: "ওপেন-সোর্স, পেটেন্ট, ইন্ডাস্ট্রি স্পেক বা নতুন প্ল্যাটফর্ম তৈরি", en: "Author open-source frameworks, specs, patents or new paradigms" },
      { bn: "পুরো ইকোসিস্টেম ও পরবর্তী প্রজন্মের ইঞ্জিনিয়ারদের দিকনির্দেশনা", en: "Advise C-suite & mentor future Principal Engineers" },
    ],
    badgeCls: "bg-fuchsia-500/15 text-fuchsia-700 dark:text-fuchsia-300 border-fuchsia-500/30",
  },
];

export const LADDER_META_BY_ID: Record<string, LadderLevelMeta> = Object.fromEntries(
  GLOBAL_IC_LADDER.map((m) => [m.id, m]),
);

export const ROLE_CATEGORIES: { id: RoleCategory; label: BiText }[] = [
  { id: "Software Engineering", label: { bn: "সফটওয়্যার ইঞ্জিনিয়ারিং", en: "Software Engineering" } },
  { id: "AI & Data", label: { bn: "AI ও ডেটা", en: "AI & Data" } },
  { id: "Cloud & Infrastructure", label: { bn: "ক্লাউড, ইনফ্রা ও DB", en: "Cloud, Infra & DB" } },
  { id: "Security & Quality", label: { bn: "সিকিউরিটি ও QA", en: "Security & Quality" } },
  { id: "Architecture & Leadership", label: { bn: "আর্কিটেকচার ও লিডারশিপ", en: "Architecture & Leadership" } },
  { id: "Product, Design & Growth", label: { bn: "প্রোডাক্ট, ডিজাইন ও গ্রোথ", en: "Product, Design & Growth" } },
];

export function buildLadderLevel(
  id: Exclude<RoleLevelId, "architect">,
  description: BiText,
  items: RoleTopicRef[],
  customRubric?: BiText[],
): RoleLevel {
  const meta = LADDER_META_BY_ID[id];
  return {
    id,
    label: meta.label,
    description,
    scope: meta.scope,
    autonomy: meta.autonomy,
    impactRubric: customRubric ?? meta.impactRubric,
    items,
  };
}

export function planned(bn: string, en: string, priority: "core" | "recommended" | "optional" = "core"): RoleTopicRef {
  return { title: { bn, en }, isPlanned: true, priority };
}

export function lessonRef(
  lessonSlug: string,
  bn: string,
  en: string,
  priority: "core" | "recommended" | "optional" = "core",
): RoleTopicRef {
  return { lessonSlug, title: { bn, en }, priority };
}

export function projectRef(
  projectSlug: string,
  bn: string,
  en: string,
  priority: "core" | "recommended" | "optional" = "core",
): RoleTopicRef {
  return { projectSlug, title: { bn, en }, priority };
}
