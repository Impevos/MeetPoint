-- Admin panelinin gerçek veriyle çalışması için eksik iki parça:
--
-- 1. `profiles` tablosunda e-posta yoktu. Anon/authenticated anahtarla
--    `auth.users`'a sorgu atılamıyor (RLS yok, servis rolü gerekir), o yüzden
--    admin ekranı kullanıcı listesinde e-posta gösteremiyordu. E-postayı
--    kayıt anında `handle_new_user` tetikleyicisiyle `profiles`'a kopyalıyoruz.
--
-- 2. `user_roles` tablosunda yalnızca "kendi rolünü oku" politikası vardı.
--    Admin ekranı başka kullanıcıların rolünü (admin/worker/organizer)
--    göstermek için tüm satırları okuyabilmeli.

alter table public.profiles add column if not exists email text;

update public.profiles as p
set email = u.email
from auth.users as u
where p.id = u.id
  and p.email is null;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, avatar_url, email)
  values (
    new.id,
    left(nullif(trim(coalesce(new.raw_user_meta_data ->> 'full_name', '')), ''), 120),
    nullif(trim(coalesce(new.raw_user_meta_data ->> 'avatar_url', '')), ''),
    new.email
  )
  on conflict (id) do update set email = excluded.email;

  return new;
end;
$$;

drop policy if exists "admins can read every role" on public.user_roles;
create policy "admins can read every role"
  on public.user_roles
  for select
  to authenticated
  using (public.is_admin());
