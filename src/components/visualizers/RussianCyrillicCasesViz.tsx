"use client";

import React, { useState } from "react";
import { Volume2 } from "lucide-react";
import { useApp } from "@/context/AppContext";

type LetterGroup = "all" | "friends" | "false-friends" | "new" | "signs";

interface CyrillicLetter {
  upper: string;
  lower: string;
  group: Exclude<LetterGroup, "all">;
  bnSound: string;
  enSound: string;
  word: string;
  wordPronBn: string;
  wordMeaningBn: string;
  wordMeaningEn: string;
  tipBn: string;
  tipEn: string;
}

const LETTERS: CyrillicLetter[] = [
  { upper: "А", lower: "а", group: "friends", bnSound: "আ", enSound: "a (father)", word: "ма́ма", wordPronBn: "মামা", wordMeaningBn: "মা", wordMeaningEn: "mom", tipBn: "ইংরেজি A-এর মতোই সহজ — 'আ'।", tipEn: "Same look & sound as 'a' in father." },
  { upper: "Б", lower: "б", group: "new", bnSound: "ব", enSound: "b (bank)", word: "банк", wordPronBn: "বাঙ্ক", wordMeaningBn: "ব্যাংক", wordMeaningEn: "bank", tipBn: "দেখতে সংখ্যা ৬-এর মাথায় টুপি — উচ্চারণ 'ব'!", tipEn: "Looks like a 6 with a cap — sounds like B." },
  { upper: "В", lower: "в", group: "false-friends", bnSound: "ভ", enSound: "v (voda)", word: "вода́", wordPronBn: "ভাদা", wordMeaningBn: "পানি", wordMeaningEn: "water", tipBn: "সতর্ক! দেখতে B হলেও উচ্চারণ 'ভ' (V)!", tipEn: "False friend: looks like B, sounds like V!" },
  { upper: "Г", lower: "г", group: "new", bnSound: "গ", enSound: "g (go)", word: "го́род", wordPronBn: "গোরাদ", wordMeaningBn: "শহর", wordMeaningEn: "city", tipBn: "উল্টো L-এর মতো দেখতে — উচ্চারণ 'গ'।", tipEn: "Upside-down L — sounds like hard G." },
  { upper: "Д", lower: "д", group: "new", bnSound: "দ", enSound: "d (dom)", word: "дом", wordPronBn: "দোম", wordMeaningBn: "বাড়ি", wordMeaningEn: "house", tipBn: "ছোট্ট ঘরের মতো দেখতে — 'দ' (дом = বাড়ি)!", tipEn: "Shaped like a little house (дом = house) — D." },
  { upper: "Е", lower: "е", group: "false-friends", bnSound: "ইয়ে / এ", enSound: "ye (yet)", word: "метро́", wordPronBn: "মিত্রো", wordMeaningBn: "মেট্রো", wordMeaningEn: "metro", tipBn: "সতর্ক! শব্দের শুরুতে 'ইয়ে', ব্যঞ্জনের পর নরম 'এ'!", tipEn: "Softening vowel: 'ye' at start, softens prior consonant." },
  { upper: "Ё", lower: "ё", group: "new", bnSound: "ইয়ো (সর্বদা স্ট্রেসড!)", enSound: "yo (yoke)", word: "ёлка", wordPronBn: "ইয়োলকা", wordMeaningBn: "ফার/ক্রিসমাস গাছ", wordMeaningEn: "spruce tree", tipBn: "২ ফোঁটাওয়ালা Ё সবসময় শব্দের স্ট্রেস বহন করে!", tipEn: "Always stressed! Pronounced 'yo'." },
  { upper: "Ж", lower: "ж", group: "new", bnSound: "ঝ (নরম জ়)", enSound: "zh (measure)", word: "журна́л", wordPronBn: "ঝুর্নাল", wordMeaningBn: "ম্যাগাজিন", wordMeaningEn: "magazine", tipBn: "পোকার মতো দেখতে — ফরাসি/ইংরেজি 'measure'-এর s-এর মতো!", tipEn: "Bug-shaped — like 's' in 'measure'." },
  { upper: "З", lower: "з", group: "new", bnSound: "জ় (Z)", enSound: "z (zoo)", word: "зима́", wordPronBn: "জ়িমা", wordMeaningBn: "শীতকাল", wordMeaningEn: "winter", tipBn: "সংখ্যা ৩ নয় — এটা রাশিয়ান Z!", tipEn: "Looks like numeral 3 — pronounced Z." },
  { upper: "И", lower: "и", group: "new", bnSound: "ই (দীর্ঘ)", enSound: "ee (meet)", word: "иде́я", wordPronBn: "ইদেয়া", wordMeaningBn: "আইডিয়া", wordMeaningEn: "idea", tipBn: "উল্টো N — উচ্চারণ পরিষ্কার 'ই'!", tipEn: "Backwards N — sounds like 'ee'." },
  { upper: "Й", lower: "й", group: "new", bnSound: "ইয়্ (হ্রস্ব)", enSound: "y (boy)", word: "чай", wordPronBn: "চাই", wordMeaningBn: "চা", wordMeaningEn: "tea", tipBn: "মাথায় টুপিওয়ালা И — ইংরেজি 'boy'-এর y!", tipEn: "Short Y glide as in 'boy' or 'чай' (tea)." },
  { upper: "К", lower: "к", group: "friends", bnSound: "ক", enSound: "k (kite)", word: "кот", wordPronBn: "কোত", wordMeaningBn: "বিড়াল", wordMeaningEn: "cat", tipBn: "ইংরেজি K-এর মতোই — 'ক'।", tipEn: "True friend — sounds like K." },
  { upper: "Л", lower: "л", group: "new", bnSound: "ল", enSound: "l (lamp)", word: "ла́мпа", wordPronBn: "লাম্পা", wordMeaningBn: "ল্যাম্প", wordMeaningEn: "lamp", tipBn: "তাঁবুর মতো পা — উচ্চারণ 'ল'।", tipEn: "Tent-shaped — sounds like L." },
  { upper: "М", lower: "м", group: "friends", bnSound: "ম", enSound: "m (map)", word: "Москва́", wordPronBn: "মাস্কভা", wordMeaningBn: "মস্কো", wordMeaningEn: "Moscow", tipBn: "ইংরেজি M-এর মতোই — 'ম'।", tipEn: "True friend — sounds like M." },
  { upper: "Н", lower: "н", group: "false-friends", bnSound: "ন", enSound: "n (net)", word: "нет", wordPronBn: "নিয়েত", wordMeaningBn: "না", wordMeaningEn: "no", tipBn: "সতর্ক! দেখতে H হলেও উচ্চারণ 'ন' (N)!", tipEn: "False friend: looks like H, sounds like N!" },
  { upper: "О", lower: "о", group: "friends", bnSound: "ও (স্ট্রেস) / আ (অ-স্ট্রেস)", enSound: "o / a (akanie)", word: "окно́", wordPronBn: "আকনো", wordMeaningBn: "জানালা", wordMeaningEn: "window", tipBn: "স্ট্রেস পেলে 'ও', স্ট্রেস না পেলে 'আ' (Аканье)!", tipEn: "Stressed = O, unstressed = A ('aknó')." },
  { upper: "П", lower: "п", group: "new", bnSound: "প", enSound: "p (park)", word: "па́спорт", wordPronBn: "পাস্পোর্ত", wordMeaningBn: "পাসপোর্ট", wordMeaningEn: "passport", tipBn: "গেটের (π) মতো দেখতে — উচ্চারণ 'প'!", tipEn: "Gate/Pi shape — sounds like P." },
  { upper: "Р", lower: "р", group: "false-friends", bnSound: "র (কম্পিত)", enSound: "r (rolled)", word: "Росси́я", wordPronBn: "রাস্সিয়া", wordMeaningBn: "রাশিয়া", wordMeaningEn: "Russia", tipBn: "সতর্ক! দেখতে P হলেও উচ্চারণ পরিষ্কার 'র' (R)!", tipEn: "False friend: looks like P, sounds like rolled R!" },
  { upper: "С", lower: "с", group: "false-friends", bnSound: "স", enSound: "s (sun)", word: "спаси́бо", wordPronBn: "স্পাসিবা", wordMeaningBn: "ধন্যবাদ", wordMeaningEn: "thank you", tipBn: "সতর্ক! দেখতে C হলেও সবসময় 'স' (কখনো ক নয়)!", tipEn: "False friend: always S, never K!" },
  { upper: "Т", lower: "т", group: "friends", bnSound: "ত", enSound: "t (top)", word: "такси́", wordPronBn: "তাক্সি", wordMeaningBn: "ট্যাক্সি", wordMeaningEn: "taxi", tipBn: "ইংরেজি T-এর মতোই — 'ত'।", tipEn: "True friend — crisp dental T." },
  { upper: "У", lower: "у", group: "false-friends", bnSound: "উ", enSound: "oo (boot)", word: "у́тро", wordPronBn: "উত্রা", wordMeaningBn: "সকাল", wordMeaningEn: "morning", tipBn: "সতর্ক! দেখতে Y হলেও উচ্চারণ 'উ' (oo)!", tipEn: "False friend: looks like Y, sounds like 'oo'!" },
  { upper: "Ф", lower: "ф", group: "new", bnSound: "ফ", enSound: "f (photo)", word: "фо́то", wordPronBn: "ফোতা", wordMeaningBn: "ছবি", wordMeaningEn: "photo", tipBn: "গোল বৃত্তের মাঝে দাগ — উচ্চারণ 'ফ' (F)।", tipEn: "Greek Phi shape — sounds like F." },
  { upper: "Х", lower: "х", group: "false-friends", bnSound: "খ (গলা থেকে)", enSound: "kh (loch)", word: "хорошо́", wordPronBn: "খারাশো", wordMeaningBn: "ভালো / ঠিক আছে", wordMeaningEn: "good / okay", tipBn: "সতর্ক! X নয় — আরবি/বাংলা কোমল 'খ' (Kh)!", tipEn: "False friend: looks like X, sounds like Kh!" },
  { upper: "Ц", lower: "ц", group: "new", bnSound: "ৎস (ts)", enSound: "ts (cats)", word: "центр", wordPronBn: "ৎসেন্ত্র", wordMeaningBn: "শহরকেন্দ্র", wordMeaningEn: "center", tipBn: "ইংরেজি 'cats'-এর শেষের 'ts' ধ্বনি!", tipEn: "Like 'ts' in 'cats'." },
  { upper: "Ч", lower: "ч", group: "new", bnSound: "চ (নরম)", enSound: "ch (cheese)", word: "час", wordPronBn: "চাস", wordMeaningBn: "ঘণ্টা", wordMeaningEn: "hour", tipBn: "উল্টো চেয়ার বা ৪-এর মতো — 'চ'!", tipEn: "Always soft 'ch' as in 'cheese'." },
  { upper: "Ш", lower: "ш", group: "new", bnSound: "শ (শক্ত)", enSound: "sh (shoe)", word: "шко́ла", wordPronBn: "শকোলা", wordMeaningBn: "স্কুল", wordMeaningEn: "school", tipBn: "ত্রিশূলের মতো — সবসময় শক্ত 'শ'!", tipEn: "Always hard 'sh'." },
  { upper: "Щ", lower: "щ", group: "new", bnSound: "শ্চ্ (দীর্ঘ নরম)", enSound: "shch (fresh cheese)", word: "борщ", wordPronBn: "বোর্শ্চ্", wordMeaningBn: "বোর্শ্চ্ স্যুপ", wordMeaningEn: "borscht soup", tipBn: "Ш-এর নিচে ছোট্ট লেজ — নরম লম্বা 'শ্চ্'!", tipEn: "Long, soft 'shch' with a tiny tail." },
  { upper: "Ъ", lower: "ъ", group: "signs", bnSound: "(শক্ত চিহ্ন — নীরব)", enSound: "hard sign (pause)", word: "объявле́ние", wordPronBn: "আব্-ইয়াভলেনিয়ে", wordMeaningBn: "ঘোষণা", wordMeaningEn: "announcement", tipBn: "নিজের শব্দ নেই; আগের ব্যঞ্জনকে শক্ত রেখে থামা বোঝায়।", tipEn: "Silent separator keeping the prior consonant hard." },
  { upper: "Ы", lower: "ы", group: "new", bnSound: "ই্ (গভীর কণ্ঠের)", enSound: "deep 'i' (tongue back)", word: "сыр", wordPronBn: "সি্‌র", wordMeaningBn: "পনির", wordMeaningEn: "cheese", tipBn: "জিহ্বা পেছনে টেনে 'ই' বলার চেষ্টা করো — রাশিয়ানের ইউনিক স্বর!", tipEn: "Say 'ee' while pulling your tongue back." },
  { upper: "Ь", lower: "ь", group: "signs", bnSound: "(নরম চিহ্ন — নীরব)", enSound: "soft sign (palatalize)", word: "мать", wordPronBn: "মাৎ'", wordMeaningBn: "মা (ফরমাল)", wordMeaningEn: "mother", tipBn: "আগের অক্ষরকে নরম করে (`брат` ভাই vs `брать` নেওয়া)!", tipEn: "Softens the preceding consonant (`брат` vs `брать`)." },
  { upper: "Э", lower: "э", group: "new", bnSound: "এ (শক্ত)", enSound: "e (met)", word: "э́то", wordPronBn: "এতা", wordMeaningBn: "এটা", wordMeaningEn: "this / it", tipBn: "বিশুদ্ধ 'এ' — 'ইয়ে' নয়!", tipEn: "Pure hard 'e' as in 'met'." },
  { upper: "Ю", lower: "ю", group: "new", bnSound: "ইউ", enSound: "yu (you)", word: "юг", wordPronBn: "ইউগ", wordMeaningBn: "দক্ষিণ", wordMeaningEn: "south", tipBn: "I ও O জোড়া লাগানো — উচ্চারণ 'ইউ'!", tipEn: "Sounds like English 'you'." },
  { upper: "Я", lower: "я", group: "new", bnSound: "ইয়া (আমি!)", enSound: "ya (yard)", word: "я́блоко", wordPronBn: "ইয়াব্লাকা", wordMeaningBn: "আপেল", wordMeaningEn: "apple", tipBn: "উল্টো R — একা `Я` মানেই 'আমি'!", tipEn: "Backwards R — standalone `Я` means 'I'!" },
];

