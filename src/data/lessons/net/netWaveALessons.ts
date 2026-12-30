import type { BiText, LessonData, ReadingRef } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

const REF_RFC_QUIC: ReadingRef = {
  title: "RFC 9000 — QUIC Transport Protocol",
  author: "IETF",
  section: t("UDP Multiplexing, 0-RTT & Connection Migration", "UDP Multiplexing, 0-RTT & Connection Migration"),
  isFree: true,
  url: "https://datatracker.ietf.org/doc/html/rfc9000",
};

const REF_RFC_HTTP3: ReadingRef = {
  title: "RFC 9114 — HTTP/3",
  author: "IETF",
  section: t("HTTP Semantics Over QUIC", "HTTP Semantics Over QUIC"),
  isFree: true,
  url: "https://datatracker.ietf.org/doc/html/rfc9114",
};

const REF_RFC_SVCB: ReadingRef = {
  title: "RFC 9460 — SVCB & HTTPS DNS Records",
  author: "IETF",
  section: t("Modern DNS Service Bindings & ALPN Hints", "Modern DNS Service Bindings & ALPN Hints"),
  isFree: true,
  url: "https://datatracker.ietf.org/doc/html/rfc9460",
};

const REF_CLOUDFLARE_H3: ReadingRef = {
  title: "HTTP/3 & DNSSEC Learning Center",
  author: "Cloudflare",
  section: t("QUIC, Head-of-Line Blocking & DNS Security", "QUIC, Head-of-Line Blocking & DNS Security"),
  isFree: true,
  url: "https://www.cloudflare.com/learning/dns/dns-over-tls/",
};

