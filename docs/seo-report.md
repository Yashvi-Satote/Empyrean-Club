# SEO Report: Empyrean Club

**Prepared for:** Empyrean Club (SEO course final project)
**Prepared by:** Yashvi Satote
**Date:** December 1, 2026
**Scope:** A fan guide to the first three books of *The Empyrean* by Rebecca Yarros — *Fourth Wing*, *Iron Flame*, and *Onyx Storm*
**Status:** Deployed to Vercel; contact form and public email live; custom domain and search verification pending

---

## Executive summary

Empyrean Club is a ten-page static Astro site built around a narrow, defensible search opportunity: readers who want to understand the first three *Empyrean* books, check the reading order, or decide whether a book is worth starting without being spoiled. The site deliberately avoids the most visible parts of the topic - book 4/5 speculation, adaptations, merchandise, and “ending explained” content - because those queries conflict with the brief and with the site’s spoiler-safe promise.

The implementation is technically clean:

- **10 pages** build statically with no client-side framework JavaScript.
- **All five editorial pages** meet the word-count, keyword, metadata, FAQ, and unique-link rules.
- **All 10 pages** have one H1, a self-referential canonical, a breadcrumb trail, and the required schema graph.
- **axe-core reports 0 violations** across all 10 pages; Lighthouse accessibility, best practices, and SEO score **100**.
- **CLS is 0** on every audited page. Mobile Lighthouse performance ranges from **86 to 98**; desktop home scores **100** across all four categories.
- **The link checker found 0 broken links** in 27 scanned URLs, including every external source.

**Post-launch update (December 1, 2026):** the site is deployed at `https://empyrean-club-theta.vercel.app`, the contact form posts to a live Formspree endpoint, and the public contact email is configured. The custom domain and Search Console/Bing verification remain pending. The audit results below describe the local build that was measured before launch; live verification is recorded in [`docs/seo-checklist-log.md`](./seo-checklist-log.md).

The remaining gaps are launch configuration and measurement, not implementation: a custom domain, Search Console/Bing verification, sitemap submission, and a full live re-audit. There is no field data, no backlink profile, and no paid keyword-volume data. Those limits are documented below rather than hidden.

**Bottom line:** the site is deployed and technically ready to index. Its SEO ceiling will depend on indexing, query-page fit, and earned authority — not on missing technical fundamentals.

---

## 1. Objectives and constraints

### Objectives

1. Build a complete, original fan resource for the first three *Empyrean* books.
2. Own a small set of clearly separated informational queries rather than compete head-on with retailers and large entertainment sites.
3. Make the site safe for readers at every point in the series through a strict spoiler contract.
4. Demonstrate production-quality technical SEO, structured data, accessibility, and performance.
5. Document the strategy and evidence so the work can be reviewed, repeated, and maintained.

### Constraints

- Only the first three books. No later-book news, theories, merchandise, or adaptations.
- Original writing and artwork only. No publisher blurbs, wiki text, review text, or copyrighted covers.
- Black-and-gold visual identity, dark theme only, mobile-first.
- Astro + Tailwind + typed content collections.
- Static output with minimal JavaScript.
- WCAG AA target.
- Remaining launch configuration for the custom domain and search verification.
- A finite page count: five editorial pages plus home, three trust pages, and a 404.

The page count is a feature, not a limitation. A small site can be internally consistent, fully audited, and easy to maintain. The risk is thin coverage, which is managed by giving each page a distinct intent and enough depth to answer the query completely.

---

## 2. What was built

| Layer | Implementation |
| --- | --- |
| Framework | Astro 7.4.13, static output, directory-format routes |
| Styling | Tailwind CSS 3.4 plus hand-written article, spoiler, table, and focus styles |
| Content | MDX collection with a typed Zod schema in `src/content.config.ts` |
| Components | Header, footer, SEO, schema graph, breadcrumbs, FAQ, TOC, spoiler box, book cards, related links |
| Images | Original generated hero illustration; CSS/SVG book covers; per-page OG images |
| Fonts | Self-hosted Inter Variable and Cinzel WOFF2, preloaded, `font-display: optional` |
| Interactivity | Native `<details>`/`<summary>` only; no hydration and no client framework |
| Deployment config | `netlify.toml` with security headers, immutable caching, and a `www` redirect |
| Audits | Custom content and HTML audits, Puppeteer + axe-core, Linkinator, Lighthouse |

