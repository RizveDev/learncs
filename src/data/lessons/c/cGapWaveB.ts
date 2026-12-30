import type { BiText, LessonData, ReadingRef } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

const REF_UNITY: ReadingRef = {
  title: "Unity — ThrowTheSwitch Official C Unit Test Framework",
  author: "ThrowTheSwitch",
  section: t("Pure ANSI C unit testing & embedded TDD", "Pure ANSI C unit testing & embedded TDD"),
  isFree: true,
  url: "https://www.throwtheswitch.org/unity",
};

const REF_CMOCKA: ReadingRef = {
  title: "cmocka Official Documentation",
  author: "cmocka Project",
  section: t("Unit testing, mocks, --wrap & leak detection", "Unit testing, mocks, --wrap & leak detection"),
  isFree: true,
  url: "https://cmocka.org/",
};

const REF_CRAFTING_C: ReadingRef = {
  title: "Crafting Interpreters — Scanning & Parsing",
  author: "Robert Nystrom",
  section: t("Zero-copy token slices & Pratt parsing", "Zero-copy token slices & Pratt parsing"),
  isFree: true,
  url: "https://craftinginterpreters.com/scanning.html",
};

const REF_BARR_EMBEDDED: ReadingRef = {
  title: "Embedded C Coding Standard & `volatile` Rules",
  author: "Barr Group",
  section: t("MMIO, `volatile`, ISR safety & fixed-width types", "MMIO, `volatile`, ISR safety & fixed-width types"),
  isFree: true,
  url: "https://barrgroup.com/embedded-systems/books/embedded-c-coding-standard",
};

