# Shivani Patel: website

One-page site for Shivani Patel, Art of Living faculty since 2012.

Stack: Vite + React + TypeScript + Tailwind CSS v4 + shadcn/ui.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check and build to dist/
npm run lint
```

## Where things live

| What | Where |
|---|---|
| All text, programs, links, phone, images | `src/content/site.ts` |
| Page sections | `src/components/sections/` |
| shadcn/ui components (incl. `minimalist-hero.tsx`) | `src/components/ui/` |
| Colours and fonts (theme tokens) | `src/index.css` (`:root`) |
| Security headers for the host | `public/_headers` |

### Why `src/components/ui`

`components.json` maps the shadcn `ui` alias to `@/components/ui` (i.e. `src/components/ui`). The shadcn CLI
(`npx shadcn@latest add <name>`) writes every component there, and components import each other from that path.
Keeping third-party UI pieces such as `minimalist-hero.tsx` in the same folder means imports like
`@/components/ui/minimalist-hero` work and future `shadcn add` runs don't clash with your own section components.

## Before launch

- [ ] Confirm the gallery captions (`moments` in `src/content/site.ts`) with Shivani.
- [ ] Confirm the location (`Vadodara, Gujarat`), the program one-liners and the social links.
- [ ] Add a testimonials section once there are real, named testimonials (with permission).
- [ ] Copy `public/_headers` into the host's header settings if the host does not read `_headers`.

## Deploying

Every push to the main development branch runs `.github/workflows/deploy-pages.yml`, which builds the site and
publishes `dist/` to the `gh-pages` branch. In **Settings → Pages**, set *Deploy from a branch* → `gh-pages` → `/ (root)`.
Live at https://exceptionalappstudios-ship-it.github.io/smiling-shivani-di/

## Photos

All photos are Shivani's own, in `public/images/` as WebP. The hero image (`shivani-hero.webp`) is a background-removed
cut-out made locally with [rembg](https://github.com/danielgatis/rembg) using the `birefnet-portrait` model.

## Logos

Organisation logos in `public/images/logos/` were taken from each organisation's own website. Bhavan's School,
Poddar World School, Vadodara Police and the National Academy of Indian Railways show initials badges: add a logo
file and a `logo` entry in `presence` (`src/content/site.ts`) to replace one. Do not use the State Emblem of India.

## Notes

- The contact form does not send or store anything. It opens WhatsApp with the message pre-filled.
- `lucide-react` is pinned to `0.577.0`: version 1 removed the brand icons (Instagram, Facebook, X) used in the hero.
- The gallery uses `TiltedGridHero` from 21st.dev (`src/components/ui/tilted-grid-hero.tsx`). It writes its keyframes in a
  `<style>` tag, so the Content-Security-Policy allows inline styles (`style-src 'self' 'unsafe-inline'`); scripts stay `'self'` only.
- Gallery photos carry a soft lavender tint. To add one, tint it the same way (slightly less saturation, a ~12% wash of
  `#EADCF3`, a touch brighter) so the row stays consistent.
- `MinimalistHero` and `ParallaxScrollSecond` remain in `src/components/ui` (with demos in `src/components/demo`) but are
  no longer used on the page.
