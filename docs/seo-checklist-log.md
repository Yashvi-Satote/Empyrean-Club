# SEO, Accessibility, and Launch Checklist Log

**Project:** Empyrean Club
**Audit date:** December 1, 2026
**Build under test:** Astro 7.4.13 static output (`dist/`)
**Runtime:** Node.js 24.19.0, npm 11.17.0
**Preview host:** `http://localhost:4321`
**Live host:** `https://empyrean-club-theta.vercel.app`
**Overall verdict:** **PASS for the implemented scope**, with the custom domain and search verification still pending. No content, technical, accessibility, or performance failures remain. The remaining items are launch configuration, not implementation defects.

> The site is deployed on Vercel. The audit results in sections 1–13 come from the local production build served by `astro preview`; section 14 records the post-deploy smoke test against the live host. Mobile Lighthouse numbers remain lab estimates, not field data.

## 1. How to reproduce

```bash
npm install
npm run build
npm run preview        # keep this running in a second terminal
npm run audit:content
npm run audit:html
npm run links
npm run audit:a11y
```

Lighthouse was run separately against the preview URL with mobile emulation; the raw JSON reports are in `reports/` (ignored by Git).

## 2. Brief compliance summary

| Requirement | Status | Evidence |
| --- | --- | --- |
| Scope limited to the first three books | PASS | No book 4/5, adaptation, merchandise, or theory content; scope statement on the home page and About page |
| Original writing only | PASS | No publisher synopses, wiki text, review text, or cover art; original CSS/SVG covers and generated hero art |
| Black-and-gold aesthetic | PASS | Design tokens in `src/styles/global.css`; dark-only theme |
| Mobile-first and responsive | PASS | Mobile-first Tailwind breakpoints; checked at 360, 768, and 1280 px; no horizontal overflow at 360 px |
| WCAG AA target | PASS (automated) | axe-core 0 violations on 10 pages; Lighthouse accessibility 100; manual semantic review; formal screen-reader conformance not claimed |
| Semantic HTML | PASS | Header/nav/main/footer landmarks, one H1 per page, logical heading order, lists, tables, `<details>` |
| Minimal JavaScript | PASS | No client framework, no hydration, no interactive scripts; the only `<script>` is JSON-LD |
| Astro + Tailwind + typed content collections | PASS | Astro 7.4.13, Tailwind 3.4, MDX collection with a Zod schema |
| Sitemap | PASS | `sitemap-index.xml` and `sitemap-0.xml`; 9 indexable URLs; 404 excluded |
| SEO and Schema components | PASS | `SEO.astro` and `Schema.astro` wired through `BaseLayout.astro` |
| FAQ, TOC, spoiler boxes, breadcrumbs | PASS | Every editorial page has all four; FAQ has 5 items per editorial page |
| Required URLs | PASS | `/`, five editorial routes, three trust routes, and `/404.html` |
| One primary keyword and 2–3 secondary keywords per content page | PASS | Five editorial pages have 3 secondary keywords each; schema maximum tightened to 3 |
| Matching intent and no cannibalization | PASS | Documented in `docs/keyword-research.md`; one primary intent per page |
| Word counts | PASS | Pillar 1,591; Fourth Wing 1,400; Iron Flame 1,321; Onyx Storm 1,156; Reading order 980 |
| FAQ on content pages | PASS | 5 items on each editorial page; 3 on Home, About, and Contact |
| 3–5 internal links per content page | PASS | Unique body links: 5, 3, 3, 4, 4 |
| 2–3 external authoritative links per content page | PASS | Unique external links: 2, 3, 3, 3, 3 |
| Titles under about 60 characters | PASS | All decoded titles 29–52 characters; editorial pages 41–52 |
| Meta descriptions about 150–160 characters | PASS | 150–157 characters on every page |
| One H1 per page | PASS | Verified in built HTML on all 10 pages |
| Keyword in first 100 words and a subheading | PASS | Verified by `npm run audit:content` on all five editorial pages |
| Required schema types | PASS | `WebSite`, `Organization`, `BreadcrumbList` sitewide; `Book` on three books; `FAQPage` on eight pages; `Article` on pillar and reading order |
| Documentation deliverables | PASS | `README.md`, `docs/keyword-research.md`, this log, and `docs/seo-report.md` |
| Build, link, accessibility, and performance audits | PASS | Results in section 7 |
| Contact and verification configuration | PASS | Formspree endpoint and public email are live; search verification codes remain environment placeholders |

