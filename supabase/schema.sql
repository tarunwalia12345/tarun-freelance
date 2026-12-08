begin;

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 100),
  email text not null check (char_length(email) between 3 and 254),
  business text not null default '' check (char_length(business) <= 150),
  budget text not null default '' check (char_length(budget) <= 40),
  message text not null check (char_length(message) between 10 and 3000)
);

alter table public.inquiries enable row level security;
revoke all on public.inquiries from anon, authenticated;
grant insert on public.inquiries to service_role;

commit;
