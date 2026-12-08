# What the client must supply

Everything on this site that is not yet real, in one place.

Nothing below is a bug. Each item is a deliberately empty slot: the component
is built, styled and tested, and the value it would hold has not been verified,
so it renders as a visible dashed chip rather than a plausible-looking
invention. No certification, client logo, export country, statistic,
testimonial or founding-year claim appears anywhere on the site for the same
reason.

To find every one of these in the code: `grep -rn "todo: true\|TODO(client)" .`

Items are ordered by how much they block a real launch.

---

## Blocking — the site cannot go live without these

### 1. Phone number

**File:** [`content/company.ts`](../content/company.ts) → `company.phone`
**Now:** `+91 00000 00000`, chip visible
**Appears on:** header, footer, contact page, Organization JSON-LD

```ts
phone: { display: "+91 44 0000 0000", href: "tel:+914400000000" },
```

Delete the `todo: true` line. The number is deliberately **left out of the
structured data** while it is a placeholder — publishing a fake number to
Google is worse than publishing none.

### 2. Email address

**File:** [`content/company.ts`](../content/company.ts) → `company.email`
**Now:** `enquiries@example.com`, chip visible
**Appears on:** footer, contact page, Organization JSON-LD

A role address (`enquiries@`, `sales@`) ages better than a personal one.

### 3. WhatsApp business number

**File:** [`content/company.ts`](../content/company.ts) → `company.whatsapp`
**Now:** placeholder, and the floating button carries a visible `TODO` badge
**Format:** digits only, with country code, no `+` or spaces — `919840000000`

If the company does not want a WhatsApp button at all, say so and we delete
[`components/layout/WhatsAppFab.tsx`](../components/layout/WhatsAppFab.tsx) and
its line in the layout.

### 4. The production domain

**Where:** `NEXT_PUBLIC_SITE_URL` in the Vercel project settings (and
`.env.local` for a local production build)
**Format:** full origin, no trailing slash — `https://micronelastomers.com`

Without it, every canonical URL, Open Graph tag, sitemap entry and JSON-LD
`url` points at `http://localhost:3000`. Set it **before** the first deploy, not
after — search engines will have crawled by then.

### 5. An email provider for the enquiry form

**File:** [`app/api/enquiry/route.ts`](../app/api/enquiry/route.ts), the
`TODO(client)` block

The form works end to end today: it validates, uploads, returns a real success
state and the route answers with correct status codes. What it does **not** do
is deliver the enquiry — it logs a summary (and file _metadata_ only, never the
file bytes) and prints:

```
ENQUIRY NOT DELIVERED — no email provider configured
```

A commented Resend example is in that file; any provider works the same way.
Supply:

- a provider account and API key (set as an environment variable, never
  committed), and
- the destination mailbox for enquiries.

**Until this is done, every enquiry the site receives is lost.**

---

## Content — the site works without these, but reads as unfinished

### 6. The four About statistics

**File:** [`content/home.ts`](../content/home.ts) → `home.stats`
**Now:** four dashed chips in the About section

| Label                  | Needs                                         |
| ---------------------- | --------------------------------------------- |
| Years in operation     | A number the company is happy to stand behind |
| Profiles in production | Approximate is fine, e.g. `450+`              |
| Extrusion lines        | Count of production lines                     |
| Monthly output         | Tonnes per month                              |

Set `value`, adjust `suffix`, delete `todo: true`. The figures count up when
scrolled into view.

> The CIN (`U25199TN1982PTC009326`) encodes a 1982 incorporation, and the
> company's own IndiaMART listing says so — but a company registration year is
> not necessarily a manufacturing start, so it is not published here. If the
> company confirms "since 1982" is accurate as a claim, it is a one-line change
> and a good one: it is the single most trust-building fact available.

**If the company would rather not publish numbers**, say so and we remove the
stats row. An empty stats row is worse than no stats row.

### 7. The capability specifications

**File:** [`content/capabilities.ts`](../content/capabilities.ts)
**Now:** seven dashed chips across the four capability cards

