import type { BiText, LessonData, ReadingRef } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

const REF_CRAFTING: ReadingRef = {
  title: "Crafting Interpreters",
  author: "Robert Nystrom",
  section: t("Scanning, Pratt Parsing, AST, Bytecode VM & GC", "Scanning, Pratt Parsing, AST, Bytecode VM & GC"),
  isFree: true,
  url: "https://craftinginterpreters.com/",
};

const REF_LLVM_KALEIDOSCOPE: ReadingRef = {
  title: "LLVM Tutorial — Kaleidoscope Frontend & IR",
  author: "LLVM Project",
  section: t("AST → SSA IR → Optimizations & JIT", "AST → SSA IR → Optimizations & JIT"),
  isFree: true,
  url: "https://llvm.org/docs/tutorial/",
};

export const COMPILER_INTERPRETER_LESSONS: LessonData[] = [
  {
    slug: "sys-compiler-interpreter-design",
    stageId: 1,
    order: 195,
    codeMode: "tri-lang",
    systemsCurriculumTier: 3,
    title: t(
      "কম্পাইলার ও ইন্টারপ্রেটার ডিজাইন: Lexer → Parser → AST → Bytecode VM → IR/JIT",
      "Compiler & Interpreter Design: Lexer, Parser, AST, Bytecode VM & SSA IR",
    ),
    shortTitle: t("Compiler & Interpreter Design", "Compiler & Interpreter Design"),
    summary: t(
      "একটি প্রোগ্রামিং ভাষা কীভাবে টেক্সট থেকে মেশিন কোডে রূপান্তরিত হয়? *Crafting Interpreters* ধাঁচে **Tokenizing**, **Pratt/Recursive-Descent Parsing**, **Tree-Walk বনাম Bytecode Stack VM**, **Register VM**, ও **SSA IR**!",
      "Demystify how programming languages run: lexing, precedence/Pratt parsing, ASTs, tree-walk interpreters vs bytecode stack/register VMs, constant folding, and SSA IR.",
    ),
    readMinutes: 26,
    difficulty: "Advanced",
    prerequisites: ["donovan-two-pass-assembler"],
    whyItMatters: t(
      "যেকোনো DSL, SQL ইঞ্জিন, JSON/GraphQL ভ্যালিডেটর, লিন্টার বা কাস্টম কনফিগ পার্সার বানাতে **কখনোই জটিল Regex দিয়ে পার্স করবে না** — কম্পাইলার পাইপলাইনের মূল ধারণা জানলে ১০০ গুণ ক্লিন ও বাগ-ফ্রি হবে!",
      "Understanding the compiler pipeline lets you write rock-solid SQL planners, DSLs, linters, and config engines—and instantly reason about JITs, GC, and runtime performance.",
    ),
    mentalModel: {
      heading: t("লাইন-বাই-লাইন কারখানা (Text → Tokens → Tree → Bytecode → Execution)", "The Classic Multi-Phase Pipeline"),
      paragraphs: [
        t(
          "**Lexer (Scanner) → Parser:** Lexer অক্ষরকে টোকেনে (`LET`, `IDENT(\"x\")`, `PLUS`, `INT(42)`) ভাঙে। Parser টোকেনগুলোর ব্যাকরণ ও প্রিসিডেন্স (`1 + 2 * 3` = `1 + (2 * 3)`) ধরে **AST** বানায়।",
          "**Frontend:** The scanner groups characters into tokens; the parser enforces grammar and operator precedence to emit an AST.",
        ),
        t(
          "**Tree-Walk বনাম Bytecode VM:** AST হেঁটে ইন্টারপ্রেট করা সহজ কিন্তু **pointer chasing** এর কারণে ক্যাশ-মিস বেশি ও ১০–৫০× স্লো! **Bytecode VM** (CPython, Lua, JVM, `clox`) ফ্ল্যাট অ্যারেতে কমপ্যাক্ট অপকোড (`OP_ADD`) চালায়।",
          "**Execution Engines:** Tree-walk interpreters are simple but cache-hostile; bytecode VMs execute compact dense instruction arrays dramatically faster.",
        ),
      ],
      analogy: t("Lexer হলো বাক্য থেকে শব্দ আলাদা করা, Parser হলো ব্যাকরণ দেখে অর্থ-বৃক্ষ (AST) বানানো, আর Bytecode হলো শর্টহ্যান্ড নোট দেখে দ্রুত কাজ করা!", "Lexing finds words, parsing builds grammar trees, bytecode compresses instructions for speed."),
    },
    predictPuzzle: {
      prompt: t("Left-recursive ব্যাকরণ `expr -> expr '+' num | num` দিয়ে সরাসরি Recursive-Descent ফাংশন লিখলে কী হবে?", "Writing a naive recursive-descent parser for left-recursive grammar `expr -> expr '+' num | num` causes what?"),
      answer: t("**অসীম রিকার্সন → Stack Overflow!** `parseExpr()` প্রথম লাইনেই আবার `parseExpr()` কল করে! সমাধান: **`while` লুপ** (`term ('+' term)*`) বা **Pratt Parsing**!", "**Instant stack overflow!** Convert left recursion into a loop or use Pratt parsing."),
    },
    visualizerId: "two-pass-assembler",
    visualizerIntro: t("সিম্বল টেবিল ও টু-পাস রেজোলিউশনের ধারণা কম্পাইলার ফ্রন্টএন্ডের সাথে মিলিয়ে দেখো।", "Bridge assembler symbol resolution directly to compiler IR passes."),
    codeExample: {
      title: t("Tiny Stack-VM Bytecode Evaluator — C / Rust / C#", "Mini Stack Bytecode VM — C / Rust / C#"),
      description: t("`1 + 2 * 3` কে ফ্ল্যাট অপকোডে (`PUSH 1, PUSH 2, PUSH 3, MUL, ADD`) চালানো!", "Execute `1 + 2 * 3` using a compact stack-based VM loop."),
      c: {
        code: `#include <stdio.h>
enum { PUSH, ADD, MUL, HALT };
int main(void) {
    int code[] = { PUSH,1, PUSH,2, PUSH,3, MUL, ADD, HALT };
    int stk[16], sp = 0, ip = 0;
    while (code[ip] != HALT) {
        int op = code[ip++];
        if (op == PUSH) stk[sp++] = code[ip++];
        else if (op == ADD) { int b = stk[--sp], a = stk[--sp]; stk[sp++] = a + b; }
        else if (op == MUL) { int b = stk[--sp], a = stk[--sp]; stk[sp++] = a * b; }
    }
    printf("result=%d\\n", stk[0]); // 7
    return 0;
}`,
        note: t("প্রোডাকশন VM-এ `stk` ওভারফ্লো/আন্ডারফ্লো বাউন্ড চেক বাধ্যতামূলক!", "Always guard stack depth in untrusted bytecode VMs."),
        runCmd: "gcc vm.c -o vm && ./vm",
      },
      rust: {
        code: `enum Op { Push(i64), Add, Mul }
fn run(ops: &[Op]) -> i64 {
    let mut s = vec![];
    for op in ops { match op {
        Op::Push(v) => s.push(*v),
        Op::Add => { let (b, a) = (s.pop().unwrap(), s.pop().unwrap()); s.push(a + b); }
        Op::Mul => { let (b, a) = (s.pop().unwrap(), s.pop().unwrap()); s.push(a * b); }
    }}
    s[0]
}
fn main() { println!("{}", run(&[Op::Push(1), Op::Push(2), Op::Push(3), Op::Mul, Op::Add])); }`,
        note: t("Rust `enum` + `match` AST ও bytecode লেখার জন্য দারুণ এরগোনমিক!", "Algebraic enums make ASTs and opcodes exhaustive and safe."),
        runCmd: "rustc vm.rs && ./vm",
      },
      csharp: {
        code: `// Minimal C# stack VM executing 1 + 2 * 3
var s = new Stack<int>();
foreach (var tok in new[] { "1", "2", "3", "*", "+" })
    s.Push(tok switch { "+" => s.Pop() + s.Pop(), "*" => s.Pop() * s.Pop(), _ => int.Parse(tok) });
Console.WriteLine($"result={s.Pop()}");`,
        note: t("মনে রেখো বিয়োগ/ভাগ-এ `b = Pop(); a = Pop(); a - b` ক্রম উল্টো!", "Mind operand order for non-commutative `-` and `/`!"),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("Regex ≠ Parser", "Nested Syntax Needs Grammars"), detail: t("নেস্টেড ব্র্যাকেট/HTML/এক্সপ্রেশন Regex দিয়ে সঠিকভাবে পার্স করা অসম্ভব।", "Use a scanner + recursive-descent/Pratt parser.") },
      { title: t("Bytecode > Tree-Walk", "Cache Locality Matters"), detail: t("ঘন অ্যারেতে অপকোড রাখলে CPU প্রিফেচার দারুণ কাজ করে।", "Flat instruction streams crush pointer-chasing AST walkers.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("Stack VM (JVM/CPython)", "Stack VM"), c: t("কমপ্যাক্ট বাইটকোড, সহজ কম্পাইলার", "Compact bytecode"), rust: t("বেশি ডিসপ্যাচ/অপকোড", "More instructions"), csharp: t("পোর্টেবল ভার্চুয়াল মেশিন", "JVM, WASM, CPython") },
      { label: t("Register VM (Lua/Dalvik)", "Register VM"), c: t("কম অপকোড ডিসপ্যাচ, দ্রুত", "Fewer dispatches"), rust: t("বড় ইনস্ট্রাকশন, জটিল রেজিস্টার অ্যালোকেশন", "Harder compiler"), csharp: t("হাই-স্পিড এমবেডেড স্ক্রিপ্টিং", "LuaJIT, Android ART") },
    ],
    quiz: [
      { id: "sys-cp-1", question: t("`10 - 3` স্ট্যাক VM-এ (`PUSH 10, PUSH 3, SUB`) পপ করার সময় ভুল করে `Pop() - Pop()` লিখলে উত্তর কত আসবে?", "If a stack VM executes `PUSH 10, PUSH 3, SUB` as `s.pop() - s.pop()`, what does it print?"), options: [t("`7`", "`7`"), t("`-7` (কারণ ডান অপারেন্ড `3` আগে পপ হয়েছে!)", "`-7` (RHS `3` pops before LHS `10`!)"), t("`13`", "`13`"), t("`0`", "`0`")], correctIndex: 1, explanation: t("LIFO স্ট্যাকে সবসময় `b = pop(); a = pop(); a - b`!", "Pop right operand first for `-` and `/`."), },
      { id: "sys-cp-2", question: t("Left-recursive গ্রামার `E -> E + T | T` না ভেঙে সরাসরিRecursive-Descent লিখলে কী হয়?", "What happens with naive recursive descent on left-recursive grammar `E -> E + T | T`?"), options: [t("স্লো", "Slow"), t("অসীম রিকার্সন → **Stack Overflow**", "Infinite recursion / stack overflow"), t("Syntax error", "Syntax error"), t("Right associative", "Right assoc")], correctIndex: 1, explanation: t("Loop বা Pratt parsing ব্যবহার করো।", "Rewrite left recursion into iteration."), },
      { id: "sys-cp-3", question: t("SSA (Static Single Assignment) IR অপ্টিমাইজেশন সহজ করে কেন?", "Why do LLVM and modern compilers prefer SSA form IR?"), options: [t("কম RAM", "Less RAM"), t("প্রতিটি ভ্যারিয়েবল ঠিক একবারই অ্যাসাইন হয় → ডেটা-ফ্লো ও dead-code অ্যানালাইসিস খুব সহজ", "Every variable assigned exactly once simplifies def-use analysis"), t("Lexing ফাস্ট", "Fast lexing"), t("GC বাদ দেয়", "No GC")], correctIndex: 1, explanation: t("LLVM, Go, V8 TurboFan সবই SSA ব্যবহার করে।", "SSA makes optimization passes clean and exact."), },
      { id: "sys-cp-4", question: t("Constant Folding কী?", "What is constant folding during compilation?"), options: [t("কমেন্ট মুছা", "Strip comments"), t("কম্পাইল টাইমেই `2 + 3 * 4` হিসাব করে `14` বসিয়ে দেওয়া", "Evaluating constant expressions like `2 + 3 * 4` at compile time"), t("ফাইল কম্প্রেশন", "Gzip"), t("ইনলাইনিং", "Inlining")], correctIndex: 1, explanation: t("রানটাইমে আর যোগ/গুণ করতে হয় না।", "Eliminates redundant runtime arithmetic."), },
    ],
    furtherReading: [REF_CRAFTING, REF_LLVM_KALEIDOSCOPE],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("কম্পাইলার টার্ম:", "Terms:"), terms: [{ term: "Pratt Parser", meaning: t("Binding power ব্যবহার করে সহজে operator precedence পার্সিং।", "Elegant precedence-climbing expression parser.") }, { term: "SSA", meaning: t("Static Single Assignment — প্রতি ভ্যারিয়েবলের ১টি ডেফিনিশন।", "Each variable assigned once in IR.") }] },
      naiveExample: { heading: t("Naive: Regex দিয়ে JSON/Expression পার্স", "Naive: Parsing Expressions With Regex"), intro: t("নেস্টেড ব্র্যাকেট `((a+b)*c)` আসলেই Regex সম্পূর্ণ ভেঙে পড়ে!", "Nested grammars exceed regular languages."), lang: "c", code: `/* regex: /\\([^)]+\\)/  -- fails instantly on nested ((1+2)*3)! */`, output: `Wrong match & ReDoS risk on deep user input`, whyItFailed: [t("Chomsky hierarchy অনুযায়ী নেস্টেড স্ট্রাকচার Context-Free — Regex শুধু Regular ভাষা বোঝে!", "Use a recursive-descent or Pratt parser with max recursion depth cap.")] },
      microSteps: [{ stepTitle: t("১. Token Slice (Zero-Copy)", "1. Zero-Copy Tokens"), explain: t("সোর্স স্ট্রিং কপি না করে শুধু `(start, len, kind)` রাখো।", "Keep tokens tiny."), lang: "c", code: "typedef struct { int kind, start, len; } Token;", output: "Fast cache-friendly lexing", breakdown: [t("জিরো `malloc` পার টোকেন!", "Avoid heap churn.")] }],
      traps: [
        { title: t("Trap 1: Unbounded Parser Recursion", "Stack Overflow DoS"), severity: "security", lang: "c", incorrectCode: `/* parse("((((((((((... 50,000 parens ...))))))))))") */`, errorOutput: `SIGSEGV stack overflow crashes server!`, correctCode: `/* if (++depth > MAX_DEPTH) return err("nesting too deep"); */`, explanation: t("ইউজার-প্রদত্ত কোড/JSON/GraphQL পার্সারে সবসময় recursion depth limit দাও।", "Always enforce a nesting depth limit."), },
        { title: t("Trap 2: Forgetting Operator Associativity", "`10 - 3 - 2` Evaluates to `9`"), severity: "crash", lang: "c", incorrectCode: `/* parseExpr() right-recursive: 10 - (3 - 2) = 9 */`, errorOutput: `Wrong math result (should be 5!)`, correctCode: `/* Left-associative loop: ((10 - 3) - 2) = 5 */`, explanation: t("`-` ও `/` বাম-সংশ্লিষ্ট; `=` ও `**` ডান-সংশ্লিষ্ট।", "Respect left vs right associativity explicitly."), },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** Lexer বনাম Parser? **Senior:** Computed goto / threaded code কেন `switch` ডিসপ্যাচের চেয়ে দ্রুত? **Staff+:** Tiered JIT (Interpreter → Baseline JIT → Optimizing SSA JIT) কীভাবে দ্রুত স্টার্টআপ ও সর্বোচ্চ পিক স্পিড দুটোই দেয়?", "**Staff+:** V8, JVM, and .NET tier up only hot loops so startup stays instant while hot paths hit native speed.") }], checklist: [t("Recursion depth cap সেট।", "DoS-safe parser."), t("Left/right associativity tested।", "`10-3-2 == 5`.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Pratt Calculator", "Mini Challenge: Mini Calc Interpreter"), prompt: t("`+ - * / ()` ও depth limit = 64 সহ ছোট এক্সপ্রেশন পার্সার বানাও।", "Build a tokenizer + recursive-descent evaluator handling precedence & parentheses."), hint: t("৩টি ফাংশন: `expr` (`+ -`), `term` (`* /`), `primary` (number/`(expr)`)।", "Check `depth > 64` at entry."), lang: "c", sampleSolution: `// expr -> term (('+'|'-') term)* ; term -> primary (('*'|'/') primary)*`, variationTwists: [{ title: t("Emit Bytecode", "Compile to Stack VM"), prompt: t("সরাসরি হিসাব না করে `PUSH/ADD/MUL` অ্যারেতে কম্পাইল করো।", "Separate compile phase from VM execution.") }] },
      nextBridge: { text: t("এবার এই পার্সারটা সরাসরি **পিওর C-তে জিরো-কপি পয়েন্টার দিয়ে** লিখে ফেলি!", "Next: implement a zero-copy Lexer & recursive-descent Parser safely in C!"), nextSlug: "c-lexer-parser-basics", nextTitle: t("C Lexer & Parser Basics", "C Lexer & Parser Basics") },
    },
  },
];
