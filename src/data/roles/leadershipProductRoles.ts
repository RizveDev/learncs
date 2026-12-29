import type { RoleItem } from "@/types/content";
import { buildLadderLevel, planned, projectRef } from "./ladderMeta";

export const LEADERSHIP_PRODUCT_ROLES: RoleItem[] = [
  {
    slug: "engineering-manager",
    title: { bn: "ইঞ্জিনিয়ারিং ম্যানেজার (EM)", en: "Engineering Manager" },
    shortTitle: { bn: "Eng Manager", en: "Eng Manager" },
    status: "live",
    category: "Architecture & Leadership",
    icon: "Users",
    accent: "indigo",
    nativeStack: ["People Leadership", "Delivery", "Hiring", "OKRs", "RFCs", "Org Design"],
    roadmapRef: "https://roadmap.sh/engineering-manager",
    deepContentStatus: "blueprint",
    waveNumber: 6,
    tagline: {
      bn: "টিম কালচার, হায়ারিং, এক্সিকিউশন, ১:১ কোচিং, ক্রস-ফাংশনাল অ্যালাইনমেন্ট ও অর্গানাইজেশনাল ডিজাইন।",
      en: "Lead high-trust engineering teams through hiring, coaching, execution, technical strategy, and org design.",
    },
    whatTopLevelDoes: {
      bn: "একজন **VP / Distinguished Engineering Leader** একাধিক ডিরেক্টর ও স্টাফ ইঞ্জিনিয়ারের সাথে মিলে কোম্পানির টেক-বিজনেস স্ট্র্যাটেজি, টিম টপোলজি, হায়ারিং বার এবং দীর্ঘমেয়াদি এক্সিকিউশন ক্যাপাবিলিটি তৈরি করেন।",
      en: "A **Director / VP of Engineering** aligns org topology, hiring bars, operational excellence, and multi-year product/platform bets across dozens of teams.",
    },
    levels: [
      buildLadderLevel("zero", { bn: "সফটওয়্যার ডেলিভারি, Agile/Kanban ও টেক লিড বেসিক।", en: "Software delivery lifecycle, Agile & informal leadership." }, [
        planned("সফটওয়্যার ডেভেলপমেন্ট সাইকেল, Scrum/Kanban ও প্রজেক্ট স্কোপিং", "SDLC, Agile/Kanban & Scoping Basics"),
      ]),
      buildLadderLevel("junior", { bn: "টেক লিড (TLM): কোড রিভিউ, টাস্ক ব্রেকডাউন ও মেন্টরিং।", en: "Tech Lead foundations: breakdown, pairing & mentoring." }, [
        planned("বড় ফিচার মাইলস্টোনে ভাঙা ও কনস্ট্রাক্টিভ কোড রিভিউ", "Task Breakdown & Constructive Feedback"),
      ]),
      buildLadderLevel("mid", { bn: "EM I: কার্যকর ১:১, হায়ারিং ইন্টারভিউ ও ডেলিভারি মেট্রিকস (DORA)।", en: "EM I: 1:1s, structured hiring & DORA metrics." }, [
        planned("১:১ কোচিং, ক্যারিয়ার ল্যাডার ও Performance Feedback", "Effective 1:1s, Career Growth & Feedback"),
        planned("DORA Metrics, Blameless Postmortems ও On-Call স্বাস্থ্য", "DORA Metrics, Incidents & Team Health"),
      ]),
      buildLadderLevel("senior", { bn: "Senior EM: মাল্টি-স্কোয়াড কোঅর্ডিনেশন, বাজেট ও রোডম্যাপ।", en: "Senior EM: multi-squad alignment, roadmaps & conflict resolution." }, [
        planned("কোয়ার্টারলি OKR, স্টেকহোল্ডার ম্যানেজমেন্ট ও ক্রস-টিম ডিপেন্ডেন্সি", "OKRs, Stakeholder Alignment & Roadmaps"),
        projectRef("em-team-operating-manual", "প্রজেক্ট: Engineering Team Operating Manual & RFC Pack", "Project: Engineering Team Operating Manual"),
      ]),
      buildLadderLevel("staff", { bn: "Manager of Managers / Director: টিম টপোলজি ও অর্গ ডিজাইন।", en: "Director: org topology, hiring systems & exec comms." }, [
        planned("Team Topologies (Conway's Law) ও Hiring Calibration", "Team Topologies, Conway's Law & Calibration"),
      ]),
      buildLadderLevel("principal", { bn: "VP of Engineering: কোম্পানি-ওয়াইড টেক স্ট্র্যাটেজি ও P&L।", en: "VP Engineering: company-wide execution, budget & culture." }, [
        planned("Make-vs-Buy, Vendor Strategy ও Cloud/Headcount Budgeting", "Engineering Budgets, Make-vs-Buy & Culture"),
      ]),
      buildLadderLevel("distinguished", { bn: "CTO / Executive Leadership: ভিশন, M&A ও ইন্ডাস্ট্রি লিডারশিপ।", en: "CTO / Executive scope: vision, board comms & M&A." }, [
        planned("বোর্ড/ইনভেস্টর কমিউনিকেশন ও দীর্ঘমেয়াদি টেকনোলজি ভিশন", "Executive Vision, Board Comms & M&A Due Diligence"),
      ]),
    ],
  },
  {
    slug: "product-manager",
    title: { bn: "প্রোডাক্ট ম্যানেজার (PM)", en: "Product Manager" },
    shortTitle: { bn: "Product Mgr", en: "Product Mgr" },
    status: "live",
    category: "Product, Design & Growth",
    icon: "Target",
    accent: "amber",
    nativeStack: ["Discovery", "PRDs", "Metrics/SQL", "A/B Testing", "Prioritization", "Strategy"],
    roadmapRef: "https://roadmap.sh/product-manager",
    deepContentStatus: "blueprint",
    waveNumber: 6,
    tagline: {
      bn: "কাস্টমার ডিসকভারি, PRD, প্রায়োরিটাইজেশন, প্রোডাক্ট মেট্রিকস, GTM ও টেক-প্রোডাক্ট স্ট্র্যাটেজি।",
      en: "Master user discovery, PRDs, prioritization frameworks, product metrics, experimentation, and strategy.",
    },
    whatTopLevelDoes: {
      bn: "একজন **Principal PM / VP Product** শুধু ফিচার লিস্ট তৈরি করেন না — তিনি মার্কেট সুযোগ, ইউজার পেনপয়েন্ট, ইকোনমিক মোড ও টেকনিক্যাল ফিজিবিলিটির সংযোগ ঘটিয়ে প্রোডাক্ট-মার্কেট ফিট ও দীর্ঘমেয়াদি প্রবৃদ্ধি চালান।",
      en: "A **Principal PM / CPO** connects customer insight, business unit economics, competitive moats, and technical feasibility into multi-year product bets.",
    },
    levels: [
      buildLadderLevel("zero", { bn: "প্রোডাক্ট লাইফসাইকেল, ইউজার জার্নি ও টেক বেসিক।", en: "Product lifecycle, user journeys & basic tech literacy." }, [
        planned("প্রবলেম স্পেস বনাম সলিউশন স্পেস ও Value Proposition", "Problem vs Solution Space & Value Props"),
      ]),
      buildLadderLevel("junior", { bn: "APM: ইউজার স্টোরি, রিকোয়ারমেন্টস, বাগ ট্রায়াজ ও SQL বেসিক।", en: "APM: user stories, specs, triage & SQL basics." }, [
        planned("স্পষ্ট PRD/Spec লেখা ও Acceptance Criteria", "Writing Crisp PRDs & Acceptance Criteria"),
      ]),
      buildLadderLevel("mid", { bn: "PM: কাস্টমার ইন্টারভিউ, ফানেল/রিটেনশন ও প্রায়োরিটাইজেশন।", en: "PM: discovery interviews, funnels & prioritization." }, [
        planned("RICE/ICE/Opportunity Solution Tree ও Discovery Calls", "Opportunity Trees & Prioritization Frameworks"),
        projectRef("saas-prd-discovery-pack", "প্রজেক্ট: Full SaaS Discovery & PRD Launch Pack", "Project: Full SaaS Discovery & PRD Launch Pack"),
      ]),
      buildLadderLevel("senior", { bn: "Senior PM: এক্সপেরিমেন্টেশন, প্রাইসিং ও GTM লঞ্চ।", en: "Senior PM: experimentation, pricing & GTM strategy." }, [
        planned("North-Star Metrics, A/B Hypotheses ও Pricing/Packaging", "North-Star Metrics, Pricing & GTM"),
      ]),
      buildLadderLevel("staff", { bn: "Group/Staff PM: প্ল্যাটফর্ম প্রোডাক্ট ও মাল্টি-টিম স্ট্র্যাটেজি।", en: "Group PM: portfolio strategy & platform bets." }, [
        planned("মাল্টি-কোয়ার্টার রোডম্যাপ, API/Platform PM ও OKR অ্যালাইনমেন্ট", "Platform PM, Portfolio Strategy & OKRs"),
      ]),
      buildLadderLevel("principal", { bn: "Principal PM / VP Product: মার্কেট সম্প্রসারণ ও M&A।", en: "VP Product: market expansion, moats & executive alignment." }, [
        planned("Network Effects, AI Product Strategy ও P&L ওনারশিপ", "AI Product Strategy, Moats & P&L"),
      ]),
      buildLadderLevel("distinguished", { bn: "CPO / Category Creator: নতুন ইন্ডাস্ট্রি ক্যাটাগরি তৈরি।", en: "CPO: creating new categories & iconic product ecosystems." }, [
        planned("ক্যাটাগরি ডিজাইন ও দীর্ঘমেয়াদি কোম্পানির ভিশন", "Category Design & Visionary Product Leadership"),
      ]),
    ],
  },
  {
    slug: "product-design",
    title: { bn: "প্রোডাক্ট ডিজাইনার", en: "Product Designer" },
    shortTitle: { bn: "Product Design", en: "Product Design" },
    status: "live",
    category: "Product, Design & Growth",
    icon: "PenTool",
    accent: "rose",
    nativeStack: ["Figma", "Design Systems", "Prototyping", "UI/Visual", "Accessibility", "Handoff"],
    roadmapRef: "https://roadmap.sh/product-design",
    deepContentStatus: "blueprint",
    waveNumber: 6,
    tagline: {
      bn: "UI ভিজ্যুয়াল ডিজাইন, Figma, ডিজাইন সিস্টেম, প্রোটোটাইপিং ও ইঞ্জিনিয়ারিং হ্যান্ডঅফ।",
      en: "Craft intuitive digital products across visual design, Figma systems, prototyping, and dev handoff.",
    },
    whatTopLevelDoes: {
      bn: "একজন **Principal Product Designer** প্রোডাক্ট স্ট্র্যাটেজি ও ডিজাইন সিস্টেম একত্রিত করে এমন এক্সপেরিয়েন্স ডিজাইন করেন যা ব্র্যান্ড, কনভার্সন, অ্যাক্সেসিবিলিটি এবং ইঞ্জিনিয়ারিং ভেলোসিটি — চারটিই বাড়ায়।",
      en: "A **Principal Product Designer** aligns visual craft, interaction architecture, tokenized design systems, and business outcomes across entire product suites.",
    },
    levels: [
      buildLadderLevel("zero", { bn: "টাইপোগ্রাফি, কালার থিওরি, গ্রিড ও ভিজ্যুয়াল হায়ারার্কি।", en: "Typography, color theory, spacing grids & hierarchy." }, [
        planned("ভিজ্যুয়াল ডিজাইন মূলনীতি: Contrast, Rhythm ও Alignment", "Visual Design Core: Contrast, Grid & Hierarchy"),
      ]),
      buildLadderLevel("junior", { bn: "Figma ফ্লুয়েন্সি, ওয়্যারফ্রেম ও রেসপন্সিভ UI মকআপ।", en: "Figma Auto-Layout, components & responsive UI." }, [
        planned("Figma Auto-Layout, Variants ও Interactive Prototypes", "Figma Auto-Layout, Variants & Prototyping"),
      ]),
      buildLadderLevel("mid", { bn: "এন্ড-টু-এন্ড ফ্লো, অ্যাক্সেসিবিলিটি ও ডেভেলপার হ্যান্ডঅফ।", en: "End-to-end UX flows, WCAG & clean dev handoff." }, [
        planned("WCAG Contrast, Empty/Error States ও Micro-Interactions", "Edge States, WCAG Accessibility & Micro-Interactions"),
        projectRef("figma-token-design-system", "প্রজেক্ট: Multi-Theme Tokenized Design System Kit", "Project: Tokenized Design System Kit"),
      ]),
      buildLadderLevel("senior", { bn: "কমপ্লেক্স প্রোডাক্ট আর্কিটেকচার ও ডিজাইন ক্রিটিক।", en: "Complex workflows, systems thinking & design critique." }, [
        planned("ডিজাইন টোকেনস (JSON → CSS/iOS/Android) ও ক্রিটিক লিডারশিপ", "Cross-Platform Design Tokens & Critique"),
      ]),
      buildLadderLevel("staff", { bn: "অর্গ-ওয়াইড ডিজাইন সিস্টেম ও কোয়ালিটি বার গভর্ন্যান্স।", en: "Org-wide design language & cross-product coherence." }, [
        planned("ডিজাইন অপস, সিস্টেম অ্যাডপশন ও ক্রস-টিম প্যাটার্ন", "Design Ops & Multi-Product Coherence"),
      ]),
      buildLadderLevel("principal", { bn: "ডিজাইন স্ট্র্যাটেজি ও নতুন প্রোডাক্ট এক্সপেরিয়েন্স ভিশন।", en: "Design vision & strategic product direction." }, [
        planned("AI-নেটিভ ইন্টারফেস প্যাটার্ন ও ফিউচার এক্সপেরিয়েন্স প্রোটোটাইপ", "AI-Native Interaction Patterns & Vision"),
      ]),
      buildLadderLevel("distinguished", { bn: "ইন্ডাস্ট্রি ডিজাইন ল্যাঙ্গুয়েজ ও ডিজাইন ফিলোসফি।", en: "Industry-defining design languages & craft benchmarks." }, [
        planned("ওপেন ডিজাইন সিস্টেম ও প্ল্যাটফর্ম-লেভেল ইন্টারঅ্যাকশন স্ট্যান্ডার্ড", "Open Design Languages & Industry Benchmarks"),
      ]),
    ],
  },
  {
    slug: "ux-design",
    title: { bn: "UX ডিজাইনার ও রিসার্চার", en: "UX Designer" },
    shortTitle: { bn: "UX Design", en: "UX Design" },
    status: "live",
    category: "Product, Design & Growth",
    icon: "Search",
    accent: "violet",
    nativeStack: ["User Research", "IA", "Wireframing", "Usability Testing", "Heuristics", "A11y"],
    roadmapRef: "https://roadmap.sh/ux-design",
    deepContentStatus: "blueprint",
    waveNumber: 6,
    tagline: {
      bn: "ইউজার রিসার্চ, ইনফরমেশন আর্কিটেকচার, ইউজেবিলিটি টেস্টিং ও হিউম্যান-সেন্টার্ড ডিজাইন।",
      en: "Design human-centered experiences through user research, IA, usability testing, and accessibility.",
    },
    whatTopLevelDoes: {
      bn: "একজন **Principal UX Designer / Researcher** অনুমান নয় বরং প্রমাণের ওপর ভিত্তি করে জটিল ডোমেইনের কগনিটিভ লোড কমান, মেন্টাল মডেল পরিষ্কার করেন এবং অর্গ-ওয়াইড ইউজার-সেন্টার্ড সিদ্ধান্ত নিশ্চিত করেন।",
      en: "A **Principal UX Engineer / Researcher** replaces guesswork with evidence, slashes cognitive load across complex workflows, and anchors product strategy in real human behavior.",
    },
    levels: [
      buildLadderLevel("zero", { bn: "ডিজাইন থিংকিং, এমপ্যাথি ও হিউরিস্টিক মূলনীতি।", en: "Design thinking, empathy & usability heuristics." }, [
        planned("Nielsen's 10 Usability Heuristics ও Mental Models", "Nielsen Heuristics & Mental Models"),
      ]),
      buildLadderLevel("junior", { bn: "ইউজার ইন্টারভিউ, পারসোনা, জার্নি ম্যাপ ও ওয়্যারফ্রেম।", en: "User interviews, journey maps & low-fi wireframes." }, [
        planned("Interview Scripting, Journey Mapping ও Wireframing", "Interviews, Journey Maps & Wireflows"),
      ]),
      buildLadderLevel("mid", { bn: "ইনফরমেশন আর্কিটেকচার, কার্ড সর্টিং ও ইউজেবিলিটি টেস্টিং।", en: "Information architecture, card sorting & usability tests." }, [
        planned("Moderated/Unmoderated Usability Testing ও Task Success", "Usability Testing Protocols & Synthesis"),
        projectRef("ux-research-audit-case", "প্রজেক্ট: End-to-End UX Research & Redesign Case", "Project: UX Research & Redesign Case Study"),
      ]),
      buildLadderLevel("senior", { bn: "অ্যাক্সেসিবিলিটি অডিট, ইনক্লুসিভ UX ও সার্ভিস ডিজাইন।", en: "WCAG auditing, inclusive design & service blueprints." }, [
        planned("Service Blueprints, Cognitive Load ও Assistive Tech Testing", "Service Blueprints & Inclusive Design"),
      ]),
      buildLadderLevel("staff", { bn: "রিসার্চ অপস, UX মেট্রিকস (SUS/HEART) ও স্ট্র্যাটেজিক ইনসাইট।", en: "ResearchOps, UX metrics & strategic discovery." }, [
        planned("Google HEART ফ্রেমওয়ার্ক ও ক্রস-টিম রিসার্চ রিপোজিটরি", "HEART Metrics & Research Operations"),
      ]),
      buildLadderLevel("principal", { bn: "মাল্টি-মডাল ও ট্রাস্ট-সেন্টার্ড AI UX আর্কিটেকচার।", en: "Human-AI trust, explainability & complex systems UX." }, [
        planned("Human-in-the-Loop AI UX ও Error Recovery প্যাটার্ন", "Explainable AI UX & Trust Calibration"),
      ]),
      buildLadderLevel("distinguished", { bn: "HCI গবেষণা, ইনক্লুসিভ স্ট্যান্ডার্ড ও ইন্ডাস্ট্রি লিডারশিপ।", en: "HCI research & universal accessibility standards." }, [
        planned("CHI/HCI স্ট্যান্ডার্ড রিসার্চ ও ইউনিভার্সাল অ্যাক্সেসিবিলিটি", "HCI Standards & Universal Accessibility"),
      ]),
    ],
  },
  {
    slug: "technical-writer",
    title: { bn: "টেকনিক্যাল রাইটার", en: "Technical Writer" },
    shortTitle: { bn: "Tech Writer", en: "Tech Writer" },
    status: "live",
    category: "Product, Design & Growth",
    icon: "FileText",
    accent: "emerald",
    nativeStack: ["Docs-as-Code", "Markdown/MDX", "OpenAPI", "Diátaxis", "Git", "Information Arch"],
    roadmapRef: "https://roadmap.sh/technical-writer",
    deepContentStatus: "blueprint",
    waveNumber: 6,
    tagline: {
      bn: "Docs-as-Code, API ডকুমেন্টেশন (OpenAPI), Diátaxis আর্কিটেকচার ও ডেভেলপার-প্রিয় গাইড।",
      en: "Create crisp developer docs, OpenAPI references, Docs-as-Code pipelines, and Diátaxis information architecture.",
    },
    whatTopLevelDoes: {
      bn: "একজন **Principal Technical Writer / Content Architect** ডকুমেন্টেশনকে প্রোডাক্টের অংশ বানান — অটোমেটেড OpenAPI রেফারেন্স, CI লিংক-চেক, ইন্টারঅ্যাক্টিভ টিউটোরিয়াল ও AI-সার্চেবল নলেজ আর্কিটেকচার দিয়ে সাপোর্ট খরচ ও অনবোর্ডিং টাইম কমান।",
      en: "A **Principal Technical Writer** treats docs as core product engineering — governing information architecture, CI-tested code samples, OpenAPI pipelines, and AI-ready structured content.",
    },
    levels: [
      buildLadderLevel("zero", { bn: "স্পষ্ট লেখা, Markdown, Git ও কোড পড়ার দক্ষতা।", en: "Clear technical prose, Markdown, Git & reading code." }, [
        planned("Plain Language, Active Voice ও Markdown/MDX বেসিক", "Technical Writing Clarity & Markdown/MDX"),
      ]),
      buildLadderLevel("junior", { bn: "Diátaxis ফ্রেমওয়ার্ক, টিউটোরিয়াল ও স্টাইল গাইড।", en: "Diátaxis framework, tutorials & style guides." }, [
        planned("Tutorials, How-To, Reference ও Explanation (Diátaxis)", "Diátaxis Docs Architecture"),
      ]),
      buildLadderLevel("mid", { bn: "Docs-as-Code, OpenAPI/Swagger ও API রেফারেন্স।", en: "Docs-as-Code, OpenAPI specs & API guides." }, [
        planned("OpenAPI 3.1, Interactive API Playground ও SDK Samples", "OpenAPI 3.1 & Verified Code Samples"),
        projectRef("docs-as-code-openapi-portal", "প্রজেক্ট: Docs-as-Code + OpenAPI Developer Portal", "Project: Docs-as-Code Developer Portal"),
      ]),
      buildLadderLevel("senior", { bn: "CI ভ্যালিডেশন, ভার্সনিং, সার্চ ও ডকস অ্যানালিটিক্স।", en: "Docs CI testing, versioning, search & telemetry." }, [
        planned("Link/Style Linting (Vale), Multi-Version Docs ও Analytics", "Vale Linting, Versioning & Docs Metrics"),
      ]),
      buildLadderLevel("staff", { bn: "অর্গ-ওয়াইড নলেজ আর্কিটেকচার ও ল্যাঙ্গুয়েজ/i18n স্ট্যান্ডার্ড।", en: "Enterprise content strategy, IA & localization." }, [
        planned("Docs Governance, Localization পাইপলাইন ও Contribution Model", "Content Strategy & Localization Pipelines"),
      ]),
      buildLadderLevel("principal", { bn: "AI-রেডি স্ট্রাকচার্ড নলেজ, llms.txt ও RAG গ্রাউন্ডিং।", en: "AI-ready documentation, llms.txt & RAG quality." }, [
        planned("RAG-Friendly Docs Structure ও Automated Sample Testing", "AI-Ready Docs & Automated Verification"),
      ]),
      buildLadderLevel("distinguished", { bn: "ইন্ডাস্ট্রি স্ট্যান্ডার্ড ডকুমেন্টেশন সিস্টেম ও ওপেন স্পেক।", en: "Docs toolchain invention & open standards." }, [
        planned("ইন্ডাস্ট্রি স্টাইল গাইড, RFC প্রক্রিয়া ও ওপেন টুলিং", "Open Docs Tooling & Ecosystem Standards"),
      ]),
    ],
  },
  {
    slug: "devrel",
    title: { bn: "ডেভেলপার রিলেশনস (DevRel)", en: "Developer Relations" },
    shortTitle: { bn: "DevRel", en: "DevRel" },
    status: "live",
    category: "Product, Design & Growth",
    icon: "Megaphone",
    accent: "cyan",
    nativeStack: ["SDKs", "Demos", "Docs", "Public Speaking", "Community", "DX Audits"],
    roadmapRef: "https://roadmap.sh/devrel",
    deepContentStatus: "blueprint",
    waveNumber: 6,
    tagline: {
      bn: "ডেভেলপার এক্সপেরিয়েন্স (DX), ওপেন-সোর্স ডেমো, কনফারেন্স টক ও ডেভেলপার কমিউনিটি বিল্ডিং।",
      en: "Champion developer experience (DX), open-source demos, technical content, talks, and thriving communities.",
    },
    whatTopLevelDoes: {
      bn: "একজন **Principal Developer Advocate / Head of DevRel** বাস্তব কোড লিখে ডেভেলপারদের সমস্যা অনুভব করেন, প্রোডাক্টের DX ঘর্ষণ কমান, হাই-ট্রাস্ট টেকনিক্যাল কমিউনিটি গড়েন এবং সরাসরি প্রোডাক্ট অ্যাডপশন বাড়ান।",
      en: "A **Principal DevRel Engineer** builds authentic developer trust via working OSS apps, friction-logging DX audits, crisp talks, and a feedback loop straight into core product engineering.",
    },
    levels: [
      buildLadderLevel("zero", { bn: "GitHub পোর্টফোলিও, টেকনিক্যাল ব্লগ ও প্রোগ্রামিং বেসিক।", en: "GitHub portfolio, technical blogging & coding fundamentals." }, [
        planned("স্পষ্ট টেকনিক্যাল আর্টিকেল ও ওপেন-সোর্স README লেখা", "Technical Blogging & OSS Storytelling"),
      ]),
      buildLadderLevel("junior", { bn: "স্টার্টার টেমপ্লেট, কুইকস্টার্ট ও কমিউনিটি সাপোর্ট।", en: "Quickstarts, starter repos & community triage." }, [
        planned("5-Minute Quickstart ও Discord/GitHub Issue Triage", "Quickstarts & Community Engineering"),
      ]),
      buildLadderLevel("mid", { bn: "রিয়েল-ওয়ার্ল্ড ডেমো অ্যাপ, ভিডিও ও লাইভ ওয়ার্কশপ।", en: "Full-stack demo apps, videos & hands-on workshops." }, [
        projectRef("devrel-dx-demo-kit", "প্রজেক্ট: DX Friction Audit + Live Demo App Kit", "Project: DX Audit & Starter Demo Kit"),
      ]),
      buildLadderLevel("senior", { bn: "কনফারেন্স টক, SDK DX অডিট ও প্রোডাক্ট ফিডব্যাক লুপ।", en: "Conference speaking, SDK DX audits & product influence." }, [
        planned("Friction Logging, API Ergonomics Review ও CFP Speaking", "DX Friction Logs, SDK Ergonomics & Talks"),
      ]),
      buildLadderLevel("staff", { bn: "ডেভেলপার ইকোসিস্টেম স্ট্র্যাটেজি ও অ্যাম্বাসেডর প্রোগ্রাম।", en: "Ecosystem programs, OSS alliances & DevRel KPIs." }, [
        planned("DevRel Funnel Metrics (TTFW, Activation) ও Advocacy", "Time-to-First-Win & Ecosystem Programs"),
      ]),
      buildLadderLevel("principal", { bn: "অর্গ-ওয়াইড DX লিডারশিপ ও ফ্ল্যাগশিপ ডেভেলপার কনফারেন্স।", en: "Company DX architecture & flagship launches." }, [
        planned("গ্লোবাল লঞ্চ ইভেন্ট, স্ট্র্যাটেজিক OSS পার্টনারশিপ", "Flagship Launches & Strategic OSS Alliances"),
      ]),
      buildLadderLevel("distinguished", { bn: "ইন্ডাস্ট্রি থট লিডারশিপ ও ডেভেলপার প্ল্যাটফর্ম ভিশন।", en: "Industry-wide voice shaping developer tooling." }, [
        planned("নতুন ডেভেলপার ক্যাটাগরি ও গ্লোবাল কমিউনিটি স্ট্যান্ডার্ড", "Global Developer Ecosystem Leadership"),
      ]),
    ],
  },
  {
    slug: "seo",
    title: { bn: "টেকনিক্যাল SEO স্পেশালিস্ট", en: "Technical SEO Specialist" },
    shortTitle: { bn: "SEO", en: "SEO" },
    status: "live",
    category: "Product, Design & Growth",
    icon: "Globe2",
    accent: "amber",
    nativeStack: ["Technical SEO", "Core Web Vitals", "Schema/JSON-LD", "GSC/GA4", "Crawl Budget", "SSR"],
    roadmapRef: "https://roadmap.sh/seo",
    deepContentStatus: "blueprint",
    waveNumber: 6,
    tagline: {
      bn: "ক্রলিং/ইনডেক্সিং, Core Web Vitals, স্ট্রাকচার্ড ডেটা (JSON-LD), প্রোগ্রাম্যাটিক SEO ও AI সার্চ।",
      en: "Master crawling, indexing, Core Web Vitals, structured data, programmatic SEO, and AI search visibility.",
    },
    whatTopLevelDoes: {
      bn: "একজন **Principal Technical SEO Architect** বড় ওয়েবসাইটে লাখো পেজের ক্রল বাজেট, SSR/হাইড্রেশন, ইন্টারন্যাশনাল `hreflang`, লগ-ফাইল অ্যানালাইসিস ও AI-সার্চ (GEO/AEO) আর্কিটেকচার ডিজাইন করেন।",
      en: "A **Principal Technical SEO Architect** governs crawl budgets, log-file diagnostics, rendering/SSR hygiene, programmatic templates, international hreflang, and AI search discoverability at million-page scale.",
    },
    levels: [
      buildLadderLevel("zero", { bn: "সার্চ ইঞ্জিন ক্রল, ইনডেক্স, র‍্যাংক ও HTML মেটা ট্যাগ।", en: "How search crawls, indexes & ranks pages." }, [
        planned("robots.txt, XML Sitemaps, Title/Meta ও Canonical URL", "robots.txt, Sitemaps, Meta & Canonicals"),
      ]),
      buildLadderLevel("junior", { bn: "Google Search Console, কিওয়ার্ড ইন্টেন্ট ও অন-পেজ।", en: "Search Console, intent mapping & on-page structure." }, [
        planned("GSC/GA4 বেসিক, Heading Hierarchy ও Internal Linking", "GSC, Search Intent & Internal Linking"),
      ]),
      buildLadderLevel("mid", { bn: "স্ট্রাকচার্ড ডেটা (JSON-LD), SSR ও কোর ওয়েব ভাইটালস।", en: "JSON-LD schema, SSR rendering & Core Web Vitals." }, [
        planned("Schema.org JSON-LD, Rich Results ও LCP/INP/CLS টিউনিং", "Structured Data (JSON-LD) & CWV Tuning"),
        projectRef("technical-seo-audit-kit", "প্রজেক্ট: Automated Technical SEO & Schema Auditor", "Project: Automated Technical SEO Auditor"),
      ]),
      buildLadderLevel("senior", { bn: "লগ-ফাইল অ্যানালাইসিস, প্রোগ্রাম্যাটিক SEO ও hreflang।", en: "Log analysis, programmatic SEO & multi-region hreflang." }, [
        planned("বট লগ বিশ্লেষণ, ক্রল বাজেট ও ইন্টারন্যাশনাল `hreflang`", "Log-File Analysis, Crawl Budget & hreflang"),
      ]),
      buildLadderLevel("staff", { bn: "মাইগ্রেশন গার্ডরেইল ও AI সার্চ অপ্টিমাইজেশন (GEO)।", en: "Zero-loss site migrations & AI search visibility." }, [
        planned("Zero-Loss Domain Migration ও Answer-Engine Optimization", "Site Migrations & AI/Answer-Engine Optimization"),
      ]),
      buildLadderLevel("principal", { bn: "মিলিয়ন-পেজ অর্গানিক গ্রোথ আর্কিটেকচার ও ডেটা মডেল।", en: "Million-page programmatic growth architecture." }, [
        planned("অর্গানিক গ্রোথ ফানেল, A/B SEO এক্সপেরিমেন্ট ও গভর্ন্যান্স", "SEO Experimentation & Growth Architecture"),
      ]),
      buildLadderLevel("distinguished", { bn: "সার্চ/AI ডিসকভারি স্ট্র্যাটেজি ও ওয়েব ইকোসিস্টেম স্ট্যান্ডার্ড।", en: "Web discovery strategy & next-gen search research." }, [
        planned("AI-ইকোসিস্টেম কন্টেন্ট ডিসকভারি ও ওপেন প্রোটোকল", "Future of Web/AI Discovery & Open Standards"),
      ]),
    ],
  },
];
