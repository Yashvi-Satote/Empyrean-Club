# Empyrean Club

An independent, spoiler-aware fan guide to the first three books of **The Empyrean** by Rebecca Yarros: *Fourth Wing*, *Iron Flame*, and *Onyx Storm*.

The site is a static Astro build with original editorial writing, a black-and-gold visual system, practical content notes, a clear reading order, and a strict spoiler policy. It is not affiliated with the author, publisher, or any rights holder.

> **Project status:** deployed to Vercel at <https://empyrean-club-theta.vercel.app>. The contact form endpoint, contact email, custom domain, and Search Console/Bing verification values remain launch placeholders. See [Deployment](#deployment) and [Known limitations](#known-limitations).

## What is included

| Page | URL | Purpose |
| --- | --- | --- |
| Home | `/` | Brand landing page and entry point into the three book guides |
| Series pillar | `/the-empyrean-series/` | What the series is, the world, the three books, content notes, and reader fit |
| Fourth Wing | `/fourth-wing/` | Spoiler-free book summary, characters, themes, content warnings, optional spoilers |
| Iron Flame | `/iron-flame/` | Second-book guide, what changes after book one, content warnings, verdict |
| Onyx Storm | `/onyx-storm/` | Third-book guide, release details, content warnings, optional spoilers |
| Reading order | `/empyrean-series-reading-order/` | Publication order, why order matters, and common questions |
| About | `/about/` | Author, editorial policy, spoiler policy, and disclosure |
| Contact | `/contact/` | Accessible correction/question form and direct email placeholder |
| Privacy policy | `/privacy-policy/` | Plain-language privacy template for a static fan site |
| 404 | `/404.html` | No-index error page with useful recovery links |

## Tech stack

- **Astro 7** with static output and directory-format routes (`trailingSlash: 'always'`).
- **Tailwind CSS 3** for the design system, plus a small amount of hand-written CSS for article typography, spoiler boxes, tables, and focus states.
- **MDX content collections** with a typed frontmatter schema. Content lives in `src/content/pages/`.
- **`@astrojs/sitemap`** for `sitemap-index.xml` / `sitemap-0.xml`.
- **Self-hosted fonts**: Inter Variable and Cinzel, copied to `public/fonts/` and loaded with `font-display: optional` to avoid font-swap layout shifts.
- **No client framework and no hydration.** Mobile navigation and spoiler sections use native `<details>` / `<summary>`.
- **TypeScript** with Astro's strict config.

## Quick start

Requires **Node.js 22.23.4 or newer** (the project was built and audited on Node 24.19.0).

```bash
npm install
npm run dev
```

Open <http://localhost:4321>.

```bash
npm run build     # astro check && astro build
npm run preview   # serve the production build locally
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Type-check, validate content, and build to `dist/` |
| `npm run build:fast` | Build without the `astro check` step |
| `npm run preview` | Preview the production build |
| `npm run check` | Run `astro check` only |
| `npm run links` | Crawl `http://localhost:4321` and check internal links, fragments, and external sources |
| `npm run audit:a11y` | Run axe-core against all ten pages through headless Chrome |
| `npm run audit:content` | Validate word counts, metadata lengths, keyword counts and placement, FAQ size, and unique link counts (exits non-zero on failure) |
| `npm run audit:html` | Validate built HTML: titles, descriptions, canonicals, H1 count, schema, broken internal targets |
| `npm run assets` | Regenerate favicon, app icons, OG images, and the hero illustration |
| `npm run format` | Format with Prettier |

The audit scripts write to `reports/`, which is intentionally ignored by Git. Start `npm run preview` before running `links`, `audit:a11y`, or Lighthouse.

## Project structure

