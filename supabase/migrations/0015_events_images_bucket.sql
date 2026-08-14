-- Etkinlik görselleri: bucket adı düzeltmesi + etkinlik başına klasör.
--
-- İki sorun vardı:
--
-- 1) İsim uyuşmuyordu. 0006 `event-images` (tekil) bucket'ını oluşturuyor ve
--    uygulama da oraya yüklüyordu; paneldeki gerçek bucket ise
--    `events-images` (çoğul). Yükleme, var olmayan bucket'a gittiği için
--    "Bucket not found" ile düşüyordu.
--
-- 2) Dosya yolu `<kullanıcı id>/<dosya>` biçimindeydi; panelde görseller
--    kullanıcıya göre gruplanıyor, etkinliğe göre gruplanmıyordu. Yol artık
--    `<etkinlik id>/<kullanıcı id>/<dosya>` — böylece her etkinliğin kendi
--    klasörü oluyor.
--
-- Yazma güvenliği aynı kalıyor: yolun İKİNCİ parçası yükleyenin kendi
-- kullanıcı id'si olmak zorunda, yani kimse başkasının dosyasının üstüne
-- yazamıyor. (0006'da bu birinci parçaydı.)
--
-- Not: 0006'daki `event-images` bucket'ı silinmiyor. Eski etkinliklerin
-- görselleri oradaki genel URL'lerle kayıtlı ve silinirse kırılırlar.

insert into storage.buckets (id, name, public)
values ('events-images', 'events-images', true)
on conflict (id) do nothing;

-- Bucket panelden elle açılmışsa `public` false kalmış olabilir; uygulama
-- getPublicUrl kullandığı için açıkça public'e çekiyoruz.
update storage.buckets
set public = true
where id = 'events-images';

drop policy if exists "events images are publicly readable" on storage.objects;
create policy "events images are publicly readable"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'events-images');

-- Yol: <etkinlik id>/<kullanıcı id>/<dosya>
drop policy if exists "users can upload to their own event folder" on storage.objects;
create policy "users can upload to their own event folder"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'events-images'
    and (storage.foldername(name))[2] = auth.uid()::text
  );

drop policy if exists "users can replace their own event uploads" on storage.objects;
create policy "users can replace their own event uploads"
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'events-images'
    and (storage.foldername(name))[2] = auth.uid()::text
  )
  with check (
    bucket_id = 'events-images'
    and (storage.foldername(name))[2] = auth.uid()::text
  );

drop policy if exists "users can delete their own event uploads" on storage.objects;
create policy "users can delete their own event uploads"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'events-images'
    and (storage.foldername(name))[2] = auth.uid()::text
  );
