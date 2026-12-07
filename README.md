# Micron Elastomers Pvt., Ltd — marketing site

Single-page marketing site for a rubber products manufacturer in Chennai.
A light-theme redesign of micronelastomers.com using the same content and the
same product photography.

Next.js App Router + TypeScript + Tailwind CSS v4, animated with `motion`.

## Install and run

```bash
npm install
npm run dev     # http://localhost:3000
```

```bash
npm run build   # production build (passes with no type errors)
npm start       # serve the production build
npm run typecheck
```

## Editing content

**All copy lives in [`lib/content.ts`](lib/content.ts)** — company details, nav,
hero slides, Know Us paragraphs, factsheet, the eight product categories (with
their image paths), Why Us points, contact details and footer. No strings are
hard-coded in components.

## Changing the accent colour

One variable, in the `@theme` block of [`app/globals.css`](app/globals.css):

```css
--color-accent: #e8590c;
```

`--color-accent-dark` (hover) and `--color-accent-soft` (tinted chips) are
separate so they can be tuned to match.

## Structure

```
app/
  layout.tsx      fonts (Archivo + Inter), metadata, MotionConfig, noscript reset
  page.tsx        section order, skip link
  globals.css     design tokens, base styles, reduced-motion rules
lib/
  content.ts      all site copy and image paths
  quote.ts        event bridge: product card "Get Quote" -> contact form
components/
  Nav.tsx         sticky white bar, orange scroll-progress line, mobile menu
  Hero.tsx        masked headline + auto-rotating product slider
  Marquee.tsx     infinite product-name strip, pauses on hover
  About.tsx       Know Us copy, 1982 count-up, factsheet
  Products.tsx    8 category cards with photography
  WhyUs.tsx       six points with self-drawing check icons
  Gallery.tsx     all 100 product photographs, expandable
  Contact.tsx     contact details + validated enquiry form
  Footer.tsx      logo, links, category list
  Reveal.tsx      shared scroll-entrance wrapper
  Button.tsx      button/link with press scale and nudging arrow
public/images/    logo, hero and category images
  products/       100 product photographs
```

## Design tokens

| Token | Value | Classes |
| --- | --- | --- |
| `--color-page` | `#f7f6f2` | `bg-page` |
| `--color-surface` | `#ffffff` | `bg-surface` |
| `--color-footer` | `#efede8` | `bg-footer` |
| `--color-ink` | `#1b1d1f` | `text-ink` |
| `--color-muted` | `#5f6368` | `text-muted` |
| `--color-line` | `#e4e2dc` | `border-line` |
| `--color-accent` | `#e8590c` | `text-accent`, `bg-accent` |
| `--radius-card` | `12px` | `rounded-card` |
| `--shadow-card` | soft | `shadow-card` |
| `--shadow-card-hover` | deeper | `hover:shadow-card-hover` |

## Images

Every photograph on this site was taken from the live site and is served
locally through `next/image`. Nothing is hotlinked.

All 21 pages of micronelastomers.com were crawled, which yielded **114 images**:

| Set | Count | Path |
| --- | --- | --- |
| Logo | 1 | `public/images/logo.png` |
| Hero slider | 5 | `public/images/hero-*.jpg` |
| Category leads | 8 | `public/images/cat-*.jpg` |
| Product photos | 100 | `public/images/products/` |

Each image was downloaded at its **largest available size** — the un-suffixed
original rather than the 250x250 or 500x500 thumbnails the site displays. For
example `rubber-extrusions.jpg` is 2592x1552 (270 KB) instead of the 11 KB
500x500 thumbnail. Total weight on disk is ~18 MB; `next/image` resizes on
demand, so visitors never download the originals.

### Where they are used

- **Hero slider** — the 5 featured products.
- **Category cards** — a lead photo per category, plus a real thumbnail for
  every product in the list (30 in total).
- **Gallery** — all 100 product photographs, 24 shown initially with a button
  to reveal the rest.

### Product lists are now complete

The site publishes 2 to 4 photographs per product. Pulling those in also
revealed the full item list for each category, and the totals match the counts
exactly (8, 7, 6, 3, 2, 2, 1, 1). The six products that the original brief did
not spell out are now listed with their own photos:

- Rubber Products: Nylon Flocked Channels, Flocked Glass Run Channel, Rubber Glazing Profiles
- EPDM Rubber Products: EPDM Gasket For UPVC Windows & Doors, EPDM Rubber Extrusions
- Automotive Rubber Profiles: Extruded Rubber Profiles

All of these names come from the manufacturer's own category pages — nothing
is invented. The "+N more" placeholder is gone, because nothing is missing now.

### Notes

- The site sells three further products under categories the brief did not
  include — Container Rubber Seal, Glass Rubber Beadings for Building
  Construction, and Rubber Profiles for Automobile Industry. Their photographs
  appear in the gallery, but no card was added for them.
- `know-us.html` also carries an ISO certificate scan. It is **not** used
  anywhere, since a certification is a business claim the brief did not ask to
  make. The URL is in the crawl output if you want it added.
- Two files (`hero-railway-window.jpg`, `cat-railway-window-profiles.jpg`) hold
  PNG data under a `.jpg` name, because that is the format the source is
  published in and the brief fixed the filenames. `next/image` detects the real
  format from the file contents — verified against the running optimizer.
- Product photos have mixed backgrounds, so each sits on a white card with
  `object-contain` and padding to keep the grids visually consistent.

## Not yet built

The contact form is **front-end only**. It validates and swaps in the success
state, but sends nothing. See the `TODO` in
[`components/Contact.tsx`](components/Contact.tsx): add `app/api/enquiry/route.ts`,
POST to it on submit, and only show the success panel once the request resolves.

## Accessibility and motion

- Motion-driven animations run through `MotionConfig reducedMotion="user"`,
  which makes transform animations instant for users who ask for reduced
  motion. The hero slider stops auto-advancing, and the check icons skip their
  draw. Product-card hover decoration (title underline, image zoom) is plain
  CSS behind Tailwind's `motion-safe:` variant, so it also skips its transition.
- Entrance animations are **self-contained**: each card and gallery tile owns
  its `initial`/`whileInView` rather than inheriting a variant label from a
  parent container. Parent-orchestrated staggers break for anything mounted
  after the parent's `whileInView` has already fired with `once: true` — which
  is exactly what happens when the gallery expands.
- The marquee stops and becomes manually pannable under
  `prefers-reduced-motion: reduce`, handled in CSS so the server and client
  render identical markup.
- Keyboard: skip link, visible focus rings, `aria-expanded` on the menu toggle,
  slider controls as real buttons with `aria-current`, labelled form fields with
  `aria-invalid` / `aria-describedby` and `role="alert"` error messages.
- The 1982 counter renders as `1982` on the server, so crawlers and JS-less
  browsers see the real number; the count-up only runs on the client.
- Entrance animations start from a hidden state, so a `<noscript>` rule in
  `app/layout.tsx` reveals everything if JavaScript never runs.
