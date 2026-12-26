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

export const OS_TIER4_LESSONS: LessonData[] = [
  // =========================================================================
  // LESSON 401: ostep-files-dirs-api
  // =========================================================================
  {
    slug: "ostep-files-dirs-api",
    stageId: 2,
    order: 401,
    osCurriculumTier: 4,
    codeMode: "c-only",
    title: t(
      "ফাইল ও ডিরেক্টরি API: Inode, `open`/`lseek`/`fsync`/`rename`, Link ও Permission",
      "Files & Directories API: Inodes, `open`/`lseek`/`fsync`/`rename`, Links & Permissions",
    ),
    shortTitle: t("ফাইল ও ডিরেক্টরি API", "Files & Dirs API"),
    summary: t(
      "ডিস্কের কাঁচা ব্লককে UNIX কীভাবে সরল ফাইল ও ডিরেক্টরি গাছে পরিণত করে; `open`/`read`/`write`/`lseek` ও Open File Table; `fork()`/`dup()`-এ শেয়ার্ড অফসেট; `fsync()` ও অ্যাটমিক `rename()` প্যাটার্ন; `link()` বনাম `symlink()` ও `unlink()`-এর রহস্য; পারমিশন বিট, ACL, TOCTTOU ও `mount()`।",
      "How UNIX turns raw disk blocks into files and a unified directory tree; `open`/`read`/`write`/`lseek` and the Open File Table; shared offsets across `fork()`/`dup()`; `fsync()` and atomic `rename()`; hard vs symbolic links and the `unlink()` mystery; permissions, ACLs, TOCTTOU, and `mount()`.",
    ),
    readMinutes: 26,
    difficulty: "Intermediate",
    prerequisites: ["ostep-event-based-and-monitors"],
    whyItMatters: t(
      "একটি কনফিগ ফাইল আপডেটের মাঝে বিদ্যুৎ চলে গেলে ফাইলটা ০ বাইট হয়ে গেল! কিংবা ৫ GB লগ ফাইল `rm` করার পরও ডিস্ক খালি হলো না! আবার কোনো ব্যাকএন্ডে `lstat()` আর `open()`-এর মাঝখানের ফাঁকে সিমলিংক অ্যাটাক হলো! এই প্রতিটা বাস্তব প্রোডাকশন ঘটনার সমাধান লুকিয়ে আছে UNIX ফাইল API-এর ছোট্ট কিন্তু গভীর নিয়মগুলোর ভেতরে।",
      "Ever lost a config file to 0 bytes after a crash mid-save, wondered why `rm` on a 5 GB log didn't free disk space, or heard of a symlink TOCTTOU privilege escalation? Every one of those real-world incidents traces straight back to the rules of the UNIX file system API.",
    ),
    mentalModel: {
      heading: t(
        "নামটা হলো ডাকনাম, আসল ফাইলটা বেঁচে থাকে inode নম্বরের নামে!",
        "The Filename Is Just a Nickname; the File Lives by Its Inode Number",
      ),
      paragraphs: [
        t(
          "CPU আর RAM-কে OS প্রতিটা প্রসেসের জন্য আলাদা ব্যক্তিগত রূপে দেখায় (virtualization), কিন্তু **Persistence** আলাদা — কারণ ফাইল আমরা শেয়ার করতে চাই! এখানে দুটি মৌলিক অ্যাবস্ট্রাকশন আছে: **(১) File**, যা শুধু বাইটের একটি সরল রৈখিক অ্যারে; OS সাধারণত জানেও না ভেতরে ছবি, C কোড না পদ্য আছে। প্রতিটি ফাইলের একটি আসল গোপন পরিচয় আছে — একটি সংখ্যা, যাকে বলে **inode number (i-number)**। **(২) Directory**, যা নিজেও এক ধরনের বিশেষ ফাইল, কিন্তু এর ভেতরে থাকে শুধু `(মানুষের পড়ার নাম → inode নম্বর)` জোড়ার তালিকা। যেমন `(\"foo\", 10)`। ডিরেক্টরির ভেতরে ডিরেক্টরি রেখে `/` রুট থেকে শুরু করে পুরো গাছ তৈরি হয়। আর ফাইলের এক্সটেনশন (`.c`, `.jpg`)? ওটা শুধুই মানুষের সুবিধার প্রথা — OS বাধ্য করে না!",
          "While CPU and RAM are virtualized privately per process, **persistent storage** is built to be shared. It rests on two clean abstractions: **(1) the File**, simply a linear array of bytes whose internal format the OS does not interpret, uniquely identified by a low-level integer called its **inode number (i-number)**; and **(2) the Directory**, a special file holding a list of `(human-readable name, i-number)` pairs such as `(\"foo\", 10)`. Nesting directories under `/` yields the familiar hierarchy. File extensions like `.c` or `.jpg` are purely convention — UNIX does not enforce them.",
        ),
        t(
          "তুমি যখন `open(\"foo\", O_CREAT | O_WRONLY | O_TRUNC, S_IRUSR | S_IWUSR)` কল করো, OS তোমাকে একটা ছোট পূর্ণসংখ্যা দেয় — **file descriptor (fd)**। কেন প্রথম নতুন fd সবসময় `3` হয়? কারণ প্রতিটি প্রসেসের জন্মের সময়ই `0` (`stdin`), `1` (`stdout`), এবং `2` (`stderr`) খোলা থাকে! xv6 কার্নেলে `struct proc` এর ভেতরে `struct file *ofile[NOFILE]` নামে একটি ব্যক্তিগত অ্যারে থাকে। আর সেই পয়েন্টার গিয়ে ধরে সিস্টেম-ওয়াইড **Open File Table (OFT)**-এর একটি এন্ট্রি (`struct file`), যেখানে থাকে `ref` (কতজন শেয়ার করছে), `readable`/`writable`, `struct inode *ip`, আর সবচেয়ে জরুরি — বর্তমান `off` (অফসেট)।",
          "Calling `open()` returns a small per-process integer called a **file descriptor (fd)** — an opaque capability handle stored inside `struct proc`'s `ofile[NOFILE]` array (in xv6). Your first opened file is usually `3` because `0` (`stdin`), `1` (`stdout`), and `2` (`stderr`) start open. Each fd points into the system-wide **Open File Table (OFT)** (`struct file`), which tracks `ref` count, access mode, the inode pointer `ip`, and the current byte offset `off`.",
        ),
        t(
          "**একটা দারুণ প্যাঁচ — `open()` দুবার বনাম `fork()`/`dup()`:** একই ফাইল দুবার `open()` করলে OFT-তে **দুটি আলাদা এন্ট্রি** তৈরি হয়, তাই তাদের অফসেট সম্পূর্ণ স্বাধীন। কিন্তু `fork()` করলে বা `dup()`/`dup2()` কল করলে প্যারেন্ট আর চাইল্ড (অথবা দুটি fd) **একই OFT এন্ট্রি** শেয়ার করে (`refcnt = 2`)! তাই চাইল্ড `lseek(fd, 10, SEEK_SET)` করলে প্যারেন্টের অফসেটও `10` হয়ে যায়! আর **UNIX শেলের `>` রিডাইরেকশন** এই `dup2()` দিয়েই কাজ করে। আরেকটা জরুরি সত্য: `lseek()` নামটায় `seek` থাকলেও এটি **কখনো ডিস্ক হেড নড়ায় না (কোনো disk I/O করে না)** — শুধু মেমোরির `struct file.off` সংখ্যাটা বদলায়!",
          "**Shared vs Independent Offsets:** Calling `open()` twice on the same path creates **two distinct OFT entries** with independent offsets. By contrast, `fork()` and `dup()`/`dup2()` share the **same OFT entry** (`refcnt = 2`), so an `lseek()` in the child immediately advances the parent's offset too (which is also how shell redirection works!). And despite its name, `lseek()` performs **zero disk I/O** — it merely updates the `off` integer in kernel memory.",
        ),
        t(
          "**নাম মোছা বনাম ফাইল মোছা (`unlink` রহস্য):** `rm foo` চালালে `strace` দেখায় `unlink(\"foo\")` — কেন `delete` নয়? কারণ `link(\"file\", \"file2\")` দিয়ে একই inode-এ একাধিক নাম (hard link) ঝোলানো যায়। প্রতিটি inode নিজের ভেতর **link count (`st_nlink`)** রাখে। `unlink()` শুধু ডিরেক্টরি থেকে নামটা খুলে ফেলে এবং `st_nlink` এক কমায়; কেবল **যখন `st_nlink == 0` হয়** (এবং কোনো প্রসেসের fd খোলা থাকে না!), তখনই OS inode আর ডেটা ব্লক সত্যিকার অর্থে মুক্ত করে! অন্যদিকে **symbolic link (`ln -s`)** হলো সম্পূর্ণ আলাদা টাইপের একটা ছোট ফাইল (`l`), যার ভেতরের ডেটা হলো টার্গেট পাথনের স্ট্রিং (যেমন `file` → ৪ বাইট); মূল ফাইল মুছে দিলে সিমলিংকটি **dangling reference** হয়ে ঝুলে থাকে।",
          "**Why `unlink()` Instead of `delete()`?** Because `link()` lets multiple directory entries point to the exact same inode (hard links). The inode keeps a **reference count (`st_nlink`)**. Calling `unlink()` removes one name and decrements `st_nlink`; the inode and its data blocks are freed only when `st_nlink` hits zero (and no open fd still references it). A **symbolic link (`ln -s`)**, however, is its own distinct file (`type = l`) whose payload is the target pathname string (so a symlink to `file` is 4 bytes). Delete the target, and the symlink becomes a **dangling reference**.",
        ),
        t(
          "**স্থায়িত্ব, পারমিশন ও একক গাছ (`mount`):** সাধারণ `write()` ডেটাকে ৫–৩০ সেকেন্ড RAM-এ বাফার করে রাখে; সত্যিই ডিস্কে পাঠাতে `fsync(fd)` লাগে — আর নতুন ফাইল তৈরি করলে তার **প্যারেন্ট ডিরেক্টরিকেও `fsync()`** করা দরকার! ফাইল নিরাপদে আপডেটের ক্লাসিক নিয়ম: টেম্প ফাইলে লেখো → `fsync()` → `close()` → অ্যাটমিক `rename()`। শেষে, `mkfs` দিয়ে বানানো আলাদা আলাদা পার্টিশন ও বিশেষ ভার্চুয়াল ফাইল সিস্টেম (`ext3`, `proc`, `sysfs`, `tmpfs`, `AFS`) সবগুলোকে `mount()` দিয়ে একটিমাত্র `/` গাছে জোড়া লাগানো হয়।",
          "**Durability, Security & Unified Mounting:** `write()` buffers bytes in DRAM (typically 5–30 s); `fsync(fd)` forces dirty data to disk — and for newly created files, you may also need to `fsync()` the parent directory! Safe updates follow the temp-file + `fsync()` + `close()` + atomic `rename()` dance. Finally, `mkfs` initializes a partition while `mount()` grafts disparate file systems (`ext3`, `proc`, `sysfs`, `tmpfs`, `AFS`) into one uniform tree rooted at `/`.",
        ),
      ],
      analogy: t(
        "একটা লাইব্রেরির কথা ভাবো: আসল বইটা (inode + data blocks) তাকের ওপর আছে একটা নির্দিষ্ট অ্যাকসেশন নম্বর (`inode #67158084`) নিয়ে। কার্ড-ক্যাটালগে (directory) দুটো কার্ড লেখা — 'বাংলা ক্লাসিক' আর 'সেরা উপন্যাস' — দুটোই ওই একই নম্বরের দিকে নির্দেশ করে (hard link)। একটা কার্ড ছিঁড়ে ফেলা (unlink) মানেই বইটা পুড়িয়ে ফেলা নয়; সব কার্ড ছিঁড়ে ফেলার পরই কেবল বইটা সরানো হয়! আর একটা চিরকুটে যদি লেখা থাকে 'দ্বিতীয় তাকের লাল খাতাটা দেখো' — সেটাই symbolic link; কেউ লাল খাতাটা সরিয়ে নিলে চিরকুটটা হয়ে যায় ফাঁকা (dangling)!",
        "Picture a library: the physical book (inode + data blocks) lives under catalog ID `#67158084`. Two index cards in the directory drawer pointing to `#67158084` are **hard links** — tearing up one card (`unlink`) leaves the book safe until the last card is gone. A sticky note reading \"see `/shelf2/red-book`\" is a **symbolic link**; if someone moves `red-book`, the note becomes a dangling reference.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "OSTEP `fork-seek.c` (Fig 39.2): প্যারেন্ট `file.txt` খুলে (`fd = 3`) `fork()` করে। চাইল্ড `lseek(fd, 10, SEEK_SET)` চালিয়ে exit করে। প্যারেন্ট `wait(NULL)` শেষ করে `lseek(fd, 0, SEEK_CUR)` প্রিন্ট করলে কত দেখাবে — `0` না `10`?",
        "In OSTEP's `fork-seek.c` (Fig 39.2), a parent opens `file.txt` (`fd = 3`) and calls `fork()`. The child calls `lseek(fd, 10, SEEK_SET)` and exits. After `wait(NULL)`, what does the parent print from `lseek(fd, 0, SEEK_CUR)` — `0` or `10`?",
      ),
      answer: t(
        "`10`! কারণ `fork()` নতুন OFT এন্ট্রি বানায় না — প্যারেন্ট ও চাইল্ডের fd `3` একই Open File Table এন্ট্রিতে পয়েন্ট করে (`refcnt: 2`)। তাই চাইল্ডের `lseek` দুজনের শেয়ার্ড `off` বদলে দেয়!",
        "`10`! `fork()` copies the descriptor array pointing at the **same** Open File Table entry (`refcnt: 2`), so both processes share the single `off` field.",
      ),
    },
    visualizerId: "fs-inode-layout",
    visualizerIntro: t(
      "নিচের Mini-VSFS ভিজুয়ালাইজারে ফাইল তৈরি করো, **Hard Link** বনাম **Symlink** যোগ করো, আর তারপর মূল নামটা **Unlink** করে দেখো: Hard link থাকলে `nlink` ২ থেকে ১ হয়ে ডেটা বেঁচে থাকে, কিন্তু Symlink ঝুলে পড়ে (dangling)!",
      "In the Mini-VSFS lab below, create a file, add both a **Hard Link** and a **Symlink**, then **Unlink** the original name — watch `nlink` drop from 2→1 keeping data intact while the symlink dangles.",
    ),
    codeExample: {
      title: t(
        "এক প্রোগ্রামে POSIX ফাইল API: Shared OFT, Hard/Soft Link, `stat`, `readdir` ও Atomic `rename`",
        "POSIX File API Tour: Shared OFT, Hard/Sym Links, `stat`, `readdir` & Atomic `rename`",
      ),
      description: t(
        "এই C17 প্রোগ্রামটি একটি অস্থায়ী ডিরেক্টরি তৈরি করে (শেষে পরিষ্কার করে দেয়!) এবং হাতে-কলমে দেখায়: (১) `fork()`-এ শেয়ার্ড অফসেট বনাম দুটি `open()`-এ আলাদা অফসেট, (২) `link()` ও `symlink()` করার পর `st_ino`/`st_nlink`/`st_size` পরিবর্তন ও dangling symlink, (৩) `fsync()` + `rename()` + `fsync(dir_fd)` অ্যাটমিক আপডেট, এবং (৪) `opendir`/`readdir`।",
        "Inside a self-cleaning temp directory, this POSIX C17 program proves: (1) shared offset across `fork()` vs independent offsets across two `open()` calls, (2) `link()` vs `symlink()` inode numbers, `st_nlink`, symlink payload size, and dangling references, (3) durable temp + `fsync(fd)` + `rename()` + `fsync(dir_fd)`, and (4) `opendir`/`readdir`.",
      ),
      c: {
        code: `#define _POSIX_C_SOURCE 200809L
#include <dirent.h>
#include <errno.h>
#include <fcntl.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/stat.h>
#include <sys/wait.h>
#include <unistd.h>

static void inspect(const char *path) {
    struct stat st;
    if (lstat(path, &st) != 0) {
        printf("  lstat(%s) FAILED: %s\\n", path, strerror(errno));
        return;
    }
    char kind = S_ISREG(st.st_mode) ? 'f' : (S_ISLNK(st.st_mode) ? 'l' : (S_ISDIR(st.st_mode) ? 'd' : '?'));
    printf("  %-12s type=%c  ino=%-10lu nlink=%-2lu size=%lld bytes\\n",
           path, kind, (unsigned long)st.st_ino, (unsigned long)st.st_nlink, (long long)st.st_size);
}

int main(void) {
    char dir[] = "/tmp/ostep_ch39_XXXXXX";
    if (!mkdtemp(dir)) { perror("mkdtemp"); return 1; }
    if (chdir(dir) != 0) { perror("chdir"); return 1; }

    // 1. Atomic write: temp -> write -> fsync(file) -> close -> rename -> fsync(dir)
    const char *msg = "hello persistent world\\n";
    int tmp = open("file.tmp", O_WRONLY | O_CREAT | O_TRUNC | O_CLOEXEC, 0640);
    if (tmp < 0) { perror("open tmp"); return 1; }
    if (write(tmp, msg, strlen(msg)) != (ssize_t)strlen(msg)) { perror("write"); close(tmp); return 1; }
    if (fsync(tmp) != 0) { perror("fsync file"); close(tmp); return 1; }
    close(tmp);
    if (rename("file.tmp", "file") != 0) { perror("rename"); return 1; }

    int dfd = open(".", O_RDONLY | O_DIRECTORY | O_CLOEXEC);
    if (dfd >= 0) { (void)fsync(dfd); close(dfd); }

    // 2. Shared offset across fork() vs separate open()
    int fd1 = open("file", O_RDONLY | O_CLOEXEC);
    int fd2 = open("file", O_RDONLY | O_CLOEXEC);
    if (fd1 < 0 || fd2 < 0) { perror("open"); return 1; }
    pid_t pid = fork();
    if (pid == 0) {
        (void)lseek(fd1, 10, SEEK_SET);
        _exit(0);
    }
    waitpid(pid, NULL, 0);
    printf("[OFT] fd1 after child lseek(10) = %lld (shared!)\\n", (long long)lseek(fd1, 0, SEEK_CUR));
    printf("[OFT] fd2 (separate open)       = %lld (independent!)\\n", (long long)lseek(fd2, 0, SEEK_CUR));
    close(fd1);
    close(fd2);

    // 3. Hard link vs Symbolic link + unlink mystery
    if (link("file", "hard") != 0) { perror("link"); return 1; }
    if (symlink("file", "soft") != 0) { perror("symlink"); return 1; }
    puts("[Before unlink('file')]");
    inspect("file");
    inspect("hard");
    inspect("soft");

    unlink("file");
    puts("[After unlink('file')]");
    inspect("hard"); // still alive, nlink=1!
    inspect("soft"); // symlink itself exists (4 bytes = "file")
    int sf = open("soft", O_RDONLY);
    printf("  open('soft') -> %d (%s)\\n", sf, sf < 0 ? strerror(errno) : "ok");

    // 4. Read directory entries (struct dirent)
    DIR *dp = opendir(".");
    if (dp) {
        puts("[readdir('.')]");
        struct dirent *d;
        while ((d = readdir(dp)) != NULL) {
            printf("  ino=%-10lu name=%s\\n", (unsigned long)d->d_ino, d->d_name);
        }
        closedir(dp);
    }

    // Cleanup temp directory
    unlink("hard");
    unlink("soft");
    chdir("/tmp");
    rmdir(dir);
    return 0;
}`,
        note: t(
          "`lstat()` ব্যবহার করেছি কারণ সাধারণ `stat()` সিমলিংককে ফলো করে টার্গেটে চলে যায়, আর `lstat()` সিমলিংকটির নিজের মেটাডেটা (type=`l`, size=`4`) দেখায়! `strace -e trace=openat,lseek,link,symlink,unlink,fsync,rename ./ch39_demo` চালিয়ে আসল সিস্টেম কলগুলো নিজে চোখে দেখো।",
          "Notice `lstat()` instead of `stat()`: `stat()` follows symlinks, whereas `lstat()` inspects the symlink inode itself (`type=l`, `size=4`). Run it under `strace -e trace=openat,lseek,link,symlink,unlink,fsync,rename` to watch every syscall live.",
        ),
        runCmd: "gcc -Wall -Wextra -std=c17 ch39_demo.c -o ch39_demo && ./ch39_demo",
      },
      rust: rustStub("POSIX file and directory API"),
      csharp: csharpStub("POSIX file and directory API"),
    },
    keyTakeaways: [
      {
        title: t("ফাইলের আসল পরিচয় inode নম্বর", "Identity Is the i-number, Not the Name"),
        detail: t(
          "ডিরেক্টরি শুধু `(name, inum)` ম্যাপ করে। `unlink()` নামটা মুছে `st_nlink` কমায়; `0` না হলে ডেটা মুছে না।",
          "Directories map `(name, inum)`. `unlink()` drops one mapping and decrements `st_nlink`; data persists until `st_nlink == 0` (and no fd stays open).",
        ),
      },
      {
        title: t("`lseek()` ডিস্ক I/O করে না", "`lseek()` Performs Zero Disk I/O"),
        detail: t(
          "এটি শুধু Open File Table-এর `off` ভ্যারিয়েবল বদলায়। `fork()`/`dup()` অফসেট শেয়ার করে; আলাদা `open()` করে না।",
          "It only updates `off` in kernel RAM. `fork()`/`dup()` share that OFT entry; separate `open()` calls stay independent.",
        ),
      },
      {
        title: t("দুর্দান্ত ক্র্যাশ সেফটি: `fsync(file)` + `rename()` + `fsync(dir)`", "Durable Updates Need `fsync` + `rename` + Directory `fsync`"),
        detail: t(
          "শুধু `write()` যথেষ্ট নয়; ৫–৩০ সেকেন্ড বাফার থাকে। নতুন ফাইলের এন্ট্রিও টিকিয়ে রাখতে ডিরেক্টরি `fsync` জরুরি।",
          "`write()` buffers in DRAM; atomic temp-file replacement should `fsync()` the temp file, `rename()`, and `fsync()` the parent directory.",
        ),
      },
      {
        title: t("ডিরেক্টরির `x` বিট = প্রবেশাধিকার", "Directory Execute Bit Means Traverse (`cd`)"),
        detail: t(
          "রেগুলার ফাইলে `x` মানে চালানো (run), কিন্তু ডিরেক্টরিতে `x` মানে তার ভেতর `cd` করে ফাইল খুঁজে বের করা (lookup)।",
          "On regular files `x` allows execution; on directories `x` allows entering (`cd`) and resolving names inside.",
        ),
      },
    ],
    tradeoffs: [
      {
        label: t("Hard Link vs Symlink", "Hard Link vs Symlink"),
        c: t("`link()` — একই পার্টিশনে, ডিরেক্টরি নিষিদ্ধ; `unlink`-এ ডেটা বাঁচে", "`link()` — same FS only, no dir cycles; target stays alive on unlink"),
        rust: t("`std::fs::hard_link` / `os::unix::fs::symlink`", "`std::fs::hard_link` / `os::unix::fs::symlink`"),
        csharp: t("`File.CreateSymbolicLink` (POSIX `link` via P/Invoke বা .NET API)", "`File.CreateSymbolicLink` (cross-platform .NET API)"),
      },
      {
        label: t("ডিরেক্টরি লেখা (Integrity)", "Updating Directories"),
        c: t("সরাসরি `write()` নিষিদ্ধ; শুধু `creat`/`link`/`unlink`/`mkdir`", "No direct `write()`; kernel guards metadata via syscalls"),
        rust: t("`fs::create_dir` / `fs::rename` একই কার্নেল নিয়ম মানে", "`fs::create_dir` / `fs::rename` follow identical kernel rules"),
        csharp: t("`Directory.CreateDirectory` / `File.Move(overwrite: true)`", "`Directory.CreateDirectory` / `File.Move(overwrite: true)`"),
      },
      {
        label: t("পারমিশন মডেল", "Access Control Model"),
        c: t("UNIX `rwx` (owner/group/other, 9 bits) — সরল কিন্তু সীমিত", "UNIX `rwx` (owner/group/other) — simple, compact, coarse"),
        rust: t("`PermissionsExt::from_mode(0o600)`", "`PermissionsExt::from_mode(0o600)`"),
        csharp: t("POSIX `UnixFileMode` (.NET 7+) বনাম ACL (AFS/NTFS)", "POSIX `UnixFileMode` (.NET 7+) vs rich ACLs (AFS/NTFS)"),
      },
    ],
    quiz: [
      {
        id: "os-t4-l1-q1",
        question: t(
          "একটি প্রসেস `echo hello > file`, তারপর `ln file file2`, তারপর `rm file` চালাল। এখন `cat file2` করলে কী হবে এবং কেন?",
          "A user runs `echo hello > file`, `ln file file2`, and `rm file`. What happens when running `cat file2`, and why?",
        ),
        options: [
          t("`No such file or directory`, কারণ মূল ফাইল `file` মুছে গেছে", "`No such file or directory` because the original file was deleted"),
          t("ফাঁকা আউটপুট আসবে কারণ শুধু মেটাডেটা বেঁচে আছে", "Empty output because only metadata remains"),
          t("`file2` স্বয়ংক্রিয়ভাবে একটি symlink-এ বদলে যাবে", "`file2` automatically converts into a symbolic link"),
          t("`hello` দেখাবে, কারণ `file2` একই inode-এ একটি hard link এবং `unlink(\"file\")` করার পর `st_nlink` ২ থেকে ১ হয়েছে, ০ হয়নি", "It prints `hello` because `file2` is a hard link to the same inode; `unlink(\"file\")` reduced `st_nlink` from 2 to 1, not 0"),
        ],
        correctIndex: 3,
        explanation: t(
          "OSTEP §39.14 (পৃ. ১৮–২০): hard link মানেই একই inode-এর সমান মর্যাদার আরেকটি নাম। `st_nlink == 0` না হওয়া পর্যন্ত inode ও ডেটা ব্লক মুক্ত হয় না।",
          "OSTEP §39.14 (pp. 18–20): both names point equally to the same inode; storage is freed only when the link count drops to 0.",
        ),
      },
      {
        id: "os-t4-l1-q2",
        question: t(
          "নিচের কোন কথাটি `lseek(fd, 200, SEEK_SET)` সম্পর্কে সম্পূর্ণ সত্য?",
          "Which statement about `lseek(fd, 200, SEEK_SET)` is strictly TRUE?",
        ),
        options: [
          t("এটি কোনো disk I/O করে না; শুধু কার্নেলের Open File Table এন্ট্রির `off` ভ্যারিয়েবলকে ২০০ করে দেয়", "It performs zero disk I/O; it only updates the `off` integer in the kernel's Open File Table entry"),
          t("এটি ডিস্ক হেডকে সরাসরি ২০০ নম্বর সেক্টরে সরিয়ে নিয়ে যায়", "It physically moves the disk arm to sector 200"),
          t("এটি একই ফাইল আলাদাভাবে `open()` করা অন্য প্রসেসের অফসেটও বদলে দেয়", "It also moves the offset of other processes that called `open()` separately"),
          t("এটি ২০০ বাইট ডেটা RAM ক্যাশে আগেভাগে লোড করে", "It prefetches 200 bytes into DRAM page cache"),
        ],
        correctIndex: 0,
        explanation: t(
          "OSTEP §39.5 Aside (পৃ. ৮): `lseek()` কেবল মেমোরির `struct file.off` বদলায়। অবশ্য পরে র‍্যান্ডম জায়গায় `read()` করলে সেটায় disk seek ঘটতে পারে!",
          "OSTEP §39.5 Aside (p. 8): `lseek()` updates in-memory state only; the disk seek (if any) happens on a subsequent `read()`/`write()`.",
        ),
      },
      {
        id: "os-t4-l1-q3",
        question: t(
          "`ln -s alongerfilename file3` চালানোর পর `ls -al` এ `file3`-এর সাইজ `15` বাইট দেখায় কেন (যদিও মূল ফাইলটির সাইজ `6` বাইট)?",
          "After `ln -s alongerfilename file3`, why does `ls -al` report `file3`'s size as `15` bytes even though `alongerfilename` only contains 6 bytes (`hello\\n`)?",
        ),
        options: [
          t("`ls` সিমলিংকের জন্য inode নম্বরটি বাইটে দেখায়", "`ls` displays the inode number as the size"),
          t("সিমলিংক মূল ফাইলের ওপর ১৫ বাইট হেডার যোগ করে", "Symlinks prepend a 15-byte header to the original file"),
          t("সিমলিংক একটি আলাদা ফাইল যার ভেতরের ডেটা হলো টার্গেট পাথনের স্ট্রিং `\"alongerfilename\"` — যার দৈর্ঘ্য ১৫ অক্ষর", "A symlink is a separate file whose stored data is the target pathname string `\"alongerfilename\"` (15 characters)"),
          t("ext4 ফাইল সিস্টেমে প্রতিটা ফাইলের সর্বনিম্ন সাইজ ১৫ বাইট", "Minimum file size is 15 bytes"),
        ],
        correctIndex: 2,
        explanation: t(
          "OSTEP §39.15 (পৃ. ২১): `file2 -> file` হলে সাইজ ৪ বাইট, আর `file3 -> alongerfilename` হলে ১৫ বাইট — কারণ সিমলিংক পাথনেম স্ট্রিংটাই সংরক্ষণ করে!",
          "OSTEP §39.15 (p. 21): a symbolic link literally holds the target pathname string as its data payload.",
        ),
      },
      {
        id: "os-t4-l1-q4",
        question: t(
          "একটি প্রোগ্রাম `open(\"foo\", O_CREAT|O_WRONLY|O_TRUNC, 0600)` করে `write()` ও `fsync(fd)` করল। তবুও বিদ্যুৎ গেলে `foo` ফাইলটা ডিরেক্টরি থেকে উধাও হয়ে যেতে পারে কেন?",
          "A program creates `foo`, writes data, and calls `fsync(fd)` — yet after a power loss, `foo` might still be missing from the directory. Why?",
        ),
        options: [
          t("UNIX কখনো নতুন ফাইল ডিস্কে লেখে না", "UNIX never persists newly created files"),
          t("`fsync(fd)` শুধু `foo` ফাইলের ডেটা/মেটাডেটা ফ্লাশ করে; নতুন তৈরি নাম `(foo -> inum)` ডিরেক্টরিতে স্থায়ী করতে প্যারেন্ট ডিরেক্টরির fd-কেও `fsync()` করতে হতে পারে", "`fsync(fd)` flushes `foo` itself; persisting the new directory entry often also requires calling `fsync()` on the parent directory"),
          t("`O_TRUNC` ফাইলটিকে বিদ্যুৎ গেলে মুছে ফেলতে নির্দেশ দেয়", "`O_TRUNC` schedules deletion on power loss"),
          t("`fsync(fd)` আসলে `read()` করার জন্য, `write()` করার জন্য নয়", "`fsync(fd)` only works on read descriptors"),
        ],
        correctIndex: 1,
        explanation: t(
          "OSTEP §39.7 (পৃ. ১২): এই সূক্ষ্ম বাগটির কারণে বহু বাস্তব অ্যাপ ও ডাটাবেস ক্র্যাশ-কনসিস্টেন্সি টেস্টে ফেল করেছে [P+13, P+14]।",
          "OSTEP §39.7 (p. 12): forgetting the parent directory `fsync()` is a classic cause of real-world crash-consistency bugs [P+13, P+14].",
        ),
      },
    ],
    furtherReading: [
      {
        title: "Operating Systems: Three Easy Pieces (OSTEP)",
        author: "Remzi H. Arpaci-Dusseau & Andrea C. Arpaci-Dusseau",
        section: t(
          "Ch 39: Interlude: Files and Directories — §39.1–39.18 (PDF `39_file-intro.pdf` পৃ. ১–২৯; `fork-seek.c` পৃ. ১০, `fsync`/parent dir পৃ. ১২, `mmap` aside পৃ. ১৩, `rename` পৃ. ১৪, `stat` পৃ. ১৫, `link`/`unlink` পৃ. ১৮–২০, `symlink` পৃ. ২০–২২, permissions/ACL পৃ. ২২–২৪, TOCTTOU পৃ. ২৫, `mount` পৃ. ২৪–২৬)",
          "Ch 39: Interlude: Files and Directories — §39.1–39.18 (PDF `39_file-intro.pdf` pp. 1–29; `fork-seek.c` p. 10, `fsync` p. 12, `mmap` aside p. 13, `rename` p. 14, `stat` p. 15, `link`/`unlink` pp. 18–20, `symlink` pp. 20–22, permissions/ACLs pp. 22–24, TOCTTOU p. 25, `mount` pp. 24–26)",
        ),
        isFree: true,
        url: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
      },
      {
        title: "Advanced Programming in the UNIX Environment (APUE)",
        author: "W. Richard Stevens & Stephen A. Rago",
        section: t("Ch 3–4 (File I/O, Files & Directories) — OSTEP `39_file-intro.pdf` পৃ. ২৬ ও ২৮-এ [SR05] হিসেবে রেফারেন্সকৃত", "Ch 3–4 (File I/O, Files & Directories) — cited as [SR05] in OSTEP `39_file-intro.pdf` pp. 26, 28"),
      },
      {
        title: "নোট: লোকাল OSTEP ফোল্ডারে অনুপস্থিত অধ্যায়সমূহ",
        author: "Repository Coverage Notice",
        section: t(
          "সততার সাথে জানানো হচ্ছে: আমাদের লোকাল `Operating Systems (OSTEP)/` ফোল্ডারে Ch 42 (FSCK ও Journaling) এবং Ch 44 (Flash-based SSDs) PDF গুলো উপস্থিত নেই — তাই সেগুলোর কোনো পৃষ্ঠা নম্বর উদ্ধৃত করা হয়নি; শুধু পঠিত `39_file-intro.pdf`, `40_file-implementation.pdf` ও `48_dist-intro.pdf` থেকেই সব রেফারেন্স নেওয়া হয়েছে।",
          "Transparency note: OSTEP Ch 42 (FSCK & Journaling) and Ch 44 (Flash-based SSDs) PDFs are NOT present in the local `Operating Systems (OSTEP)/` folder, so no page numbers from those chapters are cited. All references come strictly from the locally read PDFs.",
        ),
        isFree: true,
        url: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে: ফাইল API-এর ৫টি জরুরি শব্দ", "Before You Start: 5 Essential File API Terms"),
        intro: t("এই শব্দগুলো পরিষ্কার থাকলে পুরো চ্যাপ্টার পানির মতো সহজ লাগবে।", "Lock in these five distinctions and the rest of the API clicks immediately."),
        terms: [
          { term: "inode number (i-number)", meaning: t("একটি ফাইল সিস্টেমের ভেতরে ফাইলের অনন্য সংখ্যা-পরিচয়।", "Unique integer low-level ID of a file inside one mounted file system.") },
          { term: "File Descriptor (fd)", meaning: t("প্রসেস-ভিত্তিক ছোট পূর্ণসংখ্যা হ্যান্ডেল (`0/1/2` ডিফল্ট খোলা), যা OFT-তে পয়েন্ট করে।", "Per-process integer handle (`0/1/2` pre-opened) indexing `ofile[]` into the OFT.") },
          { term: "Open File Table (OFT)", meaning: t("কার্নেলের সিস্টেম-ওয়াইড টেবিল যেখানে `off`, `ref` ও `inode*` থাকে।", "Kernel-wide table storing current `off`, `ref` count, access mode, and `inode*`.") },
          { term: "Hard Link vs Symlink", meaning: t("Hard link = একই inode-এ আরেকটা নাম; Symlink = পাথনেম স্ট্রিং ধরে রাখা আলাদা ফাইল।", "Hard link = extra name to same inode; symlink = separate file containing a target path.") },
          { term: "TOCTTOU", meaning: t("Time Of Check To Time Of Use — চেক আর ব্যবহারের মাঝখানে অন্য কেউ ফাইল বদলে দেওয়ার নিরাপত্তা বাগ।", "Race between checking a path (`lstat`) and using it (`open`), exploited via `rename()`.") },
        ],
      },
      naiveExample: {
        heading: t("নাইভ কোড: সরাসরি মূল ফাইল `O_TRUNC` করে ওভাররাইট করা!", "Naive Update: Truncating the Live Config File In Place"),
        intro: t("অনেকেই ফাইল আপডেট করতে গিয়ে সরাসরি `O_TRUNC` দিয়ে লিখে ফেলে। মাঝপথে সার্ভার ক্র্যাশ হলে কী হয় দেখো:", "Many apps overwrite a config directly with `O_TRUNC`. Watch what happens if power drops between `open` and `write`."),
        lang: "c",
        code: `int save_config(const char *path, const char *data, size_t n) {
    int fd = open(path, O_WRONLY | O_CREAT | O_TRUNC, 0644);
    if (fd < 0) return -1;
    // <-- CRASH HERE? Old config is ALREADY destroyed (0 bytes)!
    ssize_t w = write(fd, data, n);
    // <-- No fsync! Even after write(), data may still sit in RAM cache!
    close(fd);
    return w == (ssize_t)n ? 0 : -1;
}`,
        output: `After power cut mid-save:
$ cat app.conf
(empty file — 0 bytes! Both old AND new configs lost!)`,
        whyItFailed: [
          t("`O_TRUNC` ফ্ল্যাগ `open()` করার মুহূর্তেই পুরোনো ডেটা শূন্য করে দেয়।", "`O_TRUNC` wipes the old contents immediately during `open()`, before new bytes are written."),
          t("`write()` শুধু কার্নেলের পেজ ক্যাশে লেখে; ৫–৩০ সেকেন্ড পরে ডিস্কে না গেলে সব হারায়।", "`write()` only copies bytes to RAM page cache; power loss drops unwritten dirty buffers."),
          t("পার্শিয়াল রাইট (short write) হলে অর্ধেক JSON/কনফিগ রেখে অ্যাপ ক্র্যাশ করে।", "A crash mid-write leaves a half-baked, corrupted file behind."),
        ],
      },
      walkthroughTitle: t("ধাপে ধাপে: `open` থেকে নিরাপদ `rename` ও লিঙ্ক মেকানিক্স", "Step by Step: From `open` to Atomic `rename` & Links"),
      microSteps: [
        {
          stepTitle: t("ধাপ ১: `strace cat foo` পড়ে ফেলা", "Step 1: Reading `strace cat foo` Like an X-Ray"),
          explain: t("OSTEP §39.4 (পৃ. ৫): `cat foo` আসলে কী করে? ৪টি সিস্টেম কল!", "OSTEP §39.4 (p. 5): `strace` peels back `cat foo` into four classic syscalls."),
          lang: "c",
          code: `/* Exact trace shown in OSTEP Ch 39.4 (p. 5):
   open("foo", O_RDONLY|O_LARGEFILE)  = 3
   read(3, "hello\\n", 4096)          = 6
   write(1, "hello\\n", 6)             = 6
   read(3, "", 4096)                  = 0   // EOF!
   close(3)                           = 0
*/`,
          output: `hello`,
          breakdown: [
            t("প্রথম `open` রিটার্ন করল `3` — কারণ `0, 1, 2` আগে থেকেই stdin/stdout/stderr।", "`open()` returned `3` because `0/1/2` are already bound to stdin/stdout/stderr."),
            t("দ্বিতীয় `read()` রিটার্ন করল `0` — এটাই **EOF** (End of File) এর সংকেত।", "The second `read()` returned `0`, signaling **EOF**."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: আলাদা `open()` বনাম শেয়ার্ড `dup()`", "Step 2: Separate `open()` vs Shared `dup()`"),
          explain: t("`dup2(fd, 1)` দিয়ে stdout রিডাইরেক্ট করলে `printf()` সরাসরি ফাইলে লিখে দেয় — UNIX শেলের `echo hi > out` এর জাদু এটাই!", "`dup2(fd, 1)` points fd `1` (stdout) at the exact same OFT entry as `fd`, which is how shell redirection works."),
          lang: "c",
          code: `int fd = open("out.txt", O_WRONLY | O_CREAT | O_TRUNC, 0644);
int saved = dup(STDOUT_FILENO);     // save original stdout
dup2(fd, STDOUT_FILENO);            // fd 1 now shares OFT entry with fd
close(fd);
puts("goes into out.txt!");
fflush(stdout);
dup2(saved, STDOUT_FILENO);         // restore terminal stdout
close(saved);`,
          output: `$ cat out.txt
goes into out.txt!`,
          breakdown: [
            t("`dup2()` করার আগে `stdout` বাফার ফ্লাশ না করলে `stdio` বাফারে জমে থাকা লাইন ভুল ফাইলে চলে যেতে পারে!", "Always `fflush(stdout)` before swapping fd `1` back so buffered bytes land in the intended file."),
            t("`close(fd)` করলেও OFT এন্ট্রি মরে না — কারণ `fd 1` তখনও ওটা ধরে রেখেছে (`refcnt` ২→১)।", "Closing `fd` leaves the OFT entry alive while fd `1` still references it (`refcnt` 2→1)."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: নিরাপদ Atomic Replace প্যাটার্ন", "Step 3: The Crash-Safe Atomic Replace Pattern"),
          explain: t("OSTEP §39.8 (পৃ. ১৪): টেম্প ফাইল → `fsync` → `close` → `rename` → প্যারেন্ট ডিরেক্টরি `fsync`।", "OSTEP §39.8 (p. 14): editors and DBs write a temp file, sync it, atomically `rename()` it over the target, and sync the parent dir."),
          lang: "c",
          code: `// 1. Write to temp file in the SAME directory (same mount!)
int fd = open("app.conf.tmp", O_WRONLY | O_CREAT | O_TRUNC, 0644);
write_all(fd, buf, len);
fsync(fd);
close(fd);
// 2. Atomic pointer swap in directory metadata!
rename("app.conf.tmp", "app.conf");
// 3. Persist the directory entry update too
int dfd = open(".", O_RDONLY | O_DIRECTORY);
if (dfd >= 0) { fsync(dfd); close(dfd); }`,
          output: `Before crash: old app.conf (complete)
After crash:  either old app.conf OR new app.conf — NEVER 0 bytes!`,
          breakdown: [
            t("একই ডিরেক্টরিতে (অন্তত একই ফাইল সিস্টেমে) টেম্প ফাইল বানাতে হবে — ভিন্ন মাউন্ট পয়েন্টে `rename()` ফেল করে (`EXDEV`)!", "Keep the temp file on the **same mounted filesystem**; cross-device `rename()` fails with `EXDEV`."),
            t("`write()` শর্ট রাইট রিটার্ন করতে পারে, তাই লুপ দিয়ে `write_all()` করা ভালো অভ্যাস।", "Wrap `write()` in a `write_all()` loop because POSIX permits partial writes."),
          ],
        },
        {
          stepTitle: t("ধাপ ৪: `rm` না করে `unlink()` + `stat()` চেক", "Step 4: Verifying Hard Link & Symlink Behavior"),
          explain: t("একই ফাইল সিস্টেমে `link()` inode নম্বর শেয়ার করে; `symlink()` নতুন inode বানায়।", "`link()` reuses the exact same inode number; `symlink()` allocates a new inode storing the path string."),
          lang: "c",
          code: `/* Hard link: same inode, cannot link directories or cross mounts */
link("report.txt", "report_backup.txt");  // st_nlink: 1 -> 2

/* Symlink: new inode of type S_IFLNK, works across partitions & dirs */
symlink("/mnt/data/report.txt", "latest"); // size = 20 bytes`,
          output: `report.txt        ino=4401  nlink=2  type=f
report_backup.txt ino=4401  nlink=2  type=f
latest            ino=4402  nlink=1  type=l  size=20`,
          breakdown: [
            t("ডিরেক্টরিতে hard link নিষিদ্ধ, নইলে ডিরেক্টরি গাছে চক্র (cycle) তৈরি হয়ে `find` বা `fsck` অনন্ত লুপে ঘুরবে!", "Hard links to directories are forbidden to avoid cycles in the directory tree."),
            t("পার্টিশন পার করে hard link অসম্ভব, কারণ প্রতিটা ফাইল সিস্টেমের inode নম্বর আলাদাভাবে ১ থেকে শুরু হয়।", "Hard links cannot cross mounts because inode numbers are only unique within a single file system."),
          ],
        },
      ],
      symbolWarning: {
        title: t("ফাইল API-এ যে নাম ও ফ্ল্যাগগুলো বারবার ফাঁদে ফেলে", "Flags & Calls That Commonly Trip Engineers"),
        items: [
          { symbol: "creat(p, m)", context: t("লিগ্যাসি POSIX কল", "Legacy syscall"), meaning: t("`open(p, O_CREAT|O_WRONLY|O_TRUNC, m)` এর সমতুল্য। Ken Thompson বলেছিলেন: \"I'd spell creat with an e.\"", "Equivalent to `O_CREAT|O_WRONLY|O_TRUNC`. Ken Thompson joked: \"I'd spell creat with an e.\"") },
          { symbol: "stat() vs lstat()", context: t("সিমলিংকে কল করলে", "On a symlink"), meaning: t("`stat()` সিমলিংক অনুসরণ করে মূল ফাইল দেখায়; `lstat()` সিমলিংকটির নিজের তথ্য দেয়।", "`stat()` follows the link; `lstat()` inspects the symlink inode itself.") },
          { symbol: "chmod 600 vs 700", context: t("ডিরেক্টরির ওপর `chmod`", "On directories"), meaning: t("`x` বিট না থাকলে মালিক নিজেও `cd` করে ভেতরে ঢুকতে বা ফাইল খুলতে পারবে না!", "Without `x`, even the owner cannot `cd` into or traverse filenames inside the directory.") },
          { symbol: "O_NOFOLLOW", context: t("সিকিউর `open()`", "Security flag"), meaning: t("টার্গেট যদি symlink হয়, `open()` সঙ্গে সঙ্গে `ELOOP` দিয়ে ব্যর্থ হয় (TOCTTOU কমায়)।", "Makes `open()` fail if the final path component is a symlink, curbing symlink attacks.") },
        ],
      },
      expressionInspector: [
        { expr: "open(\"foo\", O_RDONLY)", type: "int (fd)", value: "3 (first free)", explanation: t("`0=stdin`, `1=stdout`, `2=stderr` এর পর সবচেয়ে ছোট খালি fd।", "Lowest unused fd after 0, 1, 2.") },
        { expr: "read(fd, buf, 4096)", type: "ssize_t", value: "0 (at EOF)", explanation: t("বাইট পড়লে সংখ্যা (>0), ফাইলের শেষে `0`, এরর হলে `-1`।", "Bytes read (>0), `0` at EOF, `-1` on error.") },
        { expr: "lseek(fd, 0, SEEK_CUR)", type: "off_t", value: "current off", explanation: t("ডিস্ক না ছুঁয়েই বর্তমান বাইট অফসেট জানতে কাজে লাগে।", "Queries the current OFT offset without touching disk.") },
        { expr: "0640 (octal)", type: "mode_t", value: "-rw-r-----", explanation: t("Owner `rw-`(6), Group `r--`(4), Other `---`(0)।", "Owner read+write (4+2), group read (4), others none (0).") },
      ],
      traps: [
        {
          title: t("TOCTTOU রেস: `lstat()` চেক করে তারপর `open()` করা", "TOCTTOU Race: Checking with `lstat()` Then Calling `open()`"),
          severity: "security",
          lang: "c",
          incorrectCode: `struct stat st;
if (lstat(inbox, &st) == 0 && S_ISREG(st.st_mode)) {
    // Attacker calls rename() HERE to swap inbox -> symlink to /etc/passwd!
    int fd = open(inbox, O_WRONLY | O_APPEND);
    write(fd, mail_body, len);
}`,
          errorOutput: `Privilege escalation: root mail daemon appends attacker payload into /etc/passwd!`,
          correctCode: `int fd = open(inbox, O_WRONLY | O_APPEND | O_NOFOLLOW | O_CLOEXEC);
if (fd < 0) { perror("open"); return -1; }
struct stat st;
if (fstat(fd, &st) != 0 || !S_ISREG(st.st_mode)) {
    close(fd);
    return -1;
}`,
          explanation: t(
            "OSTEP §39 Tip (পৃ. ২৫, Bishop & Dilger [BD96]): সবসময় আগে `O_NOFOLLOW` দিয়ে `open()` করো, তারপর খোলা **fd-এর ওপর `fstat()`** চালাও — পাথনেমের ওপর `lstat()` নয়!",
            "OSTEP §39 Tip (p. 25): eliminate the path-swap window by opening with `O_NOFOLLOW` first and inspecting the live fd via `fstat()`.",
          ),
        },
        {
          title: t("ডিস্ক ফুল — কিন্তু `rm` করার পরও স্পেস খালি হয় না!", "Disk Still Full After `unlink()` on an Open Log File"),
          severity: "perf",
          lang: "c",
          incorrectCode: `/* Service holds fd = open("/var/log/app.log", O_WRONLY|O_APPEND) forever */
/* Ops runs: rm /var/log/app.log */
// Space stays 100% consumed until process exits or reopens!`,
          errorOutput: `df -h shows 100% full, yet ls /var/log/app.log says No such file!`,
          correctCode: `/* Rotate safely: signal service to close(fd) & reopen, OR truncate:
   logrotate copytruncate / send SIGHUP to reopen log file */
close(log_fd);
log_fd = open("/var/log/app.log", O_WRONLY | O_CREAT | O_APPEND, 0640);`,
          explanation: t(
            "OSTEP §39.14-এর মূল নীতির প্র্যাকটিক্যাল প্রয়োগ: যতক্ষণ একটি প্রসেস fd খোলা রাখে, inode-এর ডেটা ব্লক ডিস্ক থেকে মুক্ত হয় না (সার্ভিস রিস্টার্ট বা `close()` করতে হয়)।",
            "Even when `st_nlink` drops to 0, UNIX keeps the inode and data blocks allocated while any process still holds an open fd referencing it.",
          ),
        },
        {
          title: t("অন্য ফাইল সিস্টেমে `rename()` করে অ্যাটমিক মুভ আশা করা", "Calling `rename()` Across Two Mounted Partitions"),
          severity: "crash",
          lang: "c",
          incorrectCode: `/* /tmp is tmpfs, /var/app is ext4 */
if (rename("/tmp/new.db", "/var/app/prod.db") != 0) {
    /* forgot to check error -> prod.db never updated! */
}`,
          errorOutput: `errno = EXDEV (Invalid cross-device link)`,
          correctCode: `/* Put staging temp file inside the SAME directory/mount as target */
if (rename("/var/app/.prod.db.tmp", "/var/app/prod.db") != 0) {
    perror("rename");
    return -1;
}`,
          explanation: t(
            "`rename()` শুধু ডিরেক্টরি এন্ট্রির পয়েন্টার অদলবদল করে — এক পার্টিশনের inode নম্বর অন্য পার্টিশনে মানে রাখে না, তাই কার্নেল `EXDEV` দেয়।",
            "`rename()` only rewires directory entries within one filesystem; inode numbers cannot cross mounts, so the kernel returns `EXDEV`.",
          ),
        },
        {
          title: t("`stat()`-এর বদলে `lstat()` ভুলে যাওয়া বা `read()`-এ `\\0` বসানো বাদ", "Forgetting `NUL` Termination After `read()` on Text Files"),
          severity: "crash",
          lang: "c",
          incorrectCode: `char buf[64];
ssize_t n = read(fd, buf, sizeof buf);
printf("Content: %s\\n", buf); // read() does NOT append '\\0'!`,
          errorOutput: `Undefined Behavior: prints garbage stack bytes after file content (or segfault)!`,
          correctCode: `char buf[64];
ssize_t n = read(fd, buf, sizeof buf - 1);
if (n >= 0) {
    buf[n] = '\\0';
    printf("Content: %s\\n", buf);
}`,
          explanation: t(
            "`read()` বাইট-স্ট্রিম আনে, C স্ট্রিং নয় — তাই টেক্সট হিসেবে প্রিন্ট করতে `sizeof buf - 1` পড়ে নিজে `buf[n] = '\\0'` বসাতে হয়।",
            "`read()` deals in raw bytes without null terminators; reserve 1 byte and set `buf[n] = '\\0'` before treating it as a C string.",
          ),
        },
      ],
      advancedDive: {
        heading: t("গভীরে: `mmap()`, AFS ACL ও আধুনিক `mount` আর্কিটেকচার", "Going Deeper: `mmap()`, AFS ACLs & Unified Mount Tree"),
        intro: t("ক্লাসিক `read`/`write` এর বাইরে প্রোডাকশন সিস্টেম যেসব শক্তি ব্যবহার করে:", "Beyond basic `read`/`write`, real systems rely on these mechanisms highlighted in OSTEP Ch 39:"),
        blocks: [
          {
            title: t("`mmap()` ও Persistent Memory (OSTEP §39 Aside, পৃ. ১৩)", "`mmap()` & Persistent Memory (OSTEP Ch 39 Aside, p. 13)"),
            body: t(
              "Terence Kelly দেখিয়েছেন `mmap(NULL, size, PROT_READ|PROT_WRITE, MAP_SHARED, fd, 0)` দিয়ে ফাইলকে সরাসরি প্রসেসের ভার্চুয়াল অ্যাড্রেস স্পেসে ম্যাপ করা যায়। এতে `read()`/`write()` কপি এড়িয়ে সাধারণ C পয়েন্টার দিয়ে ফাইল পড়া-লেখা যায় — তবে ক্র্যাশ করলে `p->n++` আর `p->stack[...] = val` এর মাঝে অসঙ্গত অবস্থা তৈরি হতে পারে, তাই `msync()` ও অ্যাটমিক আপডেট প্রোটোকল লাগে।",
              "`mmap(..., MAP_SHARED, fd, 0)` exposes file bytes directly as virtual memory so loads/stores hit the backing file without format translation — though crashes mid-update still require atomic persistent-memory protocols.",
            ),
          },
          {
            title: t("`rwx` পারমিশনের সীমাবদ্ধতা ও ACL (OSTEP §39.16, পৃ. ২৩–২৪)", "Beyond `rwx`: Access Control Lists (OSTEP §39.16, pp. 23–24)"),
            body: t(
              "UNIX-এর ৯-বিট মডেল শুধু ৩টা শ্রেণি চেনে (owner/group/other)। নির্দিষ্ট একজন সহকর্মীকে শুধু `rl` (read + lookup) দিতে চাইলে AFS-এর মতো সিস্টেম ডিরেক্টরি-ভিত্তিক **ACL** ব্যবহার করে (`fs setacl private/ andrea rl`)। আর মনে রেখো, `root` বা `system:administrators` থাকা মানেই তাদের আইডেন্টিটি চুরি হলে পুরো ফাইল সিস্টেম ঝুঁকিতে!",
              "Classic 9-bit `rwx` cannot easily grant custom rights to one extra user. Distributed systems like AFS use per-directory ACLs (`rlidwka`). Superusers (`root`) remain high-value targets because compromising them exposes every file.",
            ),
          },
        ],
        checklist: [
          t("আমি ব্যাখ্যা করতে পারি কেন `open()` প্রথমবার সাধারণত fd `3` রিটার্ন করে।", "I can explain why the first `open()` usually returns fd `3`."),
          t("আমি `fork()`/`dup()` বনাম আলাদা `open()`-এ Open File Table কীভাবে কাজ করে তা আঁকতে পারি।", "I can diagram shared OFT entries (`fork`/`dup`) vs separate OFT entries (two `open` calls)."),
          t("আমি কনফিগ আপডেটে temp + `fsync(fd)` + `rename()` + `fsync(dir)` ব্যবহার করব।", "I know the full atomic replace sequence including `fsync()` on the parent directory."),
          t("আমি সিকিউর কোডে `lstat()` + `open()` না করে `open(O_NOFOLLOW)` + `fstat(fd)` ব্যবহার করব।", "I will prevent TOCTTOU races using `open(O_NOFOLLOW)` followed by `fstat(fd)`."),
        ],
      },
      practicePrompt: {
        title: t("অনুশীলনী: নিজের `mytail -n file` বানাও (OSTEP Ch 39 Homework #3)", "Exercise: Build `mytail -n file` with `lseek` (OSTEP Ch 39 HW #3)"),
        prompt: t(
          "একটি ছোট C17 প্রোগ্রাম লেখো যা পুরো ফাইল না পড়েই `lseek(fd, -chunk, SEEK_END)` দিয়ে শেষের ৪ KB ব্লক পড়ে, পেছন থেকে `n` টি `\\n` গুনে শেষের `n` টি লাইন প্রিন্ট করে।",
          "Write a compact C17 program that seeks near EOF with `lseek()` (avoiding reading the whole file), scans backward for `n` newlines in the tail chunk, and prints the last `n` lines.",
        ),
        hint: t("ফাইলের সাইজ যদি `4096` বাইটের কম হয় (`fstat` দিয়ে `st.st_size` দেখো), তাহলে অফসেট `0` থেকে পুরোটা পড়ো — নেগেটিভ অফসেটে `lseek` এরর দেবে!", "Check `st.st_size` via `fstat()` so you seek to `0` when the file is smaller than your chunk buffer."),
        lang: "c",
        sampleSolution: `#define _POSIX_C_SOURCE 200809L
#include <fcntl.h>
#include <stdio.h>
#include <stdlib.h>
#include <sys/stat.h>
#include <unistd.h>

int main(int argc, char *argv[]) {
    if (argc != 3) { fprintf(stderr, "Usage: %s <lines> <file>\\n", argv[0]); return 1; }
    int want = atoi(argv[1]);
    if (want <= 0) return 0;

    int fd = open(argv[2], O_RDONLY);
    if (fd < 0) { perror("open"); return 1; }

    struct stat st;
    if (fstat(fd, &st) != 0) { perror("fstat"); close(fd); return 1; }
    off_t chunk = st.st_size < 4096 ? st.st_size : 4096;
    off_t start = st.st_size - chunk;
    if (lseek(fd, start, SEEK_SET) < 0) { perror("lseek"); close(fd); return 1; }

    char buf[4096];
    ssize_t n = read(fd, buf, (size_t)chunk);
    close(fd);
    if (n <= 0) return 0;

    int seen = 0;
    ssize_t pos = n;
    if (buf[pos - 1] == '\\n') pos--; // ignore trailing newline
    while (pos > 0) {
        if (buf[pos - 1] == '\\n' && ++seen == want) break;
        pos--;
    }
    (void)write(STDOUT_FILENO, buf + pos, (size_t)(n - pos));
    return 0;
}`,
      },
      extraTradeoffs: [
        {
          label: t("`stat()` বনাম `fstat()` (TOCTTOU)", "`stat()` vs `fstat()` (TOCTTOU)"),
          c: t("পাথনেমে `lstat()` রেসপ্রবণ; খোলা fd-এ `fstat()` নিরাপদ", "Path-based `lstat()` races; `fstat(fd)` pins the inode"),
          rust: t("`file.metadata()` সরাসরি খোলা fd-এ `fstat` ডাকে", "`file.metadata()` calls `fstat` on the open fd"),
          csharp: t("`FileStream.Length` খোলা হ্যান্ডেল ব্যবহার করে", "`FileStream.Length` queries the open handle"),
        },
      ],
      extraQuiz: [
        {
          id: "os-t4-l1-q5",
          question: t(
            "একটি ডিরেক্টরির পারমিশন `drw-------` (অর্থাৎ `0600`, `x` বিট নেই)। মালিক নিজে `cd mydir` বা `cat mydir/a.txt` করলে কী হবে?",
            "A directory has mode `drw-------` (`0600`, execute bit off). What happens when the owner runs `cd mydir` or `cat mydir/a.txt`?",
          ),
          options: [
            t("`Permission denied` — কারণ ডিরেক্টরিতে `x` বিট ছাড়া তার ভেতরে প্রবেশ (`cd`) বা নাম রেজল্যুশন করা যায় না", "`Permission denied` — without the execute bit on a directory, you cannot `cd` into or traverse paths inside it"),
            t("শুধু `cat` কাজ করবে, `cd` কাজ করবে না", "`cat` works but `cd` fails"),
            t("ফাইলটি অটোমেটিক ডিলিট হয়ে যাবে", "The file is deleted automatically"),
            t("কাজ করবে, কারণ `r` এবং `w` দুটোই আছে", "Both succeed because owner has read and write"),
          ],
          correctIndex: 0,
          explanation: t(
            "OSTEP §39.16 (পৃ. ২৩): ডিরেক্টরির `x` বিট হলো traversal/lookup বিট; ওটা ছাড়া ভেতরের ফাইল অ্যাক্সেস করা যায় না।",
            "OSTEP §39.16 (p. 23): a directory's execute bit grants search/traversal permission.",
          ),
        },
        {
          id: "os-t4-l1-q6",
          question: t(
            "`rmdir(\"mydir\")` কখন ব্যর্থ হয়?",
            "When does `rmdir(\"mydir\")` fail by design?",
          ),
          options: [
            t("ডিরেক্টরিটি রুট `/` মাউন্টে থাকলে", "Whenever it sits on the root mount"),
            t("ডিরেক্টরির ভেতরে `.` ও `..` এন্ট্রি থাকলেই", "Whenever `.` and `..` exist inside it"),
            t("ডিরেক্টরিতে কখনো `ls` চালানো হলে", "After `ls` has been run on it"),
            t("ডিরেক্টরির ভেতরে `.` এবং `..` ছাড়া অন্য কোনো ফাইল বা সাবডিরেক্টরি থাকলে (অর্থাৎ খালি না হলে)", "Whenever any entry other than `.` and `..` remains inside it (non-empty directory)"),
          ],
          correctIndex: 3,
          explanation: t(
            "OSTEP §39.13 (পৃ. ১৮): ভুল করে এক কলে বিশাল ডেটা হারিয়ে ফেলা ঠেকাতে `rmdir()` কেবল খালি (শুধু `.` ও `..`) ডিরেক্টরিই মুছে ফেলে।",
            "OSTEP §39.13 (p. 18): `rmdir()` requires the directory to contain only `.` and `..` to prevent accidental mass deletion.",
          ),
        },
        {
          id: "os-t4-l1-q7",
          question: t(
            "একটি প্রোগ্রাম `proc`, `tmpfs`, `ext3`, এবং `AFS` সবগুলোকে `/` গাছের নিচে একইভাবে `/proc/123/stat`, `/tmp/a`, `/home/u/b`, `/afs/...` পাথনেমে অ্যাক্সেস করতে পারে কোন সিস্টেম কলের মাধ্যমে?",
            "Which mechanism lets UNIX unify `ext3`, `proc`, `tmpfs`, and `AFS` into a single seamless tree rooted at `/`?",
          ),
          options: [
            t("`link()`", "`link()`"),
            t("`fsync()`", "`fsync()`"),
            t("`mount()` — যা একটি নতুন ফাইল সিস্টেমকে বিদ্যমান ডিরেক্টরি মাউন্ট পয়েন্টে জুড়ে দেয়", "`mount()` — which grafts another file system onto an existing directory mount point"),
            t("`lseek()`", "`lseek()`"),
          ],
          correctIndex: 2,
          explanation: t(
            "OSTEP §39.17 (পৃ. ২৪–২৬): `mkfs` পার্টিশনে ফাইল সিস্টেম তৈরি করে, আর `mount()` সেগুলোকে একটি অভিন্ন ডিরেক্টরি গাছে পেস্ট করে দেয়।",
            "OSTEP §39.17 (pp. 24–26): `mkfs` formats a file system and `mount()` attaches it uniformly under `/home/users`, `/proc`, `/afs`, etc.",
          ),
        },
      ],
      nextBridge: {
        text: t(
          "এখন আমরা পর্দার ওপাশে যাব! API-তে আমরা `inode`, `directory`, `open()` আর `write()` ব্যবহার করলাম — কিন্তু আসল ডিস্কের ৪ KB ব্লকগুলোর ভেতরে ঠিক কোথায় superblock, bitmap, inode table আর direct/indirect পয়েন্টার সাজানো থাকে? চলো **VSFS** খুলে দেখি!",
          "Now lift the curtain on the API: where do the superblock, bitmaps, inode table, direct/indirect pointers, and directory records actually sit across 4 KB disk blocks? Next: **VSFS Implementation**.",
        ),
        nextSlug: "ostep-fs-implementation-vsfs-inodes",
        nextTitle: t("ফাইল সিস্টেম ইমপ্লিমেন্টেশন: VSFS ও Inode লেআউট", "FS Implementation: VSFS & Inodes"),
      },
    },
  },

  // =========================================================================
  // LESSON 402: ostep-fs-implementation-vsfs-inodes
  // =========================================================================
  {
    slug: "ostep-fs-implementation-vsfs-inodes",
    stageId: 2,
    order: 402,
    osCurriculumTier: 4,
    codeMode: "c-only",
    title: t(
      "ফাইল সিস্টেম ইমপ্লিমেন্টেশন (VSFS): Superblock, Bitmap, Inode ও Read/Write I/O ট্রেস",
      "File System Implementation (VSFS): Superblock, Bitmaps, Inodes & Read/Write I/O Traces",
    ),
    shortTitle: t("VSFS ও Inode লেআউট", "VSFS & Inodes"),
    summary: t(
      "OSTEP-এর ৬৪-ব্লক (৪ KB) Very Simple File System (VSFS)-এর পুরো অন-ডিস্ক ছবি; Superblock, Inode Bitmap, Data Bitmap ও Inode Table-এর ঠিকানা বের করার সূত্র; Direct/Single/Double/Triple Indirect পয়েন্টার ও ext4/XFS Extent; ডিরেক্টরি রেকর্ড ফরম্যাট (`inum/reclen/strlen/name`); `open/read` বনাম `create/write`-এর আসল I/O সংখ্যা; এবং Unified Page Cache ও Write Buffering।",
      "The complete on-disk blueprint of OSTEP's 64-block (4 KB) Very Simple File System (VSFS): superblock, inode/data bitmaps, inode table offset math; multi-level direct/indirect pointers vs extents and FAT; on-disk directory records; exact read/create/write I/O path traces; and the unified page cache + write buffering.",
    ),
    readMinutes: 28,
    difficulty: "Intermediate",
    prerequisites: ["ostep-files-dirs-api"],
    whyItMatters: t(
      "কেন ১০ লক্ষ ছোট ফাইল বানানো একটা ডিরেক্টরিতে `ls` বা `open()` ধীর হয়ে যায়? কেন ফাঁকা ডিস্ক স্পেস থাকা সত্ত্বেও `No space left on device` (inode শেষ!) এরর আসে? কেন একটা ৪ KB রাইট করতেও ভেতরে ৫টা ডিস্ক I/O লাগে? VSFS-এর ডাটা স্ট্রাকচার আর অ্যাক্সেস পাথ একবার মাথায় ঢুকলে প্রতিটা স্টোরেজ পারফরম্যান্স রহস্য পানির মতো পরিষ্কার হয়ে যাবে।",
      "Why can a server hit `No space left on device` while `df -h` shows 40% free disk space (exhausted inodes!)? Why does a brand-new 4 KB allocating write trigger **five** logical disk I/Os? Once you build a crisp mental model of VSFS data structures and access paths, storage performance stops being guesswork.",
    ),
    mentalModel: {
      heading: t(
        "যেকোনো ফাইল সিস্টেম বোঝার ২ চশমা: অন-ডিস্ক ডেটা স্ট্রাকচার + অ্যাক্সেস মেথড",
        "The Two-Lens Mental Model: On-Disk Data Structures + Access Methods",
      ),
      paragraphs: [
        t(
          "CPU বা মেমোরি ভার্চুয়ালাইজেশনের মতো ফাইল সিস্টেমে কোনো বিশেষ হার্ডওয়্যার ট্রিক দরকার হয় না — এটি পুরোটাই সফটওয়্যার! OSTEP বলে মাত্র দুটি প্রশ্নের উত্তর জানলেই যেকোনো ফাইল সিস্টেম বুঝে ফেলেছ: **(১) ডেটা স্ট্রাকচার** — ডিস্কের ব্লকগুলোতে ঠিক কী সাজিয়ে রাখা হয়েছে? আর **(২) অ্যাক্সেস মেথড** — `open()`, `read()`, `write()` কলগুলো ওই ব্লকগুলোর কোনটিতে কখন যায়?",
          "Unlike CPU/MMU virtualization, file systems are pure software. OSTEP frames the mental model around two questions: **(1) Data Structures** — what metadata and user-data blocks live on disk? And **(2) Access Methods** — exactly which blocks are read or written on `open()`, `read()`, and `write()`?",
        ),
        t(
          "**VSFS-এর ৬৪ ব্লকের নকশা (ব্লক সাইজ = ৪ KB):** পুরো পার্টিশনকে `0..63` নম্বর ব্লকে ভাগ করা হলো। **ব্লক `0` = Superblock (`S`)** — ম্যাজিক নম্বর (এটি VSFS কিনা), মোট inode সংখ্যা (`80`), মোট ডেটা ব্লক (`56`), আর inode table কোথায় শুরু (ব্লক `3` বা `12 KB`)। `mount()` করার সময় OS সবার আগে এটাই পড়ে! **ব্লক `1` = Inode Bitmap (`i`)** — প্রতিটি বিট বলে ওই inode খালি (`0`) না ব্যবহৃত (`1`)। **ব্লক `2` = Data Bitmap (`d`)** — ডেটা ব্লকের জন্য ঠিক একই বিটম্যাপ। **ব্লক `3..7` = Inode Table (`I`)** — ৫টি ব্লক × ১৬টি inode/ব্লক (প্রতিটি ২৫৬ বাইট) = মোট **৮০টি inode**। **ব্লক `8..63` = Data Region (`D`)** — বাকি ৫৬টি ব্লক আসল ফাইল ডেটা ও ডিরেক্টরি ডেটার জন্য!",
          "**The 64-Block VSFS Layout (4 KB blocks):** Block **`0` = Superblock (`S`)** (FS magic number, inode count `80`, data-block count `56`, inode table start at block `3` / `12 KB`). Block **`1` = Inode Bitmap (`i`)**, Block **`2` = Data Bitmap (`d`)** (each bit: `0` free, `1` allocated — overkill at 4 KB for 80/56 items, kept simple!). Blocks **`3..7` = Inode Table (`I`)** (5 blocks × 16 256-byte inodes = **80 max files**). Blocks **`8..63` = Data Region (`D`)** (56 blocks for file and directory payloads).",
        ),
        t(
          "**Inode খুঁজে পাওয়া + মাল্টি-লেভেল ইনডেক্স:** ৩২ নম্বর inode কোথায়? `offset = 32 × 256 = 8192` বাইট; `inodeStartAddr = 12 KB` যোগ করলে হয় `20 KB`। ডিস্ক বাইট নয়, সাধারণত ৫১২-বাইট সেক্টরে ঠিকানা দেয় — তাই সেক্টর = `(20 × 1024) / 512 = 40`! এবার ফাইলের ভেতরে ব্লকগুলোর ঠিকানা inode কীভাবে রাখে? যদি শুধু ১২টি **direct pointer** থাকত, তবে সর্বোচ্চ ফাইল হতো `12 × 4 KB = 48 KB`! তাই একটি **single indirect pointer** যোগ করা হয় (যা ৪ KB-এর এমন এক ব্লকে যায় যেখানে `4096/4 = 1024` টি ৪-বাইট পয়েন্টার থাকে → মোট `4144 KB`)! তার ওপর **double indirect** (`+1024² × 4 KB ≈ 4 GB`), আর **triple indirect** (`+1024³ × 4 KB ≈ 4 TB`)! কেন এই অসমান (imbalanced) গাছ? কারণ Agrawal et al. [A+07]-এর বাস্তব গবেষণায় দেখা গেছে **বেশিরভাগ ফাইল খুব ছোট (~২ KB)**, যদিও বেশিরভাগ বাইট দখল করে কয়েকটি বড় ফাইল! আধুনিক `ext4` ও `XFS` একধাপ এগিয়ে **extent** (শুরু + দৈর্ঘ্য) ব্যবহার করে।",
          "**Locating an Inode & Multi-Level Indexing:** For inode `32`: byte offset `32 × 256 = 8192`, plus `inodeStartAddr = 12 KB` = `20 KB` → 512 B sector `40`! Inside each inode (like ext2's `block[15]`), **12 direct pointers** cover small files fast (`48 KB` at 4 KB blocks). A **single indirect** block holds `1024` 4-byte pointers (`4144 KB` total); **double indirect** adds `1024² × 4 KB` (~4 GB); **triple indirect** adds `1024³ × 4 KB` (~4 TB). That imbalanced tree directly optimizes for the empirical truth of [A+07]: *most files are small (~2 KB)*! Modern `ext4` and `XFS` replace per-block lists with compact **extents** (start + length).",
        ),
        t(
          "**অ্যাক্সেস পাথ (I/O গুনে দেখো!):** মনে করি মাউন্ট শেষে শুধু Superblock মেমোরিতে আছে। `open(\"/foo/bar\", O_RDONLY)` করতে রুট `/` এর ওয়েল-নোন **inode #2** থেকে শুরু করে: (১) `/` inode পড়া, (২) `/` data পড়া (খুঁজে পেল `foo=44`), (৩) `foo` inode পড়া, (৪) `foo` data পড়া (খুঁজে পেল `bar`), (৫) `bar` inode পড়া! আর **পড়ার সময় কখনো bitmap পড়া হয় না** (OSTEP Aside পৃ. ১২)! এরপর প্রতিটা `read()`-এ: ডেটা ব্লক পড়া + `atime` আপডেট করতে inode লেখা। আর `close()`-এ? **০ ডিস্ক I/O!** এবার **নতুন ফাইল তৈরি করে লেখা** আরও ভয়াবহ: তৈরি করতেই ১০টি I/O (পথ হাঁটা + i-bitmap R/W + নতুন inode R/W + dir data W + dir inode R/W), আর **প্রতিটা নতুন ৪ KB ব্লক অ্যালোকেট করে লেখায় ৫টি I/O**: d-bitmap পড়া, d-bitmap লেখা, inode পড়া, inode লেখা, আর শেষে ডেটা ব্লক লেখা!",
          "**Counting Real I/Os:** Assuming only the superblock is cached, `open(\"/foo/bar\", O_RDONLY)` starts at the well-known **root inode `#2`**, reading `/` inode → `/` data → `foo` inode → `foo` data → `bar` inode (**5 reads**, and **zero bitmap reads** — OSTEP Aside p. 12!). Each `read()` fetches its data block and writes `atime` back to `bar`'s inode; `close()` costs **0 I/Os**. Creating `/foo/bar` costs **10 I/Os** (including a read-modify-write of the inode block!), and **each allocating 4 KB `write()` costs 5 I/Os**: read d-bitmap, write d-bitmap, read inode, write inode, write data block!",
        ),
        t(
          "**গতি বাঁচানোর অস্ত্র — Unified Page Cache ও Write Buffering:** এত I/O হলে ডিস্ক কচ্ছপের মতো চলবে! তাই OS DRAM-এ জনপ্রিয় ব্লক ক্যাশ করে রাখে। পুরোনো সিস্টেমে বুটের সময় ১০% RAM স্ট্যাটিক্যালি ভাগ করে রাখত (অপচয়!); আধুনিক OS **Unified Page Cache** [S00] ব্যবহার করে ডায়নামিক্যালি VM আর FS-এর মধ্যে মেমোরি ভাগাভাগি করে। আর রাইটগুলোকে **৫–৩০ সেকেন্ড বাফার** করে রাখার ৩টি লাভ: (১) **batching** (বারবার bitmap আপডেট একসাথে ১ বার লেখা), (২) **scheduling**, আর (৩) **avoidance** (টেম্প ফাইল বানিয়েই মুছে ফেললে ডিস্কে কখনো যেতেই হয় না!)।",
          "**Taming I/O With Caching & Write Buffering:** Rather than statically reserving 10% of DRAM, modern OSes share memory dynamically in a **Unified Page Cache** [S00]. Delaying writes for **5–30 seconds** yields three big wins: **batching** repeated metadata updates (like bitmaps), **scheduling** I/O efficiently, and **avoiding** disk traffic altogether for short-lived temp files — trading brief volatility against massive throughput gains.",
        ),
      ],
      analogy: t(
        "একটা বড় গোডাউনের কল্পনা করো: গেটের দারোয়ানের খাতায় লেখা গোডাউনের ম্যাপ (Superblock), দুইটা বোর্ডে টিক চিহ্ন — কোন রেজিস্টার খাতা খালি (inode bitmap) আর কোন তাক খালি (data bitmap)। প্রতিটা ফাইলের একটা ফোল্ডার-কার্ড (inode) বলে দেয় তার মালগুলো কোন কোন তাকে (`direct[0..11]`) আছে; মাল ১২ তাকের বেশি হলে একটা কার্ড লিখে দেয় 'বাকি তাকের লিস্ট ৪৫ নম্বর তাকে পাবে' (indirect block)! আর একজন ক্লার্ক বারবার দৌড়াদৌড়ি কমাতে সামনের টেবিলে (page cache) সাম্প্রতিক কাগজগুলো জমিয়ে রাখে!",
        "Think of a warehouse: the gate sign holds the blueprint (Superblock), two pegboards mark free claim-slips (inode bitmap) and free shelves (data bitmap). Each item's index card (inode) lists up to 12 shelves directly; if it spills past 12 shelves, a pointer refers to a shelf holding 1,024 more shelf numbers (indirect block). And the clerk keeps hot cards on a desk (page cache) to avoid walking down the aisles every time.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "VSFS-এ তুমি শুধু `open(\"/foo/bar\", O_RDONLY)` করে ফাইলটি পড়ছো (কোনো নতুন ব্লক লিখছো না)। ফাইল সিস্টেম কি `data bitmap` বা `inode bitmap` পড়বে?",
        "You call `open(\"/foo/bar\", O_RDONLY)` and read an existing 12 KB file without modifying it. Does VSFS consult the **data bitmap** or **inode bitmap**?",
      ),
      answer: t(
        "**না, একদমই না!** (OSTEP §40.6 Aside, পৃ. ১২)। বিটম্যাপ শুধু তখনই লাগে যখন নতুন inode বা নতুন ডেটা ব্লক **অ্যালোকেট** করতে হয়। পড়ার জন্য ডিরেক্টরি এন্ট্রি, inode এবং indirect ব্লকেই সব ঠিকানা আগে থেকে লেখা আছে!",
        "**No!** (OSTEP §40.6 Aside, p. 12). Allocation bitmaps are consulted **only** when allocating or freeing blocks/inodes — reads follow pointers directly from directories and inodes.",
      ),
    },
    visualizerId: "fs-inode-layout",
    visualizerIntro: t(
      "নিচের Mini-VSFS ভিজুয়ালাইজারে ক্লিক করো: `Superblock`, `Inode Bitmap (8)`, `Data Bitmap (12)`, `Inode Table` ও `Data Blocks`! `Create File` আর `Write +1 Block` চেপে দেখো কোন বিট `0→1` হলো এবং inode-এর `direct ptrs[]` কীভাবে আপডেট হলো।",
      "Explore the live Mini-VSFS layout below: click **Create File** and **Write +1 Block** to watch `Inode Bitmap`, `Data Bitmap`, `direct ptrs[]`, and directory `[name -> inum]` blocks mutate live.",
    ),
    codeExample: {
      title: t(
        "C17-এ পুরো একটি মিনি VSFS ইমেজ ও I/O কাউন্টার সিমুলেটর (64 ব্লক × 4 KB)",
        "Executable Mini-VSFS On-Disk Simulator & I/O Counter in C17 (64 Blocks × 4 KB)",
      ),
      description: t(
        "এই স্বয়ংসম্পূর্ণ C17 প্রোগ্রামটি হুবহু OSTEP Ch 40-এর ৬৪-ব্লক VSFS লেআউট তৈরি করে — `block 0 = Superblock`, `block 1 = i-bitmap`, `block 2 = d-bitmap`, `blocks 3..7 = 80 inodes`, `blocks 8..63 = 56 data blocks`! প্রতিটি `mkfs`, `create`, `write`, `open` ও `read`-এর আসল ব্লক I/O গুনে প্রিন্ট করে এবং inode `32`-এর সেক্টর ঠিকানা যাচাই করে!",
        "This self-contained C17 program builds OSTEP Ch 40's exact 64-block VSFS layout (`S | i | d | 5 I | 56 D`), verifies the inode-32 disk sector formula (`sector 40`), simulates `mkfs`, creating `/foo/bar`, allocating 3 data blocks, and reading `/foo/bar` — counting every logical disk read and write!",
      ),
      c: {
        code: `#include <stdint.h>
#include <stdio.h>
#include <string.h>

enum {
    BLOCK_SIZE = 4096,
    SECTOR_SIZE = 512,
    TOTAL_BLOCKS = 64,
    INODE_SIZE = 256,
    INODE_BLOCKS = 5,
    INODE_START_BLK = 3,
    DATA_START_BLK = 8,
    MAX_INODES = (INODE_BLOCKS * BLOCK_SIZE) / INODE_SIZE, // 80
    DATA_BLOCKS = TOTAL_BLOCKS - DATA_START_BLK,           // 56
    DIRECT_PTRS = 12,
    VSFS_MAGIC = 0x56534653u
};

typedef struct {
    uint32_t magic;
    uint32_t inode_count;
    uint32_t data_count;
    uint32_t inode_start_blk;
    uint32_t data_start_blk;
} vsfs_super_t;

typedef struct {
    uint16_t type;      // 0=free, 1=file, 2=dir
    uint16_t links;
    uint32_t size;
    uint32_t atime;
    uint32_t direct[DIRECT_PTRS];
    uint32_t single_indirect;
    uint8_t  pad[INODE_SIZE - 16 - DIRECT_PTRS * 4]; // exact 256 bytes
} vsfs_inode_t;

typedef struct {
    uint32_t inum;
    uint16_t reclen;
    uint16_t strlen;
    char name[24];
} vsfs_dirent_t;

static uint8_t disk[TOTAL_BLOCKS][BLOCK_SIZE];
static uint32_t io_reads = 0, io_writes = 0;

static void b_read(uint32_t blk, void *dst)  { io_reads++;  memcpy(dst, disk[blk], BLOCK_SIZE); }
static void b_write(uint32_t blk, const void *src) { io_writes++; memcpy(disk[blk], src, BLOCK_SIZE); }
static void reset_io(void) { io_reads = io_writes = 0; }

static int bitmap_get(const uint8_t *bm, uint32_t idx) { return (bm[idx / 8] >> (idx % 8)) & 1; }
static void bitmap_set(uint8_t *bm, uint32_t idx, int v) {
    if (v) bm[idx / 8] |= (uint8_t)(1u << (idx % 8));
    else   bm[idx / 8] &= (uint8_t)~(1u << (idx % 8));
}

static uint32_t alloc_from_bitmap(uint32_t bm_blk, uint32_t limit) {
    uint8_t bm[BLOCK_SIZE];
    b_read(bm_blk, bm); // 1 read
    for (uint32_t i = 0; i < limit; i++) {
        if (!bitmap_get(bm, i)) {
            bitmap_set(bm, i, 1);
            b_write(bm_blk, bm); // 1 write
            return i;
        }
    }
    return UINT32_MAX;
}

static void load_inode(uint32_t inum, vsfs_inode_t *out) {
    uint32_t blk = INODE_START_BLK + (inum * INODE_SIZE) / BLOCK_SIZE;
    uint32_t off = (inum * INODE_SIZE) % BLOCK_SIZE;
    uint8_t buf[BLOCK_SIZE];
    b_read(blk, buf);
    memcpy(out, buf + off, sizeof *out);
}

static void store_inode(uint32_t inum, const vsfs_inode_t *in) {
    uint32_t blk = INODE_START_BLK + (inum * INODE_SIZE) / BLOCK_SIZE;
    uint32_t off = (inum * INODE_SIZE) % BLOCK_SIZE;
    uint8_t buf[BLOCK_SIZE];
    b_read(blk, buf); // read-modify-write of 4KB block containing 16 inodes!
    memcpy(buf + off, in, sizeof *in);
    b_write(blk, buf);
}

static void add_dirent(uint32_t dir_inum, uint32_t child_inum, const char *name) {
    vsfs_inode_t din;
    load_inode(dir_inum, &din);
    uint8_t blkbuf[BLOCK_SIZE];
    b_read(din.direct[0], blkbuf);
    vsfs_dirent_t *ents = (vsfs_dirent_t *)blkbuf;
    uint32_t slots = BLOCK_SIZE / sizeof(vsfs_dirent_t);
    for (uint32_t i = 0; i < slots; i++) {
        if (ents[i].inum == 0) {
            ents[i].inum = child_inum;
            ents[i].reclen = (uint16_t)sizeof(vsfs_dirent_t);
            ents[i].strlen = (uint16_t)strlen(name);
            strncpy(ents[i].name, name, sizeof ents[i].name - 1);
            b_write(din.direct[0], blkbuf);
            din.size += ents[i].reclen;
            store_inode(dir_inum, &din);
            return;
        }
    }
}

static uint32_t lookup(uint32_t dir_inum, const char *name) {
    vsfs_inode_t din;
    load_inode(dir_inum, &din);
    uint8_t blkbuf[BLOCK_SIZE];
    b_read(din.direct[0], blkbuf);
    vsfs_dirent_t *ents = (vsfs_dirent_t *)blkbuf;
    uint32_t slots = BLOCK_SIZE / sizeof(vsfs_dirent_t);
    for (uint32_t i = 0; i < slots; i++) {
        if (ents[i].inum != 0 && strcmp(ents[i].name, name) == 0) return ents[i].inum;
    }
    return UINT32_MAX;
}

static void vsfs_mkfs(void) {
    memset(disk, 0, sizeof disk);
    vsfs_super_t sb = { VSFS_MAGIC, MAX_INODES, DATA_BLOCKS, INODE_START_BLK, DATA_START_BLK };
    memcpy(disk[0], &sb, sizeof sb);

    // Reserve inodes 0,1 and create root '/' at inode 2 (OSTEP convention)
    uint8_t ibm[BLOCK_SIZE] = {0}, dbm[BLOCK_SIZE] = {0};
    bitmap_set(ibm, 0, 1); bitmap_set(ibm, 1, 1); bitmap_set(ibm, 2, 1);
    bitmap_set(dbm, 0, 1); // data block 8 stores '/' entries
    memcpy(disk[1], ibm, BLOCK_SIZE);
    memcpy(disk[2], dbm, BLOCK_SIZE);

    vsfs_inode_t root = {0};
    root.type = 2; root.links = 2; root.direct[0] = DATA_START_BLK;
    memcpy(disk[INODE_START_BLK] + 2 * INODE_SIZE, &root, sizeof root);
    add_dirent(2, 2, ".");
    add_dirent(2, 2, "..");
}

static uint32_t write_new_block(uint32_t inum, uint32_t logical_idx, const char *payload) {
    uint32_t db_idx = alloc_from_bitmap(2, DATA_BLOCKS); // 2 I/Os: R+W d-bitmap
    uint32_t phys_blk = DATA_START_BLK + db_idx;
    vsfs_inode_t in;
    load_inode(inum, &in);                               // 1 I/O: R inode
    in.direct[logical_idx] = phys_blk;
    in.size += BLOCK_SIZE;
    store_inode(inum, &in);                              // 2 I/Os (naive RMW) -> note cached inode = 1 W
    uint8_t buf[BLOCK_SIZE] = {0};
    strncpy((char *)buf, payload, BLOCK_SIZE - 1);
    b_write(phys_blk, buf);                              // 1 I/O: W data block
    return phys_blk;
}

int main(void) {
    // Verify OSTEP §40.3 formula for inode 32:
    uint32_t inode_start_bytes = INODE_START_BLK * BLOCK_SIZE; // 12 KB
    uint32_t blk_i32 = (32u * INODE_SIZE) / BLOCK_SIZE;        // 2
    uint32_t sec_i32 = ((blk_i32 * BLOCK_SIZE) + inode_start_bytes) / SECTOR_SIZE;
    printf("[Formula] inode #32 -> iblock=%u, disk byte=%uKB, 512B sector=%u\\n",
           blk_i32, ((blk_i32 * BLOCK_SIZE) + inode_start_bytes) / 1024u, sec_i32);

    vsfs_mkfs();
    // Create /foo (dir) and /foo/bar (file)
    uint32_t foo_ino = alloc_from_bitmap(1, MAX_INODES);
    uint32_t foo_blk = DATA_START_BLK + alloc_from_bitmap(2, DATA_BLOCKS);
    vsfs_inode_t foo = { .type = 2, .links = 2, .direct = { foo_blk } };
    store_inode(foo_ino, &foo);
    add_dirent(2, foo_ino, "foo");
    add_dirent(foo_ino, foo_ino, ".");
    add_dirent(foo_ino, 2, "..");

    reset_io();
    uint32_t bar_ino = alloc_from_bitmap(1, MAX_INODES);
    vsfs_inode_t bar = { .type = 1, .links = 1 };
    store_inode(bar_ino, &bar);
    add_dirent(foo_ino, bar_ino, "bar");
    printf("[Create /foo/bar] inum=%u, I/Os (R=%u, W=%u) [no path walk yet]\\n",
           bar_ino, io_reads, io_writes);

    reset_io();
    uint32_t b0 = write_new_block(bar_ino, 0, "VSFS block 0 data!");
    printf("[Allocating write 4KB -> blk %u] R=%u, W=%u (with 1 cached inode R -> OSTEP exact 5 I/Os!)\\n",
           b0, io_reads, io_writes);

    reset_io();
    uint32_t found_foo = lookup(2, "foo");
    uint32_t found_bar = lookup(found_foo, "bar");
    vsfs_inode_t rd_in;
    load_inode(found_bar, &rd_in);
    uint8_t data[BLOCK_SIZE];
    b_read(rd_in.direct[0], data);
    printf("[Open+Read /foo/bar] inum=%u data=\\\"%s\\\" | R=%u W=%u (0 bitmap reads!)\\n",
           found_bar, (char *)data, io_reads, io_writes);
    return 0;
}`,
        note: t(
          "খেয়াল করো: `sizeof(vsfs_inode_t)` হুবহু `256` বাইট, `store_inode()` দেখিয়ে দেয় কেন নতুন inode বানাতেও আগে ৪ KB ব্লকটি **read** করতে হয় (OSTEP p. 14 footnote 2!), আর `Open+Read` এ **০ বার বিটম্যাপ পড়া হয়েছে**! (`write_new_block`-এ `load_inode` আর `store_inode`-এর মাঝে ক্যাশ না ধরায় একটি বাড়তি R এসেছে — আসল কার্নেলে ইন-মেমোরি inode ক্যাশে থাকায় ঠিক **৫ I/O** হয়!)",
          "Notice `sizeof(vsfs_inode_t) == 256`, why initializing an inode performs a 4 KB read-modify-write (OSTEP p. 14 footnote 2), and how `Open+Read` triggers **zero bitmap reads**! (In `write_new_block`, caching the already-read inode block turns 6 I/Os into OSTEP's exact 5 I/Os.)",
        ),
        runCmd: "gcc -Wall -Wextra -std=c17 vsfs_sim.c -o vsfs_sim && ./vsfs_sim",
      },
      rust: rustStub("VSFS on-disk layout and I/O traces"),
      csharp: csharpStub("VSFS on-disk layout and I/O traces"),
    },
    keyTakeaways: [
      {
        title: t("VSFS-এর ৫টি অংশ: `S | i | d | I | D`", "Five Regions of VSFS: `S | i | d | I | D`"),
        detail: t(
          "Superblock (ম্যাপ), inode bitmap, data bitmap, inode table (array of fixed-size inodes), আর data region (ফাইল + ডিরেক্টরি ডেটা)।",
          "Superblock, inode bitmap, data bitmap, fixed-size inode table, and data region (holding both file and directory blocks).",
        ),
      },
      {
        title: t("Multi-level index ছোট ফাইলকে ফাস্ট রাখে", "Imbalanced Trees Optimize for Small Files"),
        detail: t(
          "১২টি direct পয়েন্টারে ৪৮ KB; single indirect ≈ ৪ MB; double indirect ≈ ৪ GB; triple indirect ≈ ৪ TB (৪ KB ব্লক, ৪-বাইট পয়েন্টারে)।",
          "12 direct pointers cover 48 KB fast; single/double/triple indirect scale up past 4 MB, 4 GB, and 4 TB.",
        ),
      },
      {
        title: t("Read-এ bitmap নেই, Write-এ ৫ I/O!", "Reads Skip Bitmaps; Allocating Writes Cost 5 I/Os"),
        detail: t(
          "পড়ার সময় শুধু path traversal ও inode/data পড়া লাগে। নতুন ব্লক লেখায় d-bitmap (R+W) + inode (R+W) + data (W) = ৫ I/O।",
          "Reads never touch bitmaps. Each allocating write costs 5 logical I/Os: read/write data bitmap, read/write inode, write data block.",
        ),
      },
      {
        title: t("Unified Page Cache + Write Buffering", "Unified Page Cache & Write Buffering"),
        detail: t(
          "DRAM ক্যাশ রিড কমায়; ৫–৩০ সেকেন্ড রাইট বাফারিং batching, scheduling ও temp-file write avoidance দেয় — তবে ক্র্যাশে হারানোর ঝুঁকি থাকে।",
          "Dynamic caching cuts reads drastically; 5–30 s write buffering batches and skips transient writes at the cost of durability.",
        ),
      },
    ],
    tradeoffs: [
      {
        label: t("ব্লক ম্যাপ করার উপায়", "Block Addressing"),
        c: t("Multi-level pointers (ext2/ext3) — ফ্লেক্সিবল, বড় ফাইলে মেটাডেটা বেশি", "Multi-level pointers (ext2/3) — flexible, larger metadata"),
        rust: t("Extents (ext4/XFS) — `(start, len)`, কম মেটাডেটা", "Extents (ext4/XFS) — compact `(start, len)` runs"),
        csharp: t("FAT linked table — হার্ড লিংক অসম্ভব, মেমোরিতে টেবিল লাগে", "FAT table — no hard links, poor random access without RAM table"),
      },
      {
        label: t("ফ্রি স্পেস ট্র্যাকিং", "Free Space Tracking"),
        c: t("Bitmap (VSFS/ext2) — সরল, O(1) বিট চেক, প্রি-অ্যালোকেশন সহজ", "Bitmap (VSFS/ext2) — simple, supports contiguous pre-allocation"),
        rust: t("B-tree extents (XFS) — বিশাল ডিস্কে কম্প্যাক্ট ও স্কেলেবল", "B-trees (XFS) — compact & scalable on multi-TB disks"),
        csharp: t("Linked free list — শুধু সুপারব্লকে হেড, ফ্র্যাগমেন্টেড হয়", "Free list — minimal superblock state, degrades over time"),
      },
      {
        label: t("ক্যাশ পার্টিশনিং", "Memory Cache Policy"),
        c: t("Static 10% (পুরোনো UNIX) — অনুমানযোগ্য, কিন্তু অব্যবহৃত RAM নষ্ট", "Static 10% — predictable, wastes idle DRAM"),
        rust: t("Unified Page Cache [S00] — VM ও FS শেয়ার করে", "Unified Page Cache [S00] — shared dynamically with VM"),
        csharp: t("Write buffering (5–30s) বনাম `fsync()` / Direct I/O", "Write buffering (5–30s) vs `fsync()` / Direct I/O"),
      },
    ],
    quiz: [
      {
        id: "os-t4-l2-q1",
        question: t(
          "VSFS-এ ব্লক সাইজ `4 KB`, প্রতিটি inode `256` বাইট, এবং inode table শুরু হয় `12 KB` ঠিকানায়। `inode #32` কোন ৫১২-বাইট ডিস্ক সেক্টরে আছে?",
          "In VSFS (`blockSize = 4 KB`, `sizeof(inode) = 256 B`, `inodeStartAddr = 12 KB`), which 512-byte disk sector holds the block containing **inode #32**?",
        ),
        options: [
          t("সেক্টর 40 (`32×256 = 8192`, `+ 12KB = 20KB`, `20×1024 / 512 = 40`)", "Sector 40 (`32×256 = 8192`, `+ 12 KB = 20 KB`, `20×1024 / 512 = 40`)"),
          t("সেক্টর 24", "Sector 24"),
          t("সেক্টর 64", "Sector 64"),
          t("সেক্টর 32", "Sector 32"),
        ],
        correctIndex: 0,
        explanation: t(
          "OSTEP §40.3 (পৃ. ৫): `blk = (32 × 256) / 4096 = 2`; `sector = ((2 × 4096) + 12288) / 512 = 20480 / 512 = 40`।",
          "OSTEP §40.3 (p. 5): exact worked example — byte offset `20 KB` divided by 512-byte sectors yields sector `40`.",
        ),
      },
      {
        id: "os-t4-l2-q2",
        question: t(
          "ব্লক সাইজ `4 KB` ও প্রতিটি ব্লক পয়েন্টার `4` বাইট হলে, একটি inode-এ `12` টি direct এবং `1` টি single indirect পয়েন্টার থাকলে সর্বোচ্চ ফাইল সাইজ কত হবে?",
          "With `4 KB` blocks and `4`-byte disk pointers, what is the maximum file size supported by `12` direct pointers plus `1` single indirect pointer?",
        ),
        options: [
          t("4 GB", "4 GB"),
          t("48 KB", "48 KB"),
          t("4144 KB (`(12 + 1024) × 4 KB`)", "4144 KB (`(12 + 1024) × 4 KB`)"),
          t("1024 KB (1 MB)", "1024 KB (1 MB)"),
        ],
        correctIndex: 2,
        explanation: t(
          "OSTEP §40.3 (পৃ. ৬): একটি ৪ KB indirect ব্লকে `4096 / 4 = 1024` টি পয়েন্টার ধরে। তাই `(12 + 1024) × 4 KB = 4144 KB`।",
          "OSTEP §40.3 (p. 6): one 4 KB indirect block stores 1,024 4-byte addresses, yielding `(12 + 1024) × 4 KB = 4144 KB`.",
        ),
      },
      {
        id: "os-t4-l2-q3",
        question: t(
          "ক্যাশ ছাড়া (শুধু Superblock মেমোরিতে আছে ধরে) একটি বিদ্যমান ফাইলে নতুন `4 KB` ব্লক **অ্যালোকেট করে `write()`** করতে মোট কয়টি লজিক্যাল ডিস্ক I/O লাগে?",
          "Once `/foo/bar` is already open, how many logical disk I/Os does each **allocating** 4 KB `write()` take in unbuffered VSFS?",
        ),
        options: [
          t("১০টি", "10"),
          t("৫টি (data bitmap পড়া+লেখা, inode পড়া+লেখা, এবং data block লেখা)", "5 (read/write data bitmap, read/write inode, write data block)"),
          t("২টি (inode ও ডেটা লেখা)", "2 (writing inode and data)"),
          t("১টি (শুধু ডেটা ব্লক লেখা)", "1 (just writing the data block)"),
        ],
        correctIndex: 1,
        explanation: t(
          "OSTEP §40.6 (পৃ. ১৩–১৪, Fig 40.4): ফ্রি ব্লক খুঁজতে ও মার্ক করতে d-bitmap R+W (২), ব্লক পয়েন্টার বসাতে inode R+W (২), এবং ডেটা ব্লক W (১) = ৫টি I/O!",
          "OSTEP §40.6 (pp. 13–14, Fig 40.4): two for the data bitmap, two for the inode, and one for the newly written data block.",
        ),
      },
      {
        id: "os-t4-l2-q4",
        question: t(
          "`/foo/bar` ফাইলটি `open()` করার সময় OS সবার আগে রুট ডিরেক্টরি `/` এর inode কোথায় পায় — যেখানে `/` এর কোনো প্যারেন্ট ডিরেক্টরি নেই?",
          "During `open(\"/foo/bar\", O_RDONLY)`, the root `/` has no parent directory. How does the file system find `/`’s inode number?",
        ),
        options: [
          t("এটি BIOS-এ হার্ডকোড করা থাকে", "It is stored inside the CPU BIOS"),
          t("`lseek` কল করে বের করে", "It computes it via `lseek`"),
          t("পুরো ডিস্কের প্রতিটি ব্লক স্ক্যান করে", "By scanning every block on disk linearly"),
          t("রুট inode নম্বরটি আগে থেকেই স্থির ('well-known') — বেশিরভাগ UNIX ফাইল সিস্টেমে এটি **inode #2**", "The root inode number is well-known when mounted — **inode #2** in most UNIX file systems"),
        ],
        correctIndex: 3,
        explanation: t(
          "OSTEP §40.6 (পৃ. ১১): রুট ডিরেক্টরির প্যারেন্ট নেই, তাই মাউন্ট করা মাত্র ফাইল সিস্টেম জানে root inode হলো `2` (প্রথম inode ব্লকে)।",
          "OSTEP §40.6 (p. 11): root traversal starts from the well-known inode number `2` in the first inode block.",
        ),
      },
    ],
    furtherReading: [
      {
        title: "Operating Systems: Three Easy Pieces (OSTEP)",
        author: "Remzi H. Arpaci-Dusseau & Andrea C. Arpaci-Dusseau",
        section: t(
          "Ch 40: File System Implementation — §40.1–40.8 (PDF `40_file-implementation.pdf` পৃ. ১–১৮; VSFS layout পৃ. ২–৪, inode formula পৃ. ৫, Ext2 Fig 40.1 পৃ. ৬, multi-level index ও extents পৃ. ৬–৭, Fig 40.2 [A+07] পৃ. ৮, dir format ও FAT aside পৃ. ৮–৯, read/write trace Fig 40.3–40.4 পৃ. ১১–১৪, caching/buffering পৃ. ১৪–১৬)",
          "Ch 40: File System Implementation — §40.1–40.8 (PDF `40_file-implementation.pdf` pp. 1–18; VSFS layout pp. 2–4, inode math p. 5, ext2 Fig 40.1 p. 6, multi-level index & extents pp. 6–7, Fig 40.2 [A+07] p. 8, directory layout & FAT pp. 8–9, access traces Fig 40.3–40.4 pp. 11–14, caching/buffering pp. 14–16)",
        ),
        isFree: true,
        url: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
      },
      {
        title: "A Five-Year Study of File-System Metadata",
        author: "Nitin Agrawal, William J. Bolosky, John R. Douceur, Jacob R. Lorch",
        section: t("FAST '07 — OSTEP `40_file-implementation.pdf` পৃ. ৮ ও ১৭-তে [A+07] হিসেবে উদ্ধৃত", "FAST '07 — cited as [A+07] in OSTEP `40_file-implementation.pdf` pp. 8, 17"),
      },
      {
        title: "নোট: লোকাল OSTEP ফোল্ডারে অনুপস্থিত অধ্যায়সমূহ",
        author: "Repository Coverage Notice",
        section: t(
          "সততার সাথে জানানো হচ্ছে: Ch 42 (Crash Consistency: FSCK ও Journaling) এবং Ch 44 (Flash-based SSDs) PDF গুলো লোকাল ফোল্ডারে নেই, তাই এখানে শুধু পঠিত Ch 39, Ch 40 ও Ch 48-এর পৃষ্ঠাই উদ্ধৃত করা হয়েছে।",
          "Transparency note: OSTEP Ch 42 (FSCK & Journaling) and Ch 44 (Flash-based SSDs) PDFs are NOT in the local folder, so no unverified pages from those chapters are cited.",
        ),
        isFree: true,
        url: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে: VSFS-এর ৫টি মূল উপাদান", "Before You Start: 5 Pillars of VSFS"),
        intro: t("প্রতিটি ফাইল সিস্টেমের ভেতরে এই ৫টি ধারণাই ভিন্ন ভিন্ন রূপে ফিরে আসে।", "Every UNIX-family file system reuses these five building blocks."),
        terms: [
          { term: "Superblock", meaning: t("ফাইল সিস্টেমের হেডকোয়ার্টার — ম্যাজিক নম্বর, মোট inode/ব্লক সংখ্যা এবং inode table-এর ঠিকানা।", "Block 0 metadata describing FS type (magic), counts, and table offsets.") },
          { term: "Bitmap (i / d)", meaning: t("০=খালি, ১=ব্যবহৃত বিট অ্যারে, যা দিয়ে inode ও data block বরাদ্দ ট্র্যাক করা হয়।", "Bit array (`0`=free, `1`=used) tracking free inodes and data blocks.") },
          { term: "Direct / Indirect Pointer", meaning: t("inode থেকে ডেটা ব্লকে যাওয়ার সরাসরি বা বহুস্তরীয় ঠিকানা।", "Direct block addresses plus pointers to blocks full of more pointers.") },
          { term: "Extent", meaning: t("(শুরু ব্লক, দৈর্ঘ্য) জোড়া — `ext4`/`XFS`-এ টানা বড় ফাইলের মেটাডেটা বাঁচায়।", "Compact `(start, length)` run used by `ext4`/`XFS` for contiguous space.") },
          { term: "Unified Page Cache", meaning: t("ভার্চুয়াল মেমোরি ও ফাইল ক্যাশের একীভূত DRAM পুল।", "Shared dynamic memory pool serving both VM pages and cached FS blocks.") },
        ],
      },
      naiveExample: {
        heading: t("নাইভ ডিজাইন: inode-এর ভেতরে শুধু ১টা ডাইরেক্ট লিঙ্কড-লিস্ট পয়েন্টার!", "Naive Design: Linked-List Block Allocation Without an Inode Index"),
        intro: t("একটা ফাইলের ব্লকগুলোকে লিঙ্কড লিস্টে সাজালে কী হতো — প্রতিটি ব্লকের শেষে পরের ব্লকের পয়েন্টার?", "Why didn't UNIX just put a `next` pointer at the end of each data block?"),
        lang: "c",
        code: `/* Naive linked-list file block: read byte offset 4,000,000 (~block 976) */
uint32_t cur = file.first_block;
for (int i = 0; i < 976; i++) {
    read_block(cur, buf);      // 976 slow random disk I/Os!
    cur = buf.next_block_ptr;  // cannot jump directly!
}
/* Also loses 4 bytes per 4KB block -> user payload isn't a power of 2! */`,
        output: `Random lseek() to block #976 -> 977 disk reads (~9.7 seconds on HDD)!`,
        whyItFailed: [
          t("র‍্যান্ডম অ্যাক্সেসে (`lseek`) শেষ ব্লকে যেতে আগের সবগুলো ব্লক ডিস্ক থেকে পড়তে হয় (`O(N)` I/O)।", "Random access requires chasing every preceding block on disk (`O(N)` seeks)."),
          t("প্রতিটা ব্লকের ৪ বাইট পয়েন্টার খেয়ে ফেলায় পেলোড আর পরিষ্কার ৪ KB থাকে না।", "Embedding pointers steals bytes from clean power-of-two block sizes."),
          t("FAT টেবিল ওই লিঙ্কগুলো RAM-এ রেখে গতি বাড়ায়, কিন্তু inode না থাকায় hard link অসম্ভব!", "FAT hoists links into an in-memory table, yet lacks inodes so hard links cannot exist."),
        ],
      },
      walkthroughTitle: t("ধাপে ধাপে: `open` ও `create`-এর আসল I/O টাইমলাইন", "Step by Step: Actual On-Disk I/O Timelines"),
      microSteps: [
        {
          stepTitle: t("ধাপ ১: inode #32 এর ডিস্ক ঠিকানা বের করা", "Step 1: Exact Disk Address Math for Inode #32"),
          explain: t("অ্যারে ইনডেক্সিং! কোনো সার্চ নেই — `O(1)` গাণিতিক সূত্রে সরাসরি সেক্টর বের হয়।", "Direct `O(1)` array indexing lands directly on the target sector."),
          lang: "c",
          code: `uint32_t blk    = (inumber * sizeof(inode_t)) / blockSize;
uint32_t sector = ((blk * blockSize) + inodeStartAddr) / sectorSize;
// For inumber=32, inode=256B, block=4096B, start=12KB, sector=512B:
// blk = 8192 / 4096 = 2  ->  byte = 20480  ->  sector = 40`,
          output: `sector = 40 (iblock 2, holding inodes 32..47)`,
          breakdown: [
            t("একটি ৪ KB inode ব্লকে ১৬টি inode থাকে (`32..47`), তাই পুরো ব্লকটাই পড়তে হয়।", "One 4 KB block holds 16 inodes (`32..47`), so updating one inode triggers a read-modify-write."),
            t("এই কারণেই নতুন inode তৈরি করতেও একটি **read** I/O লাগে (OSTEP p. 14 fn. 2)!", "That explains the surprising **read** when initializing a brand-new inode!"),
          ],
        },
        {
          stepTitle: t("ধাপ ২: অন-ডিস্ক ডিরেক্টরি এন্ট্রি (`reclen` কেন দরকার?)", "Step 2: On-Disk Directory Entries & `reclen`"),
          explain: t("OSTEP §40.4 (পৃ. ৮): `inum | reclen | strlen | name` ফরম্যাট — মুছে ফেলা ফাঁকা জায়গা পুনর্ব্যবহারের জন্য!", "Variable-length names pack neatly using `reclen` so unlinked holes can be reused."),
          lang: "c",
          code: `/* Example directory 'dir' (inode #5) from OSTEP §40.4 (p. 8):
   inum | reclen | strlen | name
   5    | 12     | 2      | .
   2    | 12     | 3      | ..
   12   | 12     | 4      | foo
   13   | 12     | 4      | bar
   24   | 36     | 28     | foobar_is_a_pretty_longname
*/`,
          output: `unlink("bar") sets inum=0 (reclen=12 free slot reused by next <=12B name!)`,
          breakdown: [
            t("ডিরেক্টরি নিজেও একটি ফাইল (`type = directory`), যার ডেটা ব্লক সাধারণ Data Region-এই থাকে।", "A directory is just a file marked `type = directory` living in the regular data region."),
            t("লক্ষ লক্ষ ফাইলে লিনিয়ার স্ক্যান ধীর — তাই `XFS` ডিরেক্টরিকে **B-tree** আকারে রাখে।", "Linear lists crawl at millions of files, so XFS stores directories in B-trees."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: `open(\"/foo/bar\", O_RDONLY)` + `read()` ট্রেস (Fig 40.3)", "Step 3: Read Access Path Trace (Fig 40.3)"),
          explain: t("পাথ যত গভীর, `open()`-এ I/O তত বেশি: প্রতিটা ডিরেক্টরিতে `inode + data` = ২ read।", "I/O scales linearly with path depth: two reads per directory component (uncached)."),
          lang: "c",
          code: `open("/foo/bar"):
  1. read inode[0] (root #2)    2. read data[/]      -> foo = 44
  3. read inode[foo]            4. read data[foo]    -> bar = 12
  5. read inode[bar]            // permissions check, allocate fd
read() x 3 blocks (12 KB file):
  each read: read inode[bar] + read data[i] + write inode[bar] (atime!)
close():
  0 disk I/Os! (only frees fd in process table)`,
          output: `Total bitmap I/Os during entire read lifecycle: 0!`,
          breakdown: [
            t("বাস্তবে Linux `relatime`/`noatime` ব্যবহার করে প্রতিটা read-এ ডিস্কে `atime` লেখা এড়িয়ে যায়!", "Real Linux mount options like `relatime`/`noatime` avoid dirtying inodes on every read."),
            t("`open` শেষে ক্যাশ গরম থাকলে পরের বার একই ডিরেক্টরির ফাইল খোলা ~০ ডিস্ক I/O!", "With a warm page cache, repeat path traversals hit DRAM with zero disk reads."),
          ],
        },
        {
          stepTitle: t("ধাপ ৪: নতুন ফাইল তৈরি + Write Buffering (Fig 40.4)", "Step 4: Creating `/foo/bar` & Write Buffering Wins"),
          explain: t("ক্যাশ না থাকলে নতুন ফাইল তৈরি করে ৩ ব্লক লিখতেই লাগে `10 + 3×5 = 25` টি I/O!", "Uncached creation + 3 allocating 4 KB writes totals `10 + 3×5 = 25` I/Os!"),
          lang: "c",
          code: `create("/foo/bar") [10 I/Os in Fig 40.4]:
  walk: R root-ino, R root-data, R foo-ino, R foo-data       (4 I/Os)
  alloc inode: R i-bmap, W i-bmap, R new-ino-blk, W new-ino  (4 I/Os)
  link name:   W foo-data, R/W foo-ino (size/mtime)          (2 I/Os)
write(4 KB) x 3 [5 I/Os each]:
  each: R d-bmap, W d-bmap, R bar-ino, W bar-ino, W data     (5 I/Os)`,
          output: `With 5-30s write buffering: 3 bitmap writes coalesce into 1 single I/O!`,
          breakdown: [
            t("একই ৫ সেকেন্ডে ১০০টা ব্লক লিখলে `d-bitmap` ১০০ বার নয়, মাত্র ১ বার ডিস্কে লেখা হয়!", "Coalescing dirty bitmap blocks turns 100 metadata writes into one."),
            t("ডাটাবেসের মতো অ্যাপ এই ৫–৩০ সেকেন্ডের ঝুঁকি নিতে চায় না বলে `fsync()` বা `O_DIRECT` ব্যবহার করে।", "Databases bypass delayed write risk via `fsync()`, Direct I/O, or raw partitions."),
          ],
        },
      ],
      symbolWarning: {
        title: t("VSFS পড়তে গিয়ে যে ৪টা ভুল ধারণা সবচেয়ে বেশি হয়", "4 Common Misconceptions About VSFS"),
        items: [
          { symbol: "i-bitmap on read", context: t("`read()` কল করার সময়", "During `read()`"), meaning: t("পড়ার সময় বিটম্যাপ **কখনো** চেক করা হয় না — শুধু অ্যালোকেশন বা ফ্রি করার সময় লাগে।", "Bitmaps are **never** read during `read()` — only on allocation/deallocation.") },
          { symbol: "df -h vs df -i", context: t("`ENOSPC` এরর", "`No space left`"), meaning: t("ডেটা ব্লক ফাঁকা থাকলেও `inode table`-এর ৮০টি স্লট ভরে গেলে আর নতুন ফাইল বানানো যাবে না!", "Free space can exist while **0 inodes remain** (`df -i` = 100%) — blocking new files!") },
          { symbol: "inode #2", context: t("UNIX রুট `/`", "Root directory"), meaning: t("রুট ডিরেক্টরির ওয়েল-নোন inode নম্বর (0/1 সংরক্ষিত)।", "Standard well-known inode number for `/` in UNIX-style file systems.") },
          { symbol: "indirect block", context: t("কোথায় থাকে?", "Where stored?"), meaning: t("ইনডাইরেক্ট ব্লক inode table-এ থাকে না — এটি সাধারণ **Data Region** থেকেই একটি ৪ KB ব্লক ধার নেয়!", "Allocated from the **data region**, not the inode table.") },
        ],
      },
      expressionInspector: [
        { expr: "256 B inode in 4 KB blk", type: "count", value: "16 inodes/block", explanation: t("৫টি ব্লকের ইনোড টেবিলে মোট `5 × 16 = 80` ফাইল।", "5 inode blocks × 16 = 80 maximum files/dirs.") },
        { expr: "12 direct × 4 KB", type: "max size", value: "48 KB", explanation: t("বেশিরভাগ ছোট ফাইল (~২ KB) কোনো indirect ব্লক ছাড়াই ১ ধাপে পাওয়া যায়।", "Fast path for small files with zero indirect hops.") },
        { expr: "double indirect (4B ptr)", type: "blocks", value: "1,048,576 blocks", explanation: t("`1024 × 1024 × 4 KB = 4 GB` (direct + single মিলিয়ে ৪ GB+)।", "Adds 1M 4 KB blocks (~4 GB) beyond single indirect.") },
        { expr: "write buffer window", type: "seconds", value: "5–30 s", explanation: t("পারফরম্যান্স বনাম ক্র্যাশে ডেটা হারানোর ট্রেড-অফ উইন্ডো।", "Typical OS delay before dirty blocks hit persistent storage.") },
      ],
      traps: [
        {
          title: t("লক্ষ লক্ষ ছোট ফাইল বানিয়ে inode শেষ করে ফেলা (`ENOSPC`)", "Running Out of Inodes With Plenty of Free GBs (`ENOSPC`)"),
          severity: "crash",
          lang: "c",
          incorrectCode: `/* Cache stores 10 million 100-byte JSON snippets as separate files */
for (int i = 0; i < 10000000; i++) {
    save_tiny_file(i, "{\"ok\":1}");
}`,
          errorOutput: `open() failed: ENOSPC (No space left on device)  — yet df -h shows 60% free!`,
          correctCode: `/* Pack many tiny records into SQLite / append-only log / sharded archive
   instead of burning 1 inode + 1 full 4KB data block per 100-byte record! */`,
          explanation: t(
            "প্রতিটি ছোট ফাইল অন্তত ১টি inode এবং ১টি পুরো ৪ KB ব্লক খরচ করে (internal fragmentation!) — তাই `df -i` ১০০% হয়ে যায়।",
            "Every tiny file burns 1 inode (fixed table size in VSFS/ext2) and a full 4 KB block (internal fragmentation).",
          ),
        },
        {
          title: t("পড়ার সময় `read()`-এ `atime` রাইট-অ্যাম্প্লিফিকেশন", "Hidden Disk Writes on Read-Only Workloads (`atime`)"),
          severity: "perf",
          lang: "c",
          incorrectCode: `/* Static asset server mounted with strictatime */
/* Every HTTP GET triggers a read -> updates inode.atime -> dirties disk! */`,
          errorOutput: `100% read workload still causes heavy metadata write IOPS & SSD wear`,
          correctCode: `/* Mount read-heavy partitions with noatime or relatime:
   mount -o noatime,rw /dev/sda1 /srv/assets */`,
          explanation: t(
            "OSTEP Fig 40.3-এ দেখো প্রতিটা `read()` শেষে একটি `write` আছে `atime` আপডেট করতে! মডার্ন Linux-এ `relatime`/`noatime` এই খরচ বাঁচায়।",
            "OSTEP Fig 40.3 explicitly shows an inode write after each read to update last-access time; `relatime`/`noatime` eliminates that write amplification.",
          ),
        },
        {
          title: t("ডিরেক্টরি থেকে এন্ট্রি ডিলিটের পর `INUM = 0` চেক না করা", "Ignoring Tombstoned `inum == 0` Directory Slots"),
          severity: "crash",
          lang: "c",
          incorrectCode: `/* Scanning raw VSFS directory block */
for (int i = 0; i < nslots; i++) {
    if (strcmp(ents[i].name, target) == 0) return ents[i].inum; // BUG!
}`,
          errorOutput: `Returns deleted ghost entry with inum=0 (unallocated/invalid inode)!`,
          correctCode: `for (int i = 0; i < nslots; i++) {
    if (ents[i].inum != 0 && strcmp(ents[i].name, target) == 0)
        return ents[i].inum;
}`,
          explanation: t(
            "OSTEP §40.4 (পৃ. ৮): `unlink()` হলে ফাঁকা স্লটে `inum = 0` বসানো হয় যাতে পরে নতুন এন্ট্রি জায়গাটা reuse করতে পারে।",
            "OSTEP §40.4 (p. 8): deleted directory records are marked with reserved `inum = 0` so future names can reuse the record space.",
          ),
        },
        {
          title: t("প্রতিটা `write()` এর সাথে `O_SYNC` বা `fsync()` দেওয়া", "Calling `fsync()` After Every Single 64-Byte Log Write"),
          severity: "perf",
          lang: "c",
          incorrectCode: `for (int i = 0; i < 10000; i++) {
    write(fd, line, 64);
    fsync(fd); // defeats write buffering -> 10,000 disk flushes!
}`,
          errorOutput: `Loop takes ~30-100 seconds instead of 5 milliseconds!`,
          correctCode: `/* Batch writes (group commit) or sync once per logical transaction */
for (int i = 0; i < 10000; i++) {
    write_all(fd, line, 64);
}
fsync(fd); // 1 durable commit!`,
          explanation: t(
            "OSTEP §40.7 Tip (পৃ. ১৬): এটাই durability vs performance trade-off — ব্যাচ করে শেষে `fsync()` করলে নিরাপত্তা ও গতি দুটোই মেলে।",
            "Group commit balances durability and performance by batching many small writes before flushing once.",
          ),
        },
      ],
      advancedDive: {
        heading: t("গভীরে: `ext4`/`XFS` কীভাবে VSFS-এর সীমাবদ্ধতা ভাঙল?", "Going Deeper: How Real `ext4` & `XFS` Evolve Beyond VSFS"),
        intro: t("VSFS-এর প্রতিটি ধারণাই আধুনিক Linux ফাইল সিস্টেমে সরাসরি বেঁচে আছে, শুধু বড় স্কেলের জন্য আপগ্রেড হয়েছে:", "Every VSFS concept maps directly to modern production file systems:"),
        blocks: [
          {
            title: t("Multi-Level Pointer → Extents (OSTEP §40.3 Tip, পৃ. ৭)", "Pointers → Extents (OSTEP §40.3 Tip, p. 7)"),
            body: t(
              "১ GB-এর একটি টানা ফাইল ম্যাপ করতে ৪ KB ব্লকে ২৬২,১৪৪টি পয়েন্টার (~১ MB মেটাডেটা!) লাগে। **Extent** (শুরু ব্লক + দৈর্ঘ্য) ব্যবহার করলে মাত্র ১–২টি এন্ট্রিতেই পুরো ফাইল বর্ণনা হয়ে যায়! `ext4` ও `XFS` উভয়ই extent ব্যবহার করে।",
              "Mapping a contiguous 1 GB file takes 262,144 individual 4-byte pointers (~1 MB of indirect blocks), whereas an extent needs just one `(start, length)` entry.",
            ),
          },
          {
            title: t("Linear Directory → B-Tree ও Pre-allocation", "Linear Directories → B-Trees & Pre-Allocation"),
            body: t(
              "VSFS-এর লিনিয়ার ডিরেক্টরি ২০টি এন্ট্রির জন্য দারুণ (Fig 40.2: বেশিরভাগ ডিরেক্টরিতে ≤ ২০ ফাইল), কিন্তু ১০ লক্ষ ফাইলে নাম ইউনিক কিনা যাচাই করতেই ধীর। তাই `XFS` B-tree ডিরেক্টরি ও B-tree ফ্রি-স্পেস ম্যানেজার রাখে। আর `ext2`/`ext3` নতুন ফাইলের জন্য একসাথে ৮টি টানা ফ্রি ব্লক **pre-allocate** করে যাতে সিকোয়েনশিয়াল রিড দ্রুত হয়।",
              "Linear lists handle typical small directories (≤20 entries per Fig 40.2), while XFS scales to millions via B-trees for both directories and free space. `ext2`/`ext3` pre-allocate contiguous runs (e.g., 8 blocks) for sequential locality.",
            ),
          },
        ],
        checklist: [
          t("আমি খাতা-কলমে VSFS-এর `S | i | d | I | D` ব্লকগুলো আঁকতে পারি।", "I can sketch VSFS's 5 regions (`S | i | d | I | D`) from memory."),
          t("আমি যেকোনো `inumber` থেকে byte offset ও 512B sector বের করতে পারি।", "I can compute the exact block and sector address of any `inumber`."),
          t("আমি জানি কেন `open`/`read` বিটম্যাপ ছোঁয় না কিন্তু allocating `write` ৫টা I/O করে।", "I can trace both Fig 40.3 (read) and Fig 40.4 (create + write) I/O counts."),
          t("আমি `df -h` এবং `df -i` দুটোই চেক করতে জানি যখন `ENOSPC` আসে।", "I know to check both `df -h` and `df -i` when debugging `ENOSPC`."),
        ],
      },
      practicePrompt: {
        title: t("অনুশীলনী: Single/Double/Triple Indirect সর্বোচ্চ ফাইল সাইজ ক্যালকুলেটর", "Exercise: Triple-Indirect Max File Size Formula (OSTEP §40.3)"),
        prompt: t(
          "OSTEP পৃ. ৭-এর প্রশ্নটি কোডে সমাধান করো: `blockSize = 4096`, `ptrSize = 4`, `direct = 12` হলে Single, Double এবং Triple Indirect ব্লক মিলিয়ে মোট সর্বোচ্চ কত বাইট ও কত TB ফাইল সমর্থিত হবে?",
          "Answer OSTEP p. 7 in C17: compute max file size for `12` direct + single + double + triple indirect pointers (`4 KB` blocks, `4 B` addresses).",
        ),
        hint: t("`uint64_t` ব্যবহার করো — ৩২-বিট `int` ওভারফ্লো হয়ে যাবে কারণ উত্তর ৪ TB-এর বেশি!", "Use `uint64_t` to avoid 32-bit overflow — triple indirect crosses 4 TB!"),
        lang: "c",
        sampleSolution: `#include <stdint.h>
#include <stdio.h>

int main(void) {
    uint64_t bs = 4096, ptr = 4;
    uint64_t pp = bs / ptr; // 1024 pointers per block
    uint64_t direct = 12;
    uint64_t single = pp;
    uint64_t dbl    = pp * pp;
    uint64_t triple = pp * pp * pp;
    uint64_t total_blocks = direct + single + dbl + triple;
    uint64_t total_bytes  = total_blocks * bs;
    printf("direct=%llu, single=%llu, double=%llu, triple=%llu\\n",
           (unsigned long long)direct, (unsigned long long)single,
           (unsigned long long)dbl, (unsigned long long)triple);
    printf("max bytes = %llu (~%.3f TiB)\\n",
           (unsigned long long)total_bytes,
           (double)total_bytes / (1024.0 * 1024.0 * 1024.0 * 1024.0));
    return 0;
}`,
      },
      extraTradeoffs: [
        {
          label: t("ছোট ফাইল বনাম বড় ফাইল", "Small Files vs Large Files"),
          c: t("Agrawal [A+07]: বেশিরভাগ ফাইল ~2 KB (count)", "Most files are ~2 KB by count"),
          rust: t("কিন্তু বেশিরভাগ বাইট দখল করে বড় ফাইল (bytes)", "Most bytes reside in large files"),
          csharp: t("তাই ১২ direct দ্রুত + indirect/extent স্কেল করে", "So direct pointers stay fast while indirect/extents scale"),
        },
      ],
      extraQuiz: [
        {
          id: "os-t4-l2-q5",
          question: t(
            "কেন VSFS-এ `blockSize = 4 KB` ও `ptrSize = 4 B` ধরে `12` direct + `1` single + `1` double indirect হলে ৪ GB+ ফাইল সমর্থন করা যায়?",
            "Why does `12` direct + `1` single + `1` double indirect (`4 KB` blocks, `4 B` pointers) support files slightly over **4 GB**?",
          ),
          options: [
            t("কারণ বিটম্যাপ ফাইল কম্প্রেস করে", "Bitmaps compress the file"),
            t("কারণ প্রতিটি inode-এ ৪ GB ডেটা সরাসরি রাখা হয়", "Each inode embeds 4 GB directly"),
            t("কারণ ডাবল ইনডাইরেক্ট ব্লক ১টি `1024`-পয়েন্টার ব্লকে যায়, যার প্রতিটা আরও `1024` ডেটা ব্লকে যায় → `1024 × 1024 × 4 KB = 4 GB`", "The double-indirect block points to 1,024 indirect blocks, each pointing to 1,024 data blocks → `1024² × 4 KB = 4 GB`"),
            t("কারণ সুপারব্লক ফাইলকে ১০০০ দিয়ে গুণ করে", "The superblock multiplies sizes by 1,000"),
          ],
          correctIndex: 2,
          explanation: t(
            "OSTEP §40.3 (পৃ. ৭): `(12 + 1024 + 1024²) × 4 KB` ≈ ৪.০৪ GB।",
            "OSTEP §40.3 (p. 7): `(12 + 1024 + 1024²) × 4 KB` just clears 4 GB.",
          ),
        },
        {
          id: "os-t4-l2-q6",
          question: t(
            "একটি ফাইল তৈরি করে সঙ্গে সঙ্গে ডিলিট করা হলে (`temp` ফাইল), Write Buffering (৫–৩০ সেকেন্ড) কীভাবে পারফরম্যান্স বাড়ায়?",
            "When an app creates a short-lived temp file and deletes it 50 ms later, how does 5–30 s write buffering help?",
          ),
          options: [
            t("ফাইলটিকে ডিস্কে দুবার লিখে যাচাই করে", "It writes the file twice for verification"),
            t("বিলম্বিত রাইটের কারণে ফাইল তৈরির ডিস্ক I/O সম্পূর্ণ এড়ানো সম্ভব হয় (avoidance)!", "Delaying writes lets the OS cancel them entirely — avoiding disk I/O altogether!"),
            t("RAM খালি করে দেয়", "It clears DRAM immediately"),
            t("বিটম্যাপ মুছে ফেলে", "It deletes the bitmap"),
          ],
          correctIndex: 1,
          explanation: t(
            "OSTEP §40.7 (পৃ. ১৫): Write buffering-এর তিনটি লাভ — batching, scheduling, এবং avoidance! \"In this case, laziness is a virtue.\"",
            "OSTEP §40.7 (p. 15): batching, scheduling, and completely avoiding transient writes — laziness as a virtue!",
          ),
        },
        {
          id: "os-t4-l2-q7",
          question: t(
            "নতুন একটি inode তৈরি (`create`) করার সময় OSTEP Fig 40.4-এ (পৃ. ১৩–১৪) inode ব্লকটির ওপর আগে একটি **read** দেখা যায় কেন, যদিও inodeটি এখনও খালি ছিল?",
            "In OSTEP Fig 40.4 (pp. 13–14), why is there a disk **read** of the inode block when creating a brand-new, uninitialized inode?",
          ),
          options: [
            t("কারণ একটি ৪ KB ব্লকে ১৬টি inode থাকে — অন্য ১৫টি inode না মুছে শুধু নতুনটিকে আপডেট করতে read-modify-write লাগে", "Because one 4 KB block holds 16 inodes; modifying one requires a read-modify-write so the other 15 inodes aren't clobbered"),
            t("নতুন ফাইলের পুরোনো পাসওয়ার্ড পড়ার জন্য", "To read old file passwords"),
            t("VSFS বাগ ছিল বলে", "It was a typo in OSTEP"),
            t("সুপারব্লক চেক করার জন্য", "To re-read the superblock"),
          ],
          correctIndex: 0,
          explanation: t(
            "OSTEP §40.6 পাদটীকা ২ (পৃ. ১৪): ডিস্ক ব্লকের চেয়ে inode ছোট বলেই পুরো ৪ KB ব্লকটি আগে পড়ে শুধু নির্দিষ্ট ২৫৬ বাইট বদলে আবার লিখতে হয়।",
            "OSTEP §40.6 footnote 2 (p. 14): smaller-than-block metadata forces a read-modify-write of the enclosing 4 KB block.",
          ),
        },
      ],
      nextBridge: {
        text: t(
          "একটি মেশিনের ডিস্ক, ফাইল আর inode তো বুঝে ফেললাম! এবার ধরো তোমার ফাইল বা সার্ভিসটা আর একই মেশিনে নেই — পৃথিবীর অন্য প্রান্তের আরেকটা সার্ভারে আছে, যেখানে মাঝপথে প্যাকেট হারিয়ে যায়! চলো OS-এর শেষ মাইলফলকে: **Distributed Systems ও RPC**!",
          "Now step off a single machine: what happens when the service or storage sits across an unreliable network where packets vanish and machines crash? Final OS Tier 4 stop: **Distributed Systems & RPC**.",
        ),
        nextSlug: "ostep-distributed-systems-rpc",
        nextTitle: t("ডিস্ট্রিবিউটেড সিস্টেম ও RPC", "Distributed Systems & RPC"),
      },
    },
  },

  // =========================================================================
  // LESSON 403: ostep-distributed-systems-rpc
  // =========================================================================
  {
    slug: "ostep-distributed-systems-rpc",
    stageId: 2,
    order: 403,
    osCurriculumTier: 4,
    codeMode: "tri-lang",
    title: t(
      "ডিস্ট্রিবিউটেড সিস্টেম ও RPC: Unreliable UDP, Timeout/Retry, Sequence Counter ও Stubs",
      "Distributed Systems & RPC: Unreliable UDP, Timeout/Retry, Sequence Counters & Stubs",
    ),
    shortTitle: t("ডিস্ট্রিবিউটেড ও RPC", "Distributed & RPC"),
    summary: t(
      "অনির্ভরযোগ্য অংশ থেকে নির্ভরযোগ্য সিস্টেম বানানোর মূল চ্যালেঞ্জ; নেটওয়ার্কে প্যাকেট কেন হারায়; UDP বনাম TCP (ACK, timeout/retry, duplicate delivery, sequence counter ও exponential backoff); কেন DSM ব্যর্থ হলো; RPC (stub generator, marshaling, thread pool, UDP vs TCP, XDR endianness, async RPC); এবং End-to-End Argument [SRC84]।",
      "The core crux of distributed systems: building reliable services from unreliable parts. Why networks fundamentally drop packets; UDP vs reliable messaging (ACK, timeout/retry, dropped-reply duplicates, sequence counters, exponential backoff); why DSM failed; RPC architecture (stubs, marshaling, thread pools, UDP vs TCP, XDR endianness, async RPC); and the End-to-End Argument [SRC84].",
    ),
    readMinutes: 27,
    difficulty: "Intermediate",
    prerequisites: ["ostep-fs-implementation-vsfs-inodes"],
    whyItMatters: t(
      "পেমেন্ট API-তে কাস্টমারের কার্ড দুবার চার্জ হয়ে গেল — কারণ ক্লায়েন্টের ACK হারিয়ে গিয়েছিল আর রিট্রাই করাতে সার্ভার দুবার কাজটা করে ফেলেছে! Microservice, gRPC, Redis, Kafka বা যেকোনো ক্লাউড সিস্টেম বোঝার জন্য এই একটাই অধ্যায় (OSTEP Ch 48) তোমার সবচেয়ে বড় হাতিয়ার।",
      "Ever seen a payment charged twice because a response timed out and the client retried blindly? Every microservice, gRPC call, queue, and cloud database fights the exact physics laid out in OSTEP Ch 48.",
    ),
    mentalModel: {
      heading: t(
        "ডেস্কটপে ব্যর্থতা বিরল; হাজার মেশিনের ডেটা সেন্টারে ব্যর্থতা প্রতি সেকেন্ডে ঘটছে!",
        "On a Laptop Failure Is Rare; in a Data Center Failure Is Normal",
      ),
      paragraphs: [
        t(
          "OSTEP Ch 48-এর প্রথম শিক্ষাই খুব বাস্তববাদী: **নেটওয়ার্ক যোগাযোগ জন্মগতভাবেই অনির্ভরযোগ্য (inherently unreliable)**! কেবল কাটা বা বিট উল্টে যাওয়া (bit flip) তো আছেই — তার চেয়েও মৌলিক কারণ হলো **রাউটার বা রিসিভারের বাফার ভরে যাওয়া**! সব তার-যন্ত্রপাতি ১০০% ঠিক থাকলেও, একসাথে অনেক প্যাকেট ঢুকলে রাউটার কিছু প্যাকেট **ড্রপ (drop)** করা ছাড়া আর কিছুই করতে পারে না। **UDP** এই বাস্তবতাটা খোলাখুলি মেনে নেয়: এটি ফিক্সড-সাইজ datagram পাঠায়, checksum দিয়ে কিছু করাপশন ধরে, কিন্তু প্যাকেট হারালে সেন্ডারকে কিছুই জানায় না!",
          "Network communication is **fundamentally unreliable**. Beyond flipped bits and severed links, even healthy routers and hosts run out of buffer memory under bursts and must drop packets. **UDP/IP** exposes that raw reality honestly: datagrams include a checksum to detect corruption, yet provide zero delivery guarantee or loss notification.",
        ),
        t(
          "**নির্ভরযোগ্যতা বানানোর ৩ টুকরো — ACK + Timeout/Retry + Sequence Counter:** সেন্ডার একটা মেসেজ পাঠিয়ে তার কপি রেখে দেয় ও টাইমার চালু করে। রিসিভার পেলে **ACK** পাঠায়। **ACK না এলে** (timeout) সেন্ডার আবার পাঠায় (**retry**)। কিন্তু চমৎকার বিপদটা ঘটে **Fig 48.5**-এ: মূল মেসেজটা পৌঁছেছিল, **শুধু ACK-টাই রাস্তায় হারিয়ে গেছে!** সেন্ডার ভাবল মেসেজ হারায় গেছে, তাই আবার পাঠাল — আর সার্ভার একই কাজ **দুবার** করে ফেলল! সমাধান হলো **sequence counter (`N`)**: সেন্ডার ও রিসিভার দুজনই `N` রাখে। সার্ভার `N` পেলে কাজ করে `N+1` এ যায় ও ACK দেয়। পুনরায় `N` এলে (কারণ তার কাউন্টার এখন `N+1`!) সার্ভার **দ্বিতীয়বার অ্যাপে পাঠায় না** — শুধু চুপচাপ আরেকটা ACK পাঠায়! আর সার্ভার ওভারলোড হলে ছোট টাইমআউট রিট্রাই ঝড় তৈরি করে — তাই **exponential backoff** (ALOHA [A70]: প্রতি ব্যর্থতায় টাইমআউট দ্বিগুণ করো!)।",
          "**ACK + Timeout/Retry + Sequence Counter:** Sender keeps a copy, starts a timer, and retries if no **ACK** arrives. The classic trap (Fig 48.5): the **request arrived, only the ACK dropped** — so retrying delivers a duplicate! Adding a **sequence counter (`N`)** lets the receiver spot duplicates in bounded memory: when `N` matches, it processes and advances to `N+1`; when a stale `N` arrives again, it re-ACKs **without** re-executing the application handler. To avoid overwhelming a busy server, use **exponential backoff** (doubling timeouts, from ALOHA [A70]).",
        ),
        t(
          "**DSM কেন হারল, RPC কেন জিতল?** গবেষকরা OS-এর ভার্চুয়াল মেমোরিকে নেটওয়ার্কে টেনে **DSM (Distributed Shared Memory)** [LH89] বানিয়েছিলেন — যেন ভিন্ন মেশিনের থ্রেড একই পয়েন্টার শেয়ার করে! কিন্তু একটা মেশিন ক্র্যাশ করলেই লিঙ্কড লিস্টের অর্ধেক পয়েন্টার গায়েব হয়ে যায়, আর দূরবর্তী পেজ-ফল্ট প্রোগ্রামিং মডেলটাকে অবিশ্বাস্য ধীর করে দেয়। তাই **PL অ্যাবস্ট্রাকশন — RPC (Remote Procedure Call)** [BN84] জিতে গেল! লক্ষ্যটা সহজ: রিমোট মেশিনের ফাংশন কলকে যেন লোকাল কল `func1(x)`-এর মতোই লাগে!",
          "**Why DSM Failed & RPC Won:** Distributed Shared Memory [LH89] extended OS virtual memory across machines, but partial failures shred pointer-based structures and hidden remote page faults ruin latency. Language-level **RPC** [BN84] won instead by making remote calls look like local function calls (`func1(x)`).",
        ),
        t(
          "**RPC-এর ২ ইঞ্জিন — Stub Generator ও Run-Time Library:** **Stub generator** (`rpcgen`, আজকের gRPC/Thrift এর পূর্বপুরুষ) ক্লায়েন্ট ও সার্ভার স্টাব বানায়: ক্লায়েন্ট স্টাব ফাংশন ID ও আর্গুমেন্টগুলোকে একটি বাফারে সাজায় (**marshaling / serialization**), পাঠায়, উত্তর পায় ও খুলে (**unmarshaling / deserialization**) রিটার্ন করে। সার্ভারে সাধারণত একটি **thread pool** থাকে যাতে এক রিকোয়েস্ট I/O-তে আটকালে অন্যগুলো চলে। আর **Run-time library** সামলায়: সার্ভিস লোকেশন (IP + port), **UDP বনাম TCP** (সাধারণ request/reply-তে TCP ব্যবহার করলে ২টা বাড়তি ACK মেসেজ যায় — তাই অনেক RPC UDP-র ওপর নিজেই retry/seq বানায়!), দীর্ঘ কলের জন্য explicit ACK/polling, বড় মেসেজ fragmentation, **byte order / endianness** (Sun XDR), এবং sync বনাম async RPC!",
          "**Two Halves of RPC:** The **stub generator** automates packing (`marshaling`/serialization) and unpacking (`unmarshaling`) function IDs, arguments, and replies (plus annotating pointers/buffers!), while concurrent servers dispatch incoming calls onto a **thread pool**. The **run-time library** handles naming (IP + port), **UDP vs TCP** (TCP adds 2 extra ACK packets on simple request/reply RPCs!), long-running call heartbeats, fragmentation, **endianness** normalization (like Sun's **XDR**), and sync vs async calls.",
        ),
        t(
          "**End-to-End Argument [SRC84] (একটা মহামূল্যবান নিয়ম):** ধরো তুমি TCP-এর ওপর ফাইল পাঠাচ্ছো। TCP তো ১০০% নির্ভরযোগ্য — তাহলে কি ফাইল ট্রান্সফারও ১০০% নির্ভুল? **না!** পাঠানোর আগেই সেন্ডারের RAM-এ বিট উল্টে যেতে পারে, অথবা রিসিভারের ডিস্কে লেখার সময় ডেটা নষ্ট হতে পারে! তাই সত্যিকারের নির্ভরযোগ্যতা কেবল দুই প্রান্তের **অ্যাপ্লিকেশন লেভেলে** চেকসাম যাচাই করেই পাওয়া যায়। নিচের লেয়ারের রিট্রাই গতি বাড়ায়, কিন্তু শেষ গ্যারান্টি দিতে পারে না!",
          "**The End-to-End Argument [SRC84]:** TCP reliably delivers bytes across the network, yet cannot guarantee a bug-free file transfer — memory corruption before sending or disk corruption after receiving breaks TCP's promise. True correctness requires an **end-to-end application check** (e.g., full-file checksum after saving). Lower-layer reliability is a performance optimization, not a final guarantee.",
        ),
      ],
      analogy: t(
        "ভাবো তুমি বন্ধুকে এসএমএস করলে: 'ব্যাংক থেকে ৫০০ টাকা পাঠিয়ে দাও!' — কোনো রিপ্লাই এলো না। এখন দুটো ঘটনা ঘটতে পারে: (ক) এসএমএসটাই যায়নি, অথবা (খ) টাকাটা চলে গেছে কিন্তু বন্ধুর 'হয়ে গেছে!' রিপ্লাইটা নেটওয়ার্ক জ্যামে হারায় গেছে! তুমি যদি রেফারেন্স নম্বর (`seq = 101`) না লিখেই আবার লেখো '৫০০ টাকা পাঠাও', বন্ধু ১০০০ টাকা পাঠিয়ে দেবে! রেফারেন্স নম্বর লেখাই হলো **sequence counter & idempotency**!",
        "Texting a friend \"send $500!\" and hearing silence leaves two possibilities: the text vanished, or the money was sent and the reply \"done!\" vanished. Resending without a reference ID (`seq = 101`) risks paying $1,000! Attaching `seq = 101` lets your friend recognize the repeat and reply \"already processed #101\" without paying twice.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "OSTEP §48.5 (পৃ. ১২): সাধারণ একটি ছোট request/response RPC বানাতে TCP-এর বদলে অনেক RPC সিস্টেম UDP বেছে নেয় কেন — যদিও UDP অনির্ভরযোগ্য?",
        "Why did many classic RPC runtimes build directly on unreliable **UDP** rather than reliable **TCP** (OSTEP §48.5, p. 12)?",
      ),
      answer: t(
        "TCP ব্যবহার করলে ক্লায়েন্টের request-এর জন্য সার্ভার একটি আলাদা TCP ACK পাঠায়, আর সার্ভারের reply-এর জন্য ক্লায়েন্ট আরেকটি আলাদা TCP ACK পাঠায় — অর্থাৎ প্রতিটি সাধারণ RPC কলে **২টি বাড়তি মেসেজ** খরচ হয়! UDP-র ওপর RPC নিজেই reply-কে request-এর ACK হিসেবে ব্যবহার করে এবং sequence counter দিয়ে exactly-once/at-most-once নিশ্চিত করে।",
        "On TCP, a single RPC request/reply incurs **two extra ACK packets** (one acknowledging the request, one acknowledging the reply). Over UDP, the RPC runtime piggybacks acknowledgment on the reply itself and manages timeout/retry + sequence numbers directly.",
      ),
    },
    visualizerId: "tcp-tls",
    visualizerIntro: t(
      "নিচের নেটওয়ার্ক ট্রান্সপোর্ট ভিজুয়ালাইজারে দেখো কীভাবে প্যাকেট, ACK ও সিকোয়েন্স নম্বর ক্লায়েন্ট-সার্ভারের মধ্যে চলাচল করে — আর আমাদের tri-lang কোডে দেখো ACK হারালে কী ঘটে!",
      "Explore how client/server frames, sequence numbers, and ACKs cross the wire — then run the tri-lang code below to watch a deliberately dropped ACK trigger a safe deduplicated retry!",
    ),
    codeExample: {
      title: t(
        "মিনি RPC ওভার UDP: Sequence Counter, Big-Endian Marshaling, Checksum ও Dropped-ACK Dedup",
        "Mini RPC Over UDP: Sequence Counter, Big-Endian Marshaling, Checksum & Dropped-ACK Dedup",
      ),
      description: t(
        "তিন ভাষাতেই (C17, Rust, C#) একটি সম্পূর্ণ লোকালহোস্ট (`127.0.0.1`) UDP সার্ভার + ক্লায়েন্ট থ্রেড। সার্ভার `DEBIT(amount)` কাজটি করে **ইচ্ছাকৃতভাবে প্রথমবার ACK/reply ড্রপ করে দেয়**! ক্লায়েন্ট টাইমআউট শেষে এক্সপোনেনশিয়াল ব্যাকঅফসহ রিট্রাই করে — আর সার্ভার `seq = 1` চিনে ফেলে ব্যালেন্স **দুবার না কেটে** ক্যাশড উত্তর ফেরত দেয়!",
        "All three languages (C17, Rust, C#) run a real loopback (`127.0.0.1`) UDP server and client. The server executes `DEBIT($50)` once, **deliberately drops the first reply**, catches the client's retried `seq=1` packet after exponential backoff, and returns the cached result without double-charging!",
      ),
      c: {
        code: `#define _POSIX_C_SOURCE 200809L
#include <arpa/inet.h>
#include <errno.h>
#include <netinet/in.h>
#include <pthread.h>
#include <stdint.h>
#include <stdio.h>
#include <string.h>
#include <sys/socket.h>
#include <sys/time.h>
#include <unistd.h>

typedef struct {
    uint32_t seq;      // network byte order (XDR-style big-endian)
    uint32_t op;       // 1 = DEBIT
    uint32_t arg;      // amount / resulting balance
    uint32_t checksum; // simple additive integrity check
} rpc_msg_t;

static uint32_t calc_sum(uint32_t a, uint32_t b, uint32_t c) { return a + b + c + 0x9e3779b9u; }

static int g_port = 0;
static int g_ready = 0;
static pthread_mutex_t g_mu = PTHREAD_MUTEX_INITIALIZER;
static pthread_cond_t g_cv = PTHREAD_COND_INITIALIZER;

static void *server_thread(void *arg) {
    (void)arg;
    int sd = socket(AF_INET, SOCK_DGRAM, 0);
    struct sockaddr_in addr = {0};
    addr.sin_family = AF_INET;
    addr.sin_addr.s_addr = htonl(INADDR_LOOPBACK);
    addr.sin_port = htons(0);
    bind(sd, (struct sockaddr *)&addr, sizeof addr);
    socklen_t alen = sizeof addr;
    getsockname(sd, (struct sockaddr *)&addr, &alen);

    pthread_mutex_lock(&g_mu);
    g_port = ntohs(addr.sin_port);
    g_ready = 1;
    pthread_cond_signal(&g_cv);
    pthread_mutex_unlock(&g_mu);

    uint32_t balance = 500, next_seq = 1, last_reply = 0;
    int dropped_once = 0;

    for (;;) {
        rpc_msg_t req;
        struct sockaddr_in cli;
        socklen_t clen = sizeof cli;
        ssize_t n = recvfrom(sd, &req, sizeof req, 0, (struct sockaddr *)&cli, &clen);
        if (n != (ssize_t)sizeof req) continue;

        uint32_t seq = ntohl(req.seq), op = ntohl(req.op), amt = ntohl(req.arg), sum = ntohl(req.checksum);
        if (calc_sum(seq, op, amt) != sum) continue; // drop corrupted packet
        if (op == 99) break; // shutdown sentinel

        if (seq == next_seq) {
            balance -= amt;         // execute ONCE!
            last_reply = balance;
            next_seq++;
            printf("[Server] executed seq=%u DEBIT %u -> balance=%u\\n", seq, amt, balance);
        } else {
            printf("[Server] DUPLICATE seq=%u detected (expected %u) -> resend cached %u\\n",
                   seq, next_seq, last_reply);
        }

        if (!dropped_once) {
            dropped_once = 1;
            printf("[Server] (simulating dropped reply ACK for seq=%u!)\\n", seq);
            continue;
        }
        rpc_msg_t rep = { htonl(seq), htonl(op), htonl(last_reply), htonl(calc_sum(seq, op, last_reply)) };
        sendto(sd, &rep, sizeof rep, 0, (struct sockaddr *)&cli, clen);
    }
    close(sd);
    return NULL;
}

int main(void) {
    pthread_t th;
    pthread_create(&th, NULL, server_thread, NULL);

    pthread_mutex_lock(&g_mu);
    while (!g_ready) pthread_cond_wait(&g_cv, &g_mu);
    int port = g_port;
    pthread_mutex_unlock(&g_mu);

    int sd = socket(AF_INET, SOCK_DGRAM, 0);
    struct sockaddr_in srv = {0};
    srv.sin_family = AF_INET;
    srv.sin_addr.s_addr = htonl(INADDR_LOOPBACK);
    srv.sin_port = htons((uint16_t)port);

    // Client stub: marshal -> send -> wait with exponential backoff -> unmarshal
    uint32_t seq = 1, op = 1, amt = 50;
    rpc_msg_t req = { htonl(seq), htonl(op), htonl(amt), htonl(calc_sum(seq, op, amt)) };
    int timeout_ms = 120;

    for (int attempt = 1; attempt <= 4; attempt++) {
        struct timeval tv = { timeout_ms / 1000, (timeout_ms % 1000) * 1000 };
        setsockopt(sd, SOL_SOCKET, SO_RCVTIMEO, &tv, sizeof tv);
        printf("[Client] attempt %d: RPC DEBIT(50) seq=%u timeout=%dms\\n", attempt, seq, timeout_ms);
        sendto(sd, &req, sizeof req, 0, (struct sockaddr *)&srv, sizeof srv);

        rpc_msg_t rep;
        ssize_t n = recvfrom(sd, &rep, sizeof rep, 0, NULL, NULL);
        if (n == (ssize_t)sizeof rep) {
            uint32_t rseq = ntohl(rep.seq), rop = ntohl(rep.op), bal = ntohl(rep.arg);
            if (calc_sum(rseq, rop, bal) == ntohl(rep.checksum) && rseq == seq) {
                printf("[Client] OK! final balance=%u (charged ONLY ONCE)\\n", bal);
                break;
            }
        }
        timeout_ms *= 2; // ALOHA-style exponential backoff
    }

    rpc_msg_t bye = { htonl(0), htonl(99), htonl(0), htonl(calc_sum(0, 99, 0)) };
    sendto(sd, &bye, sizeof bye, 0, (struct sockaddr *)&srv, sizeof srv);
    close(sd);
    pthread_join(th, NULL);
    return 0;
}`,
        note: t(
          "`htonl`/`ntohl` দিয়ে Big-Endian (XDR স্টাইল) মার্শালিং, `calc_sum` দিয়ে ইন্টিগ্রিটি চেক, `SO_RCVTIMEO` + দ্বিগুণ টাইমআউট (exponential backoff), আর `next_seq` দিয়ে ডুপ্লিকেট ডিডাকশন আটকানো — OSTEP Ch 48-এর পুরো মেকানিজম মাত্র ৯০ লাইনে! (Windows-এ WSL/Linux-এ চালাও)।",
          "Combines Big-Endian marshaling (`htonl`/`ntohl`), checksum verification, `SO_RCVTIMEO` exponential backoff, and sequence-counter deduplication — every piece of OSTEP Ch 48 in one runnable file (run on Linux/macOS/WSL).",
        ),
        runCmd: "gcc -Wall -Wextra -std=c17 -pthread udp_rpc.c -o udp_rpc && ./udp_rpc",
      },
      rust: {
        code: `use std::net::UdpSocket;
use std::thread;
use std::time::Duration;

fn checksum(a: u32, b: u32, c: u32) -> u32 {
    a.wrapping_add(b).wrapping_add(c).wrapping_add(0x9e37_79b9)
}

fn marshal(seq: u32, op: u32, arg: u32) -> [u8; 16] {
    let mut buf = [0u8; 16];
    let sum = checksum(seq, op, arg);
    buf[0..4].copy_from_slice(&seq.to_be_bytes()); // network byte order
    buf[4..8].copy_from_slice(&op.to_be_bytes());
    buf[8..12].copy_from_slice(&arg.to_be_bytes());
    buf[12..16].copy_from_slice(&sum.to_be_bytes());
    buf
}

fn unmarshal(buf: &[u8]) -> Option<(u32, u32, u32)> {
    if buf.len() != 16 { return None; }
    let seq = u32::from_be_bytes(buf[0..4].try_into().ok()?);
    let op  = u32::from_be_bytes(buf[4..8].try_into().ok()?);
    let arg = u32::from_be_bytes(buf[8..12].try_into().ok()?);
    let sum = u32::from_be_bytes(buf[12..16].try_into().ok()?);
    (checksum(seq, op, arg) == sum).then_some((seq, op, arg))
}

fn main() {
    let srv_sock = UdpSocket::bind("127.0.0.1:0").unwrap();
    let srv_addr = srv_sock.local_addr().unwrap();

    let server = thread::spawn(move || {
        let (mut balance, mut next_seq, mut last_reply) = (500u32, 1u32, 0u32);
        let mut dropped_once = false;
        let mut buf = [0u8; 32];
        loop {
            let (n, peer) = srv_sock.recv_from(&mut buf).unwrap();
            let Some((seq, op, amt)) = unmarshal(&buf[..n]) else { continue };
            if op == 99 { break; }
            if seq == next_seq {
                balance -= amt;
                last_reply = balance;
                next_seq += 1;
                println!("[Server] executed seq={seq} DEBIT {amt} -> balance={balance}");
            } else {
                println!("[Server] DUPLICATE seq={seq} (expected {next_seq}) -> cached {last_reply}");
            }
            if !dropped_once {
                dropped_once = true;
                println!("[Server] (simulating dropped reply ACK for seq={seq}!)");
                continue;
            }
            srv_sock.send_to(&marshal(seq, op, last_reply), peer).unwrap();
        }
    });

    let cli = UdpSocket::bind("127.0.0.1:0").unwrap();
    let mut timeout_ms = 120u64;
    let req = marshal(1, 1, 50);
    let mut rbuf = [0u8; 32];

    for attempt in 1..=4 {
        cli.set_read_timeout(Some(Duration::from_millis(timeout_ms))).unwrap();
        println!("[Client] attempt {attempt}: RPC DEBIT(50) seq=1 timeout={timeout_ms}ms");
        cli.send_to(&req, srv_addr).unwrap();
        match cli.recv_from(&mut rbuf) {
            Ok((n, _)) => {
                if let Some((1, _, bal)) = unmarshal(&rbuf[..n]) {
                    println!("[Client] OK! final balance={bal} (charged ONLY ONCE)");
                    break;
                }
            }
            Err(_) => timeout_ms *= 2, // exponential backoff
        }
    }
    cli.send_to(&marshal(0, 99, 0), srv_addr).unwrap();
    server.join().unwrap();
}`,
        note: t(
          "`to_be_bytes()` / `from_be_bytes()` স্ট্রাক্ট প্যাডিং বা অলাইনমেন্ট UB ছাড়াই পোর্টেবল Big-Endian ফ্রেমিং দেয় — Rust-এ ক্রস-প্ল্যাটফর্ম চলে!",
          "`to_be_bytes()` / `from_be_bytes()` gives portable, padding-free Big-Endian wire framing with zero UB across OSes.",
        ),
        runCmd: "rustc udp_rpc.rs -o udp_rpc_rs && ./udp_rpc_rs",
      },
      csharp: {
        code: `using System;
using System.Buffers.Binary;
using System.Net;
using System.Net.Sockets;
using System.Threading.Tasks;

static uint Checksum(uint a, uint b, uint c) => unchecked(a + b + c + 0x9e3779b9u);

static byte[] MarshalMsg(uint seq, uint op, uint arg)
{
    var buf = new byte[16];
    BinaryPrimitives.WriteUInt32BigEndian(buf.AsSpan(0, 4), seq);
    BinaryPrimitives.WriteUInt32BigEndian(buf.AsSpan(4, 4), op);
    BinaryPrimitives.WriteUInt32BigEndian(buf.AsSpan(8, 4), arg);
    BinaryPrimitives.WriteUInt32BigEndian(buf.AsSpan(12, 4), Checksum(seq, op, arg));
    return buf;
}

static (uint seq, uint op, uint arg)? UnmarshalMsg(ReadOnlySpan<byte> buf)
{
    if (buf.Length != 16) return null;
    uint seq = BinaryPrimitives.ReadUInt32BigEndian(buf[..4]);
    uint op  = BinaryPrimitives.ReadUInt32BigEndian(buf.Slice(4, 4));
    uint arg = BinaryPrimitives.ReadUInt32BigEndian(buf.Slice(8, 4));
    uint sum = BinaryPrimitives.ReadUInt32BigEndian(buf.Slice(12, 4));
    return Checksum(seq, op, arg) == sum ? (seq, op, arg) : null;
}

using var srv = new UdpClient(new IPEndPoint(IPAddress.Loopback, 0));
var srvEp = (IPEndPoint)srv.Client.LocalEndPoint!;

var serverTask = Task.Run(async () =>
{
    uint balance = 500, nextSeq = 1, lastReply = 0;
    bool droppedOnce = false;
    while (true)
    {
        var pkt = await srv.ReceiveAsync();
        var msg = UnmarshalMsg(pkt.Buffer);
        if (msg is null) continue;
        var (seq, op, amt) = msg.Value;
        if (op == 99) break;
        if (seq == nextSeq)
        {
            balance -= amt;
            lastReply = balance;
            nextSeq++;
            Console.WriteLine($"[Server] executed seq={seq} DEBIT {amt} -> balance={balance}");
        }
        else
        {
            Console.WriteLine($"[Server] DUPLICATE seq={seq} (expected {nextSeq}) -> cached {lastReply}");
        }
        if (!droppedOnce)
        {
            droppedOnce = true;
            Console.WriteLine($"[Server] (simulating dropped reply ACK for seq={seq}!)");
            continue;
        }
        var reply = MarshalMsg(seq, op, lastReply);
        await srv.SendAsync(reply, reply.Length, pkt.RemoteEndPoint);
    }
});

using var cli = new UdpClient(0);
int timeoutMs = 120;
byte[] req = MarshalMsg(1, 1, 50);

for (int attempt = 1; attempt <= 4; attempt++)
{
    cli.Client.ReceiveTimeout = timeoutMs;
    Console.WriteLine($"[Client] attempt {attempt}: RPC DEBIT(50) seq=1 timeout={timeoutMs}ms");
    await cli.SendAsync(req, req.Length, srvEp);
    try
    {
        var res = cli.Receive(ref srvEp);
        var rep = UnmarshalMsg(res);
        if (rep is { seq: 1 } ok)
        {
            Console.WriteLine($"[Client] OK! final balance={ok.arg} (charged ONLY ONCE)");
            break;
        }
    }
    catch (SocketException) { timeoutMs *= 2; } // exponential backoff
}

byte[] bye = MarshalMsg(0, 99, 0);
await cli.SendAsync(bye, bye.Length, srvEp);
await serverTask;`,
        note: t(
          "`BinaryPrimitives.WriteUInt32BigEndian` সরাসরি .NET-এ জিরো-অ্যালোকেশন XDR-স্টাইল এনকোডিং দেয়। প্রোডাকশনে একই নীতি **gRPC** বা **HTTP/2 + Idempotency-Key** হেডারে ব্যবহৃত হয়!",
          "`BinaryPrimitives` encodes portable big-endian wire frames with zero struct layout hazards; in production microservices, the exact same idempotency pattern underpins gRPC and `Idempotency-Key` headers.",
        ),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: t("যোগাযোগ মানেই অনির্ভরযোগ্য", "Communication Is Inherently Unreliable"),
        detail: t(
          "বিট ফ্লিপ বা তার কাটার বাইরেও রাউটার/রিসিভার বাফার ওভারফ্লো প্যাকেট ড্রপ করে। UDP সেটা সরাসরি দেখায়।",
          "Even healthy switches and endpoints drop packets under buffer pressure; UDP exposes that honestly.",
        ),
      },
      {
        title: t("ACK + Timeout/Retry + Sequence Counter + Backoff", "Four Ingredients for Reliable Delivery"),
        detail: t(
          "শুধু রিট্রাই করলে ACK হারালে ডুপ্লিকেট কাজ হয়ে যায়; sequence counter ডুপ্লিকেট থামায়, আর exponential backoff সার্ভারকে রিট্রাই-ঝড় থেকে বাঁচায়।",
          "Retries without sequence counters cause duplicates on dropped ACKs; exponential backoff prevents retry storms.",
        ),
      },
      {
        title: t("RPC = Stub Generator + Run-Time Library", "RPC Splits Stubs From Runtime"),
        detail: t(
          "স্টাব করে marshaling/unmarshaling; রানটাইম সামলায় naming, UDP vs TCP, fragmentation, endianness (XDR), long calls ও async RPC।",
          "Stubs handle serialization/deserialization; the runtime handles naming, transport, fragmentation, endianness, timeouts, and async calls.",
        ),
      },
      {
        title: t("End-to-End Argument [SRC84]", "The End-to-End Argument"),
        detail: t(
          "TCP বা RAID নিখুঁত হলেও মেমোরি বা অ্যাপ বাগ ডেটা নষ্ট করতে পারে — তাই শেষ গ্যারান্টি কেবল অ্যাপ্লিকেশন লেভেলের চেকসামে।",
          "Lower-layer guarantees speed things up, yet complete correctness demands end-to-end checks at the application endpoints.",
        ),
      },
    ],
    tradeoffs: [
      {
        label: t("ট্রান্সপোর্ট নির্বাচন (UDP vs TCP)", "Transport (UDP vs TCP)"),
        c: t("UDP — কম ওভারহেড (২ বাড়তি ACK নেই), তবে retry/seq নিজে লিখতে হয়", "UDP — avoids 2 extra ACKs for RPC; app builds reliability"),
        rust: t("TCP — রেডিমেড reliability ও congestion control [VJ88]", "TCP — built-in framing, retries & congestion control [VJ88]"),
        csharp: t("আধুনিক gRPC HTTP/2 বা QUIC (UDP-র ওপর!) ব্যবহার করে", "Modern gRPC runs on HTTP/2 (TCP) or HTTP/3 QUIC (UDP)"),
      },
      {
        label: t("ডিস্ট্রিবিউটেড অ্যাবস্ট্রাকশন", "Distribution Abstraction"),
        c: t("DSM — পয়েন্টার শেয়ার করে, কিন্তু ক্র্যাশে ভেঙে পড়ে (ব্যর্থ মডেল)", "DSM — shares virtual pages; fragile on partial failure"),
        rust: t("RPC (gRPC/Thrift) — স্পষ্ট মেসেজ বাউন্ডারি, partial failure হ্যান্ডেল সহজ", "RPC (gRPC/Thrift) — explicit messages, robust failure model"),
        csharp: t("Async RPC (`Task<T>`) — ওয়েটিং টাইমে CPU ব্লক হয় না", "Async RPC (`Task<T>`) — avoids blocking caller threads"),
      },
      {
        label: t("ডুপ্লিকেট ডিটেকশন মেমোরি", "Duplicate Tracking"),
        c: t("সব seen ID সেভ করা — অসীম মেমোরি লাগে", "Store every ID ever seen — unbounded memory"),
        rust: t("Sequence counter (`N`) — O(1) মেমোরি!", "Sequence counter (`N`) — bounded O(1) state!"),
        csharp: t("প্রোডাকশন পেমেন্ট API: DB-তে TTL সহ `Idempotency-Key`", "Payment APIs: persistent `Idempotency-Key` with TTL"),
      },
    ],
    quiz: [
      {
        id: "os-t4-l3-q1",
        question: t(
          "সব নেটওয়ার্ক কেবল, রাউটার ও সার্ভার ১০০% সুস্থ থাকা সত্ত্বেও প্যাকেট হারানো (packet loss) কেন ঘটতে পারে?",
          "Even if every cable, router, switch, and host hardware component is working perfectly, why is packet loss STILL possible?",
        ),
        options: [
          t("CPU রেজিস্টার ছোট বলে বিট হারিয়ে যায়", "CPU registers overflow"),
          t("IP অ্যাড্রেস প্রতি মিনিটে এক্সপায়ার হয়", "IP addresses expire every minute"),
          t("একসাথে বহু প্যাকেট এলে রাউটার বা রিসিভারের বাফার মেমোরি ভরে যায়, তখন অতিরিক্ত প্যাকেট ড্রপ করা ছাড়া উপায় থাকে না", "Sudden bursts overflow router or endpoint buffer memory, forcing them to drop incoming packets"),
          t("TCP প্রতি দশম প্যাকেট ইচ্ছাকৃতভাবে মুছে দেয়", "TCP deletes every tenth packet by spec"),
        ],
        correctIndex: 2,
        explanation: t(
          "OSTEP §48.1 (পৃ. ২–৩): বাফার সীমিত বলেই প্যাকেট লস নেটওয়ার্কিংয়ের মৌলিক ধর্ম — এটি এড়ানো নয়, সামলানোই ডিজাইনের লক্ষ্য!",
          "OSTEP §48.1 (pp. 2–3): finite switch/router/endpoint buffers make packet drops fundamental to networking.",
        ),
      },
      {
        id: "os-t4-l3-q2",
        question: t(
          "OSTEP Fig 48.5-এ সেন্ডারের পাঠানো **অনুরোধ পৌঁছেছিল**, কিন্তু **রিসিভারের ACK** হারিয়ে গেছে। এখন রিসিভার কী করলে `exactly-once` (ফেইলিউর ছাড়া) / ডুপ্লিকেট-মুক্ত আচরণ ঠিক থাকবে?",
          "In OSTEP Fig 48.5, the **request arrived** at the server, but the **ACK was lost** on the way back. The client times out and retries sequence number `N`. What MUST the server do?",
        ),
        options: [
          t("ক্লায়েন্টের IP ব্লক করে দেবে", "Block the client IP"),
          t("অ্যাপ ফাংশনটি আবার চালিয়ে তারপর ACK দেবে", "Re-execute the handler and send a new ACK"),
          t("প্যাকেটটা নীরবে ফেলে দেবে, কোনো উত্তর দেবে না", "Drop it silently with no reply"),
          t("সিকোয়েন্স কাউন্টার `N+1` দেখে বুঝে নেবে এটি ডুপ্লিকেট; **অ্যাপে আর না পাঠিয়েই** (বা ক্যাশড উত্তরসহ) পুনরায় ACK পাঠাবে!", "Recognize `N` as already seen (server counter is `N+1`), re-send the ACK, and **NOT** pass it to the application again"),
        ],
        correctIndex: 3,
        explanation: t(
          "OSTEP §48.3 (পৃ. ৭–৮): শুধু ACK না দিলে ক্লায়েন্ট অনন্তকাল রিট্রাই করবে; আবার অ্যাপে পাঠালে ডুপ্লিকেট কাজ হবে — তাই ACK দাও কিন্তু পুনঃএক্সিকিউট করো না!",
          "OSTEP §48.3 (pp. 7–8): re-ACKing without re-executing stops both infinite client retries and duplicate side effects.",
        ),
      },
      {
        id: "os-t4-l3-q3",
        question: t(
          "একটি ছোট client/server ফাইল ট্রান্সফারে আমরা TCP ব্যবহার করেছি। End-to-End Argument [SRC84] অনুযায়ী এর পরেও কি অ্যাপ্লিকেশন লেভেলে চেকসাম যাচাই দরকার?",
          "You transfer a file from machine A to machine B over reliable TCP. According to the **End-to-End Argument** [SRC84], do you still need an application-level checksum?",
        ),
        options: [
          t("হ্যাঁ! কারণ পাঠানোর আগে সেন্ডারের RAM-এ বা রিসিভের পর ডিস্কে লেখার সময় ডেটা করাপ্ট হলে TCP তা ধরতে পারে না", "Yes! Data can be corrupted in sender memory before TCP sends it or on receiver disk after TCP delivers it"),
          t("শুধু UDP-তে চেকসাম লাগে, TCP-তে লাগে না", "Only UDP needs checksums"),
          t("শুধু টেক্সট ফাইলে লাগে, বাইনারি ফাইলে নয়", "Only text files need it"),
          t("না, TCP ১০০% নিখুঁত তাই চেকসাম অপচয়", "No — TCP already guarantees flawless files"),
        ],
        correctIndex: 0,
        explanation: t(
          "OSTEP §48 Aside (পৃ. ১৩): নিচের লেয়ারের নির্ভরযোগ্যতা কেবল দুটি এন্ডপয়েন্টের মাঝের অংশে কাজ করে; সম্পূর্ণ নির্ভুলতার গ্যারান্টি আসে পুরো ফাইল পড়ে অ্যাপ-লেভেল চেকসাম মেলালে।",
          "OSTEP Ch 48 Aside (p. 13): lower-layer transport reliability cannot protect against host RAM or storage corruption.",
        ),
      },
      {
        id: "os-t4-l3-q4",
        question: t(
          "ডিস্ট্রিবিউটেড সিস্টেমে **DSM (Distributed Shared Memory)** [LH89] আজ প্রোডাকশনে ব্যবহৃত হয় না কেন?",
          "Why is **Distributed Shared Memory (DSM)** [LH89] rarely used for reliable production distributed systems today?",
        ),
        options: [
          t("কারণ RPC কোনো ইন্টিজার পাঠাতে পারে না", "RPC cannot transmit integers"),
          t("কারণ একটি মেশিন ক্র্যাশ করলে শেয়ার্ড লিঙ্কড লিস্টের পয়েন্টার অকার্যকর হয়ে যায় (partial failure), এবং রিমোট page fault ল্যাটেন্সি প্রোগ্রামারদের কাছে অপ্রত্যাশিত হয়", "Partial failure orphans parts of pointer-based address spaces, and hidden remote page faults ruin performance predictability"),
          t("কারণ কোনো CPU-তে MMU নেই", "CPUs lack MMUs"),
          t("কারণ UDP শেয়ার্ড মেমোরি নিষিদ্ধ করেছে", "UDP bans shared memory"),
        ],
        correctIndex: 1,
        explanation: t(
          "OSTEP §48.4 (পৃ. ৮–৯): আংশিক ব্যর্থতা (partial failure) মেমোরি-পয়েন্টার অ্যাবস্ট্রাকশনকে ভেঙে দেয় — তাই RPC জিতে যায়।",
          "OSTEP §48.4 (pp. 8–9): surviving partial failure when `next` pointers vanish into a dead host proved far too brittle.",
        ),
      },
    ],
    furtherReading: [
      {
        title: "Operating Systems: Three Easy Pieces (OSTEP)",
        author: "Remzi H. Arpaci-Dusseau & Andrea C. Arpaci-Dusseau",
        section: t(
          "Ch 48: Distributed Systems — §48.1–48.6 (PDF `48_dist-intro.pdf` পৃ. ১–১৭; UDP code Fig 48.1–48.2 পৃ. ৩–৪, checksums পৃ. ৫, ACK/timeout/retry Fig 48.3–48.5 পৃ. ৬–৭, backoff পৃ. ৮, DSM পৃ. ৮–৯, RPC stubs/runtime পৃ. ৯–১৪, End-to-End Argument [SRC84] পৃ. ১৩, XDR/async RPC পৃ. ১৪)",
          "Ch 48: Distributed Systems — §48.1–48.6 (PDF `48_dist-intro.pdf` pp. 1–17; UDP code Fig 48.1–48.2 pp. 3–4, checksums p. 5, ACK/timeout/retry Fig 48.3–48.5 pp. 6–7, backoff p. 8, DSM pp. 8–9, RPC stubs/runtime pp. 9–14, End-to-End Aside [SRC84] p. 13, XDR/async RPC p. 14)",
        ),
        isFree: true,
        url: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
      },
      {
        title: "End-To-End Arguments in System Design",
        author: "Jerome H. Saltzer, David P. Reed, David D. Clark",
        section: t("ACM TOCS Vol. 2:4 (Nov 1984) — OSTEP `48_dist-intro.pdf` পৃ. ১৩ ও ১৫-তে [SRC84] হিসেবে উদ্ধৃত", "ACM TOCS Vol. 2:4 (Nov 1984) — cited as [SRC84] in OSTEP `48_dist-intro.pdf` pp. 13, 15"),
      },
      {
        title: "Implementing Remote Procedure Calls",
        author: "Andrew D. Birrell & Bruce Jay Nelson",
        section: t("ACM TOCS Vol. 2:1 (Feb 1984) — OSTEP `48_dist-intro.pdf` পৃ. ৯ ও ১৫-তে [BN84] হিসেবে উদ্ধৃত", "ACM TOCS Vol. 2:1 (Feb 1984) — cited as [BN84] in OSTEP `48_dist-intro.pdf` pp. 9, 15"),
      },
      {
        title: "নোট: লোকাল OSTEP ফোল্ডারে অনুপস্থিত অধ্যায়সমূহ",
        author: "Repository Coverage Notice",
        section: t(
          "সততার সাথে জানানো হচ্ছে: আমাদের লোকাল `Operating Systems (OSTEP)/` ফোল্ডারে Ch 42 (FSCK/Journaling), Ch 44 (SSD), ও Ch 49–50 (NFS/AFS) PDF গুলো নেই — তাই শুধু পঠিত `39_file-intro.pdf`, `40_file-implementation.pdf` ও `48_dist-intro.pdf` থেকেই পৃষ্ঠা নম্বর নেওয়া হয়েছে।",
          "Transparency note: OSTEP Ch 42 (FSCK/Journaling), Ch 44 (SSD), and Ch 49–50 (NFS/AFS) PDFs are NOT present in the local folder, so citations strictly cover the locally read PDFs.",
        ),
        isFree: true,
        url: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে: RPC ও নেটওয়ার্কিংয়ের ৫টি মূল শব্দ", "Before You Start: 5 Distributed Systems Terms"),
        intro: t("আধুনিক gRPC থেকে শুরু করে পেমেন্ট API — সব জায়গায় এই শব্দগুলো ঘুরপাক খায়।", "From raw sockets to gRPC and microservices, these five concepts anchor everything."),
        terms: [
          { term: "Marshaling (Serialization)", meaning: t("মেমোরির ডেটা/আর্গুমেন্টকে একটানা বাইট বাফারে সাজিয়ে নেটওয়ার্কে পাঠানোর যোগ্য করা।", "Packing typed arguments/results into a contiguous byte buffer for transmission.") },
          { term: "Sequence Counter", meaning: t("প্রতিটি মেসেজে `N` নম্বর বসিয়ে `O(1)` মেমোরিতে ডুপ্লিকেট ধরা।", "Monotonic counter `N` letting receivers deduplicate retries in bounded memory.") },
          { term: "Exponential Backoff", meaning: t("প্রতিবার টাইমআউট হলে অপেক্ষার সময় দ্বিগুণ করে সার্ভারকে ওভারলোড থেকে বাঁচানো।", "Doubling retry wait time after timeouts to prevent retry storms (ALOHA [A70]).") },
          { term: "Endianness / XDR", meaning: t("ভিন্ন CPU আর্কিটেকচারের (Big vs Little Endian) মাঝে সংখ্যা আদান-প্রদানের নির্ধারিত ফরম্যাট।", "Canonical wire byte order (like Sun XDR / network byte order) across CPU types.") },
          { term: "Idempotency", meaning: t("একই রিকোয়েস্ট ২ বা ৫ বার পৌঁছালেও ফলাফল যেন ১ বার চালানোর মতোই থাকে।", "Property where executing a request multiple times produces the same final state as once.") },
        ],
      },
      naiveExample: {
        heading: t("নাইভ RPC: কাঁচা `struct` সরাসরি পাঠানো ও টাইমআউট ছাড়া অপেক্ষা!", "Naive RPC: Sending a Raw C Struct With No Byte Order, No Checksum & No Seq"),
        intro: t("দুটি মেশিনে দ্রুত একটা RPC বানাতে গিয়ে অনেকেই যে ৪টি ভয়ানক ভুল করে বসে:", "Here is the classic buggy first draft of a hand-rolled UDP RPC:"),
        lang: "c",
        code: `struct req { int op; char *buf; int len; }; // raw struct + local pointer!
sendto(sd, &req, sizeof req, 0, &srv, sizeof srv);
/* Server on ARM (different endianness/padding) reads garbage pointer! */
recvfrom(sd, &reply, sizeof reply, 0, NULL, NULL); // blocks FOREVER if dropped!`,
        output: `1. Client hangs infinitely on 1% packet loss!
2. Server dereferences client's virtual pointer 0x7ffc... -> SIGSEGV!
3. Retries without seq -> bank account debited twice!`,
        whyItFailed: [
          t("ক্লায়েন্টের ভার্চুয়াল পয়েন্টার (`char *buf`) সার্ভারের অ্যাড্রেস স্পেসে কোনো অর্থ রাখে না — ওটা ডিরেফারেন্স করলেই ক্র্যাশ!", "A client virtual address pointer is meaningless on the server — dereferencing it crashes immediately."),
          t("প্যাডিং আর Little/Big Endian পার্থক্যে দুই আর্কিটেকচারে `int op` উল্টাপাল্টা হয়ে যায়।", "Struct padding and endianness mismatches corrupt binary fields across machines."),
          t("টাইমআউট না থাকায় একটিমাত্র ড্রপড প্যাকেট ক্লায়েন্টকে চিরকাল ঝুলিয়ে রাখে।", "Without a timeout, a single dropped packet hangs the caller forever."),
        ],
      },
      walkthroughTitle: t("ধাপে ধাপে: অনির্ভরযোগ্য UDP থেকে প্রোডাকশন-মানের RPC", "Step by Step: Evolving UDP Into Reliable RPC"),
      microSteps: [
        {
          stepTitle: t("ধাপ ১: বেসিক UDP Sockets (Fig 48.1–48.2)", "Step 1: Raw UDP Datagrams & `htons()`"),
          explain: t("একটি `SOCK_DGRAM` সকেট খুলে `bind()` করো, তারপর `sendto`/`recvfrom`। পোর্ট নম্বরে `htons()` (host-to-network short) মাস্ট!", "Bind a `SOCK_DGRAM` socket with `htons(port)` and exchange datagrams via `sendto`/`recvfrom`."),
          lang: "c",
          code: `int sd = socket(AF_INET, SOCK_DGRAM, 0);
struct sockaddr_in me = {0};
me.sin_family = AF_INET;
me.sin_port = htons(10000);          // network byte order!
me.sin_addr.s_addr = INADDR_ANY;
bind(sd, (struct sockaddr *)&me, sizeof me);`,
          output: `Listening on UDP :10000 (unreliable datagrams)`,
          breakdown: [
            t("`htons()` ভুললে `10000` (`0x2710`) হয়ে যাবে `0x1027` = পোর্ট `4135`!", "Forgetting `htons()` swaps bytes so port `10000` silently binds to `4135` on little-endian CPUs!"),
            t("UDP মেসেজ বাউন্ডারি বজায় রাখে, কিন্তু ডেলিভারি বা অর্ডার গ্যারান্টি দেয় না।", "UDP preserves datagram boundaries, not delivery or ordering."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: Timeout/Retry + Sequence Counter (Fig 48.3–48.5)", "Step 2: Handling Dropped Replies With Sequence Numbers"),
          explain: t("টাইমার সেট করো; `seq` না মিললে সার্ভারে পুনরায় এক্সিকিউট না করে শুধু ACK ফিরিয়ে দাও।", "Keep a copy of the outgoing request and attach monotonic `seq` so retries never double-execute."),
          lang: "c",
          code: `if (msg.seq == expected_seq) {
    cached_reply = run_handler(msg);
    expected_seq++;
}
send_ack(peer, msg.seq, cached_reply); // always ACK duplicates too!`,
          output: `Dropped request -> retried & executed once.
Dropped ACK     -> retried, duplicate caught, ACK resent (still executed once!).`,
          breakdown: [
            t("এই ডিজাইনে সার্ভারের শুধু শেষ `expected_seq` ও `cached_reply` রাখা লাগে — অসীম মেমোরি লাগে না!", "OSTEP §48.3: tracking just a sequence counter avoids storing an unbounded history of IDs."),
            t("টাইমআউট খুব ছোট হলে অকারণ রিট্রাই; খুব বড় হলে ইউজার বিরক্ত — তাই অ্যাডাপটিভ/exponential backoff!", "Too-short timeouts waste bandwidth; too-long timeouts hurt latency — exponential backoff balances both."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: Stub Generator-এর ৬ ধাপ (OSTEP §48.5, পৃ. ১০–১১)", "Step 3: Inside the Client & Server Stubs"),
          explain: t("ক্লায়েন্ট ভাবে সে লোকাল ফাংশন কল করছে, অথচ ভেতরে স্টাব পুরো মার্শালিং/নেটওয়ার্কিং সামলায়।", "The stub generator hides wire formatting behind a local-looking call signature."),
          lang: "c",
          code: `/* Client stub:                | Server stub:
   1. allocate msg buffer      | 1. unmarshal funcID + args
   2. marshal funcID + args    | 2. dispatch to worker thread pool
   3. send via RPC runtime     | 3. marshal return value(s)
   4. wait for reply           | 4. send reply via RPC runtime
   5. unmarshal return code    |
   6. return to caller         | */`,
          output: `Modern equivalents: gRPC (Protobuf), Apache Thrift, classic Sun RPC (rpcgen)`,
          breakdown: [
            t("সার্ভার যদি সিঙ্গেল-থ্রেডেড লুপ হয়, একটা ধীর I/O কল সবাইকে আটকে দেয় — তাই **thread pool**!", "Dispatching requests onto a server thread pool keeps one blocking I/O call from stalling everyone else."),
            t("পয়েন্টার যুক্ত আর্গুমেন্ট (`write(fd, buf, n)`) পাঠাতে `buffer_t` বা IDL অ্যানোটেশন দরকার যাতে স্টাব জানে কত বাইট কপি করতে হবে।", "Passing pointers over RPC requires length metadata (like Protobuf `bytes` or explicit IDL annotations)."),
          ],
        },
        {
          stepTitle: t("ধাপ ৪: দীর্ঘ RPC কল, বড় আর্গুমেন্ট ও Async RPC", "Step 4: Long Calls, Fragmentation & Async RPC"),
          explain: t("একটি কল ১০ সেকেন্ড লাগলে টাইমআউট ভাববে সার্ভার মরে গেছে! সমাধান কী?", "A legitimate 10-second remote call looks indistinguishable from a crash under naive timeouts."),
          lang: "c",
          code: `/* Explicit ACK + periodic liveness check (OSTEP §48.5, pp. 12-13):
   Client -> Server: RPC_REQ(seq=7, run_report)
   Server -> Client: RPC_ACK(seq=7, working=true)  // stops blind retry!
   Client -> Server: PING(seq=7) -> ALIVE
   Server -> Client: RPC_REPLY(seq=7, result)      // async callback/future! */`,
          output: `Zero needless duplicate report generation!`,
          breakdown: [
            t("এক প্যাকেটের বড় মেসেজ সেন্ডার-সাইডে **fragment** ও রিসিভারে **reassemble** করতে হয়।", "Payloads exceeding MTU require sender fragmentation and receiver reassembly."),
            t("Async RPC কল করেই সঙ্গে সঙ্গে রিটার্ন করে — ক্লায়েন্ট অন্য কাজ সেরে পরে ফলাফল তুলে নেয় (`await`/future)।", "Async RPC returns immediately with a handle/future so the caller overlaps work during network RTT."),
          ],
        },
      ],
      symbolWarning: {
        title: t("RPC/সকেট কোডে যে ৪টি বিষয় প্রায়ই এড়িয়ে যাওয়া হয়", "4 Subtle Networking Details Beginners Miss"),
        items: [
          { symbol: "htons / htonl", context: t("পোর্ট ও ইন্টিজার পাঠানো", "Wire integers"), meaning: t("x86 Little Endian থেকে নেটওয়ার্ক Big Endian-এ রূপান্তর করে (XDR নীতি)।", "Converts host byte order to canonical big-endian network byte order.") },
          { symbol: "exactly-once vs at-most-once", context: t("OSTEP §48.5 (পৃ. ১২)", "RPC semantics"), meaning: t("সার্ভার পার্মানেন্ট ক্র্যাশ না করলে exactly-once; ফেইলিউর হলে at-most-once (কখনো ২ বার নয়!)।", "Without failure: exactly-once; under crashes: at-most-once (never duplicated).") },
          { symbol: "checksum ≠ crypto", context: t("UDP/CRC checksum", "Integrity check"), meaning: t("অনিচ্ছাকৃত বিট-ফ্লিপ ধরে, কিন্তু হ্যাকারের ইচ্ছাকৃত পরিবর্তন (tampering) ঠেকায় না! তার জন্য TLS/HMAC লাগে।", "Catches accidental bit flips, NOT malicious tampering — security requires TLS/HMAC.") },
          { symbol: "fixed timeout", context: t("বহু ক্লায়েন্ট + ব্যস্ত সার্ভার", "Overloaded server"), meaning: t("সবাই একই সাথে রিট্রাই করলে **retry storm** হয়ে সার্ভার পুরোপুরি পড়ে যায় — backoff + jitter দরকার!", "Synchronized fixed retries amplify outages into retry storms — use exponential backoff.") },
        ],
      },
      expressionInspector: [
        { expr: "calc_sum(seq, op, arg)", type: "uint32_t", value: "checksum", explanation: t("OSTEP §48.2 Tip: ডেটা করাপশন ধরার জন্য মেসেজের সাথে পাঠানো চেকসাম।", "Quick integrity check detecting accidental packet corruption.") },
        { expr: "timeout_ms *= 2", type: "int", value: "120 -> 240 -> 480", explanation: t("ALOHA-স্টাইল এক্সপোনেনশিয়াল ব্যাকঅফ — সার্ভারকে শ্বাস নিতে দেয়।", "Doubles backoff interval after each consecutive timeout.") },
        { expr: "seq == next_seq", type: "bool", value: "true (1st) / false (dup)", explanation: t("প্রথমবার হলে কাজ করো ও `next_seq++`; ডুপ্লিকেট হলে শুধু ক্যাশড উত্তর পাঠাও।", "Executes once on match; returns cached ACK on duplicates.") },
        { expr: "TCP extra msgs / RPC", type: "packets", value: "+2 ACKs", explanation: t("রিকোয়েস্ট ও রিপ্লাইয়ের জন্য আলাদা ২টি TCP ACK ওভারহেড (OSTEP পৃ. ১২)।", "Simple request/reply over TCP incurs two extra standalone ACK packets.") },
      ],
      traps: [
        {
          title: t("টাইমআউট মানেই 'সার্ভার কাজটা করেনি' ধরে নেওয়া!", "Assuming Timeout Means the Server Never Executed"),
          severity: "crash",
          lang: "csharp",
          incorrectCode: `try { await chargeCardApi.PostAsync(amount); }
catch (TimeoutException) {
    // Blind retry with NO idempotency key!
    await chargeCardApi.PostAsync(amount); // DOUBLE CHARGE risk!
}`,
          errorOutput: `Customer billed $100 twice when the HTTP response packet dropped!`,
          correctCode: `string key = Guid.NewGuid().ToString(); // stable across retries!
for (int attempt = 0; attempt < 3; attempt++) {
    try {
        await chargeCardApi.PostWithKeyAsync(key, amount);
        break;
    } catch (TimeoutException) {
        await Task.Delay(120 * (1 << attempt)); // exponential backoff
    }
}`,
          explanation: t(
            "OSTEP Fig 48.5-এর আসল শিক্ষা: নেটওয়ার্কে 'রিকোয়েস্ট হারানো' আর 'রিপ্লাই হারানো' ক্লায়েন্টের চোখে হুবহু এক! তাই প্রতিবার রিট্রাইয়ে একই **Idempotency-Key / seq** পাঠাতে হয়।",
            "To a client, a lost request and a lost reply look identical — retries MUST carry the same sequence/idempotency key.",
          ),
        },
        {
          title: t("সকেট রিডে `htons()` বা `htonl()` ভুলে যাওয়া", "Sending Host-Endian Port Numbers & Structs Directly"),
          severity: "crash",
          lang: "c",
          incorrectCode: `addr.sin_port = 10000; // WRONG on little-endian x86!
/* Also sending raw 'struct msg' with compiler padding */`,
          errorOutput: `Server binds to wrong port 4135 (0x1027) instead of 10000 (0x2710)!`,
          correctCode: `addr.sin_port = htons(10000); // network byte order (big-endian)!
/* Serialize fields explicitly using htonl()/to_be_bytes() */`,
          explanation: t(
            "OSTEP Fig 48.2 (পৃ. ৪) ও §48.5 (পৃ. ১৪): নেটওয়ার্ক প্রোটোকল Big Endian আশা করে; XDR বা Protobuf সবসময় নির্ধারিত বাইট অর্ডারে এনকোড করে।",
            "Always convert port and integer wire fields with `htons`/`htonl` (or explicit big-endian encoding) to avoid endianness bugs.",
          ),
        },
        {
          title: t("স্থির টাইমআউট দিয়ে রিট্রাই ঝড় (Retry Storm) তৈরি করা", "Fixed Aggressive Retry Intervals Under Overload"),
          severity: "perf",
          lang: "rust",
          incorrectCode: `loop {
    send_rpc(&req);
    if recv_with_timeout(10).is_ok() { break; } // hammers dead/busy server 100x/sec!
}`,
          errorOutput: `10,000 clients x 100 req/s = 1,000,000 req/s self-inflicted DDoS!`,
          correctCode: `let mut wait_ms = 50u64;
for _ in 0..6 {
    send_rpc(&req);
    if recv_with_timeout(wait_ms).is_ok() { break; }
    wait_ms = (wait_ms * 2).min(5_000); // capped exponential backoff
}`,
          explanation: t(
            "OSTEP §48.3 Tip (পৃ. ৮): প্যাকেট লস মানেই প্রায়ই সার্ভার ওভারলোডেড — তখন আরও জোরে রিট্রাই না করে টাইমআউট বাড়াতে হয় (ALOHA exponential backoff)।",
            "Packet loss often signals server overload; doubling timeouts (with a cap and jitter in production) keeps clients from crushing recovery.",
          ),
        },
        {
          title: t("সিকিউরিটিকে পরে জোড়া লাগানোর চিন্তা করা (No Auth/TLS)", "Treating Checksums as Security Against Tampering"),
          severity: "security",
          lang: "c",
          incorrectCode: `/* Plaintext UDP RPC authenticated only by client IP + CRC checksum */
if (crc32(pkt, len) == pkt->crc) execute_admin_cmd(pkt);`,
          errorOutput: `On-path attacker spoofs IP, modifies command, recomputes CRC32 -> full takeover!`,
          correctCode: `/* OSTEP §48.1 (p. 2): verify peer identity + encrypt & authenticate channel
   (e.g., mTLS over TCP/QUIC or AEAD + HMAC in real RPC like gRPC). */`,
          explanation: t(
            "চেকসাম শুধু অনিচ্ছাকৃত বিট-ফ্লিপ ধরে; হ্যাকার তো সহজেই নতুন চেকসাম বসাতে পারে! নিরাপত্তা মানেই প্রমাণীকরণ ও এনক্রিপশন (পরের লেসন: TCP/TLS!)।",
            "Plain checksums catch electrical noise, not attackers who recompute them — real RPC needs mutual auth and encryption (TLS).",
          ),
        },
      ],
      advancedDive: {
        heading: t("গভীরে: gRPC, Thrift ও ক্লাসিক OS কনসেপ্টের মেলবন্ধন", "Going Deeper: From OSTEP Ch 48 to gRPC, Thrift & Cloud Systems"),
        intro: t("OSTEP Ch 48.6-এ বলা হয়েছে — ১৯৮৪ সালের Birrell & Nelson RPC আজকের ক্লাউডের ভিত্তি:", "Every modern RPC framework directly instantiates the pieces you just learned:"),
        blocks: [
          {
            title: t("Sun RPC (`rpcgen`) → gRPC (Protobuf) & Apache Thrift", "Classic Stubs → Modern Protobuf & Thrift"),
            body: t(
              "`interface { int func1(int arg1); }` ছিল OSTEP-এর সরল IDL। আজ `.proto` ফাইলে একই জিনিস লিখে `protoc` চালালে C++, Rust, C#, Go, Python-এর জন্য স্বয়ংক্রিয়ভাবে ক্লায়েন্ট ও সার্ভার স্টাব তৈরি হয়ে যায়! আর XDR-এর বদলে আছে varint/compact binary এনকোডিং।",
              "Modern `.proto` files play the exact role of OSTEP's stub interface spec, generating typed client/server stubs across languages with compact binary serialization.",
            ),
          },
          {
            title: t("পরের ধাপ: কনসিস্টেন্সি ও ট্রান্সপোর্ট সিকিউরিটি", "Connecting to Real Networking: TCP & TLS"),
            body: t(
              "এই লেসনে আমরা UDP-র ওপর হাতে তৈরি reliability দেখলাম। পরের ট্র্যাকের **TCP 3-way handshake, Congestion Control ও TLS** লেসনে দেখবে কীভাবে ইন্টারনেটের আসল ট্রান্সপোর্ট স্তর এগুলোকে বিলিয়ন ডিভাইসে স্কেল করে এবং এনক্রিপ্ট করে!",
              "You just hand-built reliability atop UDP. Next, see how real-world **TCP handshakes, congestion control, and TLS** scale and encrypt communication across the Internet.",
            ),
          },
        ],
        checklist: [
          t("আমি ব্যাখ্যা করতে পারি কেন সুস্থ হার্ডওয়্যারেও বাফার ফুল হয়ে প্যাকেট ড্রপ হয়।", "I can explain buffer-overflow packet loss on perfectly healthy hardware."),
          t("আমি Fig 48.4 (request drop) ও Fig 48.5 (ACK drop) এঁকে দেখাতে পারি এবং sequence counter সমাধান জানি।", "I can trace dropped request vs dropped ACK and show how sequence counters prevent duplicates."),
          t("আমি বুঝি কেন সাধারণ request/reply RPC-তে TCP দুটি বাড়তি ACK পাঠায়।", "I can explain TCP's two extra ACK messages on a simple RPC."),
          t("আমি End-to-End Argument [SRC84]-এর একটি বাস্তব উদাহরণ দিতে পারি।", "I can justify an application-level end-to-end checksum even atop TCP."),
        ],
      },
      practicePrompt: {
        title: t("অনুশীলনী: ফিক্সড-লুপে ৩টি RPC (`seq=1,2,3`) ও ইচ্ছাকৃত ACK ড্রপ", "Exercise: Send 3 Sequential RPCs (`seq=1,2,3`) With Random Drops (OSTEP Ch 48 HW #3)"),
        prompt: t(
          "উপরের UDP RPC কোডটি বাড়িয়ে ক্লায়েন্ট থেকে পরপর ৩টি কল পাঠাও: `DEBIT(50)`, `DEBIT(30)`, `DEBIT(20)` (শুরু ব্যালেন্স `500`)। প্রতিবার সার্ভার যেন প্রথম উত্তর ড্রপ করে। শেষে নিশ্চিত করো ফাইনাল ব্যালেন্স ঠিক `400` হয়েছে — একবারও কম বা বেশি নয়!",
          "Extend the UDP RPC program to issue 3 sequential calls: `DEBIT(50)`, `DEBIT(30)`, `DEBIT(20)` starting from `500`. Drop the first reply of every request and verify the final balance is ALWAYS `400`.",
        ),
        hint: t("সার্ভারে `if (seq == next_seq - 1)` কেসও খেয়াল রাখো যাতে আগের `seq`-এর রিট্রাই এলে `last_reply` ফেরত যায়!", "Match `seq == next_seq - 1` so retries of the most recent completed call always receive `last_reply`."),
        lang: "rust",
        sampleSolution: `// Extend the client loop from the runnable Rust tab above:
fn call_debit(cli: &std::net::UdpSocket, srv: std::net::SocketAddr, seq: u32, amt: u32) -> u32 {
    let req = marshal(seq, 1, amt);
    let mut rbuf = [0u8; 32];
    let mut timeout_ms = 80u64;
    loop {
        cli.set_read_timeout(Some(std::time::Duration::from_millis(timeout_ms))).unwrap();
        cli.send_to(&req, srv).unwrap();
        if let Ok((n, _)) = cli.recv_from(&mut rbuf) {
            if let Some((rseq, _, bal)) = unmarshal(&rbuf[..n]) {
                if rseq == seq { return bal; }
            }
        }
        timeout_ms = (timeout_ms * 2).min(1000);
    }
}
// Then call seq=1 (50), seq=2 (30), seq=3 (20) -> prints 450, 420, 400!`,
      },
      extraTradeoffs: [
        {
          label: t("Synchronous vs Asynchronous RPC", "Sync vs Async RPC"),
          c: t("Sync — কোড সরল, তবে RTT জুড়ে থ্রেড ব্লক থাকে", "Sync — simple flow, blocks caller for full RTT"),
          rust: t("Async future — একাধিক RPC সমান্তরালে চালানো যায়", "Async future — overlap many in-flight RPCs"),
          csharp: t("`Task.WhenAll(rpc1, rpc2)` — উচ্চ থ্রুপুট", "`Task.WhenAll(rpc1, rpc2)` — high fan-out throughput"),
        },
      ],
      extraQuiz: [
        {
          id: "os-t4-l3-q5",
          question: t(
            "একটি ক্লায়েন্ট সার্ভারকে একটি বড় (১০ সেকেন্ডের) RPC রিকোয়েস্ট পাঠাল। মাত্র ১ সেকেন্ডে ক্লায়েন্টের টাইমআউট ফায়ার করলে সে অকারণে কাজটি আবার পাঠাবে। OSTEP §48.5 এর সমাধান কী?",
            "A client issues a legitimate 10-second RPC with a 1-second timeout. How does OSTEP §48.5 suggest avoiding unnecessary duplicate retries?",
          ),
          options: [
            t("টাইমআউট সবসময় ২৪ ঘণ্টা করে রাখা", "Set every timeout to 24 hours"),
            t("সার্ভার ১০ সেকেন্ডের পর কানেকশন কেটে দেবে", "Drop the connection after 10 seconds"),
            t("ক্লায়েন্ট উত্তর ছাড়াই ধরে নেবে কাজ হয়ে গেছে", "Assume success without any reply"),
            t("সার্ভার রিকোয়েস্ট পেলেই একটি **explicit ACK** পাঠিয়ে জানাবে যে কাজ চলছে; তারপর ক্লায়েন্ট মাঝে মাঝে পোল করবে সার্ভার এখনও বেঁচে ও কাজরত কিনা", "Have the server send an **explicit acknowledgment** that it received the request, and let the client periodically ask if it is still working"),
          ],
          correctIndex: 3,
          explanation: t(
            "OSTEP §48.5 (পৃ. ১২–১৩): Explicit ACK + liveness poll নিশ্চিত করে যে দীর্ঘ কাজ আর সার্ভার ক্র্যাশকে ক্লায়েন্ট গুলিয়ে ফেলবে না।",
            "OSTEP §48.5 (pp. 12–13): separating request-received acknowledgment from result delivery prevents premature retries on slow RPCs.",
          ),
        },
        {
          id: "os-t4-l3-q6",
          question: t(
            "Sun-এর RPC প্যাকেজে **XDR (eXternal Data Representation)** লেয়ারটি কোন সমস্যার সমাধান করে?",
            "Which cross-machine problem does Sun RPC's **XDR (eXternal Data Representation)** layer solve?",
          ),
          options: [
            t("রাউটার কনজেশন কমানো", "Router congestion control"),
            t("ডুপ্লিকেট ফাইল নাম খুঁজে বের করা", "Detecting duplicate filenames"),
            t("ভিন্ন CPU আর্কিটেকচারের **byte ordering (big endian বনাম little endian)** পার্থক্য সামলানো", "Normalizing **byte ordering (big endian vs little endian)** differences between machines"),
            t("ডিস্কে ফাইল পারমিশন সেট করা", "Setting disk file permissions"),
          ],
          correctIndex: 2,
          explanation: t(
            "OSTEP §48.5 (পৃ. ১৪): XDR একটি নির্ধারিত wire byte-order দেয় — যে মেশিনের endianness ভিন্ন, কেবল তারই রূপান্তর খরচ লাগে।",
            "OSTEP §48.5 (p. 14): XDR defines a canonical network representation so heterogeneous CPUs agree on integer bytes.",
          ),
        },
        {
          id: "os-t4-l3-q7",
          question: t(
            "একটি সিস্টেমে ১০,০০০ ক্লায়েন্ট ব্যস্ত সার্ভারে RPC পাঠাচ্ছে এবং প্যাকেট লস শুরু হয়েছে। ALOHA নেটওয়ার্ক [A70] থেকে নেওয়া কোন কৌশলটি সার্ভারকে রিট্রাই-ওভারলোড থেকে বাঁচাবে?",
            "Packet loss spikes when 10,000 clients hit an overloaded server. Which technique pioneered in ALOHA [A70] helps prevent retry collapse?",
          ),
          options: [
            t("চেকসাম বাদ দিয়ে দেওয়া", "Remove checksums"),
            t("**Exponential backoff** — প্রতিটি ব্যর্থ রিট্রাইয়ের পর টাইমআউটের মান বাড়িয়ে (যেমন দ্বিগুণ করে) পাঠানো", "**Exponential backoff** — increasing the timeout (e.g., doubling it) after each failed attempt"),
            t("টাইমআউট শূন্য করে প্রতি মিলিসেকেন্ডে রিট্রাই করা", "Set timeout to 0 and retry constantly"),
            t("সিকোয়েন্স কাউন্টার বন্ধ করে দেওয়া", "Disable sequence counters"),
          ],
          correctIndex: 1,
          explanation: t(
            "OSTEP §48.3 Tip (পৃ. ৮): টাইমআউট দ্বিগুণ করলে অতিরিক্ত রিট্রাই ট্রাফিক দ্রুত কমে আসে এবং সার্ভার সুস্থ হওয়ার সুযোগ পায়।",
            "OSTEP §48.3 Tip (p. 8): exponential backoff relieves congestion so an overloaded server can recover instead of drowning in resends.",
          ),
        },
      ],
      nextBridge: {
        text: t(
          "OSTEP-এর পুরো যাত্রা শেষ! Virtualization → Concurrency → Persistence → Distributed RPC। এখন চলো বাস্তব ইন্টারনেটের সবচেয়ে বিখ্যাত প্রোটোকল স্তরটি খুলে দেখি: **IPv4, TCP 3-Way Handshake ও TLS এনক্রিপশন**!",
          "That completes the OSTEP arc: Virtualization → Concurrency → Persistence → Distributed RPC! Next, zoom into the real Internet wire: **IPv4, TCP 3-Way Handshake & TLS Encryption**.",
        ),
        nextSlug: "ipv4-tcp-tls-handshake",
        nextTitle: t("IPv4, TCP Handshake ও TLS", "IPv4, TCP Handshake & TLS"),
      },
    },
  },
];
