-- Etkinlik başına bilet tipi fiyatları.
--
-- Eskiden bir biletin fiyatı `events.price * ticket_tiers.multiplier` ile
-- hesaplanıyordu (tek bir taban fiyat, tipler ona göre çarpanlanıyordu).
-- Artık organizatör her tip için kendi fiyatını giriyor, bu yüzden fiyat
-- etkinlik + tip başına ayrı bir satır.
--
-- `events.price` sütunu kaldırılmadı — "Default" tipinin fiyatını yansıtacak
-- şekilde uygulama tarafından senkron tutuluyor, çünkü kart/filtre/sıralama
-- ekranları hâlâ o sütunu okuyor.

create table if not exists public.event_ticket_prices (
  event_id text not null references public.events (id) on delete cascade,
  tier_id text not null references public.ticket_tiers (id) on delete restrict,
  price integer not null default 0 check (price >= 0),
  primary key (event_id, tier_id)
);

alter table public.event_ticket_prices enable row level security;

-- Fiyatlar hassas değil, bilet seçme ekranı için herkese açık okunuyor.
drop policy if exists "event ticket prices are publicly readable" on public.event_ticket_prices;
create policy "event ticket prices are publicly readable"
  on public.event_ticket_prices
  for select
  to anon, authenticated
  using (true);

drop policy if exists "organizers manage their own event ticket prices" on public.event_ticket_prices;
create policy "organizers manage their own event ticket prices"
  on public.event_ticket_prices
  for all
  to authenticated
  using (
    exists (
      select 1
      from public.events
      join public.organizers on organizers.id = events.organizer_id
      where events.id = event_ticket_prices.event_id
        and organizers.owner_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1
      from public.events
      join public.organizers on organizers.id = events.organizer_id
      where events.id = event_ticket_prices.event_id
        and organizers.owner_id = auth.uid()
    )
  );

drop policy if exists "admins manage event ticket prices" on public.event_ticket_prices;
create policy "admins manage event ticket prices"
  on public.event_ticket_prices
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Bilet tipi kataloğu (free/student/vip/vip-plus) daha önce yalnızca
-- seed.sql'de ekleniyordu — o dosya isteğe bağlı demo içerik olduğu için,
-- seed hiç çalıştırılmadan bir etkinlik oluşturulursa event_ticket_prices
-- foreign key hatası veriyordu. Katalog demo veri değil, çekirdek referans
-- veri; migration'ın kendisi eklesin ki her kurulumda garanti var olsun.
insert into public.ticket_tiers (id, name, description, multiplier, badge, sort_order) values
  ('free', 'Free entry', 'Access to the main sessions. Seating is first come, first served.', 0, null, 1),
  ('student', 'Default', 'Standard admission — no discount or upgrade attached.', 0.5, null, 2),
  ('vip', 'VIP', 'Reserved seating, priority entry, and the networking hour afterwards.', 2, 'Popular', 3),
  ('vip-plus', 'VIP+', 'Everything in VIP plus backstage access, the speaker dinner, and merch.', 3, null, 4)
on conflict (id) do nothing;

-- "Student" tipi artık genel amaçlı "Default" (standart fiyat) tipi olarak
-- gösteriliyor. Id aynı kalıyor — mevcut biletlerdeki tier_id referansları
-- bozulmasın diye — yalnızca ad/açıklama değişti. (Zaten yukarıdaki insert
-- doğru adla ekliyor; bu update yalnızca daha önce seed.sql ile "Student"
-- adıyla eklenmiş satırları düzeltmek için kalıyor.)
update public.ticket_tiers
set name = 'Default', description = 'Standard admission — no discount or upgrade attached.'
where id = 'student';
