# NEXORA — Website

**Digital. Designed. Delivered.**
The website for NEXORA, an Oman-based digital studio. Built with React, TypeScript, Vite, Tailwind CSS, Framer Motion and Lucide icons.

## Run it

Requires Node.js 18+.

```bash
npm install        # first time only
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/ (also writes dist/404.html)
npm run preview    # serve the production build locally
```

Deploy the `dist/` folder to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages, S3). `404.html` is a copy of the app, so unknown URLs show the custom 404 page.
Hosts that support rewrites should send unknown paths to `/index.html`, so `/privacy` and `/terms` also work on direct visits.

## Before launch: replace the placeholders

| What | Where |
| --- | --- |
| Contact email, Instagram link | `src/config/site.ts` |
| Location and response time (English and Arabic) | `src/i18n/ui.ts` → `brand` |
| Production domain (canonical, Open Graph, hreflang, JSON-LD) | `index.html`, `public/robots.txt`, `public/sitemap.xml` |
| Email shown in `<noscript>` | `index.html` |
| Legal copy, both languages (have it reviewed) | `src/pages/LegalPage.tsx`; date in `src/i18n/ui.ts` → `legal.date` |
| Social share image (1200×630) | `public/og-image.png` |

## Editing content

All copy lives in plain data files, in **English (`en`) and Arabic (`ar`)**. You rarely need to touch components.

| Content | File |
| --- | --- |
| Every interface label, heading, button, error message | `src/i18n/ui.ts` |
| Navigation order, contact details | `src/config/site.ts` |
| Services (title, text, features, icon) | `src/data/services.ts` |
| Projects / portfolio | `src/data/projects.ts` |
| Pricing packages | `src/data/pricing.ts` |
| Process steps, "Why NEXORA", values, FAQ, testimonials | `src/data/content.ts` |

## Languages (English ⇄ Arabic)

The button next to the theme toggle switches languages. It shows **ع** in English and **EN** in Arabic.

- **The whole layout mirrors** for Arabic (`<html dir="rtl" lang="ar">`). Spacing uses logical utilities (`ps-`, `pe-`, `start-`, `border-s`), directional arrows flip, and the process tabs' arrow keys follow the reading direction.
- **Some things stay left-to-right on purpose:** the NEXORA wordmark, the three-bar emblem, the project device previews, email addresses and technology names.
- **Fonts:** Arabic text uses Noto Kufi Arabic for headings and Noto Sans Arabic for body text. Both are self-hosted, and they only download when Arabic text appears on the page.
- **The choice is remembered** in `localStorage`. You can also link straight to a language with `?lang=ar` or `?lang=en`, which is handy in Instagram bios and ads. The saved language is applied before the first paint, so the page never flashes in the wrong one.
- **Adding or changing text:** edit both the `en` and `ar` entries. `ui.ts` is typed, so TypeScript reports an error if the Arabic version is missing a key.
- **Contact form:** the email it composes uses the visitor's current language. Selections are stored as language-neutral keys, so switching language mid-form keeps what was entered.
- **Arabic copy:** it is written in Modern Standard Arabic. Have a native speaker on your team review it before launch, especially the marketing headlines.

**Portfolio honesty.** Every project shipped with the site is a fictional *concept* (`concept: true`) and is labelled that way in the UI. When real client work launches, add it with `concept: false`.

**Testimonials.** The `testimonials` array is intentionally empty, so a placeholder shows. Add only genuine quotes, and only with the client's permission. The section then switches to a card grid.

**Prices.** Packages show "Custom quote" by default. To show a real, approved price, set `price: { en: { amount: 'From 450', currency: 'OMR' }, ar: { amount: 'ابتداءً من 450', currency: 'ر.ع' } }` on a plan in `src/data/pricing.ts`.

## How the contact form works

There is no backend. When a visitor submits a valid form, the site opens their own email app with a pre-filled message to `site.email`. The success screen says clearly that they still need to press send, and it offers a "Copy inquiry" fallback.
To switch to a real backend (a serverless function, Formspree, Web3Forms, etc.), replace `deliver()` in `src/sections/Contact.tsx` with a `fetch` POST. The loading, success and error states are already in place.

## Analytics (privacy-friendly, off by default)

Create a `.env` file:

```
VITE_ANALYTICS_DOMAIN=nexora.om
# optional; defaults to Plausible's hosted script
VITE_ANALYTICS_SRC=https://plausible.io/js/script.tagged-events.js
```

This sets no cookies and respects Do Not Track. Custom events (project opens, quote requests, inquiries) go through `track()` in `src/lib/analytics.ts`.

## Project structure

```
src/
  config/site.ts            global settings and nav
  data/                     all editable content (en + ar)
  i18n/                     language provider (useLanguage) and the ui.ts dictionary
  lib/                      theme, tiny router, analytics, active-section hook, inquiry prefill
  components/
    ui/                     Button, Card, Modal, Reveal, SectionHeading, Logo/Emblem, ThemeToggle, LanguageToggle
    layout/                 Navbar, Footer
    visuals/                HeroVisual, ServiceVisual (SVG), DeviceMockup (project previews)
  sections/                 Hero, Services, Projects, About, Process, WhyUs, Pricing, Testimonials, FAQ, Contact
  pages/                    HomePage, LegalPage (privacy/terms), NotFoundPage
  index.css                 design tokens (CSS variables) for dark and light themes
tailwind.config.js          maps the tokens to Tailwind colours, plus type scale and animations
```

### Design tokens

The colours are CSS variables in `src/index.css` (`--bg`, `--surface`, `--fg`, `--muted`, `--line`, `--accent`, `--cyan`, `--navy`), with one set for dark and one for light. Tailwind exposes them as `bg-bg`, `text-fg`, `border-line/10`, `text-accent` and so on. Change a value once and the whole site follows, in both themes.

## Accessibility and motion

- Semantic landmarks, a skip link, labelled sections and visible focus rings.
- Modals trap focus, close on Escape and return focus when closed. The process steps follow the WAI-ARIA tabs pattern (arrow keys, Home, End). The FAQ uses `aria-expanded` and `aria-controls`.
- Form errors are announced, linked to their fields and summarised in a focusable alert.
- `prefers-reduced-motion` is respected globally, by CSS and by Framer Motion (`MotionConfig reducedMotion="user"`).
