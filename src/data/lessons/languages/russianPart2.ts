import type { BiText, LessonData, ReadingRef } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

const REF_RU_DECL: ReadingRef = {
  title: "Wikipedia — Russian Declension (All 6 Cases)",
  author: "Wikipedia Contributors",
  section: t("৬টি কারকের পূর্ণাঙ্গ বিভক্তি টেবিল", "Complete 6-case noun, pronoun & adjective declension"),
  isFree: true,
  url: "https://en.wikipedia.org/wiki/Russian_declension",
};

const REF_RU_GRAM: ReadingRef = {
  title: "Wikipedia — Russian Grammar (Aspect, Motion & Participles)",
  author: "Wikipedia Contributors",
  section: t("Verb Aspect, Verbs of Motion, Participles ও Syntax", "Verbs of motion, aspectual pairs & complex clauses"),
  isFree: true,
  url: "https://en.wikipedia.org/wiki/Russian_grammar",
};

const REF_RU_RT: ReadingRef = {
  title: "Learn Russian (RT) — Grammar & Survival Dialogues",
  author: "RT Educational",
  section: t("বাস্তব রাশিয়ান সংলাপ ও কেস অনুশীলন", "Practical dialogues, cases & motion verbs"),
  isFree: true,
  url: "https://learnrussian.rt.com/",
};

const REF_RU_EVERYONE: ReadingRef = {
  title: "Russian For Everyone — Intermediate & Pro Grammar",
  author: "RussianForEveryone",
  section: t("কারক, ক্রিয়ার অ্যাসপেক্ট ও দৈনন্দিন কথোপকথন", "Cases, aspect pairs & conversational practice"),
  isFree: true,
  url: "https://www.russianforeveryone.com/",
};

