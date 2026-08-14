-- Etkinlik görselleri için Storage bucket'ı ve politikaları.
--
-- Bucket public: kart/detay sayfalarında herkes görebiliyor. Yükleme ise
-- yalnızca giriş yapmış kullanıcılara ve yalnızca kendi klasörlerine
-- (yol `<user id>/...` ile başlamalı) açık — böylece bir organizatör
-- başka birinin dosyasının üstüne yazamaz.

insert into storage.buckets (id, name, public)
values ('event-images', 'event-images', true)
on conflict (id) do nothing;

drop policy if exists "event images are publicly readable" on storage.objects;
create policy "event images are publicly readable"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'event-images');

drop policy if exists "users can upload to their own folder" on storage.objects;
create policy "users can upload to their own folder"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'event-images'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "users can replace their own uploads" on storage.objects;
create policy "users can replace their own uploads"
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'event-images'
    and (storage.foldername(name))[1] = auth.uid()::text
  )
  with check (
    bucket_id = 'event-images'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
