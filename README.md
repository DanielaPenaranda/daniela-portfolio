# Daniela Peñaranda · Portfolio

Static site built with Astro. No trackers, no third-party fonts or scripts.

## Run it

```bash
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # static files in dist/
```

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, "Add New Project", import the repository. Vercel detects Astro, nothing to configure.
3. Every push to `main` updates the site. Every other branch or pull request gets its own preview URL.
4. If the final address is not `danielapenaranda.vercel.app`, change `site` in `astro.config.mjs` and the sitemap line in `public/robots.txt`.

## Structure

- `src/layouts/Base.astro`: the document. Language, title, description, canonical URL, the card shown when a page is shared (Open Graph), favicons and structured data (schema.org Person).
- `src/layouts/Page.astro`: every page. Skip link, header, main, contact band, footer.
- `src/components/`: SiteHeader (current page, case sub-bar), ContactBand, SiteFooter, Logo, Icon.
- `src/components/content/`: CaseCard, WorkRow, QuoteCard, Timeline, MediaRows.
- `src/data/`: content as data, edited without touching markup.
  - `site.ts`: email, LinkedIn, résumé and availability.
  - `work.ts`: featured work on the home page (cards and rows).
  - `testimonials.ts`: testimonials on the home page.
  - `path.ts`: My path on the About page.
  - `speaking.ts`: talks and podcasts. Add a `url` and the title becomes a link.
- `src/styles/global.css`: one stylesheet for the whole site, cached once.
- `src/fragments/`: main content of each page, ported from the design canvas. Case study bodies stay as HTML for now.
- `src/scripts/case-index.js`: "On this page" in case studies (current section, focus after a jump).
- `public/`: favicons, Open Graph image, robots.txt.

## Budget and checks

- Each page weighs 4 to 8 KB of HTML plus one shared 7.6 KB stylesheet (compressed), before images.
- Automated WCAG 2.2 AA checks (axe-core) at 1440px and 390px: no violations on any page.
- Still to do by hand before launch: VoiceOver and NVDA, zoom at 200% and 400%, real images with alt text.

## Next steps

- Turn the fragments into Astro components from the design system (SiteHeader, Button, CaseCard, Timeline…), so the CSS becomes one shared file.
- One Open Graph image per case study.
- Spanish and French versions with `hreflang`.