### Design and UX

The visual system is deliberately restrained: near-black surfaces, parchment text, gold accents, thin rules, and a serif display face for book titles. The design avoids the visual clutter of many fan wikis and signals “guide” rather than “database.”

The reading experience follows a consistent contract:

1. A spoiler-free summary comes first.
2. Content notes are separated into plain-language categories.
3. A reader verdict answers “is this for me?”
4. Spoilers sit behind a clearly labeled, collapsed section.
5. The next step is always visible: next book, reading order, or series hub.

That contract is the product differentiator. It is also an SEO differentiator, because it gives every page a clear promise that matches a specific reader intent.

---

## 3. Information architecture

| Page | URL | Primary role | Primary intent |
| --- | --- | --- | --- |
| Home | `/` | Brand landing page and router | Brand / navigational |
| Series pillar | `/the-empyrean-series/` | What the series is, the world, the three books, reader fit | Informational |
| Fourth Wing | `/fourth-wing/` | Spoiler-free guide to book one | Informational / commercial investigation |
| Iron Flame | `/iron-flame/` | Guide to book two and what changes | Informational / commercial investigation |
| Onyx Storm | `/onyx-storm/` | Guide to book three, release details, warnings | Informational / commercial investigation |
| Reading order | `/empyrean-series-reading-order/` | Sequence, dates, why order matters | Informational / how-to |
| About | `/about/` | Author, editorial policy, spoiler policy, disclosure | Navigational / trust |
| Contact | `/contact/` | Corrections and questions | Navigational / trust |
| Privacy | `/privacy-policy/` | Data practices | Trust |
| 404 | `/404.html` | Recovery page, noindex | Error |

### Why this shape

- **Home is a brand page, not a keyword page.** It routes visitors; it does not try to outrank the pillar for the series head term.
- **The pillar owns the series definition.** It answers what the series is, how many books are in scope, who it is for, and what content notes apply.
- **Each book owns its own summary query.** The pages share a template but not a primary keyword. A reader can land on any book and get a complete answer without visiting the others.
- **Reading order is separate.** It is the shortest path to the answer “Fourth Wing, then Iron Flame, then Onyx Storm,” and it owns that exact query.
- **Trust pages are utility pages.** They exist to make the site accountable, not to chase volume.

The architecture is shallow: every indexable page is one or two clicks from home. There are no paginated archives, tag pages, or thin taxonomy routes to dilute crawl budget.

---

## 4. Keyword and content strategy

The full evidence, page-level map, and cannibalization rules are in [`docs/keyword-research.md`](./keyword-research.md). The strategy in one page:

### Primary targets

| Page | Primary keyword | Secondary keywords |
| --- | --- | --- |
| Series pillar | the empyrean series | empyrean series books; how many books in the empyrean series; rebecca yarros empyrean series |
| Fourth Wing | fourth wing book summary | fourth wing summary; fourth wing characters; fourth wing trigger warnings |
| Iron Flame | iron flame book summary | iron flame vs fourth wing; iron flame trigger warnings; do you need to read fourth wing before iron flame |
| Onyx Storm | onyx storm book summary | onyx storm release date; onyx storm trigger warnings; onyx storm vs iron flame |
| Reading order | empyrean series reading order | empyrean series order; what order to read fourth wing; empyrean books publication order |

### Why these targets

