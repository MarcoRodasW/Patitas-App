create table public.pets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 1 and 80),
  breed text check (char_length(btrim(breed)) between 1 and 80),
  age smallint not null check (age >= 0),
  image_path text,
  constraint pets_own_image check (
    image_path is null or image_path ~ ('^' || user_id::text || '/[0-9]+[.]jpg$')
  )
);

create index pets_user_id_idx on public.pets (user_id);
alter table public.pets enable row level security;
revoke all on public.pets from public, anon, authenticated;
grant select, insert on public.pets to authenticated;

create policy "Owners access their pets"
on public.pets for all to authenticated
using (user_id = (select auth.uid()))
with check (user_id = (select auth.uid()));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('pet-images', 'pet-images', false, 5242880, array['image/jpeg']);

create policy "Owners access their pet images"
on storage.objects for all to authenticated
using (
  bucket_id = 'pet-images'
  and (storage.foldername(name))[1] = (select auth.uid())::text
)
with check (
  bucket_id = 'pet-images'
  and (storage.foldername(name))[1] = (select auth.uid())::text
);
