create table public.pet_cares (
  id uuid primary key default gen_random_uuid(),
  pet_id uuid not null references public.pets(id) on delete cascade,
  title text not null check (char_length(btrim(title)) between 1 and 120),
  frequency text not null check (frequency in ('daily','weekly','monthly')),
  starts_on date not null default current_date,
  archived boolean not null default false
);
create index pet_cares_pet_idx on public.pet_cares(pet_id);

create table public.care_completions (
  care_id uuid not null references public.pet_cares(id) on delete cascade,
  period_start date not null,
  completed_at timestamptz not null default now(),
  primary key (care_id, period_start)
);

alter table public.pet_cares enable row level security;
alter table public.care_completions enable row level security;
revoke all on public.pet_cares, public.care_completions from public, anon, authenticated;
grant select, insert (pet_id, title, frequency, starts_on), update (archived) on public.pet_cares to authenticated;
grant select, insert (care_id, period_start), delete on public.care_completions to authenticated;

-- Parent rows are already restricted to the signed-in owner by RLS.
create policy "Care for own pets" on public.pet_cares for all to authenticated
using (exists (select 1 from public.pets p where p.id = pet_id and p.user_id = (select auth.uid())));

create policy "Complete own care tasks" on public.care_completions for all to authenticated
using (exists (select 1 from public.pet_cares c where c.id = care_id));
