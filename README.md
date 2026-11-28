# HANGAR — The Clothing Rail Shop

An **original rebuild** from the SmartDuke Technologies Facebook reel
"A Shopify rail" (reel 5 in the SmartDuke catalog, 29k views):
Hangar for Shopify — studio.smartduke.com/templates/hangar-shopify.
Source: the reel frames as watched in the Facebook reel viewer
(a clothing rail of hoodies/jackets browsed like a real shop, with
fly-to-cart). No source code, assets, or branding from SmartDuke or
Shopify were copied — all code, copy, and visuals here are original.

## What it is

Industrial-minimal demo store (concrete/charcoal + amber accent):
a horizontal clothing rail with 9 garments (hoodies and jackets,
$85–$240, demo prices) hanging on SVG hangers, browsable by
horizontal scroll / drag, with a product grid below.

## Key interactions (all working)

- **The rail** — horizontal scroll + drag, arrow buttons, filter chips
  (All / Hoodies / Jackets) and a live search box.
- **Fly-to-cart** — pressing "Add to cart" launches an animated clone
  of the garment from the button to the header cart icon (FLIP-style,
  via `getBoundingClientRect`), then the cart badge increments and pops.
- **Detail panel** — click any garment: size selector (S/M/L/XL, some
  sizes sold out and disabled) and colour selector that recolors the
  SVG garment live; fabric / fit / care details.
- **Cart drawer** — quantities, remove, clear, subtotal, shipping
  (free over $150, otherwise $9), validated demo checkout (name /
  email / address / city) with a demo order number and confirmation.
  No payment is taken. Cart persists in `localStorage`.
- **Bilingual EN/AR** — full RTL for Arabic, language preference saved
  to `localStorage`, 114 locale keys with exact EN/AR parity.
- **Newsletter** — email validation with success / error states.
- All visuals are CSS/SVG only — no external photos.

## Run

```sh
npm install
npm run build   # tsc + vite build
npm run dev     # local preview
```

## Caveat

Frame-by-frame source: the reel was watched in the reel viewer, so
the layout, garment names, colours and prices are interpretations of
what the video shows, not a pixel copy of the paid Hangar template.
