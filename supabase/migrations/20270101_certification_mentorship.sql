-- LearnCS — Certification, Anti-Cheat Exam Engine, Mentorship & Admin Panel Migration
-- Follow Supabase Postgres best practices:
--   - RLS enabled on every table
--   - `(select auth.uid())` in RLS policies (evaluated once per query)
--   - Explicit indexes on all FKs and query filter columns
--   - ZERO public SELECT policies on `exam_questions` so `correct_index` is strictly server-only

-- 1. Extend existing profiles with role column
alter table public.profiles
  add column if not exists role text not null default 'learner'
  check (role in ('learner', 'admin'));

create index if not exists idx_profiles_role on public.profiles (role);

-- 2. Per-course Exam Configuration
create table if not exists public.exam_configs (
  course_slug text primary key,
  is_enabled boolean not null default true,
  question_count integer not null default 35 check (question_count between 5 and 100),
  pass_percent integer not null default 75 check (pass_percent between 40 and 100),
  duration_minutes integer not null default 35 check (duration_minutes between 5 and 180),
  min_course_progress_percent integer not null default 80 check (min_course_progress_percent between 0 and 100),
  cooldown_hours integer not null default 12 check (cooldown_hours between 0 and 168),
  max_tab_switches integer not null default 5 check (max_tab_switches between 1 and 50),
  pro_interview_price_bdt integer not null default 1500 check (pro_interview_price_bdt >= 0),
  pro_interview_price_usd integer not null default 19 check (pro_interview_price_usd >= 0),
  updated_at timestamptz not null default now()
);

-- 3. Server-Only Exam Question Bank
-- CRITICAL SECURITY: RLS is enabled with ZERO anon/authenticated SELECT policies.
-- Only server-side Next.js Route Handlers using `service_role` can read or mutate this table.
create table if not exists public.exam_questions (
  id uuid primary key default gen_random_uuid(),
  course_slug text not null,
  module_tag text not null default 'Core',
  difficulty text not null default 'Practitioner'
    check (difficulty in ('Apprentice', 'Practitioner', 'Expert')),
  question_bn text not null,
  question_en text not null,
  options_json jsonb not null,
  correct_index smallint not null check (correct_index >= 0),
  explanation_bn text not null default '',
  explanation_en text not null default '',
  code_lang text,
  code_snippet text,
  is_active boolean not null default true,
  source_ref text unique,
  created_at timestamptz not null default now()
);

create index if not exists idx_exam_questions_course_active_diff
  on public.exam_questions (course_slug, is_active, difficulty);
create index if not exists idx_exam_questions_created_at
  on public.exam_questions (created_at desc);

-- 4. Exam Attempts (Tracks seen questions, option shuffles, timers, tab switches & score)
create table if not exists public.exam_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  recipient_name text not null default 'LearnCS Learner',
  course_slug text not null,
  question_ids uuid[] not null default '{}',
  option_shuffles jsonb not null default '{}'::jsonb,
  answers_json jsonb not null default '{}'::jsonb,
  score_percent smallint not null default 0,
  correct_count integer not null default 0,
  total_questions integer not null default 0,
  pass_percent smallint not null default 75,
  passed boolean not null default false,
  tab_switch_count integer not null default 0,
  status text not null default 'in_progress'
    check (status in ('in_progress', 'submitted', 'expired', 'flagged')),
  started_at timestamptz not null default now(),
  expires_at timestamptz not null,
  submitted_at timestamptz
);

create index if not exists idx_exam_attempts_user_course_started
  on public.exam_attempts (user_id, course_slug, started_at desc);
create index if not exists idx_exam_attempts_course_status
  on public.exam_attempts (course_slug, status);

-- 5. Verified Certificates (Tier 1 Free Online Exam + Tier 2 Paid Live Zoom Gold Seal)
create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  cert_code text unique not null,
  user_id uuid references auth.users(id) on delete set null,
  recipient_name text not null,
  recipient_email text,
  course_slug text not null,
  tier text not null default 'free_exam'
    check (tier in ('free_exam', 'paid_live_interview')),
  exam_attempt_id uuid references public.exam_attempts(id) on delete set null,
  score_percent smallint not null default 0 check (score_percent between 0 and 100),
  interviewer_name text,
  interview_notes text,
  zoom_verified_at timestamptz,
  status text not null default 'active'
    check (status in ('active', 'revoked')),
  revoke_reason text,
  issued_at timestamptz not null default now()
);

