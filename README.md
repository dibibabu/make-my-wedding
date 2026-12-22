# Make My Wedding

A wedding planning and photo sharing site, built with one Next.js app on Vercel (pages + REST API).
The full design lives in [documents/](documents/).

## Stack

| Area | Choice |
|---|---|
| App + API | Next.js 16 (App Router, Route Handlers), TypeScript, Tailwind CSS |
| Database | MongoDB Atlas + Mongoose |
| Validation | Zod |
| Auth | Custom email/password (bcryptjs), httpOnly session cookie |
| File storage | Cloudflare R2 (`@aws-sdk/client-s3`, `@aws-sdk/s3-request-presigner`) |
| Email | Resend |
| ZIP download | `client-zip` (in the browser) |
| Scheduled jobs | Vercel Cron |

All packages are installed already.

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in the values
npm run dev                  # http://localhost:3000
```

## Folder layout

```
src/
  app/          pages (App Router)
    api/        REST Route Handlers (app/api/.../route.ts)
  lib/          server helpers (db connection, auth, R2, email, ...)
  models/       Mongoose models (one per collection)
  schemas/      Zod schemas
  components/   React components
  hooks/        React hooks
  types/        shared TypeScript types
documents/      PRD, System Design, Database Design, API Documentation
```

## Build order (from the System Design)

1. Mongoose connection, Zod schemas, email/password login with sessions
2. Weddings, members (Admin + Manager) and the `requireMember` helper
3. Events, checklist, vendors (Google Places search), budget, guests
4. Albums, browser resizing, direct R2 upload, approval
5. Public guest pages, QR upload, album access links, browser ZIP, YouTube embed
6. Email queue, Vercel Cron jobs and WhatsApp links
7. Face search (later phase)
