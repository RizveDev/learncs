-- KarmoLabs Studio — Client Service / Project Requests
-- Strict privacy: ZERO anon/authenticated read policies (admin/service_role only)

create table if not exists public.service_requests (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  company text not null default '',
  service_type text not null,
  budget text not null default '',
  timeline text not null default '',
  project_brief text not null,
  status text not null default 'new'
    check (status in ('new', 'reviewing', 'quoted', 'in_progress', 'completed', 'archived')),
  admin_notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_service_requests_status_created
  on public.service_requests (status, created_at desc);

create index if not exists idx_service_requests_email
  on public.service_requests (email);

alter table public.service_requests enable row level security;

-- Revoke direct client access; inserts & admin management flow through server API routes
revoke all on public.service_requests from anon, authenticated;
