-- Profiller, roller ve sonraki migration'ların kullandığı yardımcı fonksiyonlar.
--
-- Rol bilgisi bilerek `profiles` tablosuna konmadı: kullanıcı kendi profilini
-- güncelleyebildiği için rol de orada olsaydı herkes kendini admin yapabilirdi.
-- Roller ayrı bir tabloda tutuluyor ve o tabloya normal kullanıcıların yazma
-- izni yok — rol atama yalnızca service_role ile (panel veya Edge Function).

-- ---------------------------------------------------------------------------
-- updated_at tetikleyicisi — sonraki migration'lar da bunu kullanıyor
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- Roller
-- ---------------------------------------------------------------------------
do $$
begin
  if not exists (select 1 from pg_type where typname = 'app_role') then
    create type public.app_role as enum ('admin', 'worker', 'organizer');
  end if;
end
$$;

create table if not exists public.user_roles (
  user_id uuid not null references auth.users (id) on delete cascade,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  primary key (user_id, role)
);

alter table public.user_roles enable row level security;

-- Kullanıcı yalnızca kendi rollerini görebilir. Insert/update/delete politikası
-- tanımlanmadı; rol atama service_role gerektirir.
drop policy if exists "users can read their own roles" on public.user_roles;
create policy "users can read their own roles"
  on public.user_roles
  for select
  to authenticated
  using (user_id = auth.uid());

-- RLS politikalarının içinden çağrıldığı için SECURITY DEFINER: aksi halde
-- politika user_roles'u okumaya çalışır, o da kendi politikasını tetikler ve
-- sonsuz döngüye girer. search_path boşaltıldı, isimler tam nitelikli yazıldı.
create or replace function public.has_role(check_user_id uuid, check_role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.user_roles
    where user_id = check_user_id
      and role = check_role
  );
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select public.has_role(auth.uid(), 'admin'::public.app_role);
$$;

-- ---------------------------------------------------------------------------
-- Profiller
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  full_name text check (char_length(trim(full_name)) between 1 and 120),
  avatar_url text,
  phone text check (phone is null or char_length(trim(phone)) between 5 and 32),
  city text check (city is null or char_length(trim(city)) <= 120),
  -- Kullanıcının ilgilendiği kategoriler; öneri/filtre ekranları için.
  interests text[] not null default '{}'
);

alter table public.profiles enable row level security;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row
  execute function public.set_updated_at();

drop policy if exists "users can read their own profile" on public.profiles;
create policy "users can read their own profile"
  on public.profiles
  for select
  to authenticated
  using (id = auth.uid());

drop policy if exists "admins can read every profile" on public.profiles;
create policy "admins can read every profile"
  on public.profiles
  for select
  to authenticated
  using (public.is_admin());

drop policy if exists "users can create their own profile" on public.profiles;
create policy "users can create their own profile"
  on public.profiles
  for insert
  to authenticated
  with check (id = auth.uid());

drop policy if exists "users can update their own profile" on public.profiles;
create policy "users can update their own profile"
  on public.profiles
  for update
  to authenticated
  using (id = auth.uid())
  with check (id = auth.uid());

-- Kayıt olan her kullanıcı için profil satırı otomatik açılır; uygulamanın
-- ayrıca insert yapması gerekmez. Ad, signUp sırasında gönderilen
-- `options.data.full_name` alanından okunur.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  -- full_name'de 120 karakter sınırı var; uzun ad yüzünden kayıt tamamen
  -- başarısız olmasın diye kırpılıyor.
  insert into public.profiles (id, full_name, avatar_url)
  values (
    new.id,
    left(nullif(trim(coalesce(new.raw_user_meta_data ->> 'full_name', '')), ''), 120),
    nullif(trim(coalesce(new.raw_user_meta_data ->> 'avatar_url', '')), '')
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();
