-- Radiant Best: lead tables for the website's two forms.
--   public.inquiries           <- Inquiry form (Inquiry page + pop-up)
--   public.discovery_requests  <- Request Free Discovery Session form
--
-- Security model
--   * The website uses the public (anon / publishable) key. With it, visitors can only INSERT a
--     new lead into the visitor-facing columns. They can never read, change or delete any row.
--   * Pipeline columns (status, notes, deal value, follow-up dates) can only be set from the
--     Supabase dashboard or with the secret key, never from the website.
--   * Database-level checks reject malformed data, and a rate limit stops one email address from
--     flooding a table.
-- The status / deal value columns let you mark which leads became paying clients, so those can be
-- uploaded back to Google Ads as offline conversions (bidding then favours leads that pay).

-- ---------- Shared helpers ----------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

-- At most 3 submissions per email address per hour, per table.
create or replace function public.limit_lead_rate()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  recent int;
begin
  execute format(
    'select count(*) from %I.%I where lower(email) = lower($1) and created_at > now() - interval ''1 hour''',
    tg_table_schema, tg_table_name
  ) into recent using new.email;
  if recent >= 3 then
    raise exception 'Too many submissions from this email address. Please try again later.'
      using errcode = 'P0001';
  end if;
  return new;
end;
$$;
revoke all on function public.limit_lead_rate() from public, anon, authenticated;
revoke all on function public.set_updated_at() from public, anon, authenticated;

-- ---------- Inquiries ----------
create table public.inquiries (
  id                  uuid primary key default gen_random_uuid(),
  reference           text not null unique check (reference ~ '^RB-[0-9]{6}-[A-Z0-9]{3,8}$'),
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now(),

  -- What the visitor entered
  name                text not null check (char_length(btrim(name)) between 2 and 120),
  email               text not null check (char_length(email) <= 254 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]{2,}$'),
  mobile              text not null check (char_length(mobile) between 6 and 30),
  company             text check (char_length(company) <= 160),
  designation         text check (char_length(designation) <= 120),
  service_of_interest text check (char_length(service_of_interest) <= 120),
  preferred_contact   text not null default 'Mobile' check (preferred_contact in ('Mobile', 'Email')),
  message             text not null check (char_length(btrim(message)) between 5 and 5000),

  -- Where the lead came from (filled in by the website)
  form_source         text check (char_length(form_source) <= 200),   -- e.g. inquiry-page, popup:entry:/about
  lead_source         text check (char_length(lead_source) <= 120),   -- Google Ads, google / cpc, linkedin.com, Direct
  campaign            text check (char_length(campaign) <= 200),
  keyword             text check (char_length(keyword) <= 200),
  ad_content          text check (char_length(ad_content) <= 200),
  gclid               text check (char_length(gclid) <= 200),
  landing_page        text check (char_length(landing_page) <= 300),
  referrer            text check (char_length(referrer) <= 300),
  first_source        text check (char_length(first_source) <= 120),
  first_visit         date,
  days_to_convert     int check (days_to_convert between 0 and 3650),
  submitted_on_page   text check (char_length(submitted_on_page) <= 300),
  device              text check (device in ('Mobile', 'Tablet', 'Desktop')),
  flagged_spam        boolean not null default false,

  -- Your follow-up pipeline (dashboard only)
  status              text not null default 'new'
                      check (status in ('new', 'contacted', 'qualified', 'proposal_sent', 'won', 'lost', 'spam')),
  notes               text,
  next_follow_up      date,
  deal_value_inr      numeric(12, 2) check (deal_value_inr >= 0),
  won_at              timestamptz
);

comment on table public.inquiries is 'Inquiry form submissions from the website (Inquiry page and pop-up).';
create index inquiries_created_at_idx on public.inquiries (created_at desc);
create index inquiries_status_idx on public.inquiries (status);
create index inquiries_email_idx on public.inquiries (lower(email));
create index inquiries_gclid_idx on public.inquiries (gclid) where gclid is not null;

create trigger inquiries_set_updated_at before update on public.inquiries
  for each row execute function public.set_updated_at();
create trigger inquiries_rate_limit before insert on public.inquiries
  for each row execute function public.limit_lead_rate();

