-- Optional patch: human-readable ticket codes (app can use tickets.id until applied)

alter table public.tickets
  add column if not exists code text;

update public.tickets
set code = id::text
where code is null;

create unique index if not exists tickets_code_uidx
  on public.tickets (code);
