-- Kullanıcının kendi kendine worker olması.
--
-- Şimdiye kadar `workers` satırını yalnızca admin açıyordu ve satır hiçbir
-- zaman bir auth kullanıcısına bağlanmıyordu (`AdminWorkers.addWorker`
-- `user_id` göndermiyor). `useCurrentWorker` kaydı `user_id` üzerinden
-- aradığı için worker olarak giriş yapan kişi worker paneline hiç
-- ulaşamıyordu. Bu fonksiyon bağlama adımını kullanıcının kendisine veriyor.
--
-- Neden politika değil de RPC: üç iş birden yapılıyor ve ikisi kullanıcının
-- doğrudan yazamayacağı yerlere dokunuyor — `workers.user_id` kendi id'sine
-- sabitlenmeli, `user_roles`'a yazma normal kullanıcıya kapalı, ve admin'in
-- önceden açtığı bağlanmamış kayıt varsa yenisini oluşturmak yerine o
-- sahiplenilmeli.

create or replace function public.become_worker()
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  user_email text;
  display_name text;
  worker_id uuid;
begin
  if uid is null then
    raise exception 'giriş yapmanız gerekiyor' using errcode = 'insufficient_privilege';
  end if;

  select id into worker_id from public.workers where user_id = uid;

  -- Zaten bağlı bir kaydı varsa durumuna dokunulmuyor. Admin birini Passive
  -- yaptıysa kullanıcı bu düğmeye basarak kendini tekrar aktifleştirememeli.
  if worker_id is null then
    select email into user_email from auth.users where id = uid;

    if user_email is null then
      raise exception 'hesabın e-posta adresi yok' using errcode = 'invalid_parameter_value';
    end if;

    -- Admin aynı e-posta ile bağlanmamış bir kayıt açtıysa yeni satır
    -- açmak yerine o sahipleniliyor; `status` admin ne bıraktıysa öyle kalır.
    update public.workers
    set user_id = uid
    where lower(email) = lower(user_email)
      and user_id is null
    returning id into worker_id;

    if worker_id is null then
      select nullif(trim(coalesce(full_name, '')), '')
      into display_name
      from public.profiles
      where id = uid;

      insert into public.workers (user_id, name, email, status, type)
      values (
        uid,
        coalesce(display_name, split_part(user_email, '@', 1)),
        user_email,
        'Active'::public.worker_status,
        'Staff'::public.worker_account_type
      )
      returning id into worker_id;
    end if;
  end if;

  insert into public.user_roles (user_id, role)
  values (uid, 'worker'::public.app_role)
  on conflict (user_id, role) do nothing;

  return worker_id;
end;
$$;

revoke all on function public.become_worker() from public, anon;
grant execute on function public.become_worker() to authenticated;
