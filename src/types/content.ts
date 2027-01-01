export type Lang = "bn" | "en";
export type Theme = "light" | "dark";
export type CodeLang =
  | "c"
  | "rust"
  | "csharp"
  | "python"
  | "go"
  | "typescript"
  | "bash"
  | "yaml"
  | "hcl"
  | "sql";
export type LessonStatus = "learning" | "done" | "skip";
export type SkillTier = "Apprentice" | "Practitioner" | "Expert";

export interface BiText {
  bn: string;
  en: string;
}

export interface CodeSnippet {
  code: string;
  note: BiText;
  runCmd: string;
}

export interface CodeExample {
  title: BiText;
  description: BiText;
  c?: CodeSnippet;
  rust?: CodeSnippet;
  csharp?: CodeSnippet;
  python?: CodeSnippet;
  go?: CodeSnippet;
  typescript?: CodeSnippet;
  bash?: CodeSnippet;
  yaml?: CodeSnippet;
  hcl?: CodeSnippet;
  sql?: CodeSnippet;
}

export interface QuizQuestion {
  id: string;
  question: BiText;
  options: BiText[];
  correctIndex: number;
  explanation: BiText;
}

export interface ReviewItem {
  quizId: string;
  lessonSlug: string;
  question: BiText;
  options: BiText[];
  correctIndex: number;
  explanation: BiText;
  intervalDays: number; // 1 -> 3 -> 7 -> 14 -> mastered
  nextReviewAt: number; // epoch ms
  streak: number;
}

export interface ReadingRef {
  title: string;
  author: string;
  section: BiText;
  isFree?: boolean;
  url?: string;
}

export interface KeyTakeaway {
  title: BiText;
  detail: BiText;
}

export type VisualizerId =
  | "byte-memory"
  | "pointer-swap"
  | "stack-heap"
  | "safety-compare"
  | "virtual-memory"
  | "paging-tlb"
  | "race-condition"
  | "deadlock"
  | "tcp-tls"
  | "btree-lsm"
  | "consistent-hashing"
  | "rate-limiter"
  | "zero-trust"
  | "web-owasp"
  | "owasp-llm"
  | "secure-rag"
  | "dotnet-pipeline"
  | "sql-index"
  | "big-o"
  | "graph-traversal"
  | "architecture-layers"
  | "system-thinking"
  | "csharp-vars-boxes"
  | "csharp-loop-array"
  | "csharp-oop-heap"
  | "csharp-linq-pipeline"
  | "csharp-async-flow"
  | "dotnet-resilience-cache"
  | "dotnet-gc-generations"
  | "dotnet-span-slice"
  | "c-pointer-string"
  | "rust-ownership-move"
  | "process-fork-tree"
  | "cpu-scheduler"
  | "page-replacement"
  | "cv-semaphore-lab"
  | "fs-inode-layout"
  | "two-pass-assembler"
  | "mvcc-isolation"
  | "replication-quorum"
  | "raft-consensus"
  | "stream-pipeline"
  | "api-cache-stampede"
  | "auth-trace-flow"
  | "k8s-rollout-probes"
  | "pg-explain-vacuum"
  | "realtime-protocols"
  | "cache-storage-policies"
  | "geo-prob-scale"
  | "deploy-rollout-strategies"
  | "russian-cyrillic-cases";

export type CodeMode =
  | "tri-lang"
  | "csharp-only"
  | "c-only"
  | "rust-only"
  | "polyglot-backend"
  | "devops-sre"
  | "postgres-dba"
  | "russian-lang";

export interface DeepPrimer {
  title: BiText;
  intro: BiText;
  terms: { term: string; meaning: BiText }[];
}

export interface DeepNaiveExample {
  heading: BiText;
  intro: BiText;
  lang: CodeLang;
  code: string;
  output: string;
  whyItFailed: BiText[];
}

export interface DeepMicroStep {
  stepTitle: BiText;
  explain: BiText;
  lang: CodeLang;
  code: string;
  output: string;
  breakdown: BiText[];
}