export const NET_WAVE_A_LESSONS: LessonData[] = [
  // 1. DNS Internals, DNSSEC & Anycast
  {
    slug: "net-dns-internals-dnssec-anycast",
    stageId: 3,
    order: 310,
    codeMode: "tri-lang",
    title: t(
      "DNS ইন্টারনালস: Recursive/Authoritative, TTL, DNSSEC, HTTPS Records ও Anycast",
      "DNS Internals: Recursive/Authoritative, TTL, DNSSEC, HTTPS Records & Anycast",
    ),
    shortTitle: t("DNS, DNSSEC & Anycast", "DNS, DNSSEC & Anycast"),
    summary: t(
      "রুট → TLD → Authoritative রেজোলিউশন, TTL ক্যাশিং ও নেগেটিভ ক্যাশিং (`NXDOMAIN`), **DNSSEC**, **SVCB/HTTPS (RFC 9460)** এবং গ্লোবাল **Anycast** রাউটিং।",
      "Trace Root → TLD → Authoritative DNS lookup, TTL & negative caching traps, cryptographic DNSSEC signatures, RFC 9460 HTTPS records, and Anycast edge routing.",
    ),
    readMinutes: 22,
    difficulty: "Intermediate",
    prerequisites: ["ipv4-tcp-tls-handshake"],
    whyItMatters: t(
      "‘ইটস অলওয়েজ DNS!’ — TTL ভুল সেট করলে ফেইলওভারের পরও ঘণ্টার পর ঘণ্টা ইউজাররা মৃত IP-তে ট্রাফিক পাঠায়, আর DNSSEC না থাকলে ক্যাশ-পয়জনিং দিয়ে ভুয়া ব্যাংকে রিডাইরেক্ট সম্ভব!",
      "Misconfigured TTLs break failover for hours, negative caching hides newly created records, and unsigned DNS remains vulnerable to spoofing/cache poisoning.",
    ),
    mentalModel: {
      heading: t("রুট → TLD → Authoritative → ক্যাশ (TTL সহ)", "Recursive Resolver Walks the Hierarchy Once"),
      paragraphs: [
        t(
          "**Recursive বনাম Authoritative:** তোমার ISP/1.1.1.1 হলো **Recursive Resolver** — সে Root (`.`) → TLD (`.com`) → Authoritative নেমসার্ভার ঘুরে IP এনে `TTL` সেকেন্ড ক্যাশ করে রাখে।",
          "**Resolution Chain:** Recursive resolvers walk Root → TLD → Authoritative servers once and cache answers strictly up to the record's `TTL`.",
        ),
        t(
          "**Negative Caching (`SOA Minimum TTL`):** কোনো রেকর্ড তৈরি করার আগেই `api.example.com` চেক করলে **`NXDOMAIN`**-ও ক্যাশ হয়ে বসে থাকে! নতুন রেকর্ড যোগ করলেও পুরোনো নেগেটিভ ক্যাশ না ফুরোনো পর্যন্ত এরর দেখায়।",
          "**Negative Caching:** `NXDOMAIN` responses get cached too (bounded by the zone SOA record) — explaining why newly created subdomains briefly appear missing.",
        ),
        t(
          "**DNSSEC, SVCB/HTTPS (RFC 9460) ও Anycast:** DNSSEC প্রতিটি রেকর্ডে ক্রিপ্টোগ্রাফিক সিগনেচার দিয়ে স্পুফিং ঠেকায়। **HTTPS রেকর্ড** কানেকশনের আগেই বলে দেয় *‘আমি HTTP/3 (`h3`) সাপোর্ট করি!’*। আর **Anycast** দিয়ে একই IP সারা বিশ্বে সবচেয়ে কাছের PoP-এ রাউট হয়!",
          "**Security & Speed:** DNSSEC signs records against forgery. RFC 9460 HTTPS records advertise ALPN (`h3`) before connecting. Anycast announces one IP from many global edges so BGP picks the nearest PoP.",
        ),
      ],
      analogy: t(
        "DNS হলো **ইন্টারনেটের ফোনবুক**, **TTL** হলো ‘এই নম্বরটা কয় মিনিট মুখস্থ রাখব’, আর **DNSSEC** হলো **ডিজিটাল সিলমোহর** যা প্রমাণ করে ফোনবুকের পাতাটা কেউ বদলে দেয়নি!",
        "DNS is the phonebook, TTL is how long you remember a number without re-checking, and DNSSEC is the tamper-proof wax seal verifying authenticity.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি প্রোডাকশন ডোমেইনের `TTL = 86400` (২৪ ঘণ্টা) সেট করা ছিল। সার্ভার ক্র্যাশ করায় সাথে সাথে DNS IP নতুন সার্ভারে বদলে দেওয়া হলো। কয় মিনিট পরে **সব** ইউজার নতুন সার্ভারে যাবে?",
        "Your production A-record has `TTL = 86400`. You fail over the IP to a backup server. When do all users reach the new server?",
      ),
      answer: t(
        "**তাৎক্ষণিক নয় — সর্বোচ্চ ২৪ ঘণ্টা লাগতে পারে!** বিশ্বের হাজারো রেজল্ভার পুরোনো IP ক্যাশে ধরে রেখেছে। ফেইলওভার-ক্রিটিকাল রেকর্ডের জন্য আগেই **TTL `60–300` সেকেন্ড** রাখো (বা BGP/Anycast হেলথ-চেক ফেইলওভার ব্যবহার করো!)।",
        "**Up to 24 hours!** Resolvers cache the dead IP until `TTL` expires. Keep failover-critical TTLs low (`60–300s`) or front with Anycast/LB health checks.",
      ),
    },
    visualizerId: "zero-trust",
    visualizerIntro: t(
      "হায়ারার্কিক্যাল রেজোলিউশন ও বাউন্ডারি ভেরিফিকেশনের নিরাপত্তা ধারণা দেখে নাও।",
      "Visualize verified trust boundaries mirroring DNSSEC chain-of-trust validation.",
    ),
    codeExample: {
      title: t("DNS Inspection Commands & Resolution Check — C / Rust / C#", "DNS Diagnostics & Query Pattern — C / Rust / C#"),
      description: t("ডোমেইন আইপি রিজল্ভ ও TTL/DNSSEC চেক করার মূল প্যাটার্ন।", "Cross-language hostname resolution check alongside `dig` CLI diagnostics."),
      c: {
        code: `// CLI: dig +trace example.com | dig +dnssec example.com | dig HTTPS example.com
#include <stdio.h>
#include <netdb.h>
int main(void) {
    struct addrinfo hints = {0}, *res = NULL;
    hints.ai_socktype = SOCK_STREAM;
    int rc = getaddrinfo("localhost", "443", &hints, &res);
    printf("getaddrinfo rc=%d (0=ok)\\n", rc);
    if (res) freeaddrinfo(res);
    return 0;
}`,
        note: t("কখনোই লিগ্যাসি `gethostbyname` ব্যবহার করবে না — এটি থ্রেড-সেফ নয় ও IPv6 বোঝে না!", "Always use `getaddrinfo` (supports IPv4/IPv6 and is thread-safe)."),
        runCmd: "gcc dns_check.c -o dns_check && ./dns_check",
      },
      rust: {
        code: `use std::net::ToSocketAddrs;
fn main() {
    let addrs: Vec<_> = ("localhost", 443).to_socket_addrs().unwrap().collect();
    println!("resolved={} first={:?}", addrs.len(), addrs.first());
}`,
        note: t("সর্বদা একাধিক IP (IPv4 + IPv6) হ্যান্ডেল করে Happy Eyeballs ফলো করো।", "Expect both IPv4 & IPv6 addresses returned by DNS."),
        runCmd: "rustc dns_check.rs && ./dns_check",
      },
      csharp: {
        code: `var ips = await System.Net.Dns.GetHostAddressesAsync("localhost");
Console.WriteLine($"resolved={ips.Length} first={ips[0]}");`,
        note: t("দীর্ঘস্থায়ী `HttpClient`-এ `PooledConnectionLifetime` সেট না করলে DNS চেঞ্জ মিস হয়!", "Set `PooledConnectionLifetime` on `SocketsHttpHandler` so long-lived clients respect DNS updates."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("ফেইলওভারে TTL `60–300s`", "Plan Low TTLs Before Outage"), detail: t("আউটেজের পর TTL কমালে কাজ হয় না — আগে থেকেই কম রাখতে হয়।", "Lowering TTL *during* an outage cannot flush already-cached entries.") },
      { title: t("`NXDOMAIN`-ও ক্যাশ হয়", "Negative Caching Exists"), detail: t("ডোমেইন তৈরির আগেই চেক করলে কিছুক্ষণ ‘not found’ দেখায়।", "SOA minimum TTL controls how long missing lookups stay cached.") },
      { title: t("`dig +trace` ও `+dnssec`", "Verify Chain of Trust"), detail: t("ক্যাশ বা ডেড নেমসার্ভার আলাদা করতে রুট থেকে ট্রেস চালাও।", "Trace delegation directly when debugging propagation mysteries.") },
    ],
    tradeoffColumns: ["Record / Feature", "Purpose", "Gotcha"],
    tradeoffs: [
      { label: t("High TTL (86400s)", "High TTL"), c: t("Tiny DNS cost & fast cache hit", "Cheap"), rust: t("Slow failover up to 24h", "Slow recovery"), csharp: t("Static verification TXT", "Rarely changing") },
      { label: t("Anycast DNS/IP", "Anycast"), c: t("Nearest edge PoP via BGP", "Fast/DDoS"), rust: t("Stateful TCP needs careful drain", "BGP flaps"), csharp: t("CDNs & global APIs", "Edge standard") },
    ],
    quiz: [
      { id: "net-dns-q1", question: t("সার্ভার ডাউন হওয়ার পর `TTL = 86400` রেকর্ড নতুন IP-তে বদলে `TTL = 60` করলে কী হবে?", "Lowering `TTL` from `86400` to `60` *after* a server dies takes effect:"), options: [t("পুরোনো ক্যাশড এন্ট্রিগুলো **২৪ ঘণ্টা না পেরোনো পর্যন্ত** পুরোনো IP-তেই যাবে!", "Only after existing 24-hour cached entries expire worldwide!"), t("সাথে সাথে ১ মিনিটে সব ঠিক", "Instant 60s global flush"), t("সব ক্যাশ স্বয়ংক্রিয়ভাবে ডিলিট হয়", "Auto-flushes ISPs")], correctIndex: 0, explanation: t("রেজল্ভার নতুন TTL জানবে কেবল তার বর্তমান ক্যাশ শেষ হওয়ার পর।", "Resolvers only fetch the new TTL once the old record expires.") },
      { id: "net-dns-q2", question: t("নতুন সাবডোমেইন তৈরির আগেই ব্রাউজারে খুলে দেখার পর রেকর্ড অ্যাড করলেও ১০ মিনিট ‘Not Found’ দেখাচ্ছে কেন?", "Why can a newly added subdomain still return `Not Found` for minutes if you visited it early?"), options: [t("**Negative Caching** (`NXDOMAIN` রেসপন্স SOA TTL পর্যন্ত ক্যাশ হয়ে আছে!)", "**Negative Caching** cached the earlier `NXDOMAIN`!"), t("ব্রাউজার HTML নষ্ট করেছে", "HTML corruption"), t("TLS 1.3 ব্লক করেছে", "TLS block")], correctIndex: 0, explanation: t("একই নেগেটিভ ক্যাশ ফুরোলেই রেকর্ডটি আবার রিজল্ভ হবে।", "Missing-record responses are cached just like positive answers.") },
      { id: "net-dns-q3", question: t("RFC 9460 **HTTPS / SVCB** DNS রেকর্ড HTTP/3 পারফরম্যান্স কীভাবে বাড়ায়?", "How do RFC 9460 `HTTPS` DNS records accelerate HTTP/3 startup?"), options: [t("কানেকশনের আগেই **`alpn=\"h3\"`** ও পোর্ট জানিয়ে দেয় — আলাদা রাউন্ড-ট্রিপ লাগে না!", "Advertises `h3` ALPN support inside DNS before the first packet!"), t("ইমেজ কম্প্রেস করে", "Compresses images"), t("পাসওয়ার্ড এনক্রিপ্ট করে", "Encrypts passwords")], correctIndex: 0, explanation: t("এতে ক্লায়েন্ট সরাসরি প্রথম ফ্লাইটেই QUIC/HTTP/3 শুরু করতে পারে।", "Avoids falling back to TCP before discovering QUIC support.") },
      { id: "net-dns-q4", question: t("**DNSSEC** নিচের কোন নিরাপত্তা সমস্যাটি সমাধান করে (এবং কোনটি করে না)?", "What does **DNSSEC** protect against (and NOT protect)?"), options: [t("ডোমেইন **সততা/জালিয়াতি (Integrity/Spoofing)** আটকায় — কিন্তু **গোপনীয়তা/এনক্রিপশন** দেয় না (ওটার জন্য DoH/DoT/DoQ লাগে!)", "Guarantees **authenticity/integrity** — does NOT encrypt queries (use DoH/DoT/DoQ)!"), t("সব DNS কুয়েরি এনক্রিপ্ট করে", "Encrypts DNS queries"), t("SQL Injection আটকায়", "Stops SQLi")], correctIndex: 0, explanation: t("DNSSEC সাইন করে, এনক্রিপ্ট নয়!", "Signing ≠ confidentiality.") },
      { id: "net-dns-q5", question: t("একটি লং-লিভড HTTP ক্লায়েন্ট DNS IP বদলের পরও পুরোনো IP-তে রিকোয়েস্ট পাঠিয়ে যাচ্ছে কেন?", "Why does a long-lived HTTP client keep hitting an old IP after DNS failover?"), options: [t("কানেকশন পুল **DNS TTL উপেক্ষা করে** পুরোনো TCP সকেট পুনর্ব্যবহার করছে (`PooledConnectionLifetime` লাগে!)", "Keep-alive connection pooling reuses the stale TCP socket without re-resolving DNS!"), t("IPv4 কখনো বদলায় না", "IPs never change"), t("DNS রেজোলিউশন শুধু বুট টাইমে হয়", "Boot-only DNS")], correctIndex: 0, explanation: t("কানেকশন লাইফটাইম সীমিত রাখলেই পুল নতুন IP তুলে নেয়।", "Expire pooled connections periodically to pick up DNS changes.") },
    ],
    furtherReading: [REF_RFC_SVCB, REF_CLOUDFLARE_H3],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি কী-কনসেপ্ট:", "Core concepts:"), terms: [{ term: "Authoritative NS", meaning: t("যেকোনো ডোমেইনের আসল ও চূড়ান্ত রেকর্ডের মালিক নেমসার্ভার।", "Source-of-truth nameserver holding the zone records.") }, { term: "NXDOMAIN", meaning: t("ডোমেইনটির অস্তিত্ব নেই — DNS রেজল্ভারের নেগেটিভ উত্তর।", "Non-Existent Domain response code.") }, { term: "Anycast", meaning: t("একাধিক ডেটাসেন্টার একই IP ঘোষণা করা যাতে BGP সবচেয়ে কাছের PoP বেছে নেয়।", "Multiple PoPs sharing one IP routed by BGP proximity.") }] },
      naiveExample: { heading: t("ভুল: CNAME on Zone Apex ও হাই TTL ফেইলওভার", "Naive: Blindly Setting CNAME at Root & 24h TTL"), intro: t("`example.com` (apex)-এ সাধারণ `CNAME` দিলে `MX`/`NS` রেকর্ড ভেঙে ইমেল ডাউন হয়!", "Root-zone CNAME conflicts with mandatory SOA/NS/MX records."), lang: "c", code: `/* BAD zone file: example.com.  86400  IN  CNAME  cdn.provider.net. */`, output: `Breaks email MX & DNS delegation; 24h failover outage!`, whyItFailed: [t("Apex-এ `ALIAS`/`ANAME` ফ্ল্যাটেনিং ব্যবহার করো এবং TTL `60–300s` রাখো।", "Use ALIAS/CNAME flattening at apex and short TTLs.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: `dig +trace` Debugging", "Step 1: Bypass Local Cache"), explain: t("সত্যিকারের অথরিটেটিভ উত্তর দেখতে সরাসরি `+trace` বা `@8.8.8.8` / `@1.1.1.1` চেক করো।", "Compare cached vs authoritative answers in one command."), lang: "c", code: `/* CLI: dig @ns1.example.com api.example.com +norecurse +ttlunits */`, output: `Shows exact authoritative record and real TTL`, breakdown: [t("পার্থক্য থাকলেই বুঝবে ISP ক্যাশ আটকে আছে।", "Instantly isolates caching vs misconfiguration.")] }],
      traps: [
        { title: t("Trap 1: 24h TTL on Failover Service", "Hours-Long Outage"), severity: "perf", lang: "c", incorrectCode: `api.prod.com.  86400  IN  A  198.51.100.10`, errorOutput: `Failover takes up to 24 hours to reach all users!`, correctCode: `api.prod.com.  60     IN  A  198.51.100.10`, explanation: t("ফেইলওভার ক্রিটিকাল হোস্টনেমে লো TTL আগে থেকেই সেট করো।", "Lower TTL well ahead of migrations.") },
        { title: t("Trap 2: Forgetting `DNSSEC` Rollover DS Record", "SERVFAIL Global Outage"), severity: "crash", lang: "c", incorrectCode: `/* Rotate KSK DNSKEY without updating DS record at parent registrar */`, errorOutput: `Validating resolvers return SERVFAIL -> entire domain offline!`, correctCode: `/* Publish new DS alongside old, wait TTL, then retire old key */`, explanation: t("ভাঙা DNSSEC চেইন সাইটকে পুরোপুরি অ্যাক্সেস-অযোগ্য করে দেয়।", "Stage DS/DNSKEY rollovers carefully.") },
        { title: t("Trap 3: Stale Keep-Alive Pool Ignoring DNS", "Traffic Hits Terminated Node"), severity: "crash", lang: "csharp", incorrectCode: `new SocketsHttpHandler() // infinite default connection lifetime!`, errorOutput: `Errors persist after blue-green DNS flip!`, correctCode: `new SocketsHttpHandler { PooledConnectionLifetime = TimeSpan.FromMinutes(2) }`, explanation: t("রিসাইকেল না করলে পুরোনো সকেট নতুন DNS দেখে না।", "Rotate pooled HTTP connections periodically.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("আরও গভীরে:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** `A` বনাম `AAAA` বনাম `CNAME`? **Senior:** DNS UDP `512`-বাইট লিমিট পেরিয়ে বড় DNSSEC রেসপন্স কীভাবে TCP-তে ফলব্যাক করে (`TC` flag!)? **Staff+:** গ্লোবাল মাল্টি-রিজিয়ন সার্ভিসে **DNS Geo-Routing** বনাম **Anycast** — কখন কোনটি ও ফেইলওভার SLA কত?", "**Staff+:** Compare DNS Geo-Routing latency/TTL limits against BGP Anycast instant rerouting.") }], checklist: [t("মাইগ্রেশনের আগে TTL `60s`।", "Pre-lowered TTLs."), t("কানেকশন পুলে DNS refresh লাইফটাইম।", "Bounded HTTP connection lifetime.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Inspect Your Favorite Domain", "Mini Challenge: Live `dig` Audit"), prompt: t("`dig +trace`, `dig HTTPS`, ও `dig +dnssec` দিয়ে যেকোনো ১টি ডোমেইনের TTL, Anycast IP ও ALPN (`h3`) চেক করো।", "Trace delegation, TTL, and HTTPS ALPN records using `dig`."), hint: t("`dig +short` দিয়ে শুধু IP তুলনা করো।", "Compare responses from 1.1.1.1 vs 8.8.8.8."), lang: "c", sampleSolution: `// dig @1.1.1.1 cloudflare.com HTTPS +short`, variationTwists: [{ title: t("DoH vs DoT", "Encrypted DNS"), prompt: t("UDP-53, DoT (853), DoH (443) ও DoQ (853/UDP) পোর্ট ও ফায়ারওয়াল পার্থক্য তুলনা করো।", "Compare encrypted DNS transport trade-offs.") }, { title: t("Zone Migration", "Zero-Downtime Checklist"), prompt: t("ডোমেইন DNS প্রোভাইডার বদলানোর ৫-ধাপের নিরাপদ চেকলিস্ট লেখো।", "Document DS/NS transition steps safely.") }] },
      nextBridge: { text: t("এবার দেখো আধুনিক ওয়েবের সবচেয়ে বড় ট্রান্সপোর্ট আপগ্রেড: **HTTP/3 & QUIC (RFC 9000 / 9114)**!", "Next: HTTP/3 & QUIC (RFC 9000 / 9114) — eliminating Head-of-Line blocking & surviving Wi-Fi → 5G switches!"), nextSlug: "net-http3-quic-migration", nextTitle: t("HTTP/3 & QUIC", "HTTP/3 & QUIC") },
    },
  },

  // 2. HTTP/3 & QUIC
  {
    slug: "net-http3-quic-migration",
    stageId: 3,
    order: 311,
    codeMode: "tri-lang",
    title: t(
      "HTTP/3 ও QUIC (RFC 9000 / 9114): 0-RTT, Head-of-Line Blocking মুক্ত ও Connection Migration",
      "HTTP/3 & QUIC (RFC 9000 / 9114): 0-RTT, Multiplexing & Connection Migration",
    ),
    shortTitle: t("HTTP/3 & QUIC", "HTTP/3 & QUIC"),
    summary: t(
      "TCP-র ওপর HTTP/2 কেন ১টি প্যাকেট লসেই **সব স্ট্রিম আটকে দেয়**, কীভাবে **QUIC (UDP + TLS 1.3)** **Connection ID** দিয়ে Wi-Fi → 5G সুইচেও কানেকশন টিকিয়ে রাখে, এবং **0-RTT Replay** ঝুঁকি!",
      "Understand why HTTP/2 suffers TCP head-of-line blocking, how QUIC over UDP integrates TLS 1.3 + independent streams + Connection Migration, and why 0-RTT demands strict idempotency.",
    ),
    readMinutes: 21,
    difficulty: "Intermediate",
    prerequisites: ["net-dns-internals-dnssec-anycast"],
    whyItMatters: t(
      "মোবাইল নেটওয়ার্কে ২% প্যাকেট লস স্বাভাবিক! TCP-ভিত্তিক HTTP/2-তে মাত্র ১টি হারানো প্যাকেট সব স্ট্রিমকে পজ করে দেয় — **HTTP/3 (QUIC)** প্রতিটি স্ট্রিমকে স্বাধীন রাখে ও Wi-Fi থেকে 5G-তে গেলেও কল/ডাউনলোড ভাঙে না!",
      "On lossy mobile networks, HTTP/3 cuts tail latency dramatically via independent QUIC streams, faster handshakes, and seamless Wi-Fi ↔ cellular migration.",
    ),
    mentalModel: {
      heading: t("একক TCP পাইপ নয় — স্বাধীন লেনযুক্ত UDP হাইওয়ে (Connection ID)", "Independent Lanes Over UDP Identified by Connection ID"),
      paragraphs: [
        t(
          "**TCP Head-of-Line Blocking:** HTTP/2-তে ১০টি রিকোয়েস্ট ১টি TCP কানেকশনে চলে; ১টি প্যাকেট হারালেই কার্নেল **সব ১০টি স্ট্রিমকে** ওই ১টির জন্য আটকে রাখে! **QUIC (RFC 9000)** ট্রান্সপোর্ট লেয়ারেই স্ট্রিমগুলোকে আলাদা রাখে — অন্য ৯টি বিন্দুমাত্র থামে না!",
          "**No Transport HoL Blocking:** HTTP/2 multiplexes over one ordered TCP byte stream, stalling *every* stream on a single dropped packet. QUIC frames independent streams so loss impacts only the affected stream.",
        ),
        t(
          "**Connection Migration (Wi-Fi → 5G):** TCP চিহ্নিত হয় 4-tuple (`srcIP:port, dstIP:port`) দিয়ে → IP বদলালেই কানেকশন ডেড! QUIC ব্যবহার করে **`Connection ID` (CID)** — IP বদলালেও সেশন অটুট!",
          "**Connection Migration:** TCP dies when your client IP changes (Wi-Fi → 5G). QUIC keys sessions by a cryptographic **Connection ID**, surviving network transitions seamlessly.",
        ),
        t(
          "**0-RTT ও Replay Attack সতর্কতা:** QUIC **TLS 1.3** ভেতরেই বিল্ট-ইন রাখে (1-RTT নতুন, **0-RTT রিজিউম!**)। কিন্তু **0-RTT ডেটা Replay-এর ঝুঁকিতে থাকে** — তাই কেবল **ইডেমপোটেন্ট `GET`/রিড রিকোয়েস্টেই** 0-RTT অনুমোদন করো, পেমেন্ট `POST`-এ নয়!",
          "**0-RTT Caution:** QUIC embeds TLS 1.3 for 1-RTT cold / 0-RTT resumed handshakes — but 0-RTT early data is replayable, so restrict it strictly to safe idempotent requests!",
        ),
      ],
      analogy: t(
        "HTTP/2 হলো **এক লেনের ব্রিজ** — ১টা গাড়ি খারাপ হলে পেছনের ১০টা গাড়ি আটকে যায়! HTTP/3 হলো **১০ লেনের হাইওয়ে** — ১ লেনে সমস্যা হলেও বাকি ৯ লেন ফুল স্পিডে চলে!",
        "HTTP/2 over TCP is a single-lane bridge where one stalled car blocks everyone; HTTP/3 over QUIC gives each stream its own lane.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "কর্পোরেট ফায়ারওয়াল **UDP পোর্ট `443`** ব্লক করে রেখেছে! একজন ইউজার HTTP/3 ওয়েবসাইটে গেলে কি সাইটটা লোড ফেইল করবে নাকি স্বয়ংক্রিয়ভাবে চলবে?",
        "A corporate firewall drops all outbound **UDP port 443** traffic. Does a modern browser fail to load an HTTP/3-enabled site?",
      ),
      answer: t(
        "**চলবে!** ব্রাউজার **`Alt-Svc` / Happy Eyeballs** ব্যবহার করে সমান্তরালে দ্রুত **HTTP/2 (TCP 443)**-তে ফলব্যাক করে নেয়। (এজন্যই সার্ভার অপারেটররা TCP 443 কখনোই বন্ধ করে না!)।",
        "**It still loads cleanly!** Browsers fall back automatically to **HTTP/2 over TCP 443** via `Alt-Svc`/racing — so always keep TCP 443 open alongside UDP 443!",
      ),
    },
    visualizerId: "auth-trace-flow",
    visualizerIntro: t(
      "১-RTT/০-RTT হ্যান্ডশেক ও ট্রেস-ফ্লোর ধারণা মিলিয়ে HTTP/3 দ্রুত স্টার্টআপ বুঝে নাও।",
      "Trace reduced round trips integrating transport and TLS 1.3 into one handshake.",
    ),
    codeExample: {
      title: t("Checking HTTP/3 Support & Alt-Svc — C / Rust / C#", "HTTP/3 Verification — C / Rust / C#"),
      description: t("সার্ভারে `Alt-Svc: h3=\":443\"` ও `0-RTT` রিড-অনলি নীতি যাচাইয়ের উদাহরণ।", "Inspect `Alt-Svc` advertisement and safe 0-RTT handling."),
      c: {
        code: `// CLI test: curl -I --http3-only https://cloudflare.com
#include <stdio.h>
int main(void) {
    puts("Alt-Svc: h3=\\":443\\"; ma=86400");
    puts("Note: reject 0-RTT early data on non-idempotent POST/DELETE!");
    return 0;
}`,
        note: t("কর্পোরেট ফায়ারওয়ালে UDP 443 ব্লক থাকলে TCP 443 फलব্যাক নিশ্চিত রাখো।", "Always serve TCP 443 fallback alongside UDP 443."),
        runCmd: "gcc h3_note.c -o h3_note && ./h3_note",
      },
      rust: {
        code: `fn allow_early_data(method: &str) -> bool {
    matches!(method, "GET" | "HEAD" | "OPTIONS") // safe against 0-RTT replay!
}
fn main() { println!("GET={} POST={}", allow_early_data("GET"), allow_early_data("POST")); }`,
        note: t("Rust `quinn` ও `h3` ক্রেট পিওর-Rust QUIC + HTTP/3 দেয়।", "Only admit safe idempotent methods on 0-RTT early data."),
        runCmd: "rustc h3_note.rs && ./h3_note",
      },
      csharp: {
        code: `bool AllowEarlyData(string method) => method is "GET" or "HEAD" or "OPTIONS";
Console.WriteLine($"GET={AllowEarlyData("GET")} POST={AllowEarlyData("POST")}");`,
        note: t(".NET 8/9/10 Kestrel `HttpProtocols.Http1AndHttp2AndHttp3` দিয়ে নেটিভ HTTP/3 সাপোর্ট করে (libmsquic)।", "Kestrel supports native HTTP/3 over `libmsquic`."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("QUIC = UDP + TLS 1.3 + CID", "Modern Transport Stack"), detail: t("স্বাধীন স্ট্রিম → লসি নেটওয়ার্কে হেড-অব-লাইন ব্লকিং নেই।", "Eliminates TCP transport-layer HoL blocking.") },
      { title: t("0-RTT শুধু Read-এ", "Replay Protection"), detail: t("`POST`/পেমেন্টে `0-RTT` চালু করলে অ্যাটাকার প্যাকেট রিপ্লে করে ডাবল চার্জ ঘটাতে পারে!", "Never allow state-changing writes inside 0-RTT early data.") },
      { title: t("UDP 443 + TCP 443 দুটোই খোলা রাখো", "Graceful Fallback"), detail: t("প্রায় ৫–১০% নেটওয়ার্কে এখনো UDP 443 ব্লক বা থ্রটল করা থাকে।", "Keep HTTP/2 fallback active for strict corporate firewalls.") },
    ],
    tradeoffColumns: ["Protocol", "Transport / Loss", "Network Switch"],
    tradeoffs: [
      { label: t("HTTP/2 (RFC 9113)", "HTTP/2"), c: t("TCP + TLS 1.3 (HoL on loss!)", "TCP"), rust: t("Single-stream stall on 1% loss", "2–3 RTT"), csharp: t("Breaks on Wi-Fi → 5G", "4-tuple bound") },
      { label: t("HTTP/3 (RFC 9114)", "HTTP/3"), c: t("QUIC/UDP + TLS 1.3", "Independent"), rust: t("Smooth on mobile loss", "1-RTT / 0-RTT"), csharp: t("Survives IP change via CID", "Connection ID") },
    ],
    quiz: [
      { id: "net-h3-q1", question: t("HTTP/2-তে `1%` প্যাকেট লস হলেও সবগুলো মাল্টিপ্লেক্সড স্ট্রিম একসাথে ধীর হয়ে যায় কেন?", "Why does a single lost packet stall every multiplexed stream in HTTP/2?"), options: [t("নিচের **TCP লেয়ার** সব স্ট্রিমকে ১টি অর্ডার্ড বাইট-স্ট্রিম হিসেবে ধরে (**TCP Head-of-Line Blocking**!)", "Underlying **TCP** enforces global strict byte ordering across all streams!"), t("TLS 1.3 সব ডেটা মুছে দেয়", "TLS drops streams"), t("JSON পার্সার ব্লক হয়", "JSON bug")], correctIndex: 0, explanation: t("QUIC স্ট্রিমগুলোকে ট্রান্সপোর্ট লেয়ারেই আলাদা রাখে।", "QUIC moves ordering per-stream rather than per-connection.") },
      { id: "net-h3-q2", question: t("Wi-Fi থেকে 5G-তে গেলে ক্লায়েন্টের IP বদলে যাওয়ার পরও **HTTP/3** কানেকশন ভাঙে না কেন?", "How does HTTP/3 survive client IP changes when switching Wi-Fi → 5G?"), options: [t("QUIC 4-tuple-এর বদলে ক্রিপ্টোগ্রাফিক **`Connection ID`** দিয়ে সেশন চেনে!", "QUIC identifies sessions with a **`Connection ID`**, not the IP/port 4-tuple!"), t("IPv4 কখনো বদলায় না", "Static IP"), t("সার্ভার রিবুট হয়", "Server reboots")], correctIndex: 0, explanation: t("এটাই QUIC-এর **Connection Migration** সুপারপাওয়ার।", "Connection migration preserves active downloads/calls.") },
      { id: "net-h3-q3", question: t("`0-RTT` Early Data চালু থাকা সার্ভারে কোন HTTP মেথডটি `0-RTT`-তে **কখনোই** গ্রহণ করা উচিত নয়?", "Which HTTP method must be rejected (`425 Too Early`) on 0-RTT early data?"), options: [t("Non-idempotent **`POST` / পেমেন্ট / ট্রান্সফার** (Replay Attack ঝুঁকি!)", "Non-idempotent **`POST` / payment writes** (replayable!)"), t("পাবলিক `GET`", "Public `GET`"), t("`HEAD`", "`HEAD`")], correctIndex: 0, explanation: t("অ্যাটাকার 0-RTT প্যাকেট ধরে পুনরায় পাঠাতে পারে — **`425 Too Early`** রিটার্ন করো।", "Respond with `425 Too Early` on unsafe 0-RTT methods.") },
      { id: "net-h3-q4", question: t("কেন HTTP/3 **UDP**-র ওপর তৈরি করা হয়েছে (নতুন কোনো TCP প্রোটোকল নম্বরের বদলে)?", "Why was QUIC built on top of **UDP** instead of a brand-new IP protocol?"), options: [t("মাঝের পুরোনো রাউটার/NAT/ফায়ারওয়াল (**middleboxes**) অজানা IP প্রোটোকল ড্রপ করে — UDP সবখানেই চলে!", "Legacy routers/middleboxes drop unknown IP protocols, whereas UDP traverses reliably!"), t("UDP-তে কোনো লস হয় না", "Zero loss"), t("UDP স্লো বলে", "Slower")], correctIndex: 0, explanation: t("একে **Protocol Ossification** অতিক্রম করা বলা হয়।", "UDP enables rapid user-space innovation across ossified networks.") },
      { id: "net-h3-q5", question: t("সার্ভারে HTTP/3 চালু করার পর **TCP 443** বন্ধ করে দিলে কী হবে?", "Disabling TCP port 443 after enabling HTTP/3 (UDP 443) causes:"), options: [t("কর্পোরেট ও পাবলিক Wi-Fi-তে (যেখানে UDP 443 ব্লক) সাইট **সম্পূর্ণ ডাউন** দেখাবে!", "Complete outage for users behind firewalls blocking UDP 443!"), t("সবাই ২× দ্রুত সাইট দেখবে", "2x faster for all"), t("কিছুই হবে না", "No impact")], correctIndex: 0, explanation: t("সবসময় TCP 443 (HTTP/1.1 + HTTP/2) ফলব্যাক চালু রাখো।", "Always retain TCP 443 fallback.") },
    ],
    furtherReading: [REF_RFC_QUIC, REF_RFC_HTTP3, REF_CLOUDFLARE_H3],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি কী-কনসেপ্ট:", "Core concepts:"), terms: [{ term: "HoL Blocking", meaning: t("একটি হারানো প্যাকেট অন্য স্বাধীন স্ট্রিমগুলোকেও আটকে দেওয়া।", "One dropped packet delaying unrelated queued streams.") }, { term: "Connection ID", meaning: t("IP/পোর্ট বদলালেও QUIC সেশন চেনার ইউনিক আইডি।", "Network-path-independent session token.") }, { term: "425 Too Early", meaning: t("রিপ্লে-ঝুঁকিপূর্ণ 0-RTT রিকোয়েস্টকে নিরাপদে 1-RTT-এ পাঠানোর HTTP কোড।", "Status asking client to retry outside 0-RTT.") }] },
      naiveExample: { heading: t("ভুল: সব `POST`-এ `0-RTT` গ্রহণ!", "Naive: Accepting Non-Idempotent Writes in 0-RTT"), intro: t("অ্যাটাকার একটি 0-RTT `POST /transfer` প্যাকেট কপি করে পুনরায় পাঠালেই ডাবল ট্রান্সফার!", "Replayable early data silently duplicates state changes."), lang: "c", code: `/* BAD: allowing 0-RTT on POST /api/transfer without 425 Too Early */`, output: `Replay attack duplicates money transfer!`, whyItFailed: [t("অ-ইডেমপোটেন্ট মেথডে `425 Too Early` রিটার্ন করো।", "Reject unsafe 0-RTT writes with 425.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: Alt-Svc Header", "Step 1: Upgrade Gracefully"), explain: t("TCP রেসপন্সে `Alt-Svc: h3=\":443\"; ma=86400` পাঠিয়ে ব্রাউজারকে QUIC-এ উন্নীত করো।", "Advertise HTTP/3 without dropping TCP fallback."), lang: "c", code: `/* Alt-Svc: h3=":443"; ma=86400 */`, output: `Browser upgrades seamlessly on subsequent requests`, breakdown: [t("আর DNS-এ RFC 9460 `HTTPS` রেকর্ড থাকলে প্রথম রিকোয়েস্টই HTTP/3!", "RFC 9460 skips the TCP bootstrap entirely.")] }],
      traps: [
        { title: t("Trap 1: Closing TCP 443", "Firewall Blackout"), severity: "crash", lang: "c", incorrectCode: `/* ufw deny 443/tcp  # HTTP/3 only! */`, errorOutput: `Corporate & hotel Wi-Fi users cannot reach site at all!`, correctCode: `/* ufw allow 443/tcp && ufw allow 443/udp */`, explanation: t("UDP 443 অনেক নেটওয়ার্কে ব্লক থাকে।", "Keep TCP + UDP 443 open together.") },
        { title: t("Trap 2: 0-RTT Replay Vulnerability", "Duplicate POST"), severity: "security", lang: "rust", incorrectCode: `// Accepting POST/DELETE inside TLS 1.3 early_data`, errorOutput: `On-path attacker replays 0-RTT packet -> double charge!`, correctCode: `// Return 425 Too Early on non-idempotent early_data`, explanation: t("শুধু নিরাপদ রিড মেথড 0-RTT-তে ঢুকতে দাও।", "Restrict early data strictly to idempotent reads.") },
        { title: t("Trap 3: UDP Buffer Limits on Linux", "Dropped QUIC Bursts"), severity: "perf", lang: "c", incorrectCode: `/* Default small net.core.rmem_max=212992 on high-PPS QUIC edge */`, errorOutput: `High packet drops & throttled HTTP/3 throughput!`, correctCode: `/* sysctl -w net.core.rmem_max=7500000 net.core.wmem_max=7500000 */`, explanation: t("QUIC ইউজার-স্পেস ইঞ্জিনের জন্য বড় UDP রিসিভ/সেন্ড বাফার দরকার।", "Tune Linux UDP buffers for high-throughput QUIC.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("আরও গভীরে:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** HTTP/2 বনাম HTTP/3 মূল পার্থক্য? **Senior:** ডেটাসেন্টারের ভেতরের (`0.1 ms` লস-মুক্ত) মাইক্রোসার্ভিস কমিউনিকেশনে TCP/gRPC এখনো HTTP/3-এর চেয়ে অনেক সময় ভালো কেন (kernel offload vs user-space QUIC CPU)? **Staff+:** High-PPS QUIC সার্ভারে Amplification Attack ঠেকাতে **Retry Packet Address Validation** কীভাবে কাজ করে?", "**Senior:** Inside zero-loss data centers, TCP hardware offloads often outperform user-space QUIC CPU overhead.") }], checklist: [t("TCP 443 ফলব্যাক চালু।", "TCP fallback active."), t("0-RTT শুধু idempotent মেথডে।", "0-RTT replay guarded.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Test Live HTTP/3 & Alt-Svc", "Mini Challenge: Header Inspection"), prompt: t("`curl -I` দিয়ে একটি Cloudflare-backed সাইটের `Alt-Svc` হেডার চেক করে দেখো কোন HTTP ভার্সন ও `ma` TTL আসছে।", "Inspect `Alt-Svc` headers and confirm TCP fallback behavior."), hint: t("`curl -sI https://www.cloudflare.com | grep -i alt-svc`", "Look for `h3=\":443\"`."), lang: "c", sampleSolution: `// alt-svc: h3=":443"; ma=86400`, variationTwists: [{ title: t("Compare Lossy Network", "Simulate 2% Loss"), prompt: t("ব্রাউজার DevTools Network throttling-এ Slow 3G দিয়ে H2 বনাম H3 পিক ল্যাটেন্সি ভাবো।", "Compare multiplexing stalls under packet loss.") }, { title: t("425 Middleware", "Guard 0-RTT"), prompt: t("কোন হেডার বা ফ্ল্যাগ দেখে তোমার API `425 Too Early` ফিরাবে তা স্কেচ করো।", "Design a safe early-data guard.") }] },
      nextBridge: { text: t("এবার দেখো প্রোডাকশনে প্যাকেট ড্রপ, MTU ব্ল্যাক-হোল ও TLS ফেইলিউর ধরার আসল অস্ত্র: **`tcpdump`, `Wireshark`, `ss` ও `dig`**!", "Next: real-world packet troubleshooting with `tcpdump`, `Wireshark`, `ss`, and MTU black-hole diagnostics!"), nextSlug: "net-troubleshooting-tcpdump-wireshark", nextTitle: t("tcpdump & Wireshark Triage", "tcpdump & Wireshark Triage") },
    },
  },

  // 3. Network Troubleshooting: tcpdump, Wireshark & MTU
  {
    slug: "net-troubleshooting-tcpdump-wireshark",
    stageId: 3,
    order: 312,
    codeMode: "tri-lang",
    title: t(
      "নেটওয়ার্ক ট্রাবলশুটিং: `tcpdump`, `Wireshark`, `ss`, `RST`/`Retransmission` ও PMTU Black Hole",
      "Network Troubleshooting: tcpdump, Wireshark, ss & PMTU Black Holes",
    ),
    shortTitle: t("tcpdump & Wireshark Triage", "tcpdump & Wireshark Triage"),
    summary: t(
      "‘নেটওয়ার্ক স্লো’ বললেই অনুমান নয় — **`tcpdump -nn -i any`** ক্যাপচার, **Wireshark** ফিল্টার, **`TCP RST` বনাম `Timeout`**, এবং ভয়ঙ্কর **MTU / PMTU Black Hole** (ছোট `ping` চলে কিন্তু বড় HTTPS ঝুলে থাকে!) ধরার কৌশল।",
      "Stop guessing about 'slow networks': capture cleanly with `tcpdump`, read `Wireshark` retransmissions & `RST` vs `DROP`, inspect sockets via `ss`, and diagnose PMTU black holes.",
    ),
    readMinutes: 22,
    difficulty: "Intermediate",
    prerequisites: ["net-http3-quic-migration"],
    whyItMatters: t(
      "প্রোডাকশনে যখন ‘curl কাজ করে কিন্তু ৫ MB আপলোড হ্যাং হয়’ — কোনো লগেই এরর থাকে না! **`tcpdump` + `Wireshark`** দিয়ে সরাসরি তারের ওপর থাকা প্যাকেট পড়তে পারাই সিনিয়র/স্টাফ ইঞ্জিনিয়ারের সুপারপাওয়ার!",
      "Packet captures never lie. When application logs show nothing, `tcpdump` and `Wireshark` immediately separate firewall drops, crashed listeners, retransmissions, and MTU black holes.",
    ),
    mentalModel: {
      heading: t("তারের ওপরের সত্য: `RST` ≠ `Silent Drop` ≠ `Retransmission`", "Read the Wire: RST vs Silence vs Retransmit"),
      paragraphs: [
        t(
          "**`TCP RST` (সাথে সাথে Connection Refused) বনাম Silent Timeout:** **`RST`** মানে প্যাকেট সার্ভারে পৌঁছেছে কিন্তু ওই পোর্টে কোনো প্রসেস লিসেন করছে না (বা ফায়ারওয়াল reject করেছে)। আর **কোনো উত্তর না এসে ৩০s টাইমআউট** মানে **ফায়ারওয়াল `DROP`** বা রাউটিং ব্ল্যাক-হোল!",
          "**RST vs Timeout:** An immediate `RST` proves reachability to a closed port (or active reject). Pure silence until timeout points to a firewall `DROP` or routing black hole!",
        ),
        t(
          "**`tcpdump -nn -i any -s 0 -w cap.pcap`:** `-nn` দিলে DNS রিভার্স লুকআপে ক্যাপচার আটকায় না! `-w` দিয়ে `.pcap` সেভ করে ল্যাপটপের **Wireshark**-এ খোলো (`tcp.analysis.retransmission`)!",
          "**Clean Captures:** Always pass `-nn` to prevent slow DNS lookups while capturing, and `-w file.pcap` to inspect richly inside Wireshark (`tcp.analysis.flags`).",
        ),
        t(
          "**PMTU Black Hole:** ছোট প্যাকেট (TCP handshake, `ping`) সুন্দর চলে, কিন্তু বড় **TLS Certificate / HTTP POST (`1500B`)** ঝুলে থাকে! কারণ VPN/টানেলের MTU `1400B`, আর ফায়ারওয়াল **ICMP Fragmentation Needed** ব্লক করে রেখেছে!",
          "**PMTU Black Hole:** Small packets (`SYN`, tiny `ping`) succeed while larger HTTPS/upload frames stall because an intermediate tunnel has lower MTU and ICMP Type 3 Code 4 is dropped!",
        ),
      ],
      analogy: t(
        "`TCP RST` হলো **‘দরজা খুলে বলল ভুল বাসা!’**, Silent Timeout হলো **‘কেউ দরজাই খুলল না!’**, আর **PMTU Black Hole** হলো **‘সাইকেল ঢুকতে পারে কিন্তু বড় ট্রাক নিচু ব্রিজে আটকে গেছে!’**",
        "RST = 'wrong door' reply; Timeout = nobody answered; PMTU black hole = bicycles fit through a low bridge while trucks silently wedge.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি ক্লায়েন্ট VPN দিয়ে কানেক্ট হয়ে API-তে **`ping` ও `TCP 3-Way Handshake`** সফলভাবে করছে, কিন্তু **`TLS ClientHello` / বড় JSON POST** করার সাথে সাথেই কানেকশন **হ্যাং** হয়ে যাচ্ছে! আসল কারণ কী?",
        "Over VPN, `ping` and TCP handshake succeed instantly, yet `TLS` / large JSON uploads hang silently every time. What is the classic culprit?",
      ),
      answer: t(
        "**PMTU Black Hole!** TCP `SYN/ACK` মাত্র ৬০ বাইট হওয়ায় VPN টানেল পেরোয়, কিন্তু ১৪০০+ বাইটের বড় প্যাকেট (`DF=1`) ড্রপ হয়ে যায় ও ICMP ‘Fragmentation Needed’ ব্লক থাকে! ফিক্স: **`ping -M do -s 1400`** দিয়ে MTU চেক ও **TCP MSS Clamping** চালু করো!",
        "**PMTU Black Hole!** Tiny handshake packets traverse the VPN, while `DF=1` 1500B frames silently drop because ICMP Type 3 Code 4 is blocked. Confirm with `ping -M do -s 1400` and enable **TCP MSS Clamping**!",
      ),
    },
    visualizerId: "k8s-rollout-probes",
    visualizerIntro: t(
      "প্রোডাকশন সার্ভিসে প্রোব ফেইলিউর ও ট্রাফিক ড্রেনের সাথে নেটওয়ার্ক ল্যাটেন্সি/ড্রপ কীভাবে মেলানো হয় দেখে নাও।",
      "Connect health-probe failures directly back to wire-level drops or closed ports.",
    ),
    codeExample: {
      title: t("Essential `tcpdump`, `ss` & Wireshark Filters — C / Rust / C#", "Wire-Level Diagnostics Cheatsheet — C / Rust / C#"),
      description: t("দ্রুত রুট-কজ ধরার কমান্ড এবং সকেট রিসিট/পোর্ট স্টেট চেক।", "Core packet capture filters and clean `TCP_NODELAY`/keepalive awareness."),
      c: {
        code: `/* Essential Linux network triage commands:
 * 1) ss -tulpn                         # who is listening on which port?
 * 2) tcpdump -nn -i any port 443 -c 50 # raw packets, zero DNS slowdown
 * 3) tcpdump -nn -w out.pcap host 10.0.1.5 and port 5432
 * 4) ping -M do -s 1472 8.8.8.8        # test 1500B MTU without fragment
 * 5) Wireshark filter: tcp.analysis.retransmission || tcp.flags.reset == 1 */
#include <stdio.h>
int main(void) { puts("Always pass -nn to tcpdump in outages!"); return 0; }`,
        note: t("প্রোডাকশনে `-c 200` বা সাইজ লিমিট ছাড়া `tcpdump` চালালে ডিস্ক ভরে যেতে পারে!", "Bound capture size (`-c` / `-C`) on busy servers so pcaps don't fill the disk."),
        runCmd: "gcc net_triage.c -o net_triage && ./net_triage",
      },
      rust: {
        code: `fn classify_error(err: &str) -> &'static str {
    if err.contains("refused") { "Closed port / immediate TCP RST" }
    else if err.contains("timed out") { "Firewall DROP or routing black hole" }
    else { "Inspect pcap in Wireshark" }
}
fn main() { println!("{}", classify_error("Connection refused")); }`,
        note: t("Connection Refused আর Timeout কখনোই একই ফিক্স চায় না — শুরুতেই আলাদা করো!", "Separate RST vs silent drop in the first 30 seconds of triage."),
        runCmd: "rustc net_triage.rs && ./net_triage",
      },
      csharp: {
        code: `string Classify(string err) => err.Contains("refused", StringComparison.OrdinalIgnoreCase)
    ? "TCP RST — check service/port binding"
    : "Silent DROP — check firewall/Security Group/routing/MTU";
Console.WriteLine(Classify("Connection timed out"));`,
        note: t("সার্ভিস শুধু `127.0.0.1`-এ বাইন্ড থাকলে Docker/অন্য হোস্ট থেকে `RST` আসে — `0.0.0.0` চেক করো!", "Listening strictly on `127.0.0.1` rejects external traffic immediately."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("`RST` বনাম `Timeout`", "First 30-Second Split"), detail: t("`RST` = পোর্ট বন্ধ/সার্ভিস ডাউন; `Timeout` = ফায়ারওয়াল ড্রপ/রাউটিং ভুল।", "Saves hours chasing the wrong layer.") },
      { title: t("`tcpdump -nn -w cap.pcap`", "Capture Cleanly"), detail: t("সর্বদা `-nn` ও `-c`/`-C` লিমিট দিয়ে ক্যাপচার করে Wireshark-এ খোলো।", "Avoid DNS hangs and disk exhaustion during incidents.") },
      { title: t("PMTU Black Hole", "Low-Bridge Mystery"), detail: t("ছোট `ping` পাস কিন্তু বড় HTTPS হ্যাং হলেই `ping -M do -s 1400` দিয়ে MTU টেস্ট করো।", "Enable TCP MSS clamping on VPN/overlay links.") },
    ],
    tradeoffColumns: ["Symptom", "Wire Signal", "Fix"],
    tradeoffs: [
      { label: t("Connection Refused", "Refused"), c: t("Immediate TCP RST", "RST"), rust: t("Closed port / 127.0.0.1 bind", "Process"), csharp: t("Check `ss -tulpn`", "Restart/rebind") },
      { label: t("Hang then Timeout", "Timeout"), c: t("Repeated SYN, 0 replies", "Silence"), rust: t("Firewall DROP / SG / route", "Network"), csharp: t("Check SG/NACLs/firewall", "Allow path") },
    ],
    quiz: [
      { id: "net-td-q1", question: t("`curl https://api:8443` সাথে সাথে `Connection refused` দিল বনাম ৩০ সেকেন্ড পর `Timed out` দিল — পার্থক্য কী?", "Immediate `Connection refused` vs 30-second `Connection timed out`: what differs on the wire?"), options: [t("`refused` = **`TCP RST`** (হোস্টে পৌঁছেছে, পোর্ট বন্ধ); `timeout` = **Silent DROP** (ফায়ারওয়াল/রাউট!)", "`refused` = immediate **`TCP RST`**; `timeout` = silent firewall **`DROP`** / bad route!"), t("দুটোই একই DNS এরর", "Same DNS error"), t("শুধু ক্লায়েন্ট ব্রাউজার বাগ", "Browser bug")], correctIndex: 0, explanation: t("প্রথম ৩০ সেকেন্ডেই জানা যায় অ্যাপ চেক করবে নাকি ফায়ারওয়াল!", "Immediately narrows app vs network ownership.") },
      { id: "net-td-q2", question: t("আউটেজের সময় `tcpdump -i any port 443`-এর সাথে **`-nn`** ফ্ল্যাগ দেওয়া জরুরি কেন?", "Why always pass `-nn` to `tcpdump` during production triage?"), options: [t("DNS ও সার্ভিস-নাম লুকআপ বন্ধ রাখে যাতে `tcpdump` ধীর না হয় ও অতিরিক্ত DNS ট্রাফিক না তৈরি করে!", "Disables slow reverse DNS/port lookups that stall capture and pollute traffic!"), t("TLS ডিক্রিপ্ট করে দেয়", "Decrypts TLS"), t("ফাইল ছোট করে দেয়", "Compresses pcap")], correctIndex: 0, explanation: t("IP ও পোর্ট সংখ্যা সরাসরি দেখলেই ক্যাপচার হালকা ও নির্ভুল থাকে।", "Numeric output prevents capture-induced latency.") },
      { id: "net-td-q3", question: t("VPN-এ ছোট `ping` ও TCP handshake চলে, কিন্তু বড় HTTPS রেসপন্স/আপলোড ঝুলে থাকে — কোন টেস্ট করবে?", "Ping and handshake work over VPN, but large HTTPS transfers hang. Best test?"), options: [t("`ping -M do -s 1400 <host>` দিয়ে **PMTU Black Hole / MTU mismatch** চেক!", "Test unfragmented size with `ping -M do -s 1400 <host>` (PMTU black hole)!"), t("RAM আপগ্রেড", "Upgrade RAM"), t("CPU ক্লক বাড়ানো", "Overclock CPU")], correctIndex: 0, explanation: t("VPN ওভারহেডের কারণে বড় প্যাকেট ড্রপ হয় ও ICMP ব্লক থাকায় TCP তা জানতে পারে না।", "Fix with proper MTU or TCP MSS clamping.") },
      { id: "net-td-q4", question: t("Wireshark-এ কোন ডিসপ্লে ফিল্টারটি হারানো প্যাকেট ও রিট্রান্সমিশন এক নিমেষে দেখাবে?", "Which Wireshark display filter surfaces packet loss and retransmissions immediately?"), options: [t("`tcp.analysis.retransmission` (অথবা `tcp.analysis.flags`)", "`tcp.analysis.retransmission`"), t("`http.host == \"*\"`", "`http.host == \"*\"`"), t("`dns.id == 0`", "`dns.id == 0`")], correctIndex: 0, explanation: t("বারবার রিট্রান্সমিশন মানেই নেটওয়ার্ক কনজেশন বা ফিজিক্যাল লস।", "Instantly highlights congested or lossy hops.") },
      { id: "net-td-q5", question: t("একটি সার্ভার কন্টেইনারের ভেতর `curl localhost:8080` কাজ করে, কিন্তু বাইরে থেকে **`Connection refused`** আসে — প্রথম কোন কমান্ড চালাবে?", "Container works via `localhost:8080` internally, refuses external traffic. First check?"), options: [t("`ss -tulpn` — দেখো প্রসেসটি `127.0.0.1:8080`-এ নাকি `0.0.0.0:8080`-এ লিসেন করছে!", "`ss -tulpn` to confirm binding to `0.0.0.0:8080`, not `127.0.0.1:8080`!"), t("`rm -rf /tmp/*`", "Clear `/tmp`"), t("পাসওয়ার্ড রিসেট", "Reset password")], correctIndex: 0, explanation: t("লুপব্যাক অ্যাড্রেসে বাইন্ড থাকলে বাইরের কোনো প্যাকেট রিসিভ হয় না।", "Always bind containerized listeners to `0.0.0.0` (or `[::]`).") },
    ],
    furtherReading: [REF_RFC_QUIC, REF_CLOUDFLARE_H3],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি কী-কনসেপ্ট:", "Core concepts:"), terms: [{ term: "TCP RST", meaning: t("কানেকশন তাৎক্ষণিকভাবে বন্ধ/প্রত্যাখ্যান করার TCP ফ্ল্যাগ।", "Flag signaling immediate abort or closed port.") }, { term: "MTU", meaning: t("Maximum Transmission Unit — এক ফ্রেমে সর্বোচ্চ যত বাইট যেতে পারে (সাধারণত 1500B)।", "Largest IP packet traversable without fragmentation.") }, { term: "pcap", meaning: t("Wireshark ও `tcpdump`-এর স্ট্যান্ডার্ড প্যাকেট ক্যাপচার ফাইল ফরম্যাট।", "Standard binary packet-capture format.") }] },
      naiveExample: { heading: t("ভুল: আনবাউন্ডেড `tcpdump` ও অনুমানে ফায়ারওয়াল দোষ দেওয়া", "Naive: Guessing Layer 7 vs Running Unbounded `tcpdump`"), intro: t("লিমিট ছাড়া `tcpdump -w all.pcap` চালালে ১০ মিনিটে প্রোডাকশন ডিস্ক ১০০% ভরে পুরো DB ক্র্যাশ করতে পারে!", "Unbounded captures on gigabit links quickly exhaust root disk."), lang: "c", code: `/* BAD: tcpdump -i eth0 -w /tmp/huge.pcap  (no -c / -C limit!) */`, output: `Disk 100% full -> PostgreSQL crashes during incident!`, whyItFailed: [t("সর্বদা `-nn -c 500` অথবা `-C 50 -W 3` (rotate) দাও।", "Always cap packet count or rotate file size.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: 3-Step Outage Funnel", "Step 1: DNS → L4 → L7"), explain: t("সবসময় নিচ থেকে যাও: `dig` (DNS ঠিক?) → `ss` / `nc -zv` (L4 পোর্ট খোলা?) → `curl -v` (TLS/HTTP ঠিক?)।", "Isolate layers strictly bottom-up in under 2 minutes."), lang: "c", code: `/* dig host -> nc -zv host 443 -> curl -vv https://host */`, output: `Exact failing layer isolated quickly`, breakdown: [t("এতে টিমের অযথা ব্লেম-গেম বন্ধ হয়।", "Stops random guessing across app vs infra teams.")] }],
      traps: [
        { title: t("Trap 1: Binding to `127.0.0.1` in Docker", "External Connection Refused"), severity: "crash", lang: "c", incorrectCode: `/* app listens on 127.0.0.1:8080 inside container */`, errorOutput: `curl from host/LB gets immediate Connection Refused (RST)!`, correctCode: `/* listen on 0.0.0.0:8080 inside container */`, explanation: t("পোর্ট ফরওয়ার্ডিং কাজ করতে `0.0.0.0` বাইন্ডিং জরুরি।", "Bind to all interfaces inside containers.") },
        { title: t("Trap 2: Omitting `-nn` in `tcpdump`", "Stalled Capture & DNS Flood"), severity: "perf", lang: "c", incorrectCode: `/* tcpdump -i any port 53 */`, errorOutput: `Captures self-generated DNS lookups recursively!`, correctCode: `/* tcpdump -nn -i any port 53 -c 100 */`, explanation: t("`-nn` সবসময় আবশ্যক।", "Always disable name resolution during live capture.") },
        { title: t("Trap 3: Ignoring MTU Over Overlay/VPN", "Silent Large-Payload Hang"), severity: "perf", lang: "c", incorrectCode: `/* GRE/WireGuard tunnel passing 1500B DF=1 with ICMP blocked */`, errorOutput: `Small requests pass, all >1400B uploads hang until timeout!`, correctCode: `/* Enable TCP MSS clamping or lower tunnel MTU to 1400 */`, explanation: t("ICMP Type 3 Code 4 ব্লক করা থাকলে PMTU ডিসকভারি ভেঙে যায়।", "Allow ICMP frag-needed or clamp MSS at tunnel gateway.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("আরও গভীরে:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** `ss -s` দিয়ে কী দেখবে? **Senior:** হাজারো `TIME_WAIT` সকেট কখন স্বাভাবিক আর কখন **ephemeral port exhaustion** (`32768–60999`) ঘটায়? **Staff+:** TLS 1.3 এনক্রিপ্টেড ট্রাফিক প্রোডাকশনে `tcpdump` দিয়ে ডিব্যাগ করতে **eBPF (`uprobe`)** বা `SSLKEYLOGFILE` (কেবল staging!) কীভাবে ব্যবহার করবে?", "**Staff+:** Never enable `SSLKEYLOGFILE` globally in prod; prefer narrowly scoped eBPF uprobes or staging captures.") }], checklist: [t("`tcpdump -nn -c` সীমাবদ্ধ ক্যাপচার।", "Numeric + bounded captures."), t("`RST` বনাম `Timeout` বনাম MTU আলাদা করা।", "Checked layer bottom-up.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Run `ss` & `ping -M do` Audit", "Mini Challenge: Live Socket & MTU Check"), prompt: t("তোমার মেশিনে `ss -tulpn` (বা Windows-এ `netstat -ano`) চালিয়ে কোন প্রসেস কোন পোর্টে লিসেন করছে তালিকা করো।", "List active listening sockets and verify loopback vs wildcard bindings."), hint: t("Linux: `ss -tulpn` | Windows: `netstat -ano`", "Inspect local address column (`127.0.0.1` vs `0.0.0.0`)."), lang: "c", sampleSolution: `// Check 0.0.0.0 vs 127.0.0.1 bindings + active ESTAB counts`, variationTwists: [{ title: t("Test Closed Port", "Observe RST"), prompt: t("বন্ধ পোর্টে `curl -v http://localhost:59999` চালিয়ে এরর মেসেজ পড়ো।", "Verify immediate refusal.") }, { title: t("Capture 20 Pkts", "Bounded Pcap"), prompt: t("`tcpdump -nn -c 20` দিয়ে একটি ছোট ক্যাপচার পড়ে সোর্স/ডেস্টিনেশন IP ম্যাপ করো।", "Read source/dest flags from a tiny capture.") }] },
      nextBridge: { text: t("Networking কোর্সের সবগুলো কোর ও অ্যাডভান্সড লেসন সম্পন্ন! এবার **Cybersecurity & AI Security** বা **DevOps & Kubernetes**-এ যাও।", "You have completed the Networking track! Continue into Cybersecurity (`STRIDE`) or DevOps (`GitHub Actions`)."), nextSlug: "zero-trust-iam-firewall", nextTitle: t("Zero Trust, IAM & Firewall", "Zero Trust, IAM & Firewall") },
    },
  },
];
