import type { BiText, LessonData, ReadingRef } from "@/types/content";

interface DsaEnrichmentEntry {
  interviewProbe: { title: BiText; body: BiText };
  variationTwists: { title: BiText; prompt: BiText }[];
  extraRefs: ReadingRef[];
}

const t = (bn: string, en: string): BiText => ({ bn, en });

const ENRICHMENT_MAP: Record<string, DsaEnrichmentEntry> = {
  "problem-solving-big-o": {
    interviewProbe: {
      title: t("Mid → Staff Follow-Up Probe", "Mid → Staff Follow-Up Probe"),
      body: t(
        "**Mid:** কনস্ট্রেইন্ট `n = 10^5` দেখলে `O(n²)` বাদ দিয়ে কোন কমপ্লেক্সিটি লক্ষ্য করবে (`O(n)` / `O(n log n)`)? **Senior:** Big-O সমান হলেও `Array` লুপ `LinkedList`-এর চেয়ে ১০–৫০× দ্রুত কেন (**CPU Cache Line Locality**)? **Staff+:** Amortized `O(1)` আর Worst-Case `O(1)`-এর পার্থক্য রিয়েল-টাইম ট্রেডিং/ল্যাটেন্সি-সেন্সিটিভ সিস্টেমে কীভাবে প্রভাব ফেলে?",
        "**Mid:** Max viable complexity for `n = 10^5`? **Senior:** Why two `O(n)` algorithms differ by 20× via CPU cache locality. **Staff+:** Amortized `O(1)` resizing cliffs vs strict worst-case `O(1)` in P99 systems.",
      ),
    },
    variationTwists: [
      { title: t("Space Complexity Trap", "Count Recursion Stack Space"), prompt: t("একটি `O(1)` লুপ নয়, রিকার্সিভ `mergeSort`/DFS-এর কল-স্ট্যাক স্পেস কমপ্লেক্সিটি কত হিসাব করো।", "Include call-stack depth inside space-complexity analysis.") },
      { title: t("Constant Factor Check", "When O(n²) Beats O(n log n)"), prompt: t("খুব ছোট অ্যারে (`n <= 32`)-তে Insertion Sort কেন Merge/Quick Sort-কে হারিয়ে দেয় ব্যাখ্যা করো।", "Explain why TimSort/pdqsort falls back to Insertion Sort on small slices.") },
    ],
    extraRefs: [
      { title: "Data Structures & Algorithms Roadmap", author: "roadmap.sh", section: t("Asymptotic Complexity", "Asymptotic Complexity"), isFree: true, url: "https://roadmap.sh/datastructures-and-algorithms" },
      { title: "Growth of Functions & Asymptotic Notation (Local EBooks Vault)", author: "MCA-301 Handout", section: t("8 pp — Big-O, Omega & Theta", "8 pp — Big-O, Omega & Theta"), isFree: false },
      { title: "Cracking the Coding Interview (Local EBooks Vault)", author: "Gayle Laakmann McDowell", section: t("708 pp — Big-O Analysis & Practice", "708 pp — Big-O Analysis & Practice"), isFree: false },
    ],
  },
  "graphs-bfs-dfs": {
    interviewProbe: {
      title: t("Mid → Staff Follow-Up Probe", "Mid → Staff Follow-Up Probe"),
      body: t(
        "**Mid:** আনওয়েটেড গ্রাফে শর্টেস্ট পাথ পেতে DFS-এর বদলে BFS কেন বাধ্যতামূলক? **Senior:** গ্রিড BFS-এ নোড `pop` করার সময় না দিয়ে **`push` করার সময়ই `visited = true`** না করলে কী হয়? **Staff+:** বিশাল সোশ্যাল গ্রাফে (`1B` নোড) একমুখী BFS-এর বদলে **Bidirectional BFS** সার্চ স্পেসকে `b^d → 2·b^(d/2)`-এ কীভাবে কমায়?",
        "**Mid:** Why BFS (not DFS) guarantees unweighted shortest path? **Senior:** Why marking `visited` on dequeue instead of enqueue explodes queue duplicates. **Staff+:** Bidirectional BFS collapsing `b^d` to `2·b^(d/2)` on social graphs.",
      ),
    },
    variationTwists: [
      { title: t("Multi-Source BFS", "Rotting Oranges Pattern"), prompt: t("একটি নয়, সবগুলো উৎস (`0` বা `rotten`) একসাথে কিউয়ে ঢুকিয়ে একক BFS-এ ন্যূনতম দূরত্ব বের করো।", "Seed all starting nodes into the initial queue simultaneously.") },
      { title: t("Grid Cycle Check", "Visited vs In-Stack (Directed)"), prompt: t("ডাইরেক্টেড গ্রাফে সাইকেল ধরতে `visited` ছাড়াও **`inRecursionStack`** স্টেট (`0/1/2` coloring) কেন লাগে দেখো।", "Explain 3-color DFS (`unvisited`, `visiting`, `done`) for directed cycle detection.") },
    ],
    extraRefs: [
      { title: "Algorithms 4e — Section 4.1 Undirected Graphs", author: "Sedgewick & Wayne (Princeton)", section: t("DFS, BFS & Connected Components", "DFS, BFS & Connected Components"), isFree: true, url: "https://algs4.cs.princeton.edu/41graph" },
      { title: "Algorithms 4e — Section 4.2 Directed Graphs", author: "Sedgewick & Wayne (Princeton)", section: t("Cycle Detection & Reachability", "Cycle Detection & Reachability"), isFree: true, url: "https://algs4.cs.princeton.edu/42digraph" },
      { title: "Cracking the Coding Interview (Local EBooks Vault)", author: "Gayle Laakmann McDowell", section: t("708 pp — Trees & Graphs", "708 pp — Trees & Graphs"), isFree: false },
    ],
  },
};

