import type { LessonData } from "@/types/content";

export const C_NEW_UPGRADE_LESSONS: LessonData[] = [
  // =========================================================================
  // NEW LESSON 38: ISO C23 Modern Language & Safety Features
  // =========================================================================
  {
    slug: "c23-modern-features-safety",
    stageId: 1,
    order: 38,
    cCurriculumTier: 2,
    codeMode: "c-only",
    title: {
      bn: "ISO C23 মডার্ন ফিচার ও মেমোরি/ওভারফ্লো সেফটি (GCC 14/15)",
      en: "ISO C23 Modern Features & Overflow Safety (GCC 14/15)",
    },
    shortTitle: {
      bn: "ISO C23 ও সেফটি",
      en: "ISO C23 & Safety",
    },
    summary: {
      bn: "GCC 15 ডিফল্ট `-std=gnu23` যুগে **ISO C23 (`ISO/IEC 9899:2024`)**-এর মূল অস্ত্রগুলো: `nullptr`, `constexpr`, `#embed`, `typeof`/`typeof_unqual`, `<stdckdint.h>` (`ckd_add`/`ckd_mul`), `_BitInt(N)`, `unreachable()`, এবং `bool`/`true`/`false` কিওয়ার্ড — পুরোনো ম্যাক্রো ও সাইলেন্ট ওভারফ্লো বাগ বন্ধ করার প্রোডাকশন গাইড।",
      en: "Master **ISO C23 (`ISO/IEC 9899:2024`)** in the GCC 14/15 era: `nullptr`, `constexpr`, `#embed`, `typeof`/`typeof_unqual`, `<stdckdint.h>` (`ckd_add`/`ckd_mul`), `_BitInt(N)`, `unreachable()`, and first-class `bool`—replacing brittle macros and silent overflows.",
    },
    readMinutes: 20,
    difficulty: "Intermediate",
    prerequisites: ["c-preprocessor-macros-generic", "c-qualifiers-const-restrict-atomic"],
    whyItMatters: {
      bn: "অনেক ডেভেলপার এখনো ১৯৯০-এর C89/C99 অভ্যাস নিয়ে লেখে — `NULL` ম্যাক্রো (যা কখনো `0` হয়ে variadic ফাংশনে ৪-বাইট বনাম ৮-বাইট ক্র্যাশ ঘটায়!), `xxd -i` দিয়ে বাইনারি ফাইল কনভার্ট করে বিল্ড ভাঙে, কিংবা `if (a + b < a)` লিখে signed integer overflow **UB**-র ফাঁদে পড়ে যা `-O2` কম্পাইলার চুপচাপ মুছে দেয়! ISO C23 এই ঐতিহাসিক ফাঁদগুলোকে স্ট্যান্ডার্ডভাবে বন্ধ করেছে।",
      en: "Legacy C habits cause silent disasters: macro `NULL` breaking 64-bit variadic calls, fragile `xxd` asset pipelines, and UB overflow checks like `if (a + b < a)` that GCC deletes under `-O2`. ISO C23 standardizes safe, portable solutions.",
    },
    mentalModel: {
      heading: {
        bn: "পুরোনো ট্রাকের নিরাপদ রিফিট: একই ইঞ্জিন ও স্পিড, কিন্তু সিটবেল্ট আর ওভারলোড অ্যালার্ম এখন ফ্যাক্টরি-ফিটেড!",
        en: "Upgrading the Classic Chassis: Same Bare-Metal Speed, Factory-Installed Guardrails",
      },
      paragraphs: [
        {
          bn: "**টাইপ-সেফ কনস্ট্যান্ট ও ম্যাক্রো (`nullptr`, `constexpr`, `typeof_unqual`):** `nullptr` এর নিজস্ব টাইপ `nullptr_t`, তাই ভ্যারিয়াডিক ফাংশনে (`execl`) এটি কখনোই ৩২-বিট `int 0` হয়ে স্ট্যাক করাপ্ট করবে না। `constexpr` সত্যিকারের কম্পাইল-টাইম ধ্রুবক দেয় (VLA দুর্ঘটনাবশত তৈরি হওয়া আটকায়)। আর `typeof_unqual` দিয়ে `const`/`volatile` ছাড়িয়ে নিরাপদ জেনেরিক ম্যাক্রো লেখা যায়।",
          en: "**Type-safe constants & macros:** `nullptr` has dedicated type `nullptr_t`, eliminating 32-bit `0` sentinel bugs in variadic functions like `execl()`. `constexpr` enforces true compile-time constants (preventing accidental VLAs). `typeof_unqual` strips qualifiers for clean generic macros.",
        },
        {
          bn: "**Checked Arithmetic (`<stdckdint.h>`) ও `_BitInt(N)`:** `a * b` ওভারফ্লো হলে `malloc(a * b)` ছোট বাফার দিয়ে **heap overflow** ঘটায়। C23-এর `ckd_add`/`ckd_sub`/`ckd_mul` সরাসরি CPU carry/overflow flag দেখে `bool` রিটার্ন করে — কোনো UB নেই! আর `_BitInt(24)` প্রোটোকল/হার্ডওয়্যার রেজিস্টারে নির্দিষ্ট বিট-প্রিসিশন দেয়।",
          en: "**Checked arithmetic & bit-precise ints:** `ckd_add`, `ckd_sub`, and `ckd_mul` in `<stdckdint.h>` test overflow directly without triggering signed-overflow UB. `_BitInt(N)` brings arbitrary bit-width integers for packed formats and DSP/hardware logic.",
        },
        {
          bn: "**`#embed` ও `unreachable()`:** `#embed \"logo.bin\"` কোনো এক্সটার্নাল পাইথন বা `xxd` ছাড়াই বাইনারি অ্যাসেট সরাসরি কম্পাইল টাইমে `const unsigned char[]`-এ বসিয়ে দেয়। আর `unreachable()` (`<stddef.h>`) কম্পাইলারকে বলে কোন ব্রাঞ্চটি কখনোই চলতে পারবে না (কিন্তু সেখানে পৌঁছালে সেটি **UB**!)।",
          en: "**`#embed` & `unreachable()`:** `#embed` pulls binary files directly into byte arrays without external codegen tools. `unreachable()` communicates impossible control-flow paths to the optimizer—treat reaching it as strict UB!",
        },
      ],
      analogy: {
        bn: "`if (a + b < a)` চেক করা যেন গাড়ির ব্রেক ভেঙে যাওয়ার *পর* ব্রেক কাজ করছে কি না দেখা — `ckd_add(&res, a, b)` হলো আগে থেকেই ওজন-মেশিনে মেপে তোলা যাতে ব্রিজ কখনোই না ভাঙে!",
        en: "Checking `if (a + b < a)` tests whether the bridge collapsed *after* driving across. `ckd_add(&res, a, b)` weighs the truck before you step onto the span.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "GCC `-O2` চালু থাকা অবস্থায় `bool would_overflow(int a, int b) { return (a + b) < a; }` লিখে `a = INT_MAX, b = 1` পাস করলে ফাংশনটি কী রিটার্ন করবে?",
        en: "Compiled with `gcc -O2`, what does `bool would_overflow(int a, int b) { return (a + b) < a; }` return when `a = INT_MAX, b = 1`?",
      },
      answer: {
        bn: "**`false`!!** কারণ C স্ট্যান্ডার্ডে signed integer overflow হলো **Undefined Behavior (UB)**। কম্পাইলার ধরে নেয় `a + b` কখনোই ওভারফ্লো হতে পারে না (যদি `b > 0`), তাই সে পুরো চেকটিকেই `return false;` হিসেবে কনস্ট্যান্ট-ফোল্ড করে মুছে দেয়! ফিক্স: `<stdckdint.h>`-এর **`ckd_add(&res, a, b)`**।",
        en: "**`false`!!** Signed integer overflow is **UB** in C. Assuming `b > 0`, GCC optimizes `(a + b) < a` straight into `return false;`! Use C23's **`ckd_add(&res, a, b)`** instead.",
      },
    },
    visualizerId: "byte-memory",
    visualizerIntro: {
      bn: "signed overflow wrap-around, `size_t` গুণফল ট্রাঙ্কেশন ও `_BitInt(N)` বাইট লেআউট বাইট-স্তরে মিলিয়ে দেখো।",
      en: "Inspect how byte width, signedness, and wrap-around truncation behave at the bit level.",
    },
    codeExample: {
      title: {
        bn: "ISO C23: `nullptr`, `constexpr`, `ckd_mul`, `typeof_unqual` ও `unreachable()`",
        en: "ISO C23: `nullptr`, `constexpr`, `ckd_mul`, `typeof_unqual` & `unreachable()`",
      },
      description: {
        bn: "GCC 14/15 (`-std=c23` / `-std=gnu23`) দিয়ে কম্পাইলযোগ্য আধুনিক নিরাপদ C প্যাটার্ন।",
        en: "Modern, overflow-safe C23 patterns ready for GCC 14/15 (`-std=c23`).",
      },
      c: {
        code: `// Compile with: gcc -std=c23 -O2 -Wall -Wextra -Werror c23_demo.c -o c23_demo
#include <stdckdint.h>
#include <stddef.h>
#include <stdint.h>
#include <stdio.h>

constexpr size_t MAX_ELEMS = 1'000'000; // C23 constexpr + digit separator!

#define SAFE_MAX(a, b) ({ \\
    typeof_unqual(a) _a = (a); \\
    typeof_unqual(b) _b = (b); \\
    _a > _b ? _a : _b; \\
})

static size_t checked_bytes(size_t count, size_t elem_size) {
    size_t total = 0;
    if (ckd_mul(&total, count, elem_size) || count > MAX_ELEMS) {
        return 0; // Overflow caught cleanly — zero UB!
    }
    return total;
}

static void inspect_ptr(const char *msg) {
    if (msg == nullptr) {
        puts("Received nullptr safely");
        return;
    }
    puts(msg);
}

int main(void) {
    size_t bytes = checked_bytes(SIZE_MAX / 2, 4);
    printf("checked_bytes=%zu (0 means rejected)\\n", bytes);
    inspect_ptr(nullptr);
    printf("max=%d\\n", SAFE_MAX(12, 42));
    return 0;
}`,
        note: {
          bn: "নোট: `#embed \"asset.bin\"` GCC 15-এ সম্পূর্ণ সাপোর্টেড; GCC 15 ডিফল্টে `-std=gnu23` ব্যবহার করে। `ckd_mul` `<stdckdint.h>`-এ থাকে।",
          en: "GCC 15 defaults to `-std=gnu23` and includes `#embed` support; `<stdckdint.h>` ships in GCC 13/14+.",
        },
        runCmd: "gcc -std=c23 -O2 -Wall -Wextra c23_demo.c -o c23_demo && ./c23_demo",
      },
      rust: {
        code: `// Rust comparison: built-in checked_mul + Option + const
const MAX_ELEMS: usize = 1_000_000;

fn checked_bytes(count: usize, elem_size: usize) -> Option<usize> {
    if count > MAX_ELEMS { return None; }
    count.checked_mul(elem_size)
}

fn main() {
    println!("{:?}", checked_bytes(usize::MAX / 2, 4));
}`,
        note: {
          bn: "Rust শুরু থেকেই `checked_mul` ও `Option` দেয়; C23 `<stdckdint.h>` ও `nullptr` সেই নিরাপত্তা C-তে এনে দিয়েছে।",
          en: "Rust built checked arithmetic into `usize::checked_mul`; C23's `<stdckdint.h>` brings standard checked math to C.",
        },
        runCmd: "rustc -O demo.rs && ./demo",
      },
      csharp: {
        code: `// C# comparison: checked block catches overflow cleanly
try {
    int x = checked(int.MaxValue + 1);
    Console.WriteLine(x);
} catch (OverflowException) {
    Console.WriteLine("Overflow caught!");
}`,
        note: {
          bn: "C#-এ `checked(...)` রানটাইমে `OverflowException` ছোড়ে; C23 `ckd_add`/`ckd_mul` জিরো-এক্সেপশন `bool` রিটার্ন দেয়।",
          en: "C# throws `OverflowException` inside `checked`; C23 `ckd_mul` returns a lightweight `bool` without exceptions.",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "signed overflow চেক করতে কখনো `a + b < a` নয় — `ckd_add`!", en: "Always use `ckd_add`/`ckd_mul`" },
        detail: {
          bn: "`-O2`-এ signed overflow UB হওয়ায় ম্যানুয়াল চেক ডিলিট হয়ে যেতে পারে; `<stdckdint.h>` CPU ফ্ল্যাগ ব্যবহার করে।",
          en: "Optimizers erase UB-based overflow checks; `<stdckdint.h>` emits branch-clean overflow checks.",
        },
      },
      {
        title: { bn: "`execl` / variadic ফাংশনে `NULL` নয়, `(char *)NULL` বা `nullptr`", en: "Use `nullptr` for type safety" },
        detail: {
          bn: "৬৪-বিট প্ল্যাটফর্মে bare `0` ভুল করে ৩২-বিট `int` হিসেবে পাস হয়ে স্ট্যাক গার্বেজ পড়তে পারে।",
          en: "`nullptr` has pointer-compatible `nullptr_t` semantics and eliminates `NULL`-as-`0` ambiguity.",
        },
      },
      {
        title: { bn: "`unreachable()` হলো কন্ট্রাক্ট, ডিফেন্স নয়", en: "`unreachable()` is UB if hit" },
        detail: {
          bn: "অজানা ইনপুটের `default:` ব্রাঞ্চে `unreachable()` দিও না — অ্যাটাকার ওই ইনপুট পাঠালে অপ্টিমাইজার পুরো চেক উড়িয়ে দিতে পারে!",
          en: "Never put `unreachable()` on untrusted input branches — reaching it triggers arbitrary UB.",
        },
      },
    ],
    tradeoffColumns: ["C99 / C11", "C17 (Bug-fix)", "ISO C23 (GCC 15)"],
    tradeoffs: [
      {
        label: { bn: "Null sentinel", en: "Null Sentinel" },
        c: { bn: "`NULL` macro (`0` বা `(void*)0`)", en: "`NULL` macro (`0` or `(void*)0`)" },
        rust: { bn: "`NULL` macro", en: "`NULL` macro" },
        csharp: { bn: "Typed `nullptr` (`nullptr_t`)", en: "Typed `nullptr` (`nullptr_t`)" },
      },
      {
        label: { bn: "Overflow math", en: "Overflow Safety" },
        c: { bn: "Compiler builtins বা tricky preconditions", en: "Builtins or fragile manual checks" },
        rust: { bn: "Builtins (`__builtin_add_overflow`)", en: "Non-standard builtins" },
        csharp: { bn: "Standard `<stdckdint.h>` (`ckd_add`/`mul`)", en: "Standard `<stdckdint.h>`" },
      },
      {
        label: { bn: "Asset embedding", en: "Binary Assets" },
        c: { bn: "`xxd -i` / linker scripts", en: "`xxd -i` / linker scripts" },
        rust: { bn: "External build scripts", en: "External build scripts" },
        csharp: { bn: "Native `#embed \"file.bin\"`", en: "Native `#embed \"file.bin\"`" },
      },
    ],
    quiz: [
      {
        id: "c23-q1",
        question: {
          bn: "`gcc -O2`-এ `if (x + 100 < x)` (যেখানে `x` একটি `int`) লিখলে কী হবে?",
          en: "Under `gcc -O2`, what happens to `if (x + 100 < x)` where `x` is a signed `int`?",
        },
        options: [
          { bn: "ওভারফ্লো হলে `true` রিটার্ন করবে", en: "Reliably returns `true` on overflow" },
          { bn: "Signed overflow হলো UB — কম্পাইলার পুরো `if` ব্লকটিই ডেড-কোড ধরে মুছে ফেলবে!", en: "Signed overflow is UB — the optimizer may assume it never happens and delete the entire check!" },
          { bn: "রানটাইমে `SIGFPE` ক্র্যাশ করবে", en: "Raises `SIGFPE` at runtime" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "সঠিক পোর্টেবল C23 সমাধান হলো `<stdckdint.h>`-এর `ckd_add(&tmp, x, 100)`।",
          en: "Use `ckd_add(&tmp, x, 100)` from `<stdckdint.h>` for well-defined overflow detection.",
        },
      },
      {
        id: "c23-q2",
        question: {
          bn: "একজন ডেভেলপার `switch (user_role)`-এর `default:` কেসে `unreachable();` বসিয়েছে, কিন্তু JSON পার্সার থেকে `user_role = 99` চলে এল! কী ঝুঁকি তৈরি হবে?",
          en: "A developer puts C23 `unreachable();` in the `default:` branch of `switch (user_role)`, and untrusted input supplies `99`. What happens?",
        },
        options: [
          { bn: "নিরাপদে `abort()` কল করবে", en: "Safely calls `abort()`" },
          { bn: "এটি সরাসরি Undefined Behavior — অপ্টিমাইজার ধরে নিতে পারে `99` অসম্ভব এবং আগের bounds-check উড়িয়ে দিয়ে সিকিউরিটি বাইপাস ঘটাতে পারে!", en: "Executing `unreachable()` is strict UB — the optimizer may even delete prior validation checks and cause security bugs!" },
          { bn: "`errno = EINVAL` সেট হবে", en: "Sets `errno = EINVAL`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "আনট্রাস্টেড ইনপুটে সবসময় স্পষ্ট এরর রিটার্ন বা `abort()`/`assert()` রাখো — `unreachable()` কেবল গাণিতিকভাবে প্রমাণিত অসম্ভব ব্রাঞ্চের জন্য!",
          en: "Reserve `unreachable()` for mathematically impossible internal states; handle external inputs explicitly.",
        },
      },
      {
        id: "c23-q3",
        question: {
          bn: "C23-এ `constexpr int N = 16; int arr[N];` বনাম `const int N = 16; int arr[N];` — মূল পার্থক্য কী?",
          en: "In C23, how does `constexpr int N = 16; int arr[N];` differ from `const int N = 16; int arr[N];`?",
        },
        options: [
          { bn: "`const int N` এখনো C-তে true ICE নয় — তাই `arr[N]` একটি Variable Length Array (VLA) হয়ে যায় এবং ফাইল-স্কোপে বা `= {0}` ইনিশিয়ালাইজারে এরর দেয়; `constexpr` true compile-time constant!", en: "`const` in C still creates a VLA (cannot be used at file scope or with `= {0}`), whereas `constexpr` is a true constant expression" },
          { bn: "দুটো ঠিক একই", en: "They are identical" },
          { bn: "`constexpr` হিপে অ্যালোকেট হয়", en: "`constexpr` allocates on the heap" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "C-তে `const` মানে 'read-only variable', compile-time constant নয়! `constexpr` ফাইনালি C-তে টাইপ-সেফ কনস্ট্যান্ট এক্সপ্রেশন এনেছে।",
          en: "In C, `const` means read-only variable; `constexpr` finally provides typed compile-time constants without `#define`.",
        },
      },
      {
        id: "c23-q4",
        question: {
          bn: "C23-এর `typeof_unqual(x)` ম্যাক্রো লেখার সময় `typeof(x)`-এর চেয়ে ভালো কেন?",
          en: "When writing a swap/temp macro, why is C23 `typeof_unqual(x)` safer than `typeof(x)`?",
        },
        options: [
          { bn: "যদি `x` হয় `const int`, তবে `typeof(x) tmp;` টেম্প ভ্যারিয়েবলটিকেও `const` বানিয়ে ফেলে (পরে অ্যাসাইন করা যাবে না!); `typeof_unqual` `const`/`volatile` ছাড়িয়ে নেয়", en: "If `x` is `const int`, `typeof(x) tmp` is unassignable; `typeof_unqual` strips `const`/`volatile` cleanly" },
          { bn: "`typeof_unqual` পয়েন্টার মুছে ফেলে", en: "`typeof_unqual` turns pointers into ints" },
          { bn: "এটি শুধু `float`-এ কাজ করে", en: "It only works for floats" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "`const` বা `_Atomic` ভ্যারিয়েবলের কপি টেম্পোরারি ভ্যারিয়েবলে রাখতে গেলে `typeof_unqual` কোয়ালিফায়ার সরিয়ে নির্ভুলভাবে কম্পাইল করে।",
          en: "`typeof_unqual` removes `const`, `volatile`, and `_Atomic` qualifiers so temporary variables stay mutable.",
        },
      },
      {
        id: "c23-q5",
        question: {
          bn: "C23 `#embed \"cert.pem\"` ব্যবহারের সবচেয়ে বড় বিল্ড-ইঞ্জিনিয়ারিং সুবিধা কী?",
          en: "What major build-pipeline win does C23 `#embed` deliver?",
        },
        options: [
          { bn: "`xxd -i`, Python কোডজেন বা linker objcopy ছাড়াই যেকোনো OS-এ স্ট্যান্ডার্ড উপায়ে বাইনারি ডেটা `const unsigned char[]`-এ ঢোকানো যায়", en: "Embeds raw bytes portably into `const unsigned char[]` with zero external `xxd`/Python/linker scripts" },
          { bn: "এটি রানটাইমে ইন্টারনেট থেকে ফাইল ডাউনলোড করে", en: "Downloads files at runtime" },
          { bn: "ফাইলটিকে স্বয়ংক্রিয়ভাবে zlib কম্প্রেস করে", en: "Automatically zlib-compresses assets" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "ফাইল বদলালেই কম্পাইলার স্বয়ংক্রিয়ভাবে রিবিল্ড করে — এক্সটার্নাল অ্যাসেট জেনারেটর স্ক্রিপ্টের রক্ষণাবেক্ষণ লাগে না।",
          en: "`#embed` integrates binary assets directly into C preprocessing with zero external tooling.",
        },
      },
    ],
    furtherReading: [
      {
        title: "GCC 15 Release Notes (Default `-std=gnu23` & `#embed`)",
        author: "GNU Project",
        section: { bn: "অফিশিয়াল GCC C23 ফিচার ও ডিফল্ট ডায়ালেক্ট", en: "Official GCC C23 dialect & `#embed` status" },
        isFree: true,
        url: "https://gcc.gnu.org/onlinedocs/gcc/",
      },
      {
        title: "Modern C (3rd Edition — C23)",
        author: "Jens Gustedt",
        section: { bn: "C23 `nullptr`, `constexpr`, checked ints (Free online PDF)", en: "C23 `nullptr`, `constexpr`, checked arithmetic" },
        isFree: true,
        url: "https://gustedt.gitlabpages.inria.fr/modern-c/",
      },
      {
        title: "Beej's Guide to C Programming",
        author: "Brian Hall (Local EBooks Vault — 332 pp)",
        section: { bn: "Types, pointers & preprocessor foundations", en: "Types, pointers & preprocessor foundations" },
        isFree: true,
        url: "https://beej.us/guide/bgc/",
      },
      {
        title: "UndefinedBehaviorSanitizer (UBSan)",
        author: "Clang/LLVM Docs",
        section: { bn: "`-fsanitize=undefined` দিয়ে signed overflow ও UB ধরা", en: "Catching signed overflow & UB via `-fsanitize=undefined`" },
        isFree: true,
        url: "https://clang.llvm.org/docs/UndefinedBehaviorSanitizer.html",
      },
    ],
    deepChapter: {
      primer: {
        title: { bn: "C23 বোঝার ৪টি মূল শব্দ", en: "4 Core C23 Terms" },
        intro: { bn: "পুরোনো C89 থেকে আধুনিক C23-এ আসতে এই ৪টি পরিভাষা জানলেই যথেষ্ট।", en: "These four primitives replace decades of fragile C macros." },
        terms: [
          { term: "nullptr_t", meaning: { bn: "C23-এর ডেডিকেটেড নাল পয়েন্টার টাইপ — কখনো `int 0` হয় না।", en: "Dedicated type of `nullptr`, preventing `0`-as-`int` ambiguity." } },
          { term: "ckd_add / ckd_mul", meaning: { bn: "`<stdckdint.h>`-এর ওভারফ্লো-চেকড ম্যাথ ম্যাক্রো যা UB ছাড়াই `bool` দেয়।", en: "Standard overflow-checked integer arithmetic returning `bool`." } },
          { term: "typeof_unqual", meaning: { bn: "`const`/`volatile` ছাড়িয়ে এক্সপ্রেশনের আসল টাইপ বের করে।", en: "Yields the unqualified type of an expression." } },
          { term: "#embed", meaning: { bn: "বাইনারি ফাইলকে সরাসরি কম্পাইল-টাইমে বাইট অ্যারেতে ঢোকানোর ডিরেক্টিভ।", en: "Preprocessor directive inserting raw binary bytes into source." } },
        ],
      },
      naiveExample: {
        heading: { bn: "ভুল কোড: `malloc(count * size)` ওভারফ্লো + `a + b < a` UB চেক", en: "Broken Code: `malloc(count * size)` Overflow + UB Check" },
        intro: { bn: "অ্যাটাকার `count = 0x40000001, size = 4` পাঠালে ৩২-বিট গুণফল র‍্যাপ হয়ে মাত্র **`4` বাইট** হিপ অ্যালোকেট হয় — এরপর বিশাল Heap Buffer Overflow!", en: "An attacker passes `count = 0x40000001, size = 4`, wrapping to **`4` bytes** and unlocking remote code execution!" },
        lang: "c",
        code: `void *alloc_items(size_t count, size_t size) {
    // Broken: wraps silently on overflow!
    return malloc(count * size);
}`,
        output: `alloc_items(0x40000001, 4) -> allocated only 4 bytes on 32-bit!
Heap buffer overflow on first write!`,
        whyItFailed: [
          { bn: "`count * size` ওভারফ্লো চেক না করায় `malloc` অতি ক্ষুদ্র বাফার রিটার্ন করে।", en: "Unchecked multiplication wraps to a tiny size before `malloc` sees it." },
          { bn: "মাল্টিপ্লিকেশন ওভারফ্লো-র বদলে POSIX `reallocarray` বা C23 `ckd_mul` ব্যবহার করা উচিত।", en: "Use C23 `ckd_mul` or POSIX.1-2024 `reallocarray`." },
        ],
      },
      microSteps: [
        {
          stepTitle: { bn: "ধাপ ১: `ckd_mul` দিয়ে ওভারফ্লো আটকাও", en: "Step 1: Guard With `ckd_mul`" },
          explain: { bn: "কোনো UB ছাড়াই গুণফল ওভারফ্লো হলে সাথে সাথে `nullptr` ফেরত দাও।", en: "Reject overflowing dimensions before calling `malloc`." },
          lang: "c",
          code: `void *alloc_items_safe(size_t count, size_t size) {
    size_t total = 0;
    if (ckd_mul(&total, count, size)) return nullptr;
    return malloc(total);
}`,
          output: `alloc_items_safe(SIZE_MAX, 4) -> returned nullptr cleanly!`,
          breakdown: [{ bn: "একই প্যাটার্নে POSIX.1-2024-এর `reallocarray(nullptr, count, size)`-ও সরাসরি কাজ করে।", en: "On POSIX.1-2024, `reallocarray(nullptr, count, size)` bundles this check automatically." }],
        },
      ],
      traps: [
        {
          title: { bn: "Trap 1: `const int N` কে ফাইল-স্কোপ অ্যারে সাইজ ভাবা", en: "Trap 1: Treating `const int N` as a Constant Expression" },
          severity: "compile-error",
          lang: "c",
          incorrectCode: `const int BUF = 64;
static char g_buf[BUF]; // Error: variably modified type at file scope!`,
          errorOutput: `error: variably modified 'g_buf' at file scope`,
          correctCode: `constexpr int BUF = 64;
static char g_buf[BUF]; // Valid ISO C23!`,
          explanation: { bn: "C-তে `const` মানে read-only variable; `constexpr` হলেই সেটি compile-time array bound হতে পারে।", en: "Use C23 `constexpr` for compile-time array bounds without resorting to `#define`." },
        },
        {
          title: { bn: "Trap 2: `-O2` ও `unreachable()` অন আনট্রাস্টেড ইনপুট", en: "Trap 2: `unreachable()` on Untrusted Input" },
          severity: "security",
          lang: "c",
          incorrectCode: `switch (packet_type) {
    case 1: handle_ping(); break;
    case 2: handle_data(); break;
    default: unreachable(); // UB if attacker sends packet_type=99!
}`,
          errorOutput: `Silent security bypass: compiler assumed packet_type is always 1 or 2!`,
          correctCode: `switch (packet_type) {
    case 1: handle_ping(); break;
    case 2: handle_data(); break;
    default: return -EINVAL; // Validate untrusted input explicitly!
}`,
          explanation: { bn: "`unreachable()` কেবল ইনভ্যারিয়েন্ট-প্রমাণিত ইন্টারনাল কেসের জন্য; নেটওয়ার্ক/ফাইল ইনপুটে কখনোই নয়।", en: "Never pass untrusted input into `unreachable()`; always return a clean error." },
        },
        {
          title: { bn: "Trap 3: `execl` ভ্যারিয়াডিক কলে bare `0` পাঠানো", en: "Trap 3: Bare `0` Sentinel in Variadic `execl`" },
          severity: "crash",
          lang: "c",
          incorrectCode: `execl("/bin/ls", "ls", "-l", 0); // 32-bit int on 64-bit ABI!`,
          errorOutput: `warning: missing sentinel in function call [-Wformat=]`,
          correctCode: `execl("/bin/ls", "ls", "-l", nullptr); // C23 typed null sentinel!`,
          explanation: { bn: "৬৪-বিটে ভ্যারিয়াডিক আর্গুমেন্টে `0` শুধু নিচের ৩২ বিট ক্লিয়ার করে — উপরের ৩২ বিট গার্বেজ থেকে ক্র্যাশ ঘটায়!", en: "`nullptr` (or `(char *)NULL` pre-C23) guarantees a full 64-bit pointer sentinel." },
        },
      ],
      advancedDive: {
        heading: { bn: "Mid / Senior / Staff+ ইন্টারভিউ Follow-Up Probes", en: "Mid / Senior / Staff+ Interview Follow-Up Probes" },
        intro: { bn: "সিস্টেমস ইন্টারভিউয়ের সবচেয়ে কঠিন C23/UB প্রশ্নগুলো:", en: "High-signal C23 & UB interview probes:" },
        blocks: [
          {
            title: { bn: "Mid Probe: `calloc(n, sz)` বনাম `malloc(n * sz)`", en: "Mid Probe: `calloc` vs `malloc(n * sz)`" },
            body: { bn: "`calloc` ইন্টারনালি overflow চেক করে এবং বড় অ্যালোকেশনে OS zero-page (demand paging) ব্যবহার করতে পারে — কিন্তু `realloc`-এ `n * sz` গুণ করলে অবশ্যই `ckd_mul` বা `reallocarray` লাগবে!", en: "`calloc` checks multiplication overflow and may return zeroed OS pages lazily; pair resizes with `ckd_mul` or `reallocarray`." },
          },
          {
            title: { bn: "Senior Probe: C23 `typeof_unqual` + `_Generic` Safe Macros", en: "Senior Probe: Eliminating Double Evaluation" },
            body: { bn: "নাইভ `#define MAX(a,b) ((a)>(b)?(a):(b))` ম্যাক্রোতে `MAX(i++, j++)` দিলে `i` দুবার বাড়ে — `typeof_unqual` দিয়ে এক-বার মূল্যায়ন করে ও `const` ছাড়িয়ে নিরাপদ ম্যাক্রো লেখো (অথবা `static inline` ফাংশন দাও)।", en: "Prefer `static inline` functions when types are fixed, or `typeof_unqual` statement expressions to evaluate arguments strictly once." },
          },
          {
            title: { bn: "Staff+ Probe: `#embed` বনাম Memory-Mapped Assets (`mmap`)", en: "Staff+ Probe: `#embed` Limits at Scale" },
            body: { bn: "ছোট config/key/table (< ১–২ MB)-এ `#embed` দুর্দান্ত; কিন্তু ৫০০ MB মডেল/ডেটাসেট `#embed` করলে কম্পাইল টাইম ও বাইনারি RSS বিস্ফোরণ ঘটবে — বড় ডেটায় `mmap` + read-only ফাইল ব্যবহার করো।", en: "Use `#embed` for compact tables/certs; for tens/hundreds of MB, keep assets external and `mmap` them read-only." },
          },
        ],
        checklist: [
          { bn: "নতুন C প্রজেক্টে `-std=c23 -Wall -Wextra -Werror -fsanitize=undefined` দিয়ে টেস্ট করো।", en: "Compile tests with `-std=c23 -Wall -Wextra -Werror -fsanitize=undefined`." },
          { bn: "সব `a * b` অ্যালোকেশনে `ckd_mul` বা `reallocarray` ব্যবহার করো।", en: "Guard every allocation multiplication with `ckd_mul` or `reallocarray`." },
          { bn: "ভ্যারিয়াডিক sentinel-এ `0` নয়, `nullptr` দাও।", en: "Pass `nullptr` instead of bare `0` to variadic APIs." },
        ],
      },
      practicePrompt: {
        title: { bn: "প্র্যাকটিস: C23 Checked Buffer Helper", en: "Practice: C23 Overflow-Safe Array Buffer" },
        prompt: {
          bn: "`ckd_mul` ও `nullptr` ব্যবহার করে একটি `safe_grow(void *p, size_t n, size_t sz)` ফাংশন লেখো যা ওভারফ্লোতে পুরোনো পয়েন্টার লিক না করে `nullptr` ফেরত দেয়।",
          en: "Implement `safe_grow(void *p, size_t n, size_t sz)` using `ckd_mul` and `nullptr` so both overflow and OOM leave the caller's original pointer intact.",
        },
        hint: {
          bn: "কখনোই `p = realloc(p, ...)` সরাসরি লিখবে না — `tmp` ভ্যারিয়েবলে রাখো।",
          en: "Store the `realloc` result in a temporary pointer before overwriting `p`.",
        },
        lang: "c",
        sampleSolution: `#include <stdckdint.h>
#include <stdlib.h>

void *safe_grow(void *p, size_t n, size_t sz) {
    size_t bytes = 0;
    if (ckd_mul(&bytes, n, sz)) return nullptr;
    return realloc(p, bytes); // Caller keeps original 'p' if nullptr!
}`,
        variationTwists: [
          { title: { bn: "Twist 1: Zero-Size Edge Case", en: "Twist 1: `n == 0` Portability" }, prompt: { bn: "`n == 0 || sz == 0` হলে C23-এ `realloc(p, 0)`-এর আচরণ UB — এটি শুরুতেই স্পষ্টভাবে `free(p); return nullptr;` করে দাও।", en: "In C23, `realloc(p, 0)` is undefined behavior — guard zero-size explicitly." } },
          { title: { bn: "Twist 2: Compile With UBSan", en: "Twist 2: Verify Under UBSan" }, prompt: { bn: "`-fsanitize=address,undefined` দিয়ে `SIZE_MAX` ও `0` ইনপুট টেস্ট করো।", en: "Run boundary tests under `-fsanitize=address,undefined`." } },
        ],
      },
      nextBridge: {
        text: {
          bn: "C23-এর আধুনিক ল্যাঙ্গুয়েজ সেফটি এখন হাতে! এবার দেখি OS-লেভেলে **POSIX.1-2024 (Issue 8)** কীভাবে FD leak race, `strcpy` ও partial I/O বাগ বন্ধ করে।",
          en: "With C23 language guardrails ready, let's upgrade your OS boundary with **POSIX.1-2024 (Issue 8)** APIs!",
        },
        nextSlug: "posix-2024-modern-apis-safety",
        nextTitle: { bn: "POSIX.1-2024 মডার্ন API", en: "POSIX.1-2024 Modern APIs" },
      },
    },
  },

  // =========================================================================
  // NEW LESSON 39: POSIX.1-2024 (Issue 8) Modern APIs & Fork-Exec/I/O Safety
  // =========================================================================
  {
    slug: "posix-2024-modern-apis-safety",
    stageId: 2,
    order: 39,
    cCurriculumTier: 4,
    codeMode: "c-only",
    title: {
      bn: "POSIX.1-2024 (Issue 8): `pipe2`, `dup3`, `SOCK_CLOEXEC`, `reallocarray` ও Partial I/O",
      en: "POSIX.1-2024 (Issue 8): `pipe2`, `dup3`, `SOCK_CLOEXEC`, `reallocarray` & Partial I/O",
    },
    shortTitle: {
      bn: "POSIX.1-2024 সেফটি",
      en: "POSIX.1-2024 APIs",
    },
    summary: {
      bn: "১৭ বছর পর আসা **POSIX.1-2024 (`9799919799`)**-এর সবচেয়ে গুরুত্বপূর্ণ আপডেটসমূহ: `strlcpy`/`strlcat`, `reallocarray`, অ্যাটমিক `pipe2`/`dup3`/`SOCK_CLOEXEC` (মাল্টি-থ্রেডেড `fork`/`exec` FD leak race ধ্বংস!), `openat` ও নিখুঁত `read_all`/`write_all` + `EINTR` লুপ।",
      en: "Master **POSIX.1-2024 (`Issue 8`)** safety upgrades: `strlcpy`/`strlcat`, `reallocarray`, atomic `pipe2`/`dup3`/`SOCK_CLOEXEC` (killing multithreaded `fork`/`exec` FD-leak races), `openat`, and bulletproof `read_all`/`write_all` + `EINTR` loops.",
    },
    readMinutes: 22,
    difficulty: "Advanced",
    prerequisites: ["c-posix-file-descriptors", "c-process-fork-exec-signals"],
    whyItMatters: {
      bn: "পুরোনো `pipe()` + `fcntl(fd, F_SETFD, FD_CLOEXEC)` দুটি আলাদা syscall! মাল্টি-থ্রেডেড সার্ভারে ঠিক ওই দুই লাইনের মাঝে অন্য একটি থ্রেড `fork()`+`exec()` চালালে প্রাইভেট ডেটাবেস সকেট বা TLS কী-ফাইল ডেসক্রিপ্টর চাইল্ড প্রসেসে লিক হয়ে যায়! POSIX.1-2024 অবশেষে BSD/Linux-এর অ্যাটমিক ফ্ল্যাগ ও সেফ API-গুলোকে বিশ্বমানের স্ট্যান্ডার্ড করেছে।",
      en: "Calling `pipe()` then `fcntl(FD_CLOEXEC)` leaves a fatal multithreaded race window: a sibling thread calling `fork()+exec()` leaks your secret DB socket or log FD into child processes! POSIX.1-2024 standardizes the atomic fixes everywhere.",
    },
    mentalModel: {
      heading: {
        bn: "একই তালা-লাগানো খাম: চিঠি বানিয়ে তারপর সিল করার বদলে সিল করাই থাকুক জন্ম থেকেই!",
        en: "Born Sealed: Set `O_CLOEXEC` & `O_NONBLOCK` Atomically Inside the Kernel Call",
      },
      paragraphs: [
        {
          bn: "**Atomic FD Creation (`pipe2`, `dup3`, `SOCK_CLOEXEC`, `O_CLOEXEC`):** পুরোনো API-তে আগে FD তৈরি হয়, তারপর `fcntl` দিয়ে `FD_CLOEXEC` বসানো হয় — মাঝখানে রেস কন্ডিশন! নতুন `pipe2(fds, O_CLOEXEC)`, `dup3(old, new, O_CLOEXEC)`, `socket(..., SOCK_CLOEXEC)` এবং `open(..., O_CLOEXEC)` কার্নেলের ভেতরেই একটি অ্যাটমিক স্টেপে ফ্ল্যাগ বসিয়ে দেয়।",
          en: "**Atomic FD flags:** Never rely on post-hoc `fcntl(FD_CLOEXEC)` in multithreaded processes. `pipe2`, `dup3`, `SOCK_CLOEXEC`, and `O_CLOEXEC` mark descriptors close-on-exec inside the kernel atomically.",
        },
        {
          bn: "**Memory & String Safety (`reallocarray`, `strlcpy`, `strlcat`):** `realloc(p, n * sz)` ওভারফ্লো করে হিপ ভাঙে; `reallocarray(p, n, sz)` গুণফল চেক করে `ENOMEM` দেয়। `strncpy` NUL-ট্যার্মিনেটর মিস করে; `strlcpy`/`strlcat` সর্বদা NUL-টার্মিনেটেড রাখে (যদি `dstsize > 0`) এবং ট্রাঙ্কেশন ধরার জন্য পুরো সোর্স দৈর্ঘ্য রিটার্ন করে।",
          en: "**Safe memory & strings:** `reallocarray` stops multiplication overflows cleanly (`ENOMEM`). `strlcpy`/`strlcat` always NUL-terminate when `dstsize > 0` and return total length so truncation checks stay trivial (`>= dstsize`).",
        },
        {
          bn: "**Partial `read`/`write` ও `EINTR` সত্য:** `write(fd, buf, 10000)` সফল হয়েও মাত্র `4096` বাইট লিখে ফিরতে পারে, কিংবা সিগন্যাল এলে `-1` + `errno == EINTR` দিতে পারে! তাই প্রোডাকশন কোডে প্রতিটি স্ট্রিম I/O অবশ্যই একটি লুপে চালানো বাধ্যতামূলক।",
          en: "**Partial I/O & `EINTR`:** `read()`/`write()` on pipes and sockets routinely transfer fewer bytes than requested or return `-1` with `EINTR` on signal delivery. Loop until done or EOF.",
        },
      ],
      analogy: {
        bn: "বাসা থেকে বেরিয়ে তারপর দরজার তালা খুঁজতে গেলে চোর মাঝখানেই ঢুকে পড়বে! `O_CLOEXEC`/`SOCK_CLOEXEC` মানেই দরজা বন্ধ হওয়ার সাথে সাথেই অটো-লক।",
        en: "Locking the door two seconds *after* stepping into a busy hallway leaves a gap. `O_CLOEXEC` locks the descriptor the instant it is born.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "`char dst[8]; size_t n = strlcpy(dst, \"hello_world\", sizeof(dst));` চালানোর পর `dst` এবং `n`-এর মান কী হবে?",
        en: "After `char dst[8]; size_t n = strlcpy(dst, \"hello_world\", sizeof(dst));`, what are `dst` and `n`?",
      },
      answer: {
        bn: "`dst` = `\"hello_w\"` (সর্বদা `\\0` টার্মিনেটেড!), এবং `n` = **`11`** (সোর্সের আসল দৈর্ঘ্য, যা `>= sizeof(dst)` দেখে সাথে সাথেই ট্রাঙ্কেশন শনাক্ত করা যায়!)।",
        en: "`dst` is `\"hello_w\"` (guaranteed NUL-terminated!), and `n` is **`11`** (the full source length)—so `if (n >= sizeof(dst))` immediately detects truncation!",
      },
    },
    visualizerId: "process-fork-tree",
    visualizerIntro: {
      bn: "প্যারেন্ট থ্রেড `fork()` ও `exec()` করার সময় কোন FDগুলো চাইল্ডে লিক হয় এবং `O_CLOEXEC` কীভাবে সেগুলোকে অটো-বন্ধ করে তা ট্রেস করো।",
      en: "Trace which open file descriptors inherit across `fork()`/`exec()` and how `O_CLOEXEC` seals them automatically.",
    },
    codeExample: {
      title: {
        bn: "POSIX.1-2024: Atomic `pipe2`, `reallocarray`, `strlcpy` ও `write_all` লুপ",
        en: "POSIX.1-2024: Atomic `pipe2`, `reallocarray`, `strlcpy` & `write_all` Loop",
      },
      description: {
        bn: "রিসোর্স লিক ও সিগন্যাল ইন্টারাপশন-প্রুফ সিস্টেম কোডের স্ট্যান্ডার্ড বিল্ডিং ব্লক।",
        en: "Leak-free, signal-safe building blocks conforming to POSIX.1-2024 (Issue 8).",
      },
      c: {
        code: `#define _GNU_SOURCE
#include <errno.h>
#include <fcntl.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>

// Bulletproof loop handling partial writes AND EINTR!
static ssize_t write_all(int fd, const void *buf, size_t len) {
    const unsigned char *p = (const unsigned char *)buf;
    size_t sent = 0;
    while (sent < len) {
        ssize_t w = write(fd, p + sent, len - sent);
        if (w < 0) {
            if (errno == EINTR) continue; // Interrupted by signal — retry!
            return -1;
        }
        sent += (size_t)w;
    }
    return (ssize_t)sent;
}

int main(void) {
    int fds[2];
    if (pipe2(fds, O_CLOEXEC) != 0) { perror("pipe2"); return 1; }

    char msg[16];
    if (strlcpy(msg, "posix2024", sizeof(msg)) >= sizeof(msg)) {
        fprintf(stderr, "Truncated!\\n");
    }

    int *arr = reallocarray(NULL, 1024, sizeof(int));
    if (!arr) { perror("reallocarray"); close(fds[0]); close(fds[1]); return 1; }

    write_all(fds[1], msg, strlen(msg));
    close(fds[1]);

    char out[16] = {0};
    ssize_t r = read(fds[0], out, sizeof(out) - 1);
    printf("Read %zd bytes: %s\\n", r, out);

    close(fds[0]);
    free(arr);
    return 0;
}`,
        note: {
          bn: "Linux glibc 2.38+ ও musl-এ `strlcpy`/`reallocarray` সাপোর্টেড; `pipe2(fds, O_CLOEXEC)` মাল্টি-থ্রেডেড `fork` রেস সম্পূর্ণ দূর করে।",
          en: "Available on modern Linux (glibc 2.38+/musl), BSDs, and all POSIX.1-2024 compliant systems.",
        },
        runCmd: "gcc -O2 -Wall -Wextra posix24.c -o posix24 && ./posix24",
      },
      rust: {
        code: `// Rust comparison: std::io::Write::write_all + default CLOEXEC!
use std::io::Write;
fn main() -> std::io::Result<()> {
    let mut out = std::io::stdout();
    out.write_all(b"Rust sets O_CLOEXEC by default and loops on EINTR!\\n")
}`,
        note: {
          bn: "Rust `std` ডিফল্টেই সব ফাইল/সকেটে `O_CLOEXEC` সেট করে এবং `write_all` নিজেই partial write ও `EINTR` রিট্রাই করে।",
          en: "Rust's `std` defaults to `O_CLOEXEC` everywhere and handles `EINTR`/short writes inside `write_all`.",
        },
        runCmd: "rustc posix24.rs && ./posix24",
      },
      csharp: {
        code: `// C# comparison: SafeFileHandle wraps POSIX FDs with CLOEXEC & short-write loops
using var ms = new MemoryStream();
byte[] data = "Managed runtime loops short writes safely"u8.ToArray();
await ms.WriteAsync(data);`,
        note: {
          bn: ".NET PAL Linux-এ ইন্টারনালি `O_CLOEXEC` ও `EINTR` রিট্রাই হ্যান্ডেল করে — C/POSIX-এ তোমাকে নিজের হাতে তা নিশ্চিত করতে হয়!",
          en: "The .NET runtime loops short writes and sets `O_CLOEXEC` internally—in C you own that contract explicitly.",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "মাল্টি-থ্রেডেড অ্যাপে `pipe()` নয় — `pipe2(..., O_CLOEXEC)`", en: "Prefer atomic `CLOEXEC` APIs" },
        detail: {
          bn: "`dup3`, `pipe2`, `SOCK_CLOEXEC` ও `open(..., O_CLOEXEC)` থ্রেড-রেস FD লিক সম্পূর্ণ নির্মূল করে।",
          en: "Eliminate the `create → fcntl` race window across `fork`/`exec`.",
        },
      },
      {
        title: { bn: "কখনোই `read`/`write`-কে একবারে শেষ হবে ধরে নিও না", en: "Always loop partial I/O & `EINTR`" },
        detail: {
          bn: "পাইপ/সকেটে short read/write ও `EINTR` স্বাভাবিক — `write_all`/`read_exact` হেল্পার সবসময় ব্যবহার করো।",
          en: "Wrap stream syscalls in loops that retry `EINTR` and advance byte offsets.",
        },
      },
      {
        title: { bn: "`strlcpy` রিটার্ন চেক না করলে সাইলেন্ট ট্রাঙ্কেশন থেকে যায়", en: "Check `strlcpy` truncation return" },
        detail: {
          bn: "`if (strlcpy(dst, src, sz) >= sz)` চেক করো — যেমন পাসওয়ার্ড/পাথ কেটে যাওয়া মারাত্মক বাগ!",
          en: "Always check `>= dstsize` so silently truncated paths or tokens fail safely.",
        },
      },
    ],
    tradeoffColumns: ["POSIX.1-2017 (Legacy)", "POSIX.1-2024 (Issue 8)", "Linux-Specific Extra"],
    tradeoffs: [
      {
        label: { bn: "Pipe/Dup flags", en: "Atomic Pipe/Dup" },
        c: { bn: "`pipe()` + `fcntl()` (RACE!)", en: "`pipe()` + `fcntl()` (race)" },
        rust: { bn: "`pipe2()`, `dup3()`, `SOCK_CLOEXEC`", en: "`pipe2()`, `dup3()`, `SOCK_CLOEXEC`" },
        csharp: { bn: "`accept4()`, `epoll_create1(EPOLL_CLOEXEC)`", en: "`accept4()`, `epoll_create1`" },
      },
      {
        label: { bn: "Array realloc", en: "Overflow Realloc" },
        c: { bn: "ম্যানুয়াল চেক + `realloc`", en: "Manual check + `realloc`" },
        rust: { bn: "Standard `reallocarray()`", en: "Standard `reallocarray()`" },
        csharp: { bn: "C23 `ckd_mul` + `realloc`" , en: "C23 `ckd_mul` + `realloc`" },
      },
      {
        label: { bn: "String copy", en: "Safe String Copy" },
        c: { bn: "`strncpy` (no NUL guarantee!)", en: "`strncpy` (error-prone)" },
        rust: { bn: "Standard `strlcpy` / `strlcat`", en: "Standard `strlcpy` / `strlcat`" },
        csharp: { bn: "`snprintf` truncation check", en: "`snprintf` truncation check" },
      },
    ],
    quiz: [
      {
        id: "posix24-q1",
        question: {
          bn: "মাল্টি-থ্রেডেড ওয়েব সার্ভারে `pipe(fds)`-এর ঠিক পরের লাইনে `fcntl(fds[0], F_SETFD, FD_CLOEXEC)` লিখলেও চাইল্ড প্রসেসে FD লিক হতে পারে কেন?",
          en: "In a multithreaded server, why can `pipe(fds); fcntl(fds[0], F_SETFD, FD_CLOEXEC);` still leak FDs into a child process?",
        },
        options: [
          { bn: "দুটো আলাদা syscall-এর মাঝে অন্য থ্রেড `fork()`+`exec()` চালালে `FD_CLOEXEC` বসার আগেই চাইল্ড FD-টি উত্তরাধিকার সূত্রে পেয়ে যায়!", en: "A race window exists between `pipe()` and `fcntl()` — another thread calling `fork()+exec()` inherits the unsealed FD!" },
          { bn: "`fcntl` কেবল ডিস্ক ফাইলে কাজ করে", en: "`fcntl` ignores pipes" },
          { bn: "`FD_CLOEXEC` `fork()`-এর সময় বন্ধ করে", en: "`FD_CLOEXEC` closes before `exec`" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "POSIX.1-2024 `pipe2(fds, O_CLOEXEC)` একটি অ্যাটমিক কার্নেল কলেই ফ্ল্যাগটি বসিয়ে দেয় — কোনো রেস উইন্ডো থাকে না!",
          en: "Use atomic `pipe2(fds, O_CLOEXEC)` (and `dup3`, `SOCK_CLOEXEC`, `O_CLOEXEC`) to eliminate the race window.",
        },
      },
      {
        id: "posix24-q2",
        question: {
          bn: "একটি সিগন্যাল আসার কারণে `write(fd, buf, 4096)` যদি `-1` রিটার্ন করে এবং `errno == EINTR` হয়, সঠিক আচরণ কী?",
          en: "If `write(fd, buf, 4096)` returns `-1` with `errno == EINTR`, what should a production helper do?",
        },
        options: [
          { bn: "তাৎক্ষণিক fatal error দিয়ে প্রসেস বন্ধ করো", en: "Abort immediately" },
          { bn: "কোনো বাইট লেখা হয়নি জেনে লুপে `continue` করে আবার `write()` রিট্রাই করো", en: "Retry the `write()` inside your loop (`continue`)" },
          { bn: "`fd` ক্লোজ করে ফেলে দাও", en: "Close `fd` and skip the data" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`EINTR` মানে সিগন্যালের কারণে syscall ইন্টারাপ্ট হয়েছে (স্থায়ী এরর নয়)। তবে কিছু বাইট লেখা হয়ে থাকলে পজিটিভ সংখ্যা (partial write) রিটার্ন করে!",
          en: "`EINTR` means interrupted before transferring bytes—simply retry in the loop.",
        },
      },
      {
        id: "posix24-q3",
        question: {
          bn: "`realloc(ptr, count * size)`-এর তুলনায় POSIX.1-2024 `reallocarray(ptr, count, size)` কী নিরাপত্তা দেয়?",
          en: "What security bug does POSIX.1-2024 `reallocarray(ptr, count, size)` eliminate compared to `realloc(ptr, count * size)`?",
        },
        options: [
          { bn: "`count * size` ইন্টিজার ওভারফ্লো হলে ছোট বাফার না দিয়ে `NULL` + `errno = ENOMEM` ফেরত দেয়", en: "It detects `count * size` multiplication overflow and returns `NULL` (`ENOMEM`) instead of allocating a tiny buffer" },
          { bn: "পুরোনো `ptr` ব্যর্থ হলে অটোমেটিক `free` করে দেয়", en: "It frees `ptr` on failure automatically" },
          { bn: "নতুন মেমোরি শূন্য করে দেয়", en: "It zero-initializes all new memory" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "উল্লেখ্য: `reallocarray` ব্যর্থ হলেও পুরোনো `ptr` ভ্যালিড থাকে (লস এড়াতে `tmp` পয়েন্টার ব্যবহার করো) এবং এটি নতুন মেমোরি শূন্য করে না!",
          en: "`reallocarray` catches overflow cleanly, leaves `ptr` intact on failure, and does NOT zero new bytes.",
        },
      },
      {
        id: "posix24-q4",
        question: {
          bn: "`dup2(oldfd, newfd)` এবং `dup3(oldfd, newfd, O_CLOEXEC)`-এর মাঝে আরেকটি সূক্ষ্ম পার্থক্য কী?",
          en: "Besides supporting `O_CLOEXEC`, what subtle edge case differs between `dup2(fd, fd)` and `dup3(fd, fd, flags)`?",
        },
        options: [
          { bn: "`oldfd == newfd` হলে `dup2` চুপচাপ সফল হয়, কিন্তু `dup3` স্পষ্টভাবে `-1` ও `errno = EINVAL` দেয়!", en: "When `oldfd == newfd`, `dup2` succeeds as a no-op, whereas `dup3` fails explicitly with `EINVAL`" },
          { bn: "`dup3` কেবল সকেটে কাজ করে", en: "`dup3` only works on sockets" },
          { bn: "কোনো পার্থক্য নেই", en: "No difference" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "আসল কোডে `dup3(fd, fd, O_CLOEXEC)` দিলে `EINVAL` খাবে — তাই আগে `if (oldfd != newfd)` চেক করা জরুরি।",
          en: "Always guard `if (oldfd != newfd)` before calling `dup3`, since equal descriptors return `EINVAL`.",
        },
      },
      {
        id: "posix24-q5",
        question: {
          bn: "একটি TCP সার্ভার যদি ক্লায়েন্ট হুট করে কানেকশন কেটে দেওয়ার পর `write()` কল করে, এবং `SIGPIPE` ইগনোর করা না থাকে — কী ঘটবে?",
          en: "If a TCP server calls `write()` to a peer that closed its socket and `SIGPIPE` is not ignored, what happens?",
        },
        options: [
          { bn: "শুধু `errno = EPIPE` ফিরে আসে", en: "Quietly returns `-1` with `EPIPE`" },
          { bn: "কার্নেল `SIGPIPE` পাঠিয়ে **পুরো সার্ভার প্রসেসটিকেই** মেরে ফেলে!", en: "The default `SIGPIPE` action **kills the entire server process**!" },
          { bn: "সকেট অটো-রিকানেক্ট হয়", en: "The socket auto-reconnects" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "প্রতিটি নেটওয়ার্ক সার্ভারে `signal(SIGPIPE, SIG_IGN)` (অথবা `send(..., MSG_NOSIGNAL)`) দিয়ে `EPIPE` সাধারণ এরর হিসেবে হ্যান্ডেল করো!",
          en: "Use `MSG_NOSIGNAL` on `send()` or ignore `SIGPIPE` at startup so one dropped client can never kill your daemon.",
        },
      },
    ],
    furtherReading: [
      {
        title: "POSIX.1-2024 (Issue 8) — The Open Group Base Specifications",
        author: "The Open Group / IEEE",
        section: { bn: "অফিশিয়াল স্ট্যান্ডার্ড (`strlcpy`, `reallocarray`, `pipe2`, `dup3`, `SOCK_CLOEXEC`)", en: "Official POSIX.1-2024 specification portal" },
        isFree: true,
        url: "https://pubs.opengroup.org/onlinepubs/9799919799/",
      },
      {
        title: "read(2) — Linux Manual Page",
        author: "man7.org",
        section: { bn: "Partial reads, `EAGAIN` ও `EINTR` সিম্যান্টিকস", en: "Partial reads, `EAGAIN` & `EINTR` semantics" },
        isFree: true,
        url: "https://man7.org/linux/man-pages/man2/read.2.html",
      },
      {
        title: "open(2) — Linux Manual Page",
        author: "man7.org",
        section: { bn: "`openat`, `O_CLOEXEC`, `O_NOFOLLOW` TOCTOU প্রতিরোধ", en: "`openat`, `O_CLOEXEC` & `O_NOFOLLOW` defense" },
        isFree: true,
        url: "https://man7.org/linux/man-pages/man2/open.2.html",
      },
      {
        title: "Advanced Programming in the UNIX Environment, 3e (APUE)",
        author: "W. Richard Stevens & Stephen A. Rago (Local EBooks Vault)",
        section: { bn: "File I/O, `fork`/`exec`, Pipes & Signals (1034 pp)", en: "File I/O, `fork`/`exec`, pipes & signals (1034 pp)" },
        isFree: false,
      },
    ],
    deepChapter: {
      primer: {
        title: { bn: "POSIX.1-2024-এর ৪টি নিরাপত্তা স্তম্ভ", en: "4 POSIX.1-2024 Reliability Pillars" },
        intro: { bn: "যে ৪টি বাগ সবচেয়ে বেশি Linux সার্ভার ও CLI টুল ভাঙায়:", en: "The exact four bugs behind real UNIX outages:" },
        terms: [
          { term: "O_CLOEXEC / SOCK_CLOEXEC", meaning: { bn: "`exec()` হওয়ার সাথে সাথেই FD স্বয়ংক্রিয়ভাবে বন্ধ করে।", en: "Atomically closes an FD on `exec()`, stopping FD leaks." } },
          { term: "EINTR", meaning: { bn: "সিগন্যালের কারণে syscall বাধাগ্রস্ত হয়েছে — লুপে রিট্রাই করো।", en: "Syscall interrupted by a signal handler; retry cleanly." } },
          { term: "Partial Write", meaning: { bn: "`write()` চাওয়ার চেয়ে কম বাইট লিখেও সফল রিটার্ন করতে পারে।", en: "Valid short transfer requiring offset advancement." } },
          { term: "reallocarray", meaning: { bn: "গুণফল ওভারফ্লো-সেফ রিসাইজ (`ENOMEM`)।", en: "Overflow-checked array allocation/resizing." } },
        ],
      },
      naiveExample: {
        heading: { bn: "ভুল কোড: `pipe()` → `fcntl()` রেস + একবার `write()`", en: "Broken Code: Racey `pipe()`/`fcntl()` + Single `write()`" },
        intro: { bn: "লোকাল টেস্টে ৯৯.৯% সময় পাস করে — কিন্তু প্রোডাকশন লোড ও সিগন্যালে ফাইল লিক ও ডেটা ট্রাঙ্কেট করে!", en: "Passes dev tests 99.9% of the time—leaks FDs and drops bytes under load!" },
        lang: "c",
        code: `int fds[2];
pipe(fds); // <-- Sibling thread forks here! FD leaks to child!
fcntl(fds[0], F_SETFD, FD_CLOEXEC);
fcntl(fds[1], F_SETFD, FD_CLOEXEC);
write(fds[1], big_buf, 100000); // Might only write 65536 bytes!`,
        output: `Child process holds open write-end forever -> parent read() hangs FOREVER!
Truncated payload: 34,464 bytes silently lost!`,
        whyItFailed: [
          { bn: "`pipe()` ও `fcntl()`-এর মাঝে অন্য থ্রেডের `fork()`/`exec()` FD-টি লিক করে দেয়।", en: "Concurrent `fork()+exec()` leaks the pipe descriptors before `fcntl` runs." },
          { bn: "লিনাক্স পাইপ বাফার (~64 KB) ভর্তি হলে `write()` মাত্র ৬৫৫৩৬ বাইট লিখেই ফিরতে পারে।", en: "Short write drops the remaining tail silently without a loop." },
        ],
      },
      microSteps: [
        {
          stepTitle: { bn: "ধাপ ১: `pipe2` + `write_all` দিয়ে লিক ও শর্ট-রাইট বন্ধ", en: "Step 1: Seal Atomically & Loop Writes" },
          explain: { bn: "`pipe2(fds, O_CLOEXEC)` ও `write_all()` দিয়ে দুটো সমস্যাই গোড়া থেকে মুছে ফেলো।", en: "Combine atomic `O_CLOEXEC` creation with a retry loop." },
          lang: "c",
          code: `if (pipe2(fds, O_CLOEXEC) != 0) return -1;
if (write_all(fds[1], big_buf, 100000) < 0) return -1;`,
          output: `0 leaked FDs across fork/exec; all 100,000 bytes delivered.`,
          breakdown: [{ bn: "মাল্টি-থ্রেডেড ও সিগন্যাল-হেভি প্রোডাকশন সার্ভারে এটিই একমাত্র নিরাপদ প্যাটার্ন।", en: "Safe under concurrent forks, signals, and full pipe buffers." }],
        },
      ],
      traps: [
        {
          title: { bn: "Trap 1: `strlcpy` ট্রাঙ্কেশন ইগনোর করা", en: "Trap 1: Ignoring `strlcpy` Truncation" },
          severity: "security",
          lang: "c",
          incorrectCode: `char path[64];
strlcpy(path, user_dir, sizeof(path)); // Silently chops off filename!`,
          errorOutput: `Opened /var/app/data/u instead of /var/app/data/user_1234`,
          correctCode: `if (strlcpy(path, user_dir, sizeof(path)) >= sizeof(path)) {
    return -ENAMETOOLONG; // Reject truncation!
}`,
          explanation: { bn: "NUL-termination থাকলেই বাফার সেফ হয় না — কেটে যাওয়া পাথ সিকিউরিটি বাইপাস ঘটাতে পারে!", en: "Always check `>= sizeof(path)` so truncated strings never silently change meaning." },
        },
        {
          title: { bn: "Trap 2: `dup3(fd, fd, O_CLOEXEC)` এররে পড়া", en: "Trap 2: Equal Descriptors in `dup3`" },
          severity: "crash",
          lang: "c",
          incorrectCode: `dup3(fd, STDIN_FILENO, O_CLOEXEC); // Fails if fd IS ALREADY 0!`,
          errorOutput: `errno = EINVAL (22): Invalid argument`,
          correctCode: `if (fd != STDIN_FILENO) {
    if (dup3(fd, STDIN_FILENO, O_CLOEXEC) < 0) return -1;
}`,
          explanation: { bn: "`oldfd == newfd` হলে `dup3` `EINVAL` দেয়; তাই রিডাইরেক্ট করার আগে সর্বদা চেক করো।", en: "Guard `oldfd != newfd` before calling `dup3`." },
        },
        {
          title: { bn: "Trap 3: `SIGPIPE` হ্যান্ডেল না করায় পুরো সার্ভার ডেড", en: "Trap 3: Unhandled `SIGPIPE` Crash" },
          severity: "crash",
          lang: "c",
          incorrectCode: `ssize_t n = send(client_fd, reply, len, 0); // Kills server on client RST!`,
          errorOutput: `Process terminated by signal SIGPIPE (13)`,
          correctCode: `ssize_t n = send(client_fd, reply, len, MSG_NOSIGNAL);
if (n < 0 && errno == EPIPE) close_client(client_fd);`,
          explanation: { bn: "`MSG_NOSIGNAL` (বা `SIG_IGN`) দিলে একটি বিচ্ছিন্ন ক্লায়েন্ট পুরো ডিম্যানকে মারতে পারে না।", en: "Pass `MSG_NOSIGNAL` so dropped peers return `EPIPE` instead of killing your server." },
        },
      ],
      advancedDive: {
        heading: { bn: "Mid / Senior / Staff+ ইন্টারভিউ Follow-Up Probes", en: "Mid / Senior / Staff+ Interview Follow-Up Probes" },
        intro: { bn: "সিস্টেমস/ইনফ্রা ইন্টারভিউতে ঠিক এই POSIX প্রশ্নগুলোই আসে:", en: "Classic Linux/POSIX interview follow-ups:" },
        blocks: [
          {
            title: { bn: "Mid Probe: `strncpy` বনাম `strlcpy`", en: "Mid Probe: `strncpy` vs `strlcpy`" },
            body: { bn: "`strncpy` ফিক্সড-সাইজ struct ফিল্ডের জন্য (বাকি বাইট zero-pad করে এবং বড় হলে NUL বসায় না!) — C-string কপিতে `strlcpy` সর্বদা নিরাপদ।", en: "`strncpy` was designed for fixed-width non-NUL directory entries and pads zeroes; `strlcpy` guarantees NUL termination for C strings." },
          },
          {
            title: { bn: "Senior Probe: `fork()` vs `posix_spawn()` বড় সার্ভারে", en: "Senior Probe: `fork()` vs `posix_spawn()`" },
            body: { bn: "৬৪ GB RSS সার্ভারে `fork()` করলে পেজ-টেবিল কপি ও TLB শ্যুটডাউন বিশাল ল্যাটেন্সি স্পাইক দেয় (এমনকি COW হলেও!) — চাইল্ড চালানোর জন্য `posix_spawn()` বা `vfork` অনেক দ্রুত।", en: "`fork()` duplicates huge page tables even with Copy-on-Write; `posix_spawn()` avoids massive pause spikes when launching subprocesses." },
          },
          {
            title: { bn: "Staff+ Probe: `openat` + `O_NOFOLLOW` TOCTOU প্রতিরোধ", en: "Staff+ Probe: Killing Path-Traversal TOCTOU" },
            body: { bn: "`access()` করে তারপর `open()` করা চিরকাল রেসি। ডিরেক্টরি FD (`dirfd`) খুলে **`openat(dirfd, name, O_RDONLY | O_NOFOLLOW | O_CLOEXEC)`** চালালে সিমলিংক সোয়াপ অ্যাটাক বন্ধ হয়!", en: "Open the anchor directory once and use `openat` with `O_NOFOLLOW | O_CLOEXEC` (or Linux `openat2` with `RESOLVE_BENEATH`)." },
          },
        ],
        checklist: [
          { bn: "`pipe2`/`dup3`/`SOCK_CLOEXEC`/`O_CLOEXEC` ডিফল্ট হিসেবে ব্যবহার করো।", en: "Default to atomic `O_CLOEXEC` variants everywhere." },
          { bn: "প্রতিটি সকেট `send()`-এ `MSG_NOSIGNAL` বা startup-এ `SIGPIPE = SIG_IGN` রাখো।", en: "Handle `SIGPIPE`/`EPIPE` gracefully on every network server." },
          { bn: "`read_all`/`write_all` হেল্পার দিয়ে short transfer ও `EINTR` হ্যান্ডেল করো।", en: "Wrap stream I/O in `EINTR`-safe loops." },
        ],
      },
      practicePrompt: {
        title: { bn: "প্র্যাকটিস: Safe `read_exact` হেল্পার", en: "Practice: Safe `read_exact` Helper" },
        prompt: {
          bn: "`read_exact(int fd, void *buf, size_t n)` লেখো যা `EINTR`, partial read, এবং EOF (`0` রিটার্ন) তিনটাই নিখুঁতভাবে হ্যান্ডেল করে।",
          en: "Write `read_exact(int fd, void *buf, size_t n)` handling `EINTR`, partial reads, and premature EOF cleanly.",
        },
        hint: {
          bn: "রিটার্ন ভ্যালু: `1` = পুরো `n` বাইট পড়া গেছে, `0` = EOF, `-1` = আসল এরর।",
          en: "Distinguish success (`1`), EOF (`0`), and I/O error (`-1`).",
        },
        lang: "c",
        sampleSolution: `int read_exact(int fd, void *buf, size_t n) {
    unsigned char *p = (unsigned char *)buf;
    size_t got = 0;
    while (got < n) {
        ssize_t r = read(fd, p + got, n - got);
        if (r == 0) return 0; // EOF!
        if (r < 0) {
            if (errno == EINTR) continue;
            return -1;
        }
        got += (size_t)r;
    }
    return 1;
}`,
        variationTwists: [
          { title: { bn: "Twist 1: Non-Blocking `EAGAIN`", en: "Twist 1: `EAGAIN` Return" }, prompt: { bn: "`errno == EAGAIN || errno == EWOULDBLOCK` হলে caller যেন `epoll`-এ ফিরে যেতে পারে সেভাবে কোড আপডেট করো।", en: "Update `read_exact` to yield cleanly on `EAGAIN` for non-blocking `epoll` loops." } },
          { title: { bn: "Twist 2: Pipe Test", en: "Twist 2: Verify Partial Reads" }, prompt: { bn: "প্যারেন্ট ২ ভাগে `sleep` দিয়ে ডেটা পাঠাও এবং দেখো `read_exact` পুরো ফ্রেম জোড়া লাগায়।", en: "Send a 32-byte frame in two delayed writes over `pipe2` and verify `read_exact` reassembles it." } },
        ],
      },
      nextBridge: {
        text: {
          bn: "POSIX.1-2024 হাতে! এবার চলো **L8–L9+ Principal War-Room**-এ ঢুকে `epoll` starvation, `signal-safety` deadlock, strict aliasing ও `strace`/`perf` দিয়ে বাস্তব আউটেজ ধরি।",
          en: "Ready for **L8–L9+ War-Room**? Diagnose `epoll` ET starvation, signal deadlocks, strict aliasing bugs, and FD leaks live!",
        },
        nextSlug: "c-posix-debugging-warroom",
        nextTitle: { bn: "C/POSIX ডিবাগিং ওয়ার-রুম", en: "C/POSIX War-Room" },
      },
    },
  },

  // =========================================================================
  // NEW LESSON 40: C & POSIX Production Debugging War-Room (L8–L9+)
  // =========================================================================
  {
    slug: "c-posix-debugging-warroom",
    stageId: 2,
    order: 40,
    cCurriculumTier: 6,
    codeMode: "c-only",
    title: {
      bn: "C ও POSIX ডিবাগিং ওয়ার-রুম: `epoll` ET, Signal Deadlock, Strict Aliasing ও `strace`/`perf`",
      en: "C & POSIX Debugging War-Room: `epoll` ET, Signal Deadlocks, Strict Aliasing & `strace`/`perf`",
    },
    shortTitle: {
      bn: "C/POSIX ওয়ার-রুম",
      en: "C/POSIX War-Room",
    },
    summary: {
      bn: "বাস্তব লিনাক্স প্রোডাকশনের ৪টি কুখ্যাত C/POSIX আউটেজ ট্রায়াজ করো: (১) **`epoll(7)` edge-triggered starvation**, (২) **`signal-safety(7)`** (`printf`/`malloc` deadlock), (৩) **Strict Aliasing / UB `-O2` miscompile**, ও (৪) **FD leak ও `fork`+`stdio` double-flush** — `strace`, `perf`, Flame Graphs ও ASan/UBSan/TSan সহ।",
      en: "Triage 4 notorious Linux/C outages: (1) **`epoll(7)` edge-triggered starvation**, (2) **`signal-safety(7)`** handler deadlocks, (3) **strict aliasing / UB `-O2` deletions**, and (4) **FD leaks & `fork`+`stdio` double-flushing**—armed with `strace`, `perf`, Flame Graphs, and Sanitizers.",
    },
    readMinutes: 25,
    difficulty: "Expert",
    prerequisites: ["c-sockets-epoll-server", "c-sanitizers-valgrind", "c-strict-aliasing-alignment"],
    whyItMatters: {
      bn: "প্রোডাকশন C সার্ভার কখনোই ভদ্র এরর মেসেজ দিয়ে ক্র্যাশ করে না! কখনো `EPOLLET`-এ অর্ধেক রিকোয়েস্ট চিরকাল ঝুলে থাকে, কখনো সিগন্যাল আসার পর পুরো ডিম্যান ডেডলক হয়ে ০% CPU-তে বসে থাকে, আবার কখনো `-O0`-এ পাস করা কোড `-O2`-তে সম্পূর্ণ ভিন্ন কাজ করে! এই ওয়ার-রুম সেই রাত ৩টার ইনটুইশন তৈরি করবে।",
      en: "Production C daemons rarely fail loudly. An `EPOLLET` loop hangs half your clients forever, a `printf()` inside `SIGCHLD` deadlocks the process at 0% CPU, and UB works in `-O0` then explodes in `-O2`. Master the diagnostic workflow.",
    },
    mentalModel: {
      heading: {
        bn: "সিস্টেমস ডিবাগিং ফানেল: আগে `strace`/syscall ও `ls /proc/<PID>/fd`, তারপর `perf`/Flame Graph, আর টেস্টে সর্বদা ASan+UBSan+TSan!",
        en: "The Systems Triage Funnel: `strace` & `/proc/<PID>/fd` → `perf` Flame Graphs → Sanitizers in CI",
      },
      paragraphs: [
        {
          bn: "**১. `epoll(7)` Edge-Triggered (`EPOLLET`) ট্র্যাপ:** লেভেল-ট্রিগার্ড মোডে বাফারে ডেটা থাকলেই `epoll_wait` বারবার জাগায়; কিন্তু **`EPOLLET` শুধু নতুন স্টেট ট্রানজিশনে ১ বারই নোটিফাই করে!** তাই `O_NONBLOCK` সকেটে `EAGAIN` না আসা পর্যন্ত লুপে না পড়লে বাকি বাইট অনন্তকাল বসে থাকবে!",
          en: "**1. `epoll(7)` `EPOLLET` starvation:** Edge-triggered mode notifies once per state transition, not while data remains buffered. Failing to drain `read()`/`accept()` in a loop until `EAGAIN` stalls connections forever.",
        },
        {
          bn: "**২. `signal-safety(7)` ডেডলক:** `SIGCHLD` বা `SIGTERM` মূল কোডের ঠিক `malloc()` বা `printf()` চলাকালীন লক ধরে থাকা অবস্থাতেই আসতে পারে! সিগন্যাল হ্যান্ডলারের ভেতরে `printf`/`malloc`/`syslog` কল করলে একই থ্রেড নিজেরই লকের ওপর **self-deadlock** করে! সমাধান: কেবল `volatile sig_atomic_t g_stop = 1;` (বা `self-pipe` / `signalfd`)।",
          en: "**2. `signal-safety(7)` self-deadlock:** Async signals can interrupt `malloc()` or `printf()` mid-lock. Calling non-async-signal-safe functions inside a handler deadlocks the thread against itself! Set `volatile sig_atomic_t` or write 1 byte to a `self-pipe` (`signalfd`).",
        },
        {
          bn: "**৩. `fork()` + Buffered `stdio` Double-Flush:** `printf(\"hi\")` (নিউলাইন ছাড়া) বাফারে বসে থাকে; তখন `fork()` করলে চাইল্ড প্রসেসও ওই বাফারের কপি পায় — এক্সিট করার সময় **দুইবার `\"hi\"` প্রিন্ট হয়**! সমাধান: `fork()`-এর আগে **`fflush(NULL);`**।",
          en: "**3. `fork()` + `stdio` double-flush:** Buffered `stdout` bytes duplicate across `fork()`, printing lines twice on exit! Always `fflush(NULL)` before `fork()` (or use `_exit()` in failed child paths).",
        },
      ],
      analogy: {
        bn: "`EPOLLET` হলো দরজার কলিংবেল শুধু কেউ প্রথমবার চাপলেই বাজে — দরজা খুলে ভেতরের সব চিঠি একবারে না তুললে (`EAGAIN`), পরের চিঠি না আসা পর্যন্ত বেল আর বাজবে না!",
        en: "`EPOLLET` rings the doorbell once per arrival wave. If you pick up only the top envelope and shut the door, the rest sit on the porch forever.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "`printf(\"start\"); fork(); return 0;` (যেখানে `stdout` একটি ফাইলে রিডাইরেক্ট করা আছে) — আউটপুট ফাইলে কী লেখা থাকবে?",
        en: "When `stdout` is redirected to a file, what does `printf(\"start\"); fork(); return 0;` write?",
      },
      answer: {
        bn: "**`startstart`** (দুইবার!!)! কারণ ফাইলে `stdout` **fully-buffered** থাকে — `fork()`-এর সময় প্যারেন্টের ইউজার-স্পেস বাফার চাইল্ডেও কপি হয়, আর `return 0` উভয় প্রসেসেই `fflush` করে!",
        en: "**`startstart`** (twice!!)! Redirected `stdout` is block-buffered, so `fork()` clones the unflushed buffer into the child, and both processes flush on exit!",
      },
    },
    visualizerId: "safety-compare",
    visualizerIntro: {
      bn: "ম্যানুয়াল C-তে UB/UAF/signal-safety কীভাবে নিঃশব্দে ভাঙে তা নিরাপদ মডেলের সাথে তুলনা করো।",
      en: "Contrast unchecked C memory/UB hazards with compile-time and runtime safety checks.",
    },
    codeExample: {
      title: {
        bn: "প্রোডাকশন `EPOLLET` Drain Loop + `signal-safety` Playbook",
        en: "Production `EPOLLET` Drain Loop & `signal-safety` Playbook",
      },
      description: {
        bn: "`EPOLLET` starvation, signal deadlock ও `strace`/`perf` ট্রায়াজ কমান্ড।",
        en: "Safe `EPOLLET` draining, async-signal-safe flags, and live Linux triage commands.",
      },
      c: {
        code: `// Safe Signal Handler: ONLY touch volatile sig_atomic_t (or async-signal-safe write!)
#include <errno.h>
#include <signal.h>
#include <stdio.h>
#include <unistd.h>

static volatile sig_atomic_t g_shutdown = 0;

static void on_sigterm(int sig) {
    (void)sig;
    g_shutdown = 1; // Async-signal-safe! NO printf/malloc/syslog!
}

// Safe Edge-Triggered epoll read loop (fd MUST be O_NONBLOCK!)
static void drain_edge_triggered(int fd) {
    char buf[4096];
    for (;;) {
        ssize_t n = read(fd, buf, sizeof(buf));
        if (n > 0) {
            // process(buf, n);
            continue;
        }
        if (n == 0) { close(fd); break; } // Peer closed cleanly
        if (errno == EINTR) continue;
        if (errno == EAGAIN || errno == EWOULDBLOCK) break; // Drained!
        close(fd);
        break;
    }
}

// Live Linux Triage Commands:
// $ ls -l /proc/<PID>/fd | wc -l          (check FD leak vs ulimit -n)
// $ strace -f -tt -T -p <PID>             (spot hanging syscall or EAGAIN loop)
// $ perf record -F 99 -g -p <PID> -- sleep 15 && perf report  (Flame Graph!)
// $ gcc -O1 -g -fsanitize=address,undefined app.c && ./a.out`,
        note: {
          bn: "Brendan Gregg-এর `perf record -F 99 -g` দিয়ে স্ট্যাক স্যাম্পলিং করে Flame Graph বানালে CPU হটস্পট কয়েক সেকেন্ডেই চোখে পড়ে।",
          en: "Pair `strace` (syscall waits) with `perf record -F 99 -g` (Brendan Gregg Flame Graphs) for instant root-cause clarity.",
        },
        runCmd: "gcc -O1 -g -fsanitize=address,undefined warroom.c -o warroom",
      },
      rust: {
        code: `// Rust comparison: mio/Tokio drains EAGAIN loops internally
// and signal-hook uses a self-pipe to stay async-signal-safe!
fn main() {
    println!("Rule across systems: drain EAGAIN & keep signal handlers tiny!");
}`,
        note: {
          bn: "`tokio` ও `signal-hook` Rust-এ ঠিক এই একই `EAGAIN` ড্রেনিং ও `self-pipe` ট্রিক ইন্টারনালি ব্যবহার করে।",
          en: "Rust's `tokio`/`mio` and `signal-hook` enforce the exact same kernel contracts under the hood.",
        },
        runCmd: "rustc warroom.rs && ./warroom",
      },
      csharp: {
        code: `// C# comparison: Kestrel epoll loop & PosixSignalRegistration
// .NET abstracts EPOLLET + EAGAIN + EINTR on Linux via SocketsHttpHandler/Kestrel.
Console.WriteLine("Kestrel runs a battle-tested epoll loop on Linux!");`,
        note: {
          bn: ".NET Kestrel Linux-এ ভেতরে ভেতরে `epoll` ও non-blocking I/O লুপই চালায় — C ওয়ার-রুম বুঝলে Kestrel-ও পরিষ্কার বোঝা যায়!",
          en: "Understanding Linux `epoll` and signals directly demystifies Kestrel, Nginx, Redis, and Envoy.",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "`EPOLLET` মানেই `O_NONBLOCK` + `EAGAIN` পর্যন্ত লুপ!", en: "Always drain `EPOLLET` to `EAGAIN`" },
        detail: {
          bn: "`accept()` এবং `read()` দুটোকেই লুপে চালাতে হবে — একটিমাত্র ইভেন্টে একাধিক কানেকশন/বাফার আসতে পারে।",
          en: "Drain both `accept()` and `read()` until `EAGAIN`/`EWOULDBLOCK`.",
        },
      },
      {
        title: { bn: "সিগন্যাল হ্যান্ডলারে `printf`/`malloc`/`free`/`syslog` সম্পূর্ণ নিষিদ্ধ", en: "Respect `signal-safety(7)`" },
        detail: {
          bn: "কেবল `volatile sig_atomic_t` সেট করো অথবা self-pipe-এ ১ বাইট লেখো (`write` async-signal-safe)।",
          en: "Set a `sig_atomic_t` flag or signal a self-pipe; never touch locks or heap inside handlers.",
        },
      },
      {
        title: { bn: "`-O2` বাগ খুঁজতে ASan + UBSan + TSan ও `perf` ব্যবহার করো", en: "Catch UB with Sanitizers, bottlenecks with `perf`" },
        detail: {
          bn: "মনে রেখো ASan/UBSan আর TSan একসাথে কম্পাইল করা যায় না — আলাদা CI টার্গেট চালাও!",
          en: "Run ASan+UBSan and TSan in separate CI builds (`-fsanitize=address,undefined` vs `-fsanitize=thread`).",
        },
      },
    ],
    tradeoffColumns: ["strace", "perf / Flame Graph", "ASan / UBSan / TSan"],
    tradeoffs: [
      {
        label: { bn: "What it sees", en: "Primary Signal" },
        c: { bn: "প্রতিটি syscall ও `errno`", en: "Syscalls, args, latencies, `errno`" },
        rust: { bn: "CPU হটস্পট ও call stacks", en: "CPU cycles, cache misses & stacks" },
        csharp: { bn: "UAF, OOB, UB, data races", en: "Memory errors, UB & data races" },
      },
      {
        label: { bn: "Prod Overhead", en: "Prod Overhead" },
        c: { bn: "অনেক বেশি (`ptrace` pause!)", en: "Very high (`ptrace` stops threads!)" },
        rust: { bn: "খুব কম (sampling ~1–3%)", en: "Very low (sampling ~1–3%)" },
        csharp: { bn: "উচ্চ (CI / staging / canary)", en: "High (2x+ slowdown; CI/canary)" },
      },
      {
        label: { bn: "Best Outage", en: "Best Outage" },
        c: { bn: "Hang, permission error, FD leak", en: "Hangs, missing files, FD leaks" },
        rust: { bn: "100% CPU স্পাইক ও slow loops", en: "100% CPU hotspots & regressions" },
        csharp: { bn: "Crash, corruption, `-O2` bugs", en: "Segfaults, UB, race conditions" },
      },
    ],
    quiz: [
      {
        id: "cwar-q1",
        question: {
          bn: "একটি `EPOLLET` (edge-triggered) TCP সার্ভারে ক্লায়েন্ট ৪ KB ডেটা পাঠাল, কিন্তু সার্ভার শুধু ১ KB `read()` করেই `epoll_wait()`-এ ফিরে গেল! বাকি ৩ KB-র কী হবে?",
          en: "An `EPOLLET` server reads 1 KB out of a 4 KB packet and immediately returns to `epoll_wait()`. What happens to the remaining 3 KB?",
        },
        options: [
          { bn: "`epoll_wait` সাথে সাথেই আবার জাগবে", en: "`epoll_wait` wakes immediately" },
          { bn: "ক্লায়েন্ট নতুন কোনো প্যাকেট না পাঠানো পর্যন্ত বাকি ৩ KB বাফারে আটকে **চিরকাল স্টার্ভ** করবে!", en: "The remaining 3 KB **starves indefinitely** until the peer sends new data triggering a fresh edge!" },
          { bn: "কার্নেল বাকি ৩ KB মুছে ফেলে", en: "Kernel drops the tail bytes" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Edge-triggered মোডে `read()` অবশ্যই লুপে `EAGAIN`/`EWOULDBLOCK` পর্যন্ত চালাতে হয়।",
          en: "Always drain edge-triggered descriptors in a loop until `EAGAIN`.",
        },
      },
      {
        id: "cwar-q2",
        question: {
          bn: "`SIGCHLD` সিগন্যাল হ্যান্ডলারের ভেতরে `printf(\"child exited\\n\");` লিখলে মাঝেমধ্যে পুরো সার্ভার ০% CPU-তে চিরতরে ফ্রিজ হয় কেন?",
          en: "Why does calling `printf(\"child exited\\n\")` inside a `SIGCHLD` handler intermittently deadlock the server at 0% CPU?",
        },
        options: [
          { bn: "`printf` ইন্টারনাল `stdout` লক ধরে — মূল থ্রেড ঠিক `printf` চলাকালীন সিগন্যাল পেলে সে নিজের লকের ওপরই **self-deadlock** করে!", en: "`printf` isn't async-signal-safe; interrupting an in-flight `printf`/`malloc` causes a self-deadlock on its mutex!" },
          { bn: "`SIGCHLD` টেক্সট প্রিন্ট করতে পারে না", en: "Signals forbid ASCII output" },
          { bn: "কার্নেল `stdout` বন্ধ করে দেয়", en: "Kernel closes `stdout` on `SIGCHLD`" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "`signal-safety(7)` তালিকা মেনে কেবল `volatile sig_atomic_t` সেট করো বা `write()` দিয়ে self-pipe-এ ১ বাইট পাঠাও।",
          en: "Check `man 7 signal-safety`; keep handlers minimal (`sig_atomic_t` or `self-pipe`).",
        },
      },
      {
        id: "cwar-q3",
        question: {
          bn: "নিচের strict-aliasing ভায়োলেশন কোডটি `-O0`-এ কাজ করলেও `-O2`-তে ভুল আউটপুট দেয় কেন?",
          en: "Why can `uint32_t read_bits(float *f, uint32_t *u) { *u = 0; *f = 1.0f; return *u; }` return `0` under `-O2` even when `f` and `u` point to the same address?",
        },
        options: [
          { bn: "Strict aliasing নিয়ম অনুযায়ী `float*` আর `uint32_t*` কখনো একই মেমোরি শেয়ার করতে পারে না ধরে কম্পাইলার `return 0;` অপ্টিমাইজ করে দেয়! সমাধান: `memcpy`!", en: "Under strict aliasing, GCC assumes `float*` and `uint32_t*` cannot alias, folding the return straight to `0`! Use `memcpy`" },
          { bn: "IEEE-754 `1.0f` সবসময় `0` হয়", en: "`1.0f` is encoded as zero" },
          { bn: "লিনাক্স ফ্লোট সাপোর্ট করে না", en: "Linux disables floats at `-O2`" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "টাইপ-পানিংয়ের একমাত্র নিরাপদ ও পোর্টেবল C উপায় হলো **`memcpy(&u, &f, sizeof u)`** (আধুনিক কম্পাইলার এটিকে ১টি register move-এ নামিয়ে আনে!)।",
          en: "Use `memcpy` for type punning—zero UB and compiles down to a single register move!",
        },
      },
      {
        id: "cwar-q4",
        question: {
          bn: "হাই-ট্র্যাফিক প্রোডাকশন সার্ভারে CPU ১০০% — কোন টুলটি সবচেয়ে কম ওভারহেডে হট ফাংশন বের করবে (যেখানে `strace` সার্ভিসটিকে আরও ১০× ধীর করে ফেলবে)?",
          en: "A live C server is pinned at 100% CPU. Which tool identifies the hot function with minimal overhead (unlike `strace`, which slows syscalls dramatically)?",
        },
        options: [
          { bn: "`perf record -F 99 -g -p <PID>` + Flame Graph (Brendan Gregg)", en: "`perf record -F 99 -g -p <PID>` + Flame Graph (Brendan Gregg)" },
          { bn: "`strace -f -p <PID>`", en: "`strace -f -p <PID>`" },
          { bn: "Valgrind Memcheck", en: "Valgrind Memcheck" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "`strace` প্রতি syscall-এ `ptrace` কনটেক্সট সুইচ করে, আর Valgrind ২০–৫০× ধীর করে! CPU স্যাম্পলিংয়ে `perf` মাত্র ~১–৩% ওভারহেড নেয়।",
          en: "Use `perf` sampling for live CPU bottlenecks; save `strace` for targeted syscall hangs and Valgrind for dev/CI.",
        },
      },
      {
        id: "cwar-q5",
        question: {
          bn: "একটি দীর্ঘায়ু C সার্ভারে হঠাৎ `EMFILE: Too many open files` আসছে। প্রথম ৫ সেকেন্ডের চেক কী?",
          en: "A long-running C daemon starts failing with `EMFILE: Too many open files`. What is the fastest live check?",
        },
        options: [
          { bn: "`ls -l /proc/<PID>/fd` দেখে কোন ফাইল/সকেট বন্ধ না হয়ে জমছে তা শনাক্ত করা (এবং `ulimit -n` চেক করা)", en: "Inspect `ls -l /proc/<PID>/fd` to see which file/socket descriptors are leaking (and verify `ulimit -n`)" },
          { bn: "CPU ফ্রিকোয়েন্সি বাড়ানো", en: "Boost CPU frequency" },
          { bn: "`malloc` বাফার সাইজ দ্বিগুণ করা", en: "Double `malloc` buffer size" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "`/proc/<PID>/fd` তাৎক্ষণিকভাবে দেখিয়ে দেয় কোন পাথ বা `socket:[...]` লিক হচ্ছে — যেমন error path-এ `close(fd)` ভুলে যাওয়া বা `O_CLOEXEC` মিস করা!",
          en: "`/proc/<PID>/fd` immediately exposes leaked pipes, files, or sockets from missing `close()` error paths.",
        },
      },
    ],
    furtherReading: [
      {
        title: "epoll(7) — Linux Manual Page",
        author: "man7.org",
        section: { bn: "Edge-triggered vs level-triggered ও starvation প্রতিরোধ", en: "ET vs LT mechanics & avoiding starvation" },
        isFree: true,
        url: "https://man7.org/linux/man-pages/man7/epoll.7.html",
      },
      {
        title: "signal-safety(7) — Linux Manual Page",
        author: "man7.org",
        section: { bn: "async-signal-safe ফাংশনের অফিশিয়াল তালিকা", en: "Official list of async-signal-safe functions" },
        isFree: true,
        url: "https://man7.org/linux/man-pages/man7/signal-safety.7.html",
      },
      {
        title: "Linux perf Examples & Flame Graphs",
        author: "Brendan Gregg",
        section: { bn: "CPU sampling, USE method ও off-CPU debugging", en: "CPU sampling, Flame Graphs & USE method" },
        isFree: true,
        url: "http://www.brendangregg.com/perf_events.html",
      },
      {
        title: "AddressSanitizer, UBSan & ThreadSanitizer Docs",
        author: "Clang/LLVM Docs",
        section: { bn: "`-fsanitize=address`, `undefined`, `thread` রেফারেন্স", en: "Sanitizer flags & runtime diagnostics" },
        isFree: true,
        url: "https://clang.llvm.org/docs/AddressSanitizer.html",
      },
      {
        title: "Linux Debugging Zines & Memory Spy (`strace`, `gdb`)",
        author: "Julia Evans (Wizard Zines)",
        section: { bn: "Visual guides to `strace`, `gdb` & memory inspection", en: "Visual guides to `strace`, `gdb` & memory" },
        isFree: false,
        url: "https://jvns.ca/",
      },
    ],
    deepChapter: {
      primer: {
        title: { bn: "ওয়ার-রুমের ৪টি অনিবার্য চেক", en: "4 Must-Know War-Room Checks" },
        intro: { bn: "রাত ৩টার লিনাক্স C আউটেজে অনুমান নয় — এই ৪টি সত্য যাচাই করো।", en: "Verify these four invariants before touching code." },
        terms: [
          { term: "EPOLLET", meaning: { bn: "Edge-triggered mode — `EAGAIN` না আসা পর্যন্ত লুপ না করলে ডেটা ঝুলে থাকে।", en: "Notify-once mode requiring full drains until `EAGAIN`." } },
          { term: "async-signal-safe", meaning: { bn: "সিগন্যাল হ্যান্ডলারে কল করার নিরাপদ ফাংশন (যেমন `write`, নয় `printf`/`malloc`)।", en: "Functions safe to invoke inside signal handlers without deadlock." } },
          { term: "Strict Aliasing", meaning: { bn: "ভিন্ন টাইপের পয়েন্টার দিয়ে একই অবজেক্ট পড়লে/লিখলে UB (`memcpy` দিয়ে করো!)।", en: "Rule forbidding type-punning through incompatible pointers." } },
          { term: "EMFILE", meaning: { bn: "প্রসেসের open file descriptor লিমিট শেষ — `/proc/<PID>/fd` দেখো।", en: "Process hit its open-FD cap—inspect `/proc/<PID>/fd`." } },
        ],
      },
      naiveExample: {
        heading: { bn: "ভয়ংকর সংমিশ্রণ: `printf` inside `SIGCHLD` + `EPOLLET` single `read()`", en: "Outage Combo: `printf` in `SIGCHLD` + Single `EPOLLET` Read" },
        intro: { bn: "এই ১০ লাইন কোড একই সাথে ডেডলক এবং কানেকশন হ্যাং — দুটোই ঘটায়!", en: "Ten innocent lines causing both intermittent deadlocks and hung sockets!" },
        lang: "c",
        code: `void handler(int s) { printf("reaped %d\\n", s); } // DEADLOCK!
void on_readable(int fd) {
    char buf[512];
    read(fd, buf, sizeof(buf)); // If 2000 B arrived, 1488 B HANG forever!
}`,
        output: `Server frozen at 0% CPU after ~4 hours under load; clients stuck waiting.`,
        whyItFailed: [
          { bn: "সিগন্যাল হ্যান্ডলারে `printf` মেইন থ্রেডের `stdout` লকের সাথে ডেডলক করে।", en: "`printf` self-deadlocks against an interrupted `stdout` lock." },
          { bn: "`EPOLLET`-এ একবার `read(512)` করলে বাকি ১৪৮৮ বাইটে আর নোটিফিকেশন আসে না।", en: "Single `read()` leaves unread bytes stranded in kernel buffer." },
        ],
      },
      microSteps: [
        {
          stepTitle: { bn: "ধাপ ১: `strace` ও `/proc/<PID>/fd` দিয়ে হ্যাং ও লিক আলাদা করো", en: "Step 1: Isolate Hangs With `strace` & `/proc`" },
          explain: { bn: "যেকোনো হ্যাং প্রসেসে আগে `cat /proc/<PID>/stack` বা `ls /proc/<PID>/fd` দেখো, তারপর অল্প সময়ের জন্য `strace` বা `perf`।", en: "Check `/proc/<PID>/fd` first, then brief `strace` or `perf` sampling." },
          lang: "c",
          code: `// Quick safe checks:
// $ ls -l /proc/<PID>/fd | head -n 30
// $ gcore <PID>   (capture core dump for offline gdb bt!)
// (gdb) thread apply all bt`,
          output: `Thread 1 stuck in __lll_lock_wait <- _IO_vfprintf <- handler (SIGCHLD)!`,
          breakdown: [{ bn: "`thread apply all bt` এক সেকেন্ডেই সিগন্যাল-হ্যান্ডলার ডেডলক হাতেনাতে ধরে দেয়!", en: "Offline backtrace pinpoints signal-handler self-deadlock immediately." }],
        },
      ],
      traps: [
        {
          title: { bn: "Trap 1: `fork()`-এর আগে `fflush(NULL)` ভুলে যাওয়া", en: "Trap 1: Missing `fflush(NULL)` Before `fork()`" },
          severity: "crash",
          lang: "c",
          incorrectCode: `printf("booting..."); // Buffered when redirected to file!
if (fork() == 0) { return 0; } // Prints "booting..." TWICE!`,
          errorOutput: `log.txt: booting...booting...`,
          correctCode: `printf("booting...");
fflush(NULL); // Flush all open stdio streams before fork!
if (fork() == 0) { _exit(0); }`,
          explanation: { bn: "চাইল্ডে `exec` ফেইল করলে `exit()` নয়, `_exit()` কল করো যাতে প্যারেন্টের বাফার ও `atexit` হ্যান্ডলার দুবার না চলে।", en: "Flush before `fork()` and call `_exit()` on failed child exec paths." },
        },
        {
          title: { bn: "Trap 2: Strict Aliasing দিয়ে `*(uint32_t*)&my_float`", en: "Trap 2: Pointer-Cast Type Punning" },
          severity: "perf",
          lang: "c",
          incorrectCode: `float f = 1.0f;
uint32_t bits = *(uint32_t *)&f; // Strict aliasing UB!`,
          errorOutput: `-O2 may miscompile or reorder reads completely!`,
          correctCode: `float f = 1.0f;
uint32_t bits;
memcpy(&bits, &f, sizeof bits); // Zero UB, optimizes to 1 move!`,
          explanation: { bn: "`-fno-strict-aliasing` ছাড়া ভিন্ন টাইপের পয়েন্টার দিয়ে ডি-রেফারেন্স UB — সর্বদা `memcpy` ব্যবহার করো।", en: "`memcpy` is the universal UB-free type-punning idiom in C." },
        },
        {
          title: { bn: "Trap 3: `ASan` আর `TSan` একই বাইনারিতে চালু করার চেষ্টা", en: "Trap 3: Combining ASan + TSan in One Build" },
          severity: "compile-error",
          lang: "c",
          incorrectCode: `gcc -fsanitize=address,thread app.c -o app`,
          errorOutput: `gcc: error: '-fsanitize=address' is incompatible with '-fsanitize=thread'`,
          correctCode: `// Build two separate CI jobs:
// Job A: gcc -g -O1 -fsanitize=address,undefined app.c -o app_asan
// Job B: gcc -g -O1 -fsanitize=thread app.c -o app_tsan`,
          explanation: { bn: "উভয় স্যানিটাইজার shadow memory ব্যবহার করে বলে একসাথে চলে না — CI-তে ২টি আলাদা টার্গেট রাখো।", en: "Run ASan+UBSan and TSan as separate CI build configurations." },
        },
      ],
      advancedDive: {
        heading: { bn: "Staff / Principal War-Room Follow-Up Probes", en: "Staff / Principal War-Room Follow-Up Probes" },
        intro: { bn: "ইনফ্রা ও কার্নেল টিমের আসল ইন্টারভিউ প্রশ্ন:", en: "Real infra/kernel systems interview probes:" },
        blocks: [
          {
            title: { bn: "Probe 1: `EPOLLET` + Multiple Workers = `EPOLLONESHOT`", en: "Probe 1: Preventing Two Threads Reading One Socket" },
            body: { bn: "একটি `epoll` FD একাধিক ওয়ার্কার থ্রেডে শেয়ার করলে একই সকেট একসাথে দুটি থ্রেডে জেগে ডেটা এলোমেলো হতে পারে — সমাধান: **`EPOLLONESHOT`** (কাজ শেষে `epoll_ctl(EPOLL_CTL_MOD)` দিয়ে রি-আর্ম করো) অথবা প্রতি থ্রেডে আলাদা `epoll` (Nginx/SO_REUSEPORT)।", en: "Use `EPOLLONESHOT` when sharing an epoll FD across threads, or shard with thread-local epoll loops + `SO_REUSEPORT`." },
          },
          {
            title: { bn: "Probe 2: Why `-fstack-protector-strong` + `_FORTIFY_SOURCE=3`?", en: "Probe 2: Production Hardening Flags" },
            body: { bn: "স্যানিটাইজার প্রোডাকশনে ধীর — কিন্তু কম ওভারহেডের `-fstack-protector-strong -D_FORTIFY_SOURCE=3 -fPIE -pie -Wl,-z,relro,-z,now` প্রোডাকশনে বাফার ওভারফ্লো এক্সপ্লয়েটেশন কঠিন করে তোলে।", en: "Ship production binaries with stack canaries, `_FORTIFY_SOURCE=3`, PIE, and Full RELRO." },
          },
        ],
        checklist: [
          { bn: "প্রতিটি C রিপোর CI-তে দুটি জব রাখো: `ASan+UBSan` এবং `TSan`।", en: "Run both `ASan+UBSan` and `TSan` jobs on every PR." },
          { bn: "`EPOLLET` লুপে `O_NONBLOCK` + `EAGAIN` ড্রেনিং নিশ্চিত করো।", en: "Drain non-blocking `EPOLLET` FDs until `EAGAIN`." },
          { bn: "`perf` স্যাম্পলিং দিয়ে CPU ও `strace` দিয়ে syscall হ্যাং আলাদা করো।", en: "Use `perf` for CPU spikes and `strace` for syscall stalls." },
        ],
      },
      practicePrompt: {
        title: { bn: "প্র্যাকটিস: C/POSIX Incident Playbook", en: "Practice: C/POSIX Incident Runbook" },
        prompt: {
          bn: "একটি `1-page` রানবুক লেখো যা ৩টি লক্ষণ আলাদা করবে: (১) `EMFILE` FD leak, (২) Signal handler deadlock, (৩) `EPOLLET` starvation — প্রতিটিতে ২টি লিনাক্স কমান্ড ও ১টি ফিক্স।",
          en: "Write a 1-page runbook separating (1) `EMFILE` FD leak, (2) signal handler deadlock, and (3) `EPOLLET` starvation with exact Linux commands and fixes.",
        },
        hint: {
          bn: "`/proc/<PID>/fd`, `gdb thread apply all bt`, এবং `strace -e epoll_wait,read` অন্তর্ভুক্ত করো।",
          en: "Reference `/proc/<PID>/fd`, `gdb`, and targeted `strace -e` filters.",
        },
        lang: "c",
        sampleSolution: `// 1. EMFILE FD leak: ls -l /proc/<PID>/fd | wc -l; fix missing close() & add O_CLOEXEC.
// 2. Signal deadlock: gdb -p <PID> -ex "thread apply all bt"; fix -> sig_atomic_t / self-pipe.
// 3. EPOLLET hang: strace -e epoll_wait,read -p <PID>; fix -> loop read()/accept() until EAGAIN.`,
        variationTwists: [
          { title: { bn: "Twist 1: Catch `fork` Double-Flush", en: "Twist 1: Reproduce Double-Flush" }, prompt: { bn: "`printf(\"hi\"); fork();` আউটপুট ফাইলে রিডাইরেক্ট করে চালিয়ে `hihi` প্রমাণ করো ও `fflush(NULL)` দিয়ে ঠিক করো।", en: "Redirect `printf(\"hi\"); fork();` to a file, observe `hihi`, then fix with `fflush(NULL)`." } },
          { title: { bn: "Twist 2: UB `-O0` vs `-O2`", en: "Twist 2: Compare `-O0` vs `-O2`" }, prompt: { bn: "একটি signed overflow চেক `-O0` ও `-O2`-তে কম্পাইল করে ভিন্ন আউটপুট প্রমাণ করো।", en: "Compile a signed-overflow check with `-O0` vs `-O2` and catch it with `-fsanitize=undefined`." } },
        ],
      },
      nextBridge: {
        text: {
          bn: "অভিনন্দন! তুমি L0–L1 থেকে **L8–L9+ Principal C & POSIX Systems Engineering** পর্যন্ত ৪০টি লেসন সম্পন্ন করেছো। এবার **Micro-Builds** ও **Triage Exercises** দিয়ে পেশি মজবুত করো!",
          en: "Congrats! You finished all 40 lessons across **L0–L1 → L8–L9+ C & POSIX Systems**. Lock it in with **Micro-Builds** & **Triage Exercises**!",
        },
        nextSlug: "c-sanitizers-valgrind",
        nextTitle: { bn: "স্যানিটাইজার ও Valgrind রিভিশন", en: "Review Sanitizers & Valgrind" },
      },
    },
  },
];
