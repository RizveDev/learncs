-- LearnCS — Full-Website Enterprise LMS Admin & CMS Migration (Phase 1+2+3)
-- Follow Supabase Postgres best practices:
--   - RLS enabled on every table
--   - `(select auth.uid())` in RLS policies
--   - Explicit indexes on all FKs and query filter columns
--   - Public read on published CMS records & site_settings; all mutations strictly via server `service_role`

-- 1. Upgrade public.profiles with RBAC roles (`learner` | `instructor` | `super_admin`), suspension, and last_seen_at
alter table public.profiles
  add column if not exists is_suspended boolean not null default false;
alter table public.profiles
  add column if not exists last_seen_at timestamptz default now();

-- Expand role constraint cleanly to support legacy 'admin' alongside 'super_admin' & 'instructor'
do $$
declare
  constraint_name text;
begin
  select c.conname into constraint_name
  from pg_constraint c
  join pg_class t on t.oid = c.conrelid
  join pg_namespace n on n.oid = t.relnamespace
  where n.nspname = 'public'
    and t.relname = 'profiles'
    and c.contype = 'c'
    and pg_get_constraintdef(c.oid) ilike '%role%';

  if constraint_name is not null then
    execute format('alter table public.profiles drop constraint %I', constraint_name);
  end if;
end $$;

alter table public.profiles
  add constraint profiles_role_check
  check (role in ('learner', 'instructor', 'admin', 'super_admin'));

create index if not exists idx_profiles_suspended on public.profiles (is_suspended);
create index if not exists idx_profiles_last_seen on public.profiles (last_seen_at desc);

-- 2. CMS Courses (DB Overlay + New Custom Courses)
create table if not exists public.cms_courses (
  slug text primary key,
  group_id text not null default 'languages',
  status text not null default 'published'
    check (status in ('published', 'blueprint', 'hidden')),
  is_featured boolean not null default false,
  sort_order integer not null default 100,
  data_json jsonb not null,
  updated_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now()
);

create index if not exists idx_cms_courses_status_order
  on public.cms_courses (status, sort_order);
create index if not exists idx_cms_courses_group
  on public.cms_courses (group_id);
create index if not exists idx_cms_courses_updated_by
  on public.cms_courses (updated_by);

-- 3. CMS Lessons (DB Overlay + New Custom Lessons)
create table if not exists public.cms_lessons (
  slug text primary key,
  course_slug text not null,
  stage_id integer not null default 1,
  status text not null default 'published'
    check (status in ('published', 'draft', 'hidden')),
  data_json jsonb not null,
  updated_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now()
);

create index if not exists idx_cms_lessons_course_status
  on public.cms_lessons (course_slug, status);
create index if not exists idx_cms_lessons_updated_by
  on public.cms_lessons (updated_by);

-- 4. CMS Projects (DB Overlay + New Guided Projects)
create table if not exists public.cms_projects (
  slug text primary key,
  status text not null default 'published'
    check (status in ('published', 'hidden')),
  data_json jsonb not null,
  updated_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now()
);

create index if not exists idx_cms_projects_status
  on public.cms_projects (status);
create index if not exists idx_cms_projects_updated_by
  on public.cms_projects (updated_by);

-- 5. Global Site Settings (Key-Value JSONB)
create table if not exists public.site_settings (
  key text primary key,
  value_json jsonb not null,
  updated_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now()
);

create index if not exists idx_site_settings_updated_by
  on public.site_settings (updated_by);

-- 6. Admin Audit Logs (Server-Only, Immutable Trail)
create table if not exists public.admin_audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references auth.users(id) on delete set null,
  actor_email text not null,
  action text not null,
  entity_type text not null,
  entity_id text not null,
  diff_summary text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists idx_admin_audit_logs_created_at
  on public.admin_audit_logs (created_at desc);
create index if not exists idx_admin_audit_logs_actor_id
  on public.admin_audit_logs (actor_id);
create index if not exists idx_admin_audit_logs_entity
  on public.admin_audit_logs (entity_type, entity_id);

-- ============================================================================
-- Row Level Security (RLS)
-- ============================================================================
alter table public.cms_courses enable row level security;
alter table public.cms_lessons enable row level security;
alter table public.cms_projects enable row level security;
alter table public.site_settings enable row level security;
alter table public.admin_audit_logs enable row level security;

-- Public read for published CMS content
drop policy if exists "Public read published cms_courses" on public.cms_courses;
create policy "Public read published cms_courses" on public.cms_courses
  for select to anon, authenticated
  using (status <> 'hidden');

drop policy if exists "Public read published cms_lessons" on public.cms_lessons;
create policy "Public read published cms_lessons" on public.cms_lessons
  for select to anon, authenticated
  using (status = 'published');

drop policy if exists "Public read published cms_projects" on public.cms_projects;
create policy "Public read published cms_projects" on public.cms_projects
  for select to anon, authenticated
  using (status = 'published');

drop policy if exists "Public read site_settings" on public.site_settings;
create policy "Public read site_settings" on public.site_settings
  for select to anon, authenticated
  using (true);

-- admin_audit_logs: ZERO anon/authenticated policies (strictly service_role only!)

-- Explicit Data API grants (defense-in-depth alongside RLS)
grant select on public.cms_courses, public.cms_lessons, public.cms_projects, public.site_settings to anon, authenticated;
revoke all on public.admin_audit_logs from anon, authenticated;
