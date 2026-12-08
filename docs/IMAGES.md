# Images

What the site uses today, and which real photographs would replace it.

Nothing here is stock, and nothing is hotlinked. Every photograph was taken
from the company's own live site (micronelastomers.com) at its largest
published size and is served locally through `next/image`.

## Where images are used

| Place | Aspect | Source | Count |
| --- | --- | --- | --- |
| Category card — `/products` | `4 / 3` | `category.image` in [`content/products.ts`](../content/products.ts) | 9 |
| Category hero — `/products/[category]` | `4 / 3` | same field | 9 |
| Product tile — `/products/[category]` | `4 / 3` | `item.image` | 24 |
| Open Graph card | `1200 × 630` | drawn at build time, [`app/opengraph-image.tsx`](../app/opengraph-image.tsx) | — |
| Favicon | `32 × 32` | [`app/icon.svg`](../app/icon.svg), SVG line art | — |

Everything else on the site is **drawn, not photographed** — the profile
cross-sections in [`components/profiles/`](../components/profiles/) are hand-authored
SVG on a `120 × 120` viewBox and scale to any size. The hero, Industries,
Capabilities, Process, About and CTA sections carry no raster images at all.
That is deliberate: engineering line art reads as a component manufacturer,
stock photography reads as a trade directory.

## Current inventory

```
public/images/
  cat-*.jpg               8   category leads
  products/*.jpg|.jpeg  100   product photographs (24 referenced)
  hero-*.jpg              5   unused — left over from the previous build
  logo.png                1   unused — bitmap, see "What the client must supply"
```

33 files are referenced, ~4.4 MB on disk. `next/image` resizes and re-encodes
on demand, so a visitor never downloads the originals.

Image paths in `content/products.ts` are plain strings, so a typo is not a
build error — it is a broken image at runtime. Re-run the check under
"Verifying" below after editing that file.

## Known weak spots

These render correctly but are below the quality bar for a 4:3 card on a
retina display:

| File | Size | Used as | Problem |
| --- | --- | --- | --- |
| `products/container-rubber.jpg` | 750 × 750 | **Door Rubber** category lead | Only category without its own `cat-` lead. Square source cropped to 4:3. |
| `products/wind-shield-rubber-profiles.jpg` | 500 × 500 | Windshield Rubber Profile tile | Smallest file on the site; soft at card width. |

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
