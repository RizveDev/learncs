import type { LessonData, BiText, QuizQuestion, ReadingRef } from "@/types/content";

const b = (bn: string, en: string): BiText => ({ bn, en });
type Opt = string | [string, string];
const qz = (
  id: string,
  qb: string,
  qe: string,
  opts: Opt[],
  correctIndex: number,
  eb: string,
  ee: string,
): QuizQuestion => ({
  id,
  question: b(qb, qe),
  options: opts.map((o) => (typeof o === "string" ? b(o, o) : b(o[0], o[1]))),
  correctIndex,
  explanation: b(eb, ee),
});
const ref = (title: string, author: string, sb: string, se: string, url: string): ReadingRef => ({
  title,
  author,
  section: b(sb, se),
  isFree: true,
  url,
});
const noRust = (what: string) => ({
  code: `// ${what}: see the C lesson for the runnable example.\nfn main() {}\n`,
  note: b("এই C-only লেসনে Rust ইচ্ছাকৃতভাবে ন্যূনতম।", "Intentionally minimal in this C-only lesson."),
  runCmd: "rustc main.rs && ./main",
});
const noCs = (what: string) => ({
  code: `// ${what}: see the C lesson for the runnable example.\nclass P { static void Main() {} }\n`,
  note: b("এই C-only লেসনে C# ইচ্ছাকৃতভাবে ন্যূনতম।", "Intentionally minimal in this C-only lesson."),
  runCmd: "dotnet run",
});

