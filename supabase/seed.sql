-- Demo verisi — `src/data/*.ts` içindeki sabit içeriğin tablo karşılığı.
--
-- Migration'lardan sonra, tek seferlik çalıştırılır. Tamamı `on conflict do
-- nothing` ile yazıldığı için tekrar çalıştırmak zarar vermez.
--
-- Not: bilet ekleme `tickets_sync_attendees` tetikleyicisini çalıştırıp
-- `events.attendees` değerini artırıyor. Aşağıdaki etkinliklerde başlangıç
-- katılımcı sayısı, eklenecek demo bilet adedi kadar düşük yazıldı; seed
-- bittiğinde sayılar `src/data/events.ts` ile birebir aynı oluyor.

-- ---------------------------------------------------------------------------
-- Bilet tipleri
-- ---------------------------------------------------------------------------
insert into public.ticket_tiers (id, name, description, multiplier, badge, sort_order) values
  ('free', 'Free entry', 'Access to the main sessions. Seating is first come, first served.', 0, null, 1),
  ('student', 'Default', 'Standard admission — no discount or upgrade attached.', 0.5, null, 2),
  ('vip', 'VIP', 'Reserved seating, priority entry, and the networking hour afterwards.', 2, 'Popular', 3),
  ('vip-plus', 'VIP+', 'Everything in VIP plus backstage access, the speaker dinner, and merch.', 3, null, 4)
on conflict (id) do nothing;

-- ---------------------------------------------------------------------------
-- Organizatörler
-- ---------------------------------------------------------------------------
-- Sabit uuid'ler: seed yeniden çalıştırıldığında etkinlik bağları bozulmasın.
insert into public.organizers (id, name, tagline, avatar_url, approved) values
  ('11111111-0000-4000-8000-000000000001', 'DesignTech Collective', 'Conferences for builders since 2016', 'https://picsum.photos/seed/designtech-collective/200/200', true),
  ('11111111-0000-4000-8000-000000000002', 'Riverside Clay Studio', 'Community pottery studio in SE Portland', 'https://picsum.photos/seed/riverside-clay/200/200', true),
  ('11111111-0000-4000-8000-000000000003', 'Nightshift Presents', 'Live shows across Brooklyn and Queens', 'https://picsum.photos/seed/nightshift-presents/200/200', true),
  ('11111111-0000-4000-8000-000000000004', 'Applied AI Group', 'Practitioner-led events on shipping AI', 'https://picsum.photos/seed/applied-ai-group/200/200', true),
  ('11111111-0000-4000-8000-000000000005', 'Chicago Sketch Society', 'Weekly drawing walks, open to everyone', 'https://picsum.photos/seed/chicago-sketch/200/200', true),
  ('11111111-0000-4000-8000-000000000006', 'Seedstage NYC', 'Connecting first-time founders with capital', 'https://picsum.photos/seed/seedstage-nyc/200/200', true),
  ('11111111-0000-4000-8000-000000000007', 'Tokens & Co.', 'Design system training for product teams', 'https://picsum.photos/seed/tokens-and-co/200/200', true),
  ('11111111-0000-4000-8000-000000000008', 'Coastline Race Series', 'Road and trail races along the Pacific', 'https://picsum.photos/seed/coastline-race/200/200', true),
  ('11111111-0000-4000-8000-000000000009', 'Crescent City Sounds', 'Free neighbourhood music nights', 'https://picsum.photos/seed/crescent-city-sounds/200/200', true),
  ('11111111-0000-4000-8000-000000000010', 'MOCA Public Programs', 'Evening talks and tours at the museum', 'https://picsum.photos/seed/moca-public-programs/200/200', true),
  ('11111111-0000-4000-8000-000000000011', 'Northwest Growth Lab', 'Operator-run marketing summits', 'https://picsum.photos/seed/northwest-growth-lab/200/200', true),
  ('11111111-0000-4000-8000-000000000012', 'Ferrous Workshops', 'Systems programming, taught hands-on', 'https://picsum.photos/seed/ferrous-workshops/200/200', true)
on conflict (id) do nothing;

-- ---------------------------------------------------------------------------
-- Etkinlikler
-- ---------------------------------------------------------------------------
insert into public.events (
  id, organizer_id, title, description, image, category,
  date_label, start_date, time_label, location, venue,
  price, attendees, capacity, organizer_message, highlight, published, approved
) values
  (
    'global-dev-summit', '11111111-0000-4000-8000-000000000001',
    'Global Dev Summit 2024',
    'Join thousands of developers for three days of deep technical sessions, networking, and the latest in cloud infrastructure, AI, and frontend frameworks.',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCenyxvS05REYCmN4wz5isZUCmgWbd8D8Jx-4tDM-iKQE8FK5BehroUbjm4hRZTbPlu17qTcx67eX_h5SawdzpyIZ7jS_CFYsBRg9gyFAKr53x1Du7e4Xwxasn8FzXvan0qAP9VOQvugQ3MuwfqQJhSv5T5bA7lNnQstadI9iJGu5umW9XtCgmYUQz3MQ4XfiRqOlj4bzjFF2vKUmhBUmTptnTEPG3D-z7jB70QIvvAJSXZxtlC_K2n',
    'Tech', 'Aug 3-5', '2026-08-03', '9:00 AM - 6:00 PM PST',
    'San Francisco, CA', 'Moscone Center',
    199, 2397, 3000,
    'Doors open at 8:00 AM on day one — come early if you want a seat at the keynote. Bring a laptop for the afternoon workshop tracks.',
    'Tomorrow', true, true
  ),
  (
    'mastering-ceramics', '11111111-0000-4000-8000-000000000002',
    'Mastering Ceramics',
    'A hands-on workshop for beginners wanting to learn the basics of wheel throwing and glazing techniques.',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBliC1Ab-r8BrONTNMCVRf_VBrvxz6FDue6TK9qvUhZU_76r1yRrAOUzVT-iv-AY4CKiGj0bYpYLnMfS3KQ5JKrQCVPQfFN255Fq4udUmpIrpcMWAIJWYMkT5zR0XSdAclaXwDNevvkHJYZwbvEFbjw00V0ImxY9Y-_sxj72edL_u-l2P6r3lpu3kIROQz4d5DPri9FnXHzX5MpunD1BBgD4MwS18uAwnbvoJWYAboobDcSpX12xlvv',
    'Workshop', 'Aug 6', '2026-08-06', '1:00 PM - 5:00 PM PST',
    'Portland, OR', 'Riverside Clay Studio',
    0, 48, 50,
    'Clay, tools, and firing are all included — just wear something you do not mind getting messy. Pieces are ready for pickup two weeks later.',
    null, true, true
  ),
  (
    'indie-night-live', '11111111-0000-4000-8000-000000000003',
    'Indie Night Live',
    'Four rising indie bands, one warehouse stage, and a late-night set from a surprise headliner.',
    'https://picsum.photos/seed/indie-night-live/800/600',
    'Music', 'Aug 5', '2026-08-05', '8:00 PM - 1:00 AM EST',
    'Brooklyn, NY', 'The Warehouse on Wythe',
    35, 918, 1000,
    'Strictly 18+, ID required at the door. The surprise headliner goes on at midnight — do not leave early.',
    null, true, true
  ),
  (
    'ai-product-conf', '11111111-0000-4000-8000-000000000004',
    'AI Product Conference',
    'How teams are shipping AI features that people actually use — case studies, evaluation strategies, and live product teardowns.',
    'https://picsum.photos/seed/ai-product-conf/800/600',
    'Tech', 'Aug 8', '2026-08-08', '10:00 AM - 7:00 PM CST',
    'Austin, TX', 'Palmer Events Center',
    149, 1848, 2000,
    'Every talk ends with a live teardown, so bring questions about your own product. Slides are shared with attendees the same evening.',
    null, true, true
  ),
  (
    'urban-sketching', '11111111-0000-4000-8000-000000000005',
    'Urban Sketching Walk',
    'A guided afternoon of drawing the city skyline. Materials included, no experience necessary.',
    'https://picsum.photos/seed/urban-sketching/800/600',
    'Art', 'Aug 9', '2026-08-09', '2:00 PM - 5:00 PM CST',
    'Chicago, IL', 'Millennium Park — North Gate',
    25, 120, 120,
    'We meet at the north gate and walk about two kilometers over the afternoon — comfortable shoes help. Sketchbooks and pencils are provided.',
    null, true, true
  ),
  (
    'startup-pitch-day', '11111111-0000-4000-8000-000000000006',
    'Startup Pitch Day',
    'Twelve early-stage founders pitch to a panel of investors, followed by open networking.',
    'https://picsum.photos/seed/startup-pitch-day/800/600',
    'Business', 'Aug 14', '2026-08-14', '6:00 PM - 9:30 PM EST',
    'New York, NY', 'Flatiron Founders Hall',
    0, 640, 800,
    'Pitches start at 6:30 PM sharp. If you are a founder hoping for feedback, stay for the open networking hour afterwards.',
    null, true, true
  ),
  (
    'design-systems-workshop', '11111111-0000-4000-8000-000000000007',
    'Design Systems Workshop',
    'Build a token-driven design system from scratch in one day — theming, component APIs, and handoff to engineering.',
    'https://picsum.photos/seed/design-systems-workshop/800/600',
    'Workshop', 'Aug 19', '2026-08-19', '9:00 AM - 4:00 PM UTC',
    'Remote', 'Online — link sent before the session',
    89, 310, 400,
    'The join link goes out 24 hours in advance. Install Figma and Node 20 beforehand so you can follow the build along live.',
    null, true, true
  ),
  (
    'sunrise-half-marathon', '11111111-0000-4000-8000-000000000008',
    'Sunrise Half Marathon',
    'A coastal 21K starting at first light, with pace groups for every level and a beachfront finish.',
    'https://picsum.photos/seed/sunrise-half-marathon/800/600',
    'Sports', 'Aug 23', '2026-08-23', '5:30 AM - 11:00 AM PST',
    'San Diego, CA', 'Mission Bay Park',
    60, 3100, 3500,
    'Packet pickup is the day before at Mission Bay Park. Pace groups from 1:30 to 2:45 line up behind the start banner.',
    null, true, true
  ),
  (
    'jazz-in-the-park', '11111111-0000-4000-8000-000000000009',
    'Jazz in the Park',
    'An open-air evening of brass, blues, and food trucks in the heart of the city.',
    'https://picsum.photos/seed/jazz-in-the-park/800/600',
    'Music', 'Aug 30', '2026-08-30', '6:00 PM - 11:00 PM CST',
    'New Orleans, LA', 'Louis Armstrong Park',
    0, 5400, 6000,
    'Bring a blanket and come hungry — twelve food trucks line the east lawn from 5:00 PM. The event runs rain or shine.',
    null, true, true
  ),
  (
    'modern-art-after-hours', '11111111-0000-4000-8000-000000000010',
    'Modern Art After Hours',
    'The museum stays open late for a curator-led tour of the new contemporary wing.',
    'https://picsum.photos/seed/modern-art-after-hours/800/600',
    'Art', 'Sep 3', '2026-09-03', '7:00 PM - 10:00 PM PST',
    'Los Angeles, CA', 'LA Museum of Contemporary Art',
    20, 460, 500,
    'Tours leave the atrium every 30 minutes and the last one starts at 9:00 PM. Photography without flash is welcome.',
    null, true, true
  ),
  (
    'growth-marketing-summit', '11111111-0000-4000-8000-000000000011',
    'Growth Marketing Summit',
    'Two days of retention, pricing, and lifecycle marketing tactics from operators who ran them.',
    'https://picsum.photos/seed/growth-marketing-summit/800/600',
    'Business', 'Sep 10-11', '2026-09-10', '9:30 AM - 5:30 PM PST',
    'Seattle, WA', 'Bell Harbor Conference Center',
    249, 780, 900,
    'Day two is entirely workshop format with a cap of 40 people per room — pick your sessions early once the schedule opens.',
    null, true, true
  ),
  (
    'rust-systems-bootcamp', '11111111-0000-4000-8000-000000000012',
    'Rust Systems Bootcamp',
    'A weekend of ownership, lifetimes, and async internals — bring a laptop and a working toolchain.',
    'https://picsum.photos/seed/rust-systems-bootcamp/800/600',
    'Tech', 'Sep 17-18', '2026-09-17', '10:00 AM - 6:00 PM UTC',
    'Remote', 'Online — link sent before the session',
    129, 540, 600,
    'Install the latest stable Rust toolchain before Saturday — we start writing code in the first twenty minutes and there is no setup time.',
    null, true, true
  )
on conflict (id) do nothing;

-- ---------------------------------------------------------------------------
-- Worker hesapları
-- ---------------------------------------------------------------------------
-- `user_id` boş: bu satırlar auth kullanıcısı oluşturulup bağlanmayı bekliyor.
-- Bağlama adımı için supabase/README.md'ye bakın.
insert into public.workers (id, name, email, status, type, temporary, provided_by_organizer, created_at) values
  ('22222222-0000-4000-8000-000000000001', 'Marcus Webb', 'marcus.webb@meetpoint.io', 'Active', 'Staff', false, null, '2026-07-02T09:00:00Z'),
  ('22222222-0000-4000-8000-000000000002', 'Priya Nair', 'priya.nair@meetpoint.io', 'Active', 'Staff', false, null, '2026-07-02T09:00:00Z'),
  ('22222222-0000-4000-8000-000000000003', 'DesignTech Crew — Sam', 'sam@designtechcollective.com', 'Active', 'Organizer-provided', true, 'DesignTech Collective', '2026-07-28T09:00:00Z'),
  ('22222222-0000-4000-8000-000000000004', 'Riverside Clay — Jo', 'jo@riversideclay.com', 'Passive', 'Organizer-provided', true, 'Riverside Clay Studio', '2026-06-20T09:00:00Z')
on conflict (id) do nothing;

insert into public.worker_event_assignments (worker_id, event_id) values
  ('22222222-0000-4000-8000-000000000001', 'global-dev-summit'),
  ('22222222-0000-4000-8000-000000000001', 'ai-product-conf'),
  ('22222222-0000-4000-8000-000000000002', 'indie-night-live'),
  ('22222222-0000-4000-8000-000000000003', 'global-dev-summit'),
  ('22222222-0000-4000-8000-000000000004', 'mastering-ceramics')
on conflict (worker_id, event_id) do nothing;

insert into public.worker_unavailable_dates (worker_id, unavailable_on) values
  ('22222222-0000-4000-8000-000000000001', '2026-08-19'),
  ('22222222-0000-4000-8000-000000000002', '2026-08-08'),
  ('22222222-0000-4000-8000-000000000002', '2026-08-09')
on conflict (worker_id, unavailable_on) do nothing;

-- ---------------------------------------------------------------------------
-- Demo biletler
-- ---------------------------------------------------------------------------
-- `user_id` boş çünkü taze bir projede henüz auth kullanıcısı yok; QR ve PNR
-- akışını denemek için yeterli.
insert into public.tickets (
  event_id, tier_id, attendee_name, pnr, price_paid, checked_in, checked_in_at, checked_in_by
) values
  ('global-dev-summit', 'vip', 'Alan Turing', 'GDS-4F2K', 398, true, '2026-08-03T09:04:00Z', '22222222-0000-4000-8000-000000000001'),
  ('global-dev-summit', 'student', 'Katherine Johnson', 'GDS-7Q9X', 100, false, null, null),
  ('global-dev-summit', 'free', 'Margaret Hamilton', 'GDS-2M8L', 0, false, null, null),
  ('ai-product-conf', 'vip-plus', 'Grace Hopper', 'AIC-9D3R', 447, false, null, null),
  ('ai-product-conf', 'free', 'Ada Lovelace', 'AIC-5T1B', 0, true, '2026-08-08T10:12:00Z', '22222222-0000-4000-8000-000000000001'),
  ('indie-night-live', 'free', 'Nick Carraway', 'INL-6H4W', 0, false, null, null),
  ('indie-night-live', 'vip', 'Jordan Baker', 'INL-3P7Y', 70, false, null, null)
on conflict (pnr) do nothing;
