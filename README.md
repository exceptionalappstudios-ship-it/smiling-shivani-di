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

- [ ] Replace the **temporary Unsplash stock photos** (`images` and `moments` in `src/content/site.ts`) with
      Shivani's own photos in `public/images/`, and fix the gallery captions.
- [ ] Ideally a portrait of Shivani with the background removed (PNG) for the hero; it sits over the lavender circle.
- [ ] Confirm the location (`Vadodara, Gujarat`), the program one-liners and the social links.
- [ ] Add a testimonials section once there are real, named testimonials (with permission).
- [ ] Copy `public/_headers` into the host's header settings if the host does not read `_headers`.
      When the stock photos are gone, remove `https://images.unsplash.com` from the CSP.

## Notes

- The contact form does not send or store anything. It opens WhatsApp with the message pre-filled.
- `lucide-react` is pinned to `0.577.0`: version 1 removed the brand icons (Instagram, Facebook, X) used in the hero.
- `src/components/demo/minimalist-hero-demo.tsx` is the component's original demo, kept for reference only.
