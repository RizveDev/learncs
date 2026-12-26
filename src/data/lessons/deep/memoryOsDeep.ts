import type { DeepChapterContent } from "@/types/content";

export const MEMORY_OS_DEEP_MAP: Record<string, DeepChapterContent> = {
  "bytes-and-addresses": {
    primer: {
      title: {
        bn: "শুরু করার আগে ৫টি মৌলিক শব্দ",
        en: "Five Core Terms Before Reading Raw Memory",
      },
      intro: {
        bn: "যেকোনো ফাইল ফরম্যাট, নেটওয়ার্ক প্যাকেট বা C/Rust স্ট্রাকচার বুঝতে গেলে নিচের ৫টি ধারণা স্পষ্ট থাকতে হবে—সব কম্পিউটার মেমোরি এদের ওপরই দাঁড়িয়ে।",
        en: "Every binary protocol, file format, and struct layout reduces to these five primitives. Nail them down and raw memory stops feeling opaque.",
      },
      terms: [
        {
          term: "Bit & Byte (8 bits)",
          meaning: {
            bn: "১টি **bit** মানে `0` বা `1`। ৮টি bit মিলে হয় ১ **byte** (`0` থেকে `255`), যা RAM-এর সবচেয়ে ছোট addressable একক।",
            en: "A **bit** is a single `0` or `1`. Eight bits form one **byte** (`0..255`), the smallest individually addressable slot in modern RAM.",
          },
        },
        {
          term: "Hexadecimal (0x00..0xFF)",
          meaning: {
            bn: "প্রতিটি হেক্স ডিজিট ঠিক ৪ বিট (একটি nibble) দেখায়; তাই ২টি হেক্স ডিজিট (`0x78`, `0xFF`) মিলে হুবহু ১ বাইট বোঝায়।",
            en: "Each hex digit encodes exactly 4 bits (one nibble), so two hex digits (`0x78`, `0xFF`) always map cleanly to 1 full byte.",
          },
        },
        {
          term: "Endianness (LE vs BE)",
          meaning: {
            bn: "একাধিক বাইটের সংখ্যা RAM-এ কোন ক্রমে বসবে: **Little-Endian** (x86/ARM) ছোট বাইট আগে রাখে; **Big-Endian** বড় বাইট আগে রাখে।",
            en: "Byte ordering for multi-byte numbers: **Little-Endian** (x86/ARM) places the least-significant byte at the lowest address; **Big-Endian** places the most-significant byte first.",
          },
        },
        {
          term: "Alignment & Padding",
          meaning: {
            bn: "CPU দ্রুত পড়ার জন্য ৪-বাইট `int` ৪-এর গুণিতক ঠিকানায় চায়। তা মেলাতে কম্পাইলার স্ট্রাক্টের মাঝে ফাঁকা **padding bytes** ঢোকায়।",
            en: "CPUs fetch 4-byte ints fastest from addresses divisible by 4. Compilers insert invisible **padding bytes** inside structs to satisfy these alignment boundaries.",
          },
        },
        {
          term: "Network Byte Order",
          meaning: {
            bn: "TCP/IP ও অধিকাংশ নেটওয়ার্ক প্রটোকলের সর্বজনীন নিয়ম হলো **Big-Endian**—তাই প্যাকেট পাঠানোর আগে `htons`/`htonl` বা `BinaryPrimitives` দিয়ে রূপান্তর করতে হয়।",
            en: "The universal wire convention for TCP/IP headers is **Big-Endian**—requiring explicit conversion via `htons`/`htonl`, `to_be_bytes()`, or `BinaryPrimitives`.",
          },
        },
      ],
    },

    naiveExample: {
      heading: {
        bn: "প্রথম চেষ্টা: স্ট্রাক্ট সরাসরি নেটওয়ার্কে পাঠানো (`sizeof` ফাঁদ!)",
        en: "First Attempt: Sending a Raw C Struct Over the Network (`sizeof` Trap!)",
      },
      intro: {
        bn: "ধরো ৭-বাইটের একটি বাইনারি হেডার (`1 + 4 + 2 = 7` বাইট) বানিয়ে সরাসরি সকেটে পাঠাতে চাই। অনেকেই `sizeof(PacketHeader)` ৭ ধরে নেয়—কিন্তু রান করলেই চমকে যাবে!",
        en: "Suppose you define a 7-byte protocol header (`1 + 4 + 2 = 7` bytes) and try to blast it straight onto a socket. Beginners expect `sizeof(PacketHeader) == 7`, yet C prints something very different!",
      },
      lang: "c",
      code: `#include <stdio.h>
#include <stdint.h>
#include <stddef.h>

struct PacketHeader {
    uint8_t  tag;    // 1 byte
    uint32_t length; // 4 bytes
    uint16_t flags;  // 2 bytes
};

int main(void) {
    struct PacketHeader h = { 0x01, 0x12345678, 0x00A5 };
    printf("Expected bytes: 7\\n");
    printf("Actual sizeof:  %zu\\n", sizeof(h));
    printf("Offsets -> tag:%zu, length:%zu, flags:%zu\\n",
           offsetof(struct PacketHeader, tag),
           offsetof(struct PacketHeader, length),
           offsetof(struct PacketHeader, flags));
    return 0;
}`,
      output: `Expected bytes: 7
Actual sizeof:  12
Offsets -> tag:0, length:4, flags:8`,
      whyItFailed: [
        {
          bn: "`uint32_t length`-এর ৪-বাইট অ্যালাইনমেন্ট মেলাতে কম্পাইলার `tag`-এর পর **৩ বাইট ফাঁকা padding** ঢুকিয়েছে (অফসেট `1..3`), আর স্ট্রাক্টের মোট সাইজ ৪-এর গুণিতক করতে শেষে আরও **২ বাইট trailing padding** যোগ করেছে (`10..11`)!",
          en: "To align `uint32_t length` on a 4-byte boundary, the compiler inserted **3 padding bytes** after `tag` (offsets `1..3`) plus **2 trailing bytes** (`10..11`) so arrays of `PacketHeader` stay 4-byte aligned.",
        },
        {
          bn: "এই স্ট্রাক্ট সরাসরি `send()` করলে ৭ বাইটের বদলে ১২ বাইট (যার ৫ বাইট অজানা আবর্জনা ডেটা!) চলে যাবে—আরেক পাশের পার্সার সম্পূর্ণ ভেঙে পড়বে।",
          en: "Passing `&h` straight to `send()` transmits 12 bytes—including 5 uninitialized padding bytes that can even leak stack secrets—breaking the receiver's parser.",
        },
        {
          bn: "তাছাড়া Little-Endian মেশিনে `length` (`0x12345678`) RAM-এ `78 56 34 12` হয়ে আছে, কিন্তু নেটওয়ার্ক প্রটোকল চায় Big-Endian (`12 34 56 78`)!",
          en: "Worse, on little-endian CPUs `length` sits in RAM as `78 56 34 12`, whereas network byte order requires big-endian `12 34 56 78`.",
        },
      ],
    },

    microSteps: [
      {
        stepTitle: {
          bn: "ধাপ ১: `unsigned char *` দিয়ে RAM-এর কাঁচা বাইট দেখো",
          en: "Step 1: Inspect Raw Bytes in RAM via `unsigned char *`",
        },
        explain: {
          bn: "C স্ট্যান্ডার্ড যেকোনো অবজেক্টকে `unsigned char *` হিসেবে বাইট-বাই-বাইট পড়ার অনুমতি দেয়। এতে চোখে দেখা যায় CPU কীভাবে সংখ্যাটি সাজিয়েছে।",
          en: "Standard C explicitly permits inspecting any object's bytes through `unsigned char *`, letting you verify host endianness directly.",
        },
        lang: "c",
        code: `#include <stdio.h>
#include <stdint.h>

int main(void) {
    uint32_t val = 0x12345678;
    const unsigned char *p = (const unsigned char *)&val;
    for (size_t i = 0; i < sizeof(val); i++) {
        printf("offset +%zu -> 0x%02X\\n", i, p[i]);
    }
    return 0;
}`,
        output: `offset +0 -> 0x78
offset +1 -> 0x56
offset +2 -> 0x34
offset +3 -> 0x12`,
        breakdown: [
          {
            bn: "কম ঠিকানায় (`+0`) `0x78` (সবচেয়ে ছোট বাইট) বসার অর্থ এই মেশিনটি **Little-Endian**।",
            en: "Seeing `0x78` (least-significant byte) at offset `+0` proves the CPU is **Little-Endian**.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ২: `htons` / `htonl` দিয়ে Network Byte Order-এ নাও",
          en: "Step 2: Convert Host Order to Network Byte Order (`htons`/`htonl`)",
        },
        explain: {
          bn: "পোর্ট নম্বর `8080` (`0x1F90`) বা ৩২-বিট দৈর্ঘ্য নেটওয়ার্কে পাঠানোর আগে `htons` (16-bit) ও `htonl` (32-bit) ব্যবহার করলে Little-Endian CPU-তে বাইটগুলো ঘুরে Big-Endian হয়ে যায়।",
          en: "`htons` (host-to-network short) and `htonl` (host-to-network long) swap bytes on little-endian CPUs and become no-ops on big-endian hardware.",
        },
        lang: "c",
        code: `#include <stdio.h>
#include <stdint.h>
#include <arpa/inet.h>

int main(void) {
    uint16_t port = 8080; // 0x1F90
    uint16_t net_port = htons(port);
    const unsigned char *b = (const unsigned char *)&net_port;
    printf("Host 8080 (0x1F90) -> Wire bytes: %02X %02X\\n", b[0], b[1]);
    return 0;
}`,
        output: `Host 8080 (0x1F90) -> Wire bytes: 1F 90`,
        breakdown: [
          {
            bn: "ওয়্যারে প্রথম বাইট `0x1F` এবং দ্বিতীয় বাইট `0x90`—যে কোনো আর্কিটেকচারের সার্ভার একই পোর্ট `8080` পড়বে।",
            en: "The wire now carries `1F` followed by `90`, guaranteeing every receiver decodes port `8080` identically.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ৩: বড় ফিল্ড আগে সাজিয়ে Padding কমাও",
          en: "Step 3: Order Struct Fields Largest-First to Shrink Padding",
        },
        explain: {
          bn: "ফিল্ডগুলোকে অ্যালাইনমেন্টের বড় থেকে ছোট ক্রমে (`uint32_t`, `uint16_t`, `uint8_t`) সাজালে ভেতরের ৩ বাইট ফাঁকা জায়গা উধাও হয়ে স্ট্রাক্ট ১২ বাইট থেকে ৮ বাইটে নেমে আসে!",
          en: "Sorting fields by descending alignment (`4 -> 2 -> 1`) eliminates internal gaps and shrinks the exact same struct from 12 bytes down to 8 bytes.",
        },
        lang: "c",
        code: `#include <stdio.h>
#include <stdint.h>
#include <stddef.h>

struct CompactHeader {
    uint32_t length; // offset 0..3
    uint16_t flags;  // offset 4..5
    uint8_t  tag;    // offset 6 (+1 trailing pad byte at 7)
};

int main(void) {
    printf("Compact sizeof: %zu\\n", sizeof(struct CompactHeader));
    printf("Offsets -> length:%zu, flags:%zu, tag:%zu\\n",
           offsetof(struct CompactHeader, length),
           offsetof(struct CompactHeader, flags),
           offsetof(struct CompactHeader, tag));
    return 0;
}`,
        output: `Compact sizeof: 8
Offsets -> length:0, flags:4, tag:6`,
        breakdown: [
          {
            bn: "লক্ষ লক্ষ নোড বা রেকর্ড মেমোরিতে রাখলে শুধু ফিল্ডের ক্রম ঠিক করেই ৩৩% RAM ও CPU ক্যাশ বাঁচানো যায়!",
            en: "In arrays of millions of records, reordering fields alone saves 33% RAM and fits 50% more structs per 64-byte CPU cache line.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ৪: C# `BinaryPrimitives`-এ জিরো-কপি Endian এনকোডিং",
          en: "Step 4: Explicit Zero-Allocation Encoding with C# `BinaryPrimitives`",
        },
        explain: {
          bn: "স্ট্রাক্ট ডাম্প করার বদলে আধুনিক প্রোডাকশন কোডে বাফারে সরাসরি Big-Endian বাইট লেখা হয়। C#-এ `BinaryPrimitives` + `Span<byte>` নিরাপদ, পোর্টেবল এবং হিপ অ্যালোকেশন শূন্য!",
          en: "Instead of dumping raw structs, production protocols encode fields explicitly into byte buffers. In C#, `BinaryPrimitives` over `Span<byte>` is endian-explicit and allocation-free.",
        },
        lang: "csharp",
        code: `using System;
using System.Buffers.Binary;

Span<byte> wire = stackalloc byte[7];
wire[0] = 0x01;                                        // tag
BinaryPrimitives.WriteUInt32BigEndian(wire.Slice(1, 4), 0x12345678);
BinaryPrimitives.WriteUInt16BigEndian(wire.Slice(5, 2), 0x00A5);

Console.WriteLine($"Wire ({wire.Length} bytes): {Convert.ToHexString(wire)}");
uint decodedLen = BinaryPrimitives.ReadUInt32BigEndian(wire.Slice(1, 4));
Console.WriteLine($"Decoded length: 0x{decodedLen:X8}");`,
        output: `Wire (7 bytes): 011234567800A5
Decoded length: 0x12345678`,
        breakdown: [
          {
            bn: "ঠিক ৭ বাইট, কোনো padding নেই, কোনো GC অ্যালোকেশন নেই, আর হোস্ট CPU Little-Endian হোক বা Big-Endian—আউটপুট শতভাগ একই!",
            en: "Exactly 7 deterministic wire bytes, zero GC allocations, and completely immune to host endianness differences.",
          },
        ],
      },
    ],

    symbolWarning: {
      title: {
        bn: "সতর্কতা: বাইট ও অ্যালাইনমেন্টের ৪টি বিভ্রান্তিকর জিনিস",
        en: "Watch Out: Four Byte-Level & Alignment Gotchas",
      },
      items: [
        {
          symbol: "0x10 vs 10",
          context: { bn: "হেক্স প্রিফিক্স `0x`", en: "Hex literal prefix `0x`" },
          meaning: {
            bn: "`0x10` মানে দশমিক **১৬**, দশ নয়! অ্যাড্রেস যোগ-বিয়োগ করার সময় `0x1000 + 0x10 = 0x1010` (১৬ বাইট এগিয়ে)।",
            en: "`0x10` is **16** in decimal, not 10. Adding `0x10` to `0x1000` advances by 16 bytes to `0x1010`.",
          },
        },
        {
          symbol: "sizeof(struct T)",
          context: { bn: "ফিল্ডের যোগফল ≠ `sizeof`", en: "Sum of fields != struct size" },
          meaning: {
            bn: "স্ট্রাক্টের ভেতর ও শেষে padding যোগ হয়, তাই কখনোই `sizeof(s)`-কে প্রটোকল ওয়্যার সাইজ হিসেবে ধরে নিও না।",
            en: "Internal and trailing padding mean `sizeof(struct)` often exceeds the sum of its members—never assume it matches a wire format.",
          },
        },
        {
          symbol: "htons / ntohs",
          context: { bn: "Host ↔ Network বাইট অর্ডার", en: "Host <-> Network conversion" },
          meaning: {
            bn: "`h` = host, `n` = network (Big-Endian), `s` = 16-bit short, `l` = 32-bit long। ডেটা পাঠাতে `hton*`, পড়তে `ntoh*`।",
            en: "`h` = host, `n` = network (Big-Endian), `s` = 16-bit, `l` = 32-bit. Always convert at the network boundary.",
          },
        },
        {
          symbol: "__attribute__((packed))",
          context: { bn: "প্যাডিং জোর করে বাদ দেওয়া", en: "Forcing zero padding" },
          meaning: {
            bn: "প্যাডিং সরালে ফিল্ডগুলো **unaligned** হয়ে পড়ে—যার ঠিকানা নিলে ধীর এক্সেস বা ARM/SPARC-এ হার্ডওয়্যার ক্র্যাশ (`SIGBUS`) হতে পারে!",
            en: "Removing padding makes fields **unaligned**; taking pointers to packed fields triggers slow split-loads or `SIGBUS` crashes on strict architectures.",
          },
        },
      ],
    },

    expressionInspector: [
      {
        expr: "0x12345678",
        type: "uint32_t (4 bytes)",
        value: "LE: 78 56 34 12 | BE: 12 34 56 78",
        explanation: {
          bn: "একই ৩২-বিট সংখ্যা, কিন্তু Little-Endian RAM ও Big-Endian নেটওয়ার্কে বাইটের ক্রম ঠিক উল্টো।",
          en: "Identical 32-bit integer stored in reversed byte order between Little-Endian RAM and Big-Endian networks.",
        },
      },
      {
        expr: "offsetof(PacketHeader, length)",
        type: "size_t (compile-time)",
        value: "4 (not 1!)",
        explanation: {
          bn: "`uint8_t tag` ১ বাইট নিলেও `uint32_t` ৪-বাইট বাউন্ডারি চায় বলে ৩ বাইট padding পেরিয়ে অফসেট `4`-এ বসে।",
          en: "Even though `tag` uses only byte 0, `length` jumps to offset 4 to meet its 4-byte alignment requirement.",
        },
      },
      {
        expr: "htons(8080)",
        type: "uint16_t",
        value: "0x901F (on LE) -> wire 1F 90",
        explanation: {
          bn: "Little-Endian মেশিনে বাইট দুটি উল্টে রাখে যাতে RAM-এর প্রথম বাইট `0x1F` ও দ্বিতীয় বাইট `0x90` (Big-Endian) হয়।",
          en: "Swaps bytes on little-endian CPUs so memory starts with `0x1F` then `0x90` for network transmission.",
        },
      },
      {
        expr: "BinaryPrimitives.ReadUInt32BigEndian(buf)",
        type: "uint (C#)",
        value: "0x12345678",
        explanation: {
          bn: "বাউন্ড-চেকড, জিরো-অ্যালোকেশন এবং হোস্ট Endianness নিরপেক্ষভাবে ৪ বাইট পড়ে একটি `uint` ফেরত দেয়।",
          en: "Reads 4 big-endian bytes safely with bounds checks, zero heap allocation, and host-endian independence.",
        },
      },
    ],

    walkthroughTitle: {
      bn: "সম্পূর্ণ তুলনা: কাঁচা বাইট পড়া ও Endianness — C বনাম Rust বনাম C#",
      en: "Complete Walkthrough: Raw Byte Inspection & Endianness in C, Rust, and C#",
    },

    traps: [
      {
        title: {
          bn: "Trap 1 (C): Unaligned Pointer Cast → Undefined Behavior / `SIGBUS`",
          en: "Trap 1 (C): Unaligned Pointer Cast → Undefined Behavior / `SIGBUS`",
        },
        severity: "crash",
        lang: "c",
        incorrectCode: `uint8_t buf[8] = {0x01, 0x12, 0x34, 0x56, 0x78, 0, 0, 0};
// buf + 1 is NOT 4-byte aligned!
uint32_t raw = *(uint32_t *)(buf + 1);`,
        errorOutput: `runtime error: load of misaligned address 0x7ffe5c2a1011 for type 'uint32_t', which requires 4 byte alignment`,
        correctCode: `uint8_t buf[8] = {0x01, 0x12, 0x34, 0x56, 0x78, 0, 0, 0};
uint32_t raw = 0;
memcpy(&raw, buf + 1, sizeof(raw)); // safe & compiles to a single mov!
uint32_t len = ntohl(raw);`,
        explanation: {
          bn: "অ্যালাইনমেন্ট না মেনে `uint8_t*` কে `uint32_t*` কাস্ট করা C-তে Undefined Behavior এবং স্ট্রিক্ট-অ্যালাইনমেন্ট CPU-তে ক্র্যাশ ঘটায়। `memcpy` সম্পূর্ণ নিরাপদ এবং আধুনিক কম্পাইলার এটিকে একটি মেশিন ইনস্ট্রাকশনে অপ্টিমাইজ করে দেয়!",
          en: "Casting an unaligned `uint8_t*` to `uint32_t*` violates strict aliasing and alignment rules. `memcpy` is 100% standard-compliant and optimizes down to a single CPU load instruction.",
        },
      },
      {
        title: {
          bn: "Trap 2 (Rust): ডায়নামিক স্লাইস `&[u8]` সরাসরি `from_be_bytes`-এ পাঠানো → `E0308`",
          en: "Trap 2 (Rust): Passing Dynamic `&[u8]` Directly to `u32::from_be_bytes` → `E0308`",
        },
        severity: "compile-error",
        lang: "rust",
        incorrectCode: `fn read_len(pkt: &[u8]) -> u32 {
    u32::from_be_bytes(&pkt[1..5]) // expected [u8; 4], found &[u8]
}`,
        errorOutput: `error[E0308]: mismatched types
 --> src/main.rs:2:24
  |
2 |     u32::from_be_bytes(&pkt[1..5])
  |     ------------------ ^^^^^^^^^^ expected \`[u8; 4]\`, found \`&[u8]\``,
        correctCode: `fn read_len(pkt: &[u8]) -> Option<u32> {
    let bytes: [u8; 4] = pkt.get(1..5)?.try_into().ok()?;
    Some(u32::from_be_bytes(bytes))
}`,
        explanation: {
          bn: "Rust-এ `from_be_bytes` ঠিক `[u8; 4]` ফিক্সড অ্যারে দাবি করে যাতে বাফার ছোট হলে কখনোই out-of-bounds পড়া না হয়। `.get(1..5)?.try_into()` নিরাপদে দৈর্ঘ্য যাচাই করে।",
          en: "`u32::from_be_bytes` demands an exact `[u8; 4]` array so short packets can never trigger buffer over-reads. Combine `.get(1..5)` with `.try_into()` for safe parsing.",
        },
      },
      {
        title: {
          bn: "Trap 3 (C#): হট-লুপে `BitConverter.GetBytes` — লুকানো Heap Allocation ও Endianness বাগ",
          en: "Trap 3 (C#): Using `BitConverter.GetBytes` in Hot Loops (Allocations + Host Endianness)",
        },
        severity: "perf",
        lang: "csharp",
        incorrectCode: `byte[] EncodeLength(uint len) {
    // Allocates a new byte[4] on Heap AND uses host endianness!
    return BitConverter.GetBytes(len);
}`,
        errorOutput: `(Hidden perf/protocol bug: 4-byte Heap alloc per call + wrong byte order on Little-Endian machines!)`,
        correctCode: `void EncodeLength(uint len, Span<byte> dest) {
    // Zero allocation + explicit Network Byte Order (Big-Endian)
    BinaryPrimitives.WriteUInt32BigEndian(dest, len);
}`,
        explanation: {
          bn: "`BitConverter.GetBytes` প্রতি কলে নতুন `byte[]` হিপে বানায় এবং মেশিনের হোস্ট অর্ডার ব্যবহার করে। `BinaryPrimitives` জিরো-অ্যালোকেশন ও স্পষ্ট Big/Little Endian নিয়ন্ত্রণ দেয়।",
          en: "`BitConverter.GetBytes` allocates on every call and silently inherits host endianness. `BinaryPrimitives` writes straight into a `Span<byte>` with explicit byte order.",
        },
      },
    ],

    advancedDive: {
      heading: {
        bn: "স্ট্রাক্ট লেআউট ইঞ্জিনিয়ারিং, `#[repr(C)]`, এবং ৬৪-বাইট ক্যাশ লাইন",
        en: "Struct Layout Engineering, `#[repr(C)]`, and 64-Byte Cache Lines",
      },
      intro: {
        bn: "হাই-ফ্রিকোয়েন্সি ট্রেডিং, গেম ইঞ্জিন বা ডাটাবেস স্টোরেজে স্ট্রাক্টের প্রতিটি বাইট সাজানো হয় CPU-এর ৬৪-বাইট ক্যাশ লাইন ও FFI বাইনারি সামঞ্জস্য মাথায় রেখে।",
        en: "In databases, network stacks, and game engines, struct layout is deliberately engineered around ABI compatibility and 64-byte CPU cache lines.",
      },
      blocks: [
        {
          title: {
            bn: "১. Rust স্বয়ংক্রিয়ভাবে ফিল্ড সাজায়, কিন্তু C সাজায় না!",
            en: "1. Rust Reorders Struct Fields Automatically; C Cannot",
          },
          body: {
            bn: "C স্ট্যান্ডার্ড অনুযায়ী ফিল্ডগুলো তোমার লেখা ক্রমেই রাখতে হয়—তাই খারাপ ক্রম লিখলে RAM নষ্ট হয়। কিন্তু Rust (`#[repr(Rust)]`, ডিফল্ট) কম্পাইলার নিজেই ফিল্ডগুলো উল্টে-পাল্টে padding কমিয়ে ফেলে! শুধু C FFI-এর সাথে কথা বলতে হলে `#[repr(C)]` দিতে হয়।",
            en: "C guarantees declaration order, so careless ordering wastes RAM permanently. Rust's default layout freely reorders fields to minimize padding—only opt into `#[repr(C)]` when crossing an FFI boundary.",
          },
          lang: "rust",
          code: `struct RustAuto { tag: u8, len: u32, flags: u16 }   // size = 8 bytes!
#[repr(C)]
struct CCompat  { tag: u8, len: u32, flags: u16 }   // size = 12 bytes (matches C)`,
        },
        {
          title: {
            bn: "২. C# `[StructLayout]` ও Unaligned Hardware Penalty",
            en: "2. C# `[StructLayout]` and Cache-Line Split Penalties",
          },
          body: {
            bn: "C#-এ `class`-এর ফিল্ড CLR নিজেই অপ্টিমাইজ করে সাজাতে পারে (`LayoutKind.Auto`), কিন্তু `struct` ডিফল্টভাবে `LayoutKind.Sequential` হয় যাতে interop সহজ হয়। আবার কোনো ডেটা যদি ৬৪-বাইট CPU ক্যাশ লাইনের দুই পাশে ভেঙে পড়ে (cache-line split), তবে ১টি পড়া ২টি মেমোরি ফেচে পরিণত হয়ে ল্যাটেন্সি বাড়িয়ে দেয়।",
            en: "The .NET CLR auto-packs `class` fields, while `struct` defaults to `LayoutKind.Sequential` for predictable interop. Avoiding unaligned cross-cache-line reads prevents split-load stalls on modern CPUs.",
          },
        },
      ],
      checklist: [
        {
          bn: "C/C++ স্ট্রাক্টে বড় টাইপ (`double`, `uint64_t`, পয়েন্টার) আগে এবং ছোট টাইপ (`uint8_t`, `bool`) শেষে রাখো।",
          en: "Declare struct fields from largest alignment to smallest in C/C++ to minimize wasted padding.",
        },
        {
          bn: "নেটওয়ার্ক বা ফাইলে কখনো কাঁচা স্ট্রাক্ট ডাম্প না করে স্পষ্ট Big/Little-Endian সিরিয়ালাইজেশন লেখো।",
          en: "Never dump raw C structs onto sockets or disk—serialize fields explicitly with fixed endianness.",
        },
        {
          bn: "C-তে unaligned বাফার থেকে পূর্ণসংখ্যা পড়তে পয়েন্টার কাস্টের বদলে `memcpy` ব্যবহার করো।",
          en: "Use `memcpy` (not misaligned pointer casts) when decoding multi-byte integers from C byte buffers.",
        },
        {
          bn: "C#-এ `BitConverter`-এর বদলে `System.Buffers.Binary.BinaryPrimitives` ও `Span<byte>` ব্যবহার করো।",
          en: "Prefer `BinaryPrimitives` with `Span<byte>` over `BitConverter` for fast, portable binary I/O in C#.",
        },
      ],
    },

    practicePrompt: {
      title: {
        bn: "মিনি চ্যালেঞ্জ: পোর্টেবল ৭-বাইট বাইনারি হেডার এনকোডার",
        en: "Mini Challenge: Portable 7-Byte Binary Header Encoder",
      },
      prompt: {
        bn: "C-তে `void encode_header(uint8_t out[7], uint8_t version, uint16_t type, uint32_t len)` লেখো যা কোনো struct padding বা unaligned pointer cast ছাড়াই Big-Endian ক্রমে ঠিক ৭ বাইট `out` বাফারে লিখবে।",
        en: "Write `encode_header(uint8_t out[7], uint8_t version, uint16_t type, uint32_t len)` in C to emit an exact 7-byte Big-Endian wire header with zero padding and zero unaligned casts.",
      },
      hint: {
        bn: "বিট শিফট (`>> 8`, `>> 24`) ও `& 0xFF` ব্যবহার করলে হোস্ট Endianness যাই হোক না কেন ফলাফল সবসময় শতভাগ Big-Endian ও UB-মুক্ত থাকে।",
        en: "Using bit shifts (`>> 24`, `>> 16`, `>> 8`) and `& 0xFF` produces portable Big-Endian bytes without `htons` or misaligned casts.",
      },
      lang: "c",
      sampleSolution: `#include <stdint.h>

void encode_header(uint8_t out[7], uint8_t version, uint16_t type, uint32_t len) {
    out[0] = version;
    out[1] = (uint8_t)((type >> 8) & 0xFF);
    out[2] = (uint8_t)(type & 0xFF);
    out[3] = (uint8_t)((len >> 24) & 0xFF);
    out[4] = (uint8_t)((len >> 16) & 0xFF);
    out[5] = (uint8_t)((len >> 8) & 0xFF);
    out[6] = (uint8_t)(len & 0xFF);
}`,
    },

    nextBridge: {
      text: {
        bn: "এখন তুমি জানো প্রতিটি ভ্যারিয়েবল RAM-এ বাইট ও ঠিকানা আকারে কীভাবে বসে। পরের ধাপ: **এই ঠিকানাগুলোকে ফাংশনে পাঠিয়ে কীভাবে আসল ভ্যারিয়েবল বদলাতে হয়?** চলো পয়েন্টার ও রেফারেন্সের গভীরে যাই।",
        en: "Now that you can read raw bytes, alignment, and endianness in RAM, the next step is **passing those addresses to functions to mutate data in place**. Let's dive into Pointers & References.",
      },
      nextSlug: "pointers-and-references",
      nextTitle: { bn: "পয়েন্টার, Borrow ও `ref`", en: "Pointers, Borrows & `ref`" },
    },

    extraTradeoffs: [
      {
        label: { bn: "Struct Field Reordering", en: "Struct Field Reordering" },
        c: { bn: "কখনো সাজায় না — ম্যানুয়ালি অপ্টিমাইজ করতে হয়", en: "Never reorders — manual field sorting required" },
        rust: { bn: "ডিফল্টে স্বয়ংক্রিয়ভাবে সাজিয়ে padding কমায় (`#[repr(C)]` ছাড়া)", en: "Auto-reorders to minimize padding unless `#[repr(C)]`" },
        csharp: { bn: "`class` অটো-প্যাক হয়; `struct` ডিফল্ট Sequential", en: "`class` auto-packs; `struct` defaults to Sequential" },
      },
      {
        label: { bn: "Network Byte Order API", en: "Network Byte Order API" },
        c: { bn: "`htons`/`htonl` (POSIX/Winsock) বা বিট-শিফট", en: "`htons`/`htonl` (POSIX/Winsock) or bit shifts" },
        rust: { bn: "বিল্ট-ইন `to_be_bytes()` / `from_be_bytes()`", en: "Built-in `to_be_bytes()` / `from_be_bytes()`" },
        csharp: { bn: "`BinaryPrimitives.Read/Write*BigEndian` (জিরো-অ্যালোক)", en: "`BinaryPrimitives.Read/Write*BigEndian` (zero-alloc)" },
      },
      {
        label: { bn: "Unaligned Access Safety", en: "Unaligned Access Safety" },
        c: { bn: "সরাসরি cast করলে UB; `memcpy` নিরাপদ", en: "Direct cast is UB; must use `memcpy`" },
        rust: { bn: "সেফ কোডে অসম্ভব; `read_unaligned` শুধু `unsafe`-এ", en: "Prevented in safe Rust; explicit `read_unaligned` in `unsafe`" },
        csharp: { bn: "`BinaryPrimitives` / `Unsafe.ReadUnaligned` নিরাপদভাবে সামলায়", en: "Handled safely by `BinaryPrimitives` / `MemoryMarshal`" },
      },
    ],

    extraQuiz: [
      {
        id: "ba-q2",
        question: {
          bn: "একটি স্ট্যান্ডার্ড ৬৪-বিট কম্পাইলারে `struct S { uint8_t a; uint32_t b; uint8_t c; };`-এর `sizeof(struct S)` কত হবে?",
          en: "On a standard 64-bit compiler, what is `sizeof(struct S)` for `struct S { uint8_t a; uint32_t b; uint8_t c; };`?",
        },
        options: [
          { bn: "6 বাইট", en: "6 bytes" },
          { bn: "8 বাইট", en: "8 bytes" },
          { bn: "12 বাইট", en: "12 bytes" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "`a` (অফসেট 0) + ৩ বাইট padding + `b` (অফসেট 4..7) + `c` (অফসেট 8) + ৩ বাইট trailing padding = মোট **12 বাইট**!",
          en: "`a` (0) + 3 pad bytes + `b` (4..7) + `c` (8) + 3 trailing pad bytes = **12 bytes** total.",
        },
      },
      {
        id: "ba-q3",
        question: {
          bn: "নেটওয়ার্ক বাফার `uint8_t buf[8]`-এর `buf + 1` থেকে নিরাপদে একটি `uint32_t` পড়ার জন্য C-তে সবচেয়ে সঠিক উপায় কোনটি?",
          en: "What is the safest, standard-compliant way in C to read a `uint32_t` starting at unaligned `buf + 1`?",
        },
        options: [
          { bn: "`*(uint32_t *)(buf + 1)`", en: "`*(uint32_t *)(buf + 1)`" },
          { bn: "`memcpy(&val, buf + 1, sizeof(val))` (এরপর `ntohl`)", en: "`memcpy(&val, buf + 1, sizeof(val))` (then `ntohl`)" },
          { bn: "`(int)buf[1]`", en: "`(int)buf[1]`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "সরাসরি unaligned pointer cast করা Undefined Behavior; `memcpy` নিরাপদ ও অপ্টিমাইজার একে একক CPU লোডে রূপান্তর করে।",
          en: "Unaligned pointer casts are UB in C; `memcpy` avoids UB and compiles to optimal machine code.",
        },
      },
      {
        id: "ba-q4",
        question: {
          bn: "পোর্ট `443` (`0x01BB`) নেটওয়ার্ক বাইট অর্ডারে (Big-Endian) পাঠালে প্রথম এবং দ্বিতীয় বাইট কী হবে?",
          en: "When TCP port `443` (`0x01BB`) is encoded in Network Byte Order (Big-Endian), what are the first and second bytes on the wire?",
        },
        options: [
          { bn: "প্রথমে `0xBB`, পরে `0x01`", en: "`0xBB` first, then `0x01`" },
          { bn: "প্রথমে `0x01`, পরে `0xBB`", en: "`0x01` first, then `0xBB`" },
          { bn: "দুটোই `0x44`", en: "Both `0x44`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Network Byte Order সবসময় Big-Endian, তাই সবচেয়ে গুরুত্বপূর্ণ বাইট `0x01` আগে এবং `0xBB` পরে বসে।",
          en: "Network byte order is Big-Endian, placing the most-significant byte `0x01` before `0xBB`.",
        },
      },
      {
        id: "ba-q5",
        question: {
          bn: "C#-এ হট নেটওয়ার্ক লুপে Big-Endian পূর্ণসংখ্যা এনকোড করতে `BitConverter`-এর বদলে `BinaryPrimitives` কেন ব্যবহার করা হয়?",
          en: "Why should high-throughput C# network code use `BinaryPrimitives` instead of `BitConverter`?",
        },
        options: [
          { bn: "এটি জিরো-অ্যালোকেশন (`Span<byte>`) এবং স্পষ্ট Endianness নিয়ন্ত্রণ দেয়", en: "It writes directly into `Span<byte>` with zero heap allocation and explicit endianness" },
          { bn: "`BitConverter` শুধু `string` সাপোর্ট করে", en: "`BitConverter` only supports strings" },
          { bn: "`BinaryPrimitives` কেবল Linux-এ কাজ করে", en: "`BinaryPrimitives` only runs on Linux" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "`BitConverter.GetBytes` প্রতিবার নতুন `byte[]` হিপে বরাদ্দ করে এবং হোস্ট Endianness ব্যবহার করে, কিন্তু `BinaryPrimitives` শূন্য-অ্যালোকেশনে স্পষ্ট Big/Little Endian দেয়।",
          en: "`BinaryPrimitives` eliminates per-call heap arrays and removes host-endian guesswork.",
        },
      },
    ],
  },

  "memory-safety-models": {
    primer: {
      title: {
        bn: "মেমোরি সেফটির ৫টি সবচেয়ে গুরুত্বপূর্ণ শব্দ",
        en: "Five Essential Terms in Memory Safety",
      },
      intro: {
        bn: "প্রোডাকশন ক্র্যাশ ও গুরুতর সিকিউরিটি CVE-এর মূল কারণ বুঝতে হলে নিচের ৫টি বাগ-ক্লাস ও প্রতিরক্ষা ব্যবস্থা পরিষ্কার থাকতে হবে।",
        en: "To understand why ~70% of critical systems CVEs stem from memory errors, start with these five failure modes and defenses.",
      },
      terms: [
        {
          term: "Use-After-Free (UAF)",
          meaning: {
            bn: "`free()` দিয়ে মেমোরি ফেরত দেওয়ার পরও পুরোনো পয়েন্টার দিয়ে ওই ঠিকানায় পড়া বা লেখা—যা অ্যাটাকারকে রিমোট কোড এক্সিকিউশনের সুযোগ দেয়।",
            en: "Reading or writing through a stale pointer after `free()`—allowing attackers to hijack reallocated objects.",
          },
        },
        {
          term: "Double-Free",
          meaning: {
            bn: "একই Heap ব্লক দুবার `free()` করা; এতে অ্যালোকেটরের অভ্যন্তরীণ ফ্রি-লিস্ট নষ্ট হয়ে ক্র্যাশ বা হিপ এক্সপ্লয়েট তৈরি হয়।",
            en: "Calling `free()` twice on the same allocation, corrupting the allocator's free-list metadata.",
          },
        },
        {
          term: "Buffer Overflow",
          meaning: {
            bn: "অ্যারে বা বাফারের নির্দিষ্ট সীমার বাইরে ডেটা লেখা—ফলে পাশের ভ্যারিয়েবল বা Stack-এর রিটার্ন অ্যাড্রেস ওভাররাইট হয়ে যায়।",
            en: "Writing past the allocated end of an array or buffer, clobbering adjacent variables or stack return addresses.",
          },
        },
        {
          term: "Ownership & Move (Rust)",
          meaning: {
            bn: "প্রতিটি হিপ ভ্যালুর ঠিক একজন মালিক থাকে; মালিকানা অন্য ভ্যারিয়েবলে গেলে (**move**) পুরোনো ভ্যারিয়েবলটি আর ব্যবহার করা যায় না (`E0382`)।",
            en: "Every heap value has exactly one owner; transferring it (**move**) invalidates the old binding at compile time (`E0382`).",
          },
        },
        {
          term: "AddressSanitizer (ASan)",
          meaning: {
            bn: "C/C++ কম্পাইলারের রানটাইম টুল (`-fsanitize=address`) যা শ্যাডো মেমোরি ও রেডজোন বসিয়ে UAF, Double-Free এবং Buffer Overflow সাথে সাথে ধরে ফেলে।",
            en: "A compiler-instrumented runtime detector (`-fsanitize=address`) using shadow memory and redzones to trap UAF, double-free, and OOB accesses immediately.",
          },
        },
      ],
    },

    naiveExample: {
      heading: {
        bn: "প্রথম চেষ্টা: লুকানো Use-After-Free সেশন বাগ (C)",
        en: "First Attempt: Silent Use-After-Free in a Session Struct (C)",
      },
      intro: {
        bn: "একটি সার্ভারে ইউজার সেশন ফ্রি হয়ে যাওয়ার পরও ভুল করে পুরোনো পয়েন্টার দিয়ে `is_admin` চেক করা হলো—সাধারণ রানে এটা কাজ করে যাচ্ছে মনে হলেও ভেতরে চলছে ভয়াবহ সিকিউরিটি বিপর্যয়!",
        en: "Imagine freeing a `Session` on an error branch, yet a later check still reads `sess->is_admin`. Without ASan, it may appear to work until an attacker refills that exact slot!",
      },
      lang: "c",
      code: `#include <stdio.h>
#include <stdlib.h>

typedef struct { int user_id; int is_admin; } Session;

int main(void) {
    Session *sess = malloc(sizeof(*sess));
    if (!sess) return 1;
    sess->user_id = 42;
    sess->is_admin = 0;

    free(sess); // freed early on timeout!
    // Later code still holds dangling 'sess':
    printf("Admin flag: %d\\n", sess->is_admin);
    return 0;
}`,
      output: `==8421==ERROR: AddressSanitizer: heap-use-after-free on address 0x602000000014
READ of size 4 at 0x602000000014 thread T0
    #0 main session.c:14
freed by thread T0 here:
    #0 free
    #1 main session.c:12`,
      whyItFailed: [
        {
          bn: "`free(sess)` করার পর ওই ৮ বাইট অ্যালোকেটরের ফ্রি-লিস্টে ফেরত গেছে—সেখানে অন্য কোনো ইউজার-ইনপুট বা অবজেক্ট বসে `is_admin` কে `1` বানিয়ে ফেলতে পারে!",
          en: "Once freed, the allocator may hand those exact 8 bytes to attacker-controlled data, flipping `is_admin` to non-zero.",
        },
        {
          bn: "ASan ছাড়া চালালে প্রোগ্রাম হয়তো ক্র্যাশও করবে না—চুপচাপ ভুল `0` বা আবর্জনা প্রিন্ট করবে, ফলে বাগটি প্রোডাকশনে লুকিয়ে থাকে।",
          en: "Without AddressSanitizer, C performs zero runtime checks—silently printing stale or corrupted memory instead of failing fast.",
        },
        {
          bn: "এই একই প্যাটার্ন Rust-এ কম্পাইলই হতো না, আর C#-এ GC রেফারেন্স জীবিত থাকায় অকালে মেমোরি মুক্তই করত না।",
          en: "Rust rejects this exact lifetime error at compile time, while C#'s GC refuses to reclaim `sess` while any reference still exists.",
        },
      ],
    },

    microSteps: [
      {
        stepTitle: {
          bn: "ধাপ ১: C-তে ASan চালু করে Buffer Overflow ধরা",
          en: "Step 1: Catching a Heap Buffer Overflow in C with ASan",
        },
        explain: {
          bn: "C-তে `malloc(4)`-এর ৫ম ঘরে (`buf[4]`) লিখলে সাধারণ রান নীরব থাকে, কিন্তু `-fsanitize=address` পাশে poison redzone বসিয়ে ঠিক লাইন নম্বরসহ প্রোগ্রাম থামিয়ে দেয়।",
          en: "Writing `buf[4]` into a 4-byte allocation silently corrupts heap metadata unless you compile with `-fsanitize=address`, which surrounds allocations with poisoned redzones.",
        },
        lang: "c",
        code: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    char *buf = malloc(4);
    if (!buf) return 1;
    for (int i = 0; i < 4; i++) buf[i] = 'A' + i; // safe bounds: 0..3
    printf("Safe bytes: %.4s\\n", buf);
    free(buf);
    buf = NULL;
    return 0;
}`,
        output: `Safe bytes: ABCD`,
        breakdown: [
          {
            bn: "লুপের শর্ত `i < 4` (`0..3`) রাখায় ও শেষে `buf = NULL` করায় ASan কোনো এরর ছাড়াই পাস করে।",
            en: "Keeping writes strictly within `0..3` and nullifying `buf` after `free` passes ASan cleanly with zero violations.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ২: Rust-এ Ownership Move কীভাবে Double-Free অসম্ভব করে",
          en: "Step 2: How Rust's Move Semantics Make Double-Free Impossible",
        },
        explain: {
          bn: "`let s2 = s1;` করলে Rust হিপের ডেটা কপি করে না—মালিকানা `s2`-তে সরিয়ে দিয়ে `s1`-কে মৃত ঘোষণা করে! তাই স্কোপ শেষে কেবল `s2` একবারই মেমোরি ফ্রি করে।",
          en: "Assigning `let s2 = s1;` transfers ownership of the heap buffer to `s2` and invalidates `s1`. Only `s2` calls `drop`, making double-free structurally impossible.",
        },
        lang: "rust",
        code: `fn consume(token: String) {
    println!("Consumed token: {token}");
} // token is freed exactly once here

fn main() {
    let s1 = String::from("auth-99");
    let s2 = s1; // ownership moved from s1 -> s2
    consume(s2);
    // Neither s1 nor s2 can be used or freed again!
}`,
        output: `Consumed token: auth-99`,
        breakdown: [
          {
            bn: "কোনো GC নেই, কোনো রানটাইম কাউন্টার নেই—কম্পাইল টাইমেই নিশ্চিত হয় প্রতিটি হিপ বাফার ঠিক একবারই `drop` হবে।",
            en: "No GC and no runtime reference count—the compiler statically guarantees exactly one deallocation.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ৩: Rust-এ `E0515` (Dangling Return) সমাধান করা",
          en: "Step 3: Avoiding Dangling Returns (`E0515`) by Returning Owned Data",
        },
        explain: {
          bn: "লোকাল `String`-এর রেফারেন্স (`&str`) রিটার্ন করতে গেলে Rust `E0515` দেয়। সঠিক ডিজাইন হলো মালিকানা সহ `String` রিটার্ন করা (বা কলারের বাফার `&mut String` ধার নেওয়া)।",
          en: "Returning `&str` to a local `String` fails with `E0515`. Returning the owned `String` moves its small pointer/len/cap triple out cleanly with zero heap copy.",
        },
        lang: "rust",
        code: `fn build_greeting(user: &str) -> String {
    let msg = format!("Welcome, {user}!");
    msg // moves ownership to caller — zero copy of heap bytes!
}

fn main() {
    let g = build_greeting("Rizve");
    println!("{g}");
}`,
        output: `Welcome, Rizve!`,
        breakdown: [
          {
            bn: "মালিকানা রিটার্ন করায় হিপের স্ট্রিং কপি হয়নি—শুধু ২৪-বাইটের স্ট্যাক হ্যান্ডেল কলারের কাছে গেছে।",
            en: "Returning ownership avoids copying heap characters—only the 24-byte stack header moves to the caller.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ৪: C# GC + `Span<T>` দিয়ে নিরাপদ জিরো-কপি স্লাইসিং",
          en: "Step 4: Safe Zero-Copy Slicing with C# GC and `Span<T>`",
        },
        explain: {
          bn: "C#-এ Garbage Collector অবজেক্টের লাইফটাইম বাঁচিয়ে রাখে (তাই UAF/Double-Free নেই), আর `ReadOnlySpan<char>` সাবস্ট্রিং অ্যালোকেশন ছাড়াই বাউন্ড-চেকড স্লাইসিং দেয়!",
          en: "C#'s GC prevents UAF and double-free on the heap, while `ReadOnlySpan<char>` gives C-speed zero-allocation slicing with guaranteed bounds checks.",
        },
        lang: "csharp",
        code: `using System;

string payload = "USER:rizve:ADMIN";
ReadOnlySpan<char> span = payload.AsSpan();
int first = span.IndexOf(':');
int second = span.LastIndexOf(':');

ReadOnlySpan<char> user = span.Slice(first + 1, second - first - 1);
Console.WriteLine($"Parsed user (zero alloc): {user.ToString()}");`,
        output: `Parsed user (zero alloc): rizve`,
        breakdown: [
          {
            bn: "`Slice` কোনো নতুন স্ট্রিং হিপে বানায় না এবং বাফারের বাইরে যেতে চাইলে নিরাপদ `ArgumentOutOfRangeException` ছোড়ে—কখনো নীরবে মেমোরি নষ্ট করে না।",
            en: "`Slice` creates zero heap garbage and enforces strict bounds checks, turning potential buffer overflows into safe exceptions.",
          },
        ],
      },
    ],

    symbolWarning: {
      title: {
        bn: "সতর্কতা: মেমোরি সেফটির ৪টি রেড-ফ্ল্যাগ সিনট্যাক্স",
        en: "Watch Out: Four Memory-Safety Red-Flag Patterns",
      },
      items: [
        {
          symbol: "free(p); free(p);",
          context: { bn: "C-তে Double-Free", en: "Double-Free in C" },
          meaning: {
            bn: "প্রথম `free`-এর পর `p = NULL;` না বসালে এবং দ্বিতীয়বার `free(p)` হলে অ্যালোকেটরের মেটাডেটা ভেঙে যায়।",
            en: "Freeing the same non-NULL address twice corrupts allocator structures and creates exploitable heap bugs.",
          },
        },
        {
          symbol: "let b = a; // move",
          context: { bn: "Rust-এ non-`Copy` টাইপ", en: "Non-`Copy` types in Rust" },
          meaning: {
            bn: "`String`, `Vec<T>`, `Box<T>` অ্যাসাইন করলে কপি হয় না—**move** হয়! এরপর `a` ব্যবহার করলেই কম্পাইলার `E0382` দেয়।",
            en: "Assigning heap-owning types (`String`, `Vec`, `Box`) moves ownership; touching `a` afterward triggers `E0382`.",
          },
        },
        {
          symbol: "&'a T",
          context: { bn: "Rust Lifetime অ্যানোটেশন", en: "Rust lifetime annotation" },
          meaning: {
            bn: "এটি কোনো ভ্যারিয়েবলের আয়ু বাড়ায় না—বরং কম্পাইলারকে শর্ত বলে দেয় যে আউটপুট রেফারেন্সটি ইনপুটের চেয়ে বেশি দিন বাঁচবে না।",
            en: "Lifetimes never extend how long data lives; they tell the compiler how input and output borrow scopes relate.",
          },
        },
        {
          symbol: "ref struct Span<T>",
          context: { bn: "C#-এ স্ট্যাক-অনলি সেফটি", en: "Stack-only safety in C#" },
          meaning: {
            bn: "`Span<T>`-কে ক্লাসের ফিল্ডে বা `async` মেথডের ভেতর সেভ করা যায় না, যাতে এটি কখনো স্ট্যাক ফ্রেমের বাইরে escape না করে!",
            en: "`Span<T>` cannot live on the heap as a class field, preventing dangling pointers to stack buffers.",
          },
        },
      ],
    },

    expressionInspector: [
      {
        expr: "strcpy(dst, src)",
        type: "char* (UNSAFE C)",
        value: "No bounds limit!",
        explanation: {
          bn: "`dst`-এর সাইজ জানে না বলে `src` বড় হলেই Buffer Overflow ঘটায়—সবসময় `snprintf` বা দৈর্ঘ্য-সীমাবদ্ধ কপি ব্যবহার করো।",
          en: "Ignores destination capacity and overflows the buffer whenever `src` is too long; prefer `snprintf` or explicit length checks.",
        },
      },
      {
        expr: "-fsanitize=address",
        type: "GCC / Clang flag",
        value: "~2x CPU/RAM test overhead",
        explanation: {
          bn: "প্রতিটি মেমোরি রিড/রাইটে শ্যাডো-বাইট চেক বসিয়ে ডেভেলপমেন্ট ও CI-তে UAF, OOB ও Memory Leak ধরে।",
          en: "Instruments loads/stores with shadow-memory checks to pinpoint UAF, heap/stack OOB, and leaks during testing.",
        },
      },
      {
        expr: "Box::new(val)",
        type: "Rust owned Heap ptr",
        value: "Single owner + Drop",
        explanation: {
          bn: "হিপে জায়গা নেয়, কিন্তু মালিকানা একটাই থাকে এবং স্কোপ ছাড়লেই স্বয়ংক্রিয়ভাবে মুক্ত হয়।",
          en: "Allocates on the heap with unique ownership and automatic deterministic cleanup on scope exit.",
        },
      },
      {
        expr: "data.AsSpan(2, 4)",
        type: "Span<byte> (16B Stack)",
        value: "Pointer + Length",
        explanation: {
          bn: "কপি না করেই মূল অ্যারের `[2..6]` অংশে বাউন্ড-চেকড উইন্ডো তৈরি করে—হিপ অ্যালোকেশন শূন্য।",
          en: "Creates a bounds-checked zero-copy view over indices `[2..6]` right on the stack.",
        },
      },
    ],

    walkthroughTitle: {
      bn: "সম্পূর্ণ তুলনা: Dangling Reference ও Ownership — C বনাম Rust বনাম C#",
      en: "Complete Walkthrough: Dangling References & Safety Models in C, Rust, and C#",
    },

    traps: [
      {
        title: {
          bn: "Trap 1 (C): Double-Free — কলার ও হেল্পার দুজনেই `free()` ডাকলে",
          en: "Trap 1 (C): Double-Free When Ownership Is Unclear",
        },
        severity: "security",
        lang: "c",
        incorrectCode: `void cleanup(char *p) { free(p); }

int main(void) {
    char *buf = malloc(64);
    cleanup(buf);
    free(buf); // DOUBLE FREE!
    return 0;
}`,
        errorOutput: `==9102==ERROR: AddressSanitizer: attempting double-free on 0x606000000020 in thread T0`,
        correctCode: `void cleanup(char **pp) {
    if (pp && *pp) {
        free(*pp);
        *pp = NULL; // caller's pointer is now safely NULL
    }
}

int main(void) {
    char *buf = malloc(64);
    cleanup(&buf);
    free(buf); // free(NULL) is a guaranteed safe no-op
    return 0;
}`,
        explanation: {
          bn: "C-তে কে মেমোরির মালিক তা টাইপে লেখা থাকে না। হেল্পার ফাংশন ফ্রি করলে `char **pp` নিয়ে `*pp = NULL` করে দেওয়া অথবা একক মালিকানা ডকুমেন্ট করা বাধ্যতামূলক।",
          en: "C does not encode ownership in types. Either transfer ownership explicitly or zero the caller's pointer through `char **` so duplicate frees become safe no-ops.",
        },
      },
      {
        title: {
          bn: "Trap 2 (Rust): Use-After-Move → `E0382`",
          en: "Trap 2 (Rust): Using a Value After Ownership Moved → `E0382`",
        },
        severity: "compile-error",
        lang: "rust",
        incorrectCode: `fn print_len(s: String) { println!("{}", s.len()); }

fn main() {
    let name = String::from("Antigravity");
    print_len(name);       // ownership moved into print_len!
    println!("{name}");    // ERROR: value borrowed after move
}`,
        errorOutput: `error[E0382]: borrow of moved value: \`name\`
 --> src/main.rs:6:16
  |
4 |     let name = String::from("Antigravity");
  |         ---- move occurs because \`name\` has type \`String\`, which does not implement the \`Copy\` trait
5 |     print_len(name);
  |               ---- value moved here
6 |     println!("{name}");
  |                ^^^^ value borrowed here after move`,
        correctCode: `fn print_len(s: &str) { println!("{}", s.len()); }

fn main() {
    let name = String::from("Antigravity");
    print_len(&name);      // borrow immutably instead of moving!
    println!("{name}");
}`,
        explanation: {
          bn: "শুধু পড়ার জন্য ফাংশনে মালিকানা (`String`) নেওয়ার দরকার নেই—`&str` হিসেবে ধার (`borrow`) নিলে মূল মালিক `name` অক্ষত থাকে এবং কোনো ক্লোনও লাগে না!",
          en: "When a function only reads data, accept `&str` (immutable borrow) instead of taking ownership of `String`, keeping `name` valid with zero cloning.",
        },
      },
      {
        title: {
          bn: "Trap 3 (C#): বাফারের সীমার বাইরে `Span<T>` এক্সেস → `IndexOutOfRangeException`",
          en: "Trap 3 (C#): Out-of-Bounds `Span<T>` Write Fails Loudly Instead of Corrupting Memory",
        },
        severity: "crash",
        lang: "csharp",
        incorrectCode: `Span<byte> buf = stackalloc byte[4];
for (int i = 0; i <= 4; i++) {
    buf[i] = (byte)i; // off-by-one at i == 4!
}`,
        errorOutput: `Unhandled exception. System.IndexOutOfRangeException: Index was outside the bounds of the array.`,
        correctCode: `Span<byte> buf = stackalloc byte[4];
for (int i = 0; i < buf.Length; i++) {
    buf[i] = (byte)i; // JIT even eliminates bounds check inside 0..buf.Length!
}`,
        explanation: {
          bn: "C-তে এই off-by-one বাগ পাশের স্ট্যাক ভ্যারিয়েবল নষ্ট করে দিত। C# নিরাপদে এক্সেপশন ছুড়ে মেমোরি রক্ষা করে, আর `i < buf.Length` লিখলে JIT বাউন্ড-চেক অপ্টিমাইজ করে C-এর মতোই গতি দেয়!",
          en: "Where C silently smashes the stack on off-by-one errors, C# traps it immediately. Looping with `i < buf.Length` lets the RyuJIT compiler prove safety and elide per-iteration bounds checks.",
        },
      },
    ],

    advancedDive: {
      heading: {
        bn: "ASan কীভাবে ভেতরে কাজ করে, Rust-এর `unsafe` সীমানা, ও C# Safe Zero-Copy",
        en: "How ASan Works Internally, Rust's `unsafe` Boundary, and C# Safe Zero-Copy",
      },
      intro: {
        bn: "নিরাপত্তা মানে শুধু ধীর রানটাইম চেক নয়—আধুনিক সিস্টেম ইঞ্জিনিয়ারিং দেখায় কীভাবে জিরো-কস্ট সেফটি ও দ্রুত স্যানিটাইজার একসাথে ব্যবহার করতে হয়।",
        en: "Memory safety is no longer a simple speed-vs-safety binary—modern toolchains combine compile-time proofs, sanitizers, and safe zero-copy abstractions.",
      },
      blocks: [
        {
          title: {
            bn: "১. ASan Shadow Memory ও Quarantine Queue",
            en: "1. How AddressSanitizer Catches UAF & OOB",
          },
          body: {
            bn: "ASan প্রতি ৮ বাইট অ্যাপ্লিকেশন মেমোরিকে ১ বাইট **shadow memory**-তে ম্যাপ করে। প্রতি অ্যালোকেশনের দুপাশে poisoned **redzone** বসানো হয়, আর `free()` করা ব্লকগুলোকে সাথে সাথে পুনর্ব্যবহার না করে একটি **quarantine queue**-তে poisoned অবস্থায় রাখা হয়—তাই যেকোনো UAF বা OOB সাথে সাথে ধরা পড়ে!",
            en: "ASan maps every 8 bytes of app memory to 1 shadow byte, flanks allocations with poisoned redzones, and holds freed blocks in a quarantine queue so stale pointers hit poisoned shadow bytes immediately.",
          },
        },
        {
          title: {
            bn: "২. Rust-এ `unsafe` কী বন্ধ করে আর কী বন্ধ করে না?",
            en: "2. What Rust's `unsafe` Block Actually Allows",
          },
          body: {
            bn: "অনেকে ভাবে `unsafe` ব্লকে Borrow Checker বন্ধ হয়ে যায়—এটা ভুল! `unsafe` শুধু ৫টি বাড়তি ক্ষমতা দেয় (যেমন raw pointer dereference ও C FFI কল); সাধারণ রেফারেন্সের লাইফটাইম চেক আগের মতোই চালু থাকে। তাই লাখ লাইন কোডের মধ্যে সিকিউরিটি অডিট শুধু হাতেগোনা `unsafe` ব্লকেই সীমাবদ্ধ রাখা যায়।",
            en: "`unsafe` does NOT disable the borrow checker! It unlocks five narrow operations (like dereferencing raw pointers or calling C FFI), confining security audits to tiny isolated wrappers.",
          },
          lang: "rust",
          code: `// Safe public API wrapping a tiny audited boundary
pub fn sum_slice(nums: &[i32]) -> i64 {
    nums.iter().map(|&x| x as i64).sum() // 100% safe, bounds-check-free via iterator
}`,
        },
      ],
      checklist: [
        {
          bn: "প্রতিটি C/C++ প্রজেক্টের CI-তে `-Wall -Wextra -Werror -fsanitize=address,undefined` চালু রাখো।",
          en: "Enable `-Wall -Wextra -fsanitize=address,undefined` in CI for every C/C++ codebase.",
        },
        {
          bn: "C-তে `strcpy`/`sprintf` চিরতরে বাদ দিয়ে দৈর্ঘ্য-সীমাবদ্ধ `snprintf` ও এক্সপ্লিসিট `size_t len` ব্যবহার করো।",
          en: "Ban unbounded C functions (`strcpy`, `gets`, `sprintf`); always pass explicit buffer lengths.",
        },
        {
          bn: "Rust-এ অপ্রয়োজনীয় `.clone()` এড়িয়ে প্রথমে `&T` / `&str` / `&[T]` borrow গ্রহণ করো।",
          en: "Accept borrowed slices (`&str`, `&[T]`) in Rust APIs before resorting to `.clone()`.",
        },
        {
          bn: "C#-এ পারফরম্যান্স-ক্রিটিক্যাল পার্সিংয়ে `unsafe` পয়েন্টারের আগে সবসময় `Span<T>` ও `ReadOnlySpan<T>` বেছে নাও।",
          en: "Reach for `Span<T>` / `ReadOnlySpan<T>` in C# hot paths before ever considering `unsafe` pointers.",
        },
      ],
    },

    practicePrompt: {
      title: {
        bn: "মিনি চ্যালেঞ্জ: Rust-এ জিরো-কপি `first_word` ফাংশন",
        en: "Mini Challenge: Zero-Copy `first_word` Slice in Rust",
      },
      prompt: {
        bn: "Rust-এ `fn first_word(s: &str) -> &str` লেখো যা কোনো হিপ অ্যালোকেশন ছাড়াই প্রথম স্পেসের আগ পর্যন্ত অংশটি স্লাইস হিসেবে রিটার্ন করবে। স্পেস না থাকলে পুরো `s` রিটার্ন করবে।",
        en: "Implement `fn first_word(s: &str) -> &str` in Rust returning a borrowed slice up to the first ASCII space with zero heap allocations (or the whole string if no space exists).",
      },
      hint: {
        bn: "`s.as_bytes().iter().enumerate()` চালিয়ে `b' '` খুঁজো এবং পেলে `&s[..i]` রিটার্ন করো।",
        en: "Iterate over `s.as_bytes().iter().enumerate()`, return `&s[..i]` upon finding `b' '`, and fall back to `s`.",
      },
      lang: "rust",
      sampleSolution: `fn first_word(s: &str) -> &str {
    for (i, &b) in s.as_bytes().iter().enumerate() {
        if b == b' ' {
            return &s[..i];
        }
    }
    s
}

fn main() {
    let line = String::from("memory safety matters");
    let word = first_word(&line);
    println!("First word: {word}");
}`,
    },

    nextBridge: {
      text: {
        bn: "এখন তুমি জানো ভাষাগুলো প্রোগ্রামের ভেতরে মেমোরি কীভাবে নিরাপদ রাখে। কিন্তু একটি ত্রুটিপূর্ণ প্রোগ্রাম যদি আরেকটি চলমান প্রোগ্রামের RAM-এ হাত দেওয়ার চেষ্টা করে, তখন **অপারেটিং সিস্টেম ও হার্ডওয়্যার** কীভাবে থামায়? পরের চ্যাপ্টার: **Virtual Memory ও Process Isolation**।",
        en: "Languages protect memory *inside* a process—but how does the **OS kernel and CPU hardware** stop one buggy process from corrupting another? Enter **Virtual Memory & Process Isolation**.",
      },
      nextSlug: "virtual-memory-address-space",
      nextTitle: { bn: "Virtual Memory ও প্রসেস আইসোলেশন", en: "Virtual Memory & Process Isolation" },
    },

    extraTradeoffs: [
      {
        label: { bn: "Buffer Overflow Defense", en: "Buffer Overflow Defense" },
        c: { bn: "কোনো বিল্ট-ইন চেক নেই (ASan/ম্যানুয়াল বাউন্ড দরকার)", en: "No built-in checks (relies on discipline + ASan)" },
        rust: { bn: "সব স্লাইস/Vec ইনডেক্সিংয়ে বাধ্যতামূলক বাউন্ড চেক (ইটারেটরে জিরো-কস্ট)", en: "Mandatory bounds checks (elided by iterators)" },
        csharp: { bn: "অ্যারে ও `Span<T>`-এ নিরাপদ বাউন্ড চেক (JIT অপ্টিমাইজড)", en: "Safe bounds checks on arrays & `Span<T>` (JIT-optimized)" },
      },
      {
        label: { bn: "Use-After-Free & Double-Free", en: "Use-After-Free & Double-Free" },
        c: { bn: "অত্যন্ত ঝুঁকিপূর্ণ — CVE-এর বড় উৎস", en: "High risk — leading cause of severe CVEs" },
        rust: { bn: "Ownership ও Lifetimes দিয়ে কম্পাইল টাইমেই নির্মূল", en: "Eliminated statically via Ownership & Lifetimes" },
        csharp: { bn: "Tracing GC থাকায় সেফ কোডে অসম্ভব", en: "Eliminated in safe code by the Tracing GC" },
      },
      {
        label: { bn: "Runtime Memory Overhead", en: "Runtime Memory Overhead" },
        c: { bn: "সর্বনিম্ন (শুধু অ্যালোকেটর মেটাডেটা)", en: "Minimal (allocator metadata only)" },
        rust: { bn: "সর্বনিম্ন (C-এর সমান, শূন্য GC হেডরুম)", en: "Minimal (matches C, zero GC headroom)" },
        csharp: { bn: "মাঝারি (GC-র জন্য বাড়তি হিপ হেডরুম ও অবজেক্ট হেডার)", en: "Moderate (object headers + GC heap headroom)" },
      },
    ],

    extraQuiz: [
      {
        id: "ms-q2",
        question: {
          bn: "Rust-এ `let a = String::from(\"hi\"); let b = a; println!(\"{a}\");` কম্পাইল করলে কোন এরর হবে?",
          en: "What happens when compiling `let a = String::from(\"hi\"); let b = a; println!(\"{a}\");` in Rust?",
        },
        options: [
          { bn: "`E0382`: `a`-এর মালিকানা `b`-তে move হয়ে যাওয়ায় `a` আর ব্যবহার করা যাবে না", en: "`E0382`: `a` was moved into `b` and can no longer be used" },
          { bn: "দুটোই `hi` প্রিন্ট করবে ও রানটাইমে ডাবল-ফ্রি হবে", en: "It prints `hi` and double-frees at runtime" },
          { bn: "GC স্বয়ংক্রিয়ভাবে `a`-কে বাঁচিয়ে রাখবে", en: "A hidden GC keeps `a` alive" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "`String` হিপে মালিকানা রাখে (`Copy` নয়), তাই `let b = a;` মালিকানা সরিয়ে দেয়—ফলে ডাবল-ফ্রি ও UAF কম্পাইল টাইমেই বন্ধ হয়।",
          en: "`String` is non-`Copy`, so assignment moves ownership and makes using `a` a compile error (`E0382`).",
        },
      },
      {
        id: "ms-q3",
        question: {
          bn: "C/C++ টেস্ট চালানোর সময় Use-After-Free ও Heap Buffer Overflow সাথে সাথে ধরার সেরা কম্পাইলার ফ্ল্যাগ কোনটি?",
          en: "Which compiler flag is best for catching Use-After-Free and Heap Buffer Overflows during C/C++ testing?",
        },
        options: [
          { bn: "`-O3`", en: "`-O3`" },
          { bn: "`-fsanitize=address`", en: "`-fsanitize=address`" },
          { bn: "`-nostdlib`", en: "`-nostdlib`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "AddressSanitizer (`-fsanitize=address`) redzone ও quarantine ব্যবহার করে UAF, double-free ও OOB সাথে সাথে স্ট্যাক-ট্রেসসহ ধরিয়ে দেয়।",
          en: "AddressSanitizer instruments memory accesses with shadow bytes and redzones to trap UAF and OOB bugs immediately.",
        },
      },
      {
        id: "ms-q4",
        question: {
          bn: "C#-এ `Span<T>` কেন `ref struct` হিসেবে ডিজাইন করা হয়েছে?",
          en: "Why is `Span<T>` declared as a `ref struct` in C#?",
        },
        options: [
          { bn: "যাতে এটি কখনো হিপে (ক্লাস ফিল্ডে) বসে স্ট্যাক বাফারের dangling reference বানাতে না পারে", en: "To keep it strictly on the stack so it can never outlive stack-allocated buffers" },
          { bn: "যাতে এটি শুধু `int` রাখতে পারে", en: "So it can only store `int` elements" },
          { bn: "যাতে GC এটিকে প্রতি মিলিসেকেন্ডে কপি করতে পারে", en: "So the GC copies it every millisecond" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "`Span<T>` স্ট্যাক বাফার (`stackalloc`)-ও নির্দেশ করতে পারে; তাই এটিকে স্ট্যাকে সীমাবদ্ধ রাখলে কখনোই dangling pointer তৈরি হতে পারে না।",
          en: "Because `Span<T>` can point into stack frames (`stackalloc`), restricting it to the stack guarantees lifetime safety.",
        },
      },
      {
        id: "ms-q5",
        question: {
          bn: "Rust-এ একটি ফাংশনের লোকাল ভ্যারিয়েবলের রেফারেন্স রিটার্ন করতে চাইলে কম্পাইলার কোন এরর দেয়?",
          en: "Which error does Rust emit if a function attempts to return a reference to a local variable?",
        },
        options: [
          { bn: "`E0515`: cannot return reference to local variable", en: "`E0515`: cannot return reference to local variable" },
          { bn: "Segmentation Fault", en: "Segmentation Fault" },
          { bn: "NullReferenceException", en: "NullReferenceException" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "Rust-এর borrow checker `E0515` দিয়ে প্রমাণ করে যে লোকাল ভ্যারিয়েবল রিটার্নের আগেই ধ্বংস হয়ে যাবে—তাই মালিকানা রিটার্ন করতে বাধ্য করে।",
          en: "Rust catches the dangling reference statically with `E0515`, requiring you to return an owned value instead.",
        },
      },
    ],
  },

  "virtual-memory-address-space": {
    primer: {
      title: {
        bn: "Virtual Memory-র ৫টি মূল স্তম্ভ",
        en: "Five Pillars of Virtual Memory",
      },
      intro: {
        bn: "আধুনিক অপারেটিং সিস্টেমে কোনো সাধারণ প্রোগ্রাম সরাসরি ফিজিক্যাল RAM ছুঁতে পারে না। প্রতিটি ঠিকানা কীভাবে অনুবাদ ও সুরক্ষিত হয় তা নিচের ৫টি শব্দে লুকানো।",
        en: "No ordinary user program ever touches raw physical DRAM addresses. These five mechanisms explain how the OS and CPU build that illusion.",
      },
      terms: [
        {
          term: "Virtual Address Space",
          meaning: {
            bn: "প্রতিটি প্রসেসকে দেওয়া ব্যক্তিগত লিনিয়ার ঠিকানার মানচিত্র (৬৪-বিটে সাধারণত ৪৮-বিট / ২৫৬ TB সীমা), যার ভেতরে শুধু ব্যবহৃত অংশই আসল RAM-এ থাকে।",
            en: "The private linear address map given to each process (typically 48-bit / 256 TB on x86-64), backed lazily by physical RAM only where touched.",
          },
        },
        {
          term: "MMU (Memory Management Unit)",
          meaning: {
            bn: "CPU-এর ভেতরের হার্ডওয়্যার সার্কিট যা প্রতিটি মেমোরি এক্সেসে ভার্চুয়াল ঠিকানাকে ফিজিক্যাল RAM ফ্রেমে অনুবাদ করে এবং Read/Write/Execute অনুমতি যাচাই করে।",
            en: "Dedicated CPU hardware that translates every virtual address to physical RAM and enforces Read/Write/Execute page permissions.",
          },
        },
        {
          term: "Kernel vs User Space",
          meaning: {
            bn: "ভার্চুয়াল স্পেসের নিচের অর্ধেক ইউজার প্রোগ্রামের (Ring 3), আর উপরের অর্ধেক OS কার্নেলের (Ring 0)। ইউজার কোড কার্নেলের ঠিকানায় হাত দিলেই হার্ডওয়্যার ফল্ট হয়।",
            en: "Lower virtual addresses belong to unprivileged user mode (Ring 3); upper addresses belong to the privileged OS kernel (Ring 0).",
          },
        },
        {
          term: "Copy-on-Write (CoW)",
          meaning: {
            bn: "`fork()`-এর পর প্যারেন্ট ও চাইল্ড প্রসেস একই ফিজিক্যাল RAM পেজ read-only হিসেবে শেয়ার করে; কেউ লিখতে গেলেই কেবল তখন OS আলাদা কপি বানায়।",
            en: "After `fork()`, parent and child share physical pages marked read-only; the OS copies a page lazily only when either process writes to it.",
          },
        },
        {
          term: "ASLR (Address Space Layout Randomization)",
          meaning: {
            bn: "প্রতিবার প্রোগ্রাম চালানোর সময় Stack, Heap ও শেয়ার্ড লাইব্রেরির শুরুর ঠিকানা এলোমেলো করে দেওয়া, যাতে অ্যাটাকার আগে থেকে মেমোরি ঠিকানা অনুমান করতে না পারে।",
            en: "Randomizing the base virtual addresses of the stack, heap, and shared libraries on every launch to thwart return-oriented exploits.",
          },
        },
      ],
    },

    naiveExample: {
      heading: {
        bn: "প্রথম চেষ্টা: Process A-এর পয়েন্টার ঠিকানা Process B-তে পড়া!",
        en: "First Attempt: Passing a Raw Pointer Address From Process A to Process B",
      },
      intro: {
        bn: "অনেক নতুন ডেভেলপার ভাবে—Process A যদি `0x55a1b2c3d010` ঠিকানাটা প্রিন্ট করে দেয়, তাহলে Process B ওই ঠিকানায় কাস্ট করেই সরাসরি ডেটা পড়তে পারবে! দেখো বাস্তবে কী হয়।",
        en: "Beginners often imagine passing a pointer's hex address from Process A to Process B over a pipe so Process B can dereference it directly. Watch the MMU slam the door shut!",
      },
      lang: "c",
      code: `#include <stdio.h>
#include <stdint.h>

int main(void) {
    // Suppose Process A printed address 0x55a1b2c3d010 and sent it here:
    uintptr_t foreign_addr = 0x55a1b2c3d010ULL;
    int *p = (int *)foreign_addr;

    // Dereferencing Process A's virtual address inside Process B:
    printf("Trying to read Process A's memory: %d\\n", *p);
    return 0;
}`,
      output: `Segmentation fault (core dumped)   [Exit code: 139 / SIGSEGV]`,
      whyItFailed: [
        {
          bn: "Process A এবং Process B-এর **Page Table সম্পূর্ণ আলাদা**। Process B-এর ভার্চুয়াল ম্যাপে `0x55a1b2c3d010` হয়তো মোটেও ম্যাপ করাই নেই (অথবা সম্পূর্ণ ভিন্ন কিছুর ঠিকানা)!",
          en: "Process A and Process B have completely independent **Page Tables**. In Process B, `0x55a1b2c3d010` is unmapped (or points to unrelated data).",
        },
        {
          bn: "MMU হার্ডওয়্যার অবৈধ অনুবাদ ধরে সাথে সাথে CPU-তে পেজ-ফল্ট ট্র্যাপ করে এবং OS Process B-কে `SIGSEGV` পাঠিয়ে মেরে ফেলে—Process A-এর এক বাইটও স্পর্শ করতে দেয় না।",
          en: "The CPU's MMU traps the invalid lookup and the OS terminates Process B with `SIGSEGV`, completely protecting Process A's memory.",
        },
        {
          bn: "দুটি প্রসেসের মধ্যে সত্যিই মেমোরি শেয়ার করতে হলে OS কার্নেলকে explicit ভাবে বলতে হয় (`mmap` `MAP_SHARED`, POSIX `shm_open`, বা Windows `MemoryMappedFile`)।",
          en: "To genuinely share memory across processes, both must ask the kernel explicitly via `mmap(MAP_SHARED)`, `shm_open`, or `MemoryMappedFile`.",
        },
      ],
    },

    microSteps: [
      {
        stepTitle: {
          bn: "ধাপ ১: ASLR চোখে দেখা — প্রতি রানে ঠিকানা বদলে যায়",
          en: "Step 1: Observing ASLR Randomization Across Two Runs",
        },
        explain: {
          bn: "একই কম্পাইল করা বাইনারি পরপর দুইবার চালালে Stack ও Heap-এর ভার্চুয়াল ঠিকানা আলাদা আসে—কারণ OS প্রতিবার ASLR দিয়ে লেআউট ঘুরিয়ে দেয়।",
          en: "Running the exact same binary twice prints completely different Stack and Heap virtual addresses because the kernel randomizes region bases on startup.",
        },
        lang: "c",
        code: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int stack_var = 1;
    int *heap_var = malloc(sizeof(int));
    printf("stack = %p\\nheap  = %p\\n", (void *)&stack_var, (void *)heap_var);
    free(heap_var);
    return 0;
}`,
        output: `# Run 1:
stack = 0x7ffc9b12a34c
heap  = 0x55f8c1d022a0
# Run 2 (ASLR active):
stack = 0x7ffea401981c
heap  = 0x56217a9e32a0`,
        breakdown: [
          {
            bn: "অ্যাটাকার যদি বাফার ওভারফ্লো করেও ফেলে, তবুও ঠিকানা না জানায় নির্দিষ্ট কোডে লাফ দেওয়া বহুগুণ কঠিন হয়ে যায়।",
            en: "Randomizing stack, heap, and libc bases stops attackers from hardcoding predictable jump targets.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ২: `fork()` ও Copy-on-Write (CoW) আইসোলেশন",
          en: "Step 2: `fork()` and Copy-on-Write Memory Isolation",
        },
        explain: {
          bn: "`fork()` নতুন প্রসেস বানালেও পুরো RAM সঙ্গে সঙ্গে কপি করে না—দুজন একই ফিজিক্যাল পেজ শেয়ার করে। চাইল্ড যখন `secret = 999` লেখে, ঠিক তখনই OS চাইল্ডের জন্য নতুন পেজ কপি করে দেয়!",
          en: "`fork()` starts in microseconds by sharing read-only physical pages. The instant the child writes `secret = 999`, a CoW page fault allocates a private copy without altering the parent.",
        },
        lang: "c",
        code: `#include <stdio.h>
#include <unistd.h>
#include <sys/wait.h>

int main(void) {
    int secret = 42;
    pid_t pid = fork();
    if (pid == 0) {
        secret = 999; // triggers Copy-on-Write fault for this 4KB page!
        printf("Child  addr=%p secret=%d\\n", (void *)&secret, secret);
        _exit(0);
    }
    waitpid(pid, NULL, 0);
    printf("Parent addr=%p secret=%d\\n", (void *)&secret, secret);
    return 0;
}`,
        output: `Child  addr=0x7ffe21b4c014 secret=999
Parent addr=0x7ffe21b4c014 secret=42`,
        breakdown: [
          {
            bn: "অবাক করা বিষয়: দুজনের ভার্চুয়াল ঠিকানা হুবহু এক (`0x7ffe21b4c014`), তবুও মান আলাদা (`999` বনাম `42`)—কারণ CoW-এর পর Page Table দুজনকে আলাদা ফিজিক্যাল ফ্রেমে পাঠিয়ে দিয়েছে!",
            en: "Notice the identical virtual address (`0x7ffe21b4c014`) holding two different values—CoW remapped the child's page to a fresh physical frame.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ৩: `mmap(MAP_SHARED)` দিয়ে আসল Shared Memory তৈরি",
          en: "Step 3: Sharing Memory Across Processes Safely with `mmap(MAP_SHARED)`",
        },
        explain: {
          bn: "যখন সত্যিই দুটি প্রসেসের মধ্যে ডেটা ভাগাভাগি করতে হয়, তখন `MAP_SHARED` ফ্ল্যাগ দিয়ে `mmap` করলে OS উভয় প্রসেসের Page Table-এ একই ফিজিক্যাল ফ্রেম ম্যাপ করে দেয়।",
          en: "`mmap` with `MAP_SHARED` instructs the kernel to point both processes' page tables at the exact same underlying physical RAM frame.",
        },
        lang: "c",
        code: `#include <stdio.h>
#include <sys/mman.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    int *shared = mmap(NULL, 4096, PROT_READ | PROT_WRITE,
                       MAP_SHARED | MAP_ANONYMOUS, -1, 0);
    *shared = 10;
    if (fork() == 0) {
        *shared = 777; // writes directly to the shared physical frame
        _exit(0);
    }
    wait(NULL);
    printf("Parent sees shared value: %d\\n", *shared);
    munmap(shared, 4096);
    return 0;
}`,
        output: `Parent sees shared value: 777`,
        breakdown: [
          {
            bn: "এখন আর CoW হচ্ছে না—উভয় প্রসেস সরাসরি একই ফিজিক্যাল RAM পেজে লিখছে ও পড়ছে, কোনো কার্নেল কপি ছাড়াই!",
            en: "With `MAP_SHARED`, writes bypass CoW and become immediately visible across process boundaries with zero serialization overhead.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ৪: C#-এ `MemoryMappedFile` দিয়ে নিরাপদ ভার্চুয়াল ম্যাপিং",
          en: "Step 4: Virtual File & IPC Mapping in C# (`MemoryMappedFile`)",
        },
        explain: {
          bn: "C#-এ `MemoryMappedFile` সরাসরি OS-এর `mmap` / `CreateFileMapping` ব্যবহার করে বড় ফাইল বা ক্রস-প্রসেস শেয়ার্ড মেমোরিতে পেজ-বাই-পেজ এক্সেস দেয়।",
          en: ".NET's `MemoryMappedFile` wraps OS virtual-memory mapping so processes can share bytes or randomly inspect multi-gigabyte files without loading everything into the Managed Heap.",
        },
        lang: "csharp",
        code: `using System;
using System.IO.MemoryMappedFiles;

using var mmf = MemoryMappedFile.CreateNew("DemoSharedSlot", 4096);
using var accessor = mmf.CreateViewAccessor(0, 64);

accessor.Write(0, 2026);
int value = accessor.ReadInt32(0);
Console.WriteLine($"Shared VM slot read: {value}");`,
        output: `Shared VM slot read: 2026`,
        breakdown: [
          {
            bn: "অন্য একটি .NET বা নেটিভ প্রসেস `MemoryMappedFile.OpenExisting(\"DemoSharedSlot\")` দিয়ে এই একই ফিজিক্যাল পেজ পড়তে পারবে।",
            en: "Another process opening `DemoSharedSlot` maps the exact same kernel-backed physical page into its own virtual address space.",
          },
        ],
      },
    ],

    symbolWarning: {
      title: {
        bn: "সতর্কতা: Virtual Memory-র ৪টি গুরুত্বপূর্ণ কনসেপ্ট",
        en: "Watch Out: Four Virtual Memory Concepts People Mix Up",
      },
      items: [
        {
          symbol: "0x0000... vs 0xFFFF...",
          context: { bn: "x86-64 User বনাম Kernel স্পেস", en: "x86-64 User vs Kernel split" },
          meaning: {
            bn: "নিচের অর্ধেক ইউজার প্রসেসের; উপরের `0xFFFF...` ঠিকানা শুধু OS কার্নেলের। ইউজার মোড থেকে ওখানে পড়তে গেলেই `SIGSEGV` হয়।",
            en: "Canonical lower addresses belong to user space; high `0xFFFF...` addresses are kernel-only and hardware-protected.",
          },
        },
        {
          symbol: "fork() + CoW",
          context: { bn: "কেন `fork()` এত দ্রুত?", en: "Why `fork()` is fast" },
          meaning: {
            bn: "১০ GB RAM নেওয়া Redis প্রসেস `fork()` করলে ১০ GB কপি হয় না—শুধু Page Table কপি হয়, আর বদলানো পেজগুলো পরে Copy-on-Write হয়।",
            en: "Forking a 10 GB Redis process copies only page tables upfront; physical RAM pages duplicate lazily on writes.",
          },
        },
        {
          symbol: "MAP_PRIVATE vs MAP_SHARED",
          context: { bn: "`mmap` ফ্ল্যাগের পার্থক্য", en: "`mmap` visibility flags" },
          meaning: {
            bn: "`MAP_PRIVATE` লিখলে CoW হয়ে শুধু নিজের কাছেই থাকে; `MAP_SHARED` লিখলে অন্য প্রসেস ও মূল ফাইলেও পরিবর্তন যায়।",
            en: "`MAP_PRIVATE` triggers Copy-on-Write local to your process; `MAP_SHARED` propagates writes to peer processes and the backing file.",
          },
        },
        {
          symbol: "VSZ vs RSS",
          context: { bn: "`ps` / `top` মেমোরি রিপোর্ট", en: "`ps` / `top` memory columns" },
          meaning: {
            bn: "`VSZ` মানে রিজার্ভ করা ভার্চুয়াল স্পেস (যা বিশাল হতে পারে), আর `RSS` হলো বর্তমানে ফিজিক্যাল RAM-এ থাকা আসল মেমোরি!",
            en: "`VSZ` is total reserved virtual address space; `RSS` (Resident Set Size) is what actually occupies physical RAM right now.",
          },
        },
      ],
    },

    expressionInspector: [
      {
        expr: "CR3 (x86-64) / TTBR0 (ARM64)",
        type: "CPU Control Register",
        value: "Physical root of Page Table",
        explanation: {
          bn: "Context Switch-এর সময় OS শুধু এই রেজিস্টার বদলে দিলেই পুরো Virtual Address Space মুহূর্তেই আরেক প্রসেসের হয়ে যায়!",
          en: "On a process context switch, the OS swaps this single register to switch the entire virtual address space.",
        },
      },
      {
        expr: "mmap(..., PROT_READ | PROT_WRITE, ...)",
        type: "OS System Call",
        value: "Virtual region ptr (or MAP_FAILED)",
        explanation: {
          bn: "কার্নেলের কাছে নির্দিষ্ট অনুমতিসহ (`R/W/X`) নতুন ভার্চুয়াল মেমোরি রেঞ্জ চায়। ব্যর্থ হলে `NULL` নয়, `MAP_FAILED` দেয়!",
          en: "Requests a virtual address range with hardware page protections; returns `MAP_FAILED` (not `NULL`) on error.",
        },
      },
      {
        expr: "fork() == 0",
        type: "pid_t check",
        value: "true in Child, false in Parent",
        explanation: {
          bn: "একই কল দুবার রিটার্ন করে: চাইল্ডে `0`, প্যারেন্টে চাইল্ডের `PID`—আর দুজনের ভার্চুয়াল স্পেস CoW দিয়ে আলাদা হয়।",
          en: "Returns `0` inside the newly cloned child process and the child's PID inside the parent, both sharing CoW pages.",
        },
      },
      {
        expr: "/proc/self/maps",
        type: "Linux virtual file",
        value: "Live VMA table (r-xp, rw-p)",
        explanation: {
          bn: "লিনাক্সে যেকোনো প্রসেসের সম্পূর্ণ ভার্চুয়াল মেমোরি ম্যাপ (`Text`, `Heap`, `Stack`, `mmap` ও অনুমতি) সরাসরি দেখা যায়।",
          en: "Exposes every mapped virtual memory area (code, heap, stack, shared libs) and its exact `rwxp` permissions on Linux.",
        },
      },
    ],

    walkthroughTitle: {
      bn: "সম্পূর্ণ তুলনা: প্রতিটি প্রসেসের ভার্চুয়াল ঠিকানা — C বনাম Rust বনাম C#",
      en: "Complete Walkthrough: Isolated Virtual Addresses in C, Rust, and C#",
    },

    traps: [
      {
        title: {
          bn: "Trap 1 (C): Read-Only `.rodata` পেজে লেখা → হার্ডওয়্যার `SIGSEGV`",
          en: "Trap 1 (C): Writing to a String Literal Mapped Read-Only → `SIGSEGV`",
        },
        severity: "crash",
        lang: "c",
        incorrectCode: `char *msg = "hello"; // lives in read-only .rodata page (r--p)
msg[0] = 'H';        // MMU blocks write -> SIGSEGV!`,
        errorOutput: `Segmentation fault (core dumped)`,
        correctCode: `char msg[] = "hello"; // copies bytes onto writable Stack page (rw-p)
msg[0] = 'H';         // completely safe!`,
        explanation: {
          bn: "স্ট্রিং লিটারেল `\"hello\"` থাকে read-only ভার্চুয়াল পেজে (`PROT_READ`)। সেখানে লিখতে গেলেই MMU হার্ডওয়্যার ফল্ট ঘটায়; বদলাতে হলে স্ট্যাক অ্যারে `char msg[]` নাও।",
          en: "String literals reside in read-only pages enforced by the MMU. Declaring `char msg[]` copies the literal into your writable Stack frame.",
        },
      },
      {
        title: {
          bn: "Trap 2 (Rust): ফাইল-ব্যাকড `mmap`-এ বাইরের প্রসেস ফাইল ছোট করলে → `SIGBUS` / UB",
          en: "Trap 2 (Rust): Uncoordinated External File Truncation Under `mmap` → `SIGBUS`",
        },
        severity: "security",
        lang: "rust",
        incorrectCode: `// Why memmap2::Mmap::map is marked unsafe in Rust:
// If another process truncates the mapped file while &[u8] is live,
// reading the slice triggers a hardware SIGBUS or data race!
let bytes: &[u8] = unsafe { &Mmap::map(&file)? };
let first = bytes[4096]; // SIGBUS if file shrunk below 4097 bytes!`,
        errorOutput: `Bus error (core dumped)   [SIGBUS — mapped file truncated beneath virtual page]`,
        correctCode: `use std::fs;
// For files other processes may modify/truncate, standard read I/O is 100% safe:
let bytes = fs::read("shared.dat")?;
if let Some(&b) = bytes.get(4096) {
    println!("Safe byte: {b}");
}`,
        explanation: {
          bn: "Rust-এ ফাইল `mmap` সবসময় `unsafe`—কারণ অন্য প্রসেস ফাইলটি বদলে বা ছোট করে দিলে `&[u8]`-এর immutability গ্যারান্টি ভেঙে যায়। বাইরের পরিবর্তন সম্ভব হলে সাধারণ `fs::read` বা ফাইল লক ব্যবহার করো।",
          en: "File-backed `mmap` is `unsafe` in Rust because external file modifications violate `&[u8]` immutability and truncation causes `SIGBUS`. Use buffered file I/O unless you control all writers.",
        },
      },
      {
        title: {
          bn: "Trap 3 (C#): বিশাল ফাইল `File.ReadAllBytes`-এ লোড করা → OOM / LOH স্পাইক",
          en: "Trap 3 (C#): Loading a Multi-GB File Into Heap via `File.ReadAllBytes` → OOM",
        },
        severity: "perf",
        lang: "csharp",
        incorrectCode: `// Tries to allocate a single contiguous 2 GB array on the LOH!
byte[] huge = File.ReadAllBytes("2gb-index.bin");
int header = BitConverter.ToInt32(huge, 0);`,
        errorOutput: `Unhandled exception. System.OutOfMemoryException: Array dimensions exceeded supported range.`,
        correctCode: `using System.IO.MemoryMappedFiles;

using var mmf = MemoryMappedFile.CreateFromFile("2gb-index.bin", FileMode.Open);
using var view = mmf.CreateViewAccessor(0, 4096, MemoryMappedFileAccess.Read);
int header = view.ReadInt32(0); // OS faults in only one 4KB page!`,
        explanation: {
          bn: "`MemoryMappedFile` পুরো ফাইল RAM-এ না তুলে শুধু স্পর্শ করা ৪ KB পেজগুলোকে অন-ডিমান্ড ম্যাপ করে—তাই ৩২-বিট/কম RAM সার্ভারেও ২ GB ফাইলের নির্দিষ্ট অংশ মুহূর্তে পড়া যায়।",
          en: "`MemoryMappedFile` maps only the requested window on demand via OS paging, avoiding huge LOH allocations and OOM crashes.",
        },
      },
    ],

    advancedDive: {
      heading: {
        bn: "Virtual Memory-র ভেতরের নিরাপত্তা: NX/DEP, Guard Pages, এবং Redis `BGSAVE`",
        en: "Virtual Memory Defenses & Scale: NX/DEP, Guard Pages, and Redis `BGSAVE`",
      },
      intro: {
        bn: "ভার্চুয়াল মেমোরি শুধু আইসোলেশন নয়—আধুনিক সাইবার সিকিউরিটি ও ডাটাবেস ব্যাকআপ সিস্টেমের প্রধান ইঞ্জিন।",
        en: "Beyond process isolation, virtual memory permissions power modern exploit mitigations and zero-downtime database snapshots.",
      },
      blocks: [
        {
          title: {
            bn: "১. W^X (Write XOR Execute) ও Guard Pages",
            en: "1. W^X (NX/DEP) and Stack Guard Pages",
          },
          body: {
            bn: "আধুনিক OS কোনো পেজকে একসাথে `Writable` এবং `Executable` করে না (W^X / NX bit), যাতে অ্যাটাকার স্ট্যাকে শেলকোড লিখে তা চালাতে না পারে। এছাড়া প্রতিটি থ্রেডের স্ট্যাকের নিচে একটি unmapped **Guard Page** রাখা হয়—স্ট্যাক উপচে পড়লেই `SIGSEGV` দিয়ে সাথে সাথে থামিয়ে দেয়।",
            en: "Modern OSes enforce Write-XOR-Execute (NX/DEP) so writable buffers cannot execute injected shellcode, and place unmapped **Guard Pages** below every thread stack to catch stack overflows immediately.",
          },
        },
        {
          title: {
            bn: "২. বাস্তব সিস্টেমে Copy-on-Write: Redis `BGSAVE`",
            en: "2. Copy-on-Write in Production: How Redis Snapshots Without Blocking",
          },
          body: {
            bn: "Redis ডিস্কে স্ন্যাপশট (`RDB`) নেওয়ার সময় `fork()` ডাকে। চাইল্ড প্রসেস নিশ্চিন্তে পুরোনো ডেটা ডিস্কে লিখতে থাকে আর প্যারেন্ট নতুন রিকোয়েস্ট সার্ভ করতে থাকে! CoW-এর কারণে শুধু বদলানো ৪ KB পেজগুলোই ডুপ্লিকেট হয়। তবে রাইট-হেভি লোডে অনেক পেজ বদলে গেলে RAM দ্বিগুণ হতে পারে—তাই সার্ভারে হেডরুম রাখতে হয়।",
            en: "Redis calls `fork()` to dump a point-in-time snapshot in the child while the parent serves traffic. CoW duplicates only modified 4 KB pages—though write-heavy bursts require extra RAM headroom.",
          },
        },
      ],
      checklist: [
        {
          bn: "মেমোরি মনিটরিংয়ে `VSZ` দেখে আতঙ্কিত না হয়ে আসল ফিজিক্যাল ব্যবহারের জন্য `RSS` (এবং `PSS`) দেখো।",
          en: "Track `RSS` (Resident Set Size) rather than `VSZ` when diagnosing real physical RAM usage.",
        },
        {
          bn: "C-তে `mmap()` ব্যর্থ হয়েছে কিনা চেক করতে `== NULL` নয়, সর্বদা `== MAP_FAILED` চেক করো।",
          en: "Always check `mmap()` return values against `MAP_FAILED`, never `NULL`.",
        },
        {
          bn: "সার্ভার ও বাইনারিতে ASLR এবং NX/DEP (PIE) সিকিউরিটি ফ্ল্যাগ সবসময় চালু রাখো।",
          en: "Keep PIE, ASLR, and NX/DEP enabled in production builds to harden virtual address layouts.",
        },
        {
          bn: "বড় ফাইল বা IPC-তে `mmap` / `MemoryMappedFile` ব্যবহার করলে ডিস্ক ও কনকারেন্ট রাইটারদের সিঙ্ক্রোনাইজেশন আগে ডিজাইন করো।",
          en: "Design clear locking or immutability rules whenever sharing `mmap` regions across processes.",
        },
      ],
    },

    practicePrompt: {
      title: {
        bn: "মিনি চ্যালেঞ্জ: `fork()` + `mmap` ক্রস-প্রসেস কাউন্টার",
        en: "Mini Challenge: Cross-Process Result Passing with `mmap` + `fork`",
      },
      prompt: {
        bn: "C-তে একটি প্রোগ্রাম লেখো যা `mmap` দিয়ে ১ পেজ `MAP_SHARED | MAP_ANONYMOUS` মেমোরি নেবে, `fork()` করে চাইল্ডে ১ থেকে ১০০-এর যোগফল সেই শেয়ার্ড মেমোরিতে লিখবে, এবং প্যারেন্ট `waitpid` শেষে সেই ফলাফল প্রিন্ট করে `munmap` করবে।",
        en: "Write a C program that maps a shared anonymous page via `mmap`, forks a child that computes the sum of `1..100` into that shared page, and lets the parent wait, print the result, and call `munmap`.",
      },
      hint: {
        bn: "`long *res = mmap(NULL, 4096, PROT_READ | PROT_WRITE, MAP_SHARED | MAP_ANONYMOUS, -1, 0);` নিয়ে `res == MAP_FAILED` চেক করো।",
        en: "Allocate `long *res` with `MAP_SHARED | MAP_ANONYMOUS`, verify `res != MAP_FAILED`, wait for the child, then unmap.",
      },
      lang: "c",
      sampleSolution: `#include <stdio.h>
#include <sys/mman.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    long *res = mmap(NULL, 4096, PROT_READ | PROT_WRITE,
                     MAP_SHARED | MAP_ANONYMOUS, -1, 0);
    if (res == MAP_FAILED) return 1;

    pid_t pid = fork();
    if (pid == 0) {
        long sum = 0;
        for (long i = 1; i <= 100; i++) sum += i;
        *res = sum;
        _exit(0);
    }
    waitpid(pid, NULL, 0);
    printf("Sum from child via shared VM: %ld\\n", *res);
    munmap(res, 4096);
    return 0;
}`,
    },

    nextBridge: {
      text: {
        bn: "এখন তুমি জানো প্রতিটি প্রসেস কীভাবে নিজের ভার্চুয়াল স্পেসে থাকে এবং MMU কীভাবে আইসোলেশন রক্ষা করে। কিন্তু এই অনুবাদ কি সত্যিই প্রতি মেমোরি এক্সেসে ধীর হয়ে পড়ে না? পরের চ্যাপ্টারে দেখি **4KB Paging, Multi-Level Page Tables এবং সুপার-ফাস্ট TLB ক্যাশ!**",
        en: "Now you know how each process gets an isolated virtual space. But how does the CPU translate billions of virtual addresses per second without stalling? Next up: **Paging, Multi-Level Page Tables & the TLB Cache!**",
      },
      nextSlug: "paging-and-tlb",
      nextTitle: { bn: "Paging, Page Table ও TLB ক্যাশ", en: "Paging, Page Tables & TLB Cache" },
    },

    extraTradeoffs: [
      {
        label: { bn: "Memory-Mapped I/O API", en: "Memory-Mapped I/O API" },
        c: { bn: "সরাসরি `mmap` (POSIX) / `MapViewOfFile` (Win32)", en: "Direct `mmap` (POSIX) / `MapViewOfFile` (Win32)" },
        rust: { bn: "`memmap2` ক্রেট (`unsafe` কারণ বাইরের ফাইল বদলাতে পারে)", en: "`memmap2` crate (`unsafe` due to external mutation)" },
        csharp: { bn: "বিল্ট-ইন `MemoryMappedFile` ও `CreateViewAccessor`", en: "Built-in cross-platform `MemoryMappedFile`" },
      },
      {
        label: { bn: "Shared Memory Safety", en: "Shared Memory Safety" },
        c: { bn: "কোনো গার্ড নেই — ম্যানুয়াল সিঙ্ক ও বাউন্ড চেক", en: "No guardrails — manual sync & bounds" },
        rust: { bn: "`unsafe` সীমানায় আলাদা করা; অ্যাটমিক দিয়ে নিরাপদ মোড়ক", en: "Isolated inside `unsafe` wrappers with atomics" },
        csharp: { bn: "অ্যাক্সেসর বাউন্ড-চেকড; ক্রস-প্রসেস লকের জন্য named `Mutex`", en: "Bounds-checked accessors + named `Mutex` IPC" },
      },
      {
        label: { bn: "ASLR & Guard Page Control", en: "ASLR & Guard Page Control" },
        c: { bn: "কার্নেল ও লিঙ্কার ফ্ল্যাগে পূর্ণ নিয়ন্ত্রণ (`mprotect`)", en: "Full syscall control (`mprotect`, guard pages)" },
        rust: { bn: "সিস্টেম ডেফল্ট সুরক্ষা + `libc::mprotect` সাপোর্ট", en: "OS defaults + direct `libc::mprotect` when needed" },
        csharp: { bn: ".NET রানটাইম ও OS স্বয়ংক্রিয়ভাবে ম্যানেজ করে", en: "Managed automatically by the .NET runtime & OS" },
      },
    ],

    extraQuiz: [
      {
        id: "vm-q2",
        question: {
          bn: "লিনাক্সে `fork()` করার পর প্যারেন্ট ও চাইল্ড প্রসেসের ক্ষেত্রে Copy-on-Write (CoW) ঠিক কখন নতুন ফিজিক্যাল পেজ কপি করে?",
          en: "Under Linux Copy-on-Write (`fork()`), when is a shared physical memory page actually duplicated?",
        },
        options: [
          { bn: "`fork()` কল করার মুহূর্তেই পুরো RAM কপি হয়ে যায়", en: "Immediately when `fork()` is called" },
          { bn: "প্যারেন্ট বা চাইল্ডের যেকোনো একটি ওই পেজে প্রথমবার write করার সময়", en: "Lazily on the first write to that page by either parent or child" },
          { bn: "শুধুমাত্র প্রসেস বন্ধ হওয়ার সময়", en: "Only when a process exits" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "CoW পেজগুলোকে শুরুতে read-only হিসেবে শেয়ার করে; প্রথম write-এই পেজ-ফল্ট ঘটে এবং কার্নেল নতুন প্রাইভেট কপি তৈরি করে।",
          en: "Shared pages are marked read-only; the first write triggers a fault that allocates a private physical copy.",
        },
      },
      {
        id: "vm-q3",
        question: {
          bn: "ASLR (Address Space Layout Randomization)-এর মূল উদ্দেশ্য কী?",
          en: "What is the primary goal of ASLR (Address Space Layout Randomization)?",
        },
        options: [
          { bn: "CPU ক্লক স্পিড বাড়ানো", en: "Increasing CPU clock speed" },
          { bn: "প্রতি রানে Stack/Heap/Library ঠিকানা এলোমেলো করে মেমোরি এক্সপ্লয়েট কঠিন করা", en: "Randomizing stack, heap, and library addresses each run to harden against exploits" },
          { bn: "ফিজিক্যাল RAM কমপ্রেস করা", en: "Compressing physical RAM" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "মেমোরির ঠিকানা আগে থেকে অনুমান করা না গেলে বাফার ওভারফ্লো বা ROP এক্সপ্লয়েট সফল করা অত্যন্ত কঠিন হয়ে পড়ে।",
          en: "Randomizing base addresses prevents attackers from reliably jumping to known memory locations.",
        },
      },
      {
        id: "vm-q4",
        question: {
          bn: "C-তে `char *s = \"hello\"; s[0] = 'H';` চালালে কেন `SIGSEGV` হয়?",
          en: "Why does `char *s = \"hello\"; s[0] = 'H';` trigger a `SIGSEGV` crash in C?",
        },
        options: [
          { bn: "স্ট্রিংটি read-only ভার্চুয়াল পেজে (`.rodata`) ম্যাপ করা, তাই MMU রাইট আটকে দেয়", en: "The literal lives in a read-only virtual page (`.rodata`), so the MMU blocks writes" },
          { bn: "`'H'` কোনো বৈধ ASCII অক্ষর নয়", en: "`'H'` is not a valid ASCII character" },
          { bn: "`char *` কখনো ৫ অক্ষরের স্ট্রিং রাখতে পারে না", en: "`char *` cannot point to 5-character strings" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "OS `.rodata` পেজকে `PROT_READ` হিসেবে ম্যাপ করে; রাইট করতে গেলেই হার্ডওয়্যার প্রোটেকশন ফল্ট ঘটে।",
          en: "The OS marks `.rodata` pages read-only in the page table, causing a hardware protection fault on write.",
        },
      },
      {
        id: "vm-q5",
        question: {
          bn: "`mmap()` ব্যবহার করে দুটি আলাদা প্রসেসের মধ্যে পরিবর্তনগুলো একে অপরকে দেখাতে হলে কোন ফ্ল্যাগ জরুরি?",
          en: "Which `mmap()` flag is required so memory writes by one process are visible to another process sharing the mapping?",
        },
        options: [
          { bn: "`MAP_PRIVATE`", en: "`MAP_PRIVATE`" },
          { bn: "`MAP_SHARED`", en: "`MAP_SHARED`" },
          { bn: "`PROT_NONE`", en: "`PROT_NONE`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`MAP_SHARED` উভয় প্রসেসকে একই ফিজিক্যাল ফ্রেমে ম্যাপ করে, যেখানে `MAP_PRIVATE` Copy-on-Write করে পরিবর্তন আলাদা রেখে দেয়।",
          en: "`MAP_SHARED` maps both processes to the same physical frames, whereas `MAP_PRIVATE` isolates writes via CoW.",
        },
      },
    ],
  },

  "paging-and-tlb": {
    primer: {
      title: {
        bn: "Paging ও TLB-র ৫টি জরুরি শব্দ",
        en: "Five Key Terms for Paging & TLB Performance",
      },
      intro: {
        bn: "কেন একই `O(N^2)` কোড ডেটা সাজানোর ধরন বদলালেই ১০ গুণ দ্রুত হয়ে যায়? উত্তর লুকিয়ে আছে 4KB পেজ, মাল্টি-লেভেল টেবিল ও TLB ক্যাশের ভেতর।",
        en: "Why can two `O(N^2)` loops differ by 10x in wall-clock speed? The answer lives inside 4 KB pages, multi-level page tables, and the CPU's TLB.",
      },
      terms: [
        {
          term: "4 KB Page & Frame",
          meaning: {
            bn: "ভার্চুয়াল মেমোরির ৪,০৯৬ বাইটের (`2^12`) একককে **Page**, আর ফিজিক্যাল RAM-এর সমান ৪,০৯৬ বাইটের স্লটকে **Frame** বলে।",
            en: "A fixed 4,096-byte (`2^12`) chunk of virtual memory is a **Page**; its matching 4,096-byte physical RAM slot is a **Frame**.",
          },
        },
        {
          term: "4-Level Page Table (x86-64)",
          meaning: {
            bn: "বিশাল ৪৮-বিট স্পেসের জন্য একক টেবিল রাখলে প্রতি প্রসেসে গিগাবাইট RAM লাগত—তাই x86-64 ট্রি আকারে ৪ স্তর (`PML4 -> PDPT -> PD -> PT`) ব্যবহার করে।",
            en: "A flat table for 48-bit addresses would waste gigabytes per process, so x86-64 walks a sparse 4-level radix tree (`PML4 -> PDPT -> PD -> PT`).",
          },
        },
        {
          term: "TLB (Translation Lookaside Buffer)",
          meaning: {
            bn: "CPU কোরের ভেতরে থাকা ক্ষুদ্র আল্ট্রা-ফাস্ট হার্ডওয়্যার ক্যাশ (~৬৪ থেকে ১,৫৩৬ এন্ট্রি) যা সম্প্রতি ব্যবহৃত `VPN -> PFN` অনুবাদ ~১ ন্যানোসেকেন্ডে দেয়।",
            en: "A tiny on-core hardware cache (~64 to 1,536 entries) storing recent `VPN -> PFN` translations so hits complete in ~1 nanosecond.",
          },
        },
        {
          term: "Minor vs Major Page Fault",
          meaning: {
            bn: "**Minor fault**: পেজ RAM-এ আছে বা নতুন শূন্য পেজ দরকার (ডিস্ক I/O নেই, ~কয়েক মাইক্রোসেকেন্ড)। **Major fault**: পেজ ডিস্ক/SSD থেকে আনতে হয় (~মিলিসেকেন্ড, হাজারগুণ ধীর!)।",
            en: "**Minor fault**: resolved purely in RAM (demand-zero or CoW, microseconds). **Major fault**: requires reading from disk/SSD (milliseconds—orders of magnitude slower).",
          },
        },
        {
          term: "Huge Pages (2 MB)",
          meaning: {
            bn: "৪ KB-এর বদলে ২ MB (`512x` বড়) পেজ—ফলে মাত্র ১টি TLB এন্ট্রি ২ MB মেমোরি কভার করে এবং বড় ডাটাবেসে TLB মিস নাটকীয়ভাবে কমে যায়।",
            en: "2 MB pages cover `512x` more memory per TLB entry than 4 KB pages, dramatically boosting TLB reach for large heaps and databases.",
          },
        },
      ],
    },

    naiveExample: {
      heading: {
        bn: "প্রথম চেষ্টা: Column-Major লুপে TLB ও ক্যাশ থ্র্যাশিং!",
        en: "First Attempt: Column-Major Traversal Thrashing the TLB & L1 Cache",
      },
      intro: {
        bn: "একটি `4096 x 4096` (`64 MB`) ম্যাট্রিক্সের সব উপাদান যোগ করতে গিয়ে ভুলক্রমে কলাম (`c`) বাইরের লুপে আর রো (`r`) ভেতরের লুপে দিলে কী বিপর্যয় ঘটে দেখো!",
        en: "Summing a `4096 x 4096` (`64 MB`) matrix looks identical in Big-O either way—yet putting column `c` in the outer loop jumps `16 KB` (4 pages!) on every single addition!",
      },
      lang: "c",
      code: `#include <stdio.h>
#include <stdint.h>

#define N 4096
static int grid[N][N]; // 4096 * 4096 * 4 bytes = 64 MB (16,384 pages)

int64_t sum_column_major(void) {
    int64_t total = 0;
    for (int c = 0; c < N; c++) {
        for (int r = 0; r < N; r++) {
            // Every step jumps +16,384 bytes = 4 full 4KB pages!
            total += grid[r][c];
        }
    }
    return total;
}

int main(void) {
    printf("Column-major sum: %lld\\n", (long long)sum_column_major());
    return 0;
}`,
      output: `Column-major sum: 0
(Typical benchmark on x86-64: ~180 ms vs ~14 ms for Row-major -> ~12x SLOWER!)`,
      whyItFailed: [
        {
          bn: "প্রতিটি রো `4096 * 4 = 16,384` বাইট (ঠিক ৪টি ৪ KB পেজ)। `grid[r][c]`-এ `r` বাড়ালে প্রতি ধাপে CPU নতুন ৪ KB পেজে লাফ দেয়!",
          en: "Each row spans `16 KB` (4 separate 4 KB pages). Incrementing `r` in the inner loop touches 4,096 distinct pages before revisiting row 0—overflowing the TLB completely.",
        },
        {
          bn: "L1 TLB-তে সাধারণত মাত্র ~৬৪ এন্ট্রি থাকে; ৪,০৯৬টি পেজে ক্রমাগত লাফালাফি করলে **প্রতিবার TLB Miss + ৪-লেভেল Page Table walk** ঘটে!",
          en: "With ~64 L1 TLB entries, cycling across 4,096 pages causes relentless **TLB misses**, forcing hardware 4-level page-table walks and DRAM stalls.",
        },
        {
          bn: "একইভাবে প্রতিটি ৬৪-বাইট CPU ক্যাশ লাইনে ১৬টি `int` লোড হলেও মাত্র ১টি ব্যবহার করে বাকি ১৫টি ফেলে দেওয়া হয়!",
          en: "Each 64-byte cache line fetches 16 ints, yet column-major reads only 1 and discards the other 15 before eviction.",
        },
      ],
    },

    microSteps: [
      {
        stepTitle: {
          bn: "ধাপ ১: ভার্চুয়াল অ্যাড্রেস ভেঙে `VPN` ও `Offset` বের করো",
          en: "Step 1: Split a Virtual Address into Page Number (`VPN`) and 12-Bit `Offset`",
        },
        explain: {
          bn: "যেহেতু `4096 = 2^12`, যেকোনো ভার্চুয়াল ঠিকানার নিচের ১২ বিট হলো পেজের ভেতরের অফসেট (`& 0xFFF`), আর উপরের বিটগুলো হলো পেজ নম্বর (`>> 12`)।",
          en: "Because `4096 = 2^12`, the lowest 12 bits (`& 0xFFF`) select the byte offset inside the page, and the upper bits (`>> 12`) identify the Virtual Page Number.",
        },
        lang: "c",
        code: `#include <stdio.h>
#include <stdint.h>

int main(void) {
    uint64_t vaddr = 0x00007fff12345abcULL;
    uint64_t vpn    = vaddr >> 12;
    uint64_t offset = vaddr & 0xFFFULL;
    printf("vaddr  = 0x%012llx\\n", (unsigned long long)vaddr);
    printf("VPN    = 0x%llx\\n",    (unsigned long long)vpn);
    printf("Offset = 0x%03llx (%llu bytes into page)\\n",
           (unsigned long long)offset, (unsigned long long)offset);
    return 0;
}`,
        output: `vaddr  = 0x7fff12345abc
VPN    = 0x7fff12345
Offset = 0xabc (2748 bytes into page)`,
        breakdown: [
          {
            bn: "অনুবাদের সময় MMU কখনোই নিচের ১২ বিট (`0xabc`) বদলায় না—শুধু `VPN` কে `PFN` দিয়ে প্রতিস্থাপন করে।",
            en: "During translation, the MMU replaces only `VPN` with the Physical Frame Number (`PFN`); the 12-bit offset passes through untouched.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ২: Row-Major স্ক্যানে ১টি TLB এন্ট্রি দিয়ে ১,০২৪টি `int` পড়া",
          en: "Step 2: Row-Major Order Reuses Each TLB Entry 1,024 Times",
        },
        explain: {
          bn: "শুধু `r` ও `c` লুপের ক্রম বদলে দিলেই পাশাপাশি বাইট পড়া হয়—ফলে ১টি TLB Hit-এ টানা `4096 / 4 = 1024`টি `int` পড়া হয়ে যায়!",
          en: "Swapping the two `for` lines makes memory access sequential: 1 TLB entry serves 1,024 consecutive `int`s and the hardware prefetcher streams cache lines ahead of the CPU.",
        },
        lang: "c",
        code: `#include <stdio.h>
#include <stdint.h>

#define N 4096
static int grid[N][N];

int64_t sum_row_major(void) {
    int64_t total = 0;
    for (int r = 0; r < N; r++) {
        for (int c = 0; c < N; c++) {
            total += grid[r][c]; // sequential +4 bytes -> 99.9% TLB hit!
        }
    }
    return total;
}

int main(void) {
    printf("Row-major sum: %lld\\n", (long long)sum_row_major());
    return 0;
}`,
        output: `Row-major sum: 0
(Typical benchmark: ~14 ms — >10x faster than column-major!)`,
        breakdown: [
          {
            bn: "কোনো অ্যালগরিদম বদলানো হয়নি, Big-O আগের মতোই `O(N^2)`—কিন্তু হার্ডওয়্যার locality-র কারণে গতি ১০× বেড়ে গেছে।",
            en: "Same `O(N^2)` work, over 10x faster simply by respecting 4 KB pages and 64-byte cache lines.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ৩: Linux-এ 2 MB Huge Pages (`MADV_HUGEPAGE`) অনুরোধ করা",
          en: "Step 3: Boosting TLB Reach 512x with 2 MB Huge Pages on Linux",
        },
        explain: {
          bn: "বড় হ্যাশ টেবিল বা ইন-মেমোরি ইনডেক্সে র‍্যান্ডম এক্সেস এড়ানো যায় না। তখন `madvise(..., MADV_HUGEPAGE)` দিলে ৬৪ MB বাফার ১৬,৩৮৪টি পেজের বদলে মাত্র **৩২টি ২ MB পেজে** ফিট হয়ে যায়!",
          en: "For giant hash tables with unavoidable random lookups, `MADV_HUGEPAGE` shrinks 64 MB from 16,384 small pages down to just **32 Huge Pages**—fitting the entire table inside L1 TLB!",
        },
        lang: "c",
        code: `#include <stdio.h>
#include <stdlib.h>
#include <sys/mman.h>

int main(void) {
    size_t len = 64 * 1024 * 1024; // 64 MB
    void *buf = aligned_alloc(2 * 1024 * 1024, len);
    if (!buf) return 1;
    madvise(buf, len, MADV_HUGEPAGE); // hint kernel to back with 2MB pages
    printf("64 MB buffer = 32 Huge Pages (vs 16,384 standard 4KB pages)\\n");
    free(buf);
    return 0;
}`,
        output: `64 MB buffer = 32 Huge Pages (vs 16,384 standard 4KB pages)`,
        breakdown: [
          {
            bn: "৬৪ এন্ট্রির TLB ৪ KB পেজে মাত্র ২৫৬ KB কভার করে, কিন্তু ২ MB Huge Page-এ ১২৮ MB কভার করে!",
            en: "A 64-entry TLB covers only 256 KB with 4 KB pages, but jumps to 128 MB of instant coverage with 2 MB Huge Pages.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ৪: Rust-এ ফ্ল্যাট `Vec<i32>` দিয়ে Contiguous Locality",
          en: "Step 4: Flat `Vec<i32>` in Rust for Single-Block TLB Locality",
        },
        explain: {
          bn: "`Vec<Vec<i32>>` প্রতিটি রো-কে আলাদা হিপ ব্লকে ছড়িয়ে রাখে। একক ফ্ল্যাট `Vec<i32>` সব রো-কে পাশাপাশি রেখে TLB ও প্রিফেচারকে সর্বোচ্চ সচল রাখে।",
          en: "Unlike `Vec<Vec<i32>>`, which scatters rows across separate heap blocks, a flat `Vec<i32>` packs the entire matrix into one contiguous virtual range.",
        },
        lang: "rust",
        code: `struct Matrix { cols: usize, data: Vec<i32> }

impl Matrix {
    fn new(rows: usize, cols: usize) -> Self {
        Self { cols, data: vec![1; rows * cols] }
    }
    fn sum_all(&self) -> i64 {
        self.data.iter().map(|&x| x as i64).sum() // single sequential scan!
    }
}

fn main() {
    let m = Matrix::new(1024, 1024);
    println!("Flat sum = {} (cols={})", m.sum_all(), m.cols);
}`,
        output: `Flat sum = 1048576 (cols=1024)`,
        breakdown: [
          {
            bn: "একটাই হিপ অ্যালোকেশন, কোনো পয়েন্টার-চেজিং নেই, এবং ইটারেটর লুপে বাউন্ড-চেকও অপ্টিমাইজ হয়ে SIMD ভেক্টরাইজ হয়!",
            en: "One heap allocation, zero pointer chasing, and the linear iterator auto-vectorizes cleanly with SIMD.",
          },
        ],
      },
    ],

    symbolWarning: {
      title: {
        bn: "সতর্কতা: Paging ও TLB-র ৪টি বিভ্রান্তিকর বিষয়",
        en: "Watch Out: Four Paging & TLB Distinctions",
      },
      items: [
        {
          symbol: "VPN | Offset (12b)",
          context: { bn: "4 KB পেজ অ্যাড্রেস বিভাজন", en: "4 KB page address split" },
          meaning: {
            bn: "পেজ সাইজ ৪ KB হলে অফসেট সবসময় ১২ বিট (`2^12 = 4096`)। ২ MB Huge Page-এ অফসেট হয় ২১ বিট (`2^21`)।",
            en: "4 KB pages use a 12-bit offset (`2^12`); 2 MB huge pages use a 21-bit offset (`2^21`) and skip the bottom page-table level.",
          },
        },
        {
          symbol: "PML4->PDPT->PD->PT",
          context: { bn: "x86-64 ৪-লেভেল ওয়াক", en: "x86-64 4-level page walk" },
          meaning: {
            bn: "TLB Miss হলে হার্ডওয়্যার পেজ-ওয়াকারকে RAM থেকে সর্বোচ্চ ৪ বার টেবিল পড়তে হয়—তারপর ৫ম বারে আসল ডেটা আসে!",
            en: "A cold TLB miss can trigger up to 4 dependent memory reads just to find the physical address before reading your actual data.",
          },
        },
        {
          symbol: "Minor vs Major vs SIGSEGV",
          context: { bn: "৩ ধরনের Page Fault", en: "Three types of Page Fault" },
          meaning: {
            bn: "সব Page Fault এরর নয়! Minor fault সাধারণ demand-paging, Major fault ডিস্ক থেকে সোয়াপ/ফাইল লোড, আর অবৈধ ঠিকানাই কেবল `SIGSEGV`।",
            en: "Not every page fault is a crash: Minor faults wire RAM on demand, Major faults read disk, and only invalid permissions cause `SIGSEGV`.",
          },
        },
        {
          symbol: "TLB Shootdown",
          context: { bn: "মাল্টি-কোর `munmap` খরচ", en: "Multi-core `munmap` cost" },
          meaning: {
            bn: "এক কোর পেজ আনম্যাপ করলে অন্য সব কোরকে IPI ইন্টারাপ্ট পাঠিয়ে পুরোনো TLB এন্ট্রি মুছতে হয়—ঘনঘন `mmap`/`munmap` করলে সার্ভার ধীর হয়ে যায়।",
            en: "Unmapping memory forces inter-processor interrupts (IPIs) to flush stale TLB entries on peer cores—expensive in high-thread services.",
          },
        },
      ],
    },

    expressionInspector: [
      {
        expr: "addr >> 12",
        type: "uint64_t (VPN)",
        value: "Virtual Page Number",
        explanation: {
          bn: "৪,০৯৬ দিয়ে ভাগ করার বিট-শিফট রূপ—কোন ৪ KB পেজে ঠিকানাটি আছে তা বের করে।",
          en: "Dividing by 4,096 via bit shift yields the Virtual Page Number looked up in the TLB.",
        },
      },
      {
        expr: "addr & 0xFFF",
        type: "uint64_t (0..4095)",
        value: "Byte offset inside page",
        explanation: {
          bn: "পেজের ভেতর কততম বাইট তা বের করে; ভার্চুয়াল ও ফিজিক্যাল উভয় ঠিকানায় এই ১২ বিট হুবহু সমান।",
          en: "Extracts the byte index inside the 4 KB page; identical in both virtual and physical addresses.",
        },
      },
      {
        expr: "4096 / sizeof(int)",
        type: "size_t",
        value: "1024 ints per 4KB page",
        explanation: {
          bn: "পাশাপাশি অ্যারে স্ক্যান করলে মাত্র ১টি TLB এন্ট্রি দিয়েই টানা ১,০২৪টি `int` অনুবাদ হয়ে যায়।",
          en: "Contiguous arrays amortize a single TLB lookup across 1,024 sequential 32-bit integers.",
        },
      },
      {
        expr: "2 * 1024 * 1024",
        type: "2 MB Huge Page",
        value: "512x standard 4KB page",
        explanation: {
          bn: "বড় ডেটাসেটে Huge Page চালু করলে ১টি TLB এন্ট্রি ৫১২ গুণ বেশি মেমোরি কভার করে।",
          en: "One 2 MB Huge Page covers the equivalent of 512 standard 4 KB pages with a single TLB slot.",
        },
      },
    ],

    walkthroughTitle: {
      bn: "সম্পূর্ণ তুলনা: Row-Major Locality ও Contiguous মেমোরি — C বনাম Rust বনাম C#",
      en: "Complete Walkthrough: TLB & Cache Locality in C, Rust, and C#",
    },

    traps: [
      {
        title: {
          bn: "Trap 1 (C): ছড়ানো Linked List-এ Pointer Chasing → প্রচণ্ড TLB ও Cache Miss",
          en: "Trap 1 (C): Pointer-Chasing a Scattered Linked List → TLB & Cache Thrashing",
        },
        severity: "perf",
        lang: "c",
        incorrectCode: `typedef struct Node { int val; struct Node *next; } Node;
long sum_list(Node *head) {
    long s = 0;
    // Every heap-allocated node may live on a different 4KB page!
    for (Node *n = head; n != NULL; n = n->next) s += n->val;
    return s;
}`,
        errorOutput: `(Perf trap: 10x-50x slower than an array for 1M elements due to dependent DRAM loads & TLB misses!)`,
        correctCode: `long sum_array(const int *arr, size_t n) {
    long s = 0;
    // Contiguous memory: hardware prefetcher + 99.9% TLB hit rate!
    for (size_t i = 0; i < n; i++) s += arr[i];
    return s;
}`,
        explanation: {
          bn: "লিঙ্কড লিস্ট আর অ্যারে দুটোই `O(n)` হলেও লিঙ্কড লিস্টের প্রতিটি `n->next` ভিন্ন ক্যাশ লাইন ও ভিন্ন পেজে নিয়ে যায়। আধুনিক CPU-তে প্রায় সবসময় contiguous array/vector জেতে!",
          en: "Both traversals are `O(n)`, yet chasing `n->next` stalls the CPU on unpredictable page and cache misses. Contiguous arrays crush linked lists on real hardware.",
        },
      },
      {
        title: {
          bn: "Trap 2 (Rust): বিশাল ম্যাট্রিক্সে `Vec<Vec<i32>>` → Nটি আলাদা হিপ পেজ",
          en: "Trap 2 (Rust): Using `Vec<Vec<i32>>` for Large 2D Grids Scatters Rows Across Heap",
        },
        severity: "perf",
        lang: "rust",
        incorrectCode: `// Allocates 1 outer Vec + 4096 separate row heap buffers!
let grid: Vec<Vec<i32>> = vec![vec![0; 4096]; 4096];
let val = grid[10][20]; // double pointer indirection`,
        errorOutput: `(Perf trap: 4,097 heap allocations + extra pointer chase per row access)`,
        correctCode: `// Single contiguous allocation -> ideal TLB & prefetcher behavior:
let cols = 4096usize;
let grid: Vec<i32> = vec![0; 4096 * cols];
let val = grid[10 * cols + 20];`,
        explanation: {
          bn: "`Vec<Vec<i32>>` হাজার হাজার আলাদা অ্যালোকেশন ও ডাবল-ইনডাইরেকশন তৈরি করে। ফ্ল্যাট `Vec<i32>` মেমোরিকে একটানা রাখে ও TLB মিস কমায়।",
          en: "Flattening a 2D grid into one `Vec<i32>` eliminates thousands of heap allocations and keeps every row contiguous for the TLB and cache prefetcher.",
        },
      },
      {
        title: {
          bn: "Trap 3 (C#): ২D অ্যারেতে Column-Major লুপ ও Jagged `int[][]` স্ক্যাটার",
          en: "Trap 3 (C#): Column-Major Iteration Over `int[,]` Thrashing Cache & TLB",
        },
        severity: "perf",
        lang: "csharp",
        incorrectCode: `long SumSlow(int[,] grid, int n) {
    long total = 0;
    for (int c = 0; c < n; c++)
        for (int r = 0; r < n; r++)
            total += grid[r, c]; // huge stride across 4KB pages!
    return total;
}`,
        errorOutput: `(Perf trap: ~10x slower than flat row-major Span<int> traversal!)`,
        correctCode: `long SumFast(int[] flatGrid, int rows, int cols) {
    ReadOnlySpan<int> span = flatGrid;
    long total = 0;
    for (int i = 0; i < rows * cols; i++)
        total += span[i]; // sequential, bounds-check elided, TLB-friendly!
    return total;
}`,
        explanation: {
          bn: "C#-এ ফ্ল্যাট `int[]` + `ReadOnlySpan<int>` শুধু row-major locality দেয় না, `int[,]`-এর তুলনায় JIT অপ্টিমাইজেশনও অনেক ভালো পায়।",
          en: "A flat `int[]` iterated via `ReadOnlySpan<int>` delivers sequential TLB hits plus faster JIT codegen than rectangular `int[,]` indexing.",
        },
      },
    ],

    advancedDive: {
      heading: {
        bn: "x86-64 ৪-লেভেল পেজ টেবিল ম্যাথ, Demand Paging ও Huge Page ট্রেড-অফ",
        en: "x86-64 4-Level Page Table Math, Demand Paging & Huge Page Trade-Offs",
      },
      intro: {
        bn: "ডাটাবেস (PostgreSQL, MongoDB) বা হাই-পারফরম্যান্স JVM/.NET সার্ভার টিউন করার সময় পেজ টেবিল ও Huge Page-এর বাস্তব ট্রেড-অফ জানা খুব জরুরি।",
        en: "Tuning databases or low-latency services requires knowing both why 4-level paging exists and when Huge Pages help versus hurt.",
      },
      blocks: [
        {
          title: {
            bn: "১. ৪৮-বিট অ্যাড্রেসের ৯+৯+৯+৯+১২ বিভাজন",
            en: "1. The 9 + 9 + 9 + 9 + 12 Bit Breakdown on x86-64",
          },
          body: {
            bn: "প্রতিটি ৪ KB পেজ টেবিলে ৫১২টি ৮-বাইট এন্ট্রি (`512 = 2^9`) থাকে। তাই ৪৮-বিট ভার্চুয়াল ঠিকানা ভাঙে চারটি ৯-বিট সূচকে (`PML4`, `PDPT`, `PD`, `PT`) এবং ১২-বিট অফসেটে (`9*4 + 12 = 48`)। যে অংশ প্রোগ্রাম ব্যবহার করে না, তার সাব-ট্রি তৈরিই হয় না—এতেই গিগাবাইট মেমোরি বাঁচে!",
            en: "Each 4 KB page-table page holds 512 8-byte entries (`2^9`), splitting a 48-bit address into four 9-bit tree indices (`PML4`, `PDPT`, `PD`, `PT`) plus a 12-bit offset. Unused branches are never allocated.",
          },
        },
        {
          title: {
            bn: "২. Huge Pages সবসময় ফ্রি নয় (Redis THP সতর্কতা!)",
            en: "2. Why Huge Pages Have Trade-Offs (The Classic Redis THP Warning)",
          },
          body: {
            bn: "২ MB Huge Page TLB মিস কমায় বটে, কিন্তু `fork()` + Copy-on-Write চলার সময় মাত্র ১ বাইট বদলালেও ৪ KB-এর বদলে পুরো **২ MB** কপি করতে হয়—যার ফলে Redis-এর মতো সার্ভারে হঠাৎ ল্যাটেন্সি স্পাইক (tail latency) হতে পারে! তাই Huge Page চালু করার আগে ওয়ার্কলোড বেঞ্চমার্ক করতে হয়।",
            en: "While 2 MB pages slash TLB misses, modifying 1 byte after a `fork()` forces a **2 MB** Copy-on-Write copy instead of 4 KB—infamously causing latency spikes in Redis under Transparent Huge Pages (THP).",
          },
        },
      ],
      checklist: [
        {
          bn: "ডেটা স্ট্রাকচার বেছে নেওয়ার সময় Linked List-এর বদলে contiguous Array / `Vec<T>` / `List<T>` অগ্রাধিকার দাও।",
          en: "Default to contiguous arrays/vectors over pointer-heavy linked lists for superior TLB and cache locality.",
        },
        {
          bn: "২D ডেটা সবসময় Row-Major (শেষ ইনডেক্স ভেতরের লুপে) অর্ডারে স্ক্যান করো।",
          en: "Always traverse 2D buffers in row-major order (innermost loop increments the contiguous index).",
        },
        {
          bn: "লিনাক্সে `perf stat -e dTLB-load-misses,page-faults ./app` চালিয়ে আসল TLB মিস ও পেজ ফল্ট মাপো।",
          en: "Measure real TLB misses and page faults with `perf stat -e dTLB-load-misses,page-faults` before guessing.",
        },
        {
          bn: "বড় ইন-মেমোরি ডাটাবেসে Huge Pages পরীক্ষা করো, তবে `fork()`/CoW-হেভি সার্ভিসে THP-র ল্যাটেন্সি প্রভাব যাচাই করো।",
          en: "Benchmark Huge Pages for large working sets, but disable THP on `fork()`/CoW-sensitive services like Redis.",
        },
      ],
    },

    practicePrompt: {
      title: {
        bn: "মিনি চ্যালেঞ্জ: x86-64 ৪-লেভেল পেজ টেবিল ডিকোডার",
        en: "Mini Challenge: x86-64 4-Level Virtual Address Decoder",
      },
      prompt: {
        bn: "C-তে `void decode_x86_64(uint64_t vaddr)` লেখো যা একটি ৪৮-বিট ভার্চুয়াল অ্যাড্রেস থেকে ৯-বিটের `PML4`, `PDPT`, `PD`, `PT` সূচক এবং ১২-বিটের `Offset` বিট-শিফট করে প্রিন্ট করবে।",
        en: "Write `decode_x86_64(uint64_t vaddr)` in C to extract and print the four 9-bit page-table indices (`PML4`, `PDPT`, `PD`, `PT`) and the 12-bit page offset.",
      },
      hint: {
        bn: "প্রতিটি ৯-বিট সূচকের মাস্ক হলো `0x1FF`: `PT = (vaddr >> 12) & 0x1FF`, `PD = (vaddr >> 21) & 0x1FF`, `PDPT = (vaddr >> 30) & 0x1FF`, `PML4 = (vaddr >> 39) & 0x1FF`।",
        en: "Shift by 39, 30, 21, and 12 and mask with `0x1FF` for the four 9-bit indices; mask with `0xFFF` for the offset.",
      },
      lang: "c",
      sampleSolution: `#include <stdio.h>
#include <stdint.h>

void decode_x86_64(uint64_t vaddr) {
    unsigned pml4   = (unsigned)((vaddr >> 39) & 0x1FF);
    unsigned pdpt   = (unsigned)((vaddr >> 30) & 0x1FF);
    unsigned pd     = (unsigned)((vaddr >> 21) & 0x1FF);
    unsigned pt     = (unsigned)((vaddr >> 12) & 0x1FF);
    unsigned offset = (unsigned)(vaddr & 0xFFF);
    printf("PML4=%u PDPT=%u PD=%u PT=%u Offset=0x%03x\\n",
           pml4, pdpt, pd, pt, offset);
}

int main(void) {
    decode_x86_64(0x00007fff12345abcULL);
    return 0;
}`,
    },

    nextBridge: {
      text: {
        bn: "এখন তুমি দেখলে কীভাবে আলাদা প্রসেস ভার্চুয়াল মেমোরি দিয়ে বিচ্ছিন্ন থাকে। কিন্তু **একই প্রসেসের ভেতর একাধিক থ্রেড যখন একই ভার্চুয়াল মেমোরি (Heap/Global) শেয়ার করে**, তখন কী হয়? পরের চ্যাপ্টার: **Threads, Atomics ও Race Conditions!**",
        en: "Processes isolate memory via separate page tables—but what happens when **multiple threads inside one process share the exact same virtual address space**? Next up: **Threads, Atomics & Race Conditions!**",
      },
      nextSlug: "threads-and-race-conditions",
      nextTitle: { bn: "Threads, Atomics ও Race Conditions", en: "Threads, Atomics & Race Conditions" },
    },

    extraTradeoffs: [
      {
        label: { bn: "Contiguous 2D Layout", en: "Contiguous 2D Layout" },
        c: { bn: "`int grid[R][C]` বা ফ্ল্যাট `malloc` পুরোপুরি একটানা", en: "Naturally contiguous 2D arrays or flat `malloc`" },
        rust: { bn: "ফ্ল্যাট `Vec<T>` সেরা; `Vec<Vec<T>>` এড়িয়ে চলো", en: "Flat `Vec<T>` ideal; avoid `Vec<Vec<T>>` for matrices" },
        csharp: { bn: "ফ্ল্যাট `T[]` + `Span<T>` সবচেয়ে দ্রুত", en: "Flat `T[]` + `Span<T>` beats `T[,]` and jagged `T[][]`" },
      },
      {
        label: { bn: "Huge Page Support", en: "Huge Page Support" },
        c: { bn: "সরাসরি `madvise(MADV_HUGEPAGE)` / `MAP_HUGETLB`", en: "Direct `madvise(MADV_HUGEPAGE)` / `MAP_HUGETLB`" },
        rust: { bn: "`libc::madvise` বা কাস্টম অ্যালোকেটর (`jemalloc`)", en: "Via `libc::madvise` or custom allocators (`jemalloc`)" },
        csharp: { bn: "সার্ভার GC ও OS লার্জ-পেজ কনফিগারেশনে সমর্থিত", en: "Supported via .NET GC large-page config flags" },
      },
      {
        label: { bn: "Page Fault & GC Interaction", en: "Page Fault & GC Interaction" },
        c: { bn: "ডিম্যান্ড-পেজিং ম্যানুয়ালি নিয়ন্ত্রণযোগ্য (`mlock`)", en: "Full control including `mlock` to pin hot pages" },
        rust: { bn: "কোনো GC স্ক্যান নেই — কোল্ড পেজ অকারণে ফ্লোড হয় না", en: "No GC mark sweeps waking up cold swapped pages" },
        csharp: { bn: "Gen2 GC মার্কিংয়ের সময় কোল্ড পেজ ছুঁলে সোয়াপ পজ হতে পারে", en: "Full Gen2 GC sweeps can touch cold pages if swapped" },
      },
    ],

    extraQuiz: [
      {
        id: "pt-q2",
        question: {
          bn: "৪ KB পেজ সাইজের সিস্টেমে ভার্চুয়াল অ্যাড্রেসের কতটি নিচের বিট Page Offset হিসেবে ব্যবহৃত হয়?",
          en: "With a 4 KB page size, how many lower bits of a virtual address form the Page Offset?",
        },
        options: [
          { bn: "8 বিট", en: "8 bits" },
          { bn: "12 বিট (`2^12 = 4096`)", en: "12 bits (`2^12 = 4096`)" },
          { bn: "20 বিট", en: "20 bits" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "৪,০৯৬ = `2^12`, তাই প্রতিটি ৪ KB পেজের ভেতরের প্রতিটি বাইট চিহ্নিত করতে ঠিক ১২ বিট অফসেট লাগে।",
          en: "Since `4096 = 2^12`, exactly 12 offset bits address every byte inside a 4 KB page.",
        },
      },
      {
        id: "pt-q3",
        question: {
          bn: "Minor Page Fault এবং Major Page Fault-এর মূল পার্থক্য কী?",
          en: "What is the key difference between a Minor Page Fault and a Major Page Fault?",
        },
        options: [
          { bn: "Minor fault RAM-এর ভেতরেই সমাধান হয় (ডিস্ক I/O নেই); Major fault ডিস্ক/SSD থেকে পেজ লোড করে", en: "Minor faults resolve in RAM with zero disk I/O; Major faults read from disk/SSD" },
          { bn: "Minor fault প্রোগ্রাম ক্র্যাশ করে, Major fault করে না", en: "Minor faults crash the process while Major faults do not" },
          { bn: "দুটোই হুবহু একই সময় নেয়", en: "Both take the exact same time" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "Major fault-এ স্টোরেজ ডিভাইস থেকে পেজ পড়তে হয় বলে এটি Minor fault-এর চেয়ে শত-হাজার গুণ ধীর হতে পারে।",
          en: "Major faults block on storage I/O (SSD/disk), making them orders of magnitude slower than RAM-only minor faults.",
        },
      },
      {
        id: "pt-q4",
        question: {
          bn: "x86-64 কেন একটি বিশাল এক-স্তরের (flat) পেজ টেবিলের বদলে ৪-লেভেল পেজ টেবিল ব্যবহার করে?",
          en: "Why does x86-64 use a 4-level page table instead of a single flat array?",
        },
        options: [
          { bn: "কারণ এক-স্তরের টেবিল প্রতি প্রসেসে গিগাবাইট RAM নষ্ট করত; ৪-লেভেল ট্রি শুধু ব্যবহৃত রেঞ্জের জন্য টেবিল বানায়", en: "A flat 48-bit page table would waste gigabytes per process; a 4-level tree allocates only used regions" },
          { bn: "কারণ CPU ১-ডি অ্যারে পড়তে পারে না", en: "Because CPUs cannot index 1D arrays" },
          { bn: "কারণ ৪-লেভেল টেবিলে কখনো TLB লাগে না", en: "Because 4-level tables eliminate the need for a TLB" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "অধিকাংশ প্রসেস ৪৮-বিট অ্যাড্রেস স্পেসের সামান্য অংশই ব্যবহার করে; স্পার্স ৪-লেভেল ট্রি ফাঁকা অংশগুলোর জন্য কোনো পেজ টেবিল বরাদ্দ করে না।",
          en: "Address spaces are mostly empty, so a sparse radix tree saves massive amounts of kernel memory per process.",
        },
      },
      {
        id: "pt-q5",
        question: {
          bn: "২ MB Huge Page ব্যবহার করলে ১টি TLB এন্ট্রি ৪ KB পেজের তুলনায় কতগুণ বেশি মেমোরি কভার করে?",
          en: "How much more memory does a single TLB entry cover using 2 MB Huge Pages compared to standard 4 KB pages?",
        },
        options: [
          { bn: "২ গুণ", en: "2x" },
          { bn: "৬৪ গুণ", en: "64x" },
          { bn: "৫১২ গুণ (`2 MB / 4 KB = 512`)", en: "512x (`2 MB / 4 KB = 512`)" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "২,০৪৮ KB / ৪ KB = ৫১২। তাই ১টি Huge Page TLB এন্ট্রি ৫১২টি সাধারণ পেজের কাজ একাই করে।",
          en: "`2,048 KB / 4 KB = 512`, dramatically multiplying TLB reach for large in-memory datasets.",
        },
      },
    ],
  },

  "threads-and-race-conditions": {
    primer: {
      title: {
        bn: "কনকারেন্সি ও ডেটা রেসের ৫টি অপরিহার্য শব্দ",
        en: "Five Essential Terms for Threads & Data Races",
      },
      intro: {
        bn: "মাল্টি-কোর CPU-তে দুটি থ্রেড যখন একই মেমোরিতে একসাথে কাজ করে, তখন কোন বাগগুলো ঘটে এবং হার্ডওয়্যার কীভাবে সেগুলো থামায় তা নিচের ৫টি ধারণায় স্পষ্ট হবে।",
        en: "When multiple threads share one address space across CPU cores, subtle hardware and compiler interactions appear. Master these five concepts first.",
      },
      terms: [
        {
          term: "Shared-Memory Thread",
          meaning: {
            bn: "একই প্রসেসের ভেতরে আলাদা এক্সিকিউশন প্রবাহ: প্রতিটি থ্রেডের নিজস্ব **Stack** ও CPU রেজিস্টার থাকে, কিন্তু **Heap ও Global মেমোরি সবার মাঝে শেয়ার্ড**।",
            en: "An execution stream inside a process: each thread has its own **Stack** and registers, while **Heap and Globals are shared**.",
          },
        },
        {
          term: "Data Race (RMW)",
          meaning: {
            bn: "দুটি থ্রেড সিনক্রোনাইজেশন ছাড়াই একই মেমোরি ঠিকানায় এক্সেস করলে এবং অন্তত একটি write হলে তাকে **Data Race** বলে। `count++`-এর মতো Read-Modify-Write এতে আপডেট হারায়।",
            en: "Two unsynchronized threads accessing the same memory location where at least one writes—causing lost updates in Read-Modify-Write (`count++`) operations.",
          },
        },
        {
          term: "The volatile Myth",
          meaning: {
            bn: "C/C++-এ `volatile` কেবল কম্পাইলারকে রেজিস্টারে মান ক্যাশ করা থেকে আটকায় (হার্ডওয়্যার MMIO-র জন্য)—এটি কখনোই `count++`-কে অ্যাটমিক বা থ্রেড-সেফ করে না!",
            en: "In C/C++, `volatile` stops compiler caching for hardware I/O registers—it does NOT make `count++` atomic or prevent CPU-level data races.",
          },
        },
        {
          term: "Hardware Atomic (LOCK XADD / CAS)",
          meaning: {
            bn: "CPU-র বিশেষ অবিভাজ্য ইনস্ট্রাকশন (`_Atomic`, `AtomicUsize`, `Interlocked.Increment`) যা ক্যাশ-কোহেরেন্স প্রটোকল দিয়ে পুরো Read-Modify-Write এক ধাপে শেষ করে।",
            en: "Indivisible CPU instructions (`LOCK XADD`, `CAS`) exposed via `_Atomic`, `AtomicUsize`, and `Interlocked` that complete read-modify-write atomically across cores.",
          },
        },
        {
          term: "Send & Sync (Rust)",
          meaning: {
            bn: "Rust-এর দুটি মার্কার ট্রেট: `Send` মানে টাইপটি অন্য থ্রেডে নিরাপদে পাঠানো যায়; `Sync` মানে `&T` একাধিক থ্রেডে একসাথে শেয়ার করা যায়—তাই ডেটা রেস কম্পাইল টাইমেই ধরা পড়ে!",
            en: "Rust marker traits: `Send` means ownership can safely cross thread boundaries; `Sync` means `&T` can be shared concurrently—blocking data races at compile time.",
          },
        },
      ],
    },

    naiveExample: {
      heading: {
        bn: "প্রথম চেষ্টা: `volatile int counter` দিয়ে থ্রেড-সেফটি আশা করা!",
        en: "First Attempt: Thinking `volatile int counter` Fixes Multi-Threaded `counter++`",
      },
      intro: {
        bn: "দুটি থ্রেড মিলে ৫ লাখ + ৫ লাখ = ১০ লাখ বার `counter++` চালাবে। অনেকেই `volatile` বসিয়ে ভাবে কাজ হয়ে গেছে—কিন্তু রান করলেই দেখবে লাখ লাখ ইনক্রিমেন্ট হাওয়া হয়ে গেছে!",
        en: "Two threads each increment `counter` 500,000 times expecting `1,000,000`. Even adding `volatile` in C fails miserably—losing hundreds of thousands of updates!",
      },
      lang: "c",
      code: `#include <stdio.h>
#include <pthread.h>

volatile int counter = 0; // MYTH: volatile is NOT atomic!

void *worker(void *arg) {
    (void)arg;
    for (int i = 0; i < 500000; i++) {
        counter++; // still 3 separate CPU steps: LOAD, ADD 1, STORE!
    }
    return NULL;
}

int main(void) {
    pthread_t t1, t2;
    pthread_create(&t1, NULL, worker, NULL);
    pthread_create(&t2, NULL, worker, NULL);
    pthread_join(t1, NULL);
    pthread_join(t2, NULL);
    printf("Expected: 1000000 | Actual: %d\\n", counter);
    return 0;
}`,
      output: `Expected: 1000000 | Actual: 618492`,
      whyItFailed: [
        {
          bn: "`volatile` থাকলেও CPU-তে `counter++` তিনটি আলাদা ইনস্ট্রাকশনে ভাঙে: `LOAD` → `ADD 1` → `STORE`। দুটো কোর একসাথে একই মান পড়ে +১ লিখে দিলে একটি আপডেট হারিয়ে যায়।",
          en: "Even with `volatile`, `counter++` compiles to separate `LOAD`, `ADD`, and `STORE` steps. When two cores load the same value simultaneously, one store overwrites the other.",
        },
        {
          bn: "C11 স্ট্যান্ডার্ড অনুযায়ী নন-অ্যাটমিক ডেটা রেস সরাসরি **Undefined Behavior**—প্রতি রানে ভিন্ন সংখ্যা আসবে এবং হাই অপ্টিমাইজেশনে আরও অদ্ভুত ফল হতে পারে।",
          en: "Under the C11 memory model, unsynchronized data races are **Undefined Behavior**, producing non-deterministic numbers on every run.",
        },
        {
          bn: "সমাধান `volatile` নয়—হয় হার্ডওয়্যার অ্যাটমিক (`_Atomic` + `atomic_fetch_add`), অথবা মিউটেক্স (`pthread_mutex_lock`)।",
          en: "Fixing it requires real hardware synchronization: C11 `_Atomic` (`atomic_fetch_add`) or a mutex lock.",
        },
      ],
    },

    microSteps: [
      {
        stepTitle: {
          bn: "ধাপ ১: ThreadSanitizer (`-fsanitize=thread`) দিয়ে ডেটা রেস হাতে-নাতে ধরা",
          en: "Step 1: Catching Invisible Data Races with ThreadSanitizer (`-fsanitize=thread`)",
        },
        explain: {
          bn: "ডেটা রেস কখনো দেখা দেয়, কখনো লুকিয়ে থাকে। `-fsanitize=thread` (TSan) প্রতিটি মেমোরি এক্সেসের ভেক্টর-ক্লক ট্র্যাক করে প্রথম রানেই ঠিক কোন দুটি থ্রেড সংঘর্ষ করেছে তা বলে দেয়!",
          en: "Data races are notorious Heisenbugs. Compiling with `-fsanitize=thread` instruments memory accesses and pinpoints the exact conflicting lines on the very first test run.",
        },
        lang: "c",
        code: `// Compile & run:
// gcc -pthread -fsanitize=thread -g race.c -o race && ./race
#include <stdio.h>
#include <stdatomic.h>
#include <pthread.h>

_Atomic size_t safe_hits = 0;

void *record(void *arg) {
    (void)arg;
    for (int i = 0; i < 100000; i++) {
        atomic_fetch_add_explicit(&safe_hits, 1, memory_order_relaxed);
    }
    return NULL;
}

int main(void) {
    pthread_t t1, t2;
    pthread_create(&t1, NULL, record, NULL);
    pthread_create(&t2, NULL, record, NULL);
    pthread_join(t1, NULL);
    pthread_join(t2, NULL);
    printf("TSan clean! safe_hits = %zu\\n", atomic_load(&safe_hits));
    return 0;
}`,
        output: `TSan clean! safe_hits = 200000`,
        breakdown: [
          {
            bn: "`atomic_fetch_add_explicit` x86-64-এ হার্ডওয়্যার `LOCK XADD` তৈরি করে, যা সম্পূর্ণ অবিভাজ্য—TSan শূন্য ওয়ার্নিং দিয়ে পাস করে।",
            en: "`atomic_fetch_add_explicit` emits a hardware `LOCK XADD` instruction, passing ThreadSanitizer cleanly with exact results every time.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ২: Rust-এ `Arc<AtomicUsize>` দিয়ে জিরো-ডেটা-রেস কনকারেন্সি",
          en: "Step 2: Lock-Free Shared Counter in Rust (`Arc<AtomicUsize>`)",
        },
        explain: {
          bn: "Rust-এ শেয়ার্ড ডেটা থ্রেডে পাঠাতে `Arc` (Atomic Reference Count) আর মিউটেট করতে `AtomicUsize` লাগে—সাধারণ `usize` শেয়ার করে বদলাতে গেলে কম্পাইলারই আটকে দেবে!",
          en: "Rust combines `Arc` (atomic shared ownership) with `AtomicUsize` (interior atomic mutability). Attempting to mutate a plain `usize` from two threads won't even compile.",
        },
        lang: "rust",
        code: `use std::sync::Arc;
use std::sync::atomic::{AtomicUsize, Ordering};
use std::thread;

fn main() {
    let counter = Arc::new(AtomicUsize::new(0));
    let mut handles = Vec::new();

    for _ in 0..4 {
        let c = Arc::clone(&counter);
        handles.push(thread::spawn(move || {
            for _ in 0..250_000 {
                c.fetch_add(1, Ordering::Relaxed);
            }
        }));
    }
    for h in handles { h.join().unwrap(); }
    println!("Rust atomic total = {}", counter.load(Ordering::Relaxed));
}`,
        output: `Rust atomic total = 1000000`,
        breakdown: [
          {
            bn: "`Arc<AtomicUsize>` উভয়ই `Send + Sync` ইমপ্লিমেন্ট করে বলে কম্পাইলার গাণিতিকভাবে প্রমাণ করে এখানে কোনো ডেটা রেস নেই।",
            en: "Because `Arc<AtomicUsize>` implements `Send + Sync`, the Rust compiler proves data-race freedom statically.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ৩: C#-এ `Interlocked.Increment` ও Lock-Free CAS",
          en: "Step 3: Hardware Atomics in C# (`Interlocked.Increment`)",
        },
        explain: {
          bn: "C#-এ সাধারণ কাউন্টারের জন্য `lock` না নিয়ে `Interlocked.Increment` ব্যবহার করলে সেটি সরাসরি CPU-র অ্যাটমিক ইনস্ট্রাকশনে চলে যায়—দ্রুত ও লক-মুক্ত।",
          en: "In .NET, `Interlocked.Increment` compiles straight down to a hardware atomic add, avoiding mutex overhead and thread blocking.",
        },
        lang: "csharp",
        code: `using System;
using System.Threading;
using System.Threading.Tasks;

long total = 0;
Parallel.For(0, 4, _ => {
    for (int i = 0; i < 250_000; i++) {
        Interlocked.Increment(ref total);
    }
});
Console.WriteLine($"C# Interlocked total = {total}");`,
        output: `C# Interlocked total = 1000000`,
        breakdown: [
          {
            bn: "৬৪-বিট `long` (বিশেষত ৩২-বিট সিস্টেমে) সাধারণভাবে পড়লে torn read হতে পারে—`Interlocked.Read` ও `Interlocked.Increment` তা সম্পূর্ণ নিরাপদ করে।",
            en: "`Interlocked` guarantees atomicity even for 64-bit `long` values across all architectures.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ৪: Acquire / Release মেমোরি অর্ডারিং দিয়ে ফ্ল্যাগ সিঙ্ক",
          en: "Step 4: Publishing Data Across Threads with `Release` / `Acquire`",
        },
        explain: {
          bn: "শুধু কাউন্টারে `Relaxed` যথেষ্ট; কিন্তু এক থ্রেড ডেটা লিখে `ready = true` করলে অন্য থ্রেড যেন সেই ডেটা পুরোনো অবস্থায় না দেখে—তার জন্য `Release` (writer) ও `Acquire` (reader) জুটি দরকার!",
          en: "`Relaxed` works for pure counters, but publishing a payload via a `ready` flag requires a `Release` store paired with an `Acquire` load so memory writes never reorder past the flag.",
        },
        lang: "rust",
        code: `use std::sync::atomic::{AtomicBool, AtomicI32, Ordering};
use std::thread;

static DATA: AtomicI32 = AtomicI32::new(0);
static READY: AtomicBool = AtomicBool::new(false);

fn main() {
    let producer = thread::spawn(|| {
        DATA.store(42, Ordering::Relaxed);
        READY.store(true, Ordering::Release); // publishes prior writes!
    });
    while !READY.load(Ordering::Acquire) { // sees everything before Release!
        std::hint::spin_loop();
    }
    println!("Observed published DATA = {}", DATA.load(Ordering::Relaxed));
    producer.join().unwrap();
}`,
        output: `Observed published DATA = 42`,
        breakdown: [
          {
            bn: "`Release` ও `Acquire` একটি **happens-before** সম্পর্ক গড়ে তোলে—তাই CPU বা কম্পাইলার `DATA.store` কে `READY.store`-এর পরে সরাতে পারে না।",
            en: "The `Release`/`Acquire` pair creates a **happens-before** edge, forbidding the compiler and CPU from reordering `DATA` after `READY`.",
          },
        ],
      },
    ],

    symbolWarning: {
      title: {
        bn: "সতর্কতা: কনকারেন্সির ৪টি সবচেয়ে বড় ভুল ধারণা",
        en: "Watch Out: Four Common Concurrency Misconceptions",
      },
      items: [
        {
          symbol: "volatile int x;",
          context: { bn: "C/C++ `volatile` বনাম Atomics", en: "C/C++ `volatile` vs Atomics" },
          meaning: {
            bn: "`volatile` হার্ডওয়্যার রেজিস্টারের জন্য; থ্রেডের মধ্যে রাইট-অর্ডার বা অ্যাটমিক ইনক্রিমেন্ট দেয় না। থ্রেডের জন্য সর্বদা `_Atomic` / `std::atomic`।",
            en: "`volatile` is for hardware I/O registers, NOT thread synchronization. Always use `_Atomic` / `std::atomic` for shared state.",
          },
        },
        {
          symbol: "AtomicUsize / _Atomic",
          context: { bn: "কখন Atomic যথেষ্ট নয়?", en: "When Atomics aren't enough" },
          meaning: {
            bn: "একটি ভ্যারিয়েবলের জন্য Atomic দারুণ; কিন্তু দুটি ভ্যারিয়েবল (যেমন `balance_a` ও `balance_b`) একসাথে বদলাতে গেলে `Mutex` লাগবেই!",
            en: "Atomics protect single words; maintaining invariants across multiple fields (like transferring between two balances) requires a `Mutex`.",
          },
        },
        {
          symbol: "Ordering::Relaxed vs SeqCst",
          context: { bn: "Memory Ordering নির্বাচন", en: "Choosing memory ordering" },
          meaning: {
            bn: "`Relaxed` শুধু অ্যাটমিসিটি দেয় (অর্ডার নয়); ফ্ল্যাগ/পাবলিশিংয়ে `Acquire`/`Release`, আর সন্দেহ থাকলে নিরাপদ ডিফল্ট `SeqCst`।",
            en: "`Relaxed` guarantees atomicity without ordering; use `Acquire`/`Release` for handoffs and `SeqCst` when in doubt.",
          },
        },
        {
          symbol: "Send vs Sync [Rust]",
          context: { bn: "Rust থ্রেড-সেফটি ট্রেট", en: "Rust thread-safety traits" },
          meaning: {
            bn: "`Rc<T>` neither `Send` nor `Sync` (নন-অ্যাটমিক কাউন্টার); `Arc<T>` দুটোই (যখন `T: Send + Sync`)। কম্পাইলার ভুল হলেই `E0277` দেয়।",
            en: "`Rc<T>` is neither `Send` nor `Sync` due to its non-atomic refcount; `Arc<T>` is thread-safe and enforced statically (`E0277`).",
          },
        },
      ],
    },

    expressionInspector: [
      {
        expr: "counter++",
        type: "Non-atomic RMW (3 ops)",
        value: "LOAD -> ADD -> STORE",
        explanation: {
          bn: "এক লাইন দেখালেও ৩টি আলাদা CPU ধাপ—দুই থ্রেডে চালালে ডেটা রেস ও Lost Update অবধারিত।",
          en: "Compiles into three interruptible machine steps, losing updates whenever two threads interleave.",
        },
      },
      {
        expr: "atomic_fetch_add(&c, 1)",
        type: "C11 Hardware Atomic",
        value: "Returns old value atomically",
        explanation: {
          bn: "CPU ক্যাশ-লাইন লক বা LL/SC দিয়ে অবিভাজ্যভাবে ১ যোগ করে এবং আগের মানটি রিটার্ন করে।",
          en: "Performs an indivisible hardware read-modify-write across CPU cores and returns the previous value.",
        },
      },
      {
        expr: "Interlocked.Increment(ref c)",
        type: "C# Hardware Atomic",
        value: "Returns new value atomically",
        explanation: {
          bn: ".NET-এ লক ছাড়াই নিরাপদে ১ বাড়িয়ে নতুন মান ফেরত দেয় (লক্ষ্য করো: C/Rust-এর `fetch_add` পুরোনো মান দেয়, C# নতুন মান দেয়!)।",
          en: "Atomically increments and returns the **new** value (unlike C/Rust `fetch_add`, which returns the **old** value).",
        },
      },
      {
        expr: "-fsanitize=thread",
        type: "TSan compiler flag",
        value: "Dynamic race detector",
        explanation: {
          bn: "রানটাইমে দুটি থ্রেডের আন-সিঙ্ক্রোনাইজড এক্সেস ধরে উভয়ের স্ট্যাক ট্রেস প্রিন্ট করে।",
          en: "Tracks happens-before relationships at runtime and reports exact conflicting stack traces.",
        },
      },
    ],

    walkthroughTitle: {
      bn: "সম্পূর্ণ তুলনা: লক-ফ্রি অ্যাটমিক কাউন্টার — C বনাম Rust বনাম C#",
      en: "Complete Walkthrough: Thread-Safe Atomic Counters in C, Rust, and C#",
    },

    traps: [
      {
        title: {
          bn: "Trap 1 (C): `volatile` দিয়ে ডেটা রেস সমাধানের চেষ্টা → এখনো Lost Update!",
          en: "Trap 1 (C): Using `volatile` Instead of `_Atomic` Still Races",
        },
        severity: "crash",
        lang: "c",
        incorrectCode: `volatile int hits = 0;
void on_request(void) {
    hits++; // NOT atomic! ThreadSanitizer flags a data race
}`,
        errorOutput: `WARNING: ThreadSanitizer: data race (pid=4120)
  Write of size 4 at 0x55b201020018 by thread T2:
    #0 on_request server.c:3`,
        correctCode: `#include <stdatomic.h>
_Atomic int hits = 0;
void on_request(void) {
    atomic_fetch_add_explicit(&hits, 1, memory_order_relaxed);
}`,
        explanation: {
          bn: "`volatile` কখনোই হার্ডওয়্যার `LOCK` প্রিফিক্স বসায় না; তাই মাল্টি-কোর সার্ভারে এটি ডেটা রেস থামাতে সম্পূর্ণ ব্যর্থ। সঠিক সমাধান `<stdatomic.h>`।",
          en: "`volatile` emits plain load/store instructions without hardware atomicity. Replace it with C11 `_Atomic` and `atomic_fetch_add_explicit`.",
        },
      },
      {
        title: {
          bn: "Trap 2 (Rust): নন-অ্যাটমিক `Rc<T>` অন্য থ্রেডে পাঠানো → `E0277`",
          en: "Trap 2 (Rust): Sending `Rc<T>` Across Threads Fails at Compile Time → `E0277`",
        },
        severity: "compile-error",
        lang: "rust",
        incorrectCode: `use std::rc::Rc;
use std::thread;

fn main() {
    let shared = Rc::new(100);
    let cloned = Rc::clone(&shared);
    thread::spawn(move || println!("{cloned}")); // Rc is !Send!
}`,
        errorOutput: `error[E0277]: \`Rc<i32>\` cannot be sent between threads safely
 --> src/main.rs:7:19
  |
7 |     thread::spawn(move || println!("{cloned}"));
  |     ------------- ^^^^^^^^^^^^^^^^^^^^^^^^^^^^ \`Rc<i32>\` cannot be sent between threads safely`,
        correctCode: `use std::sync::Arc;
use std::thread;

fn main() {
    let shared = Arc::new(100);
    let cloned = Arc::clone(&shared);
    thread::spawn(move || println!("{cloned}")).join().unwrap();
}`,
        explanation: {
          bn: "`Rc` তার রেফারেন্স কাউন্টার নন-অ্যাটমিক `++` দিয়ে বাড়ায়—দুই থ্রেডে গেলে কাউন্টার করাপ্ট হয়ে UAF হতো! Rust-এর `Send` ট্রেট কম্পাইল টাইমেই এটি আটকে `Arc` ব্যবহারে বাধ্য করে।",
          en: "`Rc`'s non-atomic reference count would race across threads and cause use-after-free. Rust rejects it via `!Send`, steering you to `Arc`.",
        },
      },
      {
        title: {
          bn: "Trap 3 (C#): Check-Then-Act রেস কন্ডিশন (`if (val > max) max = val;`)",
          en: "Trap 3 (C#): Non-Atomic Check-Then-Act Maximum Update Race",
        },
        severity: "security",
        lang: "csharp",
        incorrectCode: `int maxVal = 0;
void RecordSample(int v) {
    // RACE: Thread A & B both pass 'if', slower thread overwrites larger max!
    if (v > maxVal) maxVal = v;
}`,
        errorOutput: `(Intermittent concurrency bug: larger sample silently overwritten by smaller concurrent sample!)`,
        correctCode: `int maxVal = 0;
void RecordSample(int v) {
    int current;
    do {
        current = Volatile.Read(ref maxVal);
        if (v <= current) return;
    } while (Interlocked.CompareExchange(ref maxVal, v, current) != current);
}`,
        explanation: {
          bn: "পড়া (`v > maxVal`) আর লেখা (`maxVal = v`) দুটি আলাদা ধাপ হওয়ায় মাঝে অন্য থ্রেড বড় মান লিখে ফেলতে পারে। `Interlocked.CompareExchange` (CAS লুপ) অ্যাটমিকভাবে নিশ্চিত করে মাঝে মান বদলায়নি।",
          en: "Splitting comparison and assignment lets a stale thread clobber a newer maximum. A Compare-And-Swap (`Interlocked.CompareExchange`) loop retries safely whenever another thread updates `maxVal` first.",
        },
      },
    ],

    advancedDive: {
      heading: {
        bn: "False Sharing (৬৪-বাইট ক্যাশ লাইন পিং-পং) এবং MESI ক্যাশ কোহেরেন্স",
        en: "False Sharing (64-Byte Cache-Line Ping-Pong) & MESI Coherence",
      },
      intro: {
        bn: "ডেটা রেস না থাকলেও দুটি থ্রেডের কোড হঠাৎ ১-কোরের চেয়ে ধীর হয়ে যেতে পারে! সিনিয়র পারফরম্যান্স ইঞ্জিনিয়াররা একে **False Sharing** নামে চেনেন।",
        en: "Even completely race-free code can scale *negatively* across CPU cores because of a hidden hardware trap called **False Sharing**.",
      },
      blocks: [
        {
          title: {
            bn: "১. আলাদা ভ্যারিয়েবল, কিন্তু একই ৬৪-বাইট ক্যাশ লাইন!",
            en: "1. Independent Counters Trapped on the Same 64-Byte Cache Line",
          },
          body: {
            bn: "ধরো Thread 1 শুধু `counters[0]` বাড়ায় আর Thread 2 শুধু `counters[1]` বাড়ায়—কোনো ডেটা রেস নেই! কিন্তু দুটোই পাশাপাশি থাকায় একই **৬৪-বাইট CPU ক্যাশ লাইনে** বসে পড়ে। MESI প্রটোকলের কারণে প্রতিবার রাইট করলেই পুরো ক্যাশ লাইন কোর ১ ও কোর ২-এর মধ্যে পিং-পং করে, ফলে গতি ৫×–১০× পড়ে যায়! সমাধান: প্রতিটি কাউন্টারকে `64`-বাইট অ্যালাইন করে আলাদা ক্যাশ লাইনে বসানো।",
            en: "If Thread 1 increments `counters[0]` and Thread 2 increments `counters[1]`, there is zero data race—yet both sit in the same **64-byte cache line**. Under MESI coherence, every write invalidates the other core's line, causing 5x–10x cache ping-pong slowdowns. Fix it by padding each per-thread slot to 64 bytes.",
          },
          lang: "c",
          code: `#include <stdalign.h>
#include <stdatomic.h>

struct PaddedCounter {
    alignas(64) _Atomic long value; // owns its own 64-byte cache line!
};`,
        },
        {
          title: {
            bn: "২. ThreadSanitizer CI-তে কেন অপরিহার্য?",
            en: "2. Catching Heisenbugs Early with ThreadSanitizer",
          },
          body: {
            bn: "ডেটা রেস ডেভেলপারের ল্যাপটপে ৯৯ বার পাস করে প্রোডাকশনের ৬৪-কোর সার্ভারে ক্র্যাশ করতে পারে। C/C++-এ `-fsanitize=thread` (এবং Rust নাইটলিতে `-Z sanitizer=thread` unsafe কোডের জন্য) ডেভ-টেস্টেই এই গোপন রেস ধরিয়ে দেয়।",
            en: "Races that hide on a 4-core laptop explode on 64-core production servers. Running test suites under ThreadSanitizer (`-fsanitize=thread`) exposes unsynchronized shared accesses before release.",
          },
        },
      ],
      checklist: [
        {
          bn: "কখনোই C/C++-এ `volatile`-কে থ্রেড সিনক্রোনাইজেশনের জন্য ব্যবহার কোরো না—সর্বদা `_Atomic` / `Mutex` নাও।",
          en: "Never use `volatile` for thread safety in C/C++; always use `_Atomic` or mutexes.",
        },
        {
          bn: "হাই-কনটেনশন কাউন্টারে থ্রেড-লোকাল কাউন্টার বা ৬৪-বাইট ক্যাশ-লাইন প্যাডিং ব্যবহার করে False Sharing এড়াও।",
          en: "Eliminate False Sharing in hot counters via thread-local accumulation or 64-byte cache-line alignment.",
        },
        {
          bn: "C/C++ মাল্টি-থ্রেড টেস্টগুলো CI-তে `-fsanitize=thread` দিয়ে নিয়মিত চালাও।",
          en: "Run multi-threaded C/C++ tests under ThreadSanitizer (`-fsanitize=thread`) in CI.",
        },
        {
          bn: "একাধিক শেয়ার্ড ভ্যারিয়েবলের ইনভ্যারিয়েন্ট রক্ষা করতে অ্যাটমিকের বদলে `Mutex` / `lock` ব্যবহার করো।",
          en: "Use a `Mutex` or `lock` whenever an invariant spans two or more shared fields.",
        },
      ],
    },

    practicePrompt: {
      title: {
        bn: "মিনি চ্যালেঞ্জ: লক-ফ্রি `atomic_update_max` (CAS লুপ)",
        en: "Mini Challenge: Lock-Free `atomic_update_max` Using CAS",
      },
      prompt: {
        bn: "C11-এ `void atomic_update_max(_Atomic int *target, int candidate)` লেখো যা কোনো মিউটেক্স ছাড়াই `atomic_compare_exchange_weak` ব্যবহার করে নিরাপদে `*target`-কে `max(*target, candidate)`-এ আপডেট করবে।",
        en: "Write `atomic_update_max(_Atomic int *target, int candidate)` in C11 using `atomic_compare_exchange_weak` so concurrent threads can update a shared maximum without a mutex.",
      },
      hint: {
        bn: "প্রথমে `int prev = atomic_load(target);` নাও, তারপর `while (prev < candidate && !atomic_compare_exchange_weak(target, &prev, candidate)) {}` চালাও—ব্যর্থ হলে `prev` নিজে থেকেই নতুন মানে আপডেট হয়ে যায়!",
        en: "Load `prev`, loop while `prev < candidate` calling `atomic_compare_exchange_weak(target, &prev, candidate)`—on failure it refreshes `prev` automatically.",
      },
      lang: "c",
      sampleSolution: `#include <stdio.h>
#include <stdatomic.h>

void atomic_update_max(_Atomic int *target, int candidate) {
    int prev = atomic_load_explicit(target, memory_order_relaxed);
    while (prev < candidate &&
           !atomic_compare_exchange_weak_explicit(
               target, &prev, candidate,
               memory_order_relaxed, memory_order_relaxed)) {
        // prev is updated automatically on failure; retry if still smaller
    }
}

int main(void) {
    _Atomic int peak = 10;
    atomic_update_max(&peak, 25);
    atomic_update_max(&peak, 18);
    printf("Peak = %d\\n", atomic_load(&peak));
    return 0;
}`,
    },

    nextBridge: {
      text: {
        bn: "একটি সংখ্যার জন্য অ্যাটমিক অসাধারণ, কিন্তু ব্যাংক অ্যাকাউন্ট ট্রান্সফারের মতো একাধিক রিসোর্স একসাথে সুরক্ষিত রাখতে গেলে লাগে **Mutex / Lock**—আর ভুল অর্ডারে লক নিলেই পুরো সার্ভার চিরতরে জমে যায় (**Deadlock**)! পরের চ্যাপ্টারে দেখি **Locks, Deadlock (AB/BA) ও Event Loop**।",
        en: "Atomics shine for single counters, but protecting multi-field invariants requires **Mutexes**—and acquiring two locks in opposite orders freezes your server forever (**Deadlock**). Continue to **Locks, Deadlock & Event Loops**.",
      },
      nextSlug: "locks-deadlock-event-loop",
      nextTitle: { bn: "Mutex, Deadlock (AB/BA) ও Event Loop", en: "Mutexes, Deadlock (AB/BA) & Event Loops" },
    },

    extraTradeoffs: [
      {
        label: { bn: "Compile-Time Race Prevention", en: "Compile-Time Race Prevention" },
        c: { bn: "নেই — ThreadSanitizer ও কোড রিভিউয়ের ওপর নির্ভরশীল", en: "None — relies on ThreadSanitizer & discipline" },
        rust: { bn: "`Send`/`Sync` ও Borrow Checker দিয়ে কম্পাইল টাইমেই প্রতিরোধ", en: "Prevented statically via `Send`/`Sync` & borrow checker" },
        csharp: { bn: "নেই — ডেভেলপারকে `Interlocked`/`lock` নিশ্চিত করতে হয়", en: "None — developer must synchronize via `Interlocked`/`lock`" },
      },
      {
        label: { bn: "Lock-Free Atomic Primitives", en: "Lock-Free Atomic Primitives" },
        c: { bn: "C11 `<stdatomic.h>` (explicit memory ordering)", en: "C11 `<stdatomic.h>` with explicit memory ordering" },
        rust: { bn: "`std::sync::atomic::Atomic*` (explicit `Ordering`)", en: "`std::sync::atomic::Atomic*` with explicit `Ordering`" },
        csharp: { bn: "`Interlocked` ও `Volatile` (ডিফল্ট ফুল ফেন্স / SeqCst)", en: "`Interlocked` & `Volatile` (strong default barriers)" },
      },
      {
        label: { bn: "False Sharing Control", en: "False Sharing Control" },
        c: { bn: "`alignas(64)` দিয়ে নিখুঁত ক্যাশ-লাইন প্যাডিং", en: "Exact cache-line alignment via `alignas(64)`" },
        rust: { bn: "`#[repr(align(64))]` দিয়ে নিখুঁত প্যাডিং", en: "Exact cache-line alignment via `#[repr(align(64))]`" },
        csharp: { bn: "`[StructLayout(LayoutKind.Explicit)]` দিয়ে ম্যানুয়াল প্যাডিং", en: "Manual padding via `[StructLayout(LayoutKind.Explicit)]`" },
      },
    ],

    extraQuiz: [
      {
        id: "tr-q2",
        question: {
          bn: "C/C++-এ `volatile int count = 0;` লিখলে কি দুটি থ্রেডে `count++` থ্রেড-সেফ হয়?",
          en: "In C/C++, does declaring `volatile int count = 0;` make `count++` thread-safe across two threads?",
        },
        options: [
          { bn: "হ্যাঁ, `volatile` প্রতিটি অপারেশনকে অ্যাটমিক করে দেয়", en: "Yes, `volatile` makes every operation atomic" },
          { bn: "না — `volatile` শুধু কম্পাইলার ক্যাশিং আটকায়, Read-Modify-Write অ্যাটমিক করে না", en: "No — `volatile` only disables compiler caching; it does not make RMW atomic" },
          { bn: "হ্যাঁ, তবে শুধু Linux-এ", en: "Yes, but only on Linux" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`volatile` হার্ডওয়্যার I/O রেজিস্টারের জন্য; থ্রেডের মধ্যে অ্যাটমিক ইনক্রিমেন্টের জন্য অবশ্যই `_Atomic` / `atomic_fetch_add` ব্যবহার করতে হবে।",
          en: "`volatile` provides no atomicity or inter-thread synchronization; use C11 `_Atomic` instead.",
        },
      },
      {
        id: "tr-q3",
        question: {
          bn: "Rust-এ `Rc<T>` অন্য থ্রেডে পাঠাতে গেলে কম্পাইলার কেন `E0277` এরর দেয়?",
          en: "Why does Rust refuse to send `Rc<T>` across threads with error `E0277`?",
        },
        options: [
          { bn: "`Rc<T>` নন-অ্যাটমিক রেফারেন্স কাউন্টার ব্যবহার করে (`!Send`), তাই ডেটা রেস হতে পারে; এর বদলে `Arc<T>` দরকার", en: "`Rc<T>` uses a non-atomic reference count (`!Send`), risking data races; use `Arc<T>` instead" },
          { bn: "`Rc<T>` শুধু স্ট্রিংয়ের জন্য", en: "`Rc<T>` only works with strings" },
          { bn: "Rust মাল্টি-থ্রেডিং সাপোর্ট করে না", en: "Rust does not support multithreading" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "`Arc<T>` অ্যাটমিক রেফারেন্স কাউন্ট ব্যবহার করে বলে `Send + Sync`, আর `Rc<T>` সিঙ্গেল-থ্রেডের জন্য অপ্টিমাইজড।",
          en: "`Arc<T>` uses atomic refcounting so it safely implements `Send + Sync`, whereas `Rc<T>` is single-threaded only.",
        },
      },
      {
        id: "tr-q4",
        question: {
          bn: "দুটি থ্রেড সম্পূর্ণ আলাদা ভ্যারিয়েবল `counters[0]` ও `counters[1]` বাড়ালেও কেন মাল্টি-কোর পারফরম্যান্স হঠাৎ অনেক কমে যেতে পারে?",
          en: "Why can performance collapse when Thread 1 writes only `counters[0]` and Thread 2 writes only `counters[1]`?",
        },
        options: [
          { bn: "False Sharing — উভয় ভ্যারিয়েবল একই ৬৪-বাইট CPU ক্যাশ লাইনে পড়ে বারবার ইনভ্যালিডেট হয়", en: "False Sharing — both variables share one 64-byte cache line and ping-pong between cores" },
          { bn: "Stack Overflow হয়ে যায়", en: "It causes a Stack Overflow" },
          { bn: "এটি একটি ডেডলক তৈরি করে", en: "It creates a deadlock" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "CPU ক্যাশ কোহেরেন্স ৬৪-বাইট লাইন ধরে কাজ করে; পাশাপাশি দুটি কাউন্টারকে `alignas(64)` দিয়ে আলাদা করলে এই পিং-পং বন্ধ হয়।",
          en: "Coherence operates at 64-byte cache-line granularity; padding each counter to 64 bytes eliminates cache-line bouncing.",
        },
      },
      {
        id: "tr-q5",
        question: {
          bn: "C/C++ প্রোগ্রামে লুকানো ডেটা রেস ধরার জন্য কোন স্যানিটাইজার ফ্ল্যাগ ব্যবহার করা হয়?",
          en: "Which sanitizer flag detects hidden data races in multi-threaded C/C++ programs?",
        },
        options: [
          { bn: "`-fsanitize=thread`", en: "`-fsanitize=thread`" },
          { bn: "`-fno-inline`", en: "`-fno-inline`" },
          { bn: "`-static`", en: "`-static`" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "ThreadSanitizer (`-fsanitize=thread`) রানটাইমে আন-সিঙ্ক্রোনাইজড রিড/রাইট সংঘর্ষ শনাক্ত করে ঠিক লাইন ও স্ট্যাক-ট্রেস দেখায়।",
          en: "ThreadSanitizer tracks concurrent memory accesses and pinpoints conflicting unsynchronized reads and writes.",
        },
      },
    ],
  },

  "locks-deadlock-event-loop": {
    primer: {
      title: {
        bn: "Locks, Deadlock ও Event Loop-এর ৫টি মূল শব্দ",
        en: "Five Core Terms for Locks, Deadlock & Event Loops",
      },
      intro: {
        bn: "MySQL, Apache ও Mozilla-এর মতো বাস্তব প্রোডাকশন কোডবেসের ১০৫টি কনকারেন্সি বাগ বিশ্লেষণ করে Lu et al. (OSTEP Ch. 32.1, p. 2) দেখিয়েছেন: ৭৪টি ছিল Non-Deadlock এবং ৩১টি ছিল Deadlock! নিচের ৫টি ধারণা পরিষ্কার হলে পুরো কনকারেন্সি ডিবাগিং হাতের মুঠোয় চলে আসবে।",
        en: "Analyzing 105 real concurrency bugs across MySQL, Apache, Mozilla, and OpenOffice (OSTEP Ch. 32.1, p. 2), Lu et al. found 74 non-deadlock bugs and 31 deadlocks. Master these five concepts to diagnose real freezes quickly.",
      },
      terms: [
        {
          term: "Mutex & Two-Phase / Futex Lock",
          meaning: {
            bn: "কেবল একটি থ্রেডকে critical section-এ ঢুকতে দেয়। শুধু স্পিন করলে CPU পোড়ে, তাই Linux **futex** (`futex_wait`/`futex_wake`) ও **Two-Phase Lock** একটু স্পিন করে তারপর থ্রেডকে ঘুমিয়ে দেয় (OSTEP Ch. 28.15–28.16, pp. 18–20)।",
            en: "Enforces mutual exclusion around critical sections. Because pure spinlocks burn CPU, modern Linux **futexes** and **two-phase locks** spin briefly (uncontended fast path) then sleep in the kernel (OSTEP Ch. 28.15–28.16, pp. 18–20).",
          },
        },
        {
          term: "Atomicity Violation",
          meaning: {
            bn: "যে কয়েকটি মেমোরি এক্সেস একসাথে অবিভাজ্য (atomic) হওয়ার কথা ছিল, মাঝে অন্য থ্রেড ঢুকে তা ভেঙে দেওয়া (যেমন `if (thd->proc_info)` চেক ও ব্যবহারের মাঝে `NULL` হয়ে যাওয়া — Ch. 32.2, p. 2)।",
            en: "Desired serializability across multiple accesses is broken—e.g., Thread 2 sets `thd->proc_info = NULL` between Thread 1's null check and `fputs` (Ch. 32.2, p. 2).",
          },
        },
        {
          term: "Order Violation",
          meaning: {
            bn: "দুটি থ্রেডের কাজের প্রত্যাশিত ক্রম (`A` আগে, `B` পরে) জোর করে রক্ষা না করা—যেমন `mThread` তৈরি হওয়ার আগেই `mMain` তা dereference করে ক্র্যাশ করা (সমাধান: Condition Variable — Ch. 32.2, pp. 4–5)।",
            en: "Code assumes action `A` always executes before `B` without enforcing it (e.g., reading `mThread->State` before `mThread` is initialized). Fixed with condition variables or semaphores (Ch. 32.2, pp. 4–5).",
          },
        },
        {
          term: "Coffman's 4 Deadlock Conditions",
          meaning: {
            bn: "ডেডলক ঘটার জন্য একই সাথে ৪টি শর্ত লাগে: **Mutual Exclusion**, **Hold-and-Wait**, **No Preemption**, ও **Circular Wait**। যেকোনো ১টি ভাঙলেই ডেডলক অসম্ভব! (Ch. 32.3, p. 7)",
            en: "All four must hold simultaneously for deadlock: **Mutual Exclusion**, **Hold-and-Wait**, **No Preemption**, and **Circular Wait**. Break any single one to prevent deadlock (Ch. 32.3, p. 7).",
          },
        },
        {
          term: "Event Loop (`select`/`poll`/`epoll`)",
          meaning: {
            bn: "একক থ্রেডে `while(1) { events = getEvents(); processEvent(e); }` চালিয়ে হাজারো কানেকশন সামলানো—কোনো লক বা ডেডলক লাগে না, তবে **কখনোই blocking syscall ডাকা যাবে না!** (Ch. 33.1–33.5, pp. 1–5)",
            en: "A single-threaded loop dispatching ready I/O events (`select`/`poll`/`epoll`). Avoids locks and deadlocks entirely, under one iron rule: **never issue a blocking call on the loop!** (Ch. 33.1–33.5, pp. 1–5).",
          },
        },
      ],
    },

    naiveExample: {
      heading: {
        bn: "প্রথম চেষ্টা: ব্যাংক ট্রান্সফারে AB/BA Deadlock (CPU ০%, তবুও সার্ভার ফ্রিজ!)",
        en: "First Attempt: Classic AB/BA Account Transfer Deadlock (0% CPU Hang)",
      },
      intro: {
        bn: "ধরো দুটি থ্রেড একই সময়ে বিপরীত দিকে টাকা পাঠাচ্ছে: Thread 1 চালাচ্ছে `transfer(&A, &B, 50)` আর Thread 2 চালাচ্ছে `transfer(&B, &A, 20)`! প্রতিটি অ্যাকাউন্টে আলাদা মিউটেক্স আছে—তবুও সার্ভার পুরো জমে যাবে!",
        en: "Two threads transfer money in opposite directions at the exact same millisecond: Thread 1 calls `transfer(&A, &B, 50)` while Thread 2 calls `transfer(&B, &A, 20)`. Everything looks thread-safe—until the entire service freezes at 0% CPU!",
      },
      lang: "c",
      code: `#include <pthread.h>

typedef struct { int id; long balance; pthread_mutex_t mu; } Account;

void transfer_deadlock(Account *from, Account *to, long amt) {
    pthread_mutex_lock(&from->mu);   // T1 grabs A, T2 grabs B!
    pthread_mutex_lock(&to->mu);     // T1 waits for B, T2 waits for A -> HANG!

    from->balance -= amt;
    to->balance   += amt;

    pthread_mutex_unlock(&to->mu);
    pthread_mutex_unlock(&from->mu);
}`,
      output: `(DEADLOCK! T1 holds A waiting for B; T2 holds B waiting for A — 0% CPU, permanent hang!)`,
      whyItFailed: [
        {
          bn: "এখানে Coffman-এর ৪টি শর্তই একসাথে সত্য: `Mutex` (Mutual Exclusion), একটি ধরে আরেকটি চাওয়া (Hold-and-Wait), জোর করে লক কাড়া যায় না (No Preemption), এবং `T1 -> B -> T2 -> A -> T1` চক্র (**Circular Wait** — OSTEP Ch. 32.3, Fig. 32.7, p. 6)!",
          en: "All four Coffman conditions hold at once, forming the exact cycle `T1 -> B -> T2 -> A -> T1` depicted in OSTEP Ch. 32.3, Fig. 32.7 (p. 6).",
        },
        {
          bn: "ভয়ংকর দিক হলো এটি **প্রতিবার ঘটে না**—কেবল দুটো থ্রেডের context switch ঠিক দুটো `lock()`-এর মাঝখানে পড়লেই ঘটে! তাই ল্যাপটপ টেস্টে পাস করে প্রোডাকশনে লোডের সময় ফেটে পড়ে।",
          en: "Deadlock is timing-dependent: if Thread 1 grabs both locks before switching, it passes 10,000 tests and freezes only in production traffic.",
        },
        {
          bn: "একইভাবে এনক্যাপসুলেশনের ভেতরে লুকানো থাকে—যেমন OSTEP Ch. 32.3 (pp. 6–7)-এর Java `v1.AddAll(v2)` বনাম `v2.AddAll(v1)` বাগ!",
          en: "Encapsulation hides lock order easily—just like the classic `v1.AddAll(v2)` vs `v2.AddAll(v1)` deadlock cited in OSTEP Ch. 32.3 (pp. 6–7).",
        },
      ],
    },

    microSteps: [
      {
        stepTitle: {
          bn: "ধাপ ১: Atomicity Violation ধরা ও লক দিয়ে ঘিরে দেওয়া (MySQL বাগ)",
          en: "Step 1: Fix an Atomicity Violation With a Lock (MySQL Example)",
        },
        explain: {
          bn: "চেক (`if (thd->proc_info)`) আর ব্যবহার (`fputs`) দুটি আলাদা লাইন বলে মাঝে অন্য থ্রেড `NULL` বসিয়ে ক্র্যাশ ঘটায়। পুরো জোড়া কাজটিকে একই মিউটেক্সের ভেতরে আনতে হবে (OSTEP Ch. 32.2, pp. 2–3)।",
          en: "Wrapping *both* the null check and the dereference inside the same mutex enforces atomicity across the check-then-use region (OSTEP Ch. 32.2, pp. 2–3).",
        },
        lang: "c",
        code: `pthread_mutex_lock(&proc_info_lock);
if (thd->proc_info) {
    fputs(thd->proc_info, log_fp); // protected together with the check!
}
pthread_mutex_unlock(&proc_info_lock);`,
        output: `Safe: Thread 2 cannot set proc_info = NULL between check and fputs`,
        breakdown: [
          {
            bn: "Lu et al.-এর গবেষণায় দেখা গেছে ৯৭% Non-Deadlock বাগই হয় Atomicity Violation অথবা Order Violation (Ch. 32.2, p. 5)!",
            en: "In Lu et al.'s study, 97% of non-deadlock concurrency bugs are either atomicity or order violations (Ch. 32.2, p. 5).",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ২: Order Violation সারাতে Condition Variable",
          en: "Step 2: Enforce Execution Order With a Condition Variable",
        },
        explain: {
          bn: "যখন Thread 2-এর জন্য Thread 1-এর কাজ (`mtInit = 1`) আগে শেষ হওয়া বাধ্যতামূলক, তখন শুধু মিউটেক্স যথেষ্ট নয়—`pthread_cond_wait` লুপ দিয়ে স্পষ্ট অর্ডার বেঁধে দিতে হয় (Ch. 32.2, Fig. 32.5, p. 4)।",
          en: "Mutexes alone do not enforce ordering. Pair a mutex + boolean state + condition variable inside a `while` loop so Thread 2 sleeps until Thread 1 finishes initializing.",
        },
        lang: "c",
        code: `// Thread 2 waits safely until Thread 1 signals initialization:
pthread_mutex_lock(&mtLock);
while (mtInit == 0) {
    pthread_cond_wait(&mtCond, &mtLock); // atomically releases lock & sleeps
}
pthread_mutex_unlock(&mtLock);
// Now mThread is guaranteed non-NULL!`,
        output: `Safe: Thread 2 waits even if scheduled before Thread 1`,
        breakdown: [
          {
            bn: "সবসময় `if`-এর বদলে `while (mtInit == 0)` লিখো, যাতে spurious wakeup হলেও শর্ত পুনরায় যাচাই হয়।",
            en: "Always check the predicate in a `while` loop (never `if`) to stay immune to spurious wakeups.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ৩: Global Lock Ordering (বা Lock Address Order) দিয়ে Circular Wait ভাঙো",
          en: "Step 3: Break Circular Wait With Lock Address Ordering",
        },
        explain: {
          bn: "OSTEP Ch. 32.3 (p. 8)-এর চমৎকার টিপ: অ্যাকাউন্টে ID না থাকলেও মেমোরি ঠিকানা (`&from->mu < &to->mu`) দিয়ে সবসময় ছোট-থেকে-বড় অর্ডারে লক নিলে Circular Wait গাণিতিকভাবে অসম্ভব!",
          en: "Even without numeric IDs, acquiring locks in consistent memory-address order (after guarding `from == to`) makes circular wait mathematically impossible (OSTEP Ch. 32.3, p. 8).",
        },
        lang: "c",
        code: `void transfer_safe(Account *from, Account *to, long amt) {
    if (from == to) return; // guard against self-deadlock!
    Account *first  = (&from->mu < &to->mu) ? from : to;
    Account *second = (&from->mu < &to->mu) ? to   : from;

    pthread_mutex_lock(&first->mu);
    pthread_mutex_lock(&second->mu);
    from->balance -= amt;
    to->balance   += amt;
    pthread_mutex_unlock(&second->mu);
    pthread_mutex_unlock(&first->mu);
}`,
        output: `Deadlock-free: both transfer(A, B) and transfer(B, A) lock the exact same mutex first!`,
        breakdown: [
          {
            bn: "লক্ষ্য করো: **Lock Ordering** শুধু কনভেনশন—পুরো টিমকে মেনে চলতে হয়; আর একটি ফাংশনের ভেতর `from == to` চেক না দিলে নন-রিকার্সিভ মিউটেক্সেই self-deadlock হবে!",
            en: "Guard `from == to` first, otherwise locking the same non-recursive mutex twice causes an instant self-deadlock.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ৪: Event Loop মডেল — I/O সার্ভারে লক ছাড়াই কনকারেন্সি",
          en: "Step 4: Event Loop Architecture — High Concurrency Without Locks",
        },
        explain: {
          bn: "Node.js, Redis ও Nginx-এর মূল মন্ত্র: একক থ্রেডে `select`/`poll`/`epoll` লুপ চালিয়ে প্রতি ইভেন্টে ছোট নন-ব্লকিং কাজ করো। যেহেতু এক মুহূর্তে কেবল ১টি হ্যান্ডলার চলে, তাই লক বা ডেডলক লাগেই না (Ch. 33.1–33.4, pp. 1–5)!",
          en: "By dispatching one non-blocking event at a time on a single event loop (`select`/`poll`/`epoll`), servers like Redis and Node.js eliminate lock overhead and AB/BA deadlocks completely.",
        },
        lang: "csharp",
        code: `using System;
using System.Threading;
using System.Threading.Tasks;

// Async/non-blocking alternative to holding a blocking lock across I/O:
using var gate = new SemaphoreSlim(1, 1);

await gate.WaitAsync();
try {
    await Task.Delay(10); // non-blocking I/O — does NOT hold an OS thread!
    Console.WriteLine("Updated safely without blocking thread pool");
} finally {
    gate.Release();
}`,
        output: `Updated safely without blocking thread pool`,
        breakdown: [
          {
            bn: "সতর্কতা: Event Loop-এ একটানা ভারী CPU কাজ বা সিঙ্ক্রোনাস ডিস্ক `read()`/`Thread.Sleep` করলে পুরো সার্ভার একসাথে থেমে যায় (Ch. 33.5, p. 5)!",
            en: "Iron rule of event loops: any blocking syscall or long CPU task freezes *every* connected client simultaneously (Ch. 33.5, p. 5).",
          },
        ],
      },
    ],

    symbolWarning: {
      title: {
        bn: "সতর্কতা: Lock, Deadlock ও Async-এর ৪টি বিভ্রান্তিকর ফাঁদ",
        en: "Watch Out: Four Lock, Deadlock & Async Pitfalls",
      },
      items: [
        {
          symbol: "Deadlock vs Livelock",
          context: { bn: "`pthread_mutex_trylock` রিট্রাই", en: "`trylock` backoff loop" },
          meaning: {
            bn: "Deadlock-এ থ্রেডগুলো ঘুমন্ত (0% CPU); Livelock-এ দুজনই বারবার `trylock` নিয়ে ব্যর্থ হয়ে আনলক করে ঘুরতে থাকে (100% CPU, কিন্তু অগ্রগতি শূন্য!)—সমাধান: র‍্যান্ডম ব্যাকঅফ (Ch. 32.3, p. 9)।",
            en: "Deadlocked threads sleep forever (0% CPU); livelocked threads actively retry and back off endlessly (high CPU, zero progress). Add random jitter/backoff (Ch. 32.3, p. 9).",
          },
        },
        {
          symbol: "Priority Inversion",
          context: { bn: "৩-থ্রেড লকিং (Mars Pathfinder!)", en: "High-priority waiting on low-priority" },
          meaning: {
            bn: "কম প্রায়োরিটির `T1` লক ধরে রেখেছে, মাঝারি `T2` CPU দখল করায় `T1` চলতে পারছে না—ফলে সর্বোচ্চ প্রায়োরিটির `T3` আটকে থাকে! সমাধান: **Priority Inheritance** (Ch. 28.14, p. 17)।",
            en: "Medium-priority `T2` preempts lock-holder `T1`, indirectly starving highest-priority `T3`. Fix with **priority inheritance** (Ch. 28.14, p. 17).",
          },
        },
        {
          symbol: "Coarse vs Fine-Grained Locks",
          context: { bn: "লকিং গ্র্যানুলারিটি ট্রেড-অফ", en: "Contention vs complexity" },
          meaning: {
            bn: "একটা বড় গ্লোবাল লক (Coarse) সহজ ও ডেডলক-মুক্ত, কিন্তু স্কেল করে না; অনেক ছোট লক (Fine) কনকারেন্সি বাড়ায় কিন্তু AB/BA ডেডলকের ঝুঁকি বাড়ায় (Ch. 28.2, p. 2)।",
            en: "Coarse locks are simple and deadlock-free yet serialize traffic; fine-grained locks scale better but multiply lock-ordering hazards.",
          },
        },
        {
          symbol: "lock {} + await [C#]",
          context: { bn: "Async-এর ভেতর ব্লকিং লক", en: "Sync lock across `await`" },
          meaning: {
            bn: "C# `lock {}` ব্লকের ভেতরে `await` কম্পাইলেই অবৈধ (`CS1996`)—আর `.Result` / `.Wait()` কল করলে সিঙ্গেল-কনটেক্সট সার্ভারে ক্লাসিক async deadlock হয়! `SemaphoreSlim.WaitAsync()` ব্যবহার করো।",
            en: "C# forbids `await` inside `lock {}`, and blocking with `.Wait()`/`.Result` causes thread-pool starvation or synchronization-context deadlocks. Use `SemaphoreSlim.WaitAsync()`.",
          },
        },
      ],
    },

    expressionInspector: [
      {
        expr: "if (m1 > m2) lock(m1), lock(m2) else lock(m2), lock(m1)",
        type: "Lock Ordering Rule",
        value: "Breaks Circular Wait",
        explanation: {
          bn: "প্যারামিটার যে ক্রমেই আসুক না কেন, দুটি থ্রেড সবসময় ঠিক একই ক্রমে লক অধিগ্রহণ করবে।",
          en: "Guarantees identical lock acquisition order regardless of argument order.",
        },
      },
      {
        expr: "pthread_mutex_trylock(&L2)",
        type: "Non-blocking acquire",
        value: "0 = acquired, EBUSY = held",
        explanation: {
          bn: "ব্যর্থ হলে `L1` ছেড়ে দিয়ে পরে চেষ্টা করে (No Preemption ভাঙে); কিন্তু র‍্যান্ডম ডিলে না দিলে Livelock হতে পারে।",
          en: "Lets a thread voluntarily release held locks and retry, breaking No Preemption (watch for livelock).",
        },
      },
      {
        expr: "futex_wait(mutex, expected)",
        type: "Linux syscall (Ch. 28.15)",
        value: "Sleeps iff *mutex == expected",
        explanation: {
          bn: "লক আনকনটেন্ডেড থাকলে কার্নেলে না গিয়েই ১টি অ্যাটমিক ইনস্ট্রাকশনে লক মেলে; কেবল সংঘর্ষ হলেই থ্রেড ঘুমায়।",
          en: "Uncontended fast path stays purely in userspace; kernel sleep happens only under contention.",
        },
      },
      {
        expr: "while (1) { events = select(...); process(e); }",
        type: "Event Loop (Ch. 33.2)",
        value: "Single-thread mux",
        explanation: {
          bn: "একসাথে অনেক সকেট মনিটর করে রেডি সকেটটিই প্রসেস করে—কোনো থ্রেড সুইচ বা লক ছাড়াই।",
          en: "Multiplexes many sockets on one thread without mutexes—never call blocking disk I/O inside `process(e)`.",
        },
      },
    ],

    walkthroughTitle: {
      bn: "সম্পূর্ণ তুলনা: ডেডলক-মুক্ত লকিং ও RAII — C বনাম Rust বনাম C#",
      en: "Complete Walkthrough: Deadlock-Free Locking & Auto-Unlock in C, Rust, and C#",
    },

    traps: [
      {
        title: {
          bn: "Trap 1 (C): `from == to` হলে Self-Deadlock!",
          en: "Trap 1 (C): Self-Deadlock When Both Arguments Point to the Same Account",
        },
        severity: "crash",
        lang: "c",
        incorrectCode: `void transfer(Account *a, Account *b, long amt) {
    // Missing: if (a == b) return;
    Account *first  = (a->id < b->id) ? a : b;
    Account *second = (a->id < b->id) ? b : a; // ALSO equals 'a'!
    pthread_mutex_lock(&first->mu);
    pthread_mutex_lock(&second->mu); // locks SAME non-recursive mutex twice -> HANG!
}`,
        errorOutput: `(Permanent self-deadlock on transfer(&acct1, &acct1, 100)!)`,
        correctCode: `void transfer(Account *a, Account *b, long amt) {
    if (a == b) return; // must guard identical locks first!
    Account *first  = (a->id < b->id) ? a : b;
    Account *second = (a->id < b->id) ? b : a;
    pthread_mutex_lock(&first->mu);
    pthread_mutex_lock(&second->mu);
    a->balance -= amt;
    b->balance += amt;
    pthread_mutex_unlock(&second->mu);
    pthread_mutex_unlock(&first->mu);
}`,
        explanation: {
          bn: "POSIX-এর ডিফল্ট মিউটেক্স non-recursive—একই থ্রেড একই মিউটেক্স দুবার লক করতে গেলে নিজের জন্যই অনন্তকাল অপেক্ষা করে!",
          en: "Default POSIX mutexes are non-recursive; locking the same mutex twice from one thread immediately deadlocks itself.",
        },
      },
      {
        title: {
          bn: "Trap 2 (C): Error Branch-এ `unlock` ভুলে যাওয়া → স্থায়ী হ্যাং!",
          en: "Trap 2 (C): Returning Early Without Unlocking Freezes Every Other Thread",
        },
        severity: "crash",
        lang: "c",
        incorrectCode: `int withdraw(Account *a, long amt) {
    pthread_mutex_lock(&a->mu);
    if (a->balance < amt) return -1; // BUG: mutex left LOCKED forever!
    a->balance -= amt;
    pthread_mutex_unlock(&a->mu);
    return 0;
}`,
        errorOutput: `(All future threads calling withdraw() on Account 'a' hang forever!)`,
        correctCode: `int withdraw(Account *a, long amt) {
    int rc = 0;
    pthread_mutex_lock(&a->mu);
    if (a->balance < amt) { rc = -1; goto out; }
    a->balance -= amt;
out:
    pthread_mutex_unlock(&a->mu);
    return rc;
}`,
        explanation: {
          bn: "C-তে RAII না থাকায় একটি `goto out;` অথবা প্রতিটি return-এ unlock নিশ্চিত করতে হয়; Rust ও C# স্বয়ংক্রিয়ভাবে এটি সামলায়।",
          en: "Without RAII, C requires single-exit cleanup (`goto out;`) so error paths never abandon a held mutex.",
        },
      },
      {
        title: {
          bn: "Trap 3 (Rust): লক গার্ড ধরে রেখে `std::thread::sleep` বা `.await` পার করা!",
          en: "Trap 3 (Rust): Holding a `std::sync::MutexGuard` Across `.await` or Blocking I/O",
        },
        severity: "perf",
        lang: "rust",
        incorrectCode: `// Holding a sync MutexGuard across .await blocks the async executor thread
// and even fails to compile when futures must be Send!
let guard = shared.lock().unwrap();
do_network_io().await; // WRONG: drops concurrency or deadlocks!`,
        errorOutput: `error: future cannot be sent between threads safely (\`MutexGuard\` is not \`Send\`)`,
        correctCode: `let snapshot = {
    let guard = shared.lock().unwrap();
    guard.clone() // copy minimal data & release lock immediately!
}; // <- guard dropped before .await
do_network_io_with(snapshot).await;`,
        explanation: {
          bn: "Rust-এর `!Send` `MutexGuard` কম্পাইল টাইমেই তোমাকে মনে করিয়ে দেয়: লক ধরে রেখে কখনোই স্লো I/O বা `.await` করো না—ছোট স্কোপে ডেটা বের করে দ্রুত লক ছেড়ে দাও!",
          en: "Keep lock scopes tiny: extract data, drop the `MutexGuard` immediately, then perform slow I/O or `.await`.",
        },
      },
      {
        title: {
          bn: "Trap 4 (C#): Async কোডে `.Result` বা `.Wait()` → ThreadPool Deadlock!",
          en: "Trap 4 (C#): Calling `.Result` / `.Wait()` on Async Methods (Sync-Over-Async Deadlock)",
        },
        severity: "crash",
        lang: "csharp",
        incorrectCode: `string HandleRequest() {
    // Blocks the thread waiting for an async continuation that may need THIS thread!
    return FetchUserAsync().Result;
}`,
        errorOutput: `(Deadlock on single-threaded SynchronizationContext or severe ThreadPool starvation!)`,
        correctCode: `async Task<string> HandleRequestAsync() {
    return await FetchUserAsync(); // non-blocking all the way down!
}`,
        explanation: {
          bn: "'Async all the way'—কখনোই `.Result`/`.Wait()` দিয়ে async টাস্ক ব্লক কোরো না; এতে থ্রেড-পুল স্টারভেশন ও ডেডলক তৈরি হয়।",
          en: "Go async all the way down—blocking on `Task.Result` starves worker threads and triggers classic synchronization-context deadlocks.",
        },
      },
    ],

    advancedDive: {
      heading: {
        bn: "ডেডলক মোকাবিলার ৪টি কৌশল ও Lock-Free CAS-এর বাস্তব সীমানা",
        en: "The 4 Deadlock Strategies & Real Limits of Lock-Free CAS",
      },
      intro: {
        bn: "OSTEP Ch. 32.3 (pp. 7–14) ডেডলক সামলানোর সম্পূর্ণ রোডম্যাপ সাজিয়ে দেয়: প্রতিরোধ (Prevention), পরিহার (Avoidance), শনাক্ত-ও-পুনরুদ্ধার (Detect & Recover), এবং লক-মুক্ত কনকারেন্সি!",
        en: "Ch. 32.3 (pp. 7–14) surveys the full spectrum of deadlock handling—from practical lock ordering to Banker's Algorithm, database cycle detectors, and lock-free CAS.",
      },
      blocks: [
        {
          title: {
            bn: "১. Prevention, Avoidance (Banker's Algorithm) ও Detect-and-Recover",
            en: "1. Lock Ordering vs Banker's Algorithm vs Cycle Detection",
          },
          body: {
            bn: "**Prevention (Lock Ordering)** প্র্যাকটিক্যাল ও দ্রুত; Linux মেমোরি-ম্যাপিং কোডেও ১০টি আংশিক লক-অর্ডার (partial ordering) লেখা আছে (Ch. 32.3, p. 8)। **Avoidance** (Dijkstra's Banker's Algorithm, p. 13) আগেভাগেই সব লক জানার শর্ত চায় ও কনকারেন্সি কমায় বলে সাধারণ OS-এ চলে না। আর **Detect-and-Recover** (p. 14) ডাটাবেস সিস্টেমে (যেমন PostgreSQL/MySQL) রিসোর্স-গ্রাফে চক্র খুঁজে একটি ট্রানজ্যাকশন রোলব্যাক করে দেয়!",
            en: "Total/partial **lock ordering** is the gold standard in systems code (Linux documents explicit MM lock tiers). **Banker's Algorithm** requires unrealistic upfront knowledge and kills parallelism. **Databases** pragmatically detect cycles in wait-for graphs and abort one victim transaction.",
          },
        },
        {
          title: {
            bn: "২. Lock-Free (`CompareAndSwap`) এবং 'Non-Blocking Server' ভারসাম্য",
            en: "2. Lock-Free CAS & Hybrid Event-Loop + Worker Designs",
          },
          body: {
            bn: "Mutual Exclusion পুরোপুরি এড়াতে হার্ডওয়্যার `CAS` দিয়ে lock-free স্ট্রাকচার বানানো যায় (Ch. 32.3, pp. 10–11)—ডেডলক হয় না, যদিও কনটেনশনে livelock হতে পারে এবং কোড জটিল। আধুনিক সার্ভারগুলো (যেমন Node.js libuv, Nginx, Kestrel) তাই **event loop (নেটওয়ার্ক I/O) + worker pool (ডিস্ক/CPU)** মিশিয়ে হাইব্রিড মডেল ব্যবহার করে (Ch. 33.5+)!",
            en: "Lock-free `CompareAndSwap` eliminates locks and deadlocks (though livelock and ABA hazards remain complex). Modern servers pair event-loop multiplexing for sockets with background worker pools for blocking disk/CPU work.",
          },
        },
      ],
      checklist: [
        {
          bn: "দুটির বেশি লক লাগলে সবসময় গ্লোবাল বা অ্যাড্রেস-ভিত্তিক Lock Ordering (ও `a == b` গার্ড) অনুসরণ করো।",
          en: "Enforce global or address-based lock ordering whenever acquiring multiple locks (and guard `a == b`).",
        },
        {
          bn: "চেক-এবং-ব্যবহার (`if (x) use(x)`) একক লকের ভেতর রেখে Atomicity Violation ঠেকাও।",
          en: "Keep check-then-use invariants inside the same critical section to avoid atomicity violations.",
        },
        {
          bn: "থ্রেডগুলোর মধ্যে ক্রম (`A` আগে `B`) বাধ্যতামূলক হলে Condition Variable + `while` লুপ ব্যবহার করো।",
          en: "Use condition variables (or channels/semaphores) with `while` predicates to fix order violations.",
        },
        {
          bn: "Event Loop বা `async` পাথে কখনোই ব্লকিং I/O, `Thread.Sleep` বা `.Result` কল করবে না।",
          en: "Never invoke blocking syscalls, `Thread.Sleep`, or `.Result` on an event loop or async worker path.",
        },
      ],
    },

    practicePrompt: {
      title: {
        bn: "মিনি চ্যালেঞ্জ: `trylock` ভিত্তিক Deadlock-মুক্ত Transfer (ব্যাকঅফসহ)",
        en: "Mini Challenge: Deadlock-Free `trylock` Acquisition With Backoff",
      },
      prompt: {
        bn: "C-তে দুটি মিউটেক্স `m1` ও `m2` অর্ডারিং ছাড়াই নিরাপদে ধরার `lock_pair_trylock(pthread_mutex_t *m1, pthread_mutex_t *m2)` লেখো, যা `m2` ব্যস্ত থাকলে `m1` ছেড়ে দিয়ে `sched_yield()` করে আবার চেষ্টা করবে (এবং `m1 == m2` কেস সামলাবে)।",
        en: "Write `lock_pair_trylock` in C that acquires two mutexes without imposing lock ordering: lock `m1`, call `pthread_mutex_trylock(m2)`, and on `EBUSY` unlock `m1`, yield briefly, and retry (handling `m1 == m2`).",
      },
      hint: {
        bn: "প্রথমে `if (m1 == m2) { pthread_mutex_lock(m1); return; }`। লুপের ভেতরে `trylock` শূন্য না হলে `unlock(m1)` ও `sched_yield()` বা ছোট র‍্যান্ডম ব্যাকঅফ দাও।",
        en: "Handle `m1 == m2` first, then loop locking `m1` and trying `m2`; release `m1` on failure before yielding to reduce livelock.",
      },
      lang: "c",
      sampleSolution: `#include <pthread.h>
#include <sched.h>

void lock_pair_trylock(pthread_mutex_t *m1, pthread_mutex_t *m2) {
    if (m1 == m2) {
        pthread_mutex_lock(m1);
        return;
    }
    for (;;) {
        pthread_mutex_lock(m1);
        if (pthread_mutex_trylock(m2) == 0) {
            return; // both locks held safely!
        }
        pthread_mutex_unlock(m1); // release held lock to prevent deadlock
        sched_yield();            // reduce livelock contention
    }
}`,
    },

    nextBridge: {
      text: {
        bn: "অভিনন্দন! তুমি OS মেমোরি, পেজিং, থ্রেড, অ্যাটমিক, ডেডলক ও Event Loop-এর পুরো মূল ভিত্তি শেষ করেছ। এবার এই সার্ভারগুলো কীভাবে তার ওয়্যারের ওপর দিয়ে কথা বলে? চলো ট্র্যাক ৩-এর শুরুতে **TCP 3-Way Handshake ও TLS 1.3** দেখি!",
        en: "Awesome—you've finished the full OS memory, paging, threads, deadlock, and event-loop foundation! Next, see how servers talk reliably and securely over the wire in **TCP 3-Way Handshake & TLS 1.3**.",
      },
      nextSlug: "ipv4-tcp-tls-handshake",
      nextTitle: { bn: "TCP 3-Way Handshake ও TLS 1.3", en: "TCP 3-Way Handshake & TLS 1.3" },
    },

    extraTradeoffs: [
      {
        label: { bn: "Unlock Guarantee", en: "Unlock Guarantee" },
        c: { bn: "ম্যানুয়াল `pthread_mutex_unlock` (ভুললে হ্যাং)", en: "Manual unlock (`goto out` pattern needed)" },
        rust: { bn: "`MutexGuard` স্কোপ ছাড়লেই auto-unlock (RAII)", en: "Automatic RAII unlock via `MutexGuard` drop" },
        csharp: { bn: "`lock {}` ব্লকে `try/finally` auto-unlock", en: "`lock {}` auto-unlocks via `try/finally`" },
      },
      {
        label: { bn: "Async / Non-Blocking I/O", en: "Async / Non-Blocking I/O" },
        c: { bn: "`select`/`poll`/`epoll` + `O_NONBLOCK`", en: "Manual `select`/`poll`/`epoll` state machines" },
        rust: { bn: "`async/await` + Tokio (`!Send` guard চেক!)", en: "`async/await` + Tokio (catches bad guards statically)" },
        csharp: { bn: "`async/await` + `SemaphoreSlim.WaitAsync()`", en: "`async/await` + `SemaphoreSlim.WaitAsync()`" },
      },
      {
        label: { bn: "Deadlock Prevention", en: "Deadlock Prevention" },
        c: { bn: "Lock ordering বা `trylock` (টিম কনভেনশন)", en: "Manual lock ordering or `trylock`" },
        rust: { bn: "ডেটা-রেস বন্ধ করে, তবে AB/BA ডেডলক এখনো সম্ভব (অর্ডারিং লাগে)", en: "Prevents data races; AB/BA deadlock still needs ordering" },
        csharp: { bn: "অর্ডারিং জরুরি; `Monitor.TryEnter(obj, timeout)` আছে", en: "Needs ordering; offers `Monitor.TryEnter` timeouts" },
      },
    ],

    extraQuiz: [
      {
        id: "dl-q2",
        question: {
          bn: "Coffman-এর ৪টি Deadlock শর্তের মধ্যে **কোনটি** লক অর্ডারিং (সবাই `A` তারপর `B` লক নেবে) দ্বারা ভাঙা হয়?",
          en: "Which of Coffman's four deadlock conditions is directly broken by global lock ordering (always acquire `A` before `B`)?",
        },
        options: [
          { bn: "Mutual Exclusion", en: "Mutual Exclusion" },
          { bn: "Circular Wait", en: "Circular Wait" },
          { bn: "No Preemption", en: "No Preemption" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "কঠোর ক্রমে লক নিলে অপেক্ষার গ্রাফে কখনোই চক্র (cycle) তৈরি হতে পারে না—তাই Circular Wait ভেঙে যায় (OSTEP Ch. 32.3, p. 7)।",
          en: "Strict total/partial ordering guarantees the wait-for graph stays acyclic, breaking Circular Wait.",
        },
      },
      {
        id: "dl-q3",
        question: {
          bn: "একটি থ্রেড `if (p != NULL) fputs(p, fp);` চালানোর সময় মাঝে আরেকটি থ্রেড `p = NULL;` করে ক্র্যাশ ঘটাল—এটি কোন ধরনের কনকারেন্সি বাগ?",
          en: "Thread 1 checks `if (p != NULL)` then calls `fputs(p, fp)`, while Thread 2 sets `p = NULL` in between. What bug class is this?",
        },
        options: [
          { bn: "Atomicity Violation", en: "Atomicity Violation" },
          { bn: "Deadlock", en: "Deadlock" },
          { bn: "Livelock", en: "Livelock" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "চেক ও ব্যবহার একসাথে অবিভাজ্য (atomic) থাকার অনুমান ভেঙে গেছে—সমাধান: উভয় লাইন একই মিউটেক্সের ভেতর আনা (OSTEP Ch. 32.2, pp. 2–3)।",
          en: "This violates the atomicity assumption spanning the check and use; lock around both lines together.",
        },
      },
      {
        id: "dl-q4",
        question: {
          bn: "দুটি থ্রেড `trylock` ব্যর্থ হয়ে বারবার `unlock` করে পুনরায় চেষ্টা করতে থাকে—CPU ব্যবহৃত হচ্ছে কিন্তু কোনো কাজই এগোচ্ছে না। একে কী বলে?",
          en: "Two threads repeatedly grab Lock 1, fail `trylock` on Lock 2, unlock Lock 1, and retry forever—burning CPU with zero progress. What is this called?",
        },
        options: [
          { bn: "Livelock (সমাধান: র‍্যান্ডম ব্যাকঅফ)", en: "Livelock (mitigate with random backoff)" },
          { bn: "External Fragmentation", en: "External Fragmentation" },
          { bn: "Minor Page Fault", en: "Minor Page Fault" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "এটি Deadlock নয় কারণ থ্রেডগুলো সচল আছে, কিন্তু অগ্রগতি শূন্য—র‍্যান্ডম ডিলে যোগ করলে লুপের সংঘর্ষ ভেঙে যায় (OSTEP Ch. 32.3, p. 9)।",
          en: "Livelock keeps threads running without making progress; adding randomized backoff breaks the lockstep retry cycle.",
        },
      },
      {
        id: "dl-q5",
        question: {
          bn: "একটি সিঙ্গেল-থ্রেডেড Event Loop সার্ভারে (`select`/`poll`/`epoll`) নিচের কোন কাজটি পুরো সার্ভারকে একসাথে ফ্রিজ করে দেবে?",
          en: "In a single-threaded event-loop server (`select`/`poll`/`epoll`), what instantly stalls *all* connected clients?",
        },
        options: [
          { bn: "একটি ইভেন্ট হ্যান্ডলারের ভেতরে ব্লকিং সিস্টেম কল (যেমন ডিস্ক `read()` বা `sleep()`) করা", en: "Calling a blocking system call (like disk `read()` or `sleep()`) inside an event handler" },
          { bn: "কোনো মিউটেক্স না রাখা", en: "Omitting mutexes on single-threaded state" },
          { bn: "নন-ব্লকিং সকেটে `EAGAIN` রিটার্ন পাওয়া", en: "Receiving `EAGAIN` on a non-blocking socket" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "Event Loop-এ অন্য কোনো থ্রেড নেই; তাই হ্যান্ডলার ব্লক হলে লুপ থেমে যায় এবং অন্য কোনো ক্লায়েন্ট সেবা পায় না (OSTEP Ch. 33.5, p. 5)।",
          en: "Because one loop handles every event sequentially, a single blocking syscall freezes the entire server until it returns.",
        },
      },
    ],
  },
};
