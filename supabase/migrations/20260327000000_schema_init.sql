-- 1. Create a function to automatically update 'updated_at' columns
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
   NEW.updated_at = NOW();
   RETURN NEW;
END;
$$ language 'plpgsql';

-- 2. Create tables
CREATE TABLE profiles (
    id uuid primary key default gen_random_uuid(),
    full_name text not null,
    title text,
    short_bio text,
    about_me text,
    photo_url text,
    email text,
    whatsapp text,
    github text,
    linkedin text,
    created_at timestamptz default now(),
    updated_at timestamptz default now()
);

CREATE TABLE site_settings (
    id uuid primary key default gen_random_uuid(),
    hero_title text,
    hero_description text,
    primary_color text default '#0984e3',
    default_seo_title text,
    default_seo_description text,
    default_og_image text,
    contact_cta_text text,
    created_at timestamptz default now(),
    updated_at timestamptz default now()
);

CREATE TABLE portfolio_items (
    id uuid primary key default gen_random_uuid(),
    title text not null,
    slug text not null unique,
    summary text,
    content text,
    cover_image text,
    gallery_images jsonb default '[]'::jsonb,
    tech_stack jsonb default '[]'::jsonb,
    category text,
    status text default 'draft',
    featured boolean default false,
    seo_title text,
    seo_description text,
    seo_keywords text,
    og_image text,
    canonical_url text,
    meta_robots text default 'index,follow',
    structured_data_json jsonb,
    created_at timestamptz default now(),
    updated_at timestamptz default now()
);

CREATE TABLE achievements (
    id uuid primary key default gen_random_uuid(),
    title text not null,
    description text,
    date date,
    image_url text,
    type text,
    featured boolean default false,
    created_at timestamptz default now(),
    updated_at timestamptz default now()
);

CREATE TABLE insight_articles (
    id uuid primary key default gen_random_uuid(),
    title text not null,
    slug text not null unique,
    excerpt text,
    content text,
    cover_image text,
    category text,
    reading_time integer default 1,
    published_at timestamptz,
    status text default 'draft',
    featured boolean default false,
    seo_title text,
    seo_description text,
    seo_keywords text,
    og_image text,
    canonical_url text,
    meta_robots text default 'index,follow',
    structured_data_json jsonb,
    created_at timestamptz default now(),
    updated_at timestamptz default now()
);

-- 3. Add triggers for 'updated_at'
CREATE TRIGGER update_profiles_modtime BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_site_settings_modtime BEFORE UPDATE ON site_settings FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_portfolio_modtime BEFORE UPDATE ON portfolio_items FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_achievements_modtime BEFORE UPDATE ON achievements FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_insights_modtime BEFORE UPDATE ON insight_articles FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

-- 4. Create Indexes
CREATE INDEX idx_portfolio_items_slug ON portfolio_items(slug);
CREATE INDEX idx_portfolio_items_status ON portfolio_items(status);
CREATE INDEX idx_portfolio_items_featured ON portfolio_items(featured);
CREATE INDEX idx_insight_articles_slug ON insight_articles(slug);
CREATE INDEX idx_insight_articles_status ON insight_articles(status);
CREATE INDEX idx_insight_articles_featured ON insight_articles(featured);

-- 5. Enable Row Level Security (RLS)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE portfolio_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE insight_articles ENABLE ROW LEVEL SECURITY;

-- 6. Create RLS Policies
-- Public Read Access Policies
CREATE POLICY "Public profiles are viewable by everyone." ON profiles FOR SELECT USING (true);
CREATE POLICY "Public site_settings are viewable by everyone." ON site_settings FOR SELECT USING (true);
CREATE POLICY "Published portfolio items are viewable by everyone." ON portfolio_items FOR SELECT USING (status = 'published');
CREATE POLICY "Achievements are viewable by everyone." ON achievements FOR SELECT USING (true);
CREATE POLICY "Published insights are viewable by everyone." ON insight_articles FOR SELECT USING (status = 'published');

-- Authenticated Admin Access Policies (assuming any authenticated user is an admin for this simple version)
CREATE POLICY "Authenticated users can do anything on profiles." ON profiles FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Authenticated users can do anything on site_settings." ON site_settings FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Authenticated users can do anything on portfolio_items." ON portfolio_items FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Authenticated users can do anything on achievements." ON achievements FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Authenticated users can do anything on insight_articles." ON insight_articles FOR ALL TO authenticated USING (true) WITH CHECK (true);