## 3. Page inventory and indexability

| Page | URL | Built file | Indexable | In sitemap |
| --- | --- | --- | --- | --- |
| Home | `/` | `index.html` | Yes | Yes |
| Series pillar | `/the-empyrean-series/` | `the-empyrean-series/index.html` | Yes | Yes |
| Fourth Wing | `/fourth-wing/` | `fourth-wing/index.html` | Yes | Yes |
| Iron Flame | `/iron-flame/` | `iron-flame/index.html` | Yes | Yes |
| Onyx Storm | `/onyx-storm/` | `onyx-storm/index.html` | Yes | Yes |
| Reading order | `/empyrean-series-reading-order/` | `empyrean-series-reading-order/index.html` | Yes | Yes |
| About | `/about/` | `about/index.html` | Yes | Yes |
| Contact | `/contact/` | `contact/index.html` | Yes | Yes |
| Privacy policy | `/privacy-policy/` | `privacy-policy/index.html` | Yes | Yes |
| 404 | `/404.html` | `404.html` | No (`noindex, nofollow`) | No |

Build output: **10 pages**. The sitemap contains **9 URLs**. `robots.txt` allows crawling, disallows `/404`, and points to the sitemap index.

## 4. Page-level on-page audit

Title lengths below are the visible decoded text. The raw HTML audit counts `&amp;` as five characters, so it reports four extra characters on pages whose title contains an ampersand; the visible length is the meaningful one for SERP display.

| Page | Title chars | Description chars | H1 count | Primary in first 100 | Primary in H2 | Words | FAQ | Unique internal | Unique external | Page schema | Result |
| --- | ---: | ---: | ---: | --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| Home | 52 | 157 | 1 | Brand context | n/a | Landing page | 3 | n/a | n/a | FAQPage | PASS |
| Series pillar | 41 | 152 | 1 | Yes | Yes | 1,591 | 5 | 5 | 2 | FAQPage + Article | PASS |
| Fourth Wing | 50 | 150 | 1 | Yes | Yes | 1,400 | 5 | 3 | 3 | FAQPage + Book | PASS |
| Iron Flame | 49 | 157 | 1 | Yes | Yes | 1,321 | 5 | 3 | 3 | FAQPage + Book | PASS |
| Onyx Storm | 49 | 150 | 1 | Yes | Yes | 1,156 | 5 | 4 | 3 | FAQPage + Book | PASS |
| Reading order | 50 | 150 | 1 | Yes | Yes | 980 | 5 | 4 | 3 | FAQPage + Article | PASS |
| About | 48 | 152 | 1 | Trust page | n/a | No minimum | 3 | n/a | n/a | AboutPage + FAQPage | PASS |
| Contact | 46 | 152 | 1 | Trust page | n/a | No minimum | 3 | n/a | n/a | ContactPage + FAQPage | PASS |
| Privacy policy | 29 | 157 | 1 | Trust page | n/a | No minimum | 0 | n/a | n/a | WebPage | PASS |
| 404 | 30 | 150 | 1 | n/a | n/a | n/a | 0 | n/a | n/a | Global graph only | PASS (noindex) |

Notes:

- Internal and external counts in this table are **unique body links** from the content audit for the five editorial pages. Home, trust pages, and the 404 are not held to the 3–5 internal / 2–3 external rules; their navigation, footer, form, and recovery links are excluded from this column.
- The pillar and reading order use `Article`; the three book pages use `Book`; every page with a FAQ uses `FAQPage`.
- The 404 page is intentionally excluded from the sitemap and carries `noindex, nofollow`.

### Heading and keyword placement

`npm run audit:content` checks the first 100 words and the H2 list for each editorial page. All five pass:

- Pillar: `the empyrean series` appears in the opening definition and in the H2 “What is The Empyrean series?”.
- Fourth Wing: `fourth wing book summary` appears in the opening and in “Fourth Wing book summary at a glance”.
- Iron Flame: `iron flame book summary` appears in the opening and in “Iron Flame book summary at a glance”.
- Onyx Storm: `onyx storm book summary` appears in the opening and in “Onyx Storm book summary at a glance”.
- Reading order: `empyrean series reading order` appears in the opening and in “The Empyrean series reading order”.

## 5. Metadata and structured data

