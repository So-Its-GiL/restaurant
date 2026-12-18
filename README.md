# año — Restaurant & Bar Consulting (Next.js)

Next.js 16 + React 19 version of the old PHP site. Static export, so hosting is free.

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # writes the finished site to /out
npm start        # preview /out locally
```

## Deploy (free)
- **Vercel**: import the folder or repo, no settings needed.
- **Netlify / Cloudflare Pages**: build command `npm run build`, output folder `out`.
- Optional: set `NEXT_PUBLIC_SITE_URL` to the real domain (used for social share previews).

## Where to edit
| What | File |
|---|---|
| Email, phone, address, socials, Formspree form | `lib/site.ts` |
| Services text and bullet lists | `lib/services.ts` |
| Portfolio projects | `lib/portfolio.ts` |
| Colors, fonts, all styles | `app/globals.css` |
| Pages | `app/page.tsx`, `app/about`, `app/services`, `app/portfolio`, `app/contact` |
| Header / menu, footer | `components/Header.tsx`, `components/Footer.tsx` |

## v2.1 redesign (based on ano-concepts.com)
- Home: hero slideshow, gold portfolio ticker, press logos, Our Story carousel, Our Mission (6 services), Services band.
- Parallax backgrounds via `components/ParallaxBg.tsx` (works on iPhone, respects reduce-motion).
- Section colors alternate (gold / cream / green) so no two touching sections share a color.
- Photos, press logos and the green texture from the live site are in `public/img/live/`.

## Images
- The original `pic/` folder (logo PNGs, backgrounds, founder photo, service photos) was not in the upload.
  The logo is now drawn as text in the brand fonts (Woodland + Sinclaire), and the page photos are crops
  from the portfolio collages in `public/img/crops/`.
- Founder photo: put it at `public/img/founder.jpg`, then set `founderPhoto: "/img/founder.jpg"` in `lib/site.ts`.
- To swap any photo, replace the file with the same name in `public/img/...`.
- The portfolio collages were 8–24 MB PNGs each; they are now WebP (about 6 MB for the whole site).

## What changed from the PHP version
- 5 header PHP files + an iframe for social icons → one `Header` component (slide-in menu, sticky bar on scroll, Esc to close).
- AOS library → built-in scroll reveal (no extra download; respects "reduce motion").
- Font Awesome CDN → inline SVG icons.
- Portfolio tabs/slider JS → React component; each project has its own link (e.g. `/portfolio/#kata`),
  prev/next buttons and click-to-enlarge gallery.
- Contact forms still use the same Formspree endpoint but send without leaving the page.
- Fixed typos from the old site: "Makkati" → Makati, "Abu Dhhabi" → Abu Dhabi, "TBBA" → TBA.
