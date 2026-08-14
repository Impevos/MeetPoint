-- Organizatör-admin-worker atama akışı.
--
-- Organizatör etkinlik oluştururken kaç worker gerektiğini belirtir
-- (`worker_limit`). Admin, etkinliği onaylamadan önce müsait worker'ları
-- (o günün takvimine göre) atar. Worker'lar ayrıca zaten yayında olan ve
-- hâlâ personel arayan etkinliklere kendileri de katılabilir.
--
-- `worker_limit = 0` "organizatör bir sayı belirtmedi" anlamına gelir —
-- var olan etkinlikler geriye dönük olarak bu değerle başlıyor, yoksa admin
-- onlara hiç worker atayamazdı. 0, worker'ların kendi kendine katılabileceği
-- bir kontenjan olarak sayılmıyor; yalnızca admin'in serbestçe atamasına
-- izin veriyor (aşağıdaki tetikleyiciye bakın).

alter table public.events
  add column if not exists worker_limit integer not null default 0 check (worker_limit >= 0);

-- Atama sayısı worker_limit'i aşmasın. worker_limit = 0 iken sınır
-- uygulanmıyor (mevcut/eskiden oluşturulmuş etkinlikler için).
create or replace function public.guard_worker_assignment_limit()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  max_count integer;
  current_count integer;
begin
  select worker_limit into max_count from public.events where id = new.event_id;

  if max_count is null or max_count = 0 then
    return new;
  end if;

  select count(*) into current_count
  from public.worker_event_assignments
  where event_id = new.event_id;

  if current_count >= max_count then
    raise exception 'bu etkinlik için worker kontenjanı doldu (% / %)', current_count, max_count
      using errcode = 'check_violation';
  end if;

  return new;
end;
$$;

drop trigger if exists worker_event_assignments_guard_limit on public.worker_event_assignments;
create trigger worker_event_assignments_guard_limit
  before insert on public.worker_event_assignments
  for each row
  execute function public.guard_worker_assignment_limit();

-- Worker, admin onaydan önce atansa bile kendi atandığı etkinliği görebilsin.
drop policy if exists "workers can read events they are assigned to" on public.events;
create policy "workers can read events they are assigned to"
  on public.events
  for select
  to authenticated
  using (public.is_worker_for_event(id));

-- Worker, yayında + onaylı ve organizatörün worker aradığını belirttiği
-- (worker_limit > 0) bir etkinliğe kendi kendine katılabilir. Kontenjanın
-- dolup dolmadığı burada sayılmıyor — bu politika RLS altında çalıştığı
-- için başka worker'ların satırlarını göremeyip sayımı yanlış yapardı.
-- Gerçek kontenjan sınırı yukarıdaki SECURITY DEFINER tetikleyicide (RLS'i
-- atlayarak doğru sayıyor) uygulanıyor; dolu bir etkinliğe katılma denemesi
-- politikadan geçse bile tetikleyici tarafından reddedilir.
drop policy if exists "workers can join events looking for staff" on public.worker_event_assignments;
create policy "workers can join events looking for staff"
  on public.worker_event_assignments
  for insert
  to authenticated
  with check (
    worker_id = public.current_worker_id()
    and exists (
      select 1
      from public.events
      where events.id = worker_event_assignments.event_id
        and events.published
        and events.approved
        and events.worker_limit > 0
    )
  );

-- Organizatör kendi etkinliğine kaç worker atandığını görebilsin (panelinde
-- "3/5 staff assigned" gibi göstermek için).
drop policy if exists "organizers can read assignments for their own events" on public.worker_event_assignments;
create policy "organizers can read assignments for their own events"
  on public.worker_event_assignments
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.events
      join public.organizers on organizers.id = events.organizer_id
      where events.id = worker_event_assignments.event_id
        and organizers.owner_id = auth.uid()
    )
  );

-- Worker kendi atamasından ayrılabilsin.
drop policy if exists "workers can leave their own assignment" on public.worker_event_assignments;
create policy "workers can leave their own assignment"
  on public.worker_event_assignments
  for delete
  to authenticated
  using (worker_id = public.current_worker_id());
