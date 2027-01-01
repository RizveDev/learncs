import type { BiText, LessonData, ReadingRef } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

const REF_3B1B: ReadingRef = {
  title: "3Blue1Brown — Essence of Linear Algebra, Calculus & Neural Networks",
  author: "Grant Sanderson",
  section: t("Visual geometric intuition", "Visual geometric intuition"),
  isFree: true,
  url: "https://www.3blue1brown.com",
};

const REF_MIT_6042: ReadingRef = {
  title: "MIT 6.042J — Mathematics for Computer Science",
  author: "Lehman, Leighton & Meyer (MIT OCW)",
  section: t("Proofs, Induction, Counting & Discrete Probability", "Proofs, Induction, Counting & Discrete Probability"),
  isFree: true,
  url: "https://ocw.mit.edu/",
};

const REF_MIT_1806: ReadingRef = {
  title: "MIT 18.06 — Linear Algebra",
  author: "Gilbert Strang (MIT OCW)",
  section: t("Vector spaces, Eigenvalues & SVD", "Vector spaces, Eigenvalues & SVD"),
  isFree: true,
  url: "https://ocw.mit.edu/",
};

const REF_MML_BOOK: ReadingRef = {
  title: "Mathematics for Machine Learning",
  author: "Deisenroth, Faisal & Ong",
  section: t("Linear Algebra, Matrix Calculus, Probability & PCA", "Linear Algebra, Matrix Calculus, Probability & PCA"),
  isFree: true,
  url: "https://mml-book.github.io/book/mml-book.pdf",
};

const REF_BISHOP: ReadingRef = {
  title: "Pattern Recognition and Machine Learning (PRML)",
  author: "Christopher M. Bishop",
  section: t("Ch 1 (Probability & Entropy), Ch 2 (Distributions)", "Ch 1 (Probability & Entropy), Ch 2 (Distributions)"),
  isFree: false,
};

const REF_GOLDBERG: ReadingRef = {
  title: "What Every Computer Scientist Should Know About Floating-Point Arithmetic",
  author: "David Goldberg (Oracle / ACM)",
  section: t("IEEE-754 Rounding, ULP & Cancellation", "IEEE-754 Rounding, ULP & Cancellation"),
  isFree: true,
  url: "https://docs.oracle.com/cd/E19957-01/806-3568/ncg_goldberg.html",
};

const REF_SRE_BOOK: ReadingRef = {
  title: "Google Site Reliability Engineering (SRE) Book",
  author: "Beyer, Jones, Petoff & Murphy",
  section: t("Service Level Objectives & Error Budgets", "Service Level Objectives & Error Budgets"),
  isFree: true,
  url: "https://sre.google/sre-book/table-of-contents/",
};

