# WAE F&B — Brand websites (Phase 1)

Next.js 16 (App Router) + TypeScript. One codebase, brand theming through design tokens.

## Run

```bash
npm install
npm run dev        # http://localhost:3000/pretaboire
npm run build && npm start
```

## What is built

| Route          | Page                                                        |
| -------------- | ----------------------------------------------------------- |
| `/`            | WAE F&B parent hub linking the three brand zones            |
| `/pretaboire`  | Prêt à Boire home — hero from the Figma prototype + sections |

Home sections, all from the Figma frame "Pret a boire" (1280 × 6134): Hero · Promise line ·
Hospitality is a craft · Choose the Scale (Petite / Petite L / Grande) · Sectors served (client logo
carousel) · Excellence is demonstrated daily (video) · Tell us how your people gather · Footer.
Desktop sizes are Figma px × `--fx` (viewport / 1280), so the page scales like the design.

## Structure

```
src/
  app/
    globals.css            design tokens (:root) + per-brand overrides ([data-brand="pretaboire"])
    layout.tsx             fonts from the Figma file: Fraunces, Merriweather, Manrope
    page.tsx               parent hub
    pretaboire/page.tsx    brand home, assembled from sections
  components/
    ui/                    shared, brand-agnostic (ArrowLink, RevealObserver)
    pretaboire/            SiteHeader (menu overlay + brand switcher), Hero, Sections,
                           LogoCarousel, SiteFooter
  content/pretaboire.ts    all copy/images, shaped like CMS output (swap for a CMS fetch later)
public/pretaboire/         optimised WebP assets exported from the Figma prototype
```

## Adding a brand

1. Add a `[data-brand="lorientalis"]` token block in `globals.css`.
2. Add `src/content/lorientalis.ts` and `src/app/lorientalis/page.tsx`.
3. Reuse `ui/` components; brand-specific pieces go in `components/lorientalis/`.

## Motion and accessibility

- Parallax writes one CSS variable (`--p`) on scroll; CSS animates transform/opacity only.
- Scroll reveals only hide content once JS is running, so nothing is lost if scripts fail.
- `prefers-reduced-motion`: parallax off, static steam image, transitions near-instant.
- Skip link, keyboard-trapped menu dialog with Escape to close, visible focus rings.
- The steam animation (~800 KB) loads after the page `load` event so it never delays LCP.

## Not done yet (from the PRD)

- Inner pages linked from the menu (Our story, Petite, Petite L, Grande, Find your format, Support...) — they 404 for now.
- LORIENTALIS / BREWMATIC zones, CMS integration, enquiry forms (F6/F7), cookie consent (F12).
- Client logos are still the "Client logo" placeholders from the design.
- The Figma file has no mobile frame for Prêt à Boire; below 900px the sections stack.