```text
.
├── astro.config.mjs
├── netlify.toml
├── package.json
├── public/
│   ├── fonts/                  # self-hosted Inter and Cinzel woff2 files
│   ├── og/                     # per-page Open Graph images
│   ├── favicon.svg
│   ├── apple-touch-icon.png
│   ├── og-default.webp
│   └── site.webmanifest
├── scripts/
│   ├── generate-assets.mjs
│   ├── audit-content.mjs
│   ├── audit-html.mjs
│   ├── audit-axe.mjs
│   └── screenshots.mjs
├── src/
│   ├── assets/                 # original hero illustration
│   ├── components/             # SEO, Schema, Header, Footer, FAQ, TOC, spoiler box, cards
│   ├── content/
│   │   └── pages/              # MDX for the five editorial pages
│   ├── content.config.ts       # content collection loader and typed schema
│   ├── data/site.ts            # site identity, books, nav, related links
│   ├── layouts/                # BaseLayout, ArticleLayout, PageLayout
│   ├── pages/                  # route wrappers, trust pages, 404, robots.txt
│   └── styles/global.css       # design tokens, typography, components
├── docs/
│   ├── keyword-research.md
│   ├── seo-checklist-log.md
│   └── seo-report.md
└── reports/                    # local audit output (ignored)
```

## Content model

Each editorial page is an MDX file in `src/content/pages/` and uses this frontmatter:

| Field | Type | Notes |
| --- | --- | --- |
| `title` | string | `<title>` and social title; maximum 70 characters |
| `h1` | string | On-page H1; maximum 85 characters |
| `description` | string | Meta description; 120–170 characters |
| `slug` | string | URL slug; must match the filename and route |
| `primaryKeyword` | string | One page, one primary intent |
| `secondaryKeywords` | string[] | Two to three supporting terms |
| `publishDate` / `updatedDate` | date | ISO dates; shown on the page and in `Article` schema |
| `faq` | array | At least three question/answer pairs; rendered visibly and as `FAQPage` |
| `ogImage` | string | Path to a 1200×630 image in `public/og/` |
| `schemaType` | `Article` or `Book` | Book pages receive `Book` schema; pillar/reading order receive `Article` |
| `bookNumber` | number? | 1–3 for book pages |
| `releaseDate` | string? | Human-readable release date |
| `excerpt` | string | Hero deck and card copy; 60–240 characters |
| `breadcrumbLabel` | string | Visible breadcrumb label |

The content layer uses a `glob` loader in `src/content.config.ts`; the entry id is derived from the filename. `slug` remains in frontmatter for editorial clarity and is checked against the filename by `scripts/audit-content.mjs`.

### Adding or editing a page

1. Add or edit the `.mdx` file in `src/content/pages/`.
2. Keep `title`, `h1`, `description`, `primaryKeyword`, `secondaryKeywords`, `faq`, and `ogImage` aligned with the page's intent.
3. Add a thin route wrapper in `src/pages/` if the page is new, and register related links in `src/data/site.ts`.
4. Run `npm run build` and `npm run audit:content`.
5. Add the URL to the sitemap automatically through the static route (no manual sitemap edit needed).

## SEO implementation

- **Canonicals:** `SEO.astro` builds a canonical URL from `Astro.site` and the current pathname.
- **Titles and descriptions:** enforced by the content schema and checked against rendered HTML by `scripts/audit-html.mjs`.
- **Headings:** exactly one H1 per page; content pages include the primary keyword in the first 100 words and in an H2.
- **Structured data:** `Schema.astro` emits a single `@graph` with `WebSite`, `Organization`, and `BreadcrumbList` on every page. Page-level schemas add `Article`, `Book`, `FAQPage`, `AboutPage`, `ContactPage`, or `WebPage` as appropriate.
- **Sitemap and robots:** `@astrojs/sitemap` excludes 404; `src/pages/robots.txt.ts` generates the robots file from the configured site origin.
- **Internal linking:** every editorial page has 3–5 unique internal links, with breadcrumbs, related guides, book navigation, and a reading-order path.
- **External sources:** release dates and content notes link to the official Rebecca Yarros pages and Entangled Publishing. All checked sources returned HTTP 200 during the audit.
- **Open Graph and Twitter:** per-page OG images, alt text, and large-image cards.
- **Trailing slashes:** `trailingSlash: 'always'` keeps canonicals, internal links, and the sitemap consistent.
- **Noindex:** only the 404 page is noindex.

