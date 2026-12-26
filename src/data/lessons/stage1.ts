import type { LessonData } from "@/types/content";

export const STAGE1_LESSONS: LessonData[] = [
  {
    slug: "bytes-and-addresses",
    stageId: 1,
    order: 1,
    title: {
      bn: "বাইট, অ্যাড্রেস ও Endianness",
      en: "Bytes, Memory Addresses & Endianness",
    },
    shortTitle: {
      bn: "বাইট ও অ্যাড্রেস",
      en: "Bytes & Addresses",
    },
    summary: {
      bn: "কম্পিউটার মেমোরিকে একটি বিশাল নম্বরওয়ালা অ্যারে হিসেবে ভাবো — প্রতিটা বাক্স ১ বাইট, আর ভ্যারিয়েবলের প্রথম ঠিকানাটাই হলো তার Address।",
      en: "Think of RAM as a giant numbered array where every slot holds 1 byte, and a variable's starting slot is its memory address.",
    },
    readMinutes: 6,
    difficulty: "Beginner",
    prerequisites: [],
    whyItMatters: {
      bn: "নেটওয়ার্ক প্রটোকল (IPv4/TCP), ফাইল ফরম্যাট, ইমেজ প্রসেসিং, পয়েন্টার বা পারফরম্যান্স টিউনিং — সবকিছুতেই ডেটা শেষ পর্যন্ত বাইট আকারেই মেমোরিতে বসে থাকে। এটা পরিষ্কার হলে পুরো সিস্টেম ইঞ্জিনিয়ারিং অনেক সহজ মনে হয়।",
      en: "Network protocols (IPv4/TCP), binary file formats, image buffers, pointers, and performance tuning all reduce to bytes sitting at addresses. Once this clicks, everything above it feels logical.",
    },
    mentalModel: {
      heading: { bn: "মেমোরি হলো লম্বা একটা লকার রুম", en: "Memory Is a Giant Row of Lockers" },
      paragraphs: [
        {
          bn: "RAM-কে কল্পনা করো লাখ লাখ ছোট লকারের সারি হিসেবে। প্রতিটি লকারে ঠিক ১ বাইট (৮ বিট) ডেটা রাখা যায়, আর প্রতিটি লকারের গায়ে একটি ক্রমিক নম্বর লেখা থাকে (`0x1000`, `0x1001`, `0x1002`…)। এই নম্বরটিই Memory Address।",
          en: "Picture RAM as a massive hallway of tiny lockers. Every locker stores exactly 1 byte (8 bits) and has a unique number painted on its door (`0x1000`, `0x1001`, `0x1002`…). That number is its memory address.",
        },
        {
          bn: "একটি `char` লাগে ১টি লকার (১ বাইট), একটি `int` লাগে সাধারণত ৪টি পাশাপাশি লকার (৪ বাইট), আর ৬৪-বিট মেশিনে একটি পয়েন্টার লাগে ৮ বাইট। একাধিক বাইট কোন ক্রমে সাজানো হবে (সবচেয়ে ছোট বাইট আগে নাকি বড় বাইট আগে) — সেটাই হলো **Endianness**।",
          en: "A `char` takes 1 locker (1 byte), a 32-bit `int` takes 4 adjacent lockers (4 bytes), and a 64-bit pointer takes 8 bytes. Whether the least-significant or most-significant byte goes first is called **endianness**.",
        },
      ],
      analogy: {
        bn: "যেমন `0x12345678` সংখ্যাটিকে Little-Endian CPU (x86/ARM) সাজায় `78 56 34 12` ক্রমে, আর Big-Endian নেটওয়ার্ক প্রটোকল (Network Byte Order) সাজায় `12 34 56 78` ক্রমে!",
        en: "The 32-bit value `0x12345678` is stored as `78 56 34 12` on Little-Endian CPUs (x86/ARM), and as `12 34 56 78` in Big-Endian network byte order.",
      },
    },
    visualizerId: "byte-memory",
    visualizerIntro: {
      bn: "নিচের ডেটা টাইপ বাটনগুলোতে ক্লিক করো ও `Little-Endian` / `Big-Endian` টগল করে দেখো বাইটগুলো মেমোরি ঠিকানায় কীভাবে বসে।",
      en: "Click a data type below and toggle Little-Endian vs Big-Endian to watch how bytes land at consecutive addresses.",
    },
    codeExample: {
      title: {
        bn: "একটি ভ্যারিয়েবলের সাইজ ও মেমোরি অ্যাড্রেস দেখা",
        en: "Inspecting variable size and memory address",
      },
      description: {
        bn: "তিনটি ভাষায়ই একটি 32-bit integer ও একটি byte-এর সাইজ এবং অ্যাড্রেস প্রিন্ট করো।",
        en: "Print the byte size and address of a 32-bit integer and a single byte across all three languages.",
      },
      c: {
        code: `#include <stdio.h>
#include <stdint.h>

int main(void) {
    int32_t num = 0x12345678;
    unsigned char *bytes = (unsigned char *)&num;

    printf("sizeof(int32_t) = %zu bytes\\n", sizeof(num));
    printf("address of num  = %p\\n", (void *)&num);
    printf("raw bytes       = ");
    for (size_t i = 0; i < sizeof(num); i++) {
        printf("%02X ", bytes[i]);
    }
    printf("\\n");
    return 0;
}`,
        note: {
          bn: "C সরাসরি `(unsigned char *)&num` দিয়ে যেকোনো ভ্যারিয়েবলের ভেতরের কাঁচা বাইটগুলো পড়তে দেয় — কোনো বাধা ছাড়াই!",
          en: "C lets you reinterpret any variable's address as `unsigned char*` and inspect its raw bytes directly.",
        },
        runCmd: "gcc bytes.c -o bytes.exe && ./bytes.exe",
      },
      rust: {
        code: `use std::mem::size_of_val;

fn main() {
    let num: i32 = 0x12345678;
    let bytes = num.to_ne_bytes(); // native-endian bytes (safe!)

    println!("size of i32   = {} bytes", size_of_val(&num));
    println!("address       = {:p}", &num);
    print!("raw bytes     = ");
    for b in bytes {
        print!("{:02X} ", b);
    }
    println!();
}`,
        note: {
          bn: "Rust-এ unsafe ছাড়াই `to_ne_bytes()` / `to_be_bytes()` / `to_le_bytes()` দিয়ে স্পষ্ট ও নিরাপদভাবে বাইট ক্রম বের করা যায়।",
          en: "Rust gives you explicit, zero-cost, safe helpers (`to_ne_bytes`, `to_be_bytes`, `to_le_bytes`) without raw pointer casts.",
        },
        runCmd: "rustc bytes.rs -o bytes.exe && ./bytes.exe",
      },
      csharp: {
        code: `using System;
using System.Runtime.InteropServices;

int num = 0x12345678;
byte[] bytes = BitConverter.GetBytes(num);

Console.WriteLine($"sizeof(int) = {sizeof(int)} bytes");
Console.WriteLine($"IsLittleEndian = {BitConverter.IsLittleEndian}");
Console.Write("raw bytes   = ");
foreach (byte b in bytes)
{
    Console.Write($"{b:X2} ");
}
Console.WriteLine();
// Note: fixed/unsafe block allows printing raw address:
unsafe { Console.WriteLine($"address     = 0x{(nuint)(&num):X}"); }`,
        note: {
          bn: "C#-এ সাধারণ কোডে কাঁচা অ্যাড্রেস লুকানো থাকে (`BitConverter` নিরাপদ), তবে প্রয়োজন হলে `unsafe` ব্লকে `int*` ঠিক C-এর মতোই কাজ করে।",
          en: "C# hides raw addresses in safe code via `BitConverter`, while still allowing `unsafe` pointer inspection when needed.",
        },
        runCmd: "dotnet run  # (enable <AllowUnsafeBlocks>true</AllowUnsafeBlocks> for unsafe)",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "১ ঠিকানা = ১ বাইট", en: "1 Address = 1 Byte" },
        detail: {
          bn: "যেকোনো বড় ডেটার অ্যাড্রেস হলো তার প্রথম বাইটের ঠিকানা; বাকি বাইটগুলো তার পরের ক্রমিক ঠিকানায় থাকে।",
          en: "A multi-byte value's address is always the address of its first byte.",
        },
      },
      {
        title: { bn: "Endianness নেটওয়ার্ক ও বাইনারি ফাইলে গুরুত্বপূর্ণ", en: "Endianness Matters on the Wire" },
        detail: {
          bn: "বেশিরভাগ আধুনিক CPU Little-Endian, কিন্তু নেটওয়ার্ক প্রটোকল Big-Endian ব্যবহার করে — তাই পাঠানোর আগে রূপান্তর (conversion) করতে হয়।",
          en: "Most modern CPUs are little-endian, whereas network protocols use big-endian (network byte order).",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "Raw Byte Access", en: "Raw Byte Access" },
        c: { bn: "অবাধ (cast করলেই হয়), তবে UB ঝুঁকি আছে", en: "Unrestricted pointer casts, easy to cause UB" },
        rust: { bn: "`to_le_bytes` / `bytemuck` দিয়ে নিরাপদ", en: "Explicit & safe via byte conversion APIs" },
        csharp: { bn: "`Span<byte>` ও `BinaryPrimitives` নিরাপদ ও দ্রুত", en: "Safe & fast via `Span<byte>` and `BinaryPrimitives`" },
      },
    ],
    quiz: [
      {
        id: "q-bytes-1",
        question: {
          bn: "যদি `0x12345678` সংখ্যাটিকে Little-Endian মেশিনে `0x1000` ঠিকানা থেকে রাখা হয়, তবে `0x1000` ঠিকানায় কোন বাইটটি থাকবে?",
          en: "If `0x12345678` is stored starting at address `0x1000` on a Little-Endian machine, which byte sits at `0x1000`?",
        },
        options: [
          { bn: "`0x12`", en: "`0x12`" },
          { bn: "`0x78`", en: "`0x78`" },
          { bn: "`0x34`", en: "`0x34`" },
          { bn: "`0x56`", en: "`0x56`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Little-Endian-এ সবচেয়ে ছোট (least-significant) বাইটটি (`0x78`) প্রথম ঠিকানায় (`0x1000`) থাকে, আর `0x12` থাকে শেষ ঠিকানায় (`0x1003`)।",
          en: "Little-endian stores the least-significant byte (`0x78`) at the lowest address (`0x1000`).",
        },
      },
      {
        id: "q-bytes-2",
        question: {
          bn: "C স্ট্রাক্টে `uint8_t`, `uint16_t`, ও `uint32_t` ফিল্ড থাকলে অপ্রয়োজনীয় padding কমানোর সেরা ক্রম কোনটি?",
          en: "Which field declaration order minimizes compiler-inserted padding in a C struct containing `uint8_t`, `uint16_t`, and `uint32_t`?",
        },
        options: [
          { bn: "`uint8_t`, `uint32_t`, `uint16_t`", en: "`uint8_t`, `uint32_t`, `uint16_t`" },
          { bn: "`uint32_t`, `uint16_t`, `uint8_t` (বড় অ্যালাইনমেন্ট আগে)", en: "`uint32_t`, `uint16_t`, `uint8_t` (largest alignment first)" },
          { bn: "ক্রমে কোনো পার্থক্য নেই", en: "Field order never changes struct size in C" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "C ঘোষণা-ক্রম ধরে রাখে বলে বড় অ্যালাইনমেন্টের ফিল্ড আগে সাজালে ভেতরের গ্যাপ কমে `12` বাইট থেকে `8` বাইটে নেমে আসে।",
          en: "Because C preserves declaration order, sorting largest-to-smallest removes internal alignment gaps (12 bytes down to 8).",
        },
      },
    ],
    furtherReading: [
      {
        title: "Beej's Guide to C Programming",
        author: "Brian Hall",
        section: { bn: "Ch 5.1 (Memory & Variables, pp. 31–32 / PDF pp. 41–42) & Ch 9.6.1 (Struct Caveats, p. 63 / PDF p. 73)", en: "Ch 5.1 (Memory & Variables, pp. 31–32 / PDF pp. 41–42) & Ch 9.6.1 (Struct Caveats, p. 63 / PDF p. 73)" },
        isFree: true,
        url: "https://beej.us/guide/bgc/",
      },
      {
        title: "Beej's Guide to C Programming",
        author: "Brian Hall",
        section: { bn: "Ch 14.5.1 — Hexadecimal and Octal (p. 96 / PDF p. 106)", en: "Ch 14.5.1 — Hexadecimal and Octal (p. 96 / PDF p. 106)" },
        isFree: true,
        url: "https://beej.us/guide/bgc/",
      },
    ],
  },
  {
    slug: "pointers-and-references",
    stageId: 1,
    order: 2,
    title: {
      bn: "পয়েন্টার, Borrow ও `ref` (`swap` উদাহরণ)",
      en: "Pointers, Borrows & `ref` (`swap` Walkthrough)",
    },
    shortTitle: {
      bn: "পয়েন্টার ও রেফারেন্স",
      en: "Pointers & Refs",
    },
    summary: {
      bn: "কেন সাধারণ ফাংশন কল কপি তৈরি করে, আর কীভাবে ঠিকানা পাঠিয়ে (`C` pointer, `Rust` `&mut`, `C#` `ref`) আসল ভ্যারিয়েবল বদলানো হয়।",
      en: "Why plain function calls pass copies, and how passing an address lets `C`, `Rust`, and `C#` mutate the caller's variables.",
    },
    readMinutes: 8,
    difficulty: "Beginner",
    prerequisites: ["bytes-and-addresses"],
    whyItMatters: {
      bn: "বড় স্ট্রাকচার কপি করলে মেমোরি ও CPU নষ্ট হয়, আর ডেটা শেয়ার বা মিউটেট করার সময় ভুল হলে ভয়াবহ বাগ তৈরি হয়। Pointer/Reference না বুঝলে কোনো ডেটা স্ট্রাকচার বা API-এর আসল আচরণ বোঝা যায় না।",
      en: "Copying large structs wastes CPU and RAM, while uncontrolled mutation causes subtle bugs. Understanding indirection unlocks linked structures, slices, spans, and zero-copy APIs.",
    },
    mentalModel: {
      heading: { bn: "বাসার ছবি পাঠানো বনাম বাসার ঠিকানা পাঠানো", en: "Sending a Photocopy vs Sending the Street Address" },
      paragraphs: [
        {
          bn: "**Pass by Value** মানে ফটোকপি পাঠানো — ফাংশন ভেতরে ছবিতে দাগ কাটলেও আসল বাসার কিছুই বদলায় না। **Pass by Pointer / Reference** মানে ঠিকানা পাঠানো — ফাংশন সেই ঠিকানায় গিয়ে আসল দেয়ালের রঙ বদলে দেয়!",
          en: "**Pass by value** hands over a photocopy — edits never touch the original. **Pass by pointer / reference** hands over the street address — edits mutate the original variable in place.",
        },
        {
          bn: "`C`-তে এই ঠিকানাটি আনচেকড (`int*`), `Rust`-এ কম্পাইলার নিশ্চিত করে যে একসাথে কেবল ১টি mutable borrow (`&mut i32`) থাকবে, আর `C#`-এ value type-এর জন্য `ref int` ও `class`-এর জন্য নিরাপদ managed reference ব্যবহার হয়।",
          en: "In `C`, the address is unchecked (`int*`). In `Rust`, the borrow checker enforces a single exclusive `&mut i32`. In `C#`, `ref int` safely aliases value types while classes already pass object references.",
        },
      ],
      analogy: {
        bn: "একই গুগল ডকে ২ জন একসাথে এডিট না করে যদি Rust-এর মতো 'একবারে ১ জন রাইটার অথবা অনেকজন রিডার' নিয়ম মানা হয় — তবে কোনো কনফ্লিক্টই হতে পারে না!",
        en: "Rust's borrowing rule is like a Google Doc lock: either many readers can view at once, OR exactly one writer can edit — never both simultaneously.",
      },
    },
    visualizerId: "pointer-swap",
    visualizerIntro: {
      bn: "`By Value (Copy)` বনাম `By Pointer / Ref` টগল করে `Step` বাটনে ক্লিক করো এবং দেখো `swap(a, b)` কেন কেবল ঠিকানা পাঠালেই কাজ করে।",
      en: "Toggle between By Value (Copy) and By Pointer/Ref, then step through `swap(a, b)` to see how arrows modify the real memory slots.",
    },
    codeExample: {
      title: {
        bn: "`swap(a, b)` — তিনটি ভাষায়ই",
        en: "`swap(a, b)` in all three languages",
      },
      description: {
        bn: "ঠিক একই প্রবলেম: `a = 5, b = 9` মান দুটিকে একটি ফাংশনের মাধ্যমে অদল-বদল করো।",
        en: "Exact same task: swap `a = 5` and `b = 9` inside a helper function across `C`, `Rust`, and `C#`.",
      },
      c: {
        code: `#include <stdio.h>

void swap(int *a, int *b) {
    int temp = *a;  // read the value at address a
    *a = *b;        // write b's value into address a
    *b = temp;      // write temp into address b
}

int main(void) {
    int a = 5, b = 9;
    swap(&a, &b);   // pass memory addresses
    printf("a = %d, b = %d\\n", a, b);
    return 0;
}`,
        note: {
          bn: "সতর্কতা: কেউ যদি ভুল করে `swap(NULL, &b)` কল করে তবে C সাথে সাথে ক্র্যাশ (Segmentation Fault) করবে — NULL চেক না থাকলে কোনো রক্ষা নেই!",
          en: "Watch out: passing `NULL` to `swap` causes an instant crash (segfault) unless you guard against it manually.",
        },
        runCmd: "gcc swap.c -o swap.exe && ./swap.exe",
      },
      rust: {
        code: `fn swap(a: &mut i32, b: &mut i32) {
    let temp = *a;
    *a = *b;
    *b = temp;
}

fn main() {
    let mut a = 5;
    let mut b = 9;
    swap(&mut a, &mut b);
    // Note: swap(&mut a, &mut a) won't even compile!
    println!("a = {}, b = {}", a, b);
}`,
        note: {
          bn: "মজার জিনিস: `Rust`-এ `&mut` কখনোই `null` হতে পারে না এবং একই ভ্যারিয়েবল দুবার `&mut a, &mut a` হিসেবে পাস করা কম্পাইল টাইমেই নিষিদ্ধ (aliasing safety)!",
          en: "In Rust, `&mut` can never be null, and passing `(&mut a, &mut a)` is rejected at compile time — eliminating aliasing bugs.",
        },
        runCmd: "rustc swap.rs -o swap.exe && ./swap.exe",
      },
      csharp: {
        code: `using System;

static void Swap(ref int a, ref int b)
{
    int temp = a;
    a = b;
    b = temp;
}

int a = 5, b = 9;
Swap(ref a, ref b); // explicit 'ref' required at call site!
Console.WriteLine($"a = {a}, b = {b}");`,
        note: {
          bn: "C#-এর দারুণ ডিজাইন: কল করার সময়ও `ref` লেখা বাধ্যতামূলক, তাই কোড পড়েই বোঝা যায় ফাংশনটি তোমার ভ্যারিয়েবল পরিবর্তন করতে পারে।",
          en: "C# requires `ref` at the call site too, making mutation explicit to every reader of the code.",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "Aliasing বাগ মানে কী?", en: "What Is an Aliasing Bug?" },
        detail: {
          bn: "দুটি পয়েন্টার যদি একই ঠিকানায় পয়েন্ট করে, তবে একটির পরিবর্তন অন্যটিকে অপ্রত্যাশিতভাবে ভেঙে দিতে পারে। Rust-এর borrow checker এটিকে গোড়াতেই আটকে দেয়।",
          en: "Two pointers targeting the same memory can surprise each other during mutation. Rust prevents mutable aliasing at compile time.",
        },
      },
      {
        title: { bn: "C# Value vs Reference", en: "C# Value vs Reference Types" },
        detail: {
          bn: "`int`, `struct` হলো value type (কপি হয়, `ref` দিলে alias হয়); আর `class`, array, `string` হলো reference type (হিপে থাকে)।",
          en: "`int`/`struct` copy by value unless marked `ref`; `class`/arrays/strings are reference types living on the managed heap.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "Null / Invalid Reference", en: "Null / Invalid Reference" },
        c: { bn: "`NULL` বা garbage pointer হতে পারে", en: "Can be NULL or dangling" },
        rust: { bn: "`&T` / `&mut T` কখনো null হয় না", en: "`&T` / `&mut T` are guaranteed non-null & valid" },
        csharp: { bn: "`ref` non-null; `class` ref null হতে পারে (`nullable` check)", en: "`ref` cannot be null; class refs use nullable annotations" },
      },
    ],
    quiz: [
      {
        id: "q-ptr-1",
        question: {
          bn: "Rust-এ `swap(&mut a, &mut a)` কল করতে চাইলে কী হবে?",
          en: "What happens if you try to call `swap(&mut a, &mut a)` in Rust?",
        },
        options: [
          { bn: "`a`-এর মান `0` হয়ে যাবে", en: "`a` becomes `0`" },
          { bn: "কম্পাইল এরর — একসাথে দুটি mutable borrow নিষিদ্ধ", en: "Compile error — two simultaneous mutable borrows are forbidden" },
          { bn: "রানটাইমে Segmentation Fault হবে", en: "Runtime segmentation fault" },
          { bn: "স্বাভাবিকভাবে রান করে `a` অপরিবর্তিত থাকবে", en: "Runs normally and leaves `a` unchanged" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Rust-এর মূল নিয়ম: কোনো ডেটার ওপর একসাথে কেবল ১টি `&mut` থাকতে পারে। তাই একই `a` দুবার `&mut` হিসেবে পাঠাতে গেলে কম্পাইলার সাথে সাথে থামিয়ে দেয়।",
          en: "Rust forbids two live mutable references to the same value at once, catching aliasing issues before the program ever runs.",
        },
      },
      {
        id: "q-ptr-2",
        question: {
          bn: "C#-এ `Swap(ref a, ref b)` কল করার সময় কল-সাইটেও `ref` লেখা বাধ্যতামূলক কেন?",
          en: "Why does C# require writing `ref` at the call site too in `Swap(ref a, ref b)`?",
        },
        options: [
          { bn: "যাতে কোড পড়েই বোঝা যায় ফাংশনটি কলারের ভ্যারিয়েবল পরিবর্তন করতে পারে", en: "So readers immediately see the callee may mutate the caller's variable" },
          { bn: "কারণ `ref` ভ্যারিয়েবলকে Heap-এ কপি করে", en: "Because `ref` copies the variable onto the Heap" },
          { bn: "শুধু `unsafe` ব্লকে কাজ করার জন্য", en: "So it only works inside `unsafe` blocks" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "C# স্পষ্ট মিউটেশন পছন্দ করে; কল-সাইটে `ref` থাকায় কোনো অপ্রত্যাশিত pass-by-reference সাইড-ইফেক্ট লুকিয়ে থাকতে পারে না।",
          en: "Requiring `ref` at both declaration and call site makes in-place mutation explicit and easy to audit.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Beej's Guide to C Programming",
        author: "Brian Hall",
        section: { bn: "Ch 5 — Pointers—Cower In Fear! (pp. 31–38 / PDF pp. 41–48: §5.3 Deref, §5.4 Passing, §5.5 NULL)", en: "Ch 5 — Pointers—Cower In Fear! (pp. 31–38 / PDF pp. 41–48: §5.3 Deref, §5.4 Passing, §5.5 NULL)" },
        isFree: true,
        url: "https://beej.us/guide/bgc/",
      },
      {
        title: "The Rust Programming Language",
        author: "Klabnik, Nichols & Krycho",
        section: { bn: "Ch 4.2 — References and Borrowing", en: "Ch 4.2 — References and Borrowing" },
        isFree: true,
        url: "https://doc.rust-lang.org/book/",
      },
    ],
  },
  {
    slug: "stack-vs-heap",
    stageId: 1,
    order: 3,
    title: {
      bn: "প্রসেস মেমোরি লেআউট, Stack বনাম Heap",
      en: "Process Memory Layout, Stack vs Heap",
    },
    shortTitle: {
      bn: "Stack vs Heap",
      en: "Stack vs Heap",
    },
    summary: {
      bn: "একটি প্রোগ্রাম RAM-এ ৫টি সেগমেন্টে বসে (`Text`, `Data`, `BSS`, `Heap`, `Stack`) — এবং `malloc`/`free`, `Box<T>` ও C# GC কীভাবে কাজ করে।",
      en: "How a running process lays out `Text`, `Data`, `BSS`, `Heap`, and `Stack`, plus how `malloc`/`free`, `Box<T>`, and C# GC differ.",
    },
    readMinutes: 9,
    difficulty: "Beginner",
    prerequisites: ["pointers-and-references"],
    whyItMatters: {
      bn: "কেন Stack Allocation সুপার-ফাস্ট আর Heap ধীর, কেন `StackOverflowException` হয়, আর কেন সার্ভারে Memory Leak বা GC pause ঘটে — সব প্রশ্নের উত্তর এই একটি ছবিতেই লুকানো আছে।",
      en: "This single diagram explains why stack allocation is blazingly fast, why `StackOverflowException` happens, and why servers hit leaks or GC pauses.",
    },
    mentalModel: {
      heading: { bn: "প্লেটের স্তূপ (Stack) বনাম গুদামঘর (Heap)", en: "A Stack of Plates vs a Storage Warehouse" },
      paragraphs: [
        {
          bn: "**Stack** হলো থালার স্তূপের মতো — ফাংশন কল হলেই ওপরে নতুন একটি **Stack Frame** বসে, আর ফাংশন শেষ হলেই এক ধাক্কায় মুছে যায় (একটি CPU pointer সরানো মাত্র, O(1))! তাই লোকাল ভ্যারিয়েবল ও রিটার্ন অ্যাড্রেস এখানে থাকে।",
          en: "**Stack** behaves like a stack of plates: entering a function pushes a frame, returning pops it instantly by bumping one CPU register. Fast, deterministic, and strictly LIFO.",
        },
        {
          bn: "**Heap** হলো বড় গুদামের মতো — যখন রানটাইমে সাইজ জানা নেই বা ফাংশন শেষের পরও ডেটা বাঁচিয়ে রাখা দরকার, তখন আমরা এখান থেকে জায়গা ভাড়া নিই (`malloc`, `Box::new`, `new`)। `malloc()` নিজে কোনো System Call নয়, এটি একটি Library Call যা ভেতরে OS থেকে বড় চাঙ্ক (`sbrk`/`mmap`) নিয়ে ভাগ করে দেয়।",
          en: "**Heap** is a managed warehouse for dynamic or long-lived data. Note that `malloc()` and `free()` are library calls (not direct syscalls) backed by OS primitives like `brk`/`sbrk` or `mmap`.",
        },
      ],
      analogy: {
        bn: "ফাংশনের ভেতর `int *p = malloc(100);` লিখলে `p` (৮ বাইটের ঠিকানা) থাকে Stack-এ, আর ১০০ বাইটের আসল জায়গা থাকে Heap-এ!",
        en: "Writing `int *p = malloc(100);` creates an 8-byte pointer on the Stack pointing to a 100-byte block living on the Heap.",
      },
    },
    visualizerId: "stack-heap",
    visualizerIntro: {
      bn: "নিচের স্টেপগুলো চালিয়ে দেখো কীভাবে `main()` → `compute()` কল হলে Stack ফ্রেম নামে (downward) আর `malloc` করলে Heap বাড়ে (upward)!",
      en: "Step through the execution trace to watch Stack frames grow downward while Heap allocations grow upward inside the same process.",
    },
    codeExample: {
      title: {
        bn: "Heap-এ ডায়নামিক অ্যারে / ভ্যালু তৈরি ও পরিষ্কার",
        en: "Allocating and freeing heap memory",
      },
      description: {
        bn: "একটি সংখ্যার জায়গা Heap-এ নিয়ে `42` বসাও এবং দেখো কে কখন সেটা পরিষ্কার (`free`) করে।",
        en: "Allocate an integer on the heap, store `42`, and observe who frees it and when.",
      },
      c: {
        code: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int local_on_stack = 10;              // Stack
    int *on_heap = malloc(sizeof(int));   // Heap (manual!)
    if (!on_heap) return 1;               // always check NULL

    *on_heap = 42;
    printf("stack=%d, heap=%d\\n", local_on_stack, *on_heap);

    free(on_heap);  // omit this and you get a memory leak
    on_heap = NULL; // good habit to avoid dangling pointers
    return 0;
}`,
        note: {
          bn: "মনে রেখো: `free()` না করলে লং-রানিং সার্ভারে RAM বাড়তেই থাকবে (leak)। `free(p)`-এর পর `p = NULL` করলে দুর্ঘটনাবশত ব্যবহার সহজে ধরা পড়ে।",
          en: "Forgetting `free()` leaks memory in long-running services; setting `on_heap = NULL` afterward helps prevent accidental reuse.",
        },
        runCmd: "gcc heap.c -o heap.exe && ./heap.exe",
      },
      rust: {
        code: `fn main() {
    let local_on_stack = 10;    // Stack
    let on_heap = Box::new(42); // Heap (owned by on_heap)

    println!("stack={}, heap={}", local_on_stack, *on_heap);
} // <- scope ends! Compiler automatically inserts drop/free here`,
        note: {
          bn: "Rust-এ `Box::new(42)` ঠিক C-এর `malloc`-এর মতোই Heap-এ জায়গা নেয়, কিন্তু scope শেষ হলে কম্পাইলার নিজেই `free` বসিয়ে দেয় (RAII) — GC ছাড়াই!",
          en: "`Box::new(42)` allocates on the heap just like `malloc`, and Rust deterministically inserts the `free` call when `on_heap` leaves scope.",
        },
        runCmd: "rustc heap.rs -o heap.exe && ./heap.exe",
      },
      csharp: {
        code: `using System;

struct Point { public int X, Y; } // value type -> Stack/inline
class BoxedNum { public int Value; } // ref type -> Managed Heap

int local = 10;                       // Stack
var p = new Point { X = 1, Y = 2 };   // Stack
var obj = new BoxedNum { Value = 42 };// Managed Heap (GC owns it)

Console.WriteLine($"stack={local}, struct=({p.X},{p.Y}), heap={obj.Value}");
// Once obj is unreachable, the .NET GC reclaims it automatically.`,
        note: {
          bn: "C#-এ প্রফেশনাল টিপস: অহেতুক ছোট ছোট `class` বানালে Heap-এ চাপ ও GC pause বাড়ে; `struct` বা `Span<T>` ব্যবহার করলে হট পাথে পারফরম্যান্স বাড়ে!",
          en: "Production C# tip: excessive small `class` allocations create GC pressure; `struct` and `Span<T>` keep hot paths off the managed heap.",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "Text, Data, BSS", en: "Static Segments" },
        detail: {
          bn: "`Text` read-only মেশিন কোড রাখে (শেয়ার করা যায়), `Data` initialized global, আর `BSS` uninitialized global (OS শূন্য করে দেয়)।",
          en: "`Text` holds read-only instructions, `Data` initialized globals, and `BSS` zero-initialized globals.",
        },
      },
      {
        title: { bn: "`malloc` ≠ System Call", en: "`malloc` Is a Library Call" },
        detail: {
          bn: "প্রতিবার `malloc` করলে OS কার্নেলে যাওয়া লাগে না — অ্যালোকেটর (`glibc`, `jemalloc`, `TCMalloc`) ইউজারস্পেসেই ফ্রি ব্লক ম্যানেজ করে।",
          en: "User-space allocators (`glibc`, `jemalloc`, `TCMalloc`) pool OS memory so most `malloc`/`free` calls avoid syscall overhead.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "Heap Cleanup", en: "Heap Cleanup" },
        c: { bn: "ম্যানুয়াল `free()`", en: "Manual `free()`" },
        rust: { bn: "Deterministic `Drop` (scope শেষে)", en: "Deterministic `Drop` at scope exit" },
        csharp: { bn: "Non-deterministic Tracing GC (+ `IDisposable`)", en: "Tracing GC (+ `IDisposable` for OS handles)" },
      },
      {
        label: { bn: "Allocation Cost", en: "Allocation Cost" },
        c: { bn: "অ্যালোকেটর কল (`jemalloc` দ্রুত)", en: "Allocator lookup (fast with arenas)" },
        rust: { bn: "C-এর সমান (zero overhead wrapper)", en: "Same as C (no GC overhead)" },
        csharp: { bn: "Bump-pointer alloc খুব দ্রুত, তবে পরে GC খরচ আছে", en: "Very fast Gen0 bump alloc, paid later during GC" },
      },
    ],
    quiz: [
      {
        id: "q-sh-1",
        question: {
          bn: "একটি ফাংশনের ভেতরে `int *ptr = malloc(sizeof(int));` লিখলে `ptr` নিজে কোথায় থাকে, আর `malloc` করা ৪ বাইট কোথায় থাকে?",
          en: "Inside a function, `int *ptr = malloc(sizeof(int));` puts `ptr` itself where, and the allocated 4 bytes where?",
        },
        options: [
          { bn: "দুটোই Heap-এ", en: "Both on the Heap" },
          { bn: "`ptr` থাকে Stack-এ, ৪ বাইট থাকে Heap-এ", en: "`ptr` on the Stack, the 4 bytes on the Heap" },
          { bn: "দুটোই Stack-এ", en: "Both on the Stack" },
          { bn: "`ptr` থাকে BSS-এ, ৪ বাইট থাকে Text-এ", en: "`ptr` in BSS, the 4 bytes in Text" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "লোকাল পয়েন্টার ভ্যারিয়েবল `ptr` থাকে Stack ফ্রেমে, কিন্তু এটি যে ঠিকানা ধরে রেখেছে (৪ বাইটের ব্লক) সেটি `malloc`-এর মাধ্যমে Heap থেকে নেওয়া।",
          en: "The local pointer variable lives on the stack frame, holding the address of the 4-byte block allocated on the heap.",
        },
      },
      {
        id: "q-sh-2",
        question: {
          bn: "OSTEP Ch. 14.5 অনুযায়ী `malloc()` ও `free()` কি সরাসরি OS system call?",
          en: "According to OSTEP Ch. 14.5, are `malloc()` and `free()` direct OS system calls?",
        },
        options: [
          { bn: "হ্যাঁ, প্রতি কলেই কার্নেল মোডে সুইচ করে", en: "Yes, every call traps into kernel mode" },
          { bn: "না — এগুলো ইউজারস্পেস library call, যা প্রয়োজনে নিচে `brk`/`sbrk` বা `mmap` system call ব্যবহার করে", en: "No — they are userspace library calls backed underneath by `brk`/`sbrk` or `mmap` syscalls" },
          { bn: "শুধু `free()` system call", en: "Only `free()` is a system call" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "ইউজারস্পেস অ্যালোকেটর OS থেকে বড় মেমোরি এনে ভেতরে ভাগ করে দেয়, ফলে প্রতিটি ছোট অ্যালোকেশনে ব্যয়বহুল syscall লাগে না (OSTEP Ch. 14.5, p. 8)।",
          en: "Allocators request large arenas via `brk`/`sbrk`/`mmap` and carve small blocks in userspace to avoid per-call syscall overhead.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Beej's Guide to C Programming",
        author: "Brian Hall",
        section: { bn: "Ch 12 — Manual Memory Allocation (pp. 78–84 / PDF pp. 88–94: `malloc`, `calloc`, `realloc`, `free`)", en: "Ch 12 — Manual Memory Allocation (pp. 78–84 / PDF pp. 88–94: `malloc`, `calloc`, `realloc`, `free`)" },
        isFree: true,
        url: "https://beej.us/guide/bgc/",
      },
      {
        title: "Operating Systems: Three Easy Pieces (OSTEP)",
        author: "Arpaci-Dusseau",
        section: { bn: "Ch 14 — Interlude: Memory API (`14_vm-api.pdf`, pp. 1–12)", en: "Ch 14 — Interlude: Memory API (`14_vm-api.pdf`, pp. 1–12)" },
        isFree: true,
        url: "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-api.pdf",
      },
    ],
  },
  {
    slug: "memory-safety-models",
    stageId: 1,
    order: 4,
    title: {
      bn: "মেমোরি সেফটি: C বনাম C# GC বনাম Rust",
      en: "Memory Safety: C vs C# GC vs Rust",
    },
    shortTitle: {
      bn: "মেমোরি সেফটি (3 মডেল)",
      en: "Memory Safety Models",
    },
    summary: {
      bn: "Dangling Pointer, Use-After-Free ও Double Free কীভাবে ঘটে — এবং একই সিনারিও C, C# ও Rust কীভাবে একদম আলাদাভাবে হ্যান্ডেল করে।",
      en: "Watch the exact same dangling-reference scenario crash in C, stay alive via GC in C#, and fail cleanly at compile time in Rust.",
    },
    readMinutes: 10,
    difficulty: "Intermediate",
    prerequisites: ["stack-vs-heap"],
    whyItMatters: {
      bn: "আধুনিক সিকিউরিটি ভালনারেবিলিটির প্রায় ৭০% (Microsoft, Google, Chrome ডেটা অনুযায়ী) আসে মেমোরি সেফটি বাগ থেকে! এই লেসনটা বুঝলেই বুঝবে কেন সারা বিশ্ব Rust নিয়ে এত কথা বলছে।",
      en: "Major industry studies attribute ~70% of severe systems security bugs to memory-safety errors. Understanding these three models is essential for modern engineering.",
    },
    mentalModel: {
      heading: { bn: "তিনটি আলাদা দর্শন (Manual vs Collector vs Compiler)", en: "Three Philosophies: Manual, Runtime GC, Compile-Time Proof" },
      paragraphs: [
        {
          bn: "**C** বিশ্বাস করে: *'প্রোগ্রামার সব জানে'* — তাই কোনো পাহারা নেই; `free`-র পর পয়েন্টার ধরে রাখলে (Dangling Pointer / Use-After-Free) অজানা ডেটা পড়বে বা হ্যাকাররা সুবিধা নেবে।",
          en: "**C** trusts the programmer completely: no runtime checks, so reading freed memory (use-after-free) yields silent corruption or exploitable vulnerabilities.",
        },
        {
          bn: "**C# / Java / Go** বিশ্বাস করে: *'একজন ক্লিনার (GC) রাখো'* — যতক্ষণ কোনো ভ্যারিয়েবল অবজেক্টকে ধরে আছে, GC ওটাকে মুছবেই না! নিরাপদ, কিন্তু বাড়তি মেমোরি ও মাঝে মাঝে GC pause-এর মূল্য দিতে হয়।",
          en: "**C# / Java / Go** rely on a runtime garbage collector: as long as a reference exists, the object stays alive. Safe, at the cost of extra RAM and occasional GC pauses.",
        },
        {
          bn: "**Rust** বিশ্বাস করে: *'কম্পাইলারকে দিয়ে প্রমাণ করিয়ে নাও'* — **Ownership + Borrowing + Lifetimes** নিয়মে কোনো ডেটা মুছে যাওয়ার পর কেউ আর তার রেফারেন্স ধরে রাখতেই পারবে না; তাই GC ছাড়াই জিরো-কস্ট সেফটি!",
          en: "**Rust** proves lifetime validity at compile time through Ownership & Borrowing: no reference can outlive its owner, achieving memory safety with zero GC overhead.",
        },
      ],
      analogy: {
        bn: "C = হেলমেট ছাড়া মোটরসাইকেল; C# = অটো-পাইলট গাড়ি (একটু ভারী); Rust = এমন একটি ট্র্যাক যেখানে ভুল দিকে যাওয়ার রাস্তাই কম্পাইলার বন্ধ করে দেয়!",
        en: "C = manual high-speed machine with no guardrails; C# = smart self-cleaning runtime; Rust = static proof that eliminates whole bug classes before launch.",
      },
    },
    visualizerId: "safety-compare",
    visualizerIntro: {
      bn: "একই ৩-ধাপের সিনারিও চালাও (*একটি মেমোরি ব্লক তৈরি → পয়েন্টার/রেফ রাখা → মূল মালিক শেষ হওয়ার পর পড়া*) এবং দেখো ৩টি লেনে কী ঘটে!",
      en: "Play the 3-step scenario (*allocate → keep a reference → read after original owner ends*) side-by-side across C, C#, and Rust.",
    },
    codeExample: {
      title: {
        bn: "মৃত ভ্যারিয়েবলের রেফারেন্স ফেরত দেওয়ার চেষ্টা",
        en: "Attempting to return a dangling reference",
      },
      description: {
        bn: "একটি ফাংশনের লোকাল ডেটার ঠিকানা বাইরে ফেরত পাঠালে প্রতিটি ভাষা কী বলে দেখো।",
        en: "Compare how all three languages react when a function tries to expose a reference to a dead local value.",
      },
      c: {
        code: `#include <stdio.h>

int *dangerous_dangling(void) {
    int local = 99;     // Stack frame!
    return &local;      // BUG: local is destroyed as soon as the function returns!
}

int main(void) {
    int *p = dangerous_dangling();
    // Reading *p = Undefined Behavior (crash or garbage value!)
    printf("garbage or crash: %d\\n", *p);
    return 0;
}`,
        note: {
          bn: "এটিই কুখ্যাত **Dangling Pointer**! আধুনিক `gcc -Wall` ওয়ার্নিং দেবে, কিন্তু প্রোগ্রাম তবুও ভুল আচরণ করতে পারে।",
          en: "Classic dangling pointer: `local` disappears when the frame pops, leaving `p` pointing at invalid stack memory.",
        },
        runCmd: "gcc -Wall -fsanitize=address dangling.c -o d.exe && ./d.exe",
      },
      rust: {
        code: `// This code will not even compile! (Compile-time protection)
fn safe_rejected<'a>() -> &'a i32 {
    let local = 99;
    &local // ERROR[E0515]: cannot return reference to local variable
}

// Correct way: return the value with ownership:
fn safe_owned() -> i32 {
    let local = 99;
    local // moved out safely!
}

fn main() {
    println!("{}", safe_owned());
}`,
        note: {
          bn: "এটাই Rust-এর জাদু: প্রোডাকশনে ক্র্যাশ করার আগেই কম্পাইলার `E0515` এরর দিয়ে ঠিক সমাধানটা বলে দেয়!",
          en: "Rust catches `E0515` at compile time — forcing you to return an owned value (`i32` or `Box<i32>`) instead of a dangling reference.",
        },
        runCmd: "rustc safe_owned.rs -o s.exe && ./s.exe",
      },
      csharp: {
        code: `using System;

class Holder { public int Value; }

// ref return (stack local) -> COMPILER ERROR (CS8168)!
// ref int Bad() { int local = 99; return ref local; }

// For a class, the GC keeps the object alive on the Heap:
Holder SafeObject()
{
    var h = new Holder { Value = 99 };
    return h; // reference safe — GC keeps it alive!
}

var result = SafeObject();
Console.WriteLine($"safe via GC: {result.Value}");`,
        note: {
          bn: "C# দুই দুনিয়ার মাঝখানে দারুণ সেফটি দেয়: stack `ref` বাইরে বের করতে দেয় না (`CS8168`), আর `class` অবজেক্ট হলে GC বাঁচিয়ে রাখে।",
          en: "C# rejects escaping stack `ref`s at compile time while safely keeping `class` instances alive on the managed heap.",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "Use-After-Free & Double Free", en: "Use-After-Free & Double Free" },
        detail: {
          bn: "C/C++-এ ASan (`-fsanitize=address`) এবং Valgrind রানটাইমে এই বাগ ধরতে সাহায্য করে; Rust কম্পাইল টাইমেই বন্ধ করে।",
          en: "In C/C++, AddressSanitizer (`-fsanitize=address`) detects UAF/double-free at test time; Rust prevents them statically.",
        },
      },
      {
        title: { bn: "Ownership ≠ সবকিছুই Rust", en: "Pick the Right Tool" },
        detail: {
          bn: "বিজনেস অ্যাপ/ওয়েব API-তে C# GC অসাধারণ প্রোডাক্টিভিটি দেয়; হাই-পারফরম্যান্স ও লো-লেভেল সিস্টেমে Rust এবং পুরনো OS/embedded ইকোসিস্টেমে C অপরিহার্য।",
          en: "C# shines for rapid enterprise backends; Rust excels for safe high-performance systems; C dominates legacy OS & embedded foundations.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "Dangling Pointer", en: "Dangling Pointer" },
        c: { bn: "সম্ভব (UB / Security Hole)", en: "Possible (UB / exploit risk)" },
        rust: { bn: "অসম্ভব (safe Rust-এ)", en: "Prevented at compile time (safe Rust)" },
        csharp: { bn: "অসম্ভব (safe code-এ)", en: "Prevented by compiler + GC" },
      },
      {
        label: { bn: "GC Pause / Latency", en: "GC Pause / Latency" },
        c: { bn: "নেই", en: "None" },
        rust: { bn: "নেই", en: "None" },
        csharp: { bn: "আছে (যদিও আধুনিক .NET GC খুব দ্রুত)", en: "Yes (though modern .NET GC is highly tuned)" },
      },
      {
        label: { bn: "Learning Curve", en: "Learning Curve" },
        c: { bn: "সিনট্যাক্স সহজ, সেফটি কঠিন", en: "Small syntax, hard discipline" },
        rust: { bn: "শুরুতে Borrow Checker চ্যালেঞ্জিং", en: "Steeper upfront borrow checker curve" },
        csharp: { bn: "সবচেয়ে সহজ ও প্রোডাক্টিভ", en: "Fastest developer velocity" },
      },
    ],
    quiz: [
      {
        id: "q-safe-1",
        question: {
          bn: "Rust-এর মূল সুবিধা কী — এটি কি Garbage Collector ছাড়াই মেমোরি সেফটি দেয়?",
          en: "How does Rust achieve memory safety without a garbage collector?",
        },
        options: [
          { bn: "সবকিছু শুধু Stack-এ রাখে, Heap ব্যবহার করে না", en: "It only uses the stack and bans the heap" },
          { bn: "কম্পাইল টাইমে Ownership, Borrowing ও Lifetimes চেক করে", en: "It checks ownership, borrowing, and lifetimes at compile time" },
          { bn: "লুকানো একটি ব্যাকগ্রাউন্ড GC চালায়", en: "It runs a hidden background GC" },
          { bn: "কোনো ভ্যারিয়েবল কখনোই `free` করে না", en: "It never frees memory" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Rust কম্পাইল করার সময়ই প্রমাণ করে নেয় প্রতিটি Heap ব্লকের ঠিক একজন owner আছে এবং কোনো রেফারেন্স owner-এর চেয়ে বেশি দিন বাঁচবে না — তাই GC ছাড়াই নিরাপদ!",
          en: "Rust statically proves every allocation has a clear owner and valid lifetimes, inserting deterministic `drop`/`free` calls with zero GC.",
        },
      },
      {
        id: "q-safe-2",
        question: {
          bn: "C প্রোগ্রামে `free(p)`-এর পর আবার `free(p)` কল করাকে কী বলে এবং কেন তা বিপজ্জনক?",
          en: "What is calling `free(p)` twice on the same non-NULL pointer called in C, and why is it dangerous?",
        },
        options: [
          { bn: "Double-Free — এটি হিপ অ্যালোকেটরের মেটাডেটা নষ্ট করে ক্র্যাশ বা এক্সপ্লয়েট ঘটাতে পারে", en: "Double-Free — it corrupts allocator metadata and can cause crashes or security exploits" },
          { bn: "Memory Leak — শুধু RAM বাড়ে", en: "Memory Leak — it only increases RAM usage" },
          { bn: "সম্পূর্ণ নিরাপদ no-op", en: "A completely safe no-op" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "OSTEP Ch. 14.4 ও Beej Ch. 12 অনুযায়ী double-free হলো Undefined Behavior; `free(p)`-এর পর `p = NULL;` করা ভালো অভ্যাস।",
          en: "Double-free corrupts free-list metadata (UB); setting `p = NULL` after `free(p)` prevents it.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Operating Systems: Three Easy Pieces (OSTEP)",
        author: "Arpaci-Dusseau",
        section: { bn: "Ch 14.4 — Common Memory Errors (`14_vm-api.pdf`, pp. 4–8)", en: "Ch 14.4 — Common Memory Errors (`14_vm-api.pdf`, pp. 4–8)" },
        isFree: true,
        url: "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-api.pdf",
      },
      {
        title: "Beej's Guide to C Programming",
        author: "Brian Hall",
        section: { bn: "Ch 12.1–12.2 — `malloc()`, `free()` & Error Checking (pp. 78–79 / PDF pp. 88–89)", en: "Ch 12.1–12.2 — `malloc()`, `free()` & Error Checking (pp. 78–79 / PDF pp. 88–89)" },
        isFree: true,
        url: "https://beej.us/guide/bgc/",
      },
      {
        title: "The Rust Programming Language",
        author: "Klabnik, Nichols & Krycho",
        section: { bn: "Ch 4 — Understanding Ownership", en: "Ch 4 — Understanding Ownership" },
        isFree: true,
        url: "https://doc.rust-lang.org/book/",
      },
    ],
  },
];
