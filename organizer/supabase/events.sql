-- MeetPoint: events, tickets, check-ins (dashboard metrics)

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations (id) on delete cascade,
  title text not null,
  status text not null default 'draft'
    check (status in ('draft', 'published', 'cancelled', 'completed')),
  starts_at timestamptz,
  ends_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.tickets (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events (id) on delete cascade,
  organization_id uuid not null references public.organizations (id) on delete cascade,
  buyer_email text,
  status text not null default 'sold'
    check (status in ('sold', 'refunded', 'cancelled')),
  sold_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table if not exists public.check_ins (
  id uuid primary key default gen_random_uuid(),
  ticket_id uuid not null references public.tickets (id) on delete cascade,
  event_id uuid not null references public.events (id) on delete cascade,
  organization_id uuid not null references public.organizations (id) on delete cascade,
  checked_in_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create index if not exists events_org_status_idx
  on public.events (organization_id, status);

create index if not exists tickets_org_sold_at_idx
  on public.tickets (organization_id, sold_at);

create index if not exists check_ins_org_checked_in_at_idx
  on public.check_ins (organization_id, checked_in_at);

alter table public.events enable row level security;
alter table public.tickets enable row level security;
alter table public.check_ins enable row level security;

create policy "events_select_member"
  on public.events for select
  using (
    exists (
      select 1 from public.organization_members m
      where m.organization_id = events.organization_id
        and m.user_id = auth.uid()
    )
  );

create policy "tickets_select_member"
  on public.tickets for select
  using (
    exists (
      select 1 from public.organization_members m
      where m.organization_id = tickets.organization_id
        and m.user_id = auth.uid()
    )
  );

create policy "check_ins_select_member"
  on public.check_ins for select
  using (
    exists (
      select 1 from public.organization_members m
      where m.organization_id = check_ins.organization_id
        and m.user_id = auth.uid()
    )
  );

-- Yazma politikaları (owner/staff) — takım modülleri genişletebilir
create policy "events_write_staff"
  on public.events for all
  using (
    exists (
      select 1 from public.organization_members m
      where m.organization_id = events.organization_id
        and m.user_id = auth.uid()
        and m.role in ('owner', 'staff')
    )
  )
  with check (
    exists (
      select 1 from public.organization_members m
      where m.organization_id = events.organization_id
        and m.user_id = auth.uid()
        and m.role in ('owner', 'staff')
    )
  );

create policy "tickets_write_staff"
  on public.tickets for all
  using (
    exists (
      select 1 from public.organization_members m
      where m.organization_id = tickets.organization_id
        and m.user_id = auth.uid()
        and m.role in ('owner', 'staff')
    )
  )
  with check (
    exists (
      select 1 from public.organization_members m
      where m.organization_id = tickets.organization_id
        and m.user_id = auth.uid()
        and m.role in ('owner', 'staff')
    )
  );

create policy "check_ins_write_staff"
  on public.check_ins for all
  using (
    exists (
      select 1 from public.organization_members m
      where m.organization_id = check_ins.organization_id
        and m.user_id = auth.uid()
        and m.role in ('owner', 'staff')
    )
  )
  with check (
    exists (
      select 1 from public.organization_members m
      where m.organization_id = check_ins.organization_id
        and m.user_id = auth.uid()
        and m.role in ('owner', 'staff')
    )
  );
