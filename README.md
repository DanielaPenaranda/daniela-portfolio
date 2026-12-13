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

- `src/layouts/Base.astro`: one layout for every page. Language, title, description, canonical URL, the card shown when a page is shared (Open Graph), favicons and structured data (schema.org Person).
- `src/pages/`: one file per page. Title and description of each page are set here.
- `src/fragments/`: page content, ported from the design canvas.
- `src/styles/pages/`: page styles. All case studies share `case.css`.
- `src/scripts/case-index.js`: "On this page" in case studies (current section, focus after a jump).
- `public/`: favicons, Open Graph image, robots.txt.
- `vercel.json`: long cache for hashed assets, basic security headers.

## Budget and checks

- Each page weighs 11 to 15 KB compressed (HTML + CSS + JS), before images.
- Automated WCAG 2.2 AA checks (axe-core) at 1440px and 390px: no violations on any page.
- Still to do by hand before launch: VoiceOver and NVDA, zoom at 200% and 400%, real images with alt text.

## Next steps

- Turn the fragments into Astro components from the design system (SiteHeader, Button, CaseCard, Timeline…), so the CSS becomes one shared file.
- One Open Graph image per case study.
- Spanish and French versions with `hreflang`.
