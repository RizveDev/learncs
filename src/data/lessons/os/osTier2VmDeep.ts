import type { BiText, LessonData } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

const cOnlyNote = t(
  "এই লেসনটি C/OS-কেন্দ্রিক (`c-only` মোডে এই ট্যাব লুকানো থাকে)।",
  "This lesson is C/OS-focused (this tab is hidden under `c-only` mode).",
);

const rustStub = (topic: string) => ({
  code: `// ${topic}: see the C tab for the runnable OS simulator.\nfn main() {\n    println!("Switch to the C tab.");\n}`,
  note: cOnlyNote,
  runCmd: "rustc note.rs && ./note",
});

const csharpStub = (topic: string) => ({
  code: `// ${topic}: see the C tab for the runnable OS simulator.\nConsole.WriteLine("Switch to the C tab.");`,
  note: cOnlyNote,
  runCmd: "dotnet run",
});

export const OS_TIER2_LESSONS: LessonData[] = [
  // =========================================================================
  // LESSON 201: Multi-Level Page Tables, Hybrid, Inverted & TLB ASIDs (OSTEP Ch. 18-20)
  // =========================================================================
  {
    slug: "ostep-multilevel-page-tables",
    stageId: 2,
    order: 201,
    osCurriculumTier: 2,
    codeMode: "c-only",
    title: t(
      "Multi-Level Page Tables, Inverted Tables ও TLB ASID",
      "Multi-Level Page Tables, Inverted Tables & TLB ASIDs",
    ),
    shortTitle: t("Multi-Level Page Tables", "Multi-Level Page Tables"),
    summary: t(
      "একটি ৩২-বিট প্রসেসেও সাদামাটা Linear Page Table খায় ৪ MB RAM (১০০ প্রসেসে ৪০০ MB!)—আর ৬৪-বিটে তো কল্পনাই করা যায় না। দেখো কীভাবে Multi-Level Radix Tree (PDE/PTE), Hybrid Paging+Segmentation, Inverted Page Table এবং TLB-র ASID ট্যাগ মেমোরি বাঁচায় এবং TLB মিসে কত দাম দিতে হয়।",
      "Even on 32-bit systems, a flat linear page table burns 4 MB per process (400 MB for 100 processes!)—and 64-bit flat tables are impossible. Explore Multi-Level Page Tables (PDE/PTE), Hybrid Paging+Segmentation, Inverted Page Tables, and TLB ASIDs alongside the TLB-miss time-space trade-off.",
    ),
    readMinutes: 24,
    difficulty: "Intermediate",
    prerequisites: ["paging-and-tlb"],
    whyItMatters: t(
      "কেন লিনাক্সে হাজারো ক্ষুদ্র মাইক্রোসার্ভিস বা কনটেইনার চালালেও RAM ফুরিয়ে যায় না, আবার কেন এলোমেলো মেমোরি এক্সেসে হঠাৎ ৪টি অতিরিক্ত RAM রিড হয়ে সার্ভিসের P99 ল্যাটেন্সি উড়ে যায়—সব প্রশ্নের উত্তর এই পেজ টেবিল ট্রি-র ভেতরেই! ডাটাবেস বা JVM ইঞ্জিনিয়াররা Huge Page ও ASID নিয়ে কাজ করেন ঠিক এই কারণেই।",
      "Multi-level page tables explain how Linux packs thousands of sparse processes into modest RAM—and why a single cold TLB miss can trigger 4 dependent memory reads before touching your actual data. Knowing this turns page-table overhead, ASIDs, and superpages from black magic into clear math.",
    ),
    mentalModel: {
      heading: t(
        "১০ লাখ পৃষ্ঠার খালি ফোনবুক না ছেপে 'সূচিপত্র-ভিত্তিক ফোল্ডার' বানানো",
        "Don't Print a Million Blank Pages—Build a Folder Index Tree",
      ),
      paragraphs: [
        t(
          "একটি ৩২-বিট অ্যাড্রেস স্পেসে (`4 GB`) ৪ KB পেজ থাকলে পেজ সংখ্যা হয় `2^20` (প্রায় ১০ লাখ)। প্রতিটি এন্ট্রি (PTE) ৪ বাইট ধরলে **Linear Page Table**-এর সাইজ হয় **৪ MB**! ১০০টা প্রসেস চললে কেবল অনুবাদের টেবিল রাখতেই **৪০০ MB RAM** হাওয়া হয়ে যাবে—যদিও বেশিরভাগ প্রসেস মাঝে বিশাল ফাঁকা জায়গা ব্যবহারই করে না (OSTEP Ch. 18.2, p. 5 ও Ch. 20, p. 1)!",
          "A 32-bit address space with 4 KB pages has `2^20` (~1 million) virtual pages. At 4 bytes per PTE, one **linear page table** costs **4 MB**—so 100 processes burn **400 MB** purely on mostly-empty lookup arrays (OSTEP Ch. 18.2, p. 5; Ch. 20, p. 1)!",
        ),
        t(
          "**Multi-Level Page Table** (Ch. 20.3, pp. 6–10) এই ফাঁকা অংশগুলোকে অদৃশ্য করে দেয়: লিনিয়ার টেবিলটাকে পেজ-সাইজ টুকরোয় ভেঙে ফেলো, আর উপরে একটি ছোট **Page Directory** বসাও! প্রতিটি **Page Directory Entry (PDE)** বলে দেয় নিচের ওই টেবিল-পেজটিতে অন্তত ১টি বৈধ এন্ট্রি আছে কি না। না থাকলে (`valid = 0`), পুরো নিচের পেজটি বরাদ্দই করা হয় না!",
          "A **multi-level page table** chops the linear array into page-sized chunks and adds a **Page Directory** on top. Each **PDE** marks whether at least one PTE inside that chunk is valid; if not, that entire page-table page is never allocated—saving massive RAM for sparse address spaces.",
        ),
        t(
          "কিন্তু ফ্রি লাঞ্চ নেই (**Time-Space Trade-off**): TLB Hit হলে গতি একদম সমান (~1 ns), কিন্তু **TLB Miss** হলে এখন ১টির বদলে ২টি (বা ৬৪-বিটে ৪টি!) অতিরিক্ত মেমোরি লোড লাগে। আর প্রসেস বদলালে (Context Switch) আগের প্রসেসের TLB এন্ট্রি যেন ভুল করে ব্যবহৃত না হয় সেজন্য পুরো TLB ফ্লাশ করতে হয়—অথবা প্রতি এন্ট্রিতে ছোট **ASID (Address Space ID)** ট্যাগ বসিয়ে একাধিক প্রসেসের অনুবাদ একসাথে ক্যাশ করে রাখা যায় (OSTEP Ch. 19.5, pp. 9–10)!",
          "There is no free lunch (**time-space trade-off**): TLB hits stay blazingly fast, yet a **TLB miss** now walks multiple levels in RAM. Across context switches, hardware either flushes the TLB or tags entries with an **ASID (Address Space ID)** so multiple processes peacefully share cached translations (OSTEP Ch. 19.5, pp. 9–10).",
        ),
      ],
      analogy: {
        bn: "বিশাল লাইব্রেরির সব ফাঁকা শেলফের জন্যও যদি এক কোটি লাইনের সূচিপত্র ছাপতে হয় তবে তা অপচয়। Multi-Level Table মানে শুধু যে তাকগুলোতে আসলেই বই আছে, কেবল সেই তাকগুলোরই ফোল্ডার কার্ড তৈরি রাখা!",
        en: "Instead of printing a million blank library catalog cards for empty shelves, a multi-level table prints a master directory of wings and only creates drawer cards for wings that actually hold books.",
      },
    },
    predictPuzzle: {
      prompt: t(
        "একটি ৩০-বিট অ্যাড্রেস স্পেস, পেজ সাইজ `512` বাইট, এবং `PTE/PDE` সাইজ `4` বাইট (OSTEP Ch. 20.3, p. 11)। প্রতিটি টেবিল-পেজ যদি ঠিক ১টি `512`-বাইট পেজে আঁটাতে চাও, তবে মোট কত স্তরের (levels) Page Table লাগবে?",
        "Given a 30-bit virtual address space, `512`-byte pages, and `4`-byte PTEs/PDEs (OSTEP Ch. 20.3, p. 11), how many page-table levels are needed so every table chunk fits inside one single 512-byte page?",
      ),
      answer: t(
        "**৩ স্তর (`PD Index 0`, `PD Index 1`, `Page Table Index`)!** কারণ `512 / 4 = 128 = 2^7` এন্ট্রি প্রতি পেজে ধরে; তাই প্রতিটি স্তর `7` বিট নেয়। `9` বিট অফসেট বাদ দিলে বাকি `21`-বিট VPN ভাগ হয় `7 + 7 + 7 = 21` বিটে!",
        "**3 levels (`PD0`, `PD1`, `PT`)!** Each 512-byte page holds `512 / 4 = 128` (`2^7`) entries, so each level consumes 7 bits. Subtracting the 9-bit offset leaves a 21-bit VPN split cleanly into `7 + 7 + 7`!",
      ),
    },
    visualizerId: "paging-tlb",
    visualizerIntro: t(
      "নিচের ভিজ্যুয়ালাইজারে `TLB Hit` বনাম `TLB Miss` ট্রেস করে দেখো—মাল্টি-লেভেল টেবিলে TLB Miss কতটা ব্যয়বহুল, আর কেন ASID ও পেজ-টেবিল ক্যাশিং অপরিহার্য!",
      "Trace `TLB Hit` vs `TLB Miss` below to see why keeping translations inside the TLB avoids multi-level walks through physical DRAM!",
    ),
    codeExample: {
      title: t("OSTEP Ch. 20-এর ১৪-বিট ২-লেভেল ও ৩০-বিট ৩-লেভেল অনুবাদক", "OSTEP Ch. 20 Two-Level (14-bit) & Three-Level (30-bit) Walker"),
      description: t(
        "OSTEP Ch. 20.3 (pp. 8–10)-এর `0x3F80 -> 0x0DC0` উদাহরণটি সরাসরি C কোডে চালিয়ে PDE ও PTE ধাপগুলো চোখে দেখো।",
        "Walk the exact OSTEP Ch. 20.3 (pp. 8–10) two-level translation `0x3F80 -> 0x0DC0` plus inspect PDE valid checks and a 3-level 30-bit split.",
      ),
      c: {
        code: `#include <stdio.h>
#include <stdint.h>

typedef struct { int valid; uint32_t pfn; } PDE;
typedef struct { int valid; uint32_t pfn; const char *prot; } PTE;

int main(void) {
    // OSTEP Ch. 20.3 (16 KB AS, 64B pages -> 14-bit VA: 4b PDI | 4b PTI | 6b offset)
    PDE page_dir[16] = {0};
    PTE pt_100[16]   = {0}; // VPN 0..15
    PTE pt_101[16]   = {0}; // VPN 240..255

    // Populate Page Directory (only 2 leaf pages allocated out of 16!)
    page_dir[0]  = (PDE){ 1, 100 };
    page_dir[15] = (PDE){ 1, 101 };

    // Populate Code/Heap in PFN 100 and Stack in PFN 101
    pt_100[0]  = (PTE){ 1, 10, "r-x" };
    pt_100[1]  = (PTE){ 1, 23, "r-x" };
    pt_100[4]  = (PTE){ 1, 80, "rw-" };
    pt_100[5]  = (PTE){ 1, 59, "rw-" };
    pt_101[14] = (PTE){ 1, 55, "rw-" }; // VPN 254 -> PFN 55 (0x37)
    pt_101[15] = (PTE){ 1, 45, "rw-" }; // VPN 255 -> PFN 45

    PTE *frames[128] = {0};
    frames[100] = pt_100;
    frames[101] = pt_101;

    uint32_t tests[] = { 0x3F80u, 0x0104u, 0x2000u };
    for (int i = 0; i < 3; i++) {
        uint32_t va  = tests[i];
        uint32_t vpn = (va >> 6) & 0xFFu;
        uint32_t pdi = (vpn >> 4) & 0x0Fu;
        uint32_t pti = vpn & 0x0Fu;
        uint32_t off = va & 0x3Fu;

        if (!page_dir[pdi].valid) {
            printf("VA 0x%04X -> PDE[%u] INVALID (SEGFAULT, leaf PT never allocated!)\\n", va, pdi);
            continue;
        }
        PTE entry = frames[page_dir[pdi].pfn][pti];
        if (!entry.valid) {
            printf("VA 0x%04X -> PDE[%u]->PFN %u, PTE[%u] INVALID (SEGFAULT)\\n",
                   va, pdi, page_dir[pdi].pfn, pti);
            continue;
        }
        uint32_t pa = (entry.pfn << 6) | off;
        printf("VA 0x%04X (VPN=%3u: PDI=%2u, PTI=%2u, off=%2u) -> PA 0x%04X (PFN=%u, %s)\\n",
               va, vpn, pdi, pti, off, pa, entry.pfn, entry.prot);
    }

    // 30-bit VA, 512B page (9b off), 4B PTE -> 128 PTEs/page (7b each)
    uint32_t va30 = 0x2AB51C09u;
    printf("\\n30-bit 3-level split for 0x%08X -> PD0=%u, PD1=%u, PT=%u, off=%u\\n",
           va30, (va30 >> 23) & 0x7F, (va30 >> 16) & 0x7F,
           (va30 >> 9) & 0x7F, va30 & 0x1FF);
    return 0;
}`,
        note: {
          bn: "প্রথম কেস `VA 0x3F80` ঠিক OSTEP Ch. 20.3 (p. 10)-এর মতোই `PDI=15 -> PFN 101 -> PTI=14 -> PFN 55 (0x37)` হয়ে `PA 0x0DC0` দেয়! আর `0x2000`-এর জন্য পুরো মধ্যবর্তী টেবিল পেজটিই RAM-এ নেই!",
          en: "Matches OSTEP Ch. 20.3 (p. 10) byte for byte: `0x3F80 -> PDI 15 -> PFN 101 -> PTI 14 -> PFN 55 -> PA 0x0DC0`. And `0x2000` faults at level 1 without allocating any leaf page!",
        },
        runCmd: "gcc -O2 -Wall multilevel_pt.c -o multilevel_pt && ./multilevel_pt",
      },
      rust: rustStub("OSTEP Multi-Level Page Table Walker"),
      csharp: csharpStub("OSTEP Multi-Level Page Table Walker"),
    },
    keyTakeaways: [
      {
        title: t("Linear PT অপচয় বনাম Sparse Radix Tree", "Flat PT Blowup vs Sparse Radix Tree"),
        detail: t("৩২-বিট ফ্ল্যাট টেবিল = ৪ MB/প্রসেস। Multi-Level টেবিল কেবল ব্যবহৃত অংশের পাতা বরাদ্দ করে, এবং প্রতিটি খণ্ড ১টি পেজে আঁটে বলে বড় একটানা RAM খুঁজতে হয় না!", "Multi-level tables allocate memory proportional to *used* virtual space and place each table chunk in any single free frame."),
      },
      {
        title: t("Time-Space Trade-off (TLB Hit বনাম Miss)", "Time-Space Trade-Off on TLB Miss"),
        detail: t("TLB Hit হলে Linear ও 4-level টেবিলের গতি সমান; কিন্তু TLB Miss-এ ২ থেকে ৪টি অতিরিক্ত মেমোরি রিড লাগে (ক্যাশ ছাড়া)।", "Multi-level tables save vast RAM at the cost of extra dependent memory reads whenever the TLB misses."),
      },
      {
        title: t("Hybrid, Inverted ও Swappable PT", "Hybrid, Inverted & Swappable Page Tables"),
        detail: t("Hybrid (`base/bounds` per segment) মাঝে ফাঁক কমায় কিন্তু সেগমেন্টেশন ফ্রেগমেন্টেশন আনে। **Inverted Table** (PowerPC) প্রসেসপ্রতি নয় বরং ফিজিক্যাল ফ্রেমপ্রতি ১টি এন্ট্রি + হ্যাশ টেবিল রাখে। কিছু OS পেজ টেবিলকেও কার্নেল ভার্চুয়াল মেমোরিতে রেখে সোয়াপ করতে পারে!", "Hybrid paging+segments shrinks gaps; inverted tables store one entry per *physical* frame (hashed for lookup); kernel-virtual page tables can even swap to disk."),
      },
      {
        title: t("Context Switch, TLB Flush ও ASID", "TLB Flush vs ASID Across Context Switches"),
        detail: t("ASID (যেমন MIPS R4000-এর ৮-বিট ASID, Ch. 19.7, p. 11; বা x86 PCID) থাকলে প্রসেস সুইচে TLB ফ্লাশ করতে হয় না। শেয়ার্ড লাইব্রেরির কোড পেজে `Global (G)` বিট দিলে সব প্রসেস ১টি এন্ট্রিই ভাগাভাগি করে।", "ASIDs tag cached translations per process so context switches avoid wiping the TLB; the `G` (global) bit shares kernel/common entries across all ASIDs."),
      },
    ],
    tradeoffs: [
      {
        label: t("Linear Page Table", "Linear Page Table"),
        c: t("দ্রুত TLB miss (১ রিড), কিন্তু ৩২-বিটে ৪ MB একটানা RAM অপচয়", "Fastest 1-read miss, massive contiguous memory waste"),
        rust: t("তাত্ত্বিক ভিত্তি; বাস্তব x86-64/ARM64 OS-এ ব্যবহৃত নয়", "Conceptual baseline; replaced by trees in real OSes"),
        csharp: t("প্রযোজ্য নয় — CLR OS-এর ৪/৫-লেভেল পেজিংয়ের ওপর চলে", "Abstracted away beneath OS 4/5-level paging"),
      },
      {
        label: t("Multi-Level Page Table", "Multi-Level Page Table"),
        c: t("স্পার্স প্রসেসে দারুণ সাশ্রয়, যেকোনো ফ্রি ফ্রেমে রাখা যায়; TLB miss-এ ২–৪ রিড", "Compact for sparse spaces; non-contiguous pages; 2–4 reads on miss"),
        rust: t("x86-64/ARM64-এ হার্ডওয়্যার পেজ-ওয়াকার এটিই ব্যবহার করে", "Standard hardware-walked format on x86-64/ARM64"),
        csharp: t("Huge Page (2 MB) দিলে ১টি লেভেল স্কিপ হয় ও TLB মিস কমে", "2 MB large pages skip the bottom walk level and expand TLB reach"),
      },
      {
        label: t("Inverted Page Table", "Inverted Page Table"),
        c: t("ফিজিক্যাল RAM-এর সমান ১টি টেবিল (যেমন PowerPC); হ্যাশ কলিশন সামলাতে হয়", "One global table sized to physical RAM; relies on hashing"),
        rust: t("প্রসেস সংখ্যা ১,০০০ হলেও টেবিল বাড়ে না", "Table size stays fixed regardless of process count"),
        csharp: t("OS ডিজাইন চয়েস; শেয়ার্ড পেজ হ্যান্ডলিং তুলনামূলক জটিল", "Makes cross-process shared-page lookup harder than radix trees"),
      },
    ],
    quiz: [
      {
        id: "os-mlpt-q1",
        question: t("৩২-বিট অ্যাড্রেস স্পেসে `4 KB` পেজ এবং `4`-বাইট PTE হলে একক Linear Page Table-এর সাইজ প্রতি প্রসেসে কত হবে?", "On a 32-bit address space with `4 KB` pages and `4`-byte PTEs, how big is one process's flat linear page table?"),
        options: [
          t("`4 KB`", "`4 KB`"),
          t("`4 MB` (`2^20 × 4 bytes`)", "`4 MB` (`2^20 × 4 bytes`)"),
          t("`64 KB`", "`64 KB`"),
          t("`4 GB`", "`4 GB`"),
        ],
        correctIndex: 1,
        explanation: t("`2^32 / 2^12 = 2^20` পেজ; প্রতিটি PTE ৪ বাইট বলে `4 MB`। ১০০টি প্রসেসে কেবল পেজ টেবিলই খাবে `400 MB` (OSTEP Ch. 20, p. 1)!", "`2^20` entries × 4 bytes = `4 MB` per process—400 MB across just 100 active processes!"),
      },
      {
        id: "os-mlpt-q2",
        question: t("Multi-Level Page Table-এ কোনো Page Directory Entry (PDE)-র `valid` বিট যদি `0` হয়, তবে তার অর্থ কী?", "If a Page Directory Entry (PDE) has `valid == 0`, what does it guarantee?"),
        options: [
          t("নিচের পুরো টেবিল-পেজটিতেই কোনো বৈধ PTE নেই — তাই নিচের পেজটি বরাদ্দই করা হয়নি (ফাঁকা স্পেস)", "None of the PTEs in that subtree are valid, so that leaf page-table page does not even exist in RAM"),
          t("শুধুমাত্র ১ম PTE-টি অবৈধ, বাকিগুলো বৈধ", "Only the first PTE is invalid"),
          t("পেজটি CPU L1 ক্যাশে আছে", "The page is currently in L1 cache"),
          t("কম্পিউটার সাথে সাথে রিবুট হবে", "Hardware immediately reboots"),
        ],
        correctIndex: 0,
        explanation: t("OSTEP Ch. 20.3 (p. 6): PDE `valid = 1` হলে নিচের টেবিল-পেজে অন্তত ১টি বৈধ PTE থাকে; `0` হলে পুরো খণ্ডটিই স্কিপ করে RAM বাঁচানো হয়।", "Marking an entire directory entry invalid eliminates allocating a whole page of empty PTEs."),
      },
      {
        id: "os-mlpt-q3",
        question: t("OSTEP Ch. 20.3 (p. 10)-এর ১৪-বিট উদাহরণে `VA = 0x3F80` (`11 1111 1000 0000`, `64B` পেজ)-এ `PDIndex` এবং `PTIndex` কত?", "In OSTEP Ch. 20.3's 14-bit example (`64B` pages, 4b PDI + 4b PTI + 6b offset), what are `PDIndex` and `PTIndex` for `VA = 0x3F80`?"),
        options: [
          t("`PDIndex = 0`, `PTIndex = 14`", "`PDIndex = 0`, `PTIndex = 14`"),
          t("`PDIndex = 15` (`1111`), `PTIndex = 14` (`1110`)", "`PDIndex = 15` (`1111`), `PTIndex = 14` (`1110`)"),
          t("`PDIndex = 14`, `PTIndex = 15`", "`PDIndex = 14`, `PTIndex = 15`"),
          t("`PDIndex = 3`, `PTIndex = 0`", "`PDIndex = 3`, `PTIndex = 0`"),
        ],
        correctIndex: 1,
        explanation: t("উপরের ৪ বিট `1111` (`15`) -> PFN `101`, পরের ৪ বিট `1110` (`14`) -> PFN `55 (0x37)`, অফসেট `000000` -> `PA = 0x0DC0`!", "Top 4 bits `1111` pick PDE 15 (PFN 101); next 4 bits `1110` pick PTE 14 (PFN 55 -> `0x0DC0`)."),
      },
      {
        id: "os-mlpt-q4",
        question: t("PowerPC-র মতো **Inverted Page Table** প্রচলিত পেজ টেবিলের চেয়ে কীভাবে আলাদা?", "How does an **Inverted Page Table** (e.g., PowerPC) differ from conventional per-process page tables?"),
        options: [
          t("এটি প্রতি প্রসেসের জন্য আলাদা টেবিল না রেখে পুরো সিস্টেমে **ফিজিক্যাল ফ্রেমপ্রতি ১টি এন্ট্রি** রাখে (হ্যাশ টেবিল দিয়ে খুঁজে)", "Instead of one table per process, it keeps a single system-wide table with **one entry per physical frame** (usually indexed via a hash table)"),
          t("এটি কেবল ডিস্কে থাকে", "It lives exclusively on disk"),
          t("এটি TLB ব্যবহার নিষিদ্ধ করে", "It disables the TLB"),
          t("প্রতিটি প্রসেসে ১০০টি কপি রাখে", "It stores 100 redundant copies per process"),
        ],
        correctIndex: 0,
        explanation: t("OSTEP Ch. 20.4 (p. 13): প্রসেসের সংখ্যা যাই হোক না কেন, টেবিলের সাইজ কেবল ফিজিক্যাল RAM-এর সমানুপাতিক থাকে।", "Memory scales with physical RAM rather than the number of active processes."),
      },
      {
        id: "os-mlpt-q5",
        question: t("TLB-র ভেতরের `Valid` বিট আর Page Table-এর `Valid` বিটের মধ্যে মূল পার্থক্য কী (OSTEP Ch. 19.3, p. 8)?", "How does a TLB entry's `valid` bit differ from a Page Table Entry's `valid` bit (OSTEP Ch. 19.3, p. 8)?"),
        options: [
          t("দুটোই হুবহু একই — TLB invalid মানেই `SIGSEGV`!", "They are identical — an invalid TLB bit always triggers `SIGSEGV`"),
          t("TLB `valid = 0` মানে কেবল ক্যাশে অনুবাদটি নেই (খালি/ফ্লাশড); PTE `valid = 0` মানে ওই ভার্চুয়াল পেজটি প্রসেসের বৈধ ঠিকানাই নয় (অবৈধ এক্সেসে `SIGSEGV`!)", "TLB `valid = 0` simply means the cache slot is empty/flushed; PTE `valid = 0` means the virtual page is unallocated/illegal"),
          t("PTE `valid` শুধু রিড-ওনলি নির্দেশ করে", "PTE `valid` only controls write permission"),
          t("TLB-তে কোনো `valid` বিট থাকে না", "TLBs do not have a valid bit"),
        ],
        correctIndex: 1,
        explanation: t("বুট বা context switch flush-এর পর সব TLB এন্ট্রি `valid = 0` থাকে; এটি কোনো এরর নয়—বরং page table থেকে নতুন করে লোড করার সংকেত!", "Invalid TLB entries merely reflect cold or flushed cache slots, whereas invalid PTEs trap illegal accesses."),
      },
      {
        id: "os-mlpt-q6",
        question: t("TLB এন্ট্রিতে **ASID (Address Space ID)** যোগ করার সবচেয়ে বড় সুবিধা কী (OSTEP Ch. 19.5, p. 10)?", "What is the primary benefit of tagging TLB entries with an **ASID (Address Space ID)**?"),
        options: [
          t("এতে একই VPN-যুক্ত একাধিক প্রসেসের অনুবাদ একসাথে TLB-তে নিরাপদে থাকতে পারে — context switch-এ TLB ফ্লাশ করতে হয় না!", "Multiple processes with identical VPNs coexist safely in the TLB, avoiding costly TLB flushes on context switches"),
          t("এটি ডিস্ক সোয়াপ সম্পূর্ণ বন্ধ করে", "It eliminates disk swap"),
          t("এটি RAM-এর সাইজ দ্বিগুণ করে", "It doubles physical RAM capacity"),
          t("এটি Page Table পুরোপুরি মুছে দেয়", "It removes page tables entirely"),
        ],
        correctIndex: 0,
        explanation: t("ASID (x86-এ PCID) না থাকলে প্রতিবার প্রসেস সুইচে TLB খালি করে আবার ঠান্ডা মিস গুনতে হতো।", "ASIDs let Process 1's VPN 10 and Process 2's VPN 10 live side by side without aliasing."),
      },
    ],
    furtherReading: [
      {
        title: "Operating Systems: Three Easy Pieces (OSTEP)",
        author: "Arpaci-Dusseau",
        section: t(
          "Ch 18 (`18_vm-paging.pdf`, pp. 1–12: Linear PTs, PTE bits) & Ch 19 (`19_vm-tlbs.pdf`, pp. 1–16: TLB hit/miss, Context Switch, ASID, MIPS R4000)",
          "Ch 18 (`18_vm-paging.pdf`, pp. 1–12: Linear PTs, PTE bits) & Ch 19 (`19_vm-tlbs.pdf`, pp. 1–16: TLB hit/miss, Context Switch, ASID, MIPS R4000)",
        ),
        isFree: true,
        url: "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-tlbs.pdf",
      },
      {
        title: "Operating Systems: Three Easy Pieces (OSTEP)",
        author: "Arpaci-Dusseau",
        section: t(
          "Ch 20 (`20_vm-smalltables.pdf`, pp. 1–15: §20.1 Bigger Pages, §20.2 Hybrid, §20.3 Multi-Level + >2 Levels, §20.4 Inverted PTs, §20.5 Swappable PTs)",
          "Ch 20 (`20_vm-smalltables.pdf`, pp. 1–15: §20.1 Bigger Pages, §20.2 Hybrid, §20.3 Multi-Level + >2 Levels, §20.4 Inverted PTs, §20.5 Swappable PTs)",
        ),
        isFree: true,
        url: "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-smalltables.pdf",
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে ৫টি পেজ-টেবিল ও TLB শব্দ", "Five Core Page-Table & TLB Terms"),
        intro: t("ফ্ল্যাট অ্যারে থেকে মাল্টি-লেভেল ট্রি-তে উত্তরণের মূল নকশা এই ৫টি শব্দেই ধরা।", "These five building blocks explain every modern MMU lookup path."),
        terms: [
          { term: "PTE (Page Table Entry)", meaning: t("পাতার ঠিকানার (`PFN`) পাশাপাশি `Present (P)`, `Valid`, `R/W`, `U/S`, `Accessed (A)`, `Dirty (D)` বিট রাখে।", "Maps one VPN to a PFN plus protection, accessed (`A`), dirty (`D`), and present (`P`) flags.") },
          { term: "PDE (Page Directory Entry)", meaning: t("উপরের স্তরের এন্ট্রি যা নিচের একটি পূর্ণ Page Table পেজের `PFN` এবং `valid` বিট রাখে।", "Upper-level pointer to an entire leaf page-table page; `valid=0` omits that whole subtree.") },
          { term: "PDBR / CR3", meaning: t("বর্তমান প্রসেসের টপ-লেভেল Page Directory-র ফিজিক্যাল ঠিকানা ধরে রাখা প্রিভিলেজড CPU রেজিস্টার।", "Privileged CPU register pointing to the physical base of the running process's top-level table.") },
          { term: "ASID (PCID on x86)", meaning: t("TLB-র ছোট প্রসেস-ট্যাগ (যেমন ৮-বিট) যা প্রসেস সুইচে TLB ফ্লাশ এড়ায়।", "Hardware address-space tag inside TLB slots preventing cross-process aliasing without flushing.") },
          { term: "Inverted Page Table", meaning: t("ফিজিক্যাল ফ্রেমপ্রতি ১টি গ্লোবাল এন্ট্রি `(PID, VPN)` — বড় মেমোরি ও অনেক প্রসেসে সাশ্রয়ী।", "One global table indexed by physical frame number, hashed by `(PID, VPN)` for lookup.") },
        ],
      },
      naiveExample: {
        heading: t("প্রথম চেষ্টা: বড় পেজ সাইজ দিয়ে Linear Table ছোট করা (Internal Fragmentation!)", "First Attempt: Shrinking Flat Page Tables With Huge Uniform Pages"),
        intro: t("OSTEP Ch. 20.1 (pp. 1–2): অনেকেই ভাবে—'৪ KB বদলে ১৬ KB বা ৪ MB পেজ করে দিলেই তো পেজ টেবিল ছোট হয়ে যায়!' দেখো এতে কী ভয়ংকর অপচয় ঘটে।", "It seems tempting to shrink a 4 MB linear table by simply making every page 4× or 1,000× larger—until sparse processes choke on internal fragmentation!"),
        lang: "c",
        code: `#include <stdio.h>
#include <stdint.h>

int main(void) {
    // 32-bit AS (4 GB), 4-byte PTE:
    uint64_t as = 1ULL << 32;
    printf("4KB  pages -> linear PT = %llu KB\\n", (as / 4096) * 4 / 1024);
    printf("16KB pages -> linear PT = %llu KB (4x smaller!)\\n", (as / 16384) * 4 / 1024);
    printf("Trap: a tiny 1 KB stack allocates 16 KB -> 93.75%% INTERNAL WASTE!\\n");
    return 0;
}`,
        output: `4KB  pages -> linear PT = 4096 KB
16KB pages -> linear PT = 1024 KB (4x smaller!)
Trap: a tiny 1 KB stack allocates 16 KB -> 93.75% INTERNAL WASTE!`,
        whyItFailed: [
          t("বড় পেজ দিয়ে টেবিল ৪× ছোট হলেও প্রসেসের ছোট ছোট সেগমেন্ট (যেমন ১ KB স্ট্যাক বা ২ KB কোড) পুরো ১৬ KB পেজ আটকে রাখে (**Internal Fragmentation**)!", "Every tiny region rounds up to a giant uniform page, filling physical RAM with mostly-empty allocated pages."),
          t("তাই মূলধারায় ৪ KB পেজ রেখে **Multi-Level Tree** দিয়ে টেবিল ছোট করা হয়; আর শুধু বড় ডাটাবেসের মতো নির্দিষ্ট অংশে অপশনাল Huge Page (2 MB/1 GB) দেওয়া হয় (Ch. 20.1 Aside, p. 2)!", "Modern OSes keep 4 KB base pages with sparse trees and opt into 2 MB/1 GB superpages selectively to cut TLB pressure."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: Hybrid Paging + Segmentation (Multics / VAX)", "Step 1: Hybrid Paging + Segmentation"),
          explain: t("একটি ফ্ল্যাট টেবিলের বদলে Code, Heap ও Stack-এর জন্য ৩টি ছোট Linear Page Table রাখলে (`Base/Bounds`সহ) মাঝের অব্যবহৃত VPN-এর কোনো PTE রাখতেই হয় না (Ch. 20.2, pp. 2–5)!", "Giving Code, Heap, and Stack separate paged tables drops the huge empty middle—at the cost of resurrecting variable-sized page-table allocations in RAM."),
          lang: "c",
          code: `// Top 2 bits of VA select segment (00=Code, 01=Heap, 11=Stack)
// Each segment owns its own base (page table PA) and limit (valid pages).
// Drawback: page tables themselves now have variable sizes -> external frag!`,
          output: `Saves sparse middle, yet variable-sized segment page tables fragment memory`,
          breakdown: [t("এই দুর্বলতাই ইঞ্জিনিয়ারদের সম্পূর্ণ ইউনিফর্ম পেজ-সাইজ Multi-Level Tree-তে নিয়ে গিয়েছিল!", "Multi-level trees fix this by keeping every page-table chunk exactly one physical page in size.")],
        },
        {
          stepTitle: t("ধাপ ২: ২-লেভেল ট্রি-তে ১৬ পেজ কমে হলো মাত্র ৩ পেজ!", "Step 2: Shrinking 16 Table Pages Down to 3"),
          explain: t("OSTEP Ch. 20.3-এর ১৪-বিট (`16 KB` AS, `64B` পেজ) উদাহরণে Linear টেবিলে ১৬টি `64B` পেজ লাগত। ২-লেভেল ট্রি-তে কেবল ১টি Page Directory + ২টি লিফ পেজ (PFN `100` ও `101`) = **মাত্র ৩টি পেজ**!", "Only 2 leaf table pages (PFN 100 and PFN 101) plus 1 directory page replace all 16 flat table pages—81% savings even on a tiny toy space."),
          lang: "c",
          code: `// PDE[0]  = { valid: 1, pfn: 100 }  // covers VPN 0..15 (Code + Heap)
// PDE[1..14] = { valid: 0 }         // 14 leaf pages NEVER allocated!
// PDE[15] = { valid: 1, pfn: 101 }  // covers VPN 240..255 (Stack)`,
          output: `Allocated table memory: 3 pages instead of 16 (and 1,000x better on 64-bit!)`,
          breakdown: [t("বোনাস: এখন আর ৪ MB একটানা ফিজিক্যাল RAM খোঁজার দরকার নেই—প্রতিটি টেবিল-পেজ আলাদা আলাদা যেকোনো ফ্রি ফ্রেমে বসতে পারে!", "Every tree node is exactly one page, eliminating contiguous allocation headaches.")],
        },
        {
          stepTitle: t("ধাপ ৩: ২ স্তরও যথেষ্ট না হলে (৩ বা ৪ স্তর)", "Step 3: Splitting the Page Directory Itself (>2 Levels)"),
          explain: t("Page Directory নিজেই যদি ১ পেজের বড় হয়ে যায়, তবে তাকেও পেজ-সাইজে ভেঙে উপরে আরেকটি ডিরেক্টরি (`PD0 -> PD1 -> PT`) বসাও (Ch. 20.3, p. 11)! এভাবেই x86-64 ৪ স্তর (এবং ৫-স্তর `LA57`!) পায়।", "Whenever the top directory outgrows one page, split it and wrap another directory above it—the exact rule behind 4-level and 5-level x86-64 paging."),
          lang: "c",
          code: `// 30-bit VA, 512B page (9b offset), 4B PTE -> 128 PTEs/page = 7 bits/level
// [PD0: 7b][PD1: 7b][PT: 7b][offset: 9b]  -> 7+7+7+9 = 30 bits!`,
          output: `Each level fits cleanly inside one 512-byte page`,
          breakdown: [t("প্রতিটি অতিরিক্ত স্তর TLB Miss-এ ঠিক ১টি অতিরিক্ত মেমোরি রিড যোগ করে।", "Each added level adds one dependent DRAM reference on every cold TLB miss.")],
        },
        {
          stepTitle: t("ধাপ ৪: Context Switch-এ ASID ও Global (`G`) বিট", "Step 4: Preserving Warm TLBs With ASID & Global Bits"),
          explain: t("MIPS R4000-এ `VPN(19b) | G(1b) | ASID(8b) | PFN(24b) | C(3b) | D | V` (Ch. 19.7, p. 11)। ২৫৬টির বেশি প্রসেস চললে ASID র‍্যাপ-অ্যারাউন্ড হলে OS-কে তখন TLB ফ্লাশ করতে হয়।", "Tagging entries with an 8-bit ASID lets 256 address spaces share the TLB; `G=1` ignores the ASID for universally shared kernel/library mappings."),
          lang: "c",
          code: `// TLB match rule:
// hit = entry.valid && entry.vpn == vpn && (entry.global || entry.asid == cur_asid);`,
          output: `Process A (ASID=1) and B (ASID=2) coexist peacefully in TLB!`,
          breakdown: [t("এভাবে ঘন ঘন context switch-এও TLB hit rate অনেক উঁচু থাকে।", "Eliminating full flushes dramatically reduces cold-miss spikes after context switches.")],
        },
      ],
      symbolWarning: {
        title: t("সতর্কতা: পেজ-টেবিল ডিজাইনের ৪টি বিভ্রান্তিকর দিক", "Watch Out: Four Subtle Page-Table Gotchas"),
        items: [
          { symbol: "PTE Valid vs TLB Valid", context: t("ভিন্ন অর্থ!", "Different semantics"), meaning: t("PTE `valid=0` মানে অবৈধ ঠিকানা (ক্র্যাশ); TLB `valid=0` মানে ক্যাশ স্লট খালি (নিরাপদ মিস)।", "Invalid PTE traps as segfault; invalid TLB simply triggers a page-table walk.") },
          { symbol: "Present (P) on x86", context: t("Valid + Present একত্রে", "Combined flag"), meaning: t("x86-এ আলাদা Valid বিট নেই—শুধু `P=0` হলে পেজ ডিস্কে সোয়াপড অথবা অবৈধ; OS নিজে সফটওয়্যার স্ট্রাকচার দেখে পার্থক্য করে (Ch. 18.3, p. 7)!", "On x86, `P=0` covers both unallocated and swapped-out pages; the OS VMA tree disambiguates.") },
          { symbol: "TLB Miss Cost", context: t("Culler's Law (Ch. 19.7, p. 12)", "'RAM isn't always RAM'"), meaning: t("TLB কভারেজের বাইরে এলোমেলো এক্সেস করলে প্রতিটা 'RAM রিড' আসলে ৪+১ = ৫টি মেমোরি এক্সেসে পরিণত হয়!", "Random access past TLB reach turns one logical load into 4+1 physical DRAM hits.") },
          { symbol: "ASID Exhaustion", context: t("৮-বিট সীমা (`256`)", "Wrap-around"), meaning: t("ASID মাত্র ৮-বিট হলে ২৫৬টির বেশি প্রসেস এলে OS-কে জেনারেশন নম্বর বদলে TLB ফ্লাশ করতে হয়।", "When active processes exceed ASID space, the OS flushes and recycles IDs safely.") },
        ],
      },
      traps: [
        {
          title: t("Trap 1 (C): PDE শূন্য থাকা সত্ত্বেও `PTIndex` ডিরেফারেন্স!", "Trap 1 (C): Dereferencing a Missing Leaf Table Without Checking `PDE.valid`"),
          severity: "crash",
          lang: "c",
          incorrectCode: `PTE walk_buggy(PDE *dir, uint32_t vpn) {
    PDE pde = dir[vpn >> 4];
    // BUG: skipped if (!pde.valid) check!
    return get_frame(pde.pfn)[vpn & 0xF];
}`,
          errorOutput: `(Garbage frame 0 access -> kernel panic or silent arbitrary memory read!)`,
          correctCode: `int walk_safe(PDE *dir, uint32_t vpn, PTE *out) {
    PDE pde = dir[vpn >> 4];
    if (!pde.valid) return -1; // stop immediately at level 1!
    *out = get_frame(pde.pfn)[vpn & 0xF];
    return out->valid ? 0 : -1;
}`,
          explanation: t("`PDE.valid == 0` হলে `pde.pfn` অসংজ্ঞায়িত (undefined)—অবিলম্বে রিটার্ন করে fault রেইজ করতে হবে (OSTEP Ch. 20.3, Fig. 20.6, p. 12)।", "Always check `valid` at *every* tree level before shifting/dereferencing the next frame number."),
        },
        {
          title: t("Trap 2 (C): `PDE.pfn` কে শিফট না করে `PTIndex` যোগ করা!", "Trap 2 (C): Forgetting to Shift `PDE.PFN` Left Before Adding Byte Offset"),
          severity: "crash",
          lang: "c",
          incorrectCode: `uint32_t pte_addr = pde.pfn + (pt_index * sizeof(PTE)); // WRONG units!`,
          errorOutput: `(Address calculation bug: treats frame number 101 as byte address 101 instead of 101 * page_size!)`,
          correctCode: `uint32_t pte_addr = (pde.pfn << PAGE_SHIFT) + (pt_index * sizeof(PTE));`,
          explanation: t("PFN হলো *ফ্রেম নম্বর*, বাইট ঠিকানা নয়! যোগ করার আগে অবশ্যই `PAGE_SHIFT` (`12` for 4 KB, `6` for 64B) বিট বামে শিফট করতে হবে।", "Always convert a PFN into a physical byte address via `<< PAGE_SHIFT` before adding the entry offset."),
        },
        {
          title: t("Trap 3 (C): Context Switch-এ ASID ছাড়া TLB ফ্লাশ না করা → ডেটা লিক!", "Trap 3 (C): Sharing Un-Tagged TLB Entries Across Two Processes"),
          severity: "security",
          lang: "c",
          incorrectCode: `// Process 2 runs with Process 1's cached VPN 10 -> PFN 100 still in TLB!
switch_cr3_without_flush_or_asid(p2_dir);`,
          errorOutput: `(Critical isolation breach: Process 2 silently reads/writes Process 1's private RAM!)`,
          correctCode: `// Either flush TLB on CR3 swap OR tag every entry with the process ASID/PCID:
switch_cr3_with_pcid(p2_dir, p2_asid);`,
          explanation: t("OSTEP Ch. 19.5 (p. 9): প্রসেস A ও B দুজনেই `VPN 10` ব্যবহার করে; ASID বা ফ্লাশ ছাড়া প্রসেস আইসোলেশন সম্পূর্ণ ভেঙে পড়ে!", "Without flushing or ASID/PCID tagging, cross-process memory isolation collapses immediately."),
        },
      ],
      advancedDive: {
        heading: t("Software-Managed বনাম Hardware-Managed TLB ও Page-Table Walk ক্যাশ", "Hardware vs Software TLBs & Modern Page-Walk Caches"),
        intro: t("আসল চিপগুলো (x86-64/ARM64) কীভাবে ৪-লেভেল ওয়াকের ৪× মেমোরি খরচ কমিয়ে রাখে?", "How do real x86-64/ARM64 cores hide the latency of 4- and 5-level walks?"),
        blocks: [
          {
            title: t("১. Hardware-Managed (x86) বনাম Software-Managed TLB (MIPS)", "1. Hardware vs Software-Managed TLBs"),
            body: t("x86-এ TLB Miss হলে CPU নিজেই `CR3` থেকে পেজ টেবিল ওয়াক করে TLB ভরে দেয় (হার্ডওয়্যার ফরম্যাট নির্দিষ্ট)। কিন্তু MIPS R4000-এ (Ch. 19.3, pp. 7–8) মিস হলে OS ট্র্যাপ হ্যান্ডলার (`TLBWI`/`TLBWR`) চলে—OS যেকোনো পেজ-টেবিল ডেটা স্ট্রাকচার বেছে নিতে পারে!", "Hardware walkers (x86) run fast without OS traps but lock the table format; software-managed TLBs (MIPS) trap to the OS, enabling arbitrary table data structures."),
          },
          {
            title: t("২. Wired Entries ও Page-Structure Caches", "2. Wired TLB Slots & Intermediate Walk Caches"),
            body: t("MIPS-এ OS-এর ক্রিটিক্যাল ট্র্যাপ হ্যান্ডলার কোডের জন্য কিছু TLB স্লট **wired** (লকড) রাখা হয় যাতে TLB মিস হ্যান্ডলার নিজেই আবার TLB মিসে না পড়ে (Ch. 19.7, p. 12)! আর আধুনিক Intel/AMD চিপগুলো উপরের PDE স্তরগুলোও ছোট **paging-structure cache**-এ রাখে যাতে সাধারণ মিসে ৪টির বদলে কেবল ১টি রিডই লাগে।", "Wired slots prevent recursive faults in OS trap handlers, while modern CPUs cache upper PML4/PDPT/PD nodes so cold TLB misses rarely hit DRAM four full times."),
          },
        ],
        checklist: [
          t("যেকোনো মাল্টি-লেভেল পেজ টেবিল অঙ্কে আগে `entries_per_page = page_size / pte_size` বের করো।", "Always start multi-level math with `entries_per_page = page_size / entry_size` -> bits per level = `log2`."),
          t("অবশিষ্ট `VPN` বিট শেষ না হওয়া পর্যন্ত উপরের দিকে নতুন ডিরেক্টরি স্তর যোগ করো।", "Add directory levels until the top-level root table fits inside a single page."),
          t("বড় কাজের সেটে (`> TLB reach`) পারফরম্যান্স পড়লে Huge Page (2 MB) বা ফ্ল্যাট অ্যারে বিবেচনা করো।", "Suspect TLB misses (Culler's Law) whenever random access over huge working sets slows down."),
          t("`valid` চেক প্রতিটি স্তরে করো এবং `PFN` শিফট (`<< PAGE_SHIFT`) করতে ভুলো না।", "Check `valid` at every walk level and always shift `PFN` before adding offsets."),
        ],
      },
      practicePrompt: {
        title: t("মিনি চ্যালেঞ্জ: পেজ-টেবিল লেভেল ও সাইজ ক্যালকুলেটর", "Mini Challenge: Multi-Level Page Table Bit Splitter"),
        prompt: t(
          "C-তে `void count_levels(int va_bits, int page_bytes, int pte_bytes)` লেখো যা প্রতি পেজে কয়টি এন্ট্রি ধরে, প্রতি লেভেলে কত বিট লাগে এবং মোট কত স্তরের Page Table লাগবে তা হিসাব করে প্রিন্ট করবে।",
          "Write `count_levels(int va_bits, int page_bytes, int pte_bytes)` in C to compute offset bits, bits per level, total VPN bits, and required tree depth so every node fits in one page.",
        ),
        hint: t("একটি ছোট `ilog2(x)` হেল্পার লেখো; `levels = (vpn_bits + bpl - 1) / bpl;` (ceiling division) করলেই ঠিক স্তর সংখ্যা বের হয়!", "Write a tiny `ilog2` helper, then compute ceiling division `(vpn_bits + bits_per_level - 1) / bits_per_level`."),
        lang: "c",
        sampleSolution: `#include <stdio.h>

static int ilog2_int(int x) {
    int k = 0;
    while ((1 << k) < x) k++;
    return k;
}

void count_levels(int va_bits, int page_bytes, int pte_bytes) {
    int off_bits = ilog2_int(page_bytes);
    int vpn_bits = va_bits - off_bits;
    int entries  = page_bytes / pte_bytes;
    int bpl      = ilog2_int(entries);
    int levels   = (vpn_bits + bpl - 1) / bpl;
    printf("VA=%db page=%dB pte=%dB -> off=%db, vpn=%db, %db/level, levels=%d\\n",
           va_bits, page_bytes, pte_bytes, off_bits, vpn_bits, bpl, levels);
}

int main(void) {
    count_levels(30, 512, 4);   // 3 levels (7+7+7 + 9)
    count_levels(48, 4096, 8);  // 4 levels (9+9+9+9 + 12)
    return 0;
}`,
      },
      nextBridge: {
        text: t(
          "এখন তুমি জানো কীভাবে ছোট ও দ্রুত Multi-Level Page Table + TLB দিয়ে RAM সাজানো হয়। কিন্তু সব প্রোগ্রামের মেমোরি চাহিদা যদি আসল **ফিজিক্যাল RAM-এর চেয়েও বড়** হয়ে যায়? তখনই শুরু হয় **Swap Space, Page Replacement (LRU/Clock), Belady's Anomaly এবং Thrashing!**",
          "Now you know how page tables stay small and TLBs stay fast. Next question: what happens when all running programs demand *more* memory than physical RAM? Enter **Swap Space, Page Replacement (LRU/Clock), Belady's Anomaly & Thrashing!**",
        ),
        nextSlug: "ostep-swapping-page-replacement",
        nextTitle: t("Swapping ও Page Replacement Policies", "Swapping & Page Replacement Policies"),
      },
    },
  },

  // =========================================================================
  // LESSON 202: Swapping & Page Replacement Policies (OSTEP Ch. 21-22)
  // =========================================================================
  {
    slug: "ostep-swapping-page-replacement",
    stageId: 2,
    order: 202,
    osCurriculumTier: 2,
    codeMode: "tri-lang",
    title: t(
      "Swapping, Page Replacement (OPT/LRU/Clock), Belady's Anomaly ও Thrashing",
      "Swapping, Page Replacement (OPT/LRU/Clock), Belady's Anomaly & Thrashing",
    ),
    shortTitle: t("Page Replacement & Swap", "Page Replacement & Swap"),
    summary: t(
      "ফিজিক্যাল RAM ভরে গেলে OS কীভাবে ডিস্কের Swap Space ব্যবহার করে? `Present` বিট, Page Fault হ্যান্ডলার, Swap Daemon-এর High/Low Watermark, `AMAT` গণিত, OPT/FIFO/Random/LRU/Clock (dirty bit সহ), Belady's Anomaly এবং Thrashing সামলানোর কৌশল।",
      "When physical RAM fills up, how does the OS spill pages to swap space? Master the `Present` bit, page-fault handler, swap daemon high/low watermarks, `AMAT`, OPT/FIFO/Random/LRU/Clock (with dirty bit), Belady's Anomaly, and thrashing mitigation.",
    ),
    readMinutes: 24,
    difficulty: "Intermediate",
    prerequisites: ["ostep-multilevel-page-tables"],
    whyItMatters: t(
      "একটি মাত্র ১০% পেজ মিস (`TD = 10 ms` ডিস্ক!) কীভাবে ১০০ ন্যানোসেকেন্ডের RAM-কে ১০,০০০× ধীর করে `1 ms`-এ নামিয়ে আনে—`AMAT` সূত্রটা না দেখলে বিশ্বাস করা কঠিন! আবার ডাটাবেস বা Redis বাফার-পুল ডিজাইনেও ঠিক এই একই LRU, Clock, Dirty-bit এবং Sequential-Scan ক্ল্যাশ ঘটে।",
      "A 10% miss rate to a 10 ms disk turns 100 ns RAM into ~1 ms average latency—10,000× slower! The exact same replacement policies (LRU, Clock, dirty eviction, scan resistance) govern database buffer pools, Redis eviction, and OS page caches.",
    ),
    mentalModel: {
      heading: t(
        "RAM হলো তোমার ছোট পড়ার টেবিল, আর SSD/ডিস্ক হলো দূরের বিশাল স্টোররুম",
        "RAM Is Your Small Desk; Swap Space Is the Distant Warehouse",
      ),
      paragraphs: [
        t(
          "টেবিলে (ফিজিক্যাল RAM) সব বই ধরবে না—তাই OS টেবিলকে দেখে দূরের গুদামের (Swap Space) একটি **Cache** হিসেবে! টেবিলে না থাকা বই (`Present = 0`) খুঁজলেই **Page Fault** হয়: OS প্রসেসটিকে `BLOCKED` করে গুদাম থেকে পেজটি আনতে পাঠায়, অন্য রেডি প্রসেসকে CPU দেয়, আর কাজ শেষে `Present = 1` করে ইনস্ট্রাকশনটা আবার চালায় (OSTEP Ch. 21.3, pp. 4–5)।",
          "Because every running process won't fit on your desk (DRAM), the OS treats RAM as a **cache** for disk/swap. Accessing a page with `Present = 0` traps a **page fault**: the OS blocks the caller during disk I/O, overlaps CPU work with other processes, updates the PTE, and retries the instruction.",
        ),
        t(
          "টেবিল ভরে যাওয়া পর্যন্ত OS অপেক্ষা করে না! ব্যাকগ্রাউন্ডে একটি **Swap Daemon (`swapd`)** থাকে: ফাঁকা পেজ **Low Watermark (LW)**-এর নিচে নামলেই সে ঘুম ভেঙে **High Watermark (HW)** পর্যন্ত পেজ সরিয়ে (cluster করে একসাথে রাইট দিয়ে!) তারপর আবার ঘুমিয়ে পড়ে (Ch. 21.6, pp. 7–8)।",
          "Real OSes don't wait until 0 free frames remain. A background **swap daemon** wakes whenever free pages dip below the **low watermark (LW)** and evicts (clustering writes!) until free space climbs back to the **high watermark (HW)** (Ch. 21.6, pp. 7–8).",
        ),
        t(
          "এখন বড় প্রশ্ন: **কোন পেজটা বের করে দেবে?** `OPT` (ভবিষ্যৎ দেখে সবচেয়ে দেরিতে লাগবে এমন পেজ) হলো তাত্ত্বিক সোনার স্কেল, কিন্তু অবাস্তব। `FIFO` সরল হলেও অদ্ভুত **Belady's Anomaly** দেখায় (ফ্রেম `3 -> 4` বাড়ালে ফল্ট কমে না গিয়ে `9 -> 10` হয়ে যায়!)। `LRU` দারুণ হলেও প্রতিটি মেমোরি এক্সেসে লিস্ট আপডেট করা ব্যয়বহুল—তাই আসল OS ব্যবহার করে **Clock (Second-Chance)** অ্যালগরিদম: একটি `R` (use/reference) বিট ও `D` (dirty) বিট দেখে পরিষ্কার (`clean`) ও অব্যবহৃত পেজকে আগে সরিয়ে দেয়!",
          "Which page gets evicted? **OPT** peeks into the future as our theoretical benchmark. **FIFO** is simple yet suffers **Belady's Anomaly** (`3 -> 4` frames raises faults from `9` to `10`!). **LRU** loves 80-20 locality but costs too much to maintain strictly per instruction—so real OSes approximate it with **Clock (Second-Chance)** using hardware **use (`R`)** and **dirty (`D`)** bits to favor clean, unused victims.",
        ),
      ],
      analogy: {
        bn: "একজন দারোয়ান (Clock hand) গোল টেবিলের প্রতিটি বইয়ের ওপর দিয়ে ঘোরে: বইটা সম্প্রতি পড়া হলে (`R=1`) একটা 'দ্বিতীয় সুযোগ' দিয়ে `R=0` করে এগোয়; পরের চক্রেও না ছুঁলে (`R=0`) ওটাকেই গুদামে পাঠিয়ে দেয়—তাও যদি বইতে পেনসিলে নতুন নোট (`Dirty=1`) না থাকে তবে তা আরও দ্রুত!",
        en: "The Clock hand walks a circular shelf of pages: if a page was used recently (`R=1`), it gets a second chance (`R=0`); if still untouched (`R=0`) on the return sweep—especially if clean (`D=0`)—out it goes!",
      },
    },
    predictPuzzle: {
      prompt: t(
        "Belady-র বিখ্যাত রেফারেন্স স্ট্রিম `[1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5]` (OSTEP Ch. 22.3, p. 5) FIFO-তে `3`টি ফ্রেমে চালালে `9`টি Page Fault হয়। ফ্রেম সংখ্যা বাড়িয়ে **`4`** করলে FIFO-তে কয়টি Page Fault হবে—কম নাকি বেশি?",
        "On Belady's stream `[1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5]`, FIFO suffers `9` page faults with `3` frames. What happens when you give FIFO **`4`** frames?",
      ),
      answer: t(
        "**বেশি — `10`টি Page Fault!** কারণ `4` ফ্রেমে `5` আসার পর `[2,3,4,5]` হয়ে `1` বেরিয়ে যায়, ফলে পরের `1, 2, 3, 4, 5` সবকটিই একটার পর একটা মিস হয়! `LRU`-তে এটা কখনো হয় না (`10 -> 8`)।",
        "**More — `10` page faults!** With 4 frames, loading `5` evicts `1`, triggering a chain reaction of misses on `1, 2, 3, 4, 5`. LRU avoids this anomaly (`10 -> 8` faults)!",
      ),
    },
    visualizerId: "page-replacement",
    visualizerIntro: t(
      "নিচের সিমুলেটরে **Belady's Anomaly** প্রিসেট লোড করে `FIFO`-কে `3` থেকে `4` ফ্রেমে বাড়াও—নিজের চোখে `9 -> 10` ফল্ট দেখো! তারপর `LRU`, `OPT`, ও `Clock (R=1/0)` তুলনা করো।",
      "Select the **Belady's Anomaly** preset below, bump FIFO from `3` to `4` frames to witness faults jump `9 -> 10`, and compare against `LRU`, `OPT`, and `Clock`!",
    ),
    codeExample: {
      title: t("FIFO (Belady), LRU ও Clock সিমুলেটর (C, Rust, C#)", "Page Replacement Simulator: FIFO, LRU & Clock (C, Rust, C#)"),
      description: t(
        "ঠিক একই Belady স্ট্রিম `[1,2,3,4,1,2,5,1,2,3,4,5]`-এর ওপর তিন ভাষাতেই Page Fault সংখ্যা যাচাই করো।",
        "Verify Belady's Anomaly (`FIFO 3->9, 4->10`), LRU (`10->8`), and Clock second-chance across C, Rust, and C#.",
      ),
      c: {
        code: `#include <stdio.h>

static int sim_fifo(const int *refs, int n, int cap) {
    int f[8], sz = 0, head = 0, faults = 0;
    for (int i = 0; i < n; i++) {
        int hit = 0;
        for (int j = 0; j < sz; j++) if (f[j] == refs[i]) { hit = 1; break; }
        if (hit) continue;
        faults++;
        if (sz < cap) f[sz++] = refs[i];
        else { f[head] = refs[i]; head = (head + 1) % cap; }
    }
    return faults;
}

static int sim_clock(const int *refs, int n, int cap) {
    int f[8], used[8] = {0}, sz = 0, hand = 0, faults = 0;
    for (int i = 0; i < n; i++) {
        int hit = 0;
        for (int j = 0; j < sz; j++) {
            if (f[j] == refs[i]) { used[j] = 1; hit = 1; break; }
        }
        if (hit) continue;
        faults++;
        if (sz < cap) { f[sz] = refs[i]; used[sz] = 1; sz++; }
        else {
            while (used[hand]) { used[hand] = 0; hand = (hand + 1) % cap; }
            f[hand] = refs[i];
            used[hand] = 1;
            hand = (hand + 1) % cap;
        }
    }
    return faults;
}

int main(void) {
    int refs[] = {1,2,3,4,1,2,5,1,2,3,4,5};
    int n = (int)(sizeof(refs) / sizeof(refs[0]));
    for (int cap = 3; cap <= 4; cap++) {
        printf("frames=%d -> FIFO=%d faults, Clock=%d faults\\n",
               cap, sim_fifo(refs, n, cap), sim_clock(refs, n, cap));
    }
    return 0;
}`,
        note: {
          bn: "`frames=3 -> FIFO=9`, কিন্তু `frames=4 -> FIFO=10`! অথচ Clock দ্বিতীয় সুযোগ দিয়ে ফ্রেম বাড়ালে সাধারণত উন্নতি দেখায়।",
          en: "Prints `frames=3 -> FIFO=9` and `frames=4 -> FIFO=10`—reproducing Belady's Anomaly in 40 lines of C.",
        },
        runCmd: "gcc -O2 -Wall page_repl.c -o page_repl && ./page_repl",
      },
      rust: {
        code: `use std::collections::VecDeque;

fn sim_lru(refs: &[i32], cap: usize) -> usize {
    let mut order: VecDeque<i32> = VecDeque::with_capacity(cap);
    let mut faults = 0;
    for &p in refs {
        if let Some(pos) = order.iter().position(|&x| x == p) {
            order.remove(pos);
            order.push_back(p); // move to MRU back
        } else {
            faults += 1;
            if order.len() == cap {
                order.pop_front(); // evict LRU front
            }
            order.push_back(p);
        }
    }
    faults
}

fn main() {
    let refs = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5];
    println!("LRU frames=3 -> {} faults", sim_lru(&refs, 3));
    println!("LRU frames=4 -> {} faults", sim_lru(&refs, 4));
}`,
        note: {
          bn: "LRU `stack property` মেনে চলে বলে ফ্রেম বাড়ালে কখনোই ফল্ট বাড়ে না (`10 -> 8`)—প্রোডাকশনে O(1) LRU-র জন্য `HashMap + doubly-linked list` লাগে।",
          en: "LRU satisfies the stack property, strictly dropping from `10` to `8` faults when frames grow `3 -> 4`.",
        },
        runCmd: "rustc -O page_repl.rs -o page_repl && ./page_repl",
      },
      csharp: {
        code: `using System;
using System.Collections.Generic;

static int SimOpt(int[] refs, int cap)
{
    var mem = new List<int>(cap);
    int faults = 0;
    for (int i = 0; i < refs.Length; i++)
    {
        if (mem.Contains(refs[i])) continue;
        faults++;
        if (mem.Count < cap) { mem.Add(refs[i]); continue; }

        int victim = 0, farthest = -1;
        for (int m = 0; m < mem.Count; m++)
        {
            int next = Array.IndexOf(refs, mem[m], i + 1);
            if (next == -1) { victim = m; break; }
            if (next > farthest) { farthest = next; victim = m; }
        }
        mem[victim] = refs[i];
    }
    return faults;
}

int[] refs = { 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5 };
Console.WriteLine($"OPT frames=3 -> {SimOpt(refs, 3)} faults");
Console.WriteLine($"OPT frames=4 -> {SimOpt(refs, 4)} faults");`,
        note: {
          bn: "OPT (`Belady's MIN`) ভবিষ্যতের `Array.IndexOf` দেখে সবচেয়ে দেরিতে ব্যবহৃত পেজটি বের করে (`7 -> 6` ফল্ট)—যা আমাদের অ্যালগরিদমের নিচের সীমা!",
          en: "OPT establishes the theoretical floor (`7` faults at 3 frames, `6` at 4 frames) to grade real policies against.",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: t("AMAT গণিত (Miss-Rate ধ্বংসাত্মক!)", "AMAT Shows Why Miss Rate Dominates"),
        detail: t("`AMAT = TM + (P_miss · TD)`। `TM=100ns`, `TD=10ms` হলে `10%` মিসে `AMAT = 1 ms`; `0.1%` মিসেও `10.1 µs` (১০০× ধীর!) — Ch. 22.1, p. 2।", "Because disk latency dwarfs RAM by ~100,000×, even a 1% swap miss rate tanks application performance."),
      },
      {
        title: t("Three C's (Compulsory, Capacity, Conflict)", "Three C's of Cache Misses"),
        detail: t("OS পেজ ক্যাশ fully-associative হওয়ায় Conflict miss থাকে না—থাকে কেবল Compulsory (প্রথম এক্সেস) ও Capacity (ফ্রেম কম) মিস (Ch. 22.2, p. 4)।", "Because any page can occupy any physical frame, OS page caches avoid conflict misses entirely."),
      },
      {
        title: t("Looping-Sequential ক্ল্যাশ ও Clock/Dirty Bit", "Looping Scans Break LRU/FIFO + Dirty Bit"),
        detail: t("৫০ পেজের লুপে ৪৯ ফ্রেম দিলে LRU/FIFO-র hit rate **0%!** (Random তখন ভালো!)। আর Clock + Dirty bit অপরিবর্তিত (`clean`) পেজ আগে সরিয়ে ডিস্ক রাইট বাঁচায় (Ch. 22.6–22.9)।", "A 50-page loop over 49 frames yields 0% hits on LRU/FIFO; preferring clean (`D=0`) victims skips expensive disk writes."),
      },
      {
        title: t("Thrashing, Admission Control ও OOM Killer", "Thrashing, Admission Control & OOM Killer"),
        detail: t("সক্রিয় Working Set RAM-এ না ধরলে সিস্টেম ক্রমাগত সোয়াপ করতে থাকে (**Thrashing**)। সমাধান: admission control (কম প্রসেস চালানো) অথবা Linux-এর **OOM Killer** (Ch. 22.11, p. 14)।", "When working sets exceed DRAM, the machine spends all time paging. Mitigations include admission control or Linux's OOM killer."),
      },
    ],
    tradeoffs: [
      {
        label: t("FIFO", "FIFO"),
        c: t("সরল `O(1)` কিউ; Belady's Anomaly সম্ভব, হট পেজও বের করে দেয়", "Trivial `O(1)` queue; suffers Belady's Anomaly & ignores locality"),
        rust: t("`VecDeque` দিয়ে সহজ; প্রোডাকশন ক্যাশে খুব কম ব্যবহৃত", "Easy via `VecDeque`; rarely used for hot caches"),
        csharp: t("`Queue<T>` — কেবল সাধারণ রিং-বাফারে উপযুক্ত", "Fine for ring buffers, poor for general page caching"),
      },
      {
        label: t("LRU (Exact)", "LRU (Exact)"),
        c: t("80-20 ওয়ার্কলোডে সেরা; প্রতি রিডে লিস্ট আপডেট ব্যয়বহুল, ৫০/৪৯ লুপে ০%", "Great on 80-20 locality; high per-access cost; 0% on N+1 loops"),
        rust: t("`HashMap + doubly-linked list` (`lru` ক্রেট)", "Classic `HashMap` + doubly-linked list for `O(1)` ops"),
        csharp: t("`Dictionary` + `LinkedList` (+ লক/অথবা concurrent clock)", "Needs `Dictionary` + `LinkedList` (watch lock contention)"),
      },
      {
        label: t("Clock (Second-Chance)", "Clock (Second-Chance)"),
        c: t("১টি `R` বিট (+ `D` বিট) দিয়ে কম খরচে LRU-এর কাছাকাছি ফল; আসল OS-এ জনপ্রিয়", "Low-overhead LRU approximation using `R` and `D` bits"),
        rust: t("কম লকিংয়ে উচ্চ থ্রুপুট (SIEVE/CLOCK-Pro এর ভিত্তি)", "Foundation of fast concurrent caches (CLOCK-Pro/SIEVE)"),
        csharp: t("বড় ইন-মেমোরি ক্যাশে `LinkedList` পয়েন্টার চেজের চেয়ে সস্তা", "Cheaper under concurrency than strict LRU list shuffling"),
      },
    ],
    quiz: [
      {
        id: "os-swap-q1",
        question: t("`TM = 100 ns`, `TD = 10 ms` এবং পেজ মিস রেট `10%` (`P_miss = 0.10`) হলে `AMAT` কত (OSTEP Ch. 22.1, p. 2)?", "With `TM = 100 ns`, `TD = 10 ms`, and a `10%` miss rate (`P_miss = 0.10`), what is `AMAT` (OSTEP Ch. 22.1, p. 2)?"),
        options: [
          t("`100 ns`", "`100 ns`"),
          t("`~1.0001 ms` (`100 ns + 0.1 × 10 ms`)", "`~1.0001 ms` (`100 ns + 0.1 × 10 ms`)"),
          t("`10.1 µs`", "`10.1 µs`"),
          t("`100 ms`", "`100 ms`"),
        ],
        correctIndex: 1,
        explanation: t("মাত্র ১০% মিসে গড় মেমোরি সময় `100 ns` থেকে ১০,০০০× বেড়ে `~1 ms` হয়ে যায়! `0.1%` মিসে এটি `10.1 µs`-এ নামে।", "Even a 10% miss rate completely dominates `AMAT`, slowing memory access by ~10,000×!"),
      },
      {
        id: "os-swap-q2",
        question: t("OSTEP Ch. 22.3-এ Belady's Anomaly বলতে কী বোঝায়?", "What is Belady's Anomaly (OSTEP Ch. 22.3, p. 5)?"),
        options: [
          t("ক্যাশ বা ফিজিক্যাল ফ্রেম সংখ্যা বাড়ালেও FIFO-তে কখনো কখনো Page Fault কমে না গিয়ে উল্টো **বেড়ে যাওয়া** (`9 -> 10`)", "Increasing the number of frames under FIFO can unexpectedly **increase** page faults (`9 -> 10` on Belady's stream)"),
          t("LRU-তে ডিস্ক ক্র্যাশ করা", "LRU corrupting swap space"),
          t("Clock অ্যালগরিদম কখনো থামতে না পারা", "Clock never terminating"),
          t("OPT অ্যালগরিদম সবচেয়ে বেশি মিস দেওয়া", "OPT performing worse than FIFO"),
        ],
        correctIndex: 0,
        explanation: t("`[1,2,3,4,1,2,5,1,2,3,4,5]` স্ট্রিমে FIFO ৩ ফ্রেমে ৯টি আর ৪ ফ্রেমে ১০টি ফল্ট দেয়—কারণ FIFO stack property মানে না।", "FIFO lacks the stack property, so giving it more RAM can worsen hit rates on crafted streams."),
      },
      {
        id: "os-swap-q3",
        question: t("৫০টি পেজের ওপর `looping-sequential` (`0,1,...,49,0,1,...`) ওয়ার্কলোডে `49`টি ফ্রেম দিলে LRU এবং FIFO-র Hit Rate কত হবে?", "On a 50-page looping-sequential workload with a 49-frame cache, what hit rate do LRU and FIFO achieve (OSTEP Ch. 22.6, p. 10)?"),
        options: [
          t("`98%`", "`98%`"),
          t("`0%` — ঠিক পরের দরকার হওয়া সবচেয়ে পুরোনো পেজটিই বারবার বের করে দেয়!", "`0%` — they always evict the exact oldest page needed next!"),
          t("`50%`", "`50%`"),
          t("`80%`", "`80%`"),
        ],
        correctIndex: 1,
        explanation: t("এই worst-case ওয়ার্কলোডে `Random` বরং LRU ও FIFO-এর চেয়ে ভালো ফল দেয়!", "Interestingly, Random avoids this pathological 0% cliff completely (OSTEP Ch. 22.6, pp. 10–11)."),
      },
      {
        id: "os-swap-q4",
        question: t("Clock অ্যালগরিদমে **Dirty (Modify) বিট** বিবেচনা করা হয় কেন (OSTEP Ch. 22.9, p. 13)?", "Why do real Clock implementations prefer evicting **clean** pages over **dirty** pages (OSTEP Ch. 22.9, p. 13)?"),
        options: [
          t("Clean পেজ (`D=0`) বের করে দিতে ডিস্কে রাইট করতে হয় না (ফ্রি ইভিকশন!), কিন্তু Dirty পেজ (`D=1`) আগে ডিস্কে লিখে আসতে হয়", "Clean pages (`D=0`) can be discarded instantly with zero disk I/O, while dirty pages (`D=1`) must be written back first"),
          t("Dirty পেজ কখনো RAM-এ রাখা যায় না", "Dirty pages are illegal in RAM"),
          t("Clean পেজ সবসময় বড় সাইজের হয়", "Clean pages are twice as large"),
          t("শুধু সিকিউরিটির জন্য", "Purely for encryption"),
        ],
        correctIndex: 0,
        explanation: t("অপরিবর্তিত পেজ ডিস্কে হুবহু আগেই আছে—তাই তার ফ্রেম সাথে সাথেই অন্য কাজে লাগানো যায়!", "Evicting a clean page avoids an expensive synchronous disk write."),
      },
      {
        id: "os-swap-q5",
        question: t("OS-এর ব্যাকগ্রাউন্ড Swap Daemon (`swapd`) কখন কাজ শুরু করে এবং কখন থামে (OSTEP Ch. 21.6, p. 7)?", "When does the OS background swap daemon run and when does it go back to sleep (OSTEP Ch. 21.6, p. 7)?"),
        options: [
          t("ফ্রি পেজ **Low Watermark (LW)**-এর নিচে নামলে শুরু হয়, আর **High Watermark (HW)** পর্যন্ত ফ্রি হলে থামে", "It wakes when free frames drop below the **low watermark (LW)** and sleeps once free frames reach the **high watermark (HW)**"),
          t("সিস্টেমে ঠিক ১টি বাইট ফ্রি থাকলেই শুরু হয়", "Only when literally zero bytes remain"),
          t("প্রতি ১ ন্যানোসেকেন্ডে চলে", "Continuously every nanosecond"),
          t("শুধু শাটডাউনের সময় চলে", "Only at shutdown"),
        ],
        correctIndex: 0,
        explanation: t("একবারে একাধিক পেজ cluster করে রাইট করলে ডিস্ক I/O অনেক বেশি দক্ষ হয় এবং ফোরগ্রাউন্ড ফল্ট দ্রুত মেটে।", "Batching evictions between LW and HW enables clustered disk writes and keeps spare frames ready."),
      },
      {
        id: "os-swap-q6",
        question: t("সব সক্রিয় প্রসেসের Working Set মিলে ফিজিক্যাল RAM-এর চেয়ে বড় হলে সিস্টেম ক্রমাগত ডিস্কে পেজ আনা-নেওয়া করতে থাকে—একে কী বলে?", "What is the condition where processes' combined working sets exceed physical RAM, causing constant swapping and near-zero progress?"),
        options: [
          t("Thrashing (OSTEP Ch. 22.11, p. 14)", "Thrashing (OSTEP Ch. 22.11, p. 14)"),
          t("Convoy Effect", "Convoy Effect"),
          t("Coalescing", "Coalescing"),
          t("TLB Shootdown", "TLB Shootdown"),
        ],
        correctIndex: 0,
        explanation: t("Thrashing-এ CPU অলস থাকে আর ডিস্ক ১০০% ব্যস্ত থাকে; admission control বা Linux-এর OOM killer এটি থামায়।", "Mitigations include pausing a subset of processes (admission control) or killing a heavy consumer (OOM killer)."),
      },
    ],
    furtherReading: [
      {
        title: "Operating Systems: Three Easy Pieces (OSTEP)",
        author: "Arpaci-Dusseau",
        section: t(
          "Ch 21 — Beyond Physical Memory: Mechanisms (`21_vm-beyondphys.pdf`, pp. 1–11: Swap, Present bit, Page Fault, LW/HW Swap Daemon)",
          "Ch 21 — Beyond Physical Memory: Mechanisms (`21_vm-beyondphys.pdf`, pp. 1–11: Swap, Present bit, Page Fault, LW/HW Swap Daemon)",
        ),
        isFree: true,
        url: "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-beyondphys.pdf",
      },
      {
        title: "Operating Systems: Three Easy Pieces (OSTEP)",
        author: "Arpaci-Dusseau",
        section: t(
          "Ch 22 — Beyond Physical Memory: Policies (`22_vm-beyondphys-policy.pdf`, pp. 1–18: AMAT, OPT, FIFO/Belady, Random, LRU, Clock, Dirty bit, Thrashing)",
          "Ch 22 — Beyond Physical Memory: Policies (`22_vm-beyondphys-policy.pdf`, pp. 1–18: AMAT, OPT, FIFO/Belady, Random, LRU, Clock, Dirty bit, Thrashing)",
        ),
        isFree: true,
        url: "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-beyondphys-policy.pdf",
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে ৫টি Swapping ও Replacement শব্দ", "Five Core Swapping & Replacement Terms"),
        intro: t("পেজ রিপ্লেসমেন্ট বুঝতে এই ৫টি ধারণা সবচেয়ে জরুরি।", "Keep these five terms handy when comparing eviction policies."),
        terms: [
          { term: "Present Bit (P)", meaning: t("PTE-তে `1` মানে পেজ ফিজিক্যাল RAM-এ আছে; `0` মানে ডিস্ক/সোয়াপে আছে (অথবা অবৈধ)।", "`1` if resident in RAM; `0` if swapped to disk (or unallocated).") },
          { term: "AMAT", meaning: t("`TM + (P_miss · TD)` — গড় মেমোরি এক্সেস সময় যেখানে ডিস্কের `TD` সামান্য মিসেও আধিপত্য বিস্তার করে।", "Average Memory Access Time: `TM + (P_miss · TD)`.") },
          { term: "Belady's Anomaly", meaning: t("FIFO-র অদ্ভুত আচরণ যেখানে ফ্রেম সংখ্যা বাড়ালে ফল্ট উল্টো বেড়ে যেতে পারে।", "FIFO anomaly where extra memory frames raise page faults instead of lowering them.") },
          { term: "Reference (R) & Dirty (D) Bits", meaning: t("হার্ডওয়্যার `R` বিট সম্প্রতি পড়া হয়েছে কি না জানায়; `D` বিট পেজটি পরিবর্তিত হয়েছে কি না জানায়।", "Hardware bits tracking recent access (`R`) and modification (`D`) since load.") },
          { term: "Thrashing", meaning: t("RAM-এর চেয়ে Working Set বড় হলে অবিরাম পেজ সোয়াপিংয়ের ফলে সিস্টেম কার্যত থেমে যাওয়া।", "Severe paging spiral when active working sets exceed physical memory.") },
        ],
      },
      naiveExample: {
        heading: t("প্রথম চেষ্টা: FIFO-তে RAM বাড়ালেও গতি কমে গেল! (Belady's Anomaly)", "First Attempt: Adding More RAM Made FIFO *Slower*!"),
        intro: t("সাধারণ বুদ্ধি বলে বেশি RAM = কম পেজ ফল্ট। কিন্তু Belady (1969) প্রমাণ করেন FIFO-তে এটা সবসময় সত্য নয়!", "Intuition says more RAM always reduces page faults—Belady famously proved FIFO breaks that promise."),
        lang: "c",
        code: `// Belady's stream: 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5
// FIFO (3 frames): [1,2,3] -> [2,3,4] -> [3,4,1] -> [4,1,2] -> [1,2,5]
//                  H(1) H(2) -> [2,5,3] -> [5,3,4] -> H(5) => 9 FAULTS!
// FIFO (4 frames): [1,2,3,4] H(1) H(2) -> [2,3,4,5] -> [3,4,5,1]
//                  -> [4,5,1,2] -> [5,1,2,3] -> [1,2,3,4] -> [2,3,4,5] => 10 FAULTS!`,
        output: `3 frames: 9 faults (3 hits) | 4 frames: 10 faults (2 hits) — WORSE with more RAM!`,
        whyItFailed: [
          t("FIFO কেবল *কখন ঢুকেছিল* দেখে—`1` ও `2` যে বারবার ব্যবহৃত হচ্ছে তা পাত্তাই দেয় না!", "FIFO tracks arrival age, not usefulness—evicting actively needed page `1` just as it's about to be reused."),
          t("বিপরীতে **LRU** ও **OPT** 'stack property' মেনে চলে, তাই ফ্রেম বাড়ালে ফল্ট কখনোই বাড়তে পারে না।", "LRU and OPT satisfy the stack property, guaranteeing monotonic improvement as cache grows."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: Swap Space ও ডিস্ক ঠিকানা PTE-তে রাখা", "Step 1: Storing Swap Disk Addresses Inside PTEs"),
          explain: t("পেজ RAM-এ না থাকলে (`P=0`) হার্ডওয়্যার তার `PFN` পড়ে না—OS সেই খালি বিটগুলোকেই **swap slot offset** রাখার কাজে লাগায়! কোড পেজগুলোর জন্য আলাদা সোয়াপ লাগে না; সেগুলো সরাসরি মূল এক্সিকিউটেবল ফাইল থেকে পড়া যায় (Ch. 21.1, p. 2)।", "When `P=0`, the OS repurposes the PTE's PFN bits to record the swap-space slot. Read-only code pages don't even need swap space—they reload straight from the binary file on disk."),
          lang: "c",
          code: `// If PTE.present == 0 && vma_is_valid(vaddr):
//   frame = alloc_free_frame(); // or wake swapd if below LW
//   disk_read(PTE.swap_slot, frame);
//   PTE.pfn = frame; PTE.present = 1;
//   retry_instruction();`,
          output: `Fault resolved transparently; process resumes right at the faulting instruction`,
          breakdown: [t("ডিস্ক I/O চলাকালীন প্রসেস `BLOCKED` থাকে, তাই OS অন্য রেডি প্রসেস চালিয়ে সময় বাঁচায়।", "Process blocks during swap-in so other runnable tasks overlap with slow storage I/O.")],
        },
        {
          stepTitle: t("ধাপ ২: `AMAT` দিয়ে মিস-রেটের ভয়াবহ প্রভাব মাপা", "Step 2: Computing `AMAT` Sensitivity"),
          explain: t("ডিস্ক `10 ms` = `10,000,000 ns`! RAM `100 ns`-এর তুলনায় এটি ১ লাখ গুণ ধীর। তাই `99%` hit rate (`1%` miss)-ও গড় সময়কে `100 µs` (১,০০০× ধীর!) করে দেয়।", "Because disk latency is 100,000× slower than DRAM, even a 99% hit rate runs 1,000× slower than pure RAM."),
          lang: "c",
          code: `// TM = 100 ns, TD = 10,000,000 ns (10 ms)
// 10% miss  -> 100 + 0.10  * 10,000,000 = 1,000,100 ns (~1.0 ms)
// 0.1% miss -> 100 + 0.001 * 10,000,000 =    10,100 ns (~10.1 us)`,
          output: `Reducing miss rate from 10% -> 0.1% yields ~100x faster AMAT!`,
          breakdown: [t("SSD (microseconds) অনেক দ্রুত হলেও DRAM-এর চেয়ে এখনো শত-হাজার গুণ ধীর, তাই পেজ মিস এড়ানোই মূল কথা।", "Even fast NVMe SSDs sit orders of magnitude behind DRAM—hit rate remains king.")],
        },
        {
          stepTitle: t("ধাপ ৩: 80-20 বনাম Looping-Sequential ওয়ার্কলোড", "Step 3: 80-20 Locality vs Looping-Sequential Cliff"),
          explain: t("৮০% এক্সেস ২০% পেজে পড়লে LRU দারুণ জেতে। কিন্তু ডাটাবেস ফুল-টেবিল স্ক্যানের মতো ৫০-পেজের লুপে ৪৯ ফ্রেম দিলে LRU প্রতিবার ০% হিট দেয় (Ch. 22.6, pp. 9–11)!", "LRU shines on 80-20 skewed workloads, yet collapses to 0% hits on looping scans just 1 page larger than memory."),
          lang: "c",
          code: `// Database full-table scan (50 pages) in 49-frame buffer:
// LRU/FIFO: 0% hit rate (always evicts the page needed next!)
// Random:   non-zero hit rate — immune to cyclic worst-cases!`,
          output: `Real DBs use scan-resistant variants (2Q, LRU-K, Clock-Sweep)`,
          breakdown: [t("এই কারণেই PostgreSQL/MySQL খাঁটি LRU নয়, বরং scan-resistant Clock-Sweep বা midpoint-insertion LRU ব্যবহার করে।", "Production databases guard against sequential scans polluting hot cached pages.")],
        },
        {
          stepTitle: t("ধাপ ৪: Clock Second-Chance + Dirty Bit অগ্রাধিকার", "Step 4: Two-Pass Clock Favoring Clean Victims"),
          explain: t("প্রথম ঘুরে `(R=0, D=0)` পরিষ্কার অব্যবহৃত পেজ খোঁজো (ইভিকশন ফ্রি!)। না পেলে `R=0` করে `(R=0, D=1)` পেজগুলোকে ডিস্কে লিখে সরাও।", "Sweeping for `(R=0, D=0)` first reclaims clean frames with zero disk writes before touching dirty pages."),
          lang: "c",
          code: `// Pass 1: find (R==0 && D==0) -> free eviction!
// Pass 2: clear R bits, find (R==0 && D==1) -> flush dirty page to swap/file.`,
          output: `Cuts unnecessary swap-out disk traffic significantly`,
          breakdown: [t("Linux-এও active/inactive দুটি লিস্ট দিয়ে ঠিক এই ধারণারই উন্নত সংস্করণ চলে।", "Linux's active/inactive LRU lists embody this exact approximation plus clean-page preference.")],
        },
      ],
      symbolWarning: {
        title: t("সতর্কতা: পেজ রিপ্লেসমেন্টের ৪টি ভুল ধারণা", "Watch Out: Four Common Replacement Myths"),
        items: [
          { symbol: "Conflict Miss (OS)", context: t("Three C's (Ch. 22.2, p. 4)", "Fully-associative page cache"), meaning: t("হার্ডওয়্যার L1 ক্যাশে Conflict miss হয়, কিন্তু OS পেজ ক্যাশ fully-associative বলে Conflict miss থাকে না।", "Any virtual page can map to any physical frame, eliminating conflict misses.") },
          { symbol: "Swap != Backup", context: t("কোড পেজ (`.text`)", "Executable backing"), meaning: t("read-only কোড পেজ সোয়াপ-আউট করতে ডিস্কে *লিখতে* হয় না—মুছে দিলেই চলে, পরে মূল ফাইল থেকে আনা যাবে!", "Unmodified file-backed pages drop for free and reload from their original file.") },
          { symbol: "Pure LRU Overhead", context: t("প্রতি মেমোরি লোডে!", "Hardware reality"), meaning: t("খাঁটি LRU চালাতে হলে প্রতি ইনস্ট্রাকশনে লিঙ্কড লিস্ট সরাতে হতো—বাস্তবে এটি অসম্ভব, তাই Clock বা approximate LRU লাগে।", "Updating exact LRU links on every memory load is prohibitively slow without hardware approximation.") },
          { symbol: "Thrashing != OOM", context: t("ডিস্ক ব্যস্ত বনাম RAM শেষ", "Latency spiral"), meaning: t("Thrashing-এ প্রসেস মরে না, শুধু অস্বাভাবিক ধীর হয়ে যায়; Linux-এর OOM killer অনেক দেরিতে হস্তক্ষেপ করে।", "Heavy swap activity cripples responsiveness long before the OOM killer triggers.") },
        ],
      },
      traps: [
        {
          title: t("Trap 1 (C): Clock হ্যান্ডে `used[hand] = 0` না করা → অসীম লুপ!", "Trap 1 (C): Forgetting to Clear the Reference Bit Inside Clock"),
          severity: "crash",
          lang: "c",
          incorrectCode: `while (used[hand]) {
    // BUG: never resets used[hand] to 0!
    hand = (hand + 1) % cap;
}`,
          errorOutput: `(Infinite loop hang the instant every frame has R == 1!)`,
          correctCode: `while (used[hand]) {
    used[hand] = 0; // grant second chance, then clear!
    hand = (hand + 1) % cap;
}`,
          explanation: t("`R` বিট `0` না করলে সব পেজেরই `R=1` থাকে বলে Clock হ্যান্ড অনন্তকাল ঘুরতে থাকবে।", "Clearing `used[hand]` guarantees termination in at most one full sweep."),
        },
        {
          title: t("Trap 2 (Rust): LRU হিটে পেজকে পেছনে (MRU) সরাতে ভুলে যাওয়া -> সেটা আসলে FIFO!", "Trap 2 (Rust): Leaving Hit Pages in Place Turns LRU Into FIFO"),
          severity: "perf",
          lang: "rust",
          incorrectCode: `if order.contains(&p) {
    // BUG: forgot to move 'p' to MRU back -> degrades into FIFO!
    continue;
}`,
          errorOutput: `(Silent policy bug: suffers Belady's Anomaly 9 -> 10 instead of LRU 10 -> 8!)`,
          correctCode: `if let Some(pos) = order.iter().position(|&x| x == p) {
    order.remove(pos);
    order.push_back(p); // refresh recency!
}`,
          explanation: t("FIFO আর LRU-র একমাত্র পার্থক্যই হলো hit হলে পেজটির অবস্থান MRU প্রান্তে রিফ্রেশ করা।", "Refreshing recency on hits is the sole difference between FIFO and true LRU."),
        },
        {
          title: t("Trap 3 (C#): `OPT`-এ ভবিষ্যতে আর না লাগা পেজ (`next == -1`) বাদ দেওয়া!", "Trap 3 (C#): Mishandling Never-Used-Again Pages in OPT"),
          severity: "perf",
          lang: "csharp",
          incorrectCode: `int next = Array.IndexOf(refs, mem[m], i + 1);
if (next > farthest) { farthest = next; victim = m; } // misses -1 (infinity)!`,
          errorOutput: `(Suboptimal eviction: keeps dead pages forever because -1 < farthest!)`,
          correctCode: `int next = Array.IndexOf(refs, mem[m], i + 1);
if (next == -1) { victim = m; break; } // infinite distance = ideal victim!
if (next > farthest) { farthest = next; victim = m; }`,
          explanation: t("যে পেজ ভবিষ্যতে আর কখনোই ব্যবহৃত হবে না (`next == -1`), তার দূরত্ব অসীম—তাকেই সাথে সাথে বের করে দেওয়া সবচেয়ে সেরা!", "Treat `next == -1` as `+infinity` and evict that dead page immediately."),
        },
      ],
      advancedDive: {
        heading: t("Demand Paging, Prefetching, Write Clustering ও Thrashing প্রতিরোধ", "Page Selection, Write Clustering & Real-World Swap Tuning"),
        intro: t("OSTEP Ch. 22.10–22.11 (p. 14) দেখায় যে VM শুধু 'কাকে বের করবে' না, 'কখন আনবে' ও 'কীভাবে লিখবে' তাও ঠিক করে।", "Beyond eviction, VM subsystems tune prefetching, grouped writes, and overload protection."),
        blocks: [
          {
            title: t("১. Demand Paging, Prefetching ও Write Clustering", "1. Demand Paging, Prefetching & Write Clustering"),
            body: t("প্রয়োজন না হলে পেজ না আনা (**demand paging**), `P` আনলে পাশের `P+1`-ও এনে রাখা (**prefetching**), এবং অনেকগুলো dirty পেজ একসাথে গুছিয়ে বড় রাইটে ডিস্কে লেখা (**clustering**) আধুনিক Linux/Windows-এর মূল শক্তি।", "Combining on-demand loads with sequential prefetching and batched dirty-page clustering drastically boosts storage throughput."),
          },
          {
            title: t("২. Admission Control বনাম Linux OOM Killer", "2. Admission Control vs OOM Killer"),
            body: t("প্রোডাকশন ডাটাবেস সার্ভারে হঠাৎ swap শুরু হলে `vm.swappiness` কমিয়ে রাখা বা cgroup/Kubernetes memory limit দিয়ে প্রসেসের Working Set RAM-এর ভেতরেই সীমাবদ্ধ রাখা হয়—যাতে Thrashing বা অপ্রত্যাশিত OOM kill (যেমন এক্স-সার্ভার বা প্রাইমারি DB মেরে ফেলা!) না ঘটে।", "In production, size container limits to keep active working sets inside DRAM and avoid both thrashing spirals and surprise OOM-killer terminations."),
          },
        ],
        checklist: [
          t("যেকোনো রিপ্লেসমেন্ট অ্যালগরিদম বিচার করার সময় `AMAT` ও `miss rate` মাপো।", "Evaluate caches with `AMAT`—remember storage penalties amplify tiny miss rates."),
          t("`FIFO` কখনো ব্যবহার কোরো না যেখানে Belady's Anomaly বা হট-পেজ লস ক্ষতিকর।", "Prefer Clock / LRU / scan-resistant variants over naive FIFO for real caches."),
          t("ডিস্ক বাফার-পুলে dirty পেজের চেয়ে clean পেজ আগে ইভিক্ট করার সুবিধা কাজে লাগাও।", "Account for writeback cost by preferring clean victims where feasible."),
          t("`vmstat 1` চালিয়ে `si`/`so` (swap in/out) নজর রাখো—অবিরাম `si/so > 0` মানেই Thrashing সতর্কবার্তা!", "Watch `si`/`so` in `vmstat 1`; sustained swap traffic signals imminent thrashing."),
        ],
      },
      practicePrompt: {
        title: t("মিনি চ্যালেঞ্জ: Dirty-Aware Enhanced Clock (2-bit)", "Mini Challenge: Dirty-Aware Clock Victim Picker"),
        prompt: t(
          "C-তে `pick_victim(int *ref, int *dirty, int n, int *hand)` লেখো যা প্রথমে `(ref==0 && dirty==0)` খুঁজবে; না পেলে `(ref==0 && dirty==1)` খুঁজতে খুঁজতে `ref` বিট ক্লিয়ার করে পরিষ্কার ভিকটিমকে অগ্রাধিকার দেবে।",
          "Write `pick_victim` in C implementing the classic two-class Clock scan that prefers `(R=0, D=0)` clean unused pages before falling back to `(R=0, D=1)` dirty pages while clearing `R` bits.",
        ),
        hint: t("সর্বোচ্চ ৪টি পাস-স্ক্যান চালাও: পাস ০/২-তে `(R==0 && D==0)`, পাস ১/৩-তে `(R==0 && D==1)` আর পাস ১-এ `ref[h]=0` করে দাও।", "Alternate scanning for clean `(0,0)` and dirty `(0,1)` while clearing `ref[h]` during the dirty pass so termination is guaranteed."),
        lang: "c",
        sampleSolution: `#include <stdio.h>

int pick_victim(int *ref, int *dirty, int n, int *hand) {
    for (int pass = 0; pass < 4; pass++) {
        for (int i = 0; i < n; i++) {
            int idx = (*hand + i) % n;
            if (pass % 2 == 0) {
                if (!ref[idx] && !dirty[idx]) { *hand = (idx + 1) % n; return idx; }
            } else {
                if (!ref[idx] && dirty[idx])  { *hand = (idx + 1) % n; return idx; }
                ref[idx] = 0;
            }
        }
    }
    return *hand;
}`,
      },
      nextBridge: {
        text: t(
          "এখন আমরা প্রতিটি তাত্ত্বিক টুকরো জানি: Multi-Level Tables, TLB/ASID, Swap, LRU/Clock, Dirty Bit ও Demand Paging। এবার দেখি **বাস্তব দুটি পূর্ণাঙ্গ OS — VAX/VMS ও আধুনিক Linux** — কীভাবে এই সবকিছু একত্রে জুড়ে দেয় এবং **Meltdown/KPTI, ASLR, NX বিট** দিয়ে রক্ষা করে!",
          "We now hold every building block—multi-level tables, TLBs, swap, Clock, dirty bits. Next, let's inspect how **two complete real-world OSes (VAX/VMS and Linux)** assemble them all together and defend against **buffer overflows, ROP, and Meltdown!**",
        ),
        nextSlug: "ostep-complete-vm-linux",
        nextTitle: t("Complete VM Systems: VAX/VMS & Linux", "Complete VM Systems: VAX/VMS & Linux"),
      },
    },
  },

  // =========================================================================
  // LESSON 203: Complete Virtual Memory Systems — VAX/VMS & Linux (OSTEP Ch. 23)
  // =========================================================================
  {
    slug: "ostep-complete-vm-linux",
    stageId: 2,
    order: 203,
    osCurriculumTier: 2,
    codeMode: "c-only",
    title: t(
      "বাস্তব VM সিস্টেম: VAX/VMS, Linux ৪-লেভেল, Huge Pages ও Meltdown/KPTI",
      "Complete VM Systems: VAX/VMS, Linux 4-Level, Huge Pages & Meltdown/KPTI",
    ),
    shortTitle: t("Complete VM & Linux", "Complete VM & Linux"),
    summary: t(
      "ক্লাসিক **VAX/VMS** (৫১২B পেজ, P0/P1/S হাইব্রিড, unmapped page zero, segmented FIFO, reference-bit emulation, demand zeroing, CoW `fork`) থেকে আধুনিক **Linux** (VMAs/`pmap`, ৪-লেভেল x86-64 `P1..P4`, ২ MB/১ GB Huge Pages, NX/XD, ROP, ASLR/KASLR ও Meltdown/Spectre-র বিপরীতে KPTI)।",
      "A real-world tour from classic **VAX/VMS** (512B pages, P0/P1/S hybrid, page zero null trap, segmented FIFO, demand zeroing, CoW) to modern **Linux** (`pmap`/VMAs, 4-level x86-64 `P1..P4`, 2 MB/1 GB huge pages, NX/XD, ROP, ASLR/KASLR, and Meltdown/KPTI isolation).",
    ),
    readMinutes: 25,
    difficulty: "Advanced",
    prerequisites: ["ostep-swapping-page-replacement"],
    whyItMatters: t(
      "তোমার প্রোগ্রাম `NULL` ডিরেফারেন্স করলে ঠিক কেন `SIGSEGV` হয়, `fork()` ১০ GB প্রসেসকেও কেন মিলিসেকেন্ডে ক্লোন করে, `pmap` আউটপুটে কী লুকানো থাকে, এবং কেন Meltdown/KPTI প্যাচের পর syscall-ভারী সার্ভিসগুলো হঠাৎ ধীর হয়ে গিয়েছিল—একটি লেসনেই পুরো বাস্তব ছবিটা মিলে যাবে!",
      "This capstone ties every VM concept to real systems: why `NULL` dereferences segfault, why `fork()` clones huge servers in milliseconds, how to read `pmap`, and why KPTI patches against Meltdown traded syscall latency for kernel isolation.",
    ),
    mentalModel: {
      heading: t(
        "VAX/VMS ছিল আজকের Windows/Linux-এর ৫০ বছর পুরোনো ডিএনএ!",
        "50-Year-Old VAX/VMS Invented Half the Tricks Inside Linux & Windows",
      ),
      paragraphs: [
        t(
          "১৯৭০-এর দশকে Dave Cutler (যিনি পরে Windows NT বানান!) **VAX/VMS** তৈরি করেন। এর পেজ সাইজ ছিল মাত্র `512` বাইট—তাই টেবিল বাঁচাতে এটি **P0 (code+heap↓), P1 (stack↑), S (OS kernel)** হাইব্রিড বিভাজন নেয়, **page 0 অবৈধ** রেখে `NULL` পয়েন্টার বাগ সাথে সাথে ধরে, আর হার্ডওয়্যারে `reference bit` না থাকায় সফটওয়্যার **Segmented FIFO (RSS + emulation)** দিয়ে রিপ্লেসমেন্ট চালায় (OSTEP Ch. 23.1, pp. 2–8)!",
          "Dave Cutler's **VAX/VMS** (late 1970s) dealt with tiny `512`-byte pages and missing hardware reference bits using **P0/P1/S segmented paging**, **unmapped page zero** to catch `NULL`, **segmented FIFO**, **demand zeroing**, and **copy-on-write (CoW)**—virtually all of which survive today.",
        ),
        t(
          "আধুনিক **Linux** (Ch. 23.2, pp. 8–17) একই আলস্য (`Be Lazy!`) দর্শনে চলে: `/dev/zero`-র মতো **demand zeroing**, `fork()`-এ **CoW**, `pmap`-এ দেখা যায় এমন `mmap`-ব্যাকড **VMAs**, ৪৮-বিট **৪-লেভেল পেজ টেবিল (`P1 -> P2 -> P3 -> P4 -> Offset`)**, এবং TLB বাঁচাতে **2 MB / 1 GB Huge Pages**।",
          "Modern **Linux** builds on that same laziness: demand-zero pages, CoW `fork()`, memory-mapped **VMAs** visible via `pmap`, **4-level x86-64 tables (`P1..P4` covering 48 bits)**, and **2 MB / 1 GB Huge Pages** to slash TLB miss cycles.",
        ),
        t(
          "কিন্তু আজকের Linux-এর সবচেয়ে বড় পার্থক্য হলো **সিকিউরিটি**: বাফার ওভারফ্লোয় স্ট্যাকে কোড ইনজেক্ট ঠেকাতে **NX/XD বিট**, ROP গ্যাজেট রুখতে **ASLR/KASLR**, এবং CPU-র **speculative execution** দিয়ে কার্নেল ডেটা লিক (**Meltdown**) আটকাতে প্রতিটি ইউজার প্রসেসের পেজ টেবিল থেকে কার্নেল ম্যাপিং সরিয়ে আলাদা কার্নেল টেবিল (**KPTI — Kernel Page-Table Isolation**) ব্যবহার করা হয়!",
          "What truly separates modern Linux from VMS is **security**: **NX/XD** blocks executing injected stack bytes, **ASLR/KASLR** randomizes addresses to defeat ROP chains, and **KPTI** splits kernel page tables away from user mode to blunt speculative-execution leaks (**Meltdown**) at a syscall performance cost.",
        ),
      ],
      analogy: {
        bn: "আগে প্রতিটি অ্যাপার্টমেন্টের (প্রসেসের) করিডোরের ভেতরেই লুকানো কার্নেল ভল্ট থাকত (দ্রুত, কারণ ভেতরেই দরজা!)—কিন্তু Meltdown দেখালো দেয়াল ফুঁড়ে উঁকি মারা যায়! তাই KPTI দিয়ে ভল্টটাকে আলাদা বিল্ডিংয়ে সরিয়ে নেওয়া হলো (নিরাপদ, তবে যাওয়া-আসায় সময় একটু বেশি লাগে)।",
        en: "Mapping the kernel inside every process made syscalls fast—until Meltdown proved speculative execution could peek across the wall. KPTI moved the kernel vault into its own separate page table: far safer, slightly slower on transitions.",
      },
    },
    predictPuzzle: {
      prompt: t(
        "C-তে `int *p = NULL; *p = 10;` লিখলে ঠিক হার্ডওয়্যার ও OS পর্যায়ে কী ঘটে (OSTEP Ch. 23.1, p. 5)?",
        "Step by step, what actually happens in the CPU and OS when C executes `int *p = NULL; *p = 10;` (OSTEP Ch. 23.1, p. 5)?",
      ),
      answer: t(
        "`NULL` মানে ভার্চুয়াল ঠিকানা `0` (`VPN = 0`)। CPU প্রথমে TLB-তে `VPN 0` খোঁজে → মিস! এরপর পেজ টেবিলে দেখে **`VPN 0` deliberately INVALID (unmapped) করে রাখা** → হার্ডওয়্যার ট্র্যাপ → OS প্রসেসটিকে `SIGSEGV` সিগন্যাল পাঠিয়ে বন্ধ করে দেয়!",
        "`NULL` is virtual address `0` (`VPN 0`). After a TLB miss, hardware reads the page table and finds **page zero intentionally marked invalid**, traps to the OS, and the OS delivers `SIGSEGV`!",
      ),
    },
    visualizerId: "paging-tlb",
    visualizerIntro: t(
      "নিচের ভিজ্যুয়ালাইজারে `TLB Hit/Miss` ও `Page Fault` আবার দেখো—এবার মাথায় রাখো **VAX page zero (`VPN 0` invalid)**, **Demand Zeroing**, **CoW**, এবং **x86-64 `P1..P4` + `NX` বিট**!",
      "Revisit the paging & TLB flow below with the full Linux picture in mind: `VPN 0` invalid (NULL trap), demand zeroing, CoW faults, `P1..P4` walk, and `NX` protection bits!",
    ),
    codeExample: {
      title: t("Linux x86-64 ৪-লেভেল অ্যাড্রেস ডিকোডার + ASLR ও Demand-Zero ডেমো", "Linux x86-64 4-Level Decoder, ASLR & Demand-Zero Inspector"),
      description: t(
        "একটি ৪৮-বিট Linux ভার্চুয়াল ঠিকানাকে `P1..P4` + `Offset` অংশে ভাঙো, ASLR র‍্যান্ডমাইজেশন দেখো এবং page-zero / lazy demand-zero ধারণা পরীক্ষা করো।",
        "Decode any 48-bit Linux x86-64 virtual address into `P1..P4` + `Offset` (OSTEP Ch. 23.2, p. 11) and observe live ASLR randomization on stack/heap/code.",
      ),
      c: {
        code: `#include <stdio.h>
#include <stdint.h>
#include <stdlib.h>

static void decode_linux_va(const char *label, const void *ptr) {
    uint64_t va = (uint64_t)(uintptr_t)ptr;
    unsigned p1  = (unsigned)((va >> 39) & 0x1FFu); // PML4 (9 bits)
    unsigned p2  = (unsigned)((va >> 30) & 0x1FFu); // PDPT (9 bits)
    unsigned p3  = (unsigned)((va >> 21) & 0x1FFu); // PD   (9 bits)
    unsigned p4  = (unsigned)((va >> 12) & 0x1FFu); // PT   (9 bits)
    unsigned off = (unsigned)(va & 0xFFFu);         // Offset (12 bits)
    printf("%-6s VA=0x%012llx -> P1=%3u P2=%3u P3=%3u P4=%3u off=0x%03x\\n",
           label, (unsigned long long)va, p1, p2, p3, p4, off);
}

int main(void) {
    int stack_var = 42;
    // Huge virtual reservation: OS backs pages LAZILY (demand zeroing)!
    size_t reserve = 16 * 1024 * 1024; // 16 MB virtual
    unsigned char *heap_buf = malloc(reserve);
    if (!heap_buf) return 1;
    heap_buf[0] = 7; // touches ONLY the first 4KB page -> 1 minor fault!

    decode_linux_va("code",  (const void *)(uintptr_t)main);
    decode_linux_va("heap",  heap_buf);
    decode_linux_va("stack", &stack_var);
    printf("Run this binary twice to watch ASLR shift code, heap & stack!\\n");
    free(heap_buf);
    return 0;
}`,
        note: {
          bn: "`malloc(16 MB)` করলেও OS সব ১৬ MB RAM সাথে সাথে শূন্য করে না—শুধু `heap_buf[0] = 7` লেখায় প্রথম ৪ KB পেজটি demand-zero minor fault দিয়ে ম্যাপ হয়! আর দুবার চালালেই ASLR ঠিকানা বদলে দেয় (OSTEP Ch. 23.2, p. 16)।",
          en: "Only the touched 4 KB page of the 16 MB buffer is faulted in via demand zeroing, and every run shifts all three regions under ASLR!",
        },
        runCmd: "gcc -O2 -Wall linux_vm.c -o linux_vm && ./linux_vm && ./linux_vm",
      },
      rust: rustStub("Linux 4-Level VM & ASLR Inspector"),
      csharp: csharpStub("Linux 4-Level VM & ASLR Inspector"),
    },
    keyTakeaways: [
      {
        title: t("VAX/VMS-এর ৫টি অমর উদ্ভাবন", "Five Timeless VAX/VMS Innovations"),
        detail: t("Unmapped page zero (`NULL` trap), hybrid P0/P1/S, Segmented FIFO + reference-bit emulation, clustering, এবং lazy **demand zeroing + CoW** (OSTEP Ch. 23.1)।", "Page zero null-trapping, segmented paging, RSS-capped FIFO, demand zeroing, and copy-on-write all trace straight back to VMS."),
      },
      {
        title: t("Linux x86-64 `P1..P4` ও `pmap` VMAs", "Linux 4-Level Tables & `pmap` VMAs"),
        detail: t("৬৪-বিটে বর্তমানে নিচের ৪৮-বিট ব্যবহৃত (`9+9+9+9+12`), বাকি ১৬-বিট ক্যানোনিক্যাল/ভবিষ্যৎ ৫-৬ লেভেলের জন্য; `pmap` দিয়ে প্রতিটি `r-x` / `rw-` ম্যাপ দেখা যায় (Ch. 23.2, pp. 11–14)।", "x86-64 translates 48 bits across 4 levels today; `pmap` exposes code, anon heap, shared libs, dynamic linker `ld.so`, and stack VMAs."),
      },
      {
        title: t("Huge Pages: ২ MB/১ GB (বনাম Internal Frag ও Swap)", "Huge Pages: TLB Wins vs Fragmentation"),
        detail: t("বড় মেমোরি অ্যাপে TLB মিস ১০% সাইকেল খেতে পারে; 2 MB Huge Pages (বা Transparent Huge Pages) তা অনেক কমায়, তবে sparse অপচয় ও CoW/swap স্পাইক হতে পারে (Ch. 23.2, pp. 11–12)।", "Huge pages cut TLB misses dramatically while increasing internal fragmentation and CoW/swap amplification."),
      },
      {
        title: t("NX/XD → ROP → ASLR/KASLR → Meltdown/KPTI", "Modern VM Security Defense Stack"),
        detail: t("বাফার ওভারফ্লোয় কোড চালানো ঠেকায় **NX**; গ্যাজেট-চেইন **ROP** কঠিন করে **ASLR/KASLR**; আর স্পেকুলেটিভ **Meltdown** লিক ঠেকায় **KPTI** (আলাদা কার্নেল পেজ টেবিল, তবে সুইচ ব্যয়বহুল!) — Ch. 23.2, pp. 15–17।", "Stacked defenses: NX stops stack code injection, ASLR defeats hardcoded ROP gadgets, and KPTI isolates kernel mappings against Meltdown."),
      },
    ],
    tradeoffs: [
      {
        label: t("4 KB Pages", "4 KB Pages"),
        c: t("কম internal fragmentation; কিন্তু বড় হিপে বেশি TLB miss", "Low internal waste; higher TLB pressure on big-memory apps"),
        rust: t("ছোট `Vec`/হ্যাশম্যাপে দারুণ মেমোরি সাশ্রয়", "Ideal granularity for typical workloads"),
        csharp: t("সাধারণ .NET সার্ভিসে ডিফল্ট ও নিরাপদ", "Default OS backing granularity for .NET heaps"),
      },
      {
        label: t("2 MB Huge Pages (THP)", "2 MB Huge Pages (THP)"),
        c: t("বিশাল TLB reach ও ছোট page-walk; CoW/swap ও অপচয় বেশি", "Huge TLB win & shorter walks; risks CoW/swap spikes"),
        rust: t("ডাটাবেস/ইন-মেমোরি ইনডেক্সে বেঞ্চমার্ক করে চালু করো", "Benchmark explicitly for DBs & huge lookup tables"),
        csharp: t("লার্জ সার্ভার GC ও লার্জ-পেজ কনফিগে লাভজনক", "Helps massive low-churn server heaps"),
      },
      {
        label: t("KPTI (Meltdown Defense)", "KPTI (Meltdown Defense)"),
        c: t("সুরক্ষা বাড়ায় কিন্তু প্রতি syscall-এ পেজ-টেবিল সুইচ ও TLB খরচ যোগ করে", "Stronger kernel isolation; extra CR3 swap latency per syscall"),
        rust: t("syscall কম করলে (ব্যাচিং/`io_uring`) KPTI খরচ কমে", "Batch syscalls (`io_uring`) to amortize KPTI transitions"),
        csharp: t("`Span`/বাফারিং করে syscall সংখ্যা কমিয়ে রাখো", "Buffering I/O minimizes kernel boundary crossings"),
      },
    ],
    quiz: [
      {
        id: "os-vmlnx-q1",
        question: t("VAX/VMS-এ হার্ডওয়্যার `reference bit` ছিল না—তবুও সিস্টেম কীভাবে বুঝতে পারত কোন পেজ সম্প্রতি ব্যবহৃত হয়েছে (OSTEP Ch. 23.1, p. 6)?", "VAX hardware lacked a page `reference bit`. How did Babaoglu & Joy emulate it in software (OSTEP Ch. 23.1, p. 6)?"),
        options: [
          t("সব পেজকে সাময়িকভাবে inaccessible মার্ক করে রেখে প্রথম এক্সেসের ট্র্যাপে OS 'অ্যাক্সেসড' রেকর্ড করে স্বাভাবিক অনুমতি ফিরিয়ে দিত", "By marking pages inaccessible and using the resulting trap on first touch to record usage and restore real permissions"),
          t("সব পেজকে ডিস্কে কপি করে রাখত", "By copying every page to disk"),
          t("FIFO একদম বন্ধ করে দিত", "By turning off paging entirely"),
          t("CPU ক্লক বন্ধ রাখত", "By halting the CPU timer"),
        ],
        correctIndex: 0,
        explanation: t("প্রোটেকশন বিটকে সফটওয়্যার ট্র্যাপ হিসেবে কাজে লাগিয়ে রেফারেন্স বিট অনুকরণ করা VMS-এর অন্যতম চতুর কৌশল!", "Emulating reference bits via protection traps trades a controlled fault overhead for LRU-like visibility."),
      },
      {
        id: "os-vmlnx-q2",
        question: t("Linux-এ `fork()` করার পর সাধারণত `exec()` কল করা হয়—**Copy-on-Write (CoW)** এখানে কী বিশাল অপচয় বাঁচায় (Ch. 23.1, pp. 7–8)?", "Why is **Copy-on-Write (CoW)** so critical for UNIX `fork()` followed by `exec()` (OSTEP Ch. 23.1, pp. 7–8)?"),
        options: [
          t("পুরো প্রসেসের গিগাবাইট RAM কপি না করেই read-only শেয়ার করে; `exec()` হলে কপি করার দরকারই পড়ে না!", "It shares physical pages read-only instead of copying gigabytes that `exec()` is about to throw away anyway"),
          t("এটি `fork()` কে ডিস্কে সেভ করে", "It writes the entire process to disk"),
          t("এটি চাইল্ডকে প্যারেন্টের স্ট্যাকে লিখতে দেয়", "It lets parent and child corrupt each other's stacks"),
          t("এটি পেজ টেবিল কপিও বাদ দেয়", "It skips copying page tables too"),
        ],
        correctIndex: 0,
        explanation: t("কেবল কোনো পেজে write করলেই ট্র্যাপ হয়ে ওই ১টি ৪ KB পেজের প্রাইভেট কপি তৈরি হয়—Lazy optimization-এর সেরা উদাহরণ!", "CoW duplicates only pages that actually get written before `exec()` replaces the address space."),
      },
      {
        id: "os-vmlnx-q3",
        question: t("৬৪-বিট Linux (x86-64 ৪-লেভেল পেজিং)-এ নিচের ৪৮-বিট ভার্চুয়াল অ্যাড্রেস কীভাবে বিভক্ত হয় (OSTEP Ch. 23.2, p. 11)?", "How are the bottom 48 bits of a Linux x86-64 virtual address partitioned under 4-level paging (OSTEP Ch. 23.2, p. 11)?"),
        options: [
          t("`P1(9) | P2(9) | P3(9) | P4(9) | Offset(12)`", "`P1(9) | P2(9) | P3(9) | P4(9) | Offset(12)`"),
          t("`P1(16) | P2(16) | Offset(16)`", "`P1(16) | P2(16) | Offset(16)`"),
          t("`VPN(32) | Offset(16)`", "`VPN(32) | Offset(16)`"),
          t("`Seg(4) | VPN(36) | Offset(8)`", "`Seg(4) | VPN(36) | Offset(8)`"),
        ],
        correctIndex: 0,
        explanation: t("প্রতি ৪ KB পেজ-টেবিলে ৫১২ (`2^9`)টি ৮-বাইট এন্ট্রি থাকে বলে `9 + 9 + 9 + 9 + 12 = 48` বিট!", "Each 4 KB table page stores 512 (`2^9`) 8-byte entries -> four 9-bit indices plus a 12-bit offset."),
      },
      {
        id: "os-vmlnx-q4",
        question: t("**NX / XD বিট** চালু থাকার পরও আক্রমণকারীরা কোন কৌশলে বাফার ওভারফ্লো থেকে নিজেদের ইচ্ছামতো কোড চালাতে পারে (OSTEP Ch. 23.2, pp. 15–16)?", "Even with the **NX/XD (No-eXecute)** bit blocking stack shellcode, which attack chains existing library instructions into arbitrary execution?"),
        options: [
          t("ROP (Return-Oriented Programming) — libc-র মতো বিদ্যমান কোডের ছোট `gadget` গুলোকে রিটার্ন অ্যাড্রেস দিয়ে জোড়া লাগানো", "ROP (Return-Oriented Programming) — chaining short `gadget` snippets already inside mapped executable code like libc"),
          t("Belady's Anomaly", "Belady's Anomaly"),
          t("Demand Zeroing", "Demand Zeroing"),
          t("Write Clustering", "Write Clustering"),
        ],
        correctIndex: 0,
        explanation: t("ASLR/KASLR ঠিক এই ROP গ্যাজেটের ঠিকানা এলোমেলো করে দিয়ে আক্রমণটিকে বহুগুণ কঠিন করে তোলে!", "ASLR/KASLR randomizes library and code bases to thwart hardcoded ROP gadget chains."),
      },
      {
        id: "os-vmlnx-q5",
        question: t("**Meltdown** আক্রমণের মূল কারণ ও **KPTI (Kernel Page-Table Isolation)**-এর ট্রেড-অফ কী (Ch. 23.2, pp. 16–17)?", "What hardware feature enables **Meltdown**, and what trade-off does **KPTI** make to defend against it (Ch. 23.2, pp. 16–17)?"),
        options: [
          t("কারণ: CPU-র **speculative execution** ক্যাশ সাইড-চ্যানেল। KPTI কার্নেলের জন্য আলাদা পেজ টেবিল রেখে নিরাপত্তা বাড়ায়, কিন্তু syscall সুইচে পারফরম্যান্স খরচ বাড়ে", "Cause: **speculative execution** leaving cache traces. KPTI separates kernel page tables for security at the cost of slower user↔kernel transitions"),
          t("কারণ: লিঙ্কড লিস্ট। KPTI RAM দ্বিগুণ করে", "Cause: linked lists. KPTI doubles RAM"),
          t("কারণ: swap space। KPTI ডিস্ক মুছে দেয়", "Cause: swap space. KPTI removes disk I/O"),
          t("KPTI কোনো পারফরম্যান্স খরচ ছাড়াই ১০০% Spectre ও Meltdown বন্ধ করে", "KPTI stops 100% of Spectre and Meltdown with zero overhead"),
        ],
        correctIndex: 0,
        explanation: t("নোট: KPTI Meltdown-ধাঁচের কার্নেল লিক রুখতে সাহায্য করে, কিন্তু সব Spectre আক্রমণ একাই সমাধান করে না—আর পেজ টেবিল বদলাতে বাড়তি সময় লাগে।", "KPTI isolates kernel mappings during user execution; it blunts Meltdown at a context-switch cost without solving every Spectre variant."),
      },
      {
        id: "os-vmlnx-q6",
        question: t("নতুন হিপ পেজের ক্ষেত্রে **Demand Zeroing** কেন সাদামাটা ইগার-জিরোয়িংয়ের চেয়ে দ্রুত (Ch. 23.1, p. 7)?", "Why does lazy **demand zeroing** outperform eagerly zeroing every newly mapped heap page (OSTEP Ch. 23.1, p. 7)?"),
        options: [
          t("যে পেজটি প্রোগ্রাম কখনো ছুঁয়েও দেখবে না, সেটি খুঁজে আনা ও শূন্য করার পুরো কাজটাই OS এড়িয়ে যেতে পারে!", "Any reserved page the process never touches avoids physical allocation and zeroing completely"),
          t("এটি আগের প্রসেসের গোপন ডেটা মুছে না দিয়েই দিয়ে দেয় (নিরাপত্তাহীন!)", "It skips zeroing altogether and exposes the previous process's data"),
          t("এটি RAM-কে CPU রেজিস্টারে রাখে", "It keeps RAM in CPU registers"),
          t("এটি শুধু C#-এ কাজ করে", "It only works in C#"),
        ],
        correctIndex: 0,
        explanation: t("সিকিউরিটির জন্য প্রথমবার ছোঁয়ার (trap) সময় পেজটি শূন্য করা *অবশ্যই* হয়—কিন্তু তার আগে পর্যন্ত OS কোনো কাজই করে না!", "Zeroing still happens for security on first touch—just never wasted on untouched reservations."),
      },
    ],
    furtherReading: [
      {
        title: "Operating Systems: Three Easy Pieces (OSTEP)",
        author: "Arpaci-Dusseau",
        section: t(
          "Ch 23 — Complete Virtual Memory Systems (`23_vm-complete.pdf`, pp. 1–19: §23.1 VAX/VMS, §23.2 Linux 4-level/Huge Pages/ASLR/NX/ROP/Meltdown-KPTI)",
          "Ch 23 — Complete Virtual Memory Systems (`23_vm-complete.pdf`, pp. 1–19: §23.1 VAX/VMS, §23.2 Linux 4-level/Huge Pages/ASLR/NX/ROP/Meltdown-KPTI)",
        ),
        isFree: true,
        url: "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-complete.pdf",
      },
      {
        title: "Operating Systems: Three Easy Pieces (OSTEP)",
        author: "Arpaci-Dusseau",
        section: t(
          "Ch 13 — Address Spaces (`13_vm-intro.pdf`, pp. 7–9: `va.c`, `free`, `pmap`) & Ch 20 (`20_vm-smalltables.pdf`)",
          "Ch 13 — Address Spaces (`13_vm-intro.pdf`, pp. 7–9: `va.c`, `free`, `pmap`) & Ch 20 (`20_vm-smalltables.pdf`)",
        ),
        isFree: true,
        url: "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-intro.pdf",
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে ৫টি বাস্তব VM আর্কিটেকচার শব্দ", "Five Essential Real-World VM Terms"),
        intro: t("ক্লাসিক OS ও আধুনিক Linux সিকিউরিটি এক সুতোয় গাঁথতে এই ৫টি ধারণা পরিষ্কার রাখো।", "These five mechanisms show how real OSes balance speed, RAM savings, and security."),
        terms: [
          { term: "Demand Zeroing", meaning: t("পেজ রিজার্ভ করার সময় না শূন্য করে প্রথম এক্সেস ট্র্যাপে শূন্য ও ম্যাপ করা।", "Deferring allocation and zero-filling of new anonymous pages until first touch.") },
          { term: "Copy-on-Write (CoW)", meaning: t("`fork()`-এর পর প্যারেন্ট/চাইল্ড read-only পেজ শেয়ার করে; প্রথম write-এ কেবল তখনই কপি হয়।", "Sharing pages read-only until a write fault forces a private copy.") },
          { term: "VMA / `pmap`", meaning: t("Linux-এ কোড, `libc`, `[anon]` হিপ, `[stack]` প্রতিটি অঞ্চলের ভার্চুয়াল রেঞ্জ ও `rwx` অনুমতি।", "Linux virtual memory areas (`r-x`, `rw-`) inspectable live via `pmap`.") },
          { term: "NX/XD & ASLR/KASLR", meaning: t("ডেটা পেজ execute নিষিদ্ধ (NX) এবং ঠিকানা এলোমেলো (ASLR) করে এক্সপ্লয়েট আটকানো।", "Non-executable data pages plus randomized base addresses blocking code injection and ROP.") },
          { term: "KPTI", meaning: t("Meltdown রুখতে ইউজার মোডের পেজ টেবিল থেকে কার্নেল ম্যাপিং সরিয়ে আলাদা কার্নেল পেজ টেবিল ব্যবহার।", "Kernel Page-Table Isolation splitting user and kernel tables against speculative leaks.") },
        ],
      },
      naiveExample: {
        heading: t("প্রথম চেষ্টা: Unbounded `strcpy` → Stack Buffer Overflow ও Return-Address Hijack!", "First Attempt: Unbounded `strcpy` Opens Stack Control-Flow Hijack"),
        intro: t("OSTEP Ch. 23.2 (p. 15)-এর কুখ্যাত উদাহরণ: ইউজার ইনপুটের দৈর্ঘ্য যাচাই না করে `100`-বাইট স্ট্যাক বাফারে কপি করলে পুরো সিকিউরিটি VM মডেলই পরীক্ষার মুখে পড়ে!", "When C blindly copies untrusted bytes into a fixed stack buffer, even the MMU needs NX + ASLR + stack canaries to contain the blast."),
        lang: "c",
        code: `#include <string.h>

void some_function(const char *input) {
    char dest_buffer[100];
    strcpy(dest_buffer, input); // DANGER: attacker sends 200 bytes -> overwrites return address!
}`,
        output: `*** stack smashing detected ***: terminated (or ROP hijack if defenses off!)`,
        whyItFailed: [
          t("`dest_buffer`-এর ঠিক পাশেই থাকে saved frame pointer ও রিটার্ন অ্যাড্রেস; ১০০ বাইটের বেশি লিখলেই প্রোগ্রামের কন্ট্রোল-ফ্লো হাইজ্যাক হতে পারে!", "Overflowing past 100 bytes smashes the saved return address right on the stack frame."),
          t("আগে অ্যাটাকাররা সরাসরি স্ট্যাকে মেশিন কোড ঢুকিয়ে ওখানেই জাম্প দিত—**NX বিট** সেটা বন্ধ করেছে, কিন্তু **ROP** তখন libc-র গ্যাজেট জোড়া লাগিয়ে ঘুরে আসে!", "NX blocks executing stack bytes, forcing attackers toward Return-Oriented Programming (ROP)—which ASLR makes vastly harder."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: VAX/VMS-এর `P0`, `P1`, `S` ও `Page 0` ট্র্যাপ", "Step 1: VAX/VMS Hybrid Space & Page Zero"),
          explain: t("নিচের অর্ধেক ইউজার স্পেস (`P0` কোড+হিপ, `P1` স্ট্যাক), উপরের অর্ধেক শেয়ার্ড কার্নেল `S`! আর `VPN 0` কখনোই ম্যাপ করা হয় না যাতে `NULL` ডিরেফারেন্সে মুহূর্তেই ফল্ট হয় (Ch. 23.1, pp. 2–5)।", "Splitting user space in two kept tables small while reserving `VPN 0` as permanently invalid turned every null-pointer bug into a loud trap."),
          lang: "c",
          code: `// VAX-11 32-bit VA: [2-bit seg | 21-bit VPN | 9-bit offset (512B page)]
// 00 = P0 (code + heap)   |  01 = P1 (stack)  |  1x = S (OS kernel)
// VPN 0 -> INVALID (catches int *p = NULL; *p = 10;)`,
          output: `NULL dereference -> TLB miss -> PTE[0] invalid -> SIGSEGV`,
          breakdown: [t("কার্নেলকে প্রতিটি প্রসেসের উপরের অর্ধেকে রাখা syscall-এ ডেটা কপি সহজ করলেও ৫০ বছর পর Meltdown সেই ডিজাইনেই আঘাত হানে!", "Putting the kernel in every user table sped up syscalls—until Meltdown exploited that shared mapping.")],
        },
        {
          stepTitle: t("ধাপ ২: Linux `pmap` আউটপুট পড়া", "Step 2: Reading Real Linux Process Maps (`pmap`)"),
          explain: t("OSTEP Ch. 23.2 (p. 14)-এ `tcsh`-এর `pmap` দেখায়: এক্সিকিউটেবল (`r-x--`), হিপ (`[anon]`, `rw---`), `libc-2.23.so` (`r-x--`), `ld-2.23.so` ও `[stack]` (`rw---`)—সবই আলাদা পারমিশনসহ VMAs!", "Every running Linux binary combines file-backed read-execute regions (`tcsh`, `libc`, `ld.so`) with read-write anonymous regions (heap and stack)."),
          lang: "c",
          code: `// 0000000000400000   372K r-x-- tcsh
// 00000000019d5000  1780K rw--- [anon]
// 00007f4e7cf06000  1792K r-x-- libc-2.23.so
// 00007f4e7d932000    16K rw--- [stack]`,
          output: `Notice W^X discipline: code is r-x (not writable), stack/heap are rw- (NX!)`,
          breakdown: [t("এভাবে **W^X (Write XOR Execute)** মেনে চলাই আধুনিক VM নিরাপত্তার ভিত্তি।", "Separating writable data from executable code (`W^X`) prevents trivial code injection.")],
        },
        {
          stepTitle: t("ধাপ ৩: x86-64 `P1 -> P2 -> P3 -> P4` ও ৫/৬ লেভেলের ভবিষ্যৎ", "Step 3: 48-Bit Today, 5-Level Tomorrow"),
          explain: t("`48`-বিটে ২৫৬ TB অ্যাড্রেস স্পেস পাওয়া যায়। কিন্তু বিশাল ডেটাসেন্টার সার্ভারে তাও ছোট হয়ে আসছে বলে Intel/Linux ইতিমধ্যে ৫-লেভেল পেজিং (`57`-বিট / ১২৮ PB!) যুক্ত করেছে (Ch. 23.2, p. 11)।", "Linux already supports 5-level paging (`LA57`) beyond the classic 4-level 48-bit layout, scaling VM past 256 TB."),
          lang: "c",
          code: `// 63..48: sign-extended canonical unused (16 bits)
// 47..39: P1 (PML4) | 38..30: P2 (PDPT) | 29..21: P3 (PD) | 20..12: P4 (PT)
// 11..0:  12-bit offset (4 KB page)`,
          output: `9 + 9 + 9 + 9 + 12 = 48 bits active virtual space`,
          breakdown: [t("একটি পেজ মিস-ওয়াক কমাতেই Huge Pages (`2 MB` = P4 স্কিপ, `1 GB` = P3+P4 স্কিপ!) ব্যবহার হয়।", "2 MB pages stop the walk at P3; 1 GB pages stop at P2!")],
        },
        {
          stepTitle: t("ধাপ ৪: Meltdown ও KPTI — সিকিউরিটির দাম", "Step 4: Speculative Execution, Meltdown & KPTI"),
          explain: t("CPU অনুমান করে আগেই কিছু ইনস্ট্রাকশন চালায় (**speculative execution**)। ভুল হলে রেজিস্টার ফিরিয়ে দেয়, কিন্তু **ক্যাশে ছাপ থেকে যায়!** KPTI তাই ইউজার মোডে কার্নেল ম্যাপিং সরিয়ে দেয়—ফলে syscall-এ পেজ টেবিল বদলের বাড়তি খরচ লাগে।", "Mis-speculated reads get rolled back architecturally, yet linger in CPU caches. KPTI strips most kernel mappings from user page tables to mitigate Meltdown."),
          lang: "c",
          code: `// Before KPTI: syscall keeps same CR3 (fast TLB!)
// With KPTI:   syscall swaps CR3 -> kernel_PT, return swaps CR3 -> user_PT`,
          output: `Stronger Meltdown isolation, measurable syscall-heavy overhead (ameliorated by PCID)`,
          breakdown: [t("PCID (x86-এর ASID) চালু থাকলে KPTI-এর পেজ-টেবিল সুইচ ওভারহেড অনেকটাই কমে যায়!", "Hardware PCID support drastically softens KPTI's TLB flush penalty.")],
        },
      ],
      symbolWarning: {
        title: t("সতর্কতা: Linux VM ও সিকিউরিটির ৪টি বাস্তব খুঁটিনাটি", "Watch Out: Four Real-World Linux VM Details"),
        items: [
          { symbol: "NX != Complete Safety", context: t("ROP আক্রমণ", "Existing gadgets"), meaning: t("NX শুধু নতুন কোড execute ঠেকায়; libc-র কোড দিয়ে ROP চালাতে এখনো সম্ভব—তাই ASLR + stack canary একসাথে লাগে।", "Defense in depth combines NX, ASLR, stack canaries, and memory-safe languages.") },
          { symbol: "THP Latency Spikes", context: t("2 MB Huge Pages (Ch. 23.2, p. 12)", "CoW & compaction"), meaning: t("ডাটাবেসে Huge Pages ভালো, কিন্তু `fork()` + CoW বা swap চালু থাকলে ১ বাইট বদলেও ২ MB কপি/I/O হয়!", "Disable or tune THP carefully on `fork()`-heavy apps like Redis.") },
          { symbol: "KPTI vs Spectre", context: t("Meltdown বনাম Spectre", "Speculation attacks"), meaning: t("KPTI কেবল Meltdown-জাতীয় কার্নেল রিড লিক কমায়; Spectre আরও জটিল এবং ব্রাউজার/মাইক্রোকোড/কম্পাইলার ফেন্স দাবি করে।", "KPTI is not a silver bullet for all speculative-execution leaks (Ch. 23.2, p. 17).") },
          { symbol: "malloc(1GB) != 1GB RAM", context: t("Demand Zeroing", "Overcommit & RSS"), meaning: t("Linux-এ `malloc(1 GB)` সঙ্গে সঙ্গেই ১ GB ফিজিক্যাল RAM নেয় না; ছোঁয়া পেজগুলোই কেবল `RSS` বাড়ায়!", "Virtual reservation (`VSZ`) stays cheap until demand-zero faults wire physical frames (`RSS`).") },
        ],
      },
      traps: [
        {
          title: t("Trap 1 (C): `strcpy` দিয়ে স্ট্যাক ওভারফ্লো (OSTEP Ch. 23.2, p. 15)", "Trap 1 (C): Unbounded `strcpy` Smashes Stack Return Address"),
          severity: "security",
          lang: "c",
          incorrectCode: `void greet(const char *input) {
    char buf[64];
    strcpy(buf, input); // unbounded!
}`,
          errorOutput: `*** stack smashing detected *** (or remote hijack if canaries disabled!)`,
          correctCode: `void greet(const char *input) {
    char buf[64];
    snprintf(buf, sizeof(buf), "%s", input); // always bounded & NUL-terminated!
}`,
          explanation: t("NX ও ASLR শেষ প্রতিরক্ষা স্তর—প্রথম স্তর হলো দৈর্ঘ্য-সীমাবদ্ধ নিরাপদ API (`snprintf`, Rust স্লাইস, C# `Span<T>`)!", "Safe bounded APIs stop memory corruption at the source before hardware defenses are ever tested."),
        },
        {
          title: t("Trap 2 (C): সবসময় `vm.overcommit` + Demand Zeroing-কে নিরাপদ ভেবে `NULL` চেক বাদ দেওয়া", "Trap 2 (C): Trusting Lazy Allocation Without Checking Failure or Touching Memory"),
          severity: "crash",
          lang: "c",
          incorrectCode: `char *buf = malloc(1024ULL * 1024 * 1024 * 64); // 64 GB
buf[0] = 'x'; // may return NULL or trigger OOM-killer later under write pressure!`,
          errorOutput: `(SIGKILL by Linux OOM killer mid-flight when lazy pages actually demand physical RAM!)`,
          correctCode: `size_t sz = 16 * 1024 * 1024;
char *buf = malloc(sz);
if (!buf) return 1;
buf[0] = 'x';`,
          explanation: t("Linux demand paging-এ অ্যালোকেশন পাস করলেও আসল ফিজিক্যাল ফ্রেম ফুরিয়ে গেলে পরের রাইটে OOM-killer প্রসেস মেরে ফেলতে পারে।", "Lazy allocation defers backing; size buffers to real memory budgets and always handle `NULL`."),
        },
        {
          title: t("Trap 3 (C): ডিবাগে `/proc/self/maps` ঠিকানা হার্ডকোড করা → ASLR ক্র্যাশ!", "Trap 3 (C): Hardcoding Virtual Addresses Breaks Under ASLR"),
          severity: "crash",
          lang: "c",
          incorrectCode: `// Worked on one run — crashes immediately on the next!
int *magic = (int *)0x7ffd3e55d2b4ULL;
printf("%d\\n", *magic);`,
          errorOutput: `Segmentation fault (core dumped) — ASLR moved the stack!`,
          correctCode: `// Always pass real pointers/offsets within the live run, never saved raw VAs!`,
          explanation: t("ASLR প্রতি রানে code, heap ও stack-এর শুরুর ঠিকানা বদলে দেয়—তাই সংরক্ষিত কোনো ভার্চুয়াল ঠিকানা পরের রানে অকেজো!", "Addresses are ephemeral per process launch; serialize relative offsets or data, never raw pointers."),
        },
      ],
      advancedDive: {
        heading: t("`pmap`, `vmstat` এবং Linux Kernel Virtual Space (`vmalloc` বনাম Direct Map)", "Linux Kernel Mapping (`Direct Map` vs `vmalloc`) & Live Diagnostics"),
        intro: t("OSTEP Ch. 23.2 (pp. 9–10) লিনাক্স কার্নেলের ভেতরের দুই ধরনের অ্যাড্রেসের পার্থক্যও তুলে ধরে।", "Even inside kernel mode, Linux uses two distinct virtual-to-physical mappings."),
        blocks: [
          {
            title: t("১. Kernel Logical (Direct Map) বনাম Kernel Virtual (`vmalloc`)", "1. Kernel Logical vs Kernel Virtual Addresses"),
            body: t("**Logical** ঠিকানাগুলো ফিজিক্যাল RAM-এ একটানা বসে (সরাসরি অফসেট বিয়োগেই PA পাওয়া যায়, তাই DMA-র জন্য সেরা!)। কিন্তু বড় বাফার একটানা ফিজিক্যাল ফ্রেমে না পেলে কার্নেল **`vmalloc`** দিয়ে non-contiguous পেজগুলোকে contiguous ভার্চুয়াল স্পেসে জোড়া লাগায় (DMA-র জন্য অনুপযুক্ত)।", "Logical addresses map contiguously 1-to-1 for DMA devices; kernel virtual addresses (`vmalloc`) stitch scattered physical pages together for big buffers."),
          },
          {
            title: t("২. প্রোডাকশন VM টুলকিট", "2. Your Production VM Diagnostic Toolkit"),
            body: t("`pmap -x <PID>` দিয়ে প্রতিটি ম্যাপড রেঞ্জের `RSS` দেখো, `cat /proc/meminfo` ও `free -m` দিয়ে সিস্টেম মেমোরি মাপো, `vmstat 1` দিয়ে `si`/`so` (swap) নজর রাখো, আর `perf stat -e dTLB-load-misses,page-faults` দিয়ে আসল হার্ডওয়্যার খরচ জানো!", "Combine `pmap -x`, `free -m`, `vmstat 1`, and `perf stat` to diagnose leaks, thrashing, and TLB pressure empirically."),
          },
        ],
        checklist: [
          t("নিজের প্রোগ্রামের `pmap -x <PID>` চালিয়ে code, libc, `[anon]` heap ও `[stack]` অনুমতি (`r-x` / `rw-`) দেখো।", "Inspect one live process with `pmap -x <PID>` to verify `W^X` permissions."),
          t("C/C++ বাফার কপিতে সর্বদা দৈর্ঘ্য-সীমাবদ্ধ API ও `-fstack-protector-strong` চালু রাখো।", "Use bounded copy APIs and compiler stack protectors in every C/C++ build."),
          t("সিস্টেমে `vm.swappiness` ও কন্টেইনার মেমোরি লিমিট সেট করার সময় Huge Page / CoW প্রভাব বেঞ্চমার্ক করো।", "Benchmark THP and swap behavior explicitly for fork-heavy or latency-critical services."),
          t("Virtual Memory শেষ—এবার কনকারেন্সি অধ্যায়ে ফিরে একই ভার্চুয়াল স্পেসের ভেতর থ্রেডের লড়াই দেখো!", "With complete VM mastery, dive into multi-threaded races inside a shared virtual address space next!"),
        ],
      },
      practicePrompt: {
        title: t("মিনি চ্যালেঞ্জ: x86-64 Canonical Address যাচাইকারী", "Mini Challenge: x86-64 48-Bit Canonical Address Checker"),
        prompt: t(
          "C-তে `int is_canonical_48bit(uint64_t va)` লেখো যা যাচাই করবে উপরের ১৬ বিট (`63..48`) বিট `47`-এর সাইন-এক্সটেনশন কি না (ইউজার স্পেসে সব `0x0000`, কার্নেল স্পেসে সব `0xFFFF`!)। বৈধ হলে `1`, না হলে `0` রিটার্ন করবে।",
          "Write `int is_canonical_48bit(uint64_t va)` in C verifying that bits `63..48` equal sign-extension of bit `47` (all zeros for user space, all ones for kernel space).",
        ),
        hint: t("`uint64_t top = va >> 47;` বের করে দেখো `top == 0 || top == 0x1FFFFULL` কি না! (মোট ১৭ বিট = বিট `63..47`!)।", "Shift right by `47`: canonical addresses yield either `0` (user) or `0x1FFFFULL` (all 17 top bits set, kernel)!"),
        lang: "c",
        sampleSolution: `#include <stdio.h>
#include <stdint.h>

int is_canonical_48bit(uint64_t va) {
    uint64_t top = va >> 47; // bits 63..47 (17 bits)
    return (top == 0ULL || top == 0x1FFFFULL) ? 1 : 0;
}

int main(void) {
    printf("user  0x00007fff12345000 -> %d\\n", is_canonical_48bit(0x00007fff12345000ULL));
    printf("kern  0xffff888000001000 -> %d\\n", is_canonical_48bit(0xffff888000001000ULL));
    printf("bad   0x00017fff12345000 -> %d\\n", is_canonical_48bit(0x00017fff12345000ULL));
    return 0;
}`,
      },
      nextBridge: {
        text: t(
          "অভিনন্দন! তুমি Virtual Memory-র পুরো যাত্রা (`Address Space -> Base/Bounds -> Segmentation -> Free-Space -> Multi-Level -> TLB/ASID -> Swap/Clock -> Linux & KPTI`) শেষ করে ফেলেছ! এবার চলো দেখি **একই ভার্চুয়াল স্পেসের ভেতর একাধিক থ্রেড** একসাথে ঢুকলে কী রোমাঞ্চকর বাগ তৈরি হয় — **Threads, Atomics ও Race Conditions!**",
          "Congrats—you've mastered the entire Virtual Memory stack from address spaces to KPTI! Next, watch what happens when **multiple threads share a single virtual address space** in **Threads, Atomics & Race Conditions!**",
        ),
        nextSlug: "threads-and-race-conditions",
        nextTitle: t("Threads, Atomics ও Race Conditions", "Threads, Atomics & Race Conditions"),
      },
    },
  },
];
