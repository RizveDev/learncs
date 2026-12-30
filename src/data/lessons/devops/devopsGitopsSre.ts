import type { BiText, LessonData } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

export const DEVOPS_GITOPS_SRE_LESSONS: LessonData[] = [
  // =========================================================================
  // 4. devops-terraform-gitops-secrets
  // =========================================================================
  {
    slug: "devops-terraform-gitops-secrets",
    stageId: 10,
    order: 1004,
    codeMode: "devops-sre",
    tradeoffColumns: ["Terraform / OpenTofu", "Argo CD GitOps", "Secrets / Policy"],
    title: t(
      "ইনফ্রাস্ট্রাকচার ও GitOps অটোমেশন: Terraform/OpenTofu State, `ephemeral` Secrets ও Argo CD ApplicationSets",
      "IaC & GitOps Mastery: Terraform/OpenTofu Remote State, Ephemeral Secrets & Argo CD ApplicationSets",
    ),
    shortTitle: t("Terraform, GitOps & Secrets", "Terraform, GitOps & Secrets"),
    summary: t(
      "মাউসে ক্লিক না করে কোড থেকে ক্লাউড ও মাল্টি-ক্লাস্টার চালাও! অফিসিয়াল **Terraform v1.17** (`lineage`/`serial`, `force-unlock`, **`sensitive = true` বনাম `ephemeral = true` ও write-only arguments**), **OpenTofu**, এবং **Argo CD ApplicationSets** (১০টি জেনারেটর + **`api` secret exfiltration** ও **templated `project`** সিকিউরিটি ফাঁদ) + **ESO / SOPS / Vault**।",
      "Provision cloud infrastructure and multi-cluster apps declaratively: official **Terraform v1.17** remote state, locking, `lineage`/`serial`, `sensitive = true` vs **`ephemeral = true` / write-only args**, **OpenTofu**, **Argo CD ApplicationSets** (10 generators & critical RBAC/secret traps), and **ESO / SOPS / Vault**.",
    ),
    readMinutes: 28,
    difficulty: "Advanced",
    prerequisites: ["devops-kubernetes-pods-gateway-pss"],
    whyItMatters: t(
      "ল্যাপটপে `terraform.tfstate` রাখলে টিমমেটদের apply-তে পুরো প্রোডাকশন VPC মুছে যেতে পারে! আর `sensitive = true` দিলেই সিক্রেট গোপন হয় না — সেটি তখনও plain JSON state ফাইলে পড়ে থাকে। একইভাবে Argo CD ApplicationSet-এ `project` ফিল্ড টেমপ্লেট করলে যেকোনো ডেভেলপার অ্যাডমিন RBAC দখল করে নিতে পারে!",
      "Local `terraform.tfstate` invites corruption and plaintext secret leaks. Worse, `sensitive = true` only hides CLI output—values stay in JSON state! Meanwhile, templating `spec.template.spec.project` in Argo CD ApplicationSets lets repo writers escalate to cluster admin.",
    ),
    mentalModel: {
      heading: t("ক্লাউডের ব্লুপ্রিন্ট (Terraform) ও অটো-সিঙ্ক সুপারভাইজার (Argo CD)!", "Blueprints (Terraform/OpenTofu) & Self-Healing Sync (Argo CD)"),
      paragraphs: [
        t(
          "**`L0–L2` Absolute Zero:** ১০টা সার্ভার ও ডেটাবেস যদি ওয়েবসাইটে ক্লিক করে বানাও, ভুল হলে আবার প্রথম থেকে বানাতে পারবে না। **Terraform / OpenTofu** হলো স্থপতির ব্লুপ্রিন্ট (`HCL` কোড) — বলে দাও *“৩টি VPC, ১টি Postgres চাই”*, বাকিটা সে তৈরি ও মিলিয়ে রাখে। আর **Argo CD (GitOps)** হলো পুল-ভিত্তিক প্রহরী — প্রতি ৩ মিনিটে Git রিপোর সাথে লাইভ Kubernetes ক্লাস্টার মিলিয়ে কোনো ম্যানুয়াল পরিবর্তন (drift) দেখলেই ঠিক করে দেয়!",
          "**`L0–L2` Absolute Zero:** Declare cloud resources in code (`Terraform`/`OpenTofu`) and let **Argo CD** continuously pull and reconcile Kubernetes state from Git—zero manual `kubectl apply` drift.",
        ),
        t(
          "**Terraform v1.17 Secret Trap:** `sensitive = true` (TF 0.15+) **শুধু টার্মিনাল আউটপুট লুকায়** — `tfstate` ও plan ফাইলে পাসওয়ার্ড প্লেইনটেক্সটেই থাকে! স্টেট থেকে সিক্রেট সম্পূর্ণ বাদ দিতে **TF 1.10+-এর `ephemeral = true` / `ephemeral` blocks** এবং **TF 1.11+-এর provider write-only arguments** ব্যবহার করো।",
          "**Terraform v1.17 State Security:** `sensitive = true` only redacts CLI/UI display—secrets still land in plaintext JSON state! Use **`ephemeral = true` (TF 1.10+)** and **write-only arguments (TF 1.11+)** to omit secrets from state/plan completely.",
        ),
      ],
      analogy: t("Git হলো একমাত্র **সত্যের খাতা (Single Source of Truth)**; ক্লাস্টার প্রতিদিন সেই খাতা দেখে নিজেকে ঠিক করে নেয়!", "Git is the single source of truth; Argo CD reconciles live clusters back to it continuously."),
    },
    predictPuzzle: {
      prompt: t(
        "একটি Argo CD `ApplicationSet`-এ ডেভেলপারদের সুবিধার জন্য `spec.template.spec.project: \"{{.project}}\"` লেখা হলো (যাতে Git ফাইল থেকেই প্রজেক্ট ঠিক করা যায়)। এটি কেন ভয়াবহ নিরাপত্তা ফাঁদ?",
        "An Argo CD `ApplicationSet` sets `spec.template.spec.project: \"{{.project}}\"` from a Git repo file. Why is this a critical privilege-escalation bug?",
      ),
      answer: t(
        "কারণ `argo-cd.readthedocs.io` অনুযায়ী Git রিপোতে write অ্যাক্সেস থাকা যেকোনো ইউজার তখন `project: \"default\"` লিখে উচ্চ-প্রিভিলেজড Application তৈরি করে **Argo CD-এর নিজের RBAC `ConfigMap`** দখল করতে পারে! সবসময় `spec.template.spec.project` **হার্ড-কোড** রাখো ও `ApplicationSet` কেবল admin-দের জন্য সীমাবদ্ধ রাখো।",
        "Any user with write access to the generator's Git source can assign apps to `project: default` (which may manage Argo CD's own RBAC `ConfigMap`) and take over the cluster! Always hard-code `project`.",
      ),
    },
    visualizerId: "k8s-rollout-probes",
    visualizerIntro: t("Argo CD রোলআউট করার সময় পডের `Startup`/`Readiness`/`preStop` প্রোব কীভাবে জিরো-ডাউনটাইম নিশ্চিত করে তা নিচে যাচাই করো।", "Inspect how pod probes and `preStop` hooks keep Argo CD progressive rollouts zero-downtime below."),
    codeExample: {
      title: t("Remote State + Ephemeral Secret + Hardened Argo CD ApplicationSet", "Terraform Remote State, Ephemeral Secret & Argo CD ApplicationSet"),
      description: t("অফিসিয়াল HashiCorp v1.17 ও Argo CD v2.3+ স্ট্যান্ডার্ড অনুযায়ী:", "Aligned with HashiCorp Terraform v1.17 & Argo CD docs."),
      bash: {
        code: `# Safe manual state checks (NEVER pass -force blindly!)
terraform state pull > backup.tfstate.tmp   # Inspect locally only, never commit!
# If a lock is stuck, verify the writer is dead FIRST, then pass exact LOCK_ID nonce:
terraform force-unlock 8e3f1a2b-4c9d-4e7a-9b11-0f2d3e4a5b6c
# Drift & Policy-as-Code shift-left check in CI:
checkov -d . --framework terraform`,
        note: t("`terraform state push` ভিন্ন `lineage` বা কম `serial` হলে নিরাপত্তা হিসেবে প্রত্যাখ্যান করে — `-force` শুধু জরুরি পুনরুদ্ধারে।", "`state push` rejects mismatched `lineage` or lower `serial` to stop overwriting newer state."),
        runCmd: "terraform init && terraform plan",
      },
      yaml: {
        code: `apiVersion: argoproj.io/v1alpha1
kind: ApplicationSet
metadata:
  name: food-services-prod
  namespace: argocd
spec:
  goTemplate: true
  goTemplateOptions: ["missingkey=error"]
  generators:
    - git:
        repoURL: https://github.com/org/gitops-manifests.git
        revision: main
        directories:
          - path: apps/prod/*
  template:
    metadata:
      name: "{{.path.basename}}-prod"
    spec:
      project: prod-apps  # HARD-CODED! Never template from untrusted Git!
      source:
        repoURL: https://github.com/org/gitops-manifests.git
        targetRevision: main
        path: "{{.path.path}}"
      destination:
        server: https://kubernetes.default.svc
        namespace: "{{.path.basename}}"
      syncPolicy:
        automated: { prune: true, selfHeal: true }`,
        note: t("`goTemplateOptions: [\"missingkey=error\"]` টাইপো থাকলে নীরব ভাঙা Application বানানো ঠেকায়; আর অ্যাপ কোড ও GitOps ম্যানিফেস্ট আলাদা রিপোতে রাখো।", "Hard-code `project`, keep `missingkey=error`, and separate app source repos from GitOps manifest repos."),
        runCmd: "kubectl apply -f appset.yaml -n argocd",
      },
      hcl: {
        code: `terraform {
  required_version = ">= 1.11"
  backend "s3" {
    bucket       = "org-tfstate-prod"
    key          = "food/prod/terraform.tfstate"
    region       = "ap-southeast-1"
    encrypt      = true
    use_lockfile = true  # Native S3 locking (remote state encrypted + locked!)
  }
}

# TF 1.10+: ephemeral prevents secret from entering state or plan files!
variable "db_password" {
  type      = string
  ephemeral = true
  sensitive = true
}

resource "aws_db_instance" "main" {
  # TF 1.11+ write-only argument keeps secret OUT of tfstate JSON completely!
  password_wo         = var.db_password
  password_wo_version = 1
}`,
        note: t("`ephemeral = true` + `password_wo` (write-only) ব্যবহার করলে পাসওয়ার্ড কখনোই `terraform.tfstate` ফাইলে সেভ হয় না! (`sensitive = true` একা এটি করে না।)", "Combine `ephemeral = true` (TF 1.10+) with write-only arguments (`_wo`, TF 1.11+) so secrets never hit state JSON."),
        runCmd: "terraform validate",
      },
    },
    keyTakeaways: [
      { title: t("Remote State + Encryption + Locking", "Never Commit Local `tfstate`"), detail: t("রিমোট এনক্রিপ্টেড ব্যাকএন্ড + locking (`lineage`/`serial` গার্ডসহ) ছাড়া টিম IaC চালানো বিপজ্জনক।", "Always lock remote state and never run `-lock=false` routinely.") },
      { title: t("`ephemeral = true` + Write-Only (`_wo`)", "Keep Secrets Out of State"), detail: t("`sensitive = true` শুধু CLI আউটপুট লুকায় — স্টেট থেকে সিক্রেট বাদ দিতে `ephemeral` + `_wo` ব্যবহার করো।", "`sensitive = true` still persists plaintext in state; use TF 1.10/1.11 ephemeral & write-only args.") },
      { title: t("Argo CD `ApplicationSet` Security", "Admin-Only & Hard-Coded `project`"), detail: t("১০টি জেনারেটর (`List`/`Cluster`/`Git`/`OCI`/`Matrix`/`Merge`/`SCM`/`PR`/`Decision`/`Plugin`), কিন্তু `project` হার্ড-কোড করো এবং Git জেনারেটরের `api` secret exfil ঠেকাও।", "Restrict `ApplicationSet` to admins, hard-code `project`, and guard generator secret access.") },
    ],
    tradeoffs: [
      { label: t("IaC টুল", "IaC Tool"), c: t("Terraform (BSL license)", "Terraform (BSL license)"), rust: t("OpenTofu (OSS fork, parity)", "OpenTofu (OSS, CNCF)"), csharp: t("Pulumi / CDK (general langs)", "Pulumi / CDK") },
      { label: t("সিক্রেট নিরাপত্তা", "Secret Storage"), c: t("`sensitive = true` (state-এ থাকে!)", "`sensitive = true` (in state)"), rust: t("`ephemeral` + `_wo` (state-এ নেই!)", "`ephemeral` + `_wo` (omitted)"), csharp: t("ESO / Vault / SOPS", "ESO / Vault / SOPS") },
      { label: t("ডেলিভারি মডেল", "CD Model"), c: t("CI `kubectl apply` (push risk)", "Push CI (`kubectl apply`)"), rust: t("Argo CD / Flux (pull GitOps)", "Pull-based GitOps"), csharp: t("OCI Generator (immutable!)", "Immutable OCI artifacts") },
    ],
    quiz: [
      { id: "q-ops-tf-1", question: t("Terraform-এ `variable` বা `output`-এ `sensitive = true` দিলে কী হয়?", "What does `sensitive = true` actually protect in Terraform?"), options: [t("শুধু CLI/UI আউটপুট আড়াল করে — মানটি `tfstate` ও plan-এ প্লেইনটেক্সটেই থাকে!", "Only redacts CLI/UI display — values still persist in state/plan JSON!"), t("স্বয়ংক্রিয়ভাবে state ফাইল থেকে মুছে ফেলে", "Removes it from state completely"), t("Git-এ encrypt করে", "Auto-encrypts Git commits")], correctIndex: 0, explanation: t("`developer.hashicorp.com/terraform/language/manage-sensitive-data` অনুযায়ী স্টেট থেকে বাদ দিতে `ephemeral = true` (TF 1.10+) ও write-only arguments (TF 1.11+) লাগে।", "Use `ephemeral = true` and write-only resource arguments to omit secrets from state.") },
      { id: "q-ops-tf-2", question: t("`terraform state push` কোন দুটি চেক ব্যর্থ হলে রিমোট স্টেট ওভাররাইট করা প্রত্যাখ্যান করে?", "Which two safety checks cause `terraform state push` to refuse overwriting remote state?"), options: [t("ভিন্ন `lineage` অথবা কম `serial` নম্বর", "Mismatched `lineage` or lower `serial` number"), t("ভিন্ন Git branch", "Different Git branch"), t("Windows OS", "Windows OS")], correctIndex: 0, explanation: t("`lineage` হলো স্টেট আইডি এবং `serial` ক্রমবর্ধমান কাউন্টার — `-force` ছাড়া পুরোনো স্টেট পুশ করতে দেয় না।", "Protects newer remote state from accidental stale overwrites.") },
      { id: "q-ops-tf-3", question: t("Argo CD `ApplicationSet`-এ `spec.template.spec.project` টেমপ্লেট করা ঝুঁকিপূর্ণ কেন?", "Why is templating `spec.template.spec.project` in an Argo CD `ApplicationSet` dangerous?"), options: [t("Git রিপোতে write অ্যাক্সেস থাকা কেউ `default` প্রজেক্ট দিয়ে Argo CD-এর RBAC `ConfigMap` দখল করতে পারে", "Repo writers can target privileged Projects (like `default`) and seize Argo CD RBAC"), t("YAML সিনট্যাক্স ভাঙে", "Breaks YAML indentation"), t("ধীরগতি হয়", "Slows Git polling")], correctIndex: 0, explanation: t("অফিসিয়াল Argo CD `ApplicationSet/Security` ডকস অনুযায়ী `project` সবসময় হার্ড-কোড রাখা উচিত।", "Hard-code `project` and restrict `ApplicationSet` RBAC to admins only.") },
      { id: "q-ops-tf-4", question: t("Argo CD `ApplicationSet`-এর কোন জেনারেটর দুটি আলাদা জেনারেটরের প্যারামিটার কম্বাইন (cross-product) করে?", "Which Argo CD ApplicationSet generator combines parameters from two other generators?"), options: [t("`Matrix` generator", "`Matrix` generator"), t("`List` generator", "`List` generator"), t("`Ping` generator", "`Ping` generator")], correctIndex: 0, explanation: t("`Matrix` দুটি জেনারেটর কম্বাইন করে; আর `Merge` base কী ওভাররাইড করে।", "`Matrix` combines two generators (e.g., Git × Cluster) for multi-cluster scaling.") },
      { id: "q-ops-tf-5", question: t("Argo CD Git generator-এর `api` ফিল্ডে কী নিরাপত্তা ঝুঁকি আছে?", "What security flaw exists in untrusted Argo CD `ApplicationSet` generator `api` fields?"), options: [t("Argo CD নেমস্পেসের Secret পড়ে আক্রমণকারীর যেকোনো URL-এ auth header হিসেবে পাঠিয়ে দিতে পারে (exfiltration!)", "Secret exfiltration: sends namespace auth secrets to arbitrary attacker-controlled URLs"), t("DNS TTL শূন্য করে", "Zeroes DNS TTL"), t("TLS বন্ধ করে", "Disables TLS")], correctIndex: 0, explanation: t("অফিসিয়াল `ApplicationSet/Security` সতর্কতা: কেবল admin-দের `ApplicationSet` তৈরির অনুমতি দাও।", "Strictly restrict `ApplicationSet` creation/updates to cluster admins.") },
    ],
    furtherReading: [
      { title: "Terraform Remote State & Locking", author: "HashiCorp Docs (v1.17)", section: t("Locking, `lineage`/`serial`, `force-unlock` & fallback disk persistence", "Locking, `lineage`/`serial`, `force-unlock` & fallback disk persistence"), isFree: true, url: "https://developer.hashicorp.com/terraform/language/state/remote" },
      { title: "Terraform Sensitive Data & Ephemeral", author: "HashiCorp Docs (v1.17)", section: t("`sensitive = true` vs `ephemeral = true` (1.10+) & write-only args (1.11+)", "`sensitive = true` vs `ephemeral = true` (1.10+) & write-only args (1.11+)"), isFree: true, url: "https://developer.hashicorp.com/terraform/language/manage-sensitive-data" },
      { title: "Argo CD ApplicationSet & Security", author: "Argo CD Docs", section: t("10 Generators, Admin-only RBAC & Secret Exfiltration traps", "10 Generators, Admin-only RBAC & Secret Exfiltration traps"), isFree: true, url: "https://argo-cd.readthedocs.io/en/stable/operator-manual/applicationset/" },
    ],
    deepChapter: {
      primer: { title: t("প্রাথমিক পরিভাষা (IaC & GitOps)", "Pre-Flight Primer (IaC & GitOps)"), intro: t("৪টি মূল ধারণা:", "Four essentials:"), terms: [{ term: "State Drift", meaning: t("Git/Terraform কোডের সাথে লাইভ ক্লাউডের বাস্তব অবস্থার অমিল।", "Divergence between declared code and live infra.") }, { term: "State Lock", meaning: t("একই সময়ে ২ জন apply চালিয়ে স্টেট নষ্ট করা ঠেকায়।", "Prevents concurrent writes corrupting remote state.") }, { term: "ApplicationSet", meaning: t("টেমপ্লেট + জেনারেটর দিয়ে শত শত Argo CD Application অটো-তৈরি।", "Generates multiple Argo CD Applications declaratively.") }, { term: "ESO / SOPS", meaning: t("Git-এ প্লেইনটেক্সট পাসওয়ার্ড না রেখে এনক্রিপ্টেড/এক্সটার্নাল সিক্রেট ইনজেক্ট।", "Safe secret delivery into K8s without plaintext Git leaks.") }] },
      naiveExample: { heading: t("সাধারণ ভুল: Git-এ `terraform.tfstate` ও `secrets.yaml` কমিট!", "Naive Attempt: Committing `tfstate` & Plaintext Secrets to Git"), intro: t("একটি `git push`-এ পুরো ক্লাউড ফাঁস:", "Worst-case IaC leak:"), lang: "bash", code: `git add terraform.tfstate secrets.yaml
git commit -m "prod deploy" && git push
terraform apply -lock=false  # Corrupts concurrent teammate applies!`, output: `AWS keys scraped by bots in 12 seconds + corrupted remote state!`, whyItFailed: [t("`tfstate` ও `secrets.yaml` প্লেইনটেক্সট সিক্রেট ধারণ করে।", "Both files expose credentials permanently in Git history."), t("`-lock=false` সমান্তরাল রাইটে স্টেট ভাঙে।", "Disabling locking causes lost/corrupted infra resources.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: Remote Backend + Encryption + Locking", "Step 1: Encrypted Remote Backend"), explain: t("ল্যাপটপের স্টেট এনক্রিপ্টেড S3/HCP ব্যাকএন্ডে নাও।", "Move state off laptops into locked encrypted backends."), lang: "hcl", code: `backend "s3" { bucket="org-tfstate", encrypt=true, use_lockfile=true }`, output: `Safe team collaboration enabled!`, breakdown: [t("রিমোট ফেল হলে Terraform ডেটা বাঁচাতে লোকাল ব্যাকআপ লেখে — তখন ম্যানুয়ালি পুশ করতে হয়।", "If remote write fails unrecoverably, TF dumps locally so state isn't lost.")] }, { stepTitle: t("ধাপ ২: External Secrets Operator (ESO)", "Step 2: External Secrets Operator"), explain: t("Secrets Manager / Vault থেকে রানটাইমে K8s Secret সিঙ্ক করো — Git-এ কখনো আসল সিক্রেট নয়।", "Sync secrets dynamically from Vault/KMS at runtime."), lang: "yaml", code: `apiVersion: external-secrets.io/v1beta1\nkind: ExternalSecret\nspec:\n  secretStoreRef: { name: aws-secretsmanager, kind: ClusterSecretStore }\n  target: { name: food-api-db }`, output: `Plaintext secrets NEVER enter Git!`, breakdown: [t("সোর্স রিপো ও সিক্রেট লাইফসাইকেল আলাদা থাকে।", "Clean separation between config and credentials.")] }],
      traps: [{ title: t("ভুল `LOCK_ID`-এ `terraform force-unlock` চালানো", "Unsafe `terraform force-unlock` While Writer Runs"), severity: "crash", lang: "bash", incorrectCode: `terraform force-unlock <LOCK_ID>  # While CI pipeline is STILL running!`, errorOutput: `Dual concurrent applies -> orphaned VPCs & broken state!`, correctCode: `# Confirm zero active CI/human runs BEFORE force-unlocking!`, explanation: t("`LOCK_ID` nonce দিয়ে লক ছাড়ার আগে নিশ্চিত হও আগের প্রসেস সত্যিই মারা গেছে।", "Verify no apply is active before breaking a state lock.") }],
      advancedDive: { heading: t("সিনিয়র → Fellow (`L5–L9+`): Policy-as-Code, OCI Artifacts ও Drift", "Senior → Fellow (`L5–L9+`): Governance & Scale"), intro: t("বড় প্ল্যাটফর্ম টিমের অটোমেশন:", "Multi-cluster governance:"), blocks: [{ title: t("`L5–L6` · OPA/Rego + `OCI` ApplicationSet Generator", "`L5–L6` · Policy-as-Code & Immutable OCI"), body: t("PR-এ `OPA`/`Checkov` দিয়ে public S3 বা `0.0.0.0/0` SSH ব্লক করো; এবং Git-এর বদলে **versioned immutable OCI artifacts** জেনারেটর দিয়ে প্রোডাকশন ম্যানিফেস্ট রোলআউট করো।", "Shift-left security policies in CI and distribute GitOps bundles via signed OCI artifacts.") }, { title: t("`L7–L9+` · Internal Developer Platform (IDP) Golden Paths", "`L7–L9+` · Golden Paths & OpenTofu"), body: t("ব্যক্তিগত Terraform মডিউল না লিখে ভ্যালিডেটেড Golden Path মডিউল + ড্রিফট ডিটেকশন + OpenTofu মাল্টি-ভেন্ডর পোর্টেবিলিটি।", "Give product teams paved-road templates enforcing encryption, SLOs & cost tags automatically.") }], checklist: [t("রিমোট এনক্রিপ্টেড + লকড স্টেট?", "Remote locked/encrypted state?"), t("সিক্রেটের জন্য `ephemeral` + `_wo`?", "No plaintext secrets in state?"), t("Argo CD `project` হার্ড-কোডেড?", "ApplicationSet `project` hard-coded?"), t("CI-তে OPA/Checkov নীতি চলে?", "Policy-as-code checks enabled?")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Fix the Vulnerable ApplicationSet", "Mini Challenge: Secure an ApplicationSet"), prompt: t("`project: \"{{.project}}\"` সরিয়ে `prod-apps` হার্ড-কোড করো এবং `missingkey=error` যোগ করো।", "Fix a template missing `missingkey=error` and templating `project`."), hint: t("`goTemplateOptions: [\"missingkey=error\"]` এবং `project: prod-apps`।", "Hard-code `project` inside `spec.template.spec`."), lang: "yaml", sampleSolution: `spec:
  goTemplate: true
  goTemplateOptions: ["missingkey=error"]
  template:
    spec:
      project: prod-apps` },
      nextBridge: { text: t("ক্লাউড ও ডিপ্লয়মেন্ট অটোমেটেড! এবার **Google SRE-এর Four Golden Signals, Error Budgets ও Incident War-Room** দিয়ে ২৪/৭ রিলায়েবিলিটি নিশ্চিত করো।", "Next: run 24/7 reliability with **Google SRE Four Golden Signals, Error Budgets & Blameless Postmortems**."), nextSlug: "devops-sre-reliability-incidents", nextTitle: t("SRE, Golden Signals ও Incidents", "SRE, Golden Signals & Incidents") },
    },
  },

  // =========================================================================
  // 5. devops-sre-reliability-incidents
  // =========================================================================
  {
    slug: "devops-sre-reliability-incidents",
    stageId: 10,
    order: 1005,
    codeMode: "devops-sre",
    tradeoffColumns: ["Symptoms (Page!)", "Causes (Debug!)", "Error Budgets"],
    title: t(
      "SRE ও ইনসিডেন্ট রেসপন্স: Google SRE Four Golden Signals, Error Budgets, Backpressure ও Postmortems",
      "SRE & Incident Mastery: Four Golden Signals, Symptom Alerting, Error Budgets & Blameless Postmortems",
    ),
    shortTitle: t("SRE & Golden Signals", "SRE & Golden Signals"),
    summary: t(
      "কেন ১০০% আপটাইম টার্গেট করা ভুল সিদ্ধান্ত? অফিসিয়াল **Google SRE Book** (`sre.google`) অনুযায়ী **Four Golden Signals (Latency — success বনাম error আলাদা!, Traffic, Errors — explicit/implicit/policy, Saturation)**, **Symptom বনাম Cause alerting**, **Error Budgets** ও **Alert Fatigue নির্মূল**!",
      "Why is 100% uptime the wrong target? Grounded in the **Google SRE Book** (`sre.google`): **Four Golden Signals** (separating success vs error latency, explicit/implicit/policy errors, saturation leading indicators), **symptom-based paging**, **SLO error budgets**, **backpressure/circuit breakers**, and **blameless postmortems**.",
    ),
    readMinutes: 24,
    difficulty: "Advanced",
    prerequisites: ["devops-terraform-gitops-secrets"],
    whyItMatters: t(
      "রাত ৩টায় যদি `CPU > 80%`-এ পেজ বাজে যখন কোনো ইউজারের সমস্যা হয়নি, ২ সপ্তাহেই টিম অ্যালার্ট ইগনোর করতে শুরু করে (**Alert Fatigue**)। Google SRE-র নিয়ম মেনে ইউজার-ইমপ্যাক্টিং সিম্পটমে পেজ দিলে MTTR কমে এবং রিলিজের গতি বাড়ে!",
      "Paging on noisy CPU spikes breeds alert fatigue that hides real outages. Symptom-based alerts backed by SLO error budgets protect both users and engineering sanity.",
    ),
    mentalModel: {
      heading: t("চারটি সোনালী সিগন্যাল (Four Golden Signals) ও ত্রুটির বাজেট!", "Four Golden Signals & The Error Budget"),
      paragraphs: [
        t(
          "**`L0–L2` Absolute Zero:** একটা **100% নিখুঁত** অ্যাপ বানাতে গেলে কখনোই নতুন ফিচার রিলিজ করা যায় না! তাই **Google SRE** বলে: যদি তোমার SLO হয় **99.9%**, তবে মাসে ~৪৩ মিনিট ডাউনটাইম হলো তোমার **Error Budget** — বাজেট থাকলে দ্রুত ফিচার ছাড়ো, ফুরিয়ে গেলে নতুন ফিচার থামিয়ে আগে রিলায়েবিলিটি ঠিক করো!",
          "**`L0–L2` Absolute Zero:** Aiming for 100% uptime freezes innovation. A **99.9% SLO** grants ~43 min/month of **Error Budget**—balance feature velocity against reliability objectively.",
        ),
        t(
          "**`sre.google` Four Golden Signals:**\n1. **Latency:** **সাফল্য (200) আর ত্রুটি (500) ল্যাটেন্সি আলাদাভাবে মাপো!** দ্রুত 500 এভারেজ কমিয়ে বিভ্রান্ত করে; গড় নয় **exponential histogram (P95/P99)** ব্যবহার করো।\n2. **Traffic:** সিস্টেমের চাহিদা (RPS, static বনাম dynamic)।\n3. **Errors:** ৩ প্রকার — **Explicit** (HTTP 500), **Implicit** (`200 OK` কিন্তু ভুল ডেটা!), ও **By Policy** (>1s হলে SLO ভঙ্গ)।\n4. **Saturation:** সবচেয়ে চাপা রিসোর্স কতটা পূর্ণ (CPU/RAM/I/O) — ১০০%-এ পৌঁছানোর আগেই সার্ভিস ধসে পড়ে!",
          "**Four Golden Signals (`sre.google`):** **Latency** (separate success vs error latency with exponential histograms!), **Traffic**, **Errors** (explicit, implicit, policy), and **Saturation** (utilization targets before 100%).",
        ),
      ],
      analogy: t("**Symptom Alert** মানে *“দোকানের বাইরে ক্রেতা দাঁড়িয়ে আছে, খাবার যাচ্ছে না!”* (তখনই ফোন করো)। **Cause Alert** মানে *“চুলার তাপ একটু বেশি”* (ড্যাশবোর্ডে দেখো, ঘুম ভাঙিও না!)।", "Page on **symptoms** (*orders failing*), inspect **causes** (*high CPU*) to debug."),
    },
    predictPuzzle: {
      prompt: t(
        "তোমার সাইটের এভারেজ ল্যাটেন্সি হঠাৎ **২০০ms থেকে কমে ২৫ms** হয়ে গেল! ম্যানেজার খুশি, কিন্তু আসলে সাইট পুরো ডাউন! কীভাবে?",
        "Your API's average latency suddenly **dropped from 200ms to 25ms**—yet the site is completely broken! How?",
      ),
      answer: t(
        "**Fast HTTP 500 Errors!** ডেটাবেস ক্র্যাশ করায় সব রিকোয়েস্ট ৫ms-এ `500 Internal Server Error` ফিরিয়ে দিচ্ছে — আর সাফল্য ও এরর ল্যাটেন্সি একসাথে গড় করায় গ্রাফ দেখে মনে হচ্ছে সাইট ৮× দ্রুত হয়েছে! তাই **Google SRE Book** বলে: *success latency* আর *error latency* **সবসময় আলাদা** মাপো।",
        "**Fast HTTP 500 errors!** Blending fast failures into overall latency averages hides total outages. Always separate **success latency** from **error latency** using histograms.",
      ),
    },
    visualizerId: "auth-trace-flow",
    visualizerIntro: t("সিম্পটম অ্যালার্ট বাজলে OTel `traceparent` ওয়াটারফল ও eBPF `Profiles` দিয়ে কীভাবে ১ মিনিটে রুট-কজ ধরা যায় তা নিচে দেখো।", "See how symptom alerts drill straight into OTel traces and eBPF profiles below."),
    codeExample: {
      title: t("Prometheus Golden Signals Alerting Rules + SLO Burn-Rate + Load Shedding", "Prometheus Golden Signals, Burn-Rate Alert & Graceful Degradation"),
      description: t("Google SRE নীতিতে বাস্তবায়িত প্রোডাকশন অ্যালার্টিং:", "Actionable symptom-based Prometheus alerts with zero noise."),
      bash: {
        code: `# Verify Prometheus alerting rules before shipping via GitOps!
promtool check rules sre-alerts.yml
promtool test rules sre-alerts-test.yml`,
        note: t("প্রোডাকশনে অ্যালার্ট পুশ করার আগে `promtool test rules` দিয়ে ইউনিট-টেস্ট করে নাও!", "Unit-test Prometheus alert rules in CI with `promtool test rules`."),
        runCmd: "promtool check rules sre-alerts.yml",
      },
      yaml: {
        code: `groups:
  - name: food-api-slo
    rules:
      # Multi-window Multi-Burn-Rate Alert (page ONLY on real user budget burn!)
      - alert: FoodApiHighErrorBudgetBurn
        expr: |
          (sum(rate(http_requests_total{status=~"5.."}[5m])) / sum(rate(http_requests_total[5m]))) > (14.4 * 0.001)
          and
          (sum(rate(http_requests_total{status=~"5.."}[1h])) / sum(rate(http_requests_total[1h]))) > (14.4 * 0.001)
        for: 2m
        labels: { severity: page }
        annotations:
          summary: "Burning 99.9% SLO error budget 14.4x fast — user orders impacted!"
          runbook: "https://wiki.internal/runbooks/food-api-5xx"`,
        note: t("প্রতিটি পেজ অ্যালার্টে একটি অ্যাকশনেবল `runbook` লিংক রাখো; rote/algorithmic ফিক্স হলে সেটা অটোমেট করে দাও (`sre.google`)!", "Pair every page with a runbook—and automate rote responses."),
        runCmd: "promtool check rules food-api-slo.yml",
      },
      hcl: {
        code: `# Success-only P99 histogram query (NEVER blend fast 500s!)
# histogram_quantile(0.99,
#   sum by (le) (rate(http_request_duration_seconds_bucket{status=~"2.."}[5m]))
# )
# Saturation leading indicator: predictive disk exhaustion
# predict_linear(node_filesystem_free_bytes[1h], 4 * 3600) < 0`,
        note: t("`predict_linear` দিয়ে ডিস্ক ভরে যাওয়ার ৪ ঘণ্টা আগেই সতর্ক হওয়া যায় — ঘুম না ভাঙিয়ে দিনের বেলায় ফিক্স করো!", "Predictive exhaustion alerts catch filling disks hours before outages."),
        runCmd: "# Run inside Prometheus / Grafana Explore",
      },
    },
    keyTakeaways: [
      { title: t("Four Golden Signals", "Measure What Users Feel"), detail: t("Latency (success বনাম error আলাদা!), Traffic, Errors (explicit/implicit/policy), Saturation।", "Separate success vs error latency with histograms and track all 3 error types.") },
      { title: t("Page on Symptoms, Debug with Causes", "Kill Alert Fatigue"), detail: t("CPU spikes নয় — ইউজার-ইমপ্যাক্টিং SLO Error Budget Burn Rate-এ পেজ করো।", "Every page must require human judgment and link a runbook.") },
      { title: t("Blameless Postmortems", "Fix Systems, Not People"), detail: t("ঘটনার পর *“কে ভুল করল?”* নয় — *“সিস্টেম কেন ভুলটা করতে দিলো?”* জিজ্ঞাসা করো।", "Document timeline, impact, root cause & concrete prevention items.") },
    ],
    tradeoffs: [
      { label: t("অ্যালার্টিং", "Alerting"), c: t("Symptom (SLO Burn Rate)", "Symptom (fast burn rate)"), rust: t("Cause (CPU/Mem — ticket only!)", "Cause (ticket / debug only)"), csharp: t("Predictive (`4h disk full`)", "Predictive exhaustion") },
      { label: t("এরর ধরন", "Error Types"), c: t("Explicit (`500`)", "Explicit (`5xx`)"), rust: t("Implicit (`200` + wrong body!)", "Implicit (E2E probes)"), csharp: t("Policy (`latency > 1s`)", "Policy violations") },
      { label: t("লোড সুরক্ষা", "Overload"), c: t("Circuit Breaker", "Circuit Breaker"), rust: t("Backpressure / Load Shedding", "Backpressure / Shedding"), csharp: t("Graceful Degradation", "Graceful Degradation") },
    ],
    quiz: [
      { id: "q-ops-sre-1", question: t("Google SRE Book অনুযায়ী Latency মাপার সময় সাফল্য (200) ও ত্রুটি (500) রিকোয়েস্ট আলাদা রাখা জরুরি কেন?", "Why does the Google SRE Book insist on tracking success latency separately from error latency?"), options: [t("দ্রুত HTTP 500 এরর গড় ল্যাটেন্সি কমিয়ে দিয়ে আসল আউটেজ লুকিয়ে ফেলতে পারে", "Fast 500 errors skew averages downward and disguise outages"), t("Prometheus 500 সাপোর্ট করে না", "Prometheus drops 500s"), t("স্লো 200 ভালো জিনিস", "Slow 200s are faster")], correctIndex: 0, explanation: t("স্লো এরর আরও খারাপ — আর দ্রুত এরর ড্যাশবোর্ডে ভুয়া “দ্রুত” গ্রাফ তৈরি করে (`sre.google`).", "Track success and error latency histograms separately.") },
      { id: "q-ops-sre-2", question: t("HTTP `200 OK` ফিরলেও ভেতরে ভুল বা খালি JSON এলে Google SRE একে কোন ধরনের এরর বলে?", "Returning HTTP `200 OK` with corrupted or wrong payload is which SRE error type?"), options: [t("Implicit Error (End-to-End probe দিয়ে ধরা হয়)", "Implicit error (caught via black-box E2E probes)"), t("Explicit Error", "Explicit error"), t("No error at all", "Not an error")], correctIndex: 0, explanation: t("Explicit (`500`), Implicit (`200` + wrong content), ও Policy (`>1s` SLO miss)।", "Black-box content checks catch implicit failures HTTP status codes miss.") },
      { id: "q-ops-sre-3", question: t("“প্রতি সপ্তাহে `CPU > 80%` অ্যালার্টে একই রিস্টার্ট স্ক্রিপ্ট চালাতে হয়” — Google SRE অনুযায়ী এটি কীসের লক্ষণ?", "A weekly page fixed by running the exact same restart command is what Google SRE red flag?"), options: [t("Toil / Rote response — অ্যালার্টটি অটোমেট বা রুট-কজ ফিক্স করা উচিত", "A red flag for rote toil — automate the fix or cure the root cause"), t("আদর্শ SRE সংস্কৃতি", "Ideal SRE hygiene"), t("Error Budget ১০০%", "100% error budget")], correctIndex: 0, explanation: t("`sre.google` বলে প্রতিটি পেজে মানুষের বুদ্ধিমত্তা লাগা উচিত — নইলে তা alert fatigue বাড়ায়।", "Automate mechanical responses instead of waking humans.") },
      { id: "q-ops-sre-4", question: t("`99.9%` SLO-তে একটি মাসে (৩০ দিন) আনুমানিক কত মিনিট **Error Budget** থাকে?", "Roughly how much monthly downtime does a `99.9%` SLO allow?"), options: [t("~৪৩ মিনিট", "~43 minutes"), t("~৭ ঘণ্টা", "~7 hours"), t("০ মিনিট", "0 minutes")], correctIndex: 0, explanation: t("`30 × 24 × 60 × 0.001 = 43.2` মিনিট।", "43.2 minutes per 30-day month.") },
      { id: "q-ops-sre-5", question: t("কোনো রিসোর্স (CPU/RAM/I/O) কতটা “পূর্ণ” ও ১০০%-এ পৌঁছানোর আগে কখন ধীর হয়ে যাবে — এটা কোন Golden Signal?", "Which Golden Signal measures how full your most constrained resource is?"), options: [t("Saturation", "Saturation"), t("Traffic", "Traffic"), t("Tracing", "Tracing")], correctIndex: 0, explanation: t("Saturation হলো ৪র্থ Golden Signal (`sre.google`).", "Systems degrade noticeably well before 100% utilization.") },
    ],
    furtherReading: [
      { title: "Google SRE Book — Ch 6: Monitoring Distributed Systems", author: "Google SRE", section: t("Four Golden Signals, Symptoms vs Causes & Alerting Hygiene", "Four Golden Signals, Symptoms vs Causes & Alerting Hygiene"), isFree: true, url: "https://sre.google/sre-book/monitoring-distributed-systems/" },
      { title: "Google SRE Book — Ch 4: Service Level Objectives", author: "Google SRE", section: t("SLI, SLO & Error Budgets", "SLI, SLO & Error Budgets"), isFree: true, url: "https://sre.google/sre-book/service-level-objectives/" },
    ],
    deepChapter: {
      primer: { title: t("প্রাথমিক পরিভাষা (SRE)", "Pre-Flight Primer (SRE)"), intro: t("৪টি মূল ধারণা:", "Four pillars:"), terms: [{ term: "SLI", meaning: t("সার্ভিস কত ভালো চলছে তার মাপকাঠি (যেমন সফল রিকোয়েস্ট %)।", "Quantitative measure of service reliability.") }, { term: "SLO", meaning: t("ওই মাপকাঠির লক্ষ্য (যেমন মাসে `99.9%`)।", "Target reliability threshold over a window.") }, { term: "Error Budget", meaning: t("`100% - SLO` — ঝুঁকি নিয়ে ফিচার রিলিজের অনুমোদিত সীমা।", "Permitted failure rate balancing speed vs stability.") }, { term: "Saturation", meaning: t("রিসোর্স কতটা ভরে গেছে (`CPU/RAM/Queue`)।", "Measure of service fullness & queueing pressure.") }] },
      naiveExample: { heading: t("সাধারণ ভুল: Mean Latency + CPU Paging", "Naive Attempt: Mean Latency & Paging on CPU%"), intro: t("দুইটি ক্লাসিক ভুল:", "Two classic observability anti-patterns:"), lang: "yaml", code: `- alert: HighCpu
  expr: cpu_usage > 0.75  # Wakes on-call during healthy flash sales!
  labels: { severity: page }`, output: `14 false pages in 1 week -> engineer sleeps through real 500 outage!`, whyItFailed: [t("হাই CPU সবসময় ইউজার এরর নয়।", "Utilization spikes aren't automatically user pain."), t("বারবার মিথ্যা পেজ ট্রাস্ট ধ্বংস করে।", "Alert fatigue blinds teams during true incidents.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: Exponential Histogram + Burn Rate", "Step 1: Histograms & Error Budget"), explain: t("এভারেজের বদলে `P95/P99` ও error budget ব্যবহার করো।", "Measure tail latency with exponential buckets."), lang: "yaml", code: `# Separate status=~"2.." vs status=~"5.." buckets!`, output: `Clean symptom-only visibility!`, breakdown: [t("বাজেট শেষ হলে শুধু reliability ফিক্স — কোনো রাজনীতি নয়।", "Objective policy for pausing risky launches.")] }],
      traps: [{ title: t("Blame-Driven Postmortem", "Blaming Engineers Instead of Fixing Systems"), severity: "security", lang: "bash", incorrectCode: `# Incident doc: "Alice ran wrong script -> reprimanded."`, errorOutput: `People hide mistakes -> next outage is 10x bigger!`, correctCode: `# Blameless doc: "CLI lacked confirmation guard & staging parity."`, explanation: t("মানুষ ভুল করবেই — সিস্টেমকে গার্ডরেইল দিয়ে ভুল-প্রতিরোধী বানাও।", "Fix missing guardrails, tests, and observability rather than punishing people.") }],
      advancedDive: { heading: t("সিনিয়র → Fellow (`L5–L9+`): Chaos & Load Shedding", "Senior → Fellow (`L5–L9+`): Resilience at Scale"), intro: t("বড় আউটেজ ঠেকানোর স্থাপত্য:", "Graceful degradation strategies:"), blocks: [{ title: t("`L6–L9+` · Load Shedding, Circuit Breakers & Chaos Drills", "`L6–L9+` · Overload Control & GameDays"), body: t("১২০% ট্রাফিকে পুরো সাইট মরার চেয়ে **২০% কম-গুরুত্বপূর্ণ রিকোয়েস্ট** (যেমন recommendations) কেটে দিয়ে চেকআউট বাঁচানো (**Graceful Degradation / Load Shedding**) — এবং নিয়মিত **GameDays / Chaos Engineering** করে DR যাচাই করা।", "Shed non-critical traffic early to protect core revenue paths and prove failover continuously via GameDays.") }], checklist: [t("Success ও Error latency আলাদা?", "Separated success vs error latency?"), t("শুধু symptom-এ পেজ বাজে?", "Paging strictly on symptoms?"), t("প্রতি অ্যালার্টে runbook আছে?", "Runbooks attached to every page?"), t("Blameless postmortem চালু?", "Blameless postmortems practiced?")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Spot the Implicit Error", "Mini Challenge: Classify SRE Error Types"), prompt: t("একটি API `200 OK` ফিরাচ্ছে, কিন্তু JSON বডিতে `\"items\": []` (আসল অর্ডার নেই) এবং সময় লাগছে `1.8s` (SLO < `1s`) — এটি কোন ২টি এরর?", "An endpoint returns `200 OK` in `1.8s` (SLO `<1s`) with empty wrong data. Name both SRE error types."), hint: t("একটি content-ভিত্তিক, অন্যটি latency-নীতি।", "Refer to `sre.google` Ch 6."), lang: "bash", sampleSolution: `# 1. Implicit Error (HTTP 200 with wrong/empty content)
# 2. Policy Error (response latency 1.8s > 1s SLO target)` },
      nextBridge: { text: t("DevOps ও SRE ট্র্যাক শেষ! এখন শুরু হচ্ছে **PostgreSQL 18/19 DBA Internals** — প্রথম ধাপ: **`B-Tree`, `GIN`, `GiST`, `SP-GiST`, `BRIN` ও `uuidv7()` Skip Scan!**", "DevOps/SRE track complete! Next: **PostgreSQL 18/19 Indexes, `uuidv7()` & B-Tree Skip Scan!**"), nextSlug: "pg-indexes-gin-gist-brin-skipscan", nextTitle: t("PostgreSQL Indexes ও Skip Scan", "PostgreSQL Indexes & Skip Scan") },
    },
  },
];
