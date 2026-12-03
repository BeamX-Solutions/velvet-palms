# Velvet Palm: Restaurant & Lounge website

A single-page site for Velvet Palm (Awka) with a free reservation system for Opening Night,
capped at 100 seats.

**Stack:** Next.js 15 (App Router) · Postgres (Supabase) · Resend (email) · Vercel (hosting)

**Live at:** https://velvetpalmrestaurant.com (Vercel)

## What's included

| Page | Path | Notes |
|---|---|---|
| Home | `/` | Hero and countdown, floor plan, kitchen, lounge & bar, live sittings and the reservation form (becomes a waitlist when full). `/opening-night`, `/experience` and `/visit` redirect here |
| Reservation ticket | `/reservation/VP-XXXXXXXX` | QR code, add-to-calendar, guest self-cancel |
| Staff guest list | `/admin` | Sign in at `/admin/login` (12-hour session). Admins: everything. Door staff: check-in and search by name or code only. Counts, search, check-in, cancel, close a sitting, waitlist, CSV export |
| Staff accounts | `/admin/staff` | Admins add people, set their role (door staff or admin), reset passwords, pause, reactivate or remove them |
| Door check-in | `/admin/checkin/VP-XXXXXXXX` | Opened by scanning the guest's QR code with any phone camera |

### How the 100-seat limit works
- Seats, not bookings, are counted: a party of 4 uses 4 seats. Max 6 per booking.
- Two sittings of 50 by default (6:30 PM and 9:00 PM). Change times or capacity in the `sittings` table.
- Seats are reserved inside a Postgres function (`reserve_seats`) that locks the sitting row, so two
  guests can never take the same last seats. Tested with 300 simultaneous bookings: both sittings filled
  to exactly 50, never more (`npm run test:capacity`, local database only).
- One active reservation per email and per phone number.
- Spam protection: hidden honeypot field plus a minimum time on the form.
- Cancelled reservations release their seats immediately.

## Run it locally
```bash
npm install
cp .env.example .env.local        # fill in DATABASE_URL and ADMIN_PASSWORD
npm run db:setup                  # creates tables, function and the two sittings
npm run dev                       # http://localhost:3000
```

## Deploy (about 20 minutes)
1. **Database: Supabase** (free tier is enough)
   - Create a project at supabase.com (choose a region close to Nigeria, e.g. EU West).
   - Project Settings > Database > Connection string > **Transaction pooler** (port 6543). This is `DATABASE_URL`.
   - Run `npm run db:setup` with that URL in `.env.local`, or paste `db/schema.sql` into the Supabase SQL editor.
2. **Email: Resend** (optional but recommended)
   - Create an account at resend.com, verify the restaurant's domain, create an API key.
   - Set `RESEND_API_KEY` and `EMAIL_FROM` (e.g. `Velvet Palm <info@velvetpalmrestaurant.com>`).
   - Without a key, bookings still work; the email is skipped and the guest saves their ticket page.
3. **Hosting: Vercel**
   - See *Hosting* at the end of this file.

> `SITE_URL` must be the live address (`https://velvetpalmrestaurant.com`) before guests book: it is baked into the QR codes and emails.

## Editing content
- **Event details** (date, dress code, address, phone, Instagram): `lib/config.ts`
- **Sittings** (times, capacity, open/closed): `sittings` table, or the buttons on `/admin`
- **Photos**: `public/images/` holds free Unsplash stock photos (credits in `lib/images.ts`). Replace them with the restaurant's own photos when available.
- **Menu and copy**: `app/page.tsx`; room descriptions in `lib/zones.ts`
- **Brand**: colours and fonts are CSS variables at the top of `app/globals.css`; logo files are in `public/brand/`.

## Before launch checklist
- [ ] Confirm opening date and sitting times (currently 19 Dec 2026, 6:30 PM and 9:00 PM)
- [ ] Real address, phone, email, Instagram handle in `lib/config.ts`
- [ ] Real photos and final menu
- [ ] Strong `ADMIN_PASSWORD` for the built-in owner login (keep it to the organisers)
- [ ] Run `npm run db:setup` once to create the `staff` table, then add each person at `/admin/staff`
- [x] Domain: velvetpalmrestaurant.com, live on Vercel
- [ ] `SITE_URL` set in Vercel, Resend domain verified
- [ ] Note: the logo reads "Since 2025"; confirm with the client if the opening is in 2026

## Hosting
The site runs on Vercel from `BeamX-Solutions/velvet-palms` at **https://velvetpalmrestaurant.com**.

Vercel environment variables (Project Settings > Environment Variables, Production): `DATABASE_URL`, `ADMIN_USER`,
`ADMIN_PASSWORD` (a strong password), `SITE_URL=https://velvetpalmrestaurant.com`, and optionally `RESEND_API_KEY`
and `EMAIL_FROM`. Redeploy after changing any of them.

**Serving it under a path instead** (e.g. example.com/velvetpalm): set `NEXT_PUBLIC_BASE_PATH=/velvetpalm`,
add the proxying site's host to `ALLOWED_ORIGINS`, and set `SITE_URL` to the full address including the path.