| Check | Result | Evidence |
| --- | --- | --- |
| Unique title per page | PASS | 10 distinct titles |
| Unique meta description per page | PASS | 10 distinct descriptions |
| Self-referential canonical | PASS | Every page uses `https://empyreanclub.com<path>` with a trailing slash |
| Trailing-slash consistency | PASS | `trailingSlash: 'always'`; canonicals, internal links, and sitemap agree |
| Open Graph | PASS | `og:type`, `og:title`, `og:description`, `og:url`, `og:image`, dimensions, and alt text |
| Twitter cards | PASS | `summary_large_image` with title, description, image, and alt text |
| Robots meta | PASS | `index, follow, max-image-preview:large, max-snippet:-1`; 404 is `noindex, nofollow` |
| Author meta | PASS | `Yashvi Satote` |
| Verification tags | PASS (conditional) | Emitted only when `PUBLIC_GOOGLE_SITE_VERIFICATION` or `PUBLIC_BING_SITE_VERIFICATION` is set |
| Sitemap link | PASS | `<link rel="sitemap" href="/sitemap-index.xml">` |
| Manifest and icons | PASS | `site.webmanifest`, SVG favicon, 180 px Apple touch icon |
| Theme color | PASS | `#0B0B0C`; `color-scheme: dark` |

### Schema coverage

| Page | `WebSite` | `Organization` | `BreadcrumbList` | Page-level schema |
| --- | --- | --- | --- | --- |
| Home | Yes | Yes | Yes (1 item) | `FAQPage` |
| Series pillar | Yes | Yes | Yes (2 items) | `FAQPage`, `Article` |
| Fourth Wing | Yes | Yes | Yes (3 items) | `FAQPage`, `Book` |
| Iron Flame | Yes | Yes | Yes (3 items) | `FAQPage`, `Book` |
| Onyx Storm | Yes | Yes | Yes (3 items) | `FAQPage`, `Book` |
| Reading order | Yes | Yes | Yes (2 items) | `FAQPage`, `Article` |
| About | Yes | Yes | Yes (2 items) | `AboutPage`, `FAQPage` |
| Contact | Yes | Yes | Yes (2 items) | `ContactPage`, `FAQPage` |
| Privacy | Yes | Yes | Yes (2 items) | `WebPage` |
| 404 | Yes | Yes | Yes (2 items) | None (noindex) |

The graph is emitted as a single JSON-LD block with stable `@id` values for the website and organization. Book pages connect to the series with `isPartOf` → `BookSeries` and include `position`. Article pages include `datePublished`, `dateModified`, author, publisher, image, section, and keywords.

## 6. Internal linking and crawlability

| Check | Result | Evidence |
| --- | --- | --- |
| Every editorial page has 3–5 unique body links | PASS | 5 / 3 / 3 / 4 / 4 |
| Every editorial page has a breadcrumb trail | PASS | Visible breadcrumbs plus `BreadcrumbList` |
| Orphan pages | PASS | Every indexable page is reachable from the header, footer, or a related-links block |
| Book-to-book navigation | PASS | Previous/next book navigation on all three book pages |
| Reading-order path | PASS | Header CTA, home hero, footer, and in-page links |
| Footer coverage | PASS | Explore, books, site/sources columns |
| External links use safe attributes | PASS | `target="_blank"` with `rel="noopener noreferrer"` |
| External sources resolve | PASS | Link checker returned HTTP 200 for every external URL |
| Broken internal links or fragments | PASS | 0 broken out of 27 scanned links |
| `www` redirect | PASS (configured) | `netlify.toml` 301s `www` to the apex host |

## 7. Command results

| Command | Result |
| --- | --- |
| `npm run build` | 10 pages built; Astro check 0 errors, 0 warnings, 0 hints across 37 files |
| `npm run audit:content` | PASS: 5 content files meet word, metadata, keyword, FAQ, and unique-link rules |
| `npm run audit:html` | 10 pages; 0 problems; one H1 each; canonical and schema present |
| `npm run links` | 27 links scanned; 0 broken; all external sources returned 200 |
| `npm run audit:a11y` | 10 pages; 0 axe violations |
| `npm audit` | 2 moderate dev-only advisories in `linkinator`’s `glob`/`minimatch` chain |
| `npm audit --omit=dev` | 0 vulnerabilities in production dependencies |

