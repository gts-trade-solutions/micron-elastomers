# Micron Elastomers — marketing site

A four-route marketing site for **Micron Elastomers Pvt. Ltd.**, a rubber
extrusion manufacturer in Ambattur, Chennai. It is built to do one job: make an
overseas procurement manager or an OEM engineer trust the company inside ten
seconds and send a drawing.

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 ·
`motion` · Lenis. No database, no CMS, one API route.

---

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
```

```bash
npm run build        # production build
npm start            # serve the build
npm run typecheck    # tsc --noEmit
```

Node 20.9+ (Next 16 requirement). Nothing else to install or configure to run
locally — the one environment variable is optional in development.

### Environment

| Variable               | Needed for                                   | Default                 |
| ---------------------- | -------------------------------------------- | ----------------------- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, Open Graph, sitemap, JSON-LD | `http://localhost:3000` |

Set it to the live origin (no trailing slash) before the first production
deploy, or every absolute URL in the metadata will point at localhost.

Deploys to Vercel as-is. All four routes prerender at build time; the only
server code at runtime is `POST /api/enquiry`.

---

## Routes

| Route                  | Rendering       | What it is                                                      |
| ---------------------- | --------------- | --------------------------------------------------------------- |
| `/`                    | Static          | The deliverable. One long scroll, eight sections.               |
| `/products`            | Static          | All 9 categories plus the profile families.                     |
| `/products/[category]` | Static, 9 pages | One template, `generateStaticParams` + `dynamicParams = false`. |
| `/contact`             | Static          | Enquiry form and direct contact details.                        |
| `/api/enquiry`         | Node runtime    | Validates and logs. **Does not send email yet** — see TODO 5.   |

---

## Editing content

**No copy lives in a component.** Everything is a typed object in
[`content/`](content/), shaped so it can move to a CMS without touching the
rendering layer.

| File                                                 | Holds                                                         |
| ---------------------------------------------------- | ------------------------------------------------------------- |
| [`content/company.ts`](content/company.ts)           | Name, address, GST, CIN, contact person, phone/email/WhatsApp |
| [`content/products.ts`](content/products.ts)         | 9 categories, 24 items, images, intros, profile assignments   |
| [`content/industries.ts`](content/industries.ts)     | The 5 industries served                                       |
| [`content/capabilities.ts`](content/capabilities.ts) | 4 capabilities and their spec rows                            |
| [`content/process.ts`](content/process.ts)           | The 6 process steps                                           |
| [`content/home.ts`](content/home.ts)                 | Hero lines, about copy, stats, CTA band, section numbers      |
| [`content/site.ts`](content/site.ts)                 | Nav, metadata defaults                                        |

Import from the barrel: `import { company, categories } from "@/content"`.

### Unknown facts are typed, not invented

Anything the client has not supplied carries `todo: true` and renders as a
dashed accent-outlined chip through
[`components/ui/Todo.tsx`](components/ui/Todo.tsx):

```ts
{ label: "Tolerance", value: "±0.00 mm", todo: true }
```

That is deliberate. No certification, client logo, export country, statistic,
testimonial or founding year appears anywhere on this site, because none was
verified. Where such content belongs, the component is built and the slot is
visibly empty. **Filling a chip is a one-line edit: replace the value and delete
`todo: true`.** Full list in [`docs/TODO.md`](docs/TODO.md).

---

## Design tokens

Single source of truth: [`app/globals.css`](app/globals.css) — the `@theme`
block for the defaults, and one `[data-theme="paper"]` block that overrides the
colours on a subtree. Tailwind v4 generates the utilities, so `--color-accent`
becomes `text-accent`, `bg-accent`, `border-accent` with no config file.

### Colour

Two ramps. Graphite for the narrative, because that is the colour of EPDM; a
light paper ramp for the catalogue, because black profiles need a light ground
to be legible as products. The dark ramp is the default and is the one below;
the paper ramp is described after it. Contrast measured against
`--color-base`.

| Token                 | Value     | Contrast | Used for                                                |
| --------------------- | --------- | -------- | ------------------------------------------------------- |
| `--color-base`        | `#171a1d` | —        | Page                                                    |
| `--color-surface`     | `#1e2225` | —        | Bands, cards                                            |
| `--color-raised`      | `#252a2d` | —        | Tiles on a surface                                      |
| `--color-line`        | `#31373b` | —        | Hairline rules, grid                                    |
| `--color-line-strong` | `#424a4e` | —        | Emphasised rules                                        |
| `--color-dim`         | `#6b767a` | 3.74:1   | Section numerals, resting line art, **control borders** |
| `--color-faint`       | `#8d9699` | 5.79:1   | Captions, meta                                          |
| `--color-muted`       | `#a5acaf` | 7.59:1   | Body copy                                               |
| `--color-ink`         | `#f2f1ed` | 15.46:1  | Headlines                                               |
| `--color-accent`      | `#ff5a1f` | 5.60:1   | One accent, used sparingly                              |

