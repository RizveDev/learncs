-- SysLearn v2 — Supabase Postgres Schema with Row Level Security (RLS)
-- Run this once in your Supabase SQL Editor to enable cloud accounts & public /u/[username] profiles.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null check (char_length(username) >= 3),
  display_name text not null default 'SysLearn Learner',
  bio text not null default '',
  target_role text not null default 'Systems & AI Security Engineer',
  is_public boolean not null default true,
  updated_at timestamptz not null default now()
);

create table if not exists public.lesson_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_slug text not null,
  status text not null check (status in ('learning', 'done', 'skip')),
  updated_at timestamptz not null default now(),
  primary key (user_id, lesson_slug)
);

create table if not exists public.exercise_attempts (
  user_id uuid not null references auth.users(id) on delete cascade,
  exercise_id text not null,
  tier text not null check (tier in ('Apprentice', 'Practitioner', 'Expert')),
  is_mystery boolean not null default false,
  passed boolean not null default false,
  attempts integer not null default 1,
  solved_at timestamptz,
  primary key (user_id, exercise_id)
);

create table if not exists public.project_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  project_slug text not null,
  github_url text not null default '',
  completed_steps text[] not null default '{}',
  completed boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, project_slug)
);

create table if not exists public.daily_activity (
  user_id uuid not null references auth.users(id) on delete cascade,
  activity_date date not null default current_date,
  actions_count integer not null default 1,
  primary key (user_id, activity_date)
);

create table if not exists public.problem_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  problem_slug text not null,
  solved boolean not null default false,
  bookmarked boolean not null default false,
  note text not null default '',
  updated_at timestamptz not null default now(),
  primary key (user_id, problem_slug)
);

-- Enable Row Level Security
alter table public.profiles enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.exercise_attempts enable row level security;
alter table public.project_progress enable row level security;
alter table public.daily_activity enable row level security;
alter table public.problem_progress enable row level security;

-- Profiles: public read when is_public = true, owner full write (separate policies avoid overlapping SELECT checks)
drop policy if exists "Public profiles viewable" on public.profiles;
create policy "Public profiles viewable" on public.profiles
  for select to anon, authenticated
  using (is_public = true or (select auth.uid()) = id);
drop policy if exists "Users manage own profile" on public.profiles;
drop policy if exists "Users insert own profile" on public.profiles;
create policy "Users insert own profile" on public.profiles
  for insert to authenticated
  with check ((select auth.uid()) = id);
drop policy if exists "Users update own profile" on public.profiles;
create policy "Users update own profile" on public.profiles
  for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);
drop policy if exists "Users delete own profile" on public.profiles;
create policy "Users delete own profile" on public.profiles
  for delete to authenticated
  using ((select auth.uid()) = id);

-- Progress tables: owner write, owner or public-profile read
drop policy if exists "Own lesson progress" on public.lesson_progress;
drop policy if exists "Public lesson progress read" on public.lesson_progress;
create policy "Lesson progress read" on public.lesson_progress
  for select to anon, authenticated
  using (
    (select auth.uid()) = user_id
    or exists (select 1 from public.profiles p where p.id = user_id and p.is_public = true)
  );
drop policy if exists "Own lesson progress insert" on public.lesson_progress;
create policy "Own lesson progress insert" on public.lesson_progress
  for insert to authenticated
  with check ((select auth.uid()) = user_id);
drop policy if exists "Own lesson progress update" on public.lesson_progress;
create policy "Own lesson progress update" on public.lesson_progress
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
drop policy if exists "Own lesson progress delete" on public.lesson_progress;
create policy "Own lesson progress delete" on public.lesson_progress
  for delete to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Own exercise attempts" on public.exercise_attempts;
drop policy if exists "Public exercise attempts read" on public.exercise_attempts;
create policy "Exercise attempts read" on public.exercise_attempts
  for select to anon, authenticated
  using (
    (select auth.uid()) = user_id
    or exists (select 1 from public.profiles p where p.id = user_id and p.is_public = true)
  );
drop policy if exists "Own exercise attempts insert" on public.exercise_attempts;
create policy "Own exercise attempts insert" on public.exercise_attempts
  for insert to authenticated
  with check ((select auth.uid()) = user_id);
drop policy if exists "Own exercise attempts update" on public.exercise_attempts;
create policy "Own exercise attempts update" on public.exercise_attempts
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
drop policy if exists "Own exercise attempts delete" on public.exercise_attempts;
create policy "Own exercise attempts delete" on public.exercise_attempts
  for delete to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Own project progress" on public.project_progress;
drop policy if exists "Public project progress read" on public.project_progress;
create policy "Project progress read" on public.project_progress
  for select to anon, authenticated
  using (
    (select auth.uid()) = user_id
    or exists (select 1 from public.profiles p where p.id = user_id and p.is_public = true)
  );
drop policy if exists "Own project progress insert" on public.project_progress;
create policy "Own project progress insert" on public.project_progress
  for insert to authenticated
  with check ((select auth.uid()) = user_id);
drop policy if exists "Own project progress update" on public.project_progress;
create policy "Own project progress update" on public.project_progress
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
drop policy if exists "Own project progress delete" on public.project_progress;
create policy "Own project progress delete" on public.project_progress
  for delete to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Own daily activity" on public.daily_activity;
drop policy if exists "Public daily activity read" on public.daily_activity;
create policy "Daily activity read" on public.daily_activity
  for select to anon, authenticated
  using (
    (select auth.uid()) = user_id
    or exists (select 1 from public.profiles p where p.id = user_id and p.is_public = true)
  );
drop policy if exists "Own daily activity insert" on public.daily_activity;
create policy "Own daily activity insert" on public.daily_activity
  for insert to authenticated
  with check ((select auth.uid()) = user_id);
drop policy if exists "Own daily activity update" on public.daily_activity;
create policy "Own daily activity update" on public.daily_activity
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
drop policy if exists "Own daily activity delete" on public.daily_activity;
create policy "Own daily activity delete" on public.daily_activity
  for delete to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Own problem progress" on public.problem_progress;
drop policy if exists "Public problem progress read" on public.problem_progress;
create policy "Problem progress read" on public.problem_progress
  for select to anon, authenticated
  using (
    (select auth.uid()) = user_id
    or exists (select 1 from public.profiles p where p.id = user_id and p.is_public = true)
  );
drop policy if exists "Own problem progress insert" on public.problem_progress;
create policy "Own problem progress insert" on public.problem_progress
  for insert to authenticated
  with check ((select auth.uid()) = user_id);
drop policy if exists "Own problem progress update" on public.problem_progress;
create policy "Own problem progress update" on public.problem_progress
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
drop policy if exists "Own problem progress delete" on public.problem_progress;
create policy "Own problem progress delete" on public.problem_progress
  for delete to authenticated
  using ((select auth.uid()) = user_id);

-- Explicit Data API grants (defense-in-depth alongside RLS)
grant usage on schema public to anon, authenticated;
grant select on public.profiles, public.lesson_progress, public.exercise_attempts, public.project_progress, public.daily_activity, public.problem_progress to anon, authenticated;
grant insert, update, delete on public.profiles, public.lesson_progress, public.exercise_attempts, public.project_progress, public.daily_activity, public.problem_progress to authenticated;
