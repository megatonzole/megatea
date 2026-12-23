-- Phase 1: quotation and site-assessment requests from the public website.
-- Visitors may insert; nobody can read through the public API. Staff access
-- is added with roles in phase 2.

create type public.enquiry_type as enum ('quotation', 'site_assessment');

create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  type public.enquiry_type not null,
  service_slug text check (service_slug is null or char_length(service_slug) <= 80),
  full_name text not null check (char_length(full_name) between 2 and 120),
  phone text not null check (char_length(phone) between 7 and 24),
  email text check (email is null or char_length(email) <= 254),
  location text not null check (char_length(location) between 2 and 160),
  details text not null check (char_length(details) between 10 and 2000),
  status text not null default 'new' check (status in ('new', 'in_progress', 'closed'))
);

comment on table public.enquiries is 'Quotation and site-assessment requests submitted from the public website.';

alter table public.enquiries enable row level security;

revoke all on public.enquiries from anon, authenticated;
grant insert (type, service_slug, full_name, phone, email, location, details) on public.enquiries to anon, authenticated;

create policy "Visitors can submit an enquiry"
  on public.enquiries
  for insert
  to anon, authenticated
  with check (true);

create index enquiries_created_at_idx on public.enquiries (created_at desc);
