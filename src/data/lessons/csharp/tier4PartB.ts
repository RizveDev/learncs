import type { LessonData } from "@/types/content";

export const CSHARP_TIER4_B_LESSONS: LessonData[] = [
  // =========================================================================
  // LESSON 29: CLR ThreadPool, Lock-Free Atomics, SemaphoreSlim & Channels
  // =========================================================================
  {
    slug: "dotnet-threadpool-channels",
    stageId: 1,
    order: 29,
    csharpCurriculumTier: 4,
    codeMode: "csharp-only",
    title: {
      bn: "CLR ThreadPool, Lock-Free Atomics, SemaphoreSlim ও System.Threading.Channels",
      en: "CLR ThreadPool, Lock-Free Atomics, SemaphoreSlim & System.Threading.Channels",
    },
    shortTitle: {
      bn: "ThreadPool & Channels",
      en: "ThreadPool & Channels",
    },
    summary: {
      bn: "CLR `ThreadPool`-এর **work-stealing queues** ও **hill-climbing** থ্রেড ইনজেকশন, sync-over-async (`.Result`/`.Wait()`) থেকে সৃষ্ট **ThreadPool starvation** ডায়াগনসিস, `Interlocked` lock-free CAS অ্যাটমিক্স, `await`-নিরাপদ থ্রটলিং **`SemaphoreSlim`**, এবং ব্যাকপ্রেশার-সুরক্ষিত প্রডিউসার-কনজিউমার পাইপলাইন **`System.Threading.Channels`** (`Channel.CreateBounded<T>`) গভীরভাবে আয়ত্ত করো।",
      en: "Master CLR `ThreadPool` work-stealing queues and hill-climbing thread injection, diagnose ThreadPool starvation from sync-over-async (`.Result`/`.Wait()`), write lock-free atomics with `Interlocked` CAS loops, throttle async work safely with `SemaphoreSlim`, and build backpressure-safe pipelines using `System.Threading.Channels` (`Channel.CreateBounded<T>`).",
    },
    readMinutes: 22,
    difficulty: "Advanced",
    prerequisites: ["dotnet-async-state-machine"],
    whyItMatters: {
      bn: "হাই-ট্র্যাফিক .NET সার্ভিস হঠাৎ 'ফ্রিজ' হয়ে যাওয়ার সবচেয়ে সাধারণ কারণ CPU ১০০% হওয়া নয়—বরং **ThreadPool starvation**! মাত্র একটি লাইনে `.Result` কল করা, `await`-এর ভেতরে ভুল লক নেওয়া, বা আনবাউন্ডেড কিউতে লক্ষ লক্ষ ইভেন্ট জমিয়ে ফেলা পুরো মাইক্রোসার্ভিসকে হাঁটু গেড়ে বসিয়ে দেয়। CLR `ThreadPool` কীভাবে কাজ করে এবং `Interlocked`, `SemaphoreSlim`, ও `Channel<T>` কখন ব্যবহার করতে হয়—এই জ্ঞান তোমাকে জুনিয়র থেকে প্রিন্সিপাল-লেভেল কনকারেন্সি ইঞ্জিনিয়ারে উন্নীত করে।",
      en: "The #1 reason high-traffic .NET services freeze under load is rarely 100% CPU—it is **ThreadPool starvation**. A single `.Result` call on a hot path, an unsafe lock around I/O, or an unbounded in-memory queue can stall an entire fleet. Understanding how the CLR `ThreadPool` schedules work and when to reach for `Interlocked`, `SemaphoreSlim`, and bounded `Channel<T>` pipelines separates senior .NET engineers from everyone else.",
    },
    mentalModel: {
      heading: {
        bn: "কনকারেন্সির ৪টি সঠিক হাতিয়ার: পুল ব্লক কোরো না, অ্যাটমিক্সে লক বাঁচাও, SemaphoreSlim-এ async থ্রটল করো, Channel-এ ব্যাকপ্রেশার দাও",
        en: "Four Rules of Production Concurrency: Never Block the Pool, Use Atomics for Counters, Throttle Async with SemaphoreSlim, Bound Pipelines with Channels",
      },
      paragraphs: [
        {
          bn: "**১. CLR ThreadPool (Global Queue + Per-Thread Work-Stealing + Hill-Climbing):** প্রতিটি OS থ্রেড প্রায় ১ MB স্ট্যাক মেমোরি ও কনটেক্সট-সুইচিং খরচ নেয়, তাই .NET একটি শেয়ার্ড `ThreadPool` পরিচালনা করে। বাইরের থ্রেড থেকে কিউ করা কাজ **Global FIFO Queue**-তে যায়, আর পুলের ভেতরের থ্রেডের তৈরি চাইল্ড `Task` সেই থ্রেডের নিজস্ব **Local LIFO Queue**-তে জমা হয়—ফলে ডেটা CPU L1/L2 ক্যাশে গরম থাকে। কোনো ওয়ার্কার থ্রেড বেকার হলে সে অন্য থ্রেডের লোকাল কিউ-এর পেছন (tail) থেকে কাজ **চুরি (work-stealing)** করে! পুলের সব থ্রেড আটকে থাকলে CLR-এর **hill-climbing** অ্যালগরিদম ধীরে ধীরে (সাধারণত প্রতি সেকেন্ডে ~১-২টি) নতুন থ্রেড ইনজেক্ট করে যাতে অতিরিক্ত কনটেক্সট-সুইচিংয়ে CPU থ্র্যাশ না করে।",
          en: "**1. CLR ThreadPool (Global Queue + Per-Thread Work-Stealing + Hill-Climbing):** OS threads cost ~1 MB of stack memory plus kernel context-switch overhead, so .NET pools them. External work enters a **Global FIFO Queue**, while child tasks spawned by a pool worker land in its **Local LIFO Queue** for hot L1/L2 CPU cache locality. Idle workers **steal** from the tail of busy workers' local queues. When every worker is blocked, the **hill-climbing** heuristic injects new threads slowly (~1–2 per second) to avoid CPU thrashing.",
        },
        {
          bn: "**২. ThreadPool Starvation (Sync-over-Async বিপর্যয়):** ধরো ৮-কোর সার্ভারে ৮টি রিকোয়েস্ট এসে প্রতিটি `httpClient.GetStringAsync().Result` কল করে ওয়ার্কার থ্রেড ব্লক করে বসে আছে। নেটওয়ার্ক উত্তর ফেরার পর `Task` কমপ্লিট করার কন্টিনিউয়েশন আবার সেই একই `ThreadPool`-এ কিউ হয়—কিন্তু কোনো ফ্রি থ্রেড নেই! হিল-ক্লাইম্বিং প্রতি সেকেন্ডে মাত্র ১-২টি থ্রেড যোগ করায় ১০০টি কনকারেন্ট রিকোয়েস্টের ল্যাটেন্সি ৫০ms থেকে হঠাৎ **১০-৩০ সেকেন্ডে** উঠে যায়, অথচ CPU ব্যবহার মাত্র ৫%!",
          en: "**2. ThreadPool Starvation (The Sync-over-Async Trap):** On an 8-core box, if 8 requests call `.Result` or `.Wait()`, all 8 workers sit blocked waiting for continuations queued to that exact same pool. Because hill-climbing only injects 1–2 threads/sec, latency explodes from 50ms to **10–30 seconds** while CPU sits nearly idle at 5%.",
        },
        {
          bn: "**৩. `Interlocked` বনাম `SemaphoreSlim` বনাম `Channel<T>`:** একটি সাধারণ কাউন্টার বা ফ্ল্যাগ আপডেট করতে `lock` নেওয়া মানেই অযথা কনটেনশন—`Interlocked.Increment` বা `Interlocked.CompareExchange` সরাসরি CPU-এর হার্ডওয়্যার অ্যাটমিক নির্দেশ (`LOCK XADD` / `LOCK CMPXCHG`) চালায়। কোনো async I/O-তে সর্বোচ্চ Nটি কনকারেন্ট কল সীমাবদ্ধ করতে কখনোই `lock` নয় (কারণ `await` অন্য থ্রেডে রিজিউম হতে পারে, C# কম্পাইলারই `CS1996` এরর দেয়)—ব্যবহার করো `SemaphoreSlim.WaitAsync(ct)`। আর প্রডিউসার যদি কনজিউমারের চেয়ে দ্রুত ডেটা তৈরি করে, তবে `ConcurrentQueue<T>` নয়—ব্যবহার করো **`Channel.CreateBounded<T>`**, যা ক্যাপাসিটি পূর্ণ হলে প্রডিউসারকে `await WriteAsync()`-এ থামিয়ে (**backpressure**) র‍্যামকে OOM থেকে বাঁচায়!",
          en: "**3. `Interlocked` vs. `SemaphoreSlim` vs. `Channel<T>`:** For single-word counters or lock-free state transitions, `Interlocked.Increment` / `CompareExchange` maps directly to CPU atomic instructions without locks. To bound concurrent `async` calls, never use `lock` (monitors are thread-affine and C# rejects `await` inside `lock` with `CS1996`)—use `SemaphoreSlim.WaitAsync(ct)`. And for producer-consumer pipelines, replace unbounded `ConcurrentQueue<T>` with **`Channel.CreateBounded<T>`** so fast producers experience async **backpressure** instead of blowing out RAM.",
        },
      ],
      analogy: {
        bn: "একটি বিমানবন্দরের ইমিগ্রেশন ডেস্ক ভাবো: **ThreadPool** হলো সীমিত সংখ্যক অফিসার। কোনো অফিসার যদি পাসপোর্ট ভেরিফিকেশনের ফোনের উত্তরের অপেক্ষায় কাউন্টার বন্ধ করে বসে থাকে (`.Result`), তবে পেছনে বিশাল লাইন জমে যায় (**Starvation**)। **`SemaphoreSlim`** হলো একসাথে সর্বোচ্চ ৪ জনকে লাউঞ্জে ঢোকার টোকেন দেওয়া (অপেক্ষারতরা চেয়ারে শান্ত হয়ে বসে থাকে, কাউন্টার আটকায় না)। আর **`Bounded Channel`** হলো সীমিত দৈর্ঘ্যের কনভেয়ার বেল্ট—বেল্ট ভরে গেলে লাগেজ লোডার একটু থামে (**Backpressure**), ফলে মেঝেতে ব্যাগের পাহাড় জমে না!",
        en: "Picture airport immigration: the **ThreadPool** is a fixed team of officers. If officers freeze their desks waiting on hold for a background check (`.Result`), queues stretch out the door (**Starvation**). **`SemaphoreSlim`** hands out 4 concurrent passes while others wait asynchronously without holding a desk. A **`Bounded Channel`** is a finite conveyor belt—when full, loaders pause automatically (**Backpressure**) instead of burying the terminal in luggage.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: একটি ৮-কোর মেশিনে (ডিফল্ট `MinWorkerThreads = 8`) একসাথে **৪০টি** রিকোয়েস্ট এলো, এবং প্রতিটি রিকোয়েস্ট `Task.Delay(100).Wait()` (sync-over-async) কল করলো। ৪০টি রিকোয়েস্ট শেষ হতে আনুমানিক কত সময় লাগবে—১০০ms, ৫০০ms, নাকি কয়েক সেকেন্ড?",
        en: "Predict first: on an 8-core server (default `MinWorkerThreads = 8`), **40** requests arrive simultaneously and each calls `Task.Delay(100).Wait()` (sync-over-async). Roughly how long will the batch take—100ms, 500ms, or several seconds?",
      },
      answer: {
        bn: "**কয়েক সেকেন্ড (প্রায় ১.৫–৫+ সেকেন্ড)!** প্রথম ৮টি কাজ তাৎক্ষণিক ৮টি পুল থ্রেড দখল করে ব্লক হয়ে যাবে। বাকি ৩২টি কিউতে আটকে থাকবে; `Task.Delay` শেষ হলেও সব ব্লকড ওয়ার্কার মুক্ত হতে এবং হিল-ক্লাইম্বিং নতুন থ্রেড ইনজেক্ট করতে প্রতি ওয়েভে ~৫০০ms-১০০০ms করে বিলম্ব হবে। অথচ শুধু `await Task.Delay(100)` লিখলে ৪০টি নয়, **৪০,০০০টি** রিকোয়েস্টও মাত্র **~১০০ms**-এই শেষ হতো!",
        en: "**Several seconds!** The first 8 calls immediately block all 8 initial workers. Remaining work waits while hill-climbing cautiously injects threads (~1–2/sec) and completions trickle through. Replacing `.Wait()` with `await Task.Delay(100)` lets **40,000** concurrent calls finish in **~100ms** using almost zero threads.",
      },
    },
    visualizerId: "deadlock",
    visualizerIntro: {
      bn: "নিচের কনকারেন্সি ও ডেডলক সিমুলেটরে থ্রেড ব্লকিং ও রিসোর্স কনটেনশন কীভাবে সিস্টেমকে স্থবির করে দেয় তা ভিজ্যুয়ালাইজ করো—এবং ভাবো কেন নন-ব্লকিং `SemaphoreSlim` ও `Channel<T>` এই জট এড়ায়।",
      en: "Use the concurrency and contention visualizer below to inspect how blocked threads stall progress, and connect that to why async `SemaphoreSlim` and bounded `Channel<T>` keep the pool flowing.",
    },
    codeExample: {
      title: {
        bn: "প্রোডাকশন .NET কনকারেন্সি পাইপলাইন: Bounded `Channel<T>` + `SemaphoreSlim` থ্রটলিং + Lock-Free `Interlocked` মেট্রিক্স",
        en: "Production .NET Concurrency Pipeline: Bounded `Channel<T>` + `SemaphoreSlim` Throttling + Lock-Free `Interlocked` Metrics",
      },
      description: {
        bn: "একটি সম্পূর্ণ রানেবল .NET 8/9 কনসোল অ্যাপ যা ব্যাকপ্রেশার-সুরক্ষিত `Channel.CreateBounded<T>` দিয়ে ইভেন্ট ইনজেস্ট করে, একাধিক কনজিউমার ওয়ার্কার চালায়, ডাউনস্ট্রিম I/O-কে `SemaphoreSlim` দিয়ে সর্বোচ্চ ৩টি কনকারেন্ট কলে সীমাবদ্ধ রাখে, এবং `Interlocked` CAS লুপ দিয়ে lock-free ম্যাক্স-ল্যাটেন্সি ট্র্যাক করে।",
        en: "A runnable .NET 8/9 program ingesting events through a bounded `Channel<T>` with backpressure, parallel worker consumers, `SemaphoreSlim` downstream I/O throttling (max 3 concurrent calls), and lock-free `Interlocked` CAS peak-latency tracking.",
      },
      c: {
        code: `// This lesson focuses on CLR ThreadPool, Interlocked, SemaphoreSlim, and System.Threading.Channels.
// In C, equivalent concurrency primitives require pthreads, stdatomic.h, and custom ring buffers.
#include <stdio.h>
int main(void) {
    printf("Open the C# tab for the full .NET ThreadPool, SemaphoreSlim, and Channel<T> pipeline.\\n");
    return 0;
}`,
        note: {
          bn: "এই লেসনটি .NET কনকারেন্সি-কেন্দ্রিক (`csharp-only` মোডে C ট্যাব লুকানো থাকে)।",
          en: "This lesson focuses on .NET concurrency primitives (hidden under `csharp-only` mode).",
        },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `// This lesson focuses on CLR ThreadPool, Interlocked, SemaphoreSlim, and System.Threading.Channels.
// In Rust, tokio::sync::mpsc (bounded channel), tokio::sync::Semaphore, and std::sync::atomic cover similar ground.
fn main() {
    println!("Open the C# tab for the full .NET ThreadPool, SemaphoreSlim, and Channel<T> pipeline.");
}`,
        note: {
          bn: "এই লেসনটি .NET কনকারেন্সি-কেন্দ্রিক (`csharp-only` মোডে Rust ট্যাব লুকানো থাকে)।",
          en: "This lesson focuses on .NET concurrency primitives (hidden under `csharp-only` mode).",
        },
        runCmd: "rustc note.rs && ./note",
      },
      csharp: {
        code: `using System.Diagnostics;
using System.Threading.Channels;

using var cts = new CancellationTokenSource(TimeSpan.FromSeconds(10));

// 1. Backpressure-safe bounded channel: pauses producers when 4 items are queued
var channel = Channel.CreateBounded<OrderEvent>(new BoundedChannelOptions(capacity: 4)
{
    FullMode = BoundedChannelFullMode.Wait,
    SingleWriter = true,
    SingleReader = false
});

// 2. Async-safe throttle: allow at most 3 concurrent downstream gateway calls
using var gatewayGate = new SemaphoreSlim(initialCount: 3, maxCount: 3);

long processedCount = 0;
long maxLatencyMs = 0;

// Lock-free atomic max update via Compare-And-Swap (CAS) loop
void RecordMaxLatency(long candidateMs)
{
    long current;
    do
    {
        current = Volatile.Read(ref maxLatencyMs);
        if (candidateMs <= current) return;
    } while (Interlocked.CompareExchange(ref maxLatencyMs, candidateMs, current) != current);
}

// 3. Producer: writes 12 order events, obeying channel backpressure
Task producer = Task.Run(async () =>
{
    for (int i = 1; i <= 12; i++)
    {
        var evt = new OrderEvent(i, $"SKU-{i:D3}");
        await channel.Writer.WriteAsync(evt, cts.Token);
    }
    channel.Writer.Complete();
}, cts.Token);

// 4. Fan-out Consumers: 4 workers draining the channel cooperatively
Task[] consumers = Enumerable.Range(1, 4).Select(workerId => Task.Run(async () =>
{
    await foreach (var evt in channel.Reader.ReadAllAsync(cts.Token))
    {
        var sw = Stopwatch.StartNew();
        await gatewayGate.WaitAsync(cts.Token);
        try
        {
            // Simulated async downstream I/O (never blocks ThreadPool!)
            await Task.Delay(35 + (evt.Id % 3) * 15, cts.Token);
        }
        finally
        {
            gatewayGate.Release();
        }
        sw.Stop();

        Interlocked.Increment(ref processedCount);
        RecordMaxLatency(sw.ElapsedMilliseconds);
    }
}, cts.Token)).ToArray();

await producer;
await Task.WhenAll(consumers);

Console.WriteLine($"Processed={Volatile.Read(ref processedCount)} | PeakLatencyMs={Volatile.Read(ref maxLatencyMs)} | PoolThreads={ThreadPool.ThreadCount}");

public sealed record OrderEvent(int Id, string Sku);`,
        note: {
          bn: "লক্ষ্য করো: পুরো পাইপলাইনে একটিও `.Result`, `.Wait()`, বা `lock` নেই। `BoundedChannelOptions(4)` মেমোরি বাউন্ডেড রাখে, `SemaphoreSlim(3, 3)` ডাউনস্ট্রিম সার্ভিসকে ওভারলোড থেকে বাঁচায়, আর `Interlocked.CompareExchange` জিরো-লক ম্যাক্স ল্যাটেন্সি হিসাব করে।",
          en: "Notice zero `.Result`, `.Wait()`, or `lock` calls. `BoundedChannelOptions(4)` bounds memory, `SemaphoreSlim(3, 3)` protects the downstream service from concurrency spikes, and `Interlocked.CompareExchange` tracks peak latency lock-free.",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "CLR ThreadPool-এ Work-Stealing ও Hill-Climbing বোঝো", en: "Understand ThreadPool Work-Stealing & Hill-Climbing" },
        detail: {
          bn: "প্রতিটি ওয়ার্কার থ্রেডের নিজস্ব LIFO লোকাল কিউ থাকে (ক্যাশ লোকালিটি), আর বেকার থ্রেড অন্যদের tail থেকে কাজ চুরি করে। সব থ্রেড ব্লক হলে হিল-ক্লাইম্বিং ধীরে থ্রেড বাড়ায়—তাই কখনোই পুল থ্রেড ব্লক কোরো না।",
          en: "Workers push child tasks to per-thread LIFO queues for cache locality and steal from peers' tails when idle. Blocking workers triggers slow hill-climbing injection and latency cliffs.",
        },
      },
      {
        title: { bn: "Sync-over-Async (`.Result` / `.Wait()`) হলো Starvation-এর #১ উৎস", en: "Sync-over-Async (`.Result` / `.Wait()`) Is the #1 Cause of Starvation" },
        detail: {
          bn: "`async` কোডকে শুরু থেকে শেষ পর্যন্ত `async/await` রাখো; অগত্যা সিঙ্ক্রোনাস এন্ট্রিপয়েন্ট থেকে কল করলে কখনোই প্রোডাকশন রিকোয়েস্ট পাথে `.Result` বা `.GetAwaiter().GetResult()` দিও না।",
          en: "Keep async all the way down. Blocking on incomplete tasks inside ASP.NET Core or background workers starves the ThreadPool and can deadlock single-threaded contexts.",
        },
      },
      {
        title: { bn: "অ্যাটমিক কাউন্টারে `Interlocked`, async থ্রটলিংয়ে `SemaphoreSlim`", en: "`Interlocked` for Atomics, `SemaphoreSlim` for Async Throttling" },
        detail: {
          bn: "লক-ফ্রি কাউন্টার ও CAS আপডেটে `Interlocked` ব্যবহার করো। আর `await`-এর ভেতরে কনকারেন্সি সীমাবদ্ধ করতে সবসময় `await sem.WaitAsync(ct)` + `try/finally { sem.Release(); }` ব্যবহার করো—কখনো `lock` নয়।",
          en: "Use `Interlocked` for lock-free counters/CAS updates. For concurrency limits across `await`, pair `await sem.WaitAsync(ct)` with `try/finally { sem.Release(); }`—never `lock`.",
        },
      },
      {
        title: { bn: "প্রডিউসার-কনজিউমার পাইপলাইনে `Channel.CreateBounded<T>` ব্যবহার করো", en: "Use `Channel.CreateBounded<T>` for Producer-Consumer Pipelines" },
        detail: {
          bn: "`Channel.CreateUnbounded<T>` অসীম মেমোরি খেয়ে OOM ঘটাতে পারে। `BoundedChannelOptions` + `FullMode = Wait` (বা লগ/টেলিমেট্রিতে `DropOldest`) দিয়ে স্পষ্ট ব্যাকপ্রেশার নীতি নির্ধারণ করো।",
          en: "Unbounded queues silently grow until OOM under slow consumers. `Channel.CreateBounded<T>` with explicit `FullMode` (`Wait`, `DropOldest`, `DropWrite`) enforces predictable backpressure.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "প্রাথমিক কনকারেন্সি মডেল", en: "Primary Concurrency Model" },
        c: { bn: "OS `pthread` + ম্যানুয়াল mutex/condvar", en: "OS `pthread` + manual mutex/condvar" },
        rust: { bn: "`tokio` work-stealing async runtime + `mpsc`", en: "`tokio` work-stealing async runtime + `mpsc`" },
        csharp: { bn: "CLR `ThreadPool` + `async/await` + `Channel<T>`", en: "CLR `ThreadPool` + `async/await` + `Channel<T>`" },
      },
      {
        label: { bn: "লক-ফ্রি অ্যাটমিক্স", en: "Lock-Free Atomics" },
        c: { bn: "`<stdatomic.h>` (`atomic_compare_exchange`)", en: "`<stdatomic.h>` (`atomic_compare_exchange`)" },
        rust: { bn: "`AtomicUsize::compare_exchange` (explicit Ordering)", en: "`AtomicUsize::compare_exchange` (explicit Ordering)" },
        csharp: { bn: "`Interlocked.Increment` / `CompareExchange` (full fence)", en: "`Interlocked.Increment` / `CompareExchange` (full fence)" },
      },
      {
        label: { bn: "ডেটা-রেস সুরক্ষা", en: "Data-Race Protection" },
        c: { bn: "ডেভেলপারের দায়িত্ব (TSan দিয়ে টেস্ট করতে হয়)", en: "Developer discipline (verified via TSan)" },
        rust: { bn: "কম্পাইল-টাইমে `Send`/`Sync` ও borrow checker-এ নিশ্চিত", en: "Compile-time enforced via `Send`/`Sync` & borrow checker" },
        csharp: { bn: "মেমোরি-সেইফ কিন্তু ডেটা-রেস সম্ভব—`Interlocked`/`Channel`/immutable রেকর্ড ব্যবহার করতে হয়", en: "Memory-safe, yet data races possible—use `Interlocked`, `Channel<T>`, or immutable records" },
      },
    ],
    quiz: [
      {
        id: "dn-tp-q1",
        question: {
          bn: "একটি ৮-কোর ASP.NET Core সার্ভারে CPU ব্যবহার মাত্র ৬%, কিন্তু p99 রেসপন্স টাইম হঠাৎ ৫০ms থেকে ১৫ সেকেন্ডে উঠে গেছে এবং `ThreadPool Queue Length` ক্রমাগত বাড়ছে। সবচেয়ে সম্ভাব্য মূল কারণ কী?",
          en: "On an 8-core ASP.NET Core server, CPU sits at 6%, yet p99 latency jumps from 50ms to 15 seconds while `ThreadPool Queue Length` climbs steadily. What is the most likely root cause?",
        },
        options: [
          { bn: "মেশিনের RAM শেষ হয়ে গেছে", en: "The machine has run out of physical RAM" },
          { bn: "**ThreadPool starvation**—কোনো হট পাথে sync-over-async (`.Result`/`.Wait()`) বা ব্লকিং I/O পুল থ্রেড দখল করে রেখেছে এবং হিল-ক্লাইম্বিং ধীরে থ্রেড ইনজেক্ট করছে", en: "**ThreadPool starvation**—sync-over-async (`.Result`/`.Wait()`) or blocking I/O is holding pool threads while hill-climbing injects replacements slowly" },
          { bn: "JIT কম্পাইলার মেথড ইনলাইন করতে ব্যর্থ হয়েছে", en: "The JIT compiler failed to inline a method" },
          { bn: "`GC.Collect()` প্রতি মিলিসেকেন্ডে চলছে", en: "`GC.Collect()` is running every millisecond" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "লো CPU + হাই ল্যাটেন্সি + বাড়তে থাকা `ThreadPool Queue Length` হলো ThreadPool starvation-এর ক্লাসিক ফিঙ্গারপ্রিন্ট। ব্লকড থ্রেড CPU খরচ করে না, কিন্তু কাজ এগোতেও দেয় না!",
          en: "Low CPU + high latency + growing `ThreadPool Queue Length` is the textbook signature of ThreadPool starvation: blocked workers burn no CPU yet prevent queued continuations from running.",
        },
      },
      {
        id: "dn-tp-q2",
        question: {
          bn: "CLR `ThreadPool`-এ প্রতিটি ওয়ার্কার থ্রেডের নিজস্ব **Local LIFO Queue** থাকার এবং অন্য থ্রেডের কিউ-এর **Tail (FIFO)** থেকে work-stealing করার পেছনে প্রকৌশলগত কারণ কী?",
          en: "Why does the CLR `ThreadPool` use per-thread **Local LIFO** queues for a worker's own child tasks while idle workers steal from the **tail (FIFO)** of other queues?",
        },
        options: [
          { bn: "সবচেয়ে নতুন টাস্কের ডেটা একই কোরের L1/L2 ক্যাশে গরম থাকে (LIFO locality), আর অন্য থ্রেড পেছন থেকে (tail) চুরি করলে কনটেনশন কমে এবং বড় রুট-টাস্কগুলো আগে ভাগাভাগি হয়", en: "Recently spawned tasks stay hot in the local core's L1/L2 cache (LIFO locality), while stealing from the tail minimizes contention and grabs larger older work units" },
          { bn: "C# ভাষায় FIFO কিউ তৈরি করা সম্ভব নয়", en: "FIFO queues cannot be implemented in C#" },
          { bn: "LIFO কিউ গার্বেজ কালেকশন বন্ধ করে দেয়", en: "LIFO queues disable garbage collection" },
          { bn: "অপারেটিং সিস্টেম শুধুমাত্র LIFO সিডিউলিং সমর্থন করে", en: "Operating systems only allow LIFO scheduling" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "যে থ্রেড একটি চাইল্ড টাস্ক তৈরি করেছে তার ডেটা ঠিক তখনই L1/L2 ক্যাশে থাকে (LIFO)। অন্য থ্রেড কিউ-এর বিপরীত প্রান্ত (tail) থেকে চুরি করলে দুটি থ্রেড একই এন্ডে লক কনটেনশন তৈরি করে না।",
          en: "Popping locally in LIFO order exploits warm L1/L2 cache lines, while remote thieves steal from the opposite end (FIFO tail) to reduce contention on the deque.",
        },
      },
      {
        id: "dn-tp-q3",
        question: {
          bn: "তুমি একটি `lock (syncObj)` (বা .NET 9 `Lock`) ব্লকের ভেতরে `await httpClient.GetAsync(url)` লিখলে কী ঘটে এবং এর সঠিক বিকল্প কী?",
          en: "What happens if you write `await httpClient.GetAsync(url)` inside a C# `lock` block, and what is the proper async replacement?",
        },
        options: [
          { bn: "কম্পাইল হয়ে রানটাইমে স্বয়ংক্রিয়ভাবে নন-ব্লকিং হয়ে যায়", en: "It compiles and automatically becomes non-blocking at runtime" },
          { bn: "C# কম্পাইলার **CS1996 কম্পাইল এরর** দেয় কারণ মনিটর/লক থ্রেড-অ্যাফাইন (`await`-এর পর ভিন্ন থ্রেডে রিজিউম হতে পারে); সঠিক বিকল্প হলো **`SemaphoreSlim(1, 1)` + `await WaitAsync(ct)` + `finally { Release(); }`**", en: "The compiler rejects it with **CS1996** because locks are thread-affine while `await` can resume on another thread; use **`SemaphoreSlim(1, 1)` with `await WaitAsync(ct)` and `finally { Release(); }`**" },
          { bn: "শুধুমাত্র `Debug` মোডে এরর দেয়, `Release` মোডে কাজ করে", en: "It only errors in `Debug` builds and works in `Release`" },
          { bn: "সঠিক বিকল্প হলো `Thread.Sleep()` ব্যবহার করা", en: "The proper replacement is `Thread.Sleep()`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`Monitor.Enter`/`Exit` (এবং .NET 9 `System.Threading.Lock`) একই থ্রেডে রিলিজ করতে হয়। `await`-এর পর কন্টিনিউয়েশন ভিন্ন পুল থ্রেডে চলতে পারে, তাই `SemaphoreSlim` (যা থ্রেড-অ্যাফাইন নয়) ব্যবহার করতে হয়।",
          en: "`lock` relies on thread ownership, which breaks across `await` boundaries (`CS1996`). `SemaphoreSlim` has no thread affinity and supports async waiting via `WaitAsync(ct)`.",
        },
      },
      {
        id: "dn-tp-q4",
        question: {
          bn: "একটি মাল্টি-থ্রেডেড প্রোগ্রামে `int total = 0;` ভেরিয়েবলকে ১০টি থ্রেড থেকে ১০,০০০ বার করে `total++` করা হলে এবং `Interlocked.Increment(ref total)` করা হলে ফলাফলের পার্থক্য কী হবে?",
          en: "If 10 threads each increment a shared `int total` 10,000 times using `total++` versus `Interlocked.Increment(ref total)`, what is the difference?",
        },
        options: [
          { bn: "দুটোতেই সবসময় ঠিক `100000` পাওয়া যাবে", en: "Both always produce exactly `100000`" },
          { bn: "`total++` হলো read-modify-write (অ-অ্যাটমিক), তাই লস্ট আপডেটে `100000`-এর কম আসবে; আর `Interlocked.Increment` হার্ডওয়্যার অ্যাটমিক হওয়ায় সবসময় ঠিক **`100000`** দেবে", en: "`total++` is a non-atomic read-modify-write so lost updates yield `< 100000`; `Interlocked.Increment` executes atomically and always yields **`100000`**" },
          { bn: "`Interlocked.Increment` শুধু `double` টাইপে কাজ করে", en: "`Interlocked.Increment` only works on `double`" },
          { bn: "`total++` কম্পাইলার দ্বারা স্বয়ংক্রিয়ভাবে লক করা থাকে", en: "`total++` is automatically wrapped in a lock by Roslyn" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`total++` আসলে তিনটি আলাদা ধাপ (Load -> Add 1 -> Store)—দুটি কোর একসাথে একই মান পড়ে +১ লিখে দিলে একটি আপডেট হারিয়ে যায়। `Interlocked.Increment` এক অবিভাজ্য হার্ডওয়্যার অপারেশন।",
          en: "`total++` compiles to Load, Add, Store; concurrent cores overwrite each other's increments. `Interlocked.Increment` uses an atomic CPU instruction so no updates are lost.",
        },
      },
      {
        id: "dn-tp-q5",
        question: {
          bn: "একটি প্রডিউসার প্রতি সেকেন্ডে ৫০,০০০ টেলিমেট্রি মেসেজ পাঠাচ্ছে কিন্তু ডেটাবেস কনজিউমার প্রতি সেকেন্ডে মাত্র ৫,০০০টি লিখতে পারছে। `Channel.CreateUnbounded<T>()` বনাম `Channel.CreateBounded<T>(new BoundedChannelOptions(10_000) { FullMode = BoundedChannelFullMode.Wait })`-এর পরিণতি কী?",
          en: "A producer emits 50,000 events/sec while the database consumer writes 5,000/sec. Compare `Channel.CreateUnbounded<T>()` against `Channel.CreateBounded<T>(new BoundedChannelOptions(10_000) { FullMode = BoundedChannelFullMode.Wait })`.",
        },
        options: [
          { bn: "Unbounded চ্যানেল প্রতি সেকেন্ডে ৪৫,০০০ আইটেম র‍্যামে জমিয়ে কিছুক্ষণের মধ্যেই **OutOfMemoryException** ঘটাবে; Bounded চ্যানেল ক্যাপাসিটি ১০,০০০ হলে `WriteAsync`-এ প্রডিউসারকে থামিয়ে (**backpressure**) মেমোরি স্থিতিশীল রাখবে", en: "The unbounded channel buffers 45,000 excess items/sec until **OutOfMemoryException**; the bounded channel applies async **backpressure** at 10,000 items so memory stays bounded" },
          { bn: "Unbounded চ্যানেল স্বয়ংক্রিয়ভাবে কনজিউমারের গতি ১০ গুণ বাড়িয়ে দেয়", en: "The unbounded channel automatically speeds up the database 10x" },
          { bn: "Bounded চ্যানেল পূর্ণ হলে অ্যাপ ক্র্যাশ করে", en: "The bounded channel throws an unhandled exception whenever full" },
          { bn: "দুটোর আচরণ সম্পূর্ণ এক", en: "Both behave identically under load" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "মেমোরি অসীম নয়! তাই প্রোডাকশনে সবসময় বাউন্ডেড চ্যানেল ব্যবহার করে স্পষ্ট সিদ্ধান্ত নিতে হয়: প্রডিউসারকে ধীরে চালাবে (`Wait`), নাকি পুরনো টেলিমেট্রি ফেলে দেবে (`DropOldest`)।",
          en: "RAM is finite. Bounded channels force an explicit overload policy: slow producers down (`Wait`) or shed stale items (`DropOldest` / `DropWrite`) instead of crashing the process.",
        },
      },
    ],
    furtherReading: [
      {
        title: "The Managed Thread Pool in .NET",
        author: "Microsoft Learn",
        section: { bn: "Global vs local work-stealing queues, thread injection & starvation", en: "Global vs local work-stealing queues, thread injection & starvation" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/standard/threading/the-managed-thread-pool",
      },
      {
        title: "Channels — System.Threading.Channels",
        author: "Microsoft Learn",
        section: { bn: "Bounded vs unbounded channels, backpressure modes & producer-consumer patterns", en: "Bounded vs unbounded channels, backpressure modes & producer-consumer patterns" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/core/extensions/channels",
      },
      {
        title: "Diagnose ThreadPool exhaustion in ASP.NET Core",
        author: "Microsoft Learn",
        section: { bn: "Spotting sync-over-async starvation with dotnet-counters and traces", en: "Spotting sync-over-async starvation with dotnet-counters and traces" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/aspnet/core/performance/performance-best-practices",
      },
      {
        title: "CLR via C#, 4th Edition",
        author: "Jeffrey Richter",
        section: { bn: "Chapters 27–30: Compute-Bound Async Ops, ThreadPool, Primitive & Hybrid Thread Sync", en: "Chapters 27–30: Compute-Bound Async Ops, ThreadPool, Primitive & Hybrid Thread Sync" },
        isFree: false,
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "হাই-কনকারেন্সি .NET-এর ৫টি মূল ভিত্তি",
          en: "5 Pillars of High-Concurrency .NET",
        },
        intro: {
          bn: "CLR `ThreadPool` এবং আধুনিক লক-ফ্রি ও চ্যানেল প্রিমিটিভগুলো সঠিকভাবে ব্যবহার করতে এই ৫টি কনসেপ্ট একদম স্পষ্ট থাকা চাই।",
          en: "Lock in these five concurrency terms before tuning ThreadPools or writing async producer-consumer pipelines.",
        },
        terms: [
          {
            term: "Work-Stealing Queue",
            meaning: {
              bn: "প্রতিটি পুল ওয়ার্কারের নিজস্ব LIFO কিউ; নিজে কাজ শেষ করলে অন্য ওয়ার্কারের কিউ-এর tail থেকে কাজ চুরি করে লোড ব্যালেন্স করে।",
              en: "Per-worker LIFO queue for cache locality; idle workers steal work from the tail of busy workers' queues.",
            },
          },
          {
            term: "Hill-Climbing Injection",
            meaning: {
              bn: "CLR ThreadPool-এর অ্যাডাপ্টিভ অ্যালগরিদম যা থ্রুপুট মেপে ধীরে ধীরে নতুন থ্রেড যোগ করে (অথবা কমায়) যাতে CPU থ্র্যাশিং না হয়।",
              en: "The ThreadPool's adaptive feedback algorithm that slowly injects or retires worker threads to maximize throughput without thrashing.",
            },
          },
          {
            term: "ThreadPool Starvation",
            meaning: {
              bn: "সব পুল থ্রেড ব্লকিং কলে আটকে থাকায় নতুন কাজ ও async কন্টিনিউয়েশন কিউতে জমে গিয়ে ভয়াবহ ল্যাটেন্সি তৈরি হওয়া।",
              en: "All pool threads are blocked (e.g., by `.Result`), stalling queued work and async continuations despite low CPU.",
            },
          },
          {
            term: "Compare-And-Swap (CAS)",
            meaning: {
              bn: "`Interlocked.CompareExchange`: মেমোরির মান প্রত্যাশিত মানের সমান হলে তবেই অ্যাটমিকভাবে নতুন মান বসায়—লক-ফ্রি অ্যালগরিদমের ভিত্তি।",
              en: "`Interlocked.CompareExchange`: atomically swaps a value only if it still equals the expected value—the foundation of lock-free code.",
            },
          },
          {
            term: "Backpressure (Bounded Channel)",
            meaning: {
              bn: "কনজিউমার পিছিয়ে পড়লে বাফার সীমায় পৌঁছে প্রডিউসারকে স্বয়ংক্রিয়ভাবে ধীর করা বা অতিরিক্ত ডেটা ড্রপ করার সুরক্ষা ব্যবস্থা।",
              en: "Flow-control mechanism where a bounded buffer slows producers (`Wait`) or sheds items (`DropOldest`) when consumers fall behind.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "অদক্ষ পদ্ধতি: Sync-over-Async (`.Wait()`) দিয়ে ThreadPool Starvation তৈরি করা",
          en: "Anti-Pattern: Triggering ThreadPool Starvation with Sync-over-Async (`.Wait()`)",
        },
        intro: {
          bn: "একটি কনকারেন্ট ব্যাচে মাত্র ২৪টি কাজ পাঠানো হলো—প্রতিটি কাজ মাত্র ৪০ms-এর async I/O করে। কিন্তু `.Wait()` দিয়ে পুল থ্রেড ব্লক করায় দেখো `await`-এর তুলনায় কত গুণ দেরি হয়!",
          en: "Watch 24 concurrent work items each doing a 40ms async delay: blocking workers with `.Wait()` starves a constrained ThreadPool compared to pure `await`.",
        },
        lang: "csharp",
        code: `using System.Diagnostics;

// Simulate a 4-core container with 4 initial ThreadPool workers
ThreadPool.SetMinThreads(4, 4);

static async Task FakeIoAsync() => await Task.Delay(40);

var swBlocking = Stopwatch.StartNew();
var blockingTasks = Enumerable.Range(0, 24)
    .Select(_ => Task.Run(() => FakeIoAsync().Wait())) // BUG: blocks pool worker!
    .ToArray();
await Task.WhenAll(blockingTasks);
swBlocking.Stop();

var swAsync = Stopwatch.StartNew();
var asyncTasks = Enumerable.Range(0, 24)
    .Select(_ => Task.Run(async () => await FakeIoAsync())) // Releases worker during delay
    .ToArray();
await Task.WhenAll(asyncTasks);
swAsync.Stop();

Console.WriteLine($"Sync-over-async (.Wait): {swBlocking.ElapsedMilliseconds}ms | Pure async/await: {swAsync.ElapsedMilliseconds}ms");`,
        output: `Sync-over-async (.Wait): 1620ms | Pure async/await: 46ms`,
        whyItFailed: [
          {
            bn: "প্রথম ৪টি টাস্ক সাথে সাথে ৪টি ওয়ার্কার থ্রেড ব্লক করে ফেলেছে; বাকি ২০টি টাস্ক পুলের কিউতে আটকে ছিল এবং হিল-ক্লাইম্বিং প্রতি ~৫০০ms-১০০০ms পরপর মাত্র ১টি করে নতুন থ্রেড যোগ করতে পেরেছে!",
            en: "The first 4 tasks blocked all 4 workers immediately; the remaining 20 queued up while hill-climbing slowly injected extra threads.",
          },
          {
            bn: "অথচ `await FakeIoAsync()` ওয়ার্কার থ্রেডকে সাথে সাথে পুলে ফেরত দিয়েছে, ফলে সব ২৪টি কাজ একসাথে প্রায় ৪০ms-এই শেষ হয়েছে—প্রায় **৩৫ গুণ** দ্রুত!",
            en: "With pure `await`, workers immediately returned to the pool while timers ticked, finishing all 24 operations concurrently in ~46ms—over **35x** faster.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: `ThreadPool` কিউ ও পেন্ডিং ওয়ার্ক মনিটর করা",
            en: "Step 1: Inspecting Live `ThreadPool` Metrics in Code",
          },
          explain: {
            bn: ".NET-এর `ThreadPool` ক্লাস সরাসরি `ThreadCount`, `PendingWorkItemCount`, ও `CompletedWorkItemCount` এক্সপোজ করে—যা দিয়ে স্টারভেশন দ্রুত ধরা যায়।",
            en: "The `ThreadPool` class exposes `ThreadCount`, `PendingWorkItemCount`, and `CompletedWorkItemCount` directly for lightweight diagnostics.",
          },
          lang: "csharp",
          code: `ThreadPool.GetMinThreads(out int minWorker, out int minIo);
Console.WriteLine($"Cores={Environment.ProcessorCount}, MinWorkers={minWorker}, MinIO={minIo}");

var work = Enumerable.Range(0, 200)
    .Select(_ => Task.Run(() => Thread.SpinWait(50_000)))
    .ToArray();

Console.WriteLine($"In-flight -> Threads={ThreadPool.ThreadCount}, Pending={ThreadPool.PendingWorkItemCount}");
await Task.WhenAll(work);
Console.WriteLine($"Finished  -> Threads={ThreadPool.ThreadCount}, Pending={ThreadPool.PendingWorkItemCount}");`,
          output: `Cores=8, MinWorkers=8, MinIO=8
In-flight -> Threads=8, Pending=184
Finished  -> Threads=8, Pending=0`,
          breakdown: [
            {
              bn: "ডিফল্টে `MinWorkers` হলো `Environment.ProcessorCount`। `PendingWorkItemCount` দীর্ঘক্ষণ শূন্যের ওপরে থাকা মানেই পুল থ্রেড ব্লক বা ওভারলোডেড।",
              en: "`MinWorkers` defaults to `Environment.ProcessorCount`. A persistently non-zero `PendingWorkItemCount` is an early warning of starvation or CPU saturation.",
            },
            {
              bn: "কখনোই `ThreadPool.SetMinThreads(500, 500)` দিয়ে স্টারভেশন 'লুকানোর' চেষ্টা কোরো না—তাতে ৫০০টি থ্রেডের কনটেক্সট-সুইচিং ও ৫০০ MB স্ট্যাক নষ্ট হবে; মূল `.Result` বাগটি সরাও!",
              en: "Never mask starvation by cranking `SetMinThreads(500, 500)`—that wastes ~500 MB of stacks and causes context-switch thrashing; eliminate blocking calls instead.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: Lock-Free Atomics — `Interlocked.Increment` ও CAS (`CompareExchange`) লুপ",
            en: "Step 2: Lock-Free Atomics — `Interlocked.Increment` & CAS (`CompareExchange`) Loop",
          },
          explain: {
            bn: "সাধারণ `++` বনাম `Interlocked.Increment` এবং কাস্টম lock-free স্যাচুরেটিং কাউন্টার (সর্বোচ্চ ৫-এর বেশি বাড়বে না) `Interlocked.CompareExchange` দিয়ে কীভাবে লেখে দেখো।",
            en: "Compare racy `++` against `Interlocked.Increment`, then build a lock-free capped counter using a `CompareExchange` CAS loop.",
          },
          lang: "csharp",
          code: `int racy = 0;
int safe = 0;
int capped = 0;

bool TryIncrementUpTo(ref int target, int max)
{
    while (true)
    {
        int snapshot = Volatile.Read(ref target);
        if (snapshot >= max) return false;
        if (Interlocked.CompareExchange(ref target, snapshot + 1, snapshot) == snapshot)
            return true;
    }
}

Parallel.For(0, 100_000, _ =>
{
    racy++;
    Interlocked.Increment(ref safe);
    TryIncrementUpTo(ref capped, 5);
});

Console.WriteLine($"Racy={racy} (lost updates!) | Interlocked={safe} | CappedMax5={capped}");`,
          output: `Racy=68412 (lost updates!) | Interlocked=100000 | CappedMax5=5`,
          breakdown: [
            {
              bn: "`CompareExchange(ref target, newVal, expected)` এক অবিভাজ্য ধাপে চেক করে `target == expected` কি না—সত্য হলে `newVal` বসায় এবং পুরনো মান ফেরত দেয়; মাঝে অন্য থ্রেড বদলে ফেললে লুপ আবার ফ্রেশ স্ন্যাপশট নিয়ে চেষ্টা করে।",
              en: "`CompareExchange` atomically writes `newVal` only if `target` still equals `expected`; if another thread raced ahead, the loop retries with the new snapshot.",
            },
            {
              bn: "একক শেয়ার্ড ওয়ার্ডের (কাউন্টার, ফ্ল্যাগ, রেফারেন্স সোয়াপ) জন্য `Interlocked` লকের চেয়ে বহুগুণ দ্রুত এবং কখনো ডেডলক ঘটায় না।",
              en: "For single-word counters, flags, or atomic reference swaps, `Interlocked` avoids lock overhead and is immune to deadlocks.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: Async-Safe কনকারেন্সি থ্রটলিং — `SemaphoreSlim.WaitAsync`",
            en: "Step 3: Async-Safe Concurrency Throttling with `SemaphoreSlim.WaitAsync`",
          },
          explain: {
            bn: "ধরো তোমার হাতে ১০০টি URL ফেচ করার কাজ আছে, কিন্তু টার্গেট API একসাথে ৩টির বেশি কল নিতে পারে না। `SemaphoreSlim(3, 3)` কীভাবে কোনো পুল থ্রেড ব্লক না করেই ইন-ফ্লাইট কনকারেন্সি ৩-এ সীমাবদ্ধ রাখে দেখো।",
            en: "When calling a downstream API that tolerates at most 3 in-flight requests, `SemaphoreSlim(3, 3)` bounds concurrency asynchronously without blocking any pool thread.",
          },
          lang: "csharp",
          code: `using var gate = new SemaphoreSlim(initialCount: 3, maxCount: 3);
int active = 0;
int peakActive = 0;

var jobs = Enumerable.Range(1, 10).Select(async id =>
{
    await gate.WaitAsync();
    try
    {
        int now = Interlocked.Increment(ref active);
        // Track peak concurrency safely
        int prev;
        do { prev = Volatile.Read(ref peakActive); }
        while (now > prev && Interlocked.CompareExchange(ref peakActive, now, prev) != prev);

        await Task.Delay(30); // Simulated async HTTP call
    }
    finally
    {
        Interlocked.Decrement(ref active);
        gate.Release();
    }
});

await Task.WhenAll(jobs);
Console.WriteLine($"Completed 10 jobs | Peak concurrent in-flight={peakActive} (cap=3)");`,
          output: `Completed 10 jobs | Peak concurrent in-flight=3 (cap=3)`,
          breakdown: [
            {
              bn: "`gate.Release()` সবসময় `finally` ব্লকে রাখো—যাতে `try`-এর ভেতরে এক্সেপশন হলেও সেমাফোর পারমিট লিক না হয় (নইলে বাকি সব কল চিরতরে ঝুলে থাকবে!)।",
              en: "Always call `gate.Release()` inside `finally`—an uncaught exception without `finally` leaks a slot permanently until all slots vanish.",
            },
            {
              bn: "আরেকটি সূক্ষ্ম নিয়ম: `WaitAsync(ct)` যদি ক্যান্সেল হয় তবে সেমাফোর নেওয়া হয়নি—তাই `await gate.WaitAsync(ct)` অবশ্যই `try`-এর **বাইরে** (ঠিক আগে) লিখতে হবে যাতে ক্যান্সেল হলে `finally`-তে অতিরিক্ত `Release()` কল হয়ে `SemaphoreFullException` না ছোড়ে!",
              en: "Put `await gate.WaitAsync(ct)` **before** entering `try`—if cancellation throws during `WaitAsync`, the slot was never acquired, so releasing in `finally` would throw `SemaphoreFullException`.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: ব্যাকপ্রেশার-সুরক্ষিত পাইপলাইন — `Channel.CreateBounded<T>`",
            en: "Step 4: Backpressure-Safe Producer-Consumer Pipeline with `Channel.CreateBounded<T>`",
          },
          explain: {
            bn: "ক্যাপাসিটি ২-এর একটি বাউন্ডেড চ্যানেলে দ্রুত প্রডিউসার ৬টি আইটেম লিখছে আর ধীর কনজিউমার পড়ছে। দেখো `FullMode.Wait` কীভাবে স্বয়ংক্রিয়ভাবে প্রডিউসারের গতি নিয়ন্ত্রণ করে।",
            en: "A fast producer writes 6 items into a capacity-2 bounded channel while a slower consumer drains it—watch `FullMode.Wait` pace the producer cleanly.",
          },
          lang: "csharp",
          code: `using System.Threading.Channels;

var ch = Channel.CreateBounded<int>(new BoundedChannelOptions(2)
{
    FullMode = BoundedChannelFullMode.Wait,
    SingleWriter = true,
    SingleReader = true
});

var writerTask = Task.Run(async () =>
{
    for (int i = 1; i <= 6; i++)
    {
        await ch.Writer.WriteAsync(i);
        Console.WriteLine($"Produced {i}");
    }
    ch.Writer.Complete();
});

var readerTask = Task.Run(async () =>
{
    await foreach (int item in ch.Reader.ReadAllAsync())
    {
        await Task.Delay(25);
        Console.WriteLine($"  Consumed {item}");
    }
});

await Task.WhenAll(writerTask, readerTask);
Console.WriteLine("Pipeline drained cleanly.");`,
          output: `Produced 1
Produced 2
  Consumed 1
Produced 3
  Consumed 2
Produced 4
  Consumed 3
Produced 5
  Consumed 4
Produced 6
  Consumed 5
  Consumed 6
Pipeline drained cleanly.`,
          breakdown: [
            {
              bn: "`SingleWriter = true` এবং `SingleReader = true` ফ্ল্যাগগুলো সেট করলে `Channel<T>` ইন্টারনালি আরও কম অ্যাটমিক/লক ওভারহেড নিয়ে কাজ করে।",
              en: "Setting `SingleWriter = true` or `SingleReader = true` enables faster internal lock-free optimizations inside `System.Threading.Channels`.",
            },
            {
              bn: "`ch.Writer.Complete()` কল না করলে `ReadAllAsync()` কখনো শেষ হবে না (অনির্দিষ্টকাল নতুন আইটেমের অপেক্ষায় বসে থাকবে)! গ্রেসফুল শাটডাউনে অবশ্যই `TryComplete()` / `Complete()` কল করো।",
              en: "Always call `Writer.Complete()` (or `TryComplete()`) when producers finish so `ReadAllAsync()` terminates cleanly during shutdown.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "কনকারেন্সি API ও অ্যাটমিক্স কুইক চিটশিট",
          en: "Concurrency Primitives Quick Cheat Sheet",
        },
        items: [
          {
            symbol: "Interlocked.CompareExchange",
            context: { bn: "Lock-Free CAS", en: "Lock-Free CAS" },
            meaning: {
              bn: "মেমোরির মান expected-এর সমান হলেই অ্যাটমিকভাবে নতুন মান লেখে এবং আগের মান রিটার্ন করে।",
              en: "Atomically replaces a location only if it matches the expected value, returning the original value.",
            },
          },
          {
            symbol: "SemaphoreSlim.WaitAsync(ct)",
            context: { bn: "Async Throttling", en: "Async Throttling" },
            meaning: {
              bn: "কোনো পুল থ্রেড ব্লক না করেই সর্বোচ্চ Nটি কনকারেন্ট async অপারেশন সীমাবদ্ধ করে।",
              en: "Limits concurrent async operations to N slots without blocking ThreadPool threads.",
            },
          },
          {
            symbol: "Channel.CreateBounded<T>",
            context: { bn: "Producer-Consumer Backpressure", en: "Producer-Consumer Backpressure" },
            meaning: {
              bn: "নির্দিষ্ট ক্যাপাসিটির async-নেটিভ কিউ; `FullMode` (`Wait`, `DropOldest`, `DropWrite`) দিয়ে ওভারলোড সামলায়।",
              en: "Capacity-bounded async queue enforcing explicit `FullMode` backpressure (`Wait`, `DropOldest`, `DropWrite`).",
            },
          },
          {
            symbol: "Reader.ReadAllAsync(ct)",
            context: { bn: "IAsyncEnumerable Consumer", en: "IAsyncEnumerable Consumer" },
            meaning: {
              bn: "`await foreach` দিয়ে অ্যালোকেশন-ফ্রেন্ডলি উপায়ে চ্যানেল থেকে আইটেম স্ট্রিম করে যতক্ষণ না `Writer.Complete()` হয়।",
              en: "Streams items with `await foreach` until the writer calls `Complete()` or `ct` cancels.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "Interlocked.Increment(ref _inFlight)",
          type: "int",
          value: "Atomic increment + full memory barrier",
          explanation: {
            bn: "মাল্টি-কোর CPU-তে কোনো লক ছাড়াই নিরাপদে ১ বাড়ায় এবং নতুন মান রিটার্ন করে।",
            en: "Safely increments a shared 32-bit integer across CPU cores without locks and returns the incremented value.",
          },
        },
        {
          expr: "await _semaphore.WaitAsync(ct)",
          type: "Task",
          value: "Suspends asynchronously until slot available",
          explanation: {
            bn: "স্লট খালি থাকলে সাথে সাথে ঢোকে; না থাকলে থ্রেড মুক্ত করে অ্যাসিঙ্ক্রোনাসলি অপেক্ষা করে।",
            en: "Enters immediately if a permit is free; otherwise releases the thread and resumes when a permit frees up.",
          },
        },
        {
          expr: "Channel.CreateBounded<Job>(new BoundedChannelOptions(256) { FullMode = BoundedChannelFullMode.Wait })",
          type: "Channel<Job>",
          value: "Bounded async queue (cap 256, backpressure enabled)",
          explanation: {
            bn: "২৫৬টি আইটেম পূর্ণ হলে ২৭৭তম আইটেমের `WriteAsync` কনজিউমার জায়গা খালি করা পর্যন্ত অপেক্ষা করে।",
            en: "Caps buffered jobs at 256; producers automatically await space via `WriteAsync` when full.",
          },
        },
        {
          expr: "ThreadPool.PendingWorkItemCount",
          type: "long",
          value: "Current queued ThreadPool work items",
          explanation: {
            bn: "পুলে অপেক্ষমাণ কাজের সংখ্যা—ক্রমাগত বাড়তে থাকলে তাৎক্ষণিক ThreadPool starvation বা CPU স্যাচুরেশন নির্দেশ করে।",
            en: "Number of work items currently waiting for a worker thread—sustained growth signals starvation or CPU saturation.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "কনকারেন্সি ও থ্রেডপুলের ৩টি মারাত্মক প্রোডাকশন ফাঁদ",
        en: "3 Dangerous Production Traps in .NET Concurrency",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: `lock` ব্লকের ভেতরে `await` লেখার চেষ্টা (`CS1996`) বা `SemaphoreSlim.Wait()` ব্লকিং কল",
            en: "Trap 1: Putting `await` Inside `lock` (`CS1996`) or Calling Blocking `SemaphoreSlim.Wait()`",
          },
          severity: "compile-error",
          lang: "csharp",
          incorrectCode: `private readonly object _gate = new();

public async Task SyncCatalogAsync(HttpClient http)
{
    lock (_gate) // CS1996: Cannot await in the body of a lock statement!
    {
        await http.GetStringAsync("https://api.internal/catalog");
    }
}`,
          errorOutput: `error CS1996: Cannot await in the body of a lock statement`,
          correctCode: `private readonly SemaphoreSlim _gate = new(1, 1);

public async Task SyncCatalogAsync(HttpClient http, CancellationToken ct)
{
    await _gate.WaitAsync(ct); // Non-blocking async wait BEFORE try
    try
    {
        await http.GetStringAsync("https://api.internal/catalog", ct);
    }
    finally
    {
        _gate.Release();
    }
}`,
          explanation: {
            bn: "`lock` (এবং .NET 9 `Lock`) শুধুমাত্র অত্যন্ত সংক্ষিপ্ত সিঙ্ক্রোনাস ইন-মেমোরি ক্রিটিক্যাল সেকশনের জন্য। যেকোনো `await`-যুক্ত গার্ডে `SemaphoreSlim` + `WaitAsync(ct)` ব্যবহার করো এবং `WaitAsync`-কে অবশ্যই `try`-এর আগে রাখো।",
            en: "`lock` is strictly for tiny synchronous critical sections. Use `SemaphoreSlim.WaitAsync(ct)` for async mutual exclusion, keeping `WaitAsync` outside `try` so cancellation never over-releases.",
          },
        },
        {
          title: {
            bn: "Trap 2: কনস্ট্রাক্টর বা প্রপার্টিতে `.GetAwaiter().GetResult()` কল করে ThreadPool Starvation",
            en: "Trap 2: Calling `.GetAwaiter().GetResult()` Inside Request Paths (ThreadPool Starvation)",
          },
          severity: "perf",
          lang: "csharp",
          incorrectCode: `app.MapGet("/user/{id}", (int id, UserClient client) =>
{
    // BUG: Blocks ThreadPool worker synchronously on every HTTP request!
    var user = client.GetUserAsync(id).GetAwaiter().GetResult();
    return Results.Ok(user);
});`,
          errorOutput: `Under 200 concurrent users: ThreadPool Queue Length=192, p99 latency=14,200ms, CPU=4%`,
          correctCode: `app.MapGet("/user/{id}", async (int id, UserClient client, CancellationToken ct) =>
{
    // Async all the way: releases worker immediately during network I/O
    var user = await client.GetUserAsync(id, ct);
    return Results.Ok(user);
});`,
          explanation: {
            bn: "`.GetAwaiter().GetResult()` শুধু `AggregateException` আনর‍্যাপ করে—কিন্তু `.Result`/`.Wait()`-এর মতোই থ্রেড ব্লক করে এবং ThreadPool starvation ঘটায়!",
            en: "`.GetAwaiter().GetResult()` avoids `AggregateException` wrapping, but it still blocks the ThreadPool thread identically to `.Result` and causes the exact same starvation.",
          },
        },
        {
          title: {
            bn: "Trap 3: `Task.Run` দিয়ে CPU-বাউন্ড লুপ না চালিয়ে `Parallel.ForEachAsync` / `Channel.CreateUnbounded` অপব্যবহার",
            en: "Trap 3: Using `Channel.CreateUnbounded<T>()` Under Slow Downstream Consumers (OOM Crash)",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `// BUG: Unbounded channel absorbs 50k webhook payloads/sec while DB writes 1k/sec
var queue = Channel.CreateUnbounded<byte[]>();

app.MapPost("/webhook", async (HttpRequest req) =>
{
    using var ms = new MemoryStream();
    await req.Body.CopyToAsync(ms);
    await queue.Writer.WriteAsync(ms.ToArray()); // Never pushes back -> Gen2 heap explodes!
    return Results.Accepted();
});`,
          errorOutput: `System.OutOfMemoryException: Container killed by OOMKiller (RSS exceeded 2GiB limit)`,
          correctCode: `// SAFE: Bounded channel rejects or paces intake when queue hits capacity
var queue = Channel.CreateBounded<byte[]>(new BoundedChannelOptions(1_000)
{
    FullMode = BoundedChannelFullMode.Wait
});

app.MapPost("/webhook", async (HttpRequest req, CancellationToken ct) =>
{
    using var ms = new MemoryStream();
    await req.Body.CopyToAsync(ms, ct);
    if (!queue.Writer.TryWrite(ms.ToArray()))
        return Results.StatusCode(StatusCodes.Status503ServiceUnavailable); // Explicit load shedding!
    return Results.Accepted();
});`,
          explanation: {
            bn: "ওয়েবহুক বা ইনজেশন এন্ডপয়েন্টে আনবাউন্ডেড চ্যানেল থাকলে ডাউনস্ট্রিম ধীর হওয়ামাত্র প্রসেস OOM হয়ে মরে যাবে। বাউন্ডেড চ্যানেল + `TryWrite` (অথবা `503 Service Unavailable` লোড শেডিং) সার্ভিসকে জীবিত রাখে।",
            en: "Unbounded channels turn temporary downstream slowness into fatal OOM crashes. Pair `Channel.CreateBounded<T>` with either async backpressure (`WriteAsync`) or fast load shedding (`TryWrite` -> `503`).",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "CLR ইন্টারনালস: `TaskCreationOptions.LongRunning`, `Parallel.ForEachAsync` ও `DropOldest` স্ট্র্যাটেজি",
          en: "CLR Internals: `LongRunning`, `Parallel.ForEachAsync` & Choosing Channel `FullMode`",
        },
        intro: {
          bn: "বাস্তব প্রোডাকশন সিস্টেমে প্রতি সেকেন্ডে লক্ষাধিক ইভেন্ট সামলাতে নিচের তিনটি অ্যাডভান্সড প্যাটার্ন জানতেই হবে।",
          en: "When tuning high-throughput .NET backends, these three patterns prevent subtle runtime pitfalls.",
        },
        blocks: [
          {
            title: {
              bn: "১. `Parallel.ForEachAsync` বনাম ম্যানুয়াল `SemaphoreSlim`",
              en: "1. `Parallel.ForEachAsync` vs. Manual `SemaphoreSlim`",
            },
            body: {
              bn: "তোমার কাছে যদি একটি `IEnumerable<T>` বা `IAsyncEnumerable<T>` থাকে এবং নির্দিষ্ট `MaxDegreeOfParallelism` (যেমন ৮) দিয়ে প্রতিটি আইটেমে async I/O চালাতে চাও, তবে হাতে `SemaphoreSlim` না লিখে .NET 6+ এর **`Parallel.ForEachAsync`** ব্যবহার করো—এটি কোড ছোট করে, এক্সেপশন হলে ক্যান্সেলেশন প্রোপাগেট করে এবং অ্যালোকেশন কমায়।",
              en: "When fan-out processing a collection with bounded async concurrency, .NET's `Parallel.ForEachAsync` replaces boilerplate `SemaphoreSlim` loops and automatically cancels sibling iterations on first failure.",
            },
            lang: "csharp",
            code: `var urls = new[] { "https://a.internal", "https://b.internal", "https://c.internal" };
var opts = new ParallelOptions { MaxDegreeOfParallelism = 4, CancellationToken = ct };

await Parallel.ForEachAsync(urls, opts, async (url, token) =>
{
    using var resp = await httpClient.GetAsync(url, token);
    resp.EnsureSuccessStatusCode();
});`,
          },
          {
            title: {
              bn: "২. কখন `BoundedChannelFullMode.DropOldest` বনাম `Wait` নেবে?",
              en: "2. Choosing `BoundedChannelFullMode.Wait` vs. `DropOldest`",
            },
            body: {
              bn: "পেমেন্ট ইভেন্ট বা অর্ডার প্রসেসিংয়ে কোনো ডেটা হারানো যাবে না—তাই `FullMode.Wait` (ব্যাকপ্রেশার) বাধ্যতামূলক। কিন্তু লাইভ স্টক-টিকার প্রাইস বা IoT সেন্সর টেলিমেট্রিতে পুরনো রিডিংয়ের চেয়ে সর্বশেষ মান বেশি গুরুত্বপূর্ণ—সেখানে `FullMode.DropOldest` (সাথে .NET 8-এর `itemDropped` কলব্যাক দিয়ে ড্রপ কাউন্টার মেট্রিক ইনক্রিমেন্ট করা) ব্যবহার করলে প্রডিউসার কখনো থামে না এবং র‍্যামও ফিক্সড থাকে!",
              en: "Use `Wait` for financial or durable workflows where every message must be processed. Use `DropOldest` (with the `itemDropped` callback incrementing a drop metric) for live market quotes or telemetry where freshness beats completeness.",
            },
          },
        ],
        checklist: [
          {
            bn: "হট পাথে কোথাও `.Result`, `.Wait()`, বা `.GetAwaiter().GetResult()` রাখিনি।",
            en: "Verified zero `.Result`, `.Wait()`, or `.GetAwaiter().GetResult()` calls on hot request paths.",
          },
          {
            bn: "শেয়ার্ড কাউন্টার/ফ্ল্যাগে লকের বদলে `Interlocked` অ্যাটমিক্স ব্যবহার করেছি।",
            en: "Used `Interlocked` atomics instead of locks for shared counters and single-word state.",
          },
          {
            bn: "Async কনকারেন্সি লিমিটে `SemaphoreSlim.WaitAsync(ct)` `try`-এর আগে এবং `Release()` `finally`-এর ভেতরে লিখেছি।",
            en: "Placed `SemaphoreSlim.WaitAsync(ct)` before `try` and `Release()` inside `finally`.",
          },
          {
            bn: "সব প্রডিউসার-কনজিউমার পাইপলাইনে স্পষ্ট ক্যাপাসিটি ও `FullMode` সহ `Channel.CreateBounded<T>` ব্যবহার করেছি।",
            en: "Bounded every producer-consumer pipeline with `Channel.CreateBounded<T>` and an explicit `FullMode`.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: ব্যাকপ্রেশার-সুরক্ষিত ওয়েবহুক ডিসপ্যাচার",
          en: "Mini Challenge: Backpressure-Safe Webhook Dispatcher",
        },
        prompt: {
          bn: "একটি কনসোল প্রোগ্রাম লেখো যা: (১) ক্যাপাসিটি `3` ও `FullMode = Wait` সহ একটি `Channel.CreateBounded<string>` তৈরি করে, (২) প্রডিউসার হিসেবে ৮টি মেসেজ (`\"evt-1\"`..`\"evt-8\"`) পুশ করে `Complete()` কল করে, (৩) ২ জন কনজিউমার ওয়ার্কার চালায় যারা `SemaphoreSlim(2, 2)` দিয়ে থ্রটলড async কাজ করে, এবং (৪) `Interlocked.Increment` দিয়ে মোট প্রসেসড কাউন্ট প্রিন্ট করে।",
          en: "Write a console program that: (1) creates a `Channel.CreateBounded<string>` with capacity `3` and `FullMode = Wait`, (2) produces 8 messages (`\"evt-1\"`..`\"evt-8\"`) then calls `Complete()`, (3) runs 2 consumer workers throttled via `SemaphoreSlim(2, 2)`, and (4) tracks total processed items with `Interlocked.Increment`.",
        },
        hint: {
          bn: "`channel.Reader.ReadAllAsync()` লুপের ভেতরে `await gate.WaitAsync()` -> `try { await Task.Delay(20); Interlocked.Increment(ref count); } finally { gate.Release(); }` প্যাটার্ন ব্যবহার করো।",
          en: "Inside `await foreach (var msg in channel.Reader.ReadAllAsync())`, acquire `await gate.WaitAsync()`, run work inside `try`, and call `gate.Release()` in `finally`.",
        },
        lang: "csharp",
        sampleSolution: `using System.Threading.Channels;

var ch = Channel.CreateBounded<string>(new BoundedChannelOptions(3)
{
    FullMode = BoundedChannelFullMode.Wait,
    SingleWriter = true
});

using var gate = new SemaphoreSlim(2, 2);
int processed = 0;

var producer = Task.Run(async () =>
{
    for (int i = 1; i <= 8; i++)
        await ch.Writer.WriteAsync($"evt-{i}");
    ch.Writer.Complete();
});

var workers = Enumerable.Range(1, 2).Select(id => Task.Run(async () =>
{
    await foreach (var msg in ch.Reader.ReadAllAsync())
    {
        await gate.WaitAsync();
        try
        {
            await Task.Delay(20);
            Interlocked.Increment(ref processed);
            Console.WriteLine($"Worker {id} handled {msg}");
        }
        finally
        {
            gate.Release();
        }
    }
})).ToArray();

await producer;
await Task.WhenAll(workers);
Console.WriteLine($"Total processed: {Volatile.Read(ref processed)}");`,
      },
      nextBridge: {
        text: {
          bn: "তুমি এখন কনকারেন্সি ও ব্যাকপ্রেশার আর্কিটেকচার বানাতে পারো। **কিন্তু প্রোডাকশনে যখন হঠাৎ GC স্পাইক, মেমোরি লিক বা CPU হটস্পট দেখা দেবে—অনুমান করে কোড বদলাবে, নাকি বৈজ্ঞানিক প্রমাণ দিয়ে ঠিক কোন লাইন দায়ী তা ধরবে?** পরের অধ্যায়ে আমরা হাতে নিচ্ছি .NET ডায়াগনস্টিক টুলকিট: **`BenchmarkDotNet`**, **`dotnet-counters`**, **`dotnet-trace`**, ও **`dotnet-gcdump`/`dotnet-dump`**!",
          en: "You can now architect starvation-free, backpressure-safe pipelines. **When production hits a GC spike, memory leak, or CPU bottleneck, will you guess—or prove the exact culprit line?** Next chapter: **`BenchmarkDotNet`**, **`dotnet-counters`**, **`dotnet-trace`**, and **`dotnet-gcdump`/`dotnet-dump`**!",
        },
        nextSlug: "dotnet-diagnostics-profiling",
        nextTitle: {
          bn: ".NET Diagnostics ও Profiling (BenchmarkDotNet, dotnet-counters, trace & gcdump)",
          en: ".NET Diagnostics & Profiling (BenchmarkDotNet, dotnet-counters, trace & gcdump)",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 30: .NET Diagnostics & Profiling (BenchmarkDotNet, CLI Tools)
  // =========================================================================
  {
    slug: "dotnet-diagnostics-profiling",
    stageId: 1,
    order: 30,
    csharpCurriculumTier: 4,
    codeMode: "csharp-only",
    title: {
      bn: ".NET Diagnostics ও Profiling (`BenchmarkDotNet`, `dotnet-counters`, `dotnet-trace` ও `dotnet-gcdump`)",
      en: ".NET Diagnostics & Profiling (`BenchmarkDotNet`, `dotnet-counters`, `dotnet-trace` & `dotnet-gcdump`)",
    },
    shortTitle: {
      bn: "Diagnostics & Profiling",
      en: "Diagnostics & Profiling",
    },
    summary: {
      bn: "'অনুমান নয়, পরিমাপ করো': **`BenchmarkDotNet`** (`[MemoryDiagnoser]`, DCE ও JIT warm-up ফাঁদ এড়ানো, অ্যালোকেশন ও P99 তুলনা), লাইভ CLI মেট্রিক্স **`dotnet-counters`** (`% Time in GC`, `ThreadPool Queue Length`, `Allocation Rate`), CPU ফ্লেমগ্রাফ **`dotnet-trace`**, এবং প্রোডাকশন মেমোরি লিক শিকারে **`dotnet-gcdump`** বনাম **`dotnet-dump`** আয়ত্ত করো।",
      en: "'Measure, don't guess': master `BenchmarkDotNet` (`[MemoryDiagnoser]`, avoiding DCE and JIT warm-up traps, comparing allocations and P99), live CLI metrics with `dotnet-counters` (`% Time in GC`, `ThreadPool Queue Length`, `Allocation Rate`), CPU flamegraphs via `dotnet-trace`, and production heap leak hunting with `dotnet-gcdump` and `dotnet-dump`.",
    },
    readMinutes: 22,
    difficulty: "Advanced",
    prerequisites: ["dotnet-threadpool-channels"],
    whyItMatters: {
      bn: "পারফরম্যান্স অপ্টিমাইজেশনে সবচেয়ে ব্যয়বহুল ভুল হলো—প্রোফাইল না করেই 'মনে হয় এটা স্লো' ভেবে কোড জটিল করা! ৯০% ক্ষেত্রে আসল বটলনেক থাকে তোমার অনুমানের বাইরে (যেমন একটি লুকানো LINQ বক্সিং, স্ট্রিং স্প্লিট অ্যালোকেশন, অথবা ইভেন্ট-হ্যান্ডলার মেমোরি লিক)। `BenchmarkDotNet` ও অফিসিয়াল `dotnet-*` CLI ডায়াগনস্টিক টুলগুলো Linux কন্টেইনারেও Visual Studio ছাড়াই মিনিটের মধ্যে এক্সাক্ট রুট-কজ বের করে দেয়।",
      en: "The costliest mistake in performance engineering is optimizing by intuition. Nine times out of ten, the real bottleneck hides somewhere unexpected—hidden boxing, per-request string allocations, or a retained event subscription leaking Gen2 objects. `BenchmarkDotNet` and the official `dotnet-*` CLI diagnostic tools let you pinpoint root causes inside production Linux containers without ever attaching an IDE.",
    },
    mentalModel: {
      heading: {
        bn: "ডায়াগনস্টিকের ৪ ধাপের বৈজ্ঞানিক ওয়ার্কফ্লো: মাইক্রো-মাপো -> লাইভ দেখো -> CPU ট্রেস করো -> হিপ ডাম্প করো",
        en: "The 4-Step Scientific Diagnostics Workflow: Micro-Benchmark -> Watch Live Counters -> Trace CPU Flamegraph -> Inspect Heap Dump",
      },
      paragraphs: [
        {
          bn: "**১. `Stopwatch` নয়, `BenchmarkDotNet`:** হাতে `Stopwatch` দিয়ে ১০০ বার লুপ চালানো প্রায় সবসময় মিথ্যা ফলাফল দেয়—কারণ প্রথম কয়েকবার কোড চলে **Tier-0 JIT**-এ (আন-অপ্টিমাইজড), গার্বেজ কালেকশন মাঝপথে ঢুকে পড়তে পারে, আর রিটার্ন ভ্যালু ব্যবহার না করলে JIT পুরো কোডটিই মুছে ফেলতে পারে (**Dead Code Elimination / DCE**)! **`BenchmarkDotNet`** আলাদা প্রসেস, JIT ওয়ার্ম-আপ (Tier-1 পিজিও/অপ্টিমাইজড), আউটলায়ার রিমুভাল, এবং **`[MemoryDiagnoser]`** দিয়ে প্রতিটি অপারেশনের এক্সাক্ট **Mean, P95/P99, Gen0/1/2 কালেকশন ও `Allocated` বাইট** রিপোর্ট করে।",
          en: "**1. `BenchmarkDotNet`, Not Naive `Stopwatch`:** Hand-rolled `Stopwatch` loops lie constantly due to Tier-0 JIT warm-up, background GC pauses, clock skew, and **Dead Code Elimination (DCE)** when results are unused. **`BenchmarkDotNet`** isolates runs in fresh Release processes, completes JIT warm-up, strips statistical outliers, and pairs with **`[MemoryDiagnoser]`** to report exact **Mean, P95/P99, Gen0/1/2 counts, and `Allocated` bytes**.",
        },
        {
          bn: "**২. লাইভ ট্রায়াজ — `dotnet-counters`:** প্রোডাকশন কন্টেইনারে কোনো অ্যাপ ধীর হয়ে গেলে প্রথম কাজ হলো `dotnet-counters monitor -p <pid>` চালিয়ে ৬০ সেকেন্ডে আসল রোগ নির্ণয় করা। তিনটি গোল্ডেন মেট্রিক দেখো: **`% Time in GC`** (>10–15% হলে অতিরিক্ত অ্যালোকেশন বা হিপ প্রেশার), **`Allocation Rate (B / 1 sec)`** (হঠাৎ শত শত MB/sec হলে হট পাথে অ্যালোকেশন লিক), এবং **`ThreadPool Queue Length`** (>0 ধরে থাকলে Starvation বা CPU স্যাচুরেশন)।",
          en: "**2. Live Triage with `dotnet-counters`:** When a live container degrades, run `dotnet-counters monitor -p <pid>` first to classify the bottleneck in under a minute. Watch three golden vitals: **`% Time in GC`** (>10–15% signals GC pressure), **`Allocation Rate (B / 1 sec)`** (hundreds of MB/s points to hot-path churn), and **`ThreadPool Queue Length`** (sustained >0 indicates starvation or CPU saturation).",
        },
        {
          bn: "**৩. CPU হটস্পট (`dotnet-trace`) বনাম মেমোরি লিক (`dotnet-gcdump` / `dotnet-dump`):** CPU বেশি হলে **`dotnet-trace collect -p <pid> --format Speedscope`** দিয়ে ৩০ সেকেন্ডের স্যাম্পলিং ট্রেস নাও এবং `speedscope.app`-এ ফ্লেমগ্রাফ খোলো—চওড়া বারগুলোই তোমার CPU চোর! আর মেমোরি ক্রমাগত বাড়তে থাকলে (Gen2 লিক) প্রথমে নাও **`dotnet-gcdump collect -p <pid>`**: এটি শুধু টাইপ ও রেফারেন্স গ্রাফ নেয় (কোনো পাসওয়ার্ড/PII স্ট্রিং ডেটা নয়!) এবং কয়েক মেগাবাইট সাইজের হয়। আর ক্র্যাশ, ডেডলক (`syncblk`), বা স্ট্রিং কন্টেন্টসহ গভীর ফরেনসিক দরকার হলে নাও পূর্ণাঙ্গ **`dotnet-dump collect`** ও **`dotnet-dump analyze`** (`dumpheap -stat`, `gcroot <addr>`)।",
          en: "**3. CPU Flamegraphs (`dotnet-trace`) vs. Leak Hunting (`dotnet-gcdump` / `dotnet-dump`):** For high CPU, capture a 30s sample with **`dotnet-trace collect -p <pid> --format Speedscope`** and open the flamegraph—the widest frames are your hot paths. For steady Gen2 memory growth, prefer **`dotnet-gcdump`** first: it captures only the lightweight type/reference graph (excluding raw string/PII bytes). Reach for full **`dotnet-dump collect`** + **`analyze`** (`dumpheap -stat`, `gcroot`, `clrthreads`, `syncblk`) when debugging deadlocks, crashes, or inspecting exact object contents.",
        },
      ],
      analogy: {
        bn: "একজন আধুনিক ডাক্তারের চেকআপের সাথে মেলাও: **`dotnet-counters`** হলো স্টেথোস্কোপ ও পালস অক্সিমিটার (তাৎক্ষণিক ভাইটাল সাইন), **`dotnet-trace`** হলো ইসিজি/ফ্লেমগ্রাফ (কোথায় হৃদস্পন্দন বা CPU সময় খরচ হচ্ছে), **`dotnet-gcdump`** হলো দ্রুত এক্স-রে (হাড়ের কাঠামো বা অবজেক্ট রেফারেন্স গ্রাফ, গোপন ডেটা ছাড়াই), আর **`dotnet-dump`** হলো পূর্ণাঙ্গ এমআরআই স্ক্যান (সব বাইটসহ গভীর ফরেনসিক)!",
        en: "Think of hospital triage: **`dotnet-counters`** is the bedside vitals monitor, **`dotnet-trace`** is the ECG showing where CPU time goes, **`dotnet-gcdump`** is a fast X-ray of the object reference graph (no sensitive payload bytes), and **`dotnet-dump`** is a full-body MRI when you need every byte on the heap and stack.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: একজন ডেভেলপার `BenchmarkDotNet`-এ নিচের বেঞ্চমার্কটি লিখে রান করলো:\n```csharp\n[Benchmark]\npublic void SumWithSpan()\n{\n    int total = 0;\n    foreach (var x in _data) total += x;\n}\n```\nমেথডটি **`void`** রিটার্ন করায় `BenchmarkDotNet`-এ অবিশ্বাস্যভাবে `0.02 ns` সময় দেখালো! কেন?",
        en: "Predict first: a developer writes a `[Benchmark]` returning `void` that sums `_data` into a local variable `total` without returning or storing it—and `BenchmarkDotNet` reports an impossible `0.02 ns`! Why?",
      },
      answer: {
        bn: "**Dead Code Elimination (DCE)!** রিলিজ মোডে JIT কম্পাইলার দেখতে পায় `total` ভেরিয়েবলটি কোথাও রিটার্ন বা ব্যবহৃত হয়নি এবং লুপের কোনো সাইড-ইফেক্ট নেই—তাই JIT পুরো লুপটিই মেশিন কোড থেকে মুছে দিয়ে খালি `ret` নির্দেশ চালায়! সমাধান: সবসময় হিসাবকৃত মান **রিটার্ন করো** (`public int SumWithSpan() => total;`) অথবা `BenchmarkDotNet.Engines.Consumer` ব্যবহার করো।",
        en: "**Dead Code Elimination (DCE)!** The Release JIT proves `total` is never observed and has no side effects, so it deletes the entire loop and executes an empty return! Fix: always **return** the computed value (or pass it to `Consumer.Consume(...)`).",
      },
    },
    visualizerId: "big-o",
    visualizerIntro: {
      bn: "নিচের কমপ্লেক্সিটি ও স্কেলিং ভিজ্যুয়ালাইজারে ইনপুট সাইজ বাড়ার সাথে সাথে অপারেশন খরচ কীভাবে বাড়ে তা দেখো—এবং মনে রাখো, বাস্তব .NET পারফরম্যান্সে Big-O এর পাশাপাশি **প্রতি অপারেশনে Allocation বাইট** ও **GC চাপ** সমান গুরুত্বপূর্ণ!",
      en: "Inspect how operation cost scales with input size below—and remember that in real .NET systems, both Big-O growth and **per-operation heap allocations** drive P99 latency.",
    },
    codeExample: {
      title: {
        bn: "`BenchmarkDotNet` (`[MemoryDiagnoser]`) — `string.Split` বনাম Zero-Allocation `ReadOnlySpan<char>` পার্সিং",
        en: "`BenchmarkDotNet` (`[MemoryDiagnoser]`) — `string.Split` vs. Zero-Allocation `ReadOnlySpan<char>` Parsing",
      },
      description: {
        bn: "একটি বাস্তব `BenchmarkDotNet` স্যুট যা CSV লাইন পার্সিংয়ে সাধারণ `string.Split` বনাম `ReadOnlySpan<char>`-এর ল্যাটেন্সি, Gen0 কালেকশন এবং অ্যালোকেটেড বাইট পরিমাপ করে (DCE-নিরাপদ, `[Params]` ও `[Benchmark(Baseline = true)]` সহ)।",
        en: "A real `BenchmarkDotNet` suite comparing naive `string.Split` against zero-allocation `ReadOnlySpan<char>` CSV parsing with `[MemoryDiagnoser]`, `[Params]`, `StatisticColumn.P95`, and DCE-safe return values.",
      },
      c: {
        code: `// This lesson focuses on BenchmarkDotNet and .NET CLI diagnostics (dotnet-counters, dotnet-trace, dotnet-gcdump).
// In C, equivalent tools include Google Benchmark, perf stat/record, and Valgrind Massif.
#include <stdio.h>
int main(void) {
    printf("Open the C# tab for the full BenchmarkDotNet + MemoryDiagnoser example.\\n");
    return 0;
}`,
        note: {
          bn: "এই লেসনটি .NET ডায়াগনস্টিক ও প্রোফাইলিং-কেন্দ্রিক (`csharp-only` মোডে C ট্যাব লুকানো থাকে)।",
          en: "This lesson focuses on .NET diagnostics and profiling (hidden under `csharp-only` mode).",
        },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `// This lesson focuses on BenchmarkDotNet and .NET CLI diagnostics (dotnet-counters, dotnet-trace, dotnet-gcdump).
// In Rust, criterion.rs, cargo-flamegraph, and dhat/heaptrack cover equivalent benchmarking and profiling.
fn main() {
    println!("Open the C# tab for the full BenchmarkDotNet + MemoryDiagnoser example.");
}`,
        note: {
          bn: "এই লেসনটি .NET ডায়াগনস্টিক ও প্রোফাইলিং-কেন্দ্রিক (`csharp-only` মোডে Rust ট্যাব লুকানো থাকে)।",
          en: "This lesson focuses on .NET diagnostics and profiling (hidden under `csharp-only` mode).",
        },
        runCmd: "rustc note.rs && ./note",
      },
      csharp: {
        code: `using BenchmarkDotNet.Attributes;
using BenchmarkDotNet.Columns;
using BenchmarkDotNet.Running;

// Run ALWAYS in Release mode: dotnet run -c Release
BenchmarkRunner.Run<CsvSumBenchmarks>();

[MemoryDiagnoser]
[RankColumn]
[Config(typeof(BenchConfig))]
public class CsvSumBenchmarks
{
    private string _csvLine = string.Empty;

    [Params(10, 100)]
    public int FieldCount { get; set; }

    [GlobalSetup]
    public void Setup()
    {
        _csvLine = string.Join(',', Enumerable.Range(1, FieldCount));
    }

    [Benchmark(Baseline = true)]
    public int SplitAndLinq()
    {
        // Allocates string[] + N substrings + LINQ iterator overhead
        return _csvLine.Split(',').Select(int.Parse).Sum();
    }

    [Benchmark]
    public int SpanManualParse()
    {
        // Zero heap allocations!
        ReadOnlySpan<char> remaining = _csvLine.AsSpan();
        int sum = 0;

        while (!remaining.IsEmpty)
        {
            int comma = remaining.IndexOf(',');
            ReadOnlySpan<char> slice = comma < 0 ? remaining : remaining[..comma];
            sum += int.Parse(slice);
            remaining = comma < 0 ? ReadOnlySpan<char>.Empty : remaining[(comma + 1)..];
        }

        return sum; // Returning result prevents Dead Code Elimination (DCE)!
    }
}

public sealed class BenchConfig : BenchmarkDotNet.Configs.ManualConfig
{
    public BenchConfig()
    {
        AddColumn(StatisticColumn.P95);
    }
}`,
        note: {
          bn: "প্যাকেজ: `dotnet add package BenchmarkDotNet`। সবসময় **`dotnet run -c Release`** দিয়ে রান করবে (`Debug` মোডে BenchmarkDotNet নিজেই সতর্ক করে ও থামিয়ে দেয়)। `FieldCount=100`-এ `SplitAndLinq` ~৩.৫ KB অ্যালোকেট করে, আর `SpanManualParse` করে **0 B**!",
          en: "Install with `dotnet add package BenchmarkDotNet` and ALWAYS execute with **`dotnet run -c Release`**. At `FieldCount=100`, `SplitAndLinq` allocates ~3.5 KB per call while `SpanManualParse` allocates **0 B**.",
        },
        runCmd: "dotnet run -c Release",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "`BenchmarkDotNet` + `[MemoryDiagnoser]` ছাড়া মাইক্রো-অপ্টিমাইজেশন নয়", en: "Never Micro-Optimize Without `BenchmarkDotNet` + `[MemoryDiagnoser]`" },
        detail: {
          bn: "সবসময় `-c Release`-এ রান করো, মান রিটার্ন করে DCE এড়াও, `[Params]` দিয়ে কনস্ট্যান্ট-ফোল্ডিং ঠেকাও, এবং Mean-এর সাথে `Allocated` বাইট ও Gen0 কালেকশন দেখো।",
          en: "Always run in `-c Release`, return results to defeat DCE, use `[Params]` to prevent constant folding, and compare `Allocated` bytes + Gen0 alongside Mean/P95.",
        },
      },
      {
        title: { bn: "লাইভ ইনসিডেন্টে প্রথম টুল: `dotnet-counters`", en: "`dotnet-counters` Is Your First Responder in Production" },
        detail: {
          bn: "`% Time in GC`, `Allocation Rate`, `GC Heap Size`, এবং `ThreadPool Queue Length` দেখে ৬০ সেকেন্ডেই বোঝা যায় সমস্যাটি CPU, মেমোরি, নাকি থ্রেডপুলের।",
          en: "Watching `% Time in GC`, `Allocation Rate`, `GC Heap Size`, and `ThreadPool Queue Length` isolates CPU vs. GC vs. ThreadPool bottlenecks within a minute.",
        },
      },
      {
        title: { bn: "CPU হটস্পট ধরতে `dotnet-trace` ফ্লেমগ্রাফ", en: "`dotnet-trace` Flamegraphs Expose Exact CPU Hotspots" },
        detail: {
          bn: "`dotnet-trace collect -p <pid> --format Speedscope` প্রোডাকশনে লো-ওভারহেড EventPipe স্যাম্পলিং করে ফ্লেমগ্রাফ দেয়—যেখান থেকে কোন ফাংশন সবচেয়ে বেশি CPU খাচ্ছে তা চোখে দেখা যায়।",
          en: "`dotnet-trace collect -p <pid> --format Speedscope` captures low-overhead EventPipe CPU samples viewable as interactive flamegraphs.",
        },
      },
      {
        title: { bn: "লিক হান্টিংয়ে `dotnet-gcdump` (হালকা ও PII-মুক্ত) বনাম `dotnet-dump` (পূর্ণ ফরেনসিক)", en: "`dotnet-gcdump` (Lightweight, PII-Safe) vs. `dotnet-dump` (Full Forensics)" },
        detail: {
          bn: "প্রোডাকশন মেমোরি লিকে প্রথমে ২-৩টি `dotnet-gcdump` নিয়ে তুলনা করো কোন টাইপের ইনস্ট্যান্স বাড়ছে। ডেডলক (`syncblk`) বা এক্সাক্ট ডেটা দেখতে `dotnet-dump analyze`-এ `dumpheap -stat` ও `gcroot` চালাও।",
          en: "Diff two `dotnet-gcdump` snapshots taken 5 minutes apart to spot leaking types safely without dumping secrets; escalate to `dotnet-dump analyze` (`dumpheap -stat`, `gcroot`, `syncblk`) for deep forensics.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "মাইক্রো-বেঞ্চমার্কিং", en: "Micro-Benchmarking" },
        c: { bn: "Google Benchmark (ম্যানুয়াল হিপ ট্র্যাকিং)", en: "Google Benchmark (manual heap tracking)" },
        rust: { bn: "`criterion.rs` + `dhat` অ্যালোকেশন প্রোফাইলার", en: "`criterion.rs` + `dhat` allocation profiler" },
        csharp: { bn: "`BenchmarkDotNet` (`[MemoryDiagnoser]` বিল্ট-ইন GC+Alloc)", en: "`BenchmarkDotNet` (`[MemoryDiagnoser]` built-in GC+Alloc)" },
      },
      {
        label: { bn: "প্রোডাকশন লাইভ মেট্রিক্স ও ট্রেসিং", en: "Production Live Metrics & Tracing" },
        c: { bn: "`perf`, `eBPF`, `valgrind` (OS-নির্ভর)", en: "`perf`, `eBPF`, `valgrind` (OS-specific)" },
        rust: { bn: "`perf` / `cargo-flamegraph` / `tokio-console`", en: "`perf` / `cargo-flamegraph` / `tokio-console`" },
        csharp: { bn: "ক্রস-প্ল্যাটফর্ম `dotnet-counters` + `dotnet-trace` (EventPipe)", en: "Cross-platform `dotnet-counters` + `dotnet-trace` (EventPipe)" },
      },
      {
        label: { bn: "হিপ লিক বিশ্লেষণ", en: "Heap Leak Analysis" },
        c: { bn: "AddressSanitizer / Valgrind (উচ্চ ওভারহেড)", en: "AddressSanitizer / Valgrind (high overhead)" },
        rust: { bn: "`heaptrack` / `jemalloc` প্রোফাইলিং", en: "`heaptrack` / `jemalloc` profiling" },
        csharp: { bn: "`dotnet-gcdump` (PII-মুক্ত GC গ্রাফ) ও `dotnet-dump` (`gcroot`)", en: "`dotnet-gcdump` (PII-free GC graph) & `dotnet-dump` (`gcroot`)" },
      },
    ],
    quiz: [
      {
        id: "dn-diag-q1",
        question: {
          bn: "`BenchmarkDotNet`-এ দুটি মেথড তুলনা করার সময় কোন কম্বিনেশনটি সবচেয়ে নির্ভরযোগ্য ও নির্ভুল ফলাফল দেয়?",
          en: "Which setup produces trustworthy, distortion-free results in `BenchmarkDotNet`?",
        },
        options: [
          { bn: "`Debug` মোডে রান করা এবং মেথড `void` রাখা", en: "Running in `Debug` mode with `void` benchmark methods" },
          { bn: "**`-c Release`** মোডে রান করা, **`[MemoryDiagnoser]`** যুক্ত করা, ইনপুট ফিল্ড/`[Params]` থেকে নেওয়া, এবং হিসাবকৃত ফলাফল **রিটার্ন করা** (DCE ঠেকাতে)", en: "Running in **`-c Release`**, adding **`[MemoryDiagnoser]`**, feeding inputs via fields/`[Params]`, and **returning** computed values to prevent DCE" },
          { bn: "প্রতিটি মেথডের ভেতরে `Console.WriteLine` কল করা", en: "Calling `Console.WriteLine` inside every benchmark iteration" },
          { bn: "বেঞ্চমার্ক শুরুতে `Thread.Sleep(1000)` যোগ করা", en: "Adding `Thread.Sleep(1000)` inside each benchmark method" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`Release` মোড ছাড়া JIT অপ্টিমাইজেশন চলে না; রিটার্ন না করলে DCE কোড মুছে দেয়; আর কনস্ট্যান্ট লিটারাল দিলে JIT কম্পাইল-টাইমেই উত্তর বসিয়ে (constant folding) মিথ্যা ০.১ns দেখায়!",
          en: "Without `-c Release`, JIT optimizations are off; without returning values, DCE deletes your code; without fields/`[Params]`, constant folding precomputes answers at JIT time.",
        },
      },
      {
        id: "dn-diag-q2",
        question: {
          bn: "একটি প্রোডাকশন Linux কন্টেইনারে `dotnet-counters monitor` চালিয়ে দেখলে `Allocation Rate = 420 MB/sec`, `% Time in GC = 34%`, এবং `Gen 0 GC Count` প্রতি সেকেন্ডে ৮০+ বার বাড়ছে। এর অর্থ কী?",
          en: "In a live Linux container, `dotnet-counters monitor` shows `Allocation Rate = 420 MB/sec`, `% Time in GC = 34%`, and `Gen 0 GC Count` climbing by 80+/sec. What does this tell you?",
        },
        options: [
          { bn: "ডেটাবেস কানেকশন স্ট্রিং ভুল", en: "The database connection string is invalid" },
          { bn: "কোনো হট পাথে প্রচুর ক্ষণস্থায়ী অবজেক্ট অ্যালোকেট হচ্ছে (যেমন স্ট্রিং কনক্যাটেনেশন, বড় `byte[]` কপি বা LINQ ক্লোজার), ফলে CPU-এর এক-তৃতীয়াংশ সময় শুধু গার্বেজ কালেকশনেই নষ্ট হচ্ছে", en: "A hot path is churning massive short-lived allocations (e.g., string splits, unpooled buffers, boxing), burning a third of CPU time in GC pauses" },
          { bn: "এটি একটি পার্মানেন্ট Gen2 মেমোরি লিক (কখনো GC হচ্ছে না)", en: "It is a permanent Gen2 leak where GC never runs" },
          { bn: "মেশিনে CPU কোর খুব বেশি", en: "The machine has too many CPU cores" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "৪২০ MB/sec অ্যালোকেশন ও ৩৪% GC টাইম মানেই হট পাথে প্রচুর অপ্রয়োজনীয় অ্যালোকেশন চলছে। এর পরের ধাপ হলো `dotnet-trace` দিয়ে অ্যালোকেশন টিক/CPU হটস্পট ধরে `Span<T>`, `ArrayPool<T>` বা `StringBuilder` দিয়ে তা কমানো।",
          en: "Sky-high allocation rate + 34% GC time means allocation churn is starving application throughput. Next step: capture a `dotnet-trace` allocation/CPU profile and eliminate allocations with `Span<T>` or `ArrayPool<T>`.",
        },
      },
      {
        id: "dn-diag-q3",
        question: {
          bn: "প্রোডাকশন ফিনটেক API-তে সন্দেহজনক মেমোরি লিক তদন্ত করতে গিয়ে তুমি প্রথমে পূর্ণাঙ্গ `dotnet-dump` না নিয়ে **`dotnet-gcdump`** কেন বেছে নেবে?",
          en: "When investigating a suspected memory leak in a production FinTech API, why should you collect **`dotnet-gcdump`** before taking a full **`dotnet-dump`**?",
        },
        options: [
          { bn: "`dotnet-gcdump` শুধুমাত্র টাইপ, সাইজ ও GC রেফারেন্স গ্রাফ সংগ্রহ করে—ফাইল সাইজ অনেক ছোট (MB, GB নয়), প্রসেস পজ কম, এবং এতে ইউজারের পাসওয়ার্ড/টোকেনের মতো raw মেমোরি/PII বাইট থাকে না", en: "`dotnet-gcdump` captures only types, sizes, and the GC reference graph—tiny files (MBs vs. GBs), minimal pause, and it excludes raw memory/PII strings like tokens or passwords" },
          { bn: "`dotnet-gcdump` মেমোরি লিক স্বয়ংক্রিয়ভাবে ফিক্স করে দেয়", en: "`dotnet-gcdump` automatically patches memory leaks" },
          { bn: "`dotnet-dump` Linux-এ চলে না", en: "`dotnet-dump` does not run on Linux" },
          { bn: "`dotnet-gcdump` সব থ্রেডের ডেডলক লক-টেবিল দেখায়", en: "`dotnet-gcdump` dumps native thread stacks and monitor sync blocks" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "পূর্ণাঙ্গ ডাম্প কয়েক গিগাবাইট হতে পারে এবং তাতে ক্রেডিট কার্ড নম্বর, JWT বা পাসওয়ার্ডের প্লেইনটেক্সট স্ট্রিং থেকে যায়। `dotnet-gcdump` নিরাপদ ও হালকা—৮০% লিক এতেই ধরা পড়ে!",
          en: "Full memory dumps can be multi-gigabyte and contain raw secrets/PII in heap strings. `dotnet-gcdump` is fast, small, compliance-friendly, and solves most leaks via type + reference-root analysis.",
        },
      },
      {
        id: "dn-diag-q4",
        question: {
          bn: "`dotnet-dump analyze` শেলের ভেতরে একটি ক্রমাগত বাড়তে থাকা `OrderSession` টাইপের অবজেক্ট কেন গার্বেজ কালেক্ট হচ্ছে না তা বের করতে কোন দুটি কমান্ডের ক্রম সবচেয়ে কার্যকর?",
          en: "Inside `dotnet-dump analyze`, which two-command workflow identifies **why** leaking `OrderSession` instances are not being garbage collected?",
        },
        options: [
          { bn: "`dumpheap -type OrderSession` দিয়ে অবজেক্ট অ্যাড্রেস বের করে, তারপর **`gcroot <address>`** চালিয়ে কোন স্ট্যাটিক ফিল্ড বা ইভেন্ট হ্যান্ডলার তাকে ধরে রেখেছে তা দেখা", en: "Run `dumpheap -type OrderSession` to find instance addresses, then **`gcroot <address>`** to trace the retention chain back to a static field, cache, or event handler" },
          { bn: "`dotnet build` তারপর `dotnet test`", en: "Run `dotnet build` followed by `dotnet test`" },
          { bn: "`eeversion` তারপর `exit`", en: "Run `eeversion` followed by `exit`" },
          { bn: "`clrthreads` চালিয়ে সব থ্রেড ডিলিট করা", en: "Run `clrthreads` to kill threads" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "`dumpheap -stat` -> `dumpheap -type <Type>` -> `gcroot <addr>` হলো ক্লাসিক .NET লিক ফরেনসিক চেইন। `gcroot` ঠিক সেই রুট রেফারেন্স (যেমন static `Dictionary` বা আন-সাবস্ক্রাইবড ইভেন্ট) দেখিয়ে দেয় যা GC-কে অবজেক্টটি মুছতে দিচ্ছে না।",
          en: "`dumpheap -stat` finds growing types, `dumpheap -type` lists concrete object addresses, and `gcroot <addr>` exposes the exact retention path keeping those objects alive.",
        },
      },
      {
        id: "dn-diag-q5",
        question: {
          bn: "`dotnet-trace collect -p <pid> --format Speedscope` দিয়ে পাওয়া ফ্লেমগ্রাফে (Left Heavy ভিউ) একটি বারের **প্রস্থ (width)** কী নির্দেশ করে?",
          en: "In a CPU flamegraph generated via `dotnet-trace collect -p <pid> --format Speedscope`, what does the horizontal **width** of a bar represent?",
        },
        options: [
          { bn: "ফাংশনটির সোর্স কোডের লাইন সংখ্যা", en: "The number of lines of code in that method" },
          { bn: "মোট সংগৃহীত CPU স্যাম্পলের কত শতাংশ সময় ওই মেথড (এবং তার চাইল্ড কলগুলো) স্ট্যাকে ছিল—চওড়া সমতল শীর্ষ (wide plateau) মানেই সরাসরি CPU হটস্পট", en: "The proportion of total sampled CPU time spent in that method (and its callees)—a wide flat top (plateau) pinpoints direct self-time CPU hotspots" },
          { bn: "মেথডটির রিটার্ন টাইপের বাইট সাইজ", en: "The byte size of the method's return type" },
          { bn: "মেথডটি কতবার কম্পাইল হয়েছে", en: "How many times the method was compiled" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "ফ্লেমগ্রাফে উচ্চতা হলো কল-স্ট্যাকের গভীরতা, আর প্রস্থ হলো স্যাম্পলকৃত সময়ের অনুপাত। যে মেথডের ওপরে আর চাইল্ড বার নেই অথচ চওড়া হয়ে আছে (wide plateau), সেটিই সরাসরি CPU পোড়াচ্ছে!",
          en: "Height is call-stack depth; width is fraction of sampled CPU time. Look for wide plateaus (self time) near the top of stacks to find the exact functions burning CPU.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Investigate performance counters with dotnet-counters",
        author: "Microsoft Learn",
        section: { bn: "Live monitoring of System.Runtime GC, allocation rate & ThreadPool metrics", en: "Live monitoring of System.Runtime GC, allocation rate & ThreadPool metrics" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/core/diagnostics/dotnet-counters",
      },
      {
        title: "Performance tracing with dotnet-trace",
        author: "Microsoft Learn",
        section: { bn: "Collecting EventPipe traces and generating Speedscope CPU flamegraphs", en: "Collecting EventPipe traces and generating Speedscope CPU flamegraphs" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/core/diagnostics/dotnet-trace",
      },
      {
        title: "Debug a memory leak in .NET (dotnet-gcdump & dotnet-dump)",
        author: "Microsoft Learn",
        section: { bn: "Step-by-step leak investigation with gcdump, dumpheap -stat, and gcroot", en: "Step-by-step leak investigation with gcdump, dumpheap -stat, and gcroot" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/core/diagnostics/debug-memory-leak",
      },
      {
        title: "Pro .NET Memory Management, 2nd Edition",
        author: "Konrad Kokosa, Christophe Nasarre & Kevin Gosse",
        section: { bn: "Measuring memory, BenchmarkDotNet MemoryDiagnoser & diagnosing production leaks", en: "Measuring memory, BenchmarkDotNet MemoryDiagnoser & diagnosing production leaks" },
        isFree: false,
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: ".NET পারফরম্যান্স ও ডায়াগনস্টিকের ৫টি অপরিহার্য কনসেপ্ট",
          en: "5 Essential .NET Diagnostics & Profiling Concepts",
        },
        intro: {
          bn: "প্রোফাইলার চালানো বা বেঞ্চমার্ক টেবিল পড়ার আগে এই ৫টি টার্ম একদম পরিষ্কার করে নাও।",
          en: "Master these five terms so you can read BenchmarkDotNet tables, flamegraphs, and heap dumps fluently.",
        },
        terms: [
          {
            term: "Dead Code Elimination (DCE)",
            meaning: {
              bn: "রিটার্ন ভ্যালু বা সাইড-ইফেক্ট না থাকলে Release JIT পুরো গণনা মুছে ফেলে—বেঞ্চমার্কে মিথ্যা ০ns ফলাফল দেয়।",
              en: "JIT optimization that deletes computations whose results are unused—producing fake ~0ns benchmarks.",
            },
          },
          {
            term: "[MemoryDiagnoser]",
            meaning: {
              bn: "`BenchmarkDotNet` অ্যাট্রিবিউট যা প্রতিটি মেথডের `Gen0`/`Gen1`/`Gen2` এবং `Allocated` বাইট পরিমাপ করে।",
              en: "`BenchmarkDotNet` attribute reporting per-operation `Gen0`/`Gen1`/`Gen2` GC counts and exact `Allocated` bytes.",
            },
          },
          {
            term: "EventPipe (`dotnet-trace`)",
            meaning: {
              bn: ".NET রানটাইমের বিল্ট-ইন ক্রস-প্ল্যাটফর্ম ডায়াগনস্টিক পাইপ, যা Linux/Windows-এ কোনো এজেন্ট ছাড়াই CPU ও GC ইভেন্ট স্ট্রিম করে।",
              en: "Built-in cross-platform .NET runtime tracing channel streaming CPU samples and runtime events without external agents.",
            },
          },
          {
            term: "GC Root (`gcroot`)",
            meaning: {
              bn: "স্ট্যাটিক ফিল্ড, অ্যাক্টিভ থ্রেড স্ট্যাক বা `GCHandle`-এর মতো মূল রেফারেন্স যা কোনো অবজেক্টকে গার্বেজ কালেক্টর থেকে জীবিত রাখে।",
              en: "A root reference (static field, active stack frame, `GCHandle`) keeping an object graph alive and preventing collection.",
            },
          },
          {
            term: "Allocation Rate vs. Heap Leak",
            meaning: {
              bn: "হাই `Allocation Rate` + স্থিতিশীল হিপ মানে ক্ষণস্থায়ী চার্নিং (Gen0); আর প্রতিটি Gen2 GC-এর পরও হিপ সাইজ বাড়তে থাকা মানেই মেমোরি লিক!",
              en: "High allocation rate with flat heap = transient Gen0 churn; heap growing monotonically after Gen2 GCs = true memory leak.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "অদক্ষ পদ্ধতি: `Stopwatch` লুপ দিয়ে কোল্ড JIT ও `Debug` বিল্ড মাপা",
          en: "Anti-Pattern: Benchmarking with a Naive `Stopwatch` Loop (Cold JIT + GC Noise)",
        },
        intro: {
          bn: "হাতে `Stopwatch` চালিয়ে অনেকেই ভুল সিদ্ধান্ত নেয়: প্রথম রানটিতে Tier-0 JIT কম্পাইলেশন সময় ঢুকে পড়ে, ফলে যে মেথডটি আগে চলে সেটিই অন্যায়ভাবে স্লো দেখায়!",
          en: "A naive `Stopwatch` loop measures Tier-0 JIT compilation overhead on the first method and reports misleading ratios.",
        },
        lang: "csharp",
        code: `using System.Diagnostics;

string payload = string.Join(',', Enumerable.Range(1, 50));

// BUG: No warm-up, no GC isolation, single pass includes JIT compilation time!
var sw1 = Stopwatch.StartNew();
int a = payload.Split(',').Select(int.Parse).Sum();
sw1.Stop();

var sw2 = Stopwatch.StartNew();
int b = payload.Split(',').Select(int.Parse).Sum();
sw2.Stop();

Console.WriteLine($"First call (cold JIT):  {sw1.Elapsed.TotalMicroseconds:F1} us | sum={a}");
Console.WriteLine($"Second call (warm JIT): {sw2.Elapsed.TotalMicroseconds:F1} us | sum={b}");`,
        output: `First call (cold JIT):  1842.6 us | sum=1275
Second call (warm JIT): 14.3 us | sum=1275`,
        whyItFailed: [
          {
            bn: "একই মেথড দুবার চালানো সত্ত্বেও প্রথমটি **১২৮ গুণ স্লো** দেখালো শুধু প্রথমবার JIT ও মেটাডেটা লোডিংয়ের কারণে!",
            en: "The exact same code appeared **128x slower** on call #1 purely due to JIT compilation and first-use initialization!",
          },
          {
            bn: "তদুপরি `Stopwatch` কখনোই বলে না কোন ভার্সনটি কত বাইট হিপ অ্যালোকেট করেছে বা Gen0/Gen2 চাপ তৈরি করেছে। তাই নির্ভরযোগ্য তুলনায় সবসময় `BenchmarkDotNet` ব্যবহার করো।",
            en: "A `Stopwatch` also hides heap allocations and GC pause artifacts. Always use `BenchmarkDotNet` with `[MemoryDiagnoser]` for real decisions.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: `BenchmarkDotNet` আউটপুট পড়া — Mean, Ratio, P95 ও `Allocated`",
            en: "Step 1: Reading `BenchmarkDotNet` Tables — Mean, Ratio, P95 & `Allocated`",
          },
          explain: {
            bn: "`GC.GetAllocatedBytesForCurrentThread()` দিয়ে নিজের চোখে দেখো কেন `[MemoryDiagnoser]` একটি লুপের অ্যালোকেশন পার্থক্য এত স্পষ্ট করে ধরে ফেলে।",
            en: "Use `GC.GetAllocatedBytesForCurrentThread()` to preview the exact allocation delta that `[MemoryDiagnoser]` tracks across `string.Split` vs. `Span<char>`.",
          },
          lang: "csharp",
          code: `string line = string.Join(',', Enumerable.Range(1, 50));

// Warm up both methods before measuring allocations
_ = SumSplit(line);
_ = SumSpan(line);

long beforeSplit = GC.GetAllocatedBytesForCurrentThread();
int r1 = SumSplit(line);
long allocSplit = GC.GetAllocatedBytesForCurrentThread() - beforeSplit;

long beforeSpan = GC.GetAllocatedBytesForCurrentThread();
int r2 = SumSpan(line);
long allocSpan = GC.GetAllocatedBytesForCurrentThread() - beforeSpan;

Console.WriteLine($"Split+LINQ -> sum={r1}, allocated={allocSplit} B");
Console.WriteLine($"Span<char> -> sum={r2}, allocated={allocSpan} B");

static int SumSplit(string s) => s.Split(',').Select(int.Parse).Sum();

static int SumSpan(string s)
{
    ReadOnlySpan<char> span = s.AsSpan();
    int total = 0;
    while (!span.IsEmpty)
    {
        int i = span.IndexOf(',');
        total += int.Parse(i < 0 ? span : span[..i]);
        span = i < 0 ? ReadOnlySpan<char>.Empty : span[(i + 1)..];
    }
    return total;
}`,
          output: `Split+LINQ -> sum=1275, allocated=1848 B
Span<char> -> sum=1275, allocated=0 B`,
          breakdown: [
            {
              bn: "প্রতি সেকেন্ডে ১০০,০০০ রিকোয়েস্টে `1,848 B` মানেই **১৮৫ MB/sec** অপ্রয়োজনীয় গার্বেজ! `Span<char>` সেটিকে সোজা **0 B**-এ নামিয়ে আনে।",
              en: "At 100,000 requests/sec, `1,848 B` becomes **185 MB/sec** of GC churn; `Span<char>` drops it straight to **0 B**.",
            },
            {
              bn: "মাইক্রো-বেঞ্চমার্কে `BenchmarkDotNet` একই পরিমাপ হাজার হাজার ইটারেশনে চালিয়ে P95/P99 ও Gen0/1K অপারেশনসহ রিপোর্ট দেয়।",
              en: "`BenchmarkDotNet` scales this exact measurement across statistical iterations and prints Mean, P95, Gen0/1k ops, and Allocated columns.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: লাইভ প্রোডাকশন ভাইটালস — `dotnet-counters` CLI ওয়ার্কফ্লো",
            en: "Step 2: Live Production Vitals with `dotnet-counters`",
          },
          explain: {
            bn: "চলমান .NET প্রসেসে (Linux পড বা Windows সার্ভার) `dotnet-counters` ইনস্টল ও অ্যাটাচ করে কীভাবে লাইভ GC ও ThreadPool মেট্রিক্স দেখা যায় দেখো।",
            en: "Attach `dotnet-counters` to any running .NET process (including Linux containers) to stream live GC, allocation, and ThreadPool counters.",
          },
          lang: "csharp",
          code: `// CLI workflow (run from terminal or inside sidecar/container):
// 1) Install once:
//    dotnet tool install --global dotnet-counters
// 2) List running .NET PIDs:
//    dotnet-counters ps
// 3) Monitor Runtime + ASP.NET Core live (1s refresh):
//    dotnet-counters monitor -p 4812 --refresh-interval 1 ^
//      --counters System.Runtime,Microsoft.AspNetCore.Hosting

Console.WriteLine("Key counters to watch in dotnet-counters:");
Console.WriteLine("  - System.Runtime[time-in-gc]              (< 5% healthy, > 15% GC pressure)");
Console.WriteLine("  - System.Runtime[alloc-rate]              (bytes allocated per second)");
Console.WriteLine("  - System.Runtime[threadpool-queue-length] (0 healthy, sustained > 0 starvation)");
Console.WriteLine("  - System.Runtime[gen-2-gc-count]          (frequent Gen2 = LOH or leak)");`,
          output: `Key counters to watch in dotnet-counters:
  - System.Runtime[time-in-gc]              (< 5% healthy, > 15% GC pressure)
  - System.Runtime[alloc-rate]              (bytes allocated per second)
  - System.Runtime[threadpool-queue-length] (0 healthy, sustained > 0 starvation)
  - System.Runtime[gen-2-gc-count]          (frequent Gen2 = LOH or leak)`,
          breakdown: [
            {
              bn: "`dotnet-counters collect -p 4812 --format csv -o metrics.csv` দিয়ে লোড টেস্ট চলাকালীন পুরো টাইম-সিরিজ CSV হিসেবে সংরক্ষণ করে আগে-পরে তুলনা করা যায়।",
              en: "Use `dotnet-counters collect --format csv` during load tests to record before/after baselines for PR reviews.",
            },
            {
              bn: "`monitor-lock-contention-count` ক্রমাগত বাড়তে থাকলে বুঝবে কোনো শেয়ার্ড `lock`-এ থ্রেডগুলো জ্যাম লাগিয়ে দাঁড়িয়ে আছে।",
              en: "A rising `monitor-lock-contention-count` immediately exposes hot lock contention across worker threads.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: CPU ফ্লেমগ্রাফ ক্যাপচার — `dotnet-trace` (Speedscope)",
            en: "Step 3: Capturing CPU Flamegraphs with `dotnet-trace` (Speedscope)",
          },
          explain: {
            bn: "`dotnet-counters`-এ CPU বেশি বা ল্যাটেন্সি স্পাইক দেখলেই `dotnet-trace` দিয়ে ৩০ সেকেন্ডের ট্রেস নিয়ে Speedscope ফ্লেমগ্রাফে এক্সাক্ট দায়ী মেথড বের করো।",
            en: "When counters reveal high CPU, capture a 30-second `dotnet-trace` in Speedscope format and pinpoint the exact hot function.",
          },
          lang: "csharp",
          code: `// CLI workflow for CPU flamegraph:
// 1) Install:
//    dotnet tool install --global dotnet-trace
// 2) Capture 30 seconds of CPU samples in Speedscope JSON format:
//    dotnet-trace collect -p 4812 --duration 00:00:30 --format Speedscope -o cpu_profile.speedscope.json
// 3) For GC + Allocation hotspots, use the gc-verbose or cpu-sampling profile:
//    dotnet-trace collect -p 4812 --profile gc-collect --duration 00:00:30
// 4) Open cpu_profile.speedscope.json at https://www.speedscope.app (runs 100% locally in browser)

Console.WriteLine("Flamegraph reading rule:");
Console.WriteLine("  Left Heavy view -> widest top plateau = highest self-time CPU culprit.");`,
          output: `Flamegraph reading rule:
  Left Heavy view -> widest top plateau = highest self-time CPU culprit.`,
          breakdown: [
            {
              bn: "Speedscope (`speedscope.app`) পুরো ফাইলটি তোমার ব্রাউজারের লোকাল মেমোরিতেই রেন্ডার করে (কোনো সার্ভারে আপলোড হয় না), আর Windows-এ `.nettrace` সরাসরি Visual Studio বা PerfView-তেও খোলা যায়।",
              en: "`speedscope.app` parses traces locally in the browser; raw `.nettrace` files also open natively in Visual Studio and PerfView.",
            },
            {
              bn: "প্রোডাকশনে কখনোই ঘণ্টার পর ঘণ্টা ট্রেস চালু রেখো না—`--duration 00:00:30` সবসময় দিয়ে রাখো যাতে ডিস্ক ভরে না যায়।",
              en: "Always pass `--duration` (e.g., 30s) in production so trace files remain bounded and safe.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: প্রোডাকশন মেমোরি লিক হান্টিং — `dotnet-gcdump` ও `dotnet-dump`",
            en: "Step 4: Production Memory Leak Hunting with `dotnet-gcdump` & `dotnet-dump`",
          },
          explain: {
            bn: "একটি স্ট্যাটিক ইভেন্ট লিকের সিমুলেশন দেখো এবং কীভাবে `dotnet-gcdump` ও `dotnet-dump analyze` (`dumpheap -stat` + `gcroot`) দিয়ে সেই লিক ধরা পড়ে তা অনুসরণ করো।",
            en: "See a classic static event-handler leak in action and the exact `dotnet-gcdump` / `dotnet-dump` commands that uncover its `gcroot`.",
          },
          lang: "csharp",
          code: `// Simulated leak: short-lived subscribers forget to unsubscribe from a static event!
static class PriceBus
{
    public static event Action<decimal>? PriceUpdated;
    public static void Publish(decimal p) => PriceUpdated?.Invoke(p);
}

sealed class LeakyWidget
{
    private readonly byte[] _buffer = new byte[64 * 1024]; // 64 KB retained per leaked instance!
    public LeakyWidget() => PriceBus.PriceUpdated += OnPrice;
    private void OnPrice(decimal p) { _ = _buffer[0]; }
}

for (int i = 0; i < 50; i++)
    _ = new LeakyWidget(); // Unreachable locally, yet rooted by PriceBus.PriceUpdated!

GC.Collect();
GC.WaitForPendingFinalizers();
GC.Collect();

Console.WriteLine($"Managed heap after GC: {GC.GetTotalMemory(false) / 1024} KB (50 leaked widgets retained!)");
// Production investigation commands:
//   dotnet-gcdump collect -p <pid> -o snap1.gcdump
//   dotnet-gcdump report snap1.gcdump
//   dotnet-dump collect -p <pid> -o mem.dmp
//   dotnet-dump analyze mem.dmp  ->  dumpheap -stat  ->  dumpheap -type LeakyWidget  ->  gcroot <addr>`,
          output: `Managed heap after GC: 3580 KB (50 leaked widgets retained!)`,
          breakdown: [
            {
              bn: "২ বার `GC.Collect()` চালানোর পরও ৩.৫ MB মুক্ত হলো না—কারণ `PriceBus.PriceUpdated` স্ট্যাটিক ডেলিগেট প্রতিটি `LeakyWidget`-কে শক্ত রেফারেন্সে ধরে রেখেছে!",
              en: "Even after full GCs, 3.5 MB stays pinned because the static `PriceBus.PriceUpdated` multicast delegate roots every `LeakyWidget`.",
            },
            {
              bn: "`dotnet-gcdump collect` ৫ মিনিট পরপর দুটি স্ন্যাপশট (`snap1.gcdump`, `snap2.gcdump`) নিয়ে Visual Studio বা `dotnet-gcdump report`-এ ডিফ করলেই `LeakyWidget` ও তার প্যারেন্ট রুট `PriceBus` সাথে সাথে বেরিয়ে আসে।",
              en: "Diffing two `dotnet-gcdump` snapshots taken minutes apart immediately highlights `LeakyWidget` growth and points directly to `PriceBus` as its root.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: ".NET Diagnostics CLI কুইক চিটশিট",
          en: ".NET Diagnostics CLI Cheat Sheet",
        },
        items: [
          {
            symbol: "dotnet-counters monitor -p <pid>",
            context: { bn: "Live Runtime Metrics", en: "Live Runtime Metrics" },
            meaning: {
              bn: "GC % সময়, অ্যালোকেশন রেট, হিপ সাইজ ও ThreadPool কিউ রিয়েল-টাইমে দেখায়।",
              en: "Streams live GC %, allocation rate, heap sizes, and ThreadPool queue length.",
            },
          },
          {
            symbol: "dotnet-trace collect --format Speedscope",
            context: { bn: "CPU Flamegraph", en: "CPU Flamegraph" },
            meaning: {
              bn: "EventPipe দিয়ে CPU স্যাম্পল সংগ্রহ করে ফ্লেমগ্রাফ ফাইল তৈরি করে।",
              en: "Captures EventPipe CPU samples into a Speedscope flamegraph JSON file.",
            },
          },
          {
            symbol: "dotnet-gcdump collect -p <pid>",
            context: { bn: "Lightweight Heap Graph", en: "Lightweight Heap Graph" },
            meaning: {
              bn: "PII/স্ট্রিং ডেটা ছাড়াই হালকা GC রেফারেন্স গ্রাফ সংগ্রহ করে—প্রোডাকশন লিকের প্রথম পছন্দ।",
              en: "Captures a lightweight GC type/reference graph without raw PII bytes—first choice for prod leaks.",
            },
          },
          {
            symbol: "dotnet-dump analyze -> dumpheap -stat / gcroot",
            context: { bn: "Full Forensics", en: "Full Forensics" },
            meaning: {
              bn: "পূর্ণ প্রসেস ডাম্পে কোন টাইপ কত মেমোরি খাচ্ছে এবং কোন রুট তাকে আটকে রেখেছে তা নির্ণয় করে।",
              en: "Analyzes full dumps to list top heap types (`dumpheap -stat`) and retention roots (`gcroot`).",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "[MemoryDiagnoser]",
          type: "Attribute (BenchmarkDotNet)",
          value: "Adds Gen0, Gen1, Gen2, and Allocated columns",
          explanation: {
            bn: "শুধু গতি নয়, মেমোরি অ্যালোকেশনও মাপে—প্রোডাকশন স্কেলে ০ B অ্যালোকেশন প্রায়ই ক্ষুদ্র CPU লাভের চেয়ে বেশি মূল্যবান।",
            en: "Tracks heap allocations and GC generation counts alongside timing—zero allocations often matter more than nanoseconds at scale.",
          },
        },
        {
          expr: "[Benchmark(Baseline = true)]",
          type: "Attribute (BenchmarkDotNet)",
          value: "Sets Ratio = 1.00 reference row",
          explanation: {
            bn: "পুরনো ইমপ্লিমেন্টেশনকে `Baseline = true` করলে নতুন অপ্টিমাইজেশন কত গুণ দ্রুত (যেমন `Ratio = 0.18`, অর্থাৎ ৫.৫x দ্রুত) তা সরাসরি টেবিলে দেখায়।",
            en: "Marks the control method as Ratio `1.00` so optimized variants display exact speedup factors directly in the summary table.",
          },
        },
        {
          expr: "GC.GetAllocatedBytesForCurrentThread()",
          type: "long",
          value: "Cumulative bytes allocated on current thread",
          explanation: {
            bn: "ইউনিট টেস্টে জিরো-অ্যালোকেশন রিগ্রেশন চেক করতে এই লাইটওয়েট BCL API ব্যবহার করা যায়।",
            en: "Lightweight BCL API useful in unit tests to assert zero-allocation regressions on hot parsing routines.",
          },
        },
        {
          expr: "dotnet-dump analyze mem.dmp -> syncblk",
          type: "SOS Debugger Command",
          value: "Lists held Monitor locks & waiting threads",
          explanation: {
            bn: "প্রোডাকশনে ডেডলক হলে `syncblk` ও `clrthreads` একসাথে দেখালে কোন থ্রেড কোন লক ধরে বসে আছে তা পরিষ্কার বেরিয়ে আসে।",
            en: "During production hangs, `syncblk` paired with `clrthreads` exposes exactly which threads own or wait on Monitor locks.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "বেঞ্চমার্কিং ও প্রোফাইলিং-এর ৩টি ক্লাসিক ফাঁদ",
        en: "3 Classic Traps in Benchmarking & Profiling",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: `BenchmarkDotNet`-এ কনস্ট্যান্ট ফোল্ডিং ও Dead Code Elimination (DCE)",
            en: "Trap 1: Constant Folding & Dead Code Elimination (DCE) in `BenchmarkDotNet`",
          },
          severity: "perf",
          lang: "csharp",
          incorrectCode: `[Benchmark]
public void BadHashBenchmark()
{
    // BUG 1: Constant literal allows JIT constant folding!
    // BUG 2: void return lets JIT delete the unused result (DCE)!
    int hash = "hello-world".GetHashCode();
}`,
          errorOutput: `| Method           | Mean     | Ratio |
| BadHashBenchmark | 0.012 ns |  0.00 |  <-- Bogus! JIT deleted the work!`,
          correctCode: `private string _input = string.Empty;

[GlobalSetup]
public void Setup() => _input = new string('a', 64);

[Benchmark]
public int GoodHashBenchmark()
{
    // Instance field prevents constant folding; return value defeats DCE!
    return _input.GetHashCode();
}`,
          explanation: {
            bn: "কোনো বেঞ্চমার্কের Mean যদি ১ ন্যানোসেকেন্ডের নিচে (`0.01 ns`) দেখায়, ৯৯% ক্ষেত্রে JIT তোমার কোডটি মুছে ফেলেছে! সবসময় ইনপুট ফিল্ড/`[Params]` থেকে নাও এবং রেজাল্ট রিটার্ন করো।",
            en: "Sub-nanosecond timings (`0.01 ns`) almost always mean the JIT eliminated your benchmark. Store inputs in instance fields/`[Params]` and return every computed result.",
          },
        },
        {
          title: {
            bn: "Trap 2: `Debug` মোডে পারফরম্যান্স প্রোফাইলিং বা বেঞ্চমার্কিং করা",
            en: "Trap 2: Profiling or Benchmarking a `Debug` Build",
          },
          severity: "perf",
          lang: "csharp",
          incorrectCode: `// Running profiler against Debug build:
// dotnet run
// - Method inlining DISABLED
// - Bounds-check elimination DISABLED
// - Local variable lifetimes extended for debugger inspection`,
          errorOutput: `// BenchmarkDotNet warning:
// Assembly was built in DEBUG configuration! Results are invalid for production.`,
          correctCode: `// Always profile & benchmark optimized Release builds:
// dotnet run -c Release
// (Optional: keep PDB symbols in Release so flamegraphs show clean method names & line numbers)
// <DebugType>portable</DebugType>`,
          explanation: {
            bn: "`Debug` বিল্ডে JIT ইনলাইনিং ও বাউন্ড-চেক এলিমিনেশন বন্ধ রাখে, ফলে `Span<T>` বা ছোট হেল্পার মেথডের আসল গতি ১০x পর্যন্ত বিকৃত দেখায়। প্রোডাকশন বাস্তবতা জানতে সবসময় `-c Release`!",
            en: "`Debug` builds disable JIT inlining and loop optimizations, distorting hot-path costs by up to 10x. Always benchmark and profile `-c Release` builds (with portable PDBs for clean stack traces).",
          },
        },
        {
          title: {
            bn: "Trap 3: কন্টেইনারে ডায়াগনস্টিক পোর্ট বন্ধ বা `DOTNET_EnableDiagnostics=0` রেখে ইনসিডেন্টে অন্ধ হয়ে যাওয়া",
            en: "Trap 3: Disabling Diagnostics or Mounting No Writable Volume for Dumps in Containers",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `# Dockerfile anti-pattern:
ENV DOTNET_EnableDiagnostics=0
# Result: dotnet-counters, dotnet-trace, and dotnet-gcdump ALL fail to attach during an outage!`,
          errorOutput: `Cannot connect to diagnostics IPC port: [ERROR] Process 1 is not running compatible .NET diagnostics.`,
          correctCode: `# Production-ready container setup:
# 1) Keep diagnostics enabled (default = 1)
# 2) Ensure /tmp is writable (even with readOnlyRootFilesystem: true via emptyDir mount in Kubernetes)
# 3) Attach tools ephemerally via kubectl debug / sidecar sharing PID namespace + /tmp`,
          explanation: {
            bn: "Kubernetes-এ `readOnlyRootFilesystem: true` ব্যবহার করলে `/tmp`-এ একটি `emptyDir` ভলিউম মাউন্ট করো, নইলে .NET ডায়াগনস্টিক IPC সকেট তৈরি করতে পারবে না এবং আউটেজের সময় তুমি সম্পূর্ণ অন্ধ হয়ে যাবে!",
            en: "When running hardened read-only containers in Kubernetes, mount a writable `emptyDir` on `/tmp` so .NET can create its diagnostic IPC socket for ephemeral `kubectl debug` sidecars.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "প্রোডাকশন লিক ফরেনসিক: LOH ফ্র্যাগমেন্টেশন ও `dotnet-monitor` সাইডকার",
          en: "Production Forensics: LOH Fragmentation & Automated `dotnet-monitor` Sidecars",
        },
        intro: {
          bn: "ম্যানুয়ালি SSH করে কন্টেইনারে ঢোকা অনেক এন্টারপ্রাইজে নিষিদ্ধ—জেনে নাও কীভাবে অটোমেটেড ও সেফ প্রোডাকশন ডায়াগনস্টিকস সেটআপ করা হয়।",
          en: "In locked-down Kubernetes clusters where shell access is restricted, senior teams automate diagnostic capture safely.",
        },
        blocks: [
          {
            title: {
              bn: "১. Large Object Heap (LOH >= 85,000 bytes) স্পাইক চেনা",
              en: "1. Spotting Large Object Heap (LOH >= 85,000 bytes) Pressure",
            },
            body: {
              bn: "৮৫,০০০ বাইট বা তার বড় যেকোনো অ্যারে বা স্ট্রিং সরাসরি **LOH**-এ যায়, যা শুধু ব্যয়বহুল **Gen2 GC**-তেই কালেক্ট হয়। `dotnet-counters`-এ `loh-size` ও `gen-2-gc-count` একসাথে বাড়তে দেখলে `byte[]` বাফারগুলোর বদলে **`ArrayPool<byte>.Shared`** বা `RecyclableMemoryStream` ব্যবহার করো।",
              en: "Objects >= 85,000 bytes go straight to the LOH and are only reclaimed on expensive Gen2 GCs. If `dotnet-counters` shows rising `loh-size` and `gen-2-gc-count`, pool large buffers with `ArrayPool<byte>.Shared` or `RecyclableMemoryStream`.",
            },
          },
          {
            title: {
              bn: "২. অটোমেটেড ক্যাপচার — `dotnet-monitor`",
              en: "2. Automated Triggered Capture with `dotnet-monitor`",
            },
            body: {
              bn: "ভোর ৩টায় হঠাৎ CPU ৯৫% বা মেমোরি ৮৫% হলে মানুষের জেগে `dotnet-trace` চালানোর আগেই পড রিস্টার্ট হয়ে যেতে পারে! অফিসিয়াল **`dotnet-monitor`** সাইডকার থ্রেশহোল্ড-ভিত্তিক রুল (যেমন `CPU > 80% for 30s`) মিলে গেলেই স্বয়ংক্রিয়ভাবে `.nettrace` বা `.gcdump` তুলে Blob Storage/S3-এ পাঠিয়ে দেয়।",
              en: "When an incident happens at 3 AM before pods OOM-restart, Microsoft's **`dotnet-monitor`** sidecar can trigger automatic `.nettrace` or `.gcdump` capture on CPU/GC thresholds and egress artifacts to cloud storage.",
            },
          },
        ],
        checklist: [
          {
            bn: "পারফরম্যান্স পরিবর্তনের আগে-পরে `BenchmarkDotNet` (`-c Release`, `[MemoryDiagnoser]`) দিয়ে প্রমাণ সংগ্রহ করেছি।",
            en: "Verified before/after optimizations using `BenchmarkDotNet` in `-c Release` with `[MemoryDiagnoser]`.",
          },
          {
            bn: "সব বেঞ্চমার্কে রিটার্ন ভ্যালু/`Consumer` দিয়ে DCE এবং ফিল্ড/`[Params]` দিয়ে constant folding প্রতিরোধ করেছি।",
            en: "Prevented DCE (returning results) and constant folding (using fields/`[Params]`).",
          },
          {
            bn: "কন্টেইনারে `/tmp` রাইটেবল রেখেছি যাতে `dotnet-counters`, `dotnet-trace` ও `dotnet-gcdump` অ্যাটাচ করা যায়।",
            en: "Kept `/tmp` writable in containers so `dotnet-counters`, `dotnet-trace`, and `dotnet-gcdump` can attach.",
          },
          {
            bn: "মেমোরি লিক তদন্তে প্রথমে PII-মুক্ত `dotnet-gcdump` ডিফ করছি, প্রয়োজনে `dotnet-dump analyze` (`gcroot`) চালাচ্ছি।",
            en: "Started leak investigations with PII-free `dotnet-gcdump` diffs before escalating to full `dotnet-dump` + `gcroot`.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: জিরো-অ্যালোকেশন রিগ্রেশন টেস্ট + বেঞ্চমার্ক ডিজাইন",
          en: "Mini Challenge: Zero-Allocation Regression Check & Benchmark Design",
        },
        prompt: {
          bn: "একটি `BenchmarkDotNet` ক্লাস লেখো যা দুটি মেথড তুলনা করে: (১) `ConcatLoop` (`string` + `+=` দিয়ে ১০০টি আইটেম জোড়া লাগানো, `Baseline = true`), এবং (২) `StringBuilderPooled` (প্রি-সাইজড `StringBuilder` দিয়ে জোড়া লাগানো)। `[MemoryDiagnoser]` যোগ করো, `[Params(50, 200)]` রাখো, এবং উভয় মেথড থেকে `string` রিটার্ন করো যাতে DCE না ঘটে।",
          en: "Write a `BenchmarkDotNet` class comparing: (1) `ConcatLoop` (naive `+=` string concatenation, `Baseline = true`) vs. (2) `PreSizedStringBuilder` (pre-sized `StringBuilder`). Include `[MemoryDiagnoser]`, `[Params(50, 200)]`, and return the resulting `string` from both methods to avoid DCE.",
        },
        hint: {
          bn: "`[GlobalSetup]`-এ `string[] _parts` তৈরি করে রাখো; তারপর `ConcatLoop()` ও `PreSizedStringBuilder()`-এ `_parts` লুপ করে চূড়ান্ত `string` রিটার্ন করো।",
          en: "Populate `private string[] _parts` in `[GlobalSetup]`, then loop over `_parts` in both methods and return the final `string`.",
        },
        lang: "csharp",
        sampleSolution: `using System.Text;
using BenchmarkDotNet.Attributes;
using BenchmarkDotNet.Running;

BenchmarkRunner.Run<StringBuildBenchmarks>();

[MemoryDiagnoser]
public class StringBuildBenchmarks
{
    private string[] _parts = [];

    [Params(50, 200)]
    public int Count { get; set; }

    [GlobalSetup]
    public void Setup()
    {
        _parts = Enumerable.Range(0, Count).Select(i => $"item-{i};").ToArray();
    }

    [Benchmark(Baseline = true)]
    public string ConcatLoop()
    {
        string result = string.Empty;
        foreach (string p in _parts)
            result += p; // O(N^2) intermediate string allocations!
        return result;
    }

    [Benchmark]
    public string PreSizedStringBuilder()
    {
        var sb = new StringBuilder(Count * 10);
        foreach (string p in _parts)
            sb.Append(p);
        return sb.ToString();
    }
}`,
      },
      nextBridge: {
        text: {
          bn: "এখন তুমি সিঙ্গেল প্রসেসের ভেতরের প্রতিটি ন্যানোসেকেন্ড ও বাইট প্রোফাইল করতে পারো। **কিন্তু যখন একটি ইউজার রিকোয়েস্ট ৫টি মাইক্রোসার্ভিস ঘুরে আসে, আর ক্লাউডে মিলিসেকেন্ড কোল্ড-স্টার্ট ও ক্ষুদ্র মেমোরি ফুটপ্রিন্ট দরকার হয়—তখন কী করবে?** Tier 4-এর চূড়ান্ত অধ্যায়ে চলো শিখি **OpenTelemetry (Logs, Metrics, Distributed Traces)** এবং **Native AOT (`<PublishAot>true</PublishAot>`)**!",
          en: "You can now profile every nanosecond and byte inside a single process. **What when one request crosses 5 microservices and cloud budgets demand millisecond cold starts and tiny RAM footprints?** Let's finish Tier 4 with **OpenTelemetry (Logs, Metrics, Distributed Traces)** and **Native AOT (`<PublishAot>true</PublishAot>`)**!",
        },
        nextSlug: "dotnet-opentelemetry-native-aot",
        nextTitle: {
          bn: "OpenTelemetry অবজারভেবিলিটি ও Native AOT ডিপ্লয়মেন্ট",
          en: "OpenTelemetry Observability & Native AOT Deployment",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 31: OpenTelemetry Observability & Native AOT Deployment
  // =========================================================================
  {
    slug: "dotnet-opentelemetry-native-aot",
    stageId: 1,
    order: 31,
    csharpCurriculumTier: 4,
    codeMode: "csharp-only",
    title: {
      bn: "OpenTelemetry অবজারভেবিলিটি ও Native AOT (`<PublishAot>true</PublishAot>`)",
      en: "OpenTelemetry Observability & Native AOT (`<PublishAot>true</PublishAot>`)",
    },
    shortTitle: {
      bn: "OpenTelemetry & Native AOT",
      en: "OpenTelemetry & Native AOT",
    },
    summary: {
      bn: "**OpenTelemetry**-এর তিনটি স্তম্ভ—**`[LoggerMessage]`** সোর্স-জেন হাই-পারফ লগিং, **`System.Diagnostics.Metrics.Meter`** মেট্রিক্স, এবং **`ActivitySource`** + W3C **`traceparent`** ডিস্ট্রিবিউটেড ট্রেসিং—এবং **`<PublishAot>true</PublishAot>`** Native AOT (ট্রিমিং, রিফ্লেকশন/`System.Text.Json` `[JsonSerializable]` সোর্স জেনারেটর, ইনস্ট্যান্ট কোল্ড-স্টার্ট ও JIT বনাম Native AOT বনাম Rust/C তুলনা) আয়ত্ত করো।",
      en: "Master the three pillars of OpenTelemetry in .NET—source-generated `[LoggerMessage]` high-perf logging, `System.Diagnostics.Metrics.Meter` metrics, and `ActivitySource` + W3C `traceparent` distributed tracing—plus Native AOT (`<PublishAot>true</PublishAot>`: IL trimming, fixing reflection JSON traps with `[JsonSerializable]`, instant cold starts, and JIT vs. Native AOT vs. Rust/C tradeoffs).",
    },
    readMinutes: 24,
    difficulty: "Advanced",
    prerequisites: ["dotnet-diagnostics-profiling"],
    whyItMatters: {
      bn: "আধুনিক ক্লাউড-নেটিভ আর্কিটেকচারে দুটি দাবি এখন বাধ্যতামূলক: (১) **পূর্ণ অবজারভেবিলিটি**—কোন রিকোয়েস্ট কোন মাইক্রোসার্ভিসে গিয়ে কত মিলিসেকেন্ডে ফেইল করলো তা ভেন্ডর লক-ইন ছাড়াই **OpenTelemetry (OTLP)** দিয়ে দেখা, এবং (২) **আল্ট্রা-ফাস্ট কোল্ড স্টার্ট ও কম র‍্যাম**—সার্ভারলেস (AWS Lambda / Azure Functions), CLI টুল, ও ঘন Kubernetes ক্লাস্টারে **Native AOT** দিয়ে .NET অ্যাপকে C/Rust-এর মতো নেটিভ মেশিন কোডে চালানো!",
      en: "Modern cloud-native backends demand two superpowers: (1) **vendor-neutral observability** via **OpenTelemetry (OTLP)** so every request can be traced across microservices through correlated logs, metrics, and spans, and (2) **instant cold starts with tiny memory footprints** via **Native AOT**, letting .NET compete head-to-head with Go and Rust in serverless, CLI, and dense Kubernetes deployments.",
    },
    mentalModel: {
      heading: {
        bn: "ক্লাউড-নেটিভ .NET-এর দুই চূড়া: BCL-নেটিভ OpenTelemetry + জিরো-রিফ্লেকশন Native AOT",
        en: "Two Summits of Cloud-Native .NET: BCL-Native OpenTelemetry + Reflection-Free Native AOT",
      },
      paragraphs: [
        {
          bn: "**১. OpenTelemetry-এর ৩টি স্তম্ভ (.NET BCL-এ বিল্ট-ইন!):** অন্যান্য ইকোসিস্টেমের মতো থার্ড-পার্টি SDK-এর ওপর অ্যাপ লজিক নির্ভর করানোর দরকার নেই—.NET নিজেই OpenTelemetry স্ট্যান্ডার্ডকে BCL-এ অন্তর্ভুক্ত করেছে! **(ক) Logs:** `ILogger`-এর সাথে **`[LoggerMessage]`** সোর্স জেনারেটর ব্যবহার করলে টেমপ্লেট কম্পাইল-টাইমে প্রি-পার্সড হয়, `IsEnabled` গার্ড অটো-বসে, এবং ভ্যালু টাইপ বক্সিং হয় না। **(খ) Metrics:** `System.Diagnostics.Metrics.Meter` দিয়ে `Counter`, `Histogram` (ল্যাটেন্সি ডিস্ট্রিবিউশন), ও `ObservableGauge` মাপা হয়। **(গ) Distributed Traces:** `ActivitySource.StartActivity(...)` দিয়ে স্প্যান তৈরি হয় এবং `HttpClient` স্বয়ংক্রিয়ভাবে HTTP হেডারে W3C **`traceparent: 00-<trace-id>-<span-id>-01`** যোগ করে পরের সার্ভিসে পাঠিয়ে দেয়!",
          en: "**1. The Three Pillars of OpenTelemetry (Built Right Into the .NET BCL!):** Your domain code never takes a vendor dependency. **(a) Logs:** Pair `ILogger` with the **`[LoggerMessage]`** source generator for pre-parsed templates, zero boxing, and automatic `IsEnabled` guards. **(b) Metrics:** Instrument `Counter<T>`, `Histogram<T>`, and `ObservableGauge<T>` via `System.Diagnostics.Metrics.Meter`. **(c) Distributed Traces:** Start spans with `ActivitySource.StartActivity(...)`; `HttpClient` and ASP.NET Core automatically propagate W3C **`traceparent: 00-<trace-id>-<span-id>-01`** headers across service hops.",
        },
        {
          bn: "**২. Native AOT (`<PublishAot>true</PublishAot>`) কীভাবে কাজ করে:** সাধারণ .NET ডিপ্লয়মেন্টে IL বাইটকোড থাকে এবং রানটাইমে JIT কম্পাইলার তা মেশিন কোডে রূপান্তর করে। Native AOT প্রকাশের সময়ই (**ahead-of-time**) পুরো অ্যাপ এবং প্রয়োজনীয় রানটাইম অংশকে সিঙ্গেল প্ল্যাটফর্ম-নেটিভ মেশিন কোড বাইনারিতে কম্পাইল করে ফেলে এবং **IL Trimmer** অব্যবহৃত অ্যাসেম্বলি/মেথড ছেঁটে ফেলে। ফলে রানটাইমে কোনো JIT নেই—স্টার্টআপ সময় শত শত মিলিসেকেন্ড থেকে নেমে **~১০-৩০ মিলিসেকেন্ডে** আসে এবং মেমোরি ফুটপ্রিন্ট নাটকীয়ভাবে কমে!",
          en: "**2. How Native AOT (`<PublishAot>true</PublishAot>`) Works:** Standard .NET ships IL and runs a JIT compiler at startup. Native AOT compiles IL straight to native machine code at publish time while the **IL Trimmer** strips unreachable assemblies and types. With no JIT at runtime, cold starts drop from hundreds of milliseconds to **~10–30ms** with a fraction of the RAM footprint.",
        },
        {
          bn: "**৩. AOT-এর স্বর্ণনিয়ম — 'রিফ্লেকশন নয়, সোর্স জেনারেটর!':** ট্রিমিংয়ের পর রানটাইমে ডায়নামিক কোড জেন (`Reflection.Emit`, `dynamic`, বা রিফ্লেকশন-ভিত্তিক `JsonSerializer.Serialize(obj)`) আর কাজ করে না (কম্পাইলার **`IL2026`** / **`IL3050`** সতর্কতা দেয়)। এর আধুনিক সমাধান হলো .NET সোর্স জেনারেটর: JSON-এর জন্য **`[JsonSerializable(typeof(OrderDto))]`**, লগিংয়ের জন্য **`[LoggerMessage]`**, রেজেক্সের জন্য **`[GeneratedRegex]`**, এবং ASP.NET Core-এর জন্য **`WebApplication.CreateSlimBuilder(args)`** + Request Delegate Generator!",
          en: "**3. The Golden Rule of Native AOT — 'Source Generators Over Reflection':** Because trimming removes unused metadata and no JIT exists for `Reflection.Emit`, reflection-based `JsonSerializer.Serialize(obj)` breaks or warns (`IL2026`/`IL3050`). Replace runtime reflection with compile-time source generators: **`[JsonSerializable]`** for JSON, **`[LoggerMessage]`** for logging, **`[GeneratedRegex]`** for regex, and **`WebApplication.CreateSlimBuilder(args)`** for Minimal APIs.",
        },
      ],
      analogy: {
        bn: "**OpenTelemetry** হলো বিমানের ব্ল্যাক বক্স + রাডার কন্ট্রোল টাওয়ার: প্রতি সেকেন্ডের আল্টিটিউড (`Metrics`), ককপিট লগ (`Logs`), এবং এক বিমানবন্দর থেকে অন্য বিমানবন্দরে ফ্লাইটের পুরো রুট (`Distributed Trace` + `traceparent`) এক সূত্রে বাঁধা থাকে। আর **JIT বনাম Native AOT** হলো রেস্তোরাঁয় অর্ডার পাওয়ার পর শেফের লাইভ রান্না (`JIT` — একটু সময় লাগে, কিন্তু পরে আপনার পছন্দ বুঝে আরও নিখুঁত পিজিও অপ্টিমাইজেশন করে) বনাম আগে থেকেই ভ্যাকুয়াম-প্যাকড ইনস্ট্যান্ট রেডি-মিল (`Native AOT` — খুললেই ১০ মিলিসেকেন্ডে প্রস্তুত, জায়গাও কম লাগে)!",
        en: "**OpenTelemetry** is an airline's flight recorder + ATC radar: cockpit logs (`Logs`), instrument gauges (`Metrics`), and end-to-end flight path across airports (`Traces` linked by `traceparent`). Meanwhile, **JIT vs. Native AOT** is cooking to order (takes warm-up, adapts to peak dinner rush with PGO) versus a precision-packed ready meal (opens in 10ms with minimal kitchen footprint).",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: তুমি একটি ASP.NET Core Minimal API-তে `<PublishAot>true</PublishAot>` চালু করে `Results.Ok(new OrderDto(42, 199.50m))` রিটার্ন করলে—কোনো `JsonSerializerContext` রেজিস্টার না করেই। `dotnet publish -c Release` করার পর রান করলে কী ঘটবে?",
        en: "Predict first: you enable `<PublishAot>true</PublishAot>` on a Minimal API and return `Results.Ok(new OrderDto(42, 199.50m))` without registering a `JsonSerializerContext`. What happens when you publish and hit that endpoint?",
      },
      answer: {
        bn: "পাবলিশ করার সময়ই রোজলিন অ্যানালাইজার `IL2026` / `IL3050` সতর্কতা দেবে, এবং রানটাইমে **`InvalidOperationException: Reflection-based serialization has been disabled for this application`** ছুঁড়ে ক্র্যাশ করবে! কারণ Native AOT-এ রিফ্লেকশন JSON সেরিয়ালাইজার ডিফল্টভাবে বন্ধ থাকে—সমাধান হলো `[JsonSerializable(typeof(OrderDto))]` দিয়ে একটি `JsonSerializerContext` তৈরি করে `ConfigureHttpJsonOptions`-এ যুক্ত করা।",
        en: "Publish emits `IL2026`/`IL3050` warnings, and at runtime it throws **`InvalidOperationException: Reflection-based serialization has been disabled for this application`**! Native AOT disables reflection JSON by default—you must register a source-generated `[JsonSerializable]` `JsonSerializerContext` in `ConfigureHttpJsonOptions`.",
      },
    },
    visualizerId: "system-thinking",
    visualizerIntro: {
      bn: "নিচের সিস্টেম-থিংকিং ডায়াগ্রামে সার্ভিস নেটওয়ার্কের আন্তঃসম্পর্ক দেখো—এবং কল্পনা করো কীভাবে একটি W3C `traceparent` হেডার প্রতিটি হপ জুড়ে লগ, মেট্রিক্স ও স্প্যানকে একত্রে জুড়ে দেয়।",
      en: "Explore how services interconnect in the system diagram below, and picture a single W3C `traceparent` header stitching logs, metrics, and spans together across every hop.",
    },
    codeExample: {
      title: {
        bn: "AOT-রেডি .NET 8/9 Minimal API: OpenTelemetry (Logs + Metrics + Traces) ও `[JsonSerializable]` Source Generator",
        en: "AOT-Ready .NET 8/9 Minimal API: OpenTelemetry (Logs + Metrics + Traces) & `[JsonSerializable]` Source Generator",
      },
      description: {
        bn: "একটি পূর্ণাঙ্গ `<PublishAot>true</PublishAot>` কম্প্যাটিবল Minimal API: `CreateSlimBuilder`, `[JsonSerializable]` জিরো-রিফ্লেকশন JSON, `[LoggerMessage]` সোর্স-জেন লগিং, `Meter` মেট্রিক্স, `ActivitySource` কাস্টম স্প্যান, এবং `AddOpenTelemetry().UseOtlpExporter()`।",
        en: "A complete `<PublishAot>true</PublishAot>`-compatible Minimal API combining `CreateSlimBuilder`, `[JsonSerializable]` zero-reflection JSON, `[LoggerMessage]` source-generated logging, `Meter` metrics, `ActivitySource` spans, and `AddOpenTelemetry().UseOtlpExporter()`.",
      },
      c: {
        code: `// This lesson focuses on .NET OpenTelemetry (ILogger/Meter/ActivitySource) and Native AOT.
// In C, binaries are always AOT-compiled natively, while OTel requires opentelemetry-cpp/C bindings.
#include <stdio.h>
int main(void) {
    printf("Open the C# tab for the full AOT-ready OpenTelemetry Minimal API.\\n");
    return 0;
}`,
        note: {
          bn: "এই লেসনটি .NET OpenTelemetry ও Native AOT-কেন্দ্রিক (`csharp-only` মোডে C ট্যাব লুকানো থাকে)।",
          en: "This lesson focuses on .NET OpenTelemetry and Native AOT (hidden under `csharp-only` mode).",
        },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `// This lesson focuses on .NET OpenTelemetry (ILogger/Meter/ActivitySource) and Native AOT.
// In Rust, binaries compile natively via LLVM, and tracing + opentelemetry-otlp cover observability.
fn main() {
    println!("Open the C# tab for the full AOT-ready OpenTelemetry Minimal API.");
}`,
        note: {
          bn: "এই লেসনটি .NET OpenTelemetry ও Native AOT-কেন্দ্রিক (`csharp-only` মোডে Rust ট্যাব লুকানো থাকে)।",
          en: "This lesson focuses on .NET OpenTelemetry and Native AOT (hidden under `csharp-only` mode).",
        },
        runCmd: "rustc note.rs && ./note",
      },
      csharp: {
        code: `using System.Diagnostics;
using System.Diagnostics.Metrics;
using System.Text.Json.Serialization;
using OpenTelemetry;
using OpenTelemetry.Metrics;
using OpenTelemetry.Trace;

// In .csproj: <PublishAot>true</PublishAot>
var builder = WebApplication.CreateSlimBuilder(args);

// 1. Register source-generated JSON context (zero reflection -> Native AOT safe!)
builder.Services.ConfigureHttpJsonOptions(options =>
{
    options.SerializerOptions.TypeInfoResolverChain.Insert(0, AppJsonContext.Default);
});

// 2. OpenTelemetry instrumentation (BCL ActivitySource + Meter + OTLP exporter)
const string ServiceName = "checkout-api";
using var activitySource = new ActivitySource(ServiceName);
using var meter = new Meter(ServiceName);
Counter<long> ordersCounter = meter.CreateCounter<long>("orders.created", unit: "{order}");
Histogram<double> checkoutLatency = meter.CreateHistogram<double>("orders.checkout.duration", unit: "ms");

builder.Services.AddOpenTelemetry()
    .WithTracing(t => t
        .AddAspNetCoreInstrumentation()
        .AddHttpClientInstrumentation()
        .AddSource(ServiceName))
    .WithMetrics(m => m
        .AddAspNetCoreInstrumentation()
        .AddRuntimeInstrumentation()
        .AddMeter(ServiceName))
    .UseOtlpExporter(); // Reads OTEL_EXPORTER_OTLP_ENDPOINT from env

var app = builder.Build();

app.MapPost("/orders", (CreateOrderRequest req, ILogger<Program> logger) =>
{
    var sw = Stopwatch.StartNew();
    using Activity? span = activitySource.StartActivity("ProcessOrder", ActivityKind.Internal);
    span?.SetTag("order.currency", req.Currency);
    span?.SetTag("order.amount", req.Amount);

    var orderId = Guid.NewGuid().ToString("N")[..8];
    OrderLogs.OrderCreated(logger, orderId, req.Amount, req.Currency);

    sw.Stop();
    ordersCounter.Add(1, new KeyValuePair<string, object?>("currency", req.Currency));
    checkoutLatency.Record(sw.Elapsed.TotalMilliseconds, new KeyValuePair<string, object?>("currency", req.Currency));

    return Results.Ok(new OrderResponse(orderId, req.Amount, span?.Id ?? "none"));
});

app.Run();

public sealed record CreateOrderRequest(decimal Amount, string Currency);
public sealed record OrderResponse(string OrderId, decimal Amount, string TraceParent);

// Source-generated JSON metadata (no runtime reflection!)
[JsonSerializable(typeof(CreateOrderRequest))]
[JsonSerializable(typeof(OrderResponse))]
internal partial class AppJsonContext : JsonSerializerContext { }

// Source-generated zero-allocation high-perf logging
internal static partial class OrderLogs
{
    [LoggerMessage(EventId = 1001, Level = LogLevel.Information,
        Message = "Order {OrderId} created for {Amount} {Currency}")]
    public static partial void OrderCreated(ILogger logger, string orderId, decimal amount, string currency);
}`,
        note: {
          bn: "প্যাকেজ: `OpenTelemetry.Extensions.Hosting`, `OpenTelemetry.Exporter.OpenTelemetryProtocol`, `OpenTelemetry.Instrumentation.AspNetCore`, `OpenTelemetry.Instrumentation.Http`, `OpenTelemetry.Instrumentation.Runtime`। Native AOT পাবলিশ করতে `.csproj`-এ `<PublishAot>true</PublishAot>` দিয়ে `dotnet publish -c Release` চালাও!",
          en: "Packages: `OpenTelemetry.Extensions.Hosting`, `OpenTelemetry.Exporter.OpenTelemetryProtocol`, and ASP.NET Core/Http/Runtime instrumentation. Enable `<PublishAot>true</PublishAot>` in `.csproj` and run `dotnet publish -c Release` to emit a standalone native binary.",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "OpenTelemetry-এর ৩ স্তম্ভ .NET BCL-এ নেটিভভাবে বিল্ট-ইন", en: "All 3 OpenTelemetry Pillars Are Built Directly Into the .NET BCL" },
        detail: {
          bn: "ডোমেইন কোডে শুধু `ILogger` (`[LoggerMessage]`), `Meter` (`Counter`/`Histogram`), ও `ActivitySource` ব্যবহার করো; OTLP এক্সপোর্টার (Jaeger, Grafana, Aspire Dashboard, Datadog) কেবল স্টার্টআপে ওয়্যার করো।",
          en: "Instrument domain code with BCL `ILogger`, `Meter`, and `ActivitySource`; wire OTLP exporters (Aspire Dashboard, Grafana, Jaeger, Datadog) strictly at startup.",
        },
      },
      {
        title: { bn: "হট পাথে `[LoggerMessage]` সোর্স জেনারেটর এবং লো-কার্ডিনালিটি মেট্রিক ট্যাগ", en: "Use `[LoggerMessage]` on Hot Paths & Keep Metric Tags Low-Cardinality" },
        detail: {
          bn: "`logger.LogInformation($\"...\")` প্রতি কলে স্ট্রিং অ্যালোকেট করে ও স্ট্রাকচার্ড ফিল্ড হারায়; `[LoggerMessage]` জিরো-বক্সিং দেয়। আর মেট্রিক ট্যাগে কখনোই `userId`/`orderId` বসিও না (তাতে টাইম-সিরিজ DB ক্র্যাশ করে)!",
          en: "Never interpolate strings into `ILogger`—use `[LoggerMessage]` for zero-boxing structured logs. Never attach unbounded IDs (`userId`, `orderId`) as metric tags or you will blow up TSDB cardinality.",
        },
      },
      {
        title: { bn: "Native AOT = ইনস্ট্যান্ট কোল্ড স্টার্ট (~10-30ms) + ছোট র‍্যাম, কিন্তু রিফ্লেকশন নিষিদ্ধ", en: "Native AOT = Instant Cold Start (~10–30ms) + Tiny RAM, No Reflection" },
        detail: {
          bn: "`<PublishAot>true</PublishAot>` + `WebApplication.CreateSlimBuilder` + `[JsonSerializable]` ব্যবহার করলে কোনো JIT ছাড়াই নেটিভ বাইনারি তৈরি হয়—সার্ভারলেস ও স্কেল-টু-জিরো মাইক্রোসার্ভিসের জন্য আদর্শ।",
          en: "`<PublishAot>true</PublishAot>` + `CreateSlimBuilder` + `[JsonSerializable]` emits a self-contained native binary—ideal for serverless, CLIs, and dense microservices.",
        },
      },
      {
        title: { bn: "সঠিক রানটাইম বেছে নাও: লং-রানিং পিক থ্রুপুটে JIT (Dynamic PGO), ইনস্ট্যান্ট স্টার্টআপে Native AOT", en: "Pick the Right Runtime: JIT (Dynamic PGO) for Peak Steady-State, Native AOT for Instant Startup" },
        detail: {
          bn: "Native AOT সবসময় JIT-এর চেয়ে 'ভালো' নয়—দীর্ঘমেয়াদি হেভি সার্ভারে .NET JIT-এর Dynamic PGO রানটাইম ট্র্যাফিক দেখে আরও আক্রমণাত্মক অপ্টিমাইজেশন করতে পারে; আর কোল্ড-স্টার্ট/মেমোরি-সীমিত ওয়ার্কলোডে Native AOT অপ্রতিদ্বন্দ্বী!",
          en: "Native AOT is not universally faster than JIT: long-running services benefit from Dynamic PGO and full EF Core/reflection ecosystems, while serverless/CLI/edge workloads win big with Native AOT.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "কোল্ড-স্টার্ট সময় (Cold Start)", en: "Cold-Start Time" },
        c: { bn: "তাৎক্ষণিক (~1–5 ms, সরাসরি OS এন্ট্রি)", en: "Instant (~1–5 ms, direct OS entry)" },
        rust: { bn: "তাৎক্ষণিক (~1–5 ms, কোনো রানটাইম/GC নেই)", en: "Instant (~1–5 ms, no runtime/GC)" },
        csharp: { bn: "JIT: ~150–600 ms (JIT ওয়ার্ম-আপ) | **Native AOT: ~10–30 ms**", en: "JIT: ~150–600 ms (JIT warm-up) | **Native AOT: ~10–30 ms**" },
      },
      {
        label: { bn: "পিক স্টেডি-স্টেট থ্রুপুট", en: "Peak Steady-State Throughput" },
        c: { bn: "সর্বোচ্চ (ম্যানুয়াল মেমোরি, SIMD, LTO/PGO)", en: "Maximum (manual memory, SIMD, static LTO/PGO)" },
        rust: { bn: "C-এর সমতুল্য (জিরো-কস্ট অ্যাবস্ট্রাকশন + LLVM)", en: "Matches C (zero-cost abstractions + LLVM)" },
        csharp: { bn: "**JIT (Dynamic PGO):** অত্যন্ত উচ্চ (রানটাইম প্রোফাইলিং) | Native AOT: উচ্চ (স্ট্যাটিক, তবে Dynamic PGO নেই)", en: "**JIT (Dynamic PGO):** very high (adapts at runtime) | Native AOT: high (static AOT, no runtime Dynamic PGO)" },
      },
      {
        label: { bn: "মেমোরি ফুটপ্রিন্ট (Idle RSS)", en: "Memory Footprint (Idle RSS)" },
        c: { bn: "অতি ক্ষুদ্র (~1–3 MB)", en: "Ultra-tiny (~1–3 MB)" },
        rust: { bn: "অতি ক্ষুদ্র (~2–8 MB)", en: "Ultra-tiny (~2–8 MB)" },
        csharp: { bn: "JIT: ~45–120+ MB (JIT + মেটাডেটা) | **Native AOT: ~12–25 MB** (GC-সহ)", en: "JIT: ~45–120+ MB (JIT + metadata) | **Native AOT: ~12–25 MB** (includes GC)" },
      },
      {
        label: { bn: "রিফ্লেকশন, DI ও ইকোসিস্টেম সাপোর্ট", en: "Reflection, DI & Ecosystem Support" },
        c: { bn: "কোনো রিফ্লেকশন নেই (স্ট্যাটিক)", en: "No reflection (static)" },
        rust: { bn: "কম্পাইল-টাইম প্রোক-ম্যাক্রো (`serde`), কোনো রানটাইম রিফ্লেকশন নেই", en: "Compile-time proc-macros (`serde`), no runtime reflection" },
        csharp: { bn: "JIT: ১০০% রিফ্লেকশন/EF Core/Expression | Native AOT: ট্রিমিং + **Source Generators** (`[JsonSerializable]`, Dapper.AOT)", en: "JIT: 100% reflection/EF Core/Expressions | Native AOT: trimming + **Source Generators** (`[JsonSerializable]`, Dapper.AOT)" },
      },
      {
        label: { bn: "বাইনারি সাইজ ও ডিপ্লয়মেন্ট", en: "Binary Size & Deployment" },
        c: { bn: "অতি ছোট (~50 KB–2 MB নেটিভ বাইনারি)", en: "Tiny (~50 KB–2 MB native binary)" },
        rust: { bn: "ছোট (~2–10 MB স্ট্যাটিক বাইনারি)", en: "Small (~2–10 MB static binary)" },
        csharp: { bn: "JIT: ~80–200 MB (.NET রানটাইম/ইমেজ) | **Native AOT: ~8–25 MB** (ডিস্ট্রোলেস/chiseled কন্টেইনারে সিঙ্গেল বাইনারি)", en: "JIT: ~80–200 MB (.NET runtime/image) | **Native AOT: ~8–25 MB** (single binary on distroless/chiseled images)" },
      },
    ],
    quiz: [
      {
        id: "dn-otel-q1",
        question: {
          bn: "হাই-থ্রুপুট লগিংয়ে `logger.LogInformation($\"Order {id} paid {amount}\")` বনাম সোর্স-জেনারেটেড **`[LoggerMessage]`** মেথডের মূল পার্থক্য কী?",
          en: "On a high-throughput path, what is the key advantage of a source-generated **`[LoggerMessage]`** method over `logger.LogInformation($\"Order {id} paid {amount}\")`?",
        },
        options: [
          { bn: "`[LoggerMessage]` লগ ফাইল এনক্রিপ্ট করে", en: "`[LoggerMessage]` encrypts log files automatically" },
          { bn: "ইন্টারপোলেটেড স্ট্রিং লগ লেভেল বন্ধ থাকলেও প্রতিবার স্ট্রিং অ্যালোকেট করে ও স্ট্রাকচার্ড প্রপার্টি হারায়; `[LoggerMessage]` কম্পাইল-টাইমে `IsEnabled` চেক, প্রি-পার্সড টেমপ্লেট ও **জিরো-বক্সিং** স্ট্রাকচার্ড লগ জেনারেট করে", en: "Interpolated strings allocate even when the log level is disabled and destroy structured fields; `[LoggerMessage]` generates an `IsEnabled` guard, pre-parsed template, and **zero-boxing** structured logging" },
          { bn: "`[LoggerMessage]` শুধু `Console.WriteLine` চালায়", en: "`[LoggerMessage]` simply wraps `Console.WriteLine`" },
          { bn: "দুটোর পারফরম্যান্স সম্পূর্ণ এক", en: "Both have identical allocation and CPU cost" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "স্ট্রিং ইন্টারপোলেশন (`$\"...\"`) লগ লেভেল `Warning` থাকলেও আগে স্ট্রিং বানিয়ে হিপে অ্যালোকেট করে এবং সার্চযোগ্য `{OrderId}` প্রপার্টি নষ্ট করে। `[LoggerMessage]` কম্পাইল-টাইমে হাই-পারফ কোড জেনারেট করে—এবং Native AOT-বান্ধব!",
          en: "String interpolation allocates eagerly before `ILogger` checks the log level and flattens structured fields into plain text. `[LoggerMessage]` avoids both allocations and boxing.",
        },
      },
      {
        id: "dn-otel-q2",
        question: {
          bn: "`Meter.CreateCounter<long>(\"http.orders\")`-এ নিচের কোন ট্যাগ (dimension) যুক্ত করলে প্রোডাকশন Prometheus / OpenTelemetry মেট্রিক্স সিস্টেম ক্র্যাশ বা OOM (Cardinality Explosion) হতে পারে?",
          en: "Attaching which tag (dimension) to `Meter.CreateCounter<long>(\"http.orders\")` will cause a **Cardinality Explosion** in Prometheus / OpenTelemetry metrics?",
        },
        options: [
          { bn: "`currency` (`USD`, `BDT`, `EUR`)", en: "`currency` (`USD`, `BDT`, `EUR`)" },
          { bn: "`payment_method` (`card`, `bkash`, `bank`)", en: "`payment_method` (`card`, `bkash`, `bank`)" },
          { bn: "**`user_id` বা `order_id` (লক্ষ লক্ষ ইউনিক GUID)**", en: "**`user_id` or `order_id` (millions of unique GUIDs)**" },
          { bn: "`status_code` (`200`, `400`, `500`)", en: "`status_code` (`200`, `400`, `500`)" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "মেট্রিক্সে প্রতিটি ইউনিক ট্যাগ কম্বিনেশনের জন্য একটি নতুন টাইম-সিরিজ তৈরি হয়। তাই মেট্রিক্সে সবসময় সীমিত (low-cardinality) ট্যাগ রাখো—আর ইউনিক `order_id`/`user_id` রাখো **Logs** এবং **Distributed Trace Spans (`Activity.SetTag`)**-এ!",
          en: "Every unique tag value spawns a distinct time series in metrics backends. Keep metric tags bounded (low-cardinality); put unique IDs like `order_id` on Logs and Trace Spans instead.",
        },
      },
      {
        id: "dn-otel-q3",
        question: {
          bn: "সার্ভিস A থেকে `HttpClient` দিয়ে সার্ভিস B-তে কল করলে OpenTelemetry কীভাবে দুটি সার্ভিসের স্প্যানকে একই ডিস্ট্রিবিউটেড ট্রেসের ভেতরে প্যারেন্ট-চাইল্ড হিসেবে জোড়ে?",
          en: "When Service A calls Service B over `HttpClient`, how does .NET OpenTelemetry correlate both services' spans into one parent-child distributed trace?",
        },
        options: [
          { bn: "উভয় সার্ভিস একই ডেটাবেস টেবিলে লগ লেখে", en: "Both services write to a shared database lock table" },
          { bn: "`HttpClient` স্বয়ংক্রিয়ভাবে আউটগোয়িং রিকোয়েস্টে W3C **`traceparent`** হেডার (`00-<trace-id>-<span-id>-01`) ইনজেক্ট করে এবং সার্ভিস B-এর ASP.NET Core সেটি পড়ে চাইল্ড `Activity` শুরু করে", en: "`HttpClient` automatically injects the W3C **`traceparent`** header (`00-<trace-id>-<span-id>-01`), and Service B's ASP.NET Core extracts it as the parent of its incoming `Activity`" },
          { bn: "সার্ভিস A-এর প্রসেস আইডি (PID) URL-এ পাঠানো হয়", en: "Service A appends its OS PID to the URL query string" },
          { bn: "শুধুমাত্র gRPC-তে এটি কাজ করে, HTTP-তে নয়", en: "Correlation only works over gRPC, not HTTP" },
        ],
        correctIndex: 1,
        explanation: {
          bn: ".NET `DiagnosticsHandler` এবং ASP.NET Core বিল্ট-ইনভাবে W3C Trace Context (`traceparent` ও `tracestate`) স্ট্যান্ডার্ড সাপোর্ট করে—তাই সার্ভিস A থেকে সার্ভিস B (এমনকি Python/Go/Rust সার্ভিসেও!) অটোমেটিক ট্রেস চেইন তৈরি হয়।",
          en: ".NET natively implements W3C Trace Context (`traceparent`), seamlessly propagating trace and parent-span IDs across .NET and polyglot (Go/Rust/Java/Python) microservices.",
        },
      },
      {
        id: "dn-otel-q4",
        question: {
          bn: "`<PublishAot>true</PublishAot>` চালু করা একটি .NET অ্যাপে `JsonSerializer.Serialize(myOrder)` (কোনো `JsonTypeInfo` বা `JsonSerializerContext` ছাড়া) চালালে কেন তা ব্যর্থ হয় এবং সঠিক সমাধান কী?",
          en: "Why does plain `JsonSerializer.Serialize(myOrder)` fail under `<PublishAot>true</PublishAot>`, and what is the idiomatic fix?",
        },
        options: [
          { bn: "Native AOT-এ JSON সাপোর্টই নেই; XML ব্যবহার করতে হবে", en: "Native AOT does not support JSON; XML must be used instead" },
          { bn: "ডিফল্ট `JsonSerializer` রানটাইম রিফ্লেকশন ও কোড-জেনের ওপর নির্ভর করে যা ট্রিমিং/AOT-এ বন্ধ থাকে; সমাধান হলো **`[JsonSerializable(typeof(Order))] partial class AppJsonContext : JsonSerializerContext`** সোর্স জেনারেটর ব্যবহার করা", en: "Default `JsonSerializer` relies on runtime reflection disabled under AOT/trimming; fix it with a compile-time **`[JsonSerializable(typeof(Order))] partial class AppJsonContext : JsonSerializerContext`** source generator" },
          { bn: "সমাধান হলো `dynamic` কীওয়ার্ড ব্যবহার করা", en: "The fix is casting `myOrder` to `dynamic`" },
          { bn: "সমাধান হলো `Debug` মোডে পাবলিশ করা", en: "The fix is publishing in `Debug` mode" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`System.Text.Json` সোর্স জেনারেটর কম্পাইল-টাইমেই প্রতিটি DTO-এর জন্য শক্তিশালী টাইপড সেরিয়ালাইজার কোড লিখে দেয়—ফলে রিফ্লেকশন লাগে না, AOT-এ নির্বিঘ্নে চলে, এবং স্টার্টআপও দ্রুত হয়!",
          en: "The `System.Text.Json` source generator emits strongly-typed serialization metadata at compile time—zero reflection, full AOT compatibility, and faster cold starts.",
        },
      },
      {
        id: "dn-otel-q5",
        question: {
          bn: "একটি দীর্ঘমেয়াদি (24/7) হেভি EF Core এন্টারপ্রাইজ মনোলিথ বনাম স্কেল-টু-জিরো AWS Lambda / Kubernetes মাইক্রো-এজ সার্ভিস—কোথায় .NET **JIT (Dynamic PGO)** এবং কোথায় **Native AOT** বেশি উপযোগী?",
          en: "Comparing a 24/7 heavy EF Core monolith against a scale-to-zero AWS Lambda / dense Kubernetes edge microservice, where do .NET **JIT (Dynamic PGO)** and **Native AOT** fit best?",
        },
        options: [
          { bn: "দুটোতেই সবসময় Native AOT বাধ্যতামূলক", en: "Native AOT is strictly better in both scenarios" },
          { bn: "24/7 হেভি EF Core সার্ভিসে **JIT (Dynamic PGO)** শ্রেষ্ঠ (পূর্ণ রিফ্লেকশন/LINQ সাপোর্ট ও রানটাইম অপ্টিমাইজেশন); আর স্কেল-টু-জিরো Lambda বা মেমোরি-সীমিত মাইক্রো-এজ সার্ভিসে **Native AOT** শ্রেষ্ঠ (~10–30ms কোল্ড স্টার্ট ও ক্ষুদ্র র‍্যাম)", en: "**JIT (Dynamic PGO)** excels for the 24/7 EF Core monolith (full reflection/dynamic queries + peak runtime optimization), whereas **Native AOT** excels for scale-to-zero Lambda and dense edge services (~10–30ms cold start & tiny RAM)" },
          { bn: "Native AOT-এ গার্বেজ কালেকশন থাকে না, তাই এটি ম্যানুয়াল মেমোরি ম্যানেজমেন্ট চায়", en: "Native AOT removes the GC and requires manual `free()` calls" },
          { bn: "JIT শুধুমাত্র Windows-এ চলে", en: "The .NET JIT only runs on Windows" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Native AOT-এও .NET-এর আধুনিক গার্বেজ কালেক্টর থাকে, তবে রিফ্লেকশন সীমাবদ্ধ এবং Dynamic PGO নেই। তাই ওয়ার্কলোড বুঝে বেছে নাও: স্কেল-টু-জিরো/CLI/এজ -> Native AOT; ২৪/৭ রিচ ইকোসিস্টেম ও পিক স্টেডি-স্টেট -> JIT!",
          en: "Native AOT still includes the .NET GC while dropping the JIT and reflection metadata. Match runtime to workload: serverless/CLI/edge -> Native AOT; 24/7 rich-ecosystem peak throughput -> JIT + Dynamic PGO.",
        },
      },
    ],
    furtherReading: [
      {
        title: ".NET Observability with OpenTelemetry",
        author: "Microsoft Learn",
        section: { bn: "Logs, Metrics (Meter), Distributed Tracing (ActivitySource) & OTLP export", en: "Logs, Metrics (Meter), Distributed Tracing (ActivitySource) & OTLP export" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/core/diagnostics/observability-with-otel",
      },
      {
        title: "Compile-time logging source generation ([LoggerMessage])",
        author: "Microsoft Learn",
        section: { bn: "Zero-allocation structured logging patterns in .NET", en: "Zero-allocation structured logging patterns in .NET" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/core/extensions/logger-message-generator",
      },
      {
        title: "Native AOT deployment overview",
        author: "Microsoft Learn",
        section: { bn: "PublishAot, IL trimming, size/startup benefits & limitations", en: "PublishAot, IL trimming, size/startup benefits & limitations" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/core/deploying/native-aot/",
      },
      {
        title: "ASP.NET Core support for Native AOT",
        author: "Microsoft Learn",
        section: { bn: "CreateSlimBuilder, Request Delegate Generator & System.Text.Json source generation", en: "CreateSlimBuilder, Request Delegate Generator & System.Text.Json source generation" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/aspnet/core/fundamentals/native-aot",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "OpenTelemetry ও Native AOT-এর ৫টি অপরিহার্য ধারণা",
          en: "5 Essential Concepts for OpenTelemetry & Native AOT",
        },
        intro: {
          bn: "ক্লাউড অবজারভেবিলিটি ও নেটিভ বাইনারি ডিপ্লয়মেন্টে নামার আগে এই ৫টি মূল কনসেপ্ট স্পষ্ট করে নাও।",
          en: "Master these five primitives to instrument distributed systems and ship reflection-free Native AOT binaries.",
        },
        terms: [
          {
            term: "[LoggerMessage] Source Generator",
            meaning: {
              bn: "কম্পাইল-টাইমে জিরো-বক্সিং, প্রি-পার্সড ও `IsEnabled`-সুরক্ষিত স্ট্রাকচার্ড `ILogger` মেথড জেনারেট করে।",
              en: "Generates compile-time, zero-boxing, pre-parsed `ILogger` methods with automatic `IsEnabled` guards.",
            },
          },
          {
            term: "System.Diagnostics.Metrics.Meter",
            meaning: {
              bn: "BCL-নেটিভ মেট্রিক্স API (`Counter`, `Histogram`, `ObservableGauge`) যা OpenTelemetry সরাসরি OTLP/Prometheus-এ এক্সপোর্ট করে।",
              en: "BCL-native metrics API (`Counter`, `Histogram`, `ObservableGauge`) exported seamlessly by OpenTelemetry.",
            },
          },
          {
            term: "ActivitySource & W3C traceparent",
            meaning: {
              bn: "ডিস্ট্রিবিউটেড স্প্যান তৈরি করে এবং `00-<trace-id>-<span-id>-01` হেডার দিয়ে মাল্টি-সার্ভিস কল চেইন জোড়ে।",
              en: "Creates distributed spans and correlates cross-service hops via the W3C `traceparent` HTTP header.",
            },
          },
          {
            term: "<PublishAot>true</PublishAot>",
            meaning: {
              bn: "পাবলিশের সময়ই IL-কে প্ল্যাটফর্ম নেটিভ মেশিন কোডে কম্পাইল করে ও অব্যবহৃত কোড ট্রিম করে দেয়।",
              en: "Compiles IL ahead-of-time into a trimmed platform-native executable with no runtime JIT.",
            },
          },
          {
            term: "[JsonSerializable] Context",
            meaning: {
              bn: "কম্পাইল-টাইম JSON সেরিয়ালাইজেশন মেটাডেটা জেনারেট করে যাতে Native AOT-এ রিফ্লেকশন ছাড়াই JSON চলে।",
              en: "Generates compile-time `System.Text.Json` metadata so serialization runs fast with zero reflection under AOT.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "অদক্ষ পদ্ধতি: স্ট্রিং ইন্টারপোলেশন লগ + রিফ্লেকশন JSON + কোনো ট্রেস-কোরিলেশন নেই",
          en: "Anti-Pattern: Interpolated String Logs + Reflection JSON + Zero Trace Correlation",
        },
        intro: {
          bn: "দেখো কীভাবে নিরীহ দেখতে দুটি লাইন (ইন্টারপোলেটেড লগ ও রিফ্লেকশন `JsonSerializer.Serialize`) একদিকে মেমোরি চার্নিং করে, অন্যদিকে Native AOT পাবলিশ ভেঙে দেয়!",
          en: "See how two innocent-looking lines—string-interpolated logging and reflection-based JSON—hurt throughput and break Native AOT builds.",
        },
        lang: "csharp",
        code: `using System.Text.Json;

// 1. Eager string allocation even if Debug logging is disabled, and loses structured fields!
string orderId = "ORD-991";
decimal total = 450.00m;
string badLog = $"Order {orderId} processed with total {total}"; // Unstructured text!

// 2. Reflection-based JSON: works on JIT, emits IL2026/IL3050 and THROWS under Native AOT!
var dto = new Invoice(orderId, total);
string json = JsonSerializer.Serialize(dto); // No JsonTypeInfo / JsonSerializerContext!

Console.WriteLine($"BadLog: {badLog}");
Console.WriteLine($"ReflectionJson: {json}");
Console.WriteLine("Under <PublishAot>true</PublishAot>, JsonSerializer.Serialize(dto) throws InvalidOperationException!");

public sealed record Invoice(string OrderId, decimal Total);`,
        output: `BadLog: Order ORD-991 processed with total 450.00
ReflectionJson: {"OrderId":"ORD-991","Total":450.00}
Under <PublishAot>true</PublishAot>, JsonSerializer.Serialize(dto) throws InvalidOperationException!`,
        whyItFailed: [
          {
            bn: "স্ট্রিং ইন্টারপোলেশনে `OrderId` আলাদা ফিল্ড হিসেবে লগ-স্টোরে যায় না—ফলে `OrderId == \"ORD-991\"` দিয়ে দ্রুত কুয়েরি করা যায় না এবং প্রতিবার স্ট্রিং অ্যালোকেট হয়।",
            en: "Interpolated logs flatten structured data into plain text (breaking structured search) and allocate strings even when the log level is muted.",
          },
          {
            bn: "রিফ্লেকশন `JsonSerializer.Serialize(dto)` Native AOT-এ রানটাইম ক্র্যাশ ঘটায় কারণ ট্রিমিংয়ের পর রিফ্লেকশন-ভিত্তিক সেরিয়ালাইজার ডিফল্টভাবে নিষ্ক্রিয় থাকে।",
            en: "Reflection `JsonSerializer.Serialize(dto)` crashes at runtime under Native AOT because reflection-based serialization is disabled by default.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: `[LoggerMessage]` সোর্স-জেনারেটেড হাই-পারফ স্ট্রাকচার্ড লগিং",
            en: "Step 1: Zero-Boxing Structured Logging with `[LoggerMessage]`",
          },
          explain: {
            bn: "`[LoggerMessage]` অ্যাট্রিবিউট দিয়ে `static partial` মেথড লিখলে Roslyn কম্পাইল-টাইমেই জিরো-বক্সিং ও `IsEnabled`-সুরক্ষিত লগিং কোড জেনারেট করে দেয়।",
            en: "Declare a `static partial` method marked with `[LoggerMessage]`; Roslyn generates pre-parsed, `IsEnabled`-guarded, allocation-minimal logging code at compile time.",
          },
          lang: "csharp",
          code: `using Microsoft.Extensions.Logging;

using var factory = LoggerFactory.Create(b => b.AddSimpleConsole(o => o.SingleLine = true));
ILogger logger = factory.CreateLogger("Billing");

BillingLogs.PaymentCaptured(logger, "PAY-42", 199.95m, "USD");

internal static partial class BillingLogs
{
    [LoggerMessage(
        EventId = 2001,
        Level = LogLevel.Information,
        Message = "Payment {PaymentId} captured: {Amount} {Currency}")]
    public static partial void PaymentCaptured(
        ILogger logger, string paymentId, decimal amount, string currency);
}`,
          output: `info: Billing[2001] Payment PAY-42 captured: 199.95 USD`,
          breakdown: [
            {
              bn: "যদি প্রোডাকশনে `LogLevel` `Warning`-এ সেট থাকে, তবে `PaymentCaptured` ভেতরে ঢুকেই `if (logger.IsEnabled(LogLevel.Information))` চেক করে `0 B` অ্যালোকেশনে ফিরে আসে!",
              en: "When `LogLevel` is `Warning`, the generated `IsEnabled` check short-circuits immediately with **0 B** allocated.",
            },
            {
              bn: "প্রতিটি `{PaymentId}`, `{Amount}`, `{Currency}` স্ট্রাকচার্ড কী-ভ্যালু হিসেবে OTLP/Seq/Grafana Loki-তে ইনডেক্স হয়।",
              en: "Each placeholder (`PaymentId`, `Amount`, `Currency`) is preserved as a queryable structured attribute in OTLP/Loki/Seq.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: `System.Diagnostics.Metrics.Meter` — Counter ও Histogram ইনস্ট্রুমেন্টেশন",
            en: "Step 2: Instrumenting `Counter` & `Histogram` with `System.Diagnostics.Metrics.Meter`",
          },
          explain: {
            bn: "`Meter` ও `MeterListener` দিয়ে দেখো কীভাবে জিরো-ভেন্ডর BCL মেট্রিক্স রেকর্ড ও অবজার্ভ করা যায় (লো-কার্ডিনালিটি ট্যাগসহ)।",
            en: "Record low-cardinality `Counter` and `Histogram` measurements using the BCL `Meter` API and inspect them live with `MeterListener`.",
          },
          lang: "csharp",
          code: `using System.Diagnostics.Metrics;

using var meter = new Meter("Shop.Checkout", "1.0.0");
var ordersTotal = meter.CreateCounter<long>("checkout.orders.total", unit: "{order}");
var latencyMs = meter.CreateHistogram<double>("checkout.duration", unit: "ms");

using var listener = new MeterListener();
listener.InstrumentPublished = (inst, l) =>
{
    if (inst.Meter.Name == "Shop.Checkout") l.EnableMeasurementEvents(inst);
};
listener.SetMeasurementEventCallback<long>((inst, val, tags, _) =>
    Console.WriteLine($"Metric {inst.Name} += {val} ({tags[0].Key}={tags[0].Value})"));
listener.SetMeasurementEventCallback<double>((inst, val, tags, _) =>
    Console.WriteLine($"Metric {inst.Name} = {val:F1}ms ({tags[0].Key}={tags[0].Value})"));
listener.Start();

ordersTotal.Add(1, new KeyValuePair<string, object?>("region", "ap-south"));
latencyMs.Record(18.4, new KeyValuePair<string, object?>("region", "ap-south"));`,
          output: `Metric checkout.orders.total += 1 (region=ap-south)
Metric checkout.duration = 18.4ms (region=ap-south)`,
          breakdown: [
            {
              bn: "প্রোডাকশনে `MeterListener` হাতে লিখতে হয় না—`AddOpenTelemetry().WithMetrics(m => m.AddMeter(\"Shop.Checkout\")).UseOtlpExporter()` দিলেই সব মেট্রিক অটো-এক্সপোর্ট হয়।",
              en: "In production, OpenTelemetry hooks the listener for you via `.WithMetrics(m => m.AddMeter(\"Shop.Checkout\")).UseOtlpExporter()`.",
            },
            {
              bn: "হট পাথে ৩টি পর্যন্ত ট্যাগ পাস করতে `TagList` স্ট্রাক্ট (বা `KeyValuePair` ওভারলোড) ব্যবহার করলে জিরো হিপ অ্যালোকেশন হয়!",
              en: "Passing up to 3 `KeyValuePair<string, object?>` args (or a stack `TagList`) avoids allocating a tag array on hot paths.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: `ActivitySource` ডিস্ট্রিবিউটেড ট্রেস ও W3C `traceparent` প্রোপাগেশন",
            en: "Step 3: Distributed Spans with `ActivitySource` & W3C `traceparent`",
          },
          explain: {
            bn: "দেখো কীভাবে প্যারেন্ট `Activity` থেকে চাইল্ড `Activity` একই `TraceId` উত্তরাধিকার সূত্রে পায় এবং W3C `traceparent` (`00-<trace>-<span>-01`) ফরম্যাট তৈরি করে।",
            en: "Watch a child `Activity` inherit its parent's `TraceId` automatically and emit a standard W3C `traceparent` identifier.",
          },
          lang: "csharp",
          code: `using System.Diagnostics;

using var source = new ActivitySource("Shop.Orders");
using var listener = new ActivityListener
{
    ShouldListenTo = s => s.Name == "Shop.Orders",
    Sample = (ref ActivityCreationOptions<ActivityContext> _) => ActivitySamplingResult.AllDataAndRecorded
};
ActivitySource.AddActivityListener(listener);

using (var parent = source.StartActivity("POST /orders", ActivityKind.Server))
{
    parent?.SetTag("http.route", "/orders");
    using (var child = source.StartActivity("ChargeCard", ActivityKind.Client))
    {
        child?.SetTag("payment.provider", "stripe");
        Console.WriteLine($"Parent traceparent: {parent?.Id}");
        Console.WriteLine($"Child  traceparent: {child?.Id}");
        Console.WriteLine($"Same TraceId?       {parent?.TraceId == child?.TraceId}");
        Console.WriteLine($"Child.ParentSpanId: {child?.ParentSpanId} == Parent.SpanId: {parent?.SpanId}");
    }
}`,
          output: `Parent traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01
Child  traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-b7ad6b7169203331-01
Same TraceId?       True
Child.ParentSpanId: 00f067aa0ba902b7 == Parent.SpanId: 00f067aa0ba902b7`,
          breakdown: [
            {
              bn: "`Activity.Current` ইন্টারনালি `AsyncLocal<Activity?>` ব্যবহার করে—ফলে `await` পার হয়ে অন্য থ্রেডে গেলেও ট্রেস কনটেক্সট স্বয়ংক্রিয়ভাবে প্রবাহিত হয়!",
              en: "`Activity.Current` rides on `AsyncLocal<Activity?>`, automatically flowing trace context across `await` boundaries and worker threads.",
            },
            {
              bn: "কোনো এরর হলে `span?.SetStatus(ActivityStatusCode.Error, ex.Message)` কল করলে ট্রেস UI-তে (Jaeger/Aspire/Tempo) স্প্যানটি লাল রঙে হাইলাইট হয়।",
              en: "Calling `span?.SetStatus(ActivityStatusCode.Error, ex.Message)` flags failed spans in red inside Aspire Dashboard, Jaeger, or Grafana Tempo.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: Native AOT জিরো-রিফ্লেকশন JSON — `[JsonSerializable]` Source Generator",
            en: "Step 4: Native AOT Zero-Reflection JSON with `[JsonSerializable]`",
          },
          explain: {
            bn: "রিফ্লেকশন বাদ দিয়ে `JsonSerializerContext` (`AppJsonContext.Default.OrderDto`) ব্যবহার করলে `<PublishAot>true</PublishAot>`-এ জিরো ওয়ার্নিংয়ে আল্ট্রা-ফাস্ট সেরিয়ালাইজেশন চলে।",
            en: "Pass the source-generated `JsonTypeInfo<T>` (`AppJsonContext.Default.OrderDto`) to serialize/deserialize cleanly under `<PublishAot>true</PublishAot>` with zero warnings.",
          },
          lang: "csharp",
          code: `using System.Text.Json;
using System.Text.Json.Serialization;

var order = new OrderDto("ORD-77", 249.50m, ["mouse", "keyboard"]);

// AOT-safe: passes compile-time generated JsonTypeInfo<OrderDto>
string json = JsonSerializer.Serialize(order, AppJsonContext.Default.OrderDto);
OrderDto? roundTrip = JsonSerializer.Deserialize(json, AppJsonContext.Default.OrderDto);

Console.WriteLine($"Serialized: {json}");
Console.WriteLine($"RoundTrip : Id={roundTrip?.Id}, Total={roundTrip?.Total}, Items={roundTrip?.Items.Length}");

public sealed record OrderDto(string Id, decimal Total, string[] Items);

[JsonSourceGenerationOptions(PropertyNamingPolicy = JsonKnownNamingPolicy.CamelCase)]
[JsonSerializable(typeof(OrderDto))]
internal partial class AppJsonContext : JsonSerializerContext { }`,
          output: `Serialized: {"id":"ORD-77","total":249.50,"items":["mouse","keyboard"]}
RoundTrip : Id=ORD-77, Total=249.50, Items=2`,
          breakdown: [
            {
              bn: "`[JsonSourceGenerationOptions(PropertyNamingPolicy = JsonKnownNamingPolicy.CamelCase)]` কম্পাইল-টাইমেই camelCase JSON জেনারেট করে—রানটাইম অপশন অবজেক্ট ছাড়াই।",
              en: "`[JsonSourceGenerationOptions]` bakes naming policies (like `CamelCase`) straight into generated code at compile time.",
            },
            {
              bn: "`.csproj`-এ `<PublishAot>true</PublishAot>` যোগ করলেই `dotnet build`-এ Roslyn সব trim/AOT অসঙ্গতি (`IL2026`, `IL3050`) সরাসরি কম্পাইল ওয়ার্নিং হিসেবে দেখিয়ে দেয়!",
              en: "Adding `<PublishAot>true</PublishAot>` enables trim and AOT analyzers (`IL2026`, `IL3050`) right during `dotnet build` so you catch reflection traps before publishing.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "OpenTelemetry ও Native AOT কুইক চিটশিট",
          en: "OpenTelemetry & Native AOT Cheat Sheet",
        },
        items: [
          {
            symbol: "[LoggerMessage(...)]",
            context: { bn: "Source-Gen Structured Logs", en: "Source-Gen Structured Logs" },
            meaning: {
              bn: "জিরো-বক্সিং, প্রি-পার্সড টেমপ্লেট ও `IsEnabled` গার্ডসহ হাই-পারফ লগিং মেথড জেনারেট করে।",
              en: "Generates zero-boxing, pre-parsed, `IsEnabled`-guarded structured log methods at compile time.",
            },
          },
          {
            symbol: "ActivitySource.StartActivity",
            context: { bn: "Distributed Tracing", en: "Distributed Tracing" },
            meaning: {
              bn: "নতুন স্প্যান শুরু করে; লিসেনার না থাকলে `null` রিটার্ন করে (জিরো ওভারহেড)।",
              en: "Starts a distributed span; returns `null` when no listener/sampler is active (zero overhead).",
            },
          },
          {
            symbol: "<PublishAot>true</PublishAot>",
            context: { bn: ".csproj Native AOT", en: ".csproj Native AOT" },
            meaning: {
              bn: "IL-কে সরাসরি প্ল্যাটফর্ম নেটিভ মেশিন কোডে কম্পাইল করে, ট্রিমিং ও AOT অ্যানালাইজার চালু করে।",
              en: "Compiles directly to platform-native machine code and activates trim/AOT Roslyn analyzers.",
            },
          },
          {
            symbol: "IL2026 / IL3050",
            context: { bn: "Trim / AOT Analyzer Warnings", en: "Trim / AOT Analyzer Warnings" },
            meaning: {
              bn: "অ্যাহেড-অফ-টাইম বা ট্রিমিংয়ে অসুরক্ষিত রিফ্লেকশন/ডায়নামিক কোডের সতর্কতা—সোর্স জেনারেটর দিয়ে সমাধান করো।",
              en: "Compiler warnings flagging trim-unsafe (`IL2026`) or AOT-unsafe (`IL3050`) reflection—replace with source generators.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "using Activity? span = _source.StartActivity(\"ChargePayment\");",
          type: "Activity?",
          value: "Nullable span (null if unsampled -> zero alloc)",
          explanation: {
            bn: "লিসেনার না থাকলে বা স্যাম্পলিং ড্রপ করলে `null` দেয়; `span?.SetTag(...)` নাল-কন্ডিশনাল হওয়ায় কোনো খরচ হয় না।",
            en: "Returns `null` when unsampled so `span?.SetTag(...)` incurs near-zero overhead in production.",
          },
        },
        {
          expr: "WebApplication.CreateSlimBuilder(args)",
          type: "WebApplicationBuilder",
          value: "Minimal AOT-optimized ASP.NET Core host",
          explanation: {
            bn: "স্ট্যান্ডার্ড `CreateBuilder`-এর তুলনায় অব্যবহৃত ফিচার (IIS, EventLog, Regex-routing ওভারহেড) বাদ দিয়ে ছোট ও দ্রুত AOT বাইনারি তৈরি করে।",
            en: "Omits heavy defaults (IIS, EventLog, legacy features) to keep Native AOT Minimal API binaries tiny and fast.",
          },
        },
        {
          expr: "options.SerializerOptions.TypeInfoResolverChain.Insert(0, AppJsonContext.Default)",
          type: "IList<IJsonTypeInfoResolver>",
          value: "Prioritizes source-gen JSON resolver",
          explanation: {
            bn: "ASP.NET Core Minimal API-কে রিফ্লেকশন বাদ দিয়ে তোমার জেনারেটেড `AppJsonContext` থেকে JSON মেটাডেটা পড়তে নির্দেশ দেয়।",
            en: "Directs Minimal API JSON serialization to resolve types from your compile-time `AppJsonContext` instead of reflection.",
          },
        },
        {
          expr: "builder.Services.AddOpenTelemetry().UseOtlpExporter()",
          type: "IOpenTelemetryBuilder",
          value: "Exports Logs + Metrics + Traces via OTLP",
          explanation: {
            bn: "এক লাইনেই লগ, মেট্রিক্স ও ট্রেস তিনটিই `OTEL_EXPORTER_OTLP_ENDPOINT`-এ (Aspire Dashboard / OTel Collector) পাঠায়।",
            en: "Wires OTLP export for logs, metrics, and traces in one call, configured via standard `OTEL_EXPORTER_OTLP_ENDPOINT` env vars.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "OpenTelemetry ও Native AOT-এর ৩টি মারাত্মক প্রোডাকশন ফাঁদ",
        en: "3 Dangerous Production Traps in OpenTelemetry & Native AOT",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: মেট্রিক ট্যাগে আনবাউন্ডেড ID (`userId` / `requestId`) বসিয়ে Cardinality Explosion",
            en: "Trap 1: Putting Unbounded IDs (`userId` / `requestId`) Into Metric Tags (Cardinality Explosion)",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `// DANGEROUS: Every single request creates a brand-new time series in memory & Prometheus!
ordersCounter.Add(1,
    new KeyValuePair<string, object?>("user_id", userId),
    new KeyValuePair<string, object?>("order_id", Guid.NewGuid().ToString()));`,
          errorOutput: `Prometheus / OTel Collector OOMKilled: active time series exceeded 2,500,000 limit!`,
          correctCode: `// SAFE: Low-cardinality tags on Metrics; put high-cardinality IDs on Trace Spans & Logs!
ordersCounter.Add(1,
    new KeyValuePair<string, object?>("currency", currency),
    new KeyValuePair<string, object?>("tier", "pro"));

Activity.Current?.SetTag("order.id", orderId);
OrderLogs.OrderCreated(logger, orderId, amount, currency);`,
          explanation: {
            bn: "মেট্রিক্স অ্যাগ্রিগেশনের জন্য (সীমিত মান যেমন `region`, `status`, `currency`)। ইউনিক `order_id` বা `user_id` সবসময় ট্রেস স্প্যান ও স্ট্রাকচার্ড লগে রাখো।",
            en: "Metrics aggregate over bounded dimensions (`region`, `currency`, `status`). High-cardinality identifiers belong exclusively in Traces and structured Logs.",
          },
        },
        {
          title: {
            bn: "Trap 2: Native AOT-এ রিফ্লেকশন-নির্ভর JSON বা ডায়নামিক সেরিয়ালাইজেশন (`IL2026` / `IL3050`)",
            en: "Trap 2: Ignoring `IL2026` / `IL3050` Warnings on Reflection JSON in Native AOT",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `// Produces IL2026 & IL3050 at publish time, crashes at runtime under Native AOT!
app.MapGet("/health", () => JsonSerializer.Serialize(new { Status = "ok" }));`,
          errorOutput: `warning IL2026: JsonSerializer.Serialize requires unreferenced code.
Unhandled exception. System.InvalidOperationException: Reflection-based serialization has been disabled for this application.`,
          correctCode: `// Zero warnings, 100% AOT-safe: explicit record + [JsonSerializable]
app.MapGet("/health", () => Results.Ok(new HealthDto("ok")));

public sealed record HealthDto(string Status);
[JsonSerializable(typeof(HealthDto))]
internal partial class HealthJsonContext : JsonSerializerContext { }`,
          explanation: {
            bn: "Native AOT প্রজেক্টে `IL2026` বা `IL3050` ওয়ার্নিং কখনোই অবহেলা কোরো না—একটি ওয়ার্নিং মানেই প্রোডাকশনে একটি টাইম-বম্ব! অ্যানোনিমাস টাইপের বদলে স্পষ্ট `record` + `[JsonSerializable]` ব্যবহার করো।",
            en: "Treat every `IL2026`/`IL3050` warning as an error in Native AOT projects. Replace anonymous objects and reflection serialization with concrete `record` types registered in a `JsonSerializerContext`.",
          },
        },
        {
          title: {
            bn: "Trap 3: `ActivitySource` বা `Meter` প্রতি রিকোয়েস্টে `new` করে মেমোরি ও লিসেনার লিক করা",
            en: "Trap 3: Instantiating `new ActivitySource(...)` or `new Meter(...)` Per Request",
          },
          severity: "perf",
          lang: "csharp",
          incorrectCode: `app.MapGet("/ping", () =>
{
    // BUG: Allocates & registers a brand-new Meter/ActivitySource on every single HTTP call!
    using var meter = new Meter("Ping.Metrics");
    meter.CreateCounter<long>("pings").Add(1);
    return Results.Ok();
});`,
          errorOutput: `High allocation churn, duplicated meter registrations, and dropped/inconsistent metric snapshots!`,
          correctCode: `// CORRECT: Create ActivitySource and Meter ONCE (static or DI Singleton via IMeterFactory)
public sealed class PingTelemetry
{
    public ActivitySource ActivitySource { get; } = new("Ping.Service");
    public Counter<long> PingCounter { get; }

    public PingTelemetry(IMeterFactory meterFactory)
    {
        var meter = meterFactory.Create("Ping.Metrics");
        PingCounter = meter.CreateCounter<long>("pings");
    }
}`,
          explanation: {
            bn: "`ActivitySource` ও `Meter` থ্রেড-সেইফ এবং অ্যাপ্লিকেশন-লাইফটাইম সিঙ্গেলটন হিসেবে তৈরি করার জন্য ডিজাইন করা। `.NET 8+`-এ `IMeterFactory` ইনজেক্ট করে DI-বান্ধব ও ইউনিট-টেস্টেবল মেট্রিক্স বানাও।",
            en: "`ActivitySource` and `Meter` are thread-safe singletons meant to live for the entire app lifetime. Inject `IMeterFactory` (.NET 8+) for clean DI lifecycle and isolated unit testing.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "প্রোডাকশন আর্কিটেকচার: ট্রেসিং স্যাম্পলিং, .NET Aspire Dashboard ও Chiseled AOT কন্টেইনার",
          en: "Production Architecture: Head/Tail Sampling, .NET Aspire Dashboard & Chiseled AOT Containers",
        },
        intro: {
          bn: "OpenTelemetry ও Native AOT একসাথে প্রোডাকশনে নিলে খরচ নিয়ন্ত্রণ এবং আল্ট্রা-সিকিউর কন্টেইনার প্যাকেজিং কীভাবে করবে দেখো।",
          en: "Pair OpenTelemetry sampling discipline with chiseled Native AOT containers for maximum speed, security, and cost efficiency.",
        },
        blocks: [
          {
            title: {
              bn: "১. স্যাম্পলিং ছাড়া ১০০% ট্রেসিং কোরো না (Tail-Based Sampling)",
              en: "1. Control OTel Costs with Sampling (ParentBased + Tail Sampling)",
            },
            body: {
              bn: "প্রতি সেকেন্ডে ১০,০০০ রিকোয়েস্টের ১০০% স্প্যান স্টোর করলে অবজারভেবিলিটি বিল সার্ভার বিলের চেয়ে বেশি হয়ে যাবে! স্ট্যান্ডার্ড কৌশল হলো: ডেভে `AlwaysOnSampler`, আর প্রোডাকশনে `ParentBasedSampler(new TraceIdRatioBasedSampler(0.1))` (১০% সফল রিকোয়েস্ট) অথবা OpenTelemetry Collector-এ **Tail-Based Sampling** (সব `5xx` এরর ও স্লো `>1s` রিকোয়েস্ট ১০০% রাখো, বাকিগুলোর ৫% রাখো)।",
              en: "Ingesting 100% of traces at 10k RPS gets expensive fast. Use `ParentBasedSampler(new TraceIdRatioBasedSampler(0.1))` or collector-side **Tail-Based Sampling** (keep 100% of errors and slow >1s requests, sample 5% of fast `200 OK` calls).",
            },
          },
          {
            title: {
              bn: "২. ডিস্ট্রোলেস / Chiseled কন্টেইনারে ~25 MB Native AOT মাইক্রোসার্ভিস",
              en: "2. ~25 MB Distroless / Ubuntu Chiseled Native AOT Containers",
            },
            body: {
              bn: "Native AOT বাইনারি `mcr.microsoft.com/dotnet/runtime-deps:9.0-noble-chiseled` বেস ইমেজে ডিপ্লয় করলে কোনো শেল (`bash`/`sh`), প্যাকেজ ম্যানেজার বা .NET SDK ইমেজে থাকে না—ফলে অ্যাটাক সারফেস ন্যূনতম হয়, ইমেজ সাইজ ২০০+ MB থেকে নেমে ~২৫-৩৫ MB হয় এবং Kubernetes অটো-স্কেলিং মুহূর্তের মধ্যে হয়ে যায়!",
              en: "Deploying a Native AOT executable onto `mcr.microsoft.com/dotnet/runtime-deps:9.0-noble-chiseled` removes shells, package managers, and the runtime JIT—shrinking container images from 200+ MB to ~25–35 MB with a minimal CVE attack surface.",
            },
            lang: "csharp",
            code: `// Minimal .csproj settings for Native AOT + zero-warning discipline:
// <PropertyGroup>
//   <TargetFramework>net9.0</TargetFramework>
//   <PublishAot>true</PublishAot>
//   <InvariantGlobalization>true</InvariantGlobalization>
//   <WarningsAsErrors>IL2026;IL3050</WarningsAsErrors>
// </PropertyGroup>`,
          },
        ],
        checklist: [
          {
            bn: "হট পাথের সব লগ `[LoggerMessage]` সোর্স জেনারেটরে লিখেছি (কোনো `$\"...\"` ইন্টারপোলেশন নেই)।",
            en: "Replaced hot-path interpolated logs with `[LoggerMessage]` source-generated methods.",
          },
          {
            bn: "মেট্রিক ট্যাগগুলো লো-কার্ডিনালিটি রেখেছি এবং `ActivitySource`/`Meter` সিঙ্গেলটন (`IMeterFactory`) হিসেবে রেজিস্টার করেছি।",
            en: "Kept metric tags low-cardinality and registered `ActivitySource`/`Meter` as singletons via `IMeterFactory`.",
          },
          {
            bn: "Native AOT প্রজেক্টে `CreateSlimBuilder`, `[JsonSerializable]`, এবং `IL2026;IL3050` ওয়ার্নিং-অ্যাজ-এরর চালু করেছি।",
            en: "Used `CreateSlimBuilder`, `[JsonSerializable]`, and treated `IL2026`/`IL3050` warnings as errors in Native AOT builds.",
          },
          {
            bn: "ওয়ার্কলোড অনুযায়ী JIT (Dynamic PGO) বনাম Native AOT বেছে নিয়েছি—অন্ধভাবে নয়।",
            en: "Selected JIT (Dynamic PGO) vs. Native AOT deliberately based on cold-start, RAM, and ecosystem tradeoffs.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: AOT-কম্প্যাটিবল অবজার্ভেবল হেলথ ও মেট্রিক্স হ্যান্ডলার",
          en: "Mini Challenge: AOT-Safe Observable Endpoint with Custom Span, Counter & `[LoggerMessage]`",
        },
        prompt: {
          bn: "একটি সেল্ফ-কন্টেইন্ড C# ফাইল লেখো যাতে থাকে: (১) `StockQuote(string Symbol, decimal Price)` রেকর্ড ও তার `[JsonSerializable]` `QuoteJsonContext`, (২) `[LoggerMessage]` দিয়ে `QuoteServed` লগ মেথড, (৩) `ActivitySource` দিয়ে একটি কাস্টম স্প্যান যা `quote.symbol` ট্যাগ সেট করে, এবং (৪) `Meter.CreateCounter<long>(\"quotes.served\")` যা `symbol` (লো-কার্ডিনালিটি) ট্যাগসহ কাউন্ট বাড়ায়।",
          en: "Write a self-contained C# snippet containing: (1) a `StockQuote(string Symbol, decimal Price)` record with a `[JsonSerializable]` `QuoteJsonContext`, (2) a `[LoggerMessage]` `QuoteServed` method, (3) an `ActivitySource` span tagging `quote.symbol`, and (4) a `Meter.CreateCounter<long>(\"quotes.served\")` incrementing with a bounded `symbol` tag.",
        },
        hint: {
          bn: "`QuoteJsonContext` ও `QuoteLogs` দুটিকেই `partial` হিসেবে ডিক্লেয়ার করো; `JsonSerializer.Serialize(quote, QuoteJsonContext.Default.StockQuote)` কল করলে এটি ১০০% AOT-সেইফ হবে।",
          en: "Mark both `QuoteJsonContext` and `QuoteLogs` as `partial`, and pass `QuoteJsonContext.Default.StockQuote` into `JsonSerializer.Serialize`.",
        },
        lang: "csharp",
        sampleSolution: `using System.Diagnostics;
using System.Diagnostics.Metrics;
using System.Text.Json;
using System.Text.Json.Serialization;
using Microsoft.Extensions.Logging;

using var activitySource = new ActivitySource("Market.Quotes");
using var meter = new Meter("Market.Quotes");
Counter<long> servedCounter = meter.CreateCounter<long>("quotes.served");
using var loggerFactory = LoggerFactory.Create(b => b.AddSimpleConsole(o => o.SingleLine = true));
ILogger logger = loggerFactory.CreateLogger("Quotes");

var quote = new StockQuote("MSFT", 432.10m);

using (var span = activitySource.StartActivity("ServeQuote"))
{
    span?.SetTag("quote.symbol", quote.Symbol);
    servedCounter.Add(1, new KeyValuePair<string, object?>("symbol", quote.Symbol));
    QuoteLogs.QuoteServed(logger, quote.Symbol, quote.Price);
}

string json = JsonSerializer.Serialize(quote, QuoteJsonContext.Default.StockQuote);
Console.WriteLine(json);

public sealed record StockQuote(string Symbol, decimal Price);

[JsonSerializable(typeof(StockQuote))]
internal partial class QuoteJsonContext : JsonSerializerContext { }

internal static partial class QuoteLogs
{
    [LoggerMessage(EventId = 3001, Level = LogLevel.Information, Message = "Served quote {Symbol} at {Price}")]
    public static partial void QuoteServed(ILogger logger, string symbol, decimal price);
}`,
      },
      nextBridge: {
        text: {
          bn: "অভিনন্দন! তুমি সম্পূর্ণ **.NET / C# Zero → Pro (Tier 0 থেকে Tier 4)** ট্র্যাক শেষ করেছো—বাইট-লেভেল মেমোরি, `Span<T>`, `async` স্টেট মেশিন, `ThreadPool`, `Channel<T>`, প্রোফাইলিং, OpenTelemetry ও Native AOT এখন তোমার নখদর্পণে! **এবার সময় সিঙ্গেল সার্ভিস থেকে বড় সফটওয়্যার আর্কিটেকচারে পা রাখার:** চলো শিখি **SOLID, Clean Architecture ও Domain-Driven Design (DDD)**!",
          en: "Congratulations—you have completed the entire **C# / .NET Zero → Pro (Tier 0 through Tier 4)** track, from memory layout and `Span<T>` to `ThreadPool`, `Channel<T>`, profiling, OpenTelemetry, and Native AOT! **Now elevate from single-service mastery to large-scale design:** dive into **Software & System Architecture (SOLID, Clean & DDD)**!",
        },
        nextSlug: "system-architecture-solid-ddd",
        nextTitle: {
          bn: "সফটওয়্যার ও সিস্টেম আর্কিটেকচার (SOLID, Clean ও DDD)",
          en: "Software & System Architecture (SOLID, Clean & DDD)",
        },
      },
    },
  },
];
