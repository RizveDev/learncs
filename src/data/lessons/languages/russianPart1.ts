import type { BiText, LessonData, ReadingRef } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

const REF_RU_ALPHA: ReadingRef = {
  title: "Wikipedia — Russian Alphabet (Cyrillic Script & Phonetics)",
  author: "Wikipedia Contributors",
  section: t("৩৩টি অক্ষরের উচ্চারণ, স্বর-জোড়া ও Ь/Ъ", "All 33 Cyrillic letters, vowel pairs & signs"),
  isFree: true,
  url: "https://en.wikipedia.org/wiki/Russian_alphabet",
};

const REF_RU_PHON: ReadingRef = {
  title: "Wikipedia — Russian Phonology (Stress & Akanie)",
  author: "Wikipedia Contributors",
  section: t("স্ট্রেস ও অ-স্ট্রেসড স্বরের পরিবর্তন (Аканье/Иканье)", "Word stress, vowel reduction & palatalization"),
  isFree: true,
  url: "https://en.wikipedia.org/wiki/Russian_phonology",
};

const REF_RU_GRAM: ReadingRef = {
  title: "Wikipedia — Russian Grammar (Gender, Verbs & Syntax)",
  author: "Wikipedia Contributors",
  section: t("লিঙ্গ, বচন, কাল, ক্রিয়ার রূপ ও বাক্য গঠন", "Complete Russian morphology & syntax reference"),
  isFree: true,
  url: "https://en.wikipedia.org/wiki/Russian_grammar",
};

const REF_RU_RT: ReadingRef = {
  title: "Learn Russian (RT) — Free Interactive Course",
  author: "RT Educational",
  section: t("অডিও ডায়ালগ, বর্ণমালা ও ব্যাকরণ টেবিল", "Audio lessons, phonetics & grammar tables"),
  isFree: true,
  url: "https://learnrussian.rt.com/",
};

const REF_RU_EVERYONE: ReadingRef = {
  title: "Russian For Everyone — Self-Study Guide",
  author: "RussianForEveryone",
  section: t("ধাপে ধাপে বর্ণমালা, শব্দভাণ্ডার ও অনুশীলন", "Step-by-step beginner to intermediate lessons"),
  isFree: true,
  url: "https://www.russianforeveryone.com/",
};