export const C_TIER2_LESSONS: LessonData[] = [
  // =========================================================================
  // LESSON 48: Multi-file C, Headers, Linkage & the Linker
  // =========================================================================
  {
    slug: "c-multifile-headers-linker",
    stageId: 1,
    order: 48,
    cCurriculumTier: 2,
    codeMode: "c-only",
    title: {
      bn: "Multi-file C: Header, Translation Unit, Linkage ও Linker Error",
      en: "Multi-file C: Headers, Translation Units, Linkage & Linker Errors",
    },
    shortTitle: { bn: "Headers ও Linker", en: "Headers & Linker" },
    summary: {
      bn: "`.h` আর `.c` কেন আলাদা, প্রতিটি `.c` কীভাবে আলাদা translation unit হয়, include guard, `static` বনাম `extern` linkage, opaque struct দিয়ে encapsulation এবং `multiple definition` / `undefined reference` linker error বোঝা।",
      en: "Why `.h` and `.c` are split, how each `.c` becomes its own translation unit, include guards, `static` vs `extern` linkage, opaque structs for encapsulation, and decoding `multiple definition` / `undefined reference` linker errors.",
    },
    readMinutes: 18,
    difficulty: "Intermediate",
    prerequisites: ["c-function-pointers-callbacks", "stack-vs-heap"],
    whyItMatters: {
      bn: "এক ফাইলের প্রোগ্রাম থেকে বাস্তব প্রজেক্টে যেতে হলে কোড ভাগ করতেই হয়। ভুল header design থেকে আসে ODR-জাতীয় বাগ, ধীর build আর রহস্যময় linker error। Linux kernel, SQLite, curl — সবাই এই মডেলেই চলে।",
      en: "Real projects outgrow a single file. Bad header design causes duplicate symbols, slow builds, and cryptic linker errors. The Linux kernel, SQLite and curl all rely on exactly this model.",
    },
    mentalModel: {
      heading: {
        bn: "Header হলো চুক্তিপত্র, `.c` হলো কারখানা, linker হলো জোড়া-লাগানো মিস্ত্রি",
        en: "A Header Is a Contract, a `.c` File Is a Factory, the Linker Is the Assembler",
      },
      paragraphs: [
        {
          bn: "Preprocessor `#include` মানে নিছক copy-paste। প্রতিটি `.c` ফাইল ও তার include করা সবকিছু মিলে একটি **translation unit (TU)**; কম্পাইলার একসময়ে একটি TU-ই দেখে এবং একটি `.o` object file বানায়। এক TU অন্য TU-র function body দেখে না — শুধু header-এর declaration দেখে।",
          en: "`#include` is plain textual copy-paste. A `.c` file plus everything it includes forms one **translation unit (TU)**; the compiler sees one TU at a time and emits one `.o` file. A TU never sees another TU's function bodies, only declarations from headers.",
        },
        {
          bn: "Linker পরে সব `.o` ফাইল জোড়া দেয় এবং symbol নাম ধরে মেলায়। **External linkage** (ডিফল্ট ফাংশন/গ্লোবাল) মানে অন্য TU থেকে দেখা যায়; **`static`** মানে নামটি শুধু এই TU-র ভেতরে (internal linkage)। একই নামের দুটি definition = `multiple definition`; definition না থাকলে = `undefined reference`।",
          en: "The linker then merges all `.o` files and matches symbol names. **External linkage** (the default for functions/globals) means visible to other TUs; **`static`** gives internal linkage, private to this TU. Two definitions of one name give `multiple definition`; none gives `undefined reference`.",
        },
        {
          bn: "Incomplete type (`typedef struct Stack Stack;` — body ছাড়া) header-এ রাখলে ব্যবহারকারী শুধু `Stack *` পয়েন্টার ধরতে পারে, ফিল্ড ছুঁতে পারে না। এটাই C-র encapsulation।",
          en: "An incomplete type (`typedef struct Stack Stack;` with no body) in the header lets users hold only a `Stack *`; they cannot touch fields. That is C's encapsulation.",
        },
      ],
      analogy: {
        bn: "Header হলো রেস্তোরাঁর মেনু (কী পাওয়া যায়), `.c` হলো রান্নাঘর (কীভাবে হয়), আর linker হলো ওয়েটার যে অর্ডারের নাম ধরে রান্নাঘরের সঠিক থালা এনে দেয়। মেনুতে আছে কিন্তু রান্নাঘরে নেই = undefined reference।",
        en: "The header is the menu (what exists), the `.c` file is the kitchen (how it is made), and the linker is the waiter matching order names to dishes. On the menu but not in the kitchen: undefined reference.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে একটু ভেবে বলো: `config.h`-তে লেখা আছে `int counter = 0;` (include guard সহ) এবং `a.c` ও `b.c` দুটোই এটি include করে। এখন বলো তো—কম্পাইল সফল হবে কি? আর লিংক সফল হবে?",
        en: "Think first: `config.h` contains `int counter = 0;` (with an include guard) and both `a.c` and `b.c` include it. Does compiling succeed? Does linking succeed?",
      },
      answer: {
        bn: "কম্পাইল সফল (guard শুধু এক TU-র ভেতরে double include আটকায়), কিন্তু লিংক ব্যর্থ: দুটি `.o`-তেই `counter`-এর definition আছে → `multiple definition of 'counter'`। Header-এ `extern int counter;` আর একটি `.c`-তে definition দিতে হবে।",
        en: "Compiling succeeds (a guard only stops double inclusion within one TU), but linking fails: both `.o` files define `counter` → `multiple definition of 'counter'`. Use `extern int counter;` in the header and define it in exactly one `.c`.",
      },
    },
    visualizerId: "architecture-layers",
    visualizerIntro: {
      bn: "লেয়ার দেখো: Source → Preprocessor → Compiler (প্রতি TU) → Object files → Linker → Executable। প্রতিটি ধাপে কী হারায় ও কী যোগ হয় লক্ষ করো।",
      en: "Walk the layers: Source → Preprocessor → Compiler (per TU) → Object files → Linker → Executable. Notice what each stage adds or loses.",
    },
    codeExample: {
      title: { bn: "Opaque Stack মডিউল (এক ফাইলে সিমুলেশন)", en: "Opaque Stack Module (single-file simulation)" },
      description: {
        bn: "একটি ফাইলে header অংশ (incomplete type + declaration) ও implementation অংশ আলাদা করে দেখানো হয়েছে; `static` গ্লোবাল দিয়ে private state রাখা হয়েছে।",
        en: "One file shows the header part (incomplete type + declarations) separately from the implementation part; a `static` global keeps private state.",
      },
      c: {
        code: String.raw`#include <stdio.h>
#include <stdlib.h>

/* ---- "stack.h" part: public contract ---- */
typedef struct Stack Stack;            /* incomplete type */
Stack *stack_new(int cap);
void stack_push(Stack *s, int v);
int stack_pop(Stack *s);
void stack_free(Stack *s);
int stack_instances(void);

/* ---- "stack.c" part: private implementation ---- */
static int live = 0;                   /* internal linkage */
struct Stack { int *d; int n; int cap; };

Stack *stack_new(int cap) {
    Stack *s = malloc(sizeof *s);
    if (!s) return NULL;
    s->d = malloc(sizeof(int) * (size_t)cap);
    if (!s->d) { free(s); return NULL; }
    s->n = 0;
    s->cap = cap;
    live++;
    return s;
}
void stack_push(Stack *s, int v) { if (s->n < s->cap) s->d[s->n++] = v; }
int stack_pop(Stack *s) { return s->d[--s->n]; }
void stack_free(Stack *s) { free(s->d); free(s); live--; }
int stack_instances(void) { return live; }

/* ---- "main.c" part: client ---- */
int main(void) {
    Stack *s = stack_new(4);
    stack_push(s, 10);
    stack_push(s, 20);
    stack_push(s, 30);
    printf("pop=%d\n", stack_pop(s));
    printf("pop=%d\n", stack_pop(s));
    printf("live=%d\n", stack_instances());
    stack_free(s);
    printf("live=%d\n", stack_instances());
    return 0;
}
`,
        note: b(
          "আসল প্রজেক্টে তিন অংশ তিন ফাইলে যায়; client কখনো `s->n` লিখতে পারত না কারণ `struct Stack`-এর body শুধু stack.c-তে।",
          "In a real project the three parts live in three files; the client could never write `s->n` because the body of `struct Stack` exists only in stack.c.",
        ),
        runCmd: "gcc -std=c17 -Wall -Wextra -o stack_demo stack_demo.c && ./stack_demo",
      },
      rust: noRust("opaque module"),
      csharp: noCs("opaque module"),
    },
    keyTakeaways: [
      {
        title: b("Header = declaration, `.c` = definition", "Header = declarations, `.c` = definitions"),
        detail: b(
          "Header-এ type, prototype, `extern` declaration রাখো; storage তৈরি করে এমন কিছু (variable definition, non-static function body) রাখলে multiple definition আসে।",
          "Put types, prototypes and `extern` declarations in headers; anything that allocates storage (variable definitions, non-static function bodies) there causes multiple definitions.",
        ),
      },
      {
        title: b("Include guard প্রতিটি header-এ", "Guard every header"),
        detail: b(
          "`#ifndef X_H / #define X_H / #endif` বা `#pragma once` একই TU-তে double include আটকায়; এটি linker error সারায় না।",
          "`#ifndef X_H / #define X_H / #endif` or `#pragma once` stops double inclusion within a TU; it does not cure linker errors.",
        ),
      },
      {
        title: b("ডিফল্ট `static` করো", "Default to `static`"),
        detail: b(
          "যে ফাংশন/গ্লোবাল বাইরে দরকার নেই তাকে `static` করো — namespace দূষণ কমে, compiler বেশি inline/dead-strip করতে পারে।",
          "Make anything not needed outside `static`: less namespace pollution, and the compiler can inline or drop it more freely.",
        ),
      },
      {
        title: b("Opaque struct = encapsulation", "Opaque struct = encapsulation"),
        detail: b(
          "Header-এ `typedef struct X X;` আর `.c`-তে body। ABI বদলালেও client পুনরায় কম্পাইল লাগে না (পয়েন্টার একই থাকে)।",
          "`typedef struct X X;` in the header and the body in the `.c`. Layout changes need no client recompile because the pointer stays the same.",
        ),
      },
    ],
    tradeoffs: [
      {
        label: b("Encapsulation", "Encapsulation"),
        c: b("Opaque pointer + `static`; ভাষা-স্তরে `private` নেই।", "Opaque pointers + `static`; no language-level `private`."),
        rust: b("`pub`/private module visibility।", "`pub`/private module visibility."),
        csharp: b("`private`/`internal` access modifier।", "`private`/`internal` access modifiers."),
      },
      {
        label: b("Build model", "Build model"),
        c: b("TU আলাদা কম্পাইল, linker জোড়ে; header textual।", "Separate TUs compiled, linker joins; headers are textual."),
        rust: b("Crate একক compilation unit, module tree।", "A crate is the compilation unit with a module tree."),
        csharp: b("Assembly + metadata, header লাগে না।", "Assemblies with metadata; no headers."),
      },
    ],
    quiz: [
      qz(
        "c-t2-l1-q1",
        "`a.c` ও `b.c` দুটোই `int total = 5;` ধারণকারী header include করে। কোন ধাপে error আসবে?",
        "`a.c` and `b.c` both include a header containing `int total = 5;`. At which stage does the error occur?",
        [
          ["Preprocessor-এ", "In the preprocessor"],
          ["কম্পাইলে — redefinition", "At compile — redefinition"],
          ["Linker-এ — multiple definition", "At link — multiple definition"],
          ["Runtime-এ", "At runtime"],
        ],
        2,
        "প্রতিটি TU আলাদাভাবে ঠিকঠাক কম্পাইল হয়, কিন্তু দুটি `.o`-তেই `total` define করা; linker দুটি strong symbol পেয়ে `multiple definition` দেয়।",
        "Each TU compiles fine alone, but both `.o` files define `total`; the linker sees two strong symbols and reports `multiple definition`.",
      ),
      qz(
        "c-t2-l1-q2",
        "`static int helper(void)` কোন linkage পায়?",
        "What linkage does `static int helper(void)` at file scope get?",
        [
          ["External linkage", "External linkage"],
          ["Internal linkage — শুধু এই TU", "Internal linkage — this TU only"],
          ["No linkage", "No linkage"],
          ["Weak linkage", "Weak linkage"],
        ],
        1,
        "File-scope `static` নামটিকে internal linkage দেয়; অন্য TU একই নামে আলাদা `static` রাখতে পারে।",
        "File-scope `static` gives the name internal linkage; other TUs may have their own separate `static` of the same name.",
      ),
      qz(
        "c-t2-l1-q3",
        "Header-এ `typedef struct Stack Stack;` আর শুধু `stack.c`-তে `struct Stack {...}` থাকলে client-এ `Stack s;` লিখলে কী হয়?",
        "With `typedef struct Stack Stack;` in the header and the body only in `stack.c`, what happens if a client writes `Stack s;`?",
        [
          ["কম্পাইল হয়, s শূন্য", "Compiles; s is zeroed"],
          ["Linker error", "Linker error"],
          ["Compile error: storage size of 's' isn't known", "Compile error: storage size of 's' isn't known"],
          ["Runtime crash", "Runtime crash"],
        ],
        2,
        "Incomplete type-এর size জানা নেই, তাই object তৈরি করা যায় না; কেবল `Stack *` ব্যবহার সম্ভব।",
        "An incomplete type has no known size, so objects cannot be created; only `Stack *` is usable.",
      ),
      qz(
        "c-t2-l1-q4",
        "`main.c` `parse()` কল করে, header-এ prototype আছে, কিন্তু `parse.c` লিংকে দেওয়া হয়নি। ফলাফল?",
        "`main.c` calls `parse()` which is prototyped in a header, but `parse.c` is not given to the linker. Result?",
        [
          ["`undefined reference to 'parse'`", "`undefined reference to 'parse'`"],
          ["`multiple definition of 'parse'`", "`multiple definition of 'parse'`"],
          ["Compile error: unknown type", "Compile error: unknown type"],
          ["Silent success returning 0", "Silent success returning 0"],
        ],
        0,
        "Prototype কম্পাইলারকে সন্তুষ্ট করে, কিন্তু symbol-এর definition কোনো `.o`-তে নেই বলে linker `undefined reference` দেয়।",
        "The prototype satisfies the compiler, but no `.o` defines the symbol, so the linker reports `undefined reference`.",
      ),
      qz(
        "c-t2-l1-q5",
        "Include guard কোন সমস্যা সমাধান করে?",
        "What problem does an include guard solve?",
        [
          ["দুই TU-তে একই global define হওয়া", "The same global defined in two TUs"],
          ["একই TU-তে header দুইবার ঢোকায় redefinition error", "Redefinition errors from including a header twice in one TU"],
          ["Missing library symbol", "A missing library symbol"],
          ["ABI পরিবর্তন", "ABI changes"],
        ],
        1,
        "Guard preprocessor-স্তরে একই TU-র ভেতর দ্বিতীয়বার header text ঢোকা আটকায় (যেমন `struct` redefinition)। Linker সমস্যায় এর কিছু করার নেই।",
        "A guard stops the header text from entering the same TU a second time (e.g. `struct` redefinition). It has no effect on linker problems.",
      ),
    ],
    furtherReading: [
      ref("Beej's Guide to C Programming (v1.1.2)", "Brian Hall", "Ch 14 (Types II, পৃ. ৮৯–১০০), Ch 17 (Multifile Projects, পৃ. ১১৭–১২১; PDF পৃ. ১২৭–১৩১) ও Ch 35.4 (Headers-এ Incomplete Arrays, পৃ. ২৫৮)", "Ch 14 (Types II, pp. 89–100), Ch 17 (Multifile Projects, pp. 117–121; PDF pp. 127–131) & Ch 35.4 (Incomplete Arrays in Headers, p. 258)", "https://beej.us/guide/bgc/"),
      ref("GCC Manual — Link Options", "GNU Project", "Overall options & Linker options", "Overall options & Linker options", "https://gcc.gnu.org/onlinedocs/gcc/Link-Options.html"),
    ],
    deepChapter: {
      primer: {
        title: b("শব্দ আগে চিনে নাও", "Vocabulary First"),
        intro: b(
          "Multi-file C-র সব error এই পাঁচটি শব্দ দিয়ে ব্যাখ্যা করা যায়।",
          "Every multi-file C error can be explained with these five terms.",
        ),
        terms: [
          { term: "Translation Unit", meaning: b("একটি `.c` + তার সব `#include` — কম্পাইলারের একক কাজ।", "One `.c` plus all its `#include`s — the compiler's unit of work.") },
          { term: "Declaration vs Definition", meaning: b("Declaration নাম ও type জানায়; definition storage/কোড তৈরি করে।", "A declaration names a type; a definition creates storage or code.") },
          { term: "Linkage", meaning: b("নাম কতদূর দৃশ্যমান: external, internal (`static`), none।", "How far a name is visible: external, internal (`static`), or none.") },
          { term: "Include Guard", meaning: b("Header-কে এক TU-তে একবারই ঢুকতে দেওয়ার preprocessor কৌশল।", "A preprocessor trick that lets a header enter a TU only once.") },
          { term: "Opaque Type", meaning: b("Body-হীন struct declaration; শুধু পয়েন্টারে ব্যবহারযোগ্য।", "A body-less struct declaration usable only through pointers.") },
        ],
      },
      naiveExample: {
        heading: b("ভুল প্রথম প্রয়াস: header-এ variable define", "Naive First Try: Defining a Variable in a Header"),
        intro: b(
          "নতুনরা সুবিধার জন্য গ্লোবাল কাউন্টার header-এই লিখে ফেলে।",
          "Beginners often put a global counter straight into the header for convenience.",
        ),
        lang: "c",
        code: String.raw`/* counter.h */
#ifndef COUNTER_H
#define COUNTER_H
int counter = 0;          /* definition in a header! */
void bump(void);
#endif

/* a.c */
#include "counter.h"
void bump(void) { counter++; }

/* main.c */
#include "counter.h"
int main(void) { bump(); return counter; }
`,
        output: String.raw`$ gcc -c a.c && gcc -c main.c && gcc a.o main.o -o app
/usr/bin/ld: main.o:(.bss+0x0): multiple definition of 'counter'; a.o:(.bss+0x0): first defined here
collect2: error: ld returned 1 exit status`,
        whyItFailed: [
          b("প্রতিটি `.c` আলাদা `.o` বানায়, আর দুটোতেই `counter`-এর জন্য storage বরাদ্দ হয়েছে।", "Each `.c` produces its own `.o`, and both reserve storage for `counter`."),
          b("Include guard শুধু এক TU-র ভেতরে কাজ করে; দুই TU আলাদা preprocessor রান।", "The guard works within one TU only; two TUs mean two independent preprocessor runs."),
          b("সমাধান: header-এ `extern int counter;`, আর ঠিক একটি `.c`-তে `int counter = 0;`।", "Fix: `extern int counter;` in the header and `int counter = 0;` in exactly one `.c`."),
        ],
      },
      microSteps: [
        {
          stepTitle: b("ধাপ ১: Declaration বনাম definition", "Step 1: Declaration vs Definition"),
          explain: b("`extern` storage তৈরি করে না, শুধু নাম ঘোষণা করে।", "`extern` reserves no storage; it only announces the name."),
          lang: "c",
          code: String.raw`#include <stdio.h>
extern int counter;       /* declaration */
int counter = 7;          /* definition */
int main(void) { printf("%d\n", counter); return 0; }
`,
          output: "7",
          breakdown: [
            b("একই TU-তে declaration বহুবার লেখা যায়, definition একবার।", "Declarations may repeat; the definition appears once."),
            b("Linker `counter` নামে ঠিক একটি definition খোঁজে।", "The linker looks for exactly one definition of `counter`."),
          ],
        },
        {
          stepTitle: b("ধাপ ২: `static` মানে TU-private", "Step 2: `static` Means TU-private"),
          explain: b("দুটি আলাদা TU-তে একই নামের `static` থাকলে সংঘর্ষ হয় না।", "Two TUs may each hold a `static` of the same name without clashing."),
          lang: "c",
          code: String.raw`#include <stdio.h>
static int hits = 0;
static void touch(void) { hits++; }
int main(void) { touch(); touch(); printf("hits=%d\n", hits); return 0; }
`,
          output: "hits=2",
          breakdown: [
            b("`nm` চালালে `hits` ছোট হাতের `b`/`d` (local symbol) দেখাবে।", "Running `nm` shows `hits` with lowercase `b`/`d` (a local symbol)."),
            b("Compiler অব্যবহৃত `static` ফাংশন সরিয়ে ফেলতে পারে।", "The compiler may drop unused `static` functions."),
          ],
        },
        {
          stepTitle: b("ধাপ ৩: Include guard-এর কাজ", "Step 3: What the Guard Does"),
          explain: b("Guard ছাড়া একই header দুইবার ঢুকলে struct redefine হয়।", "Without a guard, including a header twice redefines the struct."),
          lang: "c",
          code: String.raw`#ifndef POINT_H
#define POINT_H
typedef struct { int x, y; } Point;
#endif
#include "point.h"
#include "point.h"   /* second time: skipped */
int main(void) { Point p = {1, 2}; return p.x + p.y - 3; }
`,
          output: "(exit status 0)",
          breakdown: [
            b("প্রথমবার `POINT_H` define হয়; দ্বিতীয়বার `#ifndef` মিথ্যা।", "`POINT_H` is defined on the first pass; the second `#ifndef` is false."),
            b("Guard-এর নাম প্রজেক্টে ইউনিক রাখো (`PROJ_MODULE_H`)।", "Keep guard names project-unique (`PROJ_MODULE_H`)."),
          ],
        },
        {
          stepTitle: b("ধাপ ৪: Opaque handle", "Step 4: The Opaque Handle"),
          explain: b("Client body দেখে না, তাই ভেতরের ফিল্ড বদলালেও ভাঙে না।", "The client never sees the body, so internals may change without breaking it."),
          lang: "c",
          code: String.raw`#include <stdio.h>
#include <stdlib.h>
typedef struct Counter Counter;
struct Counter { int n; };
Counter *make(void) { return calloc(1, sizeof(Counter)); }
int main(void) {
    Counter *c = make();
    printf("%d\n", c ? 0 : 1);
    free(c);
    return 0;
}
`,
          output: "0",
          breakdown: [
            b("Header-এ শুধু `make` ও পয়েন্টার ব্যবহার থাকে।", "The header exposes only `make` and the pointer type."),
            b("`free` কারা করবে সেটি API-তে স্পষ্ট নথিভুক্ত করো (`counter_free`)।", "Document who frees in the API (`counter_free`)."),
          ],
        },
      ],
      symbolWarning: {
        title: b("চিহ্ন যা বিভ্রান্ত করে", "Symbols That Mislead"),
        items: [
          { symbol: "extern", context: b("variable declaration", "variable declaration"), meaning: b("অন্য কোথাও define আছে — storage নেই।", "Defined elsewhere — no storage here.") },
          { symbol: "static", context: b("file scope", "file scope"), meaning: b("internal linkage — TU-private।", "Internal linkage — TU-private.") },
          { symbol: "static", context: b("function-এর ভেতরে", "inside a function"), meaning: b("static storage duration — মান কল-এর মাঝে টিকে থাকে।", "Static storage duration — the value persists between calls.") },
          { symbol: "#pragma once", context: b("header-এর শুরু", "top of a header"), meaning: b("ব্যাপকভাবে সমর্থিত কিন্তু ISO C নয়।", "Widely supported but not ISO C.") },
        ],
      },
      expressionInspector: [
        { expr: "int x;  (file scope, in header)", type: "tentative definition", value: "storage per TU", explanation: b("-fno-common (GCC 10+)-এ multiple definition দেয়।", "With -fno-common (GCC 10+) this yields multiple definition.") },
        { expr: "extern int x;", type: "declaration", value: "no storage", explanation: b("সবসময় header-এ নিরাপদ।", "Always safe in a header.") },
        { expr: "static int x;", type: "internal definition", value: "TU-private", explanation: b("Header-এ দিলে প্রতিটি TU নিজের কপি পায় — সাধারণত ভুল।", "In a header each TU gets its own copy — usually a bug.") },
        { expr: "typedef struct S S;", type: "incomplete type", value: "size unknown", explanation: b("`sizeof(S)` বা `S v;` কম্পাইল হবে না।", "`sizeof(S)` or `S v;` will not compile.") },
      ],
      walkthroughTitle: b("গাইডেড ওয়াকথ্রু: Linker symbol মেলায় কীভাবে", "Guided Walkthrough: How the Linker Matches Symbols"),
      traps: [
        {
          title: b("Header-এ variable define করা", "Defining a variable in a header"),
          severity: "compile-error",
          lang: "c",
          incorrectCode: String.raw`/* cfg.h */
int verbose = 1;`,
          errorOutput: String.raw`/usr/bin/ld: b.o:(.data+0x0): multiple definition of 'verbose'; a.o:(.data+0x0): first defined here
collect2: error: ld returned 1 exit status`,
          correctCode: String.raw`/* cfg.h */
extern int verbose;
/* cfg.c */
int verbose = 1;`,
          explanation: b("Definition একটি `.c`-তে রাখো; header-এ শুধু `extern`।", "Keep one definition in a `.c`; only `extern` in the header."),
        },
        {
          title: b("Prototype আছে কিন্তু object file লিংকে নেই", "Prototype present, object file not linked"),
          severity: "compile-error",
          lang: "c",
          incorrectCode: String.raw`gcc main.c -o app   /* forgot util.c */`,
          errorOutput: String.raw`/usr/bin/ld: /tmp/ccXyz.o: in function 'main':
main.c:(.text+0xa): undefined reference to 'util_sum'
collect2: error: ld returned 1 exit status`,
          correctCode: String.raw`gcc main.c util.c -o app`,
          explanation: b("Compiler প্রতিশ্রুতি মানে; linker প্রমাণ চায়।", "The compiler trusts the promise; the linker demands proof."),
        },
        {
          title: b("Opaque type-এর ফিল্ডে হাত দেওয়া", "Touching fields of an opaque type"),
          severity: "compile-error",
          lang: "c",
          incorrectCode: String.raw`#include "stack.h"
int main(void) { Stack *s = stack_new(4); return s->n; }`,
          errorOutput: String.raw`main.c:2:56: error: invalid use of incomplete typedef 'Stack' {aka 'struct Stack'}`,
          correctCode: String.raw`int stack_size(const Stack *s);   /* accessor in header */
/* use stack_size(s) in main */`,
          explanation: b("এটিই উদ্দেশ্য: client accessor দিয়ে কথা বলে।", "That is the point: clients talk through accessors."),
        },
      ],
      advancedDive: {
        heading: b("গভীরে: Symbol table, `nm` আর ODR", "Deep Dive: Symbol Tables, `nm`, and One Definition"),
        intro: b(
          "`nm`/`objdump` দিয়ে দেখো linker আসলে কী দেখে — তাহলে error আর রহস্য থাকে না।",
          "Use `nm`/`objdump` to see what the linker sees; errors stop being mysterious.",
        ),
        blocks: [
          {
            title: b("`nm` পড়া", "Reading `nm`"),
            body: b(
              "`T` = text-এ define করা external function, `U` = undefined (অন্য কোথাও লাগবে), `t`/`d`/`b` ছোট হাতের = local (static)। `U` symbol-এর কোনো `T` না মিললে undefined reference।",
              "`T` is an external function defined in text, `U` is undefined (needed elsewhere), lowercase `t`/`d`/`b` are local (static). A `U` with no matching `T` is an undefined reference.",
            ),
            lang: "c",
            code: String.raw`gcc -c a.c && nm a.o
0000000000000000 T bump
0000000000000000 B counter
                 U puts`,
          },
          {
            title: b("Header-এ `static inline`", "`static inline` in headers"),
            body: b(
              "ছোট helper ফাংশন header-এ `static inline` রাখলে প্রতি TU নিজের কপি পায়, linker সংঘর্ষ হয় না এবং inline করা যায়।",
              "Small helpers placed in headers as `static inline` give each TU a private copy: no linker clash, and the compiler can inline them.",
            ),
          },
        ],
        checklist: [
          b("প্রতিটি header-এ guard আছে।", "Every header has a guard."),
          b("Header-এ কোনো non-static variable definition নেই।", "No non-static variable definitions in headers."),
          b("যা export করার না, তা `static`।", "Anything not exported is `static`."),
          b("Header নিজে self-contained: একা include করলেই কম্পাইল হয়।", "Each header is self-contained: it compiles when included alone."),
        ],
      },
      practicePrompt: {
        title: b("নিজে করো: `mathx` মডিউল", "Your Turn: a `mathx` Module"),
        prompt: b(
          "এক ফাইলের মধ্যে header অংশ ও implementation অংশ আলাদা comment দিয়ে লিখে `static` helper `clamp_internal` আর public `mathx_clamp` বানাও; main-এ `mathx_clamp(15, 0, 10)` প্রিন্ট করো।",
          "In one file, separate a header part from an implementation part by comments; write a `static` helper `clamp_internal` and a public `mathx_clamp`; print `mathx_clamp(15, 0, 10)` in main.",
        ),
        hint: b("Public ফাংশন helper-কে কল করবে; helper-এর prototype header অংশে থাকবে না।", "The public function calls the helper; the helper's prototype stays out of the header part."),
        lang: "c",
        sampleSolution: String.raw`#include <stdio.h>
int mathx_clamp(int v, int lo, int hi);
static int clamp_internal(int v, int lo, int hi) {
    return v < lo ? lo : (v > hi ? hi : v);
}
int mathx_clamp(int v, int lo, int hi) { return clamp_internal(v, lo, hi); }
int main(void) { printf("%d\n", mathx_clamp(15, 0, 10)); return 0; }
`,
      },
      nextBridge: {
        text: b(
          "Header জোড়া লাগানো শিখলে। **কিন্তু `#define` দিয়ে `SQUARE(x++)` লিখলে কী ভয়ংকর কাণ্ড ঘটে?** চলো preprocessor ও `_Generic` দেখি।",
          "You can now wire headers together. **But what horror does `SQUARE(x++)` unleash through `#define`?** Let's dissect the preprocessor and `_Generic`.",
        ),
        nextSlug: "c-preprocessor-macros-generic",
        nextTitle: b("Preprocessor, Macro ও `_Generic`", "Preprocessor, Macros & `_Generic`"),
      },
    },
  },

  // =========================================================================
  // LESSON 49: Preprocessor, Macros, Conditional Compilation & C11 _Generic
  // =========================================================================
  {
    slug: "c-preprocessor-macros-generic",
    stageId: 1,
    order: 49,
    cCurriculumTier: 2,
    codeMode: "c-only",
    title: {
      bn: "Preprocessor, Macro, Conditional Compilation ও C11 `_Generic`",
      en: "Preprocessor, Macros, Conditional Compilation & C11 `_Generic`",
    },
    shortTitle: { bn: "Macros ও _Generic", en: "Macros & _Generic" },
    summary: {
      bn: "Object-like বনাম function-like `#define` macro, `SQUARE(x++)`-এর double-evaluation ফাঁদ, `do { ... } while (0)` statement wrapper, `#` stringification ও `##` token pasting, `#ifdef`/`#error` দিয়ে conditional compilation এবং C11 `_Generic` দিয়ে টাইপ-নিরাপদ generic selection।",
      en: "Object-like vs function-like `#define` macros, the `SQUARE(x++)` double-evaluation trap, the `do { ... } while (0)` statement wrapper, `#` stringification and `##` token pasting, conditional compilation (`#ifdef`/`#error`), and C11 `_Generic` type-generic selection.",
    },
    readMinutes: 19,
    difficulty: "Intermediate",
    prerequisites: ["c-multifile-headers-linker"],
    whyItMatters: {
      bn: "Linux kernel, SQLite, `<math.h>` আর প্রায় সব এমবেডেড C কোডবেস preprocessor ও `_Generic`-এর ওপর নির্ভরশীল। Macro কীভাবে শুধুই টেক্সট বদলায় (টাইপ বা স্কোপ বোঝে না) তা না জানলে সূক্ষ্ম side-effect বাগ, `dangling else` ক্র্যাশ এবং রহস্যময় compile error-এ ঘণ্টার পর ঘণ্টা নষ্ট হয়।",
      en: "The Linux kernel, SQLite, `<math.h>`, and nearly every embedded C codebase rely on the preprocessor and `_Generic`. If you forget that macros are blind token substitution (with no type or scope rules), subtle side-effect bugs, dangling-`else` logic errors, and cryptic diagnostics will haunt you.",
    },
    mentalModel: {
      heading: {
        bn: "Preprocessor কম্পাইলার নয় — এটি একটি অন্ধ Token Find-and-Replace ইঞ্জিন",
        en: "The Preprocessor Is Not a Compiler — It Is a Blind Token Find-and-Replace Engine",
      },
      paragraphs: [
        {
          bn: "কম্পাইলার `int`, টাইপ-চেকিং বা স্কোপ দেখার আগেই Preprocessor (`cpp`) সোর্স ফাইল স্ক্যান করে `#include`, `#define`, `#ifdef` প্রক্রিয়া করে। Function-like macro `SQUARE(a)` কখনো আর্গুমেন্ট একবার মূল্যায়ন করে মান পাঠায় না; বরং আর্গুমেন্টের পুরো টোকেন-টেক্সট যেখানে `a` আছে সেখানে পেস্ট করে দেয়। তাই `SQUARE(1 + 2)` হয় `1 + 2 * 1 + 2` (যদি ব্র্যাকেট না থাকে), আর `SQUARE(x++)` হয় `((x++) * (x++))` — একই sequence point-এ দুবার পরিবর্তন, অর্থাৎ **Undefined Behavior (UB)**!",
          en: "Before the compiler ever checks types, scopes, or precedence, the preprocessor (`cpp`) expands `#include`, `#define`, and `#ifdef`. A function-like macro `SQUARE(a)` never evaluates its argument once and passes a value; it literally pastes the argument tokens wherever `a` appears. Thus `SQUARE(1 + 2)` becomes `1 + 2 * 1 + 2` without parentheses, and `SQUARE(x++)` becomes `((x++) * (x++))` — modifying `x` twice unsequenced, which is **Undefined Behavior (UB)**!",
        },
        {
          bn: "একাধিক স্টেটমেন্টের macro-কে যদি শুধু `{ a; b; }` দিয়ে ঘোরো, তাহলে `if (ok) MY_LOG(x); else recover();` লিখলে `{ ... };`-এর পরের সেমিকোলনটি `if` শেষ করে দেয় এবং `else` এতিম হয়ে syntax error দেয়। সমাধান হলো **`do { ... } while (0)`** (শেষে সেমিকোলন ছাড়া), যা প্রতিটি `if`/`else`-এ ঠিক একটি single statement হিসেবে আচরণ করে এবং `-O1+`-এ শূন্য ওভারহেডে অপটিমাইজ হয়ে যায়।",
          en: "Wrapping a multi-statement macro in bare `{ a; b; }` breaks `if (ok) MY_LOG(x); else recover();` because the trailing `;` closes the `if` and orphans the `else`. Wrapping it in **`do { ... } while (0)`** (with no trailing semicolon) forces it to parse as a single statement requiring the caller's `;`, with zero runtime overhead under optimization.",
        },
        {
          bn: "`#arg` টোকেনকে string literal বানায় (stringification), আর `a ## b` দুটি টোকেন জোড়া লাগিয়ে নতুন identifier বানায় (token pasting)। আর C11-এ যোগ হওয়া **`_Generic`** compile-time-এ কোনো এক্সপ্রেশনের টাইপ দেখে সঠিক ফাংশন বেছে নেয় — macro-এর মতো টাইপ-অন্ধ না হয়েও C-তে `print(42)`, `print(3.14)`, `print(\"hi\")` ধরনের type-generic API তৈরি করা যায়।",
          en: "`#arg` turns a macro parameter into a string literal (stringification), and `a ## b` fuses two tokens into a new identifier (token pasting). C11's **`_Generic`** inspects an expression's static type at compile time to dispatch to the right function — letting you build type-safe generic interfaces like `print(42)`, `print(3.14)`, `print(\"hi\")` in standard C.",
        },
      ],
      analogy: {
        bn: "Macro হলো স্টেনসিল ছাঁচ: যা ঢালো হুবহু তাই দেওয়ালে ছাপে, অর্থ বোঝে না। `do { ... } while (0)` হলো একটি শক্ত খাম যাতে একাধিক কাগজ ঢুকিয়ে এক চিঠির মতো পাঠানো যায়। আর `_Generic` হলো পোস্ট-অফিসের অটো-সর্টার যা খামের টাইপ-লেবেল দেখে সঠিক কাউন্টারে পাঠিয়ে দেয়।",
        en: "A macro is a stencil: it stamps whatever tokens you hand it without understanding meaning. `do { ... } while (0)` is a sealed envelope bundling multiple statements into one. `_Generic` is a compile-time mail sorter that reads the expression's type label and routes it to the matching slot.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে আন্দাজ করো: ধরো `#define SQUARE(x) ((x) * (x))`। তুমি লিখলে `int r = SQUARE(1 + 2);` এবং পরে `int b = 4; int s = SQUARE(b++);`। `r` ও `s`-এর ক্ষেত্রে কী ঘটবে বলে মনে হয়?",
        en: "Predict first: given `#define SQUARE(x) ((x) * (x))`, what happens for `int r = SQUARE(1 + 2);` and then `int b = 4; int s = SQUARE(b++);`?",
      },
      answer: {
        bn: "`SQUARE(1 + 2)` হয় `((1 + 2) * (1 + 2))` = `9` (ভেতরের ব্র্যাকেট রক্ষা করেছে)। কিন্তু `SQUARE(b++)` হয় `((b++) * (b++))` — একই এক্সপ্রেশনে `b` দুবার পরিবর্তিত হওয়ায় এটি **Undefined Behavior**; GCC `-Wsequence-point` warning দেবে এবং ফলাফল কম্পাইলার ভেদে `16`, `20` বা যা খুশি হতে পারে!",
        en: "`SQUARE(1 + 2)` expands to `((1 + 2) * (1 + 2))` = `9` (saved by parentheses). However, `SQUARE(b++)` expands to `((b++) * (b++))` — modifying `b` twice without sequencing is **Undefined Behavior**; GCC warns with `-Wsequence-point` and the result may be `16`, `20`, or anything else!",
      },
    },
    visualizerId: "byte-memory",
    visualizerIntro: {
      bn: "কল্পনা করো সোর্স কোড কীভাবে টোকেন-স্ট্রিমে রূপান্তরিত হয়: Preprocessor-এর ধাপে কোনো ভেরিয়েবল মেমোরি বা CPU রেজিস্টার নেই — কেবল টেক্সট ও টোকেন।",
      en: "Picture source code as a stream of tokens: during preprocessing there are no memory bytes or CPU registers yet — only raw text and tokens.",
    },
    codeExample: {
      title: { bn: "Safe Macro, Stringification, Token Pasting ও C11 `_Generic`", en: "Safe Macros, Stringification, Token Pasting & C11 `_Generic`" },
      description: {
        bn: "এই C17 প্রোগ্রামে `static inline` safe square, `do { ... } while (0)` লগিং ম্যাক্রো, `#`/`##`, `#if` conditional compilation এবং `_Generic`-ভিত্তিক `print_val()` দেখানো হয়েছে।",
        en: "This C17 program demonstrates a `static inline` safe square, a `do { ... } while (0)` assertion/log macro, `#`/`##`, `#if` conditional compilation, and a `_Generic`-based `print_val()`.",
      },
      c: {
        code: String.raw`#include <stdio.h>

/* Prefer static inline over function-like macros for value computation */
static inline int sq_int(int x) { return x * x; }

/* Stringification (#) + do { ... } while (0) statement wrapper */
#define CHECK_EXPR(expr)                                                     \
    do {                                                                     \
        if (!(expr)) {                                                       \
            printf("FAIL: %s (line %d)\n", #expr, __LINE__);                 \
        } else {                                                             \
            printf("PASS: %s\n", #expr);                                     \
        }                                                                    \
    } while (0)

/* Token pasting (##): generate typed max helpers */
#define DEFINE_MAX(type, suffix)                                             \
    static inline type max_##suffix(type a, type b) { return a > b ? a : b; }

DEFINE_MAX(int, int)
DEFINE_MAX(double, dbl)

/* Conditional compilation guard */
#if !defined(__STDC_VERSION__) || (__STDC_VERSION__ < 201112L)
#error "This example requires C11 or newer for _Generic."
#endif

static void print_i(int v)          { printf("int: %d\n", v); }
static void print_d(double v)       { printf("double: %.2f\n", v); }
static void print_s(const char *v)  { printf("str: %s\n", v); }

/* C11 _Generic type-safe dispatch */
#define print_val(x) _Generic((x),                                           \
    int:          print_i,                                                   \
    double:       print_d,                                                   \
    char *:       print_s,                                                   \
    const char *: print_s                                                    \
)(x)

int main(void) {
    int n = 4;
    printf("sq_int(n++) = %d, n is now %d\n", sq_int(n++), n);

    if (n == 5)
        CHECK_EXPR(max_int(3, 9) == 9);
    else
        printf("unreachable\n");

    printf("max_dbl = %.1f\n", max_dbl(2.5, 1.2));

    print_val(42);
    print_val(3.14159);
    print_val("hello _Generic");
    return 0;
}
`,
        note: b(
          "`sq_int(n++)` শুধু একবার `n++` মূল্যায়ন করে (16 ও n=5)। `gcc -E` দিয়ে Preprocessor-এর তৈরি আসল C কোড নিজে চোখে দেখো।",
          "`sq_int(n++)` evaluates `n++` exactly once (16, leaving n=5). Run `gcc -E` to inspect the exact preprocessed C code.",
        ),
        runCmd: "gcc -std=c17 -Wall -Wextra -o macro_demo macro_demo.c && ./macro_demo",
      },
      rust: noRust("macros and _Generic"),
      csharp: noCs("macros and _Generic"),
    },
    keyTakeaways: [
      {
        title: b("ভ্যালু-রিটার্নিং macro-এর চেয়ে `static inline` ভালো", "Prefer `static inline` over value macros"),
        detail: b(
          "`static inline` ফাংশনে টাইপ-চেকিং আছে, আর্গুমেন্ট ঠিক একবারই মূল্যায়িত হয় এবং `-O1+`-এ একই দ্রুত মেশিন কোড দেয়।",
          "`static inline` functions have real type checking, evaluate arguments exactly once, and optimize to the same machine code at `-O1+`.",
        ),
      },
      {
        title: b("Macro-তে সব প্যারামিটার ও পুরো বডি ব্র্যাকেটে রাখো", "Parenthesize every parameter and the whole body"),
        detail: b(
          "`#define MUL(a, b) ((a) * (b))` — তবে এটিও `MUL(x++, y)` double-evaluation বাগ ঠেকাতে পারে না।",
          "`#define MUL(a, b) ((a) * (b))` — yet parentheses still cannot prevent double evaluation like `MUL(x++, y)`.",
        ),
      },
      {
        title: b("Multi-statement macro মানেই `do { ... } while (0)`", "Multi-statement macros need `do { ... } while (0)`"),
        detail: b(
          "শেষে সেমিকোলন ছাড়া `do { ... } while (0)` দিলে `if (...) MACRO(); else ...` সবসময় সঠিকভাবে পার্স হয়।",
          "Omitting the trailing semicolon makes `if (...) MACRO(); else ...` parse cleanly as a single statement.",
        ),
      },
      {
        title: b("C11 `_Generic` হলো টাইপ-নিরাপদ overloading", "C11 `_Generic` enables type-safe dispatch"),
        detail: b(
          "C-তে ফাংশন overloading নেই, কিন্তু `_Generic` compile-time-এ এক্সপ্রেশনের টাইপ দেখে শূন্য runtime খরচে সঠিক ফাংশন বেছে নেয়।",
          "C lacks function overloading, but `_Generic` dispatches on the static type at compile time with zero runtime cost.",
        ),
      },
    ],
    tradeoffs: [
      {
        label: b("Compile-time codegen", "Compile-time codegen"),
        c: b("Textual `#define` macro + `_Generic` (হাইজিন নেই)।", "Textual `#define` macros + `_Generic` (no hygiene)."),
        rust: b("Hygienic `macro_rules!`, proc macros ও generics।", "Hygienic `macro_rules!`, proc macros, and generics."),
        csharp: b("Generic types/methods ও Roslyn source generators।", "Generic types/methods and Roslyn source generators."),
      },
      {
        label: b("Conditional build", "Conditional build"),
        c: b("`#ifdef` / `#if` / `#error` (preprocessor)।", "`#ifdef` / `#if` / `#error` (preprocessor)."),
        rust: b("`#[cfg(...)]` AST-স্তরের conditional compilation।", "`#[cfg(...)]` AST-level conditional compilation."),
        csharp: b("`#if` / `[Conditional]` attributes।", "`#if` / `[Conditional]` attributes."),
      },
    ],
    quiz: [
      qz(
        "c-t2-l2-q1",
        "`#define SQUARE(x) x * x` (ব্র্যাকেট ছাড়া) লিখলে `SQUARE(1 + 2)`-এর মান কত হবে?",
        "With `#define SQUARE(x) x * x` (no parentheses), what does `SQUARE(1 + 2)` evaluate to?",
        ["9", "5", "6", "Compile error"],
        1,
        "এটি `1 + 2 * 1 + 2` হিসেবে এক্সপ্যান্ড হয়। গুণের precedence বেশি বলে `1 + 2 + 2 = 5`।",
        "It expands to `1 + 2 * 1 + 2`. Operator precedence evaluates multiplication first: `1 + 2 + 2 = 5`.",
      ),
      qz(
        "c-t2-l2-q2",
        "`#define SQUARE(x) ((x) * (x))` ব্যবহার করে `int i = 3; int y = SQUARE(i++);` লিখলে মূল সমস্যা কী?",
        "With `#define SQUARE(x) ((x) * (x))`, what is the core bug in `int i = 3; int y = SQUARE(i++);`?",
        [
          ["Overflow হবে", "Guaranteed integer overflow"],
          ["Syntax error হবে", "Syntax error"],
          ["Double evaluation — `i` দুবার পরিবর্তিত হওয়ায় Undefined Behavior", "Double evaluation — `i` is modified twice unsequenced (UB)"],
          ["`y` সবসময় 0 হবে", "`y` is always 0"],
        ],
        2,
        "`((i++) * (i++))` একই sequence point-এ `i`-কে দুবার modify করে — এটি ISO C-তে Undefined Behavior।",
        "`((i++) * (i++))` modifies `i` twice with no sequence point between — Undefined Behavior in ISO C.",
      ),
      qz(
        "c-t2-l2-q3",
        "একাধিক স্টেটমেন্টের macro-তে `do { ... } while (0)` কেন ব্যবহার করা হয়?",
        "Why wrap a multi-statement macro in `do { ... } while (0)`?",
        [
          ["লুপ তৈরি করে দ্রুত চালানোর জন্য", "To create a fast retry loop"],
          ["যাতে `if (c) M(); else f();`-এ সেমিকোলন `else`-কে ভেঙে না দেয়", "So the caller's semicolon does not break `if (c) M(); else f();`"],
          ["Heap allocation বন্ধ করতে", "To prevent heap allocations"],
          ["Macro-কে inline ফাংশনে রূপান্তর করতে", "To turn the macro into an inline function"],
        ],
        1,
        "খালি `{ ... }` ব্লকের পরে `;` দিলে `if` শেষ হয়ে যায় ও `else` orphan হয়ে compile error দেয়। `do { ... } while (0)` ঠিক একটি statement হিসেবে কাজ করে।",
        "A trailing `;` after bare `{ ... }` terminates the `if` statement and orphans `else`. `do { ... } while (0)` binds cleanly as a single statement.",
      ),
      qz(
        "c-t2-l2-q4",
        "`#define STR(x) #x` আর `#define CAT(a, b) a ## b` দিলে `STR(foo)` এবং `CAT(var, 1)` কী তৈরি করবে?",
        "Given `#define STR(x) #x` and `#define CAT(a, b) a ## b`, what do `STR(foo)` and `CAT(var, 1)` expand to?",
        [
          ["`foo` এবং `var_1`", "`foo` and `var_1`"],
          ["`\"foo\"` এবং `var1`", "`\"foo\"` and `var1`"],
          ["`'foo'` এবং `var 1`", "`'foo'` and `var 1`"],
          ["`\"foo\"` এবং `\"var1\"`", "`\"foo\"` and `\"var1\"`"],
        ],
        1,
        "`#x` টোকেনকে double-quoted string literal (`\"foo\"`) বানায়; `a ## b` দুটি টোকেন জোড়া লাগিয়ে `var1` identifier বানায়।",
        "`#x` stringifies the token into `\"foo\"`; `a ## b` pastes two tokens into the single identifier `var1`.",
      ),
      qz(
        "c-t2-l2-q5",
        "C11 `_Generic` কোন সময়ে টাইপ নির্বাচন করে?",
        "When does C11 `_Generic` select its matching association?",
        [
          ["Runtime-এ vtable দেখে", "At runtime via a vtable"],
          ["Linker-এ symbol দেখে", "At link time by symbol inspection"],
          ["Compile time-এ controlling expression-এর static type দেখে", "At compile time using the controlling expression's static type"],
          ["Preprocessor-এ text দেখে", "In the preprocessor using raw text"],
        ],
        2,
        "`_Generic` compile-time ফিচার; এটি controlling expression মূল্যায়নও করে না, শুধু তার টাইপ দেখে শাখা বেছে নেয়।",
        "`_Generic` is resolved at compile time; it does not even evaluate the controlling expression, only checks its static type.",
      ),
    ],
    furtherReading: [
      ref("Beej's Guide to C Programming (v1.1.2)", "Brian Hall", "Ch 19 (The C Preprocessor, পৃ. ১৩১–১৫১; PDF পৃ. ১৪১–১৬১) ও Ch 32.2 (`_Generic` Selections, পৃ. ২৪৪–২৪৭; PDF পৃ. ২৫৪–২৫৭)", "Ch 19 (The C Preprocessor, pp. 131–151; PDF pp. 141–161) & Ch 32.2 (Generic Selections / `_Generic`, pp. 244–247; PDF pp. 254–257)", "https://beej.us/guide/bgc/"),
      ref("GCC CPP Manual", "GNU Project", "Macros, Stringizing, Concatenation & Conditionals", "Macros, Stringizing, Concatenation & Conditionals", "https://gcc.gnu.org/onlinedocs/cpp/Macros.html"),
    ],
    deepChapter: {
      primer: {
        title: b("শব্দ আগে চিনে নাও", "Vocabulary First"),
        intro: b(
          "Preprocessor ও `_Generic` বোঝার জন্য এই ৫টি শব্দ অপরিহার্য।",
          "These five terms unlock the preprocessor and `_Generic`.",
        ),
        terms: [
          { term: "Object-like Macro", meaning: b("প্যারামিটার-হীন `#define PI 3.14` — সরাসরি কনস্ট্যান্ট বা ফ্ল্যাগ বদল।", "A parameterless `#define PI 3.14` replacing an identifier with tokens.") },
          { term: "Function-like Macro", meaning: b("`#define F(x) ...` — নামের পর স্পেস ছাড়াই `(` থাকতে হয়।", "`#define F(x) ...` — `(` must immediately follow the name with no space.") },
          { term: "Stringification (#)", meaning: b("Macro প্যারামিটারকে `\"...\"` string literal-এ পরিণত করে।", "Turns a macro argument's raw tokens into a `\"...\"` string literal.") },
          { term: "Token Pasting (##)", meaning: b("দুটি টোকেনকে জোড়া দিয়ে একটি নতুন টোকেন/identifier বানায়।", "Glues two adjacent tokens into a single new identifier or token.") },
          { term: "_Generic Selection", meaning: b("C11 compile-time টাইপ সুইচ — শূন্য runtime ওভারহেড।", "C11 compile-time type switch with zero runtime overhead.") },
        ],
      },
      naiveExample: {
        heading: b("ভুল প্রথম প্রয়াস: অসুরক্ষিত `SQUARE` ও `if`/`else` macro", "Naive First Try: Unprotected `SQUARE` and Bare Block Macro"),
        intro: b(
          "একটি ছোট ম্যাক্রোতে ব্র্যাকেট ও সেমিকোলনের অভাবে কীভাবে দুটি মারাত্মক বাগ ঢোকে দেখো।",
          "Watch how missing parentheses and side effects produce silent wrong math and UB in one tiny program.",
        ),
        lang: "c",
        code: String.raw`#include <stdio.h>
#define SQUARE(x) x * x

int main(void) {
    int r = SQUARE(1 + 2);
    int n = 4;
    int s = SQUARE(n++);   /* expands to n++ * n++ : UB! */
    printf("r=%d s=%d n=%d\n", r, s, n);
    return 0;
}
`,
        output: String.raw`gcc -std=c17 -Wall -Wextra naive_macro.c -o naive_macro
naive_macro.c: In function 'main':
naive_macro.c:2:21: warning: operation on 'n' may be undefined [-Wsequence-point]
    2 | #define SQUARE(x) x * x
      |                   ~~^~~
r=5 s=20 n=6`,
        whyItFailed: [
          b("`SQUARE(1 + 2)` আসলে `1 + 2 * 1 + 2` হয়ে `5` দিয়েছে (`9` নয়)।", "`SQUARE(1 + 2)` expanded to `1 + 2 * 1 + 2`, yielding `5` instead of `9`."),
          b("`SQUARE(n++)` আসলে `n++ * n++` হয়ে `n`-কে দুবার বাড়িয়েছে (6) ও UB ঘটিয়েছে।", "`SQUARE(n++)` expanded to `n++ * n++`, incrementing `n` twice (to 6) with UB."),
          b("সমাধান: `static inline int square(int x) { return x * x; }` — টাইপ-নিরাপদ ও single evaluation।", "Fix: `static inline int square(int x) { return x * x; }` — type-safe and single-evaluation."),
        ],
      },
      microSteps: [
        {
          stepTitle: b("ধাপ ১: `gcc -E` দিয়ে এক্সপ্যানশন দেখা", "Step 1: Inspect Expansion with `gcc -E`"),
          explain: b("সন্দেহ হলে অনুমান না করে preprocessor-এর আউটপুট সরাসরি দেখো।", "Never guess what a macro expands to — ask `gcc -E`."),
          lang: "c",
          code: String.raw`#define MAX_BUF 64
#define ADD(a, b) ((a) + (b))
int x = ADD(MAX_BUF, 1) * 2;
`,
          output: String.raw`int x = ((64) + (1)) * 2;`,
          breakdown: [
            b("`MAX_BUF` আগে নিজের সংজ্ঞায় বদলে `64` হয়েছে।", "`MAX_BUF` expands to `64` before the compiler parses the expression."),
            b("বাইরের `(...)` থাকায় `* 2` পুরো যোগফলের ওপর বসেছে।", "Outer parentheses ensure `* 2` applies to the whole sum."),
          ],
        },
        {
          stepTitle: b("ধাপ ২: `do { ... } while (0)`", "Step 2: `do { ... } while (0)`"),
          explain: b("`if (...) MACRO(); else ...` প্যাটার্নে নিরাপদ statement wrapper।", "Safe statement wrapper for the `if (...) MACRO(); else ...` pattern."),
          lang: "c",
          code: String.raw`#include <stdio.h>
#define SWAP_INT(a, b) do { int _t = (a); (a) = (b); (b) = _t; } while (0)
int main(void) {
    int x = 1, y = 2;
    if (x < y)
        SWAP_INT(x, y);
    else
        printf("no swap\n");
    printf("x=%d y=%d\n", x, y);
    return 0;
}
`,
          output: "x=2 y=1",
          breakdown: [
            b("লুপটি ঠিক একবার চলে এবং `-O1+`-এ পুরোপুরি মুছে যায়।", "The loop executes exactly once and vanishes completely under optimization."),
            b("Macro-এর ভেতরের লোকাল ভেরিয়েবল `_t` আলাদা স্কোপে থাকে।", "The temporary `_t` stays scoped inside the `do` block."),
          ],
        },
        {
          stepTitle: b("ধাপ ৩: `#` ও `##` দিয়ে কোড জেনারেশন", "Step 3: Code Generation with `#` and `##`"),
          explain: b("ডিবাগ লগ ও boilerplate কমাতে stringification ও token pasting।", "Stringification and token pasting cut debug-logging and typed boilerplate."),
          lang: "c",
          code: String.raw`#include <stdio.h>
#define PRINT_VAR(v) printf("%s = %d\n", #v, (v))
#define MAKE_FN(name) int get_##name(void) { return 42; }
MAKE_FN(answer)
int main(void) {
    int score = 95;
    PRINT_VAR(score);
    printf("fn=%d\n", get_answer());
    return 0;
}
`,
          output: String.raw`score = 95
fn=42`,
          breakdown: [
            b("`#v` সরাসরি `\"score\"` স্ট্রিং লিটারাল বানিয়েছে।", "`#v` produces the string literal `\"score\"`."),
            b("`get_##name` মিলে `get_answer` ফাংশন নাম তৈরি করেছে।", "`get_##name` fuses into the identifier `get_answer`."),
          ],
        },
        {
          stepTitle: b("ধাপ ৪: C11 `_Generic`", "Step 4: C11 `_Generic`"),
          explain: b("Controlling expression মূল্যায়ন হয় না, তাই `n++`ও নিরাপদ!", "The controlling expression is not evaluated in `_Generic`, so `n++` only runs once!"),
          lang: "c",
          code: String.raw`#include <stdio.h>
#define TYPE_NAME(x) _Generic((x), \
    int: "int",                    \
    double: "double",              \
    default: "other")
int main(void) {
    int a = 1;
    double b = 2.0;
    printf("%s %s %s\n", TYPE_NAME(a), TYPE_NAME(b), TYPE_NAME('c'));
    return 0;
}
`,
          output: "int double int",
          breakdown: [
            b("চমকপ্রদ তথ্য: C-তে character constant `'c'`-এর টাইপ `int`, `char` নয়!", "Classic C quirk: a character constant `'c'` has type `int`, not `char`!"),
            b("`default:` শাখা অজানা টাইপের জন্য fallback দেয়।", "The `default:` branch handles unmatched types."),
          ],
        },
      ],
      symbolWarning: {
        title: b("চিহ্ন যা বিভ্রান্ত করে", "Symbols That Mislead"),
        items: [
          { symbol: "#define F(x)", context: b("macro definition", "macro definition"), meaning: b("`F` ও `(`-এর মাঝে স্পেস দিলে এটি object-like macro হয়ে যাবে!", "A space between `F` and `(` turns it into an object-like macro!") },
          { symbol: "#", context: b("macro body-তে", "inside a macro body"), meaning: b("Stringification: প্যারামিটারকে `\"...\"` বানায়।", "Stringification: wraps the argument tokens in double quotes.") },
          { symbol: "##", context: b("macro body-তে", "inside a macro body"), meaning: b("Token pasting: দুটি টোকেন জুড়ে একটি বানায়।", "Token pasting: merges two tokens into one.") },
          { symbol: "!", context: b("`#if !defined(X)`", "`#if !defined(X)`"), meaning: b("একাধিক শর্ত একত্রে লেখার জন্য (`#ifdef` শুধু একটি)।", "Combines conditions (`#ifdef` only checks one macro).") },
        ],
      },
      expressionInspector: [
        { expr: "SQUARE(1 + 2)  /* #define SQUARE(x) x*x */", type: "int", value: "5", explanation: b("`1 + 2 * 1 + 2` হয় — ভুল!", "Expands to `1 + 2 * 1 + 2` — precedence bug!") },
        { expr: "SQUARE(n++)  /* #define SQUARE(x) ((x)*(x)) */", type: "int", value: "UB", explanation: b("একই এক্সপ্রেশনে `n` দুবার পরিবর্তিত হয়।", "Modifies `n` twice unsequenced.") },
        { expr: "_Generic('a', int: 1, char: 2)", type: "int", value: "1", explanation: b("C-তে `'a'` হলো `int`, `char` নয়।", "In C, character literals have type `int`.") },
        { expr: "#define X 10\n#undef X", type: "directive", value: "removed", explanation: b("ম্যাক্রোর জীবনসীমা ফাইল শেষে নয়, `#undef`-এ শেষ হতে পারে।", "Removes `X` from subsequent expansion.") },
      ],
      walkthroughTitle: b("গাইডেড ওয়াকথ্রু: টোকেন থেকে টাইপ-নিরাপদ ডিসপ্যাচ", "Guided Walkthrough: From Raw Tokens to Type-Safe Dispatch"),
      traps: [
        {
          title: b("Macro-এর ভেতর নামের পর স্পেস", "Space between macro name and `(`"),
          severity: "compile-error",
          lang: "c",
          incorrectCode: String.raw`#define DOUBLE (x) ((x) * 2)
int v = DOUBLE(5);`,
          errorOutput: String.raw`error: 'x' undeclared (first use in this function)
note: macro expands to: (x) ((x) * 2)(5)`,
          correctCode: String.raw`#define DOUBLE(x) ((x) * 2)
int v = DOUBLE(5);`,
          explanation: b("স্পেস দিলে Preprocessor `(x) ((x) * 2)`-কে body ধরে নেয়।", "A space makes `(x) ((x) * 2)` the replacement list of an object-like macro."),
        },
        {
          title: b("খালি `{ ... }` ব্লক macro ও `else`", "Bare `{ ... }` macro breaks `if/else`"),
          severity: "compile-error",
          lang: "c",
          incorrectCode: String.raw`#define LOG(m) { puts("INFO"); puts(m); }
if (ok) LOG("hi");
else puts("fail");`,
          errorOutput: String.raw`error: 'else' without a previous 'if'`,
          correctCode: String.raw`#define LOG(m) do { puts("INFO"); puts(m); } while (0)
if (ok) LOG("hi");
else puts("fail");`,
          explanation: b("`{ ... };`-এর সেমিকোলন `if` শেষ করে দেয়; `do { ... } while (0)` বাধ্যতামূলকভাবে `;` গ্রাস করে।", "The `;` after `{ ... }` closes the `if`; `do { ... } while (0)` safely absorbs it."),
        },
        {
          title: b("`_Generic`-এ duplicate type", "Duplicate compatible type in `_Generic`"),
          severity: "compile-error",
          lang: "c",
          incorrectCode: String.raw`#include <stdint.h>
#define F(x) _Generic((x), int: 1, int32_t: 2)`,
          errorOutput: String.raw`error: '_Generic' selector of type 'int' is compatible with previously specified type`,
          correctCode: String.raw`#define F(x) _Generic((x), int: 1, long: 2, double: 3)`,
          explanation: b("অনেক প্ল্যাটফর্মে `int32_t` আসলে `int`-এরই typedef; তাই দুটি branch সংঘর্ষ করে।", "`int32_t` is often a typedef for `int`, causing a duplicate association error."),
        },
      ],
      advancedDive: {
        heading: b("গভীরে: Double-Expansion ও `#` / `##`-এর নিয়ম", "Deep Dive: Two-Level Indirection for `#` and `##`"),
        intro: b(
          "`#` বা `##` লাগালে আর্গুমেন্ট আগে expand হয় না। তাই `__LINE__`-এর মতো macro-কে স্ট্রিং বানাতে দুই স্তরের macro লাগে।",
          "Arguments adjacent to `#` or `##` are NOT prescanned for expansion. Converting `__LINE__` into a string literal requires a two-level wrapper.",
        ),
        blocks: [
          {
            title: b("দুই স্তরের Stringification", "Two-Level Stringification"),
            body: b(
              "বাইরের `STR(x)` আগে `x` (`__LINE__`) কে `42` বানায়, তারপর ভেতরের `STR_IMPL(42)`-এ পাঠায় যেখানে `#` সেটিকে `\"42\"` বানায়।",
              "The outer `STR(x)` forces macro expansion of `__LINE__` to `42`, then forwards it to `STR_IMPL(42)` where `#` turns it into `\"42\"`.",
            ),
            lang: "c",
            code: String.raw`#define STR_IMPL(x) #x
#define STR(x) STR_IMPL(x)
const char *tag = "line:" STR(__LINE__);   /* "line:3" */`,
          },
          {
            title: b("`#error` দিয়ে compile-time গার্ড", "Fail-Fast Platform Guards with `#error`"),
            body: b(
              "অসমর্থিত OS বা পুরোনো C standard-এ রহস্যময় linker error পাওয়ার চেয়ে `#if ... #error \"...\" #endif` দিয়ে সঙ্গে সঙ্গে পরিষ্কার বার্তা দাও।",
              "Rather than failing late with cryptic compiler errors on an unsupported target, fail loudly with `#error`.",
            ),
          },
        ],
        checklist: [
          b("ভ্যালু-কম্পিউটেশনে macro-এর বদলে `static inline` ব্যবহার করেছি।", "Used `static inline` instead of function-like macros for value computation."),
          b("সব multi-statement macro `do { ... } while (0)` দিয়ে মোড়ানো।", "Wrapped multi-statement macros in `do { ... } while (0)`."),
          b("সন্দেহজনক macro `gcc -E` দিয়ে পরীক্ষা করেছি।", "Inspected tricky macro expansions with `gcc -E`."),
          b("প্ল্যাটফর্ম বা standard নির্ভর কোডে `#if` + `#error` আছে।", "Guarded standard/platform assumptions with `#if` + `#error`."),
        ],
      },
      practicePrompt: {
        title: b("নিজে করো: Generic `abs_val()` ম্যাক্রো", "Your Turn: Generic `abs_val()` Macro"),
        prompt: b(
          "C11 `_Generic` ব্যবহার করে `abs_val(x)` লেখো যা `int`-এর জন্য `abs`, `long`-এর জন্য `labs` ও `double`-এর জন্য `fabs` কল করবে; `main`-এ `-7`, `-12L` ও `-3.5` টেস্ট করো।",
          "Write a C11 `_Generic` macro `abs_val(x)` dispatching `int` -> `abs`, `long` -> `labs`, and `double` -> `fabs`; test `-7`, `-12L`, and `-3.5` in `main`.",
        ),
        hint: b("`<stdlib.h>` ও `<math.h>` include করো এবং `_Generic((x), ...)(x)` ফর্ম ব্যবহার করো।", "Include `<stdlib.h>` and `<math.h>`, and use the `_Generic((x), ...)(x)` pattern."),
        lang: "c",
        sampleSolution: String.raw`#include <math.h>
#include <stdio.h>
#include <stdlib.h>

#define abs_val(x) _Generic((x), \
    int:    abs,                 \
    long:   labs,                \
    double: fabs                 \
)(x)

int main(void) {
    printf("%d %ld %.1f\n", abs_val(-7), abs_val(-12L), abs_val(-3.5));
    return 0;
}
`,
      },
      nextBridge: {
        text: b(
          "Macro-র ফাঁদ এড়ানো ও `_Generic` শিখলে। **এবার কম্পাইলারের অপটিমাইজেশন, pointer aliasing আর হার্ডওয়্যার/থ্রেডের সাথে কথা বলার চারটি qualifier — `const`, `restrict`, `volatile`, `_Atomic`!**",
          "You now tame macros and `_Generic`. **Next: the four qualifiers that govern correctness, SIMD vectorization, hardware MMIO, and concurrency — `const`, `restrict`, `volatile`, and `_Atomic`!**",
        ),
        nextSlug: "c-qualifiers-const-restrict-atomic",
        nextTitle: b("`const`, `restrict`, `volatile` ও `_Atomic`", "`const`, `restrict`, `volatile` & `_Atomic`"),
      },
    },
  },

  // =========================================================================
  // LESSON 50: Type Qualifiers — const, restrict, volatile & C11 _Atomic
  // =========================================================================
  {
    slug: "c-qualifiers-const-restrict-atomic",
    stageId: 1,
    order: 50,
    cCurriculumTier: 2,
    codeMode: "c-only",
    title: {
      bn: "Type Qualifiers: `const`, `restrict`, `volatile`, `_Atomic` ও `_Thread_local`",
      en: "Type Qualifiers: `const`, `restrict`, `volatile`, `_Atomic` & `_Thread_local`",
    },
    shortTitle: { bn: "Qualifiers ও Atomic", en: "Qualifiers & Atomic" },
    summary: {
      bn: "ডান-থেকে-বামে `const` পড়া (`const int *` বনাম `int * const`), `restrict` aliasing প্রতিশ্রুতি যা SIMD/vectorization খুলে দেয় (ভাঙলে UB!), হার্ডওয়্যার/MMIO-র জন্য `volatile` (থ্রেড সিঙ্ক্রোনাইজেশনের জন্য নয়!), এবং C11 `_Atomic` ও `_Thread_local`।",
      en: "Reading `const` right-to-left (`const int *` vs `int * const`), the `restrict` aliasing promise that unlocks SIMD vectorization (and UB if violated!), `volatile` for MMIO/hardware registers (NOT thread synchronization!), and C11 `_Atomic` / `_Thread_local`.",
    },
    readMinutes: 19,
    difficulty: "Intermediate",
    prerequisites: ["c-preprocessor-macros-generic"],
    whyItMatters: {
      bn: "এই চারটি কীওয়ার্ড কম্পাইলারকে জানায় একটি মেমোরি ঠিকানা কতটা পরিবর্তনশীল, অন্য কোনো পয়েন্টারের সাথে শেয়ারড কি না, হার্ডওয়্যার নিজে বদলে দিতে পারে কি না, আর একাধিক থ্রেড একসাথে ছুঁতে পারে কি না। ভুল qualifier মানে হয় ধীর কোড, নয়তো `-O2`-এ অদৃশ্য হয়ে যাওয়া লুপ বা মারাত্মক Data Race!",
      en: "These four keywords tell the compiler whether memory may be mutated, whether pointers can alias, whether hardware changes it behind C's back, and whether threads race on it. Getting them wrong yields slow code, loops deleted under `-O2`, or silent data races!",
    },
    mentalModel: {
      heading: {
        bn: "Qualifier হলো মেমোরি অ্যাক্সেসের ওপর কম্পাইলারের সাথে তোমার আইনি চুক্তি",
        en: "Qualifiers Are Legal Contracts Between You and the Optimizer About Memory Access",
      },
      paragraphs: [
        {
          bn: "`const` ডান-থেকে-বামে পড়ো (`*`-এর অবস্থান দেখে): **`const int *p`** (বা `int const *p`) = *pointer to a const int* (পয়েন্টার বদলাতে পারে, `*p` নয়)। **`int * const p`** = *const pointer to an int* (`*p` বদলাতে পারে, পয়েন্টার নয়)। **`const int * const p`** = দুটোই লক।",
          en: "Read `const` right-to-left around the `*`: **`const int *p`** (or `int const *p`) is a *pointer to const int* (you can re-seat `p`, not write `*p`). **`int * const p`** is a *const pointer to int* (you can write `*p`, not re-seat `p`). **`const int * const p`** locks both.",
        },
        {
          bn: "**`restrict`** (C99) কম্পাইলারকে প্রতিশ্রুতি দেয়: এই পয়েন্টারের লাইফটাইমে যে মেমোরিটি এটি ছোঁয়, অন্য কোনো পয়েন্টার সেটি ছোঁবে না। তখন কম্পাইলার প্রতি ইটারেশনে মেমোরি reload না করে রেজিস্টারে রাখতে পারে এবং **SIMD (AVX/NEON)** ভেক্টর ইন্সট্রাকশন জেনারেট করতে পারে। এ কারণেই `memcpy`-তে `restrict` থাকে আর `memmove`-এ থাকে না। প্রতিশ্রুতি ভেঙে ওভারল্যাপ করা মেমোরি পাঠালে সরাসরি **Undefined Behavior**!",
          en: "**`restrict`** (C99) promises the compiler that for this pointer's lifetime, no other pointer accesses the same modified memory. That lets the compiler hoist loads into registers and auto-vectorize loops into **SIMD (AVX/NEON)** instructions — the exact difference between `memcpy` (`restrict`) and `memmove` (overlap allowed). Breaking the promise with overlapping buffers is **Undefined Behavior**!",
        },
        {
          bn: "**`volatile`** বলে: 'এই ঠিকানা তোমার অজান্তেই বদলে যেতে পারে (MMIO হার্ডওয়্যার রেজিস্টার, `sig_atomic_t` সিগনাল হ্যান্ডলার, `setjmp`)' — তাই প্রতিবার পড়া/লেখা বাদ বা reorder কোরো না। **সতর্কতা:** `volatile` কোনো memory fence বা atomicity দেয় না! তাই মাল্টি-থ্রেডেড শেয়ারড কাউন্টারের জন্য `volatile` ব্যবহার করা ক্লাসিক বাগ; সেখানে C11 **`_Atomic`** (`<stdatomic.h>`) অথবা mutex ব্যবহার করো, আর প্রতি থ্রেডে আলাদা কপি চাইলে **`_Thread_local`**।",
          en: "**`volatile`** tells the compiler that memory may change outside C's control (MMIO hardware registers, signal handlers, `setjmp`), forbidding caching or dead-store elimination. **Warning:** `volatile` provides NO atomicity and NO CPU memory barrier! Using `volatile` for thread synchronization is a classic bug — use C11 **`_Atomic`** (`<stdatomic.h>`) or mutexes for shared state, and **`_Thread_local`** for per-thread state.",
        },
      ],
      analogy: {
        bn: "`const` = 'দেখবে, হাত দেবে না'। `restrict` = 'এই ঘরটার চাবি শুধু আমার কাছেই আছে — নিশ্চিন্তে দ্রুত কাজ করো'। `volatile` = 'বাইরের জানালা, প্রতিবার তাকিয়ে দেখো বৃষ্টি হচ্ছে কি না, পুরোনো স্মৃতি থেকে উত্তর দিও না'। `_Atomic` = 'ব্যাংকের নিরাপদ টেলার উইন্ডো, একসাথে দুজন এলেও লেনদেন অর্ধেক হয় না'।",
        en: "`const` = look, do not touch. `restrict` = I hold the only key to this room, go fast. `volatile` = a window outside — look fresh every time, never cache the weather. `_Atomic` = an indivisible bank transaction even with two tellers at once.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "`void scale_add(size_t n, int * restrict out, const int * restrict a, int k)` ফাংশনে `out[i] = a[i] * k + out[0];` লেখা আছে। `restrict` না থাকলে কম্পাইলারকে প্রতিবার `out[0]` মেমোরি থেকে reload করতে হয় কেন?",
        en: "In `void scale_add(size_t n, int * restrict out, const int * restrict a, int k)` with loop `out[i] = a[i] * k + out[0];`, why does dropping `restrict` stop the compiler from hoisting `out[0]`? And what if `out` and `a` actually overlap when `restrict` IS present?",
      },
      answer: {
        bn: "`restrict` ছাড়া `a` আর `out` একই মেমোরিতে ওভারল্যাপ (alias) করতে পারে (যদিও `a` const, অন্য কোডে `out[0]`-কে `a[i]` স্পর্শ করতে পারে বা `out[0]` নিজেই `i=0`-তে বদলায়)। আর `restrict` রেখে ওভারল্যাপ করা অ্যারে পাঠালে কম্পাইলার `a[i]` পুরোনো ক্যাশ বা SIMD লেনে পড়বে — ফলে **UB ও ভুল ডেটা**!",
        en: "Without `restrict`, `a` and `out` may alias the same bytes, forcing cautious loads each iteration (and `out[0]` changes on iteration 0). Passing overlapping arrays when `restrict` IS promised violates the contract and triggers **UB** — often producing wrong results under `-O2` SIMD!",
      },
    },
    visualizerId: "pointer-swap",
    visualizerIntro: {
      bn: "দুটি পয়েন্টার কি একই মেমোরি বক্সের দিকে তাকিয়ে আছে (aliasing)? না থাকলে তবেই `restrict` নিরাপদ এবং SIMD সমান্তরালভাবে কাজ করতে পারে।",
      en: "Do two pointers target the same memory box (aliasing)? Only when they are strictly disjoint is `restrict` legal and SIMD vectorization safe.",
    },
    codeExample: {
      title: { bn: "`const` ডান-থেকে-বামে, `restrict` অ্যাক্সেস, `volatile` ও `_Atomic`", en: "`const` Right-to-Left, `restrict`, `volatile` & `_Atomic`" },
      description: {
        bn: "এই C17 প্রোগ্রামে চারটি qualifier-এর সঠিক ব্যবহার দেখানো হয়েছে: `const` পয়েন্টার ভ্যারিয়েন্ট, `restrict` ভেক্টর add, সিমুলেটেড MMIO `volatile` রিড, এবং C11 `_Atomic` কাউন্টার (`_Thread_local` সহ)।",
        en: "This C17 program demonstrates all four qualifiers accurately: `const` pointer forms, a `restrict` vector add, a simulated `volatile` register read, and a C11 `_Atomic` counter alongside `_Thread_local`.",
      },
      c: {
        code: String.raw`#include <stdatomic.h>
#include <stdio.h>
#include <stddef.h>

/* Thread-local variable: each thread gets its own private instance */
_Thread_local int tl_request_id = 100;

/* restrict promises dst, a, b do not overlap -> enables SIMD auto-vectorization */
static void vec_add(size_t n, int *restrict dst,
                    const int *restrict a,
                    const int *restrict b) {
    for (size_t i = 0; i < n; i++) {
        dst[i] = a[i] + b[i];
    }
}

/* Simulated hardware status register read (cannot be cached/folded away) */
static unsigned read_status_reg(const volatile unsigned *reg) {
    return *reg;
}

int main(void) {
    int x = 10, y = 20;

    /* Reading const right-to-left: */
    const int *p_to_const = &x;     /* can re-seat pointer, cannot modify *p */
    p_to_const = &y;
    int *const const_p = &x;        /* can modify *p, cannot re-seat pointer */
    *const_p = 15;
    printf("p_to_const=%d const_p=%d\n", *p_to_const, *const_p);

    /* restrict with disjoint buffers */
    int a[4] = {1, 2, 3, 4};
    int b[4] = {10, 20, 30, 40};
    int out[4] = {0};
    vec_add(4, out, a, b);
    printf("out: %d %d %d %d\n", out[0], out[1], out[2], out[3]);

    /* volatile read */
    unsigned hw_sim = 0x05u;
    printf("reg=0x%02X\n", read_status_reg(&hw_sim));

    /* C11 _Atomic counter (safe across threads, unlike volatile) */
    _Atomic int shared_hits = 0;
    atomic_fetch_add(&shared_hits, 1);
    atomic_fetch_add(&shared_hits, 4);
    printf("atomic=%d tl_id=%d\n", atomic_load(&shared_hits), tl_request_id);
    return 0;
}
`,
        note: b(
          "`gcc -O2 -S` চালিয়ে দেখো `vec_add`-এ `restrict` থাকলে কীভাবে বেশি পরিষ্কার ভেক্টর ইন্সট্রাকশন জেনারেট হয়। Note: Linux-এ `_Atomic` সহ সাধারণত `-pthread` লাগে না (atomic intrinsics-এর জন্য), তবে কিছু আর্কিটেকচারে `-latomic` লাগতে পারে।",
          "Compile with `gcc -O2 -S` to inspect how `restrict` frees the optimizer to emit vector instructions for `vec_add`.",
        ),
        runCmd: "gcc -std=c17 -O2 -Wall -Wextra -o qual_demo qual_demo.c && ./qual_demo",
      },
      rust: noRust("qualifiers and atomics"),
      csharp: noCs("qualifiers and atomics"),
    },
    keyTakeaways: [
      {
        title: b("`const` সবসময় ডান-থেকে-বামে পড়ো", "Always read `const` right-to-left"),
        detail: b(
          "`const int *p` = read-only data; `int * const p` = read-only pointer; `const int * const p` = দুটোই read-only।",
          "`const int *p` = read-only data; `int * const p` = read-only pointer; `const int * const p` = both read-only.",
        ),
      },
      {
        title: b("`restrict` মানে SIMD গতি, কিন্তু ভাঙলে UB", "`restrict` unlocks SIMD speed; violating it is UB"),
        detail: b(
          "বাফার ওভারল্যাপ হতে পারে এমন কোনো ফাংশনে (`memmove`-এর মতো) `restrict` দেবে না।",
          "Never mark pointers `restrict` when callers might legitimately pass overlapping regions (as with `memmove`).",
        ),
      },
      {
        title: b("`volatile` ≠ thread-safe", "`volatile` is NOT thread synchronization"),
        detail: b(
          "`volatile` শুধু compiler optimization থামায় (MMIO/signal-এর জন্য); CPU reordering বা read-modify-write race থামায় না।",
          "`volatile` prevents compiler optimizations for MMIO/signals; it does NOT stop CPU reordering or read-modify-write races.",
        ),
      },
      {
        title: b("থ্রেডে শেয়ার্ড মানে `_Atomic`, আলাদা মানে `_Thread_local`", "Shared across threads = `_Atomic`; per-thread = `_Thread_local`"),
        detail: b(
          "C11 `<stdatomic.h>`-এর `atomic_fetch_add` / `atomic_load` পোর্টেবল memory ordering ও atomicity দেয়।",
          "C11 `<stdatomic.h>` provides portable atomicity and memory ordering via `atomic_fetch_add` and `atomic_load`.",
        ),
      },
    ],
    tradeoffs: [
      {
        label: b("Aliasing guarantee", "Aliasing guarantee"),
        c: b("ঐচ্ছিক `restrict` (প্রোগ্রামারের প্রতিশ্রুতি, ভাঙলে UB)।", "Opt-in `restrict` (programmer promise; UB if broken)."),
        rust: b("`&mut T` compile-time-এ guaranteed exclusive (noalias)।", "`&mut T` is compiler-proven exclusive (noalias)."),
        csharp: b("No built-in `restrict`; runtime bounds checks।", "No `restrict` qualifier; managed references."),
      },
      {
        label: b("Concurrency primitive", "Concurrency primitive"),
        c: b("C11 `_Atomic` / `<threads.h>` বা POSIX mutex।", "C11 `_Atomic` / `<threads.h>` or POSIX mutex."),
        rust: b("`std::sync::atomic` + `Send`/`Sync` compile-time proof।", "`std::sync::atomic` + `Send`/`Sync` compile-time proof."),
        csharp: b("`Interlocked` / `volatile` (CLR semantics) / `lock`।", "`Interlocked` / `volatile` (CLR acquire-release) / `lock`."),
      },
    ],
    quiz: [
      qz(
        "c-t2-l3-q1",
        "`int * const p = &x;` ডিক্লারেশনে নিচের কোনটি বৈধ?",
        "Given `int * const p = &x;`, which statement is legal?",
        [
          ["`p = &y;`", "`p = &y;`"],
          ["`*p = 42;`", "`*p = 42;`"],
          ["দুটোই বৈধ", "Both are legal"],
          ["দুটোই অবৈধ", "Neither is legal"],
        ],
        1,
        "ডান-থেকে-বামে: `p` একটি `const` pointer to mutable `int`। তাই `*p` বদলানো যায়, কিন্তু `p`-কে অন্য ঠিকানায় ঘোরানো যায় না।",
        "Reading right-to-left: `p` is a `const` pointer to a mutable `int`, so `*p = 42;` is legal while re-seating `p` is a compile error.",
      ),
      qz(
        "c-t2-l3-q2",
        "নিচের কোন ফাংশনে `restrict` ব্যবহার করা সঠিক এবং কেন?",
        "In which standard function is `restrict` legal, and why?",
        [
          ["`memmove` — কারণ ওভারল্যাপ অনুমোদিত", "`memmove` — because overlap is allowed"],
          ["`memcpy` — কারণ সোর্স ও ডেস্টিনেশন ওভারল্যাপ করা নিষিদ্ধ", "`memcpy` — because source and destination must not overlap"],
          ["উভয়ই", "Both"],
          ["কোনোটাই না", "Neither"],
        ],
        1,
        "`memcpy` non-overlapping প্রতিশ্রুতি দেয় বলেই `restrict` ব্যবহার করে দ্রুত ভেক্টর কপি করতে পারে; `memmove`-এ ওভারল্যাপ অনুমোদিত।",
        "`memcpy` requires non-overlapping buffers so `restrict` enables fast vectorized copying; `memmove` explicitly permits overlap.",
      ),
      qz(
        "c-t2-l3-q3",
        "দুটি থ্রেড একটি `volatile int count = 0;` ভেরিয়েবলে `count++;` চালাচ্ছে। এটি কেন thread-safe নয়?",
        "Two threads execute `count++;` on a `volatile int count = 0;`. Why is this NOT thread-safe?",
        [
          ["`volatile` শুধু read-only", "`volatile` makes it read-only"],
          ["`volatile` load-add-store ধাপকে atomic করে না এবং CPU memory ordering দেয় না", "`volatile` does not make read-modify-write atomic or add CPU memory barriers"],
          ["`volatile` স্ট্যাকে রাখা যায় না", "`volatile` cannot live on the stack"],
          ["GCC `-std=c17`-এ `volatile` নেই", "`volatile` was removed in C17"],
        ],
        1,
        "`count++` আসলে load → add → store তিনটি ধাপ; দুটি থ্রেড একই পুরোনো মান পড়ে lost update ঘটাবে। সমাধান: `_Atomic int` বা mutex।",
        "`count++` is still load → add → store; two threads can race and lose updates. Use `_Atomic int` or a mutex.",
      ),
      qz(
        "c-t2-l3-q4",
        "`volatile` আসলে কোন কাজের জন্য ডিজাইন করা হয়েছে?",
        "What is `volatile` actually designed for in ISO C?",
        [
          ["মাল্টি-থ্রেড লক তৈরি করতে", "Building multi-thread locks"],
          ["কম্পাইলারকে লুপ ফাস্ট করতে", "Speeding up math loops"],
          ["MMIO হার্ডওয়্যার রেজিস্টার ও সিগনাল হ্যান্ডলারে অপটিমাইজেশন-বাদ দিয়ে আসল read/write নিশ্চিত করতে", "Ensuring every access actually happens for MMIO registers and `sig_atomic_t` signal handlers"],
          ["Heap leak বন্ধ করতে", "Preventing heap leaks"],
        ],
        2,
        "`volatile` কম্পাইলারকে জানায় মানটি প্রোগ্রামের বাইরে থেকে বদলাতে বা সাইড-ইফেক্ট ঘটাতে পারে, তাই caching বা dead-store elimination নিষিদ্ধ।",
        "`volatile` tells the compiler that reads/writes have external side effects (MMIO, signals) and must not be elided or cached.",
      ),
      qz(
        "c-t2-l3-q5",
        "C11 `_Thread_local int errno_code;` ব্যবহার করলে কী হয়?",
        "What does C11 `_Thread_local int errno_code;` do?",
        [
          ["সব থ্রেড একটাই কপি শেয়ার করে", "All threads share one instance"],
          ["প্রতিটি থ্রেড নিজের আলাদা, স্বাধীন কপি পায়", "Each thread gets its own independent instance"],
          ["ভেরিয়েবলটি সবসময় heap-এ যায়", "The variable is always heap-allocated"],
          ["স্বয়ংক্রিয়ভাবে atomic হয়", "It becomes automatically atomic"],
        ],
        1,
        "`_Thread_local` (বা `<threads.h>`-এ `thread_local`) প্রতি থ্রেডে আলাদা storage duration দেয়, তাই কোনো race হয় না।",
        "`_Thread_local` gives thread storage duration — one private copy per thread, eliminating sharing altogether.",
      ),
    ],
    furtherReading: [
      ref("Beej's Guide to C Programming (v1.1.2)", "Brian Hall", "Ch 16 (Qualifiers & Specifiers, পৃ. ১০৯–১১৬; PDF পৃ. ১১৯–১২৬) ও Ch 39–40 (Multithreading & Atomics, পৃ. ২৭৬–৩০৯; PDF পৃ. ২৮৬–৩১৯)", "Ch 16 (Qualifiers & Specifiers, pp. 109–116; PDF pp. 119–126) & Ch 39–40 (Multithreading & Atomics, pp. 276–309; PDF pp. 286–319)", "https://beej.us/guide/bgc/"),
      ref("GCC Manual — Alternate Keywords & Type Qualifiers", "GNU Project", "Restrict, Volatile & Built-in Atomic Functions", "Restrict, Volatile & Built-in Atomic Functions", "https://gcc.gnu.org/onlinedocs/gcc/Restricted-Pointers.html"),
    ],
    deepChapter: {
      primer: {
        title: b("শব্দ আগে চিনে নাও", "Vocabulary First"),
        intro: b(
          "এই পাঁচটি ধারণা জানলে কম্পাইলার কীভাবে মেমোরি optimize করে তা স্পষ্ট হয়ে যাবে।",
          "These five terms explain how qualifiers steer the optimizer.",
        ),
        terms: [
          { term: "Pointer Aliasing", meaning: b("দুটি ভিন্ন পয়েন্টার একই মেমোরি বাইটের দিকে তাকিয়ে থাকা।", "Two distinct pointers referring to the same underlying memory bytes.") },
          { term: "restrict", meaning: b("C99 প্রতিশ্রুতি: এই পয়েন্টারের মাধ্যমে অ্যাক্সেসকৃত অবজেক্ট অন্য কোথাও থেকে ছোঁয়া হবে না।", "C99 promise that an object is accessed only through this pointer within scope.") },
          { term: "MMIO", meaning: b("Memory-Mapped I/O — হার্ডওয়্যার রেজিস্টার যা সাধারণ ঠিকানার মতো দেখায়।", "Memory-Mapped I/O — device registers exposed at memory addresses.") },
          { term: "Data Race", meaning: b("দুটি থ্রেড synchronization ছাড়া একই মেমোরিতে অ্যাক্সেস (যার অন্তত একটি write) — UB।", "Concurrent unsynchronized access by two threads with at least one write — UB.") },
          { term: "_Atomic", meaning: b("C11 টাইপ qualifier যা অবিভাজ্য (indivisible) লোড/স্টোর/RMW দেয়।", "C11 qualifier guaranteeing indivisible loads, stores, and RMW operations.") },
        ],
      },
      naiveExample: {
        heading: b("ভুল প্রথম প্রয়াস: `restrict`-এ ওভারল্যাপ করা বাফার পাঠানো", "Naive First Try: Passing Overlapping Buffers to `restrict`"),
        intro: b(
          "`restrict` দেওয়া ফাংশনে একই অ্যারের ওভারল্যাপিং অংশ পাঠালে `-O0`-এ ঠিক দেখালেও `-O2`-এ নীরবে ভুল হতে পারে।",
          "Passing overlapping slices into a `restrict` function may look fine at `-O0` and silently corrupt data at `-O2`.",
        ),
        lang: "c",
        code: String.raw`#include <stdio.h>
#include <string.h>

int main(void) {
    char buf[16] = "abcdef";
    /* UB! memcpy declares src and dst as restrict */
    memcpy(buf + 2, buf, 4);
    printf("result=%s\n", buf);
    return 0;
}
`,
        output: String.raw`gcc -std=c17 -O2 -Wall -Wextra naive_restrict.c -o naive_restrict
naive_restrict.c: In function 'main':
naive_restrict.c:7:5: warning: 'memcpy' accessing 4 bytes at offsets 2 and 0 overlaps 2 bytes at offset 2 [-Wrestrict]
    7 |     memcpy(buf + 2, buf, 4);
      |     ^~~~~~~~~~~~~~~~~~~~~~~
(runtime output is UNDEFINED BEHAVIOR — use memmove!)`,
        whyItFailed: [
          b("`memcpy`-এর প্রোটোটাইপ `void *memcpy(void *restrict dst, const void *restrict src, size_t n);` — `buf` ও `buf + 2` ২ বাইট ওভারল্যাপ করে।", "`memcpy` declares both pointers `restrict`, and `buf` overlaps `buf + 2` by 2 bytes."),
          b("`-Wrestrict` সতর্কবার্তা দেখেই বোঝা যায় এটি Undefined Behavior।", "GCC's `-Wrestrict` directly flags the overlap contract violation."),
          b("সমাধান: ওভারল্যাপ সম্ভব হলে **`memmove(buf + 2, buf, 4);`** ব্যবহার করো।", "Fix: use **`memmove(buf + 2, buf, 4);`** whenever overlap is possible."),
        ],
      },
      microSteps: [
        {
          stepTitle: b("ধাপ ১: ডান-থেকে-বামে `const` ডিকোড", "Step 1: Decode `const` Right-to-Left"),
          explain: b("`*`-এর বামে `const` = ডেটা read-only; ডানে `const` = পয়েন্টার read-only।", "`const` left of `*` locks the data; right of `*` locks the pointer."),
          lang: "c",
          code: String.raw`#include <stdio.h>
int main(void) {
    int a = 1, b = 2;
    const int *p1 = &a;       /* data const */
    p1 = &b;                  /* OK */
    int *const p2 = &a;       /* pointer const */
    *p2 = 9;                  /* OK */
    const int *const p3 = &b; /* both const */
    printf("%d %d %d\n", *p1, *p2, *p3);
    return 0;
}
`,
          output: "2 9 2",
          breakdown: [
            b("`int const *` আর `const int *` সম্পূর্ণ সমার্থক।", "`int const *` and `const int *` mean the exact same thing."),
            b("API ফাংশনে ইনপুট বাফার সবসময় `const T *` হিসেবে নাও।", "Always accept read-only input buffers as `const T *`."),
          ],
        },
        {
          stepTitle: b("ধাপ ২: `restrict` দিয়ে ভেক্টর লুপ", "Step 2: `restrict` for Vector Loops"),
          explain: b("দুটি বাফার সম্পূর্ণ আলাদা বলে কম্পাইলার SIMD লেন চালাতে পারে।", "Disjointness lets the compiler load 4-8 elements per SIMD register."),
          lang: "c",
          code: String.raw`#include <stdio.h>
#include <stddef.h>
static void saxpy(size_t n, float a, const float *restrict x, float *restrict y) {
    for (size_t i = 0; i < n; i++) y[i] = a * x[i] + y[i];
}
int main(void) {
    float x[3] = {1.0f, 2.0f, 3.0f}, y[3] = {10.0f, 20.0f, 30.0f};
    saxpy(3, 2.0f, x, y);
    printf("%.0f %.0f %.0f\n", y[0], y[1], y[2]);
    return 0;
}
`,
          output: "12 24 36",
          breakdown: [
            b("`-O2 -ftree-vectorize` দিয়ে AVX/SSE ইন্সট্রাকশন জেনারেট হতে পারে।", "With `-O2 -ftree-vectorize`, the compiler can emit AVX/SSE instructions."),
            b("`restrict` শুধু ফাংশন definition/prototype-এর পয়েন্টারে অর্থবহ।", "`restrict` only applies to pointer types, not plain integers."),
          ],
        },
        {
          stepTitle: b("ধাপ ৩: `volatile` MMIO পোলিং", "Step 3: `volatile` MMIO Polling"),
          explain: b("হার্ডওয়্যার স্ট্যাটাস ফ্ল্যাগ পোল করার সময় `volatile` না দিলে `-O2` লুপটিকে অসীম লুপ বানিয়ে দেবে!", "Without `volatile`, `-O2` hoists the read out of the polling loop, creating an infinite hang!"),
          lang: "c",
          code: String.raw`#include <stdio.h>
#include <stdint.h>
static uint32_t wait_ready(const volatile uint32_t *status_reg) {
    uint32_t v;
    do { v = *status_reg; } while ((v & 1u) == 0u);
    return v;
}
int main(void) {
    uint32_t sim = 1u;
    printf("ready=%u\n", wait_ready(&sim));
    return 0;
}
`,
          output: "ready=1",
          breakdown: [
            b("প্রতি ইটারেশনে সত্যিকারের মেমোরি লোড (`mov`) জেনারেট হয়।", "Each iteration emits an actual memory load instruction."),
            b("থ্রেড সিঙ্ক্রোনাইজেশনে এর বদলে `_Atomic` লাগবে।", "For cross-thread signaling, use `_Atomic` instead."),
          ],
        },
        {
          stepTitle: b("ধাপ ৪: C11 `_Atomic` ও `atomic_fetch_add`", "Step 4: C11 `_Atomic` and `atomic_fetch_add`"),
          explain: b("একাধিক থ্রেড একসাথে বাড়ালেও একটি আপডেটও হারাবে না।", "Even under heavy contention, no increment is ever lost."),
          lang: "c",
          code: String.raw`#include <stdatomic.h>
#include <stdio.h>
int main(void) {
    _Atomic int count = 0;
    int prev = atomic_fetch_add(&count, 3);
    printf("prev=%d now=%d\n", prev, atomic_load(&count));
    return 0;
}
`,
          output: "prev=0 now=3",
          breakdown: [
            b("`atomic_fetch_add` পুরোনো মান রিটার্ন করে এবং অবিভাজ্যভাবে নতুন মান লেখে।", "`atomic_fetch_add` atomically adds and returns the previous value."),
            b("ডিফল্ট memory order হলো `memory_order_seq_cst` (সবচেয়ে নিরাপদ)।", "Default memory order is `memory_order_seq_cst` (strongest and safest)."),
          ],
        },
      ],
      symbolWarning: {
        title: b("চিহ্ন যা বিভ্রান্ত করে", "Symbols That Mislead"),
        items: [
          { symbol: "const int *p", context: b("parameter/local", "parameter/local"), meaning: b("`*p` বদলানো যাবে না, তবে `p` অন্য ঠিকানায় যেতে পারবে।", "`*p` is read-only; `p` itself can be reassigned.") },
          { symbol: "int * const p", context: b("parameter/local", "parameter/local"), meaning: b("`p` অন্য ঠিকানায় যেতে পারবে না, তবে `*p` বদলানো যাবে।", "`p` is fixed; `*p` can be mutated.") },
          { symbol: "restrict", context: b("C99 pointer qualifier", "C99 pointer qualifier"), meaning: b("C-এর অপটিমাইজেশন চুক্তি — compiler সবসময় ওভারল্যাপ ধরতে পারে না।", "An optimization contract — the compiler cannot prove all violations.") },
          { symbol: "volatile", context: b("multithreading", "multithreading"), meaning: b("C-তে এটি mutex বা atomic নয় — data race থামায় না!", "NOT a mutex or atomic in C — does not stop data races!") },
        ],
      },
      expressionInspector: [
        { expr: "const int *p", type: "pointer to const int", value: "p mutable, *p const", explanation: b("Read-only ভিউ দেওয়ার আদর্শ ধরন।", "Standard way to accept read-only data.") },
        { expr: "int * const p", type: "const pointer to int", value: "p const, *p mutable", explanation: b("পয়েন্টার নিজে অপরিবর্তনীয়।", "Pointer address cannot change after init.") },
        { expr: "void f(int *restrict a, int *restrict b)", type: "function", value: "disjoint promise", explanation: b("একই ঠিকানা দিলে UB।", "Passing overlapping memory is UB.") },
        { expr: "_Atomic(int) c;", type: "atomic int", value: "lock-free usually", explanation: b("`atomic_is_lock_free(&c)` দিয়ে যাচাই করা যায়।", "Verify lock-freedom via `atomic_is_lock_free(&c)`.") },
      ],
      walkthroughTitle: b("গাইডেড ওয়াকথ্রু: Qualifier কীভাবে মেশিন কোড বদলায়", "Guided Walkthrough: How Qualifiers Reshape Generated Code"),
      traps: [
        {
          title: b("`const` পয়েন্টার দিয়ে ডেটা বদলানোর চেষ্টা", "Writing through a pointer-to-const"),
          severity: "compile-error",
          lang: "c",
          incorrectCode: String.raw`const int x = 5;
const int *p = &x;
*p = 9;`,
          errorOutput: String.raw`error: assignment of read-only location '*p'`,
          correctCode: String.raw`int x = 5;
int *p = &x;
*p = 9;`,
          explanation: b("`const int *p`-এ পয়েন্টারের মাধ্যমে লেখা নিষিদ্ধ; সত্যিই `const` অবজেক্টে cast করে লিখলে UB।", "Writing through `const int *` fails to compile; casting away `const` on an actually `const` object is UB."),
        },
        {
          title: b("থ্রেড ফ্ল্যাগে `volatile` ব্যবহার", "Using `volatile` as a thread stop flag"),
          severity: "crash",
          lang: "c",
          incorrectCode: String.raw`volatile int done = 0;   /* Data race in C11/C17! */
/* thread 1: */ done = 1;
/* thread 2: */ while (!done) {}`,
          errorOutput: String.raw`ThreadSanitizer: WARNING: data race (Read/Write of size 4 on 'done')`,
          correctCode: String.raw`#include <stdatomic.h>
_Atomic int done = 0;
/* thread 1: */ atomic_store(&done, 1);
/* thread 2: */ while (!atomic_load(&done)) {}`,
          explanation: b("TSan এটিকে সরাসরি data race হিসেবে ধরবে; সমাধান হলো `_Atomic`।", "ThreadSanitizer flags unsynchronized `volatile` access as a data race; use `_Atomic`."),
        },
        {
          title: b("`int *` এর বদলে `const int *` না নেওয়ায় aliasing/api সমস্যা", "Violating `restrict` with self-aliasing"),
          severity: "perf",
          lang: "c",
          incorrectCode: String.raw`void copy_n(size_t n, int *restrict d, const int *restrict s);
copy_n(4, arr, arr);   /* UB: same buffer! */`,
          errorOutput: String.raw`warning: passing argument 2 to 'restrict'-qualified parameter aliases with argument 3 [-Wrestrict]`,
          correctCode: String.raw`/* Use separate buffers or drop restrict if aliasing is allowed */
copy_n(4, dst, src);`,
          explanation: b("নিজের বাফার নিজের ওপর কপি করলে `restrict` ভেঙে যায়।", "Passing `arr` for both `d` and `s` breaks the disjointness promise."),
        },
      ],
      advancedDive: {
        heading: b("গভীরে: Strict Aliasing ও `const`-Correctness", "Deep Dive: Strict Aliasing & `memcpy` Type Punning"),
        intro: b(
          "C কম্পাইলার ধরে নেয় `int *` আর `float *` কখনো একই ঠিকানা দেখাবে না (strict aliasing rule)।",
          "C assumes pointers of unrelated types (like `int *` and `float *`) do not alias the same memory (the strict aliasing rule).",
        ),
        blocks: [
          {
            title: b("Type punning-এর নিরাপদ উপায়", "Safe Type Punning"),
            body: b(
              "`*(uint32_t *)&my_float` করা strict aliasing violation ও UB। আধুনিক GCC/Clang `memcpy(&bits, &my_float, sizeof bits);`-কে ঠিক একটি রেজিস্টার move-এ পরিণত করে — নিরাপদ ও দ্রুত!",
              "`*(uint32_t *)&my_float` violates strict aliasing (UB). Using `memcpy(&bits, &my_float, sizeof bits);` is fully standard C and compiles down to a single register move!",
            ),
            lang: "c",
            code: String.raw`#include <stdint.h>
#include <string.h>
uint32_t float_bits(float f) {
    uint32_t bits;
    memcpy(&bits, &f, sizeof bits);
    return bits;
}`,
          },
          {
            title: b("`char *` ব্যতিক্রম", "The `unsigned char *` Exception"),
            body: b(
              "যেকোনো অবজেক্টের কাঁচা বাইট পড়তে শুধু `char *` / `unsigned char *` / `std::byte`-এর মতো character type-ই strict aliasing থেকে মুক্ত।",
              "Only character types (`unsigned char *`, `char *`) may legally inspect the raw byte representation of any object.",
            ),
          },
        ],
        checklist: [
          b("সব read-only ইনপুট পয়েন্টার `const T *` দিয়ে মার্ক করা।", "Marked read-only input pointers as `const T *`."),
          b("হট লুপে `restrict` দেওয়ার আগে নিশ্চিত হয়েছি ওভারল্যাপ অসম্ভব।", "Verified disjointness before adding `restrict` to hot loops."),
          b("কোনো থ্রেড-শেয়ারড ভেরিয়েবলে `volatile`-এর বদলে `_Atomic` বা mutex ব্যবহার করেছি।", "Used `_Atomic` or mutex instead of `volatile` for thread-shared state."),
          b("Type punning-এ pointer cast-এর বদলে `memcpy` ব্যবহার করেছি।", "Used `memcpy` instead of casting unrelated pointers for type punning."),
        ],
      },
      practicePrompt: {
        title: b("নিজে করো: `dot_product` with `const restrict`", "Your Turn: `dot_product` with `const restrict`"),
        prompt: b(
          "`double dot_product(size_t n, const double *restrict a, const double *restrict b)` লেখো এবং `main`-এ `{1, 2, 3}` ও `{4, 5, 6}`-এর dot product (`32.0`) প্রিন্ট করো।",
          "Write `double dot_product(size_t n, const double *restrict a, const double *restrict b)` and print the dot product of `{1, 2, 3}` and `{4, 5, 6}` (`32.0`).",
        ),
        hint: b("লুপে `sum += a[i] * b[i];` চালাও এবং `double` রিটার্ন করো।", "Accumulate `sum += a[i] * b[i];` and return `double`."),
        lang: "c",
        sampleSolution: String.raw`#include <stddef.h>
#include <stdio.h>

static double dot_product(size_t n, const double *restrict a,
                          const double *restrict b) {
    double sum = 0.0;
    for (size_t i = 0; i < n; i++) sum += a[i] * b[i];
    return sum;
}

int main(void) {
    double a[3] = {1.0, 2.0, 3.0};
    double b[3] = {4.0, 5.0, 6.0};
    printf("%.1f\n", dot_product(3, a, b));
    return 0;
}
`,
      },
      nextBridge: {
        text: b(
          "কম্পাইলারের মেমোরি চুক্তি আয়ত্ত করলে। **এবার বাস্তব প্রোডাকশন C প্যাটার্ন: এক `malloc`-এ ডায়নামিক struct (Flexible Array Member), Bit-fields-এর পোর্টেবিলিটি ফাঁদ, আর Linux kernel-এর বিখ্যাত `goto cleanup`!**",
          "You now speak the optimizer's contract language. **Next: production C struct and error-handling idioms — Flexible Array Members, bit-field portability caveats, and Linux-kernel-style `goto cleanup`!**",
        ),
        nextSlug: "c-fam-bitfields-goto-cleanup",
        nextTitle: b("FAM, Bit-fields ও `goto cleanup`", "FAM, Bit-fields & `goto cleanup`"),
      },
    },
  },

  // =========================================================================
  // LESSON 51: Flexible Array Members, Bit-fields & goto cleanup
  // =========================================================================
  {
    slug: "c-fam-bitfields-goto-cleanup",
    stageId: 1,
    order: 51,
    cCurriculumTier: 2,
    codeMode: "c-only",
    title: {
      bn: "Flexible Array Member (`int data[];`), Bit-fields ও `goto cleanup`",
      en: "Flexible Array Members (`int data[];`), Bit-fields & `goto cleanup`",
    },
    shortTitle: { bn: "FAM, Bit-fields ও Cleanup", en: "FAM, Bit-fields & Cleanup" },
    summary: {
      bn: "পুরোনো `data[1]` UB হ্যাকের বদলে C99 Flexible Array Member (`int data[];`) দিয়ে এক `malloc`-এ contiguous dynamic struct, Bit-fields-এর layout ও পোর্টেবিলিটি সতর্কতা এবং Linux kernel-স্টাইল `goto cleanup` দিয়ে leak-মুক্ত multi-resource error handling।",
      en: "C99 Flexible Array Members (`int data[];`) for single-allocation contiguous dynamic structs (vs the old `data[1]` UB hack), bit-field layout and portability caveats, and Linux-kernel-idiomatic `goto cleanup` for leak-free multi-resource error unwinding.",
    },
    readMinutes: 18,
    difficulty: "Intermediate",
    prerequisites: ["c-qualifiers-const-restrict-atomic"],
    whyItMatters: {
      bn: "হাই-পারফরম্যান্স নেটওয়ার্ক প্যাকেট, ডাটাবেস পেজ ও কার্নেল বাফার তৈরি করতে দুটি আলাদা `malloc` (header + array) cache miss বাড়ায় ও fragmentation তৈরি করে। আর যেকোনো ফাংশন যেখানে ৩-৪টি ফাইল বা বাফার খোলা হয়, সেখানে `goto cleanup` ছাড়া প্রতিটি `if` শাখায় `free`/`fclose` কপি করলে resource leak অনিবার্য!",
      en: "Network packets, database pages, and kernel buffers avoid double `malloc` calls to eliminate cache misses and fragmentation. And in any C function acquiring 3–4 resources, duplicating `free`/`fclose` across every error return guarantees leaks — `goto cleanup` is the clean, idiomatic solution.",
    },
    mentalModel: {
      heading: {
        bn: "এক টুকরো contiguous মেমোরি (FAM), আর উল্টো ক্রমে পরিচ্ছন্নতার সিঁড়ি (`goto cleanup`)",
        en: "One Contiguous Slab (FAM), and a Reverse-Order Teardown Ladder (`goto cleanup`)",
      },
      paragraphs: [
        {
          bn: "C99 **Flexible Array Member (FAM)**: `struct Packet { size_t len; int data[]; };` — শেষ মেম্বারটির সাইজ ফাঁকা রাখা হয়। `sizeof(struct Packet)`-এ `data`-র জন্য ০ বাইট ধরা হয় (শুধু trailing padding থাকতে পারে)। তুমি **`malloc(sizeof *p + n * sizeof p->data[0])`** করে header এবং ডেটা একসাথে একটি contiguous ব্লকে বরাদ্দ করো — মাত্র ১টি `malloc`, ১টি `free`, আর দুর্দান্ত CPU cache locality! (পুরোনো C89 `int data[1];` হ্যাক আধুনিক কম্পাইলারে out-of-bounds UB!)",
          en: "A C99 **Flexible Array Member (FAM)** declares the final member with empty brackets: `struct Packet { size_t len; int data[]; };`. `sizeof(struct Packet)` excludes `data`'s elements (accounting only for header fields and any trailing padding). You allocate header plus payload in one contiguous slab via **`malloc(sizeof *p + n * sizeof p->data[0])`** — one `malloc`, one `free`, and superb cache locality! (The legacy C89 `int data[1];` hack is out-of-bounds UB in modern compilers!)",
        },
        {
          bn: "**Bit-fields** (`unsigned mode : 3; unsigned active : 1;`) একটি integer-এর ভেতরে একাধিক ছোট ফ্ল্যাগ প্যাক করে। কিন্তু মনে রাখো: bit-field-এর বিট-ক্রম (LSB আগে না MSB আগে), padding ও word-boundary alignment **implementation-defined**! তাই নেটওয়ার্ক প্রোটোকল বা বাইনারি ফাইল ফরম্যাটে সরাসরি bit-field cast করা বিপজ্জনক — পোর্টেবল কোডে explicit bit-shifts (`>>`, `<<`, `&`, `|`) ব্যবহার করো।",
          en: "**Bit-fields** (`unsigned mode : 3; unsigned active : 1;`) pack narrow flags into integer storage units. However, bit ordering (LSB-first vs MSB-first), padding, and straddling behavior are **implementation-defined**! Never serialize raw bit-field structs onto the wire or disk — use explicit shifts and masks (`>>`, `<<`, `&`, `|`) for portable binary formats.",
        },
        {
          bn: "C-তে RAII বা `finally` নেই, তাই Linux kernel ও OpenSSL-এর মানক প্যাটার্ন হলো **single-exit `goto cleanup`**। রিসোর্সগুলো অর্জনের সময় `NULL` দিয়ে শুরু করো; যেকোনো ধাপ ব্যর্থ হলে নিচের সংশ্লিষ্ট লেবেলে `goto` করো এবং উল্টো ক্রমে রিলিজ করো (LIFO)।",
          en: "C has no RAII or `finally`, so the standard idiom (used across the Linux kernel and OpenSSL) is **reverse-order `goto cleanup`**. Initialize resource pointers to `NULL`, jump to the teardown ladder on failure, and unwind in reverse acquisition order (LIFO).",
        },
      ],
      analogy: {
        bn: "FAM হলো একটি রেলগাড়ি যেখানে ইঞ্জিন (header) ও বগি (data) একই অবিচ্ছিন্ন কাঠামোতে জোড়া — আলাদা করে ট্রাক ভাড়া করতে হয় না। আর `goto cleanup` হলো থিয়েটার শেষে পেছনের দরজা থেকে বেরোনোর নির্ধারিত সিঁড়ি: যত ভেতরে গিয়েছিলে, ঠিক ততটা ধাপ উল্টো ফিরে সব আলো নিভিয়ে বের হও।",
        en: "A FAM is an engine welded straight onto its cargo bay in one contiguous frame instead of towing a separate heap trailer. `goto cleanup` is a clean exit ladder: unwind only the exact resources you acquired, in reverse order.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে হিসাব করে দেখো: `struct Buf { size_t len; unsigned char data[]; };` — একটি 64-bit সিস্টেমে (`sizeof(size_t) == 8`) `sizeof(struct Buf)` কত হবে? আর স্ট্যাকে সরাসরি `struct Buf b;` বানিয়ে `b.data[0] = 1;` লিখলে কী বিপদ ঘটবে?",
        en: "Work this out first: for `struct Buf { size_t len; unsigned char data[]; };` on a 64-bit system (`sizeof(size_t) == 8`), what is `sizeof(struct Buf)`? And what happens if you declare `struct Buf b;` on the stack and write `b.data[0] = 1;`?",
      },
      answer: {
        bn: "`sizeof(struct Buf)` হলো **`8`** (`data[]` কোনো সাইজ যোগ করে না)। আর স্ট্যাকে সরাসরি `struct Buf b;` নিলে `data[]`-র জন্য ০ বাইট বরাদ্দ হয় — `b.data[0] = 1;` সরাসরি **out-of-bounds stack corruption (UB)**!",
        en: "`sizeof(struct Buf)` is **`8`** (`data[]` contributes zero elements). Declaring `struct Buf b;` directly reserves zero bytes for `data[]` — writing `b.data[0] = 1;` is immediate **out-of-bounds stack corruption (UB)**!",
      },
    },
    visualizerId: "stack-heap",
    visualizerIntro: {
      bn: "একটি `malloc` বনাম দুটি `malloc`-এর পার্থক্য দেখো: FAM-এ header আর `data[]` হিপে পাশাপাশি বসে থাকে — পয়েন্টার chasing নেই, cache hit সর্বোচ্চ।",
      en: "Contrast one `malloc` vs two: a FAM places header metadata and `data[]` side by side on the heap — no pointer chasing, maximal cache locality.",
    },
    codeExample: {
      title: { bn: "Single-Allocation FAM, Bit-field বনাম Shift ও `goto cleanup`", en: "Single-Allocation FAM, Bit-fields vs Masks & `goto cleanup`" },
      description: {
        bn: "এই C17 প্রোগ্রামে `overflow`-নিরাপদ FAM constructor, bit-field packing বনাম explicit bit-masking এবং leak-মুক্ত `goto cleanup` unwind প্যাটার্ন দেখানো হয়েছে।",
        en: "This C17 program demonstrates an overflow-checked FAM allocator, bit-field packing alongside portable shift/mask encoding, and leak-free `goto cleanup` unwinding.",
      },
      c: {
        code: String.raw`#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>

/* C99 Flexible Array Member: single contiguous allocation */
struct IntVec {
    size_t len;
    int data[];   /* MUST be the last member */
};

/* Implementation-defined layout: fine in-memory, avoid raw wire casts */
struct Flags {
    unsigned kind : 3;
    unsigned ready : 1;
    unsigned err : 1;
};

static struct IntVec *vec_create(size_t n) {
    /* Overflow guard before byte-size calculation */
    if (n > (SIZE_MAX - sizeof(struct IntVec)) / sizeof(int)) {
        return NULL;
    }
    struct IntVec *v = malloc(sizeof *v + n * sizeof v->data[0]);
    if (!v) return NULL;
    v->len = n;
    for (size_t i = 0; i < n; i++) v->data[i] = (int)(i + 1) * 10;
    return v;
}

/* Linux-kernel-style goto cleanup (reverse-order teardown) */
static int run_pipeline(size_t n, int fail_midway) {
    int rc = -1;
    struct IntVec *a = NULL;
    struct IntVec *b = NULL;

    a = vec_create(n);
    if (!a) goto cleanup;

    b = vec_create(n);
    if (!b) goto cleanup;

    if (fail_midway) {
        goto cleanup;   /* rc stays -1, both a and b freed cleanly */
    }

    int sum = 0;
    for (size_t i = 0; i < n; i++) sum += a->data[i] + b->data[i];
    printf("pipeline sum=%d (sizeof header=%zu)\n", sum, sizeof(struct IntVec));
    rc = 0;

cleanup:
    free(b);   /* free(NULL) is a guaranteed safe no-op in ISO C */
    free(a);
    return rc;
}

int main(void) {
    struct Flags f = { .kind = 5, .ready = 1, .err = 0 };
    /* Portable wire encoding via explicit shifts/masks */
    uint8_t wire = (uint8_t)((f.kind & 0x07u) | ((f.ready & 1u) << 3) | ((f.err & 1u) << 4));
    printf("flags kind=%u ready=%u wire=0x%02X\n", f.kind, f.ready, wire);

    printf("run ok rc=%d\n", run_pipeline(3, 0));
    printf("run fail rc=%d\n", run_pipeline(3, 1));
    return 0;
}
`,
        note: b(
          "`free(NULL)` ISO C-তে সম্পূর্ণ নিরাপদ (no-op)। তাই শুরুতে সব পয়েন্টার `NULL` রাখলে একটি মাত্র `cleanup:` লেবেল সব failure path সামলাতে পারে।",
          "`free(NULL)` is guaranteed to be a safe no-op in ISO C, so initializing pointers to `NULL` lets a single `cleanup:` block handle every failure path.",
        ),
        runCmd: "gcc -std=c17 -Wall -Wextra -o fam_demo fam_demo.c && ./fam_demo",
      },
      rust: noRust("FAM and goto cleanup"),
      csharp: noCs("FAM and goto cleanup"),
    },
    keyTakeaways: [
      {
        title: b("`data[1]` নয় — সবসময় `data[]` (C99 FAM)", "Always use `data[]` (C99 FAM), never `data[1]`"),
        detail: b(
          "পুরোনো `int data[1];` হ্যাকে `data[1]` এর বাইরে লেখা আধুনিক কম্পাইলারে UB ও UBSan error; `int data[];` স্ট্যান্ডার্ড ও নিরাপদ।",
          "Indexing past `int data[1];` is UB flagged by UBSan; `int data[];` is the standard C99+ mechanism.",
        ),
      },
      {
        title: b("FAM বরাদ্দে integer overflow চেক করো", "Guard `malloc` arithmetic against overflow"),
        detail: b(
          "`sizeof *v + n * sizeof v->data[0]` কখনো wrap-around করলে ছোট বাফার বরাদ্দ হয়ে heap overflow হতে পারে।",
          "If `sizeof *v + n * sizeof v->data[0]` wraps around `SIZE_MAX`, `malloc` returns an undersized buffer causing heap overflow.",
        ),
      },
      {
        title: b("Bit-field wire/disk ফরম্যাটে ব্যবহার কোরো না", "Never use raw bit-fields for wire/disk formats"),
        detail: b(
          "Bit-ordering ও padding compiler/CPU ভেদে বদলায়; নেটওয়ার্ক/ফাইলে explicit shift ও mask (`<<`, `>>`, `&`, `|`) ব্যবহার করো।",
          "Bit ordering and padding vary across compilers/CPUs; use explicit shifts and masks for portable serialization.",
        ),
      },
      {
        title: b("`goto cleanup` খারাপ নয় — C-তে এটিই সেরা প্র্যাকটিস", "`goto cleanup` is idiomatic, leak-free C"),
        detail: b(
          "শুধু নিচের দিকে লাফ (`forward jump`) ও reverse-order রিলিজ — কখনো spaghetti loop নয়।",
          "Only forward jumps to a single teardown ladder releasing resources in reverse order — never spaghetti loops.",
        ),
      },
    ],
    tradeoffs: [
      {
        label: b("Dynamic inline array", "Dynamic inline array"),
        c: b("FAM (`int data[];`) একক `malloc`-এ।", "FAM (`int data[];`) in one contiguous `malloc`."),
        rust: b("`Box<[T]>` বা custom DST (`repr(C)`)।", "`Box<[T]>` or `Vec<T>` (safe, tracked length)."),
        csharp: b("Managed arrays / `InlineArray` (C# 12)।", "Managed heap arrays / `[InlineArray]` (C# 12)."),
      },
      {
        label: b("Error cleanup", "Error cleanup"),
        c: b("`goto cleanup` (ম্যানুয়াল reverse unwinding)।", "`goto cleanup` (manual reverse unwinding)."),
        rust: b("RAII (`Drop` trait) স্বয়ংক্রিয়ভাবে রান হয়।", "Automatic RAII (`Drop` trait) on scope exit."),
        csharp: b("`using` / `try-finally` (`IDisposable`)।", "`using` / `try-finally` (`IDisposable`)."),
      },
    ],
    quiz: [
      qz(
        "c-t2-l4-q1",
        "C99 Flexible Array Member (`int data[];`) সম্পর্কে নিচের কোন বিবৃতিটি সত্য?",
        "Which statement about a C99 Flexible Array Member (`int data[];`) is true?",
        [
          ["এটি struct-এর শুরুতেও রাখা যায়", "It can be placed at the start of a struct"],
          ["এটি struct-এর শেষ মেম্বার হতে হবে এবং অন্তত একটি অন্য named member থাকতে হবে", "It must be the last member of a struct with at least one other named member"],
          ["`sizeof` সবসময় 10টি element ধরে হিসাব করে", "`sizeof` assumes 10 elements by default"],
          ["এটি স্ট্যাকে ডায়নামিক সাইজে তৈরি করা যায়", "It dynamically resizes on the stack"],
        ],
        1,
        "ISO C নিয়ম অনুযায়ী FAM অবশ্যই struct-এর শেষ মেম্বার হবে এবং struct-এ অন্তত একটি পূর্ববর্তী named member থাকতে হবে।",
        "ISO C requires a FAM to be the final member of a struct that has at least one preceding named member.",
      ),
      qz(
        "c-t2-l4-q2",
        "পুরোনো `struct S { int n; int data[1]; };` (struct hack) আধুনিক C-তে কেন এড়িয়ে চলা উচিত?",
        "Why should the legacy `struct S { int n; int data[1]; };` hack be avoided in modern C?",
        [
          ["এটি GCC-তে সিনট্যাক্স এরর", "It is a syntax error in GCC"],
          ["`data[1]`-এর বাইরে (`data[2]` ইত্যাদি) অ্যাক্সেস করা strict array bounds অনুযায়ী UB", "Accessing beyond `data[0]` (e.g. `data[2]`) violates array bounds and is UB"],
          ["এতে `free` কাজ করে না", "`free` cannot release it"],
          ["এটি সবসময় 8KB খরচ করে", "It always wastes 8 KB"],
        ],
        1,
        "অপটিমাইজার ও UBSan `int data[1]`-কে ঠিক ১-এলিমেন্টের অ্যারে ধরে নেয়; তাই `data[i]` (`i >= 1`) UB।",
        "Optimizers and UBSan treat `int data[1]` as strictly length 1; indexing `i >= 1` is UB.",
      ),
      qz(
        "c-t2-l4-q3",
        "Bit-field ব্যবহার করে নেটওয়ার্ক প্যাকেট সরাসরি `send()`/`memcpy()` করা ঝুঁকিপূর্ণ কেন?",
        "Why is sending a raw C bit-field struct directly over a network risky?",
        [
          ["Bit-field `memcpy` করা যায় না", "Bit-fields cannot be `memcpy`'d"],
          ["Bit ordering (LSB/MSB), padding ও endianness implementation-defined", "Bit ordering (LSB/MSB), padding, and endianness are implementation-defined"],
          ["TCP বিট-ফিল্ড ব্লক করে", "TCP rejects bit-fields"],
          ["Bit-field সবসময় 64-bit", "Bit-fields are always 64 bits"],
        ],
        1,
        "ভিন্ন কম্পাইলার বা CPU-তে একই bit-field struct-এর মেমোরি লেআউট সম্পূর্ণ ভিন্ন হতে পারে; তাই shift/mask ব্যবহার করা পোর্টেবল।",
        "Different compilers and CPUs pack bit-fields in opposite orders or add different padding; explicit shifts/masks are portable.",
      ),
      qz(
        "c-t2-l4-q4",
        "`goto cleanup` প্যাটার্নে শুরুতেই সব resource pointer `NULL` দিয়ে initialize করা জরুরি কেন?",
        "In the `goto cleanup` pattern, why must all resource pointers be initialized to `NULL` upfront?",
        [
          ["যাতে স্পিড বাড়ে", "For faster CPU speed"],
          ["কারণ শুরুর কোনো ধাপ ব্যর্থ হলে এখনো না-খোলা পয়েন্টারকে `free(NULL)` করা নিরাপদ (uninitialized garbage নয়)", "So if an early step fails, `free(NULL)` is a safe no-op instead of freeing uninitialized garbage"],
          ["GCC তা বাধ্যতামূলক করে", "GCC forbids uninitialized locals entirely"],
          ["যাতে heap fragmentation না হয়", "To prevent heap fragmentation"],
        ],
        1,
        "Uninitialized পয়েন্টারে `free()` করলে ক্র্যাশ/UB হয়, কিন্তু `free(NULL)` সবসময় নিরাপদ no-op।",
        "Freeing an uninitialized pointer is UB/crash; `free(NULL)` is guaranteed to do nothing safely.",
      ),
      qz(
        "c-t2-l4-q5",
        "`goto cleanup` ব্যবহারে রিসোর্স রিলিজের সঠিক ক্রম কী?",
        "In what order should `goto cleanup` release acquired resources?",
        [
          ["অ্যালফাবেটিক ক্রমে", "Alphabetical order"],
          ["অর্জনের উল্টো ক্রমে (LIFO)", "Reverse order of acquisition (LIFO)"],
          ["সবসময় আগে সবচেয়ে ছোট", "Smallest allocation first"],
          ["যে কোনো ক্রমে", "Order never matters"],
        ],
        1,
        "যেমন `FILE *` খোলার পরে বাফার বানিয়ে লক নিলে, বন্ধ করতে হবে উল্টো ক্রমে (unlock → free → fclose) যাতে নির্ভরতা না ভাঙে।",
        "LIFO unwinding respects dependencies (e.g., flush/free buffer and unlock before closing the owning handle).",
      ),
    ],
    furtherReading: [
      ref("Beej's Guide to C Programming (v1.1.2)", "Brian Hall", "Ch 20.4 (Flexible Array Members, পৃ. ১৫৬–১৫৭), Ch 20.8 (Bit-Fields, পৃ. ১৬০–১৬২) ও Ch 31 (`goto`, পৃ. ২৩২–২৪০; PDF পৃ. ২৪২–২৫০)", "Ch 20.4 (Flexible Array Members, pp. 156–157), Ch 20.8 (Bit-Fields, pp. 160–162) & Ch 31 (`goto`, pp. 232–240; PDF pp. 242–250)", "https://beej.us/guide/bgc/"),
      ref("GCC Manual — Zero Length / Flexible Arrays", "GNU Project", "Arrays of Length Zero & C99 FAM", "Arrays of Length Zero & C99 FAM", "https://gcc.gnu.org/onlinedocs/gcc/Zero-Length.html"),
    ],
    deepChapter: {
      primer: {
        title: b("শব্দ আগে চিনে নাও", "Vocabulary First"),
        intro: b(
          "এই পাঁচটি ধারণা প্রোডাকশন-মানের C struct ও রিসোর্স ম্যানেজমেন্টের ভিত্তি।",
          "These five terms underpin production-grade C structs and resource teardown.",
        ),
        terms: [
          { term: "Flexible Array Member", meaning: b("Struct-এর শেষে ফাঁকা ব্র্যাকেটের অ্যারে (`int data[];`) — একক `malloc`-এ header+data।", "Trailing incomplete array (`int data[];`) for single-slab header+payload allocation.") },
          { term: "Bit-field", meaning: b("Struct-এর ভেতরে নির্দিষ্ট বিট-প্রস্থের মেম্বার (`unsigned flag : 1;`)।", "Struct member with an explicit bit width (`unsigned flag : 1;`).") },
          { term: "Implementation-Defined", meaning: b("স্ট্যান্ডার্ড আচরণটি কম্পাইলারের ওপর ছাড়ে; ডকুমেন্টে লেখা থাকলেও পোর্টেবল নয়।", "Behavior chosen and documented by the compiler, not portable across platforms.") },
          { term: "LIFO Teardown", meaning: b("Last-In, First-Out — শেষে নেওয়া রিসোর্স সবার আগে রিলিজ।", "Last-In, First-Out — release the newest resource first.") },
          { term: "Cache Locality", meaning: b("একসাথে ব্যবহৃত ডেটা মেমোরিতে পাশাপাশি থাকলে CPU cache miss কমে।", "Storing co-accessed data contiguously minimizes CPU cache misses.") },
        ],
      },
      naiveExample: {
        heading: b("ভুল প্রথম প্রয়াস: প্রতি `if`-এ কপি-পেস্ট cleanup ও `data[1]`", "Naive First Try: Duplicated Error Cleanup & Leak"),
        intro: b(
          "তৃতীয় রিসোর্স ফেল করলে প্রথম রিসোর্স রিলিজ করতে ভুলে যাওয়া C-তে সবচেয়ে সাধারণ মেমোরি লিক।",
          "Forgetting to release an earlier resource on a late error return is C's most common leak.",
        ),
        lang: "c",
        code: String.raw`#include <stdlib.h>

int bad_init(void) {
    char *buf1 = malloc(64);
    if (!buf1) return -1;
    char *buf2 = malloc(128);
    if (!buf2) return -1;      /* BUG: leaks buf1! */
    char *buf3 = malloc(256);
    if (!buf3) {
        free(buf2);
        return -1;             /* BUG: still leaks buf1! */
    }
    free(buf3); free(buf2); free(buf1);
    return 0;
}
`,
        output: String.raw`AddressSanitizer / LeakSanitizer:
ERROR: LeakSanitizer: detected memory leaks
Direct leak of 64 byte(s) in 1 object(s) allocated from bad_init`,
        whyItFailed: [
          b("`buf2` ফেল করলে `buf1` আর `buf3` ফেল করলে `buf1` লিক হয়েছে।", "Failing at `buf2` leaks `buf1`; failing at `buf3` also leaks `buf1`."),
          b("রিসোর্স বাড়লে কম্বিনেশন বিস্ফোরণ ঘটে (N² cleanup কোড)।", "Copy-pasted teardown grows quadratically as resources increase."),
          b("সমাধান: একটি `cleanup:` লেবেলে reverse-order `free`।", "Fix: initialize to `NULL` and jump to one reverse-order `cleanup:` label."),
        ],
      },
      microSteps: [
        {
          stepTitle: b("ধাপ ১: `sizeof` ও FAM", "Step 1: `sizeof` and FAM"),
          explain: b("`sizeof` শুধু header-এর মাপ দেয়; ডেটার জন্য আলাদা যোগ করতে হয়।", "`sizeof` measures only the header; you explicitly add payload bytes."),
          lang: "c",
          code: String.raw`#include <stdio.h>
struct Msg { unsigned id; char text[]; };
int main(void) {
    printf("sizeof(struct Msg)=%zu\n", sizeof(struct Msg));
    return 0;
}
`,
          output: "sizeof(struct Msg)=4",
          breakdown: [
            b("`text[]`-এর জন্য কোনো অতিরিক্ত বাইট যোগ হয়নি (alignment ঠিক থাকায়)।", "Zero extra bytes added for `text[]` when no trailing padding is needed."),
            b("স্ট্রিং রাখতে `strlen(s) + 1` বাইট যোগ করবে (`'\\0'` সহ)।", "For a C string, allocate `sizeof *m + strlen(s) + 1` to include `'\\0'`."),
          ],
        },
        {
          stepTitle: b("ধাপ ২: এক `malloc`-এ তৈরি ও পড়া", "Step 2: Allocate and Use in One Slab"),
          explain: b("Header ও payload একসাথে থাকায় একটিই `free(m)` যথেষ্ট।", "Header and payload live together, so a single `free(m)` releases everything."),
          lang: "c",
          code: String.raw`#include <stdio.h>
#include <stdlib.h>
#include <string.h>
struct Msg { size_t len; char text[]; };
int main(void) {
    const char *s = "hello";
    size_t n = strlen(s);
    struct Msg *m = malloc(sizeof *m + n + 1);
    if (!m) return 1;
    m->len = n;
    memcpy(m->text, s, n + 1);
    printf("len=%zu text=%s\n", m->len, m->text);
    free(m);
    return 0;
}
`,
          output: "len=5 text=hello",
          breakdown: [
            b("`n + 1` কপি করায় null terminator `'\\0'` নিরাপদে কপি হয়েছে।", "Copying `n + 1` bytes preserves the trailing `'\\0'`."),
            b("`struct Msg` যদি copy করো (`*m2 = *m1`), তাহলে `text[]` কপি হবে না — সাবধান!", "Shallow struct assignment `*m2 = *m1` skips the FAM payload!"),
          ],
        },
        {
          stepTitle: b("ধাপ ৩: Bit-fields বনাম explicit mask", "Step 3: Bit-fields vs Explicit Masks"),
          explain: b("বিট-অপারেশন সব প্ল্যাটফর্মে ১০০% একই বাইট তৈরি করে।", "Explicit shifts and masks produce identical bytes on every architecture."),
          lang: "c",
          code: String.raw`#include <stdint.h>
#include <stdio.h>
int main(void) {
    uint8_t ver = 2u, ack = 1u, code = 5u;
    uint8_t byte = (uint8_t)((ver << 6) | (ack << 5) | (code & 0x1Fu));
    printf("byte=0x%02X ver=%u ack=%u code=%u\n",
           byte, (byte >> 6) & 0x03u, (byte >> 5) & 1u, byte & 0x1Fu);
    return 0;
}
`,
          output: "byte=0xA5 ver=2 ack=1 code=5",
          breakdown: [
            b("`(2 << 6) = 0x80`, `(1 << 5) = 0x20`, `5 = 0x05` → `0xA5`।", "`(2 << 6) = 0x80`, `(1 << 5) = 0x20`, `5 = 0x05` → `0xA5`."),
            b("যেকোনো OS বা endianness-এ ঠিক একই `0xA5` পাওয়া যাবে।", "Identical `0xA5` regardless of compiler or endianness."),
          ],
        },
        {
          stepTitle: b("ধাপ ৪: Multi-label `goto cleanup`", "Step 4: Multi-Label `goto cleanup` Ladder"),
          explain: b("পয়েন্টার, `FILE *` ও লকের মতো ভিন্ন রিসোর্সের জন্য ধাপে ধাপে লেবেলও ব্যবহার হয়।", "Distinct resource types (files, mutexes, buffers) can use chained teardown labels."),
          lang: "c",
          code: String.raw`#include <stdio.h>
#include <stdlib.h>
static int load(int fail) {
    int rc = -1;
    int *a = malloc(sizeof *a);
    int *b = NULL;
    if (!a) goto out_none;
    b = malloc(sizeof *b);
    if (!b) goto out_a;
    if (fail) goto out_b;
    rc = 0;
out_b: free(b);
out_a: free(a);
out_none:
    return rc;
}
int main(void) { printf("%d %d\n", load(0), load(1)); return 0; }
`,
          output: "0 -1",
          breakdown: [
            b("`out_b` -> `out_a` -> `out_none` ক্রমে সব খোলা রিসোর্স নিখুঁতভাবে বন্ধ হয়।", "Execution falls through `out_b` -> `out_a` -> `out_none` cleanly."),
            b("সফল ও ব্যর্থ উভয় পথই একই exit পয়েন্ট দিয়ে ফেরে।", "Both success and error paths converge on one exit."),
          ],
        },
      ],
      symbolWarning: {
        title: b("চিহ্ন যা বিভ্রান্ত করে", "Symbols That Mislead"),
        items: [
          { symbol: "int data[];", context: b("struct-এর শেষ মেম্বার", "last struct member"), meaning: b("C99 FAM — `sizeof`-এ কোনো element গণনা হয় না।", "C99 FAM — zero elements counted by `sizeof`.") },
          { symbol: "int data[0];", context: b("GCC extension", "GCC extension"), meaning: b("পুরোনো GNU extension; পোর্টেবল কোডে `data[]` লেখো।", "Old GNU extension; write standard `data[]` instead.") },
          { symbol: "unsigned x : 3;", context: b("bit-field", "bit-field"), meaning: b("`&s.x` নেওয়া যায় না (address-of forbidden)!", "Cannot take its address (`&s.x` is a compile error)!") },
          { symbol: "int x : 1;", context: b("signed 1-bit field", "signed 1-bit field"), meaning: b("মান শুধু `0` ও `-1` হতে পারে, `1` নয়! সবসময় `unsigned` লেখো।", "Can only hold `0` and `-1`, never `1`! Always use `unsigned`.") },
        ],
      },
      expressionInspector: [
        { expr: "sizeof(struct { size_t n; int a[]; })", type: "size_t", value: "8 (LP64)", explanation: b("FAM কোনো element সাইজ যোগ করে না।", "FAM adds zero elements to struct size.") },
        { expr: "malloc(sizeof *v + n * sizeof v->data[0])", type: "void *", value: "1 slab", explanation: b("Header ও payload একক allocation-এ।", "Header + payload in one contiguous allocation.") },
        { expr: "signed int flag : 1; flag = 1;", type: "int : 1", value: "-1", explanation: b("১ বিটে sign bit থাকে বলে `1` হয়ে যায় `-1`।", "1 signed bit holds only 0 or -1!") },
        { expr: "free(NULL);", type: "void", value: "no-op", explanation: b("ISO C স্ট্যান্ডার্ডে সম্পূর্ণ নিরাপদ।", "Guaranteed safe no-op by ISO C.") },
      ],
      walkthroughTitle: b("গাইডেড ওয়াকথ্রু: একক হিপ স্ল্যাব ও নিরাপদ রিলিজ", "Guided Walkthrough: One Heap Slab & Safe Unwinding"),
      traps: [
        {
          title: b("Signed 1-bit flag ব্যবহার", "Using signed `int` for a 1-bit flag"),
          severity: "crash",
          lang: "c",
          incorrectCode: String.raw`struct S { int enabled : 1; };
struct S s = { .enabled = 1 };
if (s.enabled == 1) puts("ON");   /* never prints! */`,
          errorOutput: String.raw`warning: overflow in conversion from 'int' to 'signed char:1' changes value from '1' to '-1' [-Woverflow]`,
          correctCode: String.raw`struct S { unsigned enabled : 1; };
struct S s = { .enabled = 1u };
if (s.enabled == 1u) puts("ON");`,
          explanation: b("১ বিটের signed ফিল্ডে শুধু `-1` ও `0` ধরে; ফ্ল্যাগের জন্য সবসময় `unsigned` ব্যবহার করো।", "A 1-bit signed field holds only `-1` or `0`; always declare bit-field flags `unsigned`."),
        },
        {
          title: b("Bit-field-এর address নেওয়া", "Taking the address of a bit-field"),
          severity: "compile-error",
          lang: "c",
          incorrectCode: String.raw`struct S { unsigned mode : 3; } s;
unsigned *p = &s.mode;`,
          errorOutput: String.raw`error: cannot take address of bit-field 'mode'`,
          correctCode: String.raw`unsigned tmp = s.mode;
unsigned *p = &tmp;`,
          explanation: b("পয়েন্টার শুধু বাইট-ঠিকানাকে ধরতে পারে, বিট-অফসেটকে নয়।", "C pointers address bytes, never individual bits."),
        },
        {
          title: b("FAM struct-কে value দিয়ে copy বা stack-এ রাখা", "By-value copy of a FAM struct"),
          severity: "crash",
          lang: "c",
          incorrectCode: String.raw`struct Vec { size_t n; int data[]; };
void copy_bad(struct Vec *dst, const struct Vec *src) {
    *dst = *src;   /* BUG: copies only 'n', drops all data[]! */
}`,
          errorOutput: String.raw`(silent data loss: dst->data[] remains stale/uninitialized!)`,
          correctCode: String.raw`void copy_ok(struct Vec *dst, const struct Vec *src) {
    memcpy(dst, src, sizeof *src + src->n * sizeof src->data[0]);
}`,
          explanation: b("`*dst = *src;` শুধু `sizeof(struct Vec)` বাইট কপি করে — FAM-এর সব ডেটা বাদ পড়ে যায়!", "Struct assignment copies only `sizeof(struct Vec)` bytes, silently discarding the flexible tail!"),
        },
      ],
      advancedDive: {
        heading: b("গভীরে: Trailing Padding ও `offsetof`", "Deep Dive: Trailing Padding & Exact Allocation Size"),
        intro: b(
          "কখনো কখনো `struct Header { size_t n; char tag; int data[]; };`-এ `sizeof(struct Header)` একটু বেশি হয় (padding-এর কারণে), কিন্তু `offsetof(struct Header, data)` একদম নির্ভুল।",
          "When trailing padding precedes a FAM, `sizeof(struct Header)` may exceed `offsetof(struct Header, data)` slightly.",
        ),
        blocks: [
          {
            title: b("`offsetof` সূত্র (সর্বোত্তম পোর্টেবল ফর্ম)", "Exact Formula Using `offsetof`"),
            body: b(
              "সবচেয়ে টাইট ও পোর্টেবল হিসাব হলো `offsetof(struct S, data) + n * sizeof(((struct S *)0)->data[0])` (অথবা সহজভাবে `sizeof *s + n * sizeof s->data[0]`, যা সামান্য বেশি জায়গা নিলেও সর্বদা নিরাপদ)।",
              "Using `sizeof *s + n * sizeof s->data[0]` is always safe (never undersized); for minimum bytes, `offsetof(struct S, data) + n * sizeof s->data[0]` accounts cleanly for padding.",
            ),
            lang: "c",
            code: String.raw`#include <stddef.h>
#include <stdlib.h>
struct Header { size_t n; char tag; int data[]; };
size_t need = offsetof(struct Header, data) + count * sizeof(int);`,
          },
          {
            title: b("`goto cleanup` ও `-Wmaybe-uninitialized`", "`goto cleanup` & Uninitialized Variables"),
            body: b(
              "কখনো `goto`-র মাধ্যমে কোনো ভেরিয়েবল ডিক্লারেশন (VLA-র ক্ষেত্রে নিষিদ্ধ) পার হয়ে যাবে না; সব রিসোর্স ভেরিয়েবল ফাংশনের শুরুতেই `NULL` দিয়ে ঘোষণা করো।",
              "Declare all resource pointers at the top of the function initialized to `NULL` so `goto` never jumps over initialization.",
            ),
          },
        ],
        checklist: [
          b("`data[1]` নয়, `int data[];` (C99 FAM) ব্যবহার করেছি।", "Used C99 `int data[];` instead of the `data[1]` UB hack."),
          b("FAM `malloc`-এ integer overflow চেক আছে।", "Checked for integer overflow before computing FAM allocation size."),
          b("সব bit-field flag `unsigned` এবং serialization-এ explicit shift/mask ব্যবহৃত।", "Declared bit-field flags `unsigned` and avoided raw wire casts."),
          b("Multi-resource ফাংশনে সব পয়েন্টার `NULL` শুরু ও LIFO `goto cleanup` আছে।", "Initialized resources to `NULL` and released them LIFO in `goto cleanup`."),
        ],
      },
      practicePrompt: {
        title: b("নিজে করো: `str_packet_new()`", "Your Turn: `str_packet_new()`"),
        prompt: b(
          "`struct StrPacket { size_t len; char text[]; };` বানাও, একটি `str_packet_new(const char *s)` ফাংশন লেখো যা এক `malloc`-এ স্ট্রিং ও `'\\0'` কপি করবে, এবং `main`-এ `len` ও `text` প্রিন্ট করে `free` করো।",
          "Define `struct StrPacket { size_t len; char text[]; };`, implement `str_packet_new(const char *s)` using a single `malloc` (copying `'\\0'`), print `len` and `text`, and free it.",
        ),
        hint: b("`strlen(s)` বের করে `sizeof *p + n + 1` বরাদ্দ করো এবং `memcpy(p->text, s, n + 1)` দাও।", "Compute `n = strlen(s)`, allocate `sizeof *p + n + 1`, and copy `n + 1` bytes with `memcpy`."),
        lang: "c",
        sampleSolution: String.raw`#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct StrPacket {
    size_t len;
    char text[];
};

static struct StrPacket *str_packet_new(const char *s) {
    if (!s) return NULL;
    size_t n = strlen(s);
    struct StrPacket *p = malloc(sizeof *p + n + 1);
    if (!p) return NULL;
    p->len = n;
    memcpy(p->text, s, n + 1);
    return p;
}

int main(void) {
    struct StrPacket *pkt = str_packet_new("zero-to-pro");
    if (!pkt) return 1;
    printf("len=%zu text=%s\n", pkt->len, pkt->text);
    free(pkt);
    return 0;
}
`,
      },
      nextBridge: {
        text: b(
          "তোমার C কোড এখন মডিউলার, দ্রুত ও leak-মুক্ত। **কিন্তু ৫০টি `.c`/`.h` ফাইল আর static/shared library-কে প্রতিবার শূন্য থেকে হাতে `gcc` চালিয়ে বিল্ড করবে? চলো দেখি `Make` (`-MMD -MP`), `.a`/`.so` (`-fPIC`, `rpath`) এবং আধুনিক target-based `CMake`!**",
          "Your C code is now modular, fast, and leak-free. **Next: automate incremental builds for dozens of files and static/shared libraries with `Make` (`-MMD -MP`), `.a`/`.so` (`-fPIC`, `rpath`), and modern target-based `CMake`!**",
        ),
        nextSlug: "c-build-make-cmake",
        nextTitle: b("Build Systems: Make ও CMake", "Build Systems: Make & CMake"),
      },
    },
  },

  // =========================================================================
  // LESSON 52: Build Systems — Make, Libraries (.a/.so) & Modern CMake
  // =========================================================================
  {
    slug: "c-build-make-cmake",
    stageId: 1,
    order: 52,
    cCurriculumTier: 2,
    codeMode: "c-only",
    title: {
      bn: "Build Systems: `Make`, Static/Shared Library (`.a`/`.so`) ও Modern `CMake`",
      en: "Build Systems: `Make`, Static/Shared Libraries (`.a`/`.so`) & Modern `CMake`",
    },
    shortTitle: { bn: "Make, Libs ও CMake", en: "Make, Libs & CMake" },
    summary: {
      bn: "`Make` দিয়ে incremental compilation (target, prerequisite, `-MMD -MP` auto header deps), static (`.a`) বনাম shared (`.so`/`.dll`) library (`-fPIC`, `-Wl,-rpath`) এবং আধুনিক target-based `CMake` (`target_include_directories`, `target_compile_options`)।",
      en: "Incremental compilation with `Make` (targets, prerequisites, automatic `-MMD -MP` header dependency tracking), static (`.a`) vs shared (`.so`/`.dll`) libraries (`-fPIC`, `-Wl,-rpath`), and modern target-based `CMake` (`target_include_directories`, `target_compile_options`).",
    },
    readMinutes: 19,
    difficulty: "Intermediate",
    prerequisites: ["c-fam-bitfields-goto-cleanup"],
    whyItMatters: {
      bn: "বাস্তব C প্রজেক্টে ১০০+ ফাইল ও এক্সটার্নাল লাইব্রেরি থাকে। একটি header বদলালে ঠিক কোন `.o` ফাইলগুলো পুনঃকম্পাইল করতে হবে তা ভুলে গেলে **ABI mismatch ক্র্যাশ** ঘটে! `Make` ও `CMake` সেই dependency গ্রাফ নিখুঁতভাবে পরিচালনা করে এবং Linux/Windows/macOS-এ রিপ্রোডিউসিবল বিল্ড দেয়।",
      en: "Real C projects have hundreds of files and third-party libraries. Forgetting which `.o` files depend on a changed header causes silent **ABI mismatch crashes**! `Make` and `CMake` automate the dependency graph and deliver reproducible cross-platform builds.",
    },
    mentalModel: {
      heading: {
        bn: "Build System হলো ফাইল টাইমস্ট্যাম্প-ভিত্তিক একটি Dependency DAG",
        en: "A Build System Is a File-Timestamp Dependency DAG",
      },
      paragraphs: [
        {
          bn: "**`Make`** প্রতিটি `target: prerequisites` নিয়ম দেখে: যদি target না থাকে বা কোনো prerequisite target-এর চেয়ে নতুন হয়, তবেই recipe চালায়। **গোপন অস্ত্র `-MMD -MP`**: এটি কম্পাইলারকে প্রতিটি `.c`-এর ব্যবহৃত স্থানীয় header তালিকা `.d` ফাইলে লিখতে বলে — ফলে কোনো `.h` বদলালেই শুধু নির্ভরশীল `.o` ফাইলগুলোই পুনঃকম্পাইল হয়!",
          en: "**`Make`** checks each `target: prerequisites` rule: if the target is missing or older than any prerequisite, it runs the recipe. **Secret weapon `-MMD -MP`**: asks GCC/Clang to emit a `.d` file listing every local header each `.c` included, so touching one `.h` recompiles the exact affected `.o` files — nothing missed, nothing wasted!",
        },
        {
          bn: "**Static library (`.a`)** হলো `ar rcs libfoo.a foo.o bar.o` দিয়ে বানানো `.o` ফাইলের আর্কাইভ — লিংকের সময় দরকারি কোড সরাসরি executable-এর ভেতর কপি হয়। **Shared library (`.so` Linux / `.dll` Windows / `.dylib` macOS)** `-fPIC -shared` দিয়ে তৈরি হয় (Position-Independent Code যাতে যেকোনো ভার্চুয়াল ঠিকানায় লোড করা যায়)। রানটাইমে OS লোডার `.so` কোথায় খুঁজবে তা `-Wl,-rpath,'$$ORIGIN'` দিয়ে executable-এ বেঁধে দেওয়া যায়।",
          en: "A **static library (`.a`)** is an archive created via `ar rcs libfoo.a foo.o bar.o` — its code is copied directly into your executable at link time. A **shared library (`.so` / `.dll` / `.dylib`)** requires `-fPIC -shared` (Position-Independent Code so it loads at any virtual address). Use `-Wl,-rpath,'$$ORIGIN'` so the OS loader finds the `.so` beside the binary at runtime.",
        },
        {
          bn: "**Modern `CMake`** (3.16+) পুরোনো global `include_directories()` বা `CMAKE_C_FLAGS` বদলে **target-based** গ্রাফ ব্যবহার করে: `add_library(mathx ...)`, `target_include_directories(mathx PUBLIC include)`, `target_compile_options(mathx PRIVATE -Wall -Wextra)`, `target_link_libraries(app PRIVATE mathx)`। `PUBLIC` মানে লাইব্রেরি নিজে ও তার consumer উভয়ই পাবে; `PRIVATE` মানে শুধু নিজের ভেতরেই সীমিত।",
          en: "**Modern `CMake`** (3.16+) replaces legacy global commands with **target-based** properties: `add_library`, `target_include_directories`, `target_compile_options`, and `target_link_libraries`. `PUBLIC` propagates to both the target and its consumers; `PRIVATE` stays strictly internal.",
        },
      ],
      analogy: {
        bn: "`Make` হলো একজন দক্ষ রাঁধুনি: শুধু যে তরকারির উপাদান বদলেছে সেটিই আবার রান্না করে, পুরো ভোজ নয়। `.a` হলো খাবারের টিফিন বক্স (সব সাথেই আছে, ভারী কিন্তু স্বাধীন); `.so` হলো ক্যান্টিন (সবাই এক কপি শেয়ার করে, হালকা কিন্তু লোকেশন জানতে হয়)। `CMake` হলো আর্কিটেক্ট যে Linux-এর `Makefile`, macOS-এর `Ninja` বা Windows-এর Visual Studio প্রজেক্ট বানিয়ে দেয়।",
        en: "`Make` is a smart kitchen that only recooks dishes whose ingredients changed. A `.a` archive is a packed lunch (self-contained, bigger binary); a `.so` library is a shared cafeteria (smaller binaries, needs loader path). `CMake` is the blueprint generator emitting Makefiles, Ninja, or Visual Studio solutions.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "তোমার `Makefile`-এ লেখা আছে `main.o: main.c` (কিন্তু `config.h` লেখা নেই)। তুমি `config.h`-এর একটি `struct`-এ নতুন ফিল্ড যোগ করে `make` চালালে। কী ঘটবে?",
        en: "Your `Makefile` says `main.o: main.c` (without listing `config.h`). You add a new field to a `struct` in `config.h` and run `make`. What happens?",
      },
      answer: {
        bn: "`make` বলবে **`Nothing to be done`** — কারণ `main.c` বদলায়নি! ফলে অন্য `.c` নতুন `struct` সাইজ দিয়ে কম্পাইল হলেও `main.o` পুরোনো লেআউট ধরে রাখবে → রানটাইমে রহস্যময় **memory corruption**! সমাধান: `-MMD -MP` ও `-include $(DEPS)`।",
        en: "`make` says **`Nothing to be done`** because `main.c` was untouched! If another `.c` recompiles with the new `struct` layout, `main.o` still assumes the old offsets → silent **ABI mismatch & memory corruption**! Fix: `-MMD -MP` and `-include $(DEPS)`.",
      },
    },
    visualizerId: "architecture-layers",
    visualizerIntro: {
      bn: "Build পাইপলাইন: `.c`/`.h` → `.o` + `.d` (incremental) → `.a` (static) বা `.so` (shared with `-fPIC`) → Executable (`rpath`)।",
      en: "Trace the build pipeline: `.c`/`.h` → `.o` + `.d` (incremental) → `.a` (static) or `.so` (shared with `-fPIC`) → Executable (`rpath`).",
    },
    codeExample: {
      title: { bn: "সম্পূর্ণ প্রজেক্ট-স্টাইল Demo (`libmathx.a` / `.so`, `Makefile` ও `CMakeLists.txt`)", en: "Build-Ready Demo (Runnable C17 + Reference `Makefile` & `CMakeLists.txt`)" },
      description: {
        bn: "নিচের C17 কোডটি একটি `mathx` লাইব্রেরির কনজিউমার সিমুলেট করে; নোট ও `deepChapter`-এ রয়েছে আসল কপি-পেস্ট-রেডি `Makefile` (`-MMD -MP`) ও Modern `CMakeLists.txt`।",
        en: "The C17 code below simulates a `mathx` library consumer and compiles directly with `gcc`; the deep chapter provides copy-ready `Makefile` (`-MMD -MP`), `.a`/`.so`, and Modern `CMakeLists.txt` recipes.",
      },
      c: {
        code: String.raw`#include <stdio.h>

/* Simulated public API from include/mathx.h */
int mathx_add(int a, int b);
int mathx_dot3(const int a[3], const int b[3]);

/* Simulated library implementation from src/mathx.c */
int mathx_add(int a, int b) {
    return a + b;
}

int mathx_dot3(const int a[3], const int b[3]) {
    int sum = 0;
    for (int i = 0; i < 3; i++) {
        sum = mathx_add(sum, a[i] * b[i]);
    }
    return sum;
}

/* Application entry point (src/main.c) */
int main(void) {
    int u[3] = {1, 2, 3};
    int v[3] = {4, 5, 6};
    printf("add=%d dot3=%d\n", mathx_add(10, 32), mathx_dot3(u, v));
    return 0;
}
`,
        note: b(
          "এক লাইব্রেরি হিসেবে বিল্ড করতে: `gcc -std=c17 -O2 -Wall -Wextra -fPIC -c mathx.c && ar rcs libmathx.a mathx.o && gcc main.c -L. -lmathx -o app` (মনে রাখো: `-lmathx` অবশ্যই `main.c`-এর পরে বসবে!)।",
          "Build as a static archive: `gcc -std=c17 -O2 -Wall -Wextra -fPIC -c mathx.c && ar rcs libmathx.a mathx.o && gcc main.c -L. -lmathx -o app` (always place `-lmathx` AFTER the object files that need it!).",
        ),
        runCmd: "gcc -std=c17 -O2 -Wall -Wextra -o build_demo build_demo.c && ./build_demo",
      },
      rust: noRust("Make and CMake builds"),
      csharp: noCs("Make and CMake builds"),
    },
    keyTakeaways: [
      {
        title: b("`-MMD -MP` ছাড়া `Makefile` অসম্পূর্ণ", "Always use `-MMD -MP` in Makefiles"),
        detail: b(
          "GCC স্বয়ংক্রিয়ভাবে `.d` header dependency ফাইল বানায়; `-include $(DEPS)` করলে কোনো header বদলালেই সঠিক `.o` পুনঃকম্পাইল হয়।",
          "GCC emits `.d` header dependency files; `-include $(DEPS)` guarantees changing any header rebuilds every dependent `.o`.",
        ),
      },
      {
        title: b("Shared library (`.so`) = `-fPIC -shared` + `rpath`", "Shared libs need `-fPIC -shared` and `rpath`"),
        detail: b(
          "`-fPIC` ছাড়া লিংকার relocation error দেয়, আর `rpath` ছাড়া রানটাইমে `error while loading shared libraries` আসে।",
          "Omitting `-fPIC` causes relocation errors at link time; omitting `rpath` causes loader errors at runtime.",
        ),
      },
      {
        title: b("Link order গুরুত্বপূর্ণ: consumer আগে, library পরে", "Link order: dependents before libraries"),
        detail: b(
          "ঐতিহ্যবাহী GNU `ld` বাম-থেকে-ডানে একবার স্ক্যান করে; তাই `gcc app.o -lmathx`, উল্টোটা নয়।",
          "Classic GNU `ld` scans archives left-to-right; pass `app.o` before `-lmathx` (or `-lm`).",
        ),
      },
      {
        title: b("Modern CMake-এ সবকিছু target-based", "Modern CMake is strictly target-based"),
        detail: b(
          "গ্লোবাল `include_directories` নয় — `target_include_directories`, `target_compile_options`, `target_link_libraries` (`PUBLIC`/`PRIVATE`) ব্যবহার করো।",
          "Avoid global commands — attach `PUBLIC`/`PRIVATE` include dirs, options, and libs directly to targets.",
        ),
      },
    ],
    tradeoffs: [
      {
        label: b("Static `.a` vs Shared `.so`", "Static `.a` vs Shared `.so`"),
        c: b("`.a` স্বাধীন ও দ্রুত স্টার্টআপ; `.so` ছোট বাইনারি ও সিকিউরিটি প্যাচ সহজ।", "`.a`: self-contained deploy; `.so`: smaller binaries & independent updates."),
        rust: b("ডিফল্ট static linking (`rlib`), ঐচ্ছিক `cdylib`।", "Static linking by default (`rlib`), optional `cdylib`."),
        csharp: b("Managed assemblies (`.dll`), ঐচ্ছিক NativeAOT।", "Managed assemblies (`.dll`), optional NativeAOT."),
      },
      {
        label: b("Build generator", "Build generator"),
        c: b("Make (POSIX) / CMake + Ninja (cross-platform)।", "Make (POSIX) / CMake + Ninja (cross-platform)."),
        rust: b("Cargo (বিল্ট-ইন build + package manager)।", "Cargo (unified build & package manager)."),
        csharp: b("MSBuild / `dotnet build`।", "MSBuild / `dotnet build`."),
      },
    ],
    quiz: [
      qz(
        "c-t2-l5-q1",
        "GCC-তে `-MMD -MP` ফ্ল্যাগ যোগ করলে `Makefile`-এ কী সুবিধা পাওয়া যায়?",
        "What do the `-MMD -MP` GCC flags provide in a `Makefile`?",
        [
          ["কোডকে স্বয়ংক্রিয়ভাবে parallel করে", "Automatic multithreading of compiled code"],
          ["প্রতিটি `.c`-এর ব্যবহৃত স্থানীয় header তালিকা `.d` ফাইলে লেখে যাতে header বদলালে ঠিক `.o` পুনঃকম্পাইল হয়", "Generates `.d` files tracking local header dependencies so edits to a `.h` trigger exact rebuilds"],
          ["স্বয়ংক্রিয়ভাবে unit test চালায়", "Runs unit tests automatically"],
          ["Executable-এর সাইজ অর্ধেক করে", "Cuts executable size in half"],
        ],
        1,
        "`-MMD` user header গুলো `.d` ফাইলে লেখে (system header বাদ দিয়ে) এবং `-MP` কোনো header ডিলিট/রিনেম হলেও phony target দিয়ে Make error ঠেকায়।",
        "`-MMD` emits user header deps into `.d` files (skipping system headers); `-MP` adds phony targets so deleted headers don't break `make`.",
      ),
      qz(
        "c-t2-l5-q2",
        "Linux-এ shared library (`.so`) বানানোর সময় `-fPIC` কেন আবশ্যক?",
        "Why is `-fPIC` required when building a shared library (`.so`) on Linux?",
        [
          ["যাতে স্ট্রিং কম্প্রেস হয়", "To compress string literals"],
          ["যাতে মেশিন কোড ভার্চুয়াল মেমোরির যে কোনো ঠিকানায় লোড হতে পারে (Position-Independent Code)", "So the machine code can load at any virtual address without patching text pages"],
          ["যাতে `malloc` দ্রুত হয়", "To speed up `malloc`"],
          ["C17 স্ট্যান্ডার্ড চালু করতে", "To enable the C17 standard"],
        ],
        1,
        "অনেক প্রসেস একই `.so` কোড পেজ শেয়ার করে আলাদা ভার্চুয়াল ঠিকানায় লোড করে; `-fPIC` ছাড়া linker relocation error দেয়।",
        "Multiple processes map the same `.so` at different virtual addresses; without `-fPIC`, the linker rejects non-PIC relocations.",
      ),
      qz(
        "c-t2-l5-q3",
        "Static library (`.a`) তৈরিতে কোন টুল ব্যবহৃত হয়?",
        "Which tool archives `.o` object files into a static library (`.a`)?",
        ["`ld`", ["`ar` (যেমন `ar rcs libfoo.a foo.o`)", "`ar` (e.g. `ar rcs libfoo.a foo.o`)"], "`nm`", "`objdump`"],
        1,
        "`ar rcs libfoo.a foo.o bar.o` অবজেক্ট ফাইলগুলো একটি `.a` আর্কাইভে প্যাক ও ইনডেক্স করে।",
        "`ar rcs libfoo.a foo.o bar.o` packs and indexes object files into a static archive.",
      ),
      qz(
        "c-t2-l5-q4",
        "`gcc -lm main.c -o app` (যেখানে `main.c` `sqrt()` ব্যবহার করে) পুরোনো GNU `ld`-তে ব্যর্থ হয় কেন?",
        "Why does `gcc -lm main.c -o app` (where `main.c` calls `sqrt()`) fail with classic GNU `ld`?",
        [
          ["`-lm` Linux-এ নেই", "`-lm` does not exist on Linux"],
          ["Linker বাম-থেকে-ডানে স্ক্যান করে; `-lm` দেখার সময় `sqrt` এখনো undefined তালিকায় ছিল না", "The linker scans left-to-right; when it saw `-lm`, `sqrt` wasn't yet an unresolved symbol"],
          ["`sqrt()` শুধু C++ ফাংশন", "`sqrt()` is C++ only"],
          ["`-lm` শুধু `-O0`-এ কাজ করে", "`-lm` works only at `-O0`"],
        ],
        1,
        "সঠিক ক্রম: `gcc main.c -o app -lm` — যে ফাইল symbol খোঁজে সে আগে, যে library symbol দেয় সে পরে।",
        "Correct order: `gcc main.c -o app -lm` — dependents precede the libraries that satisfy them.",
      ),
      qz(
        "c-t2-l5-q5",
        "Modern `CMake`-এ `target_include_directories(mathx PUBLIC include)` লিখলে `PUBLIC`-এর অর্থ কী?",
        "In Modern `CMake`, what does `PUBLIC` mean in `target_include_directories(mathx PUBLIC include)`?",
        [
          ["ফোল্ডারটি ইন্টারনেটে আপলোড হবে", "The directory is uploaded publicly"],
          ["`mathx` কম্পাইল করতে এবং `mathx` লিংক করা যেকোনো consumer target উভয়ই `include` পথ পাবে", "Both `mathx` itself and any target linking against `mathx` receive the `include` path"],
          ["শুধু `mathx` পাবে, consumer পাবে না", "Only `mathx` gets it; consumers do not"],
          ["শুধু `main.c` পাবে", "Only `main.c` gets it"],
        ],
        1,
        "`PRIVATE` শুধু ওই target-এর ভেতরে সীমাবদ্ধ; `INTERFACE` শুধু consumer-এর জন্য; আর `PUBLIC` দুজনেরই জন্য।",
        "`PRIVATE` applies only to building `mathx`; `INTERFACE` only to consumers; `PUBLIC` applies to both.",
      ),
    ],
    furtherReading: [
      ref("GNU Make Manual", "GNU Project", "Rules, Pattern Rules & Automatic Prerequisites", "Rules, Pattern Rules & Automatic Prerequisites", "https://www.gnu.org/software/make/manual/make.html"),
      ref("CMake Official Tutorial", "Kitware", "Step 1–3: Targets, Usage Requirements & Libraries", "Step 1–3: Targets, Usage Requirements & Libraries", "https://cmake.org/cmake/help/latest/guide/tutorial/index.html"),
    ],
    deepChapter: {
      primer: {
        title: b("শব্দ আগে চিনে নাও", "Vocabulary First"),
        intro: b(
          "এই পাঁচটি ধারণা জানলে যেকোনো বড় C রিপোজিটরির বিল্ড স্ক্রিপ্ট সহজে বুঝতে পারবে।",
          "These five terms let you read almost any real-world C build script.",
        ),
        terms: [
          { term: "Incremental Build", meaning: b("শুধু পরিবর্তিত ফাইল ও তার নির্ভরশীল target পুনঃকম্পাইল করা।", "Rebuilding only modified files and targets depending on them.") },
          { term: "-MMD -MP", meaning: b("স্বয়ংক্রিয়ভাবে `.d` header dependency ফাইল বানানোর compiler ফ্ল্যাগ।", "Compiler flags emitting automatic `.d` header dependency rules for Make.") },
          { term: "Position-Independent Code", meaning: b("`-fPIC` দিয়ে বানানো কোড যা যেকোনো মেমোরি ঠিকানায় লোড হতে পারে।", "Code compiled with `-fPIC` so it can run at any loaded virtual address.") },
          { term: "rpath", meaning: b("Executable-এ এমবেড করা runtime library খোঁজার পথ।", "Runtime search path embedded in an executable for locating `.so` files.") },
          { term: "Target-Based CMake", meaning: b("গ্লোবাল ফ্ল্যাগ বাদ দিয়ে প্রতি library/exe target-এ `PUBLIC`/`PRIVATE` প্রপার্টি বাঁধা।", "Attaching flags/includes per target with `PUBLIC`/`PRIVATE` visibility.") },
        ],
      },
      naiveExample: {
        heading: b("ভুল প্রথম প্রয়াস: শেল স্ক্রিপ্ট বা `rpath`-হীন `.so`", "Naive First Try: Forgetting `-fPIC` / `rpath`"),
        intro: b(
          "Shared library বিল্ড করতে গেলে নতুনরা প্রায়ই `-fPIC` বা runtime `rpath` ভুলে যায়।",
          "Building a shared library without `-fPIC` or `rpath` hits two classic errors back to back.",
        ),
        lang: "c",
        code: String.raw`# Attempt 1: build .so without -fPIC
gcc -c mathx.c -o mathx.o
gcc -shared mathx.o -o libmathx.so

# Attempt 2: link without rpath, then run ./app
gcc -fPIC -shared mathx.c -o libmathx.so
gcc main.c -L. -lmathx -o app
./app`,
        output: String.raw`/usr/bin/ld: mathx.o: relocation R_X86_64_PC32 against symbol '...' cannot be used when making a shared object; recompile with -fPIC

./app: error while loading shared libraries: libmathx.so: cannot open shared object file: No such file or directory`,
        whyItFailed: [
          b("প্রথম ত্রুটি: `.so`-এর জন্য `-fPIC` ছাড়া compiler non-relocatable code বানিয়েছে।", "First error: object code compiled without `-fPIC` cannot live in a shared library."),
          b("দ্বিতীয় ত্রুটি: `-L.` শুধু compile/link-time পথ; runtime-এ OS লোডার `.so` পায়নি।", "Second error: `-L.` is only for link time; the runtime dynamic loader does not search `.`."),
          b("সমাধান: **`-Wl,-rpath,'$$ORIGIN'`** (অথবা Makefile-এ `$$ORIGIN` escape, শেল-এ `$ORIGIN`)।", "Fix: embed **`-Wl,-rpath,'$ORIGIN'`** (escaped as `$$ORIGIN` inside a Makefile)."),
        ],
      },
      microSteps: [
        {
          stepTitle: b("ধাপ ১: প্রোডাকশন `Makefile` (`-MMD -MP`)", "Step 1: Production `Makefile` with `-MMD -MP`"),
          explain: b("এই ২০ লাইনের Makefile স্বয়ংক্রিয়ভাবে header dependency ট্র্যাক করে।", "This compact Makefile tracks every local header change automatically."),
          lang: "c",
          code: String.raw`CC      := gcc
CFLAGS  := -std=c17 -O2 -Wall -Wextra -MMD -MP
SRCS    := $(wildcard src/*.c)
OBJS    := $(SRCS:.c=.o)
DEPS    := $(OBJS:.o=.d)

app: $(OBJS)
	$(CC) $(OBJS) -o $@

%.o: %.c
	$(CC) $(CFLAGS) -Iinclude -c $< -o $@

-include $(DEPS)
.PHONY: clean
clean:
	rm -f $(OBJS) $(DEPS) app`,
          output: String.raw`$ make -j4
gcc -std=c17 -O2 -Wall -Wextra -MMD -MP -Iinclude -c src/main.c -o src/main.o
gcc -std=c17 -O2 -Wall -Wextra -MMD -MP -Iinclude -c src/mathx.c -o src/mathx.o
gcc src/main.o src/mathx.o -o app`,
          breakdown: [
            b("`$@` = target নাম, `$<` = প্রথম prerequisite, `-j4` = সমান্তরাল বিল্ড।", "`$@` is the target, `$<` is the first prerequisite, and `-j4` compiles in parallel."),
            b("`Makefile`-এ recipe লাইনের শুরুতে অবশ্যই আসল **TAB** থাকতে হবে, স্পেস নয়!", "Recipe lines in a `Makefile` must begin with a literal **TAB**, never spaces!"),
          ],
        },
        {
          stepTitle: b("ধাপ ২: Static library (`.a`)", "Step 2: Building a Static Library (`.a`)"),
          explain: b("`ar rcs` দিয়ে `.o` ফাইলগুলো একটি আর্কাইভে প্যাক করো।", "Archive object files with `ar rcs` for self-contained linking."),
          lang: "c",
          code: String.raw`gcc -std=c17 -O2 -Wall -Wextra -c mathx.c -o mathx.o
ar rcs libmathx.a mathx.o
gcc -std=c17 -O2 main.c -L. -lmathx -o app_static`,
          output: String.raw`(produces standalone app_static with mathx code linked inside)`,
          breakdown: [
            b("`r` = replace/insert, `c` = create, `s` = symbol index লেখো।", "`r` = insert/replace, `c` = create archive, `s` = write symbol index."),
            b("`-lmathx` নামটি স্বয়ংক্রিয়ভাবে `libmathx.a` (বা `.so`) খোঁজে।", "`-lmathx` automatically resolves to `libmathx.so` or `libmathx.a`."),
          ],
        },
        {
          stepTitle: b("ধাপ ৩: Shared library (`.so`) ও `rpath`", "Step 3: Shared Library (`.so`) with `rpath`"),
          explain: b("`-fPIC -shared` দিয়ে `.so` এবং `-Wl,-rpath,'$ORIGIN'` দিয়ে রানটাইম লোকেশন বাঁধো।", "Compile with `-fPIC -shared` and bake `$ORIGIN` so the binary finds sibling `.so` files."),
          lang: "c",
          code: String.raw`gcc -std=c17 -O2 -fPIC -shared mathx.c -o libmathx.so
gcc -std=c17 -O2 main.c -L. -lmathx -Wl,-rpath,'$ORIGIN' -o app_shared
./app_shared`,
          output: "add=42 dot3=32",
          breakdown: [
            b("`$ORIGIN` মানে executable ফাইলটি যে ফোল্ডারে আছে সেই ফোল্ডার।", "`$ORIGIN` expands at launch to the directory holding the executable."),
            b("Linux-এ `ldd ./app_shared` চালিয়ে ডাইনামিক ডিপেন্ডেন্সি দেখা যায়।", "Run `ldd ./app_shared` on Linux to verify resolved shared libraries."),
          ],
        },
        {
          stepTitle: b("ধাপ ৪: Modern target-based `CMakeLists.txt`", "Step 4: Modern Target-Based `CMakeLists.txt`"),
          explain: b("আউট-অফ-সোর্স `build/` ফোল্ডারে কনফিগার করলে সোর্স ট্রি একদম পরিষ্কার থাকে।", "Out-of-source builds keep generated files cleanly isolated in `build/`."),
          lang: "c",
          code: String.raw`cmake_minimum_required(VERSION 3.16)
project(my_c_app LANGUAGES C)

add_library(mathx STATIC src/mathx.c)
target_include_directories(mathx PUBLIC include)
target_compile_features(mathx PUBLIC c_std_17)
target_compile_options(mathx PRIVATE -Wall -Wextra -Wpedantic)

add_executable(app src/main.c)
target_link_libraries(app PRIVATE mathx)`,
          output: String.raw`$ cmake -S . -B build -DCMAKE_BUILD_TYPE=Release
$ cmake --build build -j
[ 50%] Built target mathx
[100%] Built target app`,
          breakdown: [
            b("`app` নিজেই `mathx`-এর `include/` পথ ও C17 standard পেয়ে যাবে (`PUBLIC`)।", "`app` automatically inherits `mathx`'s `include/` path and C17 requirement (`PUBLIC`)."),
            b("`CMAKE_EXPORT_COMPILE_COMMANDS=ON` দিলে IDE/clangd নিখুঁত autocomplete পায়।", "Pass `-DCMAKE_EXPORT_COMPILE_COMMANDS=ON` for perfect IDE/clangd navigation."),
          ],
        },
      ],
      symbolWarning: {
        title: b("চিহ্ন যা বিভ্রান্ত করে", "Symbols That Mislead"),
        items: [
          { symbol: "TAB vs spaces", context: b("Makefile recipe", "Makefile recipe"), meaning: b("Recipe লাইন স্পেস দিয়ে শুরু হলে `missing separator` error!", "Spaces instead of a leading TAB trigger `missing separator`!") },
          { symbol: "-L vs -l", context: b("gcc linker flags", "gcc linker flags"), meaning: b("`-Ldir` খোঁজার ফোল্ডার, `-lfoo` লাইব্রেরির নাম (`libfoo.a/.so`)।", "`-Ldir` sets search directory; `-lfoo` links `libfoo.so`/`.a`.") },
          { symbol: "$$ORIGIN", context: b("Makefile inside -Wl,-rpath", "Makefile inside -Wl,-rpath"), meaning: b("Make একটি `$` খায়, তাই শেল/লিংকারে `$ORIGIN` পাঠাতে `$$ORIGIN` লাগে।", "Double `$` escapes Make expansion so the linker receives `$ORIGIN`.") },
          { symbol: "PUBLIC vs PRIVATE", context: b("CMake target_*", "CMake target_*"), meaning: b("`PRIVATE` warning flags consumer-কে জোর করে না; `PUBLIC` include পথ সবার।", "Keep warnings `PRIVATE` and public header dirs `PUBLIC`.") },
        ],
      },
      expressionInspector: [
        { expr: "gcc -MMD -MP -c a.c", type: "compiler flags", value: "a.o + a.d", explanation: b("Header পরিবর্তনে স্বয়ংক্রিয় rebuild নিশ্চিত করে।", "Emits header dependencies for automatic rebuilds.") },
        { expr: "ar rcs libfoo.a a.o b.o", type: "archive cmd", value: "libfoo.a", explanation: b("Static library তৈরি ও ইনডেক্স করে।", "Creates an indexed static library archive.") },
        { expr: "gcc -fPIC -shared a.c -o liba.so", type: "shared build", value: "liba.so", explanation: b("যেকোনো ঠিকানায় লোডযোগ্য dynamic library।", "Position-independent dynamic library.") },
        { expr: "cmake -S . -B build", type: "configure cmd", value: "out-of-source", explanation: b("সোর্স ফোল্ডারে কোনো build আবর্জনা ফেলে না।", "Keeps all build artifacts inside `build/`.") },
      ],
      walkthroughTitle: b("গাইডেড ওয়াকথ্রু: এক লাইব্রেরি, তিন রকম বিল্ড", "Guided Walkthrough: One Library, Three Build Modes"),
      traps: [
        {
          title: b("`Makefile`-এ TAB-এর বদলে স্পেস", "Spaces instead of TAB in a `Makefile`"),
          severity: "compile-error",
          lang: "c",
          incorrectCode: String.raw`app: main.o
    gcc main.o -o app   # 4 spaces instead of TAB!`,
          errorOutput: String.raw`Makefile:2: *** missing separator.  Stop.`,
          correctCode: String.raw`app: main.o
	gcc main.o -o app`,
          explanation: b("Make সিনট্যাক্সে recipe লাইন অবশ্যই একটি literal TAB অক্ষর দিয়ে শুরু হতে হবে।", "Make requires a literal TAB character before every recipe command."),
        },
        {
          title: b("`gcc` লিংক কমান্ডে ভুল library order", "Putting `-lmathx` before `main.o`"),
          severity: "compile-error",
          lang: "c",
          incorrectCode: String.raw`gcc -L. -lmathx main.o -o app`,
          errorOutput: String.raw`/usr/bin/ld: main.o: in function 'main':
main.c:(.text+0x1a): undefined reference to 'mathx_add'`,
          correctCode: String.raw`gcc main.o -L. -lmathx -o app`,
          explanation: b("GNU `ld` archive একবারই বাম-থেকে-ডানে স্ক্যান করে; তাই `-lmathx` পরে দিতে হয়।", "Place archives and libraries after the object files referencing them."),
        },
        {
          title: b("CMake-এ `PRIVATE` warning-কে `PUBLIC` বানানো", "Leaking strict `PRIVATE` flags as `PUBLIC`"),
          severity: "perf",
          lang: "c",
          incorrectCode: String.raw`target_compile_options(mathx PUBLIC -Werror -Wall)`,
          errorOutput: String.raw`(downstream consumer breaks build when newer GCC adds one warning!)`,
          correctCode: String.raw`target_compile_options(mathx PRIVATE -Wall -Wextra -Wpedantic)`,
          explanation: b("`-Werror` ও কঠোর warning `PRIVATE` রাখো যাতে বাইরের প্রজেক্ট তোমার লাইব্রেরি ব্যবহার করতে গিয়ে ভেঙে না পড়ে।", "Keep warning flags `PRIVATE` so consumers aren't broken by compiler-version warnings."),
        },
      ],
      advancedDive: {
        heading: b("গভীরে: `compile_commands.json` ও Sanitizer Build Type", "Deep Dive: `compile_commands.json` & Sanitizer Builds"),
        intro: b(
          "CMake + Ninja দিয়ে সেকেন্ডের মধ্যে `Debug` + ASan/UBSan বিল্ড এবং `Release` (`-O3`) বিল্ড আলাদা ফোল্ডারে রাখতে পারবে।",
          "Separate build directories let you keep a fast ASan/UBSan `Debug` build alongside a `Release` build.",
        ),
        blocks: [
          {
            title: b("Sanitizer বিল্ড কনফিগারেশন", "One-Line Sanitizer Debug Build"),
            body: b(
              "কোনো কোড না বদলেই CMake-এ আলাদা `build-asan` ডিরেক্টরি খুলে AddressSanitizer ও UndefinedBehaviorSanitizer চালাতে পারো।",
              "Configure an isolated `build-asan` folder with ASan and UBSan without editing source files.",
            ),
            lang: "c",
            code: String.raw`cmake -S . -B build-asan -G Ninja \
  -DCMAKE_BUILD_TYPE=Debug \
  -DCMAKE_EXPORT_COMPILE_COMMANDS=ON \
  -DCMAKE_C_FLAGS="-fsanitize=address,undefined -fno-omit-frame-pointer"
cmake --build build-asan`,
          },
          {
            title: b("Symbol visibility (`-fvisibility=hidden`)", "Hiding Internal Symbols in `.so`"),
            body: b(
              "বড় `.so` লাইব্রেরিতে ডিফল্টে সব non-static symbol এক্সপোর্ট হয়। `-fvisibility=hidden` + এক্সপোর্ট macro ব্যবহার করলে লোড টাইম কমে এবং API পরিষ্কার থাকে।",
              "Shared libraries export non-static symbols by default; compiling with `-fvisibility=hidden` and an explicit export macro shrinks the ABI surface and speeds startup.",
            ),
          },
        ],
        checklist: [
          b("`Makefile`-এ `-MMD -MP` ও `-include $(DEPS)` আছে।", "Enabled `-MMD -MP` and `-include $(DEPS)` in Makefiles."),
          b("`.so` বিল্ডে `-fPIC` এবং রানটাইমে `rpath` সেট করা।", "Used `-fPIC` and `rpath` for shared libraries."),
          b("Link কমান্ডে object ফাইল আগে ও `-l...` পরে দেওয়া।", "Placed dependent objects before `-l...` libraries on the link line."),
          b("CMake-এ global কমান্ড বাদ দিয়ে target-based `PUBLIC`/`PRIVATE` ব্যবহার করেছি।", "Used target-based CMake with `PUBLIC`/`PRIVATE` visibility."),
        ],
      },
      practicePrompt: {
        title: b("নিজে করো: ২-ফাইলের প্রজেক্ট `Makefile`", "Your Turn: Two-File Project `Makefile`"),
        prompt: b(
          "`main.c`, `greet.c`, ও `greet.h` নিয়ে একটি `Makefile` লেখো যেখানে `-std=c17 -Wall -Wextra -MMD -MP`, `clean` phony target এবং `-include $(DEPS)` থাকবে।",
          "Write a `Makefile` for `main.c`, `greet.c`, and `greet.h` using `-std=c17 -Wall -Wextra -MMD -MP`, `-include $(DEPS)`, and a `.PHONY: clean` rule.",
        ),
        hint: b("`SRCS := main.c greet.c`, `OBJS := $(SRCS:.c=.o)` ও `DEPS := $(OBJS:.o=.d)` ব্যবহার করো; recipe লাইনে TAB দিতে ভুলো না।", "Define `SRCS`, `OBJS`, and `DEPS` via substitution references and indent recipes with literal TABs."),
        lang: "c",
        sampleSolution: String.raw`CC     := gcc
CFLAGS := -std=c17 -O2 -Wall -Wextra -MMD -MP
SRCS   := main.c greet.c
OBJS   := $(SRCS:.c=.o)
DEPS   := $(OBJS:.o=.d)

app: $(OBJS)
	$(CC) $(OBJS) -o $@

%.o: %.c
	$(CC) $(CFLAGS) -c $< -o $@

-include $(DEPS)
.PHONY: clean
clean:
	rm -f $(OBJS) $(DEPS) app`,
      },
      nextBridge: {
        text: b(
          "অভিনন্দন — Tier 2 সম্পূর্ণ! তুমি এখন multi-file C, macro/`_Generic`, qualifiers, FAM/`goto cleanup`, ও Make/CMake জানো। **পরের ধাপ Tier 3: সরাসরি OS কার্নেলের সাথে কথা বলা — POSIX File Descriptors, `read`/`write`, `mmap`, আর সিস্টেম কল!**",
          "Congrats — Tier 2 complete! You now command multi-file modules, macros/`_Generic`, qualifiers, FAM/`goto cleanup`, and Make/CMake. **Next up in Tier 3: talk directly to the OS kernel with POSIX file descriptors, `read`/`write`, and `mmap`!**",
        ),
        nextSlug: "c-posix-file-descriptors",
        nextTitle: b("POSIX File Descriptors ও System I/O", "POSIX File Descriptors & System I/O"),
      },
    },
  },
];
