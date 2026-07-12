# Editorial Makeup Artist Website

A production-ready Next.js App Router website for a professional makeup artist. It combines an image-first editorial portfolio with service pages, bridal conversion flow, reviews, FAQ, makeup lessons, Sanity CMS schemas, and an honest booking inquiry API.

## Install

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## Replace Business Information

Edit the centralized fallback settings in `src/data/settings.ts`, or configure Sanity and edit the `siteSettings` document. Replace all bracketed placeholders such as `[MAKEUP ARTIST NAME]`, `[BRAND NAME]`, `[CITY]`, `[PHONE NUMBER]`, and `[EMAIL ADDRESS]`.

## Images

Demo images are centralized in `src/data/image-bank.ts` and use royalty-free remote placeholder URLs. For real launch images, place files in:

- `public/images/hero`
- `public/images/portfolio`
- `public/images/about`
- `public/images/services`
- `public/images/testimonials`
- `public/images/video-posters`

Then update the records in `src/data` or upload images in Sanity. Every image record supports source, alt text, dimensions, category, project slug, photographer credit, focal point, featured status, and permission status.

## Portfolio

Fallback portfolio data lives in `src/data/portfolio.ts`.

To add photographs without changing components:

1. Add or upload the image.
2. Add a `PortfolioImage` record or a Sanity `portfolioImage`.
3. Assign a category slug and optional project slug.
4. Mark `featured: true` for homepage mosaic use.

Portfolio categories are editable in `src/data/portfolio.ts` or the Sanity `portfolioCategory` schema.

## Services and Prices

Fallback services live in `src/data/services.ts`. Each service includes name, slug, description, starting price, duration, location, inclusions, add-ons, preparation instructions, travel notes, image, and related portfolio slugs.

## Sanity CMS

The project includes Sanity schemas for:

- `siteSettings`
- `portfolioProject`
- `portfolioImage`
- `portfolioCategory`
- `service`
- `testimonial`
- `faqItem`
- `videoFeature`
- `clientLogo`
- `publication`
- `trainingService`

Copy `.env.example` to `.env.local` and fill:

```bash
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2026-07-11
SANITY_API_READ_TOKEN=
```

When these variables are missing, the site uses typed fallback content from `src/data` and still runs immediately.

Sanity Studio is available at `/studio` after credentials are configured.

## Resend Email

The inquiry API is at `/api/inquiry`. It validates with Zod on the server, includes a spam honeypot, and rate-limits requests in memory.

For email delivery, set:

```bash
RESEND_API_KEY=
INQUIRY_TO_EMAIL=
INQUIRY_FROM_EMAIL=Bookings <onboarding@resend.dev>
```

When credentials are missing, the API does not claim email delivery and does not store sensitive inquiry details. It returns fallback links for email, WhatsApp, and Telegram.

## WhatsApp and Telegram

Edit links in `src/data/settings.ts` or Sanity `siteSettings`. Use full URLs when possible:

```text
https://wa.me/15551234567
https://t.me/username
```

## Fonts and Colors

Global typography and color tokens are in `src/app/globals.css`. The design uses an editorial serif and clean sans-serif loaded from Google Fonts:

- Cormorant Garamond
- Manrope

Update the `<link>` tags in `src/app/layout.tsx` and matching CSS variables if changing fonts.

## Deploy to Vercel

1. Push the project to a Git repository.
2. Import it in Vercel.
3. Set the environment variables from `.env.example`.
4. Build command: `pnpm build`
5. Install command: `pnpm install`
6. Output: Next.js default

## Custom Domain

In Vercel, open Project Settings, add the domain, and follow the DNS instructions. Set `NEXT_PUBLIC_SITE_URL` to the production domain for correct canonical URLs, sitemap, robots, and Open Graph metadata.

## Test the Contact Form

Run locally and submit `/contact`. Without Resend variables, the response should say email delivery is not configured and offer direct-message fallbacks. With Resend variables, verify the configured inbox receives the inquiry.

## Required Environment Variables

Only `NEXT_PUBLIC_SITE_URL` is recommended for production SEO. Sanity and Resend variables are optional until CMS or email delivery is needed.

See `.env.example` for the full list.

## Local Fallback Behavior

All route content reads through `src/lib/content.ts`. If Sanity is unavailable or not configured, the site returns typed local data from `src/data`. This keeps development, demos, and first deployment working without CMS credentials.
