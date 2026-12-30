import type { ExerciseItem } from "@/types/content";

/**
 * 18 tricky C & POSIX interview and real-world memory/systems debugging
 * triage exercises (6 Apprentice, 6 Practitioner, 6 Expert).
 */
export const C_EXERCISES: ExerciseItem[] = [
  // ===== APPRENTICE (6) =====
  {
    id: "ex-c-sizeof-decay-1",
    trackId: 1,
    lessonSlug: "c-functions-scope-arrays",
    tier: "Apprentice",
    category: "C & POSIX",
    title: { bn: "`sizeof(arr)` ফাংশনের ভেতর ৮ বাইট কেন?", en: "Why Does `sizeof(arr)` Return 8 Inside a Function?" },
    scenario: {
      bn: "নিচের ফাংশনে `arr` কি ১০টি `int` ধরে রাখলেও `len` ভুল করে `2` হচ্ছে কেন?",
      en: "Why does `n` evaluate to `2` on 64-bit Linux instead of `10`?",
    },
    codeLang: "c",
    codeSnippet: `void print_sum(int arr[10]) {
    size_t n = sizeof(arr) / sizeof(arr[0]); // 8 / 4 = 2!
}`,
    options: [
      { bn: "ফাংশন প্যারামিটারে `int arr[10]` ডি-কে (decay) হয়ে `int *arr` হয়ে যায় — তাই আলাদা `size_t len` পাস করতে হয়", en: "Array parameters decay to `int *` — always pass `size_t len` explicitly" },
      { bn: "C অ্যারে কেবল ২টি এলিমেন্ট রাখে", en: "C arrays only pass 2 elements" },
      { bn: "`sizeof` সবসময় `8` রিটার্ন করে", en: "`sizeof` always returns 8" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "প্যারামিটারে `[10]` কম্পাইলার ইগনোর করে `int *` হিসেবে নেয়। সঠিক সিগনেচার: `void print_sum(const int *arr, size_t len)`।",
      en: "Parameter syntax `int arr[10]` is strictly identical to `int *arr`; pass length explicitly.",
    },
    xp: 25,
  },
  {
    id: "ex-c-dangling-stack-2",
    trackId: 1,
    lessonSlug: "c-functions-scope-arrays",
    tier: "Apprentice",
    category: "C & POSIX",
    title: { bn: "লোকাল স্ট্যাক বাফার রিটার্ন ক্র্যাশ", en: "Spot the Dangling Stack Pointer" },
    scenario: {
      bn: "একটি হেল্পার `char buf[32]; return buf;` লিখলে কখনো ঠিক দেখায়, কখনো গার্বেজ প্রিন্ট করে কেন?",
      en: "Returning `char buf[32]` declared inside a function works once in debug mode, then prints garbage or crashes. Why?",
    },
    options: [
      { bn: "ফাংশন রিটার্ন করলেই তার স্ট্যাক ফ্রেম নষ্ট হয়ে যায় (**use-after-return UB**) — কলারের বাফার পাস করো বা `malloc` রিটার্ন করো", en: "The stack frame is reclaimed on return (`use-after-return` UB) — accept caller buffer + size or heap-allocate" },
      { bn: "`char[32]` বেশি ছোট", en: "32 bytes is too small for C strings" },
      { bn: "`printf` স্ট্যাক মুছে দেয়", en: "`printf` erases local arrays" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "পরের ফাংশন কল ওই স্ট্যাক মেমোরি ওভাররাইট করে দেয়। ASan (`-fsanitize=address`) দিয়ে সাথে সাথেই ধরা পড়ে!",
      en: "Subsequent calls overwrite the reclaimed stack frame; pass an output buffer `(char *out, size_t cap)` instead.",
    },
    xp: 25,
  },
  {
    id: "ex-c-fgetc-eof-3",
    trackId: 1,
    lessonSlug: "c-file-io-cli-args",
    tier: "Apprentice",
    category: "C & POSIX",
    title: { bn: "বাইনারি ফাইল মাঝপথেই EOF হয়ে গেল!", en: "Binary File Stops Early at Byte `0xFF`" },
    scenario: {
      bn: "`char c; while ((c = fgetc(fp)) != EOF)` লিখলে একটি PNG/বাইনারি ফাইল `0xFF` বাইটে এসেই থেমে যায় কেন?",
      en: "Why does `char c; while ((c = fgetc(fp)) != EOF)` stop early on a file containing byte `0xFF`?",
    },
    options: [
      { bn: "`fgetc` সবসময় `int` রিটার্ন করে (০–২৫৫ অথবা `EOF = -1`); `char` রাখলে `0xFF` sign-extend হয়ে `-1` (`EOF`) হয়ে যায়!", en: "`fgetc` returns `int` (0..255 or `EOF = -1`); storing it in signed `char` conflates byte `0xFF` with `EOF`!" },
      { bn: "PNG ফাইলে টেক্সট থাকে না", en: "PNG files cannot be read with `fgetc`" },
      { bn: "`while` লুপ ২৫৫ বারের বেশি চলে না", en: "`while` stops at 255 iterations" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "সর্বদা `int c;` ব্যবহার করো এবং বাইনারি ফাইলে `fopen(path, \"rb\")` দাও।",
      en: "Always declare `int c;` when storing `fgetc`/`getchar` return values.",
    },
    xp: 25,
  },
  {
    id: "ex-c-realloc-leak-4",
    trackId: 1,
    lessonSlug: "stack-vs-heap",
    tier: "Apprentice",
    category: "C & POSIX",
    title: { bn: "`p = realloc(p, big)` মেমোরি লিক", en: "Catch the Classic `realloc` Memory Leak" },
    scenario: {
      bn: "নিচের কোডে `realloc` ফেইল করে `NULL` দিলে কী হয়?",
      en: "When `realloc` fails and returns `NULL` in this snippet, what happens to the original memory block?",
    },
    codeLang: "c",
    codeSnippet: `p = realloc(p, new_size);
if (!p) return -ENOMEM;`,
    options: [
      { bn: "পুরোনো `p`-এর ঠিকানা ওভাররাইট হয়ে `NULL` হয়ে যাওয়ায় অরিজিনাল ব্লকটি চিরতরে লিক হয়ে যায়! আগে `tmp` পয়েন্টারে রাখো", en: "`p` gets overwritten with `NULL`, permanently leaking the original block — assign to `void *tmp` first!" },
      { bn: "`realloc` ব্যর্থ হলে অটোমেটিক `free(p)` করে", en: "`realloc` frees `p` automatically on failure" },
      { bn: "কোনো লিক হয় না", en: "No memory is leaked" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "সঠিক প্যাটার্ন: `void *tmp = realloc(p, sz); if (!tmp) return -ENOMEM; p = tmp;`।",
      en: "Always hold `realloc`'s return value in a temporary pointer so `p` remains intact on failure.",
    },
    xp: 30,
  },
  {
    id: "ex-c-sign-compare-5",
    trackId: 1,
    lessonSlug: "c-variables-types-conversions",
    tier: "Apprentice",
    category: "C & POSIX",
    title: { bn: "`-1 < 1u` কেন `false`?!", en: "Why Is `-1 < 1u` False in C?" },
    scenario: {
      bn: "`int a = -1; unsigned int b = 1; if (a < b) puts(\"less\");` — এটি কিছু প্রিন্ট করে না কেন?",
      en: "Why does `int a = -1; unsigned int b = 1; a < b` evaluate to `false`?",
    },
    options: [
      { bn: "Usual arithmetic conversions-এ `a` unsigned-এ রূপান্তরিত হয়ে `UINT_MAX` (`4294967295`) হয়ে যায়!", en: "`a` converts to `unsigned int`, wrapping `-1` to `UINT_MAX` (`4294967295`), which is greater than `1u`!" },
      { bn: "C-তে নেগেটিভ সংখ্যা সাপোর্ট করে না", en: "C lacks negative numbers" },
      { bn: "`b` মাইনাস ১ হয়ে যায়", en: "`b` becomes negative" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`-Wsign-compare` চালু রাখো এবং signed/unsigned তুলনার আগে স্পষ্ট রেঞ্জ চেক (`a < 0`) করো।",
      en: "Enable `-Wsign-compare` and never mix signed and unsigned operands carelessly.",
    },
    xp: 25,
  },
  {
    id: "ex-c-fork-stdio-6",
    trackId: 2,
    lessonSlug: "apue-stdio-buffering-internals",
    tier: "Apprentice",
    category: "C & POSIX",
    title: { bn: "ফাইলে `startstart` দুবার প্রিন্ট কেন?", en: "Why Did `fork()` Print `startstart` Twice?" },
    scenario: {
      bn: "`printf(\"start\"); fork(); return 0;` টার্মিনালে নয় বরং `> out.txt` ফাইলে চালালে **`startstart`** লেখা হয় কেন?",
      en: "Redirected to `out.txt`, why does `printf(\"start\"); fork(); return 0;` emit `startstart`?",
    },
    options: [
      { bn: "ফাইলে `stdout` block-buffered থাকে — `fork()` ইউজার-স্পেস বাফারটি চাইল্ডেও কপি করে, তাই উভয়েই এক্সিটে ফ্লাশ করে! (`fflush(NULL)` before `fork()`)", en: "Block-buffered `stdout` is cloned across `fork()`, so both processes flush it on exit — call `fflush(NULL)` before `fork()`!" },
      { bn: "`fork()` `main()` শুরু থেকে আবার চালায়", en: "`fork()` restarts `main()` from line 1" },
      { bn: "Linux ফাইল দুবার কপি করে", en: "Linux duplicates file writes automatically" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`fork()`-এর আগে সর্বদা `fflush(NULL);` কল করো এবং `exec` ফেইলে চাইল্ডে `exit()` নয়, `_exit()` ব্যবহার করো।",
      en: "Flush stdio buffers before `fork()` and call `_exit()` inside failed child paths.",
    },
    xp: 30,
  },

  // ===== PRACTITIONER (6) =====
  {
    id: "ex-c-signed-ovf-7",
    trackId: 1,
    lessonSlug: "c23-modern-features-safety",
    tier: "Practitioner",
    category: "C & POSIX",
    mysteryHint: {
      bn: "`-O0`-এ ওভারফ্লো চেক কাজ করে, কিন্তু `-O2` দিয়ে প্রোডাকশন বিল্ড করলেই চেকটি অদৃশ্য হয়ে যায়!",
      en: "The overflow check works in `-O0` debug builds, then vanishes silently in `-O2`!",
    },
    title: { bn: "`-O2` কম্পাইলার ওভারফ্লো চেক মুছে ফেলল!", en: "Compiler Deleted My Overflow Check at `-O2`" },
    scenario: {
      bn: "`if (a + 1 < a)` (signed `int a`) `-O2`-তে কাজ করছে না কেন এবং C23 ফিক্স কী?",
      en: "Why does GCC `-O2` fold `if (a + 1 < a)` to `false`, and what C23 API fixes it?",
    },
    options: [
      { bn: "Signed overflow হলো UB — কম্পাইলার ধরে নেয় এটি কখনো ঘটে না! C23 `<stdckdint.h>`-এর `ckd_add(&tmp, a, 1)` ব্যবহার করো", en: "Signed overflow is UB so the optimizer deletes the check — use C23 `ckd_add(&tmp, a, 1)` from `<stdckdint.h>`!" },
      { bn: "`-O2`-এ `if` স্টেটমেন্ট বন্ধ থাকে", en: "`-O2` disables `if` checks" },
      { bn: "`short` ব্যবহার করলেই UB যায়", en: "Switching to `short` removes UB" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`ckd_add`/`ckd_mul` কোনো UB ছাড়াই CPU overflow flag চেক করে নির্ভরযোগ্য `bool` দেয়।",
      en: "Guard arithmetic with C23 `<stdckdint.h>` or POSIX.1-2024 `reallocarray`.",
    },
    xp: 40,
  },
  {
    id: "ex-c-toctou-8",
    trackId: 2,
    lessonSlug: "apue-files-dirs-stat-permissions",
    tier: "Practitioner",
    category: "C & POSIX",
    mysteryHint: {
      bn: "একটি privileged CLI টুল `access()` পাস করার পরও `/etc/shadow` লিক করে দিচ্ছে!",
      en: "A privileged tool checks permissions with `access()`, yet attackers still open `/etc/shadow`!",
    },
    title: { bn: "`access()` + `open()` TOCTOU সিমলিংক অ্যাটাক", en: "Stop the `access()` → `open()` TOCTOU Race" },
    scenario: {
      bn: "ক্লাসিক Time-Of-Check to Time-Of-Use বাগটি কীভাবে সম্পূর্ণ বন্ধ করবে?",
      en: "How do you eliminate the symlink-swap race between `access()` and `open()`?",
    },
    options: [
      { bn: "`access()` বাদ দিয়ে সরাসরি `openat(dirfd, name, O_RDONLY | O_NOFOLLOW | O_CLOEXEC)` ব্যবহার করো (এবং `euid` ড্রপ করে কাজ করো)", en: "Drop `access()` and open directly via `openat(dirfd, name, O_RDONLY | O_NOFOLLOW | O_CLOEXEC)`" },
      { bn: "`access()` দুইবার কল করো", en: "Call `access()` twice in a row" },
      { bn: "`sleep(1)` বসাও মাঝখানে", en: "Insert `sleep(1)` between calls" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "পারমিশন চেক ও ফাইল ওপেনকে একটি অ্যাটমিক `openat(..., O_NOFOLLOW)` কলে মেলাও।",
      en: "Combine authorization and open into one atomic `openat` syscall.",
    },
    xp: 45,
  },
  {
    id: "ex-c-cloexec-race-9",
    trackId: 2,
    lessonSlug: "posix-2024-modern-apis-safety",
    tier: "Practitioner",
    category: "C & POSIX",
    mysteryHint: {
      bn: "`pipe()`-এর পরের লাইনেই `fcntl(FD_CLOEXEC)` আছে — তবুও চাইল্ড প্রসেস প্যারেন্টের পাইপ ধরে রেখেছে!",
      en: "Despite calling `fcntl(FD_CLOEXEC)` right after `pipe()`, child helpers still inherit the pipe!",
    },
    title: { bn: "মাল্টি-থ্রেডেড `pipe()` + `fcntl()` FD লিক রেস", en: "Fix the Multithreaded `pipe()` → `fcntl()` FD Leak" },
    scenario: {
      bn: "এই রেস উইন্ডোটি স্থায়ীভাবে বন্ধ করার POSIX.1-2024 API কোনটি?",
      en: "Which POSIX.1-2024 call atomically seals new pipes against `fork()`/`exec()` leaks?",
    },
    options: [
      { bn: "`pipe2(fds, O_CLOEXEC)` (সকেটে `SOCK_CLOEXEC`, ডুপ্লিকেটে `dup3`)", en: "`pipe2(fds, O_CLOEXEC)` (and `SOCK_CLOEXEC` / `dup3` / `O_CLOEXEC`)" },
      { bn: "`fcntl` দুবার কল করা", en: "Calling `fcntl` twice" },
      { bn: "`close()` ছাড়াই `exec()` করা", en: "Calling `exec()` directly" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`pipe2` কার্নেলের ভেতরেই অ্যাটমিকভাবে `O_CLOEXEC` বসিয়ে দেয় — দুটি syscall-এর মধ্যবর্তী রেস থাকে না।",
      en: "Atomic descriptor creation closes the concurrent `fork()+exec()` leak window.",
    },
    xp: 40,
  },
  {
    id: "ex-c-partial-write-10",
    trackId: 2,
    lessonSlug: "posix-2024-modern-apis-safety",
    tier: "Practitioner",
    category: "C & POSIX",
    title: { bn: "`write(fd, buf, 100000)` ডেটা কেটে ফেলল!", en: "Silent Tail Loss on `write()`" },
    scenario: {
      bn: "একটি পাইপে ১০০ KB পাঠানোর পর রিসিভার শুধু ৬৪ KB পেল, অথচ `write()` কোনো এরর (`-1`) দেয়নি! কেন?",
      en: "`write(fd, buf, 100000)` succeeded without returning `-1`, yet the peer received only 65,536 bytes. Why?",
    },
    options: [
      { bn: "পাইপ/সকেটে partial write স্বাভাবিক — লুপে `sent += w` ও `EINTR` রিট্রাই (`write_all`) না লিখলে বাকি অংশ হারায়!", en: "Short writes are legal on pipes/sockets — wrap `write()` in a `write_all` loop advancing offset and retrying `EINTR`!" },
      { bn: "পাইপ কেবল ৬৪ KB রাখতে পারে, বাকিটা ড্রপ করে", en: "Pipes permanently discard data past 64 KB" },
      { bn: "RAM শেষ হয়ে গেছে", en: "System ran out of RAM" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`write()` কত বাইট *সত্যিই* লিখেছে সেটি রিটার্ন করে — পুরো বাফার না যাওয়া পর্যন্ত লুপ চালাও।",
      en: "Always loop until all bytes are written or a non-`EINTR` error occurs.",
    },
    xp: 40,
  },
  {
    id: "ex-c-sigpipe-11",
    trackId: 3,
    lessonSlug: "c-sockets-epoll-server",
    tier: "Practitioner",
    category: "C & POSIX",
    title: { bn: "১টি ব্রাউজার ট্যাব বন্ধ হতেই পুরো সার্ভার মরে গেল!", en: "One Dropped Client Killed the Entire Server" },
    scenario: {
      bn: "কোনো segfault লগ ছাড়াই ক্লায়েন্ট কানেকশন কেটে দিলে C TCP সার্ভার হঠাৎ এক্সিট ১৩ (`128 + 13 = 141`) দিয়ে বন্ধ হচ্ছে কেন?",
      en: "Your C TCP daemon exits with status `141` (`SIGPIPE`) whenever a client disconnects mid-response. Fix?",
    },
    options: [
      { bn: "`send(..., MSG_NOSIGNAL)` অথবা স্টার্টআপে `signal(SIGPIPE, SIG_IGN)` দাও যাতে `EPIPE` সাধারণ এরর হিসেবে ফেরে", en: "Pass `MSG_NOSIGNAL` to `send()` (or ignore `SIGPIPE`) so dropped peers return `EPIPE` cleanly" },
      { bn: "সব সকেট `O_RDONLY` করো", en: "Open sockets read-only" },
      { bn: "সকেট বাফার ১০০ MB করো", en: "Increase socket buffer to 100 MB" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "ডিফল্ট `SIGPIPE` অ্যাকশন পুরো প্রসেস কিল করে দেয়! সব নেটওয়ার্ক সার্ভারে এটি হ্যান্ডেল করা বাধ্যতামূলক।",
      en: "Never let default `SIGPIPE` terminate a server on routine peer resets.",
    },
    xp: 40,
  },
  {
    id: "ex-c-volatile-atomic-12",
    trackId: 2,
    lessonSlug: "c-qualifiers-const-restrict-atomic",
    tier: "Practitioner",
    category: "C & POSIX",
    title: { bn: "`volatile int counter++` ডেটা রেস!", en: "Why `volatile` Does Not Protect a Shared Counter" },
    scenario: {
      bn: "৪টি pthread মিলে `volatile int counter = 0;` ইনক্রিমেন্ট করে ভুল ফলাফল দিচ্ছে ও TSan ওয়ার্নিং মারছে কেন?",
      en: "Four pthreads increment a `volatile int counter` and still lose updates under TSan. Why?",
    },
    options: [
      { bn: "`volatile` কেবল কম্পাইলার রিড/রাইট রি-অর্ডারিং কমায় (MMIO/signal), atomicity দেয় না! C11/C23 `_Atomic int` + `atomic_fetch_add` বা `pthread_mutex_t` দাও", en: "`volatile` is for MMIO/signals, NOT threads — use `_Atomic int` (`atomic_fetch_add`) or a mutex!" },
      { bn: "`volatile` কেবল `long`-এ কাজ করে", en: "`volatile` only locks `long` values" },
      { bn: "TSan-এর বাগ", en: "False positive from TSan" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`counter++` একটি ৩-ধাপের read-modify-write; থ্রেডের মাঝে হুবহু অ্যাটমিকতা দিতে `_Atomic` বা লক লাগে।",
      en: "`volatile` never provides atomicity or cross-CPU happens-before ordering.",
    },
    xp: 45,
  },

  // ===== EXPERT (6) =====
  {
    id: "ex-c-epollet-13",
    trackId: 3,
    lessonSlug: "c-posix-debugging-warroom",
    tier: "Expert",
    category: "C & POSIX",
    mysteryHint: {
      bn: "ক্লায়েন্ট ৪ KB পাঠিয়েছে, কিন্তু সার্ভার প্রথম ১ KB ইকো দিয়েই বাকি ৩ KB-তে অনন্তকাল ঝুলে গেছে!",
      en: "Client sent 4 KB; server echoed 1 KB and hung forever with zero errors!",
    },
    title: { bn: "`epoll` Edge-Triggered (`EPOLLET`) স্টার্ভেশন", en: "Triage an `EPOLLET` Edge-Triggered Hang" },
    scenario: {
      bn: "সার্ভার `EPOLLET` ব্যবহার করে। কেন বাকি ৩ KB কখনোই প্রসেস হচ্ছে না ও ফিক্স কী?",
      en: "Why did the remaining 3 KB never wake `epoll_wait()` under `EPOLLET`, and what fixes it?",
    },
    options: [
      { bn: "`EPOLLET` শুধু নতুন arrival-এ ১ বার নোটিফাই করে — `O_NONBLOCK` সকেটে `read()` ও `accept()` লুপে `EAGAIN` না আসা পর্যন্ত ড্রেন করতে হবে!", en: "`EPOLLET` notifies once per edge — drain `read()`/`accept()` in a loop until `EAGAIN`/`EWOULDBLOCK`!" },
      { bn: "`epoll_wait` বাফার সাইজ বাড়াতে হবে", en: "Double `maxevents` in `epoll_wait`" },
      { bn: "`read()` ব্লকিং মোডে নিতে হবে", en: "Remove `O_NONBLOCK`" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "একটি সিঙ্গেল `read()` করলে বাফারে থাকা বাকি ডেটার জন্য নতুন এজ আসে না — সবসময় `EAGAIN` পর্যন্ত লুপ করো।",
      en: "Partial reads leave bytes stranded under `EPOLLET` unless drained completely.",
    },
    xp: 55,
  },
  {
    id: "ex-c-sigsafe-14",
    trackId: 2,
    lessonSlug: "c-posix-debugging-warroom",
    tier: "Expert",
    category: "C & POSIX",
    mysteryHint: {
      bn: "চাইল্ড প্রসেস বেরোনোর পর পরই প্যারেন্ট ডিম্যান ০% CPU-তে স্থায়ীভাবে হ্যাং করে — gdb ব্যাকট্রেস দেখাচ্ছে `__lll_lock_wait`!",
      en: "Daemon freezes at 0% CPU right after a child exits; `gdb` shows `__lll_lock_wait` inside `SIGCHLD`!",
    },
    title: { bn: "সিগন্যাল হ্যান্ডলার Self-Deadlock (`signal-safety(7)`)", en: "Diagnose a `SIGCHLD` Self-Deadlock" },
    scenario: {
      bn: "`SIGCHLD` হ্যান্ডলারে `printf()` বা `malloc()` কল করায় এই ডেডলক হয়েছে। প্রোডাকশন ফিক্স কী?",
      en: "Calling `printf()`/`malloc()` inside `SIGCHLD` deadlocked the process. How do you fix it cleanly?",
    },
    options: [
      { bn: "হ্যান্ডলারে কেবল `volatile sig_atomic_t g_reap = 1;` সেট করো (বা `self-pipe`-এ ১ বাইট `write()` করো) — মূল লুপে লগ/রিপ করো", en: "Only set `volatile sig_atomic_t` (or write 1 byte to a `self-pipe`) in the handler; reap & log in the main loop!" },
      { bn: "`printf`-এর আগে `malloc` কল করো", en: "Call `malloc` before `printf`" },
      { bn: "`fflush(stdout)` বসাও হ্যান্ডলারে", en: "Add `fflush(stdout)` inside the handler" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`man 7 signal-safety` অনুযায়ী `printf`/`malloc`/`free`/`syslog` সবই async-signal-unsafe!",
      en: "Never touch locks, stdio, or heap inside asynchronous signal handlers.",
    },
    xp: 55,
  },
  {
    id: "ex-c-strict-alias-15",
    trackId: 1,
    lessonSlug: "c-strict-aliasing-alignment",
    tier: "Expert",
    category: "C & POSIX",
    title: { bn: "Strict Aliasing `-O2` ভুল ফলাফল!", en: "Why `*(uint32_t*)&f` Miscompiles at `-O2`" },
    scenario: {
      bn: "`uint32_t read_bits(float *f, uint32_t *u)` ফাংশনে `*u = 0; *f = 1.0f; return *u;` `-O2`-তে `0` রিটার্ন করে কেন ও UB-ফ্রি ফিক্স কী?",
      en: "Even when `f` and `u` point to the same address, `-O2` returns `0`. Why, and what fixes it?",
    },
    options: [
      { bn: "Strict aliasing নিয়মে `float*` ও `uint32_t*` আলিয়াস করতে পারে না ধরে GCC রিটার্ন ফোল্ড করে — `memcpy(&bits, &f, sizeof bits)` ব্যবহার করো!", en: "Strict aliasing forbids incompatible pointer aliasing; use `memcpy(&bits, &f, sizeof bits)` (zero UB, 1 register move!)" },
      { bn: "CPU ফ্লোট রেজিস্টার মুছে দেয়", en: "CPU drops float writes" },
      { bn: "`void *` কাস্ট করলেই UB দূর হয়", en: "Casting via `void *` eliminates strict aliasing UB" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`memcpy` হলো স্ট্যান্ডার্ড C-তে একমাত্র নিরাপদ ও অপ্টিমাইজার-বান্ধব টাইপ-পানিং পদ্ধতি।",
      en: "Compilers recognize `memcpy` type-punning and emit zero extra overhead.",
    },
    xp: 55,
  },
  {
    id: "ex-c-fcntl-close-16",
    trackId: 2,
    lessonSlug: "apue-advanced-io-mux-locking",
    tier: "Expert",
    category: "C & POSIX",
    mysteryHint: {
      bn: "একটি লাইব্রেরি ফাংশন শুধু রিড করেই `close(temp_fd)` করল — আর সাথে সাথেই মূল প্রসেসের ডেটাবেস ফাইল লক উড়ে গেল!",
      en: "A helper opened and closed the same DB file briefly, silently dropping the main process's write lock!",
    },
    title: { bn: "POSIX `fcntl` রেকর্ড লকের কুখ্যাত `close()` ট্র্যাপ", en: "Catch the POSIX `fcntl` Record-Lock Drop Bug" },
    scenario: {
      bn: "একই প্রসেসে একটি ফাইলের ওপর দুটো FD খোলা থাকাকালীন যেকোনো একটি `close()` করলে কী ঘটে ও লিনাক্স ফিক্স কী?",
      en: "Why does closing *any* FD for a file drop all POSIX `fcntl` locks on it, and what Linux API fixes it?",
    },
    options: [
      { bn: "POSIX রেকর্ড লক `(PID, inode)` জোড়ায় বাঁধা — তাই যেকোনো `close()` সব লক ছাড়ে! লিনাক্সে Open File Description lock (`F_OFD_SETLK`) ব্যবহার করো", en: "POSIX `fcntl` locks bind to `(PID, inode)` so closing *any* FD drops them — use Linux `F_OFD_SETLK` (per-open-file-description)!" },
      { bn: "ফাইল পারমিশন বদলে গেছে", en: "File permissions reset on close" },
      { bn: "`fsync()` না করায় লক হারিয়েছে", en: "Missing `fsync()` drops locks" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "APUE Ch. 14-এর সবচেয়ে কুখ্যাত ট্র্যাপ! `F_OFD_SETLK` লককে নির্দিষ্ট open file description-এ বেঁধে রাখে।",
      en: "Use `F_OFD_SETLK` (or `flock` where appropriate) when libraries may independently open the same file.",
    },
    xp: 60,
  },
  {
    id: "ex-c-cond-while-17",
    trackId: 2,
    lessonSlug: "c-pthreads-c11-atomics",
    tier: "Expert",
    category: "C & POSIX",
    title: { bn: "`pthread_cond_wait` + `if` মিসড প্রেডিকেট!", en: "Why `if (!ready) pthread_cond_wait(...)` Corrupts Queues" },
    scenario: {
      bn: "কনজ্যুমার থ্রেড জেগে উঠেই খালি কিউ থেকে `pop()` করে segfault দিচ্ছে কেন?",
      en: "A worker wakes from `pthread_cond_wait` and crashes popping an empty queue. Root cause?",
    },
    options: [
      { bn: "**Spurious wakeup** অথবা অন্য থ্রেড আগে আইটেম নিয়ে নেওয়া (stolen wakeup) — সর্বদা **`while (queue_empty)`** লুপ ব্যবহার করো!", en: "Spurious wakeups or another consumer stealing the item — always guard `pthread_cond_wait` with a **`while` loop**!" },
      { bn: "Mutex রিলিজ হয়নি", en: "Mutex wasn't unlocked" },
      { bn: "`pthread_cond_signal` ডেটা মুছে দেয়", en: "`cond_signal` empties the queue" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "POSIX explicitly permits spurious wakeups on `pthread_cond_wait` — জেগে উঠে সর্বদা প্রেডিকেট পুনরায় যাচাই করো।",
      en: "Always re-check the protected state predicate inside a `while` loop upon waking.",
    },
    xp: 55,
  },
  {
    id: "ex-c-mmap-sigbus-18",
    trackId: 2,
    lessonSlug: "c-ipc-pipes-mmap",
    tier: "Expert",
    category: "C & POSIX",
    mysteryHint: {
      bn: "একটি ভ্যালিড `mmap` পয়েন্টার পড়তেই `SIGSEGV` নয় বরং **`SIGBUS`** ক্র্যাশ হলো!",
      en: "Reading through a valid mapped pointer abruptly crashed with **`SIGBUS`** instead of `SIGSEGV`!",
    },
    title: { bn: "`mmap()`-এ `SIGBUS` বনাম `SIGSEGV` রহস্য", en: "Diagnose `SIGBUS` on an `mmap`-Backed File" },
    scenario: {
      bn: "একটি `mmap()` করা ফাইলের ভেতরে পড়ার সময় `SIGBUS` আসার সবচেয়ে সাধারণ কারণ কী?",
      en: "What causes `SIGBUS` when reading a valid address inside an `mmap`-backed region?",
    },
    options: [
      { bn: "ভার্চুয়াল ঠিকানাটি ম্যাপড আছে, কিন্তু অন্য প্রসেস ফাইলটিকে `ftruncate()` করে ছোট করে ফেলেছে (বা ডিস্ক ফুল হয়ে backing page নেই)!", en: "The virtual mapping exists, but the underlying file was truncated (`ftruncate`) or disk is full so no backing page exists!" },
      { bn: "পয়েন্টারটি `NULL`", en: "The pointer is `NULL`" },
      { bn: "CPU-তে L1 ক্যাশ শেষ", en: "CPU L1 cache overflowed" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`SIGSEGV` = আনম্যাপড ঠিকানা/পারমিশন এরর; `SIGBUS` = ম্যাপড ঠিকানা কিন্তু ফাইলের ব্যাকিং ব্লক নেই/ফাইল ছোট হয়ে গেছে!",
      en: "Never allow untrusted/external writers to shrink a file while readers `mmap` it.",
    },
    xp: 55,
  },
];
