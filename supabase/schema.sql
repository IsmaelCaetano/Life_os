create extension if not exists pgcrypto;

drop table if exists public.life_os_state;
drop table if exists public.access_requests;
drop table if exists public.app_users;

create table if not exists public.app_users (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  login text not null unique,
  senha text not null,
  role text not null default 'user',
  created_at timestamptz not null default now(),
  constraint app_users_role_check check (role in ('user', 'manager', 'admin'))
);

create table if not exists public.life_os_state (
  user_id uuid primary key references public.app_users(id) on delete cascade,
  payload jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.access_requests (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  login text not null,
  senha text not null,
  justificativa text,
  requested_role text not null default 'user',
  status text not null default 'pending',
  reviewed_by uuid references public.app_users(id) on delete set null,
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  constraint access_requests_status_check check (status in ('pending', 'approved', 'rejected')),
  constraint access_requests_requested_role_check check (requested_role in ('user', 'manager', 'admin'))
);

alter table public.app_users enable row level security;
alter table public.life_os_state enable row level security;
alter table public.access_requests enable row level security;

drop policy if exists "MVP anon read write users" on public.app_users;
create policy "MVP anon read write users"
on public.app_users
for all
to anon
using (true)
with check (true);

drop policy if exists "MVP anon read write state" on public.life_os_state;
create policy "MVP anon read write state"
on public.life_os_state
for all
to anon
using (true)
with check (true);

drop policy if exists "MVP anon read write access requests" on public.access_requests;
create policy "MVP anon read write access requests"
on public.access_requests
for all
to anon
using (true)
with check (true);

insert into public.app_users (nome, login, senha, role)
values ('ismael caetano dono e adm do app', 'ismaelcaetano', '231197', 'admin')
on conflict (login) do update
set nome = excluded.nome,
    senha = excluded.senha,
    role = excluded.role;