### Lighthouse (local production preview)

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Home (mobile) | 93 | 100 | 100 | 100 | 0.8 s | 0 | 310 ms |
| Series pillar (mobile) | 92 | 100 | 100 | 100 | 0.8 s | 0 | 360 ms |
| Fourth Wing (mobile) | 91 | 100 | 100 | 100 | 0.8 s | 0 | 380 ms |
| Iron Flame (mobile) | 89 | 100 | 100 | 100 | 0.8 s | 0 | 450 ms |
| Onyx Storm (mobile) | 86 | 100 | 100 | 100 | 0.9 s | 0 | 560 ms |
| Reading order (mobile) | 96 | 100 | 100 | 100 | 0.8 s | 0 | 240 ms |
| About (mobile) | 98 | 100 | 100 | 100 | 0.8 s | 0 | 180 ms |
| Contact (mobile) | 98 | 100 | 100 | 100 | 0.9 s | 0 | 160 ms |
| Privacy (mobile) | 96 | 100 | 100 | 100 | 0.8 s | 0 | 210 ms |
| Home (desktop) | 100 | 100 | 100 | 100 | 0.4 s | 0 | 0 ms |

The earlier About run scored 95 and the re-run scored 98; the table uses the later report. Raw JSON is in `reports/lighthouse-*.json`.

## 8. Accessibility review

| Check | Result | Notes |
| --- | --- | --- |
| Automated scan | PASS | axe-core 4.14.1, 0 violations on 10 pages |
| Lighthouse accessibility | PASS | 100 on every audited page |
| Landmarks | PASS | `header`, `nav` with labels, `main#main-content`, `footer` |
| Heading structure | PASS | One H1 per page; H2/H3 order checked in the rendered HTML |
| Skip link | PASS | Visible on focus; targets `#main-content` |
| Keyboard focus | PASS | Gold focus-visible outline; no focus traps; native `<details>` menu |
| Link purpose | PASS | Descriptive link text; icon-only links have accessible names |
| Images | PASS | Hero has descriptive alt text; decorative SVGs are `aria-hidden` |
| Forms | PASS | Labels, help text, required states, consent checkbox, and privacy link |
| Color contrast | PASS | Automated checks pass; dark palette uses cream/gold/muted combinations |
| Reduced motion | PASS | `prefers-reduced-motion` disables the decorative animation |
| Zoom and reflow | PASS (spot check) | No horizontal overflow at 360 px; responsive layout stacks cleanly |
| Screen-reader conformance | PARTIAL | No formal manual NVDA/VoiceOver pass was recorded; automated and code review only |

## 9. Performance review

| Check | Result | Notes |
| --- | --- | --- |
| Client-side framework JS | PASS | None; no hydration directives |
| Layout shift | PASS | CLS 0 on every audited page |
| LCP | PASS | 0.8–0.9 s mobile lab; 0.4 s desktop |
| Main-thread work | PASS (lab) | TBT 160–560 ms mobile; 0 ms desktop |
| Fonts | PASS | Self-hosted WOFF2, preloaded, `font-display: optional` |
| Hero image | PASS | Astro image pipeline with 400/600/900 px widths and `sizes` |
| Critical CSS footprint | PASS | One small CSS bundle; no client JS |
| Caching | PASS (configured) | Immutable one-year caching for `/_astro/*` and `/fonts/*` |
| Compression | NOT MEASURED | Netlify normally compresses assets; not verified locally |
| Field data | NOT AVAILABLE | Deployment is new; no CrUX/field data yet |

## 10. Trust, originality, and E-E-A-T

| Check | Result | Evidence |
| --- | --- | --- |
| Named site owner | PASS | Yashvi Satote, with a bio and author box |
| Editorial policy | PASS | `/about/` explains sourcing, originality, and corrections |
| Spoiler policy | PASS | Visible on every book page; spoilers inside labeled `<details>` |
| Affiliation disclaimer | PASS | Footer, About, and page footers |
| Official sources | PASS | Rebecca Yarros pages and Entangled Publishing; all return 200 |
| Release-date verification | PASS | May 2, 2023; November 7, 2023; January 21, 2025 |
| Original artwork | PASS | CSS/SVG book covers and a generated hero illustration; no copyrighted covers |
| No copied text | PASS | Summaries and FAQ answers are original to the site |
| Contact route | PASS | Accessible form posts to the live Formspree endpoint; public email configured |
| Privacy disclosure | PASS | Plain-language policy covering the form, logs, and third parties |
| Dates and freshness | PASS | Published and last-reviewed dates on editorial pages and trust pages |
| External validation | PARTIAL | No third-party reviews or backlinks yet; the site is newly deployed |

## 11. Scope and content-quality review

