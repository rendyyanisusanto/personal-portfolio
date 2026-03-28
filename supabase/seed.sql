-- Seed initial profile
INSERT INTO profiles (full_name, title, short_bio, about_me, email)
VALUES (
    'Portfolio Admin', 
    'Fullstack Developer, Educator, and System Builder', 
    'Combining code, architecture, and education into scalable systems.',
    'I build systems that are robust and maintainable. I focus on creating high-quality frontend and scalable backend architectures.',
    'admin@example.com'
);

-- Seed initial site settings
INSERT INTO site_settings (hero_title, hero_description, primary_color, contact_cta_text)
VALUES (
    'Hi, I build robust systems.',
    'I specialize in fullstack development, software architecture, and delivering high quality technical insights.',
    '#0984e3',
    'Get in Touch'
);