| Capability                 | Fields needed                                            |
| -------------------------- | -------------------------------------------------------- |
| Profile extrusion          | Section range (mm), dimensional tolerance                |
| Microwave curing           | Line speed, compounds run (EPDM, NBR, silicone …)        |
| Corner moulding            | Corner angles offered, joint type (moulded / vulcanised) |
| Custom profile development | Lead time from approved drawing to first sample          |

These are the numbers an OEM engineer actually scans for. They are the highest
value content on this list after the contact details — a procurement manager
comparing three suppliers will compare these fields and nothing else.

### 8. A vector logo — and a decision about the brand blue

**File:** [`components/layout/Wordmark.tsx`](../components/layout/Wordmark.tsx)
**Now:** the real logo from the old site, `public/images/logo.png`, a
120 × 120 PNG rendered at 24px beside the name set in Archivo

The bitmap has a genuinely transparent background, so it sits on the charcoal
without a plate. The header stays charcoal on every route, so the mark is never
asked to sit on the light catalogue blocks. It is sharp at 24px and nowhere near sharp enough for
anything larger or for print. Supply **SVG or EPS**.

**There is also a colour decision here.** The mark is blue; the site's accent
is orange. At 24px in the header the clash is mild, but a larger logo would
make it obvious. Three ways out, in order of preference:

1. **Change the accent to the brand blue.** Two lines now, not one —
   `--color-accent` and `--color-accent-ink` in the `@theme` block of
   [`app/globals.css`](../app/globals.css), **and the same pair again inside
   the `[data-theme="paper"]` block below it**, plus the four values listed in
   the README that cannot read a CSS variable. This is the honest option: the
   company already has a brand colour and the site should use it.
2. **Supply a monochrome version of the mark** for dark backgrounds, and keep
   the orange.
3. **Leave it.** Defensible while the mark stays small.

A quick note on option 1. The site now runs two colour ramps — charcoal for
the narrative sections, light paper for the product catalogue — so a new
accent has to clear **4.5:1 on both grounds**:

| Must clear 4.5:1     | Against                         |
| -------------------- | ------------------------------- |
| accent as text       | `#171a1d` (dark base)           |
| accent as text       | `#f4f3ef` (paper base)          |
| `--color-accent-ink` | the accent itself, in each ramp |

One hue will rarely satisfy both, which is why the orange is already split:
`#ff5a1f` on charcoal (5.60:1) and a darker `#b83a08` on paper (5.19:1). Expect
a brand blue to need the same treatment — a lighter tint for charcoal and a
deeper one for paper. Budget for the darker variant when you send the brand
sheet; a single hex will not cover the site.

### 9. Photography

The site now publishes **every usable photograph from the old site** — 76
distinct shots across the nine category galleries. What is missing is quality
and consistency, not quantity. Full detail in
[`docs/IMAGES.md`](IMAGES.md). Summary:

- **cut-section shots** — a profile sliced square-on beside a steel rule. The
  most persuasive image type available to an extrusion company, and the site
  has none.
- 9 category lead photographs, 1600 × 1200 minimum, on a consistent sweep
- a consistent product set, 1200 × 900 minimum, shot in one session
- optional plant and process frames for About and Capabilities

**Two cards to re-shoot first.** Every file was scored for resolved detail at
the size the card actually requests. Seven of the nine family leads are fine.
Two are soft and cannot be fixed from the existing library — there is no
better photograph of these products on the old site:

| Family          | Lead now                        | Why it is soft                                                                                     |
| --------------- | ------------------------------- | -------------------------------------------------------------------------------------------------- |
| **EPDM Strips** | `cat-epdm-strips.jpg`           | 2000 × 2000 on paper, but upscaled at source — it resolves less detail than its dimensions suggest |
| **Door Rubber** | `products/container-rubber.jpg` | 750 × 750, so the browser upscales it by about 1.4× to fill the card                               |

Both are published as they are rather than swapped for something sharper but
wrong: the only sharper strip photograph shows a self-adhesive tape on a
yellow liner, which is a different product, and every larger door photograph
either resolves less detail or has a green cross-section graphic drawn over
it. Two frames would close this — the strip coil and the container seal, on
the same sweep as the rest, **1600 × 1200 minimum, straight out of the camera
rather than resized up**.

