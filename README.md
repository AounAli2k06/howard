# Howard Beach Studios — Next.js Website

Premium wedding photography studio website built with Next.js 14, Supabase, Cloudinary, and Resend.

---

## 🚀 Setup Instructions

### 1. Clone & Install

```bash
git clone <your-repo>
cd howardbeach
npm install
```

### 2. Environment Variables

```bash
cp .env.example .env.local
```

Fill in all values in `.env.local`:

| Variable | Where to get it |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase dashboard → Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase dashboard → Settings → API |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase dashboard → Settings → API |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Cloudinary dashboard |
| `CLOUDINARY_API_KEY` | Cloudinary dashboard |
| `CLOUDINARY_API_SECRET` | Cloudinary dashboard |
| `RESEND_API_KEY` | resend.com → API Keys |
| `RESEND_FROM_EMAIL` | Your verified Resend domain |
| `RESEND_TO_EMAIL` | howardbeachstudios@yahoo.com |

### 3. Set Up Database

1. Go to Supabase dashboard → SQL Editor
2. Copy contents of `supabase-schema.sql`
3. Paste and run

### 4. Run Development Server

```bash
npm run dev
```

Open http://localhost:3000

### 5. Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Add all environment variables in Vercel dashboard → Settings → Environment Variables.

---

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes (contact, inquire)
│   ├── about/             # About page
│   ├── affiliates/        # Affiliates page
│   ├── blog/              # Blog page
│   ├── contact/           # Contact page
│   ├── gallery/           # Gallery with infinite scroll
│   ├── packages/          # Packages & FAQ
│   ├── trailers/          # Video trailers
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── components/
│   ├── animations/        # Framer Motion components
│   ├── layout/            # Navbar, Footer
│   ├── sections/          # Homepage sections
│   └── ui/                # Reusable UI components
└── lib/
    ├── constants.ts        # All site data & content
    ├── images.ts           # All real images from site
    ├── supabase.ts         # Supabase clients
    └── utils.ts            # Utility functions
```

---

## 🔑 Adding API Keys

When you have the keys, just paste them into `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud
CLOUDINARY_API_KEY=123456789
CLOUDINARY_API_SECRET=your_secret
RESEND_API_KEY=re_xxxxx
```

---

## 🛡️ Security Features

- Rate limiting on all API routes
- Input sanitization on all form fields
- Zod validation on all API endpoints
- CSP headers configured
- HSTS enabled
- X-Frame-Options: DENY
- No secrets in client-side code
- Supabase RLS (Row Level Security) on all tables

---

## 📊 Preventing Supabase Pause

Add this to your Vercel cron jobs (vercel.json):

```json
{
  "crons": [{
    "path": "/api/ping",
    "schedule": "0 12 */3 * *"
  }]
}
```

This pings the database every 3 days to keep the free tier alive.
