# Soul Medical Center — website

Bilingual (English / Arabic RTL) website for Soul Medical Center, Manarat Lusail, Qatar.
Next.js 16 (App Router, static export) · TypeScript · Tailwind CSS 4 · Framer Motion · Lucide.

## Run

```bash
npm install
npm run dev          # http://localhost:3000  (Arabic: /ar/)
npm run build        # static site written to ./out
```

`./out` is a plain static site: upload it to any host (Vercel, Netlify, Cloudflare Pages, S3, cPanel).
Set the real domain before building so canonical URLs, Open Graph and the sitemap are correct:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.qa npm run build
```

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

There is no backend. The form validates, then opens WhatsApp (`wa.me/97444446388`) with a
formatted request message, and tells the visitor the clinic must confirm the appointment.
Nothing is stored on the website. A live preview shows the message as it is written.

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
