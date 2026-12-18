-- AI suggestions shared by every pet of the same species and breed.
-- Only the breed-exercises Edge Function (service_role) reads and writes it.
create table public.breed_exercises (
  key text primary key,
  exercises jsonb not null check (jsonb_typeof(exercises) = 'array'),
  created_at timestamptz not null default now()
);

alter table public.breed_exercises enable row level security;
revoke all on public.breed_exercises from public, anon, authenticated;
grant select, insert, update on public.breed_exercises to service_role;
