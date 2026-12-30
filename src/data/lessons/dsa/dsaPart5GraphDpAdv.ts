import type { BiText, LessonData, ReadingRef } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

const REF_CP_FLOYD: ReadingRef = {
  title: "Floyd-Warshall Algorithm — CP-Algorithms",
  author: "CP-Algorithms",
  section: t("All-Pairs Shortest Paths & Negative Cycles", "All-Pairs Shortest Paths & Negative Cycles"),
  isFree: true,
  url: "https://cp-algorithms.com/graph/all-pair-shortest-path-floyd-warshall.html",
};

const REF_CP_BIPARTITE: ReadingRef = {
  title: "Bipartite Graph Check — CP-Algorithms",
  author: "CP-Algorithms",
  section: t("2-Coloring & Odd Cycle Detection", "2-Coloring & Odd Cycle Detection"),
  isFree: true,
  url: "https://cp-algorithms.com/graph/bipartite-check.html",
};

const REF_CP_BRIDGES: ReadingRef = {
  title: "Finding Bridges in O(N+M) — CP-Algorithms",
  author: "CP-Algorithms",
  section: t("DFS Discovery Time & Low-Link Values", "DFS Discovery Time & Low-Link Values"),
  isFree: true,
  url: "https://cp-algorithms.com/graph/bridge-searching.html",
};

const REF_CP_SCC: ReadingRef = {
  title: "Strongly Connected Components — CP-Algorithms",
  author: "CP-Algorithms",
  section: t("SCC & Condensation DAG", "SCC & Condensation DAG"),
  isFree: true,
  url: "https://cp-algorithms.com/graph/strongly-connected-components.html",
};

const REF_CP_SUBMASK: ReadingRef = {
  title: "Submask Enumeration — CP-Algorithms",
  author: "CP-Algorithms",
  section: t("O(3^n) Bitmask DP Transitions", "O(3^n) Bitmask DP Transitions"),
  isFree: true,
  url: "https://cp-algorithms.com/algebra/submask-enumeration.html",
};

const REF_USACO_DIGIT: ReadingRef = {
  title: "Digit DP — USACO Guide",
  author: "USACO Guide",
  section: t("Tight Flag & Leading Zero Transitions", "Tight Flag & Leading Zero Transitions"),
  isFree: true,
  url: "https://usaco.guide/gold/digit-dp",
};

const REF_CP_Z: ReadingRef = {
  title: "Z-Function — CP-Algorithms",
  author: "CP-Algorithms",
  section: t("O(n + m) Linear Pattern Matching", "O(n + m) Linear Pattern Matching"),
  isFree: true,
  url: "https://cp-algorithms.com/string/z-function.html",
};

const REF_CP_MANACHER: ReadingRef = {
  title: "Manacher's Algorithm — CP-Algorithms",
  author: "CP-Algorithms",
  section: t("O(n) Longest Palindromic Substring", "O(n) Longest Palindromic Substring"),
  isFree: true,
  url: "https://cp-algorithms.com/string/manacher.html",
};

const REF_CP_AHO: ReadingRef = {
  title: "Aho-Corasick Algorithm — CP-Algorithms",
  author: "CP-Algorithms",
  section: t("Multi-Pattern Trie & Failure Links", "Multi-Pattern Trie & Failure Links"),
  isFree: true,
  url: "https://cp-algorithms.com/string/aho_corasick.html",
};

const REF_CP_SQRT: ReadingRef = {
  title: "Sqrt Decomposition & Mo's Algorithm — CP-Algorithms",
  author: "CP-Algorithms",
  section: t("O(√n) Blocks & Offline Range Queries", "O(√n) Blocks & Offline Range Queries"),
  isFree: true,
  url: "https://cp-algorithms.com/data_structures/sqrt_decomposition.html",
};

const REF_CP_FLOW: ReadingRef = {
  title: "Edmonds-Karp Max Flow — CP-Algorithms",
  author: "CP-Algorithms",
  section: t("BFS Augmenting Paths & Residual Graph", "BFS Augmenting Paths & Residual Graph"),
  isFree: true,
  url: "https://cp-algorithms.com/graph/edmonds_karp.html",
};

const REF_WIKI_BLOOM: ReadingRef = {
  title: "Bloom Filter — Wikipedia",
  author: "Wikipedia",
  section: t("Bit Array, k Hashes & False Positive Rate", "Bit Array, k Hashes & False Positive Rate"),
  isFree: true,
  url: "https://en.wikipedia.org/wiki/Bloom_filter",
};

