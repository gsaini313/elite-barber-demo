# Elite Barber · demo website

A premium, fully static demo site for **Elite Barber**, 646 Upper James St, Hamilton, ON.

Built with React, Vite, Framer Motion and Lenis smooth scrolling. Deployed to GitHub Pages by GitHub Actions on every push to `main`.

## Editing content

Everything business-specific lives in [`src/data/site.js`](src/data/site.js):

- `BOOKING_URL`: the Setmore booking page every "Book" button opens (modal + inline embed)
- `serviceGroups`: services, durations and prices
- `hours`: weekly hours (drives the live "Open now" badge, Toronto time)
- `team`, `reviews`, `marquee`
- `images` / `gallery`: Unsplash photo ids. Swap in any id or a full image URL.

## Local development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
```

## Deploy

Settings → Pages → Source: **GitHub Actions**. The workflow in `.github/workflows/deploy.yml` builds and publishes `dist/`. The Vite `base` is relative (`./`), so the site works on `https://<user>.github.io/<repo>/` or a custom domain without changes.

## Notes

- Motion respects `prefers-reduced-motion` (no smooth scroll, intro, parallax or auto-advancing carousel).
- Photography from Unsplash (free licence). Booking powered by Setmore.
