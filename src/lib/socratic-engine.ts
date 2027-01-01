export type SocraticContextType = "lesson" | "war-room";

export interface SocraticRequest {
  contextType: SocraticContextType;
  contextTitle: string;
  contextSummary?: string;
  step: number; // 1..4
  userThought?: string;
  lang: "bn" | "en";
}

export interface SocraticReply {
  step: number;
  totalSteps: 4;
  phaseLabel: string;
  question: string;
  feedback: string;
  microTip: string;
  mode: "guided-local" | "live-ai";
}

const TOTAL_STEPS = 4 as const;

export function buildSocraticStep(req: SocraticRequest): SocraticReply {
  const step = Math.max(1, Math.min(4, Math.round(req.step || 1)));
  const title = req.contextTitle.trim() || (req.lang === "bn" ? "এই টপিকটি" : "this topic");
  const thought = (req.userThought ?? "").trim();
  const hasThought = thought.length >= 4;

  const isWarRoom = req.contextType === "war-room";

  if (req.lang === "bn") {
    const feedback = hasThought
      ? `ভালো চিন্তা! তুমি উল্লেখ করেছ: "${thought.slice(0, 120)}${thought.length > 120 ? "…" : ""}"। এখন এই অনুমানটিকে নিচের প্রশ্নটি দিয়ে একটু যাচাই করে দেখো:`
      : "সরাসরি উত্তর দেখার আগে নিজের মাথায় একটি সংক্ষিপ্ত ধারণা তৈরি করো — এটিকে বলে Generation Effect, যা স্মৃতি দীর্ঘস্থায়ী করে।";

    if (step === 1) {
      return {
        step,
        totalSteps: TOTAL_STEPS,
        phaseLabel: "ধাপ ১/৪ · সমস্যা স্পষ্ট করো (Clarify)",
        question: isWarRoom
          ? `"${title}" আউটেজে ঠিক কোন ইনভ্যারিয়েন্ট বা প্রতিশ্রুতি (contract) ভেঙে গেছে বলে তোমার মনে হচ্ছে — এবং কোন তথ্যটি তোমাকে সবচেয়ে বেশি অবাক করেছে?`
          : `"${title}" আসলে কোন বাস্তব সমস্যাটির সমাধান করে? যদি এই কনসেপ্টটি না থাকত, তবে কোড বা সিস্টেমে ঠিক কী ভেঙে পড়ত?`,
        feedback,
        microTip: "এক লাইনে তোমার নিজের ভাষায় লেখো — জটিল শব্দের দরকার নেই।",
        mode: "guided-local",
      };
    }

    if (step === 2) {
      return {
        step,
        totalSteps: TOTAL_STEPS,
        phaseLabel: "ধাপ ২/৪ · প্রমাণ ও কনস্ট্রেইন্ট দেখো (Evidence)",
        question: isWarRoom
          ? "মেট্রিক ও লগের দিকে তাকিয়ে বলো: সিস্টেমে কি কোনো এরর/ক্র্যাশ দেখা যাচ্ছে, নাকি সব 'ঠিক' দেখিয়েও ভেতরে ভুল ডাটা বা দেরি হচ্ছে? এই তফাতটি তোমাকে কোন লেয়ারের দিকে ইঙ্গিত করছে?"
          : `"${title}" কাজ করার সময় সবচেয়ে বড় ২টি সীমাবদ্ধতা বা edge case কী কী হতে পারে (যেমন: null/empty ইনপুট, concurrency, memory বা latency)?`,
        feedback,
        microTip: "আন্দাজে ফিক্স না করে সবসময় Observable Evidence খুঁজবে।",
        mode: "guided-local",
      };
    }

    if (step === 3) {
      return {
        step,
        totalSteps: TOTAL_STEPS,
        phaseLabel: "ধাপ ৩/৪ · হাইপোথিসিস ও ট্রেড-অফ (Hypothesis)",
        question: isWarRoom
          ? "যদি তুমি এখন অন-কল ইঞ্জিনিয়ার হতে, তবে কোন ছোট ও নিরাপদ পরিবর্তনটি প্রথমে করতে? সেই পরিবর্তনের সম্ভাব্য সাইড-ইফেক্ট (যেমন: latency বেড়ে যাওয়া বা lock contention) কী হতে পারে?"
          : "এখন যদি তোমার নিজের কোনো প্রজেক্টে এটি ব্যবহার করতে হয়, তবে কোন বিকল্প উপায়টির সাথে তুলনা করবে — এবং কোন পরিস্থিতিতে এটি ব্যবহার করা **উচিত নয়**?",
        feedback,
        microTip: "ভালো ইঞ্জিনিয়ার শুধু 'কাজ করে' তা দেখে না, ট্রেড-অফও হিসাব করে।",
        mode: "guided-local",
      };
    }

    return {
      step: 4,
      totalSteps: TOTAL_STEPS,
      phaseLabel: "ধাপ ৪/৪ · যাচাই ও দীর্ঘমেয়াদি রিকল (Verify & Recall)",
      question: isWarRoom
        ? "আউটেজ মিটিয়ে ফেলার পর ভবিষ্যতে এটি যেন আর কখনো না ঘটে, সেজন্য কোন ১টি অটোমেটেড টেস্ট, কনস্ট্রেইন্ট বা অ্যালার্ট তুমি সিস্টেমে যোগ করবে?"
        : "১ সপ্তাহ পর যদি তোমাকে কাউকে মাত্র ২ বাক্যে এটি বোঝাতে হয়, তবে কী উদাহরণ দিয়ে বোঝাবে? এবার লেসন/ওয়ার-রুমের মূল ব্যাখ্যার সাথে নিজের ধারণাটি মিলিয়ে নাও!",
      feedback,
      microTip: "সফল! নিজের ভাষায় সারসংক্ষেপ তৈরি করাই হলো Mastery-এর আসল প্রমাণ।",
      mode: "guided-local",
    };
  }

  // English path
  const feedback = hasThought
    ? `Solid reasoning! You noted: "${thought.slice(0, 120)}${thought.length > 120 ? "…" : ""}". Now pressure-test that assumption with the next question:`
    : "Try writing a 1-line guess before looking up the answer — this leverages the Generation Effect for stronger retention.";

  if (step === 1) {
    return {
      step,
      totalSteps: TOTAL_STEPS,
      phaseLabel: "Step 1/4 · Clarify the Problem",
      question: isWarRoom
        ? `In "${title}", which exact system invariant or guarantee broke — and what single detail in the alert surprised you the most?`
        : `What real-world pain point does "${title}" solve? If it didn't exist, what specific failure would happen first?`,
      feedback,
      microTip: "Keep it to one plain sentence in your own words.",
      mode: "guided-local",
    };
  }

  if (step === 2) {
    return {
      step,
      totalSteps: TOTAL_STEPS,
      phaseLabel: "Step 2/4 · Inspect Evidence & Constraints",
      question: isWarRoom
        ? "Looking at the metrics and logs: is the system loudly failing, or silently returning wrong results with zero errors? Which layer does that narrow down?"
        : `What are the top two edge cases or constraints for "${title}" (e.g., concurrency, memory bounds, empty inputs, or latency)?`,
      feedback,
      microTip: "Diagnose from observable evidence before jumping to fixes.",
      mode: "guided-local",
    };
  }

  if (step === 3) {
    return {
      step,
      totalSteps: TOTAL_STEPS,
      phaseLabel: "Step 3/4 · Form a Hypothesis & Trade-offs",
      question: isWarRoom
        ? "If you were on call right now, what is the smallest safe change you would try first — and what downside (lock contention, latency, cost) could it introduce?"
        : "Compare this approach against one alternative: when would you explicitly choose NOT to use it in production?",
      feedback,
      microTip: "Senior engineering is judging trade-offs, not memorizing one trick.",
      mode: "guided-local",
    };
  }

  return {
    step: 4,
    totalSteps: TOTAL_STEPS,
    phaseLabel: "Step 4/4 · Verify & Recall",
    question: isWarRoom
      ? "Once mitigated, what single automated test, DB constraint, or alert would prevent this exact incident from ever recurring silently?"
      : "How would you explain this concept in 2 sentences to a teammate a week from now? Compare your notes with the official explanation!",
    feedback,
    microTip: "Done! Explaining it back proves real comprehension.",
    mode: "guided-local",
  };
}
