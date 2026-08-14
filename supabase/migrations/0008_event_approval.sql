-- Organizatörün yayınladığı etkinlikler artık admin onayından geçmeden
-- herkese görünmüyor.
--
-- `published` hâlâ organizatörün kendi niyetini ifade ediyor ("hazır, yayına
-- gönderiyorum"); yeni `approved` sütunu ise yalnızca admin tarafından
-- değiştirilebiliyor (bkz. `organizers.approved`'daki aynı desen). Bir
-- etkinlik herkese açık listelerde ancak ikisi de true olduğunda görünür.

alter table public.events
  add column if not exists approved boolean not null default false;

-- Migration'dan önce zaten yayında olan etkinlikler (seed verisi dahil)
-- geriye dönük olarak gizlenmesin — onlar zaten yayındaydı.
update public.events set approved = true where published;

create or replace function public.guard_event_approval()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.approved is distinct from old.approved
     and auth.uid() is not null
     and not public.is_admin() then
    raise exception 'approved alanı yalnızca yönetici tarafından değiştirilebilir';
  end if;

  return new;
end;
$$;

drop trigger if exists events_guard_approval on public.events;
create trigger events_guard_approval
  before update on public.events
  for each row
  execute function public.guard_event_approval();

drop policy if exists "published events are publicly readable" on public.events;
create policy "published events are publicly readable"
  on public.events
  for select
  to anon, authenticated
  using (published and approved);
