import type { BiText, LessonData } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

export const DEVOPS_CORE_LESSONS: LessonData[] = [
  // =========================================================================
  // 1. devops-linux-systemd-diagnostics
  // =========================================================================
  {
    slug: "devops-linux-systemd-diagnostics",
    stageId: 10,
    order: 1001,
    codeMode: "devops-sre",
    tradeoffColumns: ["Linux / systemd", "Diagnostics CLI", "Hardening / Bash"],
    title: t(
      "প্রোডাকশন Linux ও শেল অটোমেশন: systemd, journalctl, SSH Hardening, ss/strace ও Bash Safety",
      "Production Linux & Host Diagnostics: systemd, journalctl, SSH Hardening, ss/strace & Safe Bash",
    ),
    shortTitle: t("Linux, systemd & Diagnostics", "Linux, systemd & Diagnostics"),
    summary: t(
      "লাইভ সার্ভার হ্যাং করলে বা হঠাৎ SSH অ্যাটাক এলে প্রথম ৫ মিনিটে কী করবে? `UNIX & Linux SysAdmin Handbook` অনুসারে **systemd সার্ভিস লাইফসাইকেল**, **persistent `journalctl`**, **SSH hardening**, **`ss` / `strace` / `lsof` ডিবাগিং** এবং ক্র্যাশ-মুক্ত **`set -euo pipefail`** Bash স্ক্রিপ্টিং — শূন্য থেকে সিনিয়র।",
      "What do you do in the first 5 minutes when a live Linux host stalls? Master **systemd units**, **persistent `journalctl`**, **SSH hardening**, **`ss` / `strace` live triage**, and safe **`set -euo pipefail`** Bash automation grounded in the UNIX & Linux SysAdmin Handbook.",
    ),
    readMinutes: 25,
    difficulty: "Beginner",
    prerequisites: ["ipv4-tcp-tls-handshake"],
    whyItMatters: t(
      "যতই Kubernetes বা ক্লাউড ব্যবহার করো না কেন, ভেতরের প্রতিটি কন্টেইনারই চলে একটি Linux কার্নেলের ওপর! প্রোডাকশনে যখন পোর্ট আটকে যায়, ডিস্ক পূর্ণ হয়, বা সার্ভিস লুপে ক্র্যাশ করে — তখন `journalctl`, `ss`, `strace` এবং নিরাপদ Bash ছাড়া কোনো উপায় নেই।",
      "Every cloud VM and container runs on Linux. When ports jam, disks fill, or services crash-loop at 3 AM, `systemd`, `journalctl`, `ss`, `strace`, and safe Bash resolve incidents fast.",
    ),
    mentalModel: {
      heading: t("সার্ভার হলো একটি ২৪/৭ দোকান — আর `systemd` হলো ম্যানেজার!", "A Server Is a 24/7 Shop — `systemd` Is the Manager"),
      paragraphs: [
        t(
          "**`L0–L2` Absolute Zero:** তুমি যখন নিজের কম্পিউটারে কোড চালাও, টার্মিনাল বন্ধ করলেই অ্যাপ বন্ধ হয়ে যায়। কিন্তু প্রোডাকশন সার্ভারে অ্যাপকে রাতদিন চলতে হয়, ক্র্যাশ করলে **নিজে থেকেই রিস্টার্ট** হতে হয়, আর সার্ভার রিবুট হলে অটোমেটিক চালু হতে হয় — Linux-এ এই দায়িত্ব নেয় **`systemd`** (`systemctl`)।",
          "**`L0–L2` Absolute Zero:** Closing your laptop kills a local app; production services must run 24/7, auto-restart on crash, and start on boot. On modern Linux, **`systemd`** is that supervisor.",
        ),
        t(
          "**লগ ও ডায়াগনস্টিকস (`UNIX Handbook` Ch 2 & Ch 10):** `/etc/systemd/journald.conf`-এ `Storage=persistent` না থাকলে রিবুটের পর আগের ক্র্যাশ লগ উধাও হয়ে যায়! আর `journalctl -u api -f --since \"10 min ago\"` দিয়ে লাইভ সার্ভিস লগ দেখা যায়। নেটওয়ার্ক/পোর্ট আটকালে **`ss -tulpn`**, সিস্টেম কল আটকে আছে কি না দেখতে **`strace -p <pid>`** ব্যবহার করো।",
          "**Logs & Triage (`UNIX Handbook` Ch 2 & Ch 10):** Set `Storage=persistent` in `/etc/systemd/journald.conf` so crash logs survive reboots. Pair `journalctl -u api --since \"10 min ago\"` with `ss -tulpn` (sockets) and `strace -p <pid>` (syscalls).",
        ),
      ],
      analogy: t(
        "`systemd` হলো শপিংমলের সিকিউরিটি ম্যানেজার, `journalctl` হলো সিসিটিভি লগবুক, `ss` হলো খোলা দরজা-জানালার তালিকা, আর `strace` হলো এক্স-রে মেশিন!",
        "`systemd` is the night manager, `journalctl` is the CCTV logbook, `ss` lists every open door, and `strace` is the X-ray revealing which syscall stalled.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি Bash ডিপ্লয় স্ক্রিপ্টের শুরুতে `#!/bin/bash` লেখা, কিন্তু `set -euo pipefail` নেই। লাইন ৩-এ `curl https://bad.url | tar -xz` ফেল করলো, তবুও স্ক্রিপ্টের শেষে `Deploy Succeeded! (exit 0)` প্রিন্ট হলো! কেন?",
        "A Bash deploy script runs `curl https://bad.url | tar -xz` without `set -euo pipefail`. `curl` fails, yet the script reports `exit 0`! Why?",
      ),
      answer: t(
        "ডিফল্ট শেল পাইপলাইনের **শুধু শেষ কমান্ডের** exit code চেক করে — আর `-e` না থাকলে মাঝের এরর উপেক্ষা করে চলতেই থাকে! তাই সব প্রোডাকশন Bash স্ক্রিপ্টের শুরুতে **`set -euo pipefail`** বাধ্যতামূলক।",
        "Shell pipelines return only the **last command's** status by default, and errors don't abort unless `-e` is set. Always start automation with `set -euo pipefail`.",
      ),
    },
    visualizerId: "k8s-rollout-probes",
    visualizerIntro: t(
      "Linux সার্ভিস লাইফসাইকেল, `SIGTERM` ও graceful shutdown কীভাবে Kubernetes পডেও কাজ করে তা নিচের ভিজ্যুয়ালাইজারে দেখে রাখো।",
      "Explore how Linux signals, `SIGTERM`, and graceful shutdown carry directly into Kubernetes pod lifecycles below.",
    ),
    codeExample: {
      title: t("Safe Bash + Hardened systemd Unit + SSH Hardening (Bash · YAML · Config)", "Safe Bash + Hardened systemd Unit + SSH Config"),
      description: t("ডায়াগনস্টিক ও অটোমেশনের জন্য ৩টি রেডি প্রোডাকশন টেমপ্লেট।", "Three copy-ready host engineering templates."),
      bash: {
        code: `#!/usr/bin/env bash
set -euo pipefail  # Exit on error, unset var, or pipe failure!
IFS=$'\\n\\t'

# 1. Persistent journald logs for a unit (UNIX Handbook Ch 10)
journalctl -u food-api.service --since "15 min ago" -p err..emerg --no-pager

# 2. Check listening TCP/UDP ports & owning PIDs (replaces netstat)
ss -tulpn | grep -E ':(80|443|8080)\\s'

# 3. Quick syscall latency summary on a stuck worker
timeout 5 strace -c -p "$(pgrep -fo food-api)"`,
        note: t("`netstat`-এর বদলে আধুনিক Linux-এ `ss` অনেক দ্রুত ও সরাসরি kernel socket info দেখায়।", "Prefer `ss -tulpn` over legacy `netstat`, and bound `strace` with `timeout` in prod."),
        runCmd: "chmod +x triage.sh && ./triage.sh",
      },
      yaml: {
        code: `# /etc/systemd/system/food-api.service (INI-style unit)
[Unit]
Description=Food API Production Service
After=network-online.target
Wants=network-online.target

[Service]
User=foodapi
Group=foodapi
ExecStart=/usr/local/bin/food-api
Restart=on-failure
RestartSec=3s
NoNewPrivileges=true
ProtectSystem=strict
PrivateTmp=true
LimitNOFILE=65536

[Install]
WantedBy=multi-user.target`,
        note: t("`NoNewPrivileges=true`, `ProtectSystem=strict` ও `PrivateTmp=true` দিয়ে বিনামূল্যেই স্যান্ডবক্সিং নিরাপত্তা পাওয়া যায়।", "Systemd sandboxing directives dramatically shrink blast radius if the app is compromised."),
        runCmd: "sudo systemctl daemon-reload && sudo systemctl enable --now food-api",
      },
      hcl: {
        code: `# /etc/ssh/sshd_config.d/99-hardening.conf
PermitRootLogin no
PasswordAuthentication no
PubkeyAuthentication yes
AllowUsers deployops
MaxAuthTries 3
ClientAliveInterval 300
ClientAliveCountMax 2
# Always verify config BEFORE restarting sshd!
# sudo sshd -t && sudo systemctl reload sshd`,
        note: t("SSH রিলোড করার আগে কখনোই `sudo sshd -t` মিস করবে না — নইলে নিজেই সার্ভার থেকে লক-আউট হয়ে যাবে!", "Always run `sshd -t` and keep an open backup session before reloading SSH."),
        runCmd: "sudo sshd -t && sudo systemctl reload sshd",
      },
    },
    keyTakeaways: [
      { title: t("`set -euo pipefail` বাধ্যতামূলক", "Always Enable Strict Bash Mode"), detail: t("নীরব ব্যর্থতা ও আনসেট ভ্যারিয়েবল থেকে প্রোডাকশন বাঁচায়।", "Stops silent pipeline failures and accidental `rm -rf /$UNSET`.") },
      { title: t("`Storage=persistent` + `journalctl`", "Keep Crash Logs Across Reboots"), detail: t("রিবুট হলে ভলেটাইল লগ হারিয়ে যায় — persistent journald চালু রাখো।", "Persist journald so post-reboot forensics still have crash logs.") },
      { title: t("স্যান্ডবক্সড `systemd` + SSH Key-Only", "Harden Every Host by Default"), detail: t("non-root ইউজার, `ProtectSystem=strict`, এবং passwordless SSH বন্ধ করো।", "Disable root/password SSH and enable systemd sandboxing flags.") },
    ],
    tradeoffs: [
      { label: t("লগিং", "Logging"), c: t("`journalctl -u svc`", "`journalctl -u svc`"), rust: t("Structured stdout → Loki/OTel", "Structured stdout → Loki/OTel"), csharp: t("`/var/log` rotation", "logrotate hygiene") },
      { label: t("নিরাপত্তা", "Security"), c: t("`NoNewPrivileges` / `PrivateTmp`", "`NoNewPrivileges` / `PrivateTmp`"), rust: t("SSH key-only + `sshd -t`", "SSH key-only + `sshd -t`"), csharp: t("Unprivileged `User=`", "Unprivileged `User=`") },
      { label: t("ডিবাগ টুল", "Live Triage"), c: t("`ss -tulpn` / `lsof`", "`ss -tulpn` / `lsof`"), rust: t("`timeout 5 strace -c`", "`timeout 5 strace -c`"), csharp: t("`df -h` & `df -i` (inodes!)", "`df -h` & `df -i` (inodes!)") },
    ],
    quiz: [
      {
        id: "q-ops-lin-1",
        question: t("সার্ভার রিবুট হওয়ার পর আগের ক্র্যাশ লগ যেন `journalctl`-এ পাওয়া যায়, কোন সেটিং দরকার?", "Which setting preserves `journalctl` crash logs across Linux reboots?"),
        options: [t("`Storage=persistent` (`/etc/systemd/journald.conf`)", "`Storage=persistent` (`/etc/systemd/journald.conf`)"), t("`Storage=none`", "`Storage=none`"), t("`PermitRootLogin yes`", "`PermitRootLogin yes`")],
        correctIndex: 0,
        explanation: t("`UNIX & Linux SysAdmin Handbook` Ch 2 (p. 104) অনুযায়ী `Storage=persistent` ছাড়া জার্নাল লগ রিবুটে মুছে যেতে পারে।", "Setting `Storage=persistent` persists journal files on disk across reboots."),
      },
      {
        id: "q-ops-lin-2",
        question: t("একটি Bash পাইপলাইন `cmd1 | cmd2`-এ `cmd1` ফেল করলে স্ক্রিপ্ট থামাতে কোন লাইনটি দরকার?", "Which Bash line aborts the script when an earlier command inside a pipe fails?"),
        options: [t("`set -euo pipefail`", "`set -euo pipefail`"), t("`echo ok`", "`echo ok`"), t("`cd /tmp`", "`cd /tmp`")],
        correctIndex: 0,
        explanation: t("`-e` এররে থামায়, `-u` unset var ধরে, এবং `-o pipefail` পাইপের যেকোনো ধাপের ফেইল ধরতে দেয়।", "`pipefail` surfaces errors anywhere in a pipeline instead of masking them."),
      },
      {
        id: "q-ops-lin-3",
        question: t("`sshd_config` বদলে SSH রিলোড করার আগে কোন কমান্ড চালিয়ে সিনট্যাক্স যাচাই না করলে লক-আউট হতে পারো?", "Which command validates SSH configuration before reloading `sshd`?"),
        options: [t("`sudo sshd -t`", "`sudo sshd -t`"), t("`rm -rf /etc/ssh`", "`rm -rf /etc/ssh`"), t("`ping localhost`", "`ping localhost`")],
        correctIndex: 0,
        explanation: t("`sshd -t` (test mode) কোনো পরিবর্তন না করেই সিনট্যাক্স ও প্যারামিটার চেক করে।", "`sshd -t` catches typos before you lose remote access."),
      },
      {
        id: "q-ops-lin-4",
        question: t("ডিস্কে ২০ GB জায়গা ফাঁকা আছে (`df -h`), তবুও Linux বলছে `No space left on device`! কোন কমান্ড দিয়ে আসল কারণ ধরবে?", "`df -h` shows 20 GB free, yet writes fail with `No space left on device`! Which command exposes the culprit?"),
        options: [t("`df -i` (inode exhaustion!)", "`df -i` (inode exhaustion!)"), t("`ls -a`", "`ls -a`"), t("`whoami`", "`whoami`")],
        correctIndex: 0,
        explanation: t("কোটি কোটি ছোট ফাইল তৈরি হলে ডিস্ক ব্লক খালি থাকলেও **inode** শেষ হয়ে যায় — `df -i` সেটি দেখায়।", "Running out of inodes produces the same error as a full disk."),
      },
      {
        id: "q-ops-lin-5",
        question: t("`systemctl` সার্ভিস ফাইলকে ন্যূনতম প্রিভিলেজে চালাতে নিচের কোন ডাইরেক্টিভগুলো সেরা?", "Which `systemd` directives sandbox a service to limit blast radius?"),
        options: [
          t("`NoNewPrivileges=true`, `ProtectSystem=strict`, `PrivateTmp=true`", "`NoNewPrivileges=true`, `ProtectSystem=strict`, `PrivateTmp=true`"),
          t("`User=root`", "`User=root`"),
          t("`chmod 777 /`", "`chmod 777 /`"),
        ],
        correctIndex: 0,
        explanation: t("এগুলো read-only system tree, প্রাইভেট `/tmp` ও privilege escalation ব্লক নিশ্চিত করে।", "Hardened systemd units prevent privilege escalation and protect host files."),
      },
    ],
    furtherReading: [
      { title: "UNIX & Linux System Administration Handbook", author: "Evi Nemeth et al.", section: t("Ch 2 (p. 104) systemd & Ch 10 (pp. 346–348) journalctl", "Ch 2 (p. 104) systemd & Ch 10 (pp. 346–348) journalctl") },
      { title: "Linux Pocket Guide", author: "Daniel J. Barrett", section: t("Essential commands, pipes, permissions & networking", "Essential commands, pipes, permissions & networking") },
      { title: "roadmap.sh — DevOps Roadmap", author: "roadmap.sh", section: t("OS, Terminal, Linux & Shell foundations", "OS, Terminal, Linux & Shell foundations"), isFree: true, url: "https://roadmap.sh/devops" },
    ],
    deepChapter: {
      primer: {
        title: t("প্রাথমিক পরিভাষা (Linux Host)", "Pre-Flight Primer (Linux Host)"),
        intro: t("চারটি মৌলিক শব্দ:", "Four terms every operator uses daily:"),
        terms: [
          { term: "Unit File", meaning: t("`systemd`-কে বলে কীভাবে সার্ভিসটি চালাবে ও ক্র্যাশ করলে কী করবে।", "Declarative config describing a service lifecycle.") },
          { term: "inode", meaning: t("ফাইলের মেটাডেটা ঠিকানা — এটি ফুরিয়ে গেলেও নতুন ফাইল তৈরি হয় না!", "Metadata slot; exhausting inodes blocks writes even with free GB.") },
          { term: "Syscall", meaning: t("ইউজার অ্যাপ কার্নেলের কাছে ফাইল/নেটওয়ার্ক চাওয়ার দরজা (`strace` এটি দেখে)।", "Kernel boundary request inspected with `strace`.") },
          { term: "Strict Mode", meaning: t("Bash-এর `set -euo pipefail` — প্রথম ভুলেই থেমে যাওয়া।", "Fail-fast Bash header preventing silent partial runs.") },
        ],
      },
      naiveExample: {
        heading: t("সাধারণ ভুল: root হিসেবে `nohup app &` চালানো", "Naive Attempt: Running `nohup app &` as `root`"),
        intro: t("অনেক নতুন ডেভেলপার এভাবে প্রোডাকশন চালু করে:", "Classic fragile deployment pattern:"),
        lang: "bash",
        code: `sudo nohup ./food-api > app.log 2>&1 &
# Crashes at 2 AM? Never restarts!
# Server reboots? Stays DEAD!
# Disk fills up with app.log? No rotation!`,
        output: `2:14 AM: food-api panicked -> DOWN until morning!`,
        whyItFailed: [t("ক্র্যাশ রিস্টার্ট বা বুট অটো-স্টার্ট নেই।", "No crash supervision or boot startup."), t("`root` হিসেবে চলায় ১টি বাগে পুরো সার্ভার কম্প্রোমাইজ।", "Running as `root` maximizes exploit impact.")],
      },
      microSteps: [
        { stepTitle: t("ধাপ ১ (`L0–L2`): নন-রুট ইউজার ও পারমিশন", "Step 1 (`L0–L2`): Dedicated Non-Root User"), explain: t("অ্যাপের জন্য লগইন-ছাড়া ইউজার বানাও।", "Create a locked service account."), lang: "bash", code: `sudo useradd --system --no-create-home --shell /usr/sbin/nologin foodapi`, output: `uid=999(foodapi) gid=999(foodapi)`, breakdown: [t("`nologin` থাকায় এই ইউজার SSH দিয়ে ঢুকতে পারবে না।", "Blocks interactive login even if credentials leak.")] },
        { stepTitle: t("ধাপ ২ (`L3 Junior`): `systemd` ও `journalctl`", "Step 2 (`L3 Junior`): Supervised Unit & Logs"), explain: t("`Restart=on-failure` ও `Storage=persistent` চালু করো।", "Enable restart policies and persistent journals."), lang: "bash", code: `sudo systemctl status food-api --no-pager\njournalctl -u food-api -n 50 --no-pager`, output: `Active: active (running)`, breakdown: [t("সার্ভার রিবুট ও ক্র্যাশ — দুটোতেই অ্যাপ নিজে উঠে আসে।", "Automatic recovery on boot and panic.")] },
      ],
      traps: [
        { title: t("`rm -rf $BUILD_DIR/*` (খালি ভ্যারিয়েবলে `/` মুছে ফেলা!)", "Unquoted Empty Variable in `rm -rf`"), severity: "crash", lang: "bash", incorrectCode: `rm -rf $BUILD_DIR/*  # If BUILD_DIR is unset -> rm -rf /* !!`, errorOutput: `Catastrophic host wipe!`, correctCode: `set -euo pipefail\nrm -rf "\${BUILD_DIR:?must be set}"/*`, explanation: t("`${VAR:?msg}` ও `set -u` ছাড়া কখনোই destructive command চালাবে না।", "Guard destructive paths with `set -u` and `:?`.") },
        { title: t("সার্ভার `strace` অবাউন্ডেড চালানো", "Unbounded `strace` Slowing Hot Production Apps"), severity: "perf", lang: "bash", incorrectCode: `strace -p $PID  # Attaches indefinitely, drastically slowing hot syscalls!`, errorOutput: `Request latency spikes 10x during incident!`, correctCode: `timeout 5 strace -c -p $PID  # Bounded summary only`, explanation: t("`strace` প্রতি syscall-এ context switch করে — প্রোডাকশনে `timeout` দিয়ে সংক্ষিপ্ত summary নাও বা eBPF (`bpftrace`) ব্যবহার করো।", "Use short `timeout`-bounded `strace -c`, or low-overhead eBPF tools.") },
      ],
      advancedDive: {
        heading: t("সিনিয়র → Fellow (`L5–L9+`): কার্নেল টিউনিং ও eBPF", "Senior → Fellow (`L5–L9+`): Kernel & eBPF"),
        intro: t("কন্টেইনারের নিচে আসল Linux পাওয়ার:", "Under-the-hood Linux operations:"),
        blocks: [
          { title: t("`L5 Senior` · `sysctl`, `cgroups v2` ও File Descriptor Limit", "`L5 Senior` · `sysctl` & `cgroups v2`"), body: t("হাই-কনকারেন্সি সার্ভারে `LimitNOFILE`, `net.core.somaxconn`, `tcp_tw_reuse` এবং `cgroups v2` মেমোরি প্রেসার (PSI — `/proc/pressure/*`) মনিটর করো।", "Tune socket backlogs, FD limits, and monitor Linux PSI (`/proc/pressure/*`).") },
          { title: t("`L7–L9+ Principal/Fellow` · eBPF (`bpftrace` / Cilium / Tetragon)", "`L7–L9+` · Low-Overhead eBPF"), body: t("`strace`-এর বদলে প্রোডাকশনে **eBPF** (`bpftrace`, `Tetragon`) জিরো-পজ কার্নেল প্রোবিং ও রানটাইম সিকিউরিটি দেয়।", "Replace heavy ptrace debugging with eBPF probes for near-zero overhead observability & enforcement.") },
        ],
        checklist: [t("`set -euo pipefail` সব স্ক্রিপ্টে আছে?", "Strict Bash mode enabled?"), t("persistent `journald` চালু?", "Persistent journald enabled?"), t("SSH password login বন্ধ?", "Password SSH disabled?"), t("`systemd` sandboxing সক্রিয়?", "systemd sandboxing configured?")],
      },
      practicePrompt: {
        title: t("মিনি চ্যালেঞ্জ: Safe Disk Alert Script", "Mini Challenge: Safe Disk & Inode Check"),
        prompt: t("একটি strict-mode Bash স্ক্রিপ্ট লেখো যা ডিস্ক ব্যবহার > 85% হলে warning দেয় এবং exit 1 করে।", "Write a strict-mode Bash snippet warning and exiting 1 if root disk exceeds 85%."),
        hint: t("`df -P / | awk 'NR==2 {gsub(\"%\",\"\",$5); print $5}'` দিয়ে পার্সেন্টেজ বের করো।", "Parse POSIX `df -P /` output reliably."),
        lang: "bash",
        sampleSolution: `#!/usr/bin/env bash
set -euo pipefail
PCT="$(df -P / | awk 'NR==2 {gsub("%","",$5); print $5}')"
if (( PCT > 85 )); then
  echo "ALERT: / disk usage at \${PCT}%" >&2
  exit 1
fi`,
      },
      nextBridge: {
        text: t("একটা সার্ভার সামলাতে শিখলে! এবার এই অ্যাপটাকে **Docker টিফিন বক্সে নিরাপদ ও ছোট করে প্যাক** করার নিয়ম শিখো।", "Next: pack your app into minimal, digest-pinned, signed **Docker containers**."),
        nextSlug: "devops-docker-buildkit-supply-chain",
        nextTitle: t("Docker, BuildKit ও Supply Chain", "Docker, BuildKit & Supply Chain"),
      },
    },
  },

  // =========================================================================
  // 2. devops-docker-buildkit-supply-chain
  // =========================================================================
  {
    slug: "devops-docker-buildkit-supply-chain",
    stageId: 10,
    order: 1002,
    codeMode: "devops-sre",
    tradeoffColumns: ["Dockerfile / Runtime", "BuildKit Cache", "Supply Chain"],
    title: t(
      "Docker, BuildKit ও Supply-Chain সিকিউরিটি: Distroless, `ENV` Leak, `gosu`, Digest Pinning, SBOM ও SLSA",
      "Docker, BuildKit & Supply-Chain Security: Distroless, ENV Leaks, gosu, Digest Pinning, SBOM & SLSA",
    ),
    shortTitle: t("Docker & Supply Chain", "Docker & Supply Chain"),
    summary: t(
      "ছোট, দ্রুত এবং হ্যাকার-প্রতিরোধী কন্টেইনার বিল্ড করার ২০২৬ অফিসিয়াল স্ট্যান্ডার্ড (`docs.docker.com`): **Multi-stage & Distroless**, **`ENV` লেয়ার সিক্রেট লিক**, **`pipefail` মাস্কিং**, **`useradd --no-log-init` + `gosu` / PID 1**, **Digest Pinning (`@sha256:...`)**, **BuildKit cache/bind mounts**, **Build Checks**, **SBOM + SLSA Provenance (`in-toto JSON`)** এবং **Sigstore/Cosign**।",
      "Master 2026 production container engineering from `docs.docker.com`: multi-stage & Distroless, `ENV` layer secret leaks, `pipefail`, `--no-log-init` + `gosu`/PID 1, digest pinning, BuildKit cache/bind mounts, Build Checks, SBOM/SLSA attestations, and Cosign signing.",
    ),
    readMinutes: 28,
    difficulty: "Intermediate",
    prerequisites: ["devops-linux-systemd-diagnostics"],
    whyItMatters: t(
      "একটি সাধারণ ১.২ GB `FROM node:latest` ইমেজ শুধু ধীরই নয় — ওতে শত শত CVE, শেল/প্যাকেজ ম্যানেজার ও মিউটেবল ট্যাগ ঝুঁকি থাকে। আর ভুল করে `ENV API_KEY=...` + `RUN unset API_KEY` লিখলে সেই সিক্রেট চিরতরে ইমেজ লেয়ারে থেকে যায়!",
      "Bloated mutable `FROM ...:latest` images carry hundreds of CVEs and break reproducibility. Even worse, setting secrets via `ENV` and running `unset` leaves the secret permanently baked inside prior image layers.",
    ),
    mentalModel: {
      heading: t("রান্নাঘর (Builder Stage) বনাম পরিবেশনের প্লেট (Runtime Stage)!", "Kitchen (Build Stage) vs Dinner Plate (Minimal Runtime)"),
      paragraphs: [
        t(
          "**`L0–L2` Absolute Zero:** খাবার রান্না করার জন্য ছুরি, বটি, হাঁড়ি, চুলা সব লাগে (**Builder Stage**)। কিন্তু অতিথির টেবিলে শুধু রান্না করা খাবারটাই যাবে — ছুরি-বটি নয় (**Runtime / Distroless Stage**)! এভাবে ১.২ GB ইমেজ নেমে আসে ২০ MB-তে এবং হ্যাকার ঢুকলেও `sh`/`curl`/`apt` কিছুই পায় না!",
          "**`L0–L2` Absolute Zero:** Keep compilers and package tools in the **builder stage**; copy only the compiled binary into a **Distroless runtime image**. Smaller surface, fewer CVEs, no shell for attackers.",
        ),
        t(
          "**২০২৬ `docs.docker.com` Supply-Chain নিয়ম:** ট্যাগ (`alpine:3.21`) বদলে যেতে পারে — তাই **`@sha256:...` digest** পিন করো (সাথে Dependabot / Docker Scout দিয়ে আপডেট রাখো), **`RUN --mount=type=secret`** দিয়ে সিক্রেট নাও, ও BuildKit দিয়ে **SBOM + SLSA Provenance (`in-toto JSON`)** অ্যাটাস্টেশন তৈরি করে **Cosign (Sigstore)** দিয়ে সাইন করো!",
          "**2026 Supply Chain (`docs.docker.com`):** Pin base images by **`@sha256:...` digest** (maintained via Dependabot/Scout), use **`--mount=type=secret`**, attach **SBOM & SLSA Provenance (`in-toto JSON`)** attestations, and sign keyless with **Sigstore/Cosign**.",
        ),
      ],
      analogy: t("রেস্তোরাঁয় শুধু খাবারের প্লেট যায়, আর তার সাথে থাকে **সিলমোহর করা কোয়ালিটি সার্টিফিকেট (SBOM + SLSA Provenance)**!", "Ship only the plated meal—sealed with a tamper-proof kitchen certificate (`SBOM` + `SLSA Provenance`)."),
    },
    predictPuzzle: {
      prompt: t(
        "একজন ডেভেলপার `Dockerfile`-এ লিখল:\n`ENV DB_PASS=supersecret`\n`RUN migrate.sh && unset DB_PASS`\nইমেজটা কি নিরাপদ? কেউ কি `DB_PASS` দেখতে পাবে?",
        "A Dockerfile sets `ENV DB_PASS=supersecret` and later runs `RUN migrate.sh && unset DB_PASS`. Is the secret safely gone?",
      ),
      answer: t(
        "**একদমই না!** Docker-এর প্রতিটি `ENV` একটি স্থায়ী ইমেজ লেয়ার তৈরি করে; পরের `RUN unset` শুধু ওই কমান্ডের সময় মুছে ফেলে — আগের লেয়ারে `supersecret` সারাজীবন থাকে (`docker history` / `docker inspect` দিয়েই দেখা যায়)! সমাধান: **`RUN --mount=type=secret`** বা একই `RUN`-এ export/use/unset।",
        "**NO!** `ENV` persists inside the image layer permanently. Running `unset` in a later `RUN` never erases prior layers. Always use BuildKit **`RUN --mount=type=secret`**.",
      ),
    },
    visualizerId: "k8s-rollout-probes",
    visualizerIntro: t("কন্টেইনারের PID 1 ও `SIGTERM` আচরণ Kubernetes-এর graceful shutdown-এর সাথে কীভাবে যুক্ত তা নিচে দেখো।", "See how container PID 1 signal handling directly impacts Kubernetes termination below."),
    codeExample: {
      title: t("Hardened Multi-Stage Dockerfile + Buildx Attestations + Build Checks", "Hardened Dockerfile, BuildKit Cache & Supply Chain"),
      description: t("`docs.docker.com` ২০২৬-এর সব সেরা অনুশীলন একসাথে:", "Every 2026 Docker best practice in one template."),
      bash: {
        code: `# Enable BuildKit checks + SBOM + SLSA Provenance attestations
docker buildx build \\
  --check \\
  --provenance=mode=max \\
  --sbom=true \\
  --secret id=npm_token,env=NPM_TOKEN \\
  --tag ghcr.io/org/food-api:1.4.0 \\
  --push .

# Keyless cryptographic signing with Sigstore Cosign (OIDC)
cosign sign --yes ghcr.io/org/food-api@sha256:<DIGEST>`,
        note: t("`--check` (Dockerfile 1.8 / Buildx 0.15+) বিল্ডের আগেই লিন্টিং/সিকিউরিটি ভুল ধরে ফেলে; `--provenance` ও `--sbom` `in-toto JSON` তৈরি করে।", "Run `--check` in CI, attach `SBOM` + `SLSA` attestations, and sign the digest keyless with Cosign."),
        runCmd: "docker buildx build --check .",
      },
      yaml: {
        code: `# .github/workflows/build.yml (excerpt)
- name: Build & Push Hardened Image
  uses: docker/build-push-action@v6.6.0
  with:
    context: .
    push: true
    provenance: mode=max
    sbom: true
    cache-from: type=gha
    cache-to: type=gha,mode=max`,
        note: t("`build-push-action` v6.6+ BuildKit remote cache (`type=gha`) ও Build Checks নেটিভভাবে সাপোর্ট করে।", "Leverage remote registry/GHA BuildKit caching for 5–10× faster CI builds."),
        runCmd: "# Run inside GitHub Actions CI",
      },
      hcl: {
        code: `# syntax=docker/dockerfile:1.8
# 1. Pin by DIGEST (not mutable tag!)
FROM golang:1.24@sha256:0000000000000000000000000000000000000000000000000000000000000000 AS builder
WORKDIR /src
# Cache mount + bind mount avoids copying unused build-only manifests
RUN --mount=type=bind,source=go.mod,target=go.mod \\
    --mount=type=bind,source=go.sum,target=go.sum \\
    --mount=type=cache,target=/go/pkg/mod \\
    go mod download
COPY . .
# Explicit bash for pipefail (dash lacks -o pipefail!)
SHELL ["/bin/bash", "-euo", "pipefail", "-c"]
RUN CGO_ENABLED=0 go build -o /out/api ./cmd/api

# 2. Distroless non-root runtime (no shell, no apt/apk, minimal CVEs)
FROM gcr.io/distroless/static-debian12:nonroot@sha256:1111111111111111111111111111111111111111111111111111111111111111
COPY --from=builder /out/api /api
USER 65532:65532
ENTRYPOINT ["/api"]  # Exec form -> app is PID 1, receives SIGTERM cleanly!`,
        note: t("Exec form `ENTRYPOINT [\"/api\"]` না লিখলে শেল PID 1 হয় আর `SIGTERM` অ্যাপ পর্যন্ত পৌঁছায় না! (ডাইজেস্ট placeholder-টি আসল sha256 দিয়ে প্রতিস্থাপন করবে)।", "Always use exec-form `ENTRYPOINT` so the app is PID 1 and receives `SIGTERM`. Replace placeholder digests with real immutable digests."),
        runCmd: "docker buildx build --check -f Dockerfile .",
      },
    },
    keyTakeaways: [
      { title: t("Multi-Stage + Distroless + Non-Root", "Shrink & Lock Down Runtime Images"), detail: t("শেল ও প্যাকেজ ম্যানেজার সরিয়ে CVE সংখ্যা ৯০%+ কমিয়ে দাও।", "Strip shells/package managers and run explicit numeric UID/GID.") },
      { title: t("`ENV` Secret Leak ও `pipefail` ফাঁদ", "Avoid Layer Leaks & Masked Pipes"), detail: t("সিক্রেটে `--mount=type=secret` এবং পাইপে `/bin/bash -euo pipefail` ব্যবহার করো।", "Never put secrets in `ENV`; use BuildKit secrets and `pipefail`.") },
      { title: t("Digest Pin + SBOM + SLSA + Cosign", "Verifiable Supply Chain"), detail: t("মিউটেবল ট্যাগ বাদ দিয়ে `@sha256` পিন করো, `in-toto` অ্যাটাস্টেশন জুড়ে দাও এবং K8s admission-এ যাচাই করো।", "Pin digests, attach SBOM/SLSA provenance, and enforce signatures at admission.") },
    ],
    tradeoffs: [
      { label: t("বেস ইমেজ", "Base Image"), c: t("Ubuntu (বড়, অনেক CVE)", "Ubuntu (large, many CVEs)"), rust: t("Alpine (`musl` edge cases)", "Alpine (`musl` edge cases)"), csharp: t("Distroless (সেরা নিরাপত্তা!)", "Distroless (minimal surface)") },
      { label: t("সিক্রেট হ্যান্ডলিং", "Secrets"), c: t("`ENV` (লেয়ারে লিক হয়!)", "`ENV` (leaks in layers!)"), rust: t("`RUN --mount=type=secret`", "`RUN --mount=type=secret`"), csharp: t("Runtime ESO/Vault", "Runtime ESO/Vault") },
      { label: t("UID তৈরি", "Non-Root User"), c: t("`useradd` বড় UID (faillog স্পার্স!)", "Large UID fills disk via faillog"), rust: t("`useradd --no-log-init`", "`useradd --no-log-init`"), csharp: t("Distroless `65532:65532`", "Distroless `65532:65532`") },
    ],
    quiz: [
      { id: "q-ops-dk-1", question: t("`Dockerfile`-এ `ENV TOKEN=xyz` দিয়ে পরের `RUN unset TOKEN` করলে কি সিক্রেটটি মুছে যায়?", "Does `RUN unset TOKEN` erase a secret set in an earlier `ENV TOKEN=xyz` line?"), options: [t("না — আগের ইমেজ লেয়ারেই থেকে যায়; `--mount=type=secret` ব্যবহার করো", "No — it stays baked inside prior layers; use BuildKit `--mount=type=secret`"), t("হ্যাঁ — সম্পূর্ণ মুছে যায়", "Yes — completely erased"), t("শুধু Alpine-এ মুছে যায়", "Only on Alpine")], correctIndex: 0, explanation: t("`docs.docker.com` অনুযায়ী `ENV` স্থায়ী লেয়ার বানায়; BuildKit secret mount কখনো লেয়ারে লেখা হয় না।", "Image layers are immutable; subsequent `unset` cannot purge secrets from prior layers.") },
      { id: "q-ops-dk-2", question: t("Debian-ভিত্তিক ইমেজে `RUN` পাইপে `set -o pipefail` ব্যবহারে কোন শেল বেছে নিতে হয়?", "Which shell must you select explicitly on Debian-based images for `set -o pipefail`?"), options: [t("`SHELL [\"/bin/bash\", \"-euo\", \"pipefail\", \"-c\"]` (কারণ `dash`-এ `-o pipefail` নেই)", "`SHELL [\"/bin/bash\", \"-euo\", \"pipefail\", \"-c\"]` (`dash` lacks `-o pipefail`)"), t("`/bin/false`", "`/bin/false`"), t("`cmd.exe`", "`cmd.exe`")], correctIndex: 0, explanation: t("`/bin/sh` Debian-এ `dash`-এ পয়েন্ট করে, যাতে `-o pipefail` সাপোর্ট নেই (`docs.docker.com`).", "`docs.docker.com` explicitly notes selecting `/bin/bash` for `-o pipefail`.") },
      { id: "q-ops-dk-3", question: t("Docker-এ `useradd` দিয়ে বড় UID তৈরি করার সময় `--no-log-init` কেন দিতে হয়?", "Why pass `--no-log-init` to `useradd` with large UIDs inside Dockerfiles?"), options: [t("`/var/log/faillog` স্পার্স ফাইল হয়ে `archive/tar` ডিস্ক/ইমেজ ফুলে যাওয়া ঠেকাতে", "Prevents huge sparse `/var/log/faillog` inflating image layers"), t("দ্রুত DNS করতে", "Faster DNS"), t("TLS চালু করতে", "Enables TLS")], correctIndex: 0, explanation: t("Go-এর `archive/tar` স্পার্স ফাইল ফুল-সাইজে লেখে, ফলে ছোট ইমেজও গিগাবাইট হয়ে যেতে পারে (`docs.docker.com`).", "Prevents sparse-file bloat in `/var/log/faillog` and `/var/log/lastlog`.") },
      { id: "q-ops-dk-4", question: t("সাপ্লাই-চেইন আক্রমণ ঠেকাতে `FROM alpine:3.21`-এর বদলে কীভাবে পিন করা উচিত?", "How should you pin base images against mutable-tag tampering?"), options: [t("Digest পিনিং (`FROM alpine:3.21@sha256:...`) + Dependabot/Scout", "Pin by digest (`@sha256:...`) + automated Dependabot/Scout updates"), t("`FROM alpine:latest`", "`FROM alpine:latest`"), t("`ADD` দিয়ে HTTP থেকে স্ক্রিপ্ট চালানো", "Insecure HTTP download")], correctIndex: 0, explanation: t("ট্যাগ বদলে যেতে পারে, কিন্তু SHA-256 digest অপরিবর্তনীয় (`docs.docker.com`).", "Digests are immutable content hashes; pair with Dependabot so security patches stay current.") },
      { id: "q-ops-dk-5", question: t("`ENTRYPOINT \"/api\"` (shell form) না লিখে `ENTRYPOINT [\"/api\"]` (exec form) লিখলে কী লাভ?", "What is the key benefit of exec-form `ENTRYPOINT [\"/api\"]` over shell form?"), options: [t("অ্যাপ নিজেই PID 1 হয় এবং `SIGTERM` সরাসরি পায় (graceful shutdown)", "The app runs as PID 1 and receives `SIGTERM` directly"), t("অ্যাপে RAM লাগে না", "Uses zero RAM"), t("ফাইল বড় হয়", "Makes image larger")], correctIndex: 0, explanation: t("Shell form-এ `/bin/sh` PID 1 হয় এবং সিগন্যাল ফরওয়ার্ড করে না — ফলে K8s প্রতিবার ৩০s পর `SIGKILL` মারে!", "Without exec-form (or `gosu` + `exec`), signals never reach your app.") },
    ],
    furtherReading: [
      { title: "UNIX & Linux SysAdmin Handbook", author: "Evi Nemeth et al.", section: t("Ch 25: Containers & Docker architecture (pp. 966–972)", "Ch 25: Containers & Docker architecture (pp. 966–972)") },
      { title: "Docker Build Best Practices", author: "Docker Docs", section: t("Multi-stage, ENV leaks, pipefail, --no-log-init & digest pinning", "Multi-stage, ENV leaks, pipefail, --no-log-init & digest pinning"), isFree: true, url: "https://docs.docker.com/build/building/best-practices/" },
      { title: "Docker Build Attestations & Checks", author: "Docker Docs", section: t("BuildKit SBOM, SLSA Provenance (in-toto JSON) & `--check`", "BuildKit SBOM, SLSA Provenance (in-toto JSON) & `--check`"), isFree: true, url: "https://docs.docker.com/build/metadata/attestations/" },
    ],
    deepChapter: {
      primer: { title: t("প্রাথমিক পরিভাষা (Containers)", "Pre-Flight Primer (Containers)"), intro: t("৪টি মূল ধারণা:", "Four core terms:"), terms: [{ term: "Layer", meaning: t("Dockerfile-এর প্রতিটি কমান্ড একটি অপরিবর্তনীয় স্ন্যাপশট।", "Immutable filesystem diff created by each build step.") }, { term: "Distroless", meaning: t("শেল ও `apt` ছাড়া কেবল অ্যাপ চালানোর ন্যূনতম ইমেজ।", "Minimal runtime image without shells or package managers.") }, { term: "SBOM", meaning: t("ইমেজের ভেতরে থাকা সব লাইব্রেরির ফর্দ (Software Bill of Materials)।", "Inventory of every package/library inside the image.") }, { term: "SLSA Provenance", meaning: t("ইমেজটি *কীভাবে* ও *কোথায়* বিল্ড হয়েছে তার ক্রিপ্টোগ্রাফিক প্রমাণ।", "Signed attestation proving how & where an artifact was built.") }] },
      naiveExample: { heading: t("সাধারণ ভুল: ১.২ GB `latest` ইমেজ + আলাদা `apt-get update`", "Naive Attempt: Bloated `latest` Image & Split `apt-get update`"), intro: t("অসতর্ক Dockerfile ক্যাশ ভাঙে এবং সিক্রেট ফাঁস করে:", "Classic cache-busting & security mistakes:"), lang: "hcl", code: `FROM ubuntu:latest
RUN apt-get update
RUN apt-get install -y curl vim sudo
COPY . .
RUN npm install`, output: `1.2 GB image, 148 CVEs, stale apt cache, npm reinstalls on every 1-line edit!`, whyItFailed: [t("`COPY . .` আগে থাকায় ১ লাইন কোড বদলালেই পুরো `npm install` আবার চলে।", "Copying source before manifests destroys layer caching."), t("`apt-get update` আলাদা লেয়ারে থাকায় পুরোনো প্যাকেজ ইনডেক্স ক্যাশ হয়ে থাকে।", "Separate `apt-get update` causes stale index failures.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: একক `RUN` + `no-install-recommends` + ক্যাশ পরিষ্কার", "Step 1: Combined `RUN` & Cleanup"), explain: t("একই `RUN`-এ update, install ও `rm -rf /var/lib/apt/lists/*` করো।", "Chain apt update, minimal install, and cleanup in one layer."), lang: "hcl", code: `RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates && rm -rf /var/lib/apt/lists/*`, output: `Zero leftover apt metadata!`, breakdown: [t("লেয়ার সাইজ অনেক কমে।", "Keeps runtime layer lean.")] }, { stepTitle: t("ধাপ ২: BuildKit Cache Mount + `ADD --checksum`", "Step 2: BuildKit Cache & Verified Downloads"), explain: t("`--mount=type=cache` এবং রিমোট ফাইলে `--checksum=sha256:...` ব্যবহার করো।", "Cache package downloads outside image layers and verify remote checksums."), lang: "hcl", code: `ADD --checksum=sha256:abc123... https://example.com/tool.tgz /tmp/tool.tgz`, output: `Tampered downloads fail build immediately!`, breakdown: [t("সাপ্লাই-চেইন অ্যাটাক ঠেকায়।", "Guarantees download integrity.")] }],
      traps: [{ title: t("`sudo`-র মাধ্যমে কন্টেইনার ড্রপ করা সিগন্যাল ভেঙে দেয়", "Using `sudo` Inside `ENTRYPOINT` Breaks Signals"), severity: "crash", lang: "bash", incorrectCode: `ENTRYPOINT ["sudo", "-u", "app", "/api"]  # Swallows SIGTERM & breaks TTY!`, errorOutput: `30s hang then SIGKILL on every deploy!`, correctCode: `ENTRYPOINT ["gosu", "app", "/api"]  # Or simply USER 65532:65532!`, explanation: t("প্রোডাকশনে `USER 65532:65532` (বা প্রয়োজনে `gosu` + `exec`) ব্যবহার করো।", "`gosu` execs into the target PID cleanly so signals arrive intact.") }],
      advancedDive: { heading: t("সিনিয়র → Fellow (`L5–L9+`): Admission Control ও Reproducible Builds", "Senior → Fellow (`L5–L9+`): Admission Control"), intro: t("এন্টারপ্রাইজ ক্লাস্টার গার্ডরেইল:", "Zero-trust artifact verification:"), blocks: [{ title: t("`L5–L6` · Kyverno / OPA Gatekeeper", "`L5–L6` · Block Unsigned Images"), body: t("CI-তে **Cosign + SLSA v1.2** দিয়ে সাইন করার পর Kubernetes admission controller দিয়ে unsigned বা `high CVE` ইমেজ শিডিউল হওয়া সরাসরি ব্লক করো।", "Reject unsigned or un-attested images before pods ever schedule.") }, { title: t("`L7–L9+` · Hermetic & Reproducible Builds", "`L7–L9+` · Reproducible Builds"), body: t("একই সোর্স ও ডাইজেস্ট থেকে যেকোনো মেশিনে বিট-ফর-বিট একই ইমেজ তৈরি করা (Nix/Bazel/BuildKit deterministic timestamps)।", "Guarantee bit-identical artifacts across builds to defeat compiler/registry compromises.") }], checklist: [t("Distroless ও Non-root UID?", "Distroless & non-root?"), t("Digest পিন করা?", "Pinned by `@sha256`?"), t("SBOM + SLSA অ্যাটাস্টেশন আছে?", "SBOM + SLSA attached?"), t("`docker buildx --check` CI-তে চলে?", "Build Checks active in CI?")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Fix the Secret Leak", "Mini Challenge: Fix the Dockerfile Secret Leak"), prompt: t("`ENV NPM_TOKEN=...` সরিয়ে নিরাপদ BuildKit secret mount ব্যবহার করে 3-line snippet লেখো।", "Replace `ENV NPM_TOKEN` with a BuildKit secret mount so nothing persists in layers."), hint: t("`RUN --mount=type=secret,id=npm_token` ব্যবহার করো।", "Read from `/run/secrets/npm_token` inside `RUN`."), lang: "hcl", sampleSolution: `RUN --mount=type=secret,id=npm_token \\
    NPM_TOKEN="$(cat /run/secrets/npm_token)" npm ci --omit=dev` },
      nextBridge: { text: t("নিরাপদ কন্টেইনার তৈরি! এবার শত শত কন্টেইনার চালাতে **Kubernetes (Gateway API, PSS `Restricted`, Probes, `preStop`)** শিখো।", "Next: orchestrate fleets safely with **Kubernetes v1.37/v1.38 Gateway API, PSS & graceful termination**."), nextSlug: "devops-kubernetes-pods-gateway-pss", nextTitle: t("Kubernetes, Gateway API ও PSS", "Kubernetes, Gateway API & PSS") },
    },
  },

  // =========================================================================
  // 3. devops-kubernetes-pods-gateway-pss
  // =========================================================================
  {
    slug: "devops-kubernetes-pods-gateway-pss",
    stageId: 10,
    order: 1003,
    codeMode: "devops-sre",
    tradeoffColumns: ["Gateway API", "Probes & Limits", "PSS Restricted"],
    title: t(
      "Kubernetes প্রোডাকশন মাস্টারি: Gateway API, PSS `Restricted`, Probes/CPU Throttling, `preStop` ও Cilium eBPF",
      "Kubernetes Mastery: Gateway API, PSS Restricted, Probes/Throttling, Graceful Termination & Cilium eBPF",
    ),
    shortTitle: t("Kubernetes & Gateway API", "Kubernetes & Gateway API"),
    summary: t(
      "২০২৬ Kubernetes ডকস (`kubernetes.io`) অনুযায়ী সম্পূর্ণ গাইড: **Architecture (`EndpointSlice`, `kube-proxy` optional with Cilium eBPF)**, **Gateway API (`GatewayClass` → `Gateway` → `HTTPRoute`/`GRPCRoute` বনাম EOL Ingress)**, **Pod Security Standards (`Restricted`)**, **Startup/Readiness/Liveness ও CPU Throttling ফাঁদ**, **`preStop` + ২s `SIGKILL`**, **Native Sidecar Containers** ও **In-Place Pod Resize**।",
      "Production Kubernetes aligned with official 2026 docs: `EndpointSlice`, Cilium eBPF without `kube-proxy`, **Gateway API** (`GatewayClass`/`Gateway`/`HTTPRoute`/`GRPCRoute`), **PSS Restricted** (and `spec.os.name` pitfall), probes & CFS CPU throttling, `preStop` + 2s grace rule, native sidecars, and in-place vertical resize.",
    ),
    readMinutes: 30,
    difficulty: "Advanced",
    prerequisites: ["devops-docker-buildkit-supply-chain"],
    whyItMatters: t(
      "বেশিরভাগ K8s আউটেজ হয় ৪টি ভুলে: (১) CPU limit দিয়ে নিজের API-কেই throttle করা, (২) `preStop` ছাড়া রোলআউটে `502 Bad Gateway` বানানো, (৩) Startup probe ছাড়া স্লো-স্টার্ট অ্যাপ `CrashLoopBackOff`-এ ফেলা, অথবা (৪) EOL `Ingress NGINX` ও privileged পড চালানো!",
      "Most K8s outages trace to 4 bugs: CFS CPU throttling from tight limits, `502` bursts during rollouts lacking `preStop`, CrashLoopBackOff from missing startup probes, or insecure/privileged pod specs.",
    ),
    mentalModel: {
      heading: t("১০০টা Foodpanda কিচেন সামলানোর অটো-অর্কেস্ট্রেটর!", "Auto-Orchestrating 100 Kitchens Without Losing One Order"),
      paragraphs: [
        t(
          "**`L0–L2` Absolute Zero:** একটা সার্ভারে Docker চালালে সার্ভার নষ্ট হলেই সাইট বন্ধ। **Kubernetes** একাধিক সার্ভারকে (Node) একসাথে জুড়ে দেয় — তুমি শুধু বলে দাও *“আমার `food-api`-এর ৫টা কপি সবসময় চালু রাখো”*, বাকিটা (`Pod`, `Deployment`, `EndpointSlice`, auto-restart) K8s নিজে সামলায়!",
          "**`L0–L2` Absolute Zero:** Declare *“keep 5 healthy replicas of `food-api` running”*; K8s schedules, monitors, replaces dead pods, and routes traffic continuously.",
        ),
        t(
          "**Gateway API বনাম পুরোনো Ingress:** পুরোনো `Ingress NGINX` EOL হয়ে গেছে ও vendor annotation-এ জগাখিচুড়ি। নতুন **Gateway API** দায়িত্ব ৩ ভাগে ভাগ করে: Infra Provider (`GatewayClass`), Cluster Operator (`Gateway`), এবং App Dev (`HTTPRoute` / `GRPCRoute`) — কোনো ভেন্ডর হ্যাক ছাড়াই header-routing ও canary traffic weight!",
          "**Gateway API (`kubernetes.io`):** Replaces legacy Ingress annotations with role-oriented `GatewayClass` → `Gateway` → `HTTPRoute` / `GRPCRoute` (native canary weights & header matching).",
        ),
      ],
      analogy: t("`preStop` হলো দোকানের শাটার নামানোর আগে ভেতরের ক্রেতাদের খাবার শেষ করার ৫ সেকেন্ড সময় দেওয়া — হঠাৎ মেইন সুইচ (`SIGKILL`) কেটে দিলে সবাই অন্ধকারে পড়ে!", "`preStop` holds the door long enough for the proxy to stop sending new guests before shutting off the lights (`SIGTERM`)."),
    },
    predictPuzzle: {
      prompt: t(
        "একটি K8s নোডে **৮০% CPU সম্পূর্ণ ফাঁকা** পড়ে আছে! তবুও একটি পড (যাতে `limits.cpu: \"500m\"` দেওয়া) প্রতি সেকেন্ডে ৩০০ms ধীর হয়ে যাচ্ছে! কেন?",
        "A Kubernetes node has **80% idle CPU**, yet a pod with `limits.cpu: \"500m\"` suffers 300ms latency spikes! Why?",
      ),
      answer: t(
        "**Linux CFS CPU Throttling!** `limits.cpu` সেট করলে নোডে খালি কোর থাকলেও প্রতি ১০০ms পিরিয়ডে ৫০০m কোটা শেষ হলেই কার্নেল ওই কন্টেইনারটিকে জোর করে ঘুম পাড়িয়ে দেয়! তাই অনেক প্রিন্সিপাল SRE **CPU Request রাখে, কিন্তু অপ্রয়োজনীয় CPU Limit বাদ দেয়** (আর Memory Limit অবশ্যই রাখে)।",
        "**CFS CPU Quota Throttling!** Once the pod burns its per-period CPU quota, the kernel freezes it even with idle cores next door. Always set CPU **requests**; avoid tight CPU limits on latency-critical APIs (keep memory limits!).",
      ),
    },
    visualizerId: "k8s-rollout-probes",
    visualizerIntro: t("উপরের ২টি ট্যাবে **`Startup Probe` / `CPU Limit`** এবং **`preStop` / Native Sidecar** অন-অফ করে দেখো কীভাবে `502` ও `CrashLoopBackOff` ঘটে ও ঠিক হয়!", "Toggle `Startup Probe`, `CPU Limit`, `preStop sleep`, and `Native Sidecar` above to watch pod outcomes live."),
    codeExample: {
      title: t("PSS Restricted Deployment + Gateway API HTTPRoute + Probes/preStop", "K8s PSS Restricted + Gateway API + Graceful Shutdown"),
      description: t("২০২৬ `kubernetes.io` অফিসিয়াল ডকস মেনে প্রোডাকশন-হার্ডেনড ম্যানিফেস্ট:", "Production-hardened manifests aligned with K8s v1.37/v1.38."),
      bash: {
        code: `# Verify Pod Security Admission (PSS Restricted) & inspect EndpointSlice
kubectl label ns prod pod-security.kubernetes.io/enforce=restricted
kubectl get endpointslices -n prod -l kubernetes.io/service-name=food-api
# NEVER run --grace-period=0 --force routinely (leaves zombie workloads!)`,
        note: t("`--grace-period=0 --force` শুধু API অবজেক্ট মুছে দেয় — নোডে পডটি zombie হয়ে চলতেই থাকতে পারে (`kubernetes.io`).", "Force-delete skips kubelet confirmation and risks zombie workloads."),
        runCmd: "kubectl get endpointslices -n prod",
      },
      yaml: {
        code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: food-api
  namespace: prod
spec:
  replicas: 3
  template:
    spec:
      os:
        name: linux  # PSS hint — NOTE: still add nodeSelector for scheduler!
      nodeSelector:
        kubernetes.io/os: linux
      terminationGracePeriodSeconds: 30
      initContainers:
        - name: otel-sidecar
          image: ghcr.io/open-telemetry/collector@sha256:2222...
          restartPolicy: Always  # Native Sidecar: stops AFTER main app!
      securityContext:
        runAsNonRoot: true
        runAsUser: 65532
        seccompProfile: { type: RuntimeDefault }
      containers:
        - name: api
          image: ghcr.io/org/food-api@sha256:1111...
          securityContext:
            allowPrivilegeEscalation: false
            readOnlyRootFilesystem: true
            capabilities: { drop: ["ALL"] }
          resources:
            requests: { cpu: "250m", memory: "256Mi" }
            limits:   { memory: "512Mi" }  # No CPU limit -> no CFS throttling!
          startupProbe:   { httpGet: { path: /healthz, port: 8080 }, failureThreshold: 12, periodSeconds: 5 }
          readinessProbe: { httpGet: { path: /readyz,  port: 8080 }, periodSeconds: 5 }
          livenessProbe:  { httpGet: { path: /healthz, port: 8080 }, periodSeconds: 10 }
          lifecycle:
            preStop:
              exec: { command: ["sh", "-c", "sleep 5"] }  # Drain EndpointSlice race`,
        note: t("`spec.os.name: linux` PSS-এ সাহায্য করে, কিন্তু v1.38 পর্যন্ত scheduler নোড সিলেক্ট করতে এখনো `nodeSelector` লাগে!", "As of K8s v1.38, `spec.os.name` does not steer `kube-scheduler`—keep `nodeSelector`."),
        runCmd: "kubectl apply -f deployment.yaml",
      },
      hcl: {
        code: `# Gateway API (Replaces legacy Ingress NGINX annotations!)
# apiVersion: gateway.networking.k8s.io/v1
# kind: HTTPRoute
# metadata: { name: food-api-route, namespace: prod }
# spec:
#   parentRefs: [{ name: prod-gateway, namespace: infra }]
#   rules:
#     - matches: [{ path: { type: PathPrefix, value: /v1/orders } }]
#       backendRefs:
#         - { name: food-api-stable, port: 8080, weight: 90 }
#         - { name: food-api-canary, port: 8080, weight: 10 }`,
        note: t("Gateway API ভেন্ডর-লক ছাড়াই ৯০/১০ Canary ট্রাফিক ও `GRPCRoute` সাপোর্ট করে।", "Role-oriented Gateway API supports native canary weights and `GRPCRoute`."),
        runCmd: "kubectl get httproute -n prod",
      },
    },
    keyTakeaways: [
      { title: t("Gateway API + Cilium eBPF", "Modern K8s Networking"), detail: t("EOL Ingress ছেড়ে Gateway API (`HTTPRoute`/`GRPCRoute`) ও Cilium CNI (`kube-proxy` optional!) ব্যবহার করো।", "Adopt Gateway API and eBPF-based Cilium for scalable packet forwarding.") },
      { title: t("PSS `Restricted` + Native Sidecars", "Hardened Pod Spec"), detail: t("`runAsNonRoot`, `drop: ALL`, `RuntimeDefault` seccomp এবং sidecar-এ `restartPolicy: Always`।", "Enforce PSS Restricted plus native sidecars for ordered shutdown.") },
      { title: t("Probes, CPU Request ও `preStop`", "Zero-502 Rollouts"), detail: t("Startup probe + `preStop: sleep 5` + CPU request (অপ্রয়োজনীয় limit ছাড়া) P99 ও rollout বাঁচায়।", "Protect startup, tail latency, and async `EndpointSlice` drains.") },
    ],
    tradeoffs: [
      { label: t("ট্রাফিক রাউটিং", "Routing"), c: t("`Gateway API` (স্ট্যান্ডার্ড, stable)", "`Gateway API` (stable standard)"), rust: t("`Ingress NGINX` (EOL / annotation hell)", "`Ingress NGINX` (EOL)"), csharp: t("`GRPCRoute` (L7 gRPC)", "`GRPCRoute` (native gRPC)") },
      { label: t("ল্যাটেন্সি/রিসোর্স", "Resources"), c: t("CPU req + Mem limit (সেরা P99)", "CPU req + Mem limit"), rust: t("Tight CPU limit (throttling!)", "Tight CPU limit (throttles)"), csharp: t("In-Place `/resize` (PG/JVM!)", "In-Place `/resize` subresource") },
      { label: t("নিরাপত্তা প্রোফাইল", "PSS Profile"), c: t("`Restricted` (প্রোডাকশন)", "`Restricted` (prod default)"), rust: t("`Baseline` (ন্যূনতম)", "`Baseline` (minimal)"), csharp: t("`Privileged` (শুধু system!)", "`Privileged` (infra only)") },
    ],
    quiz: [
      { id: "q-ops-k8s-1", question: t("`preStop` হুক যদি `terminationGracePeriodSeconds` (30s) পার করে ফেলে, kubelet কতক্ষণ অতিরিক্ত সময় দিয়ে `SIGKILL` মারে?", "If `preStop` exceeds `terminationGracePeriodSeconds` (30s), how much extra grace does kubelet grant before `SIGKILL`?"), options: [t("একবারের জন্য মাত্র ২ সেকেন্ড (`2s`)", "One-off `2s` extension before `SIGKILL`"), t("১০ মিনিট", "10 minutes"), t("অনন্তকাল অপেক্ষা করে", "Waits forever")], correctIndex: 0, explanation: t("`kubernetes.io/docs/concepts/workloads/pods/pod-termination/` অনুযায়ী kubelet মাত্র `2s` অতিরিক্ত দিয়ে `SIGKILL` পাঠায়।", "Only a single 2-second grace extension is granted past `terminationGracePeriodSeconds`.") },
      { id: "q-ops-k8s-2", question: t("Kubernetes-এ কোন প্রোবটি `Readiness` প্রোব পাস করার জন্য অপেক্ষা করে না?", "Which Kubernetes probe does NOT wait for the Readiness probe to succeed?"), options: [t("`Liveness` probe (তাই স্লো বুটে `Startup` probe চাই!)", "`Liveness` probe (use a `Startup` probe for slow boots!)"), t("কোনোটিই না", "None"), t("`GatewayClass`", "`GatewayClass`")], correctIndex: 0, explanation: t("`Liveness` probe সরাসরি চলে — তাই Startup probe না থাকলে স্লো-স্টার্ট অ্যাপ `CrashLoopBackOff`-এ পড়ে।", "Liveness runs independently of Readiness unless gated by a Startup probe.") },
      { id: "q-ops-k8s-3", question: t("Kubernetes Gateway API-এর ৪টি স্ট্যাবল কোর API রিসোর্স কী কী?", "What are the role-oriented core resources of Kubernetes Gateway API?"), options: [t("`GatewayClass`, `Gateway`, `HTTPRoute`, `GRPCRoute`", "`GatewayClass`, `Gateway`, `HTTPRoute`, `GRPCRoute`"), t("`Pod`, `ConfigMap`, `Secret`, `Job`", "`Pod`, `ConfigMap`, `Secret`, `Job`"), t("`Ingress`, `Endpoints`, `Swap`, `Cron`", "`Ingress`, `Endpoints`, `Swap`, `Cron`")], correctIndex: 0, explanation: t("`kubernetes.io` অনুযায়ী Gateway API এই ৪টি রিসোর্সে Infra/Ops/Dev দায়িত্ব আলাদা করে।", "Role-oriented separation across infra, cluster ops, and app devs.") },
      { id: "q-ops-k8s-4", question: t("Native `Sidecar Container` (`initContainers` + `restartPolicy: Always`) এর বড় সুবিধা কী?", "What shutdown guarantee do native Kubernetes Sidecar Containers provide?"), options: [t("সব মূল কন্টেইনার বন্ধ হওয়ার পরই sidecar উল্টো ক্রমে `SIGTERM` পায়", "Sidecars receive `SIGTERM` in reverse order AFTER all main containers exit"), t("সবার আগে মরে যায়", "They terminate first"), t("কখনোই মরে না", "They never exit")], correctIndex: 0, explanation: t("ফলে Envoy বা OTel Collector অ্যাপের আগে বন্ধ হয়ে ড্রপড রিকোয়েস্ট/ট্রেস লস ঘটায় না!", "Prevents proxy/telemetry sidecars dying before the app finishes draining.") },
      { id: "q-ops-k8s-5", question: t("K8s Pod-এ `spec.os.name: linux` সেট করা সম্পর্কে কোন তথ্যটি সত্য?", "What is true about setting `spec.os.name: linux` on a Pod (as of K8s v1.38)?"), options: [t("এটি PSS-এ সাহায্য করে, কিন্তু `kube-scheduler` নোড সিলেক্ট করে না — `nodeSelector` এখনো লাগে", "Helps PSS skip irrelevant OS checks, yet does NOT drive scheduling — keep `nodeSelector`"), t("`nodeSelector` পুরোপুরি অপ্রয়োজনীয়", "Replaces `nodeSelector` completely"), t("স্বয়ংক্রিয়ভাবে Windows রান করে", "Runs Windows binaries")], correctIndex: 0, explanation: t("`kubernetes.io` স্পষ্টভাবে উল্লেখ করে `spec.os.name` শিডিউলিংয়ে ব্যবহৃত হয় না।", "Add `nodeSelector: { kubernetes.io/os: linux }` alongside `spec.os.name`.") },
    ],
    furtherReading: [
      { title: "Kubernetes Architecture & Pods", author: "Kubernetes Docs", section: t("EndpointSlice, Optional kube-proxy, In-place Resize & Native Sidecars", "EndpointSlice, Optional kube-proxy, In-place Resize & Native Sidecars"), isFree: true, url: "https://kubernetes.io/docs/concepts/architecture/" },
      { title: "Termination of Pods & PSS", author: "Kubernetes Docs", section: t("`preStop`, 2s grace, `stopSignal`, `Restricted` PSS", "`preStop`, 2s grace, `stopSignal`, `Restricted` PSS"), isFree: true, url: "https://kubernetes.io/docs/concepts/workloads/pods/pod-termination/" },
      { title: "Kubernetes Gateway API", author: "Kubernetes Docs", section: t("`GatewayClass`, `Gateway`, `HTTPRoute`, `GRPCRoute`", "`GatewayClass`, `Gateway`, `HTTPRoute`, `GRPCRoute`"), isFree: true, url: "https://kubernetes.io/docs/concepts/services-networking/gateway/" },
    ],
    deepChapter: {
      primer: { title: t("প্রাথমিক পরিভাষা (K8s)", "Pre-Flight Primer (K8s)"), intro: t("৪টি কোর শব্দ:", "Four essentials:"), terms: [{ term: "EndpointSlice", meaning: t("সার্ভিসের সুস্থ Pod IP-গুলোর স্কেলেবল তালিকা (পুরোনো `Endpoints`-এর উত্তরসূরি)।", "Scalable list of healthy backing Pod IPs.") }, { term: "Gateway API", meaning: t("রোল-ভিত্তিক আধুনিক Ingress প্রতিস্থাপন।", "Role-oriented successor to legacy Ingress.") }, { term: "PSS Restricted", meaning: t("নন-রুট, seccomp ও minimal capabilities বাধ্যতামূলক নিরাপত্তা প্রোফাইল।", "Hardened Pod Security Standard profile.") }, { term: "CFS Throttling", meaning: t("CPU limit পেরোলেই Linux কার্নেল অ্যাপকে সাময়িক পজ করে দেওয়া।", "Kernel pauses container bursts even on idle nodes.") }] },
      naiveExample: { heading: t("সাধারণ ভুল: Root Pod + CPU Limit + `preStop` নেই", "Naive Attempt: Root Pod, Tight CPU Limit & No `preStop`"), intro: t("প্রতি রোলআউটে `502 Bad Gateway` ও হাই P99:", "Common rookie manifest bugs:"), lang: "yaml", code: `containers:
  - name: api
    image: food-api:latest  # Mutable tag!
    resources:
      limits: { cpu: "200m" }  # Throttles bursts!
    # No startupProbe, no preStop, runs as root!`, output: `Deploy -> 502 spike + P99 450ms + privileged security alert!`, whyItFailed: [t("`preStop` ছাড়া ট্রাফিক ড্রেন হয় না।", "Drops in-flight packets during async `EndpointSlice` updates."), t("`cpu` limit স্পাইকে থ্রটল ঘটায়।", "Tight CPU limits inflate tail latency.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: PSS `Restricted` চালু করো", "Step 1: Enforce PSS Restricted"), explain: t("নেমস্পেসে লেবেল দিয়েই অনিরাপদ পড ব্লক করো।", "Enforce at the namespace boundary."), lang: "bash", code: `kubectl label ns prod pod-security.kubernetes.io/enforce=restricted`, output: `namespace/prod labeled`, breakdown: [t("কোনো রুট বা privileged পড আর ঢুকতে পারবে না।", "Blocks root/privileged pods immediately.")] }, { stepTitle: t("ধাপ ২: In-Place Vertical Resize (`/resize`)", "Step 2: In-Place Pod Resize"), explain: t("রিস্টার্ট ছাড়াই লাইভ পডের CPU/Memory বাড়াও (মনে রাখো QoS class immutable!)।", "Adjust CPU/memory without restarting the Pod via `/resize`."), lang: "bash", code: `kubectl patch pod food-api --subresource resize --patch '{"spec":{"containers":[{"name":"api","resources":{"requests":{"cpu":"500m"}}}]}}'`, output: `Condition: PodResizeInProgress -> Complete!`, breakdown: [t("স্টেটফুল ওয়ার্কলোডের ডাউনটাইম কমায়।", "Avoids disruptive restarts on stateful workloads.")] }],
      traps: [{ title: t("`kubectl delete pod --grace-period=0 --force` অপব্যবহার", "Routine Force-Deletion Risks Zombie Workloads"), severity: "crash", lang: "bash", incorrectCode: `kubectl delete pod pg-0 --grace-period=0 --force`, errorOutput: `API object gone, old pod still holds PVC lock -> Split-brain corruption!`, correctCode: `kubectl delete pod pg-0  # Wait for kubelet confirmation!`, explanation: t("Force delete কখনোই স্বাভাবিক অপারেশনে চালাবে না — পুরোনো পড তখনও চলতে পারে।", "Only force-delete after verifying the underlying node is permanently dead.") }],
      advancedDive: { heading: t("সিনিয়র → Fellow (`L5–L9+`): Cilium eBPF ও Custom Operators", "Senior → Fellow (`L5–L9+`): Cilium & Operators"), intro: t("বড় ক্লাস্টারের আধুনিক স্থাপত্য:", "Cloud-native scale internals:"), blocks: [{ title: t("`L5–L6` · Cilium (eBPF) ও `kube-proxy`-মুক্ত ক্লাস্টার", "`L5–L6` · Cilium eBPF CNI"), body: t("`iptables`-এর বদলে **Cilium eBPF** দিয়ে ৩০–৪০% বেশি নেটওয়ার্ক থ্রুপুট, L7 নীতি এবং Hubble/Tetragon অবজারভেবিলিটি পাওয়া যায় — এখানে `kube-proxy` সম্পূর্ণ **optional** (`kubernetes.io`).", "Replace O(N) iptables with eBPF datapaths, making `kube-proxy` optional.") }, { title: t("`L7–L9+` · PodGroup, Custom Operators ও `etcd` DR", "`L7–L9+` · Operators, PodGroup & etcd DR"), body: t("AI/batch গ্যাং-শিডিউলিংয়ে `PodGroup` (Beta v1.37), ডোমেইন-অটোমেশনে Custom K8s Operators ও নিয়মিত `etcd` snapshot restore ড্রিল।", "Master gang scheduling (`PodGroup`), reconciliation controllers, and tested `etcd` restores.") }], checklist: [t("Gateway API ব্যবহার হচ্ছে?", "Gateway API replacing legacy Ingress?"), t("PSS `Restricted` লেবেল আছে?", "PSS Restricted enforced?"), t("`preStop` + Startup probe আছে?", "Startup probe + `preStop` configured?"), t("CPU limit বাদ দিয়ে request + mem limit রাখা হয়েছে?", "Avoiding tight CPU limits on latency APIs?")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Spot the Termination Bug", "Mini Challenge: Add Safe Pod Termination"), prompt: t("একটি পডকে `EndpointSlice` রেস থেকে বাঁচাতে ৫ সেকেন্ডের `preStop` ও `30s` grace YAML স্নিপেট লেখো।", "Write the minimal `lifecycle.preStop` + `terminationGracePeriodSeconds` block."), hint: t("`sleep 5` চালাও exec ফর্মে।", "Use `lifecycle.preStop.exec.command`."), lang: "yaml", sampleSolution: `terminationGracePeriodSeconds: 30
containers:
  - name: api
    lifecycle:
      preStop:
        exec:
          command: ["sh", "-c", "sleep 5"]` },
      nextBridge: { text: t("ক্লাস্টার তো সাজালে! এবার পুরো ক্লাউড ও ম্যানিফেস্ট **হাতে নয় — Terraform/OpenTofu ও ArgoCD GitOps দিয়ে কোড থেকে অটোমেটিক** চালাও।", "Next: automate infrastructure & delivery via **Terraform/OpenTofu, ArgoCD ApplicationSets & Secrets**."), nextSlug: "devops-terraform-gitops-secrets", nextTitle: t("Terraform, GitOps ও Secrets", "Terraform, GitOps & Secrets") },
    },
  },
];
