import type { RoleItem } from "@/types/content";
import { buildLadderLevel, lessonRef, planned, projectRef } from "./ladderMeta";

export const AI_DATA_ROLES: RoleItem[] = [
  {
    slug: "ai-engineer",
    title: { bn: "AI ইঞ্জিনিয়ার", en: "AI Engineer" },
    shortTitle: { bn: "AI Engineer", en: "AI Engineer" },
    status: "live",
    category: "AI & Data",
    icon: "Sparkles",
    accent: "violet",
    nativeStack: ["Python", "TypeScript", "LLM APIs", "RAG", "Vector DB", "Evals", "MCP"],
    roadmapRef: "https://roadmap.sh/ai-engineer",
    deepContentStatus: "partial",
    waveNumber: 3,
    tagline: {
      bn: "LLM অ্যাপ, প্রম্পট/কনটেক্সট ইঞ্জিনিয়ারিং, সিকিউর RAG, AI এজেন্ট ও অটোমেটেড ইভ্যালস তৈরি।",
      en: "Build production LLM apps, context engineering pipelines, secure RAG, tool-calling agents, and automated evals.",
    },
    whatTopLevelDoes: {
      bn: "একজন **Principal AI Engineer** মডেলকে শুধু API কল করেন না — তিনি ডিটারমিনিস্টিক ইভ্যালুয়েশন হারনেস, হাইব্রিড রিট্রিভাল, প্রম্পট-ইনজেকশন প্রতিরোধ, ল্যাটেন্সি/কস্ট রাউটিং এবং নিরাপদ এজেন্ট স্যান্ডবক্সিং আর্কিটেক্ট করেন।",
      en: "A **Principal AI Engineer** builds reliable AI systems with automated eval harnesses, hybrid retrieval, cost/latency routing, prompt-injection security, and sandboxed agent execution.",
    },
    levels: [
      buildLadderLevel("zero", { bn: "LLM কীভাবে কাজ করে, টোকেন, কনটেক্সট উইন্ডো ও প্রথম API কল।", en: "How LLMs work, tokens, context windows & first API call." }, [
        planned("Python/TS বেসিক, JSON Schema ও LLM SDK (Streaming)", "Python/TS Basics, Structured Output & Streaming"),
        planned("টোকেনাইজেশন, টেম্পারেচার, কনটেক্সট ও কস্ট হিসাব", "Tokenization, Temperature, Context & Cost Math"),
      ]),
      buildLadderLevel("junior", { bn: "প্রম্পট ও কনটেক্সট ইঞ্জিনিয়ারিং, এমবেডিংস ও সিম্পল RAG।", en: "Prompt/context engineering, embeddings & basic RAG." }, [
        planned("Few-Shot, Chain-of-Thought ও সিস্টেম প্রম্পট প্যাটার্ন", "Prompt & Context Engineering Patterns"),
        planned("Embeddings, Chunking ও Vector Search (pgvector/Qdrant)", "Embeddings, Chunking & Vector Databases"),
      ]),
      buildLadderLevel("mid", { bn: "প্রোডাকশন RAG, টুল কলিং, MCP ও ইভ্যালুয়েশন।", en: "Hybrid RAG, tool calling, MCP & offline evals." }, [
        lessonRef("secure-rag-defense", "সিকিউর RAG, Tenant ACL ও DLP ডিফেন্স", "Secure RAG, Tenant ACL & DLP Defense"),
        lessonRef("owasp-llm-top10", "OWASP LLM Top 10 ও প্রম্পট ইনজেকশন", "OWASP LLM Top 10 & Prompt Injection"),
        projectRef("secure-rag-guardrails", "প্রজেক্ট: Secure RAG Pipeline with Guardrails", "Project: Secure RAG Pipeline with Guardrails"),
      ]),
      buildLadderLevel("senior", { bn: "অটোনোমাস এজেন্ট, স্যান্ডবক্সিং, ক্যাশিং ও প্রোডাকশন অবজারভেবিলিটি।", en: "Tool-calling agents, sandboxing, semantic caching & tracing." }, [
        planned("Agent Loops, Memory, Checkpointing ও Human-in-the-Loop", "Agent Orchestration, Memory & Human-in-the-Loop"),
        projectRef("agent-mcp-hardening", "প্রজেক্ট: AI Agent Tool-Scope & MCP Hardening", "Project: AI Agent Tool-Scope & MCP Hardening"),
        lessonRef("api-rate-limiter", "টোকেন বাজেটিং, রেট লিমিটিং ও ফলব্যাক রাউটিং", "Token Budgeting, Rate Limiting & Fallbacks"),
      ]),
      buildLadderLevel("staff", { bn: "ইভ্যালুয়েশন প্ল্যাটফর্ম, মডেল রাউটিং ও কস্ট/কোয়ালিটি অপ্টিমাইজেশন।", en: "Org-wide eval platforms, model routing & quality gates." }, [
        planned("LLM-as-a-Judge, Regression Suites ও Online A/B Evals", "LLM-as-a-Judge, Regression & Online Evals"),
        planned("Multi-Model Routing, Prompt Caching ও Distillation", "Model Routing, Prompt Caching & Distillation"),
      ]),
      buildLadderLevel("principal", { bn: "কোম্পানি-ওয়াইড AI প্ল্যাটফর্ম, গভর্ন্যান্স ও রিস্ক আর্কিটেকচার।", en: "Enterprise AI platform architecture, safety & governance." }, [
        planned("AI Safety Red Teaming, PII/Compliance ও Audit Architecture", "AI Red Teaming, Privacy & Governance"),
        projectRef("llm-eval-gateway", "প্রজেক্ট: Multi-Model AI Gateway & Eval Harness", "Project: Multi-Model AI Gateway & Eval Harness"),
      ]),
      buildLadderLevel("distinguished", { bn: "নতুন এজেন্টিক আর্কিটেকচার, রিসার্চ-টু-প্রোডাক্ট ও সেফটি স্ট্যান্ডার্ড।", en: "Novel agentic architectures & industry safety standards." }, [
        planned("Agentic Systems Research, MCP/Open Specs ও Alignment", "Agentic Systems Research & Industry Standards"),
      ]),
    ],
  },
  {
    slug: "inference-engineering",
    title: { bn: "ইনফারেন্স ইঞ্জিনিয়ারিং", en: "Inference Engineering" },
    shortTitle: { bn: "Inference Eng", en: "Inference Eng" },
    status: "live",
    category: "AI & Data",
    icon: "Cpu",
    accent: "rose",
    nativeStack: ["Python", "C++", "CUDA", "PyTorch", "vLLM", "TensorRT-LLM", "Triton"],
    roadmapRef: "https://roadmap.sh/inference-engineering",
    deepContentStatus: "blueprint",
    waveNumber: 3,
    tagline: {
      bn: "GPU মেমোরি, কোয়ান্টাইজেশন, KV Cache, vLLM ও লো-ল্যাটেন্সি LLM সার্ভিং সিস্টেম।",
      en: "Optimize LLM serving with GPU memory math, KV cache, quantization, vLLM, Triton kernels, and TensorRT-LLM.",
    },
    whatTopLevelDoes: {
      bn: "একজন **Principal Inference Engineer** প্রতি টোকেন খরচ ও TTFT/ITL ল্যাটেন্সি নাটকীয়ভাবে কমাতে GPU VRAM ব্যান্ডউইথ, PagedAttention, FP8/INT4 কোয়ান্টাইজেশন, Speculative Decoding ও কাস্টম CUDA/Triton কার্নেল ডিজাইন করেন।",
      en: "A **Principal Inference Engineer** slashes cost-per-token and tail latency through roofline modeling, PagedAttention, FP8/INT4 quantization, speculative decoding, disaggregated prefill/decode, and custom CUDA/Triton kernels.",
    },
    levels: [
      buildLadderLevel("zero", { bn: "কম্পিউটার আর্কিটেকচার, CPU বনাম GPU ও টোকেন জেনারেশন।", en: "CPU vs GPU architecture, FLOPs & autoregressive decoding." }, [
        lessonRef("bytes-and-addresses", "বাইট, ডেটা টাইপ (FP32/FP16/BF16/INT8) ও মেমোরি", "Bytes, Float Formats & Memory Layout"),
        planned("LLM Prefill বনাম Decode ফেজ এবং TTFT/TPOT মেট্রিকস", "Prefill vs Decode Phases & TTFT/TPOT Metrics"),
      ]),
      buildLadderLevel("junior", { bn: "PyTorch মডেল লোডিং, ব্যাচিং ও vLLM দিয়ে লোকাল সার্ভিং।", en: "Serving open models with PyTorch, batching & vLLM." }, [
        planned("HuggingFace Transformers, vLLM ও OpenAI-Compatible Serving", "Open Model Serving with vLLM & Transformers"),
        planned("GPU VRAM হিসাব: Weights + Activations + KV Cache", "GPU VRAM Sizing: Weights + KV Cache"),
      ]),
      buildLadderLevel("mid", { bn: "কোয়ান্টাইজেশন, কনটিনিউয়াস ব্যাচিং ও প্রোফাইলিং।", en: "Quantization, continuous batching & profiling." }, [
        planned("GPTQ, AWQ, FP8/INT4 Quantization ও Accuracy Trade-offs", "Quantization (FP8/AWQ/GPTQ) & Quality Trade-offs"),
        planned("Continuous Batching, PagedAttention ও Prefix Caching", "Continuous Batching & PagedAttention"),
      ]),
      buildLadderLevel("senior", { bn: "Tensor/Pipeline প্যারালালিজম, Speculative Decoding ও CUDA বেসিক।", en: "Multi-GPU parallelism, speculative decoding & CUDA." }, [
        planned("Tensor Parallelism (TP), Pipeline Parallelism (PP) ও NCCL", "Multi-GPU TP/PP & NCCL Communication"),
        planned("Speculative Decoding ও Nsight Systems প্রোফাইলিং", "Speculative Decoding & Nsight Profiling"),
        projectRef("quantized-vllm-bench", "প্রজেক্ট: Quantized LLM Serving Benchmark Lab", "Project: Quantized LLM Serving Benchmark Lab"),
      ]),
      buildLadderLevel("staff", { bn: "Disaggregated Prefill/Decode ও মাল্টি-নোড GPU রাউটিং।", en: "Disaggregated serving & KV-aware cluster routing." }, [
        planned("Disaggregated Serving, KV-Cache Aware Load Balancing", "Disaggregated Prefill/Decode & KV Routing"),
        planned("LoRA Multi-Tenant Serving ও GPU Autoscaling", "Multi-LoRA Serving & Cost-Aware Autoscaling"),
      ]),
      buildLadderLevel("principal", { bn: "কাস্টম Triton/CUDA কার্নেল ও হার্ডওয়্যার কো-ডিজাইন।", en: "Custom Triton/CUDA kernels & hardware-software co-design." }, [
        planned("FlashAttention মেমোরি হায়ারার্কি ও Custom Triton Kernels", "FlashAttention & Custom Triton Kernels"),
      ]),
      buildLadderLevel("distinguished", { bn: "পরবর্তী প্রজন্মের কম্পাইলার, সিলিকন টার্গেটিং ও ইনফারেন্স আর্কিটেকচার।", en: "ML compilers, silicon targets & frontier serving research." }, [
        planned("MLIR/TVM কম্পাইলার, NVLink/RDMA ফ্যাব্রিক ও কাস্টম এক্সিলারেটর", "MLIR/XLA Compilers & Accelerator Co-Design"),
      ]),
    ],
  },
  {
    slug: "ml-ai-engineer",
    title: { bn: "মেশিন লার্নিং ইঞ্জিনিয়ার", en: "Machine Learning Engineer" },
    shortTitle: { bn: "ML Engineer", en: "ML Engineer" },
    status: "live",
    category: "AI & Data",
    icon: "Brain",
    accent: "fuchsia",
    nativeStack: ["Python", "NumPy", "Scikit-Learn", "PyTorch", "SQL", "Linear Algebra"],
    roadmapRef: "https://roadmap.sh/machine-learning",
    deepContentStatus: "blueprint",
    waveNumber: 3,
    tagline: {
      bn: "ম্যাথ ফাউন্ডেশন (Linear Algebra, Probability), ক্লাসিক্যাল ML, Deep Learning ও ট্রান্সফরমার।",
      en: "Master ML math foundations, classical algorithms, PyTorch deep learning, and transformer architectures.",
    },
    whatTopLevelDoes: {
      bn: "একজন **Principal ML Engineer** শুধু মডেল ট্রেন করেন না — তিনি ডেটা লেবেল কোয়ালিটি, ফিচার ইঞ্জিনিয়ারিং, ক্যালিব্রেশন, ডিস্ট্রিবিউশন শিফট ও প্রোডাকশন রিলায়েবিলিটি মিলিয়ে ব্যবসার আসল মেট্রিক উন্নতি করেন।",
      en: "A **Principal ML Engineer** drives measurable business lift through disciplined problem framing, data/feature engineering, deep architectures, rigorous offline/online validation, and scalable training.",
    },
    levels: [
      buildLadderLevel("zero", { bn: "Python, NumPy, Pandas, Linear Algebra ও প্রোবাবিলিটি।", en: "Python, NumPy, Pandas, linear algebra & probability." }, [
        planned("Linear Algebra: Vectors, Matrices, Eigenvalues ও SVD", "Linear Algebra: Vectors, Matrices, Eigenvalues & SVD"),
        planned("Probability, Distributions, Bayes ও Calculus (Gradients)", "Probability, Bayes Rule & Multivariable Calculus"),
      ]),
      buildLadderLevel("junior", { bn: "ক্লাসিক্যাল ML, Supervised/Unsupervised ও ভ্যালিডেশন।", en: "Classical ML algorithms & proper validation splits." }, [
        planned("Regression, Trees, XGBoost, SVM ও Clustering (k-Means)", "Regression, Random Forests, XGBoost & Clustering"),
        planned("Cross-Validation, Bias-Variance ও Data Leakage প্রতিরোধ", "Cross-Validation, Bias-Variance & Leakage Defense"),
        projectRef("ml-fraud-detector", "প্রজেক্ট: End-to-End Tabular Fraud Detector", "Project: End-to-End Tabular Fraud Detector"),
      ]),
      buildLadderLevel("mid", { bn: "PyTorch, নিউরাল নেটওয়ার্ক, CNN, RNN ও রেগুলারাইজেশন।", en: "PyTorch, neural nets, backprop, CNNs & optimization." }, [
        planned("Backpropagation, Autograd, AdamW, Dropout ও BatchNorm", "Backprop, Autograd, Optimizers & Regularization"),
        planned("Computer Vision (CNN/ViT) ও NLP (Embeddings/Attention)", "Vision (CNN/ViT) & NLP (Attention/Transformers)"),
      ]),
      buildLadderLevel("senior", { bn: "ট্রান্সফরমার আর্কিটেকচার, ফাইন-টিউনিং ও ডিস্ট্রিবিউটেড ট্রেনিং।", en: "Transformers, LoRA fine-tuning & distributed training." }, [
        planned("Self-Attention, RoPE, Fine-Tuning (LoRA/QLoRA) ও DPO/RLHF", "Transformers, LoRA/QLoRA Fine-Tuning & Alignment"),
        planned("PyTorch DDP/FSDP ও Mixed Precision ট্রেনিং", "Distributed Training (DDP/FSDP) & Mixed Precision"),
      ]),
      buildLadderLevel("staff", { bn: "র‍্যাংকিং/রিকমেন্ডার সিস্টেম, ফিচার স্টোর ও এক্সপেরিমেন্টেশন।", en: "RecSys/ranking systems, feature stores & online experiments." }, [
        planned("Two-Tower Retrieval, Ranking Models ও Cold-Start সমস্যা", "Retrieval/Ranking Systems & Feature Stores"),
      ]),
      buildLadderLevel("principal", { bn: "কোম্পানি-ওয়াইড ML স্ট্র্যাটেজি ও মাল্টি-মোডাল ফাউন্ডেশন।", en: "Company-wide ML bets & multimodal platform design." }, [
        planned("ডাটা ফ্লাইহুইল, ড্রিফট ডিটেকশন ও মডেল গভর্ন্যান্স", "Data Flywheels, Drift & Model Governance"),
      ]),
      buildLadderLevel("distinguished", { bn: "ফ্রন্টিয়ার আর্কিটেকচার রিসার্চ ও SOTA পেপার ইমপ্লিমেন্টেশন।", en: "Frontier ML research & NeurIPS/ICML-grade breakthroughs." }, [
        planned("নভেল আর্কিটেকচার রিসার্চ, Scaling Laws ও ওপেন মডেল প্রকাশ", "Scaling Laws, Novel Architectures & Open Research"),
      ]),
    ],
  },
  {
    slug: "ai-data-scientist",
    title: { bn: "AI ও ডেটা সায়েন্টিস্ট", en: "AI & Data Scientist" },
    shortTitle: { bn: "Data Scientist", en: "Data Scientist" },
    status: "live",
    category: "AI & Data",
    icon: "LineChart",
    accent: "blue",
    nativeStack: ["Python", "SQL", "Statistics", "SciPy", "Causal Inference", "PyTorch"],
    roadmapRef: "https://roadmap.sh/ai-data-scientist",
    deepContentStatus: "blueprint",
    waveNumber: 3,
    tagline: {
      bn: "পরিসংখ্যান, হাইপোথিসিস টেস্টিং, A/B এক্সপেরিমেন্ট, কজাল ইনফারেন্স ও AI মডেলিং।",
      en: "Turn data into scientific decisions using statistics, experimentation, causal inference, and predictive AI.",
    },
    whatTopLevelDoes: {
      bn: "একজন **Principal Data Scientist** শুধু চার্ট বা মডেল দেখান না — তিনি সঠিক নর্থ-স্টার মেট্রিক সংজ্ঞায়িত করেন, বায়াস/কনফাউন্ডিং ধরে কজাল এফেক্ট প্রমাণ করেন এবং কোম্পানির কোটি ডলারের সিদ্ধান্তকে বিজ্ঞানসম্মত করেন।",
      en: "A **Principal Data Scientist** shapes company strategy through causal inference, rigorous experimentation platforms, metric design, and high-trust probabilistic forecasting.",
    },
    levels: [
      buildLadderLevel("zero", { bn: "ডেসক্রিপটিভ স্ট্যাটিসটিক্স, SQL বেসিক ও Python EDA।", en: "Descriptive stats, SQL basics & exploratory analysis." }, [
        planned("Mean/Median/Variance, Distributions ও SQL Aggregations", "Statistics Basics & SQL Aggregations"),
        planned("Pandas, Matplotlib/Seaborn দিয়ে EDA ও ডেটা ক্লিনিং", "Python EDA & Data Cleaning"),
      ]),
      buildLadderLevel("junior", { bn: "হাইপোথিসিস টেস্টিং, p-value ও প্রেডিক্টিভ বেসলাইন।", en: "Hypothesis testing, confidence intervals & baselines." }, [
        planned("t-test, Chi-Square, Confidence Intervals ও Statistical Power", "Hypothesis Testing, Power & Intervals"),
        planned("Regression, Time-Series বেসিক ও Storytelling", "Regression, Time-Series & Visual Storytelling"),
      ]),
      buildLadderLevel("mid", { bn: "A/B টেস্টিং, এক্সপেরিমেন্ট ডিজাইন ও প্রোবাবিলিস্টিক মডেল।", en: "A/B experimentation, Bayesian stats & feature impact." }, [
        planned("A/B Test Pitfalls (Peeking, Simpson's Paradox, SRM)", "A/B Test Design & Common Statistical Traps"),
        projectRef("ab-experiment-platform", "প্রজেক্ট: Statistical A/B Test Analyzer", "Project: Statistical A/B Test Analyzer"),
      ]),
      buildLadderLevel("senior", { bn: "কজাল ইনফারেন্স (DiD, IV, PSM) ও অপ্টিমাইজেশন।", en: "Causal inference, uplift modeling & forecasting." }, [
        planned("Causal Inference: Diff-in-Diff, Propensity Matching & RDD", "Causal Inference: DiD, PSM, IV & RDD"),
        planned("Bayesian Modeling ও Hierarchical Forecasts", "Bayesian Inference & Forecasting"),
      ]),
      buildLadderLevel("staff", { bn: "এক্সপেরিমেন্টেশন প্ল্যাটফর্ম, CUPED ও মাল্টি-আর্মড ব্যান্ডিট।", en: "Experimentation platforms, variance reduction & bandits." }, [
        planned("CUPED Variance Reduction ও Switchback Experiments", "CUPED & Marketplace Switchback Tests"),
      ]),
      buildLadderLevel("principal", { bn: "মাল্টি-ইয়ার মেট্রিক সিস্টেম ও স্ট্র্যাটেজিক অ্যালোকেশন।", en: "Company metric architecture & economic modeling." }, [
        planned("North-Star Metric Trees ও Long-Term Value Modeling", "North-Star Metric Trees & LTV Models"),
      ]),
      buildLadderLevel("distinguished", { bn: "নতুন কজাল/স্ট্যাটিস্টিক্যাল মেথড ও রিসার্চ লিডারশিপ।", en: "Novel statistical methods & scientific leadership." }, [
        planned("একাডেমিক/ইন্ডাস্ট্রি মেথডোলজি প্রকাশ ও রিসার্চ অ্যাডভাইজরি", "Research Publications & Methodological Innovation"),
      ]),
    ],
  },
  {
    slug: "data-engineer",
    title: { bn: "ডেটা ইঞ্জিনিয়ার", en: "Data Engineer" },
    shortTitle: { bn: "Data Engineer", en: "Data Engineer" },
    status: "live",
    category: "AI & Data",
    icon: "Database",
    accent: "amber",
    nativeStack: ["SQL", "Python", "Spark", "dbt", "Airflow", "Kafka", "Iceberg"],
    roadmapRef: "https://roadmap.sh/data-engineer",
    deepContentStatus: "partial",
    waveNumber: 3,
    tagline: {
      bn: "ডেটা পাইপলাইন, ETL/ELT, লেকহাউস, স্ট্রিমিং (Kafka), Spark, dbt ও ডেটা কোয়ালিটি।",
      en: "Design reliable data pipelines, lakehouses, streaming systems, warehouses, and data governance at scale.",
    },
    whatTopLevelDoes: {
      bn: "একজন **Principal Data Engineer** কোটি কোটি ইভেন্টের জিরো-লস পাইপলাইন, ACID লেকহাউস ফরম্যাট (Iceberg/Delta), আইডেম্পোটেন্ট ব্যাকফিল, কস্ট গভর্ন্যান্স এবং ML/BI-এর জন্য নির্ভরযোগ্য ডেটা কন্ট্র্যাক্ট তৈরি করেন।",
      en: "A **Principal Data Engineer** owns petabyte-scale lakehouse platforms, streaming semantics (exactly-once), idempotent backfills, data contracts, lineage, and compute/storage cost efficiency.",
    },
    levels: [
      buildLadderLevel("zero", { bn: "SQL বেসিক, ডেটা ফরম্যাট (CSV/JSON/Parquet) ও Python স্ক্রিপ্টিং।", en: "SQL, file formats (CSV/JSON/Parquet) & Python scripting." }, [
        planned("SQL JOINs, CTEs, Window Functions ও Normalization", "SQL CTEs, Window Functions & Relational Design"),
        planned("Row-Oriented বনাম Columnar (Parquet/Arrow) স্টোরেজ", "Row vs Columnar Storage (Parquet/Arrow)"),
      ]),
      buildLadderLevel("junior", { bn: "ডাইমেনশনাল মডেলিং, ETL/ELT স্ক্রিপ্ট ও dbt বেসিক।", en: "Dimensional modeling, ETL/ELT & dbt basics." }, [
        planned("Star Schema, Fact/Dimension টেবিল ও SCD Type 2", "Star Schema, Fact/Dim Tables & SCD Type 2"),
        planned("dbt Models, Tests ও SQL Documentation", "dbt Transformations, Tests & Lineage"),
      ]),
      buildLadderLevel("mid", { bn: "অর্কেস্ট্রেশন (Airflow), ইনক্রিমেন্টাল লোড ও ডেটা কোয়ালিটি।", en: "Airflow orchestration, incremental loads & data quality." }, [
        planned("Airflow/Dagster DAG ডিজাইন, Idempotency ও Backfills", "Airflow/Dagster, Idempotency & Backfills"),
        lessonRef("ddia-data-models-encoding-evolution", "স্কিমা ইভোলিউশন ও ডেটা এনকোডিং (Avro/Protobuf)", "Schema Evolution & Avro/Protobuf"),
        projectRef("lakehouse-elt-pipeline", "প্রজেক্ট: Modern ELT Lakehouse (dbt + DuckDB/Iceberg)", "Project: Modern ELT Lakehouse (dbt + Iceberg)"),
      ]),
      buildLadderLevel("senior", { bn: "স্ট্রিমিং (Kafka), ডিস্ট্রিবিউটেড প্রসেসিং (Spark) ও CDC।", en: "Kafka streaming, Spark tuning & CDC ingestion." }, [
        lessonRef("ddia-batch-stream-processing", "ব্যাচ ও স্ট্রিম প্রসেসিং, Event-Time ও Watermarks", "Batch/Stream Processing & Watermarks"),
        planned("Apache Spark Partitioning, Skew ও Shuffle Optimization", "Spark Tuning: Partitioning, Skew & Shuffle"),
      ]),
      buildLadderLevel("staff", { bn: "লেকহাউস (Iceberg/Delta), ডেটা কন্ট্র্যাক্ট ও ফিনঅপস।", en: "Open table formats, data contracts & FinOps." }, [
        lessonRef("ddia-replication-partitioning-sharding", "ডেটা পার্টিশনিং ও মাল্টি-ক্লাস্টার আর্কিটেকচার", "Data Partitioning & Multi-Cluster Design"),
        planned("Apache Iceberg, Data Contracts ও Query Cost Governance", "Apache Iceberg, Data Contracts & FinOps"),
      ]),
      buildLadderLevel("principal", { bn: "এন্টারপ্রাইজ ডেটা প্ল্যাটফর্ম, গভর্ন্যান্স ও রিয়েল-টাইম AI ফিড।", en: "Enterprise data platform strategy & real-time AI pipelines." }, [
        planned("Data Mesh ট্রেড-অফ, PII Lineage ও Multi-Region DR", "Data Mesh Trade-offs, Governance & DR"),
      ]),
      buildLadderLevel("distinguished", { bn: "নতুন স্টোরেজ/কোয়েরি ইঞ্জিন ও ওপেন ডেটা স্ট্যান্ডার্ড।", en: "Query/table format invention & open-source leadership." }, [
        planned("ভেক্টরাইজড কোয়েরি এক্সিকিউশন ও ওপেন টেবিল স্পেক", "Vectorized Execution & Open Format Specs"),
      ]),
    ],
  },
  {
    slug: "data-analyst",
    title: { bn: "ডেটা অ্যানালিস্ট", en: "Data Analyst" },
    shortTitle: { bn: "Data Analyst", en: "Data Analyst" },
    status: "live",
    category: "AI & Data",
    icon: "BarChart3",
    accent: "cyan",
    nativeStack: ["SQL", "Excel/Sheets", "Python", "Pandas", "Tableau/Power BI", "Statistics"],
    roadmapRef: "https://roadmap.sh/data-analyst",
    deepContentStatus: "blueprint",
    waveNumber: 3,
    tagline: {
      bn: "SQL, এক্সেল, Python অ্যানালাইসিস ও ডেটা ভিজ্যুয়ালাইজেশন দিয়ে বাস্তব বিজনেস ইনসাইট বের করা।",
      en: "Extract actionable business insights using SQL, spreadsheets, Python, and clear visual storytelling.",
    },
    whatTopLevelDoes: {
      bn: "একজন **Principal Data Analyst** শুধু রিপোর্ট বানান না — তিনি অস্পষ্ট বিজনেস প্রশ্নকে পরিষ্কার মেট্রিক ফ্রেমওয়ার্কে রূপান্তর করেন, ডেটা অ্যানোমালি ধরেন এবং লিডারশিপের সিদ্ধান্তে সরাসরি প্রভাব ফেলেন।",
      en: "A **Principal Data Analyst** turns ambiguous executive questions into trusted metric definitions, uncovers root-cause business drivers, and institutionalizes self-serve analytics.",
    },
    levels: [
      buildLadderLevel("zero", { bn: "স্প্রেডশিট ফর্মুলা, ডেটা লিটারেসি ও SQL বেসিক।", en: "Spreadsheet mastery, data literacy & SQL basics." }, [
        planned("Excel/Sheets: XLOOKUP, Pivot Tables ও Data Cleaning", "Spreadsheets: Lookups, Pivot Tables & Cleaning"),
        planned("SQL SELECT, WHERE, GROUP BY ও JOINs", "SQL Fundamentals: Filter, Join & Group"),
      ]),
      buildLadderLevel("junior", { bn: "অ্যাডভান্সড SQL, বেসিক স্ট্যাটিসটিক্স ও প্রথম ড্যাশবোর্ড।", en: "Intermediate SQL, stats basics & clear dashboards." }, [
        planned("SQL Window Functions, Cohort ও Funnel অ্যানালাইসিস", "SQL Window Functions, Cohorts & Funnels"),
        planned("ভিজ্যুয়ালাইজেশন প্রিন্সিপালস ও ড্যাশবোর্ড ডিজাইন", "Chart Choice & Dashboard UX Fundamentals"),
      ]),
      buildLadderLevel("mid", { bn: "Python/Pandas অটোমেশন ও বিজনেস KPI মডেলিং।", en: "Python/Pandas automation & business KPI modeling." }, [
        planned("Python/Pandas দিয়ে রিপিটেটিভ রিপোর্ট অটোমেশন", "Automating Analysis with Python & Pandas"),
        projectRef("saas-metrics-analytics-case", "প্রজেক্ট: SaaS Retention & Revenue Analytics Case", "Project: SaaS Retention & Revenue Analytics Case"),
      ]),
      buildLadderLevel("senior", { bn: "রুট-কজ অ্যানালাইসিস, ফোরকাস্টিং ও ডেটা গভর্ন্যান্স।", en: "Root-cause analysis, forecasting & stakeholder partnering." }, [
        planned("Metric Decomposition, Variance Analysis ও Anomaly Detection", "Metric Decomposition & Anomaly Analysis"),
      ]),
      buildLadderLevel("staff", { bn: "সেলফ-সার্ভ অ্যানালিটিক্স আর্কিটেকচার ও সেমান্টিক লেয়ার।", en: "Self-serve analytics platforms & semantic metrics layers." }, [
        planned("একক সোর্স-অফ-ট্রুথ KPI রেজিস্ট্রি ও dbt/Semantic Layer", "Metric Registry & Semantic Layer Standards"),
      ]),
      buildLadderLevel("principal", { bn: "এক্সিকিউটিভ ডিসিশন সায়েন্স ও অ্যানালিটিক্স স্ট্র্যাটেজি।", en: "Executive decision science & org-wide analytics strategy." }, [
        planned("অ্যানালিটিক্স অপারেটিং মডেল ও প্রাইসিং/গ্রোথ ইনসাইট", "Executive Advisory & Strategic Modeling"),
      ]),
      buildLadderLevel("distinguished", { bn: "অ্যানালিটিক্স স্ট্যান্ডার্ড ও ডেটা কালচার ট্রান্সফরমেশন।", en: "Company-wide data culture & analytics thought leadership." }, [
        planned("ক্রস-ইন্ডাস্ট্রি অ্যানালিটিক্স ফ্রেমওয়ার্ক ও মেন্টরশিপ", "Analytics Frameworks & Industry Playbooks"),
      ]),
    ],
  },
  {
    slug: "bi-analyst",
    title: { bn: "BI অ্যানালিস্ট", en: "BI Analyst" },
    shortTitle: { bn: "BI Analyst", en: "BI Analyst" },
    status: "live",
    category: "AI & Data",
    icon: "BarChart3",
    accent: "teal",
    nativeStack: ["SQL", "Power BI", "DAX", "Tableau/Looker", "Data Modeling", "dbt"],
    roadmapRef: "https://roadmap.sh/bi-analyst",
    deepContentStatus: "blueprint",
    waveNumber: 3,
    tagline: {
      bn: "Power BI, DAX, Looker, স্টার স্কিমা ও এন্টারপ্রাইজ এক্সিকিউটিভ ড্যাশবোর্ড ডিজাইন।",
      en: "Design executive BI dashboards, semantic models, DAX/LookML layers, and trusted enterprise reporting.",
    },
    whatTopLevelDoes: {
      bn: "একজন **Principal BI Architect** পুরো কোম্পানির ডজন ডজন বিভাগের জন্য একক সংজ্ঞার (Single Source of Truth) দ্রুতগতির সেমান্টিক মডেল, RLS সিকিউরিটি ও রিফ্রেশ-অপ্টিমাইজড রিপোর্টিং প্ল্যাটফর্ম ডিজাইন করেন।",
      en: "A **Principal BI Architect** unifies fragmented spreadsheets into governed semantic models, row-level security, blazingly fast star schemas, and executive decision systems.",
    },
    levels: [
      buildLadderLevel("zero", { bn: "বিজনেস KPI বেসিক, Excel ও SQL কোয়েরি শুরু।", en: "Business KPIs, Excel modeling & SQL foundations." }, [
        planned("KPI বনাম Metric এবং রিলেশনাল ডেটা কনসেপ্ট", "KPIs vs Metrics & Relational Concepts"),
        planned("SQL রিডিং ও বেসিক অ্যাগ্রিগেশন", "SQL Queries & Basic Aggregations"),
      ]),
      buildLadderLevel("junior", { bn: "Power BI/Tableau/Looker ও ড্যাশবোর্ড লেআউট।", en: "Power BI/Tableau dashboards & visual hierarchy." }, [
        planned("Power BI Query Editor (Power Query) ও বেসিক DAX", "Power Query & Core DAX Measures"),
        planned("এক্সিকিউটিভ ড্যাশবোর্ড লেআউট ও ফিল্টার UX", "Executive Dashboard Layout & Interactivity"),
      ]),
      buildLadderLevel("mid", { bn: "স্টার স্কিমা, অ্যাডভান্সড DAX/LookML ও RLS।", en: "Star schema modeling, advanced DAX/LookML & RLS." }, [
        planned("Star Schema, Fact/Dim রিলেশনশিপ ও Filter Context", "Star Schema & DAX Filter Context"),
        projectRef("executive-bi-star-schema", "প্রজেক্ট: Executive BI Star Schema & RLS Suite", "Project: Executive BI Star Schema & RLS Suite"),
      ]),
      buildLadderLevel("senior", { bn: "রিপোর্ট পারফরম্যান্স, dbt ইন্টিগ্রেশন ও গভর্ন্যান্স।", en: "Semantic model tuning, dbt integration & access governance." }, [
        planned("DirectQuery বনাম Import, Aggregations ও Refresh টিউনিং", "BI Performance Tuning & Incremental Refresh"),
      ]),
      buildLadderLevel("staff", { bn: "এন্টারপ্রাইজ সেমান্টিক লেয়ার ও সার্টিফায়েড ডেটা প্রোডাক্ট।", en: "Enterprise semantic layers & certified datasets." }, [
        planned("মাল্টি-টিম BI গভর্ন্যান্স, LookML/dbt Semantic Layer", "Multi-Team Semantic Layer Governance"),
      ]),
      buildLadderLevel("principal", { bn: "কর্পোরেট BI আর্কিটেকচার ও AI-রেডি সেলফ-সার্ভ অ্যানালিটিক্স।", en: "Corporate BI architecture & conversational analytics." }, [
        planned("Text-to-SQL / AI Copilot-এর জন্য নিরাপদ সেমান্টিক মডেল", "Semantic Layers for Safe AI/BI Copilots"),
      ]),
      buildLadderLevel("distinguished", { bn: "ডেটা ডিসিশন আর্কিটেকচার ও ইন্ডাস্ট্রি রিপোর্টিং স্ট্যান্ডার্ড।", en: "Enterprise decision architecture & industry standards." }, [
        planned("গ্লোবাল ফিন্যান্সিয়াল/অপারেশনাল BI স্ট্যান্ডার্ড ডিজাইন", "Global Enterprise BI Standards"),
      ]),
    ],
  },
  {
    slug: "mlops",
    title: { bn: "MLOps ইঞ্জিনিয়ার", en: "MLOps Engineer" },
    shortTitle: { bn: "MLOps", en: "MLOps" },
    status: "live",
    category: "AI & Data",
    icon: "Workflow",
    accent: "emerald",
    nativeStack: ["Python", "Docker", "Kubernetes", "MLflow", "Terraform", "Prometheus", "Ray"],
    roadmapRef: "https://roadmap.sh/mlops",
    deepContentStatus: "blueprint",
    waveNumber: 3,
    tagline: {
      bn: "মডেল ট্রেনিং পাইপলাইন, রেজিস্ট্রি, GPU অটোস্কেলিং, ড্রিফট মনিটরিং ও প্রোডাকশন ML প্ল্যাটফর্ম।",
      en: "Productionize ML at scale with reproducible pipelines, registries, GPU orchestration, and drift monitoring.",
    },
    whatTopLevelDoes: {
      bn: "একজন **Principal MLOps / ML Platform Engineer** রিসার্চ নোটবুককে রিপ্রোডিউসিবল, ভার্সনড, অটো-স্কেলিং এবং নিরাপদ প্রোডাকশন সিস্টেমে রূপান্তরের প্ল্যাটফর্ম তৈরি করেন।",
      en: "A **Principal MLOps Engineer** builds automated training, evaluation, registry, serving, and drift-monitoring platforms that turn ML experiments into rock-solid production systems.",
    },
    levels: [
      buildLadderLevel("zero", { bn: "Linux, Git, Python এনভায়রনমেন্ট ও Docker বেসিক।", en: "Linux, Git, Python envs & Docker basics." }, [
        planned("Python Packaging (uv/poetry), Git ও Linux CLI", "Python Packaging, Git & Linux CLI"),
        planned("Docker কন্টেইনার ও GPU Passthrough বেসিক", "Docker Containers & NVIDIA Container Toolkit"),
      ]),
      buildLadderLevel("junior", { bn: "এক্সপেরিমেন্ট ট্র্যাকিং, ডেটা ভার্সনিং ও সিম্পল মডেল API।", en: "Experiment tracking, data versioning & model APIs." }, [
        planned("MLflow/W&B দিয়ে ট্র্যাকিং ও DVC ডেটা ভার্সনিং", "MLflow/W&B Tracking & DVC Versioning"),
        planned("FastAPI দিয়ে মডেল সার্ভিং ও CI টেস্ট", "Serving Models via FastAPI & CI Tests"),
      ]),
      buildLadderLevel("mid", { bn: "CI/CT/CD পাইপলাইন, মডেল রেজিস্ট্রি ও ড্রিফট মনিটরিং।", en: "CI/CT/CD pipelines, registries & drift alerts." }, [
        planned("GitHub Actions দিয়ে অটোমেটেড ট্রেনিং ও রোলব্যাক", "Automated CT/CD Pipelines & Canary Rollouts"),
        planned("Data Drift, Concept Drift ও Prometheus/Grafana মনিটরিং", "Data/Model Drift Monitoring & Alerting"),
        projectRef("mlops-drift-pipeline", "প্রজেক্ট: Reproducible MLOps & Drift Pipeline", "Project: Reproducible MLOps & Drift Pipeline"),
      ]),
      buildLadderLevel("senior", { bn: "Kubernetes GPU শিডিউলিং, Ray ও ফিচার স্টোর।", en: "Kubernetes GPU clusters, Ray & feature stores." }, [
        planned("K8s GPU Node Pools, Kueue/Ray ও Autoscaling", "K8s GPU Scheduling, Ray & Autoscaling"),
        planned("Feature Store (Feast/Tecton) ও Online/Offline Parity", "Feature Stores & Training-Serving Skew"),
      ]),
      buildLadderLevel("staff", { bn: "মাল্টি-টিম ML প্ল্যাটফর্ম, মডেল গভর্ন্যান্স ও GPU FinOps।", en: "Internal ML platforms, governance & GPU FinOps." }, [
        planned("Spot/Preemptible Training, Checkpointing ও Cost Budgets", "GPU Cost Governance & Fault-Tolerant Training"),
      ]),
      buildLadderLevel("principal", { bn: "কোম্পানি-ওয়াইড ট্রেনিং-সার্ভিং আর্কিটেকচার ও কমপ্লায়েন্স।", en: "Enterprise ML platform strategy & model risk controls." }, [
        planned("Model Lineage, Reproducibility SLAs ও Audit Readiness", "Model Lineage, Safety Gates & Compliance"),
      ]),
      buildLadderLevel("distinguished", { bn: "এআই ইনফ্রাস্ট্রাকচার আর্কিটেকচার ও ওপেন-সোর্স অর্কেস্ট্রেটর।", en: "AI compute fabrics & next-gen ML orchestration." }, [
        planned("গ্লোবাল হাইপার-স্কেল ML ফ্যাব্রিক ও ওপেন স্ট্যান্ডার্ড", "Hyper-Scale ML Fabrics & Open Specs"),
      ]),
    ],
  },
];
