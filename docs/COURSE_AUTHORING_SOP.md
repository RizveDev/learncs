# LearnCS Course Authoring & Zero-Gap Content SOP

এই ডকুমেন্টটি LearnCS ওয়েবসাইটে যেকোনো নতুন কোর্স যোগ, আউটলাইন রিউরগানাইজ এবং অনলাইন রিসার্চ + লোকাল EBooks থেকে জিরো-গ্যাপ বাংলা ও ইংরেজি কন্টেন্ট লেখার স্থায়ী নিয়মাবলি।

*(এটি অটো-ডিসকভারযোগ্য এজেন্ট স্কিল হিসেবেও সেভ করা আছে: [`.agents/skills/learncs-course-authoring/SKILL.md`](../.agents/skills/learncs-course-authoring/SKILL.md))*

## ১. ৭-স্তরের রিয়েল লার্নিং স্ট্রাকচার (Zero → Top 1%)

1. **Absolute Zero (`L0–L1`):** সহজ বাংলা উপমা, সেটআপ, প্রথম `Hello World` / ১৫–৩০ মিনিটের Boring Starter।
2. **Core Foundation (`L2`):** মূল কনসেপ্ট, সিনট্যাক্স, বেসিক ডেটা মডেল ও প্রথম সাধারণ এরর।
3. **Builder / Junior (`L3`):** *Recognizing → Producing* — খালি এডিটরে নিজে লেখা ও ডিবাগিং হ্যাবিট।
4. **Practical / Mid (`L4`):** রিয়েল API/লাইব্রেরি, টেস্ট, সিকিউরিটি ও DB/নেটওয়ার্ক ইন্টিগ্রেশন।
5. **Production / Senior (`L5`):** P99 ল্যাটেন্সি, কনকারেন্সি, Retry/Backoff/Idempotency, Diagnose-First ফাঁদ।
6. **Scale / Staff (`L6–L7`):** ডিস্ট্রিবিউটেড স্কেলিং, কেস স্টাডি, Observability ও নিরাপদ রোলআউট।
7. **Principal / Fellow (`L8–L9+`):** ইঞ্জিন ইন্টারনালস, ADR/War-Room ট্রেড-অফ, খরচ বনাম নির্ভরযোগ্যতা।

## ২. কঠোর রিসার্চ নিয়ম (AI নিজের মনগড়া কিছু লিখবে না!)

প্রতিটি টপিক বা লেসন লেখার আগে **অবশ্যই ৩ ধরনের নির্ভরযোগ্য সোর্স** দেখে ক্রস-চেক করে লিখতে হবে — শুধু AI-এর স্মৃতি বা অনুমান থেকে কোনো কন্টেন্ট লেখা **সম্পূর্ণ নিষিদ্ধ**:

1. **অনলাইন অফিশিয়াল ডক্স ও RFC/Specs (সর্বশেষ ২০২৬/২০২৭):** `postgresql.org`, `kubernetes.io`, `grpc.io`, `redis.io`, `developer.mozilla.org`, `docs.docker.com`, `sre.google` ইত্যাদি।
2. **বই (লোকাল EBooks + অনলাইন ফ্রি/স্ট্যান্ডার্ড বই):** `d:\Personal\EBooks\knowledge-index\` (`DDIA`, `OSTEP`, `APUE`, `Database Internals` ইত্যাদি) এবং `System Design Primer`, `Google SRE Book`, `The Rust Book`, `Modern C` ইত্যাদি — অধ্যায়/পৃষ্ঠাসহ।
3. **টপ ইঞ্জিনিয়ারিং ওয়েবসাইট ও বাস্তব প্রোডাকশন আর্টিকেল/ব্লগ:** `algomaster.io`, `roadmap.sh`, `martinfowler.com`, `microservices.io`, `uber.com/blog`, `netflixtechblog`, `blog.cloudflare.com`, `stripe.com/blog`, `aws.amazon.com/architecture` ইত্যাদি — বাস্তব আউটেজ, স্কেলিং ফাঁদ ও এজ-কেস সংগ্রহের জন্য।
4. **গ্যাপ ম্যাট্রিক্স ও সোর্স সাইটেশন:**
   - `src/data/topics.ts` ও `src/data/courses.ts`-এর সাথে মিলিয়ে `Already Covered` / `Shallow` / `Missing` আলাদা করো — ডুপ্লিকেট নয়, শুধু আসল গ্যাপ লেখো।
   - প্রতিটি লেসনের `furtherReading`-এ আসল, যাচাইকৃত URL ও বইয়ের নাম/অধ্যায় যুক্ত করতে হবে (কোনো ভুয়া URL বা পেওয়াল্ড কন্টেন্ট অনুমান করে লেখা যাবে না!)।

## ৩. লেসন ফরম্যাট (`deepChapter`) ও Tricky Interview + Real-World প্রশ্ন

প্রতিটি লেসনে সহজ **বাংলা উপমা আগে** + এই ক্রম বাধ্যতামূলক:
- **Pre-Flight Primer** → **Naive Attempt** (বিগিনারের বাস্তব ভুল ও কেন ভাঙে) → **Micro-Steps**
- **Predict Puzzle (Tricky প্রশ্ন #1):** ভিজ্যুয়ালাইজার দেখার আগেই চমকপ্রদ ইন্টারভিউ/এজ-কেস প্রশ্ন!
- **Interactive Visualizer** → **Code Tabs** (`codeMode` অনুযায়ী)
- **Diagnose-First Error Traps (বাস্তব প্রোডাকশন বাগ):** ফিক্স লুকানো থাকবে; আগে কারণ অনুমান (race condition, retry storm, timeout, silent corruption, security bypass)।
- **Senior Deep Dive + Decision Table + Interview Follow-Up:** `Mid / Senior / Staff+` লেভেলে ইন্টারভিউয়াররা যেসব **tricky follow-up** জিজ্ঞেস করে (*"ধাপ ২ আর ৩-এর মাঝখানে ক্র্যাশ করলে কী হবে?"*, *"১০x ট্রাফিক বাড়লে কী ভাঙবে?"*)।
- **Practice Prompt + `variationTwists`:** ৬-ধাপের প্র্যাকটিস লুপ + Socratic AI প্রম্পট।
- **Tricky Scenario-Based SM-2 Quizzes:** ইউনিক `quiz.id`; কোনো সহজ মুখস্থ সংজ্ঞা প্রশ্ন নয় — প্রতিটি কুইজ হবে **ইন্টারভিউ ও রিয়েল-ওয়ার্ল্ড ডিবাগিং সিনারিও**!
- **Further Reading:** আসল অফিশিয়াল ডক্স, বই ও টপ আর্টিকেলের যাচাইকৃত লিংক।

## ৪. কোডবেস ওয়্যারিং চেকলিস্ট

- `src/data/lessons/<domain>/<topic>.ts` → `src/data/lessons/index.ts` (পুরোনো লাইভ slug কখনো ডিলিট/রিনেম করবে না!)
- `src/data/courses.ts` / `src/data/catalogCourses.ts` (`contentStatus: "complete"` ব্যবহার করো, `"live"` নয়)
- `src/data/curriculum.ts` (বৈধ `stageId`) ও `src/data/topics.ts`
- নতুন ভিজ্যুয়ালাইজার হলে: `src/types/content.ts` (`VisualizerId`) ↔ `src/components/visualizers/VisualizerRegistry.tsx` (১:১ প্যারিটি)
- `src/data/exercises<Domain>.ts` → `src/data/exercises.ts` (**Apprentice / Practitioner / Expert** — বাস্তব আউটেজ/ইন্টারভিউ কার্ভবল `mysteryHint` সহ!)
- `src/data/microBuilds.ts` (কমপক্ষে **১–৩টি ১৫–৪৫ মিনিটের Boring Starters**)

## ৫. বাধ্যতামূলক ভেরিফিকেশন

```powershell
cd d:\Personal\learncs
npx tsc --noEmit
npx eslint <modified-files>
node scripts/audit-content.mjs --no-solutions   # PASS - 0 issues
npm run build
```
এরপর `http://localhost:3100/`-এ লাইভ ব্রাউজার QA (`0 console error`, `0 4xx/5xx error`, Light + Dark Mode কনট্রাস্ট)।