The base started at `#0a0b0c`, near-black. That read as a void across a long
scroll, so the whole ramp was lifted together — base luminance 0.33% → 1.01%,
roughly three times lighter — keeping every relationship intact. The tightest
pair on the site is `faint` on `raised` at 4.80:1; all 16 foreground/ground
pairs clear AA.

`--color-dim` exists for a specific reason: `--color-line-strong` sits at
1.8:1, which is fine for a hairline and fails WCAG 1.4.11 the moment it
outlines something a buyer has to find and click. Every interactive border on
the site uses `dim`, not `line-strong`.

Changing the base means changing four other things that cannot read a CSS
variable: `themeColor` in [`app/layout.tsx`](app/layout.tsx), the `<rect>` in
[`app/icon.svg`](app/icon.svg), and `BASE`/`MUTED`/`LINE` in
[`app/opengraph-image.tsx`](app/opengraph-image.tsx).

### The second ramp: `data-theme="paper"`

Charcoal is right for the story — the hero, the capabilities, the process, the
about. It is wrong for the catalogue. Every product photograph is black EPDM
shot against a light sweep, so on a charcoal page the profiles disappear into
their own ground and the white sweep reads as a hole punched in the page. The
site therefore runs two ramps, dark for the narrative and light for the goods.

`[data-theme="paper"]` redefines the same ten colour variables on a subtree.
Because Tailwind v4 emits every colour utility as `var(--color-*)` — `.bg-base`
is literally `background-color: var(--color-base)` — one attribute flips an
entire block with **no component changes and no second set of classes**. The
same `CategoryCard` renders correctly in both.

| Token                 | Dark      | Paper     | Contrast on paper |
| --------------------- | --------- | --------- | ----------------- |
| `--color-base`        | `#171a1d` | `#f4f3ef` | —                 |
| `--color-surface`     | `#1e2225` | `#ffffff` | —                 |
| `--color-raised`      | `#252a2d` | `#faf9f6` | —                 |
| `--color-line`        | `#31373b` | `#e2e0d9` | —                 |
| `--color-line-strong` | `#424a4e` | `#cbc8bf` | —                 |
| `--color-dim`         | `#6b767a` | `#6e6a60` | 4.90:1            |
| `--color-faint`       | `#8d9699` | `#6b675e` | 5.07:1            |
| `--color-muted`       | `#a5acaf` | `#55524a` | 7.02:1            |
| `--color-ink`         | `#f2f1ed` | `#17191b` | 15.90:1           |
| `--color-accent`      | `#ff5a1f` | `#b83a08` | 5.19:1            |
| `--color-accent-ink`  | `#171a1d` | `#ffffff` | 5.76:1 on accent  |

**The accent had to change.** `#ff5a1f` reaches only 1.9:1 on paper — not a
near miss, a failure. The obvious darkening to `#d1430c` still gives 4.19:1.
`#b83a08` is the same hue held down until it clears AA from both sides: 5.19:1
as text on paper, 5.76:1 for white text on the accent itself. All 16
foreground/ground pairs in the paper ramp pass, as they do in the dark one.

Three blocks carry the attribute, and nothing else:

| Where                                                                          | What it covers                                                                          |
| ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| [`components/sections/ProductRange.tsx`](components/sections/ProductRange.tsx) | The nine family cards on the home page                                                  |
| [`app/products/page.tsx`](app/products/page.tsx)                               | The families grid                                                                       |
| [`app/products/[category]/page.tsx`](app/products/[category]/page.tsx)         | Standard lines **and** the photo gallery, in one wrapper so they read as a single sheet |

Two deliberate exclusions. The sticky header stays outside every paper scope,
so it is always a dark bar — a header that inverted mid-scroll would flicker on
every section boundary, and it only turns opaque past 24px, by which point
every route is showing a dark hero anyway. `/contact` stays dark end to end:
it sells the company, not the parts.

To flip another block, add `data-theme="paper"` to its outermost element and
pair it with `border-y border-line` so the handover to charcoal lands on a
rule rather than a bare edge.

### Type

Archivo (display) · Inter (body) · IBM Plex Mono (labels and specs). One weight
each, loaded through `next/font` with `display: swap`.

| Token              | Clamp                          | Line height |
| ------------------ | ------------------------------ | ----------- |
| `--text-display-1` | `2.25rem → 7rem`               | `0.9`       |
| `--text-display-2` | `2.5rem → 5.5rem`              | `0.95`      |
| `--text-display-3` | `1.875rem → 3rem`              | `1.05`      |
| `--text-lead`      | `1.0625rem → 1.375rem`         | `1.55`      |
| `--text-label`     | `0.6875rem`, `0.14em` tracking | `1`         |

