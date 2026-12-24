-- Phase 2: administration core.
-- Staff roles, customers, enquiry handling, service and website content
-- management, and an audit log. Every table has Row Level Security.

-- 1. Roles and profiles ------------------------------------------------------

create type public.app_role as enum ('administrator', 'staff');

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  full_name text,
  role public.app_role not null default 'staff',
  active boolean not null default true,
  created_at timestamptz not null default now()
);
comment on table public.profiles is 'One row per signed-in user, with role. Created automatically when an auth user is created.';

create function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data ->> 'full_name');
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles where id = (select auth.uid()) and active
  );
$$;

create function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and active and role = 'administrator'
  );
$$;

revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.is_staff() from public, anon;
revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_staff() to authenticated;
grant execute on function public.is_admin() to authenticated;

alter table public.profiles enable row level security;
revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;
grant update (full_name, role, active) on public.profiles to authenticated;

create policy "Users read their own profile; staff read all"
  on public.profiles for select to authenticated
  using (id = (select auth.uid()) or (select public.is_staff()));

create policy "Administrators update profiles"
  on public.profiles for update to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

-- 2. Audit log ---------------------------------------------------------------

create table public.audit_log (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  actor_id uuid,
  table_name text not null,
  record_id text,
  action text not null,
  changes jsonb
);
comment on table public.audit_log is 'Who changed what and when. Written only by triggers.';

alter table public.audit_log enable row level security;
revoke all on public.audit_log from anon, authenticated;
grant select on public.audit_log to authenticated;

create policy "Administrators read the audit log"
  on public.audit_log for select to authenticated
  using ((select public.is_admin()));

create function public.audit_row()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  row_data jsonb := to_jsonb(coalesce(new, old));
begin
  insert into public.audit_log (actor_id, table_name, record_id, action, changes)
  values (
    (select auth.uid()),
    tg_table_name,
    coalesce(row_data ->> 'id', row_data ->> 'key', row_data ->> 'slug'),
    lower(tg_op),
    case tg_op
      when 'UPDATE' then jsonb_build_object('before', to_jsonb(old), 'after', to_jsonb(new))
      else row_data
    end
  );
  return coalesce(new, old);
end;
$$;
revoke execute on function public.audit_row() from public, anon, authenticated;

create trigger audit_profiles
  after update on public.profiles
  for each row execute function public.audit_row();

-- 3. Customers ---------------------------------------------------------------

create table public.customers (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  full_name text not null check (char_length(full_name) between 2 and 120),
  organisation text check (organisation is null or char_length(organisation) <= 160),
  phone text not null check (char_length(phone) between 7 and 24),
  email text check (email is null or char_length(email) <= 254),
  location text check (location is null or char_length(location) <= 160),
  notes text check (notes is null or char_length(notes) <= 4000),
  created_by uuid references public.profiles (id) on delete set null
);
comment on table public.customers is 'Customer records, created from enquiries or added by staff.';

create index customers_full_name_idx on public.customers (lower(full_name));
create index customers_phone_idx on public.customers (phone);

alter table public.customers enable row level security;
revoke all on public.customers from anon, authenticated;
grant select, insert, update on public.customers to authenticated;

create policy "Staff read customers" on public.customers for select to authenticated
  using ((select public.is_staff()));
create policy "Staff add customers" on public.customers for insert to authenticated
  with check ((select public.is_staff()));
create policy "Staff update customers" on public.customers for update to authenticated
  using ((select public.is_staff())) with check ((select public.is_staff()));

create trigger audit_customers
  after insert or update or delete on public.customers
  for each row execute function public.audit_row();

-- 4. Enquiries: staff handling ------------------------------------------------

alter table public.enquiries
  add column customer_id uuid references public.customers (id) on delete set null,
  add column updated_at timestamptz not null default now();

create index enquiries_status_idx on public.enquiries (status, created_at desc);
create index enquiries_customer_idx on public.enquiries (customer_id);

grant select on public.enquiries to authenticated;
grant update (status, customer_id, updated_at) on public.enquiries to authenticated;

create policy "Staff read enquiries" on public.enquiries for select to authenticated
  using ((select public.is_staff()));
create policy "Staff update enquiries" on public.enquiries for update to authenticated
  using ((select public.is_staff())) with check ((select public.is_staff()));

create trigger audit_enquiries
  after update on public.enquiries
  for each row execute function public.audit_row();

