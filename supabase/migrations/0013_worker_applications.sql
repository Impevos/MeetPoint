-- Worker başvuru akışı.
--
-- 0012'de kullanıcı tek tıkla worker olabiliyordu. Artık önce başvuru formu
-- dolduruyor, admin inceleyip onaylıyor ve worker kaydı ancak onaydan sonra
-- açılıyor. Ayrıca admin başvuruları tamamen kapatabiliyor.
--
-- 0012'deki `become_worker()` bu yüzden dışarıya kapatıldı: kendi kendine
-- worker olmak artık mümkün değil. Bağlama mantığı `provision_worker()` olarak
-- korunuyor, yalnızca onay fonksiyonu çağırıyor.

-- ---------------------------------------------------------------------------
-- Uygulama ayarları (şimdilik tek anahtar: başvurular açık mı)
-- ---------------------------------------------------------------------------
create table if not exists public.app_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.app_settings enable row level security;

drop trigger if exists app_settings_set_updated_at on public.app_settings;
create trigger app_settings_set_updated_at
  before update on public.app_settings
  for each row
  execute function public.set_updated_at();

insert into public.app_settings (key, value)
values ('worker_applications_open', 'true'::jsonb)
on conflict (key) do nothing;

-- Navbar düğmeyi göstermeden önce bu ayarı okuyor.
drop policy if exists "app settings are publicly readable" on public.app_settings;
create policy "app settings are publicly readable"
  on public.app_settings
  for select
  to anon, authenticated
  using (true);

drop policy if exists "admins manage app settings" on public.app_settings;
create policy "admins manage app settings"
  on public.app_settings
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Politika içinden okunduğu için SECURITY DEFINER.
create or replace function public.worker_applications_open()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(
    (select value = 'true'::jsonb from public.app_settings where key = 'worker_applications_open'),
    false
  );
$$;

-- ---------------------------------------------------------------------------
-- Başvurular
-- ---------------------------------------------------------------------------
do $$
begin
  if not exists (select 1 from pg_type where typname = 'application_status') then
    create type public.application_status as enum ('Pending', 'Approved', 'Rejected');
  end if;
end
$$;

create table if not exists public.worker_applications (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  user_id uuid not null references auth.users (id) on delete cascade,

  full_name text not null check (char_length(trim(full_name)) between 1 and 120),
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone text check (phone is null or char_length(trim(phone)) between 5 and 32),
  city text check (city is null or char_length(trim(city)) <= 120),

  -- Formdaki serbest metin alanları.
  experience text not null check (char_length(trim(experience)) between 20 and 2000),
  availability text check (availability is null or char_length(availability) <= 500),

  status public.application_status not null default 'Pending',
  reviewed_at timestamptz,
  reviewed_by uuid references auth.users (id) on delete set null,
  review_note text check (review_note is null or char_length(review_note) <= 500)
);

alter table public.worker_applications enable row level security;

drop trigger if exists worker_applications_set_updated_at on public.worker_applications;
create trigger worker_applications_set_updated_at
  before update on public.worker_applications
  for each row
  execute function public.set_updated_at();

create index if not exists worker_applications_status_idx
  on public.worker_applications (status, created_at desc);

-- Aynı anda yalnızca bir bekleyen başvuru olabilir. Reddedilenler duruyor —
-- kullanıcı tekrar başvurabilsin, admin de geçmişi görebilsin diye.
create unique index if not exists worker_applications_one_pending_per_user
  on public.worker_applications (user_id)
  where status = 'Pending';

-- ---------------------------------------------------------------------------
-- Politikalar
-- ---------------------------------------------------------------------------
drop policy if exists "users read their own applications" on public.worker_applications;
create policy "users read their own applications"
  on public.worker_applications
  for select
  to authenticated
  using (user_id = auth.uid());

-- Başvuru yalnızca başvurular açıkken ve kişi zaten worker değilken açılabilir.
-- `status` sütununa dokunulmuyor çünkü kullanıcıya update politikası hiç
-- verilmedi; kendi başvurusunu onaylaması mümkün değil.
drop policy if exists "users submit their own application" on public.worker_applications;
create policy "users submit their own application"
  on public.worker_applications
  for insert
  to authenticated
  with check (
    user_id = auth.uid()
    and status = 'Pending'::public.application_status
    and public.worker_applications_open()
    and not exists (
      select 1 from public.workers where workers.user_id = auth.uid()
    )
  );