`display-1` is capped at `7rem` rather than something more theatrical because
at `11vw` the third hero line pushed both calls to action below the fold on a
1440 × 900 laptop.

### Space and motion

```css
--spacing-gutter: clamp(1.25rem, 4vw, 4rem); /* page edge */
--spacing-section: clamp(4rem, 7.5vw, 8.5rem); /* py-section */

--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1); /* entrances */
--ease-in-out-quint: cubic-bezier(0.83, 0, 0.17, 1); /* pins, page changes */
--ease-out-quart: cubic-bezier(0.25, 1, 0.5, 1); /* hovers */

--duration-fast: 180ms;
--duration-base: 400ms;
--duration-slow: 700ms;
--duration-draw: 1400ms;
```

### Changing the accent

Two lines, not one — there is an accent per ramp. Set `--color-accent` and its
`--color-accent-ink` partner (the text colour that sits _on_ the accent) in the
`@theme` block, then set the pair again inside `[data-theme="paper"]`. Keep
both pairs above 4.5:1 in both directions, or the primary button fails AA on
one half of the site. A single hue will rarely clear AA on charcoal **and** on
paper, which is why the two values here differ.

---

## Structure

```
app/
  layout.tsx              fonts, metadata, JSON-LD, providers, skip link
  globals.css             design tokens, base, components, utilities, reduced motion
  page.tsx                home — section order only
  products/page.tsx       category index
  products/[category]/    one template, 9 static pages
  contact/page.tsx        form + direct details
  api/enquiry/route.ts    POST handler
  sitemap.ts robots.ts opengraph-image.tsx icon.svg not-found.tsx

content/                  all copy, typed (see above)

components/
  sections/               Hero HeroProfile Industries ProductRange
                          Capabilities Process About CtaBand
  products/               CategoryCard ProductTile CategoryGallery CursorLabel
  profiles/               profiles.ts (10 cross-sections) + ProfileArt
  layout/                 Header Footer Wordmark PageHeader PageTransition WhatsAppFab
  providers/              Motion SmoothScroll ScrollReveal
  ui/                     Button Magnetic Marquee Reveal SectionHead
                          GridLines CountUp Todo

lib/
  enquiry.ts              validation shared by the form and the API route
  schema.ts jsonLd.tsx    JSON-LD builders and the safe <script> renderer
  motion.ts useMediaQuery.ts

docs/
  IMAGES.md               what is on the site, what photography is needed
  TODO.md                 everything the client must supply
```

---

## The visual signature

The profile cross-sections are the point of the design. Ten of them live in
[`components/profiles/profiles.ts`](components/profiles/profiles.ts) as ordered
SVG subpaths on a `120 × 120` viewBox — bulb, E-profile, U-channel, cord,
H-profile, wedge, corner, strip, D-profile, windshield. They draw themselves
stroke by stroke on scroll, scale to any size, weigh nothing, and look like the
engineering drawings a buyer actually sends.

They are used instead of stock photography everywhere except the product grids.

Each path carries `pathLength="1"`, which normalises its length regardless of
geometry, so one CSS rule animates all ten without ever calling
`getTotalLength()` in JavaScript.

---

## Animation

The brief called the animation the core of the work, so it is worth being
precise about how it is built — because the obvious implementation is slow.

**One-shot animation is CSS. Scroll-linked animation is JavaScript.**

| Effect                                       | Mechanism                                                              |
| -------------------------------------------- | ---------------------------------------------------------------------- |
| Hero line reveal, entrance stagger           | CSS `@keyframes`, `--anim-delay` custom property, no JS                |
| Section reveals (fade + 24px rise)           | **One** `IntersectionObserver` setting `data-shown`, CSS does the rest |
| Profile line art drawing                     | Same observer, `stroke-dashoffset` in CSS                              |
| Hero extrusion, Industries pin, Process rail | `motion` + `useScroll` — genuinely scroll-linked                       |
| Smooth scrolling                             | Lenis, `autoRaf`, `lerp: 0.1`                                          |
| Card hover, cursor label                     | CSS `motion-safe:` + **one** delegated pointer listener for the page   |
| Marquee                                      | CSS `transform` only                                                   |

The reason: the hero's largest text is the LCP element. If it is hidden until a
motion component hydrates, LCP waits for JavaScript and mobile performance
falls into the 70s. Driving it from CSS keeps it in the first paint. The same
logic retired roughly 35 per-element motion components in favour of one
observer and one delegated listener — which is also simply less code.

**Progressive enhancement.** A synchronous inline script in
[`app/layout.tsx`](app/layout.tsx) adds `.js` to `<html>` before first paint.
Every hidden-then-revealed state is gated on that class, so with JavaScript off
the page renders complete and static rather than blank. There is no `<noscript>`
override to keep in sync.

