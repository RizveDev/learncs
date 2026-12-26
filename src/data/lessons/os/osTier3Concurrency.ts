import type { BiText, LessonData } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

export const OS_TIER3_LESSONS: LessonData[] = [
  // =========================================================================
  // LESSON 301: ostep-lock-internals-cas-futex
  // =========================================================================
  {
    slug: "ostep-lock-internals-cas-futex",
    stageId: 2,
    order: 301,
    osCurriculumTier: 3,
    codeMode: "tri-lang",
    title: t(
      "লকের অন্দরমহল: Spinlock, Test-And-Set, CAS, LL/SC, Ticket Lock ও Linux Futex",
      "Lock Internals: Spinlocks, Test-And-Set, CAS, LL/SC, Ticket Locks & Linux Futex",
    ),
    shortTitle: t("Lock Internals ও Futex", "Lock Internals & Futex"),
    summary: t(
      "থ্রেড কীভাবে একই অ্যাড্রেস স্পেস ও আলাদা স্ট্যাক নিয়ে কাজ করে (TCB), কেন সাধারণ `flag` ভ্যারিয়েবল দিয়ে লক বানানো যায় না, কীভাবে হার্ডওয়্যার অ্যাটমিক নির্দেশ (`TestAndSet`, `CompareAndSwap`, `LL/SC`, `FetchAndAdd` Ticket Lock) মিউচুয়াল এক্সক্লুশন ও ফেয়ারনেস দেয়, আর কেন স্পিনলকের বদলে Solaris `park`/`unpark` ও Linux `futex` Two-Phase লক ব্যবহার করে।",
      "How threads share an address space with private stacks (TCBs), why a plain `flag` variable fails to build a lock, how hardware atomics (`TestAndSet`, `CompareAndSwap`, `LL/SC`, `FetchAndAdd` Ticket Lock) deliver mutual exclusion and fairness, and how OS sleep queues (`park`/`unpark`, Linux `futex`, two-phase locks) kill wasted spinning.",
    ),
    readMinutes: 26,
    difficulty: "Intermediate",
    prerequisites: ["threads-and-race-conditions"],
    whyItMatters: t(
      "`pthread_mutex_lock`, Rust-এর `Mutex::lock`, কিংবা C#-এর `lock` — এগুলোকে শুধু কালো বাক্স ভেবে ব্যবহার করলে প্রোডাকশনে high contention-এ CPU ১০০% স্পিন করা, Priority Inversion (মঙ্গল গ্রহের Mars Pathfinder ক্র্যাশ!), বা স্টারভেশন ডিবাগ করতে পারবে না। ভেতরের হার্ডওয়্যার + কার্নেল মেকানিজম জানলে সঠিক লক বাছাই করা সহজ হয়।",
      "Treating `pthread_mutex_lock`, Rust `Mutex`, or C# `lock` as magic black boxes leaves you blind when contention burns 100% CPU, threads starve, or priority inversion freezes a real-time system (like Mars Pathfinder!). Knowing the hardware and kernel layers makes locking predictable.",
    ),
    mentalModel: {
      heading: t(
        "লক হলো হার্ডওয়্যারের অ্যাটমিক শপথ ও OS-এর ঘুমপাড়ানি কিউয়ের যুগলবন্দী",
        "A Real Lock Combines a Hardware Atomic Instruction With an OS Sleep Queue",
      ),
      paragraphs: [
        t(
          "একটি প্রসেসের ভেতরে একাধিক **thread** একই অ্যাড্রেস স্পেস (কোড, গ্লোবাল, হিপ) শেয়ার করে, কিন্তু প্রতিটির নিজস্ব PC, রেজিস্টার (**TCB**-তে সংরক্ষিত) এবং **আলাদা stack** থাকে (OSTEP Ch 26 Fig 26.1)। তাই থ্রেড সুইচ করার সময় পেজ টেবিল বদলাতে হয় না — কিন্তু একই `counter` আপডেট করতে গিয়ে `mov → add → mov` মাঝখানে ইন্টারাপ্ট পড়লেই তৈরি হয় **data race** ও **indeterminate** ফলাফল।",
          "Threads inside a process share code, globals, and heap, yet each keeps its own PC, registers (in a **TCB**), and **private stack** (OSTEP Fig 26.1). Thread context switches skip swapping page tables, but interleaving non-atomic `mov → add → mov` turns shared updates into **data races**.",
        ),
        t(
          "প্রথম প্রচেষ্টা (OSTEP §28.5–28.6): (১) **Disable Interrupts** — সিঙ্গেল CPU-তে কাজ করে, কিন্তু ইউজার প্রোগ্রামকে প্রিভিলেজ দিলে সে `while(1){}` চালিয়ে মেশিন হ্যাং করতে পারে, আর মাল্টিকোরে অন্য CPU তবু ক্রিটিকাল সেকশনে ঢুকে পড়ে! (২) **সাধারণ `flag` লোড/স্টোর** — দুটি থ্রেড একসাথে `flag == 0` দেখে দুজনেই `flag = 1` লিখে ফেলে!",
          "Naive attempts fail fast (OSTEP §28.5–28.6): **disabling interrupts** requires trusting user code and breaks completely on multicore CPUs; checking a plain **`flag`** variable fails when a malicious scheduler preempts between testing `flag == 0` and setting `flag = 1`.",
        ),
        t(
          "**হার্ডওয়্যারের সাহায্য (Spinlocks):** CPU আমাদের একক অবিভাজ্য নির্দেশ দেয় — **`TestAndSet`** (পুরোনো মান পড়ে একসাথেই `1` বসায়), **`CompareAndSwap` (CAS)** (`*ptr == expected` হলে তবেই বদলায়), **`Load-Linked / Store-Conditional` (LL/SC)** (ARM/MIPS), আর **`FetchAndAdd`** (যাতে **Ticket Lock** বানিয়ে লাইনের ক্রম অনুযায়ী **fairness** নিশ্চিত করা যায় — কেউ স্টার্ভ করে না!)।",
          "**Hardware Atomics (Spinlocks):** Modern CPUs provide indivisible instructions: **`TestAndSet`** (`xchg`), **`CompareAndSwap`** (`cmpxchg`), **`LL/SC`** (ARM/MIPS), and **`FetchAndAdd`**, which builds a fair FIFO **Ticket Lock** so no thread starves.",
        ),
        t(
          "**অতিরিক্ত স্পিনিং বন্ধ করতে OS-এর সাহায্য:** সিঙ্গেল CPU-তে লক ধরা থ্রেডটি প্রিয়েম্পট হলে বাকি `N-1` থ্রেড পুরো টাইম-স্লাইস জুড়ে স্পিন করে সময় নষ্ট করে। `yield()` একটু ভালো হলেও ১০০ থ্রেডে ৯৯টি context switch হয়। তাই আসল সমাধান হলো **Wait Queue + Sleep**: Solaris দেয় `park()`/`unpark()` (এবং wakeup/waiting race ঠেকাতে `setpark()`), আর **Linux দেয় `futex`** (`futex_wait(addr, expected)` ও `futex_wake(addr)`) — কনটেনশন না থাকলে পুরো ইউজার-স্পেসেই অ্যাটমিক বিট-অপারেশনে ফাস্ট-পাথ শেষ হয়, কেবল আটকে গেলেই কার্নেলে ঘুমায়! একেই বলে **Two-Phase Lock**।",
          "**OS Sleep Queues (`futex`):** Spinning wastes entire time slices when the holder is preempted, and `yield()` still thrashes context switches. Real locks pair atomics with kernel wait queues: Solaris uses `park`/`unpark`/`setpark` (avoiding the wakeup/waiting race!), while **Linux `futex`** handles uncontended locks entirely in user space via one atomic op and sleeps in the kernel only on contention — a classic **two-phase lock**.",
        ),
      ],
      analogy: t(
        "টয়লেটের দরজায় একটা অ্যাটমিক তালা: `TestAndSet` হলো সবাই বারবার ধাক্কা দিয়ে দেখা দরজা খালি কি না (শক্তি খরচ!); **Ticket Lock** হলো ব্যাংকের টোকেন মেশিন (সিরিয়াল মেনেই ডাক আসে!); আর **`futex`** হলো টোকেন নিয়ে সোফায় বসে ঘুম দেওয়া — ভেতরের মানুষ বেরোলে তবেই বেল বাজিয়ে তোমাকে ডাকে!",
        "`TestAndSet` is rattling a locked door relentlessly; a **Ticket Lock** is a deli ticket dispenser guaranteeing your turn; and a **`futex`** lets you nap on the bench until the person exiting explicitly rings your number — no wasted effort unless there's contention!",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "Solaris-এর কিউ-ভিত্তিক লকে (OSTEP Fig 28.9) `unlock()` যখন দেখে কিউতে আরেকটি থ্রেড অপেক্ষা করছে, তখন `flag = 0` না করে সরাসরি `unpark(next)` ডাকে কেন?",
        "In OSTEP's queue-based lock (Fig 28.9), when `unlock()` wakes a queued waiter with `unpark()`, why does it intentionally leave `flag` set to `1` instead of resetting it to `0`?",
      ),
      answer: t(
        "কারণ জাগা থ্রেডটি `park()` থেকে ফিরে এসে `guard` লক ধরে থাকে না! তাই সে যদি `flag = 0` দেখে নিজে `flag = 1` করতে যেত, মাঝখানে আরেকটি নতুন থ্রেড ঢুকে লক ছিনিয়ে নিত (বা দুজন ঢুকে পড়ত)। সরাসরি `flag = 1` রেখে মালিকানা হস্তান্তর করাই নিরাপদ!",
        "The woken waiter returns from `park()` without holding `guard`, so resetting `flag = 0` would let a newcomer barge in or race with it. Passing the lock directly with `flag = 1` preserves strict mutual exclusion.",
      ),
    },
    visualizerId: "race-condition",
    visualizerIntro: t(
      "দুটি থ্রেড কীভাবে একই `load → add → store` ক্রিটিকাল সেকশনে ধাক্কা খায় এবং মিউচুয়াল এক্সক্লুশন দিলে কীভাবে রেস থামে — নিচের সিমুলেটরে স্টেপ-বাই-স্টেপ দেখে নাও।",
      "Step through two threads colliding inside a non-atomic critical section, then observe how mutual exclusion serializes access cleanly.",
    ),
    codeExample: {
      title: t(
        "Ticket Lock (Fetch-And-Add) ও CAS লক: ৩ ভাষায় বাস্তব অ্যাটমিক ইমপ্লিমেন্টেশন",
        "Fair Ticket Lock (`FetchAndAdd`) & CAS Atomics in C11, Rust & C#",
      ),
      description: t(
        "চারটি থ্রেড ১০০,০০০ বার করে একটি শেয়ার্ড কাউন্টার বাড়ায় — সাধারণ `flag`-এর বদলে সত্যিকারের `FetchAndAdd` **Ticket Lock** (এবং Rust/C#-এ নিজস্ব অ্যাটমিক প্রিমিটিভ তুলনা) ব্যবহার করে!",
        "Four threads increment a shared counter 100,000 times each using a fair FIFO **Ticket Lock** powered by hardware `FetchAndAdd` atomics in C11, Rust, and C#.",
      ),
      c: {
        code: `#include <pthread.h>
#include <stdatomic.h>
#include <stdio.h>

typedef struct {
    atomic_int ticket;
    atomic_int turn;
} ticket_lock_t;

static void tlock_init(ticket_lock_t *lk) {
    atomic_init(&lk->ticket, 0);
    atomic_init(&lk->turn, 0);
}

static void tlock_lock(ticket_lock_t *lk) {
    int myturn = atomic_fetch_add_explicit(&lk->ticket, 1, memory_order_relaxed);
    while (atomic_load_explicit(&lk->turn, memory_order_acquire) != myturn) {
        // spin (in real user-space locks, pause/backoff or futex_wait here!)
    }
}

static void tlock_unlock(ticket_lock_t *lk) {
    int next = atomic_load_explicit(&lk->turn, memory_order_relaxed) + 1;
    atomic_store_explicit(&lk->turn, next, memory_order_release);
}

static ticket_lock_t g_lock;
static long g_counter = 0;

static void *worker(void *arg) {
    (void)arg;
    for (int i = 0; i < 100000; i++) {
        tlock_lock(&g_lock);
        g_counter++;
        tlock_unlock(&g_lock);
    }
    return NULL;
}

int main(void) {
    tlock_init(&g_lock);
    pthread_t th[4];
    for (int i = 0; i < 4; i++) pthread_create(&th[i], NULL, worker, NULL);
    for (int i = 0; i < 4; i++) pthread_join(th[i], NULL);
    printf("Expected=400000, Actual=%ld (tickets issued=%d)\\n",
           g_counter, atomic_load(&g_lock.ticket));
    return 0;
}`,
        note: t(
          "`memory_order_acquire` (lock) ও `memory_order_release` (unlock) আধুনিক CPU-এর নির্দেশ রিঅর্ডারিং ঠেকায়। প্রোডাকশনে সবসময় `pthread_mutex_t` (Linux-এ futex-ভিত্তিক!) ব্যবহার করো — স্পিনলক কেবল কার্নেল বা অতি-ছোট ক্রিটিকাল সেকশনের জন্য।",
          "`acquire`/`release` memory ordering prevents CPU reordering across the critical section. In production user-space code, prefer `pthread_mutex_t` (futex-backed on Linux) over spinning.",
        ),
        runCmd: "gcc -O2 -Wall -Wextra -std=c17 -pthread ticket_lock.c -o ticket_lock && ./ticket_lock",
      },
      rust: {
        code: `use std::cell::UnsafeCell;
use std::sync::atomic::{AtomicI32, Ordering};
use std::sync::Arc;
use std::thread;

struct TicketLock<T> {
    ticket: AtomicI32,
    turn: AtomicI32,
    data: UnsafeCell<T>,
}
unsafe impl<T: Send> Sync for TicketLock<T> {}

impl<T> TicketLock<T> {
    fn new(val: T) -> Self {
        Self { ticket: AtomicI32::new(0), turn: AtomicI32::new(0), data: UnsafeCell::new(val) }
    }
    fn with_lock<R>(&self, f: impl FnOnce(&mut T) -> R) -> R {
        let my_turn = self.ticket.fetch_add(1, Ordering::Relaxed);
        while self.turn.load(Ordering::Acquire) != my_turn {
            std::hint::spin_loop(); // emits x86 PAUSE / ARM YIELD hint!
        }
        // SAFETY: only the thread holding my_turn == turn accesses data
        let res = unsafe { f(&mut *self.data.get()) };
        self.turn.fetch_add(1, Ordering::Release);
        res
    }
}

fn main() {
    let lock = Arc::new(TicketLock::new(0_i64));
    let handles: Vec<_> = (0..4).map(|_| {
        let lk = Arc::clone(&lock);
        thread::spawn(move || {
            for _ in 0..100_000 { lk.with_lock(|v| *v += 1); }
        })
    }).collect();
    for h in handles { h.join().unwrap(); }
    println!("Expected=400000, Actual={}", lock.with_lock(|v| *v));
}`,
        note: t(
          "`std::hint::spin_loop()` CPU-কে `PAUSE` সংকেত পাঠায়, যা পাইপলাইন স্টল ও বিদ্যুৎ খরচ কমায়। আর সাধারণ অ্যাপ্লিকেশনে Rust-এর `std::sync::Mutex` (Linux-এ futex!) ব্যবহার করো।",
          "`std::hint::spin_loop()` emits x86 `PAUSE` to reduce contention power and memory-order flush cost. For general code, use `std::sync::Mutex` (futex-based on Linux).",
        ),
        runCmd: "rustc -O ticket_lock.rs -o ticket_lock_rs && ./ticket_lock_rs",
      },
      csharp: {
        code: `using System;
using System.Threading;
using System.Threading.Tasks;

int ticket = 0, turn = 0;
long counter = 0;

void AcquireLock() {
    int myTurn = Interlocked.Increment(ref ticket) - 1;
    var spinner = new SpinWait();
    while (Volatile.Read(ref turn) != myTurn) {
        spinner.SpinOnce(); // Two-phase spirit: spins briefly, then yields/sleeps!
    }
}

void ReleaseLock() => Interlocked.Increment(ref turn);

var tasks = new Task[4];
for (int t = 0; t < 4; t++) {
    tasks[t] = Task.Run(() => {
        for (int i = 0; i < 100_000; i++) {
            AcquireLock();
            counter++;
            ReleaseLock();
        }
    });
}
await Task.WhenAll(tasks);
Console.WriteLine($"Expected=400000, Actual={counter} (tickets={ticket})");`,
        note: t(
          ".NET-এর `SpinWait.SpinOnce()` নিজেই দুই ধাপের কৌশল (Two-Phase!) খাটায় — কিছুক্ষণ স্পিন করে, তারপর `Thread.Yield()` ও `Thread.Sleep(0/1)` দিয়ে CPU ছেড়ে দেয়। আর প্রোডাকশনে `lock (obj)` (`Monitor`) বা `System.Threading.Lock` (.NET 9+) ব্যবহার করো!",
          ".NET's `SpinWait.SpinOnce()` embodies a two-phase wait — brief spin followed by yielding. Prefer `lock` (`Monitor` / `System.Threading.Lock`) in real services.",
        ),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: t("লক মূল্যায়নের ৩টি মাপকাঠি", "3 Lock Evaluation Criteria (OSTEP §28.4)"),
        detail: t(
          "**Correctness** (mutual exclusion নিশ্চিত কি না), **Fairness** (কোনো থ্রেড স্টার্ভ করবে কি না), এবং **Performance** (uncontended, single-CPU ও multi-CPU ওভারহেড)।",
          "Judge every lock on **mutual exclusion**, **fairness (no starvation)**, and **performance** across zero contention, single CPU, and multicore.",
        ),
      },
      {
        title: t("Ticket Lock ফেয়ার, TestAndSet নয়", "Ticket Locks Are Fair; Basic Spinlocks Are Not"),
        detail: t(
          "`TestAndSet` স্পিনলকে এক দুর্ভাগা থ্রেড চিরকাল লক না-ও পেতে পারে। `FetchAndAdd` Ticket Lock FIFO সিরিয়াল ধরে সবার সুযোগ নিশ্চিত করে।",
          "Simple `TestAndSet` locks permit starvation; `FetchAndAdd` ticket locks enforce FIFO ordering so every waiting thread progresses.",
        ),
      },
      {
        title: t("`futex` = ইউজার-স্পেস ফাস্টপাথ + কার্নেল স্লিপ", "`futex` Combines Fast User Path With Kernel Sleep"),
        detail: t(
          "কনটেনশন না থাকলে কোনো syscall লাগে না! একটাই ৩২-বিট ইন্টিজারের bit-31 লক-স্ট্যাটাস আর বাকি বিট ওয়েটার সংখ্যা রাখে।",
          "Uncontended Linux mutexes avoid syscalls completely; one integer packs lock ownership (sign bit) and waiter count together.",
        ),
      },
      {
        title: t("থ্রেড API-এর সোনার নিয়ম (OSTEP Ch 27)", "Thread API Golden Rules (OSTEP Ch 27)"),
        detail: t(
          "লক ও CV অবশ্যই initialize করো, প্রতিটি রিটার্ন কোড চেক করো, আর থ্রেড থেকে কখনো লোকাল স্ট্যাক ভ্যারিয়েবলের পয়েন্টার রিটার্ন করো না!",
          "Always initialize mutexes/CVs, check return codes, and never return pointers to a thread's local stack variables.",
        ),
      },
    ],
    tradeoffs: [
      {
        label: t("Default OS Mutex", "Default OS Mutex"),
        c: t("`pthread_mutex_t` (Linux-এ futex-ভিত্তিক)", "`pthread_mutex_t` (futex-backed on Linux)"),
        rust: t("`std::sync::Mutex<T>` (ডেটাকে টাইপ-লেভেলে মুড়ে রাখে!)", "`std::sync::Mutex<T>` wraps protected data at type level"),
        csharp: t("`lock` (`Monitor`) / .NET 9 `Lock`", "`lock` (`Monitor`) / .NET 9 `Lock`"),
      },
      {
        label: t("Atomic CAS / FAA", "Atomic CAS / FAA"),
        c: t("`<stdatomic.h>` `atomic_fetch_add` / `compare_exchange`", "`<stdatomic.h>` `atomic_fetch_add` / `compare_exchange`"),
        rust: t("`std::sync::atomic` (Explicit `Ordering`)", "`std::sync::atomic` with explicit `Ordering`"),
        csharp: t("`Interlocked.Increment` / `CompareExchange`", "`Interlocked.Increment` / `CompareExchange`"),
      },
      {
        label: t("Two-Phase Wait", "Two-Phase Wait"),
        c: t("`pthread_mutex_t` adaptive spin (glibc)", "glibc adaptive mutexes / custom futex"),
        rust: t("`parking_lot::Mutex` (খুব ছোট ও ফাস্ট two-phase!)", "`parking_lot::Mutex` (compact adaptive two-phase)"),
        csharp: t("`SpinWait` + `Monitor` / `SemaphoreSlim`", "`SpinWait` + `Monitor` / `SemaphoreSlim`"),
      },
    ],
    quiz: [
      {
        id: "os-t3-l1-q1",
        question: t(
          "একটি লকের জন্য `while (lock->flag == 1) ; lock->flag = 1;` (সাধারণ লোড/স্টোর) লিখলে কোন দুটি সমস্যা দেখা দেয় (OSTEP §28.6)?",
          "What two flaws break the naive plain-flag lock `while (flag == 1); flag = 1;` (OSTEP §28.6)?",
        ),
        options: [
          t("কম্পাইল হয় না এবং ডিস্ক ভরে যায়", "Won't compile and fills disk"),
          t("কেবল স্টারভেশন হয়, মিউচুয়াল এক্সক্লুশন ঠিক থাকে", "Mutual exclusion holds; only starvation occurs"),
          t("কারেক্টনেস সমস্যা (ইন্টারাপ্টে দুটি থ্রেডই `flag == 0` দেখে ঢুকে পড়ে!) এবং পারফরম্যান্স সমস্যা (স্পিন-ওয়েট CPU নষ্ট করে)", "No mutual exclusion (both threads can observe `flag == 0` and enter!) plus wasteful spin-waiting"),
          t("শুধু 64-বিট CPU-তে ব্যর্থ হয়", "Fails only on 64-bit CPUs"),
        ],
        correctIndex: 2,
        explanation: t(
          "OSTEP Fig 28.2: `while` চেক ও `flag = 1` অ্যাটমিক নয়; আর স্পিন-ওয়েট সিঙ্গেল CPU-তে লক-হোল্ডারকে চলতে না দিয়ে পুরো টাইম-স্লাইস নষ্ট করে।",
          "Testing and setting `flag` separately violates mutual exclusion under preemption, and spinning wastes CPU cycles.",
        ),
      },
      {
        id: "os-t3-l1-q2",
        question: t(
          "কোন হার্ডওয়্যার-ভিত্তিক লকটি `TestAndSet` স্পিনলকের তুলনায় **strict fairness (কোনো স্টারভেশন নেই)** নিশ্চিত করে?",
          "Which hardware-based spin lock guarantees fairness (no starvation) unlike a basic `TestAndSet` spin lock?",
        ),
        options: [
          t("Interrupt Disable লক", "Interrupt-disable lock"),
          t("`FetchAndAdd` ভিত্তিক **Ticket Lock** (FIFO `ticket` ও `turn`)", "The `FetchAndAdd` **Ticket Lock** (`ticket` & `turn`)"),
          t("`volatile int flag` লক", "`volatile int flag` lock"),
          t("শুধু `yield()` যোগ করা স্পিনলক", "TestAndSet + `yield()`"),
        ],
        correctIndex: 1,
        explanation: t(
          "OSTEP §28.11 (Fig 28.7): প্রতিটি থ্রেড একটি অনন্য `myturn` টিকিট পায় এবং `turn` একে একে বাড়ানো হয় — তাই লাইনের সবাই নির্দিষ্ট সময়েই প্রবেশ করে!",
          "Each waiter receives a monotonically increasing ticket via `FetchAndAdd`, guaranteeing bounded FIFO entry with zero starvation.",
        ),
      },
      {
        id: "os-t3-l1-q3",
        question: t(
          "Solaris-এর কিউ লকে (OSTEP §28.14) **`setpark()`** কেন যোগ করা হয়েছিল?",
          "Why did Solaris add `setpark()` right before releasing `guard` and calling `park()` (OSTEP §28.14)?",
        ),
        options: [
          t("**Wakeup/waiting race** ঠেকাতে: `guard = 0` করার পর কিন্তু `park()`-এ ঢোকার ঠিক আগে `unpark()` কল হয়ে গেলে যাতে পরের `park()` চিরতরে ঘুমিয়ে না থাকে!", "To prevent the **wakeup/waiting race** where `unpark()` fires between releasing `guard` and sleeping in `park()`"),
          t("লকের মেমোরি খরচ কমাতে", "To shrink lock memory usage"),
          t("টাইমার ইন্টারাপ্ট বন্ধ করতে", "To disable timer interrupts"),
          t("`TestAndSet` নির্দেশ দ্রুত করতে", "To accelerate `TestAndSet`"),
        ],
        correctIndex: 0,
        explanation: t(
          "`setpark()` জানিয়ে দেয় 'আমি ঘুমাতে যাচ্ছি'; এর মাঝে `unpark()` এলে পরের `park()` না ঘুমিয়ে সঙ্গে সঙ্গে রিটার্ন করে!",
          "Calling `setpark()` warns the kernel that a sleep is imminent so an intervening `unpark()` causes `park()` to return immediately.",
        ),
      },
      {
        id: "os-t3-l1-q4",
        question: t(
          "Linux-এর **`futex_wait(addr, expected)`** কীভাবে wakeup/waiting race এড়ায় (OSTEP §28.15)?",
          "How does Linux `futex_wait(addr, expected)` avoid sleeping forever on a lost wakeup (OSTEP §28.15)?",
        ),
        options: [
          t("সবসময় ৫ মিলিসেকেন্ড পরপর জেগে ওঠে", "It always polls every 5 ms"),
          t("প্রতিটি কল দুবার করে চালায়", "It retries the syscall twice automatically"),
          t("সব থ্রেডকে বন্ধ করে দেয়", "It pauses all other threads first"),
          t("কার্নেল ভেতরে পরীক্ষা করে `*addr == expected` কি না — না মিললে না ঘুমিয়েই সাথে সাথে ফিরে আসে!", "It atomically sleeps ONLY if `*addr == expected` still holds; otherwise it returns immediately"),
        ],
        correctIndex: 3,
        explanation: t(
          "যদি অন্য থ্রেড মাঝখানে আনলক করে `*addr` বদলে দিয়ে থাকে, `expected`-এর সাথে আর মিলবে না — তাই `futex_wait()` না ঘুমিয়েই সঙ্গে সঙ্গে রিটার্ন করবে!",
          "If an unlock already changed `*addr` before the waiter entered the kernel, the value mismatch wakes it immediately with zero lost wakeup.",
        ),
      },
    ],
    furtherReading: [
      {
        title: "Operating Systems: Three Easy Pieces (OSTEP)",
        author: "Remzi H. Arpaci-Dusseau & Andrea C. Arpaci-Dusseau",
        section: t(
          "Ch 26 (Threads Intro, বই পৃ. ৩০৫–৩১৯; `26_threads-intro.pdf`), Ch 27 (Thread API, বই পৃ. ৩২১–৩৩২; `27_threads-api.pdf`), Ch 28 (Locks §28.1–28.17, বই পৃ. ৩৩৩–৩৫৪; `28_threads-locks.pdf` পৃ. ১–২২)",
          "Ch 26 (`26_threads-intro.pdf`, book pp. 305–319), Ch 27 (`27_threads-api.pdf`, pp. 321–332), Ch 28 Locks §28.1–28.17 (`28_threads-locks.pdf`, pp. 1–22; book pp. 333–354)",
        ),
        isFree: true,
        url: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
      },
      {
        title: "What Really Happened on Mars? (Mars Pathfinder)",
        author: "Glenn E. Reeves",
        section: t("Priority Inversion কেস স্টাডি — OSTEP `28_threads-locks.pdf` পৃ. ১৭, ২১ [R97]", "Priority Inversion case study cited as [R97] in OSTEP `28_threads-locks.pdf` pp. 17, 21"),
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে: ৫টি হার্ডওয়্যার লক শব্দ", "Before You Start: 5 Hardware Lock Terms"),
        intro: t("`pthread_mutex_t`-এর নিচে ঠিক এই পাঁচটি যন্ত্র কাজ করে।", "These five primitives sit directly beneath every modern mutex."),
        terms: [
          { term: "TCB (Thread Control Block)", meaning: t("একটি থ্রেডের রেজিস্টার, PC ও স্ট্যাটাস সংরক্ষণের কার্নেল/রানটাইম স্ট্রাকচার।", "Stores one thread's register context, PC, and scheduling state.") },
          { term: "CAS (`CompareAndSwap`)", meaning: t("`*ptr == expected` হলে তবেই অ্যাটমিকভাবে `new` বসায় ও পুরোনো মান ফেরত দেয়।", "Atomically swaps `new` into `*ptr` only if it still equals `expected`.") },
          { term: "LL/SC", meaning: t("ARM/MIPS-এর জোড়া নির্দেশ: Load-Linked পড়ে, Store-Conditional মাঝখানে কেউ না লিখলে তবেই লেখে।", "Load-Linked + Store-Conditional pair succeeding only with no intervening write.") },
          { term: "Priority Inversion", meaning: t("কম প্রায়োরিটির থ্রেড লক ধরে রাখলে মাঝারি থ্রেডের কারণে উচ্চ প্রায়োরিটির থ্রেড আটকে পড়া।", "High-priority task blocked behind a medium-priority task preempting a low-priority lock holder.") },
          { term: "Two-Phase Lock", meaning: t("প্রথমে অল্প কিছুক্ষণ স্পিন, না পেলে OS কিউতে ঘুম — দুটি সুবিধার সমন্বয়।", "Hybrid: spin briefly hoping for fast release, then sleep in kernel wait queue.") },
        ],
      },
      naiveExample: {
        heading: t("নাইভ কোড: সাধারণ `flag` লক ও স্ট্যাক পয়েন্টার রিটার্ন!", "Naive Code: Plain `flag` Lock (and Returning Thread Stack Ptr)"),
        intro: t("দুটি সাধারণ কিন্তু মারাত্মক ভুল — একটি `flag` লক, অন্যটি `pthread_create` থ্রেড থেকে স্ট্যাকের ঠিকানা রিটার্ন করা (OSTEP Ch 27.2)।", "Look at the classic broken plain-flag spinlock alongside OSTEP Ch 27.2's stack-return bug."),
        lang: "c",
        code: `typedef struct { int flag; } bad_lock_t;

void bad_lock(bad_lock_t *m) {
    while (m->flag == 1) ; // TEST
    m->flag = 1;           // SET (not atomic with TEST!)
}

void *bad_thread(void *arg) {
    (void)arg;
    int local_result = 42;
    return &local_result; // DANGER: stack frame dies when thread returns!
}`,
        output: `Both T1 and T2 pass while(m->flag == 1) -> DATA RACE!
Caller reading *ptr after pthread_join() -> garbage / SIGSEGV!`,
        whyItFailed: [
          t("`TEST` আর `SET`-এর মাঝে প্রিয়েম্পট হলে দুটি থ্রেডই `m->flag == 0` দেখে একসাথে ক্রিটিকাল সেকশনে ঢোকে।", "Preemption between testing `flag` and setting `flag = 1` admits both threads simultaneously."),
          t("থ্রেডের লোকাল স্ট্যাক ফ্রেম রিটার্নের সাথেই মুক্ত হয় — রেজাল্ট হিপে (`malloc`) বা `uintptr_t` ভ্যালু হিসেবে পাঠাতে হয় (OSTEP Fig 27.2–27.3)।", "Each thread's stack is reclaimed on exit; return heap-allocated memory or cast scalar values directly."),
          t("`gcc -Wall` সাধারণত লোকাল ভ্যারিয়েবলের ঠিকানা রিটার্নের ওয়ার্নিং দেয় — সবসময় ওয়ার্নিংকে এরর হিসেবে নাও!", "Heed compiler warnings (`-Wreturn-local-addr`) immediately."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: `TestAndSet` স্পিনলক (OSTEP Fig 28.3)", "Step 1: Spinlock via `TestAndSet` (OSTEP Fig 28.3)"),
          explain: t("টেস্ট ও সেট একটাই অ্যাটমিক নির্দেশে জুড়ে দিলে মিউচুয়াল এক্সক্লুশন নিশ্চিত হয়।", "Fusing test and set into one atomic exchange closes the race window."),
          lang: "c",
          code: `#include <stdatomic.h>
typedef struct { atomic_flag flag; } spinlock_t;
void spin_lock(spinlock_t *lk) {
    while (atomic_flag_test_and_set_explicit(&lk->flag, memory_order_acquire))
        ; // spins while old value was true (held)
}
void spin_unlock(spinlock_t *lk) {
    atomic_flag_clear_explicit(&lk->flag, memory_order_release);
}`,
          output: `Mutual exclusion: YES | Fairness: NO (starvation possible!)`,
          breakdown: [
            t("প্রথম থ্রেডটি `false` ফেরত পায় আর অ্যাটমিকভাবে `true` বসিয়ে দেয়; অন্যরা `true` পেতে থাকে।", "Exactly one thread observes `false` and enters; everyone else sees `true` until unlock."),
            t("`atomic_flag` হলো C11 স্ট্যান্ডার্ডের একমাত্র গ্যারান্টিড lock-free টাইপ।", "C11 guarantees `atomic_flag` is always lock-free on every target."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: `CompareAndSwap` দিয়ে লক (OSTEP §28.9)", "Step 2: Building a Lock With CAS (`cmpxchg`)"),
          explain: t("`expected == 0` থাকলেই কেবল `1` বসাও — CAS `TestAndSet`-এর চেয়েও শক্তিশালী!", "CAS swaps `0 → 1` atomically and unlocks lock-free algorithms later."),
          lang: "c",
          code: `#include <stdatomic.h>
void cas_lock(atomic_int *flag) {
    int expected = 0;
    while (!atomic_compare_exchange_weak_explicit(
        flag, &expected, 1, memory_order_acquire, memory_order_relaxed)) {
        expected = 0; // IMPORTANT: failed CAS overwrites expected with *flag!
    }
}`,
          output: `Only 1 thread transitions 0 -> 1; failed callers reset expected = 0`,
          breakdown: [
            t("সূক্ষ্ম C11 ফাঁদ: CAS ব্যর্থ হলে সেটি `expected` ভ্যারিয়েবলটিকে বর্তমান `*flag` (`1`) দিয়ে ওভাররাইট করে — তাই লুপে **`expected = 0;`** রিসেট করা বাধ্যতামূলক!", "Crucial C11 detail: a failed `compare_exchange` updates `expected` to the observed value (`1`), so forgetting `expected = 0` breaks the loop!"),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: `LL/SC` — ARM/MIPS-এর জোড়া অস্ত্র", "Step 3: `LL/SC` Concise Loop (OSTEP §28.10)"),
          explain: t("ARM64 (`ldaxr`/`stlxr`) ও MIPS-এ এভাবে লক বানানো হয় — ABA সমস্যার বিরুদ্ধেও এটি বেশ শক্ত।", "Student David Capel's crisp short-circuit form from OSTEP §28.10:"),
          lang: "c",
          code: `// Conceptual LL/SC pseudocode (OSTEP §28.10):
// void lock(lock_t *lock) {
//     while (LoadLinked(&lock->flag) || !StoreConditional(&lock->flag, 1))
//         ; // retry if already 1, OR if another core wrote in between!
// }`,
          output: `Short-circuit skips SC while flag == 1, cutting bus traffic!`,
          breakdown: [
            t("`flag == 1` থাকলে `||` শর্ট-সার্কিট করে `StoreConditional` এড়িয়ে যায় — ফলে ক্যাশ-লাইন অকারণে ডার্টি হয় না!", "Short-circuiting avoids issuing failing stores on contended cache lines."),
          ],
        },
        {
          stepTitle: t("ধাপ ৪: Linux `futex` NPTL বিট-৩১ ট্রিক (OSTEP Fig 28.10)", "Step 4: Linux `futex` Fastpath (OSTEP Fig 28.10)"),
          explain: t("একটিমাত্র ৩২-বিট `int`-এ লক বিট (bit 31) ও ওয়েটার সংখ্যা (bits 0..30) রাখা হয়!", "High bit 31 = locked (negative); low bits = count of contending waiters."),
          lang: "c",
          code: `// Conceptual trace of glibc lowlevellock.h (OSTEP Fig 28.10):
// Fastpath lock: if atomic_bit_test_set(m, 31) == 0 -> DONE (0 syscalls!)
// Slowpath lock: atomic_increment(m); // register as waiter
//   loop: if bit_test_set(m, 31) == 0 -> atomic_decrement(m); return;
//         v = *m; if (v >= 0) continue; // unlocked before sleeping!
//         futex_wait(m, v); // sleep in kernel ONLY while v < 0 matches *m!
// Fastpath unlock: if atomic_add_zero(m, 0x80000000) -> DONE (no waiters!)
// Slowpath unlock: futex_wake(m); // wake 1 sleeping waiter in kernel`,
          output: `Uncontended: 1 atomic op | Contended: sleeps cleanly in kernel queue`,
          breakdown: [
            t("`0x80000000` যোগ করলে ৩২-বিট সাইন-ওভারফ্লোতে bit-31 ক্লিয়ার হয় — কোনো ওয়েটার না থাকলে ফলাফল ঠিক `0` আসে, তাই `futex_wake` syscall লাগেই না!", "Adding `0x80000000` clears bit 31; a zero sum proves zero waiters exist, skipping the wake syscall!"),
          ],
        },
      ],
      symbolWarning: {
        title: t("লক ও অ্যাটমিক চিহ্নের ফাঁদ", "Lock & Atomic Symbol Traps"),
        items: [
          { symbol: "0x80000000", context: t("Linux futex `mutex_unlock`", "Linux futex `mutex_unlock`"), meaning: t("৩২-বিট ইন্টিজারের সর্বোচ্চ (sign) বিট — যোগ করলে bit-31 উল্টে `0` হয়।", "Bit 31 mask; adding it clears the lock bit in 32-bit two's-complement math.") },
          { symbol: "expected = 0", context: t("C11 `atomic_compare_exchange`", "C11 `atomic_compare_exchange`"), meaning: t("ব্যর্থ হলে `expected` বদলে যায়; লুপের ভেতরে প্রতিবার রিসেট না করলে ইনফিনিট লুপ!", "Passed by pointer and overwritten on failure — always reset inside retry loops.") },
          { symbol: "acquire / release", context: t("C11 / Rust memory ordering", "C11 / Rust memory ordering"), meaning: t("লক নেওয়ার পরের রিড/রাইট আগে সরতে পারবে না, আর আনলকের আগেরগুলো পরে সরতে পারবে না।", "Forms a synchronizes-with barrier preventing critical-section reads/writes from escaping.") },
          { symbol: "Priority Inheritance", context: t("RT লক / `PTHREAD_PRIO_INHERIT`", "Real-time mutex fix"), meaning: t("উচ্চ প্রায়োরিটি থ্রেড অপেক্ষা করলে লক-ধরা কম প্রায়োরিটি থ্রেডটিকে সাময়িকভাবে উচ্চ প্রায়োরিটি দেওয়া।", "Temporarily boosts the low-priority holder so it exits the critical section quickly.") },
        ],
      },
      expressionInspector: [
        { expr: "atomic_fetch_add(&ticket, 1)", type: "int", value: "old ticket", explanation: t("একই সাথে নিজের সিরিয়াল নম্বর দেয় এবং কাউন্টার ১ বাড়ায়।", "Returns the unique caller ticket while advancing the dispenser atomically.") },
        { expr: "TestAndSet(&flag, 1)", type: "int", value: "0 (won) | 1 (busy)", explanation: t("পুরোনো মান `0` পেলেই লক জিতেছ।", "Winning means observing the old value `0` while atomically writing `1`.") },
        { expr: "futex_wait(addr, v)", type: "syscall", value: "sleeps if *addr == v", explanation: t("`*addr` বদলে গেলে ঘুমায় না — lost wakeup ঠেকায়।", "Atomic check-and-sleep inside the Linux kernel.") },
        { expr: "pthread_mutex_trylock(&m)", type: "int", value: "0 | EBUSY", explanation: t("ব্লক না করে সাথে সাথে জানায় লক খালি কি না।", "Non-blocking acquire attempt returning `EBUSY` if already held.") },
      ],
      traps: [
        {
          title: t("`pthread_mutex_t` ইনিশিয়ালাইজ ও রিটার্ন কোড চেক না করা", "Uninitialized Mutex & Ignored Return Codes"),
          severity: "crash",
          lang: "c",
          incorrectCode: `pthread_mutex_t lock; // stack garbage!
pthread_mutex_lock(&lock); // unchecked return code!`,
          errorOutput: `Undefined behavior / EINVAL silently ignored -> NO mutual exclusion!`,
          correctCode: `pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;
if (pthread_mutex_lock(&lock) != 0) { perror("mutex_lock"); abort(); }`,
          explanation: t("OSTEP §27.3: স্ট্যাকে রাখা অ-ইনিশিয়ালাইজড লক আবর্জনা বিট নিয়ে চলে এবং এরর চেক না করলে নীরবে রেস ঢুকে পড়ে।", "Always initialize statically (`PTHREAD_MUTEX_INITIALIZER`) or via `pthread_mutex_init()`, and check return codes."),
        },
        {
          title: t("Priority Inversion-এ স্পিনলক ব্যবহার (Mars Pathfinder স্টাইল!)", "Spinlocks Across Different Thread Priorities"),
          severity: "perf",
          lang: "c",
          incorrectCode: `/* Low-priority T1 holds spinlock -> preempted by high-priority T2 */
// T2 spins forever on uniprocessor -> T1 can NEVER run to unlock!`,
          errorOutput: `Total livelock / watchdog reset (famous 1997 Mars Pathfinder bug!)`,
          correctCode: `pthread_mutexattr_t attr;
pthread_mutexattr_init(&attr);
pthread_mutexattr_setprotocol(&attr, PTHREAD_PRIO_INHERIT);
pthread_mutex_init(&mtx, &attr);`,
          explanation: t("OSTEP `28_threads-locks.pdf` পৃ. ১৭: স্পিনলক + ভিন্ন প্রায়োরিটি = নিশ্চিত হ্যাং ঝুঁকি। ব্লকিং মিউটেক্স ও priority inheritance ব্যবহার করো।", "Priority inversion hangs real-time systems; avoid user spinlocks and enable priority inheritance where priorities differ."),
        },
        {
          title: t("কিউ-ভিত্তিক লকে `park()`-এর *পরে* `guard = 0` করা", "Releasing the `guard` Spinlock After `park()`"),
          severity: "crash",
          lang: "c",
          incorrectCode: `queue_add(m->q, gettid());
park();          // sleeps while HOLDING guard!
m->guard = 0;    // unreachable! unlock() spins forever on guard!`,
          errorOutput: `Permanent deadlock: nobody can ever acquire guard inside unlock()`,
          correctCode: `queue_add(m->q, gettid());
setpark();
m->guard = 0;    // release guard BEFORE sleeping!
park();`,
          explanation: t("OSTEP §28.14 প্রশ্ন: `guard` ধরে ঘুমিয়ে গেলে `unlock()` নিজেই `guard`-এ স্পিন করে চিরতরে আটকে যাবে!", "Holding `guard` while parked blocks every future `unlock()`, deadlocking the entire lock."),
        },
        {
          title: t("অ্যাড-হক স্পিন ফ্ল্যাগ দিয়ে সিগন্যালিং", "Ad-Hoc Spin Flag Instead of a Condition Variable"),
          severity: "perf",
          lang: "c",
          incorrectCode: `int ready = 0; // non-atomic!
while (ready == 0) ; // compiler -O2 hoists read -> INFINITE LOOP!`,
          errorOutput: `100% CPU burn + -O2 hangs forever even after worker sets ready = 1!`,
          correctCode: `/* Use pthread_cond_wait() with mutex + predicate loop (next lessons!) */`,
          explanation: t("OSTEP §27.4 cites [X+10]: অ্যাড-হক স্পিন ফ্ল্যাগের প্রায় অর্ধেক ইমপ্লিমেন্টেশনেই বাগ থাকে — সাথে CPU-ও ১০০% পোড়ায়।", "Roughly half of ad-hoc flag synchronizations in real software contained bugs [X+10]. Always prefer proper mutexes/CVs."),
        },
      ],
      advancedDive: {
        heading: t("গভীরে: `test-and-test-and-set` ও Peterson's Algorithm কেন আধুনিক CPU-তে ভাঙে?", "Deep Dive: Cache Coherency & Relaxed Memory Models"),
        intro: t("শুধু সঠিক অ্যালগরিদম জানলেই হয় না — আধুনিক মাল্টিকোর CPU ক্যাশ ও রিঅর্ডারিং খেলা বদলে দেয়!", "Correct textbook algorithms collide with MESI cache bouncing and weak CPU memory ordering."),
        blocks: [
          {
            title: t("Test-and-Test-and-Set (TTAS) কেন দ্রুত?", "Why TTAS Cuts Cache-Line Traffic"),
            body: t("সাধারণ `TestAndSet` প্রতিবার স্পিনে **write** (`xchg`) চালায়, যা প্রতিটি কোরের L1 ক্যাশ লাইনকে invalidate করে দেয়। **TTAS** আগে শুধু `load` করে অপেক্ষা করে (`while (*flag == 1);`), কেবল `0` দেখলেই `TestAndSet` চালায় — ফলে মাল্টিকোর বাস ট্র্যাফিক নাটকীয়ভাবে কমে!", "A plain `TestAndSet` loop continuously dirties and invalidates the cache line across cores. **TTAS** spins on a cheap local read and attempts the atomic write only when the lock appears free."),
          },
          {
            title: t("Peterson's Algorithm কেন আধুনিক CPU-তে অকেজো?", "Why Dekker/Peterson Break on Modern Hardware"),
            body: t("OSTEP §28.7 Aside: Peterson-এর সমাধান `flag` ও `turn`-এ সাধারণ load/store ধরে নেয় সব কোর একই ক্রমে দেখবে। কিন্তু আধুনিক x86/ARM-এর **store buffer ও relaxed memory model** রিড/রাইট রিঅর্ডার করে দেয় — ফলে memory fence/barrier ছাড়া দুটি থ্রেডই একসাথে ঢুকে পড়তে পারে!", "Dekker and Peterson assumed sequential consistency. Out-of-order store buffers on x86/ARM require explicit memory fences — making hardware atomics far cleaner and faster."),
          },
        ],
        checklist: [
          t("আমি Mutual Exclusion, Fairness ও Performance — তিন মাপকাঠিতে Spinlock ও Ticket Lock তুলনা করতে পারি।", "I can compare TestAndSet spinlocks vs Ticket Locks across exclusion, fairness, and contention."),
          t("আমি জানি কেন `guard` ছাড়ার পর এবং `park()`-এর আগে `setpark()` দরকার।", "I can explain the wakeup/waiting race fixed by `setpark()` and Linux `futex_wait(addr, v)`."),
          t("আমি C11 CAS লুপে `expected` রিসেট করা ও `acquire`/`release` অর্ডারিং মনে রাখি।", "I reset `expected` on failed CAS retries and pair acquire/release ordering."),
          t("আমি সাধারণ ইউজার-স্পেস কোডে নিজের স্পিনলকের বদলে OS `futex`-ভিত্তিক মিউটেক্স ব্যবহার করি।", "I default to futex-backed OS mutexes rather than rolling hand-spun spinlocks."),
        ],
      },
      practicePrompt: {
        title: t("অনুশীলনী: TTAS বনাম Ticket Lock কনটেনশন বেঞ্চমার্ক", "Exercise: Benchmark TAS vs Ticket Lock Under Contention"),
        prompt: t(
          "একই প্রোগ্রামে ৪টি থ্রেড দিয়ে ৫০০,০০০ বার কাউন্টার বাড়িয়ে (ক) `pthread_mutex_t`, (খ) `atomic_flag` TAS স্পিনলক, এবং (গ) `ticket_lock_t`-এর wall-clock সময় (ms) মাপো (`clock_gettime(CLOCK_MONOTONIC)`)। তারপর থ্রেড সংখ্যা `1`, `2`, `4`, `8` করে দেখো কোনটি কখন জিতে!",
          "Measure wall-clock time for 4 threads doing 500,000 locked increments using (a) `pthread_mutex_t`, (b) `atomic_flag` spinlock, and (c) `ticket_lock_t`. Sweep thread counts `1, 2, 4, 8` and observe the uncontended vs oversubscribed crossover!",
        ),
        hint: t("তোমার মেশিনের কোর সংখ্যার চেয়ে বেশি থ্রেড হলে (যেমন ৪ কোরে ৮ থ্রেড) স্পিনলক কতটা ধীর হয়ে যায় লক্ষ করো!", "Watch spinlocks collapse once thread count exceeds physical CPU cores."),
        lang: "c",
        sampleSolution: `#include <pthread.h>
#include <stdatomic.h>
#include <stdio.h>
#include <time.h>

static pthread_mutex_t mtx = PTHREAD_MUTEX_INITIALIZER;
static atomic_flag sflag = ATOMIC_FLAG_INIT;
static long count = 0;
static int use_spin = 0;

static void *run(void *arg) {
    (void)arg;
    for (int i = 0; i < 200000; i++) {
        if (use_spin) {
            while (atomic_flag_test_and_set_explicit(&sflag, memory_order_acquire)) {}
            count++;
            atomic_flag_clear_explicit(&sflag, memory_order_release);
        } else {
            pthread_mutex_lock(&mtx);
            count++;
            pthread_mutex_unlock(&mtx);
        }
    }
    return NULL;
}

static double ms_now(void) {
    struct timespec ts;
    clock_gettime(CLOCK_MONOTONIC, &ts);
    return ts.tv_sec * 1e3 + ts.tv_nsec / 1e6;
}

int main(void) {
    for (use_spin = 0; use_spin <= 1; use_spin++) {
        count = 0;
        pthread_t th[4];
        double t0 = ms_now();
        for (int i = 0; i < 4; i++) pthread_create(&th[i], NULL, run, NULL);
        for (int i = 0; i < 4; i++) pthread_join(th[i], NULL);
        printf("%s: %.2f ms (count=%ld)\\n", use_spin ? "TAS spin" : "futex mtx", ms_now() - t0, count);
    }
    return 0;
}`,
      },
      extraQuiz: [
        {
          id: "os-t3-l1-q5",
          question: t(
            "একটি সিঙ্গেল-কোর মেশিনে লক-ধরা থ্রেড A ক্রিটিকাল সেকশনের মাঝখানে প্রিয়েম্পট হলে বাকি ৯৯টি থ্রেড `TestAndSet` স্পিনলক ব্যবহার করলে কী হয়?",
            "On a uniprocessor, if lock-holder A is preempted and 99 other threads contend on a `TestAndSet` spinlock, what happens?",
          ),
          options: [
            t("লক সাথে সাথে আনলক হয়ে যায়", "The lock unlocks automatically"),
            t("`TestAndSet` `SIGSEGV` ছোড়ে", "`TestAndSet` triggers `SIGSEGV`"),
            t("৯৯টি থ্রেডই পুরো টাইম-স্লাইস জুড়ে স্পিন করে CPU নষ্ট করবে যতক্ষণ না A আবার চলার সুযোগ পায়!", "All 99 threads burn their full time slices spinning uselessly before A runs again"),
            t("কোনো পারফরম্যান্স সমস্যা হয় না", "No measurable overhead"),
          ],
          correctIndex: 2,
          explanation: t("OSTEP §28.8 & §28.12: `N-1` টাইম-স্লাইস পুরোপুরি নষ্ট হয়। এজন্যই OS-ভিত্তিক sleep queue (`futex`) অপরিহার্য।", "Spinning on a single CPU wastes `N-1` full time slices doing zero useful work."),
        },
        {
          id: "os-t3-l1-q6",
          question: t(
            "Linux `futex` Two-Phase লকে কনটেনশন *না* থাকলে (`atomic_bit_test_set(mutex, 31) == 0`) কয়টি সিস্টেম কল হয়?",
            "In glibc's Linux `futex` lock (OSTEP Fig 28.10), how many syscalls execute in the **uncontended** fast path?",
          ),
          options: [
            t("২টি (lock ও unlock-এ ১টি করে)", "Two (one on lock, one on unlock)"),
            t("**০টি** — পুরোটাই ইউজার-স্পেসে অ্যাটমিক নির্দেশে শেষ হয়!", "**Zero** — both lock and unlock finish purely in user space"),
            t("৪টি", "Four"),
            t("প্রতিটি ওয়েটারের জন্য ১টি", "One per waiter"),
          ],
          correctIndex: 1,
          explanation: t("এটাই `futex`-এর আসল সৌন্দর্য: সাধারণ (uncontended) ক্ষেত্রে কোনো কার্নেল ট্র্যাপের ওভারহেডই নেই!", "Zero syscalls on the uncontended fast path is why Linux `pthread_mutex_t` is blisteringly fast."),
        },
      ],
      nextBridge: {
        text: t(
          "লক কীভাবে বানানো হয় তা শিখলে। কিন্তু শুধু একটা বড় লক দিলেই কি কাউন্টার, লিস্ট, কিউ বা হ্যাশ টেবিল মাল্টিকোরে দ্রুত হয়? চলো দেখি **Concurrent Data Structures** ও Approximate Counter-এর জাদু!",
          "Now that you can build a lock, watch what happens when you slap one giant lock onto counters, lists, queues, and hash tables — next up: **Scalable Concurrent Data Structures**!",
        ),
        nextSlug: "ostep-concurrent-data-structures",
        nextTitle: t("Concurrent Data Structures (Sloppy Counter, Queue, Hash)", "Concurrent Data Structures"),
      },
    },
  },

  // =========================================================================
  // LESSON 302: ostep-concurrent-data-structures
  // =========================================================================
  {
    slug: "ostep-concurrent-data-structures",
    stageId: 2,
    order: 302,
    osCurriculumTier: 3,
    codeMode: "tri-lang",
    title: t(
      "Concurrent Data Structures: Sloppy Counter, Linked List, Two-Lock Queue ও Hash Table",
      "Concurrent Data Structures: Approximate Counters, Lists, MS Two-Lock Queue & Hash Tables",
    ),
    shortTitle: t("Concurrent Data Structures", "Concurrent Data Structures"),
    summary: t(
      "একটি বড় লক দিলে ৪ কোরে কাউন্টার ০.০৩ সেকেন্ড থেকে লাফ দিয়ে ৫ সেকেন্ডে নেমে যায় কেন! **Approximate (Sloppy) Counter** (threshold `S`), নিরাপদ কন্ট্রোল ফ্লো ও hand-over-hand লিস্টের বাস্তবতা, Michael-Scott **Two-Lock Queue** (`dummy` নোড ট্রিক), এবং **Concurrent Hash Table** — সাথে Knuth's Law ও Linux BKL ইতিহাস।",
      "Why slapping one big lock onto a counter slows 4 cores from 0.03 s to 5+ s! Building scalable **Approximate (Sloppy) Counters** with threshold `S`, safer concurrent linked lists (and why lock coupling often loses!), the **Michael-Scott Two-Lock Queue**, and bucket-locked **Concurrent Hash Tables** — plus Knuth's Law.",
    ),
    readMinutes: 22,
    difficulty: "Intermediate",
    prerequisites: ["ostep-lock-internals-cas-futex"],
    whyItMatters: t(
      "একটি ডাটা স্ট্রাকচারে 'thread-safe' ট্যাগ লাগানো মানেই সেটি দ্রুত নয়! ভুল লক গ্র্যানুলারিটি ৮-কোর সার্ভারকে ১-কোরের চেয়েও ১০০ গুণ ধীর করে দিতে পারে — Linux কার্নেল নিজেও Big Kernel Lock (BKL) সরিয়ে per-CPU কাউন্টার ও fine-grained লকে যেতে বাধ্য হয়েছিল।",
      "Thread-safe does NOT mean scalable! Coarse locking can make an 8-core server 100× slower than a single core — which forced Linux itself to dismantle its Big Kernel Lock (BKL) and adopt per-CPU sloppy counters.",
    ),
    mentalModel: {
      heading: t(
        "প্রথমে সহজ ও সঠিক (এক লক); মেপে ধীর প্রমাণিত হলে তবেই ভাগ করো (Sharding)",
        "Start Simple & Correct; Shard Only Where Measurements Prove Contention",
      ),
      paragraphs: [
        t(
          "**Knuth's Law:** প্রথম দিনেই ১০০টা লক বসিয়ে কমপ্লেক্স কোড লিখো না! প্রথমে একটি বড় লক (coarse-grained) দিয়ে সঠিকতা নিশ্চিত করো। তারপর মেজার করে দেখো কনটেনশন কোথায়। OSTEP Fig 29.5-এ দেখা গেছে, ১টি থ্রেড ১০ লক্ষ বার লক-কাউন্টার বাড়াতে নেয় **~0.03s**, কিন্তু ৪টি থ্রেড একসাথে ১০ লক্ষ করে বাড়াতে নেয় **৫+ সেকেন্ড** — প্যারালালিজম উল্টো **১০০× ধীর** হয়ে গেল!",
          "**Start With One Lock (Knuth's Law):** Make it correct first, then measure. In OSTEP Fig 29.5, a single-lock counter finishes 1 M updates in **~0.03 s** on 1 thread, yet explodes past **5 seconds** with multiple threads fighting over one cache line!",
        ),
        t(
          "**Approximate (Sloppy) Counter:** ৪টি কোরের জন্য ৪টি লোকাল কাউন্টার (`local[0..3]` + `llock[0..3]`) আর একটি গ্লোবাল কাউন্টার (`global` + `glock`) রাখো! প্রতিটি থ্রেড নিজের লোকাল কাউন্টার বাড়ায় (কোনো কনটেনশন নেই!)। কেবল লোকাল মান থ্রেশহোল্ড **`S`** (যেমন `1024`) ছুঁলেই গ্লোবাল লক ধরে একবারে পুরোটা গ্লোবালে জমা করে লোকালকে `0` করে দেয়। `S` যত বড়, স্পিড তত নিখুঁত — তবে `get()`-এর মান আসল মানের চেয়ে সর্বোচ্চ `NUMCPUS × S` পিছিয়ে থাকতে পারে!",
          "**Approximate (Sloppy) Counters:** Give each core a local counter + lock and flush to a global counter whenever the local total hits threshold **`S`**. Big `S` yields near-perfect scaling (`~0.03 s` across 4 cores!), trading strict exactness (staleness bounded by `NUMCPUS × S`) for blazing speed.",
        ),
        t(
          "**Linked List ও Hand-over-Hand ফাঁদ:** লিস্টের `insert()`-এ `malloc()` লকের **বাইরে** রাখো এবং `lookup()`-এ একটিই return path রাখো — কারণ Linux কার্নেল বাগের প্রায় **৪০%** লুকিয়ে থাকে বিরল এরর-পাথে আনলক ভুলে যাওয়ার কারণে [S+11]! প্রতি নোডে লক নেওয়া (**hand-over-hand / lock coupling**) শুনতে দারুণ হলেও প্রতি ধাপে lock/unlock ওভারহেডের কারণে বাস্তবে প্রায়ই এক-লক লিস্টের চেয়েও ধীর!",
          "**Concurrent Linked Lists:** Keep thread-safe `malloc()` *outside* the lock and use a single exit path so error paths never leak a lock (nearly 40% of kernel bugs live on rare error paths [S+11]!). Per-node **hand-over-hand locking** sounds clever yet rarely beats one lock because acquiring a lock per hop dominates traversal time.",
        ),
        t(
          "**Michael-Scott Queue ও Hash Table:** কিউ-এর `head` ও `tail` আলাদা লকে রাখতে মাঝখানে একটি **dummy node** বসাও — ফলে enqueue (`tail_lock`) ও dequeue (`head_lock`) সমান্তরালে চলে! আর **Concurrent Hash Table**-এ প্রতি বাকেটে একটি করে লক দিলে (`BUCKETS = 101`) ভিন্ন ভিন্ন বাকেটে পড়া ও লেখা একদম বাধাহীনভাবে **ম্যাগনিফিসেন্টলি স্কেল** করে (OSTEP Fig 29.11)!",
          "**Two-Lock Queue & Hash Tables:** Michael and Scott's dummy sentinel node decouples `head_lock` (dequeue) from `tail_lock` (enqueue). Even better, putting one lock per hash bucket (`BUCKETS = 101`) lets inserts and lookups scale nearly linearly across cores!",
        ),
      ],
      analogy: t(
        "একটা সুপারমার্কেটে যদি ১০ জন ক্যাশিয়ারই একটাই ক্যাশ-বাক্সে (`glock`) খুচরো জমা করতে লাইন ধরে, বাজার থেমে যাবে! তার বদলে প্রতিটি ক্যাশিয়ারের কাছে নিজের ড্রয়ার (`local[cpu]`) থাকে; কেবল `S = 1024` টাকা জমলেই সে একবার মেইন ভল্টে (`global`) জমা দিয়ে আসে!",
        "If 10 cashiers queue behind one vault door after every $1 sale, checkout freezes. Give each cashier a local drawer (`local[cpu]`), and batch-deposit to the main vault (`global`) only when the drawer hits threshold `S`!",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "৪টি CPU-ওয়ালা সিস্টেমে Approximate Counter-এর `threshold S = 100`। কোনো মুহূর্তে `get()` ডাকলে `global` এর মান আসল মোট ইনক্রিমেন্টের চেয়ে **সর্বোচ্চ** কত কম দেখাতে পারে (প্রতিটি লুপ `+1` ধরে)?",
        "On a 4-CPU system running an Approximate Counter with threshold `S = 100` (each update adds `1`), what is the maximum lag between `get()` (`global`) and the true total?",
      ),
      answer: t(
        "প্রায় `4 × 99 = 396` (সাধারণ সূত্র: `NUMCPUS × S` এর কম, অর্থাৎ প্রতিটি লোকাল কাউন্টারে ফ্লাশ হওয়ার আগমুহূর্তে `99` পর্যন্ত জমে থাকতে পারে)! ঠিক মান দরকার হলে নির্ধারিত অর্ডারে ৪টি লোকাল লক ও গ্লোবাল লক ধরে যোগ করতে হবে (কিন্তু তাতে স্কেলেবিলিটি হারায়)।",
        "Up to `4 × 99 = 396` (bounded by `NUMCPUS × S`), because each CPU can buffer up to `S - 1` increments locally before flushing to `global`.",
      ),
    },
    visualizerId: "race-condition",
    visualizerIntro: t(
      "একটি শেয়ার্ড লকে সব থ্রেড আটকে পড়া বনাম লক-ফাঁকা আলাদা বাকেটে কাজ করা — কনটেনশনের মূল কারণটা নিচের রেস সিমুলেটরের সাথে মিলিয়ে দেখো।",
      "Connect how shared state forces serialization on a single lock, motivating sharded local counters and per-bucket hash locks.",
    ),
    codeExample: {
      title: t(
        "Scalable Approximate (Sloppy) Counter: ৪ থ্রেডে `S=1` বনাম `S=1024`",
        "Scalable Approximate Counter: Comparing `S=1` vs `S=1024` Across 4 Threads",
      ),
      description: t(
        "OSTEP Fig 29.4-এর আসল Sloppy Counter প্যাটার্নটি C17, Rust ও C#-এ চালিয়ে দেখো কীভাবে `S` বাড়ালে একক-লক বটলনেক উবে যায়!",
        "Run OSTEP Fig 29.4's Approximate Counter in C17, Rust, and C# to watch throughput surge when moving from `S=1` (precise) to `S=1024` (batched).",
      ),
      c: {
        code: `#include <pthread.h>
#include <stdio.h>
#include <time.h>

#define NUMCPUS 4
#define ITERS 500000

typedef struct {
    long global;
    pthread_mutex_t glock;
    long local[NUMCPUS];
    pthread_mutex_t llock[NUMCPUS];
    int threshold;
} approx_counter_t;

static void ac_init(approx_counter_t *c, int S) {
    c->global = 0;
    c->threshold = S;
    pthread_mutex_init(&c->glock, NULL);
    for (int i = 0; i < NUMCPUS; i++) {
        c->local[i] = 0;
        pthread_mutex_init(&c->llock[i], NULL);
    }
}

static void ac_update(approx_counter_t *c, int tid, int amt) {
    int cpu = tid % NUMCPUS;
    pthread_mutex_lock(&c->llock[cpu]);
    c->local[cpu] += amt;
    if (c->local[cpu] >= c->threshold) {
        pthread_mutex_lock(&c->glock);
        c->global += c->local[cpu];
        pthread_mutex_unlock(&c->glock);
        c->local[cpu] = 0;
    }
    pthread_mutex_unlock(&c->llock[cpu]);
}

static long ac_exact_flush(approx_counter_t *c) {
    pthread_mutex_lock(&c->glock);
    for (int i = 0; i < NUMCPUS; i++) {
        pthread_mutex_lock(&c->llock[i]); // wait: see ordering trap below!
        c->global += c->local[i];
        c->local[i] = 0;
        pthread_mutex_unlock(&c->llock[i]);
    }
    long v = c->global;
    pthread_mutex_unlock(&c->glock);
    return v;
}

typedef struct { approx_counter_t *c; int tid; } arg_t;
static void *worker(void *arg) {
    arg_t *a = arg;
    for (int i = 0; i < ITERS; i++) ac_update(a->c, a->tid, 1);
    return NULL;
}

static double now_ms(void) {
    struct timespec ts;
    clock_gettime(CLOCK_MONOTONIC, &ts);
    return ts.tv_sec * 1e3 + ts.tv_nsec / 1e6;
}

int main(void) {
    int thresholds[] = { 1, 1024 };
    for (int k = 0; k < 2; k++) {
        approx_counter_t c;
        ac_init(&c, thresholds[k]);
        pthread_t th[NUMCPUS];
        arg_t args[NUMCPUS];
        double t0 = now_ms();
        for (int i = 0; i < NUMCPUS; i++) {
            args[i] = (arg_t){ &c, i };
            pthread_create(&th[i], NULL, worker, &args[i]);
        }
        for (int i = 0; i < NUMCPUS; i++) pthread_join(th[i], NULL);
        // Safe to read/flush after all workers joined
        printf("S=%4d -> time=%6.2f ms, approx_global=%ld, exact=%ld\\n",
               thresholds[k], now_ms() - t0, c.global, ac_exact_flush(&c));
    }
    return 0;
}`,
        note: t(
          "দারুণ একটি ডিটেইল লক্ষ করো: `ac_update()`-এ আগে `llock[cpu]` তারপর `glock` নেওয়া হয় — তাই লাইভ অবস্থায় `ac_exact_flush()` ডাকতে হলে কখনো `glock` আগে নিও না (DEADLOCK হবে!)! বরং আগে সব `llock[0..N-1]` তারপর `glock` নিতে হয়। এখানে `pthread_join()`-এর পরে ডাকা হয়েছে বলে নিরাপদ।",
          "Sharp lock-ordering catch: `ac_update()` acquires `llock → glock`, so a *concurrent* flush must also acquire `llock[0..N-1] → glock` (never `glock → llock`) to prevent deadlock! Here it runs safely after all workers have joined.",
        ),
        runCmd: "gcc -O2 -Wall -Wextra -std=c17 -pthread approx_counter.c -o approx_counter && ./approx_counter",
      },
      rust: {
        code: `use std::sync::{Arc, Mutex};
use std::thread;
use std::time::Instant;

const SHARDS: usize = 4;
const ITERS: i64 = 500_000;

struct ApproxCounter {
    threshold: i64,
    global: Mutex<i64>,
    local: Vec<Mutex<i64>>,
}

impl ApproxCounter {
    fn new(threshold: i64) -> Self {
        Self {
            threshold,
            global: Mutex::new(0),
            local: (0..SHARDS).map(|_| Mutex::new(0)).collect(),
        }
    }
    fn update(&self, tid: usize, amt: i64) {
        let mut loc = self.local[tid % SHARDS].lock().unwrap();
        *loc += amt;
        if *loc >= self.threshold {
            *self.global.lock().unwrap() += *loc;
            *loc = 0;
        }
    }
    fn approx_get(&self) -> i64 { *self.global.lock().unwrap() }
    fn exact_flush(&self) -> i64 {
        // Same lock order as update(): ALL local locks first, THEN global!
        let mut locals: Vec<_> = self.local.iter().map(|m| m.lock().unwrap()).collect();
        let mut g = self.global.lock().unwrap();
        for l in &mut locals { *g += **l; **l = 0; }
        *g
    }
}

fn main() {
    for &s in &[1, 1024] {
        let c = Arc::new(ApproxCounter::new(s));
        let start = Instant::now();
        let hs: Vec<_> = (0..SHARDS).map(|tid| {
            let cc = Arc::clone(&c);
            thread::spawn(move || { for _ in 0..ITERS { cc.update(tid, 1); } })
        }).collect();
        for h in hs { h.join().unwrap(); }
        println!("S={s:4} -> {:6.2} ms, approx={}, exact={}",
                 start.elapsed().as_secs_f64() * 1e3, c.approx_get(), c.exact_flush());
    }
}`,
        note: t(
          "Rust সংস্করণটিতে `exact_flush()` ঠিক একই অর্ডারে (`local[0..3]` → `global`) লক নেয়, তাই লাইভ অবস্থায় ডাকলেও কখনো ডেডলক হবে না! আর `MutexGuard` স্কোপ শেষে স্বয়ংক্রিয়ভাবে আনলক হয় — এরর-পাথে লক লিক অসম্ভব।",
          "Rust acquires `local[0..3]` *then* `global` — matching `update()` for deadlock-free live reads — and RAII `MutexGuard` guarantees zero leaked locks on error paths.",
        ),
        runCmd: "rustc -O approx_counter.rs -o approx_counter_rs && ./approx_counter_rs",
      },
      csharp: {
        code: `using System;
using System.Diagnostics;
using System.Threading.Tasks;

const int Shards = 4;
const int Iters = 500_000;

foreach (int threshold in new[] { 1, 1024 }) {
    long globalCount = 0;
    object glock = new();
    long[] local = new long[Shards];
    object[] llocks = new object[Shards];
    for (int i = 0; i < Shards; i++) llocks[i] = new object();

    var sw = Stopwatch.StartNew();
    var tasks = new Task[Shards];
    for (int t = 0; t < Shards; t++) {
        int tid = t;
        tasks[t] = Task.Run(() => {
            for (int i = 0; i < Iters; i++) {
                lock (llocks[tid]) {
                    local[tid]++;
                    if (local[tid] >= threshold) {
                        lock (glock) { globalCount += local[tid]; }
                        local[tid] = 0;
                    }
                }
            }
        });
    }
    await Task.WhenAll(tasks);
    long exact = globalCount;
    foreach (long v in local) exact += v;
    Console.WriteLine($"S={threshold,4} -> {sw.Elapsed.TotalMilliseconds,6:F2} ms, approx={globalCount}, exact={exact}");
}`,
        note: t(
          "বাস্তব .NET অ্যাপে `lock` কনটেনশন এড়াতে `Interlocked` বা per-thread `[ThreadStatic]`/`ThreadLocal<long>` এবং ডিকশনারির জন্য **`ConcurrentDictionary<K, V>`** (যা ভেতরে per-bucket stripe lock ব্যবহার করে!) সরাসরি হাতে আছে।",
          "In real .NET code, prefer `ThreadLocal<long>` / `Interlocked` and `ConcurrentDictionary<K, V>` (which uses striped per-bucket locking just like OSTEP §29.4!).",
        ),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: t("Approximate Counter = থ্রুপুট বনাম নির্ভুলতা", "Approximate Counters Trade Precision for Scaling"),
        detail: t(
          "`S` ছোট হলে নির্ভুল কিন্তু ধীর; `S` বড় হলে প্রায় লিনিয়ার স্কেলিং, তবে `global` সর্বোচ্চ `NUMCPUS × S` পিছিয়ে থাকে।",
          "Low `S` maximizes freshness; high `S` achieves near-perfect multicore scaling with bounded lag `≤ NUMCPUS × S`.",
        ),
      },
      {
        title: t("বিরল এরর-পাথে আনলক ভুল = ৪০% বাগ", "Rare Error Paths Hide ~40% of Lock Bugs"),
        detail: t(
          "`malloc()` লকের বাইরে করো এবং লক-মুক্ত করার জন্য একটিই single exit path রাখো (OSTEP Fig 29.8)।",
          "Allocate before locking and converge on a single unlock exit path to eliminate forgotten unlocks on error branches.",
        ),
      },
      {
        title: t("Dummy Node ছাড়া Two-Lock Queue ভাঙে", "Why Michael-Scott Needs a Dummy Node"),
        detail: t(
          "খালি বা ১-এলিমেন্ট কিউতে `head` ও `tail` একই নোড ছুঁতে চায়; dummy node দুটোকে আলাদা রেখে enqueue ও dequeue সমান্তরালে চালায়!",
          "The permanent dummy sentinel decouples `head_lock` from `tail_lock` even across empty/single-item transitions.",
        ),
      },
      {
        title: t("বেশি লক মানেই বেশি স্পিড নয়", "More Concurrency Isn't Always Faster"),
        detail: t(
          "Hand-over-hand linked list প্রচুর lock/unlock খরচ বাড়ায়। Concurrent Hash Table-এ per-bucket লক সত্যিকারের জাদু দেখায়।",
          "Fine-grained locking pays off when lock overhead is amortized (hash buckets), NOT when every step grabs a lock (list coupling).",
        ),
      },
    ],
    tradeoffs: [
      {
        label: t("Scalable Counter", "Scalable Counter"),
        c: t("Sloppy counter + `local[NUMCPUS]` (cache-line pad করো!)", "Sloppy counter + cache-line padding"),
        rust: t("`Vec<Mutex<i64>>` বা `thread_local!`", "`Vec<Mutex<i64>>` or `thread_local!`"),
        csharp: t("`ThreadLocal<long>` বা `Interlocked`", "`ThreadLocal<long>` or `Interlocked`"),
      },
      {
        label: t("Concurrent Map", "Concurrent Map"),
        c: t("Bucket array + প্রতি বাকেটে `pthread_mutex_t`", "Bucket array with per-bucket mutex"),
        rust: t("`DashMap` (sharded `RwLock` buckets)", "`DashMap` (sharded `RwLock` buckets)"),
        csharp: t("`ConcurrentDictionary<K, V>` (lock striping)", "`ConcurrentDictionary<K, V>` (lock striping)"),
      },
      {
        label: t("Unlock Safety", "Unlock Safety"),
        c: t("ম্যানুয়াল (single exit path / `goto out;`)", "Manual (single exit path / `goto out;`)"),
        rust: t("স্বয়ংক্রিয় RAII `MutexGuard` Drop", "Automatic RAII `MutexGuard` drop"),
        csharp: t("স্বয়ংক্রিয় `lock (...) { }` (`try/finally`)", "Automatic `lock` (`try/finally`)"),
      },
    ],
    quiz: [
      {
        id: "os-t3-l2-q1",
        question: t(
          "একটি এক-লক কাউন্টার ১টি থ্রেডে ০.০৩ সেকেন্ডে ১০ লক্ষ আপডেট করে, কিন্তু ৪টি থ্রেড মিলে ৪×১০ লক্ষ আপডেট করতে ৫+ সেকেন্ড নেয় কেন (OSTEP Fig 29.5)?",
          "Why does a single-lock counter finish 1 M updates in ~0.03 s on 1 thread, yet take 5+ s with 4 threads (OSTEP Fig 29.5)?",
        ),
        options: [
          t("প্রতিটি ইনক্রিমেন্টে ৪টি কোর একই লক ও কাউন্টার ক্যাশ-লাইনের জন্য তীব্র কনটেনশন ও ক্যাশ-বাউন্সিংয়ে আটকে যায়", "All 4 cores fight continuously for the same mutex and bounce its cache line across CPUs"),
          t("C কম্পাইলার মাল্টিথ্রেডিংয়ে `O0` চালু করে দেয়", "Compilers disable optimizations under pthreads"),
          t("RAM শেষ হয়ে ডিস্কে সোয়াপ হয়", "RAM overflows to swap"),
          t("`pthread_join` প্রতি সেকেন্ডে একবার চলে", "`pthread_join` polls once per second"),
        ],
        correctIndex: 0,
        explanation: t("একটি শেয়ার্ড লক ও মেমোরি লোকেশনে কনটেনশন মাল্টিকোর CPU ক্যাশ কোহেরেন্সকে ধ্বংস করে — এজন্যই Approximate Counter দরকার।", "Heavy lock contention and cache-line ping-ponging make coarse locking scale negatively."),
      },
      {
        id: "os-t3-l2-q2",
        question: t(
          "OSTEP Fig 29.8-এ Concurrent Linked List-এর `List_Insert`-এ `malloc()` লকের বাইরে সরিয়ে আনার প্রধান দুটি কারণ কী?",
          "Why does OSTEP Fig 29.8 move `malloc()` outside `pthread_mutex_lock(&L->lock)` in `List_Insert`?",
        ),
        options: [
          t("যাতে `malloc` দ্রুত কাজ না করে", "To slow down allocation"),
          t("যাতে নোড কখনো ফ্রি না হয়", "To prevent freeing nodes"),
          t("`malloc` লকের ভেতরে কল করা C স্ট্যান্ডার্ডে নিষিদ্ধ", "ISO C forbids calling `malloc` while holding a mutex"),
          t("(১) থ্রেড-সেফ `malloc` লকের বাইরে সমান্তরালে চলে ও ক্রিটিকাল সেকশন ছোট হয়; (২) `malloc == NULL` এরর পাথে আনলক ভুলে যাওয়ার ঝুঁকি শূন্য হয়!", "(1) Thread-safe `malloc` runs outside the critical section, and (2) `NULL` failure returns cleanly without risking a forgotten unlock"),
        ],
        correctIndex: 3,
        explanation: t("OSTEP §29.2: লিনাক্স কার্নেল বাগের প্রায় ৪০% বিরল এরর-পাথে লুকানো থাকে [S+11]; লকের বাইরে অ্যালোকেট করলে সেই পাথে কোনো লকই ধরা থাকে না!", "Allocating before locking shrinks critical sections and removes error-path unlock bugs entirely."),
      },
      {
        id: "os-t3-l2-q3",
        question: t(
          "Hand-over-hand (lock coupling) linked list তাত্ত্বিকভাবে বেশি প্যারালালিজম দিলেও বাস্তবে প্রায়ই এক-লক লিস্টের চেয়ে ধীর হয় কেন?",
          "Why does hand-over-hand locking on a linked list rarely beat a simple single-lock list in practice (OSTEP §29.2)?",
        ),
        options: [
          t("এটি শুধু ১টি থ্রেডেই চলে", "It works only on one thread"),
          t("এটি হ্যাশ ফাংশন ব্যবহার করে", "It requires hashing"),
          t("ট্রাভার্সালের প্রতিটি নোডে `lock()` ও `unlock()` করার সম্মিলিত ওভারহেড প্যারালালিজমের লাভকে ছাড়িয়ে যায়", "Acquiring and releasing a mutex at every single node adds massive overhead exceeding the concurrency gain"),
          t("`curr->next` পড়া যায় না", "It cannot traverse pointers"),
        ],
        correctIndex: 2,
        explanation: t("OSTEP Tip: 'More concurrency isn't necessarily faster' — সবসময়েই উভয় বিকল্প মেপে দেখো!", "Fine-grained per-node locking adds huge lock-acquisition overhead per hop; always benchmark."),
      },
      {
        id: "os-t3-l2-q4",
        question: t(
          "Michael-Scott Two-Lock Queue (OSTEP Fig 29.9) শুরুতে একটি খালি **dummy node** তৈরি করে কেন?",
          "What problem does the initial **dummy node** solve in the Michael-Scott Two-Lock Queue (OSTEP Fig 29.9)?",
        ),
        options: [
          t("মেমোরি অ্যালাইনমেন্ট ঠিক রাখতে", "Aligns structs to 4 KiB"),
          t("এটি `head` (dequeue) ও `tail` (enqueue) অপারেশনকে আলাদা রাখে যাতে একই সাথে দুজন আলাদা লকে (`head_lock` ও `tail_lock`) কাজ করতে পারে", "It separates `head` (dequeue) and `tail` (enqueue) operations so they rarely touch the same node and can use independent locks"),
          t("কিউকে সর্টেড রাখতে", "Keeps elements sorted"),
          t("যাতে `free()` না লাগে", "Avoids calling `free()`"),
        ],
        correctIndex: 1,
        explanation: t("dummy node না থাকলে খালি/১-এলিমেন্ট কিউতে `head` ও `tail` দুটোই একই পয়েন্টার বদলাত, ফলে দুটি আলাদা লক কাজই করত না।", "Without the dummy node, empty and 1-element edge cases would force `head` and `tail` locks to collide."),
      },
    ],
    furtherReading: [
      {
        title: "Operating Systems: Three Easy Pieces (OSTEP)",
        author: "Remzi H. Arpaci-Dusseau & Andrea C. Arpaci-Dusseau",
        section: t(
          "Ch 29: Lock-based Concurrent Data Structures — §29.1–29.5 ও Homework (বই পৃ. ৩৫৫–৩৭০; PDF `29_threads-locks-usage.pdf` পৃ. ১–১৬)",
          "Ch 29: Lock-based Concurrent Data Structures — §29.1–29.5 & Homework (book pp. 355–370; PDF `29_threads-locks-usage.pdf` pp. 1–16)",
        ),
        isFree: true,
        url: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
      },
      {
        title: "An Analysis of Linux Scalability to Many Cores",
        author: "Boyd-Wickizer et al. (MIT PDOS)",
        section: t("OSDI '10 — OSTEP `29_threads-locks-usage.pdf` পৃ. ৩, ১৫ [B+10] (স্লপি কাউন্টার ও Linux স্কেলেবিলিটি)", "OSDI '10 — cited as [B+10] in OSTEP `29_threads-locks-usage.pdf` pp. 3, 15"),
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে: ৫টি স্কেলেবল লকিং শব্দ", "Before You Start: 5 Scaling Terms"),
        intro: t("কনকারেন্ট ডাটা স্ট্রাকচার ডিজাইন করতে এই শব্দগুলো সবসময় লাগে।", "These five ideas guide every scalable lock-based structure."),
        terms: [
          { term: "Perfect Scaling", meaning: t("৪টি কোরে ৪ গুণ বেশি কাজ করতেও সময় প্রায় ১ কোরের সমান থাকা।", "Doing N× work on N cores in roughly the same wall-clock time as 1 core.") },
          { term: "False Sharing", meaning: t("দুটি আলাদা `local[0]` ও `local[1]` একই ৬৪-বাইট ক্যাশ লাইনে পড়লে অকারণে ক্যাশ-বাউন্স হওয়া!", "Two independent variables sharing one 64-byte CPU cache line bounce unnecessarily.") },
          { term: "Lock Coupling", meaning: t("পরের নোডের লক ধরে তারপর আগের নোডের লক ছাড়া (hand-over-hand)।", "Grabbing the next node's lock before releasing the current node's lock.") },
          { term: "Lock Striping", meaning: t("হ্যাশ টেবিলের প্রতিটি বাকেট বা গ্রুপে আলাদা লক রাখা।", "Partitioning a data structure into buckets/stripes each guarded by its own lock.") },
          { term: "BKL (Big Kernel Lock)", meaning: t("পুরোনো Linux-এর একক কার্নেল লক যা পরে মাল্টিকোরের জন্য শত শত ছোট লকে ভাঙা হয়।", "Early Linux's single global kernel lock, later replaced by fine-grained locking.") },
        ],
      },
      naiveExample: {
        heading: t("নাইভ কোড: ৪টি থ্রেড, ১টি `glock` এবং এরর পাথে লক লিক!", "Naive Code: Single Coarse Lock + Forgotten Unlock on Error Path"),
        intro: t("এই কোডটিতে দুটি সমস্যা — `malloc` ব্যর্থ হলে আনলক বাদ পড়ে চিরতরে ডেডলক, আর সব থ্রেড একই লকে অপেক্ষা করে।", "Classic OSTEP Fig 29.7 trap: forgetting to unlock on a rare error branch causes permanent deadlock."),
        lang: "c",
        code: `int bad_insert(list_t *L, int key) {
    pthread_mutex_lock(&L->lock);
    node_t *n = malloc(sizeof *n);
    if (!n) return -1; // BUG: returns while HOLDING L->lock!
    n->key = key;
    n->next = L->head;
    L->head = n;
    pthread_mutex_unlock(&L->lock);
    return 0;
}`,
        output: `After one OOM failure -> EVERY future insert/lookup hangs forever!`,
        whyItFailed: [
          t("বিরল `if (!n)` পাথে `pthread_mutex_unlock` না থাকায় পুরো লিস্ট চিরতরে লক হয়ে যায়।", "The early `return -1` leaks `L->lock`, freezing every thread that touches `L`."),
          t("`malloc()`-কে লকের বাইরে সরালেই এই এরর পাথ পুরোপুরি লক-মুক্ত হয়।", "Moving `malloc()` before locking removes the error path from the critical section."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: Concurrent Hash Table (OSTEP Fig 29.10)", "Step 1: Per-Bucket Concurrent Hash Table"),
          explain: t("একটি লিস্টে সব রাখার বদলে `101`টি আলাদা লিস্ট ও লক — ভিন্ন বাকেটে শূন্য কনটেনশন!", "Reuse the safe list across `101` buckets so operations on different keys run fully in parallel."),
          lang: "c",
          code: `#define BUCKETS 101
typedef struct { list_t lists[BUCKETS]; } hash_t;

int Hash_Insert(hash_t *H, int key) {
    return List_Insert(&H->lists[(unsigned)key % BUCKETS], key);
}
int Hash_Lookup(hash_t *H, int key) {
    return List_Lookup(&H->lists[(unsigned)key % BUCKETS], key);
}`,
          output: `4 threads × 50,000 inserts: Hash Table scales smoothly; 1-lock list explodes!`,
          breakdown: [
            t("লক্ষ করো: ঋণাত্মক `key`-এর ক্ষেত্রে নিরাপদ থাকতে `(unsigned)key % BUCKETS` ভালো (নইলে C-তে নেগেটিভ ইনডেক্স হতে পারে!)।", "Casting to `unsigned` prevents negative bucket indices when negative keys arrive!"),
            t("রিসাইজিং (rehashing) যোগ করতে হলে রিডার-রাইটার লক বা global bucket lock অর্ডারিং দরকার হয়।", "Dynamic table resizing is much trickier and needs lock ordering across old and new buckets."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: Michael-Scott Queue `Enqueue`/`Dequeue`", "Step 2: Dummy-Node Two-Lock Queue"),
          explain: t("Enqueue শুধু `tail_lock` নেয়, Dequeue শুধু `head_lock` — একই সাথে দুই মাথায় কাজ!", "Enqueue locks `tail_lock`; dequeue locks `head_lock`."),
          lang: "c",
          code: `void Queue_Enqueue(queue_t *q, int val) {
    node_t *tmp = malloc(sizeof *tmp);
    tmp->value = val; tmp->next = NULL;
    pthread_mutex_lock(&q->tail_lock);
    q->tail->next = tmp;
    q->tail = tmp;
    pthread_mutex_unlock(&q->tail_lock);
}
int Queue_Dequeue(queue_t *q, int *out) {
    pthread_mutex_lock(&q->head_lock);
    node_t *tmp = q->head, *nh = tmp->next;
    if (!nh) { pthread_mutex_unlock(&q->head_lock); return -1; }
    *out = nh->value; q->head = nh;
    pthread_mutex_unlock(&q->head_lock);
    free(tmp); // old dummy node freed safely OUTSIDE lock!
    return 0;
}`,
          output: `Producer & Consumer run concurrently on opposite ends of the queue!`,
          breakdown: [
            t("`free(tmp)` লকের বাইরে রাখা হয়েছে, আর পুরোনো `nh` নতুন dummy node হয়ে থাকে!", "Notice `nh` becomes the new sentinel dummy node, and the old dummy is freed *after* unlocking."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: False Sharing দূর করা (`_Alignas(64)`)", "Step 3: Fixing False Sharing With Cache-Line Padding"),
          explain: t("`long local[4]`-এর সবকটি এলিমেন্ট একই ৬৪-বাইট ক্যাশ লাইনে বসলে ৪ কোর তবু ঝগড়া করবে!", "Pack `local[0..3]` contiguously and all 4 cores still ping-pong a single 64-byte cache line!"),
          lang: "c",
          code: `typedef struct {
    _Alignas(64) long value;
    pthread_mutex_t lock;
} padded_slot_t; // each core's slot lives on its OWN 64-byte cache line!`,
          output: `Eliminates hidden hardware cache invalidations between independent shards!`,
          breakdown: [
            t("অ্যাপ্লিকেশন লেভেলে আলাদা লক থাকা সত্ত্বেও একই ক্যাশ লাইন শেয়ার হলে CPU হার্ডওয়্যার কনটেনশন তৈরি হয় — নাম **False Sharing**!", "Even lock-free distinct variables suffer slowdowns if they share a cache line across cores."),
          ],
        },
      ],
      symbolWarning: {
        title: t("ডাটা স্ট্রাকচার ফাঁদ ও চিহ্ন", "Structure Pitfalls"),
        items: [
          { symbol: "S (threshold)", context: t("Approximate Counter", "Approximate Counter"), meaning: t("যত বড়, তত দ্রুত; তবে রিডের সর্বোচ্চ অসঙ্গতি `NUMCPUS × S`।", "Balances speed vs global-count lag (`≤ NUMCPUS × S`).") },
          { symbol: "false sharing", context: t("`local[NUMCPUS]` অ্যারে", "`local[NUMCPUS]` array"), meaning: t("পাশাপাশি থাকা ভ্যারিয়েবল একই ৬৪-বাইট ক্যাশ লাইনে পড়ে কোরগুলোর মধ্যে বাউন্স করে।", "Separate fields accidentally sharing one CPU cache line.") },
          { symbol: "single exit", context: t("`List_Lookup`", "`List_Lookup`"), meaning: t("ব্রেক করে এক জায়গায় আনলক করা — কোনো আর্লি-রিটার্ন বাগ থাকে না।", "Breaking to one unlock site prevents forgotten unlocks.") },
        ],
      },
      expressionInspector: [
        { expr: "c->local[cpu] >= c->threshold", type: "bool", value: "flush trigger", explanation: t("কেবল প্রতি `S` বার আপডেটে একবার গ্লোবাল লক নেওয়া হয়।", "Amortizes global-lock contention by a factor of `S`.") },
        { expr: "(unsigned)key % BUCKETS", type: "size_t", value: "0..100", explanation: t("ঋণাত্মক কী থেকে নেগেটিভ অ্যারে ইনডেক্স বাগ আটকায়।", "Prevents negative modulo indices in C.") },
        { expr: "tmp->next == NULL (MS queue)", type: "bool", value: "empty queue", explanation: t("dummy node থাকার কারণে খালি কিউ মানে `head->next == NULL`।", "Sentinel invariant: queue is empty when dummy has no successor.") },
      ],
      traps: [
        {
          title: t("`local[cpu]`-এ **False Sharing**", "Hidden False Sharing in Per-Core Arrays"),
          severity: "perf",
          lang: "c",
          incorrectCode: `long local[4]; // 32 bytes total -> ALL 4 sit in ONE 64-byte cache line!`,
          errorOutput: `4x cache-line invalidations per write — scaling plateaus well below linear`,
          correctCode: `struct { _Alignas(64) long val; } local[4]; // isolated cache lines`,
          explanation: t("CPU প্রতি বাইট নয়, পুরো ৬৪-বাইট ক্যাশ লাইন ধরে কোহেরেন্স রাখে — তাই আলাদা স্লটে `alignas(64)` দাও।", "CPU coherency moves 64-byte cache lines; pad per-core slots to avoid invisible bouncing."),
        },
        {
          title: t("Sloppy Counter-এ উল্টো অর্ডারে `exact_flush()` লক করা", "Reversing Lock Order in `exact_flush()`"),
          severity: "crash",
          lang: "c",
          incorrectCode: `/* update() takes llock -> glock, but exact_flush() takes glock -> llock! */
pthread_mutex_lock(&c->glock);
pthread_mutex_lock(&c->llock[i]); // AB-BA DEADLOCK!`,
          errorOutput: `Live deadlock when update() hits threshold simultaneously with exact_flush()`,
          correctCode: `for (int i = 0; i < NUMCPUS; i++) pthread_mutex_lock(&c->llock[i]);
pthread_mutex_lock(&c->glock);`,
          explanation: t("সর্বদা সব `llock[0..N-1]` আগে এবং `glock` পরে নাও যাতে সার্কুলার ওয়েট কখনো তৈরি না হয়।", "Match `llock → glock` lock order globally across every function."),
        },
        {
          title: t("খুব তাড়াতাড়ি Premature Optimization করা", "Adding 100 Fine-Grained Locks Before Measuring"),
          severity: "perf",
          lang: "c",
          incorrectCode: `/* Per-node locks on a 50-item config list accessed twice per second */`,
          errorOutput: `3x slower code, 5x more complexity, deadlock bugs on delete()`,
          correctCode: `/* Start with 1 simple mutex; profile first (Knuth's Law)! */`,
          explanation: t("OSTEP §29.5 Knuth's Law: যদি ১টি লকেই পারফরম্যান্স যথেষ্ট হয়, জটিলতা যোগ করে বাগের ঝুঁকি বাড়াবে না।", "Simple coarse locking is faster to write, safer to prove, and often faster overall when contention is low."),
        },
      ],
      advancedDive: {
        heading: t("গভীরে: Non-Blocking (`lock-free`) ও BKL থেকে আধুনিক Linux", "Deep Dive: Beyond Locks & The Linux BKL Story"),
        intro: t("বড় মাল্টিকোর সিস্টেমে কীভাবে লক-কনটেনশন ভাঙা হয়েছিল?", "How real kernels evolved past single global locks:"),
        blocks: [
          {
            title: t("Linux-এর Big Kernel Lock (BKL) বিবর্তন", "Dismantling Linux's BKL"),
            body: t("প্রথম মাল্টিপ্রসেসর যুগে Linux ও SunOS দুটোই একটি বড় লক (Linux-এ **BKL**) দিয়ে শুরু করেছিল — যাতে আগে সঠিকতা নিশ্চিত থাকে। পরে ৪/১৬/৬৪ কোরের মেশিনে এটি বিশাল বটলনেক হয়ে উঠলে Linux ধীরে ধীরে সেটিকে ভেঙে শত শত fine-grained লক, per-CPU কাউন্টার, ও RCU-তে রূপান্তর করে; আর Solaris প্রথম দিন থেকেই fine-grained লকিং নিয়ে নতুন করে লেখা হয় (OSTEP §29.5)।", "Linux started with a single BKL for correctness and incrementally replaced it with fine-grained locks, per-CPU structures, and RCU once multicore bottlenecks appeared."),
          },
          {
            title: t("বাউন্ডেড কিউ বনাম Michael-Scott Queue", "Unbounded MS Queue vs Bounded Blocking Queue"),
            body: t("Michael-Scott Queue শুধু লক ব্যবহার করে — তাই কিউ খালি হলে `Dequeue` সাথে সাথে `-1` দেয়; ঘুমিয়ে অপেক্ষা করতে পারে না! সত্যিকারের ওয়ার্কার-পুলে খালি/ভর্তি অবস্থার জন্য ঘুমানোর ক্ষমতা চাই — যেটাই পরের লেসন: **Condition Variables**!", "Pure lock-based queues cannot block efficiently when empty or full — which directly motivates **Condition Variables** next!"),
          },
        ],
        checklist: [
          t("আমি কনটেনশনে `S=1` বনাম `S=1024` Approximate Counter-এর পার্থক্য বুঝি।", "I can explain the exact throughput-vs-accuracy trade-off controlled by threshold `S`."),
          t("আমি `malloc()` লকের বাইরে রাখি এবং আনলকের জন্য single exit path ব্যবহার করি।", "I keep allocations outside locks and converge on one unlock path."),
          t("আমি জানি Michael-Scott Queue-এ কেন একটি dummy node লাগে।", "I can draw how the dummy node splits `head_lock` and `tail_lock`."),
          t("আমি False Sharing দূর করতে ৬৪-বাইট ক্যাশ-লাইন প্যাডিং মনে রাখি।", "I pad per-core shards to 64 bytes to avoid false sharing."),
        ],
      },
      practicePrompt: {
        title: t("অনুশীলনী: Concurrent Hash Table বনাম Single-Lock List", "Exercise: Benchmark Concurrent Hash Table vs One-Lock List"),
        prompt: t(
          "৪টি থ্রেডে ৫০,০০০ করে ইনসার্ট চালিয়ে একটি **১-লক Linked List** এবং একটি **`BUCKETS=101` Concurrent Hash Table**-এর সময় তুলনা করো (OSTEP Fig 29.11!)। ঋণাত্মক কী-র জন্য `(unsigned)key % BUCKETS` ব্যবহার করো।",
          "Reproduce OSTEP Fig 29.11: benchmark 4 threads doing 50,000 inserts each into a single-lock linked list vs a 101-bucket concurrent hash table.",
        ),
        hint: t("উভয় ক্ষেত্রেই `malloc()` লকের বাইরে করো এবং শেষে মোট এলিমেন্ট সংখ্যা `200000` চেক করো।", "Allocate nodes before locking and assert total inserted nodes equal `200000`."),
        lang: "c",
        sampleSolution: `#include <pthread.h>
#include <stdio.h>
#include <stdlib.h>

#define BUCKETS 101
typedef struct node { int key; struct node *next; } node_t;
typedef struct { node_t *head; pthread_mutex_t lock; } list_t;
typedef struct { list_t b[BUCKETS]; } hash_t;

static void list_init(list_t *l) { l->head = NULL; pthread_mutex_init(&l->lock, NULL); }
static int list_insert(list_t *l, int key) {
    node_t *n = malloc(sizeof *n);
    if (!n) return -1;
    n->key = key;
    pthread_mutex_lock(&l->lock);
    n->next = l->head;
    l->head = n;
    pthread_mutex_unlock(&l->lock);
    return 0;
}
static void hash_insert(hash_t *h, int key) {
    list_insert(&h->b[(unsigned)key % BUCKETS], key);
}
int main(void) {
    hash_t h;
    for (int i = 0; i < BUCKETS; i++) list_init(&h.b[i]);
    for (int i = 0; i < 1000; i++) hash_insert(&h, i);
    printf("Inserted 1000 keys across %d independently locked buckets.\\n", BUCKETS);
    return 0;
}`,
      },
      extraQuiz: [
        {
          id: "os-t3-l2-q5",
          question: t(
            "Approximate Counter-এ ৪টি কোর থাকলেও যদি `local[4]` অ্যারেটি প্যাড না করা হয়, কোন লুকানো হার্ডওয়্যার সমস্যা হতে পারে?",
            "Even with 4 separate local locks, what hidden hardware issue can slow down `long local[4]`?",
          ),
          options: [
            t("**False Sharing** — চারটি স্লটই একই ৬৪-বাইট ক্যাশ লাইনে থাকায় কোরগুলো পরস্পরের ক্যাশ invalidate করে", "**False sharing** — all 4 slots share one 64-byte cache line and bounce across CPU caches"),
            t("Stack overflow", "Stack overflow"),
            t("Page fault thrashing", "Page fault thrashing"),
            t("Integer underflow", "Integer underflow"),
          ],
          correctIndex: 0,
          explanation: t("ক্যাশ কোহেরেন্স ৬৪-বাইট লাইন ধরে কাজ করে; তাই `_Alignas(64)` দিয়ে প্রতি কোরের কাউন্টার আলাদা ক্যাশ লাইনে রাখতে হয়।", "Separating hot per-core counters onto distinct 64-byte cache lines prevents hidden invalidation traffic."),
        },
        {
          id: "os-t3-l2-q6",
          question: t(
            "OSTEP §29.5 (Knuth's Law) অনুযায়ী একটি নতুন কনকারেন্ট ডাটা স্ট্রাকচার ডিজাইনের সেরা প্রথম ধাপ কী?",
            "Following Knuth's Law in OSTEP §29.5, what is the best first step when making a data structure thread-safe?",
          ),
          options: [
            t("প্রথম দিনেই lock-free CAS অ্যালগরিদম লেখা", "Immediately build a lock-free CAS version"),
            t("প্রতিটা ফিল্ডে আলাদা স্পিনলক দেওয়া", "Add a spinlock to every struct field"),
            t("কোনো লক ছাড়াই চালানো", "Run without any synchronization"),
            t("প্রথমে সহজ ১টি লক দিয়ে সঠিকতা নিশ্চিত করো, তারপর প্রোফাইল করে সত্যিই ধীর হলে তবেই shard/fine-grain করো", "Start with one simple big lock for correctness, measure, and refine only if profiling shows contention"),
          ],
          correctIndex: 3,
          explanation: t("এমনকি Linux ও SunOS-ও একক লক (BKL) দিয়ে শুরু করেছিল — পরিমাপ না করে জটিল লকিং মানে শুধু বাগ আমন্ত্রণ জানানো!", "Avoid premature optimization: simple and correct first, then measure before splitting locks."),
        },
      ],
      nextBridge: {
        text: t(
          "এখন আমরা শিখব একটি থ্রেড কীভাবে CPU না পুড়িয়ে শান্তিতে ঘুমিয়ে আরেকটি থ্রেডের কাজের অপেক্ষা করতে পারে — **Condition Variables**, **Mesa vs Hoare semantics**, আর **Producer/Consumer**!",
          "Now solve the *other* half of concurrency — waiting without spinning! Enter **Condition Variables**, **Mesa semantics**, and the **Bounded Buffer**!",
        ),
        nextSlug: "ostep-condition-variables",
        nextTitle: t("Condition Variables ও Producer/Consumer", "Condition Variables & Bounded Buffer"),
      },
    },
  },

  // =========================================================================
  // LESSON 303: ostep-condition-variables
  // =========================================================================
  {
    slug: "ostep-condition-variables",
    stageId: 2,
    order: 303,
    osCurriculumTier: 3,
    codeMode: "tri-lang",
    title: t(
      "Condition Variables: `wait`/`signal`, Mesa বনাম Hoare, ও Bounded Buffer-এর ২টি ফাঁদ",
      "Condition Variables: `wait`/`signal`, Mesa vs Hoare Semantics & Producer/Consumer",
    ),
    shortTitle: t("Condition Variables", "Condition Variables"),
    summary: t(
      "`while (done == 0);` স্পিনিং বাদ দিয়ে কীভাবে থ্রেড ঘুম পাড়িয়ে জাগানো যায়; `pthread_cond_wait()` কেন মিউটেক্স নেয় (atomic unlock + sleep + re-acquire); কেন স্টেট ভ্যারিয়েবল ও লক দুটোই বাধ্যতামূলক; **Producer/Consumer**-এর ২টি বিখ্যাত বাগ (১ CV + `if` = Mesa race, ১ CV + `while` = everyone sleeps!); **২টি CV (`empty`, `fill`) + `while`**; এবং Covering Conditions (`broadcast`)।",
      "Stop spinning and sleep cleanly until state changes: why `wait(cv, mutex)` atomically unlocks, sleeps, and re-locks; why both state variables and locks are mandatory; both classic Producer/Consumer bugs (1 CV + `if` Mesa race, 1 CV + `while` total sleep); the correct **2-CV + `while`** ring buffer; spurious wakeups; and Covering Conditions (`broadcast`).",
    ),
    readMinutes: 25,
    difficulty: "Intermediate",
    prerequisites: ["ostep-concurrent-data-structures"],
    whyItMatters: t(
      "ওয়ার্কার পুল, টাস্ক কিউ, কানেকশন পুল, আর `grep | wc -l`-এর মতো UNIX পাইপ — সবকিছুর মূলে থাকে Producer/Consumer প্যাটার্ন। `while`-এর বদলে ভুল করে `if` লিখলে বা ভুল করে `signal()`-এ নিজের দলের থ্রেডকে জাগিয়ে দিলে সার্ভার প্রোডাকশনে কোনো এরর ছাড়াই চিরতরে ঘুমিয়ে পড়ে!",
      "Thread pools, HTTP request queues, connection pools, and UNIX pipes are all bounded buffers. Swap `while` for `if` or use one CV where two are required, and a busy server silently deadlocks or crashes under load.",
    ),
    mentalModel: {
      heading: t(
        "`signal()` মানে 'সব ঠিক হয়ে গেছে' নয় — এটি শুধু একটা ইঙ্গিত (hint): 'জেগে আবার চেক করো!'",
        "A `signal()` Is Only a Hint — Wake Up, Re-Check in a `while` Loop!",
      ),
      paragraphs: [
        t(
          "একটি **Condition Variable (CV)** হলো আসলে একটি সুনির্দিষ্ট অপেক্ষার লাইন (wait queue)। চাইল্ড শেষ না হওয়া পর্যন্ত `while (done == 0);` স্পিন না করে প্যারেন্ট `pthread_cond_wait(&c, &m)` ডেকে ঘুমিয়ে পড়ে। **অসম্ভব সুন্দর ৩টি কাজ একসাথে (atomically) করে `wait()`:** (ক) মিউটেক্সটি ছেড়ে দেয় (যাতে চাইল্ড ঢুকে `done = 1` করতে পারে!), (খ) থ্রেডটিকে ঘুম পাড়িয়ে দেয়, আর (গ) `signal()` পেয়ে জেগে ওঠার পর রিটার্ন করার আগেই মিউটেক্সটি **আবার লক** করে নেয়!",
          "A **condition variable (CV)** is an explicit sleep queue paired with a mutex and state variable. Calling `wait(cv, mutex)` atomically **(a)** releases the mutex, **(b)** puts the caller to sleep, and **(c)** re-acquires the mutex before returning after being signaled.",
        ),
        t(
          "**দুটো অপরিহার্য জিনিস (OSTEP §30.1):** **(১) State variable (`done`):** এটা না থাকলে চাইল্ড আগে সিগন্যাল দিলে সিগন্যাল হাওয়ায় মিলিয়ে যায়, আর পরে আসা প্যারেন্ট চিরতরে ঘুমায়! **(২) মিউটেক্স ধরে রাখা:** লক ছাড়া `done` চেক ও `wait()`-এর মাঝখানে সিগন্যাল চলে গেলে lost wakeup হয় — তাই **wait ও signal দুসময়ই লক ধরে রাখা সোনার নিয়ম!**",
          "**Two Non-Negotiables (OSTEP §30.1):** Always keep an explicit **state variable** (otherwise an early signal vanishes!) AND always **hold the mutex** during both `wait()` and `signal()` so checking the condition and sleeping never interleave.",
        ),
        t(
          "**Mesa বনাম Hoare Semantics (সবচেয়ে বিখ্যাত ফাঁদ!):** ধরো দুটি কনজিউমার (`Tc1`, `Tc2`) ও একটি প্রোডিউসার (`Tp`)। `Tc1` ঘুমে; `Tp` ডেটা রেখে `signal()` দিয়ে `Tc1`-কে Ready করল — কিন্তু সাথে সাথে `Tc1` না চলে (`Mesa semantics`!) **`Tc2`** আগে ঢুকে ডেটাটা খেয়ে ফেলল! এরপর `Tc1` জাগলে বাফার তখন খালি — **`if (count == 0)`** থাকলে `Tc1` খালি বাফার থেকেই `get()` করে ক্র্যাশ করবে! **`while (count == 0)`** দিলে সে আবার চেক করে চুপচাপ ঘুমাতে যায় (আর spurious wakeup-ও ঠেকায়!)।",
          "**Mesa vs Hoare Semantics:** Almost every real OS implements **Mesa semantics** — `signal()` merely moves a waiter to *Ready*, letting another thread (`Tc2`) sneak in and consume the item first! An **`if`** check crashes `Tc1` on an empty buffer; a **`while`** loop re-checks safely and also defeats spurious wakeups.",
        ),
        t(
          "**বাগ #২ — একটি CV দিয়ে সর্বনাশ!** `while` দিলেও যদি প্রোডিউসার ও কনজিউমার **একটাই `cond`** শেয়ার করে (OSTEP Fig 30.11): `Tc1` ডেটা খেয়ে `signal(&cond)` করলে সে প্রোডিউসার **`Tp`**-কে না জাগিয়ে ঘুমন্ত আরেক কনজিউমার **`Tc2`**-কে জাগাতে পারে! `Tc2` দেখে বাফার খালি তাই আবার ঘুমায় — **`Tc1`, `Tc2`, `Tp` তিনজনই ঘুমিয়ে পড়ে!** সমাধান: **২টি আলাদা CV — `empty` ও `fill`**! কনজিউমার অপেক্ষা করে `fill`-এ ও সিগন্যাল দেয় `empty`-তে; প্রোডিউসার অপেক্ষা করে `empty`-তে ও সিগন্যাল দেয় `fill`-এ!",
          "**Bug #2 — One CV Wakes the Wrong Role:** Even with `while`, sharing one CV lets consumer `Tc1` wake sleeping consumer `Tc2` instead of producer `Tp` — putting **every single thread to sleep forever** (OSTEP Fig 30.11)! Fix: **two CVs** (`empty` for producers, `fill` for consumers) so signals are always directed.",
        ),
      ],
      analogy: t(
        "একটা রেস্টুরেন্টে রাঁধুনি ও ওয়েটাররা যদি একই রঙের বেল বাজায়, ওয়েটার খাবার নিয়ে বেরিয়ে বেল বাজালে আরেকজন ওয়েটার জেগে উঠে দেখবে কাউন্টার খালি — আর রাঁধুনি ঘুমাতেই থাকবে! দুটি আলাদা বেল (`fill` = খাবার তৈরি, `empty` = জায়গা খালি) থাকলেই কেবল সঠিক দল জাগে!",
        "If chefs and waiters share one bell, a waiter clearing a plate might wake another waiter while the chef sleeps forever. Two separate bells (`fill` and `empty`) ensure waiters only wake chefs and chefs only wake waiters!",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি মাল্টিথ্রেডেড মেমোরি অ্যালোকেটরে (OSTEP Fig 30.15 `Covering Conditions`) `bytesLeft = 0`। থ্রেড `Ta` চাইছে `allocate(100)`, আর `Tb` চাইছে `allocate(10)` — দুজনই একই CV `c`-তে ঘুমিয়ে আছে। এখন `Tc` `free(50)` করে `pthread_cond_signal(&c)` ডাকলে কী বিপদ হতে পারে?",
        "In OSTEP's allocator (Fig 30.15), `bytesLeft = 0`. `Ta` waits for `allocate(100)` and `Tb` waits for `allocate(10)` on the same CV `c`. Now `Tc` calls `free(50)` and calls `signal(&c)` instead of `broadcast(&c)`. What goes wrong?",
      ),
      answer: t(
        "`signal(&c)` যদি দুর্ভাগ্যবশত **`Ta` (`100` চাইছে)**-কে জাগায়, `Ta` দেখবে `50 < 100` তাই আবার ঘুমাবে — অথচ `Tb` (`10` চাইছে!) অনায়াসে চলতে পারত কিন্তু জেগে উঠলই না! সমাধান: `pthread_cond_broadcast(&c)` (সবাইকে জাগাও — যদিও এতে *thundering herd* খরচ একটু বাড়ে)।",
        "`signal(&c)` might wake `Ta` (needs 100 > 50), which goes right back to sleep — leaving `Tb` (needs 10 ≤ 50!) stranded! Use `pthread_cond_broadcast(&c)` (a **covering condition**) so all eligible waiters re-check.",
      ),
    },
    visualizerId: "cv-semaphore-lab",
    visualizerIntro: t(
      "বাফার-সাইজ ৪ এর Producer/Consumer ল্যাবে **`while` (Safe Mesa)** বনাম **`if` (Buggy Spurious Wakeup)** টগল করো, আর `Trigger Spurious Wakeup` বাটনে ক্লিক করে নিজের চোখে দেখো কেন `if` বাফার ক্র্যাশ করায়!",
      "Switch the lab to **Condition Variables**, toggle **`while` vs `if`**, and hit `Trigger Spurious Wakeup` to watch why Mesa semantics require a `while` loop!",
    ),
    codeExample: {
      title: t(
        "সঠিক ২-CV + `while` রিং-বাফার (Bounded Buffer): C, Rust ও C#",
        "Correct 2-CV + `while` Bounded Buffer in C17, Rust & C#",
      ),
      description: t(
        "OSTEP Fig 30.13–30.14-এর পূর্ণাঙ্গ ৪-স্লট রিং বাফার: ২টি প্রোডিউসার ও ২টি কনজিউমার কোনো ডেটা না হারিয়ে ও না ঘুমিয়ে-আটকে সব আইটেম লেনদেন করে!",
        "The full 4-slot circular buffer (OSTEP Fig 30.13–30.14) with 2 producers and 2 consumers transferring every item safely.",
      ),
      c: {
        code: `#include <pthread.h>
#include <stdio.h>

#define MAX 4
#define ITEMS_PER_PROD 10

static int buffer[MAX];
static int fill_ptr = 0, use_ptr = 0, count = 0;
static pthread_mutex_t mtx = PTHREAD_MUTEX_INITIALIZER;
static pthread_cond_t empty_cv = PTHREAD_COND_INITIALIZER;
static pthread_cond_t fill_cv  = PTHREAD_COND_INITIALIZER;

static void put(int val) {
    buffer[fill_ptr] = val;
    fill_ptr = (fill_ptr + 1) % MAX;
    count++;
}

static int get(void) {
    int tmp = buffer[use_ptr];
    use_ptr = (use_ptr + 1) % MAX;
    count--;
    return tmp;
}

static void *producer(void *arg) {
    int id = *(int *)arg;
    for (int i = 0; i < ITEMS_PER_PROD; i++) {
        pthread_mutex_lock(&mtx);
        while (count == MAX)
            pthread_cond_wait(&empty_cv, &mtx);
        put(id * 100 + i);
        pthread_cond_signal(&fill_cv); // wake a CONSUMER only!
        pthread_mutex_unlock(&mtx);
    }
    return NULL;
}

static void *consumer(void *arg) {
    long *sum = arg;
    for (int i = 0; i < ITEMS_PER_PROD; i++) {
        pthread_mutex_lock(&mtx);
        while (count == 0)
            pthread_cond_wait(&fill_cv, &mtx);
        int tmp = get();
        pthread_cond_signal(&empty_cv); // wake a PRODUCER only!
        pthread_mutex_unlock(&mtx);
        *sum += tmp;
    }
    return NULL;
}

int main(void) {
    int ids[2] = { 1, 2 };
    long s1 = 0, s2 = 0;
    pthread_t p1, p2, c1, c2;
    pthread_create(&p1, NULL, producer, &ids[0]);
    pthread_create(&p2, NULL, producer, &ids[1]);
    pthread_create(&c1, NULL, consumer, &s1);
    pthread_create(&c2, NULL, consumer, &s2);
    pthread_join(p1, NULL); pthread_join(p2, NULL);
    pthread_join(c1, NULL); pthread_join(c2, NULL);
    // Expected sum: (100..109) + (200..209) = 1045 + 2045 = 3090
    printf("Total consumed sum = %ld (expected 3090)\\n", s1 + s2);
    return 0;
}`,
        note: t(
          "খেয়াল করো: `producer` অপেক্ষা করে `empty_cv`-তে আর সিগন্যাল দেয় `fill_cv`-তে; `consumer` ঠিক উল্টো! আর `while` লুপ Mesa semantics + spurious wakeup দুটো থেকেই সুরক্ষা দেয়।",
          "Producers wait on `empty_cv` and signal `fill_cv`; consumers invert the pair. `while` guards against both Mesa stealing and spurious wakeups.",
        ),
        runCmd: "gcc -Wall -Wextra -std=c17 -pthread bounded_cv.c -o bounded_cv && ./bounded_cv",
      },
      rust: {
        code: `use std::collections::VecDeque;
use std::sync::{Arc, Condvar, Mutex};
use std::thread;

const MAX: usize = 4;

struct BoundedBuf<T> {
    state: Mutex<VecDeque<T>>,
    not_full: Condvar,  // OSTEP empty_cv
    not_empty: Condvar, // OSTEP fill_cv
}

impl<T> BoundedBuf<T> {
    fn new() -> Self {
        Self { state: Mutex::new(VecDeque::with_capacity(MAX)), not_full: Condvar::new(), not_empty: Condvar::new() }
    }
    fn put(&self, item: T) {
        let mut q = self.state.lock().unwrap();
        while q.len() == MAX {
            q = self.not_full.wait(q).unwrap(); // consumes & re-returns guard!
        }
        q.push_back(item);
        self.not_empty.notify_one();
    }
    fn get(&self) -> T {
        let mut q = self.state.lock().unwrap();
        while q.is_empty() {
            q = self.not_empty.wait(q).unwrap();
        }
        let item = q.pop_front().unwrap();
        self.not_full.notify_one();
        item
    }
}

fn main() {
    let buf = Arc::new(BoundedBuf::new());
    let mut hs = vec![];
    for id in 1..=2 {
        let b = Arc::clone(&buf);
        hs.push(thread::spawn(move || { for i in 0..10 { b.put(id * 100 + i); } }));
    }
    let c1 = { let b = Arc::clone(&buf); thread::spawn(move || (0..10).map(|_| b.get()).sum::<i32>()) };
    let c2 = { let b = Arc::clone(&buf); thread::spawn(move || (0..10).map(|_| b.get()).sum::<i32>()) };
    for h in hs { h.join().unwrap(); }
    println!("Total consumed sum = {} (expected 3090)", c1.join().unwrap() + c2.join().unwrap());
}`,
        note: t(
          "Rust-এর `Condvar::wait(guard)` পুরোনো গার্ডটিকে **move** করে নেয় এবং জেগে উঠে নতুন গার্ড ফিরিয়ে দেয় — তাই আনলক করা অবস্থায় ভুলে CV-তে অপেক্ষা করা Rust-এ কম্পাইলই হয় না!",
          "Rust's `Condvar::wait(guard)` physically consumes the `MutexGuard`, making it a compile-time error to wait without holding the lock!",
        ),
        runCmd: "rustc -O bounded_cv.rs -o bounded_cv_rs && ./bounded_cv_rs",
      },
      csharp: {
        code: `using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;

const int Max = 4;
var q = new Queue<int>(Max);
object mtx = new();

void Put(int item) {
    lock (mtx) {
        while (q.Count == Max) Monitor.Wait(mtx);
        q.Enqueue(item);
        Monitor.PulseAll(mtx); // C# Monitor has 1 wait queue -> PulseAll avoids Bug #2!
    }
}

int Get() {
    lock (mtx) {
        while (q.Count == 0) Monitor.Wait(mtx);
        int item = q.Dequeue();
        Monitor.PulseAll(mtx);
        return item;
    }
}

var p1 = Task.Run(() => { for (int i = 0; i < 10; i++) Put(100 + i); });
var p2 = Task.Run(() => { for (int i = 0; i < 10; i++) Put(200 + i); });
var c1 = Task.Run(() => { long s = 0; for (int i = 0; i < 10; i++) s += Get(); return s; });
var c2 = Task.Run(() => { long s = 0; for (int i = 0; i < 10; i++) s += Get(); return s; });
await Task.WhenAll(p1, p2, c1, c2);
Console.WriteLine($"Total consumed sum = {c1.Result + c2.Result} (expected 3090)");`,
        note: t(
          "গুরুত্বপূর্ণ! C#-এর `Monitor` (Java-র `synchronized`-এর মতোই!) একটি অবজেক্টে **মাত্র একটি wait queue** দেয় — তাই `Monitor.Pulse()` দিলে OSTEP Fig 30.11 বাগ ঘটতে পারে! এজন্য এখানে `Monitor.PulseAll()` ব্যবহার করা হয়েছে (বাস্তব .NET কোডে `System.Threading.Channels` আরও উত্তম!)।",
          "Crucial! Classic C# `Monitor` gives only **one** wait queue per lock object (just like Java `synchronized`), so `Pulse()` would trigger OSTEP Bug #2! Use `PulseAll()` here — or `System.Threading.Channels` in production .NET.",
        ),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: t("সবসময় `while`, কখনোই `if` নয়!", "Always `while`, Never `if`"),
        detail: t(
          "Mesa semantics (অন্য থ্রেড আগে ঢুকে পড়া) ও spurious wakeup — এই দুটি কারণেই জেগে উঠে শর্তটা পুনরায় চেক করতে হবে।",
          "Mesa semantics allow sneaking threads, and OSes permit spurious wakeups — always re-check predicates in a `while` loop.",
        ),
      },
      {
        title: t("Signal ও Wait দুসময়েই লক ধরো", "Hold the Lock When Calling Wait *and* Signal"),
        detail: t(
          "নইলে শর্ত চেক করা ও ঘুমিয়ে পড়ার ঠিক মাঝখানে সিগন্যাল হারিয়ে চিরতরে হ্যাং করবে।",
          "Signaling without holding the associated mutex risks the classic lost-wakeup race between predicate check and sleep.",
        ),
      },
      {
        title: t("Producer ও Consumer-এর জন্য ২টি আলাদা CV", "Separate Wait Queues for Opposite Conditions"),
        detail: t(
          "একটাই CV থাকলে কনজিউমার কনজিউমারকে জাগিয়ে সবাই ঘুমিয়ে পড়তে পারে; `empty` আর `fill` আলাদা রাখো!",
          "Separate `empty` and `fill` CVs prevent same-role wakeups from stalling everyone asleep.",
        ),
      },
      {
        title: t("Covering Condition → `broadcast()`", "Use `broadcast()` Only for Covering Conditions"),
        detail: t(
          "যখন সিগন্যালার জানে না ঠিক কোন ওয়েটার চলার যোগ্য (যেমন `free(50)`), তখন `pthread_cond_broadcast()` ব্যবহার করো — তবে thundering herd খরচ মাথায় রাখো।",
          "When you cannot tell which waiting thread qualifies, `broadcast()` is conservative and safe (at potential thundering-herd cost).",
        ),
      },
    ],
    tradeoffs: [
      {
        label: t("Number of Wait Queues", "CV Queues per Mutex"),
        c: t("ইচ্ছেমতো একাধিক `pthread_cond_t`", "Arbitrary number of `pthread_cond_t`s"),
        rust: t("একাধিক `Condvar` (যেমন `not_full`/`not_empty`)", "Multiple `Condvar`s freely paired"),
        csharp: t("`Monitor` এ ১টি (`PulseAll()` লাগে) / `Channel<T>`", "1 queue on `Monitor` (needs `PulseAll`) / `Channel<T>`"),
      },
      {
        label: t("Compile-Time Lock Check", "Lock-Held Enforcement"),
        c: t("নেই (ভুললে UB/ডেডলক)", "None (runtime bug)"),
        rust: t("`wait(guard)` টাইপ-সিস্টেমেই বাধ্যতামূলক!", "Enforced by `wait(MutexGuard)` type!"),
        csharp: t("রানটাইমে `SynchronizationLockException`", "Runtime `SynchronizationLockException`"),
      },
      {
        label: t("Waking Semantics", "Semantics"),
        c: t("Mesa semantics (`while` বাধ্যতামূলক)", "Mesa (`while` mandatory)"),
        rust: t("Mesa semantics (`while` বাধ্যতামূলক)", "Mesa (`while` mandatory)"),
        csharp: t("Mesa semantics (`while` বাধ্যতামূলক)", "Mesa (`while` mandatory)"),
      },
    ],
    quiz: [
      {
        id: "os-t3-l3-q1",
        question: t(
          "`pthread_cond_wait(&c, &m)` কল করার পর এটি ভেতরে ঠিক কোন ক্রমে কাজ করে (OSTEP §30.1)?",
          "Which sequence accurately describes `pthread_cond_wait(&c, &m)` (OSTEP §30.1)?",
        ),
        options: [
          t("ঘুমায়, জেগে ওঠে, তারপর মিউটেক্স ছাড়ে", "Sleeps, wakes, then unlocks mutex"),
          t("শুধু `m` ধরে রেখেই ঘুমিয়ে থাকে", "Sleeps while holding `m`"),
          t("অ্যাটমিকভাবে মিউটেক্স ছেড়ে ঘুমায়; সিগন্যাল পেয়ে জেগে রিটার্ন করার আগেই মিউটেক্স পুনরায় লক করে!", "Atomically releases `m` and sleeps; re-acquires `m` before returning upon wakeup"),
          t("`m`-কে ধ্বংস করে দেয়", "Destroys mutex `m`"),
        ],
        correctIndex: 2,
        explanation: t("লক না ছেড়ে ঘুমালে সিগন্যালার কখনোই ঢুকে `done = 1` করতে পারত না; আর জেগে লক না নিলে স্টেট চেক করার সময় রেস হতো!", "Atomic unlock-and-sleep lets signalers progress, and re-locking restores critical-section invariants upon return."),
      },
      {
        id: "os-t3-l3-q2",
        question: t(
          "একটি Bounded Buffer-এ দুটি কনজিউমার (`Tc1`, `Tc2`) ও একটি প্রোডিউসার (`Tp`), যেখানে ভুল করে `while`-এর বদলে **`if (count == 0)`** লেখা হয়েছে। Mesa semantics-এ কী ঘটবে?",
          "Two consumers and one producer share a buffer using `if (count == 0)` instead of `while`. Under Mesa semantics (OSTEP Fig 30.9), what happens?",
        ),
        options: [
          t("কোনো সমস্যা নেই, Mesa এটি আটকে দেয়", "Safe — Mesa prevents sneaking"),
          t("`Tp` ডেটা রেখে `Tc1`-কে জাগায়, কিন্তু তার আগেই `Tc2` ঢুকে ডেটাটা নিয়ে নেয়; এরপর `Tc1` রি-চেক না করেই খালি বাফার থেকে `get()` করে ক্র্যাশ করে!", "`Tc2` sneaks in and consumes the item before `Tc1` runs; `Tc1` skips re-checking and calls `get()` on an empty buffer!"),
          t("প্রোডিউসার কখনো ঘুমাবে না", "Producers never sleep"),
          t("বাফার দ্বিগুণ হয়ে যাবে", "Buffer doubles in size"),
        ],
        correctIndex: 1,
        explanation: t("OSTEP Fig 30.9: এটাই `while` বনাম `if`-এর সবচেয়ে বিখ্যাত উদাহরণ — সিগন্যাল মানে গ্যারান্টি নয়, শুধু হিন্ট!", "Because `signal()` is only a hint, another thread may alter the predicate before the woken thread runs."),
      },
      {
        id: "os-t3-l3-q3",
        question: t(
          "Producer/Consumer-এ `while` ব্যবহার করার পরেও যদি **একটাই CV (`cond`)** থাকে, তখন OSTEP Fig 30.11-এ কী সর্বনাশ ঘটে?",
          "Even with `while`, what catastrophic bug hits Producer/Consumer when using only **one CV** (`cond`) (OSTEP Fig 30.11)?",
        ),
        options: [
          t("কনজিউমার `Tc1` বাফার খালি করে প্রোডিউসার `Tp`-কে না জাগিয়ে ঘুমন্ত আরেক কনজিউমার `Tc2`-কে জাগিয়ে দেয় — `Tc2`ও আবার ঘুমায়, ফলে **সব থ্রেড চিরতরে ঘুমিয়ে থাকে!**", "`Tc1` empties the buffer and accidentally wakes `Tc2` instead of `Tp`; `Tc2` sleeps again and **all three threads sleep forever!**"),
          t("সকল ডেটা উল্টো অর্ডারে বের হয়", "Data comes out reversed"),
          t("স্পিড ১০ গুণ বেড়ে যায়", "Speed increases 10×"),
          t("`printf` ক্র্যাশ করে", "`printf` segfaults"),
        ],
        correctIndex: 0,
        explanation: t("এই কারণেই `empty` ও `fill` দুটি আলাদা CV রাখা আবশ্যক (নতুবা C# `Monitor`-এর মতো `broadcast`/`PulseAll` লাগবে)।", "Two directed CVs ensure consumers always wake producers and vice versa."),
      },
      {
        id: "os-t3-l3-q4",
        question: t(
          "OSTEP §30.1-এর `thr_join()` কোডে যদি `done` স্টেট ভ্যারিয়েবল বাদ দিয়ে শুধু `cond_wait()` ও `cond_signal()` রাখা হয়, কোন ক্রমে প্রোগ্রাম চিরতরে হ্যাং করবে?",
          "If `thr_join()`/`thr_exit()` omit the `done` state variable (OSTEP Fig 30.4), when does the parent hang forever?",
        ),
        options: [
          t("প্যারেন্ট আগে `wait()` কল করলে", "When parent calls `wait()` first"),
          t("শুধু মাল্টিকোরে", "Only on multicore CPUs"),
          t("কোনো ক্ষেত্রেই হ্যাং করবে না", "Never hangs"),
          t("চাইল্ড আগে শেষ হয়ে `signal()` দিয়ে ফেললে (যখন কেউ ঘুমাচ্ছে না) — পরে প্যারেন্ট `wait()` ডাকলে আর কেউ জাগাবে না!", "When the child finishes and calls `signal()` *before* the parent calls `wait()` — the signal vanishes into thin air"),
        ],
        correctIndex: 3,
        explanation: t("CV-র নিজের কোনো মেমোরি/কাউন্টার নেই (সেমাফোরের বিপরীতে!) — তাই স্টেট ভ্যারিয়েবল (`done`) ছাড়া আগে পাঠানো সিগন্যাল হারিয়ে যায়।", "CVs are stateless queues; without a state flag, signals sent with no waiters are permanently lost."),
      },
    ],
    furtherReading: [
      {
        title: "Operating Systems: Three Easy Pieces (OSTEP)",
        author: "Remzi H. Arpaci-Dusseau & Andrea C. Arpaci-Dusseau",
        section: t(
          "Ch 30: Condition Variables — §30.1–30.4 ও Homework (বই পৃ. ৩৭১–৩৮৯; PDF `30_threads-cv.pdf` পৃ. ১–১৯)",
          "Ch 30: Condition Variables — §30.1–30.4 & Homework (book pp. 371–389; PDF `30_threads-cv.pdf` pp. 1–19)",
        ),
        isFree: true,
        url: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
      },
      {
        title: "Experience with Processes and Monitors in Mesa",
        author: "Butler W. Lampson & David D. Redell",
        section: t("CACM Vol. 23:2 (Feb 1980) — Mesa semantics ও Covering Conditions [LR80] (`30_threads-cv.pdf` পৃ. ৯, ১৪, ১৭)", "CACM Vol. 23:2 (Feb 1980) — cited as [LR80] in OSTEP `30_threads-cv.pdf` pp. 9, 14, 17"),
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে: ৫টি CV ও সিগন্যালিং শব্দ", "Before You Start: 5 CV Terms"),
        intro: t("এই পাঁচটি ধারণা ছাড়া Producer/Consumer ডিবাগ করা অসম্ভব।", "Five essentials for reasoning about condition variables."),
        terms: [
          { term: "Mesa Semantics", meaning: t("`signal()` থ্রেডকে কেবল *Ready* করে; সাথে সাথে চালায় না — তাই রি-চেক বাধ্যতামূলক।", "Signaling wakes a waiter to *Ready* without immediately transferring execution.") },
          { term: "Hoare Semantics", meaning: t("`signal()` তাত্ত্বিকভাবে সাথে সাথেই ওয়েটারকে লকসহ চালায় — বাস্তবে তৈরি করা কঠিন।", "Immediate lock & CPU handoff to the woken waiter; rare in production OSes.") },
          { term: "Spurious Wakeup", meaning: t("সিগন্যাল ছাড়াই (বা ১ সিগন্যালে ২ থ্রেড) OS কর্তৃক ওয়েটার জেগে ওঠা — `while` একে ঠেকায়!", "OS wakes a sleeping waiter without a matching logical state change.") },
          { term: "Covering Condition", meaning: t("`broadcast()` দিয়ে সব ওয়েটারকে জাগানো যখন নির্দিষ্ট কোনজন যোগ্য তা জানা নেই।", "Conservatively waking all waiters so every eligible thread re-checks.") },
          { term: "Thundering Herd", meaning: t("শত শত থ্রেড জেগে ১ জন কাজ করে বাকিরা আবার ঘুমালে প্রচুর context switch অপচয়।", "Massive wake-storm where almost every woken thread immediately re-blocks.") },
        ],
      },
      naiveExample: {
        heading: t("নাইভ কোড: ১টি CV + `if` = ২টি বাগ একসাথে!", "Naive Code: OSTEP Fig 30.8 (1 CV + `if`)"),
        intro: t("১ প্রোডিউসার ও ১ কনজিউমারে এটি চমৎকার চলে — কিন্তু ২য় কনজিউমার যোগ করলেই ভেঙে পড়ে!", "Works cleanly with 1 producer & 1 consumer, yet collapses with 2 consumers!"),
        lang: "c",
        code: `pthread_mutex_lock(&mutex);
if (count == 0)                   // BUG 1: if instead of while!
    pthread_cond_wait(&cond, &mutex); // BUG 2: shared cond for both roles!
int tmp = get();                  // assert(count == 1) FAILS!
pthread_cond_signal(&cond);       // may wake another consumer!
pthread_mutex_unlock(&mutex);`,
        output: `assertion "count == 1" failed! (or all threads stuck sleeping forever)`,
        whyItFailed: [
          t("`if` এর কারণে `Tc2` মাঝখানে ঢুকে ডেটা নিলে `Tc1` খালি বাফারে `get()` করে।", "Mesa interleaving lets `Tc2` steal the item before `Tc1` runs."),
          t("একটাই `cond` থাকায় `signal()` ভুল করে আরেক ঘুমন্ত কনজিউমারকে জাগিয়ে দেয়।", "A single wait queue cannot target producers exclusively."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: সঠিক `thr_join` / `thr_exit` (OSTEP Fig 30.3)", "Step 1: Correct Thread Join Using CV + Flag"),
          explain: t("`done` স্টেট + মিউটেক্স + `while` + `signal` — সবচেয়ে ছোট সম্পূর্ণ সঠিক CV প্যাটার্ন।", "The minimal golden pattern: state variable + mutex + `while` + `signal`."),
          lang: "c",
          code: `void thr_exit(void) {
    pthread_mutex_lock(&m);
    done = 1;
    pthread_cond_signal(&c);
    pthread_mutex_unlock(&m);
}
void thr_join(void) {
    pthread_mutex_lock(&m);
    while (done == 0)
        pthread_cond_wait(&c, &m);
    pthread_mutex_unlock(&m);
}`,
          output: `Always: parent: begin -> child -> parent: end`,
          breakdown: [
            t("চাইল্ড আগে শেষ হলে `done == 1` থাকায় প্যারেন্ট `while`-এ ঢুকেই বেরিয়ে আসে।", "If child runs first, `done == 1` lets the parent skip waiting."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: `if` বদলে `while` করা (Mesa ফিক্স)", "Step 2: Swap `if` → `while` (Fixes Bug #1)"),
          explain: t("এখন `Tc2` আগে ডেটা নিলেও `Tc1` জেগে আবার `count == 0` দেখে চুপচাপ ঘুমায়!", "Re-checking closes the Mesa sneaking window and spurious wakeups."),
          lang: "c",
          code: `while (count == 0)
    pthread_cond_wait(&cond, &mutex);`,
          output: `Tc2 no longer crashes Tc1 — but 1 CV can still put everyone to sleep!`,
          breakdown: [
            t("Bug #1 শেষ — এবার Bug #2 সারাতে ২টি CV আনতে হবে!", "Re-checking prevents invalid `get()`, yet directed signaling still requires two CVs."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: ২টি CV (`empty` ও `fill`) (Fixes Bug #2)", "Step 3: Split Into `empty` and `fill` CVs"),
          explain: t("এখন কনজিউমার কেবল প্রোডিউসারকে জাগায়, প্রোডিউসার কেবল কনজিউমারকে!", "Directed wakeups make total-sleep deadlocks impossible."),
          lang: "c",
          code: `// Producer: wait(&empty, &m); ... signal(&fill);
// Consumer: wait(&fill, &m);  ... signal(&empty);`,
          output: `Zero lost wakeups, zero wrong-role signals!`,
          breakdown: [
            t("এবার `MAX > 1` রিং বাফার যোগ করলেই বহু আইটেম একসাথে বাফার হয় ও context switch কমে!", "Expanding to a circular buffer of size `MAX` cuts context switches and boosts throughput."),
          ],
        },
        {
          stepTitle: t("ধাপ ৪: Covering Conditions (`allocate` / `free`)", "Step 4: Covering Conditions With `broadcast()`"),
          explain: t("OSTEP Fig 30.15: `free(50)` জানে না `Ta(100)` নাকি `Tb(10)` ঘুমিয়ে — তাই `broadcast()`!", "When wait predicates differ across threads, wake them all."),
          lang: "c",
          code: `pthread_mutex_lock(&m);
bytesLeft += size;
pthread_cond_broadcast(&c); // wakes both Ta(100) and Tb(10)
pthread_mutex_unlock(&m);`,
          output: `Ta rechecks (50 < 100) -> sleeps; Tb rechecks (50 >= 10) -> succeeds!`,
          breakdown: [
            t("শুধু তখনই `broadcast()` দাও যখন নির্দিষ্ট করে বলা যায় না কাকে জাগাবে — অন্যথায় অপ্রয়োজনীয় thundering herd হবে।", "Reserve `broadcast()` for covering conditions or shutdown signals."),
          ],
        },
      ],
      symbolWarning: {
        title: t("CV-এর সূক্ষ্ম ফাঁদ", "CV Traps"),
        items: [
          { symbol: "empty vs fill", context: t("২টি CV-এর নামকরণ", "Naming the 2 CVs"), meaning: t("প্রোডিউসার অপেক্ষা করে *খালি* স্লটের জন্য (`empty`); কনজিউমার অপেক্ষা করে *ভর্তি* স্লটের জন্য (`fill`)।", "Producers wait on `empty` (space available); consumers wait on `fill` (items available).") },
          { symbol: "if (cond)", context: t("`pthread_cond_wait` এর আগে", "Before `cond_wait`"), meaning: t("Mesa semantics ও spurious wakeup-এ ভাঙে — সবসময় **`while`**!", "Unsafe under Mesa semantics and spurious wakeups — always use `while`.") },
          { symbol: "broadcast()", context: t("`pthread_cond_broadcast`", "Wakes all waiters"), meaning: t("একটি সিগন্যালে বাগ ঢাকতে `broadcast()` দিও না (OSTEP §30.3); আসল covering condition ছাড়া এড়িয়ে চলো।", "Never use `broadcast()` blindly to mask a broken single-CV design.") },
        ],
      },
      expressionInspector: [
        { expr: "fill_ptr = (fill_ptr + 1) % MAX", type: "int", value: "0..MAX-1", explanation: t("সার্কুলার রিং বাফারে ইনডেক্স ঘুরিয়ে আনে।", "Wraps the ring-buffer write pointer modulo `MAX`.") },
        { expr: "while (count == MAX) wait(&empty, &m)", type: "loop", value: "blocks when full", explanation: t("বাফার পুরো ভরলে প্রোডিউসার লক ছেড়ে ঘুমায়।", "Producer sleeps safely while buffer is full.") },
        { expr: "pthread_cond_signal(&fill)", type: "int", value: "wakes >=1 consumer", explanation: t("একটি ঘুমন্ত কনজিউমারকে Ready করে।", "Moves one waiting consumer from `Blocked` to `Ready`.") },
      ],
      traps: [
        {
          title: t("লক ছাড়াই `signal()` ডেকে lost wakeup তৈরি করা", "Signaling Without Holding the Mutex"),
          severity: "crash",
          lang: "c",
          incorrectCode: `/* Child thread: */
done = 1;
pthread_cond_signal(&c); // race against parent's while(done == 0) + wait!`,
          errorOutput: `Intermittent hang (1 in 10,000 runs): parent sleeps forever!`,
          correctCode: `pthread_mutex_lock(&m);
done = 1;
pthread_cond_signal(&c);
pthread_mutex_unlock(&m);`,
          explanation: t("OSTEP §30.1 Tip: 'Always hold the lock while signaling' — সবচেয়ে সূক্ষ্ম রেসটা এভাবেই চিরতরে দূর হয়।", "Holding the lock guarantees the state update and signal cannot slip between check and sleep."),
        },
        {
          title: t("লক ধরেই `put()`/`get()` না করে মাঝখানে ছেড়ে দেওয়া", "Extra Unlock Before `put()`/`get()` (OSTEP HW Q11)"),
          severity: "crash",
          lang: "c",
          incorrectCode: `while (count == MAX) pthread_cond_wait(&empty, &m);
pthread_mutex_unlock(&m); // BUG! another producer fills buffer right here!
put(i);`,
          errorOutput: `Buffer slot overwritten & count corrupted!`,
          correctCode: `put(i); // execute put/get WHILE still holding m!
pthread_cond_signal(&fill);
pthread_mutex_unlock(&m);`,
          explanation: t("চেক ও আপডেটের মাঝখানে লক ছাড়লেই দুটো প্রোডিউসার একই `fill_ptr`-এ লিখে ডেটা নষ্ট করে।", "Always perform the guarded state mutation *before* releasing the mutex."),
        },
        {
          title: t("`signal()` কাজ করছে না দেখে অন্ধভাবে `broadcast()` দিয়ে লুকানো", "Masking a Bug With Blind `broadcast()`"),
          severity: "perf",
          lang: "c",
          incorrectCode: `/* Single CV with 200 worker threads */
pthread_cond_broadcast(&one_cv); // wakes all 200 -> 199 go right back to sleep!`,
          errorOutput: `Thundering herd: CPU burns heavily on futile context switches`,
          correctCode: `/* Split into separate empty_cv & fill_cv and call signal()! */`,
          explanation: t("OSTEP §30.3: কেবল `broadcast()` দিলে প্রোগ্রাম কাজ করলে বুঝবে ডিজাইনে প্রায়ই বাগ আছে — আগে CV আলাদা করো!", "If your code only works when switching `signal` to `broadcast`, inspect whether wait queues are conflated."),
        },
      ],
      advancedDive: {
        heading: t("গভীরে: Gracefully Shutting Down Worker Pools ও Linux Spurious Wakeups", "Deep Dive: Clean Worker Shutdown & Why Spurious Wakeups Happen"),
        intro: t("প্রোডাকশন কোডে বাফার শেষ হলে সব কনজিউমারকে নিরাপদে বের করে আনাটাই আসল পরীক্ষা!", "Real bounded queues also need graceful shutdown without hanging consumers."),
        blocks: [
          {
            title: t("কেন Linux সত্যিই Spurious Wakeup ঘটায়?", "Why Real POSIX Kernels Wake Extra Threads"),
            body: t("মাল্টিকোর Linux `futex` রেস-মুক্ত ও দ্রুত রাখতে গিয়ে কখনো কখনো একটি সিগন্যালে দুটি থ্রেডকে জাগাতে পারে, অথবা POSIX সিগন্যাল (`EINTR`) ঢুকে পড়লে `wait` আগেভাগে ফিরতে পারে [L11]। তাই `while` শুধু তাত্ত্বিক নিয়ম নয় — হার্ড রিয়েলিটি!", "Race optimizations in kernel wait queues and signal delivery mean `pthread_cond_wait()` really can return spuriously [L11]."),
          },
          {
            title: t("`shutdown` / `poison pill` প্যাটার্ন", "Clean Producer–Consumer Shutdown"),
            body: t("কাজ শেষ হলে `closed = true;` সেট করে `pthread_cond_broadcast(&fill_cv)` ডাকো! কনজিউমারের লুপ হবে `while (count == 0 && !closed) wait(&fill_cv, &mtx);` — আর `count == 0 && closed` দেখলেই নিরাপদে লুপ ভেঙে বেরিয়ে আসবে।", "Set `closed = true` under the mutex and `broadcast(&fill_cv)` so drained consumers exit cleanly instead of hanging forever."),
          },
        ],
        checklist: [
          t("আমি প্রতিটি `wait()` এর আগে `while` লুপ দিই, `if` নয়।", "Every `wait()` sits inside a `while` loop."),
          t("আমি `wait()` এবং `signal()`/`broadcast()` দুসময়েই একই মিউটেক্স ধরে রাখি।", "I hold the associated mutex during both `wait()` and `signal()`."),
          t("বিপরীত শর্তের জন্য (producer বনাম consumer) আলাদা CV ব্যবহার করি।", "I use distinct `empty` and `fill` CVs for producer/consumer queues."),
          t("আমি `broadcast()` শুধু Covering Condition বা shutdown-এর জন্য রাখি।", "I reserve `broadcast()` for covering conditions and shutdown."),
        ],
      },
      practicePrompt: {
        title: t("অনুশীলনী: `closed` ফ্ল্যাগসহ Shutdown-Safe Bounded Queue", "Exercise: Add Graceful Shutdown (`closed` Flag) to Bounded Buffer"),
        prompt: t(
          "উপরের C বাফারটিতে `int closed = 0;` যোগ করো যাতে `producer` মোট কয়টি আইটেম দেবে তা `consumer` আগে থেকে না জেনেও সব আইটেম খাওয়া শেষ হলে `close_queue()` সিগন্যালে নিরাপদে বেরিয়ে আসে!",
          "Extend the C bounded buffer with `int closed = 0;` and `close_queue()` (calling `pthread_cond_broadcast(&fill_cv)`) so consumers drain all remaining items and exit cleanly without knowing the item count in advance.",
        ),
        hint: t("`while (count == 0 && !closed)` দিয়ে অপেক্ষা করো; এরপর `if (count == 0 && closed)` হলে `0` (EOF) রিটার্ন করো।", "Wait while `count == 0 && !closed`; only return EOF after checking `count == 0 && closed`."),
        lang: "c",
        sampleSolution: `int buf_try_get(int *out) {
    pthread_mutex_lock(&mtx);
    while (count == 0 && !closed)
        pthread_cond_wait(&fill_cv, &mtx);
    if (count == 0 && closed) {
        pthread_mutex_unlock(&mtx);
        return 0; // drained & closed!
    }
    *out = get();
    pthread_cond_signal(&empty_cv);
    pthread_mutex_unlock(&mtx);
    return 1;
}

void buf_close(void) {
    pthread_mutex_lock(&mtx);
    closed = 1;
    pthread_cond_broadcast(&fill_cv);
    pthread_mutex_unlock(&mtx);
}`,
      },
      extraQuiz: [
        {
          id: "os-t3-l3-q5",
          question: t(
            "একটি C# `Monitor` (`lock`) বা পুরোনো Java `synchronized` ক্লাসে Producer/Consumer বানালে সাধারণত `Pulse()`/`notify()`-এর বদলে `PulseAll()`/`notifyAll()` কেন দেওয়া হয়?",
            "Why do C# `Monitor` and classic Java `synchronized` bounded buffers call `PulseAll()`/`notifyAll()` instead of `Pulse()`/`notify()`?",
          ),
          options: [
            t("কারণ `Pulse()` সবসময় কম্পাইল এরর দেয়", "`Pulse()` fails to compile"),
            t("এটি Mesa semantics-কে Hoare বানিয়ে দেয়", "It converts Mesa into Hoare semantics"),
            t("কারণ প্রতি লক অবজেক্টে মাত্র **১টি wait queue** থাকে — `Pulse()` ভুল দলের থ্রেড জাগিয়ে সবাইকে ঘুম পাড়িয়ে দিতে পারে!", "Because each monitor object exposes only **one** wait queue, so `Pulse()` can wake the wrong role (OSTEP Bug #2)"),
            t("এতে লক দরকার হয় না", "It eliminates locking"),
          ],
          correctIndex: 2,
          explanation: t("OSTEP Appendix D.8 (`34_threads-monitors.pdf` পৃ. ১১–১২): একটি সিঙ্গেল কিউয়ের সীমাবদ্ধতা কাটাতেই `notifyAll()`/`PulseAll()` লাগে (বা Java `Lock.newCondition()` / .NET `Channel<T>`)।", "With only one wait queue per monitor, waking all avoids stranding the opposite role."),
        },
        {
          id: "os-t3-l3-q6",
          question: t(
            "OSTEP Ch 30 HW Q6–Q7: যদি কনজিউমার আইটেমটি কিউ থেকে নিয়ে **লক ছাড়ার *পরে* (`c6`)** ১ সেকেন্ড প্রসেস করে (৩ কনজিউমার, ১ প্রোডিউসার), তাহলে বাফার সাইজ `1` থেকে `3` করলে থ্রুপুটে কী প্রভাব পড়ে?",
            "When 3 consumers sleep for 1 s *after* releasing the lock (`c6`), how does increasing buffer size from `1` to `3` help?",
          ),
          options: [
            t("সবাই আরও ধীর হয়ে যায়", "Makes everything slower"),
            t("প্রোডিউসার একবারে ৩টি আইটেম বাফারে রেখে দিতে পারে বলে ৩ কনজিউমার আরও সহজে ওভারল্যাপ হয়ে কাজ করে ও লক কনটেনশন কমে!", "The producer can stay ahead filling all 3 slots so consumers pick up work concurrently with less blocking"),
            t("ডেডলক হয়", "Triggers deadlock"),
            t("`while` লুপ আর লাগে না", "Eliminates `while`"),
          ],
          correctIndex: 1,
          explanation: t("বড় বাফার প্রোডিউসার ও কনজিউমারকে সময়গতভাবে আলাদা (decouple) করে দেয়, ফলে ধীর প্রসেসিংয়েও পাইপলাইন ভরা থাকে।", "Larger bounded buffers smooth bursty production/consumption and reduce context switches."),
        },
      ],
      nextBridge: {
        text: t(
          "লক আর CV-এর পর এবার Dijkstra-র সেই সর্বগুণসম্পন্ন হাতিয়ার — **Semaphores (`sem_wait`/`sem_post`)**, **Reader-Writer Locks**, **Dining Philosophers**, আর **Zemaphores**!",
          "Meet Dijkstra's Swiss-army synchronization tool next: **Semaphores**, **Reader-Writer Locks**, **Dining Philosophers**, **Thread Throttling**, and **Zemaphores**!",
        ),
        nextSlug: "ostep-semaphores-rwlocks",
        nextTitle: t("Semaphores, RW-Locks ও Dining Philosophers", "Semaphores, RW-Locks & Dining Philosophers"),
      },
    },
  },

  // =========================================================================
  // LESSON 304: ostep-semaphores-rwlocks
  // =========================================================================
  {
    slug: "ostep-semaphores-rwlocks",
    stageId: 2,
    order: 304,
    osCurriculumTier: 3,
    codeMode: "tri-lang",
    title: t(
      "Semaphores, Reader-Writer Locks, Dining Philosophers ও Zemaphores",
      "Semaphores, Reader-Writer Locks, Dining Philosophers & Zemaphores",
    ),
    shortTitle: t("Semaphores ও RW-Locks", "Semaphores & RW-Locks"),
    summary: t(
      "Edsger Dijkstra-র সর্বগুণসম্পন্ন সেমাফোর (`P`/`V` = `sem_wait`/`sem_post`), নেগেটিভ মানের ইনভ্যারিয়েন্ট ও শুরুর মান ঠিক করার সোনার নিয়ম; Bounded Buffer-এ `mutex` কোথায় বসালে **ডেডলক** হয় বনাম সঠিক সমাধান; **Reader-Writer Lock** (writer starvation ও Hill's Law!); **Dining Philosophers** (সাইকেল ভাঙা); **Thread Throttling**; ও লক+CV দিয়ে **Zemaphore** তৈরি।",
      "Dijkstra's versatile semaphore (`P`/`V` = `sem_wait`/`sem_post`), the negative-value invariant and initialization rule, how misplacing `mutex` deadlocks the semaphore bounded buffer, Reader-Writer locks (writer starvation & Hill's Law), Dining Philosophers, thread throttling, and building Zemaphores from locks and CVs.",
    ),
    readMinutes: 25,
    difficulty: "Intermediate",
    prerequisites: ["ostep-condition-variables"],
    whyItMatters: t(
      "একই সাথে সর্বোচ্চ `K`টি ডাটাবেস কানেকশন বা মেমোরি-ভারী কাজ চালু রাখতে (throttling), কিংবা এক সাথে বহু পাঠককে পড়তে দিতে (RW-lock) — সেমাফোর বাস্তব ব্যাকএন্ডের প্রতিদিনের অস্ত্র। আর `mutex` ও `empty`/`full`-এর ক্রম একটু উল্টে গেলেই কীভাবে সার্ভার ডেডলক করে, তা একবার শিখলে আজীবন মনে থাকবে!",
      "Rate-limiting concurrent DB calls or memory-heavy tasks (throttling), allowing concurrent readers with RW-locks, and spotting misplaced semaphore waits are daily backend skills — and classic systems interview staples.",
    ),
    mentalModel: {
      heading: t(
        "সেমাফোর = একটি ইন্টিজার + ঘুমপাড়ানি কিউ: শুরুর মানই নির্ধারণ করে তার পরিচয়!",
        "A Semaphore Is Just an Integer Plus a Sleep Queue — Its Initial Value Defines Its Role",
      ),
      paragraphs: [
        t(
          "Dijkstra-র **Semaphore** (`sem_wait` = ওলন্দাজ `P()`, `sem_post` = `V()`) হলো একটি ইন্টিজার। `sem_wait(&s)` অ্যাটমিকভাবে মান **১ কমায়**, এবং মান **নেগেটিভ** হলে ঘুমিয়ে পড়ে! `sem_post(&s)` মান **১ বাড়ায়**, আর কেউ ঘুমে থাকলে একজনকে জাগায়। চমৎকার ইনভ্যারিয়েন্ট: মান যখন নেগেটিভ (যেমন `-3`), ঠিক তখন **৩টি থ্রেড** অপেক্ষা করছে!",
          "Dijkstra's **semaphore** stores an integer manipulated by two atomic ops: `sem_wait(&s)` (`P()`) decrements it and sleeps if the result is negative; `sem_post(&s)` (`V()`) increments it and wakes one waiter. When negative, its magnitude equals the number of sleeping threads.",
        ),
        t(
          "**শুরুর মানের সোনার নিয়ম (Perry Kivolowitz, OSTEP §31.4 Tip):** জিজ্ঞেস করো *'ইনিশিয়ালাইজ করার ঠিক পরমুহূর্তে কয়টি রিসোর্স বিনামূল্যে দিতে রাজি আছো?'* **লক (Binary Semaphore):** `1` (একজন ঢুকতে পারে!)। **Ordering / Join:** `0` (চাইল্ড শেষ না হওয়া পর্যন্ত কিছু দেওয়ার নেই!)। **Bounded Buffer:** `empty = MAX`, `full = 0`, `mutex = 1`! **Throttling:** `K` (সর্বোচ্চ `K`টি থ্রেড একসাথে ঢুকবে!)।",
          "**Initialization Rule (OSTEP §31.4 Tip):** Ask *'how many resources can be handed out immediately?'* **Binary Lock:** `1`. **Event Ordering / Join:** `0`. **Bounded Buffer:** `empty = MAX`, `full = 0`, `mutex = 1`. **Throttling:** `K`.",
        ),
        t(
          "**Bounded Buffer-এর ক্লাসিক ডেডলক (OSTEP Fig 31.11):** কনজিউমার যদি আগে `sem_wait(&mutex)` ধরে তারপর `sem_wait(&full)`-এ ঘুমিয়ে পড়ে — তাহলে প্রোডিউসার `mutex` না পেয়ে কখনোই `put()` করে `sem_post(&full)` দিতে পারবে না! সমাধান: `mutex` লকের স্কোপ ছোট করে কেবল `put()`/`get()`-কে ঘিরে রাখো (`empty`/`full` ওয়েটের **ভেতরে**!)।",
          "**Classic Semaphore Deadlock (OSTEP Fig 31.11):** Wrapping `sem_wait(&full)` *inside* `sem_wait(&mutex)` lets a consumer fall asleep holding `mutex`, blocking the producer that needs `mutex` to wake it! Fix: acquire `mutex` *after* `empty`/`full` — strictly around `put()` and `get()`.",
        ),
        t(
          "**Reader-Writer Lock, Dining Philosophers ও Zemaphores:** সাধারণ RW-lock-এ **প্রথম পাঠক** `writelock` ধরে আর **শেষ পাঠক** ছাড়ে — কিন্তু একের পর এক পাঠক আসতে থাকলে লেখক চিরতরে **starve** করে (তাছাড়া Hill's Law মনে করায়, জটিল RW-lock প্রায়ই সাধারণ মিউটেক্সের চেয়ে ধীর!)। Dining Philosophers-এ ৫ জনই বাম কাঁটাচামচ তুললে ডেডলক হয় — কেবল **P4** আগে ডান কাঁটাচামচ তুললেই সার্কুলার ওয়েট ভেঙে যায়! আর লক+CV দিয়ে সেমাফোর বানানো (**Zemaphore**) বেশ সহজ — কিন্তু উল্টোটা (সেমাফোর দিয়ে CV বানানো) প্রচণ্ড কঠিন ও বাগ-প্রবণ [B04]!",
          "**RW-Locks, Dining Philosophers & Zemaphores:** Simple RW-locks let the first reader grab `writelock` and the last release it — risking writer starvation (and Hill's Law cautions they often lose to a plain mutex!). Breaking symmetry in Dining Philosophers (`p == 4` grabs right before left) eliminates deadlock. Finally, building a **Zemaphore** out of a lock + CV is clean, whereas implementing CVs from semaphores is notoriously treacherous [B04]!",
        ),
      ],
      analogy: t(
        "একটা সিনেমা হলের প্রবেশদ্বারে `K`টি টিকিট কাউন্টার আছে (সেমাফোর = `K`)। ঢুকলে টিকিট ১ কমে, বেরোলে ১ বাড়ে! `0`-এর নিচে নামলে মানে বাইরে ঠিক ততজন লাইনে দাঁড়িয়ে আছে!",
        "Think of a parking garage gate displaying free spots (`s = K`). Entering decrements `s`; leaving increments `s`. When `s` hits `-3`, exactly three cars are idling at the barrier waiting for spots!",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি `sem_t empty, full, mutex;` Bounded Buffer-এ প্রোডিউসার করেছে: `sem_wait(&mutex); sem_wait(&empty); put(x); sem_post(&full); sem_post(&mutex);` — এবং কনজিউমার করেছে: `sem_wait(&mutex); sem_wait(&full); get(); sem_post(&empty); sem_post(&mutex);`। বাফার খালি অবস্থায় কনজিউমার আগে চললে কী ঘটবে?",
        "With `mutex` placed *outside* `sem_wait(&empty)`/`sem_wait(&full)`, the consumer runs first while the buffer is empty. What happens next?",
      ),
      answer: t(
        "**নিশ্চিত ডেডলক!** কনজিউমার `mutex` `1 → 0` করে নিয়ে `full` (`0 → -1`)-এ ঘুমিয়ে পড়ে। এরপর প্রোডিউসার এসে `sem_wait(&mutex)`-এ (`0 → -1`) আটকে যায় — কনজিউমার অপেক্ষা করছে `full`-এর, প্রোডিউসার অপেক্ষা করছে `mutex`-এর! (OSTEP Fig 31.11)।",
        "**Instant deadlock!** Consumer grabs `mutex`, blocks on `full`, and holds `mutex` while asleep. The producer then blocks on `mutex`, unable to produce and post `full`!",
      ),
    },
    visualizerId: "cv-semaphore-lab",
    visualizerIntro: t(
      "ল্যাবে **Semaphores (`empty`, `full`, `mutex`)** মোডে যাও — আইটেম প্রোডিউস ও কনজিউম করে দেখো `empty`, `full` কাউন্টার কীভাবে উল্টো দিকে নাচে ও কখনো বাফার ওভারফ্লো হতে দেয় না!",
      "Switch the lab to **Semaphores (`empty`, `full`, `mutex`)** mode and watch `empty` and `full` counters mirror every produce/consume step.",
    ),
    codeExample: {
      title: t(
        "সঠিক Semaphore Bounded Buffer: POSIX `sem_t`, Rust `Zemaphore`, ও C# `SemaphoreSlim`",
        "Deadlock-Free Semaphore Bounded Buffer in C (POSIX), Rust (Zemaphore) & C# (`SemaphoreSlim`)",
      ),
      description: t(
        "তিন ভাষাতেই `empty=4`, `full=0`, `mutex=1` — এবং `mutex` সর্বদা `empty`/`full` ওয়েটের **ভেতরে**!",
        "All three languages initialize `empty=4`, `full=0`, `mutex=1` and strictly scope `mutex` inside `empty`/`full`.",
      ),
      c: {
        code: `#include <pthread.h>
#include <semaphore.h>
#include <stdio.h>

#define MAX 4
#define TOTAL 12

static int buf[MAX];
static int fill = 0, use = 0;
static sem_t empty_sem, full_sem, mutex_sem;

static void put(int v) { buf[fill] = v; fill = (fill + 1) % MAX; }
static int  get(void)  { int v = buf[use]; use = (use + 1) % MAX; return v; }

static void *producer(void *arg) {
    (void)arg;
    for (int i = 1; i <= TOTAL; i++) {
        sem_wait(&empty_sem); // 1. Wait for free slot (NO mutex held!)
        sem_wait(&mutex_sem); // 2. Enter tiny critical section
        put(i);
        sem_post(&mutex_sem); // 3. Leave critical section
        sem_post(&full_sem);  // 4. Announce item ready
    }
    return NULL;
}

static void *consumer(void *arg) {
    long *sum = arg;
    for (int i = 0; i < TOTAL; i++) {
        sem_wait(&full_sem);  // 1. Wait for available item (NO mutex held!)
        sem_wait(&mutex_sem); // 2. Enter tiny critical section
        int v = get();
        sem_post(&mutex_sem); // 3. Leave critical section
        sem_post(&empty_sem); // 4. Announce free slot
        *sum += v;
    }
    return NULL;
}

int main(void) {
    sem_init(&empty_sem, 0, MAX);
    sem_init(&full_sem, 0, 0);
    sem_init(&mutex_sem, 0, 1);

    long sum = 0;
    pthread_t p, c;
    pthread_create(&p, NULL, producer, NULL);
    pthread_create(&c, NULL, consumer, &sum);
    pthread_join(p, NULL);
    pthread_join(c, NULL);
    sem_destroy(&empty_sem);
    sem_destroy(&full_sem);
    sem_destroy(&mutex_sem);
    printf("Sum 1..%d = %ld (expected %d)\\n", TOTAL, sum, TOTAL * (TOTAL + 1) / 2);
    return 0;
}`,
        note: t(
          "macOS-এ `sem_init` deprecated (সেখানে `Zem_t` ব্যবহার করো — নিচের `microSteps` দেখো!)। আর `sem_init`'s ২য় আর্গুমেন্ট `0` মানে একই প্রসেসের থ্রেডগুলোর মধ্যে শেয়ারড।",
          "Note: `sem_init` works natively on Linux/POSIX (deprecated on macOS, where OSTEP's `Zem_t` is preferred!). Argument `0` marks the semaphore thread-shared within one process.",
        ),
        runCmd: "gcc -Wall -Wextra -std=c17 -pthread sem_buf.c -o sem_buf && ./sem_buf",
      },
      rust: {
        code: `use std::collections::VecDeque;
use std::sync::{Arc, Condvar, Mutex};
use std::thread;

// OSTEP Fig 31.17 Zemaphore built from Mutex + Condvar (portable on all OSes!)
struct Zemaphore { val: Mutex<usize>, cv: Condvar }
impl Zemaphore {
    fn new(v: usize) -> Self { Self { val: Mutex::new(v), cv: Condvar::new() } }
    fn wait(&self) {
        let mut g = self.val.lock().unwrap();
        while *g == 0 { g = self.cv.wait(g).unwrap(); }
        *g -= 1;
    }
    fn post(&self) {
        let mut g = self.val.lock().unwrap();
        *g += 1;
        self.cv.notify_one();
    }
}

fn main() {
    const MAX: usize = 4;
    const TOTAL: i32 = 12;
    let empty = Arc::new(Zemaphore::new(MAX));
    let full = Arc::new(Zemaphore::new(0));
    let buf = Arc::new(Mutex::new(VecDeque::with_capacity(MAX)));

    let p = {
        let (e, f, b) = (Arc::clone(&empty), Arc::clone(&full), Arc::clone(&buf));
        thread::spawn(move || {
            for i in 1..=TOTAL { e.wait(); b.lock().unwrap().push_back(i); f.post(); }
        })
    };
    let c = {
        let (e, f, b) = (Arc::clone(&empty), Arc::clone(&full), Arc::clone(&buf));
        thread::spawn(move || {
            (0..TOTAL).map(|_| { f.wait(); let v = b.lock().unwrap().pop_front().unwrap(); e.post(); v }).sum::<i32>()
        })
    };
    p.join().unwrap();
    println!("Sum 1..{TOTAL} = {} (expected 78)", c.join().unwrap());
}`,
        note: t(
          "Rust-এর স্ট্যান্ডার্ড লাইব্রেরিতে সরাসরি `Semaphore` নেই — ঠিক OSTEP §31.8-এর `Zemaphore` প্যাটার্নে ১০ লাইনেই তৈরি হয়ে যায়, এবং Linux/macOS/Windows সবখানেই চলে!",
          "Rust's stdlib intentionally omits `Semaphore` — building OSTEP's `Zemaphore` takes 10 portable lines and composes cleanly with `Mutex<VecDeque<_>>`.",
        ),
        runCmd: "rustc -O sem_buf.rs -o sem_buf_rs && ./sem_buf_rs",
      },
      csharp: {
        code: `using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;

const int Max = 4, Total = 12;
var empty = new SemaphoreSlim(initialCount: Max, maxCount: Max);
var full  = new SemaphoreSlim(initialCount: 0, maxCount: Max);
var buf   = new Queue<int>(Max);
object mtx = new();

var producer = Task.Run(() => {
    for (int i = 1; i <= Total; i++) {
        empty.Wait();
        lock (mtx) { buf.Enqueue(i); }
        full.Release();
    }
});

var consumer = Task.Run(() => {
    int sum = 0;
    for (int i = 0; i < Total; i++) {
        full.Wait();
        int v;
        lock (mtx) { v = buf.Dequeue(); }
        empty.Release();
        sum += v;
    }
    return sum;
});

await Task.WhenAll(producer, consumer);
Console.WriteLine($"Sum 1..{Total} = {consumer.Result} (expected 78)");`,
        note: t(
          ".NET-এর **`SemaphoreSlim`** হালকা ইউজার-স্পেস ফাস্টপাথ দেয় এবং **`await empty.WaitAsync()`** দিয়ে async/await থ্রটলিংয়েও দারুণভাবে কাজ করে (অপ্রয়োজনীয় OS থ্রেড ব্লক করে না!)।",
          ".NET's `SemaphoreSlim` supports both sync `Wait()` and non-blocking `await WaitAsync()` — ideal for async concurrency throttling!",
        ),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: t("এক সেমাফোর, চার রূপ", "One Primitive, Four Classic Roles"),
        detail: t(
          "Lock (`init=1`), Ordering (`init=0`), Bounded Buffer (`empty=MAX, full=0, mutex=1`), এবং Throttling (`init=K`)।",
          "Initialize to `1` (mutex), `0` (ordering), `MAX`/`0` (bounded buffer), or `K` (admission throttling).",
        ),
      },
      {
        title: t("`mutex` রাখো `empty`/`full`-এর ভেতরে", "Keep `mutex` Tightly Inside `empty`/`full`"),
        detail: t(
          "কখনোই `mutex` ধরে `sem_wait(&full)` বা `sem_wait(&empty)`-এ ঘুমাবে না — নিশ্চিত ডেডলক!",
          "Sleeping on `empty`/`full` while holding `mutex` guarantees deadlock.",
        ),
      },
      {
        title: t("RW-Lock-এ Writer Starvation ও Hill's Law", "RW-Locks Risk Writer Starvation & Overhead"),
        detail: t(
          "প্রথম রিডার `writelock` নিলে অবিরাম রিডারে রাইটার অনাহারে থাকে। আর বেশি রিডার-কনটেনশন না থাকলে সাধারণ মিউটেক্সই দ্রুত!",
          "Continuous readers can starve waiting writers; Hill's Law reminds us plain mutexes often outperform RW-locks.",
        ),
      },
      {
        title: t("Lampson's Caution: অতিরিক্ত জেনারেলাইজেশন!", "Don't Over-Generalize Semaphores"),
        detail: t(
          "লক+CV দিয়ে সেমাফোর (Zemaphore) বানানো সহজ, কিন্তু সেমাফোর দিয়ে CV বানানো ভীষণ বাগ-প্রবণ [B04]!",
          "Building semaphores from locks+CVs is trivial; building CVs from semaphores is notoriously subtle [B04].",
        ),
      },
    ],
    tradeoffs: [
      {
        label: t("Native Semaphore", "Native Semaphore"),
        c: t("POSIX `sem_t` (`sem_init` / Linux)", "POSIX `sem_t` (`sem_init` / Linux)"),
        rust: t("কাস্টম `Zemaphore` বা `tokio::sync::Semaphore`", "Custom `Zemaphore` or `tokio::sync::Semaphore`"),
        csharp: t("`SemaphoreSlim` (`WaitAsync` সহ!)", "`SemaphoreSlim` (with `WaitAsync`!)"),
      },
      {
        label: t("RW-Lock", "Reader-Writer Lock"),
        c: t("`pthread_rwlock_t`", "`pthread_rwlock_t`"),
        rust: t("`std::sync::RwLock<T>`", "`std::sync::RwLock<T>`"),
        csharp: t("`ReaderWriterLockSlim`", "`ReaderWriterLockSlim`"),
      },
      {
        label: t("Async Throttling", "Async Admission Control"),
        c: t("থ্রেড পুল + `sem_t` / eventfd", "Worker pool + `sem_t` / eventfd"),
        rust: t("`tokio::sync::Semaphore::acquire()`", "`tokio::sync::Semaphore::acquire()`"),
        csharp: t("`await sem.WaitAsync()`", "`await sem.WaitAsync()`"),
      },
    ],
    quiz: [
      {
        id: "os-t3-l4-q1",
        question: t(
          "একটি সেমাফোর `s` শুরু করা হলো `5` দিয়ে। এরপর পরপর ৮টি থ্রেড `sem_wait(&s)` ডাকল (কোনো `sem_post` এখনো হয়নি)। এখন `s`-এর তাত্ত্বিক মান (Dijkstra সংজ্ঞা অনুযায়ী) কত এবং কয়টি থ্রেড ঘুমাচ্ছে?",
          "A Dijkstra semaphore starts at `5`. Eight threads call `sem_wait(&s)` with no `sem_post()`. What is `s` and how many threads sleep?",
        ),
        options: [
          t("`s = -3`, **৩টি থ্রেড ঘুমাচ্ছে**", "`s = -3`, **3 sleeping**"),
          t("`s = 0`, ৩টি থ্রেড ঘুমাচ্ছে", "`s = 0`, 3 sleeping"),
          t("`s = -8`, ৮টি থ্রেড ঘুমাচ্ছে", "`s = -8`, 8 sleeping"),
          t("`s = 5`, কোনো থ্রেড ঘুমায়নি", "`s = 5`, 0 sleeping"),
        ],
        correctIndex: 0,
        explanation: t("OSTEP §31.1: `5 - 8 = -3`; নেগেটিভ মানের পরম মানই অপেক্ষমাণ থ্রেডের সংখ্যা!", "When negative, the absolute value of Dijkstra's semaphore equals the exact waiter count."),
      },
      {
        id: "os-t3-l4-q2",
        question: t(
          "একটি প্যারেন্ট থ্রেড সেমাফোর `s` ব্যবহার করে চাইল্ড থ্রেডের শেষ হওয়ার অপেক্ষা করতে চায় (ordering/join, OSTEP Fig 31.6)। `sem_init(&s, 0, X)`-এ `X`-এর মান কত হবে?",
          "Using a semaphore solely to make a parent wait for a child (OSTEP Fig 31.6), what must `X` be in `sem_init(&s, 0, X)`?",
        ),
        options: [
          t("`1`", "`1`"),
          t("`2`", "`2`"),
          t("`-1`", "`-1`"),
          t("`0`", "`0`"),
        ],
        correctIndex: 3,
        explanation: t("চাইল্ড শেষ না হওয়া পর্যন্ত কোনো 'সম্পদ' তৈরি হয়নি; `X = 0` হলে প্যারেন্ট আগে এলে ঘুমায়, চাইল্ড আগে শেষ করলে `0 → 1` হয় ও প্যারেন্ট না ঘুমিয়েই চলে যায়!", "Start at `0` so the parent blocks if arriving early, or consumes the posted token immediately if arriving late."),
      },
      {
        id: "os-t3-l4-q3",
        question: t(
          "Dining Philosophers (OSTEP §31.6)-এ ৫ জন দার্শনিকই যদি আগে `left(p)` তারপর `right(p)` কাঁটাচামচ তোলে, কী ঘটে এবং Dijkstra কীভাবে তা সমাধান করেন?",
          "In Dining Philosophers (OSTEP Fig 31.15–31.16), why does everyone grabbing `left(p)` then `right(p)` deadlock, and how does Dijkstra fix it?",
        ),
        options: [
          t("খাবার দ্রুত শেষ হয়ে যায়; সমাধান: কাঁটাচামচ ১০টি করা", "Food runs out; fix by doubling forks"),
          t("কেবল `p == 0` খাবার পায়", "Only `p == 0` eats"),
          t("৫ জনই বাম কাঁটাচামচ তুলে ডানের অপেক্ষায় চিরতরে আটকে থাকে; সমাধান: **অন্তত একজন (যেমন `p == 4`) আগে `right` তারপর `left` তুলবে**, ফলে সাইকেল ভেঙে যায়!", "All 5 hold their left fork waiting for the right; fix by reversing one philosopher (`p == 4` takes `right` first) to break the cycle!"),
          t("`sem_post` না করলেই ঠিক হয়", "Skip `sem_post`"),
        ],
        correctIndex: 2,
        explanation: t("OSTEP Fig 31.16: একজনের ক্রম উল্টে দিলেই **Circular Wait** শর্তটি চিরতরে অসম্ভব হয়ে পড়ে!", "Reversing fork acquisition order for one philosopher breaks circular wait permanently."),
      },
      {
        id: "os-t3-l4-q4",
        question: t(
          "OSTEP Fig 31.13-এর সহজ Reader-Writer Lock-এ সবচেয়ে বড় ফেয়ারনেস সমস্যা কী?",
          "What major fairness flaw exists in OSTEP Fig 31.13's basic Reader-Writer Lock?",
        ),
        options: [
          t("দুটি রিডার একসাথে পড়তে পারে না", "Two readers cannot read concurrently"),
          t("নতুন রিডাররা একের পর এক আসতে থাকলে `readers` কখনোই `0` হয় না — ফলে অপেক্ষমাণ **writer চিরতরে starve করে!**", "A steady stream of arriving readers keeps `readers > 0`, **starving waiting writers indefinitely!**"),
          t("রাইটাররা কখনোই লক ছাড়তে পারে না", "Writers can never release the lock"),
          t("এটি মেমোরি লিক করে", "It leaks heap memory"),
        ],
        correctIndex: 1,
        explanation: t("সমাধান: কোনো writer অপেক্ষা করলে নতুন reader-দের একটি 'turnstile' গেটে আটকে রাখা — নইলে writer অনাহারে মরে।", "Add a turnstile so new readers queue behind a waiting writer instead of barging ahead forever."),
      },
    ],
    furtherReading: [
      {
        title: "Operating Systems: Three Easy Pieces (OSTEP)",
        author: "Remzi H. Arpaci-Dusseau & Andrea C. Arpaci-Dusseau",
        section: t(
          "Ch 31: Semaphores — §31.1–31.9 ও Homework (বই পৃ. ৩৯১–৪১০; PDF `31_threads-sema.pdf` পৃ. ১–২০)",
          "Ch 31: Semaphores — §31.1–31.9 & Homework (book pp. 391–410; PDF `31_threads-sema.pdf` pp. 1–20)",
        ),
        isFree: true,
        url: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
      },
      {
        title: "The Little Book of Semaphores",
        author: "Allen B. Downey",
        section: t("OSTEP `31_threads-sema.pdf` পৃ. ১৭, ১৯ [D08] — Rendezvous, Barrier ও ক্লাসিক পাজল", "Free companion book cited as [D08] in OSTEP `31_threads-sema.pdf` pp. 17, 19"),
        isFree: true,
        url: "https://greenteapress.com/wp/semaphores/",
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে: ৫টি সেমাফোর শব্দ", "Before You Start: 5 Semaphore Terms"),
        intro: t("`P`/`V` থেকে `Zemaphore` পর্যন্ত পাঁচটি মূল ধারণা।", "Five essentials from Dijkstra to modern runtimes."),
        terms: [
          { term: "P() / sem_wait()", meaning: t("ওলন্দাজ *prolaag* (try+decrease): মান ১ কমায়, নেগেটিভ হলে ঘুমায়।", "Decrements semaphore; blocks when value drops below 0.") },
          { term: "V() / sem_post()", meaning: t("ওলন্দাজ *verhoog* (increase): মান ১ বাড়ায়, কেউ ঘুমে থাকলে জাগায়।", "Increments semaphore; wakes one blocked thread if waiting.") },
          { term: "Binary Semaphore", meaning: t("`init=1` সেমাফোর যা সাধারণ মিউটেক্স/লকের মতো কাজ করে।", "Semaphore initialized to `1`, acting as a mutual-exclusion lock.") },
          { term: "Thread Throttling", meaning: t("`init=K` দিয়ে একসাথে সর্বোচ্চ `K`টি থ্রেডকে মেমোরি-ভারী অংশে ঢুকতে দেওয়া (admission control)।", "Bounding concurrency to `K` threads to prevent RAM exhaustion/thrashing.") },
          { term: "Zemaphore", meaning: t("লক + CV + কাউন্টার দিয়ে তৈরি সেমাফোর (মান কখনো `< 0` হয় না — Linux স্টাইল!)।", "OSTEP's portable semaphore built on mutex + CV + integer.") },
        ],
      },
      naiveExample: {
        heading: t("নাইভ কোড: `MAX = 10`-এ `mutex` বাদ দেওয়া!", "Naive Code: OSTEP Fig 31.10 Without `mutex`"),
        intro: t("`MAX = 1` হলে `mutex` ছাড়াই চলে, কিন্তু `MAX = 10`-এ দুটি প্রোডিউসার একসাথে ঢুকলেই বাফার ধ্বংস!", "Works with `MAX = 1`, yet silently overwrites slots as soon as `MAX > 1` with multiple producers!"),
        lang: "c",
        code: `void *producer(void *arg) {
    for (int i = 0; i < loops; i++) {
        sem_wait(&empty);
        buf[fill] = i;              // Pa writes buf[0], gets preempted!
        fill = (fill + 1) % MAX;    // Pb ALSO writes buf[0] -> OVERWRITE!
        sem_post(&full);
    }
    return NULL;
}`,
        output: `Item from Pa silently overwritten; duplicate/garbage slots consumed!`,
        whyItFailed: [
          t("`empty = 10` থাকায় দুজন প্রোডিউসার একসাথেই `sem_wait(&empty)` পার হয়ে যায়।", "With `MAX > 1`, multiple producers enter `put()` simultaneously."),
          t("`buf[fill] = i` ও `fill++` ক্রিটিকাল সেকশন — একে `mutex` সেমাফোর দিয়ে ঘিরতেই হবে!", "Updating `buf[fill]` and `fill` must be protected by a binary `mutex` semaphore."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: সেমাফোর লক (`init=1`) ও Ordering (`init=0`)", "Step 1: Mutex (`1`) vs Ordering (`0`)"),
          explain: t("একই API, কিন্তু `init` মান বদলালেই আচরণ পুরো পাল্টে যায়!", "One single primitive plays two completely different roles:"),
          lang: "c",
          code: `sem_t lock, done;
sem_init(&lock, 0, 1); // 1 token available -> mutual exclusion
sem_init(&done, 0, 0); // 0 tokens available -> wait until child posts!`,
          output: `lock: wait->enter->post | done: parent wait() blocks until child post()`,
          breakdown: [
            t("চাইল্ড আগে `sem_post(&done)` ডাকলে মান `0 → 1` হয়, তাই প্যারেন্ট পরে এসে সাথে সাথেই পার হয় (কোনো lost wakeup নেই!)।", "Unlike CVs, semaphores remember past `post()` calls via their counter!"),
          ],
        },
        {
          stepTitle: t("ধাপ ২: Dining Philosophers সমাধান (OSTEP Fig 31.16)", "Step 2: Breaking the Cycle at Philosopher 4"),
          explain: t("সবাই বাম-তারপর-ডান তোলে, কেবল `p == 4` তোলে ডান-তারপর-বাম!", "Asymmetry breaks the wait-for cycle cleanly:"),
          lang: "c",
          code: `static void get_forks(int p) {
    int l = p, r = (p + 1) % 5;
    if (p == 4) { sem_wait(&forks[r]); sem_wait(&forks[l]); }
    else        { sem_wait(&forks[l]); sem_wait(&forks[r]); }
}`,
          output: `Zero deadlock across all interleavings; up to 2 philosophers eat simultaneously!`,
          breakdown: [
            t("এটি আসলে **lock ordering**! সবসময় ছোট ইনডেক্সের কাঁটাচামচ আগে নেওয়া (`min(l, r)` তারপর `max(l, r)`) ঠিক একই জিনিস করে।", "Notice `p == 4` always grabs fork `0` before fork `4` — total ascending lock ordering!"),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: Thread Throttling (`init = K`)", "Step 3: Preventing Memory Thrashing With `init = K`"),
          explain: t("১০০০টি থ্রেড তৈরি করলেও ভারী মেমোরি অংশে একসাথে কেবল `4`টি ঢুকবে!", "Cap active heavy workers at `K = 4` so RAM never swaps:"),
          lang: "c",
          code: `sem_t mem_gate;
sem_init(&mem_gate, 0, 4); // admit at most 4 heavy workers at once
void run_heavy_job(void) {
    sem_wait(&mem_gate);
    /* allocate 500 MB workspace and crunch */
    sem_post(&mem_gate);
}`,
          output: `Peak RAM capped at 4 × 500 MB = 2 GB instead of 500 GB thrashing!`,
          breakdown: [
            t("প্রোডাকশন ওয়েব সার্ভারে DB কানেকশন পুল বা LLM রিকোয়েস্ট লিমিটার ঠিক এইভাবেই কাজ করে।", "Connection pools and concurrency limiters are direct real-world throttles."),
          ],
        },
      ],
      symbolWarning: {
        title: t("সেমাফোর চিহ্ন সতর্কতা", "Semaphore Traps"),
        items: [
          { symbol: "sem_wait(mutex) first", context: t("Bounded Buffer", "Bounded Buffer"), meaning: t("ডেডলক! আগে `empty`/`full`, তারপর `mutex`।", "Deadlocks immediately if buffer is empty or full!") },
          { symbol: "pshared = 0", context: t("`sem_init(&s, 0, val)`", "`sem_init` 2nd arg"), meaning: t("`0` = একই প্রসেসের থ্রেডের জন্য; `!= 0` = shared memory-র মাধ্যমে আলাদা প্রসেসের জন্য।", "`0` shares across threads; non-zero shares across processes via shared memory.") },
          { symbol: "sem_wait() == -1", context: t("সিগন্যাল ইন্টারাপ্ট (`EINTR`)", "Signal interruption"), meaning: t("`sem_wait` `EINTR` দিলে রি-ট্রাই লুপ চালাও!", "Wrap `sem_wait()` in an `EINTR` retry loop in signal-heavy POSIX apps.") },
        ],
      },
      expressionInspector: [
        { expr: "sem_init(&empty, 0, MAX)", type: "int", value: "MAX free slots", explanation: t("প্রোডিউসার শুরুতেই `MAX` বার না থেমে লিখতে পারে।", "Allows `MAX` items to be produced before blocking.") },
        { expr: "sem_wait(&s) /* when s == 0 */", type: "block", value: "s = -1", explanation: t("মান নেগেটিভ হলে থ্রেড স্লিপ কিউতে চলে যায়।", "Sleeps until another thread calls `sem_post(&s)`.") },
        { expr: "rw->readers == 1", type: "bool", value: "first reader", explanation: t("প্রথম পাঠক লেখকদের আটকাতে `writelock` ধরে।", "First entering reader locks out writers.") },
      ],
      traps: [
        {
          title: t("`sem_post()` অন্য থ্রেড থেকে করে ভুল করে মিউটেক্সের মতো ব্যবহার", "Using Non-Binary Semaphore Where Ownership Matters"),
          severity: "crash",
          lang: "c",
          incorrectCode: `/* Thread A waits, Thread B accidentally calls sem_post(&mutex) twice! */
sem_post(&mutex); // mutex climbs from 1 -> 2! TWO threads enter CS!`,
          errorOutput: `Mutual exclusion silently broken — two threads execute critical section together`,
          correctCode: `/* Use pthread_mutex_t for mutual exclusion (enforces owner & max=1)! */`,
          explanation: t("সাধারণ `pthread_mutex_t` মালিকানা ট্র্যাক করে; কিন্তু সেমাফোর যেকোনো থ্রেড `post()` করতে পারে বলে এক্সট্রা পোস্টে কাউন্ট `2` হয়ে যায়!", "A stray `sem_post()` pushes a binary semaphore to `2`, admitting two threads at once. Prefer real mutexes for locks."),
        },
        {
          title: t("`sem_wait(&mutex)` এর ভেতরে `sem_wait(&empty)`/`full`", "Acquiring `mutex` Before `empty`/`full`"),
          severity: "crash",
          lang: "c",
          incorrectCode: `sem_wait(&mutex);
sem_wait(&full); // DEADLOCK when buffer is empty!`,
          errorOutput: `Both producer and consumer freeze forever`,
          correctCode: `sem_wait(&full);
sem_wait(&mutex);`,
          explanation: t("সবসময় আগে রিসোর্স-অপেক্ষা (`empty`/`full`), পরে শর্ট ক্রিটিকাল সেকশন লক (`mutex`)!", "Always wait on the counting semaphore *outside* the mutex."),
        },
        {
          title: t("অন্ধভাবে RW-Lock বেছে পারফরম্যান্স হারানো (Hill's Law)", "Assuming RW-Locks Are Always Faster Than Mutexes"),
          severity: "perf",
          lang: "c",
          incorrectCode: `/* Tiny 5-nanosecond hash lookup guarded by heavy pthread_rwlock_t */`,
          errorOutput: `Slower under 8-core reads due to cache-line writes on readers counter!`,
          correctCode: `/* Benchmark plain pthread_mutex_t first; use RCU/seqlock for extreme read-heavy hot paths */`,
          explanation: t("OSTEP §31.5 cites [CB08]: RW-lock-এ প্রতিটা রিডার `readers++` লিখে ক্যাশ লাইন ডার্টি করে — তাই ছোট ক্রিটিকাল সেকশনে সাধারণ মিউটেক্সই জেতে!", "Every read-lock acquire still writes to a shared reader counter, bouncing cache lines across cores!"),
        },
      ],
      advancedDive: {
        heading: t("গভীরে: `Zemaphore` বনাম Pure Semaphore এবং CV-from-Semaphore ট্র্যাপ", "Deep Dive: Zemaphores & Birrell's Warning"),
        intro: t("লক, CV ও সেমাফোর — এদের সম্পর্কটা একেবারে সিমেট্রিক নয়!", "Locks+CVs cleanly build semaphores, not the other way around."),
        blocks: [
          {
            title: t("কেন Andrew Birrell সতর্ক করেছিলেন [B04]?", "Why Building CVs From Semaphores Is Brutally Hard"),
            body: t("সেমাফোর দিয়ে CV বানাতে গেলে `release mutex + sleep` কাজটাকে অ্যাটমিক করতে হয় এবং `signal()` যেন ভবিষ্যতের ওয়েটারের জন্য স্টিকি টোকেন জমা না রাখে (CV stateless!) তা সামলাতে গিয়ে মাইক্রোসফটের অভিজ্ঞ গবেষকরাও একাধিকবার বাগ করে ফেলেছিলেন [B04]! তাই `Zem_t` সহজ হলেও `CV-on-sem` কখনো প্রোডাকশনে নিজে লেখো না।", "Even top concurrency researchers hit subtle wakeup races implementing stateless CVs atop stateful semaphores [B04]."),
          },
          {
            title: t("macOS / Portable C কোডে `sem_init`", "Portability Note: Linux vs macOS"),
            body: t("Linux-এ `sem_init()` পূর্ণ সমর্থিত, কিন্তু macOS-এ তা deprecated ও `-1` (`ENOSYS`) দেয়! ক্রস-প্ল্যাটফর্ম C-তে `sem_open()` (named) অথবা OSTEP Fig 31.17-এর `Zem_t` ব্যবহার করো।", "macOS stubs out unnamed `sem_init()`; use named `sem_open()` or `Zem_t` for portable C."),
          },
        ],
        checklist: [
          t("আমি সেমাফোরের শুরুর মান (`1`, `0`, `MAX`, `K`) যুক্তি দিয়ে ঠিক করতে পারি।", "I pick initial semaphore counts by asking how many resources start free."),
          t("আমি `mutex` সেমাফোর সবসময় `empty`/`full`-এর ভেতরে রাখি।", "I always place `mutex` strictly inside `empty`/`full` waits."),
          t("আমি Dining Philosophers-এর সাইকেল ভাঙা ও RW-lock-এর writer starvation সমাধান জানি।", "I can explain breaking Dining Philosophers' cycle and writer starvation."),
          t("আমি ছোট ক্রিটিকাল সেকশনে RW-lock নেওয়ার আগে সাধারণ মিউটেক্সের সাথে বেঞ্চমার্ক করি।", "I benchmark plain mutexes before introducing RW-locks."),
        ],
      },
      practicePrompt: {
        title: t("অনুশীলনী: ২-থ্রেড Rendezvous (`sem_t` দিয়ে)", "Exercise: Implement a Two-Thread Rendezvous"),
        prompt: t(
          "OSTEP Ch 31 HW Q2: দুটি থ্রেড `A` ও `B` তৈরি করো। দুজনেরই দুটি কাজ: `A1(); A2();` এবং `B1(); B2();`। দুটি সেমাফোর (`aArrived = 0`, `bArrived = 0`) দিয়ে নিশ্চিত করো যে `A1` ও `B1` দুটোই শেষ না হওয়া পর্যন্ত কেউই `A2` বা `B2`-তে ঢুকতে পারবে না (ডেডলক ছাড়া!)।",
          "OSTEP Ch 31 HW Q2: synchronize threads A and B using two semaphores (`aArrived = 0`, `bArrived = 0`) so both finish `A1`/`B1` before *either* proceeds to `A2`/`B2` — without deadlocking!",
        ),
        hint: t("উভয়েই আগে `post` করো তারপর অন্যজনের জন্য `wait` করো! (উল্টো করলে কী হবে ভেবে দেখো?)", "Post your arrival *before* waiting on the partner's semaphore!"),
        lang: "c",
        sampleSolution: `#include <pthread.h>
#include <semaphore.h>
#include <stdio.h>

static sem_t aArrived, bArrived;

static void *threadA(void *arg) {
    (void)arg;
    puts("A1");
    sem_post(&aArrived);  // signal before waiting -> NO deadlock!
    sem_wait(&bArrived);
    puts("A2");
    return NULL;
}
static void *threadB(void *arg) {
    (void)arg;
    puts("B1");
    sem_post(&bArrived);
    sem_wait(&aArrived);
    puts("B2");
    return NULL;
}
int main(void) {
    sem_init(&aArrived, 0, 0);
    sem_init(&bArrived, 0, 0);
    pthread_t a, b;
    pthread_create(&a, NULL, threadA, NULL);
    pthread_create(&b, NULL, threadB, NULL);
    pthread_join(a, NULL); pthread_join(b, NULL);
    return 0;
}`,
      },
      extraQuiz: [
        {
          id: "os-t3-l4-q5",
          question: t(
            "Rendezvous পাজলে যদি থ্রেড A ও থ্রেড B দুজনই `sem_post` করার *আগে* `sem_wait` করে বসে, কী ঘটবে?",
            "In the Rendezvous problem, what happens if both threads call `sem_wait()` *before* `sem_post()`?",
          ),
          options: [
            t("উভয় সেমাফোর `0` থাকায় দুজনই একে অপরের অপেক্ষায় **ডেডলক** করবে!", "Both block forever waiting for each other's post — instant **deadlock**!"),
            t("সঠিক অর্ডারে `A1, B1, A2, B2` আসবে", "Works cleanly"),
            t("`A2` আগে চলবে", "`A2` runs first"),
            t("`sem_wait` `-1` ফেরত দেবে", "`sem_wait` returns `-1` immediately"),
          ],
          correctIndex: 0,
          explanation: t("সবসময় আগে নিজের পৌঁছানো ঘোষণা (`post`) করো, তারপর অন্যজনের জন্য অপেক্ষা (`wait`)!", "Both `aArrived` and `bArrived` start at `0`, so waiting first creates a 2-thread circular wait."),
        },
        {
          id: "os-t3-l4-q6",
          question: t(
            "OSTEP §31.7: একটি সার্ভারে ৫০০টি থ্রেড আছে এবং প্রতিটি থ্রেডের একটি অংশে ২০০ MB RAM লাগে, কিন্তু মেশিনে RAM মাত্র ২ GB। কোন সেমাফোর মান থ্র্যাশিং (thrashing) ঠেকাবে?",
            "500 threads each need 200 MB inside a hot memory phase on a 2 GB machine (OSTEP §31.7). Which semaphore init safely throttles RAM below 1.6 GB?",
          ),
          options: [
            t("`sem_init(&s, 0, 500)`", "`500`"),
            t("`sem_init(&s, 0, 1000)`", "`1000`"),
            t("`sem_init(&s, 0, 0)`", "`0`"),
            t("`sem_init(&s, 0, 8)` (সর্বোচ্চ ৮×২০০ MB = ১.৬ GB)", "`8` (at most 8 × 200 MB = 1.6 GB)"),
          ],
          correctIndex: 3,
          explanation: t("`init = 8` দিলে একসাথে সর্বোচ্চ ৮টি থ্রেড ঐ অংশে ঢুকতে পারবে — বাকি RAM OS ও অন্যান্য কাজের জন্য নিরাপদ থাকবে।", "Admission control via `K = 8` caps active memory footprint safely below physical RAM."),
        },
      ],
      nextBridge: {
        text: t(
          "এখন আমরা বাস্তব দুনিয়ার কনকারেন্সি বাগের পোস্টমর্টেম করব — MySQL, Apache ও Mozilla-র ১০৫টি আসল বাগ (Lu et al.) এবং Coffman-এর ৪টি ডেডলক শর্ত ভাঙার সব কৌশল!",
          "Next, dissect 105 real-world bugs from MySQL, Apache, and Mozilla (Lu et al.): atomicity/order violations, Coffman's 4 deadlock conditions, lock ordering, `trylock`, and lock-free CAS!",
        ),
        nextSlug: "ostep-concurrency-bugs-triage",
        nextTitle: t("Concurrency Bugs ও Deadlock Triage", "Concurrency Bugs & Deadlocks"),
      },
    },
  },

  // =========================================================================
  // LESSON 305: ostep-concurrency-bugs-triage
  // =========================================================================
  {
    slug: "ostep-concurrency-bugs-triage",
    stageId: 2,
    order: 305,
    osCurriculumTier: 3,
    codeMode: "tri-lang",
    title: t(
      "বাস্তব Concurrency Bugs: Atomicity/Order Violation, Deadlock ও Lock-Free CAS",
      "Real-World Concurrency Bugs: Atomicity & Order Violations, Deadlock & Lock-Free CAS",
    ),
    shortTitle: t("Concurrency Bugs ও Deadlock", "Concurrency Bugs & Deadlock"),
    summary: t(
      "Lu et al. (ASPLOS '08)-এর MySQL, Apache, Mozilla ও OpenOffice-এর ১০৫টি বাস্তব বাগের গবেষণা: ৭৪টি non-deadlock (৯৭%-ই Atomicity ও Order violation!) এবং ৩১টি deadlock। Coffman-এর ৪টি শর্ত ভেঙে ডেডলক প্রতিরোধ — Lock Address Ordering, Prevention Lock, `trylock` (livelock ফাঁদ!), ও Lock-Free CAS — সাথে Banker's Algorithm, Detect & Recover ও Tom West's Law।",
      "Lu et al.'s study of 105 real bugs across MySQL, Apache, Mozilla, and OpenOffice: 74 non-deadlock (97% atomicity or order violations!) and 31 deadlocks. Breaking all 4 Coffman deadlock conditions via lock-address ordering, prevention locks, `trylock` (+ livelock risk), and lock-free CAS — plus avoidance, detection/recovery, and Tom West's Law.",
    ),
    readMinutes: 24,
    difficulty: "Advanced",
    prerequisites: ["ostep-semaphores-rwlocks", "locks-deadlock-event-loop"],
    whyItMatters: t(
      "সবচেয়ে বেশি প্রোডাকশন ক্র্যাশ ডেডলক নয় — বরং Atomicity আর Order violation! আর লক নেওয়ার ক্রম একটু এলোমেলো হলেই `v1.AddAll(v2)`-এর মতো নিরীহ API-ও পুরো সার্ভিস চিরতরে হ্যাং করে দিতে পারে। এই বাগ-প্যাটার্নগুলো চিনলে কোড রিভিউয়ের সময়ই বিপদ ধরতে পারবে।",
      "Over 70% of real concurrency bugs aren't deadlocks at all — they are atomicity and order violations! Recognizing these exact signatures during code review catches catastrophic Heisenbugs before they reach production.",
    ),
    mentalModel: {
      heading: t(
        "১০৫টি আসল বাগের পোস্টমর্টেম: ৭০% অ-ডেডলক, ৩০% ডেডলক — আর সবারই আছে পরিষ্কার ওষুধ!",
        "105 Real-World Bugs: 70% Non-Deadlock, 30% Deadlock — Each With a Proven Cure",
      ),
      paragraphs: [
        t(
          "**Lu et al. গবেষণা (OSTEP Fig 32.1):** MySQL (14+9), Apache (13+4), Mozilla (41+16), OpenOffice (6+2) — মোট **১০৫টি** আসল বাগের মধ্যে **৭৪টিই non-deadlock**, মাত্র **৩১টি deadlock**! আরও চমকপ্রদ তথ্য: non-deadlock বাগের **৯৭%** মাত্র দুটি ধরনে পড়ে — **Atomicity Violation** (একসাথে চলার কথা ছিল, মাঝখানে আরেক থ্রেড ঢুকে পড়েছে; যেমন MySQL-এ `if (thd->proc_info) fputs(thd->proc_info)` বনাম `thd->proc_info = NULL` — সমাধান: **mutex!**) এবং **Order Violation** (`A` সবসময় `B`-র আগে চলার কথা ছিল কিন্তু `B` আগে চলে গেছে; যেমন Mozilla-র `mThread->State` — সমাধান: **CV বা Semaphore!**)।",
          "**Lu et al. (OSTEP Fig 32.1):** Across 105 bugs, **74** were non-deadlock and **31** were deadlocks. Of the non-deadlock bugs, **97%** split cleanly into **Atomicity Violations** (fix: mutex!) like MySQL's `proc_info` NULL dereference, and **Order Violations** (fix: CV/semaphore!) like Mozilla reading `mThread->State` before creation finished.",
        ),
        t(
          "**ডেডলক ও Coffman-এর ৪টি শর্ত (OSTEP §32.3):** (১) **Mutual Exclusion**, (২) **Hold-and-Wait**, (৩) **No Preemption**, (৪) **Circular Wait**। যেকোনো **একটি** শর্ত ভাঙলেই ডেডলক গাণিতিকভাবে অসম্ভব!",
          "**Coffman's 4 Conditions:** Mutual Exclusion, Hold-and-Wait, No Preemption, and Circular Wait. Break *any single one* and deadlock becomes mathematically impossible!",
        ),
        t(
          "**৪টি প্রতিরোধ কৌশল:** (ক) **Circular Wait ভাঙা (সবচেয়ে ব্যবহারিক!):** টোটাল বা পার্শিয়াল **lock ordering** — যেমন দুটি অ্যাকাউন্ট বা ভেক্টরের মেমোরি ঠিকানা দেখে সবসময় ছোট→বড় (`m1 < m2`) বা বড়→ছোট অর্ডারে লক নাও! (Linux `mm/filemap.c`-এ এমন ১০টি গ্রুপের পার্শিয়াল অর্ডার লেখা আছে!) (খ) **Hold-and-Wait ভাঙা:** গ্লোবাল `prevention` লক ধরে একসাথে সব লক নেওয়া (প্যারালালিজম কমে যায়)। (গ) **No Preemption ভাঙা:** `pthread_mutex_trylock()` ব্যর্থ হলে আগের লক ছেড়ে আবার চেষ্টা করা (সাবধান: **livelock** হতে পারে — random backoff দাও!)। (ঘ) **Mutual Exclusion ভাঙা:** লক বাদ দিয়ে হার্ডওয়্যার **CAS** দিয়ে **lock-free** অপারেশন!",
          "**Practical Cures:** (a) **Break Circular Wait** with total/partial **lock ordering** (e.g., sorting lock pointers by address, like Linux `filemap.c`!); (b) **Break Hold-and-Wait** with a global acquisition lock (hurts concurrency); (c) **Break No Preemption** with `trylock` + release + randomized backoff (beware **livelock**!); (d) **Break Mutual Exclusion** via **lock-free CAS** loops!",
        ),
        t(
          "**Avoidance, Detect-and-Recover ও Tom West's Law:** Banker's Algorithm-এর মতো scheduling-ভিত্তিক avoidance কেবল সীমিত embedded সিস্টেমে চলে। অন্যদিকে ডাটাবেস সিস্টেমগুলো ডেডলক হলে হতে দেয়, তারপর পিরিয়ডিক্যালি **cycle detector** চালিয়ে একটি ট্রানজ্যাকশন রোলব্যাক করে! যেমন Tom West বলেন: *'Not everything worth doing is worth doing well'* — স্পেস শাটল না হলে বিরল ডেডলকের জন্য অতিরিক্ত জটিলতা না বাড়িয়ে প্র্যাগমাটিক থাকো!",
          "**Beyond Prevention:** Static scheduling avoidance (Banker's Algorithm) rarely fits dynamic apps. Databases instead **detect cycles and recover** (aborting a victim transaction). As Tom West's Law says: weigh failure cost against complexity!",
        ),
      ],
      analogy: t(
        "সরু সিঁড়িতে দুজন মুখোমুখি হলে (`T1` ধরেছে সিঁড়ি ১, চাইছে ২; `T2` ধরেছে ২, চাইছে ১) দুজনই আটকে থাকে। নিয়ম করে দাও: **সবাই সবসময় কম নম্বরের সিঁড়িটা আগে ধরবে (`lock ordering`)**, অথবা দুজনের ধাক্কা লাগলে দুজনই এক ধাপ পিছিয়ে একটু এলোমেলো সময় পর আবার চেষ্টা করবে (`trylock + backoff`)!",
        "Two hikers meeting on a single-person plank freeze in deadlock. Rule #1: always claim the lower-numbered plank first (**lock ordering**). Rule #2: if the second plank is busy, step back and wait a random beat (**`trylock` + backoff**).",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "OSTEP §32.3 Tip-এর lock address ordering কোড: `if (m1 > m2) { lock(m1); lock(m2); } else { lock(m2); lock(m1); }`। যদি কেউ দুর্ঘটনাবশত `transfer(accA, accA, 50)` অর্থাৎ **একই লক দুবার** (`m1 == m2`) পাস করে, কী ঘটবে?",
        "What happens in the address-ordering helper `if (m1 > m2) { lock(m1); lock(m2); } else { lock(m2); lock(m1); }` if a caller passes the **same account twice** (`m1 == m2`)?",
      ),
      answer: t(
        "**Self-deadlock!** `else` শাখায় গিয়ে থ্রেডটি একই non-recursive `pthread_mutex_t` দুবার লক করার চেষ্টা করে চিরতরে আটকে যাবে! সমাধান: শুরুতেই `if (m1 == m2) { lock(m1); ... } else if (m1 > m2) ...` হ্যান্ডেল করো (OSTEP Ch 32 HW Q4!)।",
        "**Self-deadlock!** The `else` branch tries to lock the same non-recursive mutex twice and hangs forever. Always guard `if (m1 == m2)` first!",
      ),
    },
    visualizerId: "deadlock",
    visualizerIntro: t(
      "দুটি থ্রেড বিপরীত অর্ডারে `L1` ও `L2` ধরলে কীভাবে resource-allocation গ্রাফে **Cycle (Circular Wait)** তৈরি হয় — নিচের ভিজ্যুয়ালাইজারে ডেডলক ঘটিয়ে এবং Lock Ordering দিয়ে ভেঙে দেখো!",
      "Trigger a classic AB-BA circular-wait cycle in the graph visualizer below, then apply strict lock ordering to break it.",
    ),
    codeExample: {
      title: t(
        "Lock Address Ordering (with Self-Transfer Guard) ও Lock-Free CAS Increment: ৩ ভাষায়",
        "Deadlock-Free Multi-Lock Ordering (With `a == b` Guard) + Lock-Free CAS in C, Rust & C#",
      ),
      description: t(
        "দুটি থ্রেড একই সাথে বিপরীত দিকে `transfer(A, B, 1)` এবং `transfer(B, A, 1)` চালায় — তবু কখনো ডেডলক হয় না! সাথে দেখাও lock-free CAS ইনক্রিমেন্ট!",
        "Two threads spam opposite transfers `transfer(A, B, 1)` and `transfer(B, A, 1)` 100,000 times with zero deadlock — plus a lock-free CAS counter!",
      ),
      c: {
        code: `#include <pthread.h>
#include <stdatomic.h>
#include <stdint.h>
#include <stdio.h>

typedef struct {
    int id;
    long balance;
    pthread_mutex_t lock;
} account_t;

static void transfer(account_t *from, account_t *to, long amt) {
    if (from == to) return; // CRITICAL: guard against self-deadlock!
    // Total ordering by lock address (cast to uintptr_t for strict ISO C!)
    if ((uintptr_t)&from->lock < (uintptr_t)&to->lock) {
        pthread_mutex_lock(&from->lock);
        pthread_mutex_lock(&to->lock);
    } else {
        pthread_mutex_lock(&to->lock);
        pthread_mutex_lock(&from->lock);
    }
    from->balance -= amt;
    to->balance += amt;
    pthread_mutex_unlock(&from->lock);
    pthread_mutex_unlock(&to->lock);
}

static atomic_int cas_ops = 0;
static void cas_increment(void) {
    int old = atomic_load_explicit(&cas_ops, memory_order_relaxed);
    while (!atomic_compare_exchange_weak_explicit(
        &cas_ops, &old, old + 1, memory_order_relaxed, memory_order_relaxed)) {
        // old is auto-updated on failure -> retry!
    }
}

typedef struct { account_t *a, *b; } pair_t;
static void *spam_transfers(void *arg) {
    pair_t *p = arg;
    for (int i = 0; i < 100000; i++) {
        transfer(p->a, p->b, 1);
        cas_increment();
    }
    return NULL;
}

int main(void) {
    account_t a = { 1, 100000, PTHREAD_MUTEX_INITIALIZER };
    account_t b = { 2, 100000, PTHREAD_MUTEX_INITIALIZER };
    pair_t p1 = { &a, &b }, p2 = { &b, &a }; // opposite directions!
    pthread_t t1, t2;
    pthread_create(&t1, NULL, spam_transfers, &p1);
    pthread_create(&t2, NULL, spam_transfers, &p2);
    pthread_join(t1, NULL);
    pthread_join(t2, NULL);
    printf("A=%ld, B=%ld, Total=%ld (CAS ops=%d)\\n",
           a.balance, b.balance, a.balance + b.balance, atomic_load(&cas_ops));
    return 0;
}`,
        note: t(
          "`uintptr_t` কাস্ট দিয়ে পয়েন্টার তুলনা করা strict ISO C-তে সম্পূর্ণ নিরাপদ (ভিন্ন অবজেক্টের ওপর সরাসরি `<` UB হতে পারে!)। আর `from == to` গার্ড self-deadlock ঠেকায়!",
          "Casting lock pointers to `uintptr_t` makes cross-object address ordering strictly valid in ISO C, and `from == to` prevents self-deadlock.",
        ),
        runCmd: "gcc -O2 -Wall -Wextra -std=c17 -pthread deadlock_free.c -o deadlock_free && ./deadlock_free",
      },
      rust: {
        code: `use std::sync::atomic::{AtomicI32, Ordering};
use std::sync::{Arc, Mutex};
use std::thread;

struct Account { id: u64, balance: Mutex<i64> }

fn transfer(from: &Account, to: &Account, amt: i64) {
    if from.id == to.id { return; } // guard self-deadlock!
    if from.id < to.id {
        let mut a = from.balance.lock().unwrap();
        let mut b = to.balance.lock().unwrap();
        *a -= amt; *b += amt;
    } else {
        let mut b = to.balance.lock().unwrap();
        let mut a = from.balance.lock().unwrap();
        *a -= amt; *b += amt;
    }
}

fn cas_inc(ctr: &AtomicI32) {
    let mut old = ctr.load(Ordering::Relaxed);
    while ctr.compare_exchange_weak(old, old + 1, Ordering::Relaxed, Ordering::Relaxed).is_err() {
        old = ctr.load(Ordering::Relaxed);
    }
}

fn main() {
    let a = Arc::new(Account { id: 1, balance: Mutex::new(100_000) });
    let b = Arc::new(Account { id: 2, balance: Mutex::new(100_000) });
    let ops = Arc::new(AtomicI32::new(0));
    let t1 = {
        let (a, b, o) = (Arc::clone(&a), Arc::clone(&b), Arc::clone(&ops));
        thread::spawn(move || { for _ in 0..100_000 { transfer(&a, &b, 1); cas_inc(&o); } })
    };
    let t2 = {
        let (a, b, o) = (Arc::clone(&a), Arc::clone(&b), Arc::clone(&ops));
        thread::spawn(move || { for _ in 0..100_000 { transfer(&b, &a, 1); cas_inc(&o); } })
    };
    t1.join().unwrap(); t2.join().unwrap();
    let (ba, bb) = (*a.balance.lock().unwrap(), *b.balance.lock().unwrap());
    println!("A={ba}, B={bb}, Total={} (CAS ops={})", ba + bb, ops.load(Ordering::Relaxed));
}`,
        note: t(
          "স্থায়ী ও ইউনিক **`id`** (যেমন অ্যাকাউন্ট আইডি বা `Arc::as_ptr`) দিয়ে অর্ডারিং করা আরও পরিষ্কার — এতে রি-লোকেশন বা address reuse-এর ভয়ই থাকে না!",
          "Ordering by immutable unique `id` (or `Arc::as_ptr`) is immune to address reuse and makes deadlock-free invariants explicit.",
        ),
        runCmd: "rustc -O deadlock_free.rs -o deadlock_free_rs && ./deadlock_free_rs",
      },
      csharp: {
        code: `using System;
using System.Threading;
using System.Threading.Tasks;

var a = new Account(1, 100_000);
var b = new Account(2, 100_000);
int casOps = 0;

void Transfer(Account from, Account to, long amt) {
    if (ReferenceEquals(from, to)) return;
    Account first = from.Id < to.Id ? from : to;
    Account second = from.Id < to.Id ? to : from;
    lock (first.Gate) {
        lock (second.Gate) {
            from.Balance -= amt;
            to.Balance += amt;
        }
    }
}

void CasIncrement() {
    int oldVal;
    do { oldVal = Volatile.Read(ref casOps); }
    while (Interlocked.CompareExchange(ref casOps, oldVal + 1, oldVal) != oldVal);
}

var t1 = Task.Run(() => { for (int i = 0; i < 100_000; i++) { Transfer(a, b, 1); CasIncrement(); } });
var t2 = Task.Run(() => { for (int i = 0; i < 100_000; i++) { Transfer(b, a, 1); CasIncrement(); } });
await Task.WhenAll(t1, t2);
Console.WriteLine($"A={a.Balance}, B={b.Balance}, Total={a.Balance + b.Balance} (CAS ops={casOps})");

record Account(int Id, long Balance) {
    public long Balance { get; set; } = Balance;
    public object Gate { get; } = new();
}`,
        note: t(
          "C#-এর `lock` reentrant (একই থ্রেড দুবার নিতে পারে), তবু `ReferenceEquals(from, to)` শর্ট-সার্কিট করা ভালো অভ্যাস; আর একাধিক অবজেক্টে `first/second` অর্ডারিং না দিলে ডেডলক হবেই!",
          "Even though C# `lock` is reentrant (avoiding self-deadlock), opposite-direction locking across two accounts still deadlocks without `first`/`second` ordering!",
        ),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: t("Atomicity Violation বনাম Order Violation", "The Two Dominant Non-Deadlock Bugs"),
        detail: t(
          "চেক-ও-ইউজের মাঝখানে অন্য থ্রেড ঢুকে পড়লে **Atomicity violation** (সমাধান: mutex); `A` হওয়ার আগেই `B` চলে গেলে **Order violation** (সমাধান: CV/semaphore)!",
          "Unprotected check-then-use → atomicity violation (fix with mutex). Missing happens-before order → order violation (fix with CV/semaphore).",
        ),
      },
      {
        title: t("Lock Ordering = সবচেয়ে ব্যবহারিক ডেডলক প্রতিরোধ", "Lock Ordering Is King in Practice"),
        detail: t(
          "Total বা partial ordering মেনে চললে (যেমন Linux `filemap.c`-এর ১০ গ্রুপ!) Circular Wait কখনো তৈরি হয় না।",
          "Enforcing a strict global/partial lock acquisition order breaks circular wait cleanly without extra lock contention.",
        ),
      },
      {
        title: t("`trylock` ডেডলক কমায়, কিন্তু **Livelock** আনতে পারে", "`trylock` Trades Deadlock for Livelock Risk"),
        detail: t(
          "দুটি থ্রেড বারবার `L1` ধরে `L2` না পেয়ে ছেড়ে দিয়ে আবার একই কাজ করতে পারে — random backoff যোগ করো!",
          "Back-off retries can oscillate endlessly without progress unless jittered with a random delay.",
        ),
      },
      {
        title: t("লক-ফ্রি CAS: শক্তি ও জটিলতা", "Lock-Free CAS Is Powerful but Subtle"),
        detail: t(
          "`CAS` লক বাদ দেয় বলে ডেডলক হয় না, কিন্তু পুরো ডাটা স্ট্রাকচারে (`delete`, ABA problem, memory reclamation) lock-free লেখা ভীষণ কঠিন!",
          "Simple CAS loops eliminate deadlocks on counters/heads, yet general lock-free deletes and reclamation are notoriously tricky.",
        ),
      },
    ],
    tradeoffs: [
      {
        label: t("Lock Ordering", "Lock Ordering"),
        c: t("`(uintptr_t)` ঠিকানা বা ID দিয়ে তুলনা", "Compare `(uintptr_t)` addresses or IDs"),
        rust: t("Unique ID বা `Arc::as_ptr`", "Unique ID or `Arc::as_ptr`"),
        csharp: t("Unique `Account.Id` + `lock`", "Unique `Account.Id` + `lock`"),
      },
      {
        label: t("Self-Deadlock Risk", "Self-Deadlock Risk"),
        c: t("Default `pthread_mutex_t` non-recursive (হ্যাং!)", "Non-recursive default (hangs!)"),
        rust: t("`std::sync::Mutex` non-recursive (হ্যাং!)", "Non-recursive (hangs!)"),
        csharp: t("`lock` (`Monitor`) reentrant (তবে অর্ডারিং তবু লাগে)", "Reentrant on same thread (still needs AB-BA order)"),
      },
      {
        label: t("Lock-Free CAS", "Lock-Free CAS"),
        c: t("`atomic_compare_exchange_weak`", "`atomic_compare_exchange_weak`"),
        rust: t("`compare_exchange_weak`", "`compare_exchange_weak`"),
        csharp: t("`Interlocked.CompareExchange`", "`Interlocked.CompareExchange`"),
      },
    ],
    quiz: [
      {
        id: "os-t3-l5-q1",
        question: t(
          "Thread 1: `if (thd->proc_info) fputs(thd->proc_info, log);` — Thread 2: `thd->proc_info = NULL;` (OSTEP Fig 32.2 MySQL বাগ)। এটি কোন ধরনের কনকারেন্সি বাগ এবং সেরা সমাধান কী?",
          "OSTEP Fig 32.2 (MySQL): Thread 1 checks `if (thd->proc_info)` then calls `fputs(thd->proc_info)` while Thread 2 sets `thd->proc_info = NULL`. Bug class & fix?",
        ),
        options: [
          t("Deadlock; সমাধান: `trylock`", "Deadlock; fix with `trylock`"),
          t("Order violation; সমাধান: শুধু `volatile`", "Order violation; add `volatile`"),
          t("**Atomicity violation**; সমাধান: দুটি অ্যাক্সেসকেই একই **mutex lock** দিয়ে ঘিরে রাখা", "**Atomicity violation**; wrap both accesses with the same **mutex**"),
          t("Livelock; সমাধান: রিবুট", "Livelock; reboot"),
        ],
        correctIndex: 2,
        explanation: t("চেক ও ব্যবহার অ্যাটমিকভাবে চলার কথা ছিল — লক না থাকায় মাঝে `NULL` হয়ে ক্র্যাশ করে (OSTEP §32.2 Fig 32.3)।", "A shared mutex serializes the check-then-use with the `NULL` assignment."),
      },
      {
        id: "os-t3-l5-q2",
        question: t(
          "Thread 1: `mThread = create_thread(mMain);` — Thread 2 (`mMain`): `state = mThread->State;` (OSTEP Fig 32.4 Mozilla বাগ)। এটি কোন ধরনের বাগ এবং কীভাবে ঠিক করতে হয়?",
          "OSTEP Fig 32.4 (Mozilla): Thread 2 reads `mThread->State` before Thread 1 assigns `mThread`. Bug class & fix?",
        ),
        options: [
          t("Atomicity violation; সমাধান: শুধু স্পিনলক", "Atomicity violation; add spinlock"),
          t("**Order violation**; সমাধান: **condition variable** (বা semaphore) দিয়ে `mThread` তৈরি শেষ না হওয়া পর্যন্ত অপেক্ষা করা", "**Order violation**; enforce ordering with a **condition variable** (or semaphore) + flag"),
          t("Circular wait; সমাধান: লক অ্যাড্রেস অর্ডারিং", "Circular wait; sort lock addresses"),
          t("কোনো বাগ নয়", "Not a bug"),
        ],
        correctIndex: 1,
        explanation: t("শুধু লক নিলে কোনটা আগে চলবে তা নিশ্চিত হয় না! `mtInit` + CV/semaphore দিয়ে `A before B` ক্রম নিশ্চিত করতে হয় (Fig 32.5)।", "A mutex alone doesn't enforce *which* thread runs first — ordering requires a CV/semaphore."),
      },
      {
        id: "os-t3-l5-q3",
        question: t(
          "`pthread_mutex_trylock()` ব্যবহার করে 'No Preemption' শর্ত ভেঙে ডেডলক এড়াতে গিয়ে কোন **নতুন সমস্যা** তৈরি হতে পারে?",
          "When breaking No Preemption via `lock(L1); if (trylock(L2) != 0) { unlock(L1); goto top; }`, what new hazard arises (OSTEP §32.3)?",
        ),
        options: [
          t("**Livelock** — দুটি থ্রেডই বারবার একটি লক নিয়ে ব্যর্থ হয়ে ছেড়ে দেয়, CPU চলে কিন্তু কোনো কাজ এগোয় না!", "**Livelock** — both threads keep grabbing, failing, releasing, and retrying endlessly with zero progress"),
          t("Stack overflow", "Stack overflow"),
          t("Memory leak", "Memory leak"),
          t("Zombie process", "Zombie process"),
        ],
        correctIndex: 0,
        explanation: t("লুপে ফিরে যাওয়ার আগে ছোট **random backoff** যোগ করলে বারবার সংঘর্ষ হওয়ার সম্ভাবনা প্রায় শূন্য হয়।", "Livelock isn't frozen (threads execute!), yet makes zero progress; randomized backoff mitigates it."),
      },
      {
        id: "os-t3-l5-q4",
        question: t(
          "OSTEP Fig 32.1-এর Lu et al. গবেষণায় ১০৫টি বাস্তব বাগের মধ্যে সবচেয়ে বড় অংশ কোনটি ছিল?",
          "In Lu et al.'s real-world bug study (OSTEP Fig 32.1, 105 bugs), which category accounted for the majority?",
        ),
        options: [
          t("Deadlock (৭৪%)", "Deadlocks (74%)"),
          t("Banker's Algorithm বাগ (৮০%)", "Banker's Algorithm bugs (80%)"),
          t("Livelock (৫০%)", "Livelocks (50%)"),
          t("**Non-deadlock bugs (৭৪টি / ~৭০%)** — যার **৯৭%**-ই ছিল Atomicity বা Order violation!", "**Non-deadlock bugs (74 / ~70%)** — 97% of which were atomicity or order violations!"),
        ],
        correctIndex: 3,
        explanation: t("একাডেমিয়ায় ডেডলক বেশি আলোচিত হলেও বাস্তবে ৭০%-এর বেশি বাগই Atomicity ও Order violation!", "Non-deadlock bugs dominate real production codebases (74 vs 31 deadlocks)."),
      },
    ],
    furtherReading: [
      {
        title: "Operating Systems: Three Easy Pieces (OSTEP)",
        author: "Remzi H. Arpaci-Dusseau & Andrea C. Arpaci-Dusseau",
        section: t(
          "Ch 32: Common Concurrency Problems — §32.1–32.4 ও Homework (বই পৃ. ৪১১–৪২৬; PDF `32_threads-bugs.pdf` পৃ. ১–১৬)",
          "Ch 32: Common Concurrency Problems — §32.1–32.4 & Homework (book pp. 411–426; PDF `32_threads-bugs.pdf` pp. 1–16)",
        ),
        isFree: true,
        url: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
      },
      {
        title: "Learning from Mistakes (ASPLOS '08)",
        author: "Shan Lu, Soyeon Park, Eunsoo Seo, Yuanyuan Zhou",
        section: t("OSTEP `32_threads-bugs.pdf` পৃ. ১–৫, ১৫ [L+08] — ১০৫টি বাস্তব বাগের বিশ্লেষণ", "Cited as [L+08] in OSTEP `32_threads-bugs.pdf` pp. 1–5, 15"),
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে: ৫টি বাগ-ট্রায়াজ শব্দ", "Before You Start: 5 Bug-Triage Terms"),
        intro: t("কনকারেন্সি বাগ দ্রুত চিহ্নিত করতে এই পাঁচটি নাম মনে রাখো।", "Exact vocabulary for diagnosing real concurrent failures."),
        terms: [
          { term: "Atomicity Violation", meaning: t("একাধিক অ্যাক্সেসের সিরিয়ালাইজেবিলিটি ভেঙে যাওয়া (সমাধান: lock)।", "Intended atomic sequence split by an interleaving thread (fix: mutex).") },
          { term: "Order Violation", meaning: t("কাঙ্ক্ষিত `A → B` ক্রম উল্টে যাওয়া (সমাধান: CV/semaphore)।", "Memory access `B` runs before required initialization `A` (fix: CV/semaphore).") },
          { term: "Coffman 4 Conditions", meaning: t("Mutual Exclusion, Hold-and-Wait, No Preemption, Circular Wait।", "The 4 necessary conditions — break any one to stop deadlock.") },
          { term: "Livelock", meaning: t("থ্রেডগুলো চলমান থেকেই একে অপরকে জায়গা দিতে গিয়ে কোনো অগ্রগতি না করা।", "Active retry oscillation making zero forward progress.") },
          { term: "Lock-Free (CAS)", meaning: t("লক ছাড়া অ্যাটমিক `CompareAndSwap` রি-ট্রাই লুপে আপডেট করা।", "Progress without mutexes via retry-until-CAS-succeeds.") },
        ],
      },
      naiveExample: {
        heading: t("নাইভ কোড: Encapsulation লুকানো AB-BA ডেডলক (`v1.AddAll(v2)`)", "Naive Code: Hidden AB-BA Deadlock in `vector_add(dst, src)`"),
        intro: t("Java `Vector.AddAll` ও OSTEP HW `vector-deadlock.c`-এর আসল ফাঁদ — একই ফাংশন দুটি থ্রেড উল্টো আর্গুমেন্টে কল করলেই হ্যাং!", "Two callers look totally innocent separately, yet collide in a classic AB-BA deadlock:"),
        lang: "c",
        code: `void vector_add(vec_t *dst, vec_t *src) {
    pthread_mutex_lock(&dst->lock);
    pthread_mutex_lock(&src->lock); // Thread 1: (A, B) | Thread 2: (B, A)!
    for (int i = 0; i < N; i++) dst->data[i] += src->data[i];
    pthread_mutex_unlock(&src->lock);
    pthread_mutex_unlock(&dst->lock);
}`,
        output: `Thread 1 holds A, waits for B | Thread 2 holds B, waits for A -> HANG!`,
        whyItFailed: [
          t("প্রতিটি কল নিজে সঠিক মনে হলেও প্যারামিটারের ক্রম উল্টে যাওয়ায় `Hold-and-Wait` + `Circular Wait` তৈরি হয়!", "Encapsulation hides which locks are grabbed internally, forming a hidden AB-BA cycle."),
          t("`(uintptr_t)` ঠিকানা বা আইডি দিয়ে লক সাজালেই (`min`, তারপর `max`) আর `dst == src` আলাদা করে হ্যান্ডেল করলেই সম্পূর্ণ নিরাপদ!", "Sort by address/ID and handle `dst == src` separately."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: Global Prevention Lock (Hold-and-Wait ভাঙা)", "Step 1: Breaking Hold-and-Wait"),
          explain: t("একটি `prevention` লক ধরে সব লক নিলে ডেডলক হয় না, তবে প্যারালালিজম কমে।", "Simple, yet serializes all lock acquisitions globally:"),
          lang: "c",
          code: `pthread_mutex_lock(&prevention);
pthread_mutex_lock(&L1);
pthread_mutex_lock(&L2);
pthread_mutex_unlock(&prevention);`,
          output: `Deadlock-free, but unrelated (v3, v4) waits on prevention too!`,
          breakdown: [
            t("ভিন্ন দুটি ভেক্টর (`v3`, `v4`) আপডেট করতে গেলেও সবাই `prevention`-এ লাইন ধরে — তাই অর্ডারিং সাধারণত অনেক দ্রুত!", "Lock ordering lets `(v1, v2)` and `(v3, v4)` run in full parallel."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: `trylock` + Backoff (No Preemption ভাঙা)", "Step 2: `trylock` With Release & Jitter"),
          explain: t("দ্বিতীয় লক ব্যস্ত হলে প্রথমটি ছেড়ে দিয়ে একটু থেমে আবার চেষ্টা করো!", "Release `L1` gracefully whenever `L2` is busy:"),
          lang: "c",
          code: `for (;;) {
    pthread_mutex_lock(L1);
    if (pthread_mutex_trylock(L2) == 0) break;
    pthread_mutex_unlock(L1);
    usleep((unsigned)(rand() % 50)); // jitter reduces livelock!
}`,
          output: `Zero deadlock; random backoff breaks symmetric livelock!`,
          breakdown: [
            t("অন্য কোনো রিসোর্স (যেমন `malloc`) এর মাঝে ধরে থাকলে রিট্রাইয়ের আগে তা অবশ্যই মুক্ত করতে হবে।", "Remember to unwind any side effects allocated before failing `trylock`."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: Lock-Free Linked List Head Insert (OSTEP §32.3)", "Step 3: CAS Head-Insert Without Any Lock"),
          explain: t("একটিই `CAS` লুপে নতুন নোডকে মাথায় বসানো — কখনো ডেডলক হয় না!", "Optimistic CAS loop retrying only if another thread moved `head`:"),
          lang: "c",
          code: `void lf_push(_Atomic(node_t *) *head, node_t *n) {
    node_t *old = atomic_load_explicit(head, memory_order_relaxed);
    do {
        n->next = old;
    } while (!atomic_compare_exchange_weak_explicit(
        head, &old, n, memory_order_release, memory_order_relaxed));
}`,
          output: `Zero locks, zero deadlock (note: concurrent pop/delete needs ABA defense!)`,
          breakdown: [
            t("সতর্কতা: কেবল push সহজ; lock-free pop/delete করতে **ABA problem** (epoch/hazard pointer) সামলাতে হয়!", "Deletion in lock-free lists is notoriously harder due to memory reclamation & ABA."),
          ],
        },
      ],
      symbolWarning: {
        title: t("বাগ-ট্রায়াজ চিহ্ন", "Triage Symbols"),
        items: [
          { symbol: "dst == src", context: t("Lock Address Ordering", "Lock Ordering"), meaning: t("চেক না করলে non-recursive মিউটেক্সে self-deadlock!", "Self-deadlocks immediately on non-recursive mutexes.") },
          { symbol: "ABA problem", context: t("Lock-Free CAS", "Lock-Free CAS"), meaning: t("ঠিকানা `A` মুক্ত হয়ে আবার নতুন নোড `A` হিসাবে এলে CAS ভুল করে ধরে নেয় কিছুই বদলায়নি!", "CAS mistakes a recycled pointer `A` for the original untouched `A`.") },
          { symbol: "Helgrind / TSan", context: t("ডিবাগিং টুলস", "Dynamic race detectors"), meaning: t("`-fsanitize=thread` (TSan) ও `valgrind --tool=helgrind` রানটাইমে ডেটা রেস ও লক-অর্ডার উল্টোনো ধরে দেয়!", "Essential tools for catching data races and lock-order inversions.") },
        ],
      },
      expressionInspector: [
        { expr: "(uintptr_t)&a->lock < (uintptr_t)&b->lock", type: "bool", value: "total order", explanation: t("ISO C-সম্মত পয়েন্টার ঠিকানা তুলনা।", "Well-defined total order across any two distinct mutex objects.") },
        { expr: "m1 == m2", type: "bool", value: "self-transfer", explanation: t("শুরুতেই রিটার্ন বা ১ বার লক করতে হবে।", "Must handle alias case before acquiring two locks.") },
        { expr: "CAS(&head, old, n)", type: "bool", value: "true on win", explanation: t("`head` বদলে না গিয়ে থাকলে অ্যাটমিকভাবে `n` বসায়।", "Atomically swings `head` only if untouched since reading `old`.") },
      ],
      traps: [
        {
          title: t("`dst == src` ভুলে Self-Deadlock", "Forgetting `if (from == to)` in Lock Ordering"),
          severity: "crash",
          lang: "c",
          incorrectCode: `/* from == to falls into else -> locks &from->lock TWICE! */
if ((uintptr_t)from < (uintptr_t)to) { lock(from); lock(to); }
else { lock(to); lock(from); }`,
          errorOutput: `Permanent self-deadlock on transfer(&acct, &acct, 10)!`,
          correctCode: `if (from == to) return;`,
          explanation: t("একই নন-রিকার্সিভ মিউটেক্স দুবার লক করা নিশ্চিত হ্যাং!", "Always handle aliased inputs before taking multiple locks."),
        },
        {
          title: t("`malloc()` ও `free()` সহ `trylock` রিট্রাইয়ে মেমোরি লিক", "Leaking Resources Across `trylock` Retries"),
          severity: "perf",
          lang: "c",
          incorrectCode: `top:
  lock(L1);
  tmp = malloc(1024); // leaked on retry!
  if (trylock(L2) != 0) { unlock(L1); goto top; }`,
          errorOutput: `Silent gigabyte memory leak under contention`,
          correctCode: `tmp = malloc(1024); // allocate ONCE outside retry loop!`,
          explanation: t("রিট্রাই লুপের ভেতরে স্টেটফুল অ্যালোকেশন রাখলে প্রতিবার ব্যর্থতায় লিক হয়!", "Keep allocations outside retry loops or free them before retrying."),
        },
        {
          title: t("রিলিজে `-fsanitize=thread` ছাড়াই 'আমার মেশিনে চলে' বিশ্বাস", "Shipping Unchecked Concurrency"),
          severity: "security",
          lang: "c",
          incorrectCode: `gcc -O2 server.c -pthread -o server # shipped without TSan CI!`,
          errorOutput: `Silent rare memory corruption / TOCTOU security flaw in production`,
          correctCode: `gcc -O1 -g -fsanitize=thread -pthread server.c -o server_tsan && ./server_tsan`,
          explanation: t("রেস কন্ডিশন ১ লক্ষ বারে একবার ঘটে — CI-তে TSan ও lockdep চালাও!", "ThreadSanitizer catches hidden data races and lock-order inversions automatically."),
        },
      ],
      advancedDive: {
        heading: t("গভীরে: Linux `filemap.c`, Database Deadlock Detection ও MapReduce", "Deep Dive: Partial Orders in Linux & Alternatives to Locks"),
        intro: t("কেন Google MapReduce-এর মতো মডেল লককে এড়িয়ে চলে?", "From kernel partial orders to lock-free programming models:"),
        blocks: [
          {
            title: t("Linux `mm/filemap.c`-এর ১০-স্তরের লক অর্ডার", "Real Partial Lock Ordering in Linux"),
            body: t("OSTEP §32.3 জানায় Linux `mm/filemap.c`-এর মাথায় স্পষ্ট কমেন্ট করে লক অর্ডার লেখা থাকে — যেমন `i_mutex → i_mmap_rwsem → private_lock → swap_lock → i_pages lock`! আর Linux কার্নেলের **lockdep** রানটাইমে প্রতিটা লক-গ্রাফ চেক করে কোনো উল্টো অর্ডার হলে সাথে সাথে ওয়ার্নিং দেয়!", "Linux documents explicit partial lock hierarchies and validates them dynamically with `lockdep`."),
          },
          {
            title: t("লক এড়িয়ে যাওয়া: Message Passing / MapReduce", "Best Lock Is No Shared Mutable State"),
            body: t("OSTEP §32.4 শেষে দারুণ একটা দূরদর্শী কথা বলে: লক স্বভাবতই জটিল — তাই যেখানে সম্ভব সেখানে **MapReduce** [GD02], actor/channel, বা immutable data দিয়ে শেয়ার্ড মিউটেবল স্টেটই কমিয়ে দাও!", "Shared-nothing architectures (channels, actors, MapReduce) sidestep lock bugs by design."),
          },
        ],
        checklist: [
          t("আমি বাগ দেখেই বলতে পারি এটি Atomicity Violation, Order Violation, নাকি Deadlock।", "I distinguish atomicity violations, order violations, and deadlocks rapidly."),
          t("একাধিক লক নিলে সবসময় Global/Partial Order মানি এবং `a == b` চেক করি।", "I enforce consistent lock ordering and guard aliased inputs (`a == b`)."),
          t("আমি `trylock` লুপে random backoff রাখি ও সাইড-ইফেক্ট বাইরে সরাই।", "I add randomized backoff and unwind/hoist allocations in `trylock` loops."),
          t("আমি C/Rust/CI-তে TSan (`-fsanitize=thread`) দিয়ে রেস টেস্ট করি।", "I run ThreadSanitizer against concurrent test suites."),
        ],
      },
      practicePrompt: {
        title: t("অনুশীলনী: `vector-global-order` বনাম `vector-try-wait`", "Exercise: Compare Lock Ordering vs `trylock` Retries"),
        prompt: t(
          "OSTEP Ch 32 HW Q4–Q7: দুটি অ্যাকাউন্টে ৪টি থ্রেড দিয়ে উল্টো দিকে ট্রান্সফার চালাও — একবার `(uintptr_t)` lock ordering দিয়ে, আরেকবার `trylock` + backoff (রিট্রাই কাউন্টারসহ!) দিয়ে। কনটেনশনে `trylock` কতবার রিট্রাই করে তা প্রিন্ট করো!",
          "Compare global lock-address ordering against `trylock` + backoff under 4 threads transferring in opposite directions. Count and print total `trylock` retries!",
        ),
        hint: t("উভয় ক্ষেত্রেই শেষে `a.balance + b.balance` অপরিবর্তিত আছে কি না assert করো!", "Assert conservation of total balance (`a + b == initial`) after joining."),
        lang: "c",
        sampleSolution: `static long trylock_transfer(account_t *a, account_t *b, long amt) {
    if (a == b) return 0;
    long retries = 0;
    for (;;) {
        pthread_mutex_lock(&a->lock);
        if (pthread_mutex_trylock(&b->lock) == 0) break;
        pthread_mutex_unlock(&a->lock);
        retries++;
    }
    a->balance -= amt;
    b->balance += amt;
    pthread_mutex_unlock(&b->lock);
    pthread_mutex_unlock(&a->lock);
    return retries;
}`,
      },
      extraQuiz: [
        {
          id: "os-t3-l5-q5",
          question: t(
            "একটি কনকারেন্ট ট্রান্সফার ফাংশন `if (m1 > m2) ... else ...` ব্যবহার করে। `transfer(&a, &a, 50)` কল করলে POSIX নন-রিকার্সিভ মিউটেক্সে কী ঘটবে?",
            "What happens if `transfer(&a, &a, 50)` is passed to a lock-address ordering helper without checking `m1 == m2`?",
          ),
          options: [
            t("কোনো সমস্যা নেই, ৫০ বিয়োগ ও যোগ হবে", "Harmlessly subtracts and adds 50"),
            t("`errno = EAGAIN` রিটার্ন করবে", "Returns `EAGAIN`"),
            t("একই নন-রিকার্সিভ মিউটেক্স দুবার লক করতে গিয়ে **self-deadlock** হবে!", "Permanent **self-deadlock** locking the same non-recursive mutex twice!"),
            t("আগের ব্যালেন্স দ্বিগুণ হয়ে যাবে", "Doubles balance"),
          ],
          correctIndex: 2,
          explanation: t("`if (from == to) return;` (বা একবারই লক করা) এই self-deadlock প্রতিরোধ করে।", "Always check for lock aliasing before acquiring two locks."),
        },
        {
          id: "os-t3-l5-q6",
          question: t(
            "ডাটাবেস সিস্টেমগুলো (যেমন PostgreSQL/InnoDB) সাধারণত কোন ডেডলক স্ট্র্যাটেজি ব্যবহার করে (OSTEP §32.3)?",
            "Which deadlock strategy do most relational databases rely on in practice (OSTEP §32.3)?",
          ),
          options: [
            t("সব টেবিলে ১টি গ্লোবাল লক", "One single global database lock"),
            t("**Detect and Recover** — পিরিয়ডিক্যালি wait-for গ্রাফে সাইকেল খুঁজে একটি ট্রানজ্যাকশন রোলব্যাক করে!", "**Detect and Recover** — periodically scan wait-for graphs for cycles and abort one victim transaction"),
            t("Banker's Algorithm", "Banker's Algorithm"),
            t("কখনো ডেডলক হয় না কারণ SQL সিঙ্গেল-থ্রেডেড", "SQL has no deadlocks"),
          ],
          correctIndex: 1,
          explanation: t("ব্যবহারকারীর অ্যাড-হক SQL কোয়েরি আগে থেকে জানা অসম্ভব বলে ডাটাবেস সাইকেল ডিটেক্ট করে একটি ট্রানজ্যাকশন রোলব্যাক করে দেয়!", "Dynamic multi-row queries make global ordering impossible for DBs, so cycle detection + abort is pragmatic."),
        },
      ],
      nextBridge: {
        text: t(
          "কিন্তু থ্রেড আর লক ছাড়াও কনকারেন্ট সার্ভার বানানোর একদম ভিন্ন একটি দর্শন আছে — **Event-based Concurrency (`select`/`poll`, Node.js, Nginx)**! সাথে OOP জগতের **Monitors** ও আধুনিক `async`/`await` তুলনা!",
          "Finally, step outside locks entirely with **Event-based Concurrency** (`select`/`poll`, async I/O, continuations) — and compare **Monitors** in Java/C# and modern `async`/`await`!",
        ),
        nextSlug: "ostep-event-based-and-monitors",
        nextTitle: t("Event-Based Concurrency ও Monitors", "Events, AIO & Monitors"),
      },
    },
  },

  // =========================================================================
  // LESSON 306: ostep-event-based-and-monitors
  // =========================================================================
  {
    slug: "ostep-event-based-and-monitors",
    stageId: 2,
    order: 306,
    osCurriculumTier: 3,
    codeMode: "tri-lang",
    title: t(
      "Event-Based Concurrency ও Monitors: `select`/`poll`, Async I/O, Continuations ও C#/Java তুলনা",
      "Event-Based Concurrency & Monitors: `select`/`poll`, Async I/O, Continuations & `async`/`await`",
    ),
    shortTitle: t("Event Loop ও Monitors", "Event Loop & Monitors"),
    summary: t(
      "লক ও থ্রেড ছাড়াই Node.js/Nginx কীভাবে হাজার হাজার কানেকশন সামলায়! Event Loop ও `select()`/`poll()`, **একটিই অমোচনীয় নিয়ম: ইভেন্ট লুপে কখনো ব্লক করো না!**, Async I/O (`aiocb`/`aio_read`), Manual Stack Management ও **Continuations**, মাল্টিকোর/পেজ-ফল্ট সীমাবদ্ধতা — এবং OSTEP Appendix D-এর **Monitors** (Hoare বনাম Mesa, Java `synchronized` / C# `lock`+`Monitor` ও আধুনিক `async`/`await`)।",
      "How event loops (Node.js, Nginx, C `select`/`poll`) handle thousands of connections without locks on one core, the iron rule (never block the loop!), async I/O (`aio_read`/`aio_error`), manual stack management & continuations, multicore/page-fault caveats, and OSTEP Appendix D **Monitors** compared with Java `synchronized`, C# `Monitor`, and `async`/`await`.",
    ),
    readMinutes: 24,
    difficulty: "Advanced",
    prerequisites: ["ostep-concurrency-bugs-triage"],
    whyItMatters: t(
      "একটি Node.js বা ASP.NET সার্ভারের ভেতরে একটিমাত্র ব্লকিং ফাইল-রিড বা সিঙ্ক CPU লুপ কীভাবে পুরো সার্ভারের ১০,০০০ ইউজারকে হ্যাং করে দেয় — আর কেন `async`/`await` আসলে কম্পাইলার-নির্মিত Continuation! এই লেসনটি Concurrency এবং বাস্তব Backend/Network ইঞ্জিনিয়ারিংকে এক সূত্রে বেঁধে দেয়।",
      "Understanding event loops explains why one synchronous disk call freezes all 10,000 clients in Node.js/Nginx — and reveals `async`/`await` as compiler-automated continuations solving OSTEP's manual stack management problem!",
    ),
    mentalModel: {
      heading: t(
        "থ্রেড = ১০ জন ওয়েটার (প্রত্যেকে নিজের স্ট্যাক নিয়ে); ইভেন্ট লুপ = ১ জন সুপার-ফাস্ট ওয়েটার যে কখনো লাইনে দাঁড়ায় না!",
        "Threads Hire 100 Waiters; an Event Loop Uses One Hyper-Fast Waiter Who Never Stands Waiting",
      ),
      paragraphs: [
        t(
          "**Event-Based Concurrency (OSTEP Ch 33):** একটা লুপ (`while (1) { events = getEvents(); for (e in events) processEvent(e); }`)। `select()` বা `poll()` (`epoll` on Linux!) OS-কে জিজ্ঞেস করে কোন কোন সকেট বা পাইপ পড়ার/লেখার জন্য প্রস্তুত। **সিঙ্গেল-কোর ইভেন্ট লুপে কোনো লক লাগে না**, কারণ এক মুহূর্তে শুধু একটিই ইভেন্ট হ্যান্ডলার চলে — ফলে ডেটা রেস ও ডেডলক প্রায় অদৃশ্য হয়ে যায়, আর কোন ইভেন্ট আগে চলবে সেই নিয়ন্ত্রণও ডেভেলপারের হাতে থাকে!",
          "**Event Loop (OSTEP §33.1–33.4):** Call `select()`/`poll()` (`epoll` on Linux) to find ready descriptors and dispatch one tiny handler at a time. On one CPU thread, **zero locks are needed** because handlers never preempt each other — and the app itself controls scheduling!",
        ),
        t(
          "**অমোচনীয় নিয়ম — কখনো ব্লক করো না!** ইভেন্ট হ্যান্ডলারে যদি একটি ব্লকিং `open()` বা `read()` (ডিস্কের জন্য) ডাকো, অন্য কোনো থ্রেড না থাকায় **পুরো সার্ভারটাই স্থবির হয়ে পড়ে**! তাই ডিস্ক I/O-র জন্য লাগে **Asynchronous I/O** (`struct aiocb`, `aio_read()`, `aio_error()` — আধুনিক Linux-এ **`io_uring`**) অথবা Flash ওয়েব সার্ভারের মতো হাইব্রিড থ্রেড-পুল [PDZ99]!",
          "**Iron Rule — Never Block!** Because no backup thread exists, one blocking disk `open()`/`read()` stalls every client! Solutions: **asynchronous I/O** (`aio_read`/`aio_error`, modern **`io_uring`**) or a hybrid event+thread-pool design (Flash [PDZ99]).",
        ),
        t(
          "**Manual Stack Management ও Continuations:** থ্রেড-ভিত্তিক কোডে `read(fd)` করে `write(sd)` করলে `sd` ভ্যারিয়েবলটি থ্রেডের স্ট্যাকেই থাকে। কিন্তু ইভেন্ট-ভিত্তিক কোডে `aio_read()` সঙ্গে সঙ্গে রিটার্ন করে — তাই পরে I/O শেষ হলে `sd` মনে রাখতে আমাদের নিজেদেরই একটি হ্যাশ টেবিল/স্ট্রাক্টে (**continuation** [A+02]) স্টেট সেভ করে রাখতে হয়! আধুনিক **`async`/`await`** (Rust/C#/JS) ঠিক এই ম্যানুয়াল স্টেট-মেশিনটাই কম্পাইলার দিয়ে স্বয়ংক্রিয়ভাবে বানিয়ে দেয়!",
          "**Continuations & `async`/`await`:** Blocking threads keep local variables (`sd`) effortlessly on their call stack. Pure event code must stash context in a heap struct/map (**manual stack management / continuations** [A+02]). Modern **`async`/`await`** automates that exact continuation state machine at compile time!",
        ),
        t(
          "**Monitors (OSTEP Appendix D — *Deprecated* নোট):** `34_threads-monitors.pdf`-কে OSTEP v1.10-এ ঐতিহাসিক অধ্যায় (**Appendix D: Monitors (Deprecated)**) হিসেবে রাখা হয়েছে — তবু Java (`synchronized`) ও C# (`lock` + `Monitor.Wait`/`PulseAll`) বুঝতে এটি সোনার খনি! মনিটর মানেই একটি অবজেক্টের চারপাশে স্বয়ংক্রিয় লক + ভেতরে CV queue। আর মনে রেখো, **মাল্টিকোরে** একাধিক ইভেন্ট লুপ চালাতে গেলে আবার লক ফিরে আসে, এবং **implicit page fault** ইভেন্ট লুপকেও গোপনে ব্লক করতে পারে!",
          "**Monitors (OSTEP Appendix D — marked Deprecated in v1.10):** Still golden for understanding OOP runtimes like Java (`synchronized`) and C# (`lock` + `Monitor.Wait`/`PulseAll`), which bundle an implicit mutex and a single Mesa wait queue directly into every object. Remember too: multicore event servers and implicit **page faults** still re-introduce locking and blocking!",
        ),
      ],
      analogy: t(
        "একটি ক্যাফেতে ১ জন বারিস্তা (`Event Loop`) অর্ডার নিয়ে কফি মেশিন চালু করে (`aio_read`) সাথে সাথেই পরের কাস্টমারের অর্ডার নেয় — কখনো মেশিনের পাশে চুপ করে দাঁড়িয়ে থাকে না! কাপের গায়ে নাম লিখে রাখাটাই হলো **continuation**!",
        "One barista starts an espresso shot (`aio_read`) and immediately takes the next order instead of staring at the machine. Writing the customer's name on the cup is the **continuation**!",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি সিঙ্গেল-থ্রেডেড `select()` ইভেন্ট সার্ভারের সব নেটওয়ার্ক সকেট নন-ব্লকিং (`O_NONBLOCK`)। তবু প্রোডাকশনে মাঝে মাঝে পুরো সার্ভার ১০–৩০ মিলিসেকেন্ডের জন্য জমে যাচ্ছে — কোনো ব্লকিং `read()` বা লুপ নেই! কোন লুকানো OS ঘটনাটি দায়ী হতে পারে (OSTEP §33.8)?",
        "Every socket in a single-threaded `select()` server is `O_NONBLOCK`, yet the server still freezes for 10–30 ms occasionally with zero blocking syscalls! Which hidden OS event explains it (OSTEP §33.8)?",
      ),
      answer: t(
        "**Implicit Page Fault!** ইভেন্ট হ্যান্ডলারটি যে মেমোরি পেজ ছুঁতে গেছে তা ডিস্কে সোয়াপ আউট হয়ে থাকলে OS হ্যান্ডলারটিকে চুপচাপ ব্লক করে ডিস্ক থেকে পেজ আনবে — ফলে পুরো ইভেন্ট লুপটিই ওই সময়ের জন্য জমে যাবে!",
        "**An implicit page fault!** Touching swapped-out memory forces the OS to block the single event-loop thread on disk I/O even without any blocking syscall.",
      ),
    },
    visualizerId: "csharp-async-flow",
    visualizerIntro: t(
      "কীভাবে একটি `async` কাজ I/O-তে অপেক্ষার সময় মূল থ্রেডটিকে না আটকে ছেড়ে দেয় এবং I/O শেষ হতেই continuation নিয়ে আবার চালু হয় — নিচের ভিজ্যুয়ালাইজারে প্রবাহটি দেখো!",
      "Trace how non-blocking continuations free the thread while I/O waits, then resume seamlessly upon completion — the exact evolution of OSTEP's event loop!",
    ),
    codeExample: {
      title: t(
        "C `poll()` ইভেন্ট লুপ, Rust `Monitor`-স্টাইল বাফার, ও C# `Monitor` + `async`/`await` তুলনা",
        "POSIX `poll()` Event Loop (C) vs Monitor Pattern (Rust & C#)",
      ),
      description: t(
        "একই লেসনে দুটি জগৎ পাশাপাশি: C-তে দুটি নন-ব্লকিং পাইপের ওপর সত্যিকারের `poll()` ইভেন্ট লুপ (OSTEP Ch 33), আর Rust ও C#-এ পরিষ্কার এনক্যাপসুলেটেড **Monitor** (OSTEP Appendix D)!",
        "See both paradigms side by side: a real non-blocking POSIX `poll()` event loop over two pipes in C (OSTEP Ch 33), alongside clean Monitor-encapsulated state in Rust and C# (Appendix D)!",
      ),
      c: {
        code: `#define _POSIX_C_SOURCE 200809L
#include <poll.h>
#include <stdio.h>
#include <string.h>
#include <unistd.h>

int main(void) {
    int p1[2], p2[2];
    if (pipe(p1) < 0 || pipe(p2) < 0) return 1;

    // Seed two simulated "client" streams before entering the event loop
    const char *m1 = "GET /index", *m2 = "POST /api";
    if (write(p1[1], m1, strlen(m1)) < 0 || write(p2[1], m2, strlen(m2)) < 0) return 1;
    close(p1[1]);
    close(p2[1]); // EOF after read so loop terminates cleanly

    // Single-threaded event loop: NO locks needed on 1 thread!
    struct pollfd fds[2] = {
        { .fd = p1[0], .events = POLLIN },
        { .fd = p2[0], .events = POLLIN },
    };
    int active = 2;
    while (active > 0) {
        int ready = poll(fds, 2, 1000); // wait until ANY descriptor is ready
        if (ready < 0) { perror("poll"); break; }
        for (int i = 0; i < 2; i++) {
            if (fds[i].fd < 0) continue;
            if (fds[i].revents & (POLLIN | POLLHUP)) {
                char buf[64];
                ssize_t n = read(fds[i].fd, buf, sizeof buf - 1);
                if (n > 0) {
                    buf[n] = '\\0';
                    printf("[event] fd=%d delivered: \"%s\"\\n", fds[i].fd, buf);
                } else {
                    printf("[event] fd=%d closed (EOF)\\n", fds[i].fd);
                    close(fds[i].fd);
                    fds[i].fd = -1; // poll() ignores negative fd slots
                    active--;
                }
            }
        }
    }
    return 0;
}`,
        note: t(
          "`select()`-এর ১০২৪ fd সীমার (`FD_SETSIZE`) কারণে বাস্তব Linux সার্ভারে `poll()` বা আরও স্কেলেবল **`epoll`** (O(1) ready list!) ব্যবহৃত হয়। খেয়াল করো: এখানে কোনো `pthread_mutex_t` লাগেনি!",
          "Unlike `select()` (limited by `FD_SETSIZE=1024`), `poll()` removes the fixed bitmask cap, and Linux `epoll` scales to hundreds of thousands of idle sockets — all with zero locks on one event thread!",
        ),
        runCmd: "gcc -Wall -Wextra -std=c17 event_poll.c -o event_poll && ./event_poll",
      },
      rust: {
        code: `use std::sync::{Arc, Condvar, Mutex};
use std::thread;

// Monitor pattern (OSTEP Appendix D): state + lock + CVs bundled inside one type!
struct AccountMonitor {
    balance: Mutex<i64>,
    funded: Condvar,
}

impl AccountMonitor {
    fn new(init: i64) -> Self {
        Self { balance: Mutex::new(init), funded: Condvar::new() }
    }
    fn deposit(&self, amt: i64) {
        let mut bal = self.balance.lock().unwrap();
        *bal += amt;
        self.funded.notify_all(); // Mesa semantics!
    }
    fn withdraw_wait(&self, amt: i64) -> i64 {
        let mut bal = self.balance.lock().unwrap();
        while *bal < amt {
            bal = self.funded.wait(bal).unwrap(); // re-check in while!
        }
        *bal -= amt;
        *bal
    }
}

fn main() {
    let acc = Arc::new(AccountMonitor::new(0));
    let a2 = Arc::clone(&acc);
    let waiter = thread::spawn(move || {
        println!("[withdraw] remaining = {}", a2.withdraw_wait(50));
    });
    acc.deposit(30); // not enough yet -> waiter rechecks and sleeps!
    acc.deposit(40); // now 70 >= 50 -> waiter succeeds with 20 left!
    waiter.join().unwrap();
}`,
        note: t(
          "OSTEP Appendix D.6-এর `Covering Condition` ও Mesa Monitor একসাথে: `deposit(30)`-এর পর `waiter` জেগে দেখে `30 < 50`, তাই `while` লুপে আবার ঘুমায়; `deposit(40)` হলে তবেই `70 - 50 = 20` করে!",
          "Watch Mesa re-checking in action: `deposit(30)` wakes the waiter who sees `30 < 50` and re-sleeps; `deposit(40)` pushes it to `70`, letting it withdraw `50` cleanly!",
        ),
        runCmd: "rustc -O monitor_demo.rs -o monitor_demo_rs && ./monitor_demo_rs",
      },
      csharp: {
        code: `using System;
using System.Threading;
using System.Threading.Tasks;

var acc = new AccountMonitor(0);

// Classic OOP Monitor (OSTEP Appendix D: lock + Monitor.Wait + PulseAll)
var waiter = Task.Run(() => Console.WriteLine($"[withdraw] remaining = {acc.WithdrawWait(50)}"));
acc.Deposit(30); // wakes waiter, who rechecks 30 < 50 and waits again
acc.Deposit(40); // 70 >= 50 -> succeeds, leaving 20
await waiter;

// Contrast: async/await automates OSTEP Ch.33 continuation state machines!
await Task.Delay(5);
Console.WriteLine("[async] resumed cleanly without manual hash-table continuation!");

class AccountMonitor(long initial) {
    private readonly object _gate = new();
    private long _balance = initial;
    public void Deposit(long amt) {
        lock (_gate) {
            _balance += amt;
            Monitor.PulseAll(_gate);
        }
    }
    public long WithdrawWait(long amt) {
        lock (_gate) {
            while (_balance < amt) Monitor.Wait(_gate);
            _balance -= amt;
            return _balance;
        }
    }
}`,
        note: t(
          "OSTEP-এর দুটি যুগ একসাথে: `lock` + `Monitor.Wait`/`PulseAll` হলো ১৯৭৪-এর Mesa Monitor-এর সরাসরি উত্তরসূরি, আর `async`/`await` হলো Ch 33-এর **manual continuation** দূর করা আধুনিক কম্পাইলার ম্যাজিক!",
          "Both paradigms in one snippet: `lock` + `Monitor` is the direct heir to 1970s Mesa monitors, while `async`/`await` compiles linear code into Ch 33 continuations automatically!",
        ),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: t("এক থ্রেডে লক লাগে না, তবে ব্লক করা মৃত্যুদণ্ড!", "Single Event Loop = No Locks, Zero Blocking Allowed"),
        detail: t(
          "একটি ব্লকিং ডিস্ক রিড বা লম্বা CPU লুপ পুরো সার্ভারের সব ক্লায়েন্টকে আটকে দেয় — Async I/O বা থ্রেড-পুল অফলোড বাধ্যতামূলক!",
          "Any blocking syscall or heavy synchronous loop halts every concurrent client until it finishes.",
        ),
      },
      {
        title: t("`select` → `poll` → `epoll`/`kqueue`/`IOCP`", "Evolution of I/O Multiplexers"),
        detail: t(
          "OSTEP `select()` ধারণা শেখায়; বাস্তব সার্ভারে `FD_SETSIZE` সীমা ও O(N) স্ক্যান এড়াতে `epoll` (Linux) / `kqueue` (BSD/macOS) / `IOCP` (Windows) লাগে।",
          "Production servers move from `select()` to O(1) readiness APIs (`epoll`, `kqueue`, `IOCP`) and `io_uring` for disk.",
        ),
      },
      {
        title: t("Continuations → `async`/`await`", "From Manual Stack Management to `async`/`await`"),
        detail: t(
          "C-তে ইভেন্ট হ্যান্ডলারদের মাঝে স্টেট ধরে রাখতে ম্যানুয়াল continuation স্ট্রাক্ট/হ্যাশ-ম্যাপ লাগে; Rust/C#/JS কম্পাইলার তা নিজেই বানিয়ে দেয়।",
          "What OSTEP calls manual stack management in C is exactly what modern `async`/`await` state machines generate automatically.",
        ),
      },
      {
        title: t("Monitor = Encapsulated Lock + Mesa CV", "Monitors Bundle Locks With Wait Queues"),
        detail: t(
          "OSTEP Appendix D: সব আধুনিক মনিটর Mesa semantics ব্যবহার করে — তাই Java `wait()` ও C# `Monitor.Wait()` সবসময়েই `while`-এ থাকবে।",
          "All mainstream OOP monitors use Mesa semantics: always guard `wait()` in a `while` loop.",
        ),
      },
    ],
    tradeoffs: [
      {
        label: t("Concurrency Model", "Concurrency Model"),
        c: t("`pthread` বা `poll`/`epoll`/`io_uring`", "`pthread` or `poll`/`epoll`/`io_uring`"),
        rust: t("`std::thread` বা `tokio` (`async`/`await`)", "`std::thread` or `tokio` (`async`/`await`)"),
        csharp: t("`Task` / `Monitor` / `async`/`await`", "`Task` / `Monitor` / `async`/`await`"),
      },
      {
        label: t("State Across I/O", "State Across I/O"),
        c: t("ম্যানুয়াল continuation struct/map", "Manual continuation structs"),
        rust: t("কম্পাইলার-জেনারেটেড zero-cost `Future`", "Compiler-generated `Future` state machine"),
        csharp: t("কম্পাইলার-জেনারেটেড `IAsyncStateMachine`", "Compiler-generated `IAsyncStateMachine`"),
      },
      {
        label: t("Monitor Primitives", "Monitor Style"),
        c: t("ম্যানুয়াল `struct` + `mutex` + `cond`", "Manual struct + mutex + cond"),
        rust: t("`struct` + `Mutex<T>` + `Condvar`", "`struct` + `Mutex<T>` + `Condvar`"),
        csharp: t("Built-in `lock` + `Monitor.Wait`/`PulseAll`", "Built-in `lock` + `Monitor.Wait`/`PulseAll`"),
      },
    ],
    quiz: [
      {
        id: "os-t3-l6-q1",
        question: t(
          "একটি সিঙ্গেল-থ্রেডেড Event-Based সার্ভারে (যেমন Node.js বা `select()`/`poll()` লুপ) **লক ছাড়াই** হাজারো রিকোয়েস্ট নিরাপদে চলে কেন (OSTEP §33.4)?",
          "Why does a single-threaded event loop require **no locks** on a uniprocessor (OSTEP §33.4)?",
        ),
        options: [
          t("কারণ এক মুহূর্তে কেবল **একটিই event handler** চলে — অন্য কোনো থ্রেড মাঝখানে ঢুকে প্রিয়েম্পট করতে পারে না!", "Because only **one event handler** runs at a time with no preemptive interleaving by another thread"),
          t("কারণ OS সব `struct`-কে স্বয়ংক্রিয়ভাবে read-only বানিয়ে দেয়", "The OS makes structs read-only"),
          t("কারণ `select()` নিজেই একটি মিউটেক্স", "`select()` holds a global mutex"),
          t("TCP প্যাকেট কখনো একসাথে আসে না", "TCP packets never overlap"),
        ],
        correctIndex: 0,
        explanation: t("একই সময়ে একজনই রান করলে critical section-এ রেস হয় না! তবে মাল্টিকোরে একাধিক ইভেন্ট-লুপ থ্রেড চালালে আবার লক লাগে।", "Atomic run-to-completion handlers eliminate races on 1 thread — until multicore workers reintroduce shared state."),
      },
      {
        id: "os-t3-l6-q2",
        question: t(
          "একটি পিওর ইভেন্ট-বেসড সার্ভারে `aio_read()` (অ্যাসিঙ্ক্রোনাস ডিস্ক রিড) ব্যবহার করলে কেন হ্যাশ টেবিল বা স্ট্রাক্টে **continuation** রাখতে হয় (OSTEP §33.7)?",
          "Why do event-based programs require explicit **continuations** (`manual stack management`) when calling `aio_read()` (OSTEP §33.7)?",
        ),
        options: [
          t("ডিস্কের গতি বাড়াতে", "To spin disks faster"),
          t("`malloc()` বন্ধ করতে", "To avoid `malloc()`"),
          t("`select()` ফাংশন শুধু হ্যাশ টেবিল নেয় বলে", "`select()` requires a hash table"),
          t("কারণ `aio_read()` সঙ্গে সঙ্গে রিটার্ন করে — পরে রিড শেষ হলে কোন সকেটে (`sd`) ডেটা পাঠাতে হবে তা ধরে রাখার মতো কোনো আলাদা থ্রেড-স্ট্যাক নেই!", "Because `aio_read()` returns immediately; with no paused call stack, you must save context (e.g., target socket `sd`) until completion"),
        ],
        correctIndex: 3,
        explanation: t("থ্রেডে লোকাল স্ট্যাক ফ্রেম স্বয়ংক্রিয়ভাবে `sd` ধরে রাখে; ইভেন্ট কোডে সেই স্টেট নিজেদেরই সংরক্ষণ করতে হয় — আর `async`/`await` সেটাই অটোমেটিক করে!", "Event handlers return before I/O completes, so state must move from the stack to a continuation object."),
      },
      {
        id: "os-t3-l6-q3",
        question: t(
          "OSTEP Appendix D-তে আলোচিত **Hoare Semantics** এবং **Mesa Semantics** মনিটরের মধ্যে মূল পার্থক্য কী?",
          "In OSTEP Appendix D (`34_threads-monitors.pdf`), what distinguishes **Hoare** from **Mesa** monitor semantics?",
        ),
        options: [
          t("Hoare-এ কোনো লক থাকে না", "Hoare has no lock"),
          t("Mesa শুধু Linux-এ চলে, Hoare শুধু Windows-এ", "Mesa is Linux-only"),
          t("Hoare-এ `signal()` সাথে সাথেই লক ও CPU ঘুমন্ত থ্রেডকে দিয়ে দেয়; Mesa-তে `signal()` কেবল ওয়েটারকে *Ready* করে (hint), তাই `while` লুপে রি-চেক বাধ্যতামূলক!", "Hoare transfers the monitor lock and execution immediately on `signal()`; Mesa merely marks the waiter Ready (hint), requiring a `while` re-check"),
          t("দুটো একদম অভিন্ন", "They are identical"),
        ],
        correctIndex: 2,
        explanation: t("Lampson ও Redell দেখিয়েছিলেন বাস্তবে Mesa বাস্তবায়ন করা অনেক সহজ — তাই POSIX, Java, C#, Rust সবখানেই Mesa semantics চলে!", "Virtually all real OSes and runtimes implement Mesa semantics."),
      },
      {
        id: "os-t3-l6-q4",
        question: t(
          "একটি সিঙ্গেল-থ্রেডেড `select()` সার্ভারকে মাল্টিকোর (৮ কোর) মেশিনের পুরো ক্ষমতা ব্যবহার করতে হলে কোন সত্যের মুখোমুখি হতে হয় (OSTEP §33.8)?",
          "To exploit all 8 CPU cores with an event-based server (OSTEP §33.8), what classic challenge returns?",
        ),
        options: [
          t("TCP কাজ করা বন্ধ করে দেয়", "TCP stops working"),
          t("একাধিক ইভেন্ট হ্যান্ডলার সমান্তরালে চালাতে গেলে শেয়ার্ড ডেটায় আবার সেই **locks ও synchronization সমস্যা** ফিরে আসে!", "Running multiple event handlers/loops in parallel over shared state brings back **critical sections and locking!**"),
          t("`poll()` স্বয়ংক্রিয়ভাবে বন্ধ হয়ে যায়", "`poll()` disables itself"),
          t("মেমোরি অ্যাড্রেস ৮ গুণ বড় হয়", "Pointers become 8× wider"),
        ],
        correctIndex: 1,
        explanation: t("তাই Nginx/Node.js-এর মতো সিস্টেমগুলো সাধারণত শেয়ার্ড-নাথিং প্রসেস (বা প্রতি কোরে আলাদা আইসোলেটেড ইভেন্ট লুপ) চালায়!", "Shared-nothing worker processes avoid reintroducing heavy locking across cores."),
      },
    ],
    furtherReading: [
      {
        title: "Operating Systems: Three Easy Pieces (OSTEP)",
        author: "Remzi H. Arpaci-Dusseau & Andrea C. Arpaci-Dusseau",
        section: t(
          "Ch 33: Event-based Concurrency — §33.1–33.9 (বই পৃ. ৪২৭–৪৩৮; `33_threads-events.pdf` পৃ. ১–১২) এবং Appendix D: Monitors (Deprecated) — D.1–D.9 (`34_threads-monitors.pdf` পৃ. ১–১৩)",
          "Ch 33: Event-based Concurrency (`33_threads-events.pdf` pp. 1–12; book pp. 427–438) & Appendix D: Monitors (Deprecated) (`34_threads-monitors.pdf` pp. 1–13)",
        ),
        isFree: true,
        url: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
      },
      {
        title: "Cooperative Task Management Without Manual Stack Management",
        author: "Adya, Howell, Theimer, Bolosky, Douceur",
        section: t("USENIX ATC '02 — OSTEP `33_threads-events.pdf` পৃ. ৭, ৯, ১১ [A+02]", "Cited as [A+02] in OSTEP `33_threads-events.pdf` pp. 7, 9, 11"),
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে: ৫টি Event ও Monitor শব্দ", "Before You Start: 5 Event & Monitor Terms"),
        intro: t("`select`/`poll` আর `async`/`await`-এর সেতু বন্ধন।", "Five concepts bridging classic OS theory and modern async servers."),
        terms: [
          { term: "Event Loop", meaning: t("একটি লুপ যা ready ইভেন্ট ধরে একে একে ছোট হ্যান্ডলার চালায় (`while(1) { getEvents(); process(); }`)।", "Loop pulling ready I/O events and dispatching non-blocking handlers sequentially.") },
          { term: "select() / poll()", meaning: t("একাধিক fd একসাথে পর্যবেক্ষণ করার POSIX syscall (`epoll` এর পূর্বসূরি)।", "POSIX I/O multiplexing calls returning whichever fds are ready.") },
          { term: "Continuation", meaning: t("ইভেন্ট শেষ হওয়ার পর পরের ধাপের জন্য সংরক্ষিত স্টেট (যেমন সকেট `sd`)।", "Saved context passed across async callbacks when the call stack unwinds.") },
          { term: "Monitor", meaning: t("অবজেক্ট-ভিত্তিক অ্যাবস্ট্রাকশন যা লক + CV queue-কে ভেতরে এনক্যাপসুলেট করে।", "Synchronization object pairing an implicit mutex with condition wait queue(s).") },
          { term: "Hybrid (Flash [PDZ99])", meaning: t("নেটওয়ার্কের জন্য Event Loop, আর ব্লকিং ডিস্ক I/O-র জন্য ছোট হেল্পার থ্রেড পুল!", "Events for network concurrency + helper thread pool for blocking disk calls.") },
        ],
      },
      naiveExample: {
        heading: t("নাইভ কোড: ইভেন্ট লুপে একটি ব্লকিং `sleep()` / `read()`!", "Naive Code: Blocking Inside a Single-Threaded Event Loop"),
        intro: t("১টি ক্লায়েন্টের ধীর ডিস্ক/API কল বাকি ৯৯৯ জন ক্লায়েন্টকে জিম্মি করে ফেলে!", "One slow blocking call inside `processEvent()` freezes EVERY connected client:"),
        lang: "c",
        code: `while (1) {
    int ready = poll(fds, n, -1);
    for (int i = 0; i < n; i++) {
        if (fds[i].revents & POLLIN) {
            /* BUG: blocking 5s disk/DB call inside the event loop! */
            char *page = blocking_read_from_slow_disk();
            send_reply(fds[i].fd, page);
        }
    }
}`,
        output: `All 999 other fast requests stall for 5,000 ms (p99 latency disaster!)`,
        whyItFailed: [
          t("সিঙ্গেল-থ্রেডেড ইভেন্ট লুপে আর কোনো থ্রেড নেই — তাই ব্লকিং কল মানেই **পুরো সার্ভার ঘুম!**", "No other thread exists to serve ready clients while one handler blocks."),
          t("সমাধান: Async I/O (`io_uring` / `aio_read`) অথবা একটি ওয়ার্কার থ্রেড পুলে ডিস্ক কাজ অফলোড করে রেজাল্ট ইভেন্ট-কিউতে ফিরিয়ে আনা!", "Offload blocking disk/CPU work to async I/O or a helper thread pool."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: `select()`-এর ৩টি ম্যাক্রো (OSTEP Fig 33.1)", "Step 1: Tracing `select()` Bitmasks"),
          explain: t("প্রতিটি লুপে `FD_ZERO` → `FD_SET` → `select()` → `FD_ISSET` — কারণ `select()` নিজেই সেটটিকে ওভাররাইট করে দেয়!", "`select()` mutates `readFDs` in place, so you MUST rebuild it every iteration!"),
          lang: "c",
          code: `fd_set readFDs;
FD_ZERO(&readFDs);
for (int fd = minFD; fd <= maxFD; fd++) FD_SET(fd, &readFDs);
int rc = select(maxFD + 1, &readFDs, NULL, NULL, NULL);
for (int fd = minFD; fd <= maxFD; fd++)
    if (FD_ISSET(fd, &readFDs)) processFD(fd);`,
          output: `Only ready sockets fire processFD(fd)!`,
          breakdown: [
            t("লক্ষ করো: ১ম আর্গুমেন্ট **`maxFD + 1`**, `maxFD` নয়! (OSTEP Fig 33.1)।", "First argument is `maxFD + 1` because `select()` scans `0 .. nfds - 1`."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: POSIX `aiocb` / `aio_read()` (OSTEP §33.6)", "Step 2: Non-Blocking Disk via `aio_read()`"),
          explain: t("ডিস্ক রিড শুরু করেই ইভেন্ট লুপ সাথে সাথে রিটার্ন পায়!", "Submit the disk request and return to the event loop immediately:"),
          lang: "c",
          code: `struct aiocb cb = {
    .aio_fildes = fd,
    .aio_offset = 0,
    .aio_buf    = buf,
    .aio_nbytes = 4096
};
// aio_read(&cb);     -> starts background read, returns immediately!
// aio_error(&cb);    -> 0 when done, EINPROGRESS while still reading!`,
          output: `Event loop keeps serving network traffic while disk DMA runs!`,
          breakdown: [
            t("আধুনিক Linux-এ `aio_*`-এর বদলে **`io_uring`** একই submission/completion রিং দিয়ে নেটওয়ার্ক ও ডিস্ক দুটোই এক API-তে সামলায়!", "Linux `io_uring` unifies disk and network async I/O inside lock-free kernel ring buffers."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: C `continuation` ম্যাপ বনাম `async`/`await`", "Step 3: Manual Continuation Table"),
          explain: t("`aio_read` শেষ হলে কোন সকেটে পাঠাবে তা মনে রাখতে `{ fd, sd, buf }` স্ট্রাক্ট জমিয়ে রাখো!", "Map each in-flight disk request to its awaiting socket:"),
          lang: "c",
          code: `typedef struct {
    int file_fd;
    int client_sd;   // saved continuation state!
    char buf[4096];
} read_ctx_t;
/* When disk read finishes: write(ctx->client_sd, ctx->buf, n); free(ctx); */`,
          output: `No blocked thread stack — just a tiny heap struct per in-flight request!`,
          breakdown: [
            t("Rust/C#/JS-এ `await readAsync()` লিখলে কম্পাইলার ঠিক এই `read_ctx_t` স্ট্রাক্টটাই গোপনে তৈরি করে!", "Modern `async`/`await` literally generates `read_ctx_t` state machines automatically."),
          ],
        },
      ],
      symbolWarning: {
        title: t("ইভেন্ট ও মনিটর চিহ্ন", "Event & Monitor Traps"),
        items: [
          { symbol: "maxFD + 1", context: t("`select(nfds, ...)`", "`select()` 1st arg"), meaning: t("`0` থেকে `nfds-1` পর্যন্ত দেখে — তাই `+1` ভুললে শেষ fd কখনোই চেক হবে না!", "Omitting `+1` silently skips the highest descriptor.") },
          { symbol: "FD_SETSIZE", context: t("`select()` সীমা", "`select()` limit"), meaning: t("সাধারণত `1024`; এর চেয়ে বড় fd দিলে মেমোরি করাপশন! তাই `poll`/`epoll` ব্যবহার করো।", "Passing fd >= 1024 overflows `fd_set`! Prefer `poll()` or `epoll`.") },
          { symbol: "EINPROGRESS", context: t("`aio_error(&cb)`", "`aio_error()`"), meaning: t("ত্রুটি নয় — I/O এখনো চলছে; কেবল `0` এলে সম্পন্ন!", "Normal 'still running' return code — not a failure.") },
        ],
      },
      expressionInspector: [
        { expr: "fds[i].fd = -1", type: "poll convention", value: "ignored slot", explanation: t("`poll()` নেগেটিভ `fd` স্লটগুলো স্বয়ংক্রিয়ভাবে এড়িয়ে যায়।", "Cleanly disables a closed descriptor without compacting the array.") },
        { expr: "FD_ISSET(fd, &readFDs)", type: "bool", value: "ready to read", explanation: t("`select()` ফেরার পর কোন fd-তে ডেটা এসেছে তা পরীক্ষা করে।", "Tests whether `fd` remained set after `select()`.") },
        { expr: "Monitor.PulseAll(_gate)", type: "void", value: "Mesa broadcast", explanation: t("C# Monitor-এর একক কিউতে সব ওয়েটারকে জাগিয়ে নিরাপদ রি-চেক করায়।", "Prevents lost role-specific wakeups on single-queue monitors.") },
      ],
      traps: [
        {
          title: t("ইভেন্ট লুপে `select()`-এ `fd_set` রিসেট না করা", "Not Rebuilding `fd_set` Before Every `select()`"),
          severity: "crash",
          lang: "c",
          incorrectCode: `FD_SET(fd1, &readFDs); FD_SET(fd2, &readFDs);
while (1) {
    select(maxFD + 1, &readFDs, NULL, NULL, NULL); // wipes unready bits!
}`,
          errorOutput: `After fd1 fires once, fd2 is permanently muted forever!`,
          correctCode: `while (1) {
    readFDs = master_set; // copy untouched master set every loop!
    select(maxFD + 1, &readFDs, NULL, NULL, NULL);
}`,
          explanation: t("`select()` ইনপুট বিটমাস্ককে আউটপুট হিসেবে বদলে ফেলে — তাই সবসময় একটি `master_set` থেকে কপি করো।", "Always copy from an unmodified `master_set` before each `select()` call."),
        },
        {
          title: t("`select()`-এ ১০২৪-এর বেশি fd যোগ করে বাফার ওভারফ্লো", "Exceeding `FD_SETSIZE` (1024) in `select()`"),
          severity: "security",
          lang: "c",
          incorrectCode: `int sd = accept(listen_fd, ...); // returns fd = 1500 under load!
FD_SET(sd, &readFDs); // writes past end of 1024-bit fd_set!`,
          errorOutput: `Stack buffer overflow / silent memory corruption at high concurrency`,
          correctCode: `/* Use poll() or Linux epoll (no 1024 descriptor ceiling!) */`,
          explanation: t("প্রোডাকশন সার্ভারে কখনোই `select()` ব্যবহার করো না — `poll()`/`epoll`/`kqueue`/`IOCP` বেছে নাও!", "Use `poll()` for simple portability and `epoll`/`kqueue` for high-connection servers."),
        },
        {
          title: t("ইভেন্ট লুপে অ-অ্যাসিঙ্ক্রোনাস CPU বা `open()`/`read()` ব্লক", "Hidden Blocking Disk or Heavy CPU Inside Handler"),
          severity: "perf",
          lang: "c",
          incorrectCode: `/* Inside HTTP event callback: synchronously hashing password (200ms) or reading cold disk */`,
          errorOutput: `Server throughput drops from 50,000 req/s to 5 req/s!`,
          correctCode: `/* Offload CPU/disk blocking work to worker thread pool or io_uring */`,
          explanation: t("Node.js `libuv` থ্রেড পুল ও Flash [PDZ99] ঠিক এইভাবেই ইভেন্ট লুপকে মুক্ত রাখে।", "Isolate slow disk and CPU work off the event loop onto a worker pool or `io_uring`."),
        },
      ],
      advancedDive: {
        heading: t("গভীরে: Threads vs Events (Ousterhout বনাম Capriccio) ও `io_uring`", "Deep Dive: The Great Debate & Modern `io_uring`"),
        intro: t("কোনটা সেরা — Threads নাকি Events? ৩০ বছর ধরে সেরা সিস্টেম ইঞ্জিনিয়াররা এই প্রশ্নের উত্তর খুঁজেছেন!", "Neither model wins everywhere — modern systems blend the best of both."),
        blocks: [
          {
            title: t("Ousterhout [O96] বনাম Capriccio [vB+03] ও SEDA [WCB01]", "The Classic Systems Debate"),
            body: t("John Ousterhout বলেছিলেন GUI ও I/O-র জন্য লক-মুক্ত ইভেন্ট লুপ অনেক সহজ [O96]। পাল্টা গবেষণায় Capriccio [vB+03] দেখিয়েছিল হালকা ইউজার-লেভেল থ্রেড (আজকের **Go goroutines**!) দিয়েও লক্ষ কানেকশন স্কেল করা যায়। আর **SEDA** [WCB01] দেখাল ইভেন্ট-কিউ আর থ্রেড-পুলের হাইব্রিড (যেমন আধুনিক **Tokio**, **.NET ThreadPool**, **Nginx**) বাস্তবে সবচেয়ে শক্তিশালী!", "Today's winners hybridize both: Go goroutines, Rust Tokio M:N work-stealing runtimes, and .NET's async thread pool blend linear stack ergonomics with non-blocking OS I/O."),
          },
          {
            title: t("ইউনিফায়েড Async I/O: Linux `io_uring`", "Beyond `select` + `aio_read` Split"),
            body: t("OSTEP §33.8 অভিযোগ করেছিল যে নেটওয়ার্ক (`select`) আর ডিস্ক (`aio_read`) একসাথে মেলানো কষ্টের। আধুনিক Linux-এর **`io_uring`** (2019+) শেয়ার্ড রিং বাফারে দুটোকেই এক সুতোয় গেঁথে syscall খরচও কমিয়ে এনেছে!", "Linux `io_uring` finally fulfills the unified async I/O dream for both disk and network."),
          },
        ],
        checklist: [
          t("আমি ইভেন্ট লুপে কখনো ব্লকিং syscall বা দীর্ঘ CPU লুপ চালাই না।", "I keep event-loop handlers strictly non-blocking and fast."),
          t("আমি `select()`-এর `FD_SETSIZE` সীমা ও `fd_set` রিসেট নিয়ম জানি।", "I know why `poll()`/`epoll` supersede `select()` in production."),
          t("আমি বুঝি `async`/`await` কীভাবে OSTEP-এর ম্যানুয়াল continuation অটোমেট করে।", "I can connect `async`/`await` directly to manual continuation state machines."),
          t("আমি Hoare বনাম Mesa মনিটর ও Java/C# `while` + `notifyAll`/`PulseAll` নিয়ম জানি।", "I know why OOP monitors use Mesa semantics with `while` and `PulseAll()` when single-queued."),
        ],
      },
      practicePrompt: {
        title: t("অনুশীলনী: Non-blocking `poll()` Echo Loop (Timeout সহ)", "Exercise: Add Periodic Heartbeat Timeout to `poll()`"),
        prompt: t(
          "উপরের C `poll()` উদাহরণটিতে `timeout = 200` ms দিয়ে এমনভাবে আপডেট করো যাতে কোনো পাইপে ডেটা না এলে প্রতি ২০০ ms-এ `[tick] idle event loop heartbeat` প্রিন্ট হয় এবং ডেটা এলেই সাথে সাথে পড়ে ফেলা হয় (এবং শেষে পরিষ্কারভাবে বন্ধ হয়)!",
          "Modify the C `poll()` event loop with `timeout = 200` ms so idle intervals print a heartbeat while ready pipe data is dispatched immediately.",
        ),
        hint: t("`poll()` `0` রিটার্ন করলে তার মানেই টাইমআউট হয়েছে (`> 0` মানে অন্তত ১টি fd প্রস্তুত, `< 0` মানে এরর)।", "Check `ready == 0` for timeout ticks versus `ready > 0` for ready descriptors."),
        lang: "c",
        sampleSolution: `int ready = poll(fds, 2, 200);
if (ready < 0) { perror("poll"); break; }
if (ready == 0) {
    printf("[tick] idle event loop heartbeat\\n");
    continue;
}`,
      },
      extraQuiz: [
        {
          id: "os-t3-l6-q5",
          question: t(
            "OSTEP §33.8-এ উল্লেখিত API পরিবর্তনের (API drift) সমস্যাটি ইভেন্ট-বেসড কোডে এত বিপজ্জনক কেন?",
            "Why is a library function silently changing from non-blocking to blocking especially painful in event-based code (OSTEP §33.8)?",
          ),
          options: [
            t("কারণ ইভেন্ট হ্যান্ডলারটিকে ভেঙে দুটি আলাদা অংশ ও continuation-এ ভাগ করতে হয় — নইলে পুরো সার্ভারটাই জমে যাবে!", "The caller must be split into two callbacks + a continuation struct, or else it stalls the entire server"),
            t("এটি কম্পাইলার ক্র্যাশ করায়", "It crashes the compiler"),
            t("এটি শুধু C ভাষাতেই ঘটে", "Only affects C"),
            t("এতে লক দ্বিগুণ হয়ে যায়", "Doubles lock count"),
          ],
          correctIndex: 0,
          explanation: t("একই কারণে আধুনিক `async`/`await`-এও 'function coloring' নিয়ে এত আলোচনা হয়!", "This is the root of the famous 'function coloring' tension in evented/async systems."),
        },
        {
          id: "os-t3-l6-q6",
          question: t(
            "OSTEP Appendix D.8-এ বর্ণিত Java `synchronized` বা C# `Monitor`-এ **১টি** wait queue থাকায় `BoundedBuffer` বানালে কী করতে হয়?",
            "In Java's original `synchronized` monitor or C# `Monitor`, only one wait queue exists per object. How do you safely solve Producer/Consumer?",
          ),
          options: [
            t("`notify()`/`Pulse()` ডাকলেই যথেষ্ট", "Call `notify()`/`Pulse()`"),
            t("`if` লুপ ব্যবহার করো", "Use `if` instead of `while`"),
            t("লক বাদ দাও", "Drop the lock"),
            t("`while` লুপের সাথে **`notifyAll()` / `PulseAll()`** ডাকো (অথবা আধুনিক `Condition` / `Channel<T>` ব্যবহার করো!)", "Use `while` + **`notifyAll()`/`PulseAll()`** (or separate `Condition` / `Channel<T>`)"),
          ],
          correctIndex: 3,
          explanation: t("OSTEP `34_threads-monitors.pdf` পৃ. ১১–১২: `notify()` ভুল দলের থ্রেডকে জাগিয়ে সবাইকে ঘুমিয়ে ফেলতে পারে; `notifyAll()`/`PulseAll()` সেটা ঠেকায়।", "Broadcast avoids wrong-role stranded sleeps, while modern explicit conditions/channels avoid thundering herds."),
        },
      ],
      nextBridge: {
        text: t(
          "অভিনন্দন — তুমি **OS Concurrency (Tier 3)**-এর পুরো ৬টি অধ্যায় জয় করে ফেলেছো! এবার আমরা নামব তৃতীয় ও শেষ মহাদেশ **Persistence (Tier 4)**-এ: ফাইল, ডিরেক্টরি, ইনোড (inode), VSFS ডিস্ক লেআউট এবং Distributed RPC!",
          "Congratulations — you conquered all 6 **OS Concurrency** chapters! Next, enter the third pillar (**Persistence, Tier 4**): files, directories, inodes, VSFS layout, and distributed RPC!",
        ),
        nextSlug: "ostep-files-dirs-api",
        nextTitle: t("Files, Directories ও POSIX API", "Files, Directories & POSIX API"),
      },
    },
  },
];
