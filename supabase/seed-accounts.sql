-- Bu dosya elle çalıştırılmak üzere hazırlandı — migrations/ klasöründeki
-- diğer dosyalar gibi otomatik bir "migration" değil. 23 test hesabı zaten
-- gerçek `auth.users` kaydı olarak oluşturuldu (signUp ile, anon key
-- yeterliydi). Anon key ile yapılamayan tek kısım şu üçü — bu yüzden bu
-- dosyayı Supabase SQL Editor'da bir kere çalıştırın:
--
--   1) seed-admin@meetpoint.test hesabına admin rolü ver
--   2) 10 worker kaydını public.workers tablosuna ekle (zaten auth
--      hesaplarına bağlı — ayrıca linklemeye gerek yok)
--   3) 2 organizatörü onayla
--
-- Detaylar için proje kökündeki accounts.md dosyasına bakın.

-- 1) Admin rolü
insert into public.user_roles (user_id, role)
values ('aae6e444-bcd0-4315-8309-0448008cf220', 'admin')
on conflict do nothing;

-- 2) Worker kayıtları (zaten Active + auth hesabına bağlı)
insert into public.workers (user_id, name, email, status, type) values
  ('abf73a5c-1a50-4ba0-8845-b892cdcb4731', 'Seed Worker 1', 'seed-worker1@meetpoint.test', 'Active', 'Staff'),
  ('e4605231-c265-4fb4-93bb-4ce36aad8bb2', 'Seed Worker 2', 'seed-worker2@meetpoint.test', 'Active', 'Staff'),
  ('3822d865-b90a-4ebc-9afb-9ae2b17b49f7', 'Seed Worker 3', 'seed-worker3@meetpoint.test', 'Active', 'Staff'),
  ('03b70fbd-1226-4232-b584-68d6bcd90501', 'Seed Worker 4', 'seed-worker4@meetpoint.test', 'Active', 'Staff'),
  ('a751114a-cc96-45b5-9fb4-1839b40da2c3', 'Seed Worker 5', 'seed-worker5@meetpoint.test', 'Active', 'Staff'),
  ('5381f0a1-69fc-451b-80e2-c43f66e6cc2c', 'Seed Worker 6', 'seed-worker6@meetpoint.test', 'Active', 'Staff'),
  ('8ff15ce4-24de-464a-9b85-4bf6db469f48', 'Seed Worker 7', 'seed-worker7@meetpoint.test', 'Active', 'Staff'),
  ('918e9778-01c0-49e7-9fc1-0971ab2d9e01', 'Seed Worker 8', 'seed-worker8@meetpoint.test', 'Active', 'Staff'),
  ('cfc20bcd-8ec9-4037-acc5-c4b9430c9de8', 'Seed Worker 9', 'seed-worker9@meetpoint.test', 'Active', 'Staff'),
  ('11697a4d-56a4-469b-96bf-c1195e2c4d65', 'Seed Worker 10', 'seed-worker10@meetpoint.test', 'Active', 'Staff')
on conflict (email) do nothing;

-- 3) Organizatör onayı (organizer satırları zaten var — onboarding formuyla
-- aynı şekilde signUp sonrası kendi hesaplarından eklendiler)
update public.organizers
set approved = true
where owner_id in (
  'e6214c89-9596-4180-9ddb-df2fbcc996a8',
  'ca8cbe5a-e0d7-4494-96f1-4bd634bd5cff'
);