Backgrounds across the inherited library are inconsistent — white sweep, grey
seamless, shop floor, steel bench, wooden desk — which is why gallery tiles
sit `object-contain` on a panel rather than bleeding to the edge.

### 10. Real die drawings — optional

**File:** [`components/profiles/profiles.ts`](../components/profiles/profiles.ts)

The ten cross-sections drawn across the site are generic shapes — bulb,
E-profile, U-channel, cord, H-profile, wedge, corner, strip, D-profile,
windshield — chosen to match the categories. If the company is willing to
publish a few real approved sections, they can be traced into that file and the
site's entire visual language becomes genuinely its own catalogue.

---

## Decisions to confirm

### 11. The IndiaMART factsheet

The previous commit (`5a18065`) carried a factsheet scraped from the company's
IndiaMART listing, which is **not used anywhere on this site**:

| Fact                  | Value on IndiaMART |
| --------------------- | ------------------ |
| Employees             | 11 to 25 people    |
| Annual turnover       | ₹5–25 Cr           |
| Size of premises      | 10,800 sq ft       |
| GST registration date | 01-07-2017         |
| Legal status          | Limited company    |

It is omitted because it was not in the brief's verified facts and because an
employee count and turnover band are the kind of detail a buyer may read as
smaller-than-expected. If the company is happy to publish any of it, it slots
into the About section cleanly — but it is a positioning decision, not a
technical one.

### 12. The ISO certificate

The old site's `know-us.html` carries an ISO certificate scan. **No
certification claim appears anywhere on this site**, because the brief
explicitly forbade fabricating one and the scan was not verified.

If the company holds a current certificate, supply the **standard, certificate
number, issuing body and expiry date** and it will be published as a stated
fact with the scan linked. A certification badge is among the strongest trust
signals available to an exporter — this is worth chasing.

### 13. Photograph provenance — needs an answer

Three of the photographs inherited from the old site were **not** the
company's own: one pair carried another firm's watermark, one was a generic
catalogue composite used across many rubber suppliers. They have been replaced
with clean images from the same library, and one watermarked file
(`curtain-wall-gaskets-2.jpg`, stamped "Gaurav Rubber Udyog") is kept unused
as evidence.

Two questions for the company:

1. **Which images on the old site are actually yours?** If an agency padded it
   with supplier photographs, you may be publishing a competitor's product
   shots today.
2. **Is there an original photo archive?** Full-resolution originals beat
   anything recovered from a web page.

Detail in [`docs/IMAGES.md`](IMAGES.md). The 76 unused files in
`public/images/products/` have not been audited — check any one before using it.

### 14. GST and CIN placement

Currently in the footer only, as specified:
`33AABCM4779L1Z3` · `U25199TN1982PTC009326`. Confirm both are current.

---

## Quick reference

| #   | Item                                      | File                              | Blocks launch |
| --- | ----------------------------------------- | --------------------------------- | ------------- |
| 1   | Phone                                     | `content/company.ts`              | Yes           |
| 2   | Email                                     | `content/company.ts`              | Yes           |
| 3   | WhatsApp number                           | `content/company.ts`              | Yes           |
| 4   | `NEXT_PUBLIC_SITE_URL`                    | Vercel env                        | Yes           |
| 5   | Email provider                            | `app/api/enquiry/route.ts`        | Yes           |
| 6   | Four About stats                          | `content/home.ts`                 | No            |
| 7   | Capability specs ×7                       | `content/capabilities.ts`         | No            |
| 8   | Vector logo                               | `components/layout/Wordmark.tsx`  | No            |
| 9   | Photography                               | `content/products.ts`             | No            |
| 10  | Real die drawings                         | `components/profiles/profiles.ts` | No            |
| 11  | IndiaMART factsheet — publish or not      | decision                          | No            |
| 12  | ISO certificate — verify and publish      | decision                          | No            |
| 13  | Photograph provenance — confirm ownership | `content/products.ts`             | No            |
| 14  | GST / CIN still current                   | `content/company.ts`              | No            |

Items 1–5 are roughly an hour of work once the values exist. Items 6–7 are the
ones that change whether an engineer believes the company can make their part.
