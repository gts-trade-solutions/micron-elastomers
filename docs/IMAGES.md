# Images

What the site uses today, and which real photographs would replace it.

Nothing here is stock, and nothing is hotlinked. Every photograph was taken
from the company's own live site (micronelastomers.com) at its largest
published size and is served locally through `next/image`.

## Where images are used

| Place | Aspect | Source | Count |
| --- | --- | --- | --- |
| Category card — home, Product range | `4 / 3`, `object-cover` | `category.image` in [`content/products.ts`](../content/products.ts) | 9 |
| Category card — `/products` | `4 / 3`, `object-cover` | same field, same component | 9 |
| Product tile — `/products/[category]` | `4 / 3`, `object-contain` | `item.image` | 24 |
| Category page header | — | cross-section line art, no photograph | — |
| Open Graph card | `1200 × 630` | drawn at build time, [`app/opengraph-image.tsx`](../app/opengraph-image.tsx) | — |
| Favicon | `32 × 32` | [`app/icon.svg`](../app/icon.svg), SVG line art | — |

`category.image` is **also** used as the Open Graph image for each category
route, which is why it is referenced even where no photograph is drawn.

Everything else on the site is **drawn, not photographed** — the profile
cross-sections in [`components/profiles/`](../components/profiles/) are hand-authored
SVG on a `120 × 120` viewBox and scale to any size. The hero, Industries,
Capabilities, Process, About and CTA sections carry no raster images at all.

The split is deliberate. Line art carries the parts of the site that are about
*capability* — what the company can make — because a drawing reads as a
component manufacturer where a stock photo reads as a trade directory. The
product grids carry photographs, because a buyer choosing a section wants to
see the actual extrusion. Each category card does both: the photograph fills
the card, and the cross-section sits in the corner as a drawing stamp.

## Current inventory

```
public/images/
  cat-*.jpg               8   category leads (6 referenced)
  products/*.jpg|.jpeg  100   product photographs (26 referenced)
  hero-*.jpg              5   unused — left over from the previous build
  logo.png                1   unused — bitmap, see "What the client must supply"
```

32 unique files are referenced, ~3.8 MB on disk. `next/image` resizes and
re-encodes to WebP on demand, so a visitor never downloads the originals — the
nine category cards cost about 100 KB in total on a phone.

Three of the eight `cat-*.jpg` leads are unreferenced because the photograph
they held was replaced; see Provenance below.

Image paths in `content/products.ts` are plain strings, so a typo is not a
build error — it is a broken image at runtime. Re-run the check under
"Verifying" below after editing that file.

## Provenance — read this before commissioning anything

**The photograph library is not all the company's own work.** It was taken
from micronelastomers.com, and that site in turn carries images that came from
elsewhere. A review of all 33 referenced files found three kinds of problem,
and the three affected images have been swapped out for clean alternatives
from the same library:

| Was | Problem | Now |
| --- | --- | --- |
| `cat-railway-window-profiles.jpg` and `products/epdm-window-profiles-for-railway-industry.png` | A third party's swirl watermark is visible behind the profiles | `products/decoupling-rubber-for-train-railways.jpg` |
| `cat-rubber-profiles.jpg` | Generic multi-colour catalogue composite that circulates across many rubber suppliers; not identifiably this company's work | `products/epdm-rubber-profiles-2.jpg` |
| `products/curtain-wall-gaskets.jpg` | Phone snapshot of a hand holding a gasket over a desk | `products/curtain-wall-gaskets-3.jpg` |

**Not swapped, and still in the folder:**
`products/curtain-wall-gaskets-2.jpg` is watermarked **"Gaurav Rubber Udyog"**
— a different company — over a "Vivo V15Pro" camera stamp. It is unused, and
it must stay unused. It is kept only as evidence of the problem.

The 76 unreferenced files in `public/images/products/` have **not** been
audited. Before using any of them, open it at full size and look for a
watermark, a competitor's name, or a phone-camera stamp.