### Keyword map

| URL | Primary keyword | Intent |
| --- | --- | --- |
| `/` | Empyrean Club / series entry | Brand and navigational |
| `/the-empyrean-series/` | the empyrean series | Informational pillar |
| `/fourth-wing/` | fourth wing book summary | Informational / commercial investigation |
| `/iron-flame/` | iron flame book summary | Informational / commercial investigation |
| `/onyx-storm/` | onyx storm book summary | Informational / commercial investigation |
| `/empyrean-series-reading-order/` | empyrean series reading order | Transactional-adjacent / how-to |
| `/about/` | about Empyrean Club | Navigational / trust |
| `/contact/` | contact Empyrean Club | Navigational / trust |
| `/privacy-policy/` | Empyrean Club privacy policy | Trust |

The full rationale, search evidence, and cannibalization notes are in [`docs/keyword-research.md`](docs/keyword-research.md).

## Accessibility

- Semantic landmarks, one H1, logical heading order, and visible breadcrumbs.
- Skip link to `#main-content`.
- Keyboard-visible focus styles with a gold outline.
- Native `<details>` for the mobile menu and spoiler sections, so they work without JavaScript.
- Form labels, help text, required states, and a consent checkbox with an associated privacy link.
- Decorative SVGs are hidden from assistive technology; the hero image has descriptive alt text.
- `prefers-reduced-motion` handling for the only decorative animation.
- axe-core: **0 violations across 10 pages**.
- Lighthouse accessibility: **100** on every audited page (mobile and desktop).

## Performance

The site ships no client-side framework JavaScript. Fonts are self-hosted and preloaded, with `font-display: optional` to keep cumulative layout shift at zero. The hero image is served through Astro's image pipeline with responsive widths. Mobile Lighthouse performance ranged from **86 to 98** on the local audited pages; desktop home scored **100**. All pages scored **100** for accessibility, best practices, and SEO. A live mobile run against the Vercel home page scored **99** performance with LCP 1.9 s, CLS 0, and TBT 65 ms. Full results are in [`docs/seo-report.md`](docs/seo-report.md).

## Deployment

### Vercel

**Live production site:** <https://empyrean-club-theta.vercel.app>
**Vercel project:** `empyrean-club` (scope `yashvisatote4-6030`)

The deployment uses an explicit Astro preset:

- Framework: Astro
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`
- Node `>=22.23.4` (declared in `package.json`)
- `astro.config.mjs` resolves the canonical origin in this order: `SITE_URL`, `VERCEL_PROJECT_PRODUCTION_URL`, then the local placeholder `https://empyreanclub.com`
- On Vercel, canonicals, Open Graph URLs, `robots.txt`, and the sitemap automatically use the project’s production domain
- Set `SITE_URL` only when using a custom domain or a different host
- `vercel.json` adds security headers and immutable caching for `/_astro/*` and `/fonts/*`
- `.vercelignore` keeps local audit output and build artifacts out of the upload

Deploy from the CLI with `npx vercel --prod`. The first production deployment was created from the CLI. To deploy automatically on every push, connect the GitHub repository in the Vercel dashboard; the CLI `vercel git connect` command requires the Vercel GitHub integration to be installed on the account first. Add the verification variables under **Project Settings → Environment Variables**.

### Netlify

The checked-in `netlify.toml` is an alternative deployment path:

- Build command: `npm run build`
- Publish directory: `dist`
- Node 22 build environment
- Long-lived immutable caching for `/_astro/*` and `/fonts/*`
- Security headers and a `www` → apex redirect

### Before launch

