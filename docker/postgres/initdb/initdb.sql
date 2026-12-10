-- 1. Yöneticiler (Admin / Ekip Liderleri)
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role VARCHAR(30) NOT NULL DEFAULT 'admin',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Blog & Haber Yazıları
CREATE TABLE IF NOT EXISTS posts (
    id SERIAL PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    slug VARCHAR(220) UNIQUE NOT NULL,
    category VARCHAR(50) NOT NULL DEFAULT 'news', -- 'news', 'blog', 'erc'
    content TEXT NOT NULL,
    cover_image_url TEXT,
    author_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    published BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Proje Galerisi
CREATE TABLE IF NOT EXISTS gallery_items (
    id SERIAL PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    image_url TEXT NOT NULL,
    category VARCHAR(50) NOT NULL DEFAULT 'rover', -- 'rover', 'team', 'event'
    uploaded_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Sponsorlar
CREATE TABLE IF NOT EXISTS sponsors (
    id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    tier VARCHAR(30) NOT NULL DEFAULT 'supporter', -- 'platinum', 'gold', 'silver', 'supporter'
    logo_url TEXT,
    website_url TEXT,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. Üyelik Başvuruları
CREATE TABLE IF NOT EXISTS applications (
    id SERIAL PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(150) NOT NULL,
    department VARCHAR(120) NOT NULL,
    subteam VARCHAR(50) NOT NULL, -- 'mechanical', 'electronics', 'software', 'science', 'business'
    motivation TEXT NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'pending', -- 'pending', 'approved', 'rejected'
    reviewed_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 6. Sponsorluk & İletişim Talepleri
CREATE TABLE IF NOT EXISTS inquiries (
    id SERIAL PRIMARY KEY,
    organization_name VARCHAR(150),
    contact_name VARCHAR(120) NOT NULL,
    email VARCHAR(150) NOT NULL,
    inquiry_type VARCHAR(30) NOT NULL DEFAULT 'sponsorship', -- 'sponsorship', 'donation', 'general'
    message TEXT NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'new', -- 'new', 'contacted', 'closed'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
