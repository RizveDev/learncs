import type { BiText, LessonData, ReadingRef } from "@/types/content";

interface CLessonEnrichment {
  tierOverride?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  interviewProbe: {
    title: BiText;
    body: BiText;
  };
  variationTwists: { title: BiText; prompt: BiText }[];
  extraRefs?: ReadingRef[];
}

const REF_POSIX24: ReadingRef = {
  title: "POSIX.1-2024 (Issue 8) — The Open Group Base Specifications",
  author: "The Open Group / IEEE",
  section: { bn: "`strlcpy`, `reallocarray`, `pipe2`, `dup3`, `SOCK_CLOEXEC` ও আধুনিক POSIX", en: "Official POSIX.1-2024 standard (`pipe2`, `dup3`, `reallocarray`, `strlcpy`)" },
  isFree: true,
  url: "https://pubs.opengroup.org/onlinepubs/9799919799/",
};

const REF_GCC_DOCS: ReadingRef = {
  title: "GCC 15 Documentation (C23 `-std=gnu23` default)",
  author: "GNU Project",
  section: { bn: "C23 support, warnings ও `-fstrict-aliasing` / `-fanalyzer`", en: "C23 dialect, warning flags & static analyzer" },
  isFree: true,
  url: "https://gcc.gnu.org/onlinedocs/gcc/",
};

const REF_MODERN_C: ReadingRef = {
  title: "Modern C (3rd Edition — C23)",
  author: "Jens Gustedt",
  section: { bn: "ISO C23 idioms, `nullptr`, `constexpr`, checked arithmetic (Free PDF)", en: "Modern ISO C23 idioms (Free online)" },
  isFree: true,
  url: "https://gustedt.gitlabpages.inria.fr/modern-c/",
};

const REF_MAN_READ: ReadingRef = {
  title: "read(2) — Linux Manual Page",
  author: "man7.org",
  section: { bn: "Partial reads, `EAGAIN` ও `EINTR` retry loops", en: "Partial reads, `EAGAIN` & `EINTR` semantics" },
  isFree: true,
  url: "https://man7.org/linux/man-pages/man2/read.2.html",
};

const REF_MAN_OPEN: ReadingRef = {
  title: "open(2) — Linux Manual Page",
  author: "man7.org",
  section: { bn: "`openat`, `O_CLOEXEC`, `O_NOFOLLOW` TOCTOU প্রতিরোধ", en: "`openat`, `O_CLOEXEC`, `O_NOFOLLOW` semantics" },
  isFree: true,
  url: "https://man7.org/linux/man-pages/man2/open.2.html",
};

const REF_MAN_EPOLL: ReadingRef = {
  title: "epoll(7) — Linux Manual Page",
  author: "man7.org",
  section: { bn: "Edge-triggered (`EPOLLET`) vs level-triggered ও starvation", en: "Edge-triggered vs level-triggered mechanics" },
  isFree: true,
  url: "https://man7.org/linux/man-pages/man7/epoll.7.html",
};

const REF_MAN_SIGSAFE: ReadingRef = {
  title: "signal-safety(7) — Linux Manual Page",
  author: "man7.org",
  section: { bn: "async-signal-safe ফাংশনের অফিশিয়াল তালিকা", en: "Official list of async-signal-safe functions" },
  isFree: true,
  url: "https://man7.org/linux/man-pages/man7/signal-safety.7.html",
};

const REF_ASAN: ReadingRef = {
  title: "AddressSanitizer (ASan)",
  author: "Clang/LLVM Docs",
  section: { bn: "`-fsanitize=address` — OOB, UAF, double-free ও leaks", en: "`-fsanitize=address` memory error detector" },
  isFree: true,
  url: "https://clang.llvm.org/docs/AddressSanitizer.html",
};

const REF_UBSAN: ReadingRef = {
  title: "UndefinedBehaviorSanitizer (UBSan)",
  author: "Clang/LLVM Docs",
  section: { bn: "`-fsanitize=undefined` — signed overflow, misalignment, shifts", en: "`-fsanitize=undefined` UB detector" },
  isFree: true,
  url: "https://clang.llvm.org/docs/UndefinedBehaviorSanitizer.html",
};

const REF_TSAN: ReadingRef = {
  title: "ThreadSanitizer (TSan)",
  author: "Clang/LLVM Docs",
  section: { bn: "`-fsanitize=thread` — data races detection", en: "`-fsanitize=thread` data race detector" },
  isFree: true,
  url: "https://clang.llvm.org/docs/ThreadSanitizer.html",
};

const REF_GREGG_PERF: ReadingRef = {
  title: "Linux perf Examples & Flame Graphs",
  author: "Brendan Gregg",
  section: { bn: "Low-overhead CPU profiling, Flame Graphs ও USE method", en: "CPU profiling, Flame Graphs & USE method" },
  isFree: true,
  url: "http://www.brendangregg.com/perf_events.html",
};

const REF_JVNS: ReadingRef = {
  title: "Linux Debugging Zines & Memory Spy (`strace`, `gdb`)",
  author: "Julia Evans (jvns.ca)",
  section: { bn: "`strace`, `gdb` ও container debugging visual guides", en: "Visual debugging guides for `strace`, `gdb` & memory" },
  isFree: false,
  url: "https://jvns.ca/",
};

const REF_BEEJ: ReadingRef = {
  title: "Beej's Guide to C Programming",
  author: "Brian Hall (Local EBooks Vault — 332 pp)",
  section: { bn: "Core C syntax, pointers, structs & I/O", en: "Core C syntax, pointers, structs & I/O" },
  isFree: true,
  url: "https://beej.us/guide/bgc/",
};

const REF_APUE_BOOK: ReadingRef = {
  title: "Advanced Programming in the UNIX Environment, 3e (APUE)",
  author: "W. Richard Stevens & Stephen A. Rago (Local EBooks Vault — 1034 pp)",
  section: { bn: "Process, FD, signals, IPC & daemon architecture", en: "Processes, FDs, signals, IPC & daemons" },
  isFree: false,
};

