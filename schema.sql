-- =====================================================================
-- SemaSana · Base de datos (pégalo entero en Supabase → SQL Editor → Run)
-- Crea la tabla de perfiles y las reglas para que cada usuario
-- solo pueda ver y modificar SUS propios datos.
-- =====================================================================

create table if not exists public.profiles (
  id              uuid primary key references auth.users (id) on delete cascade,
  nombre          text not null default '',
  gustos_hechos   boolean not null default false,
  preferencias    jsonb not null default '{}'::jsonb,   -- gustos, alergias marcadas, tiempo y presupuesto
  acepta_legal_at timestamptz,                          -- cuándo aceptó la política de privacidad
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

-- Seguridad: activar RLS (sin esto, cualquiera con la clave pública podría leer la tabla)
alter table public.profiles enable row level security;

drop policy if exists "ver mi perfil" on public.profiles;
drop policy if exists "crear mi perfil" on public.profiles;
drop policy if exists "editar mi perfil" on public.profiles;

create policy "ver mi perfil" on public.profiles
  for select to authenticated using ((select auth.uid()) = id);
create policy "crear mi perfil" on public.profiles
  for insert to authenticated with check ((select auth.uid()) = id);
create policy "editar mi perfil" on public.profiles
  for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

-- Al registrarse alguien, se crea su perfil automáticamente con el nombre que escribió
create or replace function public.crear_perfil()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, nombre, acepta_legal_at)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'nombre', ''),
    nullif(new.raw_user_meta_data ->> 'acepta_legal', '')::timestamptz
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists al_crear_usuario on auth.users;
create trigger al_crear_usuario
  after insert on auth.users
  for each row execute function public.crear_perfil();
