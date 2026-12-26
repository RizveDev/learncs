import type { DeepChapterContent } from "@/types/content";

export const POINTERS_DEEP: DeepChapterContent = {
  primer: {
    title: {
      bn: "শুরু করার আগে ৪টি জরুরি শব্দ",
      en: "Four Words You Need Before Starting",
    },
    intro: {
      bn: "কোনো অ্যাডভান্সড বইয়ে যাওয়ার আগে নিচের ৪টি ধারণা পরিষ্কার থাকুক—একবার বুঝলে পুরো পয়েন্টার চ্যাপ্টার পানির মতো সহজ লাগবে।",
      en: "Before diving into pointers, make sure these four building blocks click—once they do, every pointer diagram becomes easy to read.",
    },
    terms: [
      {
        term: "Address (0x7fff...)",
        meaning: {
          bn: "RAM-এর প্রতিটি ১-বাইট ঘরের ইউনিক ক্রমিক নম্বর। সাধারণত হেক্সাডেসিমালে (`0x` দিয়ে শুরু) লেখা হয়।",
          en: "The unique street number of a single 1-byte cell in RAM, usually printed in hexadecimal (`0x...`).",
        },
      },
      {
        term: "4-byte int",
        meaning: {
          bn: "একটি সাধারণ `int` ভ্যারিয়েবল RAM-এ পাশাপাশি **৪টি বাইট** জায়গা নেয় (যেমন `0x100` থেকে `0x103`)। এর শুরুর ঠিকানাটিই ভ্যারিয়েবলের অ্যাড্রেস।",
          en: "A standard `int` occupies **4 consecutive bytes** in RAM (e.g., `0x100` to `0x103`). Its starting byte is its address.",
        },
      },
      {
        term: "Stack Frame",
        meaning: {
          bn: "যখন কোনো ফাংশন কল হয়, RAM-এর Stack অংশে ওই ফাংশনের লোকাল ভ্যারিয়েবল রাখার জন্য একটি অস্থায়ী বাক্স তৈরি হয়। ফাংশন রিটার্ন করলেই বাক্সটি মুছে যায়।",
          en: "A temporary workspace pushed onto the Stack for a function call's local variables. It disappears the instant the function returns.",
        },
      },
      {
        term: "Indirection / Aliasing",
        meaning: {
          bn: "সরাসরি নামের বদলে অ্যাড্রেস দিয়ে ভ্যালু পড়া-লেখাকে **indirection** বলে। একাধিক পয়েন্টার/রেফারেন্স একই ঘরে নির্দেশ করলে তাকে **aliasing** বলে।",
          en: "Reading or writing a value through its address is **indirection**. Having two names point to the same memory cell is **aliasing**.",
        },
      },
    ],
  },

  naiveExample: {
    heading: {
      bn: "প্রথম চেষ্টা: কেন `swap(a, b)` কাজ করে না?",
      en: "First Attempt: Why `swap(a, b)` Silently Fails",
    },
    intro: {
      bn: "প্রায় সবাই শুরুতে এভাবে দুটি সংখ্যা অদল-বদল করার চেষ্টা করে। কোড কম্পাইল হয়, কোনো এরর দেয় না—কিন্তু `main`-এ মান বদলায় না!",
      en: "Almost every beginner writes `swap` this way first. It compiles with zero warnings, runs cleanly, yet prints the exact same numbers!",
    },
    lang: "c",
    code: `#include <stdio.h>

void swap(int a, int b) {
    int temp = a;
    a = b;
    b = temp;
    printf("Inside swap: a=%d, b=%d\\n", a, b);
}

int main(void) {
    int x = 10, y = 20;
    swap(x, y);
    printf("Inside main: x=%d, y=%d\\n", x, y);
    return 0;
}`,
    output: `Inside swap: a=20, b=10
Inside main: x=10, y=20`,
    whyItFailed: [
      {
        bn: "C ভাষা ডিফল্টভাবে **pass-by-value** ব্যবহার করে—মানে `swap(x, y)` কল করলে `x` আর `y`-এর মানের *কপি* পাঠানো হয়, আসল ঘর নয়।",
        en: "C defaults to **pass-by-value**—calling `swap(x, y)` sends *copies* of the numbers, not the original memory cells.",
      },
      {
        bn: "`swap` ফাংশনের নিজস্ব Stack Frame-এ `a` ও `b` আলাদা ঠিকানায় বসে থাকে। সেখানে অদল-বদল হলেও `main`-এর `x` ও `y` অক্ষত থাকে।",
        en: "`a` and `b` live in `swap`'s own Stack Frame at different addresses. Swapping them changes only the temporary copies.",
      },
      {
        bn: "`swap` রিটার্ন করার সাথে সাথেই `a` ও `b` মুছে যায়। আসল `x` ও `y` বদলাতে হলে আমাদের তাদের **ঠিকানা (address)** পাঠাতে হবে।",
        en: "When `swap` returns, its Stack Frame vanishes. To modify `main`'s `x` and `y`, we must pass their **addresses**.",
      },
    ],
  },

  microSteps: [
    {
      stepTitle: {
        bn: "ধাপ ১: ভ্যারিয়েবলের ঠিকানা বের করো (`&x`)",
        en: "Step 1: Print a Variable's Memory Address (`&x`)",
      },
      explain: {
        bn: "যেকোনো ভ্যারিয়েবলের নামের আগে `&` (address-of operator) বসালে তার মান নয়, বরং RAM-এ সে কোথায় আছে তার ঠিকানা পাওয়া যায়।",
        en: "Placing `&` (the address-of operator) before a variable asks for its **location in RAM**, not its stored number.",
      },
      lang: "c",
      code: `#include <stdio.h>

int main(void) {
    int x = 42;
    printf("Value of x:   %d\\n", x);
    printf("Address of x: %p\\n", (void*)&x);
    return 0;
}`,
      output: `Value of x:   42
Address of x: 0x7ffd3a1b4c2c`,
      breakdown: [
        {
          bn: "`%p` ফরম্যাট স্পেসিফায়ার পয়েন্টার অ্যাড্রেস হেক্সাডেসিমালে প্রিন্ট করে।",
          en: "`%p` prints a pointer address in hexadecimal notation.",
        },
        {
          bn: "`(void*)&x` কাস্ট করা স্ট্যান্ডার্ড C-তে ভালো অভ্যাস, যাতে `%p` সব কম্পাইলারে নিরাপদে কাজ করে।",
          en: "Casting to `(void*)&x` satisfies strict standard C rules for `%p`.",
        },
      ],
    },
    {
      stepTitle: {
        bn: "ধাপ ২: ঠিকানাটা একটি পয়েন্টারে সেভ করো (`int *p`)",
        en: "Step 2: Store That Address in a Pointer (`int *p`)",
      },
      explain: {
        bn: "**Pointer** নিজেও একটি সাধারণ ভ্যারিয়েবল—তফাত শুধু এটুকুই যে এটি সংখ্যার বদলে অন্য ভ্যারিয়েবলের *ঠিকানা* জমা রাখে।",
        en: "A **pointer** is just a variable whose value happens to be the *memory address* of another variable.",
      },
      lang: "c",
      code: `#include <stdio.h>

int main(void) {
    int x = 42;
    int *p = &x;

    printf("x    = %d\\n", x);
    printf("&x   = %p\\n", (void*)&x);
    printf("p    = %p\\n", (void*)p);
    printf("&p   = %p  (pointer's own address!)\\n", (void*)&p);
    return 0;
}`,
      output: `x    = 42
&x   = 0x7ffd3a1b4c2c
p    = 0x7ffd3a1b4c2c
&p   = 0x7ffd3a1b4c20  (pointer's own address!)`,
      breakdown: [
        {
          bn: "`p`-এর *মান* এবং `&x` একদম হুবহু সমান—কারণ `p` এখন `x`-এর ঠিকানা ধরে রেখেছে।",
          en: "The *value* of `p` equals `&x`—that is literally what pointing means.",
        },
        {
          bn: "লক্ষ্য করো, `&p` কিন্তু আলাদা ঠিকানা! মানে `p` নিজেও RAM-এ নিজের আলাদা জায়গা (৬৪-বিটে ৮ বাইট) নেয়।",
          en: "Notice `&p` is different! The pointer variable occupies its own 8-byte slot on 64-bit systems.",
        },
      ],
    },
    {
      stepTitle: {
        bn: "ধাপ ৩: ঠিকানা অনুসরণ করে মান পড়ো (`*p`)",
        en: "Step 3: Follow the Address to Read the Value (`*p`)",
      },
      explain: {
        bn: "এক্সপ্রেশনে পয়েন্টারের আগে `*` (dereference operator) বসালে C ওই ঠিকানায় গিয়ে আসল মানটি তুলে আনে।",
        en: "Using `*` (the dereference operator) in an expression tells C: 'walk to this address and grab the value stored there.'",
      },
      lang: "c",
      code: `#include <stdio.h>

int main(void) {
    int x = 42;
    int *p = &x;

    printf("Reading via x:  %d\\n", x);
    printf("Reading via *p: %d\\n", *p);
    return 0;
}`,
      output: `Reading via x:  42
Reading via *p: 42`,
      breakdown: [
        {
          bn: "`p` মানে ঠিকানা (`0x7ffd...`), আর `*p` মানে ওই ঠিকানার *ভেতরের মান* (`42`)।",
          en: "`p` evaluates to the address (`0x7ffd...`), while `*p` evaluates to the *value inside* that address (`42`).",
        },
      ],
    },
    {
      stepTitle: {
        bn: "ধাপ ৪: ঠিকানা দিয়ে আসল মান বদলে দাও (`*p = 50`)",
        en: "Step 4: Modify the Original Variable Through `*p`",
      },
      explain: {
        bn: "যেহেতু `*p` সরাসরি `x`-এর ঘরেই ইঙ্গিত করে, তাই `*p = 50;` লিখলে `x`-এর মানও ৫০ হয়ে যায়! এভাবেই `swap(&x, &y)` কাজ করে।",
        en: "Because `*p` points straight to `x`'s bytes, assigning `*p = 50;` updates `x` itself—the exact mechanism behind `swap(&x, &y)`.",
      },
      lang: "c",
      code: `#include <stdio.h>

int main(void) {
    int x = 42;
    int *p = &x;

    *p = 50; // write through the address
    printf("x is now:  %d\\n", x);
    printf("*p is now: %d\\n", *p);
    return 0;
}`,
      output: `x is now:  50
*p is now: 50`,
      breakdown: [
        {
          bn: "এখানে `x` এবং `*p` একই ৪-বাইট মেমোরির দুটি নাম (aliasing)।",
          en: "`x` and `*p` are now two ways to reach the exact same 4 bytes in memory (aliasing).",
        },
        {
          bn: "এবার `swap(int *a, int *b)` ফাংশনে `&x` ও `&y` পাঠালে `main`-এর আসল ভ্যারিয়েবল দুটি অদল-বদল হয়ে যাবে।",
          en: "Pass `&x` and `&y` to `swap(int *a, int *b)` and `main`'s original variables finally swap!",
        },
      ],
    },
  ],

  symbolWarning: {
    title: {
      bn: "সতর্কতা: একই চিহ্ন (`*` ও `&`) জায়গাভেদে ভিন্ন কাজ করে!",
      en: "Watch Out: `*` and `&` Mean Different Things Depending on Context",
    },
    items: [
      {
        symbol: "int *p;",
        context: { bn: "ভ্যারিয়েবল ডিক্লারেশনে `*`", en: "`*` in a declaration" },
        meaning: {
          bn: "টাইপের অংশ—বলছে `p` একটি `int`-এর পয়েন্টার। এখানে কোনো dereference হচ্ছে না।",
          en: "Part of the type—declares `p` as a pointer to `int`. It does NOT dereference anything.",
        },
      },
      {
        symbol: "*p = 50;",
        context: { bn: "এক্সপ্রেশনে `*`", en: "`*` in an expression" },
        meaning: {
          bn: "**Dereference**—`p`-এর ধরে রাখা ঠিকানায় গিয়ে আসল মান পড়ে বা বদলায়।",
          en: "**Dereference**—jumps to the address stored in `p` to read or write the value there.",
        },
      },
      {
        symbol: "a * b",
        context: { bn: "দুটি সংখ্যার মাঝে `*`", en: "`*` between two operands" },
        meaning: {
          bn: "সাধারণ গুণন (multiplication)। পয়েন্টারের সাথে এর কোনো সম্পর্ক নেই।",
          en: "Plain arithmetic multiplication—unrelated to pointers.",
        },
      },
      {
        symbol: "&x  vs  a && b",
        context: { bn: "একটি `&` বনাম দুটি `&&`", en: "Unary `&` vs logical `&&`" },
        meaning: {
          bn: "একটি `&` মানে ঠিকানা (address-of), Rust/C#-এ রেফারেন্স বা borrow; আর দুটি `&&` মানে logical AND।",
          en: "Unary `&` takes an address (or creates a borrow in Rust); `&&` is logical AND.",
        },
      },
    ],
  },

  expressionInspector: [
    {
      expr: "x",
      type: "int",
      value: "42 (then 50)",
      explanation: {
        bn: "`main`-এর Stack Frame-এ থাকা ৪-বাইট পূর্ণসংখ্যা। সরাসরি এর মান পাওয়া যায়।",
        en: "The 4-byte integer stored directly in `main`'s Stack Frame.",
      },
    },
    {
      expr: "&x",
      type: "int*",
      value: "0x7ffd3a1b4c2c",
      explanation: {
        bn: "`x`-এর প্রথম বাইটের RAM ঠিকানা। `p`-তে এটিই সেভ করা হয়।",
        en: "The RAM address of `x`'s first byte—this is the exact value stored inside `p`.",
      },
    },
    {
      expr: "p",
      type: "int*",
      value: "0x7ffd3a1b4c2c",
      explanation: {
        bn: "একটি ৮-বাইট পয়েন্টার ভ্যারিয়েবল (৬৪-বিট OS-এ) যার ভেতরে `x`-এর ঠিকানা আছে।",
        en: "An 8-byte pointer variable (on 64-bit OS) holding the address of `x`.",
      },
    },
    {
      expr: "*p",
      type: "int (lvalue)",
      value: "42 (then 50)",
      explanation: {
        bn: "`p`-এর ঠিকানা অনুসরণ করে প্রাপ্ত আসল `int` ঘর। এখানে পড়তেও পারো (`int v = *p;`), লিখতেও পারো (`*p = 50;`)।",
        en: "The actual `int` cell reached by following `p`. Valid for both reading (`int v = *p;`) and writing (`*p = 50;`).",
      },
    },
    {
      expr: "&p",
      type: "int**",
      value: "0x7ffd3a1b4c20",
      explanation: {
        bn: "পয়েন্টার `p`-এর নিজের ঠিকানা! এর টাইপ **pointer-to-pointer** (`int**`)—linked list বা dynamic array বদলাতে কাজে লাগে।",
        en: "The address of the pointer variable `p` itself! Its type is **pointer-to-pointer** (`int**`).",
      },
    },
  ],

  walkthroughTitle: {
    bn: "সম্পূর্ণ তুলনা: `swap` — C পয়েন্টার বনাম Rust বোরো বনাম C# `ref`",
    en: "Complete Walkthrough: `swap` in C Pointers vs Rust Borrows vs C# `ref`",
  },

  traps: [
    {
      title: {
        bn: "Trap 1 (C): `NULL` পয়েন্টার dereference → Segmentation Fault",
        en: "Trap 1 (C): Dereferencing a `NULL` Pointer → Segmentation Fault",
      },
      severity: "crash",
      lang: "c",
      incorrectCode: `int *p = NULL;
*p = 10; // writes to address 0x0!`,
      errorOutput: `Segmentation fault (core dumped)`,
      correctCode: `int x = 0;
int *p = &x;
if (p != NULL) {
    *p = 10;
}`,
      explanation: {
        bn: "`0x0` ঠিকানা অপারেটিং সিস্টেম সুরক্ষিত রাখে। `NULL` চেক না করে `*p` লিখলেই প্রোগ্রাম সাথে সাথে ক্র্যাশ করে (UB / Segfault)।",
        en: "Address `0x0` is intentionally unmapped by the OS. Dereferencing `NULL` triggers undefined behavior and an immediate crash.",
      },
    },
    {
      title: {
        bn: "Trap 2 (Rust): একই সাথে দুটি `&mut` ধার নেওয়া → `E0499`",
        en: "Trap 2 (Rust): Two Mutable Borrows at Once → `E0499`",
      },
      severity: "compile-error",
      lang: "rust",
      incorrectCode: `let mut x = 10;
let r1 = &mut x;
let r2 = &mut x; // second mutable borrow!
*r1 += 1;
*r2 += 1;`,
      errorOutput: `error[E0499]: cannot borrow \`x\` as mutable more than once at a time
 --> src/main.rs:3:10
  |
2 | let r1 = &mut x;
  |          ------ first mutable borrow occurs here
3 | let r2 = &mut x;
  |          ^^^^^^ second mutable borrow occurs here`,
      correctCode: `let mut x = 10;
{
    let r1 = &mut x;
    *r1 += 1;
} // r1 ends here
let r2 = &mut x;
*r2 += 1;`,
      explanation: {
        bn: "Rust-এর borrow checker **XOR aliasing rule** (হয় অনেক `&T`, নাহয় ঠিক একটি `&mut T`) কম্পাইল টাইমেই নিশ্চিত করে, যাতে ডেটা-রেস ও অদ্ভুত aliasing বাগ না হয়।",
        en: "Rust enforces the **aliasing XOR mutability** rule at compile time—many shared `&T` readers OR one exclusive `&mut T` writer—killing entire bug classes before runtime.",
      },
    },
    {
      title: {
        bn: "Trap 3 (C#): লোকাল ভ্যারিয়েবলের `ref` রিটার্ন করা → `CS8157`",
        en: "Trap 3 (C#): Returning a `ref` to a Local Variable → `CS8157`",
      },
      severity: "compile-error",
      lang: "csharp",
      incorrectCode: `ref int BadRef() {
    int local = 42;
    return ref local; // stack frame is about to vanish!
}`,
      errorOutput: `error CS8157: Cannot return 'local' by reference because it was initialized to a value that cannot be returned by reference`,
      correctCode: `int GoodValue() {
    int local = 42;
    return local; // return a copy safely
}
// Or return a ref to caller-owned storage / array element:
ref int PickFirst(int[] arr) => ref arr[0];`,
      explanation: {
        bn: "ফাংশন শেষ হলে লোকাল ভ্যারিয়েবলের Stack Frame মুছে যায়। C#-এর আধুনিক কম্পাইলার dangling reference আটকে দেয়—ঠিক Rust-এর lifetime checker-এর মতোই!",
        en: "A local variable dies when its Stack Frame pops. Modern C# rejects returning a `ref` to it, preventing dangling pointers just like Rust's borrow checker.",
      },
    },
    {
      title: {
        bn: "Trap 4 (C): `int* a, b;` লেখা — কিন্তু `b` পয়েন্টার নয়!",
        en: "Trap 4 (C): The Classic `int* a, b;` Declaration Pitfall",
      },
      severity: "compile-error",
      lang: "c",
      incorrectCode: `int* a, b; // a is int*, BUT b is just a plain int!
int x = 5;
b = &x;`,
      errorOutput: `error: assignment to 'int' from 'int *' makes integer from pointer without a cast [-Wint-conversion]`,
      correctCode: `int *a = NULL;
int *b = NULL; // Put '*' next to each variable name, one per line!`,
      explanation: {
        bn: "C সিনট্যাক্সে `*` চিহ্নটি টাইপের সাথে নয়, ভ্যারিয়েবলের নামের সাথে যুক্ত থাকে। তাই প্রতি লাইনে আলাদা ডিক্লারেশন লেখাই নিরাপদ নিয়ম।",
        en: "In C grammar, `*` binds to the declarator name, not `int`. Declaring one pointer per line (`int *a;`) eliminates this trap completely.",
      },
    },
  ],

  advancedDive: {
    heading: {
      bn: "`const int*` বনাম `int* const`, `in` প্যারামিটার এবং `Span<T>`",
      en: "`const int*` vs `int* const`, Read-Only Borrows, and `Span<T>`",
    },
    intro: {
      bn: "সিনিয়র ইঞ্জিনিয়াররা শুধু মান বদলানোর জন্য নয়—**কপি না করে নিরাপদে ডেটা পড়ার** জন্যও পয়েন্টার/রেফারেন্স ব্যবহার করেন।",
      en: "Senior engineers use pointers and references not only for mutation, but to **share large data with zero copying** while restricting who can mutate it.",
    },
    blocks: [
      {
        title: {
          bn: "১. C-তে ডান থেকে বামে `const` পড়ার নিয়ম",
          en: "1. Reading `const` Right-to-Left in C",
        },
        body: {
          bn: "`const int *p` মানে *pointer to const int* (পয়েন্টার অন্য ঠিকানায় যেতে পারে, কিন্তু মান বদলাতে পারবে না)। আর `int * const p` মানে *const pointer to int* (মান বদলাতে পারে, কিন্তু ঠিকানা বদলাবে না)।",
          en: "Read C pointer types right-to-left: `const int *p` lets you retarget `p` but forbids changing `*p`; `int * const p` locks the address while allowing `*p` mutation.",
        },
        lang: "c",
        code: `const int *read_only = &x;      // cannot do *read_only = 5;
int * const fixed_addr = &x;    // cannot do fixed_addr = &y;
const int * const locked = &x;  // neither address nor value can change`,
      },
      {
        title: {
          bn: "২. C#-এ `in`, `out`, `ref` ও `Span<T>`",
          en: "2. C# `in`, `out`, `ref`, and Zero-Allocation `Span<T>`",
        },
        body: {
          bn: "বড় `struct` কপি না করে পড়তে `in`, অবশ্যই রিটার্ন ভ্যালু বসাতে `out`, আর স্ট্যাক বা হিপের যেকোনো contiguous slice-এ zero-copy কাজ করতে `Span<T>` ব্যবহার হয়—এটি Rust-এর `&mut [T]` স্লাইসের খুব কাছাকাছি।",
          en: "Use `in` for read-only pass-by-reference of large structs, `out` for guaranteed outputs, and `Span<T>` for safe zero-copy slicing over arrays or `stackalloc` buffers (C#'s sibling to Rust's `&mut [T]`).",
        },
        lang: "csharp",
        code: `readonly struct BigVector { public readonly double X, Y, Z, W; }

double LengthSq(in BigVector v) => v.X*v.X + v.Y*v.Y + v.Z*v.Z + v.W*v.W;

Span<int> buf = stackalloc int[4] { 1, 2, 3, 4 };
buf[0] = 99; // safe bounds-checked stack memory, zero GC allocation`,
      },
    ],
    checklist: [
      {
        bn: "C-তে প্রতিবার ডিক্লারেশনে পয়েন্টারকে `= NULL` অথবা বৈধ ঠিকানায় ইনিশিয়ালাইজ করো।",
        en: "Always initialize C pointers to a valid address or `NULL`—never leave them uninitialized.",
      },
      {
        bn: "যে প্যারামিটার বদলানোর দরকার নেই সেখানে `const` (C), `&T` (Rust), অথবা `in` / `ReadOnlySpan<T>` (C#) দাও।",
        en: "Prefer read-only borrows by default: `const T*` (C), `&T` (Rust), or `in` / `ReadOnlySpan<T>` (C#).",
      },
      {
        bn: "C-তে অ্যারে বা স্ট্রিং পাস করার সময় সবসময় আলাদা `size_t len` প্যারামিটার দাও।",
        en: "Pass explicit `size_t len` alongside C pointers so functions never read past the buffer.",
      },
      {
        bn: "ডিবাগ করার সময় ASan (`-fsanitize=address,undefined`) চালু করে পরীক্ষা করো।",
        en: "Compile C tests with `-Wall -Wextra -fsanitize=address,undefined` to catch bad dereferences immediately.",
      },
    ],
  },

  practicePrompt: {
    title: {
      bn: "মিনি চ্যালেঞ্জ: `clamp_in_place` লেখো",
      en: "Mini Challenge: Write `clamp_in_place`",
    },
    prompt: {
      bn: "একটি ফাংশন লেখো যা একটি সংখ্যার ঠিকানা (C-তে `int *v`, Rust-এ `&mut i32`, C#-এ `ref int v`), `min`, ও `max` নেয় এবং আসল মানটিকে `[min, max]` সীমার ভেতরে আটকে দেয়। `NULL` হলে নিরাপদে ফিরে আসবে।",
      en: "Write a function taking a mutable pointer/reference plus `min` and `max` bounds, clamping the caller's variable into `[min, max]` in place (safely handling `NULL` in C).",
    },
    hint: {
      bn: "প্রথমে `if (v == NULL) return;` চেক করো, তারপর `*v < min` হলে `*v = min;`, আর `*v > max` হলে `*v = max;`।",
      en: "Guard against `NULL` first, then compare `*v` against `min` and `max` and write back through `*v`.",
    },
    lang: "c",
    sampleSolution: `#include <stdio.h>

void clamp_in_place(int *v, int min, int max) {
    if (v == NULL) return;
    if (*v < min) *v = min;
    else if (*v > max) *v = max;
}

int main(void) {
    int score = 135;
    clamp_in_place(&score, 0, 100);
    printf("Clamped score: %d\\n", score); // 100
    return 0;
}`,
  },

  nextBridge: {
    text: {
      bn: "এখন তুমি জানো ঠিকানা ধরে কীভাবে Stack-এর ভ্যারিয়েবল বদলাতে হয়। কিন্তু ফাংশন শেষ হয়ে গেলে ওই ঠিকানাটা যদি ফেরত পাঠাও? **এখানেই শুরু হয় Heap মেমোরি!** পরের চ্যাপ্টারে Stack বনাম Heap-এর ভেতরের নকশা দেখি।",
      en: "You can now modify caller variables safely via addresses. But what happens if you need data to *outlive* its function's Stack Frame? **Enter the Heap.** Let's open Stack vs Heap next.",
    },
    nextSlug: "stack-vs-heap",
    nextTitle: { bn: "Stack বনাম Heap", en: "Stack vs Heap" },
  },

  extraTradeoffs: [
    {
      label: { bn: "Nullability (ফাঁকা ঠিকানা)", en: "Nullability" },
      c: { bn: "`NULL` হতে পারে — ম্যানুয়াল চেক বাধ্যতামূলক", en: "Any pointer can be `NULL` — manual check required" },
      rust: { bn: "`&T` কখনো null নয়; দরকার হলে `Option<&T>`", en: "References are never null; use `Option<&T>`" },
      csharp: { bn: "`ref` কখনো null নয়; ক্লাস রেফারেন্সে NRT (`?`)", en: "`ref` is non-null; nullable ref types (`?`) for classes" },
    },
    {
      label: { bn: "Pointer Arithmetic", en: "Pointer Arithmetic" },
      c: { bn: "যেকোনো সময় অনুমোদিত (`p + 1`) — বাউন্ড চেক নেই", en: "Allowed directly (`p + 1`) — unchecked bounds" },
      rust: { bn: "নিরাপদ কোডে নিষিদ্ধ (slice ব্যবহার করো); শুধু `unsafe`-এ", en: "Disallowed in safe Rust (use slices); `unsafe` only" },
      csharp: { bn: "সাধারণ কোডে নিষিদ্ধ; `Span<T>` দিয়ে নিরাপদ স্লাইসিং", en: "Forbidden outside `unsafe`; use bounds-checked `Span<T>`" },
    },
    {
      label: { bn: "Mutable Aliasing", en: "Mutable Aliasing" },
      c: { bn: "অবাধ (`int *a = &x, *b = &x`) — বাগের বড় উৎস", en: "Unrestricted — subtle aliasing & optimizer hazards" },
      rust: { bn: "কম্পাইলার নিষিদ্ধ করে (`E0499`)", en: "Rejected by borrow checker (`E0499`)" },
      csharp: { bn: "`ref` ও অবজেক্ট রেফারেন্সে অনুমোদিত", en: "Allowed for `ref` and heap object references" },
    },
    {
      label: { bn: "Dangling Prevention", en: "Dangling Prevention" },
      c: { bn: "প্রোগ্রামারের দায়িত্ব (ASan দিয়ে ধরতে হয়)", en: "Programmer responsibility (catch with ASan/Valgrind)" },
      rust: { bn: "Lifetimes দিয়ে ১০০% কম্পাইল টাইমে আটকানো", en: "100% prevented at compile time via lifetimes" },
      csharp: { bn: "Stack `ref` কম্পাইলার আটকায়; Heap GC সামলায়", en: "Compiler checks stack `ref`; GC keeps heap objects alive" },
    },
  ],

  extraQuiz: [
    {
      id: "ptr-q2",
      question: {
        bn: "`int x = 10; int *p = &x; *p = 25;` — এই কোডের পর `x` এবং `p`-এর মান কী?",
        en: "After `int x = 10; int *p = &x; *p = 25;`, what happens to `x` and `p`?",
      },
      options: [
        { bn: "`x` হবে 25, এবং `p`-এর ঠিকানা বদলাবে না", en: "`x` becomes 25, and the address in `p` stays unchanged" },
        { bn: "`x` থাকবে 10, এবং `p` হবে 25", en: "`x` stays 10, and `p` becomes 25" },
        { bn: "`x` এবং `p` দুটির ঠিকানাই বদলে যাবে", en: "Both `x` and `p` move to new addresses" },
      ],
      correctIndex: 0,
      explanation: {
        bn: "`*p = 25` ঠিকানা বদলায় না—বরং `p` যে ঠিকানা ধরে রেখেছে, সেই ঘরের ভেতরের মানটি ২৫ করে দেয়।",
        en: "`*p = 25` writes through the pointer into `x`'s bytes without altering the address stored inside `p`.",
      },
    },
    {
      id: "ptr-q3",
      question: {
        bn: "`int* a, b;` ডিক্লারেশনে `b`-এর আসল টাইপ কী?",
        en: "In C, what is the actual type of `b` in `int* a, b;`?",
      },
      options: [
        { bn: "`int*` (পয়েন্টার)", en: "`int*` (pointer)" },
        { bn: "`int` (সাধারণ পূর্ণসংখ্যা)", en: "`int` (plain integer)" },
        { bn: "`int**` (ডাবল পয়েন্টার)", en: "`int**` (double pointer)" },
      ],
      correctIndex: 1,
      explanation: {
        bn: "C গ্রামারে `*` শুধু `a`-এর সাথে বাঁধা থাকে। তাই `b` সাধারণ `int`—এজন্য প্রতি লাইনে একটি পয়েন্টার ডিক্লেয়ার করা ভালো।",
        en: "In C syntax, `*` binds to `a` only, making `b` a plain `int`.",
      },
    },
    {
      id: "ptr-q4",
      question: {
        bn: "Rust-এ কেন `E0499` এরর হয়?",
        en: "Why does Rust emit compiler error `E0499`?",
      },
      options: [
        { bn: "ভ্যারিয়েবলটি `NULL` হওয়ার কারণে", en: "Because a reference was `NULL`" },
        { bn: "একই স্কোপে একই মানের দুটি `&mut` ধার নেওয়ার কারণে", en: "Because two mutable borrows (`&mut`) overlap for the same value" },
        { bn: "ফাইল না পাওয়ার কারণে", en: "Because a module file was missing" },
      ],
      correctIndex: 1,
      explanation: {
        bn: "Rust একসাথে কেবল একটি `&mut` অনুমোদন করে, যাতে aliasing ও data race কম্পাইল টাইমেই নির্মূল হয়।",
        en: "Rust forbids overlapping mutable borrows to prevent aliasing bugs and data races at compile time.",
      },
    },
    {
      id: "ptr-q5",
      question: {
        bn: "বড় একটি `struct` কপি না করে শুধুমাত্র পড়ার জন্য C#-এ কোন কীওয়ার্ড সবচেয়ে উপযুক্ত?",
        en: "In C#, which parameter modifier passes a large `struct` by read-only reference with zero copying?",
      },
      options: [
        { bn: "`in`", en: "`in`" },
        { bn: "`new`", en: "`new`" },
        { bn: "`var`", en: "`var`" },
      ],
      correctIndex: 0,
      explanation: {
        bn: "`in` প্যারামিটার বড় `struct`-কে বাই-রেফারেন্স পাঠায় এবং ফাংশনের ভেতরে তা বদলানো নিষিদ্ধ করে।",
        en: "`in` passes the struct by reference while preventing mutation inside the callee.",
      },
    },
  ],
};