- **Exact-match modifiers beat bare titles.** Autocomplete for `fourth wing`, `iron flame`, and `onyx storm` is dominated by adaptations, cast, and future books. The `book summary` modifier is a smaller but far more qualified opportunity.
- **Reading order is a distinct job.** The exact query cluster is coherent and narrow enough for a dedicated page.
- **Content notes are a genuine differentiator.** Trigger warnings and spice questions recur across the book queries. They are answered on the book pages rather than in thin standalone articles.
- **The pillar is a definition page, not a summary dump.** It links to the book pages instead of repeating them.

### Content depth

| Page | Words | Brief range | Result |
| --- | ---: | --- | --- |
| Series pillar | 1,591 | 1,200–1,600 | Pass |
| Fourth Wing | 1,400 | 800–1,400 | Pass |
| Iron Flame | 1,321 | 800–1,400 | Pass |
| Onyx Storm | 1,156 | 800–1,400 | Pass |
| Reading order | 980 | 800–1,400 | Pass |

Words are not the goal. The target ranges were used as a floor and ceiling for completeness: enough space to answer the query, not enough to pad it. Each page includes a quick answer, a structured body, a FAQ, and a clear next step.

### Editorial discipline

- **Spoiler-first structure.** The spoiler-free answer precedes the spoiler section on every book page.
- **Content notes in plain language.** Violence, death, grief, torture, language, and sexual content are described without sensationalism.
- **No future-book claims.** Series status points to the official author page. The site does not present unverified release news as fact.
- **No copied text or covers.** Book covers are original CSS/SVG designs. The hero illustration is an original generated asset.
- **No keyword stuffing.** Secondary keywords appear in metadata and naturally in the body; they are not forced into every paragraph.

---

## 5. On-page SEO

| Element | Implementation | Verification |
| --- | --- | --- |
| Title | Unique, 29–52 visible characters (editorial pages 41–52) | `audit:html`, decoded check |
| Meta description | Unique, 150–157 characters | `audit:html` |
| H1 | Exactly one per page | `audit:html` |
| Heading order | H1 → H2 → H3; TOC mirrors H2/H3 | Rendered HTML review |
| Primary keyword placement | Title, description, URL, first 100 words, one H2 | `audit:content` |
| URL | Short, hyphenated, trailing slash | `audit:html` |
| Canonical | Self-referential absolute URL | `audit:html` |
| Open Graph / Twitter | Per-page image, title, description, alt | Built HTML |
| Images | Descriptive alt for content images; decorative SVGs hidden | axe + code review |
| Internal links | Contextual body links plus breadcrumbs, related links, book nav | `audit:content` |
| External links | Official author and publisher pages, all HTTP 200 | Linkinator |
| FAQ | Visible HTML plus `FAQPage` JSON-LD | `audit:html` |

### Title and description policy

Titles lead with the query, not the brand: `Fourth Wing Book Summary: Spoiler-Free Guide & FAQ`. The brand appears in the home title and the site name metadata, not as a suffix on every page. This keeps the important words near the front of the SERP snippet and avoids wasting characters on a brand nobody is searching for yet.

Descriptions promise the reader outcome — spoiler-free, content warnings, verdict — rather than repeating the title. Every description is within the 150–160 character target.

### Example: Fourth Wing

- **Title:** Fourth Wing Book Summary: Spoiler-Free Guide & FAQ
- **H1:** Fourth Wing Book Summary: Spoiler-Free First, Spoilers Later
- **Opening:** States what the page delivers and where the spoiler boundary is.
- **H2s:** at-a-glance summary, spoiler-free summary, characters, themes, what makes it work, content warnings, who should read it, spoiler section, where to go next.
- **FAQ:** standalone status, spice level, age category, what to read next.
- **Next step:** Iron Flame and the reading order.

This is the pattern across the three book pages, with book-specific questions and a different primary keyword on each.

---

## 6. Structured data

Every page emits a single JSON-LD `@graph` with stable identifiers.

