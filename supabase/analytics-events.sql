-- ============================================================
-- LEAD ACTION TRACKING
-- Counts clicks on Call / WhatsApp buttons and enquiry form submissions,
-- with the page they happened on. Only recorded for visitors who
-- accepted analytics in the cookie banner.
-- Run once in Supabase → SQL Editor.
-- ============================================================

create table if not exists analytics_events (
  id          uuid primary key default gen_random_uuid(),
  visitor_id  text not null,
  event       text not null check (event in ('call_click', 'whatsapp_click', 'form_submit')),
  path        text not null,
  created_at  timestamptz not null default now()
);

alter table analytics_events enable row level security;

drop policy if exists "Public insert events" on analytics_events;
drop policy if exists "Admin select events" on analytics_events;

-- Public visitors can log an event, but never read them
create policy "Public insert events"
  on analytics_events for insert
  to anon
  with check (true);

-- Only the logged-in admin can read them
create policy "Admin select events"
  on analytics_events for select
  to authenticated
  using (true);

-- Optional retention: delete analytics older than 24 months, as stated in the privacy policy.
-- Run periodically (or schedule with pg_cron):
-- delete from analytics_views  where created_at < now() - interval '24 months';
-- delete from analytics_events where created_at < now() - interval '24 months';
