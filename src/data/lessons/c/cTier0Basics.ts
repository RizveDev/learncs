import type { LessonData } from "@/types/content";

export const C_TIER0_LESSONS: LessonData[] = [
  // =========================================================================
  // LESSON 32: c-setup-gcc-hello-world
  // =========================================================================
  {
    slug: "c-setup-gcc-hello-world",
    stageId: 1,
    order: 32,
    codeMode: "c-only",
    cCurriculumTier: 0,
    title: {
      bn: "C সেটআপ, GCC/Clang পাইপলাইন ও তোমার প্রথম প্রোগ্রাম",
      en: "C Setup, the GCC/Clang Pipeline & Your First Program",
    },
    shortTitle: {
      bn: "GCC পাইপলাইন ও Hello World",
      en: "GCC Pipeline & Hello World",
    },
    summary: {
      bn: "`gcc`/`clang` ইনস্টলেশন, ৪-ধাপের কম্পাইলেশন পাইপলাইন (`-E` → `-S` → `-c` → Link), `-Wall -Wextra -std=c17` ফ্ল্যাগ, `int main(void)`, `#include <stdio.h>`, `printf` ফরম্যাট স্পেসিফায়ার এবং এক্সিট কোড।",
      en: "Set up `gcc`/`clang`, trace the 4-stage compilation pipeline (`-E` → `-S` → `-c` → Link), compile with `-Wall -Wextra -std=c17`, write `int main(void)` with `#include <stdio.h>`, and master `printf` format specifiers and exit codes.",
    },
    readMinutes: 12,
    difficulty: "Beginner",
    prerequisites: [],
    whyItMatters: {
      bn: "অনেকে C শুরু করে IDE-এর শুধু 'Run' বাটনে ক্লিক করে—ফলে `#include` আসলে কী করে, হেডার না থাকলে কেন কম্পাইলার বা লিংকার এরর দেয়, কিংবা কেন ওয়ার্নিং উপেক্ষা করলে প্রোগ্রাম চুপচাপ ভুল ফল দেয় তা বোঝে না। প্রথম দিন থেকেই ৪-ধাপের পাইপলাইন ও `-Wall -Wextra -std=c17` আয়ত্ত করলে Linux, macOS, Windows (MSYS2/WSL) যেকোনো জায়গায় তুমি আত্মবিশ্বাসের সাথে C কোড বিল্ড ও ডিবাগ করতে পারবে।",
      en: "Beginners who only press an IDE's Run button get lost the moment a header fails to link, a warning hides a bug, or a build moves to Linux or CI. Mastering the 4-stage pipeline and strict warning flags (`-Wall -Wextra -std=c17`) on day one gives you total control over how C turns into native machine code.",
    },
    mentalModel: {
      heading: {
        bn: "৪-ধাপের ফ্যাক্টরি পাইপলাইন: টেক্সট ফাইল থেকে সরাসরি CPU মেশিন কোড",
        en: "The 4-Stage Factory Pipeline: From Plain Text to Native Machine Code",
      },
      paragraphs: [
        {
          bn: "Python বা JavaScript-এর মতো C কোনো ইন্টারপ্রেটার চালায় না—আবার Java বা C#-এর মতো ভার্চুয়াল মেশিনও (JVM/CLR) লাগে না। তুমি যখন `gcc -Wall -Wextra -std=c17 hello.c -o hello` চালাও, তখন `gcc` ড্রাইভার আড়ালে পরপর **৪টি আলাদা ধাপ** চালায়: **Preprocess (`-E`) → Compile (`-S`) → Assemble (`-c`) → Link**।",
          en: "Unlike Python (interpreted) or Java/C# (managed runtime), C compiles straight to native CPU instructions. When you run `gcc -Wall -Wextra -std=c17 hello.c -o hello`, the compiler driver orchestrates **four distinct stages**: **Preprocess (`-E`) → Compile (`-S`) → Assemble (`-c`) → Link**.",
        },
        {
          bn: "প্রথম ধাপে **Preprocessor** `#include <stdio.h>` লাইনটির জায়গায় `stdio.h` হেডারের ডিক্লারেশনগুলো বসিয়ে দেয় এবং কমেন্ট মুছে ফেলে। দ্বিতীয় ধাপে **Compiler** সেই C কোডকে অ্যাসেম্বলি (`.s`) কোডে অনুবাদ করে। তৃতীয় ধাপে **Assembler** সেটিকে বাইনারি অবজেক্ট ফাইলে (`.o`) রূপান্তর করে। সবশেষে **Linker** তোমার `.o` ফাইলের সাথে স্ট্যান্ডার্ড C লাইব্রেরির (`libc`) আসল `printf` কোড জুড়ে চূড়ান্ত এক্সিকিউটেবল বানায়।",
          en: "First, the **Preprocessor** expands directives like `#include <stdio.h>` and strips comments. Second, the **Compiler** checks syntax/types and translates C into CPU assembly (`.s`). Third, the **Assembler** emits machine-code bytes into an object file (`.o`). Finally, the **Linker** resolves external symbols like `printf` from `libc` to produce the executable binary.",
        },
        {
          bn: "প্রতিটি হোস্টেড C প্রোগ্রামের যাত্রা শুরু হয় `int main(void)` থেকে এবং শেষ হয় একটি পূর্ণসংখ্যা **এক্সিট কোড** ফিরিয়ে দিয়ে। `return 0;` (বা `<stdlib.h>`-এর `EXIT_SUCCESS`) অপারেটিং সিস্টেমকে জানায় প্রোগ্রামটি সফলভাবে শেষ হয়েছে; শূন্য ছাড়া অন্য যেকোনো সংখ্যা (যেমন `1` বা `EXIT_FAILURE`) ত্রুটি নির্দেশ করে।",
          en: "Every hosted C program starts at `int main(void)` and returns an integer **exit status** to the operating system. Returning `0` (or `EXIT_SUCCESS` from `<stdlib.h>`) signals success; any non-zero value signals failure to shells and scripts.",
        },
      ],
      analogy: {
        bn: "Preprocessor হলো রান্নার আগে সব উপকরণ কেটে টেবিলে সাজানো, Compiler হলো বাংলা রেসিপিকে শেফের শর্টহ্যান্ড নোটে (assembly) রূপান্তর করা, Assembler হলো প্রতিটি পদ আলাদা বক্সে (`.o`) প্যাক করা, আর Linker হলো সব পদ ও সস (`libc`) এক ট্রেতে সাজিয়ে ডেলিভারি (`./hello`) প্রস্তুত করা!",
        en: "The Preprocessor gathers and pastes every ingredient (`#include`), the Compiler translates the recipe into assembly steps, the Assembler packs each module into an object box (`.o`), and the Linker wires your boxes to the standard library (`libc`) so the OS can launch the final binary.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: নিচের C প্রোগ্রামটি চালালে টার্মিনালে কী প্রিন্ট হবে, এবং চালানোর পর শেল-এ `echo $?` দিলে কী সংখ্যা দেখাবে?\n```c\n#include <stdio.h>\nint main(void) {\n    printf(\"Dec=%d, Hex=%x\\n\", 26, 26);\n    return 0;\n}\n```",
        en: "Predict first: what prints to stdout, and what does `echo $?` report right after running this program?\n```c\n#include <stdio.h>\nint main(void) {\n    printf(\"Dec=%d, Hex=%x\\n\", 26, 26);\n    return 0;\n}\n```",
      },
      answer: {
        bn: "আউটপুট হবে `Dec=26, Hex=1a` (কারণ দশমিক ২৬ হেক্সাডেসিমেলে `1a`: `1*16 + 10`)। আর `main` যেহেতু `0` রিটার্ন করেছে, তাই `echo $?` দেখাবে **`0`** (সফল সমাপ্তি)।",
        en: "It prints `Dec=26, Hex=1a` (since `26 = 1*16 + 10` in base 16), and `echo $?` prints **`0`**, confirming successful termination.",
      },
    },
    visualizerId: "byte-memory",
    visualizerIntro: {
      bn: "কম্পাইল ও লিংক হয়ে গেলে তোমার C প্রোগ্রাম ও প্রতিটি অক্ষর RAM-এ নিখুঁত বাইট হিসেবেই অবস্থান করে। নিচের বাইট ও মেমোরি অ্যাড্রেস ভিজ্যুয়ালাইজারে দেখে নাও কম্পিউটার ডেটাকে কীভাবে সাজায়।",
      en: "Once compiled and linked, your C program and every character it prints live as raw bytes at memory addresses. Explore how bytes map to addresses below.",
    },
    codeExample: {
      title: {
        bn: "সম্পূর্ণ C17 Hello World + `printf` ফরম্যাট স্পেসিফায়ার ও এক্সিট কোড",
        en: "Complete C17 Hello World with `printf` Format Specifiers & Exit Code",
      },
      description: {
        bn: "নিচের কোডটি `hello.c` নামে সেভ করে `-Wall -Wextra -std=c17` দিয়ে কম্পাইল ও রান করো। কোনো ওয়ার্নিং ছাড়াই এক্সিকিউটেবল তৈরি হবে।",
        en: "Save as `hello.c` and compile with `-Wall -Wextra -std=c17`. It builds with zero warnings and demonstrates common `printf` specifiers.",
      },
      c: {
        code: `#include <stdio.h>
#include <stdlib.h>

/* First C17 program:
   Demonstrates #include, int main(void), printf specifiers, and EXIT_SUCCESS.
*/
int main(void) {
    const char *track = "C17 Systems";
    int stage = 0;
    double pi_approx = 3.14159;

    printf("=== Welcome to %s ===\\n", track);
    printf("Tier: %d | Hex: 0x%x | Char: %c\\n", stage, 255, 'C');
    printf("Pi (2 decimals): %.2f | Progress: 100%%\\n", pi_approx);

    return EXIT_SUCCESS;
}`,
        note: {
          bn: "`-Wall -Wextra` ফ্ল্যাগগুলো ফরম্যাট স্পেসিফায়ার ভুল, অব্যবহৃত ভ্যারিয়েবল ও অস্পষ্ট কোড শুরুতেই ধরে দেয়; `-std=c17` আধুনিক C17 স্ট্যান্ডার্ড নিশ্চিত করে।",
          en: "`-Wall -Wextra` enables essential compiler warnings (like mismatched `printf` specifiers), and `-std=c17` pins the ISO C17 standard.",
        },
        runCmd: "gcc -Wall -Wextra -std=c17 hello.c -o hello && ./hello",
      },
      rust: {
        code: `// C-only foundation lesson.
// Equivalent Rust uses cargo run and println!() inside fn main().`,
        note: {
          bn: "এই লেসনটি সম্পূর্ণ C-কেন্দ্রিক। উপরের C ট্যাবটি অনুসরণ করো।",
          en: "This lesson focuses exclusively on C.",
        },
        runCmd: "gcc -Wall -Wextra -std=c17 hello.c -o hello && ./hello",
      },
      csharp: {
        code: `// C-only foundation lesson.
// Equivalent C# uses dotnet run and Console.WriteLine().`,
        note: {
          bn: "এই লেসনটি সম্পূর্ণ C-কেন্দ্রিক। উপরের C ট্যাবটি অনুসরণ করো।",
          en: "This lesson focuses exclusively on C.",
        },
        runCmd: "gcc -Wall -Wextra -std=c17 hello.c -o hello && ./hello",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "৪-ধাপের বিল্ড পাইপলাইন", en: "The 4-Stage Build Pipeline" },
        detail: {
          bn: "`-E` প্রিপ্রসেস করে, `-S` অ্যাসেম্বলি বানায়, `-c` অবজেক্ট ফাইল (`.o`) বানায়, এবং সবশেষে লিংকার এক্সিকিউটেবল তৈরি করে।",
          en: "`-E` preprocesses, `-S` compiles to assembly, `-c` assembles to `.o`, and the linker produces the executable binary.",
        },
      },
      {
        title: { bn: "সবসময় `-Wall -Wextra -std=c17` চালু রাখো", en: "Always Compile with `-Wall -Wextra -std=c17`" },
        detail: {
          bn: "ডিফল্ট `gcc file.c` অনেক মারাত্মক বাগ চুপচাপ মেনে নেয়। ওয়ার্নিং চালু রাখা C প্রোগ্রামিংয়ের প্রথম নিরাপত্তা ঢাল।",
          en: "Plain `gcc file.c` silently accepts dangerous mistakes. Turning on `-Wall -Wextra -std=c17` is your first line of defense.",
        },
      },
      {
        title: { bn: "`int main(void)` ও এক্সিট কোড", en: "`int main(void)` & Exit Status" },
        detail: {
          bn: "C17-এ কোনো আর্গুমেন্ট না নিলে `int main(void)` লেখো এবং সফল হলে `0` (`EXIT_SUCCESS`) রিটার্ন করো।",
          en: "Write `int main(void)` when taking no arguments, and return `0` (`EXIT_SUCCESS`) to report success to the OS.",
        },
      },
      {
        title: { bn: "`printf` স্পেসিফায়ার হুবহু মিলতে হবে", en: "`printf` Specifiers Must Match Types" },
        detail: {
          bn: "`%d` (`int`), `%f` (`double`), `%c` (`char`), `%s` (C string), `%%` (আক্ষরিক `%`)—ভুল স্পেসিফায়ার দিলে Undefined Behavior ঘটে।",
          en: "`%d` (`int`), `%f` (`double`), `%c` (`char`), `%s` (string), `%%` (literal `%`)—mismatches cause Undefined Behavior.",
        },
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "c-t0-l1-q1",
        question: {
          bn: "`gcc` দিয়ে শুধু প্রিপ্রসেসিং ধাপটি (`#include` ও `#define` এক্সপ্যান্ড করা) চালিয়ে থেমে যেতে কোন ফ্ল্যাগ ব্যবহার করা হয়?",
          en: "Which `gcc` flag runs only the preprocessing stage (expanding `#include` and `#define`) and stops?",
        },
        options: [
          { bn: "`-o`", en: "`-o`" },
          { bn: "`-S`", en: "`-S`" },
          { bn: "`-c`", en: "`-c`" },
          { bn: "`-E`", en: "`-E`" },
        ],
        correctIndex: 3,
        explanation: {
          bn: "`-E` প্রিপ্রসেসরের পর থেমে এক্সপ্যান্ডেড C সোর্স দেখায়। `-S` অ্যাসেম্বলি তৈরি করে, `-c` অবজেক্ট ফাইল (`.o`) তৈরি করে, আর `-o` আউটপুট ফাইলের নাম নির্ধারণ করে।",
          en: "`-E` stops after preprocessing. `-S` emits assembly, `-c` emits an object file (`.o`), and `-o` sets the output filename.",
        },
      },
      {
        id: "c-t0-l1-q2",
        question: {
          bn: "`gcc -c app.c` এবং `gcc app.c -o app` কমান্ড দুটির মূল পার্থক্য কী?",
          en: "What is the key difference between `gcc -c app.c` and `gcc app.c -o app`?",
        },
        options: [
          { bn: "`-c` কোডকে সরাসরি রান করে, লিংক করে না", en: "`-c` executes the code immediately without compiling" },
          { bn: "`-c` সব কম্পাইলার ওয়ার্নিং বন্ধ করে দেয়", en: "`-c` disables all compiler warnings" },
          { bn: "`-c` অ্যাসেম্বলি ধাপের পর থেমে `app.o` অবজেক্ট ফাইল বানায় কিন্তু লিংক করে না", en: "`-c` stops after assembling to produce `app.o` without running the linker" },
          { bn: "`-c` শুধু Windows-এ কাজ করে", en: "`-c` only works on Windows" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "`-c` প্রিপ্রসেস, কম্পাইল ও অ্যাসেম্বল করে `.o` অবজেক্ট ফাইল তৈরি করে—মাল্টি-ফাইল প্রজেক্টে প্রতিটি `.c` ফাইল আলাদাভাবে কম্পাইল করে শেষে একসাথে লিংক করতে এটি ব্যবহৃত হয়।",
          en: "`-c` produces a relocatable object file (`.o`) without invoking the linker, which is essential for multi-file builds.",
        },
      },
      {
        id: "c-t0-l1-q3",
        question: {
          bn: "C17 স্ট্যান্ডার্ডে কোনো কমান্ড-লাইন আর্গুমেন্ট না নিলে `int main()`-এর চেয়ে `int main(void)` লেখা ভালো কেন?",
          en: "In C17, why is `int main(void)` preferred over `int main()` when taking no parameters?",
        },
        options: [
          { bn: "`int main()` কম্পাইল এরর দেয়", en: "`int main()` is a syntax error in C17" },
          { bn: "`int main(void)` লিখলে `#include <stdio.h>` লাগে না", en: "`int main(void)` removes the need for `#include <stdio.h>`" },
          { bn: "`void` লিখলে প্রোগ্রাম ২ গুণ দ্রুত চলে", en: "Adding `void` makes the binary twice as fast" },
          { bn: "`int main(void)` স্পষ্টভাবে বলে দেয় ফাংশনটি ০টি আর্গুমেন্ট নেয়, যেখানে C17-এ `int main()` আর্গুমেন্ট তালিকা অনির্দিষ্ট রাখে", en: "`int main(void)` explicitly declares zero parameters, whereas in C17 `int main()` leaves the parameter list unspecified" },
        ],
        correctIndex: 3,
        explanation: {
          bn: "C17-এ ফাংশনের খালি `()` মানে 'অনির্দিষ্ট সংখ্যক আর্গুমেন্ট', কিন্তু `(void)` স্পষ্টভাবে ঘোষণা করে কোনো আর্গুমেন্ট গ্রহণ করা হবে না। (C23-এ `()`-কেও `void` ধরা হয়েছে, তবু `(void)` সর্বত্র পরিষ্কার ও নিরাপদ।)",
          en: "In C17, empty `()` means an unspecified parameter list, while `(void)` explicitly forbids arguments (K. N. King & Modern C best practice).",
        },
      },
      {
        id: "c-t0-l1-q4",
        question: {
          bn: "`main` ফাংশন থেকে `return 0;` করলে অপারেটিং সিস্টেম কী বুঝতে পারে?",
          en: "What does returning `0` from `main` communicate to the operating system?",
        },
        options: [
          { bn: "প্রোগ্রামটি কোনো ত্রুটি ছাড়াই সফলভাবে শেষ হয়েছে (`EXIT_SUCCESS`)", en: "The program terminated successfully (`EXIT_SUCCESS`)" },
          { bn: "প্রোগ্রামটি ক্র্যাশ করেছে", en: "The program crashed" },
          { bn: "প্রোগ্রামটি ০ বাইট RAM ব্যবহার করেছে", en: "The program used zero bytes of RAM" },
          { bn: "কনসোলে `0` প্রিন্ট করতে হবে", en: "The terminal must print `0`" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "POSIX ও Windows উভয় শেল-এ এক্সিট কোড `0` মানে সফল সমাপ্তি; নন-জিরো কোড (যেমন `1`) ব্যর্থতা বোঝায়, যা `&&` চেইনিং বা CI স্ক্রিপ্ট ব্যবহার করে।",
          en: "Exit status `0` signals success to shells and scripts (allowing `&&` chaining to continue); non-zero signals an error.",
        },
      },
      {
        id: "c-t0-l1-q5",
        question: {
          bn: "`printf(\"Price: %d\\n\", 19.99);` কোডটি `-Wall` দিয়ে কম্পাইল করলে কী হয়?",
          en: "What happens when `printf(\"Price: %d\\n\", 19.99);` is compiled with `-Wall`?",
        },
        options: [
          { bn: "এটি নিরাপদে `19` প্রিন্ট করে কোনো ওয়ার্নিং ছাড়াই", en: "It safely truncates and prints `19` with no warning" },
          { bn: "কম্পাইলার `-Wformat` ওয়ার্নিং দেয়, কারণ `%d` চায় `int` কিন্তু দেওয়া হয়েছে `double`—এটি রানটাইমে Undefined Behavior", en: "The compiler emits a `-Wformat` warning because `%d` expects `int` but received `double`, which is Undefined Behavior at runtime" },
          { bn: "`printf` স্বয়ংক্রিয়ভাবে `double`-কে `int`-এ কাস্ট করে নেয়", en: "`printf` automatically casts `double` to `int`" },
          { bn: "এটি শুধু `%f` প্রিন্ট করে", en: "It prints literal `%f`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`printf` একটি variadic ফাংশন—সে ফরম্যাট স্ট্রিংয়ের উপর অন্ধভাবে বিশ্বাস করে। `%d` দিয়ে `double` পড়তে গেলে ভুল রেজিস্টার/বাইট পড়া হয়, যা Undefined Behavior; `-Wall` এই বাগ কম্পাইলের আগেই ধরে ফেলে।",
          en: "`printf` trusts the format string blindly. Passing a `double` to `%d` reads the wrong representation/register—Undefined Behavior that `-Wall` catches immediately.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Beej's Guide to C Programming (v1.1.2) — Ch. 1–2: Foreword & Hello, World!",
        author: "Brian 'Beej' Hall",
        section: { bn: "GCC/Clang কম্পাইল করা এবং প্রথম C প্রোগ্রাম (পৃ. ১–১০; PDF পৃ. ১১–২০)", en: "Compiling with GCC/Clang and dissecting Hello World (pp. 1–10; PDF pp. 11–20)" },
        isFree: true,
        url: "https://beej.us/guide/bgc/html/split/hello-world.html",
      },
      {
        title: "W3Schools — C Get Started & Output",
        author: "W3Schools",
        section: { bn: "C সিনট্যাক্স, `printf` ও নতুন লাইন (`\\n`)", en: "Quick reference for C syntax, `printf`, and newlines" },
        isFree: true,
        url: "https://www.w3schools.com/c/c_getstarted.php",
      },
      {
        title: "GCC Online Documentation — Warning Options (`-Wall -Wextra`)",
        author: "GNU Project",
        section: { bn: "অফিশিয়াল কম্পাইলার ওয়ার্নিং ফ্ল্যাগ ডকুমেন্টেশন", en: "Official reference for `-Wall`, `-Wextra`, and `-Wformat`" },
        isFree: true,
        url: "https://gcc.gnu.org/onlinedocs/gcc/Warning-Options.html",
      },
      {
        title: "C Programming: A Modern Approach (2nd Ed.)",
        author: "K. N. King",
        section: { bn: "Ch. 1–2: C Fundamentals, Compiling, and Linking", en: "Ch. 1–2: C Fundamentals, Compiling, and Linking" },
        isFree: false,
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "প্রথম C কোডের আগে ৫টি মূল শব্দ",
          en: "Five Core Terms Before Your First C Build",
        },
        intro: {
          bn: "C কম্পাইলারের এরর মেসেজ আর বইয়ের ব্যাখ্যা বুঝতে এই ৫টি শব্দ পরিষ্কারভাবে জানা দরকার।",
          en: "Lock in these five terms now—they appear in almost every compiler diagnostic and C textbook.",
        },
        terms: [
          {
            term: "Preprocessor",
            meaning: {
              bn: "কম্পাইলের আগে `#` দিয়ে শুরু লাইনগুলো (`#include`, `#define`) প্রক্রিয়া করে এবং কমেন্ট সরিয়ে দেয়।",
              en: "The text-processing pass before compilation that expands `#include` / `#define` directives and strips comments.",
            },
          },
          {
            term: "Translation Unit",
            meaning: {
              bn: "প্রিপ্রসেসিং শেষ হওয়ার পর একটি `.c` ফাইল ও তার যুক্ত হওয়া সব হেডারের সম্মিলিত পূর্ণ সোর্স কোড।",
              en: "A single `.c` file after all `#include` headers and macros have been expanded into one stream of C code.",
            },
          },
          {
            term: "Object File (.o)",
            meaning: {
              bn: "অ্যাসেম্বলারের তৈরি মেশিন কোড ফাইল, যেখানে অন্য ফাইল বা লাইব্রেরির (`printf`) ঠিকানা এখনো লিংক করা বাকি থাকে।",
              en: "Compiled machine code for one translation unit whose external references (like `printf`) are not yet linked.",
            },
          },
          {
            term: "Linker",
            meaning: {
              bn: "একাধিক `.o` ফাইল ও সিস্টেম লাইব্রেরি (`libc`) জোড়া লাগিয়ে চূড়ান্ত এক্সিকিউটেবল প্রোগ্রাম বানায়।",
              en: "Combines object files and libraries (`libc`) to resolve all symbols into a runnable executable.",
            },
          },
          {
            term: "Exit Status",
            meaning: {
              bn: "`main` থেকে ফেরত পাঠানো পূর্ণসংখ্যা (`0` মানে সফল, নন-জিরো মানে ব্যর্থতা), যা অপারেটিং সিস্টেম ও শেল পড়তে পারে।",
              en: "The integer returned from `main` to the OS (`0` for success, non-zero for failure).",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "প্রথম চেষ্টা: ফরম্যাট স্পেসিফায়ার অমিল ও `\\n` ভুলে যাওয়া",
          en: "First Attempt: Mismatched Format Specifier & Missing Newlines",
        },
        intro: {
          bn: "ডিফল্ট `gcc` দিয়ে ওয়ার্নিং ছাড়া বিল্ড করলে নিচের কোডটি কম্পাইল হয়ে যেতে পারে—কিন্তু আউটপুট দেখে চোখ কপালে উঠবে!",
          en: "Without warning flags, this code may compile into an executable—yet its output prints garbage and mashes lines together.",
        },
        lang: "c",
        code: `#include <stdio.h>

int main(void) {
    double ratio = 3.5;
    printf("Ratio: %d", ratio);
    printf("Done");
    return 0;
}`,
        output: `Ratio: -1717986918Done`,
        whyItFailed: [
          {
            bn: "`ratio` হলো `double`, কিন্তু `%d` আশা করে `int`। `printf` ভুল মেমোরি/রেজিস্টার থেকে বিট পড়ে আবর্জনা সংখ্যা (`-1717986918` বা যেকোনো মান) প্রিন্ট করেছে!",
            en: "`ratio` is a `double`, but `%d` expects an `int`. Reading the wrong representation triggers Undefined Behavior and prints garbage.",
          },
          {
            bn: "`printf` নিজে থেকে নতুন লাইন যোগ করে না—`\\n` না থাকায় `Done` শব্দটি সংখ্যার গায়ে লেগে গেছে।",
            en: "`printf` never appends a newline automatically, so `Done` collides directly with the previous output.",
          },
          {
            bn: "`gcc -Wall -Wextra -std=c17` ব্যবহার করলে কম্পাইলার রান করার আগেই `format '%d' expects argument of type 'int', but argument 2 has type 'double'` বলে সতর্ক করে দিত।",
            en: "Compiling with `-Wall -Wextra -std=c17` catches the format mismatch before the program ever runs.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: কম্পাইলার যাচাই ও ন্যূনতম `int main(void)`",
            en: "Step 1: Verify Your Compiler and Run Minimal `int main(void)`",
          },
          explain: {
            bn: "টার্মিনালে `gcc --version` বা `clang --version` চালিয়ে কম্পাইলার আছে কি না দেখো (Windows-এ MSYS2 UCRT64 বা WSL Ubuntu ব্যবহার করো)। তারপর নিচের ন্যূনতম প্রোগ্রামটি বিল্ড করো।",
            en: "Check `gcc --version` or `clang --version` in your terminal (on Windows, use MSYS2 UCRT64 or WSL), then build the minimal program below.",
          },
          lang: "c",
          code: `/* Compile: gcc -Wall -Wextra -std=c17 step1.c -o step1 */
#include <stdio.h>

int main(void) {
    printf("Hello, C17!\\n");
    return 0;
}`,
          output: `Hello, C17!`,
          breakdown: [
            {
              bn: "`#include <stdio.h>` কম্পাইলারকে `printf` ফাংশনের সিগনেচার (প্রোটোটাইপ) জানিয়ে দেয়।",
              en: "`#include <stdio.h>` supplies the declaration (prototype) of `printf` so the compiler can type-check calls.",
            },
            {
              bn: "`-o step1` না দিলে GCC ডিফল্টভাবে `a.out` (Linux/macOS) বা `a.exe` (Windows) নামে ফাইল বানায়।",
              en: "Omitting `-o step1` causes GCC to emit `a.out` (Unix) or `a.exe` (Windows).",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: ৪-ধাপের কম্পাইলেশন পাইপলাইন হাতে-কলমে দেখো",
            en: "Step 2: Run Each Stage of the 4-Stage Pipeline Manually",
          },
          explain: {
            bn: "একবার নিজেই `-E`, `-S`, `-c` এবং লিংকিং আলাদাভাবে চালিয়ে দেখো প্রতিটি ধাপ কী ফাইল তৈরি করে।",
            en: "Run `-E`, `-S`, `-c`, and linking one step at a time to see the exact intermediate artifacts GCC creates.",
          },
          lang: "c",
          code: `/* Run these 4 commands in your terminal on step1.c:
 * 1) Preprocess: gcc -E step1.c -o step1.i
 * 2) Compile:    gcc -S -std=c17 step1.i -o step1.s
 * 3) Assemble:   gcc -c step1.s -o step1.o
 * 4) Link:       gcc step1.o -o step1 && ./step1
 */
#include <stdio.h>

int main(void) {
    printf("4 stages -> 1 native binary\\n");
    return 0;
}`,
          output: `4 stages -> 1 native binary`,
          breakdown: [
            {
              bn: "`step1.i` খুললে দেখবে মাত্র ৬ লাইনের ফাইল `stdio.h` যুক্ত হয়ে কয়েকশ লাইনের প্রিপ্রসেসড C কোডে পরিণত হয়েছে!",
              en: "Opening `step1.i` reveals hundreds of lines pasted in from `<stdio.h>` before your `main` function.",
            },
            {
              bn: "`step1.s` হলো পড়াযোগ্য CPU অ্যাসেম্বলি, আর `step1.o` হলো বাইনারি মেশিন কোড (লিংকের আগে সরাসরি চালানো যায় না)।",
              en: "`step1.s` is human-readable assembly; `step1.o` is binary machine code awaiting linking against `libc`.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: `printf` ফরম্যাট স্পেসিফায়ার ও প্রস্থ (Width/Precision)",
            en: "Step 3: Master `printf` Format Specifiers, Width & Precision",
          },
          explain: {
            bn: "টেবিলের মতো পরিষ্কার CLI আউটপুট বানাতে `%s`, `%d`, `%.2f`, `%x` এবং প্রস্থ স্পেসিফায়ার (`%-8s`, `%6.2f`) দারুণ কাজের।",
            en: "Combine `%s`, `%d`, `%.2f`, `%x`, and width specifiers (`%-8s`, `%6.2f`) for crisp aligned terminal output.",
          },
          lang: "c",
          code: `#include <stdio.h>

int main(void) {
    printf("%-8s | %5s | %6s\\n", "Item", "Qty", "Price");
    printf("%-8s | %5d | %6.2f\\n", "Coffee", 2, 4.50);
    printf("%-8s | %5d | %6.2f\\n", "Book", 1, 39.95);
    return 0;
}`,
          output: `Item     |   Qty |  Price
Coffee   |     2 |   4.50
Book     |     1 |  39.95`,
          breakdown: [
            {
              bn: "`%-8s` মানে স্ট্রিংটি বামদিকে অ্যালাইন (`-`) করে কমপক্ষে ৮ অক্ষর জায়গা নেবে।",
              en: "`%-8s` left-aligns (`-`) a string inside a minimum field width of 8 characters.",
            },
            {
              bn: "`%6.2f` মানে মোট কমপক্ষে ৬ অক্ষর জায়গায় দশমিকের পর ঠিক ২ ঘর (`.2`) দেখাবে।",
              en: "`%6.2f` right-aligns a floating-point number in 6 columns with exactly 2 digits after the decimal point.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: এক্সিট কোড (`EXIT_SUCCESS` / `EXIT_FAILURE`) ও স্ট্রিক্ট ফ্ল্যাগ",
            en: "Step 4: Return Clean Exit Codes & Enforce Strict Flags",
          },
          explain: {
            bn: "`<stdlib.h>`-এর `EXIT_SUCCESS` (0) ও `EXIT_FAILURE` (সাধারণত 1) ব্যবহার করলে কোড পড়েই উদ্দেশ্য বোঝা যায়, আর `fprintf(stderr, ...)` এরর বার্তা আলাদা স্ট্রিমে পাঠায়।",
            en: "Use `EXIT_SUCCESS` and `EXIT_FAILURE` from `<stdlib.h>` for readability, and send error messages to `stderr` via `fprintf`.",
          },
          lang: "c",
          code: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int ready = 1;
    if (!ready) {
        fprintf(stderr, "Error: subsystem not ready\\n");
        return EXIT_FAILURE;
    }
    printf("Status: OK (exit code %d)\\n", EXIT_SUCCESS);
    return EXIT_SUCCESS;
}`,
          output: `Status: OK (exit code 0)`,
          breakdown: [
            {
              bn: "আউটপুট রিডাইরেক্ট (`./app > out.txt`) করলেও `stderr`-এ লেখা এরর মেসেজ টার্মিনালে দৃশ্যমান থাকে।",
              en: "Writing errors to `stderr` ensures diagnostics remain visible even when `stdout` is redirected to a file.",
            },
            {
              bn: "শেখার সময় `-Wall -Wextra -Wpedantic -std=c17` ব্যবহার করলে নন-স্ট্যান্ডার্ড এক্সটেনশনও ধরা পড়ে।",
              en: "Adding `-Wpedantic` alongside `-Wall -Wextra -std=c17` flags non-standard compiler extensions early.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "সতর্কতা: C-এর প্রথম দিনের ৪টি বিশেষ চিহ্ন",
          en: "Watch Out: Four Special Symbols on Day One of C",
        },
        items: [
          {
            symbol: "#include <stdio.h>",
            context: { bn: "কোণাকৃতি বন্ধনী `<...>` বনাম `\"...\"`", en: "Angle brackets `<...>` vs quotes `\"...\"`" },
            meaning: {
              bn: "`<stdio.h>` সিস্টেম স্ট্যান্ডার্ড হেডার খোঁজে; নিজের বানানো লোকাল হেডারের জন্য `\"myheader.h\"` ব্যবহৃত হয়। শেষে সেমিকোলন (`;`) বসে না!",
              en: "`<...>` searches system include paths; `\"...\"` searches your local project directory first. Never add a trailing `;`.",
            },
          },
          {
            symbol: "%d / %.2f / %s",
            context: { bn: "`printf` ফরম্যাট স্পেসিফায়ার", en: "`printf` format specifiers" },
            meaning: {
              bn: "`%` দিয়ে শুরু প্রতিটি স্পেসিফায়ারের জন্য ঠিক সেই টাইপের একটি আর্গুমেন্ট ডানে দিতে হয়। আক্ষরিক `%` ছাপতে `%%` লিখতে হয়।",
              en: "Each `%` placeholder consumes one argument of that exact type. Write `%%` to print a literal percent sign.",
            },
          },
          {
            symbol: "\\n",
            context: { bn: "এস্কেপ সিকোয়েন্স", en: "Escape sequence" },
            meaning: {
              bn: "নিউলাইন ক্যারেক্টার। লাইন বাফার্ড `stdout` সাধারণত `\\n` পেলে বাফার ফ্লাশ করে স্ক্রিনে দেখায়।",
              en: "Newline character. Line-buffered `stdout` typically flushes output to the terminal upon seeing `\\n`.",
            },
          },
          {
            symbol: "return 0;",
            context: { bn: "`main` ফাংশনের শেষে", en: "End of `main`" },
            meaning: {
              bn: "অপারেটিং সিস্টেমকে `0` এক্সিট কোড পাঠিয়ে সফল সমাপ্তি জানায়।",
              en: "Returns exit status `0` to the parent shell/OS indicating successful execution.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "int main(void)",
          type: "function (void) -> int",
          value: "program entry point",
          explanation: {
            bn: "হোস্টেড C প্রোগ্রামের মানসম্মত এন্ট্রি পয়েন্ট; কোনো আর্গুমেন্ট নেয় না এবং OS-এ একটি `int` ফেরত দেয়।",
            en: "Standard hosted C entry point taking zero parameters and returning an `int` status code.",
          },
        },
        {
          expr: "printf(\"Hi %d\\n\", 7)",
          type: "int",
          value: "5 (chars printed)",
          explanation: {
            bn: "`printf` শুধু প্রিন্টই করে না—কতটি ক্যারেক্টার সফলভাবে লেখা হলো তার সংখ্যাও (`int`) রিটার্ন করে (ব্যর্থ হলে ঋণাত্মক)।",
            en: "`printf` returns the number of characters written (`H`, `i`, ` `, `7`, `\\n` = 5), or a negative value on I/O error.",
          },
        },
        {
          expr: "gcc -Wall -Wextra -std=c17 a.c -o a",
          type: "shell command",
          value: "native binary ./a",
          explanation: {
            bn: "C17 স্ট্যান্ডার্ড ও শক্তিশালী ওয়ার্নিংসহ ৪ ধাপ চালিয়ে `./a` এক্সিকিউটেবল বানায়।",
            en: "Runs all four pipeline stages under ISO C17 with high warning sensitivity to build `./a`.",
          },
        },
        {
          expr: "EXIT_SUCCESS",
          type: "int macro (<stdlib.h>)",
          value: "0",
          explanation: {
            bn: "পোর্টেবল স্ট্যান্ডার্ড ম্যাক্রো যা সফল প্রোগ্রাম সমাপ্তি বোঝাতে `0`-এ এক্সপ্যান্ড হয়।",
            en: "Portable standard macro from `<stdlib.h>` representing successful termination.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "কীভাবে `hello.c` থেকে একটি নেটিভ এক্সিকিউটেবল তৈরি হয়?",
        en: "How `hello.c` Transforms Into a Native Executable",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: `#include <stdio.h>` ভুলে যাওয়া → অঘোষিত ফাংশন এরর",
            en: "Trap 1: Forgetting `#include <stdio.h>` → Undeclared `printf`",
          },
          severity: "compile-error",
          lang: "c",
          incorrectCode: `int main(void) {
    printf("Hello!\\n");
    return 0;
}`,
          errorOutput: `hello.c:2:5: warning: implicit declaration of function 'printf' [-Wimplicit-function-declaration]
hello.c:2:5: note: include '<stdio.h>' or provide a declaration of 'printf'`,
          correctCode: `#include <stdio.h>

int main(void) {
    printf("Hello!\\n");
    return 0;
}`,
          explanation: {
            bn: "হেডার ছাড়া কম্পাইলার `printf`-এর প্যারামিটার টাইপ জানে না (আধুনিক GCC 14+ ও Clang-এ এটি সরাসরি কম্পাইল এরর!)। যে স্ট্যান্ডার্ড ফাংশন ব্যবহার করবে, তার হেডার সবসময় উপরে `#include` করো।",
            en: "Without `<stdio.h>`, the compiler cannot verify `printf` arguments (and modern GCC 14+/Clang reject implicit declarations as hard errors).",
          },
        },
        {
          title: {
            bn: "Trap 2: `%s`-এর জায়গায় সংখ্যা (`int`) পাঠানো → রানটাইম Segfault!",
            en: "Trap 2: Passing an `int` to `%s` → Instant Segfault",
          },
          severity: "crash",
          lang: "c",
          incorrectCode: `#include <stdio.h>

int main(void) {
    printf("Code: %s\\n", 42);
    return 0;
}`,
          errorOutput: `warning: format '%s' expects argument of type 'char *', but argument 2 has type 'int' [-Wformat=]
Segmentation fault (core dumped)`,
          correctCode: `#include <stdio.h>

int main(void) {
    printf("Code: %d\\n", 42);
    return 0;
}`,
          explanation: {
            bn: "`%s` সংখ্যা `42`-কে একটি মেমোরি ঠিকানা (`0x2a`) ভেবে সেখান থেকে অক্ষর পড়তে যায়—OS সাথে সাথে প্রোগ্রামটি ক্র্যাশ (`SIGSEGV`) করিয়ে দেয়!",
            en: "`%s` treats `42` as memory address `0x2a` and tries to dereference it, triggering an immediate segmentation fault.",
          },
        },
        {
          title: {
            bn: "Trap 3: ফাংশন ডিক্লেয়ার আছে কিন্তু ডেফিনিশন নেই → লিংকার এরর (`undefined reference`)",
            en: "Trap 3: Declared Function Never Defined → Linker Error",
          },
          severity: "compile-error",
          lang: "c",
          incorrectCode: `#include <stdio.h>

void print_banner(void); /* declared, never defined */

int main(void) {
    print_banner();
    return 0;
}`,
          errorOutput: `/usr/bin/ld: /tmp/ccXYZ.o: in function 'main':
app.c:(.text+0x9): undefined reference to 'print_banner'
collect2: error: ld returned 1 exit status`,
          correctCode: `#include <stdio.h>

void print_banner(void) {
    printf("=== Banner ===\\n");
}

int main(void) {
    print_banner();
    return 0;
}`,
          explanation: {
            bn: "কম্পাইলার শুধু প্রোটোটাইপ দেখেই `.o` বানিয়ে ফেলে, কিন্তু ধাপ ৪-এ লিংকার (`ld`) `print_banner`-এর আসল মেশিন কোড খুঁজে না পেয়ে `undefined reference` এরর দেয়।",
            en: "Compilation succeeds because a prototype exists, but stage 4 (the linker `ld`) fails with `undefined reference` when the actual function body is missing.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "পর্দার আড়ালে: ডায়নামিক লিংকিং (`libc`), GCC বনাম Clang এবং `-Werror`",
          en: "Under the Hood: Dynamic Linking (`libc`), GCC vs Clang & `-Werror`",
        },
        intro: {
          bn: "তোমার তৈরি ছোট্ট `hello` বাইনারিটি আসলে একা চলে না—কীভাবে এটি অপারেটিং সিস্টেমের `libc`-এর সাথে যুক্ত থাকে তা জেনে রাখো।",
          en: "Even a tiny `hello` binary relies on the system C library (`libc`). Understanding how linking and compiler flags work saves hours later.",
        },
        blocks: [
          {
            title: {
              bn: "১. `libc` ও ডায়নামিক লিংকিং বনাম `-static`",
              en: "1. Dynamic Linking (`libc`) vs `-static`",
            },
            body: {
              bn: "ডিফল্টভাবে GCC তোমার এক্সিকিউটেবলকে `libc.so` (Linux) বা UCRT (Windows)-এর সাথে ডায়নামিকভাবে লিংক করে—তাই ফাইলটি মাত্র ~16 KB হয়। `ldd ./hello` (Linux) বা `otool -L ./hello` (macOS) চালালে দেখা যায় কোন শেয়ার্ড লাইব্রেরিগুলো লোড হচ্ছে। `-static` দিলে পুরো `libc` বাইনারির ভেতর ঢুকে ফাইলটি বড় হয়ে যায়।",
              en: "By default, GCC dynamically links against the system `libc`, keeping `./hello` tiny (~16 KB). Inspect shared dependencies with `ldd ./hello` (Linux) or `otool -L ./hello` (macOS). Linking with `-static` bundles `libc` inside the binary.",
            },
          },
          {
            title: {
              bn: "২. প্রফেশনাল ডেভেলপমেন্ট ফ্ল্যাগ সেট",
              en: "2. The Professional Development Flag Set",
            },
            body: {
              bn: "শেখা ও প্রোডাকশন বিল্ডে নিচের ফ্ল্যাগগুলো অভ্যাস করে ফেলো: `-Wall -Wextra` ওয়ার্নিং দেয়, `-g` ডিবাগার (GDB/LLDB) ও স্যানিটাইজারের জন্য লাইন নম্বর যোগ করে, আর `-O2` প্রোডাকশন অপ্টিমাইজেশন চালু করে।",
              en: "Make these flags muscle memory: `-Wall -Wextra` catches bugs, `-g` embeds debug line info for GDB/ASan, and `-O2` enables production optimizations.",
            },
            lang: "c",
            code: `/* Everyday C17 build commands:
 * Debug build:   gcc -Wall -Wextra -Wpedantic -std=c17 -g app.c -o app
 * Release build: gcc -Wall -Wextra -std=c17 -O2 app.c -o app
 * Strict CI:     gcc -Wall -Wextra -Werror -std=c17 app.c -o app
 */`,
          },
          {
            title: {
              bn: "৩. `printf` ও `%p` এজ কেস (Beej Ch. 15, পৃ. ১০৮)",
              en: "3. `printf` Edge Case: `%p` Expects `(void *)` (Beej Ch. 15, p. 108)",
            },
            body: {
              bn: "কোনো ভেরিয়েবলের মেমোরি ঠিকানা প্রিন্ট করতে `%p` ব্যবহার করলে পয়েন্টারটিকে স্পষ্টভাবে `(void *)` কাস্ট করো — নাহলে `-Wall -Wpedantic` ওয়ার্নিং দেয় এবং স্ট্যান্ডার্ড অনুযায়ী এটি UB। ঠিক একইভাবে `<ctype.h>` ফাংশনে (যেমন `isdigit`) `char` পাঠানোর আগে `(unsigned char)` কাস্ট করো।",
              en: "Always cast pointers to `(void *)` when printing addresses with `%p`, or strict compilers warn and ISO C treats non-`void *` arguments as UB. Likewise, cast `char` values to `(unsigned char)` before passing them to `<ctype.h>` helpers.",
            },
          },
        ],
        checklist: [
          {
            bn: "টার্মিনালে `gcc --version` বা `clang --version` চালিয়ে টুলচেইন নিশ্চিত করো।",
            en: "Run `gcc --version` or `clang --version` to verify your toolchain works.",
          },
          {
            bn: "সব অনুশীলন কোড সবসময় `-Wall -Wextra -std=c17` ফ্ল্যাগসহ কম্পাইল করো।",
            en: "Compile every exercise with `-Wall -Wextra -std=c17` and fix every warning.",
          },
          {
            bn: "কমপাইলার এরর (`.c` লাইন নম্বর) এবং লিংকার এরর (`ld: undefined reference`)-এর পার্থক্য চিনে নাও।",
            en: "Distinguish compiler errors (syntax/types) from linker errors (`ld: undefined reference`).",
          },
          {
            bn: "`int main(void)` থেকে সবসময় স্পষ্ট এক্সিট কোড (`0` / `EXIT_SUCCESS`) রিটার্ন করো।",
            en: "Always return an explicit exit status (`0` / `EXIT_SUCCESS`) from `int main(void)`.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: CLI সিস্টেম স্ট্যাটাস কার্ড (`status_card.c`)",
          en: "Mini Challenge: Build a CLI System Status Card (`status_card.c`)",
        },
        prompt: {
          bn: "একটি C17 প্রোগ্রাম লেখো যা `printf` এর ফিল্ড-উইডথ (`%-10s`) ব্যবহার করে একটি সাজানো কার্ড প্রিন্ট করবে: ট্র্যাকের নাম (`%s`), পোর্ট নম্বর দশমিক (`%d`) ও হেক্স (`0x%x`) দুইভাবেই, CPU ব্যবহার ২ দশমিক ঘর পর্যন্ত (`%.2f%%`), এবং শেষে `EXIT_SUCCESS` রিটার্ন করবে। তারপর এটিকে `-Wall -Wextra -std=c17` দিয়ে ওয়ার্নিং ছাড়া কম্পাইল করো।",
          en: "Write a C17 program printing an aligned status card using `printf` field widths (`%-10s`): a track name (`%s`), a port number in both decimal (`%d`) and hex (`0x%x`), CPU usage to 2 decimals with a literal percent sign (`%.2f%%`), and return `EXIT_SUCCESS`. Compile cleanly with `-Wall -Wextra -std=c17`.",
        },
        hint: {
          bn: "আক্ষরিক `%` প্রিন্ট করতে `%%` লেখো, এবং `EXIT_SUCCESS`-এর জন্য `#include <stdlib.h>` যুক্ত করো।",
          en: "Escape a literal percent sign with `%%`, and include `<stdlib.h>` for `EXIT_SUCCESS`.",
        },
        lang: "c",
        sampleSolution: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    const char *service = "c-core-node";
    int port = 8080;
    double cpu_pct = 14.75;

    printf("+------------------------------+\\n");
    printf("| %-10s : %-15s |\\n", "Service", service);
    printf("| %-10s : %d (0x%x)   |\\n", "Port", port, port);
    printf("| %-10s : %6.2f%%         |\\n", "CPU Load", cpu_pct);
    printf("+------------------------------+\\n");

    return EXIT_SUCCESS;
}`,
      },
      nextBridge: {
        text: {
          bn: "তুমি এখন ৪-ধাপের GCC পাইপলাইন ও `printf` আয়ত্ত করে ফেলেছ! কিন্তু বাস্তব প্রোগ্রামে সংখ্যা, মেমোরি সাইজ, ও ইউজার ইনপুট নিয়ে কাজ করতে হয়—যেখানে এক ফোঁটা ভুল টাইপ বা ওভারফ্লো মানেই Undefined Behavior। চলো পরের লেসনে C-এর ডেটা টাইপ, `<stdint.h>`, এবং `fgets` + `strtol` দিয়ে নিরাপদ ইনপুট শিখি।",
          en: "You now control the 4-stage GCC pipeline and formatted output. Next, let's master C's data types, fixed-width `<stdint.h>` integers, overflow rules, and crash-proof input with `fgets` + `strtol`.",
        },
        nextSlug: "c-variables-types-conversions",
        nextTitle: {
          bn: "ভ্যারিয়েবল, টাইপ, কনভার্সন ও নিরাপদ ইনপুট",
          en: "Variables, Types, Conversions & Safe Input",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 33: c-variables-types-conversions
  // =========================================================================
  {
    slug: "c-variables-types-conversions",
    stageId: 1,
    order: 33,
    codeMode: "c-only",
    cCurriculumTier: 0,
    title: {
      bn: "ভ্যারিয়েবল, ডেটা টাইপ, কনভার্সন ও নিরাপদ ইনপুট (`fgets` + `strtol`)",
      en: "Variables, Data Types, Conversions & Safe Input (`fgets` + `strtol`)",
    },
    shortTitle: {
      bn: "ভ্যারিয়েবল, টাইপ ও ইনপুট",
      en: "Variables, Types & Input",
    },
    summary: {
      bn: "`int`/`long`/`char`/`double`, পোর্টেবল `<stdint.h>` (`int32_t`, `uint64_t`, `size_t`), `sizeof`, integer promotion, signed overflow UB বনাম unsigned wraparound, এবং ভঙ্গুর `scanf`-এর বদলে নিরাপদ `fgets` + `strtol`।",
      en: "Master `int`/`long`/`char`/`double`, portable `<stdint.h>` types (`int32_t`, `uint64_t`, `size_t`), `sizeof`, integer promotions, signed overflow UB vs unsigned wraparound, and safe `fgets` + `strtol` instead of fragile `scanf`.",
    },
    readMinutes: 14,
    difficulty: "Beginner",
    prerequisites: ["c-setup-gcc-hello-world"],
    whyItMatters: {
      bn: "C-তে একটি `long` Linux-এ ৮ বাইট হলেও Windows-এ মাত্র ৪ বাইট! আবার সাইনড ইন্টিজার ওভারফ্লো হলে C কম্পাইলার যেকোনো কিছু করতে পারে (Undefined Behavior), এবং নতুনদের শেখানো `scanf(\"%s\", buf)` হলো ইতিহাসের সবচেয়ে কুখ্যাত বাফার ওভারফ্লো সিকিউরিটি ছিদ্র। শুরু থেকেই `<stdint.h>`, `size_t`, ও `fgets` + `strtol` শিখলে তুমি প্রথম দিন থেকেই প্রোডাকশন-মানের নিরাপদ C লিখবে।",
      en: "In C, `long` is 8 bytes on Linux/macOS yet only 4 bytes on 64-bit Windows. Signed integer overflow is Undefined Behavior, and naive `scanf(\"%s\", buf)` is a textbook buffer-overflow vulnerability. Learning `<stdint.h>`, `size_t`, and `fgets` + `strtol` from the start builds rock-solid systems habits.",
    },
    mentalModel: {
      heading: {
        bn: "ভ্যারিয়েবল = নির্ধারিত প্রস্থের বাইট বক্স + বিট ব্যাখ্যার নিয়ম",
        en: "A Variable Is a Fixed-Width Box of Bytes Plus an Interpretation Rule",
      },
      paragraphs: [
        {
          bn: "RAM-এ সব ডেটাই আসলে ০ আর ১-এর সারি। একটি C টাইপ কম্পাইলারকে ঠিক দুটি কথা বলে: (১) এই বক্সটি কত **বাইট** জায়গা নেবে (`sizeof`), এবং (২) ভেতরের বিটগুলো কীভাবে পড়া হবে (সাইনড সংখ্যা, আনসাইনড সংখ্যা, নাকি IEEE-754 ফ্লোটিং পয়েন্ট `double`)।",
          en: "In RAM, everything is raw bits. A C type tells the compiler exactly two things: (1) how many **bytes** the box occupies (`sizeof`), and (2) how to interpret those bits (signed two's complement integer, unsigned integer, or IEEE-754 floating-point).",
        },
        {
          bn: "ক্লাসিক C টাইপ (`int`, `long`) শুধু ন্যূনতম রেঞ্জের গ্যারান্টি দেয়, নির্দিষ্ট বাইটের নয়। তাই নেটওয়ার্ক প্যাকেট, ফাইল ফরম্যাট বা বড় কাউন্টারের জন্য `<stdint.h>`-এর **fixed-width** টাইপ (`int32_t`, `uint64_t`) এবং মেমোরি সাইজ বা অ্যারে ইন্ডেক্সের জন্য **`size_t`** ব্যবহার করা আধুনিক C-এর স্বর্ণনিয়ম।",
          en: "Classic types like `int` and `long` only guarantee minimum ranges, not exact byte widths. Modern C uses `<stdint.h>` fixed-width types (`int32_t`, `uint64_t`) when exact bit width matters, and `size_t` for all sizes, lengths, and array indices.",
        },
        {
          bn: "গাণিতিক অপারেশনের আগে C ছোট টাইপগুলোকে (`char`, `short`) `int`-এ উন্নীত করে (**Integer Promotion**), এবং সাইনড ও আনসাইনড মেশালে সাইনড সংখ্যাটি আনসাইনড হয়ে বিশাল ধনাত্মক সংখ্যায় বদলে যেতে পারে! আরও জরুরি: **আনসাইনড** ওভারফ্লো ঘড়ির কাঁটার মতো ঘুরে শূন্যে আসে (well-defined wraparound), কিন্তু **সাইনড** ওভারফ্লো হলো **Undefined Behavior (UB)**।",
          en: "Before arithmetic, C promotes narrow types (`char`, `short`) to `int` (**integer promotion**), and mixing signed with unsigned can convert a negative number into a huge unsigned value! Crucially, **unsigned** overflow wraps modulo `2^N` predictably, whereas **signed** overflow is **Undefined Behavior (UB)**.",
        },
      ],
      analogy: {
        bn: "আনসাইনড `uint8_t` হলো গাড়ির ওডোমিটার (২৫৫-এর পর ১ যোগ করলে নিখুঁতভাবে ০ হয়ে যায়)। কিন্তু সাইনড `int` ওভারফ্লো হলো সেতুর লোড লিমিট ভেঙে ফেলা—সেতু যেকোনোভাবে ধসে পড়তে পারে, কোনো গ্যারান্টি নেই!",
        en: "An unsigned `uint8_t` is like a car odometer (255 + 1 cleanly wraps to 0). Signed integer overflow is exceeding a bridge's load limit—the standard makes zero guarantees about what happens next.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: নিচের C কোডটি `True` নাকি `False` প্রিন্ট করবে?\n```c\nint a = -1;\nunsigned int b = 1U;\nprintf(\"%s\\n\", (a < b) ? \"True\" : \"False\");\n```",
        en: "Predict first: does this print `True` or `False`?\n```c\nint a = -1;\nunsigned int b = 1U;\nprintf(\"%s\\n\", (a < b) ? \"True\" : \"False\");\n```",
      },
      answer: {
        bn: "**`False`**! কারণ C-এর usual arithmetic conversions অনুযায়ী `int` (`-1`) এবং `unsigned int` (`1U`) তুলনা করলে `-1` রূপান্তরিত হয়ে `unsigned int`-এর সর্বোচ্চ মান `4294967295U` (`UINT_MAX`) হয়ে যায়—আর `4294967295U < 1U` হলো মিথ্যা!",
        en: "**`False`**! Under C's usual arithmetic conversions, `int` `-1` is converted to `unsigned int`, becoming `UINT_MAX` (`4294967295U` on 32-bit `int`), which is NOT less than `1U`.",
      },
    },
    visualizerId: "byte-memory",
    visualizerIntro: {
      bn: "বিভিন্ন ডেটা টাইপ (`char` = ১ বাইট, `int32_t` = ৪ বাইট, `double`/`uint64_t` = ৮ বাইট) কীভাবে পাশাপাশি মেমোরি সেলে জায়গা দখল করে তা নিচের মেমোরি ম্যাপে পর্যবেক্ষণ করো।",
      en: "See how types of different widths (`char` = 1 byte, `int32_t` = 4 bytes, `double`/`uint64_t` = 8 bytes) occupy contiguous bytes in memory.",
    },
    codeExample: {
      title: {
        bn: "`<stdint.h>`, `sizeof`, Unsigned Wraparound এবং নিরাপদ `strtol` পার্সিং",
        en: "`<stdint.h>`, `sizeof`, Unsigned Wraparound & Safe `strtol` Parsing",
      },
      description: {
        bn: "আধুনিক C17-এ ফিক্সড-উইডথ টাইপ, `%zu` দিয়ে `sizeof`, `uint8_t` wraparound, এবং `strtol` দিয়ে নিখুঁত স্ট্রিং-টু-ইন্টিজার পার্সিং দেখো।",
        en: "Inspect fixed-width types, `sizeof` with `%zu`, defined `uint8_t` wraparound, and bulletproof string-to-integer parsing with `strtol`.",
      },
      c: {
        code: `#include <errno.h>
#include <inttypes.h>
#include <limits.h>
#include <stdio.h>
#include <stdlib.h>

static int parse_int32(const char *text, int32_t *out) {
    char *end = NULL;
    errno = 0;
    long val = strtol(text, &end, 10);

    if (end == text || (*end != '\\0' && *end != '\\n')) {
        return 0; /* no digits or trailing junk */
    }
    if (errno == ERANGE || val < INT32_MIN || val > INT32_MAX) {
        return 0; /* out of 32-bit signed range */
    }
    *out = (int32_t)val;
    return 1;
}

int main(void) {
    int32_t user_id = 42001;
    uint64_t bytes_sent = 9000000000ULL;
    uint8_t counter = 255;
    counter = (uint8_t)(counter + 1U); /* well-defined wrap to 0 */

    printf("sizeof(char)=%zu, int32_t=%zu, double=%zu, size_t=%zu\\n",
           sizeof(char), sizeof(int32_t), sizeof(double), sizeof(size_t));
    printf("id=%" PRId32 ", bytes=%" PRIu64 ", wrapped=%u\\n",
           user_id, bytes_sent, counter);

    /* In interactive apps, read 'line' with: fgets(line, sizeof line, stdin) */
    const char *inputs[] = {"2026\\n", "99abc\\n", "999999999999\\n"};
    for (size_t i = 0; i < 3; i++) {
        int32_t parsed = 0;
        if (parse_int32(inputs[i], &parsed)) {
            printf("Parsed OK: %" PRId32 "\\n", parsed);
        } else {
            printf("Rejected invalid input #%zu\\n", i + 1);
        }
    }
    return 0;
}`,
        note: {
          bn: "`<inttypes.h>`-এর `PRId32` ও `PRIu64` ম্যাক্রো সব প্ল্যাটফর্মে (`LP64` Linux ও `LLP64` Windows) পোর্টেবল `printf` স্পেসিফায়ার নিশ্চিত করে।",
          en: "`PRId32` and `PRIu64` from `<inttypes.h>` guarantee portable `printf` specifiers across Linux (`LP64`) and Windows (`LLP64`).",
        },
        runCmd: "gcc -Wall -Wextra -std=c17 -fsanitize=undefined types_io.c -o types_io && ./types_io",
      },
      rust: {
        code: `// C-only foundation lesson.
// Equivalent Rust uses i32, u64, usize, and str::parse::<i32>().`,
        note: {
          bn: "এই লেসনটি সম্পূর্ণ C-কেন্দ্রিক। উপরের C ট্যাবটি দেখো।",
          en: "This lesson focuses exclusively on C.",
        },
        runCmd: "gcc -Wall -Wextra -std=c17 types_io.c -o types_io && ./types_io",
      },
      csharp: {
        code: `// C-only foundation lesson.
// Equivalent C# uses int, ulong, and int.TryParse().`,
        note: {
          bn: "এই লেসনটি সম্পূর্ণ C-কেন্দ্রিক। উপরের C ট্যাবটি দেখো।",
          en: "This lesson focuses exclusively on C.",
        },
        runCmd: "gcc -Wall -Wextra -std=c17 types_io.c -o types_io && ./types_io",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "পোর্টেবল প্রস্থের জন্য `<stdint.h>` ও `size_t`", en: "Use `<stdint.h>` & `size_t` for Portable Widths" },
        detail: {
          bn: "নির্দিষ্ট বিট প্রস্থ লাগলে `int32_t`/`uint64_t` এবং অ্যারে দৈর্ঘ্য বা `sizeof`-এর জন্য সবসময় `size_t` (`%zu`) ব্যবহার করো।",
          en: "Reach for `int32_t`/`uint64_t` when exact width matters, and `size_t` (`%zu`) for memory sizes and array counts.",
        },
      },
      {
        title: { bn: "Signed Overflow = UB, Unsigned = Modulo Wrap", en: "Signed Overflow Is UB; Unsigned Wraps Modulo 2^N" },
        detail: {
          bn: "কখনো সাইনড ইন্টিজার ওভারফ্লো হতে দিও না; ডিবাগ করার সময় `-fsanitize=undefined` (UBSan) চালু রাখো।",
          en: "Never rely on signed wraparound—compile tests with `-fsanitize=undefined` (UBSan) to trap signed overflow immediately.",
        },
      },
      {
        title: { bn: "সাইনড ও আনসাইনড মেশানো এড়িয়ে চলো", en: "Avoid Mixing Signed and Unsigned in Comparisons" },
        detail: {
          bn: "`-1 < 1U` মিথ্যা হয়! `-Wsign-compare` (`-Wextra`-তে চালু থাকে) এই নীরব বাগ ধরে দেয়।",
          en: "`-1 < 1U` evaluates to false! `-Wsign-compare` (included in `-Wextra`) warns whenever you mix them.",
        },
      },
      {
        title: { bn: "প্রোডাকশন ইনপুটের জন্য `fgets` + `strtol`", en: "Prefer `fgets` + `strtol` Over `scanf`" },
        detail: {
          bn: "`fgets` বাফার সাইজ সীমাবদ্ধ রাখে ও পুরো লাইন পড়ে, আর `strtol` ভুল অক্ষর (`endptr`) ও ওভারফ্লো (`errno == ERANGE`) নিখুঁতভাবে ধরে।",
          en: "`fgets` prevents buffer overruns and consumes the full line, while `strtol` cleanly detects non-digits and range overflow.",
        },
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "c-t0-l2-q1",
        question: {
          bn: "বাইনারি ফাইল ফরম্যাট বা নেটওয়ার্ক প্রোটোকলে `long`-এর বদলে `<stdint.h>`-এর `int32_t` বা `uint64_t` ব্যবহার করা জরুরি কেন?",
          en: "Why should binary file formats and network protocols use `int32_t`/`uint64_t` from `<stdint.h>` instead of `long`?",
        },
        options: [
          { bn: "`long` শুধু নেগেটিভ সংখ্যা রাখতে পারে", en: "`long` can only hold negative values" },
          { bn: "`int32_t` কখনো ওভারফ্লো হয় না", en: "`int32_t` can never overflow" },
          { bn: "`long`-এর বাইট সাইজ OS ভেদে বদলায় (Linux 64-bit-এ ৮ বাইট, Windows 64-bit-এ ৪ বাইট), কিন্তু `int32_t` সর্বত্র ঠিক ৩২ বিট", en: "`long` varies by platform (8 bytes on 64-bit Linux vs 4 bytes on 64-bit Windows), whereas `int32_t` is guaranteed exactly 32 bits" },
          { bn: "`long` C17 স্ট্যান্ডার্ড থেকে বাদ দেওয়া হয়েছে", en: "`long` was removed in C17" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "Linux/macOS (`LP64`) ও Windows (`LLP64`)-এ `long`-এর প্রস্থ ভিন্ন। ফিক্সড-উইডথ টাইপ সব প্ল্যাটফর্মে হুবহু সমান মেমোরি লেআউট নিশ্চিত করে।",
          en: "Because Linux/macOS use `LP64` (8-byte `long`) while Windows uses `LLP64` (4-byte `long`), fixed-width types keep data layouts portable.",
        },
      },
      {
        id: "c-t0-l2-q2",
        question: {
          bn: "`sizeof(double)`-এর মান `printf` দিয়ে পোর্টেবলভাবে প্রিন্ট করতে কোন ফরম্যাট স্পেসিফায়ার সঠিক?",
          en: "Which `printf` format specifier portably prints the result of `sizeof(double)`?",
        },
        options: [
          { bn: "`%d`", en: "`%d`" },
          { bn: "`%c`", en: "`%c`" },
          { bn: "`%f`", en: "`%f`" },
          { bn: "`%zu`", en: "`%zu`" },
        ],
        correctIndex: 3,
        explanation: {
          bn: "`sizeof` অপারেটর সবসময় `size_t` টাইপ রিটার্ন করে, আর `size_t`-এর অফিশিয়াল C99/C17 স্পেসিফায়ার হলো `%zu`।",
          en: "`sizeof` always yields `size_t`, whose standard `printf` conversion specifier is `%zu`.",
        },
      },
      {
        id: "c-t0-l2-q3",
        question: {
          bn: "C স্ট্যান্ডার্ড অনুযায়ী সাইনড ওভারফ্লো (`INT_MAX + 1`) এবং আনসাইনড ওভারফ্লো (`UINT_MAX + 1U`)-এর মধ্যে পার্থক্য কী?",
          en: "How does the C standard distinguish signed overflow (`INT_MAX + 1`) from unsigned overflow (`UINT_MAX + 1U`)?",
        },
        options: [
          { bn: "সাইনড ওভারফ্লো হলো Undefined Behavior, আর আনসাইনড ওভারফ্লো সুনির্দিষ্টভাবে modulo `2^N`-এ র‍্যাপ করে", en: "Signed overflow is Undefined Behavior, whereas unsigned overflow is well-defined modulo `2^N` wraparound" },
          { bn: "দুটিই সবসময় ০-এ র‍্যাপ করে", en: "Both always wrap cleanly to 0" },
          { bn: "দুটিই Undefined Behavior", en: "Both are Undefined Behavior" },
          { bn: "আনসাইনড ওভারফ্লো কম্পাইল এরর দেয়", en: "Unsigned overflow causes a compile-time error" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "কম্পাইলার ধরে নেয় সাইনড ওভারফ্লো কখনো ঘটবে না—তাই ওভারফ্লো ঘটলে অপ্টিমাইজার অপ্রত্যাশিতভাবে নিরাপত্তা চেকও মুছে ফেলতে পারে। আনসাইনড অ্যারিথমেটিক সম্পূর্ণ নির্ধারিত।",
          en: "Optimizers are allowed to assume signed overflow never happens (even deleting overflow checks!), while unsigned wraparound is guaranteed by the standard.",
        },
      },
      {
        id: "c-t0-l2-q4",
        question: {
          bn: "`int x = -5; unsigned int y = 2U;` হলে `(x < y)` এক্সপ্রেশনের মান কী হবে?",
          en: "Given `int x = -5; unsigned int y = 2U;`, what does `(x < y)` evaluate to?",
        },
        options: [
          { bn: "`1` (true)", en: "`1` (true)" },
          { bn: "`-3`", en: "`-3`" },
          { bn: "`0` (false), কারণ `x` আনসাইনডে রূপান্তর হয়ে বিশাল ধনাত্মক সংখ্যা হয়", en: "`0` (false), because `x` converts to a huge unsigned value" },
          { bn: "রানটাইম ক্র্যাশ", en: "A runtime crash" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "একই র‍্যাংকের সাইনড ও আনসাইনড তুলনা করলে সাইনড মানটি আনসাইনডে রূপান্তরিত হয়; `-5` হয়ে যায় `UINT_MAX - 4`, যা `2U`-এর চেয়ে অনেক বড়।",
          en: "Usual arithmetic conversions promote `-5` to `unsigned int` (`UINT_MAX - 4`), making `x < y` evaluate to `0` (false).",
        },
      },
      {
        id: "c-t0-l2-q5",
        question: {
          bn: "ইউজার ইনপুট পড়ার সময় `scanf(\"%s\", buf)` ও `scanf(\"%d\", &n)`-এর চেয়ে `fgets` + `strtol` নিরাপদ কেন?",
          en: "Why is `fgets` + `strtol` safer than `scanf(\"%s\", buf)` or `scanf(\"%d\", &n)` for user input?",
        },
        options: [
          { bn: "`fgets` বাফারের সর্বোচ্চ সাইজ মেনে লাইন পড়ে (বাফার ওভারফ্লো আটকায়), আর `strtol` ভুল অক্ষর ও রেঞ্জ ওভারফ্লো (`errno`) ধরে দেয়", en: "`fgets` enforces buffer bounds and consumes the whole line, while `strtol` reports invalid trailing text and range overflow via `endptr` and `errno`" },
          { bn: "`scanf` শুধুমাত্র ফ্লোটিং পয়েন্ট সংখ্যা পড়তে পারে", en: "`scanf` can only read floating-point numbers" },
          { bn: "`fgets` স্বয়ংক্রিয়ভাবে ইনপুট এনক্রিপ্ট করে", en: "`fgets` encrypts user input automatically" },
          { bn: "`strtol`-এর জন্য কোনো হেডার ফাইল লাগে না", en: "`strtol` requires no header files" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "`scanf(\"%s\", buf)` দৈর্ঘ্য না দেখে মেমোরি ওভাররাইট করতে পারে এবং ভুল ইনপুটে বাফারে আবর্জনা ফেলে রাখে। `fgets` + `strtol` প্রতিটি ত্রুটির অবস্থা স্পষ্টভাবে হ্যান্ডল করতে দেয়।",
          en: "Unbounded `scanf(\"%s\")` overflows buffers and leaves bad tokens stuck in `stdin`. `fgets` + `strtol` cleanly separates bounded I/O from validated parsing.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Beej's Guide to C Programming (v1.1.2) — Ch. 3, Ch. 15 & Ch. 37: Types & `<stdint.h>`",
        author: "Brian 'Beej' Hall",
        section: { bn: "ভ্যারিয়েবল (Ch. 3, পৃ. ১১–২৫), কনভার্সন (Ch. 15, পৃ. ১০১–১০৮) ও ফিক্সড-উইডথ ইন্টিজার/`<inttypes.h>` (Ch. 37, পৃ. ২৬৫–২৬৮; PDF পৃ. ২৭৫–২৭৮)", en: "Variables (Ch. 3, pp. 11–25), conversions (Ch. 15, pp. 101–108), and fixed-width integers/`<inttypes.h>` (Ch. 37, pp. 265–268; PDF pp. 275–278)" },
        isFree: true,
        url: "https://beej.us/guide/bgc/html/split/variables-and-statements.html",
      },
      {
        title: "W3Schools — C Data Types & Type Conversion",
        author: "W3Schools",
        section: { bn: "মৌলিক ডেটা টাইপ, `sizeof`, ও কাস্টিং", en: "Primitive data types, `sizeof`, and explicit casting" },
        isFree: true,
        url: "https://www.w3schools.com/c/c_data_types.php",
      },
      {
        title: "GCC Online Documentation — UndefinedBehaviorSanitizer (`-fsanitize=undefined`)",
        author: "GNU Project",
        section: { bn: "রানটাইমে সাইনড ওভারফ্লো ও UB ধরার ফ্ল্যাগ", en: "Instrumentation options for catching signed overflow and UB" },
        isFree: true,
        url: "https://gcc.gnu.org/onlinedocs/gcc/Instrumentation-Options.html",
      },
      {
        title: "Modern C (3rd Edition)",
        author: "Jens Gustedt",
        section: { bn: "Level 1, Ch. 5: Basic Values, `size_t`, and `<stdint.h>`", en: "Level 1, Ch. 5: Basic Values, `size_t`, and `<stdint.h>`" },
        isFree: true,
        url: "https://gustedt.gitlabpages.inria.fr/modern-c/",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "টাইপ ও কনভার্সনের আগে ৫টি মূল ধারণা",
          en: "Five Core Concepts for C Types & Conversions",
        },
        intro: {
          bn: "C-এর টাইপ সিস্টেমে সবচেয়ে বেশি বাগ আসে নিচের ৫টি বিষয় না বোঝার কারণে—আগেই পরিষ্কার করে নাও।",
          en: "Most subtle C arithmetic bugs trace straight back to these five concepts.",
        },
        terms: [
          {
            term: "sizeof",
            meaning: {
              bn: "কোনো টাইপ বা ভ্যারিয়েবল RAM-এ ঠিক কত বাইট জায়গা নেয় তা জানানোর কম্পাইল-টাইম অপারেটর (রিটার্ন টাইপ `size_t`)।",
              en: "Operator returning the byte size of a type or object as a `size_t` (evaluated at compile time for fixed types).",
            },
          },
          {
            term: "size_t",
            meaning: {
              bn: "`<stddef.h>`-এ সংজ্ঞায়িত আনসাইনড ইন্টিজার টাইপ, যা মেমোরির যেকোনো অবজেক্টের সাইজ বা অ্যারে ইন্ডেক্স ধারণ করার জন্য যথেষ্ট বড়।",
              en: "Unsigned integer type large enough to represent the size of any object in memory; printed with `%zu`.",
            },
          },
          {
            term: "<stdint.h>",
            meaning: {
              bn: "স্ট্যান্ডার্ড হেডার যা `int8_t`, `int32_t`, `uint64_t`-এর মতো প্ল্যাটফর্ম-নিরপেক্ষ নির্দিষ্ট-প্রস্থের ইন্টিজার টাইপ দেয়।",
              en: "Standard header providing exact-width portable integer types such as `int32_t` and `uint64_t`.",
            },
          },
          {
            term: "Undefined Behavior (UB)",
            meaning: {
              bn: "এমন অবৈধ অপারেশন (যেমন সাইনড ইন্টিজার ওভারফ্লো) যার ফলাফলের ওপর C স্ট্যান্ডার্ড কোনো শর্ত আরোপ করে না—প্রোগ্রাম ক্র্যাশ বা ভুল ফল দিতে পারে।",
              en: "Code whose behavior the C standard leaves completely unconstrained—the compiler may miscompile, corrupt data, or crash.",
            },
          },
          {
            term: "Integer Promotion",
            meaning: {
              bn: "হিসাবের আগে `int`-এর চেয়ে ছোট টাইপ (`char`, `short`) স্বয়ংক্রিয়ভাবে `int`-এ উন্নীত হওয়ার নিয়ম।",
              en: "Automatic widening of types narrower than `int` (like `char` and `short`) to `int` before arithmetic.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "প্রথম চেষ্টা: সাইনড-আনসাইনড তুলনা ও আনচেকড `int` ওভারফ্লো",
          en: "First Attempt: Silent Signed/Unsigned Comparison & Overflow Trap",
        },
        intro: {
          bn: "একটি সহজ লুপ ও ব্যালেন্স চেক—দেখতে একদম নির্দোষ, কিন্তু লুপটি একবারও চলবে না!",
          en: "A tiny balance check and loop that looks completely harmless—yet the check evaluates backwards!",
        },
        lang: "c",
        code: `#include <stdio.h>

int main(void) {
    int delta = -5;
    size_t limit = 10;

    if (delta < limit) {
        printf("Within limit\\n");
    } else {
        printf("EXCEEDED limit! (Wait, -5 > 10?!)\\n");
    }
    return 0;
}`,
        output: `EXCEEDED limit! (Wait, -5 > 10?!)`,
        whyItFailed: [
          {
            bn: "`delta` হলো সাইনড `int` (`-5`), আর `limit` হলো আনসাইনড `size_t` (`10`)। তুলনার সময় `-5` রূপান্তর হয়ে `size_t`-এর বিশাল মান (`18446744073709551611`) হয়ে গেছে!",
            en: "`delta` is signed `int` (`-5`) while `limit` is unsigned `size_t` (`10`). `-5` converts to `SIZE_MAX - 4`, which is vastly greater than `10`.",
          },
          {
            bn: "`-Wextra` চালু করলে GCC সাথে সাথে `warning: comparison of integer expressions of different signedness` দেখায়।",
            en: "Enabling `-Wextra` immediately flags this with `-Wsign-compare`.",
          },
          {
            bn: "নিরাপদ সমাধান: আগে `delta < 0` আলাদাভাবে চেক করো অথবা দুটিকেই সামঞ্জস্যপূর্ণ টাইপে রূপান্তর করো।",
            en: "Fix: guard `delta < 0` first, or cast only after proving the value is non-negative: `(size_t)delta < limit`.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: মৌলিক টাইপ ও `sizeof` দিয়ে বাইট প্রস্থ মাপা",
            en: "Step 1: Measure Primitive Types with `sizeof` and `%zu`",
          },
          explain: {
            bn: "নিজের মেশিনে প্রতিটি মৌলিক টাইপ ঠিক কত বাইট নেয় তা `sizeof` ও `%zu` দিয়ে যাচাই করো।",
            en: "Inspect the exact byte width of C's fundamental types on your platform using `sizeof` and `%zu`.",
          },
          lang: "c",
          code: `#include <stdio.h>

int main(void) {
    char grade = 'A';
    int count = 42;
    double temp = 36.6;

    printf("char=%c (%zu B)\\n", grade, sizeof grade);
    printf("int=%d (%zu B)\\n", count, sizeof count);
    printf("double=%.1f (%zu B)\\n", temp, sizeof temp);
    return 0;
}`,
          output: `char=A (1 B)
int=42 (4 B)
double=36.6 (8 B)`,
          breakdown: [
            {
              bn: "ভ্যারিয়েবলের ক্ষেত্রে `sizeof grade` বন্ধনী ছাড়াও লেখা যায়, তবে টাইপের নামের জন্য `sizeof(int)` বন্ধনী বাধ্যতামূলক।",
              en: "`sizeof` needs parentheses around type names (`sizeof(int)`), while variables allow `sizeof count`.",
            },
            {
              bn: "`sizeof(char)` C স্ট্যান্ডার্ড অনুযায়ী সব প্ল্যাটফর্মে সবসময় ঠিক **`1`** বাইট।",
              en: "By definition in the C standard, `sizeof(char)` is always **`1`** byte on every machine.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: পোর্টেবল ফিক্সড-উইডথ টাইপ (`<stdint.h>` ও `<inttypes.h>`)",
            en: "Step 2: Use Portable Fixed-Width Types (`<stdint.h>` & `<inttypes.h>`)",
          },
          explain: {
            bn: "সিস্টেম বা নেটওয়ার্ক কোডে নির্দিষ্ট বিট-প্রস্থ চাইলে `int32_t`, `uint64_t` এবং প্রিন্ট করার জন্য `PRId32`, `PRIu64` ম্যাক্রো ব্যবহার করো।",
            en: "Use `int32_t` and `uint64_t` for exact bit widths, paired with `PRId32` and `PRIu64` from `<inttypes.h>` for portable `printf` formatting.",
          },
          lang: "c",
          code: `#include <inttypes.h>
#include <stdint.h>
#include <stdio.h>

int main(void) {
    int32_t delta = -1200;
    uint64_t total_bytes = 5000000000ULL;

    printf("delta = %" PRId32 "\\n", delta);
    printf("total = %" PRIu64 " bytes\\n", total_bytes);
    return 0;
}`,
          output: `delta = -1200
total = 5000000000 bytes`,
          breakdown: [
            {
              bn: "বড় লিটারালের শেষে `ULL` (unsigned long long) যোগ করলে ৩২-বিট `int`-এ কাটা পড়ার ভয় থাকে না।",
              en: "The `ULL` suffix ensures `5000000000ULL` is parsed as at least 64-bit unsigned without truncation.",
            },
            {
              bn: "C কম্পাইলার পাশাপাশি থাকা স্ট্রিং লিটারাল (`\"delta = %\"` + `PRId32` + `\"\\n\"`) কম্পাইলের সময়েই এক স্ট্রিংয়ে জোড়া লাগায়।",
              en: "Adjacent string literals concatenate at compile time, turning `\"%\" PRId32` into `\"%d\"` (or `\"%ld\"`) automatically.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: Integer Promotion, Explicit Cast এবং ওভারফ্লো প্রতিরোধ",
            en: "Step 3: Integer Promotion, Explicit Casts & Pre-Check Overflow Guards",
          },
          explain: {
            bn: "সাইনড ইন্টিজার যোগ করার আগে `INT_MAX` ছাড়িয়ে যাবে কি না চেক করো (`a > INT_MAX - b`), এবং ইচ্ছাকৃত কনভার্সনে স্পষ্ট কাস্ট দাও।",
            en: "Prevent signed overflow UB *before* adding (`a > INT_MAX - b`), and make narrowing or float conversions explicit.",
          },
          lang: "c",
          code: `#include <limits.h>
#include <stdio.h>

int main(void) {
    int a = INT_MAX - 10;
    int b = 25;

    if (b > 0 && a > INT_MAX - b) {
        printf("Blocked signed overflow before it happened!\\n");
    } else {
        printf("Safe sum = %d\\n", a + b);
    }

    int hits = 7, total = 8;
    double rate = (double)hits / (double)total * 100.0;
    printf("Hit rate = %.1f%%\\n", rate);
    return 0;
}`,
          output: `Blocked signed overflow before it happened!
Hit rate = 87.5%`,
          breakdown: [
            {
              bn: "`a + b > INT_MAX` লেখা ভুল—কারণ `a + b` আগেই ওভারফ্লো (UB) ঘটিয়ে ফেলত! বিয়োগ করে `a > INT_MAX - b` চেক করা সম্পূর্ণ নিরাপদ।",
              en: "Checking `a + b > INT_MAX` is broken because `a + b` overflows first! Rewriting as `a > INT_MAX - b` never overflows.",
            },
            {
              bn: "`(double)hits` কাস্ট করার ফলে `7 / 8` পূর্ণসংখ্যার `0` না হয়ে `0.875` হয়।",
              en: "Casting to `double` before dividing avoids integer truncation (`7 / 8 == 0`).",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: `fgets` + `strtol` দিয়ে সম্পূর্ণ ক্র্যাশমুক্ত ইউজার ইনপুট",
            en: "Step 4: Crash-Proof Line Input with `fgets` + `strtol`",
          },
          explain: {
            bn: "`fgets` সবসময় নিরাপদ দৈর্ঘ্যের মধ্যে পুরো লাইন পড়ে, আর `strtol` স্ট্রিংকে সংখ্যায় রূপান্তর করে ভুল ফরম্যাট বা ওভারফ্লো থাকলে স্পষ্টভাবে জানায়।",
            en: "`fgets` reads a bounded line safely, and `strtol` validates digits, trailing garbage, and numeric range via `endptr` and `errno`.",
          },
          lang: "c",
          code: `#include <errno.h>
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    /* Simulated line as returned by: fgets(buf, sizeof buf, stdin) */
    const char *buf = "128\\n";
    char *end = NULL;
    errno = 0;

    long value = strtol(buf, &end, 10);
    if (end == buf || (*end != '\\n' && *end != '\\0')) {
        printf("Invalid number format\\n");
    } else if (errno == ERANGE) {
        printf("Number out of range\\n");
    } else {
        printf("Validated value = %ld\\n", value);
    }
    return 0;
}`,
          output: `Validated value = 128`,
          breakdown: [
            {
              bn: "`strtol` কল করার ঠিক আগে `errno = 0;` রিসেট করা আবশ্যক, কারণ লাইব্রেরি ফাংশন সফল হলে `errno` নিজে থেকে ০ করে না।",
              en: "Always reset `errno = 0;` right before `strtol` because standard library calls never clear a prior `errno`.",
            },
            {
              bn: "`end` পয়েন্টারটি সংখ্যা শেষ হওয়ার ঠিক পরের ক্যারেক্টারকে নির্দেশ করে—তাই `\"128px\"` দিলে `*end` হবে `'p'` এবং তুমি সহজেই বাতিল করতে পারবে।",
              en: "`end` points to the first unparsed character, making it trivial to reject junk suffixes like `\"128px\"`.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "সতর্কতা: টাইপ ও কনস্ট্যান্টের ৪টি জরুরি চিহ্ন",
          en: "Watch Out: Four Crucial Type & Constant Symbols",
        },
        items: [
          {
            symbol: "sizeof(x)",
            context: { bn: "অপারেটর (ফাংশন নয়!)", en: "Compile-time operator (not a function)" },
            meaning: {
              bn: "`sizeof`-এর ভেতরে লেখা এক্সপ্রেশন সাধারণত ইভ্যালুয়েট হয় না—যেমন `sizeof(i++)` লিখলে `i`-এর মান বাড়বে না!",
              en: "Operands of `sizeof` (for non-VLA types) are not evaluated—`sizeof(i++)` does NOT increment `i`.",
            },
          },
          {
            symbol: "size_t / %zu",
            context: { bn: "আনসাইনড সাইজ টাইপ", en: "Unsigned size type" },
            meaning: {
              bn: "সাবধান: `for (size_t i = n; i >= 0; i--)` হলো **অসীম লুপ**, কারণ `size_t` কখনো ০-এর নিচে নামে না (`0 - 1` র‍্যাপ করে `SIZE_MAX` হয়)!",
              en: "Warning: counting down with `size_t i >= 0; i--` loops forever because `0 - 1` wraps to `SIZE_MAX`.",
            },
          },
          {
            symbol: "100U / 100LL",
            context: { bn: "ইন্টিজার সাফিক্স", en: "Integer literal suffixes" },
            meaning: {
              bn: "`U` সংখ্যাটিকে `unsigned` এবং `LL` সংখ্যাটিকে `long long` (কমপক্ষে ৬৪ বিট) হিসেবে নির্ধারণ করে।",
              en: "`U` marks an unsigned constant; `LL` ensures at least 64-bit `long long` width.",
            },
          },
          {
            symbol: "PRId32 / PRIu64",
            context: { bn: "`<inttypes.h>` ম্যাক্রো", en: "`<inttypes.h>` format macros" },
            meaning: {
              bn: "`int32_t` ও `uint64_t`-কে সব অপারেটিং সিস্টেমে ওয়ার্নিং ছাড়া প্রিন্ট করার স্ট্যান্ডার্ড উপায়।",
              en: "Portable string macros for printing `int32_t` and `uint64_t` with zero `-Wformat` warnings across OSes.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "sizeof(int32_t)",
          type: "size_t",
          value: "4",
          explanation: {
            bn: "৩২ বিট = ঠিক ৪ বাইট; সব আর্কিটেকচারে অভিন্ন।",
            en: "32 bits divided by 8 bits per byte equals exactly 4 bytes everywhere.",
          },
        },
        {
          expr: "(uint8_t)(255U + 1U)",
          type: "uint8_t",
          value: "0",
          explanation: {
            bn: "আনসাইনড মডিউলো অ্যারিথমেটিক (`256 % 256 = 0`)—সম্পূর্ণ নির্ধারিত ও নিরাপদ।",
            en: "Well-defined unsigned modulo `2^8` arithmetic: `256 % 256 == 0`.",
          },
        },
        {
          expr: "strtol(\"42px\", &end, 10)",
          type: "long",
          value: "42 (with *end == 'p')",
          explanation: {
            bn: "শুরুতে বৈধ সংখ্যা `42` পড়ে এবং `end`-কে `'p'`-এর ঠিকানায় সেট করে যাতে তুমি অতিরিক্ত আবর্জনা ধরতে পারো।",
            en: "Parses leading `42` in base 10 and sets `end` to `'p'` so your validation logic can reject trailing junk.",
          },
        },
        {
          expr: "INT_MAX",
          type: "int (<limits.h>)",
          value: "2147483647 (32-bit int)",
          explanation: {
            bn: "সাইনড `int`-এর সর্বোচ্চ মান (`2^31 - 1`); এর সাথে `1` যোগ করলেই UB।",
            en: "Maximum signed `int` (`2^31 - 1` on typical 32-bit `int` systems); adding `1` triggers UB.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "নিরাপদ ডেটা টাইপ ও ইনপুট পাইপলাইন",
        en: "Safe Data Types & Input Validation Pipeline",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: আনবাউন্ডেড `scanf(\"%s\", name)` → বাফার ওভারফ্লো সিকিউরিটি ছিদ্র!",
            en: "Trap 1: Unbounded `scanf(\"%s\", name)` → Buffer Overflow Vulnerability",
          },
          severity: "security",
          lang: "c",
          incorrectCode: `#include <stdio.h>

int main(void) {
    char name[8];
    scanf("%s", name); /* typing 20 chars smashes the stack! */
    printf("Hi %s\\n", name);
    return 0;
}`,
          errorOutput: `*** stack smashing detected ***: terminated
Aborted (core dumped)`,
          correctCode: `#include <stdio.h>
#include <string.h>

int main(void) {
    char name[8];
    if (fgets(name, sizeof name, stdin) != NULL) {
        name[strcspn(name, "\\n")] = '\\0';
        printf("Hi %s\\n", name);
    }
    return 0;
}`,
          explanation: {
            bn: "`scanf(\"%s\", name)` জানেই না `name` মাত্র ৮ বাইট বড়! `fgets(name, sizeof name, stdin)` সর্বোচ্চ `sizeof(name) - 1` অক্ষর পড়ে এবং শেষে `'\\0'` নিশ্চিত করে।",
            en: "`scanf(\"%s\")` ignores buffer size and overwrites adjacent stack memory. `fgets` caps reads to `sizeof(name) - 1` bytes plus `'\\0'`.",
          },
        },
        {
          title: {
            bn: "Trap 2: সাইনড ইন্টিজার ওভারফ্লো UB → `-fsanitize=undefined` দিয়ে ধরা",
            en: "Trap 2: Signed Integer Overflow UB → Caught by UBSan",
          },
          severity: "crash",
          lang: "c",
          incorrectCode: `#include <limits.h>
#include <stdio.h>

int main(void) {
    int x = INT_MAX;
    int y = x + 1; /* Undefined Behavior! */
    printf("%d\\n", y);
    return 0;
}`,
          errorOutput: `overflow.c:6:15: runtime error: signed integer overflow: 2147483647 + 1 cannot be represented in type 'int'`,
          correctCode: `#include <limits.h>
#include <stdint.h>
#include <stdio.h>

int main(void) {
    int64_t x = INT_MAX;
    int64_t y = x + 1; /* safely fits in 64-bit signed integer */
    printf("%lld\\n", (long long)y);
    return 0;
}`,
          explanation: {
            bn: "সাইনড ওভারফ্লো হলে `-O2` অপ্টিমাইজার অদ্ভুত কোড তৈরি করতে পারে। প্রশস্ত টাইপ (`int64_t`) ব্যবহার করো বা আগে বাউন্ড চেক করো, এবং ডেভেলপমেন্টে `-fsanitize=undefined` চালাও।",
            en: "Use a wider type (`int64_t`) or pre-check bounds before arithmetic, and run tests under `-fsanitize=undefined` so UB fails loudly.",
          },
        },
        {
          title: {
            bn: "Trap 3: `char` দিয়ে `getchar()` রাখা → `EOF` চিনতে ব্যর্থ হওয়া",
            en: "Trap 3: Storing `getchar()` in `char` Instead of `int` → Broken `EOF` Check",
          },
          severity: "crash",
          lang: "c",
          incorrectCode: `#include <stdio.h>

int main(void) {
    char ch; /* BUG: on ARM/unsigned char platforms, ch can NEVER equal EOF (-1)! */
    while ((ch = getchar()) != EOF) {
        putchar(ch);
    }
    return 0;
}`,
          errorOutput: `warning: comparison is always true due to limited range of data type [-Wtype-limits]`,
          correctCode: `#include <stdio.h>

int main(void) {
    int ch; /* getchar() returns int so all 256 byte values + EOF (-1) fit */
    while ((ch = getchar()) != EOF) {
        putchar(ch);
    }
    return 0;
}`,
          explanation: {
            bn: "`getchar()` এর রিটার্ন টাইপ `int`, `char` নয়—কারণ একে ২৫৬টি বাইট মান (`0..255`) *এবং* বাড়তি `EOF` (`-1`) আলাদাভাবে ধারণ করতে হয়। `unsigned char` প্ল্যাটফর্মে (যেমন ARM Linux) `ch != EOF` অসীম লুপ তৈরি করে!",
            en: "`getchar()` returns `int` to distinguish every unsigned byte (`0..255`) from `EOF` (`-1`). Storing it in `char` breaks on unsigned-char architectures like ARM.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "ডেটা মডেল (`LP64` বনাম `LLP64`), Two's Complement ও UBSan",
          en: "Data Models (`LP64` vs `LLP64`), Two's Complement & UBSan",
        },
        intro: {
          bn: "ক্রস-প্ল্যাটফর্ম C কোড লেখার সময় অপারেটিং সিস্টেমভেদে টাইপের সাইজ কেন বদলায় তা জানা সিনিয়র সিস্টেমস ইঞ্জিনিয়ারের চিহ্ন।",
          en: "Understanding platform data models explains why code that runs on Linux sometimes breaks silently on Windows.",
        },
        blocks: [
          {
            title: {
              bn: "১. ৬৪-বিট ডেটা মডেল: Linux/macOS (`LP64`) বনাম Windows (`LLP64`)",
              en: "1. 64-Bit Data Models: Unix (`LP64`) vs Windows (`LLP64`)",
            },
            body: {
              bn: "`LP64` (Linux/macOS x86_64 ও ARM64)-এ `int` = ৪ বাইট, কিন্তু `long` ও পয়েন্টার = ৮ বাইট। অন্যদিকে ৬৪-বিট Windows (`LLP64`)-এ পয়েন্টার ও `long long` = ৮ বাইট হলেও `long` মাত্র **৪ বাইট**! এজন্যই পোর্টেবল কোডে `<stdint.h>` (`int64_t`) এবং `size_t` অপরিহার্য।",
              en: "On 64-bit Linux/macOS (`LP64`), `long` and pointers are 8 bytes. On 64-bit Windows (`LLP64`), `long` stays **4 bytes** while `long long` and pointers are 8 bytes. `<stdint.h>` eliminates this portability hazard completely.",
            },
          },
          {
            title: {
              bn: "২. UndefinedBehaviorSanitizer (`-fsanitize=undefined`)",
              en: "2. Catching Invisible UB with `-fsanitize=undefined`",
            },
            body: {
              bn: "ডিবাগ ও টেস্ট বিল্ডে `-fsanitize=undefined -fno-omit-frame-pointer -g` যোগ করলে সাইনড ওভারফ্লো, শূন্য দিয়ে ভাগ, অবৈধ বিট-শিফট এবং নাল ডিরেফারেন্স সাথে সাথে লাইন নম্বরসহ ধরা পড়ে।",
              en: "Adding `-fsanitize=undefined -g` instruments your debug binary to report signed overflow, division by zero, and bad shifts at the exact offending line.",
            },
            lang: "c",
            code: `/* Recommended debug sanitizer build:
 * gcc -Wall -Wextra -std=c17 -g -fsanitize=undefined app.c -o app
 */`,
          },
          {
            title: {
              bn: "৩. `<inttypes.h>`-এর পূর্ণ পরিবার: `PRId64`, `PRIu64` ও `SCNd64` (Beej Ch. 37, পৃ. ২৬৫–২৬৮)",
              en: "3. Full `<inttypes.h>` Family: `PRId64`, `PRIu64`, `SCNd64` & `INT64_C` (Beej Ch. 37, pp. 265–268)",
            },
            body: {
              bn: "শুধু `int64_t` লিখলেই পোর্টেবল হয় না — Linux (`LP64`)-এ এটি `long` (`%ld`) কিন্তু Windows (`LLP64`)-এ `long long` (`%lld`)! তাই প্রিন্টে `PRId64`/`PRIu64` (`PRIx64`, `PRIdLEAST16`, `PRIdMAX`), কনস্ট্যান্টে `INT64_C(x)`/`UINT64_C(x)`, আর `scanf` ব্যবহার করতেই হলে `SCNd64`/`SCNu64` ম্যাক্রো ব্যবহার করো। মনে রেখো, `int_leastN_t` ও `int_fastN_t` সর্বত্র বাধ্যতামূলক হলেও `intN_t` কেবল প্যাডিংবিহীন two's-complement সিস্টেমেই নিশ্চিত।",
              en: "Using `int64_t` alone is not portable in format strings: it maps to `long` (`%ld`) on `LP64` Unix but `long long` (`%lld`) on `LLP64` Windows. Always pair fixed-width types with `PRId64`/`PRIu64`/`PRIx64` for `printf`, `SCNd64`/`SCNu64` for `scanf`, and `INT64_C(x)`/`UINT64_C(x)` for literal constants (noting `int_leastN_t`/`int_fastN_t` are always guaranteed, while exact `intN_t` requires no padding and two's complement).",
            },
          },
        ],
        checklist: [
          {
            bn: "নির্দিষ্ট বিট প্রস্থ দরকার হলে `int`/`long`-এর বদলে `<stdint.h>` (`int32_t`, `uint64_t`) ব্যবহার করো।",
            en: "Use `<stdint.h>` (`int32_t`, `uint64_t`) whenever an exact integer width is required.",
          },
          {
            bn: "`sizeof` ও অ্যারের দৈর্ঘ্যের জন্য সবসময় `size_t` ও `%zu` ব্যবহার করো।",
            en: "Use `size_t` and `%zu` consistently for sizes, counts, and `sizeof` results.",
          },
          {
            bn: "ইউজার ইনপুটে `scanf(\"%s\")` পরিহার করে `fgets` + `strtol` দিয়ে বাউন্ড ও ত্রুটি যাচাই করো।",
            en: "Replace unbounded `scanf` with `fgets` + `strtol` (checking `errno` and `endptr`).",
          },
          {
            bn: "সাইনড ইন্টিজার ওভারফ্লো ধরতে নিয়মিত `-fsanitize=undefined` চালিয়ে টেস্ট করো।",
            en: "Test with `-fsanitize=undefined` to catch signed overflow and subtle UB early.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: নিরাপদ পোর্ট নম্বর ভ্যালিডেটর (`port_parse.c`)",
          en: "Mini Challenge: Safe TCP Port Validator (`port_parse.c`)",
        },
        prompt: {
          bn: "`fgets` (বা টেস্ট স্ট্রিং) + `strtol` ব্যবহার করে একটি ফাংশন লেখো যা ইউজারের দেওয়া টেক্সটকে `uint16_t` পোর্ট নম্বরে (`1` থেকে `65535`) রূপান্তর করবে। খালি স্ট্রিং, অক্ষরযুক্ত টেক্সট (`\"8080a\"`), ০, ঋণাত্মক সংখ্যা এবং `65535`-এর বড় সংখ্যা সবগুলোই নিরাপদে বাতিল করতে হবে।",
          en: "Write a validator using `fgets` + `strtol` that parses a text line into a `uint16_t` TCP port (`1..65535`), cleanly rejecting empty input, trailing characters (`\"8080a\"`), zero, negative values, and numbers above `65535`.",
        },
        hint: {
          bn: "`errno = 0;` করে `strtol` চালাও, তারপর চেক করো `end != buf`, `*end == '\\n' || *end == '\\0'`, `errno != ERANGE`, এবং `val >= 1 && val <= 65535`।",
          en: "Reset `errno = 0`, call `strtol`, then verify `end != buf`, `*end` is `'\\n'` or `'\\0'`, `errno != ERANGE`, and `1 <= val <= 65535`.",
        },
        lang: "c",
        sampleSolution: `#include <errno.h>
#include <inttypes.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>

static int parse_port(const char *line, uint16_t *port_out) {
    char *end = NULL;
    errno = 0;
    long val = strtol(line, &end, 10);

    if (end == line || (*end != '\\n' && *end != '\\0')) {
        return 0;
    }
    if (errno == ERANGE || val < 1 || val > 65535) {
        return 0;
    }
    *port_out = (uint16_t)val;
    return 1;
}

int main(void) {
    const char *cases[] = {"443\\n", "0\\n", "70000\\n", "80http\\n"};
    for (size_t i = 0; i < 4; i++) {
        uint16_t port = 0;
        if (parse_port(cases[i], &port)) {
            printf("Valid port: %" PRIu16 "\\n", port);
        } else {
            printf("Invalid port input #%zu\\n", i + 1);
        }
    }
    return 0;
}`,
      },
      nextBridge: {
        text: {
          bn: "ডেটা টাইপ ও নিরাপদ ইনপুট এখন তোমার হাতের মুঠোয়! এবার প্রোগ্রামকে সিদ্ধান্ত নিতে ও পুনরাবৃত্তি করতে শেখানোর পালা—পরের লেসনে আমরা দেখব C-এর অপারেটর প্রিসিডেন্স, `= vs ==` বাগ, `switch` ফলথ্রু, লুপ এবং শর্ট-সার্কিট গার্ড (`p != NULL && *p > 0`)।",
          en: "With safe types and validated input locked in, it's time to give your programs decision-making and loops—next up: operator precedence, `= vs ==`, `switch` fallthrough, loops, and short-circuit guards.",
        },
        nextSlug: "c-operators-control-flow",
        nextTitle: {
          bn: "অপারেটর, প্রিসিডেন্স ও কন্ট্রোল ফ্লো",
          en: "Operators, Precedence & Control Flow",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 34: c-operators-control-flow
  // =========================================================================
  {
    slug: "c-operators-control-flow",
    stageId: 1,
    order: 34,
    codeMode: "c-only",
    cCurriculumTier: 0,
    title: {
      bn: "অপারেটর, প্রিসিডেন্স, শর্ট-সার্কিট ও কন্ট্রোল ফ্লো",
      en: "Operators, Precedence, Short-Circuiting & Control Flow",
    },
    shortTitle: {
      bn: "অপারেটর ও কন্ট্রোল ফ্লো",
      en: "Operators & Control Flow",
    },
    summary: {
      bn: "অপারেটর প্রিসিডেন্স, ইন্টিজার ডিভিশন ট্র্যাপ, `= vs ==` বাগ (`-Wall` ধরে!), `<stdbool.h>`, `if/else`, `switch` (`break` ফলথ্রু ট্র্যাপ), `while`/`do-while`/`for`, এবং শর্ট-সার্কিট ইভ্যালুয়েশন (`p != NULL && *p > 0`)।",
      en: "Master operator precedence, the integer division trap, `= vs ==` (caught by `-Wall`), `<stdbool.h>`, `if/else`, `switch` fallthrough traps, `while`/`do-while`/`for`, and short-circuit evaluation (`p != NULL && *p > 0`).",
    },
    readMinutes: 13,
    difficulty: "Beginner",
    prerequisites: ["c-variables-types-conversions"],
    whyItMatters: {
      bn: "বাস্তব জীবনের অসংখ্য বিখ্যাত নিরাপত্তা ত্রুটি (যেমন `if (uid = 0)` দিয়ে রুট অ্যাক্সেস বা `switch`-এ `break` ভুলে যাওয়া) তৈরি হয়েছে C-এর কন্ট্রোল ফ্লো ও অপারেটর ফাঁদ থেকে! প্রিসিডেন্স, `<stdbool.h>`, `break`, এবং শর্ট-সার্কিট গার্ড ভালোভাবে জানলে তুমি চতুর বাগগুলো লেখার মুহূর্তেই আটকাতে পারবে।",
      en: "Some of the most famous security vulnerabilities in history stemmed from C control-flow traps—`if (uid = 0)`, missing braces, or silent `switch` fallthrough. Mastering precedence, `<stdbool.h>`, and short-circuit guards turns C's sharp edges into reliable tools.",
    },
    mentalModel: {
      heading: {
        bn: "C-তে সত্য-মিথ্যা হলো ০ বনাম নন-জিরো, আর `&&`/`||` হলো বাম-থেকে-ডান নিরাপত্তা গেট",
        en: "Truth in C Is Zero vs Non-Zero, and `&&`/`||` Are Left-to-Right Safety Gates",
      },
      paragraphs: [
        {
          bn: "C-তে প্রতিটি এক্সপ্রেশনের একটি মান আছে—এমনকি অ্যাসাইনমেন্ট `x = 5`-এরও মান হলো `5`! আর যেকোনো কন্ডিশনে **`0` মানে মিথ্যা (false)** এবং **শূন্য ছাড়া যেকোনো মান (যেমন `1`, `-3`, বা বৈধ পয়েন্টার) মানে সত্য (true)**। আধুনিক C17-এ পরিষ্কার কোডের জন্য `<stdbool.h>` যুক্ত করে `bool`, `true`, `false` ব্যবহার করো।",
          en: "Every expression in C produces a value—even assignment `x = 5` evaluates to `5`! In any branch or loop condition, **`0` is false** and **any non-zero value is true**. Include `<stdbool.h>` in C17 so boolean intent is crystal clear with `bool`, `true`, and `false`.",
        },
        {
          bn: "লজিক্যাল `&&` এবং `||` কেবল সত্য-মিথ্যা যাচাই করে না—এরা **শর্ট-সার্কিট (short-circuit)** গ্যারান্টি দেয়। `A && B`-এ যদি `A` মিথ্যা (`0`) হয়, তবে `B` **কখনোই রান হয় না**! তাই `if (p != NULL && *p > 0)` বা `if (n != 0 && sum / n > 50)` লেখা শতভাগ নিরাপদ: বাম পাশ ব্যর্থ হলে ডান পাশের বিপজ্জনক অপারেশনটি ঘটবেই না।",
          en: "Logical `&&` and `||` guarantee **left-to-right short-circuit evaluation**. In `A && B`, if `A` is false (`0`), `B` is **never evaluated**. That makes guards like `if (p != NULL && *p > 0)` and `if (n != 0 && sum / n > 50)` completely safe.",
        },
        {
          bn: "`switch` স্টেটমেন্ট দেখতে `if/else if`-এর মতো হলেও এটি আসলে একটি **জাম্প টেবিল**: ম্যাচ করা `case` লেবেলে লাফ দিয়ে ঢোকার পর `break;` না পাওয়া পর্যন্ত নিচের সব `case` চুপচাপ চলতেই থাকে (**fallthrough**)। তাই প্রতিটি `case`-এর শেষে `break;` দেওয়া (অথবা ইচ্ছাকৃত হলে স্পষ্ট কমেন্ট লেখা) বাধ্যতামূলক।",
          en: "A `switch` statement acts like a jump table rather than isolated blocks: once execution jumps to a matching `case`, it **falls through** into subsequent cases until it hits `break;` or `return`. Always terminate cases with `break;`.",
        },
      ],
      analogy: {
        bn: "`&&` হলো বিমানবন্দরের দুটি সিকিউরিটি চেকপোস্ট: প্রথম গেটেই পাসপোর্ট (`p != NULL`) না থাকলে দ্বিতীয় গেটে ব্যাগ স্ক্যান (`*p > 0`) করতে যাওয়ার প্রশ্নই ওঠে না! আর `switch`-এর `break` হলো ট্রেনের স্টপেজ—ব্রেক না কষলে ট্রেন পরের স্টেশনগুলোর ওপর দিয়ে সোজা চলে যাবে।",
        en: "`&&` is a two-stage airport checkpoint: if your passport (`p != NULL`) fails gate 1, gate 2 (`*p > 0`) is never even reached. And `break` in a `switch` is the train brake—without it, execution rolls straight through the next station.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: নিচের দুটি লাইন চালালে `result` ও `avg`-এর মান কী প্রিন্ট হবে?\n```c\nint x = 0;\ndouble avg = 5 / 2;\nprintf(\"avg=%.1f, eq=%d\\n\", avg, (x == 0));\n```",
        en: "Predict first: what prints for `avg` and `eq`?\n```c\nint x = 0;\ndouble avg = 5 / 2;\nprintf(\"avg=%.1f, eq=%d\\n\", avg, (x == 0));\n```",
      },
      answer: {
        bn: "`avg=2.0, eq=1`! কারণ `5` ও `2` দুটিই `int`—তাই `5 / 2` আগে পূর্ণসংখ্যার ভাগ হয়ে `2` হয়, তারপর `double`-এ গিয়ে `2.0` হয় (`2.5` নয়!)। আর `x == 0` সত্য হওয়ায় C-তে এর মান `1`।",
        en: "`avg=2.0, eq=1`! Both `5` and `2` are `int`, so `5 / 2` truncates to `2` *before* converting to `double` (`2.0`). And `x == 0` is true, which yields `1`.",
      },
    },
    visualizerId: "big-o",
    visualizerIntro: {
      bn: "তোমার লেখা `for` ও `while` লুপ কতবার ঘুরবে তার ওপরই প্রোগ্রামের গতি নির্ভর করে—একটি লুপ `O(n)` আর নেস্টেড লুপ `O(n^2)`! নিচের গ্রাফে দেখে নাও লুপের ধাপ বাড়ার সাথে সাথে অপারেশন সংখ্যা কীভাবে বাড়ে।",
      en: "Every `for` and `while` loop directly shapes runtime scaling—a single loop is `O(n)` while nested loops jump to `O(n^2)`. Explore how iteration counts scale below.",
    },
    codeExample: {
      title: {
        bn: "`<stdbool.h>`, `switch`, লুপ এবং শর্ট-সার্কিট গার্ড (`p != NULL && *p > 0`)",
        en: "`<stdbool.h>`, `switch`, Loops & Short-Circuit Guard (`p != NULL && *p > 0`)",
      },
      description: {
        bn: "সঠিক ডাবল ডিভিশন, `switch` + `break`, শর্ট-সার্কিট পয়েন্টার/ডিভিশন গার্ড এবং তিনটি লুপ (`for`, `while`, `do-while`) একসাথে দেখো।",
        en: "Combines floating-point division, safe `switch` with `break`, short-circuit guards, and `for`/`while`/`do-while` loops in clean C17.",
      },
      c: {
        code: `#include <stdbool.h>
#include <stdio.h>

int main(void) {
    int total = 7, count = 2;
    double avg = (count != 0) ? ((double)total / count) : 0.0;
    printf("Exact avg = %.2f\\n", avg);

    /* Short-circuit guard prevents NULL dereference */
    int score = 88;
    const int *ptr = &score;
    bool passed = (ptr != NULL && *ptr >= 60);
    printf("Passed: %s\\n", passed ? "true" : "false");

    /* switch with explicit break + default */
    char grade = 'B';
    switch (grade) {
        case 'A':
            printf("Tier: Distinction\\n");
            break;
        case 'B':
            printf("Tier: Merit\\n");
            break;
        default:
            printf("Tier: Standard\\n");
            break;
    }

    /* for loop sum 1..5 */
    int sum = 0;
    for (int i = 1; i <= 5; i++) {
        sum += i;
    }

    /* do-while always runs at least once */
    int attempts = 0;
    do {
        attempts++;
    } while (attempts < 1);

    printf("Sum(1..5) = %d, attempts = %d\\n", sum, attempts);
    return 0;
}`,
        note: {
          bn: "`ptr` যদি `NULL` হতো, তবুও `ptr != NULL && *ptr >= 60` নিরাপদে `false` রিটার্ন করত—ডান পাশের `*ptr` কখনোই রান হতো না।",
          en: "Even if `ptr` were `NULL`, `ptr != NULL && *ptr >= 60` safely short-circuits to `false` without dereferencing `ptr`.",
        },
        runCmd: "gcc -Wall -Wextra -std=c17 control_flow.c -o control_flow && ./control_flow",
      },
      rust: {
        code: `// C-only foundation lesson.
// Equivalent Rust uses match (no fallthrough) and strict bool conditions.`,
        note: {
          bn: "এই লেসনটি সম্পূর্ণ C-কেন্দ্রিক। উপরের C ট্যাবটি দেখো।",
          en: "This lesson focuses exclusively on C.",
        },
        runCmd: "gcc -Wall -Wextra -std=c17 control_flow.c -o control_flow && ./control_flow",
      },
      csharp: {
        code: `// C-only foundation lesson.
// Equivalent C# enforces bool conditions and forbids switch fallthrough.`,
        note: {
          bn: "এই লেসনটি সম্পূর্ণ C-কেন্দ্রিক। উপরের C ট্যাবটি দেখো।",
          en: "This lesson focuses exclusively on C.",
        },
        runCmd: "gcc -Wall -Wextra -std=c17 control_flow.c -o control_flow && ./control_flow",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "ইন্টিজার ডিভিশন ভগ্নাংশ কেটে ফেলে", en: "Integer Division Truncates Toward Zero" },
        detail: {
          bn: "`5 / 2` হলো `2`। দশমিক ফল পেতে অন্তত একটি অপারেন্ডকে আগে `(double)` বানাও: `(double)a / b`।",
          en: "`5 / 2` yields `2`. Cast at least one operand before dividing (`(double)a / b`) when you need decimals.",
        },
      },
      {
        title: { bn: "`=` হলো অ্যাসাইনমেন্ট, `==` হলো তুলনা", en: "`=` Assigns, `==` Compares" },
        detail: {
          bn: "`if (x = 0)` বৈধ C সিনট্যাক্স কিন্তু মারাত্মক বাগ! `-Wall` (`-Wparentheses`) এই ভুল সাথে সাথেই ধরিয়ে দেয়।",
          en: "`if (x = 0)` compiles as assignment, not comparison. `-Wall` (`-Wparentheses`) catches this mistake immediately.",
        },
      },
      {
        title: { bn: "`switch`-এ `break;` ভুলে যেও না", en: "Never Forget `break;` in `switch`" },
        detail: {
          bn: "`break;` না দিলে নিচের `case`-গুলোতে এক্সিকিউশন ঢুকে পড়ে; সবসময় `default:` কেসও রাখো।",
          en: "Omitting `break;` causes silent fallthrough into the next `case`. Always handle `default:` too.",
        },
      },
      {
        title: { bn: "শর্ট-সার্কিট গার্ড আগে, বিপজ্জনক কাজ পরে", en: "Put the Safety Guard on the Left of `&&`" },
        detail: {
          bn: "`p != NULL && *p > 0` এবং `d != 0 && x / d > 1` লেখো—বাম পাশ মিথ্যা হলে ডান পাশ কখনোই চলে না।",
          en: "Write `p != NULL && *p > 0` and `d != 0 && x / d > 1` so the right side never executes when unsafe.",
        },
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "c-t0-l3-q1",
        question: {
          bn: "`double r = 7 / 2;` স্টেটমেন্টটির পর `r`-এর মান কত হবে?",
          en: "After executing `double r = 7 / 2;`, what is the value of `r`?",
        },
        options: [
          { bn: "`3.5`", en: "`3.5`" },
          { bn: "`3.0`", en: "`3.0`" },
          { bn: "`4.0`", en: "`4.0`" },
          { bn: "কম্পাইল এরর", en: "A compile error" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "ডান পাশের `7 / 2` দুটিই `int` হওয়ায় প্রথমে পূর্ণসংখ্যার ভাগ হয়ে `3` হয়, তারপর `double` ভ্যারিয়েবল `r`-এ `3.0` হিসেবে জমা হয়।",
          en: "`7 / 2` performs integer division yielding `3`, which is then widened to `3.0` on assignment to `r`.",
        },
      },
      {
        id: "c-t0-l3-q2",
        question: {
          bn: "`int ok = 1; if (ok = 0) { printf(\"A\"); } else { printf(\"B\"); }` চালালে কী হবে?",
          en: "What happens when `int ok = 1; if (ok = 0) { printf(\"A\"); } else { printf(\"B\"); }` runs?",
        },
        options: [
          { bn: "`A` প্রিন্ট হবে এবং `ok` থাকবে `1`", en: "It prints `A` and `ok` stays `1`" },
          { bn: "কিছুই প্রিন্ট হবে না", en: "Nothing prints" },
          { bn: "এটি সবসময় সিনট্যাক্স এরর", en: "It is always a syntax error in C" },
          { bn: "`ok`-এ `0` অ্যাসাইন হবে, শর্তটি মিথ্যা হবে, এবং `B` প্রিন্ট হবে (আর `-Wall` ওয়ার্নিং দেবে)", en: "`ok` is assigned `0`, the condition evaluates to false (`0`), and `B` prints (while `-Wall` warns)" },
        ],
        correctIndex: 3,
        explanation: {
          bn: "অ্যাসাইনমেন্ট `ok = 0` নিজেই `0` (মিথ্যা) রিটার্ন করে, তাই `else` ব্লক চলে। `-Wall` এর `-Wparentheses` ওয়ার্নিং এই কুখ্যাত বাগ ধরে দেয়।",
          en: "Assignment `ok = 0` sets `ok` to `0` and evaluates to `0` (false), taking the `else` branch. `-Wall` warns via `-Wparentheses`.",
        },
      },
      {
        id: "c-t0-l3-q3",
        question: {
          bn: "`p` যদি `NULL` হয়, তবে `if (p != NULL && *p > 0)` ক্র্যাশ না করে নিরাপদে মিথ্যা হয় কেন?",
          en: "When `p` is `NULL`, why does `if (p != NULL && *p > 0)` safely evaluate to false instead of crashing?",
        },
        options: [
          { bn: "`&&` বাম থেকে ডানে শর্ট-সার্কিট করে—`p != NULL` মিথ্যা (`0`) হলে `*p > 0` কখনোই ইভ্যালুয়েট হয় না", en: "`&&` short-circuits left-to-right—since `p != NULL` is false, `*p > 0` is never evaluated" },
          { bn: "C-তে `NULL` ডিরেফারেন্স করা বৈধ", en: "Dereferencing `NULL` is valid in C" },
          { bn: "কম্পাইলার `*p > 0` কোডটি মুছে দেয়", en: "The compiler deletes `*p > 0` permanently" },
          { bn: "`<stdbool.h>` ক্র্যাশ আটকে দেয়", en: "`<stdbool.h>` catches null dereferences" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "C স্ট্যান্ডার্ড গ্যারান্টি দেয় `&&` প্রথমে বাম অপারেন্ড ইভ্যালুয়েট করে; সেটি `0` হলে ডান পাশ স্কিপ করা হয়।",
          en: "C guarantees `&&` evaluates its left operand first and skips the right operand whenever the left is `0`.",
        },
      },
      {
        id: "c-t0-l3-q4",
        question: {
          bn: "`switch (x)`-এ `x == 1` হলে এবং `case 1:`-এ `break;` না থাকলে কী ঘটবে?",
          en: "In `switch (x)` when `x == 1`, what happens if `case 1:` omits `break;`?",
        },
        options: [
          { bn: "শুধু `case 1` চলেই `switch` শেষ হয়ে যাবে", en: "Only `case 1` runs and the `switch` exits automatically" },
          { bn: "এক্সিকিউশন চুপচাপ নিচের `case 2`-এর কোডের ভেতরেও ঢুকে পড়বে (fallthrough)", en: "Execution silently falls through and also runs `case 2`'s body" },
          { bn: "কম্পাইল এরর হবে", en: "It fails to compile in C17" },
          { bn: "লুপ অসীম হয়ে যাবে", en: "It triggers an infinite loop" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "C-তে `switch` কেসগুলো অটোমেটিক ব্রেক করে না; `break;` না পাওয়া পর্যন্ত নিচের কেসগুলোও চলতে থাকে। `-Wextra` এ `-Wimplicit-fallthrough` চালু করে।",
          en: "C `switch` labels do not implicitly break; control falls straight into the next case until `break` or `return`.",
        },
      },
      {
        id: "c-t0-l3-q5",
        question: {
          bn: "শর্ত শুরুতেই মিথ্যা হলেও কোন লুপের বডি অন্তত **১ বার** চলবেই?",
          en: "Which loop guarantees its body executes at least **once**, even if the condition starts out false?",
        },
        options: [
          { bn: "`for` লুপ", en: "`for` loop" },
          { bn: "`while` লুপ", en: "`while` loop" },
          { bn: "`do { ... } while (cond);` লুপ", en: "`do { ... } while (cond);` loop" },
          { bn: "কোনো লুপই নয়", en: "None of them" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "`do-while` হলো exit-controlled লুপ—প্রথমে বডি ১ বার চালায়, তারপর নিচে `while (cond);` যাচাই করে। মেনু প্রম্পট বা রিট্রাই লুপে এটি দারুণ কাজের।",
          en: "`do-while` tests its condition *after* running the body, guaranteeing at least one execution—ideal for CLI prompts.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Beej's Guide to C Programming (v1.1.2) — Ch. 3: Operators & Flow Control",
        author: "Brian 'Beej' Hall",
        section: { bn: "অপারেটর, `if`, `switch`, `while`, `do-while`, এবং `for` (পৃ. ১১–২৫; PDF পৃ. ২১–৩৫)", en: "Operators, boolean logic, `switch`, and loops (pp. 11–25; PDF pp. 21–35)" },
        isFree: true,
        url: "https://beej.us/guide/bgc/html/split/variables-and-statements.html",
      },
      {
        title: "W3Schools — C Operators, Booleans, Switch & Loops",
        author: "W3Schools",
        section: { bn: "সহজ উদাহরণসহ সব অপারেটর ও কন্ট্রোল ফ্লো", en: "Hands-on examples of operators, `switch`, and loops" },
        isFree: true,
        url: "https://www.w3schools.com/c/c_operators.php",
      },
      {
        title: "GCC Online Documentation — `-Wparentheses` & `-Wimplicit-fallthrough`",
        author: "GNU Project",
        section: { bn: "`= vs ==` ও `switch` ফলথ্রু ধরার ওয়ার্নিং", en: "Compiler warnings for assignment-in-condition and switch fallthrough" },
        isFree: true,
        url: "https://gcc.gnu.org/onlinedocs/gcc/Warning-Options.html",
      },
      {
        title: "C Programming: A Modern Approach (2nd Ed.)",
        author: "K. N. King",
        section: { bn: "Ch. 4–6: Expressions, Selection Statements, and Loops", en: "Ch. 4–6: Expressions, Selection Statements, and Loops" },
        isFree: false,
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "কন্ট্রোল ফ্লো ও অপারেটরের ৫টি জরুরি শব্দ",
          en: "Five Key Terms for Operators & Control Flow",
        },
        intro: {
          bn: "C-এর শর্ত ও লুপের ভেতরের নিয়মগুলো নিখুঁতভাবে বুঝতে এই ৫টি শব্দ মনে রাখো।",
          en: "Understand these five terms and C's expressions and branches will never surprise you.",
        },
        terms: [
          {
            term: "Operator Precedence",
            meaning: {
              bn: "বন্ধনী না থাকলে কোন অপারেটর আগে হিসাব হবে তার ক্রম (যেমন `*` আগে, `+` পরে; আবার `==` আগে, `&` পরে!)।",
              en: "The priority rule deciding which operator binds tighter when parentheses are omitted.",
            },
          },
          {
            term: "Integer Division",
            meaning: {
              bn: "দুটি পূর্ণসংখ্যা ভাগ করলে দশমিক অংশ সম্পূর্ণ কেটে বাদ যাওয়া (যেমন `5 / 2 == 2`, `-5 / 2 == -2`)।",
              en: "Division between two integers truncates any fractional part toward zero (`5 / 2 == 2`).",
            },
          },
          {
            term: "<stdbool.h>",
            meaning: {
              bn: "C99/C17 হেডার যা `bool`, `true` (`1`), ও `false` (`0`) সরবরাহ করে যাতে শর্তের কোড পড়া সহজ হয়।",
              en: "Standard header defining `bool`, `true`, and `false` for clear boolean logic in C17.",
            },
          },
          {
            term: "Short-Circuit Evaluation",
            meaning: {
              bn: "`&&` বা `||`-এর বাম পাশেই ফলাফল চূড়ান্ত হয়ে গেলে ডান পাশের এক্সপ্রেশন একেবারেই না চালানো।",
              en: "Skipping evaluation of the right operand of `&&` or `||` once the left operand determines the result.",
            },
          },
          {
            term: "Switch Fallthrough",
            meaning: {
              bn: "`switch`-এ একটি `case`-এর পর `break;` না থাকলে স্বয়ংক্রিয়ভাবে পরের `case`-এর কোডও চলতে থাকা।",
              en: "Control flowing directly from one `switch` case into the next when no `break` or `return` stops it.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "প্রথম চেষ্টা: এক কোডে ৩টি ক্লাসিক C বাগ (`5/2`, `= vs ==`, `break` ছাড়া `switch`)",
          en: "First Attempt: Three Classic C Bugs in One Snippet",
        },
        intro: {
          bn: "নিচের ছোট কোডটিতে প্রতিটি লাইনই বৈধ C—তবু তিনটি আলাদা লজিক বাগ একসাথে ফলাফল উল্টে দিয়েছে!",
          en: "Every line below is legal C syntax—yet three classic traps corrupt the output completely.",
        },
        lang: "c",
        code: `#include <stdio.h>

int main(void) {
    int role = 0; /* 0 = guest, 1 = admin */
    double half = 5 / 2;

    if (role = 1) { /* BUG 1: assignment instead of == */
        printf("Admin granted! half=%.1f\\n", half); /* BUG 2: 2.0 */
    }

    int level = 1;
    switch (level) {
        case 1:
            printf("Level 1 ");
            /* BUG 3: missing break! */
        case 2:
            printf("Level 2\\n");
            break;
    }
    return 0;
}`,
        output: `Admin granted! half=2.0
Level 1 Level 2`,
        whyItFailed: [
          {
            bn: "`role = 1` গেস্ট ইউজারকে চুপচাপ অ্যাডমিন বানিয়ে দিয়ে `1` (সত্য) রিটার্ন করেছে! `role == 1` হওয়া উচিত ছিল।",
            en: "`role = 1` overwrote `role` with `1` and evaluated to true instead of comparing with `==`.",
          },
          {
            bn: "`5 / 2` পূর্ণসংখ্যার ভাগ হয়ে `2.0` হয়েছে (`5.0 / 2.0` হলে `2.5` হতো)।",
            en: "`5 / 2` performed integer division giving `2.0` instead of `2.5`.",
          },
          {
            bn: "`case 1`-এর পর `break;` না থাকায় `Level 1`-এর পর `Level 2`-ও প্রিন্ট হয়ে গেছে।",
            en: "Without `break;`, `case 1` silently fell through into `case 2`.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: অপারেটর প্রিসিডেন্স ও সঠিক ভগ্নাংশ ভাগ",
            en: "Step 1: Operator Precedence & Avoiding Integer Division",
          },
          explain: {
            bn: "সন্দেহ হলেই বন্ধনী `()` দাও—বিশেষ করে বিটওয়াইজ `&` ও `|`-এর সাথে `==` ব্যবহারের সময় (কারণ C-তে `==`-এর প্রিসিডেন্স `&`-এর চেয়ে বেশি!)।",
            en: "Parenthesize complex expressions—especially bitwise `&` and `|` mixed with `==`, because `==` binds tighter than `&` in C!",
          },
          lang: "c",
          code: `#include <stdio.h>

int main(void) {
    int correct = 17, total = 20;
    double pct = ((double)correct / total) * 100.0;

    unsigned int flags = 0x05; /* bits 0 and 2 set */
    int bit2_on = ((flags & 0x04U) != 0U);

    printf("Score: %.1f%% | bit2_on: %d\\n", pct, bit2_on);
    return 0;
}`,
          output: `Score: 85.0% | bit2_on: 1`,
          breakdown: [
            {
              bn: "যদি `flags & 0x04U != 0U` লিখতে (বন্ধনী ছাড়া), কম্পাইলার সেটিকে `flags & (0x04U != 0U)` ধরে `flags & 1` হিসাব করত!",
              en: "Without parentheses, `flags & 0x04U != 0U` parses as `flags & (0x04U != 0U)`—a notorious C precedence trap.",
            },
            {
              bn: "`(double)correct / total` বাম অপারেন্ডকে ডাবল করায় ডান অপারেন্ডও ডাবলে উন্নীত হয়।",
              en: "Casting `correct` to `double` promotes the entire division to floating-point.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: `<stdbool.h>`, `if / else if / else` এবং ব্রেস `{}` শৃঙ্খলা",
            en: "Step 2: `<stdbool.h>`, `if / else if / else` & Always Using Braces `{}`",
          },
          explain: {
            bn: "এক লাইনের `if`-এও `{}` ব্যবহার করলে ইনডেন্টেশন বিভ্রান্তি ও বিখ্যাত `goto fail` জাতীয় নিরাপত্তা বাগ কখনোই ঘটতে পারে না।",
            en: "Always wrap `if`/`else` bodies in `{}` so adding a second statement later can never silently execute unconditionally.",
          },
          lang: "c",
          code: `#include <stdbool.h>
#include <stdio.h>

int main(void) {
    int temp_c = 38;
    bool has_fever = (temp_c >= 38);

    if (temp_c >= 40) {
        printf("Alert: Critical high temperature\\n");
    } else if (has_fever) {
        printf("Warning: Fever detected (%d C)\\n", temp_c);
    } else {
        printf("Normal temperature\\n");
    }
    return 0;
}`,
          output: `Warning: Fever detected (38 C)`,
          breakdown: [
            {
              bn: "`bool has_fever` শুধু `0` বা `1` ধারণ করে; নন-জিরো যেকোনো মান `bool`-এ রাখলে স্বয়ংক্রিয়ভাবে `1` (`true`) হয়।",
              en: "Assigning any non-zero value to a `bool` normalizes it to `1` (`true`).",
            },
            {
              bn: "উপরের শর্ত সত্য হলে নিচের `else if` ও `else` আর চেকই করা হয় না।",
              en: "Branches are mutually exclusive—the first true condition wins and skips the rest.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: `switch`, `break;` এবং `default:`",
            en: "Step 3: Clean `switch` Dispatch with `break;` and `default:`",
          },
          explain: {
            bn: "`switch` কেবল পূর্ণসংখ্যা বা `char`/`enum` মানের ওপর কাজ করে। একাধিক মান একই কাজ করলে ইচ্ছাকৃতভাবে খালি `case` পাশাপাশি রাখা যায়।",
            en: "`switch` works on integer/character/`enum` expressions. Empty grouped cases cleanly share one handler when intentional.",
          },
          lang: "c",
          code: `#include <stdio.h>

int main(void) {
    int http_code = 404;

    switch (http_code) {
        case 200:
        case 201:
            printf("2xx Success\\n");
            break;
        case 404:
            printf("404 Not Found\\n");
            break;
        case 500:
            printf("500 Server Error\\n");
            break;
        default:
            printf("Other status: %d\\n", http_code);
            break;
    }
    return 0;
}`,
          output: `404 Not Found`,
          breakdown: [
            {
              bn: "`case 200:` এর নিচে কোনো স্টেটমেন্ট না রেখে `case 201:` লেখা হলো পরিষ্কার ও গ্রহণযোগ্য grouped fallthrough।",
              en: "Stacking empty `case 200:` above `case 201:` is idiomatic C and triggers no `-Wimplicit-fallthrough` warning.",
            },
            {
              bn: "`default:` সব অপ্রত্যাশিত মান ধরে ফেলে, যাতে অজানা ইনপুট চুপচাপ বাদ না পড়ে।",
              en: "`default:` safely catches unexpected inputs instead of silently doing nothing.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: `for`, `while`, `do-while` এবং শর্ট-সার্কিট গার্ড",
            en: "Step 4: Loops (`for`, `while`, `do-while`) & Short-Circuit Safety Guards",
          },
          explain: {
            bn: "নির্দিষ্ট সংখ্যক ধাপের জন্য `for`, অজানা থামার শর্তের জন্য `while`, অন্তত ১ বার চালানোর জন্য `do-while`, এবং নিরাপদ কন্ডিশনের জন্য `&&` শর্ট-সার্কিট ব্যবহার করো।",
            en: "Pick `for` for counted loops, `while` for condition-driven loops, `do-while` for run-at-least-once loops, and `&&` for safe compound guards.",
          },
          lang: "c",
          code: `#include <stdio.h>

int main(void) {
    int items[] = {10, 0, 25, 5};
    int target = 100;

    for (size_t i = 0; i < 4; i++) {
        /* Short-circuit avoids division by zero when items[i] == 0 */
        if (items[i] != 0 && target / items[i] >= 4) {
            printf("Index %zu qualifies (%d/%d = %d)\\n",
                   i, target, items[i], target / items[i]);
        }
    }
    return 0;
}`,
          output: `Index 0 qualifies (100/10 = 10)
Index 2 qualifies (100/25 = 4)
Index 3 qualifies (100/5 = 20)`,
          breakdown: [
            {
              bn: "`i == 1`-এ `items[1]` হলো `0`। `items[i] != 0` মিথ্যা হওয়ায় `target / items[i]` (শূন্য দিয়ে ভাগ = ক্র্যাশ!) কখনোই চালানো হয়নি।",
              en: "At `i == 1`, `items[1]` is `0`; short-circuiting skips `target / items[i]` and prevents a divide-by-zero crash.",
            },
            {
              bn: "`continue` বর্তমান ধাপ স্কিপ করে পরের ধাপে যায়, আর `break` পুরো লুপ থেকে বের করে দেয়।",
              en: "`continue` jumps to the next iteration, whereas `break` exits the enclosing loop immediately.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "সতর্কতা: কন্ট্রোল ফ্লো-এর ৪টি বিপজ্জনক সিম্বল জুটি",
          en: "Watch Out: Four Easily Confused Operator Pairs",
        },
        items: [
          {
            symbol: "= vs ==",
            context: { bn: "অ্যাসাইনমেন্ট বনাম সমতা", en: "Assignment vs equality" },
            meaning: {
              bn: "`=` মান বসায়; `==` সমান কি না যাচাই করে। শর্তের ভেতরে `=` লিখলে `-Wall` ওয়ার্নিং দেয়।",
              en: "`=` mutates the variable; `==` compares without modifying. `-Wall` flags unparenthesized `=` inside `if`.",
            },
          },
          {
            symbol: "&& vs &",
            context: { bn: "লজিক্যাল AND বনাম বিটওয়াইজ AND", en: "Logical AND vs bitwise AND" },
            meaning: {
              bn: "`&&` শর্ট-সার্কিট করে এবং `0`/`1` দেয়; `&` দুটি অপারেন্ডই চালায় এবং প্রতিটি বিটে AND করে। `p != NULL & *p > 0` মারাত্মক ক্র্যাশ!",
              en: "`&&` short-circuits; `&` evaluates BOTH sides and operates bit-by-bit. Never use `&` as a null guard!",
            },
          },
          {
            symbol: "a / b",
            context: { bn: "ইন্টিজার বনাম ফ্লোট ভাগ", en: "Integer vs floating division" },
            meaning: {
              bn: "অপারেন্ডের টাইপ ঠিক করে ভাগটি পূর্ণসংখ্যার হবে না ভগ্নাংশের—বাম পাশে `double` ভ্যারিয়েবল থাকলেই ভাগটি ডাবল হয় না।",
              en: "Operand types—not the destination variable's type—decide whether division truncates.",
            },
          },
          {
            symbol: "case X: ... break;",
            context: { bn: "`switch` লেবেল", en: "`switch` branch termination" },
            meaning: {
              bn: "`break;` না থাকলে কন্ট্রোল পরের `case`-এ গড়িয়ে পড়ে। প্রতিটি কেস `break;` বা `return;` দিয়ে শেষ করো।",
              en: "Without `break;` or `return;`, execution falls straight into the next case.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "5 / 2",
          type: "int",
          value: "2",
          explanation: {
            bn: "দুটি `int` ভাগ করলে দশমিক অংশ বাদ পড়ে `2` হয়।",
            en: "Integer division drops the `.5` remainder, yielding `2`.",
          },
        },
        {
          expr: "5.0 / 2",
          type: "double",
          value: "2.5",
          explanation: {
            bn: "`5.0` একটি `double` হওয়ায় `2`-ও `2.0`-এ রূপান্তর হয়ে সঠিক `2.5` দেয়।",
            en: "`5.0` is `double`, promoting `2` to `2.0` for exact floating-point division.",
          },
        },
        {
          expr: "(flags & 0x04U) != 0U",
          type: "int (0 or 1)",
          value: "1 if bit 2 is set",
          explanation: {
            bn: "বন্ধনী দিয়ে `&` আগে চালানোয় বিটমাস্ক চেক নিখুঁতভাবে কাজ করে।",
            en: "Explicit parentheses force bitwise `&` before `!=`, testing bit 2 cleanly.",
          },
        },
        {
          expr: "p != NULL && *p > 0",
          type: "int (0 or 1)",
          value: "0 safely when p == NULL",
          explanation: {
            bn: "বাম পাশ মিথ্যা হলে ডান পাশ স্কিপ হওয়ায় `NULL` ডিরেফারেন্স কখনোই ঘটে না।",
            en: "Short-circuiting guarantees `*p` is dereferenced only when `p` is non-null.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "কীভাবে C প্রতিটি শর্ত ও লুপ ইভ্যালুয়েট করে?",
        en: "How C Evaluates Conditions, Branches & Loops",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: `if (is_admin = 1)` বাগ → `-Wall` (`-Wparentheses`) ধরে দেয়",
            en: "Trap 1: `if (is_admin = 1)` Bug → Caught by `-Wall`",
          },
          severity: "security",
          lang: "c",
          incorrectCode: `#include <stdio.h>

int main(void) {
    int is_admin = 0;
    if (is_admin = 1) {
        printf("Access granted!\\n");
    }
    return 0;
}`,
          errorOutput: `auth.c:5:9: warning: suggest parentheses around assignment used as truth value [-Wparentheses]`,
          correctCode: `#include <stdio.h>

int main(void) {
    int is_admin = 0;
    if (is_admin == 1) {
        printf("Access granted!\\n");
    }
    return 0;
}`,
          explanation: {
            bn: "একটিমাত্র `=` বাদ পড়ায় অথেনটিকেশন বাইপাস হয়ে যাচ্ছে! `-Wall -Werror` ব্যবহার করলে এই ওয়ার্নিং বিল্ডই থামিয়ে দেয়।",
            en: "A single missing `=` creates an authentication bypass. `-Wall` catches it via `-Wparentheses`.",
          },
        },
        {
          title: {
            bn: "Trap 2: `switch`-এ `break;` ভুলে যাওয়া → `-Wimplicit-fallthrough`",
            en: "Trap 2: Missing `break;` in `switch` → `-Wimplicit-fallthrough`",
          },
          severity: "crash",
          lang: "c",
          incorrectCode: `#include <stdio.h>

int main(void) {
    int cmd = 1;
    switch (cmd) {
        case 1:
            printf("Saving file...\\n");
        case 2:
            printf("Deleting file!\\n");
            break;
    }
    return 0;
}`,
          errorOutput: `switch_bug.c:7:13: warning: this statement may fall through [-Wimplicit-fallthrough=]`,
          correctCode: `#include <stdio.h>

int main(void) {
    int cmd = 1;
    switch (cmd) {
        case 1:
            printf("Saving file...\\n");
            break;
        case 2:
            printf("Deleting file!\\n");
            break;
        default:
            printf("Unknown command\\n");
            break;
    }
    return 0;
}`,
          explanation: {
            bn: "`Save` কমান্ড চালালে `break` না থাকায় ফাইল সেভ হয়েই সাথে সাথে ডিলিট হয়ে যেত! `-Wextra` এই বিপদ আগেই ধরিয়ে দেয়।",
            en: "Without `break;`, choosing Save silently falls through into Delete! `-Wextra` flags implicit fallthrough.",
          },
        },
        {
          title: {
            bn: "Trap 3: শর্ট-সার্কিট গার্ডের ক্রম উল্টে দেওয়া → `SIGSEGV` ক্র্যাশ",
            en: "Trap 3: Reversing Short-Circuit Guard Order → `SIGSEGV` Crash",
          },
          severity: "crash",
          lang: "c",
          incorrectCode: `#include <stdio.h>

int main(void) {
    int *p = NULL;
    if (*p > 0 && p != NULL) { /* Dereferences NULL FIRST! */
        printf("Positive\\n");
    }
    return 0;
}`,
          errorOutput: `Segmentation fault (core dumped)`,
          correctCode: `#include <stdio.h>

int main(void) {
    int *p = NULL;
    if (p != NULL && *p > 0) { /* Guard checked FIRST */
        printf("Positive\\n");
    }
    return 0;
}`,
          explanation: {
            bn: "`&&` বাম থেকে ডানে চলে—তাই `*p > 0` বামে রাখলে `p != NULL` চেক হওয়ার আগেই `NULL` ডিরেফারেন্স হয়ে প্রোগ্রাম ক্র্যাশ করে।",
            en: "Because `&&` evaluates left-to-right, placing `*p > 0` first crashes before `p != NULL` ever runs.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "অ্যাডভান্সড নোট: আনসিকোয়েন্সড `i++` UB, লুপের জটিলতা এবং ব্রেসের শৃঙ্খলা",
          en: "Advanced Dive: Unsequenced `i++` UB, Loop Complexity & Brace Discipline",
        },
        intro: {
          bn: "কুইজ বা ইন্টারভিউতে প্রায়ই `i = i++ + ++i` জাতীয় প্রশ্ন আসে—আসল C স্ট্যান্ডার্ড উত্তরটি জেনে রাখো।",
          en: "Classic C interviews love trick expressions like `i = i++ + ++i`—here is the true standard answer.",
        },
        blocks: [
          {
            title: {
              bn: "১. একই এক্সপ্রেশনে একটি ভ্যারিয়েবল একাধিকবার বদলানো = UB!",
              en: "1. Modifying a Variable Twice Without Sequencing = UB!",
            },
            body: {
              bn: "`int y = i++ + ++i;` বা `a[i] = i++;` এর কোনো নির্দিষ্ট উত্তর নেই—এটি সরাসরি **Undefined Behavior**! GCC ও Clang ভিন্ন ফল দিতে পারে। পরিষ্কারভাবে দুটি আলাদা স্টেটমেন্টে লেখো।",
              en: "Expressions like `i++ + ++i` or `a[i] = i++` have NO defined result—they are **Undefined Behavior** (`-Wsequence-point`). Split mutations onto separate statements.",
            },
            lang: "c",
            code: `/* BAD (Undefined Behavior, -Wsequence-point):
 * int y = i++ + ++i;
 *
 * GOOD (clear, unambiguous):
 */
int i = 5;
int first = i;
i += 2;
int y = first + i;`,
          },
          {
            title: {
              bn: "২. লুপের সময় জটিলতা (`O(n)` বনাম `O(n^2)`)",
              en: "2. Loop Iteration Budget (`O(n)` vs `O(n^2)`)",
            },
            body: {
              bn: "`n = 100,000` হলে একটি `for` লুপ মাত্র ১ লক্ষ ধাপে মিলিসেকেন্ডে শেষ হয়, কিন্তু নেস্টেড `for` লুপ ১০ বিলিয়ন ধাপ নিয়ে কয়েক সেকেন্ড আটকে থাকবে। লুপ লেখার সময়ই `break` বা ভালো অ্যালগরিদম দিয়ে অপ্রয়োজনীয় ধাপ কমাও।",
              en: "For `n = 100,000`, a single loop runs in microseconds (`O(n)`), while a nested loop executes 10 billion steps (`O(n^2)`). Always reason about loop bounds as you write them.",
            },
          },
        ],
        checklist: [
          {
            bn: "ভগ্নাংশের ফলাফল চাইলে ভাগের আগেই অন্তত একটি অপারেন্ড `(double)` কাস্ট করো।",
            en: "Cast an operand to `(double)` before dividing whenever fractional output is needed.",
          },
          {
            bn: "প্রতিটি `if`, `else`, `for`, `while`-এ সবসময় `{}` ব্রেস ব্যবহার করো।",
            en: "Use `{}` braces on every `if`, `else`, `for`, and `while` block without exception.",
          },
          {
            bn: "`switch`-এ প্রতিটি কেসে `break;` এবং শেষে `default:` যুক্ত করো।",
            en: "Terminate every `switch` case with `break;` (or `return;`) and include a `default:` branch.",
          },
          {
            bn: "`&&` গার্ডে সবসময় নিরাপত্তা চেক (`p != NULL`, `d != 0`) বাম পাশে রাখো।",
            en: "Always place null/zero guards on the left side of `&&` so short-circuiting protects the right side.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: শর্ট-সার্কিট নিরাপদ CLI অপারেশন ডিসপ্যাচার (`calc.c`)",
          en: "Mini Challenge: Short-Circuit Safe CLI Operation Dispatcher (`calc.c`)",
        },
        prompt: {
          bn: "একটি `switch`-ভিত্তিক ফাংশন লেখো যা দুটি `int` (`a`, `b`) এবং একটি অপারেটর `char` (`'+'`, `'-'`, `'*'`, `'/'`) নেবে। ভাগের ক্ষেত্রে `b != 0` চেক করে `(double)a / b` প্রিন্ট করবে, `b == 0` হলে এরর দেখাবে, অজানা অপারেটর `default:`-এ ধরবে, এবং একটি `for` লুপ দিয়ে ৪টি টেস্ট কেস চালাবে।",
          en: "Write a `switch`-based calculator helper taking two `int` values and a `char` op (`+`, `-`, `*`, `/`). Guard against division by zero, print exact `(double)a / b` for `/`, handle invalid ops in `default:`, and run 4 test cases in a `for` loop.",
        },
        hint: {
          bn: "`case '/':` এর ভেতরে `if (b == 0)` চেক করে এরর প্রিন্ট করো, নাহলে `(double)a / b` প্রিন্ট করো; প্রতিটি কেসে `break;` দাও।",
          en: "Inside `case '/':`, guard `if (b == 0)` before dividing `(double)a / b`, and end every case with `break;`.",
        },
        lang: "c",
        sampleSolution: `#include <stdio.h>

static void run_op(int a, char op, int b) {
    switch (op) {
        case '+':
            printf("%d + %d = %d\\n", a, b, a + b);
            break;
        case '-':
            printf("%d - %d = %d\\n", a, b, a - b);
            break;
        case '*':
            printf("%d * %d = %d\\n", a, b, a * b);
            break;
        case '/':
            if (b != 0) {
                printf("%d / %d = %.2f\\n", a, b, (double)a / b);
            } else {
                printf("%d / %d = Error (division by zero)\\n", a, b);
            }
            break;
        default:
            printf("Unknown operator: %c\\n", op);
            break;
    }
}

int main(void) {
    const char ops[] = {'+', '/', '/', '%'};
    const int rhs[] = {3, 2, 0, 2};
    for (size_t i = 0; i < 4; i++) {
        run_op(7, ops[i], rhs[i]);
    }
    return 0;
}`,
      },
      nextBridge: {
        text: {
          bn: "কন্ট্রোল ফ্লো ও অপারেটর এখন তোমার নিয়ন্ত্রণে! এবার বড় প্রোগ্রামকে পরিষ্কার ফাংশনে ভাগ করার, স্ট্যাক ফ্রেম ও স্কোপ বোঝার, এবং অ্যারে-কে ফাংশনে পাঠানোর সময় ঘটে যাওয়া বিখ্যাত **Array Decay** ও **Out-of-Bounds UB** (`-fsanitize=address`) জয় করার পালা!",
          en: "With operators and control flow mastered, let's organize programs into functions, trace stack frames and scope, and conquer C's infamous array decay and out-of-bounds UB with AddressSanitizer.",
        },
        nextSlug: "c-functions-scope-arrays",
        nextTitle: {
          bn: "ফাংশন, স্কোপ, স্ট্যাক ফ্রেম ও অ্যারে",
          en: "Functions, Scope, Stack Frames & Arrays",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 35: c-functions-scope-arrays
  // =========================================================================
  {
    slug: "c-functions-scope-arrays",
    stageId: 1,
    order: 35,
    codeMode: "c-only",
    cCurriculumTier: 0,
    title: {
      bn: "ফাংশন, স্কোপ, স্ট্যাক ফ্রেম ও অ্যারে (Decay ও Out-of-Bounds UB)",
      en: "Functions, Scope, Stack Frames & Arrays (Decay & Out-of-Bounds UB)",
    },
    shortTitle: {
      bn: "ফাংশন, স্কোপ ও অ্যারে",
      en: "Functions, Scope & Arrays",
    },
    summary: {
      bn: "ফাংশন প্রোটোটাইপ, pass-by-value ও Stack Frames, block/file/`static` স্কোপ, 1D/2D অ্যারে, `sizeof(arr) / sizeof(arr[0])` বনাম ফাংশনে অ্যারে ডিকে (decay) ফাঁদ, এবং `-fsanitize=address` দিয়ে out-of-bounds UB ধরা।",
      en: "Master function prototypes, pass-by-value & stack frames, block/file/`static` scope, 1D/2D arrays, `sizeof(arr) / sizeof(arr[0])` vs the function-parameter array decay pitfall, and catching out-of-bounds UB with `-fsanitize=address`.",
    },
    readMinutes: 15,
    difficulty: "Beginner",
    prerequisites: ["c-operators-control-flow"],
    whyItMatters: {
      bn: "C-তে দুটি জিনিস নতুনদের সবচেয়ে বেশি চমকে দেয়: (১) ফাংশনের ভেতর ভ্যারিয়েবল বদলালে `main`-এর আসল ভ্যারিয়েবল বদলায় না (Pass-by-Value), আর (২) ফাংশনে অ্যারে পাঠালে `sizeof(arr)` আর পুরো অ্যারের সাইজ দেয় না—বরং ৮ বাইটের পয়েন্টার সাইজ দেয় (**Array Decay**)! এর সাথে অ্যারের বাউন্ড পেরিয়ে লিখলে C কোনো এরর দেয় না, চুপচাপ স্ট্যাক নষ্ট করে। এই লেসনটি তোমাকে পয়েন্টার-দুনিয়ায় ঢোকার আগে সম্পূর্ণ প্রস্তুত করবে।",
      en: "Two realities shock every C newcomer: modifying a parameter never changes the caller's variable (strict pass-by-value), and passing an array to a function decays it into a pointer so `sizeof(arr)` returns 8 bytes instead of the array's size! Plus, C performs zero bounds checks—out-of-bounds writes silently corrupt memory unless you know how to guard them and run AddressSanitizer.",
    },
    mentalModel: {
      heading: {
        bn: "স্ট্যাক ফ্রেম = ফাংশনের অস্থায়ী ওয়ার্কবেঞ্চ, আর অ্যারে = পাশাপাশি সাজানো মেমোরি স্লট",
        en: "A Stack Frame Is a Temporary Workbench; an Array Is Contiguous Slots in RAM",
      },
      paragraphs: [
        {
          bn: "যখন `main` কোনো ফাংশন কল করে, তখন CPU কল-স্ট্যাকে ওই ফাংশনের জন্য একটি নতুন **Stack Frame** তৈরি করে এবং প্রতিটি আর্গুমেন্টের একটি **কপি** (Pass-by-Value) সেই ফ্রেমে বসিয়ে দেয়। ফাংশন রিটার্ন করামাত্রই পুরো স্ট্যাক ফ্রেমটি মুছে যায়—তাই লোকাল ভ্যারিয়েবল বা লোকাল অ্যারে ফাংশনের বাইরে টিকে থাকে না (যদি না `static` হয়)।",
          en: "Every function call pushes a fresh **Stack Frame** onto the call stack, holding a **copy** of each argument (pass-by-value) and the function's local variables. The moment the function returns, its stack frame is popped—so local variables cease to exist unless declared `static`.",
        },
        {
          bn: "C-তে অ্যারে (`int scores[5]`) হলো RAM-এ পরপর সাজানো সমজাতীয় বাইটের ব্লক—কোনো গোপন `length` ফিল্ড এর ভেতর থাকে না! যে স্কোপে অ্যারেটি ডিক্লেয়ার করা হয়েছে, সেখানে `sizeof(scores) / sizeof(scores[0])` নিখুঁতভাবে উপাদান সংখ্যা (`5`) দেয়।",
          en: "A C array (`int scores[5]`) is just contiguous elements in RAM with NO hidden length metadata attached. Inside the scope where it is declared, `sizeof(scores) / sizeof(scores[0])` computes the exact element count (`5`).",
        },
        {
          bn: "কিন্তু যে মুহূর্তে তুমি `scores`-কে একটি ফাংশনে পাঠাও (`sum(scores, 5)`), তখন অ্যারেটি কপি না হয়ে প্রথম উপাদানের ঠিকানায় (**পয়েন্টার `int *`**) রূপান্তরিত হয়ে যায়—একেই বলে **Array Decay**! এ কারণেই ফাংশনের ভেতর `sizeof(arr)` দিলে অ্যারের সাইজ নয়, পয়েন্টারের সাইজ (৬৪-বিটে ৮ বাইট) পাওয়া যায়। তাই C-তে ফাংশনে অ্যারে পাঠালে **সবসময় আলাদা করে `size_t len` প্যারামিটার পাঠাতে হয়**।",
          en: "The moment you pass `scores` to a function, C does NOT copy the array—it decays into a pointer to element 0 (`int *`). Inside the callee, `sizeof(arr)` is the pointer size (8 bytes on 64-bit), NOT the array size! That is why idiomatic C always passes `(const int arr[], size_t len)` together.",
        },
      ],
      analogy: {
        bn: "স্ট্যাক ফ্রেম হলো হোটেলের হোয়াইটবোর্ড—মিটিং (`function`) শেষে বেরিয়ে গেলে বোর্ড মুছে ফেলা হয় (তবে `static` হলো লকার, যা পরের মিটিংয়েও আগের মান ধরে রাখে)। আর অ্যারে ডিকে হলো বাড়ির চাবি (`&arr[0]`) দিয়ে দেওয়া—চাবি হাতে পেলে বোঝা যায় না বাড়িতে কয়টি ঘর আছে, তাই ঘরের সংখ্যা (`size_t len`) মুখে বলে দিতে হয়!",
        en: "A stack frame is a meeting room whiteboard erased as soon as you leave (`static` is a locked drawer that persists). Array decay hands the function the front-door key (`&arr[0]`) without saying how many rooms exist—so you must always pass `size_t len` alongside it.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: ৬৪-বিট মেশিনে (`sizeof(int) == 4`, `sizeof(int *) == 8`) নিচের ফাংশনটি `main`-এর `int data[10]`-এর জন্য কত প্রিন্ট করবে?\n```c\nvoid show_count(int arr[]) {\n    printf(\"%zu\\n\", sizeof(arr) / sizeof(arr[0]));\n}\n```",
        en: "Predict first: on a 64-bit machine (`sizeof(int) == 4`, `sizeof(int *) == 8`), what does this print when passed `int data[10]`?\n```c\nvoid show_count(int arr[]) {\n    printf(\"%zu\\n\", sizeof(arr) / sizeof(arr[0]));\n}\n```",
      },
      answer: {
        bn: "**`2`** (১০ নয়!)। কারণ ফাংশন প্যারামিটারে `int arr[]` কম্পাইলারের চোখে আসলে `int *arr`। তাই `sizeof(arr)` হলো `8` এবং `sizeof(arr[0])` হলো `4`; `8 / 4 = 2`! `-Wall` এখানে `-Wsizeof-array-argument` ওয়ার্নিং দেয়।",
        en: "**`2`** (NOT `10`!). In a function parameter list, `int arr[]` is adjusted by the compiler to `int *arr`. So `sizeof(arr)` is `8` and `sizeof(arr[0])` is `4`, giving `8 / 4 = 2`!",
      },
    },
    visualizerId: "stack-heap",
    visualizerIntro: {
      bn: "প্রতিটি ফাংশন কল হলে কল-স্ট্যাকে কীভাবে নতুন ফ্রেম তৈরি হয় এবং রিটার্ন করলে কীভাবে পপ হয়ে মুছে যায় তা নিচের Stack & Heap ভিজ্যুয়ালাইজারে দেখে নাও।",
      en: "Watch how each function call allocates its own Stack Frame and tears it down on return in the Stack & Heap visualizer below.",
    },
    codeExample: {
      title: {
        bn: "প্রোটোটাইপ, `static` স্কোপ, 1D/2D অ্যারে ও নিরাপদ `(const int[], size_t)` পাসিং",
        en: "Prototypes, `static` Scope, 1D/2D Arrays & Safe `(const int[], size_t)` Passing",
      },
      description: {
        bn: "ফাংশন প্রোটোটাইপ, pass-by-value, লোকাল `static` কাউন্টার, 1D অ্যারের `sizeof` লেন্থ ও 2D রো-মেজর ম্যাট্রিক্স যোগফল—ASan (`-fsanitize=address`) দিয়ে রান করার জন্য প্রস্তুত।",
        en: "Demonstrates prototypes, pass-by-value, a local `static` counter, safe 1D array length passing, and 2D row-major array traversal—built with AddressSanitizer.",
      },
      c: {
        code: `#include <stdio.h>

/* Function prototypes (declarations before main) */
static void try_increment(int x);
static int next_ticket_id(void);
static int sum_array(const int arr[], size_t len);
static int sum_row(size_t rows, const int grid[rows][3], size_t row_idx);

int main(void) {
    int n = 10;
    try_increment(n);
    printf("After pass-by-value: n = %d\\n", n);

    printf("Tickets: #%d, #%d, #%d\\n",
           next_ticket_id(), next_ticket_id(), next_ticket_id());

    int scores[] = {85, 90, 78, 92, 88};
    size_t count = sizeof(scores) / sizeof(scores[0]);
    printf("1D sum (%zu items) = %d\\n", count, sum_array(scores, count));

    int grid[2][3] = {
        {1, 2, 3},
        {4, 5, 6}
    };
    printf("2D row 1 sum = %d\\n", sum_row(2, grid, 1));
    return 0;
}

static void try_increment(int x) {
    x += 1; /* modifies only this stack frame's copy */
    (void)x;
}

static int next_ticket_id(void) {
    static int counter = 100; /* initialized once, persists across calls */
    counter++;
    return counter;
}

static int sum_array(const int arr[], size_t len) {
    int total = 0;
    for (size_t i = 0; i < len; i++) {
        total += arr[i];
    }
    return total;
}

static int sum_row(size_t rows, const int grid[rows][3], size_t row_idx) {
    if (row_idx >= rows) {
        return 0;
    }
    int total = 0;
    for (size_t c = 0; c < 3; c++) {
        total += grid[row_idx][c];
    }
    return total;
}`,
        note: {
          bn: "`-fsanitize=address -g` ফ্ল্যাগ দিয়ে বিল্ড করলে কোনো লুপ ভুল করে `scores[5]` পড়লে বা লিখলে ASan সাথে সাথেই প্রোগ্রাম থামিয়ে এক্সাক্ট লাইন নম্বর দেখিয়ে দেবে।",
          en: "Compiling with `-fsanitize=address -g` turns silent stack out-of-bounds bugs into immediate, line-accurate crash reports.",
        },
        runCmd: "gcc -Wall -Wextra -std=c17 -fsanitize=address -g arrays_fn.c -o arrays_fn && ./arrays_fn",
      },
      rust: {
        code: `// C-only foundation lesson.
// Equivalent Rust passes slices &[i32] that bundle pointer + length together.`,
        note: {
          bn: "এই লেসনটি সম্পূর্ণ C-কেন্দ্রিক। উপরের C ট্যাবটি দেখো।",
          en: "This lesson focuses exclusively on C.",
        },
        runCmd: "gcc -Wall -Wextra -std=c17 -fsanitize=address -g arrays_fn.c -o arrays_fn && ./arrays_fn",
      },
      csharp: {
        code: `// C-only foundation lesson.
// Equivalent C# arrays carry .Length and perform runtime bounds checks.`,
        note: {
          bn: "এই লেসনটি সম্পূর্ণ C-কেন্দ্রিক। উপরের C ট্যাবটি দেখো।",
          en: "This lesson focuses exclusively on C.",
        },
        runCmd: "gcc -Wall -Wextra -std=c17 -fsanitize=address -g arrays_fn.c -o arrays_fn && ./arrays_fn",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "C সর্বদা Pass-by-Value", en: "C Is Strictly Pass-by-Value" },
        detail: {
          bn: "ফাংশনে পাঠানো প্রতিটি আর্গুমেন্ট স্ট্যাক ফ্রেমে কপি হয়। কলারের আসল ভ্যারিয়েবল বদলাতে পয়েন্টার পাঠাতে হয় (পরের লেসনে দেখব!)।",
          en: "Arguments are copied into the callee's stack frame. Mutating a caller's variable requires passing its address (next lesson!).",
        },
      },
      {
        title: { bn: "`static`-এর দুটি অর্থ চিনে রাখো", en: "Know Both Meanings of `static`" },
        detail: {
          bn: "ফাংশনের *ভেতরে* `static` ভ্যারিয়েবল কলজুড়ে মান ধরে রাখে; ফাংশনের *বাইরে* (ফাইল স্কোপে) `static` ফাংশন/ভ্যারিয়েবলকে শুধু সেই `.c` ফাইলে প্রাইভেট রাখে।",
          en: "Inside a function, `static` keeps a variable alive across calls; at file scope, `static` gives internal linkage (private to that `.c` file).",
        },
      },
      {
        title: { bn: "Array Decay-এর পর সবসময় `size_t len` পাঠাও", en: "Always Pair Decayed Arrays with `size_t len`" },
        detail: {
          bn: "`sizeof(arr) / sizeof(arr[0])` শুধু আসল অ্যারের স্কোপেই কাজ করে, ফাংশন প্যারামিটারে নয়!",
          en: "`sizeof(arr) / sizeof(arr[0])` only works in the declaring scope—never on a function parameter!",
        },
      },
      {
        title: { bn: "বাউন্ড চেক না থাকায় ASan চালাও", en: "No Built-in Bounds Checks → Run ASan" },
        detail: {
          bn: "অ্যারের শেষের পরের ঘরে (`arr[len]`) পড়া বা লেখা হলো UB। ডেভেলপমেন্টে `-fsanitize=address -g` সবসময় চালু রাখো।",
          en: "Accessing `arr[len]` is Undefined Behavior. Always test with `-fsanitize=address -g` to catch stack buffer overflows.",
        },
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "c-t0-l4-q1",
        question: {
          bn: "`void bump(int x) { x = x + 5; }` ফাংশনকে `int n = 10; bump(n);` দিয়ে কল করলে `main`-এ `n`-এর মান কী থাকবে?",
          en: "Given `void bump(int x) { x = x + 5; }`, after calling `int n = 10; bump(n);`, what is `n` in `main`?",
        },
        options: [
          { bn: "`10` — কারণ C pass-by-value-তে `n`-এর একটি কপি `bump`-এর স্ট্যাক ফ্রেমে পাঠায়", en: "`10` — because C passes a copy of `n` by value into `bump`'s stack frame" },
          { bn: "`15`", en: "`15`" },
          { bn: "`0`", en: "`0`" },
          { bn: "Undefined Behavior", en: "Undefined Behavior" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "`bump` শুধু তার নিজের লোকাল কপি `x`-কে ১৫ বানায়, যা ফাংশন শেষে মুছে যায়। `main`-এর `n` অপরিবর্তিত (`10`) থাকে।",
          en: "`bump` mutates only its local copy `x`, which disappears when `bump`'s stack frame pops; `n` remains `10`.",
        },
      },
      {
        id: "c-t0-l4-q2",
        question: {
          bn: "৬৪-বিট মেশিনে `int a[10];` অ্যারেটি `void inspect(int arr[])` ফাংশনে পাঠালে ফাংশনের ভেতর `sizeof(arr) / sizeof(arr[0])`-এর মান কত হবে?",
          en: "On a 64-bit platform, when `int a[10]` is passed to `void inspect(int arr[])`, what does `sizeof(arr) / sizeof(arr[0])` evaluate to inside `inspect`?",
        },
        options: [
          { bn: "`10`", en: "`10`" },
          { bn: "`40`", en: "`40`" },
          { bn: "`2` — কারণ `arr` পয়েন্টারে (`int *`, ৮ বাইট) ডিকে হয়ে গেছে এবং `8 / 4 = 2`", en: "`2` — because `arr` decays to `int *` (8 bytes), so `8 / 4 = 2`" },
          { bn: "`0`", en: "`0`" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "ফাংশন প্যারামিটারে `int arr[]` আসলে `int *arr`। তাই অ্যারের আসল দৈর্ঘ্য হারিয়ে যায় এবং অবশ্যই আলাদা `size_t len` পাঠাতে হয়।",
          en: "Array parameters silently adjust to pointers (`int *`). You must pass `size_t len` explicitly.",
        },
      },
      {
        id: "c-t0-l4-q3",
        question: {
          bn: "একটি ফাংশনের ভেতর `static int calls = 0; calls++;` লিখলে প্রতিবার ফাংশন কল করলে কী হয়?",
          en: "What happens when a function contains `static int calls = 0; calls++;` and is called multiple times?",
        },
        options: [
          { bn: "প্রতিবার `calls` আবার `0` হয়ে `1` হয়", en: "`calls` resets to `0` on every call" },
          { bn: "`calls` মাত্র একবার `0` দিয়ে ইনিশিয়ালাইজ হয় এবং পরের কলগুলোতে আগের মান (`1, 2, 3...`) ধরে রাখে", en: "`calls` is initialized to `0` once and retains its updated value (`1, 2, 3...`) across calls" },
          { bn: "এটি অন্য ফাংশন থেকেও সরাসরি অ্যাক্সেস করা যায়", en: "Any other function can access `calls` directly by name" },
          { bn: "এটি কম্পাইল এরর দেয়", en: "It causes a compile error" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "লোকাল `static` ভ্যারিয়েবলের **স্কোপ** শুধু ওই ফাংশনের ভেতরেই সীমাবদ্ধ, কিন্তু এর **লাইফটাইম** পুরো প্রোগ্রাম জুড়ে (স্ট্যাটিক ডেটা সেগমেন্টে থাকে, স্ট্যাক ফ্রেমে নয়)।",
          en: "A local `static` variable keeps block scope (visible only inside the function) but has static storage duration lasting the entire program.",
        },
      },
      {
        id: "c-t0-l4-q4",
        question: {
          bn: "`int m[2][3]` 2D অ্যারেটি RAM-এ কোন ক্রমে পাশাপাশি সাজানো থাকে?",
          en: "In what memory order are elements of `int m[2][3]` laid out in RAM?",
        },
        options: [
          { bn: "Column-major: `m[0][0], m[1][0], m[0][1], m[1][1]...`", en: "Column-major: `m[0][0], m[1][0], m[0][1], m[1][1]...`" },
          { bn: "উল্টো ক্রমে `m[1][2]` থেকে শুরু হয়ে", en: "In reverse order starting from `m[1][2]`" },
          { bn: "এলোমেলো হিপ লোকেশনে", en: "Scattered randomly across the heap" },
          { bn: "Row-major: `m[0][0], m[0][1], m[0][2], m[1][0], m[1][1], m[1][2]`", en: "Row-major: `m[0][0], m[0][1], m[0][2], m[1][0], m[1][1], m[1][2]`" },
        ],
        correctIndex: 3,
        explanation: {
          bn: "C-তে 2D অ্যারে হলো 'অ্যারের অ্যারে'—তাই পুরো রো ০ আগে, তারপর রো ১ পাশাপাশি বসে (**Row-Major Order**)। রো ধরে লুপ চালালে CPU ক্যাশ হিট সর্বোচ্চ হয়!",
          en: "C 2D arrays are arrays of arrays stored in contiguous **row-major order**, making row-by-row iteration cache-friendly.",
        },
      },
      {
        id: "c-t0-l4-q5",
        question: {
          bn: "স্ট্যাক অ্যারেতে out-of-bounds লেখা (`arr[5] = 99;` যখন দৈর্ঘ্য ৫) রানটাইমে সাথে সাথে ধরতে কোন GCC/Clang ফ্ল্যাগ ব্যবহার করবে?",
          en: "Which GCC/Clang flag catches stack array out-of-bounds accesses (`arr[5] = 99;` on length-5 array) loudly at runtime?",
        },
        options: [
          { bn: "`-O3`", en: "`-O3`" },
          { bn: "`-fsanitize=address` (AddressSanitizer)", en: "`-fsanitize=address` (AddressSanitizer)" },
          { bn: "`-E`", en: "`-E`" },
          { bn: "`-std=c99`", en: "`-std=c99`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "AddressSanitizer (`-fsanitize=address -g`) প্রতিটি স্ট্যাক অ্যারের চারপাশে রেডজোন বসায়—১ বাইট বাইরে গেলেই সাথে সাথে `stack-buffer-overflow` রিপোর্ট দেয়।",
          en: "AddressSanitizer surrounds stack arrays with poisoned redzones, halting immediately on any out-of-bounds read or write with a full stack trace.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Beej's Guide to C Programming (v1.1.2) — Ch. 4: Functions",
        author: "Brian 'Beej' Hall",
        section: { bn: "ফাংশন প্রোটোটাইপ, pass-by-value এবং স্কোপ (পৃ. ২৬–৩০; PDF পৃ. ৩৬–৪০)", en: "Function prototypes, pass-by-value, and empty parameter lists (pp. 26–30; PDF pp. 36–40)" },
        isFree: true,
        url: "https://beej.us/guide/bgc/html/split/functions.html",
      },
      {
        title: "Beej's Guide to C Programming (v1.1.2) — Ch. 6: Arrays",
        author: "Brian 'Beej' Hall",
        section: { bn: "1D/2D অ্যারে, `sizeof` ও Array Decay-এর পূর্ণ ব্যাখ্যা (পৃ. ৩৯–৪৭; PDF পৃ. ৪৯–৫৭)", en: "1D/2D arrays, `sizeof`, out-of-bounds UB, and passing arrays (pp. 39–47; PDF pp. 49–57)" },
        isFree: true,
        url: "https://beej.us/guide/bgc/html/split/arrays.html",
      },
      {
        title: "W3Schools — C Functions, Scope & Arrays",
        author: "W3Schools",
        section: { bn: "ফাংশন, ভ্যারিয়েবল স্কোপ ও মাল্টিডাইমেনশনাল অ্যারে", en: "Beginner reference for C functions, scope, and arrays" },
        isFree: true,
        url: "https://www.w3schools.com/c/c_arrays.php",
      },
      {
        title: "GCC Online Documentation — AddressSanitizer (`-fsanitize=address`)",
        author: "GNU Project",
        section: { bn: "মেমোরি বাউন্ড ওভারফ্লো ধরার অফিশিয়াল স্যানিটাইজার গাইড", en: "Official compiler guide for AddressSanitizer" },
        isFree: true,
        url: "https://gcc.gnu.org/onlinedocs/gcc/Instrumentation-Options.html",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "ফাংশন ও অ্যারের আগে ৫টি মূল শব্দ",
          en: "Five Core Terms for Functions, Scope & Arrays",
        },
        intro: {
          bn: "এই ৫টি শব্দ বুঝলেই তুমি C-এর মেমোরি ও পয়েন্টার অধ্যায়ে নির্ভয়ে পা রাখতে পারবে।",
          en: "Master these five terms to bridge cleanly from C basics into pointers and dynamic memory.",
        },
        terms: [
          {
            term: "Function Prototype",
            meaning: {
              bn: "বডি ছাড়া ফাংশনের হেডার ঘোষণা (`int add(int a, int b);`), যা কম্পাইলারকে আগেই প্যারামিটার ও রিটার্ন টাইপ জানিয়ে দেয়।",
              en: "A forward declaration of a function's name, return type, and parameter types so the compiler can type-check calls.",
            },
          },
          {
            term: "Stack Frame",
            meaning: {
              bn: "প্রতিটি ফাংশন কলের জন্য কল-স্ট্যাকে তৈরি হওয়া অস্থায়ী মেমোরি ব্লক, যেখানে প্যারামিটার কপি ও লোকাল ভ্যারিয়েবল থাকে।",
              en: "The temporary call-stack region allocated for one function invocation's parameters and local variables.",
            },
          },
          {
            term: "Pass-by-Value",
            meaning: {
              bn: "ফাংশনে আর্গুমেন্টের আসল ভ্যারিয়েবল নয়, তার মানের একটি কপি পাঠানো—ফলে কলারের মান অক্ষুণ্ণ থাকে।",
              en: "Passing a copy of an argument's value so modifications inside the function do not affect the caller's variable.",
            },
          },
          {
            term: "Array Decay",
            meaning: {
              bn: "এক্সপ্রেশন বা ফাংশন আর্গুমেন্টে একটি অ্যারে স্বয়ংক্রিয়ভাবে তার প্রথম উপাদানের পয়েন্টারে (`&arr[0]`) রূপান্তরিত হওয়া।",
              en: "Automatic conversion of an array expression into a pointer to its first element (`&arr[0]`), losing its length.",
            },
          },
          {
            term: "AddressSanitizer (ASan)",
            meaning: {
              bn: "`-fsanitize=address` ফ্ল্যাগের মাধ্যমে চালু হওয়া রানটাইম টুল যা অ্যারে ওভারফ্লো ও অবৈধ মেমোরি অ্যাক্সেস সাথে সাথেই ধরে দেয়।",
              en: "Compiler-inserted runtime checker (`-fsanitize=address`) that immediately traps out-of-bounds and use-after-return bugs.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "প্রথম চেষ্টা: ফাংশনের ভেতর `sizeof(arr) / sizeof(arr[0])` লিখে অর্ধেক অ্যারে হারিয়ে ফেলা!",
          en: "First Attempt: Using `sizeof(arr) / sizeof(arr[0])` Inside a Function",
        },
        intro: {
          bn: "নিচের কোডটি ৫টি সংখ্যার যোগফল `150` বের করার কথা ছিল—কিন্তু আউটপুট আসছে মাত্র `30`!",
          en: "This function intends to sum all 5 numbers (`150`)—yet on 64-bit systems it silently sums only the first 2 (`30`)!",
        },
        lang: "c",
        code: `#include <stdio.h>

int sum_broken(int arr[]) {
    /* BUG: arr decayed to int* (8 bytes on 64-bit), so len becomes 8/4 = 2! */
    size_t len = sizeof(arr) / sizeof(arr[0]);
    int total = 0;
    for (size_t i = 0; i < len; i++) {
        total += arr[i];
    }
    return total;
}

int main(void) {
    int nums[5] = {10, 20, 30, 40, 50};
    printf("Sum = %d (expected 150)\\n", sum_broken(nums));
    return 0;
}`,
        output: `Sum = 30 (expected 150)`,
        whyItFailed: [
          {
            bn: "`sum_broken(nums)` কল করার সময় `nums` ডিকে হয়ে `int *` পয়েন্টার হয়ে গেছে—অ্যারের দৈর্ঘ্য `5` ফাংশন পর্যন্ত পৌঁছায়নি!",
            en: "Passing `nums` decayed it to `int *`, discarding the array's length before `sum_broken` even started.",
          },
          {
            bn: "৬৪-বিট মেশিনে `sizeof(int *)` হলো `8` আর `sizeof(int)` হলো `4`, তাই লুপ শুধু `i = 0, 1` (`10 + 20 = 30`) যোগ করেই থেমে গেছে।",
            en: "`sizeof(arr)` measured pointer size (`8`) divided by `sizeof(int)` (`4`), looping only twice (`10 + 20 = 30`).",
          },
          {
            bn: "সমাধান: কলারের স্কোপে `sizeof(nums) / sizeof(nums[0])` বের করে `sum_fixed(nums, len)` হিসেবে পাস করো।",
            en: "Fix: compute `len` in the declaring scope and pass `(const int arr[], size_t len)` explicitly.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: ফাংশন প্রোটোটাইপ ও Pass-by-Value স্ট্যাক ফ্রেম",
            en: "Step 1: Function Prototypes & Pass-by-Value Stack Frames",
          },
          explain: {
            bn: "`main`-এর উপরে প্রোটোটাইপ দিলে তুমি ফাংশনগুলো যেকোনো ক্রমে সাজাতে পারো, এবং কম্পাইলার ভুল সংখ্যক বা ভুল টাইপের আর্গুমেন্ট আগেই ধরে দেয়।",
            en: "Declare prototypes before `main` so the compiler verifies every call's argument count and types.",
          },
          lang: "c",
          code: `#include <stdio.h>

static int clamp_percent(int value);

int main(void) {
    int raw = 135;
    int safe = clamp_percent(raw);
    printf("raw = %d (unchanged), safe = %d\\n", raw, safe);
    return 0;
}

static int clamp_percent(int value) {
    if (value < 0) {
        value = 0;
    } else if (value > 100) {
        value = 100;
    }
    return value;
}`,
          output: `raw = 135 (unchanged), safe = 100`,
          breakdown: [
            {
              bn: "`clamp_percent`-এর ভেতর `value = 100;` করা হলেও `main`-এর `raw` এখনো `135`—কারণ `value` ছিল একটি আলাদা স্ট্যাক কপি।",
              en: "Reassigning `value` inside `clamp_percent` only changes the local stack copy; `raw` stays `135`.",
            },
            {
              bn: "ফাইল স্কোপে `static` লেখায় `clamp_percent` শুধু এই `.c` ফাইলের অভ্যন্তরীণ হেল্পার হিসেবে থাকে।",
              en: "Marking helper functions `static` restricts their linkage to this translation unit, preventing symbol collisions.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: ব্লক স্কোপ, ফাইল স্কোপ ও লোকাল `static` ভ্যারিয়েবল",
            en: "Step 2: Block Scope, File Scope & Persistent Local `static`",
          },
          explain: {
            bn: "ভ্যারিয়েবলকে যত ছোট স্কোপে সম্ভব রাখো (গ্লোবাল ভ্যারিয়েবল এড়িয়ে চলো)। ফাংশনের ভেতর অবস্থা ধরে রাখতে চাইলে লোকাল `static` ব্যবহার করো।",
            en: "Keep variables in the tightest possible block scope, and use local `static` when a function needs private persistent state.",
          },
          lang: "c",
          code: `#include <stdio.h>

static int next_seq(void) {
    static int seq = 0; /* persists across calls, hidden from main */
    seq++;
    return seq;
}

int main(void) {
    int x = 10;
    {
        int inner = 99; /* exists only inside this block */
        printf("inner=%d, outer x=%d\\n", inner, x);
    }
    printf("calls: %d, %d, %d\\n", next_seq(), next_seq(), next_seq());
    return 0;
}`,
          output: `inner=99, outer x=10
calls: 1, 2, 3`,
          breakdown: [
            {
              bn: "`inner` ব্লক `}` শেষ হওয়ার সাথে সাথেই স্কোপ থেকে হারিয়ে যায়—বাইরে থেকে `inner` লিখলে কম্পাইল এরর হবে।",
              en: "`inner` goes out of scope at the closing `}` and cannot be referenced outside that block.",
            },
            {
              bn: "`seq` স্ট্যাটিক মেমোরিতে একবারই `0` দিয়ে শুরু হয় এবং প্রতি কলে `1, 2, 3` হয়ে বাড়ে।",
              en: "`seq` lives in static storage, initialized once before first use and retaining its value across calls.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: 1D অ্যারে, `sizeof` লেন্থ ও `const` দিয়ে নিরাপদ পাসিং",
            en: "Step 3: 1D Arrays, `sizeof` Count & `const`-Correct Passing",
          },
          explain: {
            bn: "যে ফাংশন অ্যারে শুধু পড়ে (বদলায় না), তার প্যারামিটারে `const int arr[]` লেখো—তাহলে দুর্ঘটনাবশত ডেটা পরিবর্তন করলে কম্পাইলার সাথে সাথে এরর দেবে।",
            en: "Mark read-only array parameters `const int arr[]` so the compiler blocks accidental writes, and always pass `size_t len`.",
          },
          lang: "c",
          code: `#include <stdio.h>

static int find_max(const int arr[], size_t len) {
    int best = arr[0];
    for (size_t i = 1; i < len; i++) {
        if (arr[i] > best) {
            best = arr[i];
        }
    }
    return best;
}

int main(void) {
    int temps[] = {24, 31, 29, 35, 27};
    size_t len = sizeof(temps) / sizeof(temps[0]);
    printf("Count = %zu, Max temp = %d C\\n", len, find_max(temps, len));
    return 0;
}`,
          output: `Count = 5, Max temp = 35 C`,
          breakdown: [
            {
              bn: "`int temps[] = {24, ...};` লিখলে কম্পাইলার নিজেই গুনে সাইজ `5` বসিয়ে দেয়, ফলে সংখ্যা যোগ-বিয়োগ করলেও `sizeof(temps) / sizeof(temps[0])` সবসময় সঠিক থাকে।",
              en: "Letting the compiler infer array length from `{...}` keeps `sizeof(temps) / sizeof(temps[0])` automatically in sync.",
            },
            {
              bn: "মনে রেখো: `find_max` কল করার আগে `len > 0` নিশ্চিত করা জরুরি, নাহলে `arr[0]` অবৈধ অ্যাক্সেস হবে।",
              en: "Always guarantee `len > 0` before reading `arr[0]`.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: 2D রো-মেজর অ্যারে ও AddressSanitizer (`-fsanitize=address`)",
            en: "Step 4: 2D Row-Major Arrays & Bounds Safety with ASan",
          },
          explain: {
            bn: "2D অ্যারে ফাংশনে পাঠাতে হলে কলাম সংখ্যা জানা থাকতে হয় (`const int m[][3]`), যাতে কম্পাইলার `row * 3 + col` অফসেট হিসাব করতে পারে।",
            en: "When passing a 2D array to a function, the column width must be specified (`const int m[][3]`) so the compiler can compute `row * 3 + col`.",
          },
          lang: "c",
          code: `#include <stdio.h>

static void print_matrix(size_t rows, const int m[][3]) {
    for (size_t r = 0; r < rows; r++) {
        for (size_t c = 0; c < 3; c++) {
            printf("%3d", m[r][c]);
        }
        printf("\\n");
    }
}

int main(void) {
    int matrix[2][3] = {
        {10, 20, 30},
        {40, 50, 60}
    };
    print_matrix(2, matrix);
    return 0;
}`,
          output: ` 10 20 30
 40 50 60`,
          breakdown: [
            {
              bn: "বাইরের লুপে রো (`r`) এবং ভেতরের লুপে কলাম (`c`) ঘোরালে RAM থেকে ক্রমাগত পাশাপাশি বাইট পড়া হয় (ক্যাশ-ফ্রেন্ডলি)।",
              en: "Iterating row-outer, column-inner matches C's row-major memory layout for peak CPU cache locality.",
            },
            {
              bn: "অ্যারের বাকি উপাদান না লিখলে C বাকিগুলো `0` দিয়ে পূর্ণ করে: `int zeroed[100] = {0};` পুরো অ্যারে এক লাইনে শূন্য করে দেয়!",
              en: "Partial initialization zero-fills remaining elements: `int buf[100] = {0};` cleanly zeros the entire array.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "সতর্কতা: ফাংশন ও অ্যারের ৪টি সূক্ষ্ম চিহ্ন",
          en: "Watch Out: Four Subtle Function & Array Patterns",
        },
        items: [
          {
            symbol: "int f(void);",
            context: { bn: "ফাংশন প্রোটোটাইপ", en: "Function prototype" },
            meaning: {
              bn: "হেডারের শেষে `;` মানে এটি শুধু ডিক্লারেশন (প্রোটোটাইপ), বডি নিচে বা অন্য ফাইলে আছে।",
              en: "Trailing `;` marks a prototype declaration; its implementation lives elsewhere.",
            },
          },
          {
            symbol: "static",
            context: { bn: "স্থানভেদে দ্বৈত অর্থ", en: "Context-dependent keyword" },
            meaning: {
              bn: "ফাংশনের ভেতরে = মান ধরে রাখে (persistent); ফাংশনের বাইরে = শুধু এই `.c` ফাইলের ভেতরেই দৃশ্যমান (internal linkage)।",
              en: "Inside a function = persists across calls; at file scope = private to this `.c` file.",
            },
          },
          {
            symbol: "int arr[] (param)",
            context: { bn: "ফাংশন প্যারামিটারে", en: "Inside a parameter list" },
            meaning: {
              bn: "দেখতে অ্যারে হলেও কম্পাইলারের কাছে এটি হুবহু `int *arr`—তাই এর ওপর `sizeof` কাজ করবে না!",
              en: "Syntactic sugar for `int *arr`; it does NOT pass the array by value or preserve length.",
            },
          },
          {
            symbol: "arr[i]",
            context: { bn: "০-ভিত্তিক ইন্ডেক্সিং", en: "Zero-based indexing" },
            meaning: {
              bn: "দৈর্ঘ্য `N` হলে বৈধ ইন্ডেক্স হলো `0` থেকে `N - 1`। `arr[N]` বা `arr[-1]` হলো Undefined Behavior!",
              en: "Valid indices for length `N` are `0 .. N - 1`. Touching `arr[N]` is Undefined Behavior.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "sizeof(nums) / sizeof(nums[0])",
          type: "size_t",
          value: "5 (for int nums[5])",
          explanation: {
            bn: "আসল অ্যারের স্কোপে মোট বাইট (`20`) ভাগ এক উপাদানের বাইট (`4`) = উপাদান সংখ্যা (`5`)।",
            en: "In the declaring scope, total array bytes (`20`) divided by element size (`4`) yields `5`.",
          },
        },
        {
          expr: "sizeof(param_arr)",
          type: "size_t",
          value: "8 (on 64-bit)",
          explanation: {
            bn: "ফাংশন প্যারামিটারে অ্যারে পয়েন্টারে ডিকে হওয়ায় `sizeof` পয়েন্টারের সাইজ দেয়, অ্যারের নয়!",
            en: "Inside a function, an array parameter has decayed to a pointer, so `sizeof` returns pointer width (`8`).",
          },
        },
        {
          expr: "static int calls = 0",
          type: "int (static storage)",
          value: "persists across calls",
          explanation: {
            bn: "স্ট্যাক ফ্রেমের বদলে স্ট্যাটিক সেগমেন্টে থাকে, তাই ফাংশন রিটার্ন করলেও মান হারায় না।",
            en: "Stored in static memory rather than the call stack, surviving across function calls.",
          },
        },
        {
          expr: "grid[1][2]",
          type: "int",
          value: "6 (in 2x3 matrix)",
          explanation: {
            bn: "রো ১, কলাম ২—অর্থাৎ মেমোরির শুরু থেকে `(1 * 3 + 2) = 5` নম্বর ইন্ডেক্সের উপাদান।",
            en: "Row 1, column 2: element at flat offset `(1 * 3 + 2) = 5` from the start of `grid`.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "স্ট্যাক ফ্রেম, অ্যারে ডিকে ও বাউন্ড নিরাপত্তা",
        en: "Stack Frames, Array Decay & Bounds Safety",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: ফাংশন প্যারামিটারে `sizeof(arr)` → `-Wsizeof-array-argument`",
            en: "Trap 1: `sizeof(arr)` on Array Parameter → `-Wsizeof-array-argument`",
          },
          severity: "compile-error",
          lang: "c",
          incorrectCode: `#include <stdio.h>

void print_len(int arr[]) {
    printf("%zu\\n", sizeof(arr) / sizeof(arr[0]));
}

int main(void) {
    int a[8] = {0};
    print_len(a);
    return 0;
}`,
          errorOutput: `decay.c:4:28: warning: 'sizeof' on array function parameter 'arr' will return size of 'int *' [-Wsizeof-array-argument]`,
          correctCode: `#include <stdio.h>

void print_len(const int arr[], size_t len) {
    (void)arr;
    printf("%zu\\n", len);
}

int main(void) {
    int a[8] = {0};
    print_len(a, sizeof(a) / sizeof(a[0]));
    return 0;
}`,
          explanation: {
            bn: "কখনোই ফাংশনের ভেতর প্যারামিটার অ্যারের ওপর `sizeof` চালাবে না। সবসময় কলার থেকে `size_t len` পাঠাও।",
            en: "Never apply `sizeof` to an array parameter; compute the length in the caller and pass `size_t len`.",
          },
        },
        {
          title: {
            bn: "Trap 2: Off-by-One লুপ (`i <= 5`) → ASan `stack-buffer-overflow`!",
            en: "Trap 2: Off-by-One Loop (`i <= 5`) → ASan `stack-buffer-overflow`",
          },
          severity: "crash",
          lang: "c",
          incorrectCode: `#include <stdio.h>

int main(void) {
    int a[5] = {1, 2, 3, 4, 5};
    for (size_t i = 0; i <= 5; i++) { /* BUG: a[5] is out of bounds! */
        a[i] = (int)(i * 10);
    }
    return 0;
}`,
          errorOutput: `ERROR: AddressSanitizer: stack-buffer-overflow on address 0x7ffc...
WRITE of size 4 at 0x7ffc...
    #0 in main oob.c:6`,
          correctCode: `#include <stdio.h>

int main(void) {
    int a[5] = {1, 2, 3, 4, 5};
    size_t len = sizeof(a) / sizeof(a[0]);
    for (size_t i = 0; i < len; i++) { /* strictly i < len */
        a[i] = (int)(i * 10);
    }
    return 0;
}`,
          explanation: {
            bn: "`int a[5]`-এর শেষ ঘর হলো `a[4]`। `i <= 5` লেখায় `a[5]`-এ লিখে পাশের স্ট্যাক মেমোরি নষ্ট হয়েছিল—`-fsanitize=address` সাথে সাথে লাইন ৬ ধরিয়ে দিয়েছে!",
            en: "The last valid slot of `int a[5]` is `a[4]`. Always loop with `i < len`, and verify with `-fsanitize=address`.",
          },
        },
        {
          title: {
            bn: "Trap 3: লোকাল স্ট্যাক অ্যারের পয়েন্টার রিটার্ন করা → Dangling Stack Frame!",
            en: "Trap 3: Returning a Local Stack Array → Dangling Stack Frame",
          },
          severity: "crash",
          lang: "c",
          incorrectCode: `#include <stdio.h>

int *make_nums(void) {
    int local[3] = {1, 2, 3};
    return local; /* BUG: stack frame is destroyed on return! */
}

int main(void) {
    int *p = make_nums();
    printf("%d\\n", p[0]); /* Undefined Behavior! */
    return 0;
}`,
          errorOutput: `dangling.c:5:12: warning: function returns address of local variable [-Wreturn-local-addr]`,
          correctCode: `#include <stdio.h>

void fill_nums(int out[], size_t len) {
    for (size_t i = 0; i < len; i++) {
        out[i] = (int)(i + 1);
    }
}

int main(void) {
    int buf[3] = {0};
    fill_nums(buf, sizeof(buf) / sizeof(buf[0]));
    printf("%d\\n", buf[0]);
    return 0;
}`,
          explanation: {
            bn: "`make_nums` শেষ হলেই `local` অ্যারেটি স্ট্যাক থেকে মুছে যায়। নিরাপদ C প্যাটার্ন হলো কলারের কাছ থেকে আউটপুট বাফার ও দৈর্ঘ্য (`int out[], size_t len`) গ্রহণ করা (অথবা হিপে `malloc` করা)।",
            en: "`local` dies the instant `make_nums` returns. Have the caller provide an output buffer (`int out[], size_t len`), or allocate on the heap.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "কেন C অ্যারে কপি না করে পয়েন্টারে ডিকে করে? (Zero-Copy পারফরম্যান্স ও `const`)",
          en: "Why C Decays Arrays Instead of Copying (Zero-Copy Performance & `const`)",
        },
        intro: {
          bn: "Array Decay কোনো দুর্ঘটনাজনিত বাগ নয়—১৯৭০-এর দশকে পারফরম্যান্সের জন্য এটি ইচ্ছাকৃত ডিজাইন সিদ্ধান্ত ছিল!",
          en: "Array decay wasn't an accident—it was a deliberate zero-copy design decision from the earliest days of C.",
        },
        blocks: [
          {
            title: {
              bn: "১. O(1) পয়েন্টার পাসিং বনাম O(n) কপি",
              en: "1. O(1) Pointer Passing vs O(n) Copying",
            },
            body: {
              bn: "ধরো তোমার অ্যারেটি `10 MB` বড়। প্রতিবার ফাংশন কল করার সময় পুরো `10 MB` স্ট্যাকে কপি করলে প্রোগ্রাম ভীষণ ধীর হয়ে যেত এবং স্ট্যাক ওভারফ্লো হতো! মাত্র ৮ বাইটের ঠিকানা (`&arr[0]`) পাঠানোয় ফাংশন কল O(1) সময়ে হয়। আর এই কারণেই C-তে ফাংশন প্যারামিটারের মাধ্যমে অ্যারের উপাদান বদলালে কলারের অ্যারেতেও তা বদলে যায়—কিন্তু `const int arr[]` দিয়ে তুমি পরিবর্তন নিষিদ্ধ করতে পারো।",
              en: "Copying a 10 MB array onto the stack for every function call would be slow and blow the stack. Passing an 8-byte pointer is O(1) zero-copy! Because the callee shares the caller's array memory, mark read-only inputs `const int arr[]`.",
            },
          },
          {
            title: {
              bn: "২. স্যানিটাইজার যুগল: ASan + UBSan একসাথে!",
              en: "2. The Ultimate C Debug Combo: ASan + UBSan Together",
            },
            body: {
              bn: "আজ থেকে প্রতিটি C অনুশীলনে `-fsanitize=address,undefined -g` একসাথে ব্যবহার করো—তাহলে মেমোরি ওভারফ্লো, ড্যাংলিং স্ট্যাক রিটার্ন, এবং সাইনড ওভারফ্লো সব এক কমান্ডেই ধরা পড়বে।",
              en: "Combine `-fsanitize=address,undefined -g` in every debug build to catch out-of-bounds memory errors AND undefined arithmetic in one run.",
            },
            lang: "c",
            code: `/* Gold-standard C17 development build command:
 * gcc -Wall -Wextra -Wpedantic -std=c17 -g -fsanitize=address,undefined app.c -o app
 */`,
          },
        ],
        checklist: [
          {
            bn: "`main`-এর উপরে সব হেল্পার ফাংশনের প্রোটোটাইপ ঘোষণা করো।",
            en: "Declare function prototypes above `main` (or in a header) for full compile-time type checking.",
          },
          {
            bn: "অ্যারে ফাংশনে পাঠালে সবসময় `(const int arr[], size_t len)` জোড়া ব্যবহার করো।",
            en: "Always pass `(const int arr[], size_t len)` together whenever handing an array to a function.",
          },
          {
            bn: "কখনো লোকাল স্ট্যাক অ্যারের ঠিকানা ফাংশন থেকে রিটার্ন কোরো না।",
            en: "Never return a pointer to a local stack variable or local array.",
          },
          {
            bn: "প্রতিটি অ্যারে প্রোগ্রাম `-fsanitize=address,undefined -g` দিয়ে রান করে বাউন্ড নিশ্চিত করো।",
            en: "Verify every array program under `-fsanitize=address,undefined -g`.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: অ্যারে স্ট্যাটস লাইব্রেরি (`stats.c`)",
          en: "Mini Challenge: Array Stats Module (`stats.c`)",
        },
        prompt: {
          bn: "প্রোটোটাইপসহ দুটি ফাংশন লেখো: `int array_min(const int arr[], size_t len)` এবং `double array_avg(const int arr[], size_t len)`। সাথে একটি `static` কল কাউন্টার রাখো যা কতবার স্ট্যাটস হিসাব করা হয়েছে তা গুনবে। `main`-এ `sizeof(data) / sizeof(data[0])` বের করে পাস করো এবং `-Wall -Wextra -std=c17 -fsanitize=address -g` দিয়ে ওয়ার্নিং ও ASan ত্রুটি ছাড়া চালাও।",
          en: "Write two prototyped functions—`int array_min(const int arr[], size_t len)` and `double array_avg(const int arr[], size_t len)`—plus a `static` call counter. Compute length in `main` via `sizeof(data) / sizeof(data[0])` and verify under `-Wall -Wextra -std=c17 -fsanitize=address -g`.",
        },
        hint: {
          bn: "`array_avg`-এ `len == 0` হলে `0.0` রিটার্ন করো, আর যোগফলের জন্য `long long` বা `double` অ্যাকুমুলেটর ব্যবহার করো যাতে ওভারফ্লো না হয়।",
          en: "Guard `len == 0` in `array_avg` returning `0.0`, and accumulate the sum in `double` or `long long`.",
        },
        lang: "c",
        sampleSolution: `#include <stdio.h>

static int array_min(const int arr[], size_t len);
static double array_avg(const int arr[], size_t len);
static int record_stat_call(void);

int main(void) {
    int latencies_ms[] = {42, 19, 35, 28, 51};
    size_t n = sizeof(latencies_ms) / sizeof(latencies_ms[0]);

    int min_ms = array_min(latencies_ms, n);
    double avg_ms = array_avg(latencies_ms, n);

    printf("Min: %d ms | Avg: %.2f ms | Total stat calls: %d\\n",
           min_ms, avg_ms, record_stat_call());
    return 0;
}

static int record_stat_call(void) {
    static int calls = 0;
    calls++;
    return calls;
}

static int array_min(const int arr[], size_t len) {
    record_stat_call();
    if (len == 0) {
        return 0;
    }
    int best = arr[0];
    for (size_t i = 1; i < len; i++) {
        if (arr[i] < best) {
            best = arr[i];
        }
    }
    return best;
}

static double array_avg(const int arr[], size_t len) {
    record_stat_call();
    if (len == 0) {
        return 0.0;
    }
    double sum = 0.0;
    for (size_t i = 0; i < len; i++) {
        sum += arr[i];
    }
    return sum / (double)len;
}`,
      },
      nextBridge: {
        text: {
          bn: "তুমি Tier 0-এর ভিত্তি শতভাগ সম্পন্ন করে ফেলেছ! একটু আগেই দেখলে অ্যারে কীভাবে ফাংশনে পাঠালে পয়েন্টারে ডিকে হয়ে যায় এবং pass-by-value কীভাবে কলারের ভ্যারিয়েবল বদলাতে দেয় না। **এবার Tier 1-এ ঢুকে সরাসরি C-এর আসল শক্তি—পয়েন্টার, পয়েন্টার অ্যারিথমেটিক ও নাল-টার্মিনেটেড C স্ট্রিং জয় করার পালা!**",
          en: "You have conquered all of C Tier 0! You just saw how arrays decay to pointers and why pass-by-value protects caller variables. Next, step into Tier 1 to master pointers, pointer arithmetic, and null-terminated C strings.",
        },
        nextSlug: "c-pointers-arithmetic-strings",
        nextTitle: {
          bn: "পয়েন্টার, পয়েন্টার অ্যারিথমেটিক ও C স্ট্রিং",
          en: "Pointers, Pointer Arithmetic & C Strings",
        },
      },
    },
  },
];