drop policy if exists "admins manage applications" on public.worker_applications;
create policy "admins manage applications"
  on public.worker_applications
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- Worker kaydı açma — yalnızca onay yolundan çağrılır
-- ---------------------------------------------------------------------------
-- 0012'deki become_worker() ile aynı mantık, farkı hedef kullanıcıyı parametre
-- alması. Kullanıcıya execute verilmiyor.
create or replace function public.provision_worker(target_user_id uuid)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  user_email text;
  display_name text;
  worker_id uuid;
begin
  select id into worker_id from public.workers where user_id = target_user_id;

  if worker_id is not null then
    return worker_id;
  end if;

  select email into user_email from auth.users where id = target_user_id;

  if user_email is null then
    raise exception 'hesabın e-posta adresi yok' using errcode = 'invalid_parameter_value';
  end if;

  -- Admin aynı e-posta ile bağlanmamış bir kayıt açtıysa yeni satır açmak
  -- yerine o sahipleniliyor; `status` admin ne bıraktıysa öyle kalır.
  update public.workers
  set user_id = target_user_id
  where lower(email) = lower(user_email)
    and user_id is null
  returning id into worker_id;

  if worker_id is null then
    select nullif(trim(coalesce(full_name, '')), '')
    into display_name
    from public.profiles
    where id = target_user_id;

    insert into public.workers (user_id, name, email, status, type)
    values (
      target_user_id,
      coalesce(display_name, split_part(user_email, '@', 1)),
      user_email,
      'Active'::public.worker_status,
      'Staff'::public.worker_account_type
    )
    returning id into worker_id;
  end if;

  insert into public.user_roles (user_id, role)
  values (target_user_id, 'worker'::public.app_role)
  on conflict (user_id, role) do nothing;

  return worker_id;
end;
$$;

revoke all on function public.provision_worker(uuid) from public, anon, authenticated;

-- Kendi kendine worker olma yolu kapatıldı — artık başvuru + onay gerekiyor.
drop function if exists public.become_worker();

-- ---------------------------------------------------------------------------
-- Başvuru inceleme
-- ---------------------------------------------------------------------------
create or replace function public.review_worker_application(
  application_id uuid,
  approve boolean,
  note text default null
)
returns public.application_status
language plpgsql
security definer
set search_path = ''
as $$
declare
  target public.worker_applications;
  next_status public.application_status;
begin
  if not public.is_admin() then
    raise exception 'bu işlem için yönetici olmanız gerekiyor' using errcode = 'insufficient_privilege';
  end if;

  select * into target from public.worker_applications where id = application_id;

  if target.id is null then
    raise exception 'başvuru bulunamadı' using errcode = 'no_data_found';
  end if;

  if target.status <> 'Pending'::public.application_status then
    raise exception 'bu başvuru zaten sonuçlanmış' using errcode = 'check_violation';
  end if;

  next_status := case when approve
    then 'Approved'::public.application_status
    else 'Rejected'::public.application_status
  end;

  update public.worker_applications
  set status = next_status,
      reviewed_at = now(),
      reviewed_by = auth.uid(),
      review_note = nullif(trim(coalesce(note, '')), '')
  where id = application_id;

  if approve then
    perform public.provision_worker(target.user_id);
  end if;

  return next_status;
end;
$$;

revoke all on function public.review_worker_application(uuid, boolean, text) from public, anon;
grant execute on function public.review_worker_application(uuid, boolean, text) to authenticated;

-- ---------------------------------------------------------------------------
-- Bildirimler (0011'deki desenle aynı)
-- ---------------------------------------------------------------------------
create or replace function public.notify_admins_on_worker_application()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  admin_id uuid;
begin
  for admin_id in select user_id from public.user_roles where role = 'admin' loop
    insert into public.notifications (recipient_id, event_id, message)
    values (admin_id, null, new.full_name || ' applied to become a worker');
  end loop;

  return new;
end;
$$;

drop trigger if exists worker_applications_notify_admins on public.worker_applications;
create trigger worker_applications_notify_admins
  after insert on public.worker_applications
  for each row
  execute function public.notify_admins_on_worker_application();

create or replace function public.notify_applicant_on_review()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.status is distinct from old.status and new.status <> 'Pending'::public.application_status then
    insert into public.notifications (recipient_id, event_id, message)
    values (
      new.user_id,
      null,
      case when new.status = 'Approved'::public.application_status
        then 'Your worker application was approved — the Worker Console is now open to you'
        else 'Your worker application was not approved this time'
      end
    );
  end if;

  return new;
end;
$$;

drop trigger if exists worker_applications_notify_applicant on public.worker_applications;
create trigger worker_applications_notify_applicant
  after update on public.worker_applications
  for each row
  execute function public.notify_applicant_on_review();
