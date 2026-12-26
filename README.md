# Vidyabharati Abashik School — Residential School Website

Premium, responsive institutional website for **Vidyabharati Abashik School** (**বিদ্যাভারতী আবাসিক স্কুল**), a private boys' residential school serving **Class I to Class X**.

## Key Features
- **Editorial Design System**: Deep Forest Green (`#123D32`), Midnight Navy (`#15253A`), Champagne Gold (`#C7A66A`), Warm Ivory (`#F8F7F2`), Charcoal (`#252B29`), and Soft Sage (`#E8EEE8`) with `Cormorant Garamond`, `DM Sans`, and `Noto Serif Bengali`.
- **Cinematic Hero & Floating Glass Navigation**: Authentic campus exterior photography with parallax, dual-tone gradient overlay, bottom floating glass pillars panel, active scroll indicator, and full-screen mobile navigation overlay.
- **Academics (Class I–V, VI–VIII, IX–X)**: Dedicated stage cards with interactive Learn More modal and editable board affiliation notice.
- **Residential Life Centerpiece**: Interactive tabs covering Hostel Accommodation, Daily Routine (timings editable & confirmed in Admin), Student Care & Welfare, and Hostel Environment.
- **Food & Dining**: Weekly Monday–Sunday editable meal plan interface with honest template disclaimer until verified menu items are published.
- **Interactive Masonry Photo Gallery**: All 8 categories (`Campus`, `Classrooms`, `Hostel`, `Food & Dining`, `Sports`, `Cultural Events`, `School Functions`, `Student Activities`), authentic vs replaceable-preview labels, touch swipe + keyboard lightbox, and child-privacy Photo Removal Request workflow.
- **Verified Google Reviews Integration**: Zero fabricated reviews or hardcoded star ratings. Connects to an authorized Google Reviews endpoint or admin-verified reviews, with a clean fallback linking to Google Maps.
- **Private Admission Enquiry Form**: Validated inputs, honeypot spam protection, database storage (Supabase or local preview fallback), and non-confirmation notice.
- **Admin Dashboard (`/admin`)**: Manages About/Vision/Mission, Academics, Hostel Routine, Weekly Menu, Facilities, Gallery uploads, Admission Enquiries, Announcements, Verified Reviews, Contact & Google Maps, and Photo Removal Requests.

## Local Development
```bash
npm install
npm run dev
```

## Production Deployment (Supabase + Vercel)
1. **Supabase Setup**
   - Create a Supabase project.
   - Open the SQL Editor and run [`supabase/schema.sql`](./supabase/schema.sql) to create all tables, Row Level Security policies, and the `school-media` storage bucket.
   - Create an admin user in **Authentication → Users**.
   - Insert that user's UUID into `public.admin_profiles` with `role = 'admin'`.
2. **Environment Variables**
   - Copy `.env.example` to `.env` (or configure in Vercel Project Settings):
     - `VITE_SUPABASE_URL`
     - `VITE_SUPABASE_ANON_KEY`
     - *(Optional)* `VITE_GOOGLE_REVIEWS_ENDPOINT`
   - Never expose your `service_role` key in frontend code.
3. **Deploy to Vercel**
   - Connect the repository or run `vercel --prod`.
   - `vercel.json` is pre-configured with SPA routing rewrites and HTTP security headers.
   - Replace `https://your-domain.example/` in `public/sitemap.xml` with your live domain.

## Before Publishing Checklist
- Confirm official Bengali name (`বিদ্যাভারতী আবাসিক স্কুল` vs `বিদ্যাভারতী আবাসিক বিদ্যালয়` visible on the building facade).
- Confirm exact geographical address, phone, WhatsApp, email, office hours, and Google Maps link via `/admin`.
- Replace the 4 representative architectural preview images (`Hostel`, `Dining Hall`, `Study Hall`, `Sports Ground`) with authentic school photography as they become available.
- Enter verified daily routine timings, weekly meal menu, and official mission/vision statements.
