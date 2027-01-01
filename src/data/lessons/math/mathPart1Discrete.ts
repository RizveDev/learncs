import type { BiText, LessonData, ReadingRef } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

const REF_MIT_6042: ReadingRef = {
  title: "MIT 6.042J — Mathematics for Computer Science",
  author: "Lehman, Leighton & Meyer (MIT OCW)",
  section: t("Proofs, Induction, Counting & Number Theory", "Proofs, Induction, Counting & Number Theory"),
  isFree: true,
  url: "https://ocw.mit.edu/",
};

const REF_ROSEN: ReadingRef = {
  title: "Discrete Mathematics and Its Applications (7th Ed)",
  author: "Kenneth H. Rosen",
  section: t("Ch 1 (Logic), Ch 5 (Induction), Ch 6 (Counting)", "Ch 1 (Logic), Ch 5 (Induction), Ch 6 (Counting)"),
  isFree: false,
};

const REF_CONCRETE_MATH: ReadingRef = {
  title: "Concrete Mathematics: A Foundation for Computer Science",
  author: "Graham, Knuth & Patashnik",
  section: t("Recurrences, Sums & Number Theory", "Recurrences, Sums & Number Theory"),
  isFree: false,
};

const REF_CLARK_NT: ReadingRef = {
  title: "Elementary Number Theory",
  author: "W. Edwin Clark",
  section: t("Congruences, Euler Totient & RSA", "Congruences, Euler Totient & RSA"),
  isFree: true,
};

