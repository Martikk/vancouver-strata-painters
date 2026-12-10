# Harbourline Painting — strata & rental painting site

Next.js (App Router, static export) + Tailwind CSS v4. Hosted on Cloudflare Pages; the only server code is the quote-form function in `functions/api/quote.ts`.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Local development (the form endpoint is not available here) |
| `npm run build` | Static export to `out/` |
| `npm run preview` | Serve `out/` with the form function on the Cloudflare runtime (run `build` first) |
| `npm run lint` | ESLint |
| `npm run images` | Resize photos from `images-src/` into `public/img/` and update the manifest |
| `npm run og` | Regenerate `public/og.png` |

## Where things live

- `src/content/site.ts` — all copy, contact details, services, FAQ, projects. Items with `placeholder: true` show a visible tag until they are filled in.
- `src/app/globals.css` — design tokens (`@theme`), component states and motion.
- `src/components/ui/` — Button, Section, Card, Stat, Testimonial, FormField, Accordion, BeforeAfter, Picture.
- `src/components/sections/` — page sections composed from the UI components.
- `src/lib/analytics.ts` — `track()`; events go to `window.dataLayer` and to Plausible or gtag if present.

## Adding photos

Put `hero.jpg`, `project-1-before.jpg`, `project-1-after.jpg` (and so on) in `images-src/`, run `npm run images`, and commit `public/img` plus `src/content/images.json`. Before/after pairs should be shot from the same position.

## Cloudflare Pages

- Build command: `npm run build` — output directory: `out`
- Environment variables (Production and Preview):
  - `NEXT_PUBLIC_SITE_URL` — the live origin, e.g. `https://www.example.ca`
  - `RESEND_API_KEY`, `QUOTE_TO_EMAIL`, `QUOTE_FROM_EMAIL` — deliver leads by email, and/or
  - `QUOTE_WEBHOOK_URL` — POST each lead as JSON
  - `TURNSTILE_SECRET_KEY` — optional invisible Turnstile check

Without a delivery variable the form endpoint answers 503 and the form shows its error state with the phone and email fallback.