export interface DeepSymbolWarning {
  title: BiText;
  items: { symbol: string; context: BiText; meaning: BiText }[];
}

export interface DeepExpressionItem {
  expr: string;
  type: string;
  value: string;
  explanation: BiText;
}

export interface DeepTrapItem {
  title: BiText;
  severity: "compile-error" | "crash" | "security" | "perf";
  lang: CodeLang;
  incorrectCode: string;
  errorOutput: string;
  correctCode: string;
  explanation: BiText;
}

export interface DeepAdvancedDive {
  heading: BiText;
  intro: BiText;
  blocks: { title: BiText; body: BiText; lang?: CodeLang; code?: string }[];
  checklist: BiText[];
}

export interface DeepPracticePrompt {
  title: BiText;
  prompt: BiText;
  hint: BiText;
  lang: CodeLang;
  sampleSolution: string;
  variationTwists?: { title: BiText; prompt: BiText }[];
}

export type PracticeLoopStep =
  | "build"
  | "stuck"
  | "investigate"
  | "fix"
  | "rebuild"
  | "vary";

export type DailyMinGoal = "1-bug" | "1-function" | "10-min";

export interface ActiveDayReps {
  builds: number;
  errorsDiagnosed: number;
  rebuilds: number;
  variations: number;
}

export interface MicroBuildSpec {
  id: string;
  slug: string;
  track: "c" | "rust" | "csharp" | "js" | "python" | "sql" | "backend";
  courseSlug: string;
  estimatedMinutes: number;
  level: "Boring Starter" | "Core Rep" | "Twist Rep";
  title: BiText;
  boringGoal: BiText;
  constraints: BiText[];
  stuckScenarios: BiText[];
  aiTeacherPrompt: BiText;
  variations: { title: BiText; twist: BiText }[];
  verificationChecklist: BiText[];
}

export interface DeepChapterContent {
  primer: DeepPrimer;
  naiveExample: DeepNaiveExample;
  microSteps: DeepMicroStep[];
  symbolWarning?: DeepSymbolWarning;
  expressionInspector?: DeepExpressionItem[];
  walkthroughTitle?: BiText;
  traps: DeepTrapItem[];
  advancedDive: DeepAdvancedDive;
  practicePrompt?: DeepPracticePrompt;
  nextBridge: { text: BiText; nextSlug: string; nextTitle: BiText };
  extraTradeoffs?: {
    label: BiText;
    c: BiText;
    rust: BiText;
    csharp: BiText;
  }[];
  extraQuiz?: QuizQuestion[];
}

export interface LessonData {
  slug: string;
  stageId: number;
  order: number;
  codeMode?: CodeMode;
  csharpCurriculumTier?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  cCurriculumTier?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  rustCurriculumTier?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  osCurriculumTier?: 0 | 1 | 2 | 3 | 4;
  systemsCurriculumTier?: 0 | 1 | 2 | 3 | 4;
  title: BiText;
  shortTitle: BiText;
  summary: BiText;
  readMinutes: number;
  difficulty: SkillTier | "Beginner" | "Intermediate" | "Advanced";
  prerequisites: string[];
  whyItMatters: BiText;
  mentalModel: {
    heading: BiText;
    paragraphs: BiText[];
    analogy: BiText;
  };
  predictPuzzle?: {
    prompt: BiText;
    answer: BiText;
  };
  visualizerId: VisualizerId;
  visualizerIntro: BiText;
  codeExample: CodeExample;
  keyTakeaways: KeyTakeaway[];
  tradeoffColumns?: [string, string, string];
  tradeoffs: {
    label: BiText;
    c: BiText;
    rust: BiText;
    csharp: BiText;
  }[];
  quiz: QuizQuestion[];
  furtherReading: ReadingRef[];
  deepChapter?: DeepChapterContent;
}

export interface PlannedLesson {
  title: BiText;
  summary: BiText;
}

