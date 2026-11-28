# Atlas Supply Co. — lightweight outdoor gear

A minimal outdoor-gear store with a 70s catalogue touch: warm paper, forest, rust and mustard, a soft retro serif (Fraunces), arch-framed photos, triple stripes and lots of white space.

**Stack:** Next.js 15 (App Router, static export) · React 19 · TypeScript · Motion · Lenis

## Run it

```bash
npm install
npm run dev      # http://localhost:5175
npm run build    # static site in out/
```

## Pages

- **Home:**
  - Arch hero with a rising sun
  - Category patches and the essentials
  - **The route:** a trail map that draws itself as you scroll, with a hiker walking it and a waypoint card at each stop
  - Pack teaser with a retro gauge
  - Promises, journal, reviews and newsletter
- **Shop:** `/shop/`, with 20 products, category and weight filters, and sorting
- **Product pages:** `/shop/[slug]/`, with size and colour, a trail-weight bar, and specs
- **Pack builder:** `/pack-builder/`. Tick your gear and it totals your base weight on a gauge, says whether you're ultralight, and adds the whole list to your bag.
- **Journal:** `/journal/` and `/journal/[slug]/`, four stories, each with the gear used
- **About and FAQ:** `/about/`, `/faq/`
- **Bag and checkout:** `/cart/`, `/checkout/`. The checkout is a demo: no payment is taken.

## SEO

Every page has its own title, description, canonical URL and Open Graph image. JSON-LD covers Organization, WebSite, Product (with weight), BreadcrumbList, ItemList, Blog, BlogPosting and FAQPage. There is also a sitemap, `robots.txt` and a web manifest.

> Before you deploy, change `SITE_URL` in `src/lib/site.ts`. It is currently a placeholder domain.

Photos come from Unsplash and are self-hosted in `public/images/`.
