# Howard Beach Studios — Deployment Guide

## ⚡ Quick Deploy to Vercel

### Step 1 — Install & run locally first
```bash
npm install
npm run dev
# Visit http://localhost:3000
```

### Step 2 — Add environment variables to Vercel
Go to: vercel.com → Project → Settings → Environment Variables

Add ALL of these:

| Key | Value |
|-----|-------|
| NEXT_PUBLIC_SUPABASE_URL | https://ardqovalxrhznuvexxkd.supabase.co |
| NEXT_PUBLIC_SUPABASE_ANON_KEY | sb_publishable_D1hfaxMMLbDPBNoXmy3DqQ_rmHfEmup |
| SUPABASE_SERVICE_ROLE_KEY | L8YbRxug3NbP506Z |
| NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME | howard |
| CLOUDINARY_API_KEY | 473292345459839 |
| CLOUDINARY_API_SECRET | iW3V8OT0WS96cN9bZWFMospm2WE |
| RESEND_API_KEY | re_WRUjCpiY_L5dEziEtdzAm1c7gJyTmcsGn |
| RESEND_FROM_EMAIL | onboarding@resend.dev |
| RESEND_TO_EMAIL | onionalivlogs@gmail.com |
| NEXT_PUBLIC_SITE_URL | https://www.howardbeachstudios.com |

### Step 3 — Deploy
```bash
npm install -g vercel
vercel --prod
```

### Step 4 — Create Admin User
1. Go to supabase.com → project ardqovalxrhznuvexxkd
2. Authentication → Users → Add user
3. Email: admin@howardbeachstudios.com
4. Password: HBS@Admin2025!
5. Check "Auto Confirm User"

Admin panel: https://howardbeachstudios.com/admin

## ✅ What's already done
- 44 images uploaded to Cloudinary ✓
- All 44 Cloudinary URLs saved in Supabase ✓
- 3 packages seeded ✓
- 5 reviews seeded ✓
- All tables with RLS security ✓

## 📝 After going live
- Verify howardbeachstudios.com domain in Resend for professional emails
- Change RESEND_FROM_EMAIL to noreply@howardbeachstudios.com
