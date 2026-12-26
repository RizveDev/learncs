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

export const APUE_DAEMONS_IO_LESSONS: LessonData[] = [
  // =========================================================================
  // LESSON 355: apue-daemons-syslog-single-instance
  // =========================================================================
  {
    slug: "apue-daemons-syslog-single-instance",
    stageId: 1,
    order: 355,
    cCurriculumTier: 3,
    codeMode: "c-only",
    title: t(
      "Daemon Processes, `syslog` ও Single-Instance Lockfile (`fcntl`)",
      "Daemon Processes, `syslog` & Single-Instance Lockfiles (`fcntl`)",
    ),
    shortTitle: t("Daemons ও `syslog`", "Daemons & `syslog`"),
    summary: t(
      "যে প্রসেসগুলো বছরের পর বছর টার্মিনাল ছাড়াই ব্যাকগ্রাউন্ডে বেঁচে থাকে: `ps -efj`/`ps -axj` পড়া; APUE `daemonize()`-এর ৬টি নিয়ম (double-fork, `setsid`, `umask(0)`, `chdir(\"/\")`, fd বন্ধ ও `/dev/null` রিডাইরেক্ট); `openlog`/`syslog`/`%m`/`setlogmask`; `fcntl(F_SETLK)` PID lockfile + `ftruncate`; `SIGHUP` কনফিগ রিলোডে `sigwait` বনাম signal handler; এবং আধুনিক `systemd` প্রেক্ষাপট।",
      "Long-lived background services without a controlling terminal: reading `ps -efj`/`ps -axj`; APUE's 6 `daemonize()` rules (double-fork, `setsid`, `umask(0)`, `chdir(\"/\")`, closing fds, redirecting 0/1/2 to `/dev/null`); `openlog`/`syslog`/`%m`/`setlogmask`; single-instance PID lockfiles via `fcntl(F_SETLK)` + `ftruncate`; `SIGHUP` config reloads via `sigwait` vs async signal handlers; and modern `systemd`.",
    ),
    readMinutes: 26,
    difficulty: "Advanced",
    prerequisites: ["apue-process-env-groups-sessions"],
    whyItMatters: t(
      "তুমি SSH বন্ধ করলেই যদি ব্যাকগ্রাউন্ড সার্ভারটা `SIGHUP` খেয়ে মরে যায়, কিংবা `cron`-এর দুটো কপি একসাথে চালু হয়ে একই পেমেন্ট জব দুবার চালিয়ে দেয়, অথবা পুরোনো ওয়ার্কিং ডিরেক্টরি ধরে রাখার কারণে ডিস্ক `umount` করতে না পারো — এই প্রতিটি ক্লাসিক প্রোডাকশন বিপর্যয়ের সমাধান আছে APUE Ch 13-এর ছোট্ট ৬টি নিয়মে!",
      "Ever closed an SSH session and watched your background server die on `SIGHUP`, seen two copies of a scheduled job run simultaneously, or failed to `umount` a partition held hostage by a daemon's cwd? Every one of those classic ops headaches is solved by APUE Chapter 13's six daemon rules.",
    ),
    mentalModel: {
      heading: t(
        "ডেমন হলো 'অনাথ' কিন্তু শৃঙ্খলাবদ্ধ নীরব প্রহরী — কোনো টার্মিনালের সাথে বাঁধা নয়!",
        "A Daemon Is a Disciplined, Orphaned Watchman Detached From Every Terminal",
      ),
      paragraphs: [
        t(
          "যখন `ps -axj` (BSD) বা `ps -efj` (System V / Linux) চালাও, তখন `TTY` কলামে `?` দেখলেই বুঝবে ওটা **daemon** — এর কোনো controlling terminal নেই! `PPID = 0` আর ব্র্যাকেট দেওয়া নাম (যেমন `[kthreadd]`, `[kswapd0]`, `[jbd2/sda5-8]`) হলো কার্নেলের নিজস্ব থ্রেড/ডেমন। আর `rsyslogd`, `sshd`, `cron` — এগুলো ইউজার-স্পেস ডেমন, সাধারণত `PPID = 1` (`init`/`systemd`)। মজার ব্যাপার, এরা লম্বা জীবন কাটায়: সিস্টেম বুট হলে জাগে, শাটডাউন না হওয়া পর্যন্ত কাজ করে যায়!",
          "In `ps -axj` or `ps -efj`, a `?` in the `TTY` column marks a **daemon** — no controlling terminal. Entries with `PPID = 0` and bracketed names (`[kthreadd]`, `[kswapd0]`, `[jbd2/sda5-8]`) are kernel daemons; user-space services (`rsyslogd`, `cron`, `sshd`) usually sit under `PPID = 1` (`init`/`systemd`) and run from boot until shutdown.",
        ),
        t(
          "**APUE `daemonize()`-এর ৬টি স্বর্ণনিয়ম (§13.3, পৃ. ৪৬৬–৪৬৯):** (১) `umask(0)` — ইনহেরিটেড মাস্ক যেন নতুন ফাইলের পারমিশন নীরবে কেটে না দেয় (অথবা লাইব্রেরির জন্য কড়াকড়ি `007`)। (২) `fork()` করে প্যারেন্ট `exit(0)` — শেল ভাববে কমান্ড শেষ, আর চাইল্ড নিশ্চিতভাবেই **process group leader নয়** (`setsid()`-এর শর্ত!)। (৩) `setsid()` — নতুন সেশন ও নতুন প্রসেস গ্রুপ তৈরি করে টার্মিনাল থেকে সম্পূর্ণ বিচ্ছিন্ন হয়! (৪) **`SIGHUP` ignore করে দ্বিতীয়বার `fork()`** — যাতে ডেমনটি **session leader-ও না থাকে**, ফলে ভবিষ্যতে ভুল করে কোনো টার্মিনাল ডিভাইস `open()` করলেও System V নিয়মে সেটি আবার controlling terminal নিতে পারবে না! (৫) `chdir(\"/\")` — নইলে কোনো মাউন্টেড ডিরেক্টরি ধরে বসে থাকলে সিস্টেম অ্যাডমিন ওটা `umount` করতে পারবেন না। (৬) অপ্রয়োজনীয় সব fd বন্ধ করো (`getrlimit(RLIMIT_NOFILE)`) এবং `0, 1, 2` কে `/dev/null`-এ জুড়ে দাও যাতে `printf`/`fgets` ভুল করে কোনো টার্মিনাল না নোংরা করে!",
          "**APUE's 6 `daemonize()` Rules (§13.3, pp. 466–469):** (1) `umask(0)` so inherited masks don't silently strip permissions (or restrictive `007` if calling libraries). (2) `fork()` + parent exits — releases the shell and guarantees the child is **not** a process group leader (required for `setsid`). (3) `setsid()` — starts a new session/pgroup and detaches the controlling terminal. (4) Ignore `SIGHUP` and **fork a second time** — ensures the daemon is not a session leader, preventing accidental reacquisition of a controlling TTY under System V rules (also pass `O_NOCTTY` when opening TTY devices). (5) `chdir(\"/\")` so mounted partitions aren't pinned busy. (6) Close inherited fds up to `RLIMIT_NOFILE` and bind `0, 1, 2` to `/dev/null`.",
        ),
        t(
          "**লগিং কোথায় যাবে? (`syslog`):** টার্মিনালই নেই, তাই `stderr`-এ প্রিন্ট করা অর্থহীন; আবার প্রতিটা ডেমন আলাদা আলাদা ফাইলে লিখলে অ্যাডমিনের মাথা খারাপ হয়ে যাবে! তাই ৪.২BSD-র **`syslog`** ব্যবস্থা: `openlog(\"myapp\", LOG_PID, LOG_DAEMON)` একবার ডেকে তারপর `syslog(LOG_ERR, \"open %s failed: %m\", path)`! এখানে **`%m`** সরাসরি `strerror(errno)` বসিয়ে দেয় — দারুণ শর্টকাট! আর `setlogmask(LOG_UPTO(LOG_INFO))` দিয়ে ডিবাগ লগ বন্ধ করা যায় (মনে রেখো `setlogmask(0)` কোনো কাজই করে না!)।",
          "**Central Logging With `syslog` (§13.4, pp. 469–473):** With no terminal and many services, `syslog` routes messages over `/dev/log` (UNIX datagram socket), UDP port 514, or `/dev/klog` to `syslogd`. Call `openlog(ident, LOG_PID, LOG_DAEMON)` then `syslog(LOG_ERR, \"open %s: %m\", path)` — **`%m`** expands `strerror(errno)` automatically! Filter noise with `setlogmask()` (passing `0` is a no-op).",
        ),
        t(
          "**একটাই কপি চলবে (`already_running()`):** `cron`-এর দুটো কপি চললে সব শিডিউলড কাজ দুবার হবে! সমাধান: `/var/run/daemon.pid` ফাইল খুলে **`fcntl(fd, F_SETLK, &fl)` দিয়ে পুরো ফাইলে `F_WRLCK` (`l_start=0, l_len=0`)** বসাও! ডেমন ক্র্যাশ বা exit করলেই কার্নেল অটোমেটিক লক খুলে দেয় — কোনো 'স্টেল লক ফাইল' ক্লিনআপের ঝামেলাই নেই! লক পাওয়ার পর **`ftruncate(fd, 0)`** করে নতুন PID লেখো — নইলে আগের PID `12345`-এর ওপর `9999` লিখলে ফাইলে পড়ে থাকবে `99995`!",
          "**Single-Instance Guard (§13.5, pp. 473–474):** Hold an exclusive write lock (`fcntl(F_SETLK)` with `F_WRLCK`, `l_start=0, l_whence=SEEK_SET, l_len=0`) on `/var/run/name.pid`. Unlike naive existence-check PID files, the kernel automatically drops the lock on exit or crash! Always `ftruncate(fd, 0)` before writing your PID so `9999` overwriting `12345` never leaves `99995` behind.",
        ),
        t(
          "**কনভেনশন ও `SIGHUP` রিলোড (§13.6):** কনফিগ থাকে `/etc/name.conf`, PID লক থাকে `/var/run/name.pid`। যেহেতু ডেমনের কোনো টার্মিনাল নেই, তাই স্বাভাবিকভাবে তার `SIGHUP` পাওয়ার কথা নয় — তাই অ্যাডমিনরা `kill -HUP <pid>` দিয়ে ডেমনকে **রিস্টার্ট না করেই কনফিগ রিলোড** করতে বলেন! মাল্টিথ্রেডেড ডেমনে (Fig 13.7) প্রথমে **`SIGHUP` default-এ ফিরিয়ে**, সব সিগন্যাল `pthread_sigmask(SIG_BLOCK)` করে একটি ডেডিকেটেড থ্রেডে **`sigwait()`** চালানোই সবচেয়ে নিরাপদ উপায়!",
          "**Conventions & `SIGHUP` Config Reload (§13.6, pp. 474–478):** Because detached daemons never expect terminal hang-ups, `SIGHUP` is repurposed for live config reloads. In multithreaded daemons (Fig 13.7), restore `SIGHUP` to `SIG_DFL`, block all signals with `pthread_sigmask(SIG_BLOCK)`, and wait synchronously inside one dedicated thread calling `sigwait()` — avoiding async-signal-safety landmines!",
        ),
      ],
      analogy: t(
        "রাতজাগা একজন লাইটহাউস রক্ষীর কথা ভাবো: সে দিনের শিফটের (শেল/টার্মিনাল) সাথে সম্পর্ক ছিন্ন করে নিজের ঘরে (নতুন session) চলে যায়, যাতে দিনের অফিস বন্ধ হলেও বাতি না নেভে; বাইরের পুরোনো তালা-চাবি (inherited fds) ফেলে দেয়, নিজের খালি চাবির গুচ্ছ রাখে; মেঝেটা পরিষ্কার (`chdir(\"/\")`) করে, আর রেডিওর (`syslog`) মাধ্যমে হেডকোয়ার্টারে খবর পাঠায়। আর ঢোকার দরজায় একটা একক তালা (PID write lock) লাগায়, যাতে ভুল করে দুজন রক্ষী একই সাথে বাতি জ্বালাতে গিয়ে মারামারি না করে!",
        "Picture a lighthouse keeper: before taking the night watch, they clock out from the day office (double-fork + `setsid`), drop borrowed keys (`close` inherited fds), leave no boot planted on a movable dock (`chdir(\"/\")`), report over central radio (`syslog`), and latch the single-occupancy door lock (`fcntl` PID lock) so a second keeper cannot accidentally take over the same beacon.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "APUE Fig 13.1-এর `daemonize()` ফাংশনে `SIGHUP`-কে `SIG_IGN` করে দ্বিতীয়বার `fork()` করা হয়েছে। এখন Fig 13.7-এ কনফিগ রিলোডের জন্য `sigwait()` থ্রেড বানানোর আগে যদি **ভুলে `SIGHUP`-কে `SIG_DFL`-এ না ফেরাও**, কী ঘটবে?",
        "In APUE Fig 13.1, `daemonize()` sets `SIGHUP` to `SIG_IGN` before the second `fork()`. In Fig 13.7, if you forget to restore `SIGHUP` back to `SIG_DFL` before blocking it and calling `sigwait()`, what happens on `kill -HUP <pid>`?",
      ),
      answer: t(
        "`sigwait()` থ্রেডটি **হয়তো কখনোই `SIGHUP` দেখবে না!** (APUE পৃ. ৪৭৭)। কারণ অনেক POSIX সিস্টেমে `SIG_IGN` অবস্থায় থাকা সিগন্যাল জেনারেট হলেই কার্নেল সঙ্গে সঙ্গে ফেলে দেয় — `sigwait()`-এ পৌঁছাতেই দেয় না!",
        "The `sigwait()` thread **may never receive `SIGHUP`** (APUE p. 477)! Ignored signals can be discarded immediately upon generation before ever becoming pending for `sigwait()`.",
      ),
    },
    visualizerId: "process-fork-tree",
    visualizerIntro: t(
      "নিচের ফর্ক ট্রি ও প্রসেস স্টেট ল্যাবে `fork()` → প্যারেন্ট `exit()` দেখে কল্পনা করো কীভাবে প্রথম চাইল্ড `setsid()` ডেকে সেশন লিডার হয়, আর দ্বিতীয় `fork()`-এ তৈরি নাতি-প্রসেস `PID ≠ SID` অবস্থায় ডেমন হয়ে যায়!",
      "Trace the double-fork sequence in the process tree below: parent exits returning control to the shell, child calls `setsid()`, and grandchild runs cleanly with `PID ≠ SID` and no controlling TTY.",
    ),
    codeExample: {
      title: t(
        "স্বয়ংসম্পূর্ণ মিনি ডেমন + `fcntl` PID Lockfile + `sigwait` রিলোড (Safe `/tmp` Sandbox)",
        "Self-Contained Mini Daemon: Double-Fork, `fcntl` Lockfile, `syslog` & `sigwait` Reload",
      ),
      description: t(
        "রুট পারমিশন ছাড়াই `/tmp/apue_demo_daemon.pid`-এ টেস্ট করা যাবে! এটি APUE Fig 13.1 (`daemonize`), Fig 13.6 (`already_running` + `ftruncate`), Fig 14.9 (`lockfile`), এবং Fig 13.7 (`sigwait` দিয়ে নিরাপদ `SIGHUP`/`SIGTERM` হ্যান্ডলিং) একসাথে চালায়। দুবার চালাও — দ্বিতীয় কপি সঙ্গে সঙ্গে লক খেয়ে থেমে যাবে!",
        "Runnable without root using `/tmp/apue_demo_daemon.pid`! Combines APUE Fig 13.1 (`daemonize`), Fig 13.6 (`already_running` + `ftruncate`), Fig 14.9 (`lockfile`), and Fig 13.7 (safe multithreaded `sigwait` handling for `SIGHUP` reload and `SIGTERM` shutdown). Run twice to watch the second instance bail out cleanly!",
      ),
      c: {
        code: `#define _POSIX_C_SOURCE 200809L
#include <errno.h>
#include <fcntl.h>
#include <pthread.h>
#include <signal.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/resource.h>
#include <sys/stat.h>
#include <syslog.h>
#include <unistd.h>

#define LOCKFILE "/tmp/apue_demo_daemon.pid"
#define LOCKMODE (S_IRUSR | S_IWUSR | S_IRGRP | S_IROTH)

static sigset_t g_mask;
static int g_lock_fd = -1; // keep open for lifetime of daemon!

static int lockfile(int fd) {
    struct flock fl = {0};
    fl.l_type = F_WRLCK;
    fl.l_whence = SEEK_SET;
    fl.l_start = 0;
    fl.l_len = 0; // 0 = lock through EOF (whole file)
    return fcntl(fd, F_SETLK, &fl);
}

static int already_running(void) {
    int fd = open(LOCKFILE, O_RDWR | O_CREAT | O_CLOEXEC, LOCKMODE);
    if (fd < 0) {
        syslog(LOG_ERR, "can't open %s: %m", LOCKFILE);
        exit(1);
    }
    if (lockfile(fd) < 0) {
        if (errno == EACCES || errno == EAGAIN) {
            close(fd);
            return 1; // another instance holds the write lock
        }
        syslog(LOG_ERR, "can't lock %s: %m", LOCKFILE);
        exit(1);
    }
    if (ftruncate(fd, 0) < 0) { // avoid "99995" leftover digits!
        syslog(LOG_ERR, "ftruncate %s failed: %m", LOCKFILE);
        exit(1);
    }
    char buf[32];
    int len = snprintf(buf, sizeof buf, "%ld\\n", (long)getpid());
    if (len > 0 && write(fd, buf, (size_t)len) != len) {
        syslog(LOG_ERR, "write PID failed: %m");
    }
    g_lock_fd = fd; // DO NOT close(fd) — closing releases fcntl locks!
    return 0;
}

static void daemonize(const char *cmd) {
    umask(0);
    struct rlimit rl;
    if (getrlimit(RLIMIT_NOFILE, &rl) < 0) exit(1);

    pid_t pid = fork();
    if (pid < 0) exit(1);
    if (pid != 0) _exit(0); // 1st parent exits -> shell returns; child != pg leader

    if (setsid() < 0) _exit(1); // new session, new pgroup, no controlling TTY

    struct sigaction sa = {0};
    sa.sa_handler = SIG_IGN;
    sigemptyset(&sa.sa_mask);
    if (sigaction(SIGHUP, &sa, NULL) < 0) _exit(1);

    pid = fork();
    if (pid < 0) _exit(1);
    if (pid != 0) _exit(0); // 2nd parent exits -> NOT session leader!

    if (chdir("/") < 0) _exit(1);

    rlim_t maxfd = (rl.rlim_max == RLIM_INFINITY || rl.rlim_max > 1024) ? 1024 : rl.rlim_max;
    for (int i = 0; i < (int)maxfd; i++) close(i);

    int fd0 = open("/dev/null", O_RDWR);
    int fd1 = dup(0);
    int fd2 = dup(0);
    openlog(cmd, LOG_PID | LOG_CONS, LOG_DAEMON);
    if (fd0 != 0 || fd1 != 1 || fd2 != 2) {
        syslog(LOG_ERR, "unexpected fds %d %d %d", fd0, fd1, fd2);
        exit(1);
    }
}

static void *sig_thread(void *arg) {
    (void)arg;
    for (;;) {
        int signo = 0;
        if (sigwait(&g_mask, &signo) != 0) {
            syslog(LOG_ERR, "sigwait failed");
            exit(1);
        }
        if (signo == SIGHUP) {
            syslog(LOG_INFO, "SIGHUP received: reloading config...");
        } else if (signo == SIGTERM) {
            syslog(LOG_INFO, "SIGTERM received: clean exit");
            if (g_lock_fd >= 0) close(g_lock_fd);
            unlink(LOCKFILE);
            exit(0);
        }
    }
}

int main(int argc, char *argv[]) {
    const char *slash = strrchr(argv[0], '/');
    const char *cmd = slash ? slash + 1 : argv[0];
    (void)argc;

    daemonize(cmd);
    if (already_running()) {
        syslog(LOG_ERR, "daemon already running (lock held on %s)", LOCKFILE);
        exit(1);
    }

    // Restore SIGHUP default before blocking all signals for sigwait!
    struct sigaction sa = {0};
    sa.sa_handler = SIG_DFL;
    sigemptyset(&sa.sa_mask);
    if (sigaction(SIGHUP, &sa, NULL) < 0) exit(1);

    sigfillset(&g_mask);
    if (pthread_sigmask(SIG_BLOCK, &g_mask, NULL) != 0) exit(1);

    pthread_t tid;
    if (pthread_create(&tid, NULL, sig_thread, NULL) != 0) exit(1);

    syslog(LOG_INFO, "started pid=%ld pgid=%ld sid=%ld",
           (long)getpid(), (long)getpgrp(), (long)getsid(0));

    // Keep alive for demo (send SIGHUP to reload, SIGTERM to stop)
    for (;;) pause();
}`,
        note: t(
          "চালানোর পর `ps -efj | grep mini_daemon` দিয়ে দেখো `PPID=1`, `PID ≠ SID`, আর `TTY=?`! তারপর দ্বিতীয়বার `./mini_daemon` চালিয়ে লগ চেক করো (`journalctl -t mini_daemon` বা `/var/log/syslog`), তারপর `kill -HUP $(cat /tmp/apue_demo_daemon.pid)` ও শেষে `kill -TERM $(cat /tmp/apue_demo_daemon.pid)`।",
          "After launching, check `ps -efj | grep mini_daemon` to verify `PPID=1`, `PID ≠ SID`, and `TTY=?`. Launch a second copy to trigger the `fcntl` lock guard, then test `kill -HUP $(cat /tmp/apue_demo_daemon.pid)` and `kill -TERM ...`!",
        ),
        runCmd: "gcc -Wall -Wextra -std=c17 -pthread mini_daemon.c -o mini_daemon && ./mini_daemon",
      },
      rust: rustStub("POSIX daemons, syslog, and fcntl lockfile"),
      csharp: csharpStub("POSIX daemons, syslog, and fcntl lockfile"),
    },
    keyTakeaways: [
      {
        title: t("Double-fork + `setsid()` = কোনো TTY নয়", "Double-Fork + `setsid()` Prevents TTY Reacquisition"),
        detail: t(
          "প্রথম `fork()` নিশ্চিত করে চাইল্ড process group leader নয় (`setsid()` সফল); দ্বিতীয় `fork()` নিশ্চিত করে সে session leader নয়।",
          "First `fork()` satisfies `setsid()`; second `fork()` guarantees the daemon is not a session leader under System V rules.",
        ),
      },
      {
        title: t("`chdir(\"/\")` এবং `0/1/2 → /dev/null`", "Pin Root & Silence Standard Streams"),
        detail: t(
          "অন্য ডিরেক্টরিতে থাকলে `umount` আটকে যায়; `0/1/2` খোলা না রাখলে কোনো লাইব্রেরির `write(2, ...)` ভুল নতুন সকেটে চলে যেতে পারে!",
          "`chdir(\"/\")` avoids blocking `umount`; binding 0/1/2 to `/dev/null` prevents accidental reads/writes to reused sockets.",
        ),
      },
      {
        title: t("`syslog` + `%m` + `LOG_PID`", "Centralized Logging With `syslog`"),
        detail: t(
          "`%m` সরাসরি `strerror(errno)` প্রিন্ট করে; `openlog()`-এ `LOG_PID` দিলে ফর্ক করা চাইল্ডগুলোর লগ আলাদাভাবে চেনা যায়।",
          "`%m` formats `strerror(errno)` automatically; `LOG_PID` distinguishes logs across worker child processes.",
        ),
      },
      {
        title: t("`fcntl` write lock + `ftruncate(fd, 0)`", "Crash-Safe Single-Instance Locking"),
        detail: t(
          "ডেমন মরলেই কার্নেল লক ছাড়ে; PID লক fd বন্ধ করা যাবে না; আর `ftruncate(0)` না করলে পুরোনো বড় PID-এর শেষ অঙ্ক রয়ে যায়।",
          "The kernel auto-releases `fcntl` locks on exit; keep the lock fd open and `ftruncate(fd, 0)` before writing the new PID.",
        ),
      },
    ],
    tradeoffs: [
      {
        label: t("ডিটাচিং মডেল", "Lifecycle Management"),
        c: t("ক্লাসিক double-fork `daemonize()` — যেকোনো UNIX-এ চলে", "Classic double-fork `daemonize()` — self-contained POSIX"),
        rust: t("আধুনিক `systemd`/`docker` foreground (`Type=simple`) — সহজ সুপারভিশন", "Modern `systemd`/container foreground — clean supervision"),
        csharp: t("`systemd` (`UseSystemd()`) + `journald` stdout/stderr", "`systemd` hosting + structured stdout/journald logs"),
      },
      {
        label: t("Single-Instance গার্ড", "Single-Instance Guard"),
        c: t("`fcntl(F_SETLK)` লকফাইল — ক্র্যাশে অটো-রিলিজ", "`fcntl(F_SETLK)` PID lockfile — auto-released on crash"),
        rust: t("ফাইল শুধু থাকা চেক (`O_EXCL`) — ক্র্যাশে stale file থাকে!", "Existence check (`O_EXCL`) — leaves stale PID file on crash"),
        csharp: t("Linux `systemd` ইউনিট বা named lock/socket", "`systemd` unit uniqueness or bound Unix socket"),
      },
      {
        label: t("`SIGHUP` কনফিগ রিলোড", "`SIGHUP` Reload"),
        c: t("Fig 13.7 `sigwait()` থ্রেড — থ্রেড-সেফ ও async-signal-safe", "Fig 13.7 `sigwait()` thread — synchronous and safe"),
        rust: t("Fig 13.8 হ্যান্ডলারে `syslog()` — async-signal-safe নয়!", "Fig 13.8 handler calling `syslog()` — not async-signal-safe!"),
        csharp: t("`sig_atomic_t` ফ্ল্যাগ / `signalfd` (Linux) ইভেন্ট লুপে", "`sig_atomic_t` flag or `signalfd` inside event loop"),
      },
    ],
    quiz: [
      {
        id: "apue-d-l1-q1",
        question: t(
          "`daemonize()`-এ `setsid()` কল করার ঠিক **আগে** `fork()` করে প্যারেন্টকে `exit(0)` করানো আবশ্যক কেন?",
          "Why does `daemonize()` call `fork()` and exit the parent **before** calling `setsid()`?",
        ),
        options: [
          t("চাইল্ডটি যেন কোনোভাবেই process group leader না থাকে (যেটি `setsid()`-এর পূর্বশর্ত), এবং শেল যেন কমান্ড শেষ ভেবে প্রম্পটে ফিরে আসে", "To guarantee the child is NOT a process group leader (required for `setsid()` to succeed) and let the shell return immediately"),
          t("নইলে `umask(0)` কাজ করবে না", "Otherwise `umask(0)` fails"),
          t("দুটি কপি একসাথে `syslog`-এ লেখার জন্য", "So both parent and child can log together"),
          t("`/dev/null` শুধু চাইল্ড প্রসেস খুলতে পারে", "Only a child process can open `/dev/null`"),
        ],
        correctIndex: 0,
        explanation: t(
          "APUE §13.3 (পৃ. ৪৬৬): একটি process group leader যদি `setsid()` কল করে, সেটি `-1` (`EPERM`) দিয়ে ব্যর্থ হয়! `fork()` চাইল্ডকে নতুন PID দেয় কিন্তু প্যারেন্টের PGID রাখে, তাই চাইল্ড কখনো leader হয় না।",
          "APUE §13.3 (p. 466): `setsid()` fails if the caller is a process group leader. Forking yields a fresh PID inheriting the parent's PGID, satisfying that precondition.",
        ),
      },
      {
        id: "apue-d-l1-q2",
        question: t(
          "APUE §13.5-এ `already_running()` ফাংশনটি `/var/run/daemon.pid`-এ নতুন PID লেখার আগে **`ftruncate(fd, 0)`** কল করে কেন?",
          "Why does `already_running()` call `ftruncate(fd, 0)` before writing the new daemon's PID into `/var/run/daemon.pid`?",
        ),
        options: [
          t("ফাইলটিকে এক্সিকিউটেবল করার জন্য", "To mark the PID file executable"),
          t("ফাইলের `fcntl` লকটি মুছে ফেলার জন্য", "To release the `fcntl` write lock"),
          t("আগের ইনস্ট্যান্সের PID যদি বড় হয় (যেমন `12345`) আর নতুনটি ছোট হয় (`9999`), তাহলে truncate না করলে ফাইলে `99995` পড়ে থাকবে!", "If a previous PID was longer (`12345`) than the new one (`9999`), skipping truncation leaves stale trailing digits (`99995`)"),
          t("ডিস্ক ক্যাশ সাথে সাথে ফ্লাশ করার জন্য", "To flush dirty pages synchronously"),
        ],
        correctIndex: 2,
        explanation: t(
          "APUE §13.5 (পৃ. ৪৭৪): ঠিক এই `12345` → `99995` উদাহরণটিই বইয়ে দেওয়া হয়েছে! `ftruncate(fd, 0)` আগের সব বাইট পরিষ্কার করে দেয়।",
          "APUE §13.5 (p. 474): truncating to 0 prevents leftover trailing digits from a prior longer PID string.",
        ),
      },
      {
        id: "apue-d-l1-q3",
        question: t(
          "একটি ডেমন `daemonize()` শেষে `chdir(\"/\")` করে কেন — নিজের শেল ডিরেক্টরি (যেমন `/mnt/usb/app`)-তেই থেকে গেলে কী সমস্যা হতো?",
          "Why should a classic daemon call `chdir(\"/\")` instead of staying in the directory from which it was launched?",
        ),
        options: [
          t("কারণ Linux-এ `/` ছাড়া অন্য কোথাও থেকে `fork()` করা যায় না", "Because `fork()` only works from `/`"),
          t("কারণ ডেমনটি কোনো মাউন্টেড ফাইল সিস্টেমের ডিরেক্টরি ধরে রাখলে, ডেমন চলাকালীন অ্যাডমিন সেই ফাইল সিস্টেম `umount` করতে পারবেন না!", "Staying in a directory on a mounted file system prevents administrators from unmounting that file system while the daemon lives"),
          t("কারণ `syslog()` শুধু `/` ডিরেক্টরি থেকে কাজ করে", "Because `syslog()` requires cwd `/`"),
          t("কারণ `chdir(\"/\")` প্রসেসটিকে স্বয়ংক্রিয়ভাবে `root` বানিয়ে দেয়", "Because `chdir(\"/\")` grants root privileges"),
        ],
        correctIndex: 1,
        explanation: t(
          "APUE §13.3 Rule 4 (পৃ. ৪৬৬): যেহেতু ডেমন বুট থেকে শাটডাউন পর্যন্ত চলে, তাই অপ্রয়োজনীয় মাউন্ট পয়েন্ট ধরে রাখা `EBUSY` সৃষ্টি করে। (অথবা spool ডেমনের মতো নির্দিষ্ট ওয়ার্ক ডিরেক্টরিতে যায়।)",
          "APUE §13.3 Rule 4 (p. 466): long-lived daemons holding a cwd on a mounted partition pin it busy until they exit.",
        ),
      },
      {
        id: "apue-d-l1-q4",
        question: t(
          "`syslog(LOG_ERR, \"open %s failed: %m\", path)` কলে **`%m`** ফরম্যাট স্পেসিফায়ারটি কী আউটপুট দেয়?",
          "What does the **`%m`** conversion specifier produce in `syslog(LOG_ERR, \"open %s failed: %m\", path)`?",
        ),
        options: [
          t("বর্তমান তারিখ ও মিনিট", "The current month and minute"),
          t("ডেমনের মোট মেমোরি ব্যবহার (মেগাবাইটে)", "Total daemon memory usage in megabytes"),
          t("`%m` কোনো বৈধ স্পেসিফায়ার নয়, হুবহু `%m` ছাপবে", "Invalid specifier; prints literal `%m`"),
          t("বর্তমান `errno` মানের সাথে মিলিয়ে `strerror(errno)` এরর বার্তা স্ট্রিং!", "The `strerror(errno)` error message string corresponding to the current value of `errno`"),
        ],
        correctIndex: 3,
        explanation: t(
          "APUE §13.4 (পৃ. ৪৭১): `syslog()` ফরম্যাট স্ট্রিং `vsprintf`-এ পাঠানোর আগে প্রতিটি `%m`-কে বর্তমান `errno`-র এরর স্ট্রিং দিয়ে বদলে দেয়।",
          "APUE §13.4 (p. 471): `syslog()` substitutes `%m` with the `strerror` string matching `errno`.",
        ),
      },
    ],
    furtherReading: [
      {
        title: "Advanced Programming in the UNIX Environment (3rd Edition)",
        author: "W. Richard Stevens & Stephen A. Rago",
        section: t(
          "Ch 13: Daemon Processes — §13.1–13.8 (বই পৃ. ৪৬৩–৪৮০; PDF পৃ. ৪৯৭–৫১৪; Fig 13.1 `daemonize` পৃ. ৪৬৭–৪৬৮, Fig 13.2–13.5 `syslog` পৃ. ৪৬৯–৪৭২, Fig 13.6 `already_running` পৃ. ৪৭৩–৪৭৪, Fig 13.7 `sigwait` রিলোড পৃ. ৪৭৫–৪৭৭, Fig 13.8 single-threaded পৃ. ৪৭৭–৪৭৮)",
          "Ch 13: Daemon Processes — §13.1–13.8 (book pp. 463–480; PDF pp. 497–514; Fig 13.1 `daemonize` pp. 467–468, Figs 13.2–13.5 `syslog` pp. 469–472, Fig 13.6 `already_running` pp. 473–474, Fig 13.7 `sigwait` reload pp. 475–477, Fig 13.8 pp. 477–478)",
        ),
      },
      {
        title: "APUE Ch 14.3 Cross-Reference (`lockfile`)",
        author: "W. Richard Stevens & Stephen A. Rago",
        section: t(
          "Ch 14, §14.3 Fig 14.9 `lockfile()` (বই পৃ. ৪৯৪; PDF পৃ. ৫২৮)",
          "Ch 14, §14.3 Fig 14.9 `lockfile()` (book p. 494; PDF p. 528)",
        ),
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে: ডেমনের ৫টি জরুরি পরিভাষা", "Before You Start: 5 Core Daemon Terms"),
        intro: t("`ps -efj` আর `daemonize()` বুঝতে এই ৫টি শব্দ যথেষ্ট।", "These five concepts decode every column in `ps -efj` and every line of `daemonize()`."),
        terms: [
          { term: "Controlling Terminal", meaning: t("একটি সেশনের সাথে যুক্ত TTY ডিভাইস — ডেমনে এটি থাকে না (`?`)।", "TTY associated with a session; daemons intentionally have none (`?`).") },
          { term: "Session Leader (SID)", meaning: t("`setsid()` ডাকা প্রথম প্রসেস (`PID == SID`), যা System V-তে আবার TTY দখল করতে পারে।", "Process that called `setsid()` (`PID == SID`), able to reacquire a TTY under SysV rules.") },
          { term: "Orphaned Process Group", meaning: t("এমন প্রসেস গ্রুপ যার কোনো সদস্যের প্যারেন্ট একই সেশনের অন্য গ্রুপে নেই — দ্বিতীয় `fork()` এর পর ডেমন এতেই থাকে।", "Process group with no parent in a different group of the same session.") },
          { term: "Facility & Level (`syslog`)", meaning: t("Facility বলে *কে* লগ করছে (`LOG_DAEMON`/`LOG_AUTHPRIV`), Level বলে *কতটা জরুরি* (`LOG_EMERG`→`LOG_DEBUG`)।", "Facility identifies the sender subsystem; level ranks severity (`LOG_EMERG` down to `LOG_DEBUG`).") },
          { term: "Single-Instance PID Lock", meaning: t("`/var/run/name.pid`-এ পুরো ফাইলজুড়ে `fcntl(F_WRLCK)` রেখে দ্বিতীয় কপি আটকানো।", "Whole-file `fcntl(F_WRLCK)` on `/var/run/name.pid` preventing duplicate instances.") },
        ],
      },
      naiveExample: {
        heading: t("নাইভ ডেমন: শুধু `./server &` চালিয়ে SSH কেটে দেওয়া!", "Naive Daemon: Just Running `./server &` and Logging Out"),
        intro: t("নতুনদের খুব কমন ভুল — `&` দিয়ে ব্যাকগ্রাউন্ডে পাঠিয়ে ভাবা যে সার্ভার চিরকাল চলবে!", "A classic beginner mistake is assuming `&` turns a program into a real daemon."),
        lang: "c",
        code: `/* Launched via SSH: ./server > app.log & */
int main(void) {
    /* Still shares user's session, PGID, controlling TTY, cwd, and inherited fds! */
    /* Checks existence only (race + stale file on crash!): */
    int fd = open("/tmp/srv.pid", O_CREAT | O_EXCL | O_WRONLY, 0644);
    if (fd < 0) { puts("already running!"); return 1; }
    for (;;) {
        printf("alive...\\n"); // buffered stdout, dies when SSH sends SIGHUP!
        sleep(5);
    }
}`,
        output: `1. User exits SSH -> kernel sends SIGHUP -> server killed immediately!
2. If server crashes with SIGKILL -> /tmp/srv.pid stays behind forever -> restart refused!`,
        whyItFailed: [
          t("`&` শুধু শেলকে ব্যাকগ্রাউন্ডে পাঠায়; controlling TTY বা session কাটে না — SSH বন্ধ হলেই `SIGHUP` খেয়ে মরে!", "`&` keeps the process in the terminal's session, so logout hangs it up via `SIGHUP`."),
          t("`O_CREAT|O_EXCL` দিয়ে বানানো PID ফাইল প্রসেস ক্র্যাশ (`SIGKILL`) হলে মুছে না — পরের রিস্টার্ট স্থায়ীভাবে আটকে যায়!", "`O_EXCL` PID files go stale after `SIGKILL`, locking out future restarts."),
          t("`chdir(\"/\")` ও fd ক্লোজ না করায় মাউন্টেড ডিস্ক ও সকেট লিক হয়।", "Inherited fds and cwd leak descriptors and block `umount`."),
        ],
      },
      walkthroughTitle: t("ধাপে ধাপে: `daemonize()`, `syslog` ও `already_running()`", "Step by Step: `daemonize()`, `syslog` & Single-Instance Lock"),
      microSteps: [
        {
          stepTitle: t("ধাপ ১: Double-Fork করে Session ও TTY ছাড়া", "Step 1: Double-Fork + `setsid()` Timeline"),
          explain: t("একটি `fork()` + `setsid()` এর পরও দ্বিতীয় `fork()` কেন দরকার? APUE Fig 13.1-এর `ps` আউটপুট দেখো!", "Watch how `PID`, `PPID`, `PGID`, and `SID` evolve across the two forks (APUE pp. 468–469)."),
          lang: "c",
          code: `/* Start:      PID=13798, PPID=shell, PGID=13798, SID=shell_sid, TTY=pts/0
   1st fork(): PID=13799, PPID=1,     PGID=13798 -> calls setsid()!
   setsid():   PID=13799, PPID=1,     PGID=13799, SID=13799, TTY=? (session leader)
   2nd fork(): PID=13800, PPID=1,     PGID=13799, SID=13799, TTY=? (NOT session leader!) */`,
          output: `sar  13800  1  13799  13799  ?  ./a.out   // 13799 exited!`,
          breakdown: [
            t("`13800` এর `PID ≠ SID (13799)`, তাই ভবিষ্যতে কোনো `/dev/ttyS0` খুললেও সেটি controlling terminal হবে না।", "Because `13800 ≠ 13799`, the daemon cannot accidentally acquire a controlling TTY on future `open()` calls."),
            t("দ্বিতীয় `fork()`-এর আগে `SIGHUP` ignore করা হয় যাতে session leader `13799` মরে গেলে চাইল্ড `13800` সিগন্যালে না মরে।", "Ignoring `SIGHUP` before the second fork shields the grandchild when session leader `13799` exits."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: ফাইল ডেসক্রিপ্টর ক্লিনআপ ও `/dev/null`", "Step 2: Closing Inherited fds & Binding `0, 1, 2`"),
          explain: t("`getrlimit(RLIMIT_NOFILE, &rl)` যদি `RLIM_INFINITY` দেয়, লুপ অনন্তকাল না ঘুরিয়ে `1024`-এ ক্যাপ করো (APUE পৃ. ৪৬৮)!", "Cap `RLIM_INFINITY`, close inherited fds, and attach 0, 1, 2 to `/dev/null`."),
          lang: "c",
          code: `if (rl.rlim_max == RLIM_INFINITY) rl.rlim_max = 1024;
for (int i = 0; i < (int)rl.rlim_max; i++) close(i);
int fd0 = open("/dev/null", O_RDWR); // guaranteed 0!
int fd1 = dup(0);                    // guaranteed 1!
int fd2 = dup(0);                    // guaranteed 2!`,
          output: `openlog(cmd, LOG_CONS, LOG_DAEMON);
// if (fd0!=0 || fd1!=1 || fd2!=2) syslog & exit(1)!`,
          breakdown: [
            t("আধুনিক Linux-এ `RLIMIT_NOFILE` লক্ষ লক্ষ হতে পারে — তাই প্রোডাকশনে `close_range()` (Linux 5.9+) বা `/proc/self/fd` স্ক্যান দ্রুততর।", "When `RLIMIT_NOFILE` is huge (e.g., 1,048,576), modern Linux code prefers `close_range()` or scanning `/proc/self/fd`."),
            t("`0/1/2` যদি `/dev/null`-এ বাঁধা না থাকে, প্রথম `open()` করা ডেটাবেস ফাইলটিই `fd 0/1/2` পেয়ে যাবে — আর ভুল `printf()` ডেটাবেস করাপ্ট করে ফেলবে!", "Leaving 0/1/2 closed risks a data file landing on fd `1`, letting stray `printf` corrupt it!"),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: `syslog` প্রায়োরিটি ও ফিল্টারিং", "Step 3: `openlog`, `syslog`, `%m` & `setlogmask`"),
          explain: t("`priority` হলো `facility | level` — যেমন `LOG_ERR | LOG_DAEMON`।", "Combine facility and level cleanly; `%m` formats `errno` automatically."),
          lang: "c",
          code: `openlog("billingd", LOG_PID | LOG_NDELAY, LOG_DAEMON);
setlogmask(LOG_UPTO(LOG_INFO)); // drop LOG_DEBUG noise
syslog(LOG_DEBUG, "ignored debug message");
syslog(LOG_ERR, "open %s failed: %m", "/etc/billing.conf");`,
          output: `billingd[13800]: open /etc/billing.conf failed: Permission denied`,
          breakdown: [
            t("`LOG_NDELAY` সাথে সাথে `/dev/log` UNIX ড্যাটাগ্রাম সকেট খুলে রাখে — `chroot()` করার আগে এটি খুব জরুরি!", "`LOG_NDELAY` opens `/dev/log` immediately — crucial before dropping privileges or calling `chroot()`."),
            t("`setlogmask(0)` আগের মাস্ক ফেরত দেয় কিন্তু পরিবর্তন করে না (APUE পৃ. ৪৭১)।", "Calling `setlogmask(0)` leaves the current mask unchanged."),
          ],
        },
        {
          stepTitle: t("ধাপ ৪: `fcntl` Single-Instance Lock + `sigwait`", "Step 4: Combining `already_running()` With Safe `SIGHUP`"),
          explain: t("থ্রেডেড ডেমনে সব সিগন্যাল ব্লক করে `sigwait()` থ্রেড বানালে `reread()` সম্পূর্ণ নিরাপদ লক নিয়ে চলতে পারে।", "A dedicated `sigwait()` thread handles `SIGHUP` config reloads synchronously without async-signal-safety hazards."),
          lang: "c",
          code: `if (already_running()) {
    syslog(LOG_ERR, "daemon already running");
    exit(1);
}
/* Restore SIGHUP to SIG_DFL BEFORE sigfillset + pthread_sigmask + sigwait! */
sigaction(SIGHUP, &dfl_sa, NULL);
sigfillset(&mask);
pthread_sigmask(SIG_BLOCK, &mask, NULL);
pthread_create(&tid, NULL, thr_fn, NULL);`,
          output: `kill -HUP $(cat /tmp/apue_demo_daemon.pid) -> clean reload in sig_thread!`,
          breakdown: [
            t("PID ফাইলটি `chroot` বা `/var/run` পারমিশনে না খুলতে পারলে অ-রুট ডেমনের জন্য `/run/<svc>/` বা XDG ডিরেক্টরি ব্যবহার হয়।", "Non-root daemons place PID/socket files in a dedicated `/run/<service>/` directory owned by that service user."),
            t("একাধিক মেসেজ হুবহু এক হলে `syslogd` স্প্যাম বাঁচাতে `last message repeated N times` লেখে (APUE পৃ. ৪৭৩)।", "`syslogd` collapses rapid identical entries into `last message repeated N times`."),
          ],
        },
      ],
      symbolWarning: {
        title: t("ডেমন কোডিংয়ে যে ৪টি জিনিস সবচেয়ে বেশি বিভ্রান্ত করে", "4 Subtle Details in Daemon Code"),
        items: [
          { symbol: "l_len = 0", context: t("`struct flock`", "Record lock"), meaning: t("০ বাইট লক নয়! মানে `l_start` থেকে অসীম/EOF পর্যন্ত পুরো ফাইল লক!", "Does NOT mean 0 bytes — means lock from `l_start` all the way to EOF (including future growth).") },
          { symbol: "%m", context: t("`syslog()` ফরম্যাট", "Format string"), meaning: t("glibc/POSIX `syslog`-এর বিশেষ টোকেন — `strerror(errno)` বসায়। সাধারণ `printf`-এ পোর্টেবল নয়!", "Expands `strerror(errno)` in `syslog()`; not standard in plain `printf()`.") },
          { symbol: "LOG_NOWAIT", context: t("`openlog()` অপশন", "Child conflict"), meaning: t("ডেমন যদি নিজে `SIGCHLD` ধরে, `LOG_NOWAIT` না দিলে `syslog` ভেতরে তৈরি চাইল্ডের স্ট্যাটাস নিয়ে দ্বন্দ্ব হতে পারে।", "Prevents `syslog` from waiting on helper children when your daemon manages `SIGCHLD`.") },
          { symbol: "close(g_lock_fd)", context: t("PID লকফাইল", "Fatal mistake"), meaning: t("লক নেওয়ার পর ওই fd (বা একই ফাইলের অন্য কোনো fd!) `close()` করলেই `fcntl` লকটা সঙ্গে সঙ্গে খুলে যাবে!", "Closing the lock fd (or ANY duplicate fd to that file!) immediately drops the `fcntl` lock.") },
        ],
      },
      expressionInspector: [
        { expr: "openlog(\"app\", LOG_PID, LOG_DAEMON)", type: "void", value: "/dev/log", explanation: t("লগ হেডারে প্রোগ্রামের নাম ও PID বসায়; ফ্যাসিলিটি `LOG_DAEMON`।", "Tags every log line with ident + `[pid]` under `LOG_DAEMON`.") },
        { expr: "fcntl(fd, F_SETLK, &fl)", type: "int", value: "-1 (EAGAIN/EACCES)", explanation: t("অন্য ইনস্ট্যান্স লক ধরে থাকলে ব্লক না করে সঙ্গে সঙ্গে ব্যর্থ হয়।", "Non-blocking lock attempt; returns `-1` if already locked.") },
        { expr: "setlogmask(LOG_UPTO(LOG_INFO))", type: "int", value: "prev mask", explanation: t("`LOG_DEBUG` বন্ধ করে `LOG_INFO` থেকে `LOG_EMERG` চালু রাখে।", "Allows `LOG_INFO` and higher severities, dropping `LOG_DEBUG`.") },
        { expr: "daemonize() order", type: "sequence", value: "umask → fork → setsid → fork", explanation: t("এই ক্রম উল্টে গেলে `setsid()` ব্যর্থ হবে বা TTY পুনরায় দখল হতে পারে।", "Exact ordering ensures neither pg-leader nor session-leader status.") },
      ],
      traps: [
        {
          title: t("PID লক নেওয়ার পরপরই `close(fd)` করে ফেলা!", "Calling `close(fd)` Right After Locking the PID File"),
          severity: "crash",
          lang: "c",
          incorrectCode: `int fd = open(LOCKFILE, O_RDWR | O_CREAT, 0644);
lockfile(fd);
dprintf(fd, "%ld\\n", (long)getpid());
close(fd); // BUG! Releases the fcntl lock IMMEDIATELY!`,
          errorOutput: `Second daemon instance starts right up and corrupts shared state!`,
          correctCode: `/* Keep lock_fd open for the daemon's entire lifetime (with O_CLOEXEC)! */
static int lock_fd = -1;
lock_fd = open(LOCKFILE, O_RDWR | O_CREAT | O_CLOEXEC, 0644);
if (lockfile(lock_fd) < 0) return 1;
ftruncate(lock_fd, 0);
dprintf(lock_fd, "%ld\\n", (long)getpid());`,
          explanation: t(
            "APUE §14.3-এর মারাত্মক নিয়ম (পৃ. ৪৯২): একটি ফাইলের **যেকোনো** fd বন্ধ করলেই সেই প্রসেসের সব `fcntl` রেকর্ড লক মুক্ত হয়ে যায়! তাই লক fd-কে `O_CLOEXEC` দিয়ে আজীবন খোলা রাখো।",
            "Closing the lock fd (or any other fd to the same inode in that process) silently releases all `fcntl` locks immediately!",
          ),
        },
        {
          title: t("`SIGHUP` সিগন্যাল হ্যান্ডলারে সরাসরি `syslog()` বা `reread()` ডাকা!", "Calling `syslog()` / `malloc()` Inside an Async Signal Handler"),
          severity: "security",
          lang: "c",
          incorrectCode: `/* Caveat on APUE Fig 13.8 (single-threaded example): */
void sighup(int signo) {
    syslog(LOG_INFO, "reloading"); // NOT async-signal-safe!
    reread_config_with_malloc();   // deadlock if main was inside malloc!
}`,
          errorOutput: `Deadlock or heap corruption when SIGHUP arrives during malloc() or syslog()!`,
          correctCode: `static volatile sig_atomic_t g_reload = 0;
void sighup(int signo) { (void)signo; g_reload = 1; }
/* In main event loop (or use Fig 13.7 sigwait() thread!): */
if (g_reload) { g_reload = 0; syslog(LOG_INFO, "reloading"); reread(); }`,
          explanation: t(
            "APUE Fig 13.8-এ উদাহরণ সহজ রাখতে `syslog()` সরাসরি ডাকা হয়েছে, কিন্তু প্রোডাকশনে `syslog()`/`malloc()` async-signal-safe নয়! তাই সিঙ্গেল-থ্রেডে `sig_atomic_t` ফ্ল্যাগ আর মাল্টিথ্রেডে `sigwait()` ব্যবহার করো।",
            "In real code, never call `syslog()` or `malloc()` inside an async signal handler — set a `volatile sig_atomic_t` flag or use Fig 13.7's `sigwait()` thread.",
          ),
        },
        {
          title: t("`chroot()` করার আগে `openlog(..., LOG_NDELAY, ...)` না করা", "Calling `openlog()` With Default Lazy Open Before `chroot()`"),
          severity: "crash",
          lang: "c",
          incorrectCode: `openlog("myd", LOG_PID, LOG_DAEMON); // LOG_ODELAY is default!
chroot("/var/empty");
syslog(LOG_INFO, "started"); // tries to open /dev/log INSIDE /var/empty!`,
          errorOutput: `Logs silently vanish because /var/empty/dev/log does not exist!`,
          correctCode: `openlog("myd", LOG_PID | LOG_NDELAY, LOG_DAEMON); // open /dev/log NOW!
chroot("/var/empty");
syslog(LOG_INFO, "started"); // writes on already-open socket!`,
          explanation: t(
            "ডিফল্ট `LOG_ODELAY` প্রথম `syslog()` কল না হওয়া পর্যন্ত `/dev/log` খোলে না। `LOG_NDELAY` দিলে আগেই সকেট খুলে যায় (APUE Fig 13.3, পৃ. ৪৭১)।",
            "By default (`LOG_ODELAY`), `/dev/log` opens lazily on the first message — too late after `chroot()`. Use `LOG_NDELAY`.",
          ),
        },
        {
          title: t("`RLIMIT_NOFILE = RLIM_INFINITY` বা বিশাল হলে লুপে আটকে যাওয়া", "Slow Close Loop When `RLIMIT_NOFILE` Is Huge or `RLIM_INFINITY`"),
          severity: "perf",
          lang: "c",
          incorrectCode: `struct rlimit rl;
getrlimit(RLIMIT_NOFILE, &rl);
for (rlim_t fd = 0; fd < rl.rlim_max; fd++) close((int)fd); // 1,048,576+ syscalls!`,
          errorOutput: `Daemon startup stalls for 300-1000ms inside Docker/systemd!`,
          correctCode: `/* On Linux 5.9+: close_range(3, ~0U, 0); or cap / walk /proc/self/fd */
rlim_t cap = (rl.rlim_max == RLIM_INFINITY || rl.rlim_max > 1024) ? 1024 : rl.rlim_max;
for (int fd = 0; fd < (int)cap; fd++) close(fd);`,
          explanation: t(
            "কন্টেইনারে `rlim_max` লক্ষ লক্ষ হতে পারে — অন্ধের মতো লুপ চালালে ডেমন শুরু হতেই সেকেন্ড খানেক নষ্ট হয়; তাই ক্যাপ বা `close_range()` ব্যবহার করো।",
            "Modern containers often set huge `RLIMIT_NOFILE` limits; use `close_range()` (Linux 5.9+) or scan `/proc/self/fd` instead of millions of `close()` calls.",
          ),
        },
      ],
      advancedDive: {
        heading: t("আধুনিক বাস্তবতা: ক্লাসিক `daemonize()` বনাম `systemd` ও কন্টেইনার", "Production Reality: Classic `daemonize()` vs `systemd` & Containers"),
        intro: t("APUE-এর নিয়মগুলো জানা অপরিহার্য, তবে আধুনিক Linux সার্ভারে কীভাবে সেগুলো বদলেছে:", "Know the classic rules cold — and know when modern supervisors handle them for you:"),
        blocks: [
          {
            title: t("কেন আজকের সার্ভিস ফোরগ্রাউন্ডে চলে (`Type=simple` / Docker)", "Why Modern Services Stay in the Foreground"),
            body: t(
              "`systemd`, `supervisord`, আর Docker/Kubernetes নিজেই প্রসেসকে আলাদা session-এ চালায়, `stdout`/`stderr` সরাসরি **`journald`** বা কন্টেইনার লগে ধরে রাখে, আর ক্র্যাশ করলে রিস্টার্ট করে! তাই আধুনিক অ্যাপে double-fork না করে **`--foreground`** বা `Type=notify` (`sd_notify`) ব্যবহার করা হয় — নইলে সুপারভাইজার মূল PID হারিয়ে ফেলে!",
              "`systemd` and container runtimes already detach sessions, capture stdout/stderr into `journald`, and supervise crashes. Double-forking under Docker makes PID 1 lose track of your process — prefer foreground mode or `sd_notify` when supervised!",
            ),
          },
          {
            title: t("সত্যিকারের রিলোডের সময় `already_running()` ও PID ফাইল", "Reloading Safely Without Restart Drops"),
            body: t(
              "NGINX ও PostgreSQL-এর মতো সার্ভার `SIGHUP` পেলে নতুন কনফিগ আগে পার্স ও ভ্যালিডেট করে; ভুল থাকলে পুরোনো কনফিগেই চালু থাকে এবং `syslog`-এ `LOG_ERR` লেখে — কখনো কনফিগ টাইপোর জন্য লাইভ প্রোডাকশন ক্র্যাশ করে না!",
              "Validate the new config before swapping pointers atomically on `SIGHUP`, keeping the old config live on syntax errors.",
            ),
          },
        ],
        checklist: [
          t("আমি `ps -efj`-এ `PID`, `PPID`, `PGID`, `SID`, `TTY` দেখে ডেমন চিনতে পারি।", "I can identify kernel and user daemons from `ps -efj` columns."),
          t("আমি APUE `daemonize()`-এর ৬টি ধাপ ও double-fork এর আসল কারণ ব্যাখ্যা করতে পারি।", "I can explain all 6 rules including why the second `fork()` exists."),
          t("আমি জানি কেন `fcntl` PID লক fd বন্ধ করা যাবে না এবং কেন `ftruncate(fd, 0)` জরুরি।", "I keep the PID lock fd open with `O_CLOEXEC` and truncate before writing PID."),
          t("আমি মাল্টিথ্রেডে `SIGHUP` রিলোডে `SIG_DFL` ফিরিয়ে `sigwait()` ব্যবহার করব।", "I restore `SIGHUP` to `SIG_DFL` before blocking signals for `sigwait()`."),
        ],
      },
      practicePrompt: {
        title: t("অনুশীলনী: `getlogin()` ও ডেমন টেস্ট (APUE Ch 13 Exercise 13.4)", "Exercise: Test `getlogin()` & `setsid()` Inside a Daemon"),
        prompt: t(
          "`mini_daemon.c` থেকে একটি ছোট ভ্যারিয়েন্ট বানাও যে `daemonize()`-এর পর `/tmp/daemon_info.txt`-এ নিজের `PID`, `PPID`, `PGID`, `SID`, এবং `getlogin()`-এর রিটার্ন ভ্যালু (`NULL` হলে `\"(null)\"`) লিখে রাখে — তারপর `cat /tmp/daemon_info.txt` দিয়ে ফলাফল যাচাই করো।",
          "Modify the daemon to record `getpid()`, `getppid()`, `getpgrp()`, `getsid(0)`, and `getlogin()` into `/tmp/daemon_info.txt` after `daemonize()`, then inspect the output.",
        ),
        hint: t("মনে রেখো `daemonize()` করার সময় `open(\"/tmp/daemon_info.txt\", ...)` অবশ্যই `close(i)` লুপের **পরে** করতে হবে, নইলে fdটা বন্ধ হয়ে যাবে!", "Open the report file **after** `daemonize()` finishes closing inherited descriptors."),
        lang: "c",
        sampleSolution: `/* Call right after daemonize(cmd): */
int out = open("/tmp/daemon_info.txt", O_WRONLY | O_CREAT | O_TRUNC, 0644);
if (out >= 0) {
    const char *user = getlogin();
    dprintf(out, "pid=%ld ppid=%ld pgid=%ld sid=%ld getlogin=%s\\n",
            (long)getpid(), (long)getppid(), (long)getpgrp(),
            (long)getsid(0), user ? user : "(null)");
    close(out);
}`,
      },
      extraQuiz: [
        {
          id: "apue-d-l1-q5",
          question: t(
            "মাল্টিথ্রেডেড ডেমনে `openlog()`-এ **`LOG_PID`** অপশনটি দেওয়া হয় কেন এবং **`LOG_NOWAIT`** কখন কাজে লাগে?",
            "Why do daemons that fork workers pass **`LOG_PID`** to `openlog()`, and what does **`LOG_NOWAIT`** prevent?",
          ),
          options: [
            t("`LOG_PID` প্রতিটা লগ লাইনে PID লেখে; `LOG_NOWAIT` `SIGCHLD`-হ্যান্ডলিং অ্যাপের সাথে `syslog`-এর চাইল্ড ওয়েটিং দ্বন্দ্ব ঠেকায়", "`LOG_PID` stamps the process ID on each message; `LOG_NOWAIT` prevents conflicts with apps managing `SIGCHLD` by not waiting on helper children"),
            t("`LOG_PID` লগ ফাইল এনক্রিপ্ট করে; `LOG_NOWAIT` লগ বন্ধ করে", "`LOG_PID` encrypts logs; `LOG_NOWAIT` silences logs"),
            t("`LOG_PID` কেবল `root`-এর জন্য; `LOG_NOWAIT` UDP পোর্ট ৫১৪ বন্ধ করে", "`LOG_PID` requires root; `LOG_NOWAIT` disables UDP 514"),
            t("`LOG_PID` `stdout`-এ লেখে; `LOG_NOWAIT` ফাইল ডিলিট করে", "`LOG_PID` prints to stdout; `LOG_NOWAIT` deletes logs"),
          ],
          correctIndex: 0,
          explanation: t(
            "APUE Fig 13.3 (পৃ. ৪৭১): ফর্ক করা ওয়ার্কার প্রসেসগুলোর লগ চেনা যায় `LOG_PID` দিয়ে, আর `LOG_NOWAIT` `SIGCHLD` দ্বন্দ্ব এড়ায়।",
            "APUE Fig 13.3 (p. 471): `LOG_PID` identifies which forked child logged each entry, and `LOG_NOWAIT` avoids waiting conflicts with `SIGCHLD`.",
          ),
        },
        {
          id: "apue-d-l1-q6",
          question: t(
            "APUE `daemonize()` ফাংশনে দ্বিতীয়বার `fork()` করার মূল উদ্দেশ্য কী (System V নিয়মের প্রেক্ষাপটে)?",
            "In APUE's `daemonize()`, what is the exact purpose of the **second** `fork()` under System V rules?",
          ),
          options: [
            t("ডেমনের মেমোরি দ্বিগুণ করার জন্য", "To double the daemon's memory quota"),
            t("যাতে `umask(0)` কার্যকর হয়", "To make `umask(0)` take effect"),
            t("ডেমনটি যেন **session leader না থাকে**, ফলে পরে ভুল করে কোনো টার্মিনাল ডিভাইস `open()` করলেও controlling terminal দখল না হয়", "To ensure the daemon is **not** a session leader, preventing it from accidentally acquiring a controlling TTY if it opens a terminal device"),
            t("`PPID` যেন `0` (কার্নেল প্রসেস) হয়ে যায়", "To make `PPID` become `0` like a kernel thread"),
          ],
          correctIndex: 2,
          explanation: t(
            "APUE §13.3 Rule 3 (পৃ. ৪৬৬ ও ৪৬৯): কেবল session leader কোনো টার্মিনাল ডিভাইস খুলে controlling terminal নিতে পারে; দ্বিতীয় `fork()` সেই ঝুঁকি শূন্য করে দেয় (পাশাপাশি `O_NOCTTY`-ও ভালো অভ্যাস)।",
            "APUE §13.3 Rule 3 (pp. 466, 469): only a session leader can acquire a controlling terminal under SysV rules; the second `fork()` drops session-leader status.",
          ),
        },
      ],
      nextBridge: {
        text: t(
          "ডেমন তো ব্যাকগ্রাউন্ডে নিরাপদে চলতে শিখে গেল! কিন্তু একটি বাস্তব ডেমন বা ডাটাবেস যখন হাজারটা ক্লায়েন্ট ও কনকারেন্ট ফাইল লকের সাথে কাজ করে, তখন ব্লকিং `read()`/`write()` আর সরল `flock()` যথেষ্ট নয়। চলো **APUE Ch 14: Advanced I/O** — Nonblocking, `fcntl` Byte-Range Locking, `select`/`pselect`/`poll`, POSIX AIO, `readv`/`writev`, `readn`/`writen` ও `mmap()`!",
          "Your daemon now survives logout and prevents duplicate copies. Next, arm it with APUE Chapter 14's full **Advanced I/O** arsenal: nonblocking I/O, `fcntl` byte-range locking, `select`/`pselect`/`poll`, POSIX AIO, `readv`/`writev`, `readn`/`writen`, and `mmap()`!",
        ),
        nextSlug: "apue-advanced-io-mux-locking",
        nextTitle: t("Advanced I/O, Locking ও Multiplexing", "Advanced I/O, Locking & Mux"),
      },
    },
  },

  // =========================================================================
  // LESSON 451: apue-advanced-io-mux-locking
  // =========================================================================
  {
    slug: "apue-advanced-io-mux-locking",
    stageId: 1,
    order: 451,
    cCurriculumTier: 4,
    codeMode: "c-only",
    title: t(
      "Advanced I/O: Nonblocking, `fcntl` Record Locking, `select`/`pselect`/`poll`, AIO, `writev` ও `mmap`",
      "Advanced I/O: Nonblocking, `fcntl` Record Locking, `select`/`pselect`/`poll`, AIO, `writev` & `mmap`",
    ),
    shortTitle: t("Advanced I/O ও Locking", "Advanced I/O & Locking"),
    summary: t(
      "`c-sockets-epoll-server`-এর পরের গভীর অধ্যায় (APUE Ch 14): slow syscall ও `O_NONBLOCK` (`O_NDELAY`-এর বদলে `EAGAIN`); `fcntl` byte-range locking (compatibility, `F_GETLK`, deadlock `EDEADLK`, **`close` করলেই সব লক মুক্ত!**, advisory vs mandatory); `select`/`pselect`/`poll` (EOF vs `POLLHUP`, `SA_RESTART`); POSIX AIO (`aiocb`, `aio_return`); `readv`/`writev`, `readn`/`writen`; এবং `mmap` (`SIGBUS` vs `SIGSEGV`, `msync`)।",
      "Deepening beyond `c-sockets-epoll-server` across all of APUE Ch 14: slow syscalls & `O_NONBLOCK` (replacing `O_NDELAY`); `fcntl` byte-range locking (compatibility, `F_GETLK`, `EDEADLK`, close-releases-all-locks!, advisory vs mandatory); `select`/`pselect`/`poll` (`EOF` vs `POLLHUP`, atomic signal mask); POSIX AIO (`aiocb`/`aio_return`); `readv`/`writev` & `readn`/`writen`; and `mmap` (`SIGBUS` vs `SIGSEGV`, `msync`).",
    ),
    readMinutes: 30,
    difficulty: "Advanced",
    prerequisites: ["apue-daemons-syslog-single-instance", "c-sockets-epoll-server"],
    whyItMatters: t(
      "`c-sockets-epoll-server`-এ তুমি Linux-এর `epoll` শিখেছ; কিন্তু পোর্টেবল POSIX প্রোগ্রামিং, ডাটাবেস স্টোরেজ ইঞ্জিন (`libdb`/SQLite), টার্মিনাল/পাইপের শর্ট রিড, সিগন্যাল-রেস-মুক্ত ইভেন্ট লুপ (`pselect`), কিংবা `mmap`-এ আচমকা **`SIGBUS`** ক্র্যাশ ডিবাগ করতে হলে APUE Ch 14-এর প্রতিটা হাতিয়ার হাতে থাকা চাই!",
      "In `c-sockets-epoll-server` you met Linux `epoll`. Now complete the picture across all of POSIX: portable `select`/`pselect`/`poll`, `fcntl` byte-range locks that power classic databases like `libdb` and SQLite, scatter-gather `writev`, `readn`/`writen` for pipes/sockets, POSIX AIO, and debugging `mmap` `SIGBUS` crashes!",
    ),
    mentalModel: {
      heading: t(
        "I/O-এর ৫টি সমস্যা, ৫টি নিখুঁত POSIX অস্ত্র",
        "Five Classic I/O Problems, Five Precision POSIX Tools",
      ),
      paragraphs: [
        t(
          "**১. Nonblocking I/O (§14.2):** পাইপ, টার্মিনাল, বা নেটওয়ার্ক সকেটের মতো **slow syscall** অনির্দিষ্টকাল ব্লক হতে পারে। `O_NONBLOCK` চালু করলে ডেটা না থাকলে কলটি `-1` ও `errno = EAGAIN` দিয়ে সঙ্গে সঙ্গে ফিরে আসে (পুরোনো SysV `O_NDELAY` `0` ফেরত দিত — যা **EOF**-এর সাথে গুলিয়ে যেত!)। তবে শুধু লুপে বারবার `write()` করে পোলিং করলে CPU পুড়ে ছাই হয় — APUE Fig 14.1-এ ৫০০ KB টার্মিনালে পাঠাতে ৯,০০০-এর বেশি `write` কল লেগেছে!",
          "**1. Nonblocking I/O (§14.2):** Slow syscalls (pipes, TTYs, sockets, mandatory-locked files) can block forever. Setting `O_NONBLOCK` returns `-1` with `EAGAIN` immediately (fixing old SysV `O_NDELAY`, which ambiguously returned `0` just like EOF!). Yet tight polling loops burn CPU — APUE Fig 14.1 made 9,000+ `write()` calls to send 500 KB to a terminal!",
        ),
        t(
          "**২. `fcntl` Byte-Range Record Locking (§14.3):** UNIX ফাইলে 'রেকর্ড' বোঝে না, বোঝে বাইট রেঞ্জ! `struct flock` (`l_type`: `F_RDLCK`/`F_WRLCK`/`F_UNLCK`, `l_whence`, `l_start`, `l_len`; `0` মানে EOF পর্যন্ত) দিয়ে একই ফাইলের আলাদা অংশে বহু প্রসেস কাজ করতে পারে। ডেডলক হলে (Fig 14.7) কার্নেল এক প্রসেসকে `EDEADLK` দেয়। **সবচেয়ে ভয়ংকর নিয়ম (পৃ. ৪৯২–৪৯৪):** লক বাঁধা থাকে **`(process, inode)`** জোড়ায়! তাই একই প্রসেস যদি ওই ফাইলের **দ্বিতীয় আরেকটি fd `open()` বা `dup()` করে বন্ধ করে দেয়**, তবুও প্রথম fd-তে নেওয়া **সব লক উধাও!** আর `fork()` করলে চাইল্ড কখনো লক ইনহেরিট করে না! প্রোডাকশনে **advisory locking** ব্যবহৃত হয় — কারণ mandatory locking `ed`-এর মতো এডিটর (টেম্প ফাইল + `unlink` + `rename`!) দিয়ে সহজেই বাইপাস হয়ে যায়!",
          "**2. `fcntl` Byte-Range Locking (§14.3):** UNIX locks byte ranges (`struct flock`), not records. Multiple readers share `F_RDLCK`; only one writer holds `F_WRLCK` (`l_len=0` locks through EOF). Deadlocks trigger `EDEADLK` (Fig 14.7). **Critical rule (pp. 492–494):** locks bind to `(process, inode)` — **closing ANY fd referencing that file in your process releases ALL of its locks**, and `fork()` never inherits locks! Stick to **advisory** locking: APUE shows mandatory locking gets bypassed trivially by `ed`'s temp-file + `unlink` + `rename`!",
        ),
        t(
          "**৩. `select`, `pselect` ও `poll` (§14.4):** পোলিংয়ের বদলে কার্নেলকে বলো 'যেকোনো একটি fd প্রস্তুত হলে জাগাও'। **`select()`** `fd_set` বিটম্যাপ ব্যবহার করে (কল করার পর সেটগুলো বদলে দেয়; EOF হলে exception নয়, **readable** দেখায়!)। **`pselect()`** `const struct timespec` (ন্যানোসেকেন্ড) এবং **অ্যাটমিক `sigmask`** যোগ করে যাতে সিগন্যাল চেক আর স্লিপের মাঝের রেস বন্ধ হয়। **`poll()`** `struct pollfd[]` ব্যবহার করে `events` (ইনপুট) ও `revents` (আউটপুট) আলাদা রাখে — তাই প্রতি লুপে সেট রিবিল্ড করতে হয় না! মনে রেখো, **`POLLHUP`** মানে অপর প্রান্ত সংযোগ কেটেছে (তবুও পড়ার মতো ডেটা বাকি থাকতে পারে!), আর EOF-এ আসে `POLLIN`। (হাই-স্কেল Linux সার্ভারে এরপর `epoll` ও `kqueue` আসে — যা আগের লেসনে দেখেছ!)",
          "**3. `select`, `pselect` & `poll` (§14.4):** Replace busy polling with kernel readiness wait. `select()` mutates its `fd_set` bitmaps (and Linux mutates `timeval`), reporting EOF as **readable** (not exception!). `pselect()` adds nanosecond `const struct timespec` and an **atomic `sigmask`** to eliminate signal races. `poll()` cleanly splits `events` vs `revents` inside `struct pollfd[]` and distinguishes EOF (`POLLIN`) from hangup (`POLLHUP`). Note portability: `SA_RESTART` behaves differently on SVR4 vs BSD/Linux.",
        ),
        t(
          "**৪. POSIX AIO, `readv`/`writev` ও `readn`/`writen` (§14.5–14.7):** POSIX AIO (`<aio.h>`, `struct aiocb`) ফিক্সড `aio_offset` নেয়, `SIGEV_NONE`/`SIGNAL`/`THREAD` জানায়, এবং `aio_error()` `0` হলে ঠিক **একবার** `aio_return()` ডাকতে হয় — কিন্তু ৩টি এরর সোর্স ও জটিলতার কারণে অনেক সময় থ্রেডপুল বা আধুনিক Linux **`io_uring`** শ্রেয়! **`readv`/`writev`** এক সিস্টেম কলে একাধিক নন-কন্টিগুয়াস `iovec` বাফার পড়ে/লেখে (বড় বাফারে কপি বাঁচায়, ছোট বাফারে Fig 14.23 দেখায় স্ট্যাজিং কপি + ১ `write` সামান্য ফাস্ট হতে পারে!)। আর **`readn`/`writen`** পাইপ/সকেটের short read/write লুপ সামলায়।",
          "**4. POSIX AIO, `readv`/`writev` & `readn`/`writen` (§14.5–14.7):** POSIX AIO (`struct aiocb`, explicit `aio_offset`) offers async reads/writes/fsync (`aio_error` → call `aio_return` **exactly once**!), though three error sources make it complex compared to thread pools or modern **`io_uring`**. `readv`/`writev` gather/scatter `struct iovec[]` buffers in one syscall (Fig 14.23 shows small headers can actually favor a tiny staging copy + one `write`). `readn`/`writen` loop past partial pipe/socket transfers.",
        ),
        t(
          "**৫. Memory-Mapped I/O `mmap` (§14.8):** ডিস্ক ফাইলকে সরাসরি ভার্চুয়াল মেমোরিতে ম্যাপ করে `read`/`write` কপি এড়ানো যায়। তবে **৩টি কড়া নিয়ম**: (ক) `mmap` দিয়ে ফাইলের সাইজ বাড়ানো যায় না — আগে `ftruncate()` করে বাড়াতে হয়; (খ) রিড-অনলি ম্যাপিংয়ে লিখলে **`SIGSEGV`**, আর অন্য কেউ ফাইল ট্রাঙ্কেট করার পর মুছে-যাওয়া পেজ ছুঁলে **`SIGBUS`**! (গ) `munmap()` ডেটা ডিস্কে ফ্লাশ করে না (তার জন্য `msync(MS_SYNC)` লাগে) এবং `close(fd)` ম্যাপিং ভাঙে না!",
          "**5. Memory-Mapped I/O `mmap` (§14.8):** Map file pages directly into your address space. Remember three iron rules: (a) `mmap` cannot extend a file — grow it with `ftruncate()` first; (b) writing to `PROT_READ` raises **`SIGSEGV`**, while accessing pages past a concurrently truncated file raises **`SIGBUS`**; (c) `munmap()` does not flush dirty pages (use `msync(MS_SYNC)`), and `close(fd)` leaves the mapping alive!",
        ),
      ],
      analogy: t(
        "একটা ব্যাংক ভল্টের ম্যানেজার কল্পনা করো: `fcntl` byte-range lock হলো পুরো ভল্ট তালা না মেরে শুধু লকার নম্বর `10..20` তালা মারা! `poll()` হলো দশটা কাউন্টারে গিয়ে 'কার কাজ রেডি?' জিজ্ঞেস না করে কাউন্টারের লাইট জ্বলে ওঠার জন্য বসে থাকা! `writev()` হলো তিনটা আলাদা খাম একবারে এক ডাকপিয়নের হাতে তুলে দেওয়া! আর `mmap()` হলো গোপন বইটা ফটোকপি না করে সরাসরি পড়ার টেবিলে খুলে রাখা — তবে কেউ টেবিল থেকে পাতা ছিঁড়ে নিলে (`ftruncate`) হাতে খামখা **`SIGBUS`**!",
        "Think of a library vault: `fcntl` byte-range locks reserve just shelf slots `10..20` instead of the whole room; `poll()` waits for indicator lights across counters instead of pacing past every door; `writev()` hands three separate folders to one courier in a single trip; and `mmap()` reads the master ledger right on the desk — just don't touch a page someone tore out (`SIGBUS`)!",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি প্রসেস `fd1 = open(\"db.dat\", O_RDWR)` খুলে পুরো ফাইলের ওপর `fcntl(fd1, F_SETLK, F_WRLCK)` লক নিল। পরে একটি হেল্পার ফাংশন একই ফাইল **`fd2 = open(\"db.dat\", O_RDONLY)`** করে পড়ে সাথে সাথে **`close(fd2)`** করে দিল! এখন `fd1`-এর রাইট লকটি কি বেঁচে থাকবে?",
        "A process opens `fd1 = open(\"db.dat\", O_RDWR)` and acquires an `fcntl` `F_WRLCK`. Later a helper function calls `fd2 = open(\"db.dat\", O_RDONLY)`, reads 4 bytes, and calls **`close(fd2)`**. Is `fd1`'s write lock still held?",
      ),
      answer: t(
        "**না! লকটি সাথে সাথে উধাও হয়ে গেছে!** (APUE §14.3, পৃ. ৪৯২–৪৯৪, Fig 14.8)। UNIX কার্নেল `fcntl` লকগুলো `(PID, inode)` হিসেবে রাখে, `fd` হিসেবে নয়! তাই `close(fd2)` করা মাত্র কার্নেল ওই inode-এর লক লিস্ট থেকে এই প্রসেসের **সমস্ত** লক মুছে দেয়!",
        "**NO — the lock is gone immediately!** (APUE §14.3, pp. 492–494, Fig 14.8). Because the kernel indexes `fcntl` locks by `(PID, inode)` rather than per-fd, closing **any** descriptor pointing to that inode drops **every** lock held by that process!",
      ),
    },
    visualizerId: "rate-limiter",
    visualizerIntro: t(
      "নিচের বাফার ও থ্রুপুট ভিজুয়ালাইজারে ভাবো কীভাবে ব্যাকপ্রেশার ও I/O রেট কন্ট্রোল কাজ করে — আর আমাদের C17 প্রোগ্রামে `fcntl` লক, `poll()`, `writev()`, `readn`/`writen` ও `mmap` একসাথে চালিয়ে দেখো!",
      "Use the flow/backpressure visualizer to picture paced I/O throughput, then run the full C17 workbench below demonstrating `fcntl` lock release, `poll()`, `writev()`, `readn`/`writen`, and `mmap` + `msync`!",
    ),
    codeExample: {
      title: t(
        "APUE Ch 14 ওয়ার্কবেঞ্চ: `fcntl` Close-Release ডেমো, `poll()`, `writev()`, `readn`/`writen` ও `mmap`",
        "APUE Ch 14 Workbench: `fcntl` Close-Release Trap, `poll()`, `writev()`, `readn`/`writen` & `mmap`",
      ),
      description: t(
        "একটি স্বয়ংসম্পূর্ণ POSIX C17 প্রোগ্রাম যা `/tmp`-এ ৪টি পরীক্ষা চালায় এবং শেষে পরিষ্কার করে: (১) `fcntl` `close(fd2)` লক-ড্রপ ফাঁদ চাইল্ড প্রসেস দিয়ে প্রমাণ, (২) নন-ব্লকিং পাইপে `poll()` (`POLLIN` vs EOF), (৩) `writev()` দিয়ে header+body গ্যাদার রাইট + `readn`/`writen`, এবং (৪) `ftruncate` + `mmap` + `msync(MS_SYNC)`!",
        "Self-contained POSIX C17 program running 4 clean experiments in `/tmp`: (1) proving `close(fd2)` drops `fd1`'s `fcntl` lock across a forked child, (2) nonblocking pipe multiplexing with `poll()`, (3) gather-writing header + payload via `writev()` + `readn`/`writen`, and (4) `ftruncate` + `mmap` + `msync(MS_SYNC)`!",
      ),
      c: {
        code: `#define _POSIX_C_SOURCE 200809L
#include <errno.h>
#include <fcntl.h>
#include <poll.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/mman.h>
#include <sys/uio.h>
#include <sys/wait.h>
#include <unistd.h>

static ssize_t readn(int fd, void *ptr, size_t n) {
    size_t nleft = n;
    char *p = ptr;
    while (nleft > 0) {
        ssize_t r = read(fd, p, nleft);
        if (r < 0) {
            if (errno == EINTR) continue;
            return (nleft == n) ? -1 : (ssize_t)(n - nleft);
        }
        if (r == 0) break; // EOF
        nleft -= (size_t)r;
        p += r;
    }
    return (ssize_t)(n - nleft);
}

static ssize_t writen(int fd, const void *ptr, size_t n) {
    size_t nleft = n;
    const char *p = ptr;
    while (nleft > 0) {
        ssize_t w = write(fd, p, nleft);
        if (w < 0) {
            if (errno == EINTR) continue;
            return (nleft == n) ? -1 : (ssize_t)(n - nleft);
        }
        if (w == 0) break;
        nleft -= (size_t)w;
        p += w;
    }
    return (ssize_t)(n - nleft);
}

static int child_can_lock(const char *path) {
    pid_t pid = fork();
    if (pid == 0) {
        int fd = open(path, O_RDWR);
        struct flock fl = { .l_type = F_WRLCK, .l_whence = SEEK_SET, .l_start = 0, .l_len = 0 };
        int rc = fcntl(fd, F_SETLK, &fl);
        close(fd);
        _exit(rc == 0 ? 0 : 1); // 0 = acquired (NOT locked by parent!)
    }
    int st = 0;
    waitpid(pid, &st, 0);
    return WIFEXITED(st) && WEXITSTATUS(st) == 0;
}

int main(void) {
    char path[] = "/tmp/apue14_XXXXXX";
    int fd1 = mkstemp(path);
    if (fd1 < 0) { perror("mkstemp"); return 1; }
    (void)writen(fd1, "hello world!", 12);

    // 1. fcntl close-releases-ALL-locks trap
    struct flock fl = { .l_type = F_WRLCK, .l_whence = SEEK_SET, .l_start = 0, .l_len = 0 };
    if (fcntl(fd1, F_SETLK, &fl) < 0) { perror("fcntl lock"); return 1; }
    printf("[1] While held: child can lock? %s\\n", child_can_lock(path) ? "YES (BUG)" : "NO (locked!)");

    int fd2 = open(path, O_RDONLY);
    close(fd2); // SILENTLY drops fd1's write lock!
    printf("[1] After close(fd2): child can lock? %s\\n",
           child_can_lock(path) ? "YES (fd1 lock DROPPED!)" : "NO");

    // 2. writev() gather write into nonblocking pipe + poll()
    int pfd[2];
    if (pipe(pfd) < 0) { perror("pipe"); return 1; }
    int flags = fcntl(pfd[0], F_GETFL);
    fcntl(pfd[0], F_SETFL, flags | O_NONBLOCK);

    const char *hdr = "HDR:";
    const char *body = "APUE-Ch14";
    struct iovec iov[2] = {
        { (void *)hdr, strlen(hdr) },
        { (void *)body, strlen(body) }
    };
    ssize_t sent = writev(pfd[1], iov, 2);
    close(pfd[1]); // close write end so reader sees data then EOF

    struct pollfd pf = { .fd = pfd[0], .events = POLLIN };
    int ready = poll(&pf, 1, 1000);
    char rbuf[32] = {0};
    ssize_t got = (ready > 0) ? readn(pfd[0], rbuf, (size_t)sent) : 0;
    printf("[2] poll ready=%d revents=0x%x writev=%zd readn=%zd payload=\\\"%s\\\"\\n",
           ready, pf.revents, sent, got, rbuf);
    close(pfd[0]);

    // 3. mmap() + msync(MS_SYNC): extend file BEFORE mapping!
    const size_t map_len = 64;
    if (ftruncate(fd1, (off_t)map_len) < 0) { perror("ftruncate"); return 1; }
    char *mem = mmap(NULL, map_len, PROT_READ | PROT_WRITE, MAP_SHARED, fd1, 0);
    if (mem == MAP_FAILED) { perror("mmap"); return 1; }
    memcpy(mem, "MAPPED-OK", 9);
    if (msync(mem, map_len, MS_SYNC) < 0) perror("msync");
    munmap(mem, map_len);
    close(fd1); // safe: already unmapped!

    int vfd = open(path, O_RDONLY);
    char check[16] = {0};
    (void)readn(vfd, check, 9);
    close(vfd);
    printf("[3] mmap + msync verified from disk: \\\"%s\\\"\\n", check);

    unlink(path);
    return 0;
}`,
        note: t(
          "`[1]`-এর আউটপুটটা চোখে দেখে বিশ্বাস করো: `fd1` একবারও `close` বা `F_UNLCK` না করেই শুধু `fd2` বন্ধ করায় চাইল্ড প্রসেস সঙ্গে সঙ্গে লকটা নিয়ে ফেলল! আর `readn()` লুপ `EINTR` হ্যান্ডেল করে পুরো বাইট টেনে এনেছে।",
          "Look closely at `[1]`: `fd1` was never unlocked or closed, yet closing `fd2` let the child grab the exclusive write lock immediately! Notice `readn()` retries `EINTR` cleanly.",
        ),
        runCmd: "gcc -Wall -Wextra -std=c17 apue14_lab.c -o apue14_lab && ./apue14_lab",
      },
      rust: rustStub("APUE Ch 14 advanced I/O, locking, and mmap"),
      csharp: csharpStub("APUE Ch 14 advanced I/O, locking, and mmap"),
    },
    keyTakeaways: [
      {
        title: t("`fcntl` লক `(PID, inode)`-এ বাঁধা", "`fcntl` Locks Bind to `(PID, inode)`, Not `fd`"),
        detail: t(
          "যেকোনো একটি fd `close()` করলে সব লক ছোটে; `fork()` চাইল্ডে লক যায় না; `F_GETLK` নিজের লক কখনো রিপোর্ট করে না।",
          "Closing ANY fd to that file releases all of the process's locks; `fork()` never inherits locks; `F_GETLK` ignores your own locks.",
        ),
      },
      {
        title: t("`poll()` > `select()`, এবং `pselect()` সিগন্যাল রেস কাটে", "`poll()` Beats `select()`; `pselect()` Fixes Signal Races"),
        detail: t(
          "`select()` বিটম্যাপ ও Linux-এ `timeval` বদলে দেয়; `poll()` `events`/`revents` আলাদা রাখে; `pselect()` অ্যাটমিক `sigmask` দেয়।",
          "`select()` overwrites `fd_set` (and `timeval` on Linux); `poll()` preserves `events`; `pselect()` applies `sigmask` atomically.",
        ),
      },
      {
        title: t("`writev()` ও `readn`/`writen`", "Fewer Syscalls & Complete Transfers"),
        detail: t(
          "বড় স্ক্যাটার/গ্যাদার বাফারে `writev()` কপি ও syscall কমায়; পাইপ/সকেটে শর্ট ট্রান্সফার সামলাতে `readn`/`writen` লুপ অপরিহার্য।",
          "`writev()` saves syscalls and copies for large buffers; `readn`/`writen` handle short pipe/socket transfers safely.",
        ),
      },
      {
        title: t("`mmap()`: `ftruncate`, `SIGBUS` ও `msync`", "Three Iron Rules of `mmap()`"),
        detail: t(
          "ম্যাপ করে ফাইল বড় করা যায় না; ট্রাঙ্কেটেড পেজ ছুঁলে `SIGBUS`; রিড-অনলিতে লিখলে `SIGSEGV`; ফ্লাশ করতে `msync(MS_SYNC)`।",
          "Extend files before mapping; truncated accesses trigger `SIGBUS` while read-only writes trigger `SIGSEGV`; flush with `msync(MS_SYNC)`.",
        ),
      },
    ],
    tradeoffs: [
      {
        label: t("Multiplexing API", "Multiplexing API"),
        c: t("`select` / `pselect` — সর্বত্র পোর্টেবল, তবে `FD_SETSIZE` (~1024) ও `O(N)`", "`select`/`pselect` — universal, capped at `FD_SETSIZE` (`O(N)` scan)"),
        rust: t("`poll` — কোনো `FD_SETSIZE` লিমিট নেই, পরিষ্কার `events`/`revents`, তবুও `O(N)`", "`poll` — no `FD_SETSIZE` cap, clean API, still `O(N)` scan"),
        csharp: t("`epoll` (Linux) / `kqueue` (BSD) — `O(ready)` (আগের লেসন দেখো!)", "`epoll`/`kqueue` — `O(ready)` scaling for C10K+"),
      },
      {
        label: t("ডিস্ক I/O মডেল", "File I/O Model"),
        c: t("`read`/`write` + `readn`/`writen` — সরল, পোর্টেবল, `mmap` সিগন্যাল নেই", "`read`/`write` — simple, explicit error returns, no `SIGBUS`"),
        rust: t("`mmap` + `memcpy` — ইউজার কপি কম, তবে `SIGBUS`/page-fault খরচ (Fig 14.28)", "`mmap` — fewer copies, risk of `SIGBUS` & page-fault latency"),
        csharp: t("POSIX AIO (`aiocb`) বনাম আধুনিক Linux `io_uring`", "POSIX AIO (complex) vs modern Linux `io_uring`"),
      },
      {
        label: t("ফাইল লকিং মডেল", "File Locking"),
        c: t("Advisory `fcntl` — সহযোগী প্রসেসে দারুণ (`libdb`, SQLite)", "Advisory `fcntl` — byte-range precision for cooperating apps"),
        rust: t("Mandatory locking — `ed` (unlink+rename)-এ বাইপাস হয়, Linux-এ অবলুপ্ত!", "Mandatory locking — bypassed by rename, deprecated on modern Linux!"),
        csharp: t("Linux `OFD` locks (`F_OFD_SETLK`) — fd-ভিত্তিক (close ট্র্যাপমুক্ত!)", "Linux `OFD` locks (`F_OFD_SETLK`) — avoid the close trap!"),
      },
    ],
    quiz: [
      {
        id: "apue-d-l2-q1",
        question: t(
          "`select()` কল করার সময় কোনো সকেট **EOF (peer closed write end)** অবস্থায় পৌঁছালে `select()` সেটি কোন সেটে রেডি দেখায়?",
          "When a descriptor hits **EOF** (peer closed cleanly), how does `select()` report it?",
        ),
        options: [
          t("`exceptfds` সেটে এক্সেপশন হিসেবে", "In `exceptfds` as an exception condition"),
          t("`readfds` সেটে **readable** হিসেবে — এরপর `read()` ডাকলে `0` রিটার্ন করে!", "In `readfds` as **readable** — and the subsequent `read()` returns `0`!"),
          t("`writefds` সেটে", "In `writefds`"),
          t("`select()` `-1` ও `EPIPE` রিটার্ন করে", "`select()` returns `-1` with `EPIPE`"),
        ],
        correctIndex: 1,
        explanation: t(
          "APUE §14.4.1 (পৃ. ৫০৬): অনেক প্রোগ্রামার ভুল করে EOF-কে exception ভাবে! আসলে `select()` সেটিকে readable বলে, আর `read()` `0` দিয়ে EOF নিশ্চিত করে।",
          "APUE §14.4.1 (p. 506): EOF marks the descriptor readable so the next `read()` returns `0`.",
        ),
      },
      {
        id: "apue-d-l2-q2",
        question: t(
          "একটি প্রসেস `mmap(..., PROT_READ | PROT_WRITE, MAP_SHARED, fd, 0)` দিয়ে একটি ১০ KB ফাইল ম্যাপ করল। তারপর অন্য একটি প্রসেস ফাইলটিকে `ftruncate(fd, 0)` করে দিল। প্রথম প্রসেসটি এখন `mem[4096]` পড়লে কোন সিগন্যাল পাবে?",
          "Process A maps a 10 KB file with `mmap(MAP_SHARED)`. Process B calls `ftruncate(fd, 0)`. When Process A reads `mem[4096]`, which signal is delivered?",
        ),
        options: [
          t("`SIGPIPE`", "`SIGPIPE`"),
          t("`SIGHUP`", "`SIGHUP`"),
          t("`SIGSEGV`", "`SIGSEGV`"),
          t("`SIGBUS` (কারণ ম্যাপিং বৈধ কিন্তু পেছনের ফাইলের ওই অংশ আর নেই!)", "`SIGBUS` (mapping exists, but the backing file range is gone!)"),
        ],
        correctIndex: 3,
        explanation: t(
          "APUE §14.8 (পৃ. ৫২৭): `SIGSEGV` হয় অননুমোদিত অ্যাক্সেসে (যেমন `PROT_READ` পেজে লেখা); **`SIGBUS`** হয় এমন ম্যাপিং অ্যাক্সেসে যার পেছনে এখন ফাইল ডেটা নেই!",
          "APUE §14.8 (p. 527): `SIGSEGV` signals permission violation (e.g., writing read-only); `SIGBUS` signals accessing a mapped region no longer backed by the file.",
        ),
      },
      {
        id: "apue-d-l2-q3",
        question: t(
          "POSIX.1 পুরোনো System V-এর **`O_NDELAY`** বাদ দিয়ে **`O_NONBLOCK`** চালু করল কেন?",
          "Why did POSIX.1 introduce **`O_NONBLOCK`** to replace System V's older **`O_NDELAY`** flag?",
        ),
        options: [
          t("কারণ `O_NDELAY` ডেটা না থাকলে `0` রিটার্ন করত — যা UNIX-এর **EOF (`0`)** সংকেতের সাথে আলাদা করা যেত না; `O_NONBLOCK` `-1` ও `errno = EAGAIN` দেয়!", "Because `O_NDELAY` returned `0` when no data was available — ambiguous with **EOF** — whereas `O_NONBLOCK` returns `-1` with `errno = EAGAIN`"),
          t("কারণ `O_NDELAY` শুধু ১০০ বাইট পড়তে পারত", "Because `O_NDELAY` was capped at 100 bytes"),
          t("কারণ `O_NONBLOCK` স্বয়ংক্রিয়ভাবে ডেটা কম্প্রেস করে", "Because `O_NONBLOCK` compresses reads"),
          t("কারণ `O_NDELAY` শুধুমাত্র ডিস্ক ফাইলে কাজ করত", "Because `O_NDELAY` only worked on regular files"),
        ],
        correctIndex: 0,
        explanation: t(
          "APUE §14.2 (পৃ. ৪৮২): `read()`-এ `0` মানেই EOF হওয়া উচিত; তাই `O_NONBLOCK` ডেটা না থাকলে `-1` + `EAGAIN` (BSD-তে `EWOULDBLOCK`-এর সমান) দেয়।",
          "APUE §14.2 (p. 482): `O_NONBLOCK` disambiguates \"would block\" (`-1`, `EAGAIN`) from EOF (`0`).",
        ),
      },
      {
        id: "apue-d-l2-q4",
        question: t(
          "POSIX AIO (`<aio.h>`) ব্যবহার করে `aio_read(&cb)` জমা দেওয়ার পর যখন `aio_error(&cb)` রিটার্ন করে **`0`**, তখন **`aio_return(&cb)`** সম্পর্কে কোন নিয়মটি মেনে চলা বাধ্যতামূলক?",
          "After `aio_error(&cb)` returns **`0`** for a completed POSIX AIO request, what is the strict rule for calling **`aio_return(&cb)`**?",
        ),
        options: [
          t("কাজ শেষ হওয়ার আগেই বারবার কল করে প্রগ্রেস দেখতে হয়", "Poll it repeatedly while `EINPROGRESS`"),
          t("কখনোই কল করা যাবে না", "Never call it on success"),
          t("কাজ শেষ হওয়ার পরেই ঠিক **একবার** কল করতে হয় — কারণ একবার কল করার পর OS অভ্যন্তরীণ রিটার্ন রেকর্ডটি মুক্ত করে দিতে পারে!", "Call it **exactly once** after completion — calling it before completion is undefined, and calling it twice fails once the OS frees the record"),
          t("কমপক্ষে দুইবার কল করে চেকসাম মেলাতে হয়", "Call it twice to confirm the byte count"),
        ],
        correctIndex: 2,
        explanation: t(
          "APUE §14.5.3 (পৃ. ৫১৩): `aio_return()` ঠিক একবার ডাকতে হয়, এবং কেবল `aio_error()` `EINPROGRESS` না থাকলে!",
          "APUE §14.5.3 (p. 513): calling `aio_return()` before completion is undefined behavior, and calling it once allows the OS to release its status record.",
        ),
      },
    ],
    furtherReading: [
      {
        title: "Advanced Programming in the UNIX Environment (3rd Edition)",
        author: "W. Richard Stevens & Stephen A. Rago",
        section: t(
          "Ch 14: Advanced I/O — §14.1–14.9 (বই পৃ. ৪৮১–৫৩১; PDF পৃ. ৫১৫–৫৬৫; nonblocking পৃ. ৪৮১–৪৮৪, record locking Fig 14.3–14.12 পৃ. ৪৮৫–৪৯৯, `select`/`pselect`/`poll` পৃ. ৫০০–৫০৮, POSIX AIO পৃ. ৫০৯–৫২০, `readv`/`writev` Fig 14.23 পৃ. ৫২১–৫২৩, `readn`/`writen` পৃ. ৫২৩–৫২৪, `mmap` ও Fig 14.28 পৃ. ৫২৫–৫৩১)",
          "Ch 14: Advanced I/O — §14.1–14.9 (book pp. 481–531; PDF pp. 515–565; nonblocking pp. 481–484, record locking Figs 14.3–14.12 pp. 485–499, `select`/`pselect`/`poll` pp. 500–508, POSIX AIO pp. 509–520, `readv`/`writev` Fig 14.23 pp. 521–523, `readn`/`writen` pp. 523–524, `mmap` & Fig 14.28 pp. 525–531)",
        ),
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে: APUE Ch 14-এর ৫টি মূল ধারণা", "Before You Start: 5 Pillars of APUE Ch 14"),
        intro: t("এই পাঁচটি ধারণা জানলে পুরো Advanced I/O অধ্যায় হাতে চলে আসবে।", "Master these five tools to handle files, pipes, and sockets cleanly on any POSIX system."),
        terms: [
          { term: "Slow System Call", meaning: t("পাইপ/টার্মিনাল/সকেট `read`/`write`-এর মতো কল যা অনির্দিষ্টকাল ব্লক থাকতে পারে।", "Calls on pipes, terminals, or sockets that can block indefinitely.") },
          { term: "Advisory vs Mandatory Lock", meaning: t("Advisory শুধু সহযোগী প্রসেসে মানা হয়; Mandatory কার্নেল চেক করে (তবুও `unlink+rename` বাইপাস করে!)।", "Advisory relies on cooperation; mandatory is kernel-enforced yet bypassed by `unlink+rename`.") },
          { term: "`pselect()` Atomic Mask", meaning: t("সিগন্যাল আনব্লক করা ও অপেক্ষা করাকে এক অবিচ্ছেদ্য ধাপে করে রেস কন্ডিশন আটকায়।", "Atomically swaps `sigmask` while sleeping, eliminating signal-check races.") },
          { term: "Scatter / Gather (`iovec`)", meaning: t("একটি `readv`/`writev` কলে একাধিক আলাদা মেমোরি বাফারে পড়া বা লেখা।", "Reading into or writing from multiple noncontiguous buffers in one syscall.") },
          { term: "`SIGBUS` vs `SIGSEGV`", meaning: t("`SIGBUS` = ফাইলের ট্রাঙ্কেটেড অংশ অ্যাক্সেস; `SIGSEGV` = অননুমোদিত মেমোরি অ্যাক্সেস/রাইট।", "`SIGBUS` = unbacked mapped page; `SIGSEGV` = invalid address or protection violation.") },
        ],
      },
      naiveExample: {
        heading: t("নাইভ `select()` লুপ: `fd_set` রিবিল্ড না করা + সিগন্যাল রেস!", "Naive `select()` Loop: Reusing Mutated `fd_set` & Missing `pselect`"),
        intro: t("অনেকেই `FD_SET` লুপের বাইরে একবার লিখে ভাবে `select()` বারবার সবগুলো fd চেক করবে!", "A classic `select()` bug is initializing `readfds` once outside the `while` loop."),
        lang: "c",
        code: `fd_set rset;
FD_ZERO(&rset);
FD_SET(sock1, &rset);
FD_SET(sock2, &rset);
struct timeval tv = {5, 0};
while (1) {
    /* BUG 1: select() clears unready bits AND Linux modifies tv! */
    /* BUG 2: if SIGINT arrived right before select(), we sleep forever! */
    int n = select(maxfd + 1, &rset, NULL, NULL, &tv);
    if (n > 0 && FD_ISSET(sock1, &rset)) handle(sock1);
}`,
        output: `After sock1 fires once, sock2's bit is cleared FOREVER -> sock2 starves!
And on Linux, tv shrinks down to 0.000s -> 100% CPU busy spin!`,
        whyItFailed: [
          t("`select()` রিটার্ন করার সময় যেগুলো রেডি নয় সেই বিটগুলো `0` করে দেয় — তাই প্রতিবার `master` সেট কপি করতে হয়।", "`select()` overwrites `readfds` with only ready descriptors, silently dropping idle fds next iteration."),
          t("Linux-এ `tv` বাকি সময় দিয়ে আপডেট হয়, ফলে টাইমআউট একবার `0` হলে পরের লুপগুলো ১০০% CPU স্পিন করে!", "On Linux, `timeval` is mutated to remaining time, eventually turning into a zero-timeout spin loop."),
          t("`sig_flag` চেক করে `select()` কল করার মাঝখানে সিগন্যাল এলে `select()` অনন্তকাল ঘুমিয়ে থাকে — সমাধান `pselect()`!", "Checking a signal flag then calling `select()` has a lost-wakeup window solved by `pselect()`."),
        ],
      },
      walkthroughTitle: t("ধাপে ধাপে: `fcntl` থেকে `poll`, `writev` ও `mmap`", "Step by Step: Locking, Multiplexing, `writev` & `mmap`"),
      microSteps: [
        {
          stepTitle: t("ধাপ ১: `fcntl` Compatibility ও Deadlock (`EDEADLK`)", "Step 1: `fcntl` Compatibility & Deadlock Detection"),
          explain: t("একই প্রসেস নিজের লককে কখনো ব্লক করে না (নতুন লক পুরোনোটা প্রতিস্থাপন করে); কিন্তু দুই প্রসেস উল্টো ক্রমে লক নিলে কার্নেল `EDEADLK` দেয় (Fig 14.7)!", "Different processes obey the read/write compatibility matrix; cross-ordered locks trigger `EDEADLK`."),
          lang: "c",
          code: `/* Child locks byte 0 -> requests byte 1 (blocks)
   Parent locks byte 1 -> requests byte 0 -> kernel breaks cycle with EDEADLK! */
/* Always lock bytes in canonical ascending offset order to prevent deadlock! */`,
          output: `parent: writew_lock error: Resource deadlock avoided
child: got the lock, byte 1`,
          breakdown: [
            t("`F_GETLK` কখনো নিজের প্রসেসের লক দেখাবে না — এটি শুধু *অন্য* কোন প্রসেস তোমার রিকোয়েস্ট আটকাচ্ছে তা জানায়।", "`F_GETLK` never reports your own lock because a process can always replace its own locks."),
            t("বাইট ০ ও ১-এর মতো রিসোর্স সবসময় ছোট→বড় অর্ডারে লক করলে ডেডলক অসম্ভব!", "Canonical ascending lock order prevents deadlocks entirely."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: `poll()` বনাম `select()` — EOF বনাম `POLLHUP`", "Step 2: `poll()` Cleanly Separates `events` & `revents`"),
          explain: t("প্রতি লুপে বিটম্যাপ কপি করার ঝামেলা নেই; তবে `POLLHUP` এলেও পাইপে তখনও অবশিষ্ট ডেটা থাকতে পারে!", "APUE p. 508: `POLLHUP` forbids writes, yet buffered bytes may still be waiting to be read."),
          lang: "c",
          code: `struct pollfd fds[2] = {
    { .fd = stdin_fd, .events = POLLIN },
    { .fd = sock_fd,  .events = POLLIN },
};
int rc = poll(fds, 2, -1); // -1 = wait forever; 0 = nonblock check
/* Terminal Ctrl-D -> POLLIN (read returns 0), NOT POLLHUP!
   Broken pipe/hangup -> POLLHUP (still drain remaining POLLIN first!). */`,
          output: `POLLERR | POLLHUP | POLLNVAL appear in revents even if omitted from events!`,
          breakdown: [
            t("`POLLNVAL` মানে ভুল বা বন্ধ হওয়া fd দিয়ে `poll()` করেছ!", "`POLLNVAL` catches stale/closed descriptors passed into `fds[]`."),
            t("SVR4 বনাম Linux-এ `SA_RESTART` আচরণ ভিন্ন — তাই `select`/`poll`-এ পোর্টেবল কোডে `EINTR` হ্যান্ডেল করে রিট্রাই করো (APUE পৃ. ৫০৮)।", "Always handle `EINTR` cleanly around `select`/`poll` for portability across UNIXes."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: `writev()` এর আসল বেঞ্চমার্ক শিক্ষা (Fig 14.23)", "Step 3: When `writev()` Wins vs Staging Copy (Fig 14.23)"),
          explain: t("APUE-এর বাস্তব মেজারমেন্ট: ১০০-বাইট হেডার + ২০০-বাইট ডেটা × ১,০৪৮,৫৭৬ বার (৩০০ MB):", "Real APUE measurements (100B header + 200B body × 1M writes on Linux x86):"),
          lang: "c",
          code: `/* Linux Intel x86 (APUE Fig 14.23, p. 522):
   two writes:           user 0.06s, sys 2.04s, clock 2.13s  (slowest: 2x syscalls!)
   memcpy + one write:   user 0.03s, sys 1.13s, clock 1.16s  (beats writev for tiny data!)
   one writev:           user 0.04s, sys 1.21s, clock 1.26s  (wins for large buffers!) */`,
          output: `Golden rule: minimize syscalls first; for tiny buffers 1 copy beats iovec setup!`,
          breakdown: [
            t("২টি `write()` করলে সিস্টেম কল দ্বিগুণ হয় (২.০৪ সেকেন্ড কার্নেল সময়!)।", "Two `write()` calls double syscall crossings and nearly double kernel CPU time."),
            t("কিন্তু বড় পে-লোডে (যেমন ৬৪ KB HTTP বডি) `memcpy` ব্যয়বহুল হয়ে যায় — তখন **`writev()`** স্পষ্টভাবে জেতে!", "For large payloads, `writev()` avoids costly user-space copies while keeping a single syscall."),
          ],
        },
        {
          stepTitle: t("ধাপ ৪: `mmap()` + `ftruncate()` + `msync()` নিরাপদ প্যাটার্ন", "Step 4: Safe File Copy/Update With `mmap()`"),
          explain: t("১০০% নিরাপদ `mmap` কপি করতে `ftruncate` দিয়ে আগে সাইজ মিলিয়ে নাও, তারপর ম্যাপ করে `memcpy` ও `msync`!", "Never append by writing past EOF in `mmap`; resize with `ftruncate()` first."),
          lang: "c",
          code: `/* Copy src_fd -> dst_fd via mmap (APUE §14.8, pp. 528-530): */
ftruncate(dst_fd, st.st_size); // mandatory before mapping dst!
void *src = mmap(NULL, st.st_size, PROT_READ, MAP_SHARED, src_fd, 0);
void *dst = mmap(NULL, st.st_size, PROT_READ | PROT_WRITE, MAP_SHARED, dst_fd, 0);
memcpy(dst, src, st.st_size);
msync(dst, st.st_size, MS_SYNC); // wait for durable flush!
munmap(src, st.st_size); munmap(dst, st.st_size);`,
          output: `APUE Fig 14.28 note: Linux 3.2 read/write beat mmap for 300MB copy (5.67s vs 22.54s)!`,
          breakdown: [
            t("অবাক হওয়ার মতো সত্য: `mmap` সবসময় `read`/`write`-এর চেয়ে দ্রুত নয় (Fig 14.28) — প্রতি পেজে page fault ও ব্যাকগ্রাউন্ড writeback ওভারহেড থাকে! বেঞ্চমার্ক করে বেছে নাও!", "Don't assume `mmap` is always faster: per-page fault handling made `read/write` 4× faster on Linux 3.2 in APUE Fig 14.28!"),
            t("`MAP_SHARED` পেজের ১ বাইট বদলালেও ডিস্কে পুরো ৪ KB পেজটিই ডার্টি হিসেবে লেখা হয়।", "Dirtying 1 byte in a `MAP_SHARED` page writes back the full page."),
          ],
        },
      ],
      symbolWarning: {
        title: t("APUE Ch 14-এ ৪টি সূক্ষ্ম বিপদ", "4 Subtle Gotchas in APUE Ch 14"),
        items: [
          { symbol: "SEEK_END lock", context: t("`un_lock(fd, 0, SEEK_END)`", "EOF locking"), meaning: t("১ বাইট লেখার পর `SEEK_END` বদলে যায় — ফলে আগের বাইটের লকটা থেকে যায়! (`l_len=-1` লাগে, Fig 14.10)", "Appending shifts `SEEK_END`; unlocking from new EOF leaves earlier written bytes locked!") },
          { symbol: "munmap ≠ msync", context: t("ম্যাপিং খোলা", "Flushing dirty pages"), meaning: t("`munmap()` বা `close(fd)` কখনো ডার্টি পেজ ডিস্কে ফ্লাশ করার গ্যারান্টি দেয় না — `msync(MS_SYNC)` ডাকো।", "`munmap()` does not flush changes to disk; call `msync(MS_SYNC)` for durability.") },
          { symbol: "regular file select", context: t("সাধারণ ডিস্ক ফাইল", "Always ready"), meaning: t("`select()`/`poll()` সাধারণ ডিস্ক ফাইলের জন্য **সবসময় ready** রিটার্ন করে — ডিস্ক I/O নন-ব্লকিং করে না!", "Regular files always report ready in `select`/`poll` — they do not make disk I/O asynchronous.") },
          { symbol: "aio_offset", context: t("POSIX AIO", "Ignored on `O_APPEND`"), meaning: t("`aio_read/write` ফাইল অফসেট নড়ায় না; তবে ফাইল `O_APPEND` হলে `aio_offset` সম্পূর্ণ উপেক্ষিত হয়!", "POSIX AIO never updates the OFT offset, and `O_APPEND` silently ignores `aio_offset`.") },
        ],
      },
      expressionInspector: [
        { expr: "select(maxfd + 1, ...)", type: "int", value: "ready count", explanation: t("fd নম্বর `0` থেকে শুরু বলে `+1` বাধ্যতামূলক — ভুললে শেষ fd কখনো দেখা হবে না!", "Count of fds from `0..maxfd`; forgetting `+1` drops the highest fd.") },
        { expr: "struct aiocb.aio_error", type: "int", value: "EINPROGRESS / 0", explanation: t("`0` এলে তবেই `aio_return()` ঠিক একবার কল করো।", "Poll or wait via `aio_suspend`/`sigevent` until not `EINPROGRESS`.") },
        { expr: "writev(fd, iov, IOV_MAX)", type: "ssize_t", value: "total bytes", explanation: t("`iovcnt` অবশ্যই `IOV_MAX`-এর ভেতরে থাকতে হবে।", "Respect `IOV_MAX` (via `sysconf(_SC_IOV_MAX)`).") },
        { expr: "readn() partial error", type: "ssize_t", value: "bytes so far", explanation: t("কিছু বাইট পড়ার পর এরর/EOF এলে `-1` না দিয়ে যতটুকু পেয়েছে তা ফেরত দেয়!", "Returns transferred count if some bytes succeeded before error/EOF.") },
      ],
      traps: [
        {
          title: t("লক নেওয়া ফাইলের দ্বিতীয় fd `close()` করে প্রথম fd-র লক হারিয়ে ফেলা", "Closing a Second fd Silently Releases `fcntl` Locks"),
          severity: "crash",
          lang: "c",
          incorrectCode: `int lock_fd = open("ledger.db", O_RDWR);
fcntl(lock_fd, F_SETLK, &wrlck);
/* Helper library opens ledger.db independently to read header */
int tmp = open("ledger.db", O_RDONLY);
read(tmp, hdr, 64);
close(tmp); // WIPES OUT lock_fd's exclusive write lock!`,
          errorOutput: `Two database writers enter critical section simultaneously -> silent corruption!`,
          correctCode: `/* Either reuse the open lock_fd, serialize via an internal inode table,
   or on Linux use Open File Description locks: F_OFD_SETLK (per-OFT, not per-PID!). */`,
          explanation: t(
            "APUE §14.3 (পৃ. ৪৯২–৪৯৪): এই একটাই POSIX ডিজাইন-ফাঁদ SQLite ও বহু লাইব্রেরিকে 'pending close list' বানাতে বাধ্য করেছে! Linux 3.15+ এ `F_OFD_SETLK` এই সমস্যা পুরোপুরি দূর করে।",
            "APUE §14.3 (pp. 492–494): classic POSIX `fcntl` locks bind to `(PID, inode)`. Use Linux `F_OFD_SETLK` (per open file description) when available.",
          ),
        },
        {
          title: t("`select()`-এর প্রথম আর্গুমেন্টে `maxfd` দেওয়া (`maxfd + 1` নয়!)", "Off-by-One: Passing `maxfd` Instead of `maxfd + 1` to `select()`"),
          severity: "crash",
          lang: "c",
          incorrectCode: `FD_SET(sock, &rset); // sock == 5
select(sock, &rset, NULL, NULL, NULL); // checks ONLY fds 0,1,2,3,4!`,
          errorOutput: `Client socket fd=5 hangs forever even when packets arrive!`,
          correctCode: `FD_SET(sock, &rset);
select(sock + 1, &rset, NULL, NULL, NULL); // checks fds 0..5!`,
          explanation: t(
            "APUE Fig 14.16 (পৃ. ৫০৫): প্রথম প্যারামিটারটি সর্বোচ্চ fd নম্বর নয় — ০ থেকে শুরু করে মোট *কয়টি* fd চেক হবে তার সংখ্যা!",
            "APUE Fig 14.16 (p. 505): `nfds` is a count starting at fd `0`, so you must pass `maxfd + 1`.",
          ),
        },
        {
          title: t("নিরাপত্তার জন্য Mandatory Record Locking-এর ওপর ভরসা করা", "Relying on Mandatory Record Locking for Safety"),
          severity: "security",
          lang: "c",
          incorrectCode: `/* chmod g+s,g-x sensitive.db  (mandatory locking mode) */
/* Assume no rogue editor can overwrite the read-locked file! */`,
          errorOutput: `Editor writes sensitive.db.tmp, unlinks sensitive.db, renames tmp -> bypasses lock!`,
          correctCode: `/* Use advisory fcntl locks across cooperating processes (or Linux OFD locks)
   and enforce access control via UNIX permissions / separate service UIDs. */`,
          explanation: t(
            "APUE §14.3 (পৃ. ৪৯৬–৪৯৭): `ed` এডিটর টেক্সটবুক উদাহরণ — mandatory lock `unlink()` বা `rename()` আটকায় না (আর আধুনিক Linux 5.15+ কার্নেল mandatory locking পুরোপুরি সরিয়ে দিয়েছে!)।",
            "APUE §14.3 (pp. 496–497): `ed` bypasses mandatory locks via temp+unlink+rename. Modern Linux even removed mandatory locking altogether!",
          ),
        },
        {
          title: t("`mmap()`-এর মাধ্যমে খালি ফাইলের সাইজ বাড়ানোর চেষ্টা করা (`SIGBUS`)", "Writing to an `mmap()` Beyond EOF Without `ftruncate()`"),
          severity: "crash",
          lang: "c",
          incorrectCode: `int fd = open("new.bin", O_RDWR | O_CREAT | O_TRUNC, 0644); // size = 0!
char *p = mmap(NULL, 4096, PROT_READ | PROT_WRITE, MAP_SHARED, fd, 0);
p[0] = 'A'; // File is still 0 bytes!`,
          errorOutput: `Program terminated by signal SIGBUS (Bus error)!`,
          correctCode: `int fd = open("new.bin", O_RDWR | O_CREAT | O_TRUNC, 0644);
if (ftruncate(fd, 4096) < 0) { perror("ftruncate"); return 1; }
char *p = mmap(NULL, 4096, PROT_READ | PROT_WRITE, MAP_SHARED, fd, 0);
p[0] = 'A'; // backed by real 4KB page!`,
          explanation: t(
            "APUE §14.8 (পৃ. ৫২৭): শূন্য বাইট ফাইল ম্যাপ করে তাতে লেখা যায় না — আগে `ftruncate()` (বা `lseek` + `write` ১ বাইট) দিয়ে ফাইল বাড়াতে হয়।",
            "APUE §14.8 (p. 527): `mmap()` never grows a file; extend it with `ftruncate()` before touching mapped bytes.",
          ),
        },
      ],
      advancedDive: {
        heading: t("আধুনিক Linux স্কেল: `F_OFD_SETLK`, `io_uring` ও `pselect` → `epoll_pwait`", "Modern Linux Evolution: `OFD` Locks, `io_uring` & `epoll_pwait`"),
        intro: t("APUE Ch 14 পড়ার পর আধুনিক Linux প্রোডাকশন কোডে যে ৩টি আপগ্রেড তোমার চোখে পড়বে:", "See how today's Linux kernel evolved directly from APUE Ch 14's primitives:"),
        blocks: [
          {
            title: t("POSIX AIO → Linux `io_uring`", "Why `io_uring` Replaced POSIX AIO on Linux"),
            body: t(
              "glibc-এর POSIX AIO (`aio_read`/`aio_write`) বাস্তবে ইউজার-স্পেস থ্রেড পুলে ব্লকিং `pread`/`pwrite` চালায় — আর এর ৩টি এরর সোর্স খুবই জটিল! আধুনিক Linux-এ **`io_uring`** (submission ring + completion ring) সত্যিকারের জিরো-কপি/কম-syscall অ্যাসিঙ্ক্রোনাস ডিস্ক ও নেটওয়ার্ক I/O দেয়।",
              "glibc's POSIX AIO emulates async disk I/O with hidden worker threads and three separate error paths. Modern Linux **`io_uring`** solves both disk and network async I/O cleanly via shared ring buffers.",
            ),
          },
          {
            title: t("`fcntl(F_OFD_SETLK)` ও `epoll_pwait`", "Fixing Close-Drop & Combining `pselect` + `epoll`"),
            body: t(
              "Linux 3.15+ **`F_OFD_SETLK`** লকগুলোকে PID নয়, Open File Description-এ বাঁধে — ফলে আলাদা `open()` করা `fd2` বন্ধ করলে `fd1`-এর লক আর ভাঙে না! আর `epoll_pwait()` ঠিক `pselect()`-এর মতো অ্যাটমিক সিগন্যাল মাস্ক দেয় `O(ready)` স্কেলে।",
              "`F_OFD_SETLK` fixes the classic close-releases-all-locks hazard by attaching locks to open file descriptions, while `epoll_pwait()` brings `pselect()`'s atomic signal mask to `O(ready)` scaling.",
            ),
          },
        ],
        checklist: [
          t("আমি জানি কেন `O_NONBLOCK` `EAGAIN` দেয় কিন্তু `O_NDELAY` ছিল বিপজ্জনক।", "I can contrast `O_NONBLOCK` (`-1`, `EAGAIN`) against legacy `O_NDELAY` (`0`)."),
          t("আমি `fcntl` লকের ৩টি নিয়ম জানি (`close` ট্র্যাপ, `fork` অ-ইনহেরিট, `exec` ইনহেরিট)।", "I know all 3 `fcntl` lock inheritance/release rules."),
          t("আমি `select`/`pselect`/`poll` ও `epoll`-এর সঠিক ব্যবহার ও EOF/`POLLHUP` পার্থক্য বলতে পারি।", "I can choose between `select`/`pselect`/`poll`/`epoll` and explain EOF vs `POLLHUP`."),
          t("আমি `mmap()`-এ `ftruncate`, `SIGBUS`, `SIGSEGV` ও `msync(MS_SYNC)` ভুলব না।", "I always grow files before `mmap()`, guard `SIGBUS`, and flush with `msync()`."),
        ],
      },
      practicePrompt: {
        title: t("অনুশীলনী: `poll()` দিয়ে ২-দিক Pipes/Terminal রিলে (APUE §14.4)", "Exercise: Bidirectional Non-Blocking Relay With `poll()`"),
        prompt: t(
          "`pipe()` ও `fork()` দিয়ে প্যারেন্ট ও চাইল্ডের মধ্যে একটি রিলে বানাও যেখানে `poll()` একসাথে দুটি fd (`STDIN_FILENO` ও পাইপ রিড এন্ড) দেখে — একটি EOF (`read()==0`) বা `POLLHUP` পেলে ক্লিনভাবে অন্যটির বাকি ডেটা পড়ে শেষ করে!",
          "Build a clean bidirectional relay using `poll()` over two descriptors (`STDIN_FILENO` and a pipe read end), properly draining remaining `POLLIN` bytes before exiting when `POLLHUP` arrives.",
        ),
        hint: t("`revents & POLLIN` চেকটা `revents & POLLHUP` চেকের **আগে** করো যাতে শেষের বাফার করা ডেটা না হারায়!", "Always drain `POLLIN` before acting on `POLLHUP` so trailing buffered bytes are not lost."),
        lang: "c",
        sampleSolution: `#define _POSIX_C_SOURCE 200809L
#include <poll.h>
#include <stdio.h>
#include <unistd.h>

static void relay_two(int fd_a, int fd_b) {
    struct pollfd fds[2] = {
        { .fd = fd_a, .events = POLLIN },
        { .fd = fd_b, .events = POLLIN },
    };
    int open_cnt = 2;
    char buf[4096];
    while (open_cnt > 0) {
        if (poll(fds, 2, -1) < 0) continue;
        for (int i = 0; i < 2; i++) {
            if (fds[i].fd < 0) continue;
            if (fds[i].revents & POLLIN) {
                ssize_t n = read(fds[i].fd, buf, sizeof buf);
                if (n > 0) (void)write(STDOUT_FILENO, buf, (size_t)n);
                else { fds[i].fd = -1; open_cnt--; } // EOF or error
            } else if (fds[i].revents & (POLLHUP | POLLERR | POLLNVAL)) {
                fds[i].fd = -1;
                open_cnt--;
            }
        }
    }
}`,
      },
      extraQuiz: [
        {
          id: "apue-d-l2-q5",
          question: t(
            "APUE Fig 14.23 (Linux x86, ১০০-বাইট হেডার + ২০০-বাইট বডি × ১ মিলিয়ন বার)-এ কোন ফলাফলটি সবচেয়ে অবাক করার মতো ছিল?",
            "What surprising performance result did APUE Fig 14.23 observe when writing 100-byte headers + 200-byte bodies 1 million times?",
          ),
          options: [
            t("দুটি আলাদা `write()` কল সবচেয়ে দ্রুত ছিল", "Two separate `write()` calls were fastest"),
            t("ছোট ডেটার জন্য ইউজার-স্পেসে `memcpy` করে **১টি `write()`** কল করা ১টি `writev()` কলের চেয়ে সামান্য কম CPU সময় নিয়েছে (তবে ২টি `write()` অনেক ধীর ছিল!)", "For tiny buffers, staging via `memcpy` + one `write()` used slightly less CPU time than one `writev()` (while two `write()`s were much slower!)"),
            t("`writev()` কখনো কাজই করেনি", "`writev()` failed on Linux"),
            t("১টি `writev()` শূন্য সিস্টেম কল করেছিল", "`writev()` made zero syscalls"),
          ],
          correctIndex: 1,
          explanation: t(
            "APUE §14.6 (পৃ. ৫২২–৫২৩): `writev()`-এর ফিক্সড সেটআপ খরচ ছোট ৩০০-বাইট বাফারে কপির খরচের চেয়ে বেশি — তবে ডেটা বড় হলে `writev()` স্পষ্টভাবে জেতে!",
            "APUE §14.6 (pp. 522–523): minimize syscall count first; `writev()` pulls ahead as copied payload sizes grow.",
          ),
        },
        {
          id: "apue-d-l2-q6",
          question: t(
            "`select()`-এর বদলে **`pselect()`** ব্যবহার করার সবচেয়ে গুরুত্বপূর্ণ নিরাপত্তা সুবিধা কোনটি (অ্যাসিঙ্ক্রোনাস সিগন্যালের ক্ষেত্রে)?",
            "What critical race condition does **`pselect()`** eliminate compared to calling `sigprocmask()` followed by `select()`?",
          ),
          options: [
            t("এটি ডিস্ক ফাইলকে নন-ব্লকিং বানিয়ে দেয়", "It makes regular disk files nonblocking"),
            t("এটি `FD_SETSIZE` সীমা ১ মিলিয়নে তোলে", "It raises `FD_SETSIZE` to 1 million"),
            t("এটি সিগন্যাল লক-আনলক করে ফাইল লকিং বাড়ায়", "It integrates `fcntl` file locks"),
            t("এটি `sigmask` পরিবর্তন ও স্লিপে যাওয়াকে **একটি অ্যাটমিক ধাপে** করে, ফলে চেক ও স্লিপের মাঝখানে আসা সিগন্যাল হারিয়ে যায় না!", "It **atomically** installs `sigmask` while sleeping and restores it on return, closing the lost-signal window"),
          ],
          correctIndex: 3,
          explanation: t(
            "APUE §14.4.1 (পৃ. ৫০৬): `pselect()`-এর `sigmask` আর্গুমেন্ট অ্যাটমিক্যালি সিগন্যাল আনব্লক করে অপেক্ষা শুরু করে এবং ফেরার সময় পুরোনো মাস্ক ফিরিয়ে আনে।",
            "APUE §14.4.1 (p. 506): atomic signal-mask swapping ensures a signal arriving between checking a flag and sleeping cannot be missed.",
          ),
        },
      ],
      nextBridge: {
        text: t(
          "এখন আমরা একটি প্রসেসের নিজস্ব I/O ও ফাইল লকিংয়ে দক্ষ! এবার প্রসেসগুলোকে একে অপরের সাথে কথা বলাবো — পাইপ, FIFO, XSI বনাম POSIX IPC, UNIX Domain Sockets এবং **`SCM_RIGHTS` দিয়ে প্রসেসের মাঝে খোলা File Descriptor পাঠানো**!",
          "Next, connect cooperating processes together: pipes, FIFOs, XSI vs POSIX IPC, UNIX Domain Sockets, and passing live file descriptors across processes with **`SCM_RIGHTS`**!",
        ),
        nextSlug: "apue-ipc-xsi-posix-uds-fdpass",
        nextTitle: t("IPC, UDS ও FD Passing", "IPC, UDS & FD Passing"),
      },
    },
  },
];