export const RUSSIAN_PART1_LESSONS: LessonData[] = [
  // =========================================================================
  // অধ্যায় ১ (L0): রাশিয়ান বর্ণমালা — ৩৩টি অক্ষর ও বাংলা উচ্চারণ
  // =========================================================================
  {
    slug: "russian-cyrillic-alphabet-sounds",
    stageId: 12,
    order: 1201,
    codeMode: "russian-lang",
    title: t(
      "অধ্যায় ১ (L0): রাশিয়ান বর্ণমালা (৩৩টি অক্ষর) — বাংলা উচ্চারণ, ছদ্মবেশী অক্ষর ও প্রথম শব্দ পড়া",
      "Chapter 1 (L0): The 33-Letter Russian Cyrillic Alphabet & First Words",
    ),
    shortTitle: t("১. বর্ণমালা (৩৩ অক্ষর)", "1. Cyrillic Alphabet (33)"),
    summary: t(
      "মাত্র ৪টি ছোট দলে ভাগ করে ১ দিনেই ৩৩টি রাশিয়ান (সিরিলিক) অক্ষর পড়া শিখে ফেলো — যে শুধু বাংলা পড়তে পারে, সেও মস্কোর মেট্রো, রেস্টুরেন্ট ও এয়ারপোর্টের সাইনবোর্ড পড়তে পারবে!",
      "Master all 33 Cyrillic letters in 4 logical groups (True Friends, False Friends, New Shapes, and Silent Signs) with clear Bengali pronunciation and instant real-world street signs.",
    ),
    readMinutes: 22,
    difficulty: "Beginner",
    prerequisites: [],
    whyItMatters: t(
      "রাশিয়ায় পা রাখলেই বিমানবন্দর, মেট্রো (`МЕТРО`), ফার্মেসি (`АПТЕКА`) আর রেস্টুরেন্ট (`РЕСТОРАН`) সব সিরিলিক অক্ষরে লেখা থাকে। মজার ব্যাপার হলো, সিরিলিক শিখতে ১ মাস নয় — সঠিক পদ্ধতিতে মাত্র ২–৩ ঘণ্টাই যথেষ্ট!",
      "Every metro station, pharmacy (`АПТЕКА`), and street sign in Russia uses Cyrillic. Grouped smartly, you can decode all 33 letters in a single afternoon.",
    ),
    mentalModel: {
      heading: t("৩৩টি অক্ষরকে ১ সাথে মুখস্থ নয় — ৪টি সহজ প্যাকেটে ভাগ করো!", "Don't Memorize 33 Random Shapes — Split Into 4 Easy Buckets"),
      paragraphs: [
        t("**দল ১ — চেনা বন্ধু (৫টি):** `А` (আ), `К` (ক), `М` (ম), `О` (ও/আ), `Т` (ত)। দেখতেও চেনা, উচ্চারণও চেনা! এগুলো দিয়েই এখন তুমি পড়তে পারো: `ма́ма` (মামা = মা), `кот` (কোত = বিড়াল), `том` (তোম = খণ্ড)।", "**Group 1 — True Friends (5):** `А, К, М, О, Т` look and sound familiar right away (`мама`, `кот`)."),
        t("**দল ২ — ছদ্মবেশী বন্ধু (৭টি, সবচেয়ে জরুরি!):** দেখতে ইংরেজি অক্ষরের মতো, কিন্তু উচ্চারণ সম্পূর্ণ আলাদা! **`В = ভ`** (B নয়!), **`Е = ইয়ে`**, **`Н = ন`** (H নয়!), **`Р = র`** (P নয়!), **`С = স`** (C/ক নয়!), **`У = উ`** (Y নয়!), **`Х = খ`** (X নয়!)। তাই `РЕСТОРАН` মানে `'রেস্তোরান'` (রেস্টুরেন্ট)!", "**Group 2 — False Friends (7):** `В` (V), `Е` (Ye), `Н` (N), `Р` (R), `С` (S), `У` (Oo), `Х` (Kh). Decoding these 7 unlocks half of Moscow's signs (`РЕСТОРАН` = restaurant!)."),
        t("**দল ৩ — নতুন ১৯টি অক্ষর ও দল ৪ — ২টি নীরব চিহ্ন (`Ь`, `Ъ`):** নতুন অক্ষরগুলো ছবি দিয়ে মনে রাখো: `Д` দেখতে ছোট ঘরের মতো = **দ** (`дом` = বাড়ি), `П` দেখতে গেটের মতো = **প** (`парк` = পার্ক), `Ж` দেখতে পোকার মতো = **ঝ**, `Ш` ত্রিশূলের মতো = **শ**, `Я` উল্টো R = **ইয়া** (একা `Я` মানেই **'আমি'**!)।", "**Groups 3 & 4 — 19 New Shapes + 2 Signs:** Mnemonics make them stick (`Д` looks like a house → `дом`, `П` looks like a park gate → `парк`, `Я` = I)."),
      ],
      analogy: t("বাংলায় যেমন 'ক, খ, গ' জানলে যেকোনো বইয়ের বানান পড়ে ফেলা যায়, রাশিয়ানও ঠিক তেমনি **বানান-ভিত্তিক ভাষা** — ইংরেজির মতো 'knife'-এ k নীরব বা 'though'-এর মতো অদ্ভুত বানান এখানে খুব কম!", "Just like Bengali script, Russian spelling is remarkably consistent once you know the 33 letters and stress."),
    },
    predictPuzzle: {
      prompt: t("মস্কোর রাস্তায় একটি বড় সাইনবোর্ডে লেখা দেখলে: **`РЕСТОРАН`** এবং পাশে **`МЕТРО`**। ছদ্মবেশী অক্ষরগুলো (`Р=র`, `С=স`, `Н=ন`) মাথায় রেখে বলো তো এই দুটি শব্দের বাংলা উচ্চারণ ও অর্থ কী?", "You see two giant signs in Moscow: **`РЕСТОРАН`** and **`МЕТРО`**. Using False Friends (`Р=R`, `С=S`, `Н=N`), what do they say?"),
      answer: t("`РЕСТОРАН` = **রেস্তোরান** (Restaurant) এবং `МЕТРО` = **মিত্রো** (Metro)! তুমি কোনো রাশিয়ান না জেনেই ২টি আসল সাইনবোর্ড পড়ে ফেললে!", "`РЕСТОРАН` = **Restoran** (Restaurant) and `МЕТРО` = **Metro**! You already decoded real Russian street signs!"),
    },
    visualizerId: "russian-cyrillic-cases",
    visualizerIntro: t("নিচের **৩৩ বর্ণমালা ল্যাব**-এ যেকোনো অক্ষরে ক্লিক করে বাংলা উচ্চারণ দেখো এবং `শুনুন` বাটনে চাপ দিয়ে আসল রাশিয়ান উচ্চারণ শোনো!", "Click any of the 33 letters below to see its Bengali sound, mnemonic tip, example word, and play real Russian audio."),
    codeExample: {
      title: t("৩৩ অক্ষরের সম্পূর্ণ পাঠ্যবই চার্ট + প্রথম ১৫টি আসল শব্দ", "Complete 33-Letter Chart & First 15 Decodable Words"),
      description: t("তিনটি ট্যাবে দেখো: (১) পুরো বর্ণমালা ও বাংলা উচ্চারণ, (২) শব্দ বানানো ও অর্থ, (৩) প্রথম ছোট বাক্য!", "Switch tabs to read the full chart, build your first 15 words, and form your first Russian sentences."),
      python: {
        code: `=== ১. চেনা বন্ধু (৫টি) ===
А а (আ) · К к (ক) · М м (ম) · О о (ও/আ) · Т т (ত)

=== ২. ছদ্মবেশী বন্ধু (৭টি — সাবধান!) ===
В в = ভ (B নয়!)     | Е е = ইয়ে/এ     | Н н = ন (H নয়!)
Р р = র (P নয়!)     | С с = স (ক নয়!)  | У у = উ (Y নয়!)
Х х = খ (X নয়!)

=== ৩. নতুন অক্ষর (১৯টি) ===
Б б (ব)   | Г г (গ)   | Д д (দ)   | Ё ё (ইয়ো) | Ж ж (ঝ/জ়)
З з (জ়)   | И и (ই)   | Й й (ইয়্) | Л л (ল)   | П п (প)
Ф ф (ফ)   | Ц ц (ৎস)  | Ч ч (চ)   | Ш ш (শ)   | Щ щ (শ্চ্)
Ы ы (গভীর ই্) | Э э (বিশুদ্ধ এ) | Ю ю (ইউ) | Я я (ইয়া)

=== ৪. দুটি নীরব চিহ্ন (২টি) ===
Ь ь (নরম চিহ্ন — আগের অক্ষর কোমল করে) · Ъ ъ (শক্ত চিহ্ন — ছোট বিরতি)`,
        note: t("উপরের **`উচ্চারণ শুনুন (RU)`** বাটনে ক্লিক করে রাশিয়ান অডিও শুনে নাও। রোজ ৫ মিনিট শুধু `দল ২` (৭ ছদ্মবেশী অক্ষর) রিভাইজ করলেই ৮০% বিভ্রান্তি দূর হবে!", "Focus first on the 7 False Friends (`В, Е, Н, Р, С, У, Х`)—they cause 80% of beginner reading mistakes."),
        runCmd: "অনুশীলন: খাতায় ছদ্মবেশী ৭টি অক্ষর (В, Е, Н, Р, С, У, Х) বাংলা উচ্চারণসহ ৩ বার লেখো",
      },
      go: {
        code: `শব্দ বানানো শিখো (অক্ষর + অক্ষর = আসল রাশিয়ান শব্দ!):

1. м + а + м + а   = ма́ма      (মামা)       = মা
2. д + о + м       = дом       (দোম)       = বাড়ি
3. в + о + д + а   = вода́      (ভাদা)      = পানি
4. ч + а + й       = чай       (চাই)       = চা
5. к + о + ф + е   = ко́фе      (কোফে)      = কফি
6. м + е + т + р + о = метро́   (মিত্রো)     = মেট্রো
7. п + а + с + п + о + р + т = па́спорт (পাস্পোর্ত) = পাসপোর্ট
8. а + э + р + о + п + о + р + т = аэропо́рт (আএরোপোর্ত) = এয়ারপোর্ট
9. а + п + т + е + к + а = апте́ка (আপ্তেকা) = ফার্মেসি
10. б + а + н + к  = банк      (বাঙ্ক)      = ব্যাংক
11. п + р + и + в + е + т = приве́т (প্রিভিয়েত) = হাই / হ্যালো (বন্ধু)
12. с + п + а + с + и + б + о = спаси́бо (স্পাসিবা) = ধন্যবাদ
13. д + а          = да        (দা)        = হ্যাঁ
14. н + е + т      = нет       (নিয়েত)     = না
15. х + о + р + о + ш + о = хорошо́ (খারাশো) = ভালো / ঠিক আছে`,
        note: t("খেয়াল করো: `паспорт`, `банк`, `аэропорт`, `метро`, `кофе` — শত শত আন্তর্জাতিক শব্দ শুধু সিরিলিক জানলেই বাংলা/ইংরেজি থেকে সাথে সাথে বুঝে ফেলবে!", "Hundreds of everyday Russian words (`паспорт`, `банк`, `такси`, `отель`) are instantly recognizable once you decode Cyrillic."),
        runCmd: "উচ্চারণ অনুশীলন: ১ থেকে ১৫ পর্যন্ত প্রতিটি শব্দ জোরে জোরে ৩ বার পড়ো",
      },
      typescript: {
        code: `প্রথম ৪টি সহজ বাক্য (ফর্মুলা: Э́то + শব্দ = "এটা ..."):

১. Э́то дом.          → এতা দোম।         → এটা বাড়ি।
২. Э́то метро́.        → এতা মিত্রো।      → এটা মেট্রো।
৩. Э́то мой па́спорт.  → এতা মোই পাস্পোর্ত। → এটা আমার পাসপোর্ট।
৪. Приве́т! Спаси́бо!  → প্রিভিয়েত! স্পাসিবা! → হাই! ধন্যবাদ!

লক্ষ্য করো: ইংরেজিতে "This IS a house" লাগে,
কিন্তু রাশিয়ানে বর্তমান কালে "is / am / are" লাগেই না!
সরাসরি: Э́то (এটা) + дом (বাড়ি) = Э́то дом!`,
        note: t("বাংলায়ও আমরা বলি 'এটা বাড়ি' ('হয়' ছাড়াই!) — রাশিয়ান বর্তমান কালের বাক্য গঠন বাংলার মতোই সহজ!", "Just like Bengali ('এটা বাড়ি'), Russian drops 'is/am/are' in the present tense!"),
        runCmd: "নিজে বানাও: 'এটা পানি', 'এটা ব্যাংক', 'এটা ফার্মেসি' রাশিয়ানে বলো!",
      },
    },
    keyTakeaways: [
      { title: t("৩৩ অক্ষর = ১০ স্বর + ২১ ব্যঞ্জন + ২ চিহ্ন", "33 Letters Total"), detail: t("সব একসাথে নয়, ৪টি ছোট দলে ভাগ করলে ১ দিনেই আয়ত্ত হয়।", "Master True Friends and False Friends first to decode signs immediately.") },
      { title: t("৭ ছদ্মবেশী অক্ষর (`В, Е, Н, Р, С, У, Х`)", "Watch the 7 False Friends"), detail: t("`В=ভ`, `Н=ন`, `Р=র`, `С=স`, `У=উ`, `Х=খ` — ইংরেজি ভেবে পড়বে না!", "Never read `Р` as P or `Н` as H.") },
      { title: t("বাংলা ও রাশিয়ানের দারুণ মিল", "No Present-Tense 'Is/Am/Are'"), detail: t("`Э́то дом` = 'এটা বাড়ি' — বর্তমান কালে `is/am/are` বসে না!", "Drop the verb 'to be' in present tense statements.") },
    ],
    tradeoffColumns: ["অক্ষর দল", "উদাহরণ অক্ষর", "মনে রাখার টিপস"],
    tradeoffs: [
      { label: t("চেনা বন্ধু (৫টি)", "True Friends (5)"), c: t("А, К, М, О, Т", "А, К, М, О, Т"), rust: t("দেখতে ও শুনতে ইংরেজির মতোই", "Same shape & sound"), csharp: t("প্রথম ৫ মিনিটেই শেষ!", "Done in 5 minutes") },
      { label: t("ছদ্মবেশী (৭টি)", "False Friends (7)"), c: t("В, Е, Н, Р, С, У, Х", "В, Е, Н, Р, С, У, Х"), rust: t("সাবধান! উচ্চারণ ভ, ইয়ে, ন, র, স, উ, খ", "Tricky look-alikes"), csharp: t("রোজ ২ মিনিট ফ্ল্যাশকার্ড", "Drill daily for 3 days") },
      { label: t("নতুন অক্ষর ও চিহ্ন (২১টি)", "New Shapes & Signs (21)"), c: t("Б, Г, Д, Ж, П, Ф, Ш, Щ, Я, Ь, Ъ", "Б, Г, Д, Ж, П, Ф, Ш, Щ, Я, Ь, Ъ"), rust: t("ছবি দিয়ে মনে রাখো (Д=বাড়ি, П=গেট)", "Visual mnemonics"), csharp: t("৩ দিনে ১০০% পড়া সাবলীল", "Fluent reading in 3 days") },
    ],
    quiz: [
      { id: "ru-01-q1", question: t("মস্কোর রাস্তায় লেখা আছে **`РЕСТОРАН`**। এর সঠিক উচ্চারণ ও অর্থ কী?", "You read **`РЕСТОРАН`** on a street sign in Moscow. What does it mean?"), options: [t("পেস্তোপাহ (কোনো অর্থ নেই)", "Pestopah"), t("রেস্তোরান (রেস্টুরেন্ট)", "Restoran (Restaurant)"), t("পোস্ট অফিস", "Post Office"), t("হাসপাতাল", "Hospital")], correctIndex: 1, explanation: t("`Р=র`, `Е=এ`, `С=স`, `Т=ত`, `О=ও`, `Р=র`, `А=আ`, `Н=ন` → রেস্তোরান!", "Applying False Friends `Р=R`, `С=S`, `Н=N` yields Restoran.") },
      { id: "ru-01-q2", question: t("রাশিয়ান শব্দ **`нет`** (না)-এর প্রথম অক্ষর **`Н`**-এর উচ্চারণ কী?", "What sound does **`Н`** make in the Russian word **`нет`** (no)?"), options: [t("হ (H)", "H"), t("ন (N) — উচ্চারণ 'নিয়েত'", "N — pronounced 'nyet'"), t("ম (M)", "M"), t("প (P)", "P")], correctIndex: 1, explanation: t("`Н` হলো ছদ্মবেশী বন্ধু — দেখতে ইংরেজি H হলেও উচ্চারণ সবসময় 'ন' (N)।", "`Н` always sounds like N.") },
      { id: "ru-01-q3", question: t("রাশিয়ান **`вода́`** (পানি) শব্দে **`В`** অক্ষরের উচ্চারণ কোনটি?", "How is **`В`** pronounced in **`вода́`** (water)?"), options: [t("ব (B)", "B"), t("ভ (V) — উচ্চারণ 'ভাদা'", "V — pronounced 'vada'"), t("ফ (F)", "F"), t("প (P)", "P")], correctIndex: 1, explanation: t("`В` মানে 'ভ' (V); আর 'ব' (B)-এর জন্য আলাদা অক্ষর হলো **`Б`**!", "`В` is V; `Б` is B.") },
      { id: "ru-01-q4", question: t("কোন রাশিয়ান অক্ষরটি একা বসলেই তার অর্থ হয় **'আমি' (I)**?", "Which single Russian letter is also the pronoun **'I'**?"), options: [t("`А`", "`А`"), t("`Я` (ইয়া)", "`Я` (ya)"), t("`У`", "`У`"), t("`Э`", "`Э`")], correctIndex: 1, explanation: t("`Я` (ইয়া) মানে 'আমি' — যেমন `Я студе́нт` (আমি ছাত্র)!", "`Я` means 'I' (e.g., `Я студе́нт`).") },
    ],
    furtherReading: [REF_RU_ALPHA, REF_RU_RT],
    deepChapter: {
      primer: { title: t("শুরুর ৩টি নিয়ম", "3 Starting Rules"), intro: t("একদম নতুনদের জন্য:", "For absolute beginners:"), terms: [{ term: "সিরিলিক (Кири́ллица)", meaning: t("রাশিয়ান ভাষার ৩৩ অক্ষরের লিপি।", "The 33-letter Russian alphabet.") }, { term: "ছদ্মবেশী অক্ষর", meaning: t("ইংরেজির মতো দেখতে কিন্তু ভিন্ন উচ্চারণের ৭ অক্ষর (`В,Е,Н,Р,С,У,Х`)।", "7 letters that look Latin but have different sounds.") }, { term: "স্ট্রেস চিহ্ন (`а́`)", meaning: t("বইয়ে যেই স্বরে জোর দিতে হবে তার ওপর ছোট্ট দাগ (আসল রাস্তার বোর্ডে থাকে না)।", "Accent mark shown in textbooks to mark the stressed vowel.") }] },
      naiveExample: { heading: t("নতুনদের সবচেয়ে বড় ভুল: ইংরেজি ভেবে রাশিয়ান পড়া!", "Beginner Mistake: Reading Cyrillic Like English"), intro: t("`НЕТ` কে 'হেত' বা `ВХОД` (প্রবেশপথ) কে 'বক্সোড' পড়া!", "Misreading exit/entrance signs in Russian airports."), lang: "python", code: "ভুল পড়া: ВХОД (প্রবেশ) → 'বক্সড' ❌\nভুল পড়া: ВЫХОД (বাহির) → 'বিবক্সড' ❌", output: "এয়ারপোর্টে প্রবেশ আর বাহিরের গেট গুলিয়ে ফেলা!", whyItFailed: [t("`В=ভ`, `Х=খ`, `Д=দ` না জানলে `ВХОД` (ভ্‌খোদ = Entrance) ও `ВЫХОД` (ভি্‌খাদ = Exit) চেনা যায় না!", "Knowing `В=V`, `Х=Kh`, `Д=D` turns airport signs `ВХОД`/`ВЫХОД` instantly clear.")] },
      microSteps: [
        { stepTitle: t("১. ৫ চেনা বন্ধু পড়ো", "1. Read the 5 True Friends"), explain: t("`А, К, М, О, Т` দিয়ে `мама, кот, том` পড়ো।", "Decode your first words in 60 seconds."), lang: "python", code: "ма́ма (মা) · кот (বিড়াল) · так (এভাবে)", output: "প্রথম ৩টি শব্দ সম্পন্ন!", breakdown: [t("ভয় ভেঙে গেল", "Instant confidence")] },
        { stepTitle: t("২. ৭ ছদ্মবেশী অক্ষর জয় করো", "2. Conquer the 7 False Friends"), explain: t("`В=ভ, Н=ন, Р=র, С=স, У=উ, Х=খ, Е=ইয়ে` দিয়ে এয়ারপোর্ট সাইন পড়ো।", "Decode `ВХОД`, `НЕТ`, `РЕСТОРАН`, `МЕТРО`."), lang: "python", code: "ВХОД (ভ্‌খোদ = প্রবেশ) · РЕСТОРАН (রেস্তোরান) · МЕТРО (মিত্রো)", output: "সাইনবোর্ড পড়া চালু!", breakdown: [t("ভ্রমণে অবিলম্বে কাজে লাগে", "Immediate airport payoff")] },
        { stepTitle: t("৩. বাকি নতুন অক্ষর + `Э́то...`", "3. Add New Letters + First Sentence"), explain: t("`Д, П, Б, Г, Ч, Ш, Я` জুড়ে প্রথম বাক্য বলো।", "Speak full sentences with `Э́то ...`."), lang: "python", code: "Э́то банк. (এটা ব্যাংক।) · Э́то апте́ка. (এটা ফার্মেসি।)", output: "প্রথম ২টি বাক্য তৈরি!", breakdown: [t("অক্ষর → শব্দ → বাক্য", "Letter to sentence")] },
      ],
      traps: [
        { title: t("ভুল ১: `В` (ভ) আর `Б` (ব) গুলিয়ে ফেলা", "Confusing `В` (V) and `Б` (B)"), severity: "compile-error", lang: "python", incorrectCode: "банк → 'ভাঙ্ক' ❌  |  вода́ → 'বাদা' ❌", errorOutput: "রাশিয়ানরা শব্দটা চিনতে পারবে না!", correctCode: "банк = বাঙ্ক (Б = ব)  |  вода́ = ভাদা (В = ভ) ✅", explanation: t("`Б` মানেই 'ব' (মাথায় টুপি আছে), আর দেখতে B-এর মতো `В` মানেই 'ভ'!", "Remember: `Б` = B, `В` = V.") },
        { title: t("ভুল ২: `Р` কে 'প' (P) পড়া", "Reading `Р` as English P"), severity: "compile-error", lang: "python", incorrectCode: "Росси́я → 'পস্সিয়া' ❌  |  парк → 'রার্ক' ❌", errorOutput: "অর্থ পুরো উল্টে যায়!", correctCode: "Росси́я = রাস্সিয়া (Р = র) | парк = পার্ক (П = প) ✅", explanation: t("রাশিয়ানে 'প' হলো গেটের মতো `П`, আর `Р` সবসময় 'র'!", "`П` is P; `Р` is rolled R.") },
        { title: t("ভুল ৩: `С` কে 'ক' পড়া", "Reading `С` as K"), severity: "compile-error", lang: "python", incorrectCode: "спаси́бо → 'কপাসিবো' ❌", errorOutput: "সঠিক শব্দ 'স্পাসিবা'!", correctCode: "спаси́бо = স্পাসিবা (С সবসময় 'স') ✅", explanation: t("রাশিয়ান `С` কখনোই 'ক' হয় না — সবসময় পরিষ্কার 'স' (`К` হলো 'ক')!", "`С` is ALWAYS S; `К` is always K.") },
      ],
      advancedDive: { heading: t("হাতের লেখা (Russian Cursive) সতর্কতা!", "Pro Tip: Printed vs Handwritten Cursive"), intro: t("রাশিয়ায় যাওয়ার আগে এই ১টি গোপন কথা জেনে রাখো:", "One real-world detail before landing in Russia:"), blocks: [{ title: t("ছাপার অক্ষর বনাম ইটালিক/হাতের লেখা", "Print vs Italic Trap"), body: t("রাশিয়ান বইয়ে `т` (ত) ইটালিক বা হাতের লেখায় দেখতে ইংরেজি *`m`*-এর মতো হয়ে যায়! আর `д` (দ) দেখতে *`g`*-এর মতো এবং `г` (গ) দেখতে উল্টো *`r`*-এর মতো! প্রথম ২ সপ্তাহ ছাপার অক্ষর (Block Letters) ১০০% পাকা করো, তারপর ইটালিক ও হাতের লেখা দেখবে।", "Russian italic `т` looks like `m`, and italic `г` looks like `r`! Master block print first before tackling cursive.") }], checklist: [t("৩৩টি অক্ষরের নাম ও বাংলা উচ্চারণ ভিজ্যুয়ালাইজারে শুনেছ।", "Listened to all 33 letters in the lab."), t("`ВХОД`, `ВЫХОД`, `АПТЕКА`, `МЕТРО` না দেখে পড়তে পারো।", "Can read 4 core street signs cold.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: মস্কো সাইনবোর্ড ডিকোডার", "Mini Challenge: Decode 5 Russian Signs"), prompt: t("নিচের ৫টি আসল রাশিয়ান সাইনবোর্ড বাংলায় লিখে উচ্চারণ করো: `ТАКСИ`, `ОТЕЛЬ`, `ВОКЗАЛ`, `КАФЕ`, `УНИВЕРСИТЕТ`।", "Decode and pronounce these 5 real signs into Bengali: `ТАКСИ`, `ОТЕЛЬ`, `ВОКЗАЛ`, `КАФЕ`, `УНИВЕРСИТЕТ`."), hint: t("`ВОКЗАЛ` = ভাকজ়াল (রেল স্টেশন)!", "`ВОКЗАЛ` means train station."), lang: "python", sampleSolution: "ТАКСИ (তাক্সি) · ОТЕЛЬ (আতেল') · ВОКЗАЛ (ভাকজ়াল = রেল স্টেশন) · КАФЕ (কাফে) · УНИВЕРСИТЕТ (উনিভের্সিতেত = বিশ্ববিদ্যালয়)", variationTwists: [{ title: t("নিজের নাম লেখো", "Write Your Name"), prompt: t("তোমার নিজের বাংলা নামটি রাশিয়ান সিরিলিক অক্ষরে লেখো!", "Transliterate your own name into Cyrillic.") }, { title: t("এয়ারপোর্ট সাইন", "Entrance & Exit"), prompt: t("`ВХОД` ও `ВЫХОД` না দেখে খাতায় লেখো।", "Write Entrance and Exit from memory.") }] },
      nextBridge: { text: t("অক্ষর চেনা শেষ! পরের অধ্যায়ে শিখো **কীভাবে অক্ষর জুড়ে শব্দ বানাতে হয়, স্ট্রেস (`Аканье`) আর নরম-শক্ত চিহ্ন (`Ь`/`Ъ`)**!", "Next: combining letters into syllables, Russian stress (`akanie`), and hard/soft signs!"), nextSlug: "russian-syllables-stress-hard-soft", nextTitle: t("২. শব্দ বানানো ও স্ট্রেস", "2. Syllables, Stress & Ь/Ъ") },
    },
  },

  // =========================================================================
  // অধ্যায় ২ (L1): শব্দ বানানো, স্বর-জোড়া, স্ট্রেস (Аканье) ও Ь/Ъ
  // =========================================================================
  {
    slug: "russian-syllables-stress-hard-soft",
    stageId: 12,
    order: 1202,
    codeMode: "russian-lang",
    title: t(
      "অধ্যায় ২ (L1): শব্দ বানানো (সিলেবল), স্বর-জোড়া (`А/Я, О/Ё`), স্ট্রেস (`Аканье`) ও `Ь`/`Ъ`",
      "Chapter 2 (L1): Word Building, Hard/Soft Vowel Pairs, Stress (`Akanie`) & Signs",
    ),
    shortTitle: t("২. শব্দ বানানো ও স্ট্রেস", "2. Syllables, Stress & Ь/Ъ"),
    summary: t(
      "বাংলায় আ-কার, ই-কার, ও-কার যেমন অক্ষরের সাথে বসে শব্দ বানায়, রাশিয়ানে ১০টি স্বর (৫ শক্ত + ৫ নরম) দিয়ে কীভাবে যেকোনো বড় শব্দ ভেঙে পড়বে এবং `молоко` কেন 'মোলোকো' নয় বরং **'মালাকো'** শোনায়!",
      "Learn syllable reading like Bengali vowel signs, master the 5 Hard vs 5 Soft vowel pairs, decode Russian vowel reduction (`молоко` → malakó), and understand `Ь` and `Ъ`.",
    ),
    readMinutes: 20,
    difficulty: "Beginner",
    prerequisites: ["russian-cyrillic-alphabet-sounds"],
    whyItMatters: t(
      "অনেকে অক্ষর চেনার পরও রাশিয়ানদের কথা বুঝতে পারে না শুধু ১টি কারণে — **স্ট্রেস (Ударе́ние)**! লেখা থাকে `хорошо́` (খ-ও-র-ও-শ-ও), কিন্তু রাশিয়ানরা বলে **'খারাশো'**! আজকের নিয়ম জানলেই তুমি নেটিভদের মতো পড়তে ও শুনতে পারবে!",
      "Written `хорошо́` sounds like 'kharashó', not 'khorosho'. Learning Russian stress reduction immediately unlocks real spoken Russian.",
    ),
    mentalModel: {
      heading: t("বাংলা স্বরচিহ্ন (আ-কার/ই-কার) + ১টি বসের (স্ট্রেস) নিয়ম", "Bengali Kar-Signs + One Boss Syllable Per Word"),
      paragraphs: [
        t("**৫ জোড়া স্বর (শক্ত বনাম নরম):** রাশিয়ান ১০টি স্বর আসলে ৫টি জোড়া! শক্ত স্বর (`А, О, У, Э, Ы`) আগের ব্যঞ্জনকে সোজা রাখে (`ма` = মা), আর নরম স্বর (`Я, Ё, Ю, Е, И`) আগের ব্যঞ্জনকে কোমল করে (`мя` = মিয়া, `ня` = নিয়া)।", "**5 Vowel Pairs:** Hard (`А, О, У, Э, Ы`) keep the preceding consonant plain; Soft (`Я, Ё, Ю, Е, И`) palatalize it."),
        t("**স্ট্রেস ও `Аканье` (সবচেয়ে জরুরি উচ্চারণ সূত্র):** প্রতিটি রাশিয়ান শব্দে ঠিক **১টি স্বরে জোর (স্ট্রেস)** পড়ে। **`О`**-তে স্ট্রেস পড়লে উচ্চারণ পরিষ্কার **'ও'** (`дом` = দোম), কিন্তু স্ট্রেস **না** পড়লে **`О`** নরম হয়ে **'আ'** শোনায়! তাই `мо-ло-ко́` = মা-লা-কো (দুধ), `Моск-ва́` = মাস্ক-ভা (মস্কো), `спа-си́-бо` = স্পা-সি-বা!", "**Akanie Rule:** Stressed `О` = 'o'; unstressed `О` reduces toward 'a' (`молоко́` → malakó, `Москва́` → Maskvá, `спаси́бо` → spasíba)."),
        t("**২টি চিহ্ন (`Ь` ও `Ъ`):** `Ь` (নরম চিহ্ন) আগের অক্ষরকে কোমল করে, কখনো কখনো অর্থই বদলে দেয়: **`брат`** (ব্রাত = ভাই) বনাম **`брать`** (ব্রাৎ' = নেওয়া)! আর `Ъ` (শক্ত চিহ্ন) প্রিফিক্স ও শব্দের মাঝে ছোট্ট থামা বোঝায় (`объявле́ние` = আব্-ইয়াভলেনিয়ে = ঘোষণা)।", "**Soft & Hard Signs:** `Ь` softens the previous consonant and changes word meaning (`брат` brother vs `брать` to take). `Ъ` inserts a crisp hard break before `е/ё/ю/я`."),
      ],
      analogy: t("দোকানের ব্যস্ত ওয়েটার শুধু গুরুত্বপূর্ণ (স্ট্রেসড) শব্দটা স্পষ্ট বলে, বাকি `О` গুলো তাড়াতাড়ি 'আ' বলে পার করে দেয় — এটাই রাশিয়ান `Аканье`!", "Only the stressed syllable gets full energy; unstressed `о` relaxes into a quick 'a'."),
    },
    predictPuzzle: {
      prompt: t("রাশিয়ান ভাষায় **`за́мок`** (প্রথম `а`-তে স্ট্রেস) আর **`замо́к`** (দ্বিতীয় `о`-তে স্ট্রেস) — বানান হুবহু এক! কিন্তু স্ট্রেস বদলালেই অর্থ বদলে যায়। কোনটি 'তালা (lock)' আর কোনটি 'দুর্গ (castle)'?", "`за́мок` and `замо́к` have the exact same letters! Moving stress changes the meaning completely — which one means 'castle' and which means 'lock'?"),
      answer: t("**`за́мок`** (জ়ামাক) = দুর্গ (Castle), আর **`замо́к`** (জ়ামোক) = তালা (Lock)! এজন্য নতুন শব্দ শেখার সময় সবসময় স্ট্রেসসহ শিখবে!", "**`за́мок`** (zámak) = castle; **`замо́к`** (zamók) = lock! Always learn stress alongside every new Russian word."),
    },
    visualizerId: "russian-cyrillic-cases",
    visualizerIntro: t("ভিজ্যুয়ালাইজারে `О`, `Ё`, `Ы`, `Ь`, `Ъ` অক্ষরগুলোতে ক্লিক করে উচ্চারণ শুনে নাও।", "Click `О`, `Ё`, `Ы`, `Ь`, and `Ъ` in the interactive lab to hear how stress and softening sound."),
    codeExample: {
      title: t("স্বর-জোড়া, সিলেবল ভেঙে শব্দ পড়া ও `Аканье` অনুশীলন", "Vowel Pairs, Syllable Breakdown & Vowel Reduction"),
      description: t("বড় রাশিয়ান শব্দকে ছোট সিলেবলে ভাগ করে সহজে পড়ার টেকনিক।", "Break long Russian words into effortless syllables with Bengali pronunciation."),
      python: {
        code: `=== ৫ শক্ত স্বর  ↔  ৫ নরম স্বর ===
А (আ)  ↔  Я (ইয়া)   |  ма (মা)  ↔ мя (মিয়া)
О (ও)  ↔  Ё (ইয়ো)   |  но (নো)  ↔ нё (নিয়ো)
У (উ)  ↔  Ю (ইউ)    |  лу (লু)  ↔ лю (লিউ)
Э (এ)  ↔  Е (ইয়ে)   |  мэ (মে)  ↔ ме (মিয়ে)
Ы (ই্) ↔  И (ই)     |  мы (মি্) ↔ ми (মি)

=== Аканье (অ-স্ট্রেসড О → আ) ===
молоко́    → মো-লো-কো ❌  → মা-লা-কো (দুধ) ✅
хорошо́    → খো-রো-শো ❌  → খা-রা-শো (ভালো) ✅
Москва́    → মোস্ক-ভা ❌  → মাস্ক-ভা (মস্কো) ✅
спаси́бо   → স্পা-সি-বো ❌ → স্পা-সি-বা (ধন্যবাদ) ✅`,
        note: t("মনে রেখো: **`Ё`** (২ ফোঁটা) থাকলে ওটাই **১০০% স্ট্রেসড** — অন্য কোথাও স্ট্রেস খুঁজতে হবে না (`ёлка`, `всё`, `ещё`)!", "Whenever you see **`ё`**, it ALWAYS carries the word's stress!"),
        runCmd: "জোরে পড়ো: মা-লা-কো · খা-রা-শো · মাস্ক-ভা · স্পা-সি-বা",
      },
      go: {
        code: `বড় শব্দ ভেঙে পড়ার ফর্মুলা (সিলেবল স্প্লিট):

১. по-жа́-луй-ста  = পাজ়ালুস্তা    = দয়া করে / প্লিজ (এবং 'ওয়েলকাম')
২. из-ви-ни́-те   = ইজ়ভিনিতে      = মাফ করবেন / এক্সকিউজ মি
৩. до сви-да́-ни-я = দা স্ভিদানিয়া  = বিদায় (Goodbye)
৪. здрав-ствуй-те = জ়দ্রাস্তভুইতে = নমস্কার / হ্যালো (বিনয়ী, ১ম 'в' নীরব!)
৫. по-ни-ма́-ю    = পানিমায়ু       = আমি বুঝতে পারছি
৬. го-во-рю́      = গাভারিউ        = আমি কথা বলি
৭. сту-де́нт      = স্তুদেন্ত       = ছাত্র
৮. у́-ли-ца       = উলিত্সা        = রাস্তা (Street)
৯. ма-га-зи́н     = মাগাজ়িন       = দোকান (Shop)
১০. ра-бо́-та     = রাবোতা         = কাজ (Work)`,
        note: t("খেয়াল করো: `здра́вствуйте` দেখতে ভয়ঙ্কর বড়, কিন্তু প্রথম `в` চুপ করে থাকে — শুধু বলো **'জ়দ্রাস্তভুইতে'**! আর `пожа́луйста` বলো **'পাজ়ালুস্তা'**!", "Native speakers drop silent clusters in greetings: `здра́вствуйте` → 'zdrástvuyte', `пожа́луйста` → 'pazhálusta'."),
        runCmd: "অনুশীলন: ৫টি বিনয়ী শব্দ (здра́вствуйте, спаси́бо, пожа́луйста, извини́те, до свида́ния) বলো",
      },
      typescript: {
        code: `শব্দের শেষে ব্যঞ্জন নরম হয়ে যাওয়া (Final Devoicing — প্রো টিপ!):
রাশিয়ান শব্দের একদম শেষে ভারী ব্যঞ্জন (б, в, г, д, ж, з) হালকা হয়ে যায়:
- д → т : го́род (শহর) শোনায় 'গোরাত'!
- г → к : друг (বন্ধু) শোনায় 'দ্রুক'!
- б → п : хлеб (রুটি) শোনায় 'খ্লেপ'!
- з → с : раз (বার) শোনায় 'রাস'!

প্রথম বিনয়ী বাক্য:
Извини́те, где метро́?   → ইজ়ভিনিতে, গ্দে মিত্রো?  → মাফ করবেন, মেট্রো কোথায়?
Спаси́бо, до свида́ния!  → স্পাসিবা, দা স্ভিদানিয়া! → ধন্যবাদ, বিদায়!`,
        note: t("এখন তুমি বুঝবে কেন রাশিয়ানরা `хлеб` (রুটি) বলে 'খ্লেপ' আর `друг` (বন্ধু) বলে 'দ্রুক' — এটাই Final Devoicing!", "Final devoicing explains why `хлеб` sounds like 'khlep' and `друг` sounds like 'druk'."),
        runCmd: "বাক্য প্র্যাকটিস: 'Извини́те, где апте́ка?' (মাফ করবেন, ফার্মেসি কোথায়?)",
      },
    },
    keyTakeaways: [
      { title: t("অ-স্ট্রেসড `О` = 'আ' (`Аканье`)", "Unstressed `О` Sounds Like 'A'"), detail: t("`молоко́` = মালাকো, `хорошо́` = খারাশো।", "Stress transforms Russian rhythm immediately.") },
      { title: t("`Ё` সবসময় স্ট্রেসড", "`Ё` Always Takes Stress"), detail: t("শব্দে `ё` দেখলেই আর ভাবতে হবে না — ওখানেই জোর।", "Never unstressed; often printed as `е` in newspapers.") },
      { title: t("`Ь` অর্থ বদলায়", "Soft Sign Changes Meaning"), detail: t("`брат` (ভাই) বনাম `брать` (নেওয়া) — `Ь` উপেক্ষা করবে না।", "Palatalization distinguishes real words.") },
    ],
    tradeoffColumns: ["নিয়ম", "উদাহরণ", "সঠিক বাংলা উচ্চারণ"],
    tradeoffs: [
      { label: t("Аканье (অ-স্ট্রেসড О)", "Akanie (Unstressed O)"), c: t("молоко́, Москва́", "молоко́, Москва́"), rust: t("মোলোকো নয়!", "Not 'moloko'"), csharp: t("মালাকো, মাস্কভা", "malakó, Maskvá") },
      { label: t("Final Devoicing", "Final Devoicing"), c: t("хлеб, друг, го́род", "хлеб, друг, го́род"), rust: t("শেষের ব/গ/দ হালকা হয়", "Final voiced → voiceless"), csharp: t("খ্লেপ, দ্রুক, গোরাত", "khlep, druk, górat") },
    ],
    quiz: [
      { id: "ru-02-q1", question: t("রাশিয়ান শব্দ **`хорошо́`** (শেষ `о`-তে স্ট্রেস)-এর স্বাভাবিক নেটিভ উচ্চারণ কোনটি?", "How do native Russians pronounce **`хорошо́`** (stress on the final `о`)?"), options: [t("খো-রো-শো", "kho-ro-sho"), t("খা-রা-শো (অ-স্ট্রেসড `о` গুলো 'আ' হয়ে যায়)", "kha-ra-shó (unstressed `о` reduces to 'a')"), t("হা-রা-সো", "ha-ra-so"), t("হো-রো-খো", "ho-ro-kho")], correctIndex: 1, explanation: t("`Аканье` নিয়মে স্ট্রেসের আগের `о` গুলো 'আ' শোনায়, শুধু স্ট্রেসড `о́` পরিষ্কার 'ও'!", "Stressed `о́` stays 'o'; earlier unstressed `о`s reduce to 'a'.") },
      { id: "ru-02-q2", question: t("**`брат`** এবং **`брать`** — এই দুই শব্দের পার্থক্য কী?", "What is the difference between **`брат`** and **`брать`**?"), options: [t("কোনো পার্থক্য নেই", "No difference"), t("`брат` = ভাই (শক্ত ত), আর `брать` = নেওয়া (নরম চিহ্ন `ь` যুক্ত)", "`брат` = brother (hard t); `брать` = to take (softened by `ь`)"), t("একবচন ও বহুবচন", "Singular vs plural"), t("অতীত ও ভবিষ্যৎ", "Past vs future")], correctIndex: 1, explanation: t("`ь` (Soft Sign) আগের ব্যঞ্জনকে কোমল করে এবং প্রায়ই সম্পূর্ণ আলাদা শব্দ বানায়।", "The soft sign `ь` changes pronunciation and word meaning.") },
      { id: "ru-02-q3", question: t("নিচের কোন স্বরবর্ণটি কোনো শব্দে থাকলে চোখ বন্ধ করে বলা যায় ওখানেই স্ট্রেস পড়বে?", "Which Russian vowel ALWAYS carries the word stress whenever it appears?"), options: [t("`а`", "`а`"), t("`о`", "`о`"), t("`ё` (ইয়ো)", "`ё` (yo)"), t("`ы`", "`ы`")], correctIndex: 2, explanation: t("`ё` সবসময়ই স্ট্রেসড (`всё`, `ёлка`, `моё`)।", "`ё` is always stressed in Russian.") },
      { id: "ru-02-q4", question: t("রাশিয়ায় 'দোকান' (`магази́н`) ও 'রুটি' (`хлеб`) — `хлеб` শব্দটি শুনতে কেমন লাগবে?", "Because of final devoicing, how does **`хлеб`** (bread) sound in spoken Russian?"), options: [t("হ্লেব", "hleb"), t("খ্লেপ (শেষের `б` হালকা `п` শোনায়)", "khlep (final `б` devoices to `п`)"), t("ক্লেফ", "klef"), t("স্লেব", "sleb")], correctIndex: 1, explanation: t("শব্দের শেষে `б` → `п`, `д` → `т`, `г` → `к` শোনায় (`хлеб` = খ্লেপ)।", "Word-final `б` devoices to `п`.") },
    ],
    furtherReading: [REF_RU_PHON, REF_RU_ALPHA],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট শব্দকোষ", "Pre-Flight Terms"), intro: t("৩টি উচ্চারণ সূত্র:", "Three phonetic keys:"), terms: [{ term: "Аканье (আকানিয়ে)", meaning: t("অ-স্ট্রেসড `О`-কে 'আ' উচ্চারণ করা।", "Pronouncing unstressed `о` as 'a'.") }, { term: "Мя́гкий знак (`Ь`)", meaning: t("নরম চিহ্ন — আগের ব্যঞ্জনকে তালুতে ছুঁয়ে নরম করা।", "Soft sign palatalizing the prior consonant.") }, { term: "Final Devoicing", meaning: t("শব্দের শেষের ভারী ব্যঞ্জন (`б,д,г,в,з`) হালকা (`п,т,к,ф,с`) হয়ে যাওয়া।", "Word-final voiced consonants sound voiceless.") }] },
      naiveExample: { heading: t("ভুল উচ্চারণ: প্রতি অক্ষরকে সমান জোর দিয়ে পড়া", "Naive Reading: Equal Stress on Every Letter"), intro: t("রোবটের মতো 'মো-লো-কো' বললে নেটিভরা হোঁচট খায়!", "Pronouncing every written `о` as 'o' sounds unnatural."), lang: "python", code: "ভুল: মো-লো-কো (молоко) ❌  |  ভুল: য-দ্-রা-ভ-স্-ত-ভু-ই-তে ❌", output: "কথা বলতে কষ্ট হয় ও উচ্চারণ জড়িয়ে যায়!", whyItFailed: [t("স্ট্রেস ছাড়া স্বরকে হালকা করলে এবং `здра́вствуйте`-র ১ম `в` বাদ দিলেই বলা পানির মতো সহজ হয়ে যায়।", "Relaxing unstressed vowels makes Russian flow smoothly.")] },
      microSteps: [
        { stepTitle: t("১. স্ট্রেস খুঁজো", "1. Find the Stress"), explain: t("প্রতিটি নতুন শব্দে স্ট্রেস চিহ্ন দেখে ১টি সিলেবলে জোর দাও।", "Give full tone only to the stressed vowel."), lang: "python", code: "мо-ло-КО́ → মা-লা-কো", output: "সঠিক রিদম!", breakdown: [t("মাত্র ১টি বস স্বর", "One boss syllable")] },
        { stepTitle: t("২. ৫ স্বর-জোড়া মিলাও", "2. Pair Hard & Soft Vowels"), explain: t("`А/Я, О/Ё, У/Ю, Э/Е, Ы/И` মুখস্থ রাখো — ব্যাকরণেও এটা কাজে লাগবে!", "These 5 pairs also drive Russian case endings later."), lang: "python", code: "ма (মা) vs мя (মিয়া) · но (নো) vs нё (নিয়ো)", output: "কোমল উচ্চারণ স্পষ্ট!", breakdown: [t("ব্যাকরণের ভিত্তি তৈরি", "Prepares grammar endings")] },
        { stepTitle: t("৩. ভদ্র ৫টি শব্দ", "3. Master 5 Magic Polite Words"), explain: t("রাশিয়ায় প্রথম দিনেই এ ৫টি শব্দ প্রতিদিন ১০০ বার লাগবে!", "Your day-one politeness toolkit."), lang: "python", code: "Здра́вствуйте · Спаси́бо · Пожа́луйста · Извини́те · До свида́ния", output: "ভদ্র সম্বোধন রেডি!", breakdown: [t("বাস্তব কথোপকথন শুরু", "Instant street readiness")] },
      ],
      traps: [
        { title: t("ভুল ১: `пожа́луйста` শুধু 'প্লিজ' ভাবা", "Thinking `пожа́луйста` Only Means 'Please'"), severity: "compile-error", lang: "python", incorrectCode: "— Спаси́бо! (ধন্যবাদ!)  — *চুপ থাকা*", errorOutput: "রাশিয়ানে 'You're welcome'-ও `Пожа́луйста`!", correctCode: "— Спаси́бо!  — Пожа́луйста! (স্বাগতম / কিছু না) ✅", explanation: t("`Пожа́луйста` একসাথে 'দয়া করে (Please)', 'এই নিন (Here you go)' এবং 'স্বাগতম (You're welcome)' — তিনটিই বোঝায়!", "One word covers please, here you go, and you're welcome.") },
        { title: t("ভুল ২: অচেনা বড়দের `Приве́т` বলা", "Saying `Приве́т` to Strangers/Officials"), severity: "security", lang: "python", incorrectCode: "ইমিগ্রেশন অফিসারকে: Приве́т! ❌", errorOutput: "অভদ্র শোনায়! `Приве́т` শুধু বন্ধু ও কাছের মানুষের জন্য।", correctCode: "অফিসার/অচেনা/দোকানদারকে: Здра́вствуйте! (জ়দ্রাস্তভুইতে) ✅", explanation: t("রাশিয়ান সংস্কৃতিতে বয়স্ক, অচেনা বা অফিসারের সাথে সবসময় ফরমাল `Здра́вствуйте` বলবে!", "Always use `Здра́вствуйте` with strangers, officials, and elders.") },
        { title: t("ভুল ৩: স্ট্রেস বদলে অর্থ পাল্টানো", "Ignoring Word Stress"), severity: "perf", lang: "python", incorrectCode: "пи́сать vs писа́ть (খুব সাবধান!)", errorOutput: "ভুল স্ট্রেসে বিব্রতকর অর্থ তৈরি হয়!", correctCode: "писа́ть (পিসাৎ' = লেখা — ২য় স্বরে স্ট্রেস!) ✅", explanation: t("প্রতিটি নতুন শব্দের স্ট্রেস মার্কসহ অনুশীলন করো।", "Always note which syllable carries the accent.") },
      ],
      advancedDive: { heading: t("৭-অক্ষর ও ৫-অক্ষর বানান নিয়ম (Pro Preview)", "Pro Preview: The 7-Letter Spelling Rule"), intro: t("ব্যাকরণে এই ১টি নিয়ম তোমাকে শত শত বানান ভুল থেকে বাঁচাবে:", "One spelling rule prevents countless declension errors later:"), blocks: [{ title: t("৭-অক্ষর নিয়ম (г, к, х, ж, ч, ш, щ)", "Never Write `ы` After These 7 Consonants"), body: t("রাশিয়ানে **`г, к, х, ж, ч, ш, щ`** — এই ৭টি অক্ষরের পরে কখনোই **`ы`** লেখা যায় না; সবসময় **`и`** লিখতে হয়! তাই `кни́га` (বই)-এর বহুবচন `кни́гы` নয়, বরং **`кни́ги`** (ক্নিগি)!", "After `г, к, х, ж, ч, ш, щ`, always replace `ы` with `и` (e.g., `кни́ги`, `языки́`).") }], checklist: [t("`Аканье` দিয়ে `молоко́`, `хорошо́`, `Москва́` পড়তে পারো।", "Read unstressed `о` naturally."), t("`Здра́вствуйте` ও `Приве́т`-এর পার্থক্য জানো।", "Know formal vs informal greetings.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: ৩ মিনিটের উচ্চারণ ড্রিল", "Mini Challenge: 3-Minute Stress Drill"), prompt: t("নিচের ৫টি শব্দের স্ট্রেস অনুযায়ী বাংলা উচ্চারণ লেখো ও জোরে পড়ো: `го́род`, `вода́`, `магази́н`, `спаси́бо`, `хорошо́`।", "Write the natural spoken pronunciation (applying akanie & final devoicing) for `го́род`, `вода́`, `магази́н`, `спаси́бо`, `хорошо́`."), hint: t("`го́род` শেষে `д` → `т` আর ২য় `о` → `а` (`গোরাত`)!", "`го́род` reduces to 'górat'."), lang: "python", sampleSolution: "го́род (গোরাত) · вода́ (ভাদা) · магази́н (মাগাজ়িন) · спаси́бо (স্পাসিবা) · хорошо́ (খারাশো)", variationTwists: [{ title: t("অডিও চেক", "Compare Audio"), prompt: t("উপরের 'উচ্চারণ শুনুন' বাটনে চাপ দিয়ে নিজের উচ্চারণ মেলাও।", "Shadow the Russian speech audio.") }, { title: t("ভদ্র সংলাপ", "Mini Dialogue"), prompt: t("দোকানে ঢুকে হ্যালো → প্লিজ → ধন্যবাদ → স্বাগতম → বিদায় বলো।", "Act out a 5-word polite shop greeting.") }] },
      nextBridge: { text: t("পড়া আর উচ্চারণ পাকা! এবার ব্যাকরণের ১ম বড় ধাপ: **শব্দের লিঙ্গ (Gender), বহুবচন, 'আমার/তোমার' ও সংখ্যা (১–১০০০)**!", "Next: Noun Gender (1-second ending formula!), Plurals, Possessives & Numbers!"), nextSlug: "russian-word-gender-plurals-pronouns", nextTitle: t("৩. লিঙ্গ, বচন ও সংখ্যা", "3. Gender, Plurals & Numbers") },
    },
  },

  // =========================================================================
  // অধ্যায় ৩ (L2): শব্দের লিঙ্গ, বহুবচন, সর্বনাম ও সংখ্যা (TORFL A1)
  // =========================================================================
  {
    slug: "russian-word-gender-plurals-pronouns",
    stageId: 12,
    order: 1203,
    codeMode: "russian-lang",
    title: t(
      "অধ্যায় ৩ (L2): শব্দের লিঙ্গ (পুং/স্ত্রী/ক্লীব), বহুবচন, `мой/моя́/моё` ও সংখ্যা (১–১০০০)",
      "Chapter 3 (L2): Noun Gender, Plurals, Possessives & Russian Numbers",
    ),
    shortTitle: t("৩. লিঙ্গ, বচন ও সংখ্যা", "3. Gender, Plurals & Numbers"),
    summary: t(
      "ফরাসি বা জার্মানের মতো লিঙ্গ মুখস্থ করতে হয় না — রাশিয়ানে শব্দের **শেষ অক্ষর** দেখেই ১ সেকেন্ডে ৯৫% শব্দের লিঙ্গ চেনা যায়! সাথে `мой/моя́/моё`, বহুবচনের সহজ সূত্র ও কেনাকাটার সংখ্যা।",
      "Spot Russian noun gender in 1 second from the final letter (95% regular!), form plurals cleanly, match `мой/моя́/моё`, and count prices & phone numbers from 1 to 1,000.",
    ),
    readMinutes: 23,
    difficulty: "Beginner",
    prerequisites: ["russian-syllables-stress-hard-soft"],
    whyItMatters: t(
      "রাশিয়ান ব্যাকরণের পুরো মেশিন (বিশেষণ, অতীত কাল, ৬টি কারক) দাঁড়িয়ে আছে **শব্দের লিঙ্গের** ওপর। একবার শেষ অক্ষরের ফর্মুলা বুঝে গেলে ইংরেজি গ্রামারের মতোই সবকিছু সূত্র মেনে মিলতে থাকবে!",
      "Every adjective, possessive, past-tense verb, and case ending agrees with noun gender. Fortunately, Russian makes gender almost 100% visible at the end of the word.",
    ),
    mentalModel: {
      heading: t("শেষ অক্ষরের ১-সেকেন্ড ফর্মুলা (৩টি লিঙ্গ)", "The 1-Second Final-Letter Formula"),
      paragraphs: [
        t("**১. পুংলিঙ্গ (Masculine — он):** শেষে ব্যঞ্জনবর্ণ বা `й` → `дом` (বাড়ি), `брат` (ভাই), `чай` (চা), `па́спорт` (পাসপোর্ট)। এর সাথে বসে **`мой`** (আমার), **`э́тот`** (এই)।", "**Masculine (`он`):** Ends in a consonant or `й` (`дом`, `чай`, `па́спорт`). Uses `мой` (my)."),
        t("**২. স্ত্রীলিঙ্গ (Feminine — она́):** শেষে **`-а`** বা **`-я`** → `ма́ма` (মা), `вода́` (পানি), `кни́га` (বই), `Росси́я` (রাশিয়া)। এর সাথে বসে **`моя́`** (আমার), **`э́та`** (এই)।", "**Feminine (`она́`):** Ends in `-а` or `-я` (`вода́`, `кни́га`, `Москва́`). Uses `моя́` (my)."),
        t("**৩. ক্লীবলিঙ্গ (Neuter — оно́):** শেষে **`-о`**, **`-е`**, বা `-мя` → `окно́` (জানালা), `мо́ре` (সাগর), `метро́` (মেট্রো), `вре́мя` (সময়)। এর সাথে বসে **`моё`** (আমার), **`э́то`** (এই)। *(ব্যতিক্রম: `па́па` বাবা, `де́душка` দাদা — শেষে `-а` হলেও এরা পুরুষ, তাই পুংলিঙ্গ!)*", "**Neuter (`оно́`):** Ends in `-о`, `-е`, or `-мя` (`окно́`, `мо́ре`, `вре́мя`). Uses `моё` (my). *(Biological male nouns like `па́па` stay masculine!)*"),
      ],
      analogy: t("ইউনিফর্মের ব্যাজ দেখে যেমন ১ সেকেন্ডে টিম চেনা যায়, রাশিয়ান শব্দের শেষ অক্ষর দেখেই ১ সেকেন্ডে তার লিঙ্গ চেনা যায়!", "The final letter acts like a color-coded badge telling you the noun's gender."),
    },
    predictPuzzle: {
      prompt: t("নিচের ৪টি শব্দের শেষে কী আছে দেখে বলো কোনটার আগে **`мой`**, **`моя́`**, আর **`моё`** বসবে: `па́спорт` (পাসপোর্ট), `су́мка` (ব্যাগ), `такси́` (ট্যাক্সি — বিদেশি ক্লীব), `па́па` (বাবা)?", "Choose `мой` (m), `моя́` (f), or `моё` (n) for: `па́спорт`, `су́мка`, `такси́`, `па́па`."),
      answer: t("**`мой па́спорт`** (ব্যঞ্জন = পুং), **`моя́ су́мка`** (`-а` = স্ত্রী), **`моё такси́`** (বিদেশি অ-পরিবর্তনীয় বস্তু = ক্লীব), আর **`мой па́па`** (শেষে `-а` হলেও অর্থ 'বাবা', তাই পুংলিঙ্গ!)।", "`мой па́спорт` (m), `моя́ су́мка` (f), `моё такси́` (n), and **`мой па́па`** (biological male overrides `-а`!)."),
    },
    visualizerId: "russian-cyrillic-cases",
    visualizerIntro: t("ভিজ্যুয়ালাইজারের **৬ কারক ল্যাব**-এ `Москва́` (স্ত্রী), `брат` (পুং), ও `метро́` (অপরিবর্তনীয় ক্লীব) তুলনা করে দেখো!", "Compare feminine `Москва́`, masculine `брат`, and indeclinable neuter `метро́` in the interactive lab."),
    codeExample: {
      title: t("লিঙ্গ, বহুবচন, `мой/моя́/моё` ও সংখ্যা (১–১০০০)", "Gender, Plural Formula, Possessives & Numbers"),
      description: t("দোকানে দাম বলা ও নিজের জিনিসপত্র পরিচয় দেওয়ার সম্পূর্ণ সূত্র।", "Clear English-grammar-style tables with Bengali pronunciation."),
      python: {
        code: `=== ১. ব্যক্তিগত সর্বনাম (Personal Pronouns) ===
Я   (ইয়া)  = আমি     |  Мы  (মি্)  = আমরা
Ты  (তি্)  = তুমি    |  Вы  (ভি্)  = আপনি (বিনয়ী) / তোমরা
Он  (ওন)   = সে (পুং) |  Она́ (আনা)  = সে (স্ত্রী)
Оно́ (আনো)  = এটা     |  Они́ (আনি)  = তারা

=== ২. 'আমার' (My) — লিঙ্গ ও বচন অনুযায়ী ===
পুং:   мой па́спорт  (মোই পাস্পোর্ত)  = আমার পাসপোর্ট
স্ত্রী: моя́ кни́га    (মায়া ক্নিগা)   = আমার বই
ক্লীব:  моё окно́     (মায়ো আকনো)    = আমার জানালা
বহু:   мои́ друзья́   (মাই দ্রুজ়িয়া) = আমার বন্ধুরা`,
        note: t("মনে রাখবে: **`Вы`** সবসময় অচেনা মানুষ, বস, শিক্ষক ও বয়স্কদের জন্য ('আপনি') — এবং একাধিক মানুষকে 'তোমরা' বলতেও `Вы`!", "`Вы` is both polite singular 'you' and plural 'you all'."),
        runCmd: "নিজের ৫টি জিনিস `мой/моя́/моё` দিয়ে বলো: телефон, сумка, кофе, комната, билет",
      },
      go: {
        code: `=== ৩. বহুবচন (Plural) বানানোর সহজ ফর্মুলা ===
পুং/স্ত্রী (শক্ত):  + ы  →  стол (টেবিল) → столы́ (স্তালি্) · ла́мпа → ла́мпы
৭-অক্ষর নিয়ম*:    + и  →  кни́га → кни́ги (ক্নিগি) · банк → ба́нки
ক্লীব (-о → -а):       →  окно́ → о́кна (ওক্না) · пи́сьмо → пи́сьма
ক্লীব (-е → -я):       →  мо́ре → моря́ (মারিয়া)
*ব্যতিক্রম (জরুরি): дом → дома́ · го́род → города́ · друг → друзья́ · челове́к → лю́ди

=== ৪. সংখ্যা (১–২০, দশক ও শতক — দাম বলার জন্য!) ===
1 оди́н (আদিন)    | 2 два (দ্ভা)      | 3 три (ত্রি)      | 4 четы́ре (চেতি্‌রে)
5 пять (পিয়াৎ')  | 6 шесть (শেস্ত')   | 7 семь (সেম')     | 8 во́семь (ভোসেম')
9 де́вять (দেভিয়াৎ') | 10 де́сять (দেসিয়াৎ') | 11 оди́ннадцать | 20 два́дцать
30 три́дцать | 40 со́рок (সোরাক) | 50 пятьдеся́т | 100 сто (স্তো)
200 две́сти | 500 пятьсо́т | 1000 ты́сяча (তি্‌সিয়াচা)`,
        note: t("দামের সময় `рубль` (রুবল) সংখ্যা দেখে বদলায়: **1 рубль**, **2–4 рубля́**, **5–20 рубле́й**! যেমন: `сто рубле́й` (১০০ রুবল)!", "Price rule: `1 рубль`, `2/3/4 рубля́`, `5–20 рубле́й` (e.g., `пятьсо́т рубле́й` = 500 rubles)!"),
        runCmd: "দাম বলো: ৫০ রুবল (пятьдеся́т рубле́й) · ১০০ রুবল (сто рубле́й) · ১০০০ রুবল (ты́сяча рубле́й)",
      },
      typescript: {
        code: `=== ৫. বিশেষণ (Adjective) + বিশেষ্য (Noun) মিলানো ===
নতুন (но́вый) — লিঙ্গ দেখে শেষ ২ অক্ষর বদলায়:
- পুং (-ый/-ой):  но́вый телефо́н (নোভি্‌ তেলিফোন) = নতুন ফোন
- স্ত্রী (-ая):    но́вая маши́на  (নোভায়া মাশিনা)  = নতুন গাড়ি
- ক্লীব (-ое):     но́вое метро́   (নোভায়ে মিত্রো)  = নতুন মেট্রো
- বহু (-ые/-ие):  но́вые кни́ги   (নোভি্‌য়ে ক্নিগি) = নতুন বইগুলো

দোকানে বাস্তব বাক্য:
Ско́лько сто́ит э́тот биле́т? → স্কোল'কা স্তোইত এতাত বিলেত? → এই টিকিটের দাম কত?
— Сто рубле́й.            → স্তো রুব্লেই।                → ১০০ রুবল।`,
        note: t("ইংরেজিতে শুধু 'new' থাকে, কিন্তু রাশিয়ানে বিশেষণের শেষটা (`-ый / -ая / -ое / -ые`) ঠিক ছন্দের মতো শব্দের লিঙ্গের সাথে মিলে যায়!", "Adjective endings rhyme with gender: `-ый` (m), `-ая` (f), `-ое` (n), `-ые` (pl)."),
        runCmd: "বাক্য বানাও: 'ভালো বই' (хоро́шая кни́га) · 'বড় শহর' (большо́й го́род)",
      },
    },
    keyTakeaways: [
      { title: t("৯৫% লিঙ্গ শেষ অক্ষরে লেখা", "Gender From Final Letter"), detail: t("ব্যঞ্জন = পুং, `-а/-я` = স্ত্রী, `-о/-е` = ক্লীব।", "Check the last letter before picking `мой/моя́/моё`.") },
      { title: t("`мой / моя́ / моё / мои́`", "Possessive & Adjective Agreement"), detail: t("বিশেষণও (`-ый/-ая/-ое/-ые`) লিঙ্গ মেনে চলে।", "Match every modifier to the noun's gender and number.") },
      { title: t("রুবলের সংখ্যা সূত্র (1 / 2–4 / 5+)", "1 / 2–4 / 5+ Price Rule"), detail: t("`оди́н рубль`, `два рубля́`, `пять рубле́й` — রাশিয়ায় প্রতিদিন লাগবে!", "Applies to rubles, hours, years, and people.") },
    ],
    tradeoffColumns: ["লিঙ্গ", "শেষ অক্ষর", "আমার + নতুন + শব্দ"],
    tradeoffs: [
      { label: t("পুংলিঙ্গ (Он)", "Masculine"), c: t("ব্যঞ্জন / -й", "Consonant / -й"), rust: t("`па́па`, `мужчи́на` ব্যতিক্রম", "Male humans in -а"), csharp: t("мой но́вый дом", "мой но́вый дом") },
      { label: t("স্ত্রীলিঙ্গ (Она́)", "Feminine"), c: t("-а / -я", "-а / -я"), rust: t("কিছু `-ь` শব্দও স্ত্রী (`ночь`)", "Some `-ь` nouns"), csharp: t("моя́ но́вая кни́га", "моя́ но́вая кни́га") },
      { label: t("ক্লীবলিঙ্গ (Оно́)", "Neuter"), c: t("-о / -е / -мя", "-о / -е / -мя"), rust: t("`ко́фе` ঐতিহ্যগতভাবে পুং!", "`ко́фе` is masculine"), csharp: t("моё но́вое окно́", "моё но́вое окно́") },
    ],
    quiz: [
      { id: "ru-03-q1", question: t("**`маши́на`** (গাড়ি) শব্দটির লিঙ্গ কী এবং 'আমার নতুন গাড়ি' কোনটি সঠিক?", "What gender is **`маши́на`** (car), and how do you say 'my new car'?"), options: [t("পুং — `мой но́вый маши́на`", "Masculine — `мой но́вый маши́на`"), t("স্ত্রী (`-а`) — **`моя́ но́вая маши́на`**", "Feminine (`-а`) — **`моя́ но́вая маши́на`**"), t("ক্লীব — `моё но́вое маши́на`", "Neuter — `моё но́вое маши́на`"), t("বহুবচন — `мои́ но́вые маши́на`", "Plural")], correctIndex: 1, explanation: t("শেষে `-а` থাকায় `маши́на` স্ত্রীলিঙ্গ, তাই `моя́` এবং `но́вая` বসবে।", "Feminine nouns take `моя́` and `-ая`.") },
      { id: "ru-03-q2", question: t("৭-অক্ষর বানান নিয়ম অনুযায়ী **`кни́га`** (বই)-এর সঠিক বহুবচন কোনটি?", "Applying the 7-letter spelling rule, what is the plural of **`кни́га`** (book)?"), options: [t("`кни́гы`", "`кни́гы`"), t("**`кни́ги`** (`г`-এর পর `ы` নয়, `и` বসে)", "**`кни́ги`** (`и` replaces `ы` after `г`)"), t("`кни́га`", "`кни́га`"), t("`кни́гиа`", "`кни́гиа`")], correctIndex: 1, explanation: t("`г, к, х, ж, ч, ш, щ` এই ৭ অক্ষরের পর কখনো `ы` বসে না — সবসময় `и`!", "Never write `ы` after `г, к, х, ж, ч, ш, щ`.") },
      { id: "ru-03-q3", question: t("দোকানে ৫০০ রুবল দাম বলতে নিচের কোনটি ব্যাকরণগতভাবে সঠিক?", "How do you correctly say '500 rubles' at a shop in Moscow?"), options: [t("`пятьсо́т рубль`", "`пятьсо́т рубль`"), t("`пятьсо́т рубля́`", "`пятьсо́т рубля́`"), t("**`пятьсо́т рубле́й`** (৫ বা তার বেশি = Genitive Plural)", "**`пятьсо́т рубле́й`** (5+ takes Genitive Plural)"), t("`пятьсо́т рубли́`", "`пятьсо́т рубли́`")], correctIndex: 2, explanation: t("১ = `рубль`, ২–৪ = `рубля́`, ৫–২০ ও শূন্যে শেষ সংখ্যা = `рубле́й`!", "Numbers ending in 0 or 5–9 always take `рубле́й`.") },
      { id: "ru-03-q4", question: t("**`па́па`** (বাবা) শব্দের শেষে `-а` আছে — তবুও 'আমার বাবা' কী হবে?", "Even though **`па́па`** (dad) ends in `-а`, how do you say 'my dad'?"), options: [t("`моя́ па́па`", "`моя́ па́па`"), t("**`мой па́па`** (জৈবিক পুরুষ সবসময় পুংলিঙ্গ)", "**`мой па́па`** (natural male gender wins)"), t("`моё па́па`", "`моё па́па`"), t("`мои́ па́па`", "`мои́ па́па`")], correctIndex: 1, explanation: t("`па́па`, `де́душка` (দাদা), `дя́дя` (চাচা/মামা), `мужчи́на` (পুরুষ) — এরা সবাই পুংলিঙ্গ!", "Natural gender overrides the `-а/-я` ending for male relatives.") },
    ],
    furtherReading: [REF_RU_GRAM, REF_RU_EVERYONE],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট শব্দকোষ", "Pre-Flight Terms"), intro: t("৩টি ব্যাকরণ শব্দ:", "Three grammar words:"), terms: [{ term: "Род (লিঙ্গ)", meaning: t("পুং (`мужско́й`), স্ত্রী (`же́нский`), ক্লীব (`сре́дний`)।", "Masculine, feminine, or neuter noun class.") }, { term: "Число́ (বচন)", meaning: t("একবচন বনাম বহুবচন।", "Singular vs plural.") }, { term: "Несклоня́емые", meaning: t("বিদেশি যেসব শব্দ কখনোই বদলায় না (`метро́`, `ко́фе`, `такси́`, `кафе́`)।", "Indeclinable loanwords that never change endings.") }] },
      naiveExample: { heading: t("ভুল: সব শব্দে `мой` আর `-ы` বসানো", "Naive Mistake: Using `мой` Everywhere"), intro: t("`мой вода́` বা `два рубль` বললে ভুল শোনায়।", "Mismatched gender breaks natural Russian agreement."), lang: "python", code: "ভুল: мой ма́ма ❌  |  ভুল: два рубль ❌  |  ভুল: кни́гы ❌", output: "ব্যাকরণ ভুল — বিশেষণ ও সংখ্যা মেলেনি!", whyItFailed: [t("স্ত্রীলিঙ্গে `моя́`, ২–৪ সংখ্যায় `рубля́`, আর `г`-এর পরে `и` (`кни́ги`) লাগে!", "Apply the 3 clean rules: gender match, 7-letter rule, 1/2-4/5+ count rule.")] },
      microSteps: [
        { stepTitle: t("১. শেষ অক্ষর দেখো", "1. Check Final Letter"), explain: t("যে কোনো নতুন শব্দ পেলেই প্রথমে জিজ্ঞেস করো: ব্যঞ্জন (`он`), `-а/-я` (`она́`), নাকি `-о/-е` (`оно́`)?", "Classify gender instantly by final letter."), lang: "python", code: "биле́т → পুং · ви́за → স্ত্রী · письмо́ → ক্লীব", output: "১ সেকেন্ডে লিঙ্গ নির্ণয়!", breakdown: [t("মুখস্থ কম, সূত্র বেশি", "Formula beats rote memory")] },
        { stepTitle: t("২. বিশেষণ মিলাও", "2. Match Adjective & Possessive"), explain: t("`мой/моя́/моё` ও `-ый/-ая/-ое` জুড়ে দাও।", "Match endings cleanly."), lang: "python", code: "мой биле́т · моя́ ви́за · моё письмо́", output: "নিখুঁত মিল!", breakdown: [t("ছন্দের মতো মিলে যায়", "Natural rhythm")] },
        { stepTitle: t("৩. দাম জিজ্ঞেস ও উত্তর", "3. Shop Prices"), explain: t("`Ско́лько сто́ит?` + সংখ্যা + `рубль/рубля́/рубле́й`!", "Ask and understand real shop prices."), lang: "python", code: "Ско́лько сто́ит ко́фе? — Две́сти рубле́й.", output: "ক্যাফেতে অর্ডার রেডি!", breakdown: [t("দৈনন্দিন ব্যবহার", "Real shopping skill")] },
      ],
      traps: [
        { title: t("ভুল ১: `ко́фе` কে ক্লীবলিঙ্গ ভাবা", "Treating `ко́фе` as Neuter Only"), severity: "compile-error", lang: "python", incorrectCode: "одно́ горя́чее ко́фе (আধুনিক কথ্যতে চললেও ফরমাল নয়)", errorOutput: "স্ট্যান্ডার্ড প্রমিত রাশিয়ানে `ко́фе` হলো পুংলিঙ্গ!", correctCode: "оди́н чёрный ко́фе / мой ко́фе (স্ট্যান্ডার্ড!) ✅", explanation: t("প্রমিত রাশিয়ানে বলো `чёрный ко́фе` (কালো কফি) — এটা শুনলেই রাশিয়ানরা বুঝবে তোমার রাশিয়ান খুব ভালো!", "Using masculine `чёрный ко́фе` signals educated Russian.") },
        { title: t("ভুল ২: `челове́к` (মানুষ)-এর বহুবচন", "Irregular Plural of `челове́к`"), severity: "compile-error", lang: "python", incorrectCode: "мно́го челове́ки ❌", errorOutput: "এমন কোনো শব্দ নেই!", correctCode: "лю́ди (লিউদি = মানুষজন) · কিন্তু ৫ জনের ক্ষেত্রে: пять челове́к ✅", explanation: t("সাধারণ বহুবচন `лю́ди`, কিন্তু সংখ্যার পর (`пять челове́к`) ব্যবহার হয়!", "`лю́ди` for 'people', `челове́к` after counts like `пять челове́к`.") },
        { title: t("ভুল ৩: `-ь` (Soft Sign) শেষের লিঙ্গ", "Ambiguous `-ь` Ending"), severity: "perf", lang: "python", incorrectCode: "সব `-ь` শব্দ পুংলিঙ্গ ধরে নেওয়া ❌", errorOutput: "`ночь` (রাত), `пло́щадь` (চত্বর) আসলে স্ত্রীলিঙ্গ!", correctCode: "টিপ: `-ость` ও `-чь/-шь/-щь/-жь` (রাত `ночь`, জিনিস `вещь`) সবসময় স্ত্রী; মাসের নাম ও `-тель` (শিক্ষক `учи́тель`) সবসময় পুং! ✅", explanation: t("শুধু `-ь` শেষের অল্প কিছু শব্দের লিঙ্গ শব্দ শেখার সাথেই জেনে নিতে হয়।", "Watch `-тель` (m) vs `-ость`/`-чь` (f) patterns.") },
      ],
      advancedDive: { heading: t("ইংরেজি বনাম রাশিয়ান ব্যাকরণ তুলনা", "English vs Russian Grammar Bridge"), intro: t("তুমি যেহেতু ইংরেজি গঠন দিয়ে সহজে শিখেছ, এই ৩টি মিল/অমিল দেখো:", "Bridge directly from your English intuition:"), blocks: [{ title: t("Article (`a / an / the`) রাশিয়ানে নেই!", "Zero Articles (`a / an / the`)!"), body: t("ইংরেজিতে `a book` না `the book` নিয়ে যে ঝামেলা হয়, রাশিয়ানে সেটা **নেই**! শুধু বলো **`кни́га`**! নির্দিষ্ট করে বোঝাতে চাইলে বলো `э́та кни́га` (এই বইটা)। অর্থাৎ একদিক দিয়ে রাশিয়ান ইংরেজির চেয়েও সংক্ষিপ্ত!", "Russian has NO `a`, `an`, or `the`—context and word order convey definiteness.") }], checklist: [t("যেকোনো নতুন শব্দের শেষ অক্ষর দেখে লিঙ্গ বলতে পারো।", "Classify gender on sight."), t("১–১০০০ সংখ্যা ও `рубль/рубля́/рубле́й` জানো।", "Speak prices confidently.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: নিজের ১০টি জিনিসের তালিকা", "Mini Challenge: 10-Item Travel Bag"), prompt: t("রাশিয়ায় যাওয়ার ব্যাগের ৫টি পুংলিঙ্গ ও ৫টি স্ত্রীলিঙ্গ/ক্লীবলিঙ্গ জিনিসের নাম `мой/моя́/моё` ও বহুবচনসহ লেখো।", "List 10 travel items with matching `мой/моя́/моё` and plural forms."), hint: t("`па́спорт`, `биле́т`, `телефо́н`, `су́мка`, `ви́за`, `ка́рта`, `ку́ртка`, `окно́`, `письмо́`, `пальто́`।", "Mix masculine, feminine, neuter, and indeclinable items."), lang: "python", sampleSolution: "мой па́спорт (паспорта́) · моя́ ви́за (ви́зы) · моя́ ка́рта (ка́рты) · моё пальто́ (пальто́)", variationTwists: [{ title: t("দাম যোগ করো", "Add Prices"), prompt: t("প্রতিটি জিনিসের পাশে রুবলে দাম বসাও (`200 рубле́й`, `3000 рубле́й`)।", "Practice counts with rubles.") }, { title: t("রঙ যোগ করো", "Add Colors"), prompt: t("`чёрный/чёрная` (কালো) ও `бе́лый/бе́лая` (সাদা) মিলাও।", "Practice adjective gender agreement.") }] },
      nextBridge: { text: t("শব্দ ও লিঙ্গ পাকা! এবার অধ্যায় ৪-এ শিখো **পূর্ণাঙ্গ বাক্য গঠন (SVO), `У меня́ есть` ('আমার আছে') ও প্রশ্ন করা**!", "Next: Building full sentences, `У меня́ есть` ('I have'), negation, and Russian question intonation!"), nextSlug: "russian-first-sentences-svo-questions", nextTitle: t("৪. প্রথম বাক্য ও প্রশ্ন", "4. First Sentences & Questions") },
    },
  },

  // =========================================================================
  // অধ্যায় ৪ (L2): প্রথম বাক্য গঠন (SVO), Это, У меня есть ও প্রশ্ন
  // =========================================================================
  {
    slug: "russian-first-sentences-svo-questions",
    stageId: 12,
    order: 1204,
    codeMode: "russian-lang",
    title: t(
      "অধ্যায় ৪ (L2): প্রথম বাক্য গঠন (SVO), `Э́то...`, `У меня́ есть` ('আমার আছে') ও প্রশ্ন করা",
      "Chapter 4 (L2): Sentence Structure (SVO), `У меня́ есть` & Forming Questions",
    ),
    shortTitle: t("৪. প্রথম বাক্য ও প্রশ্ন", "4. First Sentences & Questions"),
    summary: t(
      "ইংরেজির মতো জটিল `do/does/am/is/are` ছাড়াই মাত্র ৪টি সুপার-ক্লিন ফর্মুলা দিয়ে আজ থেকেই ৫০+ বাস্তব রাশিয়ান বাক্য তৈরি ও প্রশ্ন করা শুরু করো!",
      "Build 50+ everyday Russian sentences right away with zero `do/does/is/am/are`: master SVO order, `Э́то...`, `У меня́ есть/нет`, yes/no intonation (IK-3), and essential WH-questions.",
    ),
    readMinutes: 21,
    difficulty: "Beginner",
    prerequisites: ["russian-word-gender-plurals-pronouns"],
    whyItMatters: t(
      "তুমি যেভাবে ইংরেজির Sentence Structure দিয়ে দ্রুত ভাষাটা ধরেছিলে, রাশিয়ানেও ঠিক একইভাবে **৪টি কোর সেন্টেন্স ফর্মুলা** জানলেই প্রথম সপ্তাহেই নিজের পরিচয়, জিনিস চাওয়া আর পথ জিজ্ঞেস করা শুরু করে দিতে পারবে!",
      "Four simple sentence formulas unlock introductions, possessions, polite requests, and every everyday question without auxiliary-verb clutter.",
    ),
    mentalModel: {
      heading: t("৪টি জাদুকরী বাক্য ফর্মুলা (No 'am/is/are', No 'do/does'!)", "4 Golden Russian Sentence Formulas"),
      paragraphs: [
        t("**ফর্মুলা ১ — পরিচয় (`Subject + Noun/Adj`):** ইংরেজি `I am a programmer` → রাশিয়ানে `am` বাদ! সরাসরি: **`Я программи́ст`** (ইয়া প্রাগ্রামিস্ত = আমি প্রোগ্রামার), **`Я из Бангладе́ш`** (আমি বাংলাদেশ থেকে এসেছি)।", "**Formula 1 (Identity):** Drop `am/is/are` completely: `Я программи́ст`, `Он врач` (He is a doctor)."),
        t("**ফর্মুলা ২ — 'আমার আছে' (`У меня́ есть + X`):** ইংরেজি `I have` রাশিয়ানে বলে 'আমার কাছে আছে' (`У меня́ есть`): **`У меня́ есть па́спорт`** (উ মিনিয়া ইয়েস্ত' পাস্পোর্ত = আমার পাসপোর্ট আছে)। আর 'নেই' বলতে **`У меня́ нет...`**!", "**Formula 2 (Possession):** Russian says 'By me there is': `У меня́ есть биле́т` (I have a ticket); negation uses `У меня́ нет...`."),
        t("**ফর্মুলা ৩ — হ্যাঁ/না প্রশ্ন (কোনো `Do/Does` নয়, শুধু সুর উঁচু করো!):** `Э́то метро́.` (এটা মেট্রো।) → শুধু **`метро́`** শব্দে কণ্ঠস্বর উঁচু করো: **`Э́то метро́?`** (এটা কি মেট্রো?)! ঠিক বাংলায় 'তুমি খাবে?' বলার মতোই!", "**Formula 3 (Yes/No Questions):** Keep exact word order and raise pitch sharply on the focus word (IK-3 intonation) — just like Bengali!"),
        t("**ফর্মুলা ৪ — না-বোধক (`не` বসবে ঠিক আগে):** `Я не понима́ю` (ইয়া নে পানিমায়ু = আমি বুঝতে পারছি না), `Э́то не дорого́й биле́т` (এটা দামি টিকিট নয়)।", "**Formula 4 (Negation):** Place `не` directly before the word you negate (`Я не зна́ю` = I don't know)."),
      ],
      analogy: t("বাংলায় আমরা 'এটা মেট্রো?' বলতে কোনো আলাদা `Is/Does` বসাই না, শুধু গলার সুর তুলি — রাশিয়ানও ঠিক একই! তাই বাংলাভাষীদের জন্য রাশিয়ান প্রশ্ন করা ইংরেজির চেয়েও সহজ!", "Bengali and Russian both form yes/no questions effortlessly through rising pitch, with zero `do/does` reordering."),
    },
    predictPuzzle: {
      prompt: t("রাশিয়ানে তুমি বলতে চাও: **'আমি রাশিয়ান ভাষা অল্প অল্প বলি'** এবং **'আমি বুঝতে পারছি না'**। `Я` (আমি), `говорю́` (বলি), `по-ру́сски` (রাশিয়ানে), `немно́го` (অল্প), `не` (না), `понима́ю` (বুঝি) — এগুলো জুড়ে ২টি বাক্য বানাও!", "Assemble: 'I speak Russian a little' and 'I don't understand' from `Я`, `немно́го`, `говорю́`, `по-ру́сски`, `не`, `понима́ю`."),
      answer: t("১. **`Я немно́го говорю́ по-ру́сски.`** (ইয়া নেমনোগা গাভারিউ পা-রুস্কি।)\n২. **`Я не понима́ю.`** (ইয়া নে পানিমায়ু।) — ঠিক SVO ছাঁচ!", "1. `Я немно́го говорю́ по-ру́сски.`  2. `Я не понима́ю.` Clean SVO structure!"),
    },
    visualizerId: "russian-cyrillic-cases",
    visualizerIntro: t("উচ্চারণ ল্যাবে গিয়ে `Я`, `Э`, `Н`, `Г` অক্ষর এবং Nominative বাক্যগুলো শুনে নাও।", "Review Nominative sentences and listen to natural intonation in the lab."),
    codeExample: {
      title: t("৪টি কোর বাক্য ফর্মুলা + ৭টি WH-প্রশ্নশব্দ", "4 Core Formulas & 7 Essential Question Words"),
      description: t("নিজের পরিচয় দেওয়া থেকে পথ জিজ্ঞেস করা — সব ফর্মুলা এক পাতায়।", "Complete beginner conversation starter pack."),
      python: {
        code: `=== ১. নিজের পরিচয় দেওয়ার ৫টি বাক্য ===
Здра́вствуйте! Меня́ зову́т ...  (জ়দ্রাস্তভুইতে! মিনিয়া জ়াভুত ...) = নমস্কার! আমার নাম ...
Я из Бангладе́ш.              (ইয়া ইজ় বাংgladesh)              = আমি বাংলাদেশ থেকে।
Я программи́ст / студе́нт.     (ইয়া প্রাগ্রামিস্ত / স্তুদেন্ত)   = আমি প্রোগ্রামার / ছাত্র।
Я немно́го говорю́ по-ру́сски.  (ইয়া নেমনোগা গাভারিউ পা-রুস্কি)  = আমি অল্প রাশিয়ান বলি।
О́чень прия́тно!               (ওচেন' প্রিয়াত্না!)              = পরিচিত হয়ে খুব ভালো লাগল!

=== ২. 'আমার আছে' (У меня́ есть) ===
У меня́ есть па́спорт и ви́за.  (উ মিনিয়া ইয়েস্ত' পাস্পোর্ত ই ভিজ়া) = আমার পাসপোর্ট ও ভিসা আছে।
У вас есть Wi-Fi?            (উ ভাস ইয়েস্ত' ওয়াই-ফাই?)          = আপনাদের কি Wi-Fi আছে?
У вас есть ка́рта?            (উ ভাস ইয়েস্ত' কার্তা?)            = আপনার কাছে কি ম্যাপ/কার্ড আছে?`,
        note: t("মজার ব্যাকরণ: `Меня́ зову́т ...` এর আক্ষরিক অর্থ 'আমাকে ডাকে ...' (`আমার নাম ...` বলার সবচেয়ে স্বাভাবিক উপায়)!", "`Меня́ зову́т` literally means 'They call me...'—the universal way to introduce yourself."),
        runCmd: "আয়নার সামনে দাঁড়িয়ে ৫ বাক্যের নিজের পরিচয় রাশিয়ানে বলো!",
      },
      go: {
        code: `=== ৩. ৭টি জরুরি প্রশ্নশব্দ (WH-Questions) ===
Кто?      (ক্তো?)      = কে?         → Кто э́то? (ইনি কে?)
Что?      (শ্‌তো?*)     = কী?         → Что э́то? (এটা কী?)
Где?      (গ্দে?)      = কোথায়?      → Где туале́т / метро́? (টয়লেট/মেট্রো কোথায়?)
Куда́?     (কুদা?)      = কোন দিকে?   → Куда́ вы идёте? (আপনি কোথায় যাচ্ছেন?)
Когда́?    (কাগদা?)     = কখন?        → Когда́ по́езд? (ট্রেন কখন?)
Ско́лько?  (স্কোল'কা?)  = কত?         → Ско́лько э́то сто́ит? (এটার দাম কত?)
Почему́?   (পাচেমু?)    = কেন?        → Почему́? (কেন?)
Как?      (কাক?)       = কীভাবে/কেমন? → Как дела́? (কেমন আছেন / খবর কী?)

*সতর্ক উচ্চারণ: Что লেখা থাকলেও রাশিয়ানরা বলে 'শ্‌তো' (চ-তো নয়)!`,
        note: t("সবচেয়ে কাজের প্রো-টিপ: **`Что`** কখনোই 'চতো' বলবে না — সবসময় বলবে **`শ্‌তো`**! ঠিক তেমনি `коне́чно` (অবশ্যই) উচ্চারণ হয় **'কানেশ্না'**!", "Always pronounce `что` as 'shto' and `коне́чно` as 'kanéshna'."),
        runCmd: "প্রশ্ন বানাও: 'হোটেল কোথায়?' (Где оте́ль?) · 'এটা কী?' (Что э́то?)",
      },
      typescript: {
        code: `=== ৪. বাক্যের ক্রম (Word Order) ও জোর দেওয়া ===
স্বাভাবিক ক্রম (English-এর মতোই SVO):
  [কর্তা]     [ক্রিয়া]     [কর্ম]
  Я           чита́ю       кни́гу.   (আমি বই পড়ছি।)
  Мы          любим       чай.     (আমরা চা ভালোবাসি।)

কিন্তু রাশিয়ানে কারক (Case) থাকার কারণে **নতুন তথ্য শেষে** রেখে জোর দেওয়া যায়:
  Я люблю́ чай.        → সাধারণ: আমি চা ভালোবাসি।
  Чай люблю́ я!        → জোর: চা আমিই ভালোবাসি (অন্য কেউ না)!

বিশেষ টিপ (অবস্থা জিজ্ঞেস):
— Как дела́? (কাক দেলা? = কেমন আছেন?)
— Спаси́бо, хорошо́! А у вас? (স্পাসিবা, খারাশো! আ উ ভাস? = ধন্যবাদ, ভালো! আপনার?)`,
        note: t("শুরুর ৩ মাসে একদম সহজ **SVO (Subject + Verb + Object)** ক্রমেই কথা বলো — ১০০% সঠিক ও পরিষ্কার শোনাবে!", "Stick to clean SVO word order at A1–A2; Russian word-order nuances build naturally at B1+."),
        runCmd: "সংলাপ প্র্যাকটিস: Здра́вствуйте! Как дела́? — Хорошо́, спаси́бо!",
      },
    },
    keyTakeaways: [
      { title: t("বর্তমান কালে `is/am/are` নেই", "Zero Present 'To Be'"), detail: t("`Я программи́ст`, `Э́то мой дом` — সরাসরি বসাও।", "Subject + Predicate directly in present tense.") },
      { title: t("`У меня́ есть` = আমার আছে", "'I Have' Formula"), detail: t("`У вас есть...?` দিয়ে দোকান, হোটেল ও এয়ারপোর্টে যেকোনো কিছু চাইতে পারো।", "Universal polite formula for asking if someone has something.") },
      { title: t("সুর তুলেই প্রশ্ন (No `Do/Does`)", "Pitch-Only Yes/No Questions"), detail: t("`Э́то метро́?` — ঠিক বাংলার মতোই প্রশ্নবোধক সুর।", "Raise pitch on the questioned word without adding auxiliaries.") },
    ],
    tradeoffColumns: ["বাক্যের ধরন", "ইংরেজি গঠন", "রাশিয়ান ফর্মুলা"],
    tradeoffs: [
      { label: t("পরিচয় (Present)", "Identity"), c: t("I am a student", "I am a student"), rust: t("`am` বাদ!", "Drop `am`"), csharp: t("Я студе́нт.", "Я студе́нт.") },
      { label: t("মালিকানা (Have)", "Possession"), c: t("Do you have Wi-Fi?", "Do you have Wi-Fi?"), rust: t("`У вас есть` ফর্মুলা", "By-you-exists"), csharp: t("У вас есть Wi-Fi?", "У вас есть Wi-Fi?") },
      { label: t("না-বোধক (Negation)", "Negation"), c: t("I don't know", "I don't know"), rust: t("`do` বাদ, শুধু `не`", "Just `не` + verb"), csharp: t("Я не зна́ю.", "Я не зна́ю.") },
    ],
    quiz: [
      { id: "ru-04-q1", question: t("রাশিয়ানে **`Что э́то?`** (এটা কী?)-এর সঠিক উচ্চারণ কোনটি?", "How is **`Что э́то?`** (What is this?) pronounced?"), options: [t("চতো এতো?", "chto eto?"), t("**শ্‌তো এতা?** (`что` উচ্চারণ হয় 'শ্‌তো')", "**shto éta?** (`что` is pronounced 'shto')"), t("ক্তো এতা?", "kto éta?"), t("কতো এতো?", "koto eto?")], correctIndex: 1, explanation: t("`что` সবসময় 'শ্‌তো' এবং `э́то` অ-স্ট্রেসড `о`-র কারণে 'এতা' শোনায়!", "`что` → 'shto', `э́то` → 'éta'.") },
      { id: "ru-04-q2", question: t("দোকানদারকে জিজ্ঞেস করতে চাও 'আপনার কাছে কি পানি আছে?' — কোনটি সঠিক?", "How do you politely ask a shopkeeper 'Do you have water?'"), options: [t("`Ты вода́?`", "`Ты вода́?`"), t("**`У вас есть вода́?`**", "**`У вас есть вода́?`**"), t("`Я есть вода́?`", "`Я есть вода́?`"), t("`Где есть вода́?`", "`Где есть вода́?`")], correctIndex: 1, explanation: t("বিনয়ী 'আপনার কাছে কি ... আছে?' = `У вас есть + [শব্দ]?`।", "`У вас есть ...?` is the polite universal formula.") },
      { id: "ru-04-q3", question: t("'আমি বুঝতে পারছি না' (I don't understand) — রাশিয়ানে কোনটি সঠিক?", "Which sentence means 'I do not understand'?"), options: [t("`Я нет понима́ю.`", "`Я нет понима́ю.`"), t("**`Я не понима́ю.`** (ক্রিয়ার আগে `не` বসে, `нет` নয়)", "**`Я не понима́ю.`** (use `не` before verbs, never `нет`)"), t("`Не я понима́ю.`", "`Не я понима́ю.`"), t("`Я понима́ю нет.`", "`Я понима́ю нет.`")], correctIndex: 1, explanation: t("একা 'না' বলতে **`нет`**, কিন্তু কোনো ক্রিয়া বা বিশেষণকে না-বোধক করতে সবসময় **`не`** বসে!", "`нет` = standalone 'no' / 'there is none'; `не` = 'not' before words.") },
      { id: "ru-04-q4", question: t("কাউকে 'তুমি কেমন আছো?' বা 'কেমন আছেন?' জিজ্ঞেস করার সবচেয়ে প্রচলিত বাক্য কোনটি?", "What is the standard Russian phrase for 'How are things / How are you?'"), options: [t("`Кто дела́?`", "`Кто дела́?`"), t("**`Как дела́?`** (কাক দেলা?)", "**`Как дела́?`**"), t("`Где дела́?`", "`Где дела́?`"), t("`Что дела́?`", "`Что дела́?`")], correctIndex: 1, explanation: t("`Как дела́?` (কেমন চলছে?) — তবে জেনে রাখো, রাশিয়ানরা এটা বললে ইংরেজির মতো শুধু ভদ্রতার খাতিরে বলে না, আসলেই তোমার খবর শুনতে চায়!", "`Как дела́?` invites a genuine answer in Russian culture!") },
    ],
    furtherReading: [REF_RU_GRAM, REF_RU_RT],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট শব্দকোষ", "Pre-Flight Terms"), intro: t("৩টি মূল ধারণা:", "Three syntax keys:"), terms: [{ term: "`не` বনাম `нет`", meaning: t("`не` = 'না/নয়' (শব্দের আগে), `нет` = 'না' (একা উত্তর বা 'নেই')।", "`не` negates words; `нет` answers 'no' or expresses absence.") }, { term: "IK-3 Intonation", meaning: t("হ্যাঁ/না প্রশ্নে মূল শব্দের ওপর কণ্ঠস্বর উঁচু করা।", "Rising pitch on the focused word for yes/no questions.") }, { term: "SVO Order", meaning: t("Subject + Verb + Object — ইংরেজি ও রাশিয়ানের নিরপেক্ষ বাক্য ক্রম।", "Neutral Subject–Verb–Object order.") }] },
      naiveExample: { heading: t("ভুল: ইংরেজির মতো `нет` ও `есть` বসানো", "Naive Mistake: Translating English Word-for-Word"), intro: t("`Я есть студе́нт` বা `Я нет зна́ю` বললে অদ্ভুত শোনায়!", "Literally translating 'I am' or 'no know' breaks Russian."), lang: "python", code: "ভুল: Я есть студе́нт ❌  |  ভুল: Я нет зна́ю ❌", output: "নেটিভরা বুঝবে কিন্তু একদম অপ্রাকৃতিক!", whyItFailed: [t("বর্তমান কালে `есть` শুধু মালিকানা (`У меня́ есть`) বা অস্তিত্বে বসে — পরিচয়ে নয়; আর ক্রিয়ার আগে সবসময় `не`!", "Drop `есть` for identity and use `не` before verbs.")] },
      microSteps: [
        { stepTitle: t("১. পরিচয় বাক্য", "1. Identity Pattern"), explain: t("`Я + পেশা / দেশ` বানাও।", "Drop 'am' cleanly."), lang: "python", code: "Я инжене́р. Я из Бангладе́ш.", output: "ক্লিন পরিচয়!", breakdown: [t("শূন্য অক্সিলিয়ারি", "Zero clutter")] },
        { stepTitle: t("২. `У меня́ / У вас есть`", "2. Possession Pattern"), explain: t("নিজের জিনিস বলতে `У меня́ есть`, অন্যের কাছে চাইতে `У вас есть`।", "Master both statements and questions."), lang: "python", code: "У меня́ есть биле́т. · У вас есть меню́?", output: "দৈনন্দিন কথোপকথন চালু!", breakdown: [t("হোটেল ও ক্যাফেতে কাজের", "Instant utility")] },
        { stepTitle: t("৩. `не` ও WH-প্রশ্ন", "3. Negate & Ask"), explain: t("`Я не понима́ю`, `Где...?`, `Ско́лько сто́ит?` পাকা করো।", "Survive any first-week conversation."), lang: "python", code: "Извини́те, я не понима́ю. Повтори́те, пожа́луйста!", output: "ভদ্রভাবে সাহায্য চাওয়া রেডি!", breakdown: [t("পানি ও পথ জিজ্ঞেস করতে পারবে", "Never stuck")] },
      ],
      traps: [
        { title: t("ভুল ১: `не` বনাম `нет` গুলিয়ে ফেলা", "Using `нет` Instead of `не`"), severity: "compile-error", lang: "python", incorrectCode: "Я нет говорю́ по-ру́сски ❌", errorOutput: "ব্যাকরণগতভাবে ভুল!", correctCode: "Я не говорю́ по-ру́сски (বা: Я немно́го говорю́ по-ру́сски) ✅", explanation: t("ক্রিয়া/বিশেষণের আগে সবসময় `не`।", "Always use `не` before verbs and adjectives.") },
        { title: t("ভুল ২: ইংরেজি 'I am cold' আক্ষরিক অনুবাদ", "Literal 'I Am Cold'"), severity: "compile-error", lang: "python", incorrectCode: "Я холо́дный ❌ (মানে 'আমি হৃদয়হীন/ঠান্ডা মানুষ'!)", errorOutput: "অর্থ পাল্টে গেল!", correctCode: "Мне хо́лодно! (ম্‌নে খোলাদ্‌না = আমার শীত লাগছে — অধ্যায় ৭-এ Dative!) ✅", explanation: t("রাশিয়ানে অনুভূতি (`শীত`, `গরম`, `ভালো লাগছে`) বলতে `Мне + ক্রিয়াবিশেষণ` লাগে!", "Feelings use `Мне` (to me), never `Я`!") },
        { title: t("ভুল ৩: `Где` (কোথায় আছি) বনাম `Куда́` (কোথায় যাচ্ছি)", "Mixing `Где` and `Куда́`"), severity: "perf", lang: "python", incorrectCode: "Где вы идёте? ❌", errorOutput: "গতিবিধির ক্ষেত্রে `Где` নয়!", correctCode: "Где метро́? (অবস্থান) vs Куда́ вы идёте? (গন্তব্য) ✅", explanation: t("স্থির জায়গা = `Где`, যাওয়া/গন্তব্য = `Куда́`!", "`Где` = where at; `Куда́` = where to.") },
      ],
      advancedDive: { heading: t("রাশিয়ান ভদ্রতা কালচার (Culture Tip)", "Russian Cultural Tip: Directness & Smiles"), intro: t("রাশিয়ায় গিয়ে অবাক না হতে এটা জেনে রাখো:", "Avoid culture shock on day one:"), blocks: [{ title: t("অচেনা মানুষকে অকারণে হাসা হয় না", "Why Strangers Look Serious"), body: t("রাশিয়ায় রাস্তা বা মেট্রোতে অচেনা মানুষের দিকে তাকিয়ে না হাসা মানে রাগ করা নয়! রাশিয়ান সংস্কৃতিতে হাসি হলো আন্তরিকতার প্রতীক — একবার পরিচিত হয়ে `Здра́вствуйте` ও `Спаси́бо` বললেই দেখবে তারা ভীষণ অতিথিপরায়ণ!", "In Russia, smiles are reserved for genuine warmth rather than automated retail politeness—once you connect, Russians are deeply hospitable.") }], checklist: [t("নিজের ৫-বাক্যের পরিচয় মুখস্থ বলতে পারো।", "Can introduce yourself in 5 sentences."), t("`Что` (শ্‌তো), `не` vs `нет`, `Где` vs `Куда́` পরিষ্কার।", "Core question & negation rules locked in.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: ১-মিনিটের রাশিয়ান পরিচয়", "Mini Challenge: 60-Second Self-Intro"), prompt: t("নিজের নাম, দেশ, পেশা, দুটি জিনিস যা তোমার আছে (`У меня́ есть`) ও 'আমি অল্প রাশিয়ান বলি' — মিলিয়ে ৬টি বাক্য লিখে জোরে পড়ো।", "Write and speak a 6-sentence Russian self-introduction including name, country, role, two possessions, and language level."), hint: t("শুরু করবে `Здра́вствуйте!` দিয়ে, শেষ করবে `О́чень прия́тно!` দিয়ে।", "Open with `Здра́вствуйте!` and close with `О́чень прия́тно!`."), lang: "python", sampleSolution: "Здра́вствуйте! Меня́ зову́т ... Я из Бангладе́ш. Я программи́ст. У меня́ есть ноутбу́к и па́спорт. Я немно́го говорю́ по-ру́сски. О́чень прия́тно!", variationTwists: [{ title: t("অফিস/ইউনিভার্সিটি", "Ask Back"), prompt: t("শেষে যোগ করো: `А как вас зову́т?` (আর আপনার নাম কী?)", "Turn it into a two-way conversation.") }, { title: t("স্লো বলুন", "Ask to Repeat"), prompt: t("`Говори́те, пожа́луйста, ме́дленнее!` (দয়া করে ধীরে বলুন!) মুখস্থ করো।", "Essential real-life lifeline phrase.") }] },
      nextBridge: { text: t("প্রথম বাক্য রেডি! এবার অধ্যায় ৫-এ শিখো **ক্রিয়ার কাল — বর্তমান (২টি সহজ ফর্মুলা), দুনিয়ার সবচেয়ে সহজ অতীত কাল (`-л/-ла/-ли`) ও ভবিষ্যৎ কাল**!", "Next: Verbs in Present, Past (easiest past tense in Europe!), and Future tense!"), nextSlug: "russian-verbs-present-past-future", nextTitle: t("৫. ক্রিয়ার কাল (Tense)", "5. Verbs & All 3 Tenses") },
    },
  },

  // =========================================================================
  // অধ্যায় ৫ (L3): ক্রিয়ার রূপ (Conjugation I & II) — বর্তমান, অতীত ও ভবিষ্যৎ
  // =========================================================================
  {
    slug: "russian-verbs-present-past-future",
    stageId: 12,
    order: 1205,
    codeMode: "russian-lang",
    title: t(
      "অধ্যায় ৫ (L3): ক্রিয়ার রূপ ও ৩ কাল — বর্তমান (Conjugation I & II), সহজ অতীত (`-л/-ла/-ли`) ও ভবিষ্যৎ",
      "Chapter 5 (L3): Russian Verbs — Present (Conj. I & II), Past & Future Tense",
    ),
    shortTitle: t("৫. ক্রিয়ার কাল (Tense)", "5. Verbs & All 3 Tenses"),
    summary: t(
      "রাশিয়ানে ইংরেজির ১২টি Tense নেই — আছে মাত্র **৩টি কাল**! বর্তমান কালের ২টি ছাঁচ (`-ать` ও `-ить`), অতীত কালের লিঙ্গ-ভিত্তিক সুপার সহজ সূত্র (`-л/-ла/-ло/-ли`), এবং `быть` দিয়ে ভবিষ্যৎ কাল।",
      "Forget 12 English tenses—Russian has just 3! Learn the 2 Present conjugation patterns (`-ать` & `-ить`), the wonderfully simple Past tense (`-л/-ла/-ло/-ли`), and Future with `быть`.",
    ),
    readMinutes: 25,
    difficulty: "Intermediate",
    prerequisites: ["russian-first-sentences-svo-questions"],
    whyItMatters: t(
      "ক্রিয়া ছাড়া কথা বলা অসম্ভব: 'আমি কাজ করছি', 'গতকাল গিয়েছিলাম', 'আগামীকাল করব'। মজার বিষয় হলো, বাংলায় যেমন আমরা বলি 'আমি করি / তুমি করো / সে করে' — রাশিয়ান ক্রিয়ার শেষের অক্ষরও ঠিক একইভাবে কর্তা দেখে বদলায়!",
      "Verbs power every action. Just like Bengali (`করি/করো/করে`), Russian verb endings signal who is doing the action—and Past Tense takes 30 seconds to learn!",
    ),
    mentalModel: {
      heading: t("ইংরেজির ১২ Tense বনাম রাশিয়ানের মাত্র ৩ কাল!", "12 English Tenses Collapse Into 3 Clean Russian Tenses"),
      paragraphs: [
        t("**১. বর্তমান কাল (Present — ২টি ছাঁচ):** বাংলায় যেমন 'পড়ি/পড়ো/পড়ে', রাশিয়ানে বেশিরভাগ `-ать` ক্রিয়া (**ছাঁচ ১ — `Е`-গ্রুপ**, যেমন `чита́ть` পড়া) আর `-ить` ক্রিয়া (**ছাঁচ ২ — `И`-গ্রুপ**, যেমন `говори́ть` বলা) মেনে চলে।", "**Present (2 Patterns):** Type 1 (`-ать` → `-ю, -ешь, -ет, -ем, -ете, -ют`) and Type 2 (`-ить` → `-ю, -ишь, -ит, -им, -ите, -ят`)."),
        t("**২. অতীত কাল (Past — দুনিয়ার সবচেয়ে সহজ!):** কর্তা কে (`Я/Ты/Он`) দেখারই দরকার নেই — শুধু দেখো বক্তা **ছেলে, মেয়ে, না বহুবচন**! ক্রিয়ার শেষের **`-ть`** কেটে বসাও: ছেলে = **`-л`** (`чита́л`), মেয়ে = **`-ла`** (`чита́ла`), ক্লীব = **`-ло`**, বহুবচন = **`-ли`** (`чита́ли`)!", "**Past Tense (Gender Only!):** Drop `-ть` from the infinitive and add `-л` (m), `-ла` (f), `-ло` (n), or `-ли` (pl). That's it!"),
        t("**৩. ভবিষ্যৎ কাল (Future — চলমান কাজ):** ইংরেজি `will + verb`-এর মতোই: **`бу́ду / бу́дешь / бу́дет / бу́дем / бу́дете / бу́дут`** + মূল ক্রিয়া (`Я бу́ду рабо́тать` = আমি কাজ করব)!", "**Compound Future:** Conjugate `быть` (`бу́ду, бу́дешь, бу́дет...`) + infinitive (`Я бу́ду учи́ть ру́сский` = I will study Russian)."),
      ],
      analogy: t("রাশিয়ান বর্তমান কাল হলো বাংলার `করি / করো / করে`-এর যমজ ভাই; আর অতীত কাল তো তার চেয়েও সহজ — শুধু `-ল / -লা / -লি` বসালেই শেষ!", "Present endings mirror Bengali person markers, while Past Tense only checks gender/plural."),
    },
    predictPuzzle: {
      prompt: t("`рабо́тать` মানে 'কাজ করা' (`-ать` ছাঁচ)। একজন ছেলে বলল 'আমি গতকাল কাজ করেছি' (`Вчера́ я ...`) এবং 'আমি আগামীকাল কাজ করব' (`За́втра я ...`) — রাশিয়ানে কী হবে?", "`рабо́тать` = to work. How does a man say 'Yesterday I worked' (`Вчера́ я...`) and 'Tomorrow I will work' (`За́втра я...`)?"),
      answer: t("অতীত: **`Вчера́ я рабо́тал.`** (`-ть` কেটে `-л`!) — মেয়ে হলে `рабо́тала`!\nভবিষ্যৎ: **`За́втра я бу́ду рабо́тать.`** (`бу́ду` + মূল ক্রিয়া!) — কত সহজ দেখলে!", "Past: **`Вчера́ я рабо́тал`** (`рабо́тала` for a woman). Future: **`За́втра я бу́ду рабо́тать`**!"),
    },
    visualizerId: "russian-cyrillic-cases",
    visualizerIntro: t("উচ্চারণ ল্যাবে গিয়ে `чита́ю`, `живу́`, `иду́` ক্রিয়াগুলো বাক্যে কেমন শোনায় শুনে নাও।", "Hear conjugated verbs inside full sentences in the 6-Case tab."),
    codeExample: {
      title: t("বর্তমান (ছাঁচ ১ ও ২), অতীত (`-л/-ла/-ли`) ও ভবিষ্যৎ কাল", "Complete Russian Verb Conjugation Master Table"),
      description: t("দৈনন্দিন জীবনের টপ ১৫টি ক্রিয়া ও ৩ কালের পূর্ণাঙ্গ ফর্মুলা।", "Master these 2 patterns + Past + Future to express 90% of daily actions."),
      python: {
        code: `=== ছাঁচ ১ (Conjugation I — বেশিরভাগ -ать): рабо́тать (কাজ করা) ===
Я   рабо́та-ю    (রাবোতায়ু)    = আমি কাজ করি/করছি
Ты  рабо́та-ешь  (রাবোতায়েশ)   = তুমি কাজ করো
Он/Она́ рабо́та-ет (রাবোতায়েত)  = সে কাজ করে
Мы  рабо́та-ем   (রাবোতায়েম)   = আমরা কাজ করি
Вы  рабо́та-ете  (রাবোতায়েতে)  = আপনি কাজ করেন
Они́ рабо́та-ют   (রাবোতায়ুত)   = তারা কাজ করে

=== ছাঁচ ২ (Conjugation II — বেশিরভাগ -ить): говори́ть (কথা বলা) ===
Я   говор-ю́     (গাভারিউ)     = আমি বলি
Ты  говор-и́шь   (গাভারিশ)     = তুমি বলো
Он/Она́ говор-и́т (গাভারিত)     = সে বলে
Мы  говор-и́м    (গাভারিম)     = আমরা বলি
Вы  говор-и́те   (গাভারিতে)    = আপনি বলেন
Они́ говор-я́т    (গাভারিয়াত)   = তারা বলে`,
        note: t("ইংরেজিতে `I work` আর `I am working` আলাদা, কিন্তু রাশিয়ানে **`Я рабо́таю`** একটাই দুটোই বোঝায় ('আমি কাজ করি' এবং 'আমি এখন কাজ করছি')!", "One Russian present form covers both 'I work' AND 'I am working'!"),
        runCmd: "ছাঁচ ১-এ `чита́ть` (পড়া) ও `знать` (জানা)-এর ৬টি রূপ খাতায় লেখো",
      },
      go: {
        code: `=== অতীত কাল (Past Tense): শুধু -ть কেটে -л / -ла / -ло / -ли ===
рабо́тать (কাজ করা) → он рабо́тал · она́ рабо́тала · они́ рабо́тали
быть (থাকা/হওয়া)   → он был (ছিল) · она́ была́ · о́но бы́ло · они́ бы́ли

=== ভবিষ্যৎ কাল (Future): бу́ду + মূল ক্রিয়া ===
Я бу́ду рабо́тать      (ইয়া বুদু রাবোতাৎ')    = আমি কাজ করব
Ты бу́дешь рабо́тать   (তি্ বুদেশ রাবোতাৎ')   = তুমি কাজ করবে
Он бу́дет рабо́тать    (ওন বুদেত রাবোতাৎ')    = সে কাজ করবে
Мы бу́дем рабо́тать    (মি্ বুদেম রাবোতাৎ')   = আমরা কাজ করব
Вы бу́дете рабо́тать   (ভি্ বুদেতে রাবোতাৎ')  = আপনি কাজ করবেন
Они́ бу́дут рабо́тать   (আনি বুদুত রাবোতাৎ')   = তারা কাজ করবে`,
        note: t("খেয়াল করো: বর্তমান কালে `быть` ('হওয়া') থাকে না, কিন্তু অতীতে (`Я был в Москве́` = আমি মস্কোতে ছিলাম) ও ভবিষ্যতে (`Я бу́ду там` = আমি ওখানে থাকব) `быть` ফিরে আসে!", "`быть` disappears in the present, but returns in Past (`был/была́/бы́ли`) and Future (`бу́ду`)!"),
        runCmd: "বলো: 'গতকাল আমি বাড়িতে ছিলাম' (Вчера́ я был до́ма) · 'আগামীকাল আমি অফিসে থাকব' (За́втра я бу́ду в о́фисе)",
      },
      typescript: {
        code: `=== টপ ১২টি অবশ্য-প্রয়োজনীয় ক্রিয়া (সবাই প্রতিদিন বলে!) ===
1. знать (জানা — I)       → я зна́ю (আমি জানি)
2. понима́ть (বোঝা — I)    → я понима́ю (আমি বুঝি)
3. рабо́тать (কাজ করা — I) → я рабо́таю (আমি কাজ করি)
4. де́лать (করা — I)       → что вы де́лаете? (আপনি কী করছেন?)
5. жить (বাস করা — I*)    → я живу́, вы живёте (আমি থাকি)
6. хоте́ть (চাওয়া — মিশ্র!) → я хочу́, ты хо́чешь, мы хоти́м, они́ хотя́т
7. мочь (পারা — I*)       → я могу́, вы мо́жете (আমি পারি / আপনি কি পারবেন?)
8. говори́ть (বলা — II)    → я говорю́ (আমি বলি)
9. люби́ть (ভালোবাসা — II) → я люблю́, ты лю́бишь (ভালোবাসি — б→бл!)
10. учи́ть (শেখা — II)     → я учу́ ру́сский язы́к (আমি রাশিয়ান শিখছি)
11. есть (খাওয়া — অনিয়মিত) → я ем, ты ешь, мы еди́м
12. пить (পান করা — I*)   → я пью, ты пьёшь (আমি চা/পানি পান করি)`,
        note: t("সবচেয়ে কাজের ৩টি পাওয়ার-ক্রিয়া: **`хочу́`** (চাই), **`могу́`** (পারি), **`ну́жно`** (দরকার) — এদের পরে মূল ক্রিয়া (`инфинити́в`) বসালেই শত শত বাক্য তৈরি: `Я хочу́ пить` (আমি পানি খেতে চাই)!", "Pair `хочу́` (want) or `могу́` (can) + any infinitive for instant fluency: `Я хочу́ учи́ть ру́сский`!"),
        runCmd: "বানাও: 'আমি কফি খেতে চাই' (Я хочу́ пить ко́фе) · 'আপনি কি সাহায্য করতে পারবেন?' (Вы мо́жете помо́чь?)",
      },
    },
    keyTakeaways: [
      { title: t("মাত্র ৩টি কাল (Present / Past / Future)", "Only 3 Tenses"), detail: t("`Я рабо́таю` একাই 'কাজ করি' ও 'কাজ করছি' দুটোই বোঝায়।", "Simpler tense timeline than English's 12 forms.") },
      { title: t("অতীত কাল = শুধু `-л / -ла / -ло / -ли`", "Gender-Only Past Tense"), detail: t("`Я/Ты/Он` যাই হোক, পুরুষ হলে `-л`, নারী হলে `-ла`, বহুবচনে `-ли`!", "Fastest tense in Russian grammar.") },
      { title: t("`хочу́` / `могу́` + Infinitive", "Power Modal Shortcuts"), detail: t("এ দুটো জানলেই রেস্টুরেন্ট, হোটেল ও অফিসে মনের ভাব প্রকাশ করতে পারবে।", "Pair modals with infinitives right away.") },
    ],
    tradeoffColumns: ["কাল (Tense)", "গঠন ফর্মুলা", "উদাহরণ (`рабо́тать`)"],
    tradeoffs: [
      { label: t("বর্তমান (Present)", "Present"), c: t("ছাঁচ ১ (`-ю/-ешь/-ет`) বা ২ (`-ю/-ишь/-ит`)", "Conj I or II endings"), rust: t("কর্তা (৬ জন) দেখে বদলায়", "Changes for 6 persons"), csharp: t("Я рабо́таю / Вы рабо́таете", "Я рабо́таю") },
      { label: t("অতীত (Past)", "Past"), c: t("`-ть` বাদ + `-л / -ла / -ло / -ли`", "Drop `-ть` + gender"), rust: t("শুধু লিঙ্গ/বচন!", "Only 4 forms total"), csharp: t("Я рабо́тал(а) / Мы рабо́тали", "Я рабо́тал(а)") },
      { label: t("ভবিষ্যৎ (Future)", "Future"), c: t("`бу́ду/бу́дешь...` + মূল ক্রিয়া", "`быть` + infinitive"), rust: t("চলমান/পুনরাবৃত্ত ভবিষ্যৎ", "Imperfective future"), csharp: t("Я бу́ду рабо́тать", "Я бу́ду рабо́тать") },
    ],
    quiz: [
      { id: "ru-05-q1", question: t("একজন নারী বলছেন 'আমি গতকাল রাশিয়ান পড়েছি' (`чита́ть`)। কোনটি সঠিক?", "How does a woman say 'I read yesterday' using `чита́ть`?"), options: [t("`Вчера́ я чита́л.`", "`Вчера́ я чита́л.`"), t("**`Вчера́ я чита́ла.`** (নারীর জন্য অতীতে `-ла`)", "**`Вчера́ я чита́ла.`** (feminine past `-ла`)"), t("`Вчера́ я чита́ю.`", "`Вчера́ я чита́ю.`"), t("`Вчера́ я чита́ли.`", "`Вчера́ я чита́ли.`")], correctIndex: 1, explanation: t("অতীতে পুরুষ `чита́л`, নারী `чита́ла`, বহুবচন `чита́ли`!", "Past tense agrees strictly with speaker's gender or plural.") },
      { id: "ru-05-q2", question: t("'আপনি কি ইংরেজি বলেন?' — `говори́ть` (ছাঁচ ২) দিয়ে সঠিক বাক্য কোনটি?", "Which sentence correctly asks 'Do you (polite) speak English?'"), options: [t("`Вы говори́шь по-англи́йски?`", "`Вы говори́шь по-англи́йски?`"), t("**`Вы говори́те по-англи́йски?`** (`Вы` + `-ите`)", "**`Вы говори́те по-англи́йски?`** (`Вы` takes `-ите`)"), t("`Вы говорю́ по-англи́йски?`", "`Вы говорю́ по-англи́йски?`"), t("`Вы говори́ть по-англи́йски?`", "`Вы говори́ть по-англи́йски?`")], correctIndex: 1, explanation: t("ছাঁচ ২-এ `Вы`-এর সাথে `-ите` (`говори́те`), আর ছাঁচ ১-এ `-ете` (`рабо́таете`) বসে!", "`Вы` always ends in `-те` (`-ете` or `-ите`).") },
      { id: "ru-05-q3", question: t("'আমরা আগামীকাল মস্কোতে থাকব' — `быть`-এর ভবিষ্যৎ রূপ কোনটি?", "Complete: 'Tomorrow we will be in Moscow' → `За́втра мы ___ в Москве́.`"), options: [t("`бы́ли`", "`бы́ли`"), t("`бу́ду`", "`бу́ду`"), t("**`бу́дем`** (`Мы` = আমরা)", "**`бу́дем`** (`Мы` = we)"), t("`бу́дет`", "`бу́дет`")], correctIndex: 2, explanation: t("`Мы` (আমরা)-এর সব বর্তমান/ভবিষ্যৎ ক্রিয়ার শেষে **`-м`** থাকে (`рабо́таем`, `говори́м`, `бу́дем`)!", "`Мы` verbs always end in `-м` — easy memory trick!") },
      { id: "ru-05-q4", question: t("`хоте́ть` (চাওয়া) ক্রিয়ায় 'আমি চাই' এবং 'আমরা চাই' এর সঠিক জোড়া কোনটি?", "Choose the right forms of irregular `хоте́ть` (to want) for 'I want' and 'we want':"), options: [t("`я хоте́ю`, `мы хоте́ем`", "`я хоте́ю`, `мы хоте́ем`"), t("**`я хочу́`, `мы хоти́м`** (একবচন ছাঁচ ১, বহুবচন ছাঁচ ২!)", "**`я хочу́`, `мы хоти́м`** (mixed conjugation!)"), t("`я хоти́т`, `мы хо́чут`", "`я хоти́т`, `мы хо́чут`"), t("`я хо́чешь`, `мы хочу́`", "`я хо́чешь`, `мы хочу́`")], correctIndex: 1, explanation: t("`хоте́ть` মিশ্র ক্রিয়া: `я хочу́, ты хо́чешь, он хо́чет`, কিন্তু `мы хоти́м, вы хоти́те, они́ хотя́т`!", "Memorize `хоте́ть` early—it's used constantly in cafes and shops.") },
    ],
    furtherReading: [REF_RU_GRAM, REF_RU_EVERYONE],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট শব্দকোষ", "Pre-Flight Terms"), intro: t("৩টি ক্রিয়া-পরিভাষা:", "Three verb concepts:"), terms: [{ term: "Инфинити́в (মূল ক্রিয়া)", meaning: t("ডিকশনারি রূপ — শেষে সাধারণত `-ть` থাকে (`чита́ть`, `жить`)।", "Dictionary form ending in `-ть` (or `-ти`/`-чь`).") }, { term: "Спряже́ние (Conjugation)", meaning: t("কর্তা অনুযায়ী ক্রিয়ার শেষ অক্ষর বদলানো (ছাঁচ ১ ও ছাঁচ ২)।", "Changing verb endings to match the subject.") }, { term: "স্লাভিক ধ্রুবক টিপ", meaning: t("`Ты` → সবসময় `-шь`, `Мы` → সবসময় `-м`, `Вы` → সবসময় `-те`!", "Universal endings: `Ты`=-шь, `Мы`=-м, `Вы`=-те.") }] },
      naiveExample: { heading: t("ভুল: মূল ক্রিয়া (`-ть`) না বদলেই বাক্যে বসানো", "Naive Mistake: Leaving Infinitive Unconjugated"), intro: t("`Я говори́ть` মানে 'আমি বলা' — ভাঙা রাশিয়ান!", "Using raw dictionary `-ть` sounds like 'Me speak'."), lang: "python", code: "ভুল: Я рабо́тать в Москве́ ❌  |  ভুল: За́втра я бу́ду рабо́таю ❌", output: "দ্বিতীয় বাক্যে `бу́ду`-র পর আবার `рабо́таю` বসানো বড় ভুল!", whyItFailed: [t("`бу́ду`-র পরে সবসময় মূল ক্রিয়া (`рабо́тать`) বসে — কনজুগেটেড ফর্ম নয়!", "After `бу́ду`, `хочу́`, or `могу́`, ALWAYS use the infinitive (`-ть`)!")] },
      microSteps: [
        { stepTitle: t("১. শর্টকাট সিগনেচার মনে রাখো", "1. Lock In Person Signatures"), explain: t("`Я` = -ю/-у · `Ты` = -шь · `Он/Она́` = -т · `Мы` = -м · `Вы` = -те · `Они́` = -ют/-ят।", "Every Russian verb obeys these exact person endings."), lang: "python", code: "Ты зна́еШЬ · Мы зна́еМ · Вы зна́еТЕ", output: "সব ক্রিয়ায় এক নিয়ম!", breakdown: [t("প্যাটার্ন চিনলে মুখস্থ কমে", "One pattern rules all")] },
        { stepTitle: t("২. অতীত কাল ৩০ সেকেন্ডে", "2. Past Tense in 30 Seconds"), explain: t("`-ть` বাদ দাও → `-л / -ла / -ло / -ли` বসাও।", "Instant past tense for almost every verb."), lang: "python", code: "знать → знал/зна́ла · жить → жил/жила́", output: "অতীত কাল জয়!", breakdown: [t("মাত্র ৪টি রূপ", "Zero person conjugation")] },
        { stepTitle: t("৩. ভবিষ্যৎ ও মোডাল", "3. Future & Modals"), explain: t("`бу́ду / хочу́ / могу́` + মূল ক্রিয়া (`-ть`)!", "Combine 1 conjugated helper with any infinitive."), lang: "python", code: "Я хочу́ учи́ть ру́сский. За́втра я бу́ду чита́ть.", output: "বাস্তব পরিকল্পনা বলো!", breakdown: [t("তাত্ক্ষণিক সাবলীলতা", "High-leverage structure")] },
      ],
      traps: [
        { title: t("ভুল ১: `бу́ду`-র পর কনজুগেটেড ক্রিয়া", "Double-Conjugating Future Tense"), severity: "compile-error", lang: "python", incorrectCode: "Я бу́ду чита́ю кни́гу ❌", errorOutput: "ব্যাকরণ ভুল — ২টি ক্রিয়া একসাথে কনজুগেট হয় না!", correctCode: "Я бу́ду чита́ть кни́гу (бу́ду + মূল ক্রিয়া `-ть`) ✅", explanation: t("ইংরেজি 'I will read'-এর মতোই: `бу́ду` বদলাবে, দ্বিতীয় ক্রিয়াটা মূল রূপে (`-ть`) থাকবে।", "Conjugate `быть` only; keep the main verb in infinitive.") },
        { title: t("ভুল ২: `идти́` (হাঁটা) ও `мочь` (পারা)-এর অতীত", "Short Irregular Past (`шёл`, `мог`)"), severity: "compile-error", lang: "python", incorrectCode: "Он идти́л ❌  |  Он мочьл ❌", errorOutput: "`-ти` ও `-чь` শেষের ক্রিয়ায় নিয়ম একটু আলাদা!", correctCode: "Он шёл / она́ шла (গিয়েছিল) · Он мог / она́ могла́ (পেরেছিল) ✅", explanation: t("এই ২টি জনপ্রিয় অতীত রূপ (`шёл/шла`, `мог/могла́`) আলাদা করে মনে রাখো।", "Memorize `шёл/шла/шли` and `мог/могла́/могли́`.") },
        { title: t("ভুল ৩: `Ты` বনাম `Вы` ভুল করা", "Using `Ты` With Strangers"), severity: "security", lang: "python", incorrectCode: "অপরিচিত কাউকে: Ты зна́ешь, где метро́? ❌", errorOutput: "রাশিয়ায় অসৌজন্যমূলক শোনায়!", correctCode: "Извини́те, вы не зна́ете, где метро́? ✅", explanation: t("সবসময় অচেনা মানুষের সাথে `Вы` (`-те`) ব্যবহার করবে — যতক্ষণ না তারা বলে `Дава́й на ты`!", "Always default to polite `Вы` until invited to switch to `ты`.") },
      ],
      advancedDive: { heading: t("ভবিষ্যতে যা আসছে: Imperfective বনাম Perfective Preview", "Preview: Why Russian Verbs Come in Pairs"), intro: t("অধ্যায় ৯-এর জন্য ছোট্ট ভূমিকা:", "A quick mental anchor for Chapter 9:"), blocks: [{ title: t("প্রক্রিয়া বনাম ফলাফল", "Process vs Finished Result"), body: t("আজ আমরা যে ক্রিয়াগুলো শিখলাম (`чита́ть`, `рабо́тать`, `де́лать`) এগুলো **Imperfective** (কাজ চলমান বা অভ্যাস)। পরে অধ্যায় ৯-এ দেখবে প্রতিটি কাজের 'শেষ করে ফেলা' (Perfective) একটি যমজ ভাই আছে (`прочита́ть`, `сде́лать`)!", "Every verb you learned today is Imperfective (ongoing/habit). Chapter 9 introduces their Perfective twins for completed results.") }], checklist: [t("ছাঁচ ১ ও ছাঁচ ২-এর ৬টি রূপ জানো।", "Can conjugate Type I & II present verbs."), t("অতীত (`-л/-ла/-ли`) ও ভবিষ্যৎ (`бу́ду + -ть`) দিয়ে বাক্য বানাতে পারো।", "Can speak in past, present, and future.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: ৩ কালের দিনলিপি", "Mini Challenge: Yesterday, Today, Tomorrow"), prompt: t("`рабо́тать`, `учи́ть ру́сский`, এবং `пить чай` দিয়ে গতকাল (Вчера́), আজ (Сего́дня), ও আগামীকালের (За́втра) ৩টি বাক্য লেখো।", "Write 3 sentences describing what you did yesterday, do today, and will do tomorrow."), hint: t("খেয়াল করো নিজের লিঙ্গ অনুযায়ী `-л` না `-ла` বসাবে!", "Match past-tense `-л` or `-ла` to your gender."), lang: "python", sampleSolution: "Вчера́ я рабо́тал(а). Сего́дня я учу́ ру́сский язы́к. За́втра я бу́ду пить чай в кафе́.", variationTwists: [{ title: t("প্রশ্ন করো", "Ask a Friend"), prompt: t("`Что ты де́лал(а) вчера́?` (গতকাল কী করেছিলে?) জিজ্ঞেস করো।", "Turn statements into questions.") }, { title: t("না-বোধক", "Negate One"), prompt: t("`Вчера́ я не рабо́тал(а)` যোগ করো।", "Practice negated past tense.") }] },
      nextBridge: { text: t("এবার রাশিয়ান ভাষার আসল সুপারপাওয়ার: **অধ্যায় ৬ — ৬টি কারক (Cases) পার্ট ১: Nominative, Accusative ও Prepositional**!", "Next: Unlocking Russian Cases Part 1 — Nominative, Accusative & Prepositional!"), nextSlug: "russian-cases-nom-acc-prep", nextTitle: t("৬. কারক পার্ট ১ (Nom/Acc/Prep)", "6. Cases Part 1 (Nom/Acc/Prep)") },
    },
  },
];