create index if not exists idx_certificates_cert_code on public.certificates (cert_code);
create index if not exists idx_certificates_user_id on public.certificates (user_id);
create index if not exists idx_certificates_course_tier on public.certificates (course_slug, tier);
create index if not exists idx_certificates_exam_attempt_id on public.certificates (exam_attempt_id);

-- 6. Mentorship & Paid Live Zoom Interview Plans
create table if not exists public.mentorship_plans (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title_bn text not null,
  title_en text not null,
  description_bn text not null,
  description_en text not null,
  plan_type text not null default 'mentorship'
    check (plan_type in ('mentorship', 'live_interview_cert')),
  duration_label_bn text not null,
  duration_label_en text not null,
  price_bdt integer not null default 1000 check (price_bdt >= 0),
  price_usd integer not null default 12 check (price_usd >= 0),
  features_json jsonb not null default '[]'::jsonb,
  cal_link text,
  is_active boolean not null default true,
  sort_order integer not null default 10,
  created_at timestamptz not null default now()
);

create index if not exists idx_mentorship_plans_active_order
  on public.mentorship_plans (is_active, sort_order);

-- 7. Mentorship & Live Interview Bookings (Hybrid bKash/Nagad/Bank TrxID + Admin Approval)
create table if not exists public.mentorship_bookings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  plan_id uuid not null references public.mentorship_plans(id) on delete restrict,
  course_slug text,
  full_name text not null,
  email text not null,
  whatsapp_or_phone text not null,
  goal_note text not null default '',
  payment_method text not null default 'bkash'
    check (payment_method in ('bkash', 'nagad', 'bank', 'sslcommerz', 'free')),
  trx_id text not null default '',
  sender_number text not null default '',
  amount_paid integer not null default 0 check (amount_paid >= 0),
  currency text not null default 'BDT' check (currency in ('BDT', 'USD')),
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'scheduled', 'completed', 'rejected')),
  meeting_url text,
  scheduled_at timestamptz,
  admin_notes text,
  created_at timestamptz not null default now()
);

create index if not exists idx_mentorship_bookings_user_id on public.mentorship_bookings (user_id);
create index if not exists idx_mentorship_bookings_plan_id on public.mentorship_bookings (plan_id);
create index if not exists idx_mentorship_bookings_status_created
  on public.mentorship_bookings (status, created_at desc);

-- 8. Right-Rail Promo Banners (W3Schools-Style Monetization & Mentorship Rail)
create table if not exists public.promo_banners (
  id uuid primary key default gen_random_uuid(),
  placement text not null default 'course_right_rail'
    check (placement in ('course_right_rail', 'lesson_right_rail', 'course_footer')),
  target_course_slug text,
  badge_bn text not null,
  badge_en text not null,
  title_bn text not null,
  title_en text not null,
  body_bn text not null,
  body_en text not null,
  cta_label_bn text not null,
  cta_label_en text not null,
  cta_href text not null,
  accent text not null default 'emerald'
    check (accent in ('emerald', 'amber', 'navy')),
  is_active boolean not null default true,
  priority integer not null default 10,
  created_at timestamptz not null default now()
);

create index if not exists idx_promo_banners_active_priority
  on public.promo_banners (is_active, placement, priority);

-- ============================================================================
-- Row Level Security (RLS)
-- ============================================================================
alter table public.exam_configs enable row level security;
alter table public.exam_questions enable row level security;
alter table public.exam_attempts enable row level security;
alter table public.certificates enable row level security;
alter table public.mentorship_plans enable row level security;
alter table public.mentorship_bookings enable row level security;
alter table public.promo_banners enable row level security;

-- exam_configs: public read so course pages know exam rules
drop policy if exists "Exam configs public read" on public.exam_configs;
create policy "Exam configs public read" on public.exam_configs
  for select to anon, authenticated
  using (true);

-- exam_questions: ZERO policies for anon/authenticated! Strictly service_role only.

-- exam_attempts: users can view only their own attempts (mutations happen via service_role API)
drop policy if exists "Own exam attempts read" on public.exam_attempts;
create policy "Own exam attempts read" on public.exam_attempts
  for select to authenticated
  using ((select auth.uid()) = user_id);

-- certificates: public read for active certificates (for /verify/[code]), owner can also read own
drop policy if exists "Public active certificates read" on public.certificates;
create policy "Public active certificates read" on public.certificates
  for select to anon, authenticated
  using (status = 'active' or (select auth.uid()) = user_id);

