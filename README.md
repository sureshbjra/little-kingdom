# Little Kingdom Montessori School – sample website

A preview of a new website design for Little Kingdom Montessori School, Nagercoil.

Built with Next.js 16 (App Router, static export), TypeScript, Tailwind CSS 4, shadcn/ui (Radix) and Motion.

## Pages

Home, About Us, Montessori, Time Table, Events, Gallery, Contact and New Admission (online form).

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy

Every push to `main` builds the site and publishes it on GitHub Pages
(`.github/workflows/deploy-pages.yml`). In the repo, Settings › Pages › Source must be **GitHub Actions**.

Live address: https://sureshbjra.github.io/little-kingdom/

## Content

All text, time tables, events and photo albums are taken from the school's current website, lkms.in.
School facts live in `src/lib/site.ts`; everything else is in `src/lib/content.ts`.
Photos load straight from lkms.in (`https://lkms.in/wp-content/uploads/...`). To host them here instead, copy them into `public/` and change the paths.
The online admission form is a preview and sends nothing yet; the Word application form links to the school's own file.
The site is marked noindex while it is a preview.