create table public.enquiry_notes (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  enquiry_id uuid not null references public.enquiries (id) on delete cascade,
  author_id uuid not null references public.profiles (id),
  body text not null check (char_length(body) between 1 and 4000)
);
comment on table public.enquiry_notes is 'Internal staff notes on an enquiry. Never shown to customers.';
create index enquiry_notes_enquiry_idx on public.enquiry_notes (enquiry_id, created_at);

alter table public.enquiry_notes enable row level security;
revoke all on public.enquiry_notes from anon, authenticated;
grant select, insert on public.enquiry_notes to authenticated;

create policy "Staff read notes" on public.enquiry_notes for select to authenticated
  using ((select public.is_staff()));
create policy "Staff add their own notes" on public.enquiry_notes for insert to authenticated
  with check ((select public.is_staff()) and author_id = (select auth.uid()));

-- 5. Service catalogue --------------------------------------------------------

create table public.divisions (
  slug text primary key,
  label text not null,
  title text not null,
  summary text not null,
  sort_order integer not null
);
comment on table public.divisions is 'The five business divisions.';

create table public.services (
  id uuid primary key default gen_random_uuid(),
  catalogue_id text not null unique,
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  division_slug text not null references public.divisions (slug),
  title text not null check (char_length(title) between 3 and 120),
  summary text not null check (char_length(summary) between 10 and 240),
  overview text check (overview is null or char_length(overview) <= 1000),
  scope text[] not null default '{}',
  suitable_for text[] not null default '{}',
  note text check (note is null or char_length(note) <= 600),
  published boolean not null default true,
  sort_order integer not null,
  updated_at timestamptz not null default now()
);
comment on table public.services is 'The service catalogue shown on the public website. catalogue_id is the stable ID from the business profile.';
create index services_division_idx on public.services (division_slug, sort_order);

alter table public.divisions enable row level security;
alter table public.services enable row level security;
revoke all on public.divisions from anon, authenticated;
revoke all on public.services from anon, authenticated;
grant select on public.divisions to anon, authenticated;
grant select on public.services to anon, authenticated;
grant update (title, summary, overview, scope, suitable_for, note, published, updated_at) on public.services to authenticated;

create policy "Anyone reads divisions" on public.divisions for select to anon, authenticated using (true);
create policy "Visitors read published services" on public.services for select to anon using (published);
create policy "Signed-in users read published services; staff read all" on public.services for select to authenticated
  using (published or (select public.is_staff()));
create policy "Administrators update services" on public.services for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

create trigger audit_services
  after update on public.services
  for each row execute function public.audit_row();

-- 6. Website content -----------------------------------------------------------

create table public.site_content (
  key text primary key,
  label text not null,
  page text not null,
  value text not null check (char_length(value) between 1 and 1200),
  multiline boolean not null default false,
  sort_order integer not null,
  updated_at timestamptz not null default now()
);
comment on table public.site_content is 'Editable wording for the public website. One row per text block.';

alter table public.site_content enable row level security;
revoke all on public.site_content from anon, authenticated;
grant select on public.site_content to anon, authenticated;
grant update (value, updated_at) on public.site_content to authenticated;

create policy "Anyone reads website content" on public.site_content for select to anon, authenticated using (true);
create policy "Administrators update website content" on public.site_content for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

create trigger audit_site_content
  after update on public.site_content
  for each row execute function public.audit_row();

-- 7. Seed: catalogue and wording from MEGATON_BUSINESS_PROFILE.md ---------------

insert into public.divisions (slug, label, title, summary, sort_order) values
  ('water-borehole', 'Water & borehole', 'Water & borehole solutions', 'Surveys, drilling, testing, pumping and rehabilitation.', 1),
  ('solar-renewable', 'Solar & renewable', 'Solar & renewable energy', 'Solar power, solar pumping, heating and lighting.', 2),
  ('power-electrical', 'Power & electrical', 'Power & electrical solutions', 'Energy storage, backup, generators and electrical installations.', 3),
  ('water-infrastructure', 'Water infrastructure', 'Water infrastructure', 'Storage, treatment, distribution and water-supply plumbing.', 4),
  ('technical-services', 'Technical services', 'Engineering & technical services', 'Equipment, consultancy, automation and maintenance.', 5);

