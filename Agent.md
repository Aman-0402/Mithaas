# Agent.md: Mithaas

Sample bakery website, one of the portfolio demos. React 19, TypeScript, Vite 8, three.js (no framework), lucide-react, plain CSS in `src/index.css`. No Tailwind. Chocolate theme: dark cocoa, caramel, white chocolate, dripping-chocolate edges.

## Rules

- **Commit and push to `origin/main` after every change**, without waiting to be asked.
- **No co-author.** No `Co-Authored-By` line or any other co-author or tool attribution in commits.
- Add an entry to "Progress" below with every change, and keep "Still to do" current.
- Keep `noindex`. No real business's name, prices or photos, no invented reviews or ratings. No online payment.
- This repository is public: no lead data, no secrets.
- Respect `prefers-reduced-motion`. Keep the page free of sideways scroll from 320px to 2560px.
- Content width is 1450px (`.wrap` in `src/index.css`), chosen by the owner. Phones matter most: check every change at 390px.
- The footer ends with the domain line: "On a real site you buy your own domain, in your own name and with your own ID, for the years you choose. The domain, its renewals and any legal matter about it are yours, not ours." (same meaning as `DOMAIN_NOTE` in the freelancer repo's `src/content/packages.ts`; owner's words, 2026-12-31). Keep it in the footer of every page and in any new demo built from this one.

## Commands

`npm run dev` (:5193), `npm test`, `npm run check`, `npm run build`. A push to `main` deploys through `.github/workflows/pages.yml`.

## Map

| File | What |
|---|---|
| `src/site.ts` | All content: place, flavours, icing, toppings, prices, menu items (ingredients, allergens, pairings), bake timings, ready designs |
| `src/dishes.ts` | Menu list: the eight ready cakes (made from `IDEAS`) plus `MENU`; search by name or ingredient |
| `src/logic.js` | Price, earliest date, oven status, address parsing, WhatsApp messages (tests in `test/`) |
| `src/cake/build.ts` | The cake from code: tiers, drip, swirls, toppings, candles, name plaque, stand |
| `src/cake/view.ts` | Renderer, build-up, drag to turn, slice; draws only while something moves |
| `src/cake/stills.ts` | Dev only: draws the ready designs for `public/photos/cake-*.webp` |
| `src/CakeStage.tsx` | Picture or live 3D |
| `src/Header.tsx` | Top bar; below 900px the pages sit in a panel behind one button |
| `src/Home.tsx`, `Designer.tsx`, `Menu.tsx`, `Pages.tsx` | Home; cake designer; menu (search, kind chips, eggless filter, dialog per dish) and basket; gallery, about, contact |
| `src/cake/film.ts` | Dev only: the opening film (layers land, icing swept on, chocolate poured, candles lit), saved frame by frame into `public/intro.mp4` |
| `src/Intro.tsx` | Plays the film once per visit; a drawn cake if it cannot play; `?intro` replays it |

Each page is its own HTML file (`data-page` picks what to show). Phones see rendered pictures and load three.js only after a change, "Cut a slice" or "Turn it in 3D". After changing how a cake looks or a ready design, re-draw the pictures.

To remake the film: in the dev server call `const f = await mountFilm(720, 2)` from `src/cake/film.ts`, save `f.frame(i / 30)` for each frame up to `LENGTH`, then encode with ffmpeg as H.264 (`-crf 26 -x264-params aq-mode=3:aq-strength=1.2 -pix_fmt yuv420p -movflags +faststart -an`, BT.709). Its last frame should match the cake on the home page.

## Progress

- 2026-12-22: `recover.ts` (a build plugin) adds `recover.js` to every page: if a script or stylesheet of the site 404s after a deploy (old cached HTML), the page reloads once by itself instead of staying blank.
- 2026-12-22: menu redesigned in the chocolate theme: 30 items (8 ready cakes, breads, pastries, eclair, cheesecake, cookies, savouries, two drinks), search by dish or ingredient (`?q=`), kind chips, eggless filter, and a dialog per dish (`?d=`) with ingredients, allergens, a photo or 3D picture and "goes well with". Five new CC0 photos.
- 2026-12-22: new opening: a film of the cake being made in 3D (replaces the flat drawing, which now only stands in).
- 2026-12-21: beads and piped swirls drawn in batches, for fewer draw calls.
- 2026-12-21: first version: home, cake designer, menu, gallery, about, contact; 3D cake with slice.

## Still to do

- A real bakery's name, phone, address, FSSAI licence number, prices and its own photos before use.

## Copyright header

Every source file starts with the copyright notice from LICENSE (`/*! ... */` in ts, tsx, js, mjs and css; an HTML comment in html). Put the same notice at the top of every new file and never remove it. Keep `LICENSE`, the README section and the package.json author and license fields.