export const DSA_PART5_LESSONS: LessonData[] = [
  // 4. L5: Floyd-Warshall, Bipartite Check, Tarjan SCC & Bridges
  {
    slug: "dsa-floyd-tarjan-bipartite",
    stageId: 6,
    order: 662,
    codeMode: "tri-lang",
    title: t(
      "Floyd-Warshall, Bipartite Check ও Tarjan (SCC ও Bridges)",
      "Floyd-Warshall, Bipartite Check & Tarjan (SCC & Bridges)",
    ),
    shortTitle: t("Floyd, Tarjan & Bipartite", "Floyd, Tarjan & Bipartite"),
    summary: t(
      "**All-pairs shortest path** (Floyd-Warshall, `k` বাইরের লুপ!), BFS **2-Coloring Bipartite check**, এবং **`tin[]`/`low[]`** দিয়ে **Tarjan Bridges ও SCC (`onStack[]`)** হাতে-কলমে শিখো।",
      "Master Floyd-Warshall all-pairs shortest paths (`k` outer loop + negative cycle check), Bipartite 2-coloring across components, and Tarjan's O(V+E) Bridges & SCC algorithms.",
    ),
    readMinutes: 26,
    difficulty: "Advanced",
    prerequisites: ["dsa-dsu-topo-dijkstra-mst"],
    whyItMatters: t(
      "ছোট/ঘন গ্রাফে (`V <= 400`) সব জোড়ার শর্টেস্ট পাথ লাগে (**Floyd-Warshall**), কনফ্লিক্ট/ম্যাচিং গ্রাফ চেক করতে **Bipartite**, আর নেটওয়ার্কের **Single Point of Failure (Bridge)** বা **সার্কুলার ডিপেন্ডেন্সি ক্লাস্টার (SCC)** ধরতে **Tarjan** অপরিহার্য!",
      "Floyd-Warshall handles dense all-pairs shortest paths, Bipartite detects odd-cycle conflicts, and Tarjan finds network single-points-of-failure (Bridges) and dependency cycles (SCCs) in linear time.",
    ),
    mentalModel: {
      heading: t("মধ্যবর্তী নোড `k`, ২ রঙ ও Low-Link ব্যাক-এজ", "Pivot `k`, 2-Coloring & Low-Link Reachability"),
      paragraphs: [
        t(
          "**Floyd-Warshall (`O(V³)`):** ৩টি লুপ — কিন্তু **`k` (মধ্যবর্তী নোড) অবশ্যই সবার বাইরের লুপ!** প্রতি ধাপে চেক: `dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])`। শেষে কোনো **`dist[i][i] < 0`** থাকলেই **নেগেটিভ সাইকেল**!",
          "**Floyd-Warshall:** `k` *must* be the outermost loop so intermediate vertices expand incrementally. Any `dist[i][i] < 0` afterward proves a negative cycle exists!",
        ),
        t(
          "**Bipartite Check (`O(V + E)`):** প্রতিবেশীদের বিপরীত রঙ (`0` ↔ `1`) দাও। একই রঙের এজ পেলেই **বিজোড় দৈর্ঘ্যের সাইকেল** → Bipartite নয়! (**বিচ্ছিন্ন কম্পোনেন্ট** ধরতে সব `0..V-1` নোডেই লুপ চালাও!)।",
          "**Bipartite Check:** A graph is 2-colorable iff it has zero odd cycles. Always loop over *every* unvisited vertex to handle disconnected components!",
        ),
        t(
          "**Tarjan Bridges বনাম SCC:** DFS-এ **`tin[v]`** (কখন ঢুকলাম) ও **`low[v]`** (সবচেয়ে পুরোনো কোন নোডে ব্যাক-এজ দিয়ে পৌঁছা যায়)। **Bridge:** `low[to] > tin[v]` (strict `>`, equal হলেই সাইকেল আছে!)। **SCC:** `to` যদি **`onStack[to]`** হয় কেবল তখনই `low[v] = min(low[v], tin[to])` — শুধু `visited` দেখলে ক্রস-এজ ভুল SCC বানায়!",
          "**Tarjan's Algorithm:** Undirected edge `(v, to)` is a **Bridge** iff `low[to] > tin[v]` (strict `>`!). Directed **SCC** updates `low[v]` only from neighbors currently **`onStack`**, never finished cross-edges!",
        ),
      ],
      analogy: t(
        "দুটি শহরের মধ্যে থাকা একমাত্র সেতুটি ভেঙে দিলে যদি আর কোনো বিকল্প রাস্তা না থাকে (`low[to] > tin[v]`), সেটাই **Bridge** (Single Point of Failure)! আর একসাথে যারা একে অপরের বাসায় পৌঁছাতে পারে সেই পুরো বন্ধুগোষ্ঠী হলো **SCC**।",
        "A bridge is the sole road keeping two islands connected (zero back-edges bypassing it). An SCC is a mutually reachable cycle cluster.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "Floyd-Warshall-এ `for (k)` লুপটি ভুল করে ভেতরে নিয়ে **`for (i) for (j) for (k)`** লিখলে কী ঘটে? আর Tarjan SCC-তে `onStack[to]` চেক বাদ দিয়ে কেবল `if (visited[to])` লিখলে কী হবে?",
        "What breaks when putting `k` as the innermost loop in Floyd-Warshall, and when checking `visited[to]` instead of `onStack[to]` in Tarjan SCC?",
      ),
      answer: t(
        "**দুটোই নীরব মারাত্মক বাগ!** ১) `k` ভেতরে দিলে বহু-ধাপের পাথ (`0 → 2 → 1 → 3`) তখনো আপডেট না হওয়ায় **ভুল বড় দূরত্ব** আসে! ২) `onStack` বাদ দিলে আগে শেষ হয়ে যাওয়া অন্য SCC-র নোড (**cross-edge**) ঢুকে দুটো আলাদা SCC ভুল করে এক হয়ে যায়!",
        "**Both silently corrupt answers!** (1) Inner `k` misses multi-hop relaxations before intermediate cells finalize. (2) Skipping `onStack` lets cross-edges to already-popped SCCs falsely lower `low[v]`!",
      ),
    },
    visualizerId: "big-o",
    visualizerIntro: t(
      "ঘন গ্রাফে Floyd-Warshall `O(V³)` (কেবল `V <= 400`!) বনাম Tarjan/Bipartite লিনিয়ার `O(V + E)` স্কেলিং তুলনা করো।",
      "Keep Floyd-Warshall strictly for small `V` (`<= 400`) while Tarjan and Bipartite fly in `O(V + E)`.",
    ),
    codeExample: {
      title: t("Floyd-Warshall, Bipartite BFS & Tarjan Bridges — C / Rust / C#", "Floyd-Warshall, Bipartite & Bridges — C / Rust / C#"),
      description: t("নিরাপদ `INF` গার্ডসহ Floyd-Warshall, 2-Coloring ও `low[to] > tin[v]` ব্রিজ ডিটেকশন।", "Overflow-safe Floyd-Warshall, bipartite coloring, and Tarjan bridge finder."),
      c: {
        code: `#include <stdio.h>
#define INF 1000000000
static void floyd(int d[4][4], int n) {
    for (int k = 0; k < n; k++)       /* k MUST be outermost! */
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                if (d[i][k] < INF && d[k][j] < INF && d[i][k] + d[k][j] < d[i][j])
                    d[i][j] = d[i][k] + d[k][j];
}
int main(void) {
    int d[4][4] = {
        {0, 5, INF, 10}, {INF, 0, 3, INF},
        {INF, INF, 0, 1}, {INF, INF, INF, 0}
    };
    floyd(d, 4);
    printf("0->3=%d\\n", d[0][3]); /* 5 + 3 + 1 = 9 */
    return 0;
}`,
        note: t("`d[i][k] < INF && d[k][j] < INF` গার্ড না দিলে নেগেটিভ এজে `INF + (-5) < INF` হয়ে ভুয়া পথ তৈরি হয়!", "Guard both legs `< INF` so negative edges can't relax unreachable `INF` cells!"),
        runCmd: "gcc -O2 -Wall floyd.c -o floyd && ./floyd",
      },
      rust: {
        code: `use std::collections::VecDeque;
fn is_bipartite(adj: &[Vec<usize>]) -> bool {
    let mut color = vec![-1i8; adj.len()];
    for start in 0..adj.len() {
        if color[start] != -1 { continue; }
        color[start] = 0;
        let mut q = VecDeque::from([start]);
        while let Some(u) = q.pop_front() {
            for &v in &adj[u] {
                if color[v] == -1 { color[v] = 1 - color[u]; q.push_back(v); }
                else if color[v] == color[u] { return false; }
            }
        }
    }
    true
}
fn main() { println!("bipartite={}", is_bipartite(&[vec![1,2], vec![0,2], vec![0,1]])); }`,
        note: t("ত্রিভুজে (বিজোড় সাইকেল `0-1-2-0`) সাথে সাথে `false` দেয়!", "Odd cycles always trigger a color conflict and return `false`."),
        runCmd: "rustc bip.rs && ./bip",
      },
      csharp: {
        code: `void DfsBridge(int v, int parent, List<int>[] adj, int[] tin, int[] low, ref int timer, List<(int,int)> outB) {
    tin[v] = low[v] = ++timer;
    foreach (var to in adj[v]) {
        if (to == parent) continue;
        if (tin[to] != 0) low[v] = Math.Min(low[v], tin[to]);
        else {
            DfsBridge(to, v, adj, tin, low, ref timer, outB);
            low[v] = Math.Min(low[v], low[to]);
            if (low[to] > tin[v]) outB.Add((v, to)); // strict > !
        }
    }
}
Console.WriteLine("Tarjan bridge template ready (pass parentEdgeId if parallel edges exist!)");`,
        note: t("প্যারালাল এজ (মাল্টিগ্রাফ) থাকলে `to == parent` নয়, **`edgeId == parentEdgeId`** স্কিপ করো!", "For multigraphs with parallel edges, skip by `edgeId`, never parent vertex!"),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("Floyd: `k` সবার বাইরে", "Outer Pivot `k`"), detail: t("এবং `d[i][k] < INF && d[k][j] < INF` গার্ড নেগেটিভ এজে বাধ্যতামূলক।", "Guards unreachable vertices against negative relaxation.") },
      { title: t("Bridge: `low[to] > tin[v]`", "Strict Inequality for Bridges"), detail: t("`>=` দিলে আর্টিকুলেশন পয়েন্ট হয়ে যায়, Bridge নয়!", "Equal `low[to] == tin[v]` means a back-edge closes a cycle.") },
      { title: t("SCC: `onStack[to]`", "Ignore Finished Cross-Edges"), detail: t("ক্রস-এজে `visited` নয়, `onStack` চেক না করলে দুটি আলাদা SCC মিশে যায়।", "Only active stack neighbors can lower `low[v]` in SCC.") },
    ],
    tradeoffColumns: ["Algorithm", "Time / Scope", "Key Watchout"],
    tradeoffs: [
      { label: t("Floyd-Warshall", "Floyd-Warshall"), c: t("O(V^3), all-pairs, neg ok", "V <= 400"), rust: t("`k` outer loop + INF guard", "Negative cycle: d[i][i] < 0"), csharp: t("Dense small graphs", "Network latency matrix") },
      { label: t("Tarjan Bridges / SCC", "Tarjan"), c: t("O(V + E)", "Linear DFS"), rust: t("`onStack` (SCC), `edgeId` (bridges)", "Parallel edges trap"), csharp: t("SPOF & cycle condensation", "CI/CD dependency clusters") },
    ],
    quiz: [
      { id: "dsa-ft-q1", question: t("Floyd-Warshall চালানোর পর কীভাবে বুঝবে গ্রাফে **নেগেটিভ ওয়েট সাইকেল** আছে?", "After Floyd-Warshall completes, what proves a negative-weight cycle exists?"), options: [t("যেকোনো ডায়াগোনাল এন্ট্রি `dist[i][i] < 0` হলে!", "Any diagonal entry `dist[i][i] < 0`!"), t("যেকোনো `dist[i][j] == INF` হলে", "Any `INF` remaining"), t("`dist[0][n-1] < 0` হলে", "Negative path 0→n-1")], correctIndex: 0, explanation: t("নিজের থেকে ঘুরে নিজের কাছে আসতে নেগেটিভ খরচ হওয়াই নেগেটিভ সাইকেল।", "A vertex reaching itself at negative cost proves a negative cycle.") },
      { id: "dsa-ft-q2", question: t("Tarjan Bridge-এ `if (low[to] >= tin[v])` (strict `>`-এর বদলে) লিখলে কোন এজটি ভুলভাবে Bridge হিসেবে ধরা পড়বে?", "In Tarjan Bridges, mistakenly using `low[to] >= tin[v]` instead of `>` marks which edge?"), options: [t("সাইকেলের মধ্যে থাকা এজ যেখানে `to` সরাসরি ব্যাক-এজ দিয়ে `v`-তে ফিরেছে!", "A tree edge belonging to a cycle returning directly to `v`!"), t("শুধু লিফ এজ", "Leaf edges only"), t("কোনো ভুল হবে না", "No difference")], correctIndex: 0, explanation: t("`low[to] == tin[v]` মানে `v`-তেই বিকল্প রাস্তা আছে — তাই এজটি Bridge নয়!", "Strict `>` ensures no alternate path reaches `v` or above.") },
      { id: "dsa-ft-q3", question: t("Tarjan SCC-তে `onStack[to]` চেক বাদ দিলে কী হয়?", "Omitting `onStack[to]` in Tarjan's SCC algorithm causes:"), options: [t("আগে পপ হওয়া অন্য SCC-র নোডে ক্রস-এজ ধরে ভুল করে দুটো SCC এক হয়ে যায়!", "Cross-edges to completed SCCs wrongly corrupt `low[v]` and merge components!"), t("কোড `O(V)` থেকে `O(V²)` হয়", "Only slows runtime"), t("কিছুই হয় না", "No effect")], correctIndex: 0, explanation: t("কেবল বর্তমান DFS স্ট্যাকে থাকা নোডই একই SCC-তে মিউচুয়াল রিচেবিলিটি দেয়।", "Ignore cross-edges to vertices already popped into earlier SCCs.") },
      { id: "dsa-ft-q4", question: t("একটি গ্রাফে `u` ও `v`-এর মধ্যে ২টি **প্যারালাল এজ** থাকলে সাধারণ `if (to == parent) continue;` Bridge-এ কী ভুল করে?", "On an undirected multigraph with 2 parallel edges `(u, v)`, why does `if (to == parent) continue;` fail?"), options: [t("দুটো প্যারালাল এজকেই স্কিপ করে ফেলে — ফলে নন-ব্রিজ এজটিকে ভুল করে Bridge বলে!", "It skips the second parallel edge, falsely reporting `(u, v)` as a bridge!"), t("ইনফিনিট লুপ", "Infinite loop"), t("সঠিক উত্তর দেয়", "Still works")], correctIndex: 0, explanation: t("প্যারালাল এজ থাকতে পারলে `edgeId == parentEdgeId` দিয়ে কেবল যে এজ দিয়ে এসেছো সেটিই স্কিপ করো।", "Track parent by unique edge ID rather than vertex ID.") },
      { id: "dsa-ft-q5", question: t("একটি বিচ্ছিন্ন গ্রাফের `0-1-2` অংশ Bipartite কিন্তু `3-4-5-3` ত্রিভুজ! শুধু `bfs(0)` চালালে কী হবে?", "Running Bipartite `bfs(0)` alone on a disconnected graph containing triangle `3-4-5-3` returns:"), options: [t("ভুলভাবে `true`! (সব আনভিজিটেড নোডের ওপর লুপ চালাতে হবে!)", "Falsely `true` — must loop over every unvisited component!"), t("সঠিকভাবে `false`", "Correctly `false`"), t("Stack overflow", "Stack overflow")], correctIndex: 0, explanation: t("Bipartite, SCC, ও Bridge — তিনটিতেই `for (v = 0..V-1)` কভার করা বাধ্যতামূলক।", "Always iterate all vertices to catch disconnected components.") },
    ],
    furtherReading: [REF_CP_FLOYD, REF_CP_BIPARTITE, REF_CP_BRIDGES, REF_CP_SCC],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি কী-কনসেপ্ট:", "Core concepts:"), terms: [{ term: "Bipartite", meaning: t("যার সব নোড ২ রঙের দলে ভাগ করা যায় যেন একই রঙের এজ না থাকে।", "2-colorable graph with zero odd cycles.") }, { term: "Bridge", meaning: t("যে এজ মুছলে গ্রাফের কানেক্টেড কম্পোনেন্ট সংখ্যা বেড়ে যায়।", "Critical edge whose removal disconnects the graph.") }, { term: "SCC", meaning: t("ডাইরেক্টেড গ্রাফের সর্বোচ্চ সাবসেট যেখানে সবাই সবার কাছে পৌঁছাতে পারে।", "Maximal mutually reachable subgraph; condensing SCCs creates a DAG.") }] },
      naiveExample: { heading: t("ভুল: Floyd-Warshall-এ `INF + neg` ও inner `k`", "Naive: Unprotected `INF` & Wrong Loop Order"), intro: t("`dist[i][k] == INF` থাকা সত্ত্বেও `INF + (-2)` হয়ে `INF`-এর চেয়ে ছোট দেখালে অসম্ভব পাথ বৈধ হয়ে যায়!", "Negative weights quietly relax unreachable `INF` cells when unguarded."), lang: "c", code: `for (int i=0;i<n;i++) for (int j=0;j<n;j++) for (int k=0;k<n;k++) /* BUG! */`, output: `Misses multi-hop shortest paths & corrupts unreachable cells!`, whyItFailed: [t("`k` বাইরে আনো এবং উভয় পা `< INF` চেক করো।", "Put `k` outermost and guard both legs `< INF`.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: Condensation DAG", "Step 1: Collapse SCCs into a DAG"), explain: t("প্রতিটি SCC-কে ১টি সুপার-নোডে সঙ্কুচিত করলে যেকোনো ডাইরেক্টেড গ্রাফ একটি **সাইকেলমুক্ত DAG** হয়ে যায় — যেখানে Topo Sort ও DP সরাসরি চলে!", "Collapsing every SCC converts any arbitrary digraph into a DAG ready for Topo DP."), lang: "rust", code: `// scc_id[u] != scc_id[v] => directed edge in Condensation DAG`, output: `Eliminates cycles cleanly`, breakdown: [t("কম্পাইলার ডিপেন্ডেন্সি অ্যানালাইসিস ও 2-SAT সলভার এই কৌশলেই চলে।", "Powers 2-SAT solvers and circular-dependency analyzers.")] }],
      traps: [
        { title: t("Trap 1: Floyd Inner `k` Loop", "Wrong Loop Order in Floyd"), severity: "crash", lang: "c", incorrectCode: `for (int i=0;i<n;i++) for (int j=0;j<n;j++) for (int k=0;k<n;k++) ...`, errorOutput: `Returns wrong shortest distances on 3+ hop paths`, correctCode: `for (int k=0;k<n;k++) for (int i=0;i<n;i++) for (int j=0;j<n;j++) ...`, explanation: t("`k` মধ্যবর্তী প্রসারণ নির্ধারণ করে।", "Always iterate `k` outermost.") },
        { title: t("Trap 2: Tarjan Missing `onStack`", "Cross-Edge Corrupts SCC"), severity: "crash", lang: "rust", incorrectCode: `else if visited[to] { low[v] = low[v].min(tin[to]); }`, errorOutput: `Merges two distinct SCCs across a one-way cross-edge!`, correctCode: `else if on_stack[to] { low[v] = low[v].min(tin[to]); }`, explanation: t("পপ হওয়া নোডগুলো `low[v]` নামাতে পারবে না।", "Only stack-resident vertices belong to the active SCC.") },
        { title: t("Trap 3: Bipartite Single Start Node", "Missed Disconnected Odd Cycle"), severity: "crash", lang: "csharp", incorrectCode: `return BfsColor(0); // skips disconnected component 3-4-5!`, errorOutput: `Returns true on graph with isolated triangle!`, correctCode: `for (int i = 0; i < n; i++) if (color[i] == -1 && !BfsColor(i)) return false;`, explanation: t("বিচ্ছিন্ন সব কম্পোনেন্ট চেক করো।", "Cover every component via outer vertex loop.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("আরও গভীরে:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** `Is Graph Bipartite?` ও `Critical Connections (Bridges)`। **Senior:** বড় স্পার্স গ্রাফে (`V = 10^5`) Floyd-Warshall নয় বরং `V × Dijkstra` অথবা **Johnson's Algorithm** কেন নেওয়া হয়? **Staff+:** ডিস্ট্রিবিউটেড সার্ভিস মেশে সার্কুলার ডিপেন্ডেন্সি বা **Single Point of Failure** শনাক্ত করতে Tarjan কীভাবে অটোমেটেড আর্কিটেকচার অডিটে কাজ করে?", "**Senior:** Use Johnson's or repeated Dijkstra on sparse large graphs. **Staff+:** SCC/Bridge scans catch circular microservice deadlocks and SPOF links automatically.") }], checklist: [t("Floyd-এ `k` বাইরে + `INF` গার্ড।", "`k` outer + `INF` guard."), t("SCC-তে `onStack[]` ও Bridges-এ strict `>` + `edgeId`।", "Verified `onStack`, strict `>`, and multigraph `edgeId`.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: `Critical Connections in a Network`", "Mini Challenge: Find All Network Bridges"), prompt: t("একটি `n`-নোড নেটওয়ার্কে Tarjan Bridges দিয়ে সব সিঙ্গেল-পয়েন্ট-অব-ফেইলিউর এজ বের করো (`O(V+E)`)।", "Return all bridges using DFS `tin[]` & `low[]` in linear time."), hint: t("শর্ত: `low[to] > tin[v]` (strict `>`!)।", "Check `low[to] > tin[v]` after returning from recursion."), lang: "csharp", sampleSolution: `// Pass parentEdgeId for parallel-edge safety`, variationTwists: [{ title: t("Articulation Points", "Cut Vertices"), prompt: t("এবার এজ নয়, কোন **নোড** মুছলে নেটওয়ার্ক ভাগ হয় (`low[to] >= tin[v]` + রুট ২ চাইল্ড কেস!) বের করো।", "Adapt to articulation points (`>=` + root child count >= 2).") }, { title: t("SCC Condensation", "2-SAT Teaser"), prompt: t("SCC-কে রিভার্স টপো অর্ডারে সাজিয়ে `x` ও `!x` আলাদা SCC-তে আছে কি না যাচাই করো।", "Apply Kosaraju/Tarjan SCC ordering to 2-SAT.") }] },
      nextBridge: { text: t("এবার যাও ইন্টারভিউ DP-র ৪টি মোস্ট-অ্যাস্কড প্যাটার্নে: Grid DP, Interval DP, Bitmask DP ও Digit DP!", "Next: Grid DP, Interval DP (`len` loop!), Bitmask DP (`O(3^n)` submasks), and Digit DP (`tight` flag!)."), nextSlug: "dsa-dp-grid-interval-bitmask-digit", nextTitle: t("Grid, Interval, Bitmask & Digit DP", "Grid, Interval, Bitmask & Digit DP") },
    },
  },

  // 5. L6-L7: Grid DP, Interval DP, Bitmask DP & Digit DP
  {
    slug: "dsa-dp-grid-interval-bitmask-digit",
    stageId: 6,
    order: 663,
    codeMode: "tri-lang",
    title: t(
      "অ্যাডভান্সড DP প্যাটার্ন: Grid DP, Interval DP, Bitmask DP ও Digit DP",
      "Advanced DP Patterns: Grid, Interval, Bitmask & Digit DP",
    ),
    shortTitle: t("Grid, Interval, Bitmask & Digit DP", "Grid, Interval, Bitmask & Digit DP"),
    summary: t(
      "ইন্টারভিউয়ের ৪টি উচ্চ-মূল্যের DP পরিবার: **Grid DP** (`O(cols)` স্পেস), **Interval DP** (`len` আউটার লুপ!), **Bitmask DP** (TSP ও `O(3^n)` সাবমাস্ক) এবং **Digit DP** (`tight` ও `leadingZero` ক্যাশিং ফাঁদ!)।",
      "Master four elite DP families: rolling Grid DP, Interval DP (length-first order), Bitmask DP (TSP & O(3^n) submasks), and Digit DP (`F(R) - F(L-1)` with `tight` memo rules).",
    ),
    readMinutes: 28,
    difficulty: "Advanced",
    prerequisites: ["dsa-dp-memo-tabulation-knapsack", "dsa-bit-manipulation-number-theory"],
    whyItMatters: t(
      "সাধারণ 1D/Knapsack DP পারলেই ইন্টারভিউ শেষ হয় না! `Unique Paths` / `Min Path Sum` (**Grid DP**), `Burst Balloons` / `Matrix Chain` (**Interval DP**), `TSP` / `Assign Workers` (**Bitmask DP**), আর `Count Numbers in [L, R]` (**Digit DP**) — এই ৪টি জানলেই DP সেকশন ১০০% সম্পূর্ণ!",
      "Knowing these four templates covers the hardest FAANG/Staff coding interview questions: Grid paths, Matrix Chain / Burst Balloons, TSP subset assignments, and huge range digit counts.",
    ),
    mentalModel: {
      heading: t("৪টি DP টেমপ্লেটের ঠিক কোন জিনিসটা ভুল হয়?", "The One Invariant That Defines Each Family"),
      paragraphs: [
        t(
          "**Grid DP:** `(r, c)` কেবল ওপর `(r-1, c)` ও বাম `(r, c-1)` থেকে আসে → তাই পুরো `R × C` নয়, মাত্র **`O(C)`** ১টি রো রাখলেই চলে! (অবস্ট্যাকল থাকলে `dp[c] = 0` রিসেট করো!)।",
          "**Grid DP:** Cells depend strictly on top/left neighbors → compress `O(R·C)` down to a single `O(C)` row (zeroing blocked cells!).",
        ),
        t(
          "**Interval DP (`MCM` / `Burst Balloons`):** `dp[l][r]` নির্ভর করে ছোট রেঞ্জ `dp[l][k]` ও `dp[k+1][r]`-এর ওপর → তাই **সবার বাইরের লুপ হতে হবে রেঞ্জ দৈর্ঘ্য `len = 2..n`**, কখনো `i, j` নয়!",
          "**Interval DP:** Because `[l, r]` splits into strictly shorter sub-intervals `[l, k]` and `[k+1, r]`, iterate **length `len = 2..n` outermost**!",
        ),
        t(
          "**Bitmask DP (`n <= 20`):** সেটকে ইন্টিজার `mask`-এ রাখো (`dp[mask][last]`, TSP = `O(n² · 2^n)`)। সব সাবমাস্ক ঘুরতে `for (s = mask; s > 0; s = (s - 1) & mask)` দিলে মোট সময় `O(4^n)` নয় বরং **`O(3^n)`**!",
          "**Bitmask DP:** For small `n <= 20`, encode visited sets inside integer bitmasks. Enumerating proper submasks with `s = (s - 1) & mask` totals `O(3^n)`, not `O(4^n)`!",
        ),
        t(
          "**Digit DP (`F(R) - F(L-1)`):** স্টেট `(pos, tight, leadingZero, state)`। **সুবর্ণ নিয়ম:** **`!tight && !leadingZero`** না হলে কখনোই `memo` পড়বে বা লিখবে না — নইলে সীমাযুক্ত উপ-সমস্যা মুক্ত উপ-সমস্যার মান নষ্ট করে!",
          "**Digit DP:** Compute `solve(R) - solve(L - 1)` walking digits MSB→LSB. Memoize strictly when **`!tight && !leadingZero`** so upper-bound prefixes never pollute reusable unconstrained counts!",
        ),
      ],
      analogy: t(
        "শহরের গ্রিড রাস্তায় শুধু ডানে বা নিচে যাওয়া = **Grid DP**; ছোট খণ্ডের দাম আগে জেনে বড় খণ্ড জোড়া দেওয়া = **Interval DP**; ছোট দলের কে কে গেছে তার টিক-বক্স এক ইন্টিজারে রাখা = **Bitmask DP**; আর `0` থেকে `10^18` পর্যন্ত সব সংখ্যা না ঘুরে অঙ্ক ধরে সীমা চেক করা = **Digit DP**!",
        "Grid = right/down steps; Interval = solve short segments first; Bitmask = compact checklist integer; Digit = build huge numbers digit-by-digit respecting the tight ceiling.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "**Digit DP**-তে `memo[pos][tight][sum]` বাদ দিয়ে কেবল `memo[pos][sum]` ক্যাশ করা হলো — কিন্তু `if (!tight)` চেকটা দিতে ভুলে গেল! কী ঘটবে?",
        "In Digit DP, caching `memo[pos][sum]` without checking `if (!tight)` causes what catastrophic bug?",
      ),
      answer: t(
        "**সম্পূর্ণ ভুল উত্তর!** `tight == true` শাখায় সীমিত অঙ্কের (`0..limit`) উত্তরটি `memo[pos][sum]`-এ সেভ হয়ে যায় — পরে যখন `tight == false` (পূর্ণ `0..9` স্বাধীনতা!) শাখাটি সেই ক্যাশ পড়ে, তখন সে সীমিত ভুল সংখ্যাটিকে পুনর্ব্যবহার করে!",
        "**Silent cross-branch corruption!** A constrained (`tight=true`) count gets written into the unconstrained cache slot and reused by `tight=false` branches — always cache only when `!tight && !leadingZero`!",
      ),
    },
    visualizerId: "big-o",
    visualizerIntro: t(
      "Interval `O(n³)` বনাম Bitmask TSP `O(n² · 2^n)` (`n <= 20`!) এবং Digit DP `O(digits × state)` এর সময় সীমা বুঝে নাও।",
      "Check viable input ceilings immediately: Interval `n <= 400`, Bitmask `n <= 20`, Digit `R <= 10^18`!",
    ),
    codeExample: {
      title: t("Rolling Grid DP, Interval MCM & Bitmask TSP — C / Rust / C#", "Grid, Interval & Bitmask DP — C / Rust / C#"),
      description: t("অবস্ট্যাকলসহ `O(cols)` Grid DP, `len`-first Matrix Chain এবং `O(n²·2^n)` TSP।", "Space-compressed Grid DP, length-ordered Interval DP, and bitmask TSP."),
      c: {
        code: `#include <stdio.h>
#define INF 1000000000
/* Matrix Chain Multiplication: dims p[0..n] */
static int mcm(const int *p, int n) {
    int dp[16][16] = {0};
    for (int len = 2; len <= n; len++) {        /* len MUST be outer! */
        for (int i = 0; i + len - 1 < n; i++) {
            int j = i + len - 1;
            dp[i][j] = INF;
            for (int k = i; k < j; k++) {
                int cost = dp[i][k] + dp[k + 1][j] + p[i] * p[k + 1] * p[j + 1];
                if (cost < dp[i][j]) dp[i][j] = cost;
            }
        }
    }
    return dp[0][n - 1];
}
int main(void) {
    int p[] = {10, 30, 5, 60}; /* 3 matrices */
    printf("min_mults=%d\\n", mcm(p, 3)); /* 4500 */
    return 0;
}`,
        note: t("৩টি ম্যাট্রিক্সে `4500` (`(10×30×5) + (10×5×60)`)! `i, j` বাইরে দিলে `dp[k+1][j]` তখনো `0` থাকে!", "Length-first iteration ensures both sub-intervals are finalized before combining."),
        runCmd: "gcc -O2 -Wall idp.c -o idp && ./idp",
      },
      rust: {
        code: `fn tsp_min(dist: &[Vec<i32>]) -> i32 {
    let n = dist.len();
    let full = 1usize << n;
    let inf = 1_000_000_000;
    let mut dp = vec![vec![inf; n]; full];
    dp[1][0] = 0; // start at city 0
    for mask in 1..full {
        for u in 0..n {
            if (mask & (1 << u)) == 0 || dp[mask][u] == inf { continue; }
            for v in 0..n {
                if (mask & (1 << v)) != 0 { continue; }
                let nm = mask | (1 << v);
                dp[nm][v] = dp[nm][v].min(dp[mask][u] + dist[u][v]);
            }
        }
    }
    (0..n).map(|u| dp[full - 1][u] + dist[u][0]).min().unwrap()
}
fn main() {
    let d = vec![vec![0,10,15,20], vec![10,0,35,25], vec![15,35,0,30], vec![20,25,30,0]];
    println!("tsp={}", tsp_min(&d));
}`,
        note: t("`n = 20`-এ `2^20 × 20 ≈ 20M` স্টেট — তাই Bitmask DP কেবল `n <= 20`-এ চলে!", "Viable strictly up to `n <= 20` (`2^20 ≈ 1M` masks)."),
        runCmd: "rustc tsp.rs && ./tsp",
      },
      csharp: {
        code: `int UniquePaths(int[][] grid) {
    int r = grid.Length, c = grid[0].Length;
    var dp = new int[c];
    dp[0] = grid[0][0] == 1 ? 0 : 1;
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++)
            if (grid[i][j] == 1) dp[j] = 0;
            else if (j > 0) dp[j] += dp[j - 1];
    return dp[c - 1];
}
Console.WriteLine($"paths={UniquePaths([[0,0,0],[0,1,0],[0,0,0]])}");`,
        note: t("অবস্ট্যাকল (`grid[i][j] == 1`) পেলেই `dp[j] = 0` রিসেট করতে ভুলবে না!", "Always zero out obstacle cells so stale counts from the row above don't leak down."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("Interval DP: `len` বাইরে", "Iterate by Segment Length"), detail: t("`dp[i][j]` লেখার আগে সব ছোট সাব-ইন্টারভাল শেষ হতে হবে।", "Always compute `len = 2, 3, ... n`.") },
      { title: t("Bitmask: `n <= 20`", "Respect 2^n Ceiling"), detail: t("সাবমাস্ক ইটারেশন `s = (s - 1) & mask` দিলে `O(3^n)`।", "Use submask trick for subset-partition transitions.") },
      { title: t("Digit DP: `!tight && !leadingZero`", "Cache Only Unconstrained States"), detail: t("নইলে সীমাযুক্ত উপ-সমস্যা মুক্ত ক্যাশ নষ্ট করে।", "Never memoize tight-bounded calls into shared unconstrained slots.") },
    ],
    tradeoffColumns: ["DP Pattern", "Typical Input Limit", "Core State"],
    tradeoffs: [
      { label: t("Grid DP (rolling)", "Grid DP"), c: t("R, C <= 5000", "O(C) space"), rust: t("dp[c] updated left→right", "Zero obstacles"), csharp: t("Unique paths / Min sum", "Robot paths") },
      { label: t("Interval DP", "Interval DP"), c: t("N <= 400 (O(N^3))", "len outer loop"), rust: t("dp[l][r]", "Split at k"), csharp: t("MCM / Burst Balloons", "Palindrome cuts") },
      { label: t("Bitmask DP", "Bitmask DP"), c: t("N <= 20 (O(N^2 * 2^N))", "Subset mask"), rust: t("dp[mask][last]", "O(3^n) submasks"), csharp: t("TSP / Job assignment", "Set packing") },
      { label: t("Digit DP", "Digit DP"), c: t("R <= 10^18 (19 digits!)", "pos,tight,lead0"), rust: t("F(R) - F(L - 1)", "Cache !tight"), csharp: t("Range digit counts", "Divisibility rules") },
    ],
    quiz: [
      { id: "dsa-da-q1", question: t("Matrix Chain Multiplication (Interval DP)-এ `for (i = 0..n) for (j = i+1..n)` লিখলে কী ভুল হয়?", "Why does naive `for i` / `for j` loop order fail in Interval DP?"), options: [t("`dp[k+1][j]` তখনো হিসাব না হওয়ায় **`0` পড়া হয়**! (`len` বাইরের লুপ হতে হবে!)", "Reads uncomputed `dp[k+1][j] == 0` because larger `k+1` rows aren't filled yet!"), t("শুধু স্পেস বাড়ে", "Only extra space"), t("কোনো ভুল হয় না", "No bug")], correctIndex: 0, explanation: t("ছোট দৈর্ঘ্যের সব ইন্টারভাল আগে পূর্ণ করতে `len` সবার বাইরে দাও।", "Length-first guarantees dependencies finish first.") },
      { id: "dsa-da-q2", question: t("Digit DP-তে **`memo[pos][state]`** কখন পড়া ও লেখা সম্পূর্ণ নিরাপদ?", "In Digit DP, when is it safe to read/write shared `memo[pos][state]`?"), options: [t("কেবল যখন **`!tight && !leadingZero`**!", "Only when **`!tight && !leadingZero`**!"), t("সবসময় (`tight == true` হলেও)", "Always"), t("শুধু `pos == 0`-তে", "Only at pos 0")], correctIndex: 0, explanation: t("সীমাবদ্ধ বা লিডিং-জিরো কলগুলো স্পেশাল কেস — সেগুলো ক্যাশ করলে ভুল সংখ্যা অন্য ব্রাঞ্চে ঢুকে যায়।", "Constrained prefixes must bypass the unconstrained cache.") },
      { id: "dsa-da-q3", question: t("সব `mask`-এর জন্য তার সব সাবমাস্ক ঘোরার লুপ `for (s = mask; s > 0; s = (s - 1) & mask)` মোট কতবার চলে?", "Exact total iterations across all `2^n` masks when enumerating every submask via `s = (s - 1) & mask`?"), options: [t("`O(3^n)` (প্রতিটি বিট হয় বাদ, নয় mask-এ, নয় submask-এ!)", "`O(3^n)` — each bit has 3 states!"), t("`O(4^n)`", "`O(4^n)`"), t("`O(2^n)`", "`O(2^n)`")], correctIndex: 0, explanation: t("বাইনোমিয়াল থিওরেম: $\\sum \\binom{n}{k} 2^k = (1 + 2)^n = 3^n$!", "Binomial sum equals strictly `3^n`.") },
      { id: "dsa-da-q4", question: t("Rolling 1D Grid DP-তে (`dp[j] += dp[j-1]`) একটি অবস্ট্যাকল সেল **`grid[i][j] == 1`** পড়লে কী করতে হবে?", "In rolling 1D Grid DP, what must happen at an obstacle cell `grid[i][j] == 1`?"), options: [t("অবশ্যই **`dp[j] = 0;`** সেট করতে হবে (নইলে আগের রো-এর মান থেকে যাবে!)", "Explicitly reset `dp[j] = 0;` to clear the previous row's count!"), t("ওই সেলটি শুধু `continue;` করে স্কিপ করো", "Just `continue;`"), t("`dp[j] = 1` করো", "Set to 1")], correctIndex: 0, explanation: t("স্কিপ করলে আগের রো-এর পথসংখ্যা পরের রো-তে লিক হয়ে যায়।", "Never `continue` past obstacles in rolling-array DP.") },
      { id: "dsa-da-q5", question: t("Digit DP দিয়ে `[L, R]` রেঞ্জের উত্তর পেতে `F(R) - F(L - 1)` নেওয়ার সময় `L = 0` হলে কোন এজ-কেস চেক করতে হবে?", "When computing `F(R) - F(L - 1)` in Digit DP, what if `L == 0`?"), options: [t("`L == 0` হলে `L - 1 = -1` — তাই `F(L - 1)` কল না করে `0` বিয়োগ করো!", "Don't pass `-1` into string-digit solver; subtract `0` when `L == 0`!"), t("সবসময় `F(R) + F(L)` করো", "Add instead"), t("`L` কে `10` ধরো", "Set L to 10")], correctIndex: 0, explanation: t("নেগেটিভ স্ট্রিং বানালে পার্সিং ক্র্যাশ করে — `L == 0 ? 0 : solve(L - 1)`।", "Handle `L == 0` cleanly before converting `L - 1` to digits.") },
    ],
    furtherReading: [REF_CP_SUBMASK, REF_USACO_DIGIT],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি কী-কনসেপ্ট:", "Core concepts:"), terms: [{ term: "Tight Flag", meaning: t("বর্তমান পর্যন্ত সব অঙ্ক `R`-এর সমান কি না — সমান হলে পরের অঙ্ক `0..digit[pos]`-এ সীমিত।", "Whether prefix matches the upper limit `R`, restricting next digit.") }, { term: "Leading Zero", meaning: t("সংখ্যার শুরুতে এখনো কোনো নন-জিরো অঙ্ক আসেনি (যেমন `007` মানে আসলেই `7`)।", "Whether all chosen digits so far are padding zeros.") }, { term: "Submask", meaning: t("কোনো বিটমাস্কের সেট-বিটগুলোর যেকোনো সাবসেট।", "Any subset of the set bits inside `mask`.") }] },
      naiveExample: { heading: t("ভুল: অবস্ট্যাকলে `continue;` ও `tight` ক্যাশিং", "Naive: Skipping Obstacles in Rolling Grid DP"), intro: t("রোলিং অ্যারেতে আগের রো-এর ডেটা পরিষ্কার না করলেই ভয়াবহ বাগ হয়।", "Stale values silently survive when skipped."), lang: "csharp", code: `if (grid[i][j] == 1) continue; // BUG: stale dp[j] from row i-1 leaks through!`, output: `Counts paths straight through solid walls!`, whyItFailed: [t("সর্বদা `dp[j] = 0;` লেখো।", "Explicitly zero blocked cells.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: `Burst Balloons` Reverse Thinking", "Step 1: Think Last Balloon, Not First"), explain: t("প্রথমে কোন বেলুন ফাটাবে তা ভাবলে দুই পাশের প্রতিবেশী বদলে যায়! উল্টো করে ভাবো: **`(l, r)` রেঞ্জে `k` বেলুনটি সবার শেষে ফাটবে** — তখন তার প্রতিবেশী ফিক্সড `nums[l]` ও `nums[r]`!", "Choosing the *last* split inside `(l, r)` keeps boundary neighbors fixed, making left/right subproblems independent."), lang: "c", code: `/* dp[l][r] = max(dp[l][k] + dp[k][r] + a[l]*a[k]*a[r]) */`, output: `Classic O(n^3) Interval DP`, breakdown: [t("শুরুতে ও শেষে `1` প্যাড করে নাও।", "Pad array ends with sentinel `1`s.")] }],
      traps: [
        { title: t("Trap 1: Digit DP Caching `tight=true`", "Poisoned Memo Table"), severity: "crash", lang: "rust", incorrectCode: `if let Some(v) = memo[pos][sum] { return v; } // forgot !tight && !lead0!`, errorOutput: `Massively undercounts valid numbers in [1, 10^12]!`, correctCode: `if !tight && !lead0 { if let Some(v) = memo[pos][sum] { return v; } }`, explanation: t("শুধু আনকনস্ট্রেইন্ড স্টেট ক্যাশ করো।", "Gate memo reads & writes with `!tight && !lead0`.") },
        { title: t("Trap 2: TSP Starting at All Cities", "Missing Tour Closure"), severity: "crash", lang: "rust", incorrectCode: `// Returns min(dp[full-1][u]) without + dist[u][0]!`, errorOutput: `Computes shortest Hamiltonian path instead of closed cycle tour`, correctCode: `(0..n).map(|u| dp[full - 1][u] + dist[u][0]).min().unwrap()`, explanation: t("সাইকেল পূর্ণ করতে শেষে শুরু শহরে (`0`) ফেরার খরচ যোগ করো।", "Add return edge `dist[u][0]` for closed tours.") },
        { title: t("Trap 3: `n = 25` Bitmask OOM", "Bitmask Explosion"), severity: "perf", lang: "c", incorrectCode: `/* 2^25 = 33M states * 25 ints = 3.3 GB RAM! */`, errorOutput: `Out of Memory / TLE`, correctCode: `/* Bitmask DP fits n <= 20; larger n needs Meet-in-the-Middle or branch-and-bound */`, explanation: t("কোড লেখার আগেই `2^n` চেক করো।", "Check `2^n * n` memory before choosing Bitmask DP.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("আরও গভীরে:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** `Minimum Path Sum` `O(cols)` স্পেসে। **Senior:** `Burst Balloons`-এ কেন প্রথম নয় বরং **শেষ বেলুন** ভাবতে হয়? **Staff+:** Bitmask DP যখন `n = 20`-এ সীমিত, কিন্তু `n = 40` এলে **Meet-in-the-Middle** (`2^20 + 2^20`) কীভাবে সময় বাঁচায়?", "**Staff+:** Split `n = 40` into two `n = 20` halves via Meet-in-the-Middle.") }], checklist: [t("Interval DP-তে `len` বাইরে।", "Length-outer iteration."), t("Digit DP-তে `!tight && !lead0` ও `L == 0` গার্ড।", "Verified tight/lead0 memo gate & `L == 0`.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: `Count Numbers With Unique Digits` (Digit DP)", "Mini Challenge: Digit DP No-Repeat"), prompt: t("`[L, R]` (`R <= 10^9`) রেঞ্জে কতগুলো সংখ্যার প্রতিটি অঙ্ক আলাদা — Digit DP (bitmask `used`!) দিয়ে বের করো।", "Combine Digit DP + 10-bit `used` mask to count numbers with all distinct digits."), hint: t("`leadingZero == true` থাকা অবস্থায় `0` বসালে `used` মাস্কে `0` সেট করবে না!", "Don't mark bit `0` used while still in leading zeros."), lang: "rust", sampleSolution: `// State: (pos, used_mask_10bit, tight, lead_zero)`, variationTwists: [{ title: t("Grid With K Obstacles", "3D State Grid DP"), prompt: t("সর্বোচ্চ `K`টি দেয়াল ভাঙার অনুমতি দিলে Grid DP-তে `k` ডাইমেনশন কীভাবে যোগ করবে?", "Add remaining-wall-breaks budget to BFS/Grid DP.") }, { title: t("Palindrome Partition", "Interval + Cut DP"), prompt: t("আগে Interval DP-তে `isPal[l][r]` প্রিকম্পিউট করে ন্যূনতম কাট `O(n²)`-এ বের করো।", "Precompute `isPal` then run 1D min-cuts DP.") }] },
      nextBridge: { text: t("সর্বশেষ বোনাস/প্রিন্সিপাল লেসনে যাও: Z-Algorithm, Manacher, Aho-Corasick, Sqrt/Mo's, Edmonds-Karp, Bloom Filter ও Skip List!", "Final Bonus/Principal Deep Dive: Z-Algo, Manacher, Aho-Corasick, Sqrt/Mo's, Edmonds-Karp, Bloom Filter & Skip List."), nextSlug: "dsa-adv-strings-range-flow-probabilistic", nextTitle: t("Z, Manacher, Flow, Bloom & Skip List", "Z, Manacher, Flow, Bloom & Skip List") },
    },
  },

  // 6. L8-L9+: Bonus / Principal DSA
  {
    slug: "dsa-adv-strings-range-flow-probabilistic",
    stageId: 6,
    order: 664,
    codeMode: "tri-lang",
    title: t(
      "বোনাস ও প্রিন্সিপাল DSA: Z-Algo, Manacher, Aho-Corasick, Sqrt/Mo's, Max Flow, Bloom Filter ও Skip List",
      "Principal DSA: Z-Algo, Manacher, Aho-Corasick, Sqrt/Mo's, Edmonds-Karp, Bloom & Skip List",
    ),
    shortTitle: t("Z, Manacher, Flow, Bloom & Skip List", "Z, Manacher, Flow, Bloom & Skip List"),
    summary: t(
      "এক নজরে প্রিন্সিপাল টুলকিট: **`O(n)` Z-Algo ও Manacher**, মাল্টি-প্যাটার্ন **Aho-Corasick**, অফলাইন **Sqrt Decomposition / Mo's**, **Edmonds-Karp Max Flow**, এবং প্রোডাকশনের **Bloom Filter ও Skip List**!",
      "Your Principal DSA toolkit: O(n) Z-Algorithm & Manacher, multi-pattern Aho-Corasick, Sqrt/Mo's offline queries, Edmonds-Karp Max Flow (residual edges!), Bloom Filters, and Skip Lists.",
    ),
    readMinutes: 29,
    difficulty: "Advanced",
    prerequisites: ["dsa-segment-fenwick-kmp-strings", "dsa-floyd-tarjan-bipartite"],
    whyItMatters: t(
      "এইগুলো কেবল কম্পিটিটিভ প্রোগ্রামিং ট্রিক নয়! **Bloom Filter** চলে RocksDB/Cassandra ডিস্ক রিড বাঁচাতে, **Skip List** চলে **Redis Sorted Set** ও LevelDB MemTable-এ, **Aho-Corasick** চলে WAF/অ্যান্টিভাইরাস স্ক্যানারে, আর **Max Flow** চলে রাউটিং ও বাইপার্টাইট ম্যাচিংয়ে!",
      "These are real production engines: Bloom Filters guard SSTables in RocksDB/Cassandra, Skip Lists power Redis ZSets & LevelDB MemTables, Aho-Corasick drives WAF/virus scanners, and Max Flow optimizes bipartite matching and network capacity.",
    ),
    mentalModel: {
      heading: t("লিনিয়ার স্ট্রিং, অফলাইন ব্লক, রেসিডুয়াল ফ্লো ও প্রোবাবিলিস্টিক স্পিড", "Exact Linear Strings, Offline Blocks, Residual Flow & Probabilistic Speed"),
      paragraphs: [
        t(
          "**Strings (`Z`, `Manacher`, `Aho-Corasick`):** **Z-Algo** `[l, r]` Z-বক্স পুনর্ব্যবহার করে `O(n)`-এ প্যাটার্ন ম্যাচ করে (`pattern + '#' + text`)। **Manacher** প্রতি অক্ষরের মাঝে `#` বসিয়ে জোড়/বিজোড় প্যালিনড্রোমকে একসূত্রে **`O(n)`**-এ বের করে! আর **Aho-Corasick** হলো Trie + KMP failure links — ১০,০০০ ব্যানড শব্দ **একক পাসে `O(text + matches)`** স্ক্যান করে!",
          "**String Engines:** **Z-Algorithm** reuses `[l, r]` boxes in `O(n)`. **Manacher** transforms strings with `#` sentinels for `O(n)` longest palindrome. **Aho-Corasick** adds KMP failure links onto a Trie to scan *thousands* of keywords in a single pass!",
        ),
        t(
          "**Sqrt Decomposition ও Mo's Algorithm:** `B = √n` ব্লকে ভাগ করে আপডেট `O(1)` ও রেঞ্জ কুয়েরি **`O(√n)`**। অফলাইন (আপডেটমুক্ত) কুয়েরিতে **Mo's Algorithm** `(l / B, r)` অনুযায়ী কুয়েরি সাজিয়ে মোট পয়েন্টার মুভ **`O((N + Q)√N)`**-এ নামায়!",
          "**Sqrt & Mo's:** Split arrays into `√n` blocks for simple `O(√n)` queries. For offline read-only range queries, Mo's sorts by `(l / B, r)` (alternating `r` direction on odd blocks!) to achieve `O((N + Q)√N)`.",
        ),
        t(
          "**Edmonds-Karp Max Flow (`O(V·E²)`):** BFS দিয়ে শর্টেস্ট অগমেন্টিং পাথ খুঁজে ফ্লো পাঠাও এবং **Residual Reverse Edge (`cap[v][u] += f`)** অবশ্যই বাড়াও — নইলে ভুল গ্রিডি পাথ কখনোই ফিরিয়ে নেওয়া যায় না!",
          "**Edmonds-Karp Max Flow:** Always augment via BFS shortest path and increment **residual reverse capacity** (`cap[v][u] += flow`) so early suboptimal choices can be undone!",
        ),
        t(
          "**Bloom Filter ও Skip List:** **Bloom Filter** (বিট অ্যারে + `k` হ্যাশ) বলে: *‘নাই’* হলে **১০০% নিশ্চিত নাই (Zero False Negatives!)**, *‘আছে’* হলে অল্প কিছু **False Positive** হতে পারে। আর **Skip List** হলো মাল্টি-লেয়ার এক্সপ্রেস-লেন লিংকড লিস্ট — র‍্যান্ডম লেভেলে গড়ে **`O(log n)`** (Red-Black-এর চেয়ে অনেক সহজ ও লক-ফ্রেন্ডলি — Redis/LevelDB!)।",
          "**Bloom Filter & Skip List:** Bloom Filters guarantee **0% false negatives** in tiny memory (skipping dead SSTable disk reads). Skip Lists layer randomized express pointers over sorted linked lists for simple, concurrent-friendly `O(log n)` ops (Redis ZSets, LevelDB).",
        ),
      ],
      analogy: t(
        "রিসেপশনিস্টের গেস্ট লিস্ট দেখেই *‘এখানে নাই’* বলা ১০০% নিশ্চিত, *‘সম্ভবত আছে’* হলে ফাইল খুলে চেক করো = **Bloom Filter**! আর লোকাল ট্রেনের সাথে এক্সপ্রেস ট্রেনের লাইন জুড়ে দেওয়া = **Skip List**!",
        "A fast doorman saying 'definitely NOT inside' with zero false negatives is a Bloom Filter; express train tracks skipping intermediate stations form a Skip List.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি **Bloom Filter** `false` (কীটি নেই) রিটার্ন করল — তাহলে কি ডিস্ক/ডাটাবেস চেক করার দরকার আছে? আর স্ট্যান্ডার্ড Bloom Filter থেকে কোনো কী **delete (বিট `1 → 0`)** করলে কী ভয়ঙ্কর বাগ হবে?",
        "If a **Bloom Filter** returns `false` (absent), must you still check disk? And why can't you safely delete a key by flipping its `1` bits back to `0`?",
      ),
      answer: t(
        "**১) কখনোই না — ০% False Negative!** ডিস্ক রিড সরাসরি স্কিপ করো! **২) ডিলিট করলে অন্য কী-র শেয়ার করা বিট `0` হয়ে যায় → False Negative তৈরি হয়** (Bloom Filter-এর মূল চুক্তি ভেঙে যায়! ডিলিট চাইলে **Counting Bloom Filter** লাগে!)।",
        "**(1) Never check disk — guaranteed 0% false negatives!** (2) Flipping shared `1` bits to `0` destroys overlapping keys and creates false negatives! Use a **Counting Bloom Filter** or **Cuckoo Filter** for deletions.",
      ),
    },
    visualizerId: "big-o",
    visualizerIntro: t(
      "`O(n·m)` বনাম `O(n)` Z/Manacher/Aho-Corasick এবং `O(n)` স্ক্যান বনাম `O(log n)` Skip List / `O(√n)` Sqrt Decomposition তুলনা দেখো।",
      "Contrast quadratic string/range loops against linear automata and sub-linear query structures.",
    ),
    codeExample: {
      title: t("Z-Algorithm, Mini Bloom Filter & Edmonds-Karp Core — C / Rust / C#", "Z-Algo, Bloom Filter & Max Flow — C / Rust / C#"),
      description: t("লিনিয়ার `O(n)` Z-function, জিরো-ফলস-নেগেটিভ বিট অ্যারে Bloom Filter ও Residual Edge আপডেট।", "O(n) Z-array matching, compact Bloom filter with double hashing, and BFS flow residual logic."),
      c: {
        code: `#include <stdio.h>
#include <string.h>
static void z_algo(const char *s, int n, int *z) {
    int l = 0, r = 0; z[0] = n;
    for (int i = 1; i < n; i++) {
        z[i] = 0;
        if (i < r) z[i] = (r - i < z[i - l]) ? r - i : z[i - l];
        while (i + z[i] < n && s[z[i]] == s[i + z[i]]) z[i]++;
        if (i + z[i] > r) { l = i; r = i + z[i]; }
    }
}
int main(void) {
    const char *s = "aba#ababa";
    int n = (int)strlen(s), z[32];
    z_algo(s, n, z);
    for (int i = 4; i < n; i++) if (z[i] == 3) printf("match at %d\\n", i - 4);
    return 0;
}`,
        note: t("ম্যাচ খুঁজতে `pattern + '#' + text`-এ `z[i] == pattern.len` চেক করলেই `O(n + m)`!", "Concatenate with a sentinel missing from both strings to find all matches in `O(n + m)`."),
        runCmd: "gcc -O2 -Wall z_algo.c -o z_algo && ./z_algo",
      },
      rust: {
        code: `struct Bloom { bits: Vec<u64>, m: usize }
impl Bloom {
    fn new(m: usize) -> Self { Self { bits: vec![0; (m + 63) / 64], m } }
    fn hashes(&self, key: &str) -> [usize; 3] {
        let mut h1: u64 = 5381; let mut h2: u64 = 14695981039346656037;
        for b in key.bytes() {
            h1 = h1.wrapping_mul(33).wrapping_add(b as u64);
            h2 = (h2 ^ b as u64).wrapping_mul(1099511628211);
        }
        [0, 1, 2].map(|i| ((h1.wrapping_add(i * h2)) as usize) % self.m)
    }
    fn insert(&mut self, key: &str) {
        for idx in self.hashes(key) { self.bits[idx / 64] |= 1u64 << (idx % 64); }
    }
    fn might_contain(&self, key: &str) -> bool {
        self.hashes(key).into_iter().all(|idx| (self.bits[idx / 64] & (1u64 << (idx % 64))) != 0)
    }
}
fn main() {
    let mut bf = Bloom::new(256); bf.insert("sst:user:42");
    println!("hit={} miss={}", bf.might_contain("sst:user:42"), bf.might_contain("sst:ghost"));
}`,
        note: t("Double Hashing (`h1 + i*h2`) দিয়ে মাত্র ২টি হ্যাশ ফাংশনে `k`টি ইনডেক্স পাওয়া যায় (Kirsch-Mitzenmacher!)।", "Double hashing generates `k` probes from just 2 base hashes."),
        runCmd: "rustc bloom.rs && ./bloom",
      },
      csharp: {
        code: `// Edmonds-Karp residual edge update snippet:
void Augment(int[,] cap, int[] parent, int s, int t, ref int maxFlow) {
    int f = int.MaxValue;
    for (int v = t; v != s; v = parent[v]) f = Math.Min(f, cap[parent[v], v]);
    for (int v = t; v != s; v = parent[v]) {
        int u = parent[v];
        cap[u, v] -= f;
        cap[v, u] += f; // CRITICAL: residual reverse edge enables flow cancellation!
    }
    maxFlow += f;
}
Console.WriteLine("Edmonds-Karp residual helper ready (O(V * E^2))");`,
        note: t("`cap[v, u] += f` বাদ দিলে ভুল প্রথম পাথটি আর রিডাইরেক্ট করা যাবে না → ভুল ম্যাক্স ফ্লো!", "Reverse residual edges are what allow correcting suboptimal earlier paths!"),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("Bloom = ০% False Negative", "No Deletion in Basic Bloom"), detail: t("ডিলিট করলে অন্য কী-র শেয়ার্ড বিট নষ্ট হয়; ডিলিটে Counting Bloom / Cuckoo নাও।", "Use Counting Bloom or Cuckoo filters when deletes are required.") },
      { title: t("Skip List = সরল `O(log n)`", "Redis & LevelDB Favorite"), detail: t("কোনো কঠিন রোটেশন ছাড়াই র‍্যান্ডম লেভেলে ব্যালেন্সড অর্ডার্ড ম্যাপ।", "Express lanes replace AVL/RB rebalancing complexity.") },
      { title: t("Max Flow = Reverse Edge", "Residual Graph Invariant"), detail: t("প্রতিটি `u→v` ফ্লোতে বিপরীত `v→u` ক্যাপাসিটি অবশ্যই বাড়াতে হবে।", "Always update `cap[v][u] += bottleneck`.") },
    ],
    tradeoffColumns: ["Structure / Algo", "Complexity", "Real-World Use"],
    tradeoffs: [
      { label: t("Z-Algo / Manacher", "Z-Algo / Manacher"), c: t("O(n + m) / O(n)", "Exact linear"), rust: t("Pattern / Palindrome", "Zero backtracking"), csharp: t("Bioinformatics & editors", "ReDoS-free search") },
      { label: t("Aho-Corasick", "Aho-Corasick"), c: t("O(text + sum(pat) + matches)", "Single-pass multi"), rust: t("Trie + Failure links", "High memory if huge Σ"), csharp: t("WAF / Malware / Moderation", "Multi-keyword scan") },
      { label: t("Mo's Algorithm", "Mo's Offline"), c: t("O((N + Q)√N)", "Offline only"), rust: t("No updates (static)", "Alternating odd/even r"), csharp: t("Distinct-in-range analytics", "Static batch queries") },
      { label: t("Bloom Filter", "Bloom Filter"), c: t("O(k) hash probes", "Tiny RAM"), rust: t("0% FN, tunable FP", "No naive delete"), csharp: t("RocksDB / Cassandra SSTables", "CDN one-hit-wonder filter") },
      { label: t("Skip List", "Skip List"), c: t("O(log n) avg", "Probabilistic"), rust: t("No tree rotations", "Extra forward pointers"), csharp: t("Redis ZSet / LevelDB", "Lock-friendly maps") },
    ],
    quiz: [
      { id: "dsa-sp-q1", question: t("একটি **Bloom Filter** বললো `'key' -> maybe present`। প্রোডাকশন DB রিড লজিক কী করবে?", "A RocksDB SSTable Bloom Filter returns `true` (maybe present). What happens next?"), options: [t("ডিস্কে SSTable চেক করে নিশ্চিত হতে হবে (কারণ অল্প False Positive সম্ভব!)", "Check the SSTable on disk to confirm (small false-positive rate is possible!)"), t("সরাসরি ধরে নাও কী আছে", "Trust blindly without reading"), t("Bloom Filter মুছে ফেলো", "Drop the filter")], correctIndex: 0, explanation: t("`false` মানে ১০০% নেই (স্কিপ!); `true` মানে ‘সম্ভবত আছে’ → ভেরিফাই করো।", "Only `false` is guaranteed exact.") },
      { id: "dsa-sp-q2", question: t("**Edmonds-Karp Max Flow**-এ বিপরীত এজ `cap[v][u] += f;` আপডেট না করলে কী ঘটে?", "In Edmonds-Karp Max Flow, omitting `cap[v][u] += flow;` causes:"), options: [t("আগের ভুল গ্রিডি অগমেন্টিং পাথ আর কখনো ফিরিয়ে নেওয়া যায় না → ভুল কম Max Flow!", "Algorithm can't cancel suboptimal early paths, under-reporting Max Flow!"), t("সবসময় সঠিক উত্তর দেয়", "Still exact"), t("মেমরি ওভারফ্লো", "OOM")], correctIndex: 0, explanation: t("রেসিডুয়াল রিভার্স এজই ম্যাক্স-ফ্লো-মিন-কাট থিওরেমের মূল চাবিকাঠি।", "Reverse residual edges are mandatory for optimality.") },
      { id: "dsa-sp-q3", question: t("**Manacher's Algorithm**-এ মূল স্ট্রিং `\"abba\"`-কে **`\"^#a#b#b#a#$\"`** বানানো হয় কেন?", "Why does Manacher's transform `\"abba\"` into `\"^#a#b#b#a#$\"`?"), options: [t("জোড় (`abba`) ও বিজোড় (`aba`) — সব প্যালিনড্রোমকেই বিজোড়-দৈর্ঘ্যের একক লুপে আনতে এবং বাউন্ডারি চেক বাদ দিতে!", "Unifies even & odd palindromes into odd centers and stops out-of-bounds checks!"), t("RAM কমানোর জন্য", "Saves RAM"), t("অক্ষর সর্ট করতে", "Sorts chars")], correctIndex: 0, explanation: t("ভিন্ন সেন্টিনেল `^` ও `$` থাকলে `while` লুপে বাউন্ডারি `if` লাগে না।", "Sentinels eliminate edge checks cleanly.") },
      { id: "dsa-sp-q4", question: t("১০,০০০ ব্যানড শব্দ একসাথে একটি ১০ MB চ্যাট লগে খুঁজতে কোন অ্যালগরিদম একক পাসে কাজ করবে?", "Scanning a 10 MB log for 10,000 banned keywords in a single pass favors:"), options: [t("**Aho-Corasick** (`Trie + Failure Links` — মাত্র `O(text + matches)`!)", "**Aho-Corasick** multi-pattern automaton"), t("১০,০০০ বার আলাদা KMP চালানো", "10,000 separate KMP passes"), t("নেস্টেড ব্রুট-ফোর্স লুপ", "Nested loops")], correctIndex: 0, explanation: t("Aho-Corasick এক সাথে সব কীওয়ার্ড ট্র্যাক করে WAF ও অ্যান্টিভাইরাসে চলে।", "Builds one automaton scanning all patterns simultaneously.") },
      { id: "dsa-sp-q5", question: t("কোন কাজে **Mo's Algorithm** সরাসরি ব্যবহার করা **যাবে না**?", "Which requirement breaks standard **Mo's Algorithm**?"), options: [t("অনলাইন রিয়েল-টাইম **পয়েন্ট আপডেটসহ** উত্তর দিতে হলে!", "Online queries interleaved with real-time updates (Mo's requires offline batching)"), t("স্ট্যাটিক অ্যারেতে distinct count", "Distinct counts on static array"), t("সাবঅ্যারে ফ্রিকোয়েন্সি কুয়েরি", "Range mode/frequency")], correctIndex: 0, explanation: t("Mo's কুয়েরিগুলোকে আগে থেকে সর্ট করে; রিয়েল-টাইম আপডেটে Fenwick / Segment Tree লাগে।", "Standard Mo's needs all queries known up front with no mutations.") },
    ],
    furtherReading: [REF_CP_Z, REF_CP_MANACHER, REF_CP_AHO, REF_CP_SQRT, REF_CP_FLOW, REF_WIKI_BLOOM],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি কী-কনসেপ্ট:", "Core concepts:"), terms: [{ term: "Failure Link", meaning: t("Aho-Corasick-এ মিসম্যাচ হলে সবচেয়ে লম্বা বৈধ সাফিক্স নোডে ঝাঁপানো।", "KMP-style fallback pointer inside a multi-pattern Trie.") }, { term: "Residual Capacity", meaning: t("কোনো এজে আর কত ফ্লো পাঠানো বা ফেরত নেওয়া যাবে তার পরিমাণ।", "Remaining forward push or backward cancel capacity.") }, { term: "False Positive", meaning: t("কীটি না থাকা সত্ত্বেও সব `k`টি হ্যাশ বিট অন্য কী দিয়ে `1` থাকা।", "Hash collision tricking a Bloom filter into reporting present.") }] },
      naiveExample: { heading: t("ভুল: Bloom Filter-এ `1` বিট মুছে `0` করা!", "Naive: Clearing Bits to Delete From a Bloom Filter"), intro: t("কী মুছতে বিট `0` করলে একই বিট ব্যবহার করা অন্য বৈধ কী-ও ‘গায়েব’ হয়ে যায়!", "One cleared bit silently breaks membership checks for unrelated keys."), lang: "rust", code: `// BUG: bf.bits[idx / 64] &= !(1u64 << (idx % 64));`, output: `False negative: previously inserted valid key now returns false!`, whyItFailed: [t("ডিলিট লাগলে Counting Bloom Filter (counters per slot) বা Cuckoo Filter নাও।", "Never clear shared bits in a standard Bloom filter.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: Mo's Zig-Zag Sort", "Step 1: Odd-Even Block Optimization"), explain: t("Mo's কম্পারেটরে বিজোড় ব্লকে `r` ছোট→বড় ও জোড় ব্লকে `r` বড়→ছোট সাজালে রাইট পয়েন্টার ফেরত যাওয়ার খরচ অর্ধেক হয়ে যায়!", "Alternating `r` sort order per block cuts right-pointer thrashing nearly in half."), lang: "c", code: `/* if (a.blk != b.blk) return a.blk < b.blk; return (a.blk & 1) ? (a.r < b.r) : (a.r > b.r); */`, output: `~2x faster Mo's runtime in practice`, breakdown: [t("ব্লক সাইজ `B = max(1, (int)sqrt(N))`।", "Avoid division-by-zero when `N` is tiny.")] }],
      traps: [
        { title: t("Trap 1: Deleting From Plain Bloom Filter", "Shared Bit Erasure"), severity: "security", lang: "rust", incorrectCode: `bits[idx / 64] &= !(1u64 << (idx % 64));`, errorOutput: `Violates zero-false-negative invariant!`, correctCode: `// Use Counting Bloom Filter (u8 counters) or Cuckoo Filter`, explanation: t("বিট শেয়ারিংয়ের কারণে সরাসরি ডিলিট নিষিদ্ধ।", "Standard Bloom filters are append-only.") },
        { title: t("Trap 2: Max Flow Missing Reverse Edge", "Un-cancellable Greedy Flow"), severity: "crash", lang: "csharp", incorrectCode: `cap[u, v] -= f; // forgot cap[v, u] += f!`, errorOutput: `Outputs sub-optimal flow (e.g. 1 instead of 2 on classic diamond)!`, correctCode: `cap[u, v] -= f; cap[v, u] += f;`, explanation: t("রিভার্স এজ ছাড়া ফ্লো রিডাইরেক্ট হয় না।", "Always credit residual reverse capacity.") },
        { title: t("Trap 3: Z-Algo Without Unique Sentinel", "Match Bleeds Across Pattern"), severity: "crash", lang: "c", incorrectCode: `// Concatenating pattern + text directly without '#' separator!`, errorOutput: `False matches spanning end-of-pattern into start-of-text`, correctCode: `// Use sentinel '#' guaranteed absent from both strings`, explanation: t("প্যাটার্ন ও টেক্সটের মাঝে আলাদা বিভাজক অক্ষর দাও।", "Separate with a unique sentinel character.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("আরও গভীরে:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** Bloom Filter কেন `100%` নিশ্চিত `NOT present` বলতে পারে? **Senior:** Redis কেন Red-Black Tree-র বদলে **Skip List** বেছে নিয়েছে (range scan `ZRANGE` + সহজ কনকারেন্সি!)? **Staff+:** Max-Flow-Min-Cut থিওরেম দিয়ে **Maximum Bipartite Matching** কীভাবে `Source → Left → Right → Sink` (capacity `1`) গ্রাফে ম্যাপ করবে?", "**Staff+:** Map bipartite matching directly to Max Flow using unit-capacity edges from super-source to super-sink.") }], checklist: [t("Bloom Filter-এ `false` = নিশ্চিত অনুপস্থিত।", "Treated Bloom `false` as exact negative."), t("Max Flow-তে রিভার্স এজ আপডেট চেক।", "Updated reverse residual edges.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: `Longest Palindrome` & Mini Skip List", "Mini Challenge: Bloom Sizing Math"), prompt: t("১ মিলিয়ন কী-তে **১% False Positive** রাখতে আনুমানিক কত বিট (`m ≈ -n·ln(p)/(ln2)²`) ও কয়টি হ্যাশ (`k ≈ (m/n)·ln2`) লাগে হিসাব করো!", "Compute optimal Bloom filter bits `m` and hash count `k` for `n = 1M, p = 0.01` (~9.6 bits/key, `k = 7`)."), hint: t("`1% FP` ≈ মাত্র **~1.2 MB** RAM ১ মিলিয়ন কী-র জন্য!", "1M keys at 1% FP takes roughly 1.2 MB vs tens of MB for a HashSet!"), lang: "rust", sampleSolution: `// m = ceil(-n * ln(p) / (ln(2)^2)) ≈ 9.58M bits (~1.2 MB), k = round((m/n)*ln(2)) = 7`, variationTwists: [{ title: t("Counting Bloom", "Support Deletions"), prompt: t("প্রতিটি বিটের বদলে `u8` কাউন্টার রেখে `remove()` যোগ করো।", "Upgrade bit array to saturating byte counters for safe deletes.") }, { title: t("Bipartite Matching", "Flow Reduction"), prompt: t("ক্লাসিক জব-অ্যাসাইনমেন্ট ম্যাচিংয়ে Edmonds-Karp চালিয়ে ম্যাক্স ম্যাচ বের করো।", "Model job matching as unit-capacity Max Flow.") }] },
      nextBridge: { text: t("অভিনন্দন! এবার দেখো এই B-Tree ও LSM-Tree স্ট্রাকচারগুলো বাস্তব ডেটাবেসের ভেতরে ডিস্ক পেজ ও WAL-এর সাথে কীভাবে কাজ করে!", "Next: inspect how B-Trees, LSM-Trees, and WALs power real disk-backed databases."), nextSlug: "btree-vs-lsm-wal", nextTitle: t("B-Tree vs LSM-Tree & WAL", "B-Tree vs LSM-Tree & WAL") },
    },
  },
];
