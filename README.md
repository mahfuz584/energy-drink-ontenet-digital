# Nitro Energy Drink

Landing page built from the "3D Animation Energy Drink Website" Figma file.
One can travels through the page as you scroll: it lies across the wordmark in
the hero, grows over the photo in the story section, tilts into the gallery and
stands up in the middle of the flavour line-up.

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS v4
- GSAP + ScrollTrigger

## Getting started

```bash
pnpm install
pnpm dev
```

Other scripts: `pnpm typecheck`, `pnpm lint`, `pnpm build`.

## Notes

- The can is not a 3D model. It is the can photo with the label artwork masked
  onto it in CSS (`.can` in `globals.css`); moving the label sideways makes it
  look like it is turning.
- `TravellingCan` tweens between the empty `[data-can-slot]` boxes in each
  section, so its path follows the layout at every breakpoint. To change where
  it lands, move or resize the slot.
- The Figma file only has the green label. The other flavours are the same
  artwork with a hue and saturation shift, set per flavour in `src/lib/site.ts`.
- Layout: single row line-up from 768px, featured can plus a two-column grid
  below that, full-screen menu under 1024px.
- Header links scroll with GSAP (`AnchorScroll`) and each one has its own
  section: Home, About, Gallery, Shop, Contact.
- Dark is the default theme. The header toggle switches to light and the
  choice is kept in `localStorage`; colours come from CSS variables in
  `globals.css`.
- Animations are skipped when `prefers-reduced-motion` is set.
# energy-drink-ontenet-digital
