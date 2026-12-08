# Images

Every photograph on this site came from the company's own site,
micronelastomers.com. Nothing is stock, nothing is hotlinked, and everything
is served locally through `next/image`.

This file records what is used, what was excluded and why, and what
photography is still worth commissioning.

## The headline numbers

```
114  image files in public/images/
 83  distinct photographs   (31 files are duplicates under different names)
  6  excluded on provenance (see below)
 76  published on the site
  1  logo
```

**The source site serves the same photograph under up to five names.** One
shot appears as `cat-automotive-profiles.jpg`, `hero-bus-door.jpg`,
`automotive-rubber-profiles-2.jpg`, `bus-body-door-profiles.jpg` _and_
`bus-body-profiles-3.jpg` — byte for byte identical. Another appears four
times. Deduplication was done by perceptual hash, not filename, so visually
identical re-encodes were caught too. Without it, the galleries would show the
same profile three times in a row and look broken.

## Where images are used

| Place                                         | Treatment                                    | Count  |
| --------------------------------------------- | -------------------------------------------- | ------ |
| Category card — home, Product range           | `4 / 3`, `object-cover`, cross-section stamp | 9      |
| Category card — `/products`                   | same component                               | 9      |
| Product tile — `/products/[category]`         | `4 / 3`, `object-contain`                    | 24     |
| **Category gallery — `/products/[category]`** | **`1 / 1`, `object-contain`, lazy**          | **76** |
| Header and footer logo                        | `24 × 24`, `next/image`                      | 1      |
| Open Graph card                               | drawn at build time                          | —      |
| Favicon                                       | SVG line art                                 | —      |

Photographs per family, in [`content/products.ts`](../content/products.ts) as
`category.gallery`:

| Family                                 | Photographs |
| -------------------------------------- | ----------- |
| `rubber-products`                      | 15          |
| `epdm-rubber-products`                 | 20          |
| `automotive-rubber-profiles`           | 13          |
| `rubber-profiles`                      | 3           |
| `architectural-gaskets`                | 4           |
| `rubber-beadings`                      | 8           |
| `window-profiles-for-railway-industry` | 7           |
| `epdm-strips`                          | 3           |
| `door-rubber`                          | 3           |

A photograph appears in exactly one family. Where the old site filed the same
shot under several products, it was routed by filename keyword — anything
named `railway` or `decoupling` goes to the railway family, `container` to
door rubber, and so on — so no family was left bare and none repeats another's
images.

Everything that is **not** a product photograph is drawn: the profile
cross-sections in [`components/profiles/`](../components/profiles/) are
hand-authored SVG on a `120 × 120` viewBox. The hero, Industries,
Capabilities, Process, About and CTA sections carry no raster images at all.
Line art carries _capability_, photography carries _product_.

## Provenance — six photographs are excluded

**The library is not all the company's own work.** The old site carries images
that came from elsewhere. All 114 files were reviewed by eye on contact
sheets, and these are blocked:

| Photograph                                                                                                                                             | Reason                                                                                                                            |
| ------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| `products/curtain-wall-gaskets-2.jpg`                                                                                                                  | Watermarked **"Gaurav Rubber Udyog"** — a different company — over a "Vivo V15Pro" camera stamp                                   |
| `cat-railway-window-profiles.jpg`, `hero-railway-window.jpg`, `products/epdm-window-profiles-for-railway-industry.png` _(one photograph, three names)_ | A third party's swirl watermark behind the profiles                                                                               |
| `products/epdm-window-profiles-for-railway-industry.jpeg`                                                                                              | Same swirl watermark                                                                                                              |
| `cat-rubber-profiles.jpg`, `products/epdm-rubber-profiles.jpg` _(one photograph)_                                                                      | Generic multi-colour catalogue composite that circulates across many rubber suppliers; not identifiably this company's work       |
| `products/epdm-rubber-for-solar-panel.jpg`                                                                                                             | A third party's watermark across the whole frame                                                                                  |
| `products/rubber-profiles-for-automobile-industry-2.jpg`                                                                                               | Contains a car-assembly-plant photograph that is not this company's, and implies a customer relationship nothing here establishes |