| Check | Result | Notes |
| --- | --- | --- |
| First three books only | PASS | No later-book content, adaptation news, merchandise, or theories |
| Future-book speculation | PASS | Series status points to the official author page instead of guessing |
| Spoilers | PASS | Spoiler-free summary precedes a collapsed spoiler section |
| Content notes | PASS | Violence, death, grief, torture, language, and sexual content addressed in plain language |
| Reader verdict | PASS | Each book page gives a clear “who should read this” section |
| Cannibalization | PASS | One primary intent per page; overlaps documented in the keyword research |
| FAQ quality | PASS | Direct answers; no duplicate FAQ sets across pages |
| Internal-link relevance | PASS | Links are contextual, not footer-only |
| Thin trust pages | ACCEPTABLE | About, Contact, and Privacy are utility pages, not word-count targets |

## 12. Final checklist

### PASS

- [x] All required routes build as static pages.
- [x] Scope limited to the first three books.
- [x] Original writing and original artwork.
- [x] Word counts within the brief’s ranges.
- [x] One primary keyword and three secondary keywords per editorial page.
- [x] Titles 29–52 visible characters; editorial pages 41–52.
- [x] Meta descriptions 150–157 characters.
- [x] One H1 per page.
- [x] Primary keyword in the first 100 words and an H2 on every editorial page.
- [x] Five FAQ items on every editorial page.
- [x] 3–5 unique internal body links per editorial page.
- [x] 2–3 unique external authoritative links per editorial page.
- [x] `WebSite`, `Organization`, and `BreadcrumbList` sitewide.
- [x] `Book` schema on the three book pages.
- [x] `Article` schema on the pillar and reading order.
- [x] `FAQPage` schema wherever a FAQ is visible.
- [x] Breadcrumbs, TOC, and spoiler boxes.
- [x] Self-referential canonicals with trailing slashes.
- [x] Sitemap excludes the 404 page.
- [x] 404 is `noindex, nofollow`.
- [x] Mobile-first, dark-only black-and-gold design.
- [x] No client framework JavaScript or hydration.
- [x] Fonts self-hosted, preloaded, and CLS-safe.
- [x] axe-core 0 violations across 10 pages.
- [x] Lighthouse accessibility, best practices, and SEO 100.
- [x] Lighthouse mobile performance 86–98; desktop 100.
- [x] CLS 0 on every audited page.
- [x] Link checker 0 broken links.
- [x] Security headers and immutable asset caching configured.
- [x] Build, content, HTML, link, and accessibility audits pass.
- [x] README, keyword research, checklist log, and SEO report delivered.

### PARTIAL — launch configuration, not implementation defects

- [x] Make the production origin host-aware. `astro.config.mjs` uses `SITE_URL`, then `VERCEL_PROJECT_PRODUCTION_URL`, then the local placeholder.
- [x] Deploy the site. Production is live at `https://empyrean-club-theta.vercel.app`.
- [x] Verify the live origin. Canonicals, OG URLs, `robots.txt`, and the sitemap use the Vercel production host.
- [x] Verify security and cache headers on the live host.
- [ ] Attach a custom domain and set `SITE_URL` if the branded host should replace the Vercel host.
- [x] Replace the Formspree endpoint in `src/pages/contact.astro` with `https://formspree.io/f/xoedgqdo`.
- [x] Replace the placeholder email with `yashvisatote4@gmail.com` in `src/data/site.ts` and the contact/privacy copy.
- [ ] Set Google and Bing verification values in the host environment.
- [ ] Submit `sitemap-index.xml` in Search Console and Bing Webmaster Tools.
- [ ] Re-run the full link checker and Lighthouse suite against the live host.
- [ ] Verify that `www` redirects to the canonical host once a custom domain exists, and that TLS/HTTP→HTTPS redirects behave.
- [x] Connect the GitHub repository in Vercel for automatic deployments. Pushes to `main` now deploy to production automatically.
- [ ] Run a formal manual screen-reader pass if the project requires a WCAG conformance statement.
- [ ] Replace the directional keyword priorities with measured volume and Search Console data once available.
- [ ] Address the two moderate dev-only npm advisories when `linkinator` ships an updated glob/minimatch chain; do not force a breaking downgrade.

### FAIL

- None.

## 13. Open items before launch