-- mentorship_plans: public read for active plans
drop policy if exists "Public active mentorship plans read" on public.mentorship_plans;
create policy "Public active mentorship plans read" on public.mentorship_plans
  for select to anon, authenticated
  using (is_active = true);

-- mentorship_bookings: authenticated users can read their own bookings
drop policy if exists "Own mentorship bookings read" on public.mentorship_bookings;
create policy "Own mentorship bookings read" on public.mentorship_bookings
  for select to authenticated
  using ((select auth.uid()) = user_id);

-- promo_banners: public read for active banners
drop policy if exists "Public active promo banners read" on public.promo_banners;
create policy "Public active promo banners read" on public.promo_banners
  for select to anon, authenticated
  using (is_active = true);

-- Explicit Data API grants (defense-in-depth alongside RLS)
grant usage on schema public to anon, authenticated;
grant select on public.exam_configs, public.certificates, public.mentorship_plans, public.promo_banners to anon, authenticated;
grant select on public.exam_attempts, public.mentorship_bookings to authenticated;
revoke all on public.exam_questions from anon, authenticated;

-- ============================================================================
-- Seed Default Mentorship Plans (3 Plans — Idempotent)
-- ============================================================================
insert into public.mentorship_plans (
  slug, title_bn, title_en, description_bn, description_en,
  plan_type, duration_label_bn, duration_label_en,
  price_bdt, price_usd, features_json, cal_link, is_active, sort_order
) values
(
  'career-roadmap-audit',
  '১-অন-১ ক্যারিয়ার ও রোডম্যাপ অডিট',
  '1-on-1 Career & Roadmap Audit',
  'তোমার CV, GitHub প্রোফাইল ও বর্তমান স্কিল যাচাই করে পরবর্তী ৬ মাসের বাস্তবসম্মত ইঞ্জিনিয়ারিং রোডম্যাপ তৈরি করে দেওয়া হবে।',
  'Live review of your CV, GitHub portfolio, and current skill level with a tailored 6-month engineering roadmap.',
  'mentorship',
  '৪৫ মিনিট · লাইভ Zoom',
  '45 min · Live Zoom',
  1000,
  12,
  '[
    {"bn": "৪৫ মিনিট ১-অন-১ লাইভ Zoom সেশন", "en": "45-minute 1-on-1 live Zoom session"},
    {"bn": "CV, GitHub ও প্রোজেক্ট আর্কিটেকচার রিভিউ", "en": "CV, GitHub & project architecture audit"},
    {"bn": "কাস্টম ৬-মাসের স্টাডি ও ইন্টারভিউ রোডম্যাপ", "en": "Custom 6-month study & interview roadmap"},
    {"bn": "সেশনের পরে লিখিত অ্যাকশন-প্ল্যান নোট", "en": "Written action-plan summary after the call"}
  ]'::jsonb,
  null,
  true,
  1
),
(
  'monthly-engineering-mentorship',
  'মাসিক ১-অন-১ ইঞ্জিনিয়ারিং মেন্টরশিপ',
  'Monthly 1-on-1 Engineering Mentorship',
  'প্রতি সপ্তাহে লাইভ ১-অন-১ কল, কোড ও PR রিভিউ, সিস্টেম ডিজাইন মক ইন্টারভিউ এবং ডাইরেক্ট WhatsApp/Discord গাইডেন্স।',
  'Weekly live 1-on-1 coaching calls, deep code/PR reviews, system design mock interviews, and direct async guidance.',
  'mentorship',
  '৪টি সাপ্তাহিক কল · ১ মাস',
  '4 Weekly Calls · 1 Month',
  5000,
  59,
  '[
    {"bn": "প্রতি সপ্তাহে ১টি করে মাসে ৪টি লাইভ Zoom কল", "en": "4 live weekly Zoom mentorship calls per month"},
    {"bn": "রিয়েল প্রোজেক্ট কোড রিভিউ ও PR ফিডব্যাক", "en": "Hands-on project code review & PR feedback"},
    {"bn": "DSA ও System Design মক ইন্টারভিউ প্র্যাকটিস", "en": "DSA & System Design mock interview drills"},
    {"bn": "সরাসরি প্রাইভেট WhatsApp/Discord সাপোর্ট", "en": "Direct private WhatsApp/Discord support"}
  ]'::jsonb,
  null,
  true,
  2
),
(
  'live-interview-cert',
  'লাইভ Zoom ইন্টারভিউ ও প্রো গোল্ড সার্টিফিকেট',
  'Live Zoom Interview & Pro Gold Certificate',
  'অনলাইন এক্সামের পর সরাসরি লাইভ Zoom টেকনিক্যাল ইন্টারভিউ ও প্রোক্টরড অ্যাসেসমেন্ট — পাস করলে গোল্ড সিল ভেরিফায়েড সার্টিফিকেট।',
  'Proctored live Zoom technical interview & deep code defense after the online exam — earn the Gold Seal Verified Certificate.',
  'live_interview_cert',
  '৪৫ মিনিট · লাইভ প্রোক্টরড ইন্টারভিউ',
  '45 min · Live Proctored Interview',
  1500,
  19,
  '[
    {"bn": "৪৫ মিনিট লাইভ Zoom টেকনিক্যাল ও কোড ডিফেন্স ইন্টারভিউ", "en": "45-min live Zoom technical & code defense interview"},
    {"bn": "প্রিমিয়াম গোল্ড সিল সার্টিফিকেট (/verify/[code])", "en": "Premium Gold Seal Certificate (/verify/[code])"},
    {"bn": "ইন্টারভিউয়ার স্কোর ও বিস্তারিত স্কিল ফিডব্যাক রিপোর্ট", "en": "Interviewer score & written technical feedback"},
    {"bn": "LinkedIn ভেরিফিকেশন + Open Badges 3.0 JSON-LD", "en": "LinkedIn verification + Open Badges 3.0 JSON-LD"}
  ]'::jsonb,
  null,
  true,
  3
)
on conflict (slug) do nothing;

