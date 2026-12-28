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

export const C_TIER3_LESSONS: LessonData[] = [
  // =========================================================================
  // LESSON 53: Kernel File Descriptors
  // =========================================================================
  {
    slug: "c-posix-file-descriptors",
    stageId: 1,
    order: 53,
    cCurriculumTier: 3,
    codeMode: "c-only",
    title: t(
      "Kernel File Descriptors: `read`/`write`, Short I/O, `EINTR`, `dup2` ও `fcntl`",
      "Kernel File Descriptors: `read`/`write`, Short I/O, `EINTR`, `dup2` & `fcntl`",
    ),
    shortTitle: t("POSIX File Descriptors", "POSIX File Descriptors"),
    summary: t(
      "কার্নেল কীভাবে ফাইল, পাইপ ও সকেটকে একটাই ছোট পূর্ণসংখ্যায় (fd) প্রকাশ করে; কেন `read`/`write` কম বাইট ফেরত দিতে পারে; `EINTR` রি-ট্রাই লুপ; `dup2` দিয়ে রিডাইরেক্ট; `fcntl` দিয়ে `O_NONBLOCK`/`FD_CLOEXEC`; এবং unbuffered syscall বনাম buffered `stdio`।",
      "How the kernel exposes files, pipes and sockets as one small integer (fd); why `read`/`write` may move fewer bytes than asked; `EINTR` retry loops; redirection with `dup2`; `O_NONBLOCK`/`FD_CLOEXEC` via `fcntl`; and unbuffered syscalls versus buffered `stdio`.",
    ),
    readMinutes: 24,
    difficulty: "Advanced",
    prerequisites: ["c-build-make-cmake", "c-file-io-cli-args"],
    whyItMatters: t(
      "ওয়েব সার্ভার, শেল, ডাটাবেস — সবকিছুর নিচে একই কাঠামো: প্রসেসের fd টেবিল। `write` এর রিটার্ন ভ্যালু উপেক্ষা করলে নেটওয়ার্কে অর্ধেক ডেটা যায়, `O_CLOEXEC` ভুললে সিক্রেট ফাইল চাইল্ড প্রসেসে লিক হয়। এই লেভেলের বাগ টেস্টে ধরা পড়ে না, প্রোডাকশনে লোডের নিচে ধরা পড়ে।",
      "Web servers, shells and databases all sit on the same structure: the per-process fd table. Ignoring the return value of `write` sends half a message over a network, and forgetting `O_CLOEXEC` leaks secret files into children. These bugs pass tests and appear only under production load.",
    ),
    mentalModel: {
      heading: t(
        "fd হলো প্রসেসের টেবিলের ইনডেক্স, ফাইল নিজে নয়",
        "An fd Is an Index Into a Per-Process Table, Not the File Itself",
      ),
      paragraphs: [
        t(
          "প্রতিটি প্রসেসের একটি fd টেবিল আছে। `0` = stdin, `1` = stdout, `2` = stderr। `open()` সবসময় সবচেয়ে ছোট খালি ইনডেক্স ফেরত দেয় — এই নিয়মের ওপরেই `dup2` ও শেল রিডাইরেক্টের পুরো কৌশল দাঁড়িয়ে আছে। টেবিলের প্রতিটি ঘর কার্নেলের একটি 'open file description' (অফসেট + ফ্ল্যাগ সহ) এর দিকে পয়েন্ট করে।",
          "Every process owns an fd table: `0` = stdin, `1` = stdout, `2` = stderr. `open()` always returns the lowest unused index — the rule that makes `dup2` and shell redirection work. Each slot points to a kernel open file description that holds the offset and status flags.",
        ),
        t(
          "`read(fd, buf, n)` এর অর্থ 'সর্বোচ্চ n বাইট দাও', 'ঠিক n বাইট দাও' নয়। পাইপ, সকেট, টার্মিনালে কম বাইট ফেরত আসা স্বাভাবিক (short read)। `write` ও পূর্ণ বাফারে কম লিখতে পারে (short write)। আর সিগন্যাল এসে পড়লে slow syscall `-1` ফেরত দিয়ে `errno = EINTR` সেট করে — ব্যর্থতা নয়, শুধু 'আবার চেষ্টা করো'।",
          "`read(fd, buf, n)` means 'give me at most n bytes', never 'exactly n'. Pipes, sockets and terminals routinely return fewer (short read). `write` can also write less (short write). If a signal arrives, a slow syscall returns `-1` with `errno = EINTR` — not a failure, just 'try again'.",
        ),
        t(
          "`stdio` (`printf`, `fopen`) আসলে user-space বাফার যা শেষে `write` কল করে। পাইপে আউটপুট গেলে `stdout` ফুল-বাফারড হয়, তাই `printf` ও সরাসরি `write(1, …)` মেশালে ক্রম উল্টে যায়।",
          "`stdio` (`printf`, `fopen`) is a user-space buffer that eventually calls `write`. When stdout is a pipe it becomes fully buffered, so mixing `printf` with a direct `write(1, ...)` reorders output.",
        ),
      ],
      analogy: t(
        "fd হলো রেস্টুরেন্টের টোকেন নম্বর: নম্বরটা ছোট, কিন্তু কাউন্টারের পেছনে আসল অর্ডার (অফসেট, মোড) আছে। `dup2` মানে দুটি টোকেন একই অর্ডারের দিকে ধরিয়ে দেওয়া।",
        "An fd is a restaurant ticket number: tiny on its own, but behind the counter sits the real order (offset, mode). `dup2` hands out a second ticket pointing to the same order.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "আগে একটু অনুমান করো: `printf(\"A\\n\"); write(1, \"B\\n\", 2);` কোডটি যদি টার্মিনালে না চালিয়ে পাইপ দিয়ে `./a.out | cat` হিসেবে চালাও, তাহলে স্ক্রিনে কোনটি আগে আসবে—`A` নাকি `B`?",
        "Predict first: if `printf(\"A\\n\"); write(1, \"B\\n\", 2);` runs through a pipe as `./a.out | cat` instead of directly on a terminal, which prints first—`A` or `B`?",
      ),
      answer: t(
        "`B` তারপর `A`। পাইপে `stdout` ফুল-বাফারড; `A` বাফারে থেকে যায় আর `exit`-এর সময় flush হয়, কিন্তু `write` সঙ্গে সঙ্গে কার্নেলে যায়।",
        "`B` then `A`. Stdout is fully buffered on a pipe; `A` stays in the buffer until exit flushes it, while `write` goes to the kernel immediately.",
      ),
    },
    visualizerId: "virtual-memory",
    visualizerIntro: t(
      "ভার্চুয়াল মেমরির মতোই fd একটি ইনডেক্স যা কার্নেলের গোপন অবজেক্টে অনুবাদ হয়। ইনডেক্স → কার্নেল স্ট্রাকচার ম্যাপিংটি লক্ষ করো।",
      "Like virtual memory, an fd is an index the kernel translates into a hidden object. Watch the index → kernel-structure mapping.",
    ),
    codeExample: {
      title: t("Robust `write_all` / `read_full` এবং `fsync`", "Robust `write_all` / `read_full` with `fsync`"),
      description: t(
        "short I/O ও `EINTR` সামলানো দুটি হেল্পার, `O_CLOEXEC` সহ ফাইল তৈরি, `fsync` এবং পড়ে যাচাই।",
        "Two helpers that survive short I/O and `EINTR`, a file created with `O_CLOEXEC`, `fsync`, then read back and verified.",
      ),
      c: {
        code: `#define _POSIX_C_SOURCE 200809L
#include <errno.h>
#include <fcntl.h>
#include <stdio.h>
#include <string.h>
#include <unistd.h>

// Write exactly n bytes or fail. Survives short writes and EINTR.
static ssize_t write_all(int fd, const void *buf, size_t n) {
    const char *p = buf;
    size_t left = n;
    while (left > 0) {
        ssize_t w = write(fd, p, left);
        if (w < 0) {
            if (errno == EINTR) continue;
            return -1;
        }
        p += (size_t)w;
        left -= (size_t)w;
    }
    return (ssize_t)n;
}

// Read until n bytes or EOF. Returns bytes read, or -1 on error.
static ssize_t read_full(int fd, void *buf, size_t n) {
    char *p = buf;
    size_t got = 0;
    while (got < n) {
        ssize_t r = read(fd, p + got, n - got);
        if (r < 0) {
            if (errno == EINTR) continue;
            return -1;
        }
        if (r == 0) break; // EOF
        got += (size_t)r;
    }
    return (ssize_t)got;
}

int main(void) {
    const char *path = "fd_demo.txt";
    const char msg[] = "alpha\\nbeta\\n";

    int fd = open(path, O_WRONLY | O_CREAT | O_TRUNC | O_CLOEXEC, 0644);
    if (fd < 0) { perror("open"); return 1; }
    if (write_all(fd, msg, sizeof msg - 1) < 0 || fsync(fd) < 0) {
        perror("write/fsync");
        close(fd);
        return 1;
    }
    if (close(fd) < 0) { perror("close"); return 1; }
    printf("wrote+synced %zu bytes\\n", sizeof msg - 1);

    fd = open(path, O_RDONLY | O_CLOEXEC);
    if (fd < 0) { perror("reopen"); return 1; }
    char buf[32];
    ssize_t n = read_full(fd, buf, sizeof buf - 1);
    close(fd);
    if (n < 0) { perror("read"); return 1; }
    buf[n] = '\\0';
    printf("read %zd bytes\\n", n);

    char *nl = strchr(buf, '\\n');
    if (nl) *nl = '\\0';
    printf("first line: %s\\n", buf);
    unlink(path);
    return 0;
}`,
        note: t(
          "`sizeof msg - 1` স্ট্রিং লিটারালের শেষের নাল বাইট বাদ দেয়; `close` এর রিটার্নও চেক করা হয়েছে কারণ NFS-এ দেরিতে লেখার ত্রুটি এখানেই ধরা পড়ে।",
          "`sizeof msg - 1` drops the trailing NUL byte; `close` is checked too because delayed write errors on NFS surface there.",
        ),
        runCmd: "gcc -Wall -Wextra -pthread -std=c17 fd_demo.c -o fd_demo && ./fd_demo",
      },
      rust: rustStub("File descriptors"),
      csharp: csharpStub("File descriptors"),
    },
    keyTakeaways: [
      {
        title: t("`read`/`write` এর রিটার্ন ভ্যালু সবসময় ব্যবহার করো", "Always Consume the Return Value of `read`/`write`"),
        detail: t(
          "রিটার্ন মানে 'সত্যিই কত বাইট সরেছে'। লুপ ছাড়া `write(fd, buf, n)` লিখলে নেটওয়ার্ক/পাইপে ডেটা কাটা পড়বে।",
          "The return value is how many bytes truly moved. Calling `write(fd, buf, n)` without a loop truncates data on networks and pipes.",
        ),
      },
      {
        title: t("`EINTR` ত্রুটি নয়, রি-ট্রাই", "`EINTR` Means Retry, Not Fail"),
        detail: t(
          "সিগন্যাল হ্যান্ডলার ইনস্টল থাকলে `read`/`write`/`accept` যেকোনো সময় `EINTR` দিতে পারে। লুপে `continue` করো।",
          "With signal handlers installed, `read`/`write`/`accept` can return `EINTR` anytime. `continue` in the loop.",
        ),
      },
      {
        title: t("`dup2` দিয়ে রিডাইরেক্ট, `O_CLOEXEC` দিয়ে লিক বন্ধ", "Redirect with `dup2`, Stop Leaks with `O_CLOEXEC`"),
        detail: t(
          "`dup2(old, new)` নির্দিষ্ট ইনডেক্সে fd কপি করে। `exec` এর পরও যে fd খোলা থাকা উচিত নয় তাতে `FD_CLOEXEC` দাও।",
          "`dup2(old, new)` copies an fd to a chosen slot. Set `FD_CLOEXEC` on every fd that must not survive `exec`.",
        ),
      },
      {
        title: t("stdio বাফার ও raw syscall মেশাবে না", "Do Not Mix stdio Buffers With Raw Syscalls"),
        detail: t(
          "একই fd-তে `printf` ও `write` মেশালে ক্রম ভাঙে; হয় একটির ওপর থাকো, নয় `fflush` দাও।",
          "Mixing `printf` and `write` on the same fd breaks ordering; stay on one layer or call `fflush`.",
        ),
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "c-t3-l1-q1",
        question: t(
          "একটি প্রসেসে fd `0,1,2` খোলা। `close(0); int f = open(\"x.txt\", O_RDONLY);` — `f` এর মান কত হবে (সফল ধরে)?",
          "A process has fds `0,1,2` open. After `close(0); int f = open(\"x.txt\", O_RDONLY);`, what is `f` (assuming success)?",
        ),
        options: [
          t("`0`", "`0`"),
          t("`3`", "`3`"),
          t("`-1`", "`-1`"),
          t("`4`", "`4`"),
        ],
        correctIndex: 0,
        explanation: t(
          "`open` সবসময় সবচেয়ে ছোট খালি fd দেয়। `0` খালি হওয়ায় সেটাই ফেরত আসে — এই নিয়ম দিয়েই পুরোনো শেল stdin রিডাইরেক্ট করত।",
          "`open` returns the lowest unused fd. Since `0` is free it is returned — the rule early shells used to redirect stdin.",
        ),
      },
      {
        id: "c-t3-l1-q2",
        question: t(
          "একটি পাইপে মাত্র ৩ বাইট আছে। `read(p[0], buf, 100)` ব্লকিং মোডে কী করবে?",
          "A pipe holds only 3 bytes. In blocking mode, what does `read(p[0], buf, 100)` do?",
        ),
        options: [
          t("১০০ বাইট না পাওয়া পর্যন্ত ব্লক করবে", "Blocks until 100 bytes arrive"),
          t("`-1` ফেরত দিয়ে `EINVAL` সেট করবে", "Returns `-1` with `EINVAL`"),
          t("`3` ফেরত দেবে (short read)", "Returns `3` (short read)"),
          t("`0` ফেরত দেবে কারণ বাফার ভরেনি", "Returns `0` because the buffer was not filled"),
        ],
        correctIndex: 2,
        explanation: t(
          "যা আছে তা-ই ফেরত আসে; `0` মানে শুধু EOF (সব writer বন্ধ)। তাই ঠিক n বাইট দরকার হলে `read_full` লুপ লাগবে।",
          "Whatever is available is returned; `0` means only EOF (all writers closed). Needing exactly n bytes requires a `read_full` loop.",
        ),
      },
      {
        id: "c-t3-l1-q3",
        question: t(
          "`write` লুপে কোন আচরণটি সঠিক?",
          "Which behavior is correct in a `write` retry loop?",
        ),
        options: [
          t("`EINTR` হলে retry; অন্যথায় `w` বাইট এগিয়ে বাকিটা লেখো", "Retry on `EINTR`; otherwise advance by `w` bytes and write the rest"),
          t("`w < n` হলে পুরো বাফার আবার শুরু থেকে লেখো", "If `w < n`, rewrite the whole buffer from the start"),
          t("`EINTR` হলে লুপ থেকে বেরিয়ে ত্রুটি দেখাও", "Break out and report an error on `EINTR`"),
          t("`w == 0` মানে EOF, তাই থামো", "`w == 0` means EOF, so stop"),
        ],
        correctIndex: 0,
        explanation: t(
          "শুরু থেকে আবার লিখলে ডুপ্লিকেট ডেটা যাবে। পয়েন্টার ও বাকি-সংখ্যা দুটোই `w` দিয়ে আপডেট করতে হয়।",
          "Rewriting from the start duplicates data. Both the pointer and the remaining count must advance by `w`.",
        ),
      },
      {
        id: "c-t3-l1-q4",
        question: t(
          "`fcntl(fd, F_SETFD, FD_CLOEXEC)` এবং `fcntl(fd, F_SETFL, O_NONBLOCK)` — পার্থক্য কী?",
          "What is the difference between `fcntl(fd, F_SETFD, FD_CLOEXEC)` and `fcntl(fd, F_SETFL, O_NONBLOCK)`?",
        ),
        options: [
          t("দুটোই একই fd-ফ্ল্যাগ; নাম আলাদা মাত্র", "Both are the same fd flag with different names"),
          t("`FD_CLOEXEC` fd-ফ্ল্যাগ (`exec`-এ বন্ধ); `O_NONBLOCK` open-file-description ফ্ল্যাগ (I/O আচরণ)", "`FD_CLOEXEC` is an fd flag (closes on `exec`); `O_NONBLOCK` is an open-file-description flag (I/O behavior)"),
          t("`O_NONBLOCK` শুধু রেগুলার ফাইলে কাজ করে", "`O_NONBLOCK` works only on regular files"),
          t("`FD_CLOEXEC` `fork`-এ fd বন্ধ করে দেয়", "`FD_CLOEXEC` closes the fd on `fork`"),
        ],
        correctIndex: 1,
        explanation: t(
          "`F_SETFD` প্রতি-fd ফ্ল্যাগ বদলায়, `F_SETFL` ভাগ করা description-এর স্ট্যাটাস। `dup`-করা fd-গুলো `O_NONBLOCK` ভাগ করে কিন্তু `FD_CLOEXEC` আলাদা। `fork` নয়, `exec`-এ বন্ধ হয়।",
          "`F_SETFD` changes a per-fd flag; `F_SETFL` changes the shared description status. Duplicated fds share `O_NONBLOCK` but not `FD_CLOEXEC`. Closing happens on `exec`, not `fork`.",
        ),
      },
      {
        id: "c-t3-l1-q5",
        question: t(
          "`./prog | cat` চালালে `printf(\"hi\\n\"); write(1, \"yo\\n\", 3);` এর আউটপুট কেন `yo` আগে আসে?",
          "Why does `yo` appear first when running `./prog | cat` with `printf(\"hi\\n\"); write(1, \"yo\\n\", 3);`?",
        ),
        options: [
          t("`write` সবসময় `printf` এর চেয়ে দ্রুত", "`write` is always faster than `printf`"),
          t("`printf` শুধু stderr-এ লেখে", "`printf` writes only to stderr"),
          t("`cat` আউটপুট সাজিয়ে দেয়", "`cat` sorts the output"),
          t("পাইপে `stdout` ফুল-বাফারড, `hi` বাফারে থাকে; `write` সরাসরি কার্নেলে যায়", "Stdout is fully buffered on a pipe, so `hi` waits in the buffer while `write` goes straight to the kernel"),
        ],
        correctIndex: 3,
        explanation: t(
          "টার্মিনালে লাইন-বাফারড বলে ক্রম ঠিক দেখায়; পাইপ/ফাইলে ফুল-বাফারড। সমাধান: `fflush(stdout)` বা একটি স্তরে থাকা।",
          "A terminal is line-buffered so order looks right; pipes/files are fully buffered. Fix: `fflush(stdout)` or stay on one layer.",
        ),
      },
    ],
    furtherReading: [
      {
        title: "The Linux Programming Interface",
        author: "Michael Kerrisk",
        section: t("Ch 4 (File I/O: The Universal I/O Model) & Ch 5", "Ch 4 (File I/O: The Universal I/O Model) & Ch 5"),
        url: "https://man7.org/tlpi/",
      },
      {
        title: "Advanced Programming in the UNIX Environment, 3e",
        author: "W. Richard Stevens & Stephen A. Rago",
        section: t("Ch 3 (File I/O, পৃ. ৬১–৯০; PDF পৃ. ৯৫–১২৪)", "Ch 3 (File I/O, pp. 61–90; PDF pp. 95–124)"),
      },
      {
        title: "Beej's Guide to C Programming (v1.1.2)",
        author: "Brian Hall",
        section: t("Ch 9 (File Input/Output, পৃ. ৫৭–৬৪; PDF পৃ. ৬৭–৭৪ — buffered stdio তুলনার জন্য)", "Ch 9 (File Input/Output, pp. 57–64; PDF pp. 67–74 — for buffered stdio contrast)"),
        isFree: true,
        url: "https://beej.us/guide/bgc/",
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে: ৫টি শব্দ", "Before You Start: 5 Terms"),
        intro: t(
          "এই শব্দগুলো ছাড়া POSIX I/O ম্যানপেজ পড়া কঠিন।",
          "POSIX I/O man pages are hard to read without these terms.",
        ),
        terms: [
          { term: "file descriptor (fd)", meaning: t("প্রসেসের ওপেন-ফাইল টেবিলের একটি ছোট অঋণাত্মক পূর্ণসংখ্যা ইনডেক্স।", "A small non-negative integer index into the process's open-file table.") },
          { term: "short read/write", meaning: t("অনুরোধের চেয়ে কম বাইট সরা; ত্রুটি নয়, লুপ দিয়ে সামলাতে হয়।", "Moving fewer bytes than requested; not an error, handled with a loop.") },
          { term: "EINTR", meaning: t("সিগন্যালে slow syscall থেমে গেলে `errno`-এর মান; আবার চেষ্টা করতে হয়।", "The `errno` value when a signal interrupts a slow syscall; you retry.") },
          { term: "open file description", meaning: t("কার্নেলের অবজেক্ট যাতে অফসেট ও স্ট্যাটাস ফ্ল্যাগ থাকে; `dup` ও `fork`-এ ভাগ হয়।", "The kernel object holding offset and status flags; shared across `dup` and `fork`.") },
          { term: "O_CLOEXEC", meaning: t("`exec` কল হলে fd স্বয়ংক্রিয়ভাবে বন্ধ করার ফ্ল্যাগ।", "A flag that auto-closes the fd when `exec` runs.") },
        ],
      },
      naiveExample: {
        heading: t("নাইভ কোড: `printf` ও `write` মিশিয়ে ফেলা", "Naive Code: Mixing `printf` and `write`"),
        intro: t(
          "নতুনরা ভাবে দুটোই 'stdout-এ লেখে' তাই ক্রম বজায় থাকবে। পাইপে চালিয়ে দেখো (`./naive | cat`)।",
          "Beginners assume both 'write to stdout' so order is preserved. Run it through a pipe (`./naive | cat`).",
        ),
        lang: "c",
        code: `#include <stdio.h>
#include <unistd.h>

int main(void) {
    printf("buffered A\\n");
    ssize_t w = write(STDOUT_FILENO, "raw B\\n", 6);
    (void)w;
    return 0;
}`,
        output: `raw B
buffered A`,
        whyItFailed: [
          t("পাইপে `stdout` ফুল-বাফারড, তাই `buffered A` বাফারে অপেক্ষা করে।", "On a pipe, stdout is fully buffered, so `buffered A` waits in the buffer."),
          t("`write` কোনো user-space বাফার ব্যবহার করে না; ডেটা সরাসরি কার্নেলে যায়।", "`write` uses no user-space buffer; bytes go straight to the kernel."),
          t("`exit` এর সময় `stdio` flush হয় — তাই `A` শেষে আসে।", "`stdio` is flushed at exit, so `A` lands last."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: সবচেয়ে ছোট খালি fd", "Step 1: The Lowest Free fd"),
          explain: t("`open` কোন নম্বর দেয় তা পর্যবেক্ষণ করো।", "Observe which number `open` hands out."),
          lang: "c",
          code: `#include <fcntl.h>
#include <stdio.h>
#include <unistd.h>

int main(void) {
    int a = open("/dev/null", O_RDONLY);
    printf("fd=%d\\n", a);
    close(a);
    close(STDIN_FILENO);
    int b = open("/dev/null", O_RDONLY);
    printf("after close(0): fd=%d\\n", b);
    return 0;
}`,
          output: `fd=3
after close(0): fd=0`,
          breakdown: [
            t("`0,1,2` দখল থাকায় প্রথম নতুন fd `3`।", "With `0,1,2` taken, the first new fd is `3`."),
            t("`close(0)` এর পর `0` সবচেয়ে ছোট খালি স্লট।", "After `close(0)`, slot `0` is the lowest free one."),
            t("এই কারণেই `close` + `open` দিয়ে stdin বদলানো যেত।", "That is why `close` + `open` could swap stdin."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: Short read", "Step 2: A Short Read"),
          explain: t("বড় কাউন্ট চেয়ে ছোট ডেটা পাওয়া।", "Ask for a lot, receive a little."),
          lang: "c",
          code: `#include <stdio.h>
#include <unistd.h>

int main(void) {
    int p[2];
    if (pipe(p) < 0) return 1;
    if (write(p[1], "abc", 3) != 3) return 1;
    char buf[100];
    ssize_t n = read(p[0], buf, sizeof buf);
    printf("asked 100, got %zd\\n", n);
    return 0;
}`,
          output: `asked 100, got 3`,
          breakdown: [
            t("`read` যা আছে তা-ই দেয়; ব্লক করে না কারণ অন্তত ১ বাইট আছে।", "`read` returns what is available; it does not block because at least 1 byte exists."),
            t("`n == 0` শুধু EOF বোঝায়, 'কম ডেটা' নয়।", "`n == 0` signals only EOF, not 'little data'."),
            t("ঠিক n বাইট চাইলে `read_full` লুপ লাগে।", "To get exactly n bytes you need a `read_full` loop."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: `dup2` দিয়ে stdout রিডাইরেক্ট", "Step 3: Redirect stdout with `dup2`"),
          explain: t("সেভ করে, ঘুরিয়ে, তারপর পুনরুদ্ধার করা।", "Save, redirect, then restore."),
          lang: "c",
          code: `#include <fcntl.h>
#include <stdio.h>
#include <unistd.h>

int main(void) {
    int saved = dup(STDOUT_FILENO);
    int fd = open("cap.txt", O_WRONLY | O_CREAT | O_TRUNC, 0644);
    if (saved < 0 || fd < 0) return 1;
    dup2(fd, STDOUT_FILENO);
    close(fd);
    if (write(STDOUT_FILENO, "captured\\n", 9) != 9) return 1;
    dup2(saved, STDOUT_FILENO);
    close(saved);
    puts("restored");
    return 0;
}`,
          output: `restored`,
          breakdown: [
            t("`dup(1)` মূল stdout-এর একটি ব্যাকআপ রাখে।", "`dup(1)` keeps a backup of the original stdout."),
            t("`dup2(fd, 1)` স্লট `1`-কে `cap.txt`-এ পয়েন্ট করায়; `cap.txt`-এ `captured` লেখা হয়।", "`dup2(fd, 1)` points slot `1` at `cap.txt`; `captured` lands in that file."),
            t("পুনরুদ্ধারের পর `puts` টার্মিনালে যায়।", "After restoring, `puts` reaches the terminal again."),
          ],
        },
        {
          stepTitle: t("ধাপ ৪: `fcntl` ফ্ল্যাগ ও `EAGAIN`", "Step 4: `fcntl` Flags and `EAGAIN`"),
          explain: t("নন-ব্লকিং রিড খালি পাইপে ব্যর্থ হয় কিন্তু ব্লক করে না।", "A non-blocking read on an empty pipe fails fast instead of blocking."),
          lang: "c",
          code: `#include <errno.h>
#include <fcntl.h>
#include <stdio.h>
#include <unistd.h>

int main(void) {
    int p[2];
    if (pipe(p) < 0) return 1;
    fcntl(p[0], F_SETFL, fcntl(p[0], F_GETFL) | O_NONBLOCK);
    fcntl(p[0], F_SETFD, fcntl(p[0], F_GETFD) | FD_CLOEXEC);
    char c;
    ssize_t r = read(p[0], &c, 1);
    printf("nonblock=%d cloexec=%d read=%zd errno=%s\\n",
           !!(fcntl(p[0], F_GETFL) & O_NONBLOCK),
           !!(fcntl(p[0], F_GETFD) & FD_CLOEXEC),
           r, errno == EAGAIN ? "EAGAIN" : "other");
    return 0;
}`,
          output: `nonblock=1 cloexec=1 read=-1 errno=EAGAIN`,
          breakdown: [
            t("সবসময় `F_GETFL`/`F_GETFD` পড়ে `|` দিয়ে যোগ করো, নইলে পুরোনো ফ্ল্যাগ মুছে যায়।", "Always read with `F_GETFL`/`F_GETFD` and OR in the new bit, or old flags get wiped."),
            t("`EAGAIN` মানে 'এখন ডেটা নেই', ব্যর্থতা নয়।", "`EAGAIN` means 'no data right now', not a failure."),
            t("এই প্যাটার্নই `epoll` সার্ভারের ভিত্তি (লেসন ৫৬)।", "This pattern underpins `epoll` servers (lesson 56)."),
          ],
        },
      ],
      symbolWarning: {
        title: t("চিহ্ন ও শব্দের ফাঁদ", "Symbol Traps"),
        items: [
          { symbol: "ssize_t", context: t("`read`/`write` এর রিটার্ন টাইপ", "Return type of `read`/`write`"), meaning: t("signed; `-1` ত্রুটি। `size_t` এ রাখলে `-1` বিশাল সংখ্যা হয়।", "Signed; `-1` is the error. Storing it in `size_t` turns `-1` into a huge number.") },
          { symbol: "0644", context: t("`open` এর তৃতীয় আর্গুমেন্ট", "Third argument of `open`"), meaning: t("অক্টাল পারমিশন (umask প্রয়োগের আগে)। `644` দশমিক লিখলে ভুল পারমিশন হয়।", "Octal permissions (before umask). Writing `644` in decimal yields wrong bits.") },
          { symbol: "O_CREAT", context: t("`open` ফ্ল্যাগ", "`open` flag"), meaning: t("থাকলে `mode` আর্গুমেন্ট বাধ্যতামূলক; ভুললে স্ট্যাকের জাঙ্ক বিট পারমিশন হয়।", "When present, the `mode` argument is mandatory; omitting it uses stack garbage as permissions.") },
          { symbol: "!!", context: t("`!!(flags & BIT)`", "`!!(flags & BIT)`"), meaning: t("যেকোনো অশূন্য মানকে `1`-এ নামায়; ফ্ল্যাগ প্রিন্টে কাজে লাগে।", "Collapses any non-zero value to `1`; handy for printing flag tests.") },
        ],
      },
      expressionInspector: [
        { expr: "read(fd, buf, 100) /* pipe has 3 bytes */", type: "ssize_t", value: "3", explanation: t("short read; EOF নয়।", "Short read; not EOF.") },
        { expr: "read(fd, buf, 100) /* all writers closed */", type: "ssize_t", value: "0", explanation: t("`0` মানে EOF।", "`0` means EOF.") },
        { expr: "fcntl(fd, F_GETFD) & FD_CLOEXEC", type: "int", value: "1 (when set)", explanation: t("বিট পরীক্ষা: অশূন্য মানে সেট আছে।", "Bit test: non-zero means set.") },
        { expr: "STDERR_FILENO", type: "int", value: "2", explanation: t("`unistd.h` ধ্রুবক; magic number `2` না লেখাই ভালো।", "A `unistd.h` constant; prefer it over the magic number `2`.") },
      ],
      traps: [
        {
          title: t("Short write উপেক্ষা", "Ignoring a Short Write"),
          severity: "crash",
          lang: "c",
          incorrectCode: `write(sock_fd, msg, len); /* assumes len bytes sent */`,
          errorOutput: `peer received 65536 of 200000 bytes; protocol desynchronised`,
          correctCode: `if (write_all(sock_fd, msg, len) < 0) { perror("write"); }`,
          explanation: t(
            "সকেট বা পাইপের কার্নেল বাফার ভরে গেলে `write` আংশিক লেখে। রিটার্ন না দেখলে বাকি ডেটা নীরবে হারায়।",
            "When a socket or pipe kernel buffer fills, `write` is partial. Without checking, the tail is silently lost.",
          ),
        },
        {
          title: t("`O_CLOEXEC` ভুলে fd লিক", "Leaking fds by Forgetting `O_CLOEXEC`"),
          severity: "security",
          lang: "c",
          incorrectCode: `int key = open("/etc/app/secret.key", O_RDONLY);
if (fork() == 0) execlp("untrusted_plugin", "untrusted_plugin", (char *)NULL);`,
          errorOutput: `untrusted_plugin: inherited fd 3 -> /etc/app/secret.key (readable)`,
          correctCode: `int key = open("/etc/app/secret.key", O_RDONLY | O_CLOEXEC);`,
          explanation: t(
            "`fork` ও `exec` fd টেবিল উত্তরাধিকার সূত্রে দেয়। `O_CLOEXEC` অ্যাটমিক; আলাদা `fcntl` মাল্টিথ্রেডে রেস করে।",
            "`fork` and `exec` inherit the fd table. `O_CLOEXEC` is atomic; a separate `fcntl` races in multithreaded code.",
          ),
        },
        {
          title: t("`while (read(...) != 0)` এ ত্রুটি ধরা পড়ে না", "`while (read(...) != 0)` Hides Errors"),
          severity: "perf",
          lang: "c",
          incorrectCode: `while ((n = read(fd, buf, sizeof buf)) != 0) { process(buf, n); }`,
          errorOutput: `100% CPU: read() == -1 (EBADF) forever; process(buf, -1) called`,
          correctCode: `while ((n = read(fd, buf, sizeof buf)) != 0) {
    if (n < 0) { if (errno == EINTR) continue; perror("read"); break; }
    process(buf, (size_t)n);
}`,
          explanation: t(
            "`-1` অশূন্য, তাই লুপ চলতেই থাকে আর `-1` সাইজ হিসেবে পাঠানো হয়। তিন ফলাফল আলাদা করো: `>0`, `0`, `<0`।",
            "`-1` is non-zero, so the loop spins and `-1` is passed as a size. Separate the three outcomes: `>0`, `0`, `<0`.",
          ),
        },
      ],
      advancedDive: {
        heading: t("গভীরে: স্থায়িত্ব ও fd-এর জীবনচক্র", "Deep Dive: Durability and fd Lifecycle"),
        intro: t(
          "`write` সফল মানে ডেটা কার্নেল পেজ ক্যাশে গেছে, ডিস্কে নয়।",
          "A successful `write` means data reached the kernel page cache, not the disk.",
        ),
        blocks: [
          {
            title: t("`fsync` বনাম `fdatasync`", "`fsync` vs `fdatasync`"),
            body: t(
              "`fsync` ডেটা ও মেটাডেটা ডিস্কে পাঠায়; `fdatasync` শুধু পুনরুদ্ধারে দরকারি মেটাডেটা। নতুন ফাইল তৈরি করলে ডিরেক্টরির fd-তেও `fsync` লাগে, নইলে ক্র্যাশে ফাইল অদৃশ্য হতে পারে।",
              "`fsync` flushes data and metadata; `fdatasync` only metadata needed to retrieve data. After creating a file, `fsync` the parent directory fd too or the entry may vanish after a crash.",
            ),
          },
          {
            title: t("অ্যাটমিক রিপ্লেস প্যাটার্ন", "Atomic Replace Pattern"),
            body: t(
              "temp ফাইলে লেখো → `fsync` → `rename(tmp, final)` → ডিরেক্টরি `fsync`। `rename` অ্যাটমিক, তাই পাঠক পুরোনো বা নতুন পুরো ফাইল দেখে, অর্ধেক নয়।",
              "Write a temp file → `fsync` → `rename(tmp, final)` → `fsync` the directory. `rename` is atomic, so readers see the old or the new whole file, never half.",
            ),
            lang: "c",
            code: `int fd = open("cfg.tmp", O_WRONLY | O_CREAT | O_TRUNC | O_CLOEXEC, 0600);
/* write_all(...); fsync(fd); close(fd); */
rename("cfg.tmp", "cfg.conf");
int dfd = open(".", O_RDONLY | O_DIRECTORY);
fsync(dfd);
close(dfd);`,
          },
          {
            title: t("fd সীমা", "fd Limits"),
            body: t(
              "`ulimit -n` (সাধারণত ১০২৪) সীমা পেরোলে `open` `EMFILE` দেয়। লিক হওয়া fd সার্ভারকে ধীরে ধীরে মেরে ফেলে; `/proc/self/fd` লিস্ট করে ডিবাগ করো।",
              "Beyond `ulimit -n` (often 1024) `open` fails with `EMFILE`. Leaked fds slowly kill servers; debug by listing `/proc/self/fd`.",
            ),
          },
        ],
        checklist: [
          t("প্রতিটি `read`/`write` রিটার্ন ভ্যালু ও `errno` চেক করেছি।", "I checked every `read`/`write` return value and `errno`."),
          t("`EINTR` রি-ট্রাই লুপ আছে।", "An `EINTR` retry loop exists."),
          t("সব `open`-এ `O_CLOEXEC` দিয়েছি যেখানে `exec` হতে পারে।", "Every `open` that may precede `exec` uses `O_CLOEXEC`."),
          t("একই fd-তে stdio ও raw syscall মেশাইনি।", "I did not mix stdio and raw syscalls on one fd."),
        ],
      },
      practicePrompt: {
        title: t("অনুশীলনী: `copy_fd`", "Exercise: `copy_fd`"),
        prompt: t(
          "`int copy_fd(int in, int out)` লেখো যা `in` থেকে EOF পর্যন্ত পড়ে `out`-এ লেখে, short I/O ও `EINTR` সামলায়, সফলে `0`, ব্যর্থতায় `-1` দেয়।",
          "Write `int copy_fd(int in, int out)` that copies from `in` until EOF into `out`, handles short I/O and `EINTR`, returning `0` on success and `-1` on failure.",
        ),
        hint: t("৪ কিলোবাইট বাফার; ভেতরে `write_all` ব্যবহার করো।", "Use a 4 KiB buffer and call `write_all` inside."),
        lang: "c",
        sampleSolution: `int copy_fd(int in, int out) {
    char buf[4096];
    for (;;) {
        ssize_t r = read(in, buf, sizeof buf);
        if (r < 0) {
            if (errno == EINTR) continue;
            return -1;
        }
        if (r == 0) return 0;
        if (write_all(out, buf, (size_t)r) < 0) return -1;
    }
}`,
      },
      nextBridge: {
        text: t(
          "fd গুলো `fork` এর পর কী হয়? পরের লেসনে প্রসেস, `exec` ও সিগন্যাল।",
          "What happens to fds after `fork`? Next: processes, `exec` and signals.",
        ),
        nextSlug: "c-process-fork-exec-signals",
        nextTitle: t("`fork`, `exec` ও সিগন্যাল", "`fork`, `exec` & Signals"),
      },
    },
  },

  // =========================================================================
  // LESSON 54: fork, execvp, waitpid, sigaction & Async-Signal Safety
  // =========================================================================
  {
    slug: "c-process-fork-exec-signals",
    stageId: 1,
    order: 54,
    cCurriculumTier: 3,
    codeMode: "c-only",
    title: t(
      "প্রসেস ও সিগন্যাল: `fork`, `execvp`, `waitpid`, `sigaction` ও Async-Signal Safety",
      "Processes & Signals: `fork`, `execvp`, `waitpid`, `sigaction` & Async-Signal Safety",
    ),
    shortTitle: t("`fork`, `exec` ও Signals", "`fork`, `exec` & Signals"),
    summary: t(
      "`fork()`-এর Copy-on-Write মেমরি মডেল, `execvp()` দিয়ে প্রোগ্রাম প্রতিস্থাপন, `waitpid()` দিয়ে zombie process পরিষ্কার করা, legacy `signal()`-এর বদলে `sigaction()`, সিগন্যাল হ্যান্ডলারে async-signal-safety (কেন `printf`/`malloc` ডেডলক করে!), এবং `volatile sig_atomic_t` ও self-pipe trick।",
      "The Copy-on-Write memory model of `fork()`, replacing the image with `execvp()`, reaping zombie processes via `waitpid()`, `sigaction()` instead of legacy `signal()`, async-signal safety (why `printf`/`malloc` deadlock inside handlers!), and `volatile sig_atomic_t` plus the self-pipe trick.",
    ),
    readMinutes: 26,
    difficulty: "Advanced",
    prerequisites: ["c-posix-file-descriptors"],
    whyItMatters: t(
      "শেল, ডেমন, সুপারভাইজার ও প্রসেস-পুল — প্রতিটি POSIX সার্ভার `fork` + `exec` + `waitpid` ও নির্ভরযোগ্য সিগন্যাল হ্যান্ডলিংয়ের ওপর চলে। একটি চাইল্ড না রিপিং করলে PID টেবিল ভরে যায় (zombie leak), আর হ্যান্ডলারে `printf` বা `malloc` লিখলে সার্ভার মাঝে মাঝে চিরতরে হ্যাং করে — যে বাগ ডিবাগ করা প্রায় অসম্ভব।",
      "Shells, daemons, supervisors and worker pools all stand on `fork` + `exec` + `waitpid` and reliable signal handling. Failing to reap children exhausts the PID table with zombies, while calling `printf` or `malloc` inside a signal handler causes rare, nearly impossible-to-debug permanent deadlocks.",
    ),
    mentalModel: {
      heading: t(
        "`fork` ক্লোন করে, `exec` শরীর বদলায়, `waitpid` সনদ দেয়, সিগন্যাল দরজায় টোকা দেয়",
        "`fork` Clones, `exec` Replaces the Image, `waitpid` Reaps, Signals Interrupt",
      ),
      paragraphs: [
        t(
          "`fork()` একবার কল হয় কিন্তু দুবার ফেরে: প্যারেন্টে চাইল্ডের PID (`> 0`), চাইল্ডে `0`। আধুনিক কার্নেল পুরো RAM কপি করে না; **Copy-on-Write (CoW)** দিয়ে একই ফিজিক্যাল পেজ শেয়ার করে এবং যেই প্রসেস কোনো পেজে লেখে কেবল সেই পেজটাই তখন কপি হয়। তাই `fork()`-এর পরপরই `execvp()` কল করলে প্রায় কোনো মেমরি কপি হয় না।",
          "`fork()` is called once and returns twice: the child PID (`> 0`) in the parent, `0` in the child. Modern kernels do not copy all RAM; **Copy-on-Write (CoW)** shares physical pages read-only until either process writes to a page, duplicating only that page. That is why `fork()` followed immediately by `execvp()` is very cheap.",
        ),
        t(
          "`execvp(file, argv)` নতুন প্রসেস বানায় না — বর্তমান প্রসেসের কোড/ডেটা/স্ট্যাক মুছে নতুন প্রোগ্রাম বসায়। সফল হলে এটি কখনোই ফেরে না! আর চাইল্ড মরলে তার exit status কার্নেল ধরে রাখে যতক্ষণ প্যারেন্ট `waitpid()` না ডাকে; এই মৃত এন্ট্রির নাম **zombie** (status `Z`)।",
          "`execvp(file, argv)` does not create a process — it replaces the current image's code, data and stack. On success it never returns! When a child exits, the kernel keeps its exit status until the parent calls `waitpid()`; that dead slot is a **zombie** (state `Z`).",
        ),
        t(
          "সিগন্যাল যেকোনো মেশিন ইনস্ট্রাকশনের মাঝে এসে থ্রেডকে থামিয়ে হ্যান্ডলার চালায়। মেইন কোড তখন `malloc`-এর বা `stdout`-এর লক ধরে থাকতে পারে; হ্যান্ডলার আবার সেই একই লক চাইলে নিজের সাথেই **self-deadlock**! তাই হ্যান্ডলারে শুধু **async-signal-safe** ফাংশন (যেমন `write`, `_exit`) বা `volatile sig_atomic_t` ফ্ল্যাগ সেট করা ও self-pipe-এ ১ বাইট লেখা নিরাপদ।",
          "A signal interrupts your thread between any two machine instructions. Main code may already hold the `malloc` or `stdout` lock; if the handler grabs that same lock, it **self-deadlocks**! Inside a handler, stick strictly to **async-signal-safe** calls (like `write`, `_exit`) or simply set a `volatile sig_atomic_t` flag and push one byte down a self-pipe.",
        ),
      ],
      analogy: t(
        "সিগন্যাল হ্যান্ডলার হলো গাড়ি চালানোর সময় ফোনের অ্যালার্ম: তখনই দীর্ঘ চিঠি (`printf`) লিখতে বসবে না; শুধু ড্যাশবোর্ডে একটা ফ্ল্যাগ (`volatile sig_atomic_t`) তুলে রাখো এবং নিরাপদ জায়গায় গাড়ি থামিয়ে (main loop) আসল কাজ করো।",
        "A signal handler is a phone alert while driving: you do not stop mid-intersection to write a letter (`printf`); you flip a dashboard flag (`volatile sig_atomic_t`) and handle the real work once parked back in the main loop.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি প্রোগ্রামে `printf(\"hi\"); fork(); printf(\"!\\n\");` পাইপে (`./p | cat`) চালালে `hi` কয়বার প্রিন্ট হবে?",
        "If `printf(\"hi\"); fork(); printf(\"!\\n\");` runs through a pipe (`./p | cat`), how many times is `hi` printed?",
      ),
      answer: t(
        "দুইবার (`hi!\\nhi!\\n`)! পাইপে `stdout` ফুল-বাফারড, তাই `hi` তখনও user-space বাফারে ছিল। `fork()` সেই বাফারসহ মেমরি ক্লোন করেছে, তাই প্যারেন্ট ও চাইল্ড দুজনই flush করার সময় `hi` লেখে। সমাধান: `fork()`-এর আগে `fflush(NULL)`।",
        "Twice (`hi!\\nhi!\\n`)! On a pipe, `stdout` is fully buffered, so `hi` was still in the user-space buffer. `fork()` cloned that buffer, so both parent and child flush `hi`. Fix: `fflush(NULL)` before `fork()`.",
      ),
    },
    visualizerId: "virtual-memory",
    visualizerIntro: t(
      "ভার্চুয়াল মেমরি পেজ টেবিল দেখো: `fork()`-এর পর দুটি প্রসেসের পেজগুলো একই ফিজিক্যাল ফ্রেমে read-only শেয়ার থাকে এবং লেখার মুহূর্তে আলাদা কপি (CoW) তৈরি হয়।",
      "Watch the virtual-memory page table: after `fork()`, both processes share physical frames read-only until a write triggers a private CoW copy.",
    ),
    codeExample: {
      title: t("`fork` + `execvp` + `waitpid` এবং নিরাপদ `sigaction` হ্যান্ডলার", "`fork` + `execvp` + `waitpid` with Safe `sigaction`"),
      description: t(
        "`sigaction` দিয়ে `SIGINT`/`SIGCHLD` হ্যান্ডলিং (শুধু `volatile sig_atomic_t` ও self-pipe), `fork()`-এর পর `execvp()`, এবং `waitpid()` দিয়ে exit status পড়া।",
        "Safe `SIGINT`/`SIGCHLD` handling via `sigaction` (using only `volatile sig_atomic_t` and a self-pipe), `fork()` + `execvp()`, and reaping with `waitpid()`.",
      ),
      c: {
        code: `#define _POSIX_C_SOURCE 200809L
#include <errno.h>
#include <fcntl.h>
#include <signal.h>
#include <stdio.h>
#include <stdlib.h>
#include <sys/wait.h>
#include <unistd.h>

static volatile sig_atomic_t got_sigchld = 0;
static volatile sig_atomic_t got_sigint = 0;
static int sig_pipe[2] = {-1, -1};

// Async-signal-safe handler: no printf, no malloc, no errno clobbering.
static void on_signal(int sig) {
    int saved = errno;
    if (sig == SIGCHLD) got_sigchld = 1;
    if (sig == SIGINT) got_sigint = 1;
    if (sig_pipe[1] >= 0) {
        unsigned char b = (unsigned char)sig;
        ssize_t r = write(sig_pipe[1], &b, 1);
        (void)r; // best-effort wake-up byte on non-blocking pipe
    }
    errno = saved;
}

static int install_handler(int sig) {
    struct sigaction sa;
    sa.sa_handler = on_signal;
    sigemptyset(&sa.sa_mask);
    sa.sa_flags = 0; // no SA_RESTART so blocking wait/read wakes up cleanly
    return sigaction(sig, &sa, NULL);
}

int main(void) {
    if (pipe(sig_pipe) < 0) { perror("pipe"); return 1; }
    fcntl(sig_pipe[0], F_SETFL, fcntl(sig_pipe[0], F_GETFL) | O_NONBLOCK);
    fcntl(sig_pipe[1], F_SETFL, fcntl(sig_pipe[1], F_GETFL) | O_NONBLOCK);
    fcntl(sig_pipe[0], F_SETFD, FD_CLOEXEC);
    fcntl(sig_pipe[1], F_SETFD, FD_CLOEXEC);

    if (install_handler(SIGCHLD) < 0 || install_handler(SIGINT) < 0) {
        perror("sigaction");
        return 1;
    }

    fflush(NULL); // avoid duplicating buffered stdio across fork()
    pid_t pid = fork();
    if (pid < 0) { perror("fork"); return 1; }

    if (pid == 0) {
        // Child process: replace image with /bin/echo
        char *argv[] = {"echo", "hello from child", NULL};
        execvp("echo", argv);
        // Reached only if execvp fails: use _exit, NOT exit (avoids flushing parent stdio).
        _exit(127);
    }

    // Parent process: wait for child, handling EINTR properly
    int status = 0;
    for (;;) {
        pid_t w = waitpid(pid, &status, 0);
        if (w < 0) {
            if (errno == EINTR) continue;
            perror("waitpid");
            return 1;
        }
        break;
    }

    if (WIFEXITED(status)) {
        printf("child %ld exited with code %d (sigchld=%d, sigint=%d)\\n",
               (long)pid, WEXITSTATUS(status), (int)got_sigchld, (int)got_sigint);
    } else if (WIFSIGNALED(status)) {
        printf("child %ld killed by signal %d\\n", (long)pid, WTERMSIG(status));
    }

    // Drain self-pipe wake-up bytes
    unsigned char drain[16];
    while (read(sig_pipe[0], drain, sizeof drain) > 0) {}
    close(sig_pipe[0]);
    close(sig_pipe[1]);
    return 0;
}`,
        note: t(
          "`execvp` ব্যর্থ হলে চাইল্ডে `_exit(127)` কল করা বাধ্যতামূলক, `exit(127)` নয় — নইলে প্যারেন্টের ক্লোন করা `stdio` বাফার দ্বিতীয়বার flush হবে। আর হ্যান্ডলারে `errno` সেভ-রিস্টোর করতে ভুলবে না!",
          "On `execvp` failure the child must call `_exit(127)`, never `exit(127)` — otherwise it flushes the parent's cloned `stdio` buffers a second time. Also preserve `errno` inside the signal handler!",
        ),
        runCmd: "gcc -Wall -Wextra -pthread -std=c17 proc_sig.c -o proc_sig && ./proc_sig",
      },
      rust: rustStub("fork/exec and signals"),
      csharp: csharpStub("fork/exec and signals"),
    },
    keyTakeaways: [
      {
        title: t("`fork()`-এর আগে `fflush(NULL)`, ব্যর্থ `exec`-এ `_exit()`", "`fflush(NULL)` Before `fork()`, `_exit()` After Failed `exec`"),
        detail: t(
          "প্যারেন্টের user-space `stdio` বাফার চাইল্ডে কপি হয়। `fflush` না করলে বা `exit()` ডাকলে আউটপুট ডুপ্লিকেট হবে।",
          "User-space `stdio` buffers get duplicated by `fork()`. Forgetting `fflush` or calling `exit()` duplicates output.",
        ),
      },
      {
        title: t("সব চাইল্ডকে `waitpid` দিয়ে রিপিং করো", "Reap Every Child With `waitpid`"),
        detail: t(
          "একটি `SIGCHLD`-এ একাধিক চাইল্ড মরতে পারে (সিগন্যাল queue হয় না!) — তাই `while (waitpid(-1, &st, WNOHANG) > 0)` লুপ ব্যবহার করো।",
          "Multiple children can exit for a single `SIGCHLD` (standard signals do not queue) — loop with `while (waitpid(-1, &st, WNOHANG) > 0)`.",
        ),
      },
      {
        title: t("সবসময় `sigaction()`, কখনোই legacy `signal()` নয়", "Always `sigaction()`, Never Legacy `signal()`"),
        detail: t(
          "পুরোনো `signal()`-এর আচরণ OS ভেদে বদলায় (কোথাও হ্যান্ডলার রিসেট হয়ে `SIG_DFL` হয়)। `sigaction()` সর্বত্র নির্ধারিত ও পোর্টেবল।",
          "Legacy `signal()` semantics differ across Unixes (some reset to `SIG_DFL` after one delivery). `sigaction()` is deterministic and portable.",
        ),
      },
      {
        title: t("হ্যান্ডলারে শুধু async-signal-safe কাজ করো", "Only Async-Signal-Safe Work Inside Handlers"),
        detail: t(
          "`printf`, `malloc`, `free`, `pthread_mutex_lock` সব নিষিদ্ধ। `volatile sig_atomic_t` সেট করো ও প্রয়োজনে self-pipe-এ ১ বাইট লেখো।",
          "`printf`, `malloc`, `free`, and `pthread_mutex_lock` are forbidden. Set a `volatile sig_atomic_t` flag and optionally write 1 byte to a self-pipe.",
        ),
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "c-t3-l2-q1",
        question: t(
          "`fork()`-এর পর প্যারেন্ট ও চাইল্ডের মেমরি কীভাবে পরিচালিত হয়?",
          "How is memory managed between parent and child right after `fork()`?",
        ),
        options: [
          t("সবসময় পুরো RAM সাথে সাথে নতুন করে কপি হয়", "All RAM is eagerly copied immediately"),
          t("প্যারেন্ট ও চাইল্ড চিরকাল একই গ্লোবাল ভ্যারিয়েবল শেয়ার করে", "Parent and child share mutable globals forever"),
          t("Copy-on-Write: পেজগুলো read-only শেয়ার থাকে এবং লেখার সময় শুধু পরিবর্তিত পেজ কপি হয়", "Copy-on-Write: pages are shared read-only and copied only when written"),
          t("চাইল্ডের কোনো হিপ থাকে না", "The child has no heap"),
        ],
        correctIndex: 2,
        explanation: t(
          "CoW-এর কারণে `fork()` দ্রুত হয়, কিন্তু দুটি প্রসেসের ঠিকানা-স্থান সম্পূর্ণ আলাদা থাকে — কোনো একটি লিখলেই আলাদা পেজ তৈরি হয়।",
          "CoW makes `fork()` fast while keeping address spaces logically isolated — writing to a page allocates a private copy.",
        ),
      },
      {
        id: "c-t3-l2-q2",
        question: t(
          "Zombie process (স্টেট `Z`) আসলে কী এবং কীভাবে দূর হয়?",
          "What is a zombie process (state `Z`) and how is it removed?",
        ),
        options: [
          t("CPU ১০০% ব্যবহার করা একটি লুপিং প্রসেস; `kill -9` দিয়ে মারে", "A CPU-spinning process removed by `kill -9`"),
          t("একটি ডেডলকড থ্রেড", "A deadlocked thread"),
          t("অরফান প্রসেস যা কখনো মরে না", "An orphan process that never dies"),
          t("মৃত চাইল্ড যার exit status কার্নেলে জমা আছে; প্যারেন্ট `wait`/`waitpid` ডাকলেই মুছে যায়", "A terminated child whose exit status remains in the kernel until the parent calls `wait`/`waitpid`"),
        ],
        correctIndex: 3,
        explanation: t(
          "Zombie মৃত — তাই `kill -9`-ও কাজ করে না! প্যারেন্ট `waitpid` ডেকে exit status নিলে তবেই কার্নেল তার PID স্লট মুক্ত করে।",
          "A zombie is already dead, so even `kill -9` does nothing! The kernel frees its PID slot only when the parent reaps it with `waitpid`.",
        ),
      },
      {
        id: "c-t3-l2-q3",
        question: t(
          "সিগন্যাল হ্যান্ডলারের ভেতরে `printf()` বা `malloc()` কল করা কেন মারাত্মক?",
          "Why is calling `printf()` or `malloc()` inside a signal handler dangerous?",
        ),
        options: [
          t("সিগন্যাল হ্যান্ডলারে স্ট্যাক থাকে না", "Signal handlers have no stack"),
          t("কম্পাইলার হ্যান্ডলারে ফাংশন কল ব্লক করে দেয়", "Compilers forbid function calls in handlers"),
          t("এরা async-signal-safe নয়; মেইন কোড আগে থেকেই তাদের অভ্যন্তরীণ লক ধরে থাকলে self-deadlock বা ডেটা করাপশন ঘটে", "They are not async-signal-safe; interrupting code holding their internal locks causes self-deadlock or corruption"),
          t("`printf` শুধু কার্নেল মোডে কাজ করে", "`printf` works only in kernel mode"),
        ],
        correctIndex: 2,
        explanation: t(
          "একই থ্রেড নিজেকেই ইন্টারাপ্ট করে একই নন-রিকার্সিভ লক চাইলে চিরতরে আটকে যায়। হ্যান্ডলারে `write` বা ফ্ল্যাগ সেট করা নিরাপদ।",
          "The same thread interrupting itself and re-entering a non-recursive lock hangs forever. Use `write` or set a flag instead.",
        ),
      },
      {
        id: "c-t3-l2-q4",
        question: t(
          "`volatile sig_atomic_t stop = 0;` — এখানে `volatile` এবং `sig_atomic_t` দুটোই কেন দরকার?",
          "In `volatile sig_atomic_t stop = 0;`, why are both `volatile` and `sig_atomic_t` needed?",
        ),
        options: [
          t("`sig_atomic_t` নিশ্চিত করে একটি সিগন্যালে আংশিক লেখা হবে না; `volatile` কম্পাইলারকে মান রেজিস্টারে ক্যাশ করা থেকে আটকায়", "`sig_atomic_t` prevents torn reads/writes on interruption; `volatile` stops the compiler from caching the flag in a register"),
          t("শুধু স্টাইলের জন্য, কোনোটিই বাধ্যতামূলক নয়", "Purely stylistic; neither is required"),
          t("এটি মাল্টি-কোর CPU-তে পূর্ণ mutex-এর কাজ করে", "It acts as a full mutex across CPU cores"),
          t("`volatile` ভ্যারিয়েবলকে স্ট্যাকের বদলে রোম-এ রাখে", "`volatile` stores the variable in ROM"),
        ],
        correctIndex: 0,
        explanation: t(
          "এটি সিঙ্গেল থ্রেডের মেইন লুপ ও তার সিগন্যাল হ্যান্ডলারের মাঝে কাজ করে (মাল্টিথ্রেড ডেটা রেসের জন্য C11 `_Atomic` লাগে)।",
          "This guarantees safety between a thread's main loop and its signal handler (multithread races need C11 `_Atomic`).",
        ),
      },
      {
        id: "c-t3-l2-q5",
        question: t(
          "চাইল্ড প্রসেসে `execvp()` ব্যর্থ হলে `exit(127)`-এর বদলে `_exit(127)` কেন কল করা হয়?",
          "Why call `_exit(127)` instead of `exit(127)` in a child when `execvp()` fails?",
        ),
        options: [
          t("`_exit` দ্রুততর, অন্য কোনো পার্থক্য নেই", "`_exit` is just faster; no other difference"),
          t("`exit()` প্যারেন্টের ক্লোন করা `stdio` বাফার ও `atexit` হ্যান্ডলার দ্বিতীয়বার চালাবে", "`exit()` would flush the parent's cloned `stdio` buffers and run `atexit` handlers a second time"),
          t("`exit()` চাইল্ডকে মারে না", "`exit()` does not terminate a child"),
          t("`_exit` প্যারেন্টকেও বন্ধ করে দেয়", "`_exit` also terminates the parent"),
        ],
        correctIndex: 1,
        explanation: t(
          "`_exit()` সরাসরি কার্নেলে গিয়ে প্রসেস শেষ করে — কোনো `stdio` flush বা `atexit` চালায় না।",
          "`_exit()` jumps straight to the kernel to terminate the process without flushing `stdio` or running `atexit` handlers.",
        ),
      },
    ],
    furtherReading: [
      {
        title: "The Linux Programming Interface",
        author: "Michael Kerrisk",
        section: t("Ch 20–22 (Signals) & Ch 24–27 (Processes: fork, exec, wait)", "Ch 20–22 (Signals) & Ch 24–27 (Processes: fork, exec, wait)"),
        url: "https://man7.org/tlpi/",
      },
      {
        title: "Advanced Programming in the UNIX Environment, 3e",
        author: "W. Richard Stevens & Stephen A. Rago",
        section: t("Ch 8 (Process Control, পৃ. ২২৭–২৮২) ও Ch 10 (Signals §§10.5–10.6, 10.14, পৃ. ৩২৭–৩৩১, ৩৪৯–৩৫৪; PDF পৃ. ৩৬২–৩৬৫, ৩৮৪–৩৮৮)", "Ch 8 (Process Control, pp. 227–282) & Ch 10 (Signals §§10.5–10.6, 10.14, pp. 327–331, 349–354; PDF pp. 362–365, 384–388)"),
      },
      {
        title: "Beej's Guide to C Programming (v1.1.2)",
        author: "Brian Hall",
        section: t("Ch 31.7 (EINTR ও SA_RESTART নোট, পৃ. ২৩৭–২৩৮; PDF পৃ. ২৪৭–২৪৮ — POSIX signals ISO C-এর বাইরে)", "Ch 31.7 (`EINTR` & `SA_RESTART` note, pp. 237–238; PDF pp. 247–248 — POSIX signals live outside ISO C)"),
        isFree: true,
        url: "https://beej.us/guide/bgc/",
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে: ৫টি শব্দ", "Before You Start: 5 Terms"),
        intro: t("প্রসেস কন্ট্রোল ও সিগন্যাল বোঝার মূল শব্দগুলো।", "Core vocabulary for process control and signals."),
        terms: [
          { term: "Copy-on-Write (CoW)", meaning: t("`fork`-এর পর মেমরি পেজ read-only শেয়ার রাখা; লেখার সময় কেবল সেই পেজ কপি করা।", "Sharing memory pages read-only after `fork` and duplicating a page only when written.") },
          { term: "zombie process", meaning: t("মৃত চাইল্ড যার exit status প্যারেন্ট `waitpid` দিয়ে সংগ্রহ করেনি।", "A terminated child whose exit status has not yet been reaped by `waitpid`.") },
          { term: "async-signal-safe", meaning: t("যে ফাংশন সিগন্যাল হ্যান্ডলারের ভেতরে নিরাপদে কল করা যায় (যেমন `write`, `_exit`)।", "A function safe to invoke inside a signal handler (e.g. `write`, `_exit`).") },
          { term: "sig_atomic_t", meaning: t("সিগন্যাল ইন্টারাপশনের মধ্যেও এক ধাপে পড়া/লেখা যায় এমন পূর্ণসংখ্যা টাইপ।", "An integer type guaranteed to be read/written in one step even across signal delivery.") },
          { term: "self-pipe trick", meaning: t("হ্যান্ডলারে নন-ব্লকিং পাইপে ১ বাইট লিখে `poll`/`epoll` ইভেন্ট লুপকে জাগানো।", "Writing 1 byte to a non-blocking pipe in a handler to wake a `poll`/`epoll` loop cleanly.") },
        ],
      },
      naiveExample: {
        heading: t("নাইভ কোড: হ্যান্ডলারে `printf` এবং zombie লিক", "Naive Code: `printf` in a Handler and Zombie Leak"),
        intro: t("একই সাথে দুটো ক্লাসিক প্রোডাকশন বাগ দেখো।", "See two classic production bugs side by side."),
        lang: "c",
        code: `#include <signal.h>
#include <stdio.h>
#include <unistd.h>

void bad_handler(int s) {
    printf("caught %d\\n", s); // NOT async-signal-safe!
}

int main(void) {
    signal(SIGCHLD, bad_handler); // legacy, non-portable
    if (fork() == 0) _exit(0);
    // never calls waitpid() -> zombie stays until parent exits!
    sleep(1);
    puts("parent still alive; child is <defunct>");
    return 0;
}`,
        output: `caught 17
parent still alive; child is <defunct>`,
        whyItFailed: [
          t("`printf` মেইন থ্রেডের `stdout` লকের সাথে ডেডলক করতে পারে — টেস্টে ৯৯% সময় ঠিক দেখায়, লোডে হ্যাং করে।", "`printf` can deadlock on the `stdout` lock held by main — passes 99% of tests and hangs under load."),
          t("`waitpid` না থাকায় চাইল্ড `<defunct>` zombie হয়ে PID টেবিলে ঝুলে থাকে।", "Without `waitpid`, the child stays `<defunct>` in the PID table."),
          t("legacy `signal()` পুরোনো সিস্টেমে একবার ফায়ার করে `SIG_DFL`-এ ফিরে যেতে পারে।", "Legacy `signal()` may reset to `SIG_DFL` after a single delivery on some systems."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: `fork()` একবার কল, দুবার রিটার্ন", "Step 1: `fork()` Returns Twice"),
          explain: t("প্যারেন্ট ও চাইল্ডের PID ও CoW ভ্যারিয়েবল আইসোলেশন দেখো।", "Observe PIDs and CoW isolation between parent and child."),
          lang: "c",
          code: `#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    int x = 10;
    fflush(NULL);
    pid_t pid = fork();
    if (pid == 0) {
        x = 99;
        printf("child x=%d\\n", x);
        _exit(0);
    }
    waitpid(pid, NULL, 0);
    printf("parent x=%d\\n", x);
    return 0;
}`,
          output: `child x=99
parent x=10`,
          breakdown: [
            t("চাইল্ড `x = 99` লেখায় শুধু ওই পেজটাই CoW কপি হয়।", "Writing `x = 99` triggers a CoW copy of only that page."),
            t("প্যারেন্টের `x` অপরিবর্তিত (`10`) থাকে।", "The parent's `x` remains untouched at `10`."),
            t("`waitpid` নিশ্চিত করে চাইল্ড আগে শেষ ও রিপিং হয়।", "`waitpid` ensures the child finishes and is reaped cleanly."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: `execvp()` দিয়ে ইমেজ প্রতিস্থাপন", "Step 2: Replace Image With `execvp()`"),
          explain: t("`argv[0]` প্রোগ্রামের নাম এবং শেষ এলিমেন্ট অবশ্যই `NULL`।", "`argv[0]` is the program name and the array must end with `NULL`."),
          lang: "c",
          code: `#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    fflush(NULL);
    pid_t pid = fork();
    if (pid == 0) {
        char *args[] = {"printf", "ran execvp!\\n", NULL};
        execvp("printf", args);
        _exit(127);
    }
    int st = 0;
    waitpid(pid, &st, 0);
    printf("exit=%d\\n", WIFEXITED(st) ? WEXITSTATUS(st) : -1);
    return 0;
}`,
          output: `ran execvp!
exit=0`,
          breakdown: [
            t("সফল `execvp` কখনো রিটার্ন করে না; `_exit(127)` কেবল ফাইল না পেলে চলে।", "A successful `execvp` never returns; `_exit(127)` runs only if execution fails."),
            t("`WIFEXITED` চেক না করে `WEXITSTATUS` পড়া ভুল — সিগন্যালে মারা গেলে এটি অর্থহীন।", "Always guard `WEXITSTATUS` with `WIFEXITED` in case a signal killed the child."),
            t("`execvp` `PATH` খুঁজে চালায়; নিরাপত্তার জন্য অনেক সময় `execv` দিয়ে পূর্ণ পাথ দেওয়া হয়।", "`execvp` searches `PATH`; security-sensitive code prefers `execv` with an absolute path."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: `SIGCHLD` ও non-blocking রিপিং লুপ", "Step 3: Reap Multiple Children With `WNOHANG`"),
          explain: t("স্ট্যান্ডার্ড সিগন্যাল coalesce হয়, তাই লুপ ছাড়া চাইল্ড বাদ পড়বে।", "Standard signals coalesce, so reaping without a loop leaks zombies."),
          lang: "c",
          code: `#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    for (int i = 0; i < 3; i++) {
        if (fork() == 0) _exit(i);
    }
    sleep(1);
    int reaped = 0, st = 0;
    while (waitpid(-1, &st, WNOHANG) > 0) reaped++;
    printf("reaped=%d\\n", reaped);
    return 0;
}`,
          output: `reaped=3`,
          breakdown: [
            t("`-1` মানে যেকোনো চাইল্ড; `WNOHANG` মানে কেউ বাকি না থাকলে ব্লক না করে `0` ফেরত দাও।", "`-1` matches any child; `WNOHANG` returns `0` immediately when none remain."),
            t("একটি `SIGCHLD` পেলেও লুপ ৩টি চাইল্ডকেই পরিষ্কার করে।", "Even if only one `SIGCHLD` arrived, the loop reaps all 3 children."),
            t("প্রোডাকশনে `SIGCHLD` হ্যান্ডলারে ফ্ল্যাগ তুলে মেইন লুপে এই রিপিং চালানো সবচেয়ে পরিষ্কার।", "In production, set a flag in the `SIGCHLD` handler and run this reap loop in the main loop."),
          ],
        },
        {
          stepTitle: t("ধাপ ৪: `sigaction` + Self-Pipe Trick", "Step 4: `sigaction` + Self-Pipe Trick"),
          explain: t("সিগন্যালকে সাধারণ readable fd-তে রূপান্তর করে `poll`/`epoll`-এর সাথে মেলানো।", "Convert an asynchronous signal into a readable fd for `poll`/`epoll`."),
          lang: "c",
          code: `#define _POSIX_C_SOURCE 200809L
#include <signal.h>
#include <stdio.h>
#include <unistd.h>

static int p[2];
static void wake(int sig) {
    unsigned char b = (unsigned char)sig;
    ssize_t r = write(p[1], &b, 1);
    (void)r;
}

int main(void) {
    if (pipe(p) < 0) return 1;
    struct sigaction sa = {0};
    sa.sa_handler = wake;
    sigemptyset(&sa.sa_mask);
    sigaction(SIGUSR1, &sa, NULL);
    raise(SIGUSR1);
    unsigned char got = 0;
    ssize_t n = read(p[0], &got, 1);
    printf("bytes=%zd sig=%s\\n", n, got == SIGUSR1 ? "SIGUSR1" : "other");
    return 0;
}`,
          output: `bytes=1 sig=SIGUSR1`,
          breakdown: [
            t("`write` POSIX তালিকাভুক্ত async-signal-safe ফাংশন।", "`write` is officially async-signal-safe under POSIX."),
            t("`sigaction` এর `sa_mask` খালি করলেও সিগন্যাল ডেলিভারির সময় ওই সিগন্যালটি নিজেই ব্লক থাকে।", "Even with an empty `sa_mask`, POSIX blocks the delivered signal while its handler runs."),
            t("মেইন লুপে `read` করে সাধারণ লক/প্রিন্ট/লগিং নিরাপদে করা যায়।", "The main loop reads the byte and safely uses locks, `printf`, and logging."),
          ],
        },
      ],
      symbolWarning: {
        title: t("চিহ্ন ও শব্দের ফাঁদ", "Symbol Traps"),
        items: [
          { symbol: "SA_RESTART", context: t("`sigaction.sa_flags`", "`sigaction.sa_flags`"), meaning: t("স্লো syscall-কে অটো-রিস্টার্ট করে; কিন্তু তখন `SIGINT`-এ সার্ভারের `read`/`accept` জাগবে না!", "Auto-restarts slow syscalls — but then `read`/`accept` will not wake up on `SIGINT`!") },
          { symbol: "WNOHANG", context: t("`waitpid` অপশন", "`waitpid` option"), meaning: t("থাকলে চাইল্ড শেষ না হলে `0` ফেরে (ত্রুটি নয়); `-1` হলে তবেই ত্রুটি (`ECHILD`)।", "Returns `0` when no child has changed state yet (not an error); `-1` signals an error (`ECHILD`).") },
          { symbol: "SIGKILL / SIGSTOP", context: t("ধরা যায় না এমন সিগন্যাল", "Uncatchable signals"), meaning: t("`sigaction(SIGKILL, ...)` সবসময় `-1` (`EINVAL`) দেয়; কখনো ignore বা catch করা যায় না।", "`sigaction(SIGKILL, ...)` always fails with `EINVAL`; they cannot be caught or ignored.") },
          { symbol: "_exit vs exit", context: t("`fork` এর পর চাইল্ডে", "In a forked child"), meaning: t("`_exit` সরাসরি কার্নেলে শেষ হয়; `exit` `stdio` বাফার ও `atexit` চালিয়ে ডুপ্লিকেট আউটপুট দেয়।", "`_exit` terminates straight in the kernel; `exit` flushes `stdio` and runs `atexit`, duplicating output.") },
        ],
      },
      expressionInspector: [
        { expr: "fork() == 0", type: "bool", value: "true in child", explanation: t("প্যারেন্টে চাইল্ডের PID (`>0`), ব্যর্থতায় `-1`।", "Parent gets child PID (`>0`); `-1` on error.") },
        { expr: "WIFEXITED(status)", type: "int", value: "non-zero on normal exit", explanation: t("এটি সত্য হলেই তবে `WEXITSTATUS(status)` নিরাপদ।", "Only inspect `WEXITSTATUS(status)` when this is non-zero.") },
        { expr: "WTERMSIG(status)", type: "int", value: "signal number", explanation: t("`WIFSIGNALED(status)` সত্য হলে কোন সিগন্যালে মরেছে তা জানায়।", "Tells which signal killed the child when `WIFSIGNALED(status)` is true.") },
        { expr: "sig_atomic_t", type: "integer typedef", value: "usually int", explanation: t("সিগন্যাল-সেফ ফ্ল্যাগ; তবে মাল্টিথ্রেড সিঙ্কের জন্য নয়।", "Signal-safe flag type; not a replacement for C11 atomics across threads.") },
      ],
      traps: [
        {
          title: t("হ্যান্ডলারে `malloc` বা `printf` ডেকে ডেডলক", "Deadlock From `malloc`/`printf` in a Handler"),
          severity: "crash",
          lang: "c",
          incorrectCode: `void on_term(int sig) {
    char *msg = malloc(64);
    snprintf(msg, 64, "shutting down %d\\n", sig);
    printf("%s", msg);
    free(msg);
}`,
          errorOutput: `[hangs forever inside __lll_lock_wait_private on arena lock]`,
          correctCode: `static volatile sig_atomic_t stop = 0;
void on_term(int sig) { (void)sig; stop = 1; }`,
          explanation: t(
            "মেইন কোড যদি `malloc`-এর অ্যারেনা লক ধরে থাকে আর তখনই `SIGTERM` আসে, একই থ্রেড নিজেই লকের জন্য চিরতরে অপেক্ষা করবে।",
            "If `SIGTERM` arrives while main holds `malloc`'s arena lock, the same thread waits forever for itself.",
          ),
        },
        {
          title: t("`SIGCHLD` হ্যান্ডলারে মাত্র একটি `waitpid`", "Calling `waitpid` Only Once per `SIGCHLD`"),
          severity: "perf",
          lang: "c",
          incorrectCode: `void on_chld(int sig) { (void)sig; waitpid(-1, NULL, WNOHANG); }`,
          errorOutput: `ps aux | grep defunct -> 482 zombie processes accumulated`,
          correctCode: `while (waitpid(-1, NULL, WNOHANG) > 0) {}`,
          explanation: t(
            "একসাথে ১০টি চাইল্ড মরলে কার্নেল মাত্র ১টি `SIGCHLD` ডেলিভারি করতে পারে। `while` লুপ না থাকলে বাকি ৯টি চিরকাল zombie থাকে।",
            "If 10 children exit together, the kernel may coalesce them into 1 `SIGCHLD`. Without a `while` loop, 9 stay zombies.",
          ),
        },
        {
          title: t("সিগন্যাল হ্যান্ডলারে `errno` নষ্ট করা", "Clobbering `errno` Inside a Signal Handler"),
          severity: "security",
          lang: "c",
          incorrectCode: `void on_usr(int sig) {
    (void)sig;
    write(log_fd, "hi\\n", 3); // overwrites global errno on failure!
}`,
          errorOutput: `main loop sees wrong errno (EPIPE instead of EINTR) and aborts`,
          correctCode: `void on_usr(int sig) {
    int saved = errno;
    (void)sig;
    ssize_t r = write(log_fd, "hi\\n", 3);
    (void)r;
    errno = saved;
}`,
          explanation: t(
            "হ্যান্ডলারের ভেতরের যেকোনো syscall `errno` বদলে দিতে পারে; শুরুতে সেভ ও শেষে রিস্টোর না করলে মেইন কোড ভুল ত্রুটি পড়ে।",
            "Any syscall inside a handler can overwrite `errno`; failing to save and restore it confuses error checks in the interrupted code.",
          ),
        },
      ],
      advancedDive: {
        heading: t("গভীরে: `sigprocmask`, `signalfd` ও আধুনিক `posix_spawn`", "Deep Dive: `sigprocmask`, `signalfd` & `posix_spawn`"),
        intro: t("বড় সার্ভারগুলোতে সিগন্যাল রেস এড়াতে আরও পরিষ্কার প্রিমিটিভ ব্যবহৃত হয়।", "Large servers use cleaner primitives to eliminate signal races altogether."),
        blocks: [
          {
            title: t("`pselect` / `sigprocmask` রেস বন্ধ করে", "Closing the Check-Then-Sleep Race"),
            body: t(
              "`if (!stop) pause();` এ রেস আছে: চেক আর `pause`-এর মাঝেই সিগন্যাল এসে পড়লে প্রসেস চিরতরে ঘুমিয়ে থাকে! সমাধান: আগে `sigprocmask` দিয়ে সিগন্যাল ব্লক করো এবং `sigsuspend` বা self-pipe ব্যবহার করো।",
              "`if (!stop) pause();` has a race: a signal arriving between the check and `pause()` leaves the process asleep forever! Fix it with `sigprocmask` + `sigsuspend`, or a self-pipe.",
            ),
          },
          {
            title: t("মাল্টিথ্রেডেড প্রসেসে `fork()` বিপজ্জনক", "`fork()` Is Hazardous in Multithreaded Processes"),
            body: t(
              "`fork()` শুধু কলিং থ্রেডকে ক্লোন করে; অন্য থ্রেড `malloc` লক ধরে থাকলে চাইল্ডে সেই লক চিরতরে বন্ধ থাকে! তাই `fork` ও `exec`-এর মাঝে শুধু async-signal-safe কল করো — অথবা `posix_spawn()` ব্যবহার করো।",
              "`fork()` clones only the calling thread; any mutex held by another thread stays locked forever in the child! Call only async-signal-safe functions between `fork` and `exec`, or prefer `posix_spawn()`.",
            ),
          },
          {
            title: t("Linux-এ `signalfd()` ও `pidfd_open()`", "Linux `signalfd()` and `pidfd_open()`"),
            body: t(
              "লিনাক্সে `signalfd()` ব্লক করা সিগন্যালকে সাধারণ `read`-যোগ্য fd বানায় — হ্যান্ডলার লেখারই দরকার হয় না, সরাসরি `epoll`-এ যোগ করা যায়।",
              "On Linux, `signalfd()` turns blocked signals into a normal readable fd — no handler needed, plug it straight into `epoll`.",
            ),
          },
          {
            title: t("`SA_RESTART` বনাম `EINTR` এবং Async-Signal-Safety (APUE §§10.5–10.6, 10.14; Beej Ch. 31.7)", "`SA_RESTART` vs `EINTR` & Async-Signal Safety (APUE §§10.5–10.6, 10.14; Beej Ch. 31.7)"),
            body: t(
              "POSIX `sigaction`-এ ডিফল্টভাবে `SA_RESTART` বন্ধ থাকে, তাই সিগন্যাল এলে `read`/`write`/`wait` `-1` ও `errno = EINTR` দিয়ে ফেরে। `SA_RESTART` দিলে সাধারণ সিগন্যালে syscall স্বয়ংক্রিয়ভাবে চালু হয় ঠিকই—কিন্তু `SIGALRM` টাইমআউটের জন্য এটি **কখনো** দেবে না (APUE Fig. 10.18, পৃ. ৩৫৪), আর `poll`/`select` বেশিরভাগ OS-এ `SA_RESTART` থাকলেও `EINTR` দিয়ে জাগে! আরও মনে রেখো, APUE Fig. 10.4 (পৃ. ৩৩১)-এর async-signal-safe কল (`write`, `waitpid`, `_exit`, `sem_post` ইত্যাদি) ছাড়া হ্যান্ডলারে কিছু ডাকবে না এবং ঢুকে `int saved = errno;` সেভ করে শেষে ফিরিয়ে দেবে।",
              "In POSIX `sigaction`, `SA_RESTART` is off by default so slow syscalls return `-1` with `errno = EINTR`. Enabling `SA_RESTART` auto-restarts calls like `read`/`waitpid`, yet you must **omit** it for `SIGALRM` I/O timeouts (APUE Fig. 10.18, p. 354)—and `poll`/`select` still return `EINTR` even with `SA_RESTART` on Linux/most UNIX systems. Inside any handler, call only async-signal-safe functions (APUE Fig. 10.4, p. 331: `write`, `waitpid`, `_exit`, `sem_post`, etc.) and always save/restore `errno`.",
            ),
          },
        ],
        checklist: [
          t("`fork()`-এর আগে `fflush(NULL)` এবং ব্যর্থ `exec`-এ `_exit()` দিয়েছি।", "I called `fflush(NULL)` before `fork()` and `_exit()` after a failed `exec`."),
          t("সব চাইল্ড `while (waitpid(..., WNOHANG) > 0)` লুপে রিপিং হয়।", "All children are reaped with a `waitpid` loop."),
          t("হ্যান্ডলারে `sigaction` ব্যবহার করেছি এবং `errno` সেভ-রিস্টোর করেছি।", "I used `sigaction` and saved/restored `errno` in the handler."),
          t("হ্যান্ডলারের ভেতরে কোনো `printf`/`malloc`/mutex নেই।", "No `printf`, `malloc`, or mutex calls appear inside any handler."),
        ],
      },
      practicePrompt: {
        title: t("অনুশীলনী: মিনি কমান্ড রানার", "Exercise: Mini Command Runner"),
        prompt: t(
          "`int run_cmd(char *const argv[])` লেখো যা `fork` + `execvp` + `waitpid` (`EINTR` সহ) চালায়; স্বাভাবিক এক্সিট হলে exit code (`0..255`), সিগন্যালে মরলে `128 + sig`, ব্যর্থতায় `-1` ফেরত দেয়।",
          "Write `int run_cmd(char *const argv[])` that runs `fork` + `execvp` + `waitpid` (handling `EINTR`), returning the exit code (`0..255`), `128 + sig` if signaled, or `-1` on failure.",
        ),
        hint: t("`WIFEXITED` এবং `WIFSIGNALED` দুটোই পরীক্ষা করো; চাইল্ডে `_exit(127)`।", "Check both `WIFEXITED` and `WIFSIGNALED`; call `_exit(127)` in the child."),
        lang: "c",
        sampleSolution: `int run_cmd(char *const argv[]) {
    fflush(NULL);
    pid_t pid = fork();
    if (pid < 0) return -1;
    if (pid == 0) {
        execvp(argv[0], argv);
        _exit(127);
    }
    int st = 0;
    while (waitpid(pid, &st, 0) < 0) {
        if (errno == EINTR) continue;
        return -1;
    }
    if (WIFEXITED(st)) return WEXITSTATUS(st);
    if (WIFSIGNALED(st)) return 128 + WTERMSIG(st);
    return -1;
}`,
      },
      nextBridge: {
        text: t(
          "দুটি আলাদা প্রসেস এবার নিজেদের মধ্যে কীভাবে দ্রুত ডেটা আদান-প্রদান করবে? পরের লেসনে `pipe`, FIFO, `mmap` ও POSIX shared memory।",
          "How do two separate processes exchange data cleanly and fast? Next: `pipe`, FIFOs, `mmap` and POSIX shared memory.",
        ),
        nextSlug: "c-ipc-pipes-mmap",
        nextTitle: t("IPC: Pipes, FIFOs ও `mmap`", "IPC: Pipes, FIFOs & `mmap`"),
      },
    },
  },

  // =========================================================================
  // LESSON 55: IPC — Anonymous Pipes, FIFOs, mmap & shm_open
  // =========================================================================
  {
    slug: "c-ipc-pipes-mmap",
    stageId: 1,
    order: 55,
    cCurriculumTier: 3,
    codeMode: "c-only",
    title: t(
      "IPC: Anonymous `pipe`, Named FIFO, `mmap` Zero-Copy ও `shm_open`",
      "IPC: Anonymous `pipe`, Named FIFO, `mmap` Zero-Copy & `shm_open`",
    ),
    shortTitle: t("Pipes, FIFOs ও `mmap`", "Pipes, FIFOs & `mmap`"),
    summary: t(
      "`pipe()` দিয়ে প্যারেন্ট-চাইল্ড ডেটা প্রবাহ এবং অব্যবহৃত প্রান্ত বন্ধ না করলে কেন EOF hang হয়; সম্পর্কহীন প্রসেসের জন্য named FIFO; `mmap()` zero-copy ফাইল ও শেয়ার্ড মেমরি (`MAP_SHARED` বনাম `MAP_PRIVATE`, `msync`, `munmap`, `SIGBUS` ট্রাঙ্কেশন ট্র্যাপ); এবং `shm_open` POSIX shared memory।",
      "Parent-child streaming with `pipe()` and why leaving unused ends open causes an EOF hang; named FIFOs for unrelated processes; zero-copy `mmap()` file and shared mappings (`MAP_SHARED` vs `MAP_PRIVATE`, `msync`, `munmap`, the `SIGBUS` truncation trap); and `shm_open` POSIX shared memory.",
    ),
    readMinutes: 25,
    difficulty: "Advanced",
    prerequisites: ["c-process-fork-exec-signals"],
    whyItMatters: t(
      "লিনাক্সের ইউনিক্স পাইপলাইন (`cmd1 | cmd2`) থেকে শুরু করে SQLite, LMDB, Kafka ও আধুনিক মেমরি-ম্যাপড ডাটাবেস — সবই দুটি ধারণার ওপর দাঁড়িয়ে: বাইট স্ট্রিম (`pipe`/FIFO) এবং পেজ-টেবিল ভিত্তিক zero-copy শেয়ারিং (`mmap`/`shm_open`)। একটি অব্যবহৃত write-end খোলা রাখলে প্রোডাকশন পাইপলাইন চিরতরে ঝুলে থাকে, আর ছোট ফাইলের বাইরে `mmap` স্পর্শ করলে `SIGBUS` ক্র্যাশ ঘটে।",
      "From Unix pipelines (`cmd1 | cmd2`) to SQLite, LMDB, Kafka and high-speed databases, IPC rests on two primitives: byte streams (`pipe`/FIFO) and page-table zero-copy sharing (`mmap`/`shm_open`). One unclosed write-end hangs a pipeline forever, while touching an `mmap` beyond a shrunk file crashes with `SIGBUS`.",
    ),
    mentalModel: {
      heading: t(
        "`pipe` হলো কার্নেল-বাফার্ড একমুখী নল, `mmap` হলো পেজ-ক্যাশকে সরাসরি পয়েন্টার বানানো",
        "A `pipe` Is a Kernel-Buffered One-Way Hose; `mmap` Turns the Page Cache Into Pointers",
      ),
      paragraphs: [
        t(
          "`pipe(p)` দুটি fd দেয়: `p[0]` পড়া ও `p[1]` লেখা। কার্নেল একটি রিং বাফার (লিনাক্সে সাধারণত ৬৪ KiB) রাখে। **সবচেয়ে গুরুত্বপূর্ণ নিয়ম**: পাঠক (reader) কেবল তখনই `read() == 0` (EOF) পাবে যখন **প্রতিটি প্রসেসে** ওই পাইপের সব `p[1]` (write end) বন্ধ হয়ে গেছে! `fork()`-এর পর প্যারেন্ট নিজের `p[1]` বন্ধ না করলে রিডার চিরতরে অপেক্ষা করে।",
          "`pipe(p)` yields two fds: `p[0]` for reading and `p[1]` for writing, backed by a kernel ring buffer (typically 64 KiB on Linux). **The golden rule**: a reader sees `read() == 0` (EOF) ONLY when **every** write-end `p[1]` across **every** process is closed! Forgetting to close `p[1]` after `fork()` hangs the reader forever.",
        ),
        t(
          "Named FIFO (`mkfifo`) একই পাইপ কিন্তু ফাইলসিস্টেমে নাম থাকায় সম্পর্কহীন দুটি প্রসেসও একে অপরকে খুঁজে পায়। অন্যদিকে `mmap()` ফাইল বা `shm_open` অবজেক্টকে সরাসরি প্রসেসের ভার্চুয়াল অ্যাড্রেস স্পেসে ম্যাপ করে: `MAP_SHARED` করলে লেখাগুলো অন্য প্রসেস ও ফাইলে প্রতিফলিত হয়, `MAP_PRIVATE` করলে লেখাগুলো Copy-on-Write হয়ে শুধু নিজের প্রসেসে থাকে।",
          "A named FIFO (`mkfifo`) is the same pipe with a filesystem path so unrelated processes can meet. By contrast, `mmap()` maps a file or `shm_open` object directly into your virtual address space: `MAP_SHARED` propagates writes to other processes and the backing file, while `MAP_PRIVATE` uses Copy-on-Write so changes stay private.",
        ),
        t(
          "`mmap` দ্রুত কারণ `read()`/`write()`-এর বাড়তি user↔kernel কপি নেই (zero-copy)। কিন্তু কোনো ফাইল ম্যাপ করার পর কেউ যদি সেটিকে `ftruncate` দিয়ে ছোট করে ফেলে, ওই হারানো পেজে অ্যাক্সেস করলেই কার্নেল `SIGSEGV` নয় বরং **`SIGBUS`** ছুঁড়ে মেরে ফেলে!",
          "`mmap` avoids extra user↔kernel copies (zero-copy). However, if the backing file is truncated smaller than the mapping, accessing a page past the new end crashes with **`SIGBUS`** (not `SIGSEGV`)!",
        ),
      ],
      analogy: t(
        "`pipe` হলো দুই ঘরের মাঝে চিঠি পাঠানোর স্লট — স্লটের সব দরজা বন্ধ না হওয়া পর্যন্ত পোস্টম্যান নতুন চিঠির আশায় বসে থাকে। `mmap` হলো একই হোয়াইটবোর্ড দুটি ঘরে কাঁচের দেয়াল দিয়ে শেয়ার করা — যা লিখবে অন্য ঘর সঙ্গে সঙ্গে দেখবে।",
        "A `pipe` is a mail slot between rooms — the postman waits until every sending door is shut. `mmap` is a shared whiteboard visible through a glass wall — write on it and the other room sees it instantly.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি চাইল্ড প্রসেস `pipe` থেকে EOF পর্যন্ত পড়ে বের হয়। প্যারেন্ট `p[1]`-এ ডেটা লিখে `waitpid` ডাকে, কিন্তু `close(p[1])` করতে ভুলে যায়। কী হবে?",
        "A child reads a `pipe` until EOF and exits. The parent writes to `p[1]` and calls `waitpid`, forgetting `close(p[1])`. What happens?",
      ),
      answer: t(
        "ডেডলক! প্যারেন্টের `p[1]` তখনও খোলা থাকায় চাইল্ড `read()`-এ EOF না পেয়ে চিরতরে ব্লক থাকে, আর প্যারেন্ট `waitpid()`-এ চাইল্ডের জন্য চিরতরে অপেক্ষা করে।",
        "Deadlock! Because the parent still holds `p[1]` open, the child blocks forever in `read()` waiting for EOF, while the parent blocks forever in `waitpid()` waiting for the child.",
      ),
    },
    visualizerId: "paging-tlb",
    visualizerIntro: t(
      "পেজিং ও TLB ডায়াগ্রামে দেখো কীভাবে দুটি আলাদা প্রসেসের ভিন্ন ভার্চুয়াল ঠিকানা একই ফিজিক্যাল RAM পেজে (`MAP_SHARED`) ম্যাপ হয় — শূন্য কপি!",
      "Watch how paging maps different virtual addresses in two processes onto the exact same physical RAM page (`MAP_SHARED`) — zero copies!",
    ),
    codeExample: {
      title: t("`pipe` EOF প্যাটার্ন ও `mmap` (`MAP_SHARED` + `msync` + `munmap`)", "`pipe` EOF Pattern & `mmap` (`MAP_SHARED` + `msync` + `munmap`)"),
      description: t(
        "একই প্রোগ্রামে দুটি নিরাপদ IPC কৌশল: প্যারেন্ট-চাইল্ড `pipe` (সঠিক প্রান্ত বন্ধসহ) এবং ফাইল-ব্যাকড `mmap` দিয়ে zero-copy ইন-প্লেস পরিবর্তন।",
        "Two clean IPC techniques in one program: parent-child `pipe` (with proper end closing) and zero-copy in-place edits via file-backed `mmap`.",
      ),
      c: {
        code: `#define _POSIX_C_SOURCE 200809L
#include <errno.h>
#include <fcntl.h>
#include <stdint.h>
#include <stdio.h>
#include <string.h>
#include <sys/mman.h>
#include <sys/wait.h>
#include <unistd.h>

static int demo_pipe(void) {
    int p[2];
    if (pipe(p) < 0) { perror("pipe"); return -1; }

    fflush(NULL);
    pid_t pid = fork();
    if (pid < 0) { perror("fork"); close(p[0]); close(p[1]); return -1; }

    if (pid == 0) {
        close(p[1]); // child does NOT write -> closing unlocks EOF!
        char buf[64];
        size_t total = 0;
        for (;;) {
            ssize_t r = read(p[0], buf, sizeof buf);
            if (r < 0) { if (errno == EINTR) continue; _exit(1); }
            if (r == 0) break; // EOF reached because parent closed p[1]
            total += (size_t)r;
        }
        close(p[0]);
        printf("pipe child read %zu bytes cleanly\\n", total);
        _exit(0);
    }

    close(p[0]); // parent does NOT read
    const char msg[] = "zero-hang pipe payload";
    if (write(p[1], msg, sizeof msg - 1) != (ssize_t)(sizeof msg - 1)) {
        perror("write");
    }
    close(p[1]); // triggers EOF in child
    waitpid(pid, NULL, 0);
    return 0;
}

static int demo_mmap(void) {
    const char *path = "mmap_demo.bin";
    const size_t len = 4096;
    int fd = open(path, O_RDWR | O_CREAT | O_TRUNC | O_CLOEXEC, 0600);
    if (fd < 0) { perror("open"); return -1; }

    // Size the file BEFORE touching mapped bytes (avoids SIGBUS!).
    if (ftruncate(fd, (off_t)len) < 0) { perror("ftruncate"); close(fd); return -1; }

    uint8_t *map = mmap(NULL, len, PROT_READ | PROT_WRITE, MAP_SHARED, fd, 0);
    if (map == MAP_FAILED) { perror("mmap"); close(fd); return -1; }
    close(fd); // safe to close fd after mmap; mapping keeps a kernel reference

    const char greeting[] = "mapped-hello";
    memcpy(map, greeting, sizeof greeting);
    if (msync(map, len, MS_SYNC) < 0) perror("msync");

    printf("mmap contents: %s\\n", (char *)map);
    munmap(map, len);
    unlink(path);
    return 0;
}

int main(void) {
    if (demo_pipe() < 0) return 1;
    if (demo_mmap() < 0) return 1;
    return 0;
}`,
        note: t(
          "`mmap` ব্যর্থ হলে `NULL` নয় বরং **`MAP_FAILED`** ফেরত দেয়! আর `mmap`-এর পর `close(fd)` নিরাপদ — কার্নেল ম্যাপিংয়ের রেফারেন্স আলাদাভাবে ধরে রাখে। Linux-এ `shm_open` লিংক করতে প্রয়োজনে `-lrt` দাও।",
          "`mmap` returns **`MAP_FAILED`** (not `NULL`) on error! Calling `close(fd)` right after `mmap` is safe because the kernel keeps its own reference. Link with `-lrt` on older glibc if using `shm_open`.",
        ),
        runCmd: "gcc -Wall -Wextra -pthread -std=c17 ipc_demo.c -o ipc_demo && ./ipc_demo",
      },
      rust: rustStub("Pipes and mmap"),
      csharp: csharpStub("Pipes and mmap"),
    },
    keyTakeaways: [
      {
        title: t("পাইপে অব্যবহৃত প্রান্ত সঙ্গে সঙ্গে বন্ধ করো", "Close Unused Pipe Ends Immediately"),
        detail: t(
          "একটিও `p[1]` খোলা থাকলে রিডার EOF পাবে না (hang); একটিও `p[0]` খোলা না থাকলে রাইটার `SIGPIPE`/`EPIPE` পাবে।",
          "If any `p[1]` stays open, readers never see EOF (hang); if no `p[0]` stays open, writers get `SIGPIPE`/`EPIPE`.",
        ),
      },
      {
        title: t("`mmap` করার আগে ফাইলের সাইজ নিশ্চিত করো", "Ensure Backing File Size Before Touching `mmap`"),
        detail: t(
          "০-বাইটের ফাইলে বা ট্রাঙ্কেটেড ফাইলের বাইরে `mmap` স্পর্শ করলে `SIGBUS` ক্র্যাশ ঘটে। আগে `ftruncate` করো।",
          "Touching an `mmap` on a 0-byte or truncated file raises `SIGBUS`. Always `ftruncate` to size first.",
        ),
      },
      {
        title: t("`MAP_SHARED` বনাম `MAP_PRIVATE`", "`MAP_SHARED` vs `MAP_PRIVATE`"),
        detail: t(
          "`MAP_SHARED` অন্য প্রসেস ও ফাইলে লেখা দেখায়; `MAP_PRIVATE` CoW করে শুধু নিজের প্রসেসে রাখে।",
          "`MAP_SHARED` propagates writes to other processes and the file; `MAP_PRIVATE` isolates writes via CoW.",
        ),
      },
      {
        title: t("`shm_open` শেষে `shm_unlink` করতে ভুলবে না", "Always Pair `shm_open` With `shm_unlink`"),
        detail: t(
          "POSIX shared memory অবজেক্ট প্রসেস মরলেও `/dev/shm`-এ থেকে যায় যতক্ষণ `shm_unlink` না করা হয়।",
          "POSIX shared memory objects persist in `/dev/shm` even after processes exit until `shm_unlink` removes them.",
        ),
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "c-t3-l3-q1",
        question: t(
          "একটি পাইপের রিডার কখন `read() == 0` (EOF) ফেরত পায়?",
          "When does a reader on a pipe receive `read() == 0` (EOF)?",
        ),
        options: [
          t("যখন পাইপে আপাতত কোনো ডেটা নেই", "Whenever the pipe is temporarily empty"),
          t("যখন `read` একবার `EINTR` দেয়", "After `read` returns `EINTR` once"),
          t("যখন রাইটার `\\n` পাঠায়", "Whenever the writer sends `\\n`"),
          t("যখন প্রতিটি প্রসেসে ওই পাইপের সব write-end (`p[1]`) বন্ধ হয়ে গেছে এবং বাফার খালি", "When every write-end (`p[1]`) across all processes is closed and the buffer is empty"),
        ],
        correctIndex: 3,
        explanation: t(
          "খালি পাইপে রাইটার খোলা থাকলে `read` ব্লক করে (বা নন-ব্লকিং মোডে `EAGAIN` দেয়); EOF কেবল সব রাইটার বন্ধ হলেই আসে।",
          "An empty pipe with an open writer blocks (or returns `EAGAIN` when non-blocking); EOF arrives only when all writers close.",
        ),
      },
      {
        id: "c-t3-l3-q2",
        question: t(
          "একটি ফাইল `mmap()` করে ব্যবহারের সময় অন্য কোনো প্রসেস `ftruncate(fd, 0)` করে ফাইলটি ছোট করে ফেললে ওই পেজে পড়তে গেলে কোন সিগন্যাল আসে?",
          "If another process shrinks a mapped file with `ftruncate(fd, 0)`, which signal crashes a read to the vanished page?",
        ),
        options: [
          t("`SIGPIPE`", "`SIGPIPE`"),
          t("`SIGBUS`", "`SIGBUS`"),
          t("`SIGHUP`", "`SIGHUP`"),
          t("`SIGCHLD`", "`SIGCHLD`"),
        ],
        correctIndex: 1,
        explanation: t(
          "ভার্চুয়াল অ্যাড্রেসটি বৈধ ম্যাপিংয়ের ভেতরে আছে কিন্তু ফাইল-ব্যাকিং পেজ নেই — তাই কার্নেল `SIGBUS` দেয়।",
          "The address lies inside a valid mapping, yet no backing page exists in the file — so the kernel raises `SIGBUS`.",
        ),
      },
      {
        id: "c-t3-l3-q3",
        question: t(
          "`mmap(NULL, 4096, PROT_READ | PROT_WRITE, MAP_PRIVATE, fd, 0)` এর মাধ্যমে মেমরিতে লিখলে আসল ফাইলে কী হবে?",
          "If you write through `mmap(..., PROT_READ | PROT_WRITE, MAP_PRIVATE, fd, 0)`, what happens to the backing file?",
        ),
        options: [
          t("আসল ফাইল অপরিবর্তিত থাকে; পরিবর্তনটি Copy-on-Write হয়ে শুধু এই প্রসেসের জন্য থাকে", "The backing file stays unchanged; writes create private Copy-on-Write pages"),
          t("আসল ফাইল সাথে সাথে পরিবর্তিত হয়", "The backing file is modified immediately"),
          t("`mmap` সবসময় `EINVAL` দেয়", "`mmap` always fails with `EINVAL`"),
          t("ফাইলটি মুছে যায়", "The file is deleted"),
        ],
        correctIndex: 0,
        explanation: t(
          "ফাইলে পরিবর্তন পাঠাতে `MAP_SHARED` লাগে (এবং ডিস্কে নিশ্চিত করতে `msync`)।",
          "Propagating changes to the file requires `MAP_SHARED` (plus `msync` for durability).",
        ),
      },
      {
        id: "c-t3-l3-q4",
        question: t(
          "`mmap()` ব্যর্থ হলে কোন মানটি চেক করতে হবে?",
          "Which return value must you check for `mmap()` failure?",
        ),
        options: [
          t("`map == NULL`", "`map == NULL`"),
          t("`map == MAP_FAILED`", "`map == MAP_FAILED`"),
          t("`map == 0`", "`map == 0`"),
          t("`errno == EOF`", "`errno == EOF`"),
        ],
        correctIndex: 1,
        explanation: t(
          "`MAP_FAILED` হলো `(void *)-1`; `NULL` চেক করলে ব্যর্থতা ধরা পড়ে না এবং ডিরিফারেন্সে ক্র্যাশ করে।",
          "`MAP_FAILED` is `(void *)-1`; checking `NULL` misses failures and crashes on dereference.",
        ),
      },
      {
        id: "c-t3-l3-q5",
        question: t(
          "সম্পর্কহীন দুটি প্রসেস কীভাবে ফাইলসিস্টেম পাথ ব্যবহার করে স্ট্রিম IPC করতে পারে?",
          "How can two unrelated processes perform stream IPC via a filesystem path?",
        ),
        options: [
          t("`mkfifo()` দিয়ে তৈরি named FIFO উভয়ে `open()` করে", "Both call `open()` on a named FIFO created with `mkfifo()`"),
          t("`pipe()` দিয়ে (ফাইলসিস্টেম পাথ লাগে)", "Using `pipe()` (which takes a filesystem path)"),
          t("শুধু `fork()` দিয়ে", "Only through `fork()`"),
          t("`dup2()` দিয়ে দুটি প্রসেসের fd সরাসরি জোড়া লাগিয়ে", "By joining fds across processes with `dup2()`"),
        ],
        correctIndex: 0,
        explanation: t(
          "Anonymous `pipe` কেবল সাধারণ পূর্বপুরুষ থাকা প্রসেসে কাজ করে; named FIFO পাথ দিয়ে সম্পর্কহীন প্রসেসকেও সংযুক্ত করে।",
          "Anonymous pipes require a common ancestor; a named FIFO connects unrelated processes via its pathname.",
        ),
      },
    ],
    furtherReading: [
      {
        title: "The Linux Programming Interface",
        author: "Michael Kerrisk",
        section: t("Ch 44 (Pipes and FIFOs), Ch 49 (Memory Mappings) & Ch 54 (POSIX Shared Memory)", "Ch 44 (Pipes and FIFOs), Ch 49 (Memory Mappings) & Ch 54 (POSIX Shared Memory)"),
        url: "https://man7.org/tlpi/",
      },
      {
        title: "Advanced Programming in the UNIX Environment, 3e",
        author: "W. Richard Stevens & Stephen A. Rago",
        section: t("Ch 14.8 (Memory-Mapped I/O, পৃ. ৫২৫–৫৩১) ও Ch 15 (IPC, পৃ. ৫৩৩–৫৮৭; PDF পৃ. ৫৬৭–৬২১)", "Ch 14.8 (Memory-Mapped I/O, pp. 525–531) & Ch 15 (Interprocess Communication, pp. 533–587; PDF pp. 567–621)"),
      },
      {
        title: "Modern C, 3e",
        author: "Jens Gustedt",
        section: t("Ch 20–21 (Systems, Threads & Atomics)", "Ch 20–21 (Systems, Threads & Atomics)"),
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে: ৫টি শব্দ", "Before You Start: 5 Terms"),
        intro: t("পাইপ ও মেমরি ম্যাপিংয়ের মূল পাঁচটি ধারণা।", "Five essentials for pipes and memory mappings."),
        terms: [
          { term: "PIPE_BUF", meaning: t("পাইপে অ্যাটমিকভাবে লেখা যায় এমন সর্বোচ্চ বাইট সীমা (POSIX সর্বনিম্ন ৫১২, লিনাক্সে ৪ KiB)।", "Maximum size guaranteed to write atomically to a pipe (512 POSIX min, 4 KiB on Linux).") },
          { term: "FIFO", meaning: t("`mkfifo` দিয়ে তৈরি ফাইলসিস্টেম-নামযুক্ত পাইপ; সম্পর্কহীন প্রসেসের জন্য।", "A filesystem-named pipe created with `mkfifo` for unrelated processes.") },
          { term: "MAP_SHARED", meaning: t("ম্যাপিংয়ে লেখা অন্য প্রসেস ও ফাইলে প্রতিফলিত হয়।", "Writes through the mapping are visible to other processes and the file.") },
          { term: "SIGBUS", meaning: t("ব্যাকিং ফাইলের আকারের বাইরের ম্যাপড পেজ স্পর্শ করলে কার্নেল এই সিগন্যাল দেয়।", "Signal raised when accessing a mapped page beyond the backing file's end.") },
          { term: "shm_open", meaning: t("ডিস্ক ফাইল ছাড়াই `/dev/shm`-এ নামযুক্ত POSIX shared memory অবজেক্ট তৈরি করে।", "Creates or opens a named POSIX shared-memory object in `/dev/shm`.") },
        ],
      },
      naiveExample: {
        heading: t("নাইভ কোড: `p[1]` বন্ধ না করে EOF আশা করা", "Naive Code: Expecting EOF Without Closing `p[1]`"),
        intro: t("নতুনরা ভাবে 'প্যারেন্ট আর লিখছে না, তাই চাইল্ডের `read` থেমে যাবে'। বাস্তবে কী হয় দেখো।", "Beginners assume 'the parent stopped writing, so the child will finish'. Watch what actually happens."),
        lang: "c",
        code: `#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    int p[2];
    if (pipe(p) < 0) return 1;
    if (fork() == 0) {
        // BUG: child did NOT close p[1]!
        char buf[32];
        while (read(p[0], buf, sizeof buf) > 0) {}
        _exit(0); // never reached!
    }
    if (write(p[1], "ok", 2) != 2) return 1;
    close(p[1]); // parent closed its copy, but child still holds p[1]!
    waitpid(-1, NULL, 0); // hangs forever
    return 0;
}`,
        output: `[deadlock: child waits on read(p[0]), parent waits on waitpid()]`,
        whyItFailed: [
          t("`fork()`-এর পর চাইল্ডও `p[1]`-এর একটি কপি পেয়েছিল।", "After `fork()`, the child inherited its own open copy of `p[1]`."),
          t("প্যারেন্ট নিজের `p[1]` বন্ধ করলেও চাইল্ডেরটা খোলা থাকায় কার্নেল ভাবে 'আরও ডেটা আসতে পারে'।", "Even after the parent closed `p[1]`, the kernel sees the child's open write-end and never sends EOF."),
          t("সমাধান: চাইল্ডের শুরুতেই `close(p[1])` এবং প্যারেন্টে `close(p[0])`।", "Fix: `close(p[1])` immediately in the child and `close(p[0])` in the parent."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: দুই প্রান্তের পরিষ্কার মালিকানা", "Step 1: Clean Ownership of Pipe Ends"),
          explain: t("চাইল্ডে `p[1]` এবং প্যারেন্টে `p[0]` বন্ধ করে EOF নিশ্চিত করো।", "Close `p[1]` in the child and `p[0]` in the parent so EOF fires cleanly."),
          lang: "c",
          code: `#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    int p[2];
    if (pipe(p) < 0) return 1;
    if (fork() == 0) {
        close(p[1]);
        char buf[16];
        ssize_t n = read(p[0], buf, sizeof buf - 1);
        if (n > 0) { buf[n] = '\\0'; printf("got: %s\\n", buf); }
        close(p[0]);
        _exit(0);
    }
    close(p[0]);
    if (write(p[1], "ping", 4) != 4) return 1;
    close(p[1]);
    waitpid(-1, NULL, 0);
    puts("done");
    return 0;
}`,
          output: `got: ping
done`,
          breakdown: [
            t("রাইট-এন্ডের একমাত্র মালিক প্যারেন্ট; বন্ধ করলেই EOF।", "The parent is the sole owner of `p[1]`; closing it triggers EOF."),
            t("রিড-এন্ডের একমাত্র মালিক চাইল্ড; প্যারেন্ট বন্ধ রাখলে ডেডলক হয় না।", "The child solely owns `p[0]`; no dangling reference remains."),
            t("একই `pipe` ব্যবহারের সময় দুদিকেই যোগাযোগ করতে চাইলে দুটি আলাদা পাইপ লাগে।", "Full-duplex communication requires two pipes, not one."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: Named FIFO তৈরি", "Step 2: Creating a Named FIFO"),
          explain: t("`mkfifo` ফাইলসিস্টেমে এন্ট্রি বানায়; `O_RDONLY` ও `O_WRONLY` উভয়ই অপর প্রান্ত না খোলা পর্যন্ত ব্লক করে।", "`mkfifo` creates a pathname entry; opening for read or write blocks until the peer opens the opposite end."),
          lang: "c",
          code: `#include <fcntl.h>
#include <stdio.h>
#include <sys/stat.h>
#include <unistd.h>

int main(void) {
    const char *fifo = "/tmp/demo_fifo_c";
    unlink(fifo);
    if (mkfifo(fifo, 0600) < 0) { perror("mkfifo"); return 1; }
    int rfd = open(fifo, O_RDONLY | O_NONBLOCK);
    int wfd = open(fifo, O_WRONLY | O_NONBLOCK);
    if (write(wfd, "hi", 2) != 2) return 1;
    char buf[4] = {0};
    ssize_t n = read(rfd, buf, 2);
    printf("fifo read %zd: %s\\n", n, buf);
    close(rfd); close(wfd); unlink(fifo);
    return 0;
}`,
          output: `fifo read 2: hi`,
          breakdown: [
            t("`O_NONBLOCK` ছাড়া একই প্রসেসে `open(O_RDONLY)` অপর রাইটার না থাকায় আটকে যেত।", "Without `O_NONBLOCK`, `open(O_RDONLY)` in a single process would block waiting for a writer."),
            t("আসল প্রোগ্রামে দুটি আলাদা প্রসেস সাধারণ ব্লকিং `open` করে।", "In real apps, two separate processes simply open both ends in blocking mode."),
            t("শেষে `unlink` করে অস্থায়ী FIFO মুছে ফেলা উচিত।", "Always `unlink` temporary FIFOs when finished."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: `MAP_SHARED` দিয়ে প্যারেন্ট-চাইল্ড শেয়ার্ড মেমরি", "Step 3: Anonymous `MAP_SHARED` Across `fork()`"),
          explain: t("`MAP_ANONYMOUS | MAP_SHARED` দিয়ে কোনো ফাইল ছাড়াই দ্রুত মেমরি শেয়ার করা যায়।", "`MAP_ANONYMOUS | MAP_SHARED` shares memory across `fork()` with no backing file."),
          lang: "c",
          code: `#define _POSIX_C_SOURCE 200809L
#include <stdio.h>
#include <sys/mman.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    int *shared = mmap(NULL, sizeof *shared, PROT_READ | PROT_WRITE,
                       MAP_SHARED | MAP_ANONYMOUS, -1, 0);
    if (shared == MAP_FAILED) return 1;
    *shared = 1;
    if (fork() == 0) {
        *shared = 42;
        _exit(0);
    }
    waitpid(-1, NULL, 0);
    printf("shared=%d\\n", *shared);
    munmap(shared, sizeof *shared);
    return 0;
}`,
          output: `shared=42`,
          breakdown: [
            t("`MAP_SHARED` বলেই চাইল্ডের লেখা প্যারেন্ট সরাসরি দেখতে পেল (CoW হয়নি)।", "Because of `MAP_SHARED`, the child's write is immediately visible to the parent (no CoW split)."),
            t("সমান্তরাল লেখার ক্ষেত্রে অবশ্যই সিঙ্ক্রোনাইজেশন (atomic/mutex/semaphore) লাগবে।", "Concurrent writes still need synchronization (atomics, process-shared mutex or semaphore)."),
            t("কাজ শেষে `munmap` দিয়ে ম্যাপিং মুক্ত করো।", "Always release the mapping with `munmap`."),
          ],
        },
        {
          stepTitle: t("ধাপ ৪: `shm_open` POSIX Shared Memory", "Step 4: POSIX Shared Memory With `shm_open`"),
          explain: t("সম্পর্কহীন প্রসেসের জন্য নামযুক্ত shared memory অবজেক্ট তৈরি করে `ftruncate` + `mmap`।", "Create a named shared-memory object for unrelated processes with `ftruncate` + `mmap`."),
          lang: "c",
          code: `#define _POSIX_C_SOURCE 200809L
#include <fcntl.h>
#include <stdio.h>
#include <sys/mman.h>
#include <unistd.h>

int main(void) {
    const char *name = "/c_tier3_shm_demo";
    int fd = shm_open(name, O_CREAT | O_RDWR | O_CLOEXEC, 0600);
    if (fd < 0) { perror("shm_open"); return 1; }
    if (ftruncate(fd, 4096) < 0) { perror("ftruncate"); close(fd); return 1; }
    int *val = mmap(NULL, 4096, PROT_READ | PROT_WRITE, MAP_SHARED, fd, 0);
    close(fd);
    if (val == MAP_FAILED) { shm_unlink(name); return 1; }
    *val = 777;
    printf("shm val=%d\\n", *val);
    munmap(val, 4096);
    shm_unlink(name);
    return 0;
}`,
          output: `shm val=777`,
          breakdown: [
            t("নামের শুরুতে অবশ্যই একটি `/` থাকতে হয় (যেমন `/c_tier3_shm_demo`)।", "The object name must start with a leading `/` (like `/c_tier3_shm_demo`)."),
            t("নতুন `shm_open` অবজেক্টের সাইজ শুরুতে `0`; তাই `ftruncate` বাধ্যতামূলক।", "A newly created `shm_open` object has size `0`, so `ftruncate` is mandatory."),
            t("শেষে `shm_unlink` না করলে `/dev/shm`-এ মেমরি থেকে যায়।", "Without `shm_unlink`, the object lingers in `/dev/shm` consuming RAM."),
          ],
        },
      ],
      symbolWarning: {
        title: t("চিহ্ন ও শব্দের ফাঁদ", "Symbol Traps"),
        items: [
          { symbol: "MAP_FAILED", context: t("`mmap` এর ত্রুটি মান", "Error return of `mmap`"), meaning: t("এটি `(void *)-1`, `NULL` নয়! `if (!map)` লিখলে বাগ লুকিয়ে থাকে।", "It is `(void *)-1`, NOT `NULL`! Writing `if (!map)` silently misses errors.") },
          { symbol: "SIGPIPE", context: t("সব reader বন্ধ পাইপে `write`", "Writing to a pipe with no readers"), meaning: t("ডিফল্টে প্রসেসকে সাথে সাথে মেরে ফেলে। সার্ভারে `SIGPIPE` উপেক্ষা করে `EPIPE` হ্যান্ডল করা হয়।", "Kills the process by default. Servers ignore `SIGPIPE` and handle `EPIPE`.") },
          { symbol: "MS_SYNC vs MS_ASYNC", context: t("`msync` ফ্ল্যাগ", "`msync` flags"), meaning: t("`MS_SYNC` ডিস্কে লেখা শেষ না হওয়া পর্যন্ত ব্লক করে; `MS_ASYNC` শুধু ফ্লাশ শিডিউল করে।", "`MS_SYNC` waits until data hits storage; `MS_ASYNC` only schedules flushing.") },
          { symbol: "PROT_READ | PROT_WRITE", context: t("`mmap` প্রোটেকশন", "`mmap` protection bits"), meaning: t("ফাইল যদি `O_RDONLY` খোলা থাকে তবে `MAP_SHARED | PROT_WRITE` `EACCES` দিয়ে ব্যর্থ হবে।", "Using `MAP_SHARED | PROT_WRITE` on an `O_RDONLY` fd fails with `EACCES`.") },
        ],
      },
      expressionInspector: [
        { expr: "pipe(p) /* returns 0 */", type: "int", value: "p[0]=read, p[1]=write", explanation: t("`p[0]` সবসময় পড়ার, `p[1]` লেখার প্রান্ত।", "`p[0]` is always the read end, `p[1]` the write end.") },
        { expr: "mmap(...) == MAP_FAILED", type: "bool", value: "true on error", explanation: t("ত্রুটিতে `errno` সেট হয় (`EINVAL`, `EACCES`, `ENOMEM`)।", "Check `errno` on failure (`EINVAL`, `EACCES`, `ENOMEM`).") },
        { expr: "ftruncate(fd, 4096)", type: "int", value: "0 on success", explanation: t("নতুন ফাইলে `mmap` করার আগে অবশ্যই ব্যাকিং সাইজ বাড়াতে হয়।", "Grows a fresh file so mapped pages actually exist.") },
        { expr: "munmap(ptr, len)", type: "int", value: "0 on success", explanation: t("ম্যাপ করা ঠিকানা ও দৈর্ঘ্য দুটোই মুক্ত করো।", "Releases the virtual-address range back to the kernel.") },
      ],
      traps: [
        {
          title: t("খালি ফাইলে `mmap` লিখে `SIGBUS` ক্র্যাশ", "`SIGBUS` From Writing Past Backing File Size"),
          severity: "crash",
          lang: "c",
          incorrectCode: `int fd = open("new.bin", O_RDWR | O_CREAT | O_TRUNC, 0600);
char *p = mmap(NULL, 4096, PROT_READ | PROT_WRITE, MAP_SHARED, fd, 0);
p[0] = 'X'; // file length is 0!`,
          errorOutput: `Bus error (core dumped)  [SIGBUS]`,
          correctCode: `int fd = open("new.bin", O_RDWR | O_CREAT | O_TRUNC, 0600);
if (ftruncate(fd, 4096) < 0) return 1;
char *p = mmap(NULL, 4096, PROT_READ | PROT_WRITE, MAP_SHARED, fd, 0);
p[0] = 'X';`,
          explanation: t(
            "`mmap` কখনোই ফাইলের দৈর্ঘ্য নিজে বাড়ায় না। শূন্য-দৈর্ঘ্যের ফাইলের পেজে লিখলে `SIGBUS` নিশ্চিত।",
            "`mmap` never grows the underlying file. Writing to a page past EOF guarantees `SIGBUS`.",
          ),
        },
        {
          title: t("`pipe`-এ `SIGPIPE` হ্যান্ডল না করে সার্ভার ক্র্যাশ", "Unhandled `SIGPIPE` Killing a Process"),
          severity: "crash",
          lang: "c",
          incorrectCode: `// reader already closed p[0]
write(p[1], "data", 4); // process silently dies with SIGPIPE`,
          errorOutput: `Process terminated by signal 13 (Broken pipe)`,
          correctCode: `signal(SIGPIPE, SIG_IGN); // or sigaction with SIG_IGN
if (write(p[1], "data", 4) < 0 && errno == EPIPE) {
    /* clean up disconnected peer */
}`,
          explanation: t(
            "পাইপ বা সকেটের অপর প্রান্ত বন্ধ হলে `write` ডিফল্টে `SIGPIPE` পাঠিয়ে পুরো সার্ভার মেরে ফেলে। `SIG_IGN` করলে `EPIPE` সাধারণ ত্রুটি হয়ে আসে।",
            "Writing to a closed pipe/socket kills the process via `SIGPIPE` by default. Ignore `SIGPIPE` so `write` returns `-1` with `EPIPE`.",
          ),
        },
        {
          title: t("সিঙ্ক্রোনাইজেশন ছাড়া shared memory রেস", "Unsynchronized Writes to Shared Memory"),
          severity: "security",
          lang: "c",
          incorrectCode: `// Two processes executing simultaneously on MAP_SHARED *counter:
(*counter)++; // non-atomic read-modify-write!`,
          errorOutput: `expected 200000, observed 118432 (lost updates / torn struct)`,
          correctCode: `// Use C11 _Atomic or PTHREAD_PROCESS_SHARED mutex/semaphore
atomic_fetch_add_explicit(counter, 1, memory_order_relaxed);`,
          explanation: t(
            "`mmap` কেবল মেমরি শেয়ার করে, কোনো লকিং দেয় না! দুটি প্রসেস একসাথে লিখলে ডেটা রেস ও অর্ধেক-লেখা স্ট্রাক্ট (torn read) হয়।",
            "`mmap` shares bytes without locking! Concurrent writers cause lost updates and torn structs unless synchronized.",
          ),
        },
      ],
      advancedDive: {
        heading: t("গভীরে: `PIPE_BUF`, Zero-Copy ও `splice`/`memfd`", "Deep Dive: `PIPE_BUF`, Zero-Copy & `memfd`"),
        intro: t("হাই-থ্রুপুট সিস্টেম প্রোগ্রামিংয়ে এই সূক্ষ্ম নিয়মগুলো কাজে লাগে।", "These subtle guarantees matter in high-throughput systems code."),
        blocks: [
          {
            title: t("`PIPE_BUF` অ্যাটমিসিটি", "`PIPE_BUF` Atomicity"),
            body: t(
              "একাধিক প্রসেস একই পাইপে লিখলে প্রতিটি `write` যদি `PIPE_BUF` (লিনাক্সে ৪ KiB)-এর সমান বা ছোট হয়, তবে বাইটগুলো মিশে (interleave) যাবে না। এর বড় হলে মিশে যেতে পারে।",
              "With multiple writers on one pipe, each `write <= PIPE_BUF` (4 KiB on Linux) is guaranteed not to interleave. Larger writes may interleave.",
            ),
          },
          {
            title: t("কখন `read`/`write` বনাম `mmap`?", "When to Choose `read`/`write` vs `mmap`?"),
            body: t(
              "ছোট ও র‍্যান্ডম অ্যাক্সেসের রিড-হেভি ফাইলে `mmap` চমৎকার। তবে I/O ত্রুটি ধরা (`SIGBUS` বনাম `errno`), বড় সিকোয়েন্সিয়াল স্ট্রিমিং ও TLB শ্যুটডাউন এড়াতে অনেক সময় `pread`/`pwrite` বা `io_uring` বেশি নির্ভরযোগ্য।",
              "`mmap` shines on read-heavy random-access files. For strict error handling (`errno` vs `SIGBUS`), giant sequential streams, or avoiding TLB shootdowns, `pread`/`pwrite` or `io_uring` is often safer.",
            ),
          },
          {
            title: t("Linux `splice()` ও `sendfile()`", "Linux `splice()` and `sendfile()`"),
            body: t(
              "ফাইল থেকে সকেটে সরাসরি কার্নেল-টু-কার্নেল ডেটা পাঠাতে `sendfile()` ও পাইপে `splice()` user-space-এ কোনো কপিই করে না।",
              "`sendfile()` and `splice()` move bytes kernel-to-kernel between files, pipes and sockets without touching user-space memory.",
            ),
          },
        ],
        checklist: [
          t("`fork()`-এর পর প্যারেন্ট ও চাইল্ড উভয়ে অব্যবহৃত পাইপ প্রান্ত বন্ধ করেছি।", "Both parent and child closed unused pipe ends after `fork()`."),
          t("`mmap` এর রিটার্ন `MAP_FAILED` দিয়ে যাচাই করেছি, `NULL` নয়।", "I checked `mmap` against `MAP_FAILED`, never `NULL`."),
          t("নতুন ফাইলে `mmap` স্পর্শ করার আগে `ftruncate` করেছি।", "I called `ftruncate` before touching a newly mapped file."),
          t("`shm_open` ব্যবহারে `shm_unlink` ও প্রয়োজনে `PTHREAD_PROCESS_SHARED` সিঙ্ক রেখেছি।", "I paired `shm_open` with `shm_unlink` and proper cross-process sync."),
        ],
      },
      practicePrompt: {
        title: t("অনুশীলনী: প্যারেন্ট→চাইল্ড→প্যারেন্ট রাউন্ড-ট্রিপ", "Exercise: Two-Pipe Round-Trip"),
        prompt: t(
          "দুটি পাইপ (`to_child[2]`, `to_parent[2]`) ব্যবহার করে প্যারেন্ট একটি `int` পাঠাবে, চাইল্ড সেটিকে দ্বিগুণ করে ফেরত পাঠাবে, এবং কোনো প্রান্ত খোলা না রেখে পরিষ্কারভাবে শেষ করবে।",
          "Using two pipes (`to_child[2]`, `to_parent[2]`), send an `int` from parent to child, double it in the child, send it back, and close every unused end cleanly.",
        ),
        hint: t("চাইল্ড `to_child[1]` ও `to_parent[0]` বন্ধ করবে; প্যারেন্ট বিপরীত দুটি।", "Child closes `to_child[1]` and `to_parent[0]`; parent closes the opposite pair."),
        lang: "c",
        sampleSolution: `int to_child[2], to_parent[2];
pipe(to_child); pipe(to_parent);
if (fork() == 0) {
    close(to_child[1]); close(to_parent[0]);
    int v = 0;
    if (read(to_child[0], &v, sizeof v) == sizeof v) {
        v *= 2;
        ssize_t w = write(to_parent[1], &v, sizeof v);
        (void)w;
    }
    close(to_child[0]); close(to_parent[1]);
    _exit(0);
}
close(to_child[0]); close(to_parent[1]);
int x = 21, res = 0;
if (write(to_child[1], &x, sizeof x) == sizeof x) {
    read(to_parent[0], &res, sizeof res);
}
close(to_child[1]); close(to_parent[0]);
waitpid(-1, NULL, 0);`,
      },
      nextBridge: {
        text: t(
          "একই মেশিনের বাইরে নেটওয়ার্কে হাজারো ক্লায়েন্ট সামলাবে কীভাবে? পরের লেসনে TCP সকেট ও non-blocking `epoll` সার্ভার।",
          "How do you serve thousands of clients across the network? Next: TCP sockets and a non-blocking `epoll` server.",
        ),
        nextSlug: "c-sockets-epoll-server",
        nextTitle: t("Sockets ও `epoll` সার্ভার", "Sockets & `epoll` Server"),
      },
    },
  },

  // =========================================================================
  // LESSON 56: Dual-Stack Sockets, TCP Framing & Non-Blocking epoll Server
  // =========================================================================
  {
    slug: "c-sockets-epoll-server",
    stageId: 3,
    order: 56,
    cCurriculumTier: 3,
    codeMode: "c-only",
    title: t(
      "নেটওয়ার্কিং ও C10K: `getaddrinfo`, TCP Framing এবং Non-Blocking `epoll`",
      "Networking & C10K: `getaddrinfo`, TCP Framing & Non-Blocking `epoll`",
    ),
    shortTitle: t("Sockets ও `epoll`", "Sockets & `epoll`"),
    summary: t(
      "`getaddrinfo()` দিয়ে IPv4/IPv6 dual-stack সকেট, `setsockopt(SO_REUSEADDR)`/`bind`/`listen`/`accept`, TCP-এর বাইট-স্ট্রিম প্রকৃতি ও partial `send`/`recv` framing, এবং thread-per-client থেকে non-blocking `epoll` (`epoll_create1`, `epoll_ctl`, `epoll_wait`, Level-Triggered বনাম Edge-Triggered `EPOLLET` drain loop)-এ স্কেলিং।",
      "IPv4/IPv6 dual-stack sockets via `getaddrinfo()`, `setsockopt(SO_REUSEADDR)`/`bind`/`listen`/`accept`, TCP byte-stream reality with partial `send`/`recv` framing, and scaling from thread-per-client to non-blocking `epoll` (`epoll_create1`, `epoll_ctl`, `epoll_wait`, Level-Triggered vs Edge-Triggered `EPOLLET` drain loop).",
    ),
    readMinutes: 28,
    difficulty: "Advanced",
    prerequisites: ["c-ipc-pipes-mmap", "ipv4-tcp-tls-handshake"],
    whyItMatters: t(
      "nginx, Redis, HAProxy এবং Envoy — আধুনিক সব হাই-কনকারেন্সি সার্ভারের মূলে আছে নন-ব্লকিং সকেট + ইভেন্ট মাল্টিপ্লেক্সিং (`epoll` / `kqueue`)। TCP-কে 'মেসেজ প্রোটোকল' ভেবে একটি `recv()`-এ পুরো JSON আশা করলে লোকালহোস্টে চলে কিন্তু ইন্টারনেটে প্যাকেট ভাগ হলেই ভেঙে পড়ে! আর `EPOLLET`-এ `EAGAIN` পর্যন্ত ড্রেন না করলে কানেকশন চিরতরে ঝুলে থাকে।",
      "nginx, Redis, HAProxy and Envoy all rest on non-blocking sockets plus event multiplexing (`epoll`/`kqueue`). Treating TCP like a message protocol and expecting a whole JSON frame in one `recv()` works on localhost and breaks over the internet! And failing to drain until `EAGAIN` under `EPOLLET` stalls connections permanently.",
    ),
    mentalModel: {
      heading: t(
        "TCP হলো বাইট স্ট্রিম (পাইপের মতো), মেসেজ বাক্স নয়; আর `epoll` হলো দারোয়ান",
        "TCP Is a Byte Stream (Not Messages), and `epoll` Is a Single Concierge Watching All Doors",
      ),
      paragraphs: [
        t(
          "একবার `send(fd, msg, 100, 0)` ডাকলে অপর প্রান্তের `recv()` সেটিকে ২০ + ৫০ + ৩০ বাইটে, অথবা দুটি মেসেজ একসাথে ১৫০ বাইটে পেতে পারে! TCP-তে মেসেজের সীমা (boundary) বলে কিছু নেই। তাই অ্যাপ্লিকেশন স্তরে সবসময় **framing** (যেমন ৪-বাইট `uint32_t` big-endian length prefix বা `\\n` ডিলিমিটার) লাগবে।",
          "One `send(fd, msg, 100, 0)` can arrive at the peer's `recv()` as 20 + 50 + 30 bytes, or merged with the next message as 150 bytes! TCP has no message boundaries. Always add application **framing** (such as a 4-byte big-endian length prefix or `\\n` delimiter).",
        ),
        t(
          "প্রতিটি ক্লায়েন্টের জন্য আলাদা থ্রেড বানালে ১০,০০০ ক্লায়েন্টে মেমরি স্ট্যাক ও কনটেক্সট সুইচিংয়ে সার্ভার ধসে পড়ে। **`epoll`** দিয়ে একটি মাত্র থ্রেড হাজারো নন-ব্লকিং fd-এর দিকে নজর রাখে এবং `epoll_wait()` কেবল সেই fd-গুলোই ফেরত দেয় যেগুলোতে সত্যিই ডেটা এসেছে বা লেখার জায়গা খালি আছে (`O(ready)` সময়!)।",
          "Spawning one thread per client blows up stack memory and context-switch overhead at 10,000 connections. With **`epoll`**, one thread monitors thousands of non-blocking fds and `epoll_wait()` returns only the ready ones (`O(ready)`!).",
        ),
        t(
          "**Level-Triggered (LT)** মোডে বাফারে ডেটা বাকি থাকলে পরের `epoll_wait()` আবারও সেই fd জানাবে — সহজ ও নিরাপদ। **Edge-Triggered (`EPOLLET`)** মোডে শুধু নতুন ডেটা এলেই একবার নোটিফিকেশন আসে; তাই `accept()`/`read()` অবশ্যই `EAGAIN` (বা `EWOULDBLOCK`) না পাওয়া পর্যন্ত লুপে ড্রেন করতে হয়।",
          "In **Level-Triggered (LT)** mode, `epoll_wait()` keeps reminding you while unread data remains — simple and safe. In **Edge-Triggered (`EPOLLET`)** mode, you get notified only on state transitions — so you MUST loop `accept()`/`read()` until `EAGAIN`/`EWOULDBLOCK`.",
        ),
      ],
      analogy: t(
        "Thread-per-client হলো ১০,০০০ ক্রেতার জন্য ১০,০০০ ওয়েটার রাখা। `epoll` হলো একজন দক্ষ রিসেপশনিস্ট যে কেবল হাত তোলা টেবিলের কাছেই যায় — আর `EPOLLET` মানে 'হাত নামানোর আগে টেবিলের সব অর্ডার একসাথে লিখে আনো'!",
        "Thread-per-client hires 10,000 waiters for 10,000 guests. `epoll` is one sharp receptionist who visits only raised hands — and `EPOLLET` means 'take every order on that table before leaving, because they will not raise their hand again for the leftovers!'",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি `EPOLLET` (Edge-Triggered) সকেটে ১০০ বাইট ডেটা এলো। তোমার হ্যান্ডলার একবার `read(fd, buf, 32)` করে `epoll_wait()`-এ ফিরে গেল। পরের ২ ঘণ্টা ক্লায়েন্ট আর কিছু পাঠাল না। বাকি ৬৮ বাইটের কী হবে?",
        "100 bytes arrive on an `EPOLLET` socket. Your handler calls `read(fd, buf, 32)` once and returns to `epoll_wait()`. The client sends nothing more for 2 hours. What happens to the remaining 68 bytes?",
      ),
      answer: t(
        "ওই ৬৮ বাইট ২ ঘণ্টা ধরে কার্নেল বাফারেই আটকে থাকবে! `EPOLLET` কেবল নতুন 'edge' (নতুন ডেটা আগমন) হলেই জাগায়। তাই `EPOLLET` ব্যবহারে অবশ্যই `while` লুপে `EAGAIN` পর্যন্ত ড্রেন করতে হবে।",
        "Those 68 bytes sit stranded in the kernel buffer for 2 hours! `EPOLLET` fires only on new arrivals. Always drain in a `while` loop until `EAGAIN` under `EPOLLET`.",
      ),
    },
    visualizerId: "tcp-tls",
    visualizerIntro: t(
      "TCP হ্যান্ডশেক ও বাইট-স্ট্রিম ফ্লো লক্ষ করো: কানেকশন তৈরি হওয়ার পর সার্ভারের লিসেনিং সকেট (`accept`) নতুন client fd তৈরি করে যা `epoll`-এ যুক্ত হয়।",
      "Observe the TCP handshake and stream flow: once established, `accept()` spawns a distinct client fd that is registered with `epoll`.",
    ),
    codeExample: {
      title: t("Dual-Stack লিসেনিং সকেট + Edge-Triggered `epoll` ইকো সার্ভার", "Dual-Stack Listener + Edge-Triggered `epoll` Echo Server"),
      description: t(
        "`getaddrinfo` দিয়ে IPv4/IPv6 লিসেনার (`SO_REUSEADDR`, `O_NONBLOCK`), `epoll_create1(EPOLL_CLOEXEC)`, এবং `EPOLLET`-এ `EAGAIN` পর্যন্ত সঠিক ড্রেন লুপ। (Linux API: `sys/epoll.h`)",
        "A dual-stack listener via `getaddrinfo` (`SO_REUSEADDR`, `O_NONBLOCK`), `epoll_create1(EPOLL_CLOEXEC)`, and proper `EPOLLET` drain loops until `EAGAIN`. (Linux `sys/epoll.h`)",
      ),
      c: {
        code: `#define _POSIX_C_SOURCE 200809L
#include <errno.h>
#include <fcntl.h>
#include <netdb.h>
#include <signal.h>
#include <stdio.h>
#include <string.h>
#include <sys/epoll.h>
#include <sys/socket.h>
#include <unistd.h>

static int set_nonblock_cloexec(int fd) {
    int fl = fcntl(fd, F_GETFL, 0);
    if (fl < 0 || fcntl(fd, F_SETFL, fl | O_NONBLOCK) < 0) return -1;
    if (fcntl(fd, F_SETFD, FD_CLOEXEC) < 0) return -1;
    return 0;
}

static int create_listener(const char *port) {
    struct addrinfo hints = {0}, *res = NULL;
    hints.ai_family = AF_UNSPEC;     // allow IPv4 or IPv6
    hints.ai_socktype = SOCK_STREAM; // TCP
    hints.ai_flags = AI_PASSIVE;     // wildcard bind address

    int rc = getaddrinfo(NULL, port, &hints, &res);
    if (rc != 0) {
        fprintf(stderr, "getaddrinfo: %s\\n", gai_strerror(rc));
        return -1;
    }

    int listen_fd = -1;
    for (struct addrinfo *p = res; p; p = p->ai_next) {
        int fd = socket(p->ai_family, p->ai_socktype, p->ai_protocol);
        if (fd < 0) continue;
        int yes = 1;
        setsockopt(fd, SOL_SOCKET, SO_REUSEADDR, &yes, sizeof yes);
        if (p->ai_family == AF_INET6) {
            int no = 0; // accept IPv4-mapped IPv6 addresses too (dual-stack)
            setsockopt(fd, IPPROTO_IPV6, IPV6_V6ONLY, &no, sizeof no);
        }
        if (bind(fd, p->ai_addr, p->ai_addrlen) == 0 && listen(fd, 128) == 0) {
            if (set_nonblock_cloexec(fd) == 0) { listen_fd = fd; break; }
        }
        close(fd);
    }
    freeaddrinfo(res);
    return listen_fd;
}

int main(void) {
    signal(SIGPIPE, SIG_IGN); // never die when a peer resets mid-send

    int lfd = create_listener("8080");
    if (lfd < 0) { perror("create_listener"); return 1; }

    int ep = epoll_create1(EPOLL_CLOEXEC);
    if (ep < 0) { perror("epoll_create1"); close(lfd); return 1; }

    struct epoll_event ev = { .events = EPOLLIN | EPOLLET, .data.fd = lfd };
    if (epoll_ctl(ep, EPOLL_CTL_ADD, lfd, &ev) < 0) { perror("epoll_ctl"); return 1; }

    printf("epoll echo server listening on :8080\\n");
    struct epoll_event events[64];

    for (;;) {
        int nready = epoll_wait(ep, events, 64, -1);
        if (nready < 0) {
            if (errno == EINTR) continue;
            perror("epoll_wait");
            break;
        }
        for (int i = 0; i < nready; i++) {
            int fd = events[i].data.fd;
            if (fd == lfd) {
                // EPOLLET: MUST accept() until EAGAIN!
                for (;;) {
                    int cfd = accept(lfd, NULL, NULL);
                    if (cfd < 0) {
                        if (errno == EAGAIN || errno == EWOULDBLOCK) break;
                        perror("accept");
                        break;
                    }
                    set_nonblock_cloexec(cfd);
                    struct epoll_event cev = { .events = EPOLLIN | EPOLLET, .data.fd = cfd };
                    epoll_ctl(ep, EPOLL_CTL_ADD, cfd, &cev);
                }
            } else {
                // EPOLLET: MUST recv() until EAGAIN or EOF (0)!
                char buf[4096];
                for (;;) {
                    ssize_t r = recv(fd, buf, sizeof buf, 0);
                    if (r > 0) {
                        // Toy echo: production servers queue unsent bytes & watch EPOLLOUT
                        ssize_t off = 0;
                        while (off < r) {
                            ssize_t s = send(fd, buf + off, (size_t)(r - off), MSG_NOSIGNAL);
                            if (s < 0) {
                                if (errno == EINTR) continue;
                                if (errno == EAGAIN || errno == EWOULDBLOCK) break;
                                r = 0; // force close on fatal error
                                break;
                            }
                            off += s;
                        }
                        if (r == 0) { epoll_ctl(ep, EPOLL_CTL_DEL, fd, NULL); close(fd); break; }
                    } else if (r == 0) {
                        epoll_ctl(ep, EPOLL_CTL_DEL, fd, NULL);
                        close(fd);
                        break;
                    } else {
                        if (errno == EINTR) continue;
                        if (errno == EAGAIN || errno == EWOULDBLOCK) break; // fully drained!
                        epoll_ctl(ep, EPOLL_CTL_DEL, fd, NULL);
                        close(fd);
                        break;
                    }
                }
            }
        }
    }
    close(ep);
    close(lfd);
    return 0;
}`,
        note: t(
          "`epoll` লিনাক্স-নির্দিষ্ট (macOS/BSD-তে সমতুল্য হলো `kqueue`)। রিস্টার্টে `Address already in use` এড়াতে `SO_REUSEADDR` ব্যবহার করা হয়েছে। প্রোডাকশনে `send()`-এ `EAGAIN` এলে অবশিষ্ট বাইট per-connection write বাফারে রেখে `EPOLLOUT` রেজিস্টার করবে।",
          "`epoll` is Linux-specific (macOS/BSD provide `kqueue`). `SO_REUSEADDR` avoids `Address already in use` on quick restarts. In production, buffer unsent bytes when `send()` hits `EAGAIN` and arm `EPOLLOUT`.",
        ),
        runCmd: "gcc -Wall -Wextra -pthread -std=c17 epoll_echo.c -o epoll_echo && ./epoll_echo",
      },
      rust: rustStub("Sockets and epoll"),
      csharp: csharpStub("Sockets and epoll"),
    },
    keyTakeaways: [
      {
        title: t("হার্ডকোডেড `sockaddr_in`-এর বদলে `getaddrinfo()`", "Use `getaddrinfo()`, Not Hardcoded `sockaddr_in`"),
        detail: t(
          "একই কোডে IPv4, IPv6 ও DNS নাম কাজ করে। কাজ শেষে `freeaddrinfo(res)` করতে ভুলবে না।",
          "One code path handles IPv4, IPv6 and DNS hostnames seamlessly. Always call `freeaddrinfo(res)`.",
        ),
      },
      {
        title: t("TCP-তে সবসময় Framing ও partial `send`/`recv` লুপ", "Always Frame TCP & Loop Partial `send`/`recv`"),
        detail: t(
          "একটি `send()` কখনোই একটি `recv()`-এর সমান নয়। length-prefix (`htonl`/`ntohl`) বা delimiter দিয়ে মেসেজ আলাদা করো।",
          "One `send()` never equals one `recv()`. Delimit messages with a length prefix (`htonl`/`ntohl`) or sentinel.",
        ),
      },
      {
        title: t("`EPOLLET` মানেই `O_NONBLOCK` + `EAGAIN` ড্রেন লুপ", "`EPOLLET` Requires `O_NONBLOCK` + Drain Until `EAGAIN`"),
        detail: t(
          "`accept()` এবং `recv()` দুটোই লুপে চালাও যতক্ষণ `EAGAIN` না আসে; নইলে ডেটা ও কানেকশন আটকে থাকে।",
          "Drain both `accept()` and `recv()` in loops until `EAGAIN`, or events remain stranded.",
        ),
      },
      {
        title: t("`SIGPIPE` উপেক্ষা করো বা `MSG_NOSIGNAL` দাও", "Ignore `SIGPIPE` or Pass `MSG_NOSIGNAL`"),
        detail: t(
          "ক্লায়েন্ট হঠাৎ ডিসকানেক্ট করলে সার্ভার যেন সিগন্যালে মারা না যায়; বরং `EPIPE` পেয়ে শুধু ওই ক্লায়েন্টের fd বন্ধ করো।",
          "Prevent a disconnected peer from crashing the whole server; turn it into `EPIPE` and close just that client fd.",
        ),
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "c-t3-l4-q1",
        question: t(
          "সার্ভার বন্ধ করে সাথে সাথে আবার চালাতে গেলে `bind(): Address already in use` এড়াতে কোন সকেট অপশনটি লাগে?",
          "Which socket option prevents `bind(): Address already in use` right after restarting a TCP server?",
        ),
        options: [
          t("`SO_KEEPALIVE`", "`SO_KEEPALIVE`"),
          t("`SO_REUSEADDR`", "`SO_REUSEADDR`"),
          t("`TCP_NODELAY`", "`TCP_NODELAY`"),
          t("`SO_BROADCAST`", "`SO_BROADCAST`"),
        ],
        correctIndex: 1,
        explanation: t(
          "আগের কানেকশন `TIME_WAIT` অবস্থায় থাকায় পোর্ট রিজার্ভড থাকে; `bind()`-এর আগে `SO_REUSEADDR` সেট করলে তাৎক্ষণিক পুনর্ব্যবহার করা যায়।",
          "Previous sockets linger in `TIME_WAIT`; setting `SO_REUSEADDR` before `bind()` lets the server reclaim the port immediately.",
        ),
      },
      {
        id: "c-t3-l4-q2",
        question: t(
          "ক্লায়েন্ট একবার `send(fd, \"hello\", 5, 0)` কল করল। TCP সার্ভারে `recv(fd, buf, 1024, 0)` কী ফেরত দিতে পারে?",
          "A client calls `send(fd, \"hello\", 5, 0)` once. What can a TCP server's `recv(fd, buf, 1024, 0)` legally return?",
        ),
        options: [
          t("সবসময় ঠিক `5`", "Always exactly `5`"),
          t("কেবল `0` বা `5`", "Only `0` or `5`"),
          t("সবসময় `1024`", "Always `1024`"),
          t("১ থেকে ৫-এর মধ্যে যেকোনো সংখ্যা (অথবা পরের মেসেজের বাইটসহ আরও বেশি!)", "Any count from 1 to 5 (or more if the next message coalesced!)"),
        ],
        correctIndex: 3,
        explanation: t(
          "TCP একটি বাইট স্ট্রিম; প্যাকেট বিভক্ত বা একত্রিত হতে পারে। তাই framing ছাড়া প্রোটোকল পার্স করা যায় না।",
          "TCP is a byte stream; chunks split and coalesce arbitrarily. Framing is mandatory to parse messages.",
        ),
      },
      {
        id: "c-t3-l4-q3",
        question: t(
          "`epoll`-এ `EPOLLET` (Edge-Triggered) মোডের সাথে ব্লকিং সকেট ব্যবহার করলে কী ঝুঁকি আছে?",
          "What happens if you combine `EPOLLET` (Edge-Triggered) with a blocking socket?",
        ),
        options: [
          t("সার্ভার দ্বিগুণ দ্রুত হয়", "The server runs twice as fast"),
          t("`epoll_wait` কখনোই আর ফেরে না", "`epoll_wait` immediately fails with `EINVAL`"),
          t("ড্রেন লুপে সব ডেটা শেষ হলে পরের `recv()` চিরতরে ব্লক করে পুরো ইভেন্ট লুপ ফ্রিজ করে দেয়", "After draining available bytes, the next `recv()` blocks forever and freezes the whole event loop"),
          t("কোনো ঝুঁকি নেই", "There is no risk"),
        ],
        correctIndex: 2,
        explanation: t(
          "ড্রেন লুপ তখনই থামতে পারে যখন `recv`/`accept` `EAGAIN` ফেরত দেয় — যা কেবল `O_NONBLOCK` সকেটেই সম্ভব।",
          "The drain loop stops only when `recv`/`accept` returns `EAGAIN`, which requires `O_NONBLOCK`.",
        ),
      },
      {
        id: "c-t3-l4-q4",
        question: t(
          "হাজারো সকেটের মধ্যে মাত্র ৩টিতে ডেটা এলে `select()`/`poll()`-এর চেয়ে `epoll` কেন দ্রুত?",
          "When 3 of 10,000 sockets are ready, why does `epoll` beat `select()`/`poll()`?",
        ),
        options: [
          t("`epoll` UDP ব্যবহার করে", "`epoll` uses UDP internally"),
          t("`epoll` CPU ক্যাশ বন্ধ করে দেয়", "`epoll` disables CPU caches"),
          t("`select` শুধু ১টি সকেট সাপোর্ট করে", "`select` supports only 1 socket"),
          t("`epoll_wait` কার্নেলের রেডি-লিস্ট থেকে কেবল সক্রিয় fd-গুলোই ফেরত দেয় (`O(ready)`), প্রতিবার সব fd স্ক্যান করে না", "`epoll_wait` returns only ready fds from a kernel ready-list (`O(ready)`) instead of rescanning all fds every call"),
        ],
        correctIndex: 3,
        explanation: t(
          "`select`/`poll`-এ প্রতি কলে পুরো fd অ্যারে user→kernel কপি ও `O(N)` স্ক্যান করতে হয়; `epoll` রেজিস্ট্রেশন কার্নেলে রাখে।",
          "`select`/`poll` copy and scan all `N` fds every iteration; `epoll` keeps interest sets in the kernel.",
        ),
      },
      {
        id: "c-t3-l4-q5",
        question: t(
          "নেটওয়ার্কের মাধ্যমে ৪-বাইটের length prefix পাঠানোর সময় কোন কনভার্সন ফাংশন দুটি ব্যবহার করা হয়?",
          "Which pair of conversion functions ensures portable byte order for a 4-byte length prefix over TCP?",
        ),
        options: [
          t("`atoi` / `itoa`", "`atoi` / `itoa`"),
          t("`htonl` / `ntohl` (Host ↔ Network Big-Endian)", "`htonl` / `ntohl` (Host ↔ Network Big-Endian)"),
          t("`memcpy` / `memmove`", "`memcpy` / `memmove`"),
          t("`strtol` / `snprintf`", "`strtol` / `snprintf`"),
        ],
        correctIndex: 1,
        explanation: t(
          "আর্কিটেকচার ভেদে little-endian বা big-endian হতে পারে; নেটওয়ার্ক বাইট অর্ডার সবসময় big-endian (`htonl`/`ntohl`)।",
          "Hosts differ in endianness; network byte order is standardized as big-endian via `htonl`/`ntohl`.",
        ),
      },
    ],
    furtherReading: [
      {
        title: "Beej's Guide to Network Programming",
        author: "Brian Hall",
        section: t("Ch 5 (System Calls: getaddrinfo, bind, listen, accept) & Ch 7 (poll / Partial sends)", "Ch 5 (System Calls: getaddrinfo, bind, listen, accept) & Ch 7 (poll / Partial sends)"),
        isFree: true,
        url: "https://beej.us/guide/bgnet/",
      },
      {
        title: "The Linux Programming Interface",
        author: "Michael Kerrisk",
        section: t("Ch 56–61 (Sockets) & Ch 63.4 (The epoll API)", "Ch 56–61 (Sockets) & Ch 63.4 (The epoll API)"),
        url: "https://man7.org/tlpi/",
      },
      {
        title: "Advanced Programming in the UNIX Environment, 3e",
        author: "W. Richard Stevens & Stephen A. Rago",
        section: t("Ch 16 (Network IPC: Sockets, পৃ. ৫৮৯–৬২৮; PDF পৃ. ৬২৩–৬৬২)", "Ch 16 (Network IPC: Sockets, pp. 589–628; PDF pp. 623–662)"),
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে: ৫টি শব্দ", "Before You Start: 5 Terms"),
        intro: t("নেটওয়ার্ক সার্ভার ও ইভেন্ট লুপের মূল শব্দাবলি।", "Core terms for network servers and event loops."),
        terms: [
          { term: "getaddrinfo", meaning: t("হোস্ট/পোর্টকে IPv4 বা IPv6 `sockaddr` তালিকায় রূপান্তর করার আধুনিক ফাংশন।", "Modern function resolving host/port into IPv4 or IPv6 `sockaddr` entries.") },
          { term: "SO_REUSEADDR", meaning: t("`TIME_WAIT`-এ থাকা পোর্টে দ্রুত `bind()` করার অনুমতি দেয়।", "Allows re-binding a port still occupied by `TIME_WAIT` sockets.") },
          { term: "framing", meaning: t("বাইট স্ট্রিমকে আলাদা মেসেজে ভাগ করার নিয়ম (যেমন ৪-বাইট length prefix)।", "Rule that splits a TCP byte stream into discrete messages (e.g. 4-byte length prefix).") },
          { term: "EPOLLET", meaning: t("Edge-Triggered মোড: শুধু নতুন স্টেট পরিবর্তনে একবার ইভেন্ট দেয়; `EAGAIN` পর্যন্ত ড্রেন বাধ্যতামূলক।", "Edge-Triggered mode: fires once per state change; draining until `EAGAIN` is mandatory.") },
          { term: "MSG_NOSIGNAL", meaning: t("বন্ধ সকেটে `send()` করলে `SIGPIPE` না পাঠিয়ে `EPIPE` ফেরত দেয়।", "Tells `send()` to return `EPIPE` instead of raising `SIGPIPE` on a closed peer.") },
        ],
      },
      naiveExample: {
        heading: t("নাইভ কোড: এক `recv()`-এ পুরো মেসেজ আশা করা", "Naive Code: Assuming One `recv()` Equals One Message"),
        intro: t("ছোট লোকাল টেস্টে ঠিক মনে হয়, কিন্তু বড় পেলোড বা ধীর নেটওয়ার্কে JSON কেটে যায়!", "Works in tiny local tests, then chops JSON in half over a real network!"),
        lang: "c",
        code: `// Naive protocol reader: assumes the entire 4-byte header + body arrive at once
char buf[1024];
ssize_t n = recv(cfd, buf, sizeof buf - 1, 0);
if (n > 0) {
    buf[n] = '\\0';
    parse_json_or_crash(buf); // fails if only half the JSON arrived!
}`,
        output: `parse error: unexpected EOF at byte 37 of 128 (or two JSON objects glued together)`,
        whyItFailed: [
          t("TCP প্যাকেট fragmentation বা Nagle buffering-এর কারণে মেসেজ মাঝপথে ভাঙতে পারে।", "TCP fragmentation or Nagle buffering splits messages arbitrarily."),
          t("ক্লায়েন্ট পরপর দুটি মেসেজ পাঠালে একই `recv()`-এ দুটো জোড়া লেগে আসতে পারে।", "Back-to-back sends can coalesce into one `recv()` buffer."),
          t("সমাধান: `[4-byte network-order len][payload]` ফ্রেম করে লুপে ঠিক `len` বাইট জমা করা।", "Fix: frame as `[4-byte network-order len][payload]` and accumulate exactly `len` bytes."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: Network Byte Order Length Prefix", "Step 1: Encode/Decode a Framed Header"),
          explain: t("`uint32_t` দৈর্ঘ্যকে `htonl`/`ntohl` দিয়ে পোর্টেবল ৪ বাইটে রূপান্তর করো।", "Convert a `uint32_t` length with `htonl`/`ntohl` into 4 portable bytes."),
          lang: "c",
          code: `#include <arpa/inet.h>
#include <stdint.h>
#include <stdio.h>
#include <string.h>

int main(void) {
    uint32_t len = 1025;
    uint32_t net = htonl(len);
    unsigned char hdr[4];
    memcpy(hdr, &net, 4); // strict-aliasing & alignment safe
    uint32_t decoded = 0;
    memcpy(&decoded, hdr, 4);
    printf("hdr=%02x %02x %02x %02x decoded=%u\\n",
           hdr[0], hdr[1], hdr[2], hdr[3], ntohl(decoded));
    return 0;
}`,
          output: `hdr=00 00 04 01 decoded=1025`,
          breakdown: [
            t("`memcpy` দিয়ে কপি করলে strict-aliasing ও unaligned access দুটো UB-ই এড়ানো যায়।", "`memcpy` avoids both strict-aliasing and unaligned-access UB."),
            t("`0x00000401` = 1025 (big-endian), যেকোনো CPU-তে একই।", "`0x00000401` = 1025 in big-endian, identical on every CPU."),
            t("রিসিভিং প্রান্তে সবসময় সর্বোচ্চ সাইজ সীমা (যেমন `MAX_FRAME = 1 MiB`) চেক করো, নইলে OOM DoS!", "Always enforce a maximum frame length (e.g. `1 MiB`) before `malloc`, or attackers trigger OOM."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: `epoll_create1` ও `EPOLL_CTL_ADD`", "Step 2: Register a Non-Blocking fd in `epoll`"),
          explain: t("`epoll_event.data.fd` অথবা `data.ptr` দিয়ে প্রতি কানেকশনের স্টেট রাখা যায়।", "Store either `data.fd` or a connection struct pointer in `data.ptr`."),
          lang: "c",
          code: `#include <sys/epoll.h>
#include <stdio.h>
#include <unistd.h>

int main(void) {
    int ep = epoll_create1(EPOLL_CLOEXEC);
    int p[2];
    if (ep < 0 || pipe(p) < 0) return 1;
    struct epoll_event ev = { .events = EPOLLIN, .data.fd = p[0] };
    epoll_ctl(ep, EPOLL_CTL_ADD, p[0], &ev);
    if (write(p[1], "x", 1) != 1) return 1;
    struct epoll_event out;
    int n = epoll_wait(ep, &out, 1, 100);
    printf("ready=%d fd_match=%d\\n", n, out.data.fd == p[0]);
    close(p[0]); close(p[1]); close(ep);
    return 0;
}`,
          output: `ready=1 fd_match=1`,
          breakdown: [
            t("`epoll` শুধু সকেট নয়, পাইপ, `timerfd`, `eventfd`, `signalfd` সবই দেখে।", "`epoll` monitors pipes, `timerfd`, `eventfd` and `signalfd` just like sockets."),
            t("`EPOLL_CLOEXEC` নিশ্চিত করে `exec`-এ epoll fd লিক হবে না।", "`EPOLL_CLOEXEC` keeps the epoll fd from leaking across `exec`."),
            t("fd বন্ধ করার আগে `EPOLL_CTL_DEL` করা ভালো অভ্যাস (বিশেষত যদি `dup` করা কপি থাকে)।", "Calling `EPOLL_CTL_DEL` before `close` prevents surprises when duplicated fds exist."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: Level-Triggered বনাম Edge-Triggered ড্রেন", "Step 3: LT vs ET Drain Behavior"),
          explain: t("একটি প্লেইন `epoll` (`EPOLLIN`) রিমাইন্ডার দেয়; `EPOLLIN | EPOLLET` দেয় কেবল একবার।", "Plain `EPOLLIN` re-notifies; `EPOLLIN | EPOLLET` notifies only once per arrival."),
          lang: "c",
          code: `// Edge-triggered drain skeleton (requires O_NONBLOCK):
for (;;) {
    ssize_t r = recv(fd, buf, sizeof buf, 0);
    if (r > 0) { feed_parser(conn, buf, (size_t)r); continue; }
    if (r == 0) { close_conn(ep, conn); break; } // peer closed (FIN)
    if (errno == EINTR) continue;
    if (errno == EAGAIN || errno == EWOULDBLOCK) break; // drained!
    close_conn(ep, conn); // real socket error
    break;
}`,
          output: `drained all bytes until EAGAIN; zero stalled connections`,
          breakdown: [
            t("প্রতিটি `r > 0` হলে `continue` করে পরের চাঙ্ক পড়ো যতক্ষণ বাফার খালি না হয়।", "Loop on `r > 0` until the kernel receive buffer is completely empty."),
            t("`r == 0` মানে ক্লায়েন্ট শাটডাউন করেছে (TCP `FIN`) — কানেকশন বন্ধ করো।", "`r == 0` means clean peer shutdown (TCP `FIN`) — close and clean up."),
            t("`EAGAIN` কোনো ত্রুটি নয়, শুধু 'আবার `epoll_wait`-এ যাও' সংকেত।", "`EAGAIN` is normal: return to `epoll_wait`."),
          ],
        },
        {
          stepTitle: t("ধাপ ৪: আংশিক `send` ও `EPOLLOUT` ব্যাকপ্রেশার", "Step 4: Handling Partial `send()` With `EPOLLOUT`"),
          explain: t("ধীর ক্লায়েন্ট থাকলে কার্নেল সেন্ড বাফার ভরে `send()` `EAGAIN` দেয়।", "Slow clients fill the kernel send buffer, making `send()` return `EAGAIN`."),
          lang: "c",
          code: `// When send() returns EAGAIN, keep unsent bytes in conn->out_buf and arm EPOLLOUT:
struct epoll_event ev = {
    .events = EPOLLIN | EPOLLOUT | EPOLLET,
    .data.ptr = conn,
};
epoll_ctl(ep, EPOLL_CTL_MOD, conn->fd, &ev);
// Once conn->out_buf is empty again, REMOVE EPOLLOUT to stop busy-looping!`,
          output: `no busy spin; slow client drains asynchronously as TCP window opens`,
          breakdown: [
            t("কানেকশন আইডল হলে `EPOLLOUT` বন্ধ করতেই হবে — নইলে প্রতি মাইক্রোসেকেন্ডে রেডি হয়ে ১০০% CPU পোড়াবে!", "Always disarm `EPOLLOUT` when nothing is queued, or LT `epoll_wait` spins at 100% CPU!"),
            t("আধুনিক সার্ভারে একটি per-connection ring buffer `out_buf` রাখা হয়।", "Real servers attach a per-connection `out_buf` ring buffer."),
            t("মনে রাখো `events[i].data` একটি `union` — `data.fd` এবং `data.ptr` একসাথে ব্যবহার করবে না!", "`events[i].data` is a `union` — never mix `data.fd` and `data.ptr`!"),
          ],
        },
      ],
      symbolWarning: {
        title: t("চিহ্ন ও শব্দের ফাঁদ", "Symbol Traps"),
        items: [
          { symbol: "epoll_data_t", context: t("`ev.data.fd` / `ev.data.ptr`", "`ev.data.fd` / `ev.data.ptr`"), meaning: t("এটি একটি `union`! দুটোই একসাথে সেট করলে একটি অন্যটিকে ওভাররাইট করে।", "It is a `union`! Setting both overwrites the first.") },
          { symbol: "EPOLLOUT", context: t("লেভেল-ট্রিগার্ড রাইট নোটিফিকেশন", "Write-readiness flag"), meaning: t("সকেট প্রায় সবসময় রাইট-রেডি থাকে; পাঠানোর ডেটা না থাকলে অবশ্যই বন্ধ রাখো।", "Sockets are almost always writable; disarm it whenever your outbound queue is empty.") },
          { symbol: "IPV6_V6ONLY", context: t("ডুয়াল-স্ট্যাক সকেট", "Dual-stack socket"), meaning: t("লিনাক্সে ডিফল্ট `0`, কিন্তু Windows/BSD-তে `1`! পোর্টেবল হতে স্পষ্টভাবে `0` সেট করো।", "Defaults to `0` on Linux but `1` on Windows/BSD! Set it explicitly for portability.") },
          { symbol: "EAGAIN vs EWOULDBLOCK", context: t("নন-ব্লকিং রিটার্ন", "Non-blocking errno"), meaning: t("লিনাক্সে একই মান, POSIX-এ আলাদা হতে পারে — দুটোই `||` দিয়ে চেক করো।", "Identical on Linux, may differ on other POSIX systems — check both with `||`.") },
        ],
      },
      expressionInspector: [
        { expr: "hints.ai_family = AF_UNSPEC", type: "int", value: "0", explanation: t("IPv4 ও IPv6 উভয় অ্যাড্রেস রেজলভ করে।", "Resolves both IPv4 and IPv6 addresses.") },
        { expr: "listen(fd, 128)", type: "int", value: "0 on success", explanation: t("`128` হলো pending completed-connection queue-এর hint।", "`128` hints the pending completed-connection backlog.") },
        { expr: "epoll_wait(ep, evs, 64, -1)", type: "int", value: "ready count or -1", explanation: t("`-1` মানে অনির্দিষ্টকাল অপেক্ষা; `0` মানে নন-ব্লকিং পোল।", "`-1` waits indefinitely; `0` polls immediately.") },
        { expr: "ntohl(raw_be32)", type: "uint32_t", value: "host-order len", explanation: t("নেটওয়ার্ক থেকে পড়া ৪-বাইট দৈর্ঘ্য নিরাপদে host order-এ আনে।", "Converts a 4-byte wire length safely to host endianness.") },
      ],
      traps: [
        {
          title: t("`EPOLLET`-এ একবার `accept()` করেই থেমে যাওয়া", "Accepting Only Once per `EPOLLET` Event"),
          severity: "perf",
          lang: "c",
          incorrectCode: `if (fd == lfd) {
    int cfd = accept(lfd, NULL, NULL); // if 2 clients arrived together, #2 stalls!
    epoll_ctl(ep, EPOLL_CTL_ADD, cfd, &cev);
}`,
          errorOutput: `client #2 hangs indefinitely until a 3rd client connects`,
          correctCode: `for (;;) {
    int cfd = accept(lfd, NULL, NULL);
    if (cfd < 0) {
        if (errno == EAGAIN || errno == EWOULDBLOCK) break;
        perror("accept"); break;
    }
    set_nonblock_cloexec(cfd);
    epoll_ctl(ep, EPOLL_CTL_ADD, cfd, &cev);
}`,
          explanation: t(
            "একসাথে দুটি SYN এলে `EPOLLET` একটিই নোটিফিকেশন দেয়; `accept()` লুপ না করলে দ্বিতীয় কানেকশন ব্যাকলগে পড়ে থাকে।",
            "Two simultaneous connections can coalesce into one `EPOLLET` event; looping until `EAGAIN` prevents stalled accepts.",
          ),
        },
        {
          title: t("ফ্রেম দৈর্ঘ্য যাচাই না করে `malloc(len)`", "Trusting Wire Frame Length Without a Cap"),
          severity: "security",
          lang: "c",
          incorrectCode: `uint32_t len = ntohl(hdr);
char *body = malloc(len); // attacker sends 0xFFFFFFFF!`,
          errorOutput: `OOM killer terminated server (requested 4 GiB from 4-byte packet)`,
          correctCode: `uint32_t len = ntohl(hdr);
if (len == 0 || len > MAX_FRAME_BYTES) { close_conn(ep, conn); return; }
char *body = malloc(len);`,
          explanation: t(
            "নেটওয়ার্ক থেকে আসা যেকোনো সংখ্যা অবিশ্বস্ত! সীমা চেক না করলে ৪ বাইট পাঠিয়েই পুরো সার্ভার ক্র্যাশ করা যায়।",
            "Every byte off the wire is untrusted! An uncapped length lets a 4-byte packet trigger OOM.",
          ),
        },
        {
          title: t("`EPOLLOUT` বন্ধ না করে ১০০% CPU স্পিন", "Forgetting to Disarm `EPOLLOUT`"),
          severity: "perf",
          lang: "c",
          incorrectCode: `ev.events = EPOLLIN | EPOLLOUT; // stays armed even when nothing to send!
epoll_ctl(ep, EPOLL_CTL_ADD, cfd, &ev);`,
          errorOutput: `CPU pinned at 100% inside epoll_wait loop serving 1 idle client`,
          correctCode: `// Arm EPOLLOUT only when out_buf is non-empty; clear it once flushed!
ev.events = EPOLLIN | (conn->out_len > 0 ? EPOLLOUT : 0);
epoll_ctl(ep, EPOLL_CTL_MOD, cfd, &ev);`,
          explanation: t(
            "খালি সেন্ড বাফার মানেই সকেট লেখার জন্য প্রস্তুত — তাই `EPOLLOUT` প্রতিবার সাথে সাথে ফেরে।",
            "An empty send buffer is always writable, so leaving `EPOLLOUT` armed causes a tight spin loop.",
          ),
        },
      ],
      advancedDive: {
        heading: t("গভীরে: `EPOLLONESHOT`, থ্রেড-পুল ও `io_uring`", "Deep Dive: `EPOLLONESHOT`, Worker Pools & `io_uring`"),
        intro: t("সিঙ্গেল-থ্রেড `epoll` থেকে মাল্টি-কোর সার্ভারে যাওয়ার বাস্তব প্যাটার্ন।", "Practical patterns for taking `epoll` multi-core."),
        blocks: [
          {
            title: t("`SO_REUSEPORT` মাল্টি-কোর লিসেনার", "Multi-Core Scaling With `SO_REUSEPORT`"),
            body: t(
              "প্রতি CPU কোরে একটি করে প্রসেস/থ্রেড নিজস্ব `epoll` লুপ চালিয়ে একই পোর্টে `SO_REUSEPORT` দিয়ে `bind` করে — কার্নেল লক ছাড়াই কানেকশন ভাগ করে দেয় (nginx যেভাবে করে)।",
              "Run one `epoll` loop per CPU core binding the same port with `SO_REUSEPORT` — the kernel load-balances incoming connections without a shared accept lock.",
            ),
          },
          {
            title: t("মাল্টিথ্রেড `epoll`-এ `EPOLLONESHOT`", "`EPOLLONESHOT` for Worker Pools"),
            body: t(
              "একাধিক ওয়ার্কার থ্রেড একই `epoll` থেকে ইভেন্ট নিলে দুটি থ্রেড একই সকেটে একসাথে পড়তে পারে! `EPOLLONESHOT` দিলে ইভেন্টের পর fd অটো-ডিজআর্ম হয়; কাজ শেষে `EPOLL_CTL_MOD` দিয়ে আবার চালু করো।",
              "When worker threads share an `epoll` fd, two threads might read the same socket concurrently! `EPOLLONESHOT` disarms the fd after one event until the worker re-arms it with `EPOLL_CTL_MOD`.",
            ),
          },
          {
            title: t("পরবর্তী প্রজন্ম: `io_uring` ও `kqueue`", "Beyond `epoll`: `io_uring` & `kqueue`"),
            body: t(
              "আধুনিক লিনাক্সে `io_uring` ডিস্ক ও নেটওয়ার্ক উভয়ের জন্য রিং-বাফার ভিত্তিক অ্যাসিনক্রোনাস syscall দেয় — syscall ওভারহেড আরও কমায়।",
              "Modern Linux `io_uring` unifies disk and network async I/O over shared submission/completion rings, slashing syscall overhead.",
            ),
          },
        ],
        checklist: [
          t("`getaddrinfo` ও `freeaddrinfo` দিয়ে dual-stack লিসেনার বানিয়েছি।", "I built a dual-stack listener with `getaddrinfo` and called `freeaddrinfo`."),
          t("`bind()`-এর আগে `SO_REUSEADDR` এবং প্রসেসে `SIGPIPE` উপেক্ষা করেছি।", "I set `SO_REUSEADDR` before `bind()` and ignored `SIGPIPE` / used `MSG_NOSIGNAL`."),
          t("TCP মেসেজ framing ও সর্বোচ্চ ফ্রেম সাইজ সীমা আছে।", "TCP framing with a hard maximum frame cap is enforced."),
          t("`EPOLLET`-এ সব `accept`/`recv` `EAGAIN` পর্যন্ত লুপে ড্রেন করা হয়েছে।", "All `EPOLLET` `accept`/`recv` paths drain until `EAGAIN`."),
        ],
      },
      practicePrompt: {
        title: t("অনুশীলনী: `recv_frame` হেল্পার", "Exercise: `recv_frame` Helper"),
        prompt: t(
          "`read_full` ব্যবহার করে একটি ব্লকিং TCP ফাংশন লেখো যা ৪-বাইট big-endian দৈর্ঘ্য (`<= max_len`) পড়ে পেলোড `buf`-এ জমা করে; EOF হলে `0`, ত্রুটিতে `-1`, সফলে পেলোড সাইজ ফেরত দেয়।",
          "Using `read_full`, write a blocking TCP helper that reads a 4-byte big-endian length prefix (`<= max_len`), rejects oversized frames, and fills `buf` — returning payload size, `0` on clean EOF, or `-1` on error.",
        ),
        hint: t("প্রথমে `hdr[4]` পড়ো; `r == 0` হলে `0`, `r < 4` হলে `-1` (truncated header)।", "Read `hdr[4]` first; return `0` if `r == 0`, `-1` if `r < 4` (truncated header)."),
        lang: "c",
        sampleSolution: `ssize_t recv_frame(int fd, void *buf, uint32_t max_len) {
    unsigned char hdr[4];
    ssize_t r = read_full(fd, hdr, 4);
    if (r == 0) return 0; // clean EOF between frames
    if (r < 4) return -1; // error or truncated header

    uint32_t net_len = 0;
    memcpy(&net_len, hdr, 4);
    uint32_t len = ntohl(net_len);
    if (len > max_len) { errno = EMSGSIZE; return -1; }

    if (read_full(fd, buf, len) != (ssize_t)len) return -1;
    return (ssize_t)len;
}`,
      },
      nextBridge: {
        text: t(
          "এক প্রসেসের ভেতরেই একাধিক CPU কোর ব্যবহার করবে কীভাবে? শেষ লেসনে POSIX threads, condition variables ও C11 `<stdatomic.h>`।",
          "How do you safely harness multiple CPU cores inside one process? Final Tier 3 lesson: pthreads, condition variables & C11 `<stdatomic.h>`.",
        ),
        nextSlug: "c-pthreads-c11-atomics",
        nextTitle: t("Pthreads ও C11 Atomics", "Pthreads & C11 Atomics"),
      },
    },
  },

  // =========================================================================
  // LESSON 57: POSIX Threads, Condvars & C11 <stdatomic.h>
  // =========================================================================
  {
    slug: "c-pthreads-c11-atomics",
    stageId: 1,
    order: 57,
    cCurriculumTier: 3,
    codeMode: "c-only",
    title: t(
      "কনকারেন্সি: Pthreads, Mutex + Condvar (`while (!ready)`) ও C11 `<stdatomic.h>`",
      "Concurrency: Pthreads, Mutex + Condvar (`while (!ready)`) & C11 `<stdatomic.h>`",
    ),
    shortTitle: t("Pthreads ও C11 Atomics", "Pthreads & C11 Atomics"),
    summary: t(
      "`pthread_create`/`pthread_join`, `pthread_mutex_t` ও `pthread_cond_t` (spurious wakeup-এর জন্য কেন `while (!ready)` বাধ্যতামূলক!), এবং C11 `<stdatomic.h>` (`atomic_fetch_add`, `atomic_compare_exchange_weak`, `memory_order_relaxed` বনাম `acquire`/`release` বনাম `seq_cst`)।",
      "`pthread_create`/`pthread_join`, `pthread_mutex_t` + `pthread_cond_t` (why `while (!ready)` is mandatory for spurious wakeups!), and C11 `<stdatomic.h>` (`atomic_fetch_add`, `atomic_compare_exchange_weak`, `memory_order_relaxed` vs `acquire`/`release` vs `seq_cst`).",
    ),
    readMinutes: 28,
    difficulty: "Advanced",
    prerequisites: ["c-sockets-epoll-server", "threads-and-race-conditions"],
    whyItMatters: t(
      "C-তে একটি সাধারণ ডেটা রেস শুধু ভুল উত্তর দেয় না — সেটি সম্পূর্ণ **Undefined Behavior (UB)**; অপটিমাইজার `while (!flag)` লুপকে ইনফিনিট লুপে রূপান্তর করতে পারে! `volatile` কোনো সিঙ্ক্রোনাইজেশন প্রিমিটিভ নয়। লক-বেসড কোডে `while (!ready)` না লিখলে spurious wakeup-এ প্রোগ্রাম নীরবে ভাঙে, আর লক-ফ্রি কোডে ভুল memory order দিলে ARM/Apple Silicon-এ বিরল ক্র্যাশ ঘটে।",
      "In C, a single data race is full **Undefined Behavior** — the optimizer may legally hoist `while (!flag)` into an infinite loop! `volatile` is NOT a synchronization primitive. Using `if (!ready)` with a condvar breaks under spurious wakeups, and weak memory orders fail mysteriously on ARM/Apple Silicon.",
    ),
    mentalModel: {
      heading: t(
        "Mutex ডেটা রক্ষা করে, Condvar ঘুম ভাঙায়, আর Atomic happens-before সম্পর্ক বানায়",
        "Mutex Protects Data, Condvar Coordinates Waiting, Atomics Build Happens-Before Edges",
      ),
      paragraphs: [
        t(
          "প্রতিটি শেয়ার্ড মিউটেবল স্টেটের জন্য একটি পরিষ্কার মালিকানার নিয়ম থাকে: ওই স্টেট পড়তে বা লিখতে হলে `pthread_mutex_lock` নিতেই হবে। `pthread_cond_wait(&cv, &mu)` অ্যাটমিকভাবে মিউটেক্স ছেড়ে দিয়ে থ্রেডকে ঘুম পাড়ায় এবং জাগার আগে আবার মিউটেক্স লক করে ফেরে।",
          "Every piece of shared mutable state follows one rule: lock its `pthread_mutex_t` before reading or writing. `pthread_cond_wait(&cv, &mu)` atomically unlocks the mutex and sleeps, then re-acquires the mutex before returning.",
        ),
        t(
          "**Spurious wakeup** ও **stolen wakeup** — দুটো কারণেই `if (!ready)` লেখা মারাত্মক ভুল! POSIX অনুযায়ী কোনো signal না আসলেও `pthread_cond_wait` হঠাৎ ফিরতে পারে, অথবা অন্য একটি থ্রেড আগে কাজটা তুলে নিয়ে `ready` আবার `0` করে দিতে পারে। তাই সবসময় **`while (!ready) pthread_cond_wait(&cv, &mu);`** লেখো।",
          "Both **spurious wakeups** and **stolen wakeups** make `if (!ready)` a bug! POSIX permits `pthread_cond_wait` to wake up without a signal, and another waiter may consume the item first. Always write **`while (!ready) pthread_cond_wait(&cv, &mu);`**.",
        ),
        t(
          "লক ছাড়াই দ্রুত কাউন্টার বা হ্যান্ডঅফ করতে C11 `<stdatomic.h>` ব্যবহার করো। **`memory_order_relaxed`** কেবল অ্যাটমিসিটি দেয় (অন্য মেমরি অপারেশনের ক্রম দেয় না — কাউন্টারের জন্য ভালো)। **`release`** (writer) + **`acquire`** (reader) একটি **happens-before** ব্রিজ তৈরি করে: release-এর আগের সব নন-অ্যাটমিক লেখা acquire-এর পর দৃশ্যমান হয়! **`seq_cst`** হলো সবচেয়ে সহজ ও ডিফল্ট সম্পূর্ণ ক্রম।",
          "For lock-free counters or handoffs, use C11 `<stdatomic.h>`. **`memory_order_relaxed`** guarantees atomicity alone with no ordering (great for pure counters). **`release`** (writer) paired with **`acquire`** (reader) creates a **happens-before** edge so earlier non-atomic writes become visible after the acquire! **`seq_cst`** is the default total global order.",
        ),
      ],
      analogy: t(
        "Condvar হলো ডেলিভারি বেল: বেল বাজলে (`pthread_cond_signal`) — এমনকি হাওয়ায় ভুল করে বাজলেও (spurious wakeup) — দরজা খুলে (`while`) চেক করো সত্যিই পার্সেল (`ready`) এসেছে কি না!",
        "A condvar is a doorbell: when it rings — even accidentally in the wind (spurious wakeup) — check the porch (`while`) to verify the package (`ready`) is really there!",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "প্রডিউসার `data = 42; atomic_store_explicit(&flag, 1, memory_order_release);` লেখে। কনজিউমার `while (!atomic_load_explicit(&flag, memory_order_relaxed)) {} printf(\"%d\", data);` করে। এখানে কি `42` নিশ্চিত?",
        "Producer runs `data = 42; atomic_store_explicit(&flag, 1, memory_order_release);`. Consumer runs `while (!atomic_load_explicit(&flag, memory_order_relaxed)) {} printf(\"%d\", data);`. Is `42` guaranteed?",
      ),
      answer: t(
        "না! এটি ডেটা রেস (UB)! `release` অবশ্যই **`acquire`** (বা `seq_cst`)-এর সাথে জোড়া বাঁধতে হয়। কনজিউমার `relaxed` ব্যবহার করায় ARM/POWER বা কম্পাইলার `data`-কে `flag` লোডের আগেই পড়ে ফেলতে পারে!",
        "No — that is a data race (UB)! `release` must pair with **`acquire`** (or `seq_cst`). With `relaxed`, the consumer CPU or compiler may read `data` before observing `flag == 1`!",
      ),
    },
    visualizerId: "deadlock",
    visualizerIntro: t(
      "একাধিক মিউটেক্স ভুল ক্রমে লক করলে কীভাবে সার্কুলার অপেক্ষা (deadlock) তৈরি হয় তা দেখো — সব প্রোগ্রামে সবসময় একটি নির্দিষ্ট লক অর্ডারিং বজায় রাখো।",
      "See how locking two mutexes in inconsistent order creates a circular wait (deadlock) — always enforce a single global lock order.",
    ),
    codeExample: {
      title: t("Mutex+Condvar (`while (!ready)`) এবং C11 Atomics (`relaxed` + `release`/`acquire` + CAS)", "Mutex+Condvar (`while (!ready)`) & C11 Atomics (`relaxed` + `release`/`acquire` + CAS)"),
      description: t(
        "চারটি থ্রেডে নিরাপদ হ্যান্ডঅফ (`while (!ready)`), `atomic_fetch_add` কাউন্টার, `release`/`acquire` ডেটা পাবলিকেশন, এবং `atomic_compare_exchange_weak` ম্যাক্স-আপডেট লুপ।",
        "Safe handoff with `while (!ready)`, an `atomic_fetch_add` counter, a `release`/`acquire` data publish, and a lock-free `atomic_compare_exchange_weak` max-update loop.",
      ),
      c: {
        code: `#define _POSIX_C_SOURCE 200809L
#include <pthread.h>
#include <stdatomic.h>
#include <stdbool.h>
#include <stdio.h>

typedef struct {
    pthread_mutex_t mu;
    pthread_cond_t cv;
    bool ready;
    int payload;
} Handoff;

static atomic_int total_hits = 0;
static atomic_int max_seen = 0;
static atomic_bool published = false;
static int published_value = 0; // synchronized via release/acquire!

static void update_max(int candidate) {
    int cur = atomic_load_explicit(&max_seen, memory_order_relaxed);
    while (candidate > cur &&
           !atomic_compare_exchange_weak_explicit(
               &max_seen, &cur, candidate,
               memory_order_relaxed, memory_order_relaxed)) {
        // On failure, CAS reloads current value into cur automatically.
    }
}

static void *worker(void *arg) {
    Handoff *h = arg;
    for (int i = 0; i < 10000; i++) {
        atomic_fetch_add_explicit(&total_hits, 1, memory_order_relaxed);
    }

    pthread_mutex_lock(&h->mu);
    // ALWAYS use while(), never if(): handles spurious & stolen wakeups!
    while (!h->ready) {
        pthread_cond_wait(&h->cv, &h->mu);
    }
    int v = h->payload;
    pthread_mutex_unlock(&h->mu);

    update_max(v);
    return NULL;
}

int main(void) {
    Handoff h = {
        .mu = PTHREAD_MUTEX_INITIALIZER,
        .cv = PTHREAD_COND_INITIALIZER,
        .ready = false,
        .payload = 0,
    };

    // Release/acquire publish example
    published_value = 2026;
    atomic_store_explicit(&published, true, memory_order_release);

    pthread_t th[4];
    for (int i = 0; i < 4; i++) {
        if (pthread_create(&th[i], NULL, worker, &h) != 0) {
            perror("pthread_create");
            return 1;
        }
    }

    // Read under matching acquire fence
    if (atomic_load_explicit(&published, memory_order_acquire)) {
        pthread_mutex_lock(&h.mu);
        h.payload = published_value;
        h.ready = true;
        pthread_cond_broadcast(&h.cv); // wake all 4 waiters
        pthread_mutex_unlock(&h.mu);
    }

    for (int i = 0; i < 4; i++) {
        pthread_join(th[i], NULL);
    }

    printf("total_hits=%d max_seen=%d\\n",
           atomic_load_explicit(&total_hits, memory_order_relaxed),
           atomic_load_explicit(&max_seen, memory_order_relaxed));

    pthread_cond_destroy(&h.cv);
    pthread_mutex_destroy(&h.mu);
    return 0;
}`,
        note: t(
          "`-pthread` ফ্ল্যাগ দিয়ে কম্পাইল ও লিংক করা জরুরি। আর `pthread_create` ব্যর্থ হলে `errno` সেট করে না — বরং সরাসরি এরর কোড ফেরত দেয়! লেসন ৫৮-এ আমরা ThreadSanitizer (`-fsanitize=thread`) দিয়ে রেস কন্ডিশন ধরব।",
          "Compile and link with `-pthread`. Note that pthread functions return an error code directly instead of setting `errno`! In lesson 58 we will catch data races automatically with ThreadSanitizer (`-fsanitize=thread`).",
        ),
        runCmd: "gcc -Wall -Wextra -pthread -std=c17 threads_atomics.c -o threads_atomics && ./threads_atomics",
      },
      rust: rustStub("Pthreads and C11 atomics"),
      csharp: csharpStub("Pthreads and C11 atomics"),
    },
    keyTakeaways: [
      {
        title: t("Condvar অপেক্ষায় সবসময় `while (!predicate)`", "Always Wrap `pthread_cond_wait` in `while (!predicate)`"),
        detail: t(
          "spurious wakeup ও stolen wakeup ঠেকাতে লুপ বাধ্যতামূলক; `if` লিখলে রেস কন্ডিশন ঢুকে যায়।",
          "The loop protects against both spurious and stolen wakeups; `if` introduces a subtle race.",
        ),
      },
      {
        title: t("`volatile` কোনো থ্রেড-সিঙ্ক প্রিমিটিভ নয়", "`volatile` Is Not Thread Synchronization"),
        detail: t(
          "`volatile` শুধু memory-mapped I/O বা `sig_atomic_t`-এর জন্য; মাল্টিথ্রেডে ডেটা রেস UB ঠেকাতে `pthread_mutex_t` বা C11 `_Atomic` লাগে।",
          "`volatile` is for MMIO or `sig_atomic_t`; cross-thread sharing requires `pthread_mutex_t` or C11 `_Atomic`.",
        ),
      },
      {
        title: t("`release` সবসময় `acquire`-এর সাথে জোড়া বাঁধে", "`release` Must Pair With `acquire`"),
        detail: t(
          "দুটোই সঠিকভাবে না মিললে happens-before তৈরি হয় না; নিশ্চিত না হলে ডিফল্ট `memory_order_seq_cst` রাখো।",
          "Without a matching pair, no happens-before edge forms; when unsure, stick to `memory_order_seq_cst`.",
        ),
      },
      {
        title: t("`CAS` লুপে `weak` বনাম `strong`", "`compare_exchange_weak` Inside Loops"),
        detail: t(
          "ARM/POWER-এর মতো LL/SC আর্কিটেকচারে লুপের ভেতরে `weak` দ্রুততর; ব্যর্থ হলে এটি `expected`-এ নতুন মান নিজেই লোড করে দেয়।",
          "Inside a retry loop, `weak` is faster on LL/SC CPUs (ARM/POWER); failure automatically updates `expected`.",
        ),
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "c-t3-l5-q1",
        question: t(
          "`pthread_cond_wait(&cv, &mu)` কে কেন `if (!ready)`-এর বদলে `while (!ready)` লুপে রাখতে হয়?",
          "Why must `pthread_cond_wait(&cv, &mu)` sit inside `while (!ready)` instead of `if (!ready)`?",
        ),
        options: [
          t("কম্পাইলার `if`-এ সিনট্যাক্স এরর দেয়", "Compilers reject `if` around condvar waits"),
          t("কারণ লুপ ছাড়া `pthread_cond_signal` কাজ করে না", "Because `pthread_cond_signal` requires a loop"),
          t("কারণ `pthread_cond_wait` মিউটেক্স আনলক করে না", "Because `pthread_cond_wait` does not unlock the mutex"),
          t("spurious wakeup (সিগন্যাল ছাড়াই জাগা) এবং অন্য থ্রেড আগে শর্ত পরিবর্তন করে ফেলা (stolen wakeup) ঠেকাতে", "To guard against spurious wakeups and another thread consuming the condition before we re-lock"),
        ],
        correctIndex: 3,
        explanation: t(
          "জাগার পরও `ready` সত্যি কি না আবার পরীক্ষা করা বাধ্যতামূলক — POSIX কখনোই নিশ্চিত করে না যে জেগে ওঠার সময় শর্ত সত্য থাকবে।",
          "POSIX permits spurious wakeups and competing consumers may clear the predicate before your thread re-acquires the mutex.",
        ),
      },
      {
        id: "c-t3-l5-q2",
        question: t(
          "মাল্টিথ্রেড প্রোগ্রামে দুটি থ্রেড সিঙ্ক্রোনাইজেশন ছাড়াই `volatile int ready = 0;` পড়ে ও লেখে। C17 অনুযায়ী এটি কী?",
          "Two threads read and write `volatile int ready = 0;` without locks or atomics. What is this in C17?",
        ),
        options: [
          t("Data race এবং Undefined Behavior (UB)", "A data race and Undefined Behavior (UB)"),
          t("সম্পূর্ণ নিরাপদ, কারণ `volatile` মানে thread-safe", "Completely safe because `volatile` means thread-safe"),
          t("কেবল একটু ধীরগতির", "Merely slightly slower"),
          t("শুধু 32-bit CPU-তে নিরাপদ", "Safe only on 32-bit CPUs"),
        ],
        correctIndex: 0,
        explanation: t(
          "`volatile` কোনো অ্যাটমিসিটি বা memory barrier দেয় না। C17-এ অবশ্যই `pthread_mutex_t` বা `_Atomic` ব্যবহার করতে হবে।",
          "`volatile` provides neither atomicity nor memory barriers. Use `pthread_mutex_t` or C11 `_Atomic`.",
        ),
      },
      {
        id: "c-t3-l5-q3",
        question: t(
          "কোন C11 memory order জোড়াটি প্রডিউসারের নন-অ্যাটমিক ডেটাকে কনজিউমারে নিরাপদে দৃশ্যমান করে (happens-before)?",
          "Which C11 memory-order pair establishes a happens-before edge so a producer's non-atomic writes are visible to a consumer?",
        ),
        options: [
          t("`memory_order_relaxed` + `memory_order_relaxed`", "`memory_order_relaxed` + `memory_order_relaxed`"),
          t("`memory_order_acquire` (store) + `memory_order_release` (load)", "`memory_order_acquire` (store) + `memory_order_release` (load)"),
          t("`memory_order_release` (store) + `memory_order_acquire` (load)", "`memory_order_release` (store) + `memory_order_acquire` (load)"),
          t("`volatile` + `memory_order_relaxed`", "`volatile` + `memory_order_relaxed`"),
        ],
        correctIndex: 2,
        explanation: t(
          "প্রডিউসার `release` দিয়ে ফ্ল্যাগ লেখে, কনজিউমার `acquire` দিয়ে পড়ে — তাহলেই `release`-এর আগের সব লেখা `acquire`-এর পর দৃশ্যমান হয়।",
          "Writer stores with `release`, reader loads with `acquire`; all writes before the store become visible after the load.",
        ),
      },
      {
        id: "c-t3-l5-q4",
        question: t(
          "শুধুমাত্র একটি গ্লোবাল হিট কাউন্টার বাড়াতে (অন্য কোনো ডেটার সাথে ক্রম জরুরি নয়) কোনটি সবচেয়ে হালকা ও সঠিক?",
          "To increment a standalone metrics counter (no other shared data depends on ordering), which call is lightest and correct?",
        ),
        options: [
          t("`atomic_fetch_add_explicit(&counter, 1, memory_order_relaxed)`", "`atomic_fetch_add_explicit(&counter, 1, memory_order_relaxed)`"),
          t("নন-অ্যাটমিক `counter++`", "Non-atomic `counter++`"),
          t("`pthread_cond_wait` দিয়ে বাড়ানো", "Guarding it with `pthread_cond_wait`"),
          t("`volatile` যোগ করে `counter++`", "Adding `volatile` to `counter++`"),
        ],
        correctIndex: 0,
        explanation: t(
          "`memory_order_relaxed` বাড়তি ফেন্স ছাড়াই অ্যাটমিক Read-Modify-Write নিশ্চিত করে, তাই কোনো ইনক্রিমেন্ট হারায় না।",
          "`memory_order_relaxed` guarantees atomic read-modify-write with zero extra fence overhead.",
        ),
      },
      {
        id: "c-t3-l5-q5",
        question: t(
          "`pthread_create()` বা `pthread_mutex_lock()` ব্যর্থ হলে কীভাবে ত্রুটি জানায়?",
          "How do `pthread_create()` and `pthread_mutex_lock()` report errors?",
        ),
        options: [
          t("`-1` ফেরত দিয়ে `errno` সেট করে", "By returning `-1` and setting `errno`"),
          t("`NULL` ফেরত দেয়", "By returning `NULL`"),
          t("সরাসরি পজিটিভ এরর কোড (যেমন `EAGAIN`, `EINVAL`) রিটার্ন করে; `errno` সেট করে না!", "By returning the positive error code directly without setting `errno`"),
          t("`SIGABRT` পাঠায়", "By raising `SIGABRT`"),
        ],
        correctIndex: 2,
        explanation: t(
          "তাই `perror()` নয় বরং `int rc = pthread_create(...); if (rc != 0) fprintf(stderr, \"%s\\n\", strerror(rc));` ব্যবহার করো।",
          "Pass the returned `rc` to `strerror(rc)` rather than calling `perror()`, which reads `errno`.",
        ),
      },
    ],
    furtherReading: [
      {
        title: "Modern C, 3e",
        author: "Jens Gustedt",
        section: t("Ch 20 (Threads) & Ch 21 (Atomic Access and Memory Consistency)", "Ch 20 (Threads) & Ch 21 (Atomic Access and Memory Consistency)"),
      },
      {
        title: "The Linux Programming Interface",
        author: "Michael Kerrisk",
        section: t("Ch 29–33 (POSIX Threads, Mutexes & Condition Variables)", "Ch 29–33 (POSIX Threads, Mutexes & Condition Variables)"),
        url: "https://man7.org/tlpi/",
      },
      {
        title: "Beej's Guide to C Programming (v1.1.2)",
        author: "Brian Hall",
        section: t("Ch 39 (Multithreading `<threads.h>`, পৃ. ২৭৬–২৯৪; PDF পৃ. ২৮৬–৩০৪) ও Ch 40 (Atomics `<stdatomic.h>`, পৃ. ২৯৫–৩০৯; PDF পৃ. ৩০৫–৩১৯)", "Ch 39 (Multithreading `<threads.h>`, pp. 276–294; PDF pp. 286–304) & Ch 40 (Atomics `<stdatomic.h>`, pp. 295–309; PDF pp. 305–319)"),
        isFree: true,
        url: "https://beej.us/guide/bgc/",
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে: ৫টি শব্দ", "Before You Start: 5 Terms"),
        intro: t("কনকারেন্সি ও C11 মেমরি মডেলের পাঁচটি মূল ধারণা।", "Five essentials for pthreads and the C11 memory model."),
        terms: [
          { term: "data race", meaning: t("একই মেমরিতে একাধিক থ্রেডের অ-সিঙ্ক্রোনাইজড অ্যাক্সেস যার অন্তত একটি লেখা — C-তে UB।", "Unsynchronized concurrent access to the same location where at least one is a write — UB in C.") },
          { term: "spurious wakeup", meaning: t("কোনো `signal`/`broadcast` ছাড়াই `pthread_cond_wait` হঠাৎ ফিরে আসা।", "A `pthread_cond_wait` returning even though no thread signaled it.") },
          { term: "happens-before", meaning: t("একটি থ্রেডের লেখা অন্য থ্রেডে অবশ্যই দৃশ্যমান হবে — এই ক্রম সম্পর্ক।", "The ordering relation guaranteeing one thread's writes are visible to another.") },
          { term: "CAS (compare-exchange)", meaning: t("বর্তমান মান `expected`-এর সমান হলেই তবে অ্যাটমিকভাবে `desired` বসানো।", "Atomically swap a value to `desired` only if it currently equals `expected`.") },
          { term: "memory_order_seq_cst", meaning: t("ডিফল্ট ও সবচেয়ে শক্তিশালী ক্রম: সব থ্রেড একই গ্লোবাল অর্ডার দেখে।", "Strongest default ordering: all threads agree on one global modification order.") },
        ],
      },
      naiveExample: {
        heading: t("নাইভ কোড: `if (!ready)` এবং অরক্ষিত `counter++`", "Naive Code: `if (!ready)` and Unprotected `counter++`"),
        intro: t("টেস্টে অনেক সময় পাশ করে, কিন্তু প্রোডাকশনে লোড বাড়লেই উত্তর হারিয়ে যায়।", "Often passes quick tests, then drops updates and misbehaves under load."),
        lang: "c",
        code: `// BUG 1: data race (UB) across threads
int counter = 0;
void *inc(void *arg) {
    (void)arg;
    for (int i = 0; i < 100000; i++) counter++; // lost updates!
    return NULL;
}
// BUG 2: condvar without a while loop
pthread_mutex_lock(&mu);
if (!ready) pthread_cond_wait(&cv, &mu); // breaks on spurious/stolen wakeup!
consume(item);
pthread_mutex_unlock(&mu);`,
        output: `expected counter=200000, observed=129417 (and random empty-queue crash)`,
        whyItFailed: [
          t("`counter++` তিনটি ধাপ (load, add, store); দুটি থ্রেড মাঝপথে একে অপরের লেখা মুছে দেয়।", "`counter++` is load-add-store; two threads overwrite each other's increments."),
          t("`if (!ready)` একবারই চেক করে; spurious wakeup বা অন্য থ্রেড আগে নিলে `item` খালি/অবৈধ থাকে।", "`if (!ready)` checks only once; spurious or stolen wakeups let execution proceed with invalid state."),
          t("সমাধান: `_Atomic` বা `pthread_mutex_t`, এবং condvar-এ সবসময় `while (!ready)`।", "Fix: use `_Atomic` or `pthread_mutex_t`, and always wrap condvar waits in `while (!ready)`."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: `pthread_create` + `pthread_join`", "Step 1: Spawn and Join a Worker Thread"),
          explain: t("`join` ছাড়া `main` শেষ হলে পুরো প্রসেস ও ওয়ার্কার থ্রেড মাঝপথেই মরে যায়।", "Without `join`, returning from `main` tears down running workers."),
          lang: "c",
          code: `#include <pthread.h>
#include <stdio.h>

static void *square(void *arg) {
    int *n = arg;
    *n = (*n) * (*n);
    return NULL;
}

int main(void) {
    int value = 9;
    pthread_t t;
    if (pthread_create(&t, NULL, square, &value) != 0) return 1;
    pthread_join(t, NULL);
    printf("value=%d\\n", value);
    return 0;
}`,
          output: `value=81`,
          breakdown: [
            t("`pthread_join` স্বয়ংক্রিয়ভাবে একটি happens-before সম্পর্ক তৈরি করে — তাই `value` পড়া নিরাপদ।", "`pthread_join` establishes a happens-before edge, making the read of `value` race-free."),
            t("সতর্কতা: লোকাল ভ্যারিয়েবলের ঠিকানা পাস করলে `join` শেষ না হওয়া পর্যন্ত ওই ফাংশন থেকে রিটার্ন করবে না!", "Never let the stack frame holding `&value` return before `pthread_join` completes!"),
            t("ডিফল্টে joinable থ্রেড `join` না করলে মেমরি লিক হয় (অথবা `pthread_detach` দাও)।", "Unjoined joinable threads leak resources (call `pthread_join` or `pthread_detach`)."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: মিউটেক্সের আওতায় `cond_wait` লুপ", "Step 2: Condvar Wait With `while` Loop"),
          explain: t("মিউটেক্স ধরেই প্রিডিকেট চেক ও পরিবর্তন করো — তাহলেই missed wakeup হবে না।", "Check and mutate the predicate while holding the mutex to prevent missed wakeups."),
          lang: "c",
          code: `pthread_mutex_lock(&mu);
while (!ready) {
    pthread_cond_wait(&cv, &mu); // atomically unlocks mu & sleeps
}
int job = slot;
ready = false; // consume under the same lock
pthread_mutex_unlock(&mu);`,
          output: `consumer wakes reliably with valid job; zero missed wakeups`,
          breakdown: [
            t("`ready = true` এবং `pthread_cond_signal` — দুটোই মিউটেক্সের ভেতরে করা সবচেয়ে নিরাপদ ও সহজ।", "Setting `ready = true` and signaling under the mutex avoids missed-wakeup races."),
            t("`while` লুপ spurious ও stolen — দুটো wakeup থেকেই রক্ষা করে।", "The `while` loop protects against both spurious and stolen wakeups."),
            t("কাজটি (I/O বা ভারী হিসাব) মিউটেক্স ছাড়ার পর করো, যাতে অন্য থ্রেড ব্লক না হয়।", "Do heavy work after unlocking so other threads are not stalled."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: C11 `atomic_fetch_add` কাউন্টার", "Step 3: Lock-Free Counter With `atomic_fetch_add`"),
          explain: t("`relaxed` কাউন্টার লক ছাড়াই শতভাগ নির্ভুল যোগফল দেয়।", "A `relaxed` atomic counter produces an exact sum with zero locks."),
          lang: "c",
          code: `#include <stdatomic.h>
#include <stdio.h>

static atomic_long hits = 0;

int main(void) {
    atomic_fetch_add_explicit(&hits, 1, memory_order_relaxed);
    long prev = atomic_fetch_add_explicit(&hits, 4, memory_order_relaxed);
    printf("prev=%ld now=%ld\\n", prev,
           atomic_load_explicit(&hits, memory_order_relaxed));
    return 0;
}`,
          output: `prev=1 now=5`,
          breakdown: [
            t("`atomic_fetch_add` সবসময় পুরোনো মান (previous value) ফেরত দেয়।", "`atomic_fetch_add` returns the value held before the addition."),
            t("CPU এটি হার্ডওয়্যার অ্যাটমিক নির্দেশে (`lock xadd` / `ldadd`) করে।", "The CPU compiles it to a single atomic instruction (`lock xadd` / `ldadd`)."),
            t("এটি কেবল একটি ভ্যারিয়েবলের জন্য; একাধিক ফিল্ড একসাথে আপডেট করতে হলে mutex লাগে।", "Use mutexes whenever multiple fields must update consistently together."),
          ],
        },
        {
          stepTitle: t("ধাপ ৪: `release`/`acquire` বনাম `seq_cst`", "Step 4: `release`/`acquire` vs `seq_cst`"),
          explain: t("পাবলিশ-সাবস্ক্রাইব হ্যান্ডঅফে `release` + `acquire` যথেষ্ট ও দ্রুত।", "`release` + `acquire` gives exact visibility for producer-consumer handoffs."),
          lang: "c",
          code: `// Thread 1 (producer):
msg_buf[0] = 99;
atomic_store_explicit(&msg_ready, true, memory_order_release);

// Thread 2 (consumer):
while (!atomic_load_explicit(&msg_ready, memory_order_acquire)) {}
int x = msg_buf[0]; // guaranteed 99 — zero data race!`,
          output: `x=99 (guaranteed on x86, ARM64 and POWER)`,
          breakdown: [
            t("x86-এ `release`/`acquire` প্রায় ফ্রি হলেও ARM64-এ সঠিক ব্যারিয়ার নির্দেশ তৈরি করে।", "On x86 it is nearly free; on ARM64 the compiler emits proper `stlr`/`ldar` barriers."),
            t("দুটি আলাদা ফ্ল্যাগের মধ্যে গ্লোবাল অর্ডার দরকার হলে (যেমন Dekker/Peterson) `memory_order_seq_cst` লাগে।", "When multiple atomics must share one global total order (e.g. Dekker), use `memory_order_seq_cst`."),
            t("সন্দেহ থাকলে `atomic_store`/`atomic_load` (ডিফল্ট `seq_cst`) ব্যবহার করো।", "When in doubt, use plain `atomic_store`/`atomic_load` (`seq_cst`)."),
          ],
        },
      ],
      symbolWarning: {
        title: t("চিহ্ন ও শব্দের ফাঁদ", "Symbol Traps"),
        items: [
          { symbol: "volatile", context: t("থ্রেড সিঙ্ক্রোনাইজেশনে ব্যবহার", "Used for thread sync"), meaning: t("ডেটা রেস UB ঠেকায় না! এটি শুধু MMIO ও সিগন্যাল হ্যান্ডলারের `sig_atomic_t`-এর জন্য।", "Does NOT prevent data-race UB! Only for MMIO and `sig_atomic_t`.") },
          { symbol: "CAS weak vs strong", context: t("`atomic_compare_exchange_*`", "`atomic_compare_exchange_*`"), meaning: t("`weak` স্পিউরিয়াসলি ব্যর্থ হতে পারে, তাই সবসময় লুপে ব্যবহার করো; `if` চেক হলে `strong` দাও।", "`weak` may fail spuriously so put it in a loop; use `strong` for one-shot checks.") },
          { symbol: "expected (CAS)", context: t("দ্বিতীয় আর্গুমেন্ট `&cur`", "Second argument `&cur`"), meaning: t("ব্যর্থ হলে CAS নিজেই বর্তমান মান `&cur`-এ লিখে দেয় — লুপের ভেতরে আবার load করার দরকার নেই!", "CAS overwrites `expected` on failure — no redundant load inside the loop!") },
          { symbol: "PTHREAD_MUTEX_INITIALIZER", context: t("স্ট্যাটিক মিউটেক্স ইনিট", "Static mutex init"), meaning: t("এটি শুধু স্ট্যাটিক/অটোমেটিক ভ্যারিয়েবল ডিক্লারেশনে কাজ করে; হিপের (`malloc`) জন্য `pthread_mutex_init` লাগে।", "Valid only at declaration time; heap-allocated mutexes require `pthread_mutex_init`.") },
        ],
      },
      expressionInspector: [
        { expr: "while (!ready) pthread_cond_wait(&cv, &mu);", type: "loop", value: "re-checks under mu", explanation: t("প্রতিবার জাগার পর মিউটেক্স ধরেই `ready` পুনরায় পরীক্ষা করে।", "Re-verifies `ready` while holding `mu` on every wakeup.") },
        { expr: "atomic_load_explicit(&x, memory_order_acquire)", type: "T", value: "synced read", explanation: t("ম্যাচিং `release` স্টোরের আগের সব লেখা এর পর দৃশ্যমান।", "Makes prior writes from the matching `release` store visible.") },
        { expr: "atomic_compare_exchange_weak_explicit(...)", type: "bool", value: "true if swapped", explanation: t("সত্য হলে আপডেট সফল; মিথ্যা হলে `expected` আপডেট হয়ে লুপ আবার চলে।", "True on swap; false updates `expected` for retry.") },
        { expr: "pthread_create(&t, NULL, fn, arg)", type: "int", value: "0 or error code", explanation: t("`errno` নয়, রিটার্ন মানই এরর কোড (`strerror(rc)`)।", "Returns error code directly — do not inspect `errno`.") },
      ],
      traps: [
        {
          title: t("লক অর্ডারিং ভেঙে ডেডলক", "Inconsistent Lock Order Causing Deadlock"),
          severity: "crash",
          lang: "c",
          incorrectCode: `// Thread A: lock(mu1); lock(mu2);
// Thread B: lock(mu2); lock(mu1);`,
          errorOutput: `[permanent hang: Thread A waits for mu2 while Thread B waits for mu1]`,
          correctCode: `// Always lock in a strict global order (e.g., lower address first):
pthread_mutex_t *first = (mu1 < mu2) ? mu1 : mu2;
pthread_mutex_t *second = (mu1 < mu2) ? mu2 : mu1;
pthread_mutex_lock(first);
pthread_mutex_lock(second);`,
          explanation: t(
            "দুটি থ্রেড বিপরীত ক্রমে দুটি লক নিলে সার্কুলার ওয়েট তৈরি হয়। সর্বত্র একটি ফিক্সড লক অর্ডার রাখলে এই ডেডলক অসম্ভব।",
            "Opposing lock orders create a circular wait. Enforcing one strict global lock order prevents AB-BA deadlocks.",
          ),
        },
        {
          title: t("`pthread_cond_wait`-এ `if` ব্যবহার", "Using `if` Instead of `while` With Condvar"),
          severity: "crash",
          lang: "c",
          incorrectCode: `pthread_mutex_lock(&mu);
if (queue_empty(&q)) pthread_cond_wait(&cv, &mu);
item = queue_pop(&q); // NULL dereference on spurious/stolen wakeup!`,
          errorOutput: `Segmentation fault (queue_pop returned NULL after waking)`,
          correctCode: `pthread_mutex_lock(&mu);
while (queue_empty(&q)) pthread_cond_wait(&cv, &mu);
item = queue_pop(&q);`,
          explanation: t(
            "স্পিউরিয়াস ওয়েকআপ বা দুটি কনজিউমারের প্রতিযোগিতায় `if` ভেঙে পড়ে; `while` লুপই একমাত্র সঠিক উপায়।",
            "Spurious wakeups or competing consumers break `if`; `while` is always mandatory.",
          ),
        },
        {
          title: t("সকল অ্যাটমিককে `relaxed` করে দেওয়া", "Using `memory_order_relaxed` for Data Publication"),
          severity: "security",
          lang: "c",
          incorrectCode: `// Producer:
secret = 99;
atomic_store_explicit(&ready, 1, memory_order_relaxed);
// Consumer:
while (!atomic_load_explicit(&ready, memory_order_relaxed)) {}
use(secret); // DATA RACE / UB on weak CPUs (ARM64)!`,
          errorOutput: `TSan: WARNING: ThreadSanitizer: data race on secret (observed 0 instead of 99)`,
          correctCode: `// Producer: memory_order_release; Consumer: memory_order_acquire
atomic_store_explicit(&ready, 1, memory_order_release);
while (!atomic_load_explicit(&ready, memory_order_acquire)) {}
use(secret);`,
          explanation: t(
            "`relaxed` কেবল ফ্ল্যাগটিকেই অ্যাটমিক করে, তার আশেপাশের নন-অ্যাটমিক লেখার ক্রম রক্ষা করে না। x86-এ লুকিয়ে থাকলেও ARM64-এ ক্র্যাশ করে!",
            "`relaxed` does not order surrounding writes. It may appear to work on x86 and fail catastrophically on ARM64!",
          ),
        },
      ],
      advancedDive: {
        heading: t("গভীরে: False Sharing, Lock Contention ও C11 `threads.h`", "Deep Dive: False Sharing & Lock Contention"),
        intro: t("কোর সংখ্যা বাড়লে অ্যালগরিদমের চেয়ে CPU ক্যাশ লাইন বেশি পারফরম্যান্স নির্ধারণ করে।", "At high core counts, cache lines dictate performance more than instructions."),
        blocks: [
          {
            title: t("False Sharing (৬৪-বাইট ক্যাশ লাইন)", "False Sharing Across 64-Byte Cache Lines"),
            body: t(
              "দুটি আলাদা থ্রেড যদি পাশাপাশি থাকা দুটি `atomic_int` কাউন্টার বাড়ায় যা একই ৬৪-বাইট ক্যাশ লাইনে আছে, CPU কোরগুলো ক্রমাগত লাইনটি পিং-পং করে গতি ১০× কমিয়ে দেয়! সমাধান: C11 `_Alignas(64)` প্যাডিং।",
              "If two cores increment distinct `atomic_int` counters sitting in the same 64-byte cache line, cache coherency ping-pongs and slows code by 10×! Fix with `_Alignas(64)`.",
            ),
            lang: "c",
            code: `struct PaddedCounter {
    _Alignas(64) atomic_long value;
};`,
          },
          {
            title: t("`pthread_cond_signal` বনাম `broadcast`", "`pthread_cond_signal` vs `pthread_cond_broadcast`"),
            body: t(
              "একটি আইটেম যোগ করলে একটি থ্রেড জাগাতে `signal` দাও; শাটডাউন বা একাধিক থ্রেডের শর্ত বদলালে `broadcast`।",
              "Use `signal` when one waiter can handle the change; use `broadcast` for shutdowns or shared-state transitions.",
            ),
          },
          {
            title: t("C11 `<threads.h>` বনাম POSIX `<pthread.h>` (Beej Ch. 39–40, পৃ. ২৭৬–৩০৯)", "C11 `<threads.h>` vs POSIX `<pthread.h>` (Beej Ch. 39–40, pp. 276–309)"),
            body: t(
              "C11-এ `<threads.h>` (`thrd_t`, `mtx_t`, `cnd_t`, `tss_t`, `call_once`) POSIX threads থেকে অনুপ্রাণিত, তবে এটি **ঐচ্ছিক** ফিচার—ব্যবহারের আগে `__STDC_NO_THREADS__` এবং `<stdatomic.h>`-এর আগে `__STDC_NO_ATOMICS__` চেক করো (আর প্রয়োজনে `-pthread`/`-latomic` লিংক করো)। প্রোডাকশন Unix/Linux সার্ভারে `<pthread.h>` এখনো মানক (rwlock, barriers, thread naming, CPU affinity দেয়), আর সিগন্যাল হ্যান্ডলারের সাথে একই থ্রেডে রিঅর্ডারিং আটকাতে C11-এর `atomic_signal_fence()` (Beej Ch. 40.14, পৃ. ৩০৯) দারুণ কার্যকর।",
              "C11's `<threads.h>` (`thrd_t`, `mtx_t`, `cnd_t`, `tss_t`, `call_once`) closely mirrors POSIX threads, yet both threading and atomics are **optional**: guard them with `#ifdef __STDC_NO_THREADS__` (Ch. 39, p. 276) and `#ifdef __STDC_NO_ATOMICS__` (Ch. 40.1, p. 295), linking `-pthread` or `-latomic` where needed. `<pthread.h>` remains standard on POSIX (rwlocks, barriers, naming, affinity), and `atomic_signal_fence()` (Ch. 40.14, p. 309) prevents compiler reordering between a thread and its signal handler without emitting hardware fences.",
            ),
          },
        ],
        checklist: [
          t("প্রতিটি `pthread_cond_wait` একটি `while (!predicate)` লুপের ভেতরে আছে।", "Every `pthread_cond_wait` sits inside a `while (!predicate)` loop."),
          t("একাধিক মিউটেক্সে সর্বত্র একই গ্লোবাল লক অর্ডার মানা হয়েছে।", "A single global lock order is enforced everywhere."),
          t("মাল্টিথ্রেডে `volatile`-এর বদলে `mutex` বা C11 `_Atomic` ব্যবহার করেছি।", "I used `mutex` or C11 `_Atomic` instead of `volatile`."),
          t("`release`/`acquire` জোড়া মিলিয়েছি ও `-pthread` দিয়ে বিল্ড করেছি।", "Every `release` pairs with an `acquire` and code builds with `-pthread`."),
        ],
      },
      practicePrompt: {
        title: t("অনুশীলনী: থ্রেড-সেফ Bounded Ring Queue", "Exercise: Thread-Safe Bounded Queue"),
        prompt: t(
          "একটি `pthread_mutex_t` ও দুটি `pthread_cond_t` (`not_full`, `not_empty`) দিয়ে `q_push`/`q_pop` লেখো যা পূর্ণ বা খালি অবস্থায় `while` লুপে অপেক্ষা করে।",
          "Write `q_push` and `q_pop` using one `pthread_mutex_t` and two condvars (`not_full`, `not_empty`) with `while` loops for full/empty checks.",
        ),
        hint: t("`q_push` শেষে `not_empty` সিগন্যাল করো; `q_pop` শেষে `not_full`।", "Signal `not_empty` after pushing and `not_full` after popping."),
        lang: "c",
        sampleSolution: `void q_push(Queue *q, int v) {
    pthread_mutex_lock(&q->mu);
    while (q->count == Q_CAP) pthread_cond_wait(&q->not_full, &q->mu);
    q->buf[q->tail] = v;
    q->tail = (q->tail + 1) % Q_CAP;
    q->count++;
    pthread_cond_signal(&q->not_empty);
    pthread_mutex_unlock(&q->mu);
}

int q_pop(Queue *q) {
    pthread_mutex_lock(&q->mu);
    while (q->count == 0) pthread_cond_wait(&q->not_empty, &q->mu);
    int v = q->buf[q->head];
    q->head = (q->head + 1) % Q_CAP;
    q->count--;
    pthread_cond_signal(&q->not_full);
    pthread_mutex_unlock(&q->mu);
    return v;
}`,
      },
      nextBridge: {
        text: t(
          "এখন তোমার কাছে পূর্ণ POSIX সিস্টেম ও কনকারেন্সি অস্ত্রভাণ্ডার আছে। এবার Tier 4-এ Sanitizer (`ASan`, `UBSan`, `TSan`) ও Valgrind দিয়ে এসব বাগ স্বয়ংক্রিয়ভাবে খুঁজে বের করো!",
          "You now command the core POSIX systems and concurrency toolkit. Next in Tier 4: catching memory bugs, UB and data races automatically with Sanitizers and Valgrind!",
        ),
        nextSlug: "c-sanitizers-valgrind",
        nextTitle: t("Sanitizers (`ASan`/`TSan`) ও Valgrind", "Sanitizers (`ASan`/`TSan`) & Valgrind"),
      },
    },
  },
];