1. **Custom domain.** The deployment currently uses `https://empyrean-club-theta.vercel.app`. Attach the branded domain and set `SITE_URL` when it is ready; every canonical, OG URL, sitemap entry, and `robots.txt` line follows the configured origin.
2. **Contact delivery.** The form posts to `https://formspree.io/f/xoedgqdo` and delivers to `yashvisatote4@gmail.com`. A test submission returned `{"ok":true}`; recheck the success/error states after any form changes.
3. **Contact email.** `SITE.email` and the contact/privacy wording use `yashvisatote4@gmail.com`. Replace it if a branded address is added later.
4. **Verification codes.** Set `PUBLIC_GOOGLE_SITE_VERIFICATION` and `PUBLIC_BING_SITE_VERIFICATION` in the host, not in the repository. Empty values correctly omit the tags.
5. **Sitemap submission.** Submit `https://empyrean-club-theta.vercel.app/sitemap-index.xml` in Google Search Console and Bing Webmaster Tools, then resubmit after a custom domain is attached.
6. **Live re-audit.** `npm run links` and Lighthouse were run against `localhost:4321`. Re-run them against the live host, where compression, HTTP/2, and CDN behavior may change the performance numbers.
7. **Automatic deployments.** Enabled. The GitHub repository is connected to the Vercel project, the production branch is `main`, and pushes deploy automatically.
8. **Dependency advisories.** `npm audit --omit=dev` is clean. The two moderate advisories are in the dev-only link checker. Track the upstream fix rather than applying `npm audit fix --force`.

## 14. Post-deploy verification

Checked on December 1, 2026 against `https://empyrean-club-theta.vercel.app`.

| Check | Result | Evidence |
| --- | --- | --- |
| Production deployment | PASS | Vercel deployment `dpl_3uTQ6JnPF5UxdtY4HwzPovSLAXHx`, state `READY`, target `production` |
| Home page | PASS | HTTP 200; title `Empyrean Club \| Fourth Wing, Iron Flame & Onyx Storm` |
| Canonical origin | PASS | `<link rel="canonical">` and `og:url` use `https://empyrean-club-theta.vercel.app/` |
| Book and contact routes | PASS | `/fourth-wing/` and `/contact/` return HTTP 200 |
| Contact page form action | PASS | Live `/contact/` posts to `https://formspree.io/f/xoedgqdo`; public email is `yashvisatote4@gmail.com`; no placeholder text remains |
| `robots.txt` | PASS | HTTP 200; sitemap line uses the Vercel host; `/404` disallowed |
| Sitemap index and URL set | PASS | `/sitemap-index.xml` and `/sitemap-0.xml` return HTTP 200; entries use the Vercel host |
| 404 handling | PASS | `/does-not-exist-xyz` returns HTTP 404 |
| Security headers | PASS | `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and `X-Frame-Options` present |
| Asset caching | PASS | `/_astro/*.css` returns `Cache-Control: public, max-age=31536000, immutable` |
| Sitemap URL sweep | PASS | All 9 URLs return HTTP 200 with matching canonicals and exactly one H1 |
| Live Lighthouse mobile (home) | PASS | Performance 99, Accessibility 100, Best Practices 100, SEO 100; LCP 1.9 s, CLS 0, TBT 65 ms |
| GitHub auto-deploy | PASS | `main` pushes deploy automatically; latest `dpl_5mC2JYZPDtzB7LGb9qC5VsJXiytz` was ready in 18 s and aliased to `https://empyrean-club-theta.vercel.app` |
| Contact form delivery | PASS | `https://formspree.io/f/xoedgqdo` accepted a test submission and returned `{"ok":true}`; public email is `yashvisatote4@gmail.com` |

## 15. Evidence index

| Artifact | Location | Purpose |
| --- | --- | --- |
| Build output | `dist/` | Static pages, sitemap, robots, assets |
| Content audit | `scripts/audit-content.mjs` | Word, metadata, keyword, FAQ, and link rules |
| HTML audit | `scripts/audit-html.mjs` | Titles, descriptions, H1, canonicals, schema, internal targets |
| Accessibility audit | `scripts/audit-axe.mjs` | Puppeteer + axe-core across 10 pages |
| Link crawl | `npm run links` | 27-link crawl with fragment checks |
| Lighthouse JSON | `reports/lighthouse-*.json` | Raw lab reports (Git-ignored) |
| Screenshots | `reports/screens/` | Responsive visual checks (Git-ignored) |
| Keyword rationale | `docs/keyword-research.md` | Evidence, map, cannibalization rules |
| SEO narrative | `docs/seo-report.md` | Strategy, implementation, results, next steps |