interface CaseExampleRow {
  caseId: string;
  ruName: string;
  bnName: string;
  question: string;
  forms: Record<string, { word: string; sentence: string; pronBn: string; meaningBn: string; meaningEn: string }>;
}

const NOUNS = [
  { id: "moskva", label: "Москва́ (মস্কো · স্ত্রী)" },
  { id: "brat", label: "брат (ভাই · পুং)" },
  { id: "voda", label: "вода́ (পানি · স্ত্রী)" },
  { id: "metro", label: "метро́ (মেট্রো · অপরিবর্তনীয়)" },
] as const;

const CASE_ROWS: CaseExampleRow[] = [
  {
    caseId: "nom",
    ruName: "Именительный (Nominative)",
    bnName: "১. কর্তৃকারক (কে / কী)",
    question: "Кто? Что?",
    forms: {
      moskva: { word: "Москва́", sentence: "Э́то Москва́.", pronBn: "এতা মাস্কভা।", meaningBn: "এটা মস্কো।", meaningEn: "This is Moscow." },
      brat: { word: "брат", sentence: "Э́то мой брат.", pronBn: "এতা মোই ব্রাত।", meaningBn: "ইনি আমার ভাই।", meaningEn: "This is my brother." },
      voda: { word: "вода́", sentence: "Э́то чи́стая вода́.", pronBn: "এতা চিস্তায়া ভাদা।", meaningBn: "এটা পরিষ্কার পানি।", meaningEn: "This is clean water." },
      metro: { word: "метро́", sentence: "Э́то но́вое метро́.", pronBn: "এতা নোভায়ে মিত্রো।", meaningBn: "এটা নতুন মেট্রো।", meaningEn: "This is a new metro." },
    },
  },
  {
    caseId: "acc",
    ruName: "Винительный (Accusative)",
    bnName: "২. কর্মকারক (কাকে / কোথায় যাচ্ছি)",
    question: "Кого́? Что? Куда́?",
    forms: {
      moskva: { word: "Москву́ (-а → -у)", sentence: "Я е́ду в Москву́.", pronBn: "ইয়া ইয়েদু ভ মাস্কভু।", meaningBn: "আমি মস্কোতে যাচ্ছি।", meaningEn: "I am going to Moscow." },
      brat: { word: "бра́та (সজীব +а)", sentence: "Я ви́жу бра́та.", pronBn: "ইয়া ভিজ়ু ব্রাতা।", meaningBn: "আমি ভাইকে দেখছি।", meaningEn: "I see my brother." },
      voda: { word: "во́ду (-а → -у)", sentence: "Я пью во́ду.", pronBn: "ইয়া পিয়ু ভোদু।", meaningBn: "আমি পানি পান করছি।", meaningEn: "I am drinking water." },
      metro: { word: "метро́ (অপরিবর্তনীয়)", sentence: "Я иду́ в метро́.", pronBn: "ইয়া ইদু ভ মিত্রো।", meaningBn: "আমি মেট্রোতে যাচ্ছি।", meaningEn: "I am walking to the metro." },
    },
  },
  {
    caseId: "prep",
    ruName: "Предложный (Prepositional)",
    bnName: "৩. অধিকরণ (কোথায় আছি / কিসের বিষয়ে)",
    question: "Где? О ком? О чём?",
    forms: {
      moskva: { word: "в Москве́ (-а → -е)", sentence: "Я живу́ в Москве́.", pronBn: "ইয়া ঝিভু ভ মাস্কভে।", meaningBn: "আমি মস্কোতে থাকি।", meaningEn: "I live in Moscow." },
      brat: { word: "о бра́те (+е)", sentence: "Я ду́маю о бра́те.", pronBn: "ইয়া দুমায়ু আ ব্রাতে।", meaningBn: "আমি ভাইয়ের কথা ভাবছি।", meaningEn: "I think about my brother." },
      voda: { word: "в воде́ (-а → -е)", sentence: "Ры́ба в воде́.", pronBn: "রি্‌বা ভ ভাদে।", meaningBn: "মাছ পানিতে আছে।", meaningEn: "The fish is in the water." },
      metro: { word: "в метро́ (অপরিবর্তনীয়)", sentence: "Я сейча́с в метро́.", pronBn: "ইয়া সেইচাস ভ মিত্রো।", meaningBn: "আমি এখন মেট্রোতে আছি।", meaningEn: "I am in the metro now." },
    },
  },
  {
    caseId: "gen",
    ruName: "Родительный (Genitive)",
    bnName: "৪. সম্বন্ধ / নেই (কার / কী নেই / কোথা থেকে)",
    question: "Кого́? Чего́? Отку́да?",
    forms: {
      moskva: { word: "из Москвы́ (-а → -ы)", sentence: "Он из Москвы́.", pronBn: "ওন ইজ় মাস্কভি্‌।", meaningBn: "সে মস্কো থেকে এসেছে।", meaningEn: "He is from Moscow." },
      brat: { word: "бра́та (+а)", sentence: "У меня́ нет бра́та.", pronBn: "উ মিনিয়া নিয়েত ব্রাতা।", meaningBn: "আমার কোনো ভাই নেই।", meaningEn: "I do not have a brother." },
      voda: { word: "воды́ (-а → -ы)", sentence: "Здесь нет воды́.", pronBn: "জ়দেস' নিয়েত ভাদি্‌।", meaningBn: "এখানে পানি নেই।", meaningEn: "There is no water here." },
      metro: { word: "о́коло метро́ (অপরিবর্তনীয়)", sentence: "Дом о́коло метро́.", pronBn: "দোম ওকালা মিত্রো।", meaningBn: "বাড়িটা মেট্রোর কাছে।", meaningEn: "The house is near the metro." },
    },
  },
  {
    caseId: "dat",
    ruName: "Дательный (Dative)",
    bnName: "৫. সম্প্রদান (কাকে / প্রয়োজন / বয়স)",
    question: "Кому́? Чему́?",
    forms: {
      moskva: { word: "по Москве́ (-а → -е)", sentence: "Мы гуля́ем по Москве́.", pronBn: "মি্‌ গুলিয়ায়েম পা মাস্কভে।", meaningBn: "আমরা মস্কো ঘুরে দেখছি।", meaningEn: "We are strolling around Moscow." },
      brat: { word: "бра́ту (+у)", sentence: "Я звоню́ бра́ту.", pronBn: "ইয়া জ়ভানিউ ব্রাতু।", meaningBn: "আমি ভাইকে ফোন করছি।", meaningEn: "I am calling my brother." },
      voda: { word: "к воде́ (-а → -е)", sentence: "Мы идём к воде́.", pronBn: "মি্‌ ইদিওম ক ভাদে।", meaningBn: "আমরা পানির দিকে যাচ্ছি।", meaningEn: "We are walking toward the water." },
      metro: { word: "к метро́ (অপরিবর্তনীয়)", sentence: "Авто́бус идёт к метро́.", pronBn: "আফতোবুস ইদিওত ক মিত্রো।", meaningBn: "বাসটা মেট্রোর দিকে যাচ্ছে।", meaningEn: "The bus goes toward the metro." },
    },
  },
  {
    caseId: "inst",
    ruName: "Творительный (Instrumental)",
    bnName: "৬. করণ (কিসের সাথে / কী দিয়ে / পেশা)",
    question: "С кем? Чем?",
    forms: {
      moskva: { word: "под Москво́й (-а → -ой)", sentence: "Мы живём под Москво́й.", pronBn: "মি্‌ ঝিভিওম পাদ মাস্কভোই।", meaningBn: "আমরা মস্কোর শহরতলিতে থাকি।", meaningEn: "We live near Moscow." },
      brat: { word: "с бра́том (+ом)", sentence: "Я иду́ с бра́том.", pronBn: "ইয়া ইদু স ব্রাতাম।", meaningBn: "আমি ভাইয়ের সাথে যাচ্ছি।", meaningEn: "I am going with my brother." },
      voda: { word: "с водо́й (-а → -ой)", sentence: "Буты́лка с водо́й.", pronBn: "বুতি্‌লকা স ভাদোই।", meaningBn: "পানিসহ বোতল।", meaningEn: "A bottle with water." },
      metro: { word: "ря́дом с метро́ (অপরিবর্তনীয়)", sentence: "Кафе́ ря́дом с метро́.", pronBn: "কাফে রিয়াদাম স মিত্রো।", meaningBn: "ক্যাফেটা মেট্রোর পাশেই।", meaningEn: "The cafe is next to the metro." },
    },
  },
];

