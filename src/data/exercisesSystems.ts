import type { ExerciseItem } from "@/types/content";

export const SYSTEMS_EXERCISES: ExerciseItem[] = [
  // =========================================================================
  // Group 1: OS Processes & CPU (6 exercises, trackId: 2)
  // =========================================================================
  {
    id: "ex-sys-1",
    trackId: 2,
    lessonSlug: "ostep-os-intro-three-pieces",
    tier: "Apprentice",
    category: "OS Processes & CPU",
    title: {
      bn: "অপারেটিং সিস্টেমের তিনটি মূল স্তম্ভ",
      en: "The Three Easy Pieces of an OS",
    },
    scenario: {
      bn: "একটি আধুনিক অপারেটিং সিস্টেম একসাথে শত শত অ্যাপ চালায়, মাল্টি-থ্রেড ডেটা নিরাপদ রাখে এবং রিবুটের পরও ফাইল অক্ষত রাখে। OSTEP অনুযায়ী OS-এর তিনটি মূল স্তম্ভ কোনগুলো?",
      en: "A modern OS runs hundreds of apps simultaneously, coordinates multi-threaded state, and keeps files intact across reboots. According to OSTEP, what are the three core pillars?",
    },
    options: [
      { bn: "Compilation, Linking, এবং Loading", en: "Compilation, Linking, and Loading" },
      { bn: "Encryption, Compression, এবং Caching", en: "Encryption, Compression, and Caching" },
      { bn: "Virtualization, Concurrency, এবং Persistence", en: "Virtualization, Concurrency, and Persistence" },
      { bn: "Parsing, Scheduling, এবং Networking", en: "Parsing, Scheduling, and Networking" },
    ],
    correctIndex: 2,
    explanation: {
      bn: "OS হার্ডওয়্যারকে ভার্চুয়ালাইজ করে (CPU ও RAM), কনকারেন্সি নিয়ন্ত্রণ করে (threads/locks), এবং পার্সিস্টেন্স নিশ্চিত করে (ফাইল সিস্টেম ও ডিস্ক)।",
      en: "An OS rests on three pillars: Virtualization (CPU & memory), Concurrency (threads & synchronization), and Persistence (filesystems & durable storage).",
    },
    xp: 20,
  },
  {
    id: "ex-sys-2",
    trackId: 2,
    lessonSlug: "ostep-process-abstraction-states",
    tier: "Apprentice",
    category: "OS Processes & CPU",
    title: {
      bn: "ডিস্ক I/O-তে প্রসেস স্টেট ট্রানজিশন",
      en: "Process State Transition on Disk I/O",
    },
    scenario: {
      bn: "একটি `Running` প্রসেস `read()` সিস্টেম কল করে ডিস্ক থেকে ডেটা চাইল। ডিস্ক রেসপন্স আসতে কয়েক মিলিসেকেন্ড লাগবে—এই সময়ে OS প্রসেসটিকে কোন স্টেটে পাঠায়?",
      en: "A `Running` process invokes `read()` to fetch data from disk, which takes several milliseconds. Which state does the OS transition the process into?",
    },
    options: [
      { bn: "`Blocked` (Waiting) — যেন অন্য `Ready` প্রসেস CPU ব্যবহার করতে পারে", en: "`Blocked` (Waiting) — freeing the CPU for another `Ready` process" },
      { bn: "`Zombie` — যতক্ষণ না ডিস্ক রেসপন্স আসে", en: "`Zombie` — until the disk completes" },
      { bn: "`Running` — CPU বসে বসে ডিস্কের জন্য অপেক্ষা করবে", en: "`Running` — spinning on the CPU until the disk finishes" },
      { bn: "`Terminated` — I/O শেষ হলে নতুন প্রসেস বানাবে", en: "`Terminated` — respawned once I/O finishes" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "ধীরগতির I/O চলাকালীন প্রসেসকে `Blocked` স্টেটে রাখা হয় এবং অন্য `Ready` প্রসেসকে CPU দেওয়া হয়। I/O ইন্টারাপ্ট এলে OS এটিকে আবার `Ready` কিউতে তোলে।",
      en: "Moving the process to `Blocked` lets the scheduler overlap I/O with another `Ready` process; a hardware interrupt later moves it back to `Ready`.",
    },
    xp: 20,
  },
  {
    id: "ex-sys-3",
    trackId: 2,
    lessonSlug: "ostep-process-api-fork-exec-wait",
    tier: "Practitioner",
    category: "OS Processes & CPU",
    title: {
      bn: "`fork()` ও `execvp()` কল ফ্লো বিশ্লেষণ",
      en: "Trace `fork()` and `execvp()` Behavior",
    },
    scenario: {
      bn: "নিচের POSIX C কোডটি সফলভাবে `ls` প্রোগ্রাম চালালে চাইল্ড প্রসেসে `printf(\"DONE\\n\")` লাইনটি কি এক্সিকিউট হবে?",
      en: "In the POSIX C snippet below, if `execvp(\"ls\", args)` succeeds in the child process, will `printf(\"DONE\\n\")` execute in the child?",
    },
    codeLang: "c",
    codeSnippet: `pid_t pid = fork();
if (pid == 0) {
    char *args[] = { "ls", "-l", NULL };
    execvp(args[0], args);
    printf("DONE\\n");
}`,
    options: [
      { bn: "হ্যাঁ, `ls` শেষ হওয়ার পর `DONE` প্রিন্ট হবে", en: "Yes, `DONE` prints right after `ls` finishes" },
      { bn: "হ্যাঁ, `ls` চলার আগেই `DONE` প্রিন্ট হবে", en: "Yes, `DONE` prints before `ls` starts" },
      { bn: "শুধু প্যারেন্ট প্রসেসে `DONE` প্রিন্ট হবে", en: "Only the parent process prints `DONE`" },
      { bn: "না — সফল `execvp()` চাইল্ডের পুরো অ্যাড্রেস স্পেস বদলে দেয়, কখনো রিটার্ন করে না", en: "No — a successful `execvp()` replaces the child's address space and never returns" },
    ],
    correctIndex: 3,
    explanation: {
      bn: "`execvp()` নতুন প্রসেস বানায় না; বরং বর্তমান প্রসেসের কোড, ডেটা, স্ট্যাক ও হিপ নতুন প্রোগ্রাম (`ls`) দিয়ে ওভাররাইট করে। কেবল `execvp()` ব্যর্থ হলেই `-1` রিটার্ন হয়ে পরের লাইন চলে।",
      en: "`execvp()` overwrites the current process image with `ls`. It only returns (with `-1`) on error, so `DONE` never runs on success.",
    },
    xp: 35,
  },
  {
    id: "ex-sys-4",
    trackId: 2,
    lessonSlug: "ostep-process-api-fork-exec-wait",
    tier: "Practitioner",
    category: "OS Processes & CPU",
    mysteryHint: {
      bn: "একটি দীর্ঘসময় চলা C সার্ভার ১২ ঘণ্টা পর নতুন কানেকশন নিতে গিয়ে `fork: Resource temporarily unavailable` এরর দিচ্ছে! `ps aux`-এ হাজার হাজার `<defunct>` এন্ট্রি দেখা যাচ্ছে!",
      en: "A long-running C server starts failing with `fork: Resource temporarily unavailable` after 12 hours, and `ps aux` shows thousands of `<defunct>` entries!",
    },
    title: {
      bn: "জম্বি প্রসেস লিক ট্রায়াজ করো!",
      en: "Triage a Zombie Process Leak",
    },
    scenario: {
      bn: "প্রতিটি ক্লায়েন্টের জন্য সার্ভার `fork()` করে চাইল্ড বানায়, এবং চাইল্ড কাজ শেষে `exit(0)` কল করে। তবুও PID টেবিল ভরে যাচ্ছে কেন, এবং সঠিক ফিক্স কী?",
      en: "The server forks a child per client and each child calls `exit(0)`. Why is the PID table still exhausting, and how do you fix it?",
    },
    options: [
      { bn: "চাইল্ড `free()` কল করেনি; মেমোরি লিক থেকে PID শেষ হয়েছে", en: "Children forgot to call `free()`, exhausting the PID table" },
      { bn: "প্যারেন্ট `waitpid()` কল করে চাইল্ডের exit status রিাপ করেনি — `SIGCHLD` হ্যান্ডলারে `waitpid(-1, &st, WNOHANG)` লুপে চালাও", en: "Parent never reaped children via `waitpid()` — install a `SIGCHLD` handler looping `waitpid(-1, &st, WNOHANG)`" },
      { bn: "লিনাক্সে `fork()` সর্বোচ্চ ১০০ বার কল করা যায়", en: "Linux caps `fork()` at 100 calls per process" },
      { bn: "চাইল্ডের ভেতর `sleep(1)` বসালে জম্বি হবে না", en: "Adding `sleep(1)` in the child prevents zombies" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "চাইল্ড `exit()` করলেও কার্নেল তার PID ও exit status টেবিলে ধরে রাখে যতক্ষণ না প্যারেন্ট `wait()`/`waitpid()` দিয়ে তা সংগ্রহ করে। `SIGCHLD`-এ নন-ব্লকিং `waitpid(-1, ..., WNOHANG)` লুপই প্রোডাকশন সমাধান।",
      en: "Exited children remain in the process table as zombies until reaped by the parent. Reaping in a `while (waitpid(-1, NULL, WNOHANG) > 0)` loop inside a `SIGCHLD` handler fixes the leak.",
    },
    xp: 40,
  },
  {
    id: "ex-sys-5",
    trackId: 2,
    lessonSlug: "ostep-limited-direct-execution",
    tier: "Practitioner",
    category: "OS Processes & CPU",
    title: {
      bn: "Limited Direct Execution ও Trap Table",
      en: "Limited Direct Execution & Trap Table",
    },
    scenario: {
      bn: "ইউজার প্রোগ্রাম সরাসরি ডিস্ক বা কার্নেল মেমোরি অ্যাক্সেস করতে চাইলে CPU তা আটকায়। একটি ইউজার প্রসেস কীভাবে নিরাপদে কার্নেলের `write()` সার্ভিস আহ্বান করে?",
      en: "User programs cannot directly touch disk hardware or kernel memory. How does a user process safely invoke the kernel's `write()` service?",
    },
    options: [
      { bn: "একটি `trap`/`syscall` নির্দেশ চালিয়ে — যা হার্ডওয়্যারকে Kernel Mode-এ তোলে এবং বুট-টাইমে সেট করা Trap Table-এর হ্যান্ডলারে জাম্প করে", en: "By executing a `trap`/`syscall` instruction — raising privilege to Kernel Mode and jumping via the boot-initialized Trap Table" },
      { bn: "ইউজার কোড থেকে সরাসরি কার্নেল ফাংশনের মেমোরি অ্যাড্রেসে `call` করে", en: "By calling the kernel function's raw memory address directly from user space" },
      { bn: "কার্নেলের `CR3` রেজিস্টার নিজে পরিবর্তন করে", en: "By rewriting the CPU's `CR3` register in user space" },
      { bn: "সিস্টেম রিবুট করে কার্নেল মোডে ঢুকে", en: "By rebooting into kernel mode" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "Limited Direct Execution-এ ইউজার প্রোগ্রাম শুধু প্রিভিলেজড `trap`/`syscall` দিয়ে পূর্ব-নির্ধারিত Trap Table এন্ট্রিতে ঢুকতে পারে — ইচ্ছামতো কার্নেল অ্যাড্রেসে জাম্প করতে পারে না।",
      en: "In LDE, user code cannot jump to arbitrary kernel addresses; it issues a `trap`/`syscall` that enters only the OS-registered Trap Table handlers in Kernel Mode.",
    },
    xp: 35,
  },
  {
    id: "ex-sys-6",
    trackId: 2,
    lessonSlug: "ostep-limited-direct-execution",
    tier: "Expert",
    category: "OS Processes & CPU",
    mysteryHint: {
      bn: "একজন ডেভেলপার টেস্ট সার্ভারে ভুল করে `while (1) {}` (কোনো syscall ছাড়াই) চালিয়ে দিয়েছে, তবুও SSH রেসপন্স করছে এবং `kill -9` কাজ করছে!",
      en: "A developer accidentally deploys an infinite `while (1) {}` loop with zero syscalls, yet SSH still responds and `kill -9` works!",
    },
    title: {
      bn: "অসীম লুপের হাত থেকে OS কীভাবে CPU ফেরত নেয়?",
      en: "How Does the OS Reclaim the CPU from an Infinite Loop?",
    },
    scenario: {
      bn: "প্রসেসটি নিজে কখনো `yield()` বা কোনো system call করছে না। তবুও OS কীভাবে তার হাত থেকে CPU-র নিয়ন্ত্রণ ছিনিয়ে নেয়?",
      en: "The runaway process never calls `yield()` or any syscall. What mechanism lets the OS forcibly regain CPU control?",
    },
    options: [
      { bn: "কম্পাইলার প্রতি ১০০০ লুপে গোপনে `sleep()` বসিয়ে দেয়", en: "The compiler secretly injects `sleep()` every 1000 iterations" },
      { bn: "কার্নেল আলাদা একটি ব্যাকগ্রাউন্ড থ্রেড চালিয়ে প্রসেসটিকে মেরে ফেলে", en: "The kernel runs a user-space watchdog to kill loops" },
      { bn: "হার্ডওয়্যার **Timer Interrupt** — প্রতি কয়েক মিলিসেকেন্ডে CPU-কে প্রিএম্পট করে কার্নেল হ্যান্ডলার ও সিডিউলারে নিয়ন্ত্রণ ফেরত দেয়", en: "A hardware **Timer Interrupt** — periodically preempting the CPU into the kernel's interrupt handler and scheduler" },
      { bn: "RAM শেষ না হওয়া পর্যন্ত OS অপেক্ষা করে", en: "The OS waits until RAM fills up" },
    ],
    correctIndex: 2,
    explanation: {
      bn: "Cooperative scheduling-এ অসীম লুপ পুরো মেশিন হ্যাং করে দিত। আধুনিক OS বুট-টাইমে হার্ডওয়্যার Timer Interrupt সেট করে, যা প্রতি টাইম-স্লাইসে জোরপূর্বক কার্নেলকে নিয়ন্ত্রণ ফিরিয়ে দেয় (Preemptive Multitasking)।",
      en: "Hardware timer interrupts fire every few milliseconds regardless of what user code is doing, entering the kernel handler so the scheduler can context-switch away.",
    },
    xp: 50,
  },

  // =========================================================================
  // Group 2: OS Virtual Memory & Scheduling (8 exercises, trackId: 2)
  // =========================================================================
  {
    id: "ex-sys-7",
    trackId: 2,
    lessonSlug: "ostep-cpu-scheduling-basics",
    tier: "Apprentice",
    category: "OS Virtual Memory",
    title: {
      bn: "FIFO সিডিউলিংয়ে Convoy Effect",
      en: "The Convoy Effect in FIFO Scheduling",
    },
    scenario: {
      bn: "একই সময়ে ৩টি জব এল: Job A (১০০ সেকেন্ড), Job B (১ সেকেন্ড), Job C (১ সেকেন্ড)। FIFO সিডিউলারে A আগে চললে গড় Turnaround Time কত হয় এবং এই সমস্যাকে কী বলে?",
      en: "Jobs A (100s), B (1s), and C (1s) arrive together. If FIFO runs A first, what happens to average turnaround time and what is this phenomenon called?",
    },
    options: [
      { bn: "গড় Turnaround ~৩৪ সেকেন্ড — Thrashing", en: "Average turnaround ~34s — Thrashing" },
      { bn: "গড় Turnaround ~১০১ সেকেন্ড — **Convoy Effect** (দীর্ঘ জবের পেছনে ছোট জব আটকে থাকা)", en: "Average turnaround ~101s — **Convoy Effect** (short jobs stuck behind a heavyweight job)" },
      { bn: "গড় Turnaround ~১ সেকেন্ড — Priority Inversion", en: "Average turnaround ~1s — Priority Inversion" },
      { bn: "গড় Turnaround ~৫০ সেকেন্ড — Starvation", en: "Average turnaround ~50s — Starvation" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "A=100s, B=101s, C=102s → গড় (100+101+102)/3 = 101s! ছোট জবগুলো আগে চালালে (SJF) গড় হতো (1+2+102)/3 = 35s। বড় জবের পেছনে ছোট জব আটকে পড়াকেই Convoy Effect বলে।",
      en: "Completion times are 100, 101, 102 → average 101s vs 35s under SJF. Small jobs queued behind a long CPU-bound job is the classic Convoy Effect.",
    },
    xp: 25,
  },
  {
    id: "ex-sys-8",
    trackId: 2,
    lessonSlug: "ostep-cpu-scheduling-basics",
    tier: "Practitioner",
    category: "OS Virtual Memory",
    title: {
      bn: "Turnaround বনাম Response Time ট্রেডঅফ",
      en: "Turnaround Time vs Response Time Tradeoff",
    },
    scenario: {
      bn: "ইন্টারেক্টিভ সিস্টেমে ইউজার চায় টাইপ করার সাথে সাথেই রেসপন্স আসুক (লো Response Time), কিন্তু টাইম-কোয়ান্টাম খুব ছোট (যেমন ০.০১ms) করলে কী ক্ষতি হয়?",
      en: "Interactive systems favor Round-Robin for low response time, but what breaks if you shrink the time quantum too far (e.g., 0.01 ms)?",
    },
    options: [
      { bn: "Convoy Effect আরও বেড়ে যায়", en: "The Convoy Effect gets worse" },
      { bn: "CPU ক্লক স্পিড কমে যায়", en: "CPU clock frequency drops" },
      { bn: "ডিস্ক স্পেস দ্রুত ফুরিয়ে যায়", en: "Disk space fills up rapidly" },
      { bn: "**Context Switch Overhead** ও Cache/TLB দূষণ CPU-র বড় অংশ খেয়ে ফেলে", en: "**Context switch overhead** and cache/TLB cold-misses dominate CPU time" },
    ],
    correctIndex: 3,
    explanation: {
      bn: "প্রতিটি কনটেক্সট সুইচে রেজিস্টার সেভ/রিস্টোরের পাশাপাশি CPU Cache ও Branch Predictor ঠান্ডা হয়ে যায়। তাই টাইম-কোয়ান্টাম এমন হতে হয় যেন সুইচিং কস্ট অ্যামর্টাইজ হয়।",
      en: "Every context switch costs register save/restore plus cold L1/L2 caches and TLB state. The quantum must be long enough to amortize switching overhead.",
    },
    xp: 35,
  },
  {
    id: "ex-sys-9",
    trackId: 2,
    lessonSlug: "ostep-vm-segmentation-freespace",
    tier: "Practitioner",
    category: "OS Virtual Memory",
    mysteryHint: {
      bn: "একটি ১৬ KB অ্যাড্রেস স্পেসের হিপ সেগমেন্টে Base = `34 KB` এবং Bounds (Size) = `2 KB`। প্রোগ্রাম ভার্চুয়াল অফসেট `2500` বাইট পড়তে গিয়েই `SIGSEGV` ক্র্যাশ খেল!",
      en: "A heap segment has Base = `34 KB` and Bounds = `2 KB`. The program accesses virtual offset `2500` bytes and immediately crashes with `SIGSEGV`!",
    },
    title: {
      bn: "সেগমেন্টেশন বাউন্ডস ভায়োলেশন ডিবাগ করো",
      en: "Diagnose a Segmentation Bounds Fault",
    },
    scenario: {
      bn: "MMU ফিজিক্যাল ঠিকানা হিসাব করার সময় কেন এই অ্যাক্সেসটিকে অবৈধ ঘোষণা করে ট্র্যাপ তুলল?",
      en: "Why did the MMU raise a segmentation fault during address translation?",
    },
    options: [
      { bn: "অফসেট `2500` বাইট > Bounds `2048` বাইট (2 KB) — এটি সেগমেন্টের সীমা ছাড়িয়ে গেছে", en: "Offset `2500` bytes exceeds the segment Bounds of `2048` bytes (2 KB)" },
      { bn: "Base ঠিকানা জোড় সংখ্যা নয়", en: "The Base address is not aligned" },
      { bn: "হিপ সেগমেন্ট সবসময় ওপর থেকে নিচে বাড়ে", en: "The heap always grows downward" },
      { bn: "ভার্চুয়াল মেমোরি ৩২ KB-এর বেশি হতে পারে না", en: "Virtual memory cannot exceed 32 KB" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "হার্ডওয়্যার MMU প্রথমে যাচাই করে `offset < bounds`। এখানে `2500 >= 2048`, তাই ফিজিক্যাল RAM স্পর্শ করার আগেই হার্ডওয়্যার exception তুলে প্রসেসকে `SIGSEGV` দিয়ে থামিয়ে দেয়।",
      en: "The MMU checks `offset < bounds` before computing `base + offset`. Because `2500 >= 2048`, it traps to the OS, which delivers `SIGSEGV`.",
    },
    xp: 35,
  },
  {
    id: "ex-sys-10",
    trackId: 2,
    lessonSlug: "ostep-vm-segmentation-freespace",
    tier: "Practitioner",
    category: "OS Virtual Memory",
    title: {
      bn: "External Fragmentation ও Coalescing",
      en: "External Fragmentation & Free-List Coalescing",
    },
    scenario: {
      bn: "একটি হিপ অ্যালোকেটরে মোট ৪০ KB মেমোরি ফ্রি আছে (চারটি আলাদা ১০ KB চাঙ্কে), কিন্তু `malloc(16384)` (১৬ KB) `NULL` রিটার্ন করছে! কোন কৌশলটি ফ্রি করার সময় পাশাপাশি ফাঁকা ব্লক জোড়া লাগিয়ে এই সমস্যা কমায়?",
      en: "An allocator has 40 KB free across four separate 10 KB chunks, yet `malloc(16384)` fails! Which allocator technique merges adjacent free blocks on `free()` to mitigate this?",
    },
    options: [
      { bn: "Demand Paging", en: "Demand Paging" },
      { bn: "Copy-on-Write", en: "Copy-on-Write" },
      { bn: "**Coalescing** (পাশাপাশি ফ্রি চাঙ্কগুলো একত্রিত করে বড় চাঙ্ক বানানো)", en: "**Coalescing** (merging adjacent free chunks into larger contiguous blocks)" },
      { bn: "Swapping to SSD", en: "Swapping to SSD" },
    ],
    correctIndex: 2,
    explanation: {
      bn: "আলাদা আলাদা ছোট ফাঁকা জায়গা পড়ে থাকাকে External Fragmentation বলে। `free()` করার সময় পাশের ব্লকও ফ্রি থাকলে তা জোড়া লাগানোকে (Coalescing) বা Buddy Allocator ব্যবহার করে এটি কমানো হয়।",
      en: "Non-contiguous free holes cause external fragmentation. Coalescing adjacent free blocks during `free()` (often via boundary tags) restores larger contiguous spans.",
    },
    xp: 35,
  },
  {
    id: "ex-sys-11",
    trackId: 2,
    lessonSlug: "ostep-multilevel-page-tables",
    tier: "Expert",
    category: "OS Virtual Memory",
    title: {
      bn: "Multi-Level Page Table কেন বিশাল RAM বাঁচায়?",
      en: "Why Multi-Level Page Tables Save Massive RAM",
    },
    scenario: {
      bn: "একটি 32-bit অ্যাড্রেস স্পেসে (4 KB page, 4-byte PTE) লিনিয়ার পেজ টেবিল প্রতি প্রসেসে ৪ MB লাগে, এমনকি প্রসেসটি মাত্র ১৬ KB ব্যবহার করলেও! Multi-Level Page Table কীভাবে এটি কয়েক KB-তে নামিয়ে আনে?",
      en: "A flat linear page table for a 32-bit address space (4 KB pages, 4-byte PTEs) costs 4 MB per process even if the process uses only 16 KB. How does a multi-level page table shrink this?",
    },
    options: [
      { bn: "পেজ সাইজ ১ MB করে দিয়ে", en: "By increasing every page size to 1 MB" },
      { bn: "সব পেজ টেবিল ডিস্কে রেখে দিয়ে", en: "By keeping all page tables permanently on disk" },
      { bn: "PTE-গুলোকে gzip কম্প্রেস করে", en: "By gzip-compressing every PTE" },
      { bn: "অব্যবহৃত ভার্চুয়াল রিজিয়নের জন্য Page Directory Entry-কে invalid রেখে নিচের লিফ পেজ টেবিলগুলো অ্যালোকেটই না করে", en: "By marking unused Page Directory Entries invalid and never allocating leaf page tables for sparse regions" },
    ],
    correctIndex: 3,
    explanation: {
      bn: "Multi-level page table হলো একটি স্পার্স ট্রি: যে অ্যাড্রেস রেঞ্জ ব্যবহৃত হয়নি তার PDE invalid থাকে, ফলে হাজার হাজার খালি পেজ টেবিল RAM-এ বানাতেই হয় না। বিনিময়ে TLB miss হলে একাধিক মেমোরি ওয়াক লাগে।",
      en: "Multi-level page tables allocate leaf tables only for active regions of the address space. Unmapped ranges stay invalid in the Page Directory, trading slightly slower TLB misses for huge RAM savings.",
    },
    xp: 50,
  },
  {
    id: "ex-sys-12",
    trackId: 2,
    lessonSlug: "ostep-swapping-page-replacement",
    tier: "Practitioner",
    category: "OS Virtual Memory",
    mysteryHint: {
      bn: "ক্যাশ ফ্রেম ৩টি থেকে বাড়িয়ে ৪টি করার পর একটি FIFO পেজ-রিপ্লেসমেন্ট সিমুলেটরে পেজ ফল্ট কমার বদলে উল্টো বেড়ে গেল!",
      en: "Increasing physical frames from 3 to 4 in a FIFO page-replacement simulator paradoxically caused MORE page faults!",
    },
    title: {
      bn: "RAM বাড়ালেও পেজ ফল্ট বাড়ছে কেন?",
      en: "Triage Paradoxical Page Faults with More RAM",
    },
    scenario: {
      bn: "রেফারেন্স স্ট্রিং `1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5`-এ ৩ ফ্রেমে ৯টি ফল্ট কিন্তু ৪ ফ্রেমে ১০টি ফল্ট হচ্ছে! এই অদ্ভুত ঘটনাটি কী এবং কোন পলিসিতে এটি কখনো ঘটে না?",
      en: "On `1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5`, FIFO suffers 9 faults with 3 frames but 10 faults with 4 frames! What is this anomaly, and which policy avoids it?",
    },
    options: [
      { bn: "Thrashing — Random পলিসি এটি আটকায়", en: "Thrashing — Random policy avoids it" },
      { bn: "**Belady's Anomaly** — LRU (বা OPT)-এর মতো Stack Property মানা পলিসিতে এটি কখনো ঘটে না", en: "**Belady's Anomaly** — stack-property policies like LRU (or OPT) are immune to it" },
      { bn: "TLB Shootdown — FIFO ফ্রেম সাইজ বাড়ালে ঠিক হয়", en: "TLB Shootdown — fixed by larger FIFO frames" },
      { bn: "False Sharing — spinlock বসালে ঠিক হয়", en: "False Sharing — fixed by spinlocks" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "FIFO-তে `N` ফ্রেমের ক্যাশ সেট `N+1` ফ্রেমের সেটের সাবসেট হয় না (stack property নেই), তাই Belady's Anomaly ঘটে। LRU সবসময় stack property মানে, তাই RAM বাড়ালে ফল্ট কখনো বাড়ে না।",
      en: "FIFO lacks the stack inclusion property, allowing Belady's Anomaly. LRU maintains the stack property (cache of size k is always a subset of size k+1), so adding frames never increases faults.",
    },
    xp: 40,
  },
  {
    id: "ex-sys-13",
    trackId: 2,
    lessonSlug: "ostep-swapping-page-replacement",
    tier: "Expert",
    category: "OS Virtual Memory",
    title: {
      bn: "Clock (Second-Chance) পেজ রিপ্লেসমেন্ট",
      en: "Clock (Second-Chance) Page Replacement",
    },
    scenario: {
      bn: "প্রতিটি মেমোরি অ্যাক্সেসে নিখুঁত LRU লিস্ট আপডেট করা হার্ডওয়্যারে অত্যন্ত ব্যয়বহুল। আধুনিক OS কীভাবে হার্ডওয়্যারের `Use/Reference` বিট দিয়ে কম খরচে LRU-এর কাছাকাছি পারফরম্যান্স পায়?",
      en: "Maintaining an exact LRU list on every memory reference is too expensive in hardware. How do real OSes approximate LRU cheaply using the PTE `Use/Reference` bit?",
    },
    options: [
      { bn: "**Clock Algorithm** — ক্লক-হ্যান্ড ঘুরে `use == 1` পেলে `0` করে দ্বিতীয় সুযোগ দেয়, আর `use == 0` পেলে সেই পেজটি ইভিক্ট করে", en: "**Clock Algorithm** — sweeps pages circularly, clearing `use == 1` to `0` (second chance) and evicting the first page with `use == 0`" },
      { bn: "সবসময় পেজ নম্বর ০ ইভিক্ট করে", en: "Always evicting page frame 0" },
      { bn: "প্রতিটি মেমোরি রিডে পুরো RAM সর্ট করে", en: "Sorting all physical RAM frames on every memory read" },
      { bn: "শুধু `dirty == 1` পেজগুলোই আগে ইভিক্ট করে", en: "Always prioritizing `dirty == 1` pages for eviction" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "Clock অ্যালগরিদমে হার্ডওয়্যার শুধু অ্যাক্সেসে `use = 1` সেট করে। রিপ্লেসমেন্টের সময় OS সার্কুলার লিস্ট ঘুরে `use == 0` (এবং পারলে `dirty == 0`, যেন ডিস্কে রাইট না লাগে) পেজ বেছে নেয়।",
      en: "The Clock algorithm avoids per-access list updates: hardware sets `use = 1` on access, and the OS hand clears `1 -> 0` while hunting for an unreferenced (`use == 0`, preferably clean) victim page.",
    },
    xp: 50,
  },
  {
    id: "ex-sys-14",
    trackId: 2,
    lessonSlug: "ostep-complete-vm-linux",
    tier: "Expert",
    category: "OS Virtual Memory",
    mysteryHint: {
      bn: "একটি ১৬ GB Redis প্রসেস `BGSAVE`-এর জন্য `fork()` কল করে ১ মিলিসেকেন্ডেই সফল হলো, কিন্তু ১০ সেকেন্ড পর হেভি রাইট লোডে হঠাৎ Linux OOM Killer সার্ভার মেরে ফেলল!",
      en: "A 16 GB Redis process calls `fork()` for `BGSAVE` and succeeds in 1 ms, yet 10 seconds later under heavy writes the Linux OOM Killer terminates it!",
    },
    title: {
      bn: "Copy-on-Write (CoW) `fork()` OOM রহস্য!",
      en: "Triage a Copy-on-Write `fork()` OOM Crash",
    },
    scenario: {
      bn: "`fork()` করার সময় ১৬ GB কপি না হলেও ১০ সেকেন্ড পর মেমোরি দ্বিগুণ হয়ে OOM হলো কেন?",
      en: "Why did `fork()` succeed instantly without copying 16 GB, yet memory usage doubled 10 seconds later triggering the OOM Killer?",
    },
    options: [
      { bn: "Redis-এ মেমোরি লিংক আছে যা প্রতি ১০ সেকেন্ডে ১৬ GB চায়", en: "Redis has a timer that leaks 16 GB every 10 seconds" },
      { bn: "Linux `fork()` কখনোই চাইল্ডকে আলাদা অ্যাড্রেস স্পেস দেয় না", en: "Linux `fork()` shares writable memory forever" },
      { bn: "**Copy-on-Write (CoW)** — `fork()` পেজগুলোকে read-only শেয়ার করে; পরে প্যারেন্ট হেভি রাইট করায় প্রতিটি মডিফায়েড পেজে প্রোটেকশন ফল্ট হয়ে নতুন ফিজিক্যাল পেজ কপি হচ্ছে", en: "**Copy-on-Write (CoW)** — `fork()` shares pages read-only; heavy parent writes trigger protection faults that allocate private copies of modified pages" },
      { bn: "TLB ফুল হয়ে গেলে Linux OOM Killer চালায়", en: "Linux invokes the OOM Killer whenever the TLB fills" },
    ],
    correctIndex: 2,
    explanation: {
      bn: "Linux `fork()`-এ Copy-on-Write ব্যবহার করে: শুরুতে প্যারেন্ট ও চাইল্ড একই ফিজিক্যাল পেজ read-only হিসেবে শেয়ার করে। যখনই কেউ রাইট করে, পেজ ফল্ট হয়ে সেই 4 KB পেজটি নতুন করে কপি হয়—হেভি রাইটে RAM দ্বিগুণ হতে পারে!",
      en: "With CoW, `fork()` only duplicates page tables and marks shared pages read-only. Heavy writes by the parent fault and duplicate modified pages, potentially doubling RAM footprint.",
    },
    xp: 60,
  },

  // =========================================================================
  // Group 3: OS Concurrency (8 exercises, trackId: 2)
  // =========================================================================
  {
    id: "ex-sys-15",
    trackId: 2,
    lessonSlug: "ostep-lock-internals-cas-futex",
    tier: "Apprentice",
    category: "OS Concurrency",
    title: {
      bn: "সাধারণ `flag` ভ্যারিয়েবল কেন লক হিসেবে ব্যর্থ?",
      en: "Why a Plain `flag` Variable Fails as a Lock",
    },
    scenario: {
      bn: "নিচের C লক ইমপ্লিমেন্টেশনটি দুটি থ্রেড একই সাথে কল করলে কেন দুজনেই একসাথে ক্রিটিক্যাল সেকশনে ঢুকে পড়তে পারে?",
      en: "Why can two threads enter the critical section simultaneously using this naive C lock?",
    },
    codeLang: "c",
    codeSnippet: `void lock(int *flag) {
    while (*flag == 1) ; // spin
    *flag = 1;
}`,
    options: [
      { bn: "`while` লুপে ব্রেইস `{}` দেওয়া হয়নি", en: "The `while` loop is missing curly braces" },
      { bn: "C-তে `int` পয়েন্টার শেয়ার করা যায় না", en: "C forbids sharing `int *` across threads" },
      { bn: "`*flag = 1` লাইনটি কখনো চলে না", en: "`*flag = 1` is unreachable" },
      { bn: "টেস্ট (`*flag == 1`) এবং সেট (`*flag = 1`) অ্যাটমিক নয় — মাঝখানে টাইমার ইন্টারাপ্ট এলে দুটি থ্রেডই `0` দেখে ভেতরে ঢুকে যায়", en: "Testing (`*flag == 1`) and setting (`*flag = 1`) are non-atomic — a preemption between them lets both threads see `0` and enter" },
    ],
    correctIndex: 3,
    explanation: {
      bn: "Check-then-set আলাদা দুটি নির্দেশ হওয়ায় রেস কন্ডিশন তৈরি হয়। সঠিক লকের জন্য হার্ডওয়্যারের অ্যাটমিক `Test-and-Set` বা `Compare-and-Swap (CAS)` নির্দেশ অপরিহার্য।",
      en: "Because checking and setting are separate instructions, an interleaving lets both threads pass the loop. Hardware atomic primitives (`xchg` / `CAS`) are mandatory.",
    },
    xp: 25,
  },
  {
    id: "ex-sys-16",
    trackId: 2,
    lessonSlug: "ostep-lock-internals-cas-futex",
    tier: "Expert",
    category: "OS Concurrency",
    mysteryHint: {
      bn: "একটি ২-কোর কন্টেইনারে ১৬টি ওয়ার্কার থ্রেড কাস্টম CAS Spinlock ব্যবহার করছে — থ্রুপুট ১০x পড়ে গেছে এবং `top`-এ CPU ১০০% দেখাচ্ছে!",
      en: "In a 2-core container, 16 worker threads using a custom CAS spinlock suffer a 10x throughput drop while `top` pegs at 100% CPU!",
    },
    title: {
      bn: "Spinlock CPU বার্ন বনাম Linux `futex`",
      en: "Triage Spinlock Burn vs Linux `futex`",
    },
    scenario: {
      bn: "কেন স্পিনলক এখানে ভয়াবহ পারফরম্যান্স ধস ঘটাচ্ছে, এবং Linux `pthread_mutex_t` (`futex`) কীভাবে এটি সমাধান করে?",
      en: "Why does spinning collapse performance here, and how does Linux `pthread_mutex_t` (`futex`) solve it?",
    },
    options: [
      { bn: "CAS নির্দেশ ২-কোর CPU-তে কাজ করে না", en: "CAS instructions do not work on 2-core CPUs" },
      { bn: "লক-ধারী থ্রেড প্রিএম্পট হলে অন্য থ্রেডগুলো পুরো টাইম-স্লাইস জুড়ে বৃথা স্পিন করে; `futex` আনকনটেন্ডেড অবস্থায় ইউজারস্পেসে অ্যাটমিক ফাস্ট-পাথ নেয়, আর কনটেনশন হলে কার্নেল ওয়েট কিউতে ঘুমায়", en: "Waiters burn whole time slices spinning while the holder is preempted; `futex` stays lock-free in userspace when uncontended and sleeps in the kernel on contention" },
      { bn: "স্পিনলক অটোমেটিক ডেডলক তৈরি করে", en: "Spinlocks always deadlock on 2 cores" },
      { bn: "`futex` লক ছাড়াই সব থ্রেডকে একসাথে লিখতে দেয়", en: "`futex` allows concurrent unsynchronized writes" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "থ্রেড সংখ্যা কোরের চেয়ে বেশি হলে স্পিনলক লক-হোল্ডারের CPU কেড়ে নেয়। Linux `futex` (Fast Userspace Mutex) দুই জগতের সেরা দেয়: কনটেনশন না থাকলে জিরো syscall, কনটেনশন হলে `FUTEX_WAIT`-এ স্লিপ।",
      en: "When threads outnumber cores, spinning steals CPU from the lock holder. A `futex` avoids syscalls in the common uncontended case and parks threads in the kernel only under contention.",
    },
    xp: 55,
  },
  {
    id: "ex-sys-17",
    trackId: 2,
    lessonSlug: "ostep-concurrent-data-structures",
    tier: "Practitioner",
    category: "OS Concurrency",
    title: {
      bn: "১৬-কোর মেশিনে স্কেলেবল কাউন্টার ডিজাইন",
      en: "Scaling a Concurrent Counter Across 16 Cores",
    },
    scenario: {
      bn: "১৬টি থ্রেড একই গ্লোবাল মিউটেক্স দিয়ে একটি `counter++` আপডেট করলে পারফরম্যান্স ১ কোরের চেয়েও ধীর হয়ে যাচ্ছে। OSTEP-এর Approximate (Sloppy) Counter কীভাবে লিনিয়ার স্কেলিং আনে?",
      en: "16 threads incrementing a single mutex-protected global counter run slower than 1 thread. How does OSTEP's Approximate (Sloppy) Counter achieve near-linear scaling?",
    },
    options: [
      { bn: "প্রতিটি কোর/থ্রেড নিজের লোকাল কাউন্টার বাড়ায় এবং কেবল থ্রেশহোল্ড `S` পূর্ণ হলেই গ্লোবাল লক নিয়ে ব্যাচ আপডেট যোগ করে", en: "Each CPU/thread increments a local counter and flushes a batch to the global counter only when reaching threshold `S`" },
      { bn: "লক সম্পূর্ণ সরিয়ে `volatile` ব্যবহার করে", en: "By removing locks and marking the counter `volatile`" },
      { bn: "সব থ্রেডকে একই কোরে পিন করে", en: "By pinning all 16 threads to core 0" },
      { bn: "প্রতিটি ইনক্রিমেন্ট ডিস্কে লিখে", en: "By logging every increment to disk" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "লোকাল কাউন্টার + থ্রেশহোল্ড `S` ব্যাচিং গ্লোবাল লক কনটেনশন ও ক্যাশ-লাইন বাউন্সিং `S` গুণ কমিয়ে দেয় — বিনিময়ে গ্লোবাল রিড সর্বোচ্চ `N * S` পর্যন্ত সামান্য অ্যাপ্রক্সিমেট হয়।",
      en: "Local counters cut global lock traffic and cache-line ping-pong by a factor of `S`, trading bounded read staleness (`<= N * S`) for near-linear multi-core scalability.",
    },
    xp: 40,
  },
  {
    id: "ex-sys-18",
    trackId: 2,
    lessonSlug: "ostep-condition-variables",
    tier: "Practitioner",
    category: "OS Concurrency",
    mysteryHint: {
      bn: "একটি মাল্টি-কনজিউমার প্রোডিউসার-কনজিউমার কিউ প্রোডাকশনে সপ্তাহে একবার ফাঁকা বাফার থেকে ডেটা পড়ে ক্র্যাশ (underflow) করছে!",
      en: "A multi-consumer producer-consumer queue crashes once a week in production by popping from an empty buffer!",
    },
    title: {
      bn: "কন্ডিশন ভ্যারিয়েবলে `if` বনাম `while` বাগ!",
      en: "Triage the `if` vs `while` Condition Variable Bug",
    },
    scenario: {
      bn: "নিচের কনজিউমার কোডে কোন লাইনটি Mesa semantics ও spurious wakeup-এ বাফার আন্ডারফ্লো ঘটাচ্ছে?",
      en: "In the consumer code below, why does an empty-buffer underflow occur under Mesa semantics or spurious wakeups?",
    },
    codeLang: "c",
    codeSnippet: `pthread_mutex_lock(&m);
if (count == 0)
    pthread_cond_wait(&fill, &m);
int item = get(); // <-- crashes when empty!
pthread_mutex_unlock(&m);`,
    options: [
      { bn: "`pthread_cond_wait` কল করার আগে মিউটেক্স আনলক করতে হবে", en: "You must unlock the mutex before calling `pthread_cond_wait`" },
      { bn: "`get()` ফাংশন লকের বাইরে রাখতে হবে", en: "`get()` must be called outside the lock" },
      { bn: "`if (count == 0)` বদলে **`while (count == 0)`** দিতে হবে — ঘুম ভাঙা ও লক পাওয়ার মাঝে অন্য কনজিউমার আইটেম নিয়ে যেতে পারে!", en: "Replace `if (count == 0)` with **`while (count == 0)`** — another consumer can steal the item before this thread reacquires the lock (or spurious wakeup)" },
      { bn: "`count` ভ্যারিয়েবল `float` হওয়া উচিত", en: "`count` should be a `float`" },
    ],
    correctIndex: 2,
    explanation: {
      bn: "Mesa semantics-এ `pthread_cond_signal` শুধু একটি হিন্ট — সিগন্যাল পাওয়া থ্রেড সাথে সাথে চলে না। মাঝখানে অন্য কনজিউমার ঢুকে `count` আবার `0` করে ফেলতে পারে। তাই Rule of Thumb: সবসময় **`while`** লুপে কন্ডিশন চেক করো!",
      en: "Under Mesa semantics, a signaled thread is merely marked ready; another consumer may grab the lock first and empty the buffer. Always re-check the predicate in a `while` loop.",
    },
    xp: 45,
  },
  {
    id: "ex-sys-19",
    trackId: 2,
    lessonSlug: "ostep-semaphores-rwlocks",
    tier: "Practitioner",
    category: "OS Concurrency",
    title: {
      bn: "সেমাফোর + মিউটেক্স অর্ডারিং ডেডলক",
      en: "Semaphore + Mutex Ordering Deadlock",
    },
    scenario: {
      bn: "একটি বাউন্ডেড বাফারে প্রোডিউসার প্রথমে `sem_wait(&mutex)` করে তারপর `sem_wait(&empty)` কল করল; কনজিউমারও আগে `sem_wait(&mutex)` তারপর `sem_wait(&full)` কল করল। বাফার খালি অবস্থায় কনজিউমার আগে চললে কী হবে?",
      en: "In a bounded buffer, the producer acquires `mutex` before `sem_wait(&empty)`, and the consumer acquires `mutex` before `sem_wait(&full)`. What happens if the consumer runs first on an empty buffer?",
    },
    options: [
      { bn: "প্রোডিউসার স্বাভাবিকভাবে ডেটা ঢুকিয়ে দেবে", en: "The producer inserts an item normally" },
      { bn: "বাফার সাইজ স্বয়ংক্রিয়ভাবে দ্বিগুণ হয়ে যাবে", en: "The buffer auto-resizes" },
      { bn: "শুধু কনজিউমার ক্র্যাশ করবে", en: "Only the consumer crashes" },
      { bn: "**Deadlock!** কনজিউমার `mutex` ধরে `full`-এর জন্য ঘুমিয়ে থাকবে, আর প্রোডিউসার `mutex` না পেয়ে কখনো `sem_post(&full)` করতে পারবে না", en: "**Deadlock!** The consumer sleeps on `full` while holding `mutex`, blocking the producer from ever acquiring `mutex` to post `full`" },
    ],
    correctIndex: 3,
    explanation: {
      bn: "মিউটেক্সের স্কোপ সবসময় সবচেয়ে ছোট রাখতে হয়: আগে `sem_wait(&empty)` / `sem_wait(&full)`, তারপর বাফার অ্যাক্সেসের ঠিক আগে `sem_wait(&mutex)` নাও!",
      en: "Never hold a mutex across a blocking `sem_wait`. Acquire the counting semaphore (`empty`/`full`) first, then lock `mutex` tightly around the buffer mutation.",
    },
    xp: 40,
  },
  {
    id: "ex-sys-20",
    trackId: 2,
    lessonSlug: "ostep-semaphores-rwlocks",
    tier: "Apprentice",
    category: "OS Concurrency",
    title: {
      bn: "Reader-Writer Lock ও Writer Starvation",
      en: "Reader-Writer Locks & Writer Starvation",
    },
    scenario: {
      bn: "একটি সাধারণ Reader-preferring RW-Lock-এ প্রতি মিলিসেকেন্ডে নতুন রিডার ঢুকছে, ফলে একটি রাইটার থ্রেড ১০ মিনিট ধরে লকই পাচ্ছে না! এর নাম কী এবং কীভাবে ঠেকানো যায়?",
      en: "Under a reader-preferring RW-lock, a steady stream of readers prevents a waiting writer from acquiring the lock for 10 minutes. What is this issue and its standard fix?",
    },
    options: [
      { bn: "Priority Inheritance — রিডারদের স্লিপ করিয়ে", en: "Priority Inheritance — sleeping all readers" },
      { bn: "**Writer Starvation** — রাইটার অপেক্ষায় থাকলে নতুন রিডারদের প্রবেশ থামানো (turnstile / fair RW-lock)", en: "**Writer Starvation** — block newly arriving readers once a writer is waiting (turnstile / fair RW-lock)" },
      { bn: "Spurious Wakeup — মিউটেক্স বদলে spinlock দিয়ে", en: "Spurious Wakeup — switching to spinlocks" },
      { bn: "False Sharing — রিডার সংখ্যা ২-এ নামিয়ে", en: "False Sharing — capping readers at 2" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "যতক্ষণ অন্তত একজন রিডার ভেতরে থাকে, সাধারণ RW-lock নতুন রিডারকে ঢুকতে দেয়—ফলে রাইটার চিরতরে অপেক্ষা করতে পারে (Writer Starvation)। একটি turnstile সেমাফোর বা fair queuing এটি সমাধান করে।",
      en: "Allowing new readers to barge past waiting writers causes writer starvation. Adding a turnstile lock or writer-preferring queue restores fairness.",
    },
    xp: 25,
  },
  {
    id: "ex-sys-21",
    trackId: 2,
    lessonSlug: "ostep-concurrency-bugs-triage",
    tier: "Expert",
    category: "OS Concurrency",
    mysteryHint: {
      bn: "একটি মাল্টি-থ্রেডেড C সার্ভারে `if (thd->proc_info)` চেক থাকা সত্ত্বেও প্রতি লক্ষাধিক রিকোয়েস্টে একবার `SIGSEGV` (NULL pointer dereference) হচ্ছে!",
      en: "Despite an explicit `if (thd->proc_info)` guard, a multi-threaded C server hits a NULL pointer `SIGSEGV` once every 100k requests!",
    },
    title: {
      bn: "নন-ডেডলক Atomicity-Violation বাগ ট্রায়াজ!",
      en: "Triage an Atomicity-Violation Concurrency Bug",
    },
    scenario: {
      bn: "Thread 1 চেক করে `if (thd->proc_info) fputs(thd->proc_info, ...);` এবং Thread 2 চালায় `thd->proc_info = NULL;`। এটি কোন ধরনের কনকারেন্সি বাগ এবং সমাধান কী?",
      en: "Thread 1 checks `if (thd->proc_info)` then dereferences it, while Thread 2 sets `thd->proc_info = NULL;`. What bug class is this and how do you fix it?",
    },
    options: [
      { bn: "**Atomicity Violation** — চেক ও ব্যবহারের পুরো কোড-রিজিয়ন এবং Thread 2-এর রাইট একই মিউটেক্স লকের ভেতর রাখতে হবে", en: "**Atomicity Violation** — wrap both the check-and-use region in Thread 1 and the `NULL` assignment in Thread 2 with the same mutex" },
      { bn: "Circular Deadlock — লক অর্ডারিং বসাতে হবে", en: "Circular Deadlock — enforce lock ordering" },
      { bn: "Stack Overflow — স্ট্যাক সাইজ বাড়াতে হবে", en: "Stack Overflow — increase thread stack size" },
      { bn: "Memory Leak — `free()` কল করতে হবে", en: "Memory Leak — add `free()`" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "Lu et al.-এর গবেষণায় দেখা গেছে বাস্তবের বেশিরভাগ কনকারেন্সি বাগ ডেডলক নয়—বরং Atomicity বা Order Violation! চেক ও ডিরেফারেন্সের মাঝে অন্য থ্রেড স্টেট বদলে দিতে না পারে সেজন্য পুরো ক্রিটিক্যাল রিজিয়নে একই লক দরকার।",
      en: "This classic MySQL-style Atomicity Violation occurs because the programmer assumed check-and-use executed atomically. Guarding both threads' accesses with a shared lock fixes it.",
    },
    xp: 55,
  },
  {
    id: "ex-sys-22",
    trackId: 2,
    lessonSlug: "ostep-concurrency-bugs-triage",
    tier: "Expert",
    category: "OS Concurrency",
    mysteryHint: {
      bn: "নতুন ফাস্ট ১৬-কোর সার্ভারে ডিপ্লয় করার পর অ্যাপটি স্টার্টআপেই মাঝে মাঝে ক্র্যাশ করছে — অথচ পুরনো ধীর মেশিনে কখনো করেনি!",
      en: "After deploying to a fast 16-core server, an app sporadically crashes at startup — yet it never crashed on the slower dev laptop!",
    },
    title: {
      bn: "স্টার্টআপ ক্র্যাশ: Order-Violation বাগ!",
      en: "Triage a Startup Order-Violation Crash",
    },
    scenario: {
      bn: "Thread 1 প্রথমে `mThread = init_worker()` কল করে, আর Thread 2 সরাসরি `mThread->state` পড়ে। কিন্তু ফাস্ট মেশিনে Thread 2 আগে চলে গিয়ে `NULL` পায়! এটি কোন বাগ এবং সঠিক ফিক্স কী?",
      en: "Thread 1 runs `mThread = init_worker()` while Thread 2 immediately reads `mThread->state`, crashing whenever Thread 2 runs first. What bug is this and what is the proper fix?",
    },
    options: [
      { bn: "শুধু `sleep(1)` বসিয়ে দেওয়া", en: "Add `sleep(1)` at the start of Thread 2" },
      { bn: "শুধু একটি মিউটেক্স দিয়ে উভয় লাইন লক করা (কিন্তু অর্ডার চেক না করা)", en: "Wrap both lines in a mutex without checking initialization state" },
      { bn: "`mThread` কে `static` করে দেওয়া", en: "Mark `mThread` as `static`" },
      { bn: "**Order Violation** — একটি `initialized` ফ্ল্যাগ + **Condition Variable** (বা সেমাফোর) দিয়ে Thread 2-কে নিশ্চিতভাবে অপেক্ষা করানো", en: "**Order Violation** — enforce execution order using an `initialized` flag + **Condition Variable** (or semaphore)" },
    ],
    correctIndex: 3,
    explanation: {
      bn: "শুধু মিউটেক্স দিলে Thread 2 আগে লক পেয়ে আবারও ক্র্যাশ করতে পারে! Order Violation সারাতে হলে কন্ডিশন ভ্যারিয়েবল (`while (!initialized) wait(...)`) বা সেমাফোর দিয়ে নির্ধারিত ক্রম (A before B) নিশ্চিত করতে হবে।",
      en: "A mutex alone doesn't enforce ordering (Thread 2 could still lock first). Order violations require synchronization primitives like a condition variable with a state flag or a semaphore.",
    },
    xp: 60,
  },

  // =========================================================================
  // Group 4: POSIX & UNIX Systems (12 exercises, trackId: 1 or 2)
  // =========================================================================
  {
    id: "ex-sys-23",
    trackId: 2,
    lessonSlug: "ostep-fs-implementation-vsfs-inodes",
    tier: "Apprentice",
    category: "POSIX & UNIX Systems",
    title: {
      bn: "VSFS ইনোডে (Inode) কী থাকে, আর কী থাকে না?",
      en: "What Lives Inside a VSFS Inode — and What Doesn't?",
    },
    scenario: {
      bn: "একটি UNIX-স্টাইল ফাইল সিস্টেমে (VSFS / ext4) ফাইলের সাইজ, পারমিশন, টাইমস্ট্যাম্প এবং ডিরেক্ট/ইনডাইরেক্ট ডেটা-ব্লক পয়েন্টার থাকে ইনোডে। নিচের কোন তথ্যটি **ইনোডে থাকে না**?",
      en: "In a UNIX filesystem (VSFS / ext4), an inode stores size, permissions, timestamps, and direct/indirect block pointers. Which item is **NOT** stored inside the inode?",
    },
    options: [
      { bn: "ফাইলের মালিকের UID ও GID", en: "Owner UID and GID" },
      { bn: "লিঙ্ক কাউন্ট (`st_nlink`)", en: "Hard link count (`st_nlink`)" },
      { bn: "**ফাইলের নাম (Filename)** — নাম ও ইনোড নম্বরের ম্যাপিং থাকে ডিরেক্টরি ডেটা ব্লকে!", en: "**The filename** — filename-to-inode mappings live in directory entries, not inside the inode!" },
      { bn: "ডেটা ব্লকের ডিরেক্ট পয়েন্টার", en: "Direct pointers to data blocks" },
    ],
    correctIndex: 2,
    explanation: {
      bn: "ফাইলের নাম ইনোডে না থেকে ডিরেক্টরিতে থাকে বলেই একাধিক নাম (Hard Links) একই ইনোডের দিকে নির্দেশ করতে পারে এবং `mv` (একই ফাইলসিস্টেমে) মুহূর্তেই সম্পন্ন হয়!",
      en: "Keeping filenames in directory entries rather than inodes is why multiple hard links can share one inode and why intra-filesystem `rename()` is O(1).",
    },
    xp: 20,
  },
  {
    id: "ex-sys-24",
    trackId: 2,
    lessonSlug: "ostep-files-dirs-api",
    tier: "Apprentice",
    category: "POSIX & UNIX Systems",
    title: {
      bn: "Hard Link বনাম Symbolic Link আচরণ",
      en: "Hard Link vs Symbolic Link After Unlink",
    },
    scenario: {
      bn: "`data.txt`-এর জন্য তুমি একটি হার্ড লিঙ্ক `hard.txt` এবং একটি সিম্বলিক লিঙ্ক `sym.txt` বানালে। এরপর `rm data.txt` চালালে কী ঘটবে?",
      en: "You create a hard link `hard.txt` and a symbolic link `sym.txt` pointing to `data.txt`, then run `rm data.txt`. What happens?",
    },
    options: [
      { bn: "`hard.txt` ও `sym.txt` দুটিই নষ্ট হয়ে যাবে", en: "Both `hard.txt` and `sym.txt` break immediately" },
      { bn: "`hard.txt` দিয়ে ডেটা ঠিকমতোই পড়া যাবে (ইনোডের `nlink` ১ আছে), কিন্তু `sym.txt` হয়ে যাবে **dangling symlink** (`ENOENT`)", en: "`hard.txt` still reads the data intact (inode `nlink` is 1), while `sym.txt` becomes a **dangling symlink** (`ENOENT`)" },
      { bn: "`sym.txt` কাজ করবে কিন্তু `hard.txt` মুছে যাবে", en: "`sym.txt` still works while `hard.txt` disappears" },
      { bn: "`rm data.txt` এরর দেবে যতক্ষণ না সিমলিঙ্ক মোছা হয়", en: "`rm data.txt` fails until `sym.txt` is deleted" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "Hard link সরাসরি একই ইনোড নম্বর পয়েন্ট করে (`nlink` বাড়ে); তাই মূল নাম মুছলেও ডেটা অক্ষত থাকে। Symlink শুধু পাথ স্ট্রিং সংরক্ষণ করে, তাই টার্গেট নাম মুছলেই তা ভেঙে যায়।",
      en: "Hard links reference the inode directly, keeping the file alive until `nlink` hits 0. Symlinks store a pathname string, so unlinking the target leaves a dangling symlink.",
    },
    xp: 25,
  },
  {
    id: "ex-sys-25",
    trackId: 2,
    lessonSlug: "ostep-files-dirs-api",
    tier: "Practitioner",
    category: "POSIX & UNIX Systems",
    mysteryHint: {
      bn: "প্রোডাকশন সার্ভারে `df -h` দেখাচ্ছে ডিস্ক ১০০% ফুল! তুমি ৫০ GB-এর `app.log` ফাইলটি `rm app.log` দিয়ে মুছে দিলে—কিন্তু `df -h` এখনো ১০০% ফুলই দেখাচ্ছে!",
      en: "`df -h` reports 100% disk full! You delete the 50 GB `app.log` via `rm app.log`, yet `df -h` STILL shows 100% full!",
    },
    title: {
      bn: "ফাইল মুছেও ডিস্ক স্পেস ফিরছে না কেন?",
      en: "Triage Missing Disk Space After `rm`",
    },
    scenario: {
      bn: "`ls` করলে `app.log` আর নেই, তবুও ৫০ GB ডিস্ক ব্লক রিক্লেইম হচ্ছে না কেন? কীভাবে এটি শনাক্ত ও সমাধান করবে?",
      en: "`app.log` is gone from `ls`, yet the 50 GB of disk blocks are not freed. Why, and how do you inspect and fix it?",
    },
    options: [
      { bn: "চলমান অ্যাপ প্রসেসটি এখনো ফাইলটির Open FD ধরে রেখেছে — কার্নেল কেবল `nlink == 0` **এবং** `open_count == 0` হলেই ব্লক ফ্রি করে (`lsof +L1` দিয়ে খুঁজে প্রসেস রিলোড/রিস্টার্ট বা `truncate` করো)", en: "A running process still holds an open FD to that inode — the kernel reclaims blocks only when `nlink == 0` **AND** `open_count == 0` (check `lsof +L1` and reload/restart the process)" },
      { bn: "Linux `rm` ফাইলগুলো রিসাইকেল বিনে সরিয়ে রাখে", en: "Linux `rm` moves files into a hidden trash folder" },
      { bn: "ext4 ফাইলসিস্টেম শুধু রিবুট করলেই স্পেস আপডেট করে", en: "ext4 only updates free space after reboot" },
      { bn: "`df -h` ক্যাশ করা ভুল ডেটা দেখায়", en: "`df -h` caches stale values for 24 hours" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`unlink()` শুধু ডিরেক্টরি এন্ট্রি মুছে `nlink` কমায়। কোনো প্রসেসের ফাইল ডেসক্রিপ্টর খোলা থাকলে ইনোড ও ডেটা ব্লক ডিস্কে থেকে যায় যতক্ষণ না শেষ FD-টি `close()` হয়। `lsof | grep deleted` বা `lsof +L1` দিয়ে এটি মুহূর্তেই ধরা যায়!",
      en: "`unlink()` removes the directory entry, not open file descriptions. The OS frees the inode and data blocks only after the last open FD closes. Use `lsof +L1` to locate the holder.",
    },
    xp: 45,
  },
  {
    id: "ex-sys-26",
    trackId: 1,
    lessonSlug: "apue-files-dirs-stat-permissions",
    tier: "Apprentice",
    category: "POSIX & UNIX Systems",
    title: {
      bn: "`/tmp` ডিরেক্টরিতে Sticky Bit (`01777`) কেন?",
      en: "Why Does `/tmp` Have the Sticky Bit (`01777`)?",
    },
    scenario: {
      bn: "`ls -ld /tmp` চালালে `drwxrwxrwt` দেখা যায়। সব ইউজারেরই যদি `/tmp`-এ write (`w`) পারমিশন থাকে, তবে Alice কেন Bob-এর তৈরি `/tmp/bob.txt` ডিলিট করতে পারে না?",
      en: "`ls -ld /tmp` shows `drwxrwxrwt`. Even though every user has write (`w`) permission on `/tmp`, why can't Alice delete Bob's `/tmp/bob.txt`?",
    },
    options: [
      { bn: "কারণ `/tmp` শুধু read-only মাউন্ট করা থাকে", en: "Because `/tmp` is mounted read-only" },
      { bn: "কারণ `bob.txt`-এ `chmod 000` দেওয়া আছে", en: "Because `bob.txt` has mode `000`" },
      { bn: "কারণ `t` মানে ফাইলগুলো এনক্রিপ্টেড", en: "Because `t` means files are encrypted" },
      { bn: "**Sticky Bit (`S_ISVTX`)** — এটি সেট থাকলে ডিরেক্টরিতে write পারমিশন থাকলেও কেবল ফাইলের মালিক, ডিরেক্টরির মালিক বা `root` ফাইল `unlink`/`rename` করতে পারে", en: "**Sticky Bit (`S_ISVTX`)** — restricts `unlink`/`rename` inside a world-writable directory to the file owner, directory owner, or `root`" },
    ],
    correctIndex: 3,
    explanation: {
      bn: "সাধারণত কোনো ডিরেক্টরিতে `w` থাকলে যে কেউ ভেতরের ফাইল মুছতে পারে। শেয়ার্ড `/tmp`-এ সেই ঝুঁকি ঠেকাতেই Sticky Bit (`+t`) ব্যবহার করা হয়।",
      en: "Normally write permission on a directory allows deleting any file inside it. The sticky bit (`S_ISVTX`) prevents users from deleting or renaming other users' files in shared directories like `/tmp`.",
    },
    xp: 25,
  },
  {
    id: "ex-sys-27",
    trackId: 1,
    lessonSlug: "apue-stdio-buffering-internals",
    tier: "Practitioner",
    category: "POSIX & UNIX Systems",
    mysteryHint: {
      bn: "টার্মিনালে `./app` চালালে `Header` একবার প্রিন্ট হয়, কিন্তু `./app > out.txt` করে ফাইলে রিডাইরেক্ট করলেই `Header` **দুইবার** প্রিন্ট হয়ে যাচ্ছে!",
      en: "Running `./app` in a terminal prints `Header` once, yet redirecting `./app > out.txt` prints `Header` **TWICE**!",
    },
    title: {
      bn: "ফাইলে রিডাইরেক্ট করলেই ডাবল `printf` রহস্য!",
      en: "Triage Duplicate `printf` Output on Redirection",
    },
    scenario: {
      bn: "নিচের C প্রোগ্রামটিতে টার্মিনাল বনাম ফাইল রিডাইরেকশনে এমন অদ্ভুত আচরণ কেন হচ্ছে, এবং ফিক্স কী?",
      en: "Why does the C snippet below behave differently on a TTY vs redirected to a file, and how do you fix it?",
    },
    codeLang: "c",
    codeSnippet: `printf("Header\\n");
pid_t pid = fork();
if (pid == 0) {
    printf("Child\\n");
}`,
    options: [
      { bn: "`fork()` সিস্টেম কল `stdout`-এ নিজেই `Header` লিখে দেয়", en: "`fork()` automatically reprints the last line" },
      { bn: "ফাইল রিডাইরেকশনে `fork()` দুইবার কল হয়", en: "Shell redirection invokes `fork()` twice" },
      { bn: "টার্মিনালে `stdout` **line-buffered** (`\\n`-এ ফ্লাশ হয়), কিন্তু ফাইলে **fully-buffered** — তাই `fork()`-এ আনফ্লাশড ইউজারস্পেস `FILE*` বাফার চাইল্ডেও কপি হয়ে দুজনেই ফ্লাশ করে! ফিক্স: `fork()`-এর আগে `fflush(stdout)`", en: "`stdout` is **line-buffered** on a TTY (flushes on `\\n`) but **fully-buffered** to a file — `fork()` duplicates the unflushed `FILE*` buffer so both processes flush it! Fix: call `fflush(stdout)` before `fork()`" },
      { bn: "লিনাক্সের কার্নেল পেজ ক্যাশ বাগ", en: "A Linux kernel page-cache bug" },
    ],
    correctIndex: 2,
    explanation: {
      bn: "APUE-র অন্যতম বিখ্যাত ট্র্যাপ! `stdio` (`FILE*`) বাফার ইউজারস্পেস মেমোরিতে থাকে। ফাইলে রিডাইরেক্ট করলে `\\n`-এ ফ্লাশ হয় না; ফলে `fork()` সেই বাফার কপি করে এবং exit-এ প্যারেন্ট ও চাইল্ড উভয়েই `Header` ফ্লাশ করে!",
      en: "A classic APUE pitfall: `stdio` buffers live in user-space memory. When redirected to a file, `stdout` switches to full buffering, so `fork()` copies the unflushed buffer into the child. Always `fflush(NULL)` before `fork()`.",
    },
    xp: 45,
  },
  {
    id: "ex-sys-28",
    trackId: 1,
    lessonSlug: "apue-standards-limits-errno",
    tier: "Apprentice",
    category: "POSIX & UNIX Systems",
    title: {
      bn: "POSIX `errno` ব্যবহারের সঠিক নিয়ম",
      en: "Correct Usage of POSIX `errno`",
    },
    scenario: {
      bn: "একটি POSIX প্রোগ্রামে `read()` সফল হওয়ার পরও `if (errno != 0)` চেক করে এরর লগ করা হচ্ছে — এতে ভুল অ্যালার্ট আসছে কেন?",
      en: "A POSIX program checks `if (errno != 0)` after `read()` without checking the return value first and logs false errors. Why?",
    },
    options: [
      { bn: "`errno` সবসময় `-1` হয়ে থাকে", en: "`errno` is always `-1`" },
      { bn: "সফল সিস্টেম কল `errno`-কে `0` করে না — কেবল রিটার্ন ভ্যালু `-1` (বা `NULL`) হলেই `errno` বৈধ এবং তা অন্য কলের আগেই সেভ করতে হবে", en: "Successful syscalls never reset `errno` to `0` — only inspect `errno` after checking for an error return (`-1`/`NULL`), and save it immediately" },
      { bn: "`errno` মাল্টি-থ্রেড প্রোগ্রামে কাজ করে না", en: "`errno` is unsupported in multi-threaded programs" },
      { bn: "`read()` কখনো `errno` সেট করে না", en: "`read()` never sets `errno`" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "POSIX নিয়ম: সফল কল `errno` জিরো করে না (আগের কোনো ব্যর্থ কলের মান থেকে যেতে পারে)। আর আধুনিক POSIX-এ `errno` থ্রেড-লোকাল (`__errno_location()`), তাই থ্রেড-সেফ।",
      en: "POSIX guarantees successful calls do not clear `errno`. Always check the function's return value first, and copy `errno` before calling logging/cleanup functions that might overwrite it.",
    },
    xp: 25,
  },
  {
    id: "ex-sys-29",
    trackId: 2,
    lessonSlug: "apue-process-env-groups-sessions",
    tier: "Practitioner",
    category: "POSIX & UNIX Systems",
    title: {
      bn: "`setsid()` কেন `EPERM` এরর দেয়?",
      en: "Why Does `setsid()` Return `EPERM`?",
    },
    scenario: {
      bn: "তুমি টার্মিনাল থেকে সরাসরি চালু করা একটি প্রোগ্রামের `main()`-এ `fork()` না করেই `setsid()` কল করলে এবং এটি `-1` (`EPERM`) রিটার্ন করল। কেন?",
      en: "You call `setsid()` directly inside `main()` of a program launched from a shell (without `fork()` first), and it fails with `EPERM`. Why?",
    },
    options: [
      { bn: "প্রসেসটি ইতিমধ্যেই একটি **Process Group Leader** (`pid == pgid`) — তাই আগে `fork()` করে চাইল্ডে `setsid()` কল করতে হয়", en: "The process is already a **Process Group Leader** (`pid == pgid`) — you must `fork()` first so the child gets a fresh PID before calling `setsid()`" },
      { bn: "`setsid()` শুধু `root` ইউজার কল করতে পারে", en: "Only `root` can call `setsid()`" },
      { bn: "লিনাক্সে সেশন তৈরি করা নিষিদ্ধ", en: "Linux forbids creating new sessions" },
      { bn: "`setsid()` কল করার আগে `exec()` করতে হয়", en: "`exec()` must precede `setsid()`" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "শেল থেকে চালু করা প্রসেসটি নিজের প্রসেস গ্রুপের লিডার হয়। লিডার নতুন সেশন বানালে একই PGID দুই সেশনে বিভক্ত হয়ে যেত—তাই POSIX `EPERM` দেয়। `fork()` করলে চাইল্ডের নতুন PID ≠ প্যারেন্টের PGID হয়, তখন `setsid()` সফল হয়।",
      en: "A process group leader cannot call `setsid()` because moving it to a new session would split processes sharing the same PGID across sessions. Forking ensures the child is not a group leader.",
    },
    xp: 35,
  },
  {
    id: "ex-sys-30",
    trackId: 2,
    lessonSlug: "apue-daemons-syslog-single-instance",
    tier: "Expert",
    category: "POSIX & UNIX Systems",
    mysteryHint: {
      bn: "একটি ব্যাকগ্রাউন্ড ডেমন সার্ভিস চালু থাকা সত্ত্বেও অ্যাডমিন `/mnt/data` আনমাউন্ট করতে পারছে না (`target is busy`), এবং সিঙ্গেল-ফর্ক ডেমনটি দুর্ঘটনাবশত একটি কন্ট্রোলিং টার্মিনাল দখল করে বসেছে!",
      en: "A background daemon blocks unmounting `/mnt/data` (`target is busy`) and unexpectedly acquired a controlling terminal after opening a `/dev/tty*` device!",
    },
    title: {
      bn: "UNIX ডেমনাইজেশন চেকলিস্ট ট্রায়াজ!",
      en: "Triage a Broken UNIX Daemonization Sequence",
    },
    scenario: {
      bn: "APUE অনুযায়ী প্রোডাকশন-গ্রেড UNIX ডেমন বানাতে কোন দুটি গুরুত্বপূর্ণ ধাপ বাদ পড়ায় এই দুটি সমস্যা হয়েছে?",
      en: "According to APUE's daemonization rules, which two missing steps caused the busy mount point and accidental controlling terminal?",
    },
    options: [
      { bn: "`umask(0777)` এবং `kill(0, SIGKILL)`", en: "`umask(0777)` and `kill(0, SIGKILL)`" },
      { bn: "`malloc(0)` এবং `fsync()`", en: "`malloc(0)` and `fsync()`" },
      { bn: "`chdir(\"/tmp\")` এবং `stdout` বন্ধ না করা", en: "`chdir(\"/tmp\")` and keeping `stdout` open" },
      { bn: "`chdir(\"/\")` (যেন মাউন্টেড ডিরেক্টরি আটকে না থাকে) + `setsid()`-এর পর **দ্বিতীয় `fork()`** (যেন ডেমন সেশন লিডার না থাকে ও কখনো কন্ট্রোলিং টার্মিনাল নিতে না পারে)", en: "`chdir(\"/\")` (so no mounted FS stays busy) + a **second `fork()`** after `setsid()` (so the daemon is not a session leader and can never acquire a controlling TTY)" },
    ],
    correctIndex: 3,
    explanation: {
      bn: "সঠিক ডেমনাইজেশন: `umask(0)` → প্রথম `fork()` → `setsid()` → দ্বিতীয় `fork()` (সেশন লিডার ত্যাগ) → `chdir(\"/\")` → FD 0/1/2 `/dev/null`-এ রিডাইরেক্ট → লগিংয়ের জন্য `syslog` + `fcntl` লকফাইল!",
      en: "Classic APUE daemonization: fork → `setsid()` → second fork (relinquish session leadership so opening a TTY won't attach one) → `chdir(\"/\")` → redirect FDs 0/1/2 to `/dev/null`.",
    },
    xp: 55,
  },
  {
    id: "ex-sys-31",
    trackId: 2,
    lessonSlug: "apue-advanced-io-mux-locking",
    tier: "Practitioner",
    category: "POSIX & UNIX Systems",
    title: {
      bn: "POSIX `fcntl` রেকর্ড লকের গোপন ফাঁদ!",
      en: "The Hidden Trap of POSIX `fcntl` Record Locks",
    },
    scenario: {
      bn: "তোমার প্রসেস `fd1 = open(\"db.dat\", ...)` করে `fcntl(fd1, F_SETLK, ...)` দিয়ে একটি রাইট লক নিল। পরে একটি হেল্পার লাইব্রেরি একই প্রসেসের ভেতর `fd2 = open(\"db.dat\", ...)` করে কাজ শেষে `close(fd2)` কল করল। `fd1`-এর লকটির কী হবে?",
      en: "Your process locks `db.dat` via `fcntl(fd1, F_SETLK, ...)`. Later a library inside the same process opens `fd2 = open(\"db.dat\", ...)` and calls `close(fd2)`. What happens to the lock held via `fd1`?",
    },
    options: [
      { bn: "`fd1`-এর লক সম্পূর্ণ অক্ষত থাকবে", en: "`fd1`'s lock remains completely intact" },
      { bn: "`close(fd2)` কলটি `EBUSY` এরর দেবে", en: "`close(fd2)` fails with `EBUSY`" },
      { bn: "**প্রসেসটির `db.dat`-এর ওপর থাকা সব `fcntl` লক সাথে সাথে রিলিজ হয়ে যাবে!** (POSIX `fcntl` লক `(pid, inode)` জোড়ায় বাঁধা)", en: "**ALL `fcntl` locks held by the process on `db.dat` are immediately released!** (POSIX `fcntl` locks associate with `(pid, inode)`)" },
      { bn: "ফাইলটি ডিস্ক থেকে মুছে যাবে", en: "The file is unlinked from disk" },
    ],
    correctIndex: 2,
    explanation: {
      bn: "POSIX `fcntl` রেকর্ড লক ফাইল ডেসক্রিপ্টর নয়, বরং `(process, inode)`-এর সাথে যুক্ত! তাই একই ফাইলের যেকোনো FD বন্ধ করলেই পুরো প্রসেসের সব লক ছাড়া পেয়ে যায় (আধুনিক লিনাক্সে `F_OFD_SETLK` এর সমাধান)।",
      en: "Historic POSIX `fcntl` locks are per-`(pid, inode)`: closing ANY descriptor referencing that inode drops all record locks held by the process. Linux's `F_OFD_SETLK` (Open File Description locks) avoids this trap.",
    },
    xp: 45,
  },
  {
    id: "ex-sys-32",
    trackId: 2,
    lessonSlug: "apue-advanced-io-mux-locking",
    tier: "Expert",
    category: "POSIX & UNIX Systems",
    mysteryHint: {
      bn: "একটি C নেটওয়ার্ক সার্ভার ১,০০০ কানেকশন পর্যন্ত দারুণ চলছিল, কিন্তু ১,০৩০ কানেকশন আসতেই `FD_SET(fd, &readfds)`-এ স্ট্যাক করাপ্ট হয়ে ক্র্যাশ করছে এবং CPU স্পাইক করছে!",
      en: "A C network server ran smoothly up to 1,000 connections, but at 1,030 connections it corrupts the stack at `FD_SET(fd, &readfds)` and spikes CPU!",
    },
    title: {
      bn: "`select()` ১,০২৪ FD সীমা ও স্কেলেবিলিটি ট্রায়াজ!",
      en: "Triage `select()` 1024-FD Stack Corruption & Scaling",
    },
    scenario: {
      bn: "কেন ১,০২৪-এর বেশি কানেকশনে `select()` ভেঙে পড়ছে, এবং উচ্চ-কনকারেন্সি Linux সার্ভারে এর সঠিক বিকল্প কী?",
      en: "Why does `select()` break past 1,024 connections, and what is the scalable Linux replacement?",
    },
    options: [
      { bn: "TCP পোর্ট ১,০২৪-এর বেশি হতে পারে না", en: "TCP cannot accept more than 1,024 sockets" },
      { bn: "`fd_set` ফিক্সড `FD_SETSIZE` (1024) বিটম্যাপ + প্রতি কলে `O(N)` স্ক্যান; সমাধান: **`epoll`** (`O(1)` রেডি ইভেন্ট, সীমাহীন FD) বা পোর্টেবল `poll()` + বাফার মার্জ এড়াতে `readv`/`writev`", en: "`fd_set` is a fixed `FD_SETSIZE` (1024) bitmap with `O(N)` per-call scanning; migrate to **`epoll`** (`O(1)` ready events, no 1024 cap) or `poll()`, plus `readv`/`writev` for scatter-gather I/O" },
      { bn: "প্রতিটি কানেকশনের জন্য `fork()` করাই একমাত্র উপায়", en: "Forking a process per connection is the only fix" },
      { bn: "`select()`-এ টাইমআউট `0` করে দিলেই সমাধান", en: "Setting `select()` timeout to `0` fixes it" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "`fd >= 1024` হলে `FD_SET` ফিক্সড বিটম্যাপের বাইরে লিখে স্ট্যাক ওভারফ্লো ঘটায়! এছাড়া `select()` প্রতি কলে পুরো বিটম্যাপ ইউজার↔কার্নেল কপি ও স্ক্যান করে। তাই C10K+ সার্ভারে `epoll` (`kqueue` on BSD/macOS) অপরিহার্য।",
      en: "`FD_SET` writes out of bounds when `fd >= FD_SETSIZE` (1024), causing stack corruption, and `select()` rescans all FDs every call. `epoll` tracks readiness in the kernel in O(ready_events).",
    },
    xp: 55,
  },
  {
    id: "ex-sys-33",
    trackId: 2,
    lessonSlug: "apue-ipc-xsi-posix-uds-fdpass",
    tier: "Expert",
    category: "POSIX & UNIX Systems",
    title: {
      bn: "সম্পর্কহীন প্রসেসে Open File Descriptor পাস করা",
      en: "Passing an Open File Descriptor Between Unrelated Processes",
    },
    scenario: {
      bn: "একটি প্রিভিলেজ-সেপারেটেড আর্কিটেকচারে প্রিভিলেজড ব্রোকার প্রসেস একটি সকেট বা ফাইল ওপেন করে স্যান্ডবক্সড ওয়ার্কার প্রসেসকে (যেটি চাইল্ড নয়) সেই ওপেন FD-টি পাঠাতে চায়। শুধু ইন্টিজার `fd = 5` প্লেইন পাইপে পাঠালে কাজ করে না কেন, আর সঠিক POSIX উপায় কী?",
      en: "A privileged broker wants to hand an open socket/file to an unrelated sandboxed worker. Why doesn't sending the integer `5` over a pipe work, and what is the real UNIX mechanism?",
    },
    options: [
      { bn: "FD নম্বর প্রসেস-লোকাল ইনডেক্স; সঠিক উপায় হলো **Unix Domain Socket**-এ `sendmsg()` / `recvmsg()` + `SCM_RIGHTS` ancillary (control) ডেটা পাঠানো", en: "FD numbers are process-local indices; use a **Unix Domain Socket** with `sendmsg()` / `recvmsg()` and `SCM_RIGHTS` ancillary control messages" },
      { bn: "ইন্টিজার `5` পাঠালেই কাজ করে যদি `chmod 777` করা থাকে", en: "Sending integer `5` works if permissions are `777`" },
      { bn: "TCP লুপব্যাক `127.0.0.1`-এ `write()` দিয়ে FD পাঠানো যায়", en: "Send the FD over TCP loopback `127.0.0.1`" },
      { bn: "POSIX-এ সম্পর্কহীন প্রসেসে FD পাঠানো অসম্ভব", en: "POSIX forbids passing FDs between unrelated processes" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "প্রতিটি প্রসেসের নিজস্ব FD টেবিল থাকে। Unix Domain Socket-এর `SCM_RIGHTS` মেসেজ পেলে কার্নেল নিজেই রিসিভারের FD টেবিলে একটি নতুন এন্ট্রি বানিয়ে একই ওপেন ফাইল ডেসক্রিপশনে পয়েন্ট করিয়ে দেয়!",
      en: "Because FD numbers are local table indices, only the kernel can duplicate an open file description into another process—which it does via `SCM_RIGHTS` over a Unix Domain Socket.",
    },
    xp: 55,
  },
  {
    id: "ex-sys-34",
    trackId: 1,
    lessonSlug: "apue-terminals-ptys-termios",
    tier: "Practitioner",
    category: "POSIX & UNIX Systems",
    title: {
      bn: "`termios` নন-ক্যাননিকাল মোড ও PTY (SSH/tmux)",
      en: "`termios` Non-Canonical Mode & PTYs (SSH/tmux)",
    },
    scenario: {
      bn: "তুমি C-তে একটি CLI পাসওয়ার্ড প্রম্পট ও `vim`-এর মতো কী-বাই-কী এডিটর বানাচ্ছ। কেন সাধারণ `read(STDIN_FILENO, ...)` এন্টার চাপার আগে রিটার্ন করে না, এবং `termios`-এ কোন ফ্ল্যাগ বদলাতে হয়?",
      en: "You are building a CLI password prompt and a `vim`-like key-by-key editor in C. Why does `read(STDIN_FILENO, ...)` block until Enter, and which `termios` flags must you clear?",
    },
    options: [
      { bn: "`O_NONBLOCK` ফ্ল্যাগ সেট করলেই এন্টার ছাড়া পড়া ও ইকো বন্ধ হয়ে যায়", en: "Setting `O_NONBLOCK` disables line editing and echo" },
      { bn: "`printf` বাফার বন্ধ করলেই কী-বাই-কী ইনপুট আসে", en: "Disabling `stdout` buffering enables raw key reads" },
      { bn: "টার্মিনালে কী-বাই-কী রিড করতে রুট প্রিভিলেজ লাগে", en: "Reading single keystrokes requires root privileges" },
      { bn: "টার্মিনাল লাইন ডিসিপ্লিন ডিফল্টে **Canonical Mode** (`ICANON`) ও `ECHO` চালু রাখে — `tcsetattr()` দিয়ে `~(ICANON | ECHO)` ক্লিয়ার করতে হয় (আর SSH/tmux-এর মতো টুল ভার্চুয়াল টার্মিনাল দিতে **PTY** master/slave ব্যবহার করে)", en: "The terminal line discipline defaults to **Canonical Mode** (`ICANON`) + `ECHO` — clear `ICANON` and `ECHO` via `tcsetattr()` (and tools like SSH/tmux emulate this via **PTY** master/slave pairs)" },
    ],
    correctIndex: 3,
    explanation: {
      bn: "Canonical mode-এ কার্নেলের লাইন ডিসিপ্লিন এন্টার না চাপা পর্যন্ত লাইন এডিট ও বাফার করে। `ICANON` ও `ECHO` ক্লিয়ার করলে প্রতিটি কী-প্রেস সাথে সাথে ও গোপনে পাওয়া যায়।",
      en: "In canonical mode, the kernel line discipline buffers input until newline and echoes characters. Clearing `ICANON` and `ECHO` via `tcsetattr()` enables immediate raw keystrokes and hidden password input.",
    },
    xp: 40,
  },

  // =========================================================================
  // Group 5: Systems Internals — Donovan (6 exercises, trackId: 1)
  // =========================================================================
  {
    id: "ex-sys-35",
    trackId: 1,
    lessonSlug: "donovan-machine-structure-assembly",
    tier: "Apprentice",
    category: "Systems Internals",
    title: {
      bn: "মেশিন স্ট্রাকচার: PC, রেজিস্টার ও কন্ডিশন কোড",
      en: "Machine Structure: PC, Registers & Condition Codes",
    },
    scenario: {
      bn: "Donovan-এর মেশিন স্ট্রাকচার অনুযায়ী একটি CPU যখন অ্যাসেম্বলি প্রোগ্রামের `CMP` (Compare) এবং এরপর `JNE` (Jump if Not Equal) নির্দেশ চালায়, তখন `JNE` কীভাবে জানে যে আগের তুলনাটি অসমান ছিল?",
      en: "In classic machine architecture (Donovan), when the CPU executes `CMP` followed by `JNE` (Jump if Not Equal), how does `JNE` know the previous comparison was not equal?",
    },
    options: [
      { bn: "`JNE` নিজেই আবার RAM থেকে দুটি অপারেন্ড পড়ে তুলনা করে", en: "`JNE` re-fetches both operands from RAM and compares them" },
      { bn: "অ্যাসেম্বলার রানটাইমে `JNE`-কে জানিয়ে দেয়", en: "The assembler notifies `JNE` at runtime" },
      { bn: "`CMP` নির্দেশ CPU-র **Condition Code / Flags Register** (যেমন Zero Flag) সেট করে, এবং `JNE` সেই ফ্ল্যাগ চেক করে **Program Counter (PC)** আপডেট করে", en: "`CMP` sets bits in the CPU's **Condition Code / Flags Register** (e.g., Zero Flag), and `JNE` checks it to decide whether to update the **Program Counter (PC)**" },
      { bn: "স্ট্যাকের টপ এলিমেন্ট পপ করে চেক করে", en: "It pops the top value off the stack" },
    ],
    correctIndex: 2,
    explanation: {
      bn: "Fetch-Decode-Execute চক্রে `PC` পরের নির্দেশের ঠিকানা ধরে রাখে, আর `ALU` তুলনার ফল Condition Code/Flags রেজিস্টারে রাখে—কন্ডিশনাল ব্রাঞ্চ সেই ফ্ল্যাগ দেখেই `PC` বদলায়।",
      en: "During fetch-decode-execute, ALU comparisons set status bits in the Condition Code / Flags register; conditional jumps test those flags to either branch (modify PC) or fall through.",
    },
    xp: 20,
  },
  {
    id: "ex-sys-36",
    trackId: 1,
    lessonSlug: "donovan-two-pass-assembler",
    tier: "Practitioner",
    category: "Systems Internals",
    title: {
      bn: "ক্লাসিক অ্যাসেম্বলারের কেন Two-Pass ডিজাইন লাগে?",
      en: "Why Does a Classic Assembler Need Two Passes?",
    },
    scenario: {
      bn: "অ্যাসেম্বলি কোডের লাইন ৫-এ লেখা আছে `JMP CLEANUP`, কিন্তু `CLEANUP:` লেবেলটি ডিফাইন করা আছে লাইন ১২০-এ! সিঙ্গেল-পাস স্ক্যানে লাইন ৫-এ থাকাকালীন অ্যাসেম্বলার কেন সরাসরি চূড়ান্ত মেশিন কোড লিখতে পারে না?",
      en: "Line 5 contains `JMP CLEANUP`, while `CLEANUP:` is defined at line 120. Why can't a simple one-pass scan emit the final machine instruction at line 5?",
    },
    options: [
      { bn: "কারণ লাইন ৫-এ `JMP`-এর অপকোড MOT টেবিলে থাকে না", en: "Because `JMP`'s opcode is missing from the MOT until line 120" },
      { bn: "**Forward Reference** — `CLEANUP`-এর ঠিকানা (Location Counter মান) Pass 1 পুরো সোর্স স্ক্যান করে Symbol Table ভরার আগে জানা যায় না", en: "**Forward Reference** — `CLEANUP`'s address (Location Counter value) is unknown until Pass 1 scans the source and populates the Symbol Table" },
      { bn: "কারণ CPU ১২০ লাইনের বেশি জাম্প করতে পারে না", en: "Because CPUs cannot jump past line 120" },
      { bn: "কারণ Pass 1 শুধু কমেন্ট ডিলিট করে", en: "Because Pass 1 only strips comments" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "Forward Reference সমস্যার কারণেই Two-Pass Assembler তৈরি হয়: Pass 1-এ Location Counter (`LC`) গুনে সব লেবেলের ঠিকানা Symbol Table (ST)-এ জমা হয়; Pass 2-এ সেই ST দেখে চূড়ান্ত বাইনারি অবজেক্ট কোড তৈরি হয়।",
      en: "Forward references require knowing a symbol's address before it is defined. Pass 1 tracks the Location Counter to build the Symbol Table; Pass 2 resolves every symbol and emits machine code.",
    },
    xp: 35,
  },
  {
    id: "ex-sys-37",
    trackId: 1,
    lessonSlug: "donovan-two-pass-assembler",
    tier: "Practitioner",
    category: "Systems Internals",
    title: {
      bn: "MOT বনাম POT এবং Location Counter (`LC`)",
      en: "MOT vs POT & Location Counter (`LC`) Updates",
    },
    scenario: {
      bn: "Donovan-এর Two-Pass Assembler-এ Pass 1 চলার সময় `ADD`, `LOAD`-এর মতো মেশিন নির্দেশ এবং `USING`, `EQU`, `DS`-এর মতো অ্যাসেম্বলার ডিরেক্টিভ আলাদা দুটি টেবিলে খোঁজা হয়। এদের কাজ কী?",
      en: "During Pass 1 of Donovan's Two-Pass Assembler, machine instructions (`ADD`, `LOAD`) and assembler directives (`USING`, `EQU`, `DS`) are looked up in two distinct tables. What are they?",
    },
    options: [
      { bn: "**MOT** (Machine Op Table) মেশিন অপকোড ও নির্দেশের দৈর্ঘ্য দেয় (`LC` বাড়াতে); **POT** (Pseudo-Op Table) `EQU`/`DS`/`USING`-এর মতো ডিরেক্টিভ হ্যান্ডলার চালায় যা নিজে মেশিন নির্দেশ তৈরি করে না", en: "**MOT** (Machine Op Table) supplies opcodes and instruction lengths (to advance `LC`); **POT** (Pseudo-Op Table) dispatches directives like `EQU`/`DS`/`USING` that guide assembly without emitting CPU instructions" },
      { bn: "MOT শুধু ভ্যারিয়েবল নাম রাখে এবং POT শুধু লিঙ্কার এরর রাখে", en: "MOT stores variable names while POT stores linker errors" },
      { bn: "POT রানটাইমে CPU-র ভেতরে লোড হয়", en: "POT is loaded directly into CPU registers at runtime" },
      { bn: "MOT ও POT উভয়ই শুধু Pass 2-এ ব্যবহৃত হয়", en: "Both MOT and POT are used exclusively in Pass 2" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "Pass 1-এ MOT দেখে নির্দেশের সাইজ (`2`/`4`/`6` বাইট) যোগ করে `LC` বাড়ানো হয়, আর POT দেখে `DS` (জায়গা রিজার্ভ) বা `EQU` (কনস্ট্যান্ট অ্যাসাইন)-এর মতো সুডো-অপ প্রসেস করা হয়।",
      en: "MOT maps hardware mnemonics to binary opcodes and byte lengths so Pass 1 can advance `LC`; POT maps pseudo-ops (`DS`, `DC`, `EQU`, `START`, `END`) to assembler routines.",
    },
    xp: 35,
  },
  {
    id: "ex-sys-38",
    trackId: 1,
    lessonSlug: "donovan-table-processing-hashing",
    tier: "Practitioner",
    category: "Systems Internals",
    mysteryHint: {
      bn: "একটি Open-Addressing (Linear Probing) সিম্বল টেবিল থেকে মাঝখানের একটি কী ডিলিট করে স্লটটিকে `EMPTY` করে দেওয়ার পর, টেবিলে থাকা অন্য বৈধ সিম্বলগুলো হঠাৎ `NOT FOUND` দেখাতে শুরু করেছে!",
      en: "After deleting a key from an Open-Addressing (Linear Probing) symbol table by marking its slot `EMPTY`, other existing symbols suddenly start returning `NOT FOUND`!",
    },
    title: {
      bn: "হ্যাশ টেবিল ডিলিশন: Probe Chain ভাঙার বাগ!",
      en: "Triage a Broken Open-Addressing Probe Chain",
    },
    scenario: {
      bn: "`K1` ও `K2` একই বাকেটে কলিশন করে পরপর স্লট ৫ ও ৬-এ বসেছিল। স্লট ৫-এর `K1` মুছে `EMPTY` বসালে `K2` আর খুঁজে পাওয়া যায় না কেন, এবং সঠিক সমাধান কী?",
      en: "`K1` and `K2` collided into slots 5 and 6. Why does marking slot 5 `EMPTY` break lookups for `K2`, and what is the fix?",
    },
    options: [
      { bn: "হ্যাশ ফাংশনটি র‍্যান্ডম সংখ্যা দিচ্ছে", en: "The hash function is non-deterministic" },
      { bn: "টেবিলের সাইজ জোড় সংখ্যা হওয়ায় `K2` হারিয়ে গেছে", en: "Even table size erased `K2`" },
      { bn: "Linear Probing-এ কখনোই ডিলিট করা সম্ভব নয়", en: "Deletion is impossible in linear probing" },
      { bn: "লুকআপ `EMPTY` দেখলেই থেমে যায়, তাই `K2`-এ পৌঁছায় না — ডিলিটেড স্লটে **`TOMBSTONE` (`DELETED`)** মার্কার বসাতে হয় যেন সার্চ এগিয়ে যায় (এবং লোড ফ্যাক্টর বাড়লে রিহ্যাশ করো)", en: "Lookup stops at the first `EMPTY` slot and misses `K2` — mark deleted slots with a **`TOMBSTONE` (`DELETED`)** sentinel so probes continue (and rehash periodically)" },
    ],
    correctIndex: 3,
    explanation: {
      bn: "Open Addressing-এ প্রতিটি কী-এর প্রোব চেইন অটুট রাখতে ডিলিটেড স্লটকে `EMPTY` না করে `TOMBSTONE` চিহ্নিত করতে হয়: সার্চ `TOMBSTONE` টপকে যায়, আর নতুন ইনসার্ট সেখানে বসতে পারে।",
      en: "Replacing a deleted entry with `EMPTY` prematurely terminates probe chains for collided keys behind it. Using a `TOMBSTONE` marker preserves lookup correctness while allowing future inserts to reuse the slot.",
    },
    xp: 45,
  },
  {
    id: "ex-sys-39",
    trackId: 1,
    lessonSlug: "donovan-macros-loaders-linkers-modern",
    tier: "Practitioner",
    category: "Systems Internals",
    title: {
      bn: "স্ট্যাটিক লিঙ্কারের Relocation প্রক্রিয়া",
      en: "Static Linker Symbol Resolution & Relocation",
    },
    scenario: {
      bn: "`main.c` থেকে `utils.c`-এর `compute()` ফাংশন কল করা হয়েছে। `main.o` তৈরি হওয়ার সময় কম্পাইলার `compute()`-এর ঠিকানা জানে না। লিঙ্কার (`ld`) কীভাবে দুটি `.o` ফাইল জোড়া লাগিয়ে কার্যকর এক্সিকিউটেবল বানায়?",
      en: "`main.c` calls `compute()` defined in `utils.c`. When compiling `main.o`, the address of `compute()` is unknown. How does the static linker (`ld`) produce a working executable?",
    },
    options: [
      { bn: "লিঙ্কার সব `.c` ফাইল আবার নতুন করে কম্পাইল করে", en: "The linker recompiles all `.c` source files from scratch" },
      { bn: "কম্পাইলার অনুমান করে একটি র‍্যান্ডম ঠিকানা বসিয়ে দেয়", en: "The compiler guesses a random address" },
      { bn: "কম্পাইলার `main.o`-তে প্লেসহোল্ডার (`0`) + **Relocation Entry** রাখে; লিঙ্কার সব সেকশন মার্জ করে `compute()`-এর চূড়ান্ত ঠিকানা বের করে ওই প্লেসহোল্ডারটি প্যাচ করে দেয়", en: "The compiler emits a placeholder (`0`) + **Relocation Entry** in `main.o`; the linker merges sections, resolves `compute()`'s final address, and patches the placeholder" },
      { bn: "OS রানটাইমে সোর্স কোড পড়ে ঠিকানা বের করে", en: "The OS parses the C source at runtime" },
    ],
    correctIndex: 2,
    explanation: {
      bn: "Donovan-এর Relocation ধারণাটিই আধুনিক ELF লিঙ্কারের ভিত্তি: অ্যাসেম্বলার/কম্পাইলার আনরিজলভড রেফারেন্সের জন্য Relocation Table এন্ট্রি দেয়, আর লিঙ্কার Symbol Resolution + Relocation করে ফাইনাল বাইনারি প্যাচ করে।",
      en: "Static linking has two phases: Symbol Resolution (matching undefined references in `.o` files to definitions) and Relocation (merging sections and patching placeholder offsets using relocation entries).",
    },
    xp: 40,
  },
  {
    id: "ex-sys-40",
    trackId: 1,
    lessonSlug: "donovan-macros-loaders-linkers-modern",
    tier: "Expert",
    category: "Systems Internals",
    mysteryHint: {
      bn: "একটি প্রোগ্রামে `printf()` প্রথমবার কল করতে ~৫,০০০ সাইকেল লাগল, কিন্তু দ্বিতীয়বার থেকে মাত্র ~৩০ সাইকেলে চলছে! আর `libc.so`-এর `.text` সেকশন ১০০টি প্রসেস মিলে RAM-এ মাত্র একবারই লোড আছে!",
      en: "The very first call to `printf()` takes ~5,000 cycles, while every subsequent call takes ~30 cycles — and `libc.so`'s `.text` code is shared in RAM across 100 processes!",
    },
    title: {
      bn: "ELF ডাইনামিক লিঙ্কিং: PIC, GOT ও PLT Lazy Binding!",
      en: "Triage ELF Dynamic Linking: PIC, GOT & PLT Lazy Binding",
    },
    scenario: {
      bn: "কীভাবে ১০০টি প্রসেস `libc.so`-এর কোড মডিফাই না করেই আলাদা অ্যাড্রেসে শেয়ার করে, এবং কেন প্রথম `printf()` কলটি ধীর কিন্তু পরেরগুলো এত দ্রুত?",
      en: "How do 100 processes share `libc.so` read-only at different virtual addresses, and why is only the first `printf()` call slow?",
    },
    options: [
      { bn: "CPU প্রথম কলটি হার্ডওয়্যার ডিস্কে ক্যাশ করে রাখে", en: "The CPU caches the first call on SSD" },
      { bn: "**PIC + PLT/GOT Lazy Binding** — শেয়ার্ড কোড read-only থাকে, প্রসেস-প্রতি প্রাইভেট **GOT** এন্ট্রি প্রথম কলে **PLT** হয়ে ডাইনামিক লিঙ্কার (`ld-linux.so`) দিয়ে রিজলভ হয়; পরের কলগুলো সরাসরি GOT পয়েন্টার দিয়ে জাম্প করে", en: "**PIC + PLT/GOT Lazy Binding** — shared `.text` stays read-only while per-process **GOT** entries resolve via **PLT** → `ld-linux.so` on first call; subsequent calls jump straight through the patched GOT" },
      { bn: "স্ট্যাটিক লিঙ্কার প্রোগ্রাম চলার সময় বাইনারি রিকম্পাইল করে", en: "The static linker recompiles the binary on the second call" },
      { bn: "প্রথম কলে `printf()` ডিস্ক ফরম্যাট করে", en: "The first `printf()` initializes disk partitions" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "Position-Independent Code (PIC)-এ `.text` সেকশন কখনো প্যাচ করা হয় না—তাই সব প্রসেস তা RAM-এ শেয়ার করতে পারে। প্রতিটি প্রসেসের নিজস্ব GOT (Global Offset Table) থাকে, আর PLT প্রথম কলে Lazy Binding করে GOT-এ আসল `printf` ঠিকানা বসিয়ে দেয়!",
      en: "PIC keeps `.text` immutable and shareable across processes by indirecting external calls through a per-process GOT. Lazy binding via the PLT invokes `ld-linux.so` only on the first call, patching the GOT for O(1) direct jumps afterward.",
    },
    xp: 60,
  },
];