| Entity | Scope | Key properties |
| --- | --- | --- |
| `WebSite` | All pages | `@id`, URL, name, description, language, publisher |
| `Organization` | All pages | `@id`, name, URL, logo, founder, description |
| `BreadcrumbList` | All pages | Ordered `ListItem` entries matching the visible breadcrumbs |
| `FAQPage` | 8 pages with a visible FAQ | `Question` / `AcceptedAnswer` pairs |
| `Article` | Pillar and reading order | Headline, description, dates, author, publisher, image, section, keywords |
| `Book` | Three book pages | Name, description, date, format, author, `isPartOf` → `BookSeries`, position, image |
| `AboutPage` | About | Name, description, `mainEntity` organization/founder |
| `ContactPage` | Contact | Name, description |
| `WebPage` | Privacy | Name, description, `dateModified` |

Notes:

- The graph uses `@id` references rather than duplicating the organization on every entity.
- Book pages connect to the series with `BookSeries` and include `position`.
- The 404 page carries the global graph but is `noindex` and has no page-level schema.
- FAQ markup is valid, but Google restricts FAQ rich results to a small set of authoritative sites. The markup is retained for entity clarity and other search surfaces, not as a promise of a rich result.

---

## 7. Technical SEO

| Area | Implementation | Status |
| --- | --- | --- |
| Rendering | Static HTML generated at build time | PASS |
| JavaScript | No client framework, no hydration; JSON-LD only | PASS |
| URL policy | `trailingSlash: 'always'`, directory format | PASS |
| Canonicals | Absolute, self-referential, consistent with sitemap | PASS |
| Sitemap | `sitemap-index.xml` + `sitemap-0.xml`, 9 indexable URLs | PASS |
| Robots | Allow all, disallow `/404`, sitemap declared | PASS |
| 404 | Useful recovery links, `noindex, nofollow` | PASS |
| Indexability | 9 indexable pages, one intentional noindex page | PASS |
| Security headers | `nosniff`, referrer policy, permissions policy, frame options | PASS (configured) |
| Caching | One-year immutable for `/_astro/*` and `/fonts/*` | PASS (configured) |
| Redirects | `www` → apex, 301 | PASS (configured) |
| Build environment | Node 22 on Netlify; local audit on Node 24.19.0 | PASS |
| Manifest and icons | Web manifest, SVG favicon, Apple touch icon | PASS |
| Metadata | Titles, descriptions, canonicals, OG/Twitter, theme color | PASS |
| Verification | Environment-driven Google/Bing tags, omitted when empty | PASS (conditional) |

### Crawl and indexation posture

The site is intentionally small and shallow. There are no tag archives, search result pages, or paginated lists that could create index bloat. Every indexable URL is linked from at least one navigation surface. The sitemap is generated from the same route table as the pages, so it cannot drift out of sync with the build.

### Internationalization

The site is English-only and declares `lang="en"`. `og:locale` is `en_US`. There are no hreflang tags because there are no translations. Adding them later would require real localized content, not machine translation.

---

## 8. Internal linking

Internal linking is treated as a reader journey, not a link-count exercise.

### Patterns

- **Header:** five editorial links plus a “Start here” CTA to the reading order.
- **Footer:** explore, books, and site/sources columns.
- **Breadcrumbs:** Home → Series → Book; Home → Reading order; Home → Trust page.
- **Book navigation:** previous/next book plus a “Full reading order” link.
- **Related links:** 3–4 contextual cards at the end of each editorial page.
- **In-body links:** content-warning cross-links from the pillar, book-to-book links, and reading-order links.
- **Author box:** every editorial page links to the About/editorial policy.

### Unique body links per editorial page

| Page | Unique internal | Unique external |
| --- | ---: | ---: |
| Series pillar | 5 | 2 |
| Fourth Wing | 3 | 3 |
| Iron Flame | 3 | 3 |
| Onyx Storm | 4 | 3 |
| Reading order | 4 | 3 |

The pillar carries the most internal links because it is the hub. The book pages carry the minimum needed to move forward or back without turning the article into a link farm.

### Anchor discipline