export interface StageInfo {
  id: number;
  code: string;
  title: BiText;
  subtitle: BiText;
  status: "live" | "coming-soon";
  accent: string;
  prerequisites: number[];
  dagPos: { col: number; row: number };
  lessonSlugs: string[];
  plannedLessons?: PlannedLesson[];
}

export interface ExerciseItem {
  id: string;
  trackId: number;
  lessonSlug?: string;
  tier: SkillTier;
  category: string;
  mysteryHint?: BiText;
  title: BiText;
  scenario: BiText;
  codeSnippet?: string;
  codeLang?: CodeLang | "http" | "text";
  options: BiText[];
  correctIndex: number;
  explanation: BiText;
  xp: number;
}

export type ProjectLevel = "Beginner" | "Intermediate" | "Advanced" | "Staff+";

export interface ProjectMilestone {
  id: string;
  order: number;
  title: BiText;
  goal: BiText;
  tasks: BiText[];
  codeSkeleton?: {
    filename: string;
    lang: string;
    code: string;
  };
  verification: BiText;
  hint?: BiText;
}

export interface PortfolioProject {
  slug: string;
  trackId: number;
  tier: SkillTier;
  level?: ProjectLevel;
  roleSlugs?: string[];
  nativeStack?: string[];
  title: BiText;
  tagline: BiText;
  skills: string[];
  deliverables: BiText[];
  interviewPitch: BiText;
  owaspTags?: string[];
  estimatedHours: string;
  architectureDiagram?: string;
  repoStructure?: string[];
  milestones?: ProjectMilestone[];
  hints?: BiText[];
  rubric?: BiText[];
}

export interface UserProfile {
  username: string;
  displayName: string;
  bio: string;
  targetRole: string;
  isPublic: boolean;
}

export type RoleLevelId =
  | "zero"
  | "junior"
  | "mid"
  | "senior"
  | "staff"
  | "principal"
  | "distinguished"
  | "architect";

export type RoleCategory =
  | "Software Engineering"
  | "AI & Data"
  | "Cloud & Infrastructure"
  | "Security & Quality"
  | "Architecture & Leadership"
  | "Product, Design & Growth"
  | "Engineering"
  | "Security"
  | "Architecture"
  | "AI & Cloud";

export interface RoleTopicRef {
  lessonSlug?: string;
  projectSlug?: string;
  title: BiText;
  summary?: BiText;
  isPlanned?: boolean;
  priority: "core" | "recommended" | "optional";
}

export interface RoleLevel {
  id: RoleLevelId;
  label: BiText;
  description: BiText;
  scope?: BiText;
  autonomy?: BiText;
  impactRubric?: BiText[];
  items: RoleTopicRef[];
}

export interface RoleItem {
  slug: string;
  title: BiText;
  shortTitle: BiText;
  status: "live" | "planned";
  category: RoleCategory;
  icon: string;
  accent: string;
  tagline: BiText;
  whatTopLevelDoes: BiText;
  nativeStack?: string[];
  roadmapRef?: string;
  deepContentStatus?: "live" | "partial" | "blueprint";
  waveNumber?: number;
  levels: RoleLevel[];
}

export interface PlannedTopicCard {
  id: string;
  tier: 0 | 1 | 2 | 3 | 4;
  title: BiText;
  summary: BiText;
  sourceRef: string;
  estimatedBatch: string;
}

export interface TopicCategory {
  id: string;
  label: BiText;
  shortLabel: string;
  accent: string;
  description: BiText;
  lessonSlugs: string[];
  plannedItems?: PlannedTopicCard[];
  href?: string;
}

export type ProblemLang = "js" | "csharp" | "c" | "rust";
export type ProblemDifficulty = "Easy" | "Medium" | "Hard";
export type ProblemFrequency = "Very High" | "High" | "Medium";
export type ProblemSheetId =
  | "Blind 75"
  | "NeetCode 150"
  | "Grind 169"
  | "Top Interview 150"
  | "TutorialsPoint";
