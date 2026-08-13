-- Kapı görevlisi (worker) hesapları, etkinlik atamaları ve müsaitlik takvimi.
--
-- `src/data/workers.ts` içindeki `accessCode` alanı buraya taşınmadı. O alan
-- düz metin bir paroladır; tabloya konsaydı worker'ın kendi satırını okuyabilmesi
-- için gereken RLS izni, parolayı da okunur hale getirirdi. Bunun yerine her
-- worker gerçek bir Supabase auth kullanıcısı olur ve `user_id` ile buraya
-- bağlanır — giriş `supabase.auth.signInWithPassword` ile yapılır.
-- Hesap açma akışı için supabase/README.md'ye bakın.

do $$
begin
  if not exists (select 1 from pg_type where typname = 'worker_status') then
    create type public.worker_status as enum ('Active', 'Passive');
  end if;

  if not exists (select 1 from pg_type where typname = 'worker_account_type') then
    create type public.worker_account_type as enum ('Staff', 'Organizer-provided');
  end if;
end
$$;

create table if not exists public.workers (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  -- Auth kullanıcısı davet kabul edilene kadar null kalabilir.
  user_id uuid unique references auth.users (id) on delete set null,

  name text not null check (char_length(trim(name)) between 1 and 120),
  email text not null unique check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),

  status public.worker_status not null default 'Active',
  type public.worker_account_type not null default 'Staff',

  -- Organizatörün getirdiği geçici hesaplar etkinlik geçince Passive'e çekilir.
  temporary boolean not null default false,
  provided_by_organizer text check (
    provided_by_organizer is null or char_length(provided_by_organizer) <= 120
  )
);

alter table public.workers enable row level security;

drop trigger if exists workers_set_updated_at on public.workers;
create trigger workers_set_updated_at
  before update on public.workers
  for each row
  execute function public.set_updated_at();

create index if not exists workers_status_idx on public.workers (status);

-- Etkinlik atamaları
create table if not exists public.worker_event_assignments (
  worker_id uuid not null references public.workers (id) on delete cascade,
  event_id text not null references public.events (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (worker_id, event_id)
);

alter table public.worker_event_assignments enable row level security;

create index if not exists worker_event_assignments_event_id_idx
  on public.worker_event_assignments (event_id);

-- Worker'ın kendi işaretlediği müsait olmadığı günler (izin, başka iş vb.)
create table if not exists public.worker_unavailable_dates (
  worker_id uuid not null references public.workers (id) on delete cascade,
  unavailable_on date not null,
  created_at timestamptz not null default now(),
  primary key (worker_id, unavailable_on)
);

alter table public.worker_unavailable_dates enable row level security;

-- ---------------------------------------------------------------------------
-- Yardımcılar
-- ---------------------------------------------------------------------------

-- Giriş yapmış kullanıcının worker kaydı. RLS politikalarının içinden
-- çağrıldığı için SECURITY DEFINER — bkz. 0002'deki has_role notu.
create or replace function public.current_worker_id()
returns uuid
language sql
stable
security definer
set search_path = ''
as $$
  select id
  from public.workers
  where user_id = auth.uid()
    and status = 'Active'::public.worker_status;
$$;

-- Kullanıcı bu etkinliğe atanmış aktif bir worker mı?
create or replace function public.is_worker_for_event(check_event_id text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.worker_event_assignments
    where event_id = check_event_id
      and worker_id = public.current_worker_id()
  );
$$;

-- Verilen worker, giriş yapmış worker ile en az bir etkinlikte aynı ekipte mi?
-- Bu da SECURITY DEFINER olmak zorunda: politikanın içinden atama tablosuna
-- doğrudan sorgu atılsaydı tablo kendi politikasını tetikler ve Postgres
-- "infinite recursion detected in policy" hatası verirdi.
create or replace function public.shares_event_with_current_worker(check_worker_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.worker_event_assignments as mine
    join public.worker_event_assignments as theirs
      on theirs.event_id = mine.event_id
    where mine.worker_id = public.current_worker_id()
      and theirs.worker_id = check_worker_id
  );
$$;

-- ---------------------------------------------------------------------------
-- Politikalar
-- ---------------------------------------------------------------------------
drop policy if exists "workers can read their own record" on public.workers;
create policy "workers can read their own record"
  on public.workers
  for select
  to authenticated
  using (user_id = auth.uid());

-- Aynı etkinliğe atanmış ekip birbirini görebiliyor (WorkerTeamSchedule ekranı).
drop policy if exists "workers can read teammates on shared events" on public.workers;
create policy "workers can read teammates on shared events"
  on public.workers
  for select
  to authenticated
  using (public.shares_event_with_current_worker(id));

drop policy if exists "admins manage workers" on public.workers;
create policy "admins manage workers"
  on public.workers
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Kendi atamaları ve atandığı etkinliklerdeki diğer görevlilerin atamaları
-- (ekip takvimi ekranı). Alt sorgu yerine SECURITY DEFINER fonksiyon kullanılıyor;
-- tablonun kendi politikasında kendisini sorgulamak sonsuz döngü yaratıyor.
drop policy if exists "workers can read assignments they can see" on public.worker_event_assignments;
create policy "workers can read assignments they can see"
  on public.worker_event_assignments
  for select
  to authenticated
  using (
    worker_id = public.current_worker_id()
    or public.is_worker_for_event(event_id)
  );

drop policy if exists "admins manage assignments" on public.worker_event_assignments;
create policy "admins manage assignments"
  on public.worker_event_assignments
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Müsaitlik takvimini worker'ın kendisi yönetir.
drop policy if exists "workers manage their own availability" on public.worker_unavailable_dates;
create policy "workers manage their own availability"
  on public.worker_unavailable_dates
  for all
  to authenticated
  using (worker_id = public.current_worker_id())
  with check (worker_id = public.current_worker_id());

drop policy if exists "admins read availability" on public.worker_unavailable_dates;
create policy "admins read availability"
  on public.worker_unavailable_dates
  for select
  to authenticated
  using (public.is_admin());