insert into public.services (catalogue_id, slug, division_slug, title, summary, overview, scope, suitable_for, note, sort_order) values
  ('5.1', 'borehole-drilling-construction', 'water-borehole', 'Borehole drilling & construction', 'Borehole construction for homes, institutions, farms, businesses and communities.', 'Drilling method and borehole depth depend on site geology and water requirements.', array['Rotary and down-the-hole (DTH) drilling', 'Casing and screen installation', 'Gravel packing', 'Sanitary sealing', 'Borehole development', 'Wellhead completion']::text[], array['Homes', 'Institutions', 'Farms', 'Businesses', 'Communities']::text[], null, 1),
  ('5.2', 'hydrogeological-surveys', 'water-borehole', 'Hydrogeological surveys & consultancy', 'Groundwater exploration using hydrogeological and geophysical investigations.', null, array['Aquifer assessment', 'Borehole siting', 'Feasibility studies', 'Hydrogeological reports', 'Coordination of environmental assessments and permit applications with qualified professionals']::text[], '{}'::text[], null, 2),
  ('5.3', 'borehole-testing-inspection', 'water-borehole', 'Borehole testing & inspection', 'Test pumping and inspection to establish borehole yield, recovery and condition.', 'Results guide pump sizing and treatment selection.', array['Test pumping to establish borehole yield and recovery', 'Measurement of static and pumping water levels', 'Borehole camera inspection', 'Water sampling', 'Laboratory water quality analysis']::text[], '{}'::text[], null, 3),
  ('5.4', 'water-pump-installation', 'water-borehole', 'Water pump supply & installation', 'Supply, sizing and installation of water pumps, with testing and commissioning.', null, array['Submersible, surface, centrifugal, booster and pressure pumps', 'Diesel, petrol and solar pumps', 'Motors and control panels', 'Variable frequency drives (VFDs) and pressure controls', 'Dry-run protection', 'Testing and commissioning']::text[], '{}'::text[], null, 4),
  ('5.6', 'borehole-rehabilitation', 'water-borehole', 'Borehole rehabilitation & maintenance', 'Cleaning, repair and maintenance to restore and sustain borehole yield.', null, array['Cleaning, flushing and desilting', 'Yield restoration', 'Pump retrieval and recovery of stuck equipment', 'Casing repairs', 'Pump replacement', 'Electrical diagnosis', 'Breakdown response', 'Preventive maintenance contracts']::text[], '{}'::text[], null, 5),
  ('5.5', 'solar-water-pumping', 'solar-renewable', 'Solar water pumping', 'Borehole solarization and solar-powered surface or submersible pumping.', null, array['Solar PV arrays', 'Pump controllers', 'Hybrid grid or generator integration', 'Conversion of existing electric pumps', 'Automated pumping', 'Farm water supply']::text[], '{}'::text[], null, 6),
  ('5.9', 'solar-power-systems', 'solar-renewable', 'Solar power systems', 'Solar photovoltaic (PV) systems for homes, businesses and industry.', null, array['Off-grid, grid-connected and hybrid installations', 'Authorized mini-grids', 'Load assessment and system sizing', 'System upgrades', 'Panel cleaning and maintenance', 'Performance assessment']::text[], array['Homes', 'Businesses', 'Industry']::text[], null, 7),
  ('5.11', 'solar-water-heating', 'solar-renewable', 'Solar water heating', 'Domestic and commercial solar water heating.', null, array['Pressurized and non-pressurized systems', 'Flat-plate collectors', 'Evacuated tube collectors', 'Institutional hot water installations', 'Repairs']::text[], '{}'::text[], null, 8),
  ('5.12', 'solar-lighting', 'solar-renewable', 'Solar lighting solutions', 'Solar lighting for streets, security, gardens, perimeters and community spaces.', null, array['Street lighting', 'Security and flood lighting', 'Garden and perimeter lighting', 'Commercial outdoor lighting', 'Community lighting projects']::text[], '{}'::text[], null, 9),
  ('5.10', 'power-backup-energy-storage', 'power-electrical', 'Power backup & energy storage', 'Backup power for residential, commercial and industrial sites.', null, array['Lithium and lead-acid battery banks', 'Hybrid inverters', 'Uninterruptible power supplies (UPS)', 'Battery management systems (BMS)', 'Automatic power switching', 'Battery replacement and servicing']::text[], array['Residential', 'Commercial', 'Industrial']::text[], null, 10),
  ('5.13', 'generators', 'power-electrical', 'Generators & alternative power', 'Generator supply, sizing, installation and maintenance for standby power.', null, array['Diesel and petrol standby generators', 'Automatic transfer switches (ATS)', 'Repairs', 'Integrated solar-generator hybrid systems']::text[], '{}'::text[], null, 11),
  ('5.14', 'electrical-engineering', 'power-electrical', 'Electrical engineering services', 'Domestic, commercial and industrial electrical installations.', null, array['Electrical installations and wiring', 'Electrical control panels', 'Motor installations', 'Earthing', 'Lightning and surge protection', 'Fault finding', 'Energy audits']::text[], '{}'::text[], 'Electrical work is subject to applicable licensing requirements.', 12),
  ('5.7', 'water-storage', 'water-infrastructure', 'Water storage & infrastructure', 'Design and installation of water storage.', null, array['Elevated steel water towers', 'Steel or plastic tanks', 'Concrete reservoirs', 'Underground tanks', 'Stands and foundations', 'Pump houses', 'Rainwater harvesting', 'Automatic level controls']::text[], '{}'::text[], 'Storage structures are subject to appropriate structural design.', 13),
  ('5.8', 'water-distribution-plumbing', 'water-infrastructure', 'Water distribution & plumbing', 'Water supply and distribution networks, from pipelines to connections.', null, array['HDPE and PVC pipelines', 'Domestic connections', 'Commercial water-supply plumbing', 'Pressure management', 'Water meters', 'Leak detection and repair', 'Community water kiosks', 'Livestock watering points']::text[], '{}'::text[], null, 14),
  ('5.17', 'water-treatment-purification', 'water-infrastructure', 'Water treatment & purification', 'Water treatment systems for borehole, surface-source and municipal supply water.', 'Design, supply, installation, commissioning and servicing. System selection depends on laboratory water analysis, required flow and intended use.', array['Sediment and multimedia filtration (sand and suspended particles)', 'Activated carbon filtration (taste and odour)', 'Iron and manganese removal', 'Water softening (hardness and scale)', 'Defluoridation (excess fluoride)', 'Reverse osmosis (RO) and desalination (dissolved salts)', 'Ultrafiltration', 'UV disinfection', 'Chlorine dosing']::text[], '{}'::text[], 'Drinking-water quality must be verified against applicable standards before use. Treatment residuals and RO reject water require appropriate handling.', 15),
  ('5.15', 'smart-water-energy-systems', 'technical-services', 'Smart water & energy systems', 'Monitoring and automation for water and energy systems.', null, array['Remote pump supervision', 'Smart meters and automatic meter reading', 'Tank level sensors', 'Automated pump switching', 'Dry-run protection', 'Pipeline fault alerts', 'Solar generation and energy consumption monitoring', 'SMS and mobile alerts', 'Internet of Things (IoT) integration']::text[], '{}'::text[], 'Available monitoring features are confirmed for each project.', 16),
  ('5.16', 'equipment-supply', 'technical-services', 'Equipment supply & distribution', 'Supply of water, solar, power and electrical equipment and spares.', null, array['Pumps and motors', 'Solar panels, inverters, batteries and charge controllers', 'Tanks, pipes and fittings', 'Water meters', 'Generators', 'Control panels and electrical accessories', 'Water treatment equipment', 'Spares']::text[], '{}'::text[], 'Availability, brands and warranty terms are confirmed at quotation.', 17);

insert into public.site_content (key, label, page, value, multiline, sort_order) values
  ('home.heading', 'Main heading', 'Home', 'Integrated water and energy engineering solutions', false, 1),
  ('home.lead', 'Introduction', 'Home', 'Borehole drilling, water pump installations, water treatment, solar power, energy storage and related infrastructure for homes, businesses, institutions and communities.', true, 2),
  ('about.intro_1', 'First paragraph', 'About us', 'Megaton Water and Energy Solutions Ltd provides integrated water and energy engineering solutions, with a focus on borehole drilling, water pump installations, water treatment, solar power, energy storage and related infrastructure.', true, 3),
  ('about.intro_2', 'Second paragraph', 'About us', 'Our approach is to support customers from initial assessment and system design through installation, commissioning and ongoing technical support, delivering practical solutions for homes, businesses, institutions and communities.', true, 4),
  ('about.vision', 'Vision', 'About us', 'To become a trusted provider of reliable, sustainable water and energy engineering solutions in Kenya and East Africa.', true, 5),
  ('about.mission', 'Mission', 'About us', 'To deliver practical, safe and efficient water and energy systems through sound engineering, quality equipment, responsible installation and dependable technical support.', true, 6);