export const MATH_PART2_LESSONS: LessonData[] = [
  // =========================================================================
  // 5. Linear Algebra: Vectors, Dot Product, Cosine Similarity & Matrices
  // =========================================================================
  {
    slug: "math-vectors-matrices-transformations",
    stageId: 13,
    order: 4005,
    codeMode: "polyglot-backend",
    title: t(
      "Vectors, Dot Product, Cosine Similarity ও Matrix Transformations",
      "Vectors, Dot Product, Cosine Similarity & Matrix Transformations",
    ),
    shortTitle: t("Vectors & Matrices", "Vectors & Matrices"),
    summary: t(
      "ম্যাট্রিক্স মানে সংখ্যার ছক নয় — স্পেসকে ঘোরানো/প্রসারিত করার যন্ত্র! সাথে AI Embeddings ও RAG সার্চে ব্যবহৃত Cosine Similarity ও zero-vector division ট্র্যাপ।",
      "See matrices as geometric transformations of space and master dot products & cosine similarity powering RAG and vector databases.",
    ),
    readMinutes: 24,
    difficulty: "Intermediate",
    prerequisites: ["math-sets-relations-induction"],
    whyItMatters: t(
      "প্রতিটি LLM, RAG সার্চ, ইমেজ প্রসেসিং ও 3D গেম ইঞ্জিন ভেতরে **ভেক্টর আর ম্যাট্রিক্স গুণ** চালায়। ডাইমেনশন মিল না থাকা বা zero-norm ভেক্টর দিয়ে ভাগ করলে AI অ্যাপ মুহূর্তেই `NaN` হয়ে ক্র্যাশ করে!",
      "Every embedding search, neural layer, and 3D shader runs on dot products and matrix transforms. Dimension mismatches and zero-norm division cause silent `NaN` outages.",
    ),
    mentalModel: {
      heading: t("দিকের মিল (Cosine Similarity) বনাম দূরত্ব (Euclidean Distance)", "Angle Alignment vs Straight-Line Distance"),
      paragraphs: [
        t(
          "**Dot Product (`a · b`):** দুটি ভেক্টর একই দিকে গেলে ধনাত্মক ও বড়; লম্ব (orthogonal) হলে `0`; বিপরীত দিকে গেলে ঋণাত্মক।",
          "**Dot Product:** Measures directional alignment scaled by magnitudes: $a\\cdot b = \\|a\\|\\|b\\|\\cos\\theta$.",
        ),
        t(
          "**Cosine Similarity:** ডট প্রোডাক্টকে দুটির দৈর্ঘ্য দিয়ে ভাগ করে **দৈর্ঘ্য নিরপেক্ষ** কোণের মিল বের করে (`-1` থেকে `+1`)। তাই বড় ডকুমেন্ট ও ছোট প্রশ্নের অর্থ মিলতে Cosine Similarity দারুণ কাজ করে!",
          "**Cosine Similarity:** Normalizes out magnitude, measuring pure semantic direction between $[-1, 1]$—ideal for RAG embeddings.",
        ),
        t(
          "**Matrix Multiplication (`AB`):** আগে `B` ট্রান্সফর্মেশন চালাও, তারপর `A`। তাই সাধারণত **`AB ≠ BA`** (ক্রম গুরুত্বপূর্ণ!)।",
          "**Matrix Product (`AB`):** Function composition—apply `B` first, then `A`. Thus `AB ≠ BA` in general.",
        ),
      ],
      analogy: t(
        "একটি বড় ম্যাপ ও একটি ছোট ম্যাপে উত্তর দিকের তীর দুটির দৈর্ঘ্য আলাদা হলেও **কোণ (direction) একই (`cosine = 1.0`)**!",
        "A giant compass needle and a pocket compass needle point north with `cosine = 1.0` regardless of length.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি RAG অ্যাপে খালি স্ট্রিং `\"\"` থেকে পাওয়া zero-vector `[0, 0, 0]`-এর সাথে ডকুমেন্ট ভেক্টরের `cosine_similarity` বের করলে কী হবে?",
        "Your RAG endpoint computes `dot(a, b) / (norm(a) * norm(b))` for an empty query producing `[0, 0, 0]`. What happens to the ranking?",
      ),
      answer: t(
        "**`0 / 0 = NaN`!** পুরো সার্চ রেজাল্টের সর্টিং নষ্ট হয়ে যায়! সবসময় ডিনোমিনেটরে **`eps = 1e-12`** অথবা `norm == 0` গার্ড দাও!",
        "**`NaN` poisons the sort!** Always guard with `if denom == 0: return 0.0` (or add `1e-12` epsilon).",
      ),
    },
    visualizerId: "geo-prob-scale",
    visualizerIntro: t("স্কেল ও ডাইমেনশন কীভাবে ডেটা রিপ্রেজেন্টেশন বদলে দেয় দেখো।", "Explore vector/numeric scale and transformation intuition."),
    codeExample: {
      title: t("Safe Cosine Similarity & Matrix Multiply", "Safe Cosine Similarity (No NaN)"),
      description: t("RAG/Vector Search-এর জন্য জিরো-ভেক্টর সেফ ফাংশন।", "Zero-norm guarded cosine similarity across Python/Go/TS."),
      python: {
        code: `import math

def cosine_similarity(a: list[float], b: list[float]) -> float:
    if len(a) != len(b):
        raise ValueError(f"Dimension mismatch: {len(a)} != {len(b)}")
    dot = sum(x * y for x, y in zip(a, b))
    na = math.sqrt(sum(x * x for x in a))
    nb = math.sqrt(sum(y * y for y in b))
    if na == 0.0 or nb == 0.0:
        return 0.0
    return dot / (na * nb)

print(round(cosine_similarity([1, 2, 3], [2, 4, 6]), 4))  # 1.0 (same direction!)`,
        note: t("প্রি-নরমালাইজড (unit-length) ভেক্টরে `cosine == dot product`, যা অনেক দ্রুত!", "Unit-normalized embeddings let pgvector/FAISS use fast dot products."),
        runCmd: "python3 cosine.py",
      },
      go: {
        code: `func cosine(a, b []float64) float64 {
    var dot, na, nb float64
    for i := range a {
        dot += a[i] * b[i]
        na += a[i] * a[i]
        nb += b[i] * b[i]
    }
    if na == 0 || nb == 0 { return 0 }
    return dot / (math.Sqrt(na) * math.Sqrt(nb))
}`,
        note: t("একই লুপে তিনটি মান হিসাব করায় cache locality দারুণ থাকে।", "Single pass keeps vectors hot in CPU L1 cache."),
        runCmd: "go run main.go",
      },
      typescript: {
        code: `function cosine(a: number[], b: number[]): number {
  let dot = 0, na = 0, nb = 0;
  for (let i = 0; i < a.length; i++) { dot += a[i] * b[i]; na += a[i] ** 2; nb += b[i] ** 2; }
  return na === 0 || nb === 0 ? 0 : dot / (Math.sqrt(na) * Math.sqrt(nb));
}`,
        note: t("ডাইমেনশন ম্যাচ চেক করতে ভুলবে না!", "Validate equal vector dimensions at the API boundary."),
        runCmd: "npx tsx cosine.ts",
      },
    },
    keyTakeaways: [
      { title: t("`AB ≠ BA`", "Non-commutative matrices"), detail: t("Rotation তারপর Scale ≠ Scale তারপর Rotation।", "Matrix order defines transform composition.") },
      { title: t("Zero-norm = `NaN`", "Guard division by zero"), detail: t("Cosine similarity-তে সবসময় `norm == 0` চেক করো।", "Prevent NaN poisoning in vector ranking.") },
      { title: t("Shape `(m×k)·(k×n) → (m×n)`", "Inner dimensions must match"), detail: t("মডেল লোডের আগেই শেপ অ্যাসার্ট করো।", "Assert shapes explicitly before multiply.") },
    ],
    tradeoffColumns: ["Metric", "Magnitude Sensitive?", "Best For"],
    tradeoffs: [
      { label: t("Cosine Similarity", "Cosine"), c: t("না (দিক দেখে)", "No (angle only)"), rust: t("ধীর যদি normalize না থাকে", "Extra sqrt if unnormalized"), csharp: t("Text / RAG Embeddings", "Semantic search") },
      { label: t("Dot Product (IP)", "Dot Product"), c: t("হ্যাঁ", "Yes"), rust: t("সবচেয়ে দ্রুত", "Fastest (SIMD)"), csharp: t("Unit-normalized vectors", "Normalized ANN") },
    ],
    quiz: [
      { id: "math-l5-q1", question: t("ম্যাট্রিক্স `A` এর শেপ `(4, 3)` ও `B` এর শেপ `(3, 5)` হলে `A @ B` এর শেপ কত?", "If `A` is `(4, 3)` and `B` is `(3, 5)`, what is the shape of `A @ B`?"), options: [t("`(3, 3)`", "`(3, 3)`"), t("`(4, 5)`", "`(4, 5)`"), t("`(5, 4)`", "`(5, 4)`"), t("অবৈধ গুণ", "Invalid")], correctIndex: 1, explanation: t("ভেতরের ডাইমেনশন `(3 == 3)` মিলে গেলে বাইরের ডাইমেনশন `(4, 5)` থাকে।", "Inner dimensions cancel; outer dimensions give `(4, 5)`.") },
      { id: "math-l5-q2", question: t("দুটি ভেক্টরের `dot product == 0` (এবং কেউ zero-vector নয়) হলে তাদের মধ্যবর্তী কোণ কত?", "Two non-zero vectors have `dot(a, b) == 0`. What is the angle between them?"), options: [t("`0°`", "`0°`"), t("`45°`", "`45°`"), t("`90°` (Orthogonal / লম্ব)", "`90°` (Orthogonal)"), t("`180°`", "`180°`")], correctIndex: 2, explanation: t("`cos(90°) = 0` — তাই তারা একে অপরের ওপর সম্পূর্ণ লম্ব বা স্বাধীন।", "Orthogonal vectors share zero directional projection.") },
      { id: "math-l5-q3", question: t("`v = [1, 2, 3]` এবং `w = [10, 20, 30]` এর `Cosine Similarity` কত?", "What is the cosine similarity between `[1, 2, 3]` and `[10, 20, 30]`?"), options: [t("`0.1`", "`0.1`"), t("`1.0`", "`1.0`"), t("`10.0`", "`10.0`"), t("`140.0`", "`140.0`")], correctIndex: 1, explanation: t("দুটোই একই দিকে নির্দেশ করছে (দৈর্ঘ্য ১০ গুণ হলেও কোণ `0°`)!", "Parallel positive vectors always yield `cosine = 1.0`.") },
      { id: "math-l5-q4", question: t("3D/AI ম্যাট্রিক্স গুণে সাধারণত `A @ B` ও `B @ A` কি সমান?", "Is matrix multiplication commutative (`AB == BA`) in general?"), options: [t("হ্যাঁ, সবসময়", "Yes, always"), t("না (`AB ≠ BA`)", "No, order matters"), t("শুধু বর্গ ম্যাট্রিক্সে সমান", "Always for square matrices"), t("শুধু integer-এ", "Only for ints")], correctIndex: 1, explanation: t("আগে Rotate করে Shift করা ≠ আগে Shift করে Rotate করা!", "Order determines which transform acts first.") },
    ],
    furtherReading: [REF_3B1B, REF_MIT_1806, REF_MML_BOOK],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি শব্দ:", "Terms:"), terms: [{ term: "Norm `||v||`", meaning: t("ভেক্টরের দৈর্ঘ্য (`√Σvᵢ²`)।", "Euclidean length of a vector.") }, { term: "Orthogonal", meaning: t("`90°` লম্ব (`dot = 0`)।", "Perpendicular vectors.") }, { term: "Embedding", meaning: t("শব্দ/ছবির সংখ্যাত্মক ভেক্টর রূপ।", "Numeric vector representing meaning.") }] },
      naiveExample: { heading: t("Naive Bug: Unchecked Zero Vector", "Naive Bug: NaN Poisoning in Search"), intro: t("একটি খালি ইনপুট পুরো রেজাল্ট লিস্ট এলোমেলো করে দেয়।", "Empty query breaks sorting silently."), lang: "python", code: `score = dot(a, b) / (norm(a) * norm(b))`, output: `ZeroDivisionError / float('nan')`, whyItFailed: [t("ডিনোমিনেটর `0` চেক করা হয়নি।", "Missing zero-norm guard.")] },
      microSteps: [
        { stepTitle: t("১. Shape চেক করো", "1. Assert Shapes"), explain: t("ডট/ম্যাট্রিক্স গুণের আগে ডাইমেনশন ম্যাচ যাচাই করো।", "Fail fast on mismatch."), lang: "python", code: "assert len(a) == len(b)", output: "verified", breakdown: [t("Silent bug নেই", "Explicit error")] },
        { stepTitle: t("২. Pre-Normalize", "2. Store Unit Vectors"), explain: t("ইনডেক্স করার সময়ই ভেক্টরকে unit length করে রাখো।", "Compute norm once at write time."), lang: "python", code: "u = [x / norm(v) for x in v]", output: "verified", breakdown: [t("Query দ্রুত", "Dot == Cosine")] },
      ],
      traps: [
        { title: t("Trap 1: Comparing Unnormalized Dot Products", "Length Bias in Raw Dot Product"), severity: "perf", lang: "python", incorrectCode: `scores = [dot(query, doc) for doc in docs]`, errorOutput: `Long repetitive docs unfairly outrank exact short matches!`, correctCode: `scores = [cosine_similarity(query, doc) for doc in docs]`, explanation: t("লম্বা ডকুমেন্টের norm বড় হয় — তাই cosine বা normalized dot ব্যবহার করো।", "Normalize vectors to remove magnitude bias.") },
        { title: t("Trap 2: Floating-Point `1.0000000000000002`", "Cosine Out of Bounds Before `acos`"), severity: "crash", lang: "typescript", incorrectCode: `const angle = Math.acos(cosine(a, b)); // NaN when 1.0000000000000002!`, errorOutput: `Math.acos returns NaN`, correctCode: `const angle = Math.acos(Math.max(-1, Math.min(1, cosine(a, b))));`, explanation: t("`acos` করার আগে সবসময় `[-1, 1]`-এ clamp করো।", "Always clamp cosine to `[-1, 1]` before `acos`.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("ফলো-আপ:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Senior:** `pgvector` HNSW ইনডেক্সে `cosine` বনাম `inner product` (`<#>`)? **Staff+:** কোটি ভেক্টরের ক্ষেত্রে Exact Scan ($O(n\\cdot d)$) বনাম Approximate Nearest Neighbor (HNSW/IVF) ও quantization (PQ/SQ) এর recall-latency ট্রেড-অফ কী?", "**Staff+:** Combine unit-normalized vectors with HNSW/PQ for sub-20ms retrieval at scale.") }], checklist: [t("Zero-norm গার্ড আছে।", "Zero-norm guarded."), t("`acos` ইনপুট clamped।", "Clamped before `acos`.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Mini Semantic Search", "Mini Challenge: Top-K Cosine Search"), prompt: t("একটি query ও ৫টি document embedding থেকে Top-2 সবচেয়ে মিল থাকা ডকুমেন্ট বের করো (zero-vector সেফ)।", "Rank 5 docs by safe cosine similarity and return top 2 indices."), hint: t("Sort descending by `cosine_similarity`।", "Handle zero norm as `0.0`."), lang: "python", sampleSolution: `sorted(range(len(docs)), key=lambda i: cosine_similarity(q, docs[i]), reverse=True)[:2]` },
      nextBridge: { text: t("এরপর শিখো **Determinant, Eigenvalues, SVD ও PCA** — ডেটা কমপ্রেশন ও স্পেসের আসল ‘DNA’!", "Next: Determinants, Eigenvalues, SVD & PCA!"), nextSlug: "math-eigenvalues-svd-pca", nextTitle: t("Eigenvalues, SVD & PCA", "Eigenvalues, SVD & PCA") },
    },
  },

  // =========================================================================
  // 6. Determinants, Eigenvalues, Eigenvectors, SVD & PCA
  // =========================================================================
  {
    slug: "math-eigenvalues-svd-pca",
    stageId: 13,
    order: 4006,
    codeMode: "polyglot-backend",
    title: t(
      "Determinants, Eigenvalues, SVD ও PCA ডাইমেনশন কমানো",
      "Determinants, Eigenvalues, SVD & PCA Dimensionality Reduction",
    ),
    shortTitle: t("Eigenvalues, SVD & PCA", "Eigenvalues, SVD & PCA"),
    summary: t(
      "কোন ম্যাট্রিক্সের inverse আছে (`det ≠ 0`), Eigenvector কী, কীভাবে SVD রেকমেন্ডার সিস্টেম ও PCA দিয়ে ১০০০ কলামের ডেটাকে ২–১০টি মূল অক্ষে নামানো হয়।",
      "Understand invertibility via determinants, eigenvectors as invariant directions, and how SVD powers PCA, compression & recommender systems.",
    ),
    readMinutes: 24,
    difficulty: "Intermediate",
    prerequisites: ["math-vectors-matrices-transformations"],
    whyItMatters: t(
      "Singular matrix (`det = 0`) উল্টাতে গেলে রৈখিক সিস্টেম ও রিগ্রেশন ক্র্যাশ করে! আর SVD/PCA হলো ডেটা কমপ্রেশন, ইমেজ ডিনয়েজিং ও হাই-ডাইমেনশনাল AI ফিচার রিডাকশনের মূল ইঞ্জিন।",
      "Inverting a singular matrix (`det = 0`) crashes solvers. SVD and PCA unlock compression, denoising, and fast feature reduction across ML pipelines.",
    ),
    mentalModel: {
      heading: t("ঘূর্ণনের মাঝে স্থির অক্ষ (Eigenvector)", "The Axis That Doesn’t Rotate (Eigenvector)"),
      paragraphs: [
        t(
          "**Determinant:** একটি ট্রান্সফর্মেশন এরিয়া/ভলিউম কতগুণ বড় বা ছোট করে। যদি `det = 0` হয়, তবে পুরো স্পেস চ্যাপ্টা হয়ে গেছে — তাই আর উল্টানো (invert) যায় না!",
          "**Determinant:** Area/volume scaling factor. `det = 0` squashes space flat, destroying information (no inverse exists).",
        ),
        t(
          "**Eigenvector & Eigenvalue (`Av = λv`):** ম্যাট্রিক্স `A` দিয়ে গুণ করলেও যে ভেক্টরটি দিক বদলায় না, শুধু `λ` গুণ লম্বা বা খাটো হয় — সেটিই **Eigenvector**!",
          "**Eigenvectors:** Special directions unchanged in span under `A`, only scaled by eigenvalue `λ`.",
        ),
        t(
          "**SVD (`A = UΣVᵀ`) & PCA:** যেকোনো (অ-বর্গ!) ম্যাট্রিক্সকেও ৩টি সহজ ধাপে ভাঙা যায়: ঘোরানো (`Vᵀ`) → স্ট্রেচ (`Σ`) → ঘোরানো (`U`)। PCA সবচেয়ে বড় `Σ` (variance) রেখে বাকি অপ্রয়োজনীয় মাত্রা ছেঁটে ফেলে!",
          "**SVD & PCA:** Works on *any* rectangular matrix. PCA projects data onto top singular/eigen directions capturing maximum variance.",
        ),
      ],
      analogy: t(
        "একটি ৩ডি বোতলের সবচেয়ে পরিষ্কার ছায়া (shadow) ফেলতে হলে বোতলটিকে সঠিক কোণে ঘুরাতে হয় — PCA ঠিক সেই ‘সেরা ক্যামেরা অ্যাঙ্গেল’টিই গাণিতিকভাবে খুঁজে বের করে!",
        "PCA mathematically finds the best camera angle to cast a 2D shadow preserving the most detail of a 3D object.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি `2×2` ম্যাট্রিক্স `[[2, 4], [1, 2]]` এর দ্বিতীয় রো প্রথম রো-এর ঠিক অর্ধেক। এর `inverse` বের করার চেষ্টা করলে কী হবে?",
        "Matrix `[[2, 4], [1, 2]]` has linearly dependent rows. What happens when you call `np.linalg.inv(A)`?",
      ),
      answer: t(
        "**`LinAlgError: Singular matrix`!** কারণ `det = 2·2 - 4·1 = 0`! পুরো 2D প্লেনটি একটি সরলরেখায় চ্যাপ্টা হয়ে গেছে — তাই উল্টানো অসম্ভব। বাস্তবে `solve` বা `pinv`/SVD ব্যবহার করো!",
        "**Singular matrix crash!** `det = 0` collapses 2D space to a line. Use ridge regularization (`A + λI`) or pseudoinverse (`SVD`).",
      ),
    },
    visualizerId: "geo-prob-scale",
    visualizerIntro: t("বড় মাত্রার ডেটা কমপ্যাক্ট করতে ডাইমেনশন/স্কেল প্রোজেকশন দেখো।", "Visualize dimensionality compression and scale effects."),
    codeExample: {
      title: t("Determinant Check & Regularized Solve (Python)", "2×2 Determinant & Eigen Intuition"),
      description: t("সিঙ্গুলার ম্যাট্রিক্স শনাক্ত ও নিরাপদ Ridge regularization।", "Checking `det` before inversion and Ridge stabilization."),
      python: {
        code: `def det_2x2(m: list[list[float]]) -> float:
    return m[0][0] * m[1][1] - m[0][1] * m[1][0]

def is_invertible(m: list[list[float]], eps: float = 1e-10) -> bool:
    return abs(det_2x2(m)) > eps

singular = [[2, 4], [1, 2]]
print("det:", det_2x2(singular), "invertible?", is_invertible(singular))`,
        note: t("কখনোই `det == 0` চেক করবে না — float rounding-এ `1e-16` আসে! সবসময় `abs(det) > eps` বা `condition number` দেখো।", "Check `abs(det) > eps` or matrix condition number rather than exact `== 0`."),
        runCmd: "python3 det_check.py",
      },
      go: {
        code: `func det2x2(a, b, c, d float64) float64 { return a*d - b*c }`,
        note: t("নিউমেরিক্যাল স্ট্যাবিলিটির জন্য সবসময় pivoting/SVD লাইব্রেরি (`gonum`) ব্যবহার করো।", "Use SVD/QR solvers in production numerical code."),
        runCmd: "go run main.go",
      },
      typescript: {
        code: `const det2x2 = ([[a, b], [c, d]]: number[][]) => a * d - b * c;
const invertible = (m: number[][], eps = 1e-10) => Math.abs(det2x2(m)) > eps;`,
        note: t("PCA-তে আগে ডেটা **mean-center** ও স্কেল না করলে বড় ইউনিটের কলাম সব variance খেয়ে নেয়!", "Always mean-center and standardize features before PCA."),
        runCmd: "npx tsx det.ts",
      },
    },
    keyTakeaways: [
      { title: t("`det = 0` → No Inverse", "Invertibility check"), detail: t("Collinear features রিগ্রেশনে `det ≈ 0` তৈরি করে।", "Use Ridge (`λI`) or SVD for near-singular matrices.") },
      { title: t("Mean-center before PCA", "Center & scale first"), detail: t("‘বেতন (টাকা)’ আর ‘বয়স (বছর)’ স্কেল না করলে PCA ভুল হবে।", "Unscaled units dominate variance falsely.") },
      { title: t("SVD works on ANY shape", "Universal matrix factorization"), detail: t("রেকমেন্ডার সিস্টেম ও LoRA ফাইন-টিউনিংয়ে SVD-ই ভিত্তি।", "LoRA updates weights using low-rank matrix factors.") },
    ],
    tradeoffColumns: ["Method", "Stability", "Best For"],
    tradeoffs: [
      { label: t("Explicit `inv(A) @ b`", "Explicit Inverse"), c: t("কম স্থিতিশীল ও ধীর", "Less stable, slower"), rust: t("Ill-conditioned matrix-এ ভুল", "Amplifies rounding error"), csharp: t("এড়িয়ে চলো", "Avoid") },
      { label: t("`solve(A, b)` / SVD", "LU / QR / SVD"), c: t("অনেক স্থিতিশীল", "High numerical stability"), rust: t("একটু বেশি কোড", "Lib needed"), csharp: t("Production ML / Solvers", "Default choice") },
    ],
    quiz: [
      { id: "math-l6-q1", question: t("`PCA` চালানোর আগে যদি ডেটা **mean-center** ও **standardize** না করো, কী হবে?", "What goes wrong if you skip standardization before PCA?"), options: [t("PCA দ্রুত চলে", "Faster PCA"), t("বড় সংখ্যার ইউনিট (যেমন salary = 100,000) অযথাই সব variance দখল করে নেয়", "High-magnitude units dominate principal components unfairly"), t("সব মান 0 হয়", "All values become 0"), t("কিছুই বদলায় না", "No difference")], correctIndex: 1, explanation: t("PCA স্কেল-সংবেদনশীল — তাই সব ফিচারকে একই স্কেলে (`z-score`) আনা জরুরি।", "Standardize features unless they share identical units.") },
      { id: "math-l6-q2", question: t("একটি `A` ম্যাট্রিক্সের জন্য `Av = λv` হলে `v` কে কী বলে?", "In `Av = λv` (`v ≠ 0`), what is `v` called?"), options: [t("Inverse", "Inverse"), t("Eigenvector", "Eigenvector"), t("Determinant", "Determinant"), t("Null Matrix", "Null Matrix")], correctIndex: 1, explanation: t("`v` এর দিক বদলায় না, শুধু `λ` গুণ স্কেল হয়।", "`v` preserves its span under transformation `A`.") },
      { id: "math-l6-q3", question: t("লিনিয়ার সমীকরণ `Ax = b` সমাধান করতে `inv(A) @ b` এর বদলে `solve(A, b)` কেন ভালো?", "Why prefer `solve(A, b)` over `inv(A) @ b`?"), options: [t("`inv` কাজ করে না", "`inv` never works"), t("`solve` কম ফ্লপ নেয় ও অনেক বেশি numerically stable", "Faster and dramatically more numerically stable"), t("মেমরি ১০ গুণ নেয়", "Uses 10x RAM"), t("শুধু `2×2`-তে কাজ করে", "Only 2×2")], correctIndex: 1, explanation: t("Explicit inverse রাউন্ডিং এরর বাড়িয়ে দেয়।", "Direct solvers avoid unnecessary inversion error.") },
      { id: "math-l6-q4", question: t("AI-তে **LoRA** (Low-Rank Adaptation) ফাইন-টিউনিং মূলত কোন গাণিতিক ধারণার ওপর দাঁড়িয়ে আছে?", "Which linear-algebra concept directly enables LoRA fine-tuning?"), options: [t("Modular arithmetic", "Modular arithmetic"), t("Low-rank matrix decomposition (`ΔW ≈ B · A`)", "Low-rank matrix factorization (`ΔW ≈ B · A`)"), t("Binary search", "Binary search"), t("Truth tables", "Truth tables")], correctIndex: 1, explanation: t("বিশাল ওয়েট ম্যাট্রিক্সের বদলে দুটি ছোট লো-র‍্যাঙ্ক ম্যাট্রিক্স ট্রেন করে মেমরি ৯০%+ কমানো হয়।", "Factoring weight updates into low-rank matrices slashes trainable parameters.") },
    ],
    furtherReading: [REF_MIT_1806, REF_3B1B, REF_MML_BOOK],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("মূল শব্দ:", "Terms:"), terms: [{ term: "Rank", meaning: t("ম্যাট্রিক্সের স্বাধীন কলাম/রো এর সংখ্যা।", "Number of linearly independent dimensions.") }, { term: "Singular", meaning: t("`det = 0`, inverse নেই।", "Non-invertible matrix.") }, { term: "Condition Number", meaning: t("ইনপুটের ছোট এরর আউটপুটে কতগুণ বাড়ে তার মাপ।", "Sensitivity of solver to rounding errors.") }] },
      naiveExample: { heading: t("Naive Bug: Unscaled PCA + `inv(A)`", "Naive Bug: Raw `np.linalg.inv`"), intro: t("ডুপ্লিকেট ফিচার থাকলেই `LinAlgError`!", "Crashes when two columns are correlated."), lang: "python", code: `w = np.linalg.inv(X.T @ X) @ X.T @ y`, output: `LinAlgError: Singular matrix (or huge garbage weights!)`, whyItFailed: [t("Collinear columns হলে `XᵀX` সিঙ্গুলার হয়ে যায়।", "Correlated features collapse determinant to ~0.")] },
      microSteps: [
        { stepTitle: t("১. ডেটা স্কেল করো", "1. Standardize"), explain: t("প্রতিটি কলামের গড় `0` ও std `1` করো।", "Center and scale features."), lang: "python", code: "X_std = (X - mean) / (std + 1e-8)", output: "verified", breakdown: [t("সমান ওজন", "Unit-free variance")] },
        { stepTitle: t("২. Ridge / SVD ব্যবহার করো", "2. Use Regularization / SVD"), explain: t("`λI` যোগ করলে ম্যাট্রিক্স সবসময় invertible থাকে।", "Stabilize ill-conditioned systems."), lang: "python", code: "w = np.linalg.solve(X.T @ X + 1e-3 * I, X.T @ y)", output: "verified", breakdown: [t("ক্র্যাশ-ফ্রি", "Numerically safe")] },
      ],
      traps: [
        { title: t("Trap 1: Exact `det == 0` Check", "Float Equality on Determinant"), severity: "crash", lang: "python", incorrectCode: `if det == 0: raise ValueError()`, errorOutput: `det = 1.1e-16 passes check, then solver explodes!`, correctCode: `if abs(det) < 1e-10: use_svd()`, explanation: t("সর্বদা tolerance `eps` বা `condition number` চেক করো।", "Never compare floats to exact zero.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("ফলো-আপ:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Senior:** PCA-তে ৯৫% variance রাখতে কয়টি কম্পোনেন্ট নেবে? **Staff+:** Sparse user-item ম্যাট্রিক্সে (Netflix/Spotify) পূর্ণ SVD না করে Truncated/Randomized SVD বা Alternating Least Squares কেন ব্যবহার করা হয়?", "**Staff+:** Exact SVD is $O(\\min(mn^2, m^2n))$; randomized truncated SVD scales linearly with nonzero entries.") }], checklist: [t("PCA-এর আগে standardization আছে।", "Features standardized."), t("`solve`/SVD ব্যবহৃত।", "Direct solver instead of `inv`.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: 2×2 Eigenvalue Finder", "Mini Challenge: 2×2 Eigenvalues"), prompt: t("একটি `2×2` ম্যাট্রিক্সের trace (`a+d`) ও determinant (`ad-bc`) থেকে দুটি eigenvalue বের করার ফাংশন লেখো।", "Compute the two eigenvalues of a `2×2` matrix via the quadratic formula on trace and determinant."), hint: t("$\\lambda = \\frac{\\text{tr} \\pm \\sqrt{\\text{tr}^2 - 4\\det}}{2}$।", "Handle negative discriminant as complex."), lang: "python", sampleSolution: `disc = tr*tr - 4*det; # roots (tr +/- sqrt(disc)) / 2` },
      nextBridge: { text: t("এরপর শিখো **Calculus, Partial Gradients, Chain Rule ও Backpropagation** — AI কীভাবে ‘শেখে’ তার মূল গণিত!", "Next: Calculus, Gradients & Backpropagation!"), nextSlug: "math-derivatives-chain-rule-backprop", nextTitle: t("Derivatives & Backprop", "Derivatives & Backprop") },
    },
  },

  // =========================================================================
  // 7. Derivatives, Partial Gradients, Chain Rule & Backpropagation
  // =========================================================================
  {
    slug: "math-derivatives-chain-rule-backprop",
    stageId: 13,
    order: 4007,
    codeMode: "polyglot-backend",
    title: t(
      "Derivatives, Partial Gradients, Chain Rule ও Backpropagation",
      "Derivatives, Partial Gradients, Chain Rule & Backpropagation",
    ),
    shortTitle: t("Derivatives & Backprop", "Derivatives & Backprop"),
    summary: t(
      "ঢাল (slope) মানেই ইনপুট একটু নাড়ালে আউটপুট কতটা নড়ে! Chain Rule কীভাবে হাজার লেয়ারের নিউরাল নেটওয়ার্কে প্রতিটি ওয়েটের দোষ (gradient) বের করে।",
      "Master derivatives as sensitivity, gradients as steepest-ascent vectors, and the chain rule driving backpropagation in PyTorch.",
    ),
    readMinutes: 24,
    difficulty: "Intermediate",
    prerequisites: ["math-vectors-matrices-transformations"],
    whyItMatters: t(
      "PyTorch/JAX-এ `loss.backward()` লিখলে ভেতরে ঠিক কী ঘটে? Chain Rule না বুঝলে **Vanishing/Exploding Gradient** বা `grad = None` বাগ ডিবাগ করা অসম্ভব!",
      "Understanding the chain rule lets you diagnose vanishing/exploding gradients, detached tensors, and broken loss functions with precision.",
    ),
    mentalModel: {
      heading: t("ঢালের দিক (Slope) ও রিলে-রেসের দায় ভাগ (Chain Rule)", "Sensitivity & Relay-Race Blame Assignment"),
      paragraphs: [
        t(
          "**Derivative (`df/dx`):** ইনপুট `x` খুব সামান্য (`0.001`) বাড়ালে আউটপুট কতগুণ বাড়ে বা কমে।",
          "**Derivative:** Instantaneous sensitivity—how much output nudges per tiny nudge in input.",
        ),
        t(
          "**Gradient (`∇L`):** অনেকগুলো ওয়েট থাকলে প্রতিটি ওয়েটের partial derivative একসাথে একটি ভেক্টর! এটি **সবচেয়ে খাঁড়া ওপরে ওঠার দিক** দেখায় — তাই লস কমাতে আমরা **`-∇L`** (উল্টো) দিকে যাই!",
          "**Gradient:** Vector of partial derivatives pointing steepest uphill; training steps in the negative direction `-∇L`.",
        ),
        t(
          "**Chain Rule (`dz/dx = dz/dy · dy/dx`):** একটি দীর্ঘ পাইপলাইনে শেষের এররকে পেছন দিকে প্রতিটি লেয়ারের লোকাল ঢাল দিয়ে গুণ করে পাঠানো — এটিই **Backpropagation**!",
          "**Chain Rule:** Multiply local slopes backward through the computational graph to assign blame to every parameter.",
        ),
      ],
      analogy: t(
        "রান্নায় লবণ বেশি হলে (Loss) আমরা পেছনে গিয়ে দেখি: রাঁধুনির ভুল × চামচের মাপ × প্যাকেটের নির্দেশনা — প্রতিটি ধাপের ‘কতটুকু প্রভাব’ ছিল গুণ করাই Chain Rule!",
        "When soup tastes too salty (loss), backpropagation traces blame backward through every step by multiplying local sensitivities.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি ১০-লেয়ারের নেটওয়ার্কে প্রতিটি লেয়ারের `sigmoid` ডেরিভেটিভ সর্বোচ্চ **`0.25`**। ইনপুট লেয়ারে পৌঁছানোর আগে Backprop গ্রেডিয়েন্ট কতগুণ ছোট হয়ে যাবে?",
        "A 10-layer network uses sigmoid activations whose max derivative is `0.25`. By roughly what factor does the gradient shrink over 10 layers?",
      ),
      answer: t(
        "**`0.25¹⁰ ≈ 0.00000095` (১০ লক্ষ গুণ ছোট!)** — এটিই **Vanishing Gradient**! এজন্যই আধুনিক LLM/নেটওয়ার্কে `ReLU`/`GELU` ও **Residual Connections (`x + f(x)`)** ব্যবহার করা হয়!",
        "**Shrinks by ~1,000,000×** ($0.25^{10} < 10^{-6}$)! That is the **vanishing gradient** problem, solved by ReLU/GELU and skip connections (`x + f(x)`).",
      ),
    },
    visualizerId: "big-o",
    visualizerIntro: t("সূচকীয় ক্ষয় (`0.25^n`) কত দ্রুত শূন্যে মিশে যায় দেখো।", "Observe how exponential compounding shrinks or blows up signals."),
    codeExample: {
      title: t("Numerical Gradient Check (Finite Differences)", "Finite-Difference Gradient Check"),
      description: t("হাতে লেখা যেকোনো backprop ডেরিভেটিভ সঠিক কি না তা যাচাই করার স্বর্ণ-সূত্র।", "Verify analytic derivatives numerically using central differences."),
      python: {
        code: `def f(x: float) -> float:
    return x * x + 3.0 * x + 2.0  # true f'(x) = 2x + 3

def numeric_grad(fn, x: float, h: float = 1e-5) -> float:
    # Central difference is O(h^2) accurate vs O(h) forward difference!
    return (fn(x + h) - fn(x - h)) / (2.0 * h)

x = 4.0
print("Analytic:", 2 * x + 3, "Numeric:", round(numeric_grad(f, x), 6))`,
        note: t("সবসময় central difference `(f(x+h)-f(x-h))/(2h)` ব্যবহার করো — এটি forward difference-এর চেয়ে অনেক বেশি নির্ভুল!", "Use central differences (`O(h^2)` error) when validating custom autograd kernels."),
        runCmd: "python3 grad_check.py",
      },
      go: {
        code: `func numericGrad(f func(float64) float64, x float64) float64 {
    h := 1e-5
    return (f(x+h) - f(x-h)) / (2 * h)
}`,
        note: t("`h` খুব ছোট (`1e-15`) দিলে float cancellation এররে রেজাল্ট নষ্ট হয়ে যায়!", "Never pick `h = 1e-15`; floating-point cancellation corrupts the slope."),
        runCmd: "go run main.go",
      },
      typescript: {
        code: `const numericGrad = (f: (x: number) => number, x: number, h = 1e-5) =>
  (f(x + h) - f(x - h)) / (2 * h);`,
        note: t("Deep learning ল্যাবে `h ≈ 1e-5` সেরা ব্যালান্স।", "Around `1e-5` balances truncation vs rounding error."),
        runCmd: "npx tsx grad.ts",
      },
    },
    keyTakeaways: [
      { title: t("`-∇L` = Steeper Downhill", "Move opposite the gradient"), detail: t("লস কমাতে গ্রেডিয়েন্ট বিয়োগ করো।", "Gradient points uphill; subtract it to descend.") },
      { title: t("Skip connections fight vanishing", "Residual highway"), detail: t("`y = x + f(x)` হলে ডেরিভেটিভে `1` যোগ থাকে, তাই গ্রেডিয়েন্ট বাঁচে।", "Adds `+1` gradient path through deep stacks.") },
      { title: t("Central diff `O(h²)`", "Gradient checking"), detail: t("কাস্টম ব্যাকপ্রপ লিখলে সবসময় numeric grad দিয়ে টেস্ট করো।", "Always unit-test custom backward passes.") },
    ],
    tradeoffColumns: ["Activation", "Vanishing Risk", "Modern Use"],
    tradeoffs: [
      { label: t("Sigmoid / Tanh", "Sigmoid"), c: t("খুব বেশি (max 0.25)", "High (saturates)"), rust: t("ধীর", "Saturated tails"), csharp: t("শুধু output probability", "Output gate only") },
      { label: t("ReLU / GELU / SiLU", "ReLU / GELU"), c: t("অনেক কম", "Low"), rust: t("Dead ReLU সম্ভব", "Dead neurons rare"), csharp: t("Hidden layers / LLMs", "Modern default") },
    ],
    quiz: [
      { id: "math-l7-q1", question: t("`f(x) = x²` এর ডেরিভেটিভ `f'(3)` কত?", "What is the derivative of `f(x) = x^2` at `x = 3`?"), options: [t("`3`", "`3`"), t("`6`", "`6`"), t("`9`", "`9`"), t("`0`", "`0`")], correctIndex: 1, explanation: t("`f'(x) = 2x`, তাই `2 × 3 = 6`।", "Power rule gives `2x = 6`.") },
      { id: "math-l7-q2", question: t("PyTorch/Training লুপে `optimizer.zero_grad()` ভুলে গেলে কী হয়?", "What happens if you forget `optimizer.zero_grad()` in a training loop?"), options: [t("লস কমে দ্বিগুণ", "Trains twice as fast"), t("আগের ব্যাচের গ্রেডিয়েন্ট নতুন ব্যাচের সাথে যোগ (accumulate) হয়ে ওয়েট ভুলভাবে লাফায়!", "Gradients silently accumulate across batches, corrupting updates"), t("মডেল বন্ধ হয়ে যায়", "Raises syntax error"), t("কিছুই হয় না", "No effect")], correctIndex: 1, explanation: t("PyTorch ডিফল্টে গ্রেডিয়েন্ট যোগ করে — তাই প্রতি স্টেপে রিসেট করতে হয় (ইচ্ছাকৃত accumulation ছাড়া)।", "Clear gradients each step unless intentionally accumulating.") },
      { id: "math-l7-q3", question: t("Numerical derivative-এ `h = 1e-16` দিলে কী সমস্যা হয়?", "Why does setting `h = 1e-16` ruin finite-difference gradients?"), options: [t("খুব দ্রুত হয়", "Too fast"), t("Catastrophic cancellation — `f(x+h) - f(x-h)` প্রায় `0` হয়ে যায়!", "Catastrophic floating-point cancellation erases precision"), t("RAM শেষ", "Out of RAM"), t("Overflow", "Overflow")], correctIndex: 1, explanation: t("64-bit float-এ মাত্র ~15–17 ডিজিট নির্ভুলতা থাকে; `h ≈ 1e-5` নিরাপদ।", "Use `h ≈ 1e-5` to balance truncation and rounding error.") },
      { id: "math-l7-q4", question: t("Residual Connection (`y = x + f(x)`) ডিপ নেটওয়ার্কে কী উপকার করে?", "How do residual skip connections (`y = x + f(x)`) help training deep models?"), options: [t("প্যারামিটার ১০ গুণ কমায়", "Cuts params 10×"), t("Backprop গ্রেডিয়েন্টের জন্য একটি সরাসরি `dy/dx = 1 + f'(x)` হাইওয়ে তৈরি করে", "Provides an unimpeded `1 + f'(x)` gradient highway"), t("Learning rate শূন্য করে", "Zeroes LR"), t("ডাটা ডাবল করে", "Doubles data")], correctIndex: 1, explanation: t("`f'(x)` খুব ছোট হলেও `+1` থাকায় গ্রেডিয়েন্ট শুরু পর্যন্ত পৌঁছায়।", "Prevents vanishing gradients across dozens/hundreds of layers.") },
    ],
    furtherReading: [REF_3B1B, REF_MML_BOOK],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("মূল শব্দ:", "Terms:"), terms: [{ term: "Chain Rule", meaning: t("কম্পোজিট ফাংশনের ডেরিভেটিভ গুণফল।", "Product of local derivatives along a path.") }, { term: "Gradient `∇L`", meaning: t("সব partial derivative-এর ভেক্টর।", "Vector of slopes wrt all weights.") }, { term: "Autograd", meaning: t("কম্পিউটেশন গ্রাফ ধরে অটোমেটিক ডেরিভেটিভ।", "Reverse-mode automatic differentiation.") }] },
      naiveExample: { heading: t("Naive Bug: Forgetting `zero_grad()`", "Naive Bug: Gradient Accumulation Leak"), intro: t("ট্রেনিং লস হঠাৎ অস্থির হয়ে `NaN`!", "Effective batch size grows every iteration."), lang: "python", code: `loss.backward(); optimizer.step() # missing zero_grad()!`, output: `Loss oscillates wildly and explodes to NaN`, whyItFailed: [t("পুরোনো গ্রেডিয়েন্ট মুছে না ফেলায় প্রতি ধাপে যোগ হতে থাকে।", "Gradients sum indefinitely across steps.")] },
      microSteps: [
        { stepTitle: t("১. Forward Pass", "1. Forward Pass"), explain: t("আউটপুট ও লস হিসাব করে গ্রাফ রেকর্ড করো।", "Compute predictions and scalar loss."), lang: "python", code: "loss = criterion(model(x), y)", output: "verified", breakdown: [t("গ্রাফ তৈরি", "Graph recorded")] },
        { stepTitle: t("২. Zero → Backward → Step", "2. Clear, Backprop, Update"), explain: t("গ্রেডিয়েন্ট ক্লিয়ার করে `backward()` চালাও।", "Standard safe optimizer step."), lang: "python", code: "opt.zero_grad(); loss.backward(); opt.step()", output: "verified", breakdown: [t("ক্লিন আপডেট", "Correct gradient step")] },
      ],
      traps: [
        { title: t("Trap 1: Exploding Gradients", "Unclipped Huge Gradients"), severity: "crash", lang: "python", incorrectCode: `loss.backward(); opt.step() # RNN/LLM without clipping`, errorOutput: `Weights become NaN in 1 outlier batch!`, correctCode: `torch.nn.utils.clip_grad_norm_(model.parameters(), 1.0)`, explanation: t("গ্রেডিয়েন্ট ক্লিপ করলে একটি খারাপ ব্যাচ পুরো ট্রেনিং নষ্ট করতে পারে না।", "Gradient clipping prevents single-batch divergence.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("ফলো-আপ:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Senior:** Forward-mode বনাম Reverse-mode AD (Backprop) কখন ব্যবহার করবে? (উত্তর: অনেক ইনপুট ও ১টি স্কেলার লস → Reverse-mode!) **Staff+:** বিশাল LLM ট্রেনিংয়ে Gradient Checkpointing কীভাবে মেমরি ও কমপিউটের ট্রেড-অফ সামলায়?", "**Staff+:** Activation checkpointing recomputes forward activations on demand to cut VRAM massively.") }], checklist: [t("`zero_grad()` প্রতি স্টেপে কল।", "Gradients cleared per step."), t("Gradient clipping চালু।", "Norm clipping enabled.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Scalar Autograd Node", "Mini Challenge: Mini Value Node"), prompt: t("একটি `Value` ক্লাস বানাও যা `+` ও `*` এর জন্য backward chain rule চালিয়ে `a.grad` ও `b.grad` বের করে।", "Build a tiny `Value` class supporting `+`, `*`, and `.backward()`."), hint: t("`c = a * b` হলে `a.grad += b.data * c.grad`।", "Accumulate with `+=` in case a node is reused!"), lang: "python", sampleSolution: `# Remember += for grad accumulation when a variable appears twice (e.g. a + a)` },
      nextBridge: { text: t("এরপর শিখো **Gradient Descent, Learning Rate, Momentum ও Convexity** — কীভাবে অপ্টিমাইজার আসলে সর্বনিম্ন লস খুঁজে বের করে!", "Next: Gradient Descent, Momentum & Convexity!"), nextSlug: "math-optimization-gradient-descent-convexity", nextTitle: t("Gradient Descent & Convexity", "Gradient Descent & Convexity") },
    },
  },

  // =========================================================================
  // 8. Optimization: Gradient Descent, Learning Rate, Momentum & Convexity
  // =========================================================================
  {
    slug: "math-optimization-gradient-descent-convexity",
    stageId: 13,
    order: 4008,
    codeMode: "polyglot-backend",
    title: t(
      "Gradient Descent, Learning Rate, Momentum ও Convexity ট্র্যাপ",
      "Gradient Descent, Learning Rate, Momentum & Convexity Traps",
    ),
    shortTitle: t("Gradient Descent & Convexity", "Gradient Descent & Convexity"),
    summary: t(
      "পাহাড় থেকে নামার সঠিক পায়ের মাপ (learning rate), কেন বড় LR মানেই `NaN` বিস্ফোরণ, Momentum/Adam, এবং Convex বনাম Non-Convex saddle points।",
      "Master step-size stability, learning-rate explosions, momentum/Adam intuition, and why saddle points dominate high-dimensional loss landscapes.",
    ),
    readMinutes: 22,
    difficulty: "Intermediate",
    prerequisites: ["math-derivatives-chain-rule-backprop"],
    whyItMatters: t(
      "AI মডেল শেখার সময় লস কমে না, নাকি `inf/NaN` হয়ে ফেটে পড়ে — এর ৯০% নির্ভর করে **Learning Rate ও Optimization** বোঝার ওপর।",
      "Most training failures (divergence, slow plateaus, oscillating loss) come directly from learning-rate and curvature mismatch.",
    ),
    mentalModel: {
      heading: t("ঘন কুয়াশায় পাহাড় থেকে নিচে নামা (Blindfolded Hiker)", "Walking Downhill in Thick Fog"),
      paragraphs: [
        t(
          "**Learning Rate (`η`):** পায়ের ধাপের মাপ। খুব ছোট হলে ঘণ্টার পর ঘণ্টা লাগবে; খুব বড় হলে এক লাফে ওপাশের পাহাড়ে গিয়ে **লস আরও বাড়বে (divergence)**!",
          "**Learning Rate (`η`):** Too small crawls forever; too large overshoots the valley and explodes upward.",
        ),
        t(
          "**Momentum / Adam:** শুধু বর্তমান ঢাল নয়, আগের গতির **জড়তা (momentum)** ও প্রতিটি প্যারামিটারের আলাদা স্কেল (Adam) ব্যবহার করে দ্রুত ও স্থিরভাবে নিচে নামে।",
          "**Momentum & Adam:** Combine exponentially weighted velocity with per-parameter adaptive step scaling.",
        ),
        t(
          "**Convex vs Non-Convex:** বাটির মতো (Convex) লস সারফেসে মাত্র ১টি সর্বনিম্ন বিন্দু থাকে। নিউরাল নেটওয়ার্ক Non-Convex — সেখানে অসংখ্য **Saddle Point** (ঘোড়ার জিনের মতো) থাকে যেখানে ঢাল `0` কিন্তু সেটি সর্বনিম্ন নয়!",
          "**Convex vs Non-Convex:** Convex bowls guarantee a global minimum; deep nets live in high dimensions filled with saddle points where `∇L = 0` is neither min nor max.",
        ),
      ],
      analogy: t(
        "একটি বলকে (Momentum) গড়িয়ে ছেড়ে দিলে ছোটখাটো গর্ত বা সমতল জায়গা পেরিয়ে সহজেই গভীরতম তলায় গিয়ে থামে!",
        "A heavy ball rolling downhill carries momentum right across flat plateaus and narrow ravines.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "লস ফাংশন `L(w) = w²` (সর্বনিম্ন `w = 0`), শুরু `w = 10` এবং লার্নিং রেট **`η = 1.5`**। আপডেট রুল `w ← w - η · (2w)`। ৩ ধাপ পরে `w` কি শূন্যের কাছে যাবে?",
        "For `L(w) = w^2`, starting at `w = 10` with learning rate `η = 1.5`, update rule `w ← w - η(2w)`. Where is `w` after 3 steps?",
      ),
      answer: t(
        "**বিপরীত দিকে বিস্ফোরিত হবে!** কারণ `1 - 2η = -2`। ধাপ ১: `-20`, ধাপ ২: `+40`, ধাপ ৩: **`-80`**! `η >= 1.0` হলেই ডাইভারজেন্স নিশ্চিত!",
        "**Diverges wildly to `-80`!** `10 → -20 → +40 → -80`. Whenever `η > 1/L_smooth`, gradient descent blows up!",
      ),
    },
    visualizerId: "big-o",
    visualizerIntro: t("Step size বড় হলে ওভারশুটিং কীভাবে সূচকীয়ভাবে বাড়ে দেখো।", "Visualize exponential divergence when learning rate exceeds stability bound."),
    codeExample: {
      title: t("1D Gradient Descent With Safety Guard", "Gradient Descent + Divergence Guard"),
      description: t("ডাইভারজেন্স ধরে নিরাপদে থামার জন্য লস ও `NaN` চেকসহ লুপ।", "Clean GD loop with NaN/Inf abort and momentum option."),
      python: {
        code: `def minimize_quadratic(lr: float = 0.1, steps: int = 30) -> float:
    w = 10.0  # L(w) = w^2, grad = 2*w
    for step in range(steps):
        grad = 2.0 * w
        w = w - lr * grad
        if not (abs(w) < 1e9):
            raise RuntimeError(f"Diverged at step {step}: w={w} (lower lr!)")
    return w

print("lr=0.1 ->", round(minimize_quadratic(0.1), 6))   # ~0.012
# minimize_quadratic(1.5) -> raises RuntimeError!`,
        note: t("প্রোডাকশন ট্রেনিংয়ে `math.isfinite(loss)` চেক রেখে সাথে সাথে অ্যালার্ট দাও!", "Check `isfinite(loss)` every step so diverging runs fail fast."),
        runCmd: "python3 gd_lab.py",
      },
      go: {
        code: `w := 10.0
for i := 0; i < 30; i++ {
    w -= 0.1 * (2.0 * w)
}`,
        note: t("সর্বদা `math.IsNaN(w)` বা `math.IsInf(w, 0)` চেক রাখো।", "Guard against NaN/Inf drift."),
        runCmd: "go run main.go",
      },
      typescript: {
        code: `let w = 10, v = 0, lr = 0.1, beta = 0.9;
for (let i = 0; i < 30; i++) {
  const g = 2 * w;
  v = beta * v + (1 - beta) * g; // Momentum velocity
  w -= lr * v;
}`,
        note: t("Momentum অসিলেশন কমিয়ে স্মুথ কনভারজেন্স দেয়।", "Momentum damps ravine oscillations."),
        runCmd: "npx tsx gd.ts",
      },
    },
    keyTakeaways: [
      { title: t("`η` too large → Explosion", "Stability bound"), detail: t("লস বাড়তে দেখলেই আগে learning rate অর্ধেক করো।", "Halving LR is the first check on divergence.") },
      { title: t("AdamW = Modern Default", "Adaptive optimizer"), detail: t("LLM ট্রেনিংয়ে AdamW + warmup + cosine decay স্ট্যান্ডার্ড।", "Pair AdamW with warmup and cosine schedule.") },
      { title: t("Saddle points > local minima", "High-dim geometry"), detail: t("উচ্চ ডাইমেনশনে `∇L = 0` সাধারণত saddle point।", "Noise/SGD helps escape saddle plateaus.") },
    ],
    tradeoffColumns: ["Optimizer", "Memory", "Best For"],
    tradeoffs: [
      { label: t("SGD + Momentum", "SGD+M"), c: t("কম RAM (1 state)", "1 state tensor"), rust: t("টিউনিং লাগে", "Sensitive to LR"), csharp: t("CNNs / Vision", "High generalization") },
      { label: t("AdamW", "AdamW"), c: t("বেশি RAM (2 states)", "2 state tensors"), rust: t("3x memory vs SGD", "Higher VRAM"), csharp: t("Transformers / LLMs", "Fast default") },
    ],
    quiz: [
      { id: "math-l8-q1", question: t("ট্রেনিং শুরু হতেই লস `2.1 → 14.8 → 980 → NaN` হলে প্রথম ফিক্স কী হবে?", "Loss jumps `2.1 → 14.8 → 980 → NaN`. What should you check first?"), options: [t("মডেল আরও বড় করো", "Make model bigger"), t("Learning rate অনেক কমাও (যেমন 10×) ও gradient clipping চালু করো", "Lower learning rate (e.g. 10×) and enable gradient clipping"), t("ডাটা ডিলিট করো", "Delete half the data"), t("GPU রিস্টার্ট করো", "Reboot GPU")], correctIndex: 1, explanation: t("লস দ্রুত বিস্ফোরিত হওয়া মানেই step size খুব বড়।", "Lower LR + clip grads immediately fixes classic overshoot divergence.") },
      { id: "math-l8-q2", question: t("একটি **Convex** লস ফাংশনের (যেমন Linear/Logistic Regression) সবচেয়ে বড় সুবিধা কী?", "What is the hallmark guarantee of a strictly convex loss?"), options: [t("সবসময় `loss = 0`", "Always reaches zero loss"), t("যেকোনো local minimum-ই আসল global minimum", "Every local minimum is the unique global minimum"), t("Learning rate লাগে না", "No LR needed"), t("এক ধাপে শেষ", "Converges in 1 step")], correctIndex: 1, explanation: t("বাটির তলা মাত্র একটিই — ভুল গর্তে আটকে যাওয়ার ভয় নেই।", "No spurious local traps exist.") },
      { id: "math-l8-q3", question: t("`SGD`-তে **Cosine Annealing + Warmup** কেন ব্যবহার করা হয়?", "Why use LR warmup followed by cosine decay?"), options: [t("কোড ছোট করতে", "Shorter code"), t("শুরুতে বড় অস্থির ধাপ এড়াতে ও শেষে নিখুঁতভাবে তলায় বসতে", "Avoid early divergence and settle smoothly into flat minima"), t("VRAM কমাতে", "Less VRAM"), t("ডাটা সাফল করতে", "Shuffle data")], correctIndex: 1, explanation: t("র‍্যান্ডম শুরুতে ওয়ার্মআপ আর শেষে ছোট LR কনভারজেন্স অনেক ভালো করে।", "Stabilizes early updates and sharpens final accuracy.") },
      { id: "math-l8-q4", question: t("AdamW-তে `W` (decoupled weight decay) কী কাজ করে?", "What does decoupled weight decay in AdamW prevent?"), options: [t("NaN ইম্পোর্ট", "Syntax errors"), t("অতিরিক্ত বড় ওয়েট তৈরি হয়ে Overfitting হওয়া", "Overfitting via large parameter magnitudes"), t("ডিস্ক ফুল হওয়া", "Disk full"), t("নেটওয়ার্ক ল্যাটেন্সি", "Latency")], correctIndex: 1, explanation: t("Weight decay ওয়েটগুলোকে ছোট রেখে জেনারালাইজেশন বাড়ায়।", "Regularizes weights cleanly independent of adaptive scaling.") },
    ],
    furtherReading: [REF_MML_BOOK, REF_3B1B],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("মূল শব্দ:", "Terms:"), terms: [{ term: "Learning Rate", meaning: t("প্রতি আপডেটে কতটুকু ধাপ নেবে।", "Step size multiplier.") }, { term: "Saddle Point", meaning: t("একদিকে নিচু, অন্যদিকে উঁচু — অথচ `∇L = 0`।", "Stationary point that is neither min nor max.") }, { term: "Weight Decay", meaning: t("ওয়েট ছোট রাখার রেগুলারাইজেশন।", "Regularization shrinking weights.") }] },
      naiveExample: { heading: t("Naive Bug: Unbounded Step Size", "Naive Bug: Diverging LR"), intro: t("`lr = 1.5` দিয়ে শুরুতেই `NaN`!", "Overshoots minimum every iteration."), lang: "python", code: `w = w - 1.5 * (2 * w)`, output: `10 -> -20 -> 40 -> -80 -> -inf`, whyItFailed: [t("`|1 - 2*lr| > 1` হলে প্রতি ধাপে এরর বড় হয়।", "Contraction condition violated.")] },
      microSteps: [
        { stepTitle: t("১. LR Finder", "1. Pick Stable LR"), explain: t("ছোট LR (`1e-4` থেকে `1e-3`) দিয়ে বেসলাইন তোলো।", "Start conservative before scaling up."), lang: "python", code: "lr = 3e-4  # classic AdamW starter", output: "verified", breakdown: [t("স্থির ট্রেনিং", "No blow-up")] },
        { stepTitle: t("২. IsFinite Guard", "2. Abort on NaN"), explain: t("`NaN` হলেই রান থামিয়ে চেকপয়েন্ট বাঁচাও।", "Never overwrite good checkpoints with NaN."), lang: "python", code: "if not math.isfinite(loss): break", output: "verified", breakdown: [t("কস্ট সেভ", "Compute saved")] },
      ],
      traps: [
        { title: t("Trap 1: Overwriting Checkpoint With NaN", "Unchecked Checkpoint Save"), severity: "crash", lang: "python", incorrectCode: `save_model(model) # even after NaN loss!`, errorOutput: `Hours of training wiped out!`, correctCode: `if math.isfinite(val_loss) and val_loss < best: save_model(model)`, explanation: t("সবসময় `isfinite` ও best validation loss চেক করে সেভ করো।", "Gate checkpointing on finite improving metrics.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("ফলো-আপ:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Senior:** Batch size ৪ গুণ বাড়ালে LR সাধারণত কীভাবে স্কেল করে? **Staff+:** AdamW-এর ২টি স্টেট ভেক্টর FP32-তে রাখলে 7B মডেলের জন্য কত অতিরিক্ত VRAM লাগে (~56 GB!) এবং ZeRO/FSDP কীভাবে তা ভাগ করে?", "**Staff+:** AdamW states + grads + weights consume ~16 bytes/param in mixed precision; sharding unlocks large runs.") }], checklist: [t("`isfinite` গার্ড চালু।", "NaN abort active."), t("Warmup + decay সেট করা।", "LR schedule configured.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Compare GD vs Momentum", "Mini Challenge: Ravine Optimizer"), prompt: t("`f(x, y) = x² + 25y²` ফাংশনে সাধারণ GD বনাম Momentum কত ধাপে `loss < 0.01` পৌঁছায় তা তুলনা করো।", "Compare step counts of vanilla GD vs Momentum on `x^2 + 25y^2`."), hint: t("Momentum `y`-অক্ষের অসিলেশন কমিয়ে অনেক দ্রুত নামবে।", "Track `vx, vy` with `beta = 0.85`."), lang: "python", sampleSolution: `# Compare iterations until x*x + 25*y*y < 0.01` },
      nextBridge: { text: t("এরপর শিখো **Conditional Probability, Bayes’ Theorem ও Distributions** — অনিশ্চিত দুনিয়ায় সঠিক সিদ্ধান্তের গণিত!", "Next: Probability, Bayes' Theorem & Distributions!"), nextSlug: "math-probability-bayes-distributions", nextTitle: t("Probability & Bayes", "Probability & Bayes") },
    },
  },

  // =========================================================================
  // 9. Probability, Bayes' Theorem & Key Distributions
  // =========================================================================
  {
    slug: "math-probability-bayes-distributions",
    stageId: 13,
    order: 4009,
    codeMode: "polyglot-backend",
    title: t(
      "Conditional Probability, Bayes’ Theorem ও Distributions",
      "Conditional Probability, Bayes’ Theorem & Distributions",
    ),
    shortTitle: t("Probability & Bayes", "Probability & Bayes"),
    summary: t(
      "Base-Rate Fallacy (কেন ৯৯% নির্ভুল টেস্টও ভুল অ্যালার্ম দেয়!), Bayes’ Theorem, Expectation/Variance, এবং Bernoulli, Poisson ও Normal ডিস্ট্রিবিউশন।",
      "Beat the base-rate fallacy with Bayes’ theorem and apply Bernoulli, Poisson & Normal distributions to reliability and fraud detection.",
    ),
    readMinutes: 22,
    difficulty: "Intermediate",
    prerequisites: ["math-combinatorics-pigeonhole-recurrences"],
    whyItMatters: t(
      "ফ্রড ডিটেকশন, স্প্যাম ফিল্টার, A/B টেস্টিং ও আউটেজ অ্যালার্টিং — সবখানেই **Bayes’ Theorem** না জানলে তোমার অ্যালার্টের ৯০% False Positive হয়ে টিমকে ক্লান্ত করে দেবে!",
      "Ignoring base rates creates noisy fraud alerts and alert fatigue. Bayes’ theorem tells you the *actual* probability an alert is real.",
    ),
    mentalModel: {
      heading: t("বিরল ঘটনায় ৯৯% নির্ভুল টেস্টও কেন ভুল হয় (Base-Rate Fallacy)", "Why 99% Accurate Alerts Still Cry Wolf"),
      paragraphs: [
        t(
          "**Bayes’ Theorem:** `P(A|B) = P(B|A)·P(A) / P(B)`। অর্থাৎ “অ্যালার্ট বাজলে আসলেই ফ্রড হওয়ার সম্ভাবনা” নির্ভর করে **আগে থেকে ফ্রড কত বিরল (`P(A)`)** তার ওপর!",
          "**Bayes’ Rule:** Posterior probability depends heavily on the prior base rate `P(A)`—rare events produce massive false-positive counts even with 99% accuracy.",
        ),
        t(
          "**Poisson Distribution:** নির্দিষ্ট সময়ে স্বাধীন ঘটনা (যেমন: প্রতি সেকেন্ডে API রিকোয়েস্ট বা হার্ডওয়্যার ফেইলিউর) কতবার আসে তা মডেল করে — সিস্টেম ক্যাপাসিটি প্ল্যানিংয়ের প্রাণ!",
          "**Poisson:** Models arrival counts of independent events per unit time (API hits/sec, disk failures).",
        ),
      ],
      analogy: t(
        "১,০০,০০০টি ট্রানজেকশনের মধ্যে মাত্র **১০টি** আসল ফ্রড। তোমার মডেল ৯৯% নির্ভুল হলেও ৯৯,৯৯০টি ভালো অর্ডারের ১% = **১,০০০টি ভুল অ্যালার্ম**! অর্থাৎ অ্যালার্ট বাজলে আসল ফ্রডের সম্ভাবনা মাত্র **~১%**!",
        "Among 100,000 orders with 10 frauds, a 1% false-positive rate flags ~1,000 good orders—so an alert is only ~1% likely to be real fraud!",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি সিকিউরিটি স্ক্যানার ৯৯% নির্ভুল (True Positive = 99%, False Positive = 1%)। যদি ১,০০০টি সার্ভারে মাত্র **১টি** আসল হ্যাক হয় এবং স্ক্যানার অ্যালার্ট দেয়, তবে আসলেই হ্যাক হওয়ার সম্ভাবনা কত?",
        "A scanner has 99% recall and 1% false-positive rate. If 1 in 1,000 servers is truly compromised and an alert fires, what is `P(hacked | alert)`?",
      ),
      answer: t(
        "৯৯% নয় — মাত্র **~৯% (`1 / 11`)!** কারণ ১টি আসল অ্যালার্টের পাশে ১০টি ভুয়া অ্যালার্ট বাজে!",
        "Not 99%—only **~9%** (`1 / (1 + 9.99)`)! Ten false positives drown out the single true positive.",
      ),
    },
    visualizerId: "geo-prob-scale",
    visualizerIntro: t("বিরল বেস-রেট কীভাবে সম্ভাব্যতা বদলে দেয় দেখো।", "See how base rates reshape probabilities at scale."),
    codeExample: {
      title: t("Bayes Posterior Calculator (Zero-Division Safe)", "Bayes Theorem Calculator"),
      description: t("ফ্রড/সিকিউরিটি অ্যালার্টের আসল Precision বের করার ফাংশন।", "Compute exact posterior precision given prior, recall & FPR."),
      python: {
        code: `def bayes_precision(prior: float, recall: float, fpr: float) -> float:
    # P(positive | alert) = (recall * prior) / (recall * prior + fpr * (1 - prior))
    tp = recall * prior
    fp = fpr * (1.0 - prior)
    denom = tp + fp
    return 0.0 if denom == 0.0 else tp / denom

print("1 in 1000 hacked, 99% acc ->", round(bayes_precision(0.001, 0.99, 0.01) * 100, 2), "%")`,
        note: t("নিরাপত্তা/ফ্রড মডেলে শুধু Accuracy নয়, **Precision–Recall** দেখো!", "On imbalanced classes, accuracy lies—track Precision/Recall and PR-AUC."),
        runCmd: "python3 bayes.py",
      },
      go: {
        code: `func bayesPrecision(prior, recall, fpr float64) float64 {
    tp := recall * prior
    fp := fpr * (1 - prior)
    if tp+fp == 0 { return 0 }
    return tp / (tp + fp)
}`,
        note: t("নয়েজি অ্যালার্ট কমাতে থ্রেশহোল্ড টিউন করো।", "Tune alert thresholds using expected false-positive cost."),
        runCmd: "go run main.go",
      },
      typescript: {
        code: `const bayes = (prior: number, recall: number, fpr: number) =>
  (recall * prior) / (recall * prior + fpr * (1 - prior) || 1);`,
        note: t("A/B টেস্ট বা অ্যালার্ট টিউনিংয়ে দ্রুত স্যানিটি চেক।", "Quickly sanity-check detector alerts."),
        runCmd: "npx tsx bayes.ts",
      },
    },
    keyTakeaways: [
      { title: t("Always check base rate `P(A)`", "Beat base-rate fallacy"), detail: t("বিরল ইভেন্টে ৯৯% Accuracy অর্থহীন।", "Imbalanced data demands Precision/Recall.") },
      { title: t("Log-probabilities beat underflow", "Sum logs, don’t multiply"), detail: t("অনেক ছোট সম্ভাব্যতা গুণ করলে `0.0` হয়ে যায় — তাই `log P` যোগ করো!", "Add `log(p)` in Naive Bayes to avoid underflow.") },
      { title: t("Poisson = Arrivals", "Queueing foundation"), detail: t("সার্ভার রিকোয়েস্ট ও ফেইলিউর রেট মডেলিং।", "Connects straight to Little's Law.") },
    ],
    tradeoffColumns: ["Distribution", "Models", "Engineering Use"],
    tradeoffs: [
      { label: t("Bernoulli / Binomial", "Binomial"), c: t("হ্যাঁ/না ট্রায়াল", "Success/fail trials"), rust: t("Fixed `n`", "Needs count"), csharp: t("Conversion / Packet loss", "A/B tests") },
      { label: t("Poisson", "Poisson"), c: t("সময়ে আগমন সংখ্যা", "Events per window"), rust: t("Independent assumption", "Ignores bursts"), csharp: t("API QPS / Incidents", "Capacity math") },
    ],
    quiz: [
      { id: "math-l9-q1", question: t("৯৯.৯% ট্রানজেকশন বৈধ হলে একটি “সবসময় বৈধ বলে দাও” ডামি মডেলের Accuracy কত?", "If 99.9% of transactions are legit, what is the accuracy of a model that always predicts `legit`?"), options: [t("`0%`", "`0%`"), t("`50%`", "`50%`"), t("`99.9%` (কিন্তু ০টি ফ্রড ধরে!)", "`99.9%` (catches ZERO fraud!)"), t("`10%`", "`10%`")], correctIndex: 2, explanation: t("এটিই imbalanced dataset-এ Accuracy-র সবচেয়ে বড় ধোঁকা!", "Always measure Precision, Recall, and F1 on rare events.") },
      { id: "math-l9-q2", question: t("Naive Bayes ক্লাসিফায়ারে একটি অচেনা শব্দ (count = `0`) এলে পুরো সম্ভাবনা `0` হয়ে যায় — এর সমাধান কী?", "How do you prevent an unseen word (`count=0`) from zeroing out Naive Bayes?"), options: [t("শব্দটি ডিলিট করো", "Drop dataset"), t("Laplace (Add-1) smoothing ব্যবহার করো", "Apply Laplace / add-alpha smoothing"), t("Probability-কে float32 করো", "Cast to float32"), t("পাসওয়ার্ড দাও", "Ignore")], correctIndex: 1, explanation: t("`(count + α) / (total + α·V)` দিলে কখনোই শূন্য দিয়ে গুণ হয় না।", "Add-alpha smoothing prevents zero probabilities.") },
      { id: "math-l9-q3", question: t("১০০০টি `p = 0.1` সম্ভাবনা সরাসরি গুণ করলে (`0.1 ** 1000`) কম্পিউটারে কী হয়?", "What happens when multiplying 1,000 probabilities of `0.1` in float64?"), options: [t("সঠিক রেজাল্ট", "Exact value"), t("Underflow হয়ে `0.0` হয়ে যায়!", "Underflows to `0.0`!"), t("Overflow হয়", "Overflows"), t("Exception দেয়", "Throws error")], correctIndex: 1, explanation: t("তাই সবসময় `log(p)` যোগ (`Σ log p`) করা হয়।", "Work in log-space to stay numerically stable.") },
      { id: "math-l9-q4", question: t("দুটি ইভেন্ট `A` ও `B` স্বাধীন হলে `P(A ∩ B)` কত?", "If events `A` and `B` are independent, what equals `P(A ∩ B)`?"), options: [t("`P(A) + P(B)`", "`P(A) + P(B)`"), t("`P(A) · P(B)`", "`P(A) · P(B)`"), t("`P(A) - P(B)`", "`P(A) - P(B)`"), t("`0`", "`0`")], correctIndex: 1, explanation: t("স্বাধীনতা মানে একের ঘটা অন্যের সম্ভাবনাকে বদলায় না।", "Independence multiplies marginals.") },
    ],
    furtherReading: [REF_BISHOP, REF_MML_BOOK, REF_MIT_6042],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("মূল শব্দ:", "Terms:"), terms: [{ term: "Prior `P(A)`", meaning: t("নতুন প্রমাণ দেখার আগের সম্ভাবনা।", "Baseline probability before evidence.") }, { term: "Posterior `P(A|B)`", meaning: t("প্রমাণ দেখার পর আপডেটেড সম্ভাবনা।", "Updated probability given evidence.") }, { term: "Laplace Smoothing", meaning: t("শূন্য কাউন্ট ঠেকাতে `+1`/`+α` যোগ।", "Add-alpha smoothing for unseen tokens.") }] },
      naiveExample: { heading: t("Naive Bug: Multiplying Raw Probabilities", "Naive Bug: Probability Underflow"), intro: t("বড় ইমেইল স্কোরিংয়ে সব ক্লাস `0.0`!", "Products vanish past `1e-308`."), lang: "python", code: `p = 1.0\nfor w in words: p *= prob[w] # -> 0.0!`, output: `Both spam and ham score 0.0!`, whyItFailed: [t("64-bit float-এর নিচের সীমা ~`1e-308`।", "Float64 underflows below `~2.2e-308`.")] },
      microSteps: [
        { stepTitle: t("১. Log Space-এ যাও", "1. Sum Log-Probs"), explain: t("গুণ করার বদলে `math.log` যোগ করো।", "Replace products with sums of logs."), lang: "python", code: "score += math.log((count + 1) / (total + vocab))", output: "verified", breakdown: [t("Underflow-মুক্ত", "Numerically safe")] },
      ],
      traps: [
        { title: t("Trap 1: Ignoring Class Imbalance", "Accuracy Mirage"), severity: "perf", lang: "python", incorrectCode: `print("Model Acc:", (preds == y).mean()) # 99.9%!`, errorOutput: `0% recall on actual fraud cases!`, correctCode: `print("F1 / PR-AUC:", precision, recall)`, explanation: t("Imbalanced ডেটায় Precision, Recall ও PR-AUC ব্যবহার করো।", "Never ship rare-event detectors on accuracy alone.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("ফলো-আপ:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Senior:** প্রোডাকশনে কোনো সিকিউরিটি অ্যালার্টের false positive ১০% হলে কীভাবে অ্যালার্ট-ফ্যাটিগ কমাবে? **Staff+:** Online Bayesian Updating / Multi-Armed Bandits (Thompson Sampling) কীভাবে সাধারণ A/B টেস্টের চেয়ে দ্রুত কনভার্সন বাড়ায়?", "**Staff+:** Thompson Sampling dynamically shifts traffic toward winning variants while quantifying uncertainty.") }], checklist: [t("Log-space যোগ ব্যবহৃত।", "Log-space arithmetic used."), t("Laplace smoothing চালু।", "Zero-count smoothing applied.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Log-Space Naive Bayes", "Mini Challenge: Mini Spam Scorer"), prompt: t("৩টি স্প্যাম ও ৩টি নরমাল বাক্য দিয়ে Laplace smoothing + log-prob সহ স্কোরার লেখো।", "Score a sentence as spam vs ham using smoothed log-probabilities."), hint: t("Pair with our Micro-Build `math-micro-bayes-spam-filter`!", "Use `math.log((c+1)/(N+V))`."), lang: "python", sampleSolution: `# log_prior + sum(math.log((word_count[w] + 1) / (total + V)))` },
      nextBridge: { text: t("এরপর শিখো **Entropy, KL Divergence, Cross-Entropy ও A/B Testing** — LLM লস ফাংশন ও p-hacking প্রতিরোধ!", "Next: Entropy, Cross-Entropy & A/B Testing!"), nextSlug: "math-information-theory-entropy-estimation", nextTitle: t("Entropy & A/B Testing", "Entropy & A/B Testing") },
    },
  },

  // =========================================================================
  // 10. Information Theory: Entropy, KL Divergence, Cross-Entropy & A/B Tests
  // =========================================================================
  {
    slug: "math-information-theory-entropy-estimation",
    stageId: 13,
    order: 4010,
    codeMode: "polyglot-backend",
    title: t(
      "Entropy, KL Divergence, Cross-Entropy ও A/B Testing (p-Hacking)",
      "Entropy, KL Divergence, Cross-Entropy & A/B Testing",
    ),
    shortTitle: t("Entropy & A/B Testing", "Entropy & A/B Testing"),
    summary: t(
      "Shannon Entropy মানে অনিশ্চয়তার মাপ, Cross-Entropy হলো প্রতিটি LLM-এর লস ফাংশন, `log(0)` ক্র্যাশ ফিক্স, এবং A/B টেস্টে p-hacking ও peeking ট্র্যাপ।",
      "Understand Shannon entropy, KL/cross-entropy loss powering LLMs, `log(0)` guards, and how to avoid p-hacking in A/B experiments.",
    ),
    readMinutes: 22,
    difficulty: "Advanced",
    prerequisites: ["math-probability-bayes-distributions"],
    whyItMatters: t(
      "LLM-এর **perplexity** ও **cross-entropy loss** সরাসরি Information Theory থেকে আসে! আর প্রোডাক্টে ভুল A/B টেস্টিং (`peeking`) করে ভুয়া ফিচার লঞ্চ করলে ব্যবসার লাখ লাখ টাকা নষ্ট হয়।",
      "Cross-entropy drives every modern LLM and classifier, while peeking at A/B tests multiplies false discoveries dramatically.",
    ),
    mentalModel: {
      heading: t("চমকের পরিমাণ (Surprise = `-log p`) ও ডাইস রোল", "Surprise Measured in Bits (`-log₂ p`)"),
      paragraphs: [
        t(
          "**Shannon Entropy (`H`):** একটি ফলাফল কতটা **অনিশ্চিত**। দু-পিঠেই ‘হেড’ থাকা কয়েনের Entropy = **`0 bits`** (কোনো চমক নেই)। সুষম কয়েনের Entropy = **`1 bit`** (সর্বোচ্চ চমক)! তাই পাসওয়ার্ডের শক্তি মাপা হয় bits of entropy-তে!",
          "**Entropy:** Expected surprise (`-Σ p log₂ p`). Certain events carry 0 bits; uniform random events maximize entropy.",
        ),
        t(
          "**Cross-Entropy Loss (`-Σ y log p̂`):** মডেল সঠিক উত্তরে `p̂ = 0.99` বললে লস প্রায় `0`; কিন্তু **আত্মবিশ্বাসের সাথে ভুল (`p̂ = 0.01`)** বললে লস আকাশছোঁয়া (`4.6`)!",
          "**Cross-Entropy:** Penalizes confident wrong predictions severely; optimizing it is equivalent to minimizing KL divergence from the true distribution.",
        ),
      ],
      analogy: t(
        "রোজ সকালে “সূর্য উঠেছে” খবরটি তোমাকে **০ বিট** নতুন তথ্য দেয়; কিন্তু “জুলাই মাসে ঢাকায় তুষারপাত হয়েছে” খবরটি বিশাল চমক (অনেক বিট তথ্য)!",
        "Telling you the sun rose gives ~0 bits of surprise; a snowstorm in July carries huge information content.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "তোমার LLM/ক্লাসিফায়ারে সঠিক ক্লাসের প্রবাবিলিটি রাউন্ড হয়ে **`p = 0.0`** এসেছে। সরাসরি `-math.log(p)` চালালে কী হবে?",
        "Your classifier outputs predicted probability `p = 0.0` for the true label. What happens when you compute `-math.log(p)`?",
      ),
      answer: t(
        "**`ValueError: math domain error` / `Infinity` → `NaN`!** তাই সবসময় `p`-কে **`clip(p, 1e-12, 1.0)`** করো অথবা লজিট থেকে সরাসরি `log_softmax` ব্যবহার করো!",
        "**Domain error / `+Inf` → `NaN`!** Always clamp `p` to `[1e-12, 1]` or compute `log_softmax` directly from logits.",
      ),
    },
    visualizerId: "geo-prob-scale",
    visualizerIntro: t("তথ্যের অনিশ্চয়তা ও লস কার্ভ কীভাবে স্কেল হয় দেখো।", "Explore logarithmic surprise and probability scaling."),
    codeExample: {
      title: t("Shannon Entropy & Safe Cross-Entropy Loss", "Entropy & Clamped Cross-Entropy"),
      description: t("পাসওয়ার্ড এনট্রপি হিসাব এবং `log(0)`-সেফ ক্রস-এনট্রপি লস।", "Safe bit entropy and clamped binary cross-entropy."),
      python: {
        code: `import math

def entropy_bits(probs: list[float]) -> float:
    return -sum(p * math.log2(p) for p in probs if p > 0.0)

def safe_cross_entropy(y_true: float, y_pred: float, eps: float = 1e-12) -> float:
    p = min(max(y_pred, eps), 1.0 - eps)
    return -(y_true * math.log(p) + (1.0 - y_true) * math.log(1.0 - p))

print("Fair coin entropy:", entropy_bits([0.5, 0.5]), "bits")
print("Safe CE (p=0.0, y=1):", round(safe_cross_entropy(1.0, 0.0), 2))`,
        note: t("প্রোডাকশন ট্রেনিংয়ে `BCEWithLogitsLoss` ব্যবহার করো — এটি আরও স্থিতিশীল!", "Prefer fused logit losses (`BCEWithLogitsLoss`) over manual `log(sigmoid(x))`."),
        runCmd: "python3 entropy.py",
      },
      go: {
        code: `func entropyBits(probs []float64) float64 {
    h := 0.0
    for _, p := range probs {
        if p > 0 { h -= p * math.Log2(p) }
    }
    return h
}`,
        note: t("`p == 0` স্কিপ করো কারণ `lim(p→0) p log(p) = 0`।", "Skip zero probabilities by continuity."),
        runCmd: "go run main.go",
      },
      typescript: {
        code: `const entropy = (ps: number[]) =>
  -ps.reduce((s, p) => (p > 0 ? s + p * Math.log2(p) : s), 0);`,
        note: t("পাসওয়ার্ড স্ট্রেংথ চেকারে `length * log2(charsetSize)` দিয়ে bits মাপা হয়।", "Password entropy: `len * log2(alphabet)`. "),
        runCmd: "npx tsx entropy.ts",
      },
    },
    keyTakeaways: [
      { title: t("Clamp before `log(p)`", "Guard `log(0)`"), detail: t("`log(0)` মানেই `NaN` ক্র্যাশ।", "Use fused `log_softmax` / clamped `eps`.") },
      { title: t("No peeking in A/B tests", "Fix sample size upfront"), detail: t("প্রতিদিন p-value দেখে `p < 0.05` হলে থামানো মানেই False Positive ৩–৫× বাড়ানো!", "Stopping early inflates false-positive rates severely.") },
      { title: t("KL ≥ 0 always", "Distribution drift"), detail: t("MLOps-এ প্রোডাকশন ডেটা ড্রিফট ধরতে KL/PSI ব্যবহার হয়।", "Monitor KL/PSI for live data drift.") },
    ],
    tradeoffColumns: ["Metric", "Symmetric?", "Use Case"],
    tradeoffs: [
      { label: t("KL Divergence `D(P||Q)`", "KL Divergence"), c: t("না (`P||Q ≠ Q||P`)", "Asymmetric"), rust: t("`Q=0` হলে ∞", "Explodes if Q=0"), csharp: t("Loss & RLHF penalty", "Training / Drift") },
      { label: t("Jensen-Shannon (JS)", "JS Divergence"), c: t("হ্যাঁ (`[0, 1]`)", "Symmetric & bounded"), rust: t("হালকা বেশি হিসাব", "Extra avg step"), csharp: t("Monitoring Dashboards", "Drift alerts") },
    ],
    quiz: [
      { id: "math-l10-q1", question: t("একটি ১০-অক্ষরের পাসওয়ার্ড যেখানে শুধু ছোট হাতের `a–z` (26টি অক্ষর) আছে, তার সর্বোচ্চ এনট্রপি কত?", "Approximate max entropy of a 10-char random lowercase (`26` chars) password?"), options: [t("`10 bits`", "`10 bits`"), t("`~47 bits` (`10 × log2(26)`)", "`~47 bits` (`10 × log2(26)`)"), t("`260 bits`", "`260 bits`"), t("`2 bits`", "`2 bits`")], correctIndex: 1, explanation: t("`log₂(26) ≈ 4.7 bits/char`, তাই ১০ অক্ষরে `~47 bits`। স্ট্রং পাসওয়ার্ডে ≥ 70–80 bits রাখা উচিত।", "Entropy grows linearly with length and logarithmically with alphabet size.") },
      { id: "math-l10-q2", question: t("A/B টেস্টে প্রতিদিন ড্যাশবোর্ড দেখে যেই `p < 0.05` হবে সাথে সাথে লঞ্চ করে দিলে কী হয়?", "What goes wrong if you peek at an A/B test daily and stop the moment `p < 0.05`?"), options: [t("সবসময় সঠিক ফল", "Always valid"), t("False positive রেট ৫% থেকে বেড়ে ২০–৩০%+ হয়ে যায় (p-hacking)!", "Massive false-positive inflation (p-hacking)"), t("ট্রাফিক কমে যায়", "Traffic drops"), t("সার্ভার ক্র্যাশ", "Server crash")], correctIndex: 1, explanation: t("টেস্ট শুরুর আগেই স্যাম্পল সাইজ ঠিক করতে হয় (অথবা sequential testing ব্যবহার করতে হয়)।", "Pre-commit sample size or use always-valid sequential testing.") },
      { id: "math-l10-q3", question: t("LLM-এর **Perplexity** আসলে কী?", "What is LLM perplexity mathematically?"), options: [t("সার্ভারের RAM ব্যবহার", "RAM usage"), t("`exp(Cross-Entropy Loss)` — পরের টোকেনের কার্যকর পছন্দসংখ্যা", "`exp(Cross-Entropy Loss)` — effective branching factor"), t("ল্যাটেন্সি (ms)", "Latency in ms"), t("টোকেন কাউন্ট", "Token count")], correctIndex: 1, explanation: t("Perplexity = `10` মানে মডেল গড়ে ১০টি সমান সম্ভাব্য শব্দের মধ্যে সিদ্ধান্ত নিচ্ছে।", "Lower perplexity indicates sharper next-token predictions.") },
      { id: "math-l10-q4", question: t("`KL(P || Q)` এবং `KL(Q || P)` কি সমান?", "Is KL divergence symmetric (`KL(P||Q) == KL(Q||P)`)?"), options: [t("হ্যাঁ", "Yes"), t("না, এটি অপ্রতিসম (asymmetric)", "No, it is asymmetric"), t("সবসময় ০", "Always 0"), t("সবসময় ১", "Always 1")], correctIndex: 1, explanation: t("দিক বদলালে অর্থ বদলে যায় (`forward` vs `reverse` KL)।", "It is a divergence, not a true distance metric.") },
    ],
    furtherReading: [REF_BISHOP, REF_MML_BOOK],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("মূল শব্দ:", "Terms:"), terms: [{ term: "Entropy", meaning: t("গড় অনিশ্চয়তা (`bits`)।", "Average uncertainty.") }, { term: "Cross-Entropy", meaning: t("সত্য ও অনুমানের মধ্যকার গড় লস।", "Negative log-likelihood loss.") }, { term: "p-Hacking", meaning: t("একাধিক চেক/পিকিংয়ে ভুয়া ফলাফল।", "False discovery via repeated peeking.") }] },
      naiveExample: { heading: t("Naive Bug: Unclamped `math.log(p)`", "Naive Bug: Domain Error on Zero Prob"), intro: t("একটি নিশ্চিত ভুল পূর্বাভাসে পুরো ট্রেনিং ক্র্যাশ!", "Domain error crashes batch."), lang: "python", code: `loss = -math.log(0.0)`, output: `ValueError: math domain error`, whyItFailed: [t("`log(0)` অসংজ্ঞায়িত (`-∞`)।", "Logarithm undefined at zero.")] },
      microSteps: [
        { stepTitle: t("১. Prob Clamp করো", "1. Clamp `p`"), explain: t("`eps = 1e-12` দিয়ে সুরক্ষা দাও।", "Avoid `log(0)` cleanly."), lang: "python", code: "p = min(max(p, 1e-12), 1 - 1e-12)", output: "verified", breakdown: [t("নিরাপদ লস", "Finite loss")] },
      ],
      traps: [
        { title: t("Trap 1: Confusing Statistical & Practical Significance", "Tiny Effect at Huge Sample Size"), severity: "perf", lang: "python", incorrectCode: `if p_value < 0.05: ship_feature() # +0.01% lift at N=10M!`, errorOutput: `Shipping costly complexity for negligible real-world gain!`, correctCode: `if p_value < 0.05 and effect_size >= min_detectable_effect: ship()`, explanation: t("সবসময় `p-value`-এর সাথে **Effect Size / Confidence Interval** দেখো।", "Pair significance with practical business lift.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("ফলো-আপ:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Senior:** ১০০টি A/B টেস্ট একসাথে চালালে `p < 0.05` নিয়মে কয়টি ভুয়া ‘বিজয়ী’ বেরোবে? (৫টি — Multiple Testing Correction / Bonferroni/FDR দরকার!) **Staff+:** LLM Alignment (DPO/PPO)-এ KL penalty কেন মডেলকে ‘gibberish’ তৈরি করা থেকে আটকায়?", "**Staff+:** KL penalty anchors the fine-tuned policy near the base distribution to prevent reward hacking.") }], checklist: [t("`log` ইনপুট clamped বা logit-based।", "No raw `log(0)`."), t("A/B স্যাম্পল সাইজ আগে নির্ধারিত।", "Sample size fixed upfront.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: A/B Sample Size Estimator", "Mini Challenge: Required Sample Size"), prompt: t("বেসলাইন কনভার্সন `5%` থেকে `5.5%` (+0.5%) ধরতে আনুমানিক কত ইউজার প্রতি গ্রুপে লাগবে তা Python-এ বের করো।", "Estimate per-variant sample size for a 5% → 5.5% conversion test (80% power, α=0.05)."), hint: t("Rule of thumb: $n \\approx 16 \\cdot p(1-p) / \\delta^2$।", "Try `16 * 0.05 * 0.95 / (0.005 ** 2)`."), lang: "python", sampleSolution: `print(int(16 * 0.05 * 0.95 / (0.005 ** 2)))  # ~30,400 per variant` },
      nextBridge: { text: t("এবার শেষ মডিউল — **Practical Engineering Math (IEEE-754, Log-Sum-Exp & Capacity/SLO Math)**!", "Next: Practical Engineering Math — Floating-Point Stability & Capacity/SLO!"), nextSlug: "math-floating-point-numerical-stability", nextTitle: t("Floating-Point & Stability", "Floating-Point & Stability") },
    },
  },

  // =========================================================================
  // 11. Practical Engineering Math: IEEE-754, Numerical Stability & Quantization
  // =========================================================================
  {
    slug: "math-floating-point-numerical-stability",
    stageId: 13,
    order: 4011,
    codeMode: "polyglot-backend",
    title: t(
      "IEEE-754 Floating-Point, Numerical Stability ও AI Quantization",
      "IEEE-754 Floating-Point, Numerical Stability & AI Quantization",
    ),
    shortTitle: t("Floating-Point & Stability", "Floating-Point & Stability"),
    summary: t(
      "কেন `0.1 + 0.2 !== 0.3`, Catastrophic Cancellation, Softmax ও Log-Sum-Exp ট্রিক, Kahan Summation, এবং `FP32`/`FP16`/`BF16`/`INT8` AI Quantization।",
      "Understand IEEE-754 rounding, catastrophic cancellation, the Log-Sum-Exp trick, Kahan summation, and FP16/BF16/INT8 precision trade-offs.",
    ),
    readMinutes: 24,
    difficulty: "Advanced",
    prerequisites: ["math-information-theory-entropy-estimation"],
    whyItMatters: t(
      "টাকার হিসাবে `float` ব্যবহার করলে পয়সা হারিয়ে অডিট ফেল হয়; আর LLM Softmax-এ `exp(1000)` করলে `NaN` হয়ে পুরো ইনফারেন্স সার্ভার ক্র্যাশ করে!",
      "Using floats for money breaks financial ledgers; naive `exp(x)` in softmax overflows to `NaN` in LLM inference engines.",
    ),
    mentalModel: {
      heading: t("বাইনারি রুলারে দশমিক মাপা & Log-Sum-Exp শিফট", "Binary Rulers & Shift-Invariant Softmax"),
      paragraphs: [
        t(
          "**IEEE-754:** কম্পিউটার সংখ্যা রাখে বেস-২ (binary) এ। ঠিক যেমন `1/3 = 0.3333...` দশমিকে শেষ হয় না, তেমনি **`0.1` বাইনারিতে অসীম!** তাই আর্থিক হিসাবে সবসময় **Integer Cents/Poisha বা `Decimal`** ব্যবহার করো।",
          "**IEEE-754 Binary Fractions:** `0.1` repeats infinitely in base-2. Always store money as integer minor units (cents/paisa) or base-10 `Decimal`.",
        ),
        t(
          "**Log-Sum-Exp Trick:** `softmax(x) = softmax(x - max(x))`! প্রতিটি সংখ্যা থেকে `max(x)` বিয়োগ করলে সর্বোচ্চ মান `exp(0) = 1.0` থাকে — তাই কখনোই `exp(1000) = Inf` হয়ে `NaN` হয় না!",
          "**Shift-Invariant Softmax:** Subtracting `max(x)` before `exp` changes nothing mathematically while completely eliminating overflow.",
        ),
        t(
          "**AI Quantization:** `FP32` (4B) → `BF16` (2B, একই exponent range!) → `INT8`/`INT4` (1B/0.5B)। মেমরি ২–৪× কমে এবং GPU স্পিড অনেক বাড়ে!",
          "**Quantization:** `BF16` keeps `FP32`'s wide exponent range in half the bytes; `INT8`/`INT4` cut LLM VRAM dramatically.",
        ),
      ],
      analogy: t(
        "১০,০০,০০০ জন মানুষের উচ্চতা একত্রে যোগ করার সময় ছোট ছোট দশমিক অংশ বড় সংখ্যার নিচে হারিয়ে যায় — **Kahan Summation** সেই হারিয়ে যাওয়া ‘খুচরা’ অংশ আলাদা করে বাঁচিয়ে রাখে!",
        "Adding tiny pennies onto a million-dollar float loses the pennies—Kahan summation tracks the lost dust in a separate pocket.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "JavaScript / Python-এ **`softmax([1000, 1001, 1002])`** চালালে সরাসরি `exp(x) / sum(exp(x))` কী রিটার্ন করবে?",
        "What does naive `softmax([1000, 1001, 1002])` return in IEEE-754 float64?",
      ),
      answer: t(
        "**`[NaN, NaN, NaN]`!** কারণ `exp(1000) = Infinity`, এবং `Infinity / Infinity = NaN`! সমাধান: আগে `m = max(x) = 1002` বিয়োগ করে `exp([-2, -1, 0])` হিসাব করো!",
        "**`[NaN, NaN, NaN]`!** Because `exp(1000)` overflows to `Infinity`, yielding `Inf / Inf = NaN`. Subtract `max(x)` first!",
      ),
    },
    visualizerId: "geo-prob-scale",
    visualizerIntro: t("Precision ও ডাইনামিক রেঞ্জের পার্থক্য অনুভব করো।", "Explore dynamic range and precision trade-offs."),
    codeExample: {
      title: t("Stable Softmax + Money-Safe Integer Math", "Overflow-Proof Softmax & Safe Money"),
      description: t("LLM ইনফারেন্সে ব্যবহৃত Log-Sum-Exp শিফট এবং `0.1+0.2` এর স্থায়ী সমাধান।", "Numerically stable softmax and exact currency math."),
      python: {
        code: `import math
from decimal import Decimal

def stable_softmax(logits: list[float]) -> list[float]:
    m = max(logits)
    exps = [math.exp(x - m) for x in logits]
    s = sum(exps)
    return [e / s for e in exps]

print("Stable softmax:", [round(p, 4) for p in stable_softmax([1000, 1001, 1002])])
print("Exact Decimal:", Decimal("0.1") + Decimal("0.2") == Decimal("0.3"))  # True!`,
        note: t("কখনোই `a == b` দিয়ে float তুলনা করবে না — `math.isclose(a, b, rel_tol=1e-9)` ব্যবহার করো!", "Use `math.isclose` for float comparisons and `Decimal`/int minor units for money."),
        runCmd: "python3 stability.py",
      },
      go: {
        code: `func stableSoftmax(xs []float64) []float64 {
    m := xs[0]
    for _, x := range xs[1:] { if x > m { m = x } }
    out, sum := make([]float64, len(xs)), 0.0
    for i, x := range xs { out[i] = math.Exp(x - m); sum += out[i] }
    for i := range out { out[i] /= sum }
    return out
}`,
        note: t("এটি `xs = [10000, 10001]`-এও নিখুঁত উত্তর দেয়।", "Safe for arbitrarily large logits."),
        runCmd: "go run main.go",
      },
      typescript: {
        code: `const stableSoftmax = (xs: number[]) => {
  const m = Math.max(...xs);
  const exps = xs.map((x) => Math.exp(x - m));
  const sum = exps.reduce((a, b) => a + b, 0);
  return exps.map((e) => e / sum);
};`,
        note: t("টাকার হিসাব JS-এ সবসময় **poisha/cents (integer)** হিসেবে রাখো!", "Represent currency as integer cents in JS/TS."),
        runCmd: "npx tsx stability.ts",
      },
    },
    keyTakeaways: [
      { title: t("Money ≠ `float`", "Use int cents / Decimal"), detail: t("`0.1 + 0.2 !== 0.3` — অডিট বাগ এড়াতে int বা Decimal।", "Never store financial balances in IEEE-754 floats.") },
      { title: t("Subtract `max(x)` in Softmax", "Log-Sum-Exp stability"), detail: t("`exp(1000)` overflow মুহূর্তেই বন্ধ করে।", "Eliminates `Inf/Inf = NaN`.") },
      { title: t("`BF16` > `FP16` for training", "Wider exponent range"), detail: t("`BF16` তে `FP32`-এর মতোই রেঞ্জ থাকে, তাই grad overflow কম।", "Preferred on modern GPUs/TPUs.") },
    ],
    tradeoffColumns: ["Format", "Bytes", "Best For"],
    tradeoffs: [
      { label: t("`FP32`", "FP32"), c: t("4 bytes", "4B"), rust: t("ধীর ও বেশি VRAM", "High VRAM"), csharp: t("Exact ML / Master weights", "Baseline") },
      { label: t("`BF16` / `INT8`", "BF16 / INT8"), c: t("2B / 1B", "2B / 1B"), rust: t("সামান্য precision loss", "Tiny quant error"), csharp: t("LLM Training & Serving", "High throughput") },
    ],
    quiz: [
      { id: "math-l11-q1", question: t("JavaScript-এ `0.1 + 0.2 === 0.3` এর মান কী?", "What does `0.1 + 0.2 === 0.3` return in IEEE-754 floating point?"), options: [t("`true`", "`true`"), t("`false` (`0.30000000000000004`)", "`false` (`0.30000000000000004`)"), t("`NaN`", "`NaN`"), t("`TypeError`", "`TypeError`")], correctIndex: 1, explanation: t("বেস-২ বাইনারিতে `0.1` ও `0.2` সসীমভাবে রাখা যায় না।", "Use integer cents or base-10 Decimal for money.") },
      { id: "math-l11-q2", question: t("`NaN === NaN` এর মান IEEE-754 অনুযায়ী কী?", "What is `NaN === NaN` under IEEE-754?"), options: [t("`true`", "`true`"), t("`false` (সবসময় `Number.isNaN()` ব্যবহার করো!)", "`false` (always use `isNaN()`)"), t("`null`", "`null`"), t("Exception", "Exception")], correctIndex: 1, explanation: t("IEEE-754 স্ট্যান্ডার্ড অনুযায়ী `NaN` নিজেরও সমান নয়!", "Always check with `isNaN` / `math.isnan`.") },
      { id: "math-l11-q3", question: t("Softmax-এ `x - max(x)` বিয়োগ করলে আউটপুটের সম্ভাব্যতা কেন বদলায় না?", "Why does subtracting `max(x)` leave softmax probabilities unchanged?"), options: [t("আনুমানিক মান", "Approximation"), t("`e^{-m}` লব ও হর উভয়েই গুণ হয়ে কাটাকাটি হয়ে যায়!", "Common factor `e^{-m}` cancels in numerator & denominator"), t("GPU অটো ঠিক করে", "GPU magic"), t("সব মান 0 করে", "Zeroes values")], correctIndex: 1, explanation: t("এটি ১০০% গাণিতিকভাবে নিখুঁত, অথচ `exp()` overflow পুরোপুরি বন্ধ করে।", "Mathematically exact shift invariance.") },
      { id: "math-l11-q4", question: t("LLM ট্রেনিংয়ে `FP16`-এর চেয়ে `BF16` কেন বেশি জনপ্রিয়?", "Why is `BF16` often preferred over `FP16` for LLM training?"), options: [t("কম মেমরি (1B)", "Smaller (1B)"), t("`FP32`-এর সমান বিশাল exponent range থাকায় overflow/underflow কম হয়", "Matches FP32 exponent range, slashing overflow risk"), t("সব CPU-তে চলে", "Runs everywhere"), t("নিখুঁত দশমিক", "Exact decimals")], correctIndex: 1, explanation: t("`BF16` তে `FP16`-এর চেয়ে অনেক কম লস-স্কেলিং ঝামেলা।", "Avoids frequent gradient scaling headaches.") },
    ],
    furtherReading: [REF_GOLDBERG, REF_MML_BOOK],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("মূল শব্দ:", "Terms:"), terms: [{ term: "ULP", meaning: t("একটি float সংখ্যার পরের সংখ্যার মধ্যকার ক্ষুদ্রতম ব্যবধান।", "Unit in the last place.") }, { term: "Cancellation", meaning: t("প্রায় সমান দুটি বড় সংখ্যা বিয়োগ করলে precision হারানো।", "Loss of significant digits when subtracting nearby numbers.") }, { term: "Log-Sum-Exp", meaning: t("Overflow-মুক্ত `log(Σe^x)`।", "Shift-invariant stable log-sum-exp.") }] },
      naiveExample: { heading: t("Naive Bug: `(1e16 + 1) - 1e16`", "Naive Bug: Catastrophic Cancellation"), intro: t("`1` যেন হাওয়ায় মিলিয়ে গেল!", "Precision disappears silently."), lang: "python", code: `print((1e16 + 1.0) - 1e16)`, output: `0.0  # expected 1.0!`, whyItFailed: [t("float64 মাত্র ~15–17 ডিজিট রাখতে পারে; `1.0` রাউন্ড হয়ে বাদ পড়েছে।", "Exponent gap exceeds 53-bit significand.")] },
      microSteps: [
        { stepTitle: t("১. Kahan / Pairwise Sum", "1. Guard Sums"), explain: t("অনেক float যোগ করতে `math.fsum` ব্যবহার করো।", "Use compensated summation (`math.fsum`)."), lang: "python", code: "total = math.fsum(values)", output: "verified", breakdown: [t("জিরো ড্রিফট", "High accuracy")] },
      ],
      traps: [
        { title: t("Trap 1: Comparing Money Floats With `==`", "Broken Payment Check"), severity: "security", lang: "typescript", incorrectCode: `if (paidAmount === 0.1 + 0.2) completeOrder();`, errorOutput: `Valid payments rejected due to 0.30000000000000004!`, correctCode: `if (paidCents === 30) completeOrder();`, explanation: t("সর্বদা integer minor units (`cents`/`paisa`) ব্যবহার করো।", "Never use floats for payment reconciliation.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("ফলো-আপ:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Senior:** `10^8` float যোগ করার সময় সরল `for` লুপ বনাম `math.fsum` / Pairwise summation-এ এরর গ্রোথ ($O(n\\epsilon)$ বনাম $O(\\sqrt{n}\\epsilon)$)। **Staff+:** ৭০B LLM-কে `INT4` (AWQ/GPTQ) quantize করলে কত VRAM লাগে (~35–42 GB) এবং perplexity কতটুকু বাড়ে?", "**Staff+:** 4-bit weight quantization shrinks VRAM ~4× while preserving quality on calibrated outliers.") }], checklist: [t("টাকার হিসাবে int/Decimal।", "Money in int/Decimal."), t("Softmax-এ `max(x)` শিফট।", "Stable softmax used.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Kahan Summation", "Mini Challenge: Kahan Sum"), prompt: t("`[1e16, 1.0, -1e16]` যোগ করে সরল `sum` বনাম `math.fsum`-এর পার্থক্য দেখাও।", "Compare naive summation vs `math.fsum` on `[1e16, 1.0, -1e16]`."), hint: t("`sum` দেবে `0.0`, `math.fsum` দেবে `1.0`!", "Try both in Python."), lang: "python", sampleSolution: `import math; xs=[1e16, 1.0, -1e16]; print(sum(xs), math.fsum(xs))` },
      nextBridge: { text: t("এবার কোর্সের শেষ ও সবচেয়ে কাজের লেসন — **Capacity Planning, Little’s Law, Amdahl’s Law ও Tail Latency (`P99`) Math**!", "Final Lesson: Capacity, Little’s Law, Amdahl’s Law & SLO Error Budgets!"), nextSlug: "math-capacity-queueing-slo-engineering", nextTitle: t("Capacity & SLO Math", "Capacity & SLO Math") },
    },
  },

  // =========================================================================
  // 12. Practical Engineering Math: Little's Law, Amdahl's Law & Tail Latency
  // =========================================================================
  {
    slug: "math-capacity-queueing-slo-engineering",
    stageId: 13,
    order: 4012,
    codeMode: "polyglot-backend",
    title: t(
      "Capacity Math: Little’s Law, Amdahl’s Law, P99 Tail Latency ও SLO Budgets",
      "Capacity Math: Little’s Law, Amdahl’s Law, P99 & SLO Budgets",
    ),
    shortTitle: t("Capacity & SLO Math", "Capacity & SLO Math"),
    summary: t(
      "কতগুলো সার্ভার বা DB কানেকশন লাগবে (`L = λW`), CPU কোর বাড়ালেও স্পিড কেন বাড়ে না (Amdahl’s Law), Fan-out `P99` গুণিতক বিস্ফোরণ এবং `99.9%` SLO Error Budget।",
      "Size pools with Little’s Law (`L = λW`), find speedup ceilings with Amdahl’s Law, calculate fan-out tail latency & SLO error budgets.",
    ),
    readMinutes: 22,
    difficulty: "Advanced",
    prerequisites: ["math-probability-bayes-distributions"],
    whyItMatters: t(
      "সিস্টেম ডিজাইন ইন্টারভিউ ও আসল প্রোডাকশন ক্যাপাসিটি প্ল্যানিংয়ে অনুমান নয় — এই ৪টি সহজ সমীকরণ (`L=λW`, Amdahl, Fan-out P99, Error Budget) তোমাকে Staff/Principal ইঞ্জিনিয়ারের মতো চিন্তা করতে শেখায়!",
      "These four practical equations turn vague capacity guesses into defensible architecture decisions in design reviews and production.",
    ),
    mentalModel: {
      heading: t("টোল প্লাজার গাড়ি (Little’s Law) ও চেইনের দুর্বলতম লিংক (P99)", "Toll-Plaza Cars & Fan-Out Tail Latency"),
      paragraphs: [
        t(
          "**Little’s Law (`L = λ × W`):** সিস্টেমে গড়ে কয়টি রিকোয়েস্ট একসাথে থাকবে (`L`) = প্রতি সেকেন্ডে আগমন (`λ`) × গড় সময় (`W`)! যেমন: `200 req/s × 0.05s = 10` টি কনকারেন্ট কানেকশন!",
          "**Little’s Law (`L = λW`):** Average in-flight concurrency equals arrival rate times average latency—instant sizing for DB/HTTP pools.",
        ),
        t(
          "**Amdahl’s Law:** প্রোগ্রামের **১০% অংশ** যদি সিরিয়াল (লক/DB) থাকে, তবে ১,০০০ কোর দিলেও স্পিড কখনোই **১০×-এর বেশি** হবে না (`1 / 0.10 = 10`)!",
          "**Amdahl’s Law:** The unparallelizable serial fraction $s$ caps maximum speedup strictly at $1/s$ no matter how many cores you add.",
        ),
        t(
          "**Fan-Out P99:** ১টি পেজ রেন্ডার করতে যদি **২০টি মাইক্রোসার্ভিস** প্যারালালে কল হয় (প্রতিটির P99 = `1%` স্লো), তবে **অন্তত ১টি স্লো হওয়ার সম্ভাবনা = `1 - 0.99²⁰ ≈ 18.2%`**!",
          "**Tail-Latency Amplification:** Calling $k$ independent backends in parallel means the chance *at least one* hits its tail latency grows as $1 - (1 - p)^k$!",
        ),
      ],
      analogy: t(
        "একটি দোকানে প্রতি মিনিটে ২ জন আসে আর প্রতিজন ১০ মিনিট থাকে → ভেতরে গড়ে **২০ জন** (`2 × 10`) থাকবেই! চেয়ার ২০টার কম হলেই লাইন বাইরে চলে যাবে!",
        "2 customers/min staying 10 min each means ~20 customers inside (`L = λW`). Fewer than 20 seats guarantees a growing queue!",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "তোমার API-র SLO হলো **`99.9%` availability** (মাসে)। পুরো ৩০ দিনে মোট কত মিনিট ডাউনটাইম অনুমোদিত (Error Budget)?",
        "Your API promises **`99.9%` monthly availability**. How many minutes of total downtime per 30-day month are allowed?",
      ),
      answer: t(
        "মাত্র **`43.2 মিনিট`** (`43,200 × 0.001`)! আর **`99.99%`** মানে মাসে মাত্র **`4.3 মিনিট`** — যা ম্যানুয়াল রোলব্যাক দিয়ে অসম্ভব!",
        "Just **`43.2 minutes/month`**! At `99.99%`, it drops to **`4.3 minutes/month`**—requiring automated failover and rollbacks.",
      ),
    },
    visualizerId: "rate-limiter",
    visualizerIntro: t("রিকোয়েস্ট রেট ও কিউয়িং কনকারেন্সি কীভাবে জমে দেখো।", "See arrival rate, concurrency, and backpressure live."),
    codeExample: {
      title: t("Staff Engineer’s Capacity Calculator (Python / Go / TS)", "Capacity, Amdahl & SLO Calculator"),
      description: t("ইন্টারভিউ ও আর্কিটেকচার রিভিউতে ৪টি আসল হিসাব।", "Four equations every senior/staff engineer keeps handy."),
      python: {
        code: `def littles_law_concurrency(rps: float, latency_sec: float) -> float:
    return rps * latency_sec

def amdahls_max_speedup(parallel_fraction: float, cores: int) -> float:
    s = 1.0 - parallel_fraction
    return 1.0 / (s + parallel_fraction / cores)

def fanout_tail_prob(single_slow_prob: float, calls: int) -> float:
    return 1.0 - (1.0 - single_slow_prob) ** calls

def monthly_error_budget_min(slo_percent: float) -> float:
    return 30 * 24 * 60 * (1.0 - slo_percent / 100.0)

print("Pool needed (500 rps, 40ms):", littles_law_concurrency(500, 0.04))
print("Amdahl (90% parallel, 64 cores):", round(amdahls_max_speedup(0.90, 64), 2), "x")
print("Fan-out P99 (20 calls):", round(fanout_tail_prob(0.01, 20) * 100, 1), "%")
print("99.9% budget:", monthly_error_budget_min(99.9), "min/month")`,
        note: t("প্রোডাকশনে `L = λW` এর সাথে সবসময় **২×–৩× বার্স্ট হেডরুম** যোগ করো!", "Add 2×–3× peak headroom above average Little's Law concurrency."),
        runCmd: "python3 capacity_math.py",
      },
      go: {
        code: `func fanoutSlowProb(p float64, calls int) float64 {
    return 1.0 - math.Pow(1.0-p, float64(calls))
}`,
        note: t("Fan-out যত বেশি, p99 তত দ্রুত খারাপ হয় — hedged requests বা caching ভাবো।", "Mitigate fan-out tails with caching, timeouts, or hedged requests."),
        runCmd: "go run main.go",
      },
      typescript: {
        code: `const errorBudgetMin = (slo: number) => 30 * 24 * 60 * (1 - slo / 100);
console.log("99.95%:", errorBudgetMin(99.95).toFixed(1), "min/month");`,
        note: t("SLO যতগুলো `9` বাড়াবে, কস্ট সূচকীয়ভাবে বাড়বে!", "Every extra nine of reliability multiplies infrastructure cost."),
        runCmd: "npx tsx slo.ts",
      },
    },
    keyTakeaways: [
      { title: t("`L = λW` sizes pools", "Little's Law"), detail: t("ল্যাটেন্সি ২× বাড়লে কানেকশন পুল চাহিদাও ২× বাড়ে!", "Slow DB queries silently exhaust thread/DB pools.") },
      { title: t("Amdahl caps cores", "Serial bottleneck rules"), detail: t("আগে সিরিয়াল লক কমাও, তারপর কোর বাড়াও।", "Optimize serial contention before scaling out.") },
      { title: t("Fan-out compounds P99", "Tail amplification"), detail: t("`1 - (1 - p)^k` ধরে ২০ কল মানেই ১৮%+ স্লো রিকোয়েস্ট!", "Keep synchronous fan-out depth shallow.") },
    ],
    tradeoffColumns: ["SLO Target", "Monthly Budget", "Typical Cost"],
    tradeoffs: [
      { label: t("`99.9%` (Three 9s)", "99.9%"), c: t("43.2 min/mo", "43.2 min"), rust: t("Standard", "Moderate"), csharp: t("B2B SaaS / APIs", "Default") },
      { label: t("`99.99%` (Four 9s)", "99.99%"), c: t("4.3 min/mo", "4.3 min"), rust: t("Multi-AZ auto failover", "High"), csharp: t("Payments / Core Infra", "Critical path") },
    ],
    quiz: [
      { id: "math-l12-q1", question: t("একটি সার্ভিসে `1,000 req/s` আসে এবং গড় ল্যাটেন্সি `200ms`। Little’s Law (`L = λW`) অনুযায়ী গড়ে কয়টি রিকোয়েস্ট একসাথে in-flight থাকবে?", "At `1,000 req/s` and `200ms` avg latency, how many requests are concurrently in-flight?"), options: [t("`20`", "`20`"), t("`200` (`1000 × 0.2`)", "`200` (`1000 × 0.2`)"), t("`5,000`", "`5,000`"), t("`2,000`", "`2,000`")], correctIndex: 1, explanation: t("একক মিলিয়ে হিসাব: `200ms = 0.2s`, তাই `1000 × 0.2 = 200` কনকারেন্ট রিকোয়েস্ট!", "Always convert milliseconds to seconds first.") },
      { id: "math-l12-q2", question: t("কোনো কাজের **২০% অংশ** সম্পূর্ণ সিরিয়াল (প্যারালাল করা যায় না)। অসীম CPU কোর দিলেও সর্বোচ্চ স্পিডআপ কত?", "If 20% of a job is strictly serial, what is the maximum theoretical speedup with infinite cores?"), options: [t("`∞`", "`∞`"), t("`5×` (`1 / 0.20`)", "`5×` (`1 / 0.20`)"), t("`20×`", "`20×`"), t("`80×`", "`80×`")], correctIndex: 1, explanation: t("Amdahl’s Law: `1 / s = 1 / 0.20 = 5×`।", "The serial fraction creates a hard ceiling.") },
      { id: "math-l12-q3", question: t("`10M` ডেইলি অ্যাক্টিভ ইউজার দিনে গড়ে `10`টি রিকোয়েস্ট পাঠালে আনুমানিক গড় QPS কত (`1 day ≈ 10⁵ sec`)?", "Back-of-the-envelope QPS for `10M` DAU × `10` req/day (`86,400s ≈ 10^5s`)?"), options: [t("`10 QPS`", "`10 QPS`"), t("`~1,000 QPS` (exact `~1,157`)", "`~1,000 QPS` (exact `~1,157`)"), t("`100,000 QPS`", "`100,000 QPS`"), t("`10M QPS`", "`10M QPS`")], correctIndex: 1, explanation: t("`100M / 10⁵ = 1,000 QPS` — আর পিক আওয়ারে ২×–৫× ধরে ডিজাইন করো!", "Always keep `1 day ≈ 10^5s` handy for quick sanity checks.") },
      { id: "math-l12-q4", question: t("`99.99%` SLO-তে মাসে কত মিনিট ডাউনটাইম অনুমোদিত?", "What is the monthly error budget for `99.99%` availability?"), options: [t("`43.2 min`", "`43.2 min`"), t("`4.3 min`", "`4.3 min`"), t("`432 min`", "`432 min`"), t("`0.4 min`", "`0.4 min`")], correctIndex: 1, explanation: t("`30 × 24 × 60 × 0.0001 = 4.32 minutes`!", "Each extra 9 divides the allowed downtime by 10.") },
    ],
    furtherReading: [REF_SRE_BOOK, REF_GOLDBERG],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("মূল শব্দ:", "Terms:"), terms: [{ term: "Little’s Law", meaning: t("`L = λW` — গড় কনকারেন্সি।", "Average in-flight concurrency.") }, { term: "Amdahl’s Law", meaning: t("সিরিয়াল অংশ দ্বারা সীমিত স্পিডআপ।", "Serial ceiling on parallel speedup.") }, { term: "Error Budget", meaning: t("`100% - SLO` অনুমোদিত ডাউনটাইম।", "Allowed unreliability window.") }] },
      naiveExample: { heading: t("Naive Bug: Ignoring Latency Spike in Pool Sizing", "Naive Bug: Under-Sized DB Pool"), intro: t("DB স্লো হতেই পুল ১০০% ভর্তি!", "Queues spiral upward non-linearly."), lang: "python", code: `# 500 rps, normal latency 10ms -> L = 5 conns (pool=10 OK)\n# DB slows to 200ms -> L = 100 conns -> pool=10 EXHAUSTED!`, output: `Timeout cascade across all microservices!`, whyItFailed: [t("ল্যাটেন্সি ২০× বাড়লে Little's Law অনুযায়ী প্রয়োজনীয় কানেকশনও ২০× বাড়ে!", "Pool demand scales linearly with latency spikes.")] },
      microSteps: [
        { stepTitle: t("১. Average → Peak হিসাব", "1. Peak Factor"), explain: t("গড় QPS-কে ৩× গুণ করে পিক লোড নাও।", "Plan for bursts, not daily averages."), lang: "python", code: "peak_qps = avg_qps * 3.0", output: "verified", breakdown: [t("বার্স্ট সেফ", "Headroom built in")] },
        { stepTitle: t("২. Timeout + Load Shedding", "2. Bound Queues"), explain: t("কিউ আনবাউন্ডেড রাখবে না — দ্রুত `429`/`503` দাও।", "Shed load before memory dies."), lang: "python", code: "if inflight > max_cap: return 503", output: "verified", breakdown: [t("ক্যাসকেড রোধ", "Graceful degradation")] },
      ],
      traps: [
        { title: t("Trap 1: Optimizing the Fast Parallel Part", "Ignoring Amdahl's Serial Bottleneck"), severity: "perf", lang: "go", incorrectCode: `// Adding 128 goroutines around one global sync.Mutex!`, errorOutput: `Throughput actually drops due to lock contention!`, correctCode: `// Shard the lock or remove the serial bottleneck first`, explanation: t("লক সিরিয়াল অংশ বাড়ালে কোর বাড়ানো উল্টো ক্ষতি করে।", "Measure lock contention before adding workers.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("ফলো-আপ:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Senior:** ১০০টি ডাউনস্ট্রিম কলের ক্ষেত্রে কীভাবে `P99` ফ্যান-আউট কমাবে? **Staff+:** Error Budget শেষ হয়ে গেলে (burn rate > 14×) Google SRE অনুযায়ী ফিচার লঞ্চ ফ্রিজ করে কোন কাজগুলো প্রায়োরিটি পায়?", "**Staff+:** Multi-window burn-rate alerts trigger reliability sprints when error budget burns too fast.") }], checklist: [t("`L = λW` দিয়ে পুল সাইজ যাচাইকৃত।", "Pools sized with peak `λW`."), t("Fan-out depth সীমিত।", "Shallow parallel fan-out.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Capacity Sheet", "Mini Challenge: 1-Page Capacity Estimator"), prompt: t("একটি চ্যাট অ্যাপের (`1M DAU`, `50 msg/day`, `200 B/msg`) ৫ বছরের স্টোরেজ ও পিক QPS বের করার স্ক্রিপ্ট লেখো।", "Compute peak QPS and 5-year storage (with 3× replication) for a chat app."), hint: t("Total bytes = `1e6 * 50 * 200 * 365 * 5 * 3`।", "Divide by `10^12` for TB."), lang: "python", sampleSolution: `tb = (1e6 * 50 * 200 * 365 * 5 * 3) / 1e12; print(round(tb, 2), "TB")` },
      nextBridge: { text: t("অভিনন্দন! তুমি **Math for CS, Engineering & AI**-এর ৬টি মডিউল শেষ করেছ! এখন **২টি Micro-Build ও `/courses/math-for-cs-ai/exam`** দিয়ে দক্ষতা প্রমাণ করো!", "Congratulations! Lock in mastery with the 2 Math Micro-Builds & certification exam!"), nextSlug: "dsa-math-recursion-divide-conquer", nextTitle: t("DSA Math & Number Theory", "DSA Math & Number Theory") },
    },
  },
];