-- ---------- Free discovery session requests ----------
create table public.discovery_requests (
  id                  uuid primary key default gen_random_uuid(),
  reference           text not null unique check (reference ~ '^RB-[0-9]{6}-[A-Z0-9]{3,8}$'),
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now(),

  name                text not null check (char_length(btrim(name)) between 2 and 120),
  email               text not null check (char_length(email) <= 254 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]{2,}$'),
  mobile              text not null check (char_length(mobile) between 6 and 30),
  company             text check (char_length(company) <= 160),
  designation         text check (char_length(designation) <= 120),
  service_of_interest text check (char_length(service_of_interest) <= 120),
  session_mode        text check (session_mode in ('Video call', 'In person, Mumbai')),
  preferred_contact   text not null default 'Mobile' check (preferred_contact in ('Mobile', 'Email')),
  message             text check (char_length(message) <= 5000),   -- optional on this form

  form_source         text check (char_length(form_source) <= 200),
  lead_source         text check (char_length(lead_source) <= 120),
  campaign            text check (char_length(campaign) <= 200),
  keyword             text check (char_length(keyword) <= 200),
  ad_content          text check (char_length(ad_content) <= 200),
  gclid               text check (char_length(gclid) <= 200),
  landing_page        text check (char_length(landing_page) <= 300),
  referrer            text check (char_length(referrer) <= 300),
  first_source        text check (char_length(first_source) <= 120),
  first_visit         date,
  days_to_convert     int check (days_to_convert between 0 and 3650),
  submitted_on_page   text check (char_length(submitted_on_page) <= 300),
  device              text check (device in ('Mobile', 'Tablet', 'Desktop')),
  flagged_spam        boolean not null default false,

  status              text not null default 'new'
                      check (status in ('new', 'contacted', 'scheduled', 'session_done', 'proposal_sent', 'won', 'lost', 'no_show', 'spam')),
  session_at          timestamptz,   -- when the discovery session is booked for
  notes               text,
  next_follow_up      date,
  deal_value_inr      numeric(12, 2) check (deal_value_inr >= 0),
  won_at              timestamptz
);

comment on table public.discovery_requests is 'Free Discovery Session requests from the website.';
create index discovery_requests_created_at_idx on public.discovery_requests (created_at desc);
create index discovery_requests_status_idx on public.discovery_requests (status);
create index discovery_requests_email_idx on public.discovery_requests (lower(email));
create index discovery_requests_gclid_idx on public.discovery_requests (gclid) where gclid is not null;

create trigger discovery_requests_set_updated_at before update on public.discovery_requests
  for each row execute function public.set_updated_at();
create trigger discovery_requests_rate_limit before insert on public.discovery_requests
  for each row execute function public.limit_lead_rate();

-- ---------- Access: insert-only for the website ----------
alter table public.inquiries enable row level security;
alter table public.discovery_requests enable row level security;

revoke all on public.inquiries, public.discovery_requests from anon, authenticated;

grant insert (reference, name, email, mobile, company, designation, service_of_interest, preferred_contact, message,
              form_source, lead_source, campaign, keyword, ad_content, gclid, landing_page, referrer,
              first_source, first_visit, days_to_convert, submitted_on_page, device, flagged_spam)
  on public.inquiries to anon;

grant insert (reference, name, email, mobile, company, designation, service_of_interest, session_mode, preferred_contact, message,
              form_source, lead_source, campaign, keyword, ad_content, gclid, landing_page, referrer,
              first_source, first_visit, days_to_convert, submitted_on_page, device, flagged_spam)
  on public.discovery_requests to anon;

create policy "Website visitors can submit an inquiry"
  on public.inquiries for insert to anon
  with check (true);

create policy "Website visitors can request a discovery session"
  on public.discovery_requests for insert to anon
  with check (true);
-- No select / update / delete policies: the website can never read or change leads.

-- ---------- One list of every lead, newest first (dashboard / secret key only) ----------
create view public.all_leads
with (security_invoker = true) as
  select 'Discovery session' as form, reference, created_at, name, email, mobile, company, designation,
         service_of_interest, preferred_contact, lead_source, campaign, keyword, gclid, status, deal_value_inr, flagged_spam
    from public.discovery_requests
  union all
  select 'Inquiry', reference, created_at, name, email, mobile, company, designation,
         service_of_interest, preferred_contact, lead_source, campaign, keyword, gclid, status, deal_value_inr, flagged_spam
    from public.inquiries
  order by created_at desc;
revoke all on public.all_leads from anon, authenticated;