export type ProblemPatternId =
  | "arrays-hashing" | "two-pointers" | "sliding-window" | "stack"
  | "binary-search" | "linked-list" | "trees" | "tries"
  | "heap-pq" | "backtracking" | "graphs" | "advanced-graphs"
  | "dp-1d" | "dp-2d" | "greedy" | "intervals"
  | "math-geometry" | "bit-manipulation";

export interface ProblemTestCase {
  id: string;
  inputDisplay: string;
  argsJson: string;      // JSON array passed to JS function: fn(...JSON.parse(argsJson))
  expectedJson: string;  // JSON value compared deeply against return value
  explanation?: BiText;
}

export interface ProblemApproach {
  id: string;
  label: BiText;
  badge: "Brute Force" | "Better" | "Optimal";
  intuition: BiText;
  steps: BiText[];
  timeComplexity: string;
  spaceComplexity: string;
  timeExplain: BiText;
  spaceExplain: BiText;
  pros: BiText;
  cons: BiText;
  code: Record<ProblemLang, string>;
}

export interface DsaProblem {
  slug: string;
  number: number;
  patternId: ProblemPatternId;
  difficulty: ProblemDifficulty;
  rating: number; // Codeforces-style 800-2200
  title: BiText;
  summary: BiText;
  statement: BiText[];
  examples: { input: string; output: string; explanation: BiText }[];
  constraints: string[];
  hints: BiText[];
  breakdown: BiText[]; // Step-by-step "how to decompose & think"
  approaches: ProblemApproach[];
  bestSolutionGuide: {
    summary: BiText;
    rows: { label: string; time: string; space: string; bestWhen: BiText; verdict: BiText }[];
  };
  pitfalls: BiText[];
  entryFn: string; // exact JS function name expected by harness, e.g. "pairSumLookup"
  starterCode: Record<ProblemLang, string>;
  testCases: ProblemTestCase[];
  relatedLessonSlug?: string;
  variationTwists?: { title: BiText; prompt: BiText }[];
  companyTags?: string[];
  sheets?: ProblemSheetId[];
  topics?: string[];
  frequency?: ProblemFrequency;
  tpNumber?: string;
}

export interface CompanyCatalogItem {
  id: string;
  title: string;
  difficulty: ProblemDifficulty;
  patternId: ProblemPatternId;
  topics: string[];
  companyTags: string[];
  sheets: ProblemSheetId[];
  frequency: ProblemFrequency;
  note?: BiText;
  liveSlug?: string;
  tpCategory?: string;
}

export interface DsaPatternMeta {
  id: ProblemPatternId;
  order: number;
  title: BiText;
  shortTitle: string;
  accent: string;
  description: BiText;
  whenToUse: BiText;
  prerequisites: ProblemPatternId[];
}

export interface PlannedProblemCard {
  id: string;
  patternId: ProblemPatternId;
  title: BiText;
  difficulty: ProblemDifficulty;
  rating: number;
  targetComplexity: string;
}

export type CourseLevel = "Zero → Top 1%" | "Beginner" | "Intermediate" | "Advanced";
export type CourseGroup =
  | "languages"
  | "systems-os"
  | "architecture-data"
  | "security-ai"
  | "web-mobile"
  | "cloud-devops"
  | "ai-data"
  | "specialized"
  | "product-leadership"
  | "world-languages";

export interface CourseModule {
  id: string;
  order: number;
  badge: string;
  title: BiText;
  subtitle: BiText;
  books?: string;
  lessonSlugs: string[];
  plannedLessons?: PlannedLesson[];
}

export interface CourseDef {
  slug: string;
  group: CourseGroup;
  level: CourseLevel;
  accent: string;
  contentStatus?: "complete" | "blueprint";
  nativeStack?: string[];
  waveNumber?: number;
  title: BiText;
  shortTitle: string;
  tagline: BiText;
  description: BiText;
  outcomes: BiText[];
  prerequisites: BiText;
  modules: CourseModule[];
  relatedProjectSlugs: string[];
}
