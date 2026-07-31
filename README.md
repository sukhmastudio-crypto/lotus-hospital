# Lotus Hospital — Premium Website

A premium, animated marketing website for Lotus Hospital, Panipat, built with
Next.js 14 (App Router), TypeScript, Tailwind CSS and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build for production

```bash
npm run build
npm run start
```

## Project structure

```
src/
  app/
    layout.tsx        Root layout, fonts, SEO metadata, JSON-LD schema
    page.tsx           Homepage — composes all sections
    template.tsx        Page transition wrapper
    loading.tsx         Route-level loading skeleton
    not-found.tsx        Custom 404 page
    sitemap.ts / robots.ts   SEO files
    globals.css          Design tokens, glass utilities, reduced-motion rules
  components/
    layout/             Navbar, Footer, ScrollToTop
    sections/            Hero, About, WhyChooseUs, Services, Doctor,
                         Facilities, Statistics, Testimonials, Gallery,
                         FAQ, Contact
    ui/                 SectionHeading, GlassCard, Counter, OptimizedImage
    forms/               AppointmentForm (react-hook-form + zod)
  lib/
    data.ts              All hospital content (single source of truth)
    validations.ts        Zod schemas
    utils.ts              cn() class helper, number formatting
  types/                Shared TypeScript interfaces
```

## Before going live

1. **Replace placeholder images.** Hero, About, Doctor and Gallery currently
   reference Unsplash stock photography so the site is fully visual out of
   the box — swap these for real, licensed hospital and doctor photography
   in `public/images/` and update the `src` props in each section.
2. **Wire up the appointment form.** `AppointmentForm.tsx` currently logs
   submissions to the console. Point `onSubmit` at a real API route (e.g.
   `/api/appointments`) or a booking/CRM integration.
3. **Update contact details** in `src/lib/data.ts` — phone numbers, email,
   and the embedded Google Map query.
4. **Set the production domain** in `src/app/layout.tsx`,
   `src/app/sitemap.ts` and `src/app/robots.ts` (currently a placeholder
   `lotushospitalpanipat.in`).
5. **Add real OG/social image** at `public/images/og-cover.jpg` (1200×630)
   and a favicon/apple-touch-icon in `public/`.
6. **Run Lighthouse** after adding real images — image weight is the
   biggest lever on the 95+ performance target.

## Design tokens

| Token | Value |
|---|---|
| Primary Brick | `#8B4A45` |
| Dark Brick | `#6B302B` |
| Soft Ivory | `#FAF8F7` |
| Champagne Gold | `#C8A97E` (accent only) |
| Dark Text | `#202020` |
| Display font | Cormorant Garamond |
| Body font | Inter |

## Accessibility & performance notes

- All interactive elements have visible focus states and `aria-*` labels.
- `prefers-reduced-motion` disables/shortens all animations globally.
- Images use `next/image` with lazy loading by default (Hero image is the
  only one marked `priority`).
- Forms are validated client-side with Zod and expose errors via
  `aria-invalid` / `aria-describedby` + `role="alert"`.
