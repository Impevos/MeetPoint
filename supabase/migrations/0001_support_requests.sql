create table if not exists public.support_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(trim(name)) between 1 and 120),
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  topic text not null check (char_length(topic) <= 80),
  message text not null check (char_length(trim(message)) between 20 and 5000),
  handled boolean not null default false
);

alter table public.support_requests enable row level security;

-- Ziyaretçiler (anon) yalnızca yeni kayıt ekleyebilir.
-- Okuma/güncelleme/silme için politika tanımlanmadı; bu işlemler yalnızca
-- service_role ile, yani Supabase panelinden veya Edge Function'dan yapılabilir.
drop policy if exists "anyone can submit a support request" on public.support_requests;
create policy "anyone can submit a support request"
  on public.support_requests
  for insert
  to anon, authenticated
  with check (true);

create index if not exists support_requests_created_at_idx
  on public.support_requests (created_at desc);
