# Personal Portfolio - Nuxt 3 & Supabase

A production-ready portfolio website focused on credibility, work quality, and deep technical insights. 
Built using **Nuxt 3**, **Tailwind CSS**, and **Supabase**.

## Features
- **Public Website**: Hero section, Portfolio grid, Insights blog.
- **Admin Dashboard**: Secure Supabase Auth login, CMS for Portfolio editing with Image Uploads.
- **SEO Ready**: Dynamic Meta tags, OpenGraph, Canonical URLs.
- **Animations**: Subtle, premium CSS fade and hover effects.
- **Supabase Connected**: Fully configured database schema with Row Level Security (RLS).

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Supabase Setup**
   The project requires a configured Supabase backend.
   - Run the SQL scripts found in `supabase/migrations/20260327000000_schema_init.sql` in your Supabase SQL Editor.
   - Run the seed data `supabase/seed.sql`.
   - Setup Storage Buckets: `profile`, `portfolio`, `achievements`, `insights`, `og-images` and set them to **Public**.

   Copy `.env.example` to `.env` and fill in your Supabase credentials:
   ```bash
   cp .env.example .env
   ```
   
   Inside `.env`:
   ```properties
   SUPABASE_URL="YOUR_SUPABASE_PROJECT_URL"
   SUPABASE_KEY="YOUR_SUPABASE_ANON_KEY"
   ```

4. **Development Server**
   ```bash
   npm run dev
   ```

5. **Production Build**
   ```bash
   npm run build
   node .output/server/index.mjs
   ```

## Development Notes
The Admin Dashboard (`/admin`) includes the Auth flow, layout, Profile Settings, and a complete CRUD reference implementation for the **Portfolio** section (Image Upload to Supabase Storage, Content, SEO Overrides). 

You can easily adapt the `pages/admin/portfolio` directory logic for the `Insights` and `Achievements` CMS sections utilizing the already generated `useInsights.js` and `useAchievements.js` data access composables.
