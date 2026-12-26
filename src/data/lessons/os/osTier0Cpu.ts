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

export const OS_TIER0_LESSONS: LessonData[] = [
  // =========================================================================
  // LESSON 101: ostep-os-intro-three-pieces
  // =========================================================================
  {
    slug: "ostep-os-intro-three-pieces",
    stageId: 2,
    order: 101,
    osCurriculumTier: 0,
    codeMode: "tri-lang",
    title: t(
      "অপারেটিং সিস্টেমের ৩টি সহজ টুকরো: Virtualization, Concurrency ও Persistence",
      "Operating Systems in Three Easy Pieces: Virtualization, Concurrency & Persistence",
    ),
    shortTitle: t("OS-এর ৩টি সহজ টুকরো", "OS: Three Easy Pieces"),
    summary: t(
      "একটি মাত্র CPU ও RAM কীভাবে শত শত প্রোগ্রামের জন্য আলাদা আলাদা ভার্চুয়াল কম্পিউটারের মায়া তৈরি করে (Virtualization), একাধিক থ্রেড একসাথে কাজ করতে গিয়ে কেন `counter++` ভেঙে পড়ে (Concurrency), এবং বিদ্যুৎ চলে গেলেও ডেটা কীভাবে নিরাপদ থাকে (Persistence) — সাথে OS-এর ডিজাইন লক্ষ্য ও ইতিহাস।",
      "How a single CPU and pool of RAM weave the illusion of private virtual machines for hundreds of programs (Virtualization), why `counter++` breaks when two threads race (Concurrency), and how data survives power loss on disk/SSD (Persistence) — plus core OS design goals and history.",
    ),
    readMinutes: 18,
    difficulty: "Beginner",
    prerequisites: [],
    whyItMatters: t(
      "ওয়েব সার্ভার হ্যাং করলে, কন্টেইনার মেমোরি লিমিট খেয়ে মরলে, কিংবা মাল্টিথ্রেডেড কোডে মাঝে মাঝে ভুল উত্তর এলে — সব সমস্যার শিকড় লুকিয়ে থাকে OS-এর এই তিনটি স্তম্ভে। আগে না বুঝলে সব বাগ মনে হবে জাদুটোনা; একবার বুঝলে প্রতিটা ক্র্যাশ ও ল্যাটেন্সি স্পাইক তুমি এক্স-রে চোখের মতো দেখতে পাবে।",
      "Whether a backend hangs under load, a container hits its memory limit, or a multi-threaded counter silently loses updates, the root cause lives inside these three pillars. Once you see how the OS manages CPU, RAM, concurrency, and disk, systems bugs stop feeling like magic.",
    ),
    mentalModel: {
      heading: t(
        "OS হলো একসাথে জাদুকর, রেফারি ও স্ট্যান্ডার্ড লাইব্রেরি",
        "The OS Is a Magician, a Referee, and a Standard Library All at Once",
      ),
      paragraphs: [
        t(
          "একটি প্রোগ্রাম যখন চলে, CPU-এর কাজটা শুনতে খুব সাধারণ (Von Neumann মডেল): মেমোরি থেকে একটি নির্দেশ আনো (fetch), বোঝো কী করতে হবে (decode), আর করে ফেলো (execute) — সেকেন্ডে কোটি কোটি বার। কিন্তু মজাটা শুরু হয় যখন তুমি একই ল্যাপটপে ব্রাউজার, কোড এডিটর, টার্মিনাল আর মিউজিক প্লেয়ার একসাথে চালাও। পেছনে বসে যে সফটওয়্যার এই পুরো অর্কেস্ট্রা চালায়, সেটিই **Operating System (OS)**।",
          "At its core, a running program follows the simple Von Neumann loop: fetch an instruction from memory, decode it, execute it, and repeat billions of times a second. The magic begins when your laptop runs a browser, editor, terminal, and music player side by side — the software orchestrating that entire show is the **Operating System (OS)**.",
        ),
        t(
          "**১. Virtualization (মায়া তৈরি):** OS একটি ফিজিক্যাল CPU-কে সময়ের টুকরো করে ভাগ করে দেয়, যাতে প্রতিটি প্রোগ্রাম ভাবে তার নিজস্ব CPU আছে। ঠিক তেমনি একই ফিজিক্যাল RAM-কে ভাগ করে প্রতিটি প্রোগ্রামকে দেয় আলাদা ব্যক্তিগত ভার্চুয়াল অ্যাড্রেস স্পেস — তাই দুটি `./mem` প্রোগ্রাম একই ঠিকানা `0x200000` প্রিন্ট করেও একে অপরের ডেটা নষ্ট করে না!",
          "**1. Virtualization (The Illusion):** By slicing physical CPU time, the OS lets each program think it owns a private processor. By mapping physical RAM frames behind virtual addresses, two copies of `./mem` can both print address `0x200000` while mutating totally independent counters!",
        ),
        t(
          "**২. Concurrency (একসাথে কাজের জটিলতা):** একই প্রোগ্রামের ভেতরে দুটি থ্রেড যখন একটাই `counter` ভ্যারিয়েবলকে `100,000` বার বাড়ায়, উত্তর `200,000` আসার কথা — কিন্তু আসে `143,012` বা `137,298`! কারণ `counter++` আসলে এক ধাপের কাজ নয়: মেমোরি থেকে রেজিস্টারে লোড, যোগ, আর আবার মেমোরিতে স্টোর — এই তিনটি ধাপের মাঝখানে থ্রেড বদলে গেলেই আপডেট হারিয়ে যায়।",
          "**2. Concurrency (Shared-State Chaos):** When two threads inside the same address space each run `counter++` 100,000 times, you expect `200,000` — yet OSTEP's run prints `143,012` and then `137,298`! Because `counter++` is actually three separate instructions (load → increment → store) that do not execute atomically.",
        ),
        t(
          "**৩. Persistence (স্থায়িত্ব):** RAM (DRAM) হলো ভোলটাইল — বিদ্যুৎ গেলে সব মুছে যায়। তাই ফাইল সিস্টেম ডিস্ক/SSD-তে ডেটা জমিয়ে রাখে। মজার কথা, CPU ও মেমোরির মতো OS প্রতিটি প্রোগ্রামকে আলাদা ব্যক্তিগত ডিস্ক দেয় না — বরং **ফাইল শেয়ার** করার জন্য বানায় (যেমন এডিটরে `main.c` লেখো, `gcc` সেটি পড়ে বাইনারি বানায়, তারপর শেল সেটি চালায়)। আর ক্র্যাশ থেকে বাঁচতে ফাইল সিস্টেম **journaling** বা **copy-on-write** ব্যবহার করে।",
          "**3. Persistence (Outliving Power Loss):** DRAM is volatile; pull the plug and everything vanishes. The OS file system manages persistent storage (HDD/SSD). Unlike CPU and RAM, it intentionally does NOT give each app a private virtual disk — files are meant to be shared (editor writes `main.c`, `gcc` compiles it, the shell runs `./main`). To survive crashes mid-write, file systems use protocols like journaling or copy-on-write.",
        ),
        t(
          "**ইতিহাস থেকে বড় শিক্ষা:** শুরুর দিকের মেইনফ্রেমে OS ছিল শুধু কিছু কমন ফাংশনের লাইব্রেরি, আর একজন মানুষ অপারেটর ব্যাচ জব চালাত। পরে **Atlas** কম্পিউটারে **system call** ও **user/kernel mode** এল, যাতে কোনো প্রোগ্রাম সরাসরি পুরো ডিস্ক পড়ে না ফেলে। মিনি-কম্পিউটার যুগে **multiprogramming** ও **UNIX** (Thompson & Ritchie) জন্ম নিল; মাঝে ৮০-এর দশকের DOS আর পুরোনো Mac OS 9 প্রটেকশন ও প্রিয়েম্পশন ভুলে পিছিয়ে গিয়েছিল — কিন্তু আজকের Linux, macOS, Windows NT, আর Android সব সেই ক্লাসিক নীতিগুলোই বুকে ধরে আছে!",
          "**Lessons From History:** Early batch systems treated the OS as just a helper library while human operators queued jobs. The Atlas pioneered **system calls** and dual **user/kernel modes** so apps could not freely raid hardware. The minicomputer era birthed **multiprogramming** and **UNIX** (Thompson & Ritchie, borrowing cleanly from Multics without its second-system bloat). After a brief PC detour (DOS lacked memory protection; Mac OS 9 lacked preemption), modern Linux, macOS, Windows NT, and Android all carry those hard-won principles forward.",
        ),
      ],
      analogy: t(
        "ভাবো একটা বিশাল রেস্টুরেন্ট: একজনই হেড শেফ (CPU), একটাই স্টোররুম (RAM), আর একটা বড় প্যান্ট্রি-খাতা (Disk)। ম্যানেজার (OS) এমন নিপুণভাবে শেফের সময় ভাগ করে, প্রতিটা টেবিলকে আলাদা মেনু-নম্বর দেয়, কিচেনে দুজন সহকারী যেন একই পাত্রে ভুল নুন না দেয় তা সামলায়, আর খাতায় লেখা হিসাব পাকা করে রাখে — যাতে প্রতিটা কাস্টমার ভাবে পুরো রেস্টুরেন্টটাই শুধু তার জন্য চলছে!",
        "Picture a bustling restaurant with one master chef (CPU), one prep counter (RAM), and one ledger safe (disk). The manager (OS) time-slices the chef, isolates each table's order slip, prevents two cooks from overwriting the same soup order, and locks receipts in the safe — so every diner feels like the entire restaurant exists just for them.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "OSTEP-এর `threads.c` প্রোগ্রামে দুটি থ্রেড একটি গ্লোবাল `counter`-এ `counter++` চালায়। যদি `loops = 1000` দাও, অনেক সময় ঠিক `2000` আসে। কিন্তু `loops = 100000` দিলে প্রতিবার আলাদা আলাদা ভুল উত্তর (যেমন `143012`, `137298`) আসে কেন?",
        "In OSTEP's `threads.c`, two threads run `counter++` on a shared global. With `loops = 1000` you often see `2000`, yet with `loops = 100000` you get different wrong totals like `143012` and `137298`. Why?",
      ),
      answer: t(
        "`loops = 1000` এত দ্রুত শেষ হয় যে প্রথম থ্রেডটি নিজের টাইম-স্লাইস শেষ করার আগেই পুরো লুপ শেষ করে ফেলে! কিন্তু `100,000` লুপের মাঝখানে OS টাইমার ইন্টারাপ্ট দিয়ে থ্রেড বদলে দেয় — আর `load → add → store` তিনটি ধাপের মাঝখানে সুইচ পড়লেই একটি ইনক্রিমেন্ট নীরবে হারিয়ে যায়।",
        "With `loops = 1000`, thread 1 often finishes before a timer interrupt preempts it. With `100,000` iterations, preemption hits mid-way between the three non-atomic steps (`load → add → store`), silently clobbering updates.",
      ),
    },
    visualizerId: "architecture-layers",
    visualizerIntro: t(
      "অ্যাপ্লিকেশন থেকে সিস্টেম কল (syscall) হয়ে OS কার্নেল, তারপর হার্ডওয়্যার — নিচের লেয়ার ডায়াগ্রামে দেখে নাও user mode ও kernel mode-এর সীমারেখা কোথায় থাকে।",
      "Trace how an application crosses the syscall boundary into the OS kernel before touching CPU, RAM, or disk hardware below.",
    ),
    codeExample: {
      title: t(
        "একটি ছোট প্রোগ্রামেই OS-এর ৩টি স্তম্ভ (PID + Virtual Address + Concurrency Race + Persistence)",
        "All Three Easy Pieces in One Program (PID + Virtual Address + Race + Persistence)",
      ),
      description: t(
        "তিন ভাষাতেই একই পরীক্ষা: (১) হিপ ভ্যারিয়েবলের ভার্চুয়াল ঠিকানা ও PID প্রিন্ট করা, (২) সিঙ্ক ছাড়া দুটি থ্রেডে `counter++` চালিয়ে রেস কন্ডিশন দেখা, আর (৩) ফাইলে লিখে ফ্লাশ/sync করা। C, Rust ও C# ট্যাবে তুলনা করে দেখো!",
        "The same three-pillar experiment in C17, Rust, and C#: (1) print PID & heap virtual address, (2) race two unsynchronized threads (or notice how Rust stops you at compile time!), and (3) persist a line to disk with flush/sync.",
      ),
      c: {
        code: `#define _POSIX_C_SOURCE 200809L
#include <fcntl.h>
#include <pthread.h>
#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>

static volatile int counter = 0;
static const int LOOPS = 100000;

static void *worker(void *arg) {
    (void)arg;
    for (int i = 0; i < LOOPS; i++) {
        counter++; // 3 non-atomic steps: load, add, store -> DATA RACE!
    }
    return NULL;
}

int main(void) {
    // 1. Virtualization (CPU & Memory): private PID & virtual address
    int *p = malloc(sizeof *p);
    if (!p) return 1;
    *p = 42;
    printf("[Virt] PID=%d, heap ptr=%p, *p=%d\\n", (int)getpid(), (void *)p, *p);
    free(p);

    // 2. Concurrency: two threads racing on shared counter
    pthread_t t1, t2;
    pthread_create(&t1, NULL, worker, NULL);
    pthread_create(&t2, NULL, worker, NULL);
    pthread_join(t1, NULL);
    pthread_join(t2, NULL);
    printf("[Conc] expected=%d, actual=%d\\n", LOOPS * 2, counter);

    // 3. Persistence: write + fsync to survive crash
    int fd = open("ostep_demo.txt", O_WRONLY | O_CREAT | O_TRUNC | O_CLOEXEC, 0644);
    if (fd < 0) { perror("open"); return 1; }
    const char msg[] = "hello persistence\\n";
    if (write(fd, msg, sizeof msg - 1) != (ssize_t)(sizeof msg - 1)) {
        perror("write"); close(fd); return 1;
    }
    fsync(fd);
    close(fd);
    unlink("ostep_demo.txt");
    printf("[Pers] wrote & fsynced %zu bytes\\n", sizeof msg - 1);
    return 0;
}`,
        note: t(
          "দুইবার রান করো: `[Conc] actual=` প্রতিবার বদলে যেতে পারে (আর `-fsanitize=thread` দিলে সাথে সাথে data race ধরে দেবে)। `fsync(fd)` ছাড়া ডেটা শুধু RAM পেজ ক্যাশে থাকে।",
          "Run twice: `[Conc] actual=` varies unpredictably (and `-fsanitize=thread` flags the race immediately). Without `fsync(fd)`, bytes may sit only in the volatile RAM page cache.",
        ),
        runCmd: "gcc -Wall -Wextra -std=c17 -pthread three_pieces.c -o three_pieces && ./three_pieces",
      },
      rust: {
        code: `use std::fs::{self, File};
use std::io::Write;
use std::sync::atomic::{AtomicI32, Ordering};
use std::sync::Arc;
use std::thread;

fn main() {
    // 1. Virtualization: Rust runs on the same OS virtual address space
    let boxed = Box::new(42);
    println!("[Virt] PID={}, heap ptr={:p}, val={}",
             std::process::id(), &*boxed, boxed);

    // 2. Concurrency: Rust REFUSES unsynchronized shared mut int at compile time!
    // We must explicitly pick AtomicI32 or Mutex<i32>.
    let counter = Arc::new(AtomicI32::new(0));
    let loops = 100_000;
    let c1 = Arc::clone(&counter);
    let c2 = Arc::clone(&counter);
    let h1 = thread::spawn(move || {
        for _ in 0..loops { c1.fetch_add(1, Ordering::Relaxed); }
    });
    let h2 = thread::spawn(move || {
        for _ in 0..loops { c2.fetch_add(1, Ordering::Relaxed); }
    });
    h1.join().unwrap();
    h2.join().unwrap();
    println!("[Conc] expected={}, actual={}", loops * 2, counter.load(Ordering::Relaxed));

    // 3. Persistence: write_all + sync_all (calls fsync under the hood)
    let path = "ostep_demo_rs.txt";
    let mut file = File::create(path).unwrap();
    file.write_all(b"hello persistence\\n").unwrap();
    file.sync_all().unwrap();
    drop(file);
    let _ = fs::remove_file(path);
    println!("[Pers] wrote & synced 18 bytes");
}`,
        note: t(
          "খেয়াল করো: C তোমাকে চুপচাপ `counter++` রেস করতে দেয়, কিন্তু Rust-এর borrow checker `Send + Sync` নিয়মের কারণে কম্পাইল-টাইমেই সেটি আটকে দেয় — বাধ্য করে `AtomicI32` বা `Mutex` নিতে।",
          "Notice the contrast: C lets `counter++` silently race, whereas Rust refuses to compile unsynchronized shared mutation and forces `AtomicI32` or `Mutex`.",
        ),
        runCmd: "rustc -O three_pieces.rs -o three_pieces_rs && ./three_pieces_rs",
      },
      csharp: {
        code: `using System;
using System.IO;
using System.Threading.Tasks;

// 1. Virtualization: OS still gives .NET a private PID & virtual address space
Console.WriteLine($"[Virt] PID={Environment.ProcessId}");

// 2. Concurrency: plain counter++ still races even in managed C#!
int counter = 0;
const int loops = 100_000;
var t1 = Task.Run(() => { for (int i = 0; i < loops; i++) counter++; });
var t2 = Task.Run(() => { for (int i = 0; i < loops; i++) counter++; });
await Task.WhenAll(t1, t2);
Console.WriteLine($"[Conc] expected={loops * 2}, actual={counter} (race!)");

// 3. Persistence: flush(flushToDisk: true) invokes fsync / FlushFileBuffers
const string path = "ostep_demo_cs.txt";
using (var fs = new FileStream(path, FileMode.Create, FileAccess.Write)) {
    byte[] data = "hello persistence\\n"u8.ToArray();
    fs.Write(data);
    fs.Flush(flushToDisk: true);
}
File.Delete(path);
Console.WriteLine("[Pers] wrote & flushed 18 bytes to disk");`,
        note: t(
          "ম্যানেজড রানটাইম ও GC থাকা সত্ত্বেও `counter++` C#-এও রেস করে! ঠিক করতে হলে `Interlocked.Increment(ref counter)` বা `lock` দরকার। আর `Flush(true)` মানেই OS-এ `fsync`/`FlushFileBuffers`।",
          "Even with a managed runtime and GC, plain `counter++` still races in C#! Fix it with `Interlocked.Increment(ref counter)` or `lock`. Calling `Flush(true)` triggers OS `fsync`/`FlushFileBuffers`.",
        ),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: t("তিনটি স্তম্ভ, একটাই লক্ষ্য", "Three Pillars, One Goal"),
        detail: t(
          "Virtualization (CPU ও Memory), Concurrency (থ্রেড ও ইন্টারাপ্টের নিরাপত্তা), আর Persistence (ডিস্ক/ফাইল সিস্টেম) — এই তিনটিই পুরো OSTEP বইয়ের মেরুদণ্ড।",
          "Virtualization (CPU & Memory), Concurrency (correctness under interleaving), and Persistence (reliable storage) form the spine of operating systems.",
        ),
      },
      {
        title: t("সিস্টেম কল ≠ সাধারণ ফাংশন কল", "System Call ≠ Regular Procedure Call"),
        detail: t(
          "সাধারণ কল একই প্রিভিলেজ লেভেলে ঘোরে; সিস্টেম কল `trap` দিয়ে হার্ডওয়্যার প্রিভিলেজ **user mode → kernel mode**-এ তোলে, কাজ শেষে `return-from-trap` দিয়ে ফিরিয়ে আনে।",
          "A procedure call stays in user mode; a system call traps into **kernel mode** with full hardware privilege and comes back via `return-from-trap`.",
        ),
      },
      {
        title: t("`volatile` কোনো লক নয়", "`volatile` Is Not Thread Synchronization"),
        detail: t(
          "`volatile` শুধু কম্পাইলার অপ্টিমাইজেশন থামায় — `load → add → store` কে অ্যাটমিক করে না। ঠিক করতে mutex বা atomic লাগে।",
          "`volatile` only stops compiler register caching; it does NOT make `load → add → store` atomic. Use a mutex or atomic operation.",
        ),
      },
      {
        title: t("OS-এর মূল ডিজাইন লক্ষ্যগুলো পরস্পরের টানাটানিতে থাকে", "Design Goals Always Trade Off"),
        detail: t(
          "সহজ অ্যাবস্ট্রাকশন, কম ওভারহেড (হাই পারফরম্যান্স), প্রটেকশন/আইসোলেশন, নির্ভরযোগ্যতা, ও শক্তি সাশ্রয় — কোনো সিস্টেমেই সবকটি ১০০% বিনামূল্যে মেলে না।",
          "Clean abstraction, low overhead, strong isolation, reliability, and energy efficiency always involve engineering trade-offs.",
        ),
      },
    ],
    tradeoffs: [
      {
        label: t("Memory Virtualization", "Memory Virtualization"),
        c: t("সরাসরি `%p` দিয়ে ভার্চুয়াল ঠিকানা দেখা যায়", "Virtual addresses visible directly via `%p`"),
        rust: t("একই ভার্চুয়াল স্পেস, তবে ownership ও safe pointer", "Same OS virtual space, wrapped in ownership rules"),
        csharp: t("একই OS VM-এর ওপর CLR ও GC ম্যানেজড হিপ বসে", "CLR & GC heap sit on top of the same OS virtual space"),
      },
      {
        label: t("Data Race Protection", "Data Race Protection"),
        c: t("ডিফল্টে কোনো বাধা নেই (নীরব UB)", "No compile-time guard (silent UB)"),
        rust: t("কম্পাইল-টাইমেই data race নিষিদ্ধ (`Send`/`Sync`)", "Data races rejected at compile time (`Send`/`Sync`)"),
        csharp: t("কম্পাইল হয়, তাই `lock` বা `Interlocked` নিজের দায়িত্ব", "Compiles cleanly; must use `lock` or `Interlocked`"),
      },
      {
        label: t("Syscall / Persistence", "Syscall / Persistence"),
        c: t("সরাসরি `open`/`write`/`fsync` POSIX কল", "Direct `open`/`write`/`fsync` POSIX calls"),
        rust: t("`std::fs::File::sync_all()` যা `fsync` ডাকে", "`std::fs::File::sync_all()` wraps `fsync`"),
        csharp: t("`FileStream.Flush(flushToDisk: true)`", "`FileStream.Flush(flushToDisk: true)`"),
      },
    ],
    quiz: [
      {
        id: "os-t0-l1-q1",
        question: t(
          "একটি সিঙ্গেল-কোর মেশিনে দুটি `./mem` প্রোগ্রাম একসাথে চালালে (ASLR বন্ধ থাকলে) দুটোই `malloc` থেকে ঠিকানা `0x200000` পায়, কিন্তু `*p` বাড়ালে একে অপরের মান নষ্ট করে না। কেন?",
          "Two copies of `./mem` run together on one machine (with ASLR disabled). Both print `0x200000` from `malloc()`, yet incrementing `*p` in one never changes the other. Why?",
        ),
        options: [
          t("প্রতিটি প্রোগ্রাম একই RAM সেল ব্যবহার করে কিন্তু OS আলাদা সময় অনুযায়ী মান অদলবদল করে দেয়", "Both share one physical RAM cell and the OS copies it back and forth on timer ticks"),
          t("কম্পাইলার দ্বিতীয় প্রোগ্রামটির ভ্যারিয়েবলকে CPU রেজিস্টারে লুকিয়ে রাখে", "The compiler hides the second process's variable inside CPU registers"),
          t("প্রতিটি প্রোগ্রামের নিজস্ব private virtual address space আছে; OS সেগুলোকে আলাদা ফিজিক্যাল RAM-এ ম্যাপ করে", "Each process has a private virtual address space mapped onto separate physical RAM frames"),
          t("`malloc` সবসময় ডিস্ক ফাইল থেকে ঠিকানা দেয়", "`malloc` returns disk offsets instead of RAM addresses"),
        ],
        correctIndex: 2,
        explanation: t(
          "এটাই Virtualizing Memory (OSTEP Ch 2.2): প্রতিটি প্রসেসের `0x200000` একটি ভার্চুয়াল ঠিকানা, যা OS ও হার্ডওয়্যার আলাদা ফিজিক্যাল ঠিকানায় অনুবাদ করে।",
          "That is Virtualizing Memory (OSTEP §2.2): each process sees `0x200000` inside its own virtual address space, mapped to distinct physical memory.",
        ),
      },
      {
        id: "os-t0-l1-q2",
        question: t(
          "OSTEP-এর `threads.c` প্রোগ্রামে `volatile int counter = 0;` থাকা সত্ত্বেও `loops = 100000` দিলে কেন `Final value: 143012` আসে?",
          "Why does OSTEP's `threads.c` print `Final value: 143012` for `loops = 100000` even though `counter` is declared `volatile int`?",
        ),
        options: [
          t("`counter++` তিনটি আলাদা মেশিন নির্দেশ (load, add, store) হিসেবে চলে; এগুলোর মাঝখানে থ্রেড বদলে গেলে আপডেট হারায়", "`counter++` executes as three non-atomic instructions (load, add, store); preemption between them loses updates"),
          t("`volatile` ভ্যারিয়েবল ১০০,০০০-এর পরে ওভারফ্লো হয়ে যায়", "`volatile` variables overflow after 100,000"),
          t("OS দুটি থ্রেডকে আলাদা ভার্চুয়াল মেমোরিতে রাখে তাই যোগফল আলাদা হয়", "Threads live in separate virtual address spaces, so they increment different copies"),
          t("`pthread_join` একটি থ্রেডকে পুরোপুরি চালু হওয়ার আগেই বন্ধ করে দেয়", "`pthread_join` kills one thread before it finishes"),
        ],
        correctIndex: 0,
        explanation: t(
          "থ্রেড একই অ্যাড্রেস স্পেস শেয়ার করে! `volatile` অ্যাটমিসিটি দেয় না — `load → increment → store` অ্যাটমিক না হওয়ায় রেস কন্ডিশন হয় (OSTEP §2.3)।",
          "Threads share the same address space! `volatile` does not provide atomicity — interleaving `load → increment → store` drops updates (OSTEP §2.3).",
        ),
      },
      {
        id: "os-t0-l1-q3",
        question: t(
          "একটি সাধারণ লাইব্রেরি ফাংশন কল (`strlen()`) এবং একটি সিস্টেম কল (`write()`) এর মধ্যে সবচেয়ে মূল হার্ডওয়্যার পার্থক্য কোনটি?",
          "What is the fundamental hardware difference between a regular library call (`strlen()`) and a system call (`write()`)?",
        ),
        options: [
          t("লাইব্রেরি কল কখনো স্ট্যাক ব্যবহার করে না", "Library calls never touch the stack"),
          t("সিস্টেম কল সবসময় Python ইন্টারপ্রেটারে চলে", "System calls run inside an interpreter"),
          t("সিস্টেম কল কোনো আর্গুমেন্ট নিতে পারে না", "System calls cannot accept arguments"),
          t("সিস্টেম কল `trap` নির্দেশ দিয়ে কন্ট্রোল OS-এ পাঠায় এবং একই সাথে প্রিভিলেজ user mode থেকে kernel mode-এ বাড়ায়", "A system call executes a trap instruction that jumps into the OS while raising hardware privilege from user mode to kernel mode"),
        ],
        correctIndex: 3,
        explanation: t(
          "OSTEP §2.6 (Beyond Libraries: Protection): এই প্রিভিলেজ পরিবর্তনই নিশ্চিত করে যে সাধারণ অ্যাপ সরাসরি পুরো ডিস্ক বা অন্য প্রসেসের মেমোরি ছুঁতে পারবে না।",
          "OSTEP §2.6 (Beyond Libraries: Protection): raising hardware privilege via `trap` lets the kernel safely enforce protection boundaries.",
        ),
      },
      {
        id: "os-t0-l1-q4",
        question: t(
          "CPU ও RAM-এর মতো OS কেন প্রতিটি অ্যাপ্লিকেশনকে আলাদা ব্যক্তিগত 'virtual disk' দেয় না?",
          "Why does the OS NOT give every application its own completely private virtual disk the way it virtualizes CPU and RAM?",
        ),
        options: [
          t("একটা মেশিনে একসাথে শুধু একটা ফাইল খোলা যায়", "A machine can only open one file at a time"),
          t("ব্যবহারকারীরা ও প্রোগ্রামগুলো প্রায়ই একই ফাইল শেয়ার করে (যেমন এডিটর `main.c` লেখে, `gcc` পড়ে, শেল `./main` চালায়)", "Users and programs routinely share files (e.g., editor creates `main.c`, `gcc` compiles it, shell executes `./main`)"),
          t("ডিস্ক ভোলটাইল মেমোরি, তাই শেয়ার না করলে মুছে যায়", "Disks are volatile unless shared"),
          t("হার্ড ডিস্কে ঠিকানা রাখার কোনো নিয়ম নেই", "Disks cannot store addresses"),
        ],
        correctIndex: 1,
        explanation: t(
          "OSTEP §2.4: ফাইল সিস্টেমের আসল শক্তিই হলো স্থায়ী তথ্যকে একাধিক প্রসেসের মধ্যে নিরাপদে শেয়ার করা — আইসোলেশন হয় পারমিশনের মাধ্যমে, আলাদা ডিস্ক বানিয়ে নয়।",
          "OSTEP §2.4: persistence is designed for sharing durable data across processes (with permission checks), not duplicating separate virtual disks per app.",
        ),
      },
    ],
    furtherReading: [
      {
        title: "Operating Systems: Three Easy Pieces (OSTEP)",
        author: "Remzi H. Arpaci-Dusseau & Andrea C. Arpaci-Dusseau",
        section: t(
          "Ch 2: Introduction to Operating Systems — §2.1–2.7 (বই পৃ. ৩–১৯; PDF `01_intro.pdf` পৃ. ১–১৭)",
          "Ch 2: Introduction to Operating Systems — §2.1–2.7 (book pp. 3–19; PDF `01_intro.pdf` pp. 1–17)",
        ),
        isFree: true,
        url: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
      },
      {
        title: "Computer Systems: A Programmer's Perspective (CS:APP)",
        author: "Randal E. Bryant & David R. O'Hallaron",
        section: t("Ch 1 (A Tour of Computer Systems) — OSTEP Ch 2-এ উল্লেখিত প্রাক-প্রস্তুতি", "Ch 1 (A Tour of Computer Systems) — recommended background cited in OSTEP Ch 2"),
      },
      {
        title: "The UNIX Time-Sharing System",
        author: "Dennis M. Ritchie & Ken Thompson",
        section: t("CACM Vol. 17:7 (July 1974) — OSTEP `01_intro.pdf` পৃ. ১৮ রেফারেন্স [RT74]", "CACM Vol. 17:7 (July 1974) — cited as [RT74] in OSTEP `01_intro.pdf` p. 18"),
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে: ৫টি বুনিয়াদি শব্দ", "Before You Start: 5 Core Terms"),
        intro: t(
          "OSTEP-এর পুরো যাত্রায় এই পাঁচটি শব্দ বারবার ঘুরে ফিরে আসবে।",
          "These five concepts echo across every remaining OS chapter.",
        ),
        terms: [
          { term: "Virtualization", meaning: t("একটি ফিজিক্যাল রিসোর্সকে (CPU/RAM) বহু প্রোগ্রামের জন্য সহজ ও ব্যক্তিগত ভার্চুয়াল রূপে প্রকাশ করা।", "Turning a physical resource (CPU/RAM) into a private, easier-to-use virtual copy for each process.") },
          { term: "Mechanism vs Policy", meaning: t("Mechanism বলে *কীভাবে* কাজ হবে (যেমন context switch); Policy বলে *কোনটি* আগে হবে (যেমন scheduling)।", "Mechanism answers *how* (context switch); policy answers *which* (scheduling decision).") },
          { term: "System Call (trap)", meaning: t("User mode থেকে প্রিভিলেজ বাড়িয়ে kernel mode-এ OS সেবা চাওয়ার নিয়ন্ত্রিত দরজা।", "Controlled hardware gateway from user mode into kernel mode to request OS services.") },
          { term: "Atomicity", meaning: t("একাধিক নির্দেশকে এমনভাবে চালানো যাতে মাঝপথে কেউ ঢুকে অর্ধেক-হওয়া অবস্থা না দেখে।", "Executing a sequence of operations all-or-nothing so no thread observes a half-finished state.") },
          { term: "Persistence", meaning: t("বিদ্যুৎ চলে গেলেও বা সিস্টেম ক্র্যাশ করলেও ফাইল সিস্টেমের মাধ্যমে ডেটা টিকিয়ে রাখা।", "Keeping data alive across power loss and crashes via storage devices and the file system.") },
        ],
      },
      naiveExample: {
        heading: t("নাইভ ধারণা: `volatile` দিলেই বুঝি থ্রেড-সেফ হয়ে গেল!", "Naive Code: Assuming `volatile` Fixes a Multi-Threaded Counter"),
        intro: t(
          "অনেকেইভাবে `volatile` লিখলে দুটি থ্রেড একে অপরের আপডেট দেখবে, তাই উত্তর সবসময় `200000` আসবে। চালিয়ে দেখো কী ঘটে!",
          "Many beginners assume `volatile` guarantees both threads see every increment and produce `200000`. Look at the real output.",
        ),
        lang: "c",
        code: `#include <pthread.h>
#include <stdio.h>

volatile int counter = 0; // NOT atomic!
void *worker(void *arg) {
    (void)arg;
    for (int i = 0; i < 100000; i++) counter++;
    return NULL;
}

int main(void) {
    pthread_t a, b;
    pthread_create(&a, NULL, worker, NULL);
    pthread_create(&b, NULL, worker, NULL);
    pthread_join(a, NULL);
    pthread_join(b, NULL);
    printf("Final value: %d\\n", counter);
    return 0;
}`,
        output: `Run 1 -> Final value: 143012
Run 2 -> Final value: 137298   // Lost 62,702 updates!`,
        whyItFailed: [
          t("`counter++` আসলে তিনটি আলাদা CPU নির্দেশ: `mov` (লোড) → `add` (যোগ) → `mov` (স্টোর)।", "`counter++` compiles to three CPU instructions: load → add → store."),
          t("থ্রেড A `100` লোড করে `101` বানানোর আগেই OS থ্রেড B-কে চালালে B-ও `100` লোড করে `101` লেখে — একটি ইনক্রিমেন্ট হাওয়া!", "If thread A is preempted after loading `100`, thread B also loads `100` and writes `101` — one increment vanishes."),
          t("C-তে `volatile` মেমোরি-ম্যাপড হার্ডওয়্যার রেজিস্টারের জন্য; থ্রেড সিঙ্ক্রোনাইজেশনের জন্য `_Atomic` বা `pthread_mutex_t` দরকার।", "In C, `volatile` prevents register caching for device I/O; thread safety requires `_Atomic` or `pthread_mutex_t`."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: CPU Virtualization — এক কোরে ৪টি লুপ", "Step 1: CPU Virtualization — Four Loops on One Core"),
          explain: t("OSTEP `cpu.c` (Fig 2.1): প্রতি সেকেন্ডে একবার প্রিন্ট করে; `&` দিয়ে চারটি চালালে A, B, C, D যেন সত্যিই সমান্তরালে চলছে!", "OSTEP's `cpu.c` (Fig 2.1): sleep/spin for 1 s and print. Launch four in the background and one core creates the illusion of four CPUs."),
          lang: "c",
          code: `#include <stdio.h>
#include <unistd.h>

int main(int argc, char *argv[]) {
    if (argc != 2) return 1;
    for (int i = 0; i < 4; i++) {
        sleep(1);
        printf("%s\\n", argv[1]);
        fflush(stdout);
    }
    return 0;
}`,
          output: `$ ./cpu A & ./cpu B & ./cpu C & ./cpu D &
A
B
D
C
A
B
D
C`,
          breakdown: [
            t("একটাই CPU থাকলেও OS প্রতি কয়েক মিলিসেকেন্ডে প্রসেস বদলে দেয় (time sharing)।", "Even on one physical core, the OS rapidly time-shares the CPU across all four."),
            t("দুটি প্রসেস একসাথে চলতে চাইলে *কোনটি* আগে চলবে — সেই সিদ্ধান্ত নেয় OS **scheduler policy**।", "When multiple jobs are runnable, the OS **scheduling policy** decides which runs next."),
            t("প্রসেসগুলোর আউটপুটের ক্রম (`D` আগে `C` পরে) সবসময় ফিক্সড নয়!", "Output order (`D` before `C`) is non-deterministic."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: Memory Virtualization — একই ঠিকানা, আলাদা মান", "Step 2: Memory Virtualization — Same Address, Different Data"),
          explain: t("OSTEP `mem.c` (Fig 2.3–2.4): প্রতিটি প্রসেস নিজের PID আর `malloc` পয়েন্টার প্রিন্ট করে।", "OSTEP's `mem.c` (Fig 2.3–2.4): each copy allocates an `int`, prints its PID and pointer, and increments independently."),
          lang: "c",
          code: `#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>

int main(void) {
    int *p = malloc(sizeof *p);
    *p = 0;
    printf("(%d) p points to: %p\\n", (int)getpid(), (void *)p);
    for (int i = 0; i < 3; i++) {
        sleep(1);
        *p += 1;
        printf("(%d) *p = %d\\n", (int)getpid(), *p);
    }
    free(p);
    return 0;
}`,
          output: `(24113) p points to: 0x200000   // with ASLR disabled
(24114) p points to: 0x200000
(24113) *p = 1
(24114) *p = 1`,
          breakdown: [
            t("মডার্ন Linux-এ সিকিউরিটির জন্য **ASLR** (Address Space Layout Randomization) চালু থাকে, তাই বাস্তবে ঠিকানা দুটি আলাদা দেখাতে পারে — OSTEP ফুটনোট ৫ অনুযায়ী সেটি বন্ধ করলে হুবহু `0x200000` মেলে!", "Modern Linux enables **ASLR** by default for security (OSTEP Ch 2 footnote 5); disabling it reveals identical virtual addresses like `0x200000`."),
            t("PID আলাদা বলেই OS-এর পেজ টেবিল দুজনের `0x200000`-কে আলাদা ফিজিক্যাল ফ্রেমে রাখে।", "Each PID owns separate translation tables mapping its virtual space to distinct physical frames."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: Concurrency — তিন ধাপের ফাটল বন্ধ করা", "Step 3: Concurrency — Closing the 3-Instruction Gap"),
          explain: t("একই `counter++` কে `pthread_mutex_t` দিয়ে ঘিরে দিলে আর কোনো আপডেট হারায় না।", "Wrapping `counter++` in a `pthread_mutex_t` turns the 3-step sequence into a protected critical section."),
          lang: "c",
          code: `#include <pthread.h>
#include <stdio.h>

static int counter = 0;
static pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;

static void *worker(void *arg) {
    (void)arg;
    for (int i = 0; i < 100000; i++) {
        pthread_mutex_lock(&lock);
        counter++;
        pthread_mutex_unlock(&lock);
    }
    return NULL;
}

int main(void) {
    pthread_t a, b;
    pthread_create(&a, NULL, worker, NULL);
    pthread_create(&b, NULL, worker, NULL);
    pthread_join(a, NULL);
    pthread_join(b, NULL);
    printf("Final value: %d\\n", counter);
    return 0;
}`,
          output: `Final value: 200000`,
          breakdown: [
            t("লক থাকা অবস্থায় দ্বিতীয় থ্রেডটি `counter` পড়তেই পারবে না।", "While one thread holds `lock`, the other cannot interleave into `load → add → store`."),
            t("লকের বদলে সিঙ্গেল ইন্টিজারের জন্য C11 `_Atomic int` আরও দ্রুত — পরে Concurrency টিয়ারে ডিটেইল শিখবে!", "For a single scalar counter, C11 `_Atomic int` avoids mutex overhead — covered deeply in Tier 3."),
          ],
        },
        {
          stepTitle: t("ধাপ ৪: Persistence — ফাইল সিস্টেমে স্থায়ী সংরক্ষণ", "Step 4: Persistence — Crossing Into the File System"),
          explain: t("OSTEP `io.c` (Fig 2.6): তিনটি সিস্টেম কল — `open()`, `write()`, `close()` — সাথে ক্র্যাশ সেফটির জন্য `fsync()`।", "OSTEP's `io.c` (Fig 2.6): three classic syscalls (`open`, `write`, `close`), hardened with `fsync` for crash durability."),
          lang: "c",
          code: `#include <assert.h>
#include <fcntl.h>
#include <unistd.h>

int main(void) {
    int fd = open("/tmp/file", O_WRONLY | O_CREAT | O_TRUNC, S_IRWXU);
    assert(fd > -1);
    ssize_t rc = write(fd, "hello world\\n", 12);
    assert(rc == 12);
    assert(fsync(fd) == 0);
    close(fd);
    return 0;
}`,
          output: `$ cat /tmp/file
hello world`,
          breakdown: [
            t("ড্রাইভারের জটিল স্যাট/NVMe কমান্ডের বদলে OS তোমাকে এই সরল তিনটি কল দিয়েছে — এটাই **OS as a standard library**।", "The OS hides messy HDD/SSD device-driver commands behind three clean syscalls."),
            t("পারফরম্যান্সের জন্য ফাইল সিস্টেম রাইটগুলো আগে RAM-এ বাফার করে রাখে; সত্যিই ডিস্কে পৌঁছাতে `fsync()` লাগে।", "File systems batch writes in memory for speed; `fsync()` forces durable storage."),
          ],
        },
      ],
      symbolWarning: {
        title: t("শুরুতেই যে চিহ্নগুলো বিভ্রান্ত করে", "Symbols Beginners Misread"),
        items: [
          { symbol: "volatile", context: t("C/C++ কোয়ালিফায়ার", "C/C++ qualifier"), meaning: t("থ্রেড লক নয়! শুধু কম্পাইলারকে বলে প্রতিবার মেমোরি থেকে নতুন করে পড়তে।", "NOT a lock! Only prevents compiler register caching.") },
          { symbol: "& (shell)", context: t("`./cpu A & ./cpu B &`", "`./cpu A & ./cpu B &`"), meaning: t("শেল-এ কমান্ডটিকে ব্যাকগ্রাউন্ডে চালিয়ে সঙ্গে সঙ্গে পরের কমান্ড গ্রহণ করে।", "Runs the job in the background so the shell immediately starts the next one.") },
          { symbol: "O_TRUNC", context: t("`open()` ফ্ল্যাগ", "`open()` flag"), meaning: t("ফাইল আগে থেকেই থাকলে তার পুরোনো ডেটা শূন্য বাইটে কেটে ফেলে!", "Truncates any existing file content down to 0 bytes immediately!") },
          { symbol: "S_IRWXU", context: t("`open()` পারমিশন মোড", "`open()` permission mode"), meaning: t("ফাইলের মালিকের জন্য Read + Write + Execute (`0700`)। সাধারণ ডেটা ফাইলে `0644` নিরাপদ।", "Owner Read+Write+Execute (`0700`); prefer `0644` for plain data files.") },
        ],
      },
      expressionInspector: [
        { expr: "counter++ (2 threads)", type: "int (UB)", value: "100000..200000", explanation: t("৩-ধাপের নন-অ্যাটমিক Read-Modify-Write; ডেটা রেস!", "3-step non-atomic read-modify-write; classic data race.") },
        { expr: "getpid()", type: "pid_t", value: "unique int", explanation: t("চলমান প্রসেসটির অনন্য পরিচয়পত্র (Process ID)।", "Unique identifier assigned by the OS to this running process.") },
        { expr: "open(..., O_WRONLY|O_CREAT|O_TRUNC, 0644)", type: "int (fd)", value: ">= 3 (or -1)", explanation: t("সফল হলে সবচেয়ে ছোট খালি fd দেয়; ব্যর্থ হলে `-1`।", "Lowest free fd on success; `-1` with `errno` on failure.") },
        { expr: "fsync(fd)", type: "int", value: "0 (or -1)", explanation: t("পেজ ক্যাশের ডার্টি ব্লক স্থায়ী স্টোরেজে ফ্লাশ করে।", "Flushes dirty page-cache buffers to persistent media.") },
      ],
      traps: [
        {
          title: t("`volatile` দিয়ে রেস কন্ডিশন ঠিক করার চেষ্টা", "Using `volatile` to Fix a Data Race"),
          severity: "crash",
          lang: "c",
          incorrectCode: `volatile int hits = 0;
/* Called from 4 worker threads */
void record_hit(void) { hits++; }`,
          errorOutput: `expected 400000 hits, recorded 182941 (ThreadSanitizer: data race!)`,
          correctCode: `#include <stdatomic.h>
_Atomic int hits = 0;
void record_hit(void) { atomic_fetch_add(&hits, 1); }`,
          explanation: t(
            "CPU ক্যাশ ও মাল্টিকোর ইন্টারলিভিং থামাতে `_Atomic` বা মিউটেক্স লাগে; `volatile` C-তে মেমোরি-অর্ডারিং গ্যারান্টি দেয় না।",
            "`volatile` gives zero atomicity or ordering guarantees across threads; use C11 `_Atomic` or a mutex.",
          ),
        },
        {
          title: t("অ্যাপকে সরাসরি ডিস্কে লিখতে দেওয়া (নো-প্রটেকশন মডেল)", "Treating Disk Access Like a Plain User Library"),
          severity: "security",
          lang: "c",
          incorrectCode: `/* Hypothetical DOS-era model: user app sends raw sector read */
read_disk_sector(0, secret_buf); // bypasses file permissions!`,
          errorOutput: `Security breach: any app reads /etc/shadow & other users' files`,
          correctCode: `/* Real OS: trap into kernel via open() so permissions are enforced */
int fd = open("/home/user/notes.txt", O_RDONLY);
if (fd < 0) { perror("open"); } // EACCES if unauthorized`,
          explanation: t(
            "OSTEP §2.6: ফাইল সিস্টেমকে সাধারণ লাইব্রেরি হিসেবে রাখলে গোপনীয়তা শূন্য হয়ে যায়। তাই প্রিভিলেজড কার্নেল ও সিস্টেম কল অপরিহার্য।",
            "OSTEP §2.6: without kernel privilege separation, any app could bypass permissions and read raw sectors across the whole disk.",
          ),
        },
        {
          title: t("`write()` শেষ মানেই ডেটা সেফ ধরে নেওয়া", "Assuming `write()` Survives Immediate Power Loss"),
          severity: "crash",
          lang: "c",
          incorrectCode: `int fd = open("ledger.db", O_WRONLY | O_CREAT | O_APPEND, 0600);
write(fd, tx_record, len);
close(fd);
/* Power cord pulled 200ms later! */`,
          errorOutput: `After reboot: ledger.db is 0 bytes or missing the last transaction`,
          correctCode: `if (write(fd, tx_record, len) == len && fsync(fd) == 0) {
    close(fd); // durable on storage controller (also fsync dir for new files)
}`,
          explanation: t(
            "পারফরম্যান্সের জন্য OS রাইটগুলোকে কয়েক সেকেন্ড RAM-এ জমিয়ে রাখে। গুরুত্বপূর্ণ ডেটায় `fsync()` না দিলে পাওয়ার কাট হলে ডেটা উড়ে যায়।",
            "OS page caches delay writes for batching. Financial/metadata commits require `fsync()` (plus directory fsync on creation).",
          ),
        },
        {
          title: t("`while(1)` স্পিন-ওয়েট করে CPU নষ্ট করা", "Busy-Waiting With `Spin()` Instead of Blocking"),
          severity: "perf",
          lang: "c",
          incorrectCode: `while (!file_ready()) { /* burn 100% CPU checking flag */ }`,
          errorOutput: `CPU usage pegged at 100%; battery drained; sibling tasks starved`,
          correctCode: `/* Wait via blocking syscall (e.g., read/poll/epoll) or sleep */
struct pollfd pfd = { .fd = notify_fd, .events = POLLIN };
poll(&pfd, 1, -1); // OS sleeps process until event arrives`,
          explanation: t(
            "`cpu.c`-এর `Spin(1)` ডেমোর জন্য দারুণ, কিন্তু প্রোডাকশনে ব্লক না করে স্পিন করলে CPU পুরোপুরি গরম হয় ও অন্য প্রসেস ধীর হয়।",
            "`Spin(1)` is great to demonstrate CPU virtualization, yet in production busy-waiting burns a core and starves other tasks.",
          ),
        },
      ],
      advancedDive: {
        heading: t("গভীরে: OS-এর ইতিহাস, ডিজাইন ট্রেড-অফ ও বাস্তব জগৎ", "Deep Dive: History, Design Trade-Offs & Real Kernels"),
        intro: t(
          "একটি আধুনিক OS শুধু বইয়ের থিওরি নয় — গত ৬০ বছরের ভুল ও সাফল্যের সংকলন।",
          "Modern OS kernels embody sixty years of hard-won trade-offs and recovered lessons.",
        ),
        blocks: [
          {
            title: t("Multics থেকে UNIX এবং Linux", "Multics → UNIX → Linux"),
            body: t(
              "MIT-এর **Multics** অনেক চমৎকার আইডিয়া এনেছিল, কিন্তু অতিরিক্ত জটিল হয়ে পড়ায় (Fred Brooks যাকে *second-system effect* বলেন) ঠিকমতো জমে ওঠেনি। Bell Labs-এর Ken Thompson ও Dennis Ritchie সেই আইডিয়াগুলোকে ছোট ও সরল করে **UNIX** বানান — যেখানে ছোট প্রোগ্রামগুলো পাইপ (`grep foo file | wc -l`) দিয়ে জুড়ে বড় কাজ করা যায়। পরে AT&T-এর আইনি জটিলতার মাঝে Linus Torvalds GNU টুলের সাথে মিলিয়ে **Linux** গড়ে তোলেন — যা আজ ক্লাউড সার্ভার ও Android ফোনের হৃদস্পন্দন!",
              "Multics pioneered great concepts but suffered Fred Brooks' *second-system effect*. Thompson and Ritchie distilled the best ideas into a small, C-written **UNIX** built around composable tools (`grep foo file | wc -l`). Later, Linus Torvalds paired a clean-room kernel with GNU tools to launch **Linux**, now powering cloud infrastructure and Android.",
            ),
          },
          {
            title: t("৮০-এর দশকের PC বিপর্যয় (ও প্রত্যাবর্তন)", "The 1980s PC Step Backward (and Recovery)"),
            body: t(
              "ব্যক্তিগত কম্পিউটার সস্তা হওয়ায় প্রথম দিকের **DOS**-এ মেমোরি প্রটেকশনই ছিল না — একটা ভুল প্রোগ্রাম পুরো সিস্টেম ক্র্যাশ করাতে পারত! পুরোনো **Mac OS (v9 ও আগে)** cooperative scheduling ব্যবহার করত, তাই একটা infinite loop পুরো মেশিন জমিয়ে দিত। পরে Windows NT, UNIX-ভিত্তিক macOS (NeXTStep), এবং Linux-ভিত্তিক Android আবার সেই ৭০-এর দশকের মিনি-কম্পিউটার নিরাপত্তা ফিরিয়ে এনেছে।",
              "Early cheap PCs forgot minicomputer lessons: **DOS** lacked memory protection and **Mac OS 9** relied on cooperative scheduling (one infinite loop froze the whole machine). Windows NT, NeXTStep-derived macOS, and Linux/Android restored full isolation and preemption.",
            ),
          },
          {
            title: t("ডিজাইন লক্ষ্যের ৫টি স্তম্ভ", "The 5 Core OS Design Goals (OSTEP §2.5)"),
            body: t(
              "**Abstraction** (সহজ API), **Performance / Low Overhead** (কম অতিরিক্ত সময় ও মেমোরি), **Protection & Isolation** (এক অ্যাপ যেন অন্য অ্যাপ বা OS-কে না ছোঁয়), **Reliability** (OS ক্র্যাশ মানেই সব ক্র্যাশ!), আর আধুনিক **Energy Efficiency & Security**।",
              "Every design balances **Abstraction**, **Performance / Low Overhead**, **Protection & Isolation**, **Reliability**, and modern **Energy Efficiency & Security**.",
            ),
          },
        ],
        checklist: [
          t("আমি CPU, Memory ও Disk — এই তিনটি রিসোর্সের মধ্যে কোনটি virtualized আর কোনটি shared তা পরিষ্কারভাবে ব্যাখ্যা করতে পারি।", "I can explain which resources are virtualized per process (CPU, RAM) versus intentionally shared (files)."),
          t("আমি জানি কেন `volatile int` রেস কন্ডিশন আটকায় না (`load → add → store` নন-অ্যাটমিক)।", "I understand why `volatile int` never prevents lost updates on `counter++`."),
          t("আমি `write()` এবং `fsync()`-এর পার্থক্য বুঝি এবং ক্র্যাশ সেফটি কখন দরকার তা জানি।", "I know the difference between buffering via `write()` and committing durably via `fsync()`."),
          t("আমি সাধারণ ফাংশন কল ও `trap`-ভিত্তিক সিস্টেম কলের প্রিভিলেজ পার্থক্য বলতে পারি।", "I can distinguish a user-mode procedure call from a privilege-raising system call trap."),
        ],
      },
      practicePrompt: {
        title: t("অনুশীলনী: রেস-মুক্ত `three_pieces.c` বানাও", "Exercise: Make `three_pieces.c` Race-Free & Verified"),
        prompt: t(
          "`threads.c`-এ `loops = 500000` দিয়ে ৪টি থ্রেড চালাও — প্রথমে কোনো লক ছাড়া ভুল ফল দেখো, তারপর `pthread_mutex_t` বা C11 `_Atomic` দিয়ে ঠিক করে নিশ্চিত করো যে ফলাফল প্রতিবার ঠিক `2000000` আসে। সাথে `gcc -fsanitize=thread` দিয়ে যাচাই করো।",
          "Run 4 threads each looping 500,000 times: observe the lost updates first, then fix it with `pthread_mutex_t` or C11 `_Atomic` so the output is always exactly `2000000`. Verify cleanly under `-fsanitize=thread`.",
        ),
        hint: t("লকটা যেন লুপের ভেতরে থাকে (বা `_Atomic` + `atomic_fetch_add_explicit`) — সবচেয়ে দ্রুত সমাধান হলো থ্রেড-লোকাল কাউন্টার বাড়িয়ে শেষে একবার লক নিয়ে যোগ করা!", "For max speed, accumulate into a thread-local variable and add to the shared total once under the lock (or use `_Atomic`)."),
        lang: "c",
        sampleSolution: `#include <pthread.h>
#include <stdatomic.h>
#include <stdio.h>

enum { THREADS = 4, LOOPS = 500000 };
static _Atomic long total = 0;

static void *worker(void *arg) {
    (void)arg;
    long local = 0;
    for (int i = 0; i < LOOPS; i++) local++;
    atomic_fetch_add(&total, local); // 1 atomic op per thread!
    return NULL;
}

int main(void) {
    pthread_t th[THREADS];
    for (int i = 0; i < THREADS; i++) pthread_create(&th[i], NULL, worker, NULL);
    for (int i = 0; i < THREADS; i++) pthread_join(th[i], NULL);
    printf("Expected=%d, Actual=%ld\\n", THREADS * LOOPS, atomic_load(&total));
    return 0;
}`,
      },
      extraQuiz: [
        {
          id: "os-t0-l1-q5",
          question: t(
            "মাল্টিপ্রোগ্রামিং (multiprogramming) যুগে OS কেন দ্রুত এক প্রসেস থেকে অন্য প্রসেসে সুইচ করা শুরু করল?",
            "Why did multiprogramming OSes begin switching rapidly between loaded jobs in memory?",
          ),
          options: [
            t("মেশিনে কোনো CPU রেজিস্টার ছিল না", "Old machines lacked CPU registers"),
            t("একই লাইন দুবার প্রিন্ট করার জন্য", "To print each output twice"),
            t("একটি প্রোগ্রাম ধীর I/O-এর জন্য অপেক্ষা করার সময় যাতে CPU অলস বসে না থেকে অন্য কাজ করে CPU utilization বাড়ায়", "To keep the CPU busy running another job while one job waits on slow I/O, boosting CPU utilization"),
            t("RAM খালি রাখার জন্য প্রোগ্রামগুলোকে বারবার ডিলিট করার দরকার ছিল", "To delete programs from RAM constantly"),
          ],
          correctIndex: 2,
          explanation: t(
            "OSTEP §2.6 (The Era of Multiprogramming): I/O ডিভাইস CPU-এর তুলনায় অনেক ধীর; তাই এক প্রসেস I/O-তে থামলে অন্যটিকে চালিয়ে রিসোর্স ব্যবহারের দক্ষতা বাড়ানো হয়।",
            "OSTEP §2.6: overlapping slow I/O of one process with CPU execution of another dramatically raised expensive hardware utilization.",
          ),
        },
        {
          id: "os-t0-l1-q6",
          question: t(
            "ডিজাইন ট্রেড-অফ প্রশ্ন: তোমার টিম একটা ফাইল সিস্টেম বানাচ্ছে। যদি প্রতিটা `write()`-এর পর জোর করে `fsync()` চালাও, ফলাফল কী হবে?",
            "Design trade-off: if your app forces an `fsync()` after every single tiny `write()`, what happens?",
          ),
          options: [
            t("ডেটার স্থায়িত্ব (reliability) বাড়বে, কিন্তু অতিরিক্ত I/O ওভারহেডের কারণে throughput মারাত্মকভাবে কমে যাবে", "Crash durability improves, but throughput drops sharply because OS write batching is bypassed"),
            t("ভার্চুয়াল মেমোরি বন্ধ হয়ে যাবে", "Virtual memory gets disabled"),
            t("পারফরম্যান্স আকাশছোঁয়া হবে কিন্তু ডেটা হারাবে", "Throughput skyrockets while data becomes volatile"),
            t("CPU আর কোনো ইন্টারাপ্ট নেবে না", "The CPU stops taking interrupts"),
          ],
          correctIndex: 0,
          explanation: t(
            "OSTEP §2.4–2.5: এটাই OS-এর চিরন্তন ট্রেড-অফ — রাইট ব্যাচিং (পারফরম্যান্স) বনাম ইমিডিয়েট স্থায়িত্ব (reliability)। তাই ডাটাবেস গ্রুপ-কমিট ব্যবহার করে।",
            "OSTEP §2.4–2.5: durability trades off directly against batching overhead — which is why databases use group commit.",
          ),
        },
      ],
      nextBridge: {
        text: t(
          "এখন আমরা দেখব 'একটা চলমান প্রোগ্রাম' বা **Process** আসলে ভেতরে কী কী ডেটা ধরে রাখে, কীভাবে জীবনচক্র পার করে, আর কার্নেল তার কোন C `struct` সংরক্ষণ করে!",
          "Next, peel open the hood of a running program: what machine state defines a **Process**, how it jumps between Running/Ready/Blocked, and how xv6 stores it in `struct proc`.",
        ),
        nextSlug: "ostep-process-abstraction-states",
        nextTitle: t("Process Abstraction ও স্টেট মেশিন", "The Process Abstraction & States"),
      },
    },
  },

  // =========================================================================
  // LESSON 102: ostep-process-abstraction-states
  // =========================================================================
  {
    slug: "ostep-process-abstraction-states",
    stageId: 2,
    order: 102,
    osCurriculumTier: 0,
    codeMode: "c-only",
    title: t(
      "Process Abstraction, লোডিং, স্টেট মেশিন ও PCB (`struct proc`)",
      "The Process Abstraction, Loading, State Machine & PCB (`struct proc`)",
    ),
    shortTitle: t("Process ও PCB", "Processes & PCB"),
    summary: t(
      "ডিস্কে ঘুমিয়ে থাকা প্রাণহীন বাইট (program) কীভাবে মেমোরিতে জীবন্ত process হয়ে ওঠে; মেশিন স্টেট (address space + PC/SP/registers + open files); সময় বনাম জায়গা ভাগাভাগি (time/space sharing); Running/Ready/Blocked/Zombie স্টেট ট্রানজিশন; এবং xv6-এর `struct proc` (PCB) ও mechanism/policy বিভাজন।",
      "How lifeless bytes on disk become a living process; the three pieces of machine state (memory, registers like PC/SP, open files); time sharing vs space sharing; Running/Ready/Blocked/Zombie state transitions; and xv6's `struct proc` (PCB) plus separating mechanism from policy.",
    ),
    readMinutes: 20,
    difficulty: "Beginner",
    prerequisites: ["ostep-os-intro-three-pieces"],
    whyItMatters: t(
      "`ps aux` বা `htop`-এ যখন `R`, `S`, `Z` অক্ষর দেখো, কিংবা প্রোডাকশন সার্ভারে হঠাৎ `Z` (zombie) প্রসেস জমে PID শেষ হয়ে যায় — তখন বুঝতে হবে কার্নেল ঠিক কী ট্র্যাক করছে। Process abstraction না জানলে পরের `fork()`/`exec()` এবং CPU scheduling দুটোই ভাসা ভাসা লাগবে।",
      "When `ps aux` displays `R`, `S`, or `Z`, or zombie processes quietly exhaust a server's PID limit, you are staring straight at the kernel's process state machine. Mastering the PCB and state transitions unlocks `fork()`, `exec()`, and CPU scheduling.",
    ),
    mentalModel: {
      heading: t(
        "প্রোগ্রাম হলো রান্নার বই, আর প্রসেস হলো রান্নাঘরে চলা সেই রেসিপি!",
        "A Program Is a Recipe on the Shelf; a Process Is the Dish Being Cooked",
      ),
      paragraphs: [
        t(
          "একটি **program** নিজে প্রাণহীন — ডিস্কে পড়ে থাকা কিছু মেশিন কোড ও স্ট্যাটিক ডেটার বাইট মাত্র। OS যখন সেই বাইটগুলোকে মেমোরিতে তুলে `main()` থেকে চালানো শুরু করে, তখন জন্ম হয় একটি **process**-এর। একই প্রোগ্রাম তুমি পাঁচবার চালালে পাঁচটি আলাদা প্রসেস জন্মাবে — যেমন একই রেসিপি দেখে পাঁচটা আলাদা কড়াইতে রান্না!",
          "A **program** sits lifelessly on disk as a blob of instructions and static data. When the OS loads it into memory and starts executing at `main()`, it becomes a living **process**. Launch the same binary five times and you get five independent processes.",
        ),
        t(
          "যেকোনো মুহূর্তে একটা প্রসেসের পুরো পরিচয় (তার **machine state**) মাত্র তিনটি জিনিস দিয়ে লেখা যায়: **(১) Memory (address space)** যেখানে কোড, স্ট্যাটিক ডেটা, হিপ ও স্ট্যাক থাকে; **(২) Registers** — বিশেষ করে কোন নির্দেশটি এরপর চলবে তা বলে **PC (Program Counter / IP)**, আর ফাংশন কল/লোকাল ভ্যারিয়েবল সামলায় **SP (Stack Pointer)** ও Frame Pointer; এবং **(৩) I/O তথ্য**, যেমন এই প্রসেসের কোন কোন ফাইল/fd খোলা আছে।",
          "At any instant, a process's **machine state** consists of three parts: **(1) Memory (address space)** holding code, static data, heap, and stack; **(2) Registers** — crucially the **PC (Program Counter / IP)**, **SP (Stack Pointer)**, and frame pointer; and **(3) I/O state**, such as the list of currently open file descriptors.",
        ),
        t(
          "**প্রসেস তৈরির ৪ ধাপ (OSTEP §4.3):** OS প্রথমে ডিস্ক থেকে কোড ও স্ট্যাটিক ডেটা অ্যাড্রেস স্পেসে লোড করে (আগের সরল OS পুরোটা একসাথে অর্থাৎ **eagerly** করত; আধুনিক OS পেজিং ব্যবহার করে **lazily** দরকার অনুযায়ী লোড করে)। তারপর **run-time stack** তৈরি করে `argc` ও `argv` বসায়, শুরুতে ছোট একটা **heap** (`malloc`/`free`) বরাদ্দ করে, আর ডিফল্ট তিনটি ফাইল ডেসক্রিপ্টর (`0=stdin`, `1=stdout`, `2=stderr`) খুলে দিয়ে সরাসরি `main()`-এ ঝাঁপ দেয়!",
          "**Loading a Program (OSTEP §4.3):** The OS loads code and static data from disk (eagerly in simple OSes; lazily page-by-page in modern OSes), allocates the **stack** populated with `argc`/`argv`, sets up an initial **heap** for `malloc`/`free`, opens default descriptors (`0=stdin`, `1=stdout`, `2=stderr`), and finally transfers control to `main()`.",
        ),
        t(
          "**স্টেট ও PCB:** সহজভাবে প্রতিটি প্রসেস তিনটি মূল অবস্থায় থাকে — **Running** (এখন CPU-তে চলছে), **Ready** (চলতে প্রস্তুত, কিন্তু OS অন্য কাউকে চালাচ্ছে), আর **Blocked** (যেমন ডিস্ক/নেটওয়ার্ক I/O-এর জন্য অপেক্ষা করছে)। I/O শেষ হলে প্রসেসটি সরাসরি Running নয়, আগে **Ready**-তে ফেরে! এই সব তথ্য OS একটি C স্ট্রাকচারে রাখে — নাম **PCB (Process Control Block)**; xv6-এ এর নাম `struct proc`, যাতে `enum proc_state { UNUSED, EMBRYO, SLEEPING, RUNNABLE, RUNNING, ZOMBIE }`, `pid`, `parent`, `kstack`, `ofile[NOFILE]`, এবং সংরক্ষিত রেজিস্টারের `struct context` থাকে।",
          "**States & the PCB:** Simply put, a process is **Running** (executing on a CPU), **Ready** (runnable, waiting its turn), or **Blocked** (waiting for an event like disk I/O — waking to *Ready*, not necessarily *Running*). The OS tracks every process in a **process list** of **Process Control Blocks (PCBs)** — in xv6, `struct proc` holds `enum proc_state` (including `EMBRYO` and `ZOMBIE`), `pid`, `parent`, `kstack`, `ofile[NOFILE]`, and saved registers in `struct context`.",
        ),
      ],
      analogy: t(
        "OS-এর ডিজাইনে **mechanism (কীভাবে)** আর **policy (কোনটি)** আলাদা রাখা হয় (Hydra নীতি): একটি বাসের ইঞ্জিন ও গিয়ার হলো mechanism (context switch কীভাবে হবে), আর কোন রুটে আগে বাস যাবে তা ঠিক করার ডিসপ্যাচার হলো policy (scheduling)। দুটো আলাদা বলেই ইঞ্জিন না বদলে রুট-সিদ্ধান্ত বদলানো যায়!",
        "Think of separating **mechanism** from **policy** (OSTEP §4 Tip from Hydra): the bus engine and brakes are the *mechanism* (how to perform a context switch), while the dispatcher deciding which bus leaves first is the *policy* (scheduling). Separating them keeps OS design modular.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "দুটি প্রসেস আছে: Process0 প্রথমে ৩ ইউনিট CPU চালিয়ে ডিস্ক I/O শুরু করে (৪ ইউনিট লাগে), আর Process1 শুধু CPU কাজ করে (৫ ইউনিট)। যদি OS `SWITCH_ON_IO` ব্যবহার করে, তাহলে Process0-এর I/O শেষ হলে সে কোন স্টেটে যাবে — সরাসরি `Running` নাকি `Ready`?",
        "Process0 runs CPU for 3 ticks and starts a disk I/O (taking 4 ticks); Process1 is CPU-only (5 ticks). Under `SWITCH_ON_IO`, when Process0's I/O finishes while Process1 is still executing, which state does Process0 enter first?",
      ),
      answer: t(
        "`Ready`! OSTEP Fig 4.4-এ দেখো: Process1 তখনও CPU-তে `Running` অবস্থায় আছে; I/O শেষ হলে OS Process0-কে `Blocked` থেকে `Ready`-তে নিয়ে আসে। পরে Scheduler সিদ্ধান্ত নেয় সঙ্গে সঙ্গে সুইচ করবে (`IO_RUN_IMMEDIATE`), নাকি Process1 শেষ হলে চালাবে (`IO_RUN_LATER`)।",
        "`Ready`! In OSTEP Fig 4.4, Process1 is still Running; I/O completion moves Process0 from `Blocked → Ready`. Whether to preempt immediately (`IO_RUN_IMMEDIATE`) or later (`IO_RUN_LATER`) is a separate scheduler policy choice.",
      ),
    },
    visualizerId: "process-fork-tree",
    visualizerIntro: t(
      "**Process State Machine** ট্যাবে ক্লিক করো (`Admit`, `Dispatch`, `Preempt`, `I/O Wait`, `I/O Complete`, `exit()`, `wait()`) এবং দেখো প্রতিটি ধাপে `struct proc`-এর `state` কীভাবে `NEW → READY → RUNNING → BLOCKED → ZOMBIE → REAPED` হয়ে ঘোরে!",
      "Use the **Process State Machine** tab to trigger `Admit`, `Dispatch`, `Preempt`, `I/O Wait`, `I/O Complete`, `exit()`, and `wait()` — watching the live PCB state transition at each step.",
    ),
    codeExample: {
      title: t(
        "একটি জীবন্ত প্রসেসের মেশিন স্টেট পরিদর্শন (Memory Layout + PID + `ZOMBIE` ডেমো)",
        "Inspecting a Live Process's Machine State (Address Space, PID, Open fds & `ZOMBIE`)",
      ),
      description: t(
        "এই POSIX C17 প্রোগ্রামটি নিজের code, static data, heap, stack-এর ঠিকানা এবং `argc`/`argv` দেখায়; তারপর একটি ছোট child প্রসেস তৈরি করে সেটির `ZOMBIE` অবস্থা (exit করার পর, কিন্তু `waitpid()` করার আগে!) `/proc` বা স্টেট লগ দিয়ে প্রদর্শন করে।",
        "This POSIX C17 program prints its own code, static data, heap, and stack regions, then briefly creates a child that enters `ZOMBIE` (exited but unreaped) before `waitpid()` cleans up its PCB and collects exit code `42`.",
      ),
      c: {
        code: `#define _POSIX_C_SOURCE 200809L
#include <stdio.h>
#include <stdlib.h>
#include <sys/wait.h>
#include <unistd.h>

static int static_var = 99; // static data segment

static void show_proc_state(pid_t pid, const char *label) {
    char path[64];
    snprintf(path, sizeof path, "/proc/%d/stat", (int)pid);
    FILE *f = fopen(path, "r");
    if (!f) {
        printf("[%s] PID=%d (check state with: ps -o pid,stat,cmd -p %d)\\n",
               label, (int)pid, (int)pid);
        return;
    }
    char buf[256];
    if (fgets(buf, sizeof buf, f)) {
        // State char sits right after ") " in Linux /proc/<pid>/stat
        char *rp = buf;
        while (*rp && *rp != ')') rp++;
        if (rp[0] == ')' && rp[1] == ' ' && rp[2]) {
            printf("[%s] PID=%d kernel state='%c' (R=run, S=sleep, Z=zombie)\\n",
                   label, (int)pid, rp[2]);
        }
    }
    fclose(f);
}

int main(int argc, char *argv[]) {
    int stack_var = 7;
    int *heap_var = malloc(sizeof *heap_var);
    if (!heap_var) return 1;
    *heap_var = 123;

    printf("=== Machine State of PID %d (PPID %d, argc=%d, argv[0]=%s) ===\\n",
           (int)getpid(), (int)getppid(), argc, argv[0]);
    printf("  code   (&main)       = %p\\n", (void *)(size_t)&main);
    printf("  static (&static_var) = %p\\n", (void *)&static_var);
    printf("  heap   (malloc)      = %p\\n", (void *)heap_var);
    printf("  stack  (&stack_var)  = %p\\n", (void *)&stack_var);
    show_proc_state(getpid(), "self while printing");

    pid_t child = fork();
    if (child < 0) { perror("fork"); free(heap_var); return 1; }
    if (child == 0) {
        free(heap_var);
        _exit(42); // exit immediately -> becomes ZOMBIE until parent reaps!
    }

    sleep(1); // give child time to finish
    show_proc_state(child, "child before waitpid");

    int status = 0;
    pid_t reaped = waitpid(child, &status, 0);
    printf("[reaped] waitpid=%d, exited=%d, exit_code=%d\\n",
           (int)reaped, WIFEXITED(status), WEXITSTATUS(status));

    free(heap_var);
    return 0;
}`,
        note: t(
          "`/proc/<pid>/stat` Linux-এ সরাসরি কার্নেলের `task_struct` স্টেট দেখায় (`R`/`S`/`Z`); macOS/BSD-তে ফলব্যাক হিসেবে `ps` কমান্ডটি দেখানো হয়। আর চাইল্ড `_exit(42)` দিলে সেটি `ZOMBIE` হয়ে থাকে যতক্ষণ না প্যারেন্ট `waitpid()` ডেকে `42` রিটার্ন কোডটি সংগ্রহ করে!",
          "On Linux, `/proc/<pid>/stat` reads the kernel state directly (`R`/`S`/`Z`); elsewhere, it prints the `ps` check command. Calling `_exit(42)` puts the child in `ZOMBIE` until `waitpid()` retrieves `42` and frees the PCB.",
        ),
        runCmd: "gcc -Wall -Wextra -std=c17 proc_state.c -o proc_state && ./proc_state",
      },
      rust: rustStub("Process abstraction and PCB"),
      csharp: csharpStub("Process abstraction and PCB"),
    },
    keyTakeaways: [
      {
        title: t("প্রসেস = অ্যাড্রেস স্পেস + রেজিস্টার + I/O", "Process = Address Space + Registers + I/O"),
        detail: t(
          "PC (পরের নির্দেশ), SP (স্ট্যাকের শীর্ষ), মেমোরি ম্যাপিং, আর খোলা ফাইল ডেসক্রিপ্টরের তালিকা — এই তিনটি মিলেই প্রসেসের সম্পূর্ণ machine state।",
          "Program counter, stack pointer, memory mappings, and open file descriptors together define a process's machine state.",
        ),
      },
      {
        title: t("Time Sharing বনাম Space Sharing", "Time Sharing vs Space Sharing"),
        detail: t(
          "CPU ও নেটওয়ার্ক লিংক সাধারণত **time-shared** (পালা করে সবাই পায়); ডিস্ক ব্লক ও RAM ফ্রেম সাধারণত **space-shared** (জায়গা ভাগ করে দেওয়া হয়)।",
          "CPUs and network links are **time-shared**; disk blocks and allocated RAM frames are **space-shared**.",
        ),
      },
      {
        title: t("Mechanism ও Policy আলাদা রাখো", "Separate Mechanism From Policy"),
        detail: t(
          "Context switch *কীভাবে* করবে (mechanism) আর পরের বার *কোন* প্রসেস চালাবে (policy) — এই বিভাজন OS-কে মডিউলার রাখে।",
          "Decoupling *how* a switch executes from *which* job runs next lets schedulers evolve independently of low-level hardware code.",
        ),
      },
      {
        title: t("`ZOMBIE` প্রসেস কেন দরকার?", "Why the `ZOMBIE` State Exists"),
        detail: t(
          "চাইল্ড মরে গেলেও তার এক্সিট কোড (সফল `0` নাকি এরর `!= 0`) প্যারেন্টকে জানাতে কার্নেল ছোট একটি PCB এন্ট্রি রেখে দেয় — প্যারেন্ট `wait()` ডাকলেই সেটি পুরোপুরি মুছে যায়।",
          "Even after a child exits, the kernel retains its PCB entry so the parent can inspect its return status via `wait()` before final cleanup.",
        ),
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "os-t0-l2-q1",
        question: t(
          "নিচের কোনটি একটি প্রসেসের **machine state**-এর অংশ নয়?",
          "Which of the following is NOT part of a process's machine state (OSTEP §4.1)?",
        ),
        options: [
          t("প্রোগ্রাম কাউন্টার (PC / IP) ও স্ট্যাক পয়েন্টার (SP)", "Program counter (PC/IP) and stack pointer (SP)"),
          t("প্রসেসের খোলা ফাইল ডেসক্রিপ্টর তালিকা (open files)", "List of currently open file descriptors"),
          t("প্রসেসের অ্যাড্রেস স্পেস (code, static data, heap, stack)", "Its memory address space (code, static data, heap, stack)"),
          t("যে গিট ব্রাঞ্চে সোর্স কোডটি লেখা হয়েছিল তার কমিট মেসেজ", "The Git commit message from when the source code was written"),
        ],
        correctIndex: 3,
        explanation: t(
          "OSTEP §4.1: প্রসেস রান করার সময় CPU ও OS শুধু মেমোরি, রেজিস্টার (PC, SP, FP, general regs), আর I/O তথ্য (open files) নিয়ে কাজ করে।",
          "OSTEP §4.1 defines machine state as memory (address space), CPU registers, and I/O information such as open files.",
        ),
      },
      {
        id: "os-t0-l2-q2",
        question: t(
          "OSTEP Fig 4.4 অনুযায়ী Process0 `Blocked` অবস্থায় আছে কারণ সে ডিস্ক থেকে পড়ছে। ডিস্ক পড়া শেষ হলে Process0 কোন স্টেটে যায় (যখন Process1 তখনও CPU-তে চলছে)?",
          "In OSTEP Fig 4.4, Process0 is `Blocked` waiting for disk I/O while Process1 is `Running`. When the I/O finishes, which state does Process0 immediately transition to?",
        ),
        options: [
          t("`ZOMBIE`", "`ZOMBIE`"),
          t("`Ready`", "`Ready`"),
          t("সরাসরি মুছে যায় (`UNUSED`)", "Immediately deleted (`UNUSED`)"),
          t("`EMBRYO`", "`EMBRYO`"),
        ],
        correctIndex: 1,
        explanation: t(
          "I/O শেষ হলে প্রসেস `Blocked → Ready` হয়। Process1-কে সরিয়ে তাকে এখনই `Running` করা হবে কি না, সেটা Scheduler Policy-র সিদ্ধান্ত।",
          "I/O completion always readies the process (`Blocked → Ready`). Moving to `Running` happens only when the scheduler selects it.",
        ),
      },
      {
        id: "os-t0-l2-q3",
        question: t(
          "xv6-এর `struct proc`-এ `struct context context;` ফিল্ডটি কী সংরক্ষণ করে?",
          "In xv6's `struct proc` (OSTEP Fig 4.5), what is the job of the `struct context context;` field?",
        ),
        options: [
          t("প্রসেসটি থামানো হলে তার রেজিস্টার মানগুলো (`eip, esp, ebx, ...`), যাতে পরে ঠিক ওখান থেকেই পুনরায় চালু করা যায়", "Saved CPU register values (`eip, esp, ebx, ...`) for a stopped process so a context switch can resume it seamlessly"),
          t("ডিস্কে থাকা ফাইলের পুরো কন্টেন্ট", "Full contents of files stored on disk"),
          t("ব্যবহারকারীর পাসওয়ার্ড ও ফাইল পারমিশন", "User passwords and file permissions"),
          t("কমান্ড-লাইন `argv` স্ট্রিংয়ের ব্যাকআপ", "A backup copy of `argv` strings"),
        ],
        correctIndex: 0,
        explanation: t(
          "Context switch-এর সময় কার্নেল পুরোনো প্রসেসের রেজিস্টারগুলো `context`-এ সেভ করে এবং নতুন প্রসেসের `context` থেকে ফিজিক্যাল রেজিস্টারে লোড করে (OSTEP §4.5)।",
          "`struct context` stores the stopped process's saved register context so the kernel can later restore those exact values and resume execution.",
        ),
      },
      {
        id: "os-t0-l2-q4",
        question: t(
          "দুটি প্রসেস: Process0 প্রথমেই ১টি I/O করে (৪ টিক লাগে), আর Process1 শুধু ৪টি CPU নির্দেশ চালায়। `SWITCH_ON_END` (I/O-তে সুইচ না করা) বনাম `SWITCH_ON_IO`-এর পার্থক্য কী?",
          "Process0 immediately issues an I/O taking 4 ticks; Process1 needs 4 pure CPU ticks. How does `SWITCH_ON_IO` beat `SWITCH_ON_END`?",
        ),
        options: [
          t("`SWITCH_ON_IO` Process0-এর I/O বাতিল করে দেয়", "`SWITCH_ON_IO` cancels Process0's I/O request"),
          t("`SWITCH_ON_END` ডিস্কের স্পিড দ্বিগুণ করে", "`SWITCH_ON_END` doubles disk speed"),
          t("`SWITCH_ON_IO` চলাকালীন Process0 ব্লক হতেই Process1 CPU ব্যবহার করে, ফলে CPU utilization অনেক বাড়ে ও মোট সময় কমে", "`SWITCH_ON_IO` runs Process1 during Process0's I/O wait, overlapping CPU and I/O to raise utilization and cut total time"),
          t("কোনো পার্থক্য নেই, দুটোতেই মোট সময় সমান", "No difference — both finish in identical total time"),
        ],
        correctIndex: 2,
        explanation: t(
          "OSTEP Ch 4 Homework (Q4–Q5): I/O চলাকালীন অলস বসে থাকার বদলে অন্য Ready প্রসেস চালালে CPU ও I/O ওভারল্যাপ হয়ে সময় প্রায় অর্ধেক হয়!",
          "OSTEP Ch 4 Homework (Q4–Q5): overlapping Process1's CPU work with Process0's I/O wait keeps the CPU productive and finishes far earlier.",
        ),
      },
    ],
    furtherReading: [
      {
        title: "Operating Systems: Three Easy Pieces (OSTEP)",
        author: "Remzi H. Arpaci-Dusseau & Andrea C. Arpaci-Dusseau",
        section: t(
          "Ch 4: The Abstraction: The Process — §4.1–4.6 ও Homework (বই পৃ. ২৭–৩৮; PDF `04_cpu-intro.pdf` পৃ. ১–১৩)",
          "Ch 4: The Abstraction: The Process — §4.1–4.6 & Homework (book pp. 27–38; PDF `04_cpu-intro.pdf` pp. 1–13)",
        ),
        isFree: true,
        url: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
      },
      {
        title: "The xv6 Operating System (MIT PDOS)",
        author: "Russ Cox, Frans Kaashoek, Robert Morris, Nickolai Zeldovich",
        section: t("`proc.h` — `struct context` ও `struct proc` (OSTEP Fig 4.5, `04_cpu-intro.pdf` পৃ. ৮)", "`proc.h` — `struct context` & `struct proc` (OSTEP Fig 4.5, `04_cpu-intro.pdf` p. 8)"),
        isFree: true,
        url: "https://github.com/mit-pdos/xv6-public",
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে: ৫টি প্রসেস পরিভাষা", "Before You Start: 5 Process Terms"),
        intro: t(
          "`struct proc` আর `ps` আউটপুট পড়তে এই পাঁচটি শব্দ পরিষ্কার থাকা চাই।",
          "Know these five terms cold before reading kernel structs or `ps` output.",
        ),
        terms: [
          { term: "PCB / Process List", meaning: t("প্রতিটি প্রসেসের তথ্য রাখা C স্ট্রাকচার (`struct proc` / Linux-এ `task_struct`) ও সেগুলোর তালিকা।", "The per-process C struct (PCB) and kernel list tracking all live processes.") },
          { term: "Program Counter (PC)", meaning: t("পরের মুহূর্তে CPU মেমোরি থেকে কোন নির্দেশটি আনবে তার ঠিকানা।", "Register holding the address of the next instruction to execute.") },
          { term: "Eager vs Lazy Loading", meaning: t("শুরুতেই পুরো বাইনারি RAM-এ তোলা (eager) বনাম দরকার হলে পেজ-বাই-পেজ তোলা (lazy)।", "Loading all executable bytes up front vs faulting pages in on demand.") },
          { term: "Kernel Stack (`kstack`)", meaning: t("প্রতিটি প্রসেসের জন্য আলাদা কার্নেল-মোড স্ট্যাক, যেখানে সিস্টেম কল ও ইন্টারাপ্টের সময় রেজিস্টার জমে।", "Per-process stack used when executing inside the kernel during traps and interrupts.") },
          { term: "ZOMBIE", meaning: t("প্রসেসটি শেষ হয়েছে, কিন্তু প্যারেন্ট এখনও `wait()` দিয়ে তার এক্সিট কোড নেয়নি!", "Terminated process whose PCB entry stays alive until its parent reaps it with `wait()`.") },
        ],
      },
      naiveExample: {
        heading: t("নাইভ ধারণা: একই প্রোগ্রাম দুবার চালালে গ্লোবাল ভ্যারিয়েবল শেয়ার হবে!", "Naive Assumption: Two Instances Share a Global Variable"),
        intro: t(
          "নতুনরা ভাবে `static int runs = 0;` লিখলে একই প্রোগ্রাম দুবার চালালে দ্বিতীয়টি `runs = 2` দেখাবে। বাস্তবে তা হয় না!",
          "Beginners sometimes expect launching the same binary twice to increment a shared `static int runs`. Watch what actually happens.",
        ),
        lang: "c",
        code: `#include <stdio.h>
static int runs = 0;

int main(void) {
    runs++;
    printf("runs = %d (at %p)\\n", runs, (void *)&runs);
    return 0;
}`,
        output: `$ ./counter
runs = 1 (at 0x55a1c2004010)
$ ./counter
runs = 1 (at 0x55e7f9004010)  // Completely separate process!`,
        whyItFailed: [
          t("ডিস্কের প্রোগ্রাম ফাইল থেকে প্রতিবার নতুন করে একটা **সম্পূর্ণ আলাদা প্রসেস** তৈরি হয়।", "Each launch spawns a brand-new **process** with its own private loaded copy of static data."),
          t("এক প্রসেসের `runs` বাড়লে ডিস্কের বাইনারি বা অন্য প্রসেসের RAM বদলায় না।", "Mutating `runs` in memory never alters the executable on disk or another process's RAM."),
          t("একাধিক প্রসেসের মধ্যে মান শেয়ার করতে হলে ফাইল, পাইপ, বা shared memory (IPC) ব্যবহার করতে হয়।", "Sharing state across processes requires explicit IPC (files, pipes, sockets, or shared memory)."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: প্রোগ্রাম লোড — Stack-এ `argc`/`argv`", "Step 1: Program Loading — `argc`/`argv` on the Stack"),
          explain: t("`main()`-এ পৌঁছানোর আগেই OS স্ট্যাকে `argc` ও `argv` সাজিয়ে দেয়, আর `0, 1, 2` fd খুলে রাখে।", "Before jumping to `main()`, the OS pushes `argc`/`argv` onto the new stack and wires fds `0, 1, 2`."),
          lang: "c",
          code: `#include <stdio.h>

int main(int argc, char *argv[]) {
    printf("argc = %d\\n", argc);
    for (int i = 0; i < argc; i++) {
        printf("  argv[%d] = \"%s\"\\n", i, argv[i]);
    }
    return 0;
}`,
          output: `$ ./demo hello world
argc = 3
  argv[0] = "./demo"
  argv[1] = "hello"
  argv[2] = "world"`,
          breakdown: [
            t("কমান্ড-লাইন আর্গুমেন্টগুলো বাতাস থেকে আসে না — OS লোডিংয়ের সময় সেগুলোকে user stack-এ লিখে দেয় (OSTEP §4.3)।", "Command-line arguments exist because the OS copies them onto the fresh process stack before `main()` starts."),
            t("`stdin (0)`, `stdout (1)`, `stderr (2)` খোলা থাকায় প্রথম লাইনেই `printf` কাজ করে।", "Default fds `0, 1, 2` let `printf` work from line 1 without calling `open()`."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: CPU-bound বনাম I/O-bound ট্রেস", "Step 2: Tracing CPU vs I/O States"),
          explain: t("OSTEP Fig 4.3 ও 4.4-এর মতো দুটি প্রসেসের অবস্থা সময় ধরে দেখো: ব্লক হলে অন্যজন সুযোগ পায়।", "Compare a pure CPU run against an I/O pause — blocking frees the CPU immediately."),
          lang: "c",
          code: `#include <stdio.h>
#include <unistd.h>

int main(void) {
    printf("T=1: Running (doing CPU math)\\n");
    volatile long s = 0;
    for (long i = 0; i < 5000000; i++) s += i;
    printf("T=2: Calling sleep(1) -> kernel marks me SLEEPING (Blocked)\\n");
    sleep(1); // analogous to waiting for disk/network event
    printf("T=3: Timer fired -> Ready -> Running again (sum=%ld)\\n", s);
    return 0;
}`,
          output: `T=1: Running (doing CPU math)
T=2: Calling sleep(1) -> kernel marks me SLEEPING (Blocked)
T=3: Timer fired -> Ready -> Running again (sum=12499997500000)`,
          breakdown: [
            t("`sleep(1)` এর সময় প্রসেসটি CPU খরচ করে না — কার্নেল তাকে `SLEEPING` (Blocked) তালিকায় সরিয়ে রাখে।", "During `sleep(1)`, the process consumes zero CPU; it sits off the runnable queue in `SLEEPING`."),
            t("ইভেন্ট পূর্ণ হলে প্রসেসটি `RUNNABLE` (Ready) হয় এবং Scheduler-এর ডাকের অপেক্ষা করে।", "When the event completes, it moves to `RUNNABLE` (Ready) awaiting dispatch."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: কার্নেলের চোখে `struct proc` (xv6)", "Step 3: Inside the Kernel's `struct proc` (xv6)"),
          explain: t("OSTEP Fig 4.5-এর প্রকৃত xv6 কাঠামোটি দেখো — OS নিজেও শুধু একটি C প্রোগ্রাম!", "Look at the actual xv6 struct from OSTEP Fig 4.5 — even a kernel is just C data structures!"),
          lang: "c",
          code: `struct context {
    int eip, esp, ebx, ecx, edx, esi, edi, ebp;
};

enum proc_state { UNUSED, EMBRYO, SLEEPING, RUNNABLE, RUNNING, ZOMBIE };

struct proc {
    char *mem;                 // Start of process memory
    unsigned int sz;           // Size of process memory
    char *kstack;              // Bottom of per-process kernel stack
    enum proc_state state;     // Current lifecycle state
    int pid;                   // Process ID
    struct proc *parent;       // Parent process pointer
    void *chan;                // If non-zero, sleeping on chan
    struct file *ofile[16];    // Open files table
    struct context context;    // Saved registers for swtch()
};`,
          output: `// Concept struct: 1 slot in ptable.proc[NPROC] per live process`,
          breakdown: [
            t("`parent` পয়েন্টারই তৈরি করে পুরো UNIX প্রসেস ট্রি!", "The `parent` pointer links processes into the familiar process tree."),
            t("`chan` বলে দেয় কোন ইভেন্টে (যেমন নির্দিষ্ট পাইপ বা ডিস্ক বাফার) প্রসেসটি ঘুমাচ্ছে — যাতে ইভেন্ট শেষ হলে ঠিক তাকেই জাগানো যায়।", "`chan` identifies the exact wait channel so an I/O interrupt wakes only the right sleeping process."),
          ],
        },
        {
          stepTitle: t("ধাপ ৪: `ZOMBIE` জন্ম ও `waitpid()` দিয়ে মুক্তি", "Step 4: Creating and Reaping a `ZOMBIE`"),
          explain: t("চাইল্ড শেষ হওয়ার পর প্যারেন্ট `waitpid()` না ডাকা পর্যন্ত সে প্রসেস টেবিলে `Z` হয়ে বেঁচে থাকে।", "Until the parent calls `waitpid()`, an exited child lingers as a `ZOMBIE` holding its exit code."),
          lang: "c",
          code: `#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    pid_t pid = fork();
    if (pid == 0) _exit(7);        // Child exits -> ZOMBIE!
    // Run: ps -o pid,ppid,stat,cmd in another terminal during sleep
    sleep(2);
    int st = 0;
    waitpid(pid, &st, 0);          // Reaped! PCB freed now.
    printf("Child %d exited with %d\\n", (int)pid, WEXITSTATUS(st));
    return 0;
}`,
          output: `Child 4812 exited with 7`,
          breakdown: [
            t("`sleep(2)` চলাকালীন `ps` চালালে চাইল্ডের স্টেটে **`Z`** (`<defunct>`) দেখা যায়!", "Running `ps` during `sleep(2)` displays state **`Z`** (`<defunct>`)."),
            t("`waitpid()` ডাকার সাথে সাথে কার্নেল এক্সিট কোড `7` দিয়ে PCB স্লটটি `UNUSED` করে দেয়।", "`waitpid()` returns exit status `7` and transitions the PCB slot back to `UNUSED`."),
          ],
        },
      ],
      symbolWarning: {
        title: t("অপরিচিত কার্নেল শব্দ ও অক্ষর", "Kernel Letters & Symbols Decoded"),
        items: [
          { symbol: "R / S / D / Z", context: t("Linux `ps` ও `/proc/<pid>/stat`", "Linux `ps` & `/proc/<pid>/stat`"), meaning: t("`R`=Running/Ready, `S`=Interruptible Sleep (Blocked), `D`=Uninterruptible Disk Sleep, `Z`=Zombie।", "`R`=Running/Runnable, `S`=Sleeping, `D`=Uninterruptible I/O wait, `Z`=Zombie.") },
          { symbol: "EMBRYO", context: t("xv6 `enum proc_state`", "xv6 `enum proc_state`"), meaning: t("নতুন প্রসেসটি সবে তৈরি হচ্ছে — মেমোরি ও স্ট্যাক এখনও সেটআপ শেষ হয়নি।", "Process slot allocated and currently being initialized.") },
          { symbol: "PC vs SP", context: t("বিশেষ CPU রেজিস্টার", "Special CPU registers"), meaning: t("PC ধরে *কোথায় কোড চলছে* (instruction address); SP ধরে *স্ট্যাকের বর্তমান মাথা*।", "PC tracks the next instruction; SP tracks the top of the call stack.") },
          { symbol: "ofile[NOFILE]", context: t("xv6 `struct proc`", "xv6 `struct proc`"), meaning: t("এই প্রসেসের খোলা ফাইলগুলোর টেবিল — ইনডেক্সটাই হলো তোমার পরিচিত `fd`!", "Per-process open file array; its integer index IS your file descriptor `fd`!") },
        ],
      },
      expressionInspector: [
        { expr: "struct context { eip, esp, ... }", type: "register snapshot", value: "saved on switch", explanation: t("থামানো প্রসেসের রেজিস্টার প্যাক — পরে এখান থেকেই জীবন ফিরে পায়।", "Snapshot of callee-saved registers & instruction pointer for resuming.") },
        { expr: "enum proc_state::SLEEPING", type: "state", value: "Blocked", explanation: t("OSTEP-এর সাধারণ **Blocked** স্টেটের xv6 নাম।", "xv6's name for the textbook **Blocked** state.") },
        { expr: "ofile[1]", type: "struct file *", value: "stdout", explanation: t("ডিফল্ট stdout ফাইল অবজেক্টের পয়েন্টার।", "Pointer to the default standard-output open file object.") },
        { expr: "WEXITSTATUS(status)", type: "int", value: "0..255", explanation: t("`waitpid()` স্ট্যাটাস ইন্টিজার থেকে আসল ৮-বিট এক্সিট কোড বের করে।", "Extracts the child's low 8-bit exit code from the encoded wait status.") },
      ],
      traps: [
        {
          title: t("লং-রানিং সার্ভারে চাইল্ড রিপিং না করা (Zombie Leak)", "Never Reaping Finished Children (Zombie Leak)"),
          severity: "perf",
          lang: "c",
          incorrectCode: `for (int i = 0; i < 10000; i++) {
    if (fork() == 0) _exit(0);
    /* Parent never calls wait() / waitpid()! */
}`,
          errorOutput: `ps aux | grep defunct -> 10000 Z processes; fork() eventually fails with EAGAIN!`,
          correctCode: `/* Either reap synchronously with waitpid(), or handle SIGCHLD in a loop: */
while (waitpid(-1, NULL, WNOHANG) > 0) { }`,
          explanation: t(
            "প্রতিটি `ZOMBIE` RAM কম খায় ঠিকই, কিন্তু কার্নেলের PID ও প্রসেস-টেবিল স্লট আটকে রাখে — শেষমেশ নতুন কোনো প্রসেস তৈরিই করা যায় না!",
            "Zombies hold tiny memory yet occupy precious PID/process-table slots until the OS refuses further `fork()` calls.",
          ),
        },
        {
          title: t("প্রোগ্রাম আর প্রসেস গুলিয়ে ফেলা", "Confusing a Disk Program With a Running Process"),
          severity: "crash",
          lang: "c",
          incorrectCode: `/* Assuming local stack vars live inside the binary and survive across calls/runs */
char *make_greeting(void) {
    char msg[32] = "hello";
    return msg; // returns pointer to popped stack frame!
}`,
          errorOutput: `AddressSanitizer: stack-use-after-return (garbage or SIGSEGV)`,
          correctCode: `/* Heap or caller-provided buffer outlives the stack frame */
#include <string.h>
void make_greeting(char *out, size_t n) {
    strncpy(out, "hello", n - 1);
    out[n - 1] = '\\0';
}`,
          explanation: t(
            "স্ট্যাক ফ্রেম ডিস্কের প্রোগ্রামে থাকে না — এটি রানটাইমে প্রসেস তৈরির সময় OS বরাদ্দ করে এবং ফাংশন ফিরলেই নষ্ট হয়।",
            "The runtime stack is allocated dynamically per process and reclaimed on function return; never return pointers to local stack arrays.",
          ),
        },
        {
          title: t("`WEXITSTATUS(status)` ছাড়াই কাঁচা `status` প্রিন্ট করা", "Reading Raw `status` Instead of `WEXITSTATUS(status)`"),
          severity: "crash",
          lang: "c",
          incorrectCode: `int status = 0;
waitpid(child, &status, 0);
printf("child exited with %d\\n", status); // child called exit(42)!`,
          errorOutput: `child exited with 10752   // wait! 42 << 8 == 10752!`,
          correctCode: `if (WIFEXITED(status)) {
    printf("child exited with %d\\n", WEXITSTATUS(status)); // prints 42
} else if (WIFSIGNALED(status)) {
    printf("child killed by signal %d\\n", WTERMSIG(status));
}`,
          explanation: t(
            "POSIX `status` ইন্টিজারটির ভেতরে এক্সিট কোড ও সিগন্যাল নম্বর বিট-প্যাক করা থাকে। সরাসরি প্রিন্ট করলে `42 * 256 = 10752` দেখায়!",
            "POSIX bit-packs exit code and terminating signal into `status`. Always check `WIFEXITED(status)` and decode with `WEXITSTATUS(status)`.",
          ),
        },
        {
          title: t("I/O-তে সুইচ না করে বসে থাকা (`SWITCH_ON_END`)", "Stalling the CPU During Blocking I/O"),
          severity: "perf",
          lang: "c",
          incorrectCode: `/* Single-process synchronous pipeline: read -> compute -> read -> compute */
read_disk_block(block1); // CPU sits 100% idle for 10ms!
process(block1);`,
          errorOutput: `CPU utilization: 8% — disk latency dominates total wall-clock time`,
          correctCode: `/* OS multiprogramming overlaps I/O with another runnable process/async op */
submit_async_read(block2); // OS switches CPU to work on block1 immediately
process(block1);`,
          explanation: t(
            "OSTEP Ch 4 Homework-এর মূল শিক্ষা: I/O অপেক্ষার সময় অন্য Ready প্রসেস চালালে CPU utilization নাটকীয়ভাবে বেড়ে যায়।",
            "Overlapping computation with waiting I/O is the exact reason modern OSes switch out `Blocked` processes immediately.",
          ),
        },
      ],
      advancedDive: {
        heading: t("গভীরে: `IO_RUN_IMMEDIATE` বনাম `IO_RUN_LATER` এবং বাস্তব Linux", "Deep Dive: I/O Wake Policy & xv6 vs Real Linux"),
        intro: t(
          "OSTEP Ch 4-এর শেষে একটা সূক্ষ্ম কিন্তু অসাধারণ প্রশ্ন আছে: I/O শেষ হলে কাকে আগে চালাবে?",
          "OSTEP Ch 4 leaves a sharp policy teaser: when an I/O completes, should the newly Ready process run immediately?",
        ),
        blocks: [
          {
            title: t("`IO_RUN_IMMEDIATE` বনাম `IO_RUN_LATER`", "`IO_RUN_IMMEDIATE` vs `IO_RUN_LATER`"),
            body: t(
              "ধরো Process0 প্রতি মুহূর্তে শুধু ডিস্ক I/O করে আর Process1, 2, 3 দীর্ঘ CPU কাজ করে। যদি `IO_RUN_LATER` ব্যবহার করো, Process0-এর I/O শেষ হলেও তাকে বাকি ৩টি CPU জব শেষ না হওয়া পর্যন্ত অপেক্ষা করতে হয় — ডিস্ক পুরোপুরি অলস পড়ে থাকে! কিন্তু **`IO_RUN_IMMEDIATE`** ব্যবহার করলে Process0 দ্রুত জেগে পরের I/O-টি শুরু করে দেয়, ফলে CPU এবং ডিস্ক দুটোই সমান্তরালে ব্যস্ত থাকে। (MLFQ-তেও ঠিক এই যুক্তিতেই ইন্টারেক্টিভ জব বেশি প্রায়োরিটি পায়!)",
              "If an I/O-heavy job waits behind three long CPU jobs (`IO_RUN_LATER`), the disk sits idle! Running it right away (`IO_RUN_IMMEDIATE`) lets it issue its next disk request immediately, keeping both CPU and I/O devices busy in parallel.",
            ),
          },
          {
            title: t("xv6 `struct proc` বনাম Linux `task_struct`", "xv6 `struct proc` vs Linux `task_struct`"),
            body: t(
              "xv6-এ `struct proc` মাত্র ~১ ডজন ফিল্ড নিয়ে তৈরি — শেখার জন্য নিখুঁত। অন্যদিকে Linux-এর `task_struct` (প্রায় কয়েক কিলোবাইট!) একই ধারণার ওপর namespaces, cgroups (Docker/Kubernetes!), scheduling stats, signals, credentials, ও security contexts যোগ করে।",
              "xv6's tiny `struct proc` captures the pure essence. Linux's `task_struct` extends the exact same concept with namespaces, cgroups (powering containers!), scheduling entities, credentials, and security labels.",
            ),
          },
        ],
        checklist: [
          t("আমি প্রোগ্রাম (ডিস্কে) আর প্রসেস (মেমোরিতে) এর পার্থক্য স্পষ্ট করে বলতে পারি।", "I can clearly explain program vs process and list the 3 pieces of machine state."),
          t("আমি `Running`, `Ready`, `Blocked`, `ZOMBIE` এর মধ্যে প্রতিটি তীরচিহ্ন (event) আঁকতে পারি।", "I can trace every transition arrow between Running, Ready, Blocked, and Zombie."),
          t("আমি জানি `waitpid()` না করলে কেন PID টেবিল ভরে যায় এবং `WEXITSTATUS` কেন লাগে।", "I remember to reap children with `waitpid()` and decode status via `WEXITSTATUS()`."),
          t("আমি mechanism আর policy আলাদা করার সুবিধা ব্যাখ্যা করতে পারি।", "I can explain why separating OS mechanism from scheduling policy matters."),
        ],
      },
      practicePrompt: {
        title: t("অনুশীলনী: Zombie পর্যবেক্ষক ও ক্লিনার", "Exercise: Observe a Real `ZOMBIE` & Reap It"),
        prompt: t(
          "একটি C প্রোগ্রাম লেখো যা একটি চাইল্ড তৈরি করবে। চাইল্ড নিজের PID প্রিন্ট করে `42` কোড নিয়ে বেরিয়ে যাবে। প্যারেন্ট ৩ সেকেন্ড ঘুমাবে (এই সময়ে অন্য টার্মিনালে `ps -o pid,ppid,stat,cmd` চালিয়ে **`Z`** দেখো!), তারপর `waitpid()` করে এক্সিট কোড যাচাই করবে।",
          "Write a C program that forks a child printing its PID and exiting with `42`. Have the parent sleep 3 s (so you can spot **`Z`** via `ps -o pid,ppid,stat,cmd`), then call `waitpid()` and print the decoded exit code.",
        ),
        hint: t("চাইল্ডে `_exit(42)` ব্যবহার করো এবং প্যারেন্টে `WIFEXITED(st)` চেক করে `WEXITSTATUS(st)` প্রিন্ট করো।", "Use `_exit(42)` in the child and guard `WEXITSTATUS(st)` with `WIFEXITED(st)` in the parent."),
        lang: "c",
        sampleSolution: `#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    pid_t pid = fork();
    if (pid < 0) { perror("fork"); return 1; }
    if (pid == 0) {
        printf("child PID=%d exiting with 42\\n", (int)getpid());
        _exit(42);
    }
    printf("Parent sleeping 3s — inspect ZOMBIE with: ps -o pid,ppid,stat,cmd -p %d\\n", (int)pid);
    sleep(3);
    int st = 0;
    waitpid(pid, &st, 0);
    if (WIFEXITED(st)) printf("Reaped PID=%d, exit=%d\\n", (int)pid, WEXITSTATUS(st));
    return 0;
}`,
      },
      extraQuiz: [
        {
          id: "os-t0-l2-q5",
          question: t(
            "OS কেন আধুনিক প্রোগ্রামগুলোকে **lazily** লোড করে (eagerly পুরো ফাইল RAM-এ না তুলে)?",
            "Why do modern OSes load executables lazily rather than eagerly (OSTEP §4.3)?",
          ),
          options: [
            t("ডিস্ক RAM-এর চেয়ে দ্রুত বলে", "Because disks are faster than DRAM"),
            t("C স্ট্যান্ডার্ড eager লোডিং নিষিদ্ধ করেছে", "Because ISO C forbids eager loading"),
            t("যাতে প্রোগ্রাম কখনো `main()`-এ পৌঁছাতে না পারে", "To stop programs from reaching `main()`"),
            t("বড় প্রোগ্রামের অনেক কোড/ডেটা কখনোই ব্যবহৃত হয় না — দরকার অনুযায়ী লোড করলে শুরুটা দ্রুত হয় ও RAM বাঁচে", "Much code/data is never executed in a given run; lazy loading speeds up startup and saves RAM"),
          ],
          correctIndex: 3,
          explanation: t(
            "OSTEP §4.3: paging ও swapping-এর সাহায্যে OS শুধু স্পর্শ করা অংশগুলোই RAM-এ আনে — বড় অ্যাপ মুহূর্তেই ওপেন হয়!",
            "OSTEP §4.3: lazy loading via paging brings in only the code and data pages actually touched during execution.",
          ),
        },
        {
          id: "os-t0-l2-q6",
          question: t(
            "নিচের কোনটি OS-এ **mechanism** এবং **policy** বিভাজনের সঠিক উদাহরণ?",
            "Which pair correctly illustrates separating **mechanism** from **policy** in an OS?",
          ),
          options: [
            t("Mechanism = `malloc()`; Policy = `main()`", "Mechanism = `malloc()`; Policy = `main()`"),
            t("Mechanism = context switch *কীভাবে* হয়; Policy = *কোন* প্রসেসটিকে এখন চালানো হবে (scheduling)", "Mechanism = *how* a context switch executes; Policy = *which* process runs next (scheduling)"),
            t("Mechanism = *কোন* প্রসেস আগে চলবে; Policy = রেজিস্টার *কীভাবে* সেভ হবে", "Mechanism = *which* process runs next; Policy = *how* registers are saved"),
            t("দুটো একই জিনিস, শুধু আলাদা নাম", "They are synonyms with no design difference"),
          ],
          correctIndex: 1,
          explanation: t(
            "OSTEP §4 Tip (Separate Policy and Mechanism): Mechanism প্রশ্নের উত্তর দেয় 'কীভাবে?' আর Policy উত্তর দেয় 'কোনটি?' — তাই ইঞ্জিন না বদলে শিডিউলার বদলানো যায়।",
            "Mechanism answers 'how?' while policy answers 'which?' — keeping low-level switching code reusable across scheduling algorithms.",
          ),
        },
      ],
      nextBridge: {
        text: t(
          "এখন আমরা দেখব প্রসেস বানানোর সেই অদ্ভুত ও জাদুকরী UNIX ত্রিফলা — `fork()`, `wait()`, আর `exec()` — এবং কেন এদের আলাদা রাখাটাই শেল রিডাইরেকশন ও পাইপের আসল রহস্য!",
          "Next, master the wonderfully strange UNIX trio — `fork()`, `wait()`, and `exec()` — and see why splitting them makes shell redirection and pipes effortless.",
        ),
        nextSlug: "ostep-process-api-fork-exec-wait",
        nextTitle: t("`fork()`, `exec()` ও `wait()` API", "Process API: `fork()`, `exec()`, `wait()`"),
      },
    },
  },

  // =========================================================================
  // LESSON 103: ostep-process-api-fork-exec-wait
  // =========================================================================
  {
    slug: "ostep-process-api-fork-exec-wait",
    stageId: 2,
    order: 103,
    osCurriculumTier: 0,
    codeMode: "c-only",
    title: t(
      "UNIX Process API: `fork()`, `wait()`, `exec()` এবং শেল পাইপ ও রিডাইরেকশনের রহস্য",
      "UNIX Process API: `fork()`, `wait()`, `exec()` & Why Shells Love the Split",
    ),
    shortTitle: t("`fork`, `exec`, `wait`", "`fork`, `exec`, `wait`"),
    summary: t(
      "কেন `fork()` একবার কল করে দুবার রিটার্ন দেয়; `wait()`/`waitpid()` কীভাবে নন-ডিটারমিনিজম থামিয়ে এক্সিট কোড আনে; `execvp()` কীভাবে নতুন প্রসেস না বানিয়েই কোড বদলে ফেলে; আর কেন `fork` ও `exec` আলাদা রাখাই `wc p4.c > out.txt` ও `grep | wc -l`-কে সম্ভব করেছে (Lampson's Law) — সাথে সিগন্যাল ও user/`root` কন্ট্রোল।",
      "Why `fork()` returns twice (child PID vs `0`), how `wait()`/`waitpid()` enforces order and reaps zombies, how `execvp()` transforms an image without changing its PID, and why splitting `fork` and `exec` makes shell redirection (`>`) and pipes (`|`) effortless — plus signals, users, and `root`.",
    ),
    readMinutes: 24,
    difficulty: "Intermediate",
    prerequisites: ["ostep-process-abstraction-states"],
    whyItMatters: t(
      "Bash/Zsh টার্মিনালে তুমি প্রতিদিন যে `cmd > out.txt` বা `grep foo | wc -l` চালাও — তার পেছনে কোনো জাদু নেই, আছে শুধু `fork()` → `dup2()`/`pipe()` → `execvp()` → `waitpid()`! এই প্যাটার্নটা আয়ত্ত করলে তুমি নিজেই একটা মিনি-শেল লিখতে পারবে এবং প্রোডাকশন সার্ভারের ফর্ক-লিক বা হ্যাং করা পাইপ ডিবাগ করতে পারবে।",
      "Every `cmd > out.txt` and `grep foo | wc -l` you type in bash/zsh boils down to `fork()` → `dup2()`/`pipe()` → `execvp()` → `waitpid()`. Master this split and you can write your own shell and diagnose leaked pipes or hung child processes in production.",
    ),
    mentalModel: {
      heading: t(
        "`fork()` যমজ বানায়, মাঝের ফাঁকা সময়ে শেল তার পোশাক বদলায়, আর `exec()` তার মগজ বদলে দেয়!",
        "`fork()` Clones a Twin, the Shell Rewires It in the Gap, and `exec()` Swaps Its Brain",
      ),
      paragraphs: [
        t(
          "**`fork()` — সবচেয়ে অদ্ভুত ফাংশন:** OSTEP মজা করে বলে, `fork()` হলো তোমার জীবনে দেখা সবচেয়ে অদ্ভুত রুটিন! তুমি একবার কল করবে, আর রিটার্ন পাবে **দুইবার** — প্যারেন্টের ভেতরে রিটার্ন হয় নতুন **child-এর PID (> 0)**, আর নতুন জন্ম নেওয়া চাইল্ডের ভেতরে রিটার্ন হয় **`0`** (আর ব্যর্থ হলে প্যারেন্টে `-1`)। চাইল্ড `main()` থেকে শুরু হয় না — বরং যেন সে নিজেই `fork()` কল করে এইমাত্র ফিরে এসেছে!",
          "**`fork()` — Called Once, Returns Twice:** Right after `fork()`, two nearly identical processes sit at the exact same next line. The child does NOT restart at `main()`; it wakes up as if returning from `fork()` with return value **`0`**, while the parent receives the **child's PID (`> 0`)** (or `-1` on failure).",
        ),
        t(
          "**`wait()` / `waitpid()` — শৃঙ্খলা ফিরিয়ে আনা:** `fork()` করার পর Scheduler আগে প্যারেন্ট চালাবে নাকি চাইল্ড চালাবে, তা আমরা আগে থেকে নিশ্চিত করে বলতে পারি না (non-determinism)। প্যারেন্ট যদি `wait()` বা `waitpid()` ডাকে, তাহলে সে ব্লক হয়ে অপেক্ষা করে যতক্ষণ না চাইল্ড শেষ হয় — ফলে চাইল্ডের আউটপুট আগে আসে এবং চাইল্ড `ZOMBIE` থেকে পরিষ্কার হয়ে যায়।",
          "**`wait()` / `waitpid()` — Restoring Determinism:** Without waiting, either parent or child may be scheduled first. Calling `wait()` blocks the parent until a child terminates — ordering output reliably and reaping the zombie PCB.",
        ),
        t(
          "**`exec()` — নতুন প্রসেস নয়, নতুন প্রোগ্রাম:** `execvp()` কল করলে OS নতুন PID বানায় না; বরং চলমান প্রসেসের কোড ও স্ট্যাটিক ডেটা মুছে নতুন এক্সিকিউটেবলের (`wc`, `ls`, `grep`) কোড বসিয়ে দেয়, স্ট্যাক ও হিপ নতুন করে সাজায়, আর সেখান থেকেই চলা শুরু করে। **সফল `exec()` কখনো রিটার্ন করে না!** (পরের লাইনটি শুধু তখনই চলে যখন `exec` ব্যর্থ হয়!)",
          "**`exec()` — Transform, Don't Spawn:** `execvp()` overwrites the current process's code/static data, re-initializes stack and heap, and jumps to the new program's `main()` — keeping the **same PID**. A successful `exec()` **never returns**; code after it executes only on error.",
        ),
        t(
          "**কেন আলাদা রাখা হলো? (Lampson's Law: Get it right!)** একটা ফাংশনেই (`spawn`) না সেরে `fork()` ও `exec()` আলাদা রাখায় শেল (যা আসলে একটা সাধারণ user প্রোগ্রাম!) একটা জাদুকরী সুযোগ পায়: চাইল্ডের ভেতরে **`fork()`-এর পরে এবং `exec()`-এর আগে** কোড চালিয়ে `stdout` ঘুরিয়ে ফাইলে (`>`) পাঠানো বা পাইপ (`|`) জুড়ে দেওয়া যায় — কারণ **খোলা file descriptor গুলো `exec()` পার হয়েও খোলা থাকে**! `wc` বা `grep` প্রোগ্রামকে একটুও বদলাতে হয় না!",
          "**Why the Split? (Lampson's Law):** Separating `fork()` from `exec()` gives the shell (just an ordinary user program!) a golden window inside the child *after* `fork()` and *before* `exec()`. Because **open file descriptors survive `exec()`**, the shell can rewire stdout to a file (`>`) or a kernel pipe (`|`) without modifying `wc` or `grep` at all!",
        ),
      ],
      analogy: t(
        "ভাবো একটা টিভি শো-তে তুমি একটা হুবহু ক্লোন বানালে (`fork`)। স্টেজে নতুন স্ক্রিপ্ট হাতে নামার (`exec`) আগেই ক্লোনটার মাইক্রোফোন খুলে রেকর্ডিং ফাইলে জুড়ে দিলে (`dup2`)। দর্শক (মূল `wc` প্রোগ্রাম) টেরও পেল না — সে শুধু তার স্বাভাবিক সংলাপ বললো, আর সব রেকর্ড হয়ে গেল ফাইলে!",
        "Clone yourself (`fork`), hand the clone a new microphone cable plugged straight into a recorder (`dup2`) *before* swapping its script (`exec`). The script (`wc`) never knows or cares that its voice goes to disk instead of the speakers.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি প্রোগ্রামে `printf(\"hi\");` (শেষে `\\n` নেই এবং `fflush` নেই!) লেখার ঠিক পরের লাইনে `fork(); printf(\"!\\n\");` লিখলে এবং `./a.out | cat` দিয়ে চালালে স্ক্রিনে কী দেখাবে?",
        "Suppose a program runs `printf(\"hi\");` (no `\\n`, no `fflush`), then `fork(); printf(\"!\\n\");`, invoked via `./a.out | cat`. What prints?",
      ),
      answer: t(
        "`hi!` **দুবার** (`hi!\\nhi!`)! কারণ পাইপে `stdout` ফুল-বাফারড; `fork()` করার সময় প্যারেন্টের user-space stdio বাফারে থাকা `hi` চাইল্ডও কপি করে নিয়ে যায়, তারপর দুজনই `!\\n` যোগ করে ফ্লাশ করে!",
        "`hi!` prints **twice** (`hi!\\nhi!`)! On a pipe, `stdout` is fully buffered; `fork()` duplicates the unflushed user-space buffer into the child, so both flush `hi!`.",
      ),
    },
    visualizerId: "process-fork-tree",
    visualizerIntro: t(
      "**`fork()` / `exec()` / `wait()` Process Tree** ট্যাবে চলে যাও! একটি নোড সিলেক্ট করে `fork()` চাপো (প্যারেন্ট পায় `child_pid`, চাইল্ড পায় `0`), চাইল্ডে `exec()` চালিয়ে একই PID-তে `/bin/ls` লোড করো, তারপর `exit()` ও `wait()` দিয়ে রিপিং করে দেখো!",
      "Switch to the **`fork()` / `exec()` / `wait()` Process Tree** tab! Select any node and click `fork()`, `exec()` (replaces the image while keeping the same PID!), `exit()` (ZOMBIE), and `wait()` (reap).",
    ),
    codeExample: {
      title: t(
        "OSTEP `p4.c`-এর আধুনিক রূপ: `fork()` + `dup2()` রিডাইরেকশন + `execvp()` + `waitpid()`",
        "Modern OSTEP `p4.c`: `fork()` + `dup2()` Redirection + `execvp()` + `waitpid()`",
      ),
      description: t(
        "এটি ঠিক একটা UNIX শেলের মতো `wc p4_demo.txt > p4.output` চালায় — মাঝখানের `fork()`-`exec()` ফাঁকা সময়ে `dup2` দিয়ে `STDOUT_FILENO` ঘুরিয়ে দেয়, আর প্যারেন্ট `waitpid()` দিয়ে অপেক্ষা করে ফলাফল পড়ে দেখায়।",
        "Emulates `wc p4_demo.txt > p4.output` just like a real shell: rewires `STDOUT_FILENO` inside the `fork()`–`exec()` window using `dup2()`, reaps the child with `waitpid()`, then reads back the redirected output.",
      ),
      c: {
        code: `#define _POSIX_C_SOURCE 200809L
#include <fcntl.h>
#include <stdio.h>
#include <stdlib.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    const char *in_file = "p4_in.txt";
    const char *out_file = "p4_out.txt";

    // Create a small input file for wc to count
    int infd = open(in_file, O_WRONLY | O_CREAT | O_TRUNC | O_CLOEXEC, 0644);
    if (infd < 0) { perror("open input"); return 1; }
    const char sample[] = "virtualization\\nconcurrency\\npersistence\\n";
    if (write(infd, sample, sizeof sample - 1) != (ssize_t)(sizeof sample - 1)) {
        perror("write input"); close(infd); return 1;
    }
    close(infd);

    fflush(NULL); // critical before fork() so buffers are never printed twice!
    printf("parent (pid:%d) launching wc > %s\\n", (int)getpid(), out_file);
    fflush(stdout);

    pid_t rc = fork();
    if (rc < 0) {
        perror("fork");
        return 1;
    } else if (rc == 0) {
        // Child: inside the golden fork()-to-exec() gap!
        int outfd = open(out_file, O_WRONLY | O_CREAT | O_TRUNC | O_CLOEXEC, 0644);
        if (outfd < 0) { perror("open out"); _exit(127); }
        if (dup2(outfd, STDOUT_FILENO) < 0) { perror("dup2"); _exit(127); }
        close(outfd); // fd 1 now refers to out_file; note STDOUT_FILENO lacks CLOEXEC

        char *myargs[] = { "wc", "-l", (char *)in_file, NULL }; // NULL-terminated!
        execvp(myargs[0], myargs);
        // Only reached if execvp() fails!
        perror("execvp");
        _exit(127);
    } else {
        int status = 0;
        pid_t w = waitpid(rc, &status, 0);
        if (w < 0) { perror("waitpid"); return 1; }
        printf("reaped child %d (exit=%d)\\n",
               (int)w, WIFEXITED(status) ? WEXITSTATUS(status) : -1);

        // Read back what wc wrote into p4_out.txt
        int rfd = open(out_file, O_RDONLY | O_CLOEXEC);
        if (rfd >= 0) {
            char buf[128];
            ssize_t n = read(rfd, buf, sizeof buf - 1);
            if (n > 0) { buf[n] = '\\0'; printf("redirected output: %s", buf); }
            close(rfd);
        }
    }

    unlink(in_file);
    unlink(out_file);
    return 0;
}`,
        note: t(
          "দুটি সূক্ষ্ম সুরক্ষা লক্ষ করো: (১) `fork()`-এর আগে `fflush(NULL)` (ডবল প্রিন্ট ঠেকায়), আর (২) `execvp()` ব্যর্থ হলে `exit()` নয়, **`_exit(127)`** (প্যারেন্টের stdio বাফার দুবার ফ্লাশ না করার জন্য!)। `outfd`-এ `O_CLOEXEC` থাকলেও `dup2(outfd, STDOUT_FILENO)` নতুন স্লট `1`-এ `FD_CLOEXEC` কপি করে না — তাই `execvp`-এর পরও `stdout` খোলা থাকে!",
          "Two subtle guards: (1) `fflush(NULL)` before `fork()` prevents duplicated stdio output; (2) calling `_exit(127)` on `execvp()` failure avoids double-flushing inherited buffers. Note `dup2()` clears `FD_CLOEXEC` on slot `1`, so `stdout` stays open across `execvp()` while the extra `outfd` closes cleanly!",
        ),
        runCmd: "gcc -Wall -Wextra -std=c17 fork_exec_redir.c -o fork_exec_redir && ./fork_exec_redir",
      },
      rust: rustStub("UNIX fork, exec, wait"),
      csharp: csharpStub("UNIX fork, exec, wait"),
    },
    keyTakeaways: [
      {
        title: t("`fork()` দুবার রিটার্ন করে: প্যারেন্ট=`child_pid`, চাইল্ড=`0`", "`fork()` Returns Twice: Parent=`child_pid`, Child=`0`"),
        detail: t(
          "দুজনের আলাদা প্রাইভেট অ্যাড্রেস স্পেস থাকে; তবে খোলা file descriptor গুলো একই open file description (এবং offset!) শেয়ার করে।",
          "Both own private address spaces, yet duplicated fds share the underlying kernel open file description and offset.",
        ),
      },
      {
        title: t("সফল `exec()` কখনো রিটার্ন করে না", "A Successful `exec()` Never Returns"),
        detail: t(
          "এটি একই PID-এর ভেতর প্রোগ্রামের কোড ও ডেটা বদলে দেয়। `execvp()`-এর পরের লাইনে পৌঁছা মানেই ব্যর্থ হয়েছে — সাথে সাথে `perror` ও `_exit(127)` করো!",
          "`exec()` replaces the image under the same PID. Code after it runs ONLY on failure — call `perror` and `_exit(127)` immediately.",
        ),
      },
      {
        title: t("`fork()` ও `exec()`-এর মাঝখানের ফাঁকাই শেলের জাদু", "The `fork()`–`exec()` Gap Powers the Shell"),
        detail: t(
          "ফাইল রিডাইরেকশন (`>`), পাইপ (`|`), `cd` ও এনভায়রনমেন্ট সেটআপ — সবই হয় চাইল্ডে `exec()` ডাকার ঠিক আগে।",
          "Redirection (`>`), pipes (`|`), environment tweaks, and working directories are all wired between `fork()` and `exec()`.",
        ),
      },
      {
        title: t("সিগন্যাল ও user প্রটেকশন", "Signals & Multi-User Protection"),
        detail: t(
          "`Ctrl-C` পাঠায় `SIGINT`, `Ctrl-Z` পাঠায় `SIGTSTP` (`fg` দিয়ে পুনরায় চালু)। সাধারণ ইউজার শুধু নিজের প্রসেসে সিগন্যাল পাঠাতে পারে; `root` পারে সবগুলোয়!",
          "`Ctrl-C` sends `SIGINT`, `Ctrl-Z` sends `SIGTSTP`. Regular users control only their own processes; `root` controls all.",
        ),
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "os-t0-l3-q1",
        question: t(
          "OSTEP `p1.c`-এর মতো `int x = 100; int rc = fork(); if (rc == 0) { x = 200; } else { wait(NULL); printf(\"%d\\n\", x); }` — প্যারেন্ট কী প্রিন্ট করবে?",
          "In `int x = 100; int rc = fork(); if (rc == 0) { x = 200; } else { wait(NULL); printf(\"%d\\n\", x); }`, what does the parent print?",
        ),
        options: [
          t("`100`, কারণ `fork()`-এর পর প্যারেন্ট ও চাইল্ডের আলাদা private address space থাকে", "`100`, because parent and child have independent private address spaces"),
          t("`200`, কারণ চাইল্ড `x` বদলে দিয়েছে", "`200`, because the child updated `x`"),
          t("`300`", "`300`"),
          t("কম্পাইল হবে না", "Does not compile"),
        ],
        correctIndex: 0,
        explanation: t(
          "OSTEP Ch 5 Homework Q1: চাইল্ডের কাছে প্যারেন্টের মেমোরির আলাদা কপি (বাস্তবে Copy-on-Write) থাকে। চাইল্ড `x = 200` করলে শুধু নিজের কপিটাই বদলায়!",
          "OSTEP Ch 5 Homework Q1: the child receives its own private memory copy (backed by Copy-on-Write). Writing `x = 200` never touches the parent's `x`.",
        ),
      },
      {
        id: "os-t0-l3-q2",
        question: t(
          "একটি প্রোগ্রামে `fork()`-এর পর চাইল্ড `execvp(\"wc\", myargs)` কল করে সফল হলো। চাইল্ডের **PID** এবং পরের লাইনে থাকা `printf(\"done\\n\")` সম্পর্কে কোনটি সত্য?",
          "After `fork()`, the child calls `execvp(\"wc\", myargs)` and it succeeds. What is true about the child's PID and a `printf(\"done\\n\")` right after `execvp()`?",
        ),
        options: [
          t("নতুন PID তৈরি হয় এবং `done` প্রিন্ট হয়", "A brand-new PID is created and `done` prints"),
          t("প্যারেন্টের PID বদলে যায়", "The parent's PID changes"),
          t("PID `0` হয়ে যায় এবং `done` দুবার প্রিন্ট হয়", "PID becomes `0` and `done` prints twice"),
          t("PID আগেরটাই থাকে এবং `done` **কখনো প্রিন্ট হয় না**", "The PID stays the same and `done` **never prints**"),
        ],
        correctIndex: 3,
        explanation: t(
          "OSTEP §5.3: `exec()` নতুন প্রসেস বানায় না — বরং একই প্রসেসের কোড ও ডেটা বদলে দেয়। তাই PID এক থাকে আর সফল হলে কখনো রিটার্ন করে না!",
          "OSTEP §5.3: `exec()` transforms the current process in place — same PID, and a successful call never returns.",
        ),
      },
      {
        id: "os-t0-l3-q3",
        question: t(
          "UNIX-এ `spawn(cmd)`-এর মতো একক কল না রেখে `fork()` আর `exec()` আলাদা রাখার সবচেয়ে বড় কারণ কী?",
          "What is the primary motivation for splitting `fork()` and `exec()` instead of providing only a single `spawn()` call (OSTEP §5.4)?",
        ),
        options: [
          t("এতে সবসময় নতুন প্রসেস ছাড়া কাজ হয়", "Because it avoids creating processes altogether"),
          t("`fork()`-এর পরে এবং `exec()`-এর আগে শেল চাইল্ডের পরিবেশ বদলাতে পারে (I/O redirection, pipe, env var) — `wc` বা `grep` না বদলেই!", "It lets the shell execute setup code inside the child between `fork()` and `exec()` (redirection, pipes, env vars) without modifying target programs"),
          t("কারণ C ভাষায় দুটির বেশি আর্গুমেন্ট পাস করা যায় না", "Because C cannot pass more than two arguments"),
          t("যাতে `wait()` কল করা না লাগে", "To eliminate the need for `wait()`"),
        ],
        correctIndex: 1,
        explanation: t(
          "OSTEP §5.4 (Motivating the API): যেহেতু খোলা fd `exec()` পার হয়েও খোলা থাকে, তাই মাঝখানের ফাঁকা সময়ে `dup2`/`pipe` করে দিলেই শেল রিডাইরেকশন ও পাইপ তৈরি হয়ে যায়!",
          "Because open fds survive `exec()`, tweaking fds between `fork()` and `exec()` enables arbitrary shell redirection and pipelines transparently.",
        ),
      },
      {
        id: "os-t0-l3-q4",
        question: t(
          "`pipe(p)` ব্যবহার করে চাইল্ড `wc -l` চালাচ্ছে যার `stdin` হলো `p[0]`। প্যারেন্ট `p[1]`-এ ডেটা লেখা শেষ করেও যদি `close(p[1])` করতে ভুলে যায়, কী হবে?",
          "A child running `wc -l` reads from pipe read-end `p[0]`. If the parent finishes writing to `p[1]` and forgets to call `close(p[1])`, what happens?",
        ),
        options: [
          t("`wc -l` `-1` রিটার্ন করবে", "`wc -l` returns `-1`"),
          t("কার্নেল ৫ সেকেন্ড পর পাইপ মুছে দেয়", "The kernel auto-closes the pipe after 5 seconds"),
          t("`wc -l` EOF না পেয়ে চিরতরে ব্লক করে হ্যাং হয়ে থাকবে — প্যারেন্টও `wait()`-এ আটকে ডেডলক!", "`wc -l` blocks forever waiting for EOF — and if the parent calls `wait()`, both deadlock!"),
          t("`wc -l` সাথে সাথে সঠিক সংখ্যা প্রিন্ট করে বেরিয়ে যায়", "`wc -l` immediately prints the right count and exits"),
        ],
        correctIndex: 2,
        explanation: t(
          "পাইপে EOF আসে শুধু তখনই যখন *সব* write-end fd বন্ধ হয়! প্যারেন্ট `p[1]` খোলা রাখলে চাইল্ড ভাবে আরও ডেটা আসবে।",
          "A pipe delivers EOF only when EVERY open reference to its write end (`p[1]`) is closed across all processes.",
        ),
      },
    ],
    furtherReading: [
      {
        title: "Operating Systems: Three Easy Pieces (OSTEP)",
        author: "Remzi H. Arpaci-Dusseau & Andrea C. Arpaci-Dusseau",
        section: t(
          "Ch 5: Interlude: Process API — §5.1–5.7 ও Homework (বই পৃ. ৪১–৫৫; PDF `05_cpu-api.pdf` পৃ. ১–১৫)",
          "Ch 5: Interlude: Process API — §5.1–5.7 & Homework (book pp. 41–55; PDF `05_cpu-api.pdf` pp. 1–15)",
        ),
        isFree: true,
        url: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
      },
      {
        title: "A fork() in the road (HotOS '19)",
        author: "Andrew Baumann, Jonathan Appavoo, Orran Krieger, Timothy Roscoe",
        section: t("OSTEP §5.7-এ উল্লেখিত `fork()`-এর সমালোচনা ও `spawn()` প্রস্তাব (`05_cpu-api.pdf` পৃ. ১০, ১২ [B+19])", "Critique of `fork()` advocating `spawn()`, cited in OSTEP §5.7 (`05_cpu-api.pdf` pp. 10, 12 [B+19])"),
      },
      {
        title: "Advanced Programming in the UNIX Environment, 3e",
        author: "W. Richard Stevens & Stephen A. Rago",
        section: t("Ch 8 (Process Control) & Ch 10 (Signals) — OSTEP [SR05]", "Ch 8 (Process Control) & Ch 10 (Signals) — cited as [SR05]"),
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে: ৫টি Process API শব্দ", "Before You Start: 5 Process API Terms"),
        intro: t(
          "`fork`/`exec`/`wait` কোড পড়তে গেলে এই পাঁচটি জিনিস মাথায় রাখো।",
          "Keep these five ideas handy whenever reading UNIX process code.",
        ),
        terms: [
          { term: "fork()", meaning: t("বর্তমান প্রসেসের প্রায় হুবহু ক্লোন তৈরি করে; প্যারেন্ট পায় child PID, চাইল্ড পায় `0`।", "Creates a near-exact clone; parent gets child PID, child gets `0`.") },
          { term: "exec() family", meaning: t("একই PID রেখে বর্তমান প্রসেসের কোড/ডেটা নতুন প্রোগ্রাম দিয়ে বদলে দেয় (`execl/p/e`, `execv/p/e`)।", "Replaces current process image with a new executable under the same PID.") },
          { term: "wait() / waitpid()", meaning: t("চাইল্ড শেষ না হওয়া পর্যন্ত ব্লক করে এবং তার zombie PCB মুছে এক্সিট স্ট্যাটাস দেয়।", "Blocks until child exits, collects exit status, and frees its zombie PCB.") },
          { term: "pipe()", meaning: t("কার্নেলের ভেতরে একটি একমুখী বাইট-কিউ তৈরি করে: `p[0]`=read end, `p[1]`=write end।", "Creates an in-kernel unidirectional byte queue: `p[0]` reads, `p[1]` writes.") },
          { term: "Signal / root", meaning: t("`kill()`/`SIGINT`/`SIGTSTP` দিয়ে প্রসেস নিয়ন্ত্রণ; সাধারণ ইউজার শুধু নিজের প্রসেসে পারে, `root` সবগুলোয়।", "External notifications controlling processes; restricted to owner or superuser (`root`).") },
        ],
      },
      naiveExample: {
        heading: t("নাইভ কোড: `fork()` ছাড়াই `execvp()` কল করা!", "Naive Code: Calling `execvp()` Without `fork()`"),
        intro: t(
          "অনেকে ভাবে `execvp()` বুঝি `system()`-এর মতো নতুন কমান্ড চালিয়ে ফিরে আসবে! চালিয়ে দেখো পরের লাইনটি আর কখনো ছাপে কি না।",
          "Beginners often think `execvp()` spawns a command and returns like `system()`. Watch what happens to the line after it.",
        ),
        lang: "c",
        code: `#include <stdio.h>
#include <unistd.h>

int main(void) {
    printf("Before exec\\n");
    char *args[] = { "echo", "Hello from echo!", NULL };
    execvp(args[0], args);
    printf("After exec (I want to run this next!)\\n");
    return 0;
}`,
        output: `Before exec
Hello from echo!
(process exits — "After exec" NEVER prints!)`,
        whyItFailed: [
          t("`execvp()` নতুন প্রসেস বানায় না; এটি তোমার পুরো `main()` প্রোগ্রামটাকে `echo` দিয়ে প্রতিস্থাপন করে দেয়।", "`execvp()` overwrites your entire running image with `echo` instead of creating a child."),
          t("তাই `echo` শেষ হলেই প্রসেস শেষ হয়ে যায় — তোমার পরের কোড মেমোরিতে আর নেই!", "Once `echo` exits, the process dies — your original code is already gone from memory."),
          t("সমাধান: আগে `fork()` করো, চাইল্ডে `execvp()` চালাও, আর প্যারেন্টে `waitpid()` ডাকো।", "Fix: `fork()` first, run `execvp()` inside the child, and `waitpid()` inside the parent."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: `fork()` এবং নন-ডিটারমিনিজম (`p1.c`)", "Step 1: `fork()` and Non-Determinism (`p1.c`)"),
          explain: t("একবার কল, দুটি রিটার্ন, আর কে আগে চলবে তা ঠিক করে OS scheduler!", "One call, two returns — and the scheduler picks who prints first."),
          lang: "c",
          code: `#include <stdio.h>
#include <unistd.h>

int main(void) {
    printf("hello (pid:%d)\\n", (int)getpid());
    int rc = fork();
    if (rc < 0) return 1;
    else if (rc == 0) printf("child (pid:%d)\\n", (int)getpid());
    else printf("parent of %d (pid:%d)\\n", rc, (int)getpid());
    return 0;
}`,
          output: `hello (pid:29146)
parent of 29147 (pid:29146)
child (pid:29147)   // Or child BEFORE parent on another run!`,
          breakdown: [
            t("`hello` শুধু একবার প্রিন্ট হয়েছে কারণ চাইল্ডের জন্ম হয়েছে `fork()` লাইনের ঠিক পরে।", "`hello` prints once because the child starts right after `fork()`, never from `main()`."),
            t("`rc == 0` মানে চাইল্ড; `rc > 0` মানে প্যারেন্ট (আর `rc` হলো চাইল্ডের PID)।", "`rc == 0` identifies the child; `rc > 0` gives the parent its child's PID."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: `wait()` দিয়ে আউটপুট নিশ্চিত করা (`p2.c`)", "Step 2: Ordering With `wait()` (`p2.c`)"),
          explain: t("প্যারেন্ট `wait(NULL)` ডাকলে চাইল্ড সবসময় আগে শেষ করবে।", "Adding `wait(NULL)` forces the parent to wait so child output lands first."),
          lang: "c",
          code: `#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    int rc = fork();
    if (rc == 0) {
        printf("child (pid:%d)\\n", (int)getpid());
    } else if (rc > 0) {
        int rc_wait = wait(NULL);
        printf("parent of %d (rc_wait:%d)\\n", rc, rc_wait);
    }
    return 0;
}`,
          output: `child (pid:29267)
parent of 29267 (rc_wait:29267)`,
          breakdown: [
            t("প্যারেন্ট আগে চললেও সে `wait()`-এ ব্লক হয়ে যায় যতক্ষণ না চাইল্ড বেরিয়ে যায়।", "Even if the parent wins the CPU first, `wait()` pauses it until the child finishes."),
            t("একাধিক চাইল্ড থাকলে নির্দিষ্ট কাউকে অপেক্ষা করতে **`waitpid(target_pid, &st, 0)`** ব্যবহার করো।", "When managing multiple children, prefer `waitpid(pid, &st, 0)` to target a specific child."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: `execvp()` দিয়ে অন্য প্রোগ্রাম চালানো (`p3.c`)", "Step 3: Launching Another Program With `execvp()` (`p3.c`)"),
          explain: t("চাইল্ডের ভেতরে `wc` লোড করো — `myargs` অবশ্যই `NULL` দিয়ে শেষ হবে!", "Replace the child with `wc`; always terminate `myargs` with `NULL`."),
          lang: "c",
          code: `#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    pid_t rc = fork();
    if (rc == 0) {
        char *myargs[] = { "wc", "p3.c", NULL };
        execvp(myargs[0], myargs);
        perror("execvp failed");
        _exit(127);
    } else if (rc > 0) {
        waitpid(rc, NULL, 0);
        printf("child %d finished\\n", (int)rc);
    }
    return 0;
}`,
          output: ` 29 107 1030 p3.c
child 29384 finished`,
          breakdown: [
            t("`execvp`-এর `v` মানে argv array (vector), আর `p` মানে `PATH` এনভায়রনমেন্ট ভ্যারিয়েবলে `wc` খোঁজা।", "In `execvp`, `v` means argument vector (`char *[]`) and `p` means search `PATH`."),
            t("`exec` সফল হলে কখনোই `perror`-এ আসে না।", "`perror` runs only if the binary wasn't found or couldn't execute."),
          ],
        },
        {
          stepTitle: t("ধাপ ৪: `close(1) + open()` কেন কাজ করে (`p4.c`)", "Step 4: Why `close(STDOUT_FILENO); open(...)` Redirects"),
          explain: t("UNIX সবসময় সবচেয়ে ছোট খালি fd দেয় — `1` খালি করতেই `open()` পায় ঠিক `1`!", "UNIX allocates the lowest free fd — freeing slot `1` makes `open()` capture stdout."),
          lang: "c",
          code: `/* Inside child before execvp(): */
close(STDOUT_FILENO); // frees fd slot 1!
open("./p4.output", O_CREAT | O_WRONLY | O_TRUNC, 0644); // gets fd slot 1!
char *myargs[] = { "wc", "p4.c", NULL };
execvp(myargs[0], myargs);`,
          output: `$ cat p4.output
 32 109 846 p4.c`,
          breakdown: [
            t("প্রোডাকশনে `close(1)+open()`-এর চেয়ে **`dup2(fd, STDOUT_FILENO)`** ব্যবহার করো — এটি অ্যাটমিক এবং স্পষ্ট।", "In production, prefer atomic `dup2(fd, STDOUT_FILENO)` + `close(fd)` over `close(1)+open()`."),
            t("`exec` পার হয়েও খোলা fd (যেগুলোয় `FD_CLOEXEC` নেই) টিকে থাকে।", "Descriptors without `FD_CLOEXEC` survive straight across `execvp()`."),
          ],
        },
        {
          stepTitle: t("ধাপ ৫: `pipe()` দিয়ে দুটি কমান্ড জোড়া (`cmd1 | cmd2`)", "Step 5: Connecting Two Children With `pipe()`"),
          explain: t("এক চাইল্ডের `stdout` → `p[1]`, অন্য চাইল্ডের `stdin` → `p[0]` — আর সব অব্যবহৃত প্রান্ত বন্ধ!", "Wire child 1 stdout to `p[1]`, child 2 stdin to `p[0]`, and close every unused end."),
          lang: "c",
          code: `int p[2];
if (pipe(p) < 0) return 1;
if (fork() == 0) {
    dup2(p[1], STDOUT_FILENO);
    close(p[0]); close(p[1]);
    execlp("printf", "printf", "a\\nb\\nc\\n", (char *)NULL);
    _exit(127);
}
if (fork() == 0) {
    dup2(p[0], STDIN_FILENO);
    close(p[0]); close(p[1]);
    execlp("wc", "wc", "-l", (char *)NULL);
    _exit(127);
}
close(p[0]); close(p[1]); // crucial so wc sees EOF!
wait(NULL); wait(NULL);`,
          output: `3`,
          breakdown: [
            t("তিন জায়গায় (`child1`, `child2`, `parent`) পাইপের দুই প্রান্তই খোলা থাকে `fork()`-এর পর।", "After two forks, all three processes hold copies of both `p[0]` and `p[1]`."),
            t("প্যারেন্ট `close(p[1])` না করলে `wc -l` কখনোই EOF পাবে না!", "Closing `p[1]` in the parent (and `child2`) is mandatory for `wc -l` to receive EOF."),
          ],
        },
      ],
      symbolWarning: {
        title: t("Process API চিহ্ন ও ফাঁদ", "Symbols & Variants Decoded"),
        items: [
          { symbol: "execl/p/e vs execv/p/e", context: t("Linux-এর ৬টি `exec` ভ্যারিয়েন্ট", "6 Linux `exec` variants"), meaning: t("`l`=list args, `v`=array args, `p`=search `PATH`, `e`=custom `envp[]`।", "`l`=list, `v`=vector array, `p`=search `PATH`, `e`=custom environment.") },
          { symbol: "exit() vs _exit()", context: t("চাইল্ড প্রসেস বন্ধ করা", "Terminating a forked child"), meaning: t("`exit()` stdio বাফার ফ্লাশ করে ও `atexit` চালায়; `exec` ব্যর্থ হলে চাইল্ডে **`_exit()`** নিরাপদ!", "`exit()` flushes inherited stdio buffers; use `_exit()` in forked children after failed `exec`.") },
          { symbol: "p[0] vs p[1]", context: t("`int p[2]; pipe(p);`", "`int p[2]; pipe(p);`"), meaning: t("`p[0]` থেকে পড়ো (Read / stdin), `p[1]`-এ লেখো (Write / stdout)।", "`p[0]` is read end, `p[1]` is write end.") },
          { symbol: "SIGINT / SIGTSTP", context: t("`Ctrl-C` / `Ctrl-Z`", "`Ctrl-C` / `Ctrl-Z`"), meaning: t("`SIGINT` সাধারণত প্রসেস থামায়/মারে; `SIGTSTP` বিরতি দেয় (`fg` দিয়ে চালু হয়)।", "`SIGINT` interrupts/terminates; `SIGTSTP` suspends until resumed via `fg`.") },
        ],
      },
      expressionInspector: [
        { expr: "fork() == 0", type: "bool", value: "true in child", explanation: t("নতুন জন্ম নেওয়া চাইল্ড প্রসেসের পথ।", "Branch taken exclusively by the newly cloned child.") },
        { expr: "waitpid(pid, &st, 0)", type: "pid_t", value: "child pid (or -1)", explanation: t("নির্দিষ্ট চাইল্ডের সমাপ্তি পর্যন্ত ব্লক করে ও PCB মুক্ত করে।", "Reaps specifically `pid` and stores encoded exit status in `st`.") },
        { expr: "dup2(fd, STDOUT_FILENO)", type: "int", value: "1 (or -1)", explanation: t("স্লট `1`-কে `fd`-এর ফাইলের দিকে ঘুরিয়ে দেয় (অ্যাটমিক!)।", "Atomically redirects fd `1` to the same open file description as `fd`.") },
        { expr: "execlp(\"ls\", \"ls\", (char *)NULL)", type: "int", value: "never returns on ok", explanation: t("`argv[0]` সাধারণত প্রোগ্রামের নামই দেওয়া হয়; শেষ আর্গুমেন্ট `(char *)NULL`।", "`argv[0]` is conventionally the program name, terminated by `(char *)NULL`.") },
      ],
      traps: [
        {
          title: t("`execvp()`-এর `argv` শেষে `NULL` না দেওয়া", "Missing `NULL` Sentinel in `execvp()`"),
          severity: "crash",
          lang: "c",
          incorrectCode: `char *args[] = { "ls", "-l" }; // NO NULL!
execvp(args[0], args);`,
          errorOutput: `EFAULT or Segmentation fault (kernel reads random stack pointers!)`,
          correctCode: `char *args[] = { "ls", "-l", NULL };
execvp(args[0], args);
perror("execvp"); _exit(127);`,
          explanation: t(
            "কার্নেল `args`-এর দৈর্ঘ্য জানে না — `NULL` না পাওয়া পর্যন্ত মেমোরি পড়তেই থাকে!",
            "`execvp` takes no `argc`; it walks `args[]` until hitting `NULL`.",
          ),
        },
        {
          title: t("`fork()`-এর আগে `printf` বাফার ফ্লাশ না করা", "Unflushed `stdio` Buffers Duplicated by `fork()`"),
          severity: "crash",
          lang: "c",
          incorrectCode: `printf("Starting..."); // no newline!
fork(); // run as: ./prog | cat`,
          errorOutput: `Starting...Starting...   // printed TWICE!`,
          correctCode: `printf("Starting...");
fflush(stdout); // flush before cloning user-space memory!
fork();`,
          explanation: t(
            "পাইপ বা ফাইলে `stdout` ফুল-বাফারড; `fork()` user-space বাফার কপি করে দেয় বলে প্যারেন্ট ও চাইল্ড দুজনই একই লেখা ছাপে!",
            "`fork()` clones the entire user-space address space including unflushed `stdio` buffers — always `fflush(NULL)` before `fork()`.",
          ),
        },
        {
          title: t("`execvp()` ব্যর্থ হলে চাইল্ডকে `_exit()` না করানো", "Letting a Failed `execvp()` Fall Through Into Parent Code"),
          severity: "security",
          lang: "c",
          incorrectCode: `for (int i = 0; i < 3; i++) {
    if (fork() == 0) {
        execvp("missing_cmd", args);
        /* forgot _exit! Child keeps looping and forking! */
    }
}`,
          errorOutput: `Runaway process multiplication: 2^3 = 8 processes instead of 4!`,
          correctCode: `if (fork() == 0) {
    execvp("missing_cmd", args);
    perror("execvp");
    _exit(127); // guaranteed termination
}`,
          explanation: t(
            "`execvp()` ব্যর্থ হলে চাইল্ড প্যারেন্টের লুপেই আবার ফিরে যায় এবং নিজেই আরও `fork()` করে বসে!",
            "If `execvp` fails without `_exit()`, the child falls right back into the parent's loop and spawns extra unintended processes.",
          ),
        },
        {
          title: t("পাইপের অপ্রয়োজনীয় প্রান্ত বন্ধ না করা", "Forgetting to Close Unused Pipe Ends"),
          severity: "perf",
          lang: "c",
          incorrectCode: `/* Parent leaves p[1] open after child 1 exits */
close(p[0]);
waitpid(child2, NULL, 0); // child2 reads p[0] waiting for EOF`,
          errorOutput: `Deadlock: child2 (wc -l) and parent hang forever`,
          correctCode: `close(p[0]);
close(p[1]); // now EOF arrives as soon as writer child exits!
waitpid(child1, NULL, 0);
waitpid(child2, NULL, 0);`,
          explanation: t(
            "কার্নেল দেখে কতটি প্রসেসের কাছে `p[1]` খোলা আছে; সংখ্যা শূন্য না হওয়া পর্যন্ত রিডার কখনোই `0` (EOF) পায় না।",
            "Kernel ref-counts pipe writers; EOF occurs only when every open descriptor to `p[1]` has been closed.",
          ),
        },
      ],
      advancedDive: {
        heading: t("গভীরে: Copy-on-Write, `fork()`-এর সমালোচনা ও আধুনিক বিকল্প", "Deep Dive: Copy-on-Write, `fork()` Critics & `posix_spawn`"),
        intro: t(
          "যদিও UNIX-এর `fork`/`exec` আইকনিক, আধুনিক সিস্টেমে এটি নিয়ে অনেক মজার বাস্তবতা ও বিতর্ক রয়েছে।",
          "Classic UNIX `fork`/`exec` is brilliant — and also fiercely debated in modern OS research.",
        ),
        blocks: [
          {
            title: t("Copy-on-Write (COW): `fork()` কেন সস্তা দেখায়?", "Copy-on-Write (COW): Why `fork()` Doesn't Copy 10 GB"),
            body: t(
              "একটা প্রসেস যদি ৪ GB RAM ব্যবহার করে আর `fork()` করে, OS সাথে সাথে ৪ GB কপি করে না! বরং প্যারেন্ট ও চাইল্ডের পেজ টেবিল একই ফিজিক্যাল পেজে রিড-অনলি হিসেবে পয়েন্ট করে। যে-ই কোনো পেজে লিখতে যায় (page fault), কেবল সেই ৪ KB পেজটিই কপি হয়! ফলে `fork()`-এর পরপরই `exec()` করলে বিশাল মেমোরি কপি পুরোপুরি বেঁচে যায়।",
              "Cloning a 4 GB process does NOT copy 4 GB eagerly. Both page tables initially share read-only physical pages; only a write triggers a page fault that copies the single 4 KB page.",
            ),
          },
          {
            title: t("HotOS '19: 'A fork() in the road' [B+19]", "Modern Debate: `fork()` vs `posix_spawn()`"),
            body: t(
              "OSTEP §5.7 নিজেই সৎভাবে উল্লেখ করেছে যে Microsoft, Boston University ও ETH Zurich-এর গবেষকরা [B+19] যুক্তি দেখিয়েছেন: মাল্টিথ্রেডেড প্রোগ্রামে `fork()` (শুধু কলার থ্রেডটি কপি হয়, লক আটকে যেতে পারে!), বিশাল পেজ-টেবিল কপি খরচ, এবং সিকিউরিটির কারণে **`posix_spawn()`** বা সরাসরি `spawn` API অনেক ক্ষেত্রে বেশি নিরাপদ ও দ্রুত। তবু UNIX শেল, রিডাইরেকশন ও প্রসেস ফান্ডামেন্টাল বুঝতে `fork`/`exec`/`wait` এখনো অপরিহার্য!",
              "OSTEP §5.7 candidly cites Baumann et al. [B+19], who argue `fork()` complicates multithreaded locks, huge page tables, and OS design compared to `posix_spawn()`. Knowing *both* sides makes you a sharper systems engineer.",
            ),
          },
          {
            title: t("দরকারি UNIX টুলবক্স (OSTEP §5.6)", "Handy Inspection Tools (OSTEP §5.6)"),
            body: t(
              "`ps aux` (প্রসেস তালিকা ও স্টেট), `top`/`htop` (লাইভ CPU/RAM ব্যবহার), `kill -TERM <pid>` (ভদ্রভাবে বন্ধ), `kill -9 <pid>` (`SIGKILL` — আটকানো যায় না), আর `man 2 fork` (RTFM!)।",
              "Use `ps`, `top`/`htop`, `kill`/`killall`, and always read `man 2 fork`, `man 2 execve`, and `man 2 waitpid`.",
            ),
          },
        ],
        checklist: [
          t("আমি জানি `fork()`-এর রিটার্ন ভ্যালু প্যারেন্ট, চাইল্ড ও ত্রুটির ক্ষেত্রে কী হয়।", "I can trace parent (`child_pid`), child (`0`), and error (`-1`) branches after `fork()`."),
          t("আমি `fork()`-এর আগে `fflush(NULL)` এবং ব্যর্থ `execvp()`-এর পরে `_exit(127)` ব্যবহার করি।", "I flush stdio before `fork()` and call `_exit(127)` after a failed `execvp()`."),
          t("আমি `pipe()`-এর সব অব্যবহৃত প্রান্ত প্রতিটি প্রসেসে বন্ধ করি।", "I close every unused pipe fd in parent and all children to prevent EOF deadlocks."),
          t("আমি `execvp()`-এর আর্গুমেন্ট অ্যারে `NULL` দিয়ে শেষ করি এবং চাইল্ডদের `waitpid()` করি।", "I NULL-terminate `execvp()` argv arrays and reap children with `waitpid()`."),
        ],
      },
      practicePrompt: {
        title: t("অনুশীলনী: মিনি-পাইপ `cmd1 | cmd2` লেখো", "Exercise: Build a Two-Child `printf | wc -l` Pipeline"),
        prompt: t(
          "OSTEP Ch 5 Homework Q8: `pipe()`, দুটি `fork()`, `dup2()`, ও `execlp()` দিয়ে দুটি চাইল্ড তৈরি করো যাতে প্রথমটির stdout দ্বিতীয়টির stdin-এ যায় (যেমন `ls -1 | wc -l`), এবং প্যারেন্টে দুজনকেই `waitpid()` করে এক্সিট কোড দেখাও।",
          "Solve OSTEP Ch 5 Homework Q8: create two children connected by a `pipe()` so child 1's stdout feeds child 2's stdin (e.g., `ls -1 | wc -l`). Close all unused fds and reap both with `waitpid()`.",
        ),
        hint: t("প্রথম চাইল্ড: `dup2(p[1], STDOUT_FILENO)`, দ্বিতীয় চাইল্ড: `dup2(p[0], STDIN_FILENO)`, তারপর তিন জায়গাতেই `close(p[0]); close(p[1]);`।", "Redirect stdout in child 1, stdin in child 2, and close both pipe ends in all three processes."),
        lang: "c",
        sampleSolution: `#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    int p[2];
    if (pipe(p) < 0) { perror("pipe"); return 1; }

    pid_t c1 = fork();
    if (c1 == 0) {
        dup2(p[1], STDOUT_FILENO);
        close(p[0]); close(p[1]);
        execlp("ls", "ls", "-1", (char *)NULL);
        perror("execlp ls"); _exit(127);
    }
    pid_t c2 = fork();
    if (c2 == 0) {
        dup2(p[0], STDIN_FILENO);
        close(p[0]); close(p[1]);
        execlp("wc", "wc", "-l", (char *)NULL);
        perror("execlp wc"); _exit(127);
    }
    close(p[0]);
    close(p[1]);
    int s1 = 0, s2 = 0;
    waitpid(c1, &s1, 0);
    waitpid(c2, &s2, 0);
    printf("ls=%d, wc=%d\\n", WEXITSTATUS(s1), WEXITSTATUS(s2));
    return 0;
}`,
      },
      extraQuiz: [
        {
          id: "os-t0-l3-q5",
          question: t(
            "একটি প্রসেস `open(\"log.txt\", ...)` করার *পরে* `fork()` করল। প্যারেন্ট ১০ বাইট লিখল, তারপর চাইল্ড ৫ বাইট লিখল। ফাইলটির ফলাফল কেমন হবে?",
            "A process opens `log.txt` and THEN calls `fork()`. Both parent (10 bytes) and child (5 bytes) write to that shared fd. What happens?",
          ),
          options: [
            t("তারা একই kernel open file description ও offset শেয়ার করে, তাই চাইল্ডের ৫ বাইট প্যারেন্টের ১০ বাইটের পরে যোগ হবে (ক্রম অবশ্য নন-ডিটারমিনিস্টিক)", "They share the same open file description and file offset, so writes append after each other (in scheduler-dependent order)"),
            t("চাইল্ড `EBADF` ত্রুটি পাবে", "Child immediately gets `EBADF`"),
            t("ফাইলটি স্বয়ংক্রিয়ভাবে মুছে যাবে", "The file is deleted automatically"),
            t("চাইল্ডের লেখা সবসময় প্যারেন্টের প্রথম ৫ বাইট মুছে ওভাররাইট করবে", "Child always overwrites the parent's first 5 bytes"),
          ],
          correctIndex: 0,
          explanation: t(
            "OSTEP Ch 5 Homework Q2: `fork()`-এর পর fd টেবিল কপি হলেও দুটি এন্ট্রি একই kernel open file description-এ পয়েন্ট করে — ফলে file offset শেয়ার হয়!",
            "Duplicated fds across `fork()` point to the same open file description and therefore share the current offset.",
          ),
        },
        {
          id: "os-t0-l3-q6",
          question: t(
            "সিকিউরিটি প্রশ্ন: একজন সাধারণ নন-রুট ব্যবহারকারী অন্য ব্যবহারকারীর একটি চলমান প্রসেসে `kill(other_pid, SIGINT)` কল করলে কী হওয়া উচিত?",
            "Security check: what happens if a regular non-root user calls `kill(other_pid, SIGINT)` on another user's process (OSTEP §5.5)?",
          ),
          options: [
            t("কম্পিউটার রিবুট হবে", "The machine reboots"),
            t("প্রসেসটি সাথে সাথে মরে যাবে", "The process dies immediately"),
            t("দুটি প্রসেস মার্জ হয়ে যাবে", "The two processes merge"),
            t("OS অনুমতি পরীক্ষা করে কলটি প্রত্যাখ্যান করবে (`EPERM`); কেবল মালিক নিজে অথবা `root` (superuser) এটি করতে পারে", "The OS rejects the call with `EPERM`; only the owning user or `root` may signal that process"),
          ],
          correctIndex: 3,
          explanation: t(
            "OSTEP §5.5: মাল্টি-ইউজার নিরাপত্তার জন্য OS ইউজার পরিচয় যাচাই করে — তবে `root` (superuser) সব প্রসেস নিয়ন্ত্রণ করতে পারে।",
            "OSTEP §5.5 enforces strict user ownership boundaries on signals; only the owner or `root` holds permission.",
          ),
        },
      ],
      nextBridge: {
        text: t(
          "কিন্তু প্রসেসগুলো যখন সরাসরি CPU-তে চলে — OS তখন কীভাবে নিশ্চিত করে যে একটা দুষ্ট প্রোগ্রাম পুরো ডিস্ক চুরি করবে না বা `while(1){}` লিখে পুরো মেশিন আটকে দেবে না? চলো দেখি **Limited Direct Execution**!",
          "Wait — if a process runs directly on the CPU, how does the OS stop it from raiding hardware or looping forever? Enter **Limited Direct Execution**!",
        ),
        nextSlug: "ostep-limited-direct-execution",
        nextTitle: t("Limited Direct Execution ও Context Switch", "Limited Direct Execution & Context Switch"),
      },
    },
  },

  // =========================================================================
  // LESSON 104: ostep-limited-direct-execution
  // =========================================================================
  {
    slug: "ostep-limited-direct-execution",
    stageId: 2,
    order: 104,
    osCurriculumTier: 0,
    codeMode: "c-only",
    title: t(
      "Limited Direct Execution: User/Kernel Mode, Trap Table, Timer Interrupt ও Context Switch",
      "Limited Direct Execution: User/Kernel Mode, Trap Table, Timer Interrupt & Context Switch",
    ),
    shortTitle: t("Limited Direct Execution", "Limited Direct Execution"),
    summary: t(
      "নেটিভ স্পিডে প্রোগ্রাম চালাতে গিয়ে OS কীভাবে পূর্ণ নিয়ন্ত্রণ ধরে রাখে ('baby-proofing the CPU')! দুটি মূল সমস্যার হার্ডওয়্যার সমাধান: (১) restricted ops সামলাতে User/Kernel mode, trap table, syscall number ও per-process kernel stack; (২) `while(1){}` থামাতে cooperative বনাম non-cooperative (timer interrupt) সুইচিং এবং xv6-এর `swtch()` context switch!",
      "How the OS runs code natively at full CPU speed while retaining total control ('baby-proofing the CPU'): dual-mode traps, boot-time trap tables, syscall numbers, and kernel stacks for restricted ops; plus cooperative vs timer-interrupt preemption and xv6's `swtch()` context switch.",
    ),
    readMinutes: 22,
    difficulty: "Intermediate",
    prerequisites: ["ostep-process-api-fork-exec-wait"],
    whyItMatters: t(
      "প্রতিটা HTTP রিকোয়েস্টে কেন অপ্রয়োজনীয় সিস্টেম কল (syscall) বা অতিরিক্ত context switch ল্যাটেন্সি বাড়িয়ে দেয়, কিংবা কেন একটা syscall বাগ পুরো কার্নেল হ্যাক (privilege escalation) করে দিতে পারে — তার উত্তর এই একটি অধ্যায়েই লুকানো!",
      "This chapter explains why excess syscalls and context switches kill tail latency, how a single unvalidated syscall pointer breaks kernel security, and exactly what the CPU executes between user code and the kernel.",
    ),
    mentalModel: {
      heading: t(
        "শিশুদের জন্য ঘর নিরাপদ করা ('Baby-Proofing the CPU')",
        "Baby-Proofing the CPU: Full Speed Inside Safe Guardrails",
      ),
      paragraphs: [
        t(
          "সবচেয়ে দ্রুত উপায় হলো **Direct Execution** — প্রোগ্রামটাকে সরাসরি CPU-তে চালিয়ে দেওয়া। কিন্তু তাতে দুটি ভয়ংকর সমস্যা হয়: **(১) যদি প্রোগ্রামটি সরাসরি ডিস্ক/নেটওয়ার্ক অ্যাক্সেস করতে চায় বা অন্য প্রসেসের RAM ছুঁতে চায়?** আর **(২) যখন ইউজার প্রোগ্রামটি CPU-তে চলছে, তখন OS নিজেই তো চলছে না — তাহলে সে কীভাবে প্রোগ্রামটাকে থামিয়ে অন্য প্রোগ্রামে সুইচ করবে?**",
          "Running code directly on the CPU (**direct execution**) is blazingly fast — yet raises two brutal problems: **(1)** how do we restrict privileged ops like disk I/O without sacrificing speed? And **(2)** if a user process is running on the CPU, *the OS is not running* — so how can the OS ever regain control to switch tasks?",
        ),
        t(
          "**সমস্যা ১-এর সমাধান (Restricted Operations):** CPU-তে দুটি মোড থাকে — সীমাবদ্ধ **User Mode** (যেখানে I/O বা ট্র্যাপ টেবিল বদলানো নিষিদ্ধ) এবং সর্বক্ষমতাসম্পন্ন **Kernel Mode**। সিস্টেম কল (`open()`, `read()`) বাইরে থেকে সাধারণ C ফাংশন মনে হলেও ভেতরে লুকিয়ে থাকে অ্যাসেম্বলি **`trap`** নির্দেশ! এটি ইউজার রেজিস্টারগুলো প্রসেসের নিজস্ব **kernel stack**-এ সেভ করে, প্রিভিলেজ **Kernel Mode**-এ তোলে, আর বুট-টাইমে OS-এর সেট করা **Trap Table**-এর নির্দিষ্ট হ্যান্ডলারে লাফ দেয়। কাজ শেষে `return-from-trap` সব ফিরিয়ে এনে আবার User Mode-এ পাঠায়। (ইউজার কিন্তু কোনো অ্যাড্রেস দেয় না, দেয় শুধু **syscall number** — নইলে কার্নেলের যেকোনো কোডে লাফ দিয়ে পুরো মেশিন দখল করে নিত!)",
          "**Solving #1 (Dual Mode & Trap Table):** CPUs offer restricted **user mode** and privileged **kernel mode**. A C wrapper like `read()` hides an assembly **`trap`** instruction: hardware saves caller registers onto the per-process **kernel stack**, flips to kernel mode, and jumps solely to an address in the boot-time **trap table** indexed by a **syscall number** (never a user-supplied pointer!). When finished, `return-from-trap` restores registers and drops back to user mode.",
        ),
        t(
          "**সমস্যা ২-এর সমাধান (Regaining Control):** পুরোনো **Cooperative** সিস্টেম (প্রথম দিকের Mac OS, Xerox Alto) আশা করত প্রসেস নিজেই syscall বা `yield()` ডেকে CPU ছেড়ে দেবে — কিন্তু একটা `while(1){}` হলে রিবুট ছাড়া উপায় ছিল না! তাই আধুনিক **Non-Cooperative** সিস্টেম ব্যবহার করে হার্ডওয়্যার **Timer Interrupt** — বুটের সময় OS টাইমার সেট করে দেয়; প্রতি কয়েক মিলিসেকেন্ডে হার্ডওয়্যার জোর করে চলমান প্রসেস থামিয়ে কার্নেলের টাইমার হ্যান্ডলারে কন্ট্রোল ফিরিয়ে দেয়!",
          "**Solving #2 (Timer Interrupt):** **Cooperative** systems (early Mac OS, Xerox Alto) trusted processes to yield or call syscalls — defeated by a single `while(1){}` (requiring a reboot!). **Non-cooperative** OSes arm a hardware **timer interrupt** at boot: every few milliseconds the CPU forcibly interrupts the running app and hands control straight back to the kernel.",
        ),
        t(
          "**Context Switch — দুই স্তরের রেজিস্টার সেভ!** A থেকে B-তে যেতে গেলে রেজিস্টার **দুইবার** সেভ হয়: (১) টাইমার ইন্টারাপ্টের মুহূর্তে **হার্ডওয়্যার** স্বয়ংক্রিয়ভাবে Process A-এর *user* রেজিস্টারগুলো A-এর **kernel stack**-এ রাখে; (২) এরপর OS-এর `swtch()` অ্যাসেম্বলি রুটিন **সফটওয়্যারভাবে** A-এর *kernel* রেজিস্টারগুলো A-এর `struct context`-এ সেভ করে, B-এর `struct context` লোড করে, আর **stack pointer (`%esp`) পাল্টে B-এর kernel stack-এ বসিয়ে দেয়**! ফলে `return-from-trap` চালালেই মেশিন B-এর ভেতরে জেগে ওঠে!",
          "**Context Switch — Two Register Saves:** Switching A → B saves registers *twice*! First, on the timer interrupt, **hardware** implicitly pushes A's user registers onto A's **kernel stack**. Second, OS `swtch()` code explicitly saves A's kernel registers into A's `struct context`, restores B's from B's `struct context`, and **swaps `%esp` to B's kernel stack** — so `return-from-trap` seamlessly resumes B!",
        ),
      ],
      analogy: t(
        "বাচ্চাকে নিরাপদ রুমে (baby-proofed room: সকেটে কভার, আলমারিতে তালা) ছেড়ে দিলে সে পুরো স্বাধীনতায় দৌড়াতে পারে (direct execution স্পিড!)। আর দরজার বাইরে একটা অ্যালার্ম ঘড়ি (timer interrupt) বাজলে মা ঠিক সময়ে ঘরে ঢুকে তাকে অন্য কাজে নিয়ে যেতে পারে!",
        "Baby-proof the room (cover outlets, lock cabinets) and let the toddler sprint freely at full speed — while setting an alarm clock so you always step back in when playtime is up!",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "ধরো বুট-টাইম ছাড়াও User Mode থেকে একটি প্রসেসকে **Trap Table (IDT)** পরিবর্তনের অনুমতি দেওয়া হলো। একজন হ্যাকার কী করতে পারবে?",
        "Suppose a flawed CPU allowed user-mode code to overwrite the **trap table** location. What could an attacker do immediately?",
      ),
      answer: t(
        "পুরো মেশিনের ১০০% নিয়ন্ত্রণ দখল! হ্যাকার নিজের লেখা একটা ম্যালিশিয়াস ফাংশনের ঠিকানা syscall হ্যান্ডলার বা timer হ্যান্ডলার হিসেবে বসিয়ে দিলেই, পরের ট্র্যাপ বা টাইমার ইন্টারাপ্টের সাথে সাথে CPU সেটি **Kernel Mode** (পূর্ণ হার্ডওয়্যার প্রিভিলেজ) নিয়ে চালিয়ে দেবে! (তাই trap table সেট করা অবশ্যই privileged instruction।)",
        "Complete machine takeover! Pointing a trap-table entry at attacker code causes the CPU to jump straight into it **in kernel mode** on the next syscall or timer tick.",
      ),
    },
    visualizerId: "virtual-memory",
    visualizerIntro: t(
      "ইউজার অ্যাড্রেস স্পেসের সাথে কার্নেলের সুরক্ষিত অংশ আলাদা রাখা হয় বলেই `syscall` বাউন্ডারি চেকিং এত গুরুত্বপূর্ণ। নিচে ইউজার ও কার্নেল ম্যাপিংয়ের ধারণাটি দেখো।",
      "Notice how isolated user regions must never reach kernel memory — the exact boundary policed by dual-mode traps and syscall argument checks.",
    ),
    codeExample: {
      title: t(
        "OSTEP Ch 6 Homework: সাধারণ ফাংশন কল বনাম `syscall` ওভারহেড মাপা",
        "OSTEP Ch 6 Measurement: Plain User Function Call vs Real `syscall` Overhead",
      ),
      description: t(
        "`clock_gettime(CLOCK_MONOTONIC, ...)` ব্যবহার করে ২০০,০০০ বার (১) একটি সাধারণ ইউজার-মোড কল এবং (২) একটি `0`-বাইট `read()` সিস্টেম কলের গড় সময় (nanoseconds) মেপে পার্থক্যটা নিজ চোখে দেখো!",
        "Uses `clock_gettime(CLOCK_MONOTONIC)` across 200,000 iterations to measure average nanoseconds per plain user call versus a 0-byte `read()` syscall trap.",
      ),
      c: {
        code: `#define _POSIX_C_SOURCE 200809L
#include <fcntl.h>
#include <stdio.h>
#include <time.h>
#include <unistd.h>

static long long now_ns(void) {
    struct timespec ts;
    clock_gettime(CLOCK_MONOTONIC, &ts);
    return (long long)ts.tv_sec * 1000000000LL + ts.tv_nsec;
}

/* Force real call without compiler inlining it away */
__attribute__((noinline))
static int user_noop(int x) {
    return x + 1;
}

int main(void) {
    const int N = 200000;
    volatile int sink = 0;

    // 1. User-mode direct function call (stays in ring 3!)
    long long t0 = now_ns();
    for (int i = 0; i < N; i++) {
        sink += user_noop(i);
    }
    long long t1 = now_ns();

    // 2. Real system call: trap -> kernel mode -> validate -> return-from-trap
    int fd = open("/dev/null", O_RDONLY | O_CLOEXEC);
    if (fd < 0) { perror("open"); return 1; }
    char buf[1];
    long long t2 = now_ns();
    for (int i = 0; i < N; i++) {
        ssize_t r = read(fd, buf, 0); // 0-byte read: measures pure trap cost!
        (void)r;
    }
    long long t3 = now_ns();
    close(fd);

    double call_ns = (double)(t1 - t0) / N;
    double sys_ns  = (double)(t3 - t2) / N;
    printf("Iterations      : %d (sink=%d)\\n", N, (int)sink);
    printf("User call avg   : %.1f ns\\n", call_ns);
    printf("0-byte read sys : %.1f ns\\n", sys_ns);
    printf("Slowdown factor : %.1fx\\n", sys_ns / (call_ns > 0.1 ? call_ns : 0.1));
    return 0;
}`,
        note: t(
          "`-O2` দিলেও `noinline` ও `volatile sink` কম্পাইলারকে লুপ মুছে ফেলতে দেয় না। আধুনিক Linux মেশিনে সাধারণ কল ~১–৩ ns, আর `read(fd, buf, 0)` সিস্টেম কল ~১৫০–৫০০+ ns (Spectre/KPTI মিটিগেশনের ওপর নির্ভর করে) — মানে প্রায় ১০০× ধীর! তাই হাই-স্পিড I/O-তে ব্যাচিং (`io_uring` / বড় বাফার) এত গুরুত্বপূর্ণ।",
          "`noinline` and `volatile sink` prevent `-O2` from optimizing the loop away. Expect a plain call around ~1–3 ns versus ~150–500+ ns for a 0-byte `read()` trap — roughly 100× slower, which is why buffering and batching syscalls matter!",
        ),
        runCmd: "gcc -O2 -Wall -Wextra -std=c17 measure_syscall.c -o measure_syscall && ./measure_syscall",
      },
      rust: rustStub("Limited direct execution and syscall cost"),
      csharp: csharpStub("Limited direct execution and syscall cost"),
    },
    keyTakeaways: [
      {
        title: t("Direct Execution = স্পিড; Limited = নিরাপত্তা ও নিয়ন্ত্রণ", "Direct = Fast; Limited = Safe & In Control"),
        detail: t(
          "ইউজার প্রোগ্রাম সরাসরি CPU-তে নেটিভ স্পিডে চলে, শুধু restricted op বা timer interrupt-এ কার্নেলে ঢোকে।",
          "User instructions execute natively at hardware speed; the kernel intervenes only on traps and interrupts.",
        ),
      },
      {
        title: t("Trap Table + Syscall Number ইন্ডিরেকশন", "Trap Table + Syscall Number Indirection"),
        detail: t(
          "ইউজার কখনো কার্নেলের ঠিকানা দিতে পারে না — শুধু syscall নম্বর দেয়; বুটে সেট করা trap table নির্ধারণ করে কোন কোড চলবে।",
          "User code supplies only an integer syscall number; boot-time trap tables guard every kernel entry point.",
        ),
      },
      {
        title: t("Timer Interrupt ছাড়া Preemption অসম্ভব", "No Preemption Without a Timer Interrupt"),
        detail: t(
          "Cooperative OS-এ একটা `while(1){}` পুরো সিস্টেম জমাতে পারে; হার্ডওয়্যার timer interrupt জোর করে কন্ট্রোল ফিরিয়ে নেয়।",
          "Hardware timer interrupts guarantee the OS regains control even from buggy or malicious infinite loops.",
        ),
      },
      {
        title: t("Context Switch-এ স্ট্যাক বদলই আসল জাদু", "Swapping the Kernel Stack Completes the Switch"),
        detail: t(
          "A-এর kernel stack-এ ঢুকে `swtch()` `%esp` ঘুরিয়ে B-এর kernel stack-এ রাখে; বেরিয়ে আসার সময় `return-from-trap` সরাসরি B-তে ফিরে যায়!",
          "Entering `swtch()` on A's kernel stack and restoring `%esp` to B's kernel stack makes `return-from-trap` emerge inside Process B.",
        ),
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "os-t0-l4-q1",
        question: t(
          "সিস্টেম কলের সময় ইউজার প্রোগ্রাম সরাসরি `call 0xffffffff81004200` (কার্নেল ফাংশনের ঠিকানা) করতে না দিয়ে কেন `syscall number` ব্যবহার করে?",
          "Why do OSes require a **syscall number** instead of letting user code jump directly to a kernel function address (OSTEP §6.2)?",
        ),
        options: [
          t("কারণ ৬৪-বিট ঠিকানা রেজিস্টারে ধরে না", "64-bit addresses cannot fit in registers"),
          t("সরাসরি যেকোনো ঠিকানায় লাফ দিতে দিলে হ্যাকার পারমিশন-চেকের পরের লাইনে লাফ দিয়ে বা যেকোনো কোড চালিয়ে পুরো কার্নেল দখল করে নেবে!", "Arbitrary jumps let attackers skip permission checks or stitch arbitrary kernel gadgets (privilege escalation)"),
          t("সংখ্যা ব্যবহার করলে প্রোগ্রাম দ্বিগুণ কম RAM নেয়", "Integer IDs halve RAM usage"),
          t("কম্পাইলার ঠিকানা জানে না বলে", "Compilers don't support addresses"),
        ],
        correctIndex: 1,
        explanation: t(
          "OSTEP §6.2 footnote 1: কার্নেলের ভেতরে যেকোনো জায়গায় লাফ দিতে পারা মানেই প্রটেকশন ভেঙে যাওয়া ([S07] return-into-libc/ROP আইডিয়া)। Trap table + syscall number শুধু বৈধ এন্ট্রি পয়েন্টেই প্রবেশাধিকার দেয়।",
          "Allowing arbitrary jumps into kernel memory bypasses checks and enables gadget attacks [S07]. Syscall numbers restrict entry strictly to vetted handlers.",
        ),
      },
      {
        id: "os-t0-l4-q2",
        question: t(
          "Cooperative মাল্টিটাস্কিংয়ে (যেমন পুরোনো Mac OS 9) একটি প্রোগ্রাম `while (1) { /* no syscall */ }` চালালে OS-এর অবস্থা কী হয়?",
          "In a cooperative scheduling OS (e.g., early Mac OS 9), what happens if a buggy app runs `while (1) { }` with no syscalls?",
        ),
        options: [
          t("OS ১০ ms পর তাকে থামিয়ে দেবে", "The OS preempts it after 10 ms"),
          t("প্রসেসটি স্বয়ংক্রিয়ভাবে `Blocked` হবে", "The process voluntarily enters `Blocked`"),
          t("OS নিজেই যেহেতু CPU-তে চলছে না, তাই কোনো ইন্টারাপ্ট না থাকায় পুরো মেশিন হ্যাং করবে — রিবুট ছাড়া উপায় নেই!", "Without a timer interrupt, the OS never regains the CPU, freezing the entire machine until reboot"),
          t("কম্পাইলার লুপটি মুছে দেবে", "The CPU automatically skips the loop"),
        ],
        correctIndex: 2,
        explanation: t(
          "OSTEP §6.3: ইউজার প্রসেস চলাকালীন OS চলে না; তাই অসহযোগী প্রসেস থামাতে হার্ডওয়্যার **timer interrupt** অপরিহার্য।",
          "OSTEP §6.3: when user code owns the CPU, only a hardware trap or timer interrupt lets the OS run again.",
        ),
      },
      {
        id: "os-t0-l4-q3",
        question: t(
          "টাইমার ইন্টারাপ্ট থেকে Process A → Process B **context switch**-এর সময় মোট কোন দুটি সেভ/রিস্টোর ধাপ ঘটে?",
          "During a timer-interrupt context switch from Process A to Process B (OSTEP Fig 6.3), which two distinct register saves occur?",
        ),
        options: [
          t("B নিজেই A-এর রেজিস্টার পড়ে সেভ করে", "Process B saves Process A's registers directly"),
          t("দুটোই `malloc` দিয়ে হিপে সেভ হয়", "Both save onto the user heap via `malloc`"),
          t("কেবল প্রোগ্রাম কাউন্টার সেভ হয়, বাকি রেজিস্টার মুছে যায়", "Only the PC is saved; all other registers are zeroed"),
          t("(১) হার্ডওয়্যার A-এর user রেজিস্টারগুলো A-এর kernel stack-এ সেভ করে; (২) OS সফটওয়্যার A-এর kernel রেজিস্টারগুলো A-এর `proc` স্ট্রাক্টে সেভ করে B-এরটি লোড করে ও k-stack বদলায়", "(1) Hardware implicitly saves A's user regs onto A's k-stack; (2) OS `swtch()` explicitly saves A's kernel regs to `proc_t(A)`, restores B's, and switches to k-stack(B)"),
        ],
        correctIndex: 3,
        explanation: t(
          "OSTEP §6.3 (p. 10): প্রথম সেভটি করে **হার্ডওয়্যার** (user regs → k-stack), আর দ্বিতীয়টি করে **সফটওয়্যার** (`swtch()` → `struct context` ও k-stack pointer swap)।",
          "Hardware pushes user registers to the per-process kernel stack; software (`swtch()`) saves/restores kernel registers inside `struct context` and switches stack pointers.",
        ),
      },
      {
        id: "os-t0-l4-q4",
        question: t(
          "OSTEP Ch 6.2 অনুযায়ী একটি `write(fd, buf, len)` সিস্টেম কলের সময় OS যদি `buf` পয়েন্টারটি যাচাই না করে, কোন নিরাপত্তা বিপদ ঘটবে?",
          "Why must the kernel validate user-supplied pointers (like `buf` in `write(fd, buf, len)`) at the syscall boundary (OSTEP §6.2 Tip)?",
        ),
        options: [
          t("ইউজার কার্নেল মেমোরির একটি ঠিকানা পাঠিয়ে দিলে কার্নেল নিজেই গোপন কার্নেল বা অন্য প্রসেসের RAM ডেটা পড়ে ফাইলে লিখে দিতে পারে!", "An attacker could pass a kernel-space address and trick the privileged kernel into leaking kernel or other processes' memory"),
          t("শুধু কম্পাইলার ওয়ার্নিং আসবে", "Only triggers a compiler warning"),
          t("কোনো বিপদ নেই কারণ ইউজার মোড সব ব্লক করে দেয়", "Harmless because user mode checks it afterward"),
          t("ফাইলটির নাম বড় হাতের হয়ে যাবে", "The filename turns uppercase"),
        ],
        correctIndex: 0,
        explanation: t(
          "সিস্টেম কলের ভেতরে OS **kernel mode**-এ চলে — তাই যাচাই ছাড়া ইউজারের ঠিকানা পড়লে সব মেমোরি প্রটেকশন ভেঙে পড়বে! Linux `copy_from_user()` ব্যবহার করে।",
          "Inside kernel mode the OS can read any address; blindly trusting user pointers leaks arbitrary memory. Linux strictly uses `copy_from_user()` / `access_ok()`.",
        ),
      },
    ],
    furtherReading: [
      {
        title: "Operating Systems: Three Easy Pieces (OSTEP)",
        author: "Remzi H. Arpaci-Dusseau & Andrea C. Arpaci-Dusseau",
        section: t(
          "Ch 6: Mechanism: Limited Direct Execution — §6.1–6.5 ও Measurement Homework (বই পৃ. ৫৭–৭২; PDF `06_cpu-mechanisms.pdf` পৃ. ১–১৬)",
          "Ch 6: Mechanism: Limited Direct Execution — §6.1–6.5 & Measurement Homework (book pp. 57–72; PDF `06_cpu-mechanisms.pdf` pp. 1–16)",
        ),
        isFree: true,
        url: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
      },
      {
        title: "lmbench: Portable Tools for Performance Analysis",
        author: "Larry McVoy & Carl Staelin",
        section: t("USENIX '96 — OSTEP `06_cpu-mechanisms.pdf` পৃ. ১৩, ১৬ [MS96] (syscall ও context switch বেঞ্চমার্ক)", "USENIX '96 — cited as [MS96] in OSTEP `06_cpu-mechanisms.pdf` pp. 13, 16"),
      },
      {
        title: "The Geometry of Innocent Flesh on the Bone (ROP)",
        author: "Hovav Shacham",
        section: t("CCS '07 — OSTEP §6.2 ফুটনোট ১ [S07] (trap table কেন ইউজার নিয়ন্ত্রণে থাকতে পারবে না)", "CCS '07 — cited as [S07] in OSTEP §6.2 footnote 1"),
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে: ৫টি LDE হার্ডওয়্যার শব্দ", "Before You Start: 5 LDE Hardware Terms"),
        intro: t(
          "এই পাঁচটি ধারণা মিলেই আধুনিক প্রটেকশন ও মাল্টিটাস্কিং দাঁড়িয়ে আছে।",
          "These five hardware/OS concepts underpin every modern multitasking CPU.",
        ),
        terms: [
          { term: "User / Kernel Mode", meaning: t("CPU-এর প্রিভিলেজ বিট (x86-এ Ring 3 / Ring 0); ইউজার মোডে I/O ও হার্ডওয়্যার কনফিগ নিষিদ্ধ।", "Hardware privilege bit (x86 Ring 3 vs Ring 0); privileged ops trap in user mode.") },
          { term: "Trap Table (IDT)", meaning: t("বুট-টাইমে সেট করা টেবিল — কোন syscall বা ইন্টারাপ্টে কার্নেলের ঠিক কোন হ্যান্ডলার চলবে তা জানায়।", "Boot-time table mapping each trap/interrupt vector to its trusted kernel handler.") },
          { term: "return-from-trap", meaning: t("বিশেষ নির্দেশ (`iret`/`sysret`) যা রেজিস্টার ফিরিয়ে এনে প্রিভিলেজ আবার User Mode-এ নামায়।", "Privileged return (`iret`/`sysret`) restoring registers and dropping back to user mode.") },
          { term: "Timer Interrupt", meaning: t("প্রতি X ms পরপর হার্ডওয়্যারের জোরালো সংকেত — যাতে অসহযোগী প্রসেস থেকেও OS কন্ট্রোল ফিরে পায়।", "Periodic hardware alarm forcing CPU control back to the OS for preemption.") },
          { term: "Context Switch (`swtch`)", meaning: t("A-এর kernel রেজিস্টার সেভ করে B-এরটি লোড করা এবং `%esp` ঘুরিয়ে B-এর kernel stack-এ বসানো।", "Saving A's kernel registers, loading B's, and switching stack pointers to B's k-stack.") },
        ],
      },
      naiveExample: {
        heading: t("নাইভ ধারণা: অপ্টিমাইজড বেঞ্চমার্ক ও `while(1)`-এ Cooperative ট্র্যাপ", "Naive Code: Unmeasured Syscall & Privileged Op Assumption"),
        intro: t(
          "একটি ইউজার-মোড প্রোগ্রাম যদি সরাসরি x86 privileged instruction (`cli` — ইন্টারাপ্ট বন্ধ করা) চালাতে যায় অথবা লুপে মেজারমেন্ট করতে গিয়ে `volatile` না দেয় — কী হবে?",
          "Two classic beginner surprises: executing a privileged instruction (`cli`) from user mode, or assuming an empty cooperative loop yields automatically.",
        ),
        lang: "c",
        code: `int main(void) {
    /* Try disabling interrupts directly from user mode (x86) */
    __asm__ volatile("cli");
    return 0;
}`,
        output: `Segmentation fault (core dumped)   // CPU raises #GP (General Protection Fault)!`,
        whyItFailed: [
          t("`cli` (Clear Interrupt Flag) একটি **privileged instruction** — ইউজার মোডে চললে CPU হার্ডওয়্যার নিজেই ট্র্যাপ তোলে!", "`cli` is privileged; executing it in user mode raises a hardware protection fault."),
          t("কার্নেল ট্র্যাপটি ধরেই 'one strike and you're out' নীতিতে প্রসেসটিকে `SIGSEGV` পাঠিয়ে মেরে ফেলে (OSTEP §6.3 Tip)।", "The kernel traps the illegal instruction and terminates the offending process immediately."),
          t("এভাবেই ইউজার প্রোগ্রামকে টাইমার বন্ধ করে পুরো মেশিন হাইজ্যাক করা থেকে থামানো হয়।", "This prevents rogue programs from silencing the timer interrupt and hijacking the machine."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: C লাইব্রেরির ভেতরে লুকানো `trap`", "Step 1: What `read()` Hides in Assembly"),
          explain: t("`open()`/`read()` দেখতে সাধারণ C কল হলেও `libc`-এর ভেতরে হ্যান্ড-রাইটেন অ্যাসেম্বলি `syscall` থাকে (OSTEP §6.2 Aside)।", "Inside `libc`, every POSIX syscall wrapper packs registers and invokes `syscall` (x86-64)."),
          lang: "c",
          code: `/* Conceptual x86-64 Linux syscall wrapper inside libc for write(fd, buf, n): */
// mov $1, %rax      ; syscall number 1 = SYS_write
// mov fd, %rdi      ; arg1
// mov buf, %rsi     ; arg2
// mov n, %rdx       ; arg3
// syscall           ; hardware trap -> kernel mode -> sys_call_table[1]
// ret               ; result returned in %rax (negative = -errno)`,
          output: `// Hardware saves user RIP/RFLAGS, jumps to LSTAR syscall entry in Ring 0`,
          breakdown: [
            t("ইউজার `libc` রেজিস্টারে আর্গুমেন্ট ও **syscall number** রাখে, তারপর `syscall` নির্দেশ চালায়।", "Calling conventions place the syscall number in `%rax` and arguments in `%rdi, %rsi, %rdx`."),
            t("কার্নেলের `sys_call_table[rax]` যাচাই করে দেখে নম্বরটি বৈধ কি না — ইউজারের দেওয়া অ্যাড্রেস নয়!", "The kernel validates `%rax` against its protected table — never jumping to a user address."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: LDE-র দুই পর্ব (Boot ও Runtime)", "Step 2: Two-Phase LDE Protocol (OSTEP Fig 6.2)"),
          explain: t("পর্ব ১ (Kernel Boot): Trap table ও timer সেট। পর্ব ২ (Runtime): নিরাপদ User ↔ Kernel যাতায়াত।", "Phase 1 initializes hardware protection at boot; Phase 2 runs programs freely with controlled traps."),
          lang: "c",
          code: `// Phase 1 — OS @ boot (kernel mode, privileged ops allowed):
//   init_trap_table(SYSCALL_HANDLER, TIMER_HANDLER, FAULT_HANDLER);
//   start_timer(10 /* ms */);
//
// Phase 2 — OS @ run (switching to user process):
//   allocate_proc_entry(); load_program(); setup_user_stack(argc, argv);
//   fill_kstack_with_user_regs_and_main_PC();
//   return_from_trap(); // -> drops to user mode, jumps to main()!`,
          output: `Boot complete -> trap table locked -> running user main() in Ring 3`,
          breakdown: [
            t("নতুন প্রসেস শুরু করতেও OS কৌশলে `return-from-trap` ব্যবহার করে, যাতে একসাথেই রেজিস্টার লোড ও User Mode-এ পতন ঘটে!", "Even launching a brand-new process ends with `return-from-trap` to atomically drop into user mode."),
            t("বুট শেষে `trap table`-এ ইউজার মোডের কোনো প্রবেশাধিকার থাকে না।", "After boot, user code can never alter trap handler addresses."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: xv6-এর আসল `swtch()` অ্যাসেম্বলি (OSTEP Fig 6.4)", "Step 3: Real xv6 `swtch()` Line by Line (OSTEP Fig 6.4)"),
          explain: t("ঠিক যে লাইনে `%esp` বদলায় — সেই এক লাইনেই CPU-র জগৎ Process A থেকে Process B হয়ে যায়!", "One single instruction (`movl 4(%eax), %esp`) pivots the entire kernel stack from A to B."),
          lang: "c",
          code: `// void swtch(struct context *old, struct context *new);
// .globl swtch
// swtch:
//   movl 4(%esp), %eax   # eax = old
//   popl 0(%eax)         # save old return PC (eip)
//   movl %esp, 4(%eax)   # save old kernel stack ptr
//   movl %ebx, 8(%eax)   # ... save callee-saved regs (ebx, ecx, edx, esi, edi, ebp)
//   ...
//   movl 4(%esp), %eax   # eax = new (NOTE: after popl above, new is now at 4(%esp)!)
//   movl 28(%eax), %ebp  # restore new's regs...
//   ...
//   movl 4(%eax), %esp   # <--- STACK SWITCHED TO PROCESS B'S K-STACK!
//   pushl 0(%eax)        # push B's saved return address onto B's k-stack
//   ret                  # return straight into Process B's kernel context!`,
          output: `Entered swtch() as Process A -> returned from swtch() as Process B!`,
          breakdown: [
            t("মজার খুঁটিনাটি: `popl 0(%eax)` করায় `%esp` ৪ বাইট এগিয়েছে — তাই পরের `movl 4(%esp), %eax` আসলে দ্বিতীয় আর্গুমেন্ট `new` নিয়ে নেয়!", "Notice the slick x86 offset: `popl` bumps `%esp` by 4, so the second `movl 4(%esp), %eax` fetches `new`!"),
            t("`ret` কল করলে সেটি A-তে নয়, B-র ক-স্ট্যাকে পুশ করা ঠিকানায় ফেরে!", "`ret` pops B's saved IP from B's kernel stack, completing the switch."),
          ],
        },
        {
          stepTitle: t("ধাপ ৪: ২-পাইপ Context Switch পিং-পং (`lmbench`)", "Step 4: Two-Pipe Context Switch Ping-Pong (`lmbench`)"),
          explain: t("একই CPU কোরে দুটি প্রসেসকে পাইপ দিয়ে পিং-পং খেলিয়ে সত্যিকারের context-switch সময় মাপা হয়!", "Ping-ponging 1 byte across two pipes pinned to one core forces real context switches."),
          lang: "c",
          code: `// Parent writes 1 byte to p1[1], blocks on read(p2[0]) -> OS switches to Child!
// Child wakes from read(p1[0]), writes 1 byte to p2[1], blocks on read(p1[0])!
// Measure N round-trips -> divide total elapsed time by (2 * N)!
// Note: pin BOTH processes to CPU 0 using sched_setaffinity() on Linux.`,
          output: `1996 Linux 1.3.37 (200 MHz P6): ~4 us syscall, ~6 us ctx switch
Modern 3 GHz CPU: sub-microsecond to low-microsecond (cache/TLB dependent)`,
          breakdown: [
            t("একটি রাউন্ড-ট্রিপে ঠিক **২টি** context switch হয় (Parent → Child, তারপর Child → Parent)।", "Each ping-pong round trip incurs exactly two context switches."),
            t("CPU affinity না দিলে দুই কোর সমান্তরালে চলে context switch-এর বদলে ইন্টার-কোর মেসেজিং মাপবে!", "Without pinning both processes to one core, they run in parallel and invalidate the measurement."),
          ],
        },
      ],
      symbolWarning: {
        title: t("অ্যাসেম্বলি ও কার্নেল চিহ্ন সতর্কতা", "Low-Level Symbols Decoded"),
        items: [
          { symbol: "k-stack", context: t("প্রতিটি প্রসেসের নিজস্ব", "Per-process kernel stack"), meaning: t("একটাই গ্লোবাল কার্নেল স্ট্যাক নয় — প্রতিটি প্রসেসের আলাদা `k-stack` থাকে বলেই ট্র্যাপে A-কে থামিয়ে B-তে যাওয়া যায়!", "Each process has its OWN kernel stack so A can sleep mid-syscall while B runs in the kernel.") },
          { symbol: "trap vs int", context: t("Syscall বনাম Timer IRQ", "Syscall vs Timer IRQ"), meaning: t("Syscall হলো প্রোগ্রামের **ইচ্ছাকৃত** ট্র্যাপ; Timer/Disk interrupt হলো বাইরের হার্ডওয়্যারের **অনিচ্ছাকৃত** সংকেত।", "Syscalls are synchronous software traps; timer/I/O interrupts are asynchronous hardware events.") },
          { symbol: "cli / sti", context: t("x86 ইন্টারাপ্ট ফ্ল্যাগ", "x86 interrupt control"), meaning: t("কার্নেলে ইন্টারাপ্ট বন্ধ/চালু করে — বেশিক্ষণ বন্ধ রাখলে ইন্টারাপ্ট হারিয়ে যাবে (OSTEP §6.4)।", "Disable/enable interrupts in kernel mode; holding them off too long drops interrupts.") },
          { symbol: "CLOCK_MONOTONIC", context: t("`clock_gettime()`", "`clock_gettime()`"), meaning: t("সিস্টেম ঘড়ি বদলালেও (NTP) পিছিয়ে যায় না — বেঞ্চমার্কিংয়ের জন্য `gettimeofday()`-এর চেয়ে বহু গুণ উত্তম।", "Never jumps backward during NTP updates; far superior to `gettimeofday()` for benchmarking.") },
        ],
      },
      expressionInspector: [
        { expr: "read(fd, buf, 0)", type: "ssize_t", value: "0", explanation: t("০ বাইট পড়া মানে শুধু trap → kernel → return-from-trap পথটির বিশুদ্ধ খরচ মাপা।", "Measures the round-trip syscall trap cost without copying payload bytes.") },
        { expr: "movl 4(%eax), %esp", type: "x86 asm", value: "stack swap", explanation: t("`swtch()`-এর যে নির্দেশটি Kernel Stack পরিবর্তন করে।", "The exact instruction pivoting execution onto the incoming process's kernel stack.") },
        { expr: "sys_call_table[num]", type: "fn ptr", value: "handler", explanation: t("বুট-টাইম ইন্ডিরেকশন টেবিল যা ইউজারকে কার্নেল অ্যাড্রেস লুকাতে সাহায্য করে।", "Protected dispatch table indexed by integer syscall number.") },
        { expr: "sched_setaffinity()", type: "int", value: "0 (Linux)", explanation: t("দুটি প্রসেসকে একই CPU কোরে বেঁধে দেয় যাতে সত্যিকারের context switch হয়।", "Pins processes to a single core for accurate context-switch benchmarks.") },
      ],
      traps: [
        {
          title: t("কার্নেলে ইউজার পয়েন্টার যাচাই না করা", "Dereferencing Unchecked User Pointers in Kernel Mode"),
          severity: "security",
          lang: "c",
          incorrectCode: `/* Inside a buggy kernel syscall handler: */
long sys_write_buggy(int fd, const char *user_buf, size_t len) {
    return device_write(fd, user_buf, len); // trusts user_buf blindly!
}`,
          errorOutput: `CVE: user passes kernel address 0xffffffff81... -> leaks secrets to disk!`,
          correctCode: `long sys_write_safe(int fd, const char __user *user_buf, size_t len) {
    if (!access_ok(user_buf, len)) return -EFAULT;
    if (copy_from_user(kbuf, user_buf, len) != 0) return -EFAULT;
    return device_write(fd, kbuf, len);
}`,
          explanation: t(
            "OSTEP §6.2 Tip: 'be wary of user inputs in secure systems'! ইউজার যদি কার্নেলের নিজের ঠিকানা পাস করে, যাচাই না করলে পুরো RAM চুরি হয়।",
            "Always treat every syscall argument from user space as untrusted input — verify address bounds before copying.",
          ),
        },
        {
          title: t("কার্নেলে বেশিক্ষণ ইন্টারাপ্ট বন্ধ রাখা (`cli`)", "Holding Interrupts Disabled Too Long"),
          severity: "crash",
          lang: "c",
          incorrectCode: `disable_interrupts();
run_slow_disk_scan(); // takes 500ms!
enable_interrupts();`,
          errorOutput: `Lost timer ticks, dropped network packets, clock drift & frozen input`,
          correctCode: `/* Keep critical sections tiny, or use fine-grained spinlocks/mutexes */
spin_lock_irqsave(&queue_lock, flags);
pop_one_item();
spin_unlock_irqrestore(&queue_lock, flags);`,
          explanation: t(
            "OSTEP §6.4: ক্রিটিকাল সেকশনে নেস্টেড ইন্টারাপ্ট ঠেকাতে ইন্টারাপ্ট বন্ধ করা যায় ঠিকই, কিন্তু বেশিক্ষণ বন্ধ রাখলে হার্ডওয়্যার ইভেন্ট হারিয়ে যায়!",
            "OSTEP §6.4 warns that disabling interrupts for too long causes lost interrupts; prefer short locked critical sections.",
          ),
        },
        {
          title: t("ভুল বেঞ্চমার্ক: `noinline` ও affinity বাদ দেওয়া", "Flawed Microbenchmarks (Dead Code & Two-Core Ping-Pong)"),
          severity: "perf",
          lang: "c",
          incorrectCode: `/* Compiled with -O2 and unpinned across 8 cores */
for (int i = 0; i < 100000; i++) user_noop(i); // eliminated!
// Pipe ping-pong migrates Parent to Core 0, Child to Core 3!`,
          errorOutput: `User call avg: 0.0 ns | Pipe time: measures inter-core cache bounce, not switch!`,
          correctCode: `/* Pin both to CPU 0 (sched_setaffinity), use CLOCK_MONOTONIC, prevent DCE */
__attribute__((noinline)) static int user_noop(int x) { return x + 1; }`,
          explanation: t(
            "OSTEP Ch 6 Homework: ভুল মেজারমেন্ট ভুল সিদ্ধান্তের জন্ম দেয়! CPU affinity + `CLOCK_MONOTONIC` + DCE প্রতিরোধ ছাড়া সংখ্যাগুলোর কোনো মূল্য নেই।",
            "Without CPU pinning, monotonic clocks, and DCE guards, `-O2` or multi-core scheduling ruins your measurement.",
          ),
        },
        {
          title: t("অপ্রয়োজনীয় syscall-এ লুপ ভরে ফেলা", "Issuing One Syscall Per Byte"),
          severity: "perf",
          lang: "c",
          incorrectCode: `/* 1,000,000 bytes -> 1,000,000 kernel traps! */
for (size_t i = 0; i < 1000000; i++) write(fd, &buf[i], 1);`,
          errorOutput: `1M traps * ~300ns = ~300 ms purely in trap overhead (100x slower!)`,
          correctCode: `/* Batch into 4 KiB - 64 KiB buffer -> ~250 traps instead of 1M! */
write_all(fd, buf, 1000000);`,
          explanation: t(
            "প্রতিটি `trap` → `return-from-trap`-এর স্থির খরচ আছে (আধুনিক CPU-তেও শত শত ন্যানোসেকেন্ড)। তাই `stdio` বাফারিং ও বড় রিড/রাইট চাংক ব্যবহার করা হয়।",
            "Because each syscall trap costs hundreds of nanoseconds (plus cache/TLB effects), batching I/O delivers orders-of-magnitude speedups.",
          ),
        },
      ],
      advancedDive: {
        heading: t("গভীরে: Concurrency in Kernel, `lmbench` ও Ousterhout-এর পর্যবেক্ষণ", "Deep Dive: Kernel Concurrency & Real-World Overhead"),
        intro: t(
          "একটি সিস্টেম কলের আসল খরচ শুধু CPU ক্লক স্পিড বাড়লেই যে কমে, তা নয়!",
          "Context-switch performance is shaped by memory bandwidth, caches, and modern security mitigations.",
        ),
        blocks: [
          {
            title: t("Ousterhout-এর পর্যবেক্ষণ ও আধুনিক CPU", "Ousterhout [O90], `lmbench` & Security Reality"),
            body: t(
              "`lmbench` [MS96] অনুযায়ী ১৯৯৬ সালের ২০০ MHz P6-এ একটি সিস্টেম কল ছিল ~৪ µs ও context switch ~৬ µs। আধুনিক CPU-তে তা sub-microsecond হলেও Ousterhout [O90] মনে করিয়ে দেন: অনেক OS কাজ **মেমোরি-ইনটেনসিভ** (ক্যাশ মিস, TLB ফ্লাশ) — তাই মেমোরি ব্যান্ডউইথ না বাড়লে শুধু GHz বাড়ালে OS সমান হারে দ্রুত হয় না। আবার Spectre/Meltdown পরবর্তী **KPTI** (Kernel Page-Table Isolation)-এর মতো প্রতিরক্ষার কারণে syscall ট্র্যাপের খরচ কিছুটা বেড়েছে!",
              "On a 1996 200 MHz P6, `lmbench` measured ~4 µs syscalls and ~6 µs context switches. Today they run sub-microsecond, yet Ousterhout [O90] noted OS costs are largely memory/cache bound — and KPTI/Spectre mitigations add measurable extra cycles per boundary crossing.",
            ),
          },
          {
            title: t("Reboot-কে হালকাভাবে নিও না (Microreboot [C+04])", "Why Reboot Is Sometimes Engineering, Not a Hack"),
            body: t(
              "OSTEP §6.3-এর মজার টিপ: লিক হওয়া মেমোরি বা অদ্ভুত স্টেট থেকে বেরোতে বড় বড় ক্লাস্টার সার্ভিসগুলো পরিকল্পিতভাবেই মেশিন/সার্ভিস রিস্টার্ট করে — কারণ রিবুট সিস্টেমকে একটি পরিচিত ও পরীক্ষিত স্টেটে ফিরিয়ে আনে!",
              "Candea et al. [C+04] showed scheduled restarts reset leaked state and restore services to a well-tested baseline — which is why cloud orchestrators lean on fast container restarts.",
            ),
          },
        ],
        checklist: [
          t("আমি User mode ও Kernel mode-এ কী কী কাজ নিষিদ্ধ তার উদাহরণ দিতে পারি।", "I can list privileged instructions forbidden in user mode (I/O, trap table load, `cli`)."),
          t("আমি boot-time trap table এবং syscall number ইন্ডিরেকশনের নিরাপত্তামূলক গুরুত্ব ব্যাখ্যা করতে পারি।", "I can explain why trap tables are boot-locked and indexed by syscall numbers."),
          t("আমি Cooperative বনাম Timer-Interrupt Preemptive সুইচিংয়ের পার্থক্য জানি।", "I understand why cooperative multitasking fails against infinite loops and how timer IRQs solve it."),
          t("আমি context switch-এর দুই স্তরের রেজিস্টার সেভ (হার্ডওয়্যার বনাম `swtch()`) আঁকতে পারি।", "I can trace both hardware (user regs → k-stack) and software (`swtch()` → `struct context` + `%esp` swap) saves."),
        ],
      },
      practicePrompt: {
        title: t("অনুশীলনী: `lmbench` স্টাইল Context Switch মেজারমেন্ট", "Exercise: Two-Pipe Context Switch Benchmark"),
        prompt: t(
          "OSTEP Ch 6 Homework: দুটি পাইপ (`p1`, `p2`) ও `fork()` দিয়ে প্যারেন্ট-চাইল্ড পিং-পং বানাও। Linux হলে `sched_setaffinity()` দিয়ে দুজনকেই CPU `0`-তে পিন করো। ৫০,০০০ রাউন্ড-ট্রিপ চালিয়ে মোট সময়কে `(2 * 50000)` দিয়ে ভাগ করে গড় context-switch সময় (microseconds) প্রিন্ট করো।",
          "Build the `lmbench`-style two-pipe ping-pong benchmark from OSTEP Ch 6 Homework: pin both parent and child to CPU 0 (`sched_setaffinity` on Linux), run 50,000 round trips, and report `elapsed / (2 * 50000)` as the estimated context-switch cost.",
        ),
        hint: t("একজন লিখবে `p1[1]` ও পড়বে `p2[0]`; অন্যজন পড়বে `p1[0]` ও লিখবে `p2[1]` — এবং প্রতি রাউন্ড-ট্রিপে ২টি সুইচ।", "Parent writes `p1[1]` then reads `p2[0]`; child reads `p1[0]` then writes `p2[1]`. Divide total time by `2 * N`."),
        lang: "c",
        sampleSolution: `#define _GNU_SOURCE
#include <sched.h>
#include <stdio.h>
#include <sys/wait.h>
#include <time.h>
#include <unistd.h>

static double now_us(void) {
    struct timespec ts;
    clock_gettime(CLOCK_MONOTONIC, &ts);
    return ts.tv_sec * 1e6 + ts.tv_nsec / 1e3;
}

int main(void) {
    int p1[2], p2[2];
    if (pipe(p1) < 0 || pipe(p2) < 0) return 1;
    const int N = 50000;
    char b = 'x';

    cpu_set_t set;
    CPU_ZERO(&set);
    CPU_SET(0, &set);
    sched_setaffinity(0, sizeof set, &set); // inherited across fork!

    pid_t pid = fork();
    if (pid == 0) {
        for (int i = 0; i < N; i++) {
            if (read(p1[0], &b, 1) != 1 || write(p2[1], &b, 1) != 1) _exit(1);
        }
        _exit(0);
    }
    double t0 = now_us();
    for (int i = 0; i < N; i++) {
        if (write(p1[1], &b, 1) != 1 || read(p2[0], &b, 1) != 1) return 1;
    }
    double t1 = now_us();
    waitpid(pid, NULL, 0);
    printf("Avg context switch (1-core ping-pong): %.2f us\\n", (t1 - t0) / (2.0 * N));
    return 0;
}`,
      },
      extraQuiz: [
        {
          id: "os-t0-l4-q5",
          question: t(
            "একটি সিস্টেমে কেন একটিমাত্র গ্লোবাল কার্নেল স্ট্যাকের বদলে প্রতিটি প্রসেসের জন্য আলাদা **kernel stack** (`kstack`) রাখা হয়?",
            "Why does each process need its own **kernel stack** (`kstack`) instead of sharing one global kernel stack?",
          ),
          options: [
            t("`printf` দ্রুত করার জন্য", "To speed up `printf`"),
            t("RAM খরচ কমানোর জন্য", "To use less RAM"),
            t("যাতে Process A কার্নেলের ভেতরে ব্লক (যেমন I/O অপেক্ষায়) হয়ে থাকলে তার কল-চেইন ও রেজিস্টার সুরক্ষিত রেখে Process B নিজের কার্নেল কাজ চালাতে পারে!", "So Process A can sleep mid-syscall with its kernel frames and saved user registers intact while Process B enters the kernel safely"),
            t("কারণ C ভাষায় গ্লোবাল ভ্যারিয়েবল নিষিদ্ধ", "C forbids global variables"),
          ],
          correctIndex: 2,
          explanation: t(
            "একটাই গ্লোবাল ক-স্ট্যাক থাকলে Process B-এর syscall/ট্র্যাপ ঢুকেই Process A-এর সংরক্ষিত রিটার্ন ঠিকানা ও লোকাল ভ্যারিয়েবল মুছে দিত!",
            "Sharing one kernel stack would overwrite Process A's suspended kernel frames the moment Process B traps or gets switched in.",
          ),
        },
        {
          id: "os-t0-l4-q6",
          question: t(
            "বেঞ্চমার্কিং প্রশ্ন: `read(fd, buf, 0)`-এ `1000` বার চালানো এবং `200000` বার চালানো — কোনটি ভালো এবং কেন (OSTEP Ch 6 Homework)?",
            "Measurement question: why does OSTEP Ch 6 Homework advise running many iterations (e.g., 200,000) of a 0-byte `read()` rather than timing a single call?",
          ),
          options: [
            t("Linux ১,০০,০০০-এর কম লুপে `read()` চালাতে দেয় না", "Linux refuses fewer than 100,000 `read()` calls"),
            t("সিঙ্গেল কলের সময় টাইমার রেজোলিউশন বা শিডিউলার নয়েজের চেয়েও ছোট হতে পারে; বহু বার চালিয়ে গড় করলে নয়েজ কমে ও পরিমাপ নির্ভুল হয়", "A single trap can be shorter than timer granularity and skewed by noise; averaging many iterations amortizes timer overhead and stabilizes variance"),
            t("কারণ প্রথম কলটি সবসময় ভুল সংখ্যা রিটার্ন করে", "The first call returns the wrong byte count"),
            t("বেশি লুপ চালালে প্রতি কলের খরচ কমে যায়", "Looping eliminates the trap instruction"),
          ],
          correctIndex: 1,
          explanation: t(
            "একটি syscall মাত্র কয়েকশ ন্যানোসেকেন্ডের; তাই `gettimeofday()` বা সামান্য OS জিটার ফলাফল নষ্ট করতে পারে। বড় N দিয়ে গড় নিলে নির্ভরযোগ্য উত্তর মেলে।",
            "Amortizing timer precision limits and transient jitter over hundreds of thousands of iterations produces trustworthy per-call averages.",
          ),
        },
      ],
      nextBridge: {
        text: t(
          "যান্ত্রিক ভিত্তি (LDE, Trap Table, Timer Interrupt, Context Switch) এখন সম্পূর্ণ তৈরি! এবার পরের টিয়ারে উঠব **বুদ্ধিমত্তার (Policy)** জগতে — একগুচ্ছ Ready প্রসেসের মধ্যে *কোনটিকে* আগে চালানো উচিত? শুরু হোক **CPU Scheduling (FIFO, SJF, STCF, Round Robin)**!",
          "With the *mechanism* (LDE, traps, timer IRQ, context switch) rock-solid, Tier 1 adds the *policy*: given several Ready processes, *which* one should run next? Next up: **CPU Scheduling (FIFO, SJF, STCF, Round Robin)**!",
        ),
        nextSlug: "ostep-cpu-scheduling-basics",
        nextTitle: t("CPU Scheduling: FIFO, SJF, STCF ও Round Robin", "CPU Scheduling Basics"),
      },
    },
  },
];