const C_ENRICHMENTS: Record<string, CLessonEnrichment> = {
  // ===== TIER 0 (L0–L1) =====
  "c-setup-gcc-hello-world": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: GCC 15 `-std=gnu23` ও Mandatory Warnings", en: "Mid / Senior Probe: Compilation Pipeline & Hardening Flags" },
      body: {
        bn: "**Mid:** Preprocess → Compile → Assemble → Link চার ধাপের কোন ধাপে missing header বনাম `undefined reference` আসে? **Senior:** `-Wall -Wextra -Werror` ছাড়াও `-fsanitize=address,undefined` ডেভ/CI-তে বাধ্যতামূলক কেন? **Staff+:** GCC 15 ডিফল্টে `-std=gnu23` ব্যবহার করায় পুরোনো `bool` ভ্যারিয়েবল নাম বা empty `()` প্রোটোটাইপ ভাঙে কেন?",
        en: "**Mid:** Which stage (preprocess/compile/assemble/link) triggers missing header vs `undefined reference`? **Senior:** Why run `-Wall -Wextra -Werror` plus ASan/UBSan in CI? **Staff+:** What legacy C code breaks under GCC 15's `-std=gnu23` default?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Inspect Assembly", en: "Twist 1: Emit `.s` Assembly" }, prompt: { bn: "`gcc -S -O2 hello.c` চালিয়ে তৈরি হওয়া assembly লাইনগুলো দেখো।", en: "Run `gcc -S -O2 hello.c` and inspect the generated assembly." } },
      { title: { bn: "Twist 2: Strict C23 Mode", en: "Twist 2: Compile `-std=c23`" }, prompt: { bn: "`gcc -std=c23 -Wall -Wextra -Werror -Wpedantic` দিয়ে শূন্য ওয়ার্নিংয়ে কম্পাইল করো।", en: "Compile cleanly with `-std=c23 -Wall -Wextra -Werror -Wpedantic`." } },
    ],
    extraRefs: [REF_GCC_DOCS, REF_MODERN_C],
  },
  "c-variables-types-conversions": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: Signed Overflow UB & Usual Arithmetic Conversions", en: "Mid / Senior Probe: Signed Overflow UB & `int`/`size_t` Trap" },
      body: {
        bn: "**Mid:** `int a = -1; unsigned b = 1; (a < b)` কেন `false` দেয়? (`a` প্রোমোট হয়ে `UINT_MAX`!) **Senior:** `size_t` বনাম `ssize_t` — `for (size_t i = n; i >= 0; i--)` অসীম লুপ হয় কেন? **Staff+:** C23 `<stdckdint.h>`-এর `ckd_add`/`ckd_mul` কীভাবে UB ছাড়াই ওভারফ্লো ধরে?",
        en: "**Mid:** Why is `-1 < 1u` `false` in C? **Senior:** Why does `for (size_t i = n; i >= 0; i--)` loop forever? **Staff+:** How does C23 `<stdckdint.h>` avoid signed-overflow UB?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Trigger UBSan Overflow", en: "Twist 1: Catch Overflow With UBSan" }, prompt: { bn: "`INT_MAX + 1` কে `-fsanitize=undefined` দিয়ে রান করে রানটাইম ডায়াগনস্টিক দেখো, তারপর `ckd_add`-এ ফিক্স করো।", en: "Trigger UBSan on `INT_MAX + 1`, then fix with `ckd_add`." } },
      { title: { bn: "Twist 2: `-Wsign-compare`", en: "Twist 2: Fix Sign-Compare Warning" }, prompt: { bn: "`int` আর `size_t` তুলনা করে `-Wsign-compare` ওয়ার্নিং তৈরি ও সমাধান করো।", en: "Compile with `-Wsign-compare` and eliminate signed/unsigned comparisons." } },
    ],
    extraRefs: [REF_UBSAN, REF_MODERN_C],
  },
  "c-operators-control-flow": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: Short-Circuit, Sequence Points & `switch` Fallthrough", en: "Mid / Senior Probe: Unsequenced Modification & `[[fallthrough]]`" },
      body: {
        bn: "**Mid:** `if (p != NULL && *p == 5)` নিরাপদ কেন (`&&` short-circuit)? **Senior:** `i = i++ + 1;` কী আউটপুট দেয়? (এটি **UB** — unsequenced modification!) **Staff+:** `switch`-এ ইচ্ছাকৃত fallthrough-এ C23 `[[fallthrough]];` না দিলে `-Wimplicit-fallthrough` ওয়ার্নিং কেন গুরুত্বপূর্ণ?",
        en: "**Mid:** Why does `p && *p == 5` prevent null dereference? **Senior:** Why is `i = i++ + 1` undefined behavior? **Staff+:** How does C23 `[[fallthrough]]` make intentional fallthrough self-documenting?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Bitmask Flags", en: "Twist 1: Unsigned Bit Shifts" }, prompt: { bn: "`1 << 31` (signed UB!) বদলে `1u << 31` ব্যবহার করে ফ্ল্যাগ সেট/টেস্ট করো।", en: "Swap `1 << 31` (UB) for `1u << 31` and test bitmask helpers." } },
      { title: { bn: "Twist 2: Explicit `[[fallthrough]]`", en: "Twist 2: `-Wimplicit-fallthrough`" }, prompt: { bn: "একটি `switch`-এ `-Wimplicit-fallthrough` চালু করে `[[fallthrough]];` দিয়ে স্পষ্ট করো।", en: "Enable `-Wimplicit-fallthrough` and annotate intentional cases." } },
    ],
    extraRefs: [REF_UBSAN],
  },
  "c-functions-scope-arrays": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: Array-to-Pointer Decay (`sizeof(arr)`) & Dangling Stack Return", en: "Mid / Senior Probe: `sizeof(arr)` Decay & Returning Local Arrays" },
      body: {
        bn: "**Mid:** ফাংশনের প্যারামিটার `int arr[10]` লিখলেও ভেতরে `sizeof(arr)` `8` দেয় কেন? (Decay to `int *`!) **Senior:** একটি লোকাল স্ট্যাক অ্যারের ঠিকানা রিটার্ন করলে `-O0`-এ কখনো কাজ করলেও `-O2`/ASan-এ ক্র্যাশ করে কেন (`use-after-return`)? **Staff+:** `static` লোকাল ভ্যারিয়েবল কি thread-safe? (না — ডেটা রেস!)",
        en: "**Mid:** Why does `sizeof(arr)` equal `8` inside `void f(int arr[10])`? **Senior:** Why does returning a pointer to a local array cause `stack-use-after-return`? **Staff+:** Why are mutable `static` locals non-reentrant and unsafe across threads?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Catch `use-after-return`", en: "Twist 1: ASan Stack Check" }, prompt: { bn: "একটি ফাংশন থেকে লোকাল `char buf[32]` রিটার্ন করে ASan (`-fsanitize=address`) দিয়ে ধরো।", en: "Reproduce a dangling stack return under ASan, then fix by accepting caller buffer + length." } },
      { title: { bn: "Twist 2: Explicit Length Param", en: "Twist 2: Always Pass `(ptr, len)`" }, prompt: { bn: "একটি ফাংশনে অ্যারে + `size_t len` পাস করে `sizeof(arr)/sizeof(arr[0])` ম্যাক্রো নিরাপদে কলার সাইটে রাখো।", en: "Pass `(const int *arr, size_t len)` explicitly and guard `len == 0`." } },
    ],
    extraRefs: [REF_ASAN],
  },

  // ===== TIER 1 (L2) =====
  "bytes-and-addresses": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe (C Lens): Endianness & Alignment Bugs", en: "Mid / Senior Probe (C Lens): Endianness & Unaligned Wire Reads" },
      body: {
        bn: "**Mid:** `0x12345678` x86-64 (little-endian) RAM-এ প্রথম বাইটে কী থাকে? (`0x78`!) **Senior:** নেটওয়ার্ক প্যাকেট থেকে `*(uint32_t*)(buf + 1)` পড়লে unaligned access UB ও endianness বাগ দুটোই হয় কেন — নিরাপদ ফিক্স (`memcpy` + `ntohl`) কী? **Staff+:** False sharing ঠেকাতে ৬৪-বাইট cache line alignment (`alignas(64)`) কখন লাগে?",
        en: "**Mid:** What byte sits at offset 0 of `0x12345678` on little-endian x86-64? **Senior:** Fix unaligned wire parsing with `memcpy` + `ntohl`. **Staff+:** When does `alignas(64)` prevent false sharing across CPU cores?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Endian-Safe Reader", en: "Twist 1: Big-Endian Decoder" }, prompt: { bn: "`uint8_t b[4]` থেকে শিফট+OR দিয়ে CPU-endian-independent `uint32_t` ডিকোড করো।", en: "Decode a big-endian `uint32_t` safely from `uint8_t[4]` using shifts." } },
      { title: { bn: "Twist 2: Hex Byte Dump", en: "Twist 2: Print Struct Bytes" }, prompt: { bn: "`unsigned char *p` দিয়ে একটি স্ট্রাক্টের প্রতিটি বাইট `%02x` ফরম্যাটে প্রিন্ট করো।", en: "Inspect a struct's padding bytes via `unsigned char *` hex dump." } },
    ],
    extraRefs: [REF_BEEJ],
  },
  "pointers-and-references": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe (C Lens): `NULL` Check, One-Past-End & Double Pointer", en: "Mid / Senior Probe (C Lens): One-Past-End Pointer & `T **`" },
      body: {
        bn: "**Mid:** `free(p)` করার পরও `p` `NULL` না হলে কী বিপদ (dangling pointer / double-free)? **Senior:** `arr + N` (one-past-end) তৈরি করা বৈধ, কিন্তু `* (arr + N)` বা `arr - 1` তৈরি করা কেন **UB**? **Staff+:** C-তে ফাংশন থেকে কলারের পয়েন্টার বদলাতে হলে `Node **` বা রিটার্ন ভ্যালু কেন লাগে?",
        en: "**Mid:** Why set `p = NULL` after freeing in long-lived scopes? **Senior:** Why is computing `arr + N` legal while `arr - 1` or dereferencing `arr + N` is UB? **Staff+:** When do `Node **` out-parameters simplify linked-list insertion (Linus's pointer-to-pointer trick)?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Pointer-to-Pointer Remove", en: "Twist 1: Linus `Node **` Trick" }, prompt: { bn: "হেডের জন্য আলাদা `if` ছাড়াই `Node **pp = &head;` দিয়ে লিস্ট নোড ডিলিট লেখো।", en: "Remove a linked-list node without a special head branch using `Node **`." } },
      { title: { bn: "Twist 2: Catch Double-Free", en: "Twist 2: Reproduce Under ASan" }, prompt: { bn: "ইচ্ছাকৃত double-free করে ASan-এর কল-স্ট্যাক পড়ো।", en: "Inspect ASan's double-free report showing both free stacks." } },
    ],
    extraRefs: [REF_ASAN, REF_BEEJ],
  },
  "c-pointers-arithmetic-strings": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: `strncpy` Missing NUL, `fgets` Newline & `strlcpy`", en: "Mid / Senior Probe: `strncpy` Traps & POSIX.1-2024 `strlcpy`" },
      body: {
        bn: "**Mid:** `strncpy(dst, src, n)` কেন বড় স্ট্রিংয়ে NUL-টার্মিনেটর বসায় না? **Senior:** `char *s = \"hi\"; s[0] = 'H';` কেন segfault দেয় (`.rodata` read-only segment!)? **Staff+:** POSIX.1-2024-এ `strlcpy` যুক্ত হওয়ার পরও ট্রাঙ্কেশন রিটার্ন চেক না করলে কী সিকিউরিটি ঝুঁকি থাকে?",
        en: "**Mid:** Why can `strncpy` leave `dst` unterminated? **Senior:** Why does mutating a string literal segfault (`.rodata`)? **Staff+:** Why must you always check `strlcpy(...) >= dstsize`?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Reject Truncation", en: "Twist 1: Check `strlcpy` Return" }, prompt: { bn: "পাথ কপিতে ট্রাঙ্কেশন হলে স্পষ্ট এরর রিটার্ন করো (`snprintf` বা `strlcpy`)।", en: "Detect and reject truncated copies cleanly using `strlcpy`/`snprintf`." } },
      { title: { bn: "Twist 2: Strip `fgets` `\\n`", en: "Twist 2: Safe `strcspn` Strip" }, prompt: { bn: "`buf[strcspn(buf, \"\\n\")] = '\\0';` দিয়ে সেফভাবে `fgets` নিউলাইন সরাও।", en: "Trim trailing newline safely with `strcspn` without indexing `-1`." } },
    ],
    extraRefs: [REF_POSIX24],
  },
  "c-structs-unions-enums-padding": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: `memcmp` Padding Bug & `offsetof`", en: "Mid / Senior Probe: Struct Padding Leaks & `memcmp` Trap" },
      body: {
        bn: "**Mid:** `struct { char a; int b; char c; }` সাইজ ৬ নয়, ১২ হয় কেন? ফিল্ড রি-অর্ডার করে ৮ বাইটে নামাও! **Senior:** দুটো স্ট্রাক্ট `memcmp(&x, &y, sizeof x)` দিয়ে তুলনা করলে প্যাডিং বাইটের গার্বেজের কারণে **ভুল `!= 0`** আসে — এবং নেটওয়ার্কে `send()` করলে **kernel/stack info leak** হয়! **Staff+:** `__attribute__((packed))` দিলে ARM/SPARC-এ unaligned trap ও x86-এ পারফরম্যান্স ক্ষতি হয় কেন?",
        en: "**Mid:** Why is `struct { char a; int b; char c; }` 12 bytes, and how does sorting fields shrink it to 8? **Senior:** Why do padding bytes break `memcmp` and leak stack secrets over sockets? **Staff+:** Trade-offs of `packed` structs vs explicit wire serialization.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Shrink Padding", en: "Twist 1: `offsetof` Field Reorder" }, prompt: { bn: "প্রতিটি ফিল্ডের `offsetof` ও মোট `sizeof` প্রিন্ট করে প্যাডিং কমাও।", en: "Print `offsetof` for every field, then reorder largest-to-smallest to minimize `sizeof`." } },
      { title: { bn: "Twist 2: Zero Before Hash", en: "Twist 2: `memset` Padding Safe" }, prompt: { bn: "`memset(&s, 0, sizeof s)` না করে ফিল্ড-বাই-ফিল্ড equality ফাংশন লেখো।", en: "Write a safe field-by-field `struct_eq` function instead of `memcmp`." } },
    ],
    extraRefs: [REF_UBSAN],
  },
  "c-file-io-cli-args": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: `int c = fgetc(fp)` EOF Bug & `errno` Discipline", en: "Mid / Senior Probe: `char` vs `int` for `fgetc` & Binary Mode" },
      body: {
        bn: "**Mid:** `char c = fgetc(fp); while (c != EOF)` বাইনারি ফাইলে `0xFF` বাইটকে `EOF` ভেবে মাঝপথেই থেমে যায় কেন (বা unsigned char-এ অসীম লুপ!)? **Senior:** `ferror(fp)` vs `feof(fp)` চেক না করলে ডিস্ক I/O এররকে সাইলেন্ট EOF ভাবা হয়! **Staff+:** `fopen(\"w\")`-এ ক্র্যাশ হলে ফাইল খালি হয়ে যায় — atomic write (`tmp` + `fflush` + `fsync` + `rename`) কেন জরুরি?",
        en: "**Mid:** Why must `fgetc` be stored in `int`, never `char`? **Senior:** Distinguish `feof(fp)` from `ferror(fp)` after read loops. **Staff+:** Why do safe CLI tools write to a temp file, `fsync`, and atomically `rename()`?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Check `ferror`", en: "Twist 1: Handle Read Errors" }, prompt: { bn: "রিড লুপ শেষে `if (ferror(fp))` চেক করে নন-জিরো exit code দাও।", en: "Verify `ferror(fp)` after EOF and handle `fclose()` write-flush errors." } },
      { title: { bn: "Twist 2: Binary `0xFF` Test", en: "Twist 2: Test `0xFF` Byte" }, prompt: { bn: "`0xFF` বাইটযুক্ত ফাইল পড়ে প্রমাণ করো `int c` পুরো ফাইল পড়ে।", en: "Feed a file containing `0xFF` bytes and confirm `int c` reads past it cleanly." } },
    ],
    extraRefs: [REF_MAN_READ],
  },
  "c-function-pointers-callbacks": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: `qsort` Context (`void *ctx`) & Incompatible Fn-Ptr Cast UB", en: "Mid / Senior Probe: `qsort_r` & Function Pointer Signature UB" },
      body: {
        bn: "**Mid:** C-তে ফাংশন পয়েন্টার টেবিল (`jump table`) দিয়ে বড় `switch` রিপ্লেস করার সুবিধা কী? **Senior:** `qsort` কম্পারেটরে `return *(int*)a - *(int*)b;` করলে `INT_MIN` বিয়োগে **signed overflow UB** হয়! সঠিক: `return (x > y) - (x < y);`! **Staff+:** ভিন্ন সিগনেচারের ফাংশন পয়েন্টারে কাস্ট করে কল করা কেন **UB** (এমনকি ARM/CFI-তে ক্র্যাশ!)?",
        en: "**Mid:** How do callback jump tables decouple dispatch logic? **Senior:** Fix `*(int*)a - *(int*)b` overflow in `qsort` with `(x > y) - (x < y)`. **Staff+:** Why does calling a function through an incompatible function pointer type trigger UB and break CFI?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Overflow-Free `qsort`", en: "Twist 1: Fix `qsort` Comparator" }, prompt: { bn: "`{INT_MIN, 0, INT_MAX}` অ্যারে সর্ট করে দেখো বিয়োগ ভুল অর্ডার দেয়, তারপর `(x > y) - (x < y)` দিয়ে ঠিক করো।", en: "Sort `{INT_MIN, 0, INT_MAX}` and fix the broken subtraction comparator." } },
      { title: { bn: "Twist 2: `void *userdata`", en: "Twist 2: Thread-Safe Callback" }, prompt: { bn: "গ্লোবাল স্টেট সরিয়ে কলব্যাকে `void *ctx` পাস করো।", en: "Pass explicit `void *ctx` userdata instead of relying on globals." } },
    ],
    extraRefs: [REF_UBSAN],
  },

  // ===== TIER 2 (L3) =====
  "stack-vs-heap": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe (C Lens): `realloc` Leak, Stack VLAs & `alloca` Danger", en: "Mid / Senior Probe (C Lens): `realloc` Leak & VLA Stack Overflow" },
      body: {
        bn: "**Mid:** `p = realloc(p, big);` ব্যর্থ হলে `p` `NULL` হয়ে পুরোনো হিপ ব্লকটি চিরতরে লিক হয় কেন? **Senior:** ইউজার-কন্ট্রোলড সাইজে VLA (`char buf[n]`) বা `alloca(n)` দিলে গার্ড পেজ টপকে **Stack Clash / arbitrary crash** হয়! **Staff+:** হিপ ফ্র্যাগমেন্টেশন ও `malloc` ওভারহেড কমাতে arena/bump allocator কখন ব্যবহার করবে?",
        en: "**Mid:** Why must you assign `realloc` to a temporary pointer? **Senior:** Why are untrusted VLAs and `alloca` security vulnerabilities (stack clash)? **Staff+:** When do arena allocators drastically beat per-object `malloc`/`free`?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Safe `realloc`", en: "Twist 1: Temp Pointer Pattern" }, prompt: { bn: "`void *tmp = realloc(p, sz);` লিখে `NULL` ফেইলিউরে পুরোনো `p` অক্ষত রাখো।", en: "Fix a leaky `realloc` call using a temporary pointer." } },
      { title: { bn: "Twist 2: Replace VLA", en: "Twist 2: Heap Fallback" }, prompt: { bn: "একটি VLA-কে ফিক্সড স্ট্যাক বাফার (`<= 256 B`) + `malloc` ফলব্যাকে বদলাও।", en: "Replace an unbounded VLA with a capped stack buffer plus heap fallback." } },
    ],
    extraRefs: [REF_ASAN],
  },
  "memory-safety-models": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe (C Lens): Temporal vs Spatial Bugs & Hardening Flags", en: "Mid / Senior Probe (C Lens): Spatial vs Temporal Safety & Mitigations" },
      body: {
        bn: "**Mid:** Spatial bug (buffer overflow) বনাম Temporal bug (use-after-free, double-free)-এর উদাহরণ দাও। **Senior:** `-fstack-protector-strong`, `ASLR`, `NX/DEP`, `Full RELRO`, ও `-D_FORTIFY_SOURCE=3` কোন ক্লাসের আক্রমণ কঠিন করে? **Staff+:** কোন C সাব-সিস্টেমগুলোতে fuzzing (`libFuzzer` + ASan) সবচেয়ে বেশি CVE খুঁজে পায়?",
        en: "**Mid:** Distinguish spatial bugs (OOB) from temporal bugs (UAF/double-free). **Senior:** Explain how stack canaries, ASLR, DEP, RELRO, and `_FORTIFY_SOURCE=3` raise exploitation cost. **Staff+:** Why is fuzzing + ASan mandatory on every C parser?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Zero-on-Free", en: "Twist 1: Explicit Scrubbing" }, prompt: { bn: "সিক্রেট কী মুছতে `memset` নয় (কম্পাইলার মুছে দিতে পারে!), `explicit_bzero` / `memset_explicit` (C23) ব্যবহার করো।", en: "Use C23 `memset_explicit` instead of `memset` before freeing secret buffers." } },
      { title: { bn: "Twist 2: Hardening Build", en: "Twist 2: Add Hardening Flags" }, prompt: { bn: "`Makefile`-এ `-fstack-protector-strong -D_FORTIFY_SOURCE=3` যোগ করে বিল্ড করো।", en: "Add `-fstack-protector-strong -D_FORTIFY_SOURCE=3` to a sample build." } },
    ],
    extraRefs: [REF_ASAN, REF_UBSAN],
  },
  "c-multifile-headers-linker": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: Static Library Link Order & `static inline` vs `extern`", en: "Mid / Senior Probe: Linker Order (`-lfoo`) & Opaque Handles" },
      body: {
        bn: "**Mid:** `gcc -lmath main.o` ফেইল করে কিন্তু `gcc main.o -lmath` পাস করে কেন? (GNU `ld` বাম থেকে ডানে এক-পাসে রেফারেন্স মেলায়!) **Senior:** হেডারে `int g_count;` দিলে multiple definition — আর `static int g_count;` দিলে প্রতিটি `.c` ফাইলে আলাদা কপি! **Staff+:** ABI-স্টেবল লাইব্রেরিতে opaque struct (`typedef struct ctx ctx_t;`) কীভাবে সোর্স আপগ্রেডে বাইনারি ভাঙে না?",
        en: "**Mid:** Why does GNU `ld` care about `main.o -lfoo` order? **Senior:** Contrast `int g`, `static int g`, and `extern int g` across translation units. **Staff+:** How do opaque pointers (`typedef struct handle handle_t`) preserve ABI stability?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Hide Private Symbols", en: "Twist 1: `nm` Symbol Check" }, prompt: { bn: "ইন্টারনাল হেল্পার `static` করে `nm` দিয়ে নিশ্চিত করো এটি এক্সপোর্ট হচ্ছে না।", en: "Mark internal helpers `static` and confirm via `nm` they disappear from global symbols." } },
      { title: { bn: "Twist 2: Opaque Struct", en: "Twist 2: Hide Struct Body" }, prompt: { bn: "`.h` ফাইলে শুধু `typedef struct pool pool_t;` রেখে ইমপ্লিমেন্টেশন `.c` ফাইলে সরাও।", en: "Move a struct definition out of the header into `.c` as an opaque type." } },
    ],
    extraRefs: [REF_GCC_DOCS],
  },
  "c-preprocessor-macros-generic": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: Macro Double Evaluation, `do { } while (0)` & C23 `typeof_unqual`", en: "Mid / Senior Probe: Safe Multi-Statement Macros & `_Generic`" },
      body: {
        bn: "**Mid:** মাল্টি-স্টেটমেন্ট ম্যাক্রোকে `do { ... } while (0)` দিয়ে না মুড়লে `if (cond) MY_MACRO(); else ...` ভাঙে কেন? **Senior:** `#define SQR(x) ((x)*(x))` দিয়ে `SQR(i++)` কল করলে **unsequenced UB** হয়! **Staff+:** C23 `typeof_unqual` ও `_Generic` কীভাবে টাইপ-সেফ ও সিঙ্গেল-ইভাল ম্যাক্রো দেয়?",
        en: "**Mid:** Why wrap multi-statement macros in `do { ... } while (0)`? **Senior:** Explain why `SQR(i++)` is UB. **Staff+:** Combine C23 `typeof_unqual` + `_Generic` for safer generic APIs.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Break `if/else` Macro", en: "Twist 1: Fix With `do/while(0)`" }, prompt: { bn: "ব্র্যাক-ছাড়া `if/else`-এ একটি ম্যাক্রো ভেঙে `do { ... } while (0)` দিয়ে ঠিক করো।", en: "Break a naive multi-statement macro inside an unbraced `if/else`, then fix it." } },
      { title: { bn: "Twist 2: Swap Macro → Inline", en: "Twist 2: Convert to `static inline`" }, prompt: { bn: "`#define SQR(x)` সরিয়ে `static inline int sqr(int x)` করো এবং `i++` টেস্ট করো।", en: "Replace a double-evaluating macro with `static inline`." } },
    ],
    extraRefs: [REF_MODERN_C],
  },
  "c-qualifiers-const-restrict-atomic": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: `volatile` ≠ Atomic, `restrict` Aliasing UB", en: "Mid / Senior Probe: `volatile` vs `_Atomic` & `restrict` Traps" },
      body: {
        bn: "**Mid:** মাল্টি-থ্রেড কাউন্টারে `volatile int c;` দিলে তবুও ডেটা রেস থাকে কেন? (`volatile` শুধু MMIO/signal-এর জন্য — থ্রেডে `_Atomic`!) **Senior:** `memcpy(a, a+2, 10)` বা `restrict` প্যারামিটারে ওভারল্যাপিং পয়েন্টার দিলে `-O2` ভেক্টরাইজেশন ডেটা করাপ্ট করে কেন? **Staff+:** `const int *p` vs `int * const p` বনাম `const int * const p` পড়ার ডান-থেকে-বামে নিয়ম কী?",
        en: "**Mid:** Why is `volatile` NEVER a substitute for `_Atomic` or mutexes? **Senior:** Explain how violating `restrict` corrupts auto-vectorized loops under `-O2`. **Staff+:** Read pointer `const` placement cleanly right-to-left.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Fix Race With `_Atomic`", en: "Twist 1: Catch `volatile` Race" }, prompt: { bn: "TSan দিয়ে `volatile int c++` রেস ধরে `_Atomic int` + `atomic_fetch_add`-এ ফিক্স করো।", en: "Catch a `volatile` counter race under TSan and fix it with `_Atomic`." } },
      { title: { bn: "Twist 2: Overlapping `memmove`", en: "Twist 2: `memcpy` → `memmove`" }, prompt: { bn: "ওভারল্যাপিং বাফার কপিতে `memcpy` সরিয়ে `memmove` ব্যবহার করো।", en: "Fix an overlapping copy bug flagged by ASan using `memmove`." } },
    ],
    extraRefs: [REF_TSAN, REF_MODERN_C],
  },
  "c-fam-bitfields-goto-cleanup": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: Bitfield Portability Trap & `goto cleanup` Error Handling", en: "Mid / Senior Probe: Bitfield ABI Limits & `goto cleanup`" },
      body: {
        bn: "**Mid:** Linux kernel-এ `goto err_unlock;` / `goto cleanup;` অ্যান্টি-প্যাটার্ন নয় বরং স্ট্যান্ডার্ড ইডিওম কেন? **Senior:** C struct bitfield (`uint32_t a:3;`) নেটওয়ার্ক প্রোটোকলের জন্য অবৈধ কেন? (বিট-অর্ডারিং ও প্যাডিং compiler/endian-dependent!) **Staff+:** FAM (`int data[];`) allocate করার সময় `offsetof(hdr, data) + n * sizeof(int)` + `ckd_mul` জরুরি কেন?",
        en: "**Mid:** Why is single-exit `goto cleanup;` idiomatic in C (unlike spaghetti gotos)? **Senior:** Why must wire formats avoid struct bitfields in favor of explicit shifts/masks? **Staff+:** Guard FAM allocations with `offsetof` + overflow checks.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Refactor Nested `if`", en: "Twist 1: Single-Exit `goto cleanup`" }, prompt: { bn: "৩-লেভেল নেস্টেড `free`/`close` কোডকে ক্লিন `goto cleanup;` ল্যাডারে রূপান্তর করো।", en: "Flatten nested error cleanups into a clean `goto out;` ladder." } },
      { title: { bn: "Twist 2: Overflow-Safe FAM", en: "Twist 2: Checked FAM Size" }, prompt: { bn: "`malloc(sizeof(struct msg) + n)`-এ `ckd_add`/`ckd_mul` চেক বসাও।", en: "Add `ckd_mul`/`ckd_add` overflow guards around a FAM allocation." } },
    ],
    extraRefs: [REF_MODERN_C],
  },
  "c-build-make-cmake": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: Reproducible Builds, `compile_commands.json` & Sanitizer Targets", en: "Mid / Senior Probe: Make `-MMD -MP` & CMake Presets" },
      body: {
        bn: "**Mid:** `.h` ফাইল বদলালেও `make` রিকম্পাইল না করলে কী বাগ হয় (ABI mismatch segfault!) — `-MMD -MP` কীভাবে তা ফিক্স করে? **Senior:** CMake-এ `CMAKE_EXPORT_COMPILE_COMMANDS=ON` দিলে `clangd` ও `clang-tidy` কীভাবে নির্ভুল হয়? **Staff+:** রিলিজ ও স্যানিটাইজার বিল্ড এক সাথে মেশানো যায় না কেন (আলাদা out-of-tree build dir / presets)?",
        en: "**Mid:** Why do missing header dependencies cause silent ABI-mismatch crashes — and how do `-MMD -MP` solve it? **Senior:** Why export `compile_commands.json` for `clangd`/`clang-tidy`? **Staff+:** Organize separate build presets for Release, ASan+UBSan, and TSan.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Header Dep Tracking", en: "Twist 1: Add `-MMD -MP`" }, prompt: { bn: "`Makefile`-এ `-MMD -MP` যোগ করে একটি `.h` ফাইল `touch` করলে যেন সংশ্লিষ্ট `.o` রিবিল্ড হয় তা যাচাই করো।", en: "Enable `-MMD -MP` and verify touching a header triggers exact rebuilds." } },
      { title: { bn: "Twist 2: `make san` Target", en: "Twist 2: Dedicated Sanitizer Target" }, prompt: { bn: "`Makefile`-এ `san` টার্গেট (`-g -O1 -fsanitize=address,undefined`) যোগ করো।", en: "Add a clean `asan` and `tsan` target to your Makefile." } },
    ],
    extraRefs: [REF_GCC_DOCS, REF_ASAN],
  },

  // ===== TIER 3 (L4 — CORE POSIX FILES, PROCESSES & STDIO) =====
  "virtual-memory-address-space": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe (C Lens): Virtual vs RSS, Demand Paging & `OOM` Killer", en: "Mid / Senior Probe (C Lens): Virtual Memory Overcommit & `mmap`" },
      body: {
        bn: "**Mid:** ১ GB `malloc()` করেই `top`-এ `VIRT=1G` কিন্তু `RES=4K` দেখায় কেন? (**Demand paging** — পেজ স্পর্শ না করা পর্যন্ত RAM অ্যালোকেট হয় না!) **Senior:** Linux overcommit-এ `malloc()` সফল হওয়ার পরও প্রথম রাইটে **OOM-Killer (`SIGKILL`)** প্রসেস মেরে ফেলতে পারে কীভাবে? **Staff+:** `mmap(..., MAP_PRIVATE)` বনাম `MAP_SHARED` fork ও file-backed I/O-তে কীভাবে আলাদা আচরণ করে?",
        en: "**Mid:** Why does `malloc(1GB)` bump VIRT immediately but barely move RSS? **Senior:** How can Linux overcommit kill your process via OOM-Killer *after* `malloc` returned non-NULL? **Staff+:** Contrast `MAP_PRIVATE` (COW) vs `MAP_SHARED` across processes.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Trigger Page Faults", en: "Twist 1: Watch RSS Climb" }, prompt: { bn: "`malloc(100MB)` করে প্রতি `4096` বাইট স্পর্শ করে `RSS` ও minor page fault কাউন্ট মাপো।", en: "Touch every 4096th byte of a large allocation and observe RSS / minor faults climb." } },
      { title: { bn: "Twist 2: Read `/proc/self/maps`", en: "Twist 2: Inspect Segments" }, prompt: { bn: "প্রোগ্রাম থেকেই `/proc/self/maps` পড়ে text, heap, stack ও shared libs ঠিকানা মেলাও।", en: "Print `/proc/self/maps` and match addresses of code, heap, and stack variables." } },
    ],
    extraRefs: [REF_APUE_BOOK, REF_JVNS],
  },
  "c-posix-file-descriptors": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: Open File Description Sharing & `O_CLOEXEC`", en: "Mid / Senior Probe: `dup()` Shared Offset & `EMFILE` Leaks" },
      body: {
        bn: "**Mid:** `dup(fd)` করা দুটি FD আলাদা নম্বর হলেও তারা কি ফাইল অফসেট শেয়ার করে? (হ্যাঁ — একই kernel **Open File Description**!) **Senior:** `open()` করে error path-এ `close(fd)` ভুলে গেলে দীর্ঘায়ু সার্ভারে `EMFILE` আউটেজ হয় কীভাবে? **Staff+:** মাল্টি-থ্রেডেড সার্ভারে `O_CLOEXEC` ছাড়া `open()` করলে সিক্রেট ফাইল চাইল্ড প্রসেসে লিক হয় কীভাবে?",
        en: "**Mid:** Do `dup(fd)` descriptors share the file offset and status flags? (Yes!) **Senior:** How do missing `close()` calls on error paths trigger `EMFILE` outages? **Staff+:** Explain why `O_CLOEXEC` is mandatory in multithreaded daemons.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Shared Offset Proof", en: "Twist 1: Prove `dup()` Offset" }, prompt: { bn: "`fd2 = dup(fd1)` দিয়ে `fd1`-এ পড়ে তারপর `fd2`-এ পড়ে দেখাও যে অফসেট এগিয়ে আছে।", en: "Read via `fd1`, then `fd2 = dup(fd1)`, and prove the file offset is shared." } },
      { title: { bn: "Twist 2: Always `O_CLOEXEC`", en: "Twist 2: Add `O_CLOEXEC`" }, prompt: { bn: "সব `open()` কলে `O_CLOEXEC` যুক্ত করে error path-এ `close()` নিশ্চিত করো।", en: "Add `O_CLOEXEC` and audit every early return to prevent FD leaks." } },
    ],
    extraRefs: [REF_MAN_OPEN, REF_MAN_READ, REF_POSIX24],
  },
  "c-process-fork-exec-signals": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: Zombie Processes, `SIGCHLD` Reaping & `signal-safety(7)`", en: "Mid / Senior Probe: Zombies, `WNOHANG` Loop & Async-Signal Safety" },
      body: {
        bn: "**Mid:** Zombie (`<defunct>`) প্রসেসকে `kill -9` দিয়েও মারে না কেন? (প্যারেন্টের `waitpid` দরকার!) **Senior:** `SIGCHLD` coalescing হতে পারে — তাই হ্যান্ডলারে/লুপে একবার নয়, `while ((pid = waitpid(-1, &st, WNOHANG)) > 0)` চালাতে হয় কেন? **Staff+:** সিগন্যাল হ্যান্ডলারে `printf`/`malloc`/`free` কেন ডেডলক ঘটায় (`signal-safety(7)`)?",
        en: "**Mid:** Why can't `kill -9` remove a zombie process? **Senior:** Why must `SIGCHLD` reaping loop `waitpid(-1, &st, WNOHANG) > 0`? **Staff+:** Explain `signal-safety(7)` self-deadlocks from `printf`/`malloc` inside handlers.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Self-Pipe Signal Trick", en: "Twist 1: Async-Safe Self-Pipe" }, prompt: { bn: "`pipe2(fds, O_CLOEXEC | O_NONBLOCK)` বানিয়ে সিগন্যাল হ্যান্ডলার থেকে শুধু ১ বাইট `write()` করো।", en: "Replace handler logic with a 1-byte non-blocking write to a `pipe2` self-pipe." } },
      { title: { bn: "Twist 2: Check `EINTR` Wait", en: "Twist 2: Safe `waitpid` Loop" }, prompt: { bn: "`waitpid` কলে `errno == EINTR` হলে রিট্রাই করো।", en: "Wrap blocking `waitpid` in an `EINTR`-safe retry loop." } },
    ],
    extraRefs: [REF_MAN_SIGSAFE, REF_POSIX24],
  },
  "apue-standards-limits-errno": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: Saving `errno` Before `perror`/`fprintf` & `PATH_MAX` Myth", en: "Mid / Senior Probe: `errno` Clobbering & Dynamic Limits" },
      body: {
        bn: "**Mid:** সফল syscall-ও `errno`-কে `0` করে না — তাই কেবল রিটার্ন ভ্যালু `-1`/`NULL` হলেই `errno` পড়া উচিত কেন? **Senior:** এরর আসার পর `fprintf(stderr, ...)` আগে কল করলে `errno` নষ্ট (clobber) হয়ে যায়! সবসময় `int saved = errno;` সেভ করো। **Staff+:** `POSIX.1-2024` (Issue 8) কীভাবে পুরোনো POSIX.1-2017 সীমাবদ্ধতা আপডেট করেছে (`reallocarray`, `strlcpy`, `pipe2`)?",
        en: "**Mid:** Why check the return value *before* reading `errno`? **Senior:** Why save `int saved_errno = errno;` before logging/cleanup? **Staff+:** Key portability upgrades from POSIX.1-2017 to POSIX.1-2024.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Preserve `errno`", en: "Twist 1: Save & Restore `errno`" }, prompt: { bn: "একটি cleanup ফাংশনের আগে `int saved = errno;` সেভ করে `close()` শেষে রিস্টোর করো।", en: "Preserve `errno` across `close()`/`fprintf()` inside an error-handling helper." } },
      { title: { bn: "Twist 2: Query `sysconf`", en: "Twist 2: Runtime `sysconf`" }, prompt: { bn: "হার্ডকোডেড `4096` সরিয়ে `sysconf(_SC_PAGESIZE)` ও `sysconf(_SC_OPEN_MAX)` প্রিন্ট করো।", en: "Query page size and open-file limit dynamically via `sysconf`." } },
    ],
    extraRefs: [REF_POSIX24, REF_MAN_OPEN],
  },
  "apue-files-dirs-stat-permissions": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: `access()` + `open()` TOCTOU & `openat`/`O_NOFOLLOW`", en: "Mid / Senior Probe: Symlink TOCTOU & Directory-Relative `openat`" },
      body: {
        bn: "**Mid:** SUID প্রোগ্রামে `access()` চেক করে `open()` করা মারাত্মক সিকিউরিটি হোল কেন? **Senior:** `unlink(path)` করার পরও কোনো প্রসেসের `fd` খোলা থাকলে ডিস্ক স্পেস ফ্রি হয় না কেন? (link count == 0 *এবং* open FD count == 0!) **Staff+:** `openat(dirfd, name, O_RDONLY | O_NOFOLLOW | O_CLOEXEC)` কীভাবে পাথ-ট্রাভার্সাল ও TOCTOU আটকায়?",
        en: "**Mid:** Explain why `access()` then `open()` creates a TOCTOU symlink vulnerability. **Senior:** Why doesn't `unlink()` immediately reclaim disk blocks if a daemon keeps the FD open? **Staff+:** Anchor relative opens using `openat` + `O_NOFOLLOW | O_CLOEXEC`.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Safe `openat`", en: "Twist 1: Replace `access()+open()`" }, prompt: { bn: "একটি `access()+open()` প্যাটার্নকে `openat(dirfd, name, O_RDONLY | O_NOFOLLOW | O_CLOEXEC)`-এ বদলাও।", en: "Refactor `access()+open()` to `openat` with `O_NOFOLLOW | O_CLOEXEC`." } },
      { title: { bn: "Twist 2: Detect Sparse File", en: "Twist 2: `st_size` vs `st_blocks`" }, prompt: { bn: "`lseek` দিয়ে একটি ১ MB hole বানিয়ে `st_size` ও `st_blocks * 512` তুলনা করো।", en: "Create a sparse file via `lseek` and print `st_size` vs actual allocated bytes." } },
    ],
    extraRefs: [REF_MAN_OPEN, REF_POSIX24],
  },
  "apue-stdio-buffering-internals": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: `fork()` Double-Flush & Line vs Block Buffering", en: "Mid / Senior Probe: `stdio` Buffering Modes & `fork()` Duplicate Output" },
      body: {
        bn: "**Mid:** টার্মিনালে `stdout` **line-buffered**, কিন্তু পাইপ/ফাইলে রিডাইরেক্ট করলে **fully-buffered** হয়ে যায় কেন — ফলে লগ রিয়েল-টাইম দেখা যায় না? **Senior:** `printf(\"hi\"); fork();` ফাইলে দুবার `\"hihi\"` লেখে কেন (`fflush(NULL)` before `fork()` ও `_exit()` in child!)? **Staff+:** `stdout` ও `stderr` দুটো আলাদা বাফার — ইন্টারলিভড লগে `setvbuf` বা raw `write` কখন জরুরি?",
        en: "**Mid:** Why does `stdout` buffer differently on a TTY vs a pipe/file? **Senior:** Explain why `printf` without newline duplicates across `fork()`. **Staff+:** When to choose `setvbuf(..., _IOLBF, 0)` vs unbuffered `stderr`.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Catch Pipe Buffering", en: "Twist 1: Fix Stalled Pipe Logs" }, prompt: { bn: "একটি লগ-মেকার প্রোগ্রামের আউটপুট `| cat` করে বাফারিং দেখো এবং `setvbuf(stdout, NULL, _IOLBF, 0)` দিয়ে ফিক্স করো।", en: "Reproduce stalled output when piped and fix with line buffering." } },
      { title: { bn: "Twist 2: Flush Before `fork`", en: "Twist 2: Kill Double-Flush" }, prompt: { bn: "`fork()`-এর আগে `fflush(NULL)` বসিয়ে ফাইলে ডুপ্লিকেট প্রিন্ট বন্ধ করো।", en: "Add `fflush(NULL)` before `fork()` and verify output appears strictly once." } },
    ],
    extraRefs: [REF_MAN_READ, REF_POSIX24],
  },
  "apue-process-env-groups-sessions": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: Controlling Terminal, `setsid()`, & `SIGHUP`", en: "Mid / Senior Probe: Process Groups, Sessions & `SIGHUP`" },
      body: {
        bn: "**Mid:** SSH সেশন কেটে দিলে ব্যাকগ্রাউন্ড জব মরে যায় কেন (`SIGHUP`) — এবং `nohup`/`setsid` কীভাবে বাঁচায়? **Senior:** `getenv()`-এর রিটার্ন করা পয়েন্টারকে মাল্টি-থ্রেডেড অ্যাপে `setenv()`-এর সাথে চালালে UAF/ডাটা রেস হয় কেন? **Staff+:** শেল পাইপলাইন (`cmd1 | cmd2`) Ctrl+C চাপলে দুটোই একসাথে থামে কীভাবে (একই foreground process group)?",
        en: "**Mid:** Why does closing SSH send `SIGHUP` to child jobs? **Senior:** Explain why concurrent `getenv()` and `setenv()` cause UB/UAF in multithreaded C. **Staff+:** How do foreground process groups deliver `SIGINT` to an entire shell pipeline?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Copy `getenv` Early", en: "Twist 1: Safe Env Snapshot" }, prompt: { bn: "থ্রেড স্পন করার আগেই `getenv()` মান `strdup()` করে লোকাল কনফিগে সেভ করো।", en: "Snapshot required env vars before spawning worker threads." } },
      { title: { bn: "Twist 2: Inspect PGID/SID", en: "Twist 2: Print `getpid`/`getpgrp`/`getsid`" }, prompt: { bn: "একটি চাইল্ড ফর্ক করে `setsid()` কল করার আগে ও পরে `PGID`/`SID` প্রিন্ট করো।", en: "Print PID/PGID/SID before and after calling `setsid()` in a child." } },
    ],
    extraRefs: [REF_POSIX24, REF_MAN_SIGSAFE],
  },

  // ===== TIER 4 (L5 — PRODUCTION / SENIOR CONCURRENCY, IPC, EPOLL) =====
  "threads-and-race-conditions": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe (C Lens): Data Race UB & `TSan` Verification", en: "Mid / Senior Probe (C Lens): Data Race UB & C11 Atomics" },
      body: {
        bn: "**Mid:** দুটি থ্রেডে `count++` (mutex ছাড়া) কেবল ভুল মান দেয় না — C11-এ এটি সরাসরি **Undefined Behavior**! **Senior:** `-O2`-এ `while (!ready);` (non-atomic) অসীম লুপ হয়ে যায় কেন (`ready` রেজিস্টারে হোইস্ট হয়ে যায়!)? **Staff+:** লক-ফ্রি কাউন্টারে `memory_order_relaxed` যথেষ্ট, কিন্তু publisher-subscriber ফ্ল্যাগে `release`/`acquire` বাধ্যতামূলক কেন?",
        en: "**Mid:** Why is an unsynchronized `count++` strict UB in C11/C23? **Senior:** Why can `-O2` hoist `while (!ready);` into an infinite loop? **Staff+:** Contrast `relaxed` counters vs `acquire`/`release` message handoffs.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Catch Race in TSan", en: "Twist 1: Run Under TSan" }, prompt: { bn: "২ থ্রেডে আনলকড `counter++` চালিয়ে `-fsanitize=thread` রিপোর্ট পড়ো, তারপর `_Atomic` দিয়ে ০ রেস করো।", en: "Capture a TSan data-race report and fix it with `atomic_fetch_add_explicit`." } },
      { title: { bn: "Twist 2: Acquire/Release Flag", en: "Twist 2: Safe Publish Pattern" }, prompt: { bn: "একটি ডেটা বাফার লিখে `memory_order_release` ফ্ল্যাগ সেট ও অন্য থ্রেডে `acquire` দিয়ে পড়ো।", en: "Implement a lock-free single-producer flag with `release`/`acquire` ordering." } },
    ],
    extraRefs: [REF_TSAN, REF_MODERN_C],
  },
  "c-ipc-pipes-mmap": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: Pipe Hang (Unclosed Write-End) & `mmap` `SIGBUS`", en: "Mid / Senior Probe: Unclosed Pipe Write-End & `mmap` `SIGBUS`" },
      body: {
        bn: "**Mid:** চাইল্ডে `read()` EOF না পেয়ে চিরকাল ঝুলে আছে — ৯৯% সময় কারণ কী? (প্যারেন্ট বা চাইল্ড `pipe` write-end `close()` করতে ভুলে গেছে!) **Senior:** `mmap()` করা ফাইল অন্য প্রসেস ছোট (`ftruncate`) করে দিলে মেমোরি রিডে `SIGSEGV` নয়, **`SIGBUS`** ক্র্যাশ হয় কেন? **Staff+:** Linux `pipe2(fds, O_CLOEXEC)` কীভাবে মাল্টি-থ্রেডেড FD leak race বন্ধ করে?",
        en: "**Mid:** Why does a pipe reader hang instead of seeing EOF? (An unclosed write-end!) **Senior:** Why does reading past a truncated `mmap` file raise `SIGBUS`? **Staff+:** Always create pipes via `pipe2(fds, O_CLOEXEC)`.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Upgrade `pipe` → `pipe2`", en: "Twist 1: Atomic `O_CLOEXEC`" }, prompt: { bn: "`pipe()` বদলে `pipe2(fds, O_CLOEXEC)` ব্যবহার করো এবং অব্যবহৃত প্রান্ত সাথে সাথে `close()` করো।", en: "Switch to `pipe2(fds, O_CLOEXEC)` and close unused ends immediately after `fork()`." } },
      { title: { bn: "Twist 2: Trigger `ftruncate` Guard", en: "Twist 2: Check File Size First" }, prompt: { bn: "`mmap()`-এর আগে `fstat()` করে `st_size == 0` চেক করো (০-বাইট `mmap` `EINVAL` দেয়!)।", en: "Guard zero-byte files before calling `mmap()` to avoid `EINVAL`." } },
    ],
    extraRefs: [REF_POSIX24, REF_MAN_READ],
  },
  "c-sockets-epoll-server": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: `EPOLLET` Starvation, `SO_REUSEADDR` & `accept4`", en: "Mid / Senior Probe: `EPOLLET` Drain Loops & `SIGPIPE`" },
      body: {
        bn: "**Mid:** সার্ভার রিস্টার্ট করতেই `bind: Address already in use` (`TIME_WAIT`) এড়াতে কী সেট করবে (`SO_REUSEADDR`)? **Senior:** `EPOLLET`-এ `accept()` ও `read()` লুপ করে `EAGAIN` না টানলে কী হবে (চিরকাল starvation!)? এবং `SIGPIPE` ইগনোর না করলে ১টি ড্রপড ক্লায়েন্ট পুরো সার্ভার মারবে কীভাবে? **Staff+:** `epoll` FD একাধিক ওয়ার্কার থ্রেডে শেয়ার করলে `EPOLLONESHOT` নাকি `SO_REUSEPORT`?",
        en: "**Mid:** Why set `SO_REUSEADDR` before `bind()`? **Senior:** Why must `EPOLLET` drain `accept()`/`read()` until `EAGAIN`, and handle `SIGPIPE`? **Staff+:** Contrast `EPOLLONESHOT` vs per-thread `epoll` + `SO_REUSEPORT`.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Add `SOCK_CLOEXEC`", en: "Twist 1: Atomic Socket Flags" }, prompt: { bn: "`socket()`-এ `SOCK_STREAM | SOCK_NONBLOCK | SOCK_CLOEXEC` ও `send()`-এ `MSG_NOSIGNAL` দাও।", en: "Add `SOCK_NONBLOCK | SOCK_CLOEXEC` and `MSG_NOSIGNAL` to your echo server." } },
      { title: { bn: "Twist 2: Small 16-Byte Read Buffer", en: "Twist 2: Prove `EPOLLET` Drain" }, prompt: { bn: "রিড বাফার মাত্র `16` বাইট রেখে ৫০০ বাইট পাঠিয়ে প্রমাণ করো লুপটি `EAGAIN` পর্যন্ত সব পড়ে।", en: "Shrink read buffer to 16 bytes, send 500 bytes, and verify the `EPOLLET` loop drains everything." } },
    ],
    extraRefs: [REF_MAN_EPOLL, REF_POSIX24, REF_GREGG_PERF],
  },
  "c-pthreads-c11-atomics": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: `pthread_cond_wait` Spurious Wakeup & Detached Leaks", en: "Mid / Senior Probe: Spurious Wakeups & Mutex Lifetime" },
      body: {
        bn: "**Mid:** `pthread_cond_wait(&cv, &mu)`-এর আগে `if (!ready)` না লিখে সর্বদা `while (!ready)` লিখতে হয় কেন? (**Spurious wakeup** ও stolen predicate!) **Senior:** joinable থ্রেডে `pthread_join()` বা `pthread_detach()` না করলে প্রতিটি মরা থ্রেড মেমোরি/স্ট্যাক লিক করে! **Staff+:** `pthread_mutex_lock` রিটার্ন করার পর লক না ছেড়ে `return` করলে বা cancellation-এ `pthread_cleanup_push` না দিলে কী ঘটে?",
        en: "**Mid:** Why MUST `pthread_cond_wait` always sit inside a `while` loop, never an `if`? **Senior:** Unjoined non-detached threads leak kernel/stack resources. **Staff+:** Compare C11 `mtx_t`/`atomic_*` portability vs POSIX `pthread_*` attributes.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Verify Under TSan", en: "Twist 1: Zero TSan Warnings" }, prompt: { bn: "প্রডিউসার-কনজ্যুমার কিউটি `-fsanitize=thread` দিয়ে ৪ প্রডিউসার × ৪ কনজ্যুমারে টেস্ট করো।", en: "Stress-test a bounded queue (4x4 threads) under `-fsanitize=thread` with zero warnings." } },
      { title: { bn: "Twist 2: Broadcast vs Signal", en: "Twist 2: Shutdown Broadcast" }, prompt: { bn: "`stopping = 1` সেট করে `pthread_cond_broadcast()` দিয়ে সব ওয়ার্কারকে ক্লিনভাবে জাগাও।", en: "Use `pthread_cond_broadcast` on shutdown so all sleeping workers exit cleanly." } },
    ],
    extraRefs: [REF_TSAN, REF_POSIX24],
  },

  // ===== TIER 5 (L6–L7 — APUE SCALE / STAFF) =====
  "apue-daemons-syslog-single-instance": {
    tierOverride: 5,
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: Double-Fork Daemon vs `systemd` & Atomic PID Lockfile", en: "Mid / Senior Probe: Daemonization vs `systemd` & `flock`/`fcntl` Lock" },
      body: {
        bn: "**Mid:** আধুনিক Linux-এ `systemd` সার্ভিসের জন্য `double-fork` না করে foreground-এ চলাই ভালো কেন (`Type=simple`/`notify`)? **Senior:** PID ফাইলে শুধু `O_CREAT | O_EXCL` করলে ক্র্যাশের পর stale PID ফাইল থেকে যায় — তাই **`fcntl(F_SETLK)` write lock** কেন বাধ্যতামূলক (প্রসেস মরলেই কার্নেল লক ছাড়ে!)? **Staff+:** `chdir(\"/\")` ও `stdin/stdout/stderr → /dev/null` না করলে ডিম্যান আনমাউন্ট আটকে দেয় কীভাবে?",
        en: "**Mid:** Why do modern `systemd` units run in the foreground instead of double-forking? **Senior:** Why beat stale PID files using a kernel advisory lock (`fcntl F_SETLK`) that auto-releases on crash? **Staff+:** Why redirect fds 0/1/2 to `/dev/null` and `chdir(\"/\")`?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Stale-Safe Lockfile", en: "Twist 1: Test `kill -9` Recovery" }, prompt: { bn: "একটি সিঙ্গেল-ইনস্ট্যান্স `fcntl` লক প্রসেসকে `kill -9` মেরে সাথে সাথে আবার চালু করে দেখাও লক অটো-ফ্রি হয়।", en: "Verify a `kill -9`'d instance releases its `fcntl` PID lock automatically on restart." } },
      { title: { bn: "Twist 2: `O_CLOEXEC` Lock FD", en: "Twist 2: Prevent Child Holding Lock" }, prompt: { bn: "লক ফাইল FD-তে `O_CLOEXEC` দাও যেন চাইল্ড প্রসেস লক আটকে না রাখে।", en: "Seal the PID lock FD with `O_CLOEXEC` so forked helpers never inherit the lock." } },
    ],
    extraRefs: [REF_POSIX24, REF_MAN_OPEN, REF_JVNS],
  },
  "apue-advanced-io-mux-locking": {
    tierOverride: 5,
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: POSIX `fcntl` Record Lock Close Trap & `poll`/`epoll`", en: "Mid / Senior Probe: POSIX `fcntl` `close()` Lock-Drop Trap!" },
      body: {
        bn: "**Mid:** `select()` ১০২৪ FD লিমিটে (`FD_SETSIZE`) ভাঙে কেন — `poll()`/`epoll()` কেন স্কেলেবল? **Senior (Classic APUE Trap!):** একটি প্রসেসে একই ফাইলের দুটো FD খোলা থাকাকালীন **যেকোনো একটি `close()`** করলেই কার্নেল পুরো প্রসেসের সব `fcntl` রেকর্ড লক **নিঃশব্দে ছেড়ে দেয়!!** **Staff+:** `readv`/`writev` scatter-gather I/O syscall সংখ্যা কমিয়ে পেলোড কপি বাঁচায় কীভাবে?",
        en: "**Mid:** Explain `select()`'s `FD_SETSIZE` (1024) wall vs `poll()`/`epoll()`. **Senior (Classic APUE Bug):** Closing *any* FD referring to a file releases **all** POSIX `fcntl` record locks held by that process on that file! **Staff+:** How do `writev`/`readv` eliminate extra copies and syscalls?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Catch `close()` Lock Drop", en: "Twist 1: Reproduce POSIX Lock Bug" }, prompt: { bn: "একই ফাইলে `fcntl` লক রেখে দ্বিতীয় একটি `open()` করে `close()` করো — ও দেখো লক চলে যায়! (`flock` বা Open File Description lock `F_OFD_SETLK` দিয়ে ফিক্স করো!)", en: "Verify closing a duplicate open drops POSIX record locks, then compare Linux `F_OFD_SETLK`." } },
      { title: { bn: "Twist 2: `writev` Header+Body", en: "Twist 2: Scatter-Gather Send" }, prompt: { bn: "হেডার + বডি এক কপি ছাড়াই `struct iovec[2]` + `writev()` দিয়ে পাঠাও।", en: "Send a length header + payload in one syscall using `writev()`." } },
    ],
    extraRefs: [REF_MAN_EPOLL, REF_MAN_READ, REF_POSIX24],
  },
  "apue-ipc-xsi-posix-uds-fdpass": {
    tierOverride: 5,
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: Unix Domain Sockets (`SCM_RIGHTS`) & `MSG_CMSG_CLOEXEC`", en: "Mid / Senior Probe: UDS FD-Passing & `MSG_CMSG_CLOEXEC`" },
      body: {
        bn: "**Mid:** TCP `127.0.0.1` লুপব্যাকের তুলনায় Unix Domain Socket (`AF_UNIX`) দ্রুত কেন? (TCP/IP স্ট্যাক ও চেকসাম স্কিপ!) **Senior:** `SCM_RIGHTS` দিয়ে এক প্রসেস থেকে আরেক প্রসেসে খোলা socket FD পাঠানোর সময় রিসিভারে **`MSG_CMSG_CLOEXEC`** না দিলে FD leak race হয় কীভাবে? **Staff+:** প্রিভিলেজ-সেপারেটেড সার্ভারে (যেমন `nginx`/`sshd`) root শুধু `bind(:443)` করে worker-কে FD পাস করে দেয় কেন?",
        en: "**Mid:** Why is `AF_UNIX` faster than `127.0.0.1` loopback? **Senior:** Always pass `MSG_CMSG_CLOEXEC` when receiving FDs via `SCM_RIGHTS`. **Staff+:** How does FD-passing enable privilege separation (bind low ports in master, drop privileges in workers)?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Clean Stale Socket Path", en: "Twist 1: `unlink` Before `bind`" }, prompt: { bn: "`AF_UNIX` সকেট `bind()` করার আগে পুরোনো ফাইল `unlink()` করো (এবং `sun_path` দৈর্ঘ্য চেক করো!)।", en: "Check `sun_path` length (108 B on Linux!) and remove stale socket paths cleanly." } },
      { title: { bn: "Twist 2: Receive With `MSG_CMSG_CLOEXEC`", en: "Twist 2: Seal Received FDs" }, prompt: { bn: "`recvmsg()` কলে `MSG_CMSG_CLOEXEC` ফ্ল্যাগ যোগ করে নিরাপদ FD ট্রান্সফার নিশ্চিত করো।", en: "Pass `MSG_CMSG_CLOEXEC` to `recvmsg()` for race-free descriptor passing." } },
    ],
    extraRefs: [REF_POSIX24, REF_MAN_OPEN],
  },
  "apue-terminals-ptys-termios": {
    tierOverride: 5,
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: Raw vs Canonical Mode & Restoring `termios` on Exit", en: "Mid / Senior Probe: `termios` Restore & PTY Mechanics" },
      body: {
        bn: "**Mid:** পাসওয়ার্ড প্রম্পটে `ECHO` ফ্ল্যাগ বন্ধ করার পর প্রোগ্রাম Ctrl+C-তে ক্র্যাশ করলে ইউজারের টার্মিনাল নষ্ট থেকে যায় কেন — কীভাবে রিস্টোর করবে (`atexit` + signal handler)? **Senior:** `tmux`/`sshd`/Docker `-it` চালাতে সাধারণ পাইপ নয়, **PTY (Pseudo-Terminal)** লাগে কেন? (`isatty(1)` চেক ও job control!) **Staff+:** `SIGWINCH` এলে উইন্ডো সাইজ (`TIOCGWINSZ`/`TIOCSWINSZ`) চাইল্ড PTY-তে ফরোয়ার্ড করবে কীভাবে?",
        en: "**Mid:** Why restore saved `struct termios` via `atexit` when disabling `ECHO`? **Senior:** Why do `ssh`, `tmux`, and Docker `-it` require PTYs instead of pipes? **Staff+:** Propagating terminal resize events (`SIGWINCH` + `TIOCSWINSZ`).",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Safe Password Prompt", en: "Twist 1: Guard `isatty(STDIN_FILENO)`" }, prompt: { bn: "`tcgetattr` করার আগে `isatty(STDIN_FILENO)` চেক করে পাইপড ইনপুটেও কাজ করতে দাও।", en: "Guard `tcgetattr` with `isatty()` so piped input still works seamlessly." } },
      { title: { bn: "Twist 2: Always Restore `termios`", en: "Twist 2: `atexit` Restore" }, prompt: { bn: "একটি `atexit` রেজিস্টার করে নরমাল এক্সিটে মূল `termios` ফিরিয়ে দাও।", en: "Save original `termios` globally and restore on exit via `atexit`." } },
    ],
    extraRefs: [REF_POSIX24, REF_APUE_BOOK],
  },
  "apue-db-library-capstone": {
    tierOverride: 5,
    interviewProbe: {
      title: { bn: "Senior / Staff+ Probe: Crash Consistency, `fsync` & Directory `fsync`", en: "Senior / Staff+ Probe: Power-Loss Durability & `fsync` Myth" },
      body: {
        bn: "**Senior:** ফাইল লিখে `close(fd)` করলেই কি ডেটা পাওয়ার-কাটে নিরাপদ? (না — kernel page cache-এ থাকে! `fsync(fd)` এবং নতুন ফাইল/রিনেমে **parent directory `fsync(dirfd)`** লাগে!) **Staff+:** `APUE` hash-index DB আর আধুনিক **WAL + B-Tree/LSM** (`SQLite`/`RocksDB`)-এর মাঝে ক্র্যাশ-রিকভারি ও কনকারেন্ট রিডার-রাইটার ট্রেড-অফ কী?",
        en: "**Senior:** Why isn't `write()` + `close()` durable against power loss without `fsync(fd)` *and* `fsync(dirfd)`? **Staff+:** Compare APUE's simple hash/index locking against WAL-backed B-Tree/LSM engines.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Crash-Safe Rename", en: "Twist 1: Atomic Temp + `fsync`" }, prompt: { bn: "ডাটাবেস আপডেটে `.tmp` → `write_all` → `fsync` → `rename` → `fsync(dirfd)` যোগ করো।", en: "Implement atomic write + `fsync` + `rename` + directory `fsync`." } },
      { title: { bn: "Twist 2: Benchmark With `perf`", en: "Twist 2: Profile Hot Lookup" }, prompt: { bn: "১০০k লুকআপে `perf stat` চালিয়ে syscall ও cache-miss কাউন্ট রেকর্ড করো।", en: "Measure syscalls and cache misses for 100k lookups using `perf stat`." } },
    ],
    extraRefs: [REF_GREGG_PERF, REF_POSIX24, REF_MAN_READ],
  },

  // ===== TIER 6 (L8–L9+ — PRINCIPAL / FELLOW) =====
  "c-sanitizers-valgrind": {
    tierOverride: 6,
    interviewProbe: {
      title: { bn: "Senior / Principal Probe: ASan vs Valgrind, `LSan` & ASan/TSan Conflict", en: "Senior / Principal Probe: Choosing ASan/UBSan/TSan/Valgrind" },
      body: {
        bn: "**Senior:** Valgrind (২০–৫০× ধীর) বনাম ASan (~২× ধীর) — কোনটি কিসে এগিয়ে? (Valgrind রিকম্পাইল ছাড়াই uninitialized read ধরে; ASan stack/global OOB ও দ্রুত CI ফাজিংয়ে সেরা!) **Principal:** `ASan` আর `TSan` একসাথে কম্পাইল করা যায় না কেন (shadow memory layout clash)? এবং `MSan` ব্যবহার করলে পুরো libc/deps-ও MSan-এ বিল্ড করতে হয় কেন?",
        en: "**Senior:** Compare Valgrind vs ASan+UBSan (stack/global OOB vs uninitialized reads & speed). **Principal:** Why can't ASan and TSan coexist in one binary, and why does MSan require instrumented dependencies?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Detect Uninit Read", en: "Twist 1: ASan vs Valgrind" }, prompt: { bn: "একটি আন-ইনিশিয়ালাইজড স্ট্যাক `int` পড়ো এবং দেখো ASan মিস করলেও Valgrind ধরে ফেলে!", en: "Read an uninitialized variable and verify Valgrind catches what ASan misses." } },
      { title: { bn: "Twist 2: `UBSAN_OPTIONS` Halt", en: "Twist 2: Fail Fast in CI" }, prompt: { bn: "`UBSAN_OPTIONS=halt_on_error=1:print_stacktrace=1` দিয়ে CI-তে UB-তে সাথে সাথে ফেইল করাও।", en: "Run tests with `UBSAN_OPTIONS=halt_on_error=1:print_stacktrace=1`." } },
    ],
    extraRefs: [REF_ASAN, REF_UBSAN, REF_TSAN],
  },
  "c-gdb-lldb-static-analysis": {
    tierOverride: 6,
    interviewProbe: {
      title: { bn: "Senior / Principal Probe: Core Dumps, `perf` Flame Graphs & `strace` Cost", en: "Senior / Principal Probe: Core Dumps, `strace` & `perf`" },
      body: {
        bn: "**Senior:** প্রোডাকশনে `strace -p <PID>` চালালে ল্যাটেন্সি বিস্ফোরণ ঘটে কেন (`ptrace` stops every syscall!)? কখন `perf` (~1–3% overhead) ও কখন core dump (`gdb thread apply all bt`) নেবে? **Principal:** `-O2` অপ্টিমাইজড প্রোডাকশন বাইনারি ডিবাগ করতে `separate debuginfo` (`.debug` / `debuginfod`) কীভাবে ব্যবহার করবে?",
        en: "**Senior:** Why can `strace` cripple a high-QPS daemon while `perf` sampling stays cheap? **Principal:** Use separate debuginfo / `debuginfod` to symbolize optimized `-O2` core dumps cleanly.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: GDB Watchpoint", en: "Twist 1: Hardware Watchpoint" }, prompt: { bn: "`gdb`-এ `watch var` বসিয়ে কোনো মেমোরি লোকেশন কখন/কে বদলাচ্ছে তা সরাসরি ধরো।", en: "Set a GDB hardware `watch` on a variable to catch silent corruption." } },
      { title: { bn: "Twist 2: `-fanalyzer` Pass", en: "Twist 2: Static Leak Check" }, prompt: { bn: "একটি মিসিং `free()` বা double-free কোডে `gcc -fanalyzer` চালিয়ে কম্পাইল-টাইমে ধরো।", en: "Run `gcc -fanalyzer` to catch a planted leak or double-free statically." } },
    ],
    extraRefs: [REF_GREGG_PERF, REF_JVNS, REF_GCC_DOCS],
  },
  "c-strict-aliasing-alignment": {
    tierOverride: 6,
    interviewProbe: {
      title: { bn: "Senior / Principal Probe: `memcpy` Type-Punning & `char *` Exception", en: "Senior / Principal Probe: Effective Types, `memcpy` & `char *`" },
      body: {
        bn: "**Senior:** C-তে কোন টাইপটি যেকোনো অবজেক্টকে আলিয়াস করতে পারে (`unsigned char *` / `char *`, কখনো `int *` নয়!)? এবং `float` বিট পড়তে `*(uint32_t*)&f` বদলে **`memcpy`** ব্যবহার করলে `-O2`-তে জিরো ওভারহেড থাকে কীভাবে? **Principal:** `-fno-strict-aliasing` (Linux kernel!) কখন যুক্তিযুক্ত বনাম স্ট্যান্ডার্ড C-তে `memcpy`?",
        en: "**Senior:** Why is `unsigned char *` exempt from strict aliasing while `uint32_t *` is not — and why does `memcpy` compile to one move? **Principal:** Contrast kernel-style `-fno-strict-aliasing` vs portable standard C.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Prove `-O2` Folding", en: "Twist 1: Compiler Aliasing Test" }, prompt: { bn: "`float`/`uint32_t` পয়েন্টার অ্যালায়াসিং টেস্ট `-O0` বনাম `-O2`-তে চালিয়ে `memcpy`-তে ফিক্স করো।", en: "Compare pointer-cast type punning at `-O0` vs `-O2`, then switch to `memcpy`." } },
      { title: { bn: "Twist 2: Alignof Check", en: "Twist 2: `alignas` Custom Struct" }, prompt: { bn: "`_Alignas(64)` / C23 `alignas(64)` দিয়ে cache-line aligned কাউন্টার স্ট্রাক্ট বানাও।", en: "Align a per-thread counter struct to 64 bytes using C23 `alignas(64)`." } },
    ],
    extraRefs: [REF_UBSAN, REF_MODERN_C],
  },
  "c-abi-calling-conventions-ffi": {
    tierOverride: 6,
    interviewProbe: {
      title: { bn: "Senior / Principal Probe: System V AMD64 ABI, Red Zone & FFI Ownership", en: "Senior / Principal Probe: Calling Conventions, Red Zone & FFI" },
      body: {
        bn: "**Senior:** x86-64 System V ABI-তে প্রথম ৬টি ইন্টিজার আর্গুমেন্ট কোন রেজিস্টারে যায় (`rdi, rsi, rdx, rcx, r8, r9`)? **Principal:** কার্নেল/সিগন্যাল কোডে `-mno-red-zone` জরুরি কেন (১২৮-বাইট red zone ওভাররাইট!) এবং Python/Rust/C# FFI-তে **memory ownership** (যে লাইব্রেরি `alloc` করবে, সে-ই `free` করবে!) না মানলে ক্রস-অ্যালোকেটর ক্র্যাশ হয় কেন?",
        en: "**Senior:** List the first 6 integer argument registers in System V AMD64 ABI (`rdi, rsi, rdx, rcx, r8, r9`). **Principal:** Why do kernels pass `-mno-red-zone`, and why must FFI callers always free memory using the owning library's `free` function?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Add Explicit `free` API", en: "Twist 1: Cross-Allocator Safe API" }, prompt: { bn: "একটি শেয়ার্ড লাইব্রেরিতে `lib_alloc()` + `lib_free()` পেয়ার দিয়ে ABI কন্ট্রাক্ট পরিষ্কার করো।", en: "Pair every allocating C FFI function with a matching `my_lib_free()` symbol." } },
      { title: { bn: "Twist 2: Inspect Symbol Versioning", en: "Twist 2: `objdump -T` / `nm -D`" }, prompt: { bn: "`gcc -shared -fPIC` দিয়ে `.so` বিল্ড করে `nm -D` দিয়ে এক্সপোর্টেড ABI সিম্বল পরীক্ষা করো।", en: "Build a `.so` and inspect exported dynamic symbols with `nm -D`." } },
    ],
    extraRefs: [REF_GCC_DOCS, REF_GREGG_PERF],
  },
};

