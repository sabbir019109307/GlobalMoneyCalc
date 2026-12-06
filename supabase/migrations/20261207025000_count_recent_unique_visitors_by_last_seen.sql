-- Count browsers active during each period, not only first-time browsers.
create or replace function public.gmc_get_visitor_stats()
returns jsonb language sql security definer set search_path = ''
as $$
  select jsonb_build_object(
    'total', (select count(*) from private.visitor_sessions),
    'today', (select count(*) from private.visitor_sessions where last_seen >= date_trunc('day', now())),
    'last7', (select count(*) from private.visitor_sessions where last_seen >= now() - interval '7 days'),
    'online', (select count(*) from private.visitor_sessions where last_seen >= now() - interval '5 minutes')
  );
$$;
revoke all on function public.gmc_get_visitor_stats() from public;
grant execute on function public.gmc_get_visitor_stats() to anon, authenticated;
