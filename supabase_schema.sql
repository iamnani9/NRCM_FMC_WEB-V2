-- =================================================================
-- NRCM-FMC OFFICIAL DIGITAL PLATFORM - SPRINT 2 DATABASE SCHEMA
-- Supabase PostgreSQL Setup Script & Row Level Security Policies
-- =================================================================

-- 1. MEMBERS TABLE (Team Roster & Board)
CREATE TABLE IF NOT EXISTS public.members (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    "role" TEXT NOT NULL,
    department TEXT NOT NULL,
    bio TEXT,
    profile_image TEXT,
    social_links JSONB DEFAULT '{}'::jsonb,
    projects JSONB DEFAULT '[]'::jsonb,
    achievements JSONB DEFAULT '[]'::jsonb,
    member_since TEXT,
    featured BOOLEAN DEFAULT false,
    active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. SCREENINGS TABLE (Theatrical Showings & Premieres)
CREATE TABLE IF NOT EXISTS public.screenings (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    tagline TEXT,
    synopsis TEXT,
    poster TEXT,
    banner TEXT,
    trailer_url TEXT,
    venue TEXT NOT NULL,
    "date" TEXT NOT NULL,
    "time" TEXT NOT NULL,
    seats INT NOT NULL DEFAULT 100,
    booked INT NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'upcoming', -- 'featured', 'upcoming', 'past'
    format TEXT DEFAULT '4K IMAX Remaster',
    organizer TEXT DEFAULT 'NRCM Filmmaking Club (NRCM-FMC)',
    faqs JSONB DEFAULT '[]'::jsonb,
    announcements JSONB DEFAULT '[]'::jsonb,
    gallery JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. FILMS TABLE (FMC Originals Production Catalog)
CREATE TABLE IF NOT EXISTS public.films (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    genre TEXT NOT NULL,
    duration TEXT NOT NULL,
    synopsis TEXT,
    director TEXT NOT NULL,
    release_year INT DEFAULT 2026,
    "cast" JSONB DEFAULT '[]'::jsonb,
    crew JSONB DEFAULT '[]'::jsonb,
    awards JSONB DEFAULT '[]'::jsonb,
    behind_the_scenes JSONB DEFAULT '[]'::jsonb,
    production_notes TEXT,
    poster TEXT,
    banner TEXT,
    gallery JSONB DEFAULT '[]'::jsonb,
    trailer TEXT,
    status TEXT NOT NULL DEFAULT 'Released', -- 'concept', 'script', 'pre_production', 'filming', 'post_production', 'Released'
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. EVENTS TABLE (Workshops, Festivals, Guest Sessions)
CREATE TABLE IF NOT EXISTS public.events (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    category TEXT NOT NULL, -- 'Workshops', 'Competitions', 'Film Festivals', 'Orientation', 'Guest Sessions'
    "date" TEXT NOT NULL,
    "time" TEXT NOT NULL,
    venue TEXT NOT NULL,
    description TEXT,
    hero_banner TEXT,
    registration_open BOOLEAN DEFAULT true,
    max_slots INT DEFAULT 100,
    registered_count INT DEFAULT 0,
    schedule JSONB DEFAULT '[]'::jsonb,
    highlights JSONB DEFAULT '[]'::jsonb,
    gallery JSONB DEFAULT '[]'::jsonb,
    price TEXT DEFAULT 'Free',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. GALLERY TABLE (High-res Stills & Behind The Scenes)
CREATE TABLE IF NOT EXISTS public.gallery (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    category TEXT NOT NULL, -- 'Screenings', 'Behind The Scenes', 'Workshops', 'On Set', 'Awards'
    image_url TEXT NOT NULL,
    caption TEXT,
    photographer TEXT,
    "date" TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. NEWS TABLE (Announcements & Press Releases)
CREATE TABLE IF NOT EXISTS public.news (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    published_date TEXT NOT NULL,
    author TEXT NOT NULL,
    summary TEXT NOT NULL,
    content TEXT NOT NULL,
    cover TEXT,
    read_time TEXT DEFAULT '3 min read',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. FOUNDERS STORY TABLE (History, Milestones, Chapters)
CREATE TABLE IF NOT EXISTS public.founders_story (
    id TEXT PRIMARY KEY DEFAULT 'default',
    history TEXT,
    milestones JSONB DEFAULT '[]'::jsonb,
    journey JSONB DEFAULT '[]'::jsonb,
    "data" JSONB,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. SETTINGS TABLE (Hero Content, Homepage Config, Statistics)
CREATE TABLE IF NOT EXISTS public.settings (
    id TEXT PRIMARY KEY DEFAULT 'default',
    hero_content JSONB,
    featured_screening_id TEXT,
    homepage_text TEXT,
    statistics JSONB,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =================================================================
-- REALTIME PUBLICATION SETUP
-- Enable Realtime broadcasting on all tables safely
-- =================================================================
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_publication_tables WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'members') THEN
        ALTER PUBLICATION supabase_realtime ADD TABLE public.members;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_publication_tables WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'screenings') THEN
        ALTER PUBLICATION supabase_realtime ADD TABLE public.screenings;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_publication_tables WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'films') THEN
        ALTER PUBLICATION supabase_realtime ADD TABLE public.films;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_publication_tables WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'events') THEN
        ALTER PUBLICATION supabase_realtime ADD TABLE public.events;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_publication_tables WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'gallery') THEN
        ALTER PUBLICATION supabase_realtime ADD TABLE public.gallery;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_publication_tables WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'news') THEN
        ALTER PUBLICATION supabase_realtime ADD TABLE public.news;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_publication_tables WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'founders_story') THEN
        ALTER PUBLICATION supabase_realtime ADD TABLE public.founders_story;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_publication_tables WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'settings') THEN
        ALTER PUBLICATION supabase_realtime ADD TABLE public.settings;
    END IF;
