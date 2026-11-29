-- J&J CineClub: catálogo privado por conta autenticada.
-- Execute no SQL Editor de um projeto Supabase dedicado. Nenhum dado do usuário é incluído aqui.
begin;
create table if not exists public.jj_cineclub_catalog (
  user_id uuid primary key references auth.users(id) on delete cascade,
  revision bigint not null default 1 check (revision >= 1),
  catalog jsonb not null check (jsonb_typeof(catalog) = 'array'),
  updated_at timestamptz not null default now()
);
alter table public.jj_cineclub_catalog enable row level security;
revoke all on table public.jj_cineclub_catalog from public, anon, authenticated;
grant select, insert, update on table public.jj_cineclub_catalog to authenticated;
drop policy if exists jj_select_own on public.jj_cineclub_catalog;
drop policy if exists jj_insert_own on public.jj_cineclub_catalog;
drop policy if exists jj_update_own on public.jj_cineclub_catalog;
create policy jj_select_own on public.jj_cineclub_catalog for select to authenticated using ((select auth.uid()) = user_id);
create policy jj_insert_own on public.jj_cineclub_catalog for insert to authenticated with check ((select auth.uid()) = user_id);
create policy jj_update_own on public.jj_cineclub_catalog for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
commit;