function mergeReadingRefs(base: ReadingRef[], extras?: ReadingRef[]): ReadingRef[] {
  if (!extras || extras.length === 0) return base;
  const seen = new Set(base.map((r) => r.url ?? r.title));
  const out = [...base];
  for (const r of extras) {
    const key = r.url ?? r.title;
    if (!seen.has(key)) {
      seen.add(key);
      out.push(r);
    }
  }
  return out;
}

export function applyCEnrichment(lesson: LessonData): LessonData {
  const enrich = C_ENRICHMENTS[lesson.slug];
  if (!enrich) return lesson;

  const updatedTier = enrich.tierOverride ?? lesson.cCurriculumTier;
  const updatedRefs = mergeReadingRefs(lesson.furtherReading, enrich.extraRefs);

  if (!lesson.deepChapter) {
    return {
      ...lesson,
      cCurriculumTier: updatedTier,
      furtherReading: updatedRefs,
    };
  }

  const deep = lesson.deepChapter;
  const hasCProbe = deep.advancedDive.blocks.some((b) =>
    /C Lens|POSIX|C23|System V|UB|Sanitizer/i.test(b.title.en) && /Probe/i.test(b.title.en),
  );
  const blocks = hasCProbe
    ? deep.advancedDive.blocks
    : [...deep.advancedDive.blocks, enrich.interviewProbe];

  const practicePrompt = deep.practicePrompt
    ? {
        ...deep.practicePrompt,
        variationTwists:
          deep.practicePrompt.variationTwists && deep.practicePrompt.variationTwists.length > 0
            ? deep.practicePrompt.variationTwists
            : enrich.variationTwists,
      }
    : undefined;

  return {
    ...lesson,
    cCurriculumTier: updatedTier,
    furtherReading: updatedRefs,
    deepChapter: {
      ...deep,
      advancedDive: {
        ...deep.advancedDive,
        blocks,
      },
      practicePrompt,
    },
  };
}
