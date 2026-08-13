-- Bilet tipleri, satılan biletler ve kapıda okutma (check-in).

-- ---------------------------------------------------------------------------
-- Bilet tipleri
-- ---------------------------------------------------------------------------
-- Fiyat, etkinlik fiyatının `multiplier` ile çarpımı (0 = ücretsiz). Tipler tüm
-- etkinliklerde ortak; etkinliğe özel tip gerekirse bu tabloya nullable bir
-- event_id eklemek yeterli olur.
create table if not exists public.ticket_tiers (
  id text primary key check (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  created_at timestamptz not null default now(),
  name text not null check (char_length(trim(name)) between 1 and 80),
  description text not null check (char_length(trim(description)) between 1 and 400),
  multiplier numeric(5, 2) not null check (multiplier >= 0),
  badge text check (badge is null or char_length(badge) <= 40),
  -- Bilet seçme ekranındaki sıralama.
  sort_order integer not null default 0
);

alter table public.ticket_tiers enable row level security;

drop policy if exists "ticket tiers are publicly readable" on public.ticket_tiers;
create policy "ticket tiers are publicly readable"
  on public.ticket_tiers
  for select
  to anon, authenticated
  using (true);

drop policy if exists "admins manage ticket tiers" on public.ticket_tiers;
create policy "admins manage ticket tiers"
  on public.ticket_tiers
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- PNR üretimi
-- ---------------------------------------------------------------------------
-- Biletin üstünde görünen kısa kod ('GDS-4F2K'). Ön ek etkinlik slug'ının baş
-- harflerinden geliyor. Karışabilen karakterler (0/O, 1/I) alfabeden çıkarıldı —
-- kod kapıda elle de okunabiliyor.
create or replace function public.generate_pnr(check_event_id text)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  alphabet constant text := '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  prefix text;
  candidate text;
  suffix text;
  attempt integer := 0;
begin
  -- Slug'ın kelime baş harfleri; 3 harfe tamamlanamazsa slug'ın kendi
  -- harflerinden doldurulur.
  select string_agg(upper(left(part, 1)), '' order by idx)
  into prefix
  from unnest(string_to_array(check_event_id, '-')) with ordinality as t(part, idx)
  where part <> '';

  prefix := left(coalesce(prefix, ''), 3);

  if char_length(prefix) < 3 then
    prefix := left(upper(regexp_replace(check_event_id, '[^a-zA-Z]', '', 'g')) || 'XXX', 3);
  end if;

  loop
    attempt := attempt + 1;

    suffix := '';
    for i in 1..4 loop
      suffix := suffix || substr(alphabet, 1 + floor(random() * char_length(alphabet))::integer, 1);
    end loop;

    candidate := prefix || '-' || suffix;

    exit when not exists (
      select 1 from public.tickets where pnr = candidate
    );

    if attempt >= 20 then
      raise exception 'benzersiz bir PNR üretilemedi (% denemeden sonra)', attempt;
    end if;
  end loop;

  return candidate;
end;
$$;

-- ---------------------------------------------------------------------------
-- Biletler
-- ---------------------------------------------------------------------------
create table if not exists public.tickets (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  event_id text not null references public.events (id) on delete cascade,
  tier_id text not null references public.ticket_tiers (id) on delete restrict,

  -- Kapıda satılan biletlerde hesap olmayabilir, o yüzden nullable.
  user_id uuid references auth.users (id) on delete set null,
  attendee_name text not null check (char_length(trim(attendee_name)) between 1 and 120),

  pnr text not null unique check (pnr ~ '^[A-Z]{3}-[A-Z0-9]{4}$'),

  -- Satın alma anındaki fiyat: etkinlik fiyatı sonradan değişse de bilet
  -- ödenen tutarı korusun.
  price_paid integer not null default 0 check (price_paid >= 0),

  checked_in boolean not null default false,
  checked_in_at timestamptz,
  checked_in_by uuid references public.workers (id) on delete set null,

  constraint tickets_checkin_fields_consistent check (
    (checked_in and checked_in_at is not null)
    or (not checked_in and checked_in_at is null)
  )
);

alter table public.tickets enable row level security;

drop trigger if exists tickets_set_updated_at on public.tickets;
create trigger tickets_set_updated_at
  before update on public.tickets
  for each row
  execute function public.set_updated_at();

create index if not exists tickets_event_id_idx on public.tickets (event_id);
create index if not exists tickets_user_id_idx on public.tickets (user_id);

-- PNR verilmediyse üret.
create or replace function public.tickets_assign_pnr()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.pnr is null or trim(new.pnr) = '' then
    new.pnr := public.generate_pnr(new.event_id);
  end if;

  return new;
end;
$$;

drop trigger if exists tickets_assign_pnr on public.tickets;
create trigger tickets_assign_pnr
  before insert on public.tickets
  for each row
  execute function public.tickets_assign_pnr();

-- Katılımcı sayacı biletlerle birlikte gitsin; kontenjan dolduysa satış durur.
-- Sayaç tek bir UPDATE ... WHERE ile artırılıyor: iki kişi aynı anda son bileti
-- almaya çalışırsa yalnızca biri geçer.
create or replace function public.tickets_sync_attendees()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  updated_rows integer;
begin
  if tg_op = 'INSERT' then
    update public.events
    set attendees = attendees + 1
    where id = new.event_id
      and attendees < capacity;

    get diagnostics updated_rows = row_count;

    if updated_rows = 0 then
      raise exception 'etkinlik dolu veya bulunamadı: %', new.event_id
        using errcode = 'check_violation';
    end if;

    return new;
  end if;

  update public.events
  set attendees = greatest(attendees - 1, 0)
  where id = old.event_id;

  return old;
end;
$$;

drop trigger if exists tickets_sync_attendees_insert on public.tickets;
create trigger tickets_sync_attendees_insert
  after insert on public.tickets
  for each row
  execute function public.tickets_sync_attendees();

drop trigger if exists tickets_sync_attendees_delete on public.tickets;
create trigger tickets_sync_attendees_delete
  after delete on public.tickets
  for each row
  execute function public.tickets_sync_attendees();

-- ---------------------------------------------------------------------------
-- Politikalar
-- ---------------------------------------------------------------------------
drop policy if exists "users can read their own tickets" on public.tickets;
create policy "users can read their own tickets"
  on public.tickets
  for select
  to authenticated
  using (user_id = auth.uid());

drop policy if exists "workers can read tickets for their events" on public.tickets;
create policy "workers can read tickets for their events"
  on public.tickets
  for select
  to authenticated
  using (public.is_worker_for_event(event_id));

drop policy if exists "users can buy tickets for themselves" on public.tickets;
create policy "users can buy tickets for themselves"
  on public.tickets
  for insert
  to authenticated
  with check (
    user_id = auth.uid()
    and exists (
      select 1 from public.events where events.id = tickets.event_id and events.published
    )
  );

-- Check-in için update politikası bilerek yok: okutma aşağıdaki
-- `check_in_ticket` fonksiyonu üzerinden yapılıyor, böylece "zaten okutulmuş"
-- kontrolü ve yetki denetimi tek yerde kalıyor.
drop policy if exists "admins manage tickets" on public.tickets;
create policy "admins manage tickets"
  on public.tickets
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- Kapıda okutma
-- ---------------------------------------------------------------------------
-- QR yükü ('MEETPOINT:<ticket id>') veya PNR kabul eder; ikisi de aynı kapıda
-- kullanılıyor. Dönen satır arayüzde okutulan kişiyi göstermek için yeterli.
create or replace function public.check_in_ticket(code text)
returns table (
  ticket_id uuid,
  pnr text,
  attendee_name text,
  event_id text,
  tier_id text,
  checked_in_at timestamptz,
  already_checked_in boolean
)
language plpgsql
security definer
set search_path = ''
as $$
declare
  target public.tickets;
  qr_match text[];
  worker_id uuid := public.current_worker_id();
  trimmed text := trim(coalesce(code, ''));
begin
  if trimmed = '' then
    raise exception 'kod boş olamaz' using errcode = 'invalid_parameter_value';
  end if;

  -- Yükün içindeki id uuid biçiminde değilse ('MEETPOINT:hebele') doğrudan
  -- cast etmek ham bir tip hatası fırlatırdı; önce biçim kontrol ediliyor ki
  -- arayüz "bilet bulunamadı" mesajını gösterebilsin.
  qr_match := regexp_match(
    trimmed,
    '^MEETPOINT:([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$'
  );

  if qr_match is not null then
    select * into target
    from public.tickets
    where id = qr_match[1]::uuid;
  elsif trimmed like 'MEETPOINT:%' then
    raise exception 'bilet bulunamadı' using errcode = 'no_data_found';
  else
    select * into target
    from public.tickets
    where public.tickets.pnr = upper(trimmed);
  end if;

  if target.id is null then
    raise exception 'bilet bulunamadı' using errcode = 'no_data_found';
  end if;

  -- Yalnızca o etkinliğe atanmış worker veya admin okutabilir.
  if worker_id is null or not public.is_worker_for_event(target.event_id) then
    if not public.is_admin() then
      raise exception 'bu etkinlikte okutma yetkiniz yok' using errcode = 'insufficient_privilege';
    end if;
  end if;

  if target.checked_in then
    return query
    select
      target.id,
      target.pnr,
      target.attendee_name,
      target.event_id,
      target.tier_id,
      target.checked_in_at,
      true;
    return;
  end if;

  update public.tickets
  set checked_in = true,
      checked_in_at = now(),
      checked_in_by = worker_id
  where id = target.id
  returning * into target;

  return query
  select
    target.id,
    target.pnr,
    target.attendee_name,
    target.event_id,
    target.tier_id,
    target.checked_in_at,
    false;
end;
$$;

revoke all on function public.check_in_ticket(text) from public, anon;
grant execute on function public.check_in_ticket(text) to authenticated;
