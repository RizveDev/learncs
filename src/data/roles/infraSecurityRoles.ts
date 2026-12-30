import type { RoleItem } from "@/types/content";
import { buildLadderLevel, lessonRef, planned, projectRef } from "./ladderMeta";

export const INFRA_SECURITY_ROLES: RoleItem[] = [
  {
    slug: "devops",
    title: { bn: "DevOps / SRE ইঞ্জিনিয়ার", en: "DevOps / SRE Engineer" },
    shortTitle: { bn: "DevOps", en: "DevOps" },
    status: "live",
    category: "Cloud & Infrastructure",
    icon: "Cloud",
    accent: "cyan",
    nativeStack: ["Linux", "Bash", "Docker", "Kubernetes", "Terraform", "CI/CD", "OpenTelemetry"],
    roadmapRef: "https://roadmap.sh/devops",
    deepContentStatus: "live",
    waveNumber: 2,
    tagline: {
      bn: "Linux, Docker, Kubernetes, Terraform IaC, CI/CD অটোমেশন ও প্রোডাকশন রিলায়েবিলিটি (SRE)।",
      en: "Automate Linux infrastructure, Docker, Kubernetes, Terraform IaC, CI/CD pipelines, and SRE reliability.",
    },
    whatTopLevelDoes: {
      bn: "একজন **Principal SRE / Platform Engineer** ম্যানুয়াল অপারেশন শূন্যে নামান, SLO/Error Budget সংস্কৃতি তৈরি করেন, সেলফ-হিলিং মাল্টি-রিজিয়ন ইনফ্রাস্ট্রাকচার বানান এবং ডেভেলপারদের ডিপ্লয়মেন্ট স্পিড ১০× বাড়ান।",
      en: "A **Principal SRE / Platform Engineer** eliminates toil via GitOps, designs multi-region failover, governs SLO error budgets, and builds golden-path internal developer platforms.",
    },
    levels: [
      buildLadderLevel("zero", { bn: "Linux কমান্ড লাইন, ফাইল পারমিশন, Bash ও Git।", en: "Linux CLI, permissions, Bash scripting & Git." }, [
        lessonRef("devops-linux-systemd-diagnostics", "Linux, systemd, journalctl, SSH ও Bash", "Linux, systemd, journalctl, SSH & Bash"),
        lessonRef("ipv4-tcp-tls-handshake", "নেটওয়ার্কিং বেসিক: IP, DNS, HTTP ও TLS", "Networking Basics: IP, DNS, HTTP & TLS"),
      ]),
      buildLadderLevel("junior", { bn: "Docker, রিভার্স প্রক্সি ও বেসিক CI/CD পাইপলাইন।", en: "Docker, reverse proxies & CI/CD automation." }, [
        lessonRef("devops-docker-buildkit-supply-chain", "Docker, BuildKit, Distroless, SBOM ও SLSA", "Docker, BuildKit, Distroless, SBOM & SLSA"),
        planned("GitHub Actions / GitLab CI: Lint, Test ও Build", "CI/CD Pipelines: Test, Build & Artifact Push"),
        projectRef("zero-trust-reverse-proxy", "প্রজেক্ট: Zero-Trust Reverse Proxy & Docker Lab", "Project: Zero-Trust Reverse Proxy & Docker Lab"),
      ]),
      buildLadderLevel("mid", { bn: "Kubernetes, Terraform (IaC) ও অবজারভেবিলিটি।", en: "Kubernetes, Terraform IaC & monitoring stacks." }, [
        lessonRef("devops-kubernetes-pods-gateway-pss", "Kubernetes, Gateway API, PSS ও Cilium eBPF", "Kubernetes, Gateway API, PSS & Cilium eBPF"),
        lessonRef("devops-terraform-gitops-secrets", "Terraform Remote State, Argo CD ও Secrets", "Terraform Remote State, Argo CD & Secrets"),
        lessonRef("backend-opentelemetry-structured-logs", "OpenTelemetry (Profiles/Baggage) ও Structured Logs", "OpenTelemetry (Profiles/Baggage) & Structured Logs"),
      ]),
      buildLadderLevel("senior", { bn: "GitOps, SLO/Error Budgets, ইনসিডেন্ট রেসপন্স ও ক্লাউড ফিনঅপস।", en: "GitOps, SLOs, incident response & cloud FinOps." }, [
        lessonRef("devops-sre-reliability-incidents", "Google SRE Golden Signals, Error Budgets ও Incidents", "Google SRE Golden Signals, Error Budgets & Incidents"),
        projectRef("gitops-k8s-observability", "প্রজেক্ট: GitOps Kubernetes & OpenTelemetry Stack", "Project: GitOps Kubernetes & OpenTelemetry Stack"),
      ]),
      buildLadderLevel("staff", { bn: "ইন্টারনাল ডেভেলপার প্ল্যাটফর্ম (IDP) ও মাল্টি-রিজিয়ন DR।", en: "Internal Developer Platforms (IDP) & multi-region DR." }, [
        lessonRef("ddia-distributed-faults-clocks", "মাল্টি-রিজিয়ন ফেইলিউর ও DR/Chaos Engineering", "Multi-Region Failover & Chaos Engineering"),
        planned("Golden Paths, Service Catalog ও Developer Velocity", "Platform Engineering Golden Paths & IDPs"),
      ]),
      buildLadderLevel("principal", { bn: "কোম্পানি-ওয়াইড ক্লাউড স্ট্র্যাটেজি, হাইব্রিড ইনফ্রা ও কস্ট আর্কিটেকচার।", en: "Cloud architecture strategy, resilience & cost scale." }, [
        planned("Cloud Exit/Hybrid Strategy, Multi-Cloud Trade-offs ও FinOps", "Cloud Strategy, Multi-Cloud & FinOps"),
      ]),
      buildLadderLevel("distinguished", { bn: "ক্লাউড-নেটিভ ইকোসিস্টেম ইনোভেশন ও CNCF স্ট্যান্ডার্ড।", en: "Cloud-native tooling invention & CNCF specs." }, [
        planned("eBPF অবজারভেবিলিটি, কাস্টম K8s Operators ও CNCF RFC", "eBPF Platforms, Custom Operators & CNCF Specs"),
      ]),
    ],
  },
  {
    slug: "network-engineer",
    title: { bn: "নেটওয়ার্ক ইঞ্জিনিয়ার", en: "Network Engineer" },
    shortTitle: { bn: "Network Eng", en: "Network Eng" },
    status: "live",
    category: "Cloud & Infrastructure",
    icon: "Network",
    accent: "blue",
    nativeStack: ["TCP/IP", "BGP", "OSPF", "DNS", "TLS", "Wireshark", "eBPF/Linux"],
    roadmapRef: "https://roadmap.sh/network-engineer",
    deepContentStatus: "partial",
    waveNumber: 2,
    tagline: {
      bn: "OSI/TCP-IP, সাবনেটিং, রাউটিং (OSPF/BGP), ফায়ারওয়াল, লোড ব্যালেন্সিং ও ক্লাউড নেটওয়ার্কিং।",
      en: "Master TCP/IP, subnetting, OSPF/BGP routing, DNS, TLS, packet inspection, and cloud VPC architectures.",
    },
    whatTopLevelDoes: {
      bn: "একজন **Principal Network Architect** বিশ্বজুড়ে Anycast/BGP পেয়ারিং, সাব-মিলিসেকেন্ড ডেটা সেন্টার ফ্যাব্রিক, Zero-Trust সেগমেন্টেশন ও eBPF/DPDK হাই-থ্রুপুট প্যাকেট প্রসেসিং ডিজাইন করেন।",
      en: "A **Principal Network Architect** designs global Anycast/BGP fabrics, Spine-Leaf data centers, cloud transit architectures, Zero-Trust segmentation, and XDP/eBPF DDoS mitigation.",
    },
    levels: [
      buildLadderLevel("zero", { bn: "OSI মডেল, IPv4/IPv6, CIDR সাবনেটিং ও MAC/ARP।", en: "OSI layers, IPv4/IPv6, CIDR subnetting & ARP." }, [
        lessonRef("ipv4-tcp-tls-handshake", "IPv4, TCP, UDP ও TLS 1.3 হ্যান্ডশেক", "IPv4, TCP, UDP & TLS 1.3 Handshake"),
        planned("CIDR সাবনেটিং, VLAN, Switching ও ARP/ICMP", "CIDR Subnetting, VLANs & Switching"),
      ]),
      buildLadderLevel("junior", { bn: "DNS, HTTP/2/3, NAT, DHCP ও Wireshark ডিবাগিং।", en: "DNS, HTTP/2/3, NAT, DHCP & Wireshark captures." }, [
        planned("DNS রেজোলিউশন, NAT, DHCP ও tcpdump/Wireshark", "DNS, NAT, DHCP & Packet Analysis"),
      ]),
      buildLadderLevel("mid", { bn: "রাউটিং (OSPF/BGP), VPN, TLS ও লোড ব্যালেন্সিং।", en: "OSPF/BGP routing, WireGuard VPN & L4/L7 balancing." }, [
        lessonRef("zero-trust-iam-firewall", "Zero Trust, ফায়ারওয়াল ও মাইক্রো-সেগমেন্টেশন", "Zero Trust, Firewalls & Segmentation"),
        planned("OSPF, BGP Peering, WireGuard/IPSec ও L4/L7 Load Balancers", "OSPF, BGP, VPNs & L4/L7 Balancing"),
        projectRef("vpc-bgp-lab", "প্রজেক্ট: Containerized BGP/Firewall Routing Lab", "Project: Containerized BGP/Firewall Routing Lab"),
      ]),
      buildLadderLevel("senior", { bn: "ক্লাউড নেটওয়ার্কিং (VPC/Transit/PrivateLink) ও নেটওয়ার্ক অটোমেশন।", en: "Cloud VPC architectures & network automation." }, [
        planned("Hybrid Cloud Transit, Direct Connect ও Ansible/NetBox", "Cloud Transit, Direct Connect & Automation"),
      ]),
      buildLadderLevel("staff", { bn: "গ্লোবাল Anycast CDN, DDoS ডিফেন্স ও নেটওয়ার্ক অবজারভেবিলিটি।", en: "Global Anycast, DDoS absorption & telemetry." }, [
        planned("Anycast DNS/CDN, BGP Route Security (RPKI) ও Flow Telemetry", "Anycast, RPKI Security & Flow Telemetry"),
      ]),
      buildLadderLevel("principal", { bn: "মাল্টি-রিজিয়ন ডেটা সেন্টার ফ্যাব্রিক ও কাস্টম রিলে আর্কিটেকচার।", en: "Clos/Spine-Leaf data center fabrics & global backbones." }, [
        planned("Spine-Leaf, RDMA/RoCEv2 (AI ক্ল্যাস্টার নেটওয়ার্ক) ও Backbone", "Spine-Leaf, RDMA/RoCEv2 & Backbone Design"),
      ]),
      buildLadderLevel("distinguished", { bn: "নতুন ট্রান্সপোর্ট প্রোটোকল (QUIC/XDP) ও IETF স্ট্যান্ডার্ড।", en: "Transport protocol invention & IETF RFCs." }, [
        planned("eBPF/XDP লাইন-রেট প্রসেসিং ও IETF প্রোটোকল স্ট্যান্ডার্ড", "XDP/DPDK Packet Engines & IETF RFCs"),
      ]),
    ],
  },
  {
    slug: "postgresql-dba",
    title: { bn: "PostgreSQL ও DBA ইঞ্জিনিয়ার", en: "PostgreSQL DBA" },
    shortTitle: { bn: "PostgreSQL", en: "PostgreSQL" },
    status: "live",
    category: "Cloud & Infrastructure",
    icon: "Database",
    accent: "indigo",
    nativeStack: ["PostgreSQL", "SQL", "MVCC", "WAL", "Patroni", "PgBouncer", "EXPLAIN"],
    roadmapRef: "https://roadmap.sh/postgresql-dba",
    deepContentStatus: "live",
    waveNumber: 2,
    tagline: {
      bn: "PostgreSQL ইন্টারনালস, B-Tree/GIN/GiST ইনডেক্স, MVCC, VACUUM, WAL ও হাই-অ্যাভেইলেবিলিটি।",
      en: "Master PostgreSQL internals, indexing, EXPLAIN plans, MVCC, VACUUM tuning, WAL replication, and HA failover.",
    },
    whatTopLevelDoes: {
      bn: "একজন **Principal Database Engineer / DBA** টেরাবাইট-স্কেল Postgres ক্লাস্টারে Wraparound/Bloat প্রতিরোধ, জিরো-ডাউনটাইম স্কিমা মাইগ্রেশন, Patroni অটো-ফেইলওভার এবং সাব-মিলিসেকেন্ড কোয়েরি প্ল্যান ডিজাইন করেন।",
      en: "A **Principal PostgreSQL Engineer** prevents transaction wraparound, designs zero-downtime migrations, tunes VACUUM/WAL/buffers, orchestrates Patroni HA, and scales multi-terabyte Postgres safely.",
    },
    levels: [
      buildLadderLevel("zero", { bn: "SQL বেসিক, টেবিল, প্রাইমারি/ফরেন কি ও CRUD।", en: "SQL fundamentals, constraints, joins & CRUD." }, [
        planned("PostgreSQL ইনস্টল, `psql` ও কোর ডেটা টাইপ (JSONB/UUID/TIMESTAMPTZ)", "Postgres Setup, `psql` & Core Types"),
        planned("নরমালাইজেশন, Constraints ও রিলেশনাল মডেলিং", "Normalization, Constraints & Modeling"),
      ]),
      buildLadderLevel("junior", { bn: "ইনডেক্স, ভিউ, সিটিই, উইন্ডো ফাংশন ও ব্যাকআপ।", en: "Indexing basics, CTEs, window functions & backups." }, [
        lessonRef("efcore-sql-query-tuning", "ইনডেক্সিং ও স্লো কোয়েরি ডিবাগিং", "Indexing & Slow Query Debugging"),
        planned("pg_dump, pg_restore ও লজিক্যাল/ফিজিক্যাল ব্যাকআপ বেসিক", "pg_dump, Base Backups & Restore Drills"),
      ]),
      buildLadderLevel("mid", { bn: "EXPLAIN ANALYZE, জটিল ইনডেক্স (GIN/GiST/BRIN) ও পুলিং।", en: "EXPLAIN ANALYZE, GIN/GiST/BRIN indexes & PgBouncer." }, [
        lessonRef("db-slotted-pages-btree-splits", "পেজ লেআউট ও B-Tree স্প্লিট ইন্টারনালস", "Slotted Pages & B-Tree Internals"),
        lessonRef("pg-indexes-gin-gist-brin-skipscan", "B-Tree/GIN/GiST/BRIN, `uuidv7()` ও Skip Scan", "B-Tree/GIN/GiST/BRIN, `uuidv7()` & Skip Scan"),
        lessonRef("pg-explain-analyze-buffers-io", "EXPLAIN (ANALYZE, BUFFERS, IO, WAL, SERIALIZE)", "EXPLAIN (ANALYZE, BUFFERS, IO, WAL, SERIALIZE)"),
        projectRef("pg-ha-tuning-lab", "প্রজেক্ট: Postgres HA + PgBouncer + Load Bench", "Project: Postgres HA + PgBouncer + Load Bench"),
      ]),
      buildLadderLevel("senior", { bn: "MVCC, VACUUM, লকিং, WAL ও PITR রিকভারি।", en: "MVCC, Autovacuum, locking, WAL & PITR." }, [
        lessonRef("ddia-transactions-mvcc-isolation", "MVCC, Snapshot ও Isolation Anomalies", "MVCC, Snapshots & Isolation Levels"),
        lessonRef("db-wal-recovery-aries-compaction", "WAL, Checkpoints ও ক্র্যাশ রিকভারি", "WAL, Checkpoints & Crash Recovery"),
        lessonRef("pg-autovacuum-bloat-xid-mxid", "Autovacuum, XID/MXID Wraparound ও `REPACK`", "Autovacuum, XID/MXID Wraparound & `REPACK`"),
      ]),
      buildLadderLevel("staff", { bn: "Patroni HA, লজিক্যাল রেপ্লিকেশন, পার্টিশনিং ও জিরো-ডাউনটাইম DDL।", en: "Patroni HA, logical replication, partitioning & zero-downtime DDL." }, [
        lessonRef("ddia-replication-partitioning-sharding", "স্ট্রিমিং রেপ্লিকেশন ও পার্টিশনিং স্ট্র্যাটেজি", "Streaming Replication & Partitioning"),
        lessonRef("pg-pgbouncer-patroni-pitr-zero-downtime", "PgBouncer, Patroni 5.0 HA, PITR ও Zero-Downtime DDL", "PgBouncer, Patroni 5.0 HA, PITR & Zero-Downtime DDL"),
      ]),
      buildLadderLevel("principal", { bn: "মাল্টি-টেরাবাইট ফ্লিট আর্কিটেকচার, শার্টিং (Citus) ও DR।", en: "Multi-TB fleet architecture, sharding & disaster recovery." }, [
        planned("XID Wraparound প্রতিরোধ, RPO/RTO ড্রিল ও Citus/Sharding", "Wraparound Defense, RPO/RTO & Sharding"),
      ]),
      buildLadderLevel("distinguished", { bn: "Postgres এক্সটেনশন ডেভেলপমেন্ট ও কোর কমিউনিটি প্যাচ।", en: "C extensions, planner/executor internals & core patches." }, [
        planned("কাস্টম C/Rust Postgres Extension ও কোয়েরি অপ্টিমাইজার", "Custom Extensions & Optimizer Internals"),
      ]),
    ],
  },
  {
    slug: "devsecops-engineer",
    title: { bn: "DevSecOps ইঞ্জিনিয়ার", en: "DevSecOps Engineer" },
    shortTitle: { bn: "DevSecOps", en: "DevSecOps" },
    status: "live",
    category: "Security & Quality",
    icon: "Workflow",
    accent: "rose",
    nativeStack: ["Linux", "Docker", "Kubernetes", "SAST/DAST", "SBOM/Sigstore", "Terraform", "OPA"],
    roadmapRef: "https://roadmap.sh/devsecops",
    deepContentStatus: "partial",
    waveNumber: 4,
    tagline: {
      bn: "CI/CD সিকিউরিটি, সাপ্লাই-চেইন ডিফেন্স (SBOM/SLSA), IaC স্ক্যানিং, কন্টেইনার হার্ডেনিং ও Zero Trust।",
      en: "Embed automated SAST/DAST, supply-chain security (SBOM/SLSA), IaC scanning, and Zero Trust into CI/CD.",
    },
    whatTopLevelDoes: {
      bn: "একজন **Principal DevSecOps Engineer** সিকিউরিটিকে বটলনেক নয় বরং **স্বয়ংক্রিয় গার্ডরেইলে** পরিণত করেন — যেন প্রতিটি কমিট, কন্টেইনার ও ক্লাউড চেঞ্জ স্বয়ংক্রিয়ভাবে ভেরিফায়েড ও কমপ্লায়েন্ট হয়।",
      en: "A **Principal DevSecOps Engineer** shifts security left into frictionless automated guardrails — signing artifacts, enforcing Policy-as-Code, eliminating secrets sprawl, and minimizing blast radius.",
    },
    levels: [
      buildLadderLevel("zero", { bn: "লিনাক্স, Git, HTTP/TLS ও মৌলিক সিকিউরিটি কনসেপ্ট।", en: "Linux, Git, TLS & security fundamentals." }, [
        lessonRef("ipv4-tcp-tls-handshake", "TLS 1.3 ও নেটওয়ার্ক ফাউন্ডেশন", "TLS 1.3 & Transport Security"),
        lessonRef("zero-trust-iam-firewall", "Least Privilege, IAM ও ফায়ারওয়াল", "Least Privilege, IAM & Firewalls"),
      ]),
      buildLadderLevel("junior", { bn: "সিক্রেট স্ক্যানিং, Docker হার্ডেনিং ও ডিপেন্ডেন্সি অডিট।", en: "Secret scanning, container hardening & SCA basics." }, [
        lessonRef("web-api-security-owasp", "OWASP Top 10 ও বেসিক সিকিউর কোডিং", "OWASP Top 10 & Secure Coding"),
        projectRef("zero-trust-reverse-proxy", "প্রজেক্ট: Zero-Trust Reverse Proxy Lab", "Project: Zero-Trust Reverse Proxy Lab"),
      ]),
      buildLadderLevel("mid", { bn: "SAST/DAST, IaC স্ক্যানিং (Checkov/Trivy) ও CI হার্ডেনিং।", en: "SAST/DAST, IaC scanning & hardened CI pipelines." }, [
        planned("Semgrep/CodeQL, Trivy ও GitHub Actions OIDC অথ", "SAST/SCA/DAST & OIDC Keyless CI"),
        projectRef("slsa-supply-chain-ci", "প্রজেক্ট: Signed SLSA CI/CD Supply Chain Lab", "Project: Signed SLSA CI/CD Supply Chain Lab"),
      ]),
      buildLadderLevel("senior", { bn: "SBOM/Sigstore, K8s সিকিউরিটি ও Policy-as-Code (OPA)।", en: "SBOM/Sigstore, K8s hardening & Policy-as-Code." }, [
        planned("Cosign/Sigstore, SBOM (Syft) ও SLSA Level 3", "SBOM, Artifact Signing & SLSA L3"),
        planned("OPA/Kyverno, Vault Secrets ও K8s NetworkPolicies", "OPA/Kyverno, Vault & Pod Security"),
      ]),
      buildLadderLevel("staff", { bn: "অর্গ-ওয়াইড সিকিউরিটি প্ল্যাটফর্ম, থ্রেট মডেলিং ও কমপ্লায়েন্স।", en: "Automated compliance (SOC2/ISO) & golden secure templates." }, [
        planned("Compliance-as-Code (SOC2/ISO27001/PCI) ও Runtime Falco", "Compliance-as-Code & Runtime eBPF Security"),
      ]),
      buildLadderLevel("principal", { bn: "মাল্টি-ক্লাউড Zero-Trust আর্কিটেকচার ও AI সাপ্লাই-চেইন।", en: "Zero-Trust enterprise architecture & AI pipeline security." }, [
        lessonRef("owasp-llm-top10", "AI/ML পাইপলাইন ও মডেল সাপ্লাই-চেইন সিকিউরিটি", "AI Supply-Chain & Model Security"),
      ]),
      buildLadderLevel("distinguished", { bn: "নিরাপদ সফটওয়্যার সাপ্লাই-চেইন স্পেক ও রিসার্চ।", en: "Open-source security specs & industry governance." }, [
        planned("OpenSSF / SLSA / Confidential Computing আর্কিটেকচার", "OpenSSF, Confidential Computing & Standards"),
      ]),
    ],
  },
  {
    slug: "qa",
    title: { bn: "QA ও SDET ইঞ্জিনিয়ার", en: "QA / SDET Engineer" },
    shortTitle: { bn: "QA / SDET", en: "QA / SDET" },
    status: "live",
    category: "Security & Quality",
    icon: "CheckCircle2",
    accent: "emerald",
    nativeStack: ["Playwright", "TypeScript", "Python", "Pytest", "k6", "Postman", "CI/CD"],
    roadmapRef: "https://roadmap.sh/qa",
    deepContentStatus: "blueprint",
    waveNumber: 4,
    tagline: {
      bn: "টেস্ট স্ট্র্যাটেজি, অটোমেশন (Playwright/API), কন্ট্রাক্ট টেস্টিং, লোড টেস্টিং (k6) ও কোয়ালিটি ইঞ্জিনিয়ারিং।",
      en: "Engineer automated test harnesses, Playwright E2E, contract testing, k6 load testing, and CI quality gates.",
    },
    whatTopLevelDoes: {
      bn: "একজন **Principal Quality / SDET Engineer** ফ্লেকি টেস্ট শূন্যে নামিয়ে CI ফিডব্যাক মিনিটের নিচে রাখেন, পারফরম্যান্স/রেজিলিয়েন্স গেট তৈরি করেন এবং অর্গ-ওয়াইড কোয়ালিটি কালচার গড়ে তোলেন।",
      en: "A **Principal SDET** builds deterministic test platforms, kills flaky suites, designs shift-left contract & performance gates, and enables safe daily releases across engineering.",
    },
    levels: [
      buildLadderLevel("zero", { bn: "সফটওয়্যার টেস্টিং ফান্ডামেন্টাল, বাগ রিপোর্ট ও টেস্ট কেস।", en: "Testing mindset, test cases, edge cases & bug reporting." }, [
        planned("Black-box বনাম White-box, Equivalence ও Boundary Testing", "Test Design Techniques & Edge-Case Analysis"),
        planned("HTTP/REST API ও Chrome DevTools বেসিক", "HTTP/REST & DevTools Basics"),
      ]),
      buildLadderLevel("junior", { bn: "API টেস্টিং, SQL ভেরিফিকেশন ও প্রথম E2E স্ক্রিপ্ট।", en: "API tests, SQL checks & first Playwright scripts." }, [
        planned("Postman/Playwright API টেস্টিং ও Assertion ডিজাইন", "API Automation & Test Assertions"),
        planned("Git ও বেসিক TypeScript/Python টেস্ট অটোমেশন", "Automated Testing in TypeScript/Python"),
      ]),
      buildLadderLevel("mid", { bn: "Playwright E2E, Test Pyramid ও CI ইন্টিগ্রেশন।", en: "Playwright E2E, test pyramid & CI pipelines." }, [
        planned("Playwright Page Objects, Fixtures ও Visual Regression", "Playwright Architecture & Visual Diffs"),
        projectRef("playwright-api-qa-suite", "প্রজেক্ট: Production Playwright + k6 QA Harness", "Project: Production Playwright + k6 QA Harness"),
      ]),
      buildLadderLevel("senior", { bn: "লোড টেস্টিং (k6), কন্ট্রাক্ট টেস্টিং (Pact) ও ফ্লেক ডিটেকশন।", en: "k6 load testing, contract tests & flake elimination." }, [
        planned("k6 / Locust লোড ও স্ট্রেস টেস্টিং (p95/p99 বাজেট)", "k6 Load/Stress Testing & Latency Budgets"),
        planned("Pact Consumer-Driven Contract Testing ও Mocking", "Contract Testing (Pact) & Test Doubles"),
      ]),
      buildLadderLevel("staff", { bn: "শার্ডেড টেস্ট ইনফ্রা, টেস্ট ডেটা প্ল্যাটফর্ম ও মিউটেশন টেস্টিং।", en: "Sharded CI test platforms, synthetic data & chaos QA." }, [
        planned("Ephemeral Preview Environments ও Sharded Parallel CI", "Ephemeral Test Envs & Parallel CI"),
      ]),
      buildLadderLevel("principal", { bn: "অর্গ-ওয়াইড কোয়ালিটি আর্কিটেকচার ও AI ইভ্যাল অটোমেশন।", en: "Org quality engineering & automated AI eval gates." }, [
        planned("Chaos Injection, Production Synthetic Checks ও Quality KPIs", "Synthetic Monitoring, Chaos & Quality KPIs"),
      ]),
      buildLadderLevel("distinguished", { bn: "ফরমাল ভেরিফিকেশন, ফাজিং ও টেস্ট ফ্রেমওয়ার্ক ইনোভেশন।", en: "Property/model-based testing & framework creation." }, [
        planned("Property-Based Testing, Differential Fuzzing ও ওপেন টুলিং", "Fuzzing, Model-Based Testing & Open Tooling"),
      ]),
    ],
  },
];
