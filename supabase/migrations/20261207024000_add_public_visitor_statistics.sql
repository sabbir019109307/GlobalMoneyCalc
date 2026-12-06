-- Public, privacy-minimised aggregate visitor statistics.
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
create table if not exists private.visitor_sessions (
  visitor_id uuid primary key,
  first_seen timestamptz not null default now(),
  last_seen timestamptz not null default now()
);
create index if not exists visitor_sessions_last_seen_idx on private.visitor_sessions (last_seen desc);
revoke all on private.visitor_sessions from public, anon, authenticated;
alter table private.visitor_sessions enable row level security;

create or replace function public.gmc_record_visitor(p_visitor_id uuid)
returns void language plpgsql security definer set search_path = ''
as $$
begin
  if p_visitor_id is null then raise exception 'visitor id required'; end if;
  insert into private.visitor_sessions(visitor_id, first_seen, last_seen)
  values (p_visitor_id, now(), now())
  on conflict (visitor_id) do update set last_seen = now()
  where private.visitor_sessions.last_seen < now() - interval '30 seconds';
end;
$$;

create or replace function public.gmc_get_visitor_stats()
returns jsonb language sql security definer set search_path = ''
as $$
  select jsonb_build_object(
    'total', (select count(*) from private.visitor_sessions),
    'today', (select count(*) from private.visitor_sessions where first_seen >= date_trunc('day', now())),
    'last7', (select count(*) from private.visitor_sessions where first_seen >= now() - interval '7 days'),
    'online', (select count(*) from private.visitor_sessions where last_seen >= now() - interval '5 minutes')
  );
$$;
revoke all on function public.gmc_record_visitor(uuid) from public;
revoke all on function public.gmc_get_visitor_stats() from public;
grant execute on function public.gmc_record_visitor(uuid) to anon, authenticated;
grant execute on function public.gmc_get_visitor_stats() to anon, authenticated;
