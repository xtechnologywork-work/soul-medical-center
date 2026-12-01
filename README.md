# Soul Medical Center — website

Bilingual (English / Arabic RTL) website for Soul Medical Center, Manarat Lusail, Qatar.
Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Framer Motion · Lucide · SQLite (Node's built-in `node:sqlite`).

## Run

Needs Node.js 22.13 or newer.

```bash
npm install
cp .env.example .env.local   # then set the admin login and a session secret
npm run dev                  # http://localhost:3000  (Arabic: /ar/, dashboard: /admin/)
npm run build && npm start   # production
```

The public pages are prerendered; the server adds the bookings API and the `/admin/` dashboard.
Host it anywhere that runs a Node.js server and keeps files between restarts (a VPS, a cPanel
Node.js app, Railway, Render). Serverless hosts such as Vercel need the storage in `src/lib/db.ts`
moved to a hosted database first. Serve it over HTTPS: the admin session cookie is HTTPS-only in production.

Environment variables (see `.env.example`):

| Variable | What |
| --- | --- |
| `ADMIN_USERNAME`, `ADMIN_PASSWORD` | The one dashboard login. Changing either signs everyone out. |
| `SESSION_SECRET` | 32+ random characters used to sign the login cookie |
| `DATABASE_PATH` | Bookings database file (default `./data/soul.db`). **Back it up.** |
| `NEXT_PUBLIC_SITE_URL` | The real domain, for canonical URLs, Open Graph and the sitemap |

## Bookings dashboard (`/admin/`)

Every booking sent from the website's form is saved and shows up here.
The dashboard lists the requests, filters them by status (New, Confirmed, Done, Cancelled),
searches by name or phone, and shows them on a month calendar. Opening a booking lets the team
set the status, appointment date and time and private notes, call the patient, or open WhatsApp
with a confirmation message written in the patient's language. Bookings taken by phone can be
added by hand. Sessions last 12 hours.

## Where to edit things

| What | File |
| --- | --- |
| Phone, WhatsApp, address, Plus Code, rating, hours, map links, social profiles | `src/content/clinic.ts` |
| Treatments list and their images | `src/content/clinic.ts` (`treatments`) + copy in `src/content/dictionary.ts` |
| Every word on the site, English and Arabic | `src/content/dictionary.ts` |
| Gallery images and captions | `src/content/clinic.ts` (`gallery`) + `dictionary.ts` (`gallery.items`) |
| Colours, type, buttons, form fields | `src/app/globals.css` |
| SEO metadata and schema.org data | `src/lib/metadata.ts` |
| Wordmark (temporary) | `src/components/Wordmark.tsx` |

## Media

- Hero: the clinic walkthrough video supplied by the client, re-encoded for the web without
  visible loss (SSIM ≥ 0.99 against the original):
  - `public/media/video/soul-walkthrough-720.webm` / `.mp4` (desktop & tablet)
  - `public/media/video/soul-walkthrough-portrait.mp4` (phones in portrait, centre crop, ~1 MB)
  - `poster.webp` / `poster.jpg` (first frame; shown instantly and if autoplay is blocked)
- Photography: stills taken from the same walkthrough video (`public/media/img/`).
  Replace or add the clinic's own photographs here when available — keep the file names, or update
  `clinic.ts`.

## Booking

The form validates, saves the booking to the database (`POST /api/bookings/`, rate limited,
with a hidden spam trap) and thanks the visitor: the booking has been received and the team will
contact them to confirm. If saving fails, the visitor is asked to try again or call the clinic.

## Content to confirm with the clinic before launch

- **Treatment menu.** Listed: Laser Hair Removal, HydraFacial (both from Google reviews / directory
  listings) and Dermatology & Skin Care (directory listing). Add any other confirmed treatments.
- **Opening hours.** Only “open until 9:00 PM” is verified. Add the weekly schedule in `clinic.ts`.
- **WhatsApp.** Confirm +974 4444 6388 is a WhatsApp Business line.
- **Logo.** The SOUL wordmark is a temporary typographic stand-in based on the reception sign.
- **Arabic name.** The site uses “مركز سول الطبي” (more natural Arabic than the suggested
  “سول للمركز الطبي”); change `clinic.name.ar` if the clinic prefers another form.
- **Reviews.** The site shows the rating (4.4, 161 reviews) and review *themes*, clearly labelled as
  summaries. No quotes or names are shown. Update the count in `clinic.ts` as it changes.
- **Social links.** None verified; add them to `clinic.social`.
- **Images.** The walkthrough video is AI-generated; swap in real clinic photographs when available.
