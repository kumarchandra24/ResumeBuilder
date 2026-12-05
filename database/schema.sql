create table if not exists public.resumes (
  id uuid primary key default gen_random_uuid(),
  title text not null default 'Untitled resume',
  resume_data jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists resumes_updated_at_idx
  on public.resumes (updated_at desc);