The files are left on disk rather than deleted, so the evidence survives and
the decision can be revisited. They are simply not referenced.

Three of these were **live on the site before this review** — the railway
category lead, its product photo, and the rubber-profiles lead.

### Two questions for the client

1. **Which photographs are actually yours?** If an agency built the old site
   and padded it with supplier images, the company may be publishing a
   competitor's product shots today without knowing.
2. **Is there an original photo archive?** Full-resolution originals beat
   anything recovered from a web page.

Publishing another manufacturer's watermarked photograph on a site that asks
an OEM engineer for trust is the kind of detail that loses the enquiry — and
the kind a procurement team checks.

## Known weak spots

These are published but below the bar:

| File                                                | Problem                                                                                              |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `products/wind-shield-rubber-profiles.jpg`          | 500 × 500, the smallest file on the site; soft at card width                                         |
| `cat-epdm-strips.jpg`                               | 2000 × 2000 but soft at source; the EPDM Strips lead. See "Two leads the library cannot fix" below   |
| `products/container-rubber.jpg`                     | 750 × 750, upscaled by the browser; the Door Rubber lead. Same note                                  |
| `products/decoupling-rubber-for-train-railways.jpg` | Shot on a shop floor rather than a sweep. No longer a lead — demoted to the railway gallery          |
| `products/curtain-wall-gaskets.jpg`                 | Phone snapshot of a hand holding a gasket over a desk; demoted from the category lead to the gallery |
| `public/images/logo.png`                            | 120 × 120 bitmap — sharp at the 24px it is rendered at, and nowhere near enough for anything larger  |

Backgrounds are inconsistent across the library (white sweep, grey seamless,
shop floor, steel bench, wooden desk). That is why gallery tiles are
`object-contain` on a panel rather than `object-cover` bleeding to the edge:
cropping to fill would cut the section geometry out of half of them.

### Two leads the library cannot fix

Every photograph was scored for **resolved detail at the size the card
actually requests**. A category card is 30vw, so `next/image` asks for a
1080-wide source; the measurement renders each file to 1080 × 810 and takes
the standard deviation of a Laplacian. That number, not the file's nominal
dimensions, is what a visitor sees — several 2000px files in this library were
upscaled by whoever produced them and resolve less detail than a 750px file
that was not.

| Family                               | Lead                                       | Native      | Detail at 1080w |
| ------------------------------------ | ------------------------------------------ | ----------- | --------------- |
| Window Profiles for Railway Industry | `products/epdm-railway-rubber-gaskets.jpg` | 2000 × 1333 | **10.36**       |
| EPDM Strips                          | `cat-epdm-strips.jpg`                      | 2000 × 2000 | **3.79**        |
| Door Rubber                          | `products/container-rubber.jpg`            | 750 × 750   | **5.13**        |

The railway lead was replaced and is now fine: it was
`decoupling-rubber-for-train-railways.jpg` (5.65, shot dark on a wooden shop
floor, and showing track rather than a window profile). The new file resolves
nearly twice the detail, sits on a white sweep, and actually depicts a window
frame gasket, which the category name promises.

**The other two have no better option in the library, and this was checked
rather than assumed.** All 114 files were scored:

- **EPDM Strips.** The only sharper strip photograph is
  `products/epdm-strips-2.jpg` at 23.58 — the sharpest file on the whole site
  — but it shows a self-adhesive tape on a bright yellow release liner. That
  is a different product from the "flat and ribbed EPDM strip" the category
  sells, and the yellow is the one strong colour on an otherwise black-and-
  paper page. Sharpness is not worth misrepresenting the product.
- **Door Rubber.** `products/container-rubber.jpg` is already the sharpest
  door or container photograph that exists here. `container-rubber-seal-2.jpg`
  is larger at 2000 × 1329 but resolves **1.95** — softer than the 750px file
  it would replace. `container-rubber-seal.jpg` and `-seal-3.jpg` carry a
  green cross-section graphic drawn over the photograph.

