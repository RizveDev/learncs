import type { DeepChapterContent } from "@/types/content";

export const STACK_HEAP_DEEP: DeepChapterContent = {
  primer: {
    title: {
      bn: "একটি প্রোগ্রামের RAM-এর ৫টি এলাকা (Process Memory Layout)",
      en: "The 5 Regions Inside Every Running Process",
    },
    intro: {
      bn: "যেকোনো প্রোগ্রাম চালু হলে অপারেটিং সিস্টেম তাকে নিচের প্রধান অঞ্চলগুলোতে সাজিয়ে দেয়। এই মানচিত্র মাথায় থাকলেই Stack বনাম Heap পরিষ্কার হবে।",
      en: "Every running program gets a virtual address space divided into these core regions. Keep this map in mind while learning Stack vs Heap.",
    },
    terms: [
      {
        term: "Text (Code)",
        meaning: {
          bn: "কম্পাইল করা মেশিন ইনস্ট্রাকশনগুলো থাকে। এটি read-only যাতে প্রোগ্রাম নিজেই নিজের কোড নষ্ট না করে।",
          en: "Holds compiled machine instructions; marked read-only for safety.",
        },
      },
      {
        term: "Data & BSS",
        meaning: {
          bn: "গ্লোবাল ও `static` ভ্যারিয়েবল—`Data`-তে ইনিশিয়ালাইজড মান, আর `BSS`-এ শূন্য দিয়ে শুরু হওয়া ভ্যারিয়েবল।",
          en: "Stores global and `static` variables (`Data` for initialized, `BSS` for zero-initialized).",
        },
      },
      {
        term: "Heap (↑)",
        meaning: {
          bn: "ডায়নামিক মেমোরি, যা রানটাইমে বড় হয় (`malloc`, `Box::new`, `new Class()`). ফাংশন শেষ হলেও টিকে থাকে।",
          en: "Dynamic memory requested at runtime (`malloc`, `Box::new`, `new`). Outlives individual function calls.",
        },
      },
      {
        term: "Stack (↓)",
        meaning: {
          bn: "ফাংশন কল ও লোকাল ভ্যারিয়েবলের অতি-দ্রুত LIFO জায়গা। সাধারণত Linux-এ ~৮ MB বা Windows-এ ~১ MB সীমা।",
          en: "Ultra-fast LIFO region for function calls and locals. Usually capped around ~8 MB (Linux) or ~1 MB (Windows).",
        },
      },
    ],
  },

  naiveExample: {
    heading: {
      bn: "প্রথম চেষ্টা: লোকাল অ্যারের ঠিকানা রিটার্ন করা (Dangling Pointer!)",
      en: "First Attempt: Returning the Address of a Local Stack Array",
    },
    intro: {
      bn: "ধরো একটা ফাংশন ১০টা সংখ্যার অ্যারে বানিয়ে `main`-এ ফেরত দিতে চায়। নবিশরা প্রায়ই লোকাল ভ্যারিয়েবলের ঠিকানা রিটার্ন করে ফেলে—আর শুরু হয় ভূতুড়ে বাগ!",
      en: "Suppose a helper function builds an array and tries to return it. Returning a local Stack array's address produces a classic dangling pointer!",
    },
    lang: "c",
    code: `#include <stdio.h>

int *make_numbers(void) {
    int local[3] = {10, 20, 30};
    return local; // DANGER: lives on make_numbers's Stack Frame!
}

int main(void) {
    int *nums = make_numbers();
    printf("%d %d %d\\n", nums[0], nums[1], nums[2]);
    return 0;
}`,
    output: `warning: function returns address of local variable [-Wreturn-local-addr]
(At runtime: prints garbage like 32766 0 -842150451, or crashes!)`,
    whyItFailed: [
      {
        bn: "`local` অ্যারে `make_numbers`-এর Stack Frame-এ ছিল। `return` করার সাথে সাথে ওই ফ্রেম পপ হয়ে যায়।",
        en: "`local` lived inside `make_numbers`'s Stack Frame, which is popped immediately on return.",
      },
      {
        bn: "`main` এখন এমন এক ঠিকানা ধরে আছে যেখানে পরের যেকোনো ফাংশন কল নতুন ডেটা লিখে দেবে—এটিই **dangling pointer**।",
        en: "`main` now holds a **dangling pointer** pointing at memory the next function call will silently overwrite.",
      },
      {
        bn: "একইভাবে Stack-এ বিশাল অ্যারে নিলে (যেমন `int big[5000000];` ~২০ MB) সরাসরি **Stack Overflow** ক্র্যাশ হয়!",
        en: "Also, declaring huge arrays on the Stack (e.g., `int big[5000000];`) exhausts the small Stack limit and triggers a **Stack Overflow**.",
      },
    ],
  },

  microSteps: [
    {
      stepTitle: {
        bn: "ধাপ ১: Heap থেকে মেমোরি চাও (`malloc`)",
        en: "Step 1: Request Persistent Memory on the Heap (`malloc`)",
      },
      explain: {
        bn: "`malloc(bytes)` হিপে নির্দিষ্ট বাইট জায়গা বরাদ্দ করে এবং তার শুরুর ঠিকানা দেয়। ফাংশন শেষ হলেও এটি মুছে যায় না।",
        en: "`malloc(bytes)` reserves raw bytes on the Heap and returns the starting address. That block stays alive until freed.",
      },
      lang: "c",
      code: `#include <stdio.h>
#include <stdlib.h>

int *make_numbers(size_t n) {
    int *arr = malloc(n * sizeof(*arr));
    if (arr == NULL) return NULL; // always check!
    for (size_t i = 0; i < n; i++) arr[i] = (int)(i + 1) * 10;
    return arr;
}

int main(void) {
    int *nums = make_numbers(3);
    if (nums != NULL) {
        printf("%d %d %d\\n", nums[0], nums[1], nums[2]);
        free(nums);
        nums = NULL;
    }
    return 0;
}`,
      output: `10 20 30`,
      breakdown: [
        {
          bn: "`sizeof(*arr)` লেখা `sizeof(int)` লেখার চেয়ে নিরাপদ—টাইপ বদলালেও বাগ হয় না।",
          en: "Using `sizeof(*arr)` stays accurate even if you later change `arr`'s element type.",
        },
        {
          bn: "মেমোরি শেষ হয়ে গেলে `malloc` `NULL` ফেরত দেয়, তাই ব্যবহারের আগে অবশ্যই চেক করতে হয়।",
          en: "Always check for `NULL`—allocation can fail under memory pressure.",
        },
      ],
    },
    {
      stepTitle: {
        bn: "ধাপ ২: শূন্য-ভরা হিপ মেমোরি (`calloc`)",
        en: "Step 2: Zero-Initialized Allocation (`calloc`)",
      },
      explain: {
        bn: "`malloc`-এ পুরোনো আবর্জনা ডেটা থাকতে পারে; কিন্তু `calloc(count, size)` প্রতিটি বাইট শূন্য (`0`) দিয়ে পরিষ্কার করে দেয়।",
        en: "`malloc` leaves old uninitialized bytes behind; `calloc(count, size)` also checks integer overflow and zeroes every byte.",
      },
      lang: "c",
      code: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *counts = calloc(5, sizeof(*counts));
    if (!counts) return 1;
    printf("counts[0]=%d, counts[4]=%d\\n", counts[0], counts[4]);
    free(counts);
    return 0;
}`,
      output: `counts[0]=0, counts[4]=0`,
      breakdown: [
        {
          bn: "`calloc` কাউন্টার বা হ্যাশ টেবিল বাকেট তৈরির জন্য চমৎকার, যেখানে সব ঘর শুরুতে `0` থাকা দরকার।",
          en: "`calloc` is ideal for counters or hash buckets that must begin at zero.",
        },
      ],
    },
    {
      stepTitle: {
        bn: "ধাপ ৩: নিরাপদে সাইজ বাড়াও (`realloc`)",
        en: "Step 3: Resize Safely With a Temp Pointer (`realloc`)",
      },
      explain: {
        bn: "`realloc` ব্লকটিকে বড় করে—দরকার হলে নতুন জায়গায় কপি করে পুরোনোটি ফ্রি করে। তাই সরাসরি `arr = realloc(arr, ...)` লেখা বিপজ্জনক!",
        en: "`realloc` may move your buffer to a new address or return `NULL` on failure. Always store its result in a temporary pointer first!",
      },
      lang: "c",
      code: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *arr = malloc(2 * sizeof(*arr));
    if (!arr) return 1;
    arr[0] = 5; arr[1] = 10;

    int *tmp = realloc(arr, 4 * sizeof(*arr));
    if (!tmp) {
        free(arr); // original pointer is still valid!
        return 1;
    }
    arr = tmp;
    arr[2] = 15; arr[3] = 20;
    printf("%d %d %d %d\\n", arr[0], arr[1], arr[2], arr[3]);
    free(arr);
    return 0;
}`,
      output: `5 10 15 20`,
      breakdown: [
        {
          bn: "`tmp` ব্যবহার করলে `realloc` ব্যর্থ হলেও আসল `arr` হারায় না—তাই memory leak এড়ানো যায়।",
          en: "Capturing into `tmp` prevents losing the original `arr` pointer (and leaking it) if `realloc` fails.",
        },
      ],
    },
    {
      stepTitle: {
        bn: "ধাপ ৪: কাজ শেষে ফেরত দাও (`free`) ও `NULL` বসাও",
        en: "Step 4: Release Memory (`free`) and Nullify the Pointer",
      },
      explain: {
        bn: "C-তে প্রতিটি `malloc` / `calloc`-এর বিপরীতে ঠিক **একটি** `free` থাকতে হবে—না হলে মেমোরি লিক হয়, আর দুবার করলে ক্র্যাশ/সিকিউরিটি হোল হয়!",
        en: "Every C allocation needs **exactly one** matching `free`. Zero means a leak; two means undefined behavior and exploitable heap corruption.",
      },
      lang: "c",
      code: `#include <stdlib.h>

int main(void) {
    int *p = malloc(sizeof(*p));
    if (!p) return 1;
    *p = 99;

    free(p);
    p = NULL; // calling free(NULL) is safely a no-op!
    free(p);
    return 0;
}`,
      output: `(Exits cleanly with code 0 — no leak, no double-free)`,
      breakdown: [
        {
          bn: "`free(p)` করার পর `p = NULL;` লিখলে ভুল করে আবার `*p` বা `free(p)` হলেও লুকানো মেমোরি করাপশন হয় না।",
          en: "Setting `p = NULL` after freeing turns accidental duplicate frees into harmless no-ops.",
        },
      ],
    },
  ],

  symbolWarning: {
    title: {
      bn: "তুলনামূলক সতর্কতা: হিপ মেমোরি কে মুক্ত করে?",
      en: "Who Frees Heap Memory in C vs Rust vs C#?",
    },
    items: [
      {
        symbol: "free(ptr) [C]",
        context: { bn: "সম্পূর্ণ ম্যানুয়াল", en: "Manual programmer control" },
        meaning: {
          bn: "তুমি না ডাকলে মেমোরি কখনোই মুক্ত হবে না; ভুল করে দুবার ডাকলে ক্র্যাশ/UAF ঝুঁকি।",
          en: "If you forget, it leaks; if you free twice or early, you get heap corruption.",
        },
      },
      {
        symbol: "Drop [Rust]",
        context: { bn: "স্বয়ংক্রিয় (Compile-time RAII)", en: "Deterministic compile-time RAII" },
        meaning: {
          bn: "`Box<T>` বা `Vec<T>` স্কোপের বাইরে গেলেই কম্পাইলার ঠিক জায়গায় `drop()` কল বসিয়ে দেয়—GC নেই!",
          en: "The compiler injects `drop()` automatically when the owner exits scope—zero GC pauses.",
        },
      },
      {
        symbol: "GC [C#]",
        context: { bn: "স্বয়ংক্রিয় (Runtime Collector)", en: "Tracing Garbage Collector" },
        meaning: {
          bn: "অব্যবহৃত `class` অবজেক্টগুলো Gen0/1/2 কালেক্টর সময়মতো পরিষ্কার করে। ফাইল/সকেটের জন্য `using` (`IDisposable`) লাগে।",
          en: "The .NET GC reclaims unreachable objects automatically, while unmanaged resources still need `using` (`IDisposable`).",
        },
      },
      {
        symbol: "malloc ≠ syscall",
        context: { bn: "বড় ভুল ধারণা!", en: "Common myth!" },
        meaning: {
          bn: "প্রতিটি `malloc` কার্নেলে যায় না! `glibc`/`jemalloc` বড় খণ্ড এনে ইউজারস্পেস থেকেই দ্রুত ভাগ করে দেয়।",
          en: "Not every `malloc` hits the kernel—allocators request large arenas via `brk`/`mmap` and carve small blocks in userspace.",
        },
      },
    ],
  },

  expressionInspector: [
    {
      expr: "int x = 10;",
      type: "Stack (4 bytes)",
      value: "Instant (~1 CPU cycle)",
      explanation: {
        bn: "শুধু Stack Pointer রেজিস্টার (`rsp`) সরিয়ে জায়গা নেওয়া হয়—পৃথিবীর সবচেয়ে দ্রুত অ্যালোকেশন।",
        en: "Allocated simply by adjusting the CPU Stack Pointer (`rsp`)—virtually free.",
      },
    },
    {
      expr: "malloc(100)",
      type: "Heap (C raw ptr)",
      value: "void* (nullable)",
      explanation: {
        bn: "অ্যালোকেটরের free-list থেকে ১০০ বাইট (প্লাস হেডার/অ্যালাইনমেন্ট) নেয়; ম্যানুয়ালি `free` করতে হবে।",
        en: "Served from the allocator's free-list with metadata overhead; you own the lifetime.",
      },
    },
    {
      expr: "Box::new(10)",
      type: "Heap (Rust owned)",
      value: "Box<i32>",
      explanation: {
        bn: "পয়েন্টারটি Stack-এ, আর মান `10` Heap-এ। মালিক স্কোপ ছাড়লেই স্বয়ংক্রিয়ভাবে `drop` হয়।",
        en: "Stores the pointer on the Stack and `10` on the Heap. Freed deterministically on scope exit.",
      },
    },
    {
      expr: "new User()",
      type: "Heap (C# managed)",
      value: "User reference",
      explanation: {
        bn: "Gen0 bump-pointer থেকে অতি দ্রুত অ্যালোকেট হয়, পরে Tracing GC অব্যবহৃত হলে পরিষ্কার করে।",
        en: "Allocated rapidly via Gen0 bump-pointer; reclaimed later by the generational GC.",
      },
    },
  ],

  traps: [
    {
      title: {
        bn: "Trap 1 (C): Memory Leak — লুপে `malloc`, কিন্তু `free` নেই",
        en: "Trap 1 (C): Silent Memory Leak in a Loop",
      },
      severity: "perf",
      lang: "c",
      incorrectCode: `void handle_req(void) {
    char *buf = malloc(1024);
    // oops, forgot free(buf)!
}`,
      errorOutput: `==1234== definitely lost: 1,024 bytes in 1 blocks (AddressSanitizer LeakSanitizer)`,
      correctCode: `void handle_req(void) {
    char *buf = malloc(1024);
    if (!buf) return;
    /* process request */
    free(buf);
}`,
      explanation: {
        bn: "সার্ভারে প্রতি রিকোয়েস্টে ১ KB লিক হলে কয়েক ঘণ্টায় পুরো RAM ভরে গিয়ে OOM-Killer প্রসেস মেরে ফেলবে।",
        en: "Small leaks inside hot server loops steadily exhaust RAM until the OS OOM-killer terminates your process.",
      },
    },
    {
      title: {
        bn: "Trap 2 (C): Use-After-Free (UAF) — ফ্রি করার পর পড়া/লেখা",
        en: "Trap 2 (C): Use-After-Free (Critical Security Bug)",
      },
      severity: "security",
      lang: "c",
      incorrectCode: `int *p = malloc(sizeof(*p));
*p = 42;
free(p);
printf("%d\\n", *p); // UAF!`,
      errorOutput: `==1234==ERROR: AddressSanitizer: heap-use-after-free on address 0x602000000010`,
      correctCode: `int *p = malloc(sizeof(*p));
if (!p) return 1;
*p = 42;
printf("%d\\n", *p);
free(p);
p = NULL;`,
      explanation: {
        bn: "মুক্ত করা মেমোরি অন্য কোনো সেন্সিটিভ অবজেক্টকে দেওয়া হতে পারে। ব্রাউজার ও কার্নেলের বহু গুরুতর CVE এই UAF থেকেই আসে।",
        en: "Once freed, the allocator may hand those bytes to another object—making UAF one of the most exploited memory vulnerabilities.",
      },
    },
    {
      title: {
        bn: "Trap 3 (Rust): `Vec` বড় করলে পুরোনো এলিমেন্টের রেফারেন্স নষ্ট → `E0502`",
        en: "Trap 3 (Rust): Mutating a `Vec` While Holding an Element Reference → `E0502`",
      },
      severity: "compile-error",
      lang: "rust",
      incorrectCode: `let mut v = vec![1, 2, 3];
let first = &v[0]; // immutable borrow
v.push(4);         // may reallocate Heap buffer!
println!("{first}");`,
      errorOutput: `error[E0502]: cannot borrow \`v\` as mutable because it is also borrowed as immutable`,
      correctCode: `let mut v = vec![1, 2, 3];
let first_val = v[0]; // copy value or print before push
v.push(4);
println!("{first_val}");`,
      explanation: {
        bn: "`v.push(4)` হিপ বাফার নতুন ঠিকানায় সরিয়ে দিলে `first` dangling হয়ে যেত! Rust কম্পাইল টাইমেই এটি আটকে দেয়।",
        en: "If `push` reallocates the backing Heap buffer, `first` would dangle—so Rust stops the bug before your code even compiles.",
      },
    },
    {
      title: {
        bn: "Trap 4 (C#): `IDisposable` রিসোর্স `using` ছাড়া খোলা রাখা",
        en: "Trap 4 (C#): Forgetting `using` on Unmanaged Resources",
      },
      severity: "perf",
      lang: "csharp",
      incorrectCode: `var stream = File.OpenRead("data.bin");
// If an exception is thrown here, the OS file handle leaks!
Process(stream);`,
      errorOutput: `IOException: The process cannot access the file because it is being used by another process.`,
      correctCode: `using var stream = File.OpenRead("data.bin");
Process(stream); // Dispose() guaranteed even on exception!`,
      explanation: {
        bn: "GC শুধু managed RAM পরিষ্কার করে—ফাইল হ্যান্ডেল, সকেট ও DB কানেকশনের মতো OS রিসোর্স দ্রুত ছাড়তে `using` আবশ্যক।",
        en: "The GC tracks memory, not OS handles like files or sockets. `using` guarantees immediate deterministic cleanup via `Dispose()`.",
      },
    },
  ],

  advancedDive: {
    heading: {
      bn: "কার্নেল অ্যালোকেশন (`brk` বনাম `mmap`), `jemalloc`, এবং .NET Generational GC",
      en: "Inside Allocators: `brk`/`mmap`, `jemalloc`/`TCMalloc`, and .NET Gen0/1/2 GC",
    },
    intro: {
      bn: "সিনিয়র পারফরম্যান্স ইঞ্জিনিয়াররা জানেন কীভাবে `malloc` ও GC আসল হার্ডওয়্যার এবং OS কার্নেলের সাথে কাজ করে।",
      en: "When shaving tail latency or diagnosing memory spikes, knowing how allocators talk to the OS kernel makes all the difference.",
    },
    blocks: [
      {
        title: {
          bn: "১. `brk`/`sbrk` বনাম `mmap`",
          en: "1. How `glibc` Talks to Linux: `brk` vs `mmap`",
        },
        body: {
          bn: "ছোট অ্যালোকেশনগুলো সাধারণত `brk`/`sbrk` দিয়ে হিপের প্রান্ত বাড়িয়ে নেওয়া হয় এবং অ্যালোকেটর নিজেই সেগুলো cache করে। বড় খণ্ড (Linux `glibc`-তে সাধারণত ≥১২৮ KB) সরাসরি `mmap` দিয়ে নেওয়া হয় যাতে `free()`-এর পর OS-কে দ্রুত ফেরত দেওয়া যায়।",
          en: "Small allocations usually draw from arenas grown via `brk`/`sbrk` and recycled in userspace. Large chunks (often ≥128 KB in glibc) use `mmap` so `free()` can immediately unmap them back to the OS.",
        },
      },
      {
        title: {
          bn: "২. মাল্টি-থ্রেড কনটেনশন ও `jemalloc` / `TCMalloc`",
          en: "2. Why High-Scale Services Use `jemalloc` / `TCMalloc`",
        },
        body: {
          bn: "অনেক থ্রেড একসাথে গ্লোবাল হিপ লক চাইলে ধীর হয়ে যায়। `jemalloc`/`TCMalloc` প্রতিটি থ্রেডের জন্য আলাদা লোকাল ক্যাশ রাখে, ফলে লক ছাড়াই দ্রুত অ্যালোকেশন ও কম fragmentation পাওয়া যায়।",
          en: "Modern allocators like `jemalloc` and `TCMalloc` keep per-thread caches so concurrent threads allocate without fighting over a single global heap lock.",
        },
      },
      {
        title: {
          bn: "৩. .NET Generational GC (Gen0 / Gen1 / Gen2 / LOH)",
          en: "3. .NET Generational GC and the Large Object Heap (LOH)",
        },
        body: {
          bn: "অধিকাংশ অবজেক্ট খুব অল্প সময়েই মরে যায় (Generational Hypothesis)। তাই C# ছোট অবজেক্টগুলো **Gen0**-তে রাখে ও দ্রুত পরিষ্কার করে; টিকে যাওয়া অবজেক্ট Gen1 → Gen2-তে ওঠে। **≥৮৫,০০০ বাইট** অবজেক্ট সরাসরি LOH-এ যায়—তাই বড় বাফার বারবার তৈরি না করে `ArrayPool<T>.Shared` ব্যবহার করো!",
          en: "Most objects die young, so .NET keeps short-lived allocations in fast **Gen0**, promoting survivors to Gen1 and Gen2. Objects **≥85,000 bytes** hit the Large Object Heap (LOH), where excessive churn hurts latency—rent reusable buffers via `ArrayPool<T>.Shared`.",
        },
        lang: "csharp",
        code: `using System.Buffers;

byte[] buf = ArrayPool<byte>.Shared.Rent(128 * 1024);
try {
    // zero LOH allocation pressure
} finally {
    ArrayPool<byte>.Shared.Return(buf);
}`,
      },
    ],
    checklist: [
      {
        bn: "ছোট ও নির্দিষ্ট সময়ের ডেটা Stack-এ রাখো—দ্রুত এবং cache-friendly।",
        en: "Keep small, short-lived data on the Stack for speed and cache locality.",
      },
      {
        bn: "C-তে কখনো `arr = realloc(arr, ...)` সরাসরি লিখো না—সবসময় temp পয়েন্টার ব্যবহার করো।",
        en: "Always assign `realloc` to a temporary pointer before overwriting the original.",
      },
      {
        bn: "C#-এ হট-লুপে বড় অ্যারে (`≥85 KB`) তৈরি না করে `Span<T>` বা `ArrayPool<T>` ব্যবহার করো।",
        en: "Avoid allocating ≥85 KB arrays in hot C# paths—use `Span<T>` or `ArrayPool<T>`.",
      },
      {
        bn: "Linux-এ `valgrind` বা `-fsanitize=address` চালিয়ে লিক ও UAF নিয়মিত পরীক্ষা করো।",
        en: "Run ASan/LSan (`-fsanitize=address`) or Valgrind in CI for every C/C++ project.",
      },
    ],
  },

  practicePrompt: {
    title: {
      bn: "মিনি চ্যালেঞ্জ: নিরাপদ ডায়নামিক অ্যারে ডাবলিং",
      en: "Mini Challenge: Safe Heap Buffer Growth",
    },
    prompt: {
      bn: "C-তে `int *grow(int *arr, size_t old_cap, size_t *new_cap)` লেখো যা বর্তমান ক্যাপাসিটি দ্বিগুণ করবে, `realloc` ব্যর্থ হলে আসল `arr` অক্ষত রেখে `NULL` রিটার্ন করবে।",
      en: "Write `grow` in C to double a Heap buffer's capacity via `realloc` without losing the caller's original pointer if allocation fails.",
    },
    hint: {
      bn: "প্রথমে `size_t target = old_cap == 0 ? 4 : old_cap * 2;` বের করে `int *tmp = realloc(arr, target * sizeof(*arr));` চেষ্টা করো।",
      en: "Compute `target`, call `realloc` into `tmp`, and only update `*new_cap` if `tmp != NULL`.",
    },
    lang: "c",
    sampleSolution: `#include <stdlib.h>

int *grow(int *arr, size_t old_cap, size_t *new_cap) {
    size_t target = old_cap == 0 ? 4 : old_cap * 2;
    int *tmp = realloc(arr, target * sizeof(*arr));
    if (tmp == NULL) {
        return NULL; // caller still owns 'arr' and 'old_cap'
    }
    *new_cap = target;
    return tmp;
}`,
  },

  nextBridge: {
    text: {
      bn: "এখন তুমি দেখলে কেন C-তে ম্যানুয়াল মেমোরি ভুলে গেলেই লিক বা UAF হয়, আবার GC পজ আনতে পারে। **Rust কীভাবে GC ছাড়াই এই দুটোর মাঝপথে নিরাপদ সমাধান দেয়?** পরের চ্যাপ্টারে Memory Safety Models দেখি!",
      en: "You've seen C's manual risks and C#'s GC pauses. **How does Rust deliver C-level speed with compile-time safety and zero GC?** Continue to Memory Safety Models.",
    },
    nextSlug: "memory-safety-models",
    nextTitle: { bn: "Memory Safety Models", en: "Memory Safety Models" },
  },

  extraTradeoffs: [
    {
      label: { bn: "Allocation Speed", en: "Allocation Speed" },
      c: { bn: "Stack দ্রুত; `malloc` মাঝারি (ফ্রি-লিস্ট সার্চ)", en: "Fast Stack; variable `malloc` latency" },
      rust: { bn: "Stack দ্রুত; `Box`/`Vec` C-এর মতোই", en: "Fast Stack; `Box`/`Vec` matches C" },
      csharp: { bn: "Gen0 bump-pointer অত্যন্ত দ্রুত; পরে GC কাজ করে", en: "Very fast Gen0 bump-pointer; deferred GC cost" },
    },
    {
      label: { bn: "Cleanup Timing", en: "Cleanup Timing" },
      c: { bn: "ঠিক যখন `free()` ডাকবে (deterministic)", en: "Deterministic—exact line of `free()`" },
      rust: { bn: "স্কোপ শেষে স্বয়ংক্রিয় (deterministic RAII)", en: "Deterministic—automatic `drop()` at scope exit" },
      csharp: { bn: "নন-ডিটারমিনিস্টিক (GC চক্র অনুযায়ী)", en: "Non-deterministic GC cycles (`using` for handles)" },
    },
    {
      label: { bn: "Double-Free / UAF Risk", en: "Double-Free / UAF Risk" },
      c: { bn: "উচ্চ ঝুঁকি — সিকিউরিটি CVE-এর প্রধান উৎস", en: "High risk — major source of security CVEs" },
      rust: { bn: "নিরাপদ কোডে অসম্ভব (কম্পাইল টাইমে বন্ধ)", en: "Impossible in safe Rust" },
      csharp: { bn: "GC থাকায় অসম্ভব (রেফারেন্স শূন্য হলেই ক্লিন)", en: "Prevented by the tracing GC" },
    },
    {
      label: { bn: "Tail-Latency Predictability", en: "Tail-Latency Predictability" },
      c: { bn: "খুব স্থির (GC pause নেই)", en: "Highly predictable (no GC pauses)" },
      rust: { bn: "খুব স্থির (GC pause নেই)", en: "Highly predictable (no GC pauses)" },
      csharp: { bn: "ভালো, তবে বড় Gen2 pause হলে P99 বাড়তে পারে", en: "Good overall; watch Gen2/LOH spikes for P99" },
    },
  ],

  extraQuiz: [
    {
      id: "sh-q2",
      question: {
        bn: "একটি ফাংশনের ভেতরের লোকাল অ্যারে (`int a[5];`)-এর ঠিকানা রিটার্ন করলে কী হয়?",
        en: "What happens when a C function returns the address of a local stack array (`int a[5];`)?",
      },
      options: [
        { bn: "অ্যারেটি স্বয়ংক্রিয়ভাবে Heap-এ চলে যায়", en: "It automatically moves to the Heap" },
        { bn: "Dangling pointer তৈরি হয়—ফাংশন রিটার্নে Stack Frame মুছে যায়", en: "It creates a dangling pointer because the Stack Frame is destroyed on return" },
        { bn: "এটি গ্লোবাল ভ্যারিয়েবল হয়ে যায়", en: "It turns into a global variable" },
      ],
      correctIndex: 1,
      explanation: {
        bn: "Stack Frame পপ হয়ে গেলেই লোকাল ডেটা অবৈধ হয়ে পড়ে। দীর্ঘস্থায়ী অ্যারে রাখতে হলে Heap (`malloc`/caller buffer) ব্যবহার করতে হয়।",
        en: "Local stack frames vanish upon return. Data that must outlive the call belongs on the Heap or in a caller-provided buffer.",
      },
    },
    {
      id: "sh-q3",
      question: {
        bn: "`arr = realloc(arr, new_size);` লেখা কেন খারাপ অভ্যাস?",
        en: "Why is assigning `arr = realloc(arr, new_size);` directly considered a bug?",
      },
      options: [
        { bn: "`realloc` কখনো বড় সাইজ দেয় না", en: "`realloc` cannot grow buffers" },
        { bn: "`realloc` ব্যর্থ হলে `NULL` ফেরত দেয়, ফলে আসল `arr` ঠিকানা হারিয়ে মেমোরি লিক হয়", en: "If `realloc` fails and returns `NULL`, overwriting `arr` leaks the original block" },
        { bn: "`realloc` সবসময় Stack Overflow ঘটায়", en: "`realloc` always overflows the Stack" },
      ],
      correctIndex: 1,
      explanation: {
        bn: "সর্বদা আলাদা `tmp` পয়েন্টারে ফলাফল নিয়ে `NULL` চেক করার পরই `arr = tmp;` করতে হবে।",
        en: "Always store the return value in a temporary pointer and verify it is non-NULL first.",
      },
    },
    {
      id: "sh-q4",
      question: {
        bn: "C#-এ `byte[]` বাফার ৮৫,০০০ বাইটের বড় হলে সেটি কোথায় যায়?",
        en: "In .NET, where is a `byte[]` of 85,000 bytes or larger allocated?",
      },
      options: [
        { bn: "Text Segment-এ", en: "The Text segment" },
        { bn: "Large Object Heap (LOH)-এ", en: "The Large Object Heap (LOH)" },
        { bn: "CPU L1 রেজিস্টারে", en: "CPU L1 registers" },
      ],
      correctIndex: 1,
      explanation: {
        bn: "≥85 KB অবজেক্ট সরাসরি LOH-এ যায়, তাই হট-লুপে বারবার বড় অ্যারে না বানিয়ে `ArrayPool<T>` রেন্ট করা ভালো।",
        en: "Objects ≥85 KB go directly to the LOH; reuse buffers with `ArrayPool<T>.Shared` to avoid Gen2 pressure.",
      },
    },
    {
      id: "sh-q5",
      question: {
        bn: "`free(p)` ডাকার পর `p = NULL;` সেট করার মূল সুবিধা কী?",
        en: "What is the main benefit of setting `p = NULL;` right after calling `free(p)`?",
      },
      options: [
        { bn: "CPU গতি দ্বিগুণ করে", en: "It doubles CPU clock speed" },
        { bn: "ভুল করে আবার `free(p)` ডাকলে তা নিরাপদ no-op হয় এবং stale pointer ব্যবহার ধরা সহজ হয়", en: "A subsequent `free(p)` becomes a safe no-op and accidental reuse fails loudly" },
        { bn: "এটি মেমোরিকে স্বয়ংক্রিয়ভাবে `calloc` করে", en: "It zero-fills the entire Heap" },
      ],
      correctIndex: 1,
      explanation: {
        bn: "C স্ট্যান্ডার্ড অনুযায়ী `free(NULL)` সম্পূর্ণ নিরাপদ no-op—তাই double-free ক্র্যাশ সহজেই এড়ানো যায়।",
        en: "Standard C guarantees `free(NULL)` does nothing, preventing accidental double-free corruption.",
      },
    },
  ],
};
