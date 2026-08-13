-- Organizatörler ve etkinlikler.
--
-- `events.id` uuid değil metin: uygulama rotaları `/events/global-dev-summit`
-- gibi slug'lar kullanıyor ve mevcut kod bu id'lerle çalışıyor. Slug'lar
-- değişmediği sürece uuid'ye geçmenin bir faydası yok.
--
-- Organizatörün adı/tagline/avatarı ayrı tabloda çünkü birden fazla etkinlikte
-- tekrar ediyor; katılımcılara gösterilen mesaj ise etkinliğe özel olduğu için
-- (`organizer_message`) etkinlik satırında duruyor.

do $$
begin
  if not exists (select 1 from pg_type where typname = 'event_category') then
    create type public.event_category as enum (
      'Tech',
      'Workshop',
      'Music',
      'Business',
      'Art',
      'Sports'
    );
  end if;
end
$$;

-- ---------------------------------------------------------------------------
-- Organizatörler
-- ---------------------------------------------------------------------------
create table if not exists public.organizers (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  -- Organizatör hesabına bağlı kullanıcı. Panelden elle eklenen organizatörler
  -- için null olabilir.
  owner_id uuid references auth.users (id) on delete set null,
  name text not null check (char_length(trim(name)) between 1 and 120),
  tagline text check (tagline is null or char_length(tagline) <= 200),
  avatar_url text,
  -- OrganizerOnboarding formundan gelen başvuru bu bayrakla onaylanana kadar
  -- etkinlik yayınlayamaz.
  approved boolean not null default false
);

alter table public.organizers enable row level security;

drop trigger if exists organizers_set_updated_at on public.organizers;
create trigger organizers_set_updated_at
  before update on public.organizers
  for each row
  execute function public.set_updated_at();

create unique index if not exists organizers_owner_id_key
  on public.organizers (owner_id)
  where owner_id is not null;

-- Organizatör kartı etkinlik detayında herkese gösteriliyor.
drop policy if exists "organizers are publicly readable" on public.organizers;
create policy "organizers are publicly readable"
  on public.organizers
  for select
  to anon, authenticated
  using (true);

drop policy if exists "users can register themselves as an organizer" on public.organizers;
create policy "users can register themselves as an organizer"
  on public.organizers
  for insert
  to authenticated
  with check (owner_id = auth.uid());

drop policy if exists "organizers can update their own record" on public.organizers;
create policy "organizers can update their own record"
  on public.organizers
  for update
  to authenticated
  using (owner_id = auth.uid())
  -- `approved` alanını kullanıcı kendisi değiştiremesin diye aşağıda ayrı bir
  -- tetikleyici var; buradaki with check yalnızca satır sahipliğini korur.
  with check (owner_id = auth.uid());

drop policy if exists "admins manage organizers" on public.organizers;
create policy "admins manage organizers"
  on public.organizers
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Kullanıcı kendi başvurusunu onaylayamasın: `approved` yalnızca admin veya
-- service_role tarafından değiştirilebilir.
create or replace function public.guard_organizer_approval()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  -- auth.uid() null ise çağrı panelden/service_role ile geliyordur; o durumda
  -- kısıtlama uygulanmaz, yoksa yöneticiler SQL Editor'dan onay veremezdi.
  if new.approved is distinct from old.approved
     and auth.uid() is not null
     and not public.is_admin() then
    raise exception 'approved alanı yalnızca yönetici tarafından değiştirilebilir';
  end if;

  return new;
end;
$$;

drop trigger if exists organizers_guard_approval on public.organizers;
create trigger organizers_guard_approval
  before update on public.organizers
  for each row
  execute function public.guard_organizer_approval();

-- ---------------------------------------------------------------------------
-- Etkinlikler
-- ---------------------------------------------------------------------------
create table if not exists public.events (
  id text primary key check (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  organizer_id uuid not null references public.organizers (id) on delete restrict,

  title text not null check (char_length(trim(title)) between 1 and 200),
  description text not null check (char_length(trim(description)) between 1 and 4000),
  image text not null,
  category public.event_category not null,

  -- Kart üzerinde gösterilen serbest metin ('Aug 3-5'). Tek günlük olmayan
  -- etkinlikler için start_date'ten türetilemediğinden ayrı tutuluyor.
  date_label text not null check (char_length(date_label) <= 60),
  start_date date not null,
  -- Saat aralığı, saat dilimi eki dahil ('9:00 AM - 6:00 PM PST').
  time_label text not null check (char_length(time_label) <= 80),

  location text not null check (char_length(trim(location)) between 1 and 160),
  venue text not null check (char_length(trim(venue)) between 1 and 200),

  -- 0 = ücretsiz. Kuruş kullanılmıyor; mevcut arayüz tam sayı gösteriyor.
  price integer not null default 0 check (price >= 0),

  attendees integer not null default 0 check (attendees >= 0),
  capacity integer not null check (capacity > 0),

  organizer_message text check (organizer_message is null or char_length(organizer_message) <= 2000),
  highlight text check (highlight is null or char_length(highlight) <= 40),

  -- Taslak etkinlikler listelerde görünmez.
  published boolean not null default false,

  constraint events_attendees_within_capacity check (attendees <= capacity)
);

alter table public.events enable row level security;

drop trigger if exists events_set_updated_at on public.events;
create trigger events_set_updated_at
  before update on public.events
  for each row
  execute function public.set_updated_at();

create index if not exists events_start_date_idx
  on public.events (start_date);

create index if not exists events_category_idx
  on public.events (category);

create index if not exists events_organizer_id_idx
  on public.events (organizer_id);

-- Yayınlanmış etkinlikleri giriş yapmamış ziyaretçiler de görebilir.
drop policy if exists "published events are publicly readable" on public.events;
create policy "published events are publicly readable"
  on public.events
  for select
  to anon, authenticated
  using (published);

drop policy if exists "organizers can read their own drafts" on public.events;
create policy "organizers can read their own drafts"
  on public.events
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.organizers
      where organizers.id = events.organizer_id
        and organizers.owner_id = auth.uid()
    )
  );

-- Etkinlik oluşturma yalnızca onaylanmış organizatörlere açık.
drop policy if exists "approved organizers can create events" on public.events;
create policy "approved organizers can create events"
  on public.events
  for insert
  to authenticated
  with check (
    exists (
      select 1
      from public.organizers
      where organizers.id = events.organizer_id
        and organizers.owner_id = auth.uid()
        and organizers.approved
    )
  );

drop policy if exists "organizers can update their own events" on public.events;
create policy "organizers can update their own events"
  on public.events
  for update
  to authenticated
  using (
    exists (
      select 1
      from public.organizers
      where organizers.id = events.organizer_id
        and organizers.owner_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1
      from public.organizers
      where organizers.id = events.organizer_id
        and organizers.owner_id = auth.uid()
    )
  );

drop policy if exists "admins manage events" on public.events;
create policy "admins manage events"
  on public.events
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());