-- ============================================================================
-- Seed Default Right-Rail Promo Banners (3 Banners — Idempotent)
-- ============================================================================
insert into public.promo_banners (
  placement, target_course_slug, badge_bn, badge_en,
  title_bn, title_en, body_bn, body_en,
  cta_label_bn, cta_label_en, cta_href, accent, is_active, priority
)
select * from (
  values
    (
      'course_right_rail',
      null::text,
      '১-অন-১ মেন্টরশিপ',
      '1-ON-1 MENTORSHIP',
      'সিনিয়র ইঞ্জিনিয়ারের সাথে সরাসরি গাইডেন্স নাও',
      'Accelerate with 1-on-1 Engineering Mentorship',
      'কোর্স ১০০% ফ্রি। রোডম্যাপ অডিট, কোড রিভিউ ও ইন্টারভিউ প্রিপারেশনের জন্য লাইভ মেন্টরশিপ বুক করো।',
      'Courses stay 100% free. Book live 1-on-1 coaching for roadmap audits, PR reviews & interview prep.',
      'মেন্টরশিপ দেখো',
      'Explore Mentorship',
      '/mentorship',
      'emerald',
      true,
      1
    ),
    (
      'course_right_rail',
      null::text,
      'গোল্ড সিল সার্টিফিকেট',
      'GOLD SEAL CERT',
      'লাইভ Zoom ইন্টারভিউ ভেরিফায়েড সার্টিফিকেট',
      'Earn the Live Zoom Interview Gold Seal',
      'রিক্রুটারদের কাছে দক্ষতা প্রমাণ করো — লাইভ প্রোক্টরড ইন্টারভিউ পাস করে গোল্ড সিল সার্টিফিকেট নাও।',
      'Stand out to recruiters with a live proctored Zoom technical interview & Gold Seal verification.',
      'স্লট বুক করো',
      'Book Live Interview',
      '/mentorship?plan=live-interview-cert',
      'amber',
      true,
      2
    ),
    (
      'course_right_rail',
      null::text,
      'ফ্রি ভেরিফায়েড এক্সাম',
      'FREE FINAL EXAM',
      'অনলাইন এক্সাম দিয়ে ফ্রি সার্টিফিকেট নাও',
      'Pass the Final Exam, Get Certified Free',
      '৮০% লেসন শেষ করে ৩৫টি র‍্যান্ডম MCQ এক্সামে ৭৫%+ স্কোর করো — QR ও Open Badges 3.0 সার্টিফিকেট ফ্রি!',
      'Complete 80% of lessons and score 75%+ on 35 randomized MCQs for a free QR + OBv3 certificate.',
      'ফাইনাল এক্সাম দাও',
      'Take Final Exam',
      '/courses/{{courseSlug}}/exam',
      'navy',
      true,
      3
    )
) as seed(
  placement, target_course_slug, badge_bn, badge_en,
  title_bn, title_en, body_bn, body_en,
  cta_label_bn, cta_label_en, cta_href, accent, is_active, priority
)
where not exists (select 1 from public.promo_banners limit 1);
