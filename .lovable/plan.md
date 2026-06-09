# Pixel Play — Build Plan

Implementing the selected "Hand-pressed atelier" direction with warm terracotta + cream palette, Playfair Display + Inter typography, organic paper grain textures, and deckle-edge image masks.

## Design tokens (src/styles.css)
- Warm oklch palette: cream background (#FDFCFB), espresso foreground (#2D2926), terracotta primary (#C1674E), sandstone accent (#EAE3D9). Dark mode variants.
- Fonts: Playfair Display (display, italic), Inter (body), JetBrains Mono (eyebrow labels) loaded via `<link>` in `__root.tsx`.
- Custom `@utility grain` — SVG fractal-noise overlay for paper texture.
- Custom `@utility deckle` — SVG mask creating torn deckle-edge borders on images.
- Keyframes: `fade-up`, `fade-in`, `scale-in`.

## Shared components (src/components/)
- `SiteNav.tsx` — sticky blurred nav, mobile hamburger menu, dark-mode toggle (Sun/Moon), persists in localStorage, active link styling.
- `SiteFooter.tsx` — dark footer with newsletter form, social icons (Instagram/WhatsApp/Mail), 3-column link grid.
- `SiteLayout.tsx` — wraps Nav + main + Footer.

## Routes
1. `src/routes/index.tsx` — Home
   - Hero (headline, eyebrow, dual CTA, layered framed photo + paper texture inset, both with deckle edges and rotation)
   - Why Us (4-icon grid on grain background)
   - Featured Gifts (3-card grid, hover lift + scale, deckle masks, price tags)
   - Crafting Path / Order Process (4 steps: Choose Design → Customize → Confirm → Delivery)
   - Customer Reviews (3 testimonial cards with 5-star)
   - Instagram preview (6-tile grid linking out)
   - Contact CTA banner (terracotta with grain overlay)
2. `src/routes/products.tsx` — 6-category grid (Photo Frames, Customized Gifts, Couple Gifts, Birthday, Anniversary, Home Decor) with deckle images, staggered fade-up.
3. `src/routes/gallery.tsx` — CSS-columns masonry, hover overlay, click-to-open lightbox (fixed backdrop, scale-in, close button, ESC via backdrop click).
4. `src/routes/about.tsx` — Story hero, Mission + Process two-col on grain background, 4-person team grid with deckle portraits.
5. `src/routes/contact.tsx` — Contact form (zod validation: name/email/message), WhatsApp + Instagram + Studio address cards, location image, FAQ accordion (`<details>`).

## Assets
- `src/assets/hero-frame.jpg` (generated) — oak frame on warm wall, used in hero.
- `src/assets/texture-paper.jpg` (generated) — deckle paper close-up, used as hero inset.
- Other product/gallery/team images use Unsplash URLs (warm aesthetic, lazy-loaded).

## Head meta / SEO
- Each route defines its own `head()` with title, description, og:* and canonical (canonicals on leaves only, none on root).
- Root meta stays generic; per-route titles like "Pixel Play — Turn Your Memories Into Beautiful Art", "Shop — Pixel Play", etc.

## Mobile-first details
- All grids collapse to 1–2 columns on mobile.
- Hamburger menu with full-width slide-down.
- Sticky CTA visible on every page via nav.
- Sticky bar uses `backdrop-blur-md` for premium feel.

## Dependencies
No new packages needed — `lucide-react` and `zod` are already in the template. Tailwind v4 utilities defined inline in `styles.css`.

Switch to build mode to apply.
