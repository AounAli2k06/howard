-- ============================================================
-- HOWARD BEACH STUDIOS — SUPABASE DATABASE SCHEMA
-- Run this in your Supabase SQL editor
-- ============================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ── Gallery Images ──────────────────────────────────────────
create table if not exists gallery_images (
  id          uuid primary key default uuid_generate_v4(),
  src         text not null,
  alt         text not null default '',
  width       integer not null default 800,
  height      integer not null default 600,
  category    text not null default 'all',
  public_id   text,                    -- Cloudinary public_id for deletion
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);

-- ── Reviews ─────────────────────────────────────────────────
create table if not exists reviews (
  id          uuid primary key default uuid_generate_v4(),
  name        text not null,
  location    text not null default '',
  rating      integer not null check (rating between 1 and 5) default 5,
  body        text not null,
  event_type  text not null default 'Wedding',
  approved    boolean not null default false,
  created_at  timestamptz default now()
);

-- ── Packages ─────────────────────────────────────────────────
create table if not exists packages (
  id          uuid primary key default uuid_generate_v4(),
  name        text not null,
  price       text not null,
  description text not null default '',
  features    text[] not null default '{}',
  highlighted boolean not null default false,
  sort_order  integer not null default 0,
  updated_at  timestamptz default now()
);

-- ── Inquiries (log all form submissions) ────────────────────
create table if not exists inquiries (
  id          uuid primary key default uuid_generate_v4(),
  name        text,
  email       text not null,
  phone       text,
  event_date  date,
  event_type  text,
  venue       text,
  message     text not null,
  source      text not null default 'contact',   -- 'contact' | 'widget'
  created_at  timestamptz default now()
);

-- ── Row Level Security ───────────────────────────────────────
-- Gallery: anyone can read, only authenticated can write
alter table gallery_images enable row level security;
create policy "Public read" on gallery_images for select using (true);
create policy "Auth write" on gallery_images for all using (auth.role() = 'authenticated');

-- Reviews: anyone can read approved, only auth can see all / modify
alter table reviews enable row level security;
create policy "Public read approved" on reviews for select using (approved = true);
create policy "Auth read all" on reviews for select using (auth.role() = 'authenticated');
create policy "Auth modify" on reviews for all using (auth.role() = 'authenticated');
create policy "Public insert" on reviews for insert with check (true);

-- Packages: public read, auth write
alter table packages enable row level security;
create policy "Public read" on packages for select using (true);
create policy "Auth write" on packages for all using (auth.role() = 'authenticated');

-- Inquiries: auth only
alter table inquiries enable row level security;
create policy "Auth only" on inquiries for all using (auth.role() = 'authenticated');
create policy "Public insert" on inquiries for insert with check (true);

-- ── Seed default packages ────────────────────────────────────
insert into packages (name, price, description, features, highlighted, sort_order) values
(
  'Essential', '$1,800',
  'Perfect for intimate ceremonies and smaller celebrations.',
  array['1 Professional Photographer','6 Hours of Coverage','300+ Edited High-Res Images','Private Online Gallery','Full Print Release','Digital Download'],
  false, 1
),
(
  'Signature', '$2,800',
  'Our most popular package — complete coverage for your perfect day.',
  array['2 Professional Photographers','8 Hours of Coverage','500+ Edited High-Res Images','Private Online Gallery','Engagement Session','Hand-bound Wedding Album','Full Print Release'],
  true, 2
),
(
  'Cinematic', '$3,800',
  'The full experience — stunning photos and a cinematic wedding film.',
  array['2 Photographers + 1 Videographer','Full Day Coverage','600+ Edited High-Res Images','Cinematic Trailer (3–5 min)','Full-length Wedding Film','Premium Heirloom Album','Same-day Teaser Clip'],
  false, 3
);

-- ── Indexes for performance ──────────────────────────────────
create index if not exists idx_gallery_category on gallery_images(category);
create index if not exists idx_gallery_created on gallery_images(created_at desc);
create index if not exists idx_reviews_approved on reviews(approved);
create index if not exists idx_inquiries_created on inquiries(created_at desc);
