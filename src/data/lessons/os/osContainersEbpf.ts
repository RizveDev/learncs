import type { BiText, LessonData, ReadingRef } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

const REF_NAMESPACES: ReadingRef = {
  title: "Linux man-pages — namespaces(7)",
  author: "Michael Kerrisk / man7.org",
  section: t("PID, MNT, NET, USER, IPC, UTS & CGROUP namespaces", "PID, MNT, NET, USER, IPC, UTS & CGROUP namespaces"),
  isFree: true,
  url: "https://man7.org/linux/man-pages/man7/namespaces.7.html",
};

const REF_CGROUPS: ReadingRef = {
  title: "Linux man-pages — cgroups(7)",
  author: "man7.org",
  section: t("cgroups v2 CPU throttling, memory.max & OOM killer", "cgroups v2 CPU throttling, memory.max & OOM killer"),
  isFree: true,
  url: "https://man7.org/linux/man-pages/man7/cgroups.7.html",
};

const REF_EBPF: ReadingRef = {
  title: "eBPF Official Documentation & Architecture",
  author: "eBPF Foundation",
  section: t("Verifier, Maps, kprobes, Tracepoints & XDP", "Verifier, Maps, kprobes, Tracepoints & XDP"),
  isFree: true,
  url: "https://docs.ebpf.io/",
};

