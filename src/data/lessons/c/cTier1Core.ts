import type { LessonData } from "@/types/content";

export const C_TIER1_LESSONS: LessonData[] = [
  // =========================================================================
  // LESSON 36: Pointer Arithmetic, Array Decay, void* & Safe C Strings
  // =========================================================================
  {
    slug: "c-pointers-arithmetic-strings",
    stageId: 1,
    order: 36,
    cCurriculumTier: 1,
    codeMode: "c-only",
    title: {
      bn: "Pointer Arithmetic, Array Decay, `void*` ও নিরাপদ C Strings",
      en: "Pointer Arithmetic, Array Decay, `void*` & Safe C Strings",
    },
    shortTitle: {
      bn: "Pointer Arithmetic ও Strings",
      en: "Pointer Arithmetic & Strings",
    },
    summary: {
      bn: "কেন `p + 1` ১ বাইট নয় বরং `sizeof(*p)` বাইট এগোয়, কীভাবে অ্যারে পয়েন্টারে decay হয়, `void*` কীভাবে generic মেমোরি ধরে, এবং কেন `'\\0'`-টার্মিনেটেড `char[]` আর রিড-অনলি string literal-এর পার্থক্য না জানলে Segfault বা Buffer Overflow ঘটে।",
      en: "Master how `p + 1` scales by `sizeof(*p)`, when arrays decay to pointers, how `void*` carries untyped addresses, why mutating a string literal crashes, and how `snprintf` and bounded length checks prevent classic `strcpy`/`gets` overflows.",
    },
    readMinutes: 16,
    difficulty: "Intermediate",
    prerequisites: ["c-functions-scope-arrays", "pointers-and-references"],
    whyItMatters: {
      bn: "C-তে আলাদা কোনো built-in `String` ক্লাস নেই — প্রতিটি স্ট্রিং আসলে মেমোরিতে পাশাপাশি বসা কিছু `char` বাইট যার শেষে একটি শূন্য বাইট (`'\\0'`) থাকে। গত ৪০ বছরে OS, ব্রাউজার ও নেটওয়ার্ক সার্ভারে যত ভয়াবহ Buffer Overflow CVE এসেছে, তার বিশাল অংশের মূল কারণ পয়েন্টার অ্যারিথমেটিক আর নাল-টার্মিনেটর (`'\\0'`) ভুল বোঝা।",
      en: "C has no built-in `String` object—every C string is just contiguous `char` bytes ending in a `'\\0'` sentinel. Misunderstanding pointer scaling, array decay, or buffer boundaries is the root cause behind decades of high-severity memory corruption CVEs.",
    },
    mentalModel: {
      heading: {
        bn: "পয়েন্টার যোগ মানে 'পরের এলিমেন্টে লাফ', আর C String মানে '`'\\0'` পর্যন্ত হাঁটা'",
        en: "Pointer Math Jumps by Element Width, and a C String Is a Walk Until `'\\0'`",
      },
      paragraphs: [
        {
          bn: "যদি `int *p` ঠিকানা `0x1000`-এ থাকে (যেখানে `sizeof(int) == 4`), তবে `p + 1`-এর মান `0x1001` নয় — বরং **`0x1004`**! কম্পাইলার সবসময় `p + k`-কে `address(p) + k * sizeof(*p)` হিসেবে হিসাব করে। আবার একই অ্যারের দুটি পয়েন্টার বিয়োগ করলে (`end - start`) ফলাফল বাইট নয়, বরং মাঝখানে কয়টি **এলিমেন্ট** আছে (`ptrdiff_t`) তা পাওয়া যায়।",
          en: "If an `int *p` holds address `0x1000` (with 4-byte `int`), `p + 1` evaluates to **`0x1004`**, not `0x1001`. The compiler automatically scales every offset by `sizeof(*p)`. Subtracting two pointers into the same array (`end - start`) yields a `ptrdiff_t` count of **elements**, not bytes.",
        },
        {
          bn: "বেশিরভাগ এক্সপ্রেশনে অ্যারের নাম নিজে থেকেই তার প্রথম এলিমেন্টের পয়েন্টারে রূপান্তরিত হয় — একে **Array-to-Pointer Decay** বলে (`arr` → `&arr[0]`)। তাই `a[i]` আসলে সিনট্যাকটিক সুগার, যার আসল অর্থ `*(a + i)`! তবে তিনটি জায়গায় অ্যারে decay হয় না: `sizeof(arr)`, `&arr` (পুরো অ্যারের ঠিকানা), এবং `char s[] = \"hi\";` ইনিশিয়ালাইজেশনে।",
          en: "In most expressions an array name implicitly converts (**decays**) to a pointer to its first element (`&arr[0]`), making `a[i]` literally equivalent to `*(a + i)`. The three exceptions where an array does **not** decay are `sizeof(arr)`, `&arr` (address of the whole array), and a string literal initializing a `char[]` array.",
        },
        {
          bn: "**`void *`** হলো C-এর ইউনিভার্সাল ঠিকানা ধারক (`memcpy`, `malloc`, `qsort` সবাই এটি ব্যবহার করে), কিন্তু এতে কোনো টাইপ-সাইজ না থাকায় স্ট্যান্ডার্ড C17-এ সরাসরি `*vp` বা `vp + 1` করা যায় না — আগে নির্দিষ্ট টাইপে (যেমন `const unsigned char *`) কাস্ট করতে হয়। আর C স্ট্রিং-এ দুটি রূপ সম্পূর্ণ আলাদা: `char buf[] = \"hi\";` Stack-এ মিউটেবল কপি তৈরি করে, কিন্তু `const char *lit = \"hi\";` প্রোগ্রামের **Read-Only Data (`.rodata`)** সেগমেন্টে থাকা লিটারালকে দেখায় — তাতে লিখলেই Segmentation Fault!",
          en: "**`void *`** is C's generic address carrier (`malloc`, `memcpy`, `qsort`), but because it carries no element width, ISO C forbids dereferencing `*vp` or computing `vp + 1` until you convert it to a typed pointer like `const unsigned char *`. For strings, never confuse `char buf[] = \"hi\"` (mutable stack array) with `const char *lit = \"hi\"` (pointer into read-only `.rodata` memory where any write triggers UB and usually a segfault).",
        },
      ],
      analogy: {
        bn: "একটি ট্রেনের বগিগুলোকে অ্যারে ভাবো: `int *p` হলো বগির দরজার সামনে দাঁড়ানো টিটি। `p + 1` বললে সে ১ ফুট নয়, পুরো **একটি বগি** পেরিয়ে পরের দরজায় যায়। আর `'\\0'` হলো ট্রেনের শেষের লাল গার্ড-ভ্যান — লাল ভ্যানটা খুলে ফেললে (`'\\0'` হারিয়ে গেলে) টিটি পরের অজানা ট্র্যাকে হাঁটতেই থাকবে!",
        en: "Think of an array as train cars: `p + 1` steps forward by one whole car (`sizeof(*p)`), not one foot. The `'\\0'` byte is the red caboose—remove it and `strlen` walks straight off the train into whatever sits next in memory.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে অনুমান করো: `int nums[4] = {10, 20, 30, 40};` এর জন্য `int *p = nums; printf(\"%d %td\\n\", *(p + 2), (&nums[4] - p));` কী প্রিন্ট করবে? আর `&nums[4]` তৈরি করা কি বৈধ?",
        en: "Predict first: given `int nums[4] = {10, 20, 30, 40};` and `int *p = nums;`, what does `printf(\"%d %td\\n\", *(p + 2), (&nums[4] - p));` print—and is forming `&nums[4]` even legal in C?",
      },
      answer: {
        bn: "প্রিন্ট করবে **`30 4`**! C স্ট্যান্ডার্ড অ্যারের ঠিক **এক ঘর পরের** ঠিকানা (`&nums[4]`, one-past-the-end pointer) তৈরি ও তুলনা করাকে সম্পূর্ণ বৈধ বলে (যদিও তাকে dereference `*(&nums[4])` করা UB)। আর `&nums[4] - p` বাইট (16) নয়, এলিমেন্ট সংখ্যা **`4`** দেয়!",
        en: "It prints **`30 4`**! ISO C explicitly permits forming and comparing a one-past-the-end pointer (`&nums[4]`) as a loop sentinel (dereferencing it is UB), and pointer subtraction yields **`4`** elements rather than 16 bytes.",
      },
    },
    visualizerId: "c-pointer-string",
    visualizerIntro: {
      bn: "নিচের ভিজ্যুয়ালাইজারে `char buf[6] = \"HELLO\"` মেমোরি ব্লকে `p++` ও `p--` চেপে পয়েন্টার সরাও এবং `p - buf` ও `*p` লক্ষ করো। এরপর **Missing `'\\0'` Buffer Over-Read Trap** চালু করে দেখো কীভাবে `strlen(buf)` `0x1005` পেরিয়ে পাশের Stack বাইট পড়ে ফেলে!",
      en: "Step `p++` and `p--` across `char buf[6] = \"HELLO\"` below to watch `*p` and `p - buf` update live, then toggle the **Missing `'\\0'` Buffer Over-Read Trap** to see `strlen(buf)` march straight past `0x1005` into adjacent stack bytes!",
    },
    codeExample: {
      title: {
        bn: "পয়েন্টার অ্যারিথমেটিক, `void*` হেক্স ডাম্প ও `snprintf` দিয়ে নিরাপদ স্ট্রিং (C17)",
        en: "Pointer Arithmetic, `void*` Byte Inspection & Safe `snprintf` Formatting (C17)",
      },
      description: {
        bn: "স্কেলড পয়েন্টার লুপ, পোর্টেবল bounded length চেক, `void*` দিয়ে যেকোনো অবজেক্টের বাইট পড়া, এবং `snprintf`-এ ট্রাঙ্কেশন ডিটেকশন একসাথে।",
        en: "A runnable C17 program combining scaled pointer traversal, portable bounded string length, a `void*` raw-byte inspector, and truncation-checked `snprintf`.",
      },
      c: {
        code: `#include <stddef.h>
#include <stdint.h>
#include <stdio.h>
#include <string.h>

// Portable C17 bounded strlen (POSIX provides strnlen)
static size_t bounded_strlen(const char *s, size_t max_len) {
    const char *nul = memchr(s, '\\0', max_len);
    return nul ? (size_t)(nul - s) : max_len;
}

// Generic byte viewer using const void *
static void dump_bytes(const void *ptr, size_t byte_len) {
    const unsigned char *bytes = (const unsigned char *)ptr;
    for (size_t i = 0; i < byte_len; i++) {
        printf("%02X%s", bytes[i], (i + 1 < byte_len) ? " " : "\\n");
    }
}

int main(void) {
    int scores[4] = {10, 20, 30, 40};
    const int *end = scores + 4; // one-past-the-end sentinel is legal
    int sum = 0;
    for (const int *p = scores; p < end; p++) {
        sum += *p;
    }
    printf("sum=%d, count=%td, stride=%zu bytes\\n",
           sum, (ptrdiff_t)(end - scores), sizeof(*scores));

    // Read-only literal vs mutable stack buffer
    const char *tag = "SYSTEMS";
    char out[12];
    int needed = snprintf(out, sizeof(out), "[%s:2026]", tag);
    if (needed < 0 || (size_t)needed >= sizeof(out)) {
        printf("truncated: needed=%d, stored=\\"%s\\" (len=%zu)\\n",
               needed, out, bounded_strlen(out, sizeof(out)));
    }

    uint32_t sample = 0x11223344u;
    printf("sample bytes: ");
    dump_bytes(&sample, sizeof(sample));
    return 0;
}`,
        note: {
          bn: "খেয়াল করো: `out[12]` ছোট হওয়ায় `snprintf` কখনোই বাফার ওভারফ্লো করেনি — বরং শেষে নিশ্চিতভাবে `'\\0'` বসিয়েছে এবং কত বাইট লাগতো (`needed = 14`) তা ফেরত দিয়েছে!",
          en: "Because `out` holds only 12 bytes, `snprintf` safely truncates, guarantees a trailing `'\\0'`, and returns `needed = 14` so your code immediately detects truncation.",
        },
        runCmd: "gcc -Wall -Wextra -std=c17 ptr_strings.c -o ptr_strings && ./ptr_strings",
      },
      rust: {
        code: `// This lesson focuses on C17 pointers, array decay, and null-terminated strings.
fn main() {
    println!("Switch to the C tab for the runnable C17 example.");
}`,
        note: {
          bn: "এই লেসনটি C-কেন্দ্রিক (`c-only` মোডে Rust ট্যাব লুকানো থাকে)।",
          en: "This lesson is C-focused (hidden under `c-only` mode).",
        },
        runCmd: "rustc note.rs && ./note",
      },
      csharp: {
        code: `// This lesson focuses on C17 pointers, array decay, and null-terminated strings.
Console.WriteLine("Switch to the C tab for the runnable C17 example.");`,
        note: {
          bn: "এই লেসনটি C-কেন্দ্রিক (`c-only` মোডে C# ট্যাব লুকানো থাকে)।",
          en: "This lesson is C-focused (hidden under `c-only` mode).",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "`p + n` সবসময় `sizeof(*p)` দিয়ে গুণ হয়", en: "`p + n` Always Scales by `sizeof(*p)`" },
        detail: {
          bn: "`int*` যোগ করলে ৪ বাইট, `double*` যোগ করলে ৮ বাইট এগোয়; বাইট-লেভেল হিসাব করতে হলে `unsigned char*`-এ রূপান্তর করো।",
          en: "Adding 1 to `int*` advances 4 bytes while `double*` advances 8; cast to `unsigned char*` whenever you genuinely need single-byte stepping.",
        },
      },
      {
        title: { bn: "ফাংশনে অ্যারে পাঠালে সাইজ হারিয়ে যায় (Decay)", en: "Array Decay Drops Length Across Function Calls" },
        detail: {
          bn: "`void f(int a[10])` ভেতরে আসলে `int *a`; তাই অ্যারের সাথে সবসময় আলাদা `size_t len` প্যারামিটার পাঠাও।",
          en: "In a parameter list `int a[10]` silently adjusts to `int *a`, so always pass `(const T *ptr, size_t len)` as a pair.",
        },
      },
      {
        title: { bn: "String Literal সবসময় `const char *` দিয়ে ধরো", en: "Always Type String Literals as `const char *`" },
        detail: {
          bn: "লিটারাল `.rodata` রিড-অনলি মেমোরিতে থাকে; `const` লিখলে ভুলে `s[0] = 'X'` লিখতে গেলেই কম্পাইলার আটকে দেবে।",
          en: "Marking literals `const char *` turns a runtime segfault on write into an immediate compile-time error.",
        },
      },
      {
        title: { bn: "`gets` ও অসীম `strcpy` চিরতরে বাদ দাও — `snprintf` ব্যবহার করো", en: "Ban `gets` and Unbounded `strcpy` — Use `snprintf`" },
        detail: {
          bn: "`snprintf(dst, sizeof(dst), ...)` কখনো বাফার সীমা পেরোয় না এবং রিটার্ন ভ্যালু দেখে ট্রাঙ্কেশন ধরা যায়।",
          en: "`snprintf` bounds writes, guarantees NUL termination, and tells you whether truncation occurred via its return value.",
        },
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "c-t1-l1-q1",
        question: {
          bn: "একটি 64-bit সিস্টেমে `double arr[5]` ঠিকানা `0x2000` থেকে শুরু (যেখানে `sizeof(double) == 8`)। `double *p = arr; p += 3;` করার পর `p`-এর ঠিকানা কত হবে?",
          en: "On a system with 8-byte `double`, `double arr[5]` starts at `0x2000`. After `double *p = arr; p += 3;`, what address does `p` hold?",
        },
        options: [
          { bn: "`0x2003`", en: "`0x2003`" },
          { bn: "`0x200C`", en: "`0x200C`" },
          { bn: "`0x2018` (`0x2000 + 24`)", en: "`0x2018` (`0x2000 + 24`)" },
          { bn: "`0x2020`", en: "`0x2020`" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "`p + 3` মানে `3 * sizeof(double) = 3 * 8 = 24` বাইট (`0x18`) এগোনো, তাই `0x2000 + 0x18 = 0x2018`।",
          en: "Pointer addition scales by `sizeof(*p)`: `3 * 8 = 24` bytes (`0x18`), giving `0x2018`.",
        },
      },
      {
        id: "c-t1-l1-q2",
        question: {
          bn: "`void inspect(int buf[10])` ফাংশনের ভেতরে `sizeof(buf)` কল করলে (64-bit মেশিনে) কী মান পাওয়া যাবে?",
          en: "Inside `void inspect(int buf[10])` on a 64-bit machine, what does `sizeof(buf)` evaluate to?",
        },
        options: [
          { bn: "`40` (10 × 4 বাইট)", en: "`40` (10 × 4 bytes)" },
          { bn: "`8` (`sizeof(int *)`, কারণ প্যারামিটারটি পয়েন্টারে decay হয়ে গেছে)", en: "`8` (`sizeof(int *)`, because array parameters adjust to pointers)" },
          { bn: "`10` (এলিমেন্ট সংখ্যা)", en: "`10` (the element count)" },
          { bn: "কম্পাইল এরর", en: "A compile error" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "ফাংশন প্যারামিটারে `int buf[10]` ঠিক `int *buf`-এর সমান, তাই `sizeof(buf)` শুধু পয়েন্টারের সাইজ (64-bit-এ ৮ বাইট) দেয় — GCC এজন্য `-Wsizeof-array-argument` ওয়ার্নিং দেয়।",
          en: "Array parameters decay to `int *`, so `sizeof(buf)` measures the pointer (`8` bytes on 64-bit), not the caller's array.",
        },
      },
      {
        id: "c-t1-l1-q3",
        question: {
          bn: "নিচের কোন কোডটি Undefined Behavior (প্রায় সব OS-এ Segmentation Fault) ঘটাবে?",
          en: "Which snippet triggers Undefined Behavior (and typically a Segmentation Fault)?",
        },
        options: [
          { bn: "`char s[] = \"hi\"; s[0] = 'H';`", en: "`char s[] = \"hi\"; s[0] = 'H';`" },
          { bn: "`char *s = \"hi\"; s[0] = 'H';`", en: "`char *s = \"hi\"; s[0] = 'H';`" },
          { bn: "`const char *s = \"hi\"; putchar(s[1]);`", en: "`const char *s = \"hi\"; putchar(s[1]);`" },
          { bn: "`char s[4] = {'h', 'i', '\\0'}; s[1] = 'o';`", en: "`char s[4] = {'h', 'i', '\\0'}; s[1] = 'o';`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`char *s = \"hi\";` সরাসরি রিড-অনলি string literal-কে নির্দেশ করে; তাতে লেখা Undefined Behavior। বিপরীতে `char s[] = \"hi\";` Stack-এ নতুন মিউটেবল অ্যারে কপি করে।",
          en: "Modifying a string literal through `char *s = \"hi\"` is UB because literals live in read-only memory, whereas `char s[] = \"hi\"` copies the bytes into a writable array.",
        },
      },
      {
        id: "c-t1-l1-q4",
        question: {
          bn: "স্ট্যান্ডার্ড ISO C17-এ `void *vp` নিয়ে কোন কাজটি সরাসরি করা বৈধ?",
          en: "Under standard ISO C17, which operation on a `void *vp` is valid without casting?",
        },
        options: [
          { bn: "`*vp` পড়ে ভ্যালু নেওয়া", en: "Dereferencing `*vp`" },
          { bn: "`vp + 1` করে পরের বাইটে যাওয়া", en: "Computing `vp + 1`" },
          { bn: "অন্য কোনো অবজেক্ট পয়েন্টার যেমন `int *ip = vp;` বা `vp == NULL` তুলনা করা", en: "Assigning to/from another object pointer (`int *ip = vp;`) or comparing against `NULL`" },
          { bn: "`sizeof(*vp)` বের করা", en: "Evaluating `sizeof(*vp)`" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "C-তে `void *` যেকোনো অবজেক্ট পয়েন্টারে ইমপ্লিসিটভাবে রূপান্তরিত হতে পারে ও `NULL`-এর সাথে তুলনা করা যায়; কিন্তু dereference বা পয়েন্টার অ্যারিথমেটিক (`vp + 1`) স্ট্যান্ডার্ড C-তে অবৈধ (যদিও GCC নন-স্ট্যান্ডার্ড এক্সটেনশন হিসেবে অনুমোদন করে)।",
          en: "ISO C allows implicit conversion between `void *` and any object pointer plus equality checks, while dereferencing or arithmetic on `void *` is illegal in standard C.",
        },
      },
      {
        id: "c-t1-l1-q5",
        question: {
          bn: "`char dst[5]; int n = snprintf(dst, sizeof(dst), \"%s\", \"abcdef\");` চলার পর `dst` ও `n`-এর মান কী হবে?",
          en: "After `char dst[5]; int n = snprintf(dst, sizeof(dst), \"%s\", \"abcdef\");`, what are the contents of `dst` and the value of `n`?",
        },
        options: [
          { bn: "`dst` হবে `\"abcde\"` (নাল ছাড়া), `n` হবে `5`", en: "`dst` holds `\"abcde\"` (unterminated) and `n` is `5`" },
          { bn: "`dst` হবে `\"abcd\"` (`'\\0'` সহ ৫ বাইট), এবং `n` হবে `6` (যত অক্ষর দরকার ছিল)", en: "`dst` holds `\"abcd\"` (NUL-terminated in 5 bytes) and `n` is `6` (characters that would have been written)" },
          { bn: "বাফার ওভারফ্লো হয়ে ক্র্যাশ করবে", en: "It overflows the buffer and crashes" },
          { bn: "`n` হবে `-1`", en: "`n` is `-1`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`snprintf` সর্বোচ্চ `sizeof(dst) - 1 = 4` অক্ষর (`\"abcd\"`) লিখে ৫ম বাইটে `'\\0'` বসায় এবং পুরো স্ট্রিংয়ের দৈর্ঘ্য (`6`) ফেরত দেয়, যাতে `n >= (int)sizeof(dst)` চেক করে ট্রাঙ্কেশন ধরা যায়।",
          en: "`snprintf` writes at most `size - 1` characters plus `'\\0'` and returns the length that would have been written (`6`), letting you test `n >= (int)sizeof(dst)`.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Beej's Guide to C Programming (v1.1.2)",
        author: "Brian Hall",
        section: { bn: "Ch 7 (Strings, পৃ. ৪৮–৫২; PDF পৃ. ৫৮–৬২) ও Ch 11 (Pointers II: Arithmetic, পৃ. ৬৯–৭৭; PDF পৃ. ৭৯–৮৭)", en: "Ch 7 (Strings, pp. 48–52; PDF pp. 58–62) & Ch 11 (Pointers II: Arithmetic, pp. 69–77; PDF pp. 79–87)" },
        isFree: true,
        url: "https://beej.us/guide/bgc/",
      },
      {
        title: "W3Schools C Tutorial",
        author: "W3Schools",
        section: { bn: "C Pointers, Arrays & Strings", en: "C Pointers, Arrays & Strings" },
        isFree: true,
        url: "https://www.w3schools.com/c/",
      },
      {
        title: "C Programming: A Modern Approach (2nd Ed.)",
        author: "K. N. King",
        section: { bn: "Ch 12 (Pointers and Arrays) & Ch 13 (Strings)", en: "Ch 12 (Pointers and Arrays) & Ch 13 (Strings)" },
      },
      {
        title: "Modern C (3rd Edition)",
        author: "Jens Gustedt",
        section: { bn: "Level 1 — Pointers, Arrays & C Strings", en: "Level 1 — Pointers, Arrays & C Strings" },
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "পয়েন্টার অ্যারিথমেটিক ও C Strings-এর ৫টি মূল পরিভাষা",
          en: "5 Core Terms Behind C Pointer Math & Strings",
        },
        intro: {
          bn: "এই ৫টি ধারণা পরিষ্কার হলে C-এর মেমোরি মডেল আর কোনো রহস্য থাকবে না।",
          en: "Once these five mechanics click, almost every C string and buffer API becomes completely transparent.",
        },
        terms: [
          {
            term: "Scaled Pointer Arithmetic",
            meaning: {
              bn: "পয়েন্টারের সাথে `n` যোগ করলে ঠিকানা `n * sizeof(*p)` বাইট এগোয় — প্রতিটি টাইপের প্রস্থ অনুযায়ী কম্পাইলার নিজেই গুণ করে।",
              en: "Adding `n` to a pointer advances its address by `n * sizeof(*p)` bytes automatically.",
            },
          },
          {
            term: "Array-to-Pointer Decay",
            meaning: {
              bn: "এক্সপ্রেশন বা ফাংশন আর্গুমেন্টে অ্যারের নাম স্বয়ংক্রিয়ভাবে তার প্রথম এলিমেন্টের পয়েন্টারে (`&a[0]`) পরিণত হওয়া।",
              en: "Implicit conversion of an array expression into a pointer to its first element (`&a[0]`), losing compile-time length.",
            },
          },
          {
            term: "NUL Terminator ('\\0')",
            meaning: {
              bn: "মান `0` বিশিষ্ট একটি `char` বাইট যা C স্ট্রিংয়ের শেষ চিহ্নিত করে; এটি ছাড়া `strlen`/`printf(\"%s\")` মেমোরি পেরিয়ে পড়তে থাকে।",
              en: "A zero-valued byte (`0x00`) marking the end of a C string; without it, string functions over-read memory.",
            },
          },
          {
            term: "String Literal (.rodata)",
            meaning: {
              bn: "কোডে ডাবল-কোটের ভেতর লেখা স্ট্রিং (`\"hello\"`), যা রিড-অনলি স্ট্যাটিক মেমোরিতে থাকে এবং পরিবর্তন করা Undefined Behavior।",
              en: "A quoted compile-time string stored in read-only static storage; attempting to mutate it invokes Undefined Behavior.",
            },
          },
          {
            term: "Generic Pointer (void *)",
            meaning: {
              bn: "টাইপহীন মেমোরি ঠিকানা যা যেকোনো ডেটা টাইপের পয়েন্টার ধারণ করতে পারে, কিন্তু dereference করার আগে টাইপড পয়েন্টারে রূপান্তর লাগে।",
              en: "An untyped object address that converts freely to/from any data pointer, requiring a typed view before reading or stepping.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "বিপজ্জনক ভুল: অসীম `strcpy` + বাফার সাইজ ভুলে যাওয়া",
          en: "The Classic Disaster: Unbounded `strcpy` Overwriting Adjacent Memory",
        },
        intro: {
          bn: "একটি ৮-বাইটের বাফারে লম্বা ইউজার ইনপুট `strcpy` দিয়ে কপি করলে C কোনো বাউন্ড চেক করে না — বরং পাশের ভ্যারিয়েবলই চুপিচুপি বদলে দেয়!",
          en: "`strcpy` trusts that the destination is big enough. When user input is longer, it silently corrupts neighboring stack bytes or crashes under AddressSanitizer.",
        },
        lang: "c",
        code: `#include <stdio.h>
#include <string.h>

int main(void) {
    char role[8] = "guest";
    char name[8];

    // Dangerous: 15 chars + '\\0' = 16 bytes into an 8-byte buffer!
    strcpy(name, "administrator!!");

    printf("name=%s, role=%s\\n", name, role);
    return 0;
}`,
        output: `==1042==ERROR: AddressSanitizer: stack-buffer-overflow on address 0x7ffc91a0
WRITE of size 16 at 0x7ffc91a0 thread T0
    #0 in main (overflow.c:9)`,
        whyItFailed: [
          {
            bn: "`strcpy` গন্তব্য `name`-এর ধারণক্ষমতা (৮ বাইট) জানে না, কারণ `name` ফাংশনে যাওয়ার সময় `char *`-এ decay হয়ে গেছে।",
            en: "`strcpy` cannot know `name` holds only 8 bytes because the array decays to a bare `char *`.",
          },
          {
            bn: "অতিরিক্ত ৮ বাইট পাশের Stack ফ্রেমে (`role` বা রিটার্ন অ্যাড্রেস) ঢুকে পড়ে — এটাই ক্লাসিক Stack Buffer Overflow vulnerability।",
            en: "The extra 8 bytes spill into adjacent stack slots (`role` or control metadata), creating a classic memory-corruption vulnerability.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: পয়েন্টার অ্যারিথমেটিক ও `ptrdiff_t` স্কেলিং হাতেকলমে দেখো",
            en: "Step 1: Verify Pointer Scaling and `ptrdiff_t` Element Distance",
          },
          explain: {
            bn: "একটি `int` অ্যারেতে `p + 1` এবং `end - start` কীভাবে `sizeof(int)` দিয়ে স্কেল হয় তা প্রিন্ট করে মিলিয়ে নাও।",
            en: "Observe how `p + 1` advances by `sizeof(int)` bytes while `end - p` reports the exact count of `int` elements.",
          },
          lang: "c",
          code: `#include <stddef.h>
#include <stdio.h>

int main(void) {
    int a[4] = {100, 200, 300, 400};
    int *p = a;
    int *q = a + 3;

    ptrdiff_t elems = q - p;
    ptrdiff_t bytes = (const char *)q - (const char *)p;
    printf("*p=%d, *(p+2)=%d, elems=%td, bytes=%td\\n",
           *p, *(p + 2), elems, bytes);
    return 0;
}`,
          output: `*p=100, *(p+2)=300, elems=3, bytes=12`,
          breakdown: [
            {
              bn: "`q - p` দিয়েছে `3` (এলিমেন্ট সংখ্যা), কিন্তু `(const char *)q - (const char *)p` দিয়েছে `12` বাইট (`3 * 4`)।",
              en: "`q - p` returns `3` elements, whereas viewing the same addresses as `const char *` reveals the `12`-byte gap.",
            },
            {
              bn: "`ptrdiff_t` প্রিন্ট করতে সবসময় `%td` ফরম্যাট স্পেসিফায়ার ব্যবহার করো (`<stddef.h>`)।",
              en: "Always print `ptrdiff_t` values with `%td` so the code stays portable on 32-bit and 64-bit targets.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: অ্যারে Decay ও তার ৩টি ব্যতিক্রম চিনে নাও",
            en: "Step 2: Spot Array Decay vs. Its Non-Decaying Contexts",
          },
          explain: {
            bn: "কলারের ভেতরে `sizeof(arr)` পুরো অ্যারের বাইট দেয়, কিন্তু ফাংশনে পাঠানোর সাথে সাথেই তা পয়েন্টার সাইজ হয়ে যায়।",
            en: "Inside the declaring scope `sizeof(arr)` returns full array bytes; across a function boundary it decays to a pointer.",
          },
          lang: "c",
          code: `#include <stddef.h>
#include <stdio.h>

static int sum_slice(const int *xs, size_t len) {
    int total = 0;
    for (size_t i = 0; i < len; i++) {
        total += xs[i]; // equivalent to *(xs + i)
    }
    return total;
}

int main(void) {
    int vals[5] = {2, 4, 6, 8, 10};
    size_t count = sizeof(vals) / sizeof(vals[0]);
    printf("sizeof(vals)=%zu, count=%zu, sum=%d\\n",
           sizeof(vals), count, sum_slice(vals, count));
    return 0;
}`,
          output: `sizeof(vals)=20, count=5, sum=30`,
          breakdown: [
            {
              bn: "`sizeof(vals)` decay হয়নি, তাই `5 * 4 = 20` বাইট দিয়েছে; আর `sizeof(vals) / sizeof(vals[0])` দিয়ে নিরাপদে এলিমেন্ট সংখ্যা বের হয়েছে।",
              en: "`sizeof(vals)` does not trigger decay, yielding `20` bytes so `sizeof(vals) / sizeof(vals[0])` computes `5`.",
            },
            {
              bn: "`sum_slice(vals, count)`-এ `vals` প্রথম এলিমেন্টের পয়েন্টারে decay হয়ে গেছে, তাই `count` আলাদাভাবে পাঠানো অপরিহার্য।",
              en: "Passing `vals` to `sum_slice` decays it to `const int *`, making the explicit `size_t len` parameter mandatory.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: `void *` দিয়ে টাইপ-নিরপেক্ষ মেমোরি সোয়াপ লেখো",
            en: "Step 3: Build a Generic `swap_bytes` Utility With `void *`",
          },
          explain: {
            bn: "C-তে জেনেরিক টেমপ্লেট নেই — কিন্তু `void *` + `size_t` দিয়ে যেকোনো টাইপের ডেটা বাইট-বাই-বাইট অদলবদল করা যায়!",
            en: "Without templates or generics, C expresses type-agnostic algorithms by pairing `void *` with an explicit byte size.",
          },
          lang: "c",
          code: `#include <stddef.h>
#include <stdio.h>

static void swap_any(void *a, void *b, size_t size) {
    unsigned char *pa = (unsigned char *)a;
    unsigned char *pb = (unsigned char *)b;
    for (size_t i = 0; i < size; i++) {
        unsigned char tmp = pa[i];
        pa[i] = pb[i];
        pb[i] = tmp;
    }
}

int main(void) {
    double x = 1.5, y = 9.25;
    swap_any(&x, &y, sizeof(x));
    printf("x=%.2f, y=%.2f\\n", x, y);
    return 0;
}`,
          output: `x=9.25, y=1.50`,
          breakdown: [
            {
              bn: "`void *`-কে `unsigned char *`-এ কাস্ট করা C স্ট্যান্ডার্ডে যেকোনো অবজেক্টের কাঁচা বাইট পড়ার অনুমোদিত পথ (strict aliasing-এ নিরাপদ)।",
              en: "Viewing any object through `unsigned char *` is explicitly blessed by ISO C's aliasing rules.",
            },
            {
              bn: "`swap_any` একইসাথে `int`, `double`, কিংবা কাস্টম `struct`—সবকিছুর জন্যই কাজ করবে!",
              en: "`swap_any` works identically for `int`, `double`, or any custom `struct` as long as both operands have matching size.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: `char[]` বনাম `const char *` এবং `snprintf`-এ নিরাপদ স্ট্রিং কপি",
            en: "Step 4: Safe Mutable `char[]` Formatting With `snprintf` & Bounded Length",
          },
          explain: {
            bn: "লিটারাল থেকে মিউটেবল কপি বানাও, আর বাইরের স্ট্রিং কপি বা জোড়া লাগাতে সবসময় বাফার সাইজসহ `snprintf` ব্যবহার করো।",
            en: "Keep literals `const char *`, edit only writable `char[]` buffers, and check `snprintf`'s return value for truncation.",
          },
          lang: "c",
          code: `#include <stddef.h>
#include <stdio.h>
#include <string.h>

int main(void) {
    const char *prefix = "usr"; // read-only literal
    char handle[10];

    int written = snprintf(handle, sizeof(handle), "%s_%s", prefix, "rizve_dev");
    int truncated = (written < 0 || (size_t)written >= sizeof(handle));

    printf("handle=\\"%s\\" len=%zu truncated=%d\\n",
           handle, strlen(handle), truncated);
    return 0;
}`,
          output: `handle="usr_rizve" len=9 truncated=1`,
          breakdown: [
            {
              bn: "`handle` ১০ বাইটের হওয়ায় `snprintf` ঠিক ৯টি ক্যারেক্টার (`\"usr_rizve\"`) + `'\\0'` রেখেছে এবং `written = 13` ফেরত দিয়েছে।",
              en: "`snprintf` placed 9 characters plus `'\\0'` inside `handle[10]` and returned `13`, cleanly setting `truncated = 1`.",
            },
            {
              bn: "মনে রাখবে: `strncpy` ব্যবহারে ফাঁদ আছে — গন্তব্য পূর্ণ হয়ে গেলে `strncpy` শেষে `'\\0'` বসায় না! তাই টেক্সট স্ট্রিংয়ে `snprintf` অনেক নিরাপদ।",
              en: "Unlike `strncpy` (which omits `'\\0'` when the source fills the buffer), `snprintf` always NUL-terminates non-zero-sized buffers.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "৪টি পয়েন্টার ও স্ট্রিং প্রতীক যা ভুলে গেলে বাগ নিশ্চিত",
          en: "4 Pointer & String Idioms Beginners Frequently Misread",
        },
        items: [
          {
            symbol: "*(p + i)",
            context: { bn: "অ্যারে ইনডেক্সিং-এর আসল রূপ", en: "Definition of `p[i]`" },
            meaning: {
              bn: "ঠিকানা `p` থেকে `i * sizeof(*p)` বাইট এগিয়ে সেই ঘরের মান পড়া বা লেখা।",
              en: "Advances `p` by `i` elements (`i * sizeof(*p)` bytes) and dereferences the resulting address.",
            },
          },
          {
            symbol: "'\\0'",
            context: { bn: "C স্ট্রিং সেন্টিমেল (মান 0)", en: "NUL terminator byte (`0x00`)" },
            meaning: {
              bn: "অক্ষর `'0'` (ASCII 48) নয় — এটি শূন্য বাইট (ASCII 0), যা প্রতিটি বৈধ C স্ট্রিংয়ের শেষে থাকতেই হবে।",
              en: "The zero byte (ASCII 0), NOT the digit `'0'` (ASCII 48); missing it breaks `strlen`, `strcmp`, and `printf(\"%s\")`.",
            },
          },
          {
            symbol: "const char *",
            context: { bn: "রিড-অনলি স্ট্রিং ভিউ", en: "Pointer to immutable characters" },
            meaning: {
              bn: "পয়েন্টারটি অন্য স্ট্রিংয়ের দিকে ঘোরানো যাবে, কিন্তু `*p` দিয়ে কোনো ক্যারেক্টার বদলানো যাবে না।",
              en: "You can reseat the pointer to another string, but you cannot mutate the pointed-to characters.",
            },
          },
          {
            symbol: "ptrdiff_t",
            context: { bn: "`<stddef.h>` সাইনড ইন্টেজার", en: "Signed pointer-difference type" },
            meaning: {
              bn: "একই অ্যারের দুটি পয়েন্টারের বিয়োগফলের (`p2 - p1`) স্ট্যান্ডার্ড টাইপ; `%td` দিয়ে প্রিন্ট করতে হয়।",
              en: "Standard signed integer type returned by `p2 - p1`; print with `%td`.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "sizeof(\"hello\")",
          type: "size_t",
          value: "6",
          explanation: {
            bn: "স্ট্রিং লিটারাল `sizeof`-এর ভেতর decay হয় না, এবং গোপন `'\\0'` বাইটসহ মোট ৬ বাইট গোনে (`strlen` দেয় ৫)।",
            en: "String literals do not decay inside `sizeof`; the result includes the trailing `'\\0'` byte (`6`, while `strlen` is `5`).",
          },
        },
        {
          expr: "arr + 2",
          type: "int *",
          value: "&arr[2] (base + 2 * sizeof(int))",
          explanation: {
            bn: "`arr` প্রথম এলিমেন্টের `int *`-এ decay হয়, তারপর ২টি `int` (৮ বাইট) এগোয়।",
            en: "`arr` decays to `int *`, then advances by two `int` elements (`8` bytes on 4-byte `int` systems).",
          },
        },
        {
          expr: "&arr + 1",
          type: "int (*)[4]",
          value: "base + 4 * sizeof(int)",
          explanation: {
            bn: "`&arr` decay হয় না — এটি পুরো ৪-এলিমেন্ট অ্যারের পয়েন্টার, তাই `+ 1` পুরো অ্যারের সমান (১৬ বাইট) লাফ দেয়!",
            en: "`&arr` points to the entire `int[4]` array, so `+ 1` jumps past all 4 elements (16 bytes) at once.",
          },
        },
        {
          expr: "strnlen(buf, sizeof(buf))",
          type: "size_t",
          value: "min(length, sizeof(buf))",
          explanation: {
            bn: "POSIX `strnlen` (অথবা C17 `memchr`) সর্বোচ্চ `sizeof(buf)` বাইট পর্যন্তই `'\\0'` খোঁজে, তাই আনটার্মিনেটেড বাফারেও ওভার-রিড হয় না।",
            en: "Scans at most `sizeof(buf)` bytes for `'\\0'`, preventing out-of-bounds reads on corrupted buffers.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "পয়েন্টার ও স্ট্রিংয়ে যে ৩টি মারাত্মক ফাঁদ সবচেয়ে বেশি পড়ে",
        en: "3 Infamous C Pointer & String Traps",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: String Literal-এ লেখার চেষ্টা (Segfault / UB)",
            en: "Trap 1: Mutating a String Literal (Segmentation Fault / UB)",
          },
          severity: "crash",
          lang: "c",
          incorrectCode: `#include <stdio.h>

int main(void) {
    char *s = "hello"; // Points to read-only .rodata!
    s[0] = 'H';        // Undefined Behavior -> Segfault
    puts(s);
    return 0;
}`,
          errorOutput: `Program terminated with signal SIGSEGV, Segmentation fault.`,
          correctCode: `#include <stdio.h>

int main(void) {
    char s[] = "hello"; // Mutable stack copy: {'h','e','l','l','o','\\0'}
    s[0] = 'H';
    puts(s);
    return 0;
}`,
          explanation: {
            bn: "`char *s = \"hello\";` কেবল রিড-অনলি লিটারালের ঠিকানা নেয়। বদলাতে হলে `char s[] = \"hello\";` লিখে Stack-এ কপি নাও, আর না বদলালে `const char *s` লেখো।",
            en: "Use `char s[] = \"hello\"` when you need a writable copy, and `const char *s` whenever you only read the literal.",
          },
        },
        {
          title: {
            bn: "Trap 2: `strncpy` দিয়ে কপি করার পর `'\\0'` হারিয়ে যাওয়া",
            en: "Trap 2: Missing `'\\0'` Terminator After `strncpy`",
          },
          severity: "security",
          lang: "c",
          incorrectCode: `#include <stdio.h>
#include <string.h>

int main(void) {
    char dst[4];
    strncpy(dst, "SYSTEMS", sizeof(dst)); // Writes 'S','Y','S','T' -- NO '\\0'!
    printf("%s\\n", dst);                  // Over-reads stack memory!
    return 0;
}`,
          errorOutput: `ERROR: AddressSanitizer: stack-buffer-overflow on READ inside printf`,
          correctCode: `#include <stdio.h>

int main(void) {
    char dst[4];
    snprintf(dst, sizeof(dst), "%s", "SYSTEMS"); // Writes "SYS\\0" safely
    printf("%s\\n", dst);
    return 0;
}`,
          explanation: {
            bn: "`strncpy` আসলে ফিক্সড-উইডথ ডেটাবেস রেকর্ডের জন্য বানানো হয়েছিল, C স্ট্রিংয়ের জন্য নয় — সোর্স বড় হলে এটি `'\\0'` যোগ করে না! স্ট্রিং কপিতে `snprintf` ব্যবহার করো।",
            en: "`strncpy` omits the trailing `'\\0'` whenever the source reaches or exceeds `n` bytes. Prefer `snprintf` (or explicitly set `dst[sizeof(dst) - 1] = '\\0'`).",
          },
        },
        {
          title: {
            bn: "Trap 3: `gets()` ব্যবহার বা `void *`-এ সরাসরি অ্যারিথমেটিক (`-Wpedantic`)",
            en: "Trap 3: Removed `gets()` and Non-Standard `void *` Arithmetic",
          },
          severity: "compile-error",
          lang: "c",
          incorrectCode: `#include <stdio.h>

void bad_demo(void *p) {
    char line[16];
    gets(line);          // Removed from ISO C11/C17!
    void *next = p + 1;  // Illegal in ISO C17
    printf("%p %s\\n", next, line);
}`,
          errorOutput: `error: implicit declaration of function 'gets' [-Wimplicit-function-declaration]
warning: pointer of type 'void *' used in arithmetic [-Wpointer-arith]`,
          correctCode: `#include <stdio.h>

void good_demo(void *p) {
    char line[16];
    if (fgets(line, (int)sizeof(line), stdin) != NULL) {
        unsigned char *next = (unsigned char *)p + 1;
        printf("%p %s", (void *)next, line);
    }
}`,
          explanation: {
            bn: "`gets()` কখনোই নিরাপদভাবে ব্যবহার করা সম্ভব নয় বলে C11 স্ট্যান্ডার্ড থেকে চিরতরে মুছে ফেলা হয়েছে — বদলে `fgets(line, sizeof(line), stdin)` ব্যবহার করো। আর `void *`-এ বাইট সরাতে আগে `unsigned char *`-এ কাস্ট করো।",
            en: "`gets()` was removed in C11 because it cannot bound input; use `fgets`. For byte stepping on `void *`, convert to `unsigned char *` first.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "Modern C Idiom: `(ptr, len)` স্লাইস স্ট্রাকট ও `-Wwrite-strings` ফ্ল্যাগ",
          en: "Modern C Idiom: Explicit `(ptr, len)` Slices & Hardened Compiler Flags",
        },
        intro: {
          bn: "প্রোডাকশন C প্রজেক্টে (যেমন Redis, SQLite, Nginx) কাঁচা NUL-টার্মিনেটেড স্ট্রিংয়ের বদলে অনেক সময় দৈর্ঘ্য-সহ ভিউ (`StrView`) ব্যবহার করা হয়।",
          en: "High-reliability C codebases (Redis, Nginx, SQLite) avoid repeated `O(n)` `strlen` scans and truncation bugs by carrying explicit lengths alongside pointers.",
        },
        blocks: [
          {
            title: {
              bn: "১. O(1) নন-অ্যালোকেটিং `StrView` (C-এর নিজের Slice!)",
              en: "1. Zero-Copy `StrView` Slices in Plain C17",
            },
            body: {
              bn: "`StrView` কোনো `'\\0'` দাবি করে না এবং সাবস্ট্রিং কাটতে কোনো `malloc` লাগে না — `printf(\"%.*s\", (int)v.len, v.data)` দিয়েই সরাসরি প্রিন্ট করা যায়!",
              en: "A `{ const char *data; size_t len; }` view slices into existing buffers in `O(1)` without copying or mutating a `'\\0'` byte, and prints cleanly via `%.*s`.",
            },
            lang: "c",
            code: `#include <stddef.h>
#include <stdio.h>

typedef struct {
    const char *data;
    size_t len;
} StrView;

int main(void) {
    const char *url = "https://beej.us/guide/bgc/";
    StrView host = { url + 8, 7 }; // "beej.us" without copying!
    printf("host=%.*s\\n", (int)host.len, host.data);
    return 0;
}`,
          },
          {
            title: {
              bn: "২. লিটারাল মিউটেশন কম্পাইল টাইমেই ধরতে `-Wwrite-strings`",
              en: "2. Turn Literal Writes Into Hard Errors With `-Wwrite-strings`",
            },
            body: {
              bn: "C-তে পুরোনো কোডের সামঞ্জস্য রাখতে স্ট্রিং লিটারালের টাইপ `char[N]` (নন-const)। কিন্তু `-Wwrite-strings` ও `-fsanitize=address,undefined` দিয়ে কম্পাইল করলে যেকোনো ভুল তৎক্ষণাৎ ধরা পড়ে।",
              en: "For historical reasons C gives string literals type `char[N]`. Enabling `-Wwrite-strings -Wpointer-arith -fsanitize=address,undefined` forces every literal pointer to be `const char *` and catches over-reads immediately.",
            },
            lang: "c",
            code: `// Recommended C17 safety flags for local development:
// gcc -Wall -Wextra -Wwrite-strings -Wpointer-arith -std=c17 -fsanitize=address,undefined app.c -o app`,
          },
        ],
        checklist: [
          {
            bn: "অ্যারে ফাংশনে পাঠানোর সময় সবসময় `(const T *ptr, size_t len)` জোড়া পাঠাও।",
            en: "Always pair array pointers with an explicit `size_t len` parameter.",
          },
          {
            bn: "প্রতিটি স্ট্রিং লিটারালকে `const char *` দিয়ে টাইপ করো; মিউটেবল স্ট্রিংয়ের জন্য `char buf[N]` নাও।",
            en: "Type string literals as `const char *`; use `char buf[N]` when mutation is needed.",
          },
          {
            bn: "`gets`, `strcpy`, `strcat`, `sprintf` বাদ দিয়ে `fgets` ও `snprintf` ব্যবহার করো এবং রিটার্ন ভ্যালু চেক করো।",
            en: "Replace `gets`/`strcpy`/`strcat`/`sprintf` with `fgets` and `snprintf`, checking for truncation.",
          },
          {
            bn: "`void *` নিয়ে বাইট অ্যারিথমেটিক করতে হলে আগে `unsigned char *`-এ কাস্ট করো।",
            en: "Convert `void *` to `unsigned char *` before performing byte-level pointer arithmetic.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: পয়েন্টার দিয়ে ইন-প্লেস `reverse_string` লেখো",
          en: "Mini Challenge: Write an In-Place `reverse_string` Using Two Pointers",
        },
        prompt: {
          bn: "একটি `void reverse_string(char *s)` ফাংশন লেখো যা শুধু পয়েন্টার অ্যারিথমেটিক (`left`, `right`) ব্যবহার করে স্ট্রিংটিকে ইন-প্লেস উল্টে দেবে (কোনো বাড়তি বাফার ছাড়াই)। খালি স্ট্রিং `\"\"` ও `NULL` ইনপুট যেন ক্র্যাশ না করে।",
          en: "Implement `void reverse_string(char *s)` using two pointers (`left` and `right`) to reverse a NUL-terminated string in place with zero extra allocation. Guard safely against `NULL` and empty strings (`\"\"`).",
        },
        hint: {
          bn: "`if (!s || *s == '\\0') return;` দিয়ে শুরু করো; তারপর `right`-কে শেষ অক্ষরে নিয়ে গিয়ে `while (left < right)` লুপে সোয়াপ করো।",
          en: "Return early if `!s || *s == '\\0'`, walk `right` to the last non-NUL character, and swap while `left < right`.",
        },
        lang: "c",
        sampleSolution: `#include <stdio.h>

void reverse_string(char *s) {
    if (s == NULL || *s == '\\0') {
        return;
    }
    char *left = s;
    char *right = s;
    while (*(right + 1) != '\\0') {
        right++;
    }
    while (left < right) {
        char tmp = *left;
        *left = *right;
        *right = tmp;
        left++;
        right--;
    }
}

int main(void) {
    char word[] = "pointers";
    reverse_string(word);
    printf("%s\\n", word); // sretniop
    return 0;
}`,
      },
      nextBridge: {
        text: {
          bn: "তুমি এখন কাঁচা বাইট, পয়েন্টার অ্যারিথমেটিক আর নিরাপদ স্ট্রিং সামলাতে জানো। **কিন্তু যখন একাধিক ভিন্ন টাইপের ডেটাকে একসাথে একটি রেকর্ডে বাঁধতে হয় — আর কম্পাইলার ভেতরে গোপন Padding বাইট ঢুকিয়ে দেয়?** চলো দেখি `struct`, `union`, `enum` ও Alignment!",
          en: "You now control raw pointers, array decay, and safe strings. **Next: how does C pack heterogeneous fields into records—and why does the compiler secretly insert padding bytes between them?** Let's unpack structs, unions, enums, and alignment.",
        },
        nextSlug: "c-structs-unions-enums-padding",
        nextTitle: {
          bn: "Structs, Unions, Enums ও Memory Padding",
          en: "Structs, Unions, Enums & Memory Padding",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 37: Structs, Typedef, Enums, Tagged Unions & Struct Padding
  // =========================================================================
  {
    slug: "c-structs-unions-enums-padding",
    stageId: 1,
    order: 37,
    cCurriculumTier: 1,
    codeMode: "c-only",
    title: {
      bn: "Structs, `typedef`, Enums, Tagged Unions ও Memory Padding",
      en: "Structs, `typedef`, Enums, Tagged Unions & Memory Padding",
    },
    shortTitle: {
      bn: "Structs, Unions ও Padding",
      en: "Structs, Unions & Padding",
    },
    summary: {
      bn: "`struct`, designated initializer (`.x = 10`), `->` অ্যারো অপারেটর, `typedef`, `enum`, **`union` ও Tagged Union** (C-এর নিজস্ব Sum Type!), এবং `offsetof` ও ফিল্ড রি-অর্ডারিং দিয়ে Struct Padding কমিয়ে RAM বাঁচানো শেখো।",
      en: "Design composite C data models using `struct`, designated initializers (`.x = 10`), `->`, `typedef`, `enum`, **tagged `union`s** (discriminated sum types), and `offsetof` to inspect and eliminate wasteful struct padding.",
    },
    readMinutes: 16,
    difficulty: "Intermediate",
    prerequisites: ["c-pointers-arithmetic-strings"],
    whyItMatters: {
      bn: "কার্নেল ডেটা স্ট্রাকচার, নেটওয়ার্ক প্যাকেট, কম্পাইলার AST নোড, কিংবা গেম ইঞ্জিনের মিলিয়ন অবজেক্ট — সবই `struct` ও tagged `union` দিয়ে তৈরি। শুধু ফিল্ডের ক্রম (order) বদলে একটি স্ট্রাকটের সাইজ ২৪ বাইট থেকে ১৬ বাইটে নামালে ১ কোটি অবজেক্টে **৮০ মেগাবাইট RAM** ও CPU L1 ক্যাশ মিস বাঁচে!",
      en: "Kernel objects, AST nodes, protocol packets, and game entities are all built from structs and tagged unions. Reordering fields to shrink a struct from 24 to 16 bytes saves **80 MB of RAM** across 10 million records and dramatically improves CPU cache density.",
    },
    mentalModel: {
      heading: {
        bn: "`struct` মানে পাশাপাশি সব ফিল্ড (AND), আর `union` মানে একই মেমোরি শেয়ার করা (OR)",
        en: "`struct` Combines Fields Side by Side (AND); `union` Overlays Them in One Slot (OR)",
      },
      paragraphs: [
        {
          bn: "একটি **`struct`** হলো প্রোডাক্ট টাইপ (AND): এর প্রতিটি ফিল্ড মেমোরিতে নিজস্ব অফসেটে পাশাপাশি থাকে। C99+ **Designated Initializer** (`.x = 10, .y = 20`) দিয়ে ফিল্ডের নাম ধরে ইনিশিয়ালাইজ করলে কোড পড়া সহজ হয় এবং যেসব ফিল্ড উল্লেখ করোনি সেগুলো স্বয়ংক্রিয়ভাবে **শূন্য (`0`)** হয়ে যায়। পয়েন্টার দিয়ে ফিল্ড ধরতে `(*p).x`-এর পরিষ্কার রূপ হলো **`p->x`**।",
          en: "A **`struct`** is a product type (AND): every member occupies its own offset in memory. C99+ **designated initializers** (`Point p = { .x = 10, .y = 20 };`) make initialization self-documenting and zero-initialize every omitted member. Through a pointer, **`p->x`** is clean shorthand for `(*p).x`.",
        },
        {
          bn: "বিপরীতে **`union`** হলো একই ঠিকানায় ওভারল্যাপ করা একাধিক ফিল্ড (OR) — এর সাইজ শুধু তার সবচেয়ে বড় মেম্বারের সমান! কিন্তু খালি `union` নিজে জানে না এই মুহূর্তে ভেতরে কোন টাইপ আছে। তাই প্রোডাকশন C-তে একটি **`enum` ট্যাগ** ও একটি **`union` পেলোড** এক `struct`-এ ভরে বানানো হয় **Tagged Union** — এটাই C ভাষায় Rust-এর `enum` বা Algebraic Sum Type বানানোর আদর্শ উপায়!",
          en: "A **`union`** overlays all its members at offset 0 (OR), sizing itself to its largest member. Because a bare union does not remember which member is active, real C code wraps an **`enum` tag** alongside the **`union`** inside a `struct`—forming a **Tagged Union** (C's discriminated sum type).",
        },
        {
          bn: "CPU-গুলো প্রাকৃতিক অ্যালাইনমেন্ট (natural alignment) পছন্দ করে: ৪-বাইট `int` থাকতে চায় ৪-এর গুণিতক ঠিকানায়, ৮-বাইট `double` ৮-এর গুণিতক ঠিকানায়। তাই `struct { char a; int b; char c; }`-এর সাইজ `1 + 4 + 1 = 6` নয় — বরং **`12` বাইট** (মাঝে ৩ বাইট ও শেষে ৩ বাইট **padding**)! ফিল্ডগুলো বড়-থেকে-ছোট অ্যালাইনমেন্ট অনুযায়ী সাজালে (`int b; char a; char c;`) সাইজ কমে **`8` বাইট** হয়ে যায়। `<stddef.h>`-এর `offsetof(Type, field)` দিয়ে কম্পাইলারের বসানো প্রতিটি বাইটের ঠিকানা চোখে দেখা যায়।",
          en: "CPUs expect natural alignment: 4-byte `int` at multiples of 4, 8-byte `double` at multiples of 8. Thus `struct { char a; int b; char c; }` takes **`12` bytes** (3 interior + 3 trailing padding bytes), not 6! Ordering members from largest to smallest alignment (`int b; char a; char c;`) packs the same data into **`8` bytes**. Use `<stddef.h>`'s `offsetof(Type, field)` to verify exact byte positions.",
        },
      ],
      analogy: {
        bn: "`struct` হলো একটি টুলবক্স যেখানে হাতুড়ি, স্ক্রুড্রাইভার ও রেঞ্চ সবকিছুর আলাদা খোপ আছে। `union` হলো একটি স্যুইচ-ব্লেড হাতল — একবারে যেকোনো একটি মাথা লাগানো যায়; আর `enum` ট্যাগ হলো হাতলের গায়ে লাগানো স্টিকার যা বলে এই মুহূর্তে কোন মাথা লাগানো আছে!",
        en: "A `struct` is a toolbox with a dedicated tray for every tool. A `union` is a single handle with interchangeable bits—and the `enum` tag is the label telling you which bit is currently locked in.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে হিসাব করো (64-bit x86_64/ARM64 ABI): `struct Bad { char a; double b; char c; };` বনাম `struct Good { double b; char a; char c; };` — দুটির `sizeof` কত হবে?",
        en: "Calculate first (64-bit ABI where `sizeof(double) == 8`): what are `sizeof(struct Bad)` for `{ char a; double b; char c; }` vs. `sizeof(struct Good)` for `{ double b; char a; char c; }`?",
      },
      answer: {
        bn: "`struct Bad` হবে **`24` বাইট** (`a` @ 0, 7 বাইট padding, `b` @ 8, `c` @ 16, 7 বাইট tail padding)! আর `struct Good` হবে মাত্র **`16` বাইট** (`b` @ 0, `a` @ 8, `c` @ 9, 6 বাইট tail padding) — এক লাইন অদলবদলেই ৩৩% RAM সাশ্রয়!",
        en: "`struct Bad` is **`24` bytes** (7 bytes padding after `a` + 7 tail bytes after `c`), while `struct Good` is **`16` bytes** (`b` at 0, `a` at 8, `c` at 9, 6 tail bytes)—a 33% RAM reduction from reordering alone!",
      },
    },
    visualizerId: "byte-memory",
    visualizerIntro: {
      bn: "নিচের মেমোরি বাইট ভিজ্যুয়ালাইজারে লক্ষ করো কীভাবে বহু-বাইট মান (`int`, `double`) পরপর বাইটে বসে এবং কেন অ্যালাইনড ঠিকানায় (৪ বা ৮-এর গুণিতক) শুরু হওয়া CPU লোডের জন্য গুরুত্বপূর্ণ।",
      en: "Inspect how multi-byte values occupy consecutive memory addresses below and visualize why aligning 4-byte and 8-byte fields on natural boundaries shapes every `struct`'s layout.",
    },
    codeExample: {
      title: {
        bn: "Tagged Union, Designated Initializer ও `offsetof` Padding বিশ্লেষণ (C17)",
        en: "Tagged Union, Designated Initializers & `offsetof` Padding Lab (C17)",
      },
      description: {
        bn: "একটি JSON-সদৃশ Tagged Union (`Value`) তৈরি, `->` দিয়ে পয়েন্টার অ্যাক্সেস, এবং ফিল্ড রি-অর্ডারিংয়ের আগে ও পরের `sizeof`/`offsetof` তুলনা।",
        en: "A runnable C17 program demonstrating a tagged union (`Value`), designated initializers, `->` pointer access, and exact `sizeof`/`offsetof` padding savings.",
      },
      c: {
        code: `#include <stddef.h>
#include <stdint.h>
#include <stdio.h>

typedef enum {
    VAL_INT = 0,
    VAL_DOUBLE,
    VAL_TEXT
} ValueKind;

typedef struct {
    ValueKind kind;
    union {
        int64_t i64;
        double f64;
        const char *str;
    } as;
} Value;

static void print_value(const Value *v) {
    switch (v->kind) {
        case VAL_INT:    printf("int(%lld)\\n", (long long)v->as.i64); break;
        case VAL_DOUBLE: printf("double(%.2f)\\n", v->as.f64); break;
        case VAL_TEXT:   printf("text(\\"%s\\")\\n", v->as.str); break;
    }
}

typedef struct {
    char flag;
    double score;
    char grade;
} PaddedBad;

typedef struct {
    double score;
    char flag;
    char grade;
} PackedGood;

int main(void) {
    Value items[3] = {
        { .kind = VAL_INT,    .as.i64 = 42 },
        { .kind = VAL_DOUBLE, .as.f64 = 98.75 },
        { .kind = VAL_TEXT,   .as.str = "C17" }
    };

    for (size_t i = 0; i < 3; i++) {
        print_value(&items[i]);
    }

    printf("PaddedBad : size=%zu (flag=%zu, score=%zu, grade=%zu)\\n",
           sizeof(PaddedBad),
           offsetof(PaddedBad, flag),
           offsetof(PaddedBad, score),
           offsetof(PaddedBad, grade));

    printf("PackedGood: size=%zu (score=%zu, flag=%zu, grade=%zu)\\n",
           sizeof(PackedGood),
           offsetof(PackedGood, score),
           offsetof(PackedGood, flag),
           offsetof(PackedGood, grade));
    return 0;
}`,
        note: {
          bn: "`print_value` সবসময় `v->kind` চেক করে তবেই সঠিক `v->as.*` মেম্বার পড়ে — এতে ভুল ইউনিয়ন মেম্বার পড়ার ঝুঁকি থাকে না। আর `PaddedBad` (24B) বনাম `PackedGood` (16B) নিজেই কম্পাইল করে মিলিয়ে দেখো!",
          en: "`print_value` always switches on `v->kind` before touching `v->as.*`, enforcing sum-type discipline. Compare `PaddedBad` (24B) against `PackedGood` (16B) via `offsetof`.",
        },
        runCmd: "gcc -Wall -Wextra -std=c17 structs_unions.c -o structs_unions && ./structs_unions",
      },
      rust: {
        code: `// This lesson focuses on C17 structs, tagged unions, enums, and memory padding.
fn main() {
    println!("Switch to the C tab for the runnable C17 example.");
}`,
        note: {
          bn: "এই লেসনটি C-কেন্দ্রিক (`c-only` মোডে Rust ট্যাব লুকানো থাকে)।",
          en: "This lesson is C-focused (hidden under `c-only` mode).",
        },
        runCmd: "rustc note.rs && ./note",
      },
      csharp: {
        code: `// This lesson focuses on C17 structs, tagged unions, enums, and memory padding.
Console.WriteLine("Switch to the C tab for the runnable C17 example.");`,
        note: {
          bn: "এই লেসনটি C-কেন্দ্রিক (`c-only` মোডে C# ট্যাব লুকানো থাকে)।",
          en: "This lesson is C-focused (hidden under `c-only` mode).",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "Designated Initializer (`.field = val`) সবসময় ব্যবহার করো", en: "Prefer Designated Initializers (`.field = val`)" },
        detail: {
          bn: "ফিল্ডের ক্রম বদলালেও বাগ হয় না এবং বাদ পড়া প্রতিটি ফিল্ড নিশ্চিন্তে শূন্য (`0` / `NULL`) হয়ে যায়।",
          en: "They survive field reordering and automatically zero-initialize any omitted fields instead of leaving stack garbage.",
        },
      },
      {
        title: { bn: "বড় `struct` ভ্যালু হিসেবে নয়, `const T *` হিসেবে পাস করো", en: "Pass Non-Trivial Structs by `const T *`" },
        detail: {
          bn: "ভ্যালু হিসেবে পাঠালে পুরো স্ট্রাকট কপি হয়; পয়েন্টার পাঠিয়ে `p->field` দিয়ে পড়লে শূন্য কপিতে কাজ হয়।",
          en: "Passing a pointer avoids copying large structs on the stack; `p->field` cleanly dereferences and accesses members.",
        },
      },
      {
        title: { bn: "`union` কখনো একা রাখবে না — সবসময় `enum` ট্যাগের সাথে জোড়ো", en: "Never Leave a `union` Untagged — Pair It With an `enum`" },
        detail: {
          bn: "Tagged Union-ই হলো C-তে নিরাপদ ভ্যারিয়েন্ট/সম-টাইপ (discriminated union) তৈরির মানসম্মত প্যাটার্ন।",
          en: "A `struct` holding `{ enum Kind tag; union { ... } as; }` is C's idiomatic discriminated sum type.",
        },
      },
      {
        title: { bn: "বড়-থেকে-ছোট অ্যালাইনমেন্টে ফিল্ড সাজিয়ে Padding কমাও", en: "Sort Struct Fields From Largest to Smallest Alignment" },
        detail: {
          bn: "অগোছালো ক্রম স্ট্রাকটের সাইজ ৩০-৫০% বাড়িয়ে দিতে পারে; `offsetof` ও `sizeof` দিয়ে লেআউট যাচাই করো।",
          en: "Placing 8-byte, then 4-byte, then 2-byte, then 1-byte fields eliminates interior padding without hurting CPU alignment.",
        },
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "c-t1-l2-q1",
        question: {
          bn: "`typedef struct { int x; int y; int z; } Vec3; Vec3 v = { .y = 7 };` লেখার পর `v.x` এবং `v.z`-এর মান কী হবে?",
          en: "Given `typedef struct { int x; int y; int z; } Vec3; Vec3 v = { .y = 7 };`, what are `v.x` and `v.z`?",
        },
        options: [
          { bn: "অনির্ধারিত Stack গার্বেজ মান", en: "Indeterminate stack garbage" },
          { bn: "দুটোই `0` (কম্পাইলার স্বয়ংক্রিয়ভাবে জিরো-ইনিশিয়ালাইজ করে)", en: "Both are `0` (automatically zero-initialized)" },
          { bn: "দুটোই `7`", en: "Both are `7`" },
          { bn: "কম্পাইল এরর — সব ফিল্ড দিতেই হবে", en: "Compile error — all fields are mandatory" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "C99 থেকে designated initializer-এ যেসব ফিল্ড দেওয়া হয় না, সেগুলো স্ট্যাটিক ইনিশিয়ালাইজেশনের মতোই শূন্য (`0` / `0.0` / `NULL`) হয়ে যায়।",
          en: "In C99+, any member omitted from a brace/designated initializer is implicitly zero-initialized.",
        },
      },
      {
        id: "c-t1-l2-q2",
        question: {
          bn: "`Node *p` পয়েন্টারের ক্ষেত্রে `p->val` এক্সপ্রেশনটি নিচের কোনটির হুবহু সমান?",
          en: "For a pointer `Node *p`, which expression is exactly equivalent to `p->val`?",
        },
        options: [
          { bn: "`*p.val`", en: "`*p.val`" },
          { bn: "`(*p).val`", en: "`(*p).val`" },
          { bn: "`&(p.val)`", en: "`&(p.val)`" },
          { bn: "`p.(*val)`", en: "`p.(*val)`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`.` অপারেটরের precedence `*`-এর চেয়ে বেশি, তাই `*p.val` মানে `*(p.val)` যা কম্পাইল এরর দেয়; বন্ধনীসহ `(*p).val`-এর শর্টহ্যান্ডই হলো `p->val`।",
          en: "`.` binds tighter than `*`, so parentheses are required in `(*p).val`; the `->` operator provides clean syntax for it.",
        },
      },
      {
        id: "c-t1-l2-q3",
        question: {
          bn: "একটি `union Data { char c; int i; double d; };`-এর `sizeof(union Data)` (64-bit মেশিনে) কত হবে?",
          en: "On a 64-bit machine (`sizeof(double) == 8`), what is `sizeof(union Data)` for `union Data { char c; int i; double d; };`?",
        },
        options: [
          { bn: "`13` (`1 + 4 + 8`)", en: "`13` (`1 + 4 + 8`)" },
          { bn: "`16`", en: "`16`" },
          { bn: "`8` (সবচেয়ে বড় মেম্বার `double`-এর সমান)", en: "`8` (the size of its largest member `double`, properly aligned)" },
          { bn: "`4`", en: "`4`" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "ইউনিয়নের সব মেম্বার অফসেট `0`-তে একই মেমোরি শেয়ার করে, তাই এর সাইজ সবচেয়ে বড় মেম্বার (`double`, ৮ বাইট)-এর সমান।",
          en: "All union members overlap at byte offset 0, so the union's size matches its largest member rounded up to its max alignment (`8`).",
        },
      },
      {
        id: "c-t1-l2-q4",
        question: {
          bn: "64-bit সিস্টেমে `struct S { char a; int b; char c; };`-এর `sizeof(struct S)` ও `offsetof(struct S, b)` যথাক্রমে কত?",
          en: "On a standard 64-bit platform (`int` 4-byte aligned), what are `sizeof(struct S)` and `offsetof(struct S, b)` for `struct S { char a; int b; char c; };`?",
        },
        options: [
          { bn: "`sizeof = 6`, `offsetof(b) = 1`", en: "`sizeof = 6`, `offsetof(b) = 1`" },
          { bn: "`sizeof = 9`, `offsetof(b) = 4`", en: "`sizeof = 9`, `offsetof(b) = 4`" },
          { bn: "`sizeof = 12`, `offsetof(b) = 4`", en: "`sizeof = 12`, `offsetof(b) = 4`" },
          { bn: "`sizeof = 16`, `offsetof(b) = 8`", en: "`sizeof = 16`, `offsetof(b) = 8`" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "`a` বসে অফসেট `0`-এ, তারপর ৩ বাইট প্যাডিং যাতে `b` বসে `4`-এ (৪-এর গুণিতক), `c` বসে `8`-এ, এবং পুরো স্ট্রাকটের সাইজ ৪-এর গুণিতক করতে শেষে ৩ বাইট tail padding বসে মোট `12` বাইট হয়।",
          en: "`a` sits at 0, 3 pad bytes align `b` to offset 4, `c` sits at 8, and 3 tail pad bytes round total size to a multiple of 4 (`12`).",
        },
      },
      {
        id: "c-t1-l2-q5",
        question: {
          bn: "দুটি `struct` ভ্যারিয়েবল `s1` ও `s2`-এর সমতা তুলনা করতে সরাসরি `memcmp(&s1, &s2, sizeof(s1)) == 0` করা কেন বিপজ্জনক?",
          en: "Why is comparing two structs with `memcmp(&s1, &s2, sizeof(s1)) == 0` unsafe in general?",
        },
        options: [
          { bn: "`memcmp` স্ট্রাকটের সাথে কম্পাইল হয় না", en: "`memcmp` does not compile on struct pointers" },
          { bn: "স্ট্রাকটের ভেতরের padding বাইটে অনির্ধারিত গার্বেজ মান থাকতে পারে, তাই সব ফিল্ড সমান হলেও `memcmp` নন-জিরো দিতে পারে", en: "Padding bytes may hold indeterminate garbage, causing `memcmp` to return non-zero even when all fields match" },
          { bn: "`memcmp` শুধু স্ট্রিংয়ের জন্য কাজ করে", en: "`memcmp` only works on NUL-terminated strings" },
          { bn: "`memcmp` স্ট্রাকটের মান পরিবর্তন করে ফেলে", en: "`memcmp` mutates the structs" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "কম্পাইলার padding বাইটের মান কী হবে তা গ্যারান্টি দেয় না; তাই দুটি স্ট্রাকট তুলনা করতে সবসময় ফিল্ড-বাই-ফিল্ড তুলনা ফাংশন লিখতে হয়।",
          en: "Padding byte contents are unspecified during assignment and construction, so always compare structs field-by-field.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Beej's Guide to C Programming (v1.1.2)",
        author: "Brian Hall",
        section: { bn: "Ch 8 (Structs, পৃ. ৫৩–৫৬), Ch 10 (typedef, পৃ. ৬৫–৬৮) ও Ch 20 (structs II: Padding, offsetof & Unions, পৃ. ১৫২–১৬৮; PDF পৃ. ১৬২–১৭৮)", en: "Ch 8 (Structs, pp. 53–56), Ch 10 (typedef, pp. 65–68) & Ch 20 (structs II: Padding, offsetof & Unions, pp. 152–168; PDF pp. 162–178)" },
        isFree: true,
        url: "https://beej.us/guide/bgc/",
      },
      {
        title: "W3Schools C Tutorial",
        author: "W3Schools",
        section: { bn: "C Structures & C Enums", en: "C Structures & C Enums" },
        isFree: true,
        url: "https://www.w3schools.com/c/",
      },
      {
        title: "C Programming: A Modern Approach (2nd Ed.)",
        author: "K. N. King",
        section: { bn: "Ch 16 — Structures, Unions, and Enumerations", en: "Ch 16 — Structures, Unions, and Enumerations" },
      },
      {
        title: "Modern C (3rd Edition)",
        author: "Jens Gustedt",
        section: { bn: "Level 1 & 2 — Structures, Unions & Alignment", en: "Level 1 & 2 — Structures, Unions & Alignment" },
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "Composite Types ও Memory Layout-এর ৫টি মূল পরিভাষা",
          en: "5 Essential Terms for C Structs, Unions & Layout",
        },
        intro: {
          bn: "ডেটা কীভাবে RAM-এ বসে তা বুঝলে শুধু ক্লিন কোড নয়, সুপার-ফাস্ট ক্যাশ-ফ্রেন্ডলি কোডও লিখতে পারবে।",
          en: "Understanding how the compiler lays out composite types lets you write both cleaner APIs and far tighter cache-friendly data.",
        },
        terms: [
          {
            term: "Designated Initializer",
            meaning: {
              bn: "`{.field = value}` সিনট্যাক্সে নাম ধরে ফিল্ড ইনিশিয়ালাইজ করা; বাদ পড়া ফিল্ড স্বয়ংক্রিয়ভাবে `0` হয়।",
              en: "Initializing struct members by name (`{.x = 10}`), automatically zeroing all unmentioned members.",
            },
          },
          {
            term: "Tagged Union",
            meaning: {
              bn: "একটি `enum` ট্যাগ + একটি `union` এক `struct`-এ রাখা, যাতে রানটাইমে জানা যায় কোন ভ্যারিয়েন্টটি সক্রিয়।",
              en: "A `struct` pairing an `enum` discriminator with a `union` payload so callers always know which branch is active.",
            },
          },
          {
            term: "Alignment Requirement",
            meaning: {
              bn: "কোনো টাইপের ঠিকানা যে সংখ্যার গুণিতক হতে হয় (`_Alignof(T)`); যেমন `int`-এর জন্য ৪, `double`-এর জন্য ৮।",
              en: "The address boundary multiple (`_Alignof(T)`) required by a type so the CPU can load it in a single aligned cycle.",
            },
          },
          {
            term: "Struct Padding",
            meaning: {
              bn: "অ্যালাইনমেন্ট বজায় রাখতে কম্পাইলার ফিল্ডের মাঝে বা শেষে যে অব্যবহৃত ফাঁকা বাইট ঢুকিয়ে দেয়।",
              en: "Unused filler bytes inserted by the compiler between fields or at the end of a struct to satisfy alignment.",
            },
          },
          {
            term: "offsetof(type, member)",
            meaning: {
              bn: "`<stddef.h>` ম্যাক্রো যা স্ট্রাকটের শুরু থেকে নির্দিষ্ট মেম্বার পর্যন্ত ঠিক কত বাইট দূরত্ব তা কম্পাইল টাইমে দেয়।",
              en: "A `<stddef.h>` macro returning the exact byte offset of a member from the start of its enclosing struct.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "দুর্বল ডিজাইন: আনট্যাগড `union` ও পজিশনাল ইনিশিয়ালাইজেশন",
          en: "Fragile Design: Untagged `union` + Uninitialized Garbage",
        },
        intro: {
          bn: "ট্যাগ ছাড়া `union` ব্যবহার করলে ভুল মেম্বার পড়ে অদ্ভুত সংখ্যা পাওয়া খুব সহজ — আর পজিশনাল ইনিশিয়ালাইজেশনে ফিল্ড বদলালেই সব ভেঙে পড়ে!",
          en: "Reading the wrong member of a bare `union` silently reinterprets raw bits into nonsense, and forgetting to initialize fields leaves stack garbage.",
        },
        lang: "c",
        code: `#include <stdio.h>

union Payload {
    int count;
    double ratio;
};

int main(void) {
    union Payload p;
    p.ratio = 3.14;
    // Bug: caller forgot this union currently holds a double, not an int!
    printf("count=%d\\n", p.count);
    return 0;
}`,
        output: `count=1374389535`,
        whyItFailed: [
          {
            bn: "`p.ratio = 3.14` IEEE-754 ডাবল ফরম্যাটে ৮ বাইট লিখেছে; `p.count` পড়ায় সেই বিটগুলোর নিচের ৪ বাইট ভুলবশত `1374389535` হিসেবে পড়া হয়েছে।",
            en: "Reading `p.count` reinterpreted the low 32 bits of the IEEE-754 double `3.14` as an unrelated integer (`1374389535`).",
          },
          {
            bn: "কোনো `enum` ট্যাগ না থাকায় ফাংশনকে `Payload` পাঠালে সে বোঝার উপায়ই পাবে না ভেতরে `int` আছে নাকি `double`!",
            en: "Without an accompanying `enum` tag, downstream functions have no way to know which member is currently valid.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: `typedef struct`, Designated Initializer ও `->` অপারেটর",
            en: "Step 1: `typedef struct`, Designated Initializers & the `->` Operator",
          },
          explain: {
            bn: "স্ট্রাকট ডিফাইন করে নাম ধরে ইনিশিয়ালাইজ করো এবং পয়েন্টার দিয়ে ইন-প্লেস আপডেট করো।",
            en: "Define a clean `typedef struct`, initialize by field name, and mutate in place through a pointer with `->`.",
          },
          lang: "c",
          code: `#include <stdio.h>

typedef struct {
    int x;
    int y;
    int z;
} Point3D;

static void translate(Point3D *p, int dx, int dy) {
    p->x += dx; // identical to (*p).x += dx
    p->y += dy;
}

int main(void) {
    Point3D pt = { .x = 10, .y = 20 }; // .z is automatically 0
    translate(&pt, 5, -3);
    printf("(%d, %d, %d)\\n", pt.x, pt.y, pt.z);
    return 0;
}`,
          output: `(15, 17, 0)`,
          breakdown: [
            {
              bn: "`.z` উল্লেখ না করলেও designated initializer-এর নিয়মে `pt.z` গ্যারান্টিসহ `0` হয়েছে।",
              en: "Omitting `.z` guarantees zero-initialization rather than uninitialized stack garbage.",
            },
            {
              bn: "`translate(&pt, ...)` স্ট্রাকটের ঠিকানা নিয়ে `p->x` দিয়ে আসল `pt`-কেই বদলেছে।",
              en: "Passing `&pt` lets `translate` update `pt` in place via `p->x` and `p->y`.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: `enum` দিয়ে ম্যাজিক নাম্বার দূর করো",
            en: "Step 2: Replace Magic Numbers With Readable `enum` Constants",
          },
          explain: {
            bn: "`0`, `1`, `2` হার্ডকোড না করে `enum` ব্যবহার করলে `switch` স্টেটমেন্টে কোনো কেস বাদ পড়লে `-Wall` কম্পাইলারই সতর্ক করে!",
            en: "Using `enum` turns opaque status codes into named symbols and lets `-Wswitch` warn when you forget a case.",
          },
          lang: "c",
          code: `#include <stdio.h>

typedef enum {
    STATE_IDLE = 0,
    STATE_RUNNING = 1,
    STATE_FAILED = 2
} JobState;

static const char *state_name(JobState s) {
    switch (s) {
        case STATE_IDLE:    return "IDLE";
        case STATE_RUNNING: return "RUNNING";
        case STATE_FAILED:  return "FAILED";
    }
    return "UNKNOWN";
}

int main(void) {
    JobState cur = STATE_RUNNING;
    printf("state=%s (%d)\\n", state_name(cur), cur);
    return 0;
}`,
          output: `state=RUNNING (1)`,
          breakdown: [
            {
              bn: "`enum` ভ্যালু ভেতরে পূর্ণসংখ্যা হিসেবে থাকে (`STATE_RUNNING == 1`), কিন্তু কোডে অর্থবোধক নাম দেয়।",
              en: "Enum constants remain lightweight integers at runtime while giving the compiler and human reader semantic names.",
            },
            {
              bn: "`switch`-এ `default` না রেখে সব কেস লিখলে নতুন `enum` ভ্যালু যোগ করার পর `-Wswitch` তোমাকে মনে করিয়ে দেবে।",
              en: "Omitting `default` inside `switch` lets GCC's `-Wswitch` flag unhandled enum variants whenever you add a new one.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: Tagged Union দিয়ে নিরাপদ `Result` (Ok অথবা Err) বানাও",
            en: "Step 3: Model a Safe `ParseResult` Tagged Union (Ok or Err)",
          },
          explain: {
            bn: "একটি ফাংশন সফল হলে `int` মান, ব্যর্থ হলে এরর মেসেজ ফেরত দেবে — একসাথে দুটির মেমোরি নষ্ট না করে Tagged Union ব্যবহার করো!",
            en: "Return either an integer value or an error message in one compact value using an `enum` tag plus an anonymous C11 `union`.",
          },
          lang: "c",
          code: `#include <stdio.h>

typedef enum { RES_OK, RES_ERR } ResultTag;

typedef struct {
    ResultTag tag;
    union {
        int ok_val;
        const char *err_msg;
    }; // C11 anonymous union!
} IntResult;

static IntResult safe_div(int a, int b) {
    if (b == 0) {
        return (IntResult){ .tag = RES_ERR, .err_msg = "division by zero" };
    }
    return (IntResult){ .tag = RES_OK, .ok_val = a / b };
}

int main(void) {
    IntResult r1 = safe_div(20, 4);
    IntResult r2 = safe_div(20, 0);
    printf("r1: %s %d\\n", r1.tag == RES_OK ? "OK" : "ERR", r1.ok_val);
    printf("r2: %s (%s)\\n", r2.tag == RES_OK ? "OK" : "ERR", r2.err_msg);
    return 0;
}`,
          output: `r1: OK 5
r2: ERR (division by zero)`,
          breakdown: [
            {
              bn: "C11 অ্যানোনিমাস ইউনিয়নের কারণে `r1.ok_val` সরাসরি লেখা যায় (মাঝখানে `.as.` দরকার হয় না)।",
              en: "C11 anonymous unions allow direct member access (`r1.ok_val`, `r2.err_msg`) while keeping both overlaid in one slot.",
            },
            {
              bn: "`(IntResult){ ... }` হলো C99 **Compound Literal** — অস্থায়ী ভ্যারিয়েবল ছাড়াই রিটার্ন করা যায়।",
              en: "`(IntResult){ ... }` is a C99 compound literal that constructs and returns a typed struct inline.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: `offsetof` ও `_Alignof` দিয়ে Padding মেপে ৩৩% RAM বাঁচাও",
            en: "Step 4: Measure Padding With `offsetof` & `_Alignof` and Reorder Fields",
          },
          explain: {
            bn: "অগোছালো আর গোছানো দুটি স্ট্রাকটের প্রতি ফিল্ডের অফসেট প্রিন্ট করে দেখো কীভাবে padding গায়েব হয়!",
            en: "Print member offsets and alignment for an unordered vs. alignment-sorted struct to see exactly where padding disappears.",
          },
          lang: "c",
          code: `#include <stdalign.h>
#include <stddef.h>
#include <stdint.h>
#include <stdio.h>

typedef struct {
    uint8_t a;
    uint32_t b;
    uint8_t c;
    uint64_t d;
} Messy;

typedef struct {
    uint64_t d;
    uint32_t b;
    uint8_t a;
    uint8_t c;
} Tight;

int main(void) {
    printf("Messy: size=%zu align=%zu offsets=(%zu,%zu,%zu,%zu)\\n",
           sizeof(Messy), alignof(Messy),
           offsetof(Messy, a), offsetof(Messy, b),
           offsetof(Messy, c), offsetof(Messy, d));
    printf("Tight: size=%zu align=%zu offsets=(%zu,%zu,%zu,%zu)\\n",
           sizeof(Tight), alignof(Tight),
           offsetof(Tight, d), offsetof(Tight, b),
           offsetof(Tight, a), offsetof(Tight, c));
    return 0;
}`,
          output: `Messy: size=24 align=8 offsets=(0,4,8,16)
Tight: size=16 align=8 offsets=(0,8,12,13)`,
          breakdown: [
            {
              bn: "`Messy`-তে `a`(0)→3B pad→`b`(4)→`c`(8)→7B pad→`d`(16) = ২৪ বাইট; মোট ১০ বাইট অপচয়!",
              en: "`Messy` wastes 10 bytes on interior padding (`3` before `b` and `7` before `d`) for a total of 24 bytes.",
            },
            {
              bn: "`Tight`-এ `d`(0)→`b`(8)→`a`(12)→`c`(13)→2B tail pad = মাত্র ১৬ বাইট — কোনো ডেটা না হারিয়েই ৩৩% ছোট!",
              en: "`Tight` places `d`, `b`, `a`, `c` back-to-back with only 2 trailing bytes—shrinking the record to 16 bytes with full CPU alignment.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "৪টি Struct/Union সিনট্যাক্স যার সূক্ষ্ম পার্থক্য জানা জরুরি",
          en: "4 Struct & Union Syntax Details Worth Memorizing",
        },
        items: [
          {
            symbol: "p->x",
            context: { bn: "স্ট্রাকট পয়েন্টার অ্যাক্সেস", en: "Arrow member access" },
            meaning: {
              bn: "`(*p).x`-এর সমান; ভ্যালুর ক্ষেত্রে `.` আর পয়েন্টারের ক্ষেত্রে `->` ব্যবহৃত হয়।",
              en: "Dereferences struct pointer `p` and accesses member `x`; use `.` on values and `->` on pointers.",
            },
          },
          {
            symbol: "typedef struct Tag { ... } Tag;",
            context: { bn: "সেলফ-রেফারেন্সিং স্ট্রাকট (Linked List)", en: "Self-referential struct idiom" },
            meaning: {
              bn: "স্ট্রাকট বডির ভেতরে `struct Tag *next;` লিখতে চাইলে শুরুতে ট্যাগ নাম রাখা বাধ্যতামূলক।",
              en: "Giving the struct a tag name lets you write `struct Tag *next;` inside the body before the `typedef` completes.",
            },
          },
          {
            symbol: "offsetof(T, m)",
            context: { bn: "`<stddef.h>` ম্যাক্রো", en: "Compile-time member byte offset" },
            meaning: {
              bn: "টাইপ `T`-এর ভেতর মেম্বার `m` কত নম্বর বাইট থেকে শুরু তা `size_t` হিসেবে দেয়।",
              en: "Evaluates at compile time to the `size_t` byte offset of member `m` inside struct `T`.",
            },
          },
          {
            symbol: "alignof(T)",
            context: { bn: "C11 `<stdalign.h>`", en: "Alignment requirement operator" },
            meaning: {
              bn: "টাইপ `T`-এর জন্য প্রয়োজনীয় ন্যূনতম মেমোরি অ্যালাইনমেন্ট (২-এর ঘাত) জানায়।",
              en: "Returns the required byte alignment (a power of two) for type `T`.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "(Point){ .x = 3, .y = 4 }",
          type: "Point (compound literal)",
          value: "{ 3, 4 }",
          explanation: {
            bn: "C99 compound literal: আলাদা ভ্যারিয়েবল ঘোষণা না করেই ফাংশন আর্গুমেন্টে বা রিটার্নে সরাসরি স্ট্রাকট তৈরি করে।",
            en: "Constructs an anonymous `Point` object inline for passing to functions or returning values.",
          },
        },
        {
          expr: "sizeof(struct { char a; int b; })",
          type: "size_t",
          value: "8",
          explanation: {
            bn: "`a` (1B) + 3B padding + `b` (4B) = 8 বাইট, কারণ `int`-কে ৪-এর গুণিতক অফসেটে বসতে হয়।",
            en: "`a` (1B) plus 3 pad bytes to align `b` (4B) on offset 4 yields 8 bytes total.",
          },
        },
        {
          expr: "offsetof(Node, next)",
          type: "size_t",
          value: "8 (after int + 4B pad on 64-bit)",
          explanation: {
            bn: "64-bit পয়েন্টার ৮-বাইট অ্যালাইনড হওয়ায় একটি `int` ফিল্ডের পর ৪ বাইট padding থাকে।",
            en: "On 64-bit platforms, an 8-byte pointer following a 4-byte `int` starts at byte offset 8.",
          },
        },
        {
          expr: "sizeof(union { int i; double d; })",
          type: "size_t",
          value: "8",
          explanation: {
            bn: "ইউনিয়ন সব মেম্বারকে এক ঠিকানায় বসায়, তাই সাইজ সবচেয়ে বড় মেম্বারের সমান (`8`)।",
            en: "A union overlays its members at offset 0, sizing itself to the largest member (`double`).",
          },
        },
      ],
      walkthroughTitle: {
        bn: "Structs ও Unions-এ যে ৩টি ভুল সবচেয়ে বেশি ঘটে",
        en: "3 Common Struct, Union & Padding Traps",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: ফাংশনে স্ট্রাকট ভ্যালু হিসেবে পাঠিয়ে পরিবর্তন করার চেষ্টা",
            en: "Trap 1: Mutating a Struct Passed by Value Instead of Pointer",
          },
          severity: "crash",
          lang: "c",
          incorrectCode: `#include <stdio.h>

typedef struct { int hp; } Hero;

void heal(Hero h) { // Receives a COPY!
    h.hp += 20;
}

int main(void) {
    Hero a = { .hp = 50 };
    heal(a);
    printf("hp=%d\\n", a.hp); // Still 50!
    return 0;
}`,
          errorOutput: `hp=50 (expected 70 -- mutation lost on local copy!)`,
          correctCode: `#include <stdio.h>

typedef struct { int hp; } Hero;

void heal(Hero *h) {
    if (h != NULL) {
        h->hp += 20;
    }
}

int main(void) {
    Hero a = { .hp = 50 };
    heal(&a);
    printf("hp=%d\\n", a.hp); // 70
    return 0;
}`,
          explanation: {
            bn: "অ্যারের মতো নয় — `struct` ফাংশনে সবসময় **Pass by Value** (সম্পূর্ণ কপি) হয়! আসল স্ট্রাকট বদলাতে হলে `&a` পাঠিয়ে `h->hp` দিয়ে আপডেট করতে হবে।",
            en: "Unlike arrays, structs never decay to pointers—they copy by value. Pass `&a` and mutate via `h->hp`.",
          },
        },
        {
          title: {
            bn: "Trap 2: ফাইল বা নেটওয়ার্কে কাঁচা `struct` লিখে দেওয়া (Padding + Endianness বাগ)",
            en: "Trap 2: Dumping a Raw Padded `struct` Directly Over the Network",
          },
          severity: "security",
          lang: "c",
          incorrectCode: `// Different compilers/architectures add different padding & byte order!
typedef struct {
    uint8_t type;
    uint32_t length; // 3 uninitialized padding bytes sit before length!
} PacketHeader;

// Writing raw sizeof(PacketHeader) leaks stack garbage from padding bytes!
fwrite(&hdr, sizeof(hdr), 1, fp);`,
          errorOutput: `Wire mismatch: sent 8 bytes (including 3 uninitialized padding bytes) instead of 5-byte protocol header`,
          correctCode: `// Explicitly serialize fields in deterministic big-endian (network) order:
uint8_t wire[5];
wire[0] = hdr.type;
wire[1] = (uint8_t)(hdr.length >> 24);
wire[2] = (uint8_t)(hdr.length >> 16);
wire[3] = (uint8_t)(hdr.length >> 8);
wire[4] = (uint8_t)(hdr.length);
fwrite(wire, 1, sizeof(wire), fp);`,
          explanation: {
            bn: "স্ট্রাকটের padding বাইটে পূর্বের Stack মেমোরির সংবেদনশীল ডেটা (যেমন পাসওয়ার্ডের অংশ!) থেকে যেতে পারে — কাঁচা `fwrite` করলে সেটা নেটওয়ার্কে লিক হয়ে যায় (Info Leak vulnerability) এবং অন্য CPU-তে লেআউট মেলে না।",
            en: "Raw struct serialization leaks uninitialized padding bytes (real kernel CVEs!) and breaks across architectures. Explicitly pack bytes for wire/disk formats.",
          },
        },
        {
          title: {
            bn: "Trap 3: সেলফ-রেফারেন্সিং স্ট্রাকটে ট্যাগ ভুলে যাওয়া (`unknown type name`)",
            en: "Trap 3: Self-Referential `typedef struct` Without a Struct Tag",
          },
          severity: "compile-error",
          lang: "c",
          incorrectCode: `typedef struct {
    int value;
    Node *next; // Error: 'Node' is not yet declared at this line!
} Node;`,
          errorOutput: `error: unknown type name 'Node'`,
          correctCode: `typedef struct Node {
    int value;
    struct Node *next; // Valid: tag 'struct Node' is in scope immediately
} Node;`,
          explanation: {
            bn: "`typedef` নাম `Node` তৈরি হয় বন্ধনী `}` শেষ হওয়ার পর; তাই ভেতরে নিজের পয়েন্টার রাখতে `typedef struct Node { ... struct Node *next; } Node;` লিখতে হয়।",
            en: "The `typedef` alias `Node` is only visible after the closing brace; declare a struct tag (`struct Node`) so the body can point to itself.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "প্রোডাকশন কৌশল: `_Static_assert` দিয়ে লেআউট লক ও কেন `__attribute__((packed))` এড়িয়ে চলবে",
          en: "Production Habits: Locking Layouts With `_Static_assert` & Avoiding Blind Packing",
        },
        intro: {
          bn: "কম্পাইলারের লেআউট অনুমান না করে কম্পাইল টাইমেই তা যাচাই করো — এবং প্যাকিংয়ের আসল খরচ জানো।",
          en: "Never guess struct sizes in performance-critical or ABI-bound code—assert them at compile time and respect hardware alignment.",
        },
        blocks: [
          {
            title: {
              bn: "১. `_Static_assert` দিয়ে স্ট্রাকট সাইজ গার্ড করো",
              en: "1. Enforce Struct Size Budgets With C11 `_Static_assert`",
            },
            body: {
              bn: "ভবিষ্যতে কেউ অসাবধানে একটি `char` ফিল্ড ভুল জায়গায় যোগ করে স্ট্রাকটটিকে ১৬ থেকে ২৪ বাইট করে ফেললে `_Static_assert` সাথে সাথেই বিল্ড থামিয়ে দেবে!",
              en: "Placing a `_Static_assert` right below hot structs prevents accidental padding regressions in code reviews.",
            },
            lang: "c",
            code: `#include <stdint.h>

typedef struct {
    uint64_t id;
    uint32_t flags;
    uint16_t port;
    uint8_t proto;
    uint8_t version;
} ConnKey;

_Static_assert(sizeof(ConnKey) == 16, "ConnKey must stay 16 bytes (zero padding)");`,
          },
          {
            title: {
              bn: "২. কেন `__attribute__((packed))` বেশিরভাগ সময় খারাপ সমাধান?",
              en: "2. Why `__attribute__((packed))` Is Usually the Wrong Tool",
            },
            body: {
              bn: "প্যাকড স্ট্রাকট অ্যালাইনমেন্ট ভেঙে দেয়: এতে CPU-কে দুটো মেমোরি লোড করতে হয়, কিছু RISC আর্কিটেকচারে হার্ডওয়্যার ফল্ট (`SIGBUS`) ঘটে, এবং প্যাকড মেম্বারের ঠিকানা নেওয়া Undefined Behavior হতে পারে। তার বদলে সবসময় আগে **ফিল্ড রি-অর্ডার** করো!",
              en: "Packing strips natural alignment, causing slower split loads, `SIGBUS` crashes on strict-alignment targets, and UB when taking pointers to misaligned members. Reorder fields first; serialize explicitly for wire formats.",
            },
            lang: "c",
            code: `// Prefer natural alignment via field ordering (portable ISO C17):
// 8-byte fields -> 4-byte fields -> 2-byte fields -> 1-byte fields`,
          },
          {
            title: {
              bn: "৩. `offsetof()` ও `memcmp()` প্যাডিং ফাঁদ (Beej Ch. 8.6, পৃ. ৫৬ ও Ch. 20.6, পৃ. ১৫৮)",
              en: "3. Inspecting Padding With `offsetof()` & Why `memcmp()` Lies (Beej Ch. 8.6, p. 56; Ch. 20.6, p. 158)",
            },
            body: {
              bn: "`<stddef.h>`-এর `offsetof(struct S, field)` দিয়ে ঠিক কোন বাইটে কোন ফিল্ড বসছে তা মেপে দেখো। দুটি `struct`-এর সব ফিল্ড সমান হলেও তাদের মাঝখানের অ-ইনিশিয়ালাইজড padding বাইটে আবর্জনা থাকতে পারে — তাই `memcmp(&a, &b, sizeof a)` মিথ্যা 'অসমান' রিটার্ন করে! নিরাপদ উপায় হলো প্রতিটি ফিল্ড আলাদাভাবে তুলনা করা।",
              en: "Use `offsetof(struct S, field)` from `<stddef.h>` to measure exact member offsets. Two structs with identical field values can still hold garbage in their padding bytes, causing `memcmp(&a, &b, sizeof a)` to falsely report inequality—compare structs field-by-field instead.",
            },
          },
        ],
        checklist: [
          {
            bn: "নতুন `struct` তৈরি করতে সবসময় designated initializer (`.field = val`) ব্যবহার করো।",
            en: "Initialize structs with designated initializers so omitted members start cleanly at zero.",
          },
          {
            bn: "যেকোনো `union`-কে অবশ্যই একটি `enum` ট্যাগের সাথে একই `struct`-এ রাখো (Tagged Union)।",
            en: "Wrap every `union` inside a `struct` paired with an `enum` tag and switch exhaustively on it.",
          },
          {
            bn: "মেমোরি-হট স্ট্রাকটের ফিল্ড বড়-থেকে-ছোট অ্যালাইনমেন্টে সাজাও এবং `_Static_assert` দিয়ে সাইজ লক করো।",
            en: "Order fields from largest to smallest alignment and lock critical struct sizes with `_Static_assert`.",
          },
          {
            bn: "কখনো `memcmp` দিয়ে স্ট্রাকট তুলনা বা কাঁচা `fwrite` দিয়ে নেটওয়ার্কে পাঠিও না (padding bytes!)।",
            en: "Never compare structs with `memcmp` or serialize raw padded structs directly to disk/network.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: `Shape` Tagged Union দিয়ে ক্ষেত্রফল হিসাব করো",
          en: "Mini Challenge: Compute Area for a `Shape` Tagged Union",
        },
        prompt: {
          bn: "একটি `Shape` Tagged Union তৈরি করো যা `SHAPE_CIRCLE` (`double radius`) অথবা `SHAPE_RECT` (`double width, height`) ধারণ করতে পারে। এরপর `double shape_area(const Shape *s)` ফাংশন লেখো যা `s->kind` দেখে সঠিক ক্ষেত্রফল ফেরত দেবে।",
          en: "Define a `Shape` tagged union representing either `SHAPE_CIRCLE` (`double radius`) or `SHAPE_RECT` (`double width, height`), then write `double shape_area(const Shape *s)` switching on `s->kind`.",
        },
        hint: {
          bn: "`union` এর ভেতরে `SHAPE_RECT`-এর জন্য একটি নেস্টেড `struct { double width, height; } rect;` রাখো।",
          en: "Put a nested `struct { double width, height; } rect;` inside the `union` alongside `double radius;`.",
        },
        lang: "c",
        sampleSolution: `#include <stdio.h>

typedef enum {
    SHAPE_CIRCLE,
    SHAPE_RECT
} ShapeKind;

typedef struct {
    ShapeKind kind;
    union {
        double radius;
        struct {
            double width;
            double height;
        } rect;
    } as;
} Shape;

double shape_area(const Shape *s) {
    switch (s->kind) {
        case SHAPE_CIRCLE: return 3.141592653589793 * s->as.radius * s->as.radius;
        case SHAPE_RECT:   return s->as.rect.width * s->as.rect.height;
    }
    return 0.0;
}

int main(void) {
    Shape c = { .kind = SHAPE_CIRCLE, .as.radius = 2.0 };
    Shape r = { .kind = SHAPE_RECT,   .as.rect = { .width = 4.0, .height = 5.0 } };
    printf("circle=%.2f, rect=%.2f\\n", shape_area(&c), shape_area(&r));
    return 0;
}`,
      },
      nextBridge: {
        text: {
          bn: "তুমি এখন C-এর যেকোনো জটিল ডেটা মডেল (`struct` + Tagged `union`) সুন্দরভাবে সাজাতে পারো। **এবার প্রোগ্রামটাকে বাস্তব দুনিয়ার সাথে কথা বলাও: ডিস্ক থেকে ফাইল পড়া-লেখা, `EOF`-এর বিখ্যাত `int` vs `char` বাগ, আর `argc`/`argv` দিয়ে পেশাদার CLI টুল বানানো!**",
          en: "You can now model rich, cache-friendly data with structs and tagged unions. **Next: connect your C programs to the real world—buffered `FILE*` streams, the notorious `int` vs `char` `EOF` bug, `errno`/`perror`, and `argc`/`argv` CLI parsing!**",
        },
        nextSlug: "c-file-io-cli-args",
        nextTitle: {
          bn: "File I/O, `EOF` Bug ও CLI Arguments (`argc`/`argv`)",
          en: "File I/O, `EOF` Bug & CLI Arguments (`argc`/`argv`)",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 38: File I/O (`FILE*`), Binary vs Text, `EOF` Bug, `errno` & `argc`/`argv`
  // =========================================================================
  {
    slug: "c-file-io-cli-args",
    stageId: 1,
    order: 38,
    cCurriculumTier: 1,
    codeMode: "c-only",
    title: {
      bn: "File I/O (`FILE*`), Binary বনাম Text, `EOF` Bug ও `argc`/`argv` CLI",
      en: "File I/O (`FILE*`), Binary vs. Text, `EOF` Bug & `argc`/`argv` CLI",
    },
    shortTitle: {
      bn: "File I/O ও CLI Args",
      en: "File I/O & CLI Args",
    },
    summary: {
      bn: "বাফার্ড `FILE*` স্ট্রিম (`fopen`, `fgets`, `fread`, `fwrite`, `fclose`), টেক্সট বনাম বাইনারি মোড, বিখ্যাত `int c = fgetc(fp)` বনাম `char c` **`EOF` বাগ**, `errno`/`perror` এরর হ্যান্ডলিং, এবং `argc`/`argv` দিয়ে পরিষ্কার CLI টুল বানানো শেখো।",
      en: "Master buffered `FILE*` streams (`fopen`, `fgets`, `fread`, `fwrite`, `fclose`), text vs. binary modes, the classic `int` vs. `char` **`EOF` bug**, `errno`/`perror` diagnostics, and robust `argc`/`argv` CLI parsing with `EXIT_SUCCESS`/`EXIT_FAILURE`.",
    },
    readMinutes: 16,
    difficulty: "Intermediate",
    prerequisites: ["c-structs-unions-enums-padding"],
    whyItMatters: {
      bn: "রিয়েল-ওয়ার্ল্ড সিস্টেম প্রোগ্রামিংয়ের অর্ধেকই হলো ফাইল, স্ট্রিম ও কমান্ড-লাইন ফ্ল্যাগ সামলানো (`grep`, `wc`, `sqlite3`, `git`)। একটি ভুল `char c = fgetc(fp)` লুপ বাইনারি ফাইলকে মাঝপথে কেটে দেয় বা অসীম লুপে আটকে দেয়, আর `fopen`-এর `NULL` চেক না করলে ইউজারের ভুল ফাইলের নামেই প্রোগ্রাম ক্র্যাশ করে!",
      en: "Half of systems programming is driving files, streams, and CLI arguments (`grep`, `wc`, `git`, `sqlite3`). A single `char c = fgetc(fp)` mistake silently truncates binary data or spins forever, and skipping `NULL`/`fclose` checks loses user data.",
    },
    mentalModel: {
      heading: {
        bn: "`FILE*` হলো ইউজার-স্পেস বাফারসহ স্ট্রিম হ্যান্ডেল, আর `EOF` কোনো বাইট নয় — একটি ইন-ব্যান্ড সিগন্যাল!",
        en: "`FILE*` Is a Buffered Stream Handle, and `EOF` Is an Out-of-Range `int` Sentinel",
      },
      paragraphs: [
        {
          bn: "প্রতিবার ১ বাইট পড়ার জন্য সরাসরি OS কার্নেলে যাওয়া (syscall) মারাত্মক ধীর। তাই `<stdio.h>`-এর **`FILE *`** ভেতরে সাধারণত ৪–৮ KB ইউজার-স্পেস বাফার রাখে: তুমি যখন `fgetc` বা `fgets` কল করো, লাইব্রেরি একবারেই বড় চাঙ্ক ডিস্ক থেকে এনে RAM বাফারে রাখে। একইভাবে `fprintf`/`fwrite` আগে বাফারে লেখে, তারপর বাফার ভরলে বা `fflush(fp)`/`fclose(fp)` করলে ডিস্কে পাঠায়!",
          en: "Invoking an OS system call for every single byte would crawl. `<stdio.h>` wraps each OS handle in a **`FILE *`** with an internal user-space buffer (often 4–8 KB): `fgets`/`fread` refill it in bulk, and `fprintf`/`fwrite` flush to disk when full, on newline (`stdout` terminal), or on `fflush`/`fclose`.",
        },
        {
          bn: "**বিখ্যাত `EOF` বাগ**: একটি বাইটের সম্ভাব্য মান ২৫৬টি (`0x00` থেকে `0xFF`)। কিন্তু `fgetc(fp)`-কে এই ২৫৬টি বাইটের পাশাপাশি **আরেকটি** মান ফেরত দিতে হয় — **`EOF`** (যার মান `-1`), অর্থাৎ মোট **২৫৭টি** আলাদা মান! তাই `fgetc` রিটার্ন করে `int`। তুমি যদি ভুলে `char c = fgetc(fp);` লেখো: (১) ARM-এর মতো `unsigned char` প্ল্যাটফর্মে `c` কখনোই `-1` হবে না → **অসীম লুপ**! (২) x86-এর মতো `signed char` প্ল্যাটফর্মে বৈধ বাইট `0xFF` (`255`) হয়ে যাবে `-1` → বাইনারি ফাইল **মাঝপথে থেমে যাবে**!",
          en: "**The Classic `EOF` Bug**: A raw byte has 256 possible values (`0x00..0xFF`), yet `fgetc(fp)` must also report **`EOF`** (`-1`)—257 distinct states! That is why `fgetc` returns `int`. Storing it in `char` breaks on both platforms: when `char` is unsigned (e.g., ARM), `c == EOF` is *never* true (**infinite loop**); when `char` is signed (e.g., x86), valid byte `0xFF` becomes `-1` (**premature truncation**).",
        },
        {
          bn: "টেক্সট মোড (`\"r\"`/`\"w\"`) বনাম বাইনারি মোড (`\"rb\"`/`\"wb\"`): Windows-এ টেক্সট মোড ডিস্কের `\\r\\n`-কে মেমোরিতে `\\n` বানায় এবং `0x1A` (Ctrl+Z)-কে ফাইল শেষ ভাবতে পারে! তাই ছবি, ডেটাবেস, বা কাঁচা বাইটে সবসময় **`\"rb\"` / `\"wb\"`** ব্যবহার করো। আর প্রতিটি C প্রোগ্রাম `int main(int argc, char *argv[])` হিসেবে কমান্ড-লাইন আর্গুমেন্ট পায়: `argv[0]` প্রোগ্রামের নাম, `argv[1..argc-1]` ইউজারের আর্গুমেন্ট, এবং `argv[argc]` নিশ্চিতভাবে `NULL`!",
          en: "Text mode (`\"r\"`/`\"w\"`) translates line endings (`\\r\\n` ↔ `\\n` on Windows), whereas binary mode (`\"rb\"`/`\"wb\"`) preserves every byte verbatim—always use `\"rb\"`/`\"wb\"` with `fread`/`fwrite`. For CLI tools, `int main(int argc, char *argv[])` hands you `argc` arguments (`argv[0]` is program name, `argv[argc]` is guaranteed `NULL`), and `<stdlib.h>` provides portable `EXIT_SUCCESS` and `EXIT_FAILURE`.",
        },
      ],
      analogy: {
        bn: "`FILE*` বাফার হলো রেস্টুরেন্টের ওয়েটারের ট্রে: প্রতিটা চামচের জন্য রান্নাঘরে (OS কার্নেলে) দৌড়ানোর বদলে সে পুরো ট্রে ভর্তি করে আনে। আর `fclose(fp)` না করা মানে রান্নাঘরের শেষ অর্ডার (`fflush`) না পাঠিয়েই দোকান বন্ধ করা!",
        en: "A `FILE*` buffer is a waiter's tray: instead of walking to the kitchen (OS kernel) for every spoon, it batches trips. Skipping `fclose(fp)` is closing the restaurant while orders are still sitting unsent on the tray.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: একজন প্রোগ্রামার ফাইল পড়তে লিখল `while (!feof(fp)) { if (fgets(buf, sizeof(buf), fp)) count++; }` — ধরো ফাইলটা খালি নয়, ঠিক ২ লাইন আছে। `feof(fp)` ফ্ল্যাগটি ঠিক **কখন** `true` হয়?",
        en: "Predict first: someone writes `while (!feof(fp)) { fgets(buf, sizeof(buf), fp); puts(buf); }` on a 2-line file. When does `feof(fp)` actually become true, and what bug happens?",
      },
      answer: {
        bn: "`feof(fp)` শেষ লাইন পড়ার পর নয় — বরং একটি রিড কল **ব্যর্থ হয়ে EOF পেরিয়ে যাওয়ার পর** `true` হয়! তাই `while (!feof(fp))` দিয়ে লুপ চালালে শেষ `fgets` ব্যর্থ হওয়ার পরও লুপের বডি **আরেকবার** চলে এবং শেষ লাইনটি **দুবার প্রিন্ট** করে!",
        en: "`feof(fp)` only becomes true *after* a read attempt hits end-of-file and fails! Thus `while (!feof(fp))` executes the loop body one extra time after the last line, duplicating the final line (or printing garbage on empty files).",
      },
    },
    visualizerId: "stack-heap",
    visualizerIntro: {
      bn: "নিচের Stack বনাম Heap ভিজ্যুয়ালাইজারে দেখো কীভাবে তোমার `main` ফ্রেমের `FILE *fp` পয়েন্টারটি Stack-এ থাকে, অথচ আসল `FILE` কন্ট্রোল স্ট্রাকচার ও তার I/O বাফারটি `fopen()` দ্বারা Heap-এ অ্যালোকেট হয় (এবং `fclose()` করলে মুক্ত হয়)।",
      en: "Use the Stack vs. Heap visualizer below to cement the ownership split: your local `FILE *fp` pointer lives on the Stack, while the underlying `FILE` object and I/O buffer are managed dynamically until `fclose(fp)` releases them.",
    },
    codeExample: {
      title: {
        bn: "বাইনারি/টেক্সট রিডার + `argc`/`argv` ও `perror` CLI টুল (C17)",
        en: "Line & Byte Counter CLI Using `argc`/`argv`, `fgetc` (`int`) & `perror` (C17)",
      },
      description: {
        bn: "একটি বাস্তব `wc`-স্টাইল CLI টুল যা কমান্ড-লাইন থেকে ফাইলের নাম নেয়, `int c = fgetc(fp)` দিয়ে নিরাপদে সব বাইট ও লাইন গোনে, এবং `errno`/`perror` দিয়ে পরিষ্কার ডায়াগনস্টিক দেখায়।",
        en: "A runnable `wc`-style C17 CLI tool that validates `argc`/`argv`, counts bytes and lines using `int c = fgetc(fp)` in binary mode, checks `ferror`, and exits with `EXIT_SUCCESS` or `EXIT_FAILURE`.",
      },
      c: {
        code: `#include <errno.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int inspect_file(const char *path) {
    FILE *fp = fopen(path, "rb"); // binary mode: no newline translation
    if (fp == NULL) {
        fprintf(stderr, "error: cannot open '%s': %s\\n", path, strerror(errno));
        return -1;
    }

    size_t bytes = 0;
    size_t lines = 0;
    int ch; // MUST be int, NEVER char!
    while ((ch = fgetc(fp)) != EOF) {
        bytes++;
        if (ch == '\\n') {
            lines++;
        }
    }

    if (ferror(fp)) {
        perror("read failed");
        fclose(fp);
        return -1;
    }

    if (fclose(fp) != 0) {
        perror("fclose failed");
        return -1;
    }

    printf("%s -> %zu lines, %zu bytes\\n", path, lines, bytes);
    return 0;
}

int main(int argc, char *argv[]) {
    if (argc < 2) {
        fprintf(stderr, "Usage: %s <file1> [file2 ...]\\n", argv[0]);
        return EXIT_FAILURE;
    }

    int status = EXIT_SUCCESS;
    for (int i = 1; i < argc; i++) {
        if (inspect_file(argv[i]) != 0) {
            status = EXIT_FAILURE;
        }
    }
    return status;
}`,
        note: {
          bn: "খেয়াল করো: এরর মেসেজগুলো `stdout`-এ নয়, **`stderr`**-এ পাঠানো হয়েছে যাতে আউটপুট পাইপ (`./tool a.txt > out.txt`) করলেও এরর হারায় না! আর `int ch` হওয়ায় `0xFF` বাইট থাকলেও লুপ থামবে না।",
          en: "Diagnostics go to `stderr` (never polluting `stdout` pipes), `ch` is `int` so byte `0xFF` never mimics `EOF`, and both `ferror(fp)` and `fclose(fp)` are checked.",
        },
        runCmd: "gcc -Wall -Wextra -std=c17 file_stats.c -o file_stats && ./file_stats file_stats.c",
      },
      rust: {
        code: `// This lesson focuses on C17 FILE* streams, EOF handling, and argc/argv CLI tools.
fn main() {
    println!("Switch to the C tab for the runnable C17 example.");
}`,
        note: {
          bn: "এই লেসনটি C-কেন্দ্রিক (`c-only` মোডে Rust ট্যাব লুকানো থাকে)।",
          en: "This lesson is C-focused (hidden under `c-only` mode).",
        },
        runCmd: "rustc note.rs && ./note",
      },
      csharp: {
        code: `// This lesson focuses on C17 FILE* streams, EOF handling, and argc/argv CLI tools.
Console.WriteLine("Switch to the C tab for the runnable C17 example.");`,
        note: {
          bn: "এই লেসনটি C-কেন্দ্রিক (`c-only` মোডে C# ট্যাব লুকানো থাকে)।",
          en: "This lesson is C-focused (hidden under `c-only` mode).",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "`fgetc(fp)`-এর মান সবসময় `int`-এ রাখো, কখনো `char`-এ নয়", en: "Always Store `fgetc(fp)` in an `int`, Never a `char`" },
        detail: {
          bn: "`int` না নিলে `unsigned char` মেশিনে অসীম লুপ আর `signed char` মেশিনে `0xFF` বাইটে অকাল `EOF` ঘটবে।",
          en: "`fgetc` returns 257 distinct values (`0..255` plus `EOF = -1`); cramming it into an 8-bit `char` loses information.",
        },
      },
      {
        title: { bn: "রিড লুপের শর্ত হবে রিড ফাংশন নিজে, `while (!feof(fp))` নয়", en: "Loop on the Read Call Itself, Never `while (!feof(fp))`" },
        detail: {
          bn: "`while (fgets(...))` বা `while ((c = fgetc(fp)) != EOF)` লেখো; লুপ শেষে `ferror(fp)` দিয়ে আসল I/O এরর আর স্বাভাবিক EOF আলাদা করো।",
          en: "Check `fgets(...) != NULL` or `fread(...) > 0` directly, then inspect `ferror(fp)` after the loop exits.",
        },
      },
      {
        title: { bn: "বাইনারি ডেটায় সবসময় `\"rb\"`/`\"wb\"` এবং `fread`/`fwrite`", en: "Use `\"rb\"`/`\"wb\"` + `fread`/`fwrite` for Binary Files" },
        detail: {
          bn: "টেক্সট মোড Windows-এ `\\r\\n` রূপান্তর করে বাইনারি ফাইল নষ্ট করে দিতে পারে; `\"rb\"`/`\"wb\"` প্রতিটি বাইট অক্ষত রাখে।",
          en: "Binary mode disables platform newline translation so every byte round-trips identically on Linux, macOS, and Windows.",
        },
      },
      {
        title: { bn: "এরর পাঠাও `stderr`-এ এবং রিটার্ন করো `EXIT_SUCCESS`/`EXIT_FAILURE`", en: "Write Errors to `stderr` & Return `EXIT_SUCCESS`/`EXIT_FAILURE`" },
        detail: {
          bn: "`perror()` বা `strerror(errno)` ইউজারকে OS-এর আসল কারণ (`No such file`, `Permission denied`) দেখায়।",
          en: "Using `perror`/`strerror(errno)` on `stderr` and standard exit codes lets shell scripts and CI pipelines compose cleanly with your tool.",
        },
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "c-t1-l3-q1",
        question: {
          bn: "`char c; while ((c = fgetc(fp)) != EOF)` কোডটি কেন একটি গুরুতর বাগ?",
          en: "Why is `char c; while ((c = fgetc(fp)) != EOF)` a notorious C bug?",
        },
        options: [
          { bn: "`fgetc` শুধুমাত্র `double` ফেরত দেয়", en: "`fgetc` returns a `double`" },
          { bn: "`signed char`-এ বৈধ বাইট `0xFF` ভুলবশত `EOF` (`-1`) হয়ে যায়, আর `unsigned char`-এ `c` কখনোই `-1` না হওয়ায় অসীম লুপ হয়", en: "On signed-`char` platforms byte `0xFF` mimics `EOF` (`-1`), while on unsigned-`char` platforms `c` can never equal `-1` (infinite loop)" },
          { bn: "`fgetc` কম্পাইল হতে `<stdlib.h>` লাগে", en: "`fgetc` requires `<stdlib.h>`" },
          { bn: "`EOF`-এর মান `0`", en: "`EOF` is defined as `0`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "বাইটের ২৫৬টি মান + `EOF` (`-1`) = ২৫৭টি মান `char` (৮ বিট)-এ ধরে না; তাই `fgetc` এবং `getchar`-এর রিটার্ন ভ্যালু সবসময় `int` হতে হবে।",
          en: "An 8-bit `char` holds only 256 states, not 257 (`0..255` plus `EOF`). Always capture `fgetc`/`getchar` into an `int`.",
        },
      },
      {
        id: "c-t1-l3-q2",
        question: {
          bn: "`fread(buf, sizeof(Record), 10, fp)` ফাংশনটি সফলভাবে ৬টি রেকর্ড পড়ে ফাইলের শেষে পৌঁছালে কী মান ফেরত দেবে?",
          en: "If `fread(buf, sizeof(Record), 10, fp)` successfully reads 6 complete records before hitting end-of-file, what does it return?",
        },
        options: [
          { bn: "`6 * sizeof(Record)` (মোট বাইট সংখ্যা)", en: "`6 * sizeof(Record)` (total bytes)" },
          { bn: "`6` (সম্পূর্ণ পড়া আইটেমের সংখ্যা)", en: "`6` (the number of complete items read)" },
          { bn: "`-1` (`EOF`)", en: "`-1` (`EOF`)" },
          { bn: "`0`", en: "`0`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`fread(ptr, size, nmemb, fp)` সবসময় কতটি সম্পূর্ণ `size`-বাইটের **আইটেম** (সর্বোচ্চ `nmemb`) পড়া হয়েছে তা ফেরত দেয় — বাইট সংখ্যা পেতে হলে `size = 1` পাঠাতে হয়।",
          en: "`fread` returns the count of complete items (of `size` bytes each) read, not raw bytes—unless `size` is `1`.",
        },
      },
      {
        id: "c-t1-l3-q3",
        question: {
          bn: "কেন `fopen(\"image.png\", \"r\")`-এর বদলে `fopen(\"image.png\", \"rb\")` ব্যবহার করা জরুরি?",
          en: "Why should you open binary files with `fopen(\"image.png\", \"rb\")` instead of `\"r\"`?",
        },
        options: [
          { bn: "`\"r\"` মোডে ফাইল পড়া যায় না", en: "`\"r\"` mode cannot read files at all" },
          { bn: "টেক্সট মোড Windows-এর মতো সিস্টেমে `\\r\\n` ↔ `\\n` রূপান্তর করে এবং `0x1A` বাইটে পড়া থামিয়ে বাইনারি ডেটা বিকৃত করতে পারে", en: "Text mode can translate `\\r\\n` line endings or stop at `0x1A` on systems like Windows, corrupting binary data" },
          { bn: "`\"rb\"` স্বয়ংক্রিয়ভাবে ফাইল এনক্রিপ্ট করে", en: "`\"rb\"` encrypts the file automatically" },
          { bn: "`\"rb\"` বাফারিং বন্ধ করে দেয়", en: "`\"rb\"` disables stdio buffering" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "POSIX-এ `\"r\"` ও `\"rb\"` একই আচরণ করলেও Windows-এ টেক্সট মোড `\\r\\n` ও `Ctrl+Z` (`0x1A`) অনুবাদ করে; তাই পোর্টেবল বাইনারি I/O-তে `\"rb\"`/`\"wb\"` বাধ্যতামূলক।",
          en: "Binary mode ensures byte-for-byte fidelity across Windows and POSIX platforms.",
        },
      },
      {
        id: "c-t1-l3-q4",
        question: {
          bn: "টার্মিনালে `./grep -i \"main\" app.c` চালালে `argc`, `argv[0]`, এবং `argv[argc]`-এর মান যথাক্রমে কী হবে?",
          en: "When running `./grep -i \"main\" app.c`, what are `argc`, `argv[0]`, and `argv[argc]`?",
        },
        options: [
          { bn: "`argc = 3`, `argv[0] = \"-i\"`, `argv[3] = \"app.c\"`", en: "`argc = 3`, `argv[0] = \"-i\"`, `argv[3] = \"app.c\"`" },
          { bn: "`argc = 4`, `argv[0] = \"./grep\"`, `argv[4] = NULL`", en: "`argc = 4`, `argv[0] = \"./grep\"`, `argv[4] = NULL`" },
          { bn: "`argc = 4`, `argv[0] = \"-i\"`, `argv[4] = \"\"`", en: "`argc = 4`, `argv[0] = \"-i\"`, `argv[4] = \"\"`" },
          { bn: "`argc = 3`, `argv[0] = \"./grep\"`, `argv[3] = NULL`", en: "`argc = 3`, `argv[0] = \"./grep\"`, `argv[3] = NULL`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`argv[0]` প্রোগ্রামের নাম (`\"./grep\"`), পরের তিনটি ইউজার আর্গুমেন্ট (`\"-i\"`, `\"main\"`, `\"app.c\"`) = মোট `argc = 4`, এবং ISO C গ্যারান্টি দেয় যে `argv[argc]` সবসময় `NULL`।",
          en: "`argc` includes `argv[0]` (`./grep`) plus 3 arguments = `4`, and ISO C guarantees `argv[argc] == NULL`.",
        },
      },
      {
        id: "c-t1-l3-q5",
        question: {
          bn: "CLI আর্গুমেন্ট থেকে সংখ্যা পার্স করতে `atoi(argv[1])`-এর বদলে `strtol(argv[1], &end, 10)` কেন শ্রেয়?",
          en: "Why is `strtol(argv[1], &end, 10)` preferred over `atoi(argv[1])` for parsing CLI integers?",
        },
        options: [
          { bn: "`atoi` নেগেটিভ সংখ্যা পড়তে পারে না", en: "`atoi` cannot parse negative numbers" },
          { bn: "`atoi` ভুল ইনপুট (`\"abc\"`) আর আসল `\"0\"`-এর পার্থক্য করতে পারে না এবং ওভারফ্লোতে Undefined Behavior ঘটায়; `strtol` `end` ও `errno` দিয়ে সব ত্রুটি ধরে", en: "`atoi` cannot distinguish invalid input (`\"abc\"`) from `\"0\"` and causes UB on overflow, whereas `strtol` reports both via `end` and `errno`" },
          { bn: "`strtol` হেক্স ছাড়া কিছু পড়ে না", en: "`strtol` only parses hexadecimal" },
          { bn: "`atoi` C17-এ মুছে ফেলা হয়েছে", en: "`atoi` was removed in C17" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`atoi(\"xyz\")` নীরবে `0` ফেরত দেয়, ফলে ইউজার ভুল টাইপ করলেও প্রোগ্রাম টের পায় না! `strtol` দিয়ে `*end == '\\0'` ও `errno != ERANGE` যাচাই করলে ১০০% নিরাপদ পার্সিং হয়।",
          en: "`strtol` lets you reject non-numeric garbage (`end == s || *end != '\\0'`) and catch range overflow (`errno == ERANGE`), avoiding `atoi`'s silent failures and UB.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Beej's Guide to C Programming (v1.1.2)",
        author: "Brian Hall",
        section: { bn: "Ch 9 (File Input/Output, পৃ. ৫৭–৬৪; PDF পৃ. ৬৭–৭৪) ও Ch 18 (The Outside Environment: argc/argv, পৃ. ১২২–১৩০; PDF পৃ. ১৩২–১৪০)", en: "Ch 9 (File Input/Output, pp. 57–64; PDF pp. 67–74) & Ch 18 (The Outside Environment: argc/argv, pp. 122–130; PDF pp. 132–140)" },
        isFree: true,
        url: "https://beej.us/guide/bgc/",
      },
      {
        title: "W3Schools C Tutorial",
        author: "W3Schools",
        section: { bn: "C Files (Create, Write, Read)", en: "C Files (Create, Write, Read)" },
        isFree: true,
        url: "https://www.w3schools.com/c/",
      },
      {
        title: "C Programming: A Modern Approach (2nd Ed.)",
        author: "K. N. King",
        section: { bn: "Ch 22 — Input/Output", en: "Ch 22 — Input/Output" },
      },
      {
        title: "Modern C (3rd Edition)",
        author: "Jens Gustedt",
        section: { bn: "Level 1 — Streams, Files & Command-Line Arguments", en: "Level 1 — Streams, Files & Command-Line Arguments" },
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "C File I/O ও CLI প্রোগ্রামিংয়ের ৫টি মূল স্তম্ভ",
          en: "5 Pillars of C File I/O & CLI Programs",
        },
        intro: {
          bn: "যেকোনো নির্ভরযোগ্য Unix/Windows কমান্ড-লাইন টুল এই ৫টি ধারণার ওপর দাঁড়িয়ে থাকে।",
          en: "Every dependable command-line tool in C relies on these five standard library mechanisms.",
        },
        terms: [
          {
            term: "FILE * Stream",
            meaning: {
              bn: "একটি ওপেক (opaque) স্ট্রিম হ্যান্ডেল যা OS ফাইল ডেসক্রিপ্টর, বাফার, কার্সর পজিশন এবং EOF/এরর ফ্ল্যাগ ম্যানেজ করে।",
              en: "An opaque buffered stream handle managing the OS file handle, buffer, cursor position, and EOF/error flags.",
            },
          },
          {
            term: "EOF (-1)",
            meaning: {
              bn: "`<stdio.h>`-এ সংজ্ঞায়িত একটি নেগেটিভ `int` কনস্ট্যান্ট, যা কোনো ফাইল-বাইট নয় বরং স্ট্রিম শেষ বা রিড ব্যর্থ হওয়ার সংকেত।",
              en: "A negative `int` sentinel macro from `<stdio.h>` indicating end-of-file or a read error—never a byte stored inside the file.",
            },
          },
          {
            term: "errno & perror",
            meaning: {
              bn: "থ্রেড-লোকাল এরর কোড (`errno`) যা সর্বশেষ ব্যর্থ লাইব্রেরি/OS কলের কারণ ধরে রাখে; `perror` সেটিকে মানুষ-পঠনযোগ্য বার্তায় প্রিন্ট করে।",
              en: "The thread-local error variable set by failing I/O calls; `perror` prints a custom prefix plus the OS error description to `stderr`.",
            },
          },
          {
            term: "stdin / stdout / stderr",
            meaning: {
              bn: "প্রতিটি প্রসেসে স্বয়ংক্রিয়ভাবে খোলা ৩টি স্ট্রিম: ইনপুট (`stdin`), মূল আউটপুট (`stdout`), এবং আনবাফার্ড ডায়াগনস্টিক এরর (`stderr`)।",
              en: "Three standard pre-opened streams: input (`stdin`), primary data output (`stdout`), and unbuffered error diagnostics (`stderr`).",
            },
          },
          {
            term: "argc / argv",
            meaning: {
              bn: "`main`-এ আসা কমান্ড-লাইন আর্গুমেন্টের সংখ্যা (`argc`) ও স্ট্রিং পয়েন্টার অ্যারে (`argv`), যেখানে `argv[argc] == NULL`।",
              en: "Argument count (`argc`) and NULL-terminated array of argument strings (`argv`) passed to `main` by the OS.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "৩টি ক্লাসিক ভুল একসাথে: NULL চেক নেই, `char c` EOF বাগ ও `while (!feof)`",
          en: "Triple Anti-Pattern: No `NULL` Check, `char c` EOF Bug & `while (!feof)`",
        },
        intro: {
          bn: "পুরোনো অনেক টিউটোরিয়ালে নিচের মতো কোড দেখা যায় — কিন্তু বাস্তব ফাইল বা বাইনারি ডেটায় এটি ক্র্যাশ, ডুপ্লিকেট লাইন বা অসীম লুপ ঘটায়!",
          en: "Many outdated tutorials show code like this—and in production it segfaults on missing files, duplicates final lines, or hangs on binary input.",
        },
        lang: "c",
        code: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("missing.bin", "r"); // Forgot NULL check & binary mode!
    char c;                               // Bug: char instead of int!
    while (!feof(fp)) {                   // Bug: dereferences NULL or loops once too many!
        c = fgetc(fp);
        putchar(c);
    }
    fclose(fp);
    return 0;
}`,
        output: `Program terminated with signal SIGSEGV, Segmentation fault.
(On an existing file, also prints an extra 0xFF garbage byte at EOF!)`,
        whyItFailed: [
          {
            bn: "ফাইলটি না থাকায় `fopen` ফিরিয়ে দিয়েছে `NULL`; সেটি চেক না করেই `feof(NULL)` কল করায় সাথে সাথে Segfault!",
            en: "When `missing.bin` does not exist, `fopen` returns `NULL`; passing `NULL` to `feof`/`fgetc` immediately crashes.",
          },
          {
            bn: "ফাইল থাকলেও `while (!feof(fp))` শেষে `fgetc` থেকে `EOF` পাওয়ার পর `putchar(EOF)` চালিয়ে একটি ভুয়া বাইট প্রিন্ট করে।",
            en: "Even when the file exists, `while (!feof(fp))` reads `EOF` and passes it to `putchar` before discovering end-of-file.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: `fopen` চেক + `fgets` দিয়ে নিরাপদে লাইন-বাই-লাইন টেক্সট পড়া",
            en: "Step 1: Safe Line-by-Line Reading With `fopen` Guard & `fgets`",
          },
          explain: {
            bn: "`fgets` কখনোই বাফার ওভারফ্লো করে না এবং প্রতিটি লাইনের শেষে `'\\n'` ও `'\\0'` রাখে।",
            en: "`fgets` bounds reads to your buffer size and returns `NULL` cleanly at EOF or on error.",
          },
          lang: "c",
          code: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    FILE *out = fopen("notes.txt", "w");
    if (!out) { perror("fopen write"); return EXIT_FAILURE; }
    fprintf(out, "alpha\\nbeta\\n");
    if (fclose(out) != 0) { perror("fclose"); return EXIT_FAILURE; }

    FILE *in = fopen("notes.txt", "r");
    if (!in) { perror("fopen read"); return EXIT_FAILURE; }

    char line[64];
    int lineno = 0;
    while (fgets(line, (int)sizeof(line), in) != NULL) {
        printf("%d: %s", ++lineno, line);
    }
    fclose(in);
    return EXIT_SUCCESS;
}`,
          output: `1: alpha
2: beta`,
          breakdown: [
            {
              bn: "লেখার ফাইলে `fclose(out) != 0` চেক করা খুবই জরুরি — ডিস্ক পূর্ণ হয়ে গেলে শেষ বাফার ফ্লাশের এরর কেবল `fclose`-এই ধরা পড়ে!",
              en: "Checking `fclose(out)` catches delayed write errors (like a full disk) that occur only when the final buffer flushes.",
            },
            {
              bn: "`fgets` লাইনের `'\\n'` রেখে দেয়, তাই `printf(\"%d: %s\", ...)`-এ বাড়তি `\\n` দিতে হয়নি।",
              en: "`fgets` preserves the trailing `'\\n'`, avoiding double blank lines when printing.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: `fwrite` ও `fread` দিয়ে বাইনারি ডেটা পড়া-লেখা (`\"wb\"`/`\"rb\"`)",
            en: "Step 2: Binary Block I/O With `fwrite` and `fread` (`\"wb\"`/`\"rb\"`)",
          },
          explain: {
            bn: "কাঁচা সংখ্যা বা ফিক্সড-সাইজ বাইনারি ব্লক দ্রুত সংরক্ষণ ও লোড করতে বাইনারি মোড ব্যবহার করো এবং রিটার্ন কাউন্ট যাচাই করো।",
            en: "Use binary mode with `fwrite`/`fread` for exact byte-level persistence and verify the item count returned.",
          },
          lang: "c",
          code: `#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    const uint32_t samples[3] = { 100u, 255u, 4096u };

    FILE *wf = fopen("data.bin", "wb");
    if (!wf) { perror("wb"); return EXIT_FAILURE; }
    if (fwrite(samples, sizeof(samples[0]), 3, wf) != 3) {
        perror("fwrite");
        fclose(wf);
        return EXIT_FAILURE;
    }
    fclose(wf);

    uint32_t loaded[3] = {0};
    FILE *rf = fopen("data.bin", "rb");
    if (!rf) { perror("rb"); return EXIT_FAILURE; }
    size_t got = fread(loaded, sizeof(loaded[0]), 3, rf);
    fclose(rf);

    printf("read=%zu values=%u,%u,%u\\n", got, loaded[0], loaded[1], loaded[2]);
    return EXIT_SUCCESS;
}`,
          output: `read=3 values=100,255,4096`,
          breakdown: [
            {
              bn: "`fwrite` ও `fread` দুটোই কতটি পূর্ণ আইটেম প্রসেস হয়েছে তা ফেরত দেয়; প্রত্যাশিত সংখ্যার কম হলে বুঝতে হবে এরর বা অসম্পূর্ণ ফাইল।",
              en: "Checking `!= 3` immediately catches short writes or truncated binary files.",
            },
            {
              bn: "মনে রাখবে: একই মেশিনে `uint32_t` অ্যারে `fwrite` করা ঠিক আছে, কিন্তু ক্রস-প্ল্যাটফর্ম ফাইল ফরম্যাটে নির্দিষ্ট endianness (little/big-endian) এনকোডিং করতে হয়।",
              en: "Native `uint32_t` dumps work on matching-endian machines; portable binary formats explicitly encode little- or big-endian bytes.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: `int c = fgetc(fp)` দিয়ে `0xFF` বাইটসহ বাইনারি স্ট্রিম নিরাপদে পড়া",
            en: "Step 3: Prove Why `int c = fgetc(fp)` Handles Byte `0xFF` Cleanly",
          },
          explain: {
            bn: "ফাইলে `0xFF` বাইট লিখে `int c` দিয়ে পড়লে তা `255` হিসেবে পড়া হয় এবং কেবল আসল ফাইল শেষেই `EOF` (`-1`) আসে!",
            en: "Write a file containing `0xFF` (`255`) and read it back via `int c`: byte `0xFF` returns `255`, never colliding with `EOF` (`-1`).",
          },
          lang: "c",
          code: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    const unsigned char raw[3] = { 0x41, 0xFF, 0x42 };
    FILE *wf = fopen("raw.bin", "wb");
    if (!wf) return EXIT_FAILURE;
    fwrite(raw, 1, 3, wf);
    fclose(wf);

    FILE *rf = fopen("raw.bin", "rb");
    if (!rf) return EXIT_FAILURE;
    int c;
    while ((c = fgetc(rf)) != EOF) {
        printf("0x%02X ", (unsigned int)c);
    }
    printf("(eof=%d)\\n", feof(rf) != 0);
    fclose(rf);
    return EXIT_SUCCESS;
}`,
          output: `0x41 0xFF 0x42 (eof=1)`,
          breakdown: [
            {
              bn: "`fgetc` প্রতিটি বাইটকে `unsigned char` থেকে `int`-এ প্রমোট করে (`0xFF` → `+255`), আর ফাইল শেষে দেয় `-1` (`EOF`)।",
              en: "`fgetc` returns bytes as `unsigned char` converted to `int` (`0..255`), keeping `0xFF` (`+255`) cleanly distinct from `EOF` (`-1`).",
            },
            {
              bn: "এখানে `char c` নিলে x86-এ `0xFF` হয়ে যেত `-1` এবং `0x42` কখনোই প্রিন্ট হতো না!",
              en: "Had `c` been a signed `char`, reading `0xFF` would have terminated the loop early before reaching `0x42`.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: `argc`/`argv` ও `strtol` দিয়ে নিরাপদ CLI ফ্ল্যাগ পার্সিং",
            en: "Step 4: Robust `argc`/`argv` & `strtol` Argument Parsing",
          },
          explain: {
            bn: "`atoi` এড়িয়ে `strtol` দিয়ে পূর্ণসংখ্যা পার্স করো যাতে ভুল আর্গুমেন্ট (`\"12abc\"` বা ওভারফ্লো) সাথে সাথে ধরা পড়ে।",
            en: "Validate integer CLI arguments with `strtol` + `errno` + end-pointer inspection so malformed inputs fail cleanly with usage text.",
          },
          lang: "c",
          code: `#include <errno.h>
#include <limits.h>
#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

static bool parse_port(const char *s, int *out) {
    if (s == NULL || *s == '\\0') return false;
    errno = 0;
    char *end = NULL;
    long v = strtol(s, &end, 10);
    if (errno == ERANGE || end == s || *end != '\\0' || v < 1 || v > 65535) {
        return false;
    }
    *out = (int)v;
    return true;
}

int main(void) {
    const char *tests[3] = { "8080", "80abc", "99999" };
    for (int i = 0; i < 3; i++) {
        int port = 0;
        if (parse_port(tests[i], &port)) {
            printf("'%s' -> OK (%d)\\n", tests[i], port);
        } else {
            printf("'%s' -> INVALID\\n", tests[i]);
        }
    }
    return EXIT_SUCCESS;
}`,
          output: `'8080' -> OK (8080)
'80abc' -> INVALID
'99999' -> INVALID`,
          breakdown: [
            {
              bn: "`strtol` কল করার আগে `errno = 0;` রিসেট করা বাধ্যতামূলক, কারণ সফল কল `errno`-কে শূন্য করে না।",
              en: "Always reset `errno = 0` before `strtol`; standard library functions never clear a previous `errno` on success.",
            },
            {
              bn: "`*end != '\\0'` শর্তটি `\"80abc\"`-এর মতো আংশিক সংখ্যা ধরে ফেলে, যা `atoi` নীরবে `80` বলে চালিয়ে দিত!",
              en: "Checking `*end != '\\0'` rejects trailing junk like `\"80abc\"`, which `atoi` would silently accept as `80`.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "৪টি `<stdio.h>` ফ্ল্যাগ ও স্ট্রিম নিয়ম যা মনে রাখতেই হবে",
          en: "4 `<stdio.h>` Rules That Prevent Subtle I/O Bugs",
        },
        items: [
          {
            symbol: "\"rb\" / \"wb\"",
            context: { bn: "`fopen` বাইনারি মোড", en: "Binary file modes" },
            meaning: {
              bn: "নিউলাইন অনুবাদ ছাড়াই প্রতিটি বাইট হুবহু পড়া বা লেখা; ক্রস-প্ল্যাটফর্ম বাইনারি ডেটার জন্য আবশ্যিক।",
              en: "Reads/writes exact raw bytes without OS newline conversion; essential for cross-platform binary files.",
            },
          },
          {
            symbol: "errno",
            context: { bn: "`<errno.h>` থ্রেড-লোকাল ভ্যারিয়েবল", en: "Last OS/library error code" },
            meaning: {
              bn: "কেবল কোনো ফাংশন ব্যর্থ হওয়ার **ঠিক পরেই** এর মান বৈধ; সফল কলের পর `errno` পড়বে না।",
              en: "Meaningful only immediately after a function reports failure; successful calls do not reset it to zero.",
            },
          },
          {
            symbol: "stderr",
            context: { bn: "আনবাফার্ড এরর স্ট্রিম", en: "Unbuffered error output" },
            meaning: {
              bn: "সব এরর ও usage মেসেজ `fprintf(stderr, ...)` দিয়ে পাঠাও যাতে রিডাইরেক্টেড `stdout` ডেটা দূষিত না হয়।",
              en: "Always send errors and usage hints to `stderr` so piped `stdout` output remains clean machine-readable data.",
            },
          },
          {
            symbol: "EXIT_FAILURE",
            context: { bn: "`<stdlib.h>` পোর্টেবল এক্সিট কোড", en: "Portable non-zero exit status" },
            meaning: {
              bn: "শেল ও CI পাইপলাইনকে জানায় প্রোগ্রামটি ব্যর্থ হয়েছে (সফল হলে `EXIT_SUCCESS` অর্থাৎ `0`)।",
              en: "Signals failure to shells and scripts, paired with `EXIT_SUCCESS` (`0`) on success.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "fopen(path, \"rb\")",
          type: "FILE *",
          value: "non-NULL stream or NULL (sets errno)",
          explanation: {
            bn: "ব্যর্থ হলে `NULL` দেয় এবং `errno`-তে কারণ (`ENOENT`, `EACCES`) সেট করে।",
            en: "Returns a buffered `FILE *` on success or `NULL` with `errno` set on failure.",
          },
        },
        {
          expr: "(ch = fgetc(fp)) != EOF",
          type: "int (boolean 0/1)",
          value: "1 while bytes remain, 0 at EOF/error",
          explanation: {
            bn: "বন্ধনী `(ch = fgetc(fp))` বাধ্যতামূলক — নইলে `!=`-এর precedence বেশি হওয়ায় `ch` হবে `0` বা `1`!",
            en: "Parentheses around `ch = fgetc(fp)` are mandatory because `!=` binds tighter than `=`!",
          },
        },
        {
          expr: "ferror(fp)",
          type: "int",
          value: "non-zero if an I/O error occurred",
          explanation: {
            bn: "লুপ শেষ হওয়ার পর বলে দেয় স্ট্রিমটি স্বাভাবিকভাবে শেষ হয়েছে (`feof`) নাকি ডিস্ক/রিড এররে থেমেছে (`ferror`)।",
            en: "Distinguishes a genuine I/O error from normal end-of-file after a read loop terminates.",
          },
        },
        {
          expr: "argv[argc]",
          type: "char *",
          value: "NULL",
          explanation: {
            bn: "ISO C স্ট্যান্ডার্ড অনুযায়ী `argv` অ্যারের শেষের পরের এন্ট্রিটি নিশ্চিতভাবে `NULL` পয়েন্টার।",
            en: "Guaranteed by ISO C to be `NULL`, allowing either `for (int i = 1; i < argc; i++)` or pointer iteration.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "File I/O ও CLI পার্সিংয়ে ৩টি কুখ্যাত ফাঁদ",
        en: "3 Infamous File I/O & CLI Traps",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: `ch = fgetc(fp) != EOF`-এ বন্ধনী ভুলে যাওয়া (Operator Precedence)",
            en: "Trap 1: Missing Parentheses in `ch = fgetc(fp) != EOF`",
          },
          severity: "crash",
          lang: "c",
          incorrectCode: `int ch;
// Bug: != binds tighter than =, so ch becomes 1 (true) for every byte!
while (ch = fgetc(fp) != EOF) {
    putchar(ch); // Prints ASCII 0x01 instead of the real characters!
}`,
          errorOutput: `warning: suggest parentheses around assignment used as truth value [-Wparentheses]`,
          correctCode: `int ch;
while ((ch = fgetc(fp)) != EOF) {
    putchar(ch);
}`,
          explanation: {
            bn: "`!=`-এর precedence `=`-এর চেয়ে বেশি, তাই `ch = (fgetc(fp) != EOF)` হয়ে প্রতিটি ক্যারেক্টার হারিয়ে শুধু `1` প্রিন্ট হয়। `-Wall` চালু রাখলে GCC সাথে সাথে সতর্ক করে!",
            en: "Without parentheses, `!=` runs first and assigns `1` or `0` to `ch`. Always wrap `(ch = fgetc(fp)) != EOF`.",
          },
        },
        {
          title: {
            bn: "Trap 2: `fopen(..., \"r+\")`-এ রিড আর রাইটের মাঝে `fseek`/`fflush` না করা (UB)",
            en: "Trap 2: Switching Between Read and Write Without `fseek`/`fflush` (UB)",
          },
          severity: "crash",
          lang: "c",
          incorrectCode: `FILE *fp = fopen("log.dat", "r+b");
char buf[4];
fread(buf, 1, 4, fp);
// Undefined Behavior: writing immediately after reading without repositioning!
fwrite("OK", 1, 2, fp);`,
          errorOutput: `Undefined Behavior: buffered stream writes at unexpected offset or corrupts file`,
          correctCode: `FILE *fp = fopen("log.dat", "r+b");
if (fp != NULL) {
    char buf[4];
    if (fread(buf, 1, 4, fp) == 4) {
        fseek(fp, 0, SEEK_CUR); // Resync stream position before switching to write
        fwrite("OK", 1, 2, fp);
    }
    fclose(fp);
}`,
          explanation: {
            bn: "আপডেট মোডে (`\"r+\"`, `\"w+\"`) রিড থেকে রাইটে যেতে হলে মাঝে `fseek`/`fsetpos`/`rewind`, আর রাইট থেকে রিডে যেতে হলে `fflush` বা `fseek` কল করা ISO C-তে বাধ্যতামূলক।",
            en: "On update streams (`+`), ISO C requires a flush/reposition call (`fflush` or `fseek`) when alternating between reads and writes.",
          },
        },
        {
          title: {
            bn: "Trap 3: `fopen(\"out.txt\", \"w\")` দিয়ে পুরোনো ফাইল মুছে ফেলা + রিসোর্স লিক",
            en: "Trap 3: Accidental Truncation With `\"w\"` & Leaking `FILE*` Handles",
          },
          severity: "security",
          lang: "c",
          incorrectCode: `int append_note(const char *path, const char *msg) {
    // Bug 1: "w" wipes the entire existing file!
    // Bug 2: early return leaks the FILE* descriptor!
    FILE *fp = fopen(path, "w");
    if (!fp) return -1;
    if (msg[0] == '\\0') return -1; // Leaked fp!
    fputs(msg, fp);
    fclose(fp);
    return 0;
}`,
          errorOutput: `File truncated to 0 bytes; file descriptor leaked on empty message (EMFILE under load)`,
          correctCode: `int append_note(const char *path, const char *msg) {
    if (msg == NULL || msg[0] == '\\0') return -1;
    FILE *fp = fopen(path, "a"); // "a" appends without truncating
    if (!fp) return -1;
    int ok = (fputs(msg, fp) != EOF);
    if (fclose(fp) != 0) ok = 0;
    return ok ? 0 : -1;
}`,
          explanation: {
            bn: "নতুন লাইন যোগ করতে `\"w\"` নয় `\"a\"` (append) ব্যবহার করো, এবং `fopen`-এর আগে ভ্যালিডেশন সারো যাতে আর্লি রিটার্নে `FILE*` লিক না হয় (OS-এ খোলা ফাইলের সীমা থাকে — `EMFILE`)।",
            en: "Validate inputs before `fopen`, use `\"a\"` to preserve existing contents, and ensure every code path closes `fp`.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "প্রোডাকশন কৌশল: ক্র্যাশ-নিরাপদ Atomic File Save ও `stdin` Fallback প্যাটার্ন",
          en: "Production Patterns: Crash-Safe File Writes & Unix `stdin` Fallback",
        },
        intro: {
          bn: "ভালো CLI টুল ফাইল আর্গুমেন্ট না পেলে `stdin` পড়ে, আর কনফিগ সেভ করার সময় অর্ধেক লেখা ফাইল রেখে যায় না।",
          en: "Great CLI utilities follow Unix conventions: accept `-` or zero file args for `stdin`, and protect user files from half-written corruption.",
        },
        blocks: [
          {
            title: {
              bn: "১. আর্গুমেন্ট না থাকলে `stdin` পড়ো (Unix Filter প্যাটার্ন)",
              en: "1. Support Piping With the `stdin` Fallback Pattern",
            },
            body: {
              bn: "একই হেল্পার ফাংশনে `FILE *fp` পাঠালে প্রোগ্রামটি ফাইল ও পাইপ (`cat app.log | ./mytool`) দুটোতেই কাজ করবে!",
              en: "Writing core logic against `FILE *` lets `main` pass either an opened file or `stdin` seamlessly.",
            },
            lang: "c",
            code: `#include <stdio.h>
#include <string.h>

static void count_lines(FILE *fp, const char *label) {
    size_t lines = 0;
    int c;
    while ((c = fgetc(fp)) != EOF) {
        if (c == '\\n') lines++;
    }
    printf("%s: %zu lines\\n", label, lines);
}

int main(int argc, char *argv[]) {
    if (argc < 2 || strcmp(argv[1], "-") == 0) {
        count_lines(stdin, "<stdin>");
        return 0;
    }
    FILE *fp = fopen(argv[1], "rb");
    if (!fp) { perror(argv[1]); return 1; }
    count_lines(fp, argv[1]);
    fclose(fp);
    return 0;
}`,
          },
          {
            title: {
              bn: "২. টেম্প ফাইল + `rename()` দিয়ে সেফ সেভ",
              en: "2. Safer Saves via Temp File + `rename()`",
            },
            body: {
              bn: "সরাসরি `config.json`-এ `\"wb\"` চালালে লেখার মাঝপথে বিদ্যুৎ চলে গেলে ফাইলটি শূন্য হয়ে যাবে। তার বদলে `config.json.tmp`-এ লিখে `fclose` সফল হলে `rename(\"config.json.tmp\", \"config.json\")` করো।",
              en: "Write to a sibling temp file, verify `fwrite` and `fclose`, and then `rename()` into place so readers never observe a half-written file.",
            },
            lang: "c",
            code: `// Pattern:
// 1) Write complete payload to "config.json.tmp"
// 2) Check fwrite(...) and fclose(tmp) == 0
// 3) Call rename("config.json.tmp", "config.json")`,
          },
          {
            title: {
              bn: "৩. `fscanf` / `scanf`-এ আনট্রাস্টেড ইনপুট সতর্কতা (Beej Ch. 9.4, পৃ. ৬০)",
              en: "3. Untrusted Input With `fscanf`/`scanf` (Beej Ch. 9.4, p. 60)",
            },
            body: {
              bn: "ফাইল বা `stdin` থেকে `fscanf(fp, \"%s\", name)` পড়লে প্রস্থ না দেওয়ায় বাফার ওভারফ্লো হয়, আর অবৈধ সংখ্যা রূপান্তর হলে Undefined Behavior ঘটে! তাই প্রোডাকশনে সবসময় `fgets()` দিয়ে পুরো লাইন পড়ে তারপর `strtol()`/`strtod()` দিয়ে যাচাই করে পার্স করো (আর `fscanf` ব্যবহার করলে অবশ্যই `%63s`-এর মতো প্রস্থ বসাও)।",
              en: "Calling `fscanf(fp, \"%s\", name)` without a field width overflows buffers on untrusted input, and malformed numeric conversions trigger Undefined Behavior. Prefer `fgets()` followed by `strtol()`/`strtod()`, or always specify an explicit width like `%63s`.",
            },
          },
        ],
        checklist: [
          {
            bn: "`fopen()`-এর ফলাফল সবসময় `NULL` চেক করো এবং `perror`/`strerror(errno)` দিয়ে `stderr`-এ এরর দেখাও।",
            en: "Check every `fopen()` for `NULL` and report failures to `stderr` with `perror` or `strerror(errno)`.",
          },
          {
            bn: "`fgetc`/`getchar`-এর রিটার্ন ভ্যালু সবসময় `int` রাখো, এবং কখনো `while (!feof(fp))` লিখো না।",
            en: "Keep `fgetc`/`getchar` results in `int` and drive loops directly off read return values.",
          },
          {
            bn: "বাইনারি ডেটায় `\"rb\"`/`\"wb\"` ব্যবহার করো এবং লেখার পর `fclose(fp) == 0` যাচাই করো।",
            en: "Use `\"rb\"`/`\"wb\"` for binary files and verify `fclose(fp) == 0` after writing.",
          },
          {
            bn: "CLI সংখ্যা পার্স করতে `atoi` বাদ দিয়ে `strtol` + `errno` + `*end == '\\0'` ব্যবহার করো।",
            en: "Parse CLI numbers with `strtol` (checking `errno` and `*end`) and exit with `EXIT_SUCCESS`/`EXIT_FAILURE`.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: `head_lines` CLI টুল লেখো (`./head_lines <file> <N>`)",
          en: "Mini Challenge: Build `./head_lines <file> <N>`",
        },
        prompt: {
          bn: "একটি C17 প্রোগ্রাম লেখো যা কমান্ড-লাইন থেকে ফাইলের নাম (`argv[1]`) ও লাইনের সংখ্যা `N` (`argv[2]`, `strtol` দিয়ে ভ্যালিডেটেড) নেবে, `fgets` দিয়ে সর্বোচ্চ প্রথম `N` লাইন প্রিন্ট করবে, এবং কোনো ভুল হলে `stderr`-এ মেসেজ দিয়ে `EXIT_FAILURE` ফেরত দেবে।",
          en: "Write a C17 CLI that accepts `<file>` and `<N>`, validates `N >= 0` with `strtol`, prints at most the first `N` lines via `fgets`, and exits with `EXIT_FAILURE` on bad args or I/O errors.",
        },
        hint: {
          bn: "একটি লম্বা লাইন বাফারের চেয়ে বড় হলে `fgets` আংশিক অংশ ফিরিয়ে দেয় — তাই লাইন গোনার সময় `strchr(buf, '\\n') != NULL` দেখে `shown++` করলে আরও নিখুঁত হয়!",
          en: "Check `strchr(buf, '\\n') != NULL` before incrementing the line counter so lines longer than the buffer still count as one line.",
        },
        lang: "c",
        sampleSolution: `#include <errno.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(int argc, char *argv[]) {
    if (argc != 3) {
        fprintf(stderr, "Usage: %s <file> <max_lines>\\n", argv[0]);
        return EXIT_FAILURE;
    }

    errno = 0;
    char *end = NULL;
    long limit = strtol(argv[2], &end, 10);
    if (errno == ERANGE || end == argv[2] || *end != '\\0' || limit < 0) {
        fprintf(stderr, "Invalid line count: %s\\n", argv[2]);
        return EXIT_FAILURE;
    }

    FILE *fp = fopen(argv[1], "r");
    if (!fp) {
        perror(argv[1]);
        return EXIT_FAILURE;
    }

    char buf[256];
    long printed = 0;
    while (printed < limit && fgets(buf, (int)sizeof(buf), fp) != NULL) {
        fputs(buf, stdout);
        if (strchr(buf, '\\n') != NULL) {
            printed++;
        }
    }

    int err = ferror(fp);
    fclose(fp);
    return err ? EXIT_FAILURE : EXIT_SUCCESS;
}`,
      },
      nextBridge: {
        text: {
          bn: "তুমি এখন ফাইল, স্ট্রিম আর কমান্ড-লাইন আর্গুমেন্ট সামলাতে পারো। **কিন্তু C-তে যেহেতু ক্লাস, ইন্টারফেস বা ল্যাম্বডা নেই — তাহলে `qsort` যেকোনো টাইপ সর্ট করে কীভাবে? কিংবা ইভেন্ট লুপ, প্লাগইন আর পলিমরফিজম বানানো হয় কীভাবে?** চলো শিখি Function Pointers ও `void *user_ctx` Callbacks!",
          en: "You can now build dependable file and CLI utilities. **Next: C has no classes, interfaces, or closures—so how does `qsort` sort any type, and how do C event loops and plugins achieve polymorphism?** Enter Function Pointers & `void *user_ctx` Callbacks!",
        },
        nextSlug: "c-function-pointers-callbacks",
        nextTitle: {
          bn: "Function Pointers, `qsort`, Dispatch Tables ও Callbacks",
          en: "Function Pointers, `qsort`, Dispatch Tables & Callbacks",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 39: Function Pointers, `qsort`, Dispatch Tables & Opaque `void *user_ctx` Callbacks
  // =========================================================================
  {
    slug: "c-function-pointers-callbacks",
    stageId: 1,
    order: 39,
    cCurriculumTier: 1,
    codeMode: "c-only",
    title: {
      bn: "Function Pointers, `qsort`, Dispatch Tables ও `void *user_ctx` Callbacks",
      en: "Function Pointers, `qsort`, Dispatch Tables & `void *user_ctx` Callbacks",
    },
    shortTitle: {
      bn: "Function Pointers ও Callbacks",
      en: "Function Pointers & Callbacks",
    },
    summary: {
      bn: "Function Pointer সিনট্যাক্স (`int (*op)(int, int)`) ও `typedef` দিয়ে পরিষ্কার টাইপ, `<stdlib.h>` `qsort` দিয়ে জেনেরিক সর্টিং, O(1) Dispatch/Jump Tables, এবং **`void *user_ctx` কলব্যাক** দিয়ে C-তে কীভাবে পলিমরফিজম ও ক্লোজার বানানো হয় তা শেখো।",
      en: "Master function pointer syntax and `typedef` aliases, generic sorting with `qsort` (`const void *a, const void *b`), O(1) dispatch/jump tables, and opaque `void *user_ctx` callbacks—the foundation of C polymorphism, vtables, and event loops.",
    },
    readMinutes: 16,
    difficulty: "Intermediate",
    prerequisites: ["c-file-io-cli-args"],
    whyItMatters: {
      bn: "C-তে কোনো `interface`, `lambda`, বা `virtual` কীওয়ার্ড নেই — তবুও Linux কার্নেলের VFS (ফাইলসিস্টেম ড্রাইভার), SQLite, libuv, OpenSSL, এবং `pthreads` পুরোপুরি পলিমরফিক! এই সবগুলোর মূলে আছে ঠিক দুটি জিনিস: **Function Pointer** (আচরণ) এবং **`void *user_ctx`** (স্টেট)।",
      en: "C has no `interface`, `virtual`, or lambda syntax—yet the Linux VFS, SQLite, libuv, OpenSSL, and `pthreads` are deeply polymorphic. Almost every extensible C library is built on two primitives: **function pointers** (behavior) plus an opaque **`void *user_ctx`** (state).",
    },
    mentalModel: {
      heading: {
        bn: "কোড নিজেও মেমোরিতে (`.text` সেগমেন্টে) থাকে — তার ঠিকানাই Function Pointer!",
        en: "Functions Live at Addresses in `.text` — A Function Pointer Points to Executable Code",
      },
      paragraphs: [
        {
          bn: "ডেটা যেমন RAM-এর ঠিকানায় থাকে, তোমার লেখা প্রতিটি ফাংশনের মেশিন কোডও প্রসেসের **Text (`.text`)** সেগমেন্টে একটি ঠিকানায় থাকে। তাই ফাংশনের ঠিকানা একটি ভ্যারিয়েবলে রাখা, আরেক ফাংশনে আর্গুমেন্ট হিসেবে পাঠানো, বা অ্যারেতে সাজিয়ে রাখা যায়! শুধু বন্ধনী খেয়াল রেখো: `int *f(int)` মানে একটি ফাংশন যা `int *` ফেরত দেয়, কিন্তু **`int (*f)(int)`** মানে `f` হলো একটি ফাংশন পয়েন্টার! `typedef int (*BinaryOp)(int, int);` ব্যবহার করলে সিনট্যাক্স ঝকঝকে হয়ে যায়।",
          en: "Just like variables occupy data addresses, compiled functions live at code addresses in the `.text` segment. Watch the parentheses: `int *f(int)` declares a function returning `int *`, whereas **`int (*f)(int)`** declares a pointer to a function taking `int` and returning `int`. Wrapping the signature in `typedef int (*BinaryOp)(int, int);` keeps declarations readable.",
        },
        {
          bn: "`<stdlib.h>`-এর **`qsort(base, nmemb, size, cmp)`** হলো ফাংশন পয়েন্টার + `void *`-এর চূড়ান্ত উদাহরণ। `qsort` জানে না তুমি `int` সর্ট করছ নাকি `Employee` স্ট্রাকট — সে কেবল তোমার দেওয়া `int cmp(const void *a, const void *b)` ফাংশনকে দুটি এলিমেন্টের ঠিকানা পাঠিয়ে জিজ্ঞেস করে: প্রথমটি ছোট (`< 0`), সমান (`0`), নাকি বড় (`> 0`)? (সাবধান: কখনোই `return *x - *y` লিখবে না — বড় নেগেটিভ সংখ্যায় signed overflow হয়ে সর্ট ভেঙে যাবে! সবসময় `(*x > *y) - (*x < *y)` লেখো।)",
          en: "`qsort(base, nmemb, size, cmp)` pairs `void *` with a comparator callback. `qsort` knows nothing about your element type—it hands `const void *` pointers to `cmp`, expecting `< 0`, `0`, or `> 0`. Never write `return *x - *y` (signed integer overflow UB on extreme values); use `(*x > *y) - (*x < *y)` instead.",
        },
        {
          bn: "যখন লম্বা `switch` বা `if-else` চেইন দিয়ে কমান্ড বা বাইটকোড হ্যান্ডেল করতে হয়, তখন ফাংশন পয়েন্টারের অ্যারে — **Dispatch / Jump Table** — O(1) টাইমে সরাসরি সঠিক হ্যান্ডলারে লাফ দেয়। আর C-তে ল্যাম্বডা/ক্লোজার না থাকায় লাইব্রেরিগুলো কলব্যাকের সাথে একটি অতিরিক্ত **`void *user_ctx`** পয়েন্টার নেয় ও ফেরত পাঠায় — এটাই C-তে **Closure + Dependency Injection**! (আর একটি `struct`-এর ভেতর কয়েকটি ফাংশন পয়েন্টার রাখলেই তৈরি হয়ে যায় C++/Java-এর মতো **vtable**!)",
          en: "An array of function pointers forms an O(1) **dispatch table** replacing sprawling `switch` blocks in parsers and VMs. And because C functions cannot capture local variables like closures, C APIs pair every callback with an opaque **`void *user_ctx`** parameter—passing caller state back intact without global variables!",
        },
      ],
      analogy: {
        bn: "একটি হোটেল রিসেপশনে তুমি যদি বলো 'পার্সেল এলে এই নম্বরে (`callback`) ফোন করে রুম নম্বর `402` (`user_ctx`) বলবেন' — তাহলে রিসেপশনিস্টকে জানতেও হয় না ভেতরে কী আছে! ফাংশন পয়েন্টার হলো ফোন নম্বর, আর `void *user_ctx` হলো সেই রেফারেন্স স্লিপ।",
        en: "Leaving a callback with a hotel desk is like giving your phone number (`fn_ptr`) plus a room slip (`user_ctx`): when an event happens, the desk dials your number and hands your own context slip right back.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: একজন ডেভেলপার `qsort`-এর `int` comparator-এ লিখল `return *(const int *)a - *(const int *)b;`। যদি অ্যারেতে থাকে `{ INT_MIN, 100 }` (যেখানে `INT_MIN = -2147483648`), তাহলে বিয়োগফল কী ঘটাবে?",
        en: "Predict first: a `qsort` comparator writes `return *(const int *)a - *(const int *)b;`. When comparing `INT_MIN` (`-2147483648`) against `100`, what goes wrong?",
      },
      answer: {
        bn: "`-2147483648 - 100` 32-bit signed `int`-এর সীমা ছাড়িয়ে **Signed Integer Overflow (Undefined Behavior)** ঘটায় এবং র‍্যাপ হয়ে ধনাত্মক সংখ্যা (`+2147483548`) হয়ে যেতে পারে — ফলে `qsort` ভুল করে `INT_MIN`-কে `100`-এর চেয়ে **বড়** ভেবে সর্টিং নষ্ট করে দেবে! সঠিক ফর্মুলা: `return (x > y) - (x < y);`।",
        en: "`-2147483648 - 100` overflows 32-bit signed `int` (**Undefined Behavior**), wrapping positive so `qsort` falsely thinks `INT_MIN > 100`! The overflow-proof idiom is `return (x > y) - (x < y);`.",
      },
    },
    visualizerId: "pointer-swap",
    visualizerIntro: {
      bn: "নিচের পয়েন্টার ভিজ্যুয়ালাইজারে ঠিকানা পাঠানোর ধারণাটি আরেকবার ঝালিয়ে নাও — ফাংশন পয়েন্টার ঠিক একই ইনডাইরেকশন ব্যবহার করে, শুধু ডেটা স্লটের বদলে `.text` সেগমেন্টের ফাংশনের দিকে তীর দেখায়!",
      en: "Revisit pointer indirection below: function pointers work on the exact same address-passing principle, except the arrow targets executable code in `.text` alongside your `void *user_ctx` data pointer.",
    },
    codeExample: {
      title: {
        bn: "`qsort`, Dispatch Table ও `void *user_ctx` ফিল্টার কলব্যাক একসাথে (C17)",
        en: "`qsort`, Dispatch Table & `void *user_ctx` Event Callback (C17)",
      },
      description: {
        bn: "ওভারফ্লো-মুক্ত `qsort` কম্পারেটর, কমান্ড ডিসপ্যাচ টেবিল, এবং গ্লোবাল ভ্যারিয়েবল ছাড়াই `void *user_ctx` দিয়ে স্টেটফুল কলব্যাক।",
        en: "A complete C17 program combining an overflow-safe `qsort` comparator, an O(1) dispatch table, and a stateful `void *user_ctx` callback with zero globals.",
      },
      c: {
        code: `#include <stddef.h>
#include <stdio.h>
#include <stdlib.h>

typedef struct {
    const char *name;
    int score;
} Player;

// 1) Overflow-safe qsort comparator (descending by score)
static int cmp_player_desc(const void *a, const void *b) {
    const Player *pa = (const Player *)a;
    const Player *pb = (const Player *)b;
    return (pb->score > pa->score) - (pb->score < pa->score);
}

// 2) Typedef for clean function-pointer dispatch table
typedef int (*MathOp)(int, int);
static int op_add(int a, int b) { return a + b; }
static int op_sub(int a, int b) { return a - b; }
static int op_mul(int a, int b) { return a * b; }

// 3) Stateful callback via opaque void *user_ctx (C closure pattern)
typedef void (*VisitFn)(const Player *p, void *user_ctx);

static void for_each_player(const Player *arr, size_t n, VisitFn fn, void *ctx) {
    for (size_t i = 0; i < n; i++) {
        fn(&arr[i], ctx);
    }
}

typedef struct {
    int min_score;
    int passed_count;
} FilterCtx;

static void count_passing(const Player *p, void *user_ctx) {
    FilterCtx *ctx = (FilterCtx *)user_ctx;
    if (p->score >= ctx->min_score) {
        ctx->passed_count++;
    }
}

int main(void) {
    Player roster[3] = {
        { "Rafi",  78 },
        { "Sadia", 95 },
        { "Nabil", 84 }
    };

    qsort(roster, 3, sizeof(roster[0]), cmp_player_desc);
    printf("top=%s (%d)\\n", roster[0].name, roster[0].score);

    const MathOp dispatch[3] = { op_add, op_sub, op_mul };
    printf("dispatch[2](6, 7)=%d\\n", dispatch[2](6, 7));

    FilterCtx ctx = { .min_score = 80, .passed_count = 0 };
    for_each_player(roster, 3, count_passing, &ctx);
    printf("passed(>=%d)=%d\\n", ctx.min_score, ctx.passed_count);
    return 0;
}`,
        note: {
          bn: "দেখো: `count_passing` কোনো গ্লোবাল ভ্যারিয়েবল ব্যবহার না করেই `FilterCtx` (`min_score` পড়া ও `passed_count` বাড়ানো) নিয়ন্ত্রণ করেছে — ঠিক এভাবেই `pthreads`, `sqlite3_exec`, ও GUI লাইব্রেরিগুলো থ্রেড-সেফ কলব্যাক চালায়!",
          en: "`count_passing` reads `min_score` and mutates `passed_count` through `user_ctx` with zero globals—making the callback re-entrant and thread-safe, exactly like `pthreads` and `sqlite3_exec`.",
        },
        runCmd: "gcc -Wall -Wextra -std=c17 fn_ptrs.c -o fn_ptrs && ./fn_ptrs",
      },
      rust: {
        code: `// This lesson focuses on C17 function pointers, qsort, dispatch tables, and callbacks.
fn main() {
    println!("Switch to the C tab for the runnable C17 example.");
}`,
        note: {
          bn: "এই লেসনটি C-কেন্দ্রিক (`c-only` মোডে Rust ট্যাব লুকানো থাকে)।",
          en: "This lesson is C-focused (hidden under `c-only` mode).",
        },
        runCmd: "rustc note.rs && ./note",
      },
      csharp: {
        code: `// This lesson focuses on C17 function pointers, qsort, dispatch tables, and callbacks.
Console.WriteLine("Switch to the C tab for the runnable C17 example.");`,
        note: {
          bn: "এই লেসনটি C-কেন্দ্রিক (`c-only` মোডে C# ট্যাব লুকানো থাকে)।",
          en: "This lesson is C-focused (hidden under `c-only` mode).",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "ফাংশন পয়েন্টার সবসময় `typedef` দিয়ে পরিষ্কার রাখো", en: "Always Alias Function Pointers With `typedef`" },
        detail: {
          bn: "`int (*(*f)(int))[10]`-এর মতো ভয়ংকর সিনট্যাক্স এড়াতে `typedef int (*OpFn)(int, int);` ব্যবহার করো।",
          en: "`typedef` turns cryptic nested declarations into self-documenting type names for parameters, arrays, and return types.",
        },
      },
      {
        title: { bn: "`qsort` কম্পারেটরে কখনো বিয়োগ (`a - b`) নয়, তুলনা লেখো", en: "Never Subtract in a `qsort` Comparator — Use Comparisons" },
        detail: {
          bn: "`(x > y) - (x < y)` সর্বদা `-1`, `0`, বা `+1` দেয় এবং `INT_MIN` ওভারফ্লো বাগ থেকে ১০০% মুক্ত।",
          en: "`(x > y) - (x < y)` avoids signed integer overflow UB and cleanly handles full `int`/`int64_t` ranges.",
        },
      },
      {
        title: { bn: "Dispatch Table বড় `switch`-কে ডেটা-চালিত O(1) লুকআপে বদলে দেয়", en: "Dispatch Tables Turn Giant `switch` Chains Into O(1) Lookups" },
        detail: {
          bn: "অপকোড বা কমান্ড আইডি সরাসরি `table[op](...)` দিয়ে চালানো যায় (অবশ্যই বাউন্ড ও `NULL` চেক করে!)।",
          en: "Indexing a `const` table of function pointers dispatches in O(1)—just always bounds-check the index first.",
        },
      },
      {
        title: { bn: "প্রতিটি কলব্যাক API-তে `void *user_ctx` যোগ করো", en: "Pair Every Callback API With an Opaque `void *user_ctx`" },
        detail: {
          bn: "`user_ctx` ছাড়া কলব্যাক লিখলে কলারকে গ্লোবাল ভ্যারিয়েবল ব্যবহার করতে বাধ্য হতে হয়, যা থ্রেড-আনসেফ।",
          en: "Without `void *user_ctx`, callers are forced into non-reentrant global state; with it, C achieves clean closures and polymorphism.",
        },
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "c-t1-l4-q1",
        question: {
          bn: "নিচের কোন ডিক্লেয়ারেশনটি 'এমন একটি পয়েন্টার `fn` যা দুটি `double` নিয়ে একটি `int` রিটার্ন করা ফাংশনকে নির্দেশ করে'?",
          en: "Which declaration defines `fn` as a pointer to a function taking two `double`s and returning `int`?",
        },
        options: [
          { bn: "`int *fn(double, double);`", en: "`int *fn(double, double);`" },
          { bn: "`int (*fn)(double, double);`", en: "`int (*fn)(double, double);`" },
          { bn: "`int (fn*)(double, double);`", en: "`int (fn*)(double, double);`" },
          { bn: "`void (*fn)(double, double) -> int;`", en: "`void (*fn)(double, double) -> int;`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`(*fn)`-এর চারপাশে বন্ধনী থাকায় `*` আগে `fn`-এর সাথে যুক্ত হয়ে ফাংশন পয়েন্টার তৈরি করে; বন্ধনী না দিলে `int *fn(...)` হতো `int *` রিটার্ন করা ফাংশনের প্রোটোটাইপ।",
          en: "The parentheses around `(*fn)` bind `*` to `fn` first, declaring a function pointer instead of a function returning `int *`.",
        },
      },
      {
        id: "c-t1-l4-q2",
        question: {
          bn: "`qsort(arr, n, sizeof(arr[0]), cmp)`-এ যদি `arr` হয় `const char *arr[]` (স্ট্রিং পয়েন্টারের অ্যারে), তবে `cmp(const void *a, const void *b)`-এর ভেতরে `a`-এর আসল টাইপ কী?",
          en: "When sorting `const char *arr[]` with `qsort`, what actual type does `const void *a` point to inside `cmp(const void *a, const void *b)`?",
        },
        options: [
          { bn: "`const char *` (সরাসরি স্ট্রিংয়ের প্রথম অক্ষরের ঠিকানা)", en: "`const char *` (directly the first character of the string)" },
          { bn: "`const char * const *` (অ্যারের এলিমেন্টের ঠিকানা, অর্থাৎ স্ট্রিং পয়েন্টারের পয়েন্টার!)", en: "`const char * const *` (a pointer to the array element, which is itself a `const char *`!)" },
          { bn: "`char`", en: "`char`" },
          { bn: "`size_t *`", en: "`size_t *`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`qsort` সবসময় অ্যারের **এলিমেন্টের ঠিকানা** পাঠায়! এলিমেন্ট নিজেই যদি `const char *` হয়, তবে `a` হলো `const char * const *` — তাই `const char *sa = *(const char * const *)a;` করে `strcmp(sa, sb)` কল করতে হয়!",
          en: "`qsort` passes pointers to array *elements*. When each element is a `const char *`, `a` points to a `const char *`, so you must dereference once before calling `strcmp`.",
        },
      },
      {
        id: "c-t1-l4-q3",
        question: {
          bn: "ভিন্ন সিগনেচারের ফাংশন পয়েন্টারে জোর করে কাস্ট করে কল করলে (`((void (*)(int))fn)(5)`) ISO C অনুযায়ী কী ঘটে?",
          en: "What does ISO C say about casting a function pointer to an incompatible signature and calling through it?",
        },
        options: [
          { bn: "অতিরিক্ত আর্গুমেন্ট স্বয়ংক্রিয়ভাবে বাদ পড়ে", en: "Extra arguments are safely ignored" },
          { bn: "Undefined Behavior (কলিং কনভেনশন ও রেজিস্টার/স্ট্যাক নষ্ট হতে পারে)", en: "Undefined Behavior (can corrupt registers, stack frame, or crash under CFI)" },
          { bn: "শুধু ওয়ার্নিং দেয় কিন্তু সর্বদা নিরাপদ", en: "Produces a warning but is always portable" },
          { bn: "কম্পাইলার নিজেই র‍্যাপার বানিয়ে দেয়", en: "The compiler synthesizes a safe adapter wrapper" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "ফাংশন পয়েন্টার অন্য ফাংশন পয়েন্টার টাইপে কাস্ট করে রাখা গেলেও **কল করার আগে অবশ্যই তার আসল সামঞ্জস্যপূর্ণ টাইপে ফিরিয়ে আনতে হবে** — ভিন্ন সিগনেচারে কল করা Undefined Behavior।",
          en: "Calling a function through an incompatible function-pointer type is strictly UB in ISO C and breaks ABI/CFI checks.",
        },
      },
      {
        id: "c-t1-l4-q4",
        question: {
          bn: "কলব্যাক-ভিত্তিক C লাইব্রেরিতে `void *user_ctx` প্যারামিটার দেওয়ার প্রধান উদ্দেশ্য কী?",
          en: "What is the primary purpose of adding a `void *user_ctx` parameter to a C callback API?",
        },
        options: [
          { bn: "ফাংশনটিকে দ্রুততর করা", en: "To make the CPU execute the function faster" },
          { bn: "গ্লোবাল ভ্যারিয়েবল ছাড়াই কলারের নিজস্ব স্টেট কলব্যাকের ভেতরে নিরাপদে পৌঁছে দেওয়া (C-এর ক্লোজার প্যাটার্ন)", en: "To pass caller-owned state cleanly into the callback without global variables (C's re-entrant closure pattern)" },
          { bn: "মেমোরি অটোমেটিক `free` করা", en: "To automatically `free()` memory after the call" },
          { bn: "কম্পাইলারে C++ ল্যাম্বডা চালু করা", en: "To enable C++ lambdas inside C" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "C ফাংশন বাইরের লোকাল ভ্যারিয়েবল ক্যাপচার করতে পারে না; তাই `user_ctx` পয়েন্টার দিয়ে কলার তার স্ট্রাকটের ঠিকানা পাঠায় এবং লাইব্রেরি সেটি কলব্যাকে ফেরত দেয়।",
          en: "Opaque `void *user_ctx` supplies per-call state cleanly, avoiding race-prone global variables.",
        },
      },
      {
        id: "c-t1-l4-q5",
        question: {
          bn: "ISO C-তে একটি ফাংশন পয়েন্টার (`int (*fp)(int)`) কি সরাসরি `void *`-এ রাখা স্ট্যান্ডার্ড-সম্মত?",
          en: "In strict ISO C17, is converting a function pointer (`int (*fp)(int)`) to a `void *` data pointer guaranteed to be portable?",
        },
        options: [
          { bn: "হ্যাঁ, `void *` যেকোনো ফাংশন পয়েন্টারও রাখতে পারে", en: "Yes, ISO C guarantees `void *` holds function pointers" },
          { bn: "না — ISO C-তে `void *` শুধু অবজেক্ট (ডেটা) পয়েন্টারের জন্য; কিছু আর্কিটেকচারে কোড ও ডেটা পয়েন্টারের সাইজ ভিন্ন হতে পারে (যদিও POSIX `dlsym` এটি এক্সটেনশন হিসেবে অনুমোদন করে)", en: "No — ISO C restricts `void *` to object pointers because code and data pointers can differ in size (POSIX adds an extension for `dlsym`)" },
          { bn: "শুধুমাত্র `static` ফাংশনের জন্য বৈধ", en: "Valid only for `static` functions" },
          { bn: "শুধুমাত্র `NULL`-এর জন্য অবৈধ", en: "Invalid only for `NULL`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "স্ট্যান্ডার্ড C-তে `void *` কেবল ডেটা পয়েন্টার ধারণ করে; যেকোনো জেনেরিক ফাংশন পয়েন্টার রাখতে হলে `typedef void (*GenericFn)(void);` ব্যবহার করতে হয় (Harvard বা সেগমেন্টেড আর্কিটেকচারে কোড ও ডেটা ঠিকানা ভিন্ন হতে পারে)।",
          en: "ISO C separates object pointers (`void *`) from function pointers; store generic function pointers as `void (*)(void)` and cast back to the exact original type before calling.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Beej's Guide to C Programming (v1.1.2)",
        author: "Brian Hall",
        section: { bn: "Ch 11.2 (void* ও qsort, পৃ. ৭৬–৭৭; PDF পৃ. ৮৬–৮৭) ও Ch 23.7 (Pointers to Functions, পৃ. ১৮৫–১৮৭; PDF পৃ. ১৯৫–১৯৭)", en: "Ch 11.2 (`void*` & `qsort`, pp. 76–77; PDF pp. 86–87) & Ch 23.7 (Pointers to Functions, pp. 185–187; PDF pp. 195–197)" },
        isFree: true,
        url: "https://beej.us/guide/bgc/",
      },
      {
        title: "W3Schools C Tutorial",
        author: "W3Schools",
        section: { bn: "C Functions & Pointers", en: "C Functions & Pointers" },
        isFree: true,
        url: "https://www.w3schools.com/c/",
      },
      {
        title: "C Programming: A Modern Approach (2nd Ed.)",
        author: "K. N. King",
        section: { bn: "Ch 17.7 — Pointers to Functions", en: "Ch 17.7 — Pointers to Functions" },
      },
      {
        title: "Modern C (3rd Edition)",
        author: "Jens Gustedt",
        section: { bn: "Level 2 — Function Pointers & Callbacks", en: "Level 2 — Function Pointers & Callbacks" },
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "Function Pointers ও Callback আর্কিটেকচারের ৫টি মূল শব্দ",
          en: "5 Core Terms Behind Function Pointers & C Callbacks",
        },
        intro: {
          bn: "এই ৫টি ধারণা আয়ত্ত করলে C-তে প্লাগইন, ভার্চুয়াল মেথড টেবিল ও ইভেন্ট-ড্রিভেন সিস্টেম ডিজাইন করতে পারবে।",
          en: "Master these five idioms to design plugins, vtables, and extensible event-driven systems in pure C.",
        },
        terms: [
          {
            term: "Function Pointer",
            meaning: {
              bn: "কোনো ফাংশনের এক্সিকিউটেবল ঠিকানা ধারণকারী ভ্যারিয়েবল, যা দিয়ে রানটাইমে ডায়নামিকভাবে ফাংশন কল করা যায়।",
              en: "A variable storing the entry address of a function so behavior can be chosen or swapped at runtime.",
            },
          },
          {
            term: "Comparator Callback",
            meaning: {
              bn: "`int (*)(const void *, const void *)` সিগনেচারের ফাংশন যা `qsort`/`bsearch`-কে দুটি এলিমেন্টের ক্রম বলে দেয়।",
              en: "A function matching `int (*)(const void *, const void *)` that defines ordering for `qsort` and `bsearch`.",
            },
          },
          {
            term: "Dispatch Table",
            meaning: {
              bn: "ফাংশন পয়েন্টারের স্ট্যাটিক অ্যারে বা স্ট্রাকট টেবিল, যা ইনডেক্স বা কী দিয়ে O(1) সময়ে হ্যান্ডলার বেছে নেয়।",
              en: "An array or table of function pointers enabling O(1) data-driven dispatch instead of long conditional chains.",
            },
          },
          {
            term: "Opaque Context (void *user_ctx)",
            meaning: {
              bn: "কলারের ডেটার ঠিকানা যা লাইব্রেরি না খুলেই কলব্যাকে ফেরত পাঠায় — C-এর থ্রেড-সেফ ক্লোজার মেকানিজম।",
              en: "A caller-supplied `void *` pointer forwarded untouched into callbacks so they can access state without globals.",
            },
          },
          {
            term: "Vtable Struct",
            meaning: {
              bn: "একাধিক ফাংশন পয়েন্টার ও `void *impl` এক `struct`-এ ভরে বানানো ইন্টারফেস — যেমন Linux-এর `file_operations`!",
              en: "A struct of function pointers paired with an instance pointer—how C implements runtime polymorphism (interfaces/vtables).",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "ভুল পদ্ধতি: গ্লোবাল ভ্যারিয়েবল নির্ভর কলব্যাক ও ওভারফ্লো-প্রবণ `qsort`",
          en: "Anti-Pattern: Global-State Callbacks & Overflow-Prone `qsort` Subtraction",
        },
        intro: {
          bn: "কলব্যাকে `user_ctx` না রেখে গ্লোবাল ভ্যারিয়েবল ব্যবহার করলে দুটি থ্রেড বা নেস্টেড কল একে অপরের স্টেট নষ্ট করে দেয়, আর `a - b` কম্পারেটর `INT_MIN`-এ ভেঙে পড়ে!",
          en: "Using globals for callback state breaks concurrency and re-entrancy, while subtracting `int`s inside `qsort` overflows on boundary values.",
        },
        lang: "c",
        code: `#include <limits.h>
#include <stdio.h>
#include <stdlib.h>

static int g_threshold = 0; // Anti-pattern: shared mutable global state!

static int buggy_cmp(const void *a, const void *b) {
    // UB when *a = INT_MIN and *b = 100!
    return *(const int *)a - *(const int *)b;
}

int main(void) {
    int xs[2] = { 100, INT_MIN };
    qsort(xs, 2, sizeof(xs[0]), buggy_cmp);
    g_threshold = 50; // Not thread-safe or re-entrant!
    printf("sorted: %d, %d (threshold=%d)\\n", xs[0], xs[1], g_threshold);
    return 0;
}`,
        output: `sorted: 100, -2147483648 (threshold=50)  <-- WRONG ORDER due to signed overflow!`,
        whyItFailed: [
          {
            bn: "`100 - (-2147483648)` 32-bit signed `int` ওভারফ্লো করে নেগেটিভ হয়ে যাওয়ায় `qsort` ভুল করে `100`-কে `INT_MIN`-এর আগে রেখেছে!",
            en: "`100 - INT_MIN` overflows signed 32-bit `int`, wrapping negative so `qsort` places `100` before `INT_MIN`.",
          },
          {
            bn: "`g_threshold` গ্লোবাল হওয়ায় দুটি থ্রেড একসাথে ভিন্ন থ্রেশহোল্ড দিয়ে চালালে ডেটা রেস (Race Condition) তৈরি হবে।",
            en: "Mutable global `g_threshold` causes data races across threads and breaks nested calls.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: ফাংশন পয়েন্টার ঘোষণা, `typedef` ও কল করার নিয়ম",
            en: "Step 1: Declaring, Aliasing & Invoking Function Pointers Cleanly",
          },
          explain: {
            bn: "`typedef` দিয়ে একবার টাইপ বানিয়ে নিলে ফাংশন পয়েন্টার প্যারামিটার সাধারণ ভ্যারিয়েবলের মতোই সহজ হয়ে যায়।",
            en: "Once aliased with `typedef`, passing and calling function pointers reads just like ordinary parameters.",
          },
          lang: "c",
          code: `#include <stdio.h>

typedef int (*TransformFn)(int);

static int double_it(int x) { return x * 2; }
static int square_it(int x) { return x * x; }

static int apply_twice(int x, TransformFn fn) {
    return fn(fn(x)); // equivalent to (*fn)((*fn)(x))
}

int main(void) {
    printf("double twice(3)=%d\\n", apply_twice(3, double_it));
    printf("square twice(3)=%d\\n", apply_twice(3, square_it));
    return 0;
}`,
          output: `double twice(3)=12
square twice(3)=81`,
          breakdown: [
            {
              bn: "C-তে ফাংশনের নাম (`double_it`) নিজেই তার ঠিকানায় রূপান্তরিত হয়, তাই `&double_it` এবং `double_it` দুটোই বৈধ; একইভাবে `fn(x)` ও `(*fn)(x)` সমান।",
              en: "Function names automatically convert to function pointers (`double_it` == `&double_it`), and `fn(x)` is equivalent to `(*fn)(x)`.",
            },
            {
              bn: "`apply_twice` জানে না ভেতরে কী অ্যালগরিদম চলবে — রানটাইমে যেকোনো ফাংশন প্লাগ করা যায়।",
              en: "`apply_twice` decouples iteration from the transformation behavior—true higher-order programming in C.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: `qsort` দিয়ে `int` এবং `const char *` স্ট্রিং অ্যারে নিরাপদে সর্ট করো",
            en: "Step 2: Overflow-Safe `qsort` on Both `int` and `const char *` Arrays",
          },
          explain: {
            bn: "লক্ষ করো স্ট্রিং পয়েন্টারের অ্যারেতে `const void *a` আসলে `const char * const *` — এক ধাপ ডিরেফারেন্স না করলে `strcmp` ক্র্যাশ করবে!",
            en: "Compare sorting `int`s against sorting `const char *` arrays, noting the extra pointer indirection required for strings.",
          },
          lang: "c",
          code: `#include <limits.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int cmp_int_asc(const void *a, const void *b) {
    int x = *(const int *)a;
    int y = *(const int *)b;
    return (x > y) - (x < y);
}

static int cmp_str_asc(const void *a, const void *b) {
    const char *sa = *(const char * const *)a;
    const char *sb = *(const char * const *)b;
    return strcmp(sa, sb);
}

int main(void) {
    int nums[3] = { 100, INT_MIN, 42 };
    qsort(nums, 3, sizeof(nums[0]), cmp_int_asc);
    printf("nums: %d, %d, %d\\n", nums[0], nums[1], nums[2]);

    const char *langs[3] = { "rust", "c", "csharp" };
    qsort(langs, 3, sizeof(langs[0]), cmp_str_asc);
    printf("langs: %s, %s, %s\\n", langs[0], langs[1], langs[2]);
    return 0;
}`,
          output: `nums: -2147483648, 42, 100
langs: c, csharp, rust`,
          breakdown: [
            {
              bn: "`(x > y) - (x < y)` কোনো বিয়োগ না করেই `-1`, `0`, `+1` দেওয়ায় `INT_MIN` ঠিকমতো সবার আগে বসেছে।",
              en: "`(x > y) - (x < y)` evaluates cleanly to `-1`, `0`, or `+1` with zero risk of signed overflow.",
            },
            {
              bn: "`langs`-এর প্রতিটি এলিমেন্ট নিজেই `const char *`, তাই `qsort` তার ঠিকানা (`const char * const *`) পাঠিয়েছে।",
              en: "Because `langs` holds `const char *` elements, `qsort` passes pointers to those pointers (`const char * const *`).",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: O(1) Command Dispatch Table তৈরি করো",
            en: "Step 3: Build a Bounds-Checked O(1) Dispatch Table",
          },
          explain: {
            bn: "কমান্ড আইডি বা অপকোডকে অ্যারের ইনডেক্স হিসেবে ব্যবহার করে সরাসরি ফাংশন কল করো — কোনো লম্বা `if-else` ছাড়াই!",
            en: "Map opcode enums straight to handler functions in a `const` jump table with strict bounds and `NULL` checks.",
          },
          lang: "c",
          code: `#include <stddef.h>
#include <stdio.h>

typedef enum { CMD_PING = 0, CMD_STATUS = 1, CMD_STOP = 2, CMD_COUNT } CmdId;
typedef void (*CmdHandler)(void);

static void handle_ping(void)   { puts("PONG"); }
static void handle_status(void) { puts("STATUS: OK"); }
static void handle_stop(void)   { puts("STOPPING"); }

static const CmdHandler CMD_TABLE[CMD_COUNT] = {
    [CMD_PING]   = handle_ping,
    [CMD_STATUS] = handle_status,
    [CMD_STOP]   = handle_stop
};

static void dispatch(CmdId id) {
    if ((unsigned int)id < CMD_COUNT && CMD_TABLE[id] != NULL) {
        CMD_TABLE[id]();
    } else {
        puts("UNKNOWN CMD");
    }
}

int main(void) {
    dispatch(CMD_PING);
    dispatch(CMD_STATUS);
    dispatch((CmdId)99);
    return 0;
}`,
          output: `PONG
STATUS: OK
UNKNOWN CMD`,
          breakdown: [
            {
              bn: "C99 designated array initializer (`[CMD_PING] = handle_ping`) ব্যবহার করায় enum অর্ডার বদলালেও টেবিল ভুল হবে না!",
              en: "Designated array initializers (`[CMD_PING] = ...`) keep the table aligned with enum values even if constants are reordered.",
            },
            {
              bn: "`(unsigned int)id < CMD_COUNT` একসাথে নেগেটিভ ও বড় — দুই ধরনের অবৈধ ইনডেক্সই আটকে দেয়।",
              en: "Casting `id` to `unsigned int` checks both `< 0` and `>= CMD_COUNT` in a single branch.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: `void *user_ctx` ও Vtable Struct দিয়ে C-তে Polymorphism!",
            en: "Step 4: Polymorphism in Pure C Using a Vtable Struct + `void *ctx`",
          },
          explain: {
            bn: "এভাবেই Linux কার্নেল ও বড় C ইঞ্জিনগুলো একটাই `Logger` ইন্টারফেসের নিচে Console, File, বা Network লগার অদলবদল করে!",
            en: "Combine a function pointer and `void *ctx` into an interface struct (`Logger`) to swap implementations cleanly at runtime.",
          },
          lang: "c",
          code: `#include <stdio.h>

typedef struct {
    void (*log)(void *ctx, const char *msg);
    void *ctx;
} Logger;

static void prefix_log(void *ctx, const char *msg) {
    const char *prefix = (const char *)ctx;
    printf("[%s] %s\\n", prefix, msg);
}

static void count_log(void *ctx, const char *msg) {
    int *counter = (int *)ctx;
    (*counter)++;
    printf("#%d: %s\\n", *counter, msg);
}

static void emit(Logger *logger, const char *msg) {
    logger->log(logger->ctx, msg);
}

int main(void) {
    Logger console = { .log = prefix_log, .ctx = (void *)"APP" };
    int count = 0;
    Logger counted = { .log = count_log,  .ctx = &count };

    emit(&console, "boot complete");
    emit(&counted, "first event");
    emit(&counted, "second event");
    return 0;
}`,
          output: `[APP] boot complete
#1: first event
#2: second event`,
          breakdown: [
            {
              bn: "`emit()` ফাংশনটি কেবল `Logger` ইন্টারফেস চেনে — সে জানে না পেছনে প্রিফিক্স প্রিন্টার আছে নাকি কাউন্টার আছে!",
              en: "`emit()` depends only on the `Logger` contract, completely decoupled from each concrete implementation's state.",
            },
            {
              bn: "অনেক ফাংশন থাকলে সব ফাংশন পয়েন্টারকে একটি শেয়ার্ড `const LoggerVTable *vtable` স্ট্রাকটে রাখলে প্রতিটি অবজেক্টে শুধু ২টি পয়েন্টার (১৬ বাইট) লাগে — ঠিক Rust-এর `dyn Trait` ফ্যাট পয়েন্টারের মতো!",
              en: "Grouping methods into a shared `const VTable *vt` plus `void *self` yields a 2-pointer fat reference—identical in layout to Rust's `&dyn Trait`!",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "৪টি Function Pointer সিনট্যাক্স যেগুলো প্রথম দেখায় বিভ্রান্ত করে",
          en: "4 Function Pointer Forms Demystified",
        },
        items: [
          {
            symbol: "int (*fp)(int)",
            context: { bn: "ফাংশন পয়েন্টার ভ্যারিয়েবল", en: "Pointer to function" },
            meaning: {
              bn: "`fp` একটি পয়েন্টার যা `(int) -> int` ফাংশন নির্দেশ করে।",
              en: "`fp` is a pointer to a function taking `int` and returning `int`.",
            },
          },
          {
            symbol: "int *fp(int)",
            context: { bn: "ফাংশন প্রোটোটাইপ (পয়েন্টার নয়!)", en: "Function returning `int *`" },
            meaning: {
              bn: "বন্ধনী না থাকায় এটি `int *` ফেরত দেওয়া একটি সাধারণ ফাংশন ডিক্লেয়ারেশন!",
              en: "Without parentheses around `*fp`, this declares an ordinary function returning `int *`.",
            },
          },
          {
            symbol: "void (*arr[4])(void)",
            context: { bn: "৪টি ফাংশন পয়েন্টারের অ্যারে", en: "Jump/dispatch table array" },
            meaning: {
              bn: "`arr` হলো ৪টি ফাংশন পয়েন্টারের অ্যারে (`typedef` করলে `Handler arr[4];` অনেক পরিষ্কার)।",
              en: "An array of 4 pointers to `void(void)` functions—prefer `typedef void (*Handler)(void); Handler arr[4];`.",
            },
          },
          {
            symbol: "const void *a",
            context: { bn: "`qsort` / `bsearch` কম্পারেটর আর্গুমেন্ট", en: "Generic read-only element address" },
            meaning: {
              bn: "অ্যারের একটি এলিমেন্টের রিড-অনলি ঠিকানা; আসল টাইপে কাস্ট করে তারপর ডিরেফারেন্স করতে হয়।",
              en: "Read-only address of an array element; cast to `const ElemType *` before reading.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "(x > y) - (x < y)",
          type: "int",
          value: "-1, 0, or +1",
          explanation: {
            bn: "ওভারফ্লো-মুক্ত ৩-মুখী তুলনা; `qsort` কম্পারেটরের জন্য গোল্ড স্ট্যান্ডার্ড।",
            en: "Overflow-free three-way comparison yielding `-1` when `x < y`, `0` when equal, and `+1` when `x > y`.",
          },
        },
        {
          expr: "table[op](a, b)",
          type: "int (return type of table entry)",
          value: "Result of invoked handler",
          explanation: {
            bn: "ডিসপ্যাচ টেবিল থেকে `op`-তম ফাংশন পয়েন্টার তুলে সাথে সাথে `(a, b)` দিয়ে কল করে।",
            en: "Fetches the `op`-th function pointer from the table and invokes it directly with `(a, b)`.",
          },
        },
        {
          expr: "*(const char * const *)a",
          type: "const char *",
          value: "Element string pointer inside qsort",
          explanation: {
            bn: "`const char *arr[]` সর্ট করার সময় `qsort` দেয় এলিমেন্টের ঠিকানা, তাই একবার ডিরেফারেন্স করে আসল স্ট্রিং পাওয়া যায়।",
            en: "Extracts the `const char *` element stored inside an array of string pointers passed to `qsort`.",
          },
        },
        {
          expr: "signal(SIGINT, handler)",
          type: "void (*)(int)",
          value: "Previous signal handler pointer",
          explanation: {
            bn: "C স্ট্যান্ডার্ড লাইব্রেরির ক্লাসিক ফাংশন পয়েন্টার API: এটি একটি ফাংশন পয়েন্টার নেয় এবং পুরোনো ফাংশন পয়েন্টার ফেরত দেয়।",
            en: "Classic C API that both accepts and returns a `void (*)(int)` function pointer.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "Function Pointers ও `qsort`-এ ৩টি ক্লাসিক ফাঁদ",
        en: "3 Classic Function Pointer & `qsort` Traps",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: `NULL` বা আনচেকড ইনডেক্স দিয়ে ডিসপ্যাচ টেবিল কল (Segfault / RCE)",
            en: "Trap 1: Calling a `NULL` or Out-of-Bounds Dispatch Table Entry",
          },
          severity: "security",
          lang: "c",
          incorrectCode: `typedef void (*Action)(void);
Action table[2] = { handle_a, NULL };

void run(int idx) {
    table[idx](); // Bug 1: idx=1 jumps to address 0x0 (SIGSEGV)!
                  // Bug 2: idx=99 jumps to arbitrary stack/heap bytes!
}`,
          errorOutput: `Program terminated with signal SIGSEGV, Segmentation fault at address 0x0000000000000000`,
          correctCode: `typedef void (*Action)(void);
Action table[2] = { handle_a, NULL };

void run(int idx) {
    if (idx < 0 || (size_t)idx >= (sizeof(table) / sizeof(table[0]))) {
        return;
    }
    if (table[idx] != NULL) {
        table[idx]();
    }
}`,
          explanation: {
            bn: "আনচেকড ইনডেক্স দিয়ে ফাংশন পয়েন্টার টেবিল কল করা ভয়াবহ সিকিউরিটি দুর্বলতা (Arbitrary Code Execution)। কল করার আগে সবসময় বাউন্ড ও `!= NULL` চেক করো।",
            en: "An out-of-bounds dispatch index lets attackers hijack control flow; always bounds-check the index and guard against `NULL`.",
          },
        },
        {
          title: {
            bn: "Trap 2: স্ট্রিং অ্যারে সর্টে `qsort` কম্পারেটরে সরাসরি `strcmp(a, b)` পাস করা",
            en: "Trap 2: Passing `(const char *)a` Directly to `strcmp` in `qsort`",
          },
          severity: "crash",
          lang: "c",
          incorrectCode: `static int bad_str_cmp(const void *a, const void *b) {
    // Bug: a is a pointer TO a char*, not a char* itself!
    return strcmp((const char *)a, (const char *)b);
}`,
          errorOutput: `Garbage sort order or SIGSEGV: strcmp treats raw pointer bytes as ASCII characters!`,
          correctCode: `static int good_str_cmp(const void *a, const void *b) {
    const char *sa = *(const char * const *)a;
    const char *sb = *(const char * const *)b;
    return strcmp(sa, sb);
}`,
          explanation: {
            bn: "`char *names[]` সর্ট করার সময় `a` হলো `&names[i]` — অর্থাৎ `char **`। সরাসরি `(const char *)a` দিলে `strcmp` স্ট্রিংয়ের টেক্সট নয়, মেমোরি ঠিকানার কাঁচা বাইট তুলনা করতে শুরু করে!",
            en: "For `const char *names[]`, `qsort` hands you `&names[i]` (`const char * const *`). Dereference once to obtain each `const char *` before calling `strcmp`.",
          },
        },
        {
          title: {
            bn: "Trap 3: `qsort`-এ `strcmp` সরাসরি কাস্ট করে পাঠানো (Incompatible Signature UB)",
            en: "Trap 3: Casting `strcmp` Directly Into `qsort` (Incompatible Signature UB)",
          },
          severity: "compile-error",
          lang: "c",
          incorrectCode: `// Compiler rejects incompatible function pointer types, and force-casting is UB!
qsort(names, n, sizeof(names[0]), strcmp);`,
          errorOutput: `error: passing argument 4 of 'qsort' from incompatible pointer type [-Wincompatible-pointer-types]`,
          correctCode: `// Always write a small wrapper matching exact signature: int (*)(const void *, const void *)
qsort(names, n, sizeof(names[0]), good_str_cmp);`,
          explanation: {
            bn: "`strcmp`-এর সিগনেচার `(const char *, const char *)` আর `qsort` চায় `(const void *, const void *)` (তাছাড়া স্ট্রিং অ্যারেতে এক লেভেল অতিরিক্ত ইনডাইরেকশন আছে)। কখনো জোর করে ফাংশন পয়েন্টার কাস্ট কোরো না — সবসময় ছোট র‍্যাপার লেখো।",
            en: "Never force-cast a function pointer to silence signature mismatches; write a thin type-safe wrapper matching `qsort`'s exact comparator prototype.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "বাস্তব সিস্টেমে Function Pointers: `bsearch`, Vtable ও ABI ডিজাইন",
          en: "Real-World C Architecture: `bsearch`, Shared Vtables & Clean Callback APIs",
        },
        intro: {
          bn: "`qsort`-এর সাথেই `<stdlib.h>`-এ রয়েছে `bsearch`, আর Linux কার্নেলের পুরো ড্রাইভার মডেল দাঁড়িয়ে আছে শেয়ার্ড `const` Vtable-এর ওপর।",
          en: "Pair `qsort` with `<stdlib.h>`'s `bsearch` for O(log n) lookups, and separate shared `const` vtables from per-instance state for minimal RAM overhead.",
        },
        blocks: [
          {
            title: {
              bn: "১. `qsort`-এর পর `bsearch` দিয়ে O(log n) বাইনারি সার্চ",
              en: "1. Reuse Your Comparator With `<stdlib.h>` `bsearch`",
            },
            body: {
              bn: "একই কম্পারেটর ফাংশন দিয়ে সর্টেড অ্যারেতে মুহূর্তেই কী খোঁজা যায় — না পেলে `bsearch` ফেরত দেয় `NULL`।",
              en: "`bsearch` uses the exact same `int (*)(const void *, const void *)` comparator contract as `qsort`, returning a pointer to a matching element or `NULL`.",
            },
            lang: "c",
            code: `#include <stdio.h>
#include <stdlib.h>

static int cmp_int(const void *a, const void *b) {
    int x = *(const int *)a;
    int y = *(const int *)b;
    return (x > y) - (x < y);
}

int main(void) {
    int sorted[5] = { 10, 20, 30, 40, 50 };
    int key = 30;
    int *found = bsearch(&key, sorted, 5, sizeof(sorted[0]), cmp_int);
    if (found != NULL) {
        printf("found %d at index %td\\n", *found, found - sorted);
    }
    return 0;
}`,
          },
          {
            title: {
              bn: "২. Linux-স্টাইল `const` Vtable প্যাটার্ন (মেমোরি সাশ্রয়)",
              en: "2. Linux-Style Shared `const` Vtable Struct",
            },
            body: {
              bn: "প্রতিটি অবজেক্টের ভেতর ১০টি ফাংশন পয়েন্টার কপি না করে সব ফাংশন পয়েন্টার রাখো একটি `static const Ops` টেবিলে, আর অবজেক্টে রাখো শুধু তার পয়েন্টার (`const Ops *ops`)!",
              en: "Instead of embedding 10 function pointers in every instance, store one `const Ops *ops` pointer referencing a shared `static const Ops` table—saving 72 bytes per instance.",
            },
            lang: "c",
            code: `typedef struct {
    int (*read)(void *self, void *buf, size_t n);
    int (*write)(void *self, const void *buf, size_t n);
    void (*close)(void *self);
} StreamOps;

typedef struct {
    const StreamOps *ops; // 8 bytes shared vtable pointer
    void *self;           // 8 bytes concrete instance state
} Stream;`,
          },
        ],
        checklist: [
          {
            bn: "প্রতিটি ফাংশন পয়েন্টার টাইপের জন্য অর্থবোধক `typedef` তৈরি করো।",
            en: "Define a readable `typedef` for every function-pointer signature.",
          },
          {
            bn: "`qsort` / `bsearch` কম্পারেটরে সবসময় `(x > y) - (x < y)` ব্যবহার করো — কখনো বিয়োগ (`x - y`) নয়।",
            en: "Use overflow-safe `(x > y) - (x < y)` comparisons in `qsort` and `bsearch` comparators.",
          },
          {
            bn: "ডিসপ্যাচ টেবিল কল করার আগে সবসময় বাউন্ড চেক ও `!= NULL` চেক করো।",
            en: "Bounds-check indices and check for `NULL` before invoking dispatch table entries.",
          },
          {
            bn: "সব কলব্যাক API-তে `void *user_ctx` রাখো এবং কখনো অসামঞ্জস্যপূর্ণ ফাংশন সিগনেচারে কাস্ট করে কল কোরো না।",
            en: "Include `void *user_ctx` in every callback API and never invoke a function through an incompatible signature.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: `filter_ints` কলব্যাক ফাংশন লেখো (`void *user_ctx` সহ)",
          en: "Mini Challenge: Write a Generic `filter_ints` With a `void *user_ctx` Predicate",
        },
        prompt: {
          bn: "একটি `typedef bool (*IntPred)(int value, void *ctx);` ডিফাইন করো এবং `size_t filter_ints(const int *src, size_t n, int *dst, IntPred pred, void *ctx)` লেখো যা যেসব উপাদানের জন্য `pred(src[i], ctx)` সত্য, সেগুলো `dst`-এ কপি করে মোট সংখ্যা ফেরত দেবে। এরপর একটি প্রেডিকেট দিয়ে `[min, max]` রেঞ্জের সংখ্যা ফিল্টার করে দেখাও।",
          en: "Define `typedef bool (*IntPred)(int value, void *ctx);` and implement `size_t filter_ints(const int *src, size_t n, int *dst, IntPred pred, void *ctx)` copying matching elements into `dst`. Test it with a `[min, max]` range context struct.",
        },
        hint: {
          bn: "`typedef struct { int min; int max; } Range;` বানিয়ে `&range`-কে `ctx` হিসেবে পাঠাও।",
          en: "Create `typedef struct { int min; int max; } Range;` and pass `&range` as the opaque `ctx` pointer.",
        },
        lang: "c",
        sampleSolution: `#include <stdbool.h>
#include <stddef.h>
#include <stdio.h>

typedef bool (*IntPred)(int value, void *ctx);

size_t filter_ints(const int *src, size_t n, int *dst, IntPred pred, void *ctx) {
    size_t out = 0;
    for (size_t i = 0; i < n; i++) {
        if (pred(src[i], ctx)) {
            dst[out++] = src[i];
        }
    }
    return out;
}

typedef struct {
    int min;
    int max;
} Range;

static bool in_range(int value, void *ctx) {
    const Range *r = (const Range *)ctx;
    return value >= r->min && value <= r->max;
}

int main(void) {
    const int data[6] = { 5, 12, 18, 25, 30, 42 };
    int kept[6];
    Range r = { .min = 10, .max = 30 };

    size_t count = filter_ints(data, 6, kept, in_range, &r);
    printf("kept=%zu:", count);
    for (size_t i = 0; i < count; i++) {
        printf(" %d", kept[i]);
    }
    putchar('\\n');
    return 0;
}`,
      },
      nextBridge: {
        text: {
          bn: "দারুণ! C Tier 1-এর কোর পিলার — পয়েন্টার অ্যারিথমেটিক, স্ট্রিং, স্ট্রাকট/ইউনিয়ন/প্যাডিং, ফাইল I/O ও ফাংশন পয়েন্টার — তোমার আয়ত্তে! **এবার Tier 2-এ প্রবেশের পালা: হেডার গার্ড, কম্পাইলেশন ইউনিট এবং লিংকার দিয়ে মাল্টি-ফাইল C প্রজেক্ট তৈরি করা!**",
          en: "Congratulations—you have completed C Tier 1 (pointers, strings, structs/unions/padding, file I/O, and callbacks)! **Next: step into Tier 2 by mastering Multi-File Projects, Header Guards, Translation Units, and the Linker!**",
        },
        nextSlug: "c-multifile-headers-linker",
        nextTitle: {
          bn: "মাল্টি-ফাইল প্রজেক্ট ও লিংকার",
          en: "Multi-File Projects & Linker",
        },
      },
    },
  },
];
