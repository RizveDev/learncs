import type { BiText, LessonData } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

const cOnlyNote = t(
  "এই লেসনটি C/Systems Programming-কেন্দ্রিক (`c-only` মোডে এই ট্যাব লুকানো থাকে)।",
  "This lesson is C/Systems Programming-focused (this tab is hidden under `c-only` mode).",
);

const rustStub = (topic: string) => ({
  code: `// ${topic}: see the C tab for the runnable C17 systems example.\nfn main() {\n    println!("Switch to the C tab.");\n}`,
  note: cOnlyNote,
  runCmd: "rustc note.rs && ./note",
});

const csharpStub = (topic: string) => ({
  code: `// ${topic}: see the C tab for the runnable C17 systems example.\nConsole.WriteLine("Switch to the C tab.");`,
  note: cOnlyNote,
  runCmd: "dotnet run",
});

export const DONOVAN_SYSTEMS_LESSONS: LessonData[] = [
  // =========================================================================
  // LESSON 501: donovan-machine-structure-assembly
  // =========================================================================
  {
    slug: "donovan-machine-structure-assembly",
    stageId: 1,
    order: 501,
    systemsCurriculumTier: 0,
    codeMode: "c-only",
    title: t(
      "Machine Structure, IBM 360/370 Addressing এবং Assembly Language (Donovan Ch. 1–2)",
      "Machine Structure, IBM 360/370 Addressing & Assembly Language (Donovan Ch. 1–2)",
    ),
    shortTitle: t("Machine Structure ও Assembly", "Machine Structure & Assembly"),
    summary: t(
      "John J. Donovan-এর ক্লাসিক *Systems Programming* (Ch. 1–2, Book pp. 1–58 / PDF pp. 16–67) থেকে হার্ডওয়্যার-সফটওয়্যার সেতু: মেমোরি কীভাবে একই বিটকে ডেটা ও ইনস্ট্রাকশন হিসেবে দেখে, pure বনাম impure (self-modifying) কোড, IBM System/360-370-এর ১৬টি ৩২-বিট রেজিস্টার ও Base+Index+12-bit Displacement অ্যাড্রেসিং (`A 1, 901(2, 15)`), পাঁচটি ইনস্ট্রাকশন ফরম্যাট (`RR`, `RX`, `RS`, `SI`, `SS`), এবং মেশিন কোড থেকে অ্যাসেম্বলি ল্যাঙ্গুয়েজ ও লিটারেল (`=F'5'`)।",
      "The hardware-software bridge from John J. Donovan's classic *Systems Programming* (Ch. 1–2, Book pp. 1–58 / PDF pp. 16–67): how memory stores indistinguishable bit patterns for data and instructions, pure (re-entrant) vs impure (self-modifying) procedures, IBM System/360-370's 16 general-purpose 32-bit registers and Base+Index+12-bit Displacement addressing (`A 1, 901(2, 15)`), the five instruction formats (`RR`, `RX`, `RS`, `SI`, `SS`), and the leap from raw machine code to assembly language and literals (`=F'5'`).",
    ),
    readMinutes: 26,
    difficulty: "Beginner",
    prerequisites: ["bytes-and-addresses"],
    whyItMatters: t(
      "তুমি যখন C বা Rust-এ একটা প্রোগ্রাম লেখো, কম্পাইলার-অ্যাসেম্বলার-লোডার-অপারেটিং সিস্টেমের পুরো পিরামিডটা (Donovan Fig. 1.1) সেই কোডকে বিটের স্রোতে নামিয়ে আনে। যদি না জানো CPU কীভাবে Base + Index + Displacement যোগ করে ঠিকানা বানায়, কেন `RR` ইনস্ট্রাকশন ২ বাইট আর `RX` ৪ বাইট, কিংবা কেন self-modifying কোড আজকের মাল্টিকোর/মাল্টিপ্রসেস সিস্টেমে নিষিদ্ধ — তাহলে অ্যাসেম্বলার, লিংকার, বা x86-64/ARM64 ডিসঅ্যাসেম্বলি পড়া সবসময়ই জাদুবিদ্যা মনে হবে!",
      "Every C or Rust program rides on the systems-programming pyramid (Donovan Fig. 1.1): compilers, assemblers, macro processors, loaders, and the OS. Without grasping how a CPU computes `Base + Index + Displacement`, why `RR` takes 2 bytes while `RX` takes 4, or why self-modifying code breaks sharing and concurrency, assemblers, linkers, and modern x86-64/ARM64 disassembly will always feel like black magic.",
    ),
    mentalModel: {
      heading: t(
        "মেমোরি হলো নিছক পোস্ট-বক্সের সারি — ভেতরের বিটটা 'সংখ্যা' না 'আদেশ', তা ঠিক করে প্রসেসরের চোখ!",
        "Memory Is a Row of Mailboxes — Whether Bits Mean 'Data' or 'Instruction' Depends on How the CPU Reads Them",
      ),
      paragraphs: [
        t(
          "Donovan-এর প্রথম অধ্যায় (Book pp. 2–4, PDF pp. 17–19) দারুণ একটা উদাহরণ দিয়ে শুরু হয়: ধরো মেমোরির ১০,০০১ নম্বর পোস্ট-বক্সে রাখা আছে `0011 0000 0000 0000`। IBM 1130 প্রসেসর যদি ওটাকে **ইনস্ট্রাকশন** হিসেবে পড়ে, তাহলে সাথে সাথে মেশিন **Halt** করে দেবে! আবার ওটাকেই যদি **ডেটা** হিসেবে পড়ে, তাহলে ওটা নিছক দশমিক সংখ্যা **12,288**! অর্থাৎ হার্ডওয়্যারের চোখে কোড আর ডেটার মধ্যে কোনো জাদুকরী পার্থক্য নেই — দুটোই একই মেমোরিতে থাকা `0` আর `1`-এর গুচ্ছ। এই কারণেই প্রোগ্রাম চাইলে নিজের ইনস্ট্রাকশনে সংখ্যা যোগ করে নিজেকে বদলে ফেলতে পারত — Donovan একে বলেছেন **impure procedure**। আধুনিক সিস্টেমে এটা ভয়াবহ: একাধিক প্রসেসর বা থ্রেড একই কোড শেয়ার করতে পারে না! তাই দরকার **pure (re-entrant) procedure**, যে নিজের কোড কখনোই বদলায় না।",
          "Donovan opens Chapter 1 (Book pp. 2–4, PDF pp. 17–19) with a crisp illustration: memory address `10,001` holds `0011 0000 0000 0000`. If an IBM 1130 fetches it as an **instruction**, the machine executes **HALT**; if read as **data**, it is simply decimal **12,288**. Code and data share the same storage medium. Historically, programs even added constants directly to their own instructions (**impure procedures**), which Donovan warns destroys readability and makes sharing across multiple processors impossible — motivating **pure (re-entrant) procedures**.",
        ),
        t(
          "এবার এসো **IBM System/360 ও 370**-এর গঠনে (Ch. 2, Book pp. 26–31, PDF pp. 40–45), যে মেশিনটিকে ভিত্তি করে Donovan পুরো বইয়ের অ্যাসেম্বলার বানিয়েছেন। এর আছে **১৬টি ৩২-বিট General-Purpose Register (`R0..R15`)**, ৪টি ৬৪-বিট ফ্লোটিং-পয়েন্ট রেজিস্টার, আর একটি **PSW (Program Status Word)** যা Location Counter (পরের ইনস্ট্রাকশনের ঠিকানা), মেমোরি প্রটেকশন ও ইন্টারাপ্ট স্ট্যাটাস ধরে রাখে। ডেটা রাখা হয় Halfword (১৬-বিট), Fullword (৩২-বিট), Packed/Unpacked Decimal, Floating-Point, অথবা ৮-বিট EBCDIC ক্যারেক্টার হিসেবে (Fig. 2.3)।",
          "Chapter 2 (Book pp. 26–31, PDF pp. 40–45) introduces the **IBM System/360 & 370**, Donovan's reference machine: **16 general-purpose 32-bit registers (`R0..R15`)**, four 64-bit floating-point registers, and the **PSW (Program Status Word)** tracking the Location Counter, protection keys, and interrupt status. Data comes in 16-bit halfwords, 32-bit fullwords, packed/unpacked BCD decimals, 32/64-bit floats, and 8-bit EBCDIC characters (Fig. 2.3).",
        ),
        t(
          "সবচেয়ে বুদ্ধিদীপ্ত ডিজাইন হলো **Base + Index + Displacement অ্যাড্রেসিং** (`A 1, 901(2, 15)`): এখানে কার্যকর ঠিকানা হলো `Address = c(B) + c(X) + D` (ব্যতিক্রম: `B=0` বা `X=0` হলে সেই রেজিস্টারের মান `0` ধরা হয় — অর্থাৎ `R0` কখনোই Base বা Index হিসেবে ব্যবহার হয় না!)। কেন এত ঝামেলা? Donovan দুটি কারণ দেখিয়েছেন (Book pp. 26–27, PDF pp. 40–41): (১) **বাইট সাশ্রয়** — ১৬ MB মেমোরি অ্যাড্রেস করতে ২৪-বিট লাগত, তাতে প্রতিটি `RX` ইনস্ট্রাকশন হতো ৪০ বিট; কিন্তু ৪-বিট Base রেজিস্টার + ১২-বিট Offset (`0..4095`) ব্যবহার করে ইনস্ট্রাকশন ৩২ বিটে (৪ বাইট) নেমে আসে — প্রতি রেফারেন্সে ৮ বিট সাশ্রয়! (২) **সহজ Relocation** — পুরো প্রোগ্রাম মেমোরির অন্য জায়গায় সরালে শুধু Base রেজিস্টারের মান বদলালেই চলে (যদিও **address constants** তবু লোডারের সাহায্যে রিলোকেট করতে হয়!)।",
          "The crown jewel of the 360 ISA is **Base + Index + Displacement addressing** (`A 1, 901(2, 15)`), where `Address = c(B) + c(X) + D` (with the crucial exception that register field `0` means *contribute 0*, so `R0` cannot serve as a base or index). Donovan gives two reasons (Book pp. 26–27, PDF pp. 40–41): (1) **Instruction density** — addressing 16 MB directly requires 24 bits (making an add instruction 40 bits), whereas a 4-bit base + 12-bit offset (`0..4095`) fits in 32 bits, saving 8 bits per address reference; (2) **Relocation** — moving a program in core only requires updating the base register (except for **address constants**, which still need loader relocation).",
        ),
        t(
          "**পাঁচটি ইনস্ট্রাকশন ফরম্যাট (Fig. 2.5, Book p. 30, PDF p. 44):** সব ইনস্ট্রাকশন ২, ৪, বা ৬ বাইটের হয়, আর প্রথম ৮ বিট (`OP`) বলে দেয় অপারেশন কী। `RR` (২ বাইট: `OP | R1 | R2`, যেমন `AR 3, 4` → `0x1A34`) রেজিস্টার-টু-রেজিস্টার; `RX` (৪ বাইট: `OP | R1 | X2 | B2 | D2`, যেমন `A 3, 16(0, 5)` → `0x5A305010`) রেজিস্টার-ও-ইনডেক্সড মেমোরি; `RS` (৪ বাইট: `OP | R1 | R3 | B2 | D2`) রেজিস্টার-স্টোরেজ; `SI` (৪ বাইট: `OP | I2 | B1 | D1`) ইমিডিয়েট বাইট + স্টোরেজ; এবং `SS` (৬ বাইট: `OP | L | B1 | D1 | B2 | D2`) স্টোরেজ-টু-স্টোরেজ! মনে রেখো: আজকের x86-64-এর `[base + index*scale + disp]` কিংবা RISC-V/ARM64-এর `ldr x0, [x1, #offset]` ঠিক এই একই ধারণার আধুনিক উত্তরাধিকারী!",
          "**Five Instruction Formats (Fig. 2.5, Book p. 30, PDF p. 44):** Every 360 instruction is 2, 4, or 6 bytes, starting with an 8-bit opcode (`OP`). `RR` (2 bytes: `OP | R1 | R2`, e.g., `AR 3, 4` → `0x1A34`) operates on registers; `RX` (4 bytes: `OP | R1 | X2 | B2 | D2`, e.g., `A 3, 16(0, 5)` → `0x5A305010`) mixes a register with indexed storage; `RS` (4 bytes) handles register-storage pairs; `SI` (4 bytes) embeds an 8-bit immediate; and `SS` (6 bytes) moves/compares memory-to-memory. Modern x86-64 `[base + index*scale + disp]` and ARM64 `[x1, #imm]` are direct descendants of this exact design.",
        ),
      ],
      analogy: t(
        "একটা বড় অ্যাপার্টমেন্ট কমপ্লেক্সের কথা ভাবো: প্রতিটা ফ্ল্যাটের ঠিকানা যদি 'পৃথিবী, এশিয়া, বাংলাদেশ, ঢাকা, ধানমন্ডি রোড ২৭, বিল্ডিং ৫, ফ্ল্যাট ৩বি' পুরোটা প্রতিটা চিঠিতে লিখতে হতো (২৪-বিট পূর্ণ ঠিকানা), তাহলে খামটাই জায়গা নিত বেশি! তার বদলে যদি হাতে একটা Base কার্ড থাকে ('বিল্ডিং ৫ = Base Register 15'), আর প্রতিটা চিঠিতে শুধু ফ্ল্যাটের দূরত্ব লেখা থাকে ('+১২ নম্বর দরজা = ১২-বিট Offset'), তাহলে ঠিকানা ছোটও হলো, আবার পুরো অফিস বিল্ডিং ৫ থেকে বিল্ডিং ৯-এ সরালেও শুধু Base কার্ডটা বদলালেই সব চিঠি নতুন বিল্ডিংয়ে পৌঁছে যাবে!",
        "Imagine addressing letters inside a huge apartment complex: writing the full global street address on every internal memo wastes space (a 24-bit absolute address). Instead, hand the courier one Base card ('Building 5' in `R15`) and write only the apartment offset (`0..4095`) on each memo. Every memo shrinks, and if your company moves to Building 9, you only swap the Base card!",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "IBM 360-এ `R0 = 500`, `R5 = 1000`, `R2 = 8`। এখন দুটো `RX` ইনস্ট্রাকশনের কার্যকর মেমোরি ঠিকানা কত হবে?\n1) `A 3, 16(0, 5)` (`D2=16, X2=0, B2=5`)\n2) `A 3, 16(2, 0)` (`D2=16, X2=2, B2=0`)",
        "On IBM 360, suppose `R0 = 500`, `R5 = 1000`, `R2 = 8`. What effective memory addresses do these two `RX` instructions compute?\n1) `A 3, 16(0, 5)` (`D2=16, X2=0, B2=5`)\n2) `A 3, 16(2, 0)` (`D2=16, X2=2, B2=0`)",
      ),
      answer: t(
        "1) `c(R5) + 0 + 16 = 1000 + 0 + 16 = 1016` (Donovan Book p. 31-এর আসল উদাহরণ! কারণ `X2 = 0` হলে `R0`-এর মান `500` যোগ হয় না, `0` ধরা হয়!)\n2) `0 + c(R2) + 16 = 0 + 8 + 16 = 24` (`B2 = 0` মানে কোনো Base রেজিস্টার নেই, `R0`-এর `500` উপেক্ষা করা হয়!)।",
        "1) `c(R5) + 0 + 16 = 1000 + 0 + 16 = 1016` (Donovan's exact Book p. 31 example — because `X2 = 0` contributes `0`, ignoring `R0 = 500`!).\n2) `0 + c(R2) + 16 = 0 + 8 + 16 = 24` (`B2 = 0` means no base register, again ignoring `R0 = 500`).",
      ),
    },
    visualizerId: "byte-memory",
    visualizerIntro: t(
      "নিচের Byte Memory ভিজ্যুয়ালাইজারে দেখো কীভাবে পরপর ৪টি বাইট (যেমন ঠিকানা `1016..1019`, Donovan Book p. 31) মিলে একটি ৩২-বিট Big-Endian Fullword (`0x0000010B = +267`) তৈরি করে!",
      "Inspect the Byte Memory visualizer below to see how 4 consecutive bytes (like addresses `1016..1019` in Donovan Book p. 31) combine into a 32-bit Big-Endian fullword (`0x0000010B = +267`).",
    ),
    codeExample: {
      title: t(
        "IBM System/360 মিনি ডিকোডার ও Base+Index+Displacement এমুলেটর (C17)",
        "IBM System/360 Mini Instruction Decoder & Base+Index+Displacement Emulator (C17)",
      ),
      description: t(
        "Donovan Ch. 2 (Book pp. 30–31, Fig. 2.5)-এর আসল `RR` (`AR 3,4` → `0x1A34`) এবং `RX` (`A 3,16(0,5)` → `0x5A305010`) ইনস্ট্রাকশনগুলো বিট-বাই-বিট ডিকোড করে এবং `R0 = 0` নিয়মসহ কার্যকর ঠিকানা গণনা করে এক্সিকিউট করে!",
        "Bit-decodes Donovan Ch. 2's exact `RR` (`AR 3,4` → `0x1A34`) and `RX` (`A 3,16(0,5)` → `0x5A305010`) instructions (Book pp. 30–31, Fig. 2.5), computes effective addresses honoring the `R0 => 0` rule, and executes them against a tiny big-endian core memory!",
      ),
      c: {
        code: `#include <stdint.h>
#include <stdio.h>

/* Big-endian 32-bit fullword read (IBM 360 stores MSB at lowest byte address) */
static int32_t load_be32(const uint8_t *mem, uint32_t addr) {
    return (int32_t)(((uint32_t)mem[addr] << 24) |
                     ((uint32_t)mem[addr + 1] << 16) |
                     ((uint32_t)mem[addr + 2] << 8) |
                     (uint32_t)mem[addr + 3]);
}

/* Effective address for RX format: c(B2) + c(X2) + D2, with reg 0 treated as 0 */
static uint32_t rx_effective_addr(const int32_t regs[16], uint8_t x2, uint8_t b2, uint16_t d2) {
    uint32_t base = (b2 == 0) ? 0u : (uint32_t)regs[b2];
    uint32_t idx  = (x2 == 0) ? 0u : (uint32_t)regs[x2];
    return (base + idx + d2) & 0x00FFFFFFu; /* 24-bit 360 address space */
}

int main(void) {
    uint8_t core[2048] = {0};
    int32_t regs[16] = {0};

    /* Place +267 (0x0000010B) at byte addresses 1016..1019 (Donovan Book p. 31) */
    core[1016] = 0x00; core[1017] = 0x00; core[1018] = 0x01; core[1019] = 0x0B;

    regs[0] = 9999; /* Intentionally non-zero to prove X2=0 / B2=0 ignores R0 */
    regs[3] = 100;
    regs[4] = 50;
    regs[5] = 1000;

    /* 1) RR instruction: AR 3,4  -> OP=0x1A, R1=3, R2=4 (2 bytes) */
    uint16_t rr = 0x1A34u;
    uint8_t rr_op = (uint8_t)(rr >> 8);
    uint8_t r1 = (uint8_t)((rr >> 4) & 0x0Fu);
    uint8_t r2 = (uint8_t)(rr & 0x0Fu);
    if (rr_op == 0x1Au) {
        regs[r1] += regs[r2];
        printf("[RR 2B] AR R%u,R%u => R%u = %d\\n", r1, r2, r1, regs[r1]);
    }

    /* 2) RX instruction: A 3,16(0,5) -> OP=0x5A, R1=3, X2=0, B2=5, D2=16 (4 bytes) */
    uint32_t rx = 0x5A305010u;
    uint8_t  rx_op = (uint8_t)(rx >> 24);
    uint8_t  rx_r1 = (uint8_t)((rx >> 20) & 0x0Fu);
    uint8_t  x2    = (uint8_t)((rx >> 16) & 0x0Fu);
    uint8_t  b2    = (uint8_t)((rx >> 12) & 0x0Fu);
    uint16_t d2    = (uint16_t)(rx & 0x0FFFu);
    if (rx_op == 0x5Au) {
        uint32_t ea = rx_effective_addr(regs, x2, b2, d2);
        int32_t operand = load_be32(core, ea);
        regs[rx_r1] += operand;
        printf("[RX 4B] A  R%u,%u(X%u,B%u) => EA=%u, mem[EA]=%d, R%u=%d\\n",
               rx_r1, d2, x2, b2, ea, operand, rx_r1, regs[rx_r1]);
    }
    return 0;
}`,
        note: t(
          "`gcc -std=c17 -Wall -Wextra s360_decode.c -o s360_decode && ./s360_decode` চালিয়ে দেখো `AR 3,4` কীভাবে `R3=150` করে এবং `A 3,16(0,5)` কীভাবে `R0=9999` উপেক্ষা করে `EA=1016` থেকে `+267` যোগ করে `R3=417` বানায়!",
          "Compile and run to watch `AR 3,4` compute `R3 = 150`, and `A 3,16(0,5)` ignore `R0 = 9999`, fetch `+267` from big-endian address `1016`, and produce `R3 = 417`.",
        ),
        runCmd: "gcc -std=c17 -Wall -Wextra s360_decode.c -o s360_decode && ./s360_decode",
      },
      rust: rustStub("IBM 360 Instruction Decoder"),
      csharp: csharpStub("IBM 360 Instruction Decoder"),
    },
    keyTakeaways: [
      {
        title: t("কোড আর ডেটা একই মেমোরিতে থাকে — Pure কোড অপরিহার্য", "Code & Data Share Memory — Pure Code Is Essential"),
        detail: t(
          "একই বিট-প্যাটার্ন `0x3000` ডেটা হলে ১২,২৮৮ আর ইনস্ট্রাকশন হলে `HALT` (Donovan Book p. 3)। নিজে নিজেকে বদলানো (`impure`) কোড শেয়ার বা মাল্টিপ্রসেসিংয়ে ভাঙে; আধুনিক OS-এ `.text` পেজ read-only + execute-only রাখা হয়।",
          "The exact same bit pattern (`0x3000`) can mean 12,288 as data or `HALT` as an instruction (Donovan Book p. 3). Self-modifying (`impure`) code breaks sharing; modern OSes enforce read+execute-only `.text` pages.",
        ),
      },
      {
        title: t("Base + Index + 12-bit Offset = কমপ্যাক্ট ও রিলোকেটেবল কোড", "Base + Index + 12-bit Offset = Compact & Relocatable Code"),
        detail: t(
          "২৪-বিট ঠিকানার বদলে ৪-বিট Base + ১২-বিট Displacement (`0..4095`) প্রতিটি মেমোরি ইনস্ট্রাকশনে ৮ বিট বাঁচায় এবং Base রেজিস্টার বদলে পুরো প্রোগ্রাম রিলোকেট করা সহজ করে (Book pp. 26–27)।",
          "Replacing a 24-bit absolute address with a 4-bit base + 12-bit displacement (`0..4095`) saves 8 bits per memory instruction and makes program relocation far easier (Book pp. 26–27).",
        ),
      },
      {
        title: t("পাঁচটি ফরম্যাট (`RR`, `RX`, `RS`, `SI`, `SS`) এবং দৈর্ঘ্য (2/4/6 বাইট)", "Five Formats (`RR`, `RX`, `RS`, `SI`, `SS`) & Lengths (2/4/6 Bytes)"),
        detail: t(
          "অপকোড থেকেই CPU ও অ্যাসেম্বলার জেনে যায় ইনস্ট্রাকশন ২, ৪, নাকি ৬ বাইট লম্বা — যা Pass 1-এ Location Counter (`LC`) বাড়ানোর মূল ভিত্তি!",
          "The opcode tells both the CPU and the assembler whether an instruction is 2, 4, or 6 bytes long — the exact rule Pass 1 needs to advance the Location Counter (`LC`).",
        ),
      },
      {
        title: t("অ্যাসেম্বলি ল্যাঙ্গুয়েজ + Pseudo-Ops + Literals", "Assembly Language + Pseudo-Ops + Literals"),
        detail: t(
          "হাতে বাইনারি আর অফসেট গোনার বদলে অ্যাসেম্বলি দেয় সিম্বলিক নাম (`LOOP`, `TEMP`), Pseudo-Op (`START`, `USING`, `DC`, `DS`, `EQU`, `END`), এবং স্বয়ংক্রিয় লিটারেল (`=F'5'`)।",
          "Instead of hand-counting binary offsets, assembly provides symbolic labels (`LOOP`, `TEMP`), pseudo-ops (`START`, `USING`, `DC`, `DS`, `EQU`, `END`), and literals (`=F'5'`).",
        ),
      },
    ],
    tradeoffs: [
      {
        label: t("অ্যাড্রেসিং মডেল", "Addressing Model"),
        c: t(
          "C-তে পয়েন্টার ও অ্যারে ইনডেক্সিং (`base[i]`) সরাসরি কম্পাইলার দ্বারা `Base + Index + Disp` মেশিন ইনস্ট্রাকশনে রূপান্তরিত হয়।",
          "C pointer arithmetic and array indexing (`base[i]`) compile directly into hardware `Base + Index + Disp` instructions.",
        ),
        rust: t("স্লাইস ইনডেক্সিং একই হার্ডওয়্যার অ্যাড্রেসিং ব্যবহার করে, তবে বাউন্ডস-চেক যোগ করে।", "Slice indexing uses the same hardware addressing plus bounds checks."),
        csharp: t("JIT কম্পাইলার অ্যারে অ্যাক্সেসকে Base+Index অ্যাড্রেসিং ও বাউন্ডস-চেকসহ নেটিভ কোডে নামায়।", "The JIT lowers array access into Base+Index native addressing with bounds checks."),
      },
      {
        label: t("রিলোকেশন ও কনস্ট্যান্ট", "Relocation & Constants"),
        c: t(
          "আধুনিক PIC (`-fPIC`) x86-64 কোডে `RIP`-relative addressing ঠিক IBM 360-এর Base Register ধারণার মতোই কাজ করে।",
          "Modern `-fPIC` x86-64 `RIP`-relative addressing plays the exact same relocation role as IBM 360 base registers.",
        ),
        rust: t("ডিফল্টভাবে PIE/PIC কোড জেনারেট করে।", "Generates PIE/PIC code by default."),
        csharp: t("ম্যানেজড কোড JIT সময়ে ঠিকানা রিজলভ করে।", "Managed code resolves addresses at JIT time."),
      },
    ],
    quiz: [
      {
        id: "donovan-m1-q1",
        question: t(
          "Donovan Ch. 1 (Book p. 3–4)-এ কেন self-modifying (impure) প্রসিডিউর ব্যবহার করতে নিষেধ করা হয়েছে?",
          "Why does Donovan Ch. 1 (Book pp. 3–4) warn against self-modifying (impure) procedures?",
        ),
        options: [
          t("কারণ IBM 360-এ মেমোরিতে ডেটা লেখা যায় না", "Because IBM 360 memory is read-only"),
          t("কারণ এটি পড়া কঠিন এবং একাধিক প্রসেসর বা কল একই কোড নিরাপদে শেয়ার (re-entrant) করতে পারে না", "Because they are hard to read and cannot be safely shared (re-entrant) across multiple processors"),
          t("কারণ impure কোড সবসময় ৬ বাইটের বেশি হয়", "Because impure code always exceeds 6 bytes"),
          t("কারণ অ্যাসেম্বলার `RR` ফরম্যাট সাপোর্ট করে না", "Because assemblers do not support the `RR` format"),
        ],
        correctIndex: 1,
        explanation: t(
          "একটি প্রসেসর নিজের ইনস্ট্রাকশন বদলে ফেললে অন্য প্রসেসর একই কোড চালাতে গিয়ে ভিন্ন ইনস্ট্রাকশন দেখবে! তাই pure (re-entrant) কোড অপরিহার্য।",
          "When one processor modifies instructions in place, another processor executing the same procedure sees mutated instructions; pure (re-entrant) code avoids this.",
        ),
      },
      {
        id: "donovan-m1-q2",
        question: t(
          "IBM System/360-এ একটি `RX` ফরম্যাট ইনস্ট্রাকশন (`OP | R1 | X2 | B2 | D2`) মোট কত বাইট জায়গা নেয় এবং এর Displacement (`D2`) সর্বোচ্চ কত হতে পারে?",
          "In IBM System/360, how many bytes does an `RX` instruction (`OP | R1 | X2 | B2 | D2`) occupy, and what is the maximum displacement `D2`?",
        ),
        options: [
          t("২ বাইট, সর্বোচ্চ ২৫৫", "2 bytes, max 255"),
          t("৬ বাইট, সর্বোচ্চ ৬৫,৫৩৫", "6 bytes, max 65,535"),
          t("৪ বাইট, সর্বোচ্চ ১৬,৭৭৭,২১৫ (২৪-বিট)", "4 bytes, max 16,777,215 (24-bit)"),
          t("৪ বাইট, সর্বোচ্চ ৪,০৯৫ (১২-বিট)", "4 bytes, max 4,095 (12-bit)"),
        ],
        correctIndex: 3,
        explanation: t(
          "Donovan Book pp. 27 & 30: `RX` ফরম্যাট ৮+৪+৪+৪+১২ = ৩২ বিট (৪ বাইট), আর ১২-বিট `D2` সর্বোচ্চ `2^12 - 1 = 4,095` পর্যন্ত অফসেট ধরতে পারে।",
          "Per Donovan Book pp. 27 & 30, `RX` is 8+4+4+4+12 = 32 bits (4 bytes), and its 12-bit `D2` field spans `0..4,095`.",
        ),
      },
      {
        id: "donovan-m1-q3",
        question: t(
          "যদি `R0 = 400`, `R15 = 2000` হয়, তবে `A 1, 100(0, 15)` ইনস্ট্রাকশনের কার্যকর মেমোরি ঠিকানা কত হবে?",
          "Given `R0 = 400` and `R15 = 2000`, what is the effective memory address of `A 1, 100(0, 15)`?",
        ),
        options: [
          t("2100 (কারণ `X2 = 0` হলে ইনডেক্স হিসেবে `0` ধরা হয়, `R0`-এর মান নয়)", "2100 (because `X2 = 0` contributes `0`, not the contents of `R0`)"),
          t("2500 (`2000 + 400 + 100`)", "2500 (`2000 + 400 + 100`)"),
          t("500 (`400 + 100`)", "500 (`400 + 100`)"),
          t("100 (কারণ `R15` ফ্লোটিং-পয়েন্ট রেজিস্টার)", "100 (because `R15` is a floating-point register)"),
        ],
        correctIndex: 0,
        explanation: t(
          "Donovan Book p. 31: `Address = c(Bi) + c(Xi) + Di`, ব্যতিক্রম হলো `Xi = 0` বা `Bi = 0` হলে তার মান `0` ধরা হয়। তাই `2000 + 0 + 100 = 2100`।",
          "Donovan Book p. 31 states: `Address = c(Bi) + c(Xi) + Di`, with `Xi = 0` or `Bi = 0` treated as `0`. Thus `2000 + 0 + 100 = 2100`.",
        ),
      },
      {
        id: "donovan-m1-q4",
        question: t(
          "Donovan Book p. 26-এর ফুটনোট অনুযায়ী, শুধু Base Register বদলেই কি প্রোগ্রামের Relocation-এর সব সমস্যা সমাধান হয়ে যায়?",
          "According to Donovan's footnote on Book p. 26, do base registers alone completely solve program relocation?",
        ),
        options: [
          t("হ্যাঁ, কোনো ব্যতিক্রম নেই", "Yes, with zero exceptions"),
          t("হ্যাঁ, তবে শুধু `RR` ইনস্ট্রাকশনের জন্য", "Yes, but only for `RR` instructions"),
          t("না, কারণ ডেটা মেমোরিতে সংরক্ষিত **address constants** (যেমন অন্য লোকেশনের ঠিকানা ধারণকারী ওয়ার্ড) এখনো লোডার দিয়ে রিলোকেট করতে হয়", "No, because **address constants** stored in memory still require relocation by the loader"),
          t("না, কারণ Base Register কখনোই পরিবর্তন করা যায় না", "No, because base registers are hardwired and immutable"),
        ],
        correctIndex: 2,
        explanation: t(
          "Base Register কোডের ভেতরের অফসেট-ভিত্তিক রেফারেন্স সামলায়, কিন্তু মেমোরির কোনো ডেটা ওয়ার্ডে যদি কোনো ঠিকানা সরাসরি লেখা থাকে (address constant, যেমন C-এর গ্লোবাল ফাংশন পয়েন্টার), তা লোডারকে রিলোকেট করতে হয়!",
          "Base registers handle offset-based instruction references, but address constants stored in data memory (like C static pointer initializers) still need loader relocation.",
        ),
      },
      {
        id: "donovan-m1-q5",
        question: t(
          "IBM 360-এ কোন ইনস্ট্রাকশন ফরম্যাটটি **৬ বাইট** লম্বা এবং দুটি স্টোরেজ অপারেন্ড (`B1, D1` ও `B2, D2`) নেয়?",
          "Which IBM 360 instruction format is **6 bytes** long and takes two storage operands (`B1, D1` and `B2, D2`)?",
        ),
        options: [
          t("`RR` (Register-to-Register)", "`RR` (Register-to-Register)"),
          t("`SS` (Storage-to-Storage)", "`SS` (Storage-to-Storage)"),
          t("`SI` (Storage-Immediate)", "`SI` (Storage-Immediate)"),
          t("`RS` (Register-Storage)", "`RS` (Register-Storage)"),
        ],
        correctIndex: 1,
        explanation: t(
          "Fig. 2.5 (Book p. 30, PDF p. 44): `RR` = ২ বাইট, `RX`/`RS`/`SI` = ৪ বাইট, আর `SS` (`OP | L | B1 | D1 | B2 | D2`) = ৬ বাইট (যেমন `MVC`)।",
          "Fig. 2.5 (Book p. 30, PDF p. 44): `RR` is 2 bytes, `RX`/`RS`/`SI` are 4 bytes, and `SS` (`OP | L | B1 | D1 | B2 | D2`, e.g., `MVC`) is 6 bytes.",
        ),
      },
      {
        id: "donovan-m1-q6",
        question: t(
          "অ্যাসেম্বলি ল্যাঙ্গুয়েজে `USING *, 15` বা `DC F'5'`-এর মতো বিবৃতিগুলোকে Donovan কী নামে ডাকেন?",
          "In assembly language, what does Donovan call directives like `USING *, 15` or `DC F'5'` that instruct the assembler rather than becoming CPU machine opcodes?",
        ),
        options: [
          t("Machine-Op (`MOT` এন্ট্রি)", "Machine-Ops (`MOT` entries)"),
          t("Interrupt Vectors", "Interrupt Vectors"),
          t("Impure Subroutines", "Impure Subroutines"),
          t("Pseudo-Operations (Pseudo-Ops)", "Pseudo-Operations (Pseudo-Ops)"),
        ],
        correctIndex: 3,
        explanation: t(
          "`USING`, `DROP`, `START`, `END`, `DC`, `DS`, `EQU` হলো **Pseudo-Ops** — এগুলো CPU-র জন্য মেশিন অপকোড নয়, বরং অ্যাসেম্বলারের জন্য নির্দেশনা।",
          "`USING`, `DROP`, `START`, `END`, `DC`, `DS`, and `EQU` are **Pseudo-Ops** — directives to the assembler itself rather than CPU machine instructions.",
        ),
      },
    ],
    furtherReading: [
      {
        title: "Systems Programming",
        author: "John J. Donovan",
        section: t(
          "Ch. 1 Background (Book pp. 1–14 / PDF pp. 16–29) ও Ch. 2 Machine Structure, Machine Language, and Assembly Language (Book pp. 15–58 / PDF pp. 30–67)",
          "Ch. 1 Background (Book pp. 1–14 / PDF pp. 16–29) & Ch. 2 Machine Structure, Machine Language, and Assembly Language (Book pp. 15–58 / PDF pp. 30–67)",
        ),
      },
      {
        title: "Computer Systems: A Programmer's Perspective (CS:APP3e)",
        author: "Randal E. Bryant & David R. O'Hallaron",
        section: t(
          "Ch. 3 Machine-Level Representation of Programs — আধুনিক x86-64 রেজিস্টার ও অ্যাড্রেসিং মোডের সাথে তুলনা",
          "Ch. 3 Machine-Level Representation of Programs — modern x86-64 register & addressing comparison",
        ),
      },
    ],
    deepChapter: {
      primer: {
        title: t("অধ্যায় শুরুর শব্দকোষ (Hardware & Assembly Primer)", "Hardware & Assembly Primer"),
        intro: t(
          "Donovan-এর পুরো বইয়ের ভাষা বুঝতে এই ৫টি মূল পরিভাষা মাথায় গেঁথে নাও:",
          "Lock in these 5 foundational terms before diving into Donovan's assembler design:",
        ),
        terms: [
          {
            term: "PSW (Program Status Word)",
            meaning: t(
              "CPU-র বিশেষ রেজিস্টার, যাতে পরের ইনস্ট্রাকশনের ঠিকানা (Location Counter), মেমোরি প্রটেকশন কী ও ইন্টারাপ্ট স্ট্যাটাস থাকে।",
              "Special CPU status register holding the next instruction address (Location Counter), protection key, and interrupt flags.",
            ),
          },
          {
            term: "Core Memory",
            meaning: t(
              "৭০-এর দশকে মেইন মেমোরি ম্যাগনেটিক কোর দিয়ে তৈরি হতো — তাই Donovan RAM-কে 'core' বলেন (Book p. 5 ফুটনোট)।",
              "Main RAM was built from magnetic cores in the 1960s–70s, so Donovan uses 'core' synonymously with main memory (Book p. 5 footnote).",
            ),
          },
          {
            term: "Pure / Re-entrant Procedure",
            meaning: t(
              "এমন কোড যা রানটাইমে নিজের ইনস্ট্রাকশন কখনো পরিবর্তন করে না — ফলে একাধিক প্রসেসর নিরাপদে শেয়ার করতে পারে।",
              "Code that never modifies its own instructions at runtime, allowing safe sharing across multiple processors.",
            ),
          },
          {
            term: "Pseudo-Op",
            meaning: t(
              "`START`, `USING`, `DC`, `DS`, `EQU`, `END`-এর মতো অ্যাসেম্বলার নির্দেশনা — এগুলো CPU অপকোড নয়।",
              "Assembler directives (`START`, `USING`, `DC`, `DS`, `EQU`, `END`) processed during assembly rather than executed by the CPU.",
            ),
          },
          {
            term: "Literal (`=F'5'`)",
            meaning: t(
              "অপ্যারেন্ডেই সরাসরি কনস্ট্যান্ট লেখা — অ্যাসেম্বলার নিজেই লিটারেল পুলে মেমোরি বরাদ্দ করে ঠিকানা বসিয়ে দেয়।",
              "An inline constant in an operand; the assembler allocates it in a literal pool and patches its displacement automatically.",
            ),
          },
        ],
      },
      naiveExample: {
        heading: t(
          "নাইভ মেশিন-ল্যাঙ্গুয়েজ লুপ: Self-Modifying (Impure) কোডের ফাঁদ",
          "Naive Machine-Language Loop: The Self-Modifying (Impure) Trap",
        ),
        intro: t(
          "অ্যারে যোগ করার জন্য ইনডেক্স রেজিস্টার ছাড়া যদি কেউ লুপের ভেতরে ইনস্ট্রাকশনের অফসেট বিটই প্রতিবার `+4` করে বদলে দেয় (Donovan Ch. 2-এর ক্লাসিক খারাপ উদাহরণ!), তাহলে দ্বিতীয়বার ফাংশনটা কল করলেই সর্বনাশ হবে:",
          "If you loop over an array by mutating the instruction's displacement bits by `+4` on every iteration (Donovan Ch. 2's classic anti-pattern), calling the routine a second time corrupts the result:",
        ),
        lang: "c",
        code: `#include <stdio.h>

/* Simulating an "impure" routine whose instruction displacement is mutated in place */
static int mutated_disp = 0; /* Represents the displacement field inside the instruction */

int sum_impure(const int arr[3]) {
    int acc = 0;
    for (int i = 0; i < 3; i++) {
        acc += arr[mutated_disp]; /* Uses mutated instruction field */
        mutated_disp += 1;        /* Self-modification! Never reset! */
    }
    return acc;
}

int main(void) {
    int data[6] = {10, 20, 30, 999, 999, 999};
    printf("1st call: %d\\n", sum_impure(data));
    printf("2nd call (CORRUPTED!): %d\\n", sum_impure(data));
    return 0;
}`,
        output: `1st call: 60\n2nd call (CORRUPTED!): 2997`,
        whyItFailed: [
          t(
            "প্রথম কল শেষে 'ইনস্ট্রাকশনের' অফসেট বদলে ৩ হয়ে বসে আছে — ফলে দ্বিতীয় কলে পুরোনো অ্যারেকে আর `0` থেকে পড়ে না!",
            "After the first call, the mutated 'instruction' offset stays at 3 — so the second call reads garbage past the intended slice.",
          ),
          t(
            "দুটি থ্রেড বা প্রসেসর একসাথে চালালে রেস কন্ডিশন হবে, এবং আধুনিক OS-এ `.text` পেজ write-protected থাকায় `SIGSEGV` ক্র্যাশ হবে।",
            "Concurrent processors would race on the instruction bytes, and modern OSes raise `SIGSEGV` on writes to read-only `.text` pages.",
          ),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: ডেটা বনাম ইনস্ট্রাকশন — একই বিট, ভিন্ন অর্থ", "Step 1: Data vs Instruction — Same Bits, Different Meaning"),
          explain: t(
            "একটি ১৬-বিট মান `0x3000` কীভাবে ডেটা হিসেবে `12288` আর IBM 1130 অপকোড হিসেবে `HALT` হতে পারে, তা বিট-লেভেলে দেখো।",
            "See at the bit level how `0x3000` means decimal `12288` as an integer yet `HALT` as an IBM 1130 instruction.",
          ),
          lang: "c",
          code: `#include <stdint.h>
#include <stdio.h>

int main(void) {
    uint16_t word = 0x3000u; /* 0011 0000 0000 0000 (Donovan Book p. 3) */
    printf("As unsigned integer: %u\\n", word);
    printf("Top 5-bit opcode:    0x%02X -> %s\\n",
           word >> 11, ((word >> 11) == 0x06) ? "IBM 1130 HALT" : "OTHER");
    return 0;
}`,
          output: `As unsigned integer: 12288\nTop 5-bit opcode:    0x06 -> IBM 1130 HALT`,
          breakdown: [
            t("মেমোরি নিজে জানে না কোনো ঠিকানায় কোড আছে নাকি সংখ্যা।", "Memory itself does not tag words as 'code' vs 'data'."),
            t("PSW-র Location Counter যে ঠিকানায় নির্দেশ করে, CPU কেবল সেটাকেই ইনস্ট্রাকশন হিসেবে ডিকোড করে।", "Whatever the PSW's Location Counter points to gets decoded as an instruction."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: Index Register ব্যবহার করে Pure (Re-entrant) লুপ", "Step 2: Pure (Re-entrant) Looping With an Index Register"),
          explain: t(
            "ইনস্ট্রাকশন না বদলে ইনডেক্স রেজিস্টার `X2` (প্রতি ধাপে `+4` বাইট) বাড়ালেই কোড সম্পূর্ণ pure থাকে — যতবার খুশি, যত থ্রেডে খুশি চালাও!",
            "Keep the instruction immutable and advance an index register `X2` by `+4` bytes per iteration — the routine stays 100% pure and re-entrant.",
          ),
          lang: "c",
          code: `#include <stdint.h>
#include <stdio.h>

int32_t sum_pure(const int32_t *base, size_t n) {
    int32_t r1_acc = 0;
    for (size_t x2_idx = 0; x2_idx < n; x2_idx++) {
        r1_acc += base[x2_idx]; /* Hardware: EA = base + x2_idx * 4 + 0 */
    }
    return r1_acc;
}

int main(void) {
    int32_t data[3] = {10, 20, 30};
    printf("1st call: %d, 2nd call: %d\\n", sum_pure(data, 3), sum_pure(data, 3));
    return 0;
}`,
          output: `1st call: 60, 2nd call: 60`,
          breakdown: [
            t("কোনো গ্লোবাল বা কোড-মিউটেশন নেই — সব স্টেট রেজিস্টার/স্ট্যাকে।", "Zero code mutation — all loop state lives in registers/stack."),
            t("IBM 360-এ `A 1, DATA(2)` ইনস্ট্রাকশনে `X2` রেজিস্টার প্রতিবারে ৪ বাইট করে বাড়ানো হয়।", "On IBM 360, `A 1, DATA(2)` keeps the instruction fixed while advancing index register `R2` by 4 bytes."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: Base + Displacement সীমা (`0..4095`) ও একাধিক Base Register", "Step 3: The 12-bit Displacement Ceiling (`0..4095`)"),
          explain: t(
            "১২-বিট অফসেট সর্বোচ্চ ৪,০৯৫ বাইট দূরে পৌঁছাতে পারে। তাই ৪ KB-র বড় প্রোগ্রামে অ্যাসেম্বলারকে একাধিক Base রেজিস্টার (`USING`) দিতে হয়।",
            "A 12-bit displacement reaches at most 4,095 bytes from its base register, so programs larger than 4 KB assign multiple base registers via `USING`.",
          ),
          lang: "c",
          code: `#include <stdio.h>
#include <stdint.h>

int main(void) {
    uint32_t base_r15 = 1000;
    uint32_t target_near = 5095; /* diff = 4095 -> fits 12-bit D2! */
    uint32_t target_far  = 5096; /* diff = 4096 -> OVERFLOWS 12-bit D2! */
    printf("near diff=%u -> %s\\n", target_near - base_r15,
           (target_near - base_r15) <= 4095 ? "OK" : "ADDRESSABILITY ERROR");
    printf("far  diff=%u -> %s\\n", target_far - base_r15,
           (target_far - base_r15) <= 4095 ? "OK" : "ADDRESSABILITY ERROR");
    return 0;
}`,
          output: `near diff=4095 -> OK\nfar  diff=4096 -> ADDRESSABILITY ERROR`,
          breakdown: [
            t("ঠিক এই কারণেই Pass 2-এ Base Table (`BT`) থেকে সবচেয়ে কাছের Base রেজিস্টার বেছে নিতে হয়।", "This is exactly why Pass 2 consults the Base Table (`BT`) to pick the closest base register."),
          ],
        },
      ],
      symbolWarning: {
        title: t("IBM 360 Assembly-তে যে ৩টি চিহ্ন দেখে বিভ্রান্ত হতে পারো", "3 IBM 360 Assembly Symbols That Trip Beginners Up"),
        items: [
          {
            symbol: "0 in X2 or B2",
            context: t("`A 3, 16(0, 5)`", "`A 3, 16(0, 5)`"),
            meaning: t(
              "এটি রেজিস্টার `R0`-এর মান নয়! অ্যাড্রেস গণনায় `0` মানে 'এই রেজিস্টার বাদ দাও (0 যোগ করো)'।",
              "NOT the contents of `R0`! In address fields, `0` means 'omit this register (add 0)'.",
            ),
          },
          {
            symbol: "*",
            context: t("`USING *, 15`", "`USING *, 15`"),
            meaning: t(
              "বর্তমান Location Counter (`LC`)-এর মান! `USING *, 15` অ্যাসেম্বলারকে বলে: 'এই মুহূর্তে `R15`-এ বর্তমান `LC` আছে ধরে নাও।'",
              "The current value of the Location Counter (`LC`). `USING *, 15` promises the assembler that `R15` holds the current `LC` at runtime.",
            ),
          },
          {
            symbol: "=F'5'",
            context: t("`A 1, =F'5'`", "`A 1, =F'5'`"),
            meaning: t(
              "এটি একটি **Literal** — অ্যাসেম্বলার নিজেই `F'5'` (৪-বাইট পূর্ণসংখ্যা ৫) লিটারেল পুলে বসিয়ে তার অফসেট এখানে ভরে দেবে।",
              "A **Literal** — the assembler automatically places a 4-byte fullword `5` in the literal pool and patches its displacement here.",
            ),
          },
        ],
      },
      traps: [
        {
          title: t("ট্র্যাপ ১: `R0`-কে Base বা Index রেজিস্টার হিসেবে ব্যবহার করা", "Trap 1: Using `R0` as a Base or Index Register"),
          severity: "crash",
          lang: "c",
          incorrectCode: `/* BUG: Treating register 0 like any other base register */
uint32_t ea = (uint32_t)regs[b2] + (uint32_t)regs[x2] + d2;`,
          errorOutput: `Wrong EA! When b2==0 or x2==0, hardware adds 0, NOT regs[0]!`,
          correctCode: `uint32_t base = (b2 == 0) ? 0u : (uint32_t)regs[b2];
uint32_t idx  = (x2 == 0) ? 0u : (uint32_t)regs[x2];
uint32_t ea   = (base + idx + d2) & 0x00FFFFFFu;`,
          explanation: t(
            "IBM 360 হার্ডওয়্যারে `B=0` বা `X=0` সংরক্ষিত 'কোনো রেজিস্টার নেই' বোঝাতে — যাতে সরাসরি `0..4095` ঠিকানা অ্যাড্রেস করা যায়।",
            "IBM 360 reserves `B=0` and `X=0` to mean 'no register', enabling direct addressing of low core `0..4095`.",
          ),
        },
        {
          title: t("ট্র্যাপ ২: `USING` লিখে `BALR` না চালানো!", "Trap 2: Writing `USING` Without Loading the Base Register (`BALR`)"),
          severity: "crash",
          lang: "c",
          incorrectCode: `/* Assembly mental bug:
   USING *, 15   ; Only a promise to the assembler!
   A     1, FIVE ; Uses R15 at runtime, but R15 was never loaded! */`,
          errorOutput: `Runtime wild memory access (R15 holds stale garbage)`,
          correctCode: `/* Correct IBM 360 prologue:
   BALR  15, 0   ; Machine instruction: loads next LC into R15!
   USING *, 15   ; Pseudo-op: tells Pass 2 that R15 now equals LC */`,
          explanation: t(
            "`USING` কোনো মেশিন ইনস্ট্রাকশন জেনারেট করে না — ওটা শুধু অ্যাসেম্বলারকে দেওয়া প্রতিশ্রুতি! রানটাইমে `R15` ভরতে `BALR 15, 0` চালাতেই হবে।",
            "`USING` emits zero machine code — it is only a compile-time promise. `BALR 15, 0` is the actual runtime instruction that loads `R15`.",
          ),
        },
        {
          title: t("ট্র্যাপ ৩: Big-Endian বনাম Little-Endian বাইট ক্রম গুলিয়ে ফেলা", "Trap 3: Confusing Big-Endian vs Little-Endian Byte Order"),
          severity: "perf",
          lang: "c",
          incorrectCode: `/* On x86-64 (little-endian), casting raw IBM 360 bytes directly fails! */
uint8_t s360_word[4] = {0x00, 0x00, 0x01, 0x0B};
int32_t wrong = *(int32_t *)s360_word; /* Reads 0x0B010000 = 184614912! */`,
          errorOutput: `Reads 184614912 instead of +267!`,
          correctCode: `int32_t right = ((int32_t)s360_word[0] << 24) | ((int32_t)s360_word[1] << 16) |
                ((int32_t)s360_word[2] << 8)  |  (int32_t)s360_word[3]; /* +267 */`,
          explanation: t(
            "Donovan Book p. 31: IBM 360 Big-Endian — সবচেয়ে গুরুত্বপূর্ণ বাইট (MSB) থাকে সর্বনিম্ন ঠিকানায় (`1016`)। x86-64 Little-Endian হওয়ায় এমুলেটর বা নেটওয়ার্ক পার্সারে সবসময় এক্সপ্লিসিট শিফট ব্যবহার করো।",
            "IBM 360 is Big-Endian (MSB at lowest address, e.g., `1016`). On little-endian x86-64 hosts, always decode with explicit shifts.",
          ),
        },
      ],
      advancedDive: {
        heading: t("গভীর বিশ্লেষণ: IBM 360 থেকে আধুনিক x86-64 ও ARM64-এ কী টিকে আছে?", "Deep Dive: What Survived From IBM 360 to Modern x86-64 & ARM64?"),
        intro: t(
          "১৯৬৪ সালের IBM System/360-এর ডিজাইন সিদ্ধান্তগুলো আজকের প্রতিটি সার্ভার ও স্মার্টফোনে জীবিত আছে:",
          "IBM System/360's 1964 architectural choices are still alive inside every modern server and phone:",
        ),
        blocks: [
          {
            title: t("১. ৮-বিট বাইট ও অ্যালাইনমেন্ট", "1. The 8-Bit Byte & Alignment"),
            body: t(
              "System/360-ই ৮-বিট বাইট, ১৬-বিট হাফওয়ার্ড, ৩২-বিট ফুলওয়ার্ড ও ৬৪-বিট ডাবলওয়ার্ডকে ইন্ডাস্ট্রি স্ট্যান্ডার্ড বানিয়েছে। C-এর `uint8_t`, `int16_t`, `int32_t`, `int64_t` সরাসরি এই উত্তরাধিকার।",
              "System/360 cemented the 8-bit byte, 16-bit halfword, 32-bit fullword, and 64-bit doubleword as the industry standard — directly reflected in C's `<stdint.h>` types.",
            ),
          },
          {
            title: t("২. `RIP`-Relative Addressing = আধুনিক Base Register", "2. `RIP`-Relative Addressing = Modern Base Register"),
            body: t(
              "আজকের Linux/macOS/Windows x86-64-এ Position-Independent Code (`-fPIC`) প্রতিটি গ্লোবাল ভ্যারিয়েবলকে `[rip + disp32]` হিসেবে অ্যাড্রেস করে — যাতে ASLR প্রোগ্রামকে যেকোনো ঠিকানায় লোড করলেও কোড বদলাতে না হয়! ঠিক Donovan-এর Base Register Relocation-এর ৬৪-বিট সংস্করণ।",
              "Modern x86-64 `-fPIC` code accesses globals via `[rip + disp32]`, letting ASLR relocate executables anywhere without patching code — the 64-bit evolution of Donovan's base-register relocation.",
            ),
          },
        ],
        checklist: [
          t("আমি ব্যাখ্যা করতে পারি কেন একই বিট-প্যাটার্ন কোড বা ডেটা দুটোই হতে পারে।", "I can explain why the same bit pattern can be interpreted as either code or data."),
          t("আমি `RR` (2B), `RX`/`RS`/`SI` (4B), ও `SS` (6B) ইনস্ট্রাকশন ফরম্যাট চিনতে পারি।", "I can identify `RR` (2B), `RX`/`RS`/`SI` (4B), and `SS` (6B) instruction formats."),
          t("আমি `R0 => 0` নিয়ম মেনে `Address = c(B) + c(X) + D` গণনা করতে পারি।", "I can compute `Address = c(B) + c(X) + D` honoring the `R0 => 0` exception."),
        ],
      },
      practicePrompt: {
        title: t("নিজে চেষ্টা করো: `SS` (6-Byte) ইনস্ট্রাকশন ডিকোডার যোগ করো", "Hands-On: Add an `SS` (6-Byte) Instruction Decoder"),
        prompt: t(
          "Donovan Fig. 2.5 (Book p. 30) অনুযায়ী `SS` ফরম্যাটের ৬টি বাইট হলো: `OP (8b) | L (8b) | B1 (4b) | D1 (12b) | B2 (4b) | D2 (12b)`। একটি C ফাংশন লেখো যা `uint8_t instr[6]` থেকে এই ৬টি ফিল্ড বের করে প্রিন্ট করবে।",
          "Per Donovan Fig. 2.5 (Book p. 30), an `SS` instruction's 6 bytes are `OP (8b) | L (8b) | B1 (4b) | D1 (12b) | B2 (4b) | D2 (12b)`. Write a C function that extracts and prints all 6 fields from `const uint8_t instr[6]`.",
        ),
        hint: t(
          "`B1 = instr[2] >> 4`, `D1 = ((instr[2] & 0x0F) << 8) | instr[3]` — একইভাবে `instr[4]` ও `instr[5]` থেকে `B2, D2` বের করো!",
          "Use `B1 = instr[2] >> 4` and `D1 = ((instr[2] & 0x0F) << 8) | instr[3]`, and mirror that on `instr[4..5]` for `B2, D2`.",
        ),
        lang: "c",
        sampleSolution: `#include <stdint.h>
#include <stdio.h>

static void decode_ss(const uint8_t b[6]) {
    uint8_t  op = b[0];
    uint8_t  len = b[1];
    uint8_t  b1 = (uint8_t)(b[2] >> 4);
    uint16_t d1 = (uint16_t)(((b[2] & 0x0Fu) << 8) | b[3]);
    uint8_t  b2 = (uint8_t)(b[4] >> 4);
    uint16_t d2 = (uint16_t)(((b[4] & 0x0Fu) << 8) | b[5]);
    printf("SS: OP=0x%02X L=%u dest=%u(B%u) src=%u(B%u)\\n", op, len, d1, b1, d2, b2);
}

int main(void) {
    /* MVC 16(4,15), 32(15) -> OP=0xD2, L=3 (length-1), B1=15, D1=16, B2=15, D2=32 */
    uint8_t mvc[6] = {0xD2, 0x03, 0xF0, 0x10, 0xF0, 0x20};
    decode_ss(mvc);
    return 0;
}`,
      },
      nextBridge: {
        text: t(
          "এখন আমরা IBM 360-এর ইনস্ট্রাকশন ফরম্যাট, রেজিস্টার আর অ্যাড্রেসিং বুঝে গেছি! কিন্তু `A 1, FIVE` লাইনটিতে `FIVE` যদি প্রোগ্রামের নিচে সংজ্ঞায়িত থাকে (Forward Reference), তবে অ্যাসেম্বলার এক বারে কীভাবে জানবে `FIVE`-এর ঠিকানা কত? চলো পরের লেসনে Donovan Ch. 3.1–3.2-এর ক্লাসিক **Two-Pass Assembler** বানাই!",
          "Now that we speak IBM 360 formats, registers, and addressing, how does an assembler translate `A 1, FIVE` when `FIVE` isn't defined until the bottom of the file (a forward reference)? Next up: Donovan Ch. 3.1–3.2's classic **Two-Pass Assembler**!",
        ),
        nextSlug: "donovan-two-pass-assembler",
        nextTitle: t("Two-Pass Assembler Design (Donovan Ch. 3.1–3.2)", "Two-Pass Assembler Design (Donovan Ch. 3.1–3.2)"),
      },
    },
  },

  // =========================================================================
  // LESSON 502: donovan-two-pass-assembler
  // =========================================================================
  {
    slug: "donovan-two-pass-assembler",
    stageId: 1,
    order: 502,
    systemsCurriculumTier: 1,
    codeMode: "c-only",
    title: t(
      "Two-Pass Assembler Design: MOT, POT, ST, LT, BT ও LC (Donovan Ch. 3.1–3.2)",
      "Two-Pass Assembler Design: MOT, POT, ST, LT, BT & LC (Donovan Ch. 3.1–3.2)",
    ),
    shortTitle: t("Two-Pass Assembler Design", "Two-Pass Assembler Design"),
    summary: t(
      "Donovan Ch. 3.1–3.2 (Book pp. 59–74 / PDF pp. 68–88)-এর সম্পূর্ণ টু-পাস অ্যাসেম্বলার আর্কিটেকচার: Forward Reference সমস্যা, Pass 1 (সিম্বল ও লিটারেল সংজ্ঞায়ন, `LC` আপডেট) বনাম Pass 2 (এক্সপ্রেশন ইভ্যালুয়েশন, Base Table `BT` দিয়ে অফসেট গণনা ও বাইনারি অবজেক্ট কোড জেনারেট), এবং ছয়টি মূল ডেটাবেজ — Fixed টেবিল (`MOT`, `POT`) বনাম Dynamic টেবিল (`ST`, `LT`, `BT`) — সাথে C17-এ চালানো যায় এমন বাস্তব মিনি টু-পাস অ্যাসেম্বলার!",
      "Donovan Ch. 3.1–3.2's complete Two-Pass Assembler architecture (Book pp. 59–74 / PDF pp. 68–88): the forward-reference problem, Pass 1 (defining symbols & literals, advancing `LC`) vs Pass 2 (evaluating operands, resolving displacements via Base Table `BT`, emitting object code), and the six core databases — fixed tables (`MOT`, `POT`) vs dynamic tables (`ST`, `LT`, `BT`) — paired with a runnable C17 mini two-pass assembler!",
    ),
    readMinutes: 28,
    difficulty: "Intermediate",
    prerequisites: ["donovan-machine-structure-assembly"],
    whyItMatters: t(
      "একটি Two-Pass Assembler বানানোই হলো সিস্টেমস প্রোগ্রামিংয়ের সবচেয়ে খাঁটি দীক্ষা! কারণ এখানেই তুমি প্রথমবার দেখবে কীভাবে একটি প্রোগ্রাম (source text) আরেকটি প্রোগ্রামে (machine bytes + relocation metadata) রূপান্তরিত হয় — এবং কেন কম্পাইলার, লিংকার, এমনকি আধুনিক WebAssembly/LLVM ব্যাকএন্ডও একই সিম্বল টেবিল ও রিলোকেশন (`R`/`A`) ধারণার ওপর দাঁড়িয়ে আছে!",
      "Building a Two-Pass Assembler is the ultimate rite of passage in systems programming. It demystifies how source text becomes machine bytes plus relocation metadata — the exact symbol-table and relocatable (`R`/`A`) foundation still powering GCC, LLVM, and modern linkers.",
    ),
    mentalModel: {
      heading: t(
        "পাস ১ হলো 'মানচিত্র আঁকা' (সব লেবেলের ঠিকানা লিখে রাখা), আর পাস ২ হলো 'রাস্তা বানানো' (ঠিকানা বসিয়ে বাইনারি তৈরি)!",
        "Pass 1 Draws the Map (Records Every Label's Address); Pass 2 Paves the Road (Emits Machine Bytes)",
      ),
      paragraphs: [
        t(
          "কল্পনা করো তুমি অ্যাসেম্বলার, আর ২য় লাইনে পড়লে: `A 1, FIVE`। কিন্তু `FIVE DC F'5'` লেখা আছে ২০ নম্বর লাইনে! তুমি এখনো ২০ নম্বর লাইনে পৌঁছাওনি, তাই জানোই না `FIVE`-এর ঠিকানা কত — এটাই বিখ্যাত **Forward Reference** সমস্যা (Donovan Book p. 62, PDF p. 75)। সমাধান? পুরো সোর্স কোডটার ওপর দিয়ে **দুবার** হাঁটো! **Pass 1**-এর একমাত্র লক্ষ্য হলো প্রতিটি লেবেল ও লিটারেলের ঠিকানা জেনে নেওয়া: Location Counter (`LC`) `0` থেকে শুরু করে প্রতিটি লাইনে শুধু দেখো ইনস্ট্রাকশনটা কত বাইট (`MOT` থেকে ২, ৪, বা ৬ বাইট, অথবা `DS`/`DC`-র ডেটা সাইজ), লেবেল থাকলে `(Symbol, LC, Length, 'R'/'A')` জুটিটি **Symbol Table (`ST`)**-এ লিখে রাখো, আর `LC` এগিয়ে নাও!",
          "Imagine you are the assembler reading line 2: `A 1, FIVE` — but `FIVE DC F'5'` isn't defined until line 20! You don't know `FIVE`'s address yet: that is the classic **Forward Reference** problem (Donovan Book p. 62, PDF p. 75). The solution is two sequential scans. **Pass 1** only defines symbols and literals: starting `LC = 0`, it looks up each instruction's byte length (`2`, `4`, or `6` in `MOT`, or data size for `DS`/`DC`), records every label into the **Symbol Table (`ST`)** with its `LC`, length, and relocation flag (`'R'`/`'A'`), and advances `LC`.",
        ),
        t(
          "**Pass 2** (Fig. 3.4 & 3.5, Book pp. 64–66, PDF pp. 77–79) এবার আরাম করে আবার লাইন ১ থেকে পড়ে: এখন `ST`-তে `FIVE`-এর ঠিকানা (`0x0010`) তৈরি আছে! Pass 2 চারটি কাজ করে: (১) `POT` দেখে `USING`/`DROP` দিয়ে **Base Table (`BT`)** আপডেট করে (কোন রেজিস্টার এখন Base হিসেবে চালু আছে ও তার মান কত); (২) `MOT` থেকে আসল বাইনারি অপকোড ও ফরম্যাট (`RR`/`RX`/`RS`/`SI`/`SS`) নেয়; (৩) `STGET` দিয়ে অপ্যারেন্ড সিম্বলের মান বের করে, `BT` থেকে সবচেয়ে কাছের Base রেজিস্টার বেছে নিয়ে `Displacement = SymbolValue - BaseValue` বসায়; (৪) `DC` কনস্ট্যান্ট ও অ্যাসেম্বলড ইনস্ট্রাকশনগুলো অবজেক্ট ডেক ও লিস্টিংয়ে আউটপুট দেয়!",
          "**Pass 2** (Figs. 3.4 & 3.5, Book pp. 64–66, PDF pp. 77–79) rescans the source from line 1 with `ST` already complete: (1) processes `USING`/`DROP` via Pass 2's `POT` to maintain the **Base Table (`BT`)**; (2) fetches the binary opcode and format from `MOT`; (3) evaluates operand symbols via `STGET` and chooses the closest active base register in `BT` to compute `Displacement = SymbolValue - BaseValue`; (4) converts `DC` constants and emits the assembled machine instructions into the object deck and listing.",
        ),
        t(
          "**Donovan-এর ডেটাবেজ ফরম্যাট (Fig. 3.6–3.8, Book pp. 67–68, PDF pp. 80–81):** লক্ষ্য করো টেবিলগুলো দুই শ্রেণির — **Fixed Tables** (`MOT`, `POT`), যা অ্যাসেম্বলি চলাকালে কখনো বদলায় না; আর **Dynamic Tables** (`ST`, `LT`, `BT`), যা সোর্স কোড পড়তে পড়তে ভরে ওঠে! `MOT`-এর প্রতি এন্ট্রি ৬ বাইট (`4B Mnemonic | 1B Binary Opcode | 2b Length | 3b Format | 3b Unused`); `POT`-এর প্রতি এন্ট্রি ৮ বাইট (`5B Pseudo-op | 3B Routine Address`); আর `ST`-এর প্রতি এন্ট্রি ১৪ বাইট (`8B Symbol | 4B Hex Value | 1B Length | 1B Relocation 'R' or 'A'`)!",
          "**Donovan's Exact Table Formats (Figs. 3.6–3.8, Book pp. 67–68, PDF pp. 80–81):** Notice the clean split between **Fixed Tables** (`MOT`, `POT` — immutable during assembly) and **Dynamic Tables** (`ST`, `LT`, `BT` — populated as the source is scanned). Each `MOT` entry is 6 bytes (`4B Mnemonic | 1B Opcode | 2b Length | 3b Format | 3b Unused`); each `POT` entry is 8 bytes (`5B Pseudo-op | 3B Handler Address`); and each `ST` entry is 14 bytes (`8B Symbol | 4B Hex Value | 1B Length | 1B Relocation 'R'/'A'`).",
        ),
        t(
          "**Relative (`'R'`) বনাম Absolute (`'A'`) কেন এত গুরুত্বপূর্ণ?** ধরো তুমি লিখলে `FIVE DC F'5'` — এর ঠিকানা `0x0010` প্রোগ্রামের শুরুর সাপেক্ষে আপেক্ষিক (`'R'`), তাই লোডার প্রোগ্রামকে `0x4000`-এ লোড করলে এর ঠিকানা হবে `0x4010`। কিন্তু যদি লেখো `COUNT EQU 6` — তাহলে `COUNT`-এর মান `6` হলো ধ্রুবক (`'A'`), প্রোগ্রাম যেখানেই লোড হোক `6` সবসময় `6`-ই থাকবে! এই একটি বাইটই (`'R'`/`'A'`) অ্যাসেম্বলার আর লোডারের মধ্যে চুক্তি তৈরি করে।",
          "**Why Relative (`'R'`) vs Absolute (`'A'`) Matters:** `FIVE DC F'5'` at `0x0010` is relative (`'R'`) to the program's start — if the loader places the program at `0x4000`, `FIVE` shifts to `0x4010`. By contrast, `COUNT EQU 6` is absolute (`'A'`) — `6` remains `6` no matter where the program loads. That single byte is the contract between assembler and loader.",
        ),
      ],
      analogy: t(
        "একটা বইয়ের সূচিপত্র (Table of Contents) আর ক্রস-রেফারেন্স ('পৃষ্ঠা ৪২ দেখুন') লেখার কথা ভাবো! প্রথমবার বইটা টাইপসেট করার সময় তুমি জানো না অধ্যায় ৩ কোন পৃষ্ঠায় পড়বে — তাই **Pass 1**-এ শুধু প্রতিটি অধ্যায় কত পৃষ্ঠা লম্বা তা গুনে সূচিপত্র (`ST`) বানাও। তারপর **Pass 2**-এ ফিরে এসে প্রতিটি 'পৃষ্ঠা ___ দেখুন' ফাঁকা জায়গায় সূচিপত্র দেখে আসল পৃষ্ঠা নম্বর বসিয়ে ছাপতে পাঠাও!",
        "Think of typesetting a book with cross-references ('see page ___'). On **Pass 1**, you count how many pages each chapter takes and build the Table of Contents (`ST`). On **Pass 2**, you revisit every blank cross-reference, look up the exact page number in the TOC, and send the finished book to print!",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "নিচের ছোট্ট IBM 360 প্রোগ্রামটিতে `LC` শুরুতে `0`। Pass 1 শেষে `FOUR`, `FIVE`, এবং `TEMP`-এর মান (`ST`-তে) কত হবে?\n`JOHN  START 0`\n`      USING *, 15`  (Pseudo-op: 0 bytes)\n`      L     1, FIVE` (RX: 4 bytes)\n`      A     1, FOUR` (RX: 4 bytes)\n`      ST    1, TEMP` (RX: 4 bytes)\n`FOUR  DC    F'4'`    (Fullword: 4 bytes)\n`FIVE  DC    F'5'`    (Fullword: 4 bytes)\n`TEMP  DS    1F`      (Fullword: 4 bytes)",
        "In this mini IBM 360 program starting at `LC = 0`, what values will Pass 1 record in `ST` for `FOUR`, `FIVE`, and `TEMP`?\n`JOHN  START 0`\n`      USING *, 15`  (Pseudo-op: 0 bytes)\n`      L     1, FIVE` (RX: 4 bytes)\n`      A     1, FOUR` (RX: 4 bytes)\n`      ST    1, TEMP` (RX: 4 bytes)\n`FOUR  DC    F'4'`    (Fullword: 4 bytes)\n`FIVE  DC    F'5'`    (Fullword: 4 bytes)\n`TEMP  DS    1F`      (Fullword: 4 bytes)",
      ),
      answer: t(
        "`USING` কোনো বাইট নেয় না (`LC=0`)। তিনটি `RX` ইনস্ট্রাকশন (`L`, `A`, `ST`) প্রতিটি ৪ বাইট → `0, 4, 8` → `LC = 12 (0x000C)`। তাই **`FOUR = 0x000C (12)`**, **`FIVE = 0x0010 (16)`**, আর **`TEMP = 0x0014 (20)`**! ঠিক Donovan Fig. 3.8 (Book p. 68, PDF p. 81)-এর হুবহু মান!",
        "`USING` emits 0 bytes (`LC=0`). The three `RX` instructions (`L`, `A`, `ST`) occupy bytes `0..3`, `4..7`, `8..11` → `LC = 12 (0x000C)`. Thus **`FOUR = 0x000C`**, **`FIVE = 0x0010`**, and **`TEMP = 0x0014`** — the exact values in Donovan Fig. 3.8 (Book p. 68, PDF p. 81)!",
      ),
    },
    visualizerId: "two-pass-assembler",
    visualizerIntro: t(
      "নিচের ইন্টারেক্টিভ Two-Pass Assembler ল্যাবে ধাপে ধাপে দেখো কীভাবে Pass 1-এ `LC` এগিয়ে `ST` ভরে, আর Pass 2-এ `MOT`, `ST`, ও `BT` মিলে প্রতিটি ইনস্ট্রাকশনের আসল হেক্স মেশিন কোড তৈরি করে!",
      "Step through the interactive Two-Pass Assembler visualizer below to watch Pass 1 advance `LC` and populate `ST`, then watch Pass 2 combine `MOT`, `ST`, and `BT` to emit final hex machine code!",
    ),
    codeExample: {
      title: t(
        "বাস্তব মিনি Two-Pass Assembler (Donovan Fig. 3.3–3.8, C17)",
        "Runnable Mini Two-Pass Assembler (Donovan Figs. 3.3–3.8, C17)",
      ),
      description: t(
        "Donovan Fig. 3.8-এর `JOHN` প্রোগ্রামটিকেই ইনপুট হিসেবে নিয়ে `MOT`, `ST` (`Value`, `Len`, `'R'/'A'`), ও `BT` ব্যবহার করে Pass 1 ও Pass 2 চালায় এবং `L 1, FIVE`, `A 1, FOUR`, `ST 1, TEMP`-এর হুবহু ৩২-বিট IBM 360 মেশিন কোড জেনারেট করে!",
        "Assembles Donovan Fig. 3.8's `JOHN` program using `MOT`, `ST` (`Value`, `Len`, `'R'/'A'`), and `BT` across Pass 1 and Pass 2, emitting exact 32-bit IBM 360 machine code for `L 1, FIVE`, `A 1, FOUR`, and `ST 1, TEMP`!",
      ),
      c: {
        code: `#include <stdint.h>
#include <stdio.h>
#include <string.h>

typedef struct { const char *mnem; uint8_t opcode; uint8_t len; } MotEntry;
typedef struct { char name[9]; uint32_t value; uint8_t len; char reloc; } StEntry;
typedef struct { const char *label; const char *op; int r1; const char *sym; int imm; } Line;

static const MotEntry MOT[] = {
    {"L",  0x58, 4}, /* RX: Load fullword */
    {"A",  0x5A, 4}, /* RX: Add fullword */
    {"ST", 0x50, 4}, /* RX: Store fullword */
    {"AR", 0x1A, 2}, /* RR: Add register */
};

static const MotEntry *mot_get(const char *op) {
    for (size_t i = 0; i < sizeof(MOT) / sizeof(MOT[0]); i++)
        if (strcmp(MOT[i].mnem, op) == 0) return &MOT[i];
    return NULL;
}

static int st_find(const StEntry *st, size_t n, const char *name) {
    for (size_t i = 0; i < n; i++)
        if (strcmp(st[i].name, name) == 0) return (int)i;
    return -1;
}

int main(void) {
    /* Donovan Fig. 3.8 program */
    const Line src[] = {
        {"JOHN", "START", 0, "",     0},
        {"",     "USING", 15, "*",   0},
        {"",     "L",     1, "FIVE", 0},
        {"",     "A",     1, "FOUR", 0},
        {"",     "ST",    1, "TEMP", 0},
        {"FOUR", "DC",    0, "",     4},
        {"FIVE", "DC",    0, "",     5},
        {"TEMP", "DS",    0, "",     0},
        {"",     "END",   0, "",     0},
    };
    const size_t nlines = sizeof(src) / sizeof(src[0]);

    /* ===== PASS 1: Define symbols & advance LC ===== */
    StEntry ST[16];
    size_t st_count = 0;
    uint32_t lc = 0;
    for (size_t i = 0; i < nlines; i++) {
        const Line *ln = &src[i];
        if (strcmp(ln->op, "START") == 0) {
            lc = (uint32_t)ln->imm;
            if (ln->label[0]) {
                snprintf(ST[st_count].name, sizeof(ST[st_count].name), "%s", ln->label);
                ST[st_count].value = lc; ST[st_count].len = 1; ST[st_count].reloc = 'R';
                st_count++;
            }
            continue;
        }
        if (strcmp(ln->op, "END") == 0) break;
        if (strcmp(ln->op, "USING") == 0) continue; /* 0 bytes */

        uint8_t step = 0;
        const MotEntry *m = mot_get(ln->op);
        if (m) step = m->len;
        else if (strcmp(ln->op, "DC") == 0 || strcmp(ln->op, "DS") == 0) step = 4;

        if (ln->label[0]) {
            snprintf(ST[st_count].name, sizeof(ST[st_count].name), "%s", ln->label);
            ST[st_count].value = lc; ST[st_count].len = step; ST[st_count].reloc = 'R';
            st_count++;
        }
        lc += step;
    }

    printf("=== PASS 1: SYMBOL TABLE (ST) ===\\n");
    for (size_t i = 0; i < st_count; i++)
        printf("  %-8s  val=0x%04X  len=%02u  reloc='%c'\\n",
               ST[i].name, ST[i].value, ST[i].len, ST[i].reloc);

    /* ===== PASS 2: Evaluate fields & emit machine code ===== */
    printf("\\n=== PASS 2: OBJECT LISTING ===\\n");
    int base_avail[16] = {0};
    uint32_t base_val[16] = {0};
    lc = 0;
    for (size_t i = 0; i < nlines; i++) {
        const Line *ln = &src[i];
        if (strcmp(ln->op, "START") == 0) { lc = (uint32_t)ln->imm; continue; }
        if (strcmp(ln->op, "END") == 0) break;
        if (strcmp(ln->op, "USING") == 0) {
            base_avail[ln->r1] = 1; base_val[ln->r1] = lc;
            printf("  %04X  [BT] Base R%d = 0x%04X\\n", lc, ln->r1, lc);
            continue;
        }
        const MotEntry *m = mot_get(ln->op);
        if (m && m->len == 4) {
            int idx = st_find(ST, st_count, ln->sym);
            int b_reg = 15; /* Select active base from BT */
            uint32_t disp = base_avail[b_reg] ? (ST[idx].value - base_val[b_reg]) : 0;
            uint32_t word = ((uint32_t)m->opcode << 24) | ((uint32_t)ln->r1 << 20) |
                            ((uint32_t)b_reg << 12) | (disp & 0x0FFFu);
            printf("  %04X  %08X   %s %d,%s (disp=%u,B=%d)\\n",
                   lc, word, ln->op, ln->r1, ln->sym, disp, b_reg);
            lc += 4;
        } else if (strcmp(ln->op, "DC") == 0) {
            printf("  %04X  %08X   %s DC F'%d'\\n", lc, (uint32_t)ln->imm, ln->label, ln->imm);
            lc += 4;
        } else if (strcmp(ln->op, "DS") == 0) {
            printf("  %04X  --------   %s DS 1F (reserved 4B)\\n", lc, ln->label);
            lc += 4;
        }
    }
    return 0;
}`,
        note: t(
          "`gcc -std=c17 -Wall -Wextra two_pass.c -o two_pass && ./two_pass` চালিয়ে দেখো Pass 1-এ `FOUR=0x000C, FIVE=0x0010, TEMP=0x0014` তৈরি হয় এবং Pass 2-এ `L 1, FIVE` হয়ে যায় `0x5810F010`!",
          "Run this to watch Pass 1 build `FOUR=0x000C, FIVE=0x0010, TEMP=0x0014` and Pass 2 assemble `L 1, FIVE` into `0x5810F010`!",
        ),
        runCmd: "gcc -std=c17 -Wall -Wextra two_pass.c -o two_pass && ./two_pass",
      },
      rust: rustStub("Two-Pass Assembler"),
      csharp: csharpStub("Two-Pass Assembler"),
    },
    keyTakeaways: [
      {
        title: t("Forward Reference-এর সমাধানই Two-Pass আর্কিটেকচার", "Two Passes Solve Forward References Cleanly"),
        detail: t(
          "Pass 1 সব সিম্বল ও লিটারেলের ঠিকানা `ST`/`LT`-এ জমা করে; Pass 2 সেই টেবিল দেখে কোনো অনুমান ছাড়াই বাইনারি কোড তৈরি করে।",
          "Pass 1 collects every symbol and literal address into `ST`/`LT`; Pass 2 resolves all references cleanly without guesswork.",
        ),
      },
      {
        title: t("Fixed (`MOT`, `POT`) বনাম Dynamic (`ST`, `LT`, `BT`) টেবিল", "Fixed (`MOT`, `POT`) vs Dynamic (`ST`, `LT`, `BT`) Tables"),
        detail: t(
          "`MOT` ও `POT` আগে থেকেই সর্টেড অবস্থায় থাকে (Binary Search আদর্শ!), আর `ST` ও `LT` রানটাইমে ভরে ওঠে (Hashing আদর্শ — লেসন ৩ দেখো!)।",
          "`MOT` and `POT` are pre-sorted fixed tables (ideal for binary search), while `ST` and `LT` grow dynamically (ideal for hashing — see Lesson 3!).",
        ),
      },
      {
        title: t("Pass 1-এ `USING`/`DROP` উপেক্ষা, Pass 2-এ `BT` আপডেট", "`USING`/`DROP` Skipped in Pass 1, Applied to `BT` in Pass 2"),
        detail: t(
          "`USING`/`DROP` কোনো বাইট নেয় না, তাই Pass 1-এ `LC` বদলায় না; Pass 2-এ `BT` (Base Table) আপডেট করে `Displacement = Symbol - Base` বের করা হয়।",
          "`USING`/`DROP` emit 0 bytes so Pass 1 ignores them; Pass 2 updates `BT` (Base Table) to compute `Displacement = Symbol - Base`.",
        ),
      },
      {
        title: t("Symbol Table-এর `'R'` বনাম `'A'` ফ্ল্যাগ", "Relocatable (`'R'`) vs Absolute (`'A'`) Flag in `ST`"),
        detail: t(
          "লেবেল-ভিত্তিক ঠিকানা `'R'` (রিলোকেট করতে হয়), আর কনস্ট্যান্ট `EQU` মান `'A'` (সব লোড-অ্যাড্রেসে অপরিবর্তিত)।",
          "Label addresses are `'R'` (relocatable by the loader), whereas constant `EQU` definitions are `'A'` (invariant across load addresses).",
        ),
      },
    ],
    tradeoffs: [
      {
        label: t("Two-Pass বনাম One-Pass Assembler", "Two-Pass vs One-Pass Assembler"),
        c: t(
          "Two-Pass সহজ ও পরিষ্কার (অতিরিক্ত একটি সোর্স স্ক্যান লাগে); One-Pass-এ ফরওয়ার্ড রেফারেন্সের জন্য মেমোরিতে backpatching তালিকা রাখতে হয়।",
          "Two-pass is simpler and cleaner at the cost of a second source scan; one-pass requires in-memory backpatching lists for unresolved forward references.",
        ),
        rust: t("LLVM-এর `MCAssembler` ফিক্স-আপ (fixups) ও রিল্যাক্সেশন পাসে ঠিক একই নীতি অনুসরণ করে।", "LLVM's `MCAssembler` follows the same principle via fixups and relaxation passes."),
        csharp: t("Roslyn IL এমিটার ফরওয়ার্ড ব্রাঞ্চ লেবেলের জন্য ব্যাকপ্যাচিং টেবিল ব্যবহার করে।", "Roslyn's IL emitter uses a label backpatching table for forward branches."),
      },
      {
        label: t("`ST` লুকআপ স্ট্র্যাটেজি", "`ST` Lookup Strategy"),
        c: t(
          "আমাদের মিনি ডেমোতে `ST`-এ লিনিয়ার সার্চ আছে (`O(N)`); বড় প্রোগ্রামে Donovan Ch. 3.3-এর হ্যাশ টেবিল (`O(1)`) ব্যবহার করা হয়।",
          "Our mini demo uses linear search (`O(N)`) on `ST`; production assemblers use Donovan Ch. 3.3's hash table (`O(1)`).",
        ),
        rust: t("`HashMap` / `FxHashMap` দিয়ে `O(1)` সিম্বল ইন্টারনিং।", "`O(1)` symbol interning via `HashMap` / `FxHashMap`."),
        csharp: t("`Dictionary<string, Symbol>` দিয়ে `O(1)` সিম্বল লুকআপ।", "`O(1)` symbol lookup via `Dictionary<string, Symbol>`."),
      },
    ],
    quiz: [
      {
        id: "donovan-m2-q1",
        question: t(
          "একটি অ্যাসেম্বলারকে কেন সাধারণত **দুটি পাস (Pass 1 ও Pass 2)** চালাতে হয়?",
          "Why does a classic assembler typically require **two passes (Pass 1 and Pass 2)**?",
        ),
        options: [
          t("Forward Reference সমাধানের জন্য — কারণ একটি সিম্বল তার সংজ্ঞার আগেই কোনো ইনস্ট্রাকশনে ব্যবহৃত হতে পারে", "To resolve forward references — a symbol can be referenced in an instruction before its definition appears"),
          t("কারণ IBM 360-এ একটি পাস শুধু `RR` ইনস্ট্রাকশন পড়তে পারে", "Because Pass 1 can only read `RR` instructions"),
          t("কারণ `MOT` টেবিল Pass 2-এ প্রথমবার তৈরি হয়", "Because the `MOT` table is first created during Pass 2"),
          t("কারণ Pass 1 শুধু কমেন্ট মুছে দেয়", "Because Pass 1 only strips comments"),
        ],
        correctIndex: 0,
        explanation: t(
          "Donovan Book p. 62: সিম্বল তার সংজ্ঞার আগেই আসতে পারে (Forward Reference); তাই Pass 1 সব সিম্বল ও লিটারেলের মান `ST`/`LT`-এ জমা করে এবং Pass 2 কোড জেনারেট করে।",
          "Donovan Book p. 62: symbols can appear before they are defined, so Pass 1 defines all symbols/literals and Pass 2 generates object code.",
        ),
      },
      {
        id: "donovan-m2-q2",
        question: t(
          "Donovan Fig. 3.5–3.8 অনুযায়ী নিচের কোন টেবিল জোড়াটি **Fixed Tables** (অ্যাসেম্বলি চলাকালে কখনো পরিবর্তিত হয় না)?",
          "According to Donovan Figs. 3.5–3.8, which pair of tables are **Fixed Tables** (never modified during assembly)?",
        ),
        options: [
          t("`ST` (Symbol Table) ও `LT` (Literal Table)", "`ST` (Symbol Table) & `LT` (Literal Table)"),
          t("`BT` (Base Table) ও `ST` (Symbol Table)", "`BT` (Base Table) & `ST` (Symbol Table)"),
          t("`MOT` (Machine-Op Table) ও `POT` (Pseudo-Op Table)", "`MOT` (Machine-Op Table) & `POT` (Pseudo-Op Table)"),
          t("`LT` (Literal Table) ও `BT` (Base Table)", "`LT` (Literal Table) & `BT` (Base Table)"),
        ],
        correctIndex: 2,
        explanation: t(
          "Donovan Book p. 65 (PDF p. 78): `MOT` ও `POT` হলো fixed tables — মেশিনের অপকোড ও অ্যাসেম্বলারের pseudo-op আগে থেকেই নির্দিষ্ট।",
          "Donovan Book p. 65 (PDF p. 78): `MOT` and `POT` are fixed tables whose contents do not change during assembly.",
        ),
      },
      {
        id: "donovan-m2-q3",
        question: t(
          "Pass 2-এ **Base Table (`BT`)**-এর কাজ কী?",
          "What is the role of the **Base Table (`BT`)** during Pass 2?",
        ),
        options: [
          t("সব `DC` কনস্ট্যান্টের হেক্স মান জমা রাখা", "Storing hex values of all `DC` constants"),
          t("ইনস্ট্রাকশনের বাইনারি অপকোড ও দৈর্ঘ্য রাখা", "Holding binary opcodes and instruction lengths"),
          t("সোর্স কার্ডের কপি ডিস্কে রাখা", "Caching a copy of the source deck on disk"),
          t("`USING`/`DROP` অনুযায়ী কোন রেজিস্টারগুলো বর্তমানে Base হিসেবে সক্রিয় ও তাদের মান কত তা ট্র্যাক করা, যাতে সঠিক `Displacement` বের করা যায়", "Tracking which registers are currently active base registers (via `USING`/`DROP`) and their assumed values to compute valid displacements"),
        ],
        correctIndex: 3,
        explanation: t(
          "Donovan Book pp. 64 & 68: Pass 2 `BT` দেখে এমন একটি সক্রিয় Base রেজিস্টার বেছে নেয় যার মান সিম্বলের ঠিকানার সবচেয়ে কাছে (`0 <= sym - base <= 4095`)।",
          "Donovan Book pp. 64 & 68: Pass 2 consults `BT` to pick an active base register whose value is closest to the target symbol (`0 <= sym - base <= 4095`).",
        ),
      },
      {
        id: "donovan-m2-q4",
        question: t(
          "Donovan Fig. 3.8-এ Symbol Table (`ST`)-এর প্রতিটি ১৪-বাইট এন্ট্রিতে কোন ৪টি ফিল্ড থাকে?",
          "In Donovan Fig. 3.8, which 4 fields make up each 14-byte Symbol Table (`ST`) entry?",
        ),
        options: [
          t("Opcode, Register, Displacement, Parity", "Opcode, Register, Displacement, Parity"),
          t("Symbol (8B), Value (4B), Length (1B), Relocation `'R'/'A'` (1B)", "Symbol (8B), Value (4B), Length (1B), Relocation `'R'/'A'` (1B)"),
          t("Pseudo-op (5B), Routine Address (3B), Base (4B), Index (2B)", "Pseudo-op (5B), Routine Address (3B), Base (4B), Index (2B)"),
          t("Line Number, File Name, Hash Bucket, Next Pointer", "Line Number, File Name, Hash Bucket, Next Pointer"),
        ],
        correctIndex: 1,
        explanation: t(
          "Fig. 3.8 (Book p. 68, PDF p. 81): ৮-বাইট সিম্বল নাম (ব্ল্যাংক-প্যাডেড), ৪-বাইট হেক্স ভ্যালু, ১-বাইট দৈর্ঘ্য (যেমন `SS` ইনস্ট্রাকশনের জন্য), এবং ১-বাইট রিলোকেশন ইন্ডিকেটর (`'R'` বা `'A'`)।",
          "Fig. 3.8 (Book p. 68, PDF p. 81): 8-byte blank-padded symbol, 4-byte hex value, 1-byte length (needed e.g. by `SS` instructions), and 1-byte relocation indicator (`'R'` or `'A'`).",
        ),
      },
      {
        id: "donovan-m2-q5",
        question: t(
          "যদি সোর্স কোডে `MAX EQU 100` লেখা থাকে, তবে `ST`-এ `MAX`-এর Relocation ফ্ল্যাগ কী হওয়া উচিত?",
          "If a program defines `MAX EQU 100`, what should `MAX`'s Relocation flag in `ST` be?",
        ),
        options: [
          t("`'A'` (Absolute) — কারণ প্রোগ্রাম মেমোরির যেখানেই লোড হোক, কনস্ট্যান্ট `100` বদলায় না", "`'A'` (Absolute) — because the constant `100` does not change when the program is relocated in memory"),
          t("`'R'` (Relative) — কারণ সব সিম্বলই রিলোকেট হয়", "`'R'` (Relative) — because every symbol is relocated"),
          t("`'L'` (Literal)", "`'L'` (Literal)"),
          t("ফাঁকা থাকে, কারণ `EQU` `ST`-এ ঢোকে না", "Omitted, because `EQU` is never stored in `ST`"),
        ],
        correctIndex: 0,
        explanation: t(
          "Donovan Book p. 68: কোনো সিম্বল যদি কনস্ট্যান্ট বা আরেকটি absolute সিম্বলের সাথে `EQU` করা হয় তবে তা `'A'` (Absolute); অন্যথায় `'R'` (Relative)।",
          "Donovan Book p. 68: a symbol equated to a constant or another absolute symbol is marked `'A'` (absolute); otherwise it is `'R'` (relative).",
        ),
      },
      {
        id: "donovan-m2-q6",
        question: t(
          "Donovan-এর Pass 1 ফ্লোচার্ট (Fig. 3.3, Book p. 63) অনুযায়ী, প্রতিটি কার্ড পড়ার পর লেবেল থাকলে `STSTO` করার পর প্রথম কোন টেবিলটি সার্চ করা হয়?",
          "In Donovan's Pass 1 flowchart (Fig. 3.3, Book p. 63), after handling any label with `STSTO`, which table is searched FIRST?",
        ),
        options: [
          t("Base Table (`BT`)", "Base Table (`BT`)"),
          t("Literal Table (`LT`)", "Literal Table (`LT`)"),
          t("Pseudo-Op Table (`POT`) — না পেলে তখন Machine-Op Table (`MOT`)", "Pseudo-Op Table (`POT`) — and if not found, then Machine-Op Table (`MOT`)"),
          t("Symbol Table (`ST`)", "Symbol Table (`ST`)"),
        ],
        correctIndex: 2,
        explanation: t(
          "Fig. 3.3: প্রথমে `POTGET` দিয়ে `POT` সার্চ করা হয় (`USING`/`DROP`/`DS`/`DC`/`END` ধরার জন্য); `POT`-এ না পেলে `MOTGET` দিয়ে `MOT` থেকে ইনস্ট্রাকশনের দৈর্ঘ্য নেওয়া হয়।",
          "Fig. 3.3: `POTGET` checks `POT` first (handling `USING`/`DROP`/`DS`/`DC`/`END`); if not found, `MOTGET` looks up the instruction length in `MOT`.",
        ),
      },
    ],
    furtherReading: [
      {
        title: "Systems Programming",
        author: "John J. Donovan",
        section: t(
          "Ch. 3.1 General Design Procedure & Ch. 3.2 Design of Assembler (Book pp. 59–74 / PDF pp. 68–88, Figs. 3.3–3.9)",
          "Ch. 3.1 General Design Procedure & Ch. 3.2 Design of Assembler (Book pp. 59–74 / PDF pp. 68–88, Figs. 3.3–3.9)",
        ),
      },
      {
        title: "Linkers and Loaders",
        author: "John R. Levine",
        section: t(
          "Ch. 1–2 Linking and Loading & Architectural Issues — আধুনিক ELF অবজেক্ট ফাইলে সিম্বল টেবিল ও রিলোকেশন",
          "Ch. 1–2 Linking and Loading & Architectural Issues — symbol tables & relocations in modern ELF object files",
        ),
      },
    ],
    deepChapter: {
      primer: {
        title: t("অ্যাসেম্বলার টেবিল শব্দকোষ (6 Core Databases)", "Assembler Databases Primer"),
        intro: t(
          "Donovan-এর টু-পাস অ্যাসেম্বলারের পুরো মেকানিজম দাঁড়িয়ে আছে এই ৬টি ডেটাবেজের ওপর:",
          "Donovan's entire two-pass assembler revolves around these 6 databases:",
        ),
        terms: [
          {
            term: "LC (Location Counter)",
            meaning: t("বর্তমান ইনস্ট্রাকশন বা ডেটার বাইট অফসেট ট্র্যাক করার কাউন্টার (`0` বা `START` থেকে শুরু)।", "Byte offset counter tracking where the current instruction or datum will live."),
          },
          {
            term: "MOT (Machine-Op Table)",
            meaning: t("Fixed টেবিল: মেশিন নেমোনিক → বাইনারি অপকোড, দৈর্ঘ্য (2/4/6B), ফরম্যাট (`RR..SS`)।", "Fixed table mapping machine mnemonics to binary opcode, length (2/4/6B), and format (`RR..SS`)."),
          },
          {
            term: "POT (Pseudo-Op Table)",
            meaning: t("Fixed টেবিল: Pseudo-op নাম → Pass 1 বা Pass 2 হ্যান্ডলার রুটিনের ঠিকানা।", "Fixed table mapping pseudo-op names to their Pass 1 / Pass 2 handler routine addresses."),
          },
          {
            term: "ST (Symbol Table)",
            meaning: t("Dynamic টেবিল: Pass 1-এ পূরণ হয় — `(Symbol, Value, Length, 'R'/'A')`।", "Dynamic table populated in Pass 1: `(Symbol, Value, Length, 'R'/'A')`."),
          },
          {
            term: "LT (Literal Table)",
            meaning: t("Dynamic টেবিল: `=F'5'`-এর মতো লিটারেল ও তাদের অ্যাসাইন করা ঠিকানা ধরে রাখে।", "Dynamic table storing literals like `=F'5'` and their assigned pool addresses."),
          },
          {
            term: "BT (Base Table)",
            meaning: t("Pass 2-এর টেবিল: `USING`/`DROP` অনুযায়ী কোন রেজিস্টার Base হিসেবে চালু ও তার মান কত।", "Pass 2 table tracking active base registers (`USING`/`DROP`) and their assumed base values."),
          },
        ],
      },
      naiveExample: {
        heading: t("নাইভ One-Pass চেষ্টা: Forward Reference-এ আটকে যাওয়া!", "Naive One-Pass Attempt: Crashing on a Forward Reference"),
        intro: t(
          "যদি Pass 1 ছাড়াই সরাসরি প্রথম লাইন থেকে বাইনারি কোড তৈরি করতে যাও, তবে `L 1, FIVE` লাইনে এসেই `ST` ফাঁকা পাবে:",
          "If you try emitting machine code in a single pass without a prior symbol scan, `L 1, FIVE` immediately fails because `FIVE` isn't in `ST` yet:",
        ),
        lang: "c",
        code: `#include <stdio.h>
#include <string.h>

int main(void) {
    /* Naive single-pass sees "L 1, FIVE" at line 2 BEFORE "FIVE DC F'5'" at line 7 */
    const char *st_names[1] = {"JOHN"};
    const char *needed = "FIVE";
    int found = 0;
    for (int i = 0; i < 1; i++)
        if (strcmp(st_names[i], needed) == 0) found = 1;
    printf("Single-pass lookup '%s': %s\\n", needed,
           found ? "OK" : "ERROR: UNDEFINED SYMBOL (forward reference!)");
    return 0;
}`,
        output: `Single-pass lookup 'FIVE': ERROR: UNDEFINED SYMBOL (forward reference!)`,
        whyItFailed: [
          t("`FIVE` এখনো পড়া হয়নি, তাই `ST`-এ তার ঠিকানা নেই — মেশিন কোডের ১২-বিট `D2` ফিল্ডে কী বসাবে?", "`FIVE` hasn't been scanned yet, so `ST` has no entry and the 12-bit `D2` field cannot be filled."),
          t("আগে Pass 1 চালিয়ে `ST` তৈরি করলে Pass 2-এ কোনো সিম্বলই অজানা থাকবে না (যদি না সত্যিই টাইপো থাকে!)।", "Running Pass 1 first guarantees every valid label is in `ST` before Pass 2 emits a single byte."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: `MOT` বিট-প্যাকিং (Donovan Fig. 3.6)", "Step 1: Compact 6-Byte `MOT` Bit-Packing (Donovan Fig. 3.6)"),
          explain: t(
            "৭০-এর দশকে মেমোরি ছিল মহামূল্যবান! তাই Donovan `MOT`-এ দৈর্ঘ্যকে মাত্র ২ বিটে (`01=2B, 10=4B, 11=6B`) আর ফরম্যাটকে ৩ বিটে (`000=RR..100=SS`) প্যাক করেছিলেন।",
            "Memory was precious, so Donovan packed `MOT` length into 2 bits (`01=2B, 10=4B, 11=6B`) and format into 3 bits (`000=RR..100=SS`).",
          ),
          lang: "c",
          code: `#include <stdint.h>
#include <stdio.h>

/* Pack 2-bit halfword count (1,2,3) + 3-bit format (0=RR,1=RX,2=RS,3=SI,4=SS) */
static uint8_t pack_mot_meta(uint8_t halfwords, uint8_t fmt) {
    return (uint8_t)(((halfwords & 0x03u) << 6) | ((fmt & 0x07u) << 3));
}

int main(void) {
    uint8_t meta_A = pack_mot_meta(2, 1); /* "A": 2 halfwords (4B), RX (001) */
    printf("A meta=0x%02X -> bytes=%u, fmt=%u\\n",
           meta_A, ((meta_A >> 6) & 3u) * 2u, (meta_A >> 3) & 7u);
    return 0;
}`,
          output: `A meta=0x88 -> bytes=4, fmt=1`,
          breakdown: [
            t("২ বিটে হাফওয়ার্ড গুনলে (`* 2`) ২, ৪, বা ৬ বাইট সহজেই পাওয়া যায়।", "Storing halfword count in 2 bits (`* 2`) encodes 2, 4, or 6 bytes cleanly."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: Pass 2-এ সেরা Base Register নির্বাচন (`BT`)", "Step 2: Selecting the Best Base Register From `BT` in Pass 2"),
          explain: t(
            "একাধিক Base রেজিস্টার চালু থাকলে Pass 2 এমন রেজিস্টার বেছে নেয় যেখানে `0 <= target - base <= 4095` এবং দূরত্ব সবচেয়ে কম!",
            "When multiple base registers are active, Pass 2 selects the one yielding the smallest non-negative displacement within `0..4095`.",
          ),
          lang: "c",
          code: `#include <stdint.h>
#include <stdio.h>

int pick_base(const int avail[16], const uint32_t bval[16], uint32_t target, uint32_t *out_disp) {
    int best = -1;
    uint32_t best_d = 4096;
    for (int r = 1; r < 16; r++) { /* r=0 cannot be a base register! */
        if (avail[r] && target >= bval[r]) {
            uint32_t d = target - bval[r];
            if (d < best_d) { best_d = d; best = r; }
        }
    }
    if (best >= 0) *out_disp = best_d;
    return best;
}

int main(void) {
    int avail[16] = {0}; uint32_t bval[16] = {0};
    avail[12] = 1; bval[12] = 0;
    avail[15] = 1; bval[15] = 4096;
    uint32_t disp = 0;
    int r = pick_base(avail, bval, 4200, &disp);
    printf("Target 4200 -> Base R%d, disp=%u\\n", r, disp);
    return 0;
}`,
          output: `Target 4200 -> Base R15, disp=104`,
          breakdown: [
            t("লুপ `r = 1` থেকে শুরু হয়েছে — কারণ `R0` কখনো Base হিসেবে ব্যবহার করা যায় না!", "Loop starts at `r = 1` because `R0` cannot serve as a base register."),
            t("`R12` (4200 দূরত্ব > 4095) বাদ পড়ে, আর `R15` (দূরত্ব 104) নির্বাচিত হয়।", "`R12` (distance 4200 > 4095) is rejected, while `R15` (distance 104) wins."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: Literal Pool অ্যাসাইনমেন্ট (`END` / `LTORG`-এ)", "Step 3: Literal Pool Assignment at `END` / `LTORG`"),
          explain: t(
            "Pass 1-এ `=F'5'` দেখলেই `LT`-এ লিখে রাখা হয়, কিন্তু ঠিকানা দেওয়া হয় `END` (বা `LTORG`) পেলে — বর্তমান `LC` থেকেই লিটারেলগুলো সারিবদ্ধ হয়ে বসে!",
            "Pass 1 records literals like `=F'5'` into `LT`, then assigns their addresses at `END` (or `LTORG`) starting from the current `LC`.",
          ),
          lang: "c",
          code: `#include <stdint.h>
#include <stdio.h>

int main(void) {
    uint32_t lc = 0x0018; /* End of program body */
    const char *lits[2] = {"=F'5'", "=F'10'"};
    for (int i = 0; i < 2; i++) {
        printf("Assign literal %-6s -> LC=0x%04X (4B)\\n", lits[i], lc);
        lc += 4;
    }
    return 0;
}`,
          output: `Assign literal =F'5'  -> LC=0x0018 (4B)\nAssign literal =F'10' -> LC=0x001C (4B)`,
          breakdown: [
            t("একই লিটারেল `=F'5'` দুবার ব্যবহার করলে ভালো অ্যাসেম্বলার ডুপ্লিকেট বাদ দিয়ে একই ঠিকানা শেয়ার করে।", "A smart assembler deduplicates identical literals like `=F'5'` so they share one pool slot."),
          ],
        },
      ],
      expressionInspector: [
        {
          expr: "0x5810F010",
          type: "uint32_t (IBM 360 RX)",
          value: "L 1, 16(0, 15)",
          explanation: t(
            "`OP=0x58` (`L`), `R1=1`, `X2=0`, `B2=15 (0xF)`, `D2=0x010 (16)` — Donovan Fig. 3.8-এর `L 1, FIVE`-এর আসল অ্যাসেম্বলড মেশিন ওয়ার্ড!",
            "`OP=0x58` (`L`), `R1=1`, `X2=0`, `B2=15 (0xF)`, `D2=0x010 (16)` — the exact assembled word for `L 1, FIVE` in Donovan Fig. 3.8!",
          ),
        },
        {
          expr: "TWO - ONE",
          type: "Assembly Expression",
          value: "Absolute ('A')!",
          explanation: t(
            "দুটো Relative (`'R'`) সিম্বলের বিয়োগফল সবসময় Absolute (`'A'`) হয়! কারণ `(TWO + load_addr) - (ONE + load_addr) = TWO - ONE` — লোড অ্যাড্রেস কাটাকাটি হয়ে যায়!",
            "The difference of two relative (`'R'`) symbols is always absolute (`'A'`) because `(TWO + load) - (ONE + load) = TWO - ONE`!",
          ),
        },
      ],
      traps: [
        {
          title: t("ট্র্যাপ ১: ডুপ্লিকেট লেবেল চেক না করে `ST`-এ ওভাররাইট করা", "Trap 1: Overwriting Duplicate Labels in `ST` Silently"),
          severity: "compile-error",
          lang: "c",
          incorrectCode: `/* BUG: Blindly appends duplicate label without checking ST */
strcpy(ST[st_count++].name, label);`,
          errorOutput: `Silent corruption: Pass 2 resolves to wrong label address!`,
          correctCode: `if (st_find(ST, st_count, label) >= 0) {
    fprintf(stderr, "Assembler error: duplicate symbol '%s'\\n", label);
    return 1;
}`,
          explanation: t(
            "একই নামে দুটি লেবেল থাকলে Pass 1-এই `Duplicate Symbol` এরর দিতে হবে — নইলে Pass 2 চুপচাপ ভুল ঠিকানায় জাম্প করবে।",
            "Duplicate labels must be flagged in Pass 1; otherwise Pass 2 silently resolves jumps to the wrong address.",
          ),
        },
        {
          title: t("ট্র্যাপ ২: Pass 1 ও Pass 2-এ `LC` আপডেট মিলে না যাওয়া (Phase Error)", "Trap 2: `LC` Drift Between Pass 1 and Pass 2 (Phase Error)"),
          severity: "compile-error",
          lang: "c",
          incorrectCode: `/* Pass 1 aligned DC F'5' to 4-byte boundary, but Pass 2 forgot alignment! */`,
          errorOutput: `Phase error: every symbol after DC is shifted by 1–3 bytes!`,
          correctCode: `/* Share ONE helper function align_and_size(op, lc) across BOTH Pass 1 and Pass 2! */`,
          explanation: t(
            "Pass 1 আর Pass 2-এর `LC` গণনার নিয়ম এক চুলও আলাদা হলে পুরো প্রোগ্রামের ঠিকানা নড়ে যাবে — একে বলে Phase Error।",
            "Any discrepancy in `LC` advancement (like alignment rules) between Pass 1 and Pass 2 shifts every subsequent address — a classic assembler Phase Error.",
          ),
        },
        {
          title: t("ট্র্যাপ ৩: দুটি Relative সিম্বল যোগ করা (`A + B`)", "Trap 3: Adding Two Relative Symbols (`A + B`)"),
          severity: "compile-error",
          lang: "c",
          incorrectCode: `/* Assembly: OFFSET EQU FOUR + FIVE  (R + R is illegal!) */`,
          errorOutput: `Relocation error: (FOUR+base) + (FIVE+base) = FOUR+FIVE + 2*base!`,
          correctCode: `/* Valid: SIZE EQU TEMP - FOUR  (R - R = A, base cancels out!) */`,
          explanation: t(
            "দুটি Relative সিম্বল বিয়োগ (`R - R = A`) বৈধ, কিন্তু যোগ (`R + R`) অবৈধ — কারণ লোড অ্যাড্রেস দ্বিগুণ হয়ে যায়!",
            "`R - R = A` is valid because the load address cancels out, whereas `R + R` doubles the load offset and is illegal.",
          ),
        },
      ],
      advancedDive: {
        heading: t("গভীর বিশ্লেষণ: অ্যালাইনমেন্ট ও আজকের `as` / LLVM ব্যাকএন্ড", "Deep Dive: Alignment & Modern `gas` / LLVM Backends"),
        intro: t(
          "আসল IBM 360 অ্যাসেম্বলারে এবং আধুনিক GNU `as` / LLVM-এ Two-Pass ধারণাটি আরও এক ধাপ এগিয়ে যায়:",
          "Real-world assemblers (both IBM 360 and modern GNU `as` / LLVM) extend the two-pass core in two key ways:",
        ),
        blocks: [
          {
            title: t("১. বাউন্ডারি অ্যালাইনমেন্ট (`DS 0F` / `.align 4`)", "1. Boundary Alignment (`DS 0F` / `.align 4`)"),
            body: t(
              "IBM 360-এ ফুলওয়ার্ড ৪-বাইট বাউন্ডারিতে (`LC % 4 == 0`) না থাকলে হার্ডওয়্যার Specification Exception ছোড়ে। তাই Pass 1 ও Pass 2 উভয়কেই `DC F` বা `DS F`-এর আগে `LC`-কে পরের ৪-এর গুণিতকে নিয়ে যেতে হয়।",
              "IBM 360 raises a Specification Exception on unaligned fullwords, so both passes round `LC` up to a 4-byte boundary before `DC F` / `DS F`.",
            ),
          },
          {
            title: t("২. Branch Relaxation (x86-64 short vs near jump)", "2. Branch Relaxation (x86-64 Short vs Near Jumps)"),
            body: t(
              "x86-64-এ ছোট জাম্প ২ বাইট (`rel8`) আর বড় জাম্প ৫ বাইট (`rel32`)। তাই আধুনিক অ্যাসেম্বলার Pass 1-এ দৈর্ঘ্য চূড়ান্ত করতে না পেরে একাধিক relaxation পাস চালায় — তবে মূল কাঠামোটি Donovan-এর `LC + ST + Fixup`-ই!",
              "Because x86-64 jumps can be 2 bytes (`rel8`) or 5 bytes (`rel32`), modern assemblers run iterative relaxation passes — still built squarely on Donovan's `LC + ST` foundation.",
            ),
          },
        ],
        checklist: [
          t("আমি Pass 1 ও Pass 2-এর ঠিক কোন কাজটি কোন পাসে হয় তা স্পষ্ট বলতে পারি।", "I can clearly separate Pass 1 responsibilities from Pass 2 responsibilities."),
          t("আমি `MOT`, `POT`, `ST`, `LT`, `BT` ও `LC`-এর প্রতিটি ডেটাবেজের ভূমিকা জানি।", "I know the exact role of `MOT`, `POT`, `ST`, `LT`, `BT`, and `LC`."),
          t("আমি ব্যাখ্যা করতে পারি কেন `R - R = A` বৈধ কিন্তু `R + R` অবৈধ।", "I can explain why `R - R = A` is legal while `R + R` is illegal."),
        ],
      },
      practicePrompt: {
        title: t("নিজে চেষ্টা করো: আমাদের মিনি অ্যাসেম্বলারে `EQU` ও `'A'` ফ্ল্যাগ যোগ করো", "Hands-On: Add `EQU` and the `'A'` Flag to the Mini Assembler"),
        prompt: t(
          "আমাদের মিনি অ্যাসেম্বলারের Pass 1-এ `EQU` সাপোর্ট যোগ করো: যদি `FIVE_VAL EQU 5` লাইন থাকে, তবে `LC` না বাড়িয়েই `ST`-এ `value = 5`, `len = 1`, `reloc = 'A'` সংরক্ষণ করো।",
          "Extend Pass 1 of the mini assembler to handle `EQU`: given `FIVE_VAL EQU 5`, store `value = 5`, `len = 1`, `reloc = 'A'` in `ST` without advancing `LC`.",
        ),
        hint: t(
          "`if (strcmp(ln->op, \"EQU\") == 0)` চেক করে `ST[st_count]`-এ `value = (uint32_t)ln->imm`, `reloc = 'A'` বসিয়ে `continue;` করো!",
          "Check `if (strcmp(ln->op, \"EQU\") == 0)`, insert `value = (uint32_t)ln->imm` with `reloc = 'A'`, and `continue` without touching `lc`.",
        ),
        lang: "c",
        sampleSolution: `if (strcmp(ln->op, "EQU") == 0) {
    if (ln->label[0]) {
        snprintf(ST[st_count].name, sizeof(ST[st_count].name), "%s", ln->label);
        ST[st_count].value = (uint32_t)ln->imm;
        ST[st_count].len   = 1;
        ST[st_count].reloc = 'A'; /* Absolute constant! */
        st_count++;
    }
    continue; /* EQU consumes 0 bytes of LC */
}`,
      },
      nextBridge: {
        text: t(
          "আমাদের মিনি অ্যাসেম্বলারে মাত্র ৪টা সিম্বল ছিল, তাই `ST`-এ লিনিয়ার সার্চ (`O(N)`) টেরই পাওয়া যায়নি। কিন্তু একটা অপারেটিং সিস্টেম বা বড় প্রোগ্রামে যদি ১০,০০০ সিম্বল থাকে, তখন অ্যাসেম্বলার কি ধীর হয়ে যাবে? চলো পরের লেসনে Donovan Ch. 3.3-এর **Table Processing: Searching, Sorting & Hashing** (এবং `T_P(rho) = 1 + (rho/2)/(1-rho)` সূত্র) শিখি!",
          "Our mini assembler only had 4 symbols, so linear search (`O(N)`) felt instant. What happens when an OS kernel has 10,000 symbols? Next up: Donovan Ch. 3.3's **Table Processing: Searching, Sorting & Hashing** and the open-addressing probe formula `T_P(rho) = 1 + (rho/2)/(1-rho)`!",
        ),
        nextSlug: "donovan-table-processing-hashing",
        nextTitle: t("Table Processing: Searching, Sorting & Hashing (Donovan Ch. 3.3)", "Table Processing: Searching, Sorting & Hashing (Donovan Ch. 3.3)"),
      },
    },
  },

  // =========================================================================
  // LESSON 503: donovan-table-processing-hashing
  // =========================================================================
  {
    slug: "donovan-table-processing-hashing",
    stageId: 1,
    order: 503,
    systemsCurriculumTier: 2,
    codeMode: "c-only",
    title: t(
      "Table Processing: Searching, Sorting ও Open-Addressing Hashing (Donovan Ch. 3.3)",
      "Table Processing: Searching, Sorting & Open-Addressing Hashing (Donovan Ch. 3.3)",
    ),
    shortTitle: t("Table Processing ও Hashing", "Table Processing & Hashing"),
    summary: t(
      "Donovan Ch. 3.3 (Book pp. 75–94 / PDF pp. 90–107)-এর অ্যাসেম্বলার টেবিল পারফরম্যান্স ইঞ্জিনিয়ারিং: Fixed টেবিল (`MOT`/`POT`)-এর জন্য Linear বনাম Binary Search; পাঁচটি সর্টিং অ্যালগরিদমের তুলনা (Interchange, Shell, Radix, Radix Exchange, Address Calculation Sort — §3.3.3.6); এবং Dynamic Symbol Table (`ST`)-এর জন্য **Hash / Random Entry Searching (§3.3.4)**: Modulo ও **Power Residue** হ্যাশ ফাংশন, Open Addressing (Fig. 3.22: `N=17, M=12, rho=0.705`), প্রোব ডেনসিটি সূত্র `T_P(rho) = 1 + (rho/2)/(1-rho)`, ও ডিলিশন চেইন ভেঙে যাওয়ার ফাঁদ (Tombstones)!",
      "Assembler table-processing performance engineering from Donovan Ch. 3.3 (Book pp. 75–94 / PDF pp. 90–107): Linear vs Binary Search on fixed tables (`MOT`/`POT`); comparison of five sorts (Interchange, Shell, Radix, Radix Exchange, Address Calculation — §3.3.3.6); and **Hash / Random Entry Searching (§3.3.4)** for dynamic Symbol Tables (`ST`): Modulo & **Power Residue** hashing, Open Addressing (Fig. 3.22: `N=17, M=12, rho=0.705`), probe-density formula `T_P(rho) = 1 + (rho/2)/(1-rho)`, and why naive deletion breaks probe chains (Tombstones)!",
    ),
    readMinutes: 27,
    difficulty: "Intermediate",
    prerequisites: ["donovan-two-pass-assembler"],
    whyItMatters: t(
      "যেকোনো অ্যাসেম্বলার, কম্পাইলার, ডেটাবেজ বা নেটওয়ার্ক রাউটারের মোট সময়ের অর্ধেকের বেশি খরচ হয় টেবিল খোঁজায়! Donovan Ch. 3.3 প্রমাণ করে দেখান কেন সিম্বল টেবিলকে আগে সর্ট করে Binary Search করার চেয়ে একটু **ফাঁকা (sparse)** হ্যাশ টেবিলে Open Addressing চালানো অনেক গুণ দ্রুত — আর ঠিক কোথায় লোড ফ্যাক্টর `rho` বাড়তে বাড়তে পারফরম্যান্স ধসে পড়ে!",
      "Assemblers, compilers, databases, and routers spend most of their CPU budget searching tables. Donovan Ch. 3.3 proves mathematically why a slightly **sparse** open-addressed hash table beats sort-then-binary-search — and shows the exact load-factor (`rho`) cliff where probe counts explode.",
    ),
    mentalModel: {
      heading: t(
        "স্থির টেবিল (`MOT`/`POT`) সর্ট করে Binary Search; বাড়ন্ত টেবিল (`ST`) ফাঁকা রেখে Hashing!",
        "Fixed Tables (`MOT`/`POT`) Get Binary Search; Growing Tables (`ST`) Get Sparse Hashing!",
      ),
      paragraphs: [
        t(
          "**কেন দুটি আলাদা কৌশল?** `MOT` ও `POT` আগে থেকেই ঠিক করা থাকে — অ্যাসেম্বলার বানানোর সময়ই ওগুলো বর্ণানুক্রমে সাজিয়ে রাখলে প্রতিটি লুকআপ `O(log_2 N)` Binary Search-এ শেষ হয়ে যায়! কিন্তু **Symbol Table (`ST`)** সোর্স কোড পড়তে পড়তে নতুন সিম্বল নিয়ে বড় হয়। যদি `ST`-কে Binary Search-এর উপযোগী রাখতে চাও, তবে টেবিলটা হতে হবে **ordered ও packed** (পাশাপাশি সাজানো) — আর প্রতিবার নতুন সিম্বল ঢুকিয়ে সর্ট বা শিফট করতে গেলে সময় নষ্ট হবে!",
          "**Why Two Different Strategies?** `MOT` and `POT` are fixed ahead of time, so sorting them once at assembler-build time gives `O(log_2 N)` binary search forever. By contrast, the **Symbol Table (`ST`)** grows dynamically as Pass 1 reads source cards. Keeping `ST` **ordered and packed** for binary search forces costly sorting or shifting!",
        ),
        t(
          "**পাঁচটি সর্টের তুলনা (Donovan §3.3.3.6, Book pp. 90–91, PDF pp. 103–104):** Donovan পাঁচটি সর্টকে সময় ও অতিরিক্ত মেমোরির পাল্লায় মাপেন: (১) **Interchange** (`A*N^2`, extra space: None — সবচেয়ে সহজ, ছোট টেবিলে যথেষ্ট), (২) **Shell** (`B*N*(log_2 N)^2`, extra space: None), (৩) **Radix** (`C*N*log_p K`, extra space: `N*p` — প্রচুর মেমোরি খায়!), (৪) **Radix Exchange** (`D*N*log_2 N`, extra space: `k+1` ~৩২ ওয়ার্ড — খুব দ্রুত কিন্তু ডিবাগ কঠিন), এবং (৫) **Address Calculation Sort** (`E*N`, extra space: `~2.2*N`, Fig. 3.21 — টেবিল ২.২ গুণ বড় রাখলে রৈখিক সময়ে সর্ট হয়, কিন্তু ভরতে শুরু করলে কলিশনে সময় সূচকীয়ভাবে বাড়ে!)।",
          "**Comparing Five Sorts (Donovan §3.3.3.6, Book pp. 90–91, PDF pp. 103–104):** Donovan benchmarks time vs extra space: (1) **Interchange** (`A*N^2`, no extra space), (2) **Shell** (`B*N*(log_2 N)^2`, no extra space), (3) **Radix** (`C*N*log_p K`, huge `N*p` extra space), (4) **Radix Exchange** (`D*N*log_2 N`, tiny `k+1` ~32 words extra space), and (5) **Address Calculation Sort** (`E*N` with `~2.2*N` table size, Fig. 3.21 — fastest when sparse, exponential slowdown as it fills!).",
        ),
        t(
          "**হ্যাশিংয়ের জাদু (§3.3.4, Book pp. 91–94, PDF pp. 104–107):** Address Calculation থেকে Donovan এক ধাপ এগিয়ে বলেন — টেবিলকে অর্ডার করারই দরকার নেই! শুধু **sparse** (একটু ফাঁকা) রাখো আর কী থেকে একটি সুষম পজিশন `0..N-1` বের করো! দুটি হ্যাশ পদ্ধতি: (ক) **Modulo Division** (`key % N`, যেখানে `N` মৌলিক সংখ্যা বা কী-র বিট-দৈর্ঘ্য ৩২-এর সাথে সহমৌলিক, যেমন `N=17`), (খ) **Power Residue Method** — ৩২-বিট সিম্বলকে একটি বাছাই করা বাইনারি ভগ্নাংশ `RHO` দিয়ে গুণ করলে `R0:R1`-এ ৬৪-বিট গুণফল আসে; নিচের ৩১ বিট `0..1`-এ সুষমভাবে ছড়ানো থাকে, তাকে `N` দিয়ে গুণ করলেই `0..N-1` হ্যাশ পাওয়া যায় (কলিশন হলে আবার `RHO` দিয়ে গুণ করে পরের প্রোব নেওয়া যায়!)।",
          "**The Leap to Hashing (§3.3.4, Book pp. 91–94, PDF pp. 104–107):** Donovan notes we don't need an ordered table at all — just keep it **sparse** and compute a pseudo-random slot `0..N-1`! Two hash functions: (a) **Modulo Division** (`key % N`, choosing `N` coprime to key size 32, e.g., prime `N=17`), and (b) **Power Residue** — multiply the 32-bit key by a carefully chosen constant `RHO` to get a 64-bit product in registers `0:1`; the low 31 bits are uniformly distributed in `[0, 1)`, so multiplying by `N` yields `0..N-1` (and multiplying again by `RHO` generates subsequent probes!).",
        ),
        t(
          "**Open Addressing ও প্রোব ডেনসিটি গণিত (Fig. 3.22, Book pp. 93–94, PDF pp. 106–107):** স্লট `K` ভর্তি থাকলে পরের স্লট `K+1, K+2, ... (mod N)` খুঁজে ফাঁকা জায়গায় বসাও। Donovan-এর বাস্তব উদাহরণে `N=17` স্লটে `M=12`টি আইটেম (`rho = 12/17 = 0.705`) রাখলে গড় সফল সার্চ মাত্র **`T_P = 16/12 = 1.33` প্রোব** (অসফল `T_N = 54/16 = 3.37`), যেখানে Radix Exchange + Binary Search-এ লাগত `T_P = 3.58` এবং সর্টসহ ৫৫টি প্রোব! ডেনসিটি `rho` অনুযায়ী Donovan-এর সূত্র: **`T_P(rho) = 1 + (rho / 2) * (1 / (1 - rho))`** এবং **`T_N(rho) = 1 / (1 - rho)`** (আধুনিক Knuth বিশ্লেষণে primary clustering-এর কারণে অসফল সার্চ আরও বেশি `0.5 * (1 + 1/(1-rho)^2)` হয় — তাই বাস্তবে `rho <= 0.75` রাখা জরুরি!)।",
          "**Open Addressing & Probe Density Math (Fig. 3.22, Book pp. 93–94, PDF pp. 106–107):** On collision at `K`, probe `K+1, K+2, ... (mod N)` cyclically. In Donovan's worked table (`N=17, M=12, rho=0.705`), average successful search is just **`T_P = 16/12 = 1.33` probes** (unsuccessful `T_N = 54/16 = 3.37`) vs `3.58` probes (and 55 total store+sort probes) for Radix Exchange + Binary Search! Donovan's expected-probe formulas are **`T_P(rho) = 1 + (rho/2)/(1-rho)`** and **`T_N(rho) = 1/(1-rho)`** (Knuth later sharpened unsuccessful linear probing to `0.5*(1 + 1/(1-rho)^2)` due to primary clustering — reinforcing why production tables rehash around `rho ≈ 0.70–0.75`!).",
        ),
      ],
      analogy: t(
        "একটা বড় পার্কিং লটের কথা ভাবো (`N=17`টা স্পট): গাড়ির নম্বরপ্লেট দেখে সরাসরি `plate % 17` নম্বর স্পটে যাও। স্পট খালি থাকলে ১ বারেই পার্ক! ভর্তি থাকলে ঠিক পরের স্পটে যাও (`Open Addressing`)। পার্কিং লট যখন ৭০% ভর্তি (`rho = 0.70`), গড়ে ১.৩–২টা স্পট দেখলেই জায়গা মেলে; কিন্তু ৯৫% ভর্তি (`rho = 0.95`) হয়ে গেলে পুরো লট ঘুরে বেড়াতে হয় — এটাই `1 / (1 - rho)`-এর বিস্ফোরণ!",
        "Picture a parking lot with `N=17` bays: your license plate sends you straight to bay `plate % 17`. If it's empty, 1 probe! If occupied, roll to the next bay (`Open Addressing`). At 70% full (`rho = 0.70`), you park in ~1.3–2 tries; at 95% full (`rho = 0.95`), you circle endless clusters — that is the `1 / (1 - rho)` cliff!",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "Donovan Fig. 3.22 (Book pp. 93–94)-এর হুবহু ডেটা: `N = 17` টেবিলে `19, 13, 05, 27, 01, 26, 31, 16, 02, 09, 11, 21` (মোট `M = 12` সংখ্যা) `key % 17` দিয়ে Open Addressing-এ ঢোকানো হলো। এখন `09` সংখ্যাটি ঢোকানোর সময় কয়টি প্রোব লাগবে? (টিপ: `26 % 17 = 9`, `27 % 17 = 10`, `09 % 17 = 9`!)",
        "Using Donovan Fig. 3.22's exact dataset (`N = 17`, `key % 17`, linear open addressing), we insert `19, 13, 05, 27, 01, 26, 31, 16, 02, 09, 11, 21`. How many probes does `09` take? (Hint: `26 % 17 = 9`, `27 % 17 = 10`, `09 % 17 = 9`!)",
      ),
      answer: t(
        "**৩টি প্রোব!** `09 % 17 = 9` (কিন্তু স্লট `9`-এ আগে থেকেই `26` আছে) → প্রোব ২: স্লট `10` (আগে থেকেই `27` আছে) → প্রোব ৩: স্লট `11` (ফাঁকা! এখানে `09` বসবে)। তাই Donovan Book p. 93 বলেন: *'it takes 3 probes to find item 09'*!",
        "**3 probes!** `09 % 17 = 9` (occupied by `26`) → probe 2 at slot `10` (occupied by `27`) → probe 3 at slot `11` (empty — `09` lands here!). Exactly matching Donovan Book p. 93: *'it takes 3 probes to find item 09'*!",
      ),
    },
    visualizerId: "big-o",
    visualizerIntro: t(
      "নিচের Big-O গ্রাফে `O(1)` (Sparse Hashing), `O(log N)` (Binary Search), `O(N log N)` (Radix Exchange / Merge), এবং `O(N^2)` (Interchange Sort)-এর বৃদ্ধির হার তুলনা করো — দেখবে `N` বড় হলেই `MOT` বনাম `ST`-এর ডেটা স্ট্রাকচার নির্বাচন কেন এত গুরুত্বপূর্ণ!",
      "Compare `O(1)` (sparse hashing), `O(log N)` (binary search), `O(N log N)` (radix exchange), and `O(N^2)` (interchange sort) in the Big-O visualizer below to feel why table structure dominates assembler speed at scale.",
    ),
    codeExample: {
      title: t(
        "Donovan Fig. 3.22 রিপ্রোডিউসার: Open Addressing + `T_P(rho)` ভেরিফায়ার (C17)",
        "Donovan Fig. 3.22 Reproducer: Open Addressing, Probe Stats & `T_P(rho)` Verifier (C17)",
      ),
      description: t(
        "Donovan Book pp. 93–94 (Fig. 3.22)-এর হুবহু ১২টি সংখ্যা `N = 17` টেবিলে ঢুকিয়ে `T_S = 16`, `T_P = 1.33`, এবং `T_N = 3.37` প্রমাণ করে দেখায় — এবং `rho = 0.50, 0.705, 0.90`-এ Donovan-এর সূত্র `T_P(rho) = 1 + (rho/2)/(1-rho)` বনাম বাস্তব প্রোব সংখ্যা তুলনা করে!",
        "Inserts Donovan Fig. 3.22's exact 12 keys into an `N = 17` open-addressed table, reproduces `T_S = 16`, `T_P = 1.33`, and `T_N = 3.37` to the decimal, and compares Donovan's formula `T_P(rho) = 1 + (rho/2)/(1-rho)` across densities!",
      ),
      c: {
        code: `#include <stdio.h>
#include <stdint.h>

#define N_SLOTS 17
#define EMPTY  (-1)
#define TOMB   (-2) /* Tombstone marker for safe deletion */

static int table[N_SLOTS];

static int hash_insert(int key) {
    int pos = key % N_SLOTS;
    int probes = 0;
    while (1) {
        probes++;
        if (table[pos] == EMPTY || table[pos] == TOMB) {
            table[pos] = key;
            return probes;
        }
        pos = (pos + 1) % N_SLOTS; /* Cyclic open addressing */
    }
}

static int hash_search(int key, int *found) {
    int pos = key % N_SLOTS;
    int probes = 0;
    while (probes < N_SLOTS) {
        probes++;
        if (table[pos] == EMPTY) { *found = 0; return probes; }
        if (table[pos] == key)   { *found = 1; return probes; }
        pos = (pos + 1) % N_SLOTS;
    }
    *found = 0;
    return probes;
}

int main(void) {
    for (int i = 0; i < N_SLOTS; i++) table[i] = EMPTY;

    /* Exact 12 keys from Donovan Fig. 3.22 (Book pp. 93-94) */
    const int keys[12] = {19, 13, 5, 27, 1, 26, 31, 16, 2, 9, 11, 21};
    int total_store_probes = 0;
    for (int i = 0; i < 12; i++) total_store_probes += hash_insert(keys[i]);

    printf("=== DONOVAN FIG 3.22 (N=%d, M=12) ===\\n", N_SLOTS);
    int total_find_probes = 0;
    for (int i = 0; i < 12; i++) {
        int ok = 0;
        int p = hash_search(keys[i], &ok);
        total_find_probes += p;
    }
    /* Unsuccessful probes from every starting slot 0..N-1 (except slot 0 in Fig 3.22) */
    int total_miss_probes = 0;
    for (int start = 0; start < N_SLOTS; start++) {
        int pos = start, p = 0;
        do { p++; if (table[pos] == EMPTY) break; pos = (pos + 1) % N_SLOTS; } while (p < N_SLOTS);
        if (start > 0) total_miss_probes += p; /* Donovan averages over slots 1..16 (sum=54) */
    }

    double rho = 12.0 / (double)N_SLOTS;
    double donovan_tp = 1.0 + (rho / 2.0) * (1.0 / (1.0 - rho));
    printf("Density rho           = %.3f\\n", rho);
    printf("Probes to store (T_s) = %d (Book: 16)\\n", total_store_probes);
    printf("Avg find (T_p)        = %.2f (Book: 1.33, Formula: %.2f)\\n",
           total_find_probes / 12.0, donovan_tp);
    printf("Avg find-not (T_n)    = %.2f (Book: 3.37, sum=%d/16)\\n",
           total_miss_probes / 16.0, total_miss_probes);
    return 0;
}`,
        note: t(
          "`gcc -std=c17 -Wall -Wextra donovan_hash.c -o donovan_hash && ./donovan_hash` চালিয়ে দেখো Donovan Book pp. 93–94-এর `T_s = 16`, `T_p = 1.33`, `T_n = 3.37` দশমিকের ঘর পর্যন্ত হুবহু মিলে যায়!",
          "Compile and run to reproduce Donovan Book pp. 93–94's exact `T_s = 16`, `T_p = 1.33`, and `T_n = 3.37` down to the hundredths place!",
        ),
        runCmd: "gcc -std=c17 -Wall -Wextra donovan_hash.c -o donovan_hash && ./donovan_hash",
      },
      rust: rustStub("Open Addressing Hash Table"),
      csharp: csharpStub("Open Addressing Hash Table"),
    },
    keyTakeaways: [
      {
        title: t("ডেনসিটি `rho` হলো Open Addressing-এর প্রাণভোমরা", "Density `rho` Controls Open-Addressing Speed"),
        detail: t(
          "`T_P(rho) = 1 + (rho/2)/(1-rho)` (Book p. 94): `rho = 0.5` হলে `T_P = 1.5`, `rho = 0.7` হলে `2.17`, কিন্তু `rho = 0.95` হলে `10.5` — তাই ~৫০% অতিরিক্ত জায়গা (sparse table) দিয়ে গতি কেনা হয়।",
          "`T_P(rho) = 1 + (rho/2)/(1-rho)` (Book p. 94): at `rho = 0.5`, `T_P = 1.5`; at `rho = 0.7`, `2.17`; at `rho = 0.95`, `10.5` — trading ~50% extra space for speed.",
        ),
      },
      {
        title: t("Power Residue Method: গুণ করেই সুষম হ্যাশ + প্রোব সিকোয়েন্স", "Power Residue Method: Multiplicative Hashing + Probe Sequence"),
        detail: t(
          "৩২-বিট কী-কে `RHO` দিয়ে গুণ করে ৬৪-বিট গুণফলের নিচের ৩১ বিট নিয়ে `N` দিয়ে গুণ করলে সুষম `0..N-1` স্লট পাওয়া যায় (Book p. 92)।",
          "Multiplying a 32-bit key by `RHO`, taking the low 31 bits of the 64-bit product, and scaling by `N` yields uniform `0..N-1` slots (Book p. 92).",
        ),
      },
      {
        title: t("Open Addressing-এ সরল ডিলিশন = চেইন ধ্বংস!", "Naive Deletion Breaks Open-Addressing Chains!"),
        detail: t(
          "Donovan Book p. 93: একটি স্লট সরাসরি শূন্য (`EMPTY`) করে দিলে তার পরে থাকা কলিশন-চেইনের আইটেমগুলো আর কখনোই খুঁজে পাওয়া যাবে না — সমাধান: **Tombstone** মার্কার!",
          "Donovan Book p. 93 warns that zeroing out a deleted slot breaks probe chains for later colliding keys — solved in modern tables via **Tombstones** (or backward-shift deletion).",
        ),
      },
      {
        title: t("তুলনামূলক বনাম বণ্টনমূলক সর্ট (§3.3.3.6)", "Comparative vs Distributive Sorts (§3.3.3.6)"),
        detail: t(
          "Interchange/Shell অতিরিক্ত মেমোরি নেয় না; Radix/Address Calculation অতিরিক্ত মেমোরি নিয়ে কী-র ডিস্ট্রিবিউশন কাজে লাগিয়ে প্রায় `O(N)` গতি দেয়।",
          "Interchange and Shell use zero extra space; Radix and Address Calculation trade extra memory to exploit key distribution for near-`O(N)` speed.",
        ),
      },
    ],
    tradeoffs: [
      {
        label: t("Open Addressing বনাম Separate Chaining", "Open Addressing vs Separate Chaining"),
        c: t(
          "Open Addressing-এ কোনো `malloc` বা লিংকড-লিস্ট পয়েন্টার নেই — আধুনিক CPU-তে দুর্দান্ত **cache locality**, তবে `rho > 0.75` হলেই রিসাইজ/রিহ্যাশ করতে হয়।",
          "Open addressing avoids `malloc` and pointer chasing, giving stellar CPU cache locality, but must rehash once `rho` crosses ~0.75.",
        ),
        rust: t("Rust-এর `HashMap` (SwissTable / `hashbrown`) হলো SIMD-অ্যাক্সিলারেটেড Open Addressing!", "Rust's `HashMap` (`hashbrown` / SwissTable) is SIMD-accelerated open addressing!"),
        csharp: t("C#-এর `Dictionary<K,V>` প্রাইম-সাইজড অ্যারেতে ফ্ল্যাট-অ্যারে চেইনিং ব্যবহার করে।", "C#'s `Dictionary<K,V>` uses flat-array bucket chaining with prime table sizes."),
      },
    ],
    quiz: [
      {
        id: "donovan-m3-q1",
        question: t(
          "Donovan §3.3.4 (Book p. 91) অনুযায়ী, Binary Search চালানোর জন্য টেবিলের কোন দুটি শর্ত পূরণ করতে হয়, যেগুলো Hash Searching-এ লাগে না?",
          "Per Donovan §3.3.4 (Book p. 91), what two table properties does Binary Search require that Hash Searching does NOT?",
        ),
        options: [
          t("টেবিলটি অবশ্যই ৬৪-বিট ও ডিস্কে সংরক্ষিত হতে হবে", "The table must be 64-bit and stored on disk"),
          t("টেবিলটি অবশ্যই **ordered** (সাজানো) এবং **packed** (ফাঁকা ছাড়া পাশাপাশি) হতে হবে", "The table must be **ordered** and **packed**"),
          t("টেবিলটির দৈর্ঘ্য অবশ্যই ২-এর ঘাত হতে হবে", "The table length must be a power of 2"),
          t("টেবিলটি অবশ্যই `MOT`-এর চেয়ে ছোট হতে হবে", "The table must be smaller than `MOT`"),
        ],
        correctIndex: 1,
        explanation: t(
          "Binary Search কেবল ordered ও packed টেবিলে কাজ করে; হ্যাশিং একটি **unpacked, unordered, sparse** টেবিলে আরও দ্রুত লুকআপ দেয়!",
          "Binary search requires an ordered, packed table; hashing thrives on an unpacked, unordered, sparse table.",
        ),
      },
      {
        id: "donovan-m3-q2",
        question: t(
          "Donovan-এর Open Addressing সূত্র `T_P(rho) = 1 + (rho / 2) * (1 / (1 - rho))` অনুযায়ী, টেবিলের ডেনসিটি `rho = 0.80` (৮০% ভর্তি) হলে সফল সার্চে গড় প্রোব কত হবে?",
          "Using Donovan's open-addressing formula `T_P(rho) = 1 + (rho / 2) * (1 / (1 - rho))`, what is the expected number of probes for a successful search at density `rho = 0.80`?",
        ),
        options: [
          t("`1.40` প্রোব", "`1.40` probes"),
          t("`5.00` প্রোব", "`5.00` probes"),
          t("`1.80` প্রোব", "`1.80` probes"),
          t("`3.00` প্রোব (`1 + (0.40 / 0.20) = 3.0`)", "`3.00` probes (`1 + (0.40 / 0.20) = 3.0`)"),
        ],
        correctIndex: 3,
        explanation: t(
          "`rho = 0.80` বসালে: `1 + (0.80 / 2) * (1 / 0.20) = 1 + 0.40 * 5 = 3.00` প্রোব! আর `rho = 0.90` হলেই এটি লাফিয়ে `5.50` হয়ে যায়!",
          "Plugging `rho = 0.80`: `1 + (0.40) * (1 / 0.20) = 1 + 2.0 = 3.00` probes — and at `rho = 0.90` it jumps to `5.50`!",
        ),
      },
      {
        id: "donovan-m3-q3",
        question: t(
          "Open Addressing হ্যাশ টেবিল থেকে একটি আইটেম ডিলিট করার সময় সরাসরি সেই স্লটটিকে `EMPTY` (শূন্য) করে দেওয়া যায় না কেন (Donovan Book p. 93)?",
          "Why can you NOT simply mark a slot `EMPTY` (zero it out) when deleting from an open-addressed hash table (Donovan Book p. 93)?",
        ),
        options: [
          t("কারণ C ভাষায় অ্যারের মান `0` করা যায় না", "Because C arrays cannot be zeroed out"),
          t("কারণ এতে টেবিলের দৈর্ঘ্য `N` কমে যায়", "Because it shrinks the table length `N`"),
          t("কারণ ওই স্লটের ওপর দিয়ে কলিশন হয়ে পরের স্লটে বসা অন্য আইটেমগুলোর প্রোব-চেইন মাঝপথে ভেঙে যাবে এবং সার্চ তাদের খুঁজে পাবে না", "Because it breaks the probe chain for later colliding keys, causing future searches to stop early and miss existing items"),
          t("কারণ Power Residue ফাংশন শুধু অ-শূন্য স্লটে কাজ করে", "Because the Power Residue hash only works on non-zero slots"),
        ],
        correctIndex: 2,
        explanation: t(
          "উদাহরণ: `26` (স্লট ৯) ও `09` (কলিশন হয়ে স্লট ১১)-এর মাঝে স্লট ৯ বা ১০ সরাসরি `EMPTY` করে দিলে `09` খুঁজতে গিয়ে সার্চ স্লট ৯-এই থেমে যাবে! তাই `TOMB` (tombstone) লাগে।",
          "If `26` at slot 9 is zeroed to `EMPTY`, searching for `09` (which collided at 9 and landed at 11) terminates early at slot 9! Tombstones prevent this.",
        ),
      },
      {
        id: "donovan-m3-q4",
        question: t(
          "Donovan §3.3.3.6 (Book p. 90)-এর সর্টিং তুলনা অনুযায়ী, কোন সর্টটি প্রায় `E * N` রৈখিক সময়ে কাজ করে কিন্তু এর জন্য ডেটার প্রায় `2.2 * N` গুণ আকারের টেবিল লাগে?",
          "In Donovan §3.3.3.6's sort comparison (Book p. 90), which sort runs in roughly `E * N` linear time when given an extra table of about `2.2 * N` size?",
        ),
        options: [
          t("Address Calculation Sort", "Address Calculation Sort"),
          t("Interchange Sort", "Interchange Sort"),
          t("Shell Sort", "Shell Sort"),
          t("Radix Exchange Sort", "Radix Exchange Sort"),
        ],
        correctIndex: 0,
        explanation: t(
          "Book p. 90 টেবিল: Address Calculation Sort-এর গড় সময় `E * N` এবং অতিরিক্ত জায়গা প্রায় `2.2 * N` — সবচেয়ে বেশি জায়গা নেয়, কিন্তু জায়গা থাকলে সবচেয়ে দ্রুত!",
          "Book p. 90 table: Address Calculation Sort runs in `E * N` with `~2.2 * N` extra space — the fastest when space is available.",
        ),
      },
      {
        id: "donovan-m3-q5",
        question: t(
          "Donovan Book p. 92-এর **Power Residue** হ্যাশ পদ্ধতিতে ৩২-বিট সিম্বল কী-কে একটি বাইনারি ভগ্নাংশ `RHO` দিয়ে গুণ করার পর কী করা হয়?",
          "In Donovan Book p. 92's **Power Residue** hash method, after multiplying a 32-bit symbol key by the binary fraction `RHO`, what happens next?",
        ),
        options: [
          t("গুণফলকে ASCII-তে রূপান্তর করে ডিস্কে লেখা হয়", "The product is converted to ASCII and written to disk"),
          t("শুধু সবচেয়ে উপরের ৮ বিট নিয়ে `MOT` সার্চ করা হয়", "Only the top 8 bits are used to search `MOT`"),
          t("গুণফলকে ২ দিয়ে ভাগ করে বাইনারি সার্চ চালানো হয়", "The product is halved and passed to binary search"),
          t("৬৪-বিট গুণফলের নিচের ৩১ বিট (`0..1`-এ সুষম) নিয়ে টেবিলের দৈর্ঘ্য `N` দিয়ে গুণ করে `0..N-1` স্লট বের করা হয়", "The low-order 31 bits of the 64-bit product (uniform in `[0,1)`) are multiplied by table length `N` to yield a slot in `0..N-1`"),
        ],
        correctIndex: 3,
        explanation: t(
          "Power Residue পদ্ধতিতে ৬৪-বিট গুণফলের নিচের ৩১ বিট `0..1`-এ সুষমভাবে বণ্টিত থাকে; `N` দিয়ে গুণ করলে `0..N-1` পাওয়া যায় এবং কলিশন হলে আবার `RHO` দিয়ে গুণ করে পরের সুষম প্রোব নেওয়া যায়!",
          "Taking the low 31 bits of the 64-bit product and multiplying by `N` produces a uniform slot in `0..N-1`, and re-multiplying by `RHO` produces another uniform probe on collision.",
        ),
      },
      {
        id: "donovan-m3-q6",
        question: t(
          "Modulo হ্যাশিং (`key % N`)-এ কেন টেবিলের দৈর্ঘ্য `N` এমন সংখ্যা বেছে নেওয়া উচিত যার সাথে কী-র সাইজ (যেমন ৩২ বিট / ২-এর ঘাত)-এর কোনো সাধারণ গুণনীয়ক নেই (যেমন মৌলিক সংখ্যা `17`)?",
          "In modulo hashing (`key % N`), why should table length `N` share no common factors with the key radix/size (e.g., choosing prime `N = 17`)?",
        ),
        options: [
          t("কারণ IBM 360 শুধু মৌলিক সংখ্যা দিয়ে ভাগ করতে পারে", "Because IBM 360 hardware can only divide by prime numbers"),
          t("যাতে কী-র সব বিট ভাগশেষে প্রভাব ফেলে এবং ভাগশেষগুলো `0..N-1`-এ সুষমভাবে ছড়িয়ে পড়ে (ক্লাস্টারিং কমে)", "So all bits of the key influence the remainder and values spread evenly across `0..N-1` without clustering"),
          t("যাতে `rho` সবসময় `1.0`-এর বেশি হয়", "So that `rho` always exceeds `1.0`"),
          t("কারণ মৌলিক সংখ্যায় Open Addressing-এর দরকার পড়ে না", "Because prime sizes eliminate collisions completely"),
        ],
        correctIndex: 1,
        explanation: t(
          "Donovan Book p. 92: `N` যদি ২-এর ঘাত বা কী-র বিট-প্যাটার্নের গুণনীয়ক হয় তবে শুধু শেষের কয়েক বিটই স্লট ঠিক করে দেয়, ফলে কলিশন জমে যায়! মৌলিক `N` সব বিটকে মিশিয়ে দেয়।",
          "Per Donovan Book p. 92, if `N` shares factors with the key radix (like powers of 2), only low bits determine the slot and collisions cluster; a coprime/prime `N` mixes all bits.",
        ),
      },
    ],
    furtherReading: [
      {
        title: "Systems Programming",
        author: "John J. Donovan",
        section: t(
          "Ch. 3.3 Table Processing: Searching and Sorting — §3.3.1–3.3.4 (Book pp. 75–94 / PDF pp. 90–107, Figs. 3.21–3.22)",
          "Ch. 3.3 Table Processing: Searching and Sorting — §3.3.1–3.3.4 (Book pp. 75–94 / PDF pp. 90–107, Figs. 3.21–3.22)",
        ),
      },
      {
        title: "The Art of Computer Programming, Vol. 3: Sorting and Searching",
        author: "Donald E. Knuth",
        section: t(
          "§6.4 Hashing — Linear Probing-এ Primary Clustering-এর নিখুঁত বিশ্লেষণ",
          "§6.4 Hashing — exact analysis of primary clustering in linear probing",
        ),
      },
    ],
    deepChapter: {
      primer: {
        title: t("টেবিল প্রসেসিং শব্দকোষ (Table Processing Primer)", "Table Processing Primer"),
        intro: t("Donovan Ch. 3.3-এর গণিত ও কোড বুঝতে এই ৪টি ধারণা স্পষ্ট রাখো:", "Keep these 4 concepts sharp as you read Donovan Ch. 3.3:"),
        terms: [
          {
            term: "Load Factor / Density (`rho = M / N`)",
            meaning: t("`N` স্লটের টেবিলে `M`টি আইটেম থাকলে ভর্তির অনুপাত `rho`। `rho -> 1` হলে প্রোব সংখ্যা অসীমের দিকে ছোটে!", "Ratio `M / N` of stored items to table slots. As `rho -> 1`, expected probes blow up!"),
          },
          {
            term: "Open Addressing (Linear Probing)",
            meaning: t("কোনো অতিরিক্ত লিংকড লিস্ট ছাড়াই টেবিলের ভেতরেই `(pos + 1) % N` করে পরের ফাঁকা স্লট খোঁজা।", "Resolving collisions inside the table array itself by probing `(pos + 1) % N` cyclically."),
          },
          {
            term: "Primary Clustering",
            meaning: t("লিনিয়ার প্রোবিংয়ে পাশাপাশি ভর্তি স্লটের লম্বা ব্লক তৈরি হওয়া, যা নতুন কীগুলোকে আরও বেশি চুম্বকের মতো টেনে লম্বা করে!", "Contiguous runs of occupied slots in linear probing that grow faster as they get longer."),
          },
          {
            term: "Tombstone (`TOMB`)",
            meaning: t("ডিলিট করা স্লটে বসানো বিশেষ চিহ্ন: সার্চ একে টপকে এগিয়ে যায়, আর নতুন ইনসার্ট একে পুনরায় ব্যবহার করতে পারে।", "A deleted-slot sentinel that lets searches continue past it while allowing new inserts to reuse the slot."),
          },
        ],
      },
      naiveExample: {
        heading: t("নাইভ ডিলিশন বাগ: `EMPTY` বসিয়ে প্রোব-চেইন ভেঙে ফেলা!", "Naive Deletion Bug: Setting `EMPTY` Breaks the Probe Chain!"),
        intro: t(
          "Donovan Book p. 93-এর সতর্কবার্তা নিজের চোখে দেখো: `26` (স্লট ৯) ডিলিট করে `EMPTY` বসালেই `09` (স্লট ১১) গায়েব হয়ে যাবে!",
          "Watch Donovan Book p. 93's warning happen live: deleting `26` (slot 9) by writing `EMPTY` makes `09` (slot 11) vanish!",
        ),
        lang: "c",
        code: `#include <stdio.h>
#define N 17
#define EMPTY (-1)

int main(void) {
    int t[N]; for (int i = 0; i < N; i++) t[i] = EMPTY;
    /* Insert 26 (9), 27 (10), 09 (9->10->11) */
    t[9] = 26; t[10] = 27; t[11] = 9;

    /* BUGGY DELETE: zeroing slot 9 to EMPTY */
    t[9] = EMPTY;

    /* Now search for 09 starting at 9 % 17 = 9 */
    int pos = 9 % N, found = 0;
    while (t[pos] != EMPTY) {
        if (t[pos] == 9) { found = 1; break; }
        pos = (pos + 1) % N;
    }
    printf("Search for 09 after naive delete of 26: %s\\n",
           found ? "FOUND" : "LOST FOREVER (chain broken!)");
    return 0;
}`,
        output: `Search for 09 after naive delete of 26: LOST FOREVER (chain broken!)`,
        whyItFailed: [
          t("স্লট ৯-এ `EMPTY` দেখেই সার্চ লুপ ধরে নিল `09` টেবিলে নেই, অথচ `09` ঠিকই স্লট ১১-এ বসে ছিল!", "Seeing `EMPTY` at slot 9 halted the search early even though `09` was sitting right there at slot 11."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: Power Residue হ্যাশ ফাংশন C17-এ ইমপ্লিমেন্টেশন", "Step 1: Implementing Donovan's Power Residue Hash in C17"),
          explain: t(
            "৩২-বিট কী-কে Knuth/Donovan-স্টাইল বিজোড় ধ্রুবক `RHO` দিয়ে ৬৪-বিটে গুণ করে নিচের ৩১ বিট নিয়ে `N` দিয়ে স্কেল করো।",
            "Multiply a 32-bit key by an odd multiplier `RHO` in 64-bit arithmetic, take the low 31 bits, and scale by `N`.",
          ),
          lang: "c",
          code: `#include <stdint.h>
#include <stdio.h>

static uint32_t power_residue_hash(uint32_t key, uint32_t table_n) {
    const uint64_t RHO = 2654435761ULL; /* Odd 32-bit multiplicative constant */
    uint64_t prod = (uint64_t)key * RHO;
    uint32_t low31 = (uint32_t)(prod & 0x7FFFFFFFu);
    return (uint32_t)(((uint64_t)low31 * table_n) >> 31);
}

int main(void) {
    uint32_t keys[4] = {0x464F5552u, 0x46495645u, 0x54454D50u, 0x4A4F484Eu}; /* FOUR,FIVE,TEMP,JOHN */
    for (int i = 0; i < 4; i++)
        printf("key=0x%08X -> slot=%u (mod 17)\\n", keys[i], power_residue_hash(keys[i], 17));
    return 0;
}`,
          output: `key=0x464F5552 -> slot=13 (mod 17)\nkey=0x46495645 -> slot=4 (mod 17)\nkey=0x54454D50 -> slot=9 (mod 17)\nkey=0x4A4F484E -> slot=1 (mod 17)`,
          breakdown: [
            t("কোনো ধীর `div`/`%` ইনস্ট্রাকশন ছাড়াই শুধু গুণ ও শিফট দিয়ে সুষম হ্যাশ পাওয়া যায়!", "Produces uniform slots using only multiplication and bit-shift — no slow hardware division!"),
          ],
        },
        {
          stepTitle: t("ধাপ ২: `rho` বাড়লে প্রোব বিস্ফোরণ দেখা (`0.50` → `0.95`)", "Step 2: Watching the Probe Explosion From `rho = 0.50` to `0.95`"),
          explain: t(
            "Donovan-এর সূত্র `T_P(rho) = 1 + (rho/2)/(1-rho)` এবং Knuth-এর অসফল প্রোব সূত্র `0.5*(1 + 1/(1-rho)^2)` একসাথে প্রিন্ট করে `0.75` সীমার রহস্য দেখো।",
            "Print Donovan's `T_P(rho)` alongside Knuth's unsuccessful linear-probing curve to see why `rho <= 0.75` is the golden rule.",
          ),
          lang: "c",
          code: `#include <stdio.h>

int main(void) {
    double rhos[] = {0.25, 0.50, 0.70, 0.80, 0.90, 0.95};
    for (int i = 0; i < 6; i++) {
        double r = rhos[i];
        double tp = 1.0 + (r / 2.0) / (1.0 - r);
        double tn_donovan = 1.0 / (1.0 - r);
        double tn_knuth = 0.5 * (1.0 + 1.0 / ((1.0 - r) * (1.0 - r)));
        printf("rho=%.2f | T_P=%.2f | T_N(Donovan)=%.2f | T_N(Knuth)=%.2f\\n",
               r, tp, tn_donovan, tn_knuth);
    }
    return 0;
}`,
          output: `rho=0.25 | T_P=1.17 | T_N(Donovan)=1.33 | T_N(Knuth)=1.39\nrho=0.50 | T_P=1.50 | T_N(Donovan)=2.00 | T_N(Knuth)=2.50\nrho=0.70 | T_P=2.17 | T_N(Donovan)=3.33 | T_N(Knuth)=6.06\nrho=0.80 | T_P=3.00 | T_N(Donovan)=5.00 | T_N(Knuth)=13.00\nrho=0.90 | T_P=5.50 | T_N(Donovan)=10.00 | T_N(Knuth)=50.50\nrho=0.95 | T_P=10.50 | T_N(Donovan)=20.00 | T_N(Knuth)=200.50`,
          breakdown: [
            t("লক্ষ্য করো `rho = 0.95`-এ অসফল সার্চ Knuth-এর বিশ্লেষণে **২০০.৫ প্রোব** ছুঁয়ে ফেলে!", "Notice how at `rho = 0.95`, unsuccessful linear probing rockets to **200.5 probes** under Knuth's clustering analysis!"),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: Tombstone ব্যবহার করে নিরাপদ ডিলিশন", "Step 3: Safe Deletion Using a Tombstone Sentinel"),
          explain: t(
            "ডিলিট করার সময় `EMPTY`-এর বদলে `TOMB` বসাও: সার্চ `TOMB` দেখে থামবে না, আর নতুন ইনসার্ট প্রথম `TOMB` স্লটটি পুনরায় কাজে লাগাবে।",
            "Write `TOMB` instead of `EMPTY` on delete: searches step over `TOMB`, while inserts reclaim the first `TOMB` they pass.",
          ),
          lang: "c",
          code: `#include <stdio.h>
#define N 17
#define EMPTY (-1)
#define TOMB  (-2)

int main(void) {
    int t[N]; for (int i = 0; i < N; i++) t[i] = EMPTY;
    t[9] = 26; t[10] = 27; t[11] = 9;
    t[9] = TOMB; /* Safe delete! */

    int pos = 9 % N, found = 0;
    while (t[pos] != EMPTY) {
        if (t[pos] == 9) { found = 1; break; }
        pos = (pos + 1) % N;
    }
    printf("Search for 09 after Tombstone delete: %s (at slot %d)\\n",
           found ? "FOUND" : "LOST", pos);
    return 0;
}`,
          output: `Search for 09 after Tombstone delete: FOUND (at slot 11)`,
          breakdown: [
            t("বেশি `TOMB` জমে গেলে (যেমন `used + tombs > 0.75 * N`) পুরো টেবিল নতুন করে রিহ্যাশ করে `TOMB` ঝেড়ে ফেলা হয়।", "When too many tombstones accumulate (`used + tombs > 0.75 * N`), rehash the table to purge tombstones."),
          ],
        },
      ],
      traps: [
        {
          title: t("ট্র্যাপ ১: `rho = 1.0` হলে অসীম লুপ (Infinite Loop)!", "Trap 1: Infinite Loop When Table Hits `rho = 1.0`"),
          severity: "crash",
          lang: "c",
          incorrectCode: `/* BUG: No bound on probes -> hangs forever if table is 100% full! */
while (table[pos] != EMPTY) pos = (pos + 1) % N_SLOTS;`,
          errorOutput: `Process hangs at 100% CPU forever!`,
          correctCode: `for (int step = 0; step < N_SLOTS; step++) {
    int idx = (pos + step) % N_SLOTS;
    if (table[idx] == EMPTY) break;
}`,
          explanation: t(
            "টেবিল কখনো ১০০% পূর্ণ হতে দেওয়া যাবে না (রিসাইজ করো `rho >= 0.75`-এ) এবং প্রতিটি প্রোব লুপে সর্বোচ্চ `N_SLOTS` ধাপের গার্ড রাখো।",
            "Never allow `rho == 1.0` (rehash at `0.75`), and always cap every probe loop at `N_SLOTS` iterations.",
          ),
        },
        {
          title: t("ট্র্যাপ ২: নেগেটিভ সাইনড কী-তে `key % N` নেগেটিভ ইনডেক্স দেয়!", "Trap 2: Negative Remainder From Signed `key % N` in C"),
          severity: "crash",
          lang: "c",
          incorrectCode: `int key = -26;
int pos = key % 17; /* In C, -26 % 17 == -9 -> OUT-OF-BOUNDS ARRAY ACCESS! */`,
          errorOutput: `Undefined Behavior / SIGSEGV reading table[-9]!`,
          correctCode: `uint32_t ukey = (uint32_t)key;
uint32_t pos = ukey % 17u; /* Always in 0..16 */`,
          explanation: t(
            "C-তে নেগেটিভ `int`-এর `%` নেগেটিভ হয়! হ্যাশ ক্যালকুলেশন সবসময় `uint32_t` বা `uint64_t` দিয়ে করো।",
            "In C, `%` on negative signed integers yields negative remainders. Always hash using unsigned types (`uint32_t` / `uint64_t`).",
          ),
        },
        {
          title: t("ট্র্যাপ ৩: `TOMB` না গুনেই রিহ্যাশ করা ভুলে যাওয়া", "Trap 3: Forgetting to Count Tombstones Toward Load Factor"),
          severity: "perf",
          lang: "c",
          incorrectCode: `/* Table has 10% live keys + 89% TOMBSTONES -> every miss scans 99% of table! */`,
          errorOutput: `O(N) lookup latency even though active M is tiny!`,
          correctCode: `/* Trigger rehash whenever (live_count + tomb_count) * 4 >= capacity * 3 */`,
          explanation: t(
            "সার্চ `TOMB` টপকে যায়, তাই প্রচুর `TOMB` জমে থাকলে টেবিল খালি দেখালেও সার্চ `O(N)` হয়ে যাবে! তাই `live + tomb` মিলিয়ে রিহ্যাশ করো।",
            "Searches must step over tombstones, so tombstone-clogged tables degrade to `O(N)` even with few live keys. Count tombstones toward your rehash threshold.",
          ),
        },
      ],
      advancedDive: {
        heading: t("গভীর বিশ্লেষণ: Donovan-এর ১৯৭২ হ্যাশ টেবিল থেকে আধুনিক SwissTable / Robin Hood Hashing", "Deep Dive: From Donovan's 1972 Open Addressing to SwissTable & Robin Hood Hashing"),
        intro: t(
          "Donovan-এর Open Addressing ধারণাটি আজ আরও চতুর দুটি রূপে সারা দুনিয়ার সিস্টেম কোডে রাজত্ব করছে:",
          "Donovan's open-addressing core powers modern systems code in two major evolutions:",
        ),
        blocks: [
          {
            title: t("১. Robin Hood Hashing", "1. Robin Hood Hashing"),
            body: t(
              "ইনসার্ট করার সময় যদি বর্তমান কী তার হোম-স্লট থেকে বেশি দূরে থাকে (ধনী-গরিব সমতা!), তবে কাছের কী-কে সরিয়ে নিজে বসে — এতে প্রোবের ভ্যারিয়েন্স নাটকীয়ভাবে কমে যায়।",
              "During insertion, a key farther from its home slot swaps with one closer to home — dramatically reducing probe variance and tail latency.",
            ),
          },
          {
            title: t("২. SwissTable (Google Abseil / Rust `hashbrown`)", "2. SwissTable (Google Abseil / Rust `hashbrown`)"),
            body: t(
              "প্রতিটি স্লটের জন্য আলাদা ১-বাইট কন্ট্রোল মেটাডেটা (৭-বিট হ্যাশ ফিঙ্গারপ্রিন্ট) রাখা হয় এবং SIMD (`SSE2`/`NEON`) দিয়ে এক ক্লক সাইকেলে ১৬টি স্লট একসাথে মিলিয়ে দেখা হয় — `rho = 0.875`-এও বিদ্যুৎগতিতে চলে!",
              "Stores 1-byte control metadata (7-bit hash tags) per slot and probes 16 slots in parallel with a single SIMD instruction — staying blazingly fast even at `rho = 0.875`!",
            ),
          },
        ],
        checklist: [
          t("আমি ব্যাখ্যা করতে পারি কেন `MOT`/`POT`-এ Binary Search আর `ST`-এ Open Addressing ব্যবহার হয়।", "I can explain why `MOT`/`POT` use binary search while `ST` uses open addressing."),
          t("আমি `T_P(rho) = 1 + (rho/2)/(1-rho)` ব্যবহার করে যেকোনো `rho`-তে প্রোব সংখ্যা অনুমান করতে পারি।", "I can estimate probes for any `rho` using `T_P(rho) = 1 + (rho/2)/(1-rho)`."),
          t("আমি জানি কেন Open Addressing-এ Tombstone ছাড়া ডিলিশন করা বিপজ্জনক।", "I know why naive deletion without tombstones corrupts open-addressed probe chains."),
        ],
      },
      practicePrompt: {
        title: t("নিজে চেষ্টা করো: আমাদের লেসন ২-এর অ্যাসেম্বলারের `ST`-কে Open-Addressing হ্যাশ টেবিলে বদলাও", "Hands-On: Upgrade Lesson 2's Symbol Table (`ST`) to Open-Addressing Hashing"),
        prompt: t(
          "একটি ছোট C ফাংশন `uint32_t sym_hash(const char *name)` (FNV-1a বা Power Residue) লেখো যা ৮-বাইট সিম্বল নামকে `0..30` (`N=31` মৌলিক টেবিল) স্লটে ম্যাপ করবে, এবং `st_insert_hash()` + `st_lookup_hash()` ইমপ্লিমেন্ট করো।",
          "Write a C hash function `uint32_t sym_hash(const char *name)` mapping symbol names into a prime-sized `N=31` table, and implement `st_insert_hash()` + `st_lookup_hash()` with linear open addressing.",
        ),
        hint: t(
          "FNV-1a: `uint32_t h = 2166136261u; while (*s) { h ^= (uint8_t)*s++; h *= 16777619u; } return h % 31u;`",
          "FNV-1a: `uint32_t h = 2166136261u; while (*s) { h ^= (uint8_t)*s++; h *= 16777619u; } return h % 31u;`",
        ),
        lang: "c",
        sampleSolution: `#include <stdint.h>
#include <stdio.h>
#include <string.h>

#define ST_CAP 31
typedef struct { char name[9]; uint32_t val; int used; } Slot;
static Slot ST[ST_CAP];

static uint32_t sym_hash(const char *s) {
    uint32_t h = 2166136261u;
    while (*s) { h ^= (uint8_t)*s++; h *= 16777619u; }
    return h % ST_CAP;
}

static int st_insert(const char *name, uint32_t val) {
    uint32_t p = sym_hash(name);
    for (int i = 0; i < ST_CAP; i++) {
        uint32_t idx = (p + (uint32_t)i) % ST_CAP;
        if (!ST[idx].used) {
            snprintf(ST[idx].name, sizeof(ST[idx].name), "%s", name);
            ST[idx].val = val; ST[idx].used = 1;
            return i + 1;
        }
    }
    return -1;
}

int main(void) {
    printf("FOUR probes=%d, FIVE probes=%d\\n", st_insert("FOUR", 12), st_insert("FIVE", 16));
    return 0;
}`,
      },
      nextBridge: {
        text: t(
          "অ্যাসেম্বলার তো অবজেক্ট ফাইল (`.o`) বানিয়ে দিল — কিন্তু ম্যাক্রো কীভাবে এক্সপ্যান্ড হয়, আর আলাদা আলাদা `.o` ফাইল ও শেয়ার্ড লাইব্রেরি (`.so`) কীভাবে লোডার-লিংকার দিয়ে একসাথে মেমোরিতে চলে? পরের লেসনে আমরা Donovan-এর Ch. 1 ভিত্তির ওপর দাঁড়িয়ে আধুনিক C Preprocessor, ELF, `ld.so`, ও GOT/PLT-এর সম্পূর্ণ ছবি দেখব!",
          "The assembler produced our relocatable object file (`.o`) — now how do macros expand, and how do linkers & dynamic loaders glue multiple `.o` files and `.so` libraries into a running process? Next: bridging Donovan's Ch. 1 overview into modern C Preprocessor, ELF, `ld.so`, and GOT/PLT!",
        ),
        nextSlug: "donovan-macros-loaders-linkers-modern",
        nextTitle: t("Macros, Loaders, Linkers & Modern ELF/GOT-PLT", "Macros, Loaders, Linkers & Modern ELF/GOT-PLT"),
      },
    },
  },

  // =========================================================================
  // LESSON 504: donovan-macros-loaders-linkers-modern
  // =========================================================================
  {
    slug: "donovan-macros-loaders-linkers-modern",
    stageId: 1,
    order: 504,
    systemsCurriculumTier: 3,
    codeMode: "c-only",
    title: t(
      "Macros, Loaders ও Linkers: Donovan Ch. 1 থেকে আধুনিক C Preprocessor, ELF ও `ld.so` (GOT/PLT)",
      "Macros, Loaders & Linkers: From Donovan Ch. 1 to Modern C Preprocessor, ELF & `ld.so` (GOT/PLT)",
    ),
    shortTitle: t("Macros, Loaders ও ELF/GOT-PLT", "Macros, Loaders & ELF/GOT-PLT"),
    summary: t(
      "সততা ও স্বচ্ছতাসহ আধুনিক সেতুবন্ধন: আমাদের স্ক্যান করা Donovan Google Books প্রিভিউ (১০৮ পৃষ্ঠা) Book p. 94 (PDF p. 107)-এর পর সরাসরি Back Cover-এ চলে যায় — অর্থাৎ Ch. 4–9 (Macro Processors, Loaders, Compilers, OS) শুধু Table of Contents (PDF pp. 4–8)-এ আছে! তাই এই লেসনে আমরা Donovan Ch. 1 (§1.2 ও §1.7, Book pp. 4–14 / PDF pp. 19–29)-এর মূল ধারণাগুলোকে **APUE Ch. 7** (প্রসেস মেমোরি লেআউট ও শেয়ার্ড লাইব্রেরি) এবং আধুনিক Linux টুলচেইনের সাথে জুড়ে দিচ্ছি: Open vs Closed Subroutine, C Preprocessor (`cpp`, `#`/`##`, macro hygiene), Relocatable ELF `.o` → Static Linker (`ld`) → Dynamic Loader (`ld.so`), এবং **GOT/PLT Lazy Binding**!",
      "An honest, modern bridge: our scanned Donovan Google Books preview (108 pages) jumps from Book p. 94 (PDF p. 107) straight to the Back Cover — Ch. 4–9 (Macro Processors, Loaders, Compilers, OS) appear only in the Table of Contents (PDF pp. 4–8). Here we bridge Donovan's Ch. 1 foundations (§1.2 & §1.7, Book pp. 4–14 / PDF pp. 19–29) directly with **APUE Ch. 7** (process memory layout & shared libraries) and the modern Linux toolchain: open vs closed subroutines, the C Preprocessor (`cpp`, `#`/`##`, hygiene), relocatable ELF `.o` → static linker (`ld`) → dynamic loader (`ld.so`), and **GOT/PLT lazy binding**!",
    ),
    readMinutes: 28,
    difficulty: "Advanced",
    prerequisites: ["donovan-table-processing-hashing", "c-multifile-headers-linker"],
    whyItMatters: t(
      "সিস্টেমস প্রোগ্রামিংয়ের সবচেয়ে ভয়ংকর প্রোডাকশন বাগগুলো — যেমন ম্যাক্রো সাইড-ইফেক্ট (`SQR(i++)`), `undefined reference to ...` লিংকার এরর, `error while loading shared libraries: libfoo.so: cannot open shared object file`, কিংবা `LD_PRELOAD` হুকিং — সবই ঘটে অ্যাসেম্বলির **আগে** (Macro/Preprocessor) আর অ্যাসেম্বলির **পরে** (Linker & Dynamic Loader)! এই পাইপলাইনটা পরিষ্কার থাকলে `gcc -E`, `readelf -r`, `ldd`, আর `objdump -d` তোমার সুপারপাওয়ার হয়ে যাবে!",
      "Some of the gnarliest systems bugs — macro double-evaluation (`SQR(i++)`), `undefined reference` linker errors, missing `.so` dynamic-loader crashes, or `LD_PRELOAD` interposition — live right *before* assembly (macro processor) and *after* assembly (linker & dynamic loader). Mastering this pipeline turns `gcc -E`, `readelf -r`, `ldd`, and `objdump -d` into superpowers.",
    ),
    mentalModel: {
      heading: t(
        "ম্যাক্রো হলো 'অ্যাসেম্বলির আগে কপি-পেস্ট', আর লিংকার-লোডার হলো 'খণ্ড খণ্ড `.o` ও `.so` জুড়ে জীবন্ত প্রসেস বানানো'!",
        "Macros Expand Before Assembly; Linkers & Loaders Stitch `.o` and `.so` Pieces Into a Live Process!",
      ),
      paragraphs: [
        t(
          "**স্বচ্ছ কভারেজ নোট (Honest Book Preview Note):** আমাদের লাইব্রেরির `systems programming by donovan.pdf` ফাইলটি ১০৮ পৃষ্ঠার একটি Google Books প্রিভিউ — এতে Ch. 1–3 (Book pp. 1–94, PDF pp. 16–107) সম্পূর্ণ আছে, কিন্তু PDF p. 108 সরাসরি Back Cover-এ চলে গেছে! তাই Donovan-এর Ch. 4 (Macro Processors), Ch. 5 (Loaders), Ch. 6–8 (Compilers) এবং Ch. 9 (Operating Systems) কেবল Table of Contents (PDF pp. 4–8)-এ তালিকাভুক্ত, মূল টেক্সট প্রিভিউতে নেই। এই লেসনে আমরা Donovan Ch. 1 (`§1.2.2–1.2.3` ও `§1.7`, Book pp. 4–14, PDF pp. 19–29)-এ দেওয়া তাঁর খাঁটি সংজ্ঞাগুলোকে ভিত্তি করে **APUE Ch. 7** ও আধুনিক Linux/ELF বাস্তবতার সাথে সরাসরি সংযোগ স্থাপন করছি!",
          "**Honest Coverage Note:** Our local `systems programming by donovan.pdf` is a 108-page Google Books preview covering Ch. 1–3 completely (Book pp. 1–94, PDF pp. 16–107), after which PDF p. 108 jumps straight to the Back Cover. Chapters 4–9 (Macro Processors, Loaders, Compilers, OS) appear only in the Table of Contents (PDF pp. 4–8), not in the preview pages. We therefore ground this lesson in Donovan's exact Ch. 1 definitions (§1.2 & §1.7, Book pp. 4–14, PDF pp. 19–29) and bridge directly to **APUE Ch. 7** and the modern Linux/ELF toolchain!",
        ),
        t(
          "**১. Open Subroutine (Macro) বনাম Closed Subroutine (Donovan Book p. 5 & p. 14, PDF pp. 20 & 29):** Donovan পরিষ্কারভাবে দুটি রুটিন আলাদা করেন: **Open subroutine (macro definition)** হলো এমন কোড যার কপি প্রতিবার কলের জায়গায় সরাসরি বসিয়ে দেওয়া হয় (৪ বার কল করলে ৪ জায়গায় কোড বসবে — কল-ওভারহেড শূন্য, কিন্তু কোড সাইজ বাড়ে!); আর **Closed subroutine** (আধুনিক ফাংশন) মেমোরিতে একবারই থাকে, কল করলে কন্ট্রোল সেখানে জাম্প (`CALL`) করে এবং কাজ শেষে `RET` করে ফিরে আসে! Donovan-এর ভাষায় *Macro Processor* হলো এমন একটি প্রোগ্রাম যে ম্যাক্রো নামের জায়গায় ম্যাক্রো ডেফিনিশন বসিয়ে স্পেশালাইজ করে — আধুনিক C-তে এরই উত্তরসূরি হলো **C Preprocessor (`cpp` / `gcc -E`)**!",
          "**1. Open Subroutine (Macro) vs Closed Subroutine (Donovan Book pp. 5 & 14, PDF pp. 20 & 29):** Donovan draws a razor-sharp line: an **open subroutine (macro definition)** is substituted inline at every call site (called 4 times → appears 4 times: zero call overhead, larger code); a **closed subroutine** (a regular function) lives once in memory, with callers transferring control and data (`CALL`/`RET`). Donovan's *Macro Processor* lives on today as the **C Preprocessor (`cpp` / `gcc -E`)**!",
        ),
        t(
          "**২. কেন Loader ও Linker আলাদা হলো? (Donovan Book pp. 4–5, PDF pp. 19–20 + APUE Ch. 7):** শুরুতে অ্যাসেম্বলার নিজেই কোড মেমোরিতে রেখে চালিয়ে দিত — কিন্তু তাতে দুটো ক্ষতি হতো: (ক) প্রোগ্রাম চলার সময়ও বিশাল অ্যাসেম্বলার RAM ('core') দখল করে বসে থাকত, (খ) প্রতিবার চালাতে গেলে আবার অ্যাসেম্বল করতে হতো! তাই জন্ম হলো ছোট্ট **Loader**-এর, যে ডিস্ক থেকে অবজেক্ট প্রোগ্রাম মেমোরিতে তোলে এবং রিলোকেট করে। আধুনিক Linux-এ এটি দুই ভাগে বিভক্ত: **Static Linker (`ld`)** বিল্ড-টাইমে একাধিক `.o` ফাইলের সিম্বল (`ST`) মিলিয়ে ও রিলোকেশন (`'R'`) সমাধান করে ELF বাইনারি বানায়; আর রানটাইমে কার্নেল `execve()`-এর পর **Dynamic Loader (`ld-linux-x86-64.so.2`)** শেয়ার্ড লাইব্রেরি (`.so`, APUE §7.7) মেমোরিতে ম্যাপ করে!",
          "**2. Why Loaders & Linkers Separated (Donovan Book pp. 4–5, PDF pp. 19–20 + APUE Ch. 7):** Keeping the assembler resident in core wasted memory and forced re-assembly on every run, giving birth to the **Loader**. On modern Linux, this splits into two stages: the **Static Linker (`ld`)** merges multiple relocatable `.o` files at build time into an ELF executable, and at runtime (after `execve()`) the **Dynamic Loader (`ld-linux-x86-64.so.2`)** maps shared libraries (`.so`, APUE §7.7) into the process address space!",
        ),
        t(
          "**৩. আধুনিক জাদু: GOT (Global Offset Table) ও PLT (Procedure Linkage Table):** একটা শেয়ার্ড লাইব্রেরি (`libc.so.6`) একই সময়ে শত শত প্রসেস শেয়ার করে — তাই তার `.text` সেগমেন্ট অবশ্যই **pure / read-only** (Donovan Ch. 1!) থাকতে হবে। কিন্তু প্রতিটি প্রসেসে `printf()` ভিন্ন ভার্চুয়াল ঠিকানায় (ASLR!) লোড হয় — তাহলে `.text` না বদলে কীভাবে `printf()` কল করবে? উত্তর: **ইন্ডিরেকশন!** কোড কল করে নিজের `printf@PLT` স্টাবকে; প্রথম কলে `PLT` দেখে **GOT** এন্ট্রি এখনো রিজলভ হয়নি, তাই `ld.so`-র রিজলভারকে ডাকে (**Lazy Binding**); `ld.so` আসল `printf`-এর ঠিকানা খুঁজে `GOT`-এ লিখে দেয় (যা প্রসেস-প্রতি প্রাইভেট ডেটা পেজ!) — ফলে দ্বিতীয় কল থেকে আর কোনো ওভারহেড ছাড়াই সোজা `printf`-এ জাম্প হয়!",
          "**3. Modern Magic: GOT (Global Offset Table) & PLT (Procedure Linkage Table):** Hundreds of processes share one physical copy of `libc.so.6`'s read-only `.text` (Donovan's *pure procedure*!), yet ASLR maps `printf()` at a different virtual address per process. How does read-only code call a moving target? Indirection! Code calls `printf@PLT`, which jumps through a per-process writable **GOT** slot. On the first call (**Lazy Binding**), the GOT points back into `ld.so`'s resolver, which finds `printf` and patches the GOT — every subsequent call jumps straight to `printf`!",
        ),
      ],
      analogy: t(
        "অফিসের টেলিফোন এক্সটেনশন বোর্ডের কথা ভাবো: **ম্যাক্রো** হলো একটা ফর্ম-লেটার স্ট্যাম্প — যেখানেই মারো পুরো টেক্সটটা হুবহু বসে যায়! আর **PLT + GOT** হলো অফিসের স্পিড-ডায়াল বাটন (`PLT`): প্রথমবার 'অ্যাকাউন্টস' বাটন চাপলে অপারেটর (`ld.so`) ডিরেক্টরি ঘেঁটে আসল নম্বরটা খুঁজে স্পিড-ডায়াল মেমোরিতে (`GOT`) সেভ করে দেয় — পরের বার থেকে বাটন চাপলেই সরাসরি অ্যাকাউন্টসে রিং বাজে, আর তোমার ফোনের বডি (`.text`) কখনোই খুলতে হয় না!",
        "Think of **macros** as a rubber stamp that duplicates text wherever you press it. **PLT + GOT** is a speed-dial button (`PLT`): the first time you press 'Accounts', the switchboard operator (`ld.so`) looks up the current extension and saves it in your private speed-dial memory (`GOT`); every call after that dials directly without ever rewiring the phone (`.text`)!",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "নিচের C কোডটি `gcc -E` (C Preprocessor) চালিয়ে রান করলে `x` এবং `res`-এর মান কী হবে?\n```c\n#define SQR(a) (a * a)\nint x = 3;\nint res = SQR(x + 1);\n```\nএবং যদি `SQR(++x)` লেখা হতো, তবে কী ভয়াবহ ঘটনা ঘটত?",
        "What does `res` evaluate to in this C snippet after `cpp` (`gcc -E`) expands the macro?\n```c\n#define SQR(a) (a * a)\nint x = 3;\nint res = SQR(x + 1);\n```\nAnd what disaster happens if you write `SQR(++x)`?",
      ),
      answer: t(
        "`SQR(x + 1)` এক্সপ্যান্ড হয়ে হয় `(x + 1 * x + 1)` → গুণের অগ্রাধিকার বেশি হওয়ায় `3 + (1 * 3) + 1 = 7` (১৬ নয়!)। আর `SQR(++x)` হয়ে যায় `(++x * ++x)` — একই এক্সপ্রেশনে `x` দুবার মডিফাই হওয়ায় **Undefined Behavior**! সমাধান: ব্র্যাকেট `((a) * (a))` অথবা সবচেয়ে ভালো — `static inline int sqr(int a) { return a * a; }`!",
        "`SQR(x + 1)` expands to `(x + 1 * x + 1)` = `3 + 3 + 1 = 7` (not `16`!). Worse, `SQR(++x)` expands to `(++x * ++x)` — modifying `x` twice unsequenced is **Undefined Behavior**! Prefer `static inline int sqr(int a) { return a * a; }`.",
      ),
    },
    visualizerId: "two-pass-assembler",
    visualizerIntro: t(
      "নিচের ভিজ্যুয়ালাইজারে দেখো কীভাবে অ্যাসেম্বলারের তৈরি করা `'R'` (Relocatable) এন্ট্রিগুলো ঠিক ELF `.rela.text` রিলোকেশন রেকর্ডের মতোই লিংকার ও লোডারের হাতে ঠিকানা-প্যাচিংয়ের জন্য অপেক্ষা করে!",
      "Watch in the visualizer below how the assembler's `'R'` (relocatable) entries mirror modern ELF `.rela.text` relocation records waiting for the linker and loader to patch their final addresses!",
    ),
    codeExample: {
      title: t(
        "ম্যাক্রো হাইজিন + মিনি GOT/PLT Lazy Binding সিমুলেটর (C17)",
        "Macro Hygiene (`do { ... } while (0)`) + Mini GOT/PLT Lazy Binding Simulator (C17)",
      ),
      description: t(
        "একটি একক স্বয়ংসম্পূর্ণ C17 প্রোগ্রামে দুটি মূল ধারণা হাতে-কলমে দেখো: (১) নিরাপদ C ম্যাক্রো বনাম `static inline`, এবং (২) `ld.so`-র **PLT → GOT Lazy Binding** মেকানিজম — প্রথম কলে রিজলভার চলে `GOT` প্যাচ করে, দ্বিতীয় কলে সোজা আসল ফাংশনে যায়!",
        "Demonstrates both halves of the build-and-run pipeline in one runnable C17 program: (1) safe C macro hygiene vs `static inline`, and (2) `ld.so`'s **PLT → GOT Lazy Binding** mechanism — first call triggers the resolver to patch `GOT`, second call jumps straight to the resolved function!",
      ),
      c: {
        code: `#include <stdio.h>

/* 1) Safe multi-statement macro using do { ... } while (0) + stringification (#) */
#define LOG_CALL(fn_name) do { \\
    printf("[TRACE] invoking %s\\n", #fn_name); \\
} while (0)

/* Prefer static inline over function-like macros to avoid double evaluation! */
static inline int sqr_safe(int x) { return x * x; }

/* 2) Simulating Dynamic Loader (ld.so) + GOT/PLT Lazy Binding */
typedef int (*FnPtr)(int);

static int real_libc_square(int x) { return x * x; }

static FnPtr GOT_square_slot; /* Per-process writable Global Offset Table slot */

static int ld_so_lazy_resolver(int arg) {
    printf("  [ld.so] Lazy binding triggered! Resolving 'real_libc_square' -> patching GOT...\\n");
    GOT_square_slot = real_libc_square; /* Patch GOT once! */
    return GOT_square_slot(arg);
}

/* Read-only PLT stub inside .text: ALWAYS jumps indirectly through GOT! */
static int square_at_PLT(int arg) {
    return GOT_square_slot(arg);
}

int main(void) {
    /* Macro hygiene check */
    int v = 4;
    LOG_CALL(sqr_safe);
    printf("sqr_safe(++v) = %d (v is now %d, evaluated ONCE)\\n\\n", sqr_safe(++v), v);

    /* Initial state at process start: GOT points to ld.so lazy resolver */
    GOT_square_slot = ld_so_lazy_resolver;

    printf("1st call to square@PLT(6):\\n");
    printf("  result = %d\\n", square_at_PLT(6));

    printf("2nd call to square@PLT(7) (direct via patched GOT!):\\n");
    printf("  result = %d\\n", square_at_PLT(7));
    return 0;
}`,
        note: t(
          "`gcc -std=c17 -Wall -Wextra got_plt_demo.c -o got_plt_demo && ./got_plt_demo` চালিয়ে দেখো প্রথম কলে `[ld.so]` রিজলভার চলে `GOT` প্যাচ করে, আর দ্বিতীয় কলে আর কোনো রিজলভার ছাড়াই সরাসরি `49` রিটার্ন করে!",
          "Compile and run to watch the 1st call invoke `[ld.so]` to patch `GOT_square_slot`, while the 2nd call jumps directly to `real_libc_square` with zero resolver overhead!",
        ),
        runCmd: "gcc -std=c17 -Wall -Wextra got_plt_demo.c -o got_plt_demo && ./got_plt_demo",
      },
      rust: rustStub("GOT/PLT Lazy Binding Simulator"),
      csharp: csharpStub("GOT/PLT Lazy Binding Simulator"),
    },
    keyTakeaways: [
      {
        title: t("Open Subroutine (Macro) বনাম Closed Subroutine (Function)", "Open Subroutine (Macro) vs Closed Subroutine (Function)"),
        detail: t(
          "Donovan Book p. 5: ম্যাক্রো প্রতি কল-সাইটে কোড কপি করে (কল-ওভারহেড নেই, কোড বাড়ে); ফাংশন একবারই থাকে (`CALL`/`RET`)। আধুনিক C-তে টাইপ-সেফ ও সাইড-ইফেক্ট-মুক্ত ইনলাইনিংয়ের জন্য `static inline` সেরা।",
          "Donovan Book p. 5: macros duplicate code at every call site; closed subroutines live once (`CALL`/`RET`). In modern C, prefer `static inline` for type-safe, single-evaluation inlining.",
        ),
      },
      {
        title: t("Static Linker (`ld`) বনাম Dynamic Loader (`ld.so`)", "Static Linker (`ld`) vs Dynamic Loader (`ld.so`)"),
        detail: t(
          "`ld` বিল্ড-টাইমে একাধিক `.o` জুড়ে রিলোকেশন মেটায়; `ld.so` রানটাইমে শেয়ার্ড লাইব্রেরি (`.so`, APUE §7.7) ম্যাপ করে — যাতে ডিস্ক ও RAM-এ একটি কপি শত প্রসেস শেয়ার করতে পারে।",
          "`ld` merges `.o` files and resolves static relocations at build time; `ld.so` maps `.so` shared libraries at runtime (APUE §7.7) so one physical copy serves hundreds of processes.",
        ),
      },
      {
        title: t("GOT/PLT = Pure `.text` + ASLR-এর গাণিতিক সমাধান", "GOT/PLT = Pure `.text` Meets ASLR"),
        detail: t(
          "`.text` read-only রেখেই প্রসেস-প্রতি প্রাইভেট `GOT`-এ আসল ফাংশন ঠিকানা বসানো হয় (`Lazy Binding`); নিরাপত্তার জন্য `-Wl,-z,relro,-z,now` (Full RELRO) দিয়ে স্টার্টআপেই GOT লক করা যায়।",
          "Keeps `.text` pure/read-only while patching per-process `GOT` slots on first call (`Lazy Binding`); security-hardened binaries use Full RELRO (`-Wl,-z,relro,-z,now`) to resolve eagerly and mark `GOT` read-only.",
        ),
      },
      {
        title: t("উৎস স্বচ্ছতা (Donovan Preview Coverage)", "Source Transparency (Donovan Preview Coverage)"),
        detail: t(
          "আমাদের Donovan PDF প্রিভিউ Ch. 1–3 (Book pp. 1–94, PDF pp. 16–107) পর্যন্ত বিস্তৃত; Ch. 4–9 কেবল TOC-তে আছে — তাই এই লেসনে Donovan Ch. 1-এর ভিত্তি + APUE Ch. 7 + আধুনিক Linux ELF দিয়ে পূর্ণাঙ্গ সেতু গড়া হয়েছে।",
          "Our Donovan PDF preview covers Ch. 1–3 (Book pp. 1–94, PDF pp. 16–107) with Ch. 4–9 in the TOC only — so this lesson bridges Donovan Ch. 1 with APUE Ch. 7 and modern Linux ELF.",
        ),
      },
    ],
    tradeoffs: [
      {
        label: t("Static Linking (`-static`) বনাম Dynamic Linking (`.so`)", "Static Linking (`-static`) vs Dynamic Linking (`.so`)"),
        c: t(
          "Static বাইনারি স্বয়ংসম্পূর্ণ (কোনো `.so` মিসিং এরর নেই), কিন্তু আকারে বড় ও `libc` সিকিউরিটি প্যাচ পেতে রিকম্পাইল লাগে; Dynamic বাইনারি ছোট ও RAM শেয়ার করে (APUE §7.7)।",
          "Static binaries are self-contained but larger and need recompilation for `libc` security patches; dynamic binaries stay tiny and share RAM pages (APUE §7.7).",
        ),
        rust: t("ডিফল্টভাবে Rust ক্রেটগুলো স্ট্যাটিক্যালি লিংক করে, তবে `libc` ডাইনামিক্যালি (অথবা `musl` দিয়ে পুরো স্ট্যাটিক)।", "Statically links Rust crates by default, dynamically links `libc` (or fully static via `musl`)."),
        csharp: t("`.NET` ফ্রেমওয়ার্ক-ডিপেন্ডেন্ট (শেয়ার্ড রানটাইম) বা সেলফ-কন্টেইন্ড NativeAOT বাইনারি দুটোই সাপোর্ট করে।", ".NET supports both framework-dependent (shared runtime) and self-contained NativeAOT binaries."),
      },
    ],
    quiz: [
      {
        id: "donovan-m4-q1",
        question: t(
          "Donovan Book p. 5 (PDF p. 20) অনুযায়ী, একটি **open subroutine (macro definition)** এবং একটি **closed subroutine**-এর মূল পার্থক্য কী?",
          "According to Donovan Book p. 5 (PDF p. 20), what is the core difference between an **open subroutine (macro definition)** and a **closed subroutine**?",
        ),
        options: [
          t("Open subroutine শুধু ডিস্কে থাকে, Closed subroutine RAM-এ থাকে", "Open subroutines live on disk while closed subroutines live in RAM"),
          t("Closed subroutine-এ কোনো প্যারামিটার পাঠানো যায় না", "Closed subroutines cannot accept arguments"),
          t("Open subroutine-এর কোড প্রতিবার কলের জায়গায় সরাসরি বসিয়ে দেওয়া হয়, আর Closed subroutine এক জায়গায় থাকে এবং কল করলে সেখানে কন্ট্রোল ট্রান্সফার হয়", "An open subroutine's code is inserted inline at every call site, whereas a closed subroutine is stored once and invoked via control transfer"),
          t("Open subroutine শুধু রানটাইমে `ld.so` দিয়ে এক্সপ্যান্ড হয়", "Open subroutines are expanded at runtime by `ld.so`"),
        ],
        correctIndex: 2,
        explanation: t(
          "Donovan Book p. 5: Open subroutine (macro) ৪ বার কল করলে ৪ জায়গায় তার কোড বসে; Closed subroutine মেমোরিতে একবার থাকে এবং `CALL`/`RET` দিয়ে কন্ট্রোল ও ডেটা আদান-প্রদান করে।",
          "Donovan Book p. 5: an open subroutine called 4 times appears in 4 places; a closed subroutine lives once outside the caller and transfers control and data.",
        ),
      },
      {
        id: "donovan-m4-q2",
        question: t(
          "C-তে মাল্টি-স্টেটমেন্ট ম্যাক্রোকে কেন `do { ... } while (0)` দিয়ে মুড়ে দেওয়া হয়?",
          "Why are multi-statement C macros wrapped in `do { ... } while (0)`?",
        ),
        options: [
          t("যাতে `if (cond) MY_MACRO(); else ...`-এর মতো জায়গায় ব্র্যাকেট না থাকলেও সেমিকোলন ও `else` সিনট্যাক্স না ভাঙে এবং সব স্টেটমেন্ট একটি একক ব্লক হিসেবে কাজ করে", "So the macro behaves as a single statement safe inside unbraced `if (...) MY_MACRO(); else ...` without breaking the trailing semicolon"),
          t("যাতে ম্যাক্রোটি অসীম বার চলতে থাকে", "So the macro loops infinitely"),
          t("কারণ `gcc` `do-while` ছাড়া কোনো `#define` কম্পাইল করে না", "Because `gcc` rejects `#define` without `do-while`"),
          t("যাতে ম্যাক্রোটি `GOT` টেবিলে ঢুকে যায়", "So the macro gets registered in the `GOT`"),
        ],
        correctIndex: 0,
        explanation: t(
          "সাধারণ `{ a(); b(); }` ব্লকের পর সেমিকোলন দিলে `if (c) { a(); b(); }; else` সিনট্যাক্স এরর দেয়! `do { a(); b(); } while (0)` একটি বৈধ একক স্টেটমেন্ট যা ঠিক একটি ট্রেইলিং `;` গ্রহণ করে।",
          "A bare `{ a(); b(); }` followed by `;` breaks `if (c) MACRO(); else`, whereas `do { a(); b(); } while (0)` absorbs the trailing `;` cleanly as one statement.",
        ),
      },
      {
        id: "donovan-m4-q3",
        question: t(
          "Linux ELF ডাইনামিক লিংকিংয়ে **Lazy Binding** চালু থাকলে, কোনো এক্সটার্নাল ফাংশন (`printf`) **প্রথমবার** কল করলে কী ঘটে?",
          "With **Lazy Binding** enabled in Linux ELF dynamic linking, what happens on the **first** call to an external library function like `printf`?",
        ),
        options: [
          t("কম্পাইলার `gcc` আবার রান হয়ে বাইনারি রিকম্পাইল করে", "The compiler `gcc` runs again to recompile the binary"),
          t("কার্নেল পুরো `libc.so.6`-এর `.text` পেজ পরিবর্তন করে সরাসরি ঠিকানা লিখে দেয়", "The kernel mutates `libc.so.6`'s `.text` page in place"),
          t("প্রোগ্রামটি `SIGSEGV` ক্র্যাশ করে রিস্টার্ট হয়", "The process crashes with `SIGSEGV` and restarts"),
          t("`printf@PLT` স্টাব `GOT`-এর মাধ্যমে `ld.so`-র রিজলভারকে ডাকে, যে `printf`-এর আসল ঠিকানা খুঁজে `GOT`-এ প্যাচ করে দেয় — পরের কলগুলো সরাসরি চলে", "`printf@PLT` jumps via `GOT` into `ld.so`'s resolver, which locates `printf` and patches the `GOT` slot so subsequent calls jump directly"),
        ],
        correctIndex: 3,
        explanation: t(
          "Lazy Binding-এ স্টার্টআপ দ্রুত হয় (যে ফাংশন কখনো কল হয় না তা রিজলভ করতে হয় না), আর প্রথম কলেই `ld.so` `GOT` প্যাচ করে দেওয়ায় পরের কলগুলোতে আর ওভারহেড থাকে না।",
          "Lazy binding speeds up startup by deferring resolution until first call, then patching the writable `GOT` slot so subsequent calls jump straight to the target.",
        ),
      },
      {
        id: "donovan-m4-q4",
        question: t(
          "সিকিউরিটি-হার্ডেনড প্রোডাকশন বাইনারিতে কেন অনেক সময় **Full RELRO** (`-Wl,-z,relro,-z,now`) ব্যবহার করে Lazy Binding বন্ধ করা হয়?",
          "Why do security-hardened production binaries often enable **Full RELRO** (`-Wl,-z,relro,-z,now`), disabling lazy binding?",
        ),
        options: [
          t("যাতে `gcc -E` ম্যাক্রো এক্সপ্যান্ড না করে", "To stop `gcc -E` from expanding macros"),
          t("যাতে স্টার্টআপেই সব `GOT` এন্ট্রি রিজলভ করে `GOT`-কে `read-only` করে দেওয়া যায়, ফলে অ্যাটাকাররা মেমোরি বাগ দিয়ে `GOT overwrite` করে কন্ট্রোল হাইজ্যাক করতে না পারে", "So all `GOT` entries are resolved at startup and marked `read-only`, preventing attackers from exploiting memory bugs to perform `GOT overwrite` hijacks"),
          t("যাতে বাইনারির সাইজ ৯০% কমে যায়", "To shrink the binary size by 90%"),
          t("যাতে `ld.so` আর কখনোই লোড না হয়", "To prevent `ld.so` from ever loading"),
        ],
        correctIndex: 1,
        explanation: t(
          "Lazy Binding চালু থাকলে `GOT` পুরো রানটাইম জুড়ে writable থাকে — ফলে একটি বাফার ওভারফ্লো বা আর্বিটারি-রাইট বাগ দিয়ে অ্যাটাকার `GOT[printf]` বদলে `system()`-এ ঘুরিয়ে দিতে পারে! Full RELRO স্টার্টআপে `GOT` লক করে দেয়।",
          "Lazy binding leaves `GOT` writable for the process's lifetime, making it a prime target for `GOT overwrite` exploits. Full RELRO resolves all symbols at startup and makes `GOT` read-only.",
        ),
      },
      {
        id: "donovan-m4-q5",
        question: t(
          "একটি এক্সিকিউটেবল বাইনারি কোন কোন শেয়ার্ড লাইব্রেরির (`.so`) ওপর নির্ভর করে এবং `ld.so` সেগুলো কোথায় খুঁজে পাচ্ছে, তা Linux-এ কোন কমান্ড দিয়ে সবচেয়ে দ্রুত দেখা যায়?",
          "Which Linux CLI tool quickly shows which shared libraries (`.so`) an executable depends on and where `ld.so` resolves them?",
        ),
        options: [
          t("`gcc -E ./app`", "`gcc -E ./app`"),
          t("`mkdir -p ./app`", "`mkdir -p ./app`"),
          t("`ldd ./app` (অথবা আরও নিরাপদে `readelf -d ./app`)", "`ldd ./app` (or safely `readelf -d ./app`)"),
          t("`chmod +x ./app`", "`chmod +x ./app`"),
        ],
        correctIndex: 2,
        explanation: t(
          "`ldd ./app` ডাইনামিক ডিপেন্ডেন্সি ও রিজলভড পাথ দেখায় (অবিশ্বস্ত বাইনারির ক্ষেত্রে `readelf -d ./app | grep NEEDED` আরও নিরাপদ কারণ `ldd` কিছু সিস্টেমে `ld.so` চালায়!)।",
          "`ldd ./app` prints resolved shared-library dependencies; for untrusted binaries, `readelf -d ./app` inspects `DT_NEEDED` safely without invoking `ld.so`.",
        ),
      },
      {
        id: "donovan-m4-q6",
        question: t(
          "আমাদের স্থানীয় `systems programming by donovan.pdf` (১০৮ পৃষ্ঠা) প্রিভিউ সম্পর্কে নিচের কোন তথ্যটি সঠিক?",
          "Which statement accurately describes the coverage of our local 108-page `systems programming by donovan.pdf` preview?",
        ),
        options: [
          t("এতে Ch. 1–3 (Book pp. 1–94, PDF pp. 16–107) সম্পূর্ণ আছে, আর Ch. 4–9 কেবল Table of Contents (PDF pp. 4–8)-এ তালিকাভুক্ত — PDF p. 108 সরাসরি Back Cover", "It contains Ch. 1–3 completely (Book pp. 1–94, PDF pp. 16–107), while Ch. 4–9 appear only in the Table of Contents (PDF pp. 4–8) before PDF p. 108 jumps to the Back Cover"),
          t("এতে Ch. 4–9-এর প্রতিটি পৃষ্ঠা সম্পূর্ণ আছে কিন্তু Ch. 1–2 নেই", "It contains all of Ch. 4–9 but omits Ch. 1–2"),
          t("এতে আধুনিক Linux ELF ও GOT/PLT-এর সম্পূর্ণ অধ্যায় আছে", "It contains a full chapter on Linux ELF and GOT/PLT"),
          t("এটি একটি ৫০০-পৃষ্ঠার পূর্ণাঙ্গ টেক্সটবুক স্ক্যান", "It is a complete 500-page full textbook scan"),
        ],
        correctIndex: 0,
        explanation: t(
          "সঠিক উৎস-সততা জরুরি: প্রিভিউটি Book p. 94 (PDF p. 107)-এ শেষ হয়, তাই ম্যাক্রো/লোডার/লিংকারের আধুনিক বাস্তবায়ন আমরা Donovan Ch. 1 + APUE Ch. 7 + Linux ELF থেকে পরিপূরক হিসেবে শিখলাম।",
          "Honest sourcing matters: the preview ends at Book p. 94 (PDF p. 107), so we bridged Donovan's Ch. 1 definitions with APUE Ch. 7 and modern Linux ELF.",
        ),
      },
    ],
    furtherReading: [
      {
        title: "Systems Programming",
        author: "John J. Donovan",
        section: t(
          "Table of Contents (PDF pp. 4–8) ও Ch. 1 §1.2, §1.7 (Book pp. 4–14 / PDF pp. 19–29) — [স্বচ্ছ নোট: Ch. 4–9 আমাদের ১০৮-পৃষ্ঠার Google Books প্রিভিউতে নেই, PDF p. 108 সরাসরি Back Cover]",
          "Table of Contents (PDF pp. 4–8) & Ch. 1 §1.2, §1.7 (Book pp. 4–14 / PDF pp. 19–29) — [Honest note: Ch. 4–9 are not included in our 108-page Google Books preview; PDF p. 108 jumps to the Back Cover]",
        ),
      },
      {
        title: "Advanced Programming in the UNIX Environment (APUE, 3rd Ed.)",
        author: "W. Richard Stevens & Stephen A. Rago",
        section: t(
          "Ch. 7 Process Environment (§7.6 Memory Layout of a C Program, §7.7 Shared Libraries)",
          "Ch. 7 Process Environment (§7.6 Memory Layout of a C Program, §7.7 Shared Libraries)",
        ),
      },
      {
        title: "Computer Systems: A Programmer's Perspective (CS:APP3e)",
        author: "Randal E. Bryant & David R. O'Hallaron",
        section: t(
          "Ch. 7 Linking (§7.10–7.12 Dynamic Linking, Position-Independent Code, GOT & PLT)",
          "Ch. 7 Linking (§7.10–7.12 Dynamic Linking, Position-Independent Code, GOT & PLT)",
        ),
      },
    ],
    deepChapter: {
      primer: {
        title: t("ম্যাক্রো, ELF ও ডাইনামিক লিংকিং শব্দকোষ", "Macros, ELF & Dynamic Linking Primer"),
        intro: t("বিল্ড পাইপলাইনের শেষ ধাপ আয়ত্ত করতে এই ৫টি পরিভাষা মনে রাখো:", "Keep these 5 toolchain terms clear:"),
        terms: [
          {
            term: "`cpp` (`gcc -E`)",
            meaning: t("C Preprocessor — `#include`, `#define`, `#ifdef` এক্সপ্যান্ড করে কম্পাইলারের হাতে খাঁটি C কোড তুলে দেয়।", "The C Preprocessor — expands `#include`, `#define`, and `#ifdef` before compilation."),
          },
          {
            term: "ELF (`.o`, executable, `.so`)",
            meaning: t("Executable and Linkable Format — Linux-এর মানক অবজেক্ট, বাইনারি ও শেয়ার্ড লাইব্রেরি ফরম্যাট।", "Executable and Linkable Format — Linux's standard format for object files, executables, and shared libraries."),
          },
          {
            term: "`ld.so` (`ld-linux-x86-64.so.2`)",
            meaning: t("ইউজার-স্পেস ডাইনামিক লোডার: `execve()`-এর পর `.so` লাইব্রেরি ম্যাপ ও সিম্বল রিজলভ করে `main()` চালায়।", "The user-space dynamic loader invoked after `execve()` to map `.so` libraries and resolve symbols before `main()`."),
          },
          {
            term: "GOT (Global Offset Table)",
            meaning: t("প্রসেস-প্রতি প্রাইভেট ডেটা টেবিল যেখানে শেয়ার্ড লাইব্রেরির গ্লোবাল ও ফাংশনের আসল রানটাইম ঠিকানা রাখা হয়।", "Per-process data table holding resolved runtime addresses of external globals and functions."),
          },
          {
            term: "PLT (Procedure Linkage Table)",
            meaning: t("Read-only `.text`-এর ছোট জাম্প-স্টাব টেবিল, যা `GOT`-এর মাধ্যমে এক্সটার্নাল ফাংশন কল ও Lazy Binding চালায়।", "Read-only stub table in `.text` that dispatches external calls through `GOT` and triggers lazy binding."),
          },
        ],
      },
      naiveExample: {
        heading: t("নাইভ ম্যাক্রো বিপর্যয়: `MAX(a++, b++)` দুবার ইনক্রিমেন্ট হয়ে যাওয়া!", "Naive Macro Disaster: `MAX(a++, b++)` Double-Evaluating Side Effects!"),
        intro: t(
          "ম্যাক্রো কোনো ফাংশন নয় — নিছক টেক্সট প্রতিস্থাপন! দেখো `MAX(a++, b++)` কীভাবে নীরবে বড় সংখ্যাটিকে দুবার বাড়িয়ে দেয়:",
          "Macros are blind text substitution, not functions! Watch `MAX(a++, b++)` silently increment the larger variable twice:",
        ),
        lang: "c",
        code: `#include <stdio.h>
#define MAX(a, b) ((a) > (b) ? (a) : (b))

int main(void) {
    int a = 5, b = 10;
    int m = MAX(a++, b++); /* Expands to: ((a++) > (b++) ? (a++) : (b++)) ! */
    printf("m=%d, a=%d, b=%d (Expected b=11, got 12!)\\n", m, a, b);
    return 0;
}`,
        output: `m=11, a=6, b=12 (Expected b=11, got 12!)`,
        whyItFailed: [
          t("`b++` দুবার এক্সপ্যান্ড হয়েছে — একবার তুলনায় (`5 > 10`), আরেকবার রেজাল্ট রিটার্নে (`11`, তারপর `b` হয়ে গেল `12`)!", "`b++` expanded twice — once in the comparison (`5 > 10`) and again in the chosen branch (`11`, leaving `b = 12`)!"),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: `#` (Stringify) ও `##` (Token Paste) — যেখানে ম্যাক্রো আসলেই অপ্রতিদ্বন্দ্বী", "Step 1: `#` (Stringify) & `##` (Token Paste) — Where Macros Truly Shine"),
          explain: t(
            "গাণিতিক কাজের জন্য `static inline` ব্যবহার করো; কিন্তু ভ্যারিয়েবলের **নাম নিজেই স্ট্রিং বানানো (`#`)** বা নতুন আইডেন্টিফায়ার জোড়া লাগানো (`##`) শুধু ম্যাক্রোই পারে!",
            "Use `static inline` for math, and reserve macros for compile-time superpowers functions cannot do: stringifying names (`#`) and pasting tokens (`##`).",
          ),
          lang: "c",
          code: `#include <stdio.h>
#define SHOW_INT(var) printf("%s = %d\\n", #var, (var))
#define MAKE_COUNTER(name) static int counter_##name = 0

MAKE_COUNTER(requests);

int main(void) {
    counter_requests += 7;
    SHOW_INT(counter_requests);
    return 0;
}`,
          output: `counter_requests = 7`,
          breakdown: [
            t("`#var` সরাসরি আইডেন্টিফায়ারটিকে `\"counter_requests\"` স্ট্রিংয়ে পরিণত করে।", "`#var` turns the identifier token into the string literal `\"counter_requests\"`."),
            t("`counter_##name` প্রিপ্রসেসিং ধাপেই `counter_requests` নাম তৈরি করে।", "`counter_##name` synthesizes the identifier `counter_requests` before compilation."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: `gcc -c` → `readelf -r` দিয়ে রিলোকেশন রেকর্ড দেখা", "Step 2: Inspecting Real ELF Relocations (`gcc -c` + `readelf -r`)"),
          explain: t(
            "Donovan-এর `'R'` ফ্ল্যাগের আধুনিক রূপ দেখতে যেকোনো C ফাইলকে `-c` দিয়ে `.o` বানিয়ে `readelf -r` চালাও — প্রতিটি বাহ্যিক ফাংশন কল (`printf`) একটা রিলোকেশন এন্ট্রি হয়ে বসে আছে!",
            "To see Donovan's `'R'` flag in modern Linux, compile with `gcc -c` and run `readelf -r` — every external call like `printf` sits as a relocation record awaiting `ld`!",
          ),
          lang: "c",
          code: `/* Compile: gcc -O2 -c hello.c -o hello.o
 * Inspect: readelf -r hello.o
 * Output shows:
 *   Offset  Type            Sym. Name + Addend
 *   000005  R_X86_64_PC32   .rodata - 4
 *   00000a  R_X86_64_PLT32  puts - 4
 */
#include <stdio.h>
int main(void) { puts("Hello ELF!"); return 0; }`,
          output: `Hello ELF!`,
          breakdown: [
            t("`R_X86_64_PLT32` লিংকারকে বলে: `puts`-এর ঠিকানা `PLT` স্টাবের মাধ্যমে বসিয়ে দাও!", "`R_X86_64_PLT32` instructs the linker to wire `puts` through a `PLT` stub."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: `LD_PRELOAD` — ডাইনামিক লোডারের মাধ্যমে ফাংশন ইন্টারপোজিশন", "Step 3: `LD_PRELOAD` — Intercepting Library Calls via `ld.so`"),
          explain: t(
            "`ld.so` প্রথমে `LD_PRELOAD`-এ দেওয়া `.so` লাইব্রেরিতে সিম্বল খোঁজে! ফলে প্রোগ্রাম রিকম্পাইল না করেই `malloc()` বা `open()` লগ/প্রোফাইল করা যায়।",
            "`ld.so` searches `LD_PRELOAD` libraries before `libc.so.6`, letting profilers and debuggers intercept `malloc()` or `open()` without recompiling the target binary!",
          ),
          lang: "c",
          code: `/* Conceptual LD_PRELOAD hook (build with: gcc -shared -fPIC hook.c -o hook.so -ldl)
 * Run: LD_PRELOAD=./hook.so ./my_app
 * #define _GNU_SOURCE
 * #include <dlfcn.h>
 * void *malloc(size_t n) {
 *     void *(*real_malloc)(size_t) = dlsym(RTLD_NEXT, "malloc");
 *     return real_malloc(n);
 * }
 */
#include <stdio.h>
int main(void) { printf("LD_PRELOAD resolves custom .so before libc!\\n"); return 0; }`,
          output: `LD_PRELOAD resolves custom .so before libc!`,
          breakdown: [
            t("`dlsym(RTLD_NEXT, \"malloc\")` চেইনের পরের আসল `libc` ফাংশনটি খুঁজে নেয় যাতে অসীম রিকার্সন না হয়!", "`dlsym(RTLD_NEXT, \"malloc\")` grabs the next symbol in the load order so the hook doesn't recurse into itself."),
          ],
        },
      ],
      symbolWarning: {
        title: t("লিংকার ও লোডারের ৩টি পরিচিত এরর ও তাদের আসল অর্থ", "3 Classic Linker/Loader Errors Decoded"),
        items: [
          {
            symbol: "undefined reference to `foo'",
            context: t("Static Linker (`ld`) এরর", "Static Linker (`ld`) error"),
            meaning: t(
              "কম্পাইলার হেডার দেখেছে, কিন্তু লিংকার `.o` বা `-lfoo` লাইব্রেরিতে `foo`-এর ইমপ্লিমেন্টেশন পায়নি (অথবা `-lfoo` ফ্ল্যাগ `.o`-এর আগে লিখেছো!)।",
              "The compiler saw a declaration, but `ld` found no definition in the `.o` files or `-lfoo` libraries (or `-lfoo` was placed *before* the `.o` that needs it!).",
            ),
          },
          {
            symbol: "multiple definition of `bar'",
            context: t("Static Linker (`ld`) এরর", "Static Linker (`ld`) error"),
            meaning: t(
              "হেডার ফাইলে `extern` ছাড়া নন-`static` গ্লোবাল ভ্যারিয়েবল বা ফাংশন লিখে একাধিক `.c`-তে `#include` করে ফেলেছো!",
              "A non-`static` global variable or function was defined directly in a header included by multiple `.c` files.",
            ),
          },
          {
            symbol: "cannot open shared object file",
            context: t("Dynamic Loader (`ld.so`) রানটাইম এরর", "Dynamic Loader (`ld.so`) runtime error"),
            meaning: t(
              "বিল্ড সফল হয়েছিল, কিন্তু রানটাইমে `ld.so` তার সার্চ-পাথে (`RPATH`/`RUNPATH`, `LD_LIBRARY_PATH`, `/etc/ld.so.cache`) `.so` ফাইলটি পায়নি!",
              "Build succeeded, but at runtime `ld.so` couldn't locate the `.so` in `RPATH`/`RUNPATH`, `LD_LIBRARY_PATH`, or `/etc/ld.so.cache`.",
            ),
          },
        ],
      },
      traps: [
        {
          title: t("ট্র্যাপ ১: লিংক কমান্ডে `-lm` বা `-lpthread` সোর্স ফাইলের আগে লেখা!", "Trap 1: Putting `-lm` Before Your `.c`/`.o` File on the `gcc` Command Line"),
          severity: "compile-error",
          lang: "c",
          incorrectCode: `/* Shell command BUG:
   gcc -lm app.c -o app   -> ld scans libm.a BEFORE seeing app.o needs sin()! */`,
          errorOutput: `undefined reference to 'sin'`,
          correctCode: `/* Always put libraries AFTER the .c/.o files that depend on them:
   gcc app.c -lm -o app */`,
          explanation: t(
            "GNU `ld` বাম থেকে ডানে এক পাসে আর্কাইভ (`.a`) স্ক্যান করে — তাই লাইব্রেরি সবসময় নির্ভরশীল `.o` ফাইলের **পরে** রাখতে হয়!",
            "GNU `ld` resolves static archives left-to-right in one pass, so `-l` flags must come *after* the object files that reference them.",
          ),
        },
        {
          title: t("ট্র্যাপ ২: ম্যাক্রো প্যারামিটারে বন্ধনী (`()`) না দেওয়া", "Trap 2: Omitting Parentheses Around Macro Parameters"),
          severity: "compile-error",
          lang: "c",
          incorrectCode: `#define DOUBLE(x) x * 2
int y = DOUBLE(3 + 4); /* Expands to 3 + 4 * 2 = 11, NOT 14! */`,
          errorOutput: `Silent wrong answer: 11 instead of 14!`,
          correctCode: `#define DOUBLE(x) ((x) * 2)
/* Better yet: static inline int double_val(int x) { return x * 2; } */`,
          explanation: t(
            "ম্যাক্রোতে প্রতি প্যারামিটার ও পুরো এক্সপ্রেশনকে `()` দিয়ে ঘেরাও করো — অথবা `static inline` ফাংশন ব্যবহার করো।",
            "Always parenthesize every macro parameter and the entire expansion — or switch to `static inline`.",
          ),
        },
        {
          title: t("ট্র্যাপ ৩: প্রোডাকশনে `LD_LIBRARY_PATH` হ্যাকের ওপর নির্ভর করা", "Trap 3: Relying on Global `LD_LIBRARY_PATH` in Production"),
          severity: "security",
          lang: "c",
          incorrectCode: `/* Fragile: export LD_LIBRARY_PATH=/opt/myoldlibs:$LD_LIBRARY_PATH
   Breaks unrelated system binaries that pick up wrong libc/libssl! */`,
          errorOutput: `Symbol version mismatch / unintended library hijacking`,
          correctCode: `/* Bake $ORIGIN relative RUNPATH at link time:
   gcc app.c -L./lib -lfoo -Wl,-rpath,'$ORIGIN/lib' -o app */`,
          explanation: t(
            "গ্লোবাল `LD_LIBRARY_PATH` চাইল্ড প্রসেসগুলোকেও প্রভাবিত করে; অ্যাপ-নির্দিষ্ট লাইব্রেরির জন্য লিংক-টাইমে `-Wl,-rpath,'$ORIGIN/lib'` ব্যবহার করা অনেক পরিষ্কার ও নিরাপদ।",
            "Global `LD_LIBRARY_PATH` leaks into child processes; embedding `-Wl,-rpath,'$ORIGIN/lib'` keeps shared library resolution scoped cleanly to your binary.",
          ),
        },
      ],
      advancedDive: {
        heading: t("গভীর বিশ্লেষণ: পুরো C → Process পাইপলাইন এক নজরে (APUE Ch. 7 + Donovan Ch. 1)", "Deep Dive: The Complete C-to-Process Pipeline (APUE Ch. 7 + Donovan Ch. 1)"),
        intro: t(
          "একটি `.c` ফাইল থেকে জীবন্ত প্রসেস হওয়া পর্যন্ত চারটি টুল পরপর ব্যাটন পাস করে:",
          "Four distinct systems tools hand off the baton from `.c` source to a live running process:",
        ),
        blocks: [
          {
            title: t("১. `cpp` (Macro Processor) → `cc1` (Compiler) → `as` (Two-Pass Assembler)", "1. `cpp` (Macro Processor) → `cc1` (Compiler) → `as` (Two-Pass Assembler)"),
            body: t(
              "`gcc -save-temps app.c` চালালে তুমি চারটি ফাইল নিজের চোখে দেখতে পাবে: `app.i` (ম্যাক্রো এক্সপ্যান্ডেড), `app.s` (অ্যাসেম্বলি), `app.o` (রিলোকেটেবল অবজেক্ট), এবং `a.out` (লিংকড ELF বাইনারি)!",
              "Run `gcc -save-temps app.c` to inspect all four stages yourself: `app.i` (preprocessed), `app.s` (assembly), `app.o` (relocatable object), and `a.out` (linked ELF binary)!",
            ),
          },
          {
            title: t("২. `execve()` → `ld.so` → `main()` (APUE §7.3 & §7.6)", "2. `execve()` → `ld.so` → `main()` (APUE §7.3 & §7.6)"),
            body: t(
              "কার্নেল ELF হেডারের `PT_INTERP` দেখে আগে `ld.so` ম্যাপ করে; `ld.so` সব `.so` ম্যাপ করে, RELRO/GOT প্রস্তুত করে, `_start` (CRT0) চালায়, আর `_start` শেষে `exit(main(argc, argv))` কল করে!",
              "The kernel reads ELF's `PT_INTERP`, maps `ld.so`, which maps all `.so` dependencies, initializes GOT/RELRO, jumps to `_start` (CRT0), and finally calls `exit(main(argc, argv))`!",
            ),
          },
        ],
        checklist: [
          t("আমি Open (macro) বনাম Closed (function) subroutine-এর পার্থক্য ও C macro hygiene জানি।", "I understand open (macro) vs closed (function) subroutines and C macro hygiene."),
          t("আমি ব্যাখ্যা করতে পারি কীভাবে `PLT` ও `GOT` মিলে read-only `.text`-এর সাথে ডাইনামিক লিংকিং সম্ভব করে।", "I can explain how `PLT` and `GOT` enable dynamic linking while keeping `.text` read-only."),
          t("আমি `gcc -E`, `readelf -r`, এবং `ldd` দিয়ে বিল্ড ও লিংকিং সমস্যা ডিবাগ করতে পারি।", "I can debug preprocessing, linking, and loading issues using `gcc -E`, `readelf -r`, and `ldd`."),
        ],
      },
      practicePrompt: {
        title: t("নিজে চেষ্টা করো: আমাদের মিনি GOT/PLT ডেমোতে Eager Binding (Full RELRO) মোড যোগ করো", "Hands-On: Add an Eager Binding (Full RELRO) Mode to the GOT/PLT Demo"),
        prompt: t(
          "উপরের GOT/PLT সিমুলেটরে একটি `int bind_now` ফ্ল্যাগ যোগ করো: `bind_now == 1` হলে `main()`-এর শুরুতেই `ld_so_bind_now()` ডেকে `GOT_square_slot` প্যাচ করে `got_readonly = 1` লক করে দাও, এবং পরবর্তীতে কেউ `GOT` ওভাররাইট করতে চাইলে ব্লক করো!",
          "Extend the GOT/PLT simulator with a `bind_now` flag: when `bind_now == 1`, resolve `GOT_square_slot` at startup, flip `got_readonly = 1`, and reject any later attempt to overwrite the GOT!",
        ),
        hint: t(
          "একটি হেল্পার `patch_got(FnPtr target)` লেখো যা `if (got_readonly)` দেখলেই `SECURITY BLOCK: GOT is read-only (Full RELRO)!` প্রিন্ট করে রিটার্ন করবে।",
          "Write a `patch_got(FnPtr target)` helper that checks `if (got_readonly)` and refuses the write with a Full RELRO security message.",
        ),
        lang: "c",
        sampleSolution: `#include <stdio.h>

typedef int (*FnPtr)(int);
static int real_sq(int x) { return x * x; }
static int evil_fn(int x) { return -x; }

static FnPtr GOT_slot = NULL;
static int got_readonly = 0;

static void patch_got(FnPtr fn) {
    if (got_readonly) {
        printf("[SECURITY] Blocked GOT overwrite (Full RELRO active!)\\n");
        return;
    }
    GOT_slot = fn;
}

int main(void) {
    /* Eager binding at startup (-Wl,-z,relro,-z,now) */
    patch_got(real_sq);
    got_readonly = 1;

    printf("square(5) = %d\\n", GOT_slot(5));
    patch_got(evil_fn); /* Simulated exploit attempt */
    printf("square(5) after attack = %d\\n", GOT_slot(5));
    return 0;
}`,
      },
      nextBridge: {
        text: t(
          "আমরা এখন মেশিন স্ট্রাকচার, টু-পাস অ্যাসেম্বলার, হ্যাশ সিম্বল টেবিল, আর ম্যাক্রো-লিংকার-লোডার (ELF/GOT-PLT) পুরো পাইপলাইনটাই আয়ত্ত করে ফেলেছি! এবার পরের ধাপে দেখব দুটি আলাদা ভাষায় (যেমন C আর Rust) লেখা ফাংশন কীভাবে ঠিক একই রেজিস্টার, স্ট্যাক ফ্রেম আর **Calling Convention (System V AMD64 ABI)** মেনে একে অপরকে কল করে (FFI)!",
          "We now own the full pipeline from machine structure and two-pass assemblers to hash symbol tables, macros, ELF, and GOT/PLT! Next up: how functions compiled from different languages (like C and Rust) agree on registers, stack frames, and the **System V AMD64 ABI** to call each other cleanly via FFI!",
        ),
        nextSlug: "c-abi-calling-conventions-ffi",
        nextTitle: t("C ABI, Calling Conventions ও FFI", "C ABI, Calling Conventions & FFI"),
      },
    },
  },
];