**Reduced motion** is honoured completely, not partially. A
`prefers-reduced-motion: reduce` block in `globals.css` neutralises every
keyframe, transition and transform; Lenis does not initialise; the Industries
pin falls back to a vertical stack; the marquee stops and becomes pannable.

Everything animates `transform` and `opacity` only. Nothing animates a property
that triggers layout.

---

## The enquiry form

[`components/contact/EnquiryForm.tsx`](components/contact/EnquiryForm.tsx) →
`POST /api/enquiry`, `multipart/form-data`.

Validation lives in [`lib/enquiry.ts`](lib/enquiry.ts) and is imported by
**both** sides, so the client and the server cannot disagree. Required: name,
email, requirement. Optional drawing: `.pdf .dwg .dxf .png .jpg .jpeg .webp`,
10 MB cap.

| Case               | Status                        |
| ------------------ | ----------------------------- |
| Valid              | `200 {ok:true}`               |
| Field errors       | `422` with per-field messages |
| File too large     | `413`                         |
| Wrong content type | `415`                         |
| Unparseable body   | `400`                         |
| `GET`              | `405`                         |

The route logs a summary and **file metadata only — never the bytes**, then
says so in the log:

```
ENQUIRY NOT DELIVERED — no email provider configured
```

A commented Resend example sits in the `TODO(client)` block in
[`app/api/enquiry/route.ts`](app/api/enquiry/route.ts). Dropping in a provider
is a ten-line change.

Product tiles link to `/contact?category=…&product=…` and the form reads those
params on mount — deliberately via `window.location.search` rather than
`useSearchParams()`, which would force the route out of the prerender and put
the form behind a Suspense boundary.

---

## Accessibility, SEO, performance

Measured with Lighthouse 12 against `npm start`, not the dev server.

|                                | Performance | Accessibility | Best practices | SEO |
| ------------------------------ | ----------- | ------------- | -------------- | --- |
| Desktop, all 4 routes          | 100         | 100           | 100            | 100 |
| Mobile, `/`                    | 96          | 100           | 100            | 100 |
| Mobile, `/products`            | 91          | 100           | 100            | 100 |
| Mobile, `/products/[category]` | 91          | 100           | 100            | 100 |
| Mobile, `/contact`             | 92          | 100           | 100            | 100 |

CLS is 0 everywhere — every image sits in a fixed aspect box and no font swap
moves layout.

- Semantic landmarks, one `h1` per route, heading order unbroken.
- Skip link, visible focus rings, full keyboard reach. Nothing inside the
  pinned Industries track is focusable, because a translated pinned track is a
  focus trap.
- `aria-invalid` / `aria-describedby` / `role="alert"` on the form; focus moves
  to the first invalid field on submit.
- AA throughout, including the 3:1 floor for large text and control
  boundaries.
- Metadata with a title template, Open Graph, Twitter card, generated OG image,
  `sitemap.ts`, `robots.ts`, and Organization / WebSite / Product / BreadcrumbList
  JSON-LD from [`lib/schema.ts`](lib/schema.ts).
- JSON-LD is rendered through [`lib/jsonLd.tsx`](lib/jsonLd.tsx), which escapes
  `<` as `<` so content can never close the script tag.

Re-running the sweep:

```bash
npm run build && npm start &
npx lighthouse@12 http://localhost:3000/ --preset=desktop --view
npx lighthouse@12 http://localhost:3000/ --view        # mobile is the default
```

Kill any previous `next start` first. A stale server on the port serves dead
chunk names, the CSS 500s, and Lighthouse will cheerfully audit an unstyled
page and report nonsense.

---

## Images

The site publishes **every usable photograph from micronelastomers.com**:
76 distinct shots, served locally through `next/image`.

`public/images/` holds 114 files, but they are only **83 distinct
photographs** — the source site serves the same shot under up to five names,
byte for byte identical. Deduplication is by perceptual hash, not filename.
**Six photographs are excluded on provenance**: one is watermarked with a
different company's name, three carry a third party's watermark, one is a
generic multi-supplier composite, and one contains a car-plant photograph that
is not this company's. Three of those were live on the old site.

Category cards carry a photograph with the cross-section as a corner stamp,
product tiles carry a photograph, and each category page ends with a gallery
of every photograph in that family. Everything else on the site is drawn SVG.

Full detail, including what photography to commission:
[`docs/IMAGES.md`](docs/IMAGES.md).

---

## What is not built

Out of scope by the brief: blog, CMS, login, e-commerce, multi-language, admin
panel.

In scope but waiting on the client: phone, email, WhatsApp number, the four
About statistics, the capability spec figures, an email provider for the
enquiry route, and a vector logo. All of them are marked in the UI and listed
in [`docs/TODO.md`](docs/TODO.md).