1. **Set the production origin.** This deployment already uses `VERCEL_PROJECT_PRODUCTION_URL`, so canonicals, `robots.txt`, and the sitemap point to `https://empyrean-club-theta.vercel.app`. Set `SITE_URL` when a custom domain is ready; the local fallback remains the placeholder `https://empyreanclub.com`.
2. **Replace the contact endpoint.** In `src/pages/contact.astro`, replace `https://formspree.io/f/your-form-id` with the live Formspree form URL.
3. **Replace the contact email.** Update `SITE.email` in `src/data/site.ts` and the placeholder wording on the contact and privacy pages.
4. **Add verification codes.** Set `PUBLIC_GOOGLE_SITE_VERIFICATION` and `PUBLIC_BING_SITE_VERIFICATION` in the host's environment settings. The tags are emitted only when the values exist. See `.env.example`.
5. **Submit the sitemap.** Add `https://<your-domain>/sitemap-index.xml` in Google Search Console and Bing Webmaster Tools after the first deploy.
6. **Verify redirects and canonicals.** Confirm `www` redirects to the canonical host and that every page returns the expected trailing-slash URL.
7. **Run the post-deploy checks.** Re-run `npm run links` against the live host and spot-check the contact form and 404 page.

## Audit summary

| Check | Result |
| --- | --- |
| `npm run build` | 10 pages built; `astro check` 0 errors, 0 warnings, 0 hints |
| Content audit | All five editorial pages within word ranges; 3 secondary keywords each; titles 41–52 visible chars; descriptions 150–157 chars; 5 FAQ items per editorial page; unique link counts in range |
| Link checker | 27 links scanned; 0 broken; internal fragments valid; external sources return 200 |
| axe-core | 0 violations across 10 pages |
| Lighthouse mobile | Performance 86–98; Accessibility 100; Best Practices 100; SEO 100 |
| Lighthouse desktop | Performance 100; Accessibility 100; Best Practices 100; SEO 100 |
| Layout checks | No horizontal overflow at 360 px on all nine indexable pages |
| Post-deploy smoke test | Home, book, contact, robots, sitemap, and 404 return expected statuses; all 9 sitemap URLs have matching canonicals and one H1; security and cache headers present |
| Live Lighthouse mobile (home) | Performance 99; Accessibility 100; Best Practices 100; SEO 100; LCP 1.9 s; CLS 0; TBT 65 ms |
| Dependency audit | 2 moderate dev-only advisories in `linkinator`'s glob/minimatch chain; no runtime dependency exposure |

## Known limitations

- **Search volumes are not verified.** The keyword research uses Google autocomplete and observed SERP evidence, not a paid volume tool. Treat the priority order as directional, not as measured demand.
- **A custom domain is not configured.** The live site uses the Vercel production host `https://empyrean-club-theta.vercel.app`, and canonicals, OG URLs, robots, and the sitemap follow that host. Set `SITE_URL` or attach a custom domain before submitting the site as a branded property.
- **The contact form is a template.** The Formspree ID and contact email are placeholders; the form will not deliver until they are replaced.
- **Search Console and Bing verification are not configured.** The meta tags are environment-driven and intentionally omitted from the local build.
- **Live performance is verified on the home page only.** The live mobile Lighthouse run scored 99, but the other eight pages and the full link checker still need a live re-run. The other Lighthouse and link-checker results above come from the local production preview.
- **Scope is intentionally limited to the first three books.** Later releases, fan theories, merchandise, and speculative future-book news are out of scope. The official author page is the source of truth for publication updates.
- **Two moderate npm advisories remain in a dev-only link-checking dependency.** They are not part of the deployed static output.

## Editorial policy and disclaimer

Empyrean Club is an independent, unofficial fan site and an SEO course project. It is not affiliated with Rebecca Yarros, Entangled Publishing, Red Tower Books, or any rights holder. Book titles and character names belong to their respective owners.

All summaries and commentary are original writing for this site. The project does not reproduce publisher synopses, blurbs, wiki text, or copyrighted cover art. The book covers shown on the site are original CSS/SVG designs, and the hero illustration is an original generated asset. Release dates and official content notes are checked against the author's official Empyrean page. See [`src/pages/about.astro`](src/pages/about.astro) and the live `/about/` page for the full editorial and spoiler policy.

Fonts are self-hosted from Fontsource: Inter and Cinzel are distributed under the SIL Open Font License.
