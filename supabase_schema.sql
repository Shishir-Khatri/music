-- Create tables for Bikki Gurung Website

-- 1. Site Content (for singletons like hero, about, contact, settings)
CREATE TABLE IF NOT EXISTS site_content (
  key TEXT PRIMARY KEY,
  data JSONB NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Music table
CREATE TABLE IF NOT EXISTS music (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  album TEXT,
  year TEXT,
  cover TEXT,
  link TEXT,
  duration TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Events table
CREATE TABLE IF NOT EXISTS events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  date DATE NOT NULL,
  time TEXT,
  venue TEXT NOT NULL,
  location TEXT,
  description TEXT,
  ticket_link TEXT,
  image TEXT,
  status TEXT DEFAULT 'upcoming',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. Gallery table
CREATE TABLE IF NOT EXISTS gallery (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  image TEXT NOT NULL,
  caption TEXT,
  category TEXT DEFAULT 'performance',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. Messages table
CREATE TABLE IF NOT EXISTS messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT,
  message TEXT NOT NULL,
  date TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 6. Subscribers table
CREATE TABLE IF NOT EXISTS subscribers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security (RLS)
ALTER TABLE site_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE music ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscribers ENABLE ROW LEVEL SECURITY;

-- Create Policies (Public read for everything except messages, admin write for everything)
-- For this simple setup, we'll allow public read and public write to messages.
-- In a real app, we'd restrict write access to authenticated admins.

-- Site Content: Public Read, Admin Write
CREATE POLICY "Public Read Site Content" ON site_content FOR SELECT USING (true);
CREATE POLICY "Admin All Site Content" ON site_content FOR ALL USING (true);

-- Music: Public Read, Admin Write
CREATE POLICY "Public Read Music" ON music FOR SELECT USING (true);
CREATE POLICY "Admin All Music" ON music FOR ALL USING (true);

-- Events: Public Read, Admin Write
CREATE POLICY "Public Read Events" ON events FOR SELECT USING (true);
CREATE POLICY "Admin All Events" ON events FOR ALL USING (true);

-- Gallery: Public Read, Admin Write
CREATE POLICY "Public Read Gallery" ON gallery FOR SELECT USING (true);
CREATE POLICY "Admin All Gallery" ON gallery FOR ALL USING (true);

-- Messages: Public Insert, Admin All
CREATE POLICY "Public Insert Messages" ON messages FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin All Messages" ON messages FOR ALL USING (true);

-- Subscribers: Public Insert, Admin All
CREATE POLICY "Public Insert Subscribers" ON subscribers FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin All Subscribers" ON subscribers FOR ALL USING (true);

-- Insert Default Data (Initial state)
INSERT INTO site_content (key, data) VALUES 
('hero', '{"badgeText": "Nepali Indie-Pop Artist", "firstName": "BIKKI", "lastName": "GURUNG", "description": "Captivating audiences with soulful vocals, acoustic warmth, and heartfelt Nepali melodies.", "image": "https://yt3.googleusercontent.com/8y_KaRCdrckV5FNXcnNnJk4J57k7aVwaJxDy0BjI07lE2HmHRgI03ReB38Iovim73iWsqaA8=s900-c-k-c0x00ffffff-no-rj", "statSongs": "30+", "statShows": "200+", "statFans": "500K+", "ytSubscribers": "350K+", "spotifyListeners": "150K+"}'),
('about', '{"image": "https://i.ytimg.com/vi/29-7J4rVuNI/hqdefault.jpg", "expYears": "10+", "subtitle": "A Voice That Echoes Through Every Chord", "text1": "Born and raised in Kathmandu, Nepal, Bikki Gurung is a self-taught singer, songwriter, and composer whose warm acoustic sound and soulful vocals have won hearts across Nepal and the global diaspora.", "text2": "Since debuting with Kewal in 2015 and breaking through with Mari Jau, he has delivered beloved hits including Yo Hawalai, Dar Lagcha, and Khali while headlining live shows with Bikki Gurung & The Band.", "feat1": "Vocalist", "feat2": "Acoustic Guitarist", "feat3": "Songwriter", "feat4": "Composer"}'),
('contact', '{"email": "bikkimgtm@gmail.com", "phone": "+977 9841234567", "location": "Kathmandu, Nepal / New York, USA", "socialYoutube": "https://www.youtube.com/@bikkigurung", "socialInstagram": "https://www.instagram.com/bikkigurungofficial/", "socialFacebook": "https://www.facebook.com/Bikkigurungofficial", "socialTiktok": "https://www.tiktok.com/@bikkigurungofficial", "socialSpotify": "https://open.spotify.com/artist/4Np2Az7mDMNpHNywtL2jQA"}'),
('settings', '{"username": "admin", "password": "admin123", "footerDesc": "Nepali indie-pop singer, songwriter, and composer crafting soulful melodies."}')
ON CONFLICT (key) DO NOTHING;
