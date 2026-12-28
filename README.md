# Little Kingdom Montessori School – sample website

A sample redesign for Little Kingdom Montessori School, Nagercoil, by SB Dev Technologies.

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

School facts (address, phones, email, office hours, people) are from lkms.in and live in `src/lib/site.ts`.
Anything in [square brackets] in `src/lib/content.ts` and the pages is a placeholder for the school's own text.
Photo spaces use `PictureSlot`; swap them for real photos in `public/`. The admission form is a sample and sends nothing yet.
The site is marked noindex while it is a sample.
