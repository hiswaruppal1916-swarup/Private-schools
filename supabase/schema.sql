-- =========================================================================
-- VIDYABHARATI ABASHIK SCHOOL — SUPABASE POSTGRESQL SCHEMA & RLS POLICIES
-- =========================================================================
-- Run this script inside the Supabase SQL Editor after creating your project.
-- Child privacy & security: admission_enquiries and photo_removal_requests
-- are strictly INSERT-only for anonymous visitors and readable ONLY by
-- authenticated administrators listed in public.admin_profiles.

create extension if not exists pgcrypto;

-- 1. Administrator roles table (role-based access control)
create table if not exists public.admin_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  role text not null check (role in ('admin', 'editor')),
  created_at timestamptz not null default now()
);

alter table public.admin_profiles enable row level security;

create or replace function public.is_school_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_profiles
    where user_id = auth.uid() and role in ('admin', 'editor')
  );
$$;

create policy "Admins can view own profile"
  on public.admin_profiles for select
  using (user_id = auth.uid());

-- 2. Main editable site content (JSONB payload)
create table if not exists public.site_content (
  id text primary key,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.site_content enable row level security;
create policy "Public read site_content" on public.site_content for select using (true);
create policy "Admin write site_content" on public.site_content for all using (public.is_school_admin()) with check (public.is_school_admin());

-- 3. Academic levels
create table if not exists public.academic_levels (
  id text primary key,
  title text not null,
  class_range text not null,
  summary text not null,
  details text[] not null default '{}',
  image_url text not null,
  is_representative boolean not null default false,
  curriculum_note text,
  sort_order int not null default 0
);

alter table public.academic_levels enable row level security;
create policy "Public read academic_levels" on public.academic_levels for select using (true);
create policy "Admin write academic_levels" on public.academic_levels for all using (public.is_school_admin()) with check (public.is_school_admin());

-- 4. Hostel sections
create table if not exists public.hostel_sections (
  id text primary key,
  section_key text not null unique check (section_key in ('accommodation', 'care', 'environment')),
  title text not null,
  subtitle text,
  description text not null,
  points text[] not null default '{}',
  image_url text not null,
  is_representative boolean not null default false,
  sort_order int not null default 0
);

alter table public.hostel_sections enable row level security;
create policy "Public read hostel_sections" on public.hostel_sections for select using (true);
create policy "Admin write hostel_sections" on public.hostel_sections for all using (public.is_school_admin()) with check (public.is_school_admin());

-- 5. Daily routine
create table if not exists public.daily_routine (
  id text primary key,
  period text not null,
  time_label text not null,
  activity text not null,
  description text not null,
  confirmed boolean not null default false,
  sort_order int not null default 0
);

alter table public.daily_routine enable row level security;
create policy "Public read daily_routine" on public.daily_routine for select using (true);
create policy "Admin write daily_routine" on public.daily_routine for all using (public.is_school_admin()) with check (public.is_school_admin());

-- 6. Weekly dining menu
create table if not exists public.weekly_menu (
  day text primary key,
  breakfast text not null,
  lunch text not null,
  evening_snack text not null,
  dinner text not null,
  is_template boolean not null default true,
  sort_order int not null default 0
);

alter table public.weekly_menu enable row level security;
create policy "Public read weekly_menu" on public.weekly_menu for select using (true);
create policy "Admin write weekly_menu" on public.weekly_menu for all using (public.is_school_admin()) with check (public.is_school_admin());

-- 7. Facilities
create table if not exists public.facilities (
  id text primary key,
  name text not null,
  category text not null,
  description text not null,
  image_url text not null,
  is_representative boolean not null default false,
  verified boolean not null default false,
  sort_order int not null default 0
);

alter table public.facilities enable row level security;
create policy "Public read facilities" on public.facilities for select using (true);
create policy "Admin write facilities" on public.facilities for all using (public.is_school_admin()) with check (public.is_school_admin());

-- 8. Gallery items
create table if not exists public.gallery_items (
  id text primary key,
  title text not null,
  category text not null,
  caption text,
  image_url text not null,
  is_authentic boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.gallery_items enable row level security;
create policy "Public read gallery_items" on public.gallery_items for select using (true);
create policy "Admin write gallery_items" on public.gallery_items for all using (public.is_school_admin()) with check (public.is_school_admin());

-- 9. Announcements
create table if not exists public.announcements (
  id text primary key,
  title text not null,
  body text not null,
  date_label text not null,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.announcements enable row level security;
create policy "Public read active announcements" on public.announcements for select using (active = true or public.is_school_admin());
create policy "Admin write announcements" on public.announcements for all using (public.is_school_admin()) with check (public.is_school_admin());

-- 10. Verified reviews (Google or school-verified only — never fake testimonials)
create table if not exists public.verified_reviews (
  id text primary key,
  reviewer_name text not null,
  rating int not null check (rating between 1 and 5),
  text text not null,
  date_label text not null,
  source text not null check (source in ('google_verified', 'school_verified')),
  profile_image_url text,
  created_at timestamptz not null default now()
);

alter table public.verified_reviews enable row level security;
create policy "Public read verified_reviews" on public.verified_reviews for select using (true);
create policy "Admin write verified_reviews" on public.verified_reviews for all using (public.is_school_admin()) with check (public.is_school_admin());

-- 11. Admission enquiries — PRIVATE (NO public SELECT!)
create table if not exists public.admission_enquiries (
  id text primary key,
  parent_name text not null,
  student_name text not null,
  applying_class text not null,
  contact_number text not null,
  whatsapp_number text,
  email text,
  hostel_requirement text not null,
  message text,
  status text not null default 'new' check (status in ('new', 'contacted', 'scheduled', 'archived')),
  created_at timestamptz not null default now()
);

alter table public.admission_enquiries enable row level security;
create policy "Anyone can submit admission enquiry" on public.admission_enquiries for insert with check (true);
create policy "Only admins read enquiries" on public.admission_enquiries for select using (public.is_school_admin());
create policy "Only admins update enquiries" on public.admission_enquiries for update using (public.is_school_admin()) with check (public.is_school_admin());
create policy "Only admins delete enquiries" on public.admission_enquiries for delete using (public.is_school_admin());

-- 12. Photo removal requests — PRIVATE (Child Privacy Protection)
create table if not exists public.photo_removal_requests (
  id text primary key,
  requester_name text not null,
  relationship text not null,
  contact_number text not null,
  email text,
  photo_description text not null,
  reason text not null,
  status text not null default 'pending' check (status in ('pending', 'reviewed', 'resolved')),
  created_at timestamptz not null default now()
);

alter table public.photo_removal_requests enable row level security;
create policy "Anyone can submit photo removal request" on public.photo_removal_requests for insert with check (true);
create policy "Only admins read removal requests" on public.photo_removal_requests for select using (public.is_school_admin());
create policy "Only admins update removal requests" on public.photo_removal_requests for update using (public.is_school_admin()) with check (public.is_school_admin());

-- 13. Storage bucket for school photographs
insert into storage.buckets (id, name, public)
values ('school-media', 'school-media', true)
on conflict (id) do nothing;

create policy "Public read school-media"
  on storage.objects for select
  using (bucket_id = 'school-media');

create policy "Admins upload school-media"
  on storage.objects for insert
  with check (bucket_id = 'school-media' and public.is_school_admin());

create policy "Admins delete school-media"
  on storage.objects for delete
  using (bucket_id = 'school-media' and public.is_school_admin());