So these two stay as they are, knowingly. They are first in the queue when the
client shoots a replacement set — see item 9 in [`docs/TODO.md`](TODO.md).
Nothing here was sharpened or retouched: the files are the client's own, and
doctoring product photography to hide a resolution problem would only move the
problem to whoever opens the image at full size.

## Why the catalogue is on a light ground

Worth knowing before anyone commissions a replacement set, because it is a
constraint on the photography as much as on the design.

Almost every photograph here is **black EPDM on a light sweep**. On the
charcoal page the site started with, that combination fails twice over: the
profiles merge into their own background and stop reading as objects, and the
sweep behind them reads as a hole cut in the page rather than as a studio
backdrop. Shrinking the images or adding a border does not fix either problem.

So the catalogue blocks run on a light ramp — `data-theme="paper"`, documented
in the README — while the narrative sections stay charcoal. The products sit
on near-white, which is the ground they were lit for.

Two consequences for new photography:

- **Keep shooting on a light sweep.** Matching the old library is now also
  matching the page. A dark-background set would need the catalogue flipped
  back, and would hit the same legibility problem from the other side.
- **A consistent sweep tone matters more than it did.** Tiles sit side by side
  on near-white, so a warm white next to a cool grey next to a wooden desk is
  visible in a way it was not against charcoal. One session, one backdrop.

## What the client should supply

In the order it would improve the site most.

1. **A vector logo** — SVG or EPS. The real mark is now in the header and
   footer, but as a 120px bitmap. A vector would also let it take the site's
   own colours. **Note the brand blue and the orange accent are not natural
   companions** — see item 8 in [`docs/TODO.md`](TODO.md).
2. **Cut-section shots** — a profile sliced square-on so the cross-section is
   visible, ideally beside a steel rule. The most persuasive image type
   available to an extrusion company, and the site has none.
3. **One lead photograph per family, 9 total**, landscape, minimum
   **1600 × 1200**, on a plain mid-grey or white sweep with side lighting so
   the section geometry reads.
4. **A consistent product set**, minimum **1200 × 900**, shot in one session
   on a single light sweep. Coverage is complete but inherited and visually
   inconsistent, and the catalogue now sits on near-white where that shows.
5. **Plant and process photography** for About and Capabilities: the extrusion
   line running, the microwave curing tunnel, corner moulding, inspection
   against a drawing. Six to eight frames.
6. **Approved die drawings**, optional — they would replace the ten generic
   cross-sections with the company's own catalogue.

Ask for **originals, not web exports**. `next/image` wants the largest file
available and produces the small ones itself.

## Adding or replacing an image

1. Put the file in `public/images/` or `public/images/products/`.
2. Reference it in [`content/products.ts`](../content/products.ts) — as a
   category `image`, an item `image`, or an entry in that category's
   `gallery`. No component changes.
3. Sizes, formats and lazy loading are handled by `next/image`.

Do **not** change the fixed aspect boxes to match a supplied photograph. They
are what keeps CLS at 0; `object-contain` and `object-cover` handle the fit.

## Verifying

Every referenced path resolves, and nothing blocked crept back in:

```bash
node -e "const fs=require('fs');const s=fs.readFileSync('content/products.ts','utf8');\
const p=[...new Set([...s.matchAll(/\"(\/images\/[^\"]+)\"/g)].map(m=>m[1]))];\
const bad=['curtain-wall-gaskets-2','epdm-window-profiles-for-railway','cat-railway-window-profiles',\
'cat-rubber-profiles','epdm-rubber-profiles.jpg','epdm-rubber-for-solar-panel.jpg',\
'rubber-profiles-for-automobile-industry-2'];\
p.filter(x=>!fs.existsSync('public'+x)).forEach(x=>console.log('MISSING',x));\
p.filter(x=>bad.some(b=>x.includes(b))).forEach(x=>console.log('BLOCKED',x));\
console.log(p.length+' referenced')"
```

Silence apart from the count means the set is clean.
