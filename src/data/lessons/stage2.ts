import type { LessonData } from "@/types/content";

export const STAGE2_LESSONS: LessonData[] = [
  {
    slug: "virtual-memory-address-space",
    stageId: 2,
    order: 1,
    title: {
      bn: "Virtual Memory ও প্রসেস আইসোলেশন",
      en: "Virtual Memory & Process Isolation",
    },
    shortTitle: {
      bn: "Virtual Memory",
      en: "Virtual Memory",
    },
    summary: {
      bn: "কেন দুটি আলাদা প্রোগ্রাম একই ঠিকানা `0x1000` প্রিন্ট করেও একে অপরের ডেটা নষ্ট করে না — OS-এর সবচেয়ে বড় ভ্রম (illusion)!",
      en: "Why two separate processes can both print the exact same address `0x1000` without ever overwriting each other.",
    },
    readMinutes: 7,
    difficulty: "Intermediate",
    prerequisites: ["stack-vs-heap"],
    whyItMatters: {
      bn: "এটি না জানলে মনে হবে ক্র্যাশ করা একটা প্রোগ্রাম আরেকটা প্রোগ্রাম বা OS-কে নষ্ট করে ফেলবে! Virtual Memory-ই আধুনিক নিরাপত্তা, মাল্টিটাস্কিং ও কন্টেইনার আইসোলেশনের ভিত্তি।",
      en: "Virtual memory underpins multitasking, security isolation, memory-mapped files, and why one buggy process doesn't corrupt your entire OS.",
    },
    mentalModel: {
      heading: { bn: "প্রতিটি প্রসেসের জন্য আলাদা ব্যক্তিগত 'নকল ম্যাপ'", en: "Every Process Thinks It Owns the Entire Machine" },
      paragraphs: [
        {
          bn: "OS (CPU-এর **MMU** হার্ডওয়্যারকে নিয়ে) প্রতিটি প্রসেসকে একটি **বিশাল, ব্যক্তিগত Virtual Address Space** উপহার দেয়। প্রোগ্রাম ভাবে তার কাছে ১৪০+ টেরাবাইট ফাঁকা জায়গা আছে, কিন্তু বাস্তবে OS শুধু ব্যবহৃত ছোট ছোট অংশগুলোকেই আসল ফিজিক্যাল RAM-এ ম্যাপ করে!",
          en: "Together with the CPU's **MMU** hardware, the OS gives every process its own private **virtual address space**. Programs see huge flat addresses, while the OS maps only touched regions onto physical RAM frames.",
        },
        {
          bn: "তাই Process A-এর `0x1000` এবং Process B-এর `0x1000` দেখতে এক হলেও ফিজিক্যাল RAM-এ তারা সম্পূর্ণ আলাদা জায়গায় থাকে। এক প্রসেস আরেক প্রসেসের ঠিকানা ছুঁতেই পারে না — ছুঁতে গেলেই **Segmentation Fault / Access Violation**!",
          en: "So `0x1000` in Process A and `0x1000` in Process B point to completely different physical RAM locations. Touching unmapped memory triggers a hardware fault (segfault / access violation).",
        },
      ],
      analogy: {
        bn: "একই বিল্ডিংয়ের ২টা হোটেল রুমের ভেতর দুজনই বলতে পারে 'আমার আলমারি দরজা থেকে ৩ ফুট ডানে' — ঠিকানা একই শোনালেও দুজনের আলমারি সম্পূর্ণ আলাদা!",
        en: "Guests in Room 201 and Room 305 can both say 'my wallet is on the nightstand 3 feet from the door' — identical relative addresses, totally isolated physical spots.",
      },
    },
    visualizerId: "virtual-memory",
    visualizerIntro: {
      bn: "Process A ও Process B-এর `0x1000` ব্লকে ক্লিক করো এবং দেখো MMU কীভাবে একই virtual address-কে আলাদা physical RAM frame-এ পাঠায়।",
      en: "Click `0x1000` inside Process A or Process B to see the MMU translate identical virtual addresses into isolated physical RAM frames.",
    },
    codeExample: {
      title: {
        bn: "একই প্রোগ্রাম ২ বার চালালে একই ভার্চুয়াল অ্যাড্রেস!",
        en: "Two processes printing independent virtual addresses",
      },
      description: {
        bn: "কোনো প্রোগ্রামকে দুটি আলাদা টার্মিনালে চালাও (ASLR অফ বা তুলনা করে) — প্রতিটি প্রসেসের নিজস্ব ভার্চুয়াল স্পেস থাকে।",
        en: "Inspect the virtual address of a heap/stack variable; every OS process runs inside its own isolated virtual address space.",
      },
      c: {
        code: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *p = malloc(sizeof(int));
    *p = 100;
    printf("PID virtual addr = %p, value = %d\\n", (void *)p, *p);
    // Another process cannot read *p using this address!
    free(p);
    return 0;
}`,
        note: {
          bn: "OS-এর `ASLR` (Address Space Layout Randomization) সিকিউরিটির জন্য প্রতি রান-এ ঠিকানা একটু এলোমেলো করে দেয়, কিন্তু মূল আইসোলেশন একই থাকে।",
          en: "Modern OSes also apply ASLR to randomize starting addresses for security, while preserving full process isolation.",
        },
        runCmd: "gcc vm.c -o vm.exe && ./vm.exe",
      },
      rust: {
        code: `fn main() {
    let b = Box::new(100);
    println!("virtual addr = {:p}, value = {}", &*b, b);
}`,
        note: {
          bn: "Rust-এও প্রতিটি প্রসেস ঠিক একই OS Virtual Memory-র ভেতর চলে — `println!(\"{:p}\")` ভার্চুয়াল ঠিকানাই দেখায়, ফিজিক্যাল RAM ঠিকানা নয়।",
          en: "Every Rust pointer printed with `{:p}` is a virtual address, never a raw physical DRAM address.",
        },
        runCmd: "rustc vm.rs -o vm.exe && ./vm.exe",
      },
      csharp: {
        code: `using System;
using System.Diagnostics;

int x = 100;
Console.WriteLine($"PID={Process.GetCurrentProcess().Id}");
unsafe { Console.WriteLine($"virtual addr = 0x{(nuint)(&x):X}"); }`,
        note: {
          bn: ".NET runtime ও Garbage Collector-ও OS-এর দেওয়া এই Virtual Address Space-এর ওপরই বসে কাজ করে।",
          en: "Even the .NET runtime and GC sit cleanly on top of the OS virtual address space — physical RAM is abstracted away.",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "৩টি মূল সুবিধা", en: "Three Core Goals" },
        detail: {
          bn: "Transparency (প্রোগ্রামারকে ফিজিক্যাল RAM গুনতে হয় না), Efficiency (অন-ডিমান্ড লোড), এবং Protection (প্রসেস আইসোলেশন)।",
          en: "Transparency (simple flat memory model), Efficiency (allocate on demand), and Protection (strong isolation).",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "Pointer Exposure", en: "Virtual Address Visibility" },
        c: { bn: "সবসময় সরাসরি virtual addr দেখা যায়", en: "Directly exposed via `&x`" },
        rust: { bn: "নিরাপদভাবে `{:p}` দিয়ে দেখা যায়", en: "Safely printable with `{:p}`" },
        csharp: { bn: "সাধারণত লুকানো (`unsafe` দরকার)", en: "Abstracted away unless `unsafe`" },
      },
    ],
    quiz: [
      {
        id: "q-vm-1",
        question: {
          bn: "Process A এবং Process B যদি দুটোই `0x2000` ঠিকানায় আলাদা সংখ্যা লেখে, তবে কী হবে?",
          en: "If Process A and Process B both write different numbers to address `0x2000`, what happens?",
        },
        options: [
          { bn: "Process B-এর মান Process A-এর মানকে মুছে দেবে", en: "Process B overwrites Process A's value" },
          { bn: "দুজনের মানই সম্পূর্ণ নিরাপদ ও আলাদা ফিজিক্যাল RAM-এ থাকবে", en: "Both values stay isolated in separate physical RAM frames" },
          { bn: "কম্পিউটার সাথে সাথে রিস্টার্ট হবে", en: "The OS immediately reboots" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "প্রতিটি প্রসেসের নিজস্ব Virtual-to-Physical ম্যাপিং (Page Table) থাকে; তাই একই virtual address আলাদা physical frame-এ নির্দেশ করে।",
          en: "Each process has its own page table mapping virtual `0x2000` to distinct physical frames.",
        },
      },
      {
        id: "q-vm-2",
        question: {
          bn: "একটি সাধারণ C প্রোগ্রাম `printf(\"%p\", &x);` চালালে যে ঠিকানা প্রিন্ট হয়, তা কোন ধরনের ঠিকানা (OSTEP Ch. 13, p. 7)?",
          en: "When a user-level C program runs `printf(\"%p\", &x);`, what kind of address is printed (OSTEP Ch. 13, p. 7)?",
        },
        options: [
          { bn: "সবসময় ফিজিক্যাল DRAM চিপের আসল ঠিকানা", en: "Always the raw physical DRAM address" },
          { bn: "সবসময় একটি **Virtual Address** — কেবল OS ও MMU আসল ফিজিক্যাল ঠিকানা জানে", en: "Always a **Virtual Address** — only the OS and MMU know the physical location" },
          { bn: "হার্ডডিস্কের সেক্টর নম্বর", en: "A hard-disk sector number" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "OSTEP Ch. 13 (p. 7)-এর ভাষায়: 'Every address you see in a user program is virtual'—অর্থাৎ ইউজার কোড কখনো ফিজিক্যাল RAM ঠিকানা দেখে না।",
          en: "Every pointer address visible to a user-space program is virtual; hardware translates it transparently on every access.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Operating Systems: Three Easy Pieces (OSTEP)",
        author: "Arpaci-Dusseau",
        section: { bn: "Ch 13 — The Abstraction: Address Spaces (`13_vm-intro.pdf`, pp. 1–9)", en: "Ch 13 — The Abstraction: Address Spaces (`13_vm-intro.pdf`, pp. 1–9)" },
        isFree: true,
        url: "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-intro.pdf",
      },
      {
        title: "Operating Systems: Three Easy Pieces (OSTEP)",
        author: "Arpaci-Dusseau",
        section: { bn: "Ch 15 — Mechanism: Address Translation (`15_vm-mechanism.pdf`, pp. 1–15)", en: "Ch 15 — Mechanism: Address Translation (`15_vm-mechanism.pdf`, pp. 1–15)" },
        isFree: true,
        url: "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-mechanism.pdf",
      },
    ],
  },
  {
    slug: "paging-and-tlb",
    stageId: 2,
    order: 2,
    title: {
      bn: "Paging, Page Table ও TLB ক্যাশ",
      en: "Paging, Page Tables & TLB Cache",
    },
    shortTitle: {
      bn: "Paging & TLB",
      en: "Paging & TLB",
    },
    summary: {
      bn: "একটি Virtual Address কীভাবে `VPN + Offset` এ ভেঙে Page Table ও সুপার-ফাস্ট **TLB** ক্যাশের মাধ্যমে আসল Physical RAM-এ পরিণত হয়।",
      en: "How a virtual address splits into `VPN + Offset`, hits the ultra-fast **TLB**, walks the page table, or triggers a page fault.",
    },
    readMinutes: 9,
    difficulty: "Intermediate",
    prerequisites: ["virtual-memory-address-space"],
    whyItMatters: {
      bn: "কেন `Array` (পাশাপাশি মেমোরি) `LinkedList`-এর চেয়ে ১০x–১০০x দ্রুত? কারণ CPU Cache ও **TLB Locality**! এটা বুঝলে পারফরম্যান্স অপ্টিমাইজেশন চোখে দেখেই করতে পারবে।",
      en: "Understanding TLB hits and locality explains why contiguous arrays crush linked lists in real-world latency by 10x–100x.",
    },
    mentalModel: {
      heading: { bn: "বইয়ের পাতা (Page) ও সূচিপত্র (Page Table + TLB)", en: "Fixed-Size Pages, an Index Table, and a Sticky-Note Cache" },
      paragraphs: [
        {
          bn: "OS ভার্চুয়াল মেমোরিকে সমান সাইজের (সাধারণত **4 KB**) ছোট ব্লকে ভাগ করে — এদের বলে **Pages**। আর ফিজিক্যাল RAM-কে ভাগ করে **Frames**-এ। Virtual Address = `[VPN (কোন পেজ) | Offset (পেজের ভেতর কত নম্বর বাইট)]`।",
          en: "The OS slices virtual memory into fixed 4 KB **pages** and physical RAM into 4 KB **frames**. Every virtual address splits into `[VPN | Offset]`.",
        },
        {
          bn: "প্রতিবার RAM থেকে **Page Table** পড়া ধীর (২× মেমোরি এক্সেস!) — তাই CPU-এর ভেতর থাকে ছোট সুপার-ফাস্ট ক্যাশ **TLB (Translation Lookaside Buffer)**। TLB-তে পেলে **TLB Hit** (~1ns), না পেলে **TLB Miss** (Page Table walk), আর পেজ RAM-এ না থাকলে **Page Fault** (ডিস্ক/SSD থেকে আনতে হয়, ~হাজারগুণ ধীর!)।",
          en: "Reading the page table in RAM on every access would double memory latency. CPUs cache hot translations in the **TLB** (~1ns hit). Misses walk the page table; missing pages trigger a slow **Page Fault** from disk/SSD.",
        },
      ],
      analogy: {
        bn: "TLB হলো তোমার টেবিলের ওপর রাখা ছোট্ট স্টিকি নোট — বারবার আলমারি খুলে মোটা সূচিপত্র (Page Table) না ঘেঁটেই উত্তর পেয়ে যাও!",
        en: "The TLB is a sticky note of your 64 most-used page numbers right on your desk so you skip flipping through the full directory.",
      },
    },
    visualizerId: "paging-tlb",
    visualizerIntro: {
      bn: "নিচের ৩টি Virtual Address-এ ক্লিক করে দেখো কোনটা **TLB Hit**, কোনটা **TLB Miss (Page Table Walk)**, আর কোনটা **Page Fault (Disk)** ঘটায়!",
      en: "Click each virtual address below to trace a **TLB Hit**, a **TLB Miss (Page Table Walk)**, and a **Page Fault (Disk Load)** step-by-step.",
    },
    codeExample: {
      title: {
        bn: "ক্যাশ ও TLB Locality: Row-Major বনাম Column-Major",
        en: "Cache & TLB locality: row-major vs column-major",
      },
      description: {
        bn: "পাশাপাশি ঠিকানায় লুপ চালালে CPU cache ও TLB হিট হয়; বড় লাফ দিয়ে ঘুরলে প্রতি ধাপে মিস হয়!",
        en: "Scanning contiguous memory keeps the TLB and L1 cache warm; striding across rows thrashes both.",
      },
      c: {
        code: `#include <stddef.h>
#define N 4096
static int grid[N][N];

// FAST: Contiguous memory (Row-major) -> high TLB & cache hit rate!
long sum_fast(void) {
    long total = 0;
    for (size_t r = 0; r < N; r++)
        for (size_t c = 0; c < N; c++)
            total += grid[r][c];
    return total;
}

// SLOW: 16KB stride per step (Column-major) -> TLB/Cache misses!
long sum_slow(void) {
    long total = 0;
    for (size_t c = 0; c < N; c++)
        for (size_t r = 0; r < N; r++)
            total += grid[r][c];
    return total;
}`,
        note: {
          bn: "একই Big-O (`O(N²)`), একই সংখ্যক যোগ — কিন্তু `sum_fast()` বাস্তবে `sum_slow()`-এর চেয়ে ৫× থেকে ১৫× দ্রুত চলে!",
          en: "Identical `O(N²)` work, yet `sum_fast()` routinely runs 5x–15x faster purely due to TLB & cache locality.",
        },
        runCmd: "gcc -O2 locality.c -o loc.exe && ./loc.exe",
      },
      rust: {
        code: `fn sum_fast(grid: &[Vec<i32>]) -> i64 {
    let mut total: i64 = 0;
    for row in grid {
        for &val in row { // sequential iteration!
            total += val as i64;
        }
    }
    total
}`,
        note: {
          bn: "Rust-এ ফ্ল্যাট `Vec<i32>` (`grid[r * width + c]`) আরও ভালো — কারণ `Vec<Vec<T>>` প্রতি রো আলাদা Heap ব্লকে রাখে।",
          en: "In Rust, a flat `Vec<i32>` gives even stronger locality than `Vec<Vec<i32>>` because all rows share one contiguous buffer.",
        },
        runCmd: "rustc -O locality.rs -o loc.exe && ./loc.exe",
      },
      csharp: {
        code: `// In C#, rectangular arrays (int[,]) are stored contiguously!
static long SumFast(int[,] grid, int n)
{
    long total = 0;
    for (int r = 0; r < n; r++)
        for (int c = 0; c < n; c++)
            total += grid[r, c]; // row-major!
    return total;
}`,
        note: {
          bn: "হাই-পারফর্ম্যান্স C# কোডে `Span<T>` দিয়ে contiguous মেমোরি স্ক্যান করলে GC ও bounds-check দুটোই কমে যায়।",
          en: "In high-throughput C#, pairing flat arrays with `Span<T>` maximizes TLB/cache hits and minimizes overhead.",
        },
        runCmd: "dotnet run -c Release",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "Big-O সব কথা বলে না", en: "Big-O Isn't Everything" },
        detail: {
          bn: "দুটি অ্যালগরিদমই `O(n)` হলেও যার ডেটা পাশাপাশি (contiguous) থাকে, TLB ও CPU cache-এর কারণে সেটি বাস্তবে অনেক দ্রুত চলে।",
          en: "Two `O(n)` algorithms can differ by an order of magnitude depending on spatial locality and TLB hits.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "Contiguous Matrix", en: "Contiguous Matrix" },
        c: { bn: "`int a[N][N]` সরাসরি contiguous", en: "Naturally contiguous 2D arrays" },
        rust: { bn: "ফ্ল্যাট `Vec<T>` সেরা (1 alloc)", en: "Flat `Vec<T>` gives 1 contiguous alloc" },
        csharp: { bn: "`T[]` / `Span<T>` সেরা (`T[][]` jagged)", en: "Flat `T[]`/`Span<T>` beats jagged `T[][]`" },
      },
    ],
    quiz: [
      {
        id: "q-tlb-1",
        question: {
          bn: "নিচের কোন ইভেন্টটি সবচেয়ে বেশি ধীর (highest latency)?",
          en: "Which memory translation event has the highest latency?",
        },
        options: [
          { bn: "TLB Hit", en: "TLB Hit" },
          { bn: "TLB Miss (RAM Page Table Walk)", en: "TLB Miss (RAM Page Table Walk)" },
          { bn: "Page Fault (Disk/SSD থেকে লোড)", en: "Page Fault (loading from Disk/SSD)" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "TLB Hit ঘটে ন্যানোসেকেন্ডে, Page Table walk কয়েকশ ন্যানোসেকেন্ডে — কিন্তু Page Fault-এ ডিস্ক/SSD থেকে পেজ আনতে মাইক্রো/মিলিসেকেন্ড লাগে!",
          en: "Page faults require OS intervention and storage I/O — orders of magnitude slower than CPU/RAM lookups.",
        },
      },
      {
        id: "q-tlb-2",
        question: {
          bn: "বড় `4096 x 4096` ম্যাট্রিক্সে Row-Major লুপ Column-Major লুপের চেয়ে অনেক দ্রুত চলে কেন?",
          en: "Why does row-major traversal of a `4096 x 4096` matrix crush column-major traversal?",
        },
        options: [
          { bn: "Row-Major পাশাপাশি বাইট পড়ায় CPU cache line ও TLB entry পুনর্ব্যবহার করে (spatial locality)", en: "Row-major scans contiguous bytes, maximizing CPU cache-line and TLB entry reuse" },
          { bn: "Column-Major বেশি গাণিতিক যোগ করে", en: "Column-major performs more additions" },
          { bn: "C কম্পাইলার Column-Major-এ লুপ মুছে ফেলে", en: "C disables optimization on column-major loops" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "Row-major-এ ১টি ৪ KB পেজ অনুবাদ করেই টানা ১,০২৪টি `int` পড়া হয়; Column-major প্রতি ধাপে ১৬ KB (৪ পেজ) লাফ দিয়ে TLB থ্র্যাশ করে।",
          en: "Row-major amortizes each TLB entry across 1,024 consecutive ints, whereas column-major jumps 16 KB per step.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Operating Systems: Three Easy Pieces (OSTEP)",
        author: "Arpaci-Dusseau",
        section: { bn: "Ch 18 (`18_vm-paging.pdf`, pp. 1–15) & Ch 19 (`19_vm-tlbs.pdf`, pp. 1–16)", en: "Ch 18 (`18_vm-paging.pdf`, pp. 1–15) & Ch 19 (`19_vm-tlbs.pdf`, pp. 1–16)" },
        isFree: true,
        url: "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-tlbs.pdf",
      },
      {
        title: "Operating Systems: Three Easy Pieces (OSTEP)",
        author: "Arpaci-Dusseau",
        section: { bn: "Ch 20 — Smaller Tables (`20_vm-smalltables.pdf`, pp. 1–15: Multi-level Page Tables)", en: "Ch 20 — Smaller Tables (`20_vm-smalltables.pdf`, pp. 1–15: Multi-level Page Tables)" },
        isFree: true,
        url: "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-smalltables.pdf",
      },
    ],
  },
  {
    slug: "threads-and-race-conditions",
    stageId: 2,
    order: 3,
    title: {
      bn: "Threads, Atomics ও Race Conditions",
      en: "Threads, Atomics & Race Conditions",
    },
    shortTitle: {
      bn: "Threads & Races",
      en: "Threads & Races",
    },
    summary: {
      bn: "দেখতে ১ লাইনের নিরীহ `counter++` কীভাবে ২টি থ্রেড মিলে চালানোর সময় ভুল উত্তর (`1` যেখানে হওয়া উচিত `2`!) দেয় — এবং `Atomic` / `Mutex` কীভাবে বাঁচায়।",
      en: "How a single harmless-looking `counter++` loses updates across two threads, and how atomics and mutexes fix it.",
    },
    readMinutes: 9,
    difficulty: "Intermediate",
    prerequisites: ["paging-and-tlb"],
    whyItMatters: {
      bn: "মাল্টি-কোর সার্ভারে সবচেয়ে কঠিন বাগগুলো হয় Race Condition থেকে (কখনো ঘটে, কখনো ঘটে না — Heisenbug!)। এটি বুঝলে যেকোনো ব্যাকএন্ড সার্ভিসের কনকারেন্সি বাগ ধরতে পারবে।",
      en: "Concurrency race conditions are notorious Heisenbugs in multi-core backends. Seeing the exact CPU interleaving removes the mystery forever.",
    },
    mentalModel: {
      heading: { bn: "`counter++` আসলে ৩টি আলাদা কাজ!", en: "`counter++` Is Actually 3 Separate Steps" },
      paragraphs: [
        {
          bn: "তুমি কোডে লিখলে `counter++` — কিন্তু CPU এটাকে ভেঙে ৩টি ধাপে চালায়: **(1) LOAD** (RAM থেকে রেজিস্টারে আনা), **(2) ADD 1** (রেজিস্টারে যোগ), **(3) STORE** (RAM-এ ফেরত লেখা)।",
          en: "One line of source code becomes three machine steps: **(1) LOAD** from RAM to register, **(2) ADD 1**, **(3) STORE** back to RAM.",
        },
        {
          bn: "যদি Thread 1 ও Thread 2 দুটোই `0` LOAD করে বসে থাকে, তারপর দুটোই `1` STORE করে — তবে **একটি ইনক্রিমেন্ট হারিয়ে যায় (Lost Update)!** সমাধান: **Atomic instruction** (`atomic_fetch_add`, `AtomicI32`, `Interlocked.Increment`) অথবা **Mutex / `lock`**।",
          en: "If Thread 1 and Thread 2 both LOAD `0`, then both STORE `1`, one increment vanishes (**Lost Update**). Fix it with **atomics** or a **mutex/lock**.",
        },
      ],
      analogy: {
        bn: "দুজনে একই খাতা খুলে দেখল ব্যালেন্স `100`। দুজনেই আলাদাভাবে `+10` হিসাব করে খাতায় `110` লিখে দিল — আসল উত্তর `120` হওয়া উচিত ছিল!",
        en: "Two accountants both read balance `100`, both privately add `10`, and both write `110` — losing one deposit!",
      },
    },
    visualizerId: "race-condition",
    visualizerIntro: {
      bn: "`Buggy Interleaved` মোডে Step চালিয়ে দেখো কীভাবে `0 + 1 + 1 = 1` হয়ে যায়! তারপর `Fixed (Atomic)` চালু করে পার্থক্যটা দেখো।",
      en: "Step through `Buggy Interleaved` mode to witness `0 + 1 + 1 = 1`, then switch to `Fixed (Atomic)` to watch the indivisible update.",
    },
    codeExample: {
      title: {
        bn: "২টি থ্রেডে নিরাপদ কাউন্টার ইনক্রিমেন্ট",
        en: "Thread-safe counter increment across 2 threads",
      },
      description: {
        bn: "র‍্যাপিড কাউন্টারে সাধারণ `++` ভুল দেয়; দেখো ৩টি ভাষায়ই কীভাবে নিরাপদ (`atomic` / `Interlocked`) করা হয়।",
        en: "Replace non-atomic `counter++` with proper hardware-backed atomic increments in `C`, `Rust`, and `C#`.",
      },
      c: {
        code: `#include <stdio.h>
#include <stdatomic.h>
#include <pthread.h>

atomic_int counter = 0;

void *worker(void *arg) {
    (void)arg;
    for (int i = 0; i < 100000; i++) {
        atomic_fetch_add(&counter, 1); // safe atomic!
    }
    return NULL;
}

int main(void) {
    pthread_t t1, t2;
    pthread_create(&t1, NULL, worker, NULL);
    pthread_create(&t2, NULL, worker, NULL);
    pthread_join(t1, NULL);
    pthread_join(t2, NULL);
    printf("counter = %d (expected 200000)\\n", counter);
    return 0;
}`,
        note: {
          bn: "সাধারণ `int counter` দিলে প্রতি বার ভিন্ন ভুল সংখ্যা (যেমন `138421`) আসবে — আর C-তে এটা Undefined Behavior!",
          en: "Using a plain `int` produces a different wrong count every run — and is officially Undefined Behavior in C.",
        },
        runCmd: "gcc -pthread race.c -o race.exe && ./race.exe",
      },
      rust: {
        code: `use std::sync::atomic::{AtomicI32, Ordering};
use std::thread;

fn main() {
    let counter = AtomicI32::new(0);
    thread::scope(|s| {
        for _ in 0..2 {
            s.spawn(|| {
                for _ in 0..100_000 {
                    counter.fetch_add(1, Ordering::Relaxed);
                }
            });
        }
    });
    println!("counter = {} (expected 200000)", counter.load(Ordering::Relaxed));
}`,
        note: {
          bn: "**Fearless Concurrency:** Rust-এ সাধারণ `i32`-কে দুই থ্রেডে মিউটেট করার চেষ্টা করলে **কম্পাইলারই এরর দিয়ে থামিয়ে দেয়** — ডেটা রেস কম্পাইল টাইমেই অসম্ভব!",
          en: "Rust refuses to compile a data race on a plain `i32` shared across threads — you must opt into `Atomic*` or `Mutex<T>`.",
        },
        runCmd: "rustc race.rs -o race.exe && ./race.exe",
      },
      csharp: {
        code: `using System;
using System.Threading;
using System.Threading.Tasks;

int counter = 0;

var t1 = Task.Run(() => {
    for (int i = 0; i < 100_000; i++)
        Interlocked.Increment(ref counter); // safe CPU atomic!
});
var t2 = Task.Run(() => {
    for (int i = 0; i < 100_000; i++)
        Interlocked.Increment(ref counter);
});

await Task.WhenAll(t1, t2);
Console.WriteLine($"counter = {counter} (expected 200000)");`,
        note: {
          bn: "প্রোডাকশন C# টিপস: একটি সাধারণ কাউন্টারের জন্য ভারী `lock` না বসিয়ে `Interlocked.Increment` ব্যবহার করা অনেক দ্রুত!",
          en: "In production C#, `Interlocked.Increment` beats a full `lock` statement for simple counters because it maps straight to CPU atomic instructions.",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "Critical Section", en: "Critical Section" },
        detail: {
          bn: "যে কোড অংশ শেয়ার্ড ডেটা পরিবর্তন করে, সেটাই Critical Section — একসাথে কেবল ১টি থ্রেড ঢুকতে পারে (Mutual Exclusion)।",
          en: "Any code mutating shared state is a critical section requiring mutual exclusion or atomic CPU instructions.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "Data Race Protection", en: "Data Race Protection" },
        c: { bn: "নেই (TSan দিয়ে টেস্টে ধরতে হয়)", en: "None (use ThreadSanitizer)" },
        rust: { bn: "কম্পাইল টাইমে `Send`/`Sync` দিয়ে ব্লক", en: "Prevented at compile time via `Send`/`Sync`" },
        csharp: { bn: "রানটাইমে হতে পারে (`lock`/`Interlocked` দরকার)", en: "Possible at runtime — developer must synchronize" },
      },
    ],
    quiz: [
      {
        id: "q-race-1",
        question: {
          bn: "দুটি থ্রেড `counter = 0`-এর ওপর আন-সিনক্রোনাইজড `counter++` চালালে কেন ফলাফল কখনো `1` আসতে পারে?",
          en: "Why can two unsynchronized threads running `counter++` from `0` produce `1` instead of `2`?",
        },
        options: [
          { bn: "CPU মাঝে মাঝে যোগ করতে ভুল করে", en: "CPUs occasionally fail at integer addition" },
          { bn: "দুটো থ্রেডই `0` পড়ে ফেলে এবং পরে দুটোই `1` ওভাররাইট করে", en: "Both threads LOAD `0` before either STORES `1`, losing one update" },
          { bn: "RAM একই সংখ্যা ২ বার রাখতে পারে না", en: "RAM cannot store duplicate values" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`counter++` অ্যাটমিক নয়; LOAD → ADD → STORE-এর মাঝে অন্য থ্রেড ঢুকে পড়লেই Lost Update ঘটে।",
          en: "Because `counter++` is three separate instructions, interleaving them causes both threads to overwrite the same stale value.",
        },
      },
      {
        id: "q-race-2",
        question: {
          bn: "C#-এ শুধু একটি শেয়ার্ড `int` কাউন্টার নিরাপদে বাড়াতে ভারী `lock` ব্লকের বদলে কোনটি দ্রুত ও আদর্শ?",
          en: "In C#, which API safely increments a shared `int` counter faster than a full `lock` block?",
        },
        options: [
          { bn: "`Interlocked.Increment(ref counter)`", en: "`Interlocked.Increment(ref counter)`" },
          { bn: "`counter = counter + 1` (volatile ছাড়া)", en: "`counter = counter + 1`" },
          { bn: "`GC.Collect()`", en: "`GC.Collect()`" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "`Interlocked.Increment` সরাসরি CPU-র অ্যাটমিক ইনস্ট্রাকশনে রূপান্তরিত হয়, তাই কোনো মিউটেক্স ওভারহেড নেই।",
          en: "`Interlocked.Increment` maps directly to hardware atomic instructions without acquiring a monitor lock.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Operating Systems: Three Easy Pieces (OSTEP)",
        author: "Arpaci-Dusseau",
        section: { bn: "Ch 26 (`26_threads-intro.pdf`, pp. 1–16) & Ch 28 (`28_threads-locks.pdf`, pp. 1–22)", en: "Ch 26 (`26_threads-intro.pdf`, pp. 1–16) & Ch 28 (`28_threads-locks.pdf`, pp. 1–22)" },
        isFree: true,
        url: "https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks.pdf",
      },
    ],
  },
  {
    slug: "locks-deadlock-event-loop",
    stageId: 2,
    order: 4,
    title: {
      bn: "Mutex, Deadlock (AB/BA) ও Event Loop",
      en: "Mutexes, Deadlock (AB/BA) & Event Loops",
    },
    shortTitle: {
      bn: "Locks & Deadlock",
      en: "Locks & Deadlock",
    },
    summary: {
      bn: "দুটি থ্রেড পরস্পরের লকের অপেক্ষায় অনন্তকাল আটকে যাওয়া (**Deadlock**) কীভাবে ঘটে — এবং এক-লাইনের **Lock Ordering** দিয়ে কীভাবে চিরতরে দূর করা যায়।",
      en: "How two threads freeze forever waiting on each other's locks (**AB/BA deadlock**), and how strict **lock ordering** breaks the cycle.",
    },
    readMinutes: 9,
    difficulty: "Intermediate",
    prerequisites: ["threads-and-race-conditions"],
    whyItMatters: {
      bn: "CPU ০%, মেমোরি ঠিক — তবুও পুরো সার্ভার ফ্রিজ! ৯০% সময় এর পেছনে থাকে Deadlock (অথবা async I/O blocking)। এই একটি প্যাটার্ন চিনলে ঘণ্টার পর ঘণ্টা ডিবাগিং বাঁচবে।",
      en: "CPU at 0%, RAM normal, yet the service hangs completely? Classic deadlock (or blocked event loop). Recognizing the cycle saves hours of incident triage.",
    },
    mentalModel: {
      heading: { bn: "সরু ব্রিজের মাঝখানে মুখোমুখি ২ গাড়ি", en: "Two Cars Deadlocked on a One-Lane Bridge" },
      paragraphs: [
        {
          bn: "Thread 1 ধরল **Lock A**, তারপর চাইল **Lock B**। ঠিক সেই মুহূর্তে Thread 2 ধরল **Lock B**, তারপর চাইল **Lock A**! কেউ কাউকে ছাড়ছে না — এটাই **Circular Wait (AB/BA Deadlock)**।",
          en: "Thread 1 holds **Lock A** and waits for **Lock B**, while Thread 2 holds **Lock B** and waits for **Lock A**. Neither releases what it holds — a textbook **circular wait**.",
        },
        {
          bn: "সবচেয়ে সহজ ও শক্তিশালী সমাধান হলো **Global Lock Ordering**: পুরো সিস্টেমে নিয়ম করে দাও সবাই আগে **Lock A** নেবে, তারপর **Lock B**! এতে চক্র (cycle) তৈরি হওয়া গাণিতিকভাবে অসম্ভব হয়ে যায়। আর হাই-কনকারেন্সি I/O-এর জন্য **Event Loop / `async-await`** কম থ্রেডে হাজারো কানেকশন চালায়।",
          en: "The simplest rock-solid fix is **Total Lock Ordering**: every thread always acquires A before B, making cycles mathematically impossible. For I/O-bound workloads, **event loops / `async-await`** avoid heavy lock contention altogether.",
        },
      ],
      analogy: {
        bn: "ডেডলকের ৪টি শর্তের (Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait) যেকোনো ১টি ভাঙলেই ডেডলক আর হতে পারে না!",
        en: "Deadlock requires all four Coffman conditions; breaking just one — usually Circular Wait via lock ordering — eliminates it.",
      },
    },
    visualizerId: "deadlock",
    visualizerIntro: {
      bn: "প্রথমে `Deadlock (AB / BA)` মোডে চালিয়ে চক্রটা আটকে যেতে দেখো, তারপর `Fixed (Lock Order A → B)` ক্লিক করে সমাধানটা দেখো!",
      en: "Run `Deadlock (AB / BA)` to watch the circular wait freeze forever, then toggle `Fixed (Lock Order A → B)` to see both threads finish cleanly.",
    },
    codeExample: {
      title: {
        bn: "ব্যাংক ট্রান্সফারে Deadlock-মুক্ত লকিং (Lock Ordering)",
        en: "Deadlock-free account transfer using lock ordering",
      },
      description: {
        bn: "সবসময় ছোট ID-এর অ্যাকাউন্ট আগে লক করো — তাহলে A→B ও B→A একসাথে চললেও কখনো ফ্রিজ হবে না!",
        en: "Always lock the lower account ID first so concurrent A→B and B→A transfers can never deadlock.",
      },
      c: {
        code: `#include <pthread.h>

typedef struct { int id; long balance; pthread_mutex_t mu; } Account;

void transfer(Account *from, Account *to, long amt) {
    // Fix: always lock the lower id first!
    Account *first  = (from->id < to->id) ? from : to;
    Account *second = (from->id < to->id) ? to   : from;

    pthread_mutex_lock(&first->mu);
    pthread_mutex_lock(&second->mu);

    from->balance -= amt;
    to->balance   += amt;

    pthread_mutex_unlock(&second->mu);
    pthread_mutex_unlock(&first->mu);
}`,
        note: {
          bn: "একই `from == to` কেস হলে আলাদা চেক (`if (from == to) return;`) দিতে হবে — নাহলে একই non-recursive mutex দুবার লক হয়ে self-deadlock হবে!",
          en: "Guard against `from == to` first, otherwise locking the same non-recursive mutex twice causes a self-deadlock.",
        },
        runCmd: "gcc -pthread -c deadlock_fix.c",
      },
      rust: {
        code: `use std::sync::Mutex;

struct Account { id: u32, balance: Mutex<i64> }

fn transfer(from: &Account, to: &Account, amt: i64) {
    if from.id == to.id { return; }
    let (first, second) = if from.id < to.id { (from, to) } else { (to, from) };

    let mut b1 = first.balance.lock().unwrap();
    let mut b2 = second.balance.lock().unwrap();

    if from.id < to.id { *b1 -= amt; *b2 += amt; }
    else { *b2 -= amt; *b1 += amt; }
} // <- automatically unlocked when the guard is dropped!`,
        note: {
          bn: "Rust-এর `Mutex<T>` ডেটাটিকে লকের **ভেতরে** বন্দি করে রাখে — তাই লক না করে ডেটা পড়া/লেখা অসম্ভব, আর scope শেষে unlock করতে ভোলার সুযোগ নেই!",
          en: "Rust wraps data *inside* `Mutex<T>`, so you physically cannot touch the balance without holding the lock — and unlocking is automatic.",
        },
        runCmd: "rustc --crate-type lib deadlock_fix.rs",
      },
      csharp: {
        code: `class Account
{
    public int Id { get; init; }
    public long Balance { get; set; }
    public readonly object Sync = new();
}

static void Transfer(Account from, Account to, long amt)
{
    if (from.Id == to.Id) return;
    Account first  = from.Id < to.Id ? from : to;
    Account second = from.Id < to.Id ? to   : from;

    lock (first.Sync)
    {
        lock (second.Sync)
        {
            from.Balance -= amt;
            to.Balance   += amt;
        }
    }
}`,
        note: {
          bn: "আধুনিক .NET 9+-এ `System.Threading.Lock` আরও দ্রুত ও নিরাপদ লকিং টাইপ দেয়; এবং `async` মেথডে `lock`-এর বদলে `SemaphoreSlim` ব্যবহার করা উচিত।",
          en: "In modern C#, avoid blocking inside `async` methods (prefer `SemaphoreSlim.WaitAsync()`) to prevent thread-pool starvation and async deadlocks.",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "Threads বনাম Event Loop", en: "Threads vs Event Loops" },
        detail: {
          bn: "CPU-ভারী কাজে Threads/Parallelism ভালো; হাজারো নেটওয়ার্ক I/O অপেক্ষার জন্য Event Loop / `async-await` (epoll/IOCP/kqueue) কম RAM ও কম lock contention দেয়।",
          en: "Use thread pools for CPU-bound work and event loops / `async-await` for massively concurrent I/O-bound services.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "Lock Discipline", en: "Lock Discipline" },
        c: { bn: "unlock ভুলে গেলে permanent hang", en: "Forgetting unlock hangs forever" },
        rust: { bn: "`Mutex<T>` auto-unlock + ডেটা লকের ভেতর", en: "Data lives inside `Mutex<T>`; RAII auto-unlock" },
        csharp: { bn: "`lock { }` block auto-unlock (`try/finally`)", en: "`lock {}` ensures unlock via `try/finally`" },
      },
    ],
    quiz: [
      {
        id: "q-dl-1",
        question: {
          bn: "AB/BA Deadlock দূর করার সবচেয়ে সহজ ও নির্ভরযোগ্য উপায় কোনটি?",
          en: "What is the simplest, most reliable way to prevent AB/BA deadlocks?",
        },
        options: [
          { bn: "সার্ভারে আরও বেশি RAM লাগানো", en: "Adding more RAM to the server" },
          { bn: "সব থ্রেডে সবসময় একই নির্দিষ্ট ক্রমে (Lock Ordering) লক নেওয়া", en: "Always acquiring locks in a consistent global order" },
          { bn: "সব `Mutex` মুছে ফেলা", en: "Deleting all mutexes" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "সব থ্রেড একই অর্ডারে (যেমন ছোট ID আগে) লক নিলে Circular Wait চক্র তৈরি হতে পারে না — তাই Deadlock গাণিতিকভাবে অসম্ভব!",
          en: "Consistent global lock ordering breaks the circular wait condition, mathematically eliminating AB/BA deadlocks.",
        },
      },
      {
        id: "q-dl-2",
        question: {
          bn: "OSTEP Ch. 28.15–28.16 অনুযায়ী Linux `futex` এবং Two-Phase Lock কীভাবে pure spinlock-এর চেয়ে ভালো পারফর্ম করে?",
          en: "How do Linux `futex` and two-phase locks (OSTEP Ch. 28.15–28.16) outperform pure spinlocks?",
        },
        options: [
          { bn: "কোনো কনটেনশন না থাকলে ইউজারস্পেসেই দ্রুত অ্যাটমিক লক নেয়; কনটেনশন হলে একটু স্পিন করে থ্রেডকে কার্নেলে ঘুম পাড়ায়", en: "Fast uncontended userspace acquire, then sleep in the kernel under contention instead of burning CPU" },
          { bn: "সব সময় ১,০০০ বার স্পিন করে", en: "Always spin endlessly" },
          { bn: "একসাথে দুটি থ্রেডকে critical section-এ ঢুকতে দেয়", en: "Allow two threads inside the critical section" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "ফাস্ট-পাথে syscall খরচ এড়ানো যায় এবং লম্বা অপেক্ষায় CPU টাইম-স্লাইস অপচয় না করে থ্রেড ঘুমিয়ে থাকে।",
          en: "Uncontended locks finish in userspace atomics; contended waiters sleep via `futex_wait` instead of wasting full time slices.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Operating Systems: Three Easy Pieces (OSTEP)",
        author: "Arpaci-Dusseau",
        section: { bn: "Ch 28 (`28_threads-locks.pdf`, pp. 1–22: Futex & Two-Phase Locks)", en: "Ch 28 (`28_threads-locks.pdf`, pp. 1–22: Futex & Two-Phase Locks)" },
        isFree: true,
        url: "https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks.pdf",
      },
      {
        title: "Operating Systems: Three Easy Pieces (OSTEP)",
        author: "Arpaci-Dusseau",
        section: { bn: "Ch 32 (`32_threads-bugs.pdf`, pp. 1–16: Atomicity/Order, Coffman 4) & Ch 33 (`33_threads-events.pdf`, pp. 1–12: Event Loop)", en: "Ch 32 (`32_threads-bugs.pdf`, pp. 1–16: Atomicity/Order, Coffman 4) & Ch 33 (`33_threads-events.pdf`, pp. 1–12: Event Loop)" },
        isFree: true,
        url: "https://pages.cs.wisc.edu/~remzi/OSTEP/threads-bugs.pdf",
      },
    ],
  },
];
