import type { LessonData } from "@/types/content";

export const TRACKS_3_TO_5_LESSONS: LessonData[] = [
  {
    slug: "ipv4-tcp-tls-handshake",
    stageId: 3,
    order: 1,
    title: {
      bn: "TCP 3-Way Handshake ও TLS 1.3",
      en: "TCP 3-Way Handshake & TLS 1.3",
    },
    shortTitle: { bn: "TCP & TLS 1.3", en: "TCP & TLS 1.3" },
    summary: {
      bn: "ব্রাউজারে `https://` চাপার পর কীভাবে নির্ভরযোগ্য TCP কানেকশন ও এনক্রিপ্টেড TLS 1.3 চ্যানেল তৈরি হয়।",
      en: "What actually happens on the wire when your browser connects over `https://` — TCP handshake to encrypted TLS 1.3.",
    },
    readMinutes: 8,
    difficulty: "Apprentice",
    prerequisites: ["virtual-memory-address-space"],
    whyItMatters: {
      bn: "API ল্যাটেন্সি, নেটওয়ার্ক টাইমআউট, সার্টিফিকেট এরর এবং HTTPS/mTLS সিকিউরিটি — সবকিছুর মূল এই হ্যান্ডশেকটিই!",
      en: "Latency spikes, connection timeouts, cert errors, and mTLS security all start right inside the TCP & TLS handshakes.",
    },
    mentalModel: {
      heading: { bn: "আগে যোগাযোগ নিশ্চিত করা (TCP), তারপর গোপন কোড সেট করা (TLS)", en: "Agree to Talk (TCP), Then Establish a Secret Key (TLS)" },
      paragraphs: [
        {
          bn: "**TCP 3-Way Handshake (`SYN → SYN-ACK → ACK`)** নিশ্চিত করে যে ক্লায়েন্ট ও সার্ভার দুজনেই শুনতে ও বলতে প্রস্তুত এবং প্যাকেটের ক্রম নম্বর (`seq`) ঠিক আছে।",
          en: "**TCP's 3-way handshake (`SYN → SYN-ACK → ACK`)** synchronizes sequence numbers so bytes arrive reliably and in order.",
        },
        {
          bn: "**TLS 1.3** মাত্র **1-RTT**-তে (পুরনো TLS 1.2 লাগত 2-RTT!) Diffie-Hellman key share ও সার্ভার সার্টিফিকেট যাচাই করে ডেটা এনক্রিপ্টেড করে দেয় — মাঝখানের কেউ (MITM) তা পড়তে বা বদলাতে পারে না।",
          en: "**TLS 1.3** verifies the server certificate and negotiates symmetric session keys in just **1-RTT** (down from 2-RTT in TLS 1.2).",
        },
      ],
      analogy: {
        bn: "TCP হলো 'হ্যালো, শুনতে পাচ্ছ?' 'হ্যাঁ, তুমি?' 'হ্যাঁ!' — আর TLS হলো 'চলো আমরা দুজনেই একটি গোপন ভাষায় কথা বলি!'",
        en: "TCP is confirming the phone line works; TLS is verifying identity and locking the call with a shared secret key.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: ক্লায়েন্ট ও সার্ভার যদি পৃথিবীর দুই প্রান্তে থাকে (১ রাউন্ড-ট্রিপ = 100ms), তবে নতুন HTTPS কানেকশন (`TCP + TLS 1.3`) সেটআপে ডেটা পাঠানোর আগে ন্যূনতম কত ms লাগবে?",
        en: "Think first: if 1 RTT = 100ms, roughly how long does a fresh `TCP + TLS 1.3` handshake take before the first HTTP response arrives?",
      },
      answer: {
        bn: "TCP (1 RTT = 100ms) + TLS 1.3 (1 RTT = 100ms) = **~200ms** (HTTP রিকোয়েস্টের আগেই)! এজন্যই Keep-Alive ও HTTP/3 (QUIC) এত জনপ্রিয়।",
        en: "TCP (1 RTT) + TLS 1.3 (1 RTT) = **~200ms** before application data even starts — which is why Keep-Alive and QUIC/HTTP3 matter!",
      },
    },
    visualizerId: "tcp-tls",
    visualizerIntro: {
      bn: "নিচের স্টেপগুলো চালিয়ে দেখো প্রতিটি প্যাকেট (`SYN`, `SYN-ACK`, `ACK`, `ClientHello`, `ServerHello`, `HTTPS Data`) কীভাবে ক্লায়েন্ট ও সার্ভারের মধ্যে যাতায়াত করে!",
      en: "Step through the wire exchange from TCP `SYN` to TLS 1.3 `ClientHello`/`ServerHello` to encrypted HTTPS traffic.",
    },
    codeExample: {
      title: { bn: "সিম্পল TCP কানেক্ট (3টি ভাষায়)", en: "Opening a TCP connection (3 languages)" },
      description: {
        bn: "অ্যাপ্লিকেশন কোডে একটি লাইন লিখলেও নিচে OS কার্নেল পুরো 3-way handshake সম্পন্ন করে।",
        en: "A single connect call triggers the OS network stack to perform the full TCP handshake.",
      },
      c: {
        code: `#include <sys/socket.h>
#include <netinet/in.h>
#include <arpa/inet.h>
#include <unistd.h>

int main(void) {
    int fd = socket(AF_INET, SOCK_STREAM, 0);
    struct sockaddr_in addr = { .sin_family = AF_INET, .sin_port = htons(443) };
    inet_pton(AF_INET, "1.1.1.1", &addr.sin_addr);
    if (connect(fd, (struct sockaddr *)&addr, sizeof(addr)) == 0) {
        // TCP 3-way handshake complete! (TLS would wrap fd next)
    }
    close(fd);
    return 0;
}`,
        note: { bn: "`htons(443)` পোর্ট নম্বরকে host byte order থেকে **network byte order (Big-Endian)**-এ রূপান্তর করে!", en: "`htons(443)` converts the port to Big-Endian network byte order!" },
        runCmd: "gcc tcp.c -o tcp && ./tcp  # (Linux/WSL/POSIX sockets)",
      },
      rust: {
        code: `use std::net::TcpStream;

fn main() -> std::io::Result<()> {
    let _stream = TcpStream::connect("1.1.1.1:443")?;
    println!("TCP handshake succeeded!");
    Ok(())
} // socket automatically closes on drop!`,
        note: { bn: "Rust-এর `TcpStream` scope শেষ হলে নিজে থেকেই socket বন্ধ করে দেয় — file descriptor leak অসম্ভব!", en: "`TcpStream` closes the OS socket automatically on drop — zero fd leaks." },
        runCmd: "rustc tcp.rs -o tcp.exe && ./tcp.exe",
      },
      csharp: {
        code: `using System.Net.Sockets;

using var client = new TcpClient();
await client.ConnectAsync("1.1.1.1", 443);
Console.WriteLine("TCP handshake succeeded!");
// 'using' ensures deterministic socket disposal (SslStream adds TLS 1.3)`,
        note: { bn: "C#-এ নেটওয়ার্ক সকেট unmanaged OS resource — তাই সবসময় `using` (`IDisposable`) দিয়ে ক্লিনআপ করতে হয়!", en: "Always wrap sockets in `using` (`IDisposable`) to release OS handles immediately instead of waiting for GC." },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: { bn: "TLS = Confidentiality + Integrity + Identity", en: "3 Guarantees of TLS" }, detail: { bn: "এনক্রিপশন (গোপনীয়তা), HMAC/AEAD (বিকৃতি রোধ), এবং X.509 সার্টিফিকেট (সঠিক সার্ভার পরিচয়)।", en: "Encryption, tamper-proofing (AEAD), and server identity via X.509 certificates." } },
    ],
    tradeoffs: [
      {
        label: { bn: "Socket Cleanup", en: "Socket Cleanup" },
        c: { bn: "ম্যানুয়াল `close(fd)`", en: "Manual `close(fd)`" },
        rust: { bn: "অটোমেটিক `Drop`", en: "Automatic via `Drop`" },
        csharp: { bn: "`using` / `IDisposable`", en: "Deterministic via `using`" },
      },
    ],
    quiz: [
      {
        id: "q-tcp-1",
        question: { bn: "TCP 3-Way Handshake-এর সঠিক ক্রম কোনটি?", en: "What is the exact sequence of a TCP 3-way handshake?" },
        options: [
          { bn: "`ACK → SYN → FIN`", en: "`ACK → SYN → FIN`" },
          { bn: "`SYN → SYN-ACK → ACK`", en: "`SYN → SYN-ACK → ACK`" },
          { bn: "`GET → 200 OK → CLOSE`", en: "`GET → 200 OK → CLOSE`" },
        ],
        correctIndex: 1,
        explanation: { bn: "ক্লায়েন্ট `SYN` পাঠায়, সার্ভার `SYN-ACK` দেয়, এবং ক্লায়েন্ট `ACK` পাঠালেই কানেকশন ESTABLISHED হয়।", en: "Client sends `SYN`, server responds `SYN-ACK`, client confirms with `ACK`." },
      },
    ],
    furtherReading: [
      { title: "Cryptography and Network Security", author: "William Stallings", section: { bn: "Web Security / TLS & Certificates", en: "Web Security / TLS & Certificates" } },
      { title: "Beej's Guide to Network Programming", author: "Brian Hall", section: { bn: "Client-Server Sockets", en: "Client-Server Sockets" }, isFree: true, url: "https://beej.us/guide/bgnet/" },
    ],
  },
  {
    slug: "btree-vs-lsm-wal",
    stageId: 4,
    order: 1,
    title: { bn: "B-Tree বনাম LSM-Tree ও WAL", en: "B-Tree vs LSM-Tree & WAL" },
    shortTitle: { bn: "B-Tree vs LSM", en: "B-Tree vs LSM" },
    summary: { bn: "Postgres/MySQL কেন **B-Tree** ব্যবহার করে আর RocksDB/Cassandra কেন **LSM-Tree** — এবং পাওয়ার চলে গেলেও WAL কীভাবে ডেটা বাঁচায়।", en: "Why Postgres/MySQL pick **B-Trees**, why RocksDB/Cassandra pick **LSM-Trees**, and how WAL survives crashes." },
    readMinutes: 9,
    difficulty: "Practitioner",
    prerequisites: ["paging-and-tlb"],
    whyItMatters: {
      bn: "রাইট-হেভি সিস্টেমে ভুল ডেটাবেস বাছাই করলে ডিস্ক I/O ১০× বেড়ে যায়! স্টোরেজ ইঞ্জিন জানলে সিস্টেম ডিজাইন ও পারফরম্যান্স টিউনিংয়ে কখনো অন্ধ অনুমান করতে হবে না।",
      en: "Choosing the wrong storage engine hurts write latency and SSD wear by orders of magnitude. Every serious backend architect understands this trade-off.",
    },
    mentalModel: {
      heading: { bn: "ইন-প্লেস আপডেট (B-Tree) বনাম অ্যাপেন্ড-অনলি নোটবুক (LSM-Tree)", en: "In-Place Edits (B-Tree) vs Append-Only Notebook (LSM-Tree)" },
      paragraphs: [
        { bn: "**B-Tree** ফিক্সড-সাইজ পেজে (যেমন 4–16 KB) ডেটা রাখে এবং আপডেটের সময় ডিস্কে সরাসরি সেই পেজেই পরিবর্তন করে (read দ্রুত, random write বেশি)।", en: "**B-Trees** update fixed-size pages (4–16 KB) in place on disk — great for fast predictable reads, more random writes." },
        { bn: "**LSM-Tree** প্রতিটি রাইট আগে **Write-Ahead Log (WAL)**-এ অ্যাপেন্ড করে ও মেমোরির **MemTable**-এ রাখে। ফুল হলে সিকোয়েনশিয়াল **SSTable** হিসেবে ডিস্কে ফ্লাশ করে এবং পরে ব্যাকগ্রাউন্ডে **Compaction** চালায়।", en: "**LSM-Trees** append every write to a **WAL** + in-memory **MemTable**, flush sorted **SSTables** sequentially, and merge them via background **compaction**." },
      ],
      analogy: { bn: "B-Tree হলো ফাইলের নির্দিষ্ট পাতায় গিয়ে ইরেজার দিয়ে লেখা বদলানো; LSM-Tree হলো সবসময় খাতার শেষে নতুন লাইন যোগ করা, আর রাতে খাতাটা গুছিয়ে নেওয়া!", en: "B-Tree erases and rewrites the page in place; LSM-Tree appends to the end of the journal and tidies up later (compaction)." },
    },
    predictPuzzle: {
      prompt: {
        bn: "ভাবো: Write-Ahead Log (WAL) ছাড়া যদি `MemTable` মেমোরিতে থাকা অবস্থায় হঠাৎ পাওয়ার চলে যায়, কী হবে?",
        en: "Without a WAL, what happens if power fails while recent writes only exist in the in-memory `MemTable`?",
      },
      answer: { bn: "RAM ভোলাটাইল — সব আনফ্লাশড ডেটা চিরতরে হারিয়ে যাবে! তাই WAL-এ আগে `fsync` করা ছাড়া কখনোই 'success' বলা হয় না।", en: "RAM is volatile — every unflushed write vanishes! That's why databases append and `fsync` the WAL before acknowledging writes." },
    },
    visualizerId: "btree-lsm",
    visualizerIntro: {
      bn: "একই ৩টি Write (`SET k=1`, `SET k=2`, `UPDATE k=9`) **B-Tree** এবং **LSM-Tree** মোডে চালিয়ে পার্থক্য দেখো!",
      en: "Send writes and trigger compaction to compare B-Tree in-place page updates with LSM-Tree WAL + MemTable + SSTable flushes.",
    },
    codeExample: {
      title: { bn: "অ্যাপেন্ড-অনলি WAL রাইট (Durability প্যাটার্ন)", en: "Append-only WAL write pattern" },
      description: { bn: "একটি রেকর্ড আগে ফাইলে অ্যাপেন্ড করে ডিস্কে `fsync` নিশ্চিত করা।", en: "Append a key/value entry and flush durably to disk before confirming success." },
      c: {
        code: `#include <stdio.h>
#include <unistd.h>

void wal_append(FILE *wal, const char *k, const char *v) {
    fprintf(wal, "SET %s %s\\n", k, v);
    fflush(wal);          // C stdio buffer -> OS kernel
    fsync(fileno(wal));   // OS cache -> physical SSD/disk!
}`,
        note: { bn: "`fflush()` শুধু C বাফার খালি করে; সত্যিকারের ক্র্যাশ সেফটির জন্য `fsync()` দিয়ে ডিস্কে নামাতে হয়!", en: "`fflush()` only clears the user-space buffer — `fsync()` guarantees the bytes hit durable storage." },
        runCmd: "gcc -c wal.c",
      },
      rust: {
        code: `use std::fs::File;
use std::io::Write;

fn wal_append(wal: &mut File, k: &str, v: &str) -> std::io::Result<()> {
    writeln!(wal, "SET {k} {v}")?;
    wal.sync_data() // durable fsync equivalent!
}`,
        note: { bn: "`?` অপারেটর যেকোনো I/O এরর সাথে সাথে কলারের কাছে ফেরত পাঠায় — কোনো নীরব ডেটা লস নেই!", en: "Rust forces explicit error handling with `?` so a failed disk write never goes silently ignored." },
        runCmd: "rustc --crate-type lib wal.rs",
      },
      csharp: {
        code: `using System.IO;

static void WalAppend(FileStream wal, string k, string v)
{
    var bytes = System.Text.Encoding.UTF8.GetBytes($"SET {k} {v}\\n");
    wal.Write(bytes);
    wal.Flush(flushToDisk: true); // OS fsync!
}`,
        note: { bn: "`Flush(flushToDisk: true)` নিশ্চিত করে যে ডেটা শুধু OS পেজ ক্যাশে নয়, ফিজিক্যাল ডিস্কে লেখা হয়েছে।", en: "Pass `flushToDisk: true` so .NET triggers the OS `fsync`/`FlushFileBuffers` for true durability." },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: { bn: "Read vs Write Amplification", en: "Read vs Write Amplification" }, detail: { bn: "B-Tree = রিড দ্রুত, Write Amplification বেশি; LSM-Tree = রাইট সুপার-ফাস্ট, Bloom Filter না থাকলে রিড ধীর।", en: "B-Trees optimize read latency; LSM-Trees optimize write throughput (using Bloom filters to speed up reads)." } },
    ],
    tradeoffs: [
      {
        label: { bn: "Ideal Workload", en: "Ideal Workload" },
        c: { bn: "Custom WAL/page engine", en: "Custom low-level engines (SQLite)" },
        rust: { bn: "Embedded KV engines (sled/rocks)", en: "High-speed safe storage engines" },
        csharp: { bn: "App-layer event logs/EF Core", en: "Service data access & event stores" },
      },
    ],
    quiz: [
      {
        id: "q-lsm-1",
        question: { bn: "LSM-Tree-তে Write-Ahead Log (WAL)-এর মূল কাজ কী?", en: "What is the primary purpose of a WAL in an LSM-Tree?" },
        options: [
          { bn: "ক্র্যাশ হলে মেমোরির আনফ্লাশড ডেটা রিকভার করা (Durability)", en: "Recover unflushed MemTable writes after a crash (durability)" },
          { bn: "ছবি কম্প্রেস করা", en: "Compress images" },
          { bn: "HTML রেন্ডার করা", en: "Render HTML templates" },
        ],
        correctIndex: 0,
        explanation: { bn: "WAL-এ অ্যাপেন্ড করা ডেটা রিস্টার্টে রিপ্লে করে হারিয়ে যাওয়া MemTable পুনর্গঠন করা হয়।", en: "Replaying the WAL rebuilds any in-memory writes lost during a crash." },
      },
    ],
    furtherReading: [
      { title: "Database Internals", author: "Alex Petrov", section: { bn: "Ch 2 (B-Trees) & Ch 7 (LSM-Trees)", en: "Ch 2 (B-Trees) & Ch 7 (LSM-Trees)" } },
      { title: "Designing Data-Intensive Applications", author: "Martin Kleppmann", section: { bn: "Ch 3 — Storage and Retrieval", en: "Ch 3 — Storage and Retrieval" } },
    ],
  },
  {
    slug: "consistent-hashing-ring",
    stageId: 5,
    order: 1,
    title: { bn: "Consistent Hashing ও Virtual Nodes", en: "Consistent Hashing & Virtual Nodes" },
    shortTitle: { bn: "Consistent Hashing", en: "Consistent Hashing" },
    summary: { bn: "ক্লাস্টারে নতুন সার্ভার যোগ/বাদ দিলেও কীভাবে ~৮০% ক্যাশ মিস না হয়ে মাত্র `K/N` কী সরে!", en: "How distributed caches add or remove servers while only remapping ~`K/N` keys instead of causing a stampede." },
    readMinutes: 8,
    difficulty: "Practitioner",
    prerequisites: ["ipv4-tcp-tls-handshake"],
    whyItMatters: { bn: "Redis Cluster, DynamoDB, Cassandra, Discord ও CDN — সব বড় সিস্টেমের শার্টিংয়ের মূল কৌশল এটি!", en: "Core building block behind DynamoDB, Cassandra, Redis clusters, CDNs, and load balancers." },
    mentalModel: {
      heading: { bn: "একটি ঘড়ির ডায়াল (0° থেকে 360° Hash Ring)", en: "A Clock-Face Hash Ring (0° to 360°)" },
      paragraphs: [
        { bn: "সাধারণ `hash(key) % N`-এ `N` বদলালেই প্রায় সব ডেটার ঠিকানা বদলে যায়! কিন্তু **Consistent Hashing**-এ সার্ভার ও কী দুটোই একটি বৃত্তে (Ring) বসানো হয় — প্রতিটি কী ঘড়ির কাঁটার দিকে (clockwise) প্রথম যে সার্ভারটি পায় সেখানেই যায়।", en: "Naive `hash(key) % N` breaks nearly every assignment when `N` changes. On a **hash ring**, each key walks clockwise to the first server it meets." },
        { bn: "সার্ভারগুলো যেন সমান লোড পায় সেজন্য প্রতিটি ফিজিক্যাল সার্ভারকে বৃত্তে অনেকগুলো **Virtual Nodes (vnodes)** হিসেবে বসানো হয়।", en: "**Virtual nodes** scatter each physical machine across multiple ring positions to prevent uneven hotspots." },
      ],
      analogy: { bn: "একটি গোল টেবিলে নতুন চেয়ার বসালে শুধু পাশের চেয়ারের দুয়েকজন একটু সরে — পুরো টেবিলের সবাইকে জায়গা বদলাতে হয় না!", en: "Adding a chair to a round table only shifts the immediate neighbor — not the entire room." },
    },
    visualizerId: "consistent-hashing",
    visualizerIntro: {
      bn: "**Add Node** বা **Remove Node** চেপে দেখো কতগুলো কী-এর মালিকানা বদলায় (naive modulo-এর তুলনায় অনেক কম!)।",
      en: "Add or remove servers on the ring and watch how few keys migrate compared to naive `% N` hashing.",
    },
    codeExample: {
      title: { bn: "Consistent Hash Ring লুকআপ (Binary Search)", en: "Consistent Hash Ring lookup" },
      description: { bn: "একটি সাজানো রিং অ্যারে থেকে ঘড়ির কাঁটার দিকে প্রথম সার্ভারটি খুঁজে বের করা (`O(log N)`)।", en: "Find the first clockwise server on a sorted ring in `O(log N)`." },
      c: {
        code: `// Sorted ring angles: e.g. [30, 120, 240, 310]
int find_node(const int *ring, int n, int key_hash) {
    int lo = 0, hi = n - 1, ans = 0;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (ring[mid] >= key_hash) { ans = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    return ans; // wraps around to 0 if past last node!
}`,
        note: { bn: "`(lo + hi) / 2` না লিখে `lo + (hi - lo) / 2` লেখা নিরাপদ — এতে বড় সূচকে integer overflow হয় না!", en: "Use `lo + (hi - lo) / 2` to avoid signed integer overflow on large arrays." },
        runCmd: "gcc -c ring.c",
      },
      rust: {
        code: `use std::collections::BTreeMap;

fn pick_node<'a>(ring: &'a BTreeMap<u32, &'a str>, key_hash: u32) -> Option<&&'a str> {
    ring.range(key_hash..)
        .next()
        .or_else(|| ring.iter().next()) // wrap around clockwise!
        .map(|(_, node)| node)
}`,
        note: { bn: "Rust-এর `BTreeMap::range(key_hash..)` এক লাইনেই নিখুঁত `O(log N)` clockwise wrap-around লুকআপ দেয়!", en: "`BTreeMap::range(key_hash..)` gives an idiomatic `O(log N)` clockwise lookup with wrap-around." },
        runCmd: "rustc --crate-type lib ring.rs",
      },
      csharp: {
        code: `using System;
using System.Collections.Generic;

static string PickNode(List<(uint Hash, string Node)> ring, uint keyHash)
{
    int idx = ring.BinarySearch((keyHash, ""));
    if (idx < 0) idx = ~idx;          // bitwise complement = next larger slot
    if (idx == ring.Count) idx = 0;   // wrap clockwise to start
    return ring[idx].Node;
}`,
        note: { bn: "C#-এর `BinarySearch` ম্যাচ না পেলে নেগেটিভ মান দেয়; `~idx` ঠিক পরের বড় এলিমেন্টের ইনডেক্স জানিয়ে দেয়!", en: "`.BinarySearch()` returns the bitwise complement `~idx` of the next clockwise node when there's no exact hit." },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: { bn: "শুধু ~`K/N` কী মুভ করে", en: "Minimal Disruption" }, detail: { bn: "নোড বাড়ানো বা ক্র্যাশ করলে পুরো ক্যাশ ঠান্ডা (cold) হয় না — ব্যাকএন্ড ডেটাবেস বেঁচে যায়!", en: "Adding or losing a node only migrates a tiny fraction of keys, avoiding cache stampedes." } },
    ],
    tradeoffs: [
      {
        label: { bn: "Lookup Structure", en: "Lookup Structure" },
        c: { bn: "Sorted array + manual bsearch", en: "Sorted array + binary search" },
        rust: { bn: "`BTreeMap::range()`", en: "`BTreeMap::range()`" },
        csharp: { bn: "`List` + `BinarySearch` / `SortedDictionary`", en: "`List` + `BinarySearch`" },
      },
    ],
    quiz: [
      {
        id: "q-ch-1",
        question: { bn: "Consistent Hashing-এ Virtual Nodes (vnodes) কেন ব্যবহার করা হয়?", en: "Why do systems add virtual nodes to a consistent hash ring?" },
        options: [
          { bn: "সার্ভারগুলোর মধ্যে ডেটা/লোড আরও সমানভাবে ভাগ করার জন্য (hotspot কমানো)", en: "To balance key distribution evenly and reduce hotspots" },
          { bn: "IP অ্যাড্রেস লুকানোর জন্য", en: "To hide server IP addresses" },
          { bn: "পাসওয়ার্ড এনক্রিপ্ট করার জন্য", en: "To encrypt passwords" },
        ],
        correctIndex: 0,
        explanation: { bn: "অল্প ফিজিক্যাল নোড থাকলে রিং অসম হয়ে যেতে পারে; vnodes ব্যবহার করলে পরিসংখ্যানগতভাবে লোড সমান হয়।", en: "Many virtual points per physical server smooth out uneven ring gaps." },
      },
    ],
    furtherReading: [
      { title: "System Design Interview (Vol. 1)", author: "Alex Xu", section: { bn: "Ch 5 — Design Consistent Hashing", en: "Ch 5 — Design Consistent Hashing" } },
      { title: "Designing Data-Intensive Applications", author: "Martin Kleppmann", section: { bn: "Ch 6 — Partitioning", en: "Ch 6 — Partitioning" } },
    ],
  },
  {
    slug: "api-rate-limiter",
    stageId: 5,
    order: 2,
    title: { bn: "API Rate Limiter (Token Bucket)", en: "API Rate Limiter (Token Bucket)" },
    shortTitle: { bn: "Rate Limiter", en: "Rate Limiter" },
    summary: { bn: "বট/DoS ফ্লাড এবং AI/LLM টোকেন বিল বিস্ফোরণ ঠেকাতে **Token Bucket** কীভাবে কাজ করে — লাইভ রিকোয়েস্ট সিমুলেটরসহ!", en: "Stop abusive bursts, DoS floods, and runaway LLM API bills using a **Token Bucket** rate limiter." },
    readMinutes: 7,
    difficulty: "Apprentice",
    prerequisites: ["ipv4-tcp-tls-handshake"],
    whyItMatters: { bn: "একই কনসেপ্ট সিস্টেম ডিজাইন ও সাইবার সিকিউরিটি — দুই জায়গাতেই অপরিহার্য! (OWASP API4 & LLM10: Unbounded Consumption।)", en: "Essential in both System Design and Security (OWASP API4 & LLM10: Unbounded Consumption)." },
    mentalModel: {
      heading: { bn: "একটি বালতি যেখানে নিয়মিত টোকেন পড়ে", en: "A Bucket That Refills at a Steady Rate" },
      paragraphs: [
        { bn: "ধরো তোমার বালতির ধারণক্ষমতা (Capacity) = **৫ টোকেন**, আর প্রতি সেকেন্ডে **১ টোকেন** নতুন করে জমা হয়। প্রতিটি API রিকোয়েস্ট ১টি টোকেন খরচ করে!", en: "Imagine a bucket holding up to **5 tokens**, refilling at **1 token/sec**. Each request consumes 1 token." },
        { bn: "টোকেন থাকলে **200 OK**, শেষ হয়ে গেলে **429 Too Many Requests**! এতে স্বাভাবিক burst অনুমোদিত হয়, কিন্তু অনন্ত ফ্লাড সাথে সাথে ব্লক হয়।", en: "If tokens exist → **200 OK**; empty → **429 Too Many Requests**. Small bursts pass cleanly while sustained floods get blocked." },
      ],
      analogy: { bn: "মোবাইল গেমের এনার্জি বারের মতো — জমে থাকলে একসাথে ৫টা খেলা যায়, তারপর রিফিল হওয়া পর্যন্ত অপেক্ষা!", en: "Just like a game stamina bar: spend bursts while full, then throttle down to the refill rate." },
    },
    visualizerId: "rate-limiter",
    visualizerIntro: {
      bn: "**Send Request** বা **Send Burst (3x)** চেপে দেখো টোকেন কীভাবে কমে, কখন `429 Blocked` আসে, আর **Refill (+1)** করলে কীভাবে আবার চালু হয়!",
      en: "Fire single requests or 3x bursts to see tokens drain, trigger `429 Too Many Requests`, and refill over time.",
    },
    codeExample: {
      title: { bn: "থ্রেড-সেফ Token Bucket লজিক", en: "Token Bucket core logic" },
      description: { bn: "প্রতিটি রিকোয়েস্টে সময় দেখে টোকেন রিফিল করে সিদ্ধান্ত নাও (`true` = 200 OK, `false` = 429)।", en: "Lazy refill on each check — no background timer needed!" },
      c: {
        code: `typedef struct { double tokens, cap, rate, last_sec; } Bucket;

int allow_req(Bucket *b, double now_sec) {
    double add = (now_sec - b->last_sec) * b->rate;
    b->tokens = (b->tokens + add > b->cap) ? b->cap : b->tokens + add;
    b->last_sec = now_sec;
    if (b->tokens >= 1.0) { b->tokens -= 1.0; return 1; }
    return 0; // HTTP 429!
}`,
        note: { bn: "মাল্টি-থ্রেড সার্ভারে `allow_req`-কে অবশ্যই `mutex` দিয়ে ঘিরতে হবে, নাহলে race condition-এ অতিরিক্ত রিকোয়েস্ট ঢুকে যাবে!", en: "Protect the bucket with a mutex (or atomic CAS) across threads, or Redis Lua scripts across multiple servers." },
        runCmd: "gcc -c limiter.c",
      },
      rust: {
        code: `struct Bucket { tokens: f64, cap: f64, rate: f64, last_sec: f64 }

impl Bucket {
    fn allow(&mut self, now_sec: f64) -> bool {
        self.tokens = (self.tokens + (now_sec - self.last_sec) * self.rate).min(self.cap);
        self.last_sec = now_sec;
        if self.tokens >= 1.0 { self.tokens -= 1.0; true } else { false }
    }
}`,
        note: { bn: "`&mut self` নেওয়ায় Rust নিশ্চিত করে যে `Mutex<Bucket>` ছাড়া একাধিক থ্রেড একসাথে এটি কল করতেই পারবে না!", en: "Because `allow` takes `&mut self`, Rust guarantees thread-safe access when wrapped in `Mutex<Bucket>`." },
        runCmd: "rustc --crate-type lib limiter.rs",
      },
      csharp: {
        code: `// .NET 7+ has built-in System.Threading.RateLimiting!
// Conceptual lazy refill:
sealed class TokenBucket(double cap, double rate)
{
    private double _tokens = cap;
    private long _lastTicks = Environment.TickCount64;
    private readonly object _sync = new();

    public bool Allow()
    {
        lock (_sync)
        {
            long now = Environment.TickCount64;
            _tokens = Math.Min(cap, _tokens + (now - _lastTicks) / 1000.0 * rate);
            _lastTicks = now;
            if (_tokens < 1) return false;
            _tokens -= 1;
            return true;
        }
    }
}`,
        note: { bn: "প্রোডাকশন ASP.NET Core-এ সরাসরি বিল্ট-ইন `AddRateLimiter()` middleware + `TokenBucketRateLimiter` ব্যবহার করা সেরা!", en: "In production ASP.NET Core, use the built-in `System.Threading.RateLimiting` middleware (and Redis for multi-instance limits)." },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: { bn: "IP ছাড়াও User/Token Quota", en: "Limit by Identity & Cost" }, detail: { bn: "AI API-তে শুধু রিকোয়েস্ট সংখ্যা নয়, **প্রতি ইউজার Token/Cost budget** সীমাবদ্ধ করা জরুরি!", en: "For LLM gateways, rate-limit by both request count AND token/cost budget." } },
    ],
    tradeoffs: [
      {
        label: { bn: "Distributed Deploy", en: "Distributed Deploy" },
        c: { bn: "Local RAM / custom shared store", en: "Per-process memory" },
        rust: { bn: "Tokio + Redis Lua script", en: "Async Redis Lua atomic check" },
        csharp: { bn: "ASP.NET Core RateLimiter + Redis", en: "Built-in middleware + Redis" },
      },
    ],
    quiz: [
      {
        id: "q-rl-1",
        question: { bn: "Rate Limit অতিক্রম করলে API-এর কোন স্ট্যান্ডার্ড HTTP স্ট্যাটাস কোড ফেরত দেওয়া উচিত?", en: "Which standard HTTP status code should a rate limiter return when blocking excess traffic?" },
        options: [
          { bn: "`404 Not Found`", en: "`404 Not Found`" },
          { bn: "`429 Too Many Requests`", en: "`429 Too Many Requests`" },
          { bn: "`500 Internal Server Error`", en: "`500 Internal Server Error`" },
        ],
        correctIndex: 1,
        explanation: { bn: "`429 Too Many Requests` (সাথে `Retry-After` হেডার) ক্লায়েন্টকে পরিষ্কারভাবে জানায় কখন আবার চেষ্টা করতে হবে।", en: "Return `429` alongside a `Retry-After` header so well-behaved clients back off cleanly." },
      },
    ],
    furtherReading: [
      { title: "System Design Interview (Vol. 1)", author: "Alex Xu", section: { bn: "Ch 4 — Design a Rate Limiter", en: "Ch 4 — Design a Rate Limiter" } },
      { title: "OWASP Top 10 for LLM Applications", author: "OWASP", section: { bn: "LLM10 — Unbounded Consumption", en: "LLM10 — Unbounded Consumption" }, isFree: true, url: "https://owasp.org/www-project-top-10-for-large-language-model-applications/" },
    ],
  },
];
