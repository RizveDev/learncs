import type { BiText, LessonData } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

const cOnlyNote = t(
  "এই লেসনটি C/POSIX-কেন্দ্রিক (`c-only` মোডে এই ট্যাব লুকানো থাকে)।",
  "This lesson is C/POSIX-focused (this tab is hidden under `c-only` mode).",
);

const rustStub = (topic: string) => ({
  code: `// ${topic}: see the C tab for the runnable POSIX C17 example.\nfn main() {\n    println!("Switch to the C tab.");\n}`,
  note: cOnlyNote,
  runCmd: "rustc note.rs && ./note",
});

const csharpStub = (topic: string) => ({
  code: `// ${topic}: see the C tab for the runnable POSIX C17 example.\nConsole.WriteLine("Switch to the C tab.");`,
  note: cOnlyNote,
  runCmd: "dotnet run",
});

export const APUE_FILES_ENV_LESSONS: LessonData[] = [
  // =========================================================================
  // LESSON 351: apue-standards-limits-errno
  // =========================================================================
  {
    slug: "apue-standards-limits-errno",
    stageId: 1,
    order: 351,
    cCurriculumTier: 3,
    codeMode: "c-only",
    title: t(
      "UNIX স্ট্যান্ডার্ড, রানটাইম লিমিট ও `errno`: Feature Test Macros, `sysconf`/`pathconf` ও এরর রিকভারি",
      "UNIX Standards, Runtime Limits & `errno`: Feature Test Macros, `sysconf`/`pathconf` & Error Recovery",
    ),
    shortTitle: t("Standards, Limits ও `errno`", "Standards, Limits & `errno`"),
    summary: t(
      "POSIX ও SUSv4 স্ট্যান্ডার্ডের সাথে vendor extension-এর সীমারেখা টানা (`_POSIX_C_SOURCE=200809L`, `_XOPEN_SOURCE=700`); thread-local `errno` ও তার ২টি সোনার নিয়ম; `perror(argv[0])` বনাম `strerror()`; `sysconf`/`pathconf`/`fpathconf`-এ indeterminate মান চেনার সঠিক কৌশল (`errno = 0` আগে!); এবং `OPEN_MAX = LONG_MAX` ডেমন ফাঁদ।",
      "Drawing the line between POSIX/SUSv4 and vendor extensions (`_POSIX_C_SOURCE=200809L`, `_XOPEN_SOURCE=700`); thread-local `errno` and its two golden rules; `perror(argv[0])` vs `strerror()`; distinguishing indeterminate limits from errors in `sysconf`/`pathconf`/`fpathconf` (reset `errno = 0` first!); and the `RLIM_INFINITY`/`LONG_MAX` close-loop trap.",
    ),
    readMinutes: 20,
    difficulty: "Intermediate",
    prerequisites: ["c-posix-file-descriptors"],
    whyItMatters: t(
      "তোমার C প্রোগ্রাম Linux-এ ঠিকমতো কম্পাইল হয়ে macOS বা FreeBSD-তে ভেঙে যায় কেন? অথবা `errno` চেক করেও কখনো কখনো 'Success' বা পুরোনো এরর মেসেজ প্রিন্ট হয় কেন? আর `for (i = 0; i < sysconf(_SC_OPEN_MAX); i++) close(i);` কেন একটি ডেমনকে কয়েক সেকেন্ড জমিয়ে দিতে পারে? — এই সব প্রশ্নের উত্তর APUE-এর প্রথম দুই অধ্যায়েই লুকানো!",
      "Why does C code compile cleanly on Linux yet fail on macOS or FreeBSD? Why does checking `errno` sometimes print a stale error? And why can looping up to `sysconf(_SC_OPEN_MAX)` stall a daemon closing 2 billion fds? APUE Ch 1–2 nail these portability traps immediately.",
    ),
    mentalModel: {
      heading: t(
        "স্ট্যান্ডার্ড হলো চুক্তিপত্র; `errno` হলো অদৃশ্য চিরকুট — কেবল ফেল করলেই পড়ো!",
        "Standards Are Contracts; `errno` Is a Sticky Note — Read It Only After a Failure!",
      ),
      paragraphs: [
        t(
          "**Feature Test Macros (APUE §2.7):** `<unistd.h>` বা `<stdio.h>` হেডারগুলো Linux/BSD-তে অনেক এক্সট্রা ভেন্ডর ফাংশন লুকিয়ে রাখে। তুমি যদি `-std=c17` দাও, হঠাৎ `strdup`, `getline` বা `fdopen` অদৃশ্য হয়ে যায়! তখনই ফাইলের একদম প্রথম `#include`-এর **আগে** `#define _POSIX_C_SOURCE 200809L` (POSIX.1-2008) অথবা `#define _XOPEN_SOURCE 700` (SUSv4 + XSI অপশন) লিখে স্ট্যান্ডার্ড চুক্তিটি পাকা করতে হয়।",
          "**Feature Test Macros (APUE §2.7):** Compiling with strict `-std=c17` hides POSIX APIs unless you opt in *before any `#include`* via `#define _POSIX_C_SOURCE 200809L` (POSIX.1-2008) or `#define _XOPEN_SOURCE 700` (Single UNIX Specification v4 / XSI).",
        ),
        t(
          "**`errno`-এর ২টি সোনার নিয়ম (APUE §1.7):** আধুনিক মাল্টিথ্রেডেড Linux-এ `errno` কোনো সাধারণ গ্লোবাল `int` নয় — এটি আসলে `(*__errno_location())`, অর্থাৎ **প্রতিটি থ্রেডের নিজস্ব কপি**! নিয়ম ১: কোনো ফাংশন সফল হলে `errno` পরিষ্কার (`0`) করে না, তাই আগে রিটার্ন ভ্যালু চেক করে ফেল প্রমাণ হলেই কেবল `errno` পড়ো। নিয়ম ২: কোনো সিস্টেম এরর কোডের মান `0` নয় — তাই কেবল `sysconf`/`pathconf`-এর মতো বিরল API-তে আগে নিজের হাতে `errno = 0;` বসাতে হয়!",
          "**Two Rules of `errno` (APUE §1.7):** On multithreaded Linux, `errno` expands to `(*__errno_location())` (thread-local!). Rule 1: successful calls never clear `errno` — check return value first. Rule 2: no error constant equals `0`, making `errno = 0;` safe right before indeterminate calls like `sysconf()`/`pathconf()`.",
        ),
        t(
          "**`sysconf` / `pathconf` / `fpathconf` (APUE §2.5.4–2.5.5):** `PATH_MAX` বা `OPEN_MAX` হার্ড-কোড করে (`256`, `1024`) লেখা বিপজ্জনক, কারণ ফাইল সিস্টেম ভেদে সীমা বদলায়! রানটাইমে জিজ্ঞেস করলে ৩ রকম ফল হতে পারে: (ক) `>= 0` (বৈধ সীমা), (খ) `-1` এবং **`errno != 0`** (যেমন `EINVAL`, সত্যিই এরর), অথবা (গ) `-1` এবং **`errno == 0`** (মানটি **indeterminate** — অনির্ধারিত!)।",
          "**Runtime Limits (APUE §2.5.4–2.5.5):** Never hard-code magic limits like `256` or `1024`. Query `sysconf` (`_SC_*`), `pathconf`, or `fpathconf` (`_PC_*`): a `-1` return with unchanged `errno == 0` means **indeterminate**, NOT an error!",
        ),
        t(
          "**Fatal বনাম Nonfatal এরর রিকভারি (APUE §1.7):** সব এররে `exit(1)` করা ঠিক নয়! `EAGAIN`, `EWOULDBLOCK`, `EINTR`, `ENOBUFS`, `EBUSY`-এর মতো **nonfatal** সাময়িক এররে রিট্রাই বা exponential backoff করলে প্রোডাকশন সার্ভার ক্র্যাশ না করে টিকে থাকে। আর পাইপলাইনে (`prog1 | prog2 | prog3`) কোন প্রোগ্রাম এরর দিল তা চিনতে `perror(argv[0])` UNIX-এর চিরায়ত রীতি!",
          "**Fatal vs Nonfatal Recovery (APUE §1.7):** Transient errors (`EAGAIN`, `EINTR`, `ENOBUFS`, `EBUSY`, `ENFILE`) often merit retry or exponential backoff instead of crashing. Always prefix diagnostics with `argv[0]` via `perror(argv[0])` so pipelines identify the failing stage!",
        ),
      ],
      analogy: t(
        "`errno` হলো একজন ব্যস্ত ডাক্তারের টেবিলের নোটপ্যাড: রোগী সুস্থ হয়ে বেরোলে ডাক্তার পুরোনো নোটটা মুছে ফেলেন না! তাই টেস্ট রিপোর্ট (`return == -1`) নেগেটিভ আসার পরেই কেবল নোটপ্যাড পড়ো — আর অস্পষ্ট কিছু জানতে হলে আগে নোটপ্যাডটা (`errno = 0`) পরিষ্কার করে দাও!",
        "`errno` is like a mechanic's last sticky note: when your car passes inspection, they don't throw yesterday's note away! Read `errno` only after a call actually fails — and blank it yourself before indeterminate queries.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "কোনো প্রসেসে `open_max` জানার জন্য তুমি লিখলে: `long lim = sysconf(_SC_OPEN_MAX); if (lim < 0) perror(\"sysconf\");` — ধরো সিস্টেমে মানটি **indeterminate**, তাহলে এই কোডটি কী ভুল করবে?",
        "Suppose you write `long lim = sysconf(_SC_OPEN_MAX); if (lim < 0) perror(\"sysconf\");` on a system where `_SC_OPEN_MAX` is **indeterminate**. What misleading bug happens?",
      ),
      answer: t(
        "`sysconf` `-1` ফেরত দেবে কিন্তু `errno` বদলাবে না! ফলে `perror(\"sysconf\")` আগের কোনো পুরোনো ফাংশনের এরর মেসেজ (বা `Success`) প্রিন্ট করে তোমাকে পুরোপুরি বিভ্রান্ত করবে! সঠিক নিয়ম: কলের ঠিক আগে `errno = 0;`, আর `lim < 0` হলে আগে চেক করো `errno != 0`!",
        "`sysconf()` returns `-1` without modifying `errno`, so `perror()` prints a completely stale error (or `Success`)! Fix: clear `errno = 0;` right before calling and check `if (errno != 0)`.",
      ),
    },
    visualizerId: "architecture-layers",
    visualizerIntro: t(
      "ISO C স্ট্যান্ডার্ড লাইব্রেরি, POSIX.1/SUSv4 বাউন্ডারি এবং OS কার্নেলের সীমা — লেয়ার ডায়াগ্রামে দেখে নাও কোন API কোন স্তর থেকে আসে।",
      "Visualize how ISO C headers, POSIX/SUSv4 feature-test layers, and kernel runtime limits stack cleanly above the OS.",
    ),
    codeExample: {
      title: t(
        "পোর্টেবল `sysconf`/`pathconf` ইন্সপেক্টর, `errno = 0` প্যাটার্ন ও `perror(argv[0])`",
        "Portable `sysconf`/`pathconf` Query Helper With `errno = 0` & `argv[0]` Error Reporting",
      ),
      description: t(
        "APUE Fig 2.14 ও Fig 1.8 একত্র করে তৈরি POSIX C17 প্রোগ্রাম: `_POSIX_C_SOURCE=200809L` সহ সিস্টেমের আসল `PAGESIZE`, `OPEN_MAX`, `NAME_MAX`, `PATH_MAX`, `PIPE_BUF`, ও `CLK_TCK` নিরাপদভাবে পড়ে দেখায়।",
        "Combines APUE Fig 2.14 and Fig 1.8: defines `_POSIX_C_SOURCE 200809L` before all headers and safely distinguishes supported limits, indeterminate values, and real errors.",
      ),
      c: {
        code: `#define _POSIX_C_SOURCE 200809L
#include <errno.h>
#include <stdio.h>
#include <string.h>
#include <unistd.h>

static void print_sysconf(const char *label, int name) {
    errno = 0; // CRITICAL: distinguish indeterminate (-1, errno==0) from error!
    long val = sysconf(name);
    if (val < 0) {
        if (errno == 0) printf("  %-18s = (indeterminate)\\n", label);
        else printf("  %-18s = ERROR: %s\\n", label, strerror(errno));
    } else {
        printf("  %-18s = %ld\\n", label, val);
    }
}

static void print_pathconf(const char *label, const char *path, int name) {
    errno = 0;
    long val = pathconf(path, name);
    if (val < 0) {
        if (errno == 0) printf("  %-18s = (indeterminate on %s)\\n", label, path);
        else printf("  %-18s = ERROR: %s\\n", label, strerror(errno));
    } else {
        printf("  %-18s = %ld (on %s)\\n", label, val, path);
    }
}

int main(int argc, char *argv[]) {
    const char *prog = (argc > 0 && argv[0]) ? argv[0] : "limits_demo";
    printf("=== %s: POSIX.1-2008 Runtime Limits ===\\n", prog);

    print_sysconf("_SC_VERSION", _SC_VERSION);
    print_sysconf("_SC_PAGESIZE", _SC_PAGESIZE);
    print_sysconf("_SC_CLK_TCK", _SC_CLK_TCK);
    print_sysconf("_SC_OPEN_MAX", _SC_OPEN_MAX);
    print_sysconf("_SC_SYMLOOP_MAX", _SC_SYMLOOP_MAX);

    print_pathconf("_PC_NAME_MAX", "/", _PC_NAME_MAX);
    print_pathconf("_PC_PATH_MAX", "/", _PC_PATH_MAX);
    print_pathconf("_PC_PIPE_BUF", "/tmp", _PC_PIPE_BUF);

    // APUE Fig 1.8: always prefix pipeline errors with argv[0]
    errno = ENOENT;
    perror(prog);
    return 0;
}`,
        note: t(
          "`#define _POSIX_C_SOURCE 200809L` অবশ্যই **সকল `#include`-এর আগে** থাকতে হবে (অথবা `-D_POSIX_C_SOURCE=200809L`)। আর Linux-এ `SYMLOOP_MAX` অনেক সময় indeterminate দেখালেও কার্নেল ভেতরে `40` সীমা ধরে রাখে (APUE §2.5.4 নোট!)।",
          "Place `#define _POSIX_C_SOURCE 200809L` *before* every `#include` (or pass `-D_POSIX_C_SOURCE=200809L`). Also remember APUE §2.5.4's caveat: Linux may report `SYMLOOP_MAX` indeterminate while hard-coding 40 in `fs/namei.c`!",
        ),
        runCmd: "gcc -Wall -Wextra -std=c17 limits_demo.c -o limits_demo && ./limits_demo",
      },
      rust: rustStub("UNIX standards, limits and errno"),
      csharp: csharpStub("UNIX standards, limits and errno"),
    },
    keyTakeaways: [
      {
        title: t("প্রথম লাইনেই Feature Test Macro", "Feature Test Macros Go First"),
        detail: t(
          "`#define _POSIX_C_SOURCE 200809L` বা `#define _XOPEN_SOURCE 700` সব `#include`-এর আগে দাও যাতে পোর্টেবল POSIX/SUSv4 API খোলে।",
          "Declare `_POSIX_C_SOURCE 200809L` or `_XOPEN_SOURCE 700` before including any system header.",
        ),
      },
      {
        title: t("`errno` থ্রেড-লোকাল ও স্টিকি", "`errno` Is Thread-Local and Sticky"),
        detail: t(
          "সফল কল `errno` মুছে দেয় না! ফেল করলেই কেবল `errno` পড়ো; আর `sysconf`/`pathconf`-এর আগে `errno = 0;` দাও।",
          "Successful calls leave `errno` untouched; reset `errno = 0` explicitly only before indeterminate-returning APIs.",
        ),
      },
      {
        title: t("`OPEN_MAX` থেকে সরাসরি ক্লোজ-লুপ চালানো বিপজ্জনক", "Beware `RLIM_INFINITY` / `LONG_MAX` Limits"),
        detail: t(
          "উচ্চ `ulimit -n` বা `RLIM_INFINITY` থাকলে `sysconf(_SC_OPEN_MAX)` কোটি কোটি সংখ্যা দিতে পারে — `getrlimit()` বা Linux `/proc/self/fd` (বা `close_range`) ব্যবহার করো!",
          "Unlimited `OPEN_MAX` can return `LONG_MAX`, stalling close loops over 2 billion iterations; prefer `getrlimit` or `close_range` / `/proc/self/fd`.",
        ),
      },
      {
        title: t("Nonfatal এররে রিট্রাই করো, Fatal-এ `argv[0]` সহ বেরোও", "Classify Fatal vs Nonfatal Errors"),
        detail: t(
          "`EAGAIN`/`EINTR`/`ENOBUFS` সাময়িক; রিট্রাই/backoff করো। মারাত্মক এররে `perror(argv[0])` দিয়ে পাইপলাইনের উৎস জানাও।",
          "Retry transient errors with backoff; log `argv[0]` + `strerror(errno)` when aborting.",
        ),
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "apue-l1-q1",
        question: t(
          "একটি প্রোগ্রামে `errno = 0; long lim = pathconf(\"/\", _PC_PATH_MAX);` চালানোর পর `lim == -1` এবং **`errno == 0`** এল। এর সঠিক অর্থ কী (APUE §2.5.4)?",
          "After `errno = 0; long lim = pathconf(\"/\", _PC_PATH_MAX);`, you get `lim == -1` and **`errno == 0`**. What does that mean (APUE §2.5.4)?",
        ),
        options: [
          t("সীমাটি **indeterminate** (অনির্ধারিত) — কোনো এরর ঘটেনি!", "The limit is **indeterminate** — no error occurred!"),
          t("পাথটি মোটেও বিদ্যমান নেই (`ENOENT`)", "The path does not exist"),
          t("পারমিশন নেই (`EACCES`)", "Permission denied"),
          t("ফাইলটির দৈর্ঘ্য ০ বাইট", "The filesystem is empty"),
        ],
        correctIndex: 0,
        explanation: t("APUE §2.5.4: `EINVAL` মানে অ-সমর্থিত ধ্রুবক; কিন্তু `errno == 0` মানেই সীমাটি অনির্ধারিত (ডায়নামিক `realloc` লুপ ব্যবহার করো!)।", "Only `errno != 0` signals failure; `errno == 0` with `-1` specifically denotes an indeterminate runtime limit."),
      },
      {
        id: "apue-l1-q2",
        question: t(
          "নিচের কোন স্টেটমেন্টটি `#define _POSIX_C_SOURCE 200809L` বসানোর **একমাত্র সঠিক নিয়ম** (APUE §2.7)?",
          "Where must `#define _POSIX_C_SOURCE 200809L` appear to work reliably across POSIX headers (APUE §2.7)?",
        ),
        options: [
          t("`main()` ফাংশনের একদম শেষে", "At the end of `main()`"),
          t("`<unistd.h>`-এর পরে, `<stdio.h>`-এর আগে", "After `<unistd.h>` but before `<stdio.h>`"),
          t("**সকল `#include` লাইনের আগে** (অথবা কম্পাইলার কমান্ডে `-D_POSIX_C_SOURCE=200809L`)", "**Before ALL `#include` directives** (or via `-D_POSIX_C_SOURCE=200809L` on the compiler command line)"),
          t("কেবল লিংকার ফ্ল্যাগে (`-lposix`)", "Only as a linker flag"),
        ],
        correctIndex: 2,
        explanation: t("হেডার ফাইলগুলো ইনক্লুড হওয়ার সময়েই ফিচার টেস্ট ম্যাক্রো পরীক্ষা করে; পরে ডিফাইন করলে কোনো কাজেই আসে না!", "Headers evaluate feature test macros during preprocessing, so they must precede the very first `#include`."),
      },
      {
        id: "apue-l1-q3",
        question: t(
          "আধুনিক মাল্টিথ্রেডেড Linux-এ একটি থ্রেড `open()` ফেইল করে `errno = ENOENT` পেলে অন্য থ্রেডের `errno` কি বদলে যাবে (APUE §1.7)?",
          "In multithreaded Linux (APUE §1.7), if Thread A fails `open()` setting `errno = ENOENT`, does Thread B's `errno` get overwritten?",
        ),
        options: [
          t("হ্যাঁ, কারণ `errno` একটি শেয়ার্ড গ্লোবাল ভ্যারিয়েবল", "Yes, `errno` is always a single process-wide global"),
          t("না, কারণ POSIX/Linux-এ `errno` প্রতিটি থ্রেডের জন্য নিজস্ব (**thread-local**, যেমন `(*__errno_location())`)", "No — `errno` is **thread-local** (`*__errno_location()` on Linux), isolated per thread"),
          t("শুধু `pthread_mutex_lock` না দিলে বদলায়", "Only unless guarded by a mutex"),
          t("কেবল সিগন্যাল হ্যান্ডলারে বদলায়", "Only inside `main()`"),
        ],
        correctIndex: 1,
        explanation: t("APUE §1.7 (পৃ. ১৪–১৫): থ্রেড-সেফটির জন্য Linux `errno`-কে `(*__errno_location())` ম্যাক্রো হিসেবে প্রতি থ্রেডে আলাদা রাখে (তবু সিগন্যাল হ্যান্ডলারে `errno` সেভ-রিস্টোর করা জরুরি!)।", "POSIX guarantees per-thread `errno` isolation, preventing cross-thread clobbering."),
      },
      {
        id: "apue-l1-q4",
        question: t(
          "APUE §1.7 অনুযায়ী নিচের কোন এরর গ্রুপটি **nonfatal** (অর্থাৎ সাথে সাথে ক্র্যাশ না করে রিট্রাই/backoff করা যুক্তিযুক্ত)?",
          "Which group represents **nonfatal** transient errors suitable for retry or backoff (APUE §1.7)?",
        ),
        options: [
          t("`SIGSEGV`, `SIGILL`, `SIGBUS`", "`SIGSEGV`, `SIGILL`, `SIGBUS`"),
          t("`EACCES`, `ENOENT`, `EISDIR`", "`EACCES`, `ENOENT`, `EISDIR`"),
          t("`EBADF`, `EINVAL`, `EFAULT`", "`EBADF`, `EINVAL`, `EFAULT`"),
          t("`EAGAIN`, `EINTR`, `ENOBUFS`, `EBUSY`", "`EAGAIN`, `EINTR`, `ENOBUFS`, `EBUSY`"),
        ],
        correctIndex: 3,
        explanation: t("রিসোর্স সংকট বা সিগন্যাল ইন্টারাপ্ট (`EAGAIN`, `EINTR`, `ENOBUFS`, `EBUSY`) সাময়িক — একটু দেরি করে বা লুপে রিট্রাই করলে অ্যাপ স্থিতিশীল থাকে!", "Resource shortages and signal interruptions are transient, unlike invalid arguments or bad descriptors."),
      },
    ],
    furtherReading: [
      {
        title: "Advanced Programming in the UNIX Environment, 3e (APUE)",
        author: "W. Richard Stevens & Stephen A. Rago",
        section: t(
          "Ch 1 §1.7 Error Handling (বই পৃ. ১৪–১৬; PDF পৃ. ৪৮–৫০), Ch 2 §2.5.4–2.5.5 Limits ও §2.7 Feature Test Macros (বই পৃ. ৪২–৫৩, ৫৭–৫৮; PDF পৃ. ৭৬–৮৭, ৯১–৯২)",
          "Ch 1 §1.7 Error Handling (book pp. 14–16; PDF pp. 48–50) & Ch 2 §2.5.4–2.5.5 Limits, §2.7 Feature Test Macros (book pp. 42–53, 57–58; PDF pp. 76–87, 91–92)",
        ),
      },
      {
        title: "POSIX.1-2008 / Open Group Base Specifications Issue 7",
        author: "IEEE & The Open Group",
        section: t("`sysconf`, `pathconf`, `errno` ও Feature Test Macros স্পেসিফিকেশন", "`sysconf`, `pathconf`, `errno`, and Feature Test Macros specification"),
        isFree: true,
        url: "https://pubs.opengroup.org/onlinepubs/9699919799/",
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে: ৫টি পোর্টেবিলিটি শব্দ", "Before You Start: 5 Portability Terms"),
        intro: t("একাধিক UNIX সিস্টেমে চলা C কোড লিখতে এই পাঁচটি শব্দ অমূল্য।", "Five foundations for writing portable POSIX systems code."),
        terms: [
          { term: "_POSIX_C_SOURCE", meaning: t("`200809L` দিলে POSIX.1-2008 স্ট্যান্ডার্ড API চালু হয় এবং অ-স্ট্যান্ডার্ড এক্সটেনশন লুকানো থাকে।", "Feature test macro exposing standardized POSIX APIs cleanly.") },
          { term: "_XOPEN_SOURCE 700", meaning: t("SUSv4 + XSI এক্সটেনশন (যেমন `getrlimit`, `mkstemp`, `syslog`) চালু করে।", "Enables Single UNIX Specification v4 / XSI interfaces alongside POSIX.1-2008.") },
          { term: "errno", meaning: t("থ্রেড-লোকাল পূর্ণসংখ্যা যা ব্যর্থ লাইব্রেরি/সিস্টেম কলের কারণ জানায় (সফল কল কখনো `0` করে না!)।", "Thread-local error code set on failure; never reset to `0` by successful calls.") },
          { term: "Indeterminate Limit", meaning: t("`sysconf`/`pathconf` `-1` দেয় এবং `errno == 0` থাকে — মানটি নির্ধারিত নয়।", "Returned as `-1` with unchanged `errno` when a runtime limit has no fixed cap.") },
          { term: "Primitive `_t` types", meaning: t("`pid_t`, `off_t`, `size_t`, `ssize_t` — ৩২/৬৪-বিট ও OS ভেদে পোর্টেবল রাখার জন্য।", "Implementation-defined typedefs keeping code portable across architectures.") },
        ],
      },
      naiveExample: {
        heading: t("নাইভ কোড: `sysconf(_SC_OPEN_MAX)` দিয়ে কোটি কোটি fd বন্ধ!", "Naive Code: Closing Up to `OPEN_MAX` (or `EBADF` Stop!)"),
        intro: t("APUE §2.5.5-এর ক্লাসিক দুটি ভুল — একটি `EBADF`-এ থেমে যায়, অন্যটি `LONG_MAX` হলে ২ বিলিয়ন বার `close()` ডাকে!", "Two classic daemon fd-closing bugs highlighted directly in APUE §2.5.5:"),
        lang: "c",
        code: `/* Bug A: stops at first closed slot — fd 10 leaks! */
for (int fd = 3; close(fd) == 0; fd++) { }

/* Bug B: if ulimit -n is huge/unlimited, hangs for seconds! */
for (long fd = 3; fd < sysconf(_SC_OPEN_MAX); fd++) close((int)fd);`,
        output: `Bug A: fd 9 closed? No -> loop stops! fd 10 remains leaked!
Bug B: 2,147,483,644 wasted close() syscalls!`,
        whyItFailed: [
          t("`close()` খোলা না থাকা fd-তে `EBADF` দেয়, তাই মাঝে ১টি গ্যাপ থাকলেই লুপ থেমে পরের fd গুলো লিক হয়ে যায়!", "A closed gap returns `EBADF`, aborting Bug A early and leaking higher fds."),
          t("`RLIM_INFINITY` থাকলে `sysconf(_SC_OPEN_MAX)` `LONG_MAX` ফিরিয়ে দিতে পারে (APUE §2.5.5 পৃ. ৫৩)!", "With unlimited `nofile`, `sysconf` can return huge bounds or `-1` (running 0 times!)."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: `errno` সেভ না করে লগ করা যাবে না!", "Step 1: Never Clobber `errno` Before Logging"),
          explain: t("এরর হওয়ার পর `printf()` বা `malloc()` কল করলে ভেতরে `errno` বদলে যেতে পারে — তাই আগেই সেভ করে নাও!", "Any library call between failure and `strerror()` may overwrite `errno`!"),
          lang: "c",
          code: `int fd = open("/no/such", O_RDONLY);
if (fd < 0) {
    int saved = errno; // save immediately!
    fprintf(stderr, "debug: open failed\\n");
    fprintf(stderr, "%s: %s\\n", argv[0], strerror(saved));
}`,
          output: `./prog: No such file or directory`,
          breakdown: [
            t("বিশেষ করে **signal handler**-এ ঢোকার সময় `int saved = errno;` এবং বেরোনোর সময় `errno = saved;` বাধ্যতামূলক!", "Signal handlers MUST save and restore `errno` around their body!"),
          ],
        },
        {
          stepTitle: t("ধাপ ২: `path_alloc` ধারণা (APUE Fig 2.16)", "Step 2: Safe Dynamic Path Handling"),
          explain: t("ফিক্সড `char path[256]` ব্যবহার না করে `PATH_MAX` → `pathconf(\"/\", _PC_PATH_MAX)` → `realloc` ফলব্যাক করো।", "Query `pathconf` safely with fallback, or better yet grow dynamically on `ERANGE`."),
          lang: "c",
          code: `size_t sz = 256;
char *buf = malloc(sz);
while (buf && !getcwd(buf, sz)) {
    if (errno != ERANGE) { free(buf); buf = NULL; break; }
    sz *= 2; // cleanly doubles until absolute path fits!
    char *nb = realloc(buf, sz);
    if (!nb) { free(buf); buf = NULL; break; }
    buf = nb;
}`,
          output: `Handles arbitrarily deep directory trees cleanly with zero magic cap!`,
          breakdown: [
            t("APUE §2.5.5 নিজেই `getcwd()`-এ `ERANGE` পেলে `realloc()` করে বড় বাফার নেওয়ার পরামর্শ দেয়!", "Dynamic retry on `ERANGE` beats guessing `PATH_MAX` across filesystems."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: `OPEN_MAX` vs `getrlimit()`", "Step 3: Detecting `RLIM_INFINITY` Safely"),
          explain: t("POSIX XSI `getrlimit(RLIMIT_NOFILE, &rl)` দিয়ে সহজেই জানা যায় সীমাটা সত্যিই নির্দিষ্ট নাকি `RLIM_INFINITY`!", "Use `getrlimit` to detect `RLIM_INFINITY` before iterating."),
          lang: "c",
          code: `struct rlimit rl;
if (getrlimit(RLIMIT_NOFILE, &rl) == 0) {
    printf("soft=%llu hard=%llu (inf=%d)\\n",
           (unsigned long long)rl.rlim_cur,
           (unsigned long long)rl.rlim_max,
           rl.rlim_max == RLIM_INFINITY);
}`,
          output: `soft=1024 hard=1048576 (inf=0)`,
          breakdown: [
            t("আধুনিক Linux (5.9+)-এ সব fd বন্ধ করতে সরাসরি `close_range(3, ~0U, 0)` (বা `/proc/self/fd` স্ক্যান) সবচেয়ে দ্রুত ও নিরাপদ!", "Modern Linux `close_range()` closes thousands of fds in O(open fds) without scanning empty slots!"),
          ],
        },
        {
          stepTitle: t("ধাপ ৪: `O_CLOEXEC` + `perror(argv[0])`", "Step 4: Clean Pipeline Diagnostics"),
          explain: t("`prog1 | prog2 | prog3` পাইপলাইনে `stderr`-এ `argv[0]` না দিলে কোন প্রোগ্রামটি ব্যর্থ হলো বোঝা দায়!", "Follow APUE Fig 1.8 and prefix every error line with `argv[0]`."),
          lang: "c",
          code: `/* prog2: */
perror(argv[0]); // prints: "prog2: Permission denied"`,
          output: `prog2: Permission denied`,
          breakdown: [
            t("আর মনে রেখো, `strerror()` কিছু পুরোনো সিস্টেমে থ্রেড-সেফ নয় — মাল্টিথ্রেডে `strerror_r()` ব্যবহার করো!", "Prefer `strerror_r()` over `strerror()` in multithreaded code."),
          ],
        },
      ],
      symbolWarning: {
        title: t("স্ট্যান্ডার্ড ও `errno` ফাঁদ", "Standards & `errno` Traps"),
        items: [
          { symbol: "_SC_* vs _PC_*", context: t("`sysconf` বনাম `pathconf`", "Limit constants"), meaning: t("`_SC_*` পুরো সিস্টেমের জন্য; `_PC_*` নির্দিষ্ট ফাইল/ডিরেক্টরির ফাইল সিস্টেমের জন্য!", "`_SC_*` goes to `sysconf`; `_PC_*` goes to `pathconf`/`fpathconf`.") },
          { symbol: "errno == 0 check", context: t("`sysconf` / `fwide`", "Indeterminate APIs"), meaning: t("এই বিরল API-গুলোতেই কেবল কলের আগে `errno = 0;` দেওয়া আবশ্যক!", "Clear `errno` immediately before calling APIs that overload `-1` or `0`.") },
          { symbol: "strerror vs strerror_r", context: t("মাল্টিথ্রেডেড এরর লগ", "Thread safety"), meaning: t("`strerror()` শেয়ার্ড স্ট্যাটিক বাফার ফেরত দিতে পারে; থ্রেডে `strerror_r()` নিরাপদ!", "Use `strerror_r()` when multiple threads format errors concurrently.") },
        ],
      },
      expressionInspector: [
        { expr: "(*__errno_location())", type: "int (lvalue)", value: "per-thread errno", explanation: t("Linux glibc-তে `errno`-র আসল থ্রেড-লোকাল সংজ্ঞা (APUE পৃ. ১৫)।", "Why `errno` is safe across threads on Linux.") },
        { expr: "pathconf(\"/\", _PC_PATH_MAX)", type: "long", value: "rel path max or -1", explanation: t("রুট সাপেক্ষে আপেক্ষিক পাথের সীমা; `+1` যোগ করে `\\0` বা `/` হিসাব করো।", "Relative path max; add 1 for terminating NUL/leading slash safety.") },
        { expr: "_SC_VERSION == 200809L", type: "bool", value: "POSIX.1-2008", explanation: t("SUSv4 / POSIX.1-2008 সমর্থনের প্রমাণ।", "Confirms POSIX.1-2008 / SUSv4 compliance.") },
      ],
      traps: [
        {
          title: t("সফল কলের পর `if (errno != 0)` চেক করা!", "Checking `errno` Without Checking the Return Value First"),
          severity: "crash",
          lang: "c",
          incorrectCode: `int fd = open("ok.txt", O_RDONLY);
if (errno != 0) { perror("open failed?!"); return 1; }`,
          errorOutput: `open failed?!: File exists   // stale errno from 50 lines earlier!`,
          correctCode: `int fd = open("ok.txt", O_RDONLY);
if (fd < 0) { perror(argv[0]); return 1; }`,
          explanation: t("APUE §1.7 নিয়ম ১: সফল ফাংশন `errno` মুছে দেয় না — আগের কোনো কলের পুরোনো এরর রয়ে যেতে পারে!", "Never inspect `errno` unless the function's return value explicitly reports failure."),
        },
        {
          title: t("`gcc -std=c17` দিয়ে `_POSIX_C_SOURCE` ভুলে যাওয়া", "Missing Feature Test Macro Under `-std=c17`"),
          severity: "compile-error",
          lang: "c",
          incorrectCode: `#include <unistd.h>
#include <stdio.h>
/* compiled with gcc -std=c17 -> fdopen / getline missing! */`,
          errorOutput: `error: implicit declaration of function 'fdopen' [-Wimplicit-function-declaration]`,
          correctCode: `#define _POSIX_C_SOURCE 200809L
#include <stdio.h>
#include <unistd.h>`,
          explanation: t("কঠোর `-std=c17` ISO C-এর বাইরের সব POSIX ফাংশন লুকিয়ে রাখে; `#define _POSIX_C_SOURCE 200809L` দিয়ে ফিরিয়ে আনো।", "Strict `-std=c17` hides POSIX symbols unless opted in above all includes."),
        },
        {
          title: t("`#define _POSIX_C_SOURCE` ইনক্লুডের নিচে লেখা", "Defining `_POSIX_C_SOURCE` After `#include`"),
          severity: "compile-error",
          lang: "c",
          incorrectCode: `#include <stdio.h>
#define _POSIX_C_SOURCE 200809L // TOO LATE!`,
          errorOutput: `warning/error: POSIX declarations already suppressed by <features.h>`,
          correctCode: `#define _POSIX_C_SOURCE 200809L
#include <stdio.h>`,
          explanation: t("প্রথম হেডারটি ইনক্লুড হলেই ভেতরের `<features.h>` ম্যাক্রোটি মূল্যায়ন করে ফেলে — পরে ডিফাইন করে লাভ নেই!", "Feature test macros only take effect before the first system header."),
        },
      ],
      advancedDive: {
        heading: t("গভীরে: POSIX বনাম ISO C `clock()`, Linux `SYMLOOP_MAX` ও `close_range()`", "Deep Dive: Standard Divergence & Real Kernel Quirks"),
        intro: t("কাগজের স্ট্যান্ডার্ড ও আসল Linux কার্নেলের মাঝে ছোট কিন্তু গুরুত্বপূর্ণ কিছু ফাঁক থাকে!", "Even POSIX-compliant systems have subtle gaps you should know:"),
        blocks: [
          {
            title: t("Linux `SYMLOOP_MAX` রিপোর্টিং গ্যাপ (APUE পৃ. ৪৮)", "When `sysconf` Says Unlimited, Kernel May Still Cap"),
            body: t("APUE §2.5.4 সরাসরি উদাহরণ দিয়েছে: Linux-এ `SYMLOOP_MAX` অনেক সময় indeterminate দেখায়, অথচ কার্নেলের `fs/namei.c` ভেতরে **৪০টি** পরপর সিমলিংক সীমা বসানো আছে! একইভাবে glibc-এর `pathconf()` কিছু অজানা ফাইল সিস্টেমে অনুমাননির্ভর সংখ্যা ফিরিয়ে দেয়।", "Even runtime queries can approximate — verify security/fs-critical limits against actual kernel behavior and handle `ELOOP`/`ENAMETOOLONG` gracefully."),
          },
          {
            title: t("মডার্ন `strerror_r` (XSI vs GNU) ফাঁদ", "The `strerror_r` Return-Type Split on Linux"),
            body: t("`_POSIX_C_SOURCE 200809L` দিলে `strerror_r` `int` ফেরত দেয় (XSI সংস্করণ), কিন্তু `_GNU_SOURCE` চালু থাকলে `char *` ফেরত দেয় (GNU সংস্করণ)! তাই সবসময় স্পষ্ট ফিচার টেস্ট ম্যাক্রো সেট রাখা জরুরি।", "Linux glibc switches `strerror_r`'s signature depending on `_GNU_SOURCE` vs `_POSIX_C_SOURCE`!"),
          },
        ],
        checklist: [
          t("আমি প্রতিটি POSIX C ফাইলের প্রথম লাইনে `_POSIX_C_SOURCE 200809L` বা `_XOPEN_SOURCE 700` রাখি।", "I define feature test macros before the first `#include`."),
          t("আমি কেবল রিটার্ন ভ্যালু ব্যর্থ হলে তবেই `errno` পড়ি।", "I inspect `errno` only after checking the return value."),
          t("`sysconf`/`pathconf`-এর আগে আমি `errno = 0;` বসাই।", "I zero `errno` immediately before `sysconf`/`pathconf`."),
          t("পাইপলাইন ফ্রেন্ডলি এরর লগে আমি `argv[0]` প্রিফিক্স রাখি।", "I prefix error messages with `argv[0]`."),
        ],
      },
      practicePrompt: {
        title: t("অনুশীলনী: নিরাপদ `safe_path_dup` ও লিমিট রিপোর্টার", "Exercise: Write a Robust `errno`-Safe Limit Checker"),
        prompt: t(
          "একটি ছোট C17 ফাংশন `long query_limit(int sc_name, long fallback)` লেখো যা `errno = 0` সেট করে `sysconf(sc_name)` ডাকে: বৈধ মান পেলে সেটি ফেরত দেয়, indeterminate হলে (`-1 && errno == 0`) `fallback` দেয়, আর সত্যিকারের এররে (`errno != 0`) `perror` দেখিয়ে `-1` ফেরত দেয়।",
          "Write `long query_limit(int sc_name, long fallback)` calling `sysconf(sc_name)` with `errno = 0`, returning `fallback` on indeterminate values and logging + returning `-1` on genuine errors.",
        ),
        hint: t("মনে রেখো: `int saved = errno;` করে `perror` ডাকার আগে আসল এরর কোডটা ধরে রাখো!", "Save `errno` cleanly and test both `_SC_OPEN_MAX` and an invalid constant like `-999`."),
        lang: "c",
        sampleSolution: `long query_limit(int sc_name, long fallback) {
    errno = 0;
    long v = sysconf(sc_name);
    if (v >= 0) return v;
    if (errno == 0) return fallback; // indeterminate -> safe fallback
    int saved = errno;
    fprintf(stderr, "sysconf(%d) failed: %s\\n", sc_name, strerror(saved));
    errno = saved;
    return -1;
}`,
      },
      extraQuiz: [
        {
          id: "apue-l1-q5",
          question: t(
            "কোনো প্রোগ্রাম `open()` ফেইল হওয়ার পর `fprintf(stderr, \"fail\\n\");` চালিয়ে তারপর `strerror(errno)` কল করল। এখানে কী সূক্ষ্ম বাগ হতে পারে?",
            "What subtle bug happens if you call `fprintf(stderr, ...)` *before* reading `strerror(errno)`?",
          ),
          options: [
            t("`fprintf()` ভেতরে `errno`-কে বদলে ফেলতে পারে — তাই `strerror()` ভুল এরর মেসেজ ছাপতে পারে!", "`fprintf()` may overwrite `errno` internally before `strerror()` reads it!"),
            t("`fprintf()` সব ফাইল বন্ধ করে দেয়", "`fprintf()` closes all open files"),
            t("কম্পাইলার এরর দেবে", "Compile-time error"),
            t("কোনো ঝুঁকিই নেই", "Zero risk"),
          ],
          correctIndex: 0,
          explanation: t("এরর হওয়ার সাথে সাথেই `int saved = errno;` কপি করে রাখাই অভিজ্ঞ সিস্টেম প্রোগ্রামারের অভ্যাস!", "Always snapshot `errno` immediately after the failing call."),
        },
        {
          id: "apue-l1-q6",
          question: t(
            "APUE Fig 1.8 অনুযায়ী `prog1 | prog2 | prog3` পাইপলাইনে `perror()`-তে `argv[0]` পাস করার ব্যবহারিক লাভ কী?",
            "Why does APUE Fig 1.8 recommend passing `argv[0]` to `perror(argv[0])`?",
          ),
          options: [
            t("এতে প্রোগ্রাম দ্রুত এক্সিট করে", "Makes exit faster"),
            t("একাধিক প্রোগ্রামের পাইপলাইনে কোন প্রোগ্রামটি ত্রুটি ঘটিয়েছে তা stderr মেসেজ দেখেই সাথে সাথে চেনা যায়!", "In a multi-command pipeline, stderr immediately identifies which stage failed!"),
            t("এতে `errno` শূন্য হয়ে যায়", "Resets `errno`"),
            t("এটি ফাইল তৈরি করে", "Creates a log file"),
          ],
          correctIndex: 1,
          explanation: t("সবকটি কমান্ড একই `stderr` শেয়ার করে বলে প্রোগ্রামের নাম প্রিফিক্স করা না থাকলে ডিবাগ করা অসম্ভব হয়ে পড়ে।", "Shared `stderr` across pipelines demands program-name attribution."),
        },
      ],
      nextBridge: {
        text: t(
          "স্ট্যান্ডার্ড ও `errno` পাকা হলে এবার চলো ডিরেক্টরি আর ফাইলের ভেতরের গোপন মেটাডেটা পড়ি — **`stat`/`lstat`/`fstatat`, SUID/SGID, Sticky Bit, Sparse Files ও `readlink`**!",
          "Next, inspect UNIX file metadata directly: **`stat`/`lstat`/`fstatat`, SUID/SGID, the Sticky Bit, sparse holes, `rename`, and `opendir`/`readdir`**!",
        ),
        nextSlug: "apue-files-dirs-stat-permissions",
        nextTitle: t("Files, `stat` ও Permissions", "Files, `stat` & Permissions"),
      },
    },
  },

  // =========================================================================
  // LESSON 352: apue-files-dirs-stat-permissions
  // =========================================================================
  {
    slug: "apue-files-dirs-stat-permissions",
    stageId: 1,
    order: 352,
    cCurriculumTier: 3,
    codeMode: "c-only",
    title: t(
      "Files & Directories (APUE Ch 4): `stat`/`lstat`/`fstatat`, SUID/SGID, Sticky Bit ও `readdir`",
      "Files & Directories (APUE Ch 4): `stat`/`lstat`/`fstatat`, SUID/SGID, Sticky Bit & `readdir`",
    ),
    shortTitle: t("APUE `stat` ও Permissions", "APUE `stat` & Permissions"),
    summary: t(
      "`stat`/`fstat`/`fstatat`/`lstat` দিয়ে ৭টি UNIX ফাইল টাইপ চেনা; real বনাম effective বনাম saved ID এবং কার্নেলের ৪-ধাপের পারমিশন চেক; `access()` ও TOCTOU সতর্কতা; `umask` ও `chmod` (non-root লেখায় SUID মুছে যাওয়া!); `/tmp`-এর **Sticky Bit (`S_ISVTX`)**; sparse file holes (`st_size` vs `st_blocks`); `open(O_CREAT|O_EXCL)` symlink সুরক্ষা; `readlink` (no NUL!), `st_atim`/`st_mtim`/`st_ctim` ও `opendir`/`readdir`।",
      "Inspect all 7 UNIX file types via `stat`/`lstat`/`fstatat`; real/effective/saved IDs and the 4-step kernel permission check; `access()` vs `open()`; `umask` & SUID clearing on write; `/tmp`'s **Sticky Bit (`S_ISVTX`)**; sparse file holes (`st_size` vs `st_blocks`); symlink loops & `O_CREAT|O_EXCL` defense; non-NUL `readlink()`, nanosecond `atim`/`mtim`/`ctim`, and `opendir`/`readdir`.",
    ),
    readMinutes: 25,
    difficulty: "Intermediate",
    prerequisites: ["apue-standards-limits-errno", "ostep-files-dirs-api"],
    whyItMatters: t(
      "কেন `/usr/bin/passwd` সাধারণ ইউজারের হাতে থেকেও `/etc/shadow` আপডেট করতে পারে? কেন `/tmp`-এ অন্যের ফাইল কেউ ডিলিট করতে পারে না? কেন একটা ৮ MB কোর-ডাম্প ডিস্কে মাত্র ১৩৯ KB জায়গা নেয়? আর কেন `stat()` দিয়ে ফাইল স্ক্যান করলে সিমলিংক লুপে (`ELOOP`) ফেঁসে যাবে? — এগুলো না জানলে সিকিউরিটি ও ব্যাকআপ টুল লেখা বিপজ্জনক!",
      "Why can `passwd` edit root-owned `/etc/shadow`, why can't you delete someone else's file in `/tmp`, why can an 8 MB file use 139 KB on disk, and how do symlinks trick privileged programs? APUE Ch 4 answers every one of those!",
    ),
    mentalModel: {
      heading: t(
        "ফাইলের নাম থাকে ডিরেক্টরিতে; তার টাইপ, মালিক ও আসল ক্ষমতা থাকে ইনোডের `st_mode`-এ!",
        "Directories Hold Names; the Inode's `st_mode` Holds File Type, Identity, and Power!",
      ),
      paragraphs: [
        t(
          "**`stat` বনাম `lstat` (APUE §4.2–4.3):** UNIX-এ ৭ রকম ফাইল আছে — regular (`S_ISREG`), directory (`S_ISDIR`), char/block device (`S_ISCHR`/`S_ISBLK`), FIFO (`S_ISFIFO`), symlink (`S_ISLNK`), ও socket (`S_ISSOCK`)। **`stat()`** সিমলিংক ফলো করে লক্ষ্যে পৌঁছায় — তাই `stat()` দিলে তুমি কখনোই `S_ISLNK` দেখতে পাবে না! লিংকটাকেই চিনতে **`lstat()`** (বা `fstatat` + `AT_SYMLINK_NOFOLLOW`) লাগে।",
          "**`stat` vs `lstat` (APUE §4.2–4.3):** `stat()` transparently dereferences symlinks, so `S_ISLNK()` is always false! Use `lstat()` (or `fstatat()` with `AT_SYMLINK_NOFOLLOW`) to inspect the link itself.",
        ),
        t(
          "**৪-ধাপের পারমিশন চেক (APUE §4.5 — গুরুত্বপূর্ণ ফাঁদ!):** কার্নেল *ক্রম মেনে* পরীক্ষা করে: **(১)** `euid == 0` (`root`) হলে পাস; **(২)** `euid == st_uid` হলে **শুধুই user (`rwx`) বিট** দেখে (ফেল করলে group/other দেখেই না!); **(৩)** `egid`/supplementary group মিললে **শুধুই group বিট** দেখে; **(৪)** নতুবা other বিট। আর ডিরেক্টরিতে **`r`** মানে তালিকা পড়া (`ls`), কিন্তু **`x` (search bit)** মানে তার ভেতর দিয়ে পাথ খুঁজে যাওয়া (`open(\"/a/b\")`)! ফাইল মুছতে ফাইলটার নিজের `w` লাগে না, লাগে **প্যারেন্ট ডিরেক্টরির `w+x`**!",
          "**4-Step Permission Check (APUE §4.5):** Checked in strict order: (1) `euid == 0` wins; (2) owner matches → check **only** user bits (never falls through to group/other!); (3) group/supplementary matches → check **only** group bits; (4) else other bits. On directories, `r` lists names while `x` lets you traverse! Deleting a file needs `w+x` on its *parent directory*, NOT write permission on the file itself.",
        ),
        t(
          "**SUID, SGID ও Sticky Bit (APUE §4.4, §4.10):** `passwd` প্রোগ্রামে `S_ISUID` বিট চালু থাকায় চলার সময় তার **effective UID** হয়ে যায় `root` (যখন real UID থাকো তুমি!) — আর `access()` পরীক্ষা করে **real UID** দিয়ে (`open()` করে **effective UID** দিয়ে!)। নিরাপত্তার জন্য নন-রুট কেউ SUID ফাইলে লিখলে Linux স্বয়ংক্রিয়ভাবে SUID/SGID বিট মুছে দেয়! আর `/tmp`-এর মতো সবার লেখা-যোগ্য ডিরেক্টরিতে **Sticky Bit (`S_ISVTX`)** থাকায় কেবল ফাইলের মালিক, ডিরেক্টরির মালিক, বা `root` ফাইলটি মুছতে/রিনেম করতে পারে।",
          "**SUID, SGID & Sticky Bit:** SUID elevates **effective UID** to the file owner (`passwd`!), while `access()` checks **real UID** (APUE §4.7). Modern OSes clear SUID/SGID whenever a non-root process modifies the file. On `/tmp`, the **Sticky Bit (`S_ISVTX`)** restricts deletion/rename to the file owner, directory owner, or `root`.",
        ),
        t(
          "**Sparse Holes, Symlink Security ও ৩টি টাইমস্ট্যাম্প:** ফাইলের শেষের পর `lseek()` করে লিখলে তৈরি হয় **hole** — APUE §4.12-এর ৮,৪৮৩,২৪৮ বাইটের `core` ফাইলটি ডিস্কে মাত্র ২৭২টি ৫১২-বাইট ব্লক (১৩৯ KB!) নিয়েছিল (`cat` করলে শূন্যগুলো আসল ব্লক হয়ে ৮.৫ MB দখল করে!)। `open(..., O_CREAT | O_EXCL)` সিমলিংক দেখলেই `EEXIST` দিয়ে ব্যর্থ হয় (সিকিউরিটি গার্ড!)। আর `readlink()` বাফারে **`\\0` বসায় না** — নিজে বসাতে হয়! তিনটি টাইম: `st_atim` (access), `st_mtim` (data modified), `st_ctim` (inode metadata changed — যেমন `chmod` করলে শুধু `ctim` বদলায়!)।",
          "**Holes, Symlinks & Timestamps:** Seeking past EOF creates zero-filled **holes** (`st_size` ≫ `st_blocks × 512`). `open(O_CREAT|O_EXCL)` refuses symlinks (`EEXIST`) to defeat privilege attacks. `readlink()` does NOT NUL-terminate its buffer! And `st_ctim` tracks inode changes (`chmod`/`chown`) separately from content writes (`st_mtim`).",
        ),
      ],
      analogy: t(
        "একটা ডিরেক্টরি হলো অফিসের লকার রুম: `r` মানে লকারের নামের তালিকা পড়া, `x` মানে লকার রুমে ঢোকার কার্ড! আর **`S_ISVTX` (sticky bit)** মানে 'সবারই নিজের জিনিস রাখার অনুমতি আছে, কিন্তু কেবল নিজের লকারটাই খালি করতে পারবে!'",
        "A directory is a shared locker room: `r` reads the nameboard, `x` unlocks the door to reach inside, and the **sticky bit** lets everyone place a locker while only letting you remove *your own*!",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি ফাইলের মালিক `sar`, পারমিশন **`-rw-r--r--`**? না, ধরো পারমিশন **`----rwxrwx` (`0077`)** — মালিক `sar` নিজে `open(\"f\", O_RDONLY)` ডাকলে সে কি ফাইলটি পড়তে পারবে (যদিও group ও other সবার `rwx` চালু)?",
        "File `f` is owned by `sar` with permissions **`0077` (`----rwxrwx`)**. Can `sar` (NOT root) call `open(\"f\", O_RDONLY)`?",
      ),
      answer: t(
        "**না (`EACCES`)!** APUE §4.5-এর ৪-ধাপের নিয়ম: ধাপ ২-এ `euid == st_uid` মিলে যেতেই কার্নেল **শুধুই user বিট (`---`)** পরীক্ষা করে প্রত্যাখ্যান করে দেয় — কখনোই group বা other বিটের দিকে তাকায় না!",
        "**No (`EACCES`)!** In step 2, `euid == st_uid` matches, so the kernel checks *only* the user bits (`---`) and stops without checking group or other!",
      ),
    },
    visualizerId: "fs-inode-layout",
    visualizerIntro: t(
      "ডিরেক্টরি এন্ট্রি কীভাবে ইনোড নম্বরে ম্যাপ হয়, হার্ড লিংক বনাম সিমলিংক কীভাবে আলাদা আচরণ করে এবং সিমলিংক কীভাবে dangling হয় — নিচের VSFS ভিজ্যুয়ালাইজারে ক্লিক করে দেখো!",
      "Inspect how directory entries resolve to inode structs, hard links increment `nlink`, and symlinks point indirectly by pathname.",
    ),
    codeExample: {
      title: t(
        "`lstat` ফাইল-টাইপ ও পারমিশন ইন্সপেক্টর + `opendir`/`readdir` লিস্টার",
        "APUE Ch 4 `lstat()` Type/Mode Inspector + `opendir`/`readdir` Directory Walker",
      ),
      description: t(
        "একটি ডিরেক্টরির প্রতিটি এন্ট্রির ওপর `fstatat(..., AT_SYMLINK_NOFOLLOW)` চালিয়ে তার ফাইল টাইপ, অক্টাল মোড, `SUID`/`SGID`/`STICKY`, `st_size`, আসল ডিস্ক ব্লক (holes শনাক্ত!) ও সিমলিংক টার্গেট (`readlink` + manual NUL!) প্রিন্ট করে।",
        "Walks a directory with `opendir`/`readdir` and calls `fstatat(..., AT_SYMLINK_NOFOLLOW)` to print file type, mode bits, `st_size`, allocated blocks (spotting sparse files!), and safely NUL-terminated `readlinkat()` targets.",
      ),
      c: {
        code: `#define _POSIX_C_SOURCE 200809L
#include <dirent.h>
#include <errno.h>
#include <fcntl.h>
#include <stdio.h>
#include <string.h>
#include <sys/stat.h>
#include <unistd.h>

static const char *file_type(mode_t m) {
    if (S_ISREG(m))  return "reg";
    if (S_ISDIR(m))  return "dir";
    if (S_ISLNK(m))  return "lnk";
    if (S_ISFIFO(m)) return "fifo";
    if (S_ISSOCK(m)) return "sock";
    if (S_ISCHR(m))  return "chr";
    if (S_ISBLK(m))  return "blk";
    return "???";
}

int main(int argc, char *argv[]) {
    const char *dirpath = (argc > 1) ? argv[1] : ".";
    DIR *dp = opendir(dirpath);
    if (!dp) { perror(argv[0]); return 1; }
    int dfd = dirfd(dp); // anchor fstatat/readlinkat to avoid TOCTOU!

    struct dirent *ent;
    errno = 0;
    while ((ent = readdir(dp)) != NULL) {
        if (strcmp(ent->d_name, ".") == 0 || strcmp(ent->d_name, "..") == 0)
            continue;
        struct stat st;
        if (fstatat(dfd, ent->d_name, &st, AT_SYMLINK_NOFOLLOW) < 0) {
            perror(ent->d_name);
            continue;
        }
        printf("%-4s %04o %c%c%c size=%-8lld blk=%-5lld %s",
               file_type(st.st_mode),
               (unsigned)(st.st_mode & 07777),
               (st.st_mode & S_ISUID) ? 'U' : '-',
               (st.st_mode & S_ISGID) ? 'G' : '-',
               (st.st_mode & S_ISVTX) ? 'T' : '-',
               (long long)st.st_size,
               (long long)st.st_blocks,
               ent->d_name);

        if (S_ISLNK(st.st_mode)) {
            char target[256];
            ssize_t len = readlinkat(dfd, ent->d_name, target, sizeof target - 1);
            if (len >= 0) {
                target[len] = '\\0'; // CRITICAL: readlink does NOT NUL-terminate!
                printf(" -> %s", target);
            }
        }
        putchar('\\n');
        errno = 0;
    }
    if (errno != 0) perror("readdir");
    closedir(dp);
    return 0;
}`,
        note: t(
          "`dirfd(dp)` + `fstatat()` + `AT_SYMLINK_NOFOLLOW` ব্যবহার করা প্রোডাকশন সিকিউরিটির গোল্ড স্ট্যান্ডার্ড — কারণ এটি মাঝপথে ডিরেক্টরি রিনেম হওয়ার TOCTOU রেস ঠেকায় এবং `readlinkat()`-এর পর ম্যানুয়ালি `target[len] = '\\0'` বসায়!",
          "Combining `dirfd(dp)` + `fstatat(..., AT_SYMLINK_NOFOLLOW)` prevents pathname TOCTOU races and inspects symlinks without following them. Always NUL-terminate `readlinkat()` manually!",
        ),
        runCmd: "gcc -Wall -Wextra -std=c17 apue_stat.c -o apue_stat && ./apue_stat .",
      },
      rust: rustStub("APUE stat, permissions and readdir"),
      csharp: csharpStub("APUE stat, permissions and readdir"),
    },
    keyTakeaways: [
      {
        title: t("সিমলিংক চিনতে `lstat()` বা `AT_SYMLINK_NOFOLLOW`", "Use `lstat()` / `AT_SYMLINK_NOFOLLOW` for Symlinks"),
        detail: t(
          "`stat()` সিমলিংক ফলো করে ফেলে; `readlink()`-ও বাফারে `\\0` বসায় না — নিজে বসাতে হবে!",
          "`stat()` hides symlinks by following them, and `readlink()` never writes a trailing NUL byte.",
        ),
      },
      {
        title: t("পারমিশন চেক কখনো fallback করে না", "Owner Check Never Falls Through"),
        detail: t(
          "`euid == st_uid` হলে শুধুই user বিট দেখে থেমে যায়; ডিরেক্টরি ট্রাভার্স করতে `x` ও ফাইল মুছতে প্যারেন্ট ডিরেক্টরির `w+x` লাগে।",
          "Matching owner checks only user bits. Directory `x` enables traversal; deleting needs parent `w+x`.",
        ),
      },
      {
        title: t("`umask` বিট **বন্ধ** করে দেয়, চালু করে না", "`umask` Masks Bits OFF"),
        detail: t(
          "`mode & ~umask`: যেমন `0666` ও `umask 0022` দিলে তৈরি হওয়া ফাইল পায় `0644`।",
          "Any bit set in `umask` is cleared on newly created files and directories.",
        ),
      },
      {
        title: t("`/tmp` নিরাপদ রাখে Sticky Bit (`S_ISVTX`)", "Sticky Bit Protects Shared Directories"),
        detail: t(
          "`/tmp` (`1777`)-এ সবাই ফাইল বানাতে পারে, কিন্তু কেবল মালিক/ডিরেক্টরি-মালিক/`root` মুছতে বা রিনেম করতে পারে।",
          "With `S_ISVTX` set on a directory, users cannot unlink or rename files owned by others.",
        ),
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "apue-l2-q1",
        question: t(
          "একটি প্রসেস `chmod(\"app.txt\", 0644)` সফলভাবে চালাল (ফাইলের কন্টেন্ট বদলায়নি)। নিচের কোন টাইমস্ট্যাম্পটি আপডেট হবে (APUE §4.19)?",
          "After `chmod(\"app.txt\", 0644)` succeeds without modifying file contents, which timestamp updates (APUE §4.19)?",
        ),
        options: [
          t("`st_atim` (access time)", "`st_atim`"),
          t("`st_mtim` (data modification time)", "`st_mtim`"),
          t("কোনোটিই বদলায় না", "None of them"),
          t("কেবল **`st_ctim`** (inode status change time)", "Only **`st_ctim`** (inode status-change time)"),
        ],
        correctIndex: 3,
        explanation: t("APUE §4.19 (Fig 4.19–4.20): `chmod`/`chown`/`link` ফাইলের ডেটা নয়, **ইনোড মেটাডেটা** বদলায় — তাই `st_mtim` নয়, কেবল `st_ctim` আপডেট হয়!", "`ls -l` shows `st_mtim` by default; pass `-c` to see `st_ctim`."),
      },
      {
        id: "apue-l2-q2",
        question: t(
          "APUE §4.17 অনুযায়ী একটি প্রিভিলেজড প্রোগ্রাম `open(path, O_RDWR | O_CREAT | O_EXCL, 0600)` কল করলে এবং `path` যদি একটি **dangling symbolic link** হয়, কী ঘটবে?",
          "A privileged program calls `open(path, O_RDWR | O_CREAT | O_EXCL, 0600)` when `path` is a dangling symlink (APUE §4.17). What happens?",
        ),
        options: [
          t("লিংকের লক্ষ্যে নতুন ফাইল তৈরি হবে", "Creates the target file"),
          t("সিকিউরিটি সুরক্ষা হিসেবে কলটি **`EEXIST`** দিয়ে ব্যর্থ হবে — লিংক ফলো করবে না!", "Fails with **`EEXIST`** — refusing to follow the symlink!"),
          t("সিমলিংকটি মুছে যাবে", "Deletes the symlink"),
          t("`SIGSEGV` ছোড়ে", "Raises `SIGSEGV`"),
        ],
        correctIndex: 1,
        explanation: t("এটাই symlink-attack বন্ধ করার POSIX সুরক্ষা: `O_CREAT | O_EXCL` একসাথে থাকলে সিমলিংকেও `EEXIST` ফেরত দেয়!", "Refusing symlinks under `O_CREAT | O_EXCL` closes classic `/tmp` privilege-escalation holes."),
      },
      {
        id: "apue-l2-q3",
        question: t(
          "`/tmp` ডিরেক্টরির পারমিশন সাধারণত `drwxrwxrwt` (`1777`)। এখানে শেষের **`t` (Sticky Bit, `S_ISVTX`)** কী নিশ্চিত করে (APUE §4.10)?",
          "What does the trailing **`t` (sticky bit, `S_ISVTX`)** enforce on `/tmp` (`drwxrwxrwt`, APUE §4.10)?",
        ),
        options: [
          t("সবার তৈরি ফাইল কেবল `root` ছাড়া কেউ মুছতে, রিনেম করতে বা অন্য মালিকের ফাইল ডিলিট করতে পারবে না (মালিক, ডিরেক্টরি-মালিক, বা `root` পারে)", "Users can unlink/rename a file inside `/tmp` only if they own the file, own `/tmp`, or are `root`"),
          t("সব ফাইল RAM-এ চিরতরে পিন হয়ে থাকে", "Pins all files in swap forever"),
          t("ফাইলগুলো রিড-অনলি হয়ে যায়", "Makes files read-only"),
          t("সিমলিংক তৈরি নিষিদ্ধ করে", "Bans symbolic links"),
        ],
        correctIndex: 0,
        explanation: t("পুরোনো UNIX-এ এটি প্রোগ্রামের text swap-এ জমিয়ে রাখত; আধুনিক POSIX-এ ডিরেক্টরিতে এটি শেয়ার্ড ফোল্ডার সুরক্ষিত রাখে!", "Historical saved-text bit repurposed cleanly for safe multi-user `/tmp` directories."),
      },
      {
        id: "apue-l2-q4",
        question: t(
          "একটি `readlink(\"/etc/foo\", buf, sizeof buf)` কল সফল হয়ে `12` ফেরত দিল। সাথে সাথে `printf(\"%s\\n\", buf);` করলে কী বিপদ ঘটবে (APUE §4.18)?",
          "`readlink(\"/etc/foo\", buf, sizeof buf)` returns `12`. Why is immediately calling `printf(\"%s\\n\", buf);` a bug (APUE §4.18)?",
        ),
        options: [
          t("`readlink` সবসময় ভুল দৈর্ঘ্য দেয়", "`readlink` returns bit count"),
          t("`buf` এর শুরুতে `/` থাকে না", "`buf` drops leading `/`"),
          t("কারণ **`readlink()` বাফারে নাল টার্মিনেটর (`\\0`) বসায় না** — `printf` গার্বেজ মেমোরি পড়তে থাকবে!", "Because **`readlink()` does NOT NUL-terminate `buf`**, causing an out-of-bounds read!"),
          t("`readlink` কেবল ডিরেক্টরিতে কাজ করে", "`readlink` works only on directories"),
        ],
        correctIndex: 2,
        explanation: t("সর্বদা `sizeof buf - 1` পাস করে তারপর `buf[len] = '\\0';` নিজে বসাও (APUE পৃ. ১২৪)!", "Pass `bufsize - 1` and write `buf[len] = '\\0'` explicitly."),
      },
    ],
    furtherReading: [
      {
        title: "Advanced Programming in the UNIX Environment, 3e (APUE)",
        author: "W. Richard Stevens & Stephen A. Rago",
        section: t(
          "Ch 4: Files and Directories — §4.2–4.12, §4.16–4.22 (বই পৃ. ৯৩–১১২, ১১৯–১৩৫; PDF পৃ. ১২৭–১৪৬, ১৫৩–১৬৯)",
          "Ch 4: Files and Directories — §4.2–4.12, §4.16–4.22 (book pp. 93–112, 119–135; PDF pp. 127–146, 153–169)",
        ),
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে: ৫টি APUE Ch 4 শব্দ", "Before You Start: 5 Ch 4 Metadata Terms"),
        intro: t("`stat` স্ট্রাকচার পড়তে এই পাঁচটি শব্দ পরিষ্কার রাখো।", "Key terms behind UNIX permissions, links, and metadata."),
        terms: [
          { term: "euid vs ruid", meaning: t("`ruid` = তুমি আসলে কে; `euid` = ফাইল পারমিশন চেকে কার ক্ষমতা ব্যবহার হচ্ছে (SUID-এ বদলায়!)।", "Real UID identifies who logged in; effective UID governs kernel permission checks.") },
          { term: "lstat() / NOFOLLOW", meaning: t("সিমলিংককে ফলো না করে লিংকটির নিজের মেটাডেটা পড়ে।", "Inspects the symlink itself rather than its target.") },
          { term: "Sticky Bit (S_ISVTX)", meaning: t("শেয়ার্ড ডিরেক্টরিতে (`/tmp`) অন্যের ফাইল ডিলিট/রিনেম আটকায়।", "Restricts unlink/rename inside shared dirs to owner or root.") },
          { term: "Sparse Hole", meaning: t("EOF ছাড়িয়ে `lseek` করে লিখলে না-লেখা অংশ ডিস্ক ব্লক নেয় না, পড়লে `0` আসে।", "Unallocated zero region inside a file (`st_size` > `st_blocks * 512`).") },
          { term: "st_ctim vs st_mtim", meaning: t("`mtim` = ফাইল ডেটা বদল; `ctim` = ইনোড মেটাডেটা (`chmod`, `chown`, `link`) বদল।", "`mtim` tracks contents; `ctim` tracks inode metadata changes.") },
        ],
      },
      naiveExample: {
        heading: t("নাইভ কোড: `access()` করে তারপর `open()` (TOCTOU হোল!)", "Naive Code: Check-With-`access()`, Then `open()`"),
        intro: t("SUID প্রোগ্রামে `access()` দিয়ে পরীক্ষা করে তারপর `open()` করা — ক্লাসিক Time-Of-Check to Time-Of-Use সিকিউরিটি বাগ!", "Between `access()` and `open()`, an attacker swaps the path with a symlink to `/etc/shadow`!"),
        lang: "c",
        code: `/* Running as SUID-root! */
if (access(user_path, R_OK) == 0) {
    /* <-- attacker swaps user_path -> /etc/shadow right here! */
    int fd = open(user_path, O_RDONLY);
    leak_file(fd);
}`,
        output: `Security breach: /etc/shadow leaked to unprivileged user!`,
        whyItFailed: [
          t("`access()` ও `open()` দুটি আলাদা সিস্টেম কল — মাঝের মাইক্রোসেকেন্ডে ফাইল পাথ বদলে ফেলা যায়!", "Two separate pathname syscalls open a race window (TOCTOU)."),
          t("সমাধান: অস্থায়ীভাবে `seteuid(getuid())` করে সরাসরি `open()` করো, অথবা `openat()` + `O_NOFOLLOW` ব্যবহার করো!", "Drop effective privileges temporarily or open once via `openat` + `O_NOFOLLOW` and inspect `fstat(fd)`."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: Sparse File তৈরি ও `st_size` বনাম `st_blocks`", "Step 1: Creating a Sparse Hole"),
          explain: t("১ MB সামনে seek করে মাত্র ১ বাইট লিখলে `st_size` ১ MB+, কিন্তু আসল ব্লক মাত্র কয়েক KB!", "Seeking past EOF creates a zero hole consuming minimal disk blocks:"),
          lang: "c",
          code: `int fd = open("hole.bin", O_WRONLY | O_CREAT | O_TRUNC, 0644);
lseek(fd, 1024 * 1024, SEEK_SET);
write(fd, "X", 1);
struct stat st; fstat(fd, &st);
printf("size=%lld bytes, blocks=%lld (x512=%lld bytes)\\n",
       (long long)st.st_size, (long long)st.st_blocks,
       (long long)st.st_blocks * 512LL);`,
          output: `size=1048577 bytes, blocks=8 (x512=4096 bytes)   // 1 MB logical, 4 KB physical!`,
          breakdown: [
            t("সাবধান: সাধারণ `cat hole.bin > copy.bin` চালালে সব শূন্য আসল ব্লক হয়ে ডিস্ক ভরে যাবে (APUE §4.12)!", "`cat` materializes holes into physical zero blocks; `cp --sparse=auto` preserves them."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: `umask` গণনা (`mode & ~umask`)", "Step 2: Predicting Created File Mode"),
          explain: t("`open(\"foo\", O_CREAT, 0666)` ও `umask(0027)` → `0666 & ~0027 = 0640`!", "Process `umask` clears group/other bits automatically:"),
          lang: "c",
          code: `umask(S_IWGRP | S_IRWXO); // 0027
int fd = open("priv.txt", O_CREAT | O_WRONLY, 0666);
// Result mode: rw-r----- (0640)!`,
          output: `-rw-r-----  priv.txt`,
          breakdown: [
            t("লক্ষ করো: `umask()`-এর কোনো এরর রিটার্ন নেই — এটি সবসময় পুরোনো মাস্ক ফেরত দেয়!", "`umask()` never fails and returns the previous mask value."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: `chmod` ও SUID/SGID নিরাপত্তা ক্লিয়ার", "Step 3: Safe Relative `chmod`"),
          explain: t("`st_mode` পড়ে বিটওয়াইজ মডিফাই করো; নন-রুট কেউ ফাইলে লিখলে OS নিজেই SUID/SGID বন্ধ করে দেয়!", "Preserve existing bits when toggling `S_ISGID` or permissions:"),
          lang: "c",
          code: `struct stat st;
stat("shared_dir", &st);
/* Enable SGID on dir so new files inherit group ownership (APUE §4.6) */
chmod("shared_dir", st.st_mode | S_ISGID);`,
          output: `drwxr-sr-x  shared_dir`,
          breakdown: [
            t("ডিরেক্টরিতে `S_ISGID` (`s` বিট) দিলে ভেতরে তৈরি সব নতুন ফাইল ওই ডিরেক্টরির গ্রুপ উত্তরাধিকার সূত্রে পায়!", "Group collaboration dirs (like `/var/mail`) rely on directory `S_ISGID`."),
          ],
        },
        {
          stepTitle: t("ধাপ ৪: `readdir()`-এ `.` ও `..` বাদ ও এরর চেক", "Step 4: Distinguishing `readdir()` EOF vs Error"),
          explain: t("`readdir()` EOF ও এরর দুটোতেই `NULL` দেয় — তাই আগে `errno = 0;` বসিয়ে লুপের পর চেক করো!", "Reset `errno = 0` before calling `readdir()` to spot real errors."),
          lang: "c",
          code: `errno = 0;
while ((ent = readdir(dp)) != NULL) { /* process */ errno = 0; }
if (errno != 0) perror("readdir");`,
          output: `Cleanly separates end-of-directory from I/O errors`,
          breakdown: [
            t("`.` ও `..` স্কিপ না করলে রিকার্সিভ ওয়াকার অসীম লুপে ঢুকে পড়ে!", "Always skip `.` and `..` when recursing directories."),
          ],
        },
      ],
      symbolWarning: {
        title: t("Ch 4 মেটাডেটা চিহ্ন ফাঁদ", "Metadata Symbol Traps"),
        items: [
          { symbol: "S vs s (ls -l)", context: t("SGID/SUID বিট", "Special mode bits"), meaning: t("ছোট `s` = `x` বিটও চালু; বড় `S` = SGID/SUID চালু কিন্তু `x` বন্ধ!", "Lowercase `s` means execute is on; uppercase `S` means execute is off (APUE p. 107).") },
          { symbol: "st_blocks", context: t("`struct stat`", "Disk block count"), meaning: t("সাধারণত ৫১২-বাইট ইউনিট, তবে সব UNIX-এ পোর্টেবল নয় (APUE p. 111)!", "Normally 512-byte units on POSIX/Linux, though APUE notes non-portability.") },
          { symbol: "ELOOP", context: t("সিমলিংক লুপ", "Pathname resolution"), meaning: t("`ln -s ../foo foo/testdir` এর মতো সাইকেল থাকলে `ELOOP` আসে!", "Kernel aborts circular symlink traversal with `ELOOP`.") },
        ],
      },
      expressionInspector: [
        { expr: "S_ISLNK(st.st_mode)", type: "bool", value: "true with lstat", explanation: t("`stat()` দিলে কখনো `true` হবে না — `lstat()` বা `AT_SYMLINK_NOFOLLOW` লাগে।", "Only meaningful when filled by `lstat`/`fstatat(..., AT_SYMLINK_NOFOLLOW)`.") },
        { expr: "mode & ~umask", type: "mode_t", value: "effective mode", explanation: t("নতুন ফাইল বা ডিরেক্টরির চূড়ান্ত পারমিশন (e.g. `0666 & ~0022 = 0644`)।", "Bits set in `umask` are masked out of requested creation mode.") },
        { expr: "st.st_mode & 07777", type: "mode_t", value: "perm+special bits", explanation: t("ফাইল-টাইপ বিট বাদ দিয়ে শুধু ১২টি পারমিশন+SUID/SGID/Sticky বিট বের করে।", "Extracts SUID/SGID/sticky + rwx bits.") },
      ],
      traps: [
        {
          title: t("সিমলিংক ফলো করে `stat()` দিয়ে রিকার্সিভ ডিরেক্টরি ট্রাভার্সাল", "Using `stat()` Instead of `lstat()` in a Tree Walker"),
          severity: "crash",
          lang: "c",
          incorrectCode: `stat(child_path, &st);
if (S_ISDIR(st.st_mode)) walk(child_path); // follows symlink -> infinite loop!`,
          errorOutput: `Infinite recursion / ELOOP / stack overflow on testdir -> ../foo!`,
          correctCode: `lstat(child_path, &st); // or fstatat(..., AT_SYMLINK_NOFOLLOW)
if (S_ISDIR(st.st_mode)) walk(child_path);`,
          explanation: t("APUE §4.17 Fig 4.18: সিমলিংক লুপ থেকে বাঁচতে `ftw` বা নিজস্ব ওয়াকারে সর্বদা `lstat()` ব্যবহার করো!", "Never recurse into a directory symlink blindly."),
        },
        {
          title: t("`readlink()`-এর পর `\\0` না বসানো", "Forgetting NUL Termination After `readlink()`"),
          severity: "security",
          lang: "c",
          incorrectCode: `char buf[64];
readlink(p, buf, sizeof buf);
printf("%s\\n", buf); // UB stack leak!`,
          errorOutput: `Prints target followed by random stack bytes / crashes`,
          correctCode: `ssize_t n = readlink(p, buf, sizeof buf - 1);
if (n >= 0) { buf[n] = '\\0'; printf("%s\\n", buf); }`,
          explanation: t("সিমলিংকের আসল দৈর্ঘ্য থাকে `st_size`-এ — ডিস্কে শেষে `\\0` থাকে না!", "POSIX `readlink()` writes raw bytes without NUL."),
        },
        {
          title: t("ফাইলের ওপর `w` থাকলেই মুছে ফেলা যাবে ভাবা", "Assuming File Write Permission Controls `unlink()`"),
          severity: "crash",
          lang: "c",
          incorrectCode: `/* File is 0666, parent dir is 0555 (read+exec only) */
unlink("dir/file.txt"); // returns -1 (EACCES)!`,
          errorOutput: `unlink: Permission denied`,
          correctCode: `/* Need write + execute on parent directory 'dir' (and sticky-bit rules if set) */`,
          explanation: t("APUE §4.5: মুছতে গেলে ফাইল নয়, **প্যারেন্ট ডিরেক্টরির** এন্ট্রি বদলাতে হয় — তাই ডিরেক্টরির `w+x` লাগে!", "Unlinking modifies the containing directory, not the file data."),
        },
      ],
      advancedDive: {
        heading: t("গভীরে: ডিরেক্টরি `openat()` সিরিজ ও হার্ড লিংকের সীমাবদ্ধতা", "Deep Dive: The `*at()` Family & Why Hard Links Ban Directories"),
        intro: t("APUE 3e-তে প্রতিটি ক্লাসিক কলের আধুনিক `*at` সংস্করণ (`fstatat`, `openat`, `unlinkat`, `renameat`) দেখানো হয়েছে।", "Why POSIX.1-2008 introduced the `*at` directory-fd family:"),
        blocks: [
          {
            title: t("Stevens-এর নিজের ফাইল সিস্টেম নষ্ট হওয়ার গল্প (APUE পৃ. ১২২!)", "Why Regular Users Cannot Hard-Link Directories"),
            body: t("APUE §4.17-এ মজার সত্য ঘটনা: Rich Stevens নিজে ডিরেক্টরিতে হার্ড লিংক বানিয়ে পরীক্ষা করতে গিয়ে ফাইল সিস্টেম করাপ্ট করে ফেলেছিলেন — সাধারণ `fsck` সেটা সারাতে পারেনি! তাই কেবল সিমলিংকই ডিরেক্টরি বা ভিন্ন ফাইল সিস্টেম পার করতে পারে।", "Hard-link cycles break directory-tree invariants; modern kernels reject directory hard links outright."),
          },
          {
            title: t("`fstatat` / `openat` কেন TOCTOU ও থ্রেড-সেফ?", "Why `*at()` Functions Defeat Race Conditions"),
            body: t("একটি খোলা ডিরেক্টরি fd (`dfd`) হাতে রাখলে মাঝপথে `rename()` করে ডিরেক্টরি সরালেও `openat(dfd, name, ...)` ঠিক ওই আসল ইনোডেই কাজ করে — এবং মাল্টিথ্রেডেড প্রোগ্রামে গ্লোবাল `chdir()` বদলাতে হয় না!", "Anchoring relative lookups to an open directory fd stops symlink-swap races and avoids mutating process-wide `cwd`."),
          },
        ],
        checklist: [
          t("আমি সিমলিংক চিনতে `lstat()` বা `fstatat(..., AT_SYMLINK_NOFOLLOW)` দিই।", "I use `lstat`/`AT_SYMLINK_NOFOLLOW` to inspect symlinks safely."),
          t("`readlink()`-এর পর `buf[len] = '\\0'` বসাই।", "I always NUL-terminate `readlink()` output."),
          t("আমি `access()`-এর বদলে `openat` + `O_NOFOLLOW` / `O_CREAT|O_EXCL` দিয়ে TOCTOU এড়াই।", "I avoid `access()`-then-`open()` TOCTOU races."),
          t("আমি `st_size` বনাম `st_blocks` ও `st_ctim` বনাম `st_mtim` পার্থক্য বুঝি।", "I distinguish sparse logical size from allocated blocks and `ctim` from `mtim`."),
        ],
      },
      practicePrompt: {
        title: t("অনুশীলনী: ফাইল-টাইপ ও স্পার্স-রেশিও রিপোর্টার", "Exercise: Flag Sparse Files Inside Any Directory"),
        prompt: t(
          "উপরের `apue_stat.c` কোডটিতে এমন একটি চেক যোগ করো যাতে কোনো regular ফাইলের `st_size > 0` এবং `(long long)st.st_blocks * 512 < st.st_size` হলে লাইনের শেষে `[SPARSE]` ট্যাগ দেখায়! একটি ১ MB hole ফাইল বানিয়ে পরীক্ষা করো।",
          "Extend `apue_stat.c` to append `[SPARSE]` whenever a regular file has `(long long)st.st_blocks * 512 < st.st_size`. Test it on a 1 MB sparse file!",
        ),
        hint: t("`S_ISREG(st.st_mode)` অবশ্যই চেক করো যেন ডিরেক্টরি বা সিমলিংকে ভুল ট্যাগ না পড়ে।", "Guard the check with `S_ISREG(st.st_mode)`."),
        lang: "c",
        sampleSolution: `if (S_ISREG(st.st_mode) && st.st_size > 0 &&
    (long long)st.st_blocks * 512LL < (long long)st.st_size) {
    printf(" [SPARSE]");
}`,
      },
      extraQuiz: [
        {
          id: "apue-l2-q5",
          question: t(
            "একটি প্রোগ্রামে `umask(0022)` সেট করে `open(\"a.txt\", O_CREAT | O_WRONLY, 0666)` চালালে ফাইলটির চূড়ান্ত পারমিশন কী হবে?",
            "With `umask(0022)`, what final permissions does `open(\"a.txt\", O_CREAT | O_WRONLY, 0666)` assign?",
          ),
          options: [
            t("`0644` (`rw-r--r--`)", "`0644` (`rw-r--r--`)"),
            t("`0666` (`rw-rw-rw-`)", "`0666`"),
            t("`0622`", "`0622`"),
            t("`0022`", "`0022`"),
          ],
          correctIndex: 0,
          explanation: t("`0666 & ~0022 = 0644` — `umask` যে বিটগুলো `1` রাখে, নতুন ফাইলে সেগুলো বন্ধ (`0`) করে দেয়।", "`umask` subtracts (clears) group/other write bits cleanly."),
        },
        {
          id: "apue-l2-q6",
          question: t(
            "APUE §4.12-এ একটি ৮.৪৮ MB `core` ফাইল `du -s` করলে মাত্র ~১৩৯ KB দেখায়, কিন্তু `cat core > copy` করলে ৮.৫ MB দখল করে কেন?",
            "Why did APUE §4.12's 8.48 MB `core` file consume ~139 KB in `du -s`, yet expand to 8.5 MB after `cat core > copy`?",
          ),
          options: [
            t("`cat` ফাইলটিকে কম্প্রেস করতে পারে না", "`cat` fails to compress text"),
            t("`core` একটি **sparse file (holes সহ)** ছিল; `cat` শূন্য বাইটগুলো পড়ে নতুন ফাইলে আসল জিরো ব্লক হিসেবে লিখে দেয়!", "`core` contained **sparse holes**; `cat` read them as zeros and wrote real allocated disk blocks into `copy`!"),
            t("`du` ভুল ইউনিট দেখায়", "`du` misreports sizes"),
            t("`copy` ডিরেক্টরি হিসেবে তৈরি হয়", "`copy` becomes a directory"),
          ],
          correctIndex: 1,
          explanation: t("হোল-যুক্ত ফাইল কপি করতে `cp --sparse=auto` বা `SEEK_DATA`/`SEEK_HOLE` ব্যবহার করতে হয়।", "Regular reads materialize holes as literal zero bytes, filling real storage."),
        },
      ],
      nextBridge: {
        text: t(
          "raw fd ও ইনোডের পর এবার `stdio` লাইব্রেরির ভেতরের রহস্য: **`FILE *` বাফারিং (fully/line/unbuffered), `fgets` বনাম `gets`, `mkstemp` segfault ও `fmemopen`!**",
          "Next, lift the lid on `stdio` (APUE Ch 5): **`FILE *` buffering modes, why `read(1)` is 124× slower than `fgets`, `mkstemp`'s read-only string trap, and `fmemopen`**!",
        ),
        nextSlug: "apue-stdio-buffering-internals",
        nextTitle: t("Standard I/O Buffering Internals", "Standard I/O Internals"),
      },
    },
  },

  // =========================================================================
  // LESSON 353: apue-stdio-buffering-internals
  // =========================================================================
  {
    slug: "apue-stdio-buffering-internals",
    stageId: 1,
    order: 353,
    cCurriculumTier: 3,
    codeMode: "c-only",
    title: t(
      "Standard I/O Internals (APUE Ch 5): `FILE *` বাফারিং, `fgets`/`gets`, `mkstemp` ও `fmemopen`",
      "Standard I/O Internals (APUE Ch 5): `FILE *` Buffering, `fgets`/`gets`, `mkstemp` & `fmemopen`",
    ),
    shortTitle: t("Standard I/O Internals", "Standard I/O Internals"),
    summary: t(
      "Dennis Ritchie-র ১৯৭৫ সালের `stdio` লাইব্রেরির ভেতরের কাজ: `FILE *` স্ট্রিম ও orientation (`fwide`); ৩ রকম বাফারিং (`_IOFBF`, `_IOLBF`, `_IONBF`), `setvbuf` নিয়ম ও `fflush` বনাম `tcflush`; `getc`/`fgetc`-এ `int` রিটার্ন; `fgets` বনাম নিষিদ্ধ `gets` (1988 Internet Worm!); APUE Fig 5.6 বেঞ্চমার্ক (`read(1)` 394.95s বনাম `fgets` 3.49s!); `mkstemp` বনাম `tmpnam` ও `char *` সেগফল্ট; এবং `fmemopen` মেমোরি স্ট্রিম।",
      "Inside Dennis Ritchie's `stdio`: `FILE *` streams and orientation (`fwide`); 3 buffering modes (`_IOFBF`, `_IOLBF`, `_IONBF`), `setvbuf` rules, and `fflush` vs `tcflush`; why `getc`/`fgetc` return `int`; `fgets` vs removed `gets` (1988 Internet Worm); APUE Fig 5.6's 98.5 MB timing table (`read(1)` 394.95 s vs `fgets` 3.49 s); `mkstemp` vs `tmpnam` (+ read-only string literal crash!); and `fmemopen` memory streams.",
    ),
    readMinutes: 23,
    difficulty: "Intermediate",
    prerequisites: ["apue-files-dirs-stat-permissions"],
    whyItMatters: t(
      "একটি লগ পাইপে হঠাৎ আউটপুট আটকে থাকা, `read()`-এ ১ বাইট করে পড়ে সার্ভার ১০০ গুণ ধীর করা, `char c = getchar()` দিয়ে EOF বা `0xFF` বাইট গুলিয়ে ফেলা, কিংবা `mkstemp(\"/tmp/fXXXXXX\")`-এ সরাসরি সেগফল্ট খাওয়া — সবকটিই `stdio` ইন্টারনালস না জানার শাস্তি!",
      "Stuck piped logs, 100× slower unbuffered loops, `char c = getchar()` bugs on byte `0xFF`, and `mkstemp` segfaults on string literals all stem from skipping APUE Ch 5!",
    ),
    mentalModel: {
      heading: t(
        "`stdio` হলো raw `read`/`write` সিস্টেম কলের ওপর বসানো স্মার্ট বাফারিং খোলস!",
        "`stdio` Is a User-Space Buffering Engine Sitting Above Raw `read`/`write` Syscalls",
      ),
      paragraphs: [
        t(
          "**৩টি বাফারিং মোড (APUE §5.4):** (১) **Fully buffered (`_IOFBF`):** বাফার ভরলে তবেই `write()` হয় — ডিস্ক ফাইল এবং পাইপে রিডাইরেক্ট করা `stdout` এই মোডে চলে! (২) **Line buffered (`_IOLBF`):** টার্মিনালে যুক্ত `stdin`/`stdout` — `\\n` এলেই (বা বাফার ভরলে, বা ইনপুট চাইলে!) ফ্লাশ হয়। (৩) **Unbuffered (`_IONBF`):** `stderr` সবসময় এই মোডে চলে, যাতে এরর সাথে সাথেই স্ক্রিনে আসে! (`setvbuf()` অবশ্যই স্ট্রিমের **প্রথম I/O-এর আগে** কল করতে হয়!)",
          "**Three Buffering Modes (APUE §5.4):** **Fully buffered (`_IOFBF`)** for regular files and piped/redirected streams; **line buffered (`_IOLBF`)** for interactive terminals (flushes on `\\n`, full buffer, or terminal input); and **unbuffered (`_IONBF`)** for `stderr`. Always call `setvbuf()` *before* the first I/O operation!",
        ),
        t(
          "**`fflush` বনাম `tcflush` এবং `r+` ফাঁদ (APUE §5.4–5.5):** `stdio`-তে `fflush(fp)` মানে বাফারের লেখা কার্নেলে **পাঠিয়ে দেওয়া**; কিন্তু টার্মিনাল ড্রাইভারে `tcflush()` মানে বাফারের ডেটা **ফেলে দেওয়া**! আর `r+`/`w+`/`a+` স্ট্রিমে **লেখার পর সরাসরি পড়া** যাবে না — মাঝে `fflush`/`fseek`/`fsetpos`/`rewind` বাধ্যতামূলক!",
          "**`fflush` & Read/Write Switching:** In `stdio`, `fflush()` *writes out* buffered data (whereas terminal `tcflush()` *discards* it!). On `r+`/`w+`/`a+` streams, never follow output directly with input without an intervening `fflush`/`fseek`/`rewind`!",
        ),
        t(
          "**APUE Fig 5.6 (৯৮.৫ MB ফাইলের বাস্তব সময়!):** `read(1)` = **৩৯৪.৯৫ সেকেন্ড** (২০ কোটি syscall!); `fgetc`/`fputc` = **১০.১৮ সেকেন্ড** (২০ কোটি ফাংশন কল, মাত্র ২৫,২২৪ syscall!); `fgets`/`fputs` = **৩.৪৯ সেকেন্ড** (`memccpy` অ্যাসেম্বলি গতির জন্য!); `read(4096)` = **৩.১৮ সেকেন্ড**! আর মনে রেখো, `getc`/`fgetc` **unsigned char → int** ফেরত দেয়, যাতে `0xFF` বাইট কখনোই `EOF` (`-1`)-এর সাথে না মেলে!",
          "**APUE Fig 5.6 (98.5 MB Benchmark):** `read(1)` = **394.95 s** (200 M syscalls!); `fgetc`/`fputc` = **10.18 s** (only ~25k syscalls!); `fgets`/`fputs` = **3.49 s** (thanks to `memccpy`); `read(4096)` = **3.18 s**! And `getc`/`fgetc` return `unsigned char` promoted to `int` so byte `0xFF` never aliases `EOF` (`-1`).",
        ),
        t(
          "**নিরাপদ টেম্প ফাইল ও মেমোরি স্ট্রিম (APUE §5.13–5.14):** `tmpnam()`-এ নাম তৈরি ও `open()`-এর মাঝে **TOCTOU রেস** থাকে (তাই SUSv4-এ obsolescent!) — তার বদলে **`mkstemp(tmpl)`** (`0600` পারমিশনে অ্যাটমিক তৈরি, তবে নিজে `unlink()` করতে হয়!) অথবা **`tmpfile()`** ব্যবহার করো। তবে `mkstemp`-এ অবশ্যই **`char tmpl[] = \"/tmp/appXXXXXX\";`** (রাইটেবল অ্যারে!) দাও — `char *` দিলে read-only `.rodata`-তে লিখতে গিয়ে **SIGSEGV** খাবে (APUE Fig 5.13)!",
          "**Safe Temp Files & Memory Streams:** Replace racy `tmpnam()` with atomic `mkstemp(char tmpl[])` (mode `0600`; manual `unlink()`) or `tmpfile()`. Passing a string-literal `char *` to `mkstemp()` segfaults when overwriting `XXXXXX` in read-only memory! And `fmemopen()` gives a `FILE *` over RAM — remember append mode seeks to the first `\\0` byte.",
        ),
      ],
      analogy: t(
        "একটা বালতি (`FILE *` বাফার) আর কুয়া (`kernel`): প্রতি এক চামচ (`write(1)`) নিয়ে কুয়া থেকে বাড়ি দৌড়ানো মানে ৩৯৫ সেকেন্ড! বালতি ভরে একবারে আনা (`fgets`/`read(4096)`) মানে মাত্র ৩ সেকেন্ড! তবে খেয়াল রেখো: বালতিটা স্ট্যাকের ওপর (`open_data` ফাংশন শেষ হলে মুছে যায়!) রেখো না!",
        "Carrying water one teaspoon per trip (`read(1)`) takes 395 seconds; filling a bucket (`stdio` 4 KiB buffer) takes 3 seconds! Just never keep the bucket inside a returning function's stack frame!",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "APUE Fig 5.13 অনুযায়ী নিচের কোডটির প্রথম `make_temp(good)` কাজ করে, কিন্তু দ্বিতীয় `make_temp(bad)` সাথে সাথে **Segmentation fault** খায় কেন?\n```c\nchar good[] = \"/tmp/tXXXXXX\";\nchar *bad   = \"/tmp/tXXXXXX\";\nmkstemp(good); mkstemp(bad);\n```",
        "In APUE Fig 5.13, `mkstemp(good)` succeeds while `mkstemp(bad)` immediately **segfaults**. Why?",
      ),
      answer: t(
        "`good[]` স্ট্যাকের ওপর একটি **রাইটেবল char অ্যারে**, তাই `mkstemp()` নিরাপদে `XXXXXX` বদলে ইউনিক নাম লিখতে পারে। কিন্তু `bad` একটি পয়েন্টার যা এক্সিকিউটেবলের **read-only (`.rodata`)** অংশে থাকা স্ট্রিং লিটারালকে পয়েন্ট করে — সেখানে `XXXXXX` বদলাতে গেলেই হার্ডওয়্যার SIGSEGV ছোড়ে!",
        "`good[]` is a mutable stack array; `bad` points to a read-only string literal in `.rodata`, so modifying `XXXXXX` triggers `SIGSEGV`!",
      ),
    },
    visualizerId: "byte-memory",
    visualizerIntro: t(
      "বাইনারি ফাইলে `0xFF` বাইট, স্ট্রিংয়ের শেষের `\\0`, এবং ৪ KB বাফার অ্যারে কীভাবে মেমোরিতে বসে — বাইট ভিউয়ে যাচাই করো।",
      "Visualize raw bytes (`0xFF` vs `int EOF = -1`) and NUL-terminated memory stream layouts directly in RAM.",
    ),
    codeExample: {
      title: t(
        "`setvbuf` বাফারিং, নিরাপদ `mkstemp` (অ্যারে টেমপ্লেট) ও `fmemopen` ডেমো",
        "APUE Ch 5 Demo: Safe `mkstemp()`, `fmemopen()` Memory Stream & `fgets` Byte Loop",
      ),
      description: t(
        "APUE §5.4, §5.7, §5.13 ও §5.14 এক সাথে দেখানো হয়েছে: রাইটেবল `char tmpl[]` দিয়ে `mkstemp()`, অ্যাটমিক `unlink()`, `int c = fgetc()` EOF-নিরাপদ লুপ এবং `fmemopen()`!",
        "Demonstrates safe `mkstemp()` on a mutable stack array, immediate `unlink()`, `fmemopen()` with `fflush()`, and `int c = fgetc()` EOF handling.",
      ),
      c: {
        code: `#define _POSIX_C_SOURCE 200809L
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>

int main(void) {
    // 1. Safe temp file: writable char array, atomic O_CREAT|O_EXCL, mode 0600
    char tmpl[] = "/tmp/apue_stdio_XXXXXX";
    int fd = mkstemp(tmpl);
    if (fd < 0) { perror("mkstemp"); return 1; }
    printf("Created temp file: %s (mode 0600)\\n", tmpl);
    unlink(tmpl); // POSIX trick: stays alive via open fd, auto-vanishes on close!

    FILE *fp = fdopen(fd, "w+");
    if (!fp) { perror("fdopen"); close(fd); return 1; }
    // setvbuf BEFORE any I/O on fp: use system-allocated 4 KiB full buffer
    setvbuf(fp, NULL, _IOFBF, 4096);

    fputs("alpha\\nbeta\\n", fp);
    // Required before switching from output -> input on w+ stream (APUE §5.5)!
    fflush(fp);
    rewind(fp);

    int c; // MUST be int (never char!) so byte 0xFF != EOF (-1)
    int newlines = 0;
    while ((c = fgetc(fp)) != EOF) {
        if (c == '\\n') newlines++;
    }
    if (ferror(fp)) perror("fgetc");
    printf("Read back newlines=%d (eof=%d)\\n", newlines, feof(fp));
    fclose(fp); // closes underlying fd AND frees unlinked inode data!

    // 2. POSIX.1-2008 memory stream (no file on disk!)
    char mem[48];
    memset(mem, 'x', sizeof mem - 1);
    mem[sizeof mem - 1] = '\\0';
    FILE *mf = fmemopen(mem, sizeof mem, "w+");
    if (!mf) { perror("fmemopen"); return 1; }
    fprintf(mf, "hello memory stream");
    fflush(mf); // writes trailing NUL byte at current position!
    printf("fmemopen buffer -> \"%s\" (len=%zu)\\n", mem, strlen(mem));
    fclose(mf);
    return 0;
}`,
        note: t(
          "`mkstemp` + সাথে সাথেই `unlink(tmpl)` হলো `tmpfile()`-এর আসল গোপন কৌশল — প্রোগ্রাম ক্র্যাশ করলেও `/tmp`-এ কোনো আবর্জনা পড়ে থাকে না! আর `w+` স্ট্রিমে লেখার পর পড়ার আগে `fflush`/`rewind` দিতে ভুলো না।",
          "`mkstemp` + immediate `unlink()` mirrors `tmpfile()` — even a crash automatically reclaims the inode on exit! And `fmemopen` writes its NUL byte on `fflush`/`fclose`/`fseek`.",
        ),
        runCmd: "gcc -Wall -Wextra -std=c17 apue_stdio.c -o apue_stdio && ./apue_stdio",
      },
      rust: rustStub("APUE stdio buffering internals"),
      csharp: csharpStub("APUE stdio buffering internals"),
    },
    keyTakeaways: [
      {
        title: t("বাফারিং মোড চিনে কাজ করো", "Know the 3 Default Buffering Modes"),
        detail: t(
          "`stderr` = unbuffered; terminal = line buffered; regular file / pipe = fully buffered (`setvbuf()` প্রথম I/O-এর আগেই ডাকতে হবে!)।",
          "`stderr` is unbuffered, terminals are line-buffered, files/pipes are fully buffered. Call `setvbuf()` before any I/O.",
        ),
      },
      {
        title: t("কখনোই `char c = getchar()` নয়, সবসময় `int c`", "`getc`/`fgetc` Return `int`, Never `char`"),
        detail: t(
          "যাতে বাইনারি `0xFF` বাইট কখনোই `EOF` (`-1`)-এর সাথে গুলিয়ে লুপ আগেই না থামে — আর `EOF` বনাম এরর বুঝতে `ferror()` চেক করো!",
          "Prevents byte `0xFF` from aliasing `EOF` (`-1`) or `unsigned char` failing to match `-1`.",
        ),
      },
      {
        title: t("`gets()` চিরতরে নিষিদ্ধ (C11-এ বাদ!)", "Use `fgets()`, Never `gets()`"),
        detail: t(
          "বাফার সাইজ না নেওয়ায় ১৯৮৮ সালের Internet Worm-এ `gets()` ব্যবহৃত হয়েছিল; `fgets()` সবসময় `n-1` পড়ে ও `\\0` বসায়।",
          "`gets()` was removed in C11 after decades of stack buffer overflows; use `fgets()` and handle partial lines cleanly.",
        ),
      },
      {
        title: t("নিরাপদ টেম্প ফাইল = `mkstemp(char[])`", "Mutable Array With `mkstemp()`"),
        detail: t(
          "`tmpnam()`-এ TOCTOU রেস আছে; `mkstemp()` অ্যাটমিক ও `0600` পারমিশনে খোলে, তবে রাইটেবল অ্যারে দিতে হয় ও শেষে `unlink()` করতে হয়।",
          "Replaces racy `tmpnam()`; always pass a writable `char[]` template and unlink when done.",
        ),
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "apue-l3-q1",
        question: t(
          "একটি প্রোগ্রামে `setvbuf(fp, buf, _IOLBF, BUFSIZ)` কল করা হয়েছে **একটি `fgetc(fp)` কল করার পরে**। এর আচরণ কী হবে (APUE §5.4)?",
          "What happens if you call `setvbuf(fp, buf, _IOLBF, BUFSIZ)` *after* already reading one byte via `fgetc(fp)` (APUE §5.4)?",
        ),
        options: [
          t("স্বয়ংক্রিয়ভাবে আগের বাফার বড় হয়ে যায়", "Resizes the buffer transparently"),
          t("ডিস্কে নতুন ফাইল খোলে", "Reopens the file on disk"),
          t("এটি **অবৈধ (undefined behavior / ব্যর্থ)** — `setvbuf()` অবশ্যই স্ট্রিম খোলার পর কিন্তু **প্রথম I/O-এর আগে** কল করতে হয়!", "It is **invalid/UB** — `setvbuf()` must be called after opening, *before* any other I/O on the stream!"),
          t("`stderr`-কে ফুল-বাফারড করে", "Makes `stderr` fully buffered"),
        ],
        correctIndex: 2,
        explanation: t("APUE §5.4 (পৃ. ১৪৬): প্রথম I/O অপারেশনের সময়েই `stdio` ইন্টারনাল বাফার বরাদ্দ করে ফেলে — পরে বদলানো যায় না।", "Streams allocate their internal buffer upon the very first I/O operation."),
      },
      {
        id: "apue-l3-q2",
        question: t(
          "একজন প্রোগ্রামার লিখলেন `char c; while ((c = getchar()) != EOF) putchar(c);` — কোন দুটি মারাত্মক বাগ হতে পারে (APUE §5.6)?",
          "A programmer writes `char c; while ((c = getchar()) != EOF) putchar(c);`. What breaks (APUE §5.6)?",
        ),
        options: [
          t("signed `char` হলে বৈধ বাইট **`0xFF` ভুল করে `EOF` (`-1`) মনে করে লুপ থেমে যায়**; unsigned `char` হলে `c != EOF` **চিরকাল সত্য (infinite loop)!**", "If `char` is signed, valid byte **`0xFF` falsely matches `EOF` (`-1`)**; if unsigned, **`c != EOF` is an infinite loop!**"),
          t("শুধু বড় ফাইল ধীর হয়", "Only slows large files"),
          t("কম্পাইলার নিজেই `int` করে দেয়", "Compilers auto-promote `char`"),
          t("`putchar` newline কেটে দেয়", "`putchar` strips newlines"),
        ],
        correctIndex: 0,
        explanation: t("`int c;` রাখলেই ২৫৬টি বাইট মান (`0..255`) এবং ঋণাত্মক `EOF` (`-1`) আলাদাভাবে ধারণ করা সম্ভব!", "Only `int` can hold all 256 byte values plus distinct negative `EOF`."),
      },
      {
        id: "apue-l3-q3",
        question: t(
          "APUE Fig 5.6 (৯৮.৫ MB ফাইল কপি) অনুযায়ী কেন `fgetc`/`fputc` (১০.১৮s) এক-বাইট `read(1)`/`write(1)` (৩৯৪.৯৫s)-এর চেয়ে **প্রায় ৩৯× দ্রুত**?",
          "Why did `fgetc`/`fputc` (10.18 s) beat 1-byte `read`/`write` (394.95 s) by nearly 39× on a 98.5 MB file (APUE Fig 5.6)?",
        ),
        options: [
          t("`fgetc` সরাসরি DMA চালায়", "`fgetc` bypasses the OS kernel via DMA"),
          t("`fgetc` কম্পাইল-টাইমে ফাইল পড়ে", "`fgetc` reads at compile time"),
          t("`fgetc` ফাইলটিকে কম্প্রেস করে", "`fgetc` compresses data"),
          t("দুটোই ২০ কোটি কল করলেও `read(1)` ২০ কোটি **syscall trap** করে, আর `fgetc` user-space বাফারিংয়ে মাত্র ~২৫,২২৪টি syscall করে!", "Both make ~200 M calls, yet `read(1)` fires 200 M **syscall traps**, while `fgetc` batches them into ~25,224 syscalls!"),
        ],
        correctIndex: 3,
        explanation: t("সিস্টেম কলের প্রিভিলেজ-সুইচ ওভারহেড অনেক বেশি; `stdio`-এর user-space বাফারিং ঠিক সেটাই কমায়!", "User-space buffering turns 200 M expensive traps into ~25k 4 KiB transfers."),
      },
      {
        id: "apue-l3-q4",
        question: t(
          "APUE §5.13 অনুযায়ী `tmpnam()`-এর তুলনায় `mkstemp()` কেন অনেক বেশি নিরাপদ?",
          "Why is `mkstemp()` strongly preferred over `tmpnam()` (APUE §5.13)?",
        ),
        options: [
          t("`mkstemp()` ফাইল এনক্রিপ্ট করে", "`mkstemp()` encrypts file data"),
          t("`tmpnam()`-এ নাম পাওয়া ও `open()` করার মাঝখানে **TOCTOU রেস** থাকে (অন্য প্রসেস ওই নামে symlink/file বসাতে পারে); `mkstemp()` **অ্যাটমিকভাবে** তৈরি ও খোলে (`0600`)!", "`tmpnam()` leaves a **TOCTOU race window** between naming and opening; `mkstemp()` atomically creates and opens a `0600` file!"),
          t("`mkstemp()` ফাইলটি RAM-এ রাখে", "`mkstemp()` stays purely in RAM"),
          t("`tmpnam()` শুধু ১০ বাইটের ফাইল বানায়", "`tmpnam()` caps size at 10 bytes"),
        ],
        correctIndex: 1,
        explanation: t("`tmpnam()` ও `tempnam()` SUSv4-এ obsolescent! আর `mkstemp()`-এ অবশ্যই রাইটেবল `char[]` অ্যারে পাস করো!", "Atomic creation with owner-only `0600` eliminates `/tmp` symlink races."),
      },
    ],
    furtherReading: [
      {
        title: "Advanced Programming in the UNIX Environment, 3e (APUE)",
        author: "W. Richard Stevens & Stephen A. Rago",
        section: t(
          "Ch 5: Standard I/O Library — §5.2–5.14 ও Fig 5.6/5.11/5.13 (বই পৃ. ১৪৩–১৭৪; PDF পৃ. ১৭৭–২০৮)",
          "Ch 5: Standard I/O Library — §5.2–5.14 & Figs 5.6/5.11/5.13 (book pp. 143–174; PDF pp. 177–208)",
        ),
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে: ৫টি `stdio` শব্দ", "Before You Start: 5 `stdio` Terms"),
        intro: t("`FILE *` ও `fd`-এর মাঝে পার্থক্যটা পরিষ্কার রাখো।", "Core concepts inside ISO C and POSIX standard I/O."),
        terms: [
          { term: "Stream (`FILE *`)", meaning: t("raw `fd` + user-space বাফার + পজিশন + EOF/error ফ্ল্যাগ রাখা অপেক স্ট্রাকচার।", "Opaque struct wrapping an `fd`, buffer, flags, and orientation.") },
          { term: "_IOFBF / _IOLBF / _IONBF", meaning: t("ফুল বাফারড, লাইন বাফারড, এবং আনবাফারড মোড।", "Fully buffered, line-buffered, and unbuffered `setvbuf` modes.") },
          { term: "fflush vs tcflush", meaning: t("`fflush` বাফার **লেখে**; টার্মিনালের `tcflush` বাফার **মুছে ফেলে**!", "`fflush` writes buffered output; terminal `tcflush` discards unread/unwritten data.") },
          { term: "mkstemp()", meaning: t("`XXXXXX` টেমপ্লেটকে অ্যাটমিকভাবে `0600` ইউনিক ফাইলে বদলে খোলা `fd` দেয়।", "Atomically replaces `XXXXXX` and opens a private temp file.") },
          { term: "fmemopen()", meaning: t("ডিস্ক ফাইল ছাড়াই RAM বাফারের ওপর `FILE *` স্ট্রিম দেয়।", "Creates a `FILE *` backed purely by a memory buffer.") },
        ],
      },
      naiveExample: {
        heading: t("নাইভ কোড: ফাংশনের লোকাল স্ট্যাক অ্যারে `setvbuf()`-এ দেওয়া (APUE Fig 7.14!)", "Naive Code: Passing a Local Stack Array to `setvbuf()`"),
        intro: t("এই কোডটি কোনো ওয়ার্নিং ছাড়াই কম্পাইল হয় — কিন্তু `open_data()` ফিরতেই `stdio` মৃত স্ট্যাক মেমোরিতে লিখতে থাকে!", "Compiles cleanly, yet hands `stdio` a dangling pointer into a popped stack frame!"),
        lang: "c",
        code: `FILE *open_data(void) {
    FILE *fp = fopen("data.txt", "r");
    char databuf[BUFSIZ]; // stack local!
    if (!fp) return NULL;
    setvbuf(fp, databuf, _IOLBF, BUFSIZ);
    return fp; // BUG: databuf dies right here!
}`,
        output: `Silent stack corruption / garbled reads when next function runs!`,
        whyItFailed: [
          t("`open_data()` রিটার্ন করতেই `databuf` স্ট্যাক ফ্রেমটি পরবর্তী ফাংশন কল দ্বারা ওভাররাইট হয়ে যায়।", "The caller's subsequent calls reuse the stack memory backing `fp`'s buffer."),
          t("সমাধান: `setvbuf(fp, NULL, _IOLBF, BUFSIZ)` দাও (লাইব্রেরি হিপে নিজে অ্যালোকেট ও `fclose`-এ ফ্রি করবে!) বা `static`/heap বাফার নাও।", "Pass `NULL` so `stdio` manages the heap buffer lifetime automatically."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: `fgets` আংশিক লাইন চেনার কৌশল", "Step 1: Handling Lines Longer Than `fgets` Buffer"),
          explain: t("`fgets(buf, n, fp)` কখনোই `n-1` বাইটের বেশি পড়ে না — তাই দীর্ঘ লাইনে `\\n` থাকে না এবং পরের `fgets()` বাকি অংশ দেয়!", "`fgets` guarantees NUL termination and splits long lines cleanly across calls:"),
          lang: "c",
          code: `char buf[16];
while (fgets(buf, sizeof buf, stdin)) {
    size_t len = strlen(buf);
    int complete = (len > 0 && buf[len - 1] == '\\n');
    printf("[complete=%d] %s%s", complete, buf, complete ? "" : "\\n");
}`,
          output: `Never overflows regardless of 10-byte or 10-MB input lines!`,
          breakdown: [
            t("এভাবেই `gets()` ছাড়াই নিরাপদে যেকোনো দৈর্ঘ্যের ইনপুট প্রসেস করা যায় (অথবা POSIX `getline()` ব্যবহার করো!)।", "For dynamic auto-growing lines on POSIX.1-2008, `getline(&line, &cap, fp)` is even cleaner."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: `getc` ম্যাক্রোতে সাইড-ইফেক্ট সাবধানতা", "Step 2: `getc` vs `fgetc`"),
          explain: t("APUE §5.6: `getc()` ম্যাক্রো হতে পারে বলে তার আর্গুমেন্টে সাইড-ইফেক্ট দিও না; ফাংশন পয়েন্টার চাইলে `fgetc()` নাও।", "Two subtle differences between `getc` and `fgetc`:"),
          lang: "c",
          code: `int (*reader)(FILE *) = fgetc; // guaranteed real function, can take address!
/* Avoid: getc(fps[i++]) -> macro could evaluate i++ twice! */`,
          output: `Safe function pointer & single-evaluation guarantee`,
          breakdown: [
            t("মাল্টিথ্রেডেড কোডে POSIX `getc`/`fgetc` ভেতরে স্ট্রিম লক নেয় — দ্রুত সিঙ্গেল-থ্রেডেড লুপে `fgets` বা `fread` অনেক ভালো!", "Prefer `fgets`/`fread` over byte-by-byte calls to amortize stdio locking."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: `fseeko`/`ftello` — ২ GB-এর বড় ফাইল!", "Step 3: 64-bit Offsets With `fseeko`/`ftello`"),
          explain: t("পুরোনো `fseek`/`ftell` `long` ব্যবহার করে, যা ৩২-বিট সিস্টেমে ২ GB-তে ভেঙে পড়ে — POSIX **`off_t`** ভিত্তিক `fseeko`/`ftello` ব্যবহার করো!", "Prefer `off_t`-based `fseeko`/`ftello` over `long`-based `fseek`/`ftell`:"),
          lang: "c",
          code: `fseeko(fp, (off_t)0, SEEK_END);
off_t size = ftello(fp);`,
          output: `Works cleanly beyond 2 GiB on large files`,
          breakdown: [
            t("C-তে ৬৪-বিট পোর্টেবল অফসেটের জন্য `-D_FILE_OFFSET_BITS=64` ও `fseeko`/`ftello` জুটি সেরা।", "Large-file safety requires `off_t` rather than `long`."),
          ],
        },
        {
          stepTitle: t("ধাপ ৪: `fmemopen` বাইনারি ডেটা ফাঁদ (APUE §5.14)", "Step 4: Why `fmemopen(\"a\")` Dislikes Binary Data"),
          explain: t("`fmemopen` append মোডে **প্রথম `\\0` বাইট** খুঁজে সেখানে লেখে — তাই ভেতরে `0x00` থাকা বাইনারি ডেটায় ভুল পজিশন ধরে!", "`fmemopen` treats the first NUL byte as EOF in append mode:"),
          lang: "c",
          code: `/* For dynamically growing binary/text output in RAM, prefer open_memstream(): */
char *out = NULL;
size_t out_len = 0;
FILE *ms = open_memstream(&out, &out_len);
if (ms) {
    fwrite("\\x00\\x01\\x02", 1, 3, ms);
    fclose(ms); // updates out & out_len (caller must free(out)!)
    free(out);
}`,
          output: `out_len = 3 (preserves embedded NUL bytes safely!)`,
          breakdown: [
            t("`open_memstream()` অটো-গ্রো করে এবং শেষে `out_len` আপডেট করে দেয় — কেবল `free(out)` ভুলো না!", "Caller owns and must `free(out)` after `fclose(ms)`."),
          ],
        },
      ],
      symbolWarning: {
        title: t("Ch 5 `stdio` ফাঁদ", "`stdio` Traps"),
        items: [
          { symbol: "char *tmp = \"/tmp/X\"", context: t("`mkstemp(tmp)`", "`mkstemp()`"), meaning: t("`.rodata`-তে থাকায় **SIGSEGV**! অবশ্যই `char tmp[] = ...;` দাও।", "Read-only literal crashes; declare a mutable `char tmp[]` array.") },
          { symbol: "r+ / w+ switch", context: t("একই স্ট্রিমে রিড+রাইট", "Bidirectional stream"), meaning: t("রাইট→রিড-এ `fflush`/`fseek`/`rewind` ছাড়া ডেটা করাপ্ট বা পুরোনো বাফার আসে!", "Must flush or seek between writes and reads.") },
          { symbol: "open_memstream", context: t("মেমোরি স্ট্রিম", "POSIX.1-2008"), meaning: t("বাফার অটো-রিসাইজ হয়; `fclose`/`fflush`-এর আগে `out` ও `out_len` পড়ো না এবং শেষে `free(out)` করো!", "Updated on flush/close; caller must `free(out)`.") },
        ],
      },
      expressionInspector: [
        { expr: "feof(fp) vs ferror(fp)", type: "int", value: "nonzero if set", explanation: t("`fgetc()==EOF` হলে দুটোর কোনটি ঘটেছে তা আলাদা করতে লাগে।", "Always distinguish clean EOF from a real read error.") },
        { expr: "ungetc(c, fp)", type: "int", value: "1 char guaranteed", explanation: t("ISO C মাত্র **১টি** ক্যারেক্টার pushback নিশ্চিত করে (ফাইলে লেখে না, বাফারে রাখে!)।", "Only one byte of pushback is guaranteed portably.") },
        { expr: "fdopen(fd, \"w\")", type: "FILE *", value: "NO O_TRUNC!", explanation: t("`fopen(\"w\")`-এর মতো ফাইল ট্রাঙ্কেট করে না — `fd` আগেই খোলা থাকে (APUE §5.5)।", "`fdopen` never truncates an already-open descriptor.") },
      ],
      traps: [
        {
          title: t("`mkstemp()`-এ `char *` স্ট্রিং লিটারাল পাস করা", "Passing a String Literal to `mkstemp()`"),
          severity: "crash",
          lang: "c",
          incorrectCode: `char *t = "/tmp/demoXXXXXX";
int fd = mkstemp(t); // writes to .rodata!`,
          errorOutput: `Segmentation fault (core dumped)`,
          correctCode: `char t[] = "/tmp/demoXXXXXX";
int fd = mkstemp(t);`,
          explanation: t("APUE Fig 5.13-এর হুবহু বাগ — `mkstemp()` প্লেসহোল্ডার `XXXXXX` ইন-প্লেস বদলে দেয়!", "`mkstemp` mutates its template in place."),
        },
        {
          title: t("`gets()` ব্যবহার করে Stack Buffer Overflow", "Using Removed `gets()`"),
          severity: "security",
          lang: "c",
          incorrectCode: `char line[64];
gets(line); // classic 1988 Morris Internet Worm vector!`,
          errorOutput: `Stack smashing detected / remote code execution risk`,
          correctCode: `char line[64];
if (fgets(line, sizeof line, stdin)) { /* safe! */ }`,
          explanation: t("APUE §5.7: ISO C11 `gets()`-কে স্ট্যান্ডার্ড থেকেই পুরোপুরি মুছে ফেলেছে।", "`gets()` has no length parameter and is impossible to use safely."),
        },
        {
          title: t("`w+` স্ট্রিমে `fputs` করেই সরাসরি `fgets` ডাকা", "Switching Output→Input Without `fflush`/`fseek`"),
          severity: "crash",
          lang: "c",
          incorrectCode: `fputs("hi\\n", fp);
fgets(buf, sizeof buf, fp); // UB! buffered data not flushed!`,
          errorOutput: `Empty read, stale bytes, or corrupted file position`,
          correctCode: `fputs("hi\\n", fp);
fflush(fp);
rewind(fp);
fgets(buf, sizeof buf, fp);`,
          explanation: t("APUE §5.5-এর দুটি বাধ্যতামূলক নিয়ম: আউটপুট→ইনপুটে `fflush`/`fseek`/`rewind`, ইনপুট→আউটপুটে `fseek`/`rewind` (EOF ছাড়া)।", "ISO C mandates positioning/flushing between writes and reads on update streams."),
        },
      ],
      advancedDive: {
        heading: t("গভীরে: `FILE *` বনাম `write()` মেশানো ও `st_blksize`", "Deep Dive: GNU glibc Buffer Sizing & Raw fd Mixing"),
        intro: t("কেন `gcc` ও `glibc` ডিফল্টে `BUFSIZ` (8192) নয়, `st_blksize` (4096) বেছে নেয়?", "How real C libraries tune buffering behind the scenes:"),
        blocks: [
          {
            title: t("APUE Fig 5.11: বাস্তব বাফার সাইজ", "Terminal `1024` vs File `4096` (`st_blksize`)"),
            body: t("APUE Fig 5.11 দেখায় Linux-এ প্রথম I/O-তে glibc `fstat(fd)` ডেকে `st_blksize` দেখে — টার্মিনালে **1024 B** (line-buffered), আর ফাইলে **4096 B** (fully-buffered), আর `stderr` সবসময় **1 B** (unbuffered)! তবে `fp->_flags`-এর মতো ইন্টারনাল ফিল্ডে কখনো হাত দিও না — তা নন-পোর্টেবল!", "Never poke internal `FILE` struct fields; rely strictly on `setvbuf`, `fflush`, and `ferror`."),
          },
          {
            title: t("`fclose()`-এর এরর চেক করা!", "Checking `fclose()` Return Value"),
            body: t("শেষের বাফারটি ডিস্কে লেখা হয় কেবল `fclose()`-এর সময়! তাই রাইট ফাইলে `fclose(fp) == EOF` চেক না করলে 'disk full' (`ENOSPC`) চুপচাপ হারিয়ে যেতে পারে!", "Delayed writes fail at `fclose()`; always check its return on writable streams."),
          },
        ],
        checklist: [
          t("আমি `setvbuf()` সবসময় প্রথম I/O-এর আগেই ডাকি এবং স্ট্যাক বাফার রিটার্ন করি না।", "I call `setvbuf()` before any I/O and avoid returning stack-backed buffers."),
          t("আমি `getc`/`fgetc` রিটার্ন সবসময় `int`-এ রাখি ও `ferror()` চেক করি।", "I store `getc`/`fgetc` in `int` and check `ferror()`."),
          t("আমি `gets()`/`tmpnam()` কখনোই নয়, `fgets()`/`mkstemp(char[])` ব্যবহার করি।", "I use `fgets()` and `mkstemp(char[])` exclusively."),
          t("আমি রাইট স্ট্রিমে `fclose()`-এর রিটার্ন ভ্যালু চেক করি।", "I check `fclose()` errors on output streams."),
        ],
      },
      practicePrompt: {
        title: t("অনুশীলনী: `open_memstream` দিয়ে JSON/CSV লাইন বিল্ডার", "Exercise: Build a Dynamic Buffer Using `open_memstream`"),
        prompt: t(
          "`open_memstream(&buf, &len)` ব্যবহার করে ১০টি `item=i\\n` লাইন একটি মেমোরি স্ট্রিমে লেখো, `fclose()` করে `len` ও কন্টেন্ট প্রিন্ট করো, এবং শেষে `free(buf)` করে Valgrind/ASan ক্লিন প্রমাণ করো!",
          "Use POSIX `open_memstream(&buf, &len)` to format 10 lines into a dynamically grown memory buffer, close the stream, print `len` and contents, and `free(buf)` cleanly.",
        ),
        hint: t("`fclose()` করার পরেই কেবল `buf` ও `len` বৈধ এবং আপডেটেড থাকে!", "Read `buf` and `len` only after `fflush()` or `fclose()`."),
        lang: "c",
        sampleSolution: `#define _POSIX_C_SOURCE 200809L
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    char *buf = NULL;
    size_t len = 0;
    FILE *ms = open_memstream(&buf, &len);
    if (!ms) return 1;
    for (int i = 0; i < 10; i++) fprintf(ms, "item=%d\\n", i);
    if (fclose(ms) == EOF) { free(buf); return 1; }
    printf("built %zu bytes:\\n%s", len, buf);
    free(buf);
    return 0;
}`,
      },
      extraQuiz: [
        {
          id: "apue-l3-q5",
          question: t(
            "`stdio`-তে `fflush(stdout)` এবং টার্মিনাল ড্রাইভারে `tcflush(fd, TCIFLUSH)`-এর অর্থের পার্থক্য কী (APUE §5.4)?",
            "What opposite meanings does the word **flush** have in `fflush()` vs terminal `tcflush()` (APUE §5.4)?",
          ),
          options: [
            t("`fflush` বাফারের ডেটা **কার্নেলে লেখে**; `tcflush` বাফারের ডেটা **ফেলে দেয় (discard)**!", "`fflush` **writes out** buffered output; `tcflush` **discards** buffered terminal data!"),
            t("দুটোই ফাইল ডিলিট করে", "Both delete files"),
            t("দুটোই ডেটা পড়ে", "Both read stdin"),
            t("কোনো পার্থক্য নেই", "No difference"),
          ],
          correctIndex: 0,
          explanation: t("APUE §5.4 (পৃ. ১৪৫) এই দ্ব্যর্থবোধক UNIX পরিভাষাটিকে স্পষ্টভাবে চিহ্নিত করেছে!", "Same verb, opposite effects depending on the layer."),
        },
        {
          id: "apue-l3-q6",
          question: t(
            "একটি `r+` স্ট্রিমে `fgets()` দিয়ে ডেটা পড়ার পর (EOF পৌঁছানোর আগে) সরাসরি `fputs()` কল করলে ISO C কী বলে?",
            "On an `r+` update stream, what is required before calling `fputs()` right after reading (not at EOF)?",
          ),
          options: [
            t("আবার `fopen()` করা", "Calling `fopen()` again"),
            t("কোনো কিছুরই দরকার নেই", "Nothing required"),
            t("মাঝে একটি পজিশনিং কল (`fseek`, `fsetpos`, বা `rewind`) দিতে হবে!", "An intervening positioning call (`fseek`, `fsetpos`, or `rewind`)!"),
            t("`ungetc()` ডাকতে হবে", "Calling `ungetc()`"),
          ],
          correctIndex: 2,
          explanation: t("APUE §5.5 (পৃ. ১৪৯): ইনপুট→আউটপুট পরিবর্তনের মাঝে `fseek`/`fsetpos`/`rewind` বাধ্যতামূলক (নতুবা EOF ছুঁতে হবে)।", "Repositioning resynchronizes the stdio buffer with the kernel file offset."),
        },
      ],
      nextBridge: {
        text: t(
          "এবার দেখব প্রসেসের আশপাশের পরিবেশ ও শেলের সম্পর্ক: **`environ`/`putenv`, `setjmp`/`longjmp` + `volatile` রহস্য, `getrlimit`, Process Groups, Sessions (`setsid`) এবং Job Control (`SIGTTIN`/`SIGTTOU`)!**",
          "Next, explore the process environment and terminal relationships (APUE Ch 6, 7 & 9): **`putenv`, `setjmp`/`longjmp` `volatile` trap, `getrlimit`, `setsid()`, and job control!**",
        ),
        nextSlug: "apue-process-env-groups-sessions",
        nextTitle: t("Environment, Sessions ও Job Control", "Env, Sessions & Job Control"),
      },
    },
  },

  // =========================================================================
  // LESSON 354: apue-process-env-groups-sessions
  // =========================================================================
  {
    slug: "apue-process-env-groups-sessions",
    stageId: 1,
    order: 354,
    cCurriculumTier: 3,
    codeMode: "c-only",
    title: t(
      "Process Environment, Groups, Sessions ও Job Control (APUE Ch 6, 7 & 9)",
      "Process Environment, Groups, Sessions & Job Control (APUE Ch 6, 7 & 9)",
    ),
    shortTitle: t("Env, Sessions ও Job Control", "Env, Sessions & Job Control"),
    summary: t(
      "`/etc/passwd` (`getpwnam` static-buffer overwrite!), `/etc/shadow`; `atexit` LIFO, `environ` ও `putenv` স্ট্যাক-স্ট্রিং বাগ বনাম `setenv`; **`setjmp`/`longjmp` ও `-O` অপ্টিমাইজেশনে `volatile` ফাঁদ** (APUE Fig 7.13!); `getrlimit`/`setrlimit` (soft/hard limit!); এবং Process Groups, **Sessions (`setsid()` — কেন `fork()` আগে লাগে!)**, `/dev/tty`, `tcsetpgrp`, `SIGTSTP`, **`SIGTTIN` ও `SIGTTOU`**!",
      "`/etc/passwd` (`getpwnam` static-buffer trap) & `/etc/shadow`; `atexit` LIFO, `environ`, and `putenv` stack-pointer bug vs `setenv`; **`setjmp`/`longjmp` and the `-O` `volatile` register trap** (APUE Fig 7.13!); `getrlimit`/`setrlimit` soft/hard limits; and Process Groups, **Sessions (`setsid()` requires `fork()` first!)**, `/dev/tty`, `tcsetpgrp`, `SIGTSTP`, **`SIGTTIN` & `SIGTTOU`**!",
    ),
    readMinutes: 25,
    difficulty: "Advanced",
    prerequisites: ["apue-stdio-buffering-internals", "c-process-fork-exec-signals"],
    whyItMatters: t(
      "ব্যাকগ্রাউন্ডে `cat > foo &` চালালে শেল কেন `[1] + Stopped (SIGTTIN)` দেখায়? কেন একটা ডেমন বানানোর সময় `setsid()` কল করতে গিয়েই `-1` (`EPERM`) আসে? আর কেন `setjmp`/`longjmp`-এ `-O2` চালু করলেই লোকাল ভ্যারিয়েবলের মান হঠাৎ অতীতে ফিরে যায়? — এই অধ্যায়টি শেল, ডেমন ও টার্মিনাল ইন্টারনালসের আসল চাবি!",
      "Why does `cat > foo &` pause with `Stopped (SIGTTIN)`? Why does `setsid()` fail with `EPERM` if called directly? And why does `-O2` silently roll back local variables after `longjmp()`? These are the exact rules powering shells and daemons!",
    ),
    mentalModel: {
      heading: t(
        "প্রসেস থাকে Group-এ (পাইপলাইন), Group থাকে Session-এ (লগইন), আর টার্মিনাল থাকে কেবল Foreground Group-এর দখলে!",
        "Processes Form Groups (Pipelines), Groups Form Sessions (Logins), and Only One Group Owns the Terminal!",
      ),
      paragraphs: [
        t(
          "**Process Environment ও `putenv` বনাম `setenv` (APUE Ch 6–7):** `getpwnam()`/`getpwuid()` `/etc/passwd` পড়ে একটি **স্ট্যাটিক বাফার** রিটার্ন করে — তাই পরপর দুবার কল করলে প্রথমটির মান মুছে যায়! `putenv(\"FOO=bar\")` সরাসরি তোমার দেওয়া পয়েন্টারটাই `environ`-এ বসিয়ে দেয় — তাই লোকাল স্ট্যাক স্ট্রিং পাস করলে ফাংশন ফেরার পরই ড্যাংলিং পয়েন্টার! নিরাপদ উপায় হলো **`setenv()`**, যা নিজে হিপে কপি করে নেয়।",
          "**User DB & Environment (APUE Ch 6–7):** `getpwnam()`/`getpwuid()` reuse a static buffer (overwritten on the next call!). `putenv()` may store your raw pointer directly in `environ` (never pass a stack string!), whereas `setenv()` copies safely onto the heap.",
        ),
        t(
          "**`setjmp`/`longjmp` ও `volatile` জাদু (APUE Fig 7.13):** গভীর নেস্টেড এরর থেকে একবারে `main()`-এ ফিরতে `setjmp`/`longjmp` ব্যবহৃত হয়। কিন্তু `-O` চালু করলে কম্পাইলার `autoval` ও `regival`-কে **CPU রেজিস্টারে** রাখে, যা `longjmp()` পুরোনো স্ন্যাপশট দিয়ে **রোলব্যাক (`96 → 2`, `97 → 3`)** করে ফেলে! কেবল **`global`, `static` ও `volatile`** ভ্যারিয়েবল মেমোরিতে থাকে বলে সর্বশেষ মান (`95`, `98`, `99`) ধরে রাখে!",
          "**`setjmp`/`longjmp` Optimization Trap (APUE Fig 7.13):** Under `-O`, non-volatile locals live in registers and roll back to their `setjmp`-time values (`autoval: 96→2`, `regival: 97→3`)! Only `global`, `static`, and **`volatile`** variables survive in memory (`95, 98, 99`).",
        ),
        t(
          "**Resource Limits (`getrlimit`/`setrlimit`, APUE §7.11):** প্রতিটি প্রসেসের একটি **soft limit (`rlim_cur`)** ও একটি **hard limit (`rlim_max`)** থাকে। সাধারণ ইউজার soft কমাতে/বাড়াতে পারে (hard পর্যন্ত), কিন্তু hard একবার কমালে আর বাড়াতে পারে না — কেবল `root` পারে! (`RLIMIT_NOFILE`, `RLIMIT_CORE`, `RLIMIT_AS`, `RLIMIT_CPU` → `SIGXCPU`, `RLIMIT_FSIZE` → `SIGXFSZ`!)।",
          "**Resource Limits (`getrlimit`/`setrlimit`):** Soft limits (`rlim_cur`) may float up to hard limits (`rlim_max`); non-root lowering of `rlim_max` is irreversible! Exceeding `RLIMIT_CPU` fires `SIGXCPU`; exceeding `RLIMIT_FSIZE` fires `SIGXFSZ`.",
        ),
        t(
          "**Groups, Sessions & Job Control (APUE Ch 9):** শেল একটি পাইপলাইনের (`proc1 | proc2`) সব প্রসেসকে একই **Process Group** (`PGID`)-এ রাখে, যাতে `Ctrl-C` (`SIGINT`) বা `Ctrl-Z` (`SIGTSTP`) পুরো **foreground process group**-এ একসাথে যায়! নতুন সেশন বানাতে **`setsid()`** ডাকতে হয় — কিন্তু **process group leader হলে `setsid()` ব্যর্থ হয় (`EPERM`)!** তাই আগে `fork()` করে চাইল্ডে `setsid()` ডাকে (এটাই ডেমন তৈরির ১ নম্বর ধাপ!)। আর কোনো ব্যাকগ্রাউন্ড গ্রুপ টার্মিনাল থেকে পড়তে গেলে কার্নেল পাঠায় **`SIGTTIN`**, আর `stty tostop` চালু থাকলে লিখতে গেলে পাঠায় **`SIGTTOU`** — `fg` করলে শেল `tcsetpgrp()` চালিয়ে ওকে foreground-এ আনে ও `SIGCONT` পাঠায়!",
          "**Sessions & Job Control (APUE Ch 9):** Pipelines share a **Process Group**, letting `Ctrl-C`/`Ctrl-Z` hit the entire foreground job at once. **`setsid()`** creates a new session with no controlling terminal — failing if the caller is already a process-group leader (so `fork()` first!). Background reads trigger **`SIGTTIN`**; background writes (with `stty tostop`) trigger **`SIGTTOU`**. Running `fg` calls `tcsetpgrp()` + `SIGCONT`!",
        ),
      ],
      analogy: t(
        "একটা কনফারেন্স হলে একটাই মাইক্রোফোন (**controlling terminal**)। প্রতিটি টিম হলো একটা **process group** (`proc1 | proc2`)। যে টিম মঞ্চে (**foreground group**), কেবল সেই কথা বলতে ও শুনতে পারে! দর্শক সারির কেউ (**background**) মাইক নিতে চাইলেই মডারেটর (টার্মিনাল ড্রাইভার) তাকে থামিয়ে দেয় (`SIGTTIN`)!",
        "One conference hall (**session**), one microphone (**controlling terminal**). Only the team onstage (**foreground group**) receives audience input and `Ctrl-C`/`Ctrl-Z`; a backstage team trying to grab the mic gets paused by **`SIGTTIN`**!",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "APUE Fig 7.13-এ `globval = 1; autoval = 2; regival = 3; volaval = 4; statval = 5;` সেট করে `setjmp()` ডাকা হলো। পরে মানগুলো বদলে `95, 96, 97, 98, 99` করে `longjmp()` করা হলো। **`gcc -O`** দিয়ে কম্পাইল করলে `after longjmp:` কী কী মান প্রিন্ট হবে?",
        "In APUE Fig 7.13, values start at `1,2,3,4,5`, `setjmp()` is called, values change to `95,96,97,98,99`, then `longjmp()` runs. Compiled with **`gcc -O`**, what prints after `longjmp()`?",
      ),
      answer: t(
        "`globval = 95, autoval = 2, regival = 3, volaval = 98, statval = 99`! অপ্টিমাইজার `autoval` ও `regival`-কে রেজিস্টারে রাখায় `longjmp()` ওদের `2` ও `3`-এ ফিরিয়ে নেয়; কেবল মেমোরিতে থাকা `globval`, `volaval` (`volatile`!) ও `statval` `95, 98, 99` ধরে রাখে!",
        "`globval = 95, autoval = 2, regival = 3, volaval = 98, statval = 99`! Optimization placed `autoval`/`regival` in registers restored by `longjmp()`, while `global`, `static`, and `volatile` stayed in memory!",
      ),
    },
    visualizerId: "process-fork-tree",
    visualizerIntro: t(
      "`fork()`-এর পর চাইল্ড কীভাবে প্যারেন্টের `PGID` উত্তরাধিকার পায় এবং তাই `setsid()`-এ গ্রুপ লিডার না হওয়ার শর্তটি স্বয়ংক্রিয়ভাবে পূরণ হয় — প্রসেস ট্রি ভিজ্যুয়ালাইজারে মিলিয়ে দেখো।",
      "Recall `fork()` creates a new PID while inheriting parent `PGID` — guaranteeing the child is NOT a process-group leader and can safely call `setsid()`!",
    ),
    codeExample: {
      title: t(
        "`PID`/`PPID`/`PGID`/`SID`, `getrlimit`, `setenv` ও `setjmp`/`volatile` পরিদর্শক",
        "APUE Ch 7 & 9 Inspector: `PID`/`PGID`/`SID`, `setsid()` After `fork()`, `getrlimit` & `setjmp`",
      ),
      description: t(
        "একটি C17 প্রোগ্রামে নিজের `PID`/`PGID`/`SID` ও `tcgetpgrp()` দেখা, `fork()`-এর পর চাইল্ডে সফল `setsid()`, `RLIMIT_NOFILE` পড়া, এবং `volatile` বনাম সাধারণ লোকালের `longjmp()` আচরণ যাচাই!",
        "Prints current `PID`/`PGID`/`SID`/`TPGID`, proves `setsid()` succeeds inside a forked child (breaking free of the controlling terminal!), queries `RLIMIT_NOFILE`, and tests `longjmp()` with `volatile`.",
      ),
      c: {
        code: `#define _XOPEN_SOURCE 700
#include <setjmp.h>
#include <stdio.h>
#include <stdlib.h>
#include <sys/resource.h>
#include <sys/wait.h>
#include <unistd.h>

static jmp_buf env;
static int g_val;

static void jump_now(void) { longjmp(env, 1); }

int main(void) {
    // 1. Process identity & terminal foreground process group
    pid_t fg = isatty(STDIN_FILENO) ? tcgetpgrp(STDIN_FILENO) : -1;
    printf("[self] PID=%d PPID=%d PGID=%d SID=%d TPGID=%d\\n",
           (int)getpid(), (int)getppid(), (int)getpgrp(),
           (int)getsid(0), (int)fg);

    // 2. Resource limit (APUE §7.11)
    struct rlimit rl;
    if (getrlimit(RLIMIT_NOFILE, &rl) == 0) {
        printf("[rlimit] NOFILE soft=%llu hard=%llu\\n",
               (unsigned long long)rl.rlim_cur,
               (unsigned long long)rl.rlim_max);
    }

    // 3. Safe environment update (prefer setenv over putenv with stack buffers!)
    setenv("APUE_DEMO", "ok", 1);
    printf("[env] APUE_DEMO=%s\\n", getenv("APUE_DEMO"));

    // 4. setjmp/longjmp volatile demo (APUE Fig 7.13)
    int auto_v = 2;
    volatile int vol_v = 4;
    static int stat_v = 5;
    g_val = 1;
    if (setjmp(env) == 0) {
        g_val = 95; auto_v = 96; vol_v = 98; stat_v = 99;
        jump_now();
    } else {
        printf("[longjmp] glob=%d auto=%d (may be 2 with -O2!) vol=%d stat=%d\\n",
               g_val, auto_v, vol_v, stat_v);
    }

    // 5. Forked child is guaranteed NOT a process-group leader -> setsid() succeeds!
    fflush(stdout);
    pid_t child = fork();
    if (child == 0) {
        pid_t new_sid = setsid();
        printf("[child] setsid()=%d -> PID=%d PGID=%d SID=%d (no ctty!)\\n",
               (int)new_sid, (int)getpid(), (int)getpgrp(), (int)getsid(0));
        _exit(0);
    }
    waitpid(child, NULL, 0);
    return 0;
}`,
        note: t(
          "`gcc -O2` দিয়ে চালিয়ে দেখো `[longjmp] auto=2` (রোলব্যাক!) কিন্তু `vol=98`! আর `[child]`-এ `PID == PGID == SID` — মানে সে এখন একটি নতুন সেশনের নেতা এবং তার কোনো controlling terminal নেই (পরের ওয়েভ/লেসনে ডেমন তৈরির আসল ভিত্তি!)।",
          "Compile with `-O2` to see `auto` roll back to `2` while `vol` remains `98`! And inside the child, `PID == PGID == SID` confirms a fresh session leader detached from the controlling terminal.",
        ),
        runCmd: "gcc -O2 -Wall -Wextra -std=c17 apue_env_sess.c -o apue_env_sess && ./apue_env_sess",
      },
      rust: rustStub("APUE process environment, sessions and job control"),
      csharp: csharpStub("APUE process environment, sessions and job control"),
    },
    keyTakeaways: [
      {
        title: t("`setenv()` ব্যবহার করো, স্ট্যাক-পয়েন্টারসহ `putenv()` নয়", "Prefer `setenv()` Over `putenv()`"),
        detail: t(
          "`putenv()` সরাসরি তোমার পয়েন্টার `environ`-এ রাখতে পারে; স্ট্যাক স্ট্রিং দিলে ফাংশন ফেরার পর মেমোরি করাপশন!",
          "`putenv()` may retain the caller's pointer directly; `setenv()` safely copies onto the heap.",
        ),
      },
      {
        title: t("`longjmp()`-এ লোকাল ভ্যারিয়েবলকে `volatile` বানাও", "Mark Surviving Locals `volatile` Across `setjmp`"),
        detail: t(
          "অপ্টিমাইজার রেজিস্টারে রাখা লোকাল ভ্যারিয়েবল `longjmp()`-এ পুরোনো মানে ফিরে যেতে পারে (APUE Fig 7.13)।",
          "Only `global`, `static`, and `volatile` variables reliably keep their post-`setjmp` values under `-O`.",
        ),
      },
      {
        title: t("`setsid()` কল করার আগে `fork()` বাধ্যতামূলক!", "Fork Before Calling `setsid()`"),
        detail: t(
          "গ্রুপ লিডার নিজে `setsid()` ডাকলে `-1` (`EPERM`) আসে। চাইল্ড প্যারেন্টের `PGID` নিয়ে নতুন `PID` পায় বলে কখনো গ্রুপ লিডার হয় না!",
          "A child inherits parent `PGID` with a brand-new `PID`, guaranteeing it is not a process-group leader.",
        ),
      },
      {
        title: t("Job Control সিগন্যাল ত্রয়ী: `SIGTSTP`, `SIGTTIN`, `SIGTTOU`", "Job-Control Signals Protect the Terminal"),
        detail: t(
          "`Ctrl-Z` → `SIGTSTP` (foreground group); ব্যাকগ্রাউন্ড রিড → `SIGTTIN`; `stty tostop`-এ ব্যাকগ্রাউন্ড রাইট → `SIGTTOU`!",
          "Terminal driver stops background readers (`SIGTTIN`) and optional writers (`SIGTTOU`).",
        ),
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "apue-l4-q1",
        question: t(
          "একটি প্রসেস ইতিমধ্যেই একটি **Process Group Leader** (`PID == PGID`)। সে সরাসরি `setsid()` কল করলে কী ঘটবে (APUE §9.5)?",
          "If a process is already a **process-group leader** (`PID == PGID`), what happens when it calls `setsid()` (APUE §9.5)?",
        ),
        options: [
          t("এটি সফলভাবে নতুন সেশন তৈরি করে", "Creates a new session immediately"),
          t("এটি **`-1` (ত্রুটি)** ফেরত দেবে! এজন্যই আগে `fork()` করে প্যারেন্ট বেরিয়ে যায় ও চাইল্ড `setsid()` ডাকে", "It fails returning **`-1`**! That is why daemons `fork()` first and call `setsid()` inside the child"),
          t("পুরো সেশনটি কিল করে দেয়", "Kills the whole session"),
          t("`PID` বদলে `0` করে দেয়", "Sets `PID` to `0`"),
        ],
        correctIndex: 1,
        explanation: t("APUE §9.5 (পৃ. ২৯৫–২৯৬): গ্রুপ লিডারকে সেশন বদলাতে দিলে পুরোনো গ্রুপের সদস্যরা দুই সেশনে ভাগ হয়ে যেত — তাই POSIX তা নিষিদ্ধ করেছে!", "Allowing a group leader to change sessions would split one process group across two sessions."),
      },
      {
        id: "apue-l4-q2",
        question: t(
          "জব-কন্ট্রোল শেলে তুমি `cat > temp.foo &` ব্যাকগ্রাউন্ডে চালালে। `cat` যখন টার্মিনাল থেকে পড়ার চেষ্টা করে, কার্নেল কোন সিগন্যাল পাঠিয়ে তাকে থামিয়ে দেয় (APUE §9.8)?",
          "You launch `cat > temp.foo &` in the background. When `cat` tries to read stdin from the controlling terminal, which signal stops it (APUE §9.8)?",
        ),
        options: [
          t("`SIGKILL`", "`SIGKILL`"),
          t("`SIGINT`", "`SIGINT`"),
          t("`SIGHUP`", "`SIGHUP`"),
          t("`SIGTTIN`", "`SIGTTIN`"),
        ],
        correctIndex: 3,
        explanation: t("ব্যাকগ্রাউন্ড রিড → **`SIGTTIN`**; আর `stty tostop` চালু থাকলে ব্যাকগ্রাউন্ড রাইট → **`SIGTTOU`**! `fg %1` দিলে শেল `tcsetpgrp` + `SIGCONT` পাঠিয়ে চালু করে।", "Background terminal reads trigger `SIGTTIN`; optional writes trigger `SIGTTOU`."),
      },
      {
        id: "apue-l4-q3",
        question: t(
          "একটি ফাংশনের ভেতর `char kv[] = \"MODE=prod\"; putenv(kv);` লিখে ফাংশনটি রিটার্ন করলে কোন মারাত্মক বাগ হতে পারে (APUE §7.9)?",
          "Why is calling `putenv(kv)` on a local stack array `char kv[] = \"MODE=prod\";` a bug (APUE §7.9)?",
        ),
        options: [
          t("`putenv` ইনপুট স্ট্রিংটিকে বড় হাতের করে দেয়", "`putenv` uppercases the string"),
          t("`putenv` শুধু `root`-এর জন্য কাজ করে", "`putenv` is root-only"),
          t("`putenv()` **স্ট্রিংটি কপি না করে সরাসরি পয়েন্টারটিই `environ`-এ রাখতে পারে** — ফাংশন ফেরার পর তা ড্যাংলিং স্ট্যাক মেমোরি হয়ে যায়!", "`putenv()` may store the raw pointer directly inside `environ`, leaving a dangling stack pointer after return!"),
          t("এতে এনভায়রনমেন্ট পুরোপুরি মুছে যায়", "Clears the entire environment"),
        ],
        correctIndex: 2,
        explanation: t("APUE §7.9 (পৃ. ২১২): **`setenv(\"MODE\", \"prod\", 1)`** ব্যবহার করো — এটি সবসময় নিরাপদ মেমোরি অ্যালোকেট করে কপি রাখে।", "Always prefer `setenv()` for local/dynamic strings."),
      },
      {
        id: "apue-l4-q4",
        question: t(
          "একজন সাধারণ নন-রুট প্রসেস `setrlimit(RLIMIT_NOFILE, &rl)` দিয়ে তার **`rlim_max` (hard limit)** `1048576` থেকে কমিয়ে `512` করল। সে কি পরে আবার সেটি বাড়িয়ে `1024` করতে পারবে (APUE §7.11)?",
          "A non-root process lowers its **`rlim_max` (hard limit)** for `RLIMIT_NOFILE` from `1048576` to `512`. Can it raise it back to `1024` later (APUE §7.11)?",
        ),
        options: [
          t("**না** — সাধারণ ইউজারের জন্য hard limit কমানো **অপরিবর্তনীয় (irreversible)**; কেবল `root` বাড়াতে পারে!", "**No** — lowering a hard limit is **irreversible** for non-root processes; only superuser may raise it!"),
          t("হ্যাঁ, যেকোনো সময় `1048576` পর্যন্ত বাড়াতে পারে", "Yes, anytime back up to 1048576"),
          t("হ্যাঁ, তবে `fork()`-এর পর", "Yes, after calling `fork()`"),
          t("`setrlimit` শুধু soft limit বদলায়", "`setrlimit` ignores `rlim_max`"),
        ],
        correctIndex: 0,
        explanation: t("APUE §7.11 (পৃ. ২২১): স্যান্ডবক্সিংয়ে এই নিয়মটি দারুণ কাজের — কমিয়ে ফেললে আর প্রসেস নিজে ক্ষমতা ফিরে পেতে পারে না!", "Irreversible hard-limit reduction is a core POSIX sandboxing building block."),
      },
    ],
    furtherReading: [
      {
        title: "Advanced Programming in the UNIX Environment, 3e (APUE)",
        author: "W. Richard Stevens & Stephen A. Rago",
        section: t(
          "Ch 6 §6.2–6.3 (বই পৃ. ১৭৭–১৮২; PDF পৃ. ২১১–২১৬), Ch 7 §7.9–7.11 (বই পৃ. ২১০–২২৫; PDF পৃ. ২৪৪–২৫৯), Ch 9 §9.4–9.9 (বই পৃ. ২৯৩–৩০৫; PDF পৃ. ৩২৭–৩৩৯)",
          "Ch 6 §6.2–6.3 (book pp. 177–182; PDF pp. 211–216), Ch 7 §7.9–7.11 (pp. 210–225; PDF pp. 244–259), Ch 9 §9.4–9.9 (pp. 293–305; PDF pp. 327–339)",
        ),
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে: ৫টি APUE Ch 7 & 9 শব্দ", "Before You Start: 5 Env & Session Terms"),
        intro: t("টার্মিনাল ও ডেমনের মাঝের সেতু বোঝার ৫টি চাবি।", "Key abstractions linking shells, jobs, and daemons."),
        terms: [
          { term: "Process Group (PGID)", meaning: t("পাইপলাইনের মতো একগুচ্ছ প্রসেস যাতে একসাথে `SIGINT`/`SIGTSTP` পাঠানো যায়।", "Collection of processes targeted together by terminal signals and `waitpid`.") },
          { term: "Session (`setsid`)", meaning: t("এক বা একাধিক process group-এর সংগ্রহ, যার সর্বোচ্চ একটি controlling terminal থাকে।", "Collection of process groups tied to at most one controlling terminal.") },
          { term: "/dev/tty", meaning: t("`stdin`/`stdout` রিডাইরেক্ট হলেও বর্তমান কন্ট্রোলিং টার্মিনালে কথা বলার বিশেষ পথ (যেমন পাসওয়ার্ড রিড)।", "Kernel synonym for the process's controlling terminal regardless of redirection.") },
          { term: "tcsetpgrp()", meaning: t("শেল এটি ডেকে কোন process group-টি এখন foreground-এ থাকবে তা টার্মিনাল ড্রাইভারকে বলে দেয়।", "Assigns the foreground process group owning a controlling terminal.") },
          { term: "soft vs hard rlimit", meaning: t("`rlim_cur` বর্তমান সীমা; `rlim_max` তার সর্বোচ্চ ছাদ (নন-রুট বাড়াতে পারে না)।", "`rlim_cur` is active limit; `rlim_max` is the ceiling only root can raise.") },
        ],
      },
      naiveExample: {
        heading: t("নাইভ কোড: `getpwnam()` দুবার ডেকে তুলনা!", "Naive Code: Calling `getpwnam()` Twice and Comparing Pointers"),
        intro: t("APUE §6.2: `getpwnam()`/`getpwuid()` সাধারণত ভেতরে **একটাই static struct** ব্যবহার করে!", "Second call silently overwrites the first call's static struct!"),
        lang: "c",
        code: `struct passwd *root = getpwnam("root");
struct passwd *me   = getpwnam("nobody");
printf("root uid=%d, me uid=%d\\n", (int)root->pw_uid, (int)me->pw_uid);`,
        output: `root uid=65534, me uid=65534   // BOTH point to the same static buffer!`,
        whyItFailed: [
          t("দ্বিতীয় `getpwnam(\"nobody\")` প্রথম কলটির স্ট্যাটিক বাফার ওভাররাইট করে ফেলেছে।", "`getpwnam()` is non-reentrant and reuses static internal storage."),
          t("সমাধান: মানগুলো আগেই কপি করে নাও অথবা থ্রেড-সেফ **`getpwnam_r()`** ব্যবহার করো!", "Copy fields immediately or use reentrant `getpwnam_r()`."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: `atexit()` LIFO ক্রম (APUE §7.3)", "Step 1: `atexit()` Runs in Reverse Order"),
          explain: t("একটি ফাংশনকে শেষ নিবন্ধিত করলে সেটি সবার আগে চলে — ঠিক স্ট্যাকের মতো!", "Handlers fire strictly LIFO upon `exit()` or returning from `main()`:"),
          lang: "c",
          code: `atexit(cleanup_first);
atexit(cleanup_second);
/* On normal exit(): cleanup_second() runs BEFORE cleanup_first()! */`,
          output: `second -> first`,
          breakdown: [
            t("সাবধান: `_exit()` ডাকলে `atexit()` হ্যান্ডলার ও `stdio` ফ্লাশ কোনোটাই চলে না!", "`_exit()` bypasses both `atexit()` handlers and stdio buffer flushing."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: `Ctrl-C` পুরো Foreground Group-এ পৌঁছায়", "Step 2: Pipeline Signals Hit the Group"),
          explain: t("`ps -o pid,pgid,sid,tpgid,comm | cat` — দেখবে `ps` ও `cat` দুজনেরই একই `PGID == TPGID`!", "Try it in your terminal right now!"),
          lang: "c",
          code: `// Shell command:
//   ps -o pid,pgid,sid,tpgid,comm | cat
// Output (conceptual):
//   PID   PGID  SID  TPGID COMMAND
//   1010  1010  900  1010  ps
//   1011  1010  900  1010  cat`,
          output: `Pressing Ctrl-C sends SIGINT to process group -1010 (both ps & cat)!`,
          breakdown: [
            t("শেল নিজেই `900` গ্রুপে থাকে; তাই `Ctrl-C` শেলকে মারে না, শুধু `1010` গ্রুপটিকে মারে!", "`kill(-pgid, sig)` delivers a signal to every process in that group."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: `/dev/tty` দিয়ে রিডাইরেক্টের মাঝেও পাসওয়ার্ড পড়া", "Step 3: Talking Directly to `/dev/tty`"),
          explain: t("`crypt < salaries | lpr`-এর মতো পাইপলাইনে `stdin` ফাইল হলেও **`/dev/tty`** সরাসরি টার্মিনাল খুলে দেয়!", "Open `/dev/tty` when you must interact with the user even under redirected stdio:"),
          lang: "c",
          code: `int tty = open("/dev/tty", O_RDWR);
/* If this fails (ENXIO), the process has NO controlling terminal (e.g. daemon)! */`,
          output: `Returns fd to controlling terminal, or -1 if detached`,
          breakdown: [
            t("ডেমন প্রসেসের কোনো controlling terminal নেই বলে `/dev/tty` খোলা ব্যর্থ হয়!", "Detached daemons fail to open `/dev/tty`."),
          ],
        },
        {
          stepTitle: t("ধাপ ৪: `RLIMIT_CORE = 0` ও `RLIMIT_AS` স্যান্ডবক্স", "Step 4: Basic Resource Sandboxing"),
          explain: t("সিক্রেট কি-যুক্ত প্রোগ্রামে কোর-ডাম্প বন্ধ করতে `RLIMIT_CORE = 0` সেট করা প্রোডাকশন স্ট্যান্ডার্ড!", "Prevent secret memory leaks to disk core files:"),
          lang: "c",
          code: `struct rlimit zero = { 0, 0 };
setrlimit(RLIMIT_CORE, &zero);`,
          output: `Core dumps disabled irreversibly (hard=0) for this process & children`,
          breakdown: [
            t("একইভাবে `RLIMIT_CPU` পেরোলে **`SIGXCPU`** ও `RLIMIT_FSIZE` পেরোলে **`SIGXFSZ`** সিগন্যাল আসে!", "Resource limits guard against runaway CPU or disk usage."),
          ],
        },
      ],
      symbolWarning: {
        title: t("APUE Ch 7 & 9 ফাঁদ", "Env & Session Traps"),
        items: [
          { symbol: "putenv(stack)", context: t("`<stdlib.h>`", "Environment"), meaning: t("পয়েন্টার কপি নাও হতে পারে — ড্যাংলিং স্ট্যাক UB! সর্বদা `setenv()` নাও।", "Use `setenv()` for automatic heap copy.") },
          { symbol: "O_NOCTTY", context: t("`open(\"/dev/ttyS0\", ...)`", "Terminals"), meaning: t("সেশন লিডার কোনো টার্মিনাল ডিভাইস খুললে সেটি যেন দুর্ঘটনাবশত controlling terminal না হয়ে যায়!", "Prevents opening a tty from unintentionally becoming the controlling terminal.") },
          { symbol: "TPGID", context: t("`ps -o tpgid`", "Terminal attribute"), meaning: t("এটি প্রসেসের নয়, **controlling terminal-এর** অ্যাট্রিবিউট — ডেমনে `0` বা `-1` দেখায়!", "Belongs to the terminal driver, not the process.") },
        ],
      },
      expressionInspector: [
        { expr: "getsid(0)", type: "pid_t", value: "session leader PID", explanation: t("বর্তমান প্রসেসের সেশন নেতার PGID/SID ফিরিয়ে দেয়।", "`0` queries the calling process's own session.") },
        { expr: "tcgetpgrp(STDIN_FILENO)", type: "pid_t", value: "foreground PGID", explanation: t("এই টার্মিনালে বর্তমানে কোন গ্রুপ foreground-এ আছে তা জানায়।", "Returns the foreground process group owning `fd`.") },
        { expr: "setjmp(env) != 0", type: "bool", value: "came from longjmp", explanation: t("সরাসরি কল দিলে `0`, আর `longjmp(env, val)` থেকে ফিরলে অশূন্য মান!", "`0` on setup; nonzero upon nonlocal jump return.") },
      ],
      traps: [
        {
          title: t("সিগন্যাল হ্যান্ডলারে সাধারণ `longjmp()` (মাস্ক রিস্টোর হয় না!)", "Using `longjmp()` Instead of `siglongjmp()` From Signal Handlers"),
          severity: "crash",
          lang: "c",
          incorrectCode: `static void handler(int s) { longjmp(env, 1); /* signal stays blocked on BSD/POSIX! */ }`,
          errorOutput: `Future occurrences of signal silently remain blocked forever`,
          correctCode: `/* Use sigsetjmp(senv, 1) and siglongjmp(senv, 1) to save/restore signal mask! */`,
          explanation: t("APUE §10.15: পোর্টেবলভাবে সিগন্যাল মাস্ক ফিরিয়ে আনতে `sigsetjmp`/`siglongjmp` ব্যবহার করো।", "Standard `longjmp` does not portably restore blocked signal masks."),
        },
        {
          title: t("`getpwnam()`-কে মাল্টিথ্রেডেড বা ডাবল-কলে ব্যবহার", "Sharing `getpwnam()` Static Storage"),
          severity: "security",
          lang: "c",
          incorrectCode: `struct passwd *a = getpwnam(u1), *b = getpwnam(u2);
if (a->pw_uid == b->pw_uid) grant_admin(); // ALWAYS TRUE!`,
          errorOutput: `Authentication bypass: a == b always compares u2 with u2!`,
          correctCode: `/* Copy pw_uid immediately, or use getpwnam_r() with caller buffer! */`,
          explanation: t("উভয় পয়েন্টার একই স্ট্যাটিক বাফারে থাকে — `a->pw_uid == b->pw_uid` সর্বদা `true` হয়ে যাবে!", "Both pointers alias the exact same static buffer — catastrophic in auth checks!"),
        },
        {
          title: t("`longjmp()`-এর সাথে নন-`volatile` লোকাল পরিবর্তন", "Relying on Non-Volatile Locals Across `longjmp()`"),
          severity: "perf",
          lang: "c",
          incorrectCode: `int retries = 0;
if (setjmp(env) != 0) { if (++retries > 3) return -1; } // may loop forever under -O2!`,
          errorOutput: `Infinite retry loop under gcc -O2: retries keeps resetting to 0!`,
          correctCode: `volatile int retries = 0; // stays in memory across longjmp!`,
          explanation: t("`-O2`-তে `retries` রেজিস্টারে বসে প্রতি `longjmp()`-এ `0` হয়ে যায় — অসীম লুপ! `volatile` বাধ্যতামূলক।", "Without `volatile`, retry counters can reset to 0 on every jump under `-O2`."),
        },
      ],
      advancedDive: {
        heading: t("গভীরে: Orphaned Process Groups ও Modern Containers", "Deep Dive: Orphaned Process Groups & `setsid` in Real Linux"),
        intro: t("`ssh` সেশন হঠাৎ বন্ধ হলে ব্যাকগ্রাউন্ডে থাকা প্রসেসগুলোর কী হয়?", "How POSIX prevents stopped jobs from hanging forever on disconnect:"),
        blocks: [
          {
            title: t("Orphaned Process Group (APUE §9.10)", "When the Parent Shell Exits"),
            body: t("প্যারেন্ট শেল মরে গেলে যদি কোনো থামানো (`SIGTSTP`) প্রসেস গ্রুপ অনাথ হয়ে পড়ে, তাকে `fg` করার আর কেউ থাকবে না! তাই POSIX নিয়ম: অনাথ গ্রুপে কোনো থামানো প্রসেস থাকলে কার্নেল সাথে সাথে পুরো গ্রুপকে **`SIGHUP`** তারপর **`SIGCONT`** পাঠায় — যাতে প্রসেসটি চিরতরে ঝুলে না থাকে (এইজন্যই `nohup` `SIGHUP` উপেক্ষা করে!)।", "If a disconnecting shell leaves a stopped orphaned group, POSIX delivers `SIGHUP` + `SIGCONT` so jobs never remain stranded permanently."),
          },
          {
            title: t("`/etc/shadow` (APUE §6.3)", "Why Encrypted Passwords Left `/etc/passwd`"),
            body: t("`ls -l` চালাতে সবারই `/etc/passwd` পড়ার দরকার হয় — তাই পাসওয়ার্ড হ্যাশগুলো ওখানে রাখা বিশাল নিরাপত্তা ঝুঁকি ছিল। আধুনিক UNIX সব হ্যাশ **`/etc/shadow`**-তে (`0600` বা `0640 root:shadow`) রাখে এবং `/etc/passwd`-তে শুধু `x` বসিয়ে রাখে!", "Moving password hashes to root-only `/etc/shadow` lets world-readable `/etc/passwd` keep mapping UIDs to names safely."),
          },
        ],
        checklist: [
          t("আমি এনভায়রনমেন্ট সেট করতে `putenv(stack)` নয়, `setenv()` ব্যবহার করি।", "I use `setenv()` instead of passing stack strings to `putenv()`."),
          t("`setjmp`/`longjmp`-এর মধ্যে বদলানো লোকালে `volatile` দিই।", "I mark locals mutated across `setjmp`/`longjmp` as `volatile`."),
          t("আমি জানি `setsid()`-এর আগে কেন `fork()` করতে হয়।", "I know why `fork()` precedes `setsid()` to guarantee non-leader status."),
          t("আমি `SIGTSTP`, `SIGTTIN`, ও `SIGTTOU` এবং `getpwnam()` static-buffer ফাঁদ বুঝি।", "I understand job-control signals and `getpwnam()` aliasing hazards."),
        ],
      },
      practicePrompt: {
        title: t("অনুশীলনী: `gcc -O0` বনাম `gcc -O2`-এ `longjmp` পরীক্ষা", "Exercise: Reproduce APUE Fig 7.13 Under `-O0` vs `-O2`"),
        prompt: t(
          "উপরের `apue_env_sess.c` প্রোগ্রামটি প্রথমে `gcc -O0` এবং তারপর `gcc -O2` দিয়ে কম্পাইল ও রান করো। `auto_v` এবং `vol_v`-এর আউটপুট পার্থক্যটা নোট করো — এবং চাইল্ডে `setsid()` কল করার আগে ও পরে `getpgrp()`/`getsid(0)` মেলাও!",
          "Compile and run `apue_env_sess.c` with both `-O0` and `-O2`, compare `auto_v` vs `vol_v`, and verify the forked child transitions to `PID == PGID == SID` with `setsid()`.",
        ),
        hint: t("চাইল্ডের ভেতরে `setsid()` সফল হওয়ার পর `open(\"/dev/tty\", O_RDWR)` করে দেখো `-1` (`ENXIO`) আসে কি না!", "Open `/dev/tty` inside the child after `setsid()` and confirm it fails with `ENXIO`!"),
        lang: "c",
        sampleSolution: `#define _XOPEN_SOURCE 700
#include <errno.h>
#include <fcntl.h>
#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    pid_t c = fork();
    if (c == 0) {
        printf("before setsid: pgid=%d sid=%d\\n", (int)getpgrp(), (int)getsid(0));
        setsid();
        int tty = open("/dev/tty", O_RDWR);
        printf("after setsid:  pgid=%d sid=%d /dev/tty=%d errno=%d\\n",
               (int)getpgrp(), (int)getsid(0), tty, errno);
        _exit(0);
    }
    waitpid(c, NULL, 0);
    return 0;
}`,
      },
      extraQuiz: [
        {
          id: "apue-l4-q5",
          question: t(
            "`stdout` কোনো ফাইলে রিডাইরেক্ট থাকা অবস্থায় (`./app > out.txt`) পাসওয়ার্ড পড়ার জন্য প্রোগ্রাম কোন স্পেশাল ফাইলটি খোলে (APUE §9.6)?",
            "Even when stdin/stdout are redirected in a pipeline (`crypt < data | lpr`), which special path opens the controlling terminal (APUE §9.6)?",
          ),
          options: [
            t("`/dev/null`", "`/dev/null`"),
            t("**`/dev/tty`**", "**`/dev/tty`**"),
            t("`/etc/shadow`", "`/etc/shadow`"),
            t("`/proc/self/fd/0`", "`/proc/self/fd/0`"),
          ],
          correctIndex: 1,
          explanation: t("APUE §9.6 (পৃ. ২৯৮): `/dev/tty` হলো বর্তমান সেশনের controlling terminal-এর কার্নেল সমার্থক নাম (ডেমনের জন্য এটি ব্যর্থ হয়)।", "`/dev/tty` always resolves to the session's controlling terminal if one exists."),
        },
        {
          id: "apue-l4-q6",
          question: t(
            "`getpwnam(\"alice\")` এবং `getpwnam(\"bob\")` পরপর ডেকে দুটির রিটার্ন পয়েন্টার `a` ও `b` রেখে `a->pw_uid` পড়লে কোন সমস্যা হয় (APUE §6.2)?",
            "Calling `a = getpwnam(\"alice\"); b = getpwnam(\"bob\");` and then reading `a->pw_uid` hits which classic APUE §6.2 bug?",
          ),
          options: [
            t("`b` `NULL` হয়ে যায়", "`b` returns `NULL`"),
            t("কম্পাইল হয় না", "Fails to compile"),
            t("`a` ও `b` একই `static` স্ট্রাক্টে পয়েন্ট করে", "`a` still shows Alice forever"),
            t("`getpwnam()` সাধারণত **একটিই static struct ওভাররাইট করে**, তাই `a->pw_uid` এখন **Bob-এর UID** দেখাবে!", "`getpwnam()` reuses one **static struct**, so `a->pw_uid` is silently overwritten with **Bob's UID**!"),
          ],
          correctIndex: 3,
          explanation: t("মান সাথে সাথে কপি করে রাখো অথবা থ্রেড-সেফ **`getpwnam_r()`** ব্যবহার করো!", "Copy fields right away or use `getpwnam_r()`."),
        },
      ],
      nextBridge: {
        text: t(
          "এখন তোমার হাতে `fork()`, `setsid()`, `umask()`, ও `getrlimit()` — পরের লেসনে এই সবগুলো একত্র করে বানাবো একটি সত্যিকারের **UNIX Daemon Process (`syslog`, Double-Fork, PID Lockfile ও `SIGHUP` Reload)**!",
          "You now own every ingredient (`fork`, `setsid`, `umask`, `rlimit`) to build a real production **UNIX Daemon** (`double-fork`, `syslog`, single-instance PID lockfile, `SIGHUP` reload)!",
        ),
        nextSlug: "apue-daemons-syslog-single-instance",
        nextTitle: t("Daemons, `syslog` ও PID Lockfile", "Daemons & Single-Instance Locks"),
      },
    },
  },
];
