# RINEN — Handover & Deployment Guide

## 1. Architecture
- **Framework:** Next.js App Router (TypeScript, Tailwind CSS v4)
- **Database:** Prisma ORM (SQLite `file:./dev.db` for local dev; PostgreSQL or MySQL via `DATABASE_URL` for production)
- **Payments:** Razorpay (Orders, Checkout, HMAC-SHA256 verification, Webhooks, Refunds)
- **Shipping:** Shiprocket (Auth token caching, PIN serviceability, Adhoc order creation)

## 2. Environment Variables (`.env`)
Set these in your HostNip Node.js environment (never commit real secrets):
```env
DATABASE_URL="file:./dev.db" # Or postgresql://... / mysql://...
ADMIN_JWT_SECRET="replace-with-32-char-random-secret"
NEXT_PUBLIC_SITE_URL="https://yourdomain.in"
NEXT_PUBLIC_WHATSAPP_NUMBER="919876543210"

# Razorpay (Test or Live)
NEXT_PUBLIC_RAZORPAY_KEY_ID=""
RAZORPAY_KEY_ID=""
RAZORPAY_KEY_SECRET=""
RAZORPAY_WEBHOOK_SECRET=""

# Shiprocket
SHIPROCKET_EMAIL=""
SHIPROCKET_PASSWORD=""
SHIPROCKET_PICKUP_PINCODE="302001"
```

## 3. Database & Admin Setup
```bash
npx prisma migrate deploy
npx tsx prisma/seed.ts
```
Default seeded admin: `admin@rinen.in` / `RinenAdmin2026!` (change immediately in production).

## 4. Build & Run
```bash
npm run build
npm start
```

## 5. Google Search Console
1. Add your domain property in Google Search Console.
2. Submit `https://yourdomain.in/sitemap.xml`.

## 6. Support
Includes a 30-day bug-fix support window for defects against the agreed scope.
