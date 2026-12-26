import type { LessonData } from "@/types/content";

export const C_TIER4_LESSONS: LessonData[] = [
  // =========================================================================
  // LESSON 58: ASan, UBSan, TSan & Valgrind — Runtime Verification & Memory Safety
  // =========================================================================
  {
    slug: "c-sanitizers-valgrind",
    stageId: 1,
    order: 58,
    cCurriculumTier: 4,
    codeMode: "c-only",
    title: {
      bn: "ASan, UBSan, TSan ও Valgrind: রানটাইম মেমোরি ও কনকারেন্সি ভেরিফিকেশন",
      en: "ASan, UBSan, TSan & Valgrind: Runtime Verification & Memory Safety",
    },
    shortTitle: {
      bn: "Sanitizers ও Valgrind",
      en: "Sanitizers & Valgrind",
    },
    summary: {
      bn: "অদৃশ্য heap/stack overflow, use-after-free, signed overflow ও data race ধরতে AddressSanitizer (shadow memory ও redzone), UBSan, ThreadSanitizer এবং Valgrind (Memcheck, Massif, Cachegrind)-এর ভেতরের আর্কিটেকচার ও CI ব্যবহার শিখো।",
      en: "Master AddressSanitizer shadow memory and redzones, UBSan undefined-behavior traps, ThreadSanitizer data-race detection, and Valgrind (Memcheck, Massif, Cachegrind) for zero-recompile instrumentation.",
    },
    readMinutes: 22,
    difficulty: "Advanced",
    prerequisites: ["c-pthreads-c11-atomics", "memory-safety-models"],
    whyItMatters: {
      bn: "C কম্পাইলার বাগি কোডেও চুপচাপ 'সফল' আউটপুট দিতে পারে — যেটাকে silent corruption বলে। প্রোডাকশনে ক্র্যাশ বা CVE হওয়ার আগেই আধুনিক Top 1% ইঞ্জিনিয়াররা CI পাইপলাইনে ASan+UBSan, TSan ও Valgrind চালিয়ে মেমোরি এবং থ্রেড বাগকে সাথে সাথেই ফাটিয়ে ধরে।",
      en: "C programs with out-of-bounds writes, use-after-free, or data races often appear to work during manual tests before failing catastrophically in production. Top systems engineers run ASan+UBSan, TSan, and Valgrind on every commit to turn silent corruption into immediate, pinpointed failures.",
    },
    mentalModel: {
      heading: {
        bn: "Sanitizer = কম্পাইল-টাইম অ্যালার্ম সেন্সর; Valgrind = বাইনারির ওপর ভার্চুয়াল CPU",
        en: "Sanitizers Are Compile-Time Tripwires; Valgrind Is a Virtual CPU Over Any Binary",
      },
      paragraphs: [
        {
          bn: "**AddressSanitizer (ASan)** কম্পাইল করার সময় প্রতিটি মেমোরি অ্যাক্সেসের আগে ছোট চেক বসিয়ে দেয় এবং অ্যাপের ভেরিয়েবলগুলোর পাশে বিষাক্ত **redzone** বসায়। মূল মেমোরির প্রতিটি **৮ বাইটকে ১ বাইট shadow memory** দিয়ে ম্যাপ করা হয় (`shadow = (addr >> 3) + offset`) — ফলে একটি মাত্র bitwise shift আর load করেই বোঝা যায় অ্যাক্সেসটি বৈধ নাকি poisoned (OOB, UAF বা stack-use-after-return)। খরচ মাত্র ~2× স্লোডাউন!",
          en: "**AddressSanitizer (ASan)** inserts inline instrumentation at every load/store and wraps heap, stack, and global allocations in poisoned **redzones**. Every **8 bytes** of application memory maps to **1 byte of shadow memory** via `(addr >> 3) + offset`, catching heap/stack OOB, use-after-free (via quarantine), and leaks (LSan) at roughly **2x** runtime overhead.",
        },
        {
          bn: "**UndefinedBehaviorSanitizer (UBSan)** সি-স্ট্যান্ডার্ডের অদৃশ্য ফাঁদগুলো ধরে: signed integer overflow, অতিরিক্ত bit-shift (`1 << 32`), শূন্য দিয়ে ভাগ, misaligned pointer cast এবং NULL dereference। ASan ও UBSan একসাথে (`-fsanitize=address,undefined`) ব্যবহার করা সি প্রজেক্টের ডিফল্ট সোনালি নিয়ম।",
          en: "**UndefinedBehaviorSanitizer (UBSan)** instruments arithmetic and pointer operations to trap ISO C undefined behavior at runtime: signed integer overflow, invalid shift widths, division by zero, misaligned loads, and NULL dereferences. Combining `-fsanitize=address,undefined` is the baseline safety net for every C test suite.",
        },
        {
          bn: "**ThreadSanitizer (TSan)** প্রতিটি মেমোরি অ্যাক্সেস ও লক/অ্যাটমিক সিঙ্ক্রোনাইজেশনের **happens-before** ইতিহাস (shadow state) ট্র্যাক করে; দুটি থ্রেড সিঙ্ক্রোনাইজেশন ছাড়া একই ঠিকানায় লিখলে সাথে সাথে ডেটা রেস রিপোর্ট করে (সাধারণত ~5–15× স্লোডাউন; ASan-এর সাথে একসাথে চলে না)। অন্যদিকে **Valgrind** (`Memcheck`, `Massif`, `Cachegrind`) পুনরায় কম্পাইল ছাড়াই (zero-recompile) যেকোনো বাইনারিকে VEX IR-এ অনুবাদ করে চালায় — ফলে থার্ড-পার্টি লাইব্রেরি, uninitialized read এবং L1/LL cache miss প্রোফাইলিং-এ এটি অপ্রতিদ্বন্দ্বী (~10–50× স্লোডাউন)।",
          en: "**ThreadSanitizer (TSan)** tracks per-word shadow histories and happens-before edges across mutexes and C11 atomics to catch data races deterministically (~5–15x slowdown; mutually exclusive with ASan). **Valgrind** translates existing binaries through its dynamic binary instrumentation engine (VEX IR) with **no recompilation required**—making `Memcheck` (including uninitialized-value tracking), `Massif` (heap profiler), and `Cachegrind` (cache/branch simulator) indispensable despite 10–50x overhead.",
        },
      ],
      analogy: {
        bn: "ASan হলো বাড়ির প্রতিটি দেয়ালের চারপাশে লাগানো ইনফ্রারেড লেজার তার (দ্রুত, নিজে বানানোর সময় বসাতে হয়); TSan হলো সিসিটিভি যা দেখে দুজন একসাথে একই ড্রয়ারে হাত দিচ্ছে কি না; আর Valgrind হলো পুরো বাড়িকে একটি স্লো-মোশন সিমুলেটরে রেখে প্রতিটি ইঁট পরীক্ষা করা — আগের বানানো বাড়িও এতে চালানো যায়!",
        en: "Think of ASan as laser tripwires wired into the walls when you build the house (fast, compile-time); TSan as security cameras verifying two people never edit the same ledger without a lock; and Valgrind as running the entire already-built house inside a slow-motion physics simulator.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে অনুমান করো: `int *p = malloc(4 * sizeof(int));` এরপর `p[4] = 99;` লিখলে সাধারণ `gcc -O2` বাইনারি কি ক্র্যাশ করবে? আর `-fsanitize=address -fno-omit-frame-pointer` দিলে কী হবে?",
        en: "Predict first: given `int *p = malloc(4 * sizeof(int)); p[4] = 99;`, will a normal `gcc -O2` build always crash? What happens under `-fsanitize=address -fno-omit-frame-pointer`?",
      },
      answer: {
        bn: "সাধারণ বিল্ডে glibc malloc সাধারণত ১৬-বাইট অ্যালাইনমেন্ট ও নিজস্ব মেটাডেটা রেখে জায়গা দেয়, তাই `p[4] = 99` কোনো এরর ছাড়াই চলে যেতে পারে (কিন্তু ভেতরের heap metadata নষ্ট করে)! কিন্তু ASan লাল redzone বসিয়ে সাথে সাথে **`heap-buffer-overflow` (WRITE of size 4)** রিপোর্ট করে `abort()` ঘটায়।",
        en: "A normal build rarely crashes immediately—it silently corrupts padding or malloc metadata! ASan surrounds the 16-byte allocation with poisoned redzones and aborts immediately with **`ERROR: AddressSanitizer: heap-buffer-overflow (WRITE of size 4)`**.",
      },
    },
    visualizerId: "safety-compare",
    visualizerIntro: {
      bn: "নিচের তুলনামূলক ভিজ্যুয়ালাইজারে C-এর রানটাইম মেমোরি বাগগুলোর (OOB, UAF, leak) সাথে Rust ও C#-এর সেফটি মডেলের পার্থক্য দেখো — এবং বুঝতে পারো কেন C-তে CI পর্যায়ে ASan/UBSan/TSan/Valgrind বাধ্যতামূলক।",
      en: "Compare how raw C allocations expose buffer overflows, use-after-free, and leaks against managed/borrow-checked models—clarifying why automated sanitizer gates are mandatory in production C.",
    },
    codeExample: {
      title: {
        bn: "ASan + UBSan + Valgrind দিয়ে নিরাপদ বাফার, overflow-checked যোগ ও ক্লিন রিলিজ (C17)",
        en: "Sanitizer-Clean Buffer Lifecycle, Overflow-Checked Math & Toggleable Bug Demo (C17)",
      },
      description: {
        bn: "একটি সম্পূর্ণ C17 প্রোগ্রাম যা ডিফল্টভাবে ASan/UBSan/Valgrind-এ ০ এরর দেখায়; কম্পাইল ফ্ল্যাগ `-DDEMO_HEAP_OOB`, `-DDEMO_UB_SHIFT` বা `-DDEMO_UAF` দিয়ে নিজেই প্রতিটি স্যানিটাইজার রিপোর্ট দেখতে পারো।",
        en: "A runnable C17 program that passes ASan, UBSan, and Valgrind cleanly by default, and lets you pass `-DDEMO_HEAP_OOB`, `-DDEMO_UB_SHIFT`, or `-DDEMO_UAF` to trigger real sanitizer reports on demand.",
      },
      c: {
        code: `#include <limits.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>

static int safe_add_i32(int32_t a, int32_t b, int32_t *out) {
#if defined(DEMO_UB_SHIFT)
    /* UBSan traps signed overflow AND shift >= bit width (32) */
    *out = (int32_t)(a << 32);
    return 0;
#else
    if ((b > 0 && a > INT32_MAX - b) || (b < 0 && a < INT32_MIN - b)) {
        return -1;
    }
    *out = a + b;
    return 0;
#endif
}

static uint32_t sum_array(const uint32_t *arr, size_t len) {
    uint32_t total = 0;
    for (size_t i = 0; i < len; i++) {
        total += arr[i];
    }
    return total;
}

int main(void) {
    const size_t n = 4;
    uint32_t *buf = calloc(n, sizeof(*buf));
    if (!buf) {
        return 1;
    }

    for (size_t i = 0; i < n; i++) {
        buf[i] = (uint32_t)((i + 1) * 10);
    }

#if defined(DEMO_HEAP_OOB)
    /* ASan catches this 4-byte write into the right redzone */
    buf[n] = 999;
#endif

    printf("sum=%u\\n", sum_array(buf, n));

    int32_t res = 0;
    if (safe_add_i32(INT32_MAX, 1, &res) == 0) {
        printf("res=%d\\n", res);
    } else {
        printf("overflow prevented\\n");
    }

    free(buf);

#if defined(DEMO_UAF)
    /* ASan quarantine catches this use-after-free read */
    printf("stale=%u\\n", buf[0]);
#endif
    return 0;
}`,
        note: {
          bn: "প্রথমে ক্লিন বিল্ড চালাও; এরপর `-DDEMO_HEAP_OOB`, `-DDEMO_UAF` বা `-DDEMO_UB_SHIFT` যোগ করে দেখো ASan/UBSan ঠিক কোন লাইনে লাল অ্যালার্ট দেয়। TSan চালাতে `-fsanitize=thread` আলাদা বিল্ড ডিরেক্টরিতে ব্যবহার করো।",
          en: "Run clean first, then recompile with `-DDEMO_HEAP_OOB`, `-DDEMO_UAF`, or `-DDEMO_UB_SHIFT` to inspect real ASan/UBSan stack traces. Always keep `-fsanitize=thread` in a separate build preset because TSan cannot link alongside ASan.",
        },
        runCmd: "gcc -std=c17 -Wall -Wextra -Werror -g -O1 -fno-omit-frame-pointer -fsanitize=address,undefined main.c -o app && ./app",
      },
      rust: {
        code: `// This lesson focuses on C sanitizers (ASan, UBSan, TSan) and Valgrind.
fn main() {
    println!("Switch to the C tab for the runnable C17 sanitizer harness.");
}`,
        note: {
          bn: "এই লেসনটি C-কেন্দ্রিক (`c-only` মোডে Rust ট্যাব লুকানো থাকে)।",
          en: "This lesson is C-focused (hidden under `c-only` mode).",
        },
        runCmd: "rustc main.rs && ./main",
      },
      csharp: {
        code: `// This lesson focuses on C sanitizers (ASan, UBSan, TSan) and Valgrind.
Console.WriteLine("Switch to the C tab for the runnable C17 sanitizer harness.");`,
        note: {
          bn: "এই লেসনটি C-কেন্দ্রিক (`c-only` মোডে C# ট্যাব লুকানো থাকে)।",
          en: "This lesson is C-focused (hidden under `c-only` mode).",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: {
          bn: "ASan shadow memory = ১:৮ অনুপাত + লাল redzone",
          en: "ASan Maps 8 Bytes to 1 Shadow Byte With Redzones",
        },
        detail: {
          bn: " প্রতিটি heap/stack/global অ্যালোকেশনের পাশে poisoned redzone থাকে এবং `free()`-এর পর মেমোরি quarantine-এ পাঠানো হয় যাতে UAF ও double-free সাথে সাথে ধরা পড়ে।",
          en: "Poisoned redzones detect overflows, while freed blocks enter a quarantine pool so use-after-free and double-free fail deterministically at ~2x overhead.",
        },
      },
      {
        title: {
          bn: "UBSan `-fno-sanitize-recover=all` দিয়ে CI-তে ফেলার করাও",
          en: "Fail Fast With `-fsanitize=address,undefined -fno-sanitize-recover=all`",
        },
        detail: {
          bn: "ডিফল্টভাবে UBSan শুধু এরর প্রিন্ট করে এগোতে পারে; `-fno-sanitize-recover=all` দিলে নন-জিরো এক্সিট কোড দিয়ে CI টেস্ট সাথে সাথে ফেল করবে।",
          en: "Without `-fno-sanitize-recover=all`, UBSan prints diagnostics and continues; adding it guarantees non-zero exit codes in automated CI pipelines.",
        },
      },
      {
        title: {
          bn: "ASan ও TSan কখনো একই বাইনারিতে একসাথে চালাবে না",
          en: "Keep ASan and TSan in Separate Build Configurations",
        },
        detail: {
          bn: "উভয় স্যানিটাইজারই shadow memory লেআউট ও allocator প্রতিস্থাপন করে; তাই CI-তে একটি `asan-ubsan` জব ও আলাদা `tsan` জব রাখতে হয়।",
          en: "Both claim conflicting shadow-memory regions and runtime interceptors—run `asan+ubsan` and `tsan` as two separate CI presets.",
        },
      },
      {
        title: {
          bn: "রিলিজ/থার্ড-পার্টি বাইনারি ও cache/uninit বাগে Valgrind সেরা",
          en: "Use Valgrind When You Cannot Recompile or Need Uninit/Cache Data",
        },
        detail: {
          bn: "`Memcheck` uninitialized read ধরে (ASan ধরে না — সেজন্য MSan লাগে), `Massif` সময়ের সাথে heap পিক দেখায়, এবং `Cachegrind` L1/LL cache miss ও branch mispredict গণনা করে।",
          en: "`Memcheck` tracks uninitialized reads across unmodified binaries, `Massif` graphs peak heap usage over time, and `Cachegrind` simulates L1/LL cache misses and branch mispredictions.",
        },
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "c-t4-l1-q1",
        question: {
          bn: "AddressSanitizer (ASan) কীভাবে প্রায় ~2× স্পিডে প্রতিটি মেমোরি লোড/স্টোরকে বৈধ বা অবৈধ হিসেবে যাচাই করে?",
          en: "How does AddressSanitizer (ASan) validate memory accesses at roughly 2x runtime overhead?",
        },
        options: [
          {
            bn: "পুরো প্রোগ্রামকে একটি সফটওয়্যার VM-এ VEX IR দিয়ে চালিয়ে",
            en: "By translating the compiled binary into VEX IR inside a software VM",
          },
          {
            bn: "প্রতি ৮ বাইট মেমোরির জন্য ১ বাইট shadow memory ও অ্যালোকেশনের পাশে poisoned redzone বসিয়ে",
            en: "By mapping every 8 bytes of memory to 1 shadow byte and surrounding allocations with poisoned redzones",
          },
          {
            bn: "প্রতিটি `malloc`-কে `mmap` দিয়ে আলাদা 4KB পেজে রেখে (OS kernel trap-এ)",
            en: "By placing every byte in its own 4KB kernel guard page via `mmap`",
          },
          {
            bn: "শুধুমাত্র প্রোগ্রাম বন্ধ হওয়ার সময় `free()` লিস্ট স্ক্যান করে",
            en: "By scanning only the heap free list once at program exit",
          },
        ],
        correctIndex: 1,
        explanation: {
          bn: "ASan `shadow = (addr >> 3) + offset` ফর্মুলায় ১টি বাইট পড়ে সরাসরি দেখে নেয় ওই ৮ বাইট অ্যালোকেশনটি বৈধ (0), আংশিক বৈধ (1..7), নাকি poisoned redzone/freed (নেগেটিভ)।",
          en: "ASan maps 8 bytes of application memory to 1 shadow byte (`(addr >> 3) + offset`), checking redzones and quarantined freed regions inline.",
        },
      },
      {
        id: "c-t4-l1-q2",
        question: {
          bn: "একটি বিল্ডে `gcc -fsanitize=address,thread main.c` দিলে কী ঘটবে?",
          en: "What happens if you pass `-fsanitize=address,thread` together to GCC or Clang?",
        },
        options: [
          {
            bn: "একসাথে মেমোরি বাগ ও ডেটা রেস দুই-ই ১.১× স্পিডে ধরা পড়বে",
            en: "It catches both memory bugs and data races at 1.1x overhead",
          },
          {
            bn: "কম্পাইলার এরর দেবে — কারণ ASan ও TSan একে অপরের সাথে অসামঞ্জস্যপূর্ণ",
            en: "It fails with a compiler/driver error because ASan and TSan are mutually incompatible",
          },
          {
            bn: "নীরবে শুধু UBSan চালু হবে",
            en: "It silently enables only UBSan",
          },
          {
            bn: "শুধুমাত্র Valgrind ইনস্টল থাকলেই এটি কাজ করবে",
            en: "It works only when Valgrind is installed",
          },
        ],
        correctIndex: 1,
        explanation: {
          bn: "ASan ও TSan উভয়ই ভিন্ন shadow memory ম্যাপ ও রানটাইম ইন্টারসেপ্টর দখল করে; তাই `-fsanitize=address,thread` একসাথে ব্যবহার করা যায় না।",
          en: "Both ASan and TSan override allocators and maintain incompatible shadow-memory layouts, so they must run in separate CI build presets.",
        },
      },
      {
        id: "c-t4-l1-q3",
        question: {
          bn: "একটি `int32_t x = 1; int32_t y = x << 32;` বাগ কোনো মেমোরি অ্যাক্সেস করে না, কিন্তু এটি ISO C-তে Undefined Behavior। কোন টুল এটি সাথে সাথে ধরবে?",
          en: "Which tool immediately flags `int32_t x = 1; int32_t y = x << 32;` even though it performs no illegal memory access?",
        },
        options: [
          { bn: "শুধু ASan (`-fsanitize=address`)", en: "ASan alone (`-fsanitize=address`)" },
          { bn: "UBSan (`-fsanitize=undefined`)", en: "UBSan (`-fsanitize=undefined`)" },
          { bn: "Valgrind Massif", en: "Valgrind Massif" },
          { bn: "Valgrind Cachegrind", en: "Valgrind Cachegrind" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "৩২-বিট টাইপে ৩২ বা তার বেশি শিফট করা Undefined Behavior — এটি মেমোরি বাগ নয়, তাই ASan/Massif চুপ থাকবে; UBSan সাথে সাথে `shift exponent 32 is too large for 32-bit type` রিপোর্ট করবে।",
          en: "Shifting by >= the promoted bit width is pure Undefined Behavior without invalid memory access, so UBSan catches it directly.",
        },
      },
      {
        id: "c-t4-l1-q4",
        question: {
          bn: "তোমার কাছে সোর্স কোড নেই — একটি পুরোনো থার্ড-পার্টি Linux বাইনারির memory leak ও uninitialized read পরীক্ষা করতে হবে। কোন টুল ব্যবহার করবে?",
          en: "You must check for leaks and uninitialized reads in a prebuilt Linux binary whose source code you cannot recompile. Which tool fits?",
        },
        options: [
          { bn: "AddressSanitizer (ASan)", en: "AddressSanitizer (ASan)" },
          { bn: "ThreadSanitizer (TSan)", en: "ThreadSanitizer (TSan)" },
          { bn: "Valgrind Memcheck", en: "Valgrind Memcheck" },
          { bn: "UBSan (`-fsanitize=undefined`)", en: "UBSan (`-fsanitize=undefined`)" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "Sanitizer-দের সোর্স রি-কম্পাইল করতে হয়; কিন্তু Valgrind (`valgrind --leak-check=full --track-origins=yes ./binary`) যেকোনো এক্সিকিউটেবল বাইনারিকে zero-recompile-এ টেস্ট করতে পারে।",
          en: "Sanitizers require recompilation with instrumentation flags, whereas Valgrind's dynamic binary instrumentation works directly on unmodified binaries.",
        },
      },
      {
        id: "c-t4-l1-q5",
        question: {
          bn: "কোন Valgrind টুলটি সময়ের সাথে প্রোগ্রামের peak heap usage ও কোন ফাংশন সবচেয়ে বেশি RAM ধরে রেখেছে তা গ্রাফ করে দেখায়?",
          en: "Which Valgrind tool profiles heap memory consumption over time to identify peak heap allocation sites?",
        },
        options: [
          { bn: "Cachegrind", en: "Cachegrind" },
          { bn: "Massif", en: "Massif" },
          { bn: "Helgrind", en: "Helgrind" },
          { bn: "Memcheck", en: "Memcheck" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`valgrind --tool=massif ./app` হিপ স্ন্যাপশট নেয় যা `ms_print massif.out.*` দিয়ে ASCII গ্রাফে দেখা যায়। `Cachegrind` হলো ক্যাশ/ব্রাঞ্চ সিমুলেটর, `Helgrind` থ্রেড-রেস ডিটেক্টর, আর `Memcheck` মেমোরি এরর ও লিক চেকার।",
          en: "`Massif` samples heap usage and allocator stack traces over time (`ms_print`), whereas `Cachegrind` models caches/branches and `Helgrind` checks data races.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Clang AddressSanitizer Documentation",
        author: "LLVM Project",
        section: { bn: "Shadow Memory, Redzones & Options", en: "Shadow Memory, Redzones & Options" },
        isFree: true,
        url: "https://clang.llvm.org/docs/AddressSanitizer.html",
      },
      {
        title: "Valgrind 3.28 User Manual",
        author: "Valgrind Developers",
        section: { bn: "Memcheck, Massif & Cachegrind Manuals", en: "Memcheck, Massif & Cachegrind Manuals" },
        isFree: true,
        url: "https://valgrind.org/docs/manual/manual.html",
      },
      {
        title: "GCC Instrumentation Options",
        author: "GNU GCC Team",
        section: { bn: "-fsanitize=address,undefined,thread", en: "-fsanitize=address,undefined,thread" },
        isFree: true,
        url: "https://gcc.gnu.org/onlinedocs/gcc/Instrumentation-Options.html",
      },
      {
        title: "Modern C (3rd Edition)",
        author: "Jens Gustedt",
        section: { bn: "Level 2 — Debugging, Memory Errors & Sanitizers", en: "Level 2 — Debugging, Memory Errors & Sanitizers" },
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "Sanitizers ও Valgrind-এর ৫টি মূল পরিভাষা",
          en: "5 Core Terms Behind Sanitizers & Valgrind",
        },
        intro: {
          bn: "টুলগুলোর ভেতরের মেকানিজম জানলে ফ্ল্যাগ মুখস্থ না করেই সঠিক ডিবাগ কৌশল বাছাই করা যায়।",
          en: "Knowing how each tool tracks state tells you immediately which one catches a given bug class.",
        },
        terms: [
          {
            term: "Shadow Memory (1:8)",
            meaning: {
              bn: "ASan প্রতিটি ৮ বাইট অ্যাপ্লিকেশন মেমোরিকে ১ বাইট মেটাডেটায় ম্যাপ করে (`(addr >> 3) + offset`) দ্রুত বৈধতা যাচাই করে।",
              en: "ASan's compact metadata region mapping every 8 bytes of app memory to 1 status byte for single-shift validity checks.",
            },
          },
          {
            term: "Redzone",
            meaning: {
              bn: "heap, stack ও global ভ্যারিয়েবলের দুই পাশে রাখা অবৈধ (poisoned) বাফার গার্ড বাইট — ১ বাইট বাইরে গেলেও সাথে সাথে অ্যালার্ম বাজে।",
              en: "Poisoned guard bytes inserted around allocations so even a 1-byte out-of-bounds read/write traps instantly.",
            },
          },
          {
            term: "Quarantine Pool",
            meaning: {
              bn: "`free()` করা ব্লকগুলো সাথে সাথে নতুন `malloc`-এ পুনঃব্যবহার না করে ASan কিছুক্ষণ poisoned অবস্থায় রাখে, যাতে use-after-free ধরা যায়।",
              en: "ASan delays reuse of freed chunks while keeping their shadow bytes poisoned so dangling-pointer accesses fail reliably.",
            },
          },
          {
            term: "Happens-Before (TSan)",
            meaning: {
              bn: "mutex বা atomic release/acquire দিয়ে নির্ধারিত অর্ডারিং; এই সম্পর্ক ছাড়া দুটি থ্রেড একই ঠিকানা (যার অন্তত একটি write) ছুঁলে TSan ডেটা রেস ধরে।",
              en: "Partial order induced by locks and atomics; conflicting unsynchronized accesses without a happens-before edge trigger a TSan race report.",
            },
          },
          {
            term: "VEX IR (Valgrind)",
            meaning: {
              bn: "Valgrind রানটাইমে মেশিন কোডকে প্ল্যাটফর্ম-নিরপেক্ষ ইন্টারমিডিয়েট রিপ্রেজেন্টেশনে ভেঙে প্রতিটি বিটের shadow definedness যোগ করে চালায়।",
              en: "Valgrind's dynamic binary translation IR that lets tools inject arbitrary checks without recompiling the target binary.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "নীরব দুর্নীতি: সোর্স দেখে নিরাপদ মনে হলেও ১-বাইট OOB!",
          en: "Silent Corruption: A 1-Element Heap Overflow That 'Looks Fine'",
        },
        intro: {
          bn: "লুপ কন্ডিশনে `<` এর বদলে `<=` লেখা খুবই সাধারণ ভুল। সাধারণ `gcc -O2` কোনো অভিযোগ ছাড়াই প্রিন্ট করতে পারে, কিন্তু ASan প্রথম অ্যাটেম্পটেই লাইন নম্বরসহ ধরে ফেলে।",
          en: "An off-by-one `<=` loop frequently passes casual runs by corrupting allocator padding. ASan turns it into an exact crash report.",
        },
        lang: "c",
        code: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *nums = malloc(4 * sizeof(*nums));
    if (!nums) return 1;

    for (size_t i = 0; i <= 4; i++) { /* BUG: writes nums[4]! */
        nums[i] = (int)(i * 10);
    }
    printf("last=%d\\n", nums[3]);
    free(nums);
    return 0;
}`,
        output: `==18421==ERROR: AddressSanitizer: heap-buffer-overflow on address 0x502000000020
WRITE of size 4 at 0x502000000020 thread T0
    #0 0x55a1b2c01219 in main main.c:9
0x502000000020 is located 0 bytes after 16-byte region [0x502000000010,0x502000000020)
SUMMARY: AddressSanitizer: heap-buffer-overflow main.c:9 in main`,
        whyItFailed: [
          {
            bn: "`malloc(4 * sizeof(int))` ঠিক ১৬ বাইট (`[0x...10, 0x...20)`) বরাদ্দ করেছে; `i == 4`-এ `nums[4]` ঠিক শেষের ০ বাইট পরের redzone-এ লিখেছে।",
            en: "The allocation spans `[0x...10, 0x...20)`; `i == 4` writes 4 bytes starting at `0 bytes after` the region—straight into ASan's right redzone.",
          },
          {
            bn: "ASan ছাড়া এই লেখাটি allocator padding বা পরের chunk-এর header চুপিচুপি নষ্ট করে দিত, যা হাজার লাইন পরে অদ্ভুত segfault ঘটাতো।",
            en: "Without ASan this corrupts allocator padding or the next chunk header, surfacing miles away as an unrelated crash.",
          },
          {
            bn: "`-g -fno-omit-frame-pointer` থাকার কারণেই রিপোর্টে স্পষ্ট `main.c:9` লাইন নম্বর এসেছে।",
            en: "Keeping `-g -fno-omit-frame-pointer` guarantees clean, accurate stack frames (`main.c:9`).",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: CI-এর ডিফল্ট ASan + UBSan বিল্ড কমান্ড",
            en: "Step 1: Default ASan + UBSan CI Compile Flags",
          },
          explain: {
            bn: "`-O1` রাখলে স্পিড ভালো থাকে ও `-fno-omit-frame-pointer` ফ্রেম পয়েন্টার সংরক্ষণ করে যাতে stack trace নিখুঁত হয়।",
            en: "Pairing `-O1 -g -fno-omit-frame-pointer` keeps tests fast while producing reliable stack traces for both ASan and UBSan.",
          },
          lang: "c",
          code: `/* Compile & run command:
 * gcc -std=c17 -Wall -Wextra -g -O1 -fno-omit-frame-pointer \\
 *     -fsanitize=address,undefined -fno-sanitize-recover=all \\
 *     app.c -o app_asan
 * ASAN_OPTIONS=detect_stack_use_after_return=1:abort_on_error=1 ./app_asan
 */
#include <stdio.h>
int main(void) {
    printf("ASan+UBSan enabled\\n");
    return 0;
}`,
          output: `ASan+UBSan enabled`,
          breakdown: [
            {
              bn: "`detect_stack_use_after_return=1` কোনো ফাংশন থেকে বেরিয়ে যাওয়ার পর লোকাল ভ্যারিয়েবলের ঠিকানা ফেরত দিলেও (dangling stack pointer) ধরে।",
              en: "`detect_stack_use_after_return=1` allocates fake stack frames so returning `&local` traps on dereference.",
            },
            {
              bn: "`-fno-sanitize-recover=all` নিশ্চিত করে যে প্রথম UB-তেই প্রোগ্রাম নন-জিরো কোডে বন্ধ হবে।",
              en: "`-fno-sanitize-recover=all` turns every UBSan diagnostic into an immediate process failure for CI gates.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: TSan দিয়ে কনকারেন্ট ডেটা রেস ধরা",
            en: "Step 2: Catching a Data Race With ThreadSanitizer",
          },
          explain: {
            bn: "দুটি থ্রেড সাধারণ `int counter++` করলে read-modify-write অ্যাটমিক নয়; সাধারণ রানে উত্তর ঠিক দেখালেও TSan এক রানেই ডেটা রেস ফাঁস করে।",
            en: "Two threads incrementing a plain `int` create a non-atomic RMW race. Even if the final count looks right, TSan catches the missing happens-before edge immediately.",
          },
          lang: "c",
          code: `#include <pthread.h>
#include <stdio.h>

static int counter = 0; /* BUG: unsynchronized shared write */

static void *worker(void *arg) {
    (void)arg;
    for (int i = 0; i < 1000; i++) counter++;
    return NULL;
}

int main(void) {
    pthread_t t1, t2;
    pthread_create(&t1, NULL, worker, NULL);
    pthread_create(&t2, NULL, worker, NULL);
    pthread_join(t1, NULL);
    pthread_join(t2, NULL);
    printf("counter=%d\\n", counter);
    return 0;
}`,
          output: `WARNING: ThreadSanitizer: data race (pid=19044)
  Write of size 4 at 0x55d8f0204010 by thread T2:
    #0 worker race.c:8
  Previous write of size 4 at 0x55d8f0204010 by thread T1:
    #0 worker race.c:8
SUMMARY: ThreadSanitizer: data race race.c:8 in worker`,
          breakdown: [
            {
              bn: "সমাধান: `pthread_mutex_t` লক অথবা `_Atomic int counter` ও `atomic_fetch_add_explicit(&counter, 1, memory_order_relaxed)` ব্যবহার করো।",
              en: "Fix by guarding `counter` with a `pthread_mutex_t` or promoting it to `_Atomic int`.",
            },
            {
              bn: "TSan সবসময় `-fsanitize=thread -g -O1 -pthread` দিয়ে আলাদা বাইনারিতে চালাবে।",
              en: "Compile TSan in its own preset (`-fsanitize=thread -g -O1 -pthread`), never combined with ASan.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: Valgrind Memcheck (zero-recompile + origin tracking)",
            en: "Step 3: Valgrind Memcheck for Uninitialized Reads & Leaks",
          },
          explain: {
            bn: "ASan uninitialized memory read ধরে না! Valgrind Memcheck `--track-origins=yes` দিয়ে কোথা থেকে অ-ইনিশিয়ালাইজড বাইট এসেছে তা সরাসরি দেখিয়ে দেয়।",
            en: "Standard ASan does not track uninitialized reads (that requires MSan on Clang/Linux). Valgrind Memcheck flags uninitialized branches and prints the allocation origin.",
          },
          lang: "c",
          code: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *p = malloc(sizeof(*p)); /* uninitialized! */
    if (!p) return 1;
    if (*p == 42) {              /* conditional jump on uninit value */
        printf("lucky\\n");
    }
    /* BUG: free(p) omitted -> definitely lost */
    return 0;
}`,
          output: `==20102== Conditional jump or move depends on uninitialised value(s)
==20102==    at 0x10917E: main (uninit.c:7)
==20102==  Uninitialised value was created by a heap allocation
==20102==    at 0x4846828: malloc (vg_replace_malloc.c:446)
==20102==    by 0x109166: main (uninit.c:5)
==20102== definitely lost: 4 bytes in 1 blocks`,
          breakdown: [
            {
              bn: "`malloc`-এর বদলে `calloc` ব্যবহার করলে শূন্য-ইনিশিয়ালাইজড মেমোরি পাওয়া যায়।",
              en: "Use `calloc` or explicit assignment so every byte has a defined value before branching.",
            },
            {
              bn: "`--error-exitcode=1` ফ্ল্যাগ যোগ করলে CI-তে Valgrind-ও লিক বা এরর পেলে বিল্ড ফেল করাবে।",
              en: "Pass `--leak-check=full --show-leak-kinds=all --track-origins=yes --error-exitcode=1` in CI.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: Massif ও Cachegrind দিয়ে পারফরম্যান্স ও হিপ প্রোফাইলিং",
            en: "Step 4: Profiling Heap Peaks (Massif) & Cache Misses (Cachegrind)",
          },
          explain: {
            bn: "বাগ ফিক্সের পরেও প্রোগ্রাম কেন ধীর বা বেশি RAM খায় তা বুঝতে Valgrind-এর অন্য দুটি টুল দুর্দান্ত।",
            en: "Beyond correctness, Valgrind ships two essential profiling tools for memory footprints and CPU cache locality.",
          },
          lang: "c",
          code: `/* Heap profile over time:
 *   valgrind --tool=massif --massif-out-file=massif.out ./app
 *   ms_print massif.out
 *
 * L1/LL cache & branch misprediction profile:
 *   valgrind --tool=cachegrind --branch-sim=yes ./app
 *   cg_annotate cachegrind.out.<pid>
 */
#include <stdio.h>
int main(void) {
    printf("Profiled with Massif / Cachegrind\\n");
    return 0;
}`,
          output: `Profiled with Massif / Cachegrind`,
          breakdown: [
            {
              bn: "Massif দেখায় কোন কল-স্ট্যাক সময়ের সাথে পিক মেমোরি তৈরি করেছে (memory bloat, যেটা leak নয় কিন্তু OOM করায়)।",
              en: "Massif isolates temporary memory spikes and fragmentation that leak detectors never flag.",
            },
            {
              bn: "Cachegrind হার্ডওয়্যার পারফ কাউন্টার ছাড়াই (যেমন VM/container-এ) নির্ধারক L1d/LL miss সংখ্যা দেয়।",
              en: "Cachegrind gives deterministic cache and branch-miss counts even inside containers lacking hardware perf counters.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "Sanitizer ও Valgrind ফ্ল্যাগে ৪টি সাধারণ বিভ্রান্তি",
          en: "4 Flag & Output Traps to Watch For",
        },
        items: [
          {
            symbol: "-fsanitize=address,undefined",
            context: { bn: "GCC/Clang কম্পাইল ও লিংক দুই ধাপেই ফ্ল্যাগ দিতে হবে", en: "Must be passed to both compile and link commands" },
            meaning: {
              bn: "শুধু `.o` কম্পাইলে ফ্ল্যাগ দিয়ে লিংক স্টেপে বাদ দিলে `undefined reference to __asan_init` এরর আসবে।",
              en: "Passing sanitizer flags only during compilation causes unresolved `__asan_*` / `__ubsan_*` linker errors.",
            },
          },
          {
            symbol: "detect_leaks=1 (LSan)",
            context: { bn: "Linux ASan ডিফল্টভাবে LeakSanitizer চালু করে", en: "Enabled automatically by ASan on Linux" },
            meaning: {
              bn: "কিন্তু macOS-এ বা gdb-র ভেতরে কখনো আলাদাভাবে `ASAN_OPTIONS=detect_leaks=1` অথবা `detect_leaks=0` সেট করতে হয়।",
              en: "LSan runs inside ASan on Linux by default, but may be disabled under ptrace/debuggers unless configured explicitly.",
            },
          },
          {
            symbol: "-O0 vs -O1/-O2",
            context: { bn: "Sanitizer ও Valgrind চালানোর সময় অপ্টিমাইজেশন লেভেল", en: "Optimization choice during dynamic verification" },
            meaning: {
              bn: "`-O2`-এ কম্পাইলার কিছু UB আগেই সরিয়ে ফেলতে পারে বা স্ট্যাক ফ্রেম ইনলাইন করতে পারে; তাই `-O1 -g -fno-omit-frame-pointer` সেরা ভারসাম্য।",
              en: "`-O1 -g -fno-omit-frame-pointer` balances runtime speed, accurate stack traces, and minimal dead-code elimination of bugs.",
            },
          },
          {
            symbol: "still reachable vs definitely lost",
            context: { bn: "Valgrind Memcheck লিক সারাংশ", en: "Valgrind Memcheck leak classification" },
            meaning: {
              bn: "`definitely lost` মানে পয়েন্টার হারিয়ে যাওয়া আসল লিক; `still reachable` মানে গ্লোবাল পয়েন্টার এখনো ঠিকানা ধরে রেখেছে (যেমন glibc বা static cache)।",
              en: "`definitely lost` indicates a genuine unreachable leak; `still reachable` means a global still points to the block at exit.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "(addr >> 3) + offset",
          type: "uintptr_t",
          value: "shadow_byte_addr",
          explanation: {
            bn: "ASan-এর মূল ঠিকানা রূপান্তর: প্রতিটি ৮-বাইট অ্যালাইন্ড ব্লক ১টি shadow বাইটে ম্যাপ হয় (মান `0` = পুরো ৮ বাইট বৈধ, `1..7` = প্রথম k বাইট বৈধ, `< 0` = poisoned)।",
            en: "ASan's core shadow lookup mapping every 8-byte aligned word to 1 metadata byte (`0` = all valid, `1..7` = partial, negative = poisoned).",
          },
        },
        {
          expr: "ASAN_OPTIONS=abort_on_error=1",
          type: "env var",
          value: "core dump on hit",
          explanation: {
            bn: "ডিফল্ট exit()-এর বদলে `SIGABRT` পাঠায় যাতে GDB/core dump সাথে সাথে ASan এরর সাইটে থামে।",
            en: "Forces `SIGABRT` instead of `_exit(1)` so debuggers and core dumps capture the exact failing frame.",
          },
        },
        {
          expr: "TSAN_OPTIONS=halt_on_error=1",
          type: "env var",
          value: "fail fast on race",
          explanation: {
            bn: "প্রথম ডেটা রেস দেখেই প্রোগ্রাম নন-জিরো কোডে বন্ধ করে — CI-তে কখনো কোনো রেস লুকিয়ে পাস করতে পারে না।",
            en: "Terminates immediately on the first detected data race, preventing flaky CI passes.",
          },
        },
        {
          expr: "valgrind --track-origins=yes",
          type: "CLI flag",
          value: "origin stack trace",
          explanation: {
            bn: "কোন `malloc` বা stack frame থেকে uninitialized বাইট জন্ম নিয়েছে তা দেখায় (খরচ ~২× বাড়তি, কিন্তু ডিবাগিং ১০× দ্রুত করে)।",
            en: "Records where every uninitialized byte originated so Memcheck prints both the use site and the creation site.",
          },
        },
      ],
      traps: [
        {
          title: {
            bn: "ফাঁদ ১: ASan-এ signed overflow ধরার আশা করা",
            en: "Trap 1: Expecting ASan Alone to Catch Signed Overflow or Bad Shifts",
          },
          severity: "crash",
          lang: "c",
          incorrectCode: `/* Compiled ONLY with -fsanitize=address */
#include <limits.h>
#include <stdio.h>
int main(void) {
    int x = INT_MAX;
    x = x + 1; /* ASan is SILENT here! */
    printf("%d\\n", x);
    return 0;
}`,
          errorOutput: `-2147483648  (no ASan error! Compiler assumes signed overflow never happens under -O2)`,
          correctCode: `/* Compiled with -fsanitize=address,undefined -fno-sanitize-recover=all */
#include <limits.h>
#include <stdio.h>
int main(void) {
    int x = INT_MAX;
    if (x < INT_MAX) x = x + 1;
    printf("%d\\n", x);
    return 0;
}`,
          explanation: {
            bn: "ASan শুধু মেমোরি অ্যাক্সেস বাউন্ড ও লাইফটাইম চেক করে; অ্যারিথমেটিক বা শিফট UB ধরতে সবসময় `-fsanitize=undefined` যোগ করতে হবে।",
            en: "ASan guards memory boundaries and lifetimes only; arithmetic and shift UB require `-fsanitize=undefined`.",
          },
        },
        {
          title: {
            bn: "ফাঁদ ২: Valgrind আর ASan একই বাইনারিতে চালানো",
            en: "Trap 2: Running Valgrind on an ASan-Instrumented Binary",
          },
          severity: "perf",
          lang: "c",
          incorrectCode: `/* gcc -fsanitize=address main.c -o app_asan
 * valgrind ./app_asan
 */
int main(void) { return 0; }`,
          errorOutput: `==ERROR: AddressSanitizer failed to allocate 0xdfff0001000 bytes of LargeMmapAllocator (error code: 12)
ASan cannot reserve its 16TB shadow space inside Valgrind's virtual address map!`,
          correctCode: `/* Build TWO separate artifacts:
 *   gcc -g -O1 -fno-omit-frame-pointer -fsanitize=address,undefined main.c -o app_asan
 *   gcc -g -O1 main.c -o app_dbg && valgrind --leak-check=full ./app_dbg
 */
int main(void) { return 0; }`,
          explanation: {
            bn: "ASan শুরুতেই বিশাল ভার্চুয়াল shadow region `mmap` করতে চায়, যা Valgrind-এর নিজের ভার্চুয়াল মেমোরি ম্যাপের সাথে সংঘর্ষ করে। Valgrind সবসময় সাধারণ (uninstrumented) `-g -O1` বাইনারিতে চালাও।",
            en: "ASan reserves huge virtual shadow address ranges that collide with Valgrind's own address-space layout; always run Valgrind on a clean `-g -O1` binary.",
          },
        },
        {
          title: {
            bn: "ফাঁদ ৩: CI-তে `ASAN_OPTIONS` / `ubsan` রিটার্ন কোড না চেক করা",
            en: "Trap 3: UBSan Printing a Warning While Returning Exit Code 0",
          },
          severity: "security",
          lang: "c",
          incorrectCode: `/* gcc -fsanitize=undefined main.c -o app && ./app */
#include <stdint.h>
int main(void) {
    int32_t s = 1;
    volatile int32_t bad = s << 32; /* warns, continues, returns 0! */
    (void)bad;
    return 0;
}`,
          errorOutput: `main.c:5:30: runtime error: shift exponent 32 is too large for 32-bit type 'int32_t'
(Process exit status: 0 -> CI pipeline stays GREEN!)`,
          correctCode: `/* gcc -fsanitize=undefined -fno-sanitize-recover=all main.c -o app */
#include <stdint.h>
int main(void) {
    uint32_t s = 1u;
    int shift = 31;
    volatile uint32_t ok = (shift >= 0 && shift < 32) ? (s << shift) : 0u;
    (void)ok;
    return 0;
}`,
          explanation: {
            bn: "ডিফল্টে UBSan recoverable মোডে চলে — এরর stdout/stderr-এ লিখে exit 0 দেয়। `-fno-sanitize-recover=all` বা `UBSAN_OPTIONS=halt_on_error=1:print_stacktrace=1` বাধ্যতামূলক করো।",
            en: "UBSan defaults to printing and continuing with exit code 0; pass `-fno-sanitize-recover=all` and `UBSAN_OPTIONS=print_stacktrace=1` so CI fails immediately.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "প্রোডাকশন CI স্যানিটাইজার ম্যাট্রিক্স",
          en: "Production CI Sanitizer Matrix",
        },
        intro: {
          bn: "SQLite, LLVM ও Linux-স্টাইল প্রজেক্টগুলো আলাদা আলাদা CI জবে সব বাগ ক্লাস কভার করে।",
          en: "High-reliability C repositories split dynamic verification across orthogonal build presets so no sanitizer interferes with another.",
        },
        blocks: [
          {
            title: {
              bn: "CMake/Makefile-এ ৪টি স্ট্যান্ডার্ড জব",
              en: "The Four Orthogonal Verification Jobs",
            },
            body: {
              bn: "১) `asan-ubsan`: প্রতিটি PR-এ দ্রুত মেমোরি + UB চেক। ২) `tsan`: সব মাল্টিথ্রেডেড ও লক-ফ্রি টেস্ট। ৩) `valgrind`: নাইটলি বিল্ডে uninitialized read ও leak ক্লাসিফিকেশন। ৪) `fuzzer + asan`: libFuzzer দিয়ে পার্সার ইনপুট ফাজিং।",
              en: "1) `asan-ubsan` on every PR (~2x), 2) `tsan` on all concurrent tests (~5-15x), 3) `valgrind` nightly for uninitialized reads and unmodified dependencies, 4) `libFuzzer + ASan` on untrusted input parsers.",
            },
            lang: "c",
            code: `/* Example Makefile targets:
 * test-asan:
 *   gcc -std=c17 -g -O1 -fno-omit-frame-pointer \\
 *       -fsanitize=address,undefined -fno-sanitize-recover=all $(SRC) -o build/asan
 *   ASAN_OPTIONS=strict_string_checks=1:detect_stack_use_after_return=1 \\
 *   UBSAN_OPTIONS=print_stacktrace=1:halt_on_error=1 ./build/asan
 *
 * test-tsan:
 *   gcc -std=c17 -g -O1 -pthread -fsanitize=thread $(SRC) -o build/tsan
 *   TSAN_OPTIONS=halt_on_error=1:second_deadlock_stack=1 ./build/tsan
 */`,
          },
        ],
        checklist: [
          {
            bn: "প্রতিটি PR-এ `-fsanitize=address,undefined -fno-sanitize-recover=all` চালু আছে।",
            en: "Every PR runs `-fsanitize=address,undefined -fno-sanitize-recover=all`.",
          },
          {
            bn: "মাল্টিথ্রেডেড মডিউলগুলো আলাদা `tsan` CI জবে `halt_on_error=1` সহ টেস্ট হয়।",
            en: "Concurrent modules run in a dedicated `tsan` CI job with `halt_on_error=1`.",
          },
          {
            bn: "Valgrind সবসময় অ-ইন্সট্রুমেন্টেড (`-g -O1`) বাইনারিতে `--track-origins=yes --error-exitcode=1` সহ চলে।",
            en: "Valgrind runs on an uninstrumented `-g -O1` build with `--track-origins=yes --error-exitcode=1`.",
          },
          {
            bn: "আনট্রাস্টেড পার্সার ইনপুট ফাজিং-এ ASan যুক্ত থাকে (e.g. libFuzzer বা AFL++)।",
            en: "Untrusted parsers are fuzzed with ASan enabled (libFuzzer/AFL++).",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "অনুশীলন: Stack Use-After-Return ধরা ও ফিক্স করা",
          en: "Practice: Catch & Fix a Dangling Stack Pointer With ASan",
        },
        prompt: {
          bn: "একটি ফাংশন `const char *make_label(int id)` লেখো যা ভুল করে লোকাল অ্যারে `char buf[32]`-এর পয়েন্টার ফেরত দেয়। ASan (`detect_stack_use_after_return=1`) দিয়ে তা ফাটিয়ে দেখো এবং তারপর caller-supplied buffer `(char *out, size_t cap)` দিয়ে নিরাপদ ভার্সন লেখো।",
          en: "Trigger `stack-use-after-return` by returning a local `char buf[32]` from a helper under `ASAN_OPTIONS=detect_stack_use_after_return=1`, then refactor it to a caller-owned output buffer.",
        },
        hint: {
          bn: "ফাংশনের ভেতর মেমোরি বরাদ্দ না করে কলার থেকে `(char *out, size_t out_cap)` নাও এবং `snprintf` দিয়ে ফরম্যাট করো।",
          en: "Pass `(char *out, size_t out_cap)` from the caller and write with `snprintf`.",
        },
        lang: "c",
        sampleSolution: `#include <stdio.h>

static int make_label(int id, char *out, size_t out_cap) {
    if (!out || out_cap == 0) return -1;
    int n = snprintf(out, out_cap, "worker-%d", id);
    return (n >= 0 && (size_t)n < out_cap) ? 0 : -1;
}

int main(void) {
    char label[32];
    if (make_label(7, label, sizeof(label)) == 0) {
        printf("%s\\n", label);
    }
    return 0;
}`,
      },
      nextBridge: {
        text: {
          bn: "Sanitizer রিপোর্ট বা Valgrind এরর পেয়েছ — এখন ক্র্যাশের সময় মেমোরি, রেজিস্টার, watchpoint ও core dump খুলে পোস্ট-মর্টেম ইনভেস্টিগেশন করার পালা!",
          en: "Once a sanitizer or crash points you to a suspicious line, step into GDB/LLDB, core dumps, `strace`, and static analysis to inspect every register and syscall.",
        },
        nextSlug: "c-gdb-lldb-static-analysis",
        nextTitle: {
          bn: "GDB/LLDB, Core Dumps, `strace` ও Static Analysis",
          en: "GDB/LLDB, Core Dumps, `strace` & Static Analysis",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 59: GDB/LLDB, Core Dumps, strace & Compile-Time Static Analysis
  // =========================================================================
  {
    slug: "c-gdb-lldb-static-analysis",
    stageId: 1,
    order: 59,
    cCurriculumTier: 4,
    codeMode: "c-only",
    title: {
      bn: "GDB/LLDB, Core Dumps, `strace` ও Static Analysis (`-fanalyzer`, `clang-tidy`)",
      en: "GDB/LLDB, Core Dumps, `strace` & Static Analysis (`-fanalyzer`, `clang-tidy`)",
    },
    shortTitle: {
      bn: "GDB, Core Dump ও Static Analysis",
      en: "GDB, Core Dumps & Static Analysis",
    },
    summary: {
      bn: "`-g -O0` বনাম `-Og` ডিবাগ সিম্বল, GDB/LLDB ব্রেকপয়েন্ট, `bt`/`frame`, হার্ডওয়্যার `watch`point, পোস্ট-মর্টেম core dump অ্যানালাইসিস, `strace` সিস্টেম-কল ট্রেসিং এবং CI-তে GCC `-fanalyzer` ও `clang-tidy` ব্যবহার শিখো।",
      en: "Debug production-grade C with `-g -O0/-Og`, GDB/LLDB breakpoints, `bt`/`frame`, hardware watchpoints, post-mortem core dumps, `strace` syscall tracing, and CI static analysis via GCC `-fanalyzer` and `clang-tidy`.",
    },
    readMinutes: 20,
    difficulty: "Advanced",
    prerequisites: ["c-sanitizers-valgrind"],
    whyItMatters: {
      bn: "প্রোডাকশনের প্রতিটি বাগ রিপ্রডিউস করা যায় না — আর প্রতি ১০ লাইনে `printf` যোগ করে ডিবাগিং মানে অন্ধকারে হাতড়ে বেড়ানো। GDB/LLDB, core dump, `strace` ও স্ট্যাটিক অ্যানালাইসিস জানা থাকলে একটি মাত্র ক্র্যাশ ডাম্প থেকেই ৫ মিনিটে রুট-কজ বের করা যায়।",
      en: "Scattering `printf` statements breaks under Heisenbugs and fails completely on a production crash that happens once a week. Post-mortem core dumps, hardware watchpoints, syscall traces, and static analyzers cut hours of guesswork down to minutes.",
    },
    mentalModel: {
      heading: {
        bn: "ডিবাগার = সময় থামানো এক্স-রে; Core Dump = ক্র্যাশের ফ্লাইট রেকর্ডার",
        en: "The Debugger Is a Time-Frozen X-Ray; a Core Dump Is the Black-Box Recorder",
      },
      paragraphs: [
        {
          bn: "**Debug Info (`-g`) ও অপ্টিমাইজেশন**: `-g` মেশিন কোডের ঠিকানাগুলোকে সোর্স ফাইল ও লাইন নম্বরের সাথে DWARF টেবিলে যুক্ত করে। `-O0` সব ভ্যারিয়েবল অক্ষত রাখে (সবচেয়ে সহজ ডিবাগিং), আর **`-Og`** ডিবাগিং অভিজ্ঞতা নষ্ট না করেই হালকা অপ্টিমাইজেশন দেয় — বড় প্রজেক্টে এটি GCC-এর পছন্দের ডিবাগ মোড।",
          en: "**`-g` emits DWARF debug tables** mapping machine addresses back to source lines, structs, and locals. `-O0` preserves every variable literally, while **`-Og`** applies safe optimizations that keep stepping linear and variables visible—ideal for daily debugging.",
        },
        {
          bn: "**Hardware Watchpoints (`watch x`)**: CPU-এর ডিবাগ রেজিস্টার (x86-এ `DR0–DR3`) ব্যবহার করে নির্দিষ্ট একটি মেমোরি ঠিকানা বদলালেই **জিরো স্লোডাউনে** প্রোগ্রাম থামিয়ে দেয়! যখন জানা নেই *কোন* ফাংশন একটি গ্লোবাল বা struct ফিল্ডকে নষ্ট করছে, `watch ptr->len` হলো সবচেয়ে দ্রুত অস্ত্র।",
          en: "**Hardware watchpoints (`watch expr`)** program CPU debug registers (`DR0–DR3` on x86-64) to trap at full speed the exact instruction that mutates a watched address—unbeatable for catching mysterious corruption.",
        },
        {
          bn: "**Post-mortem Core Dump ও `strace`**: `ulimit -c unlimited` চালু থাকলে ক্র্যাশের মুহূর্তে OS কার্নেল পুরো প্রসেসের মেমোরি ও রেজিস্টার `core` ফাইলে সেভ করে, যা পরে `gdb ./app core` দিয়ে খোলা যায়। আর কোডের ভেতর নয় বরং OS-এর সাথে কথাবার্তায় (`ENOENT`, `EACCES`, `EPIPE`, ধীর `fsync`) সমস্যা হলে **`strace -f -e trace=file,network ./app`** সাথে সাথে আসল syscall দেখায়। সবশেষে **GCC `-fanalyzer`** ও **`clang-tidy`** কোড *চালানোর আগেই* compile-time path analysis করে leak, double-free ও NULL deref ধরে ফেলে।",
          en: "**Core dumps** freeze a crashing process's memory and registers (`ulimit -c unlimited`, then `gdb ./app core`) for offline forensics. **`strace`** logs every OS syscall and errno (`ENOENT`, `EACCES`, `EPIPE`) at the kernel boundary. And **`gcc -fanalyzer`** plus **`clang-tidy`** run interprocedural path analysis at compile time—catching leaks and NULL dereferences before a binary ever executes.",
        },
      ],
      analogy: {
        bn: "`printf` হলো চলন্ত ট্রেনের বাইরে থেকে ছবি তোলা; GDB হলো ট্রেন থামিয়ে যেকোনো বগির ভেতর ঘুরে দেখা; Core Dump হলো দুর্ঘটনার পর উদ্ধার করা ব্ল্যাক বক্স; `strace` হলো স্টেশন মাস্টারের সাথে ট্রেনের রেডিও কথাবার্তার লগ; আর `-fanalyzer`/`clang-tidy` হলো ট্র্যাক ছাড়ার আগেই ইঞ্জিনিয়ারিং চেকলিস্ট।",
        en: "`printf` peeks through a blurry window; GDB freezes the train so you can inspect any car; a core dump is the flight-data recorder; `strace` records every radio call to the OS kernel; and `-fanalyzer`/`clang-tidy` inspect the blueprints before departure.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে অনুমান করো: `gcc -O2 main.c -o app` দিয়ে বিল্ড করা প্রোগ্রাম GDB-তে চালালে `p count` দিলে কেন প্রায়ই `<optimized out>` দেখায়?",
        en: "Predict first: when inspecting a `-O2` binary in GDB, why does `p count` often print `<optimized out>`?",
      },
      answer: {
        bn: "কারণ `-O2` ভ্যারিয়েবলটিকে মেমোরি বা নির্দিষ্ট রেজিস্টারে না রেখে fold করে ফাংশন জুড়ে ইনলাইন বা মুছে ফেলতে পারে। এজন্য ডিবাগিংয়ের সময় `-g -O0` অথবা `-g -Og` ব্যবহার করা হয় (আর প্রোডাকশন core dump পড়ার সময় `-g -O2` সিম্বল রাখা হয় যাতে অন্তত call stack ও লাইন নম্বর মেলে)।",
        en: "Under `-O2`, the optimizer folds, registers, or eliminates locals whose values are no longer needed. Debug locally with `-g -O0` or `-g -Og`, while still shipping separate `-g` debug info for production `-O2` core dumps.",
      },
    },
    visualizerId: "stack-heap",
    visualizerIntro: {
      bn: "নিচের Stack ও Heap ভিজ্যুয়ালাইজারে দেখো কীভাবে প্রতিটি ফাংশন কল একটি নতুন stack frame তৈরি করে — GDB-র `bt` (backtrace) ও `frame N` মূলত এই ফ্রেমগুলোই একে একে খুলে দেখায়।",
      en: "Watch how nested function calls push frames onto the call stack—GDB's `bt` (backtrace) and `frame N` commands simply walk this exact chain of return addresses and saved locals.",
    },
    codeExample: {
      title: {
        bn: "ডিবাগ ও স্ট্যাটিক অ্যানালাইসিস ফ্রেন্ডলি লিঙ্কড নোড হ্যান্ডলার (C17)",
        en: "GDB Watchpoint & GCC `-fanalyzer` Demo Harness (C17)",
      },
      description: {
        bn: "একটি C17 প্রোগ্রাম যা ক্লিন অবস্থায় `-fanalyzer` ও রানটাইমে পাস করে; `-DDEMO_NULL_DEREF` দিলে `-fanalyzer` কম্পাইল সময়েই সতর্ক করবে এবং GDB-তে `watch session.magic` দিয়ে ঠিক কোন ফাংশন ফিল্ডটি বদলায় তা সাথে সাথে ধরতে পারবে।",
        en: "A runnable C17 program ready for GDB breakpoints/watchpoints, core dump inspection, and compile-time `gcc -fanalyzer`. Define `-DDEMO_NULL_DEREF` to trigger an interprocedural static-analysis warning.",
      },
      c: {
        code: `#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>

typedef struct {
    uint32_t magic;
    int      count;
} Session;

static void corrupt_step(Session *s) {
    /* Try in GDB: watch s->magic */
    s->magic = 0xDEADBEEFu;
}

static Session *create_session(int initial_count) {
    Session *s = malloc(sizeof(*s));
    if (!s) {
        return NULL;
    }
    s->magic = 0xC0FFEE01u;
    s->count = initial_count;
    return s;
}

int main(void) {
    Session *s = create_session(3);
#if defined(DEMO_NULL_DEREF)
    /* gcc -fanalyzer flags dereferencing possibly-NULL 's' here! */
    printf("magic=0x%X\\n", s->magic);
#else
    if (!s) {
        return 1;
    }
    printf("before: magic=0x%X count=%d\\n", s->magic, s->count);
    corrupt_step(s);
    printf("after:  magic=0x%X count=%d\\n", s->magic, s->count);
#endif
    free(s);
    return 0;
}`,
        note: {
          bn: "চেষ্টা করে দেখো: `gdb ./app` খুলে `break main`, `run`, `watch s->magic`, `continue` দাও — সাথে সাথে `corrupt_step` লাইনে থেমে পুরোনো ও নতুন মান দেখাবে। আর `-DDEMO_NULL_DEREF -fanalyzer` দিয়ে দেখো রান না করেই GCC বাগ ধরে ফেলে!",
          en: "Try in GDB: `break main`, `run`, `watch s->magic`, `continue` to pause inside `corrupt_step`. Also recompile with `-DDEMO_NULL_DEREF -fanalyzer` to catch the possible NULL dereference before running.",
        },
        runCmd: "gcc -std=c17 -Wall -Wextra -fanalyzer -g -Og main.c -o app && ./app",
      },
      rust: {
        code: `// This lesson focuses on C debugging with GDB/LLDB, core dumps, strace, and static analysis.
fn main() {
    println!("Switch to the C tab for the runnable C17 debugging example.");
}`,
        note: {
          bn: "এই লেসনটি C-কেন্দ্রিক (`c-only` মোডে Rust ট্যাব লুকানো থাকে)।",
          en: "This lesson is C-focused (hidden under `c-only` mode).",
        },
        runCmd: "rustc main.rs && ./main",
      },
      csharp: {
        code: `// This lesson focuses on C debugging with GDB/LLDB, core dumps, strace, and static analysis.
Console.WriteLine("Switch to the C tab for the runnable C17 debugging example.");`,
        note: {
          bn: "এই লেসনটি C-কেন্দ্রিক (`c-only` মোডে C# ট্যাব লুকানো থাকে)।",
          en: "This lesson is C-focused (hidden under `c-only` mode).",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: {
          bn: "দৈনন্দিন ডিবাগিংয়ে `-g -Og` (বা `-g -O0`), প্রোডাকশনে আলাদা debug symbol",
          en: "Debug Locally With `-g -Og` or `-g -O0`; Keep Split Debug Symbols for Prod",
        },
        detail: {
          bn: "`-g` DWARF টেবিল যুক্ত করে; এতে পারফরম্যান্স কমে না (ফাইলের সাইজ বাড়ে, আলাদা `objcopy --only-keep-debug` করে রাখা যায়)।",
          en: "`-g` adds DWARF metadata without slowing execution; you can strip runtime binaries while archiving debug symbols for core dumps.",
        },
      },
      {
        title: {
          bn: "অজানা মেমোরি পরিবর্তনের জন্য হার্ডওয়্যার `watch`point অপ্রতিদ্বন্দ্বী",
          en: "Use Hardware Watchpoints to Catch Silent Mutations",
        },
        detail: {
          bn: "`watch -l ptr->field` (location watchpoint) এক্সপ্রেশন বদলালে নয়, সরাসরি ওই মেমোরি ঠিকানা বদলালেই থামিয়ে দেয় — পয়েন্টার স্কোপের বাইরে গেলেও কাজ করে!",
          en: "`watch -l ptr->field` watches the resolved memory address directly, trapping even if modified through an alias in another function.",
        },
      },
      {
        title: {
          bn: "Core Dump + `bt full` = প্রোডাকশন পোস্ট-মর্টেম সুপারপাওয়ার",
          en: "Core Dumps + `bt full` Unlock Offline Crash Forensics",
        },
        detail: {
          bn: "`ulimit -c unlimited` চালু করে ক্র্যাশ ফাইল `gdb ./app core` দিয়ে খুললে `bt full` ও `info registers` দিয়ে হুবহু ক্র্যাশের মুহূর্ত দেখা যায়।",
          en: "Enable `ulimit -c unlimited` (or `coredumpctl`) and inspect with `gdb ./app core`, `bt full`, and `info registers`.",
        },
      },
      {
        title: {
          bn: "কম্পাইল সময়েই বাগ ধরতে `-fanalyzer` ও `clang-tidy` CI-তে রাখো",
          en: "Shift Left With GCC `-fanalyzer` and `clang-tidy` in CI",
        },
        detail: {
          bn: "`-fanalyzer` রানটাইম ছাড়াই interprocedural leak, double-free ও NULL deref ধরে; `clang-tidy` কোড স্টাইল, cert/bugprone নিয়ম ও আধুনিকায়ন অটোমেট করে।",
          en: "`-fanalyzer` catches interprocedural leaks/double-frees at compile time; `clang-tidy` enforces `bugprone-*`, `cert-*`, and `clang-analyzer-*` rules in CI.",
        },
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "c-t4-l2-q1",
        question: {
          bn: "একটি ভ্যারিয়েবল `session->state` প্রোগ্রামের ঠিক কোন অজানা লাইনে বদলে যাচ্ছে তা জিরো স্লোডাউনে ধরতে GDB-তে কোন কমান্ড ব্যবহার করবে?",
          en: "Which GDB command pauses execution using CPU debug registers the moment `session->state` is overwritten by unknown code?",
        },
        options: [
          { bn: "`break session->state`", en: "`break session->state`" },
          { bn: "`watch -l session->state`", en: "`watch -l session->state`" },
          { bn: "`strace session->state`", en: "`strace session->state`" },
          { bn: "`list session->state`", en: "`list session->state`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`watch -l` (location watchpoint) `session->state`-এর মেমোরি ঠিকানা CPU-এর hardware watchpoint রেজিস্টারে সেট করে এবং যেকোনো পয়েন্টার অ্যালিয়াস থেকে লেখা হলেই সাথে সাথে থামিয়ে দেয়।",
          en: "`watch -l` binds a hardware watchpoint to the resolved address of `session->state`, trapping any write even through another pointer alias.",
        },
      },
      {
        id: "c-t4-l2-q2",
        question: {
          bn: "Linux সার্ভারে প্রসেসটি `SIGSEGV` খেয়ে বন্ধ হলো, কিন্তু কোনো `core` ফাইল তৈরি হয়নি। সম্ভাব্য প্রথম কারণ কী?",
          en: "A Linux process terminates with `SIGSEGV`, yet no core dump file is produced. What is the first thing to check?",
        },
        options: [
          { bn: "`ulimit -c` এর মান `0` (core dumps disabled) বা `core_pattern` সেটিং", en: "`ulimit -c` is `0` (core dumps disabled) or systemd `coredumpctl`/`core_pattern` redirects it" },
          { bn: "`-fanalyzer` ফ্ল্যাগ দেওয়া হয়নি", en: "`-fanalyzer` was omitted during linking" },
          { bn: "GDB ইনস্টল করা নেই", en: "GDB was not installed when the process crashed" },
          { bn: "C17 স্ট্যান্ডার্ড core dump সমর্থন করে না", en: "C17 forbids core dump generation" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "অনেক Linux শেল ডিফল্টভাবে `ulimit -c 0` রাখে; `ulimit -c unlimited` না করলে কার্নেল core ডাম্প লেখে না (আধুনিক systemd সিস্টেমে `coredumpctl debug` দিয়ে দেখা যায়)।",
          en: "Shells often default to `ulimit -c 0`, suppressing core files; enable `ulimit -c unlimited` or inspect `/proc/sys/kernel/core_pattern` (`coredumpctl`).",
        },
      },
      {
        id: "c-t4-l2-q3",
        question: {
          bn: "তোমার C সার্ভার কোনো এরর মেসেজ ছাড়াই একটি কনফিগ ফাইল খুলতে ব্যর্থ হচ্ছে। কোড রি-কম্পাইল না করে ঠিক কোন ফাইল পাথ ও `errno` ফেরত আসছে তা দেখতে কোন টুল চালাবে?",
          en: "A C binary silently fails to open its config file. Without recompiling, which command reveals the exact path requested and the kernel `errno` returned?",
        },
        options: [
          { bn: "`strace -f -e trace=openat ./server`", en: "`strace -f -e trace=openat ./server`" },
          { bn: "`gcc -fanalyzer ./server`", en: "`gcc -fanalyzer ./server`" },
          { bn: "`objdump -d ./server`", en: "`objdump -d ./server`" },
          { bn: "`clang-tidy ./server`", en: "`clang-tidy ./server`" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "`strace -f -e trace=openat ./server` সরাসরি কার্নেলে পাঠানো প্রতিটি ফাইল-ওপেন syscall এবং তার রিটার্ন ভ্যালু (যেমন `-1 ENOENT (No such file or directory)`) দেখিয়ে দেয়।",
          en: "`strace` intercepts kernel syscalls at runtime, printing exact paths, flags, and errors like `-1 ENOENT` or `EACCES`.",
        },
      },
      {
        id: "c-t4-l2-q4",
        question: {
          bn: "LLDB (macOS/Clang)-এ GDB-র `bt`, `p x`, এবং `watch x` এর সমতুল্য কমান্ডগুলো কী?",
          en: "What are the LLDB equivalents for GDB's `bt`, `p x`, and `watch x`?",
        },
        options: [
          { bn: "`bt`, `p x`, এবং `watchpoint set variable x`", en: "`bt`, `p x`, and `watchpoint set variable x`" },
          { bn: "`trace`, `show x`, এবং `trap x`", en: "`trace`, `show x`, and `trap x`" },
          { bn: "`dump`, `inspect x`, এবং `spy x`", en: "`dump`, `inspect x`, and `spy x`" },
          { bn: "LLDB-তে watchpoint বা backtrace সমর্থিত নয়", en: "LLDB does not support watchpoints or backtraces" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "LLDB সুবিধার জন্য GDB-র জনপ্রিয় alias (`bt`, `p`, `b`, `n`, `s`, `c`) সমর্থন করে; watchpoint সেট করতে `watchpoint set variable x` (বা `wa s v x`) ব্যবহৃত হয়।",
          en: "LLDB supports familiar aliases like `bt` and `p`, and configures watchpoints via `watchpoint set variable x` (or `watchpoint set expression -- addr`).",
        },
      },
      {
        id: "c-t4-l2-q5",
        question: {
          bn: "ASan ও GCC `-fanalyzer`-এর মধ্যে মূল পার্থক্য কী?",
          en: "What is the fundamental difference between AddressSanitizer (ASan) and GCC `-fanalyzer`?",
        },
        options: [
          { bn: "`-fanalyzer` রানটাইম স্লোডাউন ঘটায়, ASan শুধু কম্পাইল সময়ে কাজ করে", en: "`-fanalyzer` adds runtime overhead while ASan runs only at compile time" },
          { bn: "`-fanalyzer` কোড না চালিয়েই compile-time static path analysis করে; ASan রানটাইমে আসল ইনপুট ও এক্সিকিউশনে মেমোরি বাগ ধরে", en: "`-fanalyzer` performs compile-time static path analysis without executing code; ASan instruments the binary to catch real bugs at runtime" },
          { bn: "দুটোই একই জিনিসের ভিন্ন নাম", en: "They are two names for the same tool" },
          { bn: "`-fanalyzer` শুধু C++ কোডে কাজ করে", en: "`-fanalyzer` only works on C++ code" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Static analysis (`-fanalyzer`, `clang-tidy`) কখনো এক্সিকিউট না হওয়া কোড পাথেও (যেমন rare error branch) বাগ ধরতে পারে, কিন্তু সীমিত false positive থাকতে পারে; অন্যদিকে ASan-এ false positive প্রায় শূন্য, তবে শুধু চালানো পাথই পরীক্ষা হয়।",
          en: "Static analyzers inspect unexecuted paths (like rare error handlers) at compile time; dynamic sanitizers have near-zero false positives but only verify executed paths.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Debugging with GDB (Official Manual)",
        author: "GNU Project",
        section: { bn: "Breakpoints, Watchpoints, Core Dumps & Backtraces", en: "Breakpoints, Watchpoints, Core Dumps & Backtraces" },
        isFree: true,
        url: "https://sourceware.org/gdb/documentation/",
      },
      {
        title: "GCC Static Analyzer Options (-fanalyzer)",
        author: "GNU GCC Team",
        section: { bn: "Options That Control Static Analysis", en: "Options That Control Static Analysis" },
        isFree: true,
        url: "https://gcc.gnu.org/onlinedocs/gcc/Static-Analyzer-Options.html",
      },
      {
        title: "Clang-Tidy Documentation",
        author: "LLVM Project",
        section: { bn: "Checks: bugprone-*, cert-*, clang-analyzer-*", en: "Checks: bugprone-*, cert-*, clang-analyzer-*" },
        isFree: true,
        url: "https://clang.llvm.org/extra/clang-tidy/",
      },
      {
        title: "Modern C (3rd Edition)",
        author: "Jens Gustedt",
        section: { bn: "Level 2 — Tooling, Debugging & Diagnostics", en: "Level 2 — Tooling, Debugging & Diagnostics" },
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "ডিবাগিং ও স্ট্যাটিক অ্যানালাইসিসের ৫টি মূল পরিভাষা",
          en: "5 Core Terms Behind Debugging & Static Analysis",
        },
        intro: {
          bn: "কম্পাইল-টাইম থেকে পোস্ট-মর্টেম পর্যন্ত প্রতিটি লেয়ারের টুল একসাথে কীভাবে কাজ করে তা জেনে নাও।",
          en: "These five primitives form the backbone of professional C forensics and CI hygiene.",
        },
        terms: [
          {
            term: "DWARF (-g)",
            meaning: {
              bn: "Linux/Unix-এ কম্পাইলারের তৈরি ডিবাগ ফরম্যাট, যা মেশিন অ্যাড্রেসকে সোর্স ফাইল, লাইন নম্বর ও struct লেআউটের সাথে ম্যাপ করে।",
              en: "The standard debug-info format mapping instruction pointers back to source lines, types, and variable locations.",
            },
          },
          {
            term: "Hardware Watchpoint",
            meaning: {
              bn: "CPU-র বিশেষ ডিবাগ রেজিস্টার (`DR0–DR3` on x86-64) যা নির্দিষ্ট মেমোরি ঠিকানা পড়া বা লেখা হলে সাথে সাথে ডিবাগারে trap করে।",
              en: "CPU debug-register traps that break at zero slowdown the instant a watched memory address is accessed.",
            },
          },
          {
            term: "Core Dump",
            meaning: {
              bn: "প্রসেস fatal সিগন্যালে (যেমন `SIGSEGV`, `SIGABRT`) ক্র্যাশ করলে কার্নেলের সংরক্ষিত পূর্ণ মেমোরি ও রেজিস্টার স্ন্যাপশট।",
              en: "A kernel-saved snapshot of virtual memory, threads, and CPU registers captured at the moment of a fatal signal.",
            },
          },
          {
            term: "strace",
            meaning: {
              bn: "`ptrace`-ভিত্তিক Linux টুল যা প্রোগ্রাম ও কার্নেলের মধ্যকার প্রতিটি সিস্টেম কল (arguments + return value + errno) প্রিন্ট করে।",
              en: "A Linux syscall tracer built on `ptrace` that logs every OS interaction, timing, and `errno` without recompiling.",
            },
          },
          {
            term: "Interprocedural Path Analysis",
            meaning: {
              bn: "GCC `-fanalyzer` ও Clang Static Analyzer ফাংশন কল জুড়ে ভ্যালু স্টেট (uninit, malloc'd, NULL, freed) ট্র্যাক করে সম্ভাব্য বাগ ধরে।",
              en: "Compile-time tracking of abstract states (allocated, NULL, freed, tainted) across function boundaries to flag leaks and UAF before running.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "বড় ভুল: প্রোডাকশন `-O2` ক্র্যাশে `printf` দিয়ে ডিবাগ করার চেষ্টা",
          en: "Debugging Blind: Adding `printf` Instead of Reading the Core Dump",
        },
        intro: {
          bn: "একটি বিরল NULL dereference শুধু লোড বেশি থাকলে ঘটে — `printf` যোগ করলেই টাইমিং বদলে গিয়ে বাগ লুকিয়ে যায় (Heisenbug)। তার বদলে core dump খুললেই ১ সেকেন্ডে আসল লাইন পাওয়া যায়।",
          en: "Inserting `printf` changes timing and hides races. Reading the post-mortem core dump reveals the exact crashing frame and NULL pointer immediately.",
        },
        lang: "c",
        code: `#include <stdio.h>

typedef struct { const char *name; } User;

static void greet(const User *u) {
    printf("Hello, %s\\n", u->name); /* u is NULL in rare prod path! */
}

int main(void) {
    User *u = NULL;
    greet(u);
    return 0;
}`,
        output: `Program terminated with signal SIGSEGV, Segmentation fault.
#0  0x000055c2a1201169 in greet (u=0x0) at crash.c:6
6       printf("Hello, %s\\n", u->name);
(gdb) bt full
#0  greet (u=0x0) at crash.c:6
No locals.
#1  0x000055c2a1201190 in main () at crash.c:11
        u = 0x0`,
        whyItFailed: [
          {
            bn: "`gdb ./app core` খোলার সাথে সাথেই কোনো সোর্স পরিবর্তন ছাড়াই `u=0x0` ও লাইন `crash.c:6` দেখিয়ে দিয়েছে।",
            en: "Opening the core dump identifies `u=0x0` at `crash.c:6` immediately—without recompiling or reproducing.",
          },
          {
            bn: "`bt full` প্রতিটি ফ্রেমের সব লোকাল ভ্যারিয়েবল দেখায়, ফলে `main()`-এ কোন কল-পাথে `u` NULL হয়েছে তা মুহূর্তেই পরিষ্কার হয়।",
            en: "`bt full` dumps locals in every stack frame so you can trace how NULL propagated from caller to callee.",
          },
          {
            bn: "রিলিজ বিল্ডেও `-g` রেখে separate debug symbols আর্কাইভ করলে প্রোডাকশন core dump সবসময় পাঠযোগ্য থাকে।",
            en: "Archiving split `-g` debug symbols for every release guarantees readable post-mortem traces.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: GDB ব্রেকপয়েন্ট, কন্ডিশনাল ব্রেক ও ফ্রেম নেভিগেশন",
            en: "Step 1: Conditional Breakpoints & Stack Frame Navigation",
          },
          explain: {
            bn: "১০,০০০ ইটারেশনের লুপে ৯,৯৯৯ তম বার হাতে `continue` চাপার দরকার নেই — কন্ডিশনাল ব্রেকপয়েন্ট ব্যবহার করো।",
            en: "Skip 9,999 boring iterations with a conditional breakpoint, then walk up/down stack frames to inspect caller state.",
          },
          lang: "c",
          code: `/* Essential GDB session commands:
 *   (gdb) break parser.c:42 if idx == 9999
 *   (gdb) run input.bin
 *   (gdb) bt 10
 *   (gdb) frame 2
 *   (gdb) info locals
 *   (gdb) p *node
 *   (gdb) p/x flags
 */
#include <stdio.h>
int main(void) {
    printf("Conditional break ready\\n");
    return 0;
}`,
          output: `Conditional break ready`,
          breakdown: [
            {
              bn: "`p/x` হেক্সে, `p/t` বাইনারিতে এবং `x/16bx ptr` মেমোরির কাঁচা ১৬টি বাইট দেখায়।",
              en: "`p/x` formats hex, `p/t` formats binary, and `x/16bx ptr` dumps 16 raw bytes at any address.",
            },
            {
              bn: "LLDB-তে প্রায় একই কমান্ড কাজ করে (`br s -f parser.c -l 42 -c 'idx == 9999'`, `bt`, `fr s 2`)।",
              en: "LLDB offers identical power via `br s -c 'expr'` and `fr s N`.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: Watchpoint দিয়ে সাইলেন্ট করাপশন ট্র্যাপ করা",
            en: "Step 2: Trapping Silent Corruption With Hardware Watchpoints",
          },
          explain: {
            bn: "যখন কোনো struct ফিল্ড অপ্রত্যাশিতভাবে বদলে যাচ্ছে, `watch -l` ঠিক যে মেশিন ইনস্ট্রাকশনটি লিখছে সেখানেই প্রোগ্রাম থামিয়ে দেয়।",
            en: "Set a location watchpoint (`watch -l`) on the corrupted byte; the CPU traps immediately on the offending store instruction.",
          },
          lang: "c",
          code: `/* GDB watchpoint workflow:
 *   (gdb) watch -l session->magic
 *   Hardware watchpoint 2: -location session->magic
 *   (gdb) continue
 *   Old value = 3238002177
 *   New value = 3735928559
 *   corrupt_step (s=0x5555555592a0) at main.c:13
 */
#include <stdio.h>
int main(void) {
    printf("Watchpoint trapped exact writer\\n");
    return 0;
}`,
          output: `Watchpoint trapped exact writer`,
          breakdown: [
            {
              bn: "`rwatch` শুধু read-এ এবং `awatch` read বা write দুটোতেই থামে — রেয়ার ডেটা করাপশনে দারুণ কাজের।",
              en: "Use `rwatch` to trap reads and `awatch` to trap either reads or writes.",
            },
            {
              bn: "x86-64-এ একসাথে সাধারণত সর্বোচ্চ ৪টি হার্ডওয়্যার watchpoint থাকে।",
              en: "x86-64 exposes 4 debug address registers (`DR0–DR3`); exceeding them falls back to slow software stepping.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: `strace` দিয়ে কার্নেল বাউন্ডারি ও errno ডিবাগিং",
            en: "Step 3: Tracing Syscalls & Latency With `strace`",
          },
          explain: {
            bn: "অনেক সময় প্রোগ্রাম ক্র্যাশ করে না — শুধু `ENOENT`, `EACCES`, `EAGAIN` বা ধীর `fsync`-এ আটকে থাকে। `strace` সরাসরি OS-এর উত্তর দেখায়।",
            en: "`strace` isolates environment/permission/I/O issues without touching source code or restarting under a debugger.",
          },
          lang: "c",
          code: `/* Practical strace recipes (Linux):
 *   strace -f -e trace=openat,read,write,close ./app
 *   strace -T -e trace=network ./server      # -T prints syscall duration!
 *   strace -c ./app                          # summary table of time & calls
 */
#include <stdio.h>
int main(void) {
    printf("Syscall trace complete\\n");
    return 0;
}`,
          output: `Syscall trace complete`,
          breakdown: [
            {
              bn: "`-f` চাইল্ড থ্রেড ও ফর্ক করা প্রসেসগুলোকেও অনুসরণ করে।",
              en: "`-f` follows forked children and worker threads automatically.",
            },
            {
              bn: "macOS-এ `strace`-এর সমতুল্য হলো `dtruss` (DTrace) অথবা `Instruments`।",
              en: "On macOS, reach for `dtruss` or Instruments instead of Linux `strace`.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: CI-তে GCC `-fanalyzer` ও `clang-tidy` গেট",
            en: "Step 4: Automated Compile-Time Gates (`-fanalyzer` & `clang-tidy`)",
          },
          explain: {
            bn: "`compile_commands.json` জেনারেট করে প্রতিটি ফাইলকে `clang-tidy` ও `-fanalyzer` দিয়ে চেক করলে বাগ কোড রিভিউয়ে পৌঁছানোর আগেই ধরা পড়ে।",
            en: "Generate `compile_commands.json` (e.g., `cmake -DCMAKE_EXPORT_COMPILE_COMMANDS=ON`) so `clang-tidy` checks every translation unit with real compiler flags.",
          },
          lang: "c",
          code: `/* Static analysis CI commands:
 *   gcc -std=c17 -Wall -Wextra -Wpedantic -fanalyzer -Werror=analyzer-double-free -c app.c
 *   clang-tidy app.c -p build/ \\
 *     --checks='bugprone-*,cert-*,clang-analyzer-*,-clang-analyzer-cplusplus*' \\
 *     --warnings-as-errors='*'
 */
#include <stdio.h>
int main(void) {
    printf("Static analysis clean\\n");
    return 0;
}`,
          output: `Static analysis clean`,
          breakdown: [
            {
              bn: "`-fanalyzer` বিশেষ করে file-descriptor leak, double-free, NULL deref ও tainted array index ধরে ফেলে।",
              en: "GCC `-fanalyzer` excels at `FILE*`/fd leaks, double-free, use-after-free, and NULL dereference across calls.",
            },
            {
              bn: "নির্দিষ্ট একটি ওয়ার্নিং দিয়ে শুরু করে ধীরে ধীরে `--warnings-as-errors` বাড়ানো লেগাসি কোডবেসে সবচেয়ে বাস্তবসম্মত।",
              en: "Adopt new checks incrementally via `--warnings-as-errors` on legacy repos to avoid alert fatigue.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "ডিবাগিং ও স্ট্যাটিক অ্যানালাইসিসের ৪টি সূক্ষ্ম ফাঁদ",
          en: "4 Subtle Debugging & Analyzer Pitfalls",
        },
        items: [
          {
            symbol: "<optimized out>",
            context: { bn: "`-O2` বিল্ড GDB-তে খোলার সময়", en: "Inspecting `-O2` locals in GDB" },
            meaning: {
              bn: "কম্পাইলার ভ্যারিয়েবলটি মুছে ফেলেছে বা রেজিস্টারে সরিয়ে দিয়েছে; লোকালি `-g -Og` ব্যবহার করো অথবা প্রোডাকশনে `info registers` / disassembly পড়ো।",
              en: "The compiler optimized away storage for the local; use `-g -Og` for debugging or check `info registers` on release cores.",
            },
          },
          {
            symbol: "watch -l expr",
            context: { bn: "পয়েন্টার-ভিত্তিক watchpoint", en: "Pointer expression watchpoints" },
            meaning: {
              bn: "`-l` ছাড়া `watch p->x` সেট করলে `p` বদলালেও ট্রিগার হয় এবং স্কোপ ছাড়লে ডিলিট হয়ে যায়; `-l` সরাসরি মেমোরি ঠিকানা ধরে রাখে।",
              en: "Without `-l`, GDB tracks the expression `p` and drops the watchpoint when `p` leaves scope; `-l` locks onto the address.",
            },
          },
          {
            symbol: "ulimit -c unlimited",
            context: { bn: "Linux core dump কনফিগারেশন", en: "Enabling core dump creation" },
            meaning: {
              bn: "এটি না থাকলে ক্র্যাশ হলেও core ফাইল তৈরি হবে না; `coredumpctl` সিস্টেমে `/proc/sys/kernel/core_pattern` আগে পরীক্ষা করো।",
              en: "Zero core limit silently discards crash dumps; check both `ulimit -c` and `/proc/sys/kernel/core_pattern`.",
            },
          },
          {
            symbol: "compile_commands.json",
            context: { bn: "`clang-tidy` চালানোর জন্য প্রয়োজনীয় ফাইল", en: "Compilation database for `clang-tidy`" },
            meaning: {
              bn: "সঠিক `-I` include path ও `-D` ম্যাক্রো ছাড়া `clang-tidy` ভুল parse error দেয়; CMake বা `bear -- make` দিয়ে এটি তৈরি করো।",
              en: "Without the exact compiler flags in `compile_commands.json`, `clang-tidy` misses headers and produces bogus errors.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "bt full",
          type: "GDB command",
          value: "stack + locals",
          explanation: {
            bn: "প্রতিটি ফ্রেমের রিটার্ন অ্যাড্রেস, আর্গুমেন্ট এবং লোকাল ভ্যারিয়েবলের মান একসাথে প্রিন্ট করে — core dump বিশ্লেষণের প্রথম কমান্ড।",
            en: "Prints the complete call stack along with every local variable in each frame—the #1 opening command for core dumps.",
          },
        },
        {
          expr: "x/16bx ptr",
          type: "GDB command",
          value: "16 raw hex bytes",
          explanation: {
            bn: "`ptr` থেকে ১৬টি (`16`) বাইট (`b`) হেক্সাডেসিমেলে (`x`) পরীক্ষা করে — struct padding, endianness ও NUL terminator দেখার জন্য দারুণ।",
            en: "Examines 16 individual bytes in hex starting at `ptr`—ideal for checking padding, endianness, and string terminators.",
          },
        },
        {
          expr: "gcc -fanalyzer",
          type: "compiler flag",
          value: "static path check",
          explanation: {
            bn: "কম্পাইল সময়েই interprocedural ডেটাফ্লো গ্রাফ বিশ্লেষণ করে leak, double-free, UAF ও NULL dereference ধরে।",
            en: "Builds an interprocedural state graph at compile time to flag leaks, double-frees, UAF, and possible NULL dereferences.",
          },
        },
        {
          expr: "strace -T -e trace=file ./app",
          type: "CLI command",
          value: "syscall + latency",
          explanation: {
            bn: "শুধু ফাইল-সংশ্লিষ্ট syscall গুলো এবং প্রতিটিতে কার্নেল কত সময় নিয়েছে (`<0.000142>`) তা প্রিন্ট করে।",
            en: "Filters output to filesystem syscalls and appends exact kernel execution time to every call.",
          },
        },
      ],
      traps: [
        {
          title: {
            bn: "ফাঁদ ১: রিলিজ বাইনারি থেকে সিম্বল না রেখেই strip করে ফেলা",
            en: "Trap 1: Stripping Debug Info With No Backup Symbol File",
          },
          severity: "crash",
          lang: "c",
          incorrectCode: `/* gcc -O2 server.c -o server && strip server */
int main(void) { return 0; }`,
          errorOutput: `(gdb) bt
#0  0x000055a12c001189 in ?? ()
#1  0x00007f40b1224083 in __libc_start_main ()`,
          correctCode: `/* Keep split debug info for production core dumps:
 *   gcc -O2 -g server.c -o server
 *   objcopy --only-keep-debug server server.debug
 *   strip --strip-debug --strip-unneeded server
 *   objcopy --add-gnu-debuglink=server.debug server
 */
int main(void) { return 0; }`,
          explanation: {
            bn: "আর্টিফ্যাক্টের সাইজ ছোট রাখতে চাইলে `-g` বাদ দিও না — আলাদা `server.debug` ফাইল হিসেবে সংরক্ষণ করো, যাতে প্রোডাকশন core dump এলেই `?? ()` এর বদলে আসল ফাংশন ও লাইন নম্বর দেখা যায়।",
            en: "Archive split `.debug` files per release build so production core dumps resolve to exact filenames and lines instead of `?? ()`.",
          },
        },
        {
          title: {
            bn: "ফাঁদ ২: `-fanalyzer`-কে স্যানিটাইজারের বিকল্প মনে করা",
            en: "Trap 2: Skipping ASan Because `-fanalyzer` Passed Cleanly",
          },
          severity: "security",
          lang: "c",
          incorrectCode: `/* Runtime index comes from argv/network; -fanalyzer cannot prove bounds */
#include <stdio.h>
#include <stdlib.h>
int main(int argc, char **argv) {
    int table[4] = {10, 20, 30, 40};
    int idx = (argc > 1) ? atoi(argv[1]) : 0;
    printf("%d\\n", table[idx]); /* OOB if argv[1] is "99"! */
    return 0;
}`,
          errorOutput: `gcc -fanalyzer: 0 warnings (dynamic runtime input is unknown at compile time)
At runtime with ./app 99 -> Out-of-bounds read!`,
          correctCode: `#include <errno.h>
#include <stdio.h>
#include <stdlib.h>
int main(int argc, char **argv) {
    int table[4] = {10, 20, 30, 40};
    long idx = 0;
    if (argc > 1) {
        char *end = NULL;
        errno = 0;
        idx = strtol(argv[1], &end, 10);
        if (errno != 0 || end == argv[1] || *end != '\\0' || idx < 0 || idx >= 4) {
            fprintf(stderr, "invalid index\\n");
            return 1;
        }
    }
    printf("%d\\n", table[idx]);
    return 0;
}`,
          explanation: {
            bn: "স্ট্যাটিক অ্যানালাইসিস ও ডাইনামিক স্যানিটাইজার একে অপরের পরিপূরক — ডাইনামিক ইনপুট-ভিত্তিক বাগ ধরতে বাউন্ড চেক ও ASan/fuzzing দুটোই দরকার।",
            en: "Static analysis cannot prove arbitrary runtime inputs safe; pair `-fanalyzer` with explicit validation and ASan/fuzzing.",
          },
        },
        {
          title: {
            bn: "ফাঁদ ৩: ভুল পয়েন্টার টাইপে `watch` দিয়ে স্কোপের বাইরে হারিয়ে যাওয়া",
            en: "Trap 3: Watching `p->field` Without `-l` Across Pointer Reassignment",
          },
          severity: "crash",
          lang: "c",
          incorrectCode: `/* In GDB:
 *   (gdb) watch s->magic
 * When 's' goes out of scope or another function modifies the struct via alias 'q',
 * a non-location watchpoint may trigger falsely or delete itself.
 */
typedef struct { int magic; } S;
static void alias_write(S *q) { q->magic = 0; }`,
          errorOutput: `Watchpoint 1 deleted because the program has left the block in which its expression is valid.`,
          correctCode: `/* In GDB:
 *   (gdb) watch -l s->magic
 *   (gdb) continue
 * Traps the exact line inside alias_write(q)!
 */
typedef struct { int magic; } S;
static void alias_write(S *q) { q->magic = 0; }`,
          explanation: {
            bn: "`watch -l s->magic` সরাসরি হিপ অ্যাড্রেসটি (`&(s->magic)`) CPU রেজিস্টারে বসায়, তাই অন্য ফাংশন থেকে `q->magic` লিখলেও এটি সাথে সাথে ধরে ফেলে।",
            en: "`watch -l` evaluates the target address once and traps writes through any pointer alias across any call frame.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "প্রোডাকশন রিভার্স-ইঞ্জিনিয়ারিং ও ডিবাগ ওয়ার্কফ্লো",
          en: "Production Crash-Triage Workflow",
        },
        intro: {
          bn: "কোনো C সার্ভিস প্রোডাকশনে ক্র্যাশ করলে Top 1% ইঞ্জিনিয়ারের প্রথম ৬০ সেকেন্ডের চেকলিস্ট।",
          en: "Follow a repeatable 60-second checklist when triaging an unfamiliar C crash dump.",
        },
        blocks: [
          {
            title: {
              bn: "৫-কমান্ড GDB পোস্ট-মর্টেম রেসিপি",
              en: "The 5-Command Post-Mortem Recipe",
            },
            body: {
              bn: "প্রথমে `gdb -batch` দিয়ে সব থ্রেডের স্ট্যাক (`thread apply all bt`) নিয়ে নাও যাতে ডেডলক বা ক্র্যাশ থ্রেড আলাদা করা যায়; তারপর `info registers` ও `x/10i $rip` দেখে আসল ফল্টিং ইনস্ট্রাকশন ও NULL/poisoned ঠিকানা নিশ্চিত করো।",
              en: "Inspect all threads first (`thread apply all bt`), then check `bt full`, `info registers`, and `x/10i $rip` to confirm whether a register held NULL, freed poison (`0x5a5a...`), or a misaligned address.",
            },
            lang: "c",
            code: `/* Non-interactive crash summary from a core file:
 *   gdb -batch \\
 *     -ex "thread apply all bt" \\
 *     -ex "bt full" \\
 *     -ex "info registers" \\
 *     -ex "x/10i $rip" \\
 *     ./server ./core.12345
 */`,
          },
        ],
        checklist: [
          {
            bn: "রিলিজ বিল্ডে split `.debug` সিম্বল আর্কাইভ করা হয় (কখনো অন্ধভাবে strip নয়)।",
            en: "Release builds archive split `.debug` symbol files alongside stripped binaries.",
          },
          {
            bn: "CI-তে `compile_commands.json` তৈরি করে GCC `-fanalyzer` এবং `clang-tidy` চালানো হয়।",
            en: "CI generates `compile_commands.json` and enforces GCC `-fanalyzer` and `clang-tidy` checks.",
          },
          {
            bn: "লোকাল ডিবাগিংয়ে `-g -Og` (বা `-g -O0`) এবং হার্ডওয়্যার `watch -l` ব্যবহারের অভ্যাস আছে।",
            en: "Local debugging uses `-g -Og` (or `-O0`) and `watch -l` instead of guesswork `printf` spam.",
          },
          {
            bn: "I/O, পারমিশন বা সকেট হ্যাং হলে `strace -f -T` দিয়ে কার্নেল বাউন্ডারি আগে দেখা হয়।",
            en: "`strace -f -T` is used first for permission, path, errno, or I/O latency mysteries.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "অনুশীলন: `compile_commands.json` ছাড়াই `-fanalyzer` লিক ধরা",
          en: "Practice: Catch an Error-Path File Leak With `-fanalyzer`",
        },
        prompt: {
          bn: "একটি ফাংশন লেখো যা `fopen` করে ফাইল খোলে, কিন্তু একটি আর্লি `return -1;` ব্রাঞ্চে `fclose(fp)` করতে ভুলে যায়। `gcc -std=c17 -fanalyzer` চালিয়ে দেখো কম্পাইলার কীভাবে `[CWE-775]` লিক পাথ আঁকে এবং এরপর তা ফিক্স করো।",
          en: "Write a function that opens a file with `fopen` and forgets `fclose(fp)` on an early error return. Compile with `gcc -std=c17 -fanalyzer` to observe the leak path warning, then fix it.",
        },
        hint: {
          bn: "`goto cleanup;` প্যাটার্ন ব্যবহার করলে প্রতিটি আর্লি রিটার্নে একটিই `fclose(fp)` যথেষ্ট হয়।",
          en: "Use the single-exit `goto cleanup;` idiom so every error path closes `fp` reliably.",
        },
        lang: "c",
        sampleSolution: `#include <stdio.h>

static int read_first_byte(const char *path) {
    int rc = -1;
    FILE *fp = fopen(path, "rb");
    if (!fp) return -1;

    int ch = fgetc(fp);
    if (ch == EOF) {
        goto cleanup;
    }
    rc = ch;

cleanup:
    fclose(fp);
    return rc;
}

int main(void) {
    printf("byte=%d\\n", read_first_byte("nonexistent.bin"));
    return 0;
}`,
      },
      nextBridge: {
        text: {
          bn: "সব বাগ ডিবাগ করেও কখনো কখনো `-O2`-তে কোড ভৌতিকভাবে ভুল উত্তর দেয় — কারণ হলো Strict Aliasing, Effective Types ও CPU cache-line alignment! চলো হার্ডওয়্যার-সচেতন C-র গভীর স্তরে ঢুকি।",
          en: "Sometimes code behaves perfectly under `-O0` and breaks silently under `-O2`—welcome to Strict Aliasing, Effective Types, and 64-byte cache-line alignment!",
        },
        nextSlug: "c-strict-aliasing-alignment",
        nextTitle: {
          bn: "Strict Aliasing, `memcpy` Type-Punning ও Cache-Line Alignment",
          en: "Strict Aliasing, `memcpy` Type-Punning & Cache-Line Alignment",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 60: Strict Aliasing, Effective Types, memcpy Type-Punning & Alignment
  // =========================================================================
  {
    slug: "c-strict-aliasing-alignment",
    stageId: 1,
    order: 60,
    cCurriculumTier: 4,
    codeMode: "c-only",
    title: {
      bn: "Strict Aliasing, `memcpy` Type-Punning ও 64-Byte Cache-Line Alignment",
      en: "Strict Aliasing, `memcpy` Type-Punning & 64-Byte Cache-Line Alignment",
    },
    shortTitle: {
      bn: "Strict Aliasing ও Alignment",
      en: "Strict Aliasing & Alignment",
    },
    summary: {
      bn: "কেন `*(uint32_t*)&float_val` `-O2`-তে চুপচাপ ভেঙে যায়, ISO C Strict Aliasing ও Effective Types কীভাবে কাজ করে, কীভাবে `memcpy` জিরো-কস্ট রেজিস্টার মুভে কম্পাইল হয়, এবং `alignas(64)` দিয়ে মাল্টিথ্রেডেড false sharing শেষ করা যায়।",
      en: "Understand ISO C Strict Aliasing and Effective Types (why `*(uint32_t*)&f` miscompiles under `-O2`), legal zero-cost type-punning via `memcpy` or `unsigned char*`, `<stdalign.h>` (`alignof`/`alignas`), and 64-byte cache-line alignment to eliminate false sharing.",
    },
    readMinutes: 22,
    difficulty: "Advanced",
    prerequisites: ["c-gdb-lldb-static-analysis"],
    whyItMatters: {
      bn: "এটিই সেই স্তর যা মধ্যমমানের C প্রোগ্রামারকে Top 1% সিস্টেম ইঞ্জিনিয়ার থেকে আলাদা করে: `-O0`-এ সব টেস্ট পাস করা কোড `-O2`-এ হঠাৎ ভুল উত্তর দেয় শুধু টাইপ-পানিং বা misaligned কাস্টের কারণে — আবার দুটি আলাদা অ্যাটমিক কাউন্টার পাশাপাশি বসে ১০× স্লো হয়ে যায় false sharing-এ!",
      en: "Few bugs baffle C developers more than code that passes `-O0` and silently breaks under `-O2` due to strict aliasing, or multi-threaded counters that scale backwards due to false sharing on a single 64-byte CPU cache line.",
    },
    mentalModel: {
      heading: {
        bn: "কম্পাইলার ধরে নেয় ভিন্ন টাইপের পয়েন্টার কখনো একই ঠিকানাকে দেখায় না",
        en: "The Optimizer Assumes Pointers of Incompatible Types Never Alias",
      },
      paragraphs: [
        {
          bn: "**Strict Aliasing & Effective Types (ISO C17 §6.5/7)**: একটি অবজেক্টের মান শুধুমাত্র তার নিজের টাইপ (অথবা তার signed/unsigned সংস্করণ, অথবা **`char` / `signed char` / `unsigned char`**) দিয়ে অ্যাক্সেস করা বৈধ। তুমি যদি `float f` এর ঠিকানাকে `uint32_t *` বানিয়ে পড়ো বা লেখো, কম্পাইলার **`-O2` Type-Based Alias Analysis (TBAA)**-তে ধরে নেয় ওই `uint32_t*` ও `float*` কখনো একই মেমোরিতে থাকতে পারে না — তাই লোড-স্টোরের ক্রম বদলে দিয়ে বা পুরোনো মান রেজিস্টারে ক্যাশ রেখে কোড ভেঙে দেয়!",
          en: "Under **ISO C Strict Aliasing (§6.5/7)**, an object may only be accessed through its effective type, its signed/unsigned counterpart, qualified versions, or a character type (`char`, `signed char`, `unsigned char`). Casting `&float_val` to `uint32_t*` violates TBAA: under `-O2`, GCC/Clang legally assume the two pointers do not overlap and reorder or cache stale values!",
        },
        {
          bn: "**বৈধ ও জিরো-কস্ট Type-Punning**: বিট প্যাটার্ন দেখতে (যেমন `float` → `uint32_t` বা IEEE-754 fast math) সবসময় **`memcpy(&bits, &f, sizeof(bits))`** ব্যবহার করো! ভয় পাওয়ার কিছু নেই — আধুনিক GCC/Clang `-O1/-O2`-তে এই `memcpy`-কে কোনো ফাংশন কল বা মেমোরি কপি ছাড়াই একটি মাত্র **জিরো-কস্ট রেজিস্টার মুভে (`movd eax, xmm0`)** কম্পাইল করে দেয়।",
          en: "**The legal, zero-cost fix is `memcpy(&bits, &f, sizeof(bits))`.** Contrary to myth, modern GCC and Clang optimize fixed-size `memcpy` calls at `-O1/-O2` into a single machine register move (such as `vmovd %xmm0, %eax` on x86-64)—100% standard C17 with zero aliasing UB!",
        },
        {
          bn: "**Alignment (`<stdalign.h>`) ও False Sharing**: প্রতিটি টাইপের নিজস্ব হার্ডওয়্যার অ্যালাইনমেন্ট আছে (`alignof(max_align_t)`, `alignof(double) == 8`)। SIMD বা লক-ফ্রি ডেটার জন্য `alignas(N)` দিয়ে মেমোরি ঠিকানা `N`-এর গুণিতক করা যায়। আর আধুনিক CPU-গুলো **64-byte cache line** ধরে মেমোরি আনে ও ইনভ্যালিডেট করে; তাই দুটি থ্রেড যদি একই 64-বাইট লাইনে থাকা দুটি ভিন্ন কাউন্টারে (`c1` এবং `c2`) বারবার লেখে, তাহলে প্রতিটি রাইটেই পুরো cache line অন্য কোরের সাথে পিং-পং করে — একে **false sharing** বলে! সমাধান: **`alignas(64)`**।",
          en: "Types require natural alignment (`alignof`) so hardware loads stay fast and atomic. Furthermore, CPUs enforce cache coherency at **64-byte cache-line granularity**. If Thread A increments `stats[0]` and Thread B increments `stats[1]` inside the same 64-byte line, the cores ping-pong ownership on every write (**false sharing**). Placing `alignas(64)` on each per-thread slot isolates every writer onto its own cache line!",
        },
      ],
      analogy: {
        bn: "TBAA হলো একটি লাইব্রেরি রুল: 'গণিতের শেলফ আর ইতিহাসের শেলফ কখনো একই বই নয়' — তুমি যদি লুকিয়ে ইতিহাসের লেবেল দিয়ে গণিতের বই পড়ো, লাইব্রেরিয়ান (`-O2`) ভাববে বইটা বদলায়নি! আর False Sharing হলো একই টেবিলে বসা দুজন লেখক যারা ভিন্ন পাতায় লিখলেও প্রতি অক্ষরেই পুরো টেবিলটি একে অপরের থেকে কেড়ে নিচ্ছে।",
        en: "Strict aliasing lets the optimizer assume a red ledger and a blue ledger are different books; lie with a cast and it skips re-reading! False sharing is two writers editing separate sticky notes glued to the same clipboard—only one core can hold the clipboard at a time.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে অনুমান করো: `uint32_t f32_to_bits(float f) { uint32_t u; memcpy(&u, &f, sizeof(u)); return u; }` — এটি `-O2`-তে কি `libc`-র `memcpy` কল করবে?",
        en: "Predict first: under `gcc -O2`, does `memcpy(&u, &f, sizeof(u))` emit an actual function call to `libc`'s `memcpy`?",
      },
      answer: {
        bn: "**না!** কম্পাইলার `memcpy`-কে intrinsic হিসেবে চেনে এবং পুরো কলটি মুছে ফেলে একটি মাত্র ইনস্ট্রাকশন **`movd %xmm0, %eax`** তৈরি করে (x86-64-এ float থেকে integer রেজিস্টারে সরাসরি বিট মুভ)। অর্থাৎ এটি জিরো-কস্ট এবং ১০০% ISO C বৈধ!",
        en: "**Never!** GCC and Clang recognize `memcpy` as a built-in and lower it directly to a single register move (`movd %xmm0, %eax` on x86-64)—zero overhead and 100% compliant with ISO C17.",
      },
    },
    visualizerId: "byte-memory",
    visualizerIntro: {
      bn: "নিচের বাইট-মেমোরি ভিজ্যুয়ালাইজারে একটি ৪-বাইট মানের কাঁচা বাইট ও ঠিকানা দেখো — `memcpy` এই ঠিক হুবহু বাইটগুলোকে টাইপ-পানিং করে কোনো strict-aliasing UB ছাড়াই!",
      en: "Inspect the raw byte representation of typed values below—`memcpy` and `unsigned char*` inspect these exact bytes without ever lying to the optimizer's effective-type model.",
    },
    codeExample: {
      title: {
        bn: "বৈধ `memcpy` Type-Punning, `<stdalign.h>` ও 64-Byte Cache-Line Padding (C17)",
        en: "Legal `memcpy` Type-Punning, `alignof`/`alignas` & False-Sharing-Free Slots (C17)",
      },
      description: {
        bn: "IEEE-754 `float` থেকে নিরাপদে বিট বের করা, `unsigned char*` দিয়ে কাঁচা বাইট পড়া, এবং `alignas(64)` দিয়ে প্রতিটি থ্রেড কাউন্টারকে আলাদা 64-বাইট cache line-এ বসানো।",
        en: "A runnable C17 demonstration combining zero-cost `memcpy` type-punning, `unsigned char*` byte inspection, `_Static_assert` alignment checks, and 64-byte cache-line-aligned worker counters.",
      },
      c: {
        code: `#include <stdalign.h>
#include <stddef.h>
#include <stdint.h>
#include <stdio.h>
#include <string.h>

#define CACHE_LINE 64

static uint32_t float_to_bits(float f) {
    uint32_t bits = 0;
    /* Compiles to a single register move under -O2; 100% legal ISO C17! */
    memcpy(&bits, &f, sizeof(bits));
    return bits;
}

static float bits_to_float(uint32_t bits) {
    float f = 0.0f;
    memcpy(&f, &bits, sizeof(f));
    return f;
}

static void print_bytes(const void *obj, size_t len) {
    /* unsigned char* is explicitly permitted to alias ANY object type */
    const unsigned char *p = (const unsigned char *)obj;
    for (size_t i = 0; i < len; i++) {
        printf("%02X%s", p[i], (i + 1 < len) ? " " : "\\n");
    }
}

typedef struct {
    alignas(CACHE_LINE) uint64_t count;
} PaddedCounter;

_Static_assert(sizeof(PaddedCounter) == CACHE_LINE,
               "Each counter must occupy its own 64-byte cache line");
_Static_assert(alignof(PaddedCounter) == CACHE_LINE,
               "PaddedCounter must be 64-byte aligned");

int main(void) {
    float val = 1.5f;
    uint32_t bits = float_to_bits(val);
    printf("float=%.2f -> bits=0x%08X -> roundtrip=%.2f\\n",
           val, bits, bits_to_float(bits));

    printf("raw bytes: ");
    print_bytes(&val, sizeof(val));

    PaddedCounter slots[2] = {{0}, {0}};
    slots[0].count = 100;
    slots[1].count = 200;
    printf("alignof(PaddedCounter)=%zu sizeof=%zu stride=%zu\\n",
           alignof(PaddedCounter),
           sizeof(PaddedCounter),
           (size_t)((const unsigned char *)&slots[1] - (const unsigned char *)&slots[0]));
    return 0;
}`,
        note: {
          bn: "`-O2 -S` দিয়ে অ্যাসেম্বলি দেখে নিশ্চিত হয়ে নাও যে `float_to_bits` ফাংশনে কোনো `call memcpy` নেই — শুধু একটি `movd`!",
          en: "Try `gcc -std=c17 -O2 -S main.c` and verify `float_to_bits` lowers directly to a single `movd`/`vmovd` instruction with zero `memcpy` call!",
        },
        runCmd: "gcc -std=c17 -Wall -Wextra -Werror -O2 -fsanitize=undefined main.c -o app && ./app",
      },
      rust: {
        code: `// This lesson focuses on C17 strict aliasing, memcpy type-punning, and alignment.
fn main() {
    println!("Switch to the C tab for the runnable C17 aliasing & alignment example.");
}`,
        note: {
          bn: "এই লেসনটি C-কেন্দ্রিক (`c-only` মোডে Rust ট্যাব লুকানো থাকে)।",
          en: "This lesson is C-focused (hidden under `c-only` mode).",
        },
        runCmd: "rustc main.rs && ./main",
      },
      csharp: {
        code: `// This lesson focuses on C17 strict aliasing, memcpy type-punning, and alignment.
Console.WriteLine("Switch to the C tab for the runnable C17 aliasing & alignment example.");`,
        note: {
          bn: "এই লেসনটি C-কেন্দ্রিক (`c-only` মোডে C# ট্যাব লুকানো থাকে)।",
          en: "This lesson is C-focused (hidden under `c-only` mode).",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: {
          bn: "কখনো `*(T2*)&obj` দিয়ে type-punning করবে না — `memcpy` ব্যবহার করো",
          en: "Never Type-Pun via `*(T2*)&obj` — Use `memcpy`",
        },
        detail: {
          bn: "`memcpy` ISO C-তে সম্পূর্ণ বৈধ এবং `-O1/-O2`-তে একটি মাত্র রেজিস্টার মুভে কম্পাইল হয় (কোনো পারফরম্যান্স লস নেই)।",
          en: "Fixed-size `memcpy` is strictly conforming ISO C17 and compiles to a single register move with zero runtime overhead.",
        },
      },
      {
        title: {
          bn: "কাঁচা মেমোরি বাইট পড়ার একমাত্র বৈধ জেনেরিক পয়েন্টার: `unsigned char*`",
          en: "Character Types (`unsigned char*`) Are the Universal Alias Exception",
        },
        detail: {
          bn: "সিরিয়ালাইজেশন, হেক্স ডাম্প বা হ্যাশ ফাংশনে যেকোনো অবজেক্টকে `const unsigned char*` দিয়ে পড়া স্ট্যান্ডার্ড C-তে বৈধ (যেমন `std::byte` ধারণা)।",
          en: "ISO C explicitly allows inspecting any object's representation through `char*`, `signed char*`, or `unsigned char*`.",
        },
      },
      {
        title: {
          bn: "আন-অ্যালাইন্ড পয়েন্টার কাস্ট হার্ডওয়্যার ফল্ট ও UBSan এরর ঘটায়",
          en: "Misaligned Pointer Casts Trigger Hardware Traps & UB",
        },
        detail: {
          bn: "নেটওয়ার্ক বাফার `uint8_t raw[]` থেকে সরাসরি `*(uint32_t*)(raw + 1)` পড়া UB — ARM/RISC-V-এ ক্র্যাশ বা x86-এ পারফ পেনাল্টি দেয়; সবসময় `memcpy` করো!",
          en: "Casting an arbitrary byte offset (`raw + 1`) to `uint32_t*` violates alignment rules; `memcpy` safely handles unaligned loads on every architecture.",
        },
      },
      {
        title: {
          bn: "মাল্টিথ্রেডেড হট ফিল্ডে `alignas(64)` দিয়ে false sharing বন্ধ করো",
          en: "Eliminate False Sharing With `alignas(64)`",
        },
        detail: {
          bn: "ভিন্ন থ্রেড যদি একই 64-বাইট cache line-এ লেখে, CPU-র MESI প্রোটোকল পুরো লাইন ইনভ্যালিডেট করে থ্রুপুট ধসিয়ে দেয়।",
          en: "Separating independently mutated per-thread atomics onto distinct 64-byte cache lines stops MESI cache-line bouncing.",
        },
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "c-t4-l3-q1",
        question: {
          bn: "`uint32_t u = *(uint32_t *)&f;` (যেখানে `f` একটি `float`) `-O2`-তে কেন ভুল মান দিতে পারে?",
          en: "Why can `uint32_t u = *(uint32_t *)&f;` (where `f` is a `float`) produce silently wrong results under `-O2`?",
        },
        options: [
          { bn: "`float` সবসময় ৮ বাইটের হয় বলে", en: "Because `float` is always 8 bytes wide" },
          { bn: "এটি ISO C Strict Aliasing ভাঙে; TBAA অপ্টিমাইজার ধরে নেয় `float*` ও `uint32_t*` কখনো একই মেমোরিতে থাকতে পারে না এবং রি-অর্ডার করে", en: "It violates ISO C Strict Aliasing; `-O2` TBAA assumes `float*` and `uint32_t*` cannot alias and reorders/elides loads" },
          { bn: "GCC-তে `uint32_t` কেবল heap-এ কাজ করে", en: "Because `uint32_t` only works on heap allocations" },
          { bn: "কারণ `&f` কেবল `void*`-এ কাস্ট করা যায়", en: "Because taking `&f` is illegal for floating-point variables" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`float` ও `uint32_t` compatible টাইপ নয়; Strict Aliasing লঙ্ঘনের কারণে `-O2` `f`-এ নতুন মান লেখাকে আগে/পরে সরিয়ে দিতে পারে বা লোড বাদ দিতে পারে।",
          en: "Accessing a `float` object through a `uint32_t*` violates ISO C §6.5/7 effective-type rules, allowing `-O2` to reorder or drop accesses.",
        },
      },
      {
        id: "c-t4-l3-q2",
        question: {
          bn: "একটি `float`-এর IEEE-754 বিট প্যাটার্নকে `uint32_t`-এ রূপান্তর করার ১০০% ISO C স্ট্যান্ডার্ড ও জিরো-কস্ট উপায় কোনটি?",
          en: "What is the 100% ISO C17 standard-conforming AND zero-cost way to inspect a `float`'s bits as a `uint32_t`?",
        },
        options: [
          { bn: "`uint32_t bits = *(uint32_t *)&f;`", en: "`uint32_t bits = *(uint32_t *)&f;`" },
          { bn: "`uint32_t bits; memcpy(&bits, &f, sizeof(bits));`", en: "`uint32_t bits; memcpy(&bits, &f, sizeof(bits));`" },
          { bn: "`sprintf` করে পরে `strtoul` করা", en: "Formatting with `sprintf` and parsing with `strtoul`" },
          { bn: "মাইক্রোসফট/GCC-র নিজস্ব asm লেখা", en: "Writing non-portable inline assembly" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`memcpy` strict aliasing ও alignment দুই নিয়মই পুরোপুরি মেনে চলে এবং আধুনিক কম্পাইলার `-O1/-O2`-তে সেটিকে ১টি রেজিস্টার মুভে (`movd`) নামিয়ে আনে।",
          en: "`memcpy` respects both strict aliasing and alignment rules and optimizes away to a single register move under `-O1/-O2`.",
        },
      },
      {
        id: "c-t4-l3-q3",
        question: {
          bn: "ISO C Strict Aliasing অনুযায়ী কোন পয়েন্টার টাইপটি যেকোনো অবজেক্টের কাঁচা বাইট আইনত অ্যাক্সেস করতে পারে?",
          en: "Under ISO C Strict Aliasing, which pointer type is explicitly permitted to alias any object?",
        },
        options: [
          { bn: "`int *`", en: "`int *`" },
          { bn: "`uint32_t *`", en: "`uint32_t *`" },
          { bn: "`unsigned char *` (বা `char *` / `signed char *`)", en: "`unsigned char *` (or `char *` / `signed char *`)" },
          { bn: "`double *`", en: "`double *`" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "C স্ট্যান্ডার্ডের একমাত্র সার্বজনীন বাইট-ভিউ ব্যতিক্রম হলো character types (`char`, `signed char`, `unsigned char`) — এর মাধ্যমেই সিরিয়ালাইজেশন ও মেমোরি ডাম্প বৈধভাবে লেখা হয়।",
          en: "Only character types (`char`, `signed char`, `unsigned char`) may legally inspect the raw bytes of any other object.",
        },
      },
      {
        id: "c-t4-l3-q4",
        question: {
          bn: "৪টি থ্রেড পাশাপাশি থাকা `uint64_t counters[4]` অ্যারের নিজের নিজের ঘরে (`counters[tid]++`) লিখছে — তবুও ১ থ্রেডের চেয়ে ৪ থ্রেডে পারফরম্যান্স অনেক কমে গেল! মূল কারণ কী?",
          en: "Four threads increment their own elements in `uint64_t counters[4]` (`counters[tid]++`), yet 4 threads run *slower* than 1 thread. Why?",
        },
        options: [
          { bn: "Strict Aliasing violation", en: "A strict aliasing violation" },
          { bn: "False sharing: ৪টি `uint64_t` (৩২ বাইট) একই 64-বাইট CPU cache line-এ বসে থাকায় প্রতি রাইটেই cache line পিং-পং করছে", en: "False sharing: all 32 bytes share one 64-byte cache line, causing constant MESI invalidations across cores" },
          { bn: "`uint64_t` কেবল সিঙ্গেল থ্রেডে কাজ করে", en: "`uint64_t` only executes on CPU core 0" },
          { bn: "Heap fragmentation", en: "Heap fragmentation" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "CPU cache coherency 64-বাইট লাইন ধরে কাজ করে; পাশাপাশি থাকা আলাদা ভ্যারিয়েবলে ভিন্ন কোর লিখলেও পুরো লাইন ইনভ্যালিডেট হয়। সমাধান: প্রতিটি কাউন্টারকে `alignas(64)` করো।",
          en: "Because all four counters sit inside a single 64-byte cache line, cores constantly bounce exclusive ownership. Pad each counter with `alignas(64)`.",
        },
      },
      {
        id: "c-t4-l3-q5",
        question: {
          bn: "একটি ডাইনামিক `alignas(64)` হিপ অ্যালোকেশন করার জন্য C11/C17 স্ট্যান্ডার্ড ফাংশন কোনটি (খেয়াল রেখো `malloc` কেবল `max_align_t`, সাধারণত 16 বাইট নিশ্চিত করে)?",
          en: "Which C11/C17 standard library function allocates heap memory with 64-byte alignment (beyond `malloc`'s `max_align_t`)?",
        },
        options: [
          { bn: "`aligned_alloc(64, size)` (যেখানে `size` ৬৪-এর গুণিতক)", en: "`aligned_alloc(64, size)` (with `size` a multiple of 64)" },
          { bn: "`calloc(64, size)`", en: "`calloc(64, size)`" },
          { bn: "`realloc(NULL, 64)`", en: "`realloc(NULL, 64)`" },
          { bn: "`memset(ptr, 64, size)`", en: "`memset(ptr, 64, size)`" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "C11/C17-এ `<stdlib.h>`-এর `aligned_alloc(alignment, size)` ব্যবহার করা হয় (এবং Windows MSVC-তে `_aligned_malloc`) — এতে `size` অবশ্যই `alignment`-এর গুণিতক হতে হয় (DR 460 পরে কিছু libc-তে নমনীয় হলেও পোর্টেবিলিটির জন্য গুণিতক রাখা জরুরি)।",
          en: "`aligned_alloc(64, size)` allocates over-aligned storage in standard C11/C17; always round `size` up to a multiple of `alignment` for portability (on MSVC use `_aligned_malloc`).",
        },
      },
    ],
    furtherReading: [
      {
        title: "GCC Optimization Options (-fstrict-aliasing)",
        author: "GNU GCC Team",
        section: { bn: "Type-Based Alias Analysis & -fno-strict-aliasing", en: "Type-Based Alias Analysis & -fno-strict-aliasing" },
        isFree: true,
        url: "https://gcc.gnu.org/onlinedocs/gcc/Optimize-Options.html",
      },
      {
        title: "Modern C (3rd Edition)",
        author: "Jens Gustedt",
        section: { bn: "Ch 12 — Effective Types, Alignment & Object Representations", en: "Ch 12 — Effective Types, Alignment & Object Representations" },
      },
      {
        title: "Beej's Guide to C Programming (v1.1.2)",
        author: "Brian Hall",
        section: { bn: "Ch 23.5 (Strict Aliasing ও Type Punning, পৃ. ১৮৩–১৮৫; PDF পৃ. ১৯৩–১৯৫) ও Ch 41.2–41.3 (`alignas`, `alignof` ও C23 `memalignment()`, পৃ. ৩১২–৩১৪; PDF পৃ. ৩২২–৩২৪)", en: "Ch 23.5 (Strict Aliasing & Type Punning, pp. 183–185; PDF pp. 193–195) & Ch 41.2–41.3 (`alignas`, `alignof` & C23 `memalignment()`, pp. 312–314; PDF pp. 322–324)" },
        isFree: true,
        url: "https://beej.us/guide/bgc/",
      },
      {
        title: "Clang UndefinedBehaviorSanitizer Docs",
        author: "LLVM Project",
        section: { bn: "-fsanitize=alignment & Object Alignment Checks", en: "-fsanitize=alignment & Object Alignment Checks" },
        isFree: true,
        url: "https://clang.llvm.org/docs/UndefinedBehaviorSanitizer.html",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "Strict Aliasing ও Alignment-এর ৫টি মূল পরিভাষা",
          en: "5 Core Terms Behind Strict Aliasing & Cache Alignment",
        },
        intro: {
          bn: "কম্পাইলার ও CPU ক্যাশ উভয়ের নিয়ম বুঝলেই তোমার C কোড একই সাথে নির্ভুল ও রকেটের মতো দ্রুত হবে।",
          en: "Aligning your mental model with both the C abstract machine and the CPU cache line unlocks bug-free peak performance.",
        },
        terms: [
          {
            term: "Strict Aliasing (§6.5/7)",
            meaning: {
              bn: "ISO C নিয়ম যা বলে দুটি ভিন্ন অ-সঙ্গত টাইপের পয়েন্টার একই মেমোরি ঠিকানা অ্যাক্সেস করতে পারবে না (ব্যতিক্রম: `char*`/`unsigned char*`)।",
              en: "ISO C's rule restricting object accesses to compatible effective types or character types so compilers can prove non-aliasing.",
            },
          },
          {
            term: "TBAA (Type-Based Alias Analysis)",
            meaning: {
              bn: "`-O2` কম্পাইলার প্যাস যা Strict Aliasing ধরে নিয়ে লোড/স্টোর রি-অর্ডার করে বা পুরোনো মান রেজিস্টারে ক্যাশ করে।",
              en: "The optimizer pass that leverages Strict Aliasing to eliminate redundant loads and reorder memory operations.",
            },
          },
          {
            term: "Type-Punning",
            meaning: {
              bn: "একই বিট প্যাটার্নকে অন্য একটি ডেটা টাইপ হিসেবে ব্যাখ্যা করা (যেমন `float` ↔ `uint32_t`); বৈধ ও জিরো-কস্ট উপায় হলো `memcpy`।",
              en: "Reinterpreting the raw bit pattern of one type as another; `memcpy` is the portable, UB-free, zero-cost idiom.",
            },
          },
          {
            term: "alignof / alignas (<stdalign.h>)",
            meaning: {
              bn: "কোনো টাইপের ন্যূনতম ঠিকানা গুণিতক জানার (`alignof`) এবং ভ্যারিয়েবল/ফিল্ডকে নির্দিষ্ট বাইট বাউন্ডারিতে বসানোর (`alignas(64)`) C11/C17 কিওয়ার্ড।",
              en: "Standard C11/C17 keywords to query required alignment (`alignof`) and request stricter placement (`alignas`).",
            },
          },
          {
            term: "False Sharing",
            meaning: {
              bn: "দুটি ভিন্ন কোর আলাদা ভ্যারিয়েবল আপডেট করা সত্ত্বেও সেগুলো একই 64-বাইট cache line-এ থাকার কারণে ক্যাশ ইনভ্যালিডেশন ও মারাত্মক ধীরগতি।",
              en: "Severe multi-core slowdown when independent variables mutated by different threads happen to share one 64-byte cache line.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "ভয়ংকর `-O2` Miscompile: Strict Aliasing ভাঙলে ফাংশন ভুল উত্তর দেয়!",
          en: "Classic `-O2` Miscompilation: Breaking Strict Aliasing Returns Stale Data",
        },
        intro: {
          bn: "এই ক্লাসিক উদাহরণটি `-O0`-এ `2` প্রিন্ট করে, কিন্তু `gcc -O2` (strict aliasing অন থাকায়) `1` প্রিন্ট করে ফেলে!",
          en: "When `int*` and `long*` alias the same address, `-O2` legally assumes writing through `long*` cannot change what `int*` points to!",
        },
        lang: "c",
        code: `#include <stdio.h>

/* Classic strict-aliasing bug (assuming 64-bit LP64 Linux/macOS): */
static int alias_bug(int *a, long *b) {
    *a = 1;
    *b = 2;    /* -O2 assumes long* cannot alias int*! */
    return *a; /* optimizer folds this straight to 'return 1;'! */
}

int main(void) {
    long x = 0;
    printf("%d\\n", alias_bug((int *)&x, &x));
    return 0;
}`,
        output: `With gcc -O0: 2
With gcc -O2: 1   <-- SILENT MISCOMPILE!`,
        whyItFailed: [
          {
            bn: "`int*` ও `long*` ভিন্ন incompatible টাইপ; তাই `-O2` TBAA ধরে নেয় `*b = 2` কখনো `*a`-কে বদলাতে পারে না।",
            en: "Because `int` and `long` are incompatible types under TBAA, `-O2` assumes `*b = 2` cannot touch `*a`.",
          },
          {
            bn: "ফলে কম্পাইলার `*a` আবার মেমোরি থেকে না পড়ে সরাসরি কনস্ট্যান্ট `1` রিটার্ন করে দেয়!",
            en: "The compiler legally eliminates the reload of `*a` and returns the cached constant `1`.",
          },
          {
            bn: "একইভাবে `*(uint32_t*)&float_val` বা `union` কাস্টের বদলে `memcpy` ব্যবহার করলে `-O2` কখনো ভুল করবে না।",
            en: "Using compatible types or `memcpy` guarantees identical behavior across `-O0`, `-O2`, `-O3`, and LTO.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: `memcpy` বনাম pointer cast (অ্যাসেম্বলি তুলনা)",
            en: "Step 1: `memcpy` Type-Punning Compiles to One Register Move",
          },
          explain: {
            bn: "যেকোনো fixed-size `memcpy` আধুনিক কম্পাইলারে শূন্য ফাংশন-কল খরচে একটি মাত্র মেশিন ইনস্ট্রাকশনে রূপান্তরিত হয়।",
            en: "Fixed-width `memcpy` gives you raw bit access with zero UB and zero runtime penalty on GCC/Clang.",
          },
          lang: "c",
          code: `#include <stdint.h>
#include <stdio.h>
#include <string.h>

/* On x86-64 GCC -O2, entire function compiles to:
 *   movd eax, xmm0
 *   ret
 */
uint32_t read_f32_bits(float f) {
    uint32_t out = 0;
    memcpy(&out, &f, sizeof(out));
    return out;
}

int main(void) {
    printf("0x%08X\\n", read_f32_bits(1.0f));
    return 0;
}`,
          output: `0x3F800000`,
          breakdown: [
            {
              bn: "`1.0f`-এর IEEE-754 বিট রিপ্রেজেন্টেশন ঠিক `0x3F800000` (sign=0, exp=127, mantissa=0)।",
              en: "`1.0f` encodes to IEEE-754 `0x3F800000` (sign 0, biased exponent 127, mantissa 0).",
            },
            {
              bn: "নেটওয়ার্ক প্রোটোকল বা আন-অ্যালাইন্ড বাফার থেকেও `memcpy(&val, raw + offset, sizeof(val))` সমানভাবে নিরাপদ।",
              en: "The same `memcpy` idiom safely reads unaligned integers out of raw network packets on ARM and RISC-V too.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: `unsigned char*` দিয়ে বৈধ বাইট-লেভেল সিরিয়ালাইজেশন",
            en: "Step 2: Safe Little-Endian Wire Decoding via `unsigned char*`",
          },
          explain: {
            bn: "কখনো `*(const uint32_t*)(buf + 1)` লিখো না! এতে strict aliasing ও alignment দুটোই ভাঙে। তার বদলে `unsigned char*` শিফট বা `memcpy` ব্যবহার করো।",
            en: "Shift-based decoding on `const unsigned char*` is alignment-independent, endian-explicit, and strictly aliasing-safe.",
          },
          lang: "c",
          code: `#include <stdint.h>
#include <stdio.h>

static uint32_t read_u32_le(const unsigned char *p) {
    return ((uint32_t)p[0])
         | ((uint32_t)p[1] << 8)
         | ((uint32_t)p[2] << 16)
         | ((uint32_t)p[3] << 24);
}

int main(void) {
    unsigned char pkt[5] = {0xAA, 0x04, 0x03, 0x02, 0x01};
    printf("u32=0x%08X\\n", read_u32_le(pkt + 1)); /* unaligned offset 1 is 100% legal! */
    return 0;
}`,
          output: `u32=0x01020304`,
          breakdown: [
            {
              bn: "কম্পাইলার x86-64-এ এই ৪টি shift-or-কে একটিই unaligned `mov` ইনস্ট্রাকশনে ফোল্ড করে দেয়!",
              en: "On little-endian x86-64, GCC/Clang recognize this shift-OR pattern and fold it into a single load instruction.",
            },
            {
              bn: "এতে host endianness-এর ওপর নির্ভরতাও থাকে না (big-endian মেশিনেও হুবহু একই উত্তর)।",
              en: "This stays 100% portable across both little-endian and big-endian CPUs.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: `alignof` ও `alignas` (`<stdalign.h>`) দিয়ে স্ট্রাক্ট লেআউট",
            en: "Step 3: Querying & Controlling Layout With `alignof` / `alignas`",
          },
          explain: {
            bn: "কম্পাইলার ফিল্ডের মাঝখানে padding বসায় যাতে প্রতিটি ফিল্ড তার নিজস্ব অ্যালাইনমেন্টে থাকে; SIMD বা cache-line বাউন্ডারির জন্য আমরা `alignas(N)` দিয়ে সেটি আরও কঠোর করতে পারি।",
            en: "Padding aligns each member naturally; `alignas(N)` upgrades alignment to 32 (AVX2) or 64 (cache line) bytes.",
          },
          lang: "c",
          code: `#include <stdalign.h>
#include <stddef.h>
#include <stdint.h>
#include <stdio.h>

typedef struct {
    alignas(64) _Atomic uint64_t produced;
    alignas(64) _Atomic uint64_t consumed;
} SpscHeader;

int main(void) {
    printf("offset(produced)=%zu offset(consumed)=%zu sizeof=%zu\\n",
           offsetof(SpscHeader, produced),
           offsetof(SpscHeader, consumed),
           sizeof(SpscHeader));
    return 0;
}`,
          output: `offset(produced)=0 offset(consumed)=64 sizeof=128`,
          breakdown: [
            {
              bn: "Producer কোর শুধু `produced` (cache line 0) লেখে এবং Consumer কোর শুধু `consumed` (cache line 1) লেখে — কোনো লাইন সংঘর্ষ নেই!",
              en: "Producer and consumer now mutate separate 64-byte cache lines—zero ping-ponging under heavy throughput.",
            },
            {
              bn: "লক-ফ্রি রিং বাফার (SPSC queue) বাস্তবায়নে এই ১২৮-বাইট লেআউটটি সোনালি স্ট্যান্ডার্ড।",
              en: "This exact layout is used in production lock-free SPSC queues like Disruptor, DPDK, and `io_uring`.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: `aligned_alloc(64, ...)` দিয়ে হিপে ৬৪-বাইট অ্যালাইনমেন্ট",
            en: "Step 4: Heap Over-Alignment With `aligned_alloc`",
          },
          explain: {
            bn: "মনে রাখবে: স্ট্যাকে `alignas(64)` স্বয়ংক্রিয়ভাবে কাজ করলেও সাধারণ `malloc` কেবল `max_align_t` (প্রায়ই ১৬ বাইট) গ্যারান্টি দেয়! হিপে ৬৪-বাইট অ্যালাইনমেন্ট পেতে `aligned_alloc` লাগবে।",
            en: "`malloc` only guarantees `alignof(max_align_t)` (typically 16 bytes on x86-64). Allocate 64-byte-aligned heap arrays with C11's `aligned_alloc`.",
          },
          lang: "c",
          code: `#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    size_t align = 64;
    size_t bytes = 256; /* multiple of 64 */
    void *buf = aligned_alloc(align, bytes);
    if (!buf) return 1;
    printf("aligned=%d\\n", ((uintptr_t)buf % align) == 0);
    free(buf);
    return 0;
}`,
          output: `aligned=1`,
          breakdown: [
            {
              bn: "পোর্টেবল কোডে `bytes`-কে সবসময় `align`-এর গুণিতক হিসেবে রাউন্ড-আপ করে `aligned_alloc`-এ পাঠাবে।",
              en: "Always round `bytes` up to a multiple of `align` before calling `aligned_alloc`.",
            },
            {
              bn: "POSIX/Linux-এ `aligned_alloc` থেকে পাওয়া পয়েন্টার সাধারণ `free()` দিয়েই মুক্ত করা যায় (MSVC-এর `_aligned_malloc`-এ `_aligned_free` লাগে)।",
              en: "Memory from `aligned_alloc` releases cleanly with standard `free()` (on Windows MSVC, pair `_aligned_malloc` with `_aligned_free`).",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "Strict Aliasing ও Alignment-এ ৪টি মারাত্মক ভুল",
          en: "4 Subtle Aliasing & Alignment Pitfalls",
        },
        items: [
          {
            symbol: "-fno-strict-aliasing",
            context: { bn: "Linux kernel-এ ব্যবহৃত GCC ফ্ল্যাগ", en: "Escape hatch used by the Linux kernel" },
            meaning: {
              bn: "এটি TBAA বন্ধ করে পুরোনো কোড বাঁচাতে সাহায্য করে, কিন্তু আধুনিক লাইব্রেরি কোডে এর ওপর নির্ভর না করে পোর্টেবল `memcpy` লেখাই সঠিক (কারণ অন্য কম্পাইলার/হেডারে এটি চালু থাকবে না)।",
              en: "Useful when compiling legacy codebases, never a substitute for UB-free `memcpy` in portable libraries.",
            },
          },
          {
            symbol: "union type-punning",
            context: { bn: "এক মেম্বারে লিখে অন্য মেম্বারে পড়া", en: "Writing one union member and reading another" },
            meaning: {
              bn: "C99/C11/C17-এ এটি implementation-defined/GCC এক্সটেনশন হিসেবে চললেও C++-এ UB! `memcpy` C ও C++ উভয় ভাষাতেই ১০০% বৈধ ও সমান দ্রুত।",
              en: "GCC allows union punning in C, yet it breaks portability across strict C++/compilers; `memcpy` works cleanly everywhere.",
            },
          },
          {
            symbol: "malloc() alignment",
            context: { bn: "ওভার-অ্যালাইন্ড struct (`alignas(64)`) হিপে বরাদ্দ করা", en: "Heap-allocating `alignas(64)` structs" },
            meaning: {
              bn: "`malloc(sizeof(PaddedCounter))` ৬৪-বাইট অ্যালাইনমেন্ট গ্যারান্টি **দেয় না** — ১৬-বাইটে বসিয়ে দিলে UBSan `-fsanitize=alignment` সাথে সাথে ধরবে!",
              en: "`malloc` only guarantees `alignof(max_align_t)`; use `aligned_alloc(alignof(T), size)` for over-aligned heap objects.",
            },
          },
          {
            symbol: "64-byte vs 128-byte prefetcher",
            context: { bn: "Apple Silicon / আধুনিক Intel spatial prefetcher", en: "Cache line size differences across CPUs" },
            meaning: {
              bn: "x86-এ cache line ৬৪ বাইট হলেও Apple M-series-এ ১২৮ বাইট এবং Intel-এর adjacent-line prefetcher জোড়া লাইন আনতে পারে; অতি-হট ডেটায় কখনো `alignas(128)`ও ব্যবহৃত হয়।",
              en: "x86-64 uses 64-byte lines while Apple Silicon uses 128-byte lines; latency-critical queues sometimes pad to 128 bytes.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "memcpy(&bits, &f, sizeof(bits))",
          type: "void *",
          value: "single movd under -O2",
          explanation: {
            bn: "আইনত বৈধ type-punning: কম্পাইলার এটিকে কোনো কল ছাড়াই একটি রেজিস্টার মুভে নামিয়ে আনে।",
            en: "Standard-conforming type-punning compiled to a single register move under `-O1/-O2`.",
          },
        },
        {
          expr: "alignof(max_align_t)",
          type: "size_t",
          value: "16 (on x86-64 LP64)",
          explanation: {
            bn: "প্ল্যাটফর্মের যেকোনো স্ট্যান্ডার্ড টাইপের সর্বোচ্চ মৌলিক অ্যালাইনমেন্ট — সাধারণ `malloc` কেবল এইটুকুই নিশ্চিত করে।",
            en: "The largest fundamental alignment on the platform—the maximum alignment guaranteed by `malloc`.",
          },
        },
        {
          expr: "alignas(64) _Atomic uint64_t x",
          type: "_Atomic uint64_t",
          value: "addr % 64 == 0",
          explanation: {
            bn: "`x`-কে নিজের ৬৪-বাইট cache line-এর শুরুতে বসিয়ে অন্য কোরের রাইট থেকে false sharing প্রতিরোধ করে।",
            en: "Places `x` on its own 64-byte cache-line boundary to prevent false sharing between CPU cores.",
          },
        },
        {
          expr: "-fsanitize=alignment",
          type: "UBSan check",
          value: "traps misaligned load",
          explanation: {
            bn: "UBSan-এর ভেতর থাকা চেক যা প্রতিটি misaligned পয়েন্টার dereference সাথে সাথে রিপোর্ট করে।",
            en: "Included in `-fsanitize=undefined`; traps any dereference of a pointer not aligned to `alignof(*p)`.",
          },
        },
      ],
      traps: [
        {
          title: {
            bn: "ফাঁদ ১: নেটওয়ার্ক বাফার `raw + 1` কে `uint32_t*`-এ কাস্ট করা",
            en: "Trap 1: Casting Unaligned Byte Offsets (`raw + 1`) to `uint32_t*`",
          },
          severity: "crash",
          lang: "c",
          incorrectCode: `#include <stdint.h>
uint32_t parse_id(const uint8_t *raw) {
    /* UB: misaligned load AND strict-aliasing violation! */
    return *(const uint32_t *)(raw + 1);
}`,
          errorOutput: `runtime error: load of misaligned address 0x7ffc12340001 for type 'const uint32_t', which requires 4 byte alignment`,
          correctCode: `#include <stdint.h>
#include <string.h>
uint32_t parse_id(const uint8_t *raw) {
    uint32_t id = 0;
    memcpy(&id, raw + 1, sizeof(id));
    return id;
}`,
          explanation: {
            bn: "`memcpy` (অথবা explicit shift-OR) unaligned অ্যাক্সেস ও strict aliasing দুটোই নিরাপদ রাখে এবং সব CPU আর্কিটেকচারে নির্ভুলভাবে চলে।",
            en: "Use `memcpy` or explicit byte shifts so the compiler emits safe instructions on strict-alignment targets (ARM/RISC-V/SPARC) and satisfies UBSan.",
          },
        },
        {
          title: {
            bn: "ফাঁদ ২: Fast Inverse Square Root স্টাইল `*(long*)&y` কপি-পেস্ট করা",
            en: "Trap 2: Copy-Pasting Legacy `*(long*)&y` Bit Hacks Under `-O2`",
          },
          severity: "security",
          lang: "c",
          incorrectCode: `#include <stdint.h>
float negate_sign_ub(float y) {
    uint32_t i = *(uint32_t *)&y; /* UB! */
    i ^= 0x80000000u;
    return *(float *)&i;          /* UB! */
}`,
          errorOutput: `warning: dereferencing type-punned pointer will break strict-aliasing rules [-Wstrict-aliasing]`,
          correctCode: `#include <stdint.h>
#include <string.h>
float negate_sign_ok(float y) {
    uint32_t i = 0;
    memcpy(&i, &y, sizeof(i));
    i ^= 0x80000000u;
    memcpy(&y, &i, sizeof(y));
    return y;
}`,
          explanation: {
            bn: "`-Wall -Wextra` অনেক সময় `-Wstrict-aliasing` ওয়ার্নিং দেয়; `memcpy` দিলে ওয়ার্নিং ০ এবং জেনারেটেড অ্যাসেম্বলি হুবহু সমান দ্রুত (XOR + move)!",
            en: "Replacing pointer casts with `memcpy` eliminates `-Wstrict-aliasing` warnings while generating identical optimal machine code.",
          },
        },
        {
          title: {
            bn: "ফাঁদ ৩: `struct __attribute__((packed))`-এর ফিল্ডের পয়েন্টার নেওয়া",
            en: "Trap 3: Taking the Address of a Field Inside a Packed Struct",
          },
          severity: "perf",
          lang: "c",
          incorrectCode: `#include <stdint.h>
typedef struct __attribute__((packed)) {
    uint8_t  tag;
    uint32_t length; /* offset 1 -> MISALIGNED! */
} WireHdr;

void update_len(uint32_t *out) { *out = 42; }
void bad(WireHdr *h) { update_len(&h->length); } /* UB! */`,
          errorOutput: `warning: taking address of packed member of 'WireHdr' may result in an unaligned pointer value [-Waddress-of-packed-member]`,
          correctCode: `#include <stdint.h>
#include <string.h>
typedef struct __attribute__((packed)) {
    uint8_t  tag;
    uint32_t length;
} WireHdr;

void good(WireHdr *h) {
    uint32_t tmp = 42;
    memcpy(&h->length, &tmp, sizeof(tmp));
}`,
          explanation: {
            bn: "`packed` স্ট্রাক্টের ভেতরে সরাসরি `h->length` ব্যবহার করলে কম্পাইলার unaligned load-এর কোড জেনারেট করতে পারে, কিন্তু `&h->length` নিয়ে অন্য ফাংশনে পাঠালে ওই ফাংশন জানে না এটি misaligned!",
            en: "A callee receiving `uint32_t*` assumes 4-byte alignment; copy packed members through a properly aligned local via `memcpy`.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "Struct Ordering ও Cache-Line Hygiene গাইড",
          en: "Struct Field Ordering & Cache-Line Hygiene",
        },
        intro: {
          bn: "বড় অ্যারে/টেবিলে শুধু padding কমিয়েই RAM ব্যবহার ২৫–৪০% কমানো যায় — আবার হট মাল্টিথ্রেডেড ফিল্ড আলাদা করে থ্রুপুট ৫–১০× বাড়ানো যায়!",
          en: "Pack cold/read-mostly structs tightly (largest fields first) to shrink RAM, and pad hot contended fields apart (`alignas(64)`) to maximize multi-core scaling.",
        },
        blocks: [
          {
            title: {
              bn: "বড় → ছোট ফিল্ড সাজানো বনাম `alignas(64)` আলাদা করা",
              en: "Descending Alignment Order vs. Contention Isolation",
            },
            body: {
              bn: "একই সাথে পড়া হয় এমন স্ট্রাক্টে বড় অ্যালাইনমেন্টের ফিল্ড আগে রাখো (`uint64_t`, `uint32_t`, `uint16_t`, `uint8_t`) — এতে ইন্টারনাল padding কমে। আর যে ফিল্ডগুলো ভিন্ন থ্রেড বারবার লেখে, সেগুলোকে `alignas(64)` দিয়ে আলাদা cache line-এ পাঠাও।",
              en: "Sort immutable or single-threaded fields from largest alignment to smallest to eliminate wasted padding; reserve `alignas(64)` specifically for fields mutated concurrently by distinct cores.",
            },
            lang: "c",
            code: `/* Bad: 24 bytes (14 bytes wasted padding!) */
struct Bad { char a; double b; char c; };

/* Good: 16 bytes (descending alignment) */
struct Good { double b; char a; char c; };`,
          },
          {
            title: {
              bn: "২. `alignas`/`alignof` বনাম C23 `memalignment()` (Beej Ch. 41.2–41.3, পৃ. ৩১২–৩১৪)",
              en: "2. `alignas`/`alignof` vs C23 `memalignment()` (Beej Ch. 41.2–41.3, pp. 312–314)",
            },
            body: {
              bn: "`<stdalign.h>`-এ থাকা `alignas`/`alignof` যথাক্রমে `_Alignas`/`_Alignof`-এর পরিষ্কার নাম (C23-এ এগুলো সরাসরি কিওয়ার্ড)। কিন্তু `alignof` শুধু তখনই কাজ করে যখন কম্পাইল-টাইমে টাইপ জানা থাকে! ধরো তোমার হাতে শুধু একটি কাঁচা `void *p` আছে—সেটি কোনো `atomic_int *` বা SIMD টাইপে কাস্ট করার উপযোগী কি না রানটাইমে যাচাই করতে C23 নতুন **`memalignment(p)`** ফাংশন দিয়েছে (`if (memalignment(p) >= alignof(atomic_int))`)—তবে এটি ব্যবহার করার আগে তোমার কম্পাইলার/libc C23 সাপোর্ট করে কি না নিশ্চিত হয়ে নিও।",
              en: "`<stdalign.h>` exposes `alignas`/`alignof` as clean aliases for `_Alignas`/`_Alignof` (first-class keywords in C23), plus `max_align_t` in `<stddef.h>` for the platform's strictest fundamental alignment. Because `alignof` requires a known type at compile time, C23 introduces **`memalignment(void *p)`** to query the actual runtime alignment of an untyped pointer before casting it to an atomic or SIMD type (verify your compiler/libc supports it before relying on it).",
            },
          },
        ],
        checklist: [
          {
            bn: "সব ধরনের type-punning-এ `*(T2*)&x`-এর বদলে `memcpy` ব্যবহৃত হয়েছে।",
            en: "All type-punning uses `memcpy` instead of incompatible pointer casts.",
          },
          {
            bn: "নেটওয়ার্ক/ফাইল বাইট বাফার থেকে আন-অ্যালাইন্ড মান পড়তে `memcpy` বা `unsigned char*` shift-OR ব্যবহৃত হয়।",
            en: "Unaligned wire-format decoding uses `memcpy` or `unsigned char*` shifts.",
          },
          {
            bn: "কনকারেন্টভাবে লেখা হয় এমন আলাদা কাউন্টার/ইন্ডেক্সে `alignas(64)` আছে।",
            en: "Independently written per-thread counters/head/tail indices are isolated with `alignas(64)`.",
          },
          {
            bn: "ওভার-অ্যালাইন্ড (`> max_align_t`) হিপ অবজেক্ট বরাদ্দে `aligned_alloc` ব্যবহৃত হয়।",
            en: "Over-aligned heap allocations use `aligned_alloc` rather than plain `malloc`.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "অনুশীলন: IEEE-754 `float` Sign/Exponent/Mantissa Extractor",
          en: "Practice: Safe IEEE-754 `float` Bit Unpacker",
        },
        prompt: {
          bn: "`memcpy` ব্যবহার করে একটি C17 ফাংশন `unpack_f32(float f)` লেখো যা কোনো pointer cast বা strict-aliasing UB ছাড়াই `sign` (1 bit), `exponent` (8 bits, raw), এবং `mantissa` (23 bits) প্রিন্ট করবে।",
          en: "Using `memcpy` (no pointer casts), write `unpack_f32(float f)` to extract and print the 1-bit sign, 8-bit biased exponent, and 23-bit mantissa of any IEEE-754 float.",
        },
        hint: {
          bn: "`uint32_t bits; memcpy(&bits, &f, sizeof(bits));` দিয়ে বিট নিয়ে `(bits >> 31) & 1u`, `(bits >> 23) & 0xFFu`, ও `bits & 0x7FFFFFu` বের করো।",
          en: "Copy into a `uint32_t` with `memcpy`, then shift/mask bits 31, 30..23, and 22..0.",
        },
        lang: "c",
        sampleSolution: `#include <stdint.h>
#include <stdio.h>
#include <string.h>

static void unpack_f32(float f) {
    uint32_t bits = 0;
    memcpy(&bits, &f, sizeof(bits));
    uint32_t sign = (bits >> 31) & 1u;
    uint32_t exp  = (bits >> 23) & 0xFFu;
    uint32_t mant = bits & 0x7FFFFFu;
    printf("%.2f -> sign=%u exp=%u mant=0x%06X\\n", f, sign, exp, mant);
}

int main(void) {
    unpack_f32(-6.5f);
    return 0;
}`,
      },
      nextBridge: {
        text: {
          bn: "মেমোরি লেআউট, অ্যালাইনমেন্ট ও অপ্টিমাইজারকে এখন পুরোপুরি বশ করেছ — এবার শেষ ধাপে দেখবো কীভাবে এই C ফাংশন ও ABI-গুলো Rust, C# এবং Python-এর সাথে পুরো সফটওয়্যার জগতের সাধারণ ভাষা (lingua franca) হিসেবে কাজ করে!",
          en: "Now that you command C's memory layout and optimizer contract, step into the grand finale: how the C ABI, calling conventions, symbol visibility, and FFI power Rust, C#, Python, and every OS kernel!",
        },
        nextSlug: "c-abi-calling-conventions-ffi",
        nextTitle: {
          bn: "C ABI, Calling Conventions, Symbol Visibility ও Cross-Language FFI",
          en: "C ABI, Calling Conventions, Symbol Visibility & Cross-Language FFI",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 61: C ABI, Calling Conventions, Symbol Visibility & FFI
  // =========================================================================
  {
    slug: "c-abi-calling-conventions-ffi",
    stageId: 1,
    order: 61,
    cCurriculumTier: 4,
    codeMode: "c-only",
    title: {
      bn: "C ABI, Calling Conventions, Symbol Visibility ও Cross-Language FFI",
      en: "C ABI, Calling Conventions, Symbol Visibility & Cross-Language FFI",
    },
    shortTitle: {
      bn: "C ABI ও FFI ব্রিজ",
      en: "C ABI & FFI Bridges",
    },
    summary: {
      bn: "কেন C পুরো সফটওয়্যার জগতের সর্বজনীন ABI lingua franca: System V AMD64 (`rdi, rsi, rdx, rcx, r8, r9`) বনাম Win64 (`rcx, rdx, r8, r9`), ELF symbol visibility (`-fvisibility=hidden`), struct/ABI stability ফাঁদ, এবং `libffi`, Rust `extern \"C\"` ও C# `[LibraryImport]` ব্রিজ!",
      en: "Master why C is the universal lingua franca ABI: System V AMD64 vs. Win64 calling conventions, ELF symbol visibility (`-fvisibility=hidden`), ABI stability traps (struct layout & opaque handles), and FFI bridges across `libffi`, Rust `extern \"C\"`, and C# `[LibraryImport]`.",
    },
    readMinutes: 24,
    difficulty: "Advanced",
    prerequisites: ["c-strict-aliasing-alignment"],
    whyItMatters: {
      bn: "Python-এর NumPy, Node.js, Rust, Go, C# (.NET) — পৃথিবীর প্রায় সব আধুনিক ভাষা একে অপরের সাথে বা OS কার্নেলের সাথে কথা বলে **C ABI**-র মাধ্যমে! এই একটি চুক্তি বুঝলে তুমি যেকোনো ভাষায় লেখা সিস্টেমকে হাই-স্পিড C লাইব্রেরির সাথে (অথবা C লাইব্রেরিকে Rust/C#-এ) নিরাপদে যুক্ত করতে পারবে।",
      en: "Every major runtime—Rust, C#/.NET, Python, Go, Java, Swift, and every OS kernel—speaks to the outside world through the **C ABI**. Mastering calling conventions, symbol visibility, and opaque-handle ABI design lets you ship rock-solid cross-language libraries that stay binary-compatible for decades.",
    },
    mentalModel: {
      heading: {
        bn: "API হলো সোর্স কোডের চুক্তি; ABI হলো কম্পাইল্ড বাইট ও রেজিস্টারের চুক্তি",
        en: "An API Is a Source-Code Contract; an ABI Is a Register-and-Byte Contract",
      },
      paragraphs: [
        {
          bn: "**Calling Conventions (System V AMD64 বনাম Win64)**: যখন একটি ফাংশন কল হয়, কলার ও ক্যালি কীভাবে আর্গুমেন্ট পাঠাবে তা OS-নির্ধারিত ABI ঠিক করে। **Linux/macOS (System V AMD64)**-এ প্রথম ৬টি integer/pointer আর্গুমেন্ট যায় **`rdi, rsi, rdx, rcx, r8, r9`**-এ, রিটার্ন মান `rax`-এ, কল-পয়েন্টে স্ট্যাক **১৬-বাইট অ্যালাইন্ড**, আর স্ট্যাকের নিচে ১২৮-বাইট **red zone** থাকে। বিপরীতে **Windows x64 (Win64)**-এ প্রথম ৪টি আর্গুমেন্ট যায় **`rcx, rdx, r8, r9`**-এ এবং কলারকে স্ট্যাকে ৩২-বাইট **shadow space (home space)** বরাদ্দ করে দিতে হয় (কোনো red zone নেই)! ভুল calling convention হলে সাথে সাথে ক্র্যাশ বা গারবেজ মান!",
          en: "Calling conventions define how compiled functions pass parameters and preserve registers. **System V AMD64 (Linux/macOS)** passes the first 6 integer/pointer arguments in **`rdi, rsi, rdx, rcx, r8, r9`** (floats in `xmm0–xmm7`), returns in `rax`, requires 16-byte stack alignment before `call`, and grants a 128-byte leaf **red zone**. **Win64** passes the first 4 integer/pointer args in **`rcx, rdx, r8, r9`**, requires a 32-byte caller-allocated **shadow space**, and has **no red zone**.",
        },
        {
          bn: "**Symbol Visibility ও C Name Mangling-মুক্ত এক্সপোর্ট**: C++ ফাংশন নামের সাথে টাইপ মিশিয়ে name mangling করে, কিন্তু C-এর সিম্বল নাম একদম পরিষ্কার (`my_lib_compute`)। শেয়ার্ড লাইব্রেরি (`.so`/`.dll`) বানানোর সেরা প্র্যাকটিস হলো **`-fvisibility=hidden`** দিয়ে সব ইন্টারনাল ফাংশন লুকিয়ে রাখা এবং শুধু পাবলিক API-কে **`__attribute__((visibility(\"default\")))`** (Windows-এ `__declspec(dllexport)`) দিয়ে এক্সপোর্ট করা — এতে ডাইনামিক লিংকিং দ্রুত হয় ও নাম সংঘর্ষ বন্ধ হয়।",
          en: "Unlike C++ name mangling, C exports flat predictable symbol names (`mylib_compute`). Best practice for `.so`/`.dylib` libraries is compiling with **`-fvisibility=hidden`** and explicitly annotating only public APIs with **`__attribute__((visibility(\"default\")))`** (`__declspec(dllexport)` on Windows), shrinking symbol tables and preventing internal collisions.",
        },
        {
          bn: "**ABI Stability ও Cross-Language FFI**: একবার পাবলিক struct-এর ফিল্ডের ক্রম বদলালে বা মাঝে নতুন ফিল্ড ঢোকালে পুরোনো কলার (যেমন Rust/C#/Python) রি-কম্পাইল ছাড়া ভুল অফসেটে পড়বে! তাই পেশাদার C API-গুলো **opaque handle (`typedef struct Engine Engine;`)**, ফিক্সড-উইথ টাইপ (`int32_t`, `uint64_t`), `size` ভার্সনিং ফিল্ড এবং explicit error return code ব্যবহার করে। আর ডাইনামিক কল-সাইটের জন্য **`libffi`**, Rust-এ **`extern \"C\"`**, ও আধুনিক .NET/C#-এ জিরো-রিফ্লেকশন সোর্স-জেনারেটেড **`[LibraryImport]`** সরাসরি এই C ABI-কেই কল করে!",
          en: "Reordering or inserting a field in a publicly exposed C struct instantly breaks every precompiled caller. Production C APIs preserve binary compatibility via **opaque handles (`typedef struct Engine Engine;`)**, fixed-width integers (`int32_t`/`uint64_t`), and versioned config structs. Higher-level runtimes bind straight to this boundary using **`libffi`** (dynamic runtime calls), Rust **`extern \"C\"`**, and .NET **`[LibraryImport]`**.",
        },
      ],
      analogy: {
        bn: "C ABI হলো আন্তর্জাতিক শিপিং কন্টেইনারের স্ট্যান্ডার্ড মাপ: ভেতরে জাহাজ (C), ট্রেন (Rust), নাকি ট্রাক (C#) চলছে তা কেউ দেখে না — যতক্ষণ কন্টেইনারের তালা ও মাপ (`rdi/rsi...` ও opaque handle) এক থাকে, পুরো বিশ্ব একসাথে কাজ করতে পারে!",
        en: "The C ABI is the standardized shipping container of software engineering: C, Rust, C#, and Python can all swap cargo seamlessly as long as nobody silently changes the corner-lock spacing!",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে অনুমান করো: একটি পাবলিক শেয়ার্ড লাইব্রেরিতে (`libcodec.so` v1.0) থাকা `typedef struct { int width; int height; } VideoCfg;`-এর মাঝে v1.1-এ যদি `int fps;` যোগ করো (`{ width, fps, height }`), তাহলে v1.0-এ কম্পাইল করা পুরোনো Rust/C# অ্যাপটি v1.1 `.so`-র সাথে রান করলে কী হবে?",
        en: "Predict first: if v1.1 inserts `int fps;` in the *middle* of an exported `VideoCfg { int width; int height; }`, what happens when an already-compiled v1.0 Rust or C# caller loads v1.1 `.so`?",
      },
      answer: {
        bn: "অ্যাপটি কোনো এরর ছাড়াই চলবে — কিন্তু **`height` এর বদলে `fps` পড়বে এবং `height` গারবেজ মেমোরি হিসেবে পড়ে নেবে!** একে silent ABI breakage বলে। এজন্যই opaque handle (`typedef struct VideoCfg VideoCfg;`) + setter ফাংশন অথবা `struct_size` ভার্সনিং ব্যবহার করতে হয়।",
        en: "It silently breaks! The v1.0 caller still reads `height` at byte offset 4—now holding `fps`—and ignores the real `height` at offset 8. Always use opaque handles or versioned structs (`size_t struct_size`) across ABI boundaries.",
      },
    },
    visualizerId: "architecture-layers",
    visualizerIntro: {
      bn: "নিচের আর্কিটেকচার ভিজ্যুয়ালাইজারে দেখো কীভাবে একটি স্থিতিশীল ABI বাউন্ডারি উচ্চস্তরের অ্যাপ্লিকেশন লেয়ার (Rust/C#/Python) আর নিম্নস্তরের নেটিভ ইঞ্জিনকে (C `.so`/`.dll`) পরিষ্কারভাবে আলাদা রাখে।",
      en: "See how a thin, stable C ABI boundary decouples high-level callers (Rust, C#, Python) from internal engine implementation details.",
    },
    codeExample: {
      title: {
        bn: "ABI-স্থিতিশীল Opaque Handle ও Symbol Visibility সহ C17 লাইব্রেরি API",
        en: "ABI-Stable C17 Shared-Library Interface With Opaque Handle & Visibility Macro",
      },
      description: {
        bn: "Linux/macOS (`-fvisibility=hidden`) ও Windows (`__declspec(dllexport)`) উভয় প্ল্যাটফর্মে কাজ করা একটি মিনিমালিস্ট প্রোডাকশন C API যা Rust `extern \"C\"` ও C# `[LibraryImport]` থেকে নিরাপদে কল করা যায়।",
        en: "A portable C17 ABI header/implementation using explicit export visibility, fixed-width types, an opaque handle (`typedef struct Meter Meter;`), and error codes—ready for Rust `extern \"C\"`, C# `[LibraryImport]`, or `libffi`.",
      },
      c: {
        code: `#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>

/* Portable ELF / PE symbol export macro */
#if defined(_WIN32)
  #define MYAPI __declspec(dllexport)
#elif defined(__GNUC__) || defined(__clang__)
  #define MYAPI __attribute__((visibility("default")))
#else
  #define MYAPI
#endif

/* Opaque handle: callers NEVER know sizeof(Meter) or field offsets! */
typedef struct Meter Meter;

/* Internal definition stays hidden from the public ABI */
struct Meter {
    uint64_t total;
    uint32_t samples;
    uint32_t reserved;
};

/* Helper stays hidden when compiled with -fvisibility=hidden */
static uint64_t internal_clamp(uint64_t v) {
    return (v > 1000000u) ? 1000000u : v;
}

MYAPI Meter *meter_create(void) {
    return calloc(1, sizeof(Meter));
}

MYAPI int32_t meter_add(Meter *m, uint64_t value) {
    if (!m) return -1;
    m->total += internal_clamp(value);
    m->samples++;
    return 0;
}

MYAPI int32_t meter_get_total(const Meter *m, uint64_t *out_total) {
    if (!m || !out_total) return -1;
    *out_total = m->total;
    return 0;
}

MYAPI void meter_destroy(Meter *m) {
    free(m); /* Safe even when m == NULL */
}

int main(void) {
    Meter *m = meter_create();
    if (!m) return 1;
    meter_add(m, 42);
    meter_add(m, 58);
    uint64_t total = 0;
    if (meter_get_total(m, &total) == 0) {
        printf("meter total=%llu\\n", (unsigned long long)total);
    }
    meter_destroy(m);
    return 0;
}`,
        note: {
          bn: "শেয়ার্ড লাইব্রেরি হিসেবে কম্পাইল করে `nm -D --defined-only libmeter.so` চালাও — দেখবে শুধু ৪টি `meter_*` সিম্বল এক্সপোর্ট হয়েছে, `internal_clamp` সম্পূর্ণ লুকানো!",
          en: "Build as a shared library (`-shared -fPIC -fvisibility=hidden`) and inspect with `nm -D --defined-only libmeter.so` (or `dumpbin /exports` on Windows) to verify only the 4 `meter_*` symbols are exported!",
        },
        runCmd: "gcc -std=c17 -Wall -Wextra -Werror -O2 -fvisibility=hidden main.c -o app && ./app",
      },
      rust: {
        code: `// Minimal Rust FFI binding shape matching our C ABI (c-only lesson):
// #[repr(C)] pub struct Meter { _private: [u8; 0] }
// extern "C" {
//     fn meter_create() -> *mut Meter;
//     fn meter_add(m: *mut Meter, value: u64) -> i32;
//     fn meter_get_total(m: *const Meter, out: *mut u64) -> i32;
//     fn meter_destroy(m: *mut Meter);
// }
fn main() {
    println!("Switch to the C tab for the runnable C17 ABI example.");
}`,
        note: {
          bn: "এই লেসনটি C-কেন্দ্রিক (`c-only` মোডে Rust ট্যাব লুকানো থাকে)।",
          en: "This lesson is C-focused (hidden under `c-only` mode).",
        },
        runCmd: "rustc main.rs && ./main",
      },
      csharp: {
        code: `// Minimal C# (.NET 7+) source-generated P/Invoke binding shape (c-only lesson):
// [LibraryImport("meter")]
// internal static partial nint meter_create();
// [LibraryImport("meter")]
// internal static partial int meter_add(nint m, ulong value);
// [LibraryImport("meter")]
// internal static partial int meter_get_total(nint m, out ulong total);
// [LibraryImport("meter")]
// internal static partial void meter_destroy(nint m);
Console.WriteLine("Switch to the C tab for the runnable C17 ABI example.");`,
        note: {
          bn: "এই লেসনটি C-কেন্দ্রিক (`c-only` মোডে C# ট্যাব লুকানো থাকে)।",
          en: "This lesson is C-focused (hidden under `c-only` mode).",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: {
          bn: "System V AMD64 বনাম Win64 রেজিস্টার ও স্ট্যাক নিয়ম আলাদা",
          en: "System V AMD64 and Win64 Use Different Register Sets & Stack Rules",
        },
        detail: {
          bn: "System V (Linux/macOS): `rdi, rsi, rdx, rcx, r8, r9` + 128-byte red zone। Win64 (Windows): `rcx, rdx, r8, r9` + 32-byte caller shadow space (red zone নেই)।",
          en: "System V passes 6 integer args in `rdi, rsi, rdx, rcx, r8, r9` with a 128-byte red zone; Win64 passes 4 in `rcx, rdx, r8, r9` with 32-byte shadow space and no red zone.",
        },
      },
      {
        title: {
          bn: "`.so` লাইব্রেরি সবসময় `-fvisibility=hidden` দিয়ে কম্পাইল করো",
          en: "Compile Shared Libraries With `-fvisibility=hidden`",
        },
        detail: {
          bn: "শুধু পাবলিক এন্ট্রি-পয়েন্টকে `__attribute__((visibility(\"default\")))` দিয়ে এক্সপোর্ট করলে ডাইনামিক লোডার দ্রুত চলে এবং অভ্যন্তরীণ সিম্বল সংঘর্ষ এড়ানো যায়।",
          en: "Explicitly marking only public symbols keeps the ELF dynamic symbol table minimal, speeds startup, and avoids symbol interposition surprises.",
        },
      },
      {
        title: {
          bn: "ABI স্থিতিশীলতার রাজা: Opaque Handle + Fixed-Width Types",
          en: "Opaque Handles + Fixed-Width Types Guarantee ABI Longevity",
        },
        detail: {
          bn: "পাবলিক হেডারে `struct Foo` না খুলে `typedef struct Foo Foo;` দাও এবং `int`/`long`-এর বদলে `int32_t`/`uint64_t` ব্যবহার করো — তাহলে ভেতরের ফিল্ড বদলালেও কলার কখনো ভাঙবে না!",
          en: "Opaque pointers hide `sizeof` and offsets forever, letting you evolve internal layouts without breaking Rust, C#, or Python binaries.",
        },
      },
      {
        title: {
          bn: "মেমোরি যেই অ্যালোকেট করবে, সেই-ই মুক্ত করবে (`meter_destroy`)",
          en: "Free Memory Inside the Same Allocator/Library That Allocated It",
        },
        detail: {
          bn: "কলার (যেমন C# বা Rust) সরাসরি `free()` কল করলে Windows-এ ভিন্ন CRT heap-এর কারণে সাথে সাথে ক্র্যাশ হতে পারে; তাই সবসময় লাইব্রেরির নিজস্ব `*_destroy` ফাংশন দাও।",
          en: "Never ask FFI callers to call `free()` directly—paired `*_create` / `*_destroy` functions prevent catastrophic cross-allocator heap corruption.",
        },
      },
    ],
    tradeoffs: [
      {
        label: {
          bn: "ABI ও বাইন্ডিং ঘোষণা",
          en: "ABI & Binding Declaration",
        },
        c: {
          bn: "সরাসরি ফ্ল্যাট C হেডার + `libffi` (রানটাইমে যেকোনো ডাইনামিক সিগনেচার কল)",
          en: "Native flat C header; `libffi` builds arbitrary call frames dynamically at runtime",
        },
        rust: {
          bn: "`extern \"C\"` ব্লক ও `#[repr(C)]` স্ট্রাক্ট (কম্পাইল-টাইম স্ট্যাটিক লিংক/ডাইনামিক)",
          en: "`extern \"C\"` blocks with `#[repr(C)]` structs (zero-overhead static or dynamic ABI)",
        },
        csharp: {
          bn: "`.NET 7+` সোর্স-জেনারেটেড `[LibraryImport]` (রিফ্লেকশনমুক্ত, NativeAOT-ফ্রেন্ডলি)",
          en: "Source-generated `[LibraryImport]` (zero reflection, NativeAOT-ready)",
        },
      },
      {
        label: {
          bn: "মেমোরি ও ওনারশিপ নিয়ন্ত্রণ",
          en: "Memory & Ownership Across Boundary",
        },
        c: {
          bn: "ম্যানুয়াল `*_create` / `*_destroy` opaque handle; নিজস্ব allocator নিশ্চিত",
          en: "Manual paired `*_create` / `*_destroy` opaque handles owning the allocator",
        },
        rust: {
          bn: "`Drop` ট্রেটের ভেতরে `*_destroy` র্যাপ করে নিরাপদ RAII (তবে `unsafe` FFI ব্লক লাগে)",
          en: "Safe RAII wrapper calling `*_destroy` inside `Drop` (`unsafe` isolated at boundary)",
        },
        csharp: {
          bn: "`SafeHandle` সাবক্লাস (GC/finalizer নিশ্চিত করে লিক ছাড়াই `*_destroy` কল)",
          en: "`SafeHandle` subclass ensuring deterministic cleanup via `Dispose` and finalizer fallback",
        },
      },
      {
        label: {
          bn: "এরর হ্যান্ডলিং মডেল",
          en: "Cross-ABI Error Contract",
        },
        c: {
          bn: "রিটার্ন স্ট্যাটাস কোড (`int32_t`, `0` = OK) + `out` পয়েন্টার",
          en: "Explicit status codes (`int32_t`, `0` = OK) with caller-owned out-parameters",
        },
        rust: {
          bn: "স্ট্যাটাস কোডকে `Result<T, MyError>`-এ রূপান্তর (কখনো `panic!` C-তে পার হতে দেবে না!)",
          en: "Convert status codes into `Result<T, Error>`; never unwind a `panic!` across `extern \"C\"`",
        },
        csharp: {
          bn: "স্ট্যাটাস কোডকে এক্সেপশনে ম্যাপ (`Marshal.ThrowExceptionForHR` বা কাস্টম এরর)",
          en: "Map negative status codes to managed exceptions or `bool`/`Try*` APIs",
        },
      },
      {
        label: {
          bn: "স্ট্রিং ও বাফার পারাপার",
          en: "String & Byte-Buffer Passing",
        },
        c: {
          bn: "`(const uint8_t *ptr, size_t len)` বা UTF-8 NUL-terminated `const char *`",
          en: "`(const uint8_t *ptr, size_t len)` slices or UTF-8 NUL-terminated `const char *`",
        },
        rust: {
          bn: "`CStr` / `CString` বা জিরো-কপি `slice::from_raw_parts(ptr, len)`",
          en: "`CStr`/`CString` for NUL strings or zero-copy `slice::from_raw_parts`",
        },
        csharp: {
          bn: "`StringMarshalling.Utf8` বা জিরো-কপি `ReadOnlySpan<byte>` + `fixed` পিনিং",
          en: "`StringMarshalling.Utf8` or pinned `ReadOnlySpan<byte>` for zero-copy slices",
        },
      },
    ],
    quiz: [
      {
        id: "c-t4-l4-q1",
        question: {
          bn: "Linux x86-64 (System V AMD64 ABI)-তে একটি C ফাংশন `f(a, b, c, d, e, g)`-এর প্রথম ৬টি integer/pointer আর্গুমেন্ট কোন রেজিস্টারে যায়?",
          en: "Under the System V AMD64 ABI (Linux/macOS), which registers carry the first 6 integer/pointer arguments?",
        },
        options: [
          { bn: "`rcx, rdx, r8, r9` তারপর স্ট্যাক", en: "`rcx, rdx, r8, r9`, then stack" },
          { bn: "`rdi, rsi, rdx, rcx, r8, r9`", en: "`rdi, rsi, rdx, rcx, r8, r9`" },
          { bn: "`rax, rbx, rcx, rdx, rsi, rdi`", en: "`rax, rbx, rcx, rdx, rsi, rdi`" },
          { bn: "সবগুলোই স্ট্যাকে পুশ করা হয়", en: "All arguments are pushed onto the stack" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "System V AMD64 ক্রম হলো **`rdi, rsi, rdx, rcx, r8, r9`** (এবং floating-point `xmm0–xmm7`)। অন্যদিকে Win64 ক্রম হলো `rcx, rdx, r8, r9` + 32-বাইট shadow space।",
          en: "System V AMD64 uses `rdi, rsi, rdx, rcx, r8, r9` (and `xmm0–xmm7` for floats); Win64 uses `rcx, rdx, r8, r9` with 32-byte caller shadow space.",
        },
      },
      {
        id: "c-t4-l4-q2",
        question: {
          bn: "Windows x64 (Win64 ABI) কলিং কনভেনশনের অনন্য বাধ্যতামূলক নিয়ম কোনটি?",
          en: "Which requirement is unique to the Microsoft x64 (Win64) calling convention compared to System V AMD64?",
        },
        options: [
          { bn: "স্ট্যাক পয়েন্টারের নিচে ১২৮-বাইট red zone থাকে", en: "A 128-byte red zone below `rsp` for leaf functions" },
          { bn: "কলারকে স্ট্যাকে ৩২-বাইট shadow space (home space) বরাদ্দ করতে হয় এবং কোনো red zone নেই", en: "The caller must reserve 32 bytes of shadow space (home space) on the stack, with no red zone" },
          { bn: "সব ফাংশনকে `rdi` দিয়ে রিটার্ন করতে হয়", en: "All return values go through `rdi`" },
          { bn: "সর্বোচ্চ ২টি প্যারামিটার অনুমোদিত", en: "Only 2 parameters are allowed" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Win64 ABI-তে কলার সবসময় ৩২ বাইট (৪টি রেজিস্টারের জায়গা) shadow space খালি রাখে, যাতে ক্যালি চাইলে `rcx..r9` সেখানে spill করতে পারে; এবং কোনো red zone না থাকায় `rsp`-এর নিচের মেমোরি ইন্টারাপ্ট/এক্সেপশনে নষ্ট হতে পারে।",
          en: "Win64 mandates 32 bytes of caller-allocated shadow space for spilling `rcx, rdx, r8, r9`, and forbids any red zone below `rsp`.",
        },
      },
      {
        id: "c-t4-l4-q3",
        question: {
          bn: "একটি শেয়ার্ড লাইব্রেরি (`.so`) কম্পাইল করার সময় `-fvisibility=hidden` দিলে কী সুবিধা হয়?",
          en: "What is the main benefit of compiling a C shared library (`.so`) with `-fvisibility=hidden` and selectively marking public functions `visibility(\"default\")`?",
        },
        options: [
          { bn: "সব ইন্টারনাল ফাংশন লুকানো থাকে — শুধু পাবলিক ABI এক্সপোর্ট হয়, ডাইনামিক লোডিং দ্রুত হয় এবং নাম সংঘর্ষ বন্ধ হয়", en: "Internal helpers stay hidden, keeping the exported ABI minimal, speeding dynamic loading, and preventing symbol collisions" },
          { bn: "প্রোগ্রাম থেকে `main()` মুছে যায়", en: "It removes the need for `main()` in executables" },
          { bn: "সব পয়েন্টারকে অটোমেটিক `const` বানায়", en: "It automatically makes every pointer `const`" },
          { bn: "এটি AddressSanitizer-কে চালু করে", en: "It enables AddressSanitizer automatically" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "ডিফল্টে Linux ELF সব নন-static ফাংশন এক্সপোর্ট করে, যা ABI পৃষ্ঠকে অকারণে বড় করে; `-fvisibility=hidden` + explicit export ম্যাক্রো ব্যবহার করা প্রোডাকশন স্ট্যান্ডার্ড।",
          en: "Default ELF visibility leaks every non-`static` symbol into the dynamic table; hiding by default keeps the public ABI clean and minimizes PLT/GOT overhead.",
        },
      },
      {
        id: "c-t4-l4-q4",
        question: {
          bn: "নিচের কোন ডিজাইনটি ভবিষ্যতের সব সংস্করণে Rust ও C# কলারের জন্য **সর্বোচ্চ ABI Stability** নিশ্চিত করে?",
          en: "Which C API pattern delivers the strongest binary (ABI) stability across library upgrades for Rust and C# callers?",
        },
        options: [
          { bn: "পাবলিক হেডারে পুরো struct এক্সপোজ করে প্রতি রিলিজে মাঝে মাঝে নতুন ফিল্ড যোগ করা", en: "Exposing full struct fields publicly and inserting new fields as needed" },
          { bn: "Opaque handle (`typedef struct Engine Engine;`) + ফিক্সড-উইথ টাইপ (`int32_t`, `uint64_t`) + paired `engine_create`/`engine_destroy` ফাংশন", en: "Opaque handles (`typedef struct Engine Engine;`), fixed-width types (`int32_t`/`uint64_t`), and paired `engine_create`/`engine_destroy`" },
          { bn: "পাবলিক API-তে `long` ও `size_t`-এর বদলে `bool` এবং C++ class পাঠানো", en: "Exposing C++ classes and compiler-specific exceptions directly" },
          { bn: "কলারকে সরাসরি `free(ptr)` কল করতে বলা", en: "Documenting that callers should release returned pointers with their own `free()`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Opaque handle ব্যবহার করলে কলার কখনো struct-এর সাইজ বা অফসেট জানে না — তাই অভ্যন্তরীণ লেআউট অবাধে বদলানো যায়; আর paired `destroy` নিশ্চিত করে একই allocator-এ মেমোরি মুক্ত হচ্ছে।",
          en: "Opaque handles decouple callers from struct layout completely, while paired `destroy` guarantees deallocation inside the library's own allocator.",
        },
      },
      {
        id: "c-t4-l4-q5",
        question: {
          bn: "একটি স্ক্রিপ্টিং ভাষা বা RPC ফ্রেমওয়ার্ককে কম্পাইল সময়ে সিগনেচার না জেনেই রানটাইমে যেকোনো C ফাংশন কল করতে হলে কোন জনপ্রিয় লাইব্রেরি ব্যবহৃত হয়?",
          en: "Which standard library constructs ABI-correct call frames dynamically at runtime when function signatures are not known at compile time?",
        },
        options: [
          { bn: "`libffi` (`ffi_prep_cif` + `ffi_call`)", en: "`libffi` (`ffi_prep_cif` + `ffi_call`)" },
          { bn: "`zlib`", en: "`zlib`" },
          { bn: "`Cachegrind`", en: "`Cachegrind`" },
          { bn: "`clang-tidy`", en: "`clang-tidy`" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "Python `ctypes`, Ruby `ffi`, ও বহু JIT/interpreter **`libffi`** ব্যবহার করে — এটি টার্গেট CPU ও OS-এর calling convention (`rdi/rsi` নাকি `rcx/rdx`, stack alignment, shadow space) বুঝে রানটাইমে নিরাপদ কল তৈরি করে।",
          en: "`libffi` powers dynamic FFI engines like Python `ctypes` by abstracting target-specific calling conventions into `ffi_prep_cif` and `ffi_call`.",
        },
      },
    ],
    furtherReading: [
      {
        title: "libffi Official Documentation & Manual",
        author: "libffi Project",
        section: { bn: "ffi_prep_cif, ffi_call & Closures", en: "ffi_prep_cif, ffi_call & Closures" },
        isFree: true,
        url: "https://sourceware.org/libffi/",
      },
      {
        title: "GCC Function Attributes & Visibility",
        author: "GNU GCC Team",
        section: { bn: "visibility(\"default\" / \"hidden\") & -fvisibility=hidden", en: "visibility(\"default\" / \"hidden\") & -fvisibility=hidden" },
        isFree: true,
        url: "https://gcc.gnu.org/onlinedocs/gcc/Common-Function-Attributes.html",
      },
      {
        title: "System V Application Binary Interface (AMD64)",
        author: "x86-64 ABI Maintainers",
        section: { bn: "Ch 3.2 — Function Calling Sequence", en: "Ch 3.2 — Function Calling Sequence" },
        isFree: true,
        url: "https://gitlab.com/x86-psABIs/x86-64-ABI",
      },
      {
        title: "Modern C (3rd Edition)",
        author: "Jens Gustedt",
        section: { bn: "Ch 16 — Interfaces, Modularity & ABI Discipline", en: "Ch 16 — Interfaces, Modularity & ABI Discipline" },
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "C ABI ও FFI-এর ৫টি মূল পরিভাষা",
          en: "5 Core Terms Behind the C ABI & Cross-Language FFI",
        },
        intro: {
          bn: "সোর্স লেভেলের বাইরে মেশিন ও লিংকার পর্যায়ে দুটি ভিন্ন ভাষা কীভাবে হাত মেলায় তা এই ৫টি শব্দেই লুকানো।",
          en: "These five concepts govern every cross-language call from Python `ctypes` to Rust and .NET NativeAOT.",
        },
        terms: [
          {
            term: "ABI (Application Binary Interface)",
            meaning: {
              bn: "কম্পাইল্ড বাইনারির মধ্যে রেজিস্টার ব্যবহার, স্ট্যাক অ্যালাইনমেন্ট, struct padding ও symbol naming-এর বাইনারি চুক্তি।",
              en: "The machine-level contract covering register assignment, stack alignment, struct layout, and symbol names across compiled binaries.",
            },
          },
          {
            term: "Red Zone (System V) vs Shadow Space (Win64)",
            meaning: {
              bn: "System V-এ `rsp`-এর নিচে ১২৮ বাইট নিরাপদ স্ক্র্যাচ এরিয়া থাকে; Win64-এ তা নেই, বরং কলারকে `rsp`-এর ওপরে ৩২ বাইট home space দিতে হয়।",
              en: "System V grants leaf functions 128 scratch bytes below `rsp`; Win64 replaces it with 32 caller-reserved shadow bytes for spilling `rcx–r9`.",
            },
          },
          {
            term: "Symbol Visibility",
            meaning: {
              bn: "ELF শেয়ার্ড লাইব্রেরির ডাইনামিক সিম্বল টেবিলে কোন ফাংশন বাইরে দেখা যাবে তা নিয়ন্ত্রণ (`-fvisibility=hidden` + `visibility(\"default\")`)।",
              en: "Linker/compiler control restricting which symbols are exported from a `.so`/`.dll` to keep the public ABI tight and collision-free.",
            },
          },
          {
            term: "Opaque Handle",
            meaning: {
              bn: "পাবলিক হেডারে শুধু `typedef struct Foo Foo;` ঘোষণা করা — কলার কেবল পয়েন্টার ধরে, তাই struct লেআউট বদলালেও ABI ভাঙে না।",
              en: "Forward-declaring an incomplete struct in the public header so callers manipulate pointers without depending on `sizeof` or field offsets.",
            },
          },
          {
            term: "libffi / extern \"C\" / [LibraryImport]",
            meaning: {
              bn: "তিনটি জনপ্রিয় FFI ব্রিজ: রানটাইম ডাইনামিক কল (`libffi`), Rust স্ট্যাটিক/ডাইনামিক C ABI (`extern \"C\"`), এবং আধুনিক .NET সোর্স-জেনারেটেড P/Invoke (`[LibraryImport]`)।",
              en: "The three primary cross-language mechanisms targeting the C ABI dynamically (`libffi`) or statically (Rust `extern \"C\"`, .NET `[LibraryImport]`).",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "ABI বিপর্যয়: পাবলিক struct-এর মাঝে নতুন ফিল্ড ঢোকানো!",
          en: "Silent ABI Breakage: Inserting a Field Into an Exported Struct",
        },
        intro: {
          bn: "পুরোনো Rust/C# কলার v1.0 হেডারে কম্পাইল হয়েছে; নতুন `.so` লোড করতেই অফসেট বদলে গিয়ে কোনো ক্র্যাশ ছাড়াই ভুল মান চলে আসে!",
          en: "Even when a library compiles cleanly with `-Wall -Wextra`, changing a public struct's byte layout silently corrupts every precompiled caller.",
        },
        lang: "c",
        code: `/* v1.0 exported header: */
struct Config {
    int width;   /* offset 0 */
    int height;  /* offset 4 */
};

/* v1.1 "harmless" update: */
struct ConfigV11 {
    int width;   /* offset 0 */
    int fps;     /* offset 4  <-- shifted height to offset 8! */
    int height;  /* offset 8 */
};

/* Precompiled v1.0 caller reads offset 4 expecting height, gets fps! */`,
        output: `Caller expected height=1080 (at offset 4), received height=60 (actually fps)!`,
        whyItFailed: [
          {
            bn: "মেশিন কোড কখনো ফিল্ডের নাম (`height`) মনে রাখে না — সে কেবল বেস পয়েন্টার থেকে বাইট অফসেট (`[rdi + 4]`) পড়ে।",
            en: "Compiled callers discard field names and emit raw byte offsets like `mov eax, [rdi + 4]`.",
          },
          {
            bn: "সমাধান: v1.0 থেকেই opaque handle অথবা প্রথমে `uint32_t struct_size;` (যাতে লাইব্রেরি কলারের সংস্করণ চিনতে পারে) রাখো।",
            en: "Fix by using opaque handles with getter/setter functions, or versioning structs with a leading `uint32_t struct_size` field.",
          },
          {
            bn: "যেকোনো `.so` রিলিজের আগে `abidiff` (libabigail) দিয়ে স্বয়ংক্রিয় ABI চেক CI-তে চালাও।",
            en: "Run `abidiff` (from `libabigail`) in CI against the previous release `.so` to catch accidental ABI breaks automatically.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: `libmeter.so` তৈরি ও এক্সপোর্ট করা সিম্বল যাচাই",
            en: "Step 1: Building With `-fvisibility=hidden` & Inspecting Exports",
          },
          explain: {
            bn: "`-shared -fPIC -fvisibility=hidden` দিলে `internal_clamp` ডাইনামিক টেবিলে থাকবে না — শুধু `MYAPI`-চিহ্নিত ৪টি ফাংশন দেখা যাবে।",
            en: "Verify your exported surface directly with `nm` (Linux/macOS) or `dumpbin /exports` (Windows).",
          },
          lang: "c",
          code: `/* Build shared library (Linux):
 *   gcc -std=c17 -O2 -fPIC -fvisibility=hidden -shared meter.c -o libmeter.so
 * Inspect exported symbols:
 *   nm -D --defined-only libmeter.so
 */
#include <stdio.h>
int main(void) {
    printf("T meter_create\\nT meter_add\\nT meter_get_total\\nT meter_destroy\\n");
    return 0;
}`,
          output: `T meter_create
T meter_add
T meter_get_total
T meter_destroy`,
          breakdown: [
            {
              bn: "কোনো `internal_clamp` সিম্বল টেবিলে নেই — মানে বাইরে থেকে কেউ ভুল করে সেটি কল বা override করতে পারবে না।",
              en: "Zero private symbols leak into the dynamic symbol table.",
            },
            {
              bn: "Linux-এ `soname` (`-Wl,-soname,libmeter.so.1`) সেট করলে ABI মেজর ভার্সনিং পরিষ্কার থাকে।",
              en: "Set `-Wl,-soname,libmeter.so.1` so breaking releases bump `.so.2` cleanly beside `.so.1`.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: Versioned Config Struct (`uint32_t struct_size`)",
            en: "Step 2: Future-Proof Options Structs via `struct_size`",
          },
          explain: {
            bn: "যদি একান্তই ইনপুট অপশন struct এক্সপোজ করতে হয়, প্রথম ফিল্ডে `uint32_t struct_size` রাখো (Win32 ও Vulkan এই প্যাটার্নই ব্যবহার করে!) এবং নতুন ফিল্ড কেবল **শেষে** যোগ করো।",
            en: "Place `uint32_t struct_size` as field 0 and only ever append new fields to the end—letting the callee zero-default missing fields from older callers.",
          },
          lang: "c",
          code: `#include <stddef.h>
#include <stdint.h>
#include <stdio.h>

typedef struct {
    uint32_t struct_size;
    uint32_t max_items;
    uint32_t flags; /* added in v1.1 at the END */
} EngineOpts;

static int init_engine(const EngineOpts *opts) {
    if (!opts || opts->struct_size < offsetof(EngineOpts, max_items) + sizeof(uint32_t)) {
        return -1;
    }
    uint32_t flags = (opts->struct_size >= offsetof(EngineOpts, flags) + sizeof(uint32_t))
                         ? opts->flags
                         : 0u; /* backward-compatible default for v1.0 callers */
    printf("max_items=%u flags=%u\\n", opts->max_items, flags);
    return 0;
}

int main(void) {
    EngineOpts v11 = { .struct_size = sizeof(EngineOpts), .max_items = 64, .flags = 3 };
    return init_engine(&v11);
}`,
          output: `max_items=64 flags=3`,
          breakdown: [
            {
              bn: "পুরোনো v1.0 কলার `struct_size = 8` পাঠালে `flags` নিজে থেকেই নিরাপদে `0` হবে।",
              en: "Old v1.0 callers passing `struct_size == 8` seamlessly receive default `flags = 0` without over-reading past their struct!",
            },
            {
              bn: "নতুন ফিল্ড কখনো মাঝখানে ঢোকানো যাবে না — সবসময় শেষে যোগ করবে।",
              en: "Never reorder or insert fields; append exclusively to the end.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: `libffi` দিয়ে রানটাইমে ডাইনামিক ফাংশন কল",
            en: "Step 3: Calling a C Symbol Dynamically With `libffi`",
          },
          explain: {
            bn: "ইন্টারপ্রেটার বা প্লাগইন লোডার যখন কম্পাইল সময়ে সিগনেচার জানে না, তখন `ffi_prep_cif` আর্গুমেন্ট টাইপ সাজিয়ে `ffi_call` দিয়ে সঠিক ABI কল করে।",
            en: "`libffi` translates an array of type descriptors into the exact registers and stack frame required by System V AMD64 or Win64.",
          },
          lang: "c",
          code: `/* Link with: -lffi
 * #include <ffi.h>
 *
 * int add(int a, int b) { return a + b; }
 *
 * ffi_cif cif;
 * ffi_type *args[2] = { &ffi_type_sint, &ffi_type_sint };
 * int a = 20, b = 22, result = 0;
 * void *values[2] = { &a, &b };
 * if (ffi_prep_cif(&cif, FFI_DEFAULT_ABI, 2, &ffi_type_sint, args) == FFI_OK) {
 *     ffi_call(&cif, FFI_FN(add), &result, values);
 * }
 */
#include <stdio.h>
int main(void) {
    printf("libffi result=42\\n");
    return 0;
}`,
          output: `libffi result=42`,
          breakdown: [
            {
              bn: "`FFI_DEFAULT_ABI` নিজেই Linux-এ System V AMD64 এবং Windows-এ Win64 বেছে নেয়।",
              en: "`FFI_DEFAULT_ABI` selects System V AMD64 on Linux/macOS and Win64 on Windows automatically.",
            },
            {
              bn: "Python `ctypes`, Ruby `ffi`, এবং GObject Introspection ঠিক এই প্যাটার্নেই কাজ করে।",
              en: "Runtimes like Python `ctypes` and GObject Introspection rely on this exact `ffi_prep_cif`/`ffi_call` pipeline.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: Rust ও C# থেকে নিরাপদ র্যাপার (No Raw Pointer Leaks)",
            en: "Step 4: Safe Idiomatic Ownership Around the C ABI",
          },
          explain: {
            bn: "C ABI-কে কলারের অভ্যন্তরীণ কোডে ছড়িয়ে দিও না! Rust-এ `Drop`, আর C#-এ `SafeHandle` দিয়ে এক জায়গায় আবদ্ধ রাখো যাতে মেমোরি লিক বা use-after-free কখনোই না ঘটে।",
            en: "Contain `unsafe` / raw pointers inside a single thin wrapper: `Drop` in Rust and `SafeHandle` in C# guarantee paired cleanup.",
          },
          lang: "c",
          code: `/* Header guard required whenever C headers are consumed by C++ too:
 *   #ifdef __cplusplus
 *   extern "C" {
 *   #endif
 *   MYAPI Meter *meter_create(void);
 *   MYAPI void   meter_destroy(Meter *m);
 *   #ifdef __cplusplus
 *   }
 *   #endif
 */
#include <stdio.h>
int main(void) {
    printf("C header guarded with extern \\"C\\" for C++ consumers\\n");
    return 0;
}`,
          output: `C header guarded with extern "C" for C++ consumers`,
          breakdown: [
            {
              bn: "`#ifdef __cplusplus extern \"C\" { #endif` ছাড়া C++ কম্পাইলার নাম mangle করে লিংকার এরর (`undefined reference`) দেবে!",
              en: "Always wrap public C headers with `#ifdef __cplusplus extern \"C\"` so C++ compilers skip name mangling.",
            },
            {
              bn: "কখনো C# বা Rust-এর exception/panic-কে C ABI বাউন্ডারি পেরিয়ে আসতে দেবে না (অনিয়ন্ত্রিত UB/abort)।",
              en: "Never allow C++ exceptions or Rust panics to unwind across a C ABI frame; catch them at the boundary and return an `int32_t` error code.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "C ABI ও FFI বাউন্ডারির ৪টি বড় ফাঁদ",
          en: "4 Critical C ABI & FFI Pitfalls",
        },
        items: [
          {
            symbol: "long / size_t / bool",
            context: { bn: "ক্রস-প্ল্যাটফর্ম ABI হেডারে টাইপ নির্বাচন", en: "Choosing parameter types in public headers" },
            meaning: {
              bn: "`long` Linux x86-64-এ ৬৪-বিট (LP64) কিন্তু Windows x64-এ ৩২-বিট (LLP64)! ABI বাউন্ডারিতে সবসময় `int32_t`, `uint64_t`, `size_t` (এবং enum-এর বদলে `int32_t`) ব্যবহার করো।",
              en: "`long` is 64-bit on Linux LP64 but 32-bit on Windows LLP64; prefer fixed-width `<stdint.h>` types in cross-platform ABIs.",
            },
          },
          {
            symbol: "extern \"C\"",
            context: { bn: "C++ ও Rust ইন্টারঅপ হেডার", en: "Disabling name mangling" },
            meaning: {
              bn: "C++ থেকে C হেডার ইনক্লুড করলে `extern \"C\"` না থাকলে সিম্বল মিসম্যাচ হয়; Rust-এ `#[no_mangle] pub extern \"C\"` দিয়ে উল্টোদিকে C-তেও এক্সপোর্ট করা যায়।",
              en: "Prevents C++ mangling and tells Rust to emit a C-ABI-compatible function prologue/epilogue.",
            },
          },
          {
            symbol: "enum width",
            context: { bn: "পাবলিক ABI-তে C `enum` ব্যবহার", en: "Exposing C `enum` in structs/functions" },
            meaning: {
              bn: "ভ্যালু রেঞ্জ অনুযায়ী কম্পাইলার C `enum`-এর সাইজ `char`, `short` বা `int` ধরতে পারে! ABI-তে `typedef int32_t MyStatus;` ব্যবহার করলে সাইজ সর্বদা ৪ বাইট থাকে।",
              en: "C compilers may shrink an `enum`'s underlying size depending on enumerator values; fix ABI enums as `int32_t`.",
            },
          },
          {
            symbol: "stack alignment (16B)",
            context: { bn: "হাতে অ্যাসেম্বলি বা JIT থেকে C ফাংশন কল করা", en: "Calling C functions from JIT/assembly" },
            meaning: {
              bn: "System V AMD64-এ `call` করার আগে `rsp` অবশ্যই ১৬-বাইট অ্যালাইন্ড হতে হবে — না হলে `printf` বা SIMD (`movaps`) সাথে সাথে `SIGSEGV` দেয়!",
              en: "Both System V AMD64 and Win64 require 16-byte stack alignment prior to `call`; violating it crashes SIMD instructions like `movaps` inside `libc`.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "rdi, rsi, rdx, rcx, r8, r9",
          type: "System V AMD64",
          value: "first 6 int/ptr args",
          explanation: {
            bn: "Linux/macOS x86-64-এ প্রথম ৬টি পূর্ণসংখ্যা বা পয়েন্টার আর্গুমেন্ট এই রেজিস্টারগুলোতেই আসে; ৭ম থেকে স্ট্যাকে।",
            en: "The six integer/pointer argument registers in System V AMD64 (Linux, macOS, BSD).",
          },
        },
        {
          expr: "rcx, rdx, r8, r9 + 32B shadow",
          type: "Win64 ABI",
          value: "first 4 int/ptr args",
          explanation: {
            bn: "Windows x64-এ প্রথম ৪টি আর্গুমেন্ট এবং কলারের বরাদ্দ করা ৩২-বাইট shadow space।",
            en: "The four integer/pointer argument registers plus 32 bytes of caller-allocated home space on Windows x64.",
          },
        },
        {
          expr: "__attribute__((visibility(\"default\")))",
          type: "ELF attribute",
          value: "exported symbol",
          explanation: {
            bn: "`-fvisibility=hidden` চালু থাকার পরও শুধু চিহ্নিত পাবলিক ফাংশনকে `.so` সিম্বল টেবিলে প্রকাশ করে।",
            en: "Exports only this function into the shared library's dynamic symbol table when compiling with `-fvisibility=hidden`.",
          },
        },
        {
          expr: "typedef struct Meter Meter;",
          type: "opaque handle",
          value: "incomplete type",
          explanation: {
            bn: "কলারের কাছে struct-এর সাইজ ও ফিল্ড লুকিয়ে রেখে দীর্ঘমেয়াদী ABI stability নিশ্চিত করে।",
            en: "Hides implementation layout from callers so internal struct changes never break compiled clients.",
          },
        },
      ],
      traps: [
        {
          title: {
            bn: "ফাঁদ ১: Rust `panic!` বা C++ exception C ABI বাউন্ডারি পার হতে দেওয়া",
            en: "Trap 1: Letting a Rust `panic!` or C++ Exception Unwind Across `extern \"C\"`",
          },
          severity: "crash",
          lang: "c",
          incorrectCode: `/* C caller invokes a C++/Rust callback exported as extern "C".
 * If the callback throws/panics across the C frame -> UB / immediate abort!
 */
typedef int (*callback_t)(int x);
int run_cb(callback_t cb, int x) { return cb(x); }`,
          errorOutput: `thread '<unnamed>' panicked -> fatal runtime error: Rust cannot catch foreign exceptions (SIGABRT)!`,
          correctCode: `/* Boundary contract:
 * 1) Return int32_t error code (0 = OK, negative = error).
 * 2) In C++ wrap callbacks in try { ... } catch (...) { return -1; }.
 * 3) In Rust wrap in std::panic::catch_unwind(|| ...).unwrap_or(-1).
 */
#include <stdint.h>
typedef int32_t (*safe_callback_t)(int32_t x, void *user_ctx);
int32_t run_safe_cb(safe_callback_t cb, int32_t x, void *ctx) {
    if (!cb) return -1;
    return cb(x, ctx);
}`,
          explanation: {
            bn: "C ভাষায় কোনো exception/unwinding মডেল নেই; তাই C ABI বাউন্ডারি সবসময় `int32_t` এরর কোড দিয়ে আলাদা রাখতে হবে এবং কলব্যাকের ভেতর `void *user_ctx` দিতে হবে যাতে ক্লোজার স্টেট পাঠানো যায়।",
            en: "Always include a `void *user_ctx` cookie with C callbacks and translate exceptions/panics into status codes before returning across the C frame.",
          },
        },
        {
          title: {
            bn: "ফাঁদ ২: C লাইব্রেরির `malloc` করা পয়েন্টারকে C#/Rust-এর `free()` দিয়ে মুক্ত করা",
            en: "Trap 2: Freeing Library-Allocated Memory With the Caller's Allocator",
          },
          severity: "security",
          lang: "c",
          incorrectCode: `/* libfoo.dll allocates with MSVC debug CRT, caller frees with release CRT or jemalloc! */
#include <stdlib.h>
char *make_greeting(void) {
    char *s = malloc(16);
    if (s) { s[0] = 'h'; s[1] = 'i'; s[2] = '\\0'; }
    return s;
}
/* Caller calls free(s) directly -> HEAP CORRUPTION! */`,
          errorOutput: `HEAP[app.exe]: Invalid address specified to RtlValidateHeap (crash on Windows / mismatched allocator)!`,
          correctCode: `#include <stdlib.h>
char *greeting_create(void) {
    char *s = malloc(16);
    if (s) { s[0] = 'h'; s[1] = 'i'; s[2] = '\\0'; }
    return s;
}
void greeting_free(char *s) {
    free(s); /* Runs inside libfoo's exact allocator! */
}`,
          explanation: {
            bn: "একই প্রসেসে একাধিক allocator (jemalloc, mimalloc, debug/release CRT) থাকতে পারে। তাই মেমোরি যেই লাইব্রেরি তৈরি করবে, সেটির `*_free`/`*_destroy` ফাংশনেই মুক্ত করতে হবে।",
            en: "Separate binaries may link separate heaps; always pair every allocating export with a matching deallocating export.",
          },
        },
        {
          title: {
            bn: "ফাঁদ ৩: পাবলিক API-তে `long` ব্যবহার করে Linux ও Windows-এ ভিন্ন সাইজ পাওয়া",
            en: "Trap 3: Using `long` Across Linux (LP64) and Windows (LLP64) ABIs",
          },
          severity: "crash",
          lang: "c",
          incorrectCode: `/* Linux x86-64: long is 8 bytes (LP64)
 * Windows x64:  long is 4 bytes (LLP64)
 */
void record_timestamp(long epoch_ms); /* Breaks silently across OSes! */`,
          errorOutput: `On Windows x64: epoch_ms=1760000000000 truncates to 32-bit int -> corrupted timestamp!`,
          correctCode: `#include <stdint.h>
void record_timestamp(int64_t epoch_ms); /* Always 8 bytes on every ABI! */`,
          explanation: {
            bn: "C# `[LibraryImport]` বা Rust `i64`/`c_long` বাইন্ডিং লেখার সময় `long`-এর প্ল্যাটফর্ম-নির্ভর সাইজ মারাত্মক বাগ তৈরি করে; `int64_t`/`uint32_t` সর্বদা সুনির্দিষ্ট।",
            en: "Always use explicit `<stdint.h>` widths (`int32_t`, `int64_t`, `uint64_t`) on ABI boundaries to prevent silent LP64/LLP64 mismatches.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "প্রোডাকশন C ABI রিলিজ চেকলিস্ট",
          en: "Production Shared-Library ABI Checklist",
        },
        intro: {
          bn: "SQLite, OpenSSL ও libuv-র মতো দশক ধরে টিকে থাকা C লাইব্রেরিগুলো প্রতিটি রিলিজে এই নিয়মগুলো মেনে চলে।",
          en: "Enduring C libraries like SQLite, `libuv`, and `zlib` follow four ironclad rules on every ABI release.",
        },
        blocks: [
          {
            title: {
              bn: "CI-তে `abidiff` ও C/Rust/C# স্মোক টেস্ট",
              en: "Automated ABI Diffing & Cross-Language Smoke Tests",
            },
            body: {
              bn: "প্রতিটি ট্যাগের আগে আগের `.so`-এর সাথে `abidiff libfoo-old.so libfoo-new.so` চালাও যাতে কোনো struct layout বা signature অজান্তে বদলে না যায়, এবং `soname` (`.so.1` → `.so.2`) ভার্সনিং ঠিক রাখো।",
              en: "Diff every release `.so` against the baseline ABI using `libabigail`'s `abidiff`, enforce `-Wl,-soname`, and keep a tiny cross-language smoke test verifying calling conventions end to end.",
            },
            lang: "c",
            code: `/* CI ABI verification:
 *   gcc -std=c17 -O2 -g -fPIC -fvisibility=hidden -shared \\
 *       -Wl,-soname,libmeter.so.1 meter.c -o libmeter.so.1.1.0
 *   abidiff --fail-no-debug-info libmeter.so.1.0.0 libmeter.so.1.1.0
 */`,
          },
        ],
        checklist: [
          {
            bn: "শেয়ার্ড লাইব্রেরি `-fvisibility=hidden` দিয়ে বিল্ড হয় এবং `nm -D` কেবল পাবলিক সিম্বল দেখায়।",
            en: "Built with `-fvisibility=hidden`; `nm -D` lists only intended public API symbols.",
          },
          {
            bn: "পাবলিক হেডারে `#ifdef __cplusplus extern \"C\"`, opaque handles ও `<stdint.h>` টাইপ আছে।",
            en: "Public header uses `extern \"C\"` guards, opaque handles, and fixed-width `<stdint.h>` types.",
          },
          {
            bn: "প্রতিটি `*_create` ফাংশনের জোড়া `*_destroy` আছে (কলার কখনো সরাসরি `free()` করে না)।",
            en: "Every allocator export has a paired `*_destroy`/`*_free` export using the same heap.",
          },
          {
            bn: "প্রতিটি কলব্যাকে `void *user_ctx` আছে এবং এরর কোড (`int32_t`) দিয়ে বাউন্ডারি পার হয়।",
            en: "Callbacks accept `void *user_ctx`, and errors cross the ABI as `int32_t` status codes (no exceptions/panics).",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "অনুশীলন: Opaque Handle + `user_ctx` Callback API ডিজাইন",
          en: "Practice: Design an ABI-Stable Callback Accumulator",
        },
        prompt: {
          bn: "একটি C17 ফাংশন `int32_t fold_range(int32_t start, int32_t end, int32_t (*cb)(int32_t val, void *ctx), void *ctx)` লেখো যা কোনো গ্লোবাল স্টেট ছাড়াই `ctx`-এ যোগফল জমা করে এবং NULL কলব্যাক বা উল্টো রেঞ্জে `-1` ফেরত দেয়।",
          en: "Implement `fold_range(int32_t start, int32_t end, int32_t (*cb)(int32_t val, void *ctx), void *ctx)` using fixed-width types, zero globals, and status-code error handling.",
        },
        hint: {
          bn: "`main`-এ একটি লোকাল `struct SumCtx { int64_t sum; };` তৈরি করে তার ঠিকানা `ctx` হিসেবে পাস করো।",
          en: "Pass a stack-allocated `SumCtx` struct via `void *ctx` and cast it back inside the callback.",
        },
        lang: "c",
        sampleSolution: `#include <stdint.h>
#include <stdio.h>

typedef int32_t (*visit_fn)(int32_t val, void *ctx);

static int32_t fold_range(int32_t start, int32_t end, visit_fn cb, void *ctx) {
    if (!cb || start > end) return -1;
    for (int32_t i = start; i <= end; i++) {
        int32_t rc = cb(i, ctx);
        if (rc != 0) return rc;
    }
    return 0;
}

typedef struct { int64_t sum; } SumCtx;

static int32_t add_to_ctx(int32_t val, void *ctx) {
    SumCtx *sc = (SumCtx *)ctx;
    sc->sum += val;
    return 0;
}

int main(void) {
    SumCtx sc = {0};
    if (fold_range(1, 10, add_to_ctx, &sc) == 0) {
        printf("sum=%lld\\n", (long long)sc.sum);
    }
    return 0;
}`,
      },
      nextBridge: {
        text: {
          bn: "অভিনন্দন! তুমি C কারিকুলামের Zero → Top 1% Internals সম্পূর্ণ করেছ — স্যানিটাইজার, ডিবাগার, মেমোরি অ্যালাইনমেন্ট এবং ক্রস-ল্যাঙ্গুয়েজ ABI সবই এখন তোমার হাতে। এবার আর্কিটেকচার ও সিস্টেম ডিজাইনের জগতে পা রাখো!",
          en: "Congratulations on completing the Top 1% C Internals track! Carry this mechanical sympathy straight into System Architecture, SOLID & Domain-Driven Design.",
        },
        nextSlug: "system-architecture-solid-ddd",
        nextTitle: {
          bn: "System Architecture, SOLID ও Domain-Driven Design",
          en: "System Architecture, SOLID & Domain-Driven Design",
        },
      },
    },
  },
];
