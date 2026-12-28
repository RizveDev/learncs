import type { BiText, LessonData } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

const cOnlyNote = t(
  "এই লেসনটি C/POSIX/APUE-কেন্দ্রিক (`c-only` মোডে এই ট্যাব লুকানো থাকে)।",
  "This lesson is C/POSIX/APUE-focused (this tab is hidden under `c-only` mode).",
);

const rustStub = (topic: string) => ({
  code: `// ${topic}: see the C tab for the runnable APUE/POSIX C17 example.\nfn main() {\n    println!("Switch to the C tab.");\n}`,
  note: cOnlyNote,
  runCmd: "rustc note.rs && ./note",
});

const csharpStub = (topic: string) => ({
  code: `// ${topic}: see the C tab for the runnable APUE/POSIX C17 example.\nConsole.WriteLine("Switch to the C tab.");`,
  note: cOnlyNote,
  runCmd: "dotnet run",
});

export const APUE_IPC_TERMINALS_LESSONS: LessonData[] = [
  // =========================================================================
  // LESSON 452: IPC, XSI vs POSIX, UNIX Domain Sockets & FD Passing (APUE Ch. 15 & 17)
  // =========================================================================
  {
    slug: "apue-ipc-xsi-posix-uds-fdpass",
    stageId: 1,
    order: 452,
    cCurriculumTier: 4,
    codeMode: "c-only",
    title: t(
      "APUE IPC গভীর পাঠ: `popen`/FIFO, XSI বনাম POSIX, `AF_UNIX` ও `SCM_RIGHTS` FD Passing",
      "APUE Advanced IPC: `popen`/FIFOs, XSI vs POSIX, `AF_UNIX` & `SCM_RIGHTS` FD Passing",
    ),
    shortTitle: t("UDS & FD Passing", "UDS & FD Passing"),
    summary: t(
      "একই মেশিনে দুটি প্রসেস কীভাবে দ্রুত ও নিরাপদে কথা বলে? `popen`/`pclose`-এর শেল ফাঁদ ও FIFO, পুরোনো XSI IPC (`ftok`/leak/no-`poll` সীমাবদ্ধতা) বনাম POSIX সেমাফোর, এবং UNIX Domain Socket (`AF_UNIX`) + `sendmsg`/`recvmsg` `SCM_RIGHTS` দিয়ে চলমান প্রসেসের মাঝে খোলা ফাইল ডেসক্রিপ্টর ও ক্রেডেনশিয়াল পাঠানোর কৌশল (APUE Ch. 15 & 17)।",
      "How do local processes talk fast and securely? Walk through `popen`/`pclose` shell pitfalls and FIFOs, XSI IPC (`ftok`, leaked kernel objects, no `poll`) vs POSIX semaphores, UNIX Domain Sockets (`AF_UNIX`), and passing open file descriptors and peer credentials via `sendmsg`/`recvmsg` + `SCM_RIGHTS` (APUE Ch. 15 & 17).",
    ),
    readMinutes: 25,
    difficulty: "Advanced",
    prerequisites: ["apue-advanced-io-mux-locking", "c-ipc-pipes-mmap"],
    whyItMatters: t(
      "Docker daemon (`/var/run/docker.sock`), systemd socket activation, Nginx জিরো-ডাউনটাইম রিলোড, এবং প্রিভিলেজ-সেপারেটেড ওপেন-সার্ভার (`OpenSSH`) — সবকটিই দাঁড়িয়ে আছে **`AF_UNIX` সকেট ও `SCM_RIGHTS` FD passing**-এর ওপর! এই একটা কৌশল শিখলে একটি প্রসেস root ছাড়াই নিরাপদে ফাইল/সকেট হ্যান্ডেল গ্রহণ করতে পারে।",
      "Docker's `/var/run/docker.sock`, systemd socket activation, zero-downtime Nginx reloads, and privilege-separated servers like OpenSSH all run on **`AF_UNIX` sockets and `SCM_RIGHTS` FD passing**. It is the bedrock pattern for handing capabilities between isolated local processes.",
    ),
    mentalModel: {
      heading: t(
        "টোকেন নম্বর (`fd = 5`) নয়, কার্নেলের ভেতরের 'আসল চাবির কপি' পাঠানো!",
        "You Don't Send the Integer `5` — the Kernel Installs a New Ticket to the Same Door",
      ),
      paragraphs: [
        t(
          "দুটি প্রসেসের `fd` টেবিল সম্পূর্ণ আলাদা! তাই Process A যদি সাধারণ পাইপে `write(p, &fd, sizeof(int))` করে সংখ্যা `5` পাঠিয়ে দেয়, Process B-এর কাছে `5` হয়তো কিছুই নয়—বা সম্পূর্ণ অন্য ফাইল! কিন্তু `AF_UNIX` সকেটে **`SCM_RIGHTS` ancillary data** (`sendmsg`/`recvmsg`) পাঠালে কার্নেল নিজে Process B-এর fd টেবিলে একটি নতুন খালি ইনডেক্স (ধরো `fd = 3`) বসিয়ে **একই open file description**-এ নির্দেশ করিয়ে দেয় (APUE Ch. 17.4, pp. 642–652)!",
          "Because every process has its own private fd table, writing integer `5` down a pipe means nothing to Process B. Sending it via **`SCM_RIGHTS` ancillary data** over an `AF_UNIX` socket instructs the kernel to allocate a fresh slot in Process B's fd table pointing at the **exact same open file description** (APUE Ch. 17.4, pp. 642–652)!",
        ),
        t(
          "একই মেশিনে TCP `127.0.0.1`-এর বদলে **`AF_UNIX`** ব্যবহার করলে কোনো IP/TCP হেডার, চেকসাম, সিকোয়েন্স নম্বর বা ACK তৈরি হয় না—কার্নেল সরাসরি মেমোরি কপি করে, এমনকি `AF_UNIX` `SOCK_DGRAM`ও লোকালি নির্ভরযোগ্য ও ইন-অর্ডার (Ch. 17.2, p. 629)! আর `socketpair(AF_UNIX, SOCK_STREAM, 0, fd)` এক কলেই একটি full-duplex `fd-pipe` দেয়।",
          "**`AF_UNIX`** sockets bypass network headers, checksums, sequence numbers, and ACKs entirely—copying straight through kernel buffers, with even `SOCK_DGRAM` guaranteed reliable and in-order locally (Ch. 17.2, p. 629). `socketpair(AF_UNIX, SOCK_STREAM, 0, fd)` gives you a full-duplex pipe in one syscall.",
        ),
        t(
          "পুরোনো **XSI IPC** (`msgget`, `semget`, `shmget`, Ch. 15.6) কেন আধুনিক কোডে এড়িয়ে চলা হয়? APUE স্পষ্ট ৩টি কারণ দেয়: (১) রেফারেন্স কাউন্ট নেই — প্রসেস মরে গেলেও কিউ কার্নেলে ঝুলে থাকে (`ipcrm`/রিবুট ছাড়া মোছে না!), (২) ফাইলসিস্টেম নাম নেই (`ls`/`rm`/`chmod` চলে না; `ipcs`/`ipcrm` লাগে), (৩) **fd নয়** — তাই `select`/`poll`/`epoll` কাজ করে না!",
          "APUE Ch. 15.6.4 (pp. 559–560) lays out three classic flaws of legacy **XSI IPC** (`msgget`/`semget`/`shmget`): no reference count (objects leak until `ipcrm` or reboot), no filesystem namespace (`ls`/`rm`/`chmod` don't work), and **not file descriptors** (so `select`/`poll`/`epoll` cannot wait on them!).",
        ),
      ],
      analogy: {
        bn: "কাগজে 'রুম ৫০২' লিখে পাঠানো মানে সাধারণ পাইপ (অন্য হোটেলে ওই নম্বর কাজ করে না); আর `SCM_RIGHTS` মানে হোটেলের ম্যানেজারকে (OS কার্নেল) দিয়ে নতুন অতিথির নামে একই রুমের একটা কার্যকর কী-কার্ড ইস্যু করানো!",
        en: "Sending raw integer `5` over a pipe is texting someone a room number from another building; `SCM_RIGHTS` asks the hotel manager (the kernel) to hand the receiver a working keycard to that exact open room.",
      },
    },
    predictPuzzle: {
      prompt: t(
        "Process A একটি গোপন ফাইল খুলে (`fd = 4`) `AF_UNIX` + `SCM_RIGHTS` দিয়ে Process B-তে পাঠালো এবং সঙ্গে সঙ্গেই নিজের দিকে `close(4)` করে দিল! Process B-তে প্রাপ্ত `newfd` দিয়ে পড়তে চাইলে কী হবে?",
        "Process A opens a file (`fd = 4`), sends it to Process B via `AF_UNIX` + `SCM_RIGHTS`, and immediately calls `close(4)`. What happens when Process B reads from its received `newfd`?",
      ),
      answer: t(
        "**সম্পূর্ণ সফলভাবে পড়া যাবে!** কারণ কার্নেল `SCM_RIGHTS`-এর সময়ই open file description-এর রেফারেন্স কাউন্ট বাড়িয়ে `2` করে দিয়েছে—তাই Process A `close(4)` করলেও কাউন্ট `1` থাকে এবং Process B শেষ না করা পর্যন্ত ফাইলটি খোলা থাকে!",
        "**It reads perfectly!** Passing via `SCM_RIGHTS` bumps the kernel open file description's refcount to `2`; closing `fd = 4` in Process A drops it to `1`, keeping the file alive for Process B.",
      ),
    },
    visualizerId: "virtual-memory",
    visualizerIntro: t(
      "ভার্চুয়াল মেমোরির মতোই প্রতিটি প্রসেসের `fd` কেবল তার নিজের প্রাইভেট টেবিলের ইনডেক্স—`SCM_RIGHTS` কার্নেলের ভেতর দিয়ে দুটি আলাদা প্রসেসের টেবিলকে একই অবজেক্টে যুক্ত করে!",
      "Just like separate virtual address spaces, each process owns an isolated fd table—`SCM_RIGHTS` safely bridges two private tables onto the exact same kernel open file description.",
    ),
    codeExample: {
      title: t("`socketpair(AF_UNIX)` + `sendmsg`/`recvmsg` (`SCM_RIGHTS`) FD Passing", "Passing an Open File Descriptor Over `socketpair(AF_UNIX)` via `SCM_RIGHTS`"),
      description: t(
        "প্যারেন্ট ও চাইল্ডের মধ্যে একটি পূর্ণ-কার্যকর POSIX C17 উদাহরণ যা `CMSG_SPACE`/`CMSG_LEN` অ্যালাইনড বাফার দিয়ে নিরাপদে একটি খোলা ফাইল ডেসক্রিপ্টর পাঠায় এবং যাচাই করে!",
        "A self-contained POSIX C17 example using a properly aligned `union` control buffer (`CMSG_SPACE`/`CMSG_LEN`) to pass an open file descriptor across `fork()` via `socketpair(AF_UNIX)`.",
      ),
      c: {
        code: `#define _POSIX_C_SOURCE 200809L
#include <errno.h>
#include <fcntl.h>
#include <stdio.h>
#include <string.h>
#include <sys/socket.h>
#include <sys/wait.h>
#include <unistd.h>

static int send_fd_scm(int sock, int fd_to_send) {
    char payload = 'F'; // at least 1 byte of real data is required on Linux/POSIX!
    struct iovec iov = { .iov_base = &payload, .iov_len = 1 };

    union {
        char buf[CMSG_SPACE(sizeof(int))];
        struct cmsghdr align; // guarantees strict alignment!
    } cmsg_buf = {0};

    struct msghdr msg = {0};
    msg.msg_iov        = &iov;
    msg.msg_iovlen     = 1;
    msg.msg_control    = cmsg_buf.buf;
    msg.msg_controllen = sizeof(cmsg_buf.buf);

    struct cmsghdr *cmsg = CMSG_FIRSTHDR(&msg);
    cmsg->cmsg_level = SOL_SOCKET;
    cmsg->cmsg_type  = SCM_RIGHTS;
    cmsg->cmsg_len   = CMSG_LEN(sizeof(int));
    memcpy(CMSG_DATA(cmsg), &fd_to_send, sizeof(int));

    return (sendmsg(sock, &msg, 0) == 1) ? 0 : -1;
}

static int recv_fd_scm(int sock) {
    char payload = 0;
    struct iovec iov = { .iov_base = &payload, .iov_len = 1 };

    union {
        char buf[CMSG_SPACE(sizeof(int))];
        struct cmsghdr align;
    } cmsg_buf = {0};

    struct msghdr msg = {0};
    msg.msg_iov        = &iov;
    msg.msg_iovlen     = 1;
    msg.msg_control    = cmsg_buf.buf;
    msg.msg_controllen = sizeof(cmsg_buf.buf);

    if (recvmsg(sock, &msg, 0) != 1) return -1;
    for (struct cmsghdr *c = CMSG_FIRSTHDR(&msg); c != NULL; c = CMSG_NXTHDR(&msg, c)) {
        if (c->cmsg_level == SOL_SOCKET && c->cmsg_type == SCM_RIGHTS) {
            int received = -1;
            memcpy(&received, CMSG_DATA(c), sizeof(int));
            return received;
        }
    }
    return -1;
}

int main(void) {
    int sp[2];
    if (socketpair(AF_UNIX, SOCK_STREAM, 0, sp) < 0) { perror("socketpair"); return 1; }

    pid_t pid = fork();
    if (pid == 0) {
        close(sp[0]);
        int got_fd = recv_fd_scm(sp[1]);
        if (got_fd >= 0) {
            char buf[64] = {0};
            ssize_t n = pread(got_fd, buf, sizeof(buf) - 1, 0);
            if (n > 0) printf("Child read via received fd=%d: %.*s\\n", got_fd, (int)n, buf);
            close(got_fd);
        }
        close(sp[1]);
        return 0;
    }

    close(sp[1]);
    int fd = open("/etc/hostname", O_RDONLY | O_CLOEXEC);
    if (fd >= 0) {
        if (send_fd_scm(sp[0], fd) == 0)
            printf("Parent sent fd=%d and closed its copy immediately\\n", fd);
        close(fd); // child's received fd still stays valid!
    }
    close(sp[0]);
    waitpid(pid, NULL, 0);
    return 0;
}`,
        note: {
          bn: "খেয়াল করো: (১) `SCM_RIGHTS` পাঠাতে অন্তত ১ বাইট সাধারণ `iovec` ডেটা বাধ্যতামূলক, (২) `union { char buf[CMSG_SPACE(...)]; struct cmsghdr align; }` অ্যালাইনমেন্ট নিশ্চিত করে, (৩) `memcpy` strict aliasing UB এড়ায়!",
          en: "Key APUE-style hygiene: send at least 1 real payload byte, align the control buffer via a `union` with `struct cmsghdr`, and use `memcpy` with `CMSG_DATA` instead of unaligned pointer casts!",
        },
        runCmd: "gcc -std=c17 -O2 -Wall -Wextra scm_rights.c -o scm_rights && ./scm_rights",
      },
      rust: rustStub("AF_UNIX SCM_RIGHTS FD Passing"),
      csharp: csharpStub("AF_UNIX SCM_RIGHTS FD Passing"),
    },
    keyTakeaways: [
      {
        title: t("`popen` ও Shell Injection ঝুঁকি", "`popen` Invokes `/bin/sh -c`"),
        detail: t("`popen(cmd, \"r\"|\"w\")` ভেতরে `sh -c cmd` চালায় (APUE Ch. 15.3, p. 542)—ইউজার ইনপুট সরাসরি পাঠালে command injection! শেল ব্যর্থ হলে `pclose` `exit(127)`-এর মতো স্ট্যাটাস দেয়।", "Never pass untrusted input to `popen()`—it invokes `sh -c`! Prefer direct `pipe` + `fork` + `execve`."),
      },
      {
        title: t("XSI IPC-র ৩টি দুর্বলতা বনাম POSIX IPC", "XSI IPC Drawbacks vs POSIX IPC"),
        detail: t("XSI (`msgget`/`semget`/`shmget`) রেফারেন্স কাউন্টহীন, ফাইলসিস্টেম নামহীন ও `select`/`poll`-অযোগ্য (Ch. 15.6.4, pp. 559–560)। POSIX সেমাফোর `/name` কনভেনশন ও `sem_unlink` deferred cleanup দেয় (Ch. 15.10, pp. 579–581), তবে `SEM_UNDO` নেই!", "POSIX semaphores fix naming and deferred unlink cleanup (still no `SEM_UNDO`), while `AF_UNIX` solves `poll`/`epoll` integration cleanly."),
      },
      {
        title: t("`AF_UNIX` সকেট = দ্রুত লোকাল IPC", "`AF_UNIX` Skips Network Stack Overhead"),
        detail: t("কোনো TCP/IP হেডার, চেকসাম বা ACK নেই; `SOCK_DGRAM`ও লোকালি নির্ভরযোগ্য ও ইন-অর্ডার। `socketpair` দেয় full-duplex `fd-pipe` (Ch. 17.2, pp. 629–630)।", "Local UNIX domain sockets avoid protocol framing overhead and double as `poll`-able channels."),
      },
      {
        title: t("`SCM_RIGHTS` ও Peer Credentials", "Passing Capabilities & Verifying Peers"),
        detail: t("`sendmsg`/`recvmsg` দিয়ে ফাইল ডেসক্রিপ্টরের পাশাপাশি Linux-এ `SCM_CREDENTIALS` (`SO_PASSCRED`, `struct ucred`: pid/uid/gid) এবং BSD-তে `SCM_CREDS` পাঠিয়ে কলারের আসল পরিচয় কার্নেল-যাচাই করা যায় (Ch. 17.4, pp. 650–652)!", "Combine `SCM_RIGHTS` with kernel-verified peer credentials (`SCM_CREDENTIALS` on Linux, `SCM_CREDS` on BSD) for secure Open-Server designs."),
      },
    ],
    tradeoffs: [
      {
        label: t("Pipes / FIFOs", "Pipes / FIFOs"),
        c: t("হাফ-ডুপ্লেক্স (`pipe`), `poll`-যোগ্য, রিডার শেষ হলেই ডেটা মুছে যায়", "Half-duplex, `poll`-able, auto-cleaned when last ref closes"),
        rust: t("`nix`/OS wrapper দিয়ে সহজ", "Straightforward via `std::process::Stdio::piped`"),
        csharp: t("`AnonymousPipeServerStream` / `NamedPipe`", "`NamedPipeServerStream` cross-platform"),
      },
      {
        label: t("XSI IPC (`msgget`/`shmget`)", "XSI IPC (`msgget`/`shmget`)"),
        c: t("প্রায়োরিটি `mtype` আছে, কিন্তু লিক হয় ও `poll`/`epoll` চলে না", "Supports typed messages, yet leaks kernel objects & lacks fd polling"),
        rust: t("নতুন সিস্টেমে সাধারণত এড়ানো হয়", "Rarely chosen in modern services"),
        csharp: t("সাধারণত `MemoryMappedFile` + socket ব্যবহৃত", "Prefer `MemoryMappedFile` + sockets"),
      },
      {
        label: t("`AF_UNIX` + `SCM_RIGHTS`", "`AF_UNIX` + `SCM_RIGHTS`"),
        c: t("ফুল-ডুপ্লেক্স, `epoll`-যোগ্য, শূন্য নেটওয়ার্ক হেডার + FD ও credential পাসিং", "Full-duplex, `epoll`-ready, fast local copy + FD & credential passing"),
        rust: t("`std::os::unix::net::UnixStream` + `libc` বা `sendfd`", "First-class `UnixStream` + `SCM_RIGHTS` crates"),
        csharp: t("`Socket(AddressFamily.Unix, ...)` আধুনিক .NET-এ সমর্থিত", "Supported via `UnixDomainSocketEndPoint`"),
      },
    ],
    quiz: [
      {
        id: "apue-ipc-q1",
        question: t("একটি খোলা ফাইল ডেসক্রিপ্টর (`fd = 5`) সাধারণ `pipe()` দিয়ে না পাঠিয়ে `AF_UNIX` + `SCM_RIGHTS` দিয়ে পাঠাতে হয় কেন?", "Why must you pass an open file descriptor via `AF_UNIX` + `SCM_RIGHTS` instead of `write()`ing the integer `5` over a normal pipe?"),
        options: [
          t("প্রতিটি প্রসেসের নিজস্ব fd টেবিল থাকে—সংখ্যা `5` পাঠালে অন্য প্রসেসে তা ভিন্ন ফাইল বা অবৈধ হবে; `SCM_RIGHTS` কার্নেলকে নতুন প্রসেসে একই open file description-এ নতুন fd বানাতে বলে", "Each process has a private fd table, so raw integer `5` is meaningless across processes; `SCM_RIGHTS` makes the kernel install a valid fd referencing the same open file description"),
          t("পাইপে ৪-বাইট `int` পাঠানো যায় না", "Pipes cannot transmit 4-byte integers"),
          t("`AF_UNIX` ফাইলটাকে পুরো RAM-এ কপি করে দেয়", "`AF_UNIX` copies the entire file into RAM"),
          t("সাধারণ পাইপ শুধু root চালাতে পারে", "Regular pipes are root-only"),
        ],
        correctIndex: 0,
        explanation: t("APUE Ch. 17.4 (pp. 642–646): `SCM_RIGHTS` কার্নেল পর্যায়ে fd টেবিল এন্ট্রি কপি করে এবং open file description-এর রেফারেন্স কাউন্ট বাড়ায়।", "The kernel translates the sender's fd into a fresh descriptor slot inside the receiver pointing at the same open file description."),
      },
      {
        id: "apue-ipc-q2",
        question: t("APUE Ch. 15.6.4 (pp. 559–560) অনুযায়ী পুরোনো **XSI IPC** (`msgget`/`semget`/`shmget`)-এর প্রধান সীমাবদ্ধতা কোনটি?", "Which limitation is a classic drawback of legacy **XSI IPC** highlighted in APUE Ch. 15.6.4 (pp. 559–560)?"),
        options: [
          t("এগুলো কেবল UDP নেটওয়ার্কে কাজ করে", "They only work over UDP networks"),
          t("রেফারেন্স কাউন্ট নেই (প্রসেস মরে গেলেও রয়ে যায়), ফাইলসিস্টেম নাম নেই, এবং এগুলো fd নয় বলে `select`/`poll` করা যায় না", "No reference count (persist after process exit), no filesystem names (`ls`/`rm`), and not file descriptors (cannot use `select`/`poll`)"),
          t("এগুলো সর্বোচ্চ ১ বাইট ডেটা পাঠাতে পারে", "They are capped at 1 byte per message"),
          t("এগুলো POSIX সিস্টেমে কখনোই কম্পাইল হয় না", "They never compile on POSIX systems"),
        ],
        correctIndex: 1,
        explanation: t("তাই APUE Ch. 17.2 (Fig. 17.3, p. 631)-এ XSI message queue-কে `poll()` করার জন্য আলাদা হেল্পার থ্রেড + `AF_UNIX` সকেট জোড়া লাগাতে হয়!", "XSI objects lack fd semantics, forcing ugly workarounds just to multiplex them with `poll()`."),
      },
      {
        id: "apue-ipc-q3",
        question: t("`AF_UNIX` ডোমেইনে `SOCK_DGRAM` সকেট সম্পর্কে নিচের কোন তথ্যটি সত্য (APUE Ch. 17.2, p. 629)?", "Which statement is true about `AF_UNIX` `SOCK_DGRAM` sockets locally (APUE Ch. 17.2, p. 629)?"),
        options: [
          t("ইন্টারনেট UDP-র মতোই প্যাকেট হারায় ও ক্রম উল্টে যায়", "They lose and reorder packets just like Internet UDP"),
          t("এগুলো কেবল broadcast মেসেজের জন্য", "They only support broadcast traffic"),
          t("UNIX ডোমেইন datagram সার্ভিস লোকালি **নির্ভরযোগ্য** — মেসেজ হারায়ও না, ক্রমও উল্টায় না!", "UNIX domain datagram service is **reliable** locally — messages are neither lost nor delivered out of order"),
          t("এগুলোতে কোনো বাফার সীমা নেই", "They have infinite kernel buffer space"),
        ],
        correctIndex: 2,
        explanation: t("যেহেতু সবকিছু একই কার্নেল মেমোরির ভেতরে চলে এবং নেটওয়ার্ক লিঙ্ক নেই, তাই `AF_UNIX` `SOCK_DGRAM` মেসেজ-বাউন্ডারি রেখে নির্ভরযোগ্য ডেলিভারি দেয়।", "Without an unreliable physical network between endpoints, the kernel delivers local UNIX datagrams reliably and in order."),
      },
      {
        id: "apue-ipc-q4",
        question: t("POSIX Named Semaphore (`sem_open(\"/mysem\", ...)`) ব্যবহারের সময় পোর্টেবিলিটির জন্য কোন নামকরণ নিয়ম মানতে হয় (APUE Ch. 15.10, p. 580)?", "Which naming convention must POSIX named semaphores follow for portability (APUE Ch. 15.10, p. 580)?"),
        options: [
          t("নামের শেষে `.sem` দিতেই হবে", "Must end with `.sem`"),
          t("নামে কোনো `/` থাকতে পারবে না", "Must contain zero slashes"),
          t("অবশ্যই `/var/tmp/` দিয়ে শুরু করতে হবে", "Must start with `/var/tmp/`"),
          t("শুরুতে ঠিক একটি `/` থাকবে এবং ভেতরে আর কোনো `/` থাকবে না (দৈর্ঘ্য `<= _POSIX_NAME_MAX`)", "Begin with a single leading `/` and contain no other slashes (length `<= _POSIX_NAME_MAX`)"),
        ],
        correctIndex: 3,
        explanation: t("ভিন্ন ভিন্ন OS ফাইলসিস্টেম বা হ্যাশ টেবিলে সেমাফোর নাম রাখে বলে অতিরিক্ত স্ল্যাশ implementation-defined আচরণ তৈরি করে।", "Multiple slashes behave differently depending on whether the OS backs named semaphores with a filesystem."),
      },
      {
        id: "apue-ipc-q5",
        question: t("Linux-এ `AF_UNIX` সকেটে কলারের আসল UID/GID/PID কার্নেল-যাচাই করে পেতে `SCM_RIGHTS`-এর সাথে কোন মেকানিজম ব্যবহৃত হয় (APUE Ch. 17.4, pp. 650–652)?", "On Linux, which ancillary socket mechanism lets a server receive kernel-verified sender `pid`/`uid`/`gid` over `AF_UNIX` (APUE Ch. 17.4, pp. 650–652)?"),
        options: [
          t("`SO_PASSCRED` ও `SCM_CREDENTIALS` (`struct ucred`; BSD-তে `SCM_CREDS`)", "`SO_PASSCRED` with `SCM_CREDENTIALS` (`struct ucred`; FreeBSD uses `SCM_CREDS`)"),
          t("`popen(\"whoami\", \"r\")`", "`popen(\"whoami\", \"r\")`"),
          t("`ftok()` কী চেক করা", "Checking the `ftok()` key"),
          t("`getenv(\"USER\")` পড়া", "Reading `getenv(\"USER\")`"),
        ],
        correctIndex: 0,
        explanation: t("`getenv` বা পেলোডে পাঠানো UID জাল করা সহজ; কিন্তু কার্নেল নিজেই `SCM_CREDENTIALS` পূরণ ও যাচাই করে!", "Never trust user-supplied UID bytes—the kernel validates and enforces `SCM_CREDENTIALS`."),
      },
      {
        id: "apue-ipc-q6",
        question: t("`popen(user_input, \"r\")` ব্যবহার করা গুরুতর সিকিউরিটি ঝুঁকি কেন (APUE Ch. 15.3, p. 542)?", "Why is calling `popen(user_input, \"r\")` a critical security vulnerability (APUE Ch. 15.3, p. 542)?"),
        options: [
          t("এটি সবসময় `root` হিসেবে চলে", "It always runs as `root`"),
          t("এটি রাইট-ওনলি ফাইল তৈরি করে", "It creates world-writable files"),
          t("`popen` ভেতরে `sh -c cmdstring` চালায়, ফলে বিশেষ অক্ষর (`;`, `|`, `$()`) দিয়ে command injection ঘটতে পারে", "`popen` invokes `sh -c cmdstring`, allowing shell metacharacters (`;`, `|`, `$()`) to inject arbitrary commands"),
          t("এটি `pclose()` ডাকতে দেয় না", "It forbids calling `pclose()`"),
        ],
        correctIndex: 2,
        explanation: t("অবিশ্বস্ত ইনপুট থাকলে শেল ছাড়াই সরাসরি `pipe()` + `fork()` + `execve()` ব্যবহার করা নিরাপদ।", "Bypass the shell with `pipe()` + `fork()` + `execve()` whenever arguments come from external input."),
      },
    ],
    furtherReading: [
      {
        title: "Advanced Programming in the UNIX Environment, 3e",
        author: "W. Richard Stevens & Stephen A. Rago",
        section: t(
          "Ch 15 — Interprocess Communication (book pp. 533–587 / PDF pp. 567–621: §15.3 popen, §15.5 FIFOs, §15.6 XSI IPC, §15.10 POSIX Semaphores)",
          "Ch 15 — Interprocess Communication (book pp. 533–587 / PDF pp. 567–621: §15.3 popen, §15.5 FIFOs, §15.6 XSI IPC, §15.10 POSIX Semaphores)",
        ),
      },
      {
        title: "Advanced Programming in the UNIX Environment, 3e",
        author: "W. Richard Stevens & Stephen A. Rago",
        section: t(
          "Ch 17 — Advanced IPC (book pp. 629–669 / PDF pp. 663–703: §17.2 AF_UNIX & socketpair, §17.4 Passing File Descriptors & SCM_RIGHTS/Credentials)",
          "Ch 17 — Advanced IPC (book pp. 629–669 / PDF pp. 663–703: §17.2 AF_UNIX & socketpair, §17.4 Passing File Descriptors & SCM_RIGHTS/Credentials)",
        ),
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে ৫টি APUE Advanced IPC শব্দ", "Five Core Advanced IPC Terms"),
        intro: t("কেন আধুনিক Linux ডেমনগুলো XSI বাদ দিয়ে `AF_UNIX` ও `SCM_RIGHTS` বেছে নেয় তা নিচের ৫টি ধারণায় স্পষ্ট।", "Master these five terms to understand modern UNIX service plumbing."),
        terms: [
          { term: "`ftok(path, id)`", meaning: t("একটি ফাইল ও ৮-বিট প্রজেক্ট আইডি থেকে XSI `key_t` বানায় (APUE Ch. 15.6.1, p. 556)—কিন্তু ফাইল মুছে আবার বানালে inode বদলে কী বদলে যায়!", "Hashes a pathname and project ID into an XSI `key_t` (recreating the file changes its inode and key!).") },
          { term: "`socketpair(AF_UNIX, ...)`", meaning: t("দুটি সংযুক্ত, অজ্ঞাতনামা full-duplex `AF_UNIX` সকেট (`fd-pipe`) এক কলেই তৈরি করে (Ch. 17.2, p. 630)।", "Creates a connected bidirectional pair of local sockets (`fd-pipe`).") },
          { term: "`SCM_RIGHTS`", meaning: t("`SOL_SOCKET` স্তরের ancillary control মেসেজ যা কার্নেলের মাধ্যমে খোলা `fd` অন্য প্রসেসে পাঠায় (Ch. 17.4, pp. 645–652)।", "Ancillary message type telling the kernel to duplicate open file descriptions into the receiver.") },
          { term: "`CMSG_SPACE` vs `CMSG_LEN`", meaning: t("`CMSG_SPACE` বাফার বরাদ্দের জন্য প্যাডিংসহ মোট সাইজ; `CMSG_LEN` কেবল `cmsg_len` ফিল্ডে বসানোর সাইজ!", "`CMSG_SPACE` sizes the buffer (with trailing padding); `CMSG_LEN` sets `cmsg->cmsg_len`.") },
          { term: "Open Server Pattern", meaning: t("একটি প্রিভিলেজড সার্ভার ক্লায়েন্টের হয়ে ফাইল খুলে `SCM_RIGHTS` দিয়ে ফেরত পাঠায় (Ch. 17.5–17.6)—ফলে ক্লায়েন্ট কম অধিকারেই চলে!", "A privileged daemon opens restricted files after policy checks and hands back the fd to an unprivileged client.") },
        ],
      },
      naiveExample: {
        heading: t("প্রথম চেষ্টা: সাধারণ পাইপে `fd` সংখ্যা পাঠিয়ে পড়া (সম্পূর্ণ ব্যর্থ!)", "First Attempt: Sending a Raw File Descriptor Integer Over `pipe()`"),
        intro: t("অনেকেই ভাবে `fd` তো শুধুই একটা `int`—ওটাকে পাইপে লিখে চাইল্ডে পাঠালেই চাইল্ড ফাইলটা পড়তে পারবে!", "Beginners try writing `int fd` down a pipe expecting the peer process to `read()` from that number—watch it fail or read the wrong file!"),
        lang: "c",
        code: `// Parent opens secret.txt -> gets fd = 4
write(pfd[1], &fd, sizeof(fd));

// Child receives integer 4 (assuming it's secret.txt!)
int got = -1;
read(pfd[0], &got, sizeof(got));
read(got, buf, 100); // EBADF — or worse, reads a totally DIFFERENT file in child!`,
        output: `read(4, ...): Bad file descriptor   [EBADF]`,
        whyItFailed: [
          t("`fd` নম্বর কেবল সংশ্লিষ্ট প্রসেসের প্রাইভেট টেবিলের ইনডেক্স—পাইপ দিয়ে কেবল ৪টি কাঁচা বাইট গেছে, কার্নেল টেবিলে কোনো এন্ট্রি তৈরি হয়নি!", "Raw bytes never modify the receiver's kernel fd table."),
          t("যদি চাইল্ডের টেবিলে `4` নম্বর ঘরে আগে থেকেই অন্য কোনো ফাইল বা সকেট খোলা থাকে, তবে `read(4, ...)` নীরবে সেই **ভুল ফাইল** পড়ে ভয়াবহ বাগ ঘটাবে!", "Even worse than `EBADF`, if slot `4` already points to a socket or log in the child, you silently corrupt the wrong resource!"),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: XSI Semaphore-এ `SEM_UNDO` বনাম POSIX `sem_unlink`", "Step 1: XSI `SEM_UNDO` vs POSIX Deferred `sem_unlink`"),
          explain: t("XSI সেমাফোরে প্রসেস ক্র্যাশ করলে `SEM_UNDO` কার্নেলকে মান ফিরিয়ে নিতে বলে; POSIX সেমাফোরে `SEM_UNDO` নেই (Ch. 15.10, p. 580), তবে `sem_unlink` করলে শেষ প্রসেস `sem_close` করা মাত্রই নাম ও অবজেক্ট পরিষ্কার হয়।", "POSIX semaphores offer cleaner naming and deferred unlink semantics, though unlike XSI they provide no `SEM_UNDO` rollback on crash."),
          lang: "c",
          code: `// POSIX named semaphore lifecycle:
// sem_t *s = sem_open("/demo_sem", O_CREAT | O_EXCL, 0600, 1);
// sem_wait(s); /* critical section */ sem_post(s);
// sem_close(s); sem_unlink("/demo_sem");`,
          output: `Clean deferred removal once last handle closes`,
          breakdown: [t("মনে রেখো: `sem_timedwait` অ্যাবসোলিউট **`CLOCK_REALTIME`** টাইমস্পেক চায় (Ch. 15.10, p. 581)—NTP ঘড়ি লাফালে প্রভাব পড়তে পারে!", "`sem_timedwait` uses absolute `CLOCK_REALTIME`, not a relative duration.")],
        },
        {
          stepTitle: t("ধাপ ২: `bind`/`listen`/`accept` করে নামওয়ালা `AF_UNIX` সার্ভার", "Step 2: Named `AF_UNIX` Sockets (`struct sockaddr_un`)"),
          explain: t("ফাইলসিস্টেম পাথে `bind` করলে `ls -l` ও `chmod` দিয়েই সকেটের অ্যাক্সেস কন্ট্রোল করা যায়! তবে আবার `bind` করার আগে পুরোনো সকেট ফাইল `unlink(path)` না করলে `EADDRINUSE` এরর দেবে।", "Naming an `AF_UNIX` socket puts a socket node on disk (`srwxr-xr-x`), giving you standard UNIX file permissions! Always `unlink()` stale paths carefully before re-binding."),
          lang: "c",
          code: `// struct sockaddr_un addr = { .sun_family = AF_UNIX };
// snprintf(addr.sun_path, sizeof(addr.sun_path), "/tmp/app.sock");
// unlink(addr.sun_path); // only if you own it / hold PID lock!
// bind(listen_fd, (struct sockaddr *)&addr, sizeof(addr));`,
          output: `Creates /tmp/app.sock controllable via chmod / directory perms`,
          breakdown: [t("মনে রেখো: `sun_path`-এর দৈর্ঘ্য সীমিত (~১০৪–১০৮ বাইট OS ভেদে), তাই ছোট পাথ রাখো ও সবসময় NUL-টার্মিনেট করো।", "`sun_path` is typically only 104–108 bytes—always check length and NUL-terminate.")],
        },
        {
          stepTitle: t("ধাপ ৩: `CMSG_SPACE` অ্যালাইনড `union` ও `msg_controllen`", "Step 3: Correctly Aligned Control Buffers & Macros"),
          explain: t("কখনোই হাতে `malloc(sizeof(cmsghdr) + sizeof(int))` হিসাব কোরো না—CPU অ্যালাইনমেন্ট প্যাডিং আলাদা হয়! সবসময় `CMSG_SPACE`, `CMSG_LEN`, `CMSG_FIRSTHDR`, ও `CMSG_DATA` ম্যাক্রো ব্যবহার করো।", "Always size buffers with `CMSG_SPACE` and set `cmsg_len` with `CMSG_LEN` inside a `struct cmsghdr`-aligned union to prevent alignment traps across architectures."),
          lang: "c",
          code: `// Correct macros:
//   buffer size    = CMSG_SPACE(sizeof(int))
//   cmsg->cmsg_len = CMSG_LEN(sizeof(int))
//   copy payload   = memcpy(CMSG_DATA(cmsg), &fd, sizeof(int));`,
          output: `Portable across 32-bit/64-bit x86, ARM64, and BSD`,
          breakdown: [t("একাধিক মেসেজ/credential থাকলে `CMSG_NXTHDR(&msg, cmsg)` দিয়ে পরের হেডারে যাও (APUE Fig. 17.15, p. 650)।", "Walk multiple control headers with `CMSG_NXTHDR` when combining `SCM_RIGHTS` with `SCM_CREDENTIALS`.")],
        },
        {
          stepTitle: t("ধাপ ৪: APUE-র Open Server প্যাটার্ন (Privilege Separation)", "Step 4: The Privilege-Separated Open Server"),
          explain: t("ক্লায়েন্ট `open()` না করে সার্ভারের কাছে পাথ চায় -> সার্ভার নীতি যাচাই করে (ও `SCM_CREDENTIALS` দেখে!) ফাইলটি খুলে `send_fd_scm()` দিয়ে পাঠায় -> সাথে সাথে নিজের কপি `close()` করে দেয় (APUE Ch. 17.5–17.6)।", "Isolating privileged `open()` calls inside a tiny helper daemon that passes fds back to sandboxed workers shrinks attack blast radius dramatically."),
          lang: "c",
          code: `// Open Server flow:
//   worker (unprivileged) --path--> open_server (privileged, checks UID/policy)
//   open_server opens fd -> sends via SCM_RIGHTS -> closes its own copy!`,
          output: `Unprivileged worker handles untrusted parsing with minimal OS authority`,
          breakdown: [t("ঠিক এভাবেই Chromium, OpenSSH ও systemd স্যান্ডবক্সিং কাজ করে!", "This exact pattern underpins privilege separation in OpenSSH, Chromium, and systemd.")],
        },
      ],
      symbolWarning: {
        title: t("সতর্কতা: APUE Ch. 15 ও 17-এর ৪টি ক্লাসিক ফাঁদ", "Watch Out: Four Classic Ch. 15 & 17 Pitfalls"),
        items: [
          { symbol: "Zero-Byte `sendmsg`", context: t("`SCM_RIGHTS` পেলোড", "Mandatory payload byte"), meaning: t("Linux-এ `msg_iov` খালি (০ বাইট) রাখলে ancillary `fd` একেবারেই ডেলিভার হয় না—অন্তত ১ বাইট সাধারণ ডেটা পাঠাও!", "Always send at least 1 byte of normal `iovec` data alongside ancillary control messages.") },
          { symbol: "FD Leak on `recvmsg`", context: t("একাধিক fd এলে", "Handling `MSG_CTRUNC`"), meaning: t("রিসিভারের `msg_controllen` ছোট হলে অতিরিক্ত fdগুলো কেটে যায় (`MSG_CTRUNC`), আর না-পড়া `SCM_RIGHTS` fd বন্ধ না করলে leak হয়—সবসময় `MSG_CMSG_CLOEXEC` ব্যবহার করো (Linux)!", "Check `msg.msg_flags & MSG_CTRUNC` and pass `MSG_CMSG_CLOEXEC` on Linux so received fds don't leak across `exec`.") },
          { symbol: "`pclose` vs `fclose`", context: t("`popen` ক্লিনআপ", "Zombie prevention"), meaning: t("`popen` করা স্ট্রিমে ভুল করে `fclose` ডাকলে চাইল্ড প্রসেস **`ZOMBIE`** হয়ে আটকে থাকবে—সর্বদা `pclose()` ডাকো!", "Calling `fclose()` instead of `pclose()` skips `waitpid()` and leaks zombie processes.") },
          { symbol: "FIFO Open Blocking", context: t("Named pipe (Ch. 15.5)", "Read/Write rendezvous"), meaning: t("`O_NONBLOCK` ছাড়া `open(fifo, O_RDONLY)` কোনো writer না আসা পর্যন্ত ব্লক হয়ে বসে থাকে!", "Blocking `open()` on a FIFO waits for the opposite end to open too.") },
        ],
      },
      traps: [
        {
          title: t("Trap 1 (C): `popen` স্ট্রিমে `fclose()` ডাকা → Zombie লিক!", "Trap 1 (C): Closing a `popen` Stream With `fclose()` Leaks Zombies"),
          severity: "perf",
          lang: "c",
          incorrectCode: `FILE *fp = popen("uname -a", "r");
// read output...
fclose(fp); // BUG: never waits for the child shell!`,
          errorOutput: `(Zombie process '<defunct>' stays in process table until parent exits!)`,
          correctCode: `FILE *fp = popen("uname -a", "r");
if (fp) {
    // read output...
    int status = pclose(fp); // closes stream AND waitpid()s child!
    (void)status;
}`,
          explanation: t("`pclose` শুধু ফাইল ক্লোজ করে না, চাইল্ডকে reap করে exit status-ও ফিরিয়ে দেয় (APUE Ch. 15.3, p. 542)।", "Always pair `popen()` with `pclose()` so the shell child is properly reaped."),
        },
        {
          title: t("Trap 2 (C): `recvmsg`-এ `CMSG_DATA` সরাসরি কাস্ট করা (Strict Aliasing / Alignment UB)", "Trap 2 (C): Unaligned Control Buffer Without `union` Alignment"),
          severity: "crash",
          lang: "c",
          incorrectCode: `char raw[CMSG_SPACE(sizeof(int))]; // char[] may not be aligned for cmsghdr!
struct cmsghdr *c = (struct cmsghdr *)raw;
*(int *)CMSG_DATA(c) = fd;`,
          errorOutput: `runtime error: misaligned address for type 'struct cmsghdr' (UBSan / SIGBUS on ARM!)`,
          correctCode: `union { char buf[CMSG_SPACE(sizeof(int))]; struct cmsghdr align; } u = {0};
struct cmsghdr *c = (struct cmsghdr *)u.buf;
memcpy(CMSG_DATA(c), &fd, sizeof(int));`,
          explanation: t("`union` স্ট্রিক্ট অ্যালাইনমেন্ট নিশ্চিত করে এবং `memcpy` strict aliasing UB পুরোপুরি দূর করে।", "Use a `struct cmsghdr`-aligned union and `memcpy` for UB-free, portable ancillary parsing."),
        },
        {
          title: t("Trap 3 (C): XSI Message Queue রিমুভ (`IPC_RMID`) না করা → রিবুট পর্যন্ত কার্নেল লিক!", "Trap 3 (C): Forgetting `IPC_RMID` Leaks XSI IPC Queues Systemwide"),
          severity: "perf",
          lang: "c",
          incorrectCode: `int qid = msgget(0x1234, IPC_CREAT | 0600);
msgsnd(qid, &m, len, 0);
return 0; // queue stays alive inside kernel even after exit!`,
          errorOutput: `(ipcs -q fills up with orphaned queues until ENOSPC systemwide!)`,
          correctCode: `// Prefer AF_UNIX sockets for lifetime-tied IPC; if using XSI, clean up:
msgctl(qid, IPC_RMID, NULL);`,
          explanation: t("XSI IPC-র কোনো রেফারেন্স কাউন্ট নেই—প্রসেস শেষ হলে `ipcrm` বা `IPC_RMID` ছাড়া কার্নেল মেমোরি মুক্ত হয় না (Ch. 15.6.4, p. 559)।", "Clean up XSI resources explicitly—or better, prefer fd-based UNIX domain sockets."),
        },
      ],
      advancedDive: {
        heading: t("`systemd` Socket Activation ও OpenSSH Privilege Separation", "Real-World Patterns: `systemd` Socket Activation & `SCM_RIGHTS`"),
        intro: t("আধুনিক Linux ইনফ্রাস্ট্রাকচারে `SCM_RIGHTS` ও `AF_UNIX` কেন অপরিহার্য তা দুটি বাস্তব ডিজাইনে দেখো।", "Two battle-tested production designs built straight on APUE Ch. 17."),
        blocks: [
          {
            title: t("১. Zero-Downtime Server Restart (FD Handoff)", "1. Zero-Downtime Listening Socket Handoff"),
            body: t("নতুন ভার্সনের ওয়েব সার্ভার চালু করার সময় পুরোনো সার্ভার একটি `AF_UNIX` কন্ট্রোল সকেটে `SCM_RIGHTS` দিয়ে লিসেনিং `TCP 443` সকেটটি নতুন প্রসেসে পাঠিয়ে দেয়—ফলে এক মিলিসেকেন্ডও কানেকশন ড্রপ হয় না!", "Passing the bound listening socket over `AF_UNIX` lets a new worker replace an old one with zero dropped SYN packets."),
          },
          {
            title: t("২. `SCM_CREDENTIALS` দিয়ে Socket-Level Auth (Docker / PostgreSQL `peer`)", "2. Passwordless Local Auth via Peer Credentials"),
            body: t("PostgreSQL-এর `peer` অথেনটিকেশন বা `systemd` অডিটিং কোনো পাসওয়ার্ড ছাড়াই `AF_UNIX` সকেটের অপর পাশের আসল OS `UID` কার্নেল থেকে জেনে (`SO_PEERCRED` / `SCM_CREDENTIALS`) অনুমতি যাচাই করে!", "Kernel-authenticated UNIX peer credentials replace brittle password files for local daemon IPC."),
          },
        ],
        checklist: [
          t("লোকাল মেশিনে নতুন সার্ভিসের জন্য XSI IPC-র বদলে `AF_UNIX` সকেট বেছে নাও।", "Default to `AF_UNIX` sockets over XSI IPC for new local services."),
          t("`SCM_RIGHTS` পাঠানোর সময় অন্তত ১ বাইট সাধারণ ডেটা ও অ্যালাইনড `union` বাফার ব্যবহার করো।", "Include >=1 payload byte and align `cmsghdr` buffers via a `union`."),
          t("রিসিভারে `MSG_CTRUNC` চেক করো এবং Linux-এ `MSG_CMSG_CLOEXEC` দাও।", "Check `MSG_CTRUNC` and request `MSG_CMSG_CLOEXEC` on Linux receivers."),
          t("সকল `popen` কলে `pclose` দাও এবং অবিশ্বস্ত ইনপুট কখনো `popen`-এ দিও না।", "Never feed untrusted input to `popen`, and always reap with `pclose`."),
        ],
      },
      practicePrompt: {
        title: t("মিনি চ্যালেঞ্জ: `socketpair` দিয়ে ফুল-ডুপ্লেক্স পিং-পং", "Mini Challenge: Full-Duplex Ping-Pong Over `socketpair`"),
        prompt: t(
          "C-তে `socketpair(AF_UNIX, SOCK_STREAM, 0, sp)` ব্যবহার করে প্যারেন্ট থেকে চাইল্ডে `\"ping\"` পাঠাও এবং একই সকেট-পেয়ার দিয়ে চাইল্ড থেকে প্যারেন্টে `\"pong\"` ফেরত এনে প্রিন্ট করো (সাধারণ `pipe()`-এ দুটো পাইপ লাগত!)।",
          "Using a single `socketpair(AF_UNIX, SOCK_STREAM, 0, sp)` in C, send `\"ping\"` from parent to child and bounce `\"pong\"` back over the exact same socket pair.",
        ),
        hint: t("প্যারেন্ট `sp[0]` রাখবে (`close(sp[1])`), চাইল্ড `sp[1]` রাখবে (`close(sp[0])`)। উভয়েই নিজের সকেটে `read`/`write` দুটোই করতে পারে!", "Keep `sp[0]` in the parent and `sp[1]` in the child—both ends are simultaneously readable and writable."),
        lang: "c",
        sampleSolution: `#include <stdio.h>
#include <sys/socket.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    int sp[2];
    if (socketpair(AF_UNIX, SOCK_STREAM, 0, sp) < 0) return 1;
    pid_t pid = fork();
    if (pid == 0) {
        close(sp[0]);
        char buf[16] = {0};
        if (read(sp[1], buf, 4) == 4) (void)write(sp[1], "pong", 4);
        close(sp[1]);
        return 0;
    }
    close(sp[1]);
    (void)write(sp[0], "ping", 4);
    char reply[16] = {0};
    if (read(sp[0], reply, 4) == 4) printf("Parent got: %s\\n", reply);
    close(sp[0]);
    waitpid(pid, NULL, 0);
    return 0;
}`,
      },
      nextBridge: {
        text: t(
          "এখন তুমি জানো প্রসেসগুলো `AF_UNIX` দিয়ে কীভাবে ডেটা ও খোলা `fd` বিনিময় করে। কিন্তু তুমি যখন `ssh` দিয়ে রিমোট সার্ভারে ঢোকো কিংবা `tmux`/`vim` চালাও, তখন **নেটওয়ার্ক সকেট কীভাবে আসল টার্মিনালের আচরণ (`Ctrl-C`, পাসওয়ার্ড লুকানো, উইন্ডো রিসাইজ) নকল করে?** পরের চ্যাপ্টারে: **Terminal I/O (`termios`) ও Pseudo Terminals (`PTY`)!**",
          "Now you can wire local processes together with `AF_UNIX` and `SCM_RIGHTS`. Next: how do **`ssh`, `tmux`, and `vim` turn raw byte pipes into interactive terminals** with `Ctrl-C`, hidden passwords, and window resizing? Enter **Terminals (`termios`) & Pseudo Terminals (`PTY`)!**",
        ),
        nextSlug: "apue-terminals-ptys-termios",
        nextTitle: t("Terminal I/O (`termios`) ও Pseudo Terminals (`PTY`)", "Terminal I/O (`termios`) & Pseudo Terminals (`PTY`)"),
      },
    },
  },

  // =========================================================================
  // LESSON 453: Terminal I/O, termios & Pseudo Terminals (APUE Ch. 18 & 19)
  // =========================================================================
  {
    slug: "apue-terminals-ptys-termios",
    stageId: 3,
    order: 453,
    cCurriculumTier: 4,
    codeMode: "c-only",
    title: t(
      "Terminal I/O (`termios`), Raw/Canonical মোড ও Pseudo Terminals (`PTY`)",
      "Terminal I/O (`termios`), Raw/Canonical Mode & Pseudo Terminals (`PTY`)",
    ),
    shortTitle: t("Terminals & PTYs", "Terminals & PTYs"),
    summary: t(
      "তোমার কিবোর্ডের একটি অক্ষর কীভাবে `vim`/`bash`-এ পৌঁছায়? Kernel line discipline, `struct termios`, Canonical বনাম Noncanonical (`VMIN`/`VTIME` ৪টি কেস), `getpass` (`ECHO` অফ), `tcsetattr` আংশিক-সফলতার ফাঁদ, `TIOCGWINSZ`/`SIGWINCH`, এবং **`posix_openpt`/`grantpt`/`unlockpt`/`ptsname`/`pty_fork`** দিয়ে `ssh`, `tmux` ও `script` কীভাবে কাজ করে (APUE Ch. 18 & 19)।",
      "Trace every keystroke through the kernel line discipline: `struct termios`, canonical vs noncanonical mode (all 4 `VMIN`/`VTIME` cases), `getpass` disabling `ECHO`, `tcsetattr` partial-success checks, `TIOCGWINSZ`/`SIGWINCH`, and how `posix_openpt`/`grantpt`/`unlockpt`/`ptsname`/`pty_fork` power `ssh`, `tmux`, and `script` (APUE Ch. 18 & 19).",
    ),
    readMinutes: 24,
    difficulty: "Advanced",
    prerequisites: ["apue-ipc-xsi-posix-uds-fdpass"],
    whyItMatters: t(
      "কখনো কি ভেবেছ কেন `ssh` সেশনে `vim` ও `Ctrl-C` নিখুঁতভাবে কাজ করে অথচ `nc` (netcat) বা সাধারণ পাইপে `stdout` বাফার হয়ে আটকে যায়? কারণ **Pseudo Terminal (PTY)**! আর কোনো CLI প্রোগ্রামে নিরাপদ পাসওয়ার্ড প্রম্পট, TUI অ্যাপ, বা CI অটোমেশন বানাতে গেলে `termios` ও `PTY` অপরিহার্য।",
      "Ever wondered why `vim`, tab-completion, and `Ctrl-C` work flawlessly over `ssh` or `tmux` while breaking over a plain pipe? The secret is the **Pseudo Terminal (PTY)** and its kernel **line discipline**. Mastering `termios` and PTYs unlocks TUIs, secure password prompts, and shell tooling.",
    ),
    mentalModel: {
      heading: t(
        "পাইপ হলো খালি নল; PTY হলো যার এক মাথায় বসানো আছে 'অদৃশ্য লাইন-ডিসিপ্লিন'!",
        "A Pipe Is a Bare Wire; a PTY Has a Kernel Line Discipline Bolted to the Slave Side",
      ),
      paragraphs: [
        t(
          "সাধারণ টার্মিনালে কার্নেলের ভেতর একটি **line discipline** মডিউল বসে থাকে—যা Backspace মুছে দেয়, `Enter` না চাপা পর্যন্ত লাইন জমিয়ে রাখে (**Canonical mode**), `Ctrl-C` দেখলেই ফোরগ্রাউন্ড প্রসেস গ্রুপে `SIGINT` পাঠায়, আর টাইপ করা অক্ষর স্ক্রিনে দেখায় (**`ECHO`**)। `vim`-এর মতো ফুল-স্ক্রিন অ্যাপ প্রতিটি অক্ষর সাথে সাথে চায় বলে **Noncanonical (`cbreak`/`raw`)** মোড চালু করে (APUE Ch. 18.2 & 18.11)!",
          "Between hardware and your shell sits the kernel **terminal line discipline**: in **canonical mode** it buffers lines, handles Backspace, echoes characters, and converts `Ctrl-C` into `SIGINT`. Full-screen editors like `vim` switch into **noncanonical (`raw`/`cbreak`)** mode to read raw bytes and `ESC` arrow sequences immediately (APUE Ch. 18.2, 18.11).",
        ),
        t(
          "কিন্তু `ssh` বা `tmux` নেটওয়ার্ক সকেটে চলে—কোনো আসল টার্মিনাল কেবল নেই! তাই **`sshd`** একটি **PTY Master** খোলে (`posix_openpt`), অনুমতি ঠিক করে (`grantpt`), লক খোলে (`unlockpt`), নাম নেয় (`ptsname`), তারপর `fork()` করে চাইল্ডে `setsid()` ডেকে **PTY Slave** খোলে এবং `stdin/stdout/stderr`-এ `dup2` করে! শেল মনে করে সে সত্যিকারের টার্মিনালেই চলছে—কারণ স্লেভের ওপরে আসল line discipline আছে! (APUE Ch. 19.2–19.4, pp. 715–729)",
          "Network logins (`ssh`) and multiplexers (`tmux`) have no physical serial cable. They allocate a **PTY Master/Slave pair** (`posix_openpt` → `grantpt` → `unlockpt` → `ptsname`), fork a child in a fresh session (`setsid`), and wire the **PTY Slave** to `stdin/stdout/stderr`. Anything written to the master flows through the line discipline into the shell—and vice versa!",
        ),
        t(
          "আর টার্মিনাল উইন্ডো টেনে ছোট-বড় করলে? `ioctl(fd, TIOCSWINSZ, &size)` কার্নেলের `struct winsize` আপডেট করে ফোরগ্রাউন্ড প্রসেস গ্রুপে **`SIGWINCH`** পাঠায়—`vim` বা `htop` তখন `TIOCGWINSZ` দিয়ে নতুন `ws_row × ws_col` পড়ে স্ক্রিন আবার এঁকে নেয় (Ch. 18.12, pp. 710–711)!",
          "Resizing your terminal window invokes `TIOCSWINSZ`, storing `ws_row × ws_col` inside the kernel and raising **`SIGWINCH`** so programs like `vim` and `htop` fetch `TIOCGWINSZ` and redraw cleanly (Ch. 18.12, pp. 710–711).",
        ),
      ],
      analogy: {
        bn: "একজন বিদেশি গেস্টের (রিমোট `ssh` ইউজার) সাথে সরাসরি কথা বলার বদলে দোভাষী (PTY Master↔Line Discipline↔Slave) রাখা: গেস্ট কী-স্ট্রোক পাঠায়, দোভাষী তা আসল টার্মিনালের ভাষায় (`Ctrl-C`, Backspace, `\r\n`) রূপান্তর করে শেলকে দেয়!",
        en: "A PTY acts like a live stage translator: `ssh` speaks raw TCP bytes into the Master, and the kernel line discipline makes the Slave behave identically to a real glass terminal for the shell!",
      },
    },
    predictPuzzle: {
      prompt: t(
        "পোর্টেবল POSIX কোডে তুমি `tcsetattr(fd, TCSAFLUSH, &buf)` কল করলে এবং এটি **`0`** রিটার্ন করলো। এর মানে কি তোমার চাওয়া **সবগুলো** `termios` ফ্ল্যাগ নিশ্চিতভাবেই সেট হয়ে গেছে (APUE Ch. 18.11, p. 705)?",
        "You call `tcsetattr(fd, TCSAFLUSH, &buf)` to enter raw mode and it returns **`0`**. Does that guarantee **every single** requested flag took effect (APUE Ch. 18.11, p. 705)?",
      ),
      answer: t(
        "**না!** POSIX নিয়ম অনুযায়ী চাওয়া পরিবর্তনগুলোর *যেকোনো একটি* সফল হলেও `tcsetattr` `0` ফেরত দিতে পারে! তাই APUE-র `tty_raw()`/`tty_cbreak()` পরেই **`tcgetattr()`** আবার ডেকে প্রতিটি ফ্ল্যাগ মিলিয়ে নেয় এবং আংশিক ব্যর্থ হলে পুরোনো `save_termios` ফিরিয়ে দেয়!",
        "**No!** POSIX lets `tcsetattr()` return `0` on **partial success** (as long as *any* requested change took effect). Always call `tcgetattr()` afterward to verify every bit stuck—just like APUE Fig. 18.20 (pp. 705–707)!",
      ),
    },
    visualizerId: "tcp-tls",
    visualizerIntro: t(
      "যেভাবে TCP স্তরের ওপর TLS বসে নিরাপদ বাইট-স্ট্রিম তৈরি করে, ঠিক সেভাবেই `ssh`/`tmux` একটি বাইট-স্ট্রিমের ওপর **PTY Master → Line Discipline → Slave** বসিয়ে পূর্ণ টার্মিনাল ইন্টারফেস গড়ে তোলে!",
      "Just as TLS wraps a raw TCP stream, `ssh` and `tmux` wrap a bidirectional byte pipe inside **PTY Master → Line Discipline → Slave** to deliver full interactive terminal semantics.",
    ),
    codeExample: {
      title: t("পাসওয়ার্ড `ECHO` অফ + `TIOCGWINSZ` উইন্ডো সাইজ ও `posix_openpt` PTY মাস্টার/স্লেভ", "Disabling `ECHO`, Reading `TIOCGWINSZ` & Allocating a Portable PTY"),
      description: t(
        "একটি পরিষ্কার C17 প্রোগ্রামে APUE Ch. 19.3-এর পূর্ণ `posix_openpt -> grantpt -> unlockpt -> ptsname` ধাপ ও Ch. 18-এর `termios` + `TIOCGWINSZ` দেখাও।",
        "Run APUE Ch. 19.3's portable PTY allocation sequence (`posix_openpt -> grantpt -> unlockpt -> ptsname`) alongside safe `termios` inspection and `TIOCGWINSZ` detection.",
      ),
      c: {
        code: `#define _XOPEN_SOURCE 600
#include <fcntl.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/ioctl.h>
#include <sys/wait.h>
#include <termios.h>
#include <unistd.h>

static int open_pty_pair(char *slave_out, size_t cap) {
    int fdm = posix_openpt(O_RDWR | O_NOCTTY); // never steal caller's ctty!
    if (fdm < 0) return -1;
    if (grantpt(fdm) < 0 || unlockpt(fdm) < 0) { close(fdm); return -1; }
    char *name = ptsname(fdm); // static buffer — copy immediately!
    if (!name || strlen(name) >= cap) { close(fdm); return -1; }
    memcpy(slave_out, name, strlen(name) + 1);
    return fdm;
}

int main(void) {
    if (isatty(STDIN_FILENO)) {
        struct winsize ws = {0};
        if (ioctl(STDIN_FILENO, TIOCGWINSZ, &ws) == 0)
            printf("Current tty: %s (%ux%u)\\n", ttyname(STDIN_FILENO), ws.ws_row, ws.ws_col);
    } else {
        printf("stdin is not a tty (pipe/redirect)\\n");
    }

    char slave_name[64];
    int fdm = open_pty_pair(slave_name, sizeof(slave_name));
    if (fdm < 0) { perror("open_pty_pair"); return 1; }
    printf("Allocated PTY slave: %s (master fd=%d)\\n", slave_name, fdm);

    pid_t pid = fork();
    if (pid == 0) {
        if (setsid() < 0) _exit(1);              // 1) become new session leader
        int fds = open(slave_name, O_RDWR);      // 2) open slave as controlling tty
        if (fds < 0) _exit(1);
        close(fdm);

        struct termios ts;
        if (tcgetattr(fds, &ts) == 0) {
            struct termios orig = ts;
            ts.c_lflag &= ~(tcflag_t)(ECHO | ECHOE | ECHOK | ECHONL);
            tcsetattr(fds, TCSAFLUSH, &ts);
            (void)tcgetattr(fds, &ts);           // verify change stuck!
            tcsetattr(fds, TCSAFLUSH, &orig);    // always restore full struct!
        }

        const char *msg = "hello-from-pty-slave\\n";
        (void)write(fds, msg, strlen(msg));
        close(fds);
        _exit(0);
    }

    char buf[64] = {0};
    ssize_t n = read(fdm, buf, sizeof(buf) - 1);
    if (n > 0) printf("Master received: %.*s", (int)n, buf);
    close(fdm);
    waitpid(pid, NULL, 0);
    return 0;
}`,
        note: {
          bn: "লক্ষ্য করো `_XOPEN_SOURCE 600` (POSIX/XSI PTY প্রোটোটাইপের জন্য), `O_NOCTTY` যাতে মাস্টার কলারের কন্ট্রোলিং টার্মিনাল না হয়, এবং চাইল্ডে `setsid()`-এর পরই স্লেভ খোলা — হুবহু APUE Fig. 19.10 (`pty_fork`, p. 728)!",
          en: "Follows APUE Fig. 19.10 verbatim: open master with `O_NOCTTY`, fork, call `setsid()` first, then open slave to acquire the child's controlling terminal!",
        },
        runCmd: "gcc -std=c17 -O2 -Wall -Wextra pty_demo.c -o pty_demo && ./pty_demo",
      },
      rust: rustStub("termios & PTY Allocation"),
      csharp: csharpStub("termios & PTY Allocation"),
    },
    keyTakeaways: [
      {
        title: t("Canonical বনাম Noncanonical (`VMIN`/`VTIME` ৪ কেস)", "Canonical vs Noncanonical `VMIN`/`VTIME`"),
        detail: t("`ICANON` চালু থাকলে লাইন-বাই-লাইন (`EOF` বাদ যায়)। বন্ধ করলে ৪টি কেস (Ch. 18.11, Fig. 18.19, p. 704): A(`MIN>0, TIME>0` interbyte timer), B(`MIN>0, TIME=0` block until MIN), C(`MIN=0, TIME>0` read timeout), D(`MIN=0, TIME=0` immediate return)।", "Noncanonical mode swaps line buffering for byte-level `VMIN`/`VTIME` rules powering editors, TUIs, and serial protocols."),
      },
      {
        title: t("`getpass` ও পূর্ণ `struct termios` সংরক্ষণ", "Safe `getpass` & Full Struct Restore"),
        detail: t("পাসওয়ার্ড পড়ার সময় `SIGINT`/`SIGTSTP` ব্লক করে `ECHO` অফ রাখো এবং শেষে *পুরো* `struct termios` ফিরিয়ে দাও—কারণ Solaris-এর মতো OS-এ `VMIN == VEOF` ও `VTIME == VEOL` হতে পারে (Ch. 18.11, p. 704)!", "Saving/restoring the whole `struct termios` prevents `VMIN=1` from corrupting `VEOF` into `Ctrl-A` on platforms that alias array subscripts!"),
      },
      {
        title: t("`cbreak` বনাম `raw` মোড", "`cbreak` vs `raw` Mode"),
        detail: t("`cbreak`-এ লাইন বাফারিং ও `ECHO` বন্ধ থাকে কিন্তু `Ctrl-C`/`Ctrl-Z` সিগন্যাল চালু থাকে (`ISIG`); `raw`-তে `ISIG`, `OPOST`, `ICRNL`, `IXON` সবই বন্ধ (Ch. 18.11, pp. 705–708)।", "Use `cbreak` for interactive menus keeping `Ctrl-C`; use `raw` for `ssh`/full binary passthrough."),
      },
      {
        title: t("PTY API চেইন ও `grantpt` `SIGCHLD` ফাঁদ", "Portable XSI PTY Sequence"),
        detail: t("`posix_openpt` → `grantpt` (`SIGCHLD` হ্যান্ডলার থাকলে unspecified!) → `unlockpt` → `ptsname` (static buffer!) → `fork` → `setsid` → `open(slave)` (+ FreeBSD-তে `TIOCSCTTY`)।", "Remember `grantpt()` may spawn a setuid helper (watch `SIGCHLD`) and `ptsname()` returns a static buffer!"),
      },
    ],
    tradeoffs: [
      {
        label: t("Plain Pipe (`pipe()`)", "Plain Pipe (`pipe()`)"),
        c: t("দ্রুত ও সরল; কিন্তু `isatty()==0` বলে `stdio` ফুল-বাফারড হয় ও `Ctrl-C`/রিসাইজ নেই", "Simple byte pipe; `isatty()==0` switches libc to full buffering"),
        rust: t("ব্যাচ CLI ডেটা প্রসেসিংয়ের জন্য সেরা", "Best for batch stdout/stderr capture"),
        csharp: t("`ProcessStartInfo.RedirectStandardOutput`", "Standard redirected streams"),
      },
      {
        label: t("PTY (`posix_openpt`)", "PTY (`posix_openpt`)"),
        c: t("পূর্ণ টার্মিনাল আচরণ (`SIGWINCH`, `ECHO`, line-buffered `stdio`), বেশি জটিল সেটআপ", "Full interactive terminal semantics (`ssh`/`tmux`/`script`)"),
        rust: t("`portable-pty` ক্রেট cross-platform PTY দেয়", "Wrapped cleanly by `portable-pty`"),
        csharp: t("Linux PTY interop বা Windows ConPTY", "Requires OS ConPTY / POSIX PTY APIs"),
      },
    ],
    quiz: [
      {
        id: "apue-tty-q1",
        question: t("Noncanonical মোডে `VMIN = 0` এবং `VTIME = 10` (১.০ সেকেন্ড) সেট করলে `read(fd, buf, 8)` কীভাবে কাজ করবে (APUE Ch. 18.11, Fig. 18.19, p. 704)?", "In noncanonical mode with `VMIN = 0` and `VTIME = 10` (1.0 s), how does `read(fd, buf, 8)` behave (APUE Fig. 18.19, p. 704)?"),
        options: [
          t("সবসময় অসীম সময় ব্লক করে থাকবে", "Blocks indefinitely forever"),
          t("টাইমার শুরু হয়; ১ সেকেন্ডের মধ্যে ডেটা এলে `[1..8]` বাইট দেয়, আর না এলে টাইমআউট শেষে **`0`** রিটার্ন করে (Case C: read timer)", "Starts a 1 s read timer: returns `[1..8]` bytes if data arrives, or returns **`0`** on timeout (Case C)"),
          t("ঠিক ১০ বাইট না আসা পর্যন্ত ব্লক করবে", "Blocks until 10 bytes arrive"),
          t("`EINTR` ছুড়ে ক্র্যাশ করবে", "Crashes with `EINTR`"),
        ],
        correctIndex: 1,
        explanation: t("`TIME` একক হলো এক-দশমাংশ সেকেন্ড (`0.1s`)। `MIN==0, TIME>0` হলো ক্লাসিক টাইমড রিড (Case C), যেখানে `MIN>0, TIME>0` হলো interbyte timer (Case A)!", "`VTIME` counts tenths of a second: Case C acts as an overall read timer returning `0` if silent."),
      },
      {
        id: "apue-tty-q2",
        question: t("`noncanonical` মোড থেকে `canonical` মোডে ফেরার সময় শুধু `VMIN`/`VTIME` না বদলে পুরো `struct termios` সেভ ও রিস্টোর করা জরুরি কেন (Ch. 18.11, p. 704)?", "Why must you save and restore the *entire* `struct termios` when toggling noncanonical mode (APUE Ch. 18.11, p. 704)?"),
        options: [
          t("কারণ `tcsetattr` আংশিক স্ট্রাক্ট নেয় না", "Because `tcsetattr` rejects small structs"),
          t("কারণ `c_ospeed` নষ্ট হয়ে যায়", "Because it corrupts `c_ospeed`"),
          t("কারণ `ECHO` চালু থাকে না", "Because `ECHO` cannot turn back on"),
          t("POSIX-এ `VMIN`/`VTIME` এবং `VEOF`/`VEOL` একই অ্যারে ইনডেক্স শেয়ার করতে পারে (যেমন Solaris)—না ফিরালে `VMIN=1` দিলে `EOF` হয়ে যাবে `Ctrl-A`!", "POSIX allows `VMIN`/`VTIME` to alias `VEOF`/`VEOL` subscripts (e.g., Solaris), so setting `VMIN=1` silently turns `EOF` into `Ctrl-A`!"),
        ],
        correctIndex: 3,
        explanation: t("পুরো স্ট্রাক্ট কপি করে রেখে `tty_reset()`/`atexit`-এ ফিরিয়ে দেওয়া সব UNIX-এ নিরাপদ।", "Saving the whole `struct termios` avoids subtle subscript aliasing bugs across UNIX variants."),
      },
      {
        id: "apue-tty-q3",
        question: t("`pty_fork()`-এ প্যারেন্ট `fork()`-এর **পরে** চাইল্ডে `setsid()` কল করে তারপর PTY slave খোলে কেন (APUE Ch. 19.4, pp. 727–728)?", "Why does `pty_fork()` wait until the child calls `setsid()` before opening the PTY slave (APUE Ch. 19.4, pp. 727–728)?"),
        options: [
          t("যাতে slave PTY নতুন সেশনের controlling terminal হিসেবে যুক্ত হয় (এবং প্যারেন্টের টার্মিনাল না বদলায়!)", "So the slave PTY becomes the controlling terminal of the child's *new* session without disturbing the parent"),
          t("কারণ প্যারেন্ট `open()` কল করতে পারে না", "Because parents cannot call `open()`"),
          t("যাতে বাফার সাইজ দ্বিগুণ হয়", "To double kernel buffer size"),
          t("কারণ `setsid()` `grantpt()`-কে বাতিল করে", "Because `setsid()` undoes `grantpt()`"),
        ],
        correctIndex: 0,
        explanation: t("FreeBSD-তে এর সাথে স্পষ্ট `ioctl(fds, TIOCSCTTY, 0)` কল করতে হয়, আর Linux/macOS/Solaris-এ নতুন সেশন লিডার হয়ে `open()` করলেই slave কন্ট্রোলিং টার্মিনাল হয়ে যায়।", "On Linux/Solaris/macOS opening a tty as a session leader acquires it as ctty; FreeBSD additionally requires `TIOCSCTTY`."),
      },
      {
        id: "apue-tty-q4",
        question: t("একটি `raw` মোড আর `cbreak` মোড টার্মিনালের মধ্যে প্রধান পার্থক্য কী (APUE Ch. 18.11, pp. 705–708)?", "What is the key difference between `cbreak` and `raw` terminal modes (APUE Ch. 18.11, pp. 705–708)?"),
        options: [
          t("`raw` মোডে লাইন-বাফারিং চালু থাকে", "`raw` keeps line buffering enabled"),
          t("`cbreak` কেবল আউটপুট বদলায়", "`cbreak` only alters output"),
          t("`cbreak`-এ `ISIG` চালু থাকায় `Ctrl-C`/`Ctrl-Z` সিগন্যাল তৈরি হয়; `raw`-তে `ISIG`, `OPOST`, `ICRNL`, `IXON` সব বিশেষ প্রসেসিং বন্ধ থাকে!", "`cbreak` keeps `ISIG` enabled so `Ctrl-C`/`Ctrl-Z` still generate signals; `raw` disables `ISIG`, `OPOST`, `ICRNL`, and `IXON` too"),
          t("দুটোর মধ্যে কোনো পার্থক্য নেই", "There is no difference"),
        ],
        correctIndex: 2,
        explanation: t("তাই `ssh` ক্লায়েন্ট `raw` মোড নেয় যাতে `Ctrl-C` লোকাল `ssh`-কে না মেরে রিমোট শেলে পৌঁছায়!", "`ssh` puts your local tty into raw mode so `Ctrl-C` travels straight across the wire to the remote process."),
      },
      {
        id: "apue-tty-q5",
        question: t("`grantpt(fdm)` কল করার আগে APUE Ch. 19.3 (p. 723) কোন বিশেষ সতর্কতা উল্লেখ করেছে?", "What subtle pitfall does APUE Ch. 19.3 (p. 723) warn about when calling `grantpt(fdm)`?"),
        options: [
          t("এটি স্বয়ংক্রিয়ভাবে `fdm` বন্ধ করে দেয়", "It automatically closes `fdm`"),
          t("এটি কেবল root ইউজারেই চলে", "It works only as root"),
          t("এটি উইন্ডো সাইজ শূন্য করে দেয়", "It zeroes the window size"),
          t("`grantpt` ভেতরে একটি setuid হেল্পার প্রোগ্রাম `fork`/`exec` করতে পারে — তাই কলার আগে থেকেই `SIGCHLD` ক্যাচ করলে আচরণ unspecified!", "`grantpt` may `fork`/`exec` a setuid helper, so behavior is unspecified if the caller is catching `SIGCHLD`"),
        ],
        correctIndex: 3,
        explanation: t("আবার `ptsname(fdm)`-এর ফেরত পাওয়া স্ট্রিংও static বাফারে থাকতে পারে বলে সাথে সাথে কপি করে নিতে হয়!", "Also remember to copy the string returned by `ptsname()` immediately before calling it again."),
      },
      {
        id: "apue-tty-q6",
        question: t("টার্মিনাল উইন্ডো রিসাইজ করলে `vim` বা `htop` কীভাবে নতুন রো/কলাম জানতে পারে (APUE Ch. 18.12, pp. 710–711)?", "How do full-screen apps like `vim` or `htop` learn that your terminal window was resized (APUE Ch. 18.12, pp. 710–711)?"),
        options: [
          t("প্রতি ১০ ms-এ `/etc/tty.conf` পড়ে", "Polling `/etc/tty.conf` every 10 ms"),
          t("কার্নেল ফোরগ্রাউন্ড প্রসেস গ্রুপে **`SIGWINCH`** পাঠায়, এবং অ্যাপ **`ioctl(fd, TIOCGWINSZ, &ws)`** দিয়ে নতুন `ws_row`/`ws_col` পড়ে", "The kernel sends **`SIGWINCH`** to the foreground process group, and the app fetches `ws_row`/`ws_col` via **`ioctl(fd, TIOCGWINSZ, &ws)`**"),
          t("`termios.c_ispeed` থেকে পড়ে", "Reading `termios.c_ispeed`"),
          t("প্রোগ্রাম রিস্টার্ট হয়ে যায়", "The kernel restarts the process"),
        ],
        correctIndex: 1,
        explanation: t("মনে রেখো: `SIGWINCH`-এর ডিফল্ট অ্যাকশন ignored — হ্যান্ডলার না বসালে প্রোগ্রাম রিসাইজ টেরই পাবে না!", "`SIGWINCH` is ignored by default; interactive UIs install a handler (often just setting a `volatile sig_atomic_t` flag)."),
      },
    ],
    furtherReading: [
      {
        title: "Advanced Programming in the UNIX Environment, 3e",
        author: "W. Richard Stevens & Stephen A. Rago",
        section: t(
          "Ch 18 — Terminal I/O (book pp. 671–713 / PDF pp. 705–747: §18.10 getpass, §18.11 VMIN/VTIME & tty_raw, §18.12 TIOCGWINSZ/SIGWINCH)",
          "Ch 18 — Terminal I/O (book pp. 671–713 / PDF pp. 705–747: §18.10 getpass, §18.11 VMIN/VTIME & tty_raw, §18.12 TIOCGWINSZ/SIGWINCH)",
        ),
      },
      {
        title: "Advanced Programming in the UNIX Environment, 3e",
        author: "W. Richard Stevens & Stephen A. Rago",
        section: t(
          "Ch 19 — Pseudo Terminals (book pp. 715–741 / PDF pp. 749–775: §19.2 Overview, §19.3 posix_openpt/grantpt/unlockpt/ptsname, §19.4 pty_fork)",
          "Ch 19 — Pseudo Terminals (book pp. 715–741 / PDF pp. 749–775: §19.2 Overview, §19.3 posix_openpt/grantpt/unlockpt/ptsname, §19.4 pty_fork)",
        ),
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে ৫টি Terminal & PTY শব্দ", "Five Core Terminal & PTY Terms"),
        intro: t("টার্মিনাল I/O-এর ম্যানপেজ পড়া সহজ করতে এই ৫টি শব্দ মনে রাখো।", "These five terms demystify POSIX terminals and `ssh`/`tmux`."),
        terms: [
          { term: "Line Discipline", meaning: t("কার্নেলের ইনপুট/আউটপুট প্রক্রিয়াকরণ স্তর যা Backspace, `ECHO`, `\r\n` ও `Ctrl-C` সামলায়।", "Kernel module handling line editing, echo, CR/NL translation, and signal keys.") },
          { term: "`ICANON` (Canonical)", meaning: t("লাইন-বাই-লাইন ইনপুট মোড; `Enter` বা `EOF` (`Ctrl-D`) না আসা পর্যন্ত `read` অপেক্ষা করে।", "Default line-buffered input mode; `EOF` is discarded, delimiters returned.") },
          { term: "`VMIN` & `VTIME`", meaning: t("Noncanonical মোডে সর্বনিম্ন বাইট সংখ্যা ও ০.১ সেকেন্ড এককে টাইমআউট নির্ধারণকারী `c_cc` এন্ট্রি।", "Noncanonical byte count and tenths-of-a-second timeout parameters.") },
          { term: "`TCSAFLUSH`", meaning: t("`tcsetattr` ফ্ল্যাগ যা আউটপুট শেষ হওয়া পর্যন্ত অপেক্ষা করে এবং জমে থাকা ইনপুট ফেলে দেয় (পাসওয়ার্ডের জন্য আদর্শ!)।", "Waits for output drain and discards unread input before applying attributes.") },
          { term: "PTY Master / Slave", meaning: t("দুটি জোড়া ডিভাইস: মাস্টারে লেখা মানে স্লেভের কিবোর্ড ইনপুট, স্লেভে লেখা মানে মাস্টারের আউটপুট!", "Master acts as the emulator; slave acts as the child shell's controlling terminal.") },
        ],
      },
      naiveExample: {
        heading: t("প্রথম চেষ্টা: `ECHO` অফ করে পাসওয়ার্ড নেওয়ার সময় `Ctrl-C` চাপলে টার্মিনাল নষ্ট!", "First Attempt: Password Prompt Leaves Terminal Blind on `Ctrl-C`"),
        intro: t("ধরো `ECHO` বন্ধ করলে কিন্তু `SIGINT`/`SIGTSTP` ব্লক করলে না। ইউজার পাসওয়ার্ড দিতে গিয়ে `Ctrl-C` চাপল—এখন সে শেলে ফিরে গেলেও যা টাইপ করছে কিছুই আর দেখা যাচ্ছে না!", "If a user hits `Ctrl-C` or `Ctrl-Z` while `ECHO` is off, the shell inherits a blind terminal until someone types `reset`!"),
        lang: "c",
        code: `tcgetattr(fd, &ts);
ts.c_lflag &= ~ECHO;
tcsetattr(fd, TCSAFLUSH, &ts);
fgets(pass, sizeof(pass), stdin); // user hits Ctrl-C here -> ECHO stays OFF forever!`,
        output: `$ (user types 'ls' and sees nothing on screen until running 'stty echo' or 'reset'!)`,
        whyItFailed: [
          t("সিগন্যাল ডিফল্টভাবে প্রসেসকে সাথে সাথে মেরে দেয়—তাই রিস্টোর লাইনটি কখনোই চালানো হয়নি!", "An unblocked `SIGINT` kills the process before attributes are restored."),
          t("APUE-র `getpass` (Fig. 18.17, p. 701) তাই **`sigprocmask(SIG_BLOCK)`** দিয়ে `SIGINT` ও `SIGTSTP` আটকে রাখে এবং `atexit`/`tty_reset` দিয়ে পুনরুদ্ধার নিশ্চিত করে!", "Block `SIGINT`/`SIGTSTP` (and restore the saved `struct termios` via `TCSAFLUSH`) before returning or re-raising signals."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: `isatty()` ও `ctermid()` দিয়ে সঠিক টার্মিনাল যাচাই", "Step 1: Open Controlling Terminal Safely (`ctermid`)"),
          explain: t("`stdin` যদি পাইপ হয় (`cat pass | app`), তখন `tcgetattr(0, ...)` `ENOTTY` দেয়! `getpass` তাই `ctermid(NULL)` (`/dev/tty`) খোলে যাতে রিডাইরেকশনের পরও পাসওয়ার্ড সরাসরি মানুষের স্ক্রিন থেকে আসে (Ch. 18.10, pp. 700–701)।", "Checking `isatty()` prevents crashing on pipes, while `ctermid(NULL)` locates the real controlling terminal even when stdin/stdout are redirected."),
          lang: "c",
          code: `// FILE *fp = fopen(ctermid(NULL), "r+");
// if (fp == NULL) /* no controlling tty! */`,
          output: `Reads password from /dev/tty even when stdout is redirected`,
          breakdown: [t("মনে রেখো: `stty sane` বা `reset` নষ্ট টার্মিনাল ঠিক করে!", "Every systems engineer knows `stty sane` by heart when a crashed TUI leaves raw mode stuck.")],
        },
        {
          stepTitle: t("ধাপ ২: `VMIN`/`VTIME` ৪টি কেসের ম্যাট্রিক্স", "Step 2: Memorize the 4 `VMIN`/`VTIME` Cases"),
          explain: t("A(`MIN>0, TIME>0`): ১ম বাইটের পর টাইমার চালু; B(`MIN>0, TIME=0`): `MIN` বাইট না আসা পর্যন্ত ব্লক; C(`MIN=0, TIME>0`): তৎক্ষণাৎ টাইমার শুরু, শূন্য হলে `0` রিটার্ন; D(`MIN=0, TIME=0`): সাথে সাথে পোলিং রিটার্ন।", "Case B (`MIN=1, TIME=0`) powers `vim`; Case C (`MIN=0, TIME>0`) powers timed key reads; Case D acts like `O_NONBLOCK`."),
          lang: "c",
          code: `// Case B (byte-by-byte blocking, like APUE tty_raw):
// buf.c_cc[VMIN] = 1; buf.c_cc[VTIME] = 0;`,
          output: `read(fd, &c, 1) returns immediately on every single keypress`,
          breakdown: [t("ফাংশন-কী (`F7`, অ্যারো কী) একটি বাইট নয় বরং `ESC [ ...` মাল্টি-বাইট সিকোয়েন্স পাঠায় (Ch. 18.11, p. 710)!", "Arrow and function keys emit multi-byte ANSI escape sequences starting with `0x1B` (`ESC`).")],
        },
        {
          stepTitle: t("ধাপ ৩: `tcsetattr` + `tcgetattr` ডাবল-চেক", "Step 3: Guard Against `tcsetattr` Partial Success"),
          explain: t("APUE Fig. 18.20 (pp. 705–707): `tcsetattr` `0` দিলেও `tcgetattr` ডেকে প্রতিটি বিট আসলেই বদলেছে কি না যাচাই করো—নাহলে রোলব্যাক করো!", "POSIX allows silent partial application; always read back with `tcgetattr` to confirm critical flags."),
          lang: "c",
          code: `// if (tcsetattr(fd, TCSAFLUSH, &buf) < 0) return -1;
// if (tcgetattr(fd, &verify) < 0 || (verify.c_lflag & ECHO)) { /* rollback! */ }`,
          output: `Verified terminal mode transitions`,
          breakdown: [t("শুধু `~ECHO` করলেই চলে না, `~ECHOE | ~ECHOK | ~ECHONL` বন্ধ করলে নিউলাইনও নিয়ন্ত্রিত থাকে।", "Clearing `ECHONL` stops echoing even Enter during hidden password entry.")],
        },
        {
          stepTitle: t("ধাপ ৪: `script(1)` ও `coprocess` বাফারিং সমস্যায় PTY!", "Step 4: Why `pty` Fixes Coprocess `stdio` Deadlocks"),
          explain: t("পাইপে চালালে চাইল্ডের `stdout` ফুল-বাফারড হয়ে ডেডলক ঘটায় (APUE Ch. 19.1, p. 715 ও 19.6)! কিন্তু চাইল্ডকে PTY-এর পেছনে চালালে তার কাছে `isatty()==1` মনে হয় বলে সে line-buffered থাকে—সোর্স কোড ছাড়াই বাফারিং সমাধান!", "Running an interactive program behind a PTY tricks libc into line-buffering stdout—solving classic coprocess pipe deadlocks without recompiling!"),
          lang: "c",
          code: `// Pipe: coprocess stdout is FULLY buffered -> hangs waiting for 4KB!
// PTY:  isatty(1) == 1 -> LINE buffered -> flushes on every '\\n'!`,
          output: `Works with unmodified binaries like python/bc/ssh/gdb`,
          breakdown: [t("এটাই `expect`, `unbuffer`, ও `script(1)` টুলের মূল কৌশল!", "Tools like `script(1)`, `expect`, and `tmux` all rely on this exact PTY illusion.")],
        },
      ],
      symbolWarning: {
        title: t("সতর্কতা: `termios` ও PTY-র ৪টি বাস্তব খুঁটিনাটি", "Watch Out: Four Terminal & PTY Gotchas"),
        items: [
          { symbol: "EIO on PTY Master", context: t("চাইল্ড slave বন্ধ করলে", "EOF signal on Linux"), meaning: t("Linux-এ slave প্রসেস বেরিয়ে গেলে master-এ `read()` প্রায়ই `0` নয়, `-1` with `errno = EIO` দেয়—এটা স্বাভাবিক বন্ধের সংকেত!", "On Linux, reading the PTY master after the slave closes commonly returns `-1`/`EIO` instead of `0` EOF.") },
          { symbol: "`OPOST` off in `raw`", context: t("`\n` বনাম `\r\n`", "Staircase text"), meaning: t("`raw` মোডে `\\n` স্বয়ংক্রিয়ভাবে `\\r\\n` হয় না—তাই আউটপুট সিঁড়ির মতো বেঁকে যায়! প্রোগ্রামকে নিজেই `\\r\\n` লিখতে হয় (Ch. 18.11, p. 710)।", "Disabling `OPOST` stops `NL -> CR+NL` conversion, creating staircase output unless you emit `\\r\\n`.") },
          { symbol: "Static `ptsname()`", context: t("থ্রেড সেফটি", "Buffer overwrite"), meaning: t("পরের বার `ptsname()` কল করলেই আগের স্ট্রিং ওভাররাইট হতে পারে; মাল্টি-থ্রেড সার্ভারে `ptsname_r()` ব্যবহার করো!", "Copy `ptsname()` immediately, or use Linux's reentrant `ptsname_r()`.") },
          { symbol: "`SIGQUIT` in `getpass`", context: t("APUE Ch. 18.10, p. 702", "Leftover Ctrl-\\"), meaning: t("প্রাচীন `getpass`-এ `SIGQUIT` (`Ctrl-\\`) ব্লক না থাকলে প্রোগ্রাম মরে `ECHO` অফ রেখে যেতে পারে—সর্বদা রিস্টোর করো।", "Don't forget `SIGQUIT` (`Ctrl-\\`) if hardening password prompts against leaving echo disabled.") },
        ],
      },
      traps: [
        {
          title: t("Trap 1 (C): PTY মাস্টার খোলায় `O_NOCTTY` বাদ দেওয়া!", "Trap 1 (C): Opening a PTY Slave or Master Without `O_NOCTTY`"),
          severity: "crash",
          lang: "c",
          incorrectCode: `int fdm = posix_openpt(O_RDWR); // on some systems may affect ctty!`,
          errorOutput: `(Subtle session bug: daemon accidentally acquires a controlling terminal!)`,
          correctCode: `int fdm = posix_openpt(O_RDWR | O_NOCTTY);`,
          explanation: t("প্যারেন্টে `O_NOCTTY` রাখলে কেবল চাইল্ডই `setsid()`-এর পর slave-কে নিজের কন্ট্রোলিং টার্মিনাল নেবে (Ch. 19.3, p. 723)।", "Pass `O_NOCTTY` in the parent so only the forked child acquires the controlling terminal."),
        },
        {
          title: t("Trap 2 (C): `SIGWINCH` হ্যান্ডলারের ভেতরে `printf()` ডাকা!", "Trap 2 (C): Calling Non-Async-Signal-Safe `printf()` Inside `SIGWINCH`"),
          severity: "crash",
          lang: "c",
          incorrectCode: `static void sig_winch(int signo) {
    (void)signo;
    printf("Resized!\\n"); // unsafe inside signal handler!
}`,
          errorOutput: `(Potential stdio deadlock if SIGWINCH arrives while main thread holds stdout lock!)`,
          correctCode: `static volatile sig_atomic_t need_resize = 0;
static void sig_winch(int signo) {
    (void)signo;
    need_resize = 1; // async-signal-safe! Handle ioctl + redraw in main loop
}`,
          explanation: t("APUE Ch. 18.12 উদাহরণ সহজ রাখতে `printf` দেখালেও প্রোডাকশন কোডে সর্বদা `volatile sig_atomic_t` ফ্ল্যাগ + মেইন লুপে `TIOCGWINSZ` ব্যবহার করবে!", "In production code, set a `volatile sig_atomic_t` flag in the handler and call `TIOCGWINSZ` outside signal context."),
        },
        {
          title: t("Trap 3 (C): `raw` মোড থেকে `tty_reset()` না করেই এক্সিট করা", "Trap 3 (C): Exiting a Program Without Restoring `termios`"),
          severity: "perf",
          lang: "c",
          incorrectCode: `tty_raw(STDIN_FILENO);
if (parse_error) return 1; // terminal stuck in raw mode!`,
          errorOutput: `(User shell stops echoing commands and newlines print like a staircase!)`,
          correctCode: `// Register atexit(restore_tty) or goto cleanup:
int rc = 0;
tty_raw(STDIN_FILENO);
if (parse_error) { rc = 1; goto cleanup; }
cleanup:
tty_reset(STDIN_FILENO);
return rc;`,
          explanation: t("APUE Fig. 18.20 (p. 705) ঠিক এই জন্যই `tty_atexit` হ্যান্ডলার দেয় যাতে যেকোনো স্বাভাবিক রিটার্নে টার্মিনাল সুস্থ থাকে।", "Always pair terminal mode switches with an `atexit` handler or single-exit cleanup block."),
        },
      ],
      advancedDive: {
        heading: t("`ssh`, `tmux` ও Window Resize Forwarding-এর পূর্ণ প্রবাহ", "End-to-End Architecture of `ssh` & `tmux`"),
        intro: t("আগের লেসনের `poll`/`select` + এই লেসনের `PTY` + `SIGWINCH` মিলে কী দারুণ সিস্টেম তৈরি হয়!", "Combine nonblocking multiplexing (`poll`), PTYs, and `SIGWINCH` to see how remote shells really work."),
        blocks: [
          {
            title: t("১. `ssh` লুপের দুই দিকের পাম্প", "1. Bidirectional Pumping in `ssh`"),
            body: t("ক্লায়েন্টে: স্থানীয় টার্মিনাল `raw` মোডে থাকে -> কিবোর্ড থেকে `poll()` করে TCP সকেটে পাঠায় -> সার্ভার (`sshd`) TCP থেকে পড়ে **PTY Master**-এ লেখে -> কার্নেল line discipline প্রক্রিয়া করে **PTY Slave** (`bash`)-এ দেয়! আর স্থানীয় উইন্ডো রিসাইজ করলে `SIGWINCH` -> `TIOCGWINSZ` -> এনক্রিপ্টেড `window-change` প্যাকেট -> রিমোট `TIOCSWINSZ` -> রিমোট `vim`-এ `SIGWINCH`!", "Two event loops bridge local raw tty ↔ encrypted TCP ↔ remote PTY master/slave, even forwarding `TIOCGWINSZ` dimensions end-to-end."),
          },
          {
            title: t("২. `tmux` ডিটাচড সেশন কীভাবে বাঁচে?", "2. Why `tmux` Sessions Survive SSH Disconnect"),
            body: t("`tmux` সার্ভার ডেমন (APUE Ch. 13) নিজেই সব **PTY Master** ধরে রাখে! `ssh` কেটে গেলে শুধু ক্লায়েন্ট ভিউয়ার বিচ্ছিন্ন হয়, PTY Master ও চাইল্ড শেল জীবিত থাকে—পরে নতুন করে `tmux attach` করলেই আবার স্ক্রিন পাম্পিং শুরু হয়!", "The `tmux` daemon owns the PTY masters independently of your SSH connection, letting processes live through network drops."),
          },
        ],
        checklist: [
          t("সব `termios` পরিবর্তনে পুরো স্ট্রাক্ট সেভ করো এবং `tcgetattr` দিয়ে যাচাই করো।", "Snapshot the entire `struct termios` and verify changes via `tcgetattr`."),
          t("`ECHO` অফ করার সময় `SIGINT`/`SIGTSTP`/`SIGQUIT` সামলাও যাতে টার্মিনাল অন্ধ না হয়।", "Guard hidden prompts against signals leaving `ECHO` permanently disabled."),
          t("PTY allocate করার সময় `O_NOCTTY`, `setsid()`-এর পর slave `open()` ও `ptsname()` কপি নিশ্চিত করো।", "Follow `O_NOCTTY` -> `fork` -> `setsid` -> `open(slave)` verbatim."),
          t("`SIGWINCH` হ্যান্ডলারে কেবল `volatile sig_atomic_t` ফ্ল্যাগ সেট করো।", "Keep `SIGWINCH` handlers strictly async-signal-safe."),
        ],
      },
      practicePrompt: {
        title: t("মিনি চ্যালেঞ্জ: `ECHO`-মুক্ত নিরাপদ CLI পাসওয়ার্ড রিডার", "Mini Challenge: Safe `read_password` With Signal Block & Restore"),
        prompt: t(
          "C-তে `int read_password(char *buf, size_t cap)` লেখো যা `isatty(STDIN_FILENO)` চেক করবে, `SIGINT`/`SIGTSTP` ব্লক করবে, `ECHO|ECHOE|ECHOK|ECHONL` বন্ধ করে `fgets` দিয়ে পাসওয়ার্ড পড়বে, শেষে ট্রেইলিং `\\n` মুছে মূল `struct termios` ও সিগন্যাল মাস্ক ফিরিয়ে দেবে।",
          "Write `int read_password(char *buf, size_t cap)` in C that blocks `SIGINT`/`SIGTSTP`, disables echo flags using `TCSAFLUSH`, reads one line safely via `fgets`, strips `'\\n'`, and restores both `termios` and signal mask.",
        ),
        hint: t("APUE Fig. 18.17 (p. 701)-এর প্যাটার্ন ব্যবহার করো—`sigprocmask(SIG_BLOCK, &sig, &osig)`, `tcgetattr`, `tcsetattr(TCSAFLUSH)`, `fgets`, `strcspn(buf, \"\\n\")`, এবং শেষে `tcsetattr` + `sigprocmask(SIG_SETMASK)`!", "Save both `orig` termios and `osig` mask, and restore both before returning on every path."),
        lang: "c",
        sampleSolution: `#define _POSIX_C_SOURCE 200809L
#include <signal.h>
#include <stdio.h>
#include <string.h>
#include <termios.h>
#include <unistd.h>

int read_password(char *buf, size_t cap) {
    if (!buf || cap == 0 || !isatty(STDIN_FILENO)) return -1;
    sigset_t sig, osig;
    sigemptyset(&sig);
    sigaddset(&sig, SIGINT);
    sigaddset(&sig, SIGTSTP);
    sigprocmask(SIG_BLOCK, &sig, &osig);

    struct termios orig, noecho;
    if (tcgetattr(STDIN_FILENO, &orig) < 0) {
        sigprocmask(SIG_SETMASK, &osig, NULL);
        return -1;
    }
    noecho = orig;
    noecho.c_lflag &= ~(tcflag_t)(ECHO | ECHOE | ECHOK | ECHONL);
    tcsetattr(STDIN_FILENO, TCSAFLUSH, &noecho);

    int ok = (fgets(buf, (int)cap, stdin) != NULL) ? 0 : -1;
    if (ok == 0) buf[strcspn(buf, "\\n")] = '\\0';

    tcsetattr(STDIN_FILENO, TCSAFLUSH, &orig);
    sigprocmask(SIG_SETMASK, &osig, NULL);
    return ok;
}`,
      },
      nextBridge: {
        text: t(
          "এখন আমরা APUE-র শেষ ক্যাপস্টোন অধ্যায়ে পৌঁছে গেছি! Stevens কীভাবে byte-range `fcntl` লক, `readv`/`writev`, hash-chain `.idx` ও `.dat` ফাইল দিয়ে একটি **মাল্টি-প্রসেস ডাটাবেস লাইব্রেরি (`libdb`)** বানালেন — এবং **HTTP/1.1 + IPP নেটওয়ার্ক প্রিন্টার ডেমন (`printd`)** ডিজাইন করলেন? চলো দেখি!",
          "Ready for the APUE capstone? Watch Stevens combine `fcntl` byte-range locking, `readv`/`writev`, hash-chained `.idx` + `.dat` files into a concurrent **Database Library (`libdb`)**, plus Ch. 21's **HTTP/1.1 + IPP `printd` daemon!**",
        ),
        nextSlug: "apue-db-library-capstone",
        nextTitle: t("APUE Capstone: `libdb` ও IPP নেটওয়ার্ক প্রিন্টার", "APUE Capstone: `libdb` & IPP Network Printer"),
      },
    },
  },

  // =========================================================================
  // LESSON 454: Database Library Capstone & Network Printer Client (APUE Ch. 20 & 21)
  // =========================================================================
  {
    slug: "apue-db-library-capstone",
    stageId: 1,
    order: 454,
    cCurriculumTier: 4,
    codeMode: "c-only",
    title: t(
      "APUE Capstone: `libdb` (`.idx`/`.dat` + `fcntl` লক) ও HTTP/IPP ক্লায়েন্ট ডিজাইন",
      "APUE Capstone: `libdb` (`.idx`/`.dat` + `fcntl` Locks) & HTTP/IPP Protocol Clients",
    ),
    shortTitle: t("`libdb` & IPP Capstone", "`libdb` & IPP Capstone"),
    summary: t(
      "পুরো APUE-র সিন্থেসিস! Stevens-এর মাল্টি-প্রসেস key-value ইঞ্জিন **`libdb`** (`.idx` হ্যাশ চেইন ও ফ্রি-লিস্ট, `.dat` রেকর্ড, ASCII পোর্টেবিলিটি, coarse বনাম fine-grained `fcntl` লকিং, `stdio` বর্জন ও Ch. 20.9 বেঞ্চমার্ক চমক!) এবং Ch. 21-এর **`printd` + HTTP/1.1 + IPP/1.1** ফ্রেমিং ও least-privilege ডিজাইন।",
      "The grand synthesis of APUE: Stevens' concurrent key-value library **`libdb`** (`.idx` hash chains & free list, `.dat` records, ASCII portability, coarse vs fine-grained `fcntl` byte-range locking, why `stdio` is banned, and Ch. 20.9 benchmark surprises) plus Ch. 21's **HTTP/1.1 + IPP/1.1** framing and least-privilege `printd` daemon.",
    ),
    readMinutes: 25,
    difficulty: "Advanced",
    prerequisites: ["apue-terminals-ptys-termios"],
    whyItMatters: t(
      "SQLite, BoltDB, LMDB বা Redis-এর ভেতরের স্টোরেজ ইঞ্জিন কীভাবে ডিস্ক অফসেট, ফ্রি-লিস্ট, হ্যাশ বাকেট, ও মাল্টি-প্রসেস ফাইল লক সামলায়—তার সবচেয়ে পরিষ্কার রিয়েল-ওয়ার্ল্ড পাঠ হলো APUE Ch. 20! আর নেটওয়ার্ক সার্ভারে প্রটোকল ফ্রেমিং (`HTTP` → binary `IPP` Big-Endian হেডার) ও least-privilege ড্রপ বোঝায় Ch. 21।",
      "Every real embedded store (SQLite, LMDB, BoltDB) starts from the exact trade-offs inside APUE Ch. 20's `libdb`: index vs data separation, free-space reuse, locking granularity, and crash consistency. Ch. 21 completes the tour with binary protocol framing over HTTP/TCP and dropping root privileges.",
    ),
    mentalModel: {
      heading: t(
        "একটা লাইব্রেরির কার্ড ক্যাটালগ (`.idx`) + মূল তাক (`.dat`) + আলমারি-ভিত্তিক তালা!",
        "A Card Catalog (`.idx`), Bookshelves (`.dat`), and Per-Drawer Locks",
      ),
      paragraphs: [
        t(
          "পুরোনো `dbm`, `ndbm`, `gdbm` ও 4.4BSD `db(3)` লাইব্রেরিগুলোতে মাল্টি-প্রসেস রাইট কনকারেন্সি ছিল না! তাই Stevens (APUE Ch. 20.2–20.4, pp. 743–748) বানান **`libdb`**: দুটি ফাইল—**`.idx`** (প্রথমে `free_ptr`, তারপর ফিক্সড হ্যাশ টেবিলের `chain_ptr`গুলো, শেষে প্রতিটি ইনডেক্স রেকর্ড `chain_ptr | idx_len | key | sep | dat_off | sep | dat_len | \\n`) এবং **`.dat`** (আসল ডেটা + `\\n`)। সব অফসেট **ASCII স্ট্রিং** হিসেবে রাখায় ৩২/৬৪-বিট ও Little/Big-Endian মেশিনে একই ফাইল কাজ করে!",
          "Because `dbm`, `ndbm`, `gdbm`, and 4.4BSD `db(3)` lacked multi-process concurrency, Stevens built **`libdb`** across two files: **`.idx`** (ASCII `free_ptr` + fixed hash-chain heads + chained index records pointing to data offsets/lengths) and **`.dat`** (payload strings + `\\n`). ASCII offsets trade a few bytes for effortless cross-architecture portability!",
        ),
        t(
          "একাধিক প্রসেস একই সাথে আপডেট করলে কী হবে? **Coarse locking** byte 0-তে পুরো DB তালা দিয়ে রাখে (সহজ, কিন্তু ধীর!)। **Fine-grained locking** (Ch. 20.6, p. 752) কেবল সংশ্লিষ্ট **hash chain**, **free list**, বা ফাইলের **append প্রান্ত** লক করে—তাই দুটি প্রসেস আলাদা বাকেটে একসাথে লিখতে পারে! আর **কখনোই `stdio` (`fgets`/`fprintf`) নয়**, কারণ এক প্রসেসের user-space বাফার অন্য প্রসেসের পরিবর্তন দেখতে পায় না—সবসময় সরাসরি `read`/`readv`/`write`/`writev`!",
          "**Coarse locking** locks byte 0 of `.idx` for the whole DB; **fine-grained locking** locks only the target **hash chain**, **free list**, or file **append end** so peers work in parallel. Crucially, `libdb` bans `stdio`—only direct `read`/`readv`/`write`/`writev` stay coherent with cross-process `fcntl` locks!",
        ),
        t(
          "আর Ch. 21 (pp. 789–795)-এ `printd` ডেমন দেখায় কীভাবে একটি রিয়েল মাল্টি-থ্রেডেড নেটওয়ার্ক সার্ভিস বানায়: **IPP/1.1** (`version 2B | op/status 2B | req_id 4B | attributes | end-of-attributes tag 1B` + print payload) চলে **HTTP** এর ওপর **TCP**-তে, আর `printd` প্রিভিলেজড পোর্টে `bind()` করেই **`root` ছেড়ে `lp` ইউজারে নেমে আসে** (**least privilege**)!",
          "Ch. 21 closes APUE with `printd`: layering binary **IPP/1.1** headers (`2B version | 2B op/status | 4B req_id | attrs | 1B end tag`) atop **HTTP/TCP**, while binding a privileged port as `root` and immediately dropping to `lp` (**least privilege**)!",
        ),
      ],
      analogy: {
        bn: "Coarse locking হলো পুরো লাইব্রেরিতে একবারে ১ জনকে ঢুকতে দেওয়া; Fine-grained locking মানে শুধু যে তাকটা (hash chain) বদলাচ্ছে সেই তাকটাই লক করা—বাকি সবাই নির্বিঘ্নে বই পড়তে পারবে!",
        en: "Coarse locking puts one padlock on the library front door; fine-grained locking locks only the single catalog drawer you are updating while other readers browse freely.",
      },
    },
    predictPuzzle: {
      prompt: t(
        "APUE Ch. 20.9-এর বেঞ্চমার্কে `advisory fine-grained` বনাম `mandatory fine-grained` `fcntl` লকিং তুলনা করলে কোনটি দ্রুত ছিল—এবং কত শতাংশ পার্থক্য (APUE book p. 785 / PDF p. 819)?",
        "In APUE Ch. 20.9's multi-process benchmark, how did **mandatory** fine-grained locking compare against **advisory** fine-grained locking in system CPU time (book p. 785 / PDF p. 819)?",
      ),
      answer: t(
        "**Advisory লকিং অনেক দ্রুত!** Mandatory লকিংয়ে প্রতিটি `read()`/`write()` কার্নেলে লক চেক করতে হয় বলে কনকারেন্সি বাড়লে system CPU সময় **২০% থেকে ৭৬% পর্যন্ত বেড়ে যায়**! (আর মজার বোনাস: Stevens প্রথম টেস্টে CPU frequency scaling-এর কারণে ভুল বেঞ্চমার্ক দেখেছিলেন—পাওয়ার-সেভিং বন্ধ করে আসল ফল বের করেন!)",
        "**Advisory locking wins handily!** Mandatory locking forces lock checks inside every `read`/`write`, inflating system CPU time by **20% to 76%** as concurrency scales! (Bonus lesson on p. 785: Stevens caught OS CPU frequency scaling distorting his initial coarse-vs-fine timings!)",
      ),
    },
    visualizerId: "btree-lsm",
    visualizerIntro: t(
      "নিচের স্টোরেজ ইঞ্জিন ভিজ্যুয়ালাইজারের মতোই `libdb` আলাদা ইনডেক্স ও ডেটা ফাইল রাখে—তবে B-Tree বা LSM-এর বদলে এটি সহজ ফিক্সড হ্যাশ চেইন + `fcntl` বাউন্ড-রেঞ্জ লকিং ব্যবহার করে!",
      "Like modern B-Tree/LSM engines below, `libdb` separates index lookup metadata (`.idx`) from record storage (`.dat`), trading crash WAL/range queries for compact hash-chain simplicity.",
    ),
    codeExample: {
      title: t("মিনি `libdb` `.idx`/`.dat` স্ট্রাকচার + `fcntl` Byte-Range লক ও IPP হেডার এনকোডার", "Mini `libdb` Hash-Bucket `fcntl` Lock & Big-Endian IPP/1.1 Header Encoder"),
      description: t(
        "APUE Ch. 20-এর হ্যাশ-বাকেট `fcntl` লক হেল্পার + সরাসরি `writev` রেকর্ড ফরম্যাটিং এবং Ch. 21-এর Big-Endian IPP/1.1 হেডার এনকোডার একসাথে চালিয়ে দেখো!",
        "Demonstrate fine-grained hash-bucket `fcntl` locking with `writev` record framing (APUE Ch. 20) plus a zero-padding Big-Endian IPP/1.1 header encoder (APUE Ch. 21).",
      ),
      c: {
        code: `#define _POSIX_C_SOURCE 200809L
#include <fcntl.h>
#include <stdint.h>
#include <stdio.h>
#include <string.h>
#include <sys/uio.h>
#include <unistd.h>

#define PTR_SZ      6
#define HASH_BUCKETS 137

static unsigned long db_hash(const char *key) {
    unsigned long h = 0, i = 1;
    for (const char *p = key; *p; p++, i++)
        h += (unsigned long)(unsigned char)(*p) * i;
    return h % HASH_BUCKETS;
}

static int lock_chain(int idxfd, unsigned long bucket, short type) {
    // Byte 0..PTR_SZ-1 = free_ptr; each hash chain slot = PTR_SZ bytes
    off_t offset = (off_t)(PTR_SZ + bucket * PTR_SZ);
    struct flock fl = {
        .l_type   = type,      // F_RDLCK, F_WRLCK, or F_UNLCK
        .l_whence = SEEK_SET,
        .l_start  = offset,
        .l_len    = PTR_SZ,
    };
    return fcntl(idxfd, F_SETLKW, &fl);
}

static void encode_ipp_hdr(uint8_t out[9], uint16_t op_or_status, uint32_t req_id) {
    out[0] = 1; out[1] = 1; // IPP version 1.1 (no struct padding!)
    out[2] = (uint8_t)(op_or_status >> 8);
    out[3] = (uint8_t)(op_or_status & 0xFF);
    out[4] = (uint8_t)(req_id >> 24);
    out[5] = (uint8_t)(req_id >> 16);
    out[6] = (uint8_t)(req_id >> 8);
    out[7] = (uint8_t)(req_id & 0xFF);
    out[8] = 0x03;          // end-of-attributes-tag (RFC 2910)
}

int main(void) {
    const char *key = "alice", *val = "role=admin";
    unsigned long b = db_hash(key);
    printf("libdb bucket for '%s' = %lu (lock offset=%ld, len=%d)\\n",
           key, b, (long)(PTR_SZ + b * PTR_SZ), PTR_SZ);

    // Format one .dat record via gather writev (no stdio buffer staleness!)
    char nl = '\\n';
    struct iovec iov[2] = {
        { .iov_base = (void *)val, .iov_len = strlen(val) },
        { .iov_base = &nl,         .iov_len = 1 },
    };
    printf("Prepared writev record bytes = %zu\\n", iov[0].iov_len + iov[1].iov_len);

    // Encode a binary IPP 1.1 Print-Job (0x0002) header
    uint8_t ipp[9];
    encode_ipp_hdr(ipp, 0x0002u, 42u);
    printf("IPP/1.1 header (9B wire): ");
    for (int i = 0; i < 9; i++) printf("%02X ", ipp[i]);
    printf("\\n");
    (void)lock_chain;
    return 0;
}`,
        note: {
          bn: "লক্ষ্য করো: `lock_chain` প্রতিটি হ্যাশ বাকেটের ঠিক ৬-বাইট স্লটটাই লক করে (ফ্রি-লিস্ট ও অন্য বাকেট মুক্ত থাকে!)—আর `encode_ipp_hdr` কোনো struct padding ছাড়াই হুবহু RFC 2910/APUE Fig. 21.3-এর ৯-বাইট Big-Endian হেডার তৈরি করে!",
          en: "`lock_chain` locks just one 6-byte hash-bucket slot inside `.idx` so peer buckets run concurrently, and `encode_ipp_hdr` emits the exact 9-byte Big-Endian IPP/1.1 header from APUE Fig. 21.3 with zero padding.",
        },
        runCmd: "gcc -std=c17 -O2 -Wall -Wextra libdb_ipp.c -o libdb_ipp && ./libdb_ipp",
      },
      rust: rustStub("APUE libdb & IPP/1.1 Framing"),
      csharp: csharpStub("APUE libdb & IPP/1.1 Framing"),
    },
    keyTakeaways: [
      {
        title: t("`.idx` + `.dat` বিচ্ছেদ ও ASCII পোর্টেবিলিটি", "Two-File `.idx`/`.dat` Layout"),
        detail: t("`free_ptr` + ফিক্সড হ্যাশ টেবিল (`.idx`) এবং রেকর্ড পেলোড (`.dat`) আলাদা থাকে; `db_nextrec()` কোনো নির্দিষ্ট ক্রমে রেকর্ড দেয় না। ASCII স্ট্রিং রাখায় endianness ঝামেলা নেই (Ch. 20.4, pp. 746–748)।", "ASCII offsets avoid endianness traps across architectures, though `db_nextrec` scans in unspecified hash order and binary blobs aren't allowed."),
      },
      {
        title: t("Fine-Grained `fcntl` ও `stdio` নিষিদ্ধ!", "Fine-Grained Locking & No `stdio`"),
        detail: t("হ্যাশ চেইন, ফ্রি-লিস্ট ও append রেঞ্জ আলাদাভাবে লক করলে কনকারেন্সি বাড়ে; কিন্তু `stdio` বাফার অন্য প্রসেসের আপডেট দেখে না বলে সরাসরি `read`/`writev` বাধ্যতামূলক (Ch. 20.6, pp. 752–753)।", "Direct unbuffered syscalls ensure reads after acquiring an `fcntl` lock always see fresh bytes written by peer processes."),
      },
      {
        title: t("`libdb`-র সীমাবদ্ধতা: কোনো WAL বা Crash Recovery নেই!", "Production Reality: No WAL / Transactions"),
        detail: t("`libdb` মাঝপথে পাওয়ার ফেইল করলে `.idx` ও `.dat` অসঙ্গতিপূর্ণ হয়ে করাপ্ট হতে পারে (কোনো Write-Ahead Log বা fsync-atomic commit নেই)—আধুনিক SQLite/LMDB/PostgreSQL তাই WAL বা Copy-on-Write B-Tree ব্যবহার করে!", "Real ACID databases add Write-Ahead Logging (WAL) or CoW pages plus checksums—features `libdb` omits for clarity."),
      },
      {
        title: t("Ch. 21: IPP/1.1 ও Least Privilege (`printd`)", "HTTP/IPP Framing & Least Privilege"),
        detail: t("IPP/1.1 চলে `HTTP POST` -> `TCP/631`-এ, হেডার সবসময় network byte order (Big-Endian)। `printd` প্রিভিলেজড পোর্ট বাইন্ড করেই `root` ছেড়ে `lp` ইউজারে নেমে আসে (Ch. 21.2–21.4, pp. 790–795)।", "Drop root privileges immediately after binding privileged sockets so a parser exploit compromises only the `lp` subsystem."),
      },
    ],
    tradeoffs: [
      {
        label: t("`libdb` (APUE Ch. 20)", "`libdb` (APUE Ch. 20)"),
        c: t("ক্ষুদ্র ও শিক্ষণীয়; `fcntl` লক আছে, কিন্তু WAL/crash recovery ও রেঞ্জ কোয়েরি নেই", "Tiny & readable; concurrent via `fcntl`, no WAL/ACID/range queries"),
        rust: t("প্রোডাকশনে `redb` / `sled` / `rusqlite` ব্যবহার করো", "Use `redb` or `rusqlite` in production"),
        csharp: t("প্রোডাকশনে `SQLite` / `RocksDB` ব্যবহার করো", "Use `Microsoft.Data.Sqlite` or `RocksDB`"),
      },
      {
        label: t("Advisory vs Mandatory Locking", "Advisory vs Mandatory Locking"),
        c: t("Advisory দ্রুত (০ extra per-I/O check); Mandatory `20–76%` বেশি sys CPU খায়", "Advisory is fast; mandatory adds 20–76% sys CPU overhead"),
        rust: t("আধুনিক Linux-এ Mandatory lock বাদই দেওয়া হয়েছে (`flock`/`fcntl` advisory)", "Modern Linux removed mandatory locking altogether"),
        csharp: t("OS advisory লক বা DB engine lock manager ব্যবহার করো", "Use SQLite/DB engine lock managers"),
      },
    ],
    quiz: [
      {
        id: "apue-db-q1",
        question: t("Stevens-এর `libdb`-তে (`.idx` ও `.dat`) সব ফাইল অফসেট বাইনারি `uint32_t`-এর বদলে **ASCII সংখ্যা স্ট্রিং** হিসেবে সংরক্ষণ করা হয়েছে কেন (APUE Ch. 20.4, p. 746)?", "Why does Stevens' `libdb` store `.idx` pointers and lengths as **ASCII strings** instead of raw binary integers (APUE Ch. 20.4, p. 746)?"),
        options: [
          t("ASCII ডিস্কে কম জায়গা নেয়", "ASCII uses less disk space"),
          t("বাইনারি এনকোডিং C-তে লেখা যায় না", "C cannot write binary integers"),
          t("ভিন্ন CPU আর্কিটেকচার/endianness-এর মেশিনগুলোর মধ্যে ফাইলগুলো সহজেই পোর্টেবল রাখার জন্য (একটু বাড়তি জায়গার বিনিময়ে!)", "For portability across machines with different byte orders and word sizes (trading a little extra disk space)"),
          t("যাতে `fcntl` লকিং কাজ করে", "Because `fcntl` requires ASCII files"),
        ],
        correctIndex: 2,
        explanation: t("এতে কোনো endianness কনভার্সন ছাড়াই ভিন্ন আর্কিটেকচারের সিস্টেমে `.idx`/`.dat` পড়া যায়—তবে ফাইল সাইজ একটু বড় হয় ও কেবল NUL-terminated স্ট্রিংই রাখা যায়।", "Text-encoded offsets dodge endianness and integer-width mismatches at a modest space cost."),
      },
      {
        id: "apue-db-q2",
        question: t("`libdb`-এর সোর্স কোডে `fgets`/`fprintf` (`stdio`) পুরোপুরি বাদ দিয়ে সরাসরি `read`/`readv`/`write`/`writev` ব্যবহার করা হয়েছে কেন (APUE Ch. 20.6, pp. 752–753)?", "Why does `libdb` forbid `stdio` (`fgets`/`fprintf`) and call `read`/`readv`/`write`/`writev` directly (APUE Ch. 20.6, pp. 752–753)?"),
        options: [
          t("কারণ অন্য প্রসেস ৫ মিনিট আগে ফাইল বদলে দিলেও `stdio`-র user-space বাফার পুরোনো বাসি (stale) ডেটা ফেরত দিতে পারে!", "Because a `stdio` user-space buffer could return stale data cached before another process updated the file"),
          t("কারণ `stdio` Linux-এ নেই", "Because `stdio` is missing on Linux"),
          t("কারণ `writev` অটোমেটিক WAL তৈরি করে", "Because `writev` creates an automatic WAL"),
          t("কারণ `stdio` শুধু ৬৪ KB ফাইল পড়তে পারে", "Because `stdio` caps files at 64 KB"),
        ],
        correctIndex: 0,
        explanation: t("মাল্টি-প্রসেস `fcntl` লকিংয়ের সাথে সরাসরি unbuffered কার্নেল I/O ব্যবহার না করলে ক্যাশ কোহেরেন্স ভেঙে যায়।", "Unbuffered syscalls guarantee you always see the latest kernel page-cache contents once locked."),
      },
      {
        id: "apue-db-q3",
        question: t("`libdb`-তে **`db_open()`**-এও কেন একটি write lock নিতে হয় (APUE Ch. 20.6, p. 752)?", "Why does even **`db_open()`** need a write lock in `libdb` (APUE Ch. 20.6, p. 752)?"),
        options: [
          t("সব রিডারকে বন্ধ করে রাখার জন্য", "To kill existing readers"),
          t("`.dat` ফাইল ডিলিট করার জন্য", "To delete the `.dat` file"),
          t("সিকিউরিটি চেকের জন্য", "For password verification"),
          t("নতুন ফাইল তৈরির সময় শুরুতেই `.idx`-এর খালি free list ও hash table হেডার দুটি প্রসেস যেন একসাথে লিখে নষ্ট না করে!", "To safely initialize the empty free-list pointer and hash-table chains in `.idx` without racing another creator"),
        ],
        correctIndex: 3,
        explanation: t("দুটি প্রসেস একসাথে `O_CREAT` দিয়ে ডাটাবেস খুললে হেডার রেস কন্ডিশন এড়াতেই `db_open` write lock নেয়।", "Initializing the `.idx` header must be serialized so concurrent creators don't clobber each other's empty chains."),
      },
      {
        id: "apue-db-q4",
        question: t("APUE Ch. 21.2 (pp. 790–791) অনুযায়ী **IPP/1.1** প্রটোকল কোন স্ট্যাকের ওপর চলে?", "According to APUE Ch. 21.2 (pp. 790–791), how is an **IPP/1.1** message encapsulated on the wire?"),
        options: [
          t("সরাসরি Ethernet -> IPP", "Ethernet -> IPP directly"),
          t("Ethernet -> IP -> TCP -> **HTTP** -> **IPP header** -> Print data", "Ethernet -> IP -> TCP -> **HTTP** -> **IPP header** -> Print data"),
          t("UDP -> DNS -> IPP", "UDP -> DNS -> IPP"),
          t("SSH -> PTY -> IPP", "SSH -> PTY -> IPP"),
        ],
        correctIndex: 1,
        explanation: t("APUE Fig. 21.2 দেখায় IPP চলে HTTP-র ওপর TCP/IP-তে, আর হেডার শুরু হয় ২-বাইট ভার্সন (`1, 1`) + ২-বাইট অপারেশন/স্ট্যাটাস + ৪-বাইট request ID দিয়ে।", "Layering IPP atop HTTP/TCP lets printers work seamlessly across routed networks and firewalls."),
      },
      {
        id: "apue-db-q5",
        question: t("`printd` ডেমন কেন শুরুতে `root` হিসেবে চালু হয়ে পোর্ট বাইন্ড করার পরই নন-প্রিভিলেজড `lp` ইউজারে নেমে আসে (APUE Ch. 21.4, p. 795)?", "Why does `printd` start as `root` and immediately switch to an unprivileged user like `lp` after binding its socket (APUE Ch. 21.4, p. 795)?"),
        options: [
          t("**Principle of Least Privilege** — পরে কোনো বাফার ওভারফ্লো বা এক্সপ্লয়েট ঘটলেও হামলাকারী পুরো সিস্টেমের `root` না পেয়ে কেবল প্রিন্টিং সাবসিস্টেমেই আটকা পড়ে!", "**Principle of Least Privilege** — if compromised later, an attacker gains only printing-subsystem rights instead of full `root` control"),
          t("যাতে CPU স্পিড দ্বিগুণ হয়", "To double CPU speed"),
          t("কারণ `root` ফাইল প্রিন্ট করতে পারে না", "Because `root` cannot read print files"),
          t("`fcntl` লক শুধু `lp` ইউজারে চলে", "`fcntl` locks work only as `lp`"),
        ],
        correctIndex: 0,
        explanation: t("প্রিভিলেজড পোর্ট বাইন্ড করার কাজ শেষ হতেই `root` অধিকার ছেড়ে দেওয়া যেকোনো নেটওয়ার্ক ডেমনের স্বর্ণনিয়ম!", "Drop privileges as early as possible in every network daemon that binds privileged ports."),
      },
      {
        id: "apue-db-q6",
        question: t("APUE Ch. 20.9-এর প্রারম্ভিক বেঞ্চমার্কে `coarse-grained` লকিংয়ে user CPU সময় হঠাৎ `fine-grained`-এর দ্বিগুণ দেখাচ্ছিল কেন (book p. 785 / PDF p. 819)?", "What surprising measurement artifact did APUE Ch. 20.9 discover that falsely made coarse-grained user CPU look ~2× slower than fine-grained (book p. 785)?"),
        options: [
          t("`gcc -O2` বন্ধ ছিল", "`gcc -O2` was disabled"),
          t("কার্নেল ফাইল মুছে ফেলেছিল", "The kernel deleted the index"),
          t("ফাইলটি RAM-এ নয়, ডিস্কে ছিল", "The file was on disk instead of RAM"),
          t("Coarse লকিংয়ে কনটেনশন ও ঘুম বেশি হওয়ায় **OS CPU clock frequency কমিয়ে দিয়েছিল** (power saving)—ফলে একই কাজ করতে বেশি user CPU সময় দেখাচ্ছিল!", "Because coarse-locked processes waited more, **OS CPU frequency scaling throttled the clock down** to save power, artificially inflating user CPU time!"),
        ],
        correctIndex: 3,
        explanation: t("সিস্টেম পারফরম্যান্স বেঞ্চমার্ক করার এক দারুণ বাস্তব শিক্ষা: অদ্ভুত সংখ্যা দেখলেই হার্ডওয়্যার/OS ক্লক স্কেলিং যাচাই করো!", "One of the finest war stories in systems literature: always disable DVFS/frequency scaling when micro-benchmarking!"),
      },
    ],
    furtherReading: [
      {
        title: "Advanced Programming in the UNIX Environment, 3e",
        author: "W. Richard Stevens & Stephen A. Rago",
        section: t(
          "Ch 20 — A Database Library (book pp. 743–786 / PDF pp. 777–820: §20.4 .idx/.dat, §20.6 Locking, §20.9 Benchmarks & DVFS note)",
          "Ch 20 — A Database Library (book pp. 743–786 / PDF pp. 777–820: §20.4 .idx/.dat, §20.6 Locking, §20.9 Benchmarks & DVFS note)",
        ),
      },
      {
        title: "Advanced Programming in the UNIX Environment, 3e",
        author: "W. Richard Stevens & Stephen A. Rago",
        section: t(
          "Ch 21 — Communicating with a Network Printer (book pp. 789–843 / PDF pp. 823–877: §21.2 IPP/1.1, §21.3 HTTP, §21.4 printd & Least Privilege)",
          "Ch 21 — Communicating with a Network Printer (book pp. 789–843 / PDF pp. 823–877: §21.2 IPP/1.1, §21.3 HTTP, §21.4 printd & Least Privilege)",
        ),
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে ৫টি `libdb` ও IPP শব্দ", "Five Core `libdb` & IPP Terms"),
        intro: t("ফাইল-ভিত্তিক DB ইঞ্জিন ও বাইনারি প্রটোকল ডিজাইনের ৫টি মূল স্তম্ভ।", "The five building blocks behind APUE's two capstone projects."),
        terms: [
          { term: "Hash Chaining (`.idx`)", meaning: t("সমান হ্যাশে পড়া কী-গুলো ডিস্ক অফসেট দিয়ে লিঙ্কড লিস্ট আকারে যুক্ত থাকে।", "Keys hashing to the same bucket form an on-disk linked list via ASCII byte offsets.") },
          { term: "Free List (`.idx`)", meaning: t("`db_delete` করা খালি `.idx` রেকর্ডগুলো পুনর্ব্যবহারের জন্য byte 0-র পয়েন্টার দিয়ে সংযুক্ত রাখা হয়।", "Deleted `.idx` slots are linked from byte 0 so future inserts recycle space.") },
          { term: "Advisory vs Mandatory Lock", meaning: t("Advisory-তে সব প্রসেসকে স্বেচ্ছায় `fcntl` মানতে হয় (দ্রুত); Mandatory কার্নেল পর্যায়ে প্রতি I/O যাচাই করে (ধীর)।", "Advisory relies on cooperation (fast); mandatory checks every read/write in kernel (20–76% slower).") },
          { term: "DVFS / Frequency Scaling", meaning: t("কম লোডে CPU ক্লক গতি কমিয়ে বিদ্যুৎ বাঁচায়—বেঞ্চমার্কে ফলাফল বিকৃত করতে পারে।", "Dynamic clock throttling that can skew lock-contention CPU benchmarks.") },
          { term: "IPP/1.1 (RFC 2910/2911)", meaning: t("HTTP POST-এর বডিতে বহনকৃত Big-Endian প্রিন্টার RPC প্রটোকল।", "Binary Big-Endian printing protocol carried inside HTTP/1.1 requests.") },
        ],
      },
      naiveExample: {
        heading: t("প্রথম চেষ্টা: `dbm`/`ndbm`-এ কনকারেন্সি ছাড়াই ২টি প্রসেসের আপডেট!", "First Attempt: Two Processes Updating an Unlocked Key-Value File"),
        intro: t("একই সময়ে দুটি প্রসেস `free_ptr` ও `.idx` হ্যাশ চেইন আপডেট করলে একটির লেখা অন্যটিকে চিরতরে ওভাররাইট করে ফাইল করাপ্ট করে দেয়!", "Classic `dbm`/`ndbm`/`db(3)` lacked locking—two simultaneous writers shred the hash chain pointers immediately."),
        lang: "c",
        code: `// P1 and P2 BOTH read hash_head = 0 (empty bucket) at the same time:
// P1 appends record 'alice' at offset 900, writes hash_head = 900
// P2 appends record 'bob'   at offset 940, writes hash_head = 940 -> 'alice' LOST FOREVER!`,
        output: `(Silent data loss: 'alice' becomes unreachable garbage in .idx and .dat!)`,
        whyItFailed: [
          t("`read chain head -> append -> update head` একটি check-then-act (Read-Modify-Write) সিরিজ; লক ছাড়া এটি কখনোই অ্যাটমিক নয়!", "Updating disk hash chains requires an exclusive byte-range lock spanning lookup, append, and pointer rewrite."),
          t("তাই Stevens পুরো ডাটাবেস না আটকে কেবল ওই হ্যাশ চেইনের `PTR_SZ` বাইট লক করেন (**fine-grained advisory locking**)।", "Locking only the target bucket's 6 bytes protects the invariant while preserving parallel writes across distinct buckets."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: `.idx` ফাইল ডিস্ক লেআউট", "Step 1: Exact `.idx` Record Format"),
          explain: t("`[free_ptr][chain_0]...[chain_N-1]\\n` — এরপর প্রতিটি রেকর্ড: `[next_chain_ptr][idx_len][key][sep][dat_off][sep][dat_len]\\n` (APUE Fig. 20.2, p. 747)।", "Every offset and length is ASCII text, terminated cleanly with newlines for human debugging via `cat`/`hexdump`."),
          lang: "c",
          code: `// Header:  [6B free_ptr][137 * 6B hash chain ptrs]['\\n']
// Record:  [6B next_ptr][4B idx_len] alice:0:11\\n`,
          output: `Human-inspectable, endian-independent key-value index`,
          breakdown: [t("প্রতিটি ফ্রি স্লটে কেবল *সমান বা ছোট* সাইজের নতুন রেকর্ড বসানো যায় (`_db_findfree`)।", "Free-list reuse matches exact/suitable record lengths inside `.idx` and `.dat`.")],
        },
        {
          stepTitle: t("ধাপ ২: Fine-Grained লক অর্ডারিং (Deadlock মুক্ত!)", "Step 2: Lock Ordering Inside `libdb`"),
          explain: t("`db_store` ও `db_delete` একসাথে হ্যাশ চেইন এবং ফ্রি-লিস্ট উভয়ই লক করে—তাই সব ফাংশনকে সবসময় একই অর্ডারে (প্রথমে **Hash Chain**, তারপর **Free List**) লক নিতে হয় যাতে AB/BA ডেডলক না ঘটে!", "Whenever multiple byte ranges are locked together, consistent acquisition order (chain → free list → append EOF) prevents cross-process `fcntl` deadlocks."),
          lang: "c",
          code: `// Always acquire in strict order:
//   1) target hash chain lock (F_RDLCK or F_WRLCK)
//   2) free-list lock (F_WRLCK, only when modifying free list)
//   3) append lock (end of .idx/.dat, len=0 to EOF)`,
          output: `Zero AB/BA deadlock across concurrent processes`,
          breakdown: [t("মনে রেখো: `fcntl` লক প্রসেস-ভিত্তিক — **যেকোনো** ডুপ্লিকেট `fd` ক্লোজ করলেই প্রসেসের সব `fcntl` লক ছেড়ে যায়!", "Critical POSIX caveat: closing *any* fd referring to that file releases ALL of the process's `fcntl` locks on that inode!")],
        },
        {
          stepTitle: t("ধাপ ৩: `libdb` বনাম আধুনিক SQLite / LMDB", "Step 3: From `libdb` to Production Engines"),
          explain: t("`libdb` দেখায় মূল ইঞ্জিনের কঙ্কাল—কিন্তু প্রোডাকশন ডাটাবেস এখানে যোগ করে: Write-Ahead Log (WAL) বা Copy-on-Write B+ Tree, `fsync()` ক্র্যাশ গ্যারান্টি, চেকসাম, বাইনারি কী, ও সেকেন্ডারি ইনডেক্স!", "Understanding `libdb` first makes SQLite's pager/WAL, PostgreSQL's heap/B-Tree, and LMDB's CoW maps instantly intuitive."),
          lang: "c",
          code: `// libdb lacks:  WAL, crash atomicity, transactions, binary keys, range scans
// SQLite adds:  B-Tree pages + WAL + CRC + full SQL ACID transactions`,
          output: `Educational foundation -> production ACID database engines`,
          breakdown: [t("এমনকি SQLiteও মাল্টি-প্রসেস সমন্বয়ে POSIX `fcntl` byte-range লকিংয়ের ওপরই দাঁড়িয়ে!", "Even SQLite relies directly on POSIX `fcntl` byte-range locks under the hood.")],
        },
        {
          stepTitle: t("ধাপ ৪: `printd` — ৪টি থ্রেড + HTTP/IPP ফ্রেমিং", "Step 4: Multi-Threaded `printd` + IPP/1.1"),
          explain: t("`printd` (Ch. 21.4, p. 794): (১) socket listener থ্রেড, (২) প্রতি ক্লায়েন্ট কপি থ্রেড, (৩) প্রিন্টার-সেন্ডার থ্রেড, (৪) ডেডিকেটেড সিগন্যাল থ্রেড (`sigwait`)—APUE Ch. 11–13, 16, 21 এক ছাদের নিচে!", "Separating acceptor, spooler workers, single printer sender, and `sigwait` signal thread showcases clean APUE architecture."),
          lang: "c",
          code: `// HTTP/1.1 POST /ipp/print -> Content-Type: application/ipp
// Body = [9B+ IPP/1.1 binary header (Big-Endian)] + [PostScript/plaintext bytes]`,
          output: `Clean protocol layering: Ethernet -> IP -> TCP -> HTTP -> IPP -> Job`,
          breakdown: [t("লক্ষণীয়: প্রিন্ট জব ফাইল ও হেডার আলাদা `writev` (`iov[0]`, `iov[1]`) দিয়ে পাঠালে অতিরিক্ত কপি লাগে না (APUE p. 836)!", "Gather `writev` sends HTTP/IPP headers and payload without copying them into one giant buffer.")],
        },
      ],
      symbolWarning: {
        title: t("সতর্কতা: APUE Ch. 20 ও 21-এর ৪টি চূড়ান্ত ফাঁদ", "Watch Out: Four Capstone Ch. 20 & 21 Traps"),
        items: [
          { symbol: "`close(dup_fd)` releases locks!", context: t("`fcntl` byte-range লক", "Process-owned locks"), meaning: t("একই ফাইলে `open` করা ২টি `fd` থাকলে যেকোনো ১টি `close()` করলেই পুরো প্রসেসের সব `fcntl` লক উড়ে যাবে!", "Never close an unrelated duplicate fd to a file while holding active `fcntl` locks.") },
          { symbol: "`db_nextrec()` Order", context: t("হ্যাশ-টেবিল স্ক্যান", "Unspecified order"), meaning: t("`A, B, C` ঢোকালে `db_nextrec()` `B, A, C` ফেরত দিতে পারে—ক্রম নির্ভর কোড লিখো না (Ch. 20.4, p. 746)!", "Hash buckets make iteration order effectively arbitrary.") },
          { symbol: "Struct Cast on IPP Header", context: t("ওয়্যার ফরম্যাট", "Padding/Endianness"), meaning: t("বাইনারি IPP হেডারে `ntohs`/`ntohl` বা বিট-শিফট ছাড়া সরাসরি `struct` পাঠালে padding ও Little-Endian বাগ ঢোকে!", "Always encode/decode multi-byte wire fields explicitly in Big-Endian (network byte order).") },
          { symbol: "Long `stdio` Caching", context: t("মাল্টি-প্রসেস DB", "Coherence hazard"), meaning: t("প্রসেস-শেয়ার্ড ফাইলে `fcntl` লকের সাথে `FILE*` বাফার মেশালে বাসি ডেটা পড়া নিশ্চিত!", "Stick strictly to `read`/`write`/`readv`/`writev` on shared locked files.") },
        ],
      },
      traps: [
        {
          title: t("Trap 1 (C): `fcntl` লকের ভেতর `fopen`/`fgets` ব্যবহার → বাসি ডেটা!", "Trap 1 (C): Mixing `stdio` Buffering With Cross-Process `fcntl` Locks"),
          severity: "crash",
          lang: "c",
          incorrectCode: `lock_chain(fileno(fp), bucket, F_RDLCK);
fgets(line, sizeof(line), fp); // returns old buffered bytes from minutes ago!`,
          errorOutput: `(Silent data corruption: reads stale pre-update index pointers!)`,
          correctCode: `lock_chain(idxfd, bucket, F_RDLCK);
pread(idxfd, line, sizeof(line), off); // fresh read straight from kernel cache!`,
          explanation: t("`pread`/`read`/`writev` সরাসরি কার্নেল পেজ ক্যাশে কাজ করে—কোনো বাসি user-space বাফার থাকে না!", "Use unbuffered POSIX I/O (`pread`/`pwrite`/`readv`/`writev`) on multi-process locked files."),
        },
        {
          title: t("Trap 2 (C): `printd`-তে `root` ড্রপ না করা → RCE হলে ফুল সিস্টেম দখল!", "Trap 2 (C): Keeping `root` Privileges After Binding Privileged Port"),
          severity: "security",
          lang: "c",
          incorrectCode: `int srv = bind_privileged_port(631);
serve_untrusted_clients(srv); // still euid == 0 (root)!`,
          errorOutput: `(Security audit FAIL: any parser bug grants immediate root shell!)`,
          correctCode: `int srv = bind_privileged_port(631);
if (setgid(lp_gid) < 0 || setuid(lp_uid) < 0) _exit(1); // drop root forever!
serve_untrusted_clients(srv);`,
          explanation: t("আগে `setgid()` তারপর `setuid()` কল করে (এবং রিটার্ন ভ্যালু চেক করে!) চিরতরে `root` ছেড়ে দাও (Ch. 21.4, p. 795)।", "Always drop group first, then user, and verify both calls succeed before accepting untrusted traffic."),
        },
        {
          title: t("Trap 3 (C): বেঞ্চমার্কে CPU Frequency Scaling চালু রাখা!", "Trap 3 (C): Trusting Micro-Benchmarks With DVFS Enabled"),
          severity: "perf",
          lang: "c",
          incorrectCode: `// Comparing coarse vs fine locking on a laptop in 'powersave' governor
// -> coarse waits more -> CPU throttles down -> fake 2x user CPU gap!`,
          errorOutput: `(Misleading benchmark: blames fine-grained logic on CPU power throttling!)`,
          correctCode: `// Pin governor to 'performance' and confirm stable clock before comparing!`,
          explanation: t("APUE Ch. 20.9 (p. 785)-এর দারুণ শিক্ষা: সবসময় অবিশ্বাস্য বেঞ্চমার্ক দেখলে হার্ডওয়্যার ক্লক যাচাই করো।", "Control CPU frequency scaling and warm-up before drawing conclusions from lock benchmarks."),
        },
      ],
      advancedDive: {
        heading: t("`libdb` দিয়ে Static বনাম Shared Library বিল্ড ও পরের গন্তব্য", "Building `libapue_db.a` vs `.so` & Where to Go Next"),
        intro: t("APUE Ch. 20.7 (p. 753) ঠিক কীভাবে একটি C লাইব্রেরি স্ট্যাটিক ও ডাইনামিক দুভাবেই প্যাক করতে হয় তা দেখায়।", "Package reusable C libraries both statically and dynamically before heading into sanitizers and internals."),
        blocks: [
          {
            title: t("১. `libapue_db.a` বনাম `libapue_db.so.1`", "1. Static Archive vs Shared Object (`-fPIC -shared`)"),
            body: t("স্ট্যাটিক লাইব্রেরি `ar rsv libapue_db.a db.o` দিয়ে বাইনারির ভেতরেই যুক্ত হয়; শেয়ার্ড লাইব্রেরি `-fPIC -shared -Wl,-soname,libapue_db.so.1` দিয়ে তৈরি হয় যাতে একাধিক প্রোগ্রাম মেমোরিতে একই কোড পেজ শেয়ার করতে পারে!", "Position-independent code (`-fPIC`) plus `-Wl,-soname` lets the dynamic linker share one physical `.text` copy across processes."),
          },
          {
            title: t("২. APUE যাত্রা সমাপ্ত!", "2. You Completed the APUE Systems Arc!"),
            body: t("`standards/errno` → `stat/permissions` → `stdio` → `groups/sessions` → `daemons/syslog` → `nonblocking/fcntl/poll` → `AF_UNIX/SCM_RIGHTS` → `termios/PTY` → `libdb & HTTP/IPP`! এখন তুমি আসল UNIX/Linux প্রোডাকশন কোডবেস আত্মবিশ্বাসের সাথে পড়তে পারবে।", "You've covered APUE 3e end-to-end—next, sharpen your bug-hunting edge with **Sanitizers & Valgrind**!"),
          },
        ],
        checklist: [
          t("মাল্টি-প্রসেস DB ফাইলে `stdio` বাদ দিয়ে `pread`/`pwrite`/`readv`/`writev` ব্যবহার করো।", "Always use unbuffered POSIX I/O with cross-process `fcntl` locks."),
          t("একাধিক byte-range লক নিলে স্থির ক্রম (chain → free list → append EOF) বজায় রাখো।", "Enforce a strict global lock order across byte ranges."),
          t("প্রিভিলেজড নেটওয়ার্ক ডেমনে পোর্ট বাইন্ডের পর `setgid` → `setuid` দিয়ে `root` ছেড়ে দাও।", "Drop privileges immediately after binding privileged sockets."),
          t("পারফরম্যান্স বেঞ্চমার্কে CPU frequency scaling বন্ধ রেখে একাধিক রান গড় করো।", "Disable DVFS/frequency scaling before interpreting lock-contention timings."),
        ],
      },
      practicePrompt: {
        title: t("মিনি চ্যালেঞ্জ: `libdb` হ্যাশ ফাংশন ও `struct flock` র‍্যাপার", "Mini Challenge: Safe `flock_range` Wrapper With `EINTR` Retry"),
        prompt: t(
          "C-তে `int flock_range(int fd, int cmd, short type, off_t start, off_t len)` লেখো যা `F_SETLKW` চলাকালীন সিগন্যাল (`EINTR`) এলে নিরাপদে পুনরায় চেষ্টা করবে।",
          "Write `int flock_range(int fd, int cmd, short type, off_t start, off_t len)` in C wrapping `fcntl()` and retrying cleanly on `EINTR` when using blocking `F_SETLKW`.",
        ),
        hint: t("`do { rc = fcntl(fd, cmd, &fl); } while (rc < 0 && errno == EINTR);` লিখলেই সিগন্যাল-নিরাপদ লক হেল্পার তৈরি!", "Loop `fcntl()` only while `rc < 0 && errno == EINTR && cmd == F_SETLKW`."),
        lang: "c",
        sampleSolution: `#define _POSIX_C_SOURCE 200809L
#include <errno.h>
#include <fcntl.h>

int flock_range(int fd, int cmd, short type, off_t start, off_t len) {
    struct flock fl = {
        .l_type   = type,
        .l_whence = SEEK_SET,
        .l_start  = start,
        .l_len    = len,
    };
    int rc;
    do {
        rc = fcntl(fd, cmd, &fl);
    } while (rc < 0 && errno == EINTR && cmd == F_SETLKW);
    return rc;
}`,
      },
      nextBridge: {
        text: t(
          "অভিনন্দন! APUE 3e-এর পুরো সিস্টেম প্রোগ্রামিং যাত্রা শেষ। এবার তোমার লেখা প্রতিটি C/POSIX প্রোগ্রামের লুকানো মেমোরি বাগ, রেস কন্ডিশন আর লিক কীভাবে নিখুঁতভাবে ধরবে? চলো দেখি **Sanitizers (ASan/UBSan/TSan) ও Valgrind!**",
          "Congrats—you finished the full APUE 3e systems programming arc! Next, supercharge your debugging arsenal with **Sanitizers (ASan, UBSan, TSan) & Valgrind!**",
        ),
        nextSlug: "c-sanitizers-valgrind",
        nextTitle: t("Sanitizers (ASan/UBSan/TSan) ও Valgrind", "Sanitizers (ASan/UBSan/TSan) & Valgrind"),
      },
    },
  },
];