### What this means for the client

Two questions worth putting to them before any photography is commissioned:

1. **Which of these photographs are actually theirs?** If the old site was
   built by an agency that padded it with supplier images, the company may be
   publishing a competitor's product shots today without knowing it.
2. **Is there an original photo archive?** Full-resolution originals, if they
   exist, are better than anything recoverable from a web page.

Publishing another manufacturer's watermarked photograph on a site that asks
an OEM engineer for trust is the kind of detail that loses the enquiry. It is
also the kind a procurement team checks.

## Known weak spots

These render correctly but are below the quality bar for a 4:3 card on a
retina display:

| File | Size | Used as | Problem |
| --- | --- | --- | --- |
| `products/container-rubber.jpg` | 750 × 750 | **Door Rubber** category lead | Only category without its own `cat-` lead. Square source cropped to 4:3. |
| `products/wind-shield-rubber-profiles.jpg` | 500 × 500 | Windshield Rubber Profile tile | Smallest file on the site; soft at card width. |
| `products/decoupling-rubber-for-train-railways.jpg` | — | Railway category lead **and** its only item | Shot on a shop floor rather than a sweep, and now doing double duty. A clean railway window-profile shot is the first photograph to commission. |

Product photographs also have mixed backgrounds (some white sweep, some shop
floor), which is why every tile sits on a `bg-raised` card with a border
rather than bleeding to the edge.

## What the client must supply

Listed in the order it would improve the site most.

1. **A vector logo** — SVG or EPS, single colour, and a version that works on
   a near-black background. `public/images/logo.png` is a small bitmap from the
   old site and is not used anywhere. The header and footer currently set the
   company name in type, in one place —
   [`components/layout/Wordmark.tsx`](../components/layout/Wordmark.tsx), used by
   both the header and the footer. Swap the SVG in there and both update.
2. **One lead photograph per category, 9 total**, landscape, minimum
   **1600 × 1200** (4:3). Shot on a plain mid-grey or white sweep with the
   profile lit from the side so the section geometry reads. These replace the
   `cat-*.jpg` files and fix the Door Rubber gap.
3. **One photograph per product, 24 total**, same treatment, minimum
   **1200 × 900**. Current coverage is complete but inherited; a consistent set
   shot in one session would lift the product grids more than anything else.
4. **Cut-section shots** — a profile sliced square-on so the cross-section is
   visible, ideally beside a steel rule. These are the single most persuasive
   image type for an OEM engineer and the site has none.
5. **Plant and process photography**, optional but valuable for the About and
   Capabilities sections: the extrusion line running, the microwave curing
   tunnel, corner moulding, and inspection against a drawing. Six to eight
   frames would be enough.
6. **Approved die drawings**, optional. If the client is willing to publish a
   few real cross-sections, they can be traced into
   [`components/profiles/profiles.ts`](../components/profiles/profiles.ts) to
   replace the ten generic sections with the company's own catalogue.

If photography is commissioned, ask for **originals, not web exports**.
`next/image` wants the largest file available and will produce the small ones.

## Adding or replacing an image

1. Put the file in `public/images/` (category leads) or
   `public/images/products/` (item photographs).
2. Point the `image` field at it in
   [`content/products.ts`](../content/products.ts). No component changes.
3. Nothing else — sizes, formats and lazy loading are handled by `next/image`.
   Above-the-fold category heroes already pass `priority`.

Do **not** change the `4 / 3` aspect boxes to match a supplied photograph.
The fixed ratio is what keeps CLS at 0; `object-cover` handles the crop.

## Verifying

Every referenced path exists:

```bash
node -e "const fs=require('fs');const s=fs.readFileSync('content/products.ts','utf8');\
[...new Set([...s.matchAll(/\"(\/images\/[^\"]+)\"/g)].map(m=>m[1]))]\
.filter(p=>!fs.existsSync('public'+p)).forEach(p=>console.log('MISSING',p))"
```

Silence means every image resolves.