export const RUSSIAN_PART2_LESSONS: LessonData[] = [
  // =========================================================================
  // অধ্যায় ৬ (L3–L4): কারক পার্ট ১ — Nominative, Accusative ও Prepositional
  // =========================================================================
  {
    slug: "russian-cases-nom-acc-prep",
    stageId: 12,
    order: 1206,
    codeMode: "russian-lang",
    title: t(
      "অধ্যায় ৬ (L3–L4): রাশিয়ান কারক (Cases) পার্ট ১ — Nominative, Accusative (`-কে/কোথায় যাচ্ছি`) ও Prepositional (`কোথায় আছি`)",
      "Chapter 6 (L3–L4): Russian Cases Part 1 — Nominative, Accusative & Prepositional",
    ),
    shortTitle: t("৬. কারক পার্ট ১ (Nom/Acc/Prep)", "6. Cases Part 1 (Nom/Acc/Prep)"),
    summary: t(
      "বাংলাভাষীদের জন্য রাশিয়ান কেস মোটেই কঠিন নয় — কারণ বাংলায় আমরা জন্ম থেকেই কারক-বিভক্তি (`মস্কো` → `মস্কোতে`, `ভাই` → `ভাইকে`) ব্যবহার করি! আজ শিখো প্রথম ৩টি সবচেয়ে কাজের কেস।",
      "Russian cases feel natural to Bengali speakers because Bengali already uses endings (`-কে`, `-এ`, `-তে`)! Master Nominative, Accusative (direct objects & destination), and Prepositional (location & 'about').",
    ),
    readMinutes: 25,
    difficulty: "Intermediate",
    prerequisites: ["russian-verbs-present-past-future"],
    whyItMatters: t(
      "ইংরেজিভাষীরা রাশিয়ান কেস দেখে ভয় পায় কারণ ইংরেজিতে কেস নেই। কিন্তু **বাংলায় কেস আছে!** বাংলায় যেমন বলি 'মস্কো' → 'মস্কো**তে** থাকি', 'বই' → 'বই**টি** পড়ছি' — রাশিয়ানেও শব্দের শেষের ১টা অক্ষর বদলেই সেই একই কাজ হয়!",
      "Knowing just these first 3 cases lets you talk about what you read/eat/buy, where you live, and where you are traveling—over 60% of everyday sentences!",
    ),
    mentalModel: {
      heading: t("বাংলা বিভক্তির সাথে ১-টু-১ মিল (ভয় শূন্য!)", "1-to-1 Match With Bengali Case Endings"),
      paragraphs: [
        t("**১. Nominative (কর্তৃকারক — ডিকশনারি রূপ):** বাক্যের কর্তা। কোনো পরিবর্তন নেই (`Москва́`, `брат`, `кни́га`)।", "**Nominative:** Dictionary form — the subject doing the action (`Москва́`, `брат`)."),
        t("**২. Accusative (কর্মকারক — কাকে/কী + গন্তব্য `Куда́`):**\n• স্ত্রীলিঙ্গ: **`-а → -у`**, **`-я → -ю`** (`кни́га → кни́гу`, `вода́ → во́ду`, `Москва́ → Москву́`)\n• অজীব পুং ও ক্লীব: **কোনো পরিবর্তন নেই!** (`Я покупа́ю телефо́н / биле́т`)\n• সজীব পুং (মানুষ/প্রাণী): **`+а / +я`** (`Я ви́жу бра́та` = আমি ভাইকে দেখছি)।", "**Accusative:** Direct objects & destinations (`в Москву́`). Feminine `-а/-я` → `-у/-ю`; inanimate masculine/neuter stay unchanged; animate masculine adds `-а/-я`."),
        t("**৩. Prepositional (অধিকরণ — কোথায় আছি `Где` / কিসের বিষয়ে `О чём`):** সবসময় `в` (ভিতরে), `на` (উপরে/ইভেন্টে), বা `о` (সম্পর্কে)-এর সাথে বসে! ফর্মুলা: প্রায় সব পুং/স্ত্রী/ক্লীব শব্দের শেষে **`-е`** (`Москва́ → в Москве́`, `дом → в до́ме`, `рабо́та → на рабо́те`)! *(শুধু `-ия/-ие/-ий` → **`-ии`**: `Росси́я → в Росси́и`!)*", "**Prepositional:** Static location (`в/на`) or topic (`о`). Almost every noun takes **`-е`** (`в Москве́`, `в ба́нке`); nouns in `-ия/-ие` take **`-ии`** (`в Росси́и`)."),
      ],
      analogy: t("`в + Prepositional` = তুমি মস্কোতে **বসে আছো** (`Я живу́ в Москве́` — স্থির পিন 📍); আর `в + Accusative` = তুমি প্লেনে করে মস্কোর **দিকে যাচ্ছো** (`Я е́ду в Москву́` — চলন্ত তীর ✈️)!", "`в` + Prepositional = pinned location (`в Москве́`); `в` + Accusative = moving arrow toward destination (`в Москву́`)."),
    },
    predictPuzzle: {
      prompt: t("নিচের ২টি বাক্যে `Москва́` শব্দটি কীভাবে বদলাবে?\n১) আমি এখন মস্কোতে থাকি: `Я живу́ в ___ .`\n২) আমি আগামীকাল মস্কোতে যাচ্ছি: `За́втра я е́ду в ___ .`", "Fill `Москва́` into both sentences:\n1) I live in Moscow: `Я живу́ в ___ .`\n2) Tomorrow I'm going to Moscow: `За́втра я е́ду в ___ .`"),
      answer: t("১) **`в Москве́`** (Prepositional `-е`, কারণ স্থির অবস্থান `Где?`)\n২) **`в Москву́`** (Accusative `-у`, কারণ গন্তব্য/গতি `Куда́?`)! — এই পার্থক্যটা ধরতে পারলেই তুমি A2 পার হয়ে গেলে!", "1) **`в Москве́`** (static location → Prepositional)\n2) **`в Москву́`** (motion toward → Accusative)!"),
    },
    visualizerId: "russian-cyrillic-cases",
    visualizerIntro: t("নিচের ল্যাবে **৬ কারক ও বাক্য ল্যাব** ট্যাবে গিয়ে `Москва́`, `брат`, `вода́` শব্দের Nominative, Accusative, ও Prepositional ক্লিক করে শুনো!", "Switch to the **6-Case Lab** tab below and compare Nominative, Accusative, and Prepositional live."),
    codeExample: {
      title: t("Accusative ও Prepositional — বাস্তব বাক্যের ফর্মুলা শিট", "Accusative & Prepositional Formula Sheet"),
      description: t("দৈনন্দিন কেনাকাটা, খাবার অর্ডার, বসবাস ও ভ্রমণের সব বাক্য।", "Side-by-side endings, word changes, and full real-life sentences."),
      python: {
        code: `=== Accusative (কর্মকারক — কাকে / কী / গন্তব্য) ===
স্ত্রী (-а → -у, -я → -ю):
  вода́ (পানি)    → Я пью во́ду.         (ইয়া পিয়ু ভোদু)      = আমি পানি পান করছি।
  кни́га (বই)     → Я чита́ю кни́гу.      (ইয়া চিতায়ু ক্নিগু)   = আমি বই পড়ছি।
  Москва́ (মস্কো) → Я е́ду в Москву́.     (ইয়া ইয়েদু ভ মাস্কভু) = আমি মস্কোতে যাচ্ছি।

অজীব পুং/ক্লীব (বদলায় না!):
  биле́т (টিকিট)  → Я покупа́ю биле́т.    (ইয়া পাকুপায়ু বিলেত) = আমি টিকিট কিনছি।
  ко́фе / метро́   → Я иду́ в метро́.      (ইয়া ইদু ভ মিত্রো)   = আমি মেট্রোতে যাচ্ছি।

সজীব পুং (মানুষ/প্রাণী +а/+я):
  брат (ভাই)     → Я ви́жу бра́та.       (ইয়া ভিজ়ু ব্রাতা)   = আমি ভাইকে দেখছি।`,
        note: t("ক্যাফেতে অর্ডার করতে দারুণ কাজে লাগে: **`Я хочу́ во́ду / ры́бу / пи́ццу`** (স্ত্রীলিঙ্গ `-а → -у`), আর **`Я хочу́ суп / чай / торт`** (পুংলিঙ্গ বদলায় না)!", "Order food effortlessly: feminine items shift `-а → -у` (`во́ду`, `пи́ццу`); masculine items stay unchanged (`суп`, `чай`)!"),
        runCmd: "ক্যাফেতে অর্ডার প্র্যাকটিস: 'Я хочу́ ко́фе и во́ду, пожа́луйста!'",
      },
      go: {
        code: `=== Prepositional (অধিকরণ — কোথায় আছি / কিসের বিষয়ে) ===
প্রায় সব শব্দে শেষে +е / -е:
  Москва́  → в Москве́     (ভ মাস্কভে)   = মস্কোতে
  банк    → в ба́нке      (ভ বাঙ্কে)     = ব্যাংকে
  о́фис    → в о́фисе      (ভ ওফিসে)    = অফিসে
  рабо́та  → на рабо́те    (না রাবোতে)   = কাজে / অফিসে
  у́лица   → на у́лице     (না উলিত্সে)  = রাস্তায়

বিশেষ নিয়ম (-ия / -ие → -ии):
  Росси́я  → в Росси́и     (ভ রাস্সিই)   = রাশিয়ায়
  общежи́тие → в общежи́тии (ভ আব্শচেজ়িতিই) = হোস্টেলে/ডর্মে

বিশেষ ব্যতিক্রম (-у́): в аэропорту́ (এয়ারপোর্টে), в лесу́ (বনে), на полу́ (মেঝেতে)`,
        note: t("রাশিয়ান বসবাসের ১ নম্বর বাক্য: **`Я живу́ в Росси́и, в Москве́`** (আমি রাশিয়ায়, মস্কোতে থাকি) — `-ия → -ии` মনে রেখো!", "Remember `-ия → -ии`: `в Росси́и`, `в компа́нии` (at a company)!"),
        runCmd: "বলো: 'আমি রাশিয়ায় থাকি' (Я живу́ в Росси́и) · 'আমি এয়ারপোর্টে আছি' (Я в аэропорту́)",
      },
      typescript: {
        code: `=== 'в' বনাম 'на' — কোথায় কোনটা বসবে? ===
'в' (ভিতরে / বদ্ধ জায়গা / দেশ / শহর):
  в Росси́и, в Москве́, в о́фисе, в магази́не, в метро́, в ба́нке

'на' (খোলা জায়গা / ইভেন্ট / কাজ / স্টেশন):
  на рабо́те (কাজে), на вокза́ле (রেল স্টেশনে), на по́чте (পোস্ট অফিসে),
  на у́лице (রাস্তায়), на уро́ке (ক্লাসে), на конце́рте (কনসার্টে)

তুলনা দেখো:
  Где? (স্থির)   → Я на рабо́те.  (আমি অফিসে/কাজে আছি।)
  Куда́? (গন্তব্য) → Я иду́ на рабо́ту. (আমি কাজে যাচ্ছি।)`,
        note: t("একই শব্দে `в/на` দুটো কেসেই সমান থাকে — শুধু অবস্থান হলে Prepositional (`на рабо́те`), যাওয়া হলে Accusative (`на рабо́ту`)!", "Keep the same preposition (`в` or `на`); only swap the noun ending from `-е` (location) to `-у` (destination)."),
        runCmd: "বানাও: 'আমি ব্যাংকে আছি' (Я в ба́нке) vs 'আমি ব্যাংকে যাচ্ছি' (Я иду́ в банк)",
      },
    },
    keyTakeaways: [
      { title: t("Accusative: শুধু স্ত্রী `-а/-я → -у/-ю` ও সজীব পুং `+а`", "Accusative Shortcut"), detail: t("অজীব পুং ও ক্লীব বদলায়ই না — অর্ধেক কাজ আগে থেকেই সহজ!", "Inanimate masculine & neuter stay untouched.") },
      { title: t("Prepositional: প্রায় সবই `-е` (`-ия → -ии`)", "Prepositional Shortcut"), detail: t("`в Москве́`, `в о́фисе`, `в Росси́и`, `на рабо́те`।", "Always follows a preposition (`в`, `на`, `о`).") },
      { title: t("`в + Prep` (স্থির) vs `в + Acc` (গতি)", "Location vs Destination"), detail: t("`в Москве́` (মস্কোতে আছি) বনাম `в Москву́` (মস্কোতে যাচ্ছি)।", "Master this pair to sound immediately natural.") },
    ],
    tradeoffColumns: ["কেস", "প্রশ্ন / ব্যবহার", "উদাহরণ (`Москва́` / `о́фис`)"],
    tradeoffs: [
      { label: t("Nominative", "Nominative"), c: t("Кто? Что? (কর্তা)", "Subject"), rust: t("মূল রূপ", "Dictionary form"), csharp: t("Москва́ · о́фис", "Москва́ · о́фис") },
      { label: t("Accusative", "Accusative"), c: t("Кого́? Что? Куда́?", "Object / Direction"), rust: t("স্ত্রী `-у/-ю`, সজীব পুং `+а`", "Fem `-у/-ю`, anim masc `+а`"), csharp: t("в Москву́ · в о́фис", "в Москву́ · в о́фис") },
      { label: t("Prepositional", "Prepositional"), c: t("Где? О чём?", "Location / About"), rust: t("প্রায় সব `-е`, `-ия → -ии`", "Mostly `-е`, `-ия → -ии`"), csharp: t("в Москве́ · в о́фисе", "в Москве́ · в о́фисе") },
    ],
    quiz: [
      { id: "ru-06-q1", question: t("'আমি মস্কোতে যাচ্ছি' — `Я е́ду в ...` শূন্যস্থানে কী বসবে?", "Complete 'I am going to Moscow': `Я е́ду в ___ .`"), options: [t("`Москва́`", "`Москва́`"), t("`Москве́`", "`Москве́`"), t("**`Москву́`** (গন্তব্য = Accusative `-а → -у`)", "**`Москву́`** (destination = Accusative)"), t("`Москвы́`", "`Москвы́`")], correctIndex: 2, explanation: t("গন্তব্য বোঝালে `в/на` + Accusative লাগে (`Москва́ → в Москву́`)।", "Motion toward a place always takes Accusative.") },
      { id: "ru-06-q2", question: t("'আমি রাশিয়ায় কাজ করি' — `Я рабо́таю в ...` শূন্যস্থানে `Росси́я`-র সঠিক রূপ কোনটি?", "Complete 'I work in Russia': `Я рабо́таю в ___ .`"), options: [t("`Росси́е`", "`Росси́е`"), t("**`Росси́и`** (`-ия` শেষের শব্দ Prepositional-এ `-ии` হয়!)", "**`Росси́и`** (`-ия` nouns end in `-ии` in Prepositional)"), t("`Росси́ю`", "`Росси́ю`"), t("`Росси́я`", "`Росси́я`")], correctIndex: 1, explanation: t("`-ия`, `-ие`, `-ий` শেষের শব্দ Prepositional-এ `-ии` হয় (`в Росси́и`, `в зда́нии`)।", "Always use `-ии` for `-ия/-ие` nouns in Prepositional.") },
      { id: "ru-06-q3", question: t("ক্যাফেতে বলবে 'আমি পানি এবং কফি চাই' (`вода́`, `ко́фе`) — কোনটি সঠিক?", "How do you say 'I want water and coffee' in Accusative?"), options: [t("`Я хочу́ вода́ и ко́фе.`", "`Я хочу́ вода́ и ко́фе.`"), t("**`Я хочу́ во́ду и ко́фе.`** (`вода́ → во́ду`, `ко́фе` বদলায় না)", "**`Я хочу́ во́ду и ко́фе.`**"), t("`Я хочу́ воде́ и ко́фе.`", "`Я хочу́ воде́ и ко́фе.`"), t("`Я хочу́ воды́ и ко́фу.`", "`Я хочу́ воды́ и ко́фу.`")], correctIndex: 1, explanation: t("স্ত্রীলিঙ্গ `вода́` Accusative-এ `во́ду` হয়; আর `ко́фе` অপরিবর্তনীয়!", "Feminine `-а` becomes `-у`; indeclinable `ко́фе` stays fixed.") },
      { id: "ru-06-q4", question: t("'আমি এখন এয়ারপোর্টে আছি' — ব্যতিক্রমী Prepositional রূপ কোনটি?", "Which is the correct Russian way to say 'I am at the airport'?"), options: [t("`Я в аэропо́рте.`", "`Я в аэропо́рте.`"), t("**`Я в аэропорту́.`** (বিশেষ লোকেটিভ `-у́` ব্যতিক্রম!)", "**`Я в аэропорту́.`** (locative `-у́` exception)"), t("`Я на аэропо́рт.`", "`Я на аэропо́рт.`"), t("`Я аэропо́рт.`", "`Я аэропо́рт.`")], correctIndex: 1, explanation: t("অল্প কয়েকটি জায়গার নামে `-у́` বসে: `в аэропорту́` (এয়ারপোর্টে), `в лесу́` (বনে), `в саду́` (বাগানে), `в углу́` (কোণায়)!", "`в аэропорту́` is a high-frequency travel essential.") },
    ],
    furtherReading: [REF_RU_DECL, REF_RU_RT],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট শব্দকোষ", "Pre-Flight Terms"), intro: t("৩টি মূল ধারণা:", "Three case keys:"), terms: [{ term: "Паде́ж (কারক / Case)", meaning: t("বাক্যে শব্দের ভূমিকা বুঝাতে শেষ অক্ষর বদলানো।", "Ending change marking a noun's grammatical role.") }, { term: "সজীব বনাম অজীব", meaning: t("Accusative-এ মানুষ/প্রাণী (পুং) `+а` নেয় (`бра́та`), বস্তু (`стол`) বদলায় না।", "Animate vs inanimate distinction for masculine Accusative.") }, { term: "Locative `-у́`", meaning: t("`в аэропорту́`, `в шкафу́`, `на мосту́`-এর মতো বিশেষ অবস্থান রূপ।", "Special stressed `-у́` ending for a handful of locations.") }] },
      naiveExample: { heading: t("ভুল: `в Москве́` দিয়ে যাওয়া বোঝানো", "Naive Mistake: Mixing Location & Direction"), intro: t("`Я е́ду в Москве́` বললে শোনায় 'আমি মস্কোর ভেতরে গাড়ি ঘোরাচ্ছি'!", "Changes 'going to Moscow' into 'driving around inside Moscow'."), lang: "python", code: "ভুল: За́втра я е́ду в Москве́ ❌ (অবস্থান কেস বসে গেছে!)", output: "গন্তব্য বোঝাতে Accusative (`в Москву́`) লাগবে!", whyItFailed: [t("কোনো দিকে যাওয়ার (`Куда́?`) জন্য সবসময় Accusative (`в Москву́`, `на рабо́ту`)।", "Use Accusative whenever answering 'Where to?' (`Куда́?`).")] },
      microSteps: [
        { stepTitle: t("১. Accusative চেক", "1. Accusative Check"), explain: t("বাক্যের কর্ম স্ত্রীলিঙ্গ `-а/-я` হলে `-у/-ю` করো; সজীব পুং হলে `+а`।", "Apply the 2-rule Accusative check."), lang: "python", code: "кни́га → кни́гу · пи́цца → пи́ццу · брат → бра́та", output: "কর্মকারক তৈরি!", breakdown: [t("অবজেক্ট মার্কড", "Clear direct objects")] },
        { stepTitle: t("২. Prepositional চেক", "2. Prepositional Check"), explain: t("`в/на/о`-এর পর সাধারণত `-е`, আর `-ия/-ие`-এ `-ии`।", "Mark static locations cleanly."), lang: "python", code: "в ба́нке · на рабо́те · в Росси́и · о прое́кте", output: "অবস্থান ও বিষয় রেডি!", breakdown: [t("সবচেয়ে নিয়মিত কেস", "Most regular case")] },
        { stepTitle: t("৩. গতি বনাম স্থিতি", "3. Contrast Static vs Motion"), explain: t("একই শব্দে জোড়া বানিয়ে অভ্যাস করো।", "Drill static/motion pairs."), lang: "python", code: "в Москве́ (আছি) ↔ в Москву́ (যাচ্ছি) · на рабо́те ↔ на рабо́ту", output: "স্বাভাবিক রাশিয়ান প্রবাহ!", breakdown: [t("ভ্রমণ বাক্য সাবলীল", "Travel fluency")] },
      ],
      traps: [
        { title: t("ভুল ১: `в` এর বদলে `на` (বা উল্টোটা)", "Mixing `в` and `на`"), severity: "compile-error", lang: "python", incorrectCode: "Я в рабо́те ❌  |  Я на о́фисе ❌", errorOutput: "রাশিয়ানে 'কাজে' সবসময় `на рабо́те` আর 'অফিসে' সবসময় `в о́фисе`!", correctCode: "Я на рабо́те · Я в о́фисе ✅", explanation: t("`на рабо́те`, `на вокза́ле`, `на по́чте`, `на у́лице` — এই ৪টি `на` জোড়া মুখস্থ রাখো।", "Memorize the top `на` locations (`рабо́та`, `вокза́л`, `по́чта`, `у́лица`).") },
        { title: t("ভুল ২: `о` (সম্পর্কে) এর পর স্বরবর্ণ এলে `об`", "`о` → `об` Before Vowels"), severity: "compile-error", lang: "python", incorrectCode: "Я ду́маю о э́том ❌", errorOutput: "দুটো স্বরবর্ণ ধাক্কা খায়!", correctCode: "Я ду́маю об э́том (আব এতাম = আমি এ বিষয়ে ভাবছি) ✅", explanation: t("`а, э, и, о, у` দিয়ে শুরু শব্দের আগে `о` হয়ে যায় `об` (`об э́том`, `об о́фисе`)!", "Use `об` before hard vowels `а, э, и, о, у`.") },
        { title: t("ভুল ৩: অপরিবর্তনীয় শব্দ বদলে ফেলা", "Declining Indeclinable Loanwords"), severity: "compile-error", lang: "python", incorrectCode: "в метре́ ❌  |  в такси́е ❌", errorOutput: "`метро́`, `такси́`, `кафе́`, `кино́`, `ко́фе` কখনোই বদলায় না!", correctCode: "в метро́ · на такси́ · в кафе́ ✅", explanation: t("বিদেশি এই ৫টি শব্দ সব কেসেই একরকম থাকে — একদম ফ্রি বোনাস!", "Enjoy the free pass: `метро́`, `такси́`, `кафе́`, `ко́фе`, `кино́` never decline.") },
      ],
      advancedDive: { heading: t("ব্যক্তিগত সর্বনামের Accusative (`меня́, тебя́, его́, её, нас, вас, их`)", "Pronoun Accusative Forms"), intro: t("কাউকে ভালোবাসা বা দেখা বলার জন্য:", "Essential for people:"), blocks: [{ title: t("টপ প্রোনাউন টেবিল", "Me / You / Him / Her"), body: t("`Я → меня́` (আমাকে), `Ты → тебя́` (তোমাকে), `Он → его́` (তাকে — উচ্চারণ **'ইয়েভো'**!), `Она́ → её` (তাকে), `Мы → нас`, `Вы → вас`, `Они́ → их`। যেমন: **`Я тебя́ люблю́`** (আমি তোমাকে ভালোবাসি), **`Я вас понима́ю`** (আমি আপনাকে বুঝতে পারছি)!", "Note the classic pronunciation rule: `его́` is always pronounced 'yevó' (г → в)!") }], checklist: [t("`в Москве́` বনাম `в Москву́` পার্থক্য জানো।", "Mastered static vs motion cases."), t("`в Росси́и` ও `в аэропорту́` জানো।", "Know `-ии` and `-у́` exceptions.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: ৩-কেস রূপান্তর", "Mini Challenge: Case Transformer"), prompt: t("`Москва́`, `рабо́та`, এবং `Росси́я` শব্দগুলো দিয়ে (১) থাকি (`живу́/рабо́таю`) এবং (২) যাচ্ছি (`е́ду/иду́`) — মোট ৬টি বাক্য লেখো।", "Write 6 sentences pairing static location (Prepositional) and motion toward (Accusative) for `Москва́`, `рабо́та`, and `Росси́я`."), hint: t("`в Росси́ю` (যাচ্ছি) বনাম `в Росси́и` (থাকি)!", "`в Росси́ю` vs `в Росси́и`."), lang: "python", sampleSolution: "Я живу́ в Москве́ / е́ду в Москву́. Я на рабо́те / иду́ на рабо́ту. Я живу́ в Росси́и / е́ду в Росси́ю.", variationTwists: [{ title: t("অন্যের কথা", "Use `о` (About)"), prompt: t("`Мы говори́м о Москве́ и о Росси́и` (আমরা মস্কো ও রাশিয়া নিয়ে কথা বলছি) যোগ করো।", "Practice `о` + Prepositional.") }, { title: t("ক্যাফে অর্ডার", "Accusative Order"), prompt: t("`Я хочу́ пи́ццу, сала́т и во́ду` বলো।", "Order 3 items cleanly.") }] },
      nextBridge: { text: t("প্রথম ৩ কেস জয়! এবার অধ্যায় ৭-এ বাকি ৩টি কেস: **Genitive (`নেই/এর`), Dative (`আমাকে/দরকার/বয়স`) ও Instrumental (`সাথে/দিয়ে/পেশা`)**!", "Next: Complete the 6-case engine with Genitive, Dative, and Instrumental!"), nextSlug: "russian-cases-gen-dat-inst", nextTitle: t("৭. কারক পার্ট ২ (Gen/Dat/Inst)", "7. Cases Part 2 (Gen/Dat/Inst)") },
    },
  },

  // =========================================================================
  // অধ্যায় ৭ (L4): কারক পার্ট ২ — Genitive, Dative ও Instrumental
  // =========================================================================
  {
    slug: "russian-cases-gen-dat-inst",
    stageId: 12,
    order: 1207,
    codeMode: "russian-lang",
    title: t(
      "অধ্যায় ৭ (L4): কারক পার্ট ২ — Genitive (`নেই/এর`), Dative (`আমাকে/বয়স/দরকার`) ও Instrumental (`সাথে/পেশা`)",
      "Chapter 7 (L4): Russian Cases Part 2 — Genitive, Dative & Instrumental",
    ),
    shortTitle: t("৭. কারক পার্ট ২ (Gen/Dat/Inst)", "7. Cases Part 2 (Gen/Dat/Inst)"),
    summary: t(
      "রাশিয়ায় প্রতিটি দিন এই ৩টি কেস ছাড়া চলেই না: কিছু **নেই** (`нет воды́`), আমার **দরকার/বয়স/পছন্দ** (`Мне ну́жно`, `Мне 25 лет`), এবং **দুধসহ কফি / প্রোগ্রামার হিসেবে কাজ করি** (`с молоко́м`, `программи́стом`)!",
      "Complete all 6 Russian cases! Master Genitive (absence `нет`, possession, `из`, numbers), Dative (age, needs `мне ну́жно`, likes `мне нра́вится`), and Instrumental (with `с`, tools, professions).",
    ),
    readMinutes: 26,
    difficulty: "Intermediate",
    prerequisites: ["russian-cases-nom-acc-prep"],
    whyItMatters: t(
      "এই অধ্যায় শেষ করলেই রাশিয়ান ব্যাকরণের পুরো **৬টি কারকের ইঞ্জিন (১০০%)** তোমার হাতের মুঠোয় চলে আসবে — এরপর যেকোনো রাশিয়ান বই বা সংলাপে শব্দের শেষ কেন বদলাল তা তুমি সাথে সাথেই বুঝে ফেলবে!",
      "Finishing these three cases completes the entire 6-case Russian system—unlocking everyday needs, age, coffee orders, professions, and real Russian books.",
    ),
    mentalModel: {
      heading: t("৩টি দৈনন্দিন সুপার-কেস (অভাব · অনুভূতি · সঙ্গী/পেশা)", "Absence · Needs/Age · Companions/Professions"),
      paragraphs: [
        t("**৪. Genitive (সম্বন্ধ/অভাব — 'নেই', 'এর', 'থেকে'):**\n• পুং/ক্লীব: **`+а / -а`** (`брат → бра́та`, `са́хар → са́хара`, `окно́ → окна́`)\n• স্ত্রী: **`-а → -ы`** (৭-অক্ষর নিয়মে **`-и`**): `вода́ → воды́`, `кни́га → кни́ги`, `Москва́ → Москвы́`\n• ব্যবহার: **`нет`** (নেই), **`без`** (ছাড়া: `ко́фе без са́хара`), **`из`** (থেকে: `из Москвы́`), **`для`** (জন্য), **`у`** (কাছে)।", "**Genitive:** Absence (`нет`), 'without' (`без`), 'from' (`из`), possession. Masc/Neuter → `-а/-я`; Feminine → `-ы/-и`."),
        t("**৫. Dative (সম্প্রদান — 'আমাকে', বয়স, প্রয়োজন, ভালো লাগা):**\n• পুং/ক্লীব: **`+у / -у`** (`брат → бра́ту`, `друг → дру́гу`)\n• স্ত্রী: **`-а/-я → -е`** (`ма́ма → ма́ме`, `Росси́я → Росси́и`)\n• সোনালি সর্বনাম **`мне`** (আমাকে), **`тебе́`**, **`ему́`**, **`ей`**, **`нам`**, **`вам`**: **`Мне ну́жно...`** (আমার দরকার...), **`Мне нра́вится...`** (আমার ভালো লাগে...), **`Мне 25 лет`** (আমার বয়স ২৫)!", "**Dative:** Indirect recipient (`кому́?`), age (`Мне 25 лет`), needs (`Мне ну́жно`), likes (`Мне нра́вится`). Masc/Neuter → `-у/-ю`; Feminine → `-е/-и`."),
        t("**৬. Instrumental (করণ — 'সাথে', 'দিয়ে', পেশা):**\n• পুং/ক্লীব: **`+ом / -ом`** (`брат → с бра́том`, `молоко́ → с молоко́м`, `программи́ст → программи́стом`)\n• স্ত্রী: **`-а → -ой`** (`вода́ → с водо́й`, `ма́ма → с ма́мой`)\n• ব্যবহার: **`с`** (সাথে: `чай с лимо́ном` লেবু চা!), আর `рабо́тать / быть / стать` (পেশা): **`Я рабо́таю программи́стом`**!", "**Instrumental:** Accompaniment (`с`), tools, and professions after `рабо́тать`/`быть`/`стать`. Masc/Neuter → `-ом/-ем`; Feminine → `-ой/-ей`."),
      ],
      analogy: t("ক্যাফেতে ৩ কেস একসাথে দেখো: `У вас есть чай?` (Nom) → `Нет са́хара` (Gen = চিনি নেই) → `Мне ну́жен чай` (Dat = আমার দরকার) → `с лимо́ном и молоко́м` (Inst = লেবু ও দুধসহ)!", "One cafe order exercises Genitive (`без са́хара`), Dative (`мне ну́жен`), and Instrumental (`с лимо́ном`) naturally!"),
    },
    predictPuzzle: {
      prompt: t("মস্কোর এক ক্যাফেতে তুমি অর্ডার করবে: **'আমার চিনি ছাড়া, দুধসহ কফি দরকার!'** (`са́хар` চিনি, `молоко́` দুধ, `ко́фе` কফি)। কোন ৩টি কেস লাগবে ও বাক্যটা কী হবে?", "Order 'I need coffee without sugar, with milk' using `са́хар` (sugar) and `молоко́` (milk)."),
      answer: t("**`Мне ну́жен ко́фе без са́хара, с молоко́м!`**\n• `Мне` (Dative = আমার দরকার)\n• `без са́хара` (Genitive = চিনি ছাড়া)\n• `с молоко́м` (Instrumental = দুধসহ)!", "**`Мне ну́жен ко́фе без са́хара, с молоко́м!`** — Dative + Genitive + Instrumental in one real sentence!"),
    },
    visualizerId: "russian-cyrillic-cases",
    visualizerIntro: t("নিচের **৬ কারক ও বাক্য ল্যাব**-এ ৪, ৫, ৬ নম্বর বাটনে (`Genitive`, `Dative`, `Instrumental`) ক্লিক করে প্রতিটি রূপ ও অডিও শুনে নাও!", "Test Genitive, Dative, and Instrumental live across 4 nouns in the 6-Case Lab below."),
    codeExample: {
      title: t("Genitive, Dative ও Instrumental — রিয়েল-লাইফ ফর্মুলা", "Genitive, Dative & Instrumental Everyday Formulas"),
      description: t("অভাব, বয়স, প্রয়োজন, পছন্দ, সঙ্গী ও পেশা বলার একদম পরিষ্কার গাইড।", "High-frequency daily structures used in every Russian conversation."),
      python: {
        code: `=== ৪. Genitive (সম্বন্ধ / নেই / ছাড়া / থেকে) ===
нет + Genitive (নেই):
  Здесь нет воды́.         (জ়দেস' নিয়েত ভাদি্)       = এখানে পানি নেই।
  У меня́ нет вре́мени.     (উ মিনিয়া নিয়েত ভ্রেমেনি)   = আমার সময় নেই।
  У меня́ нет пробле́м.     (উ মিনিয়া নিয়েত প্রাব্লেম)  = আমার কোনো সমস্যা নেই।

без (ছাড়া) / из (থেকে) / о́коло (কাছে):
  Ко́фе без са́хара.        (কোফে বেজ় সাখারা)          = চিনি ছাড়া কফি।
  Он из Москвы́.           (ওন ইজ় মাস্কভি্)           = সে মস্কো থেকে।
  Дом о́коло метро́.        (দোম ওকালা মিত্রো)          = বাড়িটা মেট্রোর কাছে।`,
        note: t("সবচেয়ে বড় পাওয়ার-টিপ: **`У меня́ есть + Nominative`** (`У меня́ есть вре́мя`), কিন্তু **`У меня́ нет + Genitive`** (`У меня́ нет вре́мени`)!", "Affirmative `есть` takes Nominative; negative `нет` ALWAYS triggers Genitive!"),
        runCmd: "বলো: 'আমার টিকিট নেই' (У меня́ нет биле́та) · 'চিনি ছাড়া চা' (Чай без са́хара)",
      },
      go: {
        code: `=== ৫. Dative (আমাকে / বয়স / দরকার / ভালো লাগে) ===
বয়স বলা ('Мне / Ему́ / Вам + সংখ্যা + год/го́да/лет'):
  Мне два́дцать пять лет.   (ম্‌নে দ্ভাত্সাৎ' পিয়াৎ' লেত)  = আমার বয়স ২৫।
  Ско́лько вам лет?         (স্কোল'কা ভাম লেত?)          = আপনার বয়স কত?

প্রয়োজন ('Мне ну́жен / нужна́ / ну́жно'):
  Мне ну́жно идти́.          (ম্‌নে নুঝ্না ইত্তি)          = আমার এখন যেতে হবে।
  Мне нужна́ сим-ка́рта.     (ম্‌নে নুঝ্না সিম-কার্তা)     = আমার একটি সিম কার্ড দরকার।
  Мне ну́жен интерне́т.      (ম্‌নে নুঝেন ইন্তের্নেত)      = আমার ইন্টারনেট দরকার।

ভালো লাগা ('Мне нра́вится'):
  Мне нра́вится Москва́!     (ম্‌নে ন্রাভিত্সা মাস্কভা!)  = মস্কো আমার খুব ভালো লাগে!
  Я звоню́ дру́гу / ма́ме.    (ইয়া জ়ভানিউ দ্রুগু / মামে)  = আমি বন্ধু/মাকে ফোন করছি।`,
        note: t("`ну́жен` (পুং), `нужна́` (স্ত্রী), `ну́жно` (ক্লীব বা ক্রিয়ার আগে), `нужны́` (বহু) — যে জিনিসটা দরকার তার লিঙ্গ দেখে বদলায়!", "`ну́жен/нужна́/ну́жно/нужны́` agrees with the thing needed (`нужна́ ви́за`, `ну́жен па́спорт`)!"),
        runCmd: "নিজের বয়স ও ২টি প্রয়োজনীয় জিনিস `Мне...` দিয়ে বলো!",
      },
      typescript: {
        code: `=== ৬. Instrumental (সাথে / দিয়ে / পেশা) ===
с (সাথে):
  Чай с лимо́ном.           (চাই স লিমোনাম)            = লেবু দিয়ে চা।
  Ко́фе с молоко́м.          (কোফে স মালাকোম)           = দুধসহ কফি।
  Я иду́ с дру́гом / с ма́мой. (ইয়া ইদু স দ্রুগাম / মামাই) = আমি বন্ধু/মায়ের সাথে যাচ্ছি।

পেশা ও ভবিষ্যৎ ভূমিকা ('рабо́тать / быть / стать' + Instrumental):
  Я рабо́таю программи́стом. (ইয়া রাবোতায়ু প্রাগ্রামিস্তাম) = আমি প্রোগ্রামার হিসেবে কাজ করি।
  Она́ рабо́тает врачо́м.     (আনা রাবোতায়েত ভ্রাচোম)     = সে ডাক্তার হিসেবে কাজ করে।
  Я хочу́ стать инжене́ром.  (ইয়া খাচু স্তাৎ' ইনঝেনেরাম)  = আমি ইঞ্জিনিয়ার হতে চাই।

শুভেচ্ছা ('С + Instrumental'):
  С днём рожде́ния!         (স দ্নিওম রাঝ্দেনিয়া!)      = শুভ জন্মদিন!
  С Но́вым го́дом!           (স নোভি্‌ম গোদাম!)          = শুভ নববর্ষ!`,
        note: t("মজার ব্যাপার: রাশিয়ান সব উৎসবের শুভেচ্ছা **`С + Instrumental`** দিয়ে হয় (`С Но́вым го́дом!`, `С пра́здником!`)!", "Every Russian holiday greeting uses `С` + Instrumental!"),
        runCmd: "নিজের পেশা বলো: `Я рабо́таю ...-ом` এবং কফি অর্ডার করো `с молоко́м`!",
      },
    },
    keyTakeaways: [
      { title: t("`нет` দেখলেই Genitive", "`нет` Always Triggers Genitive"), detail: t("`У меня́ нет биле́та / воды́ / вре́мени` — কখনো Nominative নয়।", "Pair `нет`, `без`, `из`, `для` with Genitive.") },
      { title: t("`Мне` = বয়স, প্রয়োজন, পছন্দ, অনুভূতি", "Dative `Мне` Powers Daily Life"), detail: t("`Мне 25 лет`, `Мне ну́жно`, `Мне нра́вится`, `Мне хо́лодно`।", "Essential for natural everyday expression.") },
      { title: t("`с + Instrumental` ও পেশা", "Instrumental = With & Profession"), detail: t("`чай с лимо́ном`, `Я рабо́таю программи́стом`, `С Но́вым го́дом!`", "Marks companions, ingredients, tools, and jobs.") },
    ],
    tradeoffColumns: ["কেস", "ম্যাজিক শব্দ", "পুং / স্ত্রী বিভক্তি"],
    tradeoffs: [
      { label: t("Genitive (৪)", "Genitive"), c: t("нет, без, из, у, для, 2–4", "нет, без, из, у, 2–4"), rust: t("পুং/ক্লীব: `-а/-я`", "Masc/Neut: `-а/-я`"), csharp: t("স্ত্রী: `-ы/-и` (`воды́`)", "Fem: `-ы/-и`") },
      { label: t("Dative (৫)", "Dative"), c: t("к, по, мне ну́жно/нра́вится", "к, по, age, needs"), rust: t("পুং/ক্লীব: `-у/-ю`", "Masc/Neut: `-у/-ю`"), csharp: t("স্ত্রী: `-е/-и` (`ма́ме`)", "Fem: `-е/-и`") },
      { label: t("Instrumental (৬)", "Instrumental"), c: t("с, ря́дом с, рабо́тать, стать", "с, professions, tools"), rust: t("পুং/ক্লীব: `-ом/-ем`", "Masc/Neut: `-ом/-ем`"), csharp: t("স্ত্রী: `-ой/-ей` (`водо́й`)", "Fem: `-ой/-ей`") },
    ],
    quiz: [
      { id: "ru-07-q1", question: t("'আমার কাছে এখন টাকা/পাসপোর্ট নেই' — `У меня́ нет ...` (`па́спорт`) কোনটি সঠিক?", "Fill the blank: `У меня́ нет ___ .` (`па́спорт` = passport)"), options: [t("`па́спорт`", "`па́спорт`"), t("**`па́спорта`** (`нет` সবসময় Genitive চায়)", "**`па́спорта`** (`нет` always takes Genitive)"), t("`па́спорту`", "`па́спорту`"), t("`па́спортом`", "`па́спортом`")], correctIndex: 1, explanation: t("`нет` + Genitive (`па́спорт → па́спорта`, `биле́т → биле́та`)!", "Absence always requires Genitive.") },
      { id: "ru-07-q2", question: t("'আমার একটি সিম কার্ড দরকার' (`сим-ка́рта` = স্ত্রীলিঙ্গ) — সঠিক বাক্য কোনটি?", "Choose the correct sentence for 'I need a SIM card' (`сим-ка́рта` is feminine):"), options: [t("`Я ну́жно сим-ка́рта.`", "`Я ну́жно сим-ка́рта.`"), t("**`Мне нужна́ сим-ка́рта.`** (Dative `Мне` + স্ত্রীলিঙ্গ `нужна́`)", "**`Мне нужна́ сим-ка́рта.`**"), t("`Мне ну́жен сим-ка́рта.`", "`Мне ну́жен сим-ка́рта.`"), t("`У меня́ нужна́ сим-ка́рта.`", "`У меня́ нужна́ сим-ка́рта.`")], correctIndex: 1, explanation: t("ব্যক্তি যাবে Dative-এ (`Мне`), আর `нужна́` মিলবে স্ত্রীলিঙ্গ `сим-ка́рта`-র সাথে!", "Person in Dative (`Мне`); `нужна́` agrees with feminine `сим-ка́рта`.") },
      { id: "ru-07-q3", question: t("'আমি প্রোগ্রামার হিসেবে কাজ করি' — `Я рабо́таю ...` কোনটি সঠিক?", "Complete: 'I work as a programmer' → `Я рабо́таю ___ .`"), options: [t("`программи́ст`", "`программи́ст`"), t("`программи́ста`", "`программи́ста`"), t("**`программи́стом`** (পেশা = Instrumental `-ом`)", "**`программи́стом`** (professions take Instrumental)"), t("`программи́сте`", "`программи́сте`")], correctIndex: 2, explanation: t("`рабо́тать`, `быть`, `стать`-এর পর পেশা সবসময় Instrumental (`-ом/-ем`) হয়!", "Professions after `рабо́тать` require Instrumental.") },
      { id: "ru-07-q4", question: t("'আমার বয়স ২৬ বছর' এবং 'আমার মস্কো ভালো লাগে' — কোন সর্বনামটি দুটোতেই শুরুতে বসবে?", "Which pronoun starts both 'I am 26 years old' and 'I like Moscow'?"), options: [t("`Я`", "`Я`"), t("`Меня́`", "`Меня́`"), t("**`Мне`** (Dative: `Мне 26 лет`, `Мне нра́вится Москва́`)", "**`Мне`** (Dative pronoun)"), t("`Мной`", "`Мной`")], correctIndex: 2, explanation: t("বয়স, ভালো লাগা, দরকার, ঠান্ডা/গরম লাগা — সবই Dative **`Мне`** দিয়ে শুরু হয়!", "Dative `Мне` is one of the highest-frequency words in Russian.") },
    ],
    furtherReading: [REF_RU_DECL, REF_RU_EVERYONE],
    deepChapter: {
      primer: { title: t("৬-কেস সম্পূর্ণ ম্যাপ", "Complete 6-Case Map"), intro: t("এক নজরে পুরো রাশিয়ান কেস সিস্টেম:", "All 6 Russian cases in 1 glance:"), terms: [{ term: "1. Nom / 2. Acc / 3. Prep", meaning: t("কর্তা / কর্ম-গন্তব্য / অবস্থান-বিষয়।", "Subject / Object-Direction / Location-About.") }, { term: "4. Gen / 5. Dat / 6. Inst", meaning: t("নেই-এর-থেকে / আমাকে-বয়স-প্রয়োজন / সাথে-পেশা।", "Absence-Of-From / To-Age-Need / With-Profession.") }, { term: "Genitive Plural টিপ", meaning: t("বহুবচনে `5–20` সংখ্যার পর: পুং `-ов/-ей` (`рубле́й`), আর স্ত্রী `-а` কেটে শূন্য (`кни́га → мно́го книг`)!", "Masc plural `-ов/-ей`, feminine drops `-а` (`много книг`).") }] },
      naiveExample: { heading: t("ভুল: বয়স ও পছন্দে `Я` ব্যবহার করা", "Naive Mistake: Using `Я` for Age & Likes"), intro: t("`Я 25 лет` বা `Я нра́вится Москва́` ব্যাকরণে অচল!", "English 'I am 25' cannot be translated literally."), lang: "python", code: "ভুল: Я 25 лет ❌  |  ভুল: Я нра́вится чай ❌  |  ভুল: нет вода́ ❌", output: "৩টিই ভুল কেস!", whyItFailed: [t("বয়স/পছন্দে Dative (`Мне`), আর `нет`-এর পর Genitive (`воды́`) বাধ্যতামূলক।", "Use Dative `Мне` and Genitive after `нет`.")] },
      microSteps: [
        { stepTitle: t("১. `нет` + Genitive", "1. Practice Absence"), explain: t("যে কোনো জিনিস নেই বলতে শেষে `-а` (পুং) বা `-ы/-и` (স্ত্রী) বসাও।", "Form negative possessions smoothly."), lang: "python", code: "нет биле́та · нет воды́ · нет са́хара", output: "Genitive ক্লিয়ার!", breakdown: [t("অভাব ও `без` জয়", "Absence & `without`")] },
        { stepTitle: t("২. `Мне` পাওয়ার প্যাক", "2. Dative `Мне` Pack"), explain: t("নিজের বয়স, ২টি প্রয়োজন ও ২টি পছন্দ বলো।", "Master the highest-value Russian pattern."), lang: "python", code: "Мне 25 лет. Мне ну́жен чай. Мне нра́вится Росси́я.", output: "স্বাভাবিক কথাবার্তা!", breakdown: [t("প্রতিদিন কাজে লাগে", "Daily fluency boost")] },
        { stepTitle: t("৩. `с` ও পেশা", "3. Instrumental Companion & Job"), explain: t("খাবার, সঙ্গী ও পেশা Instrumental-এ বানাও।", "Order coffee and state your career."), lang: "python", code: "ко́фе с молоко́м · с дру́гом · рабо́таю программи́стом", output: "পুরো ৬-কেস ইঞ্জিন চালু!", breakdown: [t("সব ৬ কেস সম্পন্ন!", "All 6 cases unlocked")] },
      ],
      traps: [
        { title: t("ভুল ১: `нра́вится` বনাম `нра́вятся`", "Singular vs Plural `нра́вится`"), severity: "compile-error", lang: "python", incorrectCode: "Мне нра́вится ру́сские кни́ги ❌", errorOutput: "পছন্দের জিনিসটাই এখানে কর্তা — বহুবচন হলে `нра́вятся`!", correctCode: "Мне нра́вится кни́га (একবচন) · Мне нра́вятся кни́ги (বহুবচন) ✅", explanation: t("`Мне нра́вится X` মানে আক্ষরিক অর্থে 'X আমার ভালো লাগে' — তাই X বহুবচন হলে ক্রিয়া `нра́вятся` হয়!", "The liked thing is the grammatical subject.") },
        { title: t("ভুল ২: `с` + `мной` = `со мной`", "`со` Before Consonant Clusters"), severity: "compile-error", lang: "python", incorrectCode: "Пойдём с мной ❌", errorOutput: "উচ্চারণে আটকে যায়!", correctCode: "Пойдём со мной! (সা ম্নোই = আমার সাথে চলো!) ✅", explanation: t("উচ্চারণের সুবিধার জন্য `с` → `со` (`со мной`, `со ста́нции`), `в` → `во` (`во вто́рник` মঙ্গলবারে) হয়!", "Prepositions add `-о` before heavy consonant clusters.") },
        { title: t("ভুল ৩: `2–4` বনাম `5–20` বয়সে `год/го́да/лет`", "Age Word Shifts"), severity: "compile-error", lang: "python", incorrectCode: "Мне 21 лет ❌  |  Мне 24 лет ❌", errorOutput: "শেষ অঙ্ক ১ হলে `год`, ২–৪ হলে `го́да`, ৫–৯/০/১১–১৯ হলে `лет`!", correctCode: "Мне 21 год · Мне 24 го́да · Мне 25 лет ✅", explanation: t("১১–১৪ বাদে (এরা `лет`), বাকি সব সংখ্যায় শেষ ডিজিট দেখে `год / го́да / лет` বসাও!", "Watch the last digit: 1=`год`, 2–4=`го́да`, 5–0 & 11–19=`лет`.") },
      ],
      advancedDive: { heading: t("৬-কেস দ্রুত চেনার চিট-কোড (Pro Summary)", "Pro Cheat-Code: Spotting Cases While Reading"), intro: t("বই বা নিউজ পড়ার সময় কোন কেস কীভাবে চিনবে:", "Decode Russian text at speed:"), blocks: [{ title: t("প্রিপজিশন দেখেই কেস ধরে ফেলো!", "Prepositions Predict the Case"), body: t("রাশিয়ানে প্রিপজিশনই তোমাকে কেস বলে দেয়: **`без / из / от / до / для / у`** = সবসময় **Genitive** · **`к / по`** = **Dative** · **`с` (সাথে) / `под` / `над` / `пе́ред` / `ме́жду`** = **Instrumental** · **`о` / `при`** = **Prepositional** · **`че́рез`** = **Accusative**!", "Learning prepositions paired with their required case eliminates 90% of guessing.") }], checklist: [t("৬টি কেসের নাম ও মূল প্রশ্ন জানো।", "Know all 6 cases and their roles."), t("`нет + Gen`, `Мне + Dat`, `с/рабо́тать + Inst` দিয়ে বাক্য বানাতে পারো।", "Can build real sentences in all 6 cases.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: ১টি শব্দে ৬টি কেস", "Mini Challenge: 6-Case Drill"), prompt: t("`друг` (বন্ধু) ও `Москва́` (মস্কো) — প্রতিটি দিয়ে ৬টি কেসে ৬টি ছোট বাস্তব বাক্য লেখো।", "Write 6 short real sentences cycling `друг` and `Москва́` through all 6 cases."), hint: t("উপরের ৬-কারক ভিজ্যুয়ালাইজারে উত্তর মিলিয়ে দেখো!", "Verify every form in the interactive 6-Case Lab above."), lang: "python", sampleSolution: "Э́то друг (Nom). Я ви́жу дру́га (Acc). Я ду́маю о дру́ге (Prep). У меня́ нет дру́га (Gen). Я звоню́ дру́гу (Dat). Я иду́ с дру́гом (Inst).", variationTwists: [{ title: t("বয়স ও পেশা", "Bio Paragraph"), prompt: t("নিজের বয়স, পেশা ও ২টি পছন্দ-অপছন্দ নিয়ে ১টি প্যারাগ্রাফ লেখো।", "Combine Dative + Instrumental + Genitive.") }, { title: t("ক্যাফে অর্ডার", "Full Order"), prompt: t("চিনি ছাড়া, দুধসহ কফি ও পানি অর্ডার করো।", "Practice polite cafe Russian.") }] },
      nextBridge: { text: t("পুরো ৬ কেস জয়! এবার অধ্যায় ৮-এ চলো সরাসরি রাশিয়ায়: **এয়ারপোর্ট, মেট্রো, সিম কার্ড, ব্যাংক, বাসা ভাড়া ও হাসপাতাল সারভাইভাল কিট**!", "Next: Your Complete Russia Travel & Daily Life Survival Kit (Airport → Metro → Cafe → Clinic)!"), nextSlug: "russian-survival-airport-metro-life", nextTitle: t("৮. রাশিয়া ভ্রমণ সারভাইভাল", "8. Russia Survival Kit") },
    },
  },

  // =========================================================================
  // অধ্যায় ৮ (L5): রাশিয়া ভ্রমণ ও দৈনন্দিন জীবন সারভাইভাল কিট (TORFL A2–B1)
  // =========================================================================
  {
    slug: "russian-survival-airport-metro-life",
    stageId: 12,
    order: 1208,
    codeMode: "russian-lang",
    title: t(
      "অধ্যায় ৮ (L5): রাশিয়া সারভাইভাল প্লেবুক — এয়ারপোর্ট, মেট্রো, সিম/ব্যাংক, বাসা, রেস্টুরেন্ট ও ডাক্তার",
      "Chapter 8 (L5): Complete Russia Survival Kit — Airport, Metro, SIM, Cafe & Clinic",
    ),
    shortTitle: t("৮. রাশিয়া ভ্রমণ সারভাইভাল", "8. Russia Survival Kit"),
    summary: t(
      "রাশিয়ায় পা রাখার ১ম মিনিট থেকেই যে সংলাপগুলো তোমাকে বাঁচাবে: ইমিগ্রেশন, মস্কো মেট্রো ও টিকিট, সিম কার্ড/মির ব্যাংক কার্ড, রেস্টুরেন্ট বিল, বাসা ভাড়া ও জরুরি চিকিৎসা (`112`) — সিরিলিক + বাংলা উচ্চারণসহ!",
      "Ready-to-speak dialogues for landing and living in Russia: passport control, Moscow Metro announcements, SIM/bank setup, ordering food, renting a flat, and medical emergencies (`112`).",
    ),
    readMinutes: 26,
    difficulty: "Intermediate",
    prerequisites: ["russian-cases-gen-dat-inst"],
    whyItMatters: t(
      "রাশিয়ায় সাধারণ দোকান, মেট্রো, ট্যাক্সি বা পোস্ট অফিসে ইংরেজি খুব কম চলে। এই ৬টি পরিস্থিতির রেডিমেড ফর্মুলা ও বাংলা উচ্চারণ জানা থাকলে প্রথম দিন থেকেই আত্মবিশ্বাসের সাথে একাই সব সামলাতে পারবে!",
      "Outside tourist hotels, daily life in Russia runs in Russian. Mastering these 6 high-frequency scripts turns arrival stress into smooth independence.",
    ),
    mentalModel: {
      heading: t("৬টি বাস্তব স্টেশন (এয়ারপোর্ট → মেট্রো → সিম/দোকান → ক্যাফে → বাসা → ইমার্জেন্সি)", "Six Real-World Stations in Russia"),
      paragraphs: [
        t("**১. এয়ারপোর্ট ও ইমিগ্রেশন:** পাসপোর্ট ও মাইগ্রেশন কার্ড (`миграцио́нная ка́рта`) — এটা হারানো যাবে না! প্রশ্নের উত্তর: `Цель визи́та?` (আসার উদ্দেশ্য?) → **`Учёба`** (পড়াশোনা) / **`Рабо́та`** (কাজ) / **`Тури́зм`** (ভ্রমণ)।", "**Airport & Migration Card:** Keep your `миграцио́нная ка́рта` safe; answer `Цель визи́та?` with `Учёба`, `Рабо́та`, or `Тури́зм`."),
        t("**২. মস্কো মেট্রো ও ট্রান্সপোর্ট:** সবচেয়ে বিখ্যাত ঘোষণা: **`Осторо́жно, две́ри закрыва́ются! Сле́дующая ста́нция...`** (সাবধান, দরজা বন্ধ হচ্ছে! পরের স্টেশন...)। ট্রয়কা কার্ড কিনতে: **`Мне нужна́ ка́рта «Тро́йка»`**।", "**Moscow Metro:** Learn `Осторо́жно, две́ри закрыва́ются!`, `переса́дка` (transfer), `вы́ход` (exit), and buying a `Тро́йка` card."),
        t("**৩. ক্যাফে, সিম/ব্যাংক ও জরুরি (`112`):** ক্যাফেতে `Счёт, пожа́луйста` (বিল দিন), কার্ডে দিতে `Опла́та ка́ртой`, দোকানে `Паке́т не ну́жен` (ব্যাগ লাগবে না), আর জরুরি সাহায্য নম্বর সারা রাশিয়ায় **`112`**!", "**Daily Ops & Emergency `112`:** Master card payments (`ка́ртой`), bills (`счёт`), apartment vocab (`кварти́ра`, `догово́р`), and clinic basics."),
      ],
      analogy: t("এটা হলো তোমার পকেট রাশিয়া গাইডবুক — কোনো পরিস্থিতি এলেই সঠিক স্ক্রিপ্টটা মুখ থেকে বেরিয়ে আসবে!", "Think of this chapter as your field-tested pocket playbook for week one in Russia."),
    },
    predictPuzzle: {
      prompt: t("মস্কোর সুপারমার্কেটে (যেমন Пятёрочка / Магнит) বিল দেওয়ার সময় ক্যাশিয়ার দ্রুত বলল: **`Паке́т ну́жен? Ка́ртой и́ли нали́чными?`** — সে তোমাকে কী ২টি প্রশ্ন করল?", "At a Moscow supermarket checkout, the cashier rapidly asks: **`Паке́т ну́жен? Ка́ртой и́ли нали́чными?`** What two questions did they just ask?"),
      answer: t("১) **`Паке́т ну́жен?`** = 'ব্যাগ লাগবে কি?' (উত্তর: `Да, ну́жен` বা `Нет, спаси́бо`)\n২) **`Ка́ртой и́ли нали́чными?`** = 'কার্ডে দেবেন নাকি ক্যাশে?' (উত্তর: `Ка́ртой` বা `Нали́чными`)! — রাশিয়ার প্রতিটা দোকানে ১০০% এই প্রশ্নটাই শুনবে!", "1) 'Do you need a bag?'  2) 'By card or cash?' — You will hear this exact pair at almost every Russian checkout!"),
    },
    visualizerId: "russian-cyrillic-cases",
    visualizerIntro: t("নিচের উচ্চারণ ল্যাবে `метро́` ও `вода́` বাক্যগুলো শুনে নাও এবং নিচের ডায়ালগ ট্যাবগুলোয় **`উচ্চারণ শুনুন (RU)`** দিয়ে রোলপ্লে প্র্যাকটিস করো!", "Use the `Listen (RU)` button on all 3 dialogue tabs below to shadow real Russian conversations."),
    codeExample: {
      title: t("রাশিয়া সারভাইভাল ৩-ট্যাব সংলাপ (এয়ারপোর্ট/মেট্রো · দোকান/ক্যাফে · বাসা/ডাক্তার)", "Russia Survival Dialogues — Airport, Shops, Housing & Clinic"),
      description: t("প্রতিটি বাক্যে সিরিলিক + বাংলা উচ্চারণ + অর্থ দেওয়া আছে।", "Shadow these dialogues aloud until they feel automatic."),
      python: {
        code: `=== ১. এয়ারপোর্ট ও পাসপোর্ট কন্ট্রোল ===
— Здра́вствуйте! Ваш па́спорт, пожа́луйста. (আপনার পাসপোর্ট দিন।)
— Вот мой па́спорт и ви́за. (ভোত মোই পাস্পোর্ত ই ভিজ়া = এই নিন পাসপোর্ট ও ভিসা।)
— Цель ва́шего визи́та? (ৎসেল' ভাশেভা ভিজ়িতা = আপনার আসার উদ্দেশ্য?)
— Рабо́та / Учёба / Тури́зм. (রাবোতা / উচোবা / তুরিজ়্‌ম = কাজ/পড়াশোনা/ভ্রমণ।)

=== ২. মস্কো মেট্রো ও রাস্তা জিজ্ঞেস ===
— Извини́те, где вход в метро́? (ইজ়ভিনিতে, গ্দে ভ্‌খোদ ভ মিত্রো? = মেট্রোর প্রবেশপথ কোথায়?)
— Иди́те пря́мо, пото́м нале́во / напра́во. (ইদিতে প্রিয়ামা, পাতোম নালেভা / নাপ্রাভা = সোজা গিয়ে বামে/ডানে।)
— Мне нужна́ ка́рта «Тро́йка», пожа́луйста. (ম্‌নে নুঝ্না কার্তা ত্রোইকা = একটা ট্রয়কা কার্ড দিন।)
— Осторо́жно, две́ри закрыва́ются! Сле́дующая ста́нция... (সাবধান, দরজা বন্ধ হচ্ছে! পরের স্টেশন...)`,
        note: t("জরুরি ডকুমেন্ট শব্দ: **`па́спорт`** (পাসপোর্ট), **`ви́за`** (ভিসা), **`миграцио́нная ка́рта`** (মাইগ্রেশন কার্ড), **`регистра́ция`** (রেজিস্ট্রেশন — রাশিয়ায় ঢোকার ৭ কর্মদিবসের মধ্যে করা বাধ্যতামূলক!)।", "Keep `миграцио́нная ка́рта` and complete `регистра́ция` on time—essential Russian compliance terms."),
        runCmd: "রোলপ্লে: পাসপোর্ট কন্ট্রোল ও ট্রয়কা কার্ড কেনা জোরে অভ্যাস করো",
      },
      go: {
        code: `=== ৩. সিম কার্ড, দোকান ও রেস্টুরেন্ট ===
সিম কার্ড:
  Мне нужна́ сим-ка́рта с интерне́том. (ম্‌নে নুঝ্না সিম-কার্তা স ইন্তের্নেতাম = ইন্টারনেটসহ সিম দরকার।)

সুপারমার্কেট:
  — Паке́т ну́жен? (ব্যাগ লাগবে?) → Нет, спаси́бо. (না, ধন্যবাদ।)
  — Ка́ртой и́ли нали́чными? (কার্ডে না ক্যাশে?) → Ка́ртой, пожа́луйста. (কার্ডে।)
  — Ско́лько с меня́? (স্কোল'কা স মিনিয়া? = আমার কত বিল হলো?)

রেস্টুরেন্ট (বিশেষত হালাল/খাবার চেক!):
  — Мо́жно меню́, пожа́луйста? (মোঝ্না মেনিউ, পাজ়ালুস্তা? = মেনুটা দেবেন?)
  — Здесь есть свини́на? (জ়দেস' ইয়েস্ত' স্ভিনিনা? = এতে কি শূকরের মাংস আছে?)
  — Я не ем свини́ну. Мне без мя́са / с ку́рицей. (আমি পর্ক খাই না। মাংস ছাড়া / মুরগিসহ দিন।)
  — Счёт, пожа́луйста! (শ্‌চোত, পাজ়ালুস্তা! = বিলটা দিন, প্লিজ!)`,
        note: t("হালাল/খাবার ফিল্টারের সোনার শব্দ: **`свини́на`** (পর্ক), **`говя́дина`** (গরু), **`ку́рица`** (মুরগি), **`ры́ба`** (মাছ), **`без алкого́ля`** (অ্যালকোহল ছাড়া), **`халя́ль`** (হালাল)!", "Crucial food vocabulary: `свини́на` (pork), `ку́рица` (chicken), `ры́ба` (fish), `халя́ль` (halal)."),
        runCmd: "অর্ডার করো: 'Мне ку́рицу и чай с лимо́ном. Счёт, пожа́луйста!'",
      },
      typescript: {
        code: `=== ৪. বাসা ভাড়া, অফিস ও হাসপাতাল (জরুরি নম্বর: 112) ===
বাসা ভাড়া (Кварти́ра):
  Я ищу́ кварти́ру ря́дом с метро́. (ইয়া ইশ্‌চু ক্ভার্তিরু রিয়াদাম স মিত্রো = মেট্রোর কাছে ফ্ল্যাট খুঁজছি।)
  Ско́лько сто́ит аре́нда в ме́сяц? (মাসিক ভাড়া কত?)
  Коммуна́льные услу́ги включены́? (গ্যাস/বিদ্যুৎ/পানি বিল কি এর ভেতরে?)

হাসপাতাল ও ফার্মেসি (Апте́ка):
  Мне пло́хо. У меня́ боли́т голова́ / живо́т. (ম্‌নে প্লোখা। আমার মাথা/পেট ব্যথা করছে।)
  У меня́ температу́ра. (উ মিনিয়া তেম্পেরাতুরা = আমার জ্বর হয়েছে।)
  У меня́ аллерги́я на ... (আমার ...-এ অ্যালার্জি আছে।)
  Вы́зовите ско́рую по́мощь! (ভি্‌জ়াভিতে স্কোরুয়ু পোমাশ্চ্ = অ্যাম্বুলেন্স ডাকুন! — কল 112 / 103)`,
        note: t("জরুরি নম্বর: **`112`** (সর্বজনীন ইমার্জেন্সি — অনেক অপারেটর ইংরেজিও বোঝে), **`103`** (অ্যাম্বুলেন্স), **`102`** (পুলিশ)। রাশিয়ায় বাসার চুক্তিপত্রকে বলে **`догово́р аре́нды`**!", "Save `112` (universal emergency) and know `догово́р аре́нды` (rental lease) and `коммуна́льные услу́ги` (utilities)."),
        runCmd: "ইমার্জেন্সি মুখস্থ: 'Мне пло́хо. У меня́ температу́ра. Вы́зовите ско́рую!'",
      },
    },
    keyTakeaways: [
      { title: t("ক্যাশিয়ারের ২ প্রশ্ন", "Master Checkout Russian"), detail: t("`Паке́т ну́жен?` ও `Ка́ртой и́ли нали́чными?` — প্রতি দোকানেই শুনবে।", "Answer confidently with `Ка́ртой` or `Нали́чными`.") },
      { title: t("খাবার ও `халя́ль` ভোকাব", "Food Safety Vocabulary"), detail: t("`Я не ем свини́ну`, `без алкого́ля`, `ку́рица`, `ры́ба`, `Счёт, пожа́луйста`।", "Always verify ingredients cleanly in cafes.") },
      { title: t("জরুরি নম্বর `112` ও `регистра́ция`", "Safety & Compliance"), detail: t("`миграцио́нная ка́рта`, `регистра́ция`, `У меня́ боли́т...`, `112`।", "Stay compliant and ready for medical needs.") },
    ],
    tradeoffColumns: ["পরিস্থিতি", "কী শুনবে", "তোমার রেডিমেড উত্তর"],
    tradeoffs: [
      { label: t("ইমিগ্রেশন", "Passport Control"), c: t("Цель визи́та?", "Purpose of visit?"), rust: t("সংক্ষিপ্ত ও পরিষ্কার বলো", "Be brief & clear"), csharp: t("Рабо́та / Учёба / Тури́зм.", "Work / Study / Tourism.") },
      { label: t("সুপারমার্কেট", "Checkout"), c: t("Ка́ртой и́ли нали́чными?", "Card or cash?"), rust: t("দ্রুত কথা বলে", "Spoken fast"), csharp: t("Ка́ртой, пожа́луйста.", "By card, please.") },
      { label: t("ক্যাফে / বিল", "Cafe"), c: t("Что бу́дете зака́зывать?", "What will you order?"), rust: t("স্লো বলতে বলো দরকার হলে", "Ask to slow down"), csharp: t("Мне ко́фе... Счёт, пожа́луйста!", "Coffee... Check please!") },
    ],
    quiz: [
      { id: "ru-08-q1", question: t("দোকানের ক্যাশিয়ার বলল: **`Ка́ртой и́ли нали́чными?`** — এর অর্থ কী?", "What does **`Ка́ртой и́ли нали́чными?`** mean at checkout?"), options: [t("ব্যাগ লাগবে কি?", "Do you need a bag?"), t("**কার্ডে দেবেন নাকি ক্যাশ টাকায়?**", "**By card or in cash?**"), t("রিসিট লাগবে কি?", "Do you want a receipt?"), t("দোকান বন্ধ হচ্ছে", "Shop is closing")], correctIndex: 1, explanation: t("`ка́ртой` (Instrumental) = কার্ড দিয়ে, `нали́чными` = ক্যাশ দিয়ে!", "`Ка́ртой` = card, `нали́чными` = cash.") },
      { id: "ru-08-q2", question: t("রেস্টুরেন্টে ওয়েটারকে জিজ্ঞেস করতে চাও 'এতে কি শূকরের মাংস আছে?' — কোন শব্দটি শূকরের মাংস?", "Which Russian word means 'pork' so you can check restaurant dishes?"), options: [t("`ку́рица` (মুরগি)", "`ку́рица`"), t("`ры́ба` (মাছ)", "`ры́ба`"), t("**`свини́на`** (`Здесь есть свини́на?`)", "**`свини́на`** (`Здесь есть свини́на?`)"), t("`сыр` (পনির)", "`сыр`")], correctIndex: 2, explanation: t("`свини́на` = পর্ক, `говя́дина` = গরু, `ку́рица` = মুরগি, `ры́ба` = মাছ।", "Know all 4 core protein words before dining out.") },
      { id: "ru-08-q3", question: t("মস্কো মেট্রোতে শুনলে **`Осторо́жно, две́ри закрыва́ются!`** — সাথে সাথে কী করবে?", "You hear **`Осторо́жно, две́ри закрыва́ются!`** in the Moscow Metro. What does it mean?"), options: [t("টিকিট চেক হচ্ছে", "Ticket inspection"), t("**সাবধান, দরজা বন্ধ হচ্ছে!** (দরজা থেকে সরে দাঁড়াও)", "**Caution, the doors are closing!**"), t("ট্রেন বাতিল হয়েছে", "Train cancelled"), t("ফ্রি ওয়াই-ফাই", "Free Wi-Fi")], correctIndex: 1, explanation: t("রাশিয়ান মেট্রোর দরজা খুব দ্রুত ও জোরে বন্ধ হয় — এই ঘোষণা শুনলেই সরে দাঁড়াবে!", "Moscow Metro doors close fast and firmly—step clear when you hear this!") },
      { id: "ru-08-q4", question: t("রাশিয়ায় জরুরি অবস্থায় (অ্যাম্বুলেন্স/পুলিশ/আগুন) মোবাইল থেকে কোন সর্বজনীন নম্বর ডায়াল করবে?", "Which universal emergency number works from any mobile phone across Russia?"), options: [t("`999`", "`999`"), t("**`112`** (সর্বজনীন ইমার্জেন্সি নম্বর)", "**`112`** (universal emergency number)"), t("`555`", "`555`"), t("`404`", "`404`")], correctIndex: 1, explanation: t("`112` সিম ছাড়াও কাজ করে; আলাদা অ্যাম্বুলেন্সের নম্বর `103`।", "`112` connects to emergency dispatch nationwide.") },
    ],
    furtherReading: [REF_RU_RT, REF_RU_EVERYONE],
    deepChapter: {
      primer: { title: t("ভ্রমণ ভোকাব প্রি-ফ্লাইট", "Travel Pre-Flight"), intro: t("৩টি জরুরি শব্দ:", "Three arrival words:"), terms: [{ term: "Миграцио́нная ка́рта", meaning: t("বিমানবন্দরে দেওয়া সাদা স্লিপ — রাশিয়া ছাড়া পর্যন্ত হারাবে না!", "Arrival slip issued at passport control; keep safe until exit.") }, { term: "Тро́йка (Troika)", meaning: t("মস্কো মেট্রো, বাস ও ট্রামের রিচার্জেবল স্মার্ট কার্ড।", "Moscow's rechargeable transit smart card.") }, { term: "Счёт (শ্‌চোত)", meaning: t("রেস্টুরেন্টের বিল (`Счёт, пожа́луйста!`)।", "Restaurant check/bill.") }] },
      naiveExample: { heading: t("ভুল: গুগল ট্রান্সলেটে ভাঙা `ты` ব্যবহার ও `счёт` না জানা", "Naive Mistake: Saying `Дай мне!` to Staff"), intro: t("`Дай мне ко́фе` ('আমাকে কফি দে!') বললে রুক্ষ শোনায়!", "Imperative `ты` sounds rude to service staff."), lang: "python", code: "ভুল: Дай мне меню́! ❌ (তুই আমাকে মেনু দে!)", output: "ওয়েটার বিরক্ত হবে!", whyItFailed: [t("বিনয়ী ফর্মুলা হলো **`Мо́жно ..., пожа́луйста?`** ('... পাওয়া যাবে কি, প্লিজ?') অথবা **`Бу́дьте добры́...`**!", "Use `Мо́жно ..., пожа́луйста?` for polite, effortless requests.")] },
      microSteps: [
        { stepTitle: t("১. `Мо́жно ..., пожа́луйста?`", "1. Polite Magic Phrase"), explain: t("যে কোনো কিছু চাইতে `Мо́жно + [জিনিস], пожа́луйста?` বলো।", "One polite opener covers cafes, counters, and offices."), lang: "python", code: "Мо́жно меню́ / счёт / стака́н воды́, пожа́луйста?", output: "একদম মার্জিত রাশিয়ান!", breakdown: [t("সব জায়গায় খাটে", "Universal politeness")] },
        { stepTitle: t("২. দিকনির্দেশনা (বাম/ডান/সোজা)", "2. Directions"), explain: t("`пря́мо` (সোজা), `нале́во` (বামে), `напра́во` (ডানে), `наза́д` (পেছনে), `ря́дом` (পাশেই)।", "Understand street directions instantly."), lang: "python", code: "пря́мо → нале́во → напра́во → здесь (এখানে)", output: "রাস্তা হারানোর ভয় নেই!", breakdown: [t("মেট্রো নেভিগেশন", "City navigation")] },
        { stepTitle: t("৩. ফার্মেসি ও ডাক্তার", "3. Clinic Phrases"), explain: t("`У меня́ боли́т ...` + অঙ্গের নাম (`голова́`, `го́рло` গলা, `зуб` দাঁত)।", "Explain symptoms clearly if unwell."), lang: "python", code: "У меня́ боли́т го́рло и температу́ра.", output: "ফার্মেসি/ক্লিনিকে নিরাপদ!", breakdown: [t("জরুরি সুরক্ষা", "Health safety")] },
      ],
      traps: [
        { title: t("ভুল ১: `магази́н` মানে 'ম্যাগাজিন' ভাবা!", "False Cognate: `магази́н` ≠ Magazine!"), severity: "compile-error", lang: "python", incorrectCode: "магази́н = ম্যাগাজিন ❌", errorOutput: "রাশিয়ানে `магази́н` মানে **দোকান (Shop)**, আর ম্যাগাজিন হলো **`журна́л`**!", correctCode: "магази́н = দোকান · журна́л = ম্যাগাজিন ✅", explanation: t("রাশিয়ানে এমন কিছু False Cognate আছে: `магази́н` (দোকান), `фами́лия` (পদবি/Last Name, পরিবার নয় — পরিবার হলো `семья́`!)।", "Watch false cognates: `магази́н` = shop, `фами́лия` = surname (`семья́` = family)!") },
        { title: t("ভুল ২: ফর্মে `фами́лия` দেখে পরিবারের সদস্য লেখা!", "`фами́лия` Means Surname, Not Family!"), severity: "crash", lang: "python", incorrectCode: "Фами́лия: 4 people ❌", errorOutput: "ব্যাংক/ইউনিভার্সিটি ফর্ম রিজেক্ট হবে!", correctCode: "Фами́лия = পদবি (Surname) · И́мя = প্রথম নাম · О́тчество = পিতার নাম (না থাকলে ফাঁকা) ✅", explanation: t("রাশিয়ান সব অফিশিয়াল ফর্মে `ФИО` = Фами́лия, И́мя, О́тчество থাকে!", "`ФИО` appears on every Russian bank, lease, and university form.") },
        { title: t("ভুল ৩: `Извини́те` ছাড়া প্রশ্ন শুরু করা", "Skipping `Извини́те`"), severity: "perf", lang: "python", incorrectCode: "Где метро́? (সরাসরি)", errorOutput: "একটু রূঢ় শোনাতে পারে।", correctCode: "Извини́те, подскажи́те, пожа́луйста, где метро́? (মাফ করবেন, একটু বলবেন মেট্রো কোথায়?) ✅", explanation: t("`Подскажи́те, пожа́луйста...` বললে রাশিয়ানরা আনন্দের সাথে তোমাকে পথ দেখিয়ে দেবে!", "`Подскажи́те, пожа́луйста` is the friendliest native street opener.") },
      ],
      advancedDive: { heading: t("ডিজিটাল রাশিয়া অ্যাপ ও শব্দকোষ", "Living in Modern Russia: Everyday Tech Words"), intro: t("বাস্তবে রাশিয়ায় যেসব অ্যাপ ও শব্দ রোজ চোখে পড়বে:", "Words you'll see daily on your phone in Russia:"), blocks: [{ title: t("Yandex, Metro & Delivery Vocab", "Essential Daily App Words"), body: t("`Я́ндекс Ка́рты` (ম্যাপ), `Я́ндекс Такси́` (ট্যাক্সি), `Доста́вка` (ডেলিভারি), `Опла́та по СБП / QR` (QR পেমেন্ট), `Перево́д` (ব্যাংক ট্রান্সফার), `Аре́нда` (ভাড়া), `Зало́г` (সিকিউরিটি ডিপোজিট)।", "Knowing `доставка`, `оплата`, `перевод`, and `залог` makes banking, taxis, and renting effortless.") }], checklist: [t("`ФИО` (`Фами́лия`, `И́мя`, `О́тчество`) ও `магази́н` জানো।", "Avoid false-cognate form mistakes."), t("এয়ারপোর্ট, মেট্রো, ক্যাফে ও ফার্মেসির মূল বাক্য বলতে পারো।", "Can handle all 4 arrival scenarios.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: ৩ মিনিটের রাশিয়া এয়ারপোর্ট-টু-হোটেল রোলপ্লে", "Mini Challenge: Airport-to-Hotel Script"), prompt: t("এয়ারপোর্ট ইমিগ্রেশন → সিম কার্ড কেনা → মেট্রো জিজ্ঞেস → ক্যাফেতে খাবার ও বিল — ৪ দৃশ্যের ছোট্ট স্ক্রিপ্ট লিখে জোরে অভিনয় করো।", "Write and act out a 4-scene arrival script from passport control to your first cafe meal."), hint: t("প্রতি দৃশ্যে `Здра́вствуйте` / `Пожа́луйста` / `Спаси́бо` ব্যবহার করো।", "Keep every scene polite with `Вы`."), lang: "python", sampleSolution: "1) Вот мой па́спорт. Цель — рабо́та. 2) Мне нужна́ сим-ка́рта с интерне́том. 3) Подскажи́те, где метро́? 4) Мо́жно ку́рицу и чай? Счёт, пожа́луйста!", variationTwists: [{ title: t("বাসা ভাড়া", "Add Flat Inquiry"), prompt: t("`Коммуна́льные услу́ги включены́?` যোগ করো।", "Practice apartment negotiation.") }, { title: t("ধীরে বলুন", "Clarification Drill"), prompt: t("`Я ещё учу́ ру́сский, говори́те ме́дленнее` অনুশীলন করো।", "Politely slow down fast speakers.") }] },
      nextBridge: { text: t("দৈনন্দিন জীবন জয়! এবার B1–B2 লেভেলে যাওয়ার ২টি সবচেয়ে বড় চাবিকাঠি: **অধ্যায় ৯ — Verb Aspect (চলমান বনাম সম্পন্ন) ও Verbs of Motion (`идти́/ходи́ть`, `е́хать/е́здить` + প্রিফিক্স)**!", "Next: Master the two secrets of intermediate/advanced Russian — Verb Aspect & Verbs of Motion!"), nextSlug: "russian-aspect-verbs-of-motion", nextTitle: t("৯. Aspect ও গতির ক্রিয়া", "9. Aspect & Verbs of Motion") },
    },
  },

  // =========================================================================
  // অধ্যায় ৯ (L6–L7): Verb Aspect ও Verbs of Motion (TORFL B1–B2)
  // =========================================================================
  {
    slug: "russian-aspect-verbs-of-motion",
    stageId: 12,
    order: 1209,
    codeMode: "russian-lang",
    title: t(
      "অধ্যায় ৯ (L6–L7): রাশিয়ানের ২ গোপন চাবিকাঠি — Verb Aspect (Imperfective vs Perfective) ও Verbs of Motion",
      "Chapter 9 (L6–L7): Verb Aspect (Imperfective vs Perfective) & Verbs of Motion",
    ),
    shortTitle: t("৯. Aspect ও গতির ক্রিয়া", "9. Aspect & Verbs of Motion"),
    summary: t(
      "একটি কাজ **চলছিল/রোজ করি** (`де́лать/чита́ть`) নাকি **একবারে শেষ করেছি** (`сде́лать/прочита́ть`) — এবং **পায়ে হেঁটে** (`идти́/ходи́ть`) বনাম **গাড়িতে** (`е́хать/е́здить`) + প্রিফিক্স দিয়ে ১০০+ ক্রিয়া বানানো!",
      "Cross from A2 to B1/B2 by mastering Russian's signature pair system: Imperfective (process/habit) vs Perfective (single finished result) and Unidirectional vs Multidirectional Verbs of Motion + prefixes.",
    ),
    readMinutes: 27,
    difficulty: "Advanced",
    prerequisites: ["russian-survival-airport-metro-life"],
    whyItMatters: t(
      "রাশিয়ায় বিশ্ববিদ্যালয় ভর্তি (TORFL B1) বা অফিসে প্রফেশনাল কাজের সবচেয়ে বড় পরীক্ষা হলো Aspect আর Verbs of Motion! 'আমি ১ ঘণ্টা রিপোর্ট লিখছিলাম' (`писа́л`) আর 'আমি রিপোর্টটা শেষ করে ফেলেছি' (`написа́л`) — এই পার্থক্যটাই তোমাকে প্রো রাশিয়ান স্পিকার বানাবে!",
      "Aspect and Verbs of Motion are the exact bridge from tourist survival (A2) to confident work and university fluency (B1–B2).",
    ),
    mentalModel: {
      heading: t("ভিডিও (Imperfective) বনাম ফিনিশড ফটো (Perfective) + পায়ে বনাম গাড়িতে", "Video Tape (Process) vs Snapshot (Result)"),
      paragraphs: [
        t("**১. Verb Aspect (প্রতিটি ক্রিয়ার ২ যমজ ভাই):**\n• **Imperfective (অসম্পূর্ণ — ভিডিও 🎥):** কাজ চলছিল, বারবার হয়, বা সময়কাল (`2 часа́`, `ка́ждый день`) — `чита́ть`, `де́лать`, `писа́ть`, `покупа́ть`।\n• **Perfective (সম্পূর্ণ — ফলাফল ✅):** কাজটা **একবারেই শেষ/ফলাফল অর্জিত** (`уже́` ইতিমধ্যে, `наконе́ц` অবশেষে) — `прочита́ть`, `сде́лать`, `написа́ть`, `купи́ть`! *(মজার কথা: Perfective-এর কোনো বর্তমান কাল নেই — এর রূপটাই হয় **সিম্পল ভবিষ্যৎ**! `Я сде́лаю` = আমি করে ফেলব!)*", "**Aspect Pairs:** Imperfective = ongoing process/habit (`де́лал` = was doing); Perfective = completed single result (`сде́лал` = got it done!). Conjugating a Perfective verb gives Simple Future (`Я сде́лаю` = I will get it done)."),
        t("**২. Verbs of Motion (পায়ে হাঁটা বনাম গাড়িতে যাওয়া):** ইংরেজিতে সবই 'go', কিন্তু রাশিয়ানে ২টি প্রশ্ন:\n• **পায়ে নাকি গাড়িতে?** পায়ে = **`идти́ / ходи́ть`** · গাড়ি/মেট্রো/ট্রেন = **`е́хать / е́здить`** · প্লেনে = **`лете́ть / лета́ть`**।\n• **একদিকে এখন যাচ্ছি (→) নাকি রোজ যাতায়াত/ঘোরাফেরা (⇄)?** এখন একদিকে = `Я иду́ в о́фис` / `Я е́ду в Москву́` · রোজ যাতায়াত = `Я ка́ждый день хожу́ в о́фис` / `Я ча́сто е́зжу в Москву́`!", "**Motion Matrix (2×2):** Foot (`идти́`/`ходи́ть`) vs Vehicle (`е́хать`/`ездить`), crossed with One-Way Right Now (`→`) vs Round-Trip / Habitual (`⇄`)."),
        t("**৩. প্রিফিক্স ম্যাজিক (১টা রুট → ১০টা নতুন ক্রিয়া!):** `при-` (পৌঁছানো), `у-` (চলে যাওয়া), `в-` (ভিতরে ঢোকা), `вы-` (বের হওয়া), `пере-` (পার হওয়া)! তাই `прие́хать` (গাড়িতে/প্লেনে আসা), `уе́хать` (চলে যাওয়া), `выйти` (মেট্রো থেকে নামা/বের হওয়া)!", "**Spatial Prefixes:** Add `при-` (arrive), `у-` (depart), `в-` (enter), `вы-` (exit), `пере-` (cross) to multiply your vocabulary effortlessly."),
      ],
      analogy: t("`Я писа́л код` মানে 'আমি কোড লিখছিলাম (হয়তো শেষ হয়নি)' 🎥; আর `Я написа́л код` মানে 'কোড লেখা সম্পন্ন ও ডান!' ✅ — সফটওয়্যার স্ট্যান্ডআপ মিটিংয়েও এই পার্থক্যটাই সবচেয়ে দরকারি!", "`писа́л` = 'I was working on it'; `написа́л` = 'Ticket closed, PR merged!'"),
    },
    predictPuzzle: {
      prompt: t("মস্কো থেকে প্লেনে বা ট্রেনে করে তোমার বন্ধু সেন্ট পিটার্সবার্গে যাচ্ছে — সে কি বলবে `Я иду́ в Петербу́рг` নাকি `Я е́ду в Петербу́рг`? আর যদি বলে 'আমি গতকাল বইটা পুরো পড়ে শেষ করেছি', তাহলে `чита́л` না `прочита́л`?", "Your friend travels from Moscow to St. Petersburg by train — `иду́` or `е́ду`? And for 'I finished reading the whole book yesterday' — `чита́л` or `прочита́л`?"),
      answer: t("১) **`Я е́ду в Петербу́рг`** (ট্রেন/গাড়িতে = `е́хать`! `иду́` বললে শোনাবে ৭০০ কিমি পায়ে হেঁটে যাচ্ছো!)\n২) **`Я прочита́л кни́гу`** (কাজটা পুরো শেষ = Perfective `прочита́ть`!)।", "1) **`Я е́ду`** (vehicle — never walk 700km with `иду́`!)  2) **`Я прочита́л`** (completed result = Perfective!)."),
    },
    visualizerId: "russian-cyrillic-cases",
    visualizerIntro: t("উচ্চারণ ল্যাবে `Я иду́ в метро́` (পায়ে হেঁটে মেট্রোতে) বনাম `Я е́ду в Москву́` (গাড়ি/ট্রেনে মস্কোতে) পার্থক্যটি শুনে নাও।", "Compare `Я иду́` (on foot) vs `Я е́ду` (by vehicle) directly in the 6-Case Lab."),
    codeExample: {
      title: t("টপ ১০ Aspect জোড়া, 2×2 Motion ম্যাট্রিক্স ও প্রিফিক্স ফর্মুলা", "Top 10 Aspect Pairs, 2×2 Motion Grid & Spatial Prefixes"),
      description: t("একটি টেবিলেই B1/B2-এর সবচেয়ে বড় ২টি ব্যাকরণ অধ্যায় পরিষ্কার করো।", "Clear structural grids just like the best English grammar books."),
      python: {
        code: `=== টপ ১০টি Imperfective (চলমান) ↔ Perfective (সম্পন্ন) জোড়া ===
1. де́лать   ↔ сде́лать     (করা)       → Я сде́лаю э́то за́втра! (আমি কাল এটা শেষ করব!)
2. писа́ть   ↔ написа́ть    (লেখা)      → Я уже́ написа́л письмо́. (চিঠি লেখা শেষ।)
3. чита́ть   ↔ прочита́ть   (পড়া)       → Я прочита́л всю кни́гу. (পুরো বই পড়েছি।)
4. покупа́ть ↔ купи́ть      (কেনা)      → Я купи́л биле́т! (টিকিট কিনে ফেলেছি!)
5. говори́ть ↔ сказа́ть     (বলা)       → Он сказа́л правду. (সে সত্যিটা বলেছে।)
6. бра́ть    ↔ взять       (নেওয়া)     → Я взял па́спорт. (পাসপোর্ট নিয়েছি।)
7. смотре́ть ↔ посмотре́ть  (দেখা)      → Мы посмотре́ли фильм. (সিনেমাটা দেখলাম।)
8. учи́ть    ↔ вы́учить     (মুখস্থ/শেখা)→ Я вы́учил алфави́т! (বর্ণমালা শিখে ফেলেছি!)
9. реша́ть   ↔ реши́ть      (সমাধান করা)→ Мы реши́ли зада́чу. (সমস্যা সমাধান হয়েছে।)
10. помога́ть ↔ помо́чь     (সাহায্য)   → Вы мо́жете мне помо́чь? (সাহায্য করবেন?)`,
        note: t("ক্লু ওয়ার্ড দেখে ১ সেকেন্ডে Aspect বেছে নাও: `ка́ждый день / ча́сто / до́лго / 2 часа́` = **Imperfective** · `уже́ / наконе́ц / вдруг / оди́н раз` = **Perfective**!", "Signal words make choice easy: `ка́ждый день` / `до́лго` → Imperfective; `уже́` / `вдруг` → Perfective!"),
        runCmd: "বানাও: 'আমি কাজটা শেষ করেছি' (Я сде́лал рабо́ту) · 'আমি কাল করে দেব' (Я сде́лаю за́втра)",
      },
      go: {
        code: `=== 2×2 Verbs of Motion ম্যাট্রিক্স ===
              একদিকে এখন (→)           রোজ / যাতায়াত (⇄)
পায়ে হাঁটা:   идти́ (я иду́, вы идёте)    ходи́ть (я хожу́, вы хо́дите)
গাড়ি/মেট্রো:  е́хать (я е́ду, вы е́дете)   е́здить (я е́зжу, вы е́здите)
প্লেনে ওড়া:   лете́ть (я лечу́)           лета́ть (я лета́ю)

বাস্তব তুলনা:
  Сейча́с я иду́ в магази́н.          = এখন আমি হেঁটে দোকানে যাচ্ছি। (→)
  Ка́ждый день я хожу́ в магази́н.    = প্রতিদিন আমি দোকানে যাই। (⇄)
  Сейча́с я е́ду на метро́ в центр.   = এখন আমি মেট্রোতে শহরকেন্দ্রে যাচ্ছি। (→)
  Вчера́ я ходи́л(а) в кино́.         = গতকাল আমি সিনেমায় গিয়ে ঘুরে এসেছি! (⇄)`,
        note: t("অতীতে কোথাও গিয়ে ঘুরে আসার জন্য রাশিয়ানরা বলে **`Вчера́ я ходи́л(а) / е́здил(а)`** (= গিয়েছিলাম ও ফিরে এসেছি — ইংরেজির 'I went to')!", "Past round-trips ('I went to the park yesterday') use multidirectional `ходи́л(а)` / `е́здил(а)`!"),
        runCmd: "পার্থক্য বলো: `Я иду́ на рабо́ту` vs `Я хожу́ на рабо́ту`",
      },
      typescript: {
        code: `=== প্রিফিক্স ফর্মুলা (৬টি ম্যাজিক প্রিফিক্স) ===
при- (পৌঁছানো):  прийти́ / прие́хать  → Когда́ ты прие́дешь в Москву́? (কবে মস্কো পৌঁছাবে?)
у-   (চলে যাওয়া): уйти́ / уе́хать     → По́езд уже́ ушёл. (ট্রেন ইতিমধ্যে ছেড়ে চলে গেছে।)
в-   (ঢোকা):     войти́ / въе́хать    → Мо́жно войти́? (ভিতরে আসতে পারি?)
вы-  (বের হওয়া): вы́йти / вы́ехать    → Вы выхо́дите на сле́дующей? (আপনি কি পরের স্টেশনে নামবেন?*)
пере-(পার হওয়া): перейти́ / перее́хать→ Я перее́хал в Росси́ю. (আমি রাশিয়ায় মুভ করেছি।)
по-  (রওনা হওয়া): пойти́ / пое́хать   → Пое́хали! (চলো যাওয়া যাক! — গ্যাগারিনের বিখ্যাত শব্দ!)

*মস্কো মেট্রোতে ভিড়ের মধ্যে প্রতিদিন এই বাক্যটা বলবে: "Вы выхо́дите на сле́дующей?"`,
        note: t("ভিড়ের মেট্রোতে দরজার সামনে দাঁড়ানো মানুষকে বলবে: **`Вы выхо́дите?`** (ভি্‌ ভি্‌খোদিতে? = আপনি কি নামবেন?) — না বললে সে সরে পথ দেবে!", "`Вы выхо́дите?` ('Are you getting off?') is the #1 unspoken rule of the Moscow Metro!"),
        runCmd: "মুখস্থ করো: `Мо́жно войти́?` (আসতে পারি?) · `Вы выхо́дите?` (আপনি কি নামবেন?)",
      },
    },
    keyTakeaways: [
      { title: t("Imperfective = প্রক্রিয়া, Perfective = ফলাফল", "Process vs Result"), detail: t("`писа́л` (লিখছিলাম) বনাম `написа́л` (লিখে শেষ করেছি)।", "Ask: do I care about duration/habit or completion?") },
      { title: t("Perfective-এর বর্তমান কাল নেই = Simple Future!", "No Present for Perfective"), detail: t("`Я бу́ду де́лать` (করতে থাকব) বনাম `Я сде́лаю` (করে শেষ করব)!", "Never put `бу́ду` in front of a Perfective verb!") },
      { title: t("পায়ে (`идти́/ходи́ть`) vs গাড়িতে (`е́хать/е́здить`)", "2×2 Motion Matrix"), detail: t("সাথে ৬টি প্রিফিক্স (`при-, у-, в-, вы-, пере-, по-`) জুড়ে শত শত বাক্য।", "Spatial prefixes follow crystal-clear logic.") },
    ],
    tradeoffColumns: ["অবস্থা", "Imperfective", "Perfective"],
    tradeoffs: [
      { label: t("অতীত (Past)", "Past"), c: t("চলছিল / অভ্যাস (`2 часа́`)", "Process / Habit"), rust: t("Я чита́л кни́гу 2 часа́.", "Я чита́л 2 часа́."), csharp: t("Я прочита́л кни́гу! (শেষ)", "Я прочита́л! (Done)") },
      { label: t("ভবিষ্যৎ (Future)", "Future"), c: t("`бу́ду` + Impf", "`бу́ду` + Impf"), rust: t("Я бу́ду де́лать прое́кт.", "Я бу́ду де́лать."), csharp: t("Я сде́лаю прое́кт! (`бу́ду` ছাড়া!)", "Я сде́лаю! (No `бу́ду`!)") },
      { label: t("আদেশ (Imperative)", "Imperative"), c: t("নিষেধ (`Не...`) ও আমন্ত্রণ", "Prohibition / General"), rust: t("Не говори́! / Входи́те!", "Не говори́!"), csharp: t("Скажи́ мне! / Сде́лай!", "একবার করার অনুরোধ") },
    ],
    quiz: [
      { id: "ru-09-q1", question: t("'আমি আগামীকাল কাজটা শেষ করে ফেলব' (`сде́лать` = Perfective) — কোনটি সঠিক?", "How do you say 'I will get it done tomorrow' using Perfective `сде́лать`?"), options: [t("`Я бу́ду сде́лать за́втра.`", "`Я бу́ду сде́лать за́втра.`"), t("**`Я сде́лаю э́то за́втра.`** (Perfective-এর আগে কখনো `бу́ду` বসে না!)", "**`Я сде́лаю э́то за́втра.`** (never combine `бу́ду` with Perfective!)"), t("`Я сде́лал за́втра.`", "`Я сде́лал за́втра.`"), t("`Я бу́ду сде́лаю за́втра.`", "`Я бу́ду сде́лаю за́втра.`")], correctIndex: 1, explanation: t("`бу́ду` শুধুই Imperfective-এর সাথে (`Я бу́ду де́лать`) বসে; Perfective সরাসরি ভবিষ্যৎ দেয় (`Я сде́лаю`)!", "Never say `бу́ду` + Perfective — that is the #1 B1 exam mistake.") },
      { id: "ru-09-q2", question: t("মস্কো থেকে ট্রেনে কাজানে যাচ্ছো — কোন বাক্যটি সঠিক?", "You are on a train heading from Moscow to Kazan right now. Which verb?"), options: [t("`Я иду́ в Каза́нь.` (পায়ে হেঁটে!)", "`Я иду́ в Каза́нь.`"), t("**`Я е́ду в Каза́нь.`** (গাড়ি/ট্রেন + এখন একদিকে)", "**`Я е́ду в Каза́нь.`** (vehicle, one-way now)"), t("`Я хожу́ в Каза́нь.`", "`Я хожу́ в Каза́нь.`"), t("`Я е́зжу в Каза́нь.` (রোজ যাতায়াত)", "`Я е́зжу в Каза́нь.`")], correctIndex: 1, explanation: t("গাড়ি/ট্রেনে এখন একদিকে = `е́хать` (`я е́ду`); নিয়মিত যাতায়াত = `е́здить` (`я е́зжу`)!", "Vehicle + single direction right now = `е́хать`.") },
      { id: "ru-09-q3", question: t("দরজায় নক করে 'আমি কি ভিতরে আসতে পারি?' বলার সঠিক প্রিফিক্স ক্রিয়া কোনটি?", "Which prefixed motion verb politely asks 'May I come in?'"), options: [t("`Мо́жно уйти́?` (চলে যাওয়া)", "`Мо́жно уйти́?`"), t("`Мо́жно вы́йти?` (বের হওয়া)", "`Мо́жно вы́йти?`"), t("**`Мо́жно войти́?`** (`в-` = ভিতরে ঢোকা)", "**`Мо́жно войти́?`** (`в-` = enter)"), t("`Мо́жно перейти́?` (পার হওয়া)", "`Мо́жно перейти́?`")], correctIndex: 2, explanation: t("`в-/во-` = ঢোকা (`войти́`), `вы-` = বের হওয়া (`вы́йти`), `при-` = পৌঁছানো (`прийти́`), `у-` = চলে যাওয়া (`уйти́`)।", "Memorize `в-` (in) vs `вы-` (out) and `при-` (arrive) vs `у-` (leave).") },
      { id: "ru-09-q4", question: t("নিষেধ করার সময় ('ভুল কোরো না!' / 'ওখানে যেও না!') সাধারণত কোন Aspect ব্যবহৃত হয়?", "When saying 'Don't do that!' (`Не ...!`), which aspect is normally used in Russian?"), options: [t("Perfective (`Не сде́лай!`)", "Perfective"), t("**Imperfective (`Не де́лай!`, `Не говори́!`)**", "**Imperfective (`Не де́лай!`, `Не говори́!`)**"), t("Past Tense", "Past Tense"), t("Dative", "Dative")], correctIndex: 1, explanation: t("নিষেধে (`не` + Imperative) সাধারণত Imperfective বসে; শুধু 'ভুলে কিছু করে ফেলো না' (সতর্কতা: `Не забу́дь!` ভুলে যেও না!) ক্ষেত্রে Perfective বসে।", "Negated imperatives take Imperfective (except accidental warnings like `Не забу́дь!` / `Не упади́!`).") },
    ],
    furtherReading: [REF_RU_GRAM, REF_RU_RT],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট শব্দকোষ", "Pre-Flight Terms"), intro: t("৩টি B1–B2 পরিভাষা:", "Three B1/B2 keys:"), terms: [{ term: "НСВ / СВ", meaning: t("রাশিয়ান ডিকশনারিতে `НСВ` = Imperfective, `СВ` = Perfective।", "Dictionary abbreviations: НСВ (Impf) / СВ (Perf).") }, { term: "Unidirectional (→)", meaning: t("এই মুহূর্তে একদিকে যাওয়া (`идти́`, `е́хать`)।", "Single trip in progress in one direction.") }, { term: "Multidirectional (⇄)", meaning: t("নিয়মিত যাতায়াত, ঘুরে আসা বা এদিক-সেদিক (`ходи́ть`, `е́здить`)।", "Habitual, round-trip, or aimless movement.") }] },
      naiveExample: { heading: t("ভুল: `Я бу́ду купи́ть` ও শহরের জন্য `иду́`", "Naive B1 Trap: `бу́ду` + Perfective"), intro: t("TORFL B1-এ সবচেয়ে কমন ২টি ভুল!", "Top two mistakes on Russian proficiency exams."), lang: "python", code: "ভুল: Я бу́ду купи́ть биле́т ❌  |  ভুল: Я иду́ в Москву́ (বাংলাদেশ থেকে!) ❌", output: "১মটি অসিদ্ধ ভবিষ্যৎ, ২য়টি বলছে তুমি হেঁটে মস্কো যাচ্ছো!", whyItFailed: [t("`купи́ть` Perfective তাই সরাসরি **`Я куплю́`**; আর প্লেনে যাওয়ায় **`Я лечу́ в Москву́`**!", "Use `Я куплю́` (no `бу́ду`) and `лечу́` (flying) or `е́ду` (riding).")] },
      microSteps: [
        { stepTitle: t("১. জোড়া ধরে শব্দ শেখা", "1. Learn Verbs in Pairs"), explain: t("আজ থেকে নতুন ক্রিয়া শিখলেই ২ ভাই একসাথে শিখবে (`де́лать / сде́лать`)।", "Always record НСВ + СВ together in flashcards."), lang: "python", code: "покупа́ть (কিনছিলাম) / купи́ть (কিনে ফেললাম)", output: "অর্ধেক দ্বিধা শেষ!", breakdown: [t("যমজ অভ্যাস", "Pair-first habit")] },
        { stepTitle: t("২. `идти́/ходи́ть` বনাম `е́хать/е́здить`", "2. Lock In the 2×2 Grid"), explain: t("পায়ে না গাড়িতে, আর একদিকে না যাতায়াত — ২ প্রশ্ন করো।", "Two yes/no questions pick the exact verb."), lang: "python", code: "পায়ে+এখন=иду́ · পায়ে+রোজ=хожу́ · গাড়ি+এখন=е́ду · গাড়ি+রোজ=е́зжу", output: "গতির ক্রিয়া পরিষ্কার!", breakdown: [t("জিরো কনফিউশন", "Clean decision tree")] },
        { stepTitle: t("৩. প্রিফিক্সে দক্ষতা", "3. Add Prefixes"), explain: t("`при-, у-, в-, вы-, пере-` দিয়ে মেট্রো ও ভ্রমণের কথা বলো।", "Multiply vocabulary with spatial prefixes."), lang: "python", code: "Я прие́хал в Москву́. Вы выхо́дите?", output: "নেটিভ-লেভেল মোশন!", breakdown: [t("B1/B2 রেডি", "Exam & street ready")] },
      ],
      traps: [
        { title: t("ভুল ১: `бу́ду` + Perfective", "Never Combine `бу́ду` With Perfective"), severity: "compile-error", lang: "python", incorrectCode: "Я бу́ду написа́ть тебе́ ❌", errorOutput: "ব্যাকরণে নিষিদ্ধ!", correctCode: "Я напишу́ тебе́! (আমি তোমাকে মেসেজ দেব!) ✅", explanation: t("Perfective-এর নিজস্ব রূপই ভবিষ্যৎ কাল!", "Conjugated Perfective already expresses future.") },
        { title: t("ভুল ২: `приходи́ть` (পৌঁছানো) vs `подходи́ть` (কাছে আসা)", "Confusing `при-` and `под-`"), severity: "perf", lang: "python", incorrectCode: "По́езд прихо́дит... (পৌঁছে গেছে) vs подхо́дит (কাছে আসছে)", errorOutput: "সূক্ষ্ম অর্থের পার্থক্য।", correctCode: "`при-` = গন্তব্যে পৌঁছানো · `под-` = কাছে এসে থামা (`По́езд подхо́дит к платфо́рме`) ✅", explanation: t("স্টেশনে ঘোষণা শুনলে `подхо́дит` (এগিয়ে আসছে) ও `прибыва́ет` (পৌঁছাচ্ছে) দুটোই চিনবে।", "Prefixes map precisely to spatial geometry.") },
        { title: t("ভুল ৩: সতর্কতা নিষেধে ভুল Aspect", "`Не забу́дь!` Exception"), severity: "compile-error", lang: "python", incorrectCode: "Не забыва́й свой па́спорт (সাধারণ উপদেশ) vs এখনই: Не забу́дь па́спорт!", errorOutput: "তাৎক্ষণিক সতর্কতায় Perfective `Не забу́дь!` অনেক স্বাভাবিক।", correctCode: "Не забу́дь па́спорт! (পাসপোর্ট ভুলে যেও না!) ✅", explanation: t("অনাকাঙ্ক্ষিত দুর্ঘটনা/ভুল থেকে সাবধান করতে `Не` + Perfective (`Не забу́дь`, `Не опозда́й` দেরি কোরো না)!", "Warnings against accidental slips use Perfective (`Не забу́дь!`, `Не опозда́й!`).") },
      ],
      advancedDive: { heading: t("B2 গোপন নিয়ম: Annulled Result (`открыва́л` vs `откры́л`)", "B2 Nuance: Annulled Result"), intro: t("নেটিভদের মতো সূক্ষ্ম ভাব বোঝার চাবিকাঠি:", "What separates B2 from A2:"), blocks: [{ title: t("জানালা খোলা হয়েছিল, এখন বন্ধ!", "Result Still Active vs Undone"), body: t("কেউ জিজ্ঞেস করল 'ঘরটা এত ঠান্ডা কেন? তুমি কি জানালা খুলেছিলে?' — যদি জানালাটা **এখনো খোলা থাকে**, উত্তর **`Да, я откры́л окно́`** (Perfective = ফলাফল এখনো বিদ্যমান)। আর যদি খুলে **আবার বন্ধ করে দিয়ে থাকো**, উত্তর **`Да, я открыва́л окно́`** (Imperfective = ফলাফল বাতিল হয়েছে)!", "Russian uses Imperfective past (`открыва́л`) when a past action's result was later reversed!") }], checklist: [t("কখনোই `бу́ду` + Perfective ব্যবহার করবে না।", "Zero `бу́ду` + Perfective errors."), t("2×2 Motion ম্যাট্রিক্স ও `Вы выхо́дите?` জানো।", "Motion matrix & prefixes mastered.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: স্ট্যান্ডআপ ও ভ্রমণ স্টোরি", "Mini Challenge: Work & Commute Story"), prompt: t("গতকাল অফিসে কীভাবে গেলে (`е́здил`/`ходи́л`), ২ ঘণ্টা কী করছিলে (Impf), কী শেষ করলে (Perf), আর কাল কী শেষ করবে (Perf Future) — ৪টি বাক্য লেখো।", "Write a 4-sentence work-day update contrasting Imperfective duration, Perfective result, round-trip motion, and Perfective future."), hint: t("`Вчера́ я е́здил в о́фис. Я до́лго писа́л код, и наконе́ц реши́л зада́чу. За́втра я сде́лаю...`", "Include one Imperfective past, one Perfective past, and one Perfective future."), lang: "python", sampleSolution: "Вчера́ я е́здил в о́фис. Я два часа́ писа́л код и наконе́ц реши́л баг. За́втра я сде́лаю рели́з.", variationTwists: [{ title: t("মেট্রো প্রিফিক্স", "Add Prefixes"), prompt: t("`вы́шел из метро́` ও `пришёл в о́фис` যোগ করো।", "Chain two spatial prefixes.") }, { title: t("সতর্কতা", "Add Warning"), prompt: t("`Не забу́дь заря́дку!` (চার্জার ভুলে যেও না!) বলো।", "Practice warning imperative.") }] },
      nextBridge: { text: t("চূড়ান্ত অধ্যায়! **অধ্যায় ১০ (Pro B2 → C1/C2): জটিল বাক্য, `что́бы`/`е́сли бы`, Participles, বাগধারা ও তোমার ৯০-দিনের প্রো ফ্লুয়েন্সি রোডম্যাপ**!", "Final Chapter: Complex sentences, subjunctive `бы`, participles, idioms, and your Pro B2–C2 roadmap!"), nextSlug: "russian-pro-fluency-participles-registers", nextTitle: t("১০. প্রো লেভেল (B2–C2)", "10. Pro Fluency (B2–C2)") },
    },
  },

  // =========================================================================
  // অধ্যায় ১০ (L8–L9+): প্রো লেভেল (B2 → C1/C2) — জটিল বাক্য, Participles ও রোডম্যাপ
  // =========================================================================
  {
    slug: "russian-pro-fluency-participles-registers",
    stageId: 12,
    order: 1210,
    codeMode: "russian-lang",
    title: t(
      "অধ্যায় ১০ (L8–L9+): প্রো রাশিয়ান (B2 → C1/C2) — জটিল বাক্য, `что́бы`/`е́сли бы`, Participles ও প্রফেশনাল সাবলীলতা",
      "Chapter 10 (L8–L9+): Pro Russian (B2–C2) — Complex Clauses, Subjunctive, Participles & Fluency",
    ),
    shortTitle: t("১০. প্রো লেভেল (B2–C2)", "10. Pro Fluency (B2–C2)"),
    summary: t(
      "সাধারণ কথা বলার স্তর পেরিয়ে রাশিয়ান অফিস, বিশ্ববিদ্যালয়, সংবাদপত্র ও সাহিত্যে প্রো হওয়ার সম্পূর্ণ টুলকিট: `кото́рый`, `что́бы`, `е́сли бы`, Participles/Дееприча́стия, বাগধারা ও ১৮০-দিনের প্র্যাকটিস সিস্টেম!",
      "Go from conversational to professional fluency (B2–C2): connect ideas with `кото́рый`, `что́бы`, and `е́сли бы`, read news/contracts with Participles & Verbal Adverbs, master registers, and follow a 180-day fluency system.",
    ),
    readMinutes: 28,
    difficulty: "Advanced",
    prerequisites: ["russian-aspect-verbs-of-motion"],
    whyItMatters: t(
      "একবার রাশিয়ায় টিকে যাওয়ার পর আসল লক্ষ্য হলো মিটিংয়ে নিজের মতামত যুক্তি দিয়ে বলা, অফিশিয়াল ইমেইল/চুক্তিপত্র পড়া, আর নেটিভদের হাস্যরস ও বাগধারা বোঝা — এই অধ্যায়টাই তোমাকে সেই প্রো-লেভেলের চাবি দেবে!",
      "This chapter bridges conversational comfort to workplace presentations, academic reading, contracts, and native Russian media.",
    ),
    mentalModel: {
      heading: t("৪টি প্রো বিল্ডিং ব্লক (কানেক্টর · কন্ডিশনাল · Participles · রেজিস্টার)", "The 4 Pro Fluency Pillars"),
      paragraphs: [
        t("**১. কমপ্লেক্স কানেক্টর (`что`, `что́бы`, `потому́ что`, `хотя́`, `кото́рый`):** দুটি ছোট বাক্য জুড়ে পরিণত ও স্মার্ট যুক্তি বানাও! বিশেষ নিয়ম: `что́бы` ('যাতে')-এর পর যদি দুজন **ভিন্ন** ব্যক্তি থাকে, তাহলে ক্রিয়াটা সবসময় **অতীত কালে** বসে (`Я хочу́, что́бы ты прие́хал` = আমি চাই তুমি আসো)!", "**Complex Clauses:** Master `потому́ что` (because), `хотя́` (although), `кото́рый` (which/who), and the golden `что́бы + Past` rule when subjects differ!"),
        t("**২. কল্পনা ও বিনয়ী অনুরোধ (`е́сли бы` + Past):** `Е́сли бы у меня́ бы́ло вре́мя, я бы пошёл...` (যদি আমার সময় থাকত, তবে যেতাম...) এবং দারুণ বিনয়ী বাক্য: **`Я бы хоте́л...`** ('আমি একটু চাইতাম...' — ক্যাফে বা অফিসে অতি মার্জিত)!", "**Subjunctive `бы`:** Pair `бы` + Past Tense for hypotheticals (`Е́сли бы...`) and ultra-polite wishes (`Я бы хоте́л спроси́ть...`)."),
        t("**৩. Participles (Прича́стие) ও Verbal Adverbs (Дееприча́стие):** সংবাদপত্র, চুক্তিপত্র আর বইয়ে এরা ভর্তি থাকে! `-ущий/-ящий` = 'যে করছে' (`чита́ющий` = পাঠরত), `-нный/-тый` = 'যা করা হয়েছে' (`напи́санный` = লিখিত), আর `-я / -в` = 'করতে করতে / করার পর' (`чита́я` = পড়তে পড়তে, `прочита́в` = পড়ার পর)!", "**Literary & Business Syntax:** Recognize `-щий` (active), `-нный` (passive), and `-я/-в` (`дееприча́стие` = while/after doing) to read news and contracts effortlessly."),
      ],
      analogy: t("আগের ৯টি অধ্যায় ছিল বাড়ির ইট, সিমেন্ট ও দেয়াল; অধ্যায় ১০ হলো আর্কিটেকচারাল ফিনিশিং — যা তোমার রাশিয়ানকে মার্জিত, দ্রুত ও প্রফেশনাল করে তুলবে!", "Chapters 1–9 built the house; Chapter 10 adds rhetorical elegance, workplace polish, and native reading speed."),
    },
    predictPuzzle: {
      prompt: t("তুমি বসকে বলবে: **'আমি চাই তুমি/আপনি প্রোজেক্টটি দেখুন'** (`Я хочу́, что́бы вы ... прое́кт`, ক্রিয়া `посмотре́ть`)। কিন্তু শূন্যস্থানে `посмо́трите` নয় — কোন কাল বসবে?", "Fill the blank: 'I want you to look at the project' → `Я хочу́, что́бы вы ___ прое́кт.` Why is future `посмо́трите` wrong here?"),
      answer: t("**`посмотре́ли`** (অতীত কাল!)! কারণ `Я` (আমি) এবং `вы` (আপনি) দুটি **ভিন্ন কর্তা** — রাশিয়ানে `что́бы`-এর পরে ভিন্ন কর্তা এলেই ক্রিয়া সবসময় **অতীত কালে** (`-л/-ла/-ли`) যায়!", "**`посмотре́ли`** (Past Tense)! Whenever `что́бы` connects two different subjects (`Я` → `вы`), Russian strictly requires the past-tense subjunctive form!"),
    },
    visualizerId: "russian-cyrillic-cases",
    visualizerIntro: t("যেকোনো সময় ভুলে গেলে এই ল্যাবে ফিরে এসে ৩৩ অক্ষর ও ৬ কারকের উচ্চারণ ঝালিয়ে নিতে পারবে।", "Return to this interactive Cyrillic & 6-Case Lab anytime as your quick pocket reference."),
    codeExample: {
      title: t("প্রো কানেক্টর, `что́бы`/`е́сли бы`, Participles ও বিজনেস ইমেইল", "Pro Connectors, Subjunctive, Participles & Workplace Russian"),
      description: t("মিটিং, ইমেইল, ইন্টারভিউ ও সংবাদ পড়ার জন্য আসল B2–C1 কাঠামো।", "Real professional templates with Bengali explanations."),
      python: {
        code: `=== ১. যুক্তি ও জটিল বাক্য (B1–B2 কানেক্টর) ===
потому́ что (কারণ):     Я учу́ ру́сский, потому́ что переезжа́ю в Росси́ю.
поэ́тому (তাই):         Я рабо́таю в IT, поэ́тому зна́ю англи́йский.
хотя́ (যদিও):           Хотя́ грамма́тика сло́жная, она́ о́чень логи́чная.
кото́рый (যেটি/যিনি):   Э́то кни́га, кото́рую я чита́ю. (লিঙ্গ=কবিতা/বই, কেস=বাক্যের ভূমিকা!)
что́бы (যাতে):
  একই কর্তা (+Inf):     Я прие́хал в Москву́, что́бы рабо́тать. (কাজ করতে এসেছি।)
  ভিন্ন কর্তা (+Past!): Я хочу́, что́бы вы посмотре́ли э́тот отчёт. (চাই আপনি রিপোর্টটি দেখুন।)

=== ২. কল্পনা ও বিনয়ী অনুরোধ ('бы' + Past) ===
Я бы хоте́л уточни́ть оди́н вопро́с. (আমি একটি প্রশ্ন একটু নিশ্চিত করতে চাইতাম।)
Е́сли бы я знал зара́нее, я бы позвони́л. (আগে জানলে আমি ফোন করতাম।)`,
        note: t("অফিস ও ইন্টারভিউতে **`Я бы хоте́л / хоте́ла...`** ('আমি চাইতাম...') ব্যবহার করলে তোমার রাশিয়ান শুনেই সবাই মুগ্ধ হবে!", "`Я бы хоте́л(а)...` instantly elevates your tone in meetings, emails, and interviews."),
        runCmd: "নিজে বানাও: 'আমি রাশিয়ান শিখছি যাতে রাশিয়ায় কাজ করতে পারি' (Я учу́ ру́сский, что́бы...)",
      },
      go: {
        code: `=== ৩. Participles ও Дееприча́стия (বই ও নিউজ পড়ার চাবিকাঠি!) ===
Active Participle (-щий = যে করছে):
  челове́к, чита́ющий кни́гу  = বই পাঠরত ব্যক্তি (= кото́рый чита́ет)

Passive Participle (-нный/-тый = যা করা হয়েছে):
  догово́р, подпи́санный вчера́ = গতকাল স্বাক্ষরিত চুক্তিপত্র
  зада́ча решена́ (Short Passive) = সমস্যাটি সমাধান করা হয়েছে!

Verbal Adverb / Дееприча́стие (-я = করতে করতে · -в = করার পর):
  Рабо́тая в Москве́, я вы́учил ру́сский.  = মস্কোতে কাজ করতে করতে আমি রাশিয়ান শিখেছি।
  Прочита́в письмо́, он отве́тил.         = চিঠিটি পড়ার পর সে উত্তর দিল।`,
        note: t("কথা বলার সময় `кото́рый` দিয়ে বললেই চলে, কিন্তু অফিশিয়াল চিঠি, সংবাদ বা চুক্তি পড়তে `-щий`, `-нный`, `-я/-в` চেনা থাকলেই ১০০% অর্থ বুঝবে!", "In speech use `кото́рый`; recognizing `-щий/-нный/-я/-в` lets you read Russian news and contracts smoothly."),
        runCmd: "অর্থ বের করো: `зада́ча вы́полнена` (কাজটি সম্পন্ন হয়েছে) · `живя́ в Росси́и` (রাশিয়ায় থাকতে থাকতে)",
      },
      typescript: {
        code: `=== ৪. প্রফেশনাল ইমেইল ও জনপ্রিয় বাগধারা (C1 রেজিস্টার) ===
অফিস ইমেইল টেমপ্লেট:
  До́брый день, [ইম্যা/নাম]! (শুভ দিন!)
  Благодарю́ за бы́стрый отве́т. (দ্রুত উত্তরের জন্য ধন্যবাদ।)
  Во вложе́нии направля́ю отчёт. (সংযুক্তিতে রিপোর্ট পাঠাচ্ছি।)
  С уваже́нием, [তোমার নাম] (শ্রদ্ধান্তে / Best regards,)

৫টি দারুণ নেটিভ বাগধারা ও এক্সপ্রেশন:
  1. Ни пу́ха ни пера́! → শুভকামনা! (উত্তর বলতে হয়: К чёрту!)
  2. Дело в том, что... → আসল ব্যাপার হলো...
  3. По кра́йней ме́ре   → অন্ততপক্ষে (At least)
  4. Без пробле́м! / Договори́лись! → কোনো সমস্যা নেই! / ডান (Agreed)!
  5. Не за что!        → ধন্যবাদের কিছু নেই (Don't mention it)!`,
        note: t("রাশিয়ান অফিসে `Здра́вствуйте` বা **`До́брый день`**, আর শেষে **`С уваже́нием`** হলো গোল্ড স্ট্যান্ডার্ড!", "`До́брый день` + `С уваже́нием` is the universal Russian workplace email format."),
        runCmd: "ইমেইল ড্রাফট: ৩ লাইনে কলিগকে রাশিয়ানে একটি ফলো-আপ মেইল লেখো!",
      },
    },
    keyTakeaways: [
      { title: t("`что́бы` (একই কর্তা = Inf, ভিন্ন কর্তা = Past!)", "Golden `что́бы` Rule"), detail: t("`Я прие́хал, что́бы рабо́тать` বনাম `Я хочу́, что́бы ты пришёл`।", "The single most tested B1–B2 syntax rule.") },
      { title: t("`Я бы хоте́л(а)...` = প্রো ভদ্রতা", "Polite Subjunctive `бы`"), detail: t("কল্পনা (`Е́сли бы`) ও মার্জিত অনুরোধ দুটোতেই `бы + Past`।", "Polishes meetings, dining, and negotiations.") },
      { title: t("`-щий / -нный / -я / -в` = নিউজ ও চুক্তি পড়া", "Decode Literary & Business Forms"), detail: t("এগুলো চিনলে সংবাদ, ডকুমেন্টেশন ও সাহিত্য পড়া সহজ হয়ে যায়।", "Unlocks native written Russian.") },
    ],
    tradeoffColumns: ["রেজিস্টার / টপিক", "দৈনন্দিন কথ্য (Spoken)", "অফিশিয়াল / প্রো (B2–C1)"],
    tradeoffs: [
      { label: t("সম্ভাষণ ও বিদায়", "Greeting / Sign-off"), c: t("Приве́т! / Пока́!", "Приве́т! / Пока́!"), rust: t("বন্ধু ও সমবয়সী", "Friends only"), csharp: t("До́брый день! / С уваже́нием,", "Workplace & email") },
      { label: t("বিশেষণ ক্লজ", "Relative Clauses"), c: t("челове́к, кото́рый рабо́тает", "Using `кото́рый`"), rust: t("সবচেয়ে সহজ বলার জন্য", "Best in speech"), csharp: t("рабо́тающий челове́к", "News & formal prose") },
      { label: t("সম্মতি / অনুরোধ", "Agreement"), c: t("Хорошо́! / Ла́дно!", "Okay / Sure"), rust: t("ক্যাজুয়াল", "Casual"), csharp: t("Договори́лись! / Я бы хоте́л...", "Professional") },
    ],
    quiz: [
      { id: "ru-10-q1", question: t("'আমি চাই আপনি রিপোর্টটি পড়ুন' — `Я хочу́, что́бы вы ___ отчёт.` কোনটি সঠিক?", "Complete: `Я хочу́, что́бы вы ___ отчёт.` (`прочита́ть` = to read)"), options: [t("`прочита́ете`", "`прочита́ете`"), t("`прочита́ть`", "`прочита́ть`"), t("**`прочита́ли`** (`что́бы` + ভিন্ন কর্তা = সবসময় অতীত কাল!)", "**`прочита́ли`** (different subjects after `что́бы` require Past Tense)"), t("`чита́ете`", "`чита́ете`")], correctIndex: 2, explanation: t("`Я` এবং `вы` ভিন্ন কর্তা হওয়ায় `что́бы`-র পরে অতীত কাল `прочита́ли` বসবে।", "Different subjects after `что́бы` always trigger Past Tense.") },
      { id: "ru-10-q2", question: t("`кото́рый` (যেটি/যিনি) ব্যবহারে লিঙ্গ আর কারক (Case) কীভাবে ঠিক হয়: `Э́то кни́га, ___ я купи́л вчера́`?", "Fill the blank: `Э́то кни́га, ___ я купи́л вчера́.` ('This is the book which I bought yesterday')"), options: [t("`кото́рый`", "`кото́рый`"), t("**`кото́рую`** (`кни́га` স্ত্রীলিঙ্গ + `купи́л`-এর কর্ম = Accusative স্ত্রী!)", "**`кото́рую`** (feminine from `кни́га` + Accusative from `купи́л`)"), t("`кото́рой`", "`кото́рой`"), t("`кото́ром`", "`кото́ром`")], correctIndex: 1, explanation: t("`кото́рый`-এর **লিঙ্গ ও বচন** আসে আগের শব্দ (`кни́га`) থেকে, আর **কারক** আসে দ্বিতীয় বাক্যে তার কাজ (`купи́л что?` = Accusative) থেকে!", "Gender/number from the antecedent; case from its role inside the relative clause.") },
      { id: "ru-10-q3", question: t("রাশিয়ান অফিসে একটি প্রফেশনাল ইমেইল শেষ করার সবচেয়ে সঠিক রূপ কোনটি?", "What is the standard Russian closing for a professional work email?"), options: [t("`Пока́!` (বাই!)", "`Пока́!`"), t("**`С уваже́нием, [নাম]`** (শ্রদ্ধান্তে / Best regards)", "**`С уваже́нием, [Name]`**"), t("`Приве́т!`", "`Приве́т!`"), t("`Ничего́`", "`Ничего́`")], correctIndex: 1, explanation: t("`До́брый день` দিয়ে শুরু ও `С уваже́нием` দিয়ে শেষ — রাশিয়ান বিজনেস ইমেইলের আদর্শ নিয়ম।", "`С уваже́нием` equals 'Best regards / Sincerely'.") },
      { id: "ru-10-q4", question: t("**`Прочита́в догово́р, я подписа́л его́.`** — এখানে `Прочита́в` (Дееприча́стие)-এর অর্থ কী?", "What does **`Прочита́в догово́р, я подписа́л его́`** mean?"), options: [t("চুক্তি না পড়েই সই করেছি", "Signed without reading"), t("**চুক্তিটি পড়ার পর আমি তাতে সই করেছি** (আগে ১ম কাজ শেষ করে ২য় কাজ)", "**Having read the contract, I signed it**"), t("চুক্তিটি কাল পড়ব", "Will read tomorrow"), t("চুক্তি হারিয়ে গেছে", "Lost the contract")], correctIndex: 1, explanation: t("Perfective `-в` (`прочита́в`, `сде́лав`) মানে 'কাজটি করার পর'; আর Imperfective `-я` (`чита́я`, `рабо́тая`) মানে 'করতে করতে'!", "Perfective `-в` = 'after doing'; Imperfective `-я` = 'while doing'.") },
    ],
    furtherReading: [REF_RU_GRAM, REF_RU_RT],
    deepChapter: {
      primer: { title: t("প্রো স্তরের ৩টি টুল", "Pro Level Terms"), intro: t("B2–C2 স্তরের মূল শব্দ:", "Three B2–C2 grammar concepts:"), terms: [{ term: "Сослага́тельное (`бы`)", meaning: t("কল্পনা, শর্ত ও অতি বিনয়ী ইচ্ছা (`Я бы хоте́л...`)।", "Subjunctive/conditional mood with `бы`.") }, { term: "Прича́стие (Participle)", meaning: t("ক্রিয়া থেকে তৈরি বিশেষণ (`напи́санный` = লিখিত)।", "Verbal adjective common in news and contracts.") }, { term: "Дееприча́стие", meaning: t("ক্রিয়া থেকে তৈরি ক্রিয়া-বিশেষণ (`рабо́тая` = কাজ করতে করতে)।", "Verbal adverb linking simultaneous or prior actions.") }] },
      naiveExample: { heading: t("ভুল: `Дееприча́стие`-তে দুই ভিন্ন কর্তা রাখা!", "Classic Russian Style Bug (Chekhov's Joke!)"), intro: t("`Подъезжа́я к ста́нции, с меня́ слете́ла шля́па` = স্টেশনে ঢুকতে ঢুকতে আমার টুপি উড়ে গেল (যেন টুপিটাই ট্রেন চালাচ্ছিল!)", "Dangling verbal adverbs require the exact same subject in both halves."), lang: "python", code: "ভুল: Читая́ кни́гу, мне ста́ло ску́чно ❌ (২য় অংশে `я` কর্তা নেই!)", output: "রাশিয়ান রচনা/পরীক্ষায় স্টাইল এরর!", whyItFailed: [t("`Дееприча́стие`-র কাজটি মূল বাক্যের কর্তাকেই (`Я`) করতে হবে!", "Both clauses MUST share the same grammatical subject.")] },
      microSteps: [
        { stepTitle: t("১. দিন ১–৩০ (A0 → A1)", "1. Days 1–30 (A0 → A1)"), explain: t("৩৩ অক্ষর, `Аканье`, লিঙ্গ, প্রথম ৩০০ শব্দ ও অধ্যায় ১–৫। প্রতিদিন ২০ মি. অডিও শ্যাডোয়িং!", "Lock in Cyrillic, 300 words, and Chapters 1–5."), lang: "python", code: "দৈনিক রুটিন: ১০ মি. নতুন পাঠ + ৫ মি. ফ্ল্যাশকার্ড + ৫ মি. জোরে বলা", output: "রাস্তাঘাট ও দোকান স্বাধীন!", breakdown: [t("সাইনবোর্ড ও বেসিক কথা", "Independent arrival")] },
        { stepTitle: t("২. দিন ৩১–৯০ (A2 → B1)", "2. Days 31–90 (A2 → B1)"), explain: t("৬টি কারক, অধ্যায় ৮ সারভাইভাল ও অধ্যায় ৯ (Aspect + Motion)। ১,৫০০ কোর শব্দ + রাশিয়ান পডকাস্ট/সাবটাইটেল!", "Automate 6 cases, aspect, motion, and 1,500 words."), lang: "python", code: "দৈনিক রুটিন: ১টি সংলাপ শ্যাডো + ৫টি কেস বাক্য নিজে লেখা", output: "কনফিডেন্ট দৈনন্দিন ও অফিস কথা!", breakdown: [t("TORFL B1 রেডি", "University/work fluency")] },
        { stepTitle: t("৩. দিন ৯১–১৮০+ (B2 → C1/C2)", "3. Days 91–180+ (B2 → C1/C2)"), explain: t("রাশিয়ান টেক/নিউজ আর্টিকেল, Participles, মিটিংয়ে অংশগ্রহণ ও নেটিভদের সাথে নিয়মিত গল্প।", "Immerse in real Russian media, work meetings & idioms."), lang: "python", code: "লক্ষ্য: ৩,৫০০–৫,০০০ শব্দ + প্রতিদিন ১৫ মি. নেটিভ কনটেন্ট", output: "প্রো-লেভেল রাশিয়ান সাবলীলতা!", breakdown: [t("দীর্ঘমেয়াদী প্রো স্তর", "Pro mastery")] },
      ],
      traps: [
        { title: t("ভুল ১: ইংরেজির মতো শুধু `Я хочу́` বলা", "Sounding Blunt Without `Я бы хоте́л`"), severity: "perf", lang: "python", incorrectCode: "মিটিংয়ে: Я хочу́ сказа́ть... (একটু কড়া)", errorOutput: "ফরমাল পরিবেশে আরও মার্জিত রূপ আছে।", correctCode: "Я бы хоте́л(а) доба́вить, что... (আমি একটু যোগ করতে চাইতাম যে...) ✅", explanation: t("প্রফেশনাল পরিবেশে `бы` কথার ধার নরম করে।", "Use `бы` to soften requests and suggestions professionally.") },
        { title: t("ভুল ২: `кото́рый`-এ সবসময় Nominative রাখা", "Forgetting to Decline `кото́рый`"), severity: "compile-error", lang: "python", incorrectCode: "Го́род, кото́рый я живу́ ❌", errorOutput: "'যেই শহরে থাকি' — প্রিপজিশন `в` ও Prepositional কেস বাদ পড়েছে!", correctCode: "Го́род, в кото́ром я живу́! (যেই শহরে আমি থাকি!) ✅", explanation: t("রাশিয়ানে প্রিপজিশন (`в`, `с`, `о`) সবসময় `кото́рый`-এর ঠিক আগে বসে (`друг, с кото́рым я рабо́таю`)!", "Place the preposition directly before declined `кото́рый`.") },
        { title: t("ভুল ৩: শুধু পড়া, মুখে না বলা!", "Passive Reading Without Speaking Out Loud"), severity: "perf", lang: "python", incorrectCode: "মনে মনে গ্রামার পড়ে যাওয়া (০ মিনিট জোরে বলা)", errorOutput: "রাশিয়ায় গিয়ে মুখ খুলতে গেলে কথা আটকে যায়!", correctCode: "রোজ ৫ মিনিট জোরে জোরে শ্যাডোয়িং + নিজে ৫টি বাক্য বানানো ✅", explanation: t("ভাষা শেখা সাঁতারের মতো — অডিও শুনে সাথে সাথে মুখে উচ্চারণ করলেই মস্তিষ্কে অটোমেটিক বসে যায়!", "Daily 5-minute shadowing wires pronunciation and case endings into muscle memory.") },
      ],
      advancedDive: { heading: t("TORFL (ТРКИ) সার্টিফিকেশন গাইড", "TORFL (ТРКИ) Exam Milestones"), intro: t("যদি রাশিয়ায় বিশ্ববিদ্যালয় বা কাজের জন্য অফিশিয়াল সার্টিফিকেট চাও:", "Official international Russian exam levels:"), blocks: [{ title: t("A1 → C2 শব্দভাণ্ডার লক্ষ্য", "Vocabulary Targets by Level"), body: t("**ТЭУ (A1):** ~780 শব্দ · **ТБУ (A2):** ~1,300 শব্দ · **ТРКИ-1 (B1 — ইউনিভার্সিটি ভর্তি):** ~2,300 শব্দ · **ТРКИ-2 (B2 — প্রফেশনাল কাজ):** ~10,000 শব্দ (সক্রিয় ও নিষ্ক্রিয় মিলিয়ে) · **ТРКИ-3/4 (C1–C2):** নেটিভ-গ্রেড সাবলীলতা।", "Each TORFL tier maps cleanly to measurable word counts, grammar mastery, and speaking drills.") }], checklist: [t("`что́бы`, `е́сли бы` ও `кото́рый` দিয়ে জটিল বাক্য বানাতে পারো।", "Can build complex clauses accurately."), t("৩০–৯০–১৮০ দিনের দৈনিক স্পিকিং রুটিন শুরু করেছ।", "Started daily active shadowing routine.")] },
      practicePrompt: { title: t("ক্যাপস্টোন চ্যালেঞ্জ: প্রো রাশিয়ান কাভার লেটার ও পরিচয়", "Capstone Challenge: Pro Work Intro & Email"), prompt: t("রাশিয়ান কোম্পানিতে যোগদানের প্রথম দিনে টিমকে পাঠানোর জন্য ১টি প্রফেশনাল ইমেইল (`До́брый день` → `потому́ что` → `что́бы` → `Я бы хоте́л` → `С уваже́нием`) লেখো!", "Write a 5-sentence Russian workplace intro email incorporating `До́брый день`, `потому́ что`, `что́бы`, `Я бы хоте́л(а)`, and `С уваже́нием`."), hint: t("শেষের `С уваже́нием` আর কমা ভুলো না!", "Keep tone warm, polite (`Вы`), and concise."), lang: "python", sampleSolution: "До́брый день, колле́ги! Меня́ зову́т ... Я прие́хал в Росси́ю, что́бы рабо́тать в ва́шей кома́нде. Я учу́ ру́сский язы́к, потому́ что хочу́ свобо́дно обща́ться с ва́ми. Я бы хоте́л познако́миться на э́той неде́ле. С уваже́нием, ...", variationTwists: [{ title: t("অডিও শ্যাডো", "Record Yourself"), prompt: t("ফোনে নিজের ১-মিনিটের রাশিয়ান পরিচয় রেকর্ড করে শোনো।", "Check stress (`akanie`) on playback.") }, { title: t("প্লেবুক শুরু", "Start the 90-Day Playbook"), prompt: t("`russia-survival-fluency-playbook` প্রজেক্টের মাইলস্টোন ১ টিক দিয়ে শুরু করো!", "Track your journey milestone by milestone.") }] },
      nextBridge: { text: t("অভিনন্দন! **সম্পূর্ণ রাশিয়ান পাঠ্যবই (শূন্য থেকে প্রো B2–C2)** সম্পন্ন হয়েছে — এখন প্রজেক্ট ল্যাবে গিয়ে **৩০–৯০ দিনের রাশিয়া প্র্যাকটিস প্লেবুক** ফলো করো!", "Congratulations! You've completed all 10 chapters from zero to Pro — now launch the 30–90 Day Russia Fluency Playbook!"), nextSlug: "complete", nextTitle: t("কোর্স সম্পন্ন!", "Course Complete!") },
    },
  },
];
