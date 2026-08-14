-- Genel bildirim sistemi — yalnızca admin için değil, her kullanıcının kendi
-- bildirimlerini gördüğü tek bir tablo. Şu an üç tetikleyici besliyor:
--
--   1. Organizatör bir etkinliği onaya gönderdiğinde -> bütün adminlere.
--   2. Admin bir etkinliği onayladığında -> o etkinliğin organizatörüne.
--   3. Admin bir organizatör başvurusunu onayladığında -> o organizatöre.

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  recipient_id uuid not null references auth.users (id) on delete cascade,
  event_id text references public.events (id) on delete cascade,
  message text not null check (char_length(message) between 1 and 300),
  read boolean not null default false
);

alter table public.notifications enable row level security;

create index if not exists notifications_recipient_id_idx on public.notifications (recipient_id);

-- Kullanıcı yalnızca kendi bildirimlerini görür ve okundu işaretleyebilir.
drop policy if exists "users manage their own notifications" on public.notifications;
create policy "users manage their own notifications"
  on public.notifications
  for all
  to authenticated
  using (recipient_id = auth.uid())
  with check (recipient_id = auth.uid());

drop policy if exists "admins manage all notifications" on public.notifications;
create policy "admins manage all notifications"
  on public.notifications
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- 1) Etkinlik onaya gönderildi -> bütün adminlere bildirim
-- ---------------------------------------------------------------------------
-- Yalnızca "taslak -> onaya gönderildi" geçişinde tetiklenir; zaten yayında
-- olan bir etkinlik başka bir alanı güncellendiğinde tekrar bildirim
-- oluşturmaz (old.published zaten true olduğu için koşul false döner).
create or replace function public.notify_admins_on_event_submission()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  org_name text;
  admin_id uuid;
begin
  if new.published and (tg_op = 'INSERT' or old.published is distinct from true) then
    select name into org_name from public.organizers where id = new.organizer_id;

    for admin_id in select user_id from public.user_roles where role = 'admin' loop
      insert into public.notifications (recipient_id, event_id, message)
      values (
        admin_id,
        new.id,
        coalesce(org_name, 'An organizer') || ' submitted "' || new.title || '" for approval'
      );
    end loop;
  end if;

  return new;
end;
$$;

drop trigger if exists events_notify_admins_on_submit on public.events;
create trigger events_notify_admins_on_submit
  after insert or update on public.events
  for each row
  execute function public.notify_admins_on_event_submission();

-- ---------------------------------------------------------------------------
-- 2) Etkinlik onaylandı -> organizatöre bildirim
-- ---------------------------------------------------------------------------
create or replace function public.notify_organizer_on_event_approval()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  owner uuid;
begin
  if new.approved and old.approved is distinct from true then
    select owner_id into owner from public.organizers where id = new.organizer_id;

    if owner is not null then
      insert into public.notifications (recipient_id, event_id, message)
      values (owner, new.id, '"' || new.title || '" was approved and is now live');
    end if;
  end if;

  return new;
end;
$$;

drop trigger if exists events_notify_organizer_on_approval on public.events;
create trigger events_notify_organizer_on_approval
  after update on public.events
  for each row
  execute function public.notify_organizer_on_event_approval();

-- ---------------------------------------------------------------------------
-- 3) Organizatör başvurusu onaylandı -> organizatöre bildirim
-- ---------------------------------------------------------------------------
create or replace function public.notify_organizer_on_account_approval()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.approved and old.approved is distinct from true and new.owner_id is not null then
    insert into public.notifications (recipient_id, event_id, message)
    values (new.owner_id, null, 'Your organizer account was approved — you can now publish events');
  end if;

  return new;
end;
$$;

drop trigger if exists organizers_notify_on_approval on public.organizers;
create trigger organizers_notify_on_approval
  after update on public.organizers
  for each row
  execute function public.notify_organizer_on_account_approval();
