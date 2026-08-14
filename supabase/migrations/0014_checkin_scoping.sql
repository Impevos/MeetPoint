-- Görevli panelindeki iki hata.
--
-- 1) "Etkinlik Bul" listesinde atanmış görevli sayısı hep 0 görünüyordu.
--    Sayı `worker_event_assignments` satırları sayılarak bulunuyor ama o
--    tablonun RLS politikası, görevlinin YALNIZCA kendi atandığı etkinliklerin
--    satırlarını görmesine izin veriyor. Henüz katılmadığı bir etkinlikte
--    sorgu sıfır satır döndürüyor, dolayısıyla "0 / 3" yazıyordu. Sayım artık
--    RLS'i atlayan bir SECURITY DEFINER fonksiyonda yapılıyor — kontenjan
--    denetimindeki `guard_worker_assignment_limit` ile aynı gerekçe.
--
-- 2) Başka bir etkinliğin bileti okutulduğunda giriş yine de yapılıyordu.
--    `check_in_ticket` yalnızca biletin var olup olmadığına bakıyor, arayüz de
--    farklı etkinlik olduğunu sonradan not olarak gösteriyordu — ama bilet o
--    ana kadar çoktan "giriş yapıldı" işaretlenmiş oluyordu. Beklenen etkinlik
--    artık fonksiyona parametre olarak geçiyor ve eşleşmezse giriş yapılmadan
--    reddediliyor.

-- ---------------------------------------------------------------------------
-- 1) Açık etkinlikler + doğru görevli sayısı
-- ---------------------------------------------------------------------------
create or replace function public.open_events_for_worker()
returns table (
  id text,
  title text,
  date_label text,
  start_date date,
  venue text,
  worker_limit integer,
  assigned_count integer,
  joined boolean
)
language sql
stable
security definer
set search_path = ''
as $$
  select
    e.id,
    e.title,
    e.date_label,
    e.start_date,
    e.venue,
    e.worker_limit,
    (
      select count(*)::integer
      from public.worker_event_assignments a
      where a.event_id = e.id
    ) as assigned_count,
    exists (
      select 1
      from public.worker_event_assignments a
      where a.event_id = e.id
        and a.worker_id = public.current_worker_id()
    ) as joined
  from public.events e
  where e.published
    and e.approved
    and e.worker_limit > 0
  order by e.start_date;
$$;

revoke all on function public.open_events_for_worker() from public, anon;
grant execute on function public.open_events_for_worker() to authenticated;

-- ---------------------------------------------------------------------------
-- 2) Etkinliğe bağlı okutma
-- ---------------------------------------------------------------------------
-- Dönüş tipi değiştiği için önce düşürmek gerekiyor; `create or replace`
-- sütun listesi değişince çalışmaz.
drop function if exists public.check_in_ticket(text);

create or replace function public.check_in_ticket(
  code text,
  expected_event_id text default null
)
returns table (
  ticket_id uuid,
  pnr text,
  attendee_name text,
  event_id text,
  tier_id text,
  checked_in_at timestamptz,
  already_checked_in boolean,
  wrong_event boolean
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
  -- Yetki hangi etkinlik üzerinden denetlenecek: kapıda durulan etkinlik
  -- bilinmiyorsa biletin kendi etkinliği.
  gate_event_id text;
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

  gate_event_id := coalesce(expected_event_id, target.event_id);

  -- Yetki, kapıda durulan etkinliğe göre denetleniyor. Böylece başka bir
  -- etkinliğin bileti okutulduğunda görevli "yetkin yok" değil, aşağıdaki
  -- net "yanlış etkinlik" yanıtını alır.
  if not public.is_worker_for_event(gate_event_id) and not public.is_admin() then
    raise exception 'bu etkinlikte okutma yetkiniz yok' using errcode = 'insufficient_privilege';
  end if;

  -- Yanlış etkinlik: giriş YAPILMAZ, bilet okutulmamış olarak kalır.
  if expected_event_id is not null and target.event_id <> expected_event_id then
    return query
    select
      target.id,
      target.pnr,
      target.attendee_name,
      target.event_id,
      target.tier_id,
      target.checked_in_at,
      target.checked_in,
      true;
    return;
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
      true,
      false;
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
    false,
    false;
end;
$$;

revoke all on function public.check_in_ticket(text, text) from public, anon;
grant execute on function public.check_in_ticket(text, text) to authenticated;

-- ---------------------------------------------------------------------------
-- 3) Kullanıcı kendi biletinin etkinlik bilgisini görebilsin
-- ---------------------------------------------------------------------------
-- Profildeki bilet listesi etkinliğin adını/görselini de gösteriyor. Taslak
-- olmayan etkinlikler zaten herkese açık okunuyor; bu politika, etkinlik
-- sonradan yayından kaldırılsa bile bilet sahibinin kendi biletine ait
-- etkinliği görmeye devam etmesini sağlıyor.
drop policy if exists "ticket holders can read their event" on public.events;
create policy "ticket holders can read their event"
  on public.events
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.tickets
      where tickets.event_id = events.id
        and tickets.user_id = auth.uid()
    )
  );