Anchors describe the destination: “Empyrean series reading order,” “Fourth Wing book summary,” “series hub.” There is no “click here.” The reading-order page is the only page that uses the exact phrase `empyrean series reading order` in its title and H1, which keeps the anchor-to-target signal clean.

---

## 9. E-E-A-T and trust

The site is a fan project, not an official source. Trust is built by being explicit about that, sourcing facts, and showing the work.

| Signal | Implementation |
| --- | --- |
| Named owner | Yashvi Satote, with a role, bio, and author box |
| Experience | First-person reader perspective; content notes written for real reader decisions |
| Expertise | Narrow scope, consistent terminology, and careful spoiler boundaries |
| Authoritativeness | Official release dates and links; no invented facts |
| Trust | Editorial policy, spoiler policy, corrections route, privacy policy, affiliation disclaimer |
| Transparency | “Last reviewed” dates; source links; original-art statement |
| Accountability | Contact form and direct email for corrections |

### What is intentionally missing

- No claims of professional expertise beyond being a reader and SEO student.
- No fake review counts, awards, or testimonials.
- No affiliate disclosure because there are no affiliate links.
- No author biography beyond the publishing facts needed to introduce the series.

Those omissions are deliberate. Inventing trust signals would be worse than having few.

### Copyright and fan-site posture

The site uses original summaries, original FAQ answers, original CSS/SVG covers, and an original generated hero image. It links to the official author and publisher pages for release details. The footer and About page state that the site is unofficial and not affiliated with Rebecca Yarros, Entangled Publishing, Red Tower Books, or any rights holder. This is the right posture for a fan project and reduces the risk of being mistaken for an official source.

---

## 10. Accessibility

Accessibility was treated as part of the build, not a post-launch cleanup.

| Area | Implementation |
| --- | --- |
| Structure | Landmarks, one H1, logical heading order, lists, tables |
| Navigation | Labeled primary/mobile/footer navigation, visible breadcrumbs, skip link |
| Keyboard | Native `<details>` menu, visible focus styles, no traps |
| Forms | Labels, help text, required states, consent checkbox, privacy link |
| Images | Descriptive alt for the hero; decorative SVGs `aria-hidden` |
| Motion | `prefers-reduced-motion` disables the decorative animation |
| Color | Cream/gold/muted palette checked by axe and Lighthouse |
| Reflow | No horizontal overflow at 360 px; content stacks cleanly |
| Language | `lang="en"` on the document |

### Audit results

- **axe-core:** 0 violations across 10 pages.
- **Lighthouse accessibility:** 100 on every audited page, mobile and desktop.
- **Manual review:** landmarks, heading order, link text, form labels, focus states, and alt text.
- **Not claimed:** a formal WCAG 2.2 AA conformance statement or a recorded screen-reader pass. The automated and manual checks are strong evidence, not a certification.

---

## 11. Performance

The performance strategy is to ship less:

- No client-side framework, hydration, or third-party scripts.
- One small CSS bundle.
- Self-hosted fonts, preloaded, with `font-display: optional` to avoid swap-induced layout shift.
- A responsive hero image served through Astro’s image pipeline.
- Native `<details>` instead of a JavaScript menu.
- No analytics, ads, embeds, or chat widgets.

### Lighthouse results (local production preview)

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

### Interpretation

- **CLS 0** is the headline result. It comes from the font strategy, fixed image dimensions, and reserved layout space.
- **LCP under 1 second** in the lab is strong. Real-world LCP will depend on the host, network, and CDN.
- **TBT 160-560 ms** on mobile is the main reason performance is not uniformly 100. The cost is page parsing, style, and layout work rather than application JavaScript. There is no obvious runtime optimization left short of reducing the page further.
- **Desktop 100** shows the ceiling when the CPU and network are not throttled.
- **These are lab numbers.** No field data exists yet because the site was only recently deployed.

The slowest mobile run was Onyx Storm at 86. Mobile lab scores vary with page composition and run-to-run noise; that page carries a long FAQ and spoiler surface. A future pass could test a smaller initial CSS payload or defer non-critical article styles, but the current result is acceptable for a content site and should be rechecked on the live host before optimizing further.