export const MATH_PART1_LESSONS: LessonData[] = [
  // =========================================================================
  // 1. Propositional Logic, Truth Tables, Quantifiers & Proofs
  // =========================================================================
  {
    slug: "math-logic-truth-tables-proofs",
    stageId: 13,
    order: 4001,
    codeMode: "polyglot-backend",
    title: t(
      "প্রপোজিশনাল লজিক, De Morgan’s Law ও প্রুফ ইনটুইশন",
      "Propositional Logic, De Morgan’s Laws & Proof Intuition",
    ),
    shortTitle: t("Logic & Proofs", "Logic & Proofs"),
    summary: t(
      "`if/else` কন্ডিশন, সত্য-মিথ্যা টেবিল, De Morgan’s Laws, quantifiers (`∀`, `∃`), এবং contradiction ও contrapositive প্রুফ — যা বাগ-মুক্ত গার্ড ক্লজ ও API ভ্যালিডেশনের ভিত্তি।",
      "Turn boolean algebra, De Morgan’s laws, quantifiers (`∀`, `∃`), and contradiction/contrapositive proofs into bug-free production guards and specs.",
    ),
    readMinutes: 20,
    difficulty: "Beginner",
    prerequisites: [],
    whyItMatters: t(
      "প্রোডাকশনের অনেক সিকিউরিটি বাইপাস আসে ১টি ভুল `!(a && b)` বনাম `!a && !b` কন্ডিশন থেকে! লজিক পরিষ্কার থাকলে তুমি জটিল অ্যাক্সেস কন্ট্রোল ও ভ্যালিডেশন রুল চোখে দেখেই প্রমাণ করতে পারবে।",
      "Countless auth bypasses come from botched boolean negation (`!(a && b)` written as `!a && !b`). Mastering logic lets you audit complex guards with zero guesswork.",
    ),
    mentalModel: {
      heading: t("দরজার দুটি তালা (AND) বনাম যেকোনো একটি চাবি (OR)", "Two Padlocks (AND) vs Two Doors (OR)"),
      paragraphs: [
        t(
          "**De Morgan’s Law:** `!(A && B)` মানে `(!A || !B)` — অর্থাৎ “দুটো শর্ত একসাথে পূরণ হয়নি” মানে “অন্তত একটি পূরণ হয়নি”। একইভাবে `!(A || B)` মানে `(!A && !B)`।",
          "**De Morgan’s Laws:** `!(A && B) ≡ (!A || !B)` and `!(A || B) ≡ (!A && !B)`. Negating flips AND↔OR and negates each operand.",
        ),
        t(
          "**Implication (`P → Q`):** “যদি বৃষ্টি হয় (`P`), তবে রাস্তা ভিজবে (`Q`)।” এটি শুধু **একটি** অবস্থায় মিথ্যা: `P = true` কিন্তু `Q = false`! যদি `P = false` হয় (বৃষ্টি না হয়), তাহলে রাস্তা ভেজা থাক বা শুকনো — প্রতিশ্রুতি ভাঙে না (vacuously true)।",
          "**Implication (`P → Q`):** False *only* when `P` is true and `Q` is false. Its **contrapositive** (`!Q → !P`) is always logically identical to `P → Q`.",
        ),
        t(
          "**Quantifiers (`∀`, `∃`):** “সব ইউজার অ্যাডমিন নয়” = `!(∀u, isAdmin(u))` ≡ `∃u, !isAdmin(u)` (অন্তত একজন ইউজার অ্যাডমিন নয়)। কোডে `.every()`-এর উল্টো হলো `.some(!p)`!",
          "**Quantifiers:** In code, negating `items.every(p)` equals `items.some(x => !p(x))` — never `items.every(x => !p(x))`.",
        ),
      ],
      analogy: t(
        "অফিসে ঢুকতে **ID কার্ড AND ফিঙ্গারপ্রিন্ট** লাগে। “তোমার ঢোকার অনুমতি নেই” মানে কিন্তু “দুটোই নেই” নয় — যেকোনো **একটি** না থাকলেই (`!id || !finger`) দরজা খুলবে না!",
        "Entry requires **ID AND badge**. Being denied entry doesn’t mean you lack both—missing *either* (`!id || !badge`) locks the door.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "`const blocked = !(user.isAdmin && user.isVerified);` — একজন ইঞ্জিনিয়ার এটি “সহজ করতে” লিখল `const blocked = !user.isAdmin && !user.isVerified;`। এখন একজন **ভেরিফায়েড সাধারণ ইউজার** (`isAdmin=false, isVerified=true`) কি ব্লক হবে?",
        "An engineer rewrites `!(isAdmin && isVerified)` as `!isAdmin && !isVerified`. What happens for a verified non-admin (`isAdmin=false, isVerified=true`)?",
      ),
      answer: t(
        "**ভয়াবহ বাগ — ব্লক হবে না (`false`)!** কারণ `!false && !true` = `false`! অর্থাৎ সাধারণ ইউজার অ্যাডমিন প্যানেলে ঢুকে যাবে! সঠিক রূপ: `!user.isAdmin || !user.isVerified`।",
        "**Auth bypass!** `!false && !true` evaluates to `false`, letting regular verified users in! The De Morgan fix is `!isAdmin || !isVerified`.",
      ),
    },
    visualizerId: "big-o",
    visualizerIntro: t("সত্য-মিথ্যা টেবিল ও ইনপুট সাইজ বাড়ার সাথে যুক্তির শাখাগুলো কীভাবে বাড়ে দেখো।", "See how boolean combinations grow as $2^n$ across $n$ conditions."),
    codeExample: {
      title: t("De Morgan-Safe Auth Guard (Python / Go / TS)", "De Morgan-Safe Auth Guard"),
      description: t("ডাবল-নেগেশন কমিয়ে রিডেবল ও বাগ-ফ্রি অ্যাক্সেস কন্ট্রোল।", "Replacing fragile negated compounds with explicit early returns."),
      python: {
        code: `def can_access_admin(is_admin: bool, is_verified: bool, is_suspended: bool) -> bool:
    # Contrapositive early returns: crystal-clear & impossible to invert accidentally
    if is_suspended:
        return False
    if not is_admin or not is_verified:  # == not (is_admin and is_verified)
        return False
    return True

# Vacuous truth check in Python: all([]) is True!
print(can_access_admin(False, True, False), all([]))  # False, True`,
        note: t("Python-এ `all([])` খালি লিস্টের জন্য `True` দেয় (vacuously true) — তাই খালি রোল-লিস্ট চেক করার আগে `bool(items)` চেক করো!", "`all([])` is vacuously `True` — always guard against empty collections before authorization checks."),
        runCmd: "python3 logic_guard.py",
      },
      go: {
        code: `func canAccessAdmin(isAdmin, isVerified, isSuspended bool) bool {
    if isSuspended || !isAdmin || !isVerified {
        return false
    }
    return true
}`,
        note: t("Go-তে flat early-return গার্ড ক্লজ পড়ে বোঝা সবচেয়ে সহজ।", "Flat early returns eliminate nested De Morgan bugs."),
        runCmd: "go run main.go",
      },
      typescript: {
        code: `function hasAnyUnverified(users: { verified: boolean }[]): boolean {
  // !(forall u: verified) === (exists u: !verified)
  return users.some((u) => !u.verified);
}`,
        note: t("`!users.every(u => u.verified)` ও `users.some(u => !u.verified)` গাণিতিকভাবে হুবহু সমান।", "Use `some(u => !p(u))` instead of negating `every`."),
        runCmd: "npx tsx guard.ts",
      },
    },
    keyTakeaways: [
      { title: t("`!(A && B) ≡ !A || !B`", "Flip AND↔OR on negation"), detail: t("নেগেশন ভেতরে নিলে সবসময় অপারেটর উল্টে যায়।", "Distributing NOT flips conjunction and disjunction.") },
      { title: t("`all([]) === true` ট্র্যাপ", "Vacuous truth on empty lists"), detail: t("খালি অ্যাক্সেস লিস্টকে কখনো ‘সবাই পাস’ ধরবে না।", "Check `length > 0` before `.every()` / `all()` security gates.") },
      { title: t("Contrapositive প্রুফ", "Contrapositive equivalence"), detail: t("`P → Q` প্রমাণ কঠিন হলে `!Q → !P` প্রমাণ করো।", "Proving `!Q → !P` proves `P → Q` identically.") },
    ],
    tradeoffColumns: ["Pattern", "Risk", "Best For"],
    tradeoffs: [
      { label: t("Nested `!(a && (b || !c))`", "Nested negated logic"), c: t("ডাবল-নেগেশন", "Nested NOT"), rust: t("অতি উচ্চ বাগ ঝুঁকি", "High auth-bypass risk"), csharp: t("এড়িয়ে চলো", "Avoid") },
      { label: t("Flat Early Returns", "Flat guard clauses"), c: t("সরল ও স্পষ্ট", "Readable"), rust: t("কম ঝুঁকি", "Low bug risk"), csharp: t("API Auth / Validation", "Production guards") },
    ],
    quiz: [
      { id: "math-l1-q1", question: t("`!(role === 'admin' || role === 'owner')` এর সঠিক সমতুল্য কোনটি?", "Which expression equals `!(role === 'admin' || role === 'owner')`?"), options: [t("`role !== 'admin' || role !== 'owner'`", "`role !== 'admin' || role !== 'owner'`"), t("`role !== 'admin' && role !== 'owner'`", "`role !== 'admin' && role !== 'owner'`"), t("`role === 'admin' && role === 'owner'`", "`role === 'admin' && role === 'owner'`"), t("সবসময় `false`", "Always `false`")], correctIndex: 1, explanation: t("De Morgan অনুযায়ী `!(A || B) ≡ !A && !B`। `||` দিলে সেটি সবসময় `true` হয়ে যায় (কারণ একটি স্ট্রিং একসাথে admin ও owner হতে পারে না)!", "By De Morgan's Law, negating OR yields AND. Using `||` creates a tautology that is always `true`!") },
      { id: "math-l1-q2", question: t("`const ok = roles.every(r => r.active);` যখন `roles = []` তখন `ok` কী হবে?", "What does `[].every(r => r.active)` return in JavaScript/Python `all([])`?"), options: [t("`false`", "`false`"), t("`true` (vacuously true)", "`true` (vacuously true)"), t("`TypeError`", "`TypeError`"), t("`null`", "`null`")], correctIndex: 1, explanation: t("খালি সেটে কোনো counterexample না থাকায় `∀x ∈ ∅, P(x)` গাণিতিকভাবে `true`!", "With zero elements, there is no counterexample—so universal quantification over an empty set is vacuously `true`.") },
      { id: "math-l1-q3", question: t("“যদি পেমেন্ট সফল হয় (`P`), তবে ইমেইল যাবে (`Q`)” — এই প্রতিশ্রুতিটি ঠিক কোন ক্ষেত্রে ভাঙবে?", "When is the implication `paymentSucceeded → emailSent` FALSE?"), options: [t("পেমেন্ট ব্যর্থ ও ইমেইল যায়নি", "Payment failed, no email"), t("পেমেন্ট ব্যর্থ কিন্তু ইমেইল গেছে", "Payment failed, email sent"), t("পেমেন্ট সফল কিন্তু ইমেইল যায়নি", "Payment succeeded, no email"), t("পেমেন্ট সফল ও ইমেইল গেছে", "Payment succeeded, email sent")], correctIndex: 2, explanation: t("`P → Q` শুধু তখনই মিথ্যা যখন `P = true` কিন্তু `Q = false`।", "An implication breaks only when the premise holds and the conclusion fails.") },
      { id: "math-l1-q4", question: t("‘কোনো আইটেমই নেগেটিভ নয়’ — `items.every(x => x >= 0)` এর সঠিক উল্টো কোনটি?", "What is the exact negation of `items.every(x => x >= 0)`?"), options: [t("`items.every(x => x < 0)`", "`items.every(x => x < 0)`"), t("`items.some(x => x < 0)`", "`items.some(x => x < 0)`"), t("`!items.some(x => x < 0)`", "`!items.some(x => x < 0)`"), t("`items.length === 0`", "`items.length === 0`")], correctIndex: 1, explanation: t("`!(∀x, P(x)) ≡ ∃x, !P(x)` — অন্তত একটি আইটেম `< 0` থাকলেই দাবিটি মিথ্যা।", "A single negative counterexample disproves the universal claim.") },
    ],
    furtherReading: [REF_MIT_6042, REF_ROSEN],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি শব্দ:", "Core terms:"), terms: [{ term: "Tautology", meaning: t("যে লজিক ইনপুট যা-ই হোক সবসময় `true`।", "Always true for every input assignment.") }, { term: "Contrapositive", meaning: t("`P → Q` এর সমতুল্য রূপ `!Q → !P`।", "Logically identical reversal of an implication.") }, { term: "Vacuous Truth", meaning: t("খালি সেটের ওপর `∀` সবসময় `true`।", "Universal claim over an empty set.") }] },
      naiveExample: { heading: t("Naive Auth Bug: ভুল De Morgan রিফ্যাক্টর", "Naive Auth Bug: Broken De Morgan"), intro: t("কোড ক্লিন করতে গিয়ে অ্যাডমিন গেট সবার জন্য খুলে দেওয়া!", "Accidental tautology / bypass in auth filter."), lang: "typescript", code: `if (role !== "admin" || role !== "owner") return deny();`, output: `Admin user gets 403 Forbidden (ALWAYS true tautology!)`, whyItFailed: [t("একজন ইউজারের রোল কখনো একসাথে `admin` ও `owner` হতে পারে না — তাই অন্তত একটি `!==` সবসময় `true`!", "A single string cannot equal both roles simultaneously, making the condition a tautology.")] },
      microSteps: [
        { stepTitle: t("১. সত্য-মিথ্যা টেবিল আঁকো", "1. Build Truth Table"), explain: t("২টি বুলিয়ান হলে মাত্র ৪টি রো — চোখেই ধরা পড়ে।", "Enumerate all 4 rows for 2 booleans."), lang: "typescript", code: "// A=F,B=F | A=F,B=T | A=T,B=F | A=T,B=T", output: "verified", breakdown: [t("সব কেস কভার", "Exhaustive check")] },
        { stepTitle: t("২. Early Return গার্ড", "2. Flatten to Guards"), explain: t("নেগেশন ভেতরে না নিয়ে স্পষ্ট শর্তে `return false` করো।", "Prefer positive checks and flat returns."), lang: "typescript", code: "if (!isAdmin) return false;\nif (!isVerified) return false;", output: "verified", breakdown: [t("জিরো বাগ", "No nesting confusion")] },
        { stepTitle: t("৩. Property / Boundary টেস্ট", "3. Test Empty Sets"), explain: t("`[]` খালি ইনপুটে `every`/`all` কী রিটার্ন করে তা যাচাই করো।", "Always test empty arrays in auth rules."), lang: "typescript", code: "if (roles.length === 0) return false;", output: "verified", breakdown: [t("Vacuous truth গার্ড", "Safe default deny")] },
      ],
      traps: [
        { title: t("Trap 1: `role !== 'a' || role !== 'b'` Tautology", "Impossible Double `!==` with OR"), severity: "security", lang: "typescript", incorrectCode: `if (role !== "admin" || role !== "owner") return 403;`, errorOutput: `Even admins are blocked 100% of the time!`, correctCode: `if (role !== "admin" && role !== "owner") return 403;`, explanation: t("তালিকায় নেই তা বোঝাতে `&&` (বা `!allowed.includes(role)`) ব্যবহার করো।", "Use `&&` or `!new Set(['admin','owner']).has(role)`.") },
        { title: t("Trap 2: Empty Allow-List Vacuous Pass", "`all([])` Auth Bypass"), severity: "security", lang: "python", incorrectCode: `if all(c.passed for c in checks): grant_access()`, errorOutput: `Empty checks list silently grants access!`, correctCode: `if checks and all(c.passed for c in checks): grant_access()`, explanation: t("খালি লিস্টে `all([])` `True` দেয় — সবসময় fail-closed (`bool(checks)`) রাখো।", "Guard with `checks and all(...)` to fail closed.") },
        { title: t("Trap 3: `!(a && b)` Rewritten as `!a && !b`", "Missed Operator Flip"), severity: "security", lang: "go", incorrectCode: `if !isAdmin && !isVerified { return deny }`, errorOutput: `Verified non-admins bypass admin guard!`, correctCode: `if !isAdmin || !isVerified { return deny }`, explanation: t("De Morgan অনুযায়ী `&&` উল্টে `||` হয়।", "Distributing `!` turns `&&` into `||`.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("ইন্টারভিউ ফলো-আপ:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** `!(A && B)` সরল করো। **Senior:** `all([])` কেন fail-open নিরাপত্তা বাগ তৈরি করে? **Staff+:** বড় পলিসি ইঞ্জিনে (RBAC/ABAC) হাতে লেখা `if/else`-এর বদলে declarative policy (OPA/Rego বা Cedar) ও exhaustive truth-table property testing কখন ব্যবহার করবে?", "**Staff+:** Replace hand-written nested booleans with declarative policy engines (OPA/Cedar) verified via property-based tests.") }], checklist: [t("ডাবল-নেগেশন নেই।", "No double negations."), t("খালি কালেকশনে fail-closed।", "Fail-closed on empty lists.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: De Morgan Refactor", "Mini Challenge: Audit Auth Policy"), prompt: t("`!((a && b) || !c)`-কে কোনো বাইরের `!()` ছাড়া সরল রূপে লেখো এবং ৩টি ভ্যারিয়েবলের ৮টি রো-তেই মিলিয়ে দেখো।", "Simplify `!((a && b) || !c)` without outer parentheses and verify all 8 truth-table rows."), hint: t("দুইবার De Morgan চালাও: `!(a && b) && c` → `(!a || !b) && c`।", "Apply De Morgan twice."), lang: "typescript", sampleSolution: `const simplified = (!a || !b) && c;` },
      nextBridge: { text: t("এরপর শিখো **Sets, Relations ও Mathematical Induction** — যা লুপ ইনভ্যারিয়েন্ট ও রিকার্সন প্রমাণের মূল হাতিয়ার!", "Next: Sets, Relations & Induction — the backbone of loop invariants and recursion proofs!"), nextSlug: "math-sets-relations-induction", nextTitle: t("Sets, Relations & Induction", "Sets, Relations & Induction") },
    },
  },

  // =========================================================================
  // 2. Sets, Functions, Equivalence Relations & Induction
  // =========================================================================
  {
    slug: "math-sets-relations-induction",
    stageId: 13,
    order: 4002,
    codeMode: "polyglot-backend",
    title: t(
      "Sets, Functions, Relations ও Mathematical Induction",
      "Sets, Functions, Relations & Mathematical Induction",
    ),
    shortTitle: t("Sets & Induction", "Sets & Induction"),
    summary: t(
      "SQL JOIN ও HashSet অপারেশন, Bijective ম্যাপিং, Equivalence Relation (Union-Find/DSU), এবং Mathematical Induction (লুপ ইনভ্যারিয়েন্ট ও রিকার্সন কারেক্টনেস প্রুফ)।",
      "Connect set algebra to SQL/HashSets, bijections to lossless encoding, equivalence relations to DSU, and induction to loop/recursion proofs.",
    ),
    readMinutes: 20,
    difficulty: "Beginner",
    prerequisites: ["math-logic-truth-tables-proofs"],
    whyItMatters: t(
      "একটি রিকার্সিভ ফাংশন বা লুপ ১০ লক্ষ ইনপুটে ঠিক কাজ করবে কি না তা ১০টি টেস্ট দিয়ে নিশ্চিত হওয়া যায় না — **Induction** আর **Loop Invariant** দিয়ে নিশ্চিত হওয়া যায়!",
      "Tests prove presence of bugs, never their absence. Induction and loop invariants let you guarantee correctness for every input size $n$.",
    ),
    mentalModel: {
      heading: t("ডোমিনো শৃঙ্খল (Induction) ও সিঁড়ির প্রথম ধাপ", "The Falling Domino Chain (Induction)"),
      paragraphs: [
        t(
          "**Base Case:** প্রথম ডোমিনোটি (`n = 0` বা `n = 1`) ধাক্কা দিয়ে ফেলো। **Inductive Step:** প্রমাণ করো যে `k`-তম ডোমিনো পড়লে `(k+1)`-তমটিও নিশ্চিত পড়বে। ব্যস — অসীম সব ডোমিনো পড়বে!",
          "**Induction:** Prove the **base case** (`n=0` or `1`), then prove `P(k) → P(k+1)`. Together they cover all infinitely many cases.",
        ),
        t(
          "**Bijection (One-to-One & Onto):** ইনপুট ও আউটপুটের নিখুঁত জোড়া — কোনো কলিশন নেই, কোনো তথ্য হারায় না (যেমন: Base64, UUIDv7 বা lossless compression)।",
          "**Bijection:** Every input maps to a unique output and vice versa—required for lossless encodings and reversible transforms.",
        ),
        t(
          "**Equivalence Relation (Reflexive, Symmetric, Transitive):** ঠিক যেমন `a == b` বা DSU/Union-Find-এ `connected(u, v)` — এগুলো ডেটাকে পরিষ্কার আলাদা গ্রুপে (partition) ভাগ করে।",
          "**Equivalence Relation:** Reflexive, symmetric, transitive relations partition any set cleanly—the exact math behind Disjoint Set Union (DSU).",
        ),
      ],
      analogy: t(
        "সিঁড়ির নিচের ধাপে পা রাখা গেলে (Base Case) এবং যেকোনো ধাপ থেকে পরের ধাপে ওঠা গেলে (Inductive Step), তুমি সিঁড়ির যেকোনো তলায় উঠতে পারবে!",
        "If you can step onto stair #1 and move from any stair $k$ to $k+1$, you can climb to any height.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একজন বলল: “আমি প্রমাণ করেছি সব ঘোড়ার রঙ এক! কারণ `k` ঘোড়ার দলে সবাই এক রঙের হলে `(k+1)` দলেও প্রথম `k` আর শেষ `k` মিলে সবাই এক রঙের!” ভুলটা কোথায়?",
        "Classic fake proof: “All horses are the same color! In a group of $k+1$, the first $k$ match and the last $k$ match.” Where does the induction break?",
      ),
      answer: t(
        "**`k = 1 → k + 1 = 2` ধাপে!** ২টি ঘোড়ার ক্ষেত্রে `{H1}` ও `{H2}` সেটের **কোনো কমন (overlapping) ঘোড়া নেই**! তাই Inductive Step `n = 2`-এ ভেঙে পড়ে!",
        "At **$k=1 \\to 2$**! The subsets `{H1}` and `{H2}` share **no overlapping horse**, breaking the inductive bridge.",
      ),
    },
    visualizerId: "sql-index",
    visualizerIntro: t("SQL টেবিল ও সেট অপারেশন কীভাবে ডেটা পার্টিশন করে দেখো।", "See how indexed sets enable fast membership and join lookups."),
    codeExample: {
      title: t("Induction-Safe Recursion ও Set Partitioning", "Set Operations & Inductive Sum"),
      description: t("গাণিতিক সেট অপারেশন ও $O(1)$ ক্লোজড-ফর্ম যোগফল (Induction দিয়ে প্রমাণিত)।", "Verified closed-form formula vs loop accumulation."),
      python: {
        code: `def sum_first_n(n: int) -> int:
    # Proven by induction: sum(1..n) = n * (n + 1) // 2
    assert n >= 0, "Base case requires n >= 0"
    return n * (n + 1) // 2

a, b = {1, 2, 3, 4}, {3, 4, 5}
print("Union:", a | b, "Intersection:", a & b, "Diff:", a - b)
print("Sum 1..100:", sum_first_n(100))`,
        note: t("Python-এ `//` integer division ব্যবহার করো যাতে বড় `n`-এ float precision না হারায়।", "Use `//` integer division to preserve exact precision for huge `n`."),
        runCmd: "python3 sets_induction.py",
      },
      go: {
        code: `func sumFirstN(n uint64) uint64 {
    return n * (n + 1) / 2
}`,
        note: t("সাবধান: `uint64`-এ বড় `n`-এ গুণফল overflow করতে পারে — জোড় সংখ্যাটি আগে ভাগ করো!", "Divide the even factor first to avoid overflow."),
        runCmd: "go run main.go",
      },
      typescript: {
        code: `const union = <T>(a: Set<T>, b: Set<T>) => new Set([...a, ...b]);
const intersect = <T>(a: Set<T>, b: Set<T>) => new Set([...a].filter((x) => b.has(x)));`,
        note: t("JS `Set.has()` $O(1)$ হওয়ায় array `.includes()`-এর চেয়ে অনেক দ্রুত।", "Prefer `Set.has()` ($O(1)$) over `Array.includes()` ($O(n)$)."),
        runCmd: "npx tsx sets.ts",
      },
    },
    keyTakeaways: [
      { title: t("Base Case মিস = Infinite Recursion", "Missing base case causes stack overflow"), detail: t("রিকার্সন মানেই ইনডাকশন — সবসময় ছোট ইনপুটে থামতে হবে।", "Every recursion must strictly shrink toward a base case.") },
      { title: t("Set Lookup = $O(1)$", "HashSet membership"), detail: t("দুটি লিস্ট মেলাতে $O(n^2)$ লুপ নয়, `Set` ব্যবহার করো।", "Convert lists to sets before membership/intersection checks.") },
      { title: t("Equivalence = Partition", "DSU math foundation"), detail: t("Transitive গ্রুপ বানাতে Reflexive+Symmetric+Transitive দরকার।", "DSU models equivalence classes efficiently.") },
    ],
    tradeoffColumns: ["Structure", "Lookup", "Use Case"],
    tradeoffs: [
      { label: t("Array / List scan", "Array scan"), c: t("$O(n)$", "$O(n)$"), rust: t("ধীর (বড় ডেটায়)", "Slow at scale"), csharp: t("ছোট লিস্ট", "Tiny lists (<20)") },
      { label: t("HashSet", "HashSet"), c: t("$O(1)$ avg", "$O(1)$ avg"), rust: t("অতিরিক্ত মেমরি", "Extra RAM"), csharp: t("Dedup, Intersection, Guards", "Membership & joins") },
    ],
    quiz: [
      { id: "math-l2-q1", question: t("`P(k) → P(k+1)` প্রমাণ করার পরও যদি `Base Case` বাদ দাও, কী হবে?", "What happens if you prove `P(k) → P(k+1)` but skip the base case?"), options: [t("তবুও সব `n`-এর জন্য সত্য", "Still true for all $n$"), t("সম্পূর্ণ প্রমাণ অবৈধ (যেমন: `n = n + 1`!)", "Proof is invalid (you could prove `0 = 1`!)"), t("শুধু জোড় সংখ্যার জন্য সত্য", "True for evens only"), t("শুধু `n > 100`-এর জন্য সত্য", "True for $n > 100$")], correctIndex: 1, explanation: t("প্রথম ডোমিনো না ফেললে শৃঙ্খল কখনোই শুরু হয় না!", "Without a base case, the inductive chain never starts.") },
      { id: "math-l2-q2", question: t("নিচের কোন সম্পর্কটি Equivalence Relation **নয়**?", "Which relation is NOT an equivalence relation?"), options: [t("“একই জন্মদিন”", "Same birthday"), t("“একই শহরে থাকে”", "Lives in same city"), t("`a < b` (ছোট-বড়)", "`a < b` (strictly less than)"), t("`a ≡ b (mod 5)`", "`a ≡ b (mod 5)`")], correctIndex: 2, explanation: t("`a < b` Reflexive নয় (`a < a` মিথ্যা) এবং Symmetric নয়। এটি একটি Partial/Strict Order।", "`<` is neither reflexive nor symmetric; it defines an ordering, not an equivalence.") },
      { id: "math-l2-q3", question: t("একটি ফাংশনকে lossless (সম্পূর্ণ বিপরীতযোগ্য/reversible) হতে হলে কী হতে হবে?", "For an encoding function to be strictly lossless and reversible on its domain/codomain, it must be:"), options: [t("ধ্রুবক (Constant)", "Constant"), t("Bijective (Injective + Surjective)", "Injective (one-to-one) on inputs; bijective onto its image"), t("Hash ফাংশন", "Cryptographic hash"), t("Modulo `10`", "Modulo 10")], correctIndex: 1, explanation: t("দুটো ভিন্ন ইনপুট একই আউটপুটে গেলে (non-injective) আসল ডেটা আর ফেরত পাওয়া যায় না।", "Collisions make exact inversion impossible.") },
      { id: "math-l2-q4", question: t("JavaScript-এ `Set` দিয়ে `A ∩ B` (Intersection) করার টাইম কমপ্লেক্সিটি কত?", "What is the average time complexity of intersecting two sets of size $n$ and $m$ using HashSet lookup?"), options: [t("$O(n \\cdot m)$", "$O(nm)$"), t("$O(n + m)$", "$O(n + m)$"), t("$O(n^2)$", "$O(n^2)$"), t("$O(\\log n)$", "$O(\\log n)$")], correctIndex: 1, explanation: t("ছোট সেটের ওপর লুপ চালিয়ে বড় সেটে $O(1)$ lookup করলেই $O(\\min(n,m))$ সময়ে কাজ শেষ!", "Iterating the smaller set with $O(1)$ lookups takes linear time.") },
    ],
    furtherReading: [REF_MIT_6042, REF_ROSEN],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("মূল ধারণা:", "Terms:"), terms: [{ term: "Invariant", meaning: t("লুপের প্রতিটি ধাপের শেষে যে শর্ত সবসময় সত্য থাকে।", "A property preserved across every iteration.") }, { term: "Bijection", meaning: t("১-থেকে-১ ও সর্বব্যাপী ম্যাপিং।", "One-to-one and onto mapping.") }, { term: "Partition", meaning: t("কোনো ওভারল্যাপ ছাড়া সেটের পূর্ণাঙ্গ ভাগ।", "Disjoint subsets covering the full set.") }] },
      naiveExample: { heading: t("Naive Bug: Array inside Loop ($O(n^2)$)", "Naive Bug: Nested Membership Scan"), intro: t("১ লক্ষ ইউজার মেলাতে সার্ভার জমে যাচ্ছে!", "Timeouts when checking duplicates on large arrays."), lang: "typescript", code: `const common = a.filter(x => b.includes(x)); // O(|a| * |b|)!`, output: `100k x 100k = 10 billion comparisons (timeout!)`, whyItFailed: [t("`b.includes(x)` প্রতিবার পুরো অ্যারে স্ক্যান করে।", "Array scan runs linearly inside another linear loop.")] },
      microSteps: [
        { stepTitle: t("১. Base Case আগে লেখো", "1. Guard Base Case"), explain: t("রিকার্সনে `n <= 0` সবার আগে হ্যান্ডেল করো।", "Stop recursion strictly at the base case."), lang: "python", code: "if n == 0: return 1", output: "verified", breakdown: [t("টার্মিনেশন নিশ্চিত", "Guaranteed termination")] },
        { stepTitle: t("২. HashSet কনভার্ট করো", "2. Convert to Set"), explain: t("সার্চ করার আগে `b`-কে `Set`-এ নাও।", "Pay $O(m)$ once for $O(1)$ lookups."), lang: "typescript", code: "const setB = new Set(b);\nconst common = a.filter(x => setB.has(x));", output: "verified", breakdown: [t("$O(n+m)$ স্পিড", "Linear time")] },
      ],
      traps: [
        { title: t("Trap 1: Overflow in `n * (n + 1) / 2`", "Integer Overflow Before Division"), severity: "crash", lang: "go", incorrectCode: `return n * (n + 1) / 2 // overflows for huge n!`, errorOutput: `Silent integer wraparound produces wrong/negative sum!`, correctCode: `if n%2 == 0 { return (n / 2) * (n + 1) }\nreturn n * ((n + 1) / 2)`, explanation: t("গুণ করার আগেই জোড় ফ্যাক্টরটিকে ২ দিয়ে ভাগ করো।", "Halve the even term before multiplying to reduce overflow risk.") },
        { title: t("Trap 2: Non-Decreasing Recursive Step", "Broken Inductive Step"), severity: "crash", lang: "python", incorrectCode: `def f(n): return 1 if n == 0 else f(n - 2)`, errorOutput: `RecursionError on odd n (f(1) -> f(-1) -> f(-3)...)`, correctCode: `def f(n): return 1 if n <= 0 else f(n - 2)`, explanation: t("অসমান/বিজোড় ইনপুট বেস কেস `n == 0`-কে টপকে চলে যায়! সবসময় `<=` ব্যবহার করো।", "Odd inputs skip `== 0`; use `<= 0` base guards.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("ফলো-আপ:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Senior:** Binary Search-এর কারেক্টনেস কোন Loop Invariant দিয়ে প্রমাণ করবে? **Staff+:** ডিস্ট্রিবিউটেড সিস্টেমে Idempotency কীভাবে Equivalence Class ও State Machine Invariant-এর মাধ্যমে ডুপ্লিকেট চার্জ আটকায়?", "**Staff+:** Frame retries as idempotent transitions preserving ledger invariants.") }], checklist: [t("বেস কেস `<=` দিয়ে সুরক্ষিত।", "Base case covers boundary inputs."), t("বড় সেটে $O(1)$ lookup।", "Set lookups replace nested scans.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Safe Loop Invariant", "Mini Challenge: Binary Search Invariant"), prompt: t("একটি sorted অ্যারেতে `target` খুঁজতে `lo, hi` ইনভ্যারিয়েন্ট লিখে অফ-বাই-ওয়ান-মুক্ত কোড বানাও।", "Write an invariant-driven binary search using `lo <= hi` and overflow-safe `mid`."), hint: t("`mid = lo + Math.floor((hi - lo) / 2)`।", "Use `lo + (hi - lo) / 2`."), lang: "typescript", sampleSolution: `while (lo <= hi) { const mid = lo + ((hi - lo) >> 1); ... }` },
      nextBridge: { text: t("এরপর শিখো **Combinatorics, Pigeonhole Principle ও Recurrences** — হ্যাশ কলিশন ও ক্যাপাসিটি প্ল্যানিংয়ের আসল গণিত!", "Next: Combinatorics, Pigeonhole Principle & Recurrences!"), nextSlug: "math-combinatorics-pigeonhole-recurrences", nextTitle: t("Combinatorics & Pigeonhole", "Combinatorics & Pigeonhole") },
    },
  },

  // =========================================================================
  // 3. Combinatorics, Pigeonhole Principle & Solving Recurrences
  // =========================================================================
  {
    slug: "math-combinatorics-pigeonhole-recurrences",
    stageId: 13,
    order: 4003,
    codeMode: "polyglot-backend",
    title: t(
      "Combinatorics, Pigeonhole Principle ও Recurrences",
      "Combinatorics, Pigeonhole Principle & Recurrences",
    ),
    shortTitle: t("Combinatorics & Pigeonhole", "Combinatorics & Pigeonhole"),
    summary: t(
      "Permutation বনাম Combination, Birthday Paradox / Hash Collision (কেন ছোট ID ক্র্যাশ করে!), এবং Divide-and-Conquer রিকারেন্স সমাধান।",
      "Master permutations vs combinations, Pigeonhole & Birthday Paradox collisions, and recurrence relations behind algorithmic scaling.",
    ),
    readMinutes: 22,
    difficulty: "Intermediate",
    prerequisites: ["math-sets-relations-induction"],
    whyItMatters: t(
      "৬-অক্ষরের শর্ট-কোড বা ছোট ৩২-বিট হ্যাশ ID কবে সংঘর্ষ (collision) করবে? **Birthday Paradox** না জানলে তোমার ডেটাবেসে অচিরেই ডুপ্লিকেট ID তৈরি হয়ে ডেটা ওভাররাইট হবে!",
      "Without the Pigeonhole Principle and Birthday Paradox, engineers pick dangerously short IDs/hashes that collide far sooner than intuition expects.",
    ),
    mentalModel: {
      heading: t("কবুতর আর খাঁচা (Pigeonhole) + জোড়ার হিসাব (Birthday Paradox)", "Pigeons, Holes & Pair Counting"),
      paragraphs: [
        t(
          "**Pigeonhole Principle:** ১০টি কবুতরকে ৯টি খাঁচায় রাখলে অন্তত একটি খাঁচায় **২টি বা তার বেশি** কবুতর থাকবেই! তাই কোনো lossless compression অ্যালগরিদম *সব* ফাইল ছোট করতে পারে না।",
          "**Pigeonhole Principle:** If $n+1$ items map into $n$ buckets, a collision is mathematically guaranteed—which is why hash tables need collision handling and no compressor shrinks every file.",
        ),
        t(
          "**Birthday Paradox:** ৩৬৫ দিনের বছরে মাত্র **২৩ জন** মানুষ থাকলেই ৫০% সম্ভাবনা থাকে ২ জনের জন্মদিন এক হওয়ার! কারণ জোড়ার সংখ্যা $\\binom{23}{2} = 253$। একই কারণে $b$-বিট হ্যাশে ৫০% কলিশন আসে মাত্র $\\approx 2^{b/2}$ আইটেমে!",
          "**Birthday Bound:** Collisions scale with $\\sqrt{N}$, not $N$! A 32-bit hash hits ~50% collision probability around just **~77,000 items**.",
        ),
      ],
      analogy: t(
        "১০০% নিশ্চিন্তে কোনো ‘সব ফাইল ছোট করার ম্যাজিক জিপার’ বানানো অসম্ভব — কারণ কম সংখ্যক ছোট বিট-স্ট্রিং দিয়ে বেশি সংখ্যক বড় ফাইল আলাদা করা যায় না!",
        "No compressor can shrink *all* files by even 1 bit—there simply aren’t enough shorter bitstrings to go around.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি সার্ভিসে ইউনিক ট্রানজেকশন ID হিসেবে `CRC32` (32-bit = ৪.৩ বিলিয়ন মান) ব্যবহার করা হলো। কতগুলো ট্রানজেকশনে ৫০% সম্ভাবনা আছে যে **দুটি আলাদা অর্ডার একই ID পাবে**?",
        "A billing service uses a 32-bit hash (`~4.3B` possible values) as an order ID. Roughly how many orders until a 50% chance of collision?",
      ),
      answer: t(
        "৪ বিলিয়ন নয় — মাত্র **~৭৭,০০০ (77K) অর্ডারেই**! কারণ $\\sqrt{2^{32}} \\approx 65,536$ (সঠিক ফর্মুলা $1.177 \\sqrt{N}$)। এজন্যই UUIDv4/UUIDv7 (122+ random/time bits) ব্যবহার করতে হয়!",
        "Only **~77,000 orders** ($\\approx 1.177\\sqrt{2^{32}}$), NOT 2 billion! Always use UUIDv7/UUIDv4 or CSPRNG IDs.",
      ),
    },
    visualizerId: "consistent-hashing",
    visualizerIntro: t("বাকেটে কি-গুলো কীভাবে পড়ে ও কলিশন/ডিস্ট্রিবিউশন হয় দেখো।", "Visualize key distribution across buckets and hash ring partitions."),
    codeExample: {
      title: t("Exact nCr (No Factorial Overflow) & Birthday Risk", "Overflow-Safe nCr & Birthday Bound"),
      description: t("বড় ফ্যাক্টরিয়াল না বানিয়ে নিরাপদ `nCr` ও কলিশন সম্ভাবনা হিসাব।", "Iterative nCr without `n!` overflow plus collision probability."),
      python: {
        code: `import math

def ncr_safe(n: int, r: int) -> int:
    if r < 0 or r > n:
        return 0
    return math.comb(n, r)  # exact iterative integer math in Python 3.8+

def birthday_collision_prob(n_buckets: int, k_items: int) -> float:
    if k_items > n_buckets:
        return 1.0
    p_no_collision = 1.0
    for i in range(k_items):
        p_no_collision *= (n_buckets - i) / n_buckets
    return 1.0 - p_no_collision

print("C(50, 5) =", ncr_safe(50, 5))
print("23 people birthday collision:", round(birthday_collision_prob(365, 23), 4))`,
        note: t("Python-এ `math.comb(n, r)` কখনোই `n!` বানায় না — তাই `n = 1000`-এও দ্রুত ও সঠিক।", "`math.comb` computes exact binomial coefficients without exploding factorials."),
        runCmd: "python3 combinatorics.py",
      },
      go: {
        code: `func nCr(n, r uint64) uint64 {
    if r > n { return 0 }
    if r > n-r { r = n - r }
    res := uint64(1)
    for i := uint64(1); i <= r; i++ {
        res = res * (n - r + i) / i
    }
    return res
}`,
        note: t("সিমেট্রি `r = min(r, n - r)` ব্যবহার করলে অর্ধেক কাজ কমে যায়।", "Exploiting symmetry cuts iterations in half."),
        runCmd: "go run main.go",
      },
      typescript: {
        code: `// Approx collision probability: 1 - exp(-k*(k-1) / (2*N))
const approxCollision = (N: number, k: number) => 1 - Math.exp(-(k * (k - 1)) / (2 * N));
console.log("32-bit hash @ 77k items:", approxCollision(2 ** 32, 77_000).toFixed(3));`,
        note: t("বড় $N$-এর জন্য `exp(-k(k-1)/(2N))` হলো সবচেয়ে দ্রুত ও নির্ভুল অ্যাপ্রক্সিমেশন।", "Fast analytical estimate for hash/ID sizing."),
        runCmd: "npx tsx birthday.ts",
      },
    },
    keyTakeaways: [
      { title: t("Order matters = Permutation", "Permutation vs Combination"), detail: t("ক্রম গুরুত্বপূর্ণ হলে $P(n,r)$, না হলে $C(n,r)$।", "Divide by $r!$ when order does not matter.") },
      { title: t("Birthday Bound = $\\sqrt{N}$", "Square-root collision bound"), detail: t("কখনোই ৩২-বিট হ্যাশ ইউনিক ID হিসেবে ব্যবহার করবে না।", "Size random IDs to at least $2\\times$ the log2 of expected item count.") },
      { title: t("Recurrences = Algorithm Cost", "Master Theorem intuition"), detail: t("`T(n)=2T(n/2)+O(n)` → $O(n\\log n)$ (Merge Sort)।", "Halving with linear merge yields $O(n\\log n)$.") },
    ],
    tradeoffColumns: ["ID Format", "Collision Risk", "Best For"],
    tradeoffs: [
      { label: t("32-bit hash (CRC32)", "32-bit hash"), c: t("৭৭ হাজারেই ৫০% ঝুঁকি", "~77K items @ 50%"), rust: t("খুবই ছোট (4B)", "Tiny (4B)"), csharp: t("Checksum only", "Never unique IDs") },
      { label: t("UUIDv7 / 128-bit", "UUIDv7 (128-bit)"), c: t("কার্যত শূন্য", "Negligible"), rust: t("16B, DB-index friendly", "Sortable 16B"), csharp: t("Distributed Primary Keys", "Production IDs") },
    ],
    quiz: [
      { id: "math-l3-q1", question: t("৬৪-বিট র‍্যান্ডম ID ব্যবহার করলে ৫০% কলিশন ঝুঁকি মোটামুটি কত আইটেমে আসে?", "Roughly how many random 64-bit IDs reach a 50% collision chance?"), options: [t("$2^{64}$", "$2^{64}$"), t("$2^{32} \\approx 4.3$ বিলিয়ন", "$2^{32} \\approx 4.3\\text{ billion}$"), t("১০০০", "1,000"), t("কখনোই না", "Never")], correctIndex: 1, explanation: t("Birthday Paradox অনুযায়ী $2^{b/2} = 2^{64/2} = 2^{32}$ আইটেমেই ৫০% ঝুঁকি!", "Square-root bound halves the bit exponent.") },
      { id: "math-l3-q2", question: t("“কোনো ফাইল-কম্প্রেশন প্রোগ্রাম *প্রতিটি* সম্ভাব্য ফাইলকে অন্তত ১ বাইট ছোট করে!” — এটি কেন অসম্ভব?", "Why is a lossless compressor that shrinks EVERY file impossible?"), options: [t("CPU ধীর", "CPUs are slow"), t("Pigeonhole Principle: ছোট বিটস্ট্রিংয়ের সংখ্যা বড় ফাইলের চেয়ে কম", "Pigeonhole Principle: fewer short outputs than long inputs"), t("OS অনুমতি দেয় না", "OS forbids it"), t("RAM লাগে বেশি", "Too much RAM")], correctIndex: 1, explanation: t("ইনপুটের চেয়ে আউটপুট কম হলে অবশ্যই দুটি আলাদা ফাইল একই সংকুচিত ফাইলে পড়বে!", "Lossless mapping must be injective; fewer targets make shrinkage for all inputs impossible.") },
      { id: "math-l3-q3", question: t("`T(n) = 2T(n/2) + n` রিকারেন্সটির টাইম কমপ্লেক্সিটি কত?", "What is the solution to `T(n) = 2T(n/2) + O(n)`?"), options: [t("$O(n)$", "$O(n)$"), t("$O(n \\log n)$", "$O(n \\log n)$"), t("$O(n^2)$", "$O(n^2)$"), t("$O(2^n)$", "$O(2^n)$")], correctIndex: 1, explanation: t("প্রতিটি লেভেলে কাজ $n$, আর লেভেল সংখ্যা $\\log_2 n$ — মোট $O(n \\log n)$।", "Work $n$ per level times $\\log_2 n$ levels.") },
      { id: "math-l3-q4", question: t("`C(n, r)` বের করতে `factorial(n) / (factorial(r) * factorial(n - r))` লেখা কেন বিপজ্জনক?", "Why is computing `n! / (r!(n-r)!)` directly dangerous in C/JS/Go?"), options: [t("ভুল সূত্র", "Wrong formula"), t("মাত্র `n = 21` হলেই 64-bit integer overflow হয়ে যায়!", "64-bit integer overflows at just `n = 21`!"), t("সবসময় ০ দেয়", "Always returns 0"), t("কম্পাইল হয় না", "Does not compile")], correctIndex: 1, explanation: t("`21!` > `2^64 - 1`। তাই ধাপে ধাপে গুণ-ভাগ (`math.comb`) বা Pascal DP ব্যবহার করতে হয়।", "`21!` exceeds `uint64`; multiply and divide iteratively instead.") },
    ],
    furtherReading: [REF_CONCRETE_MATH, REF_MIT_6042],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি শব্দ:", "Terms:"), terms: [{ term: "Pigeonhole", meaning: t("$n+1$ জিনিস $n$ বাক্সে → কমপক্ষে ১ কলিশন।", "Guaranteed collision when items > buckets.") }, { term: "Birthday Bound", meaning: t("কলিশন আসে $\\sqrt{N}$-এ।", "50% collision near $\\sqrt{N}$.") }, { term: "Recurrence", meaning: t("নিজের ওপর নির্ভরশীল সমীকরণ।", "Function defined in terms of smaller inputs.") }] },
      naiveExample: { heading: t("Naive Bug: 6-Char Hex Short Code", "Naive Bug: Too-Short Promo Codes"), intro: t("মাত্র ৪,০০০ ইউজারেই ডুপ্লিকেট কোড!", "Collisions hit far earlier than expected."), lang: "python", code: `code = uuid.uuid4().hex[:6] # only 16^6 = 16.7M codes`, output: `50% collision at ~4,800 codes!`, whyItFailed: [t("Birthday Bound = $\\sqrt{16.7M} \\approx 4,096$!", "Short hex strings collide around ~4,800 rows.")] },
      microSteps: [
        { stepTitle: t("১. সাইজ হিসাব করো", "1. Size Your ID Space"), explain: t("সর্বোচ্চ প্রত্যাশিত আইটেমের বর্গের (square) চেয়ে বড় ID স্পেস নাও।", "Choose bit width $b > 2\\log_2(k) + 20$."), lang: "typescript", code: "const safeBits = Math.ceil(2 * Math.log2(expectedItems)) + 20;", output: "verified", breakdown: [t("নিরাপদ কলিশন মার্জিন", "Headroom for scale")] },
        { stepTitle: t("২. Unique Index রাখো", "2. Enforce DB Constraint"), explain: t("গাণিতিকভাবে সম্ভাবনা কম হলেও DB `UNIQUE` কনস্ট্রেইন্ট রাখো।", "Back probabilities with DB uniqueness."), lang: "sql", code: "CREATE UNIQUE INDEX idx_orders_code ON orders (code);", output: "verified", breakdown: [t("হার্ড গ্যারান্টি", "Zero silent overwrites")] },
      ],
      traps: [
        { title: t("Trap 1: Direct Factorial Overflow", "Factorial Overflow at n=21"), severity: "crash", lang: "go", incorrectCode: `return fact(n) / (fact(r) * fact(n-r))`, errorOutput: `uint64 overflow produces garbage for n >= 21`, correctCode: `// Use multiplicative loop dividing by i each step`, explanation: t("`21!` ৬৪-বিটে ধরে না।", "Compute iteratively with reduction.") },
        { title: t("Trap 2: Short Random Tokens", "Birthday Collision in 32-bit IDs"), severity: "security", lang: "python", incorrectCode: `token = secrets.token_hex(4) # 32 bits`, errorOutput: `Duplicate session token after ~77K logins!`, correctCode: `token = secrets.token_urlsafe(16) # 128 bits CSPRNG`, explanation: t("টোকেনে কমপক্ষে ১২৮-বিট এনট্রপি রাখো।", "Use at least 128 bits for tokens/IDs.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("ফলো-আপ:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Senior:** `UUIDv4` বনাম `UUIDv7` — PostgreSQL B-Tree ইনডেক্সে কোনটি ভালো এবং কেন? **Staff+:** ডিস্ট্রিবিউটেড URL শর্টেনারে (৭ অক্ষর Base62 = $62^7 \\approx 3.5\\times 10^{12}$) র‍্যান্ডম জেনারেশনের বদলে কাউন্টার-রেঞ্জ বা Snowflake কেন বেশি নিরাপদ?", "**Staff+:** Counter ranges eliminate collision retries and keep B-Tree appends sequential.") }], checklist: [t("ID সাইজে Birthday margin রাখা হয়েছে।", "ID space sized via Birthday bound."), t("DB UNIQUE index সক্রিয়।", "DB unique constraint enforced.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Collision Estimator", "Mini Challenge: Safe ID Sizer"), prompt: t("১ কোটি (`1e7`) ইউজারের জন্য 1-in-a-billion কলিশন মার্জিন রেখে ন্যূনতম কত বিটের র‍্যান্ডম ID লাগবে তা কোডে বের করো।", "Compute the minimum bit width for $10^7$ items with $<10^{-9}$ collision risk."), hint: t("Formula: $p \\approx k^2 / (2\\cdot 2^b)$।", "Solve $2^b \\approx k^2 / (2p)$."), lang: "python", sampleSolution: `import math; k, p = 1e7, 1e-9; print(math.ceil(math.log2(k*k/(2*p))))` },
      nextBridge: { text: t("এরপর শিখো **Number Theory ও Cryptography Math** — সাথে ক্রস-লিংক হিসেবে দেখো `dsa-math-recursion-divide-conquer`!", "Next: Number Theory & Crypto Foundations (paired with our DSA math lesson)!"), nextSlug: "math-number-theory-crypto-foundations", nextTitle: t("Number Theory & Crypto", "Number Theory & Crypto") },
    },
  },

  // =========================================================================
  // 4. Number Theory & Cryptography Foundations (cross-links DSA math)
  // =========================================================================
  {
    slug: "math-number-theory-crypto-foundations",
    stageId: 13,
    order: 4004,
    codeMode: "polyglot-backend",
    title: t(
      "Number Theory ও Cryptography Math (Modular, Totient & RSA)",
      "Number Theory & Cryptography Math (Modular, Totient & RSA)",
    ),
    shortTitle: t("Number Theory & Crypto", "Number Theory & Crypto"),
    summary: t(
      "মডুলার অ্যারিথমেটিকের নেগেটিভ রিমাইন্ডার বাগ (`-1 % 5`), Fermat’s Little Theorem, Euler’s Totient, এবং RSA কীভাবে কাজ করে (সাথে DSA `dsa-math-recursion-divide-conquer` ক্রস-লিংক)।",
      "Understand negative modulo traps (`-1 % 5`), Fermat’s Little Theorem, Euler’s Totient, and how RSA encryption relies on asymmetric hardness.",
    ),
    readMinutes: 22,
    difficulty: "Intermediate",
    prerequisites: ["math-combinatorics-pigeonhole-recurrences", "dsa-math-recursion-divide-conquer"],
    whyItMatters: t(
      "HTTPS/TLS, JWT সিগনেচার, হ্যাশিং ও রিং-বাফার — সবকিছুর মূলে রয়েছে **Modular Arithmetic** ও **Prime Numbers**। একটি ভুল `%` অপারেটর C/JS/Go-তে অ্যারে out-of-bounds ক্র্যাশ তৈরি করে!",
      "Every TLS handshake, JWT signature, and ring buffer rests on modular arithmetic and primes—and language-specific negative `%` behavior causes real crashes.",
    ),
    mentalModel: {
      heading: t("ঘড়ির কাঁটা (Clock Arithmetic) ও একমুখী তালা (RSA)", "Clock Arithmetic & One-Way Trapdoors"),
      paragraphs: [
        t(
          "**Modular Arithmetic:** ১২ ঘণ্টার ঘড়িতে `10 + 5 = 3 (mod 12)`। কিন্তু **ট্র্যাপ:** Python-এ `(-1) % 5 == 4`, কিন্তু JavaScript, Go, C, Rust-এ `(-1) % 5 == -1`!",
          "**Modulo Trap:** Python returns non-negative remainders (`(-1)%5 == 4`), while C/Go/JS/Rust compute truncated remainder (`(-1)%5 == -1`)—breaking ring buffers!",
        ),
        t(
          "**One-Way Function (RSA):** দুটি বড় প্রাইম `p` ও `q` গুণ করা খুব সহজ (`n = p * q`), কিন্তু শুধু `n` দেখে আবার `p` ও `q` বের করা (Factorization) অতি-কঠিন! এই অসাম্যই ইন্টারনেটকে নিরাপদ রাখে।",
          "**RSA Intuition:** Multiplying two large primes takes microseconds; factoring their product $n = p\\cdot q$ is computationally infeasible. Euler's totient $\\phi(n)=(p-1)(q-1)$ creates the trapdoor.",
        ),
      ],
      analogy: t(
        "রঙ মেশানো সহজ (হলুদ + নীল = সবুজ), কিন্তু সবুজ রঙ থেকে আবার আলাদা করে ঠিক আগের হলুদ ও নীল বের করা প্রায় অসম্ভব — ক্রিপ্টোগ্রাফিক ট্র্যাপডোর ফাংশনও ঠিক এমন!",
        "Mixing two paint colors takes seconds; un-mixing them back into the exact originals is brutally hard.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি সার্কুলার বাফারে (size `5`) বর্তমান ইনডেক্স `i = 0`। আগের ঘরে যেতে লিখলে `prev = (i - 1) % 5`। **Go / JavaScript / C++-এ** `buf[prev]` কী করবে?",
        "In a ring buffer of size `5` at index `0`, you write `prev = (i - 1) % 5`. What happens in **JS / Go / C++** when indexing `buf[prev]`?",
      ),
      answer: t(
        "**ক্র্যাশ / `undefined`!** কারণ `(-1) % 5` = **`-1`**, `4` নয়! সঠিক সর্বজনীন সূত্র: **`((i - 1) % n + n) % n`**!",
        "**Negative index bug!** `(-1) % 5` evaluates to `-1` in C/JS/Go! Always wrap with `((i - 1) % n + n) % n`.",
      ),
    },
    visualizerId: "tcp-tls",
    visualizerIntro: t("HTTPS/TLS হ্যান্ডশেকে পাবলিক-কি ম্যাথ কীভাবে নিরাপদ চ্যানেল বানায় দেখো।", "See how asymmetric math secures the TLS handshake."),
    codeExample: {
      title: t("Safe Modulo, Modular Exp & Mini-RSA Demo", "Safe Modulo & Toy RSA"),
      description: t("ভাষা-নিরপেক্ষ wrap-around এবং `pow(m, e, n)` ফাস্ট এনক্রিপশন।", "Safe ring-buffer modulo and toy RSA round-trip (educational only)."),
      python: {
        code: `# Educational toy RSA (NEVER use small primes in production!)
p, q = 61, 53
n = p * q                    # 3233
phi = (p - 1) * (q - 1)      # 3120
e = 17
d = pow(e, -1, phi)          # modular inverse: 2753

msg = 42
cipher = pow(msg, e, n)      # encrypt: m^e mod n
plain = pow(cipher, d, n)    # decrypt: c^d mod n
print(f"msg={msg} cipher={cipher} plain={plain}")`,
        note: t("বাস্তবে `pow(m, e, n)` ছাড়া `(m ** e) % n` লিখলে মেমরি শেষ হয়ে প্রসেস ক্র্যাশ করবে!", "Always use modular exponentiation `pow(m, e, n)`—never compute `m ** e` first."),
        runCmd: "python3 rsa_demo.py",
      },
      go: {
        code: `func safeMod(a, n int) int {
    return ((a % n) + n) % n
}`,
        note: t("Go/C/JS-এ রিং বাফারে সবসময় `safeMod` ব্যবহার করো।", "Always normalize negative remainders in Go/C/JS."),
        runCmd: "go run main.go",
      },
      typescript: {
        code: `const safeMod = (a: number, n: number) => ((a % n) + n) % n;
console.log("safeMod(-1, 5) =", safeMod(-1, 5)); // 4`,
        note: t("এটি `i = 0` থেকে পেছনে গেলে নিরাপদে `4` দেয়।", "Safely wraps `-1` to `4`."),
        runCmd: "npx tsx safemod.ts",
      },
    },
    keyTakeaways: [
      { title: t("`((a % n) + n) % n`", "Universal safe modulo"), detail: t("C/Go/JS-এ নেগেটিভ ইনডেক্স বাগ চিরতরে দূর করে।", "Eliminates negative remainder crashes.") },
      { title: t("Modular Exponentiation", "Fast `pow(b, e, m)`"), detail: t("কখনোই `b**e` আগে হিসাব করে তারপর `% m` নেবে না।", "Reduce modulo `m` at every squaring step.") },
      { title: t("Cross-link: DSA Math", "Pair with DSA Math"), detail: t("Extended GCD ও nCr-এর জন্য `dsa-math-recursion-divide-conquer` দেখো।", "See `dsa-math-recursion-divide-conquer` for GCD & primes.") },
    ],
    tradeoffColumns: ["Crypto Scheme", "Key Size", "Best For"],
    tradeoffs: [
      { label: t("RSA-2048/4096", "RSA"), c: t("বড় কি (2048+ bits)", "Large keys"), rust: t("ধীর", "Slower handshake"), csharp: t("Legacy PKI / Certs", "Compatibility") },
      { label: t("ECC (Ed25519 / X25519)", "Elliptic Curve (ECC)"), c: t("ছোট কি (256 bits)", "Tiny keys"), rust: t("অনেক দ্রুত", "Fast & modern"), csharp: t("TLS 1.3, SSH, JWT", "Modern default") },
    ],
    quiz: [
      { id: "math-l4-q1", question: t("JavaScript ও Go-তে `(-3) % 5` এর মান কত?", "What is `(-3) % 5` in JavaScript and Go?"), options: [t("`2`", "`2`"), t("`-3`", "`-3`"), t("`3`", "`3`"), t("`0`", "`0`")], correctIndex: 1, explanation: t("Python-এ `2`, কিন্তু C/Go/JS/Rust-এ truncated remainder `-3` হয়।", "Use `((a % n) + n) % n` for non-negative wrap-around.") },
      { id: "math-l4-q2", question: t("কেন কখনোই ‘নিজের বানানো’ RSA/crypto অ্যালগরিদম প্রোডাকশনে ব্যবহার করা উচিত নয়?", "Why must you never roll your own RSA in production?"), options: [t("ম্যাথ ভুল", "Math is wrong"), t("Padding oracle, timing side-channel ও weak prime জেনারেশন বাগ!", "Padding attacks, timing side channels & weak PRNG primes"), t("ধীর নেটওয়ার্ক", "Slow network"), t("HTTP ব্লক করে", "Blocked by HTTP")], correctIndex: 1, explanation: t("সর্বদা স্ট্যান্ডার্ড লাইব্রেরি (OpenSSL, libsodium, .NET Crypto) ব্যবহার করো।", "Always rely on audited crypto libraries and constant-time primitives.") },
      { id: "math-l4-q3", question: t("`pow(base, exp, mod)` লিখলে মেমরি কেন ওভারফ্লো হয় না?", "Why does `pow(base, exp, mod)` stay tiny in memory?"), options: [t("সব সংখ্যা float-এ রাখে", "Converts to floats"), t("প্রতিটি স্কয়ারিং ধাপে `% mod` করে মান ছোট রাখে", "Applies `% mod` at every binary-exponentiation step"), t("ডিস্কে সেভ করে", "Spills to disk"), t("অর্ধেক বিট ফেলে দেয়", "Drops half the bits")], correctIndex: 1, explanation: t("$(a \\cdot b) \\bmod m = ((a \\bmod m)(b \\bmod m)) \\bmod m$ প্রোপার্টিই মূল রহস্য।", "Modular reduction keeps intermediates bounded by `mod²`.") },
      { id: "math-l4-q4", question: t("RSA-তে প্রাইভেট কি `d` বের করতে কোন গাণিতিক মানটি জানা জরুরি?", "Which secret value is required to compute the RSA private exponent `d`?"), options: [t("শুধু `n`", "Only `n`"), t("Euler’s Totient `φ(n) = (p - 1)(q - 1)`", "Euler’s Totient `φ(n) = (p - 1)(q - 1)`"), t("শুধু `e`", "Only `e`"), t("HTTP status code", "HTTP status")], correctIndex: 1, explanation: t("`d ≡ e⁻¹ (mod φ(n))` — তাই `p` ও `q` গোপন রাখা বাধ্যতামূলক।", "Computing the modular inverse of `e` requires `φ(n)`.") },
    ],
    furtherReading: [REF_CLARK_NT, REF_MIT_6042],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("মূল শব্দ:", "Terms:"), terms: [{ term: "Coprime", meaning: t("যাদের `gcd(a, b) = 1`।", "Two integers sharing no factor > 1.") }, { term: "Totient `φ(n)`", meaning: t("`1..n`-এর মধ্যে `n`-এর সাথে coprime সংখ্যার সংখ্যা।", "Count of integers in `1..n` coprime to `n`.") }, { term: "Modular Inverse", meaning: t("এমন `x` যাতে `a·x ≡ 1 (mod m)`।", "Multiplicative inverse modulo `m`.") }] },
      naiveExample: { heading: t("Naive Bug: `(m ** e) % n`", "Naive Bug: Computing Full Power First"), intro: t("মাঝারি `e`-তেই প্রসেস হ্যাং/OOM!", "Memory blows up instantly."), lang: "python", code: `cipher = (12345 ** 65537) % 999983 # HUGE intermediate integer!`, output: `Consumes hundreds of MB / hangs CPU`, whyItFailed: [t("মড করার আগেই লক্ষ অঙ্কের সংখ্যা তৈরি হয়!", "Creates a gigantic unreduced integer before taking modulo.")] },
      microSteps: [
        { stepTitle: t("১. Binary Exponentiation", "1. Reduce Inside Loop"), explain: t("প্রতিটি গুণের পরে `% mod` দাও।", "Apply `% mod` every multiplication."), lang: "python", code: "res = (res * base) % mod", output: "verified", breakdown: [t("$O(\\log e)$ স্পিড", "Bounded memory")] },
        { stepTitle: t("২. Safe Wrap-Around", "2. Normalize Negatives"), explain: t("রিং বাফারে `((i-1)%n+n)%n`।", "Safe across C/JS/Go/Rust."), lang: "go", code: "idx = ((idx - 1) % cap + cap) % cap", output: "verified", breakdown: [t("No negative index", "Crash-proof")] },
      ],
      traps: [
        { title: t("Trap 1: Negative Modulo Index", "Negative `%` in JS/Go/C"), severity: "crash", lang: "typescript", incorrectCode: `const prev = (0 - 1) % 5; // -1 -> undefined!`, errorOutput: `Cannot read properties of undefined`, correctCode: `const prev = ((0 - 1) % 5 + 5) % 5; // 4`, explanation: t("সর্বদা `+ n) % n` যোগ করো।", "Normalize truncated remainder.") },
        { title: t("Trap 2: Reusing Nonce / Weak Random", "Non-CSPRNG Keys"), severity: "security", lang: "python", incorrectCode: `import random; prime_seed = random.randint(1, 10**6)`, errorOutput: `Predictable keys broken trivially!`, correctCode: `import secrets; token = secrets.token_bytes(32)`, explanation: t("সিকিউরিটিতে `random` নয়, OS CSPRNG (`secrets`) ব্যবহার করো।", "Never use Mersenne Twister for cryptography.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("ফলো-আপ:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Senior:** TLS 1.3-এ কেন RSA কি-এক্সচেঞ্জ বাদ দিয়ে Ephemeral ECDHE (`X25519`) ব্যবহার করা হয়? (উত্তর: Perfect Forward Secrecy!) **Staff+:** পোস্ট-কোয়ান্টাম ক্রিপ্টোগ্রাফিতে (ML-KEM / Kyber) Shor’s algorithm কীভাবে RSA ও ECC ভাঙে?", "**Staff+:** Shor's algorithm breaks factoring/discrete-log; migrate key exchange toward hybrid ML-KEM.") }], checklist: [t("CSPRNG ব্যবহৃত।", "CSPRNG used for secrets."), t("কোনো custom crypto নেই।", "Standard audited crypto libs only.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: ModPow From Scratch", "Mini Challenge: Iterative ModPow"), prompt: t("কোনো বিল্ট-ইন `pow(a,b,m)` ছাড়া $O(\\log b)$ সময়ে `modPow(base, exp, mod)` লেখো।", "Implement iterative binary exponentiation `modPow` in $O(\\log \\text{exp})$."), hint: t("`if (exp & 1) res = (res * base) % mod; base = (base * base) % mod; exp >>= 1;`", "Loop while `exp > 0`."), lang: "typescript", sampleSolution: `while (exp > 0n) { if (exp & 1n) res = (res * base) % mod; base = (base * base) % mod; exp >>= 1n; }` },
      nextBridge: { text: t("এরপর প্রবেশ করো **Linear Algebra (Vectors, Matrices & Cosine Similarity)**-তে — যা AI Embeddings ও 3D Graphics-এর প্রাণ!", "Next: Linear Algebra — Vectors, Dot Products & Transformations!"), nextSlug: "math-vectors-matrices-transformations", nextTitle: t("Vectors & Matrices", "Vectors & Matrices") },
    },
  },
];
