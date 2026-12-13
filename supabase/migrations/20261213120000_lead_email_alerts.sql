-- Email alert for every new lead.
-- After a row is inserted into either lead table, the database calls the notify-new-lead Edge
-- Function (supabase/functions/notify-new-lead) with the table name and row id. The call is
-- asynchronous (pg_net), and any failure only raises a warning: an alert problem can never stop a
-- lead from being saved.

create extension if not exists pg_net with schema extensions;

-- When the alert email went out (set by the Edge Function; also stops duplicate emails).
alter table public.inquiries add column notified_at timestamptz;
alter table public.discovery_requests add column notified_at timestamptz;

create or replace function public.notify_new_lead()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  begin
    perform net.http_post(
      url := 'https://dzabavzrevlmfvsnnajx.supabase.co/functions/v1/notify-new-lead',
      body := jsonb_build_object('table', tg_table_name, 'id', new.id),
      headers := '{"Content-Type": "application/json"}'::jsonb,
      timeout_milliseconds := 10000
    );
  exception when others then
    raise warning 'notify_new_lead: could not queue alert for %.%: %', tg_table_name, new.id, sqlerrm;
  end;
  return null;
end;
$$;
revoke all on function public.notify_new_lead() from public, anon, authenticated;

create trigger inquiries_notify after insert on public.inquiries
  for each row execute function public.notify_new_lead();
create trigger discovery_requests_notify after insert on public.discovery_requests
  for each row execute function public.notify_new_lead();