function mergeReadingRefs(base: ReadingRef[] = [], extra: ReadingRef[] = []): ReadingRef[] {
  const seen = new Set(base.map((r) => `${r.url ?? ""}::${r.title.toLowerCase()}`));
  const merged = [...base];
  for (const ref of extra) {
    const key = `${ref.url ?? ""}::${ref.title.toLowerCase()}`;
    if (!seen.has(key)) {
      seen.add(key);
      merged.push(ref);
    }
  }
  return merged;
}

export function applyDsaEnrichment(lesson: LessonData): LessonData {
  const e = ENRICHMENT_MAP[lesson.slug];
  if (!e) return lesson;
  const nextRefs = mergeReadingRefs(lesson.furtherReading, e.extraRefs);
  if (!lesson.deepChapter) return { ...lesson, furtherReading: nextRefs };

  const existingBlocks = lesson.deepChapter.advancedDive?.blocks ?? [];
  const hasProbe = existingBlocks.some((b) => b.title.en.toLowerCase().includes("mid → staff"));
  const nextBlocks = hasProbe ? existingBlocks : [...existingBlocks, e.interviewProbe];

  const existingPractice = lesson.deepChapter.practicePrompt;
  const existingTwists = existingPractice?.variationTwists ?? [];
  const nextPractice = existingPractice
    ? {
        ...existingPractice,
        variationTwists:
          existingTwists.length >= 2
            ? existingTwists
            : [
                ...existingTwists,
                ...e.variationTwists.filter((tw) => !existingTwists.some((x) => x.title.en === tw.title.en)),
              ].slice(0, 3),
      }
    : undefined;

  return {
    ...lesson,
    furtherReading: nextRefs,
    deepChapter: {
      ...lesson.deepChapter,
      advancedDive: { ...lesson.deepChapter.advancedDive, blocks: nextBlocks },
      practicePrompt: nextPractice,
    },
  };
}