function speakRu(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
    const clean = text.replace(/\u0301/g, "");
    const u = new SpeechSynthesisUtterance(clean);
    u.lang = "ru-RU";
    u.rate = 0.85;
    window.speechSynthesis.speak(u);
  } catch {}
}

export function RussianCyrillicCasesViz() {
  const { lang } = useApp();
  const [tab, setTab] = useState<"alphabet" | "cases">("alphabet");
  const [group, setGroup] = useState<LetterGroup>("all");
  const [selected, setSelected] = useState<CyrillicLetter>(LETTERS[2]); // В (false friend!)
  const [nounId, setNounId] = useState<(typeof NOUNS)[number]["id"]>("moskva");
  const [caseIdx, setCaseIdx] = useState<number>(1);

  const visibleLetters =
    group === "all" ? LETTERS : LETTERS.filter((l) => l.group === group);
  const activeCase = CASE_ROWS[caseIdx];
  const activeForm = activeCase.forms[nounId];

  return (
    <div className="space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
      {/* Top Mode Switch */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
        <div>
          <h4 className="text-sm font-bold text-[var(--text)]">
            {lang === "bn"
              ? "ইন্টারঅ্যাক্টিভ রাশিয়ান ল্যাব — ৩৩ বর্ণমালা ও ৬ কারক"
              : "Interactive Russian Lab — 33 Cyrillic Letters & 6 Cases"}
          </h4>
          <p className="text-xs text-[var(--text-muted)]">
            {lang === "bn"
              ? "অক্ষর বা কারকে ক্লিক করে বাংলা উচ্চারণ, অর্থ এবং আসল রাশিয়ান অডিও শুনুন।"
              : "Click any letter or case to inspect Bengali pronunciation, word shifts, and spoken Russian audio."}
          </p>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setTab("alphabet")}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              tab === "alphabet"
                ? "bg-[var(--brand)] text-[var(--on-brand)]"
                : "border border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)]"
            }`}
          >
            {lang === "bn" ? "৩৩ বর্ণমালা (А–Я)" : "33 Letters (А–Я)"}
          </button>
          <button
            type="button"
            onClick={() => setTab("cases")}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              tab === "cases"
                ? "bg-[var(--brand)] text-[var(--on-brand)]"
                : "border border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)]"
            }`}
          >
            {lang === "bn" ? "৬ কারক ও বাক্য ল্যাব" : "6-Case Lab"}
          </button>
        </div>
      </div>

      {tab === "alphabet" ? (
        <div className="space-y-4">
          {/* Group Filters */}
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: "all", bn: "সব (৩৩)", en: "All (33)" },
                { id: "friends", bn: "চেনা বন্ধু (৫)", en: "True Friends (5)" },
                { id: "false-friends", bn: "ছদ্মবেশী বন্ধু (৭)", en: "False Friends (7)" },
                { id: "new", bn: "নতুন অক্ষর (১৯)", en: "New Shapes (19)" },
                { id: "signs", bn: "চিহ্ন Ь/Ъ (২)", en: "Signs Ь/Ъ (2)" },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setGroup(f.id)}
                className={`rounded-full px-3 py-1 text-[11px] font-semibold transition cursor-pointer ${
                  group === f.id
                    ? "bg-emerald-600 text-white"
                    : "border border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                {lang === "bn" ? f.bn : f.en}
              </button>
            ))}
          </div>

          {/* Letter Grid */}
          <div className="grid grid-cols-6 sm:grid-cols-11 gap-1.5">
            {visibleLetters.map((item) => {
              const isSelected = selected.upper === item.upper;
              const badgeRing =
                item.group === "false-friends"
                  ? "border-amber-500/50"
                  : item.group === "friends"
                    ? "border-emerald-500/50"
                    : "border-[var(--border)]";
              return (
                <button
                  key={item.upper}
                  type="button"
                  onClick={() => setSelected(item)}
                  className={`flex flex-col items-center justify-center rounded-xl border py-2 px-1 transition cursor-pointer ${
                    isSelected
                      ? "border-[var(--brand)] bg-[var(--brand)] text-[var(--on-brand)] shadow-sm"
                      : `${badgeRing} bg-[var(--surface-alt)] text-[var(--text)] hover:border-[var(--brand)]`
                  }`}
                >
                  <span className="text-base font-extrabold leading-tight">
                    {item.upper}
                    <span className="opacity-75 text-xs ml-0.5">{item.lower}</span>
                  </span>
                  <span className="text-[10px] opacity-85 truncate max-w-full">
                    {item.bnSound.split(" ")[0]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected Letter Inspector */}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--brand)] text-2xl font-black text-[var(--on-brand)]">
                  {selected.upper}
                  {selected.lower}
                </span>
                <div>
                  <div className="text-sm font-bold text-[var(--text)]">
                    {lang === "bn"
                      ? `বাংলা উচ্চারণ: ${selected.bnSound}`
                      : `Sound: ${selected.enSound} (BN: ${selected.bnSound})`}
                  </div>
                  <div className="text-xs text-[var(--text-muted)]">
                    {lang === "bn" ? selected.tipBn : selected.tipEn}
                  </div>
                </div>
              </div>
              <div className="pt-1 text-sm text-[var(--text)]">
                <span className="font-bold text-emerald-700 dark:text-emerald-300">
                  {selected.word}
                </span>{" "}
                → <span className="font-semibold">{selected.wordPronBn}</span> (
                {lang === "bn" ? selected.wordMeaningBn : selected.wordMeaningEn})
              </div>
            </div>

            <button
              type="button"
              onClick={() => speakRu(selected.word)}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--brand)] px-4 py-2.5 text-xs font-bold text-[var(--on-brand)] shadow-sm transition hover:bg-[var(--brand-hover)] cursor-pointer"
            >
              <Volume2 className="h-4 w-4" />
              {lang === "bn" ? `শুনুন: ${selected.word}` : `Listen: ${selected.word}`}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Noun Picker */}
          <div className="flex flex-wrap gap-1.5">
            {NOUNS.map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() => setNounId(n.id)}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition cursor-pointer ${
                  nounId === n.id
                    ? "bg-emerald-600 text-white"
                    : "border border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)]"
                }`}
              >
                {n.label}
              </button>
            ))}
          </div>

          {/* 6 Case Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {CASE_ROWS.map((row, idx) => (
              <button
                key={row.caseId}
                type="button"
                onClick={() => setCaseIdx(idx)}
                className={`rounded-xl border p-2.5 text-left transition cursor-pointer ${
                  caseIdx === idx
                    ? "border-[var(--brand)] bg-[var(--brand)] text-[var(--on-brand)]"
                    : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text)] hover:border-[var(--brand)]"
                }`}
              >
                <div className="text-xs font-bold">{lang === "bn" ? row.bnName : row.ruName}</div>
                <div className="text-[11px] opacity-80">{row.question}</div>
              </button>
            ))}
          </div>

          {/* Case Output Card */}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
                {activeCase.ruName} · {activeForm.word}
              </div>
              <div className="text-lg font-extrabold text-[var(--text)]">
                {activeForm.sentence}
              </div>
              <div className="text-sm text-[var(--text-muted)]">
                <span className="font-semibold text-[var(--text)]">{activeForm.pronBn}</span> —{" "}
                {lang === "bn" ? activeForm.meaningBn : activeForm.meaningEn}
              </div>
            </div>

            <button
              type="button"
              onClick={() => speakRu(activeForm.sentence)}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--brand)] px-4 py-2.5 text-xs font-bold text-[var(--on-brand)] shadow-sm transition hover:bg-[var(--brand-hover)] cursor-pointer"
            >
              <Volume2 className="h-4 w-4" />
              {lang === "bn" ? "বাক্যটি শুনুন" : "Listen Sentence"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