export const OS_CONTAINERS_EBPF_LESSONS: LessonData[] = [
  // 1. Linux Namespaces & cgroups v2 (Container Internals)
  {
    slug: "os-linux-namespaces-cgroups-containers",
    stageId: 2,
    order: 260,
    codeMode: "tri-lang",
    osCurriculumTier: 4,
    title: t(
      "Linux Namespaces ও cgroups v2: কন্টেইনার আসলেই কীভাবে কাজ করে?",
      "Linux Namespaces & cgroups v2: Container Internals Without Magic",
    ),
    shortTitle: t("Namespaces & cgroups v2", "Namespaces & cgroups v2"),
    summary: t(
      "Docker কোনো মিনি-VM নয় — এটি সাধারণ একটি Linux প্রসেস যা **Namespaces** (`pid`, `mnt`, `net`, `uts`, `user`, `ipc`, `cgroup`), **cgroups v2** (`memory.max`, CFS `cpu.max` throttling) এবং **overlayfs** দিয়ে ঘেরা!",
      "Demystify containers from scratch: Linux namespaces for isolation, cgroups v2 for memory/CPU limits and throttling traps, and overlayfs copy-on-write layers.",
    ),
    readMinutes: 22,
    difficulty: "Advanced",
    prerequisites: ["ostep-process-api-fork-exec-wait"],
    whyItMatters: t(
      "কন্টেইনারে `nproc` হোস্টের ৬৪টা কোর দেখায় কিন্তু `cpu.max` দেওয়া মাত্র ১ কোর — ফলে JVM/Go/Node ৬৪টা থ্রেড খুলে **ভয়াবহ CFS CPU throttling**-এ P99 ল্যাটেন্সি ১০× বাড়িয়ে দেয়!",
      "Namespaces isolate *what* a process sees, while cgroups govern *how much* it can consume—misunderstanding CFS throttling causes mysterious P99 spikes in Kubernetes.",
    ),
    mentalModel: {
      heading: t("Namespace = কী দেখতে পাবে | cgroup = কতটুকু খরচ করতে পারবে", "Namespaces Isolate Views · cgroups Meter Resources"),
      paragraphs: [
        t(
          "**Namespaces (`clone`/`unshare`):** `pid` (নিজেকে PID 1 মনে করা), `net` (আলাদা IP/port), `mnt` (আলাদা রুট ফাইলসিস্টেম `pivot_root`), `user` (ভেতরে root হলেও বাইরে সাধারণ ইউজার!)।",
          "**Namespaces:** Give each process its own virtualized view of PIDs, mounts, network interfaces, hostnames, IPC, and user IDs.",
        ),
        t(
          "**cgroups v2 (`cpu.max`, `memory.max`):** সীমার বেশি RAM নিলে **OOM Killer (`exit 137`)** সাথে সাথে মেরে ফেলে! আর `cpu.max` পেরোলে পুরো ১০০ms পিরিয়ড শেষ হওয়া পর্যন্ত CPU বন্ধ (**throttling**) রাখে!",
          "**cgroups v2:** Exceeding `memory.max` triggers SIGKILL (137). Exceeding CPU quota stalls runnable threads for the remainder of the CFS period.",
        ),
      ],
      analogy: t("VM হলো আলাদা আলাদা ইটের বাড়ি (নিজস্ব কার্নেল); কন্টেইনার হলো একই বিল্ডিংয়ে (একই Linux কার্নেল) পর্দা (Namespace) আর বিদ্যুৎ মিটার (cgroup) লাগানো ফ্ল্যাট!", "VMs are separate houses; containers are apartments sharing one kernel with walls (namespaces) and utility meters (cgroups)."),
    },
    predictPuzzle: {
      prompt: t("একটি কন্টেইনারে `memory.max = 512MB` সেট করা আছে, এবং ভেতরের অ্যাপ হঠাৎ ৪৫০MB হিপ + ১০০MB page cache নিল। `docker stats` ও কার্নেল কী করবে?", "Container `memory.max = 512MB`. App holds 450MB heap + triggers 100MB dirty page cache. What happens?"),
      answer: t("কার্নেল প্রথমে রিক্লেইমেবল **page cache** ছেড়ে দেয়; যদি anonymous heap-ই ৫১২MB পেরোয় তবে **OOM Killer** `SIGKILL` (`Exit Code 137`) পাঠিয়ে সাথে সাথে প্রসেস মেরে ফেলে!", "Linux reclaims clean page cache first; only non-reclaimable memory breaching `memory.max` triggers `OOMKilled` (`137`)."),
    },
    visualizerId: "process-fork-tree",
    visualizerIntro: t("প্রসেস ট্রি ও PID আইসোলেশন ধারণা মিলিয়ে দেখে নাও।", "Connect host process trees to isolated container PID 1 views."),
    codeExample: {
      title: t("Creating Isolated Namespaces (Conceptual) — C / Rust / C#", "Namespace & cgroup v2 Checks — C / Rust / C#"),
      description: t("Linux `unshare` ও cgroups v2 ফাইল সিস্টেম পড়া।", "Inspect cgroups v2 memory limits directly from `/sys/fs/cgroup`."),
      c: {
        code: `// CLI demo: unshare --pid --fork --mount-proc bash
#include <stdio.h>
int main(void) {
    FILE *f = fopen("/sys/fs/cgroup/memory.max", "r");
    char buf[64] = {0};
    if (f) { fgets(buf, sizeof(buf), f); fclose(f); printf("memory.max=%s", buf); }
    else puts("Run inside Linux cgroups v2");
    return 0;
}`,
        note: t("কন্টেইনার ভেতর থেকে `free -h` হোস্টের RAM দেখায় — আসল লিমিট থাকে `/sys/fs/cgroup/memory.max`-এ!", "Always read cgroup files, not host `/proc/meminfo`, for container caps."),
        runCmd: "gcc cg.c -o cg && ./cg",
      },
      rust: {
        code: `fn main() {
    let lim = std::fs::read_to_string("/sys/fs/cgroup/memory.max").unwrap_or("n/a".into());
    println!("cgroup memory.max = {}", lim.trim());
}`,
        note: t("PID 1 হিসেবে তোমার অ্যাপ চালালে সে SIGTERM অটো হ্যান্ডল করে না — `tini`/ইনিট হ্যান্ডলার দাও।", "PID 1 ignores default SIGTERM unless explicitly handled!"),
        runCmd: "rustc cg.rs && ./cg",
      },
      csharp: {
        code: `// .NET 8+ GC automatically respects cgroups v2 memory.max & cpu.max!
Console.WriteLine($"GC AvailableMemory={GC.GetGCMemoryInfo().TotalAvailableMemoryBytes}");`,
        note: t("আধুনিক .NET, JVM (17+) ও Go (1.25+) সরাসরি cgroup সীমা পড়ে নেয়।", "Modern runtimes are cgroup-aware out of the box."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("কন্টেইনার = প্রসেস + Namespaces + cgroups + overlayfs", "No Hidden Hypervisor"), detail: t("সব কন্টেইনার হোস্টের একই Linux কার্নেল শেয়ার করে — তাই কার্নেল বাগ সব কন্টেইনারকে প্রভাবিত করে।", "Shared kernel means container isolation is weaker than VM hardware boundaries.") },
      { title: t("CFS Throttling এড়াও", "Watch `cpu.stat` `nr_throttled`"), detail: t("CPU limit না দিয়ে অনেক ল্যাটেন্সি-সেন্সিটিভ অ্যাপে শুধু `requests` + HPA ব্যবহার করা হয়।", "Monitor `nr_throttled` when P99 spikes despite low average CPU.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("Linux Containers", "Containers"), c: t("মিলিসেকেন্ড স্টার্টআপ, কম ওভারহেড", "Fast boot & dense packing"), rust: t("শেয়ার্ড কার্নেল (বেশি অ্যাটাক সারফেস)", "Shared kernel"), csharp: t("নিজস্ব বিশ্বস্ত মাইক্রোসার্ভিস", "Trusted microservices") },
      { label: t("MicroVMs (Firecracker)", "Firecracker MicroVM"), c: t("হার্ডওয়্যার-লেভেল আইসোলেশন", "Strong VM isolation"), rust: t("অল্প বেশি মেমোরি ও স্টার্টআপ", "Small extra overhead"), csharp: t("আনট্রাস্টেড কোড/AI স্যান্ডবক্স", "Untrusted code sandboxes") },
    ],
    quiz: [
      { id: "os-ns-1", question: t("কন্টেইনারের ভেতরে **`exit code 137`** দেখা গেলে প্রায় নিশ্চিতভাবে কী ঘটেছে?", "A container exits with code `137` (`128 + 9`). Most common root cause?"), options: [t("সিনট্যাক্স এরর", "Syntax error"), t("cgroup `memory.max` ছাড়িয়ে **SIGKILL / OOMKilled**!", "SIGKILL from cgroup OOM killer (`memory.max` exceeded)"), t("DNS টাইমআউট", "DNS timeout"), t("পোর্ট ব্যস্ত", "Port busy")], correctIndex: 1, explanation: t("128 + SIGKILL(9) = 137।", "Check `kubectl describe pod` or `dmesg` for OOM events."), },
      { id: "os-ns-2", question: t("কোন Linux প্রিমিটিভটি কন্টেইনারের ভেতরে অ্যাপকে `PID 1` মনে করায়?", "Which Linux feature makes a container process see itself as PID 1?"), options: [t("cgroups v2", "cgroups v2"), t("PID Namespace", "PID Namespace"), t("overlayfs", "overlayfs"), t("iptables", "iptables")], correctIndex: 1, explanation: t("Namespace দৃষ্টিসীমা আলাদা করে; cgroup রিসোর্স মাপে।", "PID namespace virtualizes process IDs."), },
      { id: "os-ns-3", question: t("একটি সার্ভিসের গড় CPU মাত্র ২৫%, তবুও P99 ল্যাটেন্সি হঠাৎ ২০০ms থেকে ৯০০ms হচ্ছে। কোন cgroup মেট্রিক দেখবে?", "Average CPU is only 25%, yet P99 latency spikes wildly. Which cgroup v2 stat reveals hidden starvation?"), options: [t("`io.stat`", "`io.stat`"), t("`cpu.stat` (`nr_throttled` / `throttled_usec`)", "`cpu.stat` `nr_throttled`"), t("`pids.current`", "`pids.current`"), t("`free -h`", "`free -h`")], correctIndex: 1, explanation: t("১০০ms কোটা ১০ms-এ খরচ করে ফেললে বাকি ৯০ms থ্রেড আটকে থাকে!", "Short CPU bursts get throttled until the next CFS period."), },
      { id: "os-ns-4", question: t("আনট্রাস্টেড AI/ইউজারের কোড রান করতে সাধারণ Docker কন্টেইনার যথেষ্ট নয় কেন?", "Why aren't plain Docker containers recommended alone for running untrusted user code?"), options: [t("ধীর স্টার্টআপ", "Slow start"), t("সব কন্টেইনার হোস্টের একই Linux কার্নেল শেয়ার করে (kernel escape ঝুঁকি)", "Shared host kernel widens container-escape risk"), t("JSON বন্ধ", "No JSON"), t("UDP বন্ধ", "No UDP")], correctIndex: 1, explanation: t("gVisor বা Firecracker MicroVM ব্যবহার করো।", "Add Firecracker MicroVMs or gVisor sandboxing."), },
    ],
    furtherReading: [REF_NAMESPACES, REF_CGROUPS],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("মূল শব্দ:", "Terms:"), terms: [{ term: "overlayfs", meaning: t("রিড-অনলি ইমেজ লেয়ারের ওপর একটি রাইটেবল কপি-অন-রাইট স্তর।", "Layered copy-on-write filesystem backing containers.") }, { term: "CFS Throttling", meaning: t("CPU কোটা শেষ হলে বাকি পিরিয়ডের জন্য প্রসেস পজ রাখা।", "Kernel pacing when `cpu.max` quota depletes.") }] },
      naiveExample: { heading: t("Naive: কন্টেইনারে root ইউজার + PID 1 হ্যান্ডলিং নেই", "Naive: Running App as Root PID 1"), intro: t("গ্রেসফুল শাটডাউনের বদলে প্রতিবার ১০–৩০ সেকেন্ড ঝুলে SIGKILL খায়।", "SIGTERM ignored until forced kill."), lang: "c", code: `/* Dockerfile: CMD ["my-app"]  -- runs as root, ignores SIGTERM as PID 1! */`, output: `kubectl delete pod hangs 30s -> exit 137`, whyItFailed: [t("Linux কার্নেল PID 1-এর জন্য ডিফল্ট SIGTERM অ্যাকশন বাদ দেয়!", "Handle SIGTERM explicitly or wrap with `tini` (`docker run --init`).")] },
      microSteps: [{ stepTitle: t("১. Namespaces + pivot_root", "1. Isolate Views"), explain: t("`unshare -pfm` দিয়ে PID ও mount আলাদা করো।", "Drop into isolated namespace."), lang: "c", code: "unshare --pid --fork --mount-proc bash", output: "ps aux shows PID 1 bash", breakdown: [t("হোস্টের বাকি প্রসেস অদৃশ্য!", "Only child processes visible.")] }],
      traps: [
        { title: t("Trap 1: Host `free -h` Confusion", "App Allocates Based on Host RAM"), severity: "crash", lang: "c", incorrectCode: `/* Size pool/cache to 80% of /proc/meminfo (64GB host!) */`, errorOutput: `OOMKilled instantly inside 1GB container!`, correctCode: `/* Read /sys/fs/cgroup/memory.max (or use cgroup-aware runtime) */`, explanation: t("`/proc/meminfo` কন্টেইনারের সীমা জানায় না (LXCFS ছাড়া)।", "Check cgroup v2 limits directly."), },
        { title: t("Trap 2: Tight `cpu.max` on Bursty APIs", "Severe CFS Tail Latency"), severity: "perf", lang: "c", incorrectCode: `/* K8s resources.limits.cpu: "200m" on multi-threaded web server */`, errorOutput: `500ms stalls while nr_throttled climbs every second!`, correctCode: `/* Right-size limits or monitor nr_throttled < 5% */`, explanation: t("অতিরিক্ত ছোট CPU limit প্যারালাল থ্রেডকে মিলিসেকেন্ডেই থামিয়ে দেয়।", "Avoid overly restrictive CPU limits on latency-sensitive pods."), },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** Namespace vs cgroup? **Senior:** Rootless containers ও User Namespace (`subuid`) কীভাবে প্রিভিলেজ এসকেলেশন থামায়? **Staff+:** K8s-এ Guaranteed vs Burstable QoS class OOM score (`oom_score_adj`) কীভাবে নির্ধারণ করে?", "**Staff+:** Guaranteed QoS pods get evicted last; always match CPU/memory requests carefully for Tier-0 workloads.") }], checklist: [t("Non-root + `tini`/SIGTERM।", "Safe PID 1."), t("`nr_throttled` মনিটর করা হচ্ছে।", "Throttling alerts active.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Inspect Container cgroups", "Mini Challenge: Mini Container Lab"), prompt: t("Linux/WSL-এ `unshare --pid --fork --mount-proc bash` চালিয়ে `ps aux` ও `/sys/fs/cgroup/memory.max` যাচাই করো।", "Spawn a PID+mount namespace shell and inspect its cgroup v2 stats."), hint: t("Docker না থাকলে শুধু `unshare` কমান্ডেই PID 1 দেখা যায়।", "No daemon needed to see container primitives."), lang: "c", sampleSolution: `// unshare --uts --pid --fork --mount-proc bash`, variationTwists: [{ title: t("Throttle Check", "Inspect `cpu.stat`"), prompt: t("`cat /sys/fs/cgroup/cpu.stat` থেকে `nr_throttled` হিসাব করো।", "Calculate throttled percentage.") }] },
      nextBridge: { text: t("এবার Linux কার্নেলের আধুনিক সুপারপাওয়ার: **eBPF (Zero-Overhead Observability & XDP Security)**!", "Next: verified sandboxed kernel programs — eBPF tracing, maps, and XDP networking!"), nextSlug: "os-ebpf-basics-observability-security", nextTitle: t("eBPF Basics & XDP", "eBPF Basics & XDP") },
    },
  },

  // 2. eBPF Basics (Observability, Tracing & XDP Networking)
  {
    slug: "os-ebpf-basics-observability-security",
    stageId: 2,
    order: 261,
    codeMode: "tri-lang",
    osCurriculumTier: 4,
    title: t(
      "eBPF বেসিকস: নিরাপদ কার্নেল প্রোগ্রাম, kprobes, Maps ও XDP নেটওয়ার্কিং",
      "eBPF Basics: Verifier, Maps, kprobes & XDP Observability/Security",
    ),
    shortTitle: t("eBPF Basics & XDP", "eBPF Basics & XDP"),
    summary: t(
      "কার্নেল মডিউল ক্র্যাশের ভয় ছাড়াই Linux কার্নেলের ভেতরে নিরাপদ কোড চালাও! **eBPF Verifier**, **Maps**, **kprobes/tracepoints**, **XDP**, এবং **Cilium / `bpftrace` / Falco** কীভাবে প্রোডাকশনে ~1% CPU-তেই গভীর ভিজিবিলিটি দেয়!",
      "Run sandboxed, verified programs inside the Linux kernel: eBPF verifier safety rules, shared maps, kprobes vs tracepoints, XDP packet drops, and modern tools like Cilium & `bpftrace`.",
    ),
    readMinutes: 20,
    difficulty: "Advanced",
    prerequisites: ["os-linux-namespaces-cgroups-containers"],
    whyItMatters: t(
      "অ্যাপের ভেতরে প্রিন্ট লগ বা `strace` দিলে প্রোডাকশন ১০× স্লো হয়ে যায়! আর **eBPF** দিয়ে সার্ভিস রিস্টার্ট ছাড়াই যেকোনো পডের TCP ড্রপ, DNS ল্যাটেন্সি, সিসকল ও DDoS প্যাকেট ~1% ওভারহেডে লাইভ দেখা যায়!",
      "Unlike `strace` (which pauses processes on every syscall) or brittle kernel modules (which panic the box), eBPF safely traces and filters events at near-native speed.",
    ),
    mentalModel: {
      heading: t("কার্নেলের ভেতরের স্যান্ডবক্সড ব্রাউজার-ইঞ্জিন (JS-এর মতো, তবে C→Bytecode)", "A Verified VM Safely Hooking Kernel Events"),
      paragraphs: [
        t(
          "**eBPF Verifier:** প্রোগ্রাম লোড করার আগেই কার্নেল কঠোরভাবে চেক করে — **অসীম লুপ নেই**, **আউট-অব-বাউন্ডস মেমোরি নেই**, **নাল পয়েন্টার ডিরেফারেন্স নেই**। পাস না করলে কার্নেল লোডই হতে দেয় না!",
          "**The Verifier:** Statically proves termination, memory bounds, and valid pointer access before JIT-compiling bytecode inside the kernel.",
        ),
        t(
          "**eBPF Maps:** কার্নেল প্রোগ্রাম ও ইউজার-স্পেস CLI (যেমন Prometheus exporter / `bpftrace`)-এর মধ্যে দ্রুত হিস্টোগ্রাম/কাউন্টার আদান-প্রদান করার শেয়ার্ড ডেটা স্ট্রাকচার।",
          "**Maps:** Shared key-value arrays, hash maps, and ring buffers bridging kernel probes to user-space observability agents.",
        ),
      ],
      analogy: t("আগে কার্নেলে কিছু দেখতে গেলে খোলা মস্তিষ্কে অস্ত্রোপচার (kernel module — একটু ভুলেই পুরো OS ক্র্যাশ!)। eBPF মানে **ভেরিফায়েড এন্ডোস্কোপি ক্যামেরা** — ভেতরে ঢুকার আগেই গার্ড চেক করে কোনো ক্ষতি করতে পারবে কি না!", "Kernel modules are risky open surgery; eBPF is a verified safety camera."),
    },
    predictPuzzle: {
      prompt: t("একটি eBPF প্রোগ্রামে আনবাউন্ডেড `while (1)` লুপ বা চেক না করা অ্যারে ইনডেক্স `arr[user_idx]` লিখে লোড করলে কী হবে?", "You try loading an eBPF program with an unbounded loop or unchecked array access. What happens?"),
      answer: t("**eBPF Verifier লোড করার সময়ই রিজেক্ট করবে!** কার্নেল ক্র্যাশ বা হ্যাং হওয়ার কোনো সুযোগই নেই — ইউজারস্পেসে নিরাপদে এরর ফিরে আসে।", "**Rejected by the kernel verifier before running a single instruction!** Zero kernel panic risk."),
    },
    visualizerId: "paging-tlb",
    visualizerIntro: t("কার্নেল বনাম ইউজার-স্পেস ট্রানজিশন কস্টের ধারণা দেখে নাও।", "Visualize why in-kernel aggregation avoids costly context switches."),
    codeExample: {
      title: t("Tracing Syscalls & Latency via `bpftrace` One-Liners", "eBPF `bpftrace` Patterns — C / Rust / C#"),
      description: t("প্রোডাকশনে অ্যাপ কোড না ছুঁয়েই syscall/latency হিস্টোগ্রাম।", "Zero-instrumentation tracing examples using `bpftrace`."),
      c: {
        code: `/* bpftrace one-liner — histogram of read() latency:
   sudo bpftrace -e 'tracepoint:syscalls:sys_enter_read { @s[tid]=nsecs; }
     tracepoint:syscalls:sys_exit_read /@s[tid]/ { @us=hist((nsecs-@s[tid])/1000); delete(@s[tid]); }' */
#include <stdio.h>
int main(void) { puts("Prefer tracepoints over kprobes (stable ABI across kernel versions)!"); return 0; }`,
        note: t("`kprobe` কার্নেল ইন্টারনাল ফাংশনে লাগে (ভার্সন ভেদে বদলায়); `tracepoint` স্থায়ী ABI!", "Prefer stable `tracepoint` hooks over internal `kprobe` functions."),
        runCmd: "gcc ebpf_note.c -o ebpf_note && ./ebpf_note",
      },
      rust: {
        code: `fn main() {
    // Rust ecosystem: Aya (pure-Rust eBPF without clang/libbpf C toolchain!)
    println!("Use Aya for memory-safe Rust eBPF + user-space loaders");
}`,
        note: t("Rust-এ `Aya` দিয়ে eBPF কার্নেল ও ইউজারস্পেস দুটোই পিওর Rust-এ লেখা যায়!", "Aya lets you build CO-RE eBPF programs purely in Rust."),
        runCmd: "rustc ebpf_note.rs && ./ebpf_note",
      },
      csharp: {
        code: `// eBPF complements OpenTelemetry — zero app code changes needed for L4/DNS/TLS metrics!
Console.WriteLine("XDP drops DDoS packets at NIC driver before sk_buff allocation.");`,
        note: t("XDP (`eXpress Data Path`) কার্নেল TCP/IP স্ট্যাকে ঢোকার আগেই DDoS ড্রপ করে!", "XDP handles tens of millions of packets/sec per core."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("Verifier = ক্র্যাশ-মুক্ত গ্যারান্টি", "Statically Verified Safety"), detail: t("সীমিত স্ট্যাক (512B), বাউন্ডেড লুপ ও নাল-চেক বাধ্যতামূলক।", "Bounded stack and verified pointer bounds keep kernels safe.") },
      { title: t("Tracepoints > Kprobes", "ABI Stability"), detail: t("কার্নেল আপগ্রেডে `kprobe` নাম বদলে যেতে পারে — `tracepoint` স্থায়ী।", "Use CO-RE (BTF) + tracepoints for portable tooling.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("eBPF (`bpftrace`/Cilium)", "eBPF"), c: t("~1% ওভারহেড, জিরো রিস্টার্ট", "Near-zero overhead, no restart"), rust: t("verifier সীমাবদ্ধতা, নতুন কার্নেল (5.8+) দরকার", "Kernel version & verifier limits"), csharp: t("প্রোডাকশন নেটওয়ার্ক, DDoS (XDP), প্রোফাইলিং", "Live prod tracing & Cilium") },
      { label: t("`strace`", "`strace`"), c: t("সব সিস্টেমে তাৎক্ষণিক সহজ", "Ubiquitous & quick"), rust: t("প্রতি syscall-এ ২x context switch — ১০× স্লো!", "Massive slowdown via ptrace"), csharp: t("শুধু লোকাল/অফলাইন ডিবাগ", "Local debugging only") },
    ],
    quiz: [
      { id: "os-eb-1", question: t("প্রোডাকশনে হাই-QPS সার্ভিসে `strace` চালানোর বদলে **eBPF** ভালো কেন?", "Why prefer eBPF over `strace` on a high-QPS production API?"), options: [t("রঙিন আউটপুট", "Colors"), t("`strace` প্রতি syscall-এ `ptrace` স্টপ ঘটিয়ে ১০×+ স্লো করে; eBPF কার্নেলেই ~1% ওভারহেডে এগ্রিগেট করে", "eBPF avoids `ptrace` stop-the-world stalls and aggregates in kernel"), t("Windows-এ চলে", "Windows only"), t("DNS ফাস্ট", "Faster DNS")], correctIndex: 1, explanation: t("`strace` হাই-লোড প্রোডাকশনে আউটেজ ঘটাতে পারে।", "Never attach `strace` blindly to busy prod processes."), },
      { id: "os-eb-2", question: t("কোন কম্পোনেন্টটি eBPF প্রোগ্রামে অসীম লুপ বা অবৈধ মেমোরি অ্যাক্সেস আটকে দেয়?", "What prevents an eBPF program from crashing or hanging the Linux kernel?"), options: [t("GCC", "GCC"), t("eBPF Verifier", "eBPF Verifier"), t("Docker daemon", "Docker"), t("Garbage Collector", "GC")], correctIndex: 1, explanation: t("Verifier পাস করলেই কেবল JIT কম্পাইল হয়ে লোড হয়।", "Static verification runs before any instruction executes."), },
      { id: "os-eb-3", question: t("**XDP** সাধারণ `iptables`-এর চেয়ে DDoS ড্রপে এত দ্রুত কেন?", "Why can XDP drop DDoS packets far faster than `iptables`?"), options: [t("GPU ব্যবহার করে", "Uses GPU"), t("কার্নেল `sk_buff` অ্যালোকেট ও TCP/IP স্ট্যাকে যাওয়ার **আগেই** NIC ড্রাইভার লেভেলে ড্রপ করে!", "Drops packets right at the NIC driver before allocating `sk_buff`"), t("UDP বাদ দেয়", "Drops UDP"), t("DNS ক্যাশ", "DNS")], correctIndex: 1, explanation: t("Cloudflare-এর মতো বড় CDN লাখ লাখ PPS ড্রপ করে XDP দিয়ে।", "Avoids expensive per-packet kernel memory allocation."), },
      { id: "os-eb-4", question: t("কার্নেল আপগ্রেডে ভাঙবে না — এমন হুক কোনটি?", "Which eBPF hook offers a stable ABI across Linux kernel upgrades?"), options: [t("`tracepoint`", "`tracepoint`"), t("র‍্যান্ডম ইন্টারনাল `kprobe`", "Arbitrary internal `kprobe`"), t("Raw memory poke", "Raw poke"), t("Hardcoded offset", "Offset")], correctIndex: 0, explanation: t("`tracepoint` কার্নেল ডেভেলপারদের দ্বারা স্থিতিশীল রাখা হয়।", "Use tracepoints + CO-RE (BTF) when possible."), },
    ],
    furtherReading: [REF_EBPF],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("eBPF টার্ম:", "Terms:"), terms: [{ term: "BTF / CO-RE", meaning: t("Compile Once – Run Everywhere (ভিন্ন কার্নেল ভার্সনেও চলে)।", "Portable eBPF without shipping kernel headers.") }, { term: "XDP", meaning: t("eXpress Data Path — দ্রুততম প্যাকেট প্রসেসিং হুক।", "Driver-level programmable packet hook.") }] },
      naiveExample: { heading: t("Naive: হাই-ট্রাফিক Nginx-এ `strace -p`", "Naive: Attaching `strace` to Busy Prod"), intro: t("থ্রুপুট ৫,০০০ RPS থেকে ৫০০ RPS-এ নেমে এল।", "Severe production latency outage."), lang: "c", code: `/* strace -f -p $(pgrep nginx)  // double context switch per syscall! */`, output: `API p99 jumps 15ms -> 1,400ms; alerts fire!`, whyItFailed: [t("প্রতি syscall-এ প্যারেন্ট-চাইল্ড প্রসেস থামিয়ে কনটেক্সট সুইচ হয়।", "Use `bpftrace`/`opensnoop`/`tcpretrans` instead.")] },
      microSteps: [{ stepTitle: t("১. Hook + Map", "1. Tracepoint + Histogram"), explain: t("শুধু হিস্টোগ্রাম/কাউন্টার কার্নেলে রাখো — প্রতি ইভেন্ট প্রিন্ট করো না!", "Aggregate inside kernel maps."), lang: "c", code: "@latency_us = hist((nsecs - @start[tid]) / 1000);", output: "Minimal CPU overhead", breakdown: [t("ইউজারস্পেসে ১M ইভেন্ট কপি হয় না।", "Zero event storm.")] }],
      traps: [
        { title: t("Trap 1: Printing Every Packet via RingBuf", "High Perf Overhead"), severity: "perf", lang: "c", incorrectCode: `/* bpf_printk() inside high-frequency TCP hot path */`, errorOutput: `Trace pipe flooded, CPU overhead spikes`, correctCode: `/* Aggregate into PERCPU_HASH map; poll every 1s from user space */`, explanation: t("গরম পাথে সবসময় per-CPU map এগ্রিগেশন করো।", "Never log synchronously per packet in prod."), },
        { title: t("Trap 2: Granting `CAP_BPF` Broadly", "Over-Privileged Container"), severity: "security", lang: "c", incorrectCode: `/* privileged: true on every app pod just to debug */`, errorOutput: `Full container escape surface exposed`, correctCode: `/* Isolate eBPF agents to dedicated DaemonSet with minimal caps */`, explanation: t("eBPF অ্যাক্সেস কেবল ডেডিকেটেড অবজারভেবিলিটি/সিকিউরিটি এজেন্টে সীমিত রাখো।", "Restrict BPF capabilities tightly."), },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** eBPF vs kernel module? **Senior:** Cilium কীভাবে `iptables` O(N) লিস্ট বাদ দিয়ে eBPF O(1) হ্যাশ ম্যাপ দিয়ে K8s নেটওয়ার্ক ফাস্ট করে? **Staff+:** OpenTelemetry (অ্যাপ-লেভেল স্প্যান) ও eBPF (L4/SSL/kernel প্রোফাইলিং) একসাথে কীভাবে ব্যবহার করবে?", "**Staff+:** Pair OTel for business context with eBPF for zero-instrumentation kernel/TLS/CPU flamegraphs.") }], checklist: [t("Tracepoint + per-CPU map।", "Low overhead."), t("`strace` প্রোডে নয়।", "Safe live triage.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Trace Slow Disk Reads", "Mini Challenge: `bpftrace` Latency"), prompt: t("Linux-এ `bpftrace` দিয়ে ফাইল খোলার (`openat`) টপ-৫ কলিং প্রসেস গুনার ১-লাইনার লেখো।", "Write a `bpftrace` one-liner counting `openat` calls per process (`comm`)."), hint: t("`@opens[comm] = count();`।", "Use `tracepoint:syscalls:sys_enter_openat`."), lang: "c", sampleSolution: `// bpftrace -e 'tracepoint:syscalls:sys_enter_openat { @opens[comm] = count(); }'`, variationTwists: [{ title: t("Latency Hist", "Add Duration"), prompt: t("`sys_enter` ও `sys_exit` জুড়ে `hist()` বানাও।", "Measure syscall latency.") }] },
      nextBridge: { text: t("এবার ল্যাঙ্গুয়েজ টুলচেইনের মুকুটমণি: **Compiler & Interpreter Design (Crafting Interpreters)**!", "Next: Lexer → Pratt Parser → AST → Bytecode VM compiler architecture!"), nextSlug: "sys-compiler-interpreter-design", nextTitle: t("Compiler & Interpreter Design", "Compiler & Interpreter Design") },
    },
  },
];