---

## 12. Competitive context

This is a qualitative review of the result types observed during keyword research, not a backlink or ranking analysis.

### Who occupies the topic

| Result type | Examples | Strength | Weakness for this query set |
| --- | --- | --- | --- |
| Retailers | Amazon, Barnes & Noble, Bookshop | Transactional authority, reviews, product data | Not spoiler-aware; little reading-order or content-note depth |
| Book social | Goodreads | Huge review corpus, strong brand | Reviews are spoiler-heavy and inconsistent; not a guide |
| Reference | Wikipedia, Fandom wikis | Comprehensive plot and character detail | Built for lookup, not for a reader deciding whether to start; spoilers everywhere |
| Community | Reddit, BookTok, forums | Authentic opinions, high engagement | Unstructured, hard to verify, often spoilery |
| Study-guide sites | SparkNotes-style summaries | Direct summary intent | Often generic, ad-heavy, and not focused on content notes or reading order |
| Official | Rebecca Yarros, Entangled Publishing | Authoritative release facts | Marketing-oriented; not a spoiler-safe reader guide |

### Where Empyrean Club can compete

1. **Spoiler-safe summaries.** The site promises a clean first section and a labeled spoiler door. That is a real UX difference from wikis and reviews.
2. **Content notes in plain language.** Readers actively search for trigger warnings and spice level. Most competitors bury this in reviews or omit it.
3. **Reading order plus book guides in one place.** A reader can move from “what order?” to “what is book two about?” without hitting a wiki.
4. **A small, fast, ad-free page.** No interstitials, no autoplay, no cookie wall, no layout shift.
5. **A consistent editorial voice.** The pages read as one guide, not a scraped aggregation.

### Where it should not compete

- **Retail queries.** “Buy,” “paperback,” “special edition,” and “near me” belong to retailers.
- **Future-book news.** The official author page is the source of truth. A fan site cannot win a speculation race without damaging trust.
- **“Ending explained.”** The intent is spoiler-first and conflicts with the site’s promise.
- **Piracy queries.** Never.

The realistic opportunity is the long tail of reader-decision queries: “is this book for me,” “what order,” “how spicy,” “what are the triggers,” and “what changes in book two.” Those are lower-volume but highly aligned with the site’s format.

---

## 13. Audit results

| Audit | Result |
| --- | --- |
| `npm run build` | 10 pages; 37 files checked; 0 errors, 0 warnings, 0 hints |
| `npm run audit:content` | PASS: 5 files meet word, metadata, keyword, FAQ, and unique-link rules |
| `npm run audit:html` | 10 pages; 0 problems; one H1 each; canonical and schema present |
| `npm run links` | 27 links; 0 broken; all external sources HTTP 200 |
| `npm run audit:a11y` | 10 pages; 0 axe violations |
| Lighthouse mobile | Performance 86–98; Accessibility 100; Best Practices 100; SEO 100 |
| Lighthouse desktop | 100 across all four categories |
| `npm audit --omit=dev` | 0 production vulnerabilities |
| `npm audit` | 2 moderate dev-only advisories in `linkinator`’s glob/minimatch chain |

The detailed per-page evidence is in [`docs/seo-checklist-log.md`](./seo-checklist-log.md).

---

## 14. Launch checklist

The deployment and contact configuration are complete. The remaining launch items are:

1. **Custom domain.** The site currently uses `https://empyrean-club-theta.vercel.app`. Attach the branded domain and set `SITE_URL` when it is ready; canonicals, `robots.txt`, and the sitemap follow the configured origin.
2. **Contact endpoint.** Done: `https://formspree.io/f/xoedgqdo` is live and accepted a test submission.
3. **Contact email.** Done: `SITE.email` and the contact/privacy copy use `yashvisatote4@gmail.com`.
4. **Add verification values.** Set `PUBLIC_GOOGLE_SITE_VERIFICATION` and `PUBLIC_BING_SITE_VERIFICATION` in the host environment. Do not commit real codes. Empty values correctly omit the tags.
5. **Verify redirects.** HTTPS and the Vercel production alias are live. Confirm the `www` → apex 301 once a custom domain is attached.
6. **Submit the sitemap.** Add `https://empyrean-club-theta.vercel.app/sitemap-index.xml` in Google Search Console and Bing Webmaster Tools, then resubmit after a custom domain is attached.
7. **Re-run the live audits.** The home page scored 99 performance on live mobile Lighthouse and all 9 sitemap URLs passed a live sweep. Run the full link checker and Lighthouse suite against every deployed page.
8. **Check the contact form and 404.** The 404 page and Formspree endpoint are verified; recheck the success/error states after any form changes.

Optional, only if the project requires it: run a formal manual screen-reader pass and record the results. The automated audit is clean, but “WCAG AA compliant” is a stronger claim than “0 axe violations.”

---

## 15. Measurement plan

### What to measure

| KPI | Source | Why it matters |
| --- | --- | --- |
| Indexed pages | Search Console / Bing | Confirms the 9 indexable URLs are in the index |
| Impressions by query | Search Console | Shows whether the intended page is eligible for the intended query |
| Query-page mapping | Search Console | Detects cannibalization before it becomes a pattern |
| Non-brand clicks | Search Console | Separates brand curiosity from organic discovery |
| CTR by page | Search Console | Indicates whether titles and descriptions match intent |
| Average position for the 5 primary queries | Search Console | Directional progress, not a promise |
| Core Web Vitals | PageSpeed Insights / CrUX | Field performance after launch |
| Corrections and questions | Contact form / email | A qualitative signal of trust and accuracy |

There is no analytics package installed. That is a deliberate privacy choice, and the privacy policy says so. If analytics is added later, the policy must be updated and a consent approach chosen.

### First 30 days

- Deploy, verify both search platforms, and submit the sitemap.
- Confirm indexation of all 9 pages; investigate any excluded URL.
- Record baseline impressions, clicks, CTR, and average position for the five primary queries.
- Check that the canonical host and trailing-slash URLs are the ones indexed.
- Test the contact form and 404 page on the live host.

### Days 31–60

- Review the query-page report. If the wrong page ranks for a primary query, adjust the supporting page’s title/H1 rather than adding a new article.
- Rewrite titles or descriptions with low CTR but stable impressions.
- Check for crawl errors, soft 404s, and unexpected external links.
- Re-run Lighthouse on the live host and compare field data when it appears.

### Days 61–90

- Refresh the pages with the highest impressions but weakest CTR.
- Update release details if the official author page changes.
- Consider new supporting content only if the data shows a real query gap that does not cannibalize an existing page.
- Earn links by sharing the spoiler-safe reading order in communities where self-promotion is allowed. Do not buy links or spam forums.
- Do not add book 4/5 content to chase a volume spike. The scope is the brand promise.

### What success looks like

The site does not need to outrank Amazon or Goodreads for head terms. A realistic first-year outcome is:

- All 9 pages indexed.
- The five primary queries mapping to the intended pages.
- Growing non-brand impressions for long-tail reader-decision queries.
- A measurable CTR improvement after title/description iteration.
- Zero technical regressions in the monthly audit.

That would validate the strategy: a small, trustworthy, spoiler-safe guide that earns its place in a crowded topic.

---

## 16. Risks and limitations

| Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- |
| Custom domain and search verification remain unconfigured | Medium | Medium | Launch checklist in section 14; explicit warnings in README |
| Contact form depends on Formspree free-tier availability | Low | Medium | Test submissions after changes; keep the public email as a fallback |
| No backlink profile or domain authority | High | High | Earn links through genuine community participation; focus on long-tail intent first |
| Search volumes are unverified | High | Medium | Treat priorities as directional; replace with Search Console and paid-tool data after launch |
| AI overviews reduce informational clicks | Medium | Medium | Direct answers, tables, and strong brand/UX; do not rely on snippets alone |
| Future-book demand tempts scope creep | High | Medium | Scope statement and official-page link; no book 4/5 pages |
| Fan-site copyright confusion | Low | Medium | Original writing/art, disclaimer, official-source links, no cover images |
| Manual accessibility gaps not caught by axe | Medium | Medium | Manual keyboard/screen-reader pass before claiming conformance |
| Dev-only dependency advisories | Low | Low | Track upstream `linkinator` fix; production audit is clean |
| Local Lighthouse scores differ from field data | Medium | Low | Re-measure live; use CrUX when available |
| Search Console/Bing not configured | High | High | Add verification values and submit sitemap at launch |

---

## 17. Conclusion

Empyrean Club is a complete, coherent SEO project rather than a collection of optimized pages. The architecture is shallow, the keyword map has one primary intent per page, the content is original and spoiler-aware, and the technical layer is clean: static HTML, no client framework, valid schema, self-referential canonicals, a nine-URL sitemap, zero axe violations, zero broken links, and zero layout shift.

The remaining work is launch configuration and measurement, not implementation. Replace the placeholders, deploy, verify the properties, submit the sitemap, and re-run the audits against the live host. After that, the site’s progress will be determined by the quality of its query-page fit and the authority it earns — the two things a local audit cannot prove.

The project also has a clear boundary, which is rare in fan SEO: it knows what it will not cover. That boundary is the brand promise, and it is the reason the site can be trusted by the readers it is built for.

---

## Appendix A: Page inventory

| # | URL | Type | Words | FAQ | Schema |
| --- | --- | --- | ---: | ---: | --- |
| 1 | `/` | Brand landing | Landing | 3 | FAQPage |
| 2 | `/the-empyrean-series/` | Pillar | 1,591 | 5 | FAQPage + Article |
| 3 | `/fourth-wing/` | Book guide | 1,400 | 5 | FAQPage + Book |
| 4 | `/iron-flame/` | Book guide | 1,321 | 5 | FAQPage + Book |
| 5 | `/onyx-storm/` | Book guide | 1,156 | 5 | FAQPage + Book |
| 6 | `/empyrean-series-reading-order/` | How-to | 980 | 5 | FAQPage + Article |
| 7 | `/about/` | Trust | Utility | 3 | AboutPage + FAQPage |
| 8 | `/contact/` | Trust | Utility | 3 | ContactPage + FAQPage |
| 9 | `/privacy-policy/` | Trust | Utility | 0 | WebPage |
| 10 | `/404.html` | Error | Error | 0 | Global graph only, noindex |

## Appendix B: Source map

| Concern | File |
| --- | --- |
| Site identity, books, navigation, related links | `src/data/site.ts` |
| Content schema | `src/content.config.ts` |
| Editorial content | `src/content/pages/*.mdx` |
| Route wrappers | `src/pages/*.astro` |
| Base layout and font preloads | `src/layouts/BaseLayout.astro` |
| Article template and schema | `src/layouts/ArticleLayout.astro` |
| Trust-page template | `src/layouts/PageLayout.astro` |
| Metadata | `src/components/SEO.astro` |
| JSON-LD graph | `src/components/Schema.astro` |
| Design tokens and article styles | `src/styles/global.css` |
| Sitemap and trailing-slash config | `astro.config.mjs` |
| Robots output | `src/pages/robots.txt.ts` |
| Deployment headers/redirects | `netlify.toml` |
| Content audit | `scripts/audit-content.mjs` |
| HTML audit | `scripts/audit-html.mjs` |
| Accessibility audit | `scripts/audit-axe.mjs` |

## Appendix C: Related documents

- [`README.md`](../README.md) — setup, scripts, deployment, limitations
- [`docs/keyword-research.md`](./keyword-research.md) — autocomplete evidence, keyword map, cannibalization rules
- [`docs/seo-checklist-log.md`](./seo-checklist-log.md) — per-page checks, command results, pass/partial matrix