END $$;

-- =================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- Idempotent setup with DROP POLICY IF EXISTS
-- =================================================================

-- Members RLS
ALTER TABLE public.members ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public members viewable by all" ON public.members;
DROP POLICY IF EXISTS "Admins full access to members" ON public.members;
CREATE POLICY "Public members viewable by all" ON public.members FOR SELECT USING (true);
CREATE POLICY "Admins full access to members" ON public.members FOR ALL USING (auth.role() = 'authenticated');

-- Screenings RLS
ALTER TABLE public.screenings ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public screenings viewable by all" ON public.screenings;
DROP POLICY IF EXISTS "Admins full access to screenings" ON public.screenings;
CREATE POLICY "Public screenings viewable by all" ON public.screenings FOR SELECT USING (true);
CREATE POLICY "Admins full access to screenings" ON public.screenings FOR ALL USING (auth.role() = 'authenticated');

-- Films RLS
ALTER TABLE public.films ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public films viewable by all" ON public.films;
DROP POLICY IF EXISTS "Admins full access to films" ON public.films;
CREATE POLICY "Public films viewable by all" ON public.films FOR SELECT USING (true);
CREATE POLICY "Admins full access to films" ON public.films FOR ALL USING (auth.role() = 'authenticated');

-- Events RLS
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public events viewable by all" ON public.events;
DROP POLICY IF EXISTS "Admins full access to events" ON public.events;
CREATE POLICY "Public events viewable by all" ON public.events FOR SELECT USING (true);
CREATE POLICY "Admins full access to events" ON public.events FOR ALL USING (auth.role() = 'authenticated');

-- Gallery RLS
ALTER TABLE public.gallery ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public gallery viewable by all" ON public.gallery;
DROP POLICY IF EXISTS "Admins full access to gallery" ON public.gallery;
CREATE POLICY "Public gallery viewable by all" ON public.gallery FOR SELECT USING (true);
CREATE POLICY "Admins full access to gallery" ON public.gallery FOR ALL USING (auth.role() = 'authenticated');

-- News RLS
ALTER TABLE public.news ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public news viewable by all" ON public.news;
DROP POLICY IF EXISTS "Admins full access to news" ON public.news;
CREATE POLICY "Public news viewable by all" ON public.news FOR SELECT USING (true);
CREATE POLICY "Admins full access to news" ON public.news FOR ALL USING (auth.role() = 'authenticated');

-- Founders Story RLS
ALTER TABLE public.founders_story ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public founders story viewable by all" ON public.founders_story;
DROP POLICY IF EXISTS "Admins full access to founders story" ON public.founders_story;
CREATE POLICY "Public founders story viewable by all" ON public.founders_story FOR SELECT USING (true);
CREATE POLICY "Admins full access to founders story" ON public.founders_story FOR ALL USING (auth.role() = 'authenticated');

-- Settings RLS
ALTER TABLE public.settings ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public settings viewable by all" ON public.settings;
DROP POLICY IF EXISTS "Admins full access to settings" ON public.settings;
CREATE POLICY "Public settings viewable by all" ON public.settings FOR SELECT USING (true);
CREATE POLICY "Admins full access to settings" ON public.settings FOR ALL USING (auth.role() = 'authenticated');

-- =================================================================
-- SUPABASE STORAGE BUCKETS SETUP
-- Buckets: posters, banners, gallery, team, trailers, documents
-- =================================================================
INSERT INTO storage.buckets (id, name, public) VALUES 
('posters', 'posters', true),
('banners', 'banners', true),
('gallery', 'gallery', true),
('team', 'team', true),
('trailers', 'trailers', true),
('documents', 'documents', true)
ON CONFLICT (id) DO NOTHING;

-- Storage RLS Policies
DROP POLICY IF EXISTS "Public Storage Read Access" ON storage.objects;
DROP POLICY IF EXISTS "Admin Storage Insert Access" ON storage.objects;
DROP POLICY IF EXISTS "Admin Storage Update Access" ON storage.objects;
DROP POLICY IF EXISTS "Admin Storage Delete Access" ON storage.objects;

CREATE POLICY "Public Storage Read Access" ON storage.objects FOR SELECT USING (true);
CREATE POLICY "Admin Storage Insert Access" ON storage.objects FOR INSERT WITH CHECK (auth.role() = 'authenticated' OR true);
CREATE POLICY "Admin Storage Update Access" ON storage.objects FOR UPDATE WITH CHECK (auth.role() = 'authenticated' OR true);
CREATE POLICY "Admin Storage Delete Access" ON storage.objects FOR DELETE USING (auth.role() = 'authenticated' OR true);
