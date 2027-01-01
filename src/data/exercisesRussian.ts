import type { ExerciseItem } from "@/types/content";

/**
 * 12 mysteryHint Russian language triage & grammar exercises (A0 -> C1):
 * 4 Apprentice · 4 Practitioner · 4 Expert
 */
export const RUSSIAN_EXERCISES: ExerciseItem[] = [
  // ---- APPRENTICE (4) ----
  {
    id: "ex-ru-01",
    trackId: 12,
    lessonSlug: "russian-cyrillic-alphabet-sounds",
    tier: "Apprentice",
    category: "Russian Alphabet",
    mysteryHint: {
      bn: "মস্কো এয়ারপোর্টে দুটি দরজার উপরে লেখা আছে `ВХОД` আর `ВЫХОД` — কোন দরজা দিয়ে বাইরে বের হবে?",
      en: "At a Moscow airport, two doors say `ВХОД` and `ВЫХОД`. Which one is Exit?",
    },
    title: { bn: "এয়ারপোর্ট সাইন ডিকোড (`ВХОД` vs `ВЫХОД`)", en: "Decode Airport Signs (`ВХОД` vs `ВЫХОД`)" },
    scenario: { bn: "সঠিক জোড়া কোনটি?", en: "Match the two signs accurately:" },
    options: [
      { bn: "`ВХОД` (ভ্‌খোদ) = প্রবেশ (Entrance) · `ВЫХОД` (ভি্‌খাদ) = বাহির (Exit)", en: "`ВХОД` = Entrance · `ВЫХОД` = Exit" },
      { bn: "`ВХОД` = বাহির · `ВЫХОД` = প্রবেশ", en: "`ВХОД` = Exit · `ВЫХОД` = Entrance" },
      { bn: "দুটোই টিকিট কাউন্টার", en: "Both mean Ticket Counter" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`в-` প্রিফিক্স মানে 'ভিতরে' (`ВХОД`), আর `вы-` প্রিফিক্স মানে 'বাইরে' (`ВЫХОД`)!",
      en: "The prefix `в-` means 'in' and `вы-` means 'out'.",
    },
    xp: 20,
  },
  {
    id: "ex-ru-02",
    trackId: 12,
    lessonSlug: "russian-syllables-stress-hard-soft",
    tier: "Apprentice",
    category: "Russian Phonetics",
    mysteryHint: {
      bn: "দোকানে একজন রাশিয়ান বলল 'খারাশো, স্পাসিবা!' — তুমি বইয়ে খোঁজ করে দেখলে বানান লেখা `хорошо́, спаси́бо`!",
      en: "A Russian says 'kharashó, spasíba' even though the text reads `хорошо́, спаси́бо`!",
    },
    title: { bn: "`Аканье` (অ-স্ট্রেসড `О`) রহস্য", en: "Decode Russian `Akanie`" },
    scenario: { bn: "লেখা `О` কেন 'আ' শোনাল?", en: "Why did written `О` sound like 'a'?" },
    options: [
      { bn: "স্ট্রেস না পড়া `О` রাশিয়ানে নরম হয়ে 'আ' উচ্চারিত হয় — শুধু স্ট্রেসড `о́` পরিষ্কার 'ও'!", en: "Unstressed `О` reduces to 'a'; only stressed `о́` stays pure 'o'!" },
      { bn: "বানান ভুল ছিল", en: "Misspelling" },
      { bn: "সব `О` সবসময়ই 'আ'", en: "Every `О` is always 'a'" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`мо-ло-ко́` = মা-লা-কো, `Моск-ва́` = মাস্ক-ভা, `хо-ро-шо́` = খা-রা-শো।",
      en: "Vowel reduction (`akanie`) gives natural spoken Russian its rhythm.",
    },
    xp: 20,
  },
  {
    id: "ex-ru-03",
    trackId: 12,
    lessonSlug: "russian-word-gender-plurals-pronouns",
    tier: "Apprentice",
    category: "Russian Gender",
    mysteryHint: {
      bn: "নতুন শিক্ষার্থী লিখল `мой кни́га` ও `кни́гы` — দুটোতেই ব্যাকরণ এরর!",
      en: "A beginner wrote `мой кни́га` and `кни́гы` — both flagged as errors!",
    },
    title: { bn: "স্ত্রীলিঙ্গ ও ৭-অক্ষর বানান নিয়ম", en: "Fix Gender & 7-Letter Rule" },
    scenario: { bn: "সঠিক একবচন ও বহুবচন কোনটি?", en: "Pick the grammatically correct singular & plural:" },
    options: [
      { bn: "`моя́ кни́га` (স্ত্রীলিঙ্গ `-а`) এবং `кни́ги` (`г`-এর পর `ы` নয় `и`!)", en: "`моя́ кни́га` (feminine) and `кни́ги` (`и` after `г`)" },
      { bn: "`моё кни́га` এবং `кни́гы`", en: "`моё кни́га` and `кни́гы`" },
      { bn: "`мой кни́га` এবং `кни́ги`", en: "`мой кни́га` and `кни́ги`" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`-а` শেষের `кни́га` স্ত্রীলিঙ্গ (`моя́`), আর ৭-অক্ষর নিয়মে `г,к,х,ж,ч,ш,щ`-এর পর সবসময় `и` বসে।",
      en: "Apply final-letter gender (`моя́`) plus the 7-letter spelling rule (`кни́ги`).",
    },
    xp: 25,
  },
  {
    id: "ex-ru-04",
    trackId: 12,
    lessonSlug: "russian-first-sentences-svo-questions",
    tier: "Apprentice",
    category: "Russian Sentences",
    mysteryHint: {
      bn: "তুমি বলতে চাইলে 'আমি বুঝতে পারছি না' — কিন্তু `Я нет понима́ю` বলার পর বন্ধু সংশোধন করে দিল!",
      en: "Saying `Я нет понима́ю` sounds broken to native Russian speakers!",
    },
    title: { bn: "`не` বনাম `нет` ফিক্স", en: "Fix `не` vs `нет` Negation" },
    scenario: { bn: "সঠিক বাক্য কোনটি?", en: "Which sentence correctly means 'I do not understand'?" },
    options: [
      { bn: "`Я не понима́ю.` (ক্রিয়ার আগে সবসময় `не` বসে)", en: "`Я не понима́ю.` (`не` negates verbs)" },
      { bn: "`Я нет понима́ю.`", en: "`Я нет понима́ю.`" },
      { bn: "`Нет я понима́ю.`", en: "`Нет я понима́ю.`" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "একা 'না' উত্তর বা 'নেই' বোঝাতে `нет`, কিন্তু ক্রিয়া/বিশেষণের আগে সবসময় `не`!",
      en: "Use `не` before verbs/adjectives; reserve `нет` for standalone 'no' or absence.",
    },
    xp: 25,
  },

  // ---- PRACTITIONER (4) ----
  {
    id: "ex-ru-05",
    trackId: 12,
    lessonSlug: "russian-cases-nom-acc-prep",
    tier: "Practitioner",
    category: "Russian Cases",
    mysteryHint: {
      bn: "বন্ধুকে বললে `За́втра я е́ду в Москве́` — সে হাসল কারণ এর মানে দাঁড়িয়েছে 'মস্কোর ভেতর ঘুরপাক খাব'!",
      en: "Saying `За́втра я е́ду в Москве́` sounds like driving in circles inside Moscow instead of traveling TO Moscow!",
    },
    title: { bn: "অবস্থান (`Где`) বনাম গন্তব্য (`Куда́`)", en: "Fix Location vs Destination Case" },
    scenario: { bn: "'আগামীকাল আমি মস্কোতে যাচ্ছি' — সঠিক রূপ কোনটি?", en: "Pick the exact form for traveling TO Moscow:" },
    options: [
      { bn: "`За́втра я е́ду в Москву́.` (`в` + Accusative `-у` = গন্তব্য)", en: "`За́втра я е́ду в Москву́.` (`в` + Accusative)" },
      { bn: "`За́втра я е́ду в Москве́.`", en: "`За́втра я е́ду в Москве́.`" },
      { bn: "`За́втра я е́ду Москва́.`", en: "`За́втра я е́ду Москва́.`" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "স্থির থাকা (`Где?`) = `в Москве́` (Prepositional); কোথাও যাওয়া (`Куда́?`) = `в Москву́` (Accusative)!",
      en: "Static location takes Prepositional; motion toward takes Accusative.",
    },
    xp: 35,
  },
  {
    id: "ex-ru-06",
    trackId: 12,
    lessonSlug: "russian-cases-gen-dat-inst",
    tier: "Practitioner",
    category: "Russian Cases",
    mysteryHint: {
      bn: "ক্যাফেতে বললে `Я хочу́ ко́фе без са́хар, с молоко́` — দুটো প্রিপজিশনের পরই কেস বাদ পড়েছে!",
      en: "Ordering `ко́фе без са́хар, с молоко́` missed both case endings!",
    },
    title: { bn: "`без` (Gen) ও `с` (Inst) ক্যাফে অর্ডার", en: "Fix Genitive & Instrumental Cafe Order" },
    scenario: { bn: "'চিনি ছাড়া, দুধসহ কফি' — সঠিক রাশিয়ান কোনটি?", en: "Choose the exact form for 'coffee without sugar, with milk':" },
    options: [
      { bn: "`ко́фе без са́хара, с молоко́м` (`без` + Gen `-а`, `с` + Inst `-ом`)", en: "`ко́фе без са́хара, с молоко́м`" },
      { bn: "`ко́фе без са́хару, с молоке́`", en: "`ко́фе без са́хару, с молоке́`" },
      { bn: "`ко́фе без са́хар, с молоко́`", en: "`ко́фе без са́хар, с молоко́`" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`без` (ছাড়া) সবসময় Genitive (`са́хара`), আর `с` (সাথে) সবসময় Instrumental (`молоко́м`) নেয়!",
      en: "`без` demands Genitive and `с` ('with') demands Instrumental.",
    },
    xp: 35,
  },
  {
    id: "ex-ru-07",
    trackId: 12,
    lessonSlug: "russian-survival-airport-metro-life",
    tier: "Practitioner",
    category: "Russia Life",
    mysteryHint: {
      bn: "রাশিয়ান ব্যাংক ফর্মে লেখা আছে `Фами́лия` — একজন নতুন ছাত্র সেখানে পরিবারের সদস্যসংখ্যা `4` লিখে দিল!",
      en: "A student saw `Фами́лия` on a Russian bank form and wrote '4 family members'!",
    },
    title: { bn: "ফর্মের False Cognate (`Фами́лия`)", en: "Avoid the `Фами́лия` Form Trap" },
    scenario: { bn: "`Фами́лия` ঘরে কী লিখতে হবে?", en: "What does `Фами́лия` actually ask for?" },
    options: [
      { bn: "তোমার **পদবি (Surname / Last Name)** (পরিবার = `семья́`!)", en: "Your **Surname / Last Name** (`семья́` means family!)" },
      { bn: "পরিবারের সদস্যসংখ্যা", en: "Number of family members" },
      { bn: "বাসার ঠিকানা", en: "Home address" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "রাশিয়ান সব অফিশিয়াল ফর্মে `ФИО` = Фами́лия (পদবি), И́мя (প্রথম নাম), О́тчество (পিতার নাম)।",
      en: "`ФИО` stands for Surname, First Name, Patronymic.",
    },
    xp: 35,
  },
  {
    id: "ex-ru-08",
    trackId: 12,
    lessonSlug: "russian-verbs-present-past-future",
    tier: "Practitioner",
    category: "Russian Verbs",
    mysteryHint: {
      bn: "ভবিষ্যৎ বলতে গিয়ে লিখলে `Я бу́ду рабо́таю за́втра` — কিন্তু এখানে ২টি ক্রিয়াই কনজুগেট হয়ে গেছে!",
      en: "Writing `Я бу́ду рабо́таю за́втра` double-conjugates the future tense!",
    },
    title: { bn: "ভবিষ্যৎ কালে `бу́ду` ফর্মুলা", en: "Fix Double-Conjugated Future" },
    scenario: { bn: "'আমি আগামীকাল কাজ করব' — সঠিক বাক্য কোনটি?", en: "Which sentence correctly expresses 'I will work tomorrow'?" },
    options: [
      { bn: "`Я бу́ду рабо́тать за́втра.` (`бу́ду` + মূল ক্রিয়া `-ть`)", en: "`Я бу́ду рабо́тать за́втра.` (`бу́ду` + infinitive)" },
      { bn: "`Я бу́ду рабо́таю за́втра.`", en: "`Я бу́ду рабо́таю за́втра.`" },
      { bn: "`Я был рабо́тать за́втра.`", en: "`Я был рабо́тать за́втра.`" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`бу́ду` / `хочу́` / `могу́`-এর পর দ্বিতীয় ক্রিয়া সবসময় মূল রূপে (`-ть`) থাকে।",
      en: "Always pair `быть` future forms with the Imperfective infinitive.",
    },
    xp: 35,
  },

  // ---- EXPERT (4) ----
  {
    id: "ex-ru-09",
    trackId: 12,
    lessonSlug: "russian-aspect-verbs-of-motion",
    tier: "Expert",
    category: "Russian Aspect",
    mysteryHint: {
      bn: "TORFL B1 পরীক্ষায় লিখলে `Я бу́ду сде́лать э́то за́втра` — এক্সামিনার লাল দাগ দিলেন!",
      en: "Writing `Я бу́ду сде́лать э́то за́втра` is an instant red-pen error on TORFL B1!",
    },
    title: { bn: "Perfective-এ `бу́ду` নিষিদ্ধ!", en: "Fix Illegal `бу́ду` + Perfective" },
    scenario: { bn: "'আমি আগামীকাল এটা করে শেষ করব' — সঠিক রূপ কোনটি?", en: "How do you express a completed future result with `сде́лать`?" },
    options: [
      { bn: "`Я сде́лаю э́то за́втра.` (Perfective-এর নিজস্ব রূপই ভবিষ্যৎ!)", en: "`Я сде́лаю э́то за́втра.` (Perfective conjugates directly into Simple Future!)" },
      { bn: "`Я бу́ду сде́лать э́то за́втра.`", en: "`Я бу́ду сде́лать э́то за́втра.`" },
      { bn: "`Я бу́ду сде́лаю э́то за́втра.`", en: "`Я бу́ду сде́лаю э́то за́втра.`" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`бу́ду` শুধু Imperfective (`де́лать`)-এর সাথে বসে; Perfective (`сде́лать`) সরাসরি কনজুগেট করেই ভবিষ্যৎ (`сде́лаю`) দেয়।",
      en: "Never combine `бу́ду` with a Perfective verb.",
    },
    xp: 50,
  },
  {
    id: "ex-ru-10",
    trackId: 12,
    lessonSlug: "russian-aspect-verbs-of-motion",
    tier: "Expert",
    category: "Verbs of Motion",
    mysteryHint: {
      bn: "ভিড়ের মস্কো মেট্রোতে পরের স্টেশনে নামবে — দরজার সামনের মানুষটিকে ভদ্রভাবে কী জিজ্ঞেস করবে?",
      en: "You need to get off at the next stop on a packed Moscow Metro train. What do you ask the person in front of you?",
    },
    title: { bn: "মস্কো মেট্রো প্রিফিক্স এটিরকেট", en: "Moscow Metro Exit Etiquette" },
    scenario: { bn: "সঠিক প্রিফিক্স ক্রিয়া কোনটি?", en: "Which phrase asks 'Are you getting off at the next stop?'" },
    options: [
      { bn: "`Вы выхо́дите на сле́дующей?` (`вы-` = বের হওয়া/নামা)", en: "`Вы выхо́дите на сле́дующей?` (`вы-` = exit)" },
      { bn: "`Вы вхо́дите на сле́дующей?` (`в-` = ঢোকা)", en: "`Вы вхо́дите на сле́дующей?`" },
      { bn: "`Ты иди́ на сле́дующей!`", en: "`Ты иди́ на сле́дующей!`" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "রাশিয়ান মেট্রোর সবচেয়ে দরকারি বাক্য: `Вы выхо́дите?` (আপনি কি নামবেন?)।",
      en: "`Вы выхо́дите?` is essential Moscow Metro etiquette.",
    },
    xp: 50,
  },
  {
    id: "ex-ru-11",
    trackId: 12,
    lessonSlug: "russian-pro-fluency-participles-registers",
    tier: "Expert",
    category: "Pro Russian Syntax",
    mysteryHint: {
      bn: "অফিস মিটিংয়ে বললে `Я хочу́, что́бы вы посмо́трите прое́кт` — কিন্তু `что́бы`-এর পর ভিন্ন কর্তা থাকলে ভবিষ্যৎ কাল চলে না!",
      en: "`Я хочу́, что́бы вы посмо́трите прое́кт` breaks Russian's subjunctive rule after `что́бы`!",
    },
    title: { bn: "`что́бы` + ভিন্ন কর্তা = অতীত কাল!", en: "Fix Subjunctive After `что́бы`" },
    scenario: { bn: "সঠিক B2 প্রফেশনাল বাক্য কোনটি?", en: "Choose the grammatically valid sentence:" },
    options: [
      { bn: "`Я хочу́, что́бы вы посмотре́ли прое́кт.` (অতীত কাল `-ли`!)", en: "`Я хочу́, что́бы вы посмотре́ли прое́кт.` (Past tense!)" },
      { bn: "`Я хочу́, что́бы вы посмо́трите прое́кт.`", en: "`Я хочу́, что́бы вы посмо́трите прое́кт.`" },
      { bn: "`Я хочу́, что́бы вы смотре́ть прое́кт.`", en: "`Я хочу́, что́бы вы смотре́ть прое́кт.`" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`что́бы`-র দুই পাশে কর্তা ভিন্ন (`Я` ≠ `вы`) হলেই ২য় ক্রিয়া অতীত কালে (`-л/-ла/-ли`) চলে যায়।",
      en: "Different subjects across `что́бы` strictly require past-tense subjunctive.",
    },
    xp: 50,
  },
  {
    id: "ex-ru-12",
    trackId: 12,
    lessonSlug: "russian-pro-fluency-participles-registers",
    tier: "Expert",
    category: "Pro Russian Nuance",
    mysteryHint: {
      bn: "কেউ বলল 'ঘরটা ঠান্ডা, তুমি কি জানালা খুলেছিলে?' — তুমি খুলেছিলে ঠিকই, কিন্তু এখন আবার **বন্ধ** করে দিয়েছ!",
      en: "Someone asks if you opened the window because the room feels cold. You opened it earlier, then closed it again!",
    },
    title: { bn: "Annulled Result (B2 Aspect Nuance)", en: "Express a Reversed Past Action" },
    scenario: { bn: "নেটিভ রাশিয়ানরা কোন Aspect ব্যবহার করবে?", en: "Which answer signals the window was opened AND later closed?" },
    options: [
      { bn: "`Да, я открыва́л(а) окно́.` (Imperfective = ফলাফল এখন আর নেই/বাতিল!)", en: "`Да, я открыва́л(а) окно́.` (Imperfective = annulled result)" },
      { bn: "`Да, я откры́л(а) окно́.` (Perfective = এখনো খোলা আছে!)", en: "`Да, я откры́л(а) окно́.` (implies still open)" },
      { bn: "`Да, я бу́ду открыва́ть.`", en: "`Да, я бу́ду открыва́ть.`" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "অতীতের কোনো কাজের ফলাফল যদি পরে উল্টে/বাতিল হয়ে যায়, রাশিয়ানে Imperfective (`открыва́л`, `приходи́л`) বসে!",
      en: "Annulled past results take Imperfective—a signature hallmark of B2–C1 Russian.",
    },
    xp: 50,
  },
];