export const C_GAP_WAVE_B_LESSONS: LessonData[] = [
  // 1. C Lexer & Parser Basics (Zero-Copy)
  {
    slug: "c-lexer-parser-basics",
    stageId: 1,
    order: 162,
    codeMode: "tri-lang",
    cCurriculumTier: 4,
    title: t(
      "C-তে Lexer ও Recursive-Descent Parser: জিরো-কপি টোকেন, বাউন্ডস ও এরর রিকভারি",
      "C Lexer & Parser Basics: Zero-Copy Slices, Bounds & Error Recovery",
    ),
    shortTitle: t("C Lexer & Parser Basics", "C Lexer & Parser Basics"),
    summary: t(
      "অরক্ষিত `strtok` নয়! সোর্স বাফার কপি না করে `(const char *ptr, size_t len)` স্লাইস দিয়ে **মেমোরি-সেফ Scanner ও Recursive-Descent Parser** লেখো এবং ASan/fuzzing-এ টেস্ট করো।",
      "Ditch destructive `strtok`: build a zero-copy C scanner using pointer+length slices, enforce parser recursion limits, and handle malformed inputs cleanly.",
    ),
    readMinutes: 22,
    difficulty: "Advanced",
    prerequisites: ["c-pointers-arithmetic-strings"],
    whyItMatters: t(
      "`strtok` গ্লোবাল স্টেট ব্যবহার করে (থ্রেড-আনসেফ!) ও ইনপুট স্ট্রিং নষ্ট করে, আর `sscanf` বাফার ওভারফ্লো ঘটায়! জিরো-কপি লেক্সার সি-এর সবচেয়ে পরিষ্কার ও দ্রুত সিস্টেম প্যাটার্ন।",
      "Hand-rolled `strtok` mutates buffers unsafely; zero-copy slice lexing is fast, re-entrant, allocation-free, and immune to missing NUL terminators.",
    ),
    mentalModel: {
      heading: t("আঙুল রেখে পড়া (Cursor + Slice `(start, len)`)", "Cursor & Non-Owning Slices"),
      paragraphs: [
        t(
          "**Zero-Copy Token:** প্রতি শব্দের জন্য `malloc` না করে সোর্স স্ট্রিংয়ের ভেতরের `const char *start` আর `size_t len` রাখো — প্রিন্ট করো `printf(\"%.*s\", (int)tok.len, tok.start)` দিয়ে!",
          "**Slice Token:** Store `{ kind, start, length }` pointing into the immutable input buffer—zero heap allocations per token.",
        ),
        t(
          "**Lifetime শর্ত:** টোকেনগুলো কেবল সোর্স বাফার বেঁচে থাকা পর্যন্ত বৈধ! সোর্স ফ্রি হলেই সব টোকেন **dangling pointer**!",
          "**Lifetime Rule:** Tokens borrow the source buffer; freeing or mutating the buffer invalidates every token instantly.",
        ),
      ],
      analogy: t("বইয়ের পাতা ছিঁড়ে ফটোকপি (`strdup`) না করে পাতা-নম্বর ও দৈর্ঘ্য (`start, len`) খাতায় লিখে রাখা!", "Bookmark a slice of the original text instead of photocopying every word."),
    },
    predictPuzzle: {
      prompt: t("তুমি `printf(\"%s\", tok.start)` দিলে জিরো-কপি টোকেন প্রিন্ট করতে। কী প্রিন্ট হবে?", "What prints if you pass a zero-copy slice `tok.start` to `printf(\"%s\", tok.start)`?"),
      answer: t("**পুরো বাকি ইনপুট স্ট্রিং (বা UB!)** কারণ টোকেনটি `\\0` দিয়ে শেষ নয়! সবসময় `printf(\"%.*s\", (int)tok.len, tok.start)` ব্যবহার করো।", "**Everything to the end of the buffer!** Zero-copy slices aren't NUL-terminated—use `%.*s` with explicit length."),
    },
    visualizerId: "c-pointer-string",
    visualizerIntro: t("সোর্স বাফারের ওপর পয়েন্টার ও দৈর্ঘ্য স্লাইস কীভাবে নড়ে দেখো।", "Visualize pointer cursor progression over a C character buffer."),
    codeExample: {
      title: t("Zero-Copy C Scanner — C / Rust / C#", "Zero-Copy Token Slice — C / Rust / C#"),
      description: t("ইনপুট `const char *` না বদলেই ইন্টিজার ও আইডেন্টিফায়ার টোকেনাইজ করা।", "Non-allocating, length-bounded scanner pattern."),
      c: {
        code: `#include <stdio.h>
#include <ctype.h>
#include <stddef.h>
typedef struct { const char *start; size_t len; } Slice;
Slice next_word(const char **p) {
    while (**p && isspace((unsigned char)**p)) (*p)++;
    const char *s = *p;
    while (**p && !isspace((unsigned char)**p)) (*p)++;
    return (Slice){ s, (size_t)(*p - s) };
}
int main(void) {
    const char *src = "let x = 42", *cur = src;
    for (Slice t; (t = next_word(&cur)).len > 0; )
        printf("[%.*s] ", (int)t.len, t.start);
    puts(""); return 0;
}`,
        note: t("`isspace((unsigned char)**p)` কাস্ট না করলে নেগেটিভ signed char-এ **UB** হয়!", "Always cast `char` to `unsigned char` before `<ctype.h>` functions!"),
        runCmd: "gcc -Wall -Wextra -fsanitize=address,undefined lex.c -o lex && ./lex",
      },
      rust: {
        code: `fn main() {
    let src = "let x = 42";
    for tok in src.split_whitespace() { print!("[{tok}] "); }
    println!();
}`,
        note: t("Rust-এর `&str` স্লাইস এই একই `(ptr, len)` কনসেপ্ট — কম্পাইলার লাইফটাইম চেক করে দেয়!", "Rust `&str` enforces the slice lifetime at compile time."),
        runCmd: "rustc lex.rs && ./lex",
      },
      csharp: {
        code: `ReadOnlySpan<char> src = "let x = 42";
foreach (var r in src.Split(' ')) Console.Write($"[{src[r]}] ");`,
        note: t("C#-এ `ReadOnlySpan<char>` দিয়েও জিরো-অ্যালোকেশন লেক্সিং সম্ভব!", "`ReadOnlySpan<char>` brings zero-copy slicing to .NET."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("`<ctype.h>`-এ `(unsigned char)` কাস্ট", "Prevent Signed-Char UB"), detail: t("নেগেটিভ UTF-8 বাইট সরাসরি `isspace`/`isalpha`-এ দিলে **Undefined Behavior**।", "Always cast `char` to `unsigned char`.") },
      { title: t("`strtok` নিষিদ্ধ → Re-entrant Cursor", "Zero Global State"), detail: t("পয়েন্টার-টু-কার্সার (`const char **p`) পাস করলে থ্রেড-সেফ ও জিরো-কপি।", "Keep lexer state inside a struct passed by pointer.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("Zero-Copy Slice Lexer", "Zero-Copy"), c: t("০ malloc, আল্ট্রা-ফাস্ট", "Zero heap churn"), rust: t("সোর্স বাফার বেঁচে থাকতে হয়", "Borrows source lifetime"), csharp: t("HTTP, JSON, DSL পার্সার", "High-speed parsers") },
      { label: t("`strdup` per Token", "Owned Copies"), c: t("স্বাধীন লাইফটাইম", "Independent lifetime"), rust: t("মিলিয়ন অ্যালোকেশন ও ফ্রি লিক ঝুঁকি", "Heap overhead & leak risk"), csharp: t("ছোট AST যা দীর্ঘদিন থাকে", "Long-lived detached nodes") },
    ],
    quiz: [
      { id: "c-lx-1", question: t("`isspace(c)` ফাংশনে UTF-8 বাইট (`0xC3`, যা signed char-এ `-61`) সরাসরি দিলে কী হয়?", "Passing a negative signed `char` (e.g., UTF-8 byte `0xC3`) straight to `isspace(c)` triggers:"), options: [t("সঠিক `false`", "Safe false"), t("**Undefined Behavior!** `(unsigned char)c` কাস্ট বাধ্যতামূলক", "Undefined behavior—must cast to `unsigned char`"), t("কম্পাইল এরর", "Compile error"), t("Unicode বোঝে", "Parses UTF-8")], correctIndex: 1, explanation: t("C স্ট্যান্ডার্ড অনুযায়ী `<ctype.h>` শুধু `EOF` বা `unsigned char` মান নেয়।", "Cast every `char` to `unsigned char`."), },
      { id: "c-lx-2", question: t("জিরো-কপি টোকেন `(ptr, len)` প্রিন্ট করতে কোন `printf` ফরম্যাট নিরাপদ?", "Safe `printf` specifier for a non-NUL-terminated `(ptr, len)` slice?"), options: [t("`%s`", "`%s`"), t("`%.*s` (`(int)tok.len, tok.start`)", "`%.*s`"), t("`%p`", "`%p`"), t("`%c`", "`%c`")], correctIndex: 1, explanation: t("`%s` NUL না পাওয়া পর্যন্ত মেমোরি পড়ে যায়।", "Use precision `%.*s`."), },
      { id: "c-lx-3", question: t("`strtok()` মাল্টি-থ্রেড বা নেস্টেড লুপে বিপজ্জনক কেন?", "Why is `strtok()` unsafe across threads or nested loops?"), options: [t("ধীর", "Slow"), t("ইন্টারনাল **static global state** ব্যবহার করে ও ইনপুট মিউটেট করে", "Uses hidden static state and mutates input in-place"), t("Heap লিক", "Heap leak"), t("শুধু ASCII", "ASCII only")], correctIndex: 1, explanation: t("`strtok_r` বা নিজস্ব cursor struct ব্যবহার করো।", "Keep parser/lexer state local."), },
      { id: "c-lx-4", question: t("আনট্রাস্টেড JSON/DSL পার্সারে `max_depth` ছাড়া রিকার্সিভ পার্সার দিলে কী অ্যাটাক সম্ভব?", "Vulnerability of a recursive-descent parser without a recursion depth cap?"), options: [t("SQLi", "SQLi"), t("Stack overflow crash (DoS) deep nesting দিয়ে", "Stack overflow DoS from deeply nested input"), t("DNS spoofing", "DNS"), t("XSS", "XSS")], correctIndex: 1, explanation: t("সর্বদা `depth <= 64` চেক করো।", "Guard every recursive descent entry."), },
    ],
    furtherReading: [REF_CRAFTING_C],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("C পার্সিং:", "Terms:"), terms: [{ term: "Re-entrant", meaning: t("গ্লোবাল ভ্যারিয়েবল ছাড়া একাধিক থ্রেডে একসাথে নিরাপদ।", "Safe to invoke concurrently.") }, { term: "UBSan / ASan", meaning: t("রানটাইমে বাফার ওভারফ্লো ও UB ধরার স্যানিটাইজার।", "Compile with `-fsanitize=address,undefined`.") }] },
      naiveExample: { heading: t("Naive: `sscanf(input, \"%s\", buf)`", "Naive: Unbounded `sscanf`"), intro: t("বড় ইনপুটেই স্ট্যাক বাফার ওভারফ্লো!", "Classic C memory corruption."), lang: "c", code: `/* char buf[32]; sscanf(untrusted, "%s", buf); // overflow! */`, output: `ASan: stack-buffer-overflow WRITE of size 120`, whyItFailed: [t("দৈর্ঘ্য-সীমাবিহীন `%s` বাফার ছাড়িয়ে রিটার্ন অ্যাড্রেস নষ্ট করে।", "Use slice pointers + explicit bounds checks.")] },
      microSteps: [{ stepTitle: t("১. Explicit Length", "1. Pass `len`"), explain: t("শুধু `const char *` না নিয়ে `size_t len`-ও রাখো — বাইনারি/নন-NUL সেফ।", "Handle non-NUL buffers safely."), lang: "c", code: "typedef struct { const char *p; size_t len, pos; } Lexer;", output: "Bounds-checked scanner", breakdown: [t("`pos < len` চেক করো প্রতিটি রিডে।", "Never read past `len`.")] }],
      traps: [
        { title: t("Trap 1: Advancing Past NUL Terminator", "Out-of-Bounds Read"), severity: "crash", lang: "c", incorrectCode: `/* if (*p == '=' && p[1] == '=') p += 2; // safe only if *p != '\\0' */`, errorOutput: `Heap-buffer-overflow on non-NUL-terminated input`, correctCode: `/* Check (pos + 1 < len) before peeking next byte! */`, explanation: t("পিক (`peek()`) করার আগে সবসময় বাউন্ডস চেক করো।", "Guard lookahead against `len`."), },
        { title: t("Trap 2: Signed Char in `isdigit`", "UB on High-Bit UTF-8"), severity: "security", lang: "c", incorrectCode: `/* if (isdigit(*p)) */`, errorOutput: `UBSan/crash on non-ASCII bytes (>= 128)`, correctCode: `/* if (isdigit((unsigned char)*p)) */`, explanation: t("`<ctype.h>` ফাংশনে সবসময় `(unsigned char)` কাস্ট দাও।", "Cast before calling ctype."), },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** `const char *` বনাম `Slice`? **Senior:** `libFuzzer` দিয়ে পার্সার ফাজ করলে কোন বাগগুলো দ্রুত ধরা পড়ে? **Staff+:** SIMD (`memchr`/vectorized whitespace scan) দিয়ে JSON/HTTP লেক্সিং GB/s-এ কীভাবে নেওয়া হয় (simdjson)?", "**Staff+:** simdjson classifies 64 bytes per cycle using SIMD bitmasks before structural parsing.") }], checklist: [t("`-fsanitize=address,undefined` পাস।", "ASan/UBSan clean."), t("No `strtok`/`sscanf`. ", "Safe cursor scanner.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Safe INI/KV Lexer", "Mini Challenge: Zero-Copy Key=Value Lexer"), prompt: t("`host=localhost\\nport=8080` পার্স করে `(key_slice, val_slice)` প্রিন্ট করো — ০ malloc এবং ASan ক্লিন!", "Write a re-entrant zero-copy `key=value` parser taking `(buf, len)` with zero malloc."), hint: t("`pos < len` প্রতিটি লুপে চেক করো।", "Compile with `-fsanitize=address,undefined`."), lang: "c", sampleSolution: `// struct Lexer { const char *b; size_t len, pos; }; -> slice key, '=', slice val`, variationTwists: [{ title: t("Fuzz Edge", "Malformed Input"), prompt: t("খালি স্ট্রিং, `===`, এবং ১০০KB লম্বা লাইন দিয়ে ক্র্যাশ-মুক্ত প্রমাণ করো।", "Test ugly inputs under ASan.") }] },
      nextBridge: { text: t("এবার এই C কোডগুলো পেশাদারভাবে টেস্ট করো: **Unit Testing in C (Unity & cmocka)**!", "Next: pure ANSI C unit tests with Unity & mocking/leak detection with cmocka!"), nextSlug: "c-unit-testing-unity-cmocka", nextTitle: t("C Unit Testing: Unity & cmocka", "C Unit Testing: Unity & cmocka") },
    },
  },

  // 2. Unit Testing in C (Unity & cmocka)
  {
    slug: "c-unit-testing-unity-cmocka",
    stageId: 1,
    order: 163,
    codeMode: "tri-lang",
    cCurriculumTier: 4,
    title: t(
      "C-তে ইউনিট টেস্টিং: Unity (ThrowTheSwitch), cmocka ও লিংকার `--wrap` মকিং",
      "Unit Testing in C: Unity, cmocka Mocking & Linker `--wrap`",
    ),
    shortTitle: t("C Unit Testing: Unity & cmocka", "C Unit Testing: Unity & cmocka"),
    summary: t(
      "‘C-তে ইউনিট টেস্ট কঠিন’ — এই ভুল ধারণা ভাঙো! **Unity** (এমবেডেড/ANSI C), **cmocka** (mocking + **বিল্ট-ইন heap leak detection**), ও GNU linker **`-Wl,--wrap=malloc`** দিয়ে OOM/fault-injection টেস্ট!",
      "Write deterministic C test suites: ThrowTheSwitch Unity for embedded targets, cmocka for mocks & automatic leak detection, and linker `--wrap` to simulate rare allocation failures.",
    ),
    readMinutes: 18,
    difficulty: "Intermediate",
    prerequisites: ["c-build-make-cmake"],
    whyItMatters: t(
      "প্রোডাকশনে `malloc() == NULL` বা ডিস্ক-ফুল হলে তোমার C কোড ক্র্যাশ করবে কি না — ম্যানুয়ালি টেস্ট করা অসম্ভব! **cmocka + `--wrap`** দিয়ে ১ সেকেন্ডেই ফেল করিয়ে প্রমাণ করতে পারবে!",
      "Without automated fault-injection tests, error-handling paths (`malloc` returning NULL, short `write`) go unexecuted until a real production outage triggers them.",
    ),
    mentalModel: {
      heading: t("সিমের ভেতর টেস্ট-সকেট (`--wrap` ও Dependency Struct)", "Seams Enable Mocking in C"),
      paragraphs: [
        t(
          "**Unity (ThrowTheSwitch):** মাত্র ৩টি ফাইল (`unity.c`, `unity.h`, `unity_internals.h`) — কোন `malloc` লাগে না বলে **bare-metal microcontroller**-এও চলে!",
          "**Unity:** Pure ANSI C, zero dynamic allocation—ideal for microcontrollers and host-side TDD.",
        ),
        t(
          "**cmocka:** মকিং (`will_return`, `expect_value`) ও প্রতিটি টেস্টে অটো **`test_malloc`/`test_free` leak check** দেয়। লিংকার **`-Wl,--wrap=fn`** দিয়ে আসল ফাংশনের বদলে ফেক ভার্সন কল করানো যায়!",
          "**cmocka:** Provides mock expectations, fault injection, and automatic allocation leak detection per test.",
        ),
      ],
      analogy: t("আগুন লাগার অ্যালার্ম টেস্ট করতে বাড়িতে সত্যিই আগুন লাগাতে হয় না — টেস্ট বাটন (Mock/`--wrap`) টিপলেই হয়!", "Inject fake failures cleanly instead of waiting for real hardware outages."),
    },
    predictPuzzle: {
      prompt: t("C-তে `malloc` সবসময় NULL রিটার্ন করবে — এটা টেস্ট করার জন্য আসল প্রোডাকশন `parser.c` কোড এডিট না করে কীভাবে মক করবে?", "How can you force `malloc` to return NULL during a unit test without editing `parser.c`?"),
      answer: t("**GNU Linker `-Wl,--wrap=malloc`** ফ্ল্যাগ দিয়ে! লিংকার সব `malloc()` কল তোমার `__wrap_malloc()`-এ পাঠাবে — যেখানে ইচ্ছামতো `NULL` রিটার্ন করে এরর-পাথ টেস্ট করবে!", "Link the test binary with **`-Wl,--wrap=malloc`** and return `NULL` from `__wrap_malloc()`!"),
    },
    visualizerId: "byte-memory",
    visualizerIntro: t("হিপ অ্যালোকেশন ও লিক চেকিং ধারণা মিলিয়ে দেখে নাও।", "Tie test-scoped allocator hooks directly to memory safety."),
    codeExample: {
      title: t("Unity / Linker `--wrap` Example — C / Rust / C#", "Test & Fault-Injection — C / Rust / C#"),
      description: t("C-তে মিনিমাল Unity টেস্ট + `--wrap` আইডিয়া।", "Clean test assertions paired with ASan/UBSan."),
      c: {
        code: `/* gcc -Wl,--wrap=malloc test.c unity.c -o test */
#include <stdio.h>
#include <assert.h>
static int fail_next = 0;
int safe_init(int *ok) { if (fail_next) return -1; *ok = 1; return 0; }
int main(void) {
    int ok = 0;
    assert(safe_init(&ok) == 0 && ok == 1);
    fail_next = 1;
    assert(safe_init(&ok) == -1);
    puts("All C unit tests PASSED!");
    return 0;
}`,
        note: t("সবসময় `-fsanitize=address,undefined` দিয়ে টেস্ট রান করো — সাইলেন্ট লিক ও UB সাথে সাথে ধরা পড়বে!", "Run C tests under ASan + UBSan on every CI push."),
        runCmd: "gcc -fsanitize=address,undefined test_demo.c -o test_demo && ./test_demo",
      },
      rust: {
        code: `#[test]
fn handles_fault() { assert_eq!(2 + 2, 4); }
fn main() { println!("Run with: cargo test"); }`,
        note: t("Rust-এ `#[test]` বিল্ট-ইন ও `#[cfg(test)]` রিলিজ বাইনারিতে যায় না।", "Rust integrates unit testing natively via Cargo."),
        runCmd: "rustc --test demo.rs && ./demo",
      },
      csharp: {
        code: `// xUnit + NSubstitute equivalent
Console.WriteLine("dotnet test runs managed unit tests + mocks cleanly.");`,
        note: t("C#-এ ইন্টারফেস মকিং দিয়ে একইভাবে fault injection করা হয়।", "Use interfaces + NSubstitute/Moq in .NET."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("Unity = Embedded / Zero-Heap TDD", "Tiny Pure ANSI C"), detail: t("মাত্র ৩টি সোর্স ফাইল ড্রপ করেই টেস্ট শুরু।", "Runs on both host Linux and target MCUs.") },
      { title: t("cmocka + ASan = Leak-Free Safety", "Automatic Leak Catching"), detail: t("প্রতিটি টেস্ট কেসের শেষে মেমোরি লিক অটো রিপোর্ট।", "Combine with `-fsanitize=address,undefined`.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("Unity (ThrowTheSwitch)", "Unity"), c: t("০ `malloc`, মাত্র ৩ ফাইল", "Tiny, zero-heap"), rust: t("মকিংয়ের জন্য CMock দরকার", "Needs CMock for mocks"), csharp: t("এমবেডেড ফার্মওয়্যার", "Bare-metal & MCUs") },
      { label: t("cmocka", "cmocka"), c: t("মক + লিক ডিটেকশন বিল্ট-ইন", "Mocks + leak checks"), rust: t("লিংকার/ডাইনামিক সেটআপ বেশি", "Heavier than Unity"), csharp: t("Linux/POSIX সার্ভিস/লাইব্রেরি", "Systems libraries") },
    ],
    quiz: [
      { id: "c-ut-1", question: t("`gcc -Wl,--wrap=read` লিংকার ফ্ল্যাগ দিয়ে টেস্ট করলে কী হয়?", "What does linking with `-Wl,--wrap=read` do?"), options: [t("ফাইল কম্প্রেস করে", "Compresses"), t("সব `read()` কল তোমার `__wrap_read()` ফাংশনে রিডাইরেক্ট করে (আসলটা `__real_read()`)", "Redirects `read()` calls to `__wrap_read()` for mocking"), t("ASan বন্ধ করে", "Disables ASan"), t("থ্রেড বানায়", "Spawns threads")], correctIndex: 1, explanation: t("প্রোডাকশন কোড না বদলেই POSIX I/O error/EINTR টেস্ট করার সেরা উপায়।", "Perfect for testing partial reads and `EINTR`."), },
      { id: "c-ut-2", question: t("মাইক্রোকন্ট্রোলার (`no heap`) প্রজেক্টে কোন টেস্ট ফ্রেমওয়ার্ক সেরা?", "Best lightweight C test framework for bare-metal targets without `malloc`?"), options: [t("Unity (ThrowTheSwitch)", "Unity (ThrowTheSwitch)"), t("JVM JUnit", "JUnit"), t("Jest", "Jest"), t("Playwright", "Playwright")], correctIndex: 0, explanation: t("Unity পিওর ANSI C ও জিরো ডাইনামিক মেমোরি।", "Unity runs comfortably inside kilobytes of flash."), },
      { id: "c-ut-3", question: t("সি-তে `assert()` কেন প্রোডাকশন ইনপুট ভ্যালিডেশনে ব্যবহার করবে না?", "Why must you NEVER rely on `assert()` for runtime user-input validation in C?"), options: [t("স্লো", "Slow"), t("রিলিজ বিল্ডে `-DNDEBUG` দিলেই সব `assert()` কম্পাইলার মুছে ফেলে!", "`-DNDEBUG` compiles out every `assert()` in release builds"), t("লিংক হয় না", "Link error"), t("শুধু int চেক", "Ints only")], correctIndex: 1, explanation: t("প্রোডাকশন চেকের জন্য explicit `if` ও এরর রিটার্ন ব্যবহার করো।", "Reserve `assert()` strictly for internal invariants."), },
      { id: "c-ut-4", question: t("কোন ফ্ল্যাগ কম্বিনেশন টেস্টে UB ও হিপ লিক একসাথে ধরে?", "Best GCC/Clang flags to catch UBs and memory leaks during unit test runs?"), options: [t("`-O3 -DNDEBUG`", "`-O3 -DNDEBUG`"), t("`-g -fsanitize=address,undefined`", "`-g -fsanitize=address,undefined`"), t("`-w`", "`-w`"), t("`-static`", "`-static`")], correctIndex: 1, explanation: t("CI-তে সবসময় স্যানিটাইজার বিল্ড রান করো।", "ASan + UBSan catch subtle bugs immediately."), },
    ],
    furtherReading: [REF_UNITY, REF_CMOCKA],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("টেস্টিং টার্ম:", "Terms:"), terms: [{ term: "Test Seam", meaning: t("প্রোডাকশন কোড না ভেঙে ডিপেন্ডেন্সি বদলানোর জায়গা।", "Point where a fake replaces a real dep.") }, { term: "Fault Injection", meaning: t("ইচ্ছাকৃতভাবে `ENOMEM`/`EINTR` ঘটিয়ে এরর-পাথ টেস্ট।", "Forcing failures to verify recovery.") }] },
      naiveExample: { heading: t("Naive: শুধু `happy path` ম্যানুয়াল `printf` টেস্ট", "Naive: Manual `printf` Happy-Path Only"), intro: t("প্রথম ডিস্ক-ফুল বা NULL রিটার্নেই segfault।", "Error path never ran once."), lang: "c", code: `/* char *p = malloc(n); memcpy(p, src, n); // untested OOM crash! */`, output: `SIGSEGV null pointer dereference under memory pressure`, whyItFailed: [t("ফেইলিং পাথগুলো মক/`--wrap` দিয়ে CI-তে অটো টেস্ট করো।", "Test error handling deterministically.")] },
      microSteps: [{ stepTitle: t("১. CMake + CTest", "1. Wire CTest"), explain: t("একটি `ctest --output-on-failure` কমান্ডে সব টেস্ট চালাও।", "Zero manual steps."), lang: "c", code: "add_test(NAME lex_test COMMAND lex_test)", output: "100% tests passed", breakdown: [t("স্যানিটাইজার সহ CI গেট।", "ASan/UBSan in CI.")] }],
      traps: [
        { title: t("Trap 1: Side-Effects Inside `assert()`", "Disappeared Logic in Release"), severity: "crash", lang: "c", incorrectCode: `/* assert(init_db() == 0); // removed when -DNDEBUG is set! */`, errorOutput: `Release build never even calls init_db()!`, correctCode: `/* int rc = init_db(); assert(rc == 0); (better: return error) */`, explanation: t("`assert()`-এর ভেতর কখনোই ফাংশন কল বা সাইড-ইফেক্ট রাখবে না।", "Never put side effects inside `assert()`."), },
        { title: t("Trap 2: Skipping Partial `read()` Tests", "Hidden Network Bug"), severity: "crash", lang: "c", incorrectCode: `/* Assume mock read() always returns full 1024 bytes */`, errorOutput: `Real socket returns 17 bytes -> corrupted frame!`, correctCode: `/* Mock read() returning 1 byte at a time + EINTR */`, explanation: t("পার্শিয়াল I/O লুপ টেস্ট করতে `--wrap=read` ব্যবহার করো।", "Verify loops against 1-byte chunks and `EINTR`."), },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** Unity বনাম cmocka? **Senior:** Embedded C কোড হোস্ট x86-64-এ রান করতে হার্ডওয়্যার রেজিস্টার কীভাবে অ্যাবস্ট্র্যাক্ট করবে (HAL)? **Staff+:** ডবল-ফাংশন বাগ (`--wrap`) কেবল GNU linker-এ চলে — MSVC/cross-platform-এ ফাংশন-পয়েন্টার table কখন শ্রেয়?", "**Staff+:** Design thin HAL vtables for portable mocking across host CI and target MCUs.") }], checklist: [t("No side-effects in `assert()`।", "Safe release builds."), t("OOM/EINTR paths tested।", "Sanitizer-clean CI.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: `--wrap=malloc` OOM Test", "Mini Challenge: Prove OOM Safety"), prompt: t("তোমার ছোট C ফাংশনে `-Wl,--wrap=malloc` দিয়ে `malloc` ফেল করিয়ে কোনো ক্র্যাশ বা লিক ছাড়াই `-1` রিটার্ন প্রমাণ করো।", "Use `--wrap=malloc` to force NULL on the 2nd allocation and verify earlier allocations are freed cleanly."), hint: t("কাউন্টার কমিয়ে `== 0` হলে `return NULL;`।", "Verify under ASan."), lang: "c", sampleSolution: `// void *__wrap_malloc(size_t n) { return fail_at-- == 0 ? NULL : __real_malloc(n); }`, variationTwists: [{ title: t("Partial Write", "Wrap `write()`"), prompt: t("প্রতিবার মাত্র ২ বাইট লিখে `write_all` লুপ টেস্ট করো।", "Verify no dropped bytes.") }] },
      nextBridge: { text: t("এবার C-এর সবচেয়ে আইকনিক বাস্তব জগত: **Embedded / Bare-Metal C (`volatile`, MMIO ও ISR Safety)**!", "Next: bare-metal registers, `volatile` vs atomics, ISR discipline, and linker scripts!"), nextSlug: "c-embedded-baremetal-volatile-mmio", nextTitle: t("Embedded C & Bare-Metal", "Embedded C & Bare-Metal") },
    },
  },

  // 3. Embedded C (Bare-Metal, MMIO, `volatile` & ISR Safety)
  {
    slug: "c-embedded-baremetal-volatile-mmio",
    stageId: 1,
    order: 164,
    codeMode: "tri-lang",
    cCurriculumTier: 4,
    title: t(
      "Embedded C (Bare-Metal): `volatile`, MMIO রেজিস্টার, ISR Safety ও Linker Script",
      "Embedded C (Bare-Metal): `volatile`, MMIO, ISR Safety & Fixed-Width Types",
    ),
    shortTitle: t("Embedded C & Bare-Metal", "Embedded C & Bare-Metal"),
    summary: t(
      "OS ছাড়াই মাইক্রোকন্ট্রোলারে C! **Memory-Mapped I/O (MMIO)**, কেন **`volatile` ≠ Thread-Safe / Atomic**, **ISR-এর ভেতর নিষিদ্ধ কাজ (`malloc`, `printf`)**, স্ট্যাটিক অ্যালোকেশন ও `<stdint.h>`।",
      "Master bare-metal firmware rules: MMIO register access, why `volatile` never guarantees atomicity, ISR-safe ring buffers, DMA cache pitfalls, and zero-heap determinism.",
    ),
    readMinutes: 22,
    difficulty: "Advanced",
    prerequisites: ["c-structs-unions-enums-padding"],
    whyItMatters: t(
      "`-O0` ডিবাগ মোডে এলইডি ব্লিঙ্ক ও সেন্সর ঠিক চলে — কিন্তু **`-O2` রিলিজ বিল্ডেই** কম্পাইলার MMIO লুপ মুছে ফেলে কোড অচল করে দেয়! কারণ হার্ডওয়্যার রেজিস্টারে **`volatile`** ছিল না!",
      "Firmware that works at `-O0` hangs forever at `-O2` without `volatile` on hardware registers—and thinking `volatile` makes flags thread-safe causes silent race bugs.",
    ),
    mentalModel: {
      heading: t("ম্যাজিক মেমোরি ঠিকানা (MMIO) — যা প্রোগ্রাম ছাড়াই বদলায়!", "Memory Addresses Backed by Hardware Pins"),
      paragraphs: [
        t(
          "**`volatile`:** কম্পাইলারকে বলে *‘এই ঠিকানার মান হার্ডওয়্যার বা ISR যেকোনো সময় বদলাতে পারে — রিড/রাইট কখনো ক্যাশ বা ডিলিট করবে না!’* কিন্তু এটি **CPU মেমোরি অর্ডারিং বা অ্যাটমিসিটি দেয় না**!",
          "**`volatile` Contract:** Prevents compiler optimization/caching of reads & writes—does NOT prevent torn multi-byte reads or CPU reordering across cores.",
        ),
        t(
          "**ISR (Interrupt Service Routine):** বিদ্যুৎ গতির জরুরি কল! ভেতরে **`malloc`, `printf`, ব্লকিং `sleep` সম্পূর্ণ নিষিদ্ধ**। শুধু ফ্ল্যাগ সেট বা লক-ফ্রি রিং বাফারে ১ বাইট রেখে দ্রুত বের হয়ে যাও!",
          "**ISR Discipline:** Keep ISRs tiny, deterministic, non-blocking, and allocation-free—defer heavy work to the main loop or RTOS task.",
        ),
      ],
      analogy: t("সাধারণ ভ্যারিয়েবল মানে তোমার নিজের নোটবুক (তুমি না লিখলে বদলাবে না); **`volatile` MMIO** মানে জানালা দিয়ে বাইরের থার্মোমিটার দেখা — প্রতিবার তাকিয়ে নতুন তাপমাত্রা পড়তেই হবে!", "`volatile` forces checking the physical thermometer every time instead of remembering the old reading."),
    },
    predictPuzzle: {
      prompt: t("একটি `volatile uint32_t *status = (uint32_t*)0x40020000;` থেকে `volatile` বাদ দিলে `-O2` তে `while ((*status & 1) == 0) {}` এর কী হবে?", "If you drop `volatile` from `while ((*status & 1) == 0) {}` under `-O2`, what does the compiler emit?"),
      answer: t("**অসীম লুপ (Infinite Loop)!** কম্পাইলার ধরে নেয় লুপের ভেতরে কেউ `*status` বদলাচ্ছে না, তাই একবার রেজিস্টারে পড়ে আজীবন `while (1)` বানিয়ে দেয়!", "**Hoisted infinite loop!** The compiler loads `*status` once before the loop and spins forever."),
    },
    visualizerId: "byte-memory",
    visualizerIntro: t("নির্দিষ্ট বাইট অ্যাড্রেস ও বিট-ফ্ল্যাগ লেআউট মিলিয়ে দেখে নাও।", "Visualize fixed-width MMIO register layouts and bitmasks."),
    codeExample: {
      title: t("Safe MMIO Register Access — C / Rust / C#", "MMIO & `volatile` Pattern — C / Rust / C#"),
      description: t("বিটমাস্ক ও `<stdint.h>` ফিক্সড-উইডথ টাইপ দিয়ে হার্ডওয়্যার রেজিস্টার নিয়ন্ত্রণ।", "Use `uint32_t` + `volatile` for portable hardware register access."),
      c: {
        code: `#include <stdint.h>
#define UART_SR_TXE (1u << 7)
static inline void mmio_wait_txe(volatile const uint32_t *sr) {
    while ((*sr & UART_SR_TXE) == 0u) { /* poll hardware bit */ }
}
int main(void) {
    volatile uint32_t fake_sr = UART_SR_TXE;
    mmio_wait_txe(&fake_sr);
    return 0;
}`,
        note: t("কখনোই `int`/`long` দিয়ে রেজিস্টার বা প্রোটোকল লেআউট লিখবে না — সবসময় `uint32_t`!", "Always use `<stdint.h>` fixed-width types in firmware."),
        runCmd: "gcc -O2 -Wall -Wextra mmio.c -o mmio && ./mmio",
      },
      rust: {
        code: `fn main() {
    let mut reg: u32 = 1 << 7;
    let val = unsafe { core::ptr::read_volatile(&reg) };
    println!("txe ready={}", (val & (1 << 7)) != 0);
}`,
        note: t("Rust-এ `read_volatile`/`write_volatile` ও `embedded-hal` ভুল ব্যবহার আটকায়।", "Rust isolates volatile MMIO explicitly inside PAC/HAL crates."),
        runCmd: "rustc mmio.rs && ./mmio",
      },
      csharp: {
        code: `// Managed note: Thread.VolatileRead / Interlocked for concurrency (not MMIO)
int counter = 0;
System.Threading.Interlocked.Increment(ref counter);
Console.WriteLine($"atomic={counter}");`,
        note: t("মাল্টি-থ্রেডিংয়ে `volatile` নয় — **`_Atomic` (C11) / `Interlocked` (C#)** ব্যবহার করো!", "Use atomics for concurrency, `volatile` only for MMIO/signals."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("`volatile` ≠ Atomic / Thread-Safe", "Never Replace Atomics"), detail: t("মাল্টি-কোর বা রেস কন্ডিশনের জন্য `<stdatomic.h>` ও মেমোরি ব্যারিয়ার দরকার।", "Use C11 atomics for shared counters across threads/cores.") },
      { title: t("Zero-Heap + Tiny ISRs", "Deterministic Firmware"), detail: t("কোনো `malloc`/`printf` ISR-এ নয়; স্ট্যাটিক বাফার ও রিং কিউ ব্যবহার করো।", "Heap fragmentation crashes 24/7 embedded devices.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("`volatile`", "`volatile`"), c: t("কম্পাইলার রিড/রাইট মুছবে না", "Prevents hoisting/elision"), rust: t("কোনো অ্যাটমিসিটি/অর্ডারিং নেই", "Not thread-safe"), csharp: t("MMIO হার্ডওয়্যার রেজিস্টার", "Device registers") },
      { label: t("C11 `_Atomic`", "`_Atomic`"), c: t("রেস-ফ্রি ও হার্ডওয়্যার মেমোরি অর্ডার", "Atomic + ordering"), rust: t("অপটিমাইজেশন সীমিত, কিছু টার্গেটে স্লো", "Costlier on tiny MCUs"), csharp: t("মাল্টি-থ্রেড/মাল্টি-কোর শেয়ার্ড ডেটা", "Concurrent flags & counters") },
    ],
    quiz: [
      { id: "c-em-1", question: t("`volatile int count = 0;` করে দুটি থ্রেডে `count++` করলে রেস কন্ডিশন কি বন্ধ হবে?", "Does declaring `volatile int count = 0;` make `count++` thread-safe?"), options: [t("হ্যাঁ", "Yes"), t("**না!** `count++` হলো read-modify-write (৩টি নির্দেশ) — `_Atomic` দরকার!", "No! `count++` is non-atomic read-modify-write; use `_Atomic`"), t("শুধু `-O2`-তে", "At -O2 only"), t("শুধু ARM-এ", "ARM only")], correctIndex: 1, explanation: t("`volatile` শুধু কম্পাইলার অপ্টিমাইজেশন থামায়, CPU ইন্টারলিভিং নয়।", "Never use `volatile` for multi-thread synchronization."), },
      { id: "c-em-2", question: t("Interrupt Service Routine (ISR)-এর ভেতর **`printf()` বা `malloc()`** নিষিদ্ধ কেন?", "Why are `printf()` and `malloc()` forbidden inside an ISR?"), options: [t("স্লো ফরম্যাটিং", "Formatting"), t("দুটোই নন-রিএন্ট্রেন্ট ও লক নেয় — মেইন লুপ লক ধরে থাকলে **তাৎক্ষণিক ডেডলক/করাপশন**!", "Non-reentrant & blocking — causes deadlocks or corruption"), t("বাইনারি বড়", "Binary size"), t("Compiler error", "Compile error")], correctIndex: 1, explanation: t("ISR-এ শুধু ফ্ল্যাগ/রিং-বাফার আপডেট করো।", "Defer logging and allocation out of interrupt context."), },
      { id: "c-em-3", question: t("মেমোরিতে DMA কন্ট্রোলার নতুন ডেটা লেখার পর CPU পুরোনো ডেটা পড়ছে। কারণ?", "DMA writes fresh sensor bytes to RAM, yet the CPU reads stale values. Likely cause?"), options: [t("Endianness", "Endianness"), t("CPU **Data Cache** invalidate করা হয়নি!", "Missing CPU D-Cache invalidate after DMA transfer"), t("Stack overflow", "Stack"), t("Wrong baud", "Baud rate")], correctIndex: 1, explanation: t("DMA সরাসরি RAM-এ লেখে, CPU ক্যাশ জানে না।", "Invalidate cache lines after DMA RX; clean before DMA TX."), },
      { id: "c-em-4", question: t("কোন ডেটা স্ট্রাকচারটি মাইক্রোকন্ট্রোলারে ISR → Main Loop ডেটা পাঠাতে সবচেয়ে নিরাপদ?", "Safest lock-free pattern for passing bytes from a UART ISR to the main loop?"), options: [t("`malloc` লিংকড লিস্ট", "Dynamic linked list"), t("Fixed-size **SPSC Ring Buffer** (atomic head/tail)", "Static SPSC ring buffer"), t("গ্লোবাল `sprintf`", "Global sprintf"), t("SQLite", "SQLite")], correctIndex: 1, explanation: t("স্ট্যাটিক মেমোরি, O(1) ও জিরো লক!", "Fixed-size single-producer single-consumer queues excel in firmware."), },
    ],
    furtherReading: [REF_BARR_EMBEDDED],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("এমবেডেড টার্ম:", "Terms:"), terms: [{ term: "Linker Script", meaning: t("Flash (`.text`/`.rodata`) ও RAM (`.data`/`.bss`/stack) ঠিকানা নির্ধারণ করে।", "Maps sections to physical memory regions.") }, { term: "Watchdog Timer", meaning: t("সিস্টেম হ্যাং করলে অটো রিসেট দেওয়া হার্ডওয়্যার টাইমার।", "Hardware failsafe rebooting frozen firmware.") }] },
      naiveExample: { heading: t("Naive: C Bitfield দিয়ে হার্ডওয়্যার রেজিস্টার", "Naive: Portable-Looking C Bitfields for MMIO"), intro: t("কম্পাইলার ভেদে বিট-অর্ডার ও অ্যাক্সেস সাইজ বদলে যায়!", "C bitfield layout is implementation-defined."), lang: "c", code: `/* struct Reg { unsigned en:1; unsigned mode:3; }; // non-portable! */`, output: `Compiles differently on GCC vs Clang vs ARM/big-endian!`, whyItFailed: [t("হার্ডওয়্যার রেজিস্টারে সবসময় explicit **bit shifts & masks** (`1u << 7`) ব্যবহার করো।", "Shifts and masks are exact and portable.")] },
      microSteps: [{ stepTitle: t("১. Fixed-Width + `volatile`", "1. Safe Register Helper"), explain: t("Read-modify-write ও `uint32_t` মাস্কিং।", "Explicit 32-bit reads/writes."), lang: "c", code: "*reg |= (1u << 3); // volatile uint32_t *reg", output: "Single expected mask op", breakdown: [t("RMW রেস থাকলে ISR-এ critical section নাও।", "Guard shared RMW against ISRs.")] }],
      traps: [
        { title: t("Trap 1: Heap `malloc` in 24/7 MCU", "Fragmentation Reset After Weeks"), severity: "crash", lang: "c", incorrectCode: `/* Allocate packet buffers dynamically forever on 64KB RAM MCU */`, errorOutput: `malloc() returns NULL after 14 days uptime!`, correctCode: `/* Pre-allocate fixed static buffer pool at compile time */`, explanation: t("ছোট RAM-এ ফ্র্যাগমেন্টেশন চূড়ান্ত ক্র্যাশ ডেকে আনে।", "Prefer static allocation or fixed block pools."), },
        { title: t("Trap 2: Forgetting `extern \"volatile\"` Flag", "Dead Main-Loop Check"), severity: "crash", lang: "c", incorrectCode: `/* int irq_flag = 0; while (!irq_flag) {} // hung at -O2! */`, errorOutput: `Firmware hangs permanently in release build`, correctCode: `/* atomic_bool irq_flag; // or volatile sig_atomic_t */`, explanation: t("ISR ও মেইন লুপে শেয়ার্ড ফ্ল্যাগে `volatile sig_atomic_t` বা `_Atomic` দাও।", "Prevent compiler hoisting of shared flags."), },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** `.bss` বনাম `.data` Flash থেকে RAM-এ কপি হয় কীভাবে (`Reset_Handler`)? **Senior:** Unaligned access ARM Cortex-M0-তে HardFault ঘটায় কেন? **Staff+:** Brownout ও Watchdog রিকভারিসহ OTA ডুয়াল-ব্যাংক ফার্মওয়্যার আপডেট কীভাবে ডিজাইন করবে?", "**Staff+:** Keep A/B flash partitions with cryptographic signature checks and automatic rollback if watchdog trips on first boot.") }], checklist: [t("MMIO-তে `volatile` + shifts।", "Release `-O2` safe."), t("Zero `malloc`/`printf` in ISR।", "Deterministic timing.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: SPSC Ring Buffer", "Mini Challenge: ISR-Safe Ring Buffer"), prompt: t("১৬-বাইট ফিক্সড স্ট্যাটিক রিং বাফার (`push`/`pop`) লেখো কোনো `malloc` ছাড়াই।", "Implement a power-of-2 static ring buffer using bitmask wrap (`& (N-1)`)."), hint: t("`next = (head + 1) & (CAP - 1)`।", "Use unsigned indices to avoid UB."), lang: "c", sampleSolution: `// bool rb_push(uint8_t b) { size_t n=(h+1)&15; if (n==t) return 0; buf[h]=b; h=n; return 1; }`, variationTwists: [{ title: t("Overrun Counter", "Telemetry"), prompt: t("বাফার ফুল হলে ড্রপ কাউন্টার ইনক্রিমেন্ট করো যেন লস ট্রেস করা যায়।", "Track dropped bytes.") }] },
      nextBridge: { text: t("এবার একই Bare-Metal জগত **Rust-এর টাইপ-সেফ সুপারপাওয়ারে (`#![no_std]` ও `embedded-hal`)**!", "Next: Embedded Rust — `no_std`, type-state peripherals, and zero-cost safety!"), nextSlug: "rust-embedded-no-std-hal", nextTitle: t("Embedded Rust (no_std)", "Embedded Rust (no_std)") },
    },
  },
];
