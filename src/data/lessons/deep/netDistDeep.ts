import type { DeepChapterContent } from "@/types/content";

export const NET_DIST_DEEP_MAP: Record<string, DeepChapterContent> = {
  "locks-deadlock-event-loop": {
    primer: {
      title: {
        bn: "শুরু করার আগে ৫টি মূল কনকারেন্সি ধারণা",
        en: "Five Concurrency Concepts You Need First",
      },
      intro: {
        bn: "মাল্টি-থ্রেডেড বাগ ও ডেডলক বুঝতে হলে নিচের ৫টি শব্দ একদম পরিষ্কার থাকা চাই—একবার গেঁথে গেলে যেকোনো ফ্রিজ হওয়া সার্ভারের কারণ চোখে দেখেই ধরতে পারবে।",
        en: "Before dissecting deadlocks and async runtimes, lock in these five foundational terms—they explain almost every production hang.",
      },
      terms: [
        {
          term: "Mutex (Mutual Exclusion)",
          meaning: {
            bn: "একটি লক প্রিমিটিভ যা নিশ্চিত করে যে একই সময়ে কেবল **একটি** থ্রেড শেয়ার্ড ডেটা পরিবর্তন করতে পারবে; বাকি থ্রেডগুলো লক ছাড়া পর্যন্ত অপেক্ষা করে।",
            en: "A synchronization lock guaranteeing that at most **one** thread accesses a protected resource at a time while others block.",
          },
        },
        {
          term: "Critical Section",
          meaning: {
            bn: "কোডের সেই অংশ যেখানে একাধিক থ্রেডের শেয়ার্ড স্টেট পড়া বা লেখা হয়। এই অংশ যত ছোট হবে, পারফরম্যান্স তত ভালো হবে।",
            en: "The region of code touching shared mutable state. Keeping it minimal lowers waiting time across cores.",
          },
        },
        {
          term: "Coffman's 4 Conditions",
          meaning: {
            bn: "ডেডলক ঘটার ৪টি আবশ্যিক শর্ত: **Mutual Exclusion**, **Hold & Wait**, **No Preemption**, এবং **Circular Wait**। যেকোনো একটি ভাঙলেই ডেডলক অসম্ভব।",
            en: "The four necessary conditions for deadlock: **Mutual Exclusion**, **Hold & Wait**, **No Preemption**, and **Circular Wait**. Break any one and deadlock cannot occur.",
          },
        },
        {
          term: "Lock Contention",
          meaning: {
            bn: "যখন বহু থ্রেড একই হট লক পাওয়ার জন্য সারিবদ্ধ হয়ে দাঁড়িয়ে থাকে এবং CPU কোর থাকা সত্ত্বেও থ্রুপুট ধসে পড়ে।",
            en: "Throughput collapse when many threads queue up competing for the same hot lock, serializing work across CPU cores.",
          },
        },
        {
          term: "Event Loop (epoll / io_uring)",
          meaning: {
            bn: "একটি নন-ব্লকিং লুপ যা OS কার্নেলকে বলে দেয় কোন সকেটে ডেটা এসেছে—ফলে হাজারো কানেকশন চালাতে হাজারো থ্রেড ও লক লাগে না।",
            en: "A non-blocking reactor driven by kernel I/O notifications (`epoll`/`kqueue`/`io_uring`), letting few threads serve tens of thousands of sockets.",
          },
        },
      ],
    },

    naiveExample: {
      heading: {
        bn: "প্রথম চেষ্টা: লক অর্ডার ছাড়া ব্যাংক ট্রান্সফার (AB/BA Deadlock!)",
        en: "First Attempt: Unordered Account Transfer (Classic AB/BA Deadlock)",
      },
      intro: {
        bn: "একটি থ্রেড অ্যাকাউন্ট A থেকে B-তে টাকা পাঠাচ্ছে, ঠিক একই সময়ে অন্য থ্রেড B থেকে A-তে পাঠাচ্ছে। প্রতিটি লক আলাদাভাবে ঠিক মনে হলেও দুজন পরস্পরের জন্য অনন্তকাল আটকে যাবে!",
        en: "Thread 1 transfers from Account A to B while Thread 2 transfers from B to A. Each function looks spotless in isolation—yet together they freeze forever!",
      },
      lang: "c",
      code: `#include <pthread.h>
#include <stdio.h>
#include <unistd.h>

typedef struct {
    int id;
    long balance;
    pthread_mutex_t mu;
} Account;

void transfer_buggy(Account *from, Account *to, long amt) {
    pthread_mutex_lock(&from->mu);
    printf("Thread locked Account %d, waiting for %d...\\n", from->id, to->id);
    usleep(1000); // widens the race window!
    pthread_mutex_lock(&to->mu);

    from->balance -= amt;
    to->balance   += amt;

    pthread_mutex_unlock(&to->mu);
    pthread_mutex_unlock(&from->mu);
}`,
      output: `Thread locked Account 1, waiting for 2...
Thread locked Account 2, waiting for 1...
(Process hangs forever — 0% CPU, both threads blocked in futex_wait)`,
      whyItFailed: [
        {
          bn: "Thread 1 ধরল `Account 1`-এর লক এবং চাইল `Account 2`; একই মুহূর্তে Thread 2 ধরল `Account 2` এবং চাইল `Account 1`—এটিই **Circular Wait**।",
          en: "Thread 1 holds `Account 1` waiting for `Account 2` while Thread 2 holds `Account 2` waiting for `Account 1`—a textbook **Circular Wait**.",
        },
        {
          bn: "কোনো থ্রেডই নিজের ধরা লক ছাড়বে না (**No Preemption** + **Hold & Wait**), তাই কার্নেল দুটি থ্রেডকেই চিরতরে ঘুম পাড়িয়ে রাখবে।",
          en: "Neither thread will surrender its held mutex (**Hold & Wait** + **No Preemption**), leaving both parked permanently in the kernel.",
        },
        {
          bn: "সার্ভার মনিটরিংয়ে CPU প্রায় ০% দেখাবে কিন্তু API রিকোয়েস্টগুলো টাইমআউট হয়ে একে একে ধসে পড়বে!",
          en: "Metrics show near-0% CPU while request queues fill up and every dependent endpoint times out.",
        },
      ],
    },

    microSteps: [
      {
        stepTitle: {
          bn: "ধাপ ১: একক Critical Section সুরক্ষিত করো (`pthread_mutex`)",
          en: "Step 1: Protect a Single Critical Section (`pthread_mutex`)",
        },
        explain: {
          bn: "প্রথমেই নিশ্চিত করো যে একটি অ্যাকাউন্টের ব্যালেন্স পড়ার ও লেখার কাজটি অবিচ্ছেদ্যভাবে একটি লকের ভেতরে ঘটে।",
          en: "Start by wrapping reads and writes of a single shared balance inside a matching lock/unlock pair.",
        },
        lang: "c",
        code: `#include <pthread.h>
#include <stdio.h>

typedef struct { int id; long balance; pthread_mutex_t mu; } Account;

void deposit(Account *acc, long amt) {
    pthread_mutex_lock(&acc->mu);
    acc->balance += amt;
    printf("Account %d balance = %ld\\n", acc->id, acc->balance);
    pthread_mutex_unlock(&acc->mu);
}`,
        output: `Account 1 balance = 1500`,
        breakdown: [
          {
            bn: "লক নেওয়া ও ছাড়ার মাঝে কেবল মিনিমাম ইন-মেমোরি আপডেট রাখাই নিরাপদ অভ্যাস।",
            en: "Keep only minimal in-memory state mutations between lock and unlock.",
          },
          {
            bn: "একটি মাত্র লক থাকলে কখনোই AB/BA চক্র তৈরি হতে পারে না।",
            en: "Acquiring only one lock at a time can never form a multi-lock cycle.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ২: Global Lock Ordering দিয়ে Circular Wait ভাঙো",
          en: "Step 2: Break Circular Wait With Global Lock Ordering",
        },
        explain: {
          bn: "দুটি লক একসাথে নিতে হলে পুরো প্রোগ্রামে একটি সর্বজনীন নিয়ম মানো: **সবসময় ছোট ID আগে লক করো**। সাথে `from == to` সেলফ-ডেডলক গার্ড রাখো।",
          en: "When acquiring two locks, enforce a total global order: **always lock the smaller ID first**, and guard against `from == to` self-deadlock.",
        },
        lang: "c",
        code: `#include <pthread.h>
#include <stdio.h>

typedef struct { int id; long balance; pthread_mutex_t mu; } Account;

void transfer_safe(Account *from, Account *to, long amt) {
    if (from->id == to->id) return; // prevent self-deadlock!
    Account *first  = (from->id < to->id) ? from : to;
    Account *second = (from->id < to->id) ? to   : from;

    pthread_mutex_lock(&first->mu);
    pthread_mutex_lock(&second->mu);

    from->balance -= amt;
    to->balance   += amt;
    printf("Transferred %ld: %d->%d\\n", amt, from->id, to->id);

    pthread_mutex_unlock(&second->mu);
    pthread_mutex_unlock(&first->mu);
}`,
        output: `Transferred 200: 1->2
Transferred 50: 2->1`,
        breakdown: [
          {
            bn: "Thread 1 (`1 -> 2`) এবং Thread 2 (`2 -> 1`) দুজনেই আগে `Account 1` চাইবে—তাই চক্র তৈরি হওয়া গাণিতিকভাবে অসম্ভব।",
            en: "Both `1 -> 2` and `2 -> 1` request `Account 1` first, making a cycle mathematically impossible.",
          },
          {
            bn: "রিভার্স অর্ডারে আনলক (`second` তারপর `first`) করা পরিষ্কার শৃঙ্খলা বজায় রাখে।",
            en: "Unlocking in reverse order (`second` then `first`) keeps lock nesting clean and symmetric.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ৩: Critical Section ছোট রাখো (Lock Granularity)",
          en: "Step 3: Shrink the Critical Section to Cut Contention",
        },
        explain: {
          bn: "ডেডলক না থাকলেও লকের ভেতরে ভারী কম্পিউটেশন বা নেটওয়ার্ক I/O করলে বাকি সব থ্রেড আটকে থাকবে। Rust-এ ব্লক স্কোপ দিয়ে দ্রুত গার্ড ড্রপ করো।",
          en: "Even deadlock-free code crawls if slow work runs under a lock. Compute outside the lock and drop the Rust `MutexGuard` immediately.",
        },
        lang: "rust",
        code: `use std::sync::Mutex;

fn record_metric(total: &Mutex<u64>, raw_payload: &str) -> u64 {
    // Expensive parsing happens OUTSIDE the lock!
    let parsed: u64 = raw_payload.trim().parse().unwrap_or(0);

    let updated = {
        let mut guard = total.lock().unwrap();
        *guard += parsed;
        *guard
    }; // MutexGuard dropped here — lock released!

    println!("Updated metric: {updated}");
    updated
}`,
        output: `Updated metric: 420`,
        breakdown: [
          {
            bn: "স্ট্রিং পার্সিং ও `println!` লকের বাইরে থাকায় লক হোল্ড টাইম ন্যানোসেকেন্ডে নেমে আসে।",
            en: "Moving parsing and I/O outside the braces reduces lock hold time to nanoseconds.",
          },
          {
            bn: "Rust-এর RAII `MutexGuard` ব্র্যাকেট শেষ হলেই স্বয়ংক্রিয়ভাবে আনলক করে দেয়—প্যানিক হলেও লক ঝুলে থাকে না।",
            en: "Rust's RAII `MutexGuard` releases automatically at scope exit even on early returns.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ৪: হাজারো I/O কাজের জন্য নন-ব্লকিং Event Loop / Async",
          en: "Step 4: Non-Blocking Event Loops & Async Concurrency",
        },
        explain: {
          bn: "নেটওয়ার্ক ও ডেটাবেস অপেক্ষার জন্য প্রতি কানেকশনে একটি OS থ্রেড বসালে RAM ও context-switch খরচ বেড়ে যায়। `async/await` + `SemaphoreSlim` দিয়ে থ্রেড ব্লক না করেই কনকারেন্সি নিয়ন্ত্রণ করো।",
          en: "Spawning one OS thread per idle socket wastes stacks and context switches. Use `async/await` with `SemaphoreSlim.WaitAsync` to throttle concurrency without blocking ThreadPool threads.",
        },
        lang: "csharp",
        code: `using System;
using System.Threading;
using System.Threading.Tasks;

var gate = new SemaphoreSlim(initialCount: 2, maxCount: 2);

async Task FetchAsync(int id) {
    await gate.WaitAsync(); // yields thread to ThreadPool while waiting!
    try {
        await Task.Delay(50);
        Console.WriteLine($"Job {id} finished cleanly");
    } finally {
        gate.Release();
    }
}

await Task.WhenAll(FetchAsync(1), FetchAsync(2), FetchAsync(3));`,
        output: `Job 1 finished cleanly
Job 2 finished cleanly
Job 3 finished cleanly`,
        breakdown: [
          {
            bn: "`await gate.WaitAsync()` অপেক্ষার সময় OS থ্রেডটিকে ফ্রি করে দেয়, যাতে .NET ThreadPool অন্য রিকোয়েস্ট সার্ভ করতে পারে।",
            en: "`WaitAsync()` suspends the state machine and returns the OS thread to the ThreadPool while awaiting.",
          },
          {
            bn: "`try / finally` নিশ্চিত করে যে এক্সেপশন হলেও `gate.Release()` চলবে এবং স্লট লিক হবে না।",
            en: "Wrapping work in `try / finally` guarantees `Release()` executes even if the awaited call throws.",
          },
        ],
      },
    ],

    symbolWarning: {
      title: {
        bn: "সতর্কতা: কনকারেন্সি প্রিমিটিভগুলো দেখতে কাছাকাছি হলেও আচরণ ভিন্ন!",
        en: "Watch Out: Concurrency Primitives Behave Very Differently",
      },
      items: [
        {
          symbol: "pthread_mutex_lock",
          context: { bn: "Non-recursive ডিফল্ট লক (C)", en: "Default non-recursive mutex in C" },
          meaning: {
            bn: "একই থ্রেড দুবার একই মিউটেক্স লক করলে নিজেই নিজের ওপর আটকে (self-deadlock) যায়।",
            en: "Locking the same default mutex twice on one thread causes an immediate self-deadlock.",
          },
        },
        {
          symbol: "Mutex<T> [Rust]",
          context: { bn: "ডেটাকে ভেতরে মোড়ানো লক", en: "Data-owning mutex" },
          meaning: {
            bn: "অন্যান্য ভাষার মতো শুধু কোড নয়, বরং ডেটা `T`-কে নিজের ভেতর বন্দি রাখে—লক ছাড়া ডেটা ছোঁয়াই অসম্ভব।",
            en: "Wraps the protected value `T` directly so accessing it without locking is a compile error.",
          },
        },
        {
          symbol: "lock (obj) vs await [C#]",
          context: { bn: "`lock` ব্লকের ভেতরে `await` নিষিদ্ধ", en: "No `await` inside C# `lock`" },
          meaning: {
            bn: "থ্রেড-অ্যাফিনিটির কারণে `lock` ব্লকে `await` কম্পাইল হয় না; async সিঙ্ক্রোনাইজেশনে `SemaphoreSlim.WaitAsync()` লাগে।",
            en: "Monitors require the same thread to exit; use `SemaphoreSlim.WaitAsync()` across `await` boundaries.",
          },
        },
        {
          symbol: "epoll / io_uring",
          context: { bn: "Linux কার্নেল I/O ইঞ্জিন", en: "Linux kernel async I/O engines" },
          meaning: {
            bn: "`epoll` readiness জানায় (সকেট পড়ার জন্য রেডি); `io_uring` রিং বাফারে পুরো I/O অপারেশন জমা দিয়ে completion জানায়।",
            en: "`epoll` notifies when descriptors are ready; `io_uring` submits and completes batched I/O via shared ring buffers.",
          },
        },
      ],
    },

    expressionInspector: [
      {
        expr: "(from->id < to->id) ? from : to",
        type: "Account*",
        value: "Lower-ID Account ptr",
        explanation: {
          bn: "একটি ডিটারমিনিস্টিক গ্লোবাল ক্রম তৈরি করে, যাতে দুই দিকের ট্রান্সফার সবসময় একই প্রথম লক চায়।",
          en: "Establishes a deterministic global ordering so opposing transfers always acquire the same first lock.",
        },
      },
      {
        expr: "first.balance.lock().unwrap()",
        type: "MutexGuard<'_, i64>",
        value: "Exclusive scoped lock",
        explanation: {
          bn: "RAII গার্ড রিটার্ন করে; ভ্যারিয়েবল স্কোপ ছাড়ার সাথে সাথেই `Drop` ট্রেইট মিউটেক্স আনলক করে দেয়।",
          en: "Returns an RAII guard whose `Drop` implementation automatically unlocks the mutex on scope exit.",
        },
      },
      {
        expr: "await gate.WaitAsync(ct)",
        type: "Task",
        value: "Non-blocking async permit",
        explanation: {
          bn: "থ্রেড ব্লক না করেই অ্যাসিঙ্ক পারমিট নেয় এবং `CancellationToken` দিয়ে টাইমআউট বা ক্যানসেল সাপোর্ট করে।",
          en: "Acquires a permit asynchronously without pinning a ThreadPool thread, supporting cooperative cancellation.",
        },
      },
      {
        expr: "epoll_wait(epfd, events, 64, -1)",
        type: "int",
        value: "Count of ready sockets",
        explanation: {
          bn: "একটি সিঙ্গেল ইভেন্ট-লুপ থ্রেডে এক কলেই ৬৪টি পর্যন্ত রেডি নেটওয়ার্ক ইভেন্ট তুলে আনে।",
          en: "Collects up to 64 ready socket events in one syscall for a single event-loop thread.",
        },
      },
    ],

    walkthroughTitle: {
      bn: "সম্পূর্ণ তুলনা: ডেডলক-মুক্ত লকিং ও ইভেন্ট লুপ (C, Rust, C#)",
      en: "Complete Walkthrough: Deadlock-Free Locking & Event Loops (C, Rust, C#)",
    },

    traps: [
      {
        title: {
          bn: "Trap 1 (C): এরর রিটার্নে `pthread_mutex_unlock` ভুলে যাওয়া → চিরস্থায়ী হ্যাং",
          en: "Trap 1 (C): Early Return Skipping `pthread_mutex_unlock` → Permanent Hang",
        },
        severity: "crash",
        lang: "c",
        incorrectCode: `int withdraw(Account *acc, long amt) {
    pthread_mutex_lock(&acc->mu);
    if (acc->balance < amt) {
        return -1; // BUG: mutex stays locked forever!
    }
    acc->balance -= amt;
    pthread_mutex_unlock(&acc->mu);
    return 0;
}`,
        errorOutput: `Thread 2 blocked indefinitely in pthread_mutex_lock(&acc->mu) — mutex leaked by early return`,
        correctCode: `int withdraw(Account *acc, long amt) {
    int rc = 0;
    pthread_mutex_lock(&acc->mu);
    if (acc->balance < amt) {
        rc = -1;
    } else {
        acc->balance -= amt;
    }
    pthread_mutex_unlock(&acc->mu);
    return rc;
}`,
        explanation: {
          bn: "C-তে RAII না থাকায় একটি মাত্র আর্লি `return` পুরো সার্ভিসকে ডেডলক করে ফেলতে পারে। সিঙ্গেল এক্সিট পয়েন্ট বা `goto unlock;` প্যাটার্ন ব্যবহার করো।",
          en: "Without RAII in C, a single forgotten unlock on an error branch strands every future caller forever. Funnel exits through one unlock path.",
        },
      },
      {
        title: {
          bn: "Trap 2 (Rust): Tokio-তে `.await`-এর ওপারে `std::sync::MutexGuard` ধরে রাখা",
          en: "Trap 2 (Rust): Holding `std::sync::MutexGuard` Across `.await` in Tokio",
        },
        severity: "perf",
        lang: "rust",
        incorrectCode: `async fn bad_handler(state: Arc<std::sync::Mutex<u64>>) {
    let mut guard = state.lock().unwrap();
    *guard += 1;
    send_network_rpc(*guard).await; // guard held across await!
}`,
        errorOutput: `error: future cannot be sent between threads safely (MutexGuard<'_, u64> is not Send)`,
        correctCode: `async fn good_handler(state: Arc<std::sync::Mutex<u64>>) {
    let snapshot = {
        let mut guard = state.lock().unwrap();
        *guard += 1;
        *guard
    }; // drop lock BEFORE awaiting I/O!
    send_network_rpc(snapshot).await;
}`,
        explanation: {
          bn: "অ্যাসিঙ্ক ওয়ার্ক-স্টিলিং রানটাইমে (Tokio) একটি টাস্ক `.await`-এর পর অন্য থ্রেডে রিজিউম হতে পারে, আর ব্লকিং মিউটেক্স ধরে I/O করলে ওয়ার্কার থ্রেড আটকে যায়। সবসময় `.await`-এর আগেই গার্ড ড্রপ করো!",
          en: "Work-stealing executors like Tokio may resume a task on a different thread after `.await`, and holding a synchronous lock over I/O starves worker threads. Drop the guard before awaiting.",
        },
      },
      {
        title: {
          bn: "Trap 3 (C#): Async মেথডে `.Result` বা `.Wait()` ডাকা → Sync-over-Async ডেডলক",
          en: "Trap 3 (C#): Calling `.Result` or `.Wait()` on a Task → Deadlock & Starvation",
        },
        severity: "crash",
        lang: "csharp",
        incorrectCode: `public string GetProfile(HttpClient http) {
    // Blocks the current thread waiting for a continuation that may need THIS thread!
    return http.GetStringAsync("https://api.example.com/me").Result;
}`,
        errorOutput: `Deadlock on UI/single-threaded SynchronizationContext or ThreadPool starvation under load`,
        correctCode: `public async Task<string> GetProfileAsync(HttpClient http, CancellationToken ct) {
    return await http.GetStringAsync("https://api.example.com/me", ct);
}`,
        explanation: {
          bn: "সিঙ্ক-ওভার-অ্যাসিঙ্ক (`.Result`/`.Wait()`) করলে থ্রেডপুল থ্রেডগুলো অলসভাবে আটকে পড়ে এবং সিঙ্গেল-থ্রেডেড কনটেক্সটে সরাসরি ডেডলক হয়। নিয়ম: **Async all the way down**।",
          en: "Blocking on async work via `.Result` or `.Wait()` deadlocks single-threaded contexts and exhausts the .NET ThreadPool under load. Always propagate `async`/`await` all the way up.",
        },
      },
    ],

    advancedDive: {
      heading: {
        bn: "Coffman-এর ৪ শর্ত, Sharded Locking এবং `epoll` / `io_uring` / `tokio` / `.NET ThreadPool`",
        en: "Coffman's 4 Conditions, Striped Locking & Modern Event Loops (`epoll` / `io_uring` / `tokio` / `.NET ThreadPool`)",
      },
      intro: {
        bn: "প্রোডাকশন সিস্টেমে শুধু ডেডলক এড়ানো যথেষ্ট নয়—কনটেনশন কমিয়ে স্কেল করা এবং সঠিক কনকারেন্সি মডেল বেছে নেওয়াই সিনিয়র ইঞ্জিনিয়ারিং।",
        en: "Production concurrency goes beyond avoiding freezes—it requires eliminating lock contention and matching the right execution model to CPU vs I/O workloads.",
      },
      blocks: [
        {
          title: {
            bn: "১. Coffman-এর ৪টি শর্তের কোনটি বাস্তবে ভাঙা যায়?",
            en: "1. Breaking Coffman's 4 Conditions in Real Systems",
          },
          body: {
            bn: "ডেডলক ঘটার জন্য ৪টি শর্ত একসাথে সত্য হতে হয়: Mutual Exclusion, Hold & Wait, No Preemption, এবং Circular Wait। অধিকাংশ বাস্তব সিস্টেমে **Circular Wait** ভাঙা হয় গ্লোবাল লক অর্ডারিং দিয়ে, অথবা **Hold & Wait** ভাঙা হয় `try_lock()` + র‍্যান্ডম ব্যাকঅফ (livelock এড়াতে) দিয়ে।",
            en: "All four Coffman conditions must hold simultaneously. In practice, teams break **Circular Wait** with strict global lock ordering, or break **Hold & Wait** using `try_lock()` with jittered backoff to avoid livelock.",
          },
        },
        {
          title: {
            bn: "২. Lock Granularity: একটি গ্লোবাল লক বনাম Sharded (Striped) Locks",
            en: "2. Lock Granularity: One Global Lock vs Sharded Locks",
          },
          body: {
            bn: "একটি `Mutex<HashMap>`-এ ৩২টি কোর একসাথে রাইট করলে ৩১টি কোর বসে থাকবে। ম্যাপটিকে ৬৪টি শার্ডে ভাগ করে `hash(key) % 64` অনুযায়ী আলাদা মিউটেক্স নিলে কনটেনশন প্রায় ৬৪ গুণ কমে যায়!",
            en: "Putting one `Mutex` around a global cache serializes all 32 CPU cores. Partitioning into 64 independent shards via `hash(key) % 64` slashes contention dramatically while staying simple.",
          },
          lang: "rust",
          code: `use std::collections::HashMap;
use std::sync::Mutex;

struct ShardedCache {
    shards: Vec<Mutex<HashMap<u64, String>>>,
}

impl ShardedCache {
    fn insert(&self, key: u64, val: String) {
        let idx = (key as usize) % self.shards.len();
        self.shards[idx].lock().unwrap().insert(key, val);
    }
}`,
        },
        {
          title: {
            bn: "৩. Single-Threaded Event Loops বনাম Work-Stealing Async Runtimes",
            en: "3. Event Loops (`epoll` / `io_uring`) & Work-Stealing (`tokio` / `.NET ThreadPool`)",
          },
          body: {
            bn: "Redis ও Node.js সিঙ্গেল-থ্রেডেড ইভেন্ট লুপ (`epoll`/`kqueue`) চালিয়ে লক ছাড়াই লাখো I/O অপারেশন করে—তবে সেখানে একটি ভারী CPU লুপ পুরো সার্ভার থামিয়ে দেয়! তাই আধুনিক Rust **Tokio** ও **.NET ThreadPool** (Windows IOCP / Linux epoll) অল্প কয়েকটি ওয়ার্কার থ্রেডে work-stealing চালায়, আর Linux-এর **io_uring** শেয়ার্ড রিং বাফারে ব্যাচড অ্যাসিঙ্ক কমপ্লিশন দিয়ে সিসকল ওভারহেড আরও কমিয়ে আনে।",
            en: "Redis and Node.js run single-threaded `epoll`/`kqueue` loops with zero lock overhead—but a single blocking CPU loop stalls every client. Modern **Tokio** and the **.NET ThreadPool** combine OS event notifications (IOCP/epoll) with multi-core work-stealing, while Linux **`io_uring`** pushes even further via lock-free submission/completion rings that minimize syscalls.",
          },
        },
      ],
      checklist: [
        {
          bn: "একাধিক লক একসাথে নিতে হলে সবসময় নির্দিষ্ট গ্লোবাল অর্ডার (যেমন ascending ID বা pointer address) মানো।",
          en: "Whenever acquiring 2+ locks, enforce a documented total lock order (e.g., ascending ID).",
        },
        {
          bn: "লক ধরে কখনো নেটওয়ার্ক কল, ডিস্ক I/O, বা অজানা কলব্যাক চালাবে না।",
          en: "Never perform network calls, disk I/O, or arbitrary callbacks while holding a mutex.",
        },
        {
          bn: "C#-এ `async` কোডে `.Result`/`.Wait()` নিষিদ্ধ করো এবং `lock`-এর বদলে `SemaphoreSlim.WaitAsync()` দাও।",
          en: "Ban `.Result`/`.Wait()` in async C# paths and use `SemaphoreSlim.WaitAsync()` for async critical sections.",
        },
        {
          bn: "হাই-কনটেনশন হট ডেটা স্ট্রাকচারে গ্লোবাল লকের বদলে sharded locks, atomics, বা `ConcurrentDictionary` ব্যবহার করো।",
          en: "Replace hot global locks with sharded locks, atomics, or concurrent collections like `ConcurrentDictionary`.",
        },
      ],
    },

    practicePrompt: {
      title: {
        bn: "মিনি চ্যালেঞ্জ: Rust-এ ডেডলক-মুক্ত `safe_transfer` লেখো",
        en: "Mini Challenge: Write Deadlock-Free `safe_transfer` in Rust",
      },
      prompt: {
        bn: "`struct Account { id: u64, balance: Mutex<i64> }` দেওয়া আছে। এমন একটি `safe_transfer(from: &Account, to: &Account, amount: i64) -> bool` ফাংশন লেখো যা (১) `from.id == to.id` হলে নিরাপদে `true` রিটার্ন করবে, (২) ছোট ID আগে লক করবে, এবং (৩) ব্যালেন্স কম থাকলে টাকা না কেটে `false` রিটার্ন করবে।",
        en: "Given `struct Account { id: u64, balance: Mutex<i64> }`, implement `safe_transfer(from, to, amount) -> bool` that guards `from.id == to.id`, locks in ascending ID order, and returns `false` if `from` has insufficient balance.",
      },
      hint: {
        bn: "`if from.id < to.id` চেক করে `(first, second)` বেছে নাও, দুটি লক নেওয়ার পর `from`-এর ব্যালেন্স `amount`-এর চেয়ে বড় বা সমান কিনা যাচাই করে তবেই আপডেট করো।",
        en: "Order `(first, second)` by `id`, acquire both guards, then map back which guard belongs to `from` and `to` before checking `>= amount`.",
      },
      lang: "rust",
      sampleSolution: `use std::sync::Mutex;

struct Account {
    id: u64,
    balance: Mutex<i64>,
}

fn safe_transfer(from: &Account, to: &Account, amount: i64) -> bool {
    if amount <= 0 || from.id == to.id {
        return true;
    }
    let forward = from.id < to.id;
    let (first, second) = if forward { (from, to) } else { (to, from) };

    let mut g1 = first.balance.lock().unwrap();
    let mut g2 = second.balance.lock().unwrap();

    let (src, dst) = if forward { (&mut *g1, &mut *g2) } else { (&mut *g2, &mut *g1) };
    if *src < amount {
        return false;
    }
    *src -= amount;
    *dst += amount;
    true
}`,
    },

    nextBridge: {
      text: {
        bn: "একটি মেশিনের ভেতরে থ্রেড ও ইভেন্ট লুপ কীভাবে নির্বিঘ্নে চলে তা এখন পরিষ্কার। কিন্তু তোমার সার্ভার যখন নেটওয়ার্ক পেরিয়ে অন্য মেশিনের সাথে কথা বলে—**কীভাবে `TCP` ও `TLS 1.3` প্যাকেটের পর প্যাকেট নিরাপদে পৌঁছে দেয়?** চলো পরের চ্যাপ্টারে!",
        en: "You now control concurrency inside a single host. Next, let's cross the network wire: **how do IPv4, TCP, and TLS 1.3 establish fast, encrypted connections across the internet?**",
      },
      nextSlug: "ipv4-tcp-tls-handshake",
      nextTitle: { bn: "TCP 3-Way Handshake ও TLS 1.3", en: "TCP 3-Way Handshake & TLS 1.3" },
    },

    extraTradeoffs: [
      {
        label: { bn: "Auto-Unlock on Error", en: "Auto-Unlock on Error" },
        c: { bn: "নেই — প্রতিটি রিটার্ন পাথে `pthread_mutex_unlock` দিতে হয়", en: "Manual — every error path must call `pthread_mutex_unlock`" },
        rust: { bn: "RAII `MutexGuard` স্কোপ শেষে বা প্যানিকে অটো-আনলক", en: "RAII `MutexGuard` auto-unlocks on exit or panic" },
        csharp: { bn: "`lock {}` ও `try/finally` দিয়ে নিরাপদ আনলক", en: "`lock {}` lowers to `Monitor.Enter` + `try/finally`" },
      },
      {
        label: { bn: "Async Lock Safety", en: "Async Lock Safety" },
        c: { bn: "ম্যানুয়াল স্টেট মেশিন (`epoll`/`io_uring`)", en: "Manual event loop state machine (`epoll`/`io_uring`)" },
        rust: { bn: "`!Send` গার্ড কম্পাইল টাইমেই `.await` জুড়ে sync লক আটকায়", en: "`!Send` guard catches sync locks held across `.await` at compile time" },
        csharp: { bn: "`lock`-এ `await` নিষিদ্ধ; `SemaphoreSlim.WaitAsync` স্ট্যান্ডার্ড", en: "Compiler forbids `await` in `lock`; use `SemaphoreSlim.WaitAsync`" },
      },
      {
        label: { bn: "Event Loop / Runtime", en: "Event Loop / Runtime" },
        c: { bn: "`libuv` / সরাসরি `epoll` বা `io_uring`", en: "Direct `epoll`/`io_uring` or `libuv`" },
        rust: { bn: "`tokio` work-stealing async runtime", en: "`tokio` multi-threaded work-stealing runtime" },
        csharp: { bn: ".NET ThreadPool + IOCP / `epoll` বিল্ট-ইন", en: "Built-in .NET ThreadPool backed by IOCP/`epoll`" },
      },
    ],

    extraQuiz: [
      {
        id: "dl-q2",
        question: {
          bn: "সব থ্রেডে সবসময় ছোট ID-এর রিসোর্স আগে লক করার নিয়ম (Global Lock Ordering) Coffman-এর কোন শর্তটিকে ভাঙে?",
          en: "Enforcing Global Lock Ordering (always locking lower IDs first) breaks which of Coffman's 4 deadlock conditions?",
        },
        options: [
          { bn: "Mutual Exclusion", en: "Mutual Exclusion" },
          { bn: "Circular Wait", en: "Circular Wait" },
          { bn: "No Preemption", en: "No Preemption" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "একটি সর্বজনীন অর্ডার মানলে কোনো থ্রেডই উচ্চতর লক ধরে নিম্নতর লকের অপেক্ষা করতে পারে না—ফলে Circular Wait চক্র অসম্ভব হয়ে যায়।",
          en: "A total ordering ensures no thread holding a higher lock ever waits on a lower lock, eliminating Circular Wait.",
        },
      },
      {
        id: "dl-q3",
        question: {
          bn: "একটি গ্লোবাল মিউটেক্স ধরে রেখে ভেতরে ৫০ms-এর একটি ডেটাবেস কোয়েরি চালালে সবচেয়ে বড় ক্ষতি কী হয়?",
          en: "What is the primary consequence of running a 50ms database query while holding a global mutex?",
        },
        options: [
          { bn: "তীব্র Lock Contention — পুরো সার্ভার সেকেন্ডে মাত্র ~২০টি রিকোয়েস্টে সিরিয়ালাইজ হয়ে পড়ে", en: "Severe lock contention — throughput collapses to ~20 req/sec as all cores wait" },
          { bn: "ডেটাবেসের ডেটা এনক্রিপ্টেড হয়ে যায়", en: "The database rows become encrypted" },
          { bn: "কম্পাইলার নিজে থেকে লকটি মুছে দেয়", en: "The compiler silently removes the mutex" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "৫০ms ধরে লক আটকে রাখলে অন্য সব থ্রেড বসে থাকে (`1000ms / 50ms = 20 req/s`)। I/O সবসময় লকের বাইরে রাখতে হয়।",
          en: "Holding a global lock for 50ms caps concurrency to 1 request per 50ms (~20 req/sec) regardless of how many CPU cores you have.",
        },
      },
      {
        id: "dl-q4",
        question: {
          bn: "C# ASP.NET Core বা UI অ্যাপে `async` মেথডের ওপর `.Result` বা `.Wait()` কল করা কেন বিপজ্জনক?",
          en: "Why is calling `.Result` or `.Wait()` on an async `Task` dangerous in C# applications?",
        },
        options: [
          { bn: "এটি মেমোরিকে Stack-এ পাঠিয়ে দেয়", en: "It moves heap objects onto the stack" },
          { bn: "এটি Sync-over-Async ডেডলক এবং ThreadPool starvation ঘটাতে পারে", en: "It causes sync-over-async deadlocks and .NET ThreadPool starvation" },
          { bn: "এটি HTTP স্ট্যাটাস কোড বদলে দেয়", en: "It mutates HTTP status codes" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`.Result`/`.Wait()` ওয়ার্কার থ্রেড আটকে রাখে; ভারী ট্র্যাফিকে নতুন থ্রেড না পাওয়ায় পুরো অ্যাপ ফ্রিজ হয়ে যায়। সবসময় `await` ব্যবহার করতে হয়।",
          en: "Blocking threads on async tasks starves the ThreadPool and deadlocks single-threaded SynchronizationContexts. Use `await` instead.",
        },
      },
      {
        id: "dl-q5",
        question: {
          bn: "Linux-এ আধুনিক `io_uring` কীভাবে প্রচলিত `epoll`-এর তুলনায় I/O পারফরম্যান্স বাড়ায়?",
          en: "How does Linux `io_uring` improve upon classic `epoll` for high-throughput I/O?",
        },
        options: [
          { bn: "এটি শেয়ার্ড Submission ও Completion রিং বাফার দিয়ে কম সিসকলে ব্যাচড অ্যাসিঙ্ক I/O সম্পন্ন করে", en: "It batches async I/O operations through shared submission/completion rings with far fewer syscalls" },
          { bn: "এটি প্রতিটি প্যাকেটের জন্য নতুন OS প্রসেস তৈরি করে", en: "It forks a new OS process for every packet" },
          { bn: "এটি TCP-র বদলে ফাইল সিস্টেম মুছে ফেলে", en: "It bypasses memory protection entirely" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "`io_uring` ইউজারস্পেস ও কার্নেলের মধ্যে শেয়ার্ড রিং বাফার ব্যবহার করে সত্যিকারের completion-based অ্যাসিঙ্ক I/O দেয়, ফলে সিসকল ও কপি কমে।",
          en: "`io_uring` shares ring buffers between userspace and the kernel for completion-based batched I/O, drastically cutting syscall overhead.",
        },
      },
    ],
  },

  "ipv4-tcp-tls-handshake": {
    primer: {
      title: {
        bn: "নেটওয়ার্ক স্ট্যাকের ৫টি অপরিহার্য শব্দ",
        en: "Five Essential Terms Across the Network Stack",
      },
      intro: {
        bn: "ব্রাউজারে একটি URL লিখলে প্যাকেট কীভাবে পথ চেনে, খণ্ডিত হয়, লস সামলায় এবং এনক্রিপ্ট হয়—এই ৫টি শব্দ জানলেই পুরো ছবিটা স্বচ্ছ হবে।",
        en: "From resolving a hostname to encrypting bytes on the wire, these five concepts tie IP, TCP, and TLS 1.3 together.",
      },
      terms: [
        {
          term: "IPv4 & CIDR (/24)",
          meaning: {
            bn: "৩২-বিট নেটওয়ার্ক ঠিকানা (যেমন `10.0.1.42`)। `/24` প্রিফিক্স বলে দেয় প্রথম ২৪ বিট নেটওয়ার্কের আর শেষ ৮ বিট (২৫৪টি ব্যবহারযোগ্য হোস্ট) সাবনেটের ভেতরের মেশিনের।",
            en: "A 32-bit address paired with a prefix length like `/24`—the top 24 bits identify the subnet and the remaining 8 bits address up to 254 usable hosts.",
          },
        },
        {
          term: "DNS Resolution",
          meaning: {
            bn: "মানুষের পড়ার মতো ডোমেইন (`api.example.com`) থেকে আসল IPv4 (`A` রেকর্ড) বা IPv6 (`AAAA` রেকর্ড) খুঁজে বের করার ডিস্ট্রিবিউটেড ডিরেক্টরি।",
            en: "The hierarchical lookup translating human hostnames (`api.example.com`) into routable IPv4 (`A`) or IPv6 (`AAAA`) records with TTL caching.",
          },
        },
        {
          term: "TCP 3-Way Handshake",
          meaning: {
            bn: "`SYN → SYN-ACK → ACK` বিনিময়ের মাধ্যমে দুটি মেশিন প্রাথমিক sequence নম্বর (`ISN`) ও উইন্ডো সাইজ ঠিক করে নির্ভরযোগ্য বাইট-স্ট্রিম চালু করে।",
            en: "The `SYN → SYN-ACK → ACK` exchange synchronizing initial sequence numbers (`ISN`) and receive windows before application bytes flow.",
          },
        },
        {
          term: "MTU / MSS (1500 / 1460 B)",
          meaning: {
            bn: "Ethernet ফ্রেমে সর্বোচ্চ **MTU = 1500 বাইট**। ২০ বাইট IP হেডার + ২০ বাইট TCP হেডার বাদ দিলে প্রতি সেগমেন্টে আসল পেলোড সীমা **MSS = 1460 বাইট**।",
            en: "Standard Ethernet **MTU is 1500 bytes**; subtracting 20-byte IP and 20-byte TCP headers leaves **MSS = 1460 bytes** of payload per segment.",
          },
        },
        {
          term: "TLS 1.3 (ECDHE + AEAD)",
          meaning: {
            bn: "মাত্র **1-RTT**-তে ক্ষণস্থায়ী `ECDHE` (Forward Secrecy) কী তৈরি করে এবং `AES-GCM`/`ChaCha20-Poly1305` (AEAD) দিয়ে গোপনীয়তা ও অখণ্ডতা একসাথে নিশ্চিত করে।",
            en: "Negotiates ephemeral `ECDHE` keys (Forward Secrecy) in **1-RTT** and protects every record with authenticated encryption (`AEAD`).",
          },
        },
      ],
    },

    naiveExample: {
      heading: {
        bn: "প্রথম চেষ্টা: লুপে প্রতি রিকোয়েস্টে নতুন `HttpClient` বানানো (`TIME_WAIT` ঝড়!)",
        en: "First Attempt: Creating a Fresh `HttpClient` Per Request (`TIME_WAIT` Storm!)",
      },
      intro: {
        bn: "অনেক ব্যাকএন্ড ডেভেলপার `using var client = new HttpClient();` লিখে প্রতি API কলে নতুন TCP + TLS কানেকশন খোলে ও বন্ধ করে—ফলে ল্যাটেন্সি বাড়ে এবং কিছুক্ষণ পর OS পোর্ট ফুরিয়ে সার্ভার ক্র্যাশ করে!",
        en: "Instantiating and disposing `HttpClient` inside every handler pays TCP + TLS handshakes repeatedly and piles up thousands of `TIME_WAIT` sockets until the OS runs out of ephemeral ports!",
      },
      lang: "csharp",
      code: `using System;
using System.Net.Http;
using System.Threading.Tasks;

// ANTI-PATTERN: opens & closes a brand-new TCP + TLS socket every iteration!
for (int i = 0; i < 20000; i++) {
    using var client = new HttpClient();
    var res = await client.GetAsync("https://api.internal.local/health");
    res.EnsureSuccessStatusCode();
}`,
      output: `Unhandled exception. System.Net.Http.HttpRequestException:
Cannot assign requested address (api.internal.local:443)
---> System.Net.Sockets.SocketException (99): Ephemeral ports exhausted (16,384 sockets in TIME_WAIT)`,
      whyItFailed: [
        {
          bn: "প্রতিটি নতুন কানেকশনে **DNS + TCP (1 RTT) + TLS 1.3 (1 RTT)** খরচ হয়—যা আসল HTTP রেসপন্সের চেয়েও অনেক বেশি সময় খায়।",
          en: "Every fresh socket pays **TCP 1-RTT + TLS 1.3 1-RTT** overhead before a single HTTP byte is exchanged.",
        },
        {
          bn: "সকেট বন্ধ করার পর ক্লায়েন্টের পাশের পোর্ট সাথে সাথে ফ্রি হয় না—বরং OS সেটিকে **TIME_WAIT** অবস্থায় (সাধারণত ৬০ সেকেন্ড / `2*MSL`) আটকে রাখে।",
          en: "Closing a socket leaves the client's ephemeral port stuck in **`TIME_WAIT`** (typically 60s / `2*MSL`) so stray delayed packets cannot corrupt a reused port.",
        },
        {
          bn: "একটি মেশিনে সীমিত ephemeral port থাকে (~১৬k–২৮k); লুপে দ্রুত সকেট তৈরি করলে সব পোর্ট `TIME_WAIT`-এ আটকে `SocketException` শুরু হয়।",
          en: "Rapid churn exhausts the OS ephemeral port pool (~16k–28k ports), failing new outbound calls with `Cannot assign requested address`.",
        },
      ],
    },

    microSteps: [
      {
        stepTitle: {
          bn: "ধাপ ১: IPv4 CIDR সাবনেট চেক ও DNS রেজোলিউশন",
          en: "Step 1: IPv4 CIDR Subnet Matching & Bitmasking",
        },
        explain: {
          bn: "রাউটার ও ফায়ারওয়াল ৩২-বিট IPv4 অ্যাড্রেসকে বিটমাস্ক দিয়ে মিলিয়ে দেখে দুটি হোস্ট একই সাবনেটে (`10.0.1.0/24`) আছে কি না।",
          en: "Routers and firewalls check CIDR membership with a single bitwise mask over 32-bit IPv4 integers.",
        },
        lang: "c",
        code: `#include <stdint.h>
#include <stdio.h>

static uint32_t ipv4(uint8_t a, uint8_t b, uint8_t c, uint8_t d) {
    return ((uint32_t)a << 24) | ((uint32_t)b << 16) | ((uint32_t)c << 8) | d;
}

int in_cidr(uint32_t ip, uint32_t net, int prefix_len) {
    uint32_t mask = prefix_len == 0 ? 0 : (~0u << (32 - prefix_len));
    return (ip & mask) == (net & mask);
}

int main(void) {
    uint32_t net = ipv4(10, 0, 1, 0);
    printf("10.0.1.42 in /24? %d\\n", in_cidr(ipv4(10, 0, 1, 42), net, 24));
    printf("10.0.2.10 in /24? %d\\n", in_cidr(ipv4(10, 0, 2, 10), net, 24));
    return 0;
}`,
        output: `10.0.1.42 in /24? 1
10.0.2.10 in /24? 0`,
        breakdown: [
          {
            bn: "`~0u << (32 - 24)` প্রথম ২৪ বিটকে `1` ও শেষ ৮ বিটকে `0` বানিয়ে `255.255.255.0` মাস্ক তৈরি করে।",
            en: "`~0u << (32 - 24)` produces the `/24` subnet mask `0xFFFFFF00` (`255.255.255.0`).",
          },
          {
            bn: "হোস্টটি একই সাবনেটে না থাকলে OS প্যাকেটটি সরাসরি ডিফল্ট গেটওয়ে রাউটারে পাঠিয়ে দেয়।",
            en: "If the masked bits differ, the OS forwards the packet to the default gateway instead of direct L2 delivery.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ২: TCP 3-Way Handshake (`connect`) ও Network Byte Order",
          en: "Step 2: TCP 3-Way Handshake & Big-Endian Byte Order",
        },
        explain: {
          bn: "নেটওয়ার্কে সব পোর্ট ও IP **Big-Endian (Network Byte Order)**-এ পাঠানো হয়; `connect()` কল করলেই কার্নেল `SYN → SYN-ACK → ACK` চালায়।",
          en: "Internet headers require **Big-Endian** byte order (`htons`); calling `connect()` triggers the kernel's `SYN → SYN-ACK → ACK` state machine.",
        },
        lang: "c",
        code: `#include <arpa/inet.h>
#include <netinet/tcp.h>
#include <stdio.h>
#include <sys/socket.h>
#include <unistd.h>

int open_tcp(const char *ip, uint16_t port) {
    int fd = socket(AF_INET, SOCK_STREAM, 0);
    int one = 1;
    setsockopt(fd, IPPROTO_TCP, TCP_NODELAY, &one, sizeof(one)); // disable Nagle delay

    struct sockaddr_in addr = { .sin_family = AF_INET, .sin_port = htons(port) };
    inet_pton(AF_INET, ip, &addr.sin_addr);
    if (connect(fd, (struct sockaddr *)&addr, sizeof(addr)) != 0) {
        close(fd);
        return -1;
    }
    return fd;
}`,
        output: `SYN (seq=100) -> SYN-ACK (seq=500, ack=101) -> ACK (ack=501) : ESTABLISHED`,
        breakdown: [
          {
            bn: "`htons(443)` x86-এর Little-Endian বাইট উল্টে Big-Endian-এ রূপান্তর করে।",
            en: "`htons(443)` converts little-endian host integers into big-endian network order.",
          },
          {
            bn: "`TCP_NODELAY` Nagle অ্যালগরিদম বন্ধ করে, যাতে ছোট RPC/JSON প্যাকেট ৪০ms দেরি ছাড়াই সাথে সাথে যায়।",
            en: "`TCP_NODELAY` disables Nagle buffering so latency-sensitive small RPC frames flush immediately.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ৩: MSS ফ্রেমিং, Flow Control (`rwnd`) ও Congestion Control (`cwnd`)",
          en: "Step 3: MSS Segmentation, Flow Control (`rwnd`) & Congestion Control (`cwnd`)",
        },
        explain: {
          bn: "বড় রেসপন্স (যেমন ৫০ KB) এক প্যাকেটে যায় না—TCP তা **MSS (1460 B)** খণ্ডে কাটে এবং `min(cwnd, rwnd)` সীমায় পাঠিয়ে রিসিভার বা নেটওয়ার্ক উভয়কেই ওভারলোড থেকে বাঁচায়।",
          en: "TCP slices large payloads into **MSS** segments and caps bytes in flight to `min(cwnd, rwnd)` so neither the receiver nor intermediate routers drown.",
        },
        lang: "rust",
        code: `fn segments_for_flight(mtu: usize, cwnd_segs: usize, rwnd_bytes: usize) -> usize {
    let mss = mtu - 20 - 20; // subtract IPv4 + TCP headers
    let effective_window = (cwnd_segs * mss).min(rwnd_bytes);
    effective_window / mss
}

fn main() {
    let segs = segments_for_flight(1500, 10, 65535);
    println!("MSS=1460B, initial flight = {segs} segments (~{} bytes)", segs * 1460);
}`,
        output: `MSS=1460B, initial flight = 10 segments (~14600 bytes)`,
        breakdown: [
          {
            bn: "`rwnd` জানায় রিসিভারের বাফারে কত জায়গা খালি (Flow Control), আর `cwnd` জানায় ইন্টারনেট পথে কত লোড নিরাপদ (Congestion Control)।",
            en: "`rwnd` protects the peer's receive buffer (flow control); `cwnd` protects shared network links (congestion control).",
          },
          {
            bn: "আধুনিক TCP-তে Initial Congestion Window সাধারণত **IW10** (১০ × ১৪৬০ B ≈ ১৪.৬ KB), যা Slow Start-এ প্রতি RTT-তে দ্বিগুণ হয়।",
            en: "Modern TCP starts at **IW10** (~14.6 KB) and doubles `cwnd` each RTT during Slow Start until loss or threshold.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ৪: TLS 1.3 + Connection Pooling (`SocketsHttpHandler`)",
          en: "Step 4: Reuse Pooled TLS 1.3 Connections (`SocketsHttpHandler`)",
        },
        explain: {
          bn: "একটি শেয়ার্ড `HttpClient` ও `SocketsHttpHandler` ব্যবহার করলে TCP + TLS 1.3 হ্যান্ডশেক মাত্র একবার হয়, বাকি হাজারো রিকোয়েস্ট একই কানেকশন পুনর্ব্যবহার করে!",
          en: "Sharing a pooled `SocketsHttpHandler` pays the TCP + TLS 1.3 handshake once, then multiplexes or reuses warm sockets while respecting DNS TTL via `PooledConnectionLifetime`.",
        },
        lang: "csharp",
        code: `using System;
using System.Net.Http;
using System.Security.Authentication;

var handler = new SocketsHttpHandler {
    PooledConnectionLifetime = TimeSpan.FromMinutes(2), // picks up DNS changes!
    SslOptions = { EnabledSslProtocols = SslProtocols.Tls13 }
};
using var http = new HttpClient(handler);

for (int i = 0; i < 3; i++) {
    using var res = await http.GetAsync("https://example.com");
    Console.WriteLine($"Req {i + 1}: {(int)res.StatusCode} via HTTP/{res.Version}");
}`,
        output: `Req 1: 200 via HTTP/2.0
Req 2: 200 via HTTP/2.0
Req 3: 200 via HTTP/2.0`,
        breakdown: [
          {
            bn: "`PooledConnectionLifetime` সেট করলে পুরোনো কানেকশন নিরাপদে রিসাইকেল হয়, ফলে DNS-এ IP বদলালেও স্টেল আইপিতে আটকে থাকে না।",
            en: "`PooledConnectionLifetime` periodically rotates sockets so DNS IP updates take effect without `TIME_WAIT` storms.",
          },
          {
            bn: "HTTP/2 বা Keep-Alive-এ প্রথম রিকোয়েস্টের পরের সব কলে TCP ও TLS 1.3 হ্যান্ডশেক সময় **০ ms**!",
            en: "Subsequent requests over Keep-Alive/HTTP2 incur **0 ms** TCP/TLS handshake latency.",
          },
        ],
      },
    ],

    symbolWarning: {
      title: {
        bn: "সতর্কতা: নেটওয়ার্কিংয়ের ৪টি শব্দ যা প্রায়ই গুলিয়ে ফেলা হয়",
        en: "Watch Out: Four Networking Terms Easily Confused",
      },
      items: [
        {
          symbol: "10.0.1.0/24",
          context: { bn: "CIDR নোটেশন", en: "CIDR prefix notation" },
          meaning: {
            bn: "সংখ্যা `/24` মানে ২৪টি হোস্ট নয়—বরং ২৪টি নেটওয়ার্ক বিট! হোস্ট বিট = `32 - 24 = 8` (২৫৬টি ঠিকানা, ২৪/২৫৪ ব্যবহারযোগ্য)।",
            en: "`/24` is the network bit count, NOT 24 hosts! Host bits = `32 - 24 = 8` (256 addresses, 254 usable).",
          },
        },
        {
          symbol: "SYN / SYN-ACK / ACK",
          context: { bn: "TCP কানেকশন সেটআপ", en: "TCP 3-way handshake" },
          meaning: {
            bn: "তৃতীয় প্যাকেট (`ACK`)-এর সাথেই ক্লায়েন্ট TLS `ClientHello` পাঠাতে পারে—তাই TCP হ্যান্ডশেক লাগে ১ RTT, ৩ RTT নয়!",
            en: "The client can piggyback TLS `ClientHello` alongside the final `ACK`, so TCP setup costs **1 RTT**, not 3.",
          },
        },
        {
          symbol: "TIME_WAIT (2*MSL)",
          context: { bn: "Active Close-এর পর সকেট স্টেট", en: "Post-close TCP state" },
          meaning: {
            bn: "এটি বাগ নয়—ইন্টারনেটে দেরি করে আসা পুরোনো প্যাকেট যেন নতুন কানেকশনে ঢুকে ডেটা নষ্ট না করে সেজন্য কার্নেলের সুরক্ষা।",
            en: "Not a bug—the kernel guards the 4-tuple for `2*MSL` so delayed stray segments cannot corrupt a newly opened connection.",
          },
        },
        {
          symbol: "1-RTT vs 0-RTT (TLS 1.3)",
          context: { bn: "TLS 1.3 রিজাম্পশন", en: "TLS 1.3 session resumption" },
          meaning: {
            bn: "0-RTT আরও দ্রুত হলেও **replay attack**-এর ঝুঁকি থাকে—তাই পেমেন্ট বা `POST` মুটেশনে কখনোই 0-RTT অনুমোদন করবে না!",
            en: "0-RTT early data is vulnerable to **replay attacks**—allow it only for idempotent `GET` requests, never state-changing writes.",
          },
        },
      ],
    },

    expressionInspector: [
      {
        expr: "htons(443)",
        type: "uint16_t",
        value: "0xBB01 (Big-Endian)",
        explanation: {
          bn: "৪৪৩ = `0x01BB`; x86 লিটল-এন্ডিয়ানে মেমোরিতে উল্টো থাকে বলে নেটওয়ার্ক হেডারে বসানোর আগে বাইট সোয়াপ করে।",
          en: "Port 443 (`0x01BB`) is byte-swapped from host little-endian into network big-endian order.",
        },
      },
      {
        expr: "1500 - 20 - 20",
        type: "int (MSS bytes)",
        value: "1460 bytes",
        explanation: {
          bn: "Ethernet MTU থেকে IPv4 ও TCP মিনিমাম হেডার বাদ দিলে প্রতি সেগমেন্টে সর্বোচ্চ অ্যাপ্লিকেশন ডেটা পাওয়া যায়।",
          en: "Maximum TCP payload per Ethernet frame after subtracting standard 20-byte IPv4 and 20-byte TCP headers.",
        },
      },
      {
        expr: "min(cwnd, rwnd)",
        type: "size_t",
        value: "Effective in-flight cap",
        explanation: {
          bn: "TCP কখনোই রিসিভারের বাফার (`rwnd`) অথবা নেটওয়ার্ক কনজেশন লিমিট (`cwnd`)—এই দুটির ছোটটির বেশি আন-অ্যাকড বাইট পাঠায় না।",
          en: "Bounds unacknowledged bytes in flight to whichever is tighter: network capacity (`cwnd`) or receiver buffer (`rwnd`).",
        },
      },
      {
        expr: "PooledConnectionLifetime",
        type: "TimeSpan",
        value: "TimeSpan.FromMinutes(2)",
        explanation: {
          bn: "দীর্ঘস্থায়ী `HttpClient`-এ কানেকশন পুলিং বজায় রেখেও নিয়মিত DNS রিফ্রেশ নিশ্চিত করে।",
          en: "Keeps warm pooled sockets while periodically refreshing them so DNS failovers propagate.",
        },
      },
    ],

    walkthroughTitle: {
      bn: "সম্পূর্ণ তুলনা: TCP সকেট ও TLS 1.3 কানেকশন পুলিং (C, Rust, C#)",
      en: "Complete Walkthrough: TCP Sockets & TLS 1.3 Pooling (C, Rust, C#)",
    },

    traps: [
      {
        title: {
          bn: "Trap 1 (C): একবার `recv()` কল করলেই পুরো মেসেজ আসবে ভাবা → Partial Read বাগ",
          en: "Trap 1 (C): Assuming One `recv()` Returns a Full Message → Partial Read Corruption",
        },
        severity: "crash",
        lang: "c",
        incorrectCode: `char buf[4096];
// BUG: TCP is a byte stream, NOT message-framed! recv() may return only 120 bytes!
ssize_t n = recv(fd, buf, sizeof(buf), 0);
parse_full_frame(buf, n);`,
        errorOutput: `Protocol parse error: truncated frame (received 120 of 4096 expected bytes)`,
        correctCode: `ssize_t read_exact(int fd, uint8_t *buf, size_t len) {
    size_t got = 0;
    while (got < len) {
        ssize_t n = recv(fd, buf + got, len - got, 0);
        if (n <= 0) return -1; // EOF or socket error
        got += (size_t)n;
    }
    return (ssize_t)got;
}`,
        explanation: {
          bn: "TCP কোনো মেসেজ বাউন্ডারি সংরক্ষণ করে না—১টি `send(4096)` ওপারে ৩টি ছোট `recv()` হয়ে আসতে পারে। সবসময় length-prefix বা delimiter দিয়ে লুপে পড়তে হয়।",
          en: "TCP is an unframed byte stream—one 4 KB `send()` can split across multiple `recv()` calls due to MSS/buffering. Always loop until a length prefix or delimiter completes.",
        },
      },
      {
        title: {
          bn: "Trap 2 (Rust): প্রোডাকশনে TLS সার্টিফিকেট ভেরিফিকেশন বন্ধ রাখা → MITM ঝুঁকি",
          en: "Trap 2 (Rust): Disabling TLS Certificate Validation → Wide-Open MITM",
        },
        severity: "security",
        lang: "rust",
        incorrectCode: `// CRITICAL SECURITY BUG: accepts ANY attacker self-signed cert!
let client = reqwest::Client::builder()
    .danger_accept_invalid_certs(true)
    .build()?;`,
        errorOutput: `SECURITY AUDIT FAIL: TLS hostname/CA verification disabled — attacker on Wi-Fi/LAN can intercept traffic`,
        correctCode: `// Enforce strict TLS 1.3 + default system/webpki root CA verification
let client = reqwest::Client::builder()
    .min_tls_version(reqwest::tls::Version::TLS_1_3)
    .build()?;`,
        explanation: {
          bn: "সার্টিফিকেট যাচাই বন্ধ করলে এনক্রিপশন থাকলেও তুমি জানো না কার সাথে এনক্রিপ্টেড কথা বলছ—যেকোনো MITM অ্যাটাকার নিজের সার্টিফিকেট বসিয়ে সব টোকেন চুরি করতে পারবে।",
          en: "Encryption without certificate validation encrypts traffic straight to an attacker's proxy. Always verify CA chains and hostnames (or pin custom internal CAs cleanly).",
        },
      },
      {
        title: {
          bn: "Trap 3 (C#): প্রতি রিকোয়েস্টে `new HttpClient()` ডিস্পোজ করা → সকেট নিঃশেষ",
          en: "Trap 3 (C#): Disposing `new HttpClient()` Per Call → Socket Exhaustion",
        },
        severity: "perf",
        lang: "csharp",
        incorrectCode: `public async Task<string> FetchAsync(string url) {
    using var client = new HttpClient(); // leaks TIME_WAIT ports under load!
    return await client.GetStringAsync(url);
}`,
        errorOutput: `SocketException (99): Cannot assign requested address — ephemeral ports exhausted`,
        correctCode: `// Register once in DI: builder.Services.AddHttpClient("billing");
public class BillingGateway(IHttpClientFactory factory) {
    public Task<string> FetchAsync(string url, CancellationToken ct) =>
        factory.CreateClient("billing").GetStringAsync(url, ct);
}`,
        explanation: {
          bn: "`IHttpClientFactory` বা সিঙ্গলটন `SocketsHttpHandler` কানেকশন পুল শেয়ার করে এবং `TIME_WAIT` পোর্ট ক্ষয় সম্পূর্ণ দূর করে।",
          en: "`IHttpClientFactory` pools underlying `HttpMessageHandler` sockets safely while rotating handlers to pick up DNS changes.",
        },
      },
    ],

    advancedDive: {
      heading: {
        bn: "Congestion Control, TLS 1.3 ক্রিপ্টোগ্রাফি এবং QUIC / HTTP/3 প্রিভিউ",
        en: "Congestion Control, TLS 1.3 1-RTT Crypto & QUIC / HTTP/3 Preview",
      },
      intro: {
        bn: "মডার্ন ইন্টারনেটের ৯৫%+ ট্র্যাফিক কীভাবে দ্রুত, নিরাপদ এবং মোবাইল নেটওয়ার্ক-বান্ধব হয়েছে তা বুঝতে নিচের ৩টি স্তর দেখো।",
        en: "Understanding congestion control, TLS 1.3 cryptography, and QUIC explains why modern APIs feel snappy even over lossy mobile networks.",
      },
      blocks: [
        {
          title: {
            bn: "১. Flow Control (`rwnd`) বনাম Congestion Control (`cwnd`) ও TCP HoL Blocking",
            en: "1. Flow Control vs Congestion Control & TCP Head-of-Line Blocking",
          },
          body: {
            bn: "TCP-তে প্রতিটি সেগমেন্ট ক্রমানুসারে ডেলিভার করতে হয়। HTTP/2 একটি TCP কানেকশনের ওপর ১০টি স্ট্রিম চালালেও মাত্র **১টি প্যাকেট হারালে** রিট্রান্সমিট না আসা পর্যন্ত বাকি ৯টি স্ট্রিমও কার্নেল বাফারে আটকে থাকে—এটাই **TCP Head-of-Line (HoL) Blocking**।",
            en: "Because TCP enforces strict in-order delivery over a single byte stream, HTTP/2 multiplexing suffers **TCP Head-of-Line Blocking**: losing just one packet stalls all other concurrent streams until retransmission completes.",
          },
        },
        {
          title: {
            bn: "২. TLS 1.3 1-RTT হ্যান্ডশেক: ECDHE + AEAD",
            en: "2. Inside TLS 1.3 1-RTT: Ephemeral ECDHE + AEAD",
          },
          body: {
            bn: "পুরোনো TLS 1.2-এ সাইফার ঠিক করতে ১ RTT এবং কী-এক্সচেঞ্জে আরও ১ RTT (মোট ২ RTT) লাগত। TLS 1.3 প্রথম `ClientHello`-তেই `X25519` ECDHE কী-শেয়ার পাঠিয়ে দেয়—সার্ভার `ServerHello` + এনক্রিপ্টেড সার্টিফিকেট + `Finished` এক রাউন্ডেই ফেরত দেয়! প্রতিবার নতুন ক্ষণস্থায়ী কী ব্যবহার হওয়ায় **Perfect Forward Secrecy (PFS)** নিশ্চিত হয়, এবং `AES-256-GCM` / `ChaCha20-Poly1305` (AEAD) এনক্রিপশন ও ট্যাম্পার-প্রুফিং একসাথে করে।",
            en: "TLS 1.3 trims handshake latency from 2-RTT down to **1-RTT** by sending an `X25519` ECDHE key share right inside `ClientHello`. Ephemeral keys guarantee **Perfect Forward Secrecy** (a leaked private key cannot decrypt past captures), and **AEAD** ciphers (`AES-GCM`, `ChaCha20-Poly1305`) eliminate legacy padding-oracle flaws.",
          },
        },
        {
          title: {
            bn: "৩. QUIC ও HTTP/3 প্রিভিউ: UDP-র ওপর রিবিল্ট ট্রান্সপোর্ট",
            en: "3. QUIC & HTTP/3 Preview: Built-in TLS 1.3 Over UDP",
          },
          body: {
            bn: "**QUIC (RFC 9000)** UDP-র ওপর নিজস্ব নির্ভরযোগ্য ট্রান্সপোর্ট ও বিল্ট-ইন TLS 1.3 চালায়। ফলে (১) ট্রান্সপোর্ট + TLS মিলে মাত্র **1-RTT** লাগে (আগের 2-RTT-এর বদলে), (২) প্রতিটি স্ট্রিম স্বাধীন হওয়ায় ১টি প্যাকেট হারালেও অন্য স্ট্রিম আটকায় না, এবং (৩) **Connection ID** থাকায় Wi-Fi থেকে 5G-তে IP বদলালেও ভিডিও কল বা ডাউনলোড ছিঁড়ে যায় না!",
            en: "**QUIC** layers reliability and mandatory TLS 1.3 directly onto UDP: establishing a fresh connection takes **1-RTT** total, independent streams eliminate TCP head-of-line blocking, and opaque **Connection IDs** let mobile sessions migrate seamlessly from Wi-Fi to 5G without re-handshaking.",
          },
          lang: "csharp",
          code: `using System.Net;
using System.Net.Http;

// .NET 8+ supports HTTP/3 (QUIC) natively when libmsquic is available:
var req = new HttpRequestMessage(HttpMethod.Get, "https://cloudflare.com") {
    Version = HttpVersion.Version30,
    VersionPolicy = HttpVersionPolicy.RequestVersionOrLower
};`,
        },
      ],
      checklist: [
        {
          bn: "সবসময় HTTP কানেকশন পুলিং (`IHttpClientFactory`, `reqwest::Client`, Keep-Alive) চালু রাখো—লুপে নতুন ক্লায়েন্ট বানাবে না।",
          en: "Reuse pooled HTTP clients (`IHttpClientFactory`, `reqwest::Client`) rather than creating fresh TCP/TLS sockets per call.",
        },
        {
          bn: "TCP সকেট পড়ার সময় কখনোই একবারের `recv()`-এ পুরো মেসেজ আশা কোরো না—ফ্রেমিং ও লুপ ব্যবহার করো।",
          en: "Always frame TCP messages explicitly (length prefix or delimiter) and loop until complete reads.",
        },
        {
          bn: "প্রোডাকশনে TLS 1.2+ (বিশেষত TLS 1.3) বাধ্যতামূলক করো এবং সার্টিফিকেট ভেরিফিকেশন কখনোই বন্ধ রেখো না।",
          en: "Require TLS 1.2+/1.3 in production and never bypass certificate/hostname verification.",
        },
        {
          bn: "প্রতিটি সকেট কানেক্ট, রিড ও রাইটে স্পষ্ট টাইমআউট বসাও—নাহলে একটি হাফ-ওপেন TCP কানেকশন ওয়ার্কার আটকে রাখবে।",
          en: "Set explicit connect, read, and total timeouts on every network call to guard against silent packet drops.",
        },
      ],
    },

    practicePrompt: {
      title: {
        bn: "মিনি চ্যালেঞ্জ: C-তে `EINTR`-নিরাপদ `read_exact` ফাংশন লেখো",
        en: "Mini Challenge: Write an `EINTR`-Safe `read_exact` Helper in C",
      },
      prompt: {
        bn: "`int read_exact(int fd, uint8_t *buf, size_t n)` লেখো যা সকেট থেকে ঠিক `n` বাইট না পড়া পর্যন্ত `recv()` লুপ করবে। `errno == EINTR` হলে আবার চেষ্টা করবে, আর peer আগেভাগে বন্ধ করলে (`0`) বা অন্য এররে `-1` রিটার্ন করবে।",
        en: "Implement `int read_exact(int fd, uint8_t *buf, size_t n)` that loops `recv()` until all `n` bytes arrive, retrying on `EINTR` and returning `-1` on premature EOF or error.",
      },
      hint: {
        bn: "`size_t total = 0;` নিয়ে `while (total < n)` চালাও; `r < 0 && errno == EINTR` হলে `continue;`, আর `r <= 0` হলে `-1` রিটার্ন করো।",
        en: "Track `size_t total = 0;` in a loop; if `r < 0 && errno == EINTR` retry, if `r <= 0` return `-1`, else advance `total += (size_t)r`.",
      },
      lang: "c",
      sampleSolution: `#include <errno.h>
#include <stdint.h>
#include <sys/socket.h>

int read_exact(int fd, uint8_t *buf, size_t n) {
    size_t total = 0;
    while (total < n) {
        ssize_t r = recv(fd, buf + total, n - total, 0);
        if (r < 0) {
            if (errno == EINTR) continue;
            return -1;
        }
        if (r == 0) return -1; // peer closed early
        total += (size_t)r;
    }
    return 0;
}`,
    },

    nextBridge: {
      text: {
        bn: "প্যাকেটগুলো নিরাপদে তোমার সার্ভারে পৌঁছে গেল! এবার সার্ভার যখন সেই ডেটা স্থায়ীভাবে ডিস্কে সংরক্ষণ করতে যাবে—**কেন Postgres বেছে নেয় B+Tree আর RocksDB বেছে নেয় LSM-Tree + WAL?** চলো স্টোরেজ ইঞ্জিনের ভেতর ঢুকি!",
        en: "Your requests now cross the network securely and swiftly. Next, when your backend persists that data to disk: **how do B+Trees, LSM-Trees, and WAL engines survive crashes at high speed?**",
      },
      nextSlug: "btree-vs-lsm-wal",
      nextTitle: { bn: "B-Tree বনাম LSM-Tree ও WAL", en: "B-Tree vs LSM-Tree & WAL" },
    },

    extraTradeoffs: [
      {
        label: { bn: "TLS Ecosystem & Defaults", en: "TLS Ecosystem & Defaults" },
        c: { bn: "বাহ্যিক OpenSSL/BoringSSL C API — কনফিগ ভুলে ঝুঁকি বেশি", en: "External OpenSSL/BoringSSL C API — easy to misconfigure" },
        rust: { bn: "`rustls` মেমোরি-সেফ পিওর-Rust TLS 1.3 ডিফল্ট", en: "`rustls` offers memory-safe pure-Rust TLS 1.3 defaults" },
        csharp: { bn: "`SslStream` OS নেটিভ TLS 1.3 (Schannel/OpenSSL) ব্যবহার করে", en: "`SslStream` delegates to OS-native TLS 1.3 (Schannel/OpenSSL)" },
      },
      {
        label: { bn: "HTTP Connection Pooling", en: "HTTP Connection Pooling" },
        c: { bn: "`libcurl` multi-handle দিয়ে ম্যানুয়ালি ম্যানেজ করতে হয়", en: "Manual lifecycle via `libcurl` multi-handle" },
        rust: { bn: "`reqwest::Client` (Arc-শেয়ার্ড হাইপার পুল) বিল্ট-ইন", en: "`reqwest::Client` pools connections automatically via `hyper`" },
        csharp: { bn: "`SocketsHttpHandler` + `IHttpClientFactory` এন্টারপ্রাইজ-রেডি", en: "`SocketsHttpHandler` + `IHttpClientFactory` handle pooling & DNS" },
      },
      {
        label: { bn: "Byte-Order & Framing", en: "Byte-Order & Framing" },
        c: { bn: "ম্যানুয়াল `htons`/`htonl` ও `recv` লুপ", en: "Manual `htons`/`htonl` and raw `recv` loops" },
        rust: { bn: "`u16::to_be_bytes()` + `Read::read_exact`", en: "`to_be_bytes()` + built-in `Read::read_exact`" },
        csharp: { bn: "`BinaryPrimitives.ReadUInt16BigEndian` + `ReadExactlyAsync`", en: "`BinaryPrimitives` + `Stream.ReadExactlyAsync`" },
      },
    ],

    extraQuiz: [
      {
        id: "net-q2",
        question: {
          bn: "`192.168.10.0/24` IPv4 সাবনেটে কতটি হোস্ট বিট থাকে এবং সর্বোচ্চ কতটি ব্যবহারযোগ্য হোস্ট অ্যাড্রেস পাওয়া যায়?",
          en: "How many host bits and usable host addresses exist inside the IPv4 subnet `192.168.10.0/24`?",
        },
        options: [
          { bn: "২৪টি হোস্ট বিট, ২৪টি হোস্ট", en: "24 host bits, 24 hosts" },
          { bn: "৮টি হোস্ট বিট, ২৫৪টি ব্যবহারযোগ্য হোস্ট (`2^8 - 2`)", en: "8 host bits, 254 usable hosts (`2^8 - 2`)" },
          { bn: "১৬টি হোস্ট বিট, ৬৫,৫৩৪টি হোস্ট", en: "16 host bits, 65,534 hosts" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "IPv4 ৩২-বিটের; `/24` মানে ২৪ বিট নেটওয়ার্কের ও ৮ বিট হোস্টের। নেটওয়ার্ক ও ব্রডকাস্ট ঠিকানা বাদে `256 - 2 = 254` হোস্ট পাওয়া যায়।",
          en: "With 8 host bits (`32 - 24`), there are 256 addresses; subtracting the network and broadcast addresses leaves 254 usable hosts.",
        },
      },
      {
        id: "net-q3",
        question: {
          bn: "একটি TCP সকেট অ্যাকটিভ ক্লোজ করার পর কেন OS সেটিকে কিছুক্ষণ `TIME_WAIT` অবস্থায় রেখে দেয়?",
          en: "Why does the OS keep an actively closed TCP socket in `TIME_WAIT` before immediately reusing its port?",
        },
        options: [
          { bn: "নেটওয়ার্কে দেরি করে আসা পুরোনো প্যাকেটগুলো শেষ হতে দেওয়া এবং শেষ `ACK` হারিয়ে গেলে আবার পাঠানোর জন্য", en: "To let delayed stray segments expire and handle retransmissions of the peer's final `FIN`" },
          { bn: "DNS সার্ভার রিস্টার্ট করার জন্য", en: "To wait for DNS servers to reboot" },
          { bn: "TLS সার্টিফিকেট রিনিউ করার জন্য", en: "To renew X.509 certificates automatically" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "`TIME_WAIT` (`2*MSL`) নিশ্চিত করে যে পুরোনো কানেকশনের দেরি করা প্যাকেট নতুন কানেকশনে মিশে ডেটা নষ্ট করবে না।",
          en: "`TIME_WAIT` protects future connections on the same 4-tuple from delayed duplicate segments and ensures clean teardown.",
        },
      },
      {
        id: "net-q4",
        question: {
          bn: "TLS 1.3-এ ক্ষণস্থায়ী `ECDHE` কী-এক্সচেঞ্জ বাধ্যতামূলক করার সবচেয়ে বড় নিরাপত্তা সুবিধা কী?",
          en: "What key security property does mandatory ephemeral `ECDHE` provide in TLS 1.3?",
        },
        options: [
          { bn: "ডেটা কম্প্রেশন ১০ গুণ বেড়ে যায়", en: "It increases gzip compression ratios 10x" },
          { bn: "Perfect Forward Secrecy (PFS) — পরে সার্ভারের প্রাইভেট কী ফাঁস হলেও পুরোনো রেকর্ড করা ট্র্যাফিক ডিক্রিপ্ট করা যায় না", en: "Perfect Forward Secrecy (PFS) — a future private-key leak cannot decrypt previously recorded traffic" },
          { bn: "এতে সার্ভার সার্টিফিকেটের আর দরকার হয় না", en: "It removes the need for server certificates" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "প্রতিটি সেশনে আলাদা অস্থায়ী Diffie-Hellman কী তৈরি হয় ও সেশন শেষে মুছে যায়, ফলে পুরোনো ক্যাপচার চিরতরে নিরাপদ থাকে।",
          en: "Fresh ephemeral keys are generated per session and discarded afterward, protecting recorded traffic even if long-term keys leak later.",
        },
      },
      {
        id: "net-q5",
        question: {
          bn: "HTTP/3 কেন TCP-র বদলে UDP-র ওপর তৈরি QUIC প্রোটোকল ব্যবহার করে?",
          en: "Why did HTTP/3 move from TCP to QUIC running over UDP?",
        },
        options: [
          { bn: "UDP-তে এনক্রিপশন লাগে না", en: "UDP does not require encryption" },
          { bn: "স্বাধীন স্ট্রিমের মাধ্যমে TCP Head-of-Line Blocking দূর করা, 1-RTT ট্রান্সপোর্ট+TLS সেটআপ এবং IP বদলালেও কানেকশন টিকিয়ে রাখা", en: "To eliminate TCP head-of-line blocking across streams, combine transport+TLS into 1-RTT, and support connection migration" },
          { bn: "কারণ TCP ৬৪ KB-র বড় ফাইল পাঠাতে পারে না", en: "Because TCP cannot transmit files larger than 64 KB" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "QUIC প্রতিটি HTTP স্ট্রিম আলাদাভাবে ডেলিভার করে—তাই একটি প্যাকেট হারালেও বাকি স্ট্রিম থেমে থাকে না এবং Wi-Fi-থেকে-5G সুইচ স্মুথ হয়।",
          en: "QUIC delivers multiplexed streams independently over UDP with integrated TLS 1.3 and Connection IDs that survive IP changes.",
        },
      },
    ],
  },

  "btree-vs-lsm-wal": {
    primer: {
      title: {
        bn: "স্টোরেজ ইঞ্জিনের ৫টি মূল স্তম্ভ",
        en: "Five Building Blocks of Every Database Storage Engine",
      },
      intro: {
        bn: "ডেটাবেস শুধু টেবিল আর SQL নয়—নিচে SSD/ডিস্কে বাইট কীভাবে সাজানো থাকে তা বুঝতে এই ৫টি উপাদান জানাই যথেষ্ট।",
        en: "Beneath SQL queries and JSON APIs, modern databases rely on these five storage structures to balance speed and crash safety.",
      },
      terms: [
        {
          term: "B+Tree Page (4-16 KB)",
          meaning: {
            bn: "স্থির সাইজের ডিস্ক ব্লক (Postgres-এ ৮ KB, InnoDB-তে ১৬ KB)। B+Tree-তে সব আসল ডেটা থাকে লিফ পেজে, আর আপডেটগুলো সরাসরি ওই পেজের জায়গাতেই (in-place) লেখা হয়।",
            en: "Fixed-size disk blocks (8 KB in Postgres, 16 KB in InnoDB) where B+Trees store sorted keys in leaf pages and overwrite pages in place.",
          },
        },
        {
          term: "Write-Ahead Log (WAL)",
          meaning: {
            bn: "অ্যাপেন্ড-অনলি জার্নাল ফাইল। মেমোরির স্ট্রাকচার বা ডিস্কের পেজ বদলানোর **আগেই** এখানে পরিবর্তন লিখে `fsync` করা হয়, যাতে পাওয়ার গেলে ডেটা রিকভার করা যায়।",
            en: "An append-only durability log flushed via `fsync` **before** confirming writes so crashed nodes can replay lost in-memory state.",
          },
        },
        {
          term: "MemTable & SSTable",
          meaning: {
            bn: "LSM-Tree-তে নতুন রাইট যায় মেমোরির সাজানো **MemTable**-এ। ভরে গেলে এটি অপরিবর্তনীয় (immutable) সিকোয়েনশিয়াল **SSTable** (Sorted String Table) ফাইল হিসেবে ডিস্কে ফ্লাশ হয়।",
            en: "LSM writes land in a sorted in-memory **MemTable**, then flush sequentially to disk as immutable sorted **SSTable** files.",
          },
        },
        {
          term: "Compaction",
          meaning: {
            bn: "ব্যাকগ্রাউন্ড প্রসেস যা একাধিক পুরোনো SSTable মার্জ করে একসাথে সাজায় এবং পুরোনো ওভাররাইট ও ডিলিট (tombstone) মুছে ডিস্ক খালি করে।",
            en: "Background merge-sort combining older SSTables, discarding superseded values and tombstones to reclaim space and keep reads fast.",
          },
        },
        {
          term: "Bloom Filter",
          meaning: {
            bn: "ক্ষুদ্র প্রোবাবিলিস্টিক বিট-অ্যারে। এটি ১০০% নিশ্চিতভাবে বলে দিতে পারে কোনো কী এই SSTable-এ **নেই**—ফলে অপ্রয়োজনীয় ডিস্ক রিড বাঁচে।",
            en: "A tiny probabilistic bitset that proves with 100% certainty when a key is **absent** from an SSTable, avoiding wasted disk reads.",
          },
        },
      ],
    },

    naiveExample: {
      heading: {
        bn: "প্রথম চেষ্টা: WAL ও `fsync` ছাড়া ডেটা সেভ করা (ক্র্যাশে ডেটা গায়েব!)",
        en: "First Attempt: Persisting Updates Without WAL or `fsync` (Silent Data Loss!)",
      },
      intro: {
        bn: "ধরো তুমি একটি ফাস্ট কী-ভ্যালু স্টোর লিখছ এবং সাধারণ `fwrite()` দিয়ে ডেটা ফাইলে লিখেই ইউজারকে `200 OK` পাঠিয়ে দিলে—কিন্তু মাঝপথে পাওয়ার চলে গেলে কী হবে?",
        en: "Suppose you build a fast key-value store that calls `fwrite()` and immediately returns `200 OK`. When power cuts two milliseconds later, committed data vanishes or corrupts!",
      },
      lang: "c",
      code: `#include <stdio.h>

// ANTI-PATTERN: relies on user-space stdio buffer + volatile OS page cache!
int naive_put(FILE *db, const char *key, const char *val) {
    fprintf(db, "%s=%s\\n", key, val);
    // Neither fflush() nor fsync() was called!
    return 0; // tells client "COMMITTED" while bytes sit only in RAM!
}`,
      output: `Client received: 200 OK (order_991=PAID)
[Sudden power loss / kernel panic 2ms later]
After reboot: db file ends mid-line ("order_991=PA") or misses the write completely!`,
      whyItFailed: [
        {
          bn: "`fprintf()` প্রথমে প্রসেসের ইউজার-স্পেস বাফারে লেখে, আর `fflush()` করলেও তা শুধু OS কার্নেলের **Page Cache (RAM)**-এ থাকে—SSD-তে নয়!",
          en: "`fprintf()` buffers in userspace, and even `fflush()` only copies into the volatile OS **Page Cache** in RAM—not durable flash storage.",
        },
        {
          bn: "হঠাৎ পাওয়ার গেলে আনফ্লাশড ডেটা হারিয়ে যায়, অথবা অর্ধেক লেখা লাইন (torn write) পুরো ফাইলকে আনরিডেবল করে দেয়।",
          en: "Power failure discards unflushed cache pages and can leave half-written **torn records** that break recovery.",
        },
        {
          bn: "এজন্যই যেকোনো সত্যিকারের ডেটাবেস (B+Tree হোক বা LSM-Tree) আগে চেকসামসহ **WAL** অ্যাপেন্ড করে ও `fsync()` দিয়ে ডিস্ক-কমিট নিশ্চিত করে।",
          en: "That is why durable engines—both B+Tree and LSM-Tree—append checksummed **WAL** records and call `fsync()` before acknowledging commits.",
        },
      ],
    },

    microSteps: [
      {
        stepTitle: {
          bn: "ধাপ ১: চেকসামসহ অ্যাপেন্ড-অনলি WAL ও `fsync()`",
          en: "Step 1: Append-Only Checksummed WAL With `fsync()`",
        },
        explain: {
          bn: "প্রতিটি WAL রেকর্ডের সাথে দৈর্ঘ্য ও চেকসাম (CRC) রেখে সিকোয়েনশিয়াল অ্যাপেন্ড করো, তারপর `fsync()` ডেকে SSD-তে স্থায়ী করো।",
          en: "Append a length + checksum framed WAL entry sequentially and call `fsync()` so recovery can distinguish valid records from torn tails.",
        },
        lang: "c",
        code: `#include <stdint.h>
#include <stdio.h>
#include <string.h>
#include <unistd.h>

static uint32_t simple_crc(const char *s) {
    uint32_t h = 2166136261u;
    for (; *s; s++) h = (h ^ (uint8_t)*s) * 16777619u;
    return h;
}

int wal_commit(FILE *wal, const char *rec) {
    uint32_t crc = simple_crc(rec);
    fprintf(wal, "%08x|%zu|%s\\n", crc, strlen(rec), rec);
    fflush(wal);                // userspace -> OS page cache
    return fsync(fileno(wal));  // OS page cache -> durable SSD!
}`,
        output: `9f4a21c8|14|SET k1=42
(fsync returned 0 — durable across power loss)`,
        breakdown: [
          {
            bn: "সিকোয়েনশিয়াল অ্যাপেন্ডে ডিস্ক হেড বা SSD-তে র‍্যান্ডম সিক লাগে না, তাই এটি ইন-প্লেস রাইটের চেয়ে বহু গুণ দ্রুত।",
            en: "Sequential appends avoid random seeks and write contiguous flash pages at peak throughput.",
          },
          {
            bn: "রিকভারির সময় চেকসাম না মিললে ইঞ্জিন বুঝে নেয় সেটি ক্র্যাশের মুহূর্তের অসম্পূর্ণ টেইল রেকর্ড এবং নিরাপদে বাদ দেয়।",
            en: "During crash replay, a mismatched checksum cleanly identifies an uncommitted torn tail record.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ২: LSM-Tree-তে MemTable থেকে Immutable SSTable ফ্লাশ",
          en: "Step 2: LSM-Tree MemTable Flushing to Immutable SSTables",
        },
        explain: {
          bn: "WAL-এ লেখার পর ডেটা যায় RAM-এর সাজানো `BTreeMap` (**MemTable**)-এ। সাইজ সীমা ছাড়ালেই এটি একটি সর্টেড **SSTable** ফাইলে ফ্লাশ হয়—আর ডিলিট হয় `None` (**Tombstone**) হিসেবে।",
          en: "After WAL commit, writes update an in-memory sorted `BTreeMap` (**MemTable**). When full, it flushes sequentially into an immutable **SSTable**; deletes write a **Tombstone** (`None`).",
        },
        lang: "rust",
        code: `use std::collections::BTreeMap;

struct MemTable {
    entries: BTreeMap<String, Option<String>>, // None = Tombstone delete!
}

impl MemTable {
    fn put(&mut self, k: &str, v: &str) {
        self.entries.insert(k.to_string(), Some(v.to_string()));
    }
    fn delete(&mut self, k: &str) {
        self.entries.insert(k.to_string(), None);
    }
    fn flush_to_sstable(&mut self) -> Vec<(String, Option<String>)> {
        std::mem::take(&mut self.entries).into_iter().collect()
    }
}`,
        output: `Flushed SSTable L0: [("k1", Some("v2")), ("k2", None /* TOMBSTONE */)]`,
        breakdown: [
          {
            bn: "`BTreeMap` কীগুলোকে সবসময় সাজানো রাখে, তাই ফ্লাশ করার সময় আলাদা করে সর্ট করতে হয় না।",
            en: "Because `BTreeMap` maintains sorted order, flushing is a single linear scan onto disk.",
          },
          {
            bn: "SSTable অপরিবর্তনীয় হওয়ায় কোনো কী ডিলিট করতে পুরোনো ফাইল কাটা হয় না—বরং Tombstone যোগ করা হয়।",
            en: "Immutable SSTables never edit old files in place; deletes record a tombstone that masks older levels.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ৩: Bloom Filter দিয়ে অপ্রয়োজনীয় SSTable রিড এড়ানো",
          en: "Step 3: Skipping Missing SSTables With a Bloom Filter",
        },
        explain: {
          bn: "ডিস্কে ২০টি SSTable থাকলে অনুপস্থিত একটি কী খুঁজতে ২০ বার ডিস্ক পড়া খুব ধীর! প্রতিটি SSTable-এর সাথে ছোট **Bloom Filter** রাখলে ৯৯% নেগেটিভ লুকআপ RAM-এই থেমে যায়।",
          en: "Checking 20 SSTables for a nonexistent key causes severe read amplification. A per-SSTable **Bloom Filter** rejects ~99% of misses right in RAM.",
        },
        lang: "rust",
        code: `struct MiniBloom { bits: u64 }

impl MiniBloom {
    fn hashes(key: &str) -> (u32, u32) {
        let mut h1: u32 = 5381;
        let mut h2: u32 = 2166136261;
        for b in key.bytes() {
            h1 = h1.wrapping_mul(33).wrapping_add(b as u32);
            h2 = (h2 ^ b as u32).wrapping_mul(16777619);
        }
        (h1 % 64, h2 % 64)
    }
    fn add(&mut self, key: &str) {
        let (b1, b2) = Self::hashes(key);
        self.bits |= (1u64 << b1) | (1u64 << b2);
    }
    fn might_contain(&self, key: &str) -> bool {
        let (b1, b2) = Self::hashes(key);
        (self.bits & (1u64 << b1)) != 0 && (self.bits & (1u64 << b2)) != 0
    }
}`,
        output: `might_contain("user:42") -> true (check SSTable)
might_contain("ghost:99") -> false (100% absent — skip disk read!)`,
        breakdown: [
          {
            bn: "`false` মানে ১০০% গ্যারান্টি যে কীটি ওই SSTable-এ নেই (Zero False Negatives)।",
            en: "A `false` return guarantees 100% absence (zero false negatives), safely skipping disk I/O.",
          },
          {
            bn: "`true` হলে অল্প সম্ভাবনায় False Positive হতে পারে—তখন কেবল সেই SSTable-এর ইনডেক্স ব্লক পড়ে নিশ্চিত করা হয়।",
            en: "`true` allows a tiny false-positive rate (tunable via bits per key, often ~10 bits/key for ~1% FP).",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ৪: Compaction মার্জ (নতুন ভার্সন রাখা, পুরোনো ও Tombstone ঝেড়ে ফেলা)",
          en: "Step 4: Compaction Merge — Deduplicating Keys & Dropping Tombstones",
        },
        explain: {
          bn: "ব্যাকগ্রাউন্ড **Compaction** একাধিক SSTable-কে মার্জ-সর্ট করে একটি পরিষ্কার SSTable বানায়—প্রতিটি কী-এর কেবল সর্বশেষ মানটি রাখে এবং বটম লেভেলে Tombstone মুছে দেয়।",
          en: "Background **Compaction** merge-sorts overlapping SSTables into a clean run, keeping only the newest version per key and garbage-collecting tombstones at the bottom level.",
        },
        lang: "csharp",
        code: `using System;
using System.Collections.Generic;

// Merge newer SSTable over older SSTable (null value = tombstone)
static SortedDictionary<string, string> CompactToBottom(
    Dictionary<string, string?> newer,
    Dictionary<string, string?> older)
{
    var merged = new SortedDictionary<string, string>();
    foreach (var kv in older)
        if (kv.Value is not null) merged[kv.Key] = kv.Value;

    foreach (var kv in newer) {
        if (kv.Value is null) merged.Remove(kv.Key); // drop tombstone at bottom!
        else merged[kv.Key] = kv.Value;              // overwrite stale value
    }
    return merged;
}`,
        output: `Compacted SSTable: { "k1": "v2", "k3": "v1" } (stale k1=v1 and deleted k2 reclaimed!)`,
        breakdown: [
          {
            bn: "বটম লেভেলের আগে Tombstone মুছে ফেলা যাবে না—নাহলে নিচের পুরোনো SSTable-এর ডিলিট করা মান আবার 'জোম্বি' হয়ে ফিরে আসবে!",
            en: "Tombstones may only be purged at the bottom-most level; dropping them early resurrects deleted keys from deeper SSTables!",
          },
          {
            bn: "B+Tree-তে এই ব্যাকগ্রাউন্ড কম্প্যাকশন লাগে না—তবে পেজ ভরলে তাৎক্ষণিক **Page Split** ও র‍্যান্ডম ডিস্ক রাইট করতে হয়।",
            en: "B+Trees avoid background compaction but pay for immediate **page splits** and random in-place writes.",
          },
        ],
      },
    ],

    symbolWarning: {
      title: {
        bn: "সতর্কতা: স্টোরেজ ইঞ্জিনের ৪টি সূক্ষ্ম পার্থক্য",
        en: "Watch Out: Four Subtle Storage Engine Pitfalls",
      },
      items: [
        {
          symbol: "fflush() vs fsync()",
          context: { bn: "বাফার ফ্লাশ বনাম ডিস্ক স্থায়িত্ব", en: "Userspace flush vs disk durability" },
          meaning: {
            bn: "`fflush()` শুধু প্রোগ্রামের বাফার OS RAM-এ পাঠায়; সত্যিকারের পাওয়ার-ফেইল নিরাপত্তায় `fsync()`/`fdatasync()` লাগে।",
            en: "`fflush()` only moves bytes into volatile kernel RAM; only `fsync()`/`fdatasync()` flushes to non-volatile storage.",
          },
        },
        {
          symbol: "Tombstone Marker",
          context: { bn: "LSM-Tree-তে ডিলিট রেকর্ড", en: "Logical delete in LSM-Trees" },
          meaning: {
            bn: "ডিলিট মানেই সাথে সাথে ডিস্ক স্পেস খালি নয়—কম্প্যাকশন না চলা পর্যন্ত ডিলিট নিজেও একটি নতুন এন্ট্রি হিসেবে জায়গা নেয়।",
            en: "Deleting in an LSM-Tree actually writes a tombstone record; disk space is reclaimed only after compaction reaches the bottom level.",
          },
        },
        {
          symbol: "Page Split (B+Tree)",
          context: { bn: "ভর্তি পেজে নতুন কী ইনসার্ট", en: "Inserting into a full B+Tree leaf" },
          meaning: {
            bn: "১টি পেজ ভরে গেলে ভেঙে ২টি অর্ধ-ভর্তি পেজ হয় এবং প্যারেন্ট পেজও আপডেট হয়—ক্র্যাশ হলে আংশিক স্প্লিট আটকাতে WAL লাগে।",
            en: "Splitting a full leaf rewrites two halves plus the parent page—requiring WAL logging so crashes cannot leave a broken tree.",
          },
        },
        {
          symbol: "False Positive (Bloom)",
          context: { bn: "ব্লুম ফিল্টার `true` রিটার্ন", en: "Bloom filter returning `true`" },
          meaning: {
            bn: "ব্লুম ফিল্টার `true` বললে কীটি *থাকতে পারে* (তাই ডিস্কে চেক করতে হবে); কিন্তু `false` বললে ১০০% নিশ্চিত যে নেই।",
            en: "`true` means *maybe present* (must verify on disk); `false` means *definitely absent*.",
          },
        },
      ],
    },

    expressionInspector: [
      {
        expr: "fsync(fileno(wal))",
        type: "int",
        value: "0 on durable commit",
        explanation: {
          bn: "OS পেজ ক্যাশ ও ড্রাইভ রাইট-বাফার ফ্লাশ করে নিশ্চিত করে যে পাওয়ার গেলেও WAL রেকর্ড টিকে থাকবে।",
          en: "Forces dirty kernel buffers down to persistent storage before the database returns commit success.",
        },
      },
      {
        expr: "memtable.insert(k, None)",
        type: "Option<Option<String>>",
        value: "Tombstone entry",
        explanation: {
          bn: "বাইরের `Option` জানায় পুরোনো মান ছিল কিনা, আর ভেতরের `None` হলো ডিলিট নির্দেশক Tombstone।",
          en: "Stores `None` as a tombstone so readers stop searching deeper SSTables and treat the key as deleted.",
        },
      },
      {
        expr: "bloom.might_contain(key)",
        type: "bool",
        value: "false => 100% absent",
        explanation: {
          bn: "একটি নেগেটিভ লুকআপে পুরো SSTable ফাইল পড়া বাদ দিয়ে Read Amplification বহুলাংশে কমায়।",
          en: "Eliminates needless SSTable disk reads on negative lookups, slashing LSM read amplification.",
        },
      },
      {
        expr: "wal.Flush(flushToDisk: true)",
        type: "void",
        value: "OS fsync / FlushFileBuffers",
        explanation: {
          bn: ".NET-এ সাধারণ `Flush()` শুধু ম্যানেজড বাফার খালি করে; `flushToDisk: true` দিলে তবেই OS ডিস্ক সিঙ্ক হয়।",
          en: "In .NET, plain `Flush()` skips disk sync; `flushToDisk: true` invokes OS `fsync`/`FlushFileBuffers`.",
        },
      },
    ],

    walkthroughTitle: {
      bn: "সম্পূর্ণ তুলনা: WAL, LSM-Tree ও B+Tree ইঞ্জিন প্রিমিটিভ (C, Rust, C#)",
      en: "Complete Walkthrough: WAL, LSM-Tree & B+Tree Primitives (C, Rust, C#)",
    },

    traps: [
      {
        title: {
          bn: "Trap 1 (C): `fflush()` করেই ডিস্ক সেফ ভাবা — `fsync()` ও চেকসাম না রাখা",
          en: "Trap 1 (C): Calling Only `fflush()` Without `fsync()` → Silent Post-Crash Loss",
        },
        severity: "crash",
        lang: "c",
        incorrectCode: `void unsafe_commit(FILE *wal, const char *entry) {
    fputs(entry, wal);
    fflush(wal); // stops in volatile kernel RAM!
}`,
        errorOutput: `After abrupt host reset: last 3 seconds of acknowledged WAL transactions vanished from disk`,
        correctCode: `int safe_commit(FILE *wal, const char *entry) {
    if (fputs(entry, wal) == EOF) return -1;
    if (fflush(wal) != 0) return -1;
    return fsync(fileno(wal)); // durable barrier!
}`,
        explanation: {
          bn: "`fflush()` কেবল C লাইব্রেরির বাফার কার্নেলের RAM-এ দেয়। `fsync()` না ডাকলে কার্নেল কয়েক সেকেন্ড পরে ডিস্কে লেখে—তার আগে পাওয়ার গেলেই কমিটেড ডেটা হারায়।",
          en: "`fflush()` leaves data in kernel RAM; without `fsync()`, dirty pages may wait seconds before hitting SSD and vanish on sudden power loss.",
        },
      },
      {
        title: {
          bn: "Trap 2 (Rust): Bloom Filter ছাড়া ডজনখানেক SSTable স্ক্যান → Read Amplification বিস্ফোরণ",
          en: "Trap 2 (Rust): Scanning Every SSTable Without Bloom Filters → Read Amplification Spike",
        },
        severity: "perf",
        lang: "rust",
        incorrectCode: `fn slow_get(sstables: &[SsTable], key: &str) -> Option<String> {
    for tbl in sstables {
        // Hits SSD index + data block on EVERY level even for missing keys!
        if let Some(v) = tbl.read_from_disk(key) { return Some(v); }
    }
    None
}`,
        errorOutput: `P99 read latency spiked to 42ms: 18 unnecessary random SSD reads per missing key`,
        correctCode: `fn fast_get(sstables: &[SsTable], key: &str) -> Option<String> {
    for tbl in sstables {
        if !tbl.bloom.might_contain(key) { continue; } // O(1) RAM skip!
        if let Some(v) = tbl.read_from_disk(key) { return Some(v); }
    }
    None
}`,
        explanation: {
          bn: "LSM-Tree-তে অনুপস্থিত কী সবচেয়ে ব্যয়বহুল (সব লেভেল খুঁজতে হয়)। প্রতিটি SSTable-এ ব্লুম ফিল্টার রাখলে ~৯৯% অপ্রয়োজনীয় ডিস্ক রিড বাদ পড়ে।",
          en: "Missing keys are the worst case for LSM-Trees because every level must be checked. Per-SSTable Bloom filters cut wasted SSD reads by ~99%.",
        },
      },
      {
        title: {
          bn: "Trap 3 (C#): লুপে প্রতিটি সারির জন্য আলাদা `Flush(true)` → SSD থ্রুপুট ধস",
          en: "Trap 3 (C#): Calling `fsync` Per Individual Row → 500x Throughput Collapse",
        },
        severity: "perf",
        lang: "csharp",
        incorrectCode: `foreach (var rec in batchOf5000) {
    wal.Write(rec);
    wal.Flush(flushToDisk: true); // 5,000 separate SSD fsync barriers!
}`,
        errorOutput: `Write rate dropped to 180 ops/sec (NVMe saturated by per-row flush barriers)`,
        correctCode: `// Group Commit: write entire batch to WAL, then execute ONE fsync barrier!
foreach (var rec in batchOf5000) {
    wal.Write(rec);
}
wal.Flush(flushToDisk: true); // 1 fsync commits all 5,000 rows durably!`,
        explanation: {
          bn: "প্রতিটি `fsync()` কয়েক শত মাইক্রোসেকেন্ড থেকে মিলিসেকেন্ড নেয়। তাই Postgres ও RocksDB **Group Commit** ব্যবহার করে—একাধিক সমসাময়িক ট্রানজ্যাকশন এক `fsync()`-এ কমিট করে!",
          en: "Individual `fsync()` calls cap throughput at a few hundred/thousand ops/sec. Real databases use **Group Commit** to flush many concurrent transactions in one `fsync()`.",
        },
      },
    ],

    advancedDive: {
      heading: {
        bn: "Read / Write / Space Amplification, Compaction কৌশল এবং Crash Recovery",
        en: "Read / Write / Space Amplification, Compaction Strategies & Crash Recovery",
      },
      intro: {
        bn: "কোনো স্টোরেজ ইঞ্জিনই একসাথে সব দিকে সেরা হতে পারে না (RUM Conjecture)। এই ৩টি অ্যাম্প্লিফিকেশন জানলেই তুমি বলতে পারবে কখন B+Tree আর কখন LSM-Tree জিতবে।",
        en: "Every storage engine trades off three amplification factors—knowing them turns database selection from guesswork into engineering.",
      },
      blocks: [
        {
          title: {
            bn: "১. Read, Write এবং Space Amplification-এর ত্রিমুখী ট্রেড-অফ",
            en: "1. The Three Amplifications: Read, Write & Space",
          },
          body: {
            bn: "**B+Tree**: পয়েন্ট রিড ও রেঞ্জ স্ক্যান সুপার ফাস্ট ও স্থির (কম Read Amplification), প্রতিটি কী কেবল একবারই থাকে (কম Space Amplification)—কিন্তু মাত্র ২০ বাইট বদলাতেও পুরো ৮–১৬ KB পেজ + WAL লিখতে হয় (উচ্চ Write Amplification)। **LSM-Tree**: রাইট সিকোয়েনশিয়াল হওয়ায় ইনজেশন থ্রুপুট বিশাল, কিন্তু মাল্টিপল SSTable পড়ায় Read Amplification বেশি (Bloom Filter দরকার) এবং ব্যাকগ্রাউন্ড Compaction-এ একই ডেটা বারবার রি-রাইট হলে Compaction I/O স্পাইক তৈরি হয়।",
            en: "**B+Trees** shine at predictable low Read Amplification and tight key uniqueness, but updating 20 bytes rewrites an entire 8–16 KB page plus WAL (high random Write Amplification). **LSM-Trees** absorb massive sequential writes cheaply, trading higher Read Amplification (mitigated by Bloom filters) and periodic compaction I/O spikes.",
          },
        },
        {
          title: {
            bn: "২. Size-Tiered বনাম Leveled Compaction",
            en: "2. Size-Tiered vs Leveled Compaction",
          },
          body: {
            bn: "**Size-Tiered Compaction** (যেমন Cassandra-র টাইম-সিরিজ ওয়ার্কলোডে) সমান সাইজের SSTable একসাথে মার্জ করে—Write Amplification কম, কিন্তু মার্জের সময় অস্থায়ীভাবে ৫০% পর্যন্ত বাড়তি ডিস্ক স্পেস লাগে। **Leveled Compaction** (যেমন RocksDB/LevelDB) ডেটাকে L1, L2, L3 লেভেলে নন-ওভারল্যাপিং রেঞ্জে রাখে—Space Amplification ~১০%-এ সীমিত থাকে এবং রিড আরও দ্রুত হয়।",
            en: "**Size-Tiered Compaction** merges similarly sized tables—lower write amplification, but needs up to ~50% spare disk headroom. **Leveled Compaction** (RocksDB default) keeps non-overlapping key ranges per level, bounding space overhead (~10%) and tightening read latency.",
          },
        },
        {
          title: {
            bn: "৩. Crash Recovery: WAL রিপ্লে ও Torn-Tail সুরক্ষা",
            en: "3. Crash Recovery: Replaying Valid WAL Frames",
          },
          body: {
            bn: "সার্ভার রিস্টার্ট হলে ইঞ্জিন সর্বশেষ চেকপয়েন্টের পরের WAL রেকর্ডগুলো ক্রমানুসারে পড়ে, প্রতিটির CRC32 যাচাই করে MemTable বা ডার্টি B+Tree পেজ পুনর্গঠন করে—এবং ক্র্যাশের সময়কার অসম্পূর্ণ শেষ রেকর্ড নিরাপদে ট্রাঙ্কেট করে।",
            en: "On restart, the engine replays WAL frames since the last checkpoint, verifying each CRC32 to rebuild lost state while safely truncating any half-written tail frame.",
          },
          lang: "rust",
          code: `fn replay_wal(lines: &[&str]) -> Vec<(String, String)> {
    let mut recovered = Vec::new();
    for line in lines {
        let Some((crc_hex, body)) = line.split_once('|') else { break; }; // torn tail
        if crc_hex.len() != 8 { break; }
        if let Some((k, v)) = body.split_once('=') {
            recovered.push((k.to_string(), v.to_string()));
        }
    }
    recovered
}`,
        },
      ],
      checklist: [
        {
          bn: "OLTP, স্ট্রং ট্রানজ্যাকশন ও প্রেডিক্টেবল পয়েন্ট-রিডের জন্য **B+Tree** (Postgres/MySQL/SQLite) বেছে নাও।",
          en: "Pick **B+Tree** engines (Postgres, InnoDB, SQLite) for balanced OLTP reads, updates, and predictable P99 latency.",
        },
        {
          bn: "ম্যাসিভ রাইট-হেভি লগ, টেলিমেট্রি বা কী-ভ্যালু ইনজেশনে **LSM-Tree** (RocksDB/Cassandra/ScyllaDB) বেছে নাও।",
          en: "Pick **LSM-Tree** engines (RocksDB, Cassandra, ScyllaDB) for write-heavy telemetry, time-series, and high-ingest KV stores.",
        },
        {
          bn: "কাস্টম WAL লিখলে অবশ্যই চেকসাম (CRC32C) + `fsync()` + গ্রুপ কমিট ব্যাচিং রাখো।",
          en: "Any custom WAL must combine CRC32C checksums, `fsync()` barriers, and group-commit batching.",
        },
        {
          bn: "LSM-Tree প্রোডাকশনে চালালে Compaction I/O থ্রটলিং ও Bloom Filter মেমোরি বাজেট মনিটর করো।",
          en: "Monitor compaction backlog, write stalls, and Bloom filter cache hit rates in production LSM deployments.",
        },
      ],
    },

    practicePrompt: {
      title: {
        bn: "মিনি চ্যালেঞ্জ: Rust-এ চেকসামযুক্ত WAL এনকোডার ও সেফ রিপ্লে",
        en: "Mini Challenge: Checksummed WAL Encoder & Safe Crash Replay in Rust",
      },
      prompt: {
        bn: "`encode_wal_frame(key: &str, val: &str) -> String` এবং `decode_wal_frame(line: &str) -> Option<(String, String)>` লেখো। FNV-1a ৩২-বিট হ্যাশ চেকসাম ব্যবহার করে এনকোড করো এবং ডিকোডে চেকসাম না মিললে (torn write) `None` রিটার্ন করো।",
        en: "Write `encode_wal_frame(key, val)` and `decode_wal_frame(line) -> Option<(String, String)>` using a 32-bit FNV-1a checksum so corrupted or truncated tail lines cleanly return `None`.",
      },
      hint: {
        bn: "`format!(\"{:08x}|{}={}\", fnv1a(payload), key, val)` ফরম্যাটে এনকোড করো; ডিকোডে `split_once('|')` দিয়ে হেক্স চেকসাম পুনরায় হিসাব করে মিলিয়ে দেখো।",
        en: "Encode as `{crc:08x}|{key}={val}`; on decode, split at `|`, recompute `fnv1a(body)`, verify equality, then split `body` at `=`.",
      },
      lang: "rust",
      sampleSolution: `fn fnv1a(bytes: &[u8]) -> u32 {
    let mut h: u32 = 2166136261;
    for &b in bytes {
        h = (h ^ b as u32).wrapping_mul(16777619);
    }
    h
}

fn encode_wal_frame(key: &str, val: &str) -> String {
    let body = format!("{key}={val}");
    format!("{:08x}|{body}", fnv1a(body.as_bytes()))
}

fn decode_wal_frame(line: &str) -> Option<(String, String)> {
    let (hex, body) = line.split_once('|')?;
    let expected = u32::from_str_radix(hex, 16).ok()?;
    if fnv1a(body.as_bytes()) != expected {
        return None; // corrupted or torn write
    }
    let (k, v) = body.split_once('=')?;
    Some((k.to_string(), v.to_string()))
}`,
    },

    nextBridge: {
      text: {
        bn: "একটি নোডের ডিস্কে কীভাবে দ্রুত ও ক্র্যাশ-নিরাপদে ডেটা রাখা যায় তা শিখলে। কিন্তু ডেটা যখন এক সার্ভারে আর ধরে না—**কীভাবে ডজনখানেক সার্ভারে ডেটা ভাগ (shard) করলে সার্ভার বাড়ানো-কমানোতে ক্যাশ ধ্বংস হয় না?** পরের চ্যাপ্টারে Consistent Hashing দেখি!",
        en: "You now understand single-node storage internals. When data outgrows one machine, **how do distributed caches and databases partition keys across nodes without triggering cache storms on scale?** Continue to Consistent Hashing!",
      },
      nextSlug: "consistent-hashing-ring",
      nextTitle: { bn: "Consistent Hashing ও Virtual Nodes", en: "Consistent Hashing & Virtual Nodes" },
    },

    extraTradeoffs: [
      {
        label: { bn: "Crash-Safe Durability API", en: "Crash-Safe Durability API" },
        c: { bn: "সরাসরি POSIX `fsync()` / `fdatasync()`", en: "Direct POSIX `fsync()` / `fdatasync()`" },
        rust: { bn: "`File::sync_data()` + বাধ্যতামূলক `Result` হ্যান্ডলিং", en: "`File::sync_data()` with mandatory `Result` checking" },
        csharp: { bn: "`FileStream.Flush(flushToDisk: true)` / `RandomAccess`", en: "`FileStream.Flush(flushToDisk: true)` / `RandomAccess`" },
      },
      {
        label: { bn: "Storage Engine Ecosystem", en: "Storage Engine Ecosystem" },
        c: { bn: "SQLite, LMDB, Postgres কোরের মূল ভাষা", en: "Powers SQLite, LMDB, and PostgreSQL core" },
        rust: { bn: "SlateDB, Fjall, TiKV, GreptimeDB-তে দ্রুত জনপ্রিয়", en: "Modern engines like TiKV, Fjall, and SlateDB" },
        csharp: { bn: "FASTER / Garnet (Microsoft-এর হাই-স্পিড KV স্টোর)", en: "Powers Microsoft FASTER and Garnet KV engines" },
      },
      {
        label: { bn: "Buffer Pool Memory Control", en: "Buffer Pool Memory Control" },
        c: { bn: "পৃষ্ঠা-অ্যালাইন্ড `mmap` / ডাইরেক্ট পেজ ক্যাশ কন্ট্রোল", en: "Direct page-aligned buffers & `O_DIRECT`/`mmap`" },
        rust: { bn: "জিরো-কপি স্লাইস + GC পজ ছাড়াই প্রেডিক্টেবল ক্যাশ", en: "Zero-copy slices with deterministic, GC-free pools" },
        csharp: { bn: "`Memory<byte>` / `ArrayPool` দিয়ে GC প্রেশার কমানো যায়", en: "`Memory<byte>` / `ArrayPool` minimizes GC overhead" },
      },
    ],

    extraQuiz: [
      {
        id: "db-q2",
        question: {
          bn: "একটি SSTable-এ কী খোঁজার সময় Bloom Filter যদি `false` রিটার্ন করে, তবে এর অর্থ কী?",
          en: "When checking an SSTable, what does a `false` result from its Bloom Filter guarantee?",
        },
        options: [
          { bn: "কীটি ওই SSTable-এ ১০০% নিশ্চিতভাবে নেই — ডিস্ক রিড পুরোপুরি বাদ দেওয়া যাবে", en: "The key is 100% definitely absent from that SSTable — skip reading disk" },
          { bn: "কীটি অর্ধেক মুছে গেছে", en: "The key is partially corrupted" },
          { bn: "SSTable ফাইলটি এখনো তৈরি হয়নি", en: "The SSTable file does not exist yet" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "ব্লুম ফিল্টারে কখনো False Negative হয় না; তাই `false` মানে ১০০% অনুপস্থিতি, যা LSM রিড অনেক দ্রুত করে।",
          en: "Bloom filters have zero false negatives—a `false` result proves the key is not in that SSTable.",
        },
      },
      {
        id: "db-q3",
        question: {
          bn: "LSM-Tree-তে পুরোনো অপরিবর্তনীয় (immutable) SSTable-এ থাকা একটি কী কীভাবে ডিলিট করা হয়?",
          en: "How does an LSM-Tree delete a key stored inside an immutable on-disk SSTable?",
        },
        options: [
          { bn: "পুরোনো SSTable ফাইল খুলে মাঝখান থেকে বাইট কেটে নেওয়া হয়", en: "It edits the old SSTable file in place to erase the bytes" },
          { bn: "একটি বিশেষ Tombstone মার্কার অ্যাপেন্ড করা হয়; পরে Compaction পুরোনো মান ও Tombstone মুছে দেয়", en: "It appends a special tombstone marker; later compaction removes both the old entry and tombstone" },
          { bn: "পুরো ডেটাবেস ফরম্যাট করে আবার লেখা হয়", en: "It reformats the entire database" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "SSTable অপরিবর্তনীয় হওয়ায় ডিলিটও একটি অ্যাপেন্ড-অনলি Tombstone রাইট হিসেবে কাজ করে এবং কম্প্যাকশনে স্পেস ফেরত পাওয়া যায়।",
          en: "Because SSTables are immutable, deletes append a tombstone that shadows older values until compaction purges them.",
        },
      },
      {
        id: "db-q4",
        question: {
          bn: "একটি B+Tree ডেটাবেসে মাত্র ২০ বাইটের একটি কলাম আপডেট করলেও কেন Write Amplification ঘটে?",
          en: "Why does updating a single 20-byte field in a B+Tree cause Write Amplification?",
        },
        options: [
          { bn: "কারণ এটি WAL লেখার পাশাপাশি ডিস্কে পুরো ৪–১৬ KB পেজটি আবার রাইট করে", en: "Because it writes the WAL entry AND rewrites an entire 4–16 KB disk page in place" },
          { bn: "কারণ B+Tree ডেটা ১০ বার কপি করে", en: "Because B+Trees duplicate every row 10 times" },
          { bn: "কারণ CPU ২০ বাইট লিখতে পারে না", en: "Because CPUs cannot write fewer than 4 KB" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "ডিস্ক ও পেজ-ভিত্তিক B+Tree ফিক্সড-সাইজ পেজে (৪–১৬ KB) কাজ করে—তাই সামান্য পরিবর্তনেও পুরো পেজ ডার্টি হয়ে ফ্লাশ হয়।",
          en: "Page-oriented B+Trees flush dirty pages in full 4–16 KB chunks in addition to WAL logging.",
        },
      },
      {
        id: "db-q5",
        question: {
          bn: "WAL-এর স্থায়িত্ব (durability) না কমিয়ে কীভাবে রাইট থ্রুপুট বহুগুণ বাড়ানো হয়?",
          en: "How do databases multiply WAL write throughput without sacrificing crash durability?",
        },
        options: [
          { bn: "`fsync()` সম্পূর্ণ বন্ধ করে দিয়ে", en: "By disabling `fsync()` completely" },
          { bn: "Group Commit — একাধিক সমসাময়িক ট্রানজ্যাকশন একসাথে WAL-এ লিখে একটি `fsync()`-এ কমিট করা", en: "Group Commit — batching multiple concurrent transactions' WAL records into a single `fsync()`" },
          { bn: "WAL-কে শুধুমাত্র RAM ডিস্কে রেখে", en: "By storing the WAL inside volatile RAM" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Group Commit কয়েকশ ট্রানজ্যাকশনের `fsync()` খরচ ভাগাভাগি করে, ফলে প্রতিটি কমিটই ১০০% ক্র্যাশ-নিরাপদ থাকে অথচ থ্রুপুট আকাশছোঁয়া হয়।",
          en: "Group Commit amortizes one durable `fsync()` across many concurrent commits, preserving full durability at high throughput.",
        },
      },
    ],
  },

  "consistent-hashing-ring": {
    primer: {
      title: {
        bn: "ডিস্ট্রিবিউটেড শার্টিংয়ের ৫টি মূল শব্দ",
        en: "Five Core Terms for Distributed Sharding & Hash Rings",
      },
      intro: {
        bn: "একটি ক্যাশ বা ডেটাবেস ক্লাস্টারকে কীভাবে ১টি সার্ভার থেকে ১০০টি সার্ভারে স্কেল করা যায়—এই ৫টি ধারণা বুঝলেই DynamoDB, Cassandra ও Redis Cluster-এর নকশা পরিষ্কার হবে।",
        en: "Whether building a CDN, Redis cluster, or Dynamo-style store, these five ideas govern how keys map to machines at scale.",
      },
      terms: [
        {
          term: "Modulo Sharding (hash % N)",
          meaning: {
            bn: "সহজতম রাউটিং ফর্মুলা। কিন্তু `N` (সার্ভার সংখ্যা) মাত্র ১টি বদলালেই প্রায় সব কী-এর `% N` বদলে গিয়ে বিশাল **ক্যাশ মিস স্টর্ম** ঘটে।",
            en: "The simplest sharding formula—but changing `N` by even 1 alters almost every remainder, triggering a massive cache miss storm.",
          },
        },
        {
          term: "Hash Ring (0 .. 2^32 - 1)",
          meaning: {
            bn: "একটি বৃত্তাকার হ্যাশ স্পেস যেখানে সার্ভার ও কী দুটোকেই একই হ্যাশ ফাংশনে বসানো হয়। প্রতিটি কী ঘড়ির কাঁটার দিকে প্রথম যে নোড পায় সেখানেই যায়।",
            en: "A circular hash space mapping both servers and keys; each key routes clockwise to the first server position it encounters.",
          },
        },
        {
          term: "Virtual Nodes (vnodes)",
          meaning: {
            bn: "একটি ফিজিক্যাল সার্ভারকে রিংয়ের বহু জায়গায় (যেমন ১৫০টি পয়েন্টে) বসানো। এতে লোড অসমতা (skew) ও হটস্পট দূর হয়।",
            en: "Placing each physical host at many ring positions (e.g., 150 tokens) to smooth out statistical skew and prevent hotspots.",
          },
        },
        {
          term: "Replication Factor (RF)",
          meaning: {
            bn: "প্রতিটি কী কয়টি আলাদা ফিজিক্যাল সার্ভারে কপি রাখা হবে (যেমন `RF = 3`)—রিংয়ে ঘড়ির কাঁটার দিকে হাঁটতে গিয়ে একই হোস্টের ডুপ্লিকেট vnode বাদ দিতে হয়।",
            en: "How many distinct physical machines store copies of a key (e.g., `RF = 3`), skipping duplicate vnodes belonging to the same host.",
          },
        },
        {
          term: "Jump / Rendezvous Hashing",
          meaning: {
            bn: "হ্যাশ রিংয়ের আধুনিক বিকল্প: **Jump Hash** মেমোরি ছাড়াই `O(ln N)`-এ কাজ করে, আর **Rendezvous (HRW)** সর্বোচ্চ হ্যাশ-স্কোরের নোড বেছে নেয়।",
            en: "Ringless consistent hashing alternatives: **Jump Hash** runs in `O(ln N)` with zero state, while **Rendezvous (HRW)** picks the max-scored node.",
          },
        },
      ],
    },

    naiveExample: {
      heading: {
        bn: "প্রথম চেষ্টা: `hash(key) % N` — মাত্র ১টি সার্ভার যোগেই ~৮০% ক্যাশ ধ্বংস!",
        en: "First Attempt: `hash(key) % N` — Adding 1 Server Breaks ~80% of Your Cache!",
      },
      intro: {
        bn: "ধরো তোমার ৪টি Redis ক্যাশ সার্ভার ফুল ট্র্যাফিকে চলছে। ট্র্যাফিক বাড়ায় ৫ নম্বর সার্ভার যোগ করলে—দেখো সাধারণ `% N` ফর্মুলায় কতগুলো কী ভুল সার্ভারে চলে যায়!",
        en: "Suppose 4 cache servers hold 1,000 hot keys. You add a 5th node to relieve load—watch how naive `hash % N` invalidates ~80% of all keys instantly!",
      },
      lang: "rust",
      code: `fn fnv1a(s: &str) -> u32 {
    let mut h: u32 = 2166136261;
    for b in s.bytes() { h = (h ^ b as u32).wrapping_mul(16777619); }
    h
}

fn main() {
    let mut moved = 0;
    for i in 0..1000 {
        let h = fnv1a(&format!("session:{i}"));
        if (h % 4) != (h % 5) {
            moved += 1;
        }
    }
    println!("Moved {moved}/1000 keys ({:.1}%) when scaling 4 -> 5 nodes!", moved as f64 / 10.0);
}`,
      output: `Moved 798/1000 keys (79.8%) when scaling 4 -> 5 nodes!`,
      whyItFailed: [
        {
          bn: "`h % 4` এবং `h % 5` কেবল তখনই মেলে যখন `h % 20 < 4`—অর্থাৎ মাত্র ২০% কী জায়গায় থাকে, আর **~৮০% কী** নতুন সার্ভারে চলে যায়!",
          en: "`h % 4 == h % 5` holds only when `h % 20 < 4`—meaning ~80% of cached keys instantly miss!",
        },
        {
          bn: "একসাথে ৮০% ক্যাশ মিস হলে সব রিকোয়েস্ট সরাসরি প্রাইমারি ডেটাবেসে আছড়ে পড়ে (**Cache Stampede / Thundering Herd**), ফলে স্কেল-আপ করতে গিয়েই পুরো সাইট ডাউন হয়ে যায়!",
          en: "An 80% sudden miss rate floods the backing database (**Cache Stampede**), turning a scale-up event into a full outage.",
        },
        {
          bn: "Consistent Hashing-এ `4 -> 5` স্কেলে মাত্র `~1/5 = 20%` কী সরে—বাকি ৮০% ক্যাশ অক্ষত থাকে!",
          en: "Consistent Hashing flips the ratio: scaling `4 -> 5` moves only `~1/5 = 20%` of keys while keeping ~80% warm.",
        },
      ],
    },

    microSteps: [
      {
        stepTitle: {
          bn: "ধাপ ১: সার্ভার ও কী-কে একই ৩২-বিট রিংয়ে বসাও",
          en: "Step 1: Map Servers and Keys Onto the Same 32-Bit Ring",
        },
        explain: {
          bn: "সার্ভারের নাম (`node-a`, `node-b`) এবং কী (`user:42`) দুটোকেই একই ইউনিফর্ম হ্যাশ ফাংশনে `[0, 2^32 - 1]` বৃত্তে স্থাপন করো।",
          en: "Hash both node names and data keys with the same uniform 32-bit hash function onto a circular ring `[0, 2^32 - 1]`.",
        },
        lang: "c",
        code: `#include <stdint.h>
#include <stdio.h>

uint32_t fnv1a_32(const char *s) {
    uint32_t h = 2166136261u;
    while (*s) {
        h ^= (uint8_t)(*s++);
        h *= 16777619u;
    }
    return h;
}

int main(void) {
    printf("node-a -> %u\\n", fnv1a_32("node-a"));
    printf("node-b -> %u\\n", fnv1a_32("node-b"));
    printf("key:42 -> %u\\n", fnv1a_32("key:42"));
    return 0;
}`,
        output: `node-a -> 3521192412
node-b -> 3571525269
key:42 -> 1844295011`,
        breakdown: [
          {
            bn: "ভালো নন-ক্রিপ্টো হ্যাশ (FNV-1a, MurmurHash3, xxHash) কীগুলোকে রিং জুড়ে সমানভাবে ছড়িয়ে দেয়।",
            en: "Fast uniform hashes (FNV-1a, Murmur3, xxHash) spread keys evenly with good avalanche behavior.",
          },
          {
            bn: "লক্ষ্য করো `node-a` ও `node-b`-এর মান খুব কাছাকাছি পড়েছে—তাই শুধু ১টি পয়েন্ট রাখলে রিংয়ে বিরাট ফাঁকা গ্যাপ (skew) তৈরি হয়!",
            en: "Notice how close `node-a` and `node-b` landed—just 1 point per server creates huge uneven gaps (skew)!",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ২: Clockwise লুকআপ + Wrap-Around (`O(log N)`)",
          en: "Step 2: Clockwise Lookup With Wrap-Around in `O(log N)`",
        },
        explain: {
          bn: "`BTreeMap`-এ রিং সাজানো রাখলে `range(key_hash..)` প্রথম বড় বা সমান নোডটি দেয়; শেষের নোড ছাড়িয়ে গেলে রিংয়ের প্রথম নোডে wrap-around করো।",
          en: "In a sorted `BTreeMap`, `range(key_hash..)` finds the first clockwise node in `O(log N)`, wrapping back to the first entry when past the maximum.",
        },
        lang: "rust",
        code: `use std::collections::BTreeMap;

fn route<'a>(ring: &'a BTreeMap<u32, &'a str>, key_hash: u32) -> &'a str {
    ring.range(key_hash..)
        .next()
        .or_else(|| ring.iter().next()) // clockwise wrap-around to 0!
        .map(|(_, &node)| node)
        .expect("ring must not be empty")
}`,
        output: `key_hash=3900000000 wraps around to first clockwise node ("node-c")`,
        breakdown: [
          {
            bn: "নতুন নোড যোগ করলে শুধু তার ঠিক আগের ঘড়ির কাঁটার বিপরীত অংশের কীগুলোই নতুন নোডে সরে আসে।",
            en: "Adding a node steals only the arc immediately counter-clockwise to it—leaving all other arcs untouched.",
          },
          {
            bn: "`O(log V)` লুকআপে ১০,০০০টি vnode থাকলেও মাত্র ~১৪টি তুলনায় নোড পাওয়া যায়।",
            en: "`O(log V)` lookup takes only ~14 comparisons even with 10,000 ring tokens.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ৩: Virtual Nodes (vnodes) দিয়ে হটস্পট ও Skew দূর করা",
          en: "Step 3: Add Virtual Nodes (vnodes) to Eliminate Skew & Hotspots",
        },
        explain: {
          bn: "প্রতিটি ফিজিক্যাল সার্ভারকে ১৫০টি আলাদা ভার্চুয়াল টোকেন (`node-a#0 .. node-a#149`) হিসেবে রিংয়ে ছড়িয়ে দাও—এতে প্রতিটি সার্ভার সমান শেয়ার পায় এবং ১টি সার্ভার ক্র্যাশ করলে লোড সবার মধ্যে সমানভাবে ভাগ হয়ে যায়।",
          en: "Insert 100–200 virtual tokens (`node-a#0..149`) per physical server so ownership evens out statistically and failover load spreads across every surviving machine.",
        },
        lang: "rust",
        code: `use std::collections::BTreeMap;

fn add_node_with_vnodes(ring: &mut BTreeMap<u32, String>, host: &str, vnodes: u32) {
    for i in 0..vnodes {
        let token = format!("{host}#{i}");
        let mut h: u32 = 2166136261;
        for b in token.bytes() { h = (h ^ b as u32).wrapping_mul(16777619); }
        ring.insert(h, host.to_string());
    }
}`,
        output: `3 hosts x 150 vnodes = 450 ring tokens (load std-dev dropped from ~38% to ~5%)`,
        breakdown: [
          {
            bn: "কোনো সার্ভারের RAM দ্বিগুণ হলে তাকে দ্বিগুণ vnode (যেমন ৩০০টি) দিয়ে সহজেই weighted sharding করা যায়।",
            en: "Assigning 2x vnodes to a server with 2x RAM cleanly handles heterogeneous hardware.",
          },
          {
            bn: "১টি সার্ভার ডাউন হলে তার ১৫০টি ছোট আর্ক বাকি সব সার্ভার মিলে ভাগ করে নেয়—একটি প্রতিবেশীর ওপর পুরো চাপ পড়ে না!",
            en: "When one host dies, its 150 small arcs are absorbed evenly by all remaining hosts instead of overloading one neighbor.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ৪: Replication Factor (`RF`) — আলাদা ফিজিক্যাল নোড বাছাই",
          en: "Step 4: Replicating Across `RF` Distinct Physical Nodes",
        },
        explain: {
          bn: "`RF = 3` কপি রাখতে ঘড়ির কাঁটার দিকে হাঁটো, কিন্তু `HashSet` দিয়ে নিশ্চিত করো যেন সব কপি **আলাদা ফিজিক্যাল মেশিনে** পড়ে—একই হোস্টের পরপর দুটি vnode-এ নয়!",
          en: "Walk clockwise collecting replicas into a `HashSet` of physical hostnames so adjacent vnodes from the same server never count as two replicas.",
        },
        lang: "csharp",
        code: `using System;
using System.Collections.Generic;

static List<string> PickReplicas(List<(uint Hash, string Host)> ring, uint keyHash, int rf) {
    var picked = new List<string>(rf);
    var seen = new HashSet<string>();
    int idx = ring.BinarySearch((keyHash, ""));
    if (idx < 0) idx = ~idx;

    for (int step = 0; step < ring.Count && picked.Count < rf; step++) {
        string host = ring[(idx + step) % ring.Count].Host;
        if (seen.Add(host)) picked.Add(host); // skip duplicate vnodes of same host!
    }
    return picked;
}`,
        output: `Replicas for key 0x9A12: ["node-b", "node-c", "node-a"] (3 distinct hosts)`,
        breakdown: [
          {
            bn: "`(idx + step) % ring.Count` এক লাইনেই নিখুঁত clockwise wrap-around দেয়।",
            en: "`(idx + step) % ring.Count` wraps cleanly around the end of the sorted vnode list.",
          },
          {
            bn: "প্রোডাকশনে `seen` সেটে শুধু হোস্টনেম নয়, বরং **Availability Zone / Rack ID** চেক করে যাতে পুরো র‍্যাক ডাউন হলেও ডেটা বাঁচে।",
            en: "Production rings also deduplicate by **Availability Zone / Rack ID** so a single rack outage cannot wipe all copies.",
          },
        ],
      },
    ],

    symbolWarning: {
      title: {
        bn: "সতর্কতা: Consistent Hashing-এর ৪টি পরিচিত ফাঁদ",
        en: "Watch Out: Four Common Consistent Hashing Traps",
      },
      items: [
        {
          symbol: "hash(k) % N",
          context: { bn: "Naive মডুলো শার্টিং", en: "Naive modulo sharding" },
          meaning: {
            bn: "কেবল স্থির (static) পার্টিশন সংখ্যায় ঠিক আছে; ডায়নামিক স্কেলিংয়ে ~`1 - 1/N` কী রিম্যাপ হয়ে ক্যাশ ধ্বংস করে।",
            en: "Fine for fixed partition counts, catastrophic for dynamic clusters where scaling remaps almost every key.",
          },
        },
        {
          symbol: "ring.range(h..)",
          context: { bn: "Rust `BTreeMap` রেঞ্জ লুকআপ", en: "Rust `BTreeMap` upper-bound query" },
          meaning: {
            bn: "কী-হ্যাশ শেষ নোডের চেয়ে বড় হলে `None` দেয়—তাই `.or_else(|| ring.iter().next())` wrap-around দেওয়া বাধ্যতামূলক।",
            en: "Returns `None` past the highest token—you MUST chain `.or_else(|| ring.iter().next())` to wrap to index 0.",
          },
        },
        {
          symbol: "vnode (\"nodeA#42\")",
          context: { bn: "ভার্চুয়াল টোকেন নাম", en: "Virtual node token key" },
          meaning: {
            bn: "একই হোস্টের অনেক vnode রিংয়ে পাশাপাশি পড়তে পারে; তাই রেপ্লিকা বাছার সময় ফিজিক্যাল হোস্ট ডি-ডুপ্লিকেট করতে হয়।",
            en: "Adjacent vnodes may belong to the same host—always deduplicate physical hostnames when picking replicas.",
          },
        },
        {
          symbol: "~idx (C# BinarySearch)",
          context: { bn: "নেগেটিভ বিটওয়াইজ কমপ্লিমেন্ট", en: "Bitwise complement insertion point" },
          meaning: {
            bn: "হুবহু ম্যাচ না পেলে C# `BinarySearch` নেগেটিভ মান দেয়; `~idx` ঠিক পরের বড় ইনডেক্স, যা `ring.Count` হলে `0`-এ র‍্যাপ করতে হয়।",
            en: "When no exact key matches, `~idx` gives the next clockwise slot—and equals `ring.Count` when wrapping to `0`.",
          },
        },
      ],
    },

    expressionInspector: [
      {
        expr: "fnv1a_32(\"user:991\")",
        type: "uint32_t",
        value: "Ring position [0, 2^32-1]",
        explanation: {
          bn: "স্ট্রিং কী-কে ৩২-বিট ঘড়ির ডায়ালের একটি নির্ধারিত কোণে ম্যাপ করে, যাতে সব রাউটার হুবহু একই উত্তর পায়।",
          en: "Deterministically maps any key string onto the 32-bit ring so every router agrees without central coordination.",
        },
      },
      {
        expr: "K / (N + 1)",
        type: "double",
        value: "Avg keys moved on add",
        explanation: {
          bn: "Consistent Hashing-এ নতুন ১টি নোড যোগ হলে গড়ে মাত্র `K / (N + 1)` কী সরে—যা তাত্ত্বিকভাবে সর্বনিম্ন সম্ভব।",
          en: "Optimal minimal key migration when adding one server to an `N`-node consistent hash ring.",
        },
      },
      {
        expr: "seen.Add(host)",
        type: "bool",
        value: "true if physical host new",
        explanation: {
          bn: "রেপ্লিকেশন লুপে একই ফিজিক্যাল সার্ভারের দ্বিতীয় vnode এলে `false` দিয়ে বাদ দেয়।",
          en: "Filters out duplicate virtual tokens for an already-selected physical machine during replica selection.",
        },
      },
      {
        expr: "if (idx < 0) idx = ~idx;",
        type: "int",
        value: "First clockwise slot",
        explanation: {
          bn: "C#-এর `BinarySearch` থেকে সরাসরি ঘড়ির কাঁটার দিকের প্রথম ভ্যালিড ইনসার্ট পজিশন বের করে।",
          en: "Converts C# `BinarySearch`'s negative miss value into the exact clockwise successor index.",
        },
      },
    ],

    walkthroughTitle: {
      bn: "সম্পূর্ণ তুলনা: Hash Ring, Virtual Nodes ও Replica রাউটিং (C, Rust, C#)",
      en: "Complete Walkthrough: Hash Rings, Virtual Nodes & Replica Routing (C, Rust, C#)",
    },

    traps: [
      {
        title: {
          bn: "Trap 1 (C): শেষ নোডের পর Wrap-Around ভুলে যাওয়া → Out-of-Bounds ক্র্যাশ",
          en: "Trap 1 (C): Forgetting Ring Wrap-Around → Out-of-Bounds Read",
        },
        severity: "crash",
        lang: "c",
        incorrectCode: `int find_slot(const uint32_t *ring, int n, uint32_t h) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (ring[mid] < h) lo = mid + 1; else hi = mid;
    }
    return lo; // BUG: returns 'n' when h > ring[n - 1] -> OOB read!
}`,
        errorOutput: `AddressSanitizer: heap-buffer-overflow reading nodes[n] (index out of bounds)`,
        correctCode: `int find_slot(const uint32_t *ring, int n, uint32_t h) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (ring[mid] < h) lo = mid + 1; else hi = mid;
    }
    return (lo == n) ? 0 : lo; // wrap clockwise back to index 0!
}`,
        explanation: {
          bn: "যখন `key_hash` রিংয়ের সর্বোচ্চ টোকেনের চেয়ে বড় হয়, বাইনারি সার্চ `lo == n` দেয়। `0`-এ র‍্যাপ না করলে মেমোরি বাউন্ডের বাইরে পড়া হয়।",
          en: "Any hash greater than the largest ring token lands at `lo == n`; failing to wrap to `0` triggers an out-of-bounds memory read.",
        },
      },
      {
        title: {
          bn: "Trap 2 (Rust): Vnode ছাড়া ১টি টোকেন/সার্ভার রাখা → চরম লোড হটস্পট",
          en: "Trap 2 (Rust): Using Only 1 Token Per Host (No Vnodes) → Severe Load Skew",
        },
        severity: "perf",
        lang: "rust",
        incorrectCode: `// Only 3 points on a 2^32 ring: one server easily gets 55%+ of all traffic!
for host in ["cache-1", "cache-2", "cache-3"] {
    ring.insert(hash32(host), host.to_string());
}`,
        errorOutput: `Metrics skew alert: cache-2 CPU 98% (58% of keys), cache-1 CPU 18% (12% of keys)`,
        correctCode: `// Scatter 150 virtual nodes per physical server for smooth load balance
for host in ["cache-1", "cache-2", "cache-3"] {
    for v in 0..150 {
        ring.insert(hash32(&format!("{host}#{v}")), host.to_string());
    }
}`,
        explanation: {
          bn: "অল্প ফিজিক্যাল নোডে র‍্যান্ডম হ্যাশ অবস্থান অত্যন্ত অসম হয়। প্রতি হোস্টে ১০০–২০০টি vnode বসালে লোড বৈষম্য ~৫%-এর নিচে নামে।",
          en: "With few physical nodes, random hash gaps create massive hotspots. Spreading 100–200 vnodes per host drives standard deviation down under ~5%.",
        },
      },
      {
        title: {
          bn: "Trap 3 (C#): Vnode ডি-ডুপ্লিকেট না করে `RF=3` নেওয়া → জিরো ফল্ট টলারেন্স!",
          en: "Trap 3 (C#): Picking Consecutive Vnodes Without Host Deduplication → Lost Redundancy",
        },
        severity: "security",
        lang: "csharp",
        incorrectCode: `// BUG: ring[idx], ring[idx+1], ring[idx+2] may all belong to "node-a"!
var replicas = new[] {
    ring[idx % ring.Count].Host,
    ring[(idx + 1) % ring.Count].Host,
    ring[(idx + 2) % ring.Count].Host
};`,
        errorOutput: `Incident: single machine node-a failed and permanently lost 14% of keys despite RF=3!`,
        correctCode: `var replicas = new List<string>(3);
var uniqueHosts = new HashSet<string>();
for (int i = 0; i < ring.Count && replicas.Count < 3; i++) {
    string host = ring[(idx + i) % ring.Count].Host;
    if (uniqueHosts.Add(host)) replicas.Add(host);
}`,
        explanation: {
          bn: "একই মেশিনের দুটি vnode পাশাপাশি থাকলে ডি-ডুপ্লিকেশন ছাড়া একই মেশিনেই ২–৩টি রেপ্লিকা চলে যায়—ফলে ১টি মেশিন ডাউনেই ডেটা হারায়।",
          en: "Without deduplicating physical hosts, multiple replicas can land on one physical box—defeating `RF = 3` fault tolerance.",
        },
      },
    ],

    advancedDive: {
      heading: {
        bn: "Vnode টিউনিং, হট-কী মিটিগেশন এবং Jump / Rendezvous Hashing প্রিভিউ",
        en: "Vnode Sizing, Hot-Key Protection & Jump / Rendezvous Hashing Preview",
      },
      intro: {
        bn: "সিনিয়র ডিস্ট্রিবিউটেড সিস্টেম ডিজাইনে রিং-ভিত্তিক হ্যাশিং ছাড়াও আরও দুটি চমৎকার অ্যালগরিদম এবং হট-কী প্যাটার্ন জানা অপরিহার্য।",
        en: "Beyond classic hash rings, distributed architects weigh vnode memory cost, celebrity hot keys, and ringless hashing algorithms.",
      },
      blocks: [
        {
          title: {
            bn: "১. Vnode সংখ্যা বনাম মেমোরি ও রিব্যালেন্সিং খরচ",
            en: "1. Tuning Vnode Count: Balance vs Metadata Overhead",
          },
          body: {
            bn: "ভার্চুয়াল নোড যত বেশি হবে লোড ব্যালেন্স তত নিখুঁত হবে—তবে ১০,০০০ নোডের ক্লাস্টারে প্রতি নোডে ১,০০০ vnode রাখলে ১ কোটি রিং এন্ট্রি মেমোরিতে রাখতে ও গসিপ করতে হয়! বাস্তবে অধিকাংশ সিস্টেম (যেমন Cassandra) **১৬–২৫৬ vnodes/node** বেছে নেয়, অথবা Redis Cluster-এর মতো ফিক্সড **১৬,৩৮৪ হ্যাশ স্লট** ব্যবহার করে।",
            en: "More vnodes reduce skew, but too many inflate ring metadata and gossip chatter. Most systems settle on **100–256 vnodes/node**, or pre-slice the ring into fixed slots like Redis Cluster's **16,384 hash slots**.",
          },
        },
        {
          title: {
            bn: "২. Celebrity Hot-Key সমস্যা (Consistent Hashing যা একা সমাধান করে না)",
            en: "2. The Celebrity Hot-Key Problem (What Hash Rings Alone Cannot Fix)",
          },
          body: {
            bn: "কীগুলো সমানভাবে ভাগ হলেও যদি ১টি জনপ্রিয় কী (`celebrity:post:1`) মোট ট্র্যাফিকের ৪০% পায়, তবে তার মালিক সার্ভারটিই ওভারলোড হয়ে যাবে। সমাধান: হট কী-র শেষে র‍্যান্ডম সাফিক্স যোগ করে কী স্প্লিট করা (`key#0..9`) অথবা অ্যাপ্লিকেশন লেয়ারে ছোট লোকাল L1 ক্যাশ (TTL ১–৫ সেকেন্ড) বসানো।",
            en: "Even with a balanced ring, one viral key (`celebrity:post:1`) can crush its single owner node. Mitigate hot keys with key salting (`key#0..9` for read-heavy items) or short-TTL local L1 in-process caching.",
          },
        },
        {
          title: {
            bn: "৩. Jump Consistent Hash ও Rendezvous (HRW) Hashing প্রিভিউ",
            en: "3. Jump Consistent Hash & Rendezvous (HRW) Hashing Preview",
          },
          body: {
            bn: "গুগলের **Jump Consistent Hash** মাত্র ৫ লাইন কোডে, **O(1) মেমোরি** ও **O(ln N)** সময়ে নিখুঁত ব্যালেন্স দেয়—তবে শর্ত হলো বাকেটগুলো `0..N-1` ক্রমিক হতে হবে। আর যেকোনো মাঝের নোড যোগ/বাদ দিতে হলে **Rendezvous (Highest Random Weight)** হ্যাশিং প্রতিটি নোডের জন্য `hash(key, node)` বের করে সর্বোচ্চটি নেয়—কোনো রিং স্টেট ছাড়াই!",
            en: "Google's **Jump Consistent Hash** delivers zero-skew balance in ~5 lines of code with **O(1) memory** and **O(ln N)** time—ideal for numbered shards `0..N-1`. For arbitrary node additions/removals without ring state, **Rendezvous (HRW) Hashing** picks `argmax_node hash(key, node)`.",
          },
          lang: "c",
          code: `#include <stdint.h>

// Google's Jump Consistent Hash: O(ln N) time, O(1) memory, zero ring skew!
int32_t jump_consistent_hash(uint64_t key, int32_t num_buckets) {
    int64_t b = -1, j = 0;
    while (j < num_buckets) {
        b = j;
        key = key * 2862933555777941757ULL + 1;
        j = (int64_t)((b + 1) * ((double)(1LL << 31) / (double)((key >> 33) + 1)));
    }
    return (int32_t)b;
}`,
        },
      ],
      checklist: [
        {
          bn: "ডায়নামিক ক্লাস্টারে কখনোই `hash(key) % N` ব্যবহার কোরো না—Consistent Hash Ring বা ফিক্সড হ্যাশ স্লট নাও।",
          en: "Never use `hash(key) % N` for dynamically scaled caches—use Consistent Hashing or fixed hash slots.",
        },
        {
          bn: "প্রতিটি ফিজিক্যাল নোডে ১০০–২০০টি Virtual Nodes ব্যবহার করো এবং বড় মেশিনে ওয়েটেড vnode দাও।",
          en: "Assign 100–200 virtual nodes per host (scaled proportionally for heterogeneous hardware).",
        },
        {
          bn: "`RF > 1` রেপ্লিকেশনে অবশ্যই আলাদা ফিজিক্যাল হোস্ট (এবং পারলে আলাদা AZ/র‍্যাক) নিশ্চিত করো।",
          en: "Deduplicate physical hostnames and Availability Zones when walking clockwise for `RF > 1` replicas.",
        },
        {
          bn: "হ্যাশ ফাংশন হিসেবে সব ভাষায় একই স্ট্যান্ডার্ড (MurmurHash3 / xxHash / FNV-1a) বেছে নাও—বিল্ট-ইন র‍্যান্ডমাইজড `GetHashCode()` বা `SipHash` নয়!",
          en: "Use a deterministic cross-process hash (xxHash/Murmur3/FNV-1a)—never randomized per-process `.GetHashCode()` or Rust's default `RandomState`!",
        },
      ],
    },

    practicePrompt: {
      title: {
        bn: "মিনি চ্যালেঞ্জ: C#-এ `PickUniqueReplicas` রাউটার লেখো",
        en: "Mini Challenge: Write `PickUniqueReplicas` in C#",
      },
      prompt: {
        bn: "সর্টেড রিং `List<(uint Hash, string Host)> ring`, `uint keyHash`, এবং `int rf` দেওয়া আছে। ঘড়ির কাঁটার দিকে (wrap-around সহ) সর্বোচ্চ `rf`টি **ইউনিক** ফিজিক্যাল হোস্ট রিটার্ন করো। ক্লাস্টারে ইউনিক হোস্ট `rf`-এর কম হলে যতগুলো আছে ততগুলোই রিটার্ন করবে।",
        en: "Given a sorted `List<(uint Hash, string Host)> ring`, `uint keyHash`, and `int rf`, return up to `rf` **unique** physical hosts walking clockwise (with wrap-around), stopping cleanly if fewer than `rf` distinct hosts exist.",
      },
      hint: {
        bn: "`BinarySearch` দিয়ে শুরুর `idx` বের করে `if (idx < 0) idx = ~idx;` করো, তারপর `step = 0 .. ring.Count - 1` লুপে `HashSet<string>` দিয়ে ডুপ্লিকেট বাদ দাও।",
        en: "Use `BinarySearch` + `~idx` for the start index, then iterate `ring.Count` steps modulo `ring.Count` using a `HashSet<string>` to keep hosts unique.",
      },
      lang: "csharp",
      sampleSolution: `using System.Collections.Generic;

static List<string> PickUniqueReplicas(
    List<(uint Hash, string Host)> ring, uint keyHash, int rf)
{
    var result = new List<string>(rf);
    if (ring.Count == 0 || rf <= 0) return result;

    int start = ring.BinarySearch((keyHash, string.Empty));
    if (start < 0) start = ~start;

    var seen = new HashSet<string>();
    for (int step = 0; step < ring.Count && result.Count < rf; step++) {
        string host = ring[(start + step) % ring.Count].Host;
        if (seen.Add(host)) {
            result.Add(host);
        }
    }
    return result;
}`,
    },

    nextBridge: {
      text: {
        bn: "এখন তোমার ডিস্ট্রিবিউটেড ক্লাস্টার স্কেল করতে ও ডেটা সমানভাবে ভাগ করতে পারে। কিন্তু কোনো বট, DDoS ফ্লাড বা অনিয়ন্ত্রিত AI ক্লায়েন্ট যদি সেকেন্ডে লাখো রিকোয়েস্ট পাঠিয়ে পুরো ক্লাস্টার ধসিয়ে দিতে চায়? **পরের চ্যাপ্টারে API Rate Limiter তৈরি করা শিখি!**",
        en: "Your distributed cluster can now scale cleanly without cache storms. Next, how do you protect those services from sudden abusive bursts, DoS floods, and runaway API bills? **Let's build a distributed API Rate Limiter!**",
      },
      nextSlug: "api-rate-limiter",
      nextTitle: { bn: "API Rate Limiter (Token Bucket)", en: "API Rate Limiter (Token Bucket)" },
    },

    extraTradeoffs: [
      {
        label: { bn: "Ordered Ring Structure", en: "Ordered Ring Structure" },
        c: { bn: "সর্টেড অ্যারে + ম্যানুয়াল বাইনারি সার্চ (`qsort`/`bsearch`)", en: "Sorted array + manual binary search" },
        rust: { bn: "`BTreeMap<u32, String>::range()` এক লাইনেই", en: "`BTreeMap<u32, String>::range()` out of the box" },
        csharp: { bn: "সর্টেড `List<(uint, string)>` + `BinarySearch`", en: "Sorted `List<(uint, string)>` + `BinarySearch`" },
      },
      {
        label: { bn: "Deterministic Cross-Node Hash", en: "Deterministic Cross-Node Hash" },
        c: { bn: "FNV-1a / xxHash সরাসরি C ইমপ্লিমেন্টেশন", en: "Direct FNV-1a / xxHash C implementation" },
        rust: { bn: "`xxhash-rust` / `murmur3` (ডিফল্ট `RandomState` নয়!)", en: "Use `xxhash-rust` / `murmur3` (never randomized `RandomState`!)" },
        csharp: { bn: "`System.IO.Hashing.XxHash32` (`GetHashCode()` নয়!)", en: "Use `System.IO.Hashing.XxHash32` (never per-process `GetHashCode()`!)" },
      },
      {
        label: { bn: "Lookup Allocation Cost", en: "Lookup Allocation Cost" },
        c: { bn: "জিরো-অ্যালোকেশন ইন-প্লেস সার্চ", en: "Zero-allocation in-place search" },
        rust: { bn: "জিরো-অ্যালোকেশন `&str` বোরো রিটার্ন", en: "Zero-allocation `&str` borrow lookup" },
        csharp: { bn: "ভ্যালু-টাপল অ্যারেতে `Span` স্ক্যান করলে জিরো GC", en: "Zero GC when searching `ReadOnlySpan` of value tuples" },
      },
    ],

    extraQuiz: [
      {
        id: "ch-q2",
        question: {
          bn: "সাধারণ `hash(key) % N` ক্যাশ ক্লাস্টারকে ৪টি নোড থেকে ৫টি নোডে বাড়ালে আনুমানিক কত শতাংশ কী-এর নোড বদলে যায়?",
          en: "When scaling a naive `hash(key) % N` cache from 4 servers to 5 servers, roughly what percentage of keys get remapped?",
        },
        options: [
          { bn: "প্রায় ~২০%", en: "Roughly ~20%" },
          { bn: "প্রায় ~৮০% (যা ভয়াবহ ক্যাশ মিস স্টর্ম ঘটায়!)", en: "Roughly ~80% (triggering a severe cache miss storm!)" },
          { bn: "০% (কোনো কী সরে না)", en: "0% (no keys move)" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`h % 4` ও `h % 5` মাত্র ২০% ক্ষেত্রে মেলে, ফলে প্রায় ~৮০% কী নতুন নোডে চলে গিয়ে ক্যাশ মিস স্টর্ম সৃষ্টি করে।",
          en: "`h % 4 == h % 5` holds only 20% of the time, remapping ~80% of all keys at once.",
        },
      },
      {
        id: "ch-q3",
        question: {
          bn: "`N`টি নোড ও `K`টি কী-সহ একটি Consistent Hash Ring-এ নতুন ১টি নোড যোগ করলে গড়ে কতগুলো কী সরে?",
          en: "On a Consistent Hash Ring with `N` nodes and `K` keys, adding 1 new server remaps approximately how many keys?",
        },
        options: [
          { bn: "প্রায় `K / (N + 1)` কী (শুধু নতুন নোডের আর্ক থেকে)", en: "Roughly `K / (N + 1)` keys (only the new node's clockwise share)" },
          { bn: "সব `K`টি কী", en: "All `K` keys" },
          { bn: "ঠিক `K / 2` কী", en: "Always `K / 2` keys" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "নতুন নোড শুধু তার ঠিক আগের আর্কগুলোর মালিকানা নেয়, তাই গড়ে মাত্র `1/(N+1)` অংশ কী মুভ হয়।",
          en: "Only keys falling into the new node's arcs migrate—an optimal `~K / (N + 1)` fraction.",
        },
      },
      {
        id: "ch-q4",
        question: {
          bn: "Virtual Nodes থাকা রিংয়ে `RF = 3` রেপ্লিকা বাছাই করার সময় কোন চেকটি না করলে ফল্ট-টলারেন্স নষ্ট হয়ে যাবে?",
          en: "When picking `RF = 3` replicas on a ring with virtual nodes, what critical check prevents losing fault tolerance?",
        },
        options: [
          { bn: "সবসময় একই ফিজিক্যাল হোস্টের ডুপ্লিকেট vnode বাদ দিয়ে ৩টি আলাদা ফিজিক্যাল মেশিন (বা AZ) বেছে নেওয়া", en: "Skipping duplicate vnodes of the same physical host so all 3 replicas land on distinct machines/AZs" },
          { bn: "সব রেপ্লিকাকে রিংয়ের `0` ইনডেক্সে রাখা", en: "Pinning all replicas to index `0`" },
          { bn: "প্রতিবার র‍্যান্ডম পোর্ট বদলানো", en: "Randomizing TCP ports on each lookup" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "ডুপ্লিকেট হোস্ট বাদ না দিলে একই ফিজিক্যাল সার্ভারে একাধিক রেপ্লিকা পড়ে, ফলে ওই এক সার্ভার ডাউনেই ডেটা নষ্ট হতে পারে।",
          en: "Deduplicating physical hosts (and racks/AZs) ensures no single hardware failure wipes multiple replicas.",
        },
      },
      {
        id: "ch-q5",
        question: {
          bn: "Google-এর Jump Consistent Hash-এর প্রধান সীমাবদ্ধতা কী (পূর্ণ Hash Ring বা Rendezvous Hashing-এর তুলনায়)?",
          en: "What is the main limitation of Jump Consistent Hash compared to a Hash Ring or Rendezvous Hashing?",
        },
        options: [
          { bn: "এটি প্রচুর RAM খরচ করে", en: "It consumes gigabytes of RAM" },
          { bn: "এটি কেবল ক্রমিক বাকেট নম্বর (`0 .. N-1`) সাপোর্ট করে—মাঝখানের কোনো নির্দিষ্ট নোড সহজে বাদ দেওয়া যায় না", en: "It requires contiguous integer bucket IDs (`0 .. N-1`), so removing an arbitrary middle node is awkward" },
          { bn: "এটি কেবল C# ভাষায় চলে", en: "It only runs in C#" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Jump Hash `0..N-1` বাকেট ইনডেক্স রিটার্ন করে; তাই ক্লাস্টারের মাঝখান থেকে Node #2 বাদ দিলে নাম্বারিং ভেঙে যায়, যেখানে Ring বা Rendezvous যেকোনো হোস্টনেম হ্যান্ডেল করে।",
          en: "Jump Hash outputs integer indices `0..N-1`; arbitrary middle-node removal breaks numbering unless paired with a virtual slot table.",
        },
      },
    ],
  },

  "api-rate-limiter": {
    primer: {
      title: {
        bn: "Rate Limiting-এর ৫টি অপরিহার্য কনসেপ্ট",
        en: "Five Core Concepts Behind Production Rate Limiters",
      },
      intro: {
        bn: "একটি ভালো Rate Limiter শুধু `if (count > 100)` নয়—সীমান্তের বার্স্ট বাগ, ডিস্ট্রিবিউটেড রেস কন্ডিশন এবং সঠিক HTTP হেডার বুঝতে এই ৫টি ধারণা পরিষ্কার থাকুক।",
        en: "Real-world rate limiting goes far past a naive counter—these five concepts protect APIs from boundary spikes, distributed races, and client retry storms.",
      },
      terms: [
        {
          term: "Fixed Window Counter",
          meaning: {
            bn: "সময়কে স্থির স্লটে (যেমন প্রতি মিনিট `00:00–00:59`) ভাগ করে কাউন্টার রাখা। সবচেয়ে সহজ, কিন্তু উইন্ডো সীমান্তে **২× বার্স্ট বাগ** ঘটে!",
            en: "Counts requests inside fixed time buckets (e.g., per minute). Simple and `O(1)` memory, but allows **2× traffic spikes** across window boundaries.",
          },
        },
        {
          term: "Token Bucket",
          meaning: {
            bn: "স্থির হারে টোকেন রিফিল হওয়া বালতি (ক্যাপাসিটি `C`, রিফিল `R/sec`)। স্বাভাবিক ছোট বার্স্ট অনুমোদন করে, কিন্তু দীর্ঘ ফ্লাড `R/sec`-এ বেঁধে রাখে।",
            en: "A bucket refilling at `R` tokens/sec up to capacity `C`. Permits legitimate short bursts up to `C` while capping sustained rate to `R`.",
          },
        },
        {
          term: "Leaky Bucket",
          meaning: {
            bn: "স্থির ছিদ্রওয়ালা বালতি (FIFO কিউ) যা যেকোনো বার্স্টকে মসৃণ করে একদম স্থির আউটফ্লো রেটে ডাউনস্ট্রিমে পাঠায়; বালতি ভরলে নতুন রিকোয়েস্ট ড্রপ হয়।",
            en: "A FIFO queue draining at a strictly constant outflow rate, smoothing bursts to protect fragile downstream databases; overflow drops requests.",
          },
        },
        {
          term: "Sliding Window Counter",
          meaning: {
            bn: "আগের উইন্ডোর ওভারল্যাপ অংশ ও বর্তমান উইন্ডোর কাউন্টের ওয়েটেড যোগফল—`O(1)` মেমোরিতেই Fixed Window-এর ২× সীমান্ত বাগ দূর করে।",
            en: "Combines the current window count with a weighted overlap of the previous window—fixing the 2× boundary burst in `O(1)` memory.",
          },
        },
        {
          term: "HTTP 429 & Retry-After",
          meaning: {
            bn: "লিমিট ছাড়ালে স্ট্যান্ডার্ড **`429 Too Many Requests`** স্ট্যাটাস এবং **`Retry-After`** হেডার পাঠাতে হয়, যাতে ক্লায়েন্ট অন্ধ রিট্রাই ফ্লাড না করে।",
            en: "Standard RFC 6585 status **`429 Too Many Requests`** paired with **`Retry-After`** so clients back off cleanly instead of hammering retries.",
          },
        },
      ],
    },

    naiveExample: {
      heading: {
        bn: "প্রথম চেষ্টা: Fixed Window Counter-এর ২× Boundary Burst বাগ!",
        en: "First Attempt: The Fixed Window 2× Boundary Burst Bug!",
      },
      intro: {
        bn: "তুমি লিমিট বসালে মিনিটে সর্বোচ্চ **১০০ রিকোয়েস্ট**। কিন্তু একজন চতুর অ্যাটাকার `t = 59.9s`-এ ১০০টি এবং `t = 60.1s`-এ আরও ১০০টি পাঠাল—দেখো ০.২ সেকেন্ডেই ২০০ রিকোয়েস্ট ঢুকে গেল!",
        en: "You cap traffic at **100 req/min** with a Fixed Window counter. A client sends 100 requests at `59.9s` and 100 more at `60.1s`—slipping **200 requests** through in 200 milliseconds!",
      },
      lang: "c",
      code: `#include <stdio.h>

typedef struct { long window_id; int count; int limit; } FixedWindow;

int allow_fixed(FixedWindow *fw, double now_sec) {
    long win = (long)(now_sec / 60.0);
    if (win != fw->window_id) {
        fw->window_id = win;
        fw->count = 0; // hard reset at exact minute boundary!
    }
    if (fw->count < fw->limit) { fw->count++; return 1; }
    return 0;
}

int main(void) {
    FixedWindow fw = { .window_id = -1, .count = 0, .limit = 100 };
    int passed = 0;
    for (int i = 0; i < 100; i++) passed += allow_fixed(&fw, 59.9);
    for (int i = 0; i < 100; i++) passed += allow_fixed(&fw, 60.1);
    printf("Allowed in 0.2s span: %d (limit was 100/min!)\\n", passed);
    return 0;
}`,
      output: `Allowed in 0.2s span: 200 (limit was 100/min!)`,
      whyItFailed: [
        {
          bn: "`59.9s` পড়েছে উইন্ডো `0`-এ (১০০টি পাস), আর `60.1s` পড়েছে উইন্ডো `1`-এ (কাউন্টার শূন্য হয়ে আরও ১০০টি পাস)!",
          en: "`59.9s` lands in window `0` (100 allowed) and `60.1s` resets the counter in window `1` (another 100 allowed)!",
        },
        {
          bn: "যেকোনো রোলিং ৬০-সেকেন্ডের মধ্যে তুমি ১০০-র জায়গায় **২০০ (২×)** রিকোয়েস্ট ঢুকতে দিয়েছ—যা ডাউনস্ট্রিম DB বা LLM কোটা ভেঙে দেয়।",
          en: "Across the rolling 60-second span `[59.9s, 60.1s]`, **2× the allowed rate** slipped through, overwhelming downstream databases or LLM budgets.",
        },
        {
          bn: "সমাধান: ক্যাপড **Token Bucket** অথবা **Sliding Window Counter** ব্যবহার করা, যাতে কোনো সীমান্তেই হার্ড রিসেট না হয়।",
          en: "Fix this with a capped **Token Bucket** or **Sliding Window Counter**, eliminating hard boundary resets.",
        },
      ],
    },

    microSteps: [
      {
        stepTitle: {
          bn: "ধাপ ১: Monotonic ক্লকে Lazy-Refill Token Bucket",
          en: "Step 1: Lazy-Refill Token Bucket Using a Monotonic Clock",
        },
        explain: {
          bn: "ব্যাকগ্রাউন্ড টাইমার ছাড়াই প্রতিটি রিকোয়েস্টে `elapsed = now - last` দিয়ে টোকেন যোগ করো এবং `cap`-এ ক্ল্যাম্প করো—এবং অবশ্যই `CLOCK_MONOTONIC` ব্যবহার করো।",
          en: "Compute newly refilled tokens lazily on each request (`min(cap, tokens + elapsed * rate)`) using a monotonic clock so NTP jumps never break refills.",
        },
        lang: "c",
        code: `#include <stdio.h>

typedef struct { double tokens, cap, rate, last_mono; } TokenBucket;

int allow_token(TokenBucket *b, double now_mono, double cost) {
    double dt = now_mono - b->last_mono;
    if (dt > 0.0) {
        b->tokens += dt * b->rate;
        if (b->tokens > b->cap) b->tokens = b->cap;
        b->last_mono = now_mono;
    }
    if (b->tokens >= cost) {
        b->tokens -= cost;
        return 1; // 200 OK
    }
    return 0;     // 429 Too Many Requests
}`,
        output: `Burst of 5 -> 5 allowed, 6th blocked (429); after +1.0s refill -> 1 allowed`,
        breakdown: [
          {
            bn: "Lazy refill-এ প্রতি ইউজারের জন্য আলাদা টাইমার থ্রেড লাগে না—১ কোটি ইউজার থাকলেও জিরো ব্যাকগ্রাউন্ড CPU!",
            en: "Lazy refill needs zero background timers, scaling effortlessly to millions of distinct tenant buckets.",
          },
          {
            bn: "`cost` প্যারামিটার থাকায় ভারী AI/GraphQL কোয়েরি ১-এর বদলে ১০ টোকেন কাটতে পারে।",
            en: "Accepting a variable `cost` lets expensive GraphQL or LLM endpoints consume weighted tokens.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ২: Sliding Window Counter (`O(1)` মেমোরিতে সীমান্ত বাগ সমাধান)",
          en: "Step 2: Sliding Window Counter (Fixes 2× Boundary Burst in `O(1)`)",
        },
        explain: {
          bn: "বর্তমান মিনিটে যত শতাংশ সময় গেছে তা বাদে বাকি অংশ আগের মিনিটের কাউন্টের সাথে গুণ করে যোগ করো—এতে `59.9s + 60.1s`-এ ২× স্পাইক আটকে যায়!",
          en: "Estimate the rolling count as `prev_count * (1 - elapsed_ratio) + cur_count`, blocking the `59.9s + 60.1s` double-burst in constant memory.",
        },
        lang: "rust",
        code: `fn sliding_window_estimate(prev_count: f64, cur_count: f64, elapsed_ratio: f64) -> f64 {
    prev_count * (1.0 - elapsed_ratio) + cur_count
}

fn main() {
    // 100 reqs in previous minute; now 0.1s into new minute (ratio = 0.1 / 60.0)
    let est = sliding_window_estimate(100.0, 0.0, 0.1 / 60.0);
    println!("Rolling estimate at 60.1s = {:.2} (limit 100 -> blocked!)", est + 1.0);
}`,
        output: `Rolling estimate at 60.1s = 100.83 (limit 100 -> blocked!)`,
        breakdown: [
          {
            bn: "Sliding Window Log প্রতিটি টাইমস্ট্যাম্প সেভ করে (`O(N)` RAM), কিন্তু Sliding Window Counter মাত্র ২টি সংখ্যা রেখে ৯৯%+ নির্ভুলতা দেয়।",
            en: "Unlike Sliding Window Log (`O(N)` timestamps per user), Sliding Window Counter uses just two integers with near-exact accuracy.",
          },
          {
            bn: "Cloudflare ও অনেক API গেটওয়ে উচ্চ স্কেলে এই `O(1)` ফর্মুলাই ব্যবহার করে।",
            en: "Edge gateways like Cloudflare rely on this exact `O(1)` weighted-overlap approximation at global scale.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ৩: মাল্টি-রেপ্লিকা API-তে Atomic Redis Lua স্ক্রিপ্ট",
          en: "Step 3: Distributed Atomic Rate Limiting via Redis Lua Script",
        },
        explain: {
          bn: "তোমার API-র ১০টি পড থাকলে লোকাল মেমোরির বালতি কাজ করবে না, আর Redis-এ আলাদা `GET` তারপর `SET` করলে রেস কন্ডিশন হবে! পুরো রিফিল+ডিডাক্ট লজিক একটি **Redis Lua স্ক্রিপ্টে** চালিয়ে অ্যাটমিক করো।",
          en: "Across 10 API replicas, local RAM buckets drift and separate Redis `GET` + `SET` calls race. Execute refill-and-deduct inside a single atomic **Redis Lua script**.",
        },
        lang: "csharp",
        code: `// Atomic Token Bucket in Redis Lua (executed single-threaded inside Redis!)
const string TokenBucketLua = @"
local data   = redis.call('HMGET', KEYS[1], 'tokens', 'ts')
local tokens = tonumber(data[1]) or tonumber(ARGV[1])
local last   = tonumber(data[2]) or tonumber(ARGV[3])
local cap, rate, now = tonumber(ARGV[1]), tonumber(ARGV[2]), tonumber(ARGV[3])

tokens = math.min(cap, tokens + math.max(0, now - last) * rate)
local allowed = 0
if tokens >= 1 then
    tokens = tokens - 1
    allowed = 1
end
redis.call('HMSET', KEYS[1], 'tokens', tokens, 'ts', now)
redis.call('EXPIRE', KEYS[1], math.ceil(cap / rate) * 2)
return { allowed, math.floor(tokens) }";`,
        output: `Redis EVALSHA returns [1, 4] (allowed, 4 tokens remaining) — zero race across 50 API pods!`,
        breakdown: [
          {
            bn: "Redis একটি Lua স্ক্রিপ্ট শুরু থেকে শেষ পর্যন্ত একটানা চালায়—মাঝখানে অন্য কোনো API পডের কমান্ড ঢুকতে পারে না।",
            en: "Redis executes Lua scripts atomically on its event loop—no interleaving commands from other API pods can race.",
          },
          {
            bn: "`EXPIRE` বসালে নিষ্ক্রিয় ইউজারদের কী স্বয়ংক্রিয়ভাবে মুছে গিয়ে Redis RAM নিরাপদ থাকে।",
            en: "Setting `EXPIRE` automatically evicts idle buckets so Redis memory never leaks unboundedly.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ৪: স্ট্যান্ডার্ড HTTP `429 Too Many Requests` + `Retry-After` হেডার",
          en: "Step 4: Return HTTP `429 Too Many Requests` + `Retry-After` Headers",
        },
        explain: {
          bn: "রিকোয়েস্ট ব্লক করলে কেবল `429` নয়, সাথে `Retry-After` সেকেন্ড ও রিমেইনিং কোটা জানিয়ে দাও—যাতে SDK ও ক্লায়েন্টগুলো সুন্দরভাবে ব্যাকঅফ করতে পারে।",
          en: "Always include `Retry-After` (in seconds) with `429` responses so well-behaved SDKs back off instead of immediately retrying in a tight loop.",
        },
        lang: "csharp",
        code: `using System.Threading.RateLimiting;
using Microsoft.AspNetCore.RateLimiting;

builder.Services.AddRateLimiter(opts => {
    opts.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
    opts.OnRejected = async (ctx, ct) => {
        if (ctx.Lease.TryGetMetadata(MetadataName.RetryAfter, out var retry)) {
            ctx.HttpContext.Response.Headers.RetryAfter =
                Math.Ceiling(retry.TotalSeconds).ToString();
        }
        await ctx.HttpContext.Response.WriteAsync("Rate limit exceeded", ct);
    };
    opts.AddTokenBucketLimiter("api", cfg => {
        cfg.TokenLimit = 10;
        cfg.TokensPerPeriod = 2;
        cfg.ReplenishmentPeriod = TimeSpan.FromSeconds(1);
    });
});`,
        output: `HTTP/1.1 429 Too Many Requests
Retry-After: 1
Rate limit exceeded`,
        breakdown: [
          {
            bn: "ASP.NET Core-এর বিল্ট-ইন `AddRateLimiter` লো-অ্যালোকেশন এবং `RetryAfter` মেটাডেটা নিজে থেকেই হিসাব করে দেয়।",
            en: "ASP.NET Core's built-in rate limiter computes exact `RetryAfter` metadata with minimal GC overhead.",
          },
          {
            bn: "মাল্টি-ইনস্ট্যান্স ক্লাস্টারে একই মিডলওয়্যার পাইপলাইনে Redis Lua স্টোর প্লাগ-ইন করা যায়।",
            en: "For multi-pod deployments, pair this middleware pattern with a distributed Redis-backed partition store.",
          },
        ],
      },
    ],

    symbolWarning: {
      title: {
        bn: "সতর্কতা: Rate Limiting-এর ৪টি গুরুত্বপূর্ণ সংকেত ও ফাঁদ",
        en: "Watch Out: Four Key Rate-Limiting Pitfalls & Headers",
      },
      items: [
        {
          symbol: "2x Boundary Burst",
          context: { bn: "Fixed Window-এর দুর্বলতা", en: "Fixed Window edge vulnerability" },
          meaning: {
            bn: "উইন্ডোর শেষ ০.১ সেকেন্ড ও পরের প্রথম ০.১ সেকেন্ডে পরপর দুবার লিমিট খরচ করে দ্বিগুণ ট্র্যাফিক ঢোকানো সম্ভব।",
            en: "Sending full quota right before and right after a window rollover lets 2× allowed traffic hit your backend.",
          },
        },
        {
          symbol: "EVALSHA (Redis Lua)",
          context: { bn: "ক্যাশড অ্যাটমিক স্ক্রিপ্ট কল", en: "Cached atomic Lua execution" },
          meaning: {
            bn: "প্রতি রিকোয়েস্টে পুরো Lua টেক্সট না পাঠিয়ে তার SHA1 হ্যাশ (`EVALSHA`) চালালে নেটওয়ার্ক ব্যান্ডউইথ অনেক বাঁচে।",
            en: "Invoke preloaded scripts by SHA1 (`EVALSHA`) rather than re-sending the Lua source on every request.",
          },
        },
        {
          symbol: "429 Too Many Requests",
          context: { bn: "স্ট্যান্ডার্ড থ্রটলিং কোড", en: "RFC 6585 throttling status" },
          meaning: {
            bn: "কখনোই `500` বা `403` দেবে না—`429` ক্লায়েন্ট, CDN ও মনিটরিংকে জানায় এটি সার্ভার ক্র্যাশ নয় বরং কোটা সীমা।",
            en: "Never return `500` or `403` for throttling—`429` distinguishes quota limits from outages and auth failures.",
          },
        },
        {
          symbol: "Retry-After",
          context: { bn: "ব্যাকঅফ নির্দেশক হেডার", en: "Client backoff directive" },
          meaning: {
            bn: "ক্লায়েন্টকে ঠিক কত সেকেন্ড পর আবার চেষ্টা করতে হবে তা জানায়—এর সাথে ক্লায়েন্টে jitter যোগ করলে retry storm থামে।",
            en: "Tells clients how many seconds to wait before retrying; paired with client jitter, it prevents synchronized retry storms.",
          },
        },
      ],
    },

    expressionInspector: [
      {
        expr: "prev * (1 - ratio) + cur",
        type: "double",
        value: "Sliding window count",
        explanation: {
          bn: "আগের উইন্ডোর অবশিষ্ট অংশের ওজন ও বর্তমান উইন্ডোর কাউন্ট মিলিয়ে `O(1)` মেমোরিতে রোলিং রেট অনুমান করে।",
          en: "Approximates a rolling window count in `O(1)` space by weighting the overlapping fraction of the prior window.",
        },
      },
      {
        expr: "min(cap, tokens + dt * rate)",
        type: "double",
        value: "Clamped refilled tokens",
        explanation: {
          bn: "অলস সময়ে জমা হওয়া টোকেন যেন কখনোই সর্বোচ্চ বার্স্ট ক্যাপাসিটি (`cap`) না ছাড়ায় তা নিশ্চিত করে।",
          en: "Prevents idle buckets from accumulating unbounded tokens beyond the configured burst capacity `cap`.",
        },
      },
      {
        expr: "redis.call('HMSET', KEYS[1], ...)",
        type: "Lua atomic command",
        value: "Race-free state update",
        explanation: {
          bn: "Redis ইভেন্ট লুপে অবিচ্ছেদ্যভাবে চলে, ফলে ৫০টি সমসাময়িক API পড একই ইউজারের বালতি নষ্ট করতে পারে না।",
          en: "Executes indivisibly inside Redis so 50 concurrent API replicas cannot double-spend the same token.",
        },
      },
      {
        expr: "Retry-After: 4",
        type: "HTTP Response Header",
        value: "Wait 4 seconds",
        explanation: {
          bn: "ক্লায়েন্টকে সুনির্দিষ্ট অপেক্ষার সময় জানায়, যাতে ১ms পরপর রিট্রাই করে সার্ভার আরও ডাউন না করে।",
          en: "Instructs throttled clients to pause 4 seconds rather than spinning in an aggressive retry loop.",
        },
      },
    ],

    walkthroughTitle: {
      bn: "সম্পূর্ণ তুলনা: Token Bucket, Sliding Window ও Redis Lua (C, Rust, C#)",
      en: "Complete Walkthrough: Token Bucket, Sliding Windows & Redis Lua (C, Rust, C#)",
    },

    traps: [
      {
        title: {
          bn: "Trap 1 (C): `CLOCK_MONOTONIC`-এর বদলে ওয়াল-ক্লক `time()` ব্যবহার → NTP জাম্পে বাগ",
          en: "Trap 1 (C): Using Wall-Clock `time()` Instead of `CLOCK_MONOTONIC` → NTP Refill Bugs",
        },
        severity: "perf",
        lang: "c",
        incorrectCode: `// BUG: NTP clock sync can jump wall-clock time backward or forward!
double now = (double)time(NULL);
bucket->tokens += (now - bucket->last) * bucket->rate;`,
        errorOutput: `NTP stepped clock back 5s -> negative dt drained tokens and falsely returned 429 to valid users`,
        correctCode: `struct timespec ts;
clock_gettime(CLOCK_MONOTONIC, &ts);
double now = ts.tv_sec + ts.tv_nsec * 1e-9;
double dt = now - bucket->last;
if (dt > 0.0) bucket->tokens = fmin(bucket->cap, bucket->tokens + dt * bucket->rate);`,
        explanation: {
          bn: "ওয়াল-ক্লক (`time()`/`DateTime.UtcNow`) NTP সিঙ্কে পিছিয়ে বা এগিয়ে লাফ দিতে পারে। মেয়াদ মাপতে সবসময় মনোটনিক ক্লক (`CLOCK_MONOTONIC` / `Instant::now()` / `Environment.TickCount64`) ব্যবহার করো।",
          en: "Wall clocks jump during NTP adjustments. Always measure elapsed intervals with a monotonic clock (`CLOCK_MONOTONIC`, Rust `Instant`, or C# `Environment.TickCount64`).",
        },
      },
      {
        title: {
          bn: "Trap 2 (Rust): Redis-এ আলাদা `GET` ও `INCR` করা → ডিস্ট্রিবিউটেড TOCTOU রেস!",
          en: "Trap 2 (Rust): Separate Redis `GET` Then `INCR` → Multi-Replica Race Bypass",
        },
        severity: "security",
        lang: "rust",
        incorrectCode: `// RACE CONDITION: 20 concurrent pods all read count=9 before any increments!
let count: i64 = conn.get(&key).await.unwrap_or(0);
if count >= limit { return Ok(false); }
let _: () = conn.incr(&key, 1).await?; // all 20 pass a limit of 10!`,
        errorOutput: `Security bypass: 20 parallel requests passed a strict 10-req/min credential endpoint!`,
        correctCode: `// Execute check + refill + deduct atomically inside ONE Redis Lua script
let script = redis::Script::new(TOKEN_BUCKET_LUA);
let (allowed, _rem): (i32, i64) = script
    .key(&key).arg(cap).arg(rate).arg(now_secs)
    .invoke_async(&mut conn).await?;`,
        explanation: {
          bn: "পাসওয়ার্ড লগইন বা OTP এন্ডপয়েন্টে TOCTOU রেস থাকলে অ্যাটাকার সমান্তরাল রিকোয়েস্ট পাঠিয়ে ব্রুট-ফোর্স লিমিট ভেঙে ফেলতে পারে। Redis Lua বা `INCR` রিটার্ন-ভ্যালু অ্যাটমিক চেক বাধ্যতামূলক।",
          en: "Attackers exploit non-atomic `GET` then `INCR` checks by firing parallel bursts against login/OTP endpoints. Always enforce the check atomically inside Redis Lua.",
        },
      },
      {
        title: {
          bn: "Trap 3 (C#): আনভেরিফায়েড `X-Forwarded-For` হেডার দিয়ে IP লিমিট → ১ লাইনে বাইপাস!",
          en: "Trap 3 (C#): Trusting Raw `X-Forwarded-For` Header → Trivial Rate-Limit Bypass",
        },
        severity: "security",
        lang: "csharp",
        incorrectCode: `// SECURITY BUG: attacker sends a random X-Forwarded-For header every request!
string clientIp = ctx.Request.Headers["X-Forwarded-For"].FirstOrDefault() ?? "unknown";
return RateLimitPartition.GetTokenBucketLimiter(clientIp, ...);`,
        errorOutput: `Bot bypassed 10 req/min cap by sending X-Forwarded-For: 1.2.3.{random} on every call`,
        correctCode: `// Configure UseForwardedHeaders() with KnownProxies, then read verified RemoteIpAddress
// Better yet: key authenticated endpoints by server-verified UserId / TenantId!
string key = ctx.User.FindFirst("sub")?.Value
          ?? ctx.Connection.RemoteIpAddress?.ToString()
          ?? "anon";`,
        explanation: {
          bn: "ক্লায়েন্ট যেকোনো ভুয়া `X-Forwarded-For` হেডার পাঠাতে পারে। কেবল ট্রাস্টেড রিভার্স প্রক্সির মাধ্যমে প্রসেস করা `RemoteIpAddress` অথবা সার্ভার-ভেরিফায়েড `UserId/API-Key` দিয়ে লিমিট করো।",
          en: "Clients can spoof arbitrary `X-Forwarded-For` values. Rely only on verified `ForwardedHeadersMiddleware` (`KnownProxies`) or authenticated user/tenant IDs.",
        },
      },
    ],

    advancedDive: {
      heading: {
        bn: "অ্যালগরিদম তুলনা, Fail-Open বনাম Fail-Closed এবং LLM কস্ট-বেসড কোটা",
        en: "Algorithm Trade-Offs, Fail-Open vs Fail-Closed & Weighted Cost Quotas",
      },
      intro: {
        bn: "প্রোডাকশন API গেটওয়ে ডিজাইনে সঠিক অ্যালগরিদম, Redis ডাউন হলে কী হবে, এবং AI টোকেন কস্ট সামলানো—এই তিনটি সিদ্ধান্ত সবচেয়ে বেশি গুরুত্ব পায়।",
        en: "Senior gateway engineers balance four core algorithms, plan for Redis failures, and apply multi-dimensional quotas to protect costly backends.",
      },
      blocks: [
        {
          title: {
            bn: "১. ৫টি Rate Limiting অ্যালগরিদমের সংক্ষিপ্ত তুলনা",
            en: "1. Comparing All Five Rate-Limiting Algorithms",
          },
          body: {
            bn: "**Fixed Window**: `O(1)` RAM, সহজ, কিন্তু ২× সীমান্ত বার্স্ট। **Token Bucket**: `O(1)` RAM, নিয়ন্ত্রিত বার্স্ট অনুমোদন করে (AWS/Stripe-এর প্রিয়)। **Leaky Bucket**: `O(1)` RAM/কিউ, স্থির মসৃণ আউটপুট রেট (টেলিকম ও দুর্বল DB প্রোটেকশনে সেরা)। **Sliding Window Log**: ১০০% নিখুঁত, কিন্তু প্রতিটি রিকোয়েস্টের টাইমস্ট্যাম্প রাখায় `O(N)` RAM লাগে। **Sliding Window Counter**: `O(1)` RAM-এ ৯৯%+ নিখুঁত, সীমান্ত স্পাইক দূর করে।",
            en: "**Fixed Window**: `O(1)` RAM, suffers 2× edge bursts. **Token Bucket**: `O(1)` RAM, permits bounded bursts (favored by AWS/Stripe). **Leaky Bucket**: enforces a smooth constant outflow rate. **Sliding Window Log**: exact rolling precision at `O(N)` RAM per user. **Sliding Window Counter**: `O(1)` RAM with near-exact rolling accuracy.",
          },
        },
        {
          title: {
            bn: "২. Redis ডাউন হলে কী হবে? Fail-Open বনাম Fail-Closed",
            en: "2. When Redis Is Unreachable: Fail-Open vs Fail-Closed",
          },
          body: {
            bn: "সেন্ট্রাল Redis ক্লাস্টার ৩০ সেকেন্ডের জন্য অকেজো হলে সিদ্ধান্ত নিতে হয়: সাধারণ পাবলিক API-তে **Fail-Open** (লোকাল ইন-মেমোরি ব্যাকআপ লিমিট চালু করে রিকোয়েস্ট চলতে দেওয়া, যাতে পুরো সাইট ডাউন না হয়), নাকি লগইন/পেমেন্ট/ব্যয়বহুল LLM এন্ডপয়েন্টে **Fail-Closed** (`503`/`429` দিয়ে নিরাপত্তা ও বিল বাঁচানো)।",
            en: "When your central Redis tier blips, choose deliberately: **Fail-Open** with a fallback local in-memory limiter keeps general traffic alive, while high-risk login, payment, or expensive LLM routes often **Fail-Closed** to prevent abuse and runaway bills.",
          },
        },
        {
          title: {
            bn: "৩. শুধু RPS নয়: Multi-Dimensional ও LLM Token-Cost লিমিটিং",
            en: "3. Beyond RPS: Multi-Dimensional & LLM Token-Cost Buckets",
          },
          body: {
            bn: "একটি AI চ্যাট এন্ডপয়েন্টে ১টি রিকোয়েস্ট ৫০ টোকেন বা ৫০,০০০ টোকেন খরচ করতে পারে! তাই আধুনিক গেটওয়ে দুটি বালতি একসাথে চালায়: (১) **RPM** (Requests Per Minute) এবং (২) **TPM** (Tokens Per Minute) — যেখানে প্রম্পট + আউটপুট টোকেন অনুযায়ী ওয়েটেড কস্ট কাটা হয়।",
            en: "In LLM gateways, one request might cost 50 tokens while another burns 50,000. Combine **RPM** (requests/min) with weighted **TPM** (tokens/min) buckets, deducting estimated prompt tokens up front and reconciling actual usage post-response.",
          },
          lang: "rust",
          code: `struct WeightedBucket { tokens: f64, cap: f64, rate: f64, last: f64 }

impl WeightedBucket {
    fn try_consume(&mut self, cost: f64, now: f64) -> Result<f64, f64> {
        let dt = (now - self.last).max(0.0);
        self.tokens = (self.tokens + dt * self.rate).min(self.cap);
        self.last = now;
        if self.tokens >= cost {
            self.tokens -= cost;
            Ok(self.tokens)
        } else {
            Err((cost - self.tokens) / self.rate) // exact Retry-After seconds!
        }
    }
}`,
        },
      ],
      checklist: [
        {
          bn: "একাধিক API রেপ্লিকায় রেস কন্ডিশন ঠেকাতে সবসময় অ্যাটমিক **Redis Lua (`EVALSHA`)** ব্যবহার করো।",
          en: "Use atomic **Redis Lua (`EVALSHA`)** across multi-replica services to prevent TOCTOU race bypasses.",
        },
        {
          bn: "লিমিট ছাড়ালে **`429 Too Many Requests`** ও নির্ভুল **`Retry-After`** হেডার ফেরত দাও।",
          en: "Return **`429 Too Many Requests`** with an accurate **`Retry-After`** header on every throttled call.",
        },
        {
          bn: "রিফিল সময়ের হিসাবে ওয়াল-ক্লকের বদলে সবসময় মনোটনিক ক্লক ব্যবহার করো।",
          en: "Always compute token refill intervals using a monotonic clock to stay immune to NTP jumps.",
        },
        {
          bn: "কেবল IP নয়—ইউজার/টেন্যান্ট আইডি, এন্ডপয়েন্ট কস্ট এবং Redis ফেলিওরের জন্য লোকাল ফলব্যাক লিমিট ডিজাইন করো।",
          en: "Key quotas by verified user/tenant identity + request cost, and define explicit fail-open vs fail-closed fallback behavior.",
        },
      ],
    },

    practicePrompt: {
      title: {
        bn: "মিনি চ্যালেঞ্জ: Rust-এ `Retry-After` ক্যালকুলেটরসহ Weighted Token Bucket",
        en: "Mini Challenge: Weighted Token Bucket Returning Exact `Retry-After` in Rust",
      },
      prompt: {
        bn: "`WeightedBucket::try_consume(&mut self, cost: f64, now_secs: f64) -> Result<f64, f64>` লেখো। যদি `cost > self.cap` হয় তবে কখনোই পাস না করে `Err(f64::INFINITY)` দাও; টোকেন থাকলে `Ok(remaining)` এবং না থাকলে `Err(retry_after_secs)` রিটার্ন করো।",
        en: "Implement `WeightedBucket::try_consume(&mut self, cost: f64, now_secs: f64) -> Result<f64, f64>` returning `Err(f64::INFINITY)` if `cost > cap`, `Ok(remaining)` on success, or `Err(retry_after_secs)` when throttled.",
      },
      hint: {
        bn: "প্রথমে `if cost > self.cap { return Err(f64::INFINITY); }` চেক করো; তারপর রিফিল করে টোকেন ঘাটতি `(cost - self.tokens) / self.rate` দিয়ে `Retry-After` বের করো।",
        en: "Reject `cost > self.cap` up front, refill clamped to `cap` with `dt.max(0.0)`, and compute `(cost - self.tokens) / self.rate` on deficit.",
      },
      lang: "rust",
      sampleSolution: `struct WeightedBucket {
    tokens: f64,
    cap: f64,
    rate: f64,
    last_secs: f64,
}

impl WeightedBucket {
    fn try_consume(&mut self, cost: f64, now_secs: f64) -> Result<f64, f64> {
        if cost > self.cap {
            return Err(f64::INFINITY);
        }
        let dt = (now_secs - self.last_secs).max(0.0);
        self.tokens = (self.tokens + dt * self.rate).min(self.cap);
        self.last_secs = now_secs;
        if self.tokens >= cost {
            self.tokens -= cost;
            Ok(self.tokens)
        } else {
            Err((cost - self.tokens) / self.rate)
        }
    }
}`,
    },

    nextBridge: {
      text: {
        bn: "Rate Limiter দিয়ে তুমি অ্যাবিউসিভ ট্র্যাফিক ও ভলিউম্যাট্রিক ফ্লাড আটকালে। কিন্তু একজন বৈধ-দেখতে অ্যাটাকার যদি লিমিটের ভেতরে থেকেই একটি কম্প্রোমাইজড কন্টেইনার দিয়ে ভেতরের ডেটাবেসে ঢোকার চেষ্টা করে? **পরের চ্যাপ্টারে Zero Trust, IAM ও Micro-Segmentation শিখি!**",
        en: "Rate limiting stops floods and runaway costs—but what stops an attacker staying *under* the rate limit from pivoting laterally inside your network? **Next up: Zero Trust, IAM & Micro-Segmentation!**",
      },
      nextSlug: "zero-trust-iam-firewall",
      nextTitle: { bn: "Zero Trust, IAM ও Micro-Segmentation", en: "Zero Trust, IAM & Micro-Segmentation" },
    },

    extraTradeoffs: [
      {
        label: { bn: "Built-in Framework Support", en: "Built-in Framework Support" },
        c: { bn: "ম্যানুয়াল অথবা Nginx/Envoy গেটওয়ে মডিউল", en: "Custom C module or Nginx/Envoy gateway" },
        rust: { bn: "`governor` / `tower_governor` ক্রেট (GCRA / Token Bucket)", en: "`governor` / `tower_governor` crates (GCRA / Token Bucket)" },
        csharp: { bn: ".NET 7+ বিল্ট-ইন `System.Threading.RateLimiting` মিডলওয়্যার", en: "Built-in .NET 7+ `System.Threading.RateLimiting` middleware" },
      },
      {
        label: { bn: "Monotonic Clock Primitive", en: "Monotonic Clock Primitive" },
        c: { bn: "`clock_gettime(CLOCK_MONOTONIC, &ts)`", en: "`clock_gettime(CLOCK_MONOTONIC, &ts)`" },
        rust: { bn: "`std::time::Instant::now()` (ডিফল্ট মনোটনিক)", en: "`std::time::Instant::now()` (monotonic by design)" },
        csharp: { bn: "`Environment.TickCount64` / `Stopwatch.GetTimestamp()`", en: "`Environment.TickCount64` / `Stopwatch.GetTimestamp()`" },
      },
      {
        label: { bn: "Multi-Instance Redis Sync", en: "Multi-Instance Redis Sync" },
        c: { bn: "`hiredis` দিয়ে `EVALSHA` Lua স্ক্রিপ্ট", en: "`hiredis` executing `EVALSHA` Lua scripts" },
        rust: { bn: "`redis-rs` `Script::invoke_async` (Tokio)", en: "`redis-rs` `Script::invoke_async` on Tokio" },
        csharp: { bn: "`StackExchange.Redis` `ScriptEvaluateAsync`", en: "`StackExchange.Redis` `ScriptEvaluateAsync`" },
      },
    ],

    extraQuiz: [
      {
        id: "rl-q2",
        question: {
          bn: "মিনিটে ১০০ রিকোয়েস্ট লিমিটযুক্ত একটি Fixed Window Counter Rate Limiter-এর প্রধান দুর্বলতা কী?",
          en: "What is the primary flaw of a Fixed Window Counter rate limiter set to 100 requests per minute?",
        },
        options: [
          { bn: "এটি প্রতিটি রিকোয়েস্টের জন্য ১ MB RAM নেয়", en: "It uses 1 MB of RAM per request" },
          { bn: "ক্লায়েন্ট `00:59`-এ ১০০টি ও `01:01`-এ আরও ১০০টি পাঠিয়ে ২ সেকেন্ডেই ২× (২০০) বার্স্ট ঢোকাতে পারে", en: "A client can send 100 requests at `00:59` and 100 at `01:01`, pushing a 2× burst (200) in 2 seconds" },
          { bn: "এটি HTTPS ট্র্যাফিকে কাজ করে না", en: "It does not work over HTTPS" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "উইন্ডোর সীমান্তে কাউন্টার শূন্য হয়ে যাওয়ায় দুই উইন্ডোর প্রান্ত মিলিয়ে দ্বিগুণ ট্র্যাফিক ঢুকে পড়ে।",
          en: "Hard counter resets at window boundaries allow twice the intended rate across adjacent window edges.",
        },
      },
      {
        id: "rl-q3",
        question: {
          bn: "মাল্টি-রেপ্লিকা ডিস্ট্রিবিউটেড Rate Limiter-এ আলাদা Redis `GET` ও `SET` না করে কেন Redis Lua স্ক্রিপ্ট ব্যবহার করা হয়?",
          en: "Why do distributed rate limiters run check-and-deduct inside a Redis Lua script instead of separate `GET` and `SET` commands?",
        },
        options: [
          { bn: "Redis Lua স্ক্রিপ্ট অ্যাটমিকভাবে চলে, ফলে সমান্তরাল API পডগুলোর রেস কন্ডিশন (TOCTOU) দূর হয়", en: "Redis runs Lua scripts atomically, preventing race conditions across concurrent API replicas" },
          { bn: "Lua স্ক্রিপ্ট TCP কানেকশন ছাড়াই চলে", en: "Lua scripts bypass TCP connections" },
          { bn: "Redis-এ `GET` কমান্ড ডিপ্রিকেটেড", en: "The Redis `GET` command is deprecated" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "আলাদা `GET` ও `SET`-এর মাঝে অন্য পডের রিকোয়েস্ট ঢুকে একই টোকেন বহুবার খরচ করে ফেলতে পারে; Lua স্ক্রিপ্ট এটি পুরোপুরি অ্যাটমিক করে।",
          en: "Separate commands allow concurrent pods to read stale token counts and overspend the quota; Lua makes the read-modify-write indivisible.",
        },
      },
      {
        id: "rl-q4",
        question: {
          bn: "Token Bucket-এ রিফিলের সময় মাপতে ওয়াল-ক্লকের বদলে কেন মনোটনিক ক্লক (`CLOCK_MONOTONIC` / `Instant` / `TickCount64`) ব্যবহার করতে হয়?",
          en: "Why should a Token Bucket compute elapsed refill time with a monotonic clock rather than wall-clock time?",
        },
        options: [
          { bn: "ওয়াল-ক্লক কেবল লিপ ইয়ারে কাজ করে", en: "Wall clocks fail on leap years" },
          { bn: "NTP সিঙ্কে ওয়াল-ক্লক পিছিয়ে বা এগিয়ে জাম্প করতে পারে, যা নেগেটিভ `dt` বা ভুয়া টোকেন স্পাইক ঘটায়", en: "NTP adjustments can step wall-clock time backward or forward, breaking refill math" },
          { bn: "মনোটনিক ক্লক নেটওয়ার্ক ব্যান্ডউইথ বাড়ায়", en: "Monotonic clocks increase network bandwidth" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "মনোটনিক ক্লক কখনোই পিছনে যায় না—তাই `elapsed` সবসময় নির্ভরযোগ্য ও অ-ঋণাত্মক থাকে।",
          en: "Monotonic clocks never step backward, guaranteeing accurate non-negative elapsed intervals.",
        },
      },
      {
        id: "rl-q5",
        question: {
          bn: "Token Bucket এবং Leaky Bucket অ্যালগরিদমের মধ্যে মূল আচরণগত পার্থক্য কী?",
          en: "What is the key behavioral difference between Token Bucket and Leaky Bucket?",
        },
        options: [
          { bn: "Token Bucket বালতির ক্যাপাসিটি পর্যন্ত ছোট বার্স্ট অনুমোদন করে; Leaky Bucket সব ট্র্যাফিককে একদম স্থির রেটে মসৃণ করে পাঠায়", en: "Token Bucket allows short bursts up to capacity; Leaky Bucket smooths outflow to a strictly constant rate" },
          { bn: "Leaky Bucket শুধু UDP-তে কাজ করে", en: "Leaky Bucket only works for UDP" },
          { bn: "Token Bucket কখনো ৪২৯ রিটার্ন করে না", en: "Token Bucket never returns HTTP 429" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "Token Bucket ইউজারের স্বাভাবিক স্পাইকি ট্র্যাফিক সুন্দরভাবে সামলায়, আর Leaky Bucket ডাউনস্ট্রিমকে একদম স্থির ফ্লো দিতে ব্যবহৃত হয়।",
          en: "Token Bucket accommodates bursty interactive clients; Leaky Bucket enforces a constant outflow pace.",
        },
      },
    ],
  },
};
