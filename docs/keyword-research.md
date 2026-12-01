# Keyword Research and Page-Level Keyword Map

**Site:** Empyrean Club — an independent fan guide to the first three books of *The Empyrean* by Rebecca Yarros
**Research date:** December 1, 2026
**Target locale:** English (United States)
**Scope:** *Fourth Wing*, *Iron Flame*, and *Onyx Storm* only
**Implementation:** Astro 7 static site, five editorial pages plus a brand home page and three trust pages

> **Search-volume caveat.** No paid keyword-volume tool was used for this project. The evidence below comes from Google Autocomplete suggestions captured on December 1, 2026, plus a manual review of the result types that appear for each query. Autocomplete is a query-suggestion tool, not a demand estimate. Treat the priority labels in this document as directional editorial judgments, not as measured search volume.

## 1. Research questions

The keyword plan had to answer five practical questions:

1. Which queries can a new, unlinked fan site realistically target without competing directly with Amazon, Goodreads, Wikipedia, Reddit, or the publisher?
2. Which queries belong to the series as a whole, which belong to a single book, and which belong to reading order?
3. Which high-demand queries are out of scope because they require speculation, spoilers, or content the brief excludes?
4. How can five editorial pages cover the topic without two pages targeting the same primary intent?
5. What should each page do after the reader finishes it?

## 2. Method

1. **Seed generation.** Start with the official series name and the three book titles. Add modifier seeds: `book`, `summary`, `order`, `characters`, `trigger warnings`, and `reading order`.
2. **Autocomplete capture.** Query the unauthenticated Google Autocomplete endpoint (`client=firefox`, `hl=en`, `gl=us`) for each seed and record the suggestions verbatim.
3. **Intent review.** Read the suggestion set as a cluster. A query is informational if it asks what a book is about, commercial-investigation if it asks whether a book is worth reading, and navigational if it names the site or author.
4. **Scope filter.** Remove queries about later books, adaptations, merchandise, piracy, or fan theories. The site must not create a page it cannot support with verified, in-scope information.
5. **One primary keyword per page.** Assign the closest exact-match phrase to a single URL. Supporting variants become secondary keywords or natural body copy.
6. **Cannibalization check.** Compare every primary and secondary phrase across the five editorial pages. Where two pages need the same concept, give one page the query and make the other page support it with a link and a different angle.
7. **Placement check.** Confirm the primary keyword appears in the title, meta description, URL, first 100 words, and at least one H2. The build-time content audit enforces the last two.

## 3. Autocomplete evidence

The suggestions below are trimmed for readability. They are listed in the order Google returned them on the research date.

| Seed | Autocomplete suggestions observed | What it supports | Scope decision |
| --- | --- | --- | --- |
| `fourth wing` | fourth wing, fourth wing series, fourth wing cast, fourth wing book 4, fourth wing tv show, fourth wing books, fourth wing characters, fourth wing graphic novel, fourth wing movie | Strong awareness around the first book; character demand is real; adaptations and book 4 dominate the tail | Target the book guide and characters; exclude cast, TV, film, graphic novel, and book 4 |
| `fourth wing book` | fourth wing book 4, fourth wing books, fourth wing books in order, fourth wing book 2, fourth wing book series, fourth wing book 3, fourth wing book 1 | Readers search for the next book and for order immediately after the first book | Support with the book page and reading-order links; do not build a separate order page per book |
| `iron flame` | iron flame, iron flame series, iron flame book, iron flame spicy chapters, iron flame summary, iron flame characters, iron flame dramatized audiobook, iron flame page count, iron flame bonus chapters, iron flame paperback | Summary, characters, and spice are established reader questions | Target summary, comparison, and content notes; exclude audiobook, page count, and paperback shopping intent |
| `iron flame book` | iron flame book, iron flame book series, iron flame book 4, iron flame book order, iron flame book 1, iron flame book 2, iron flame book 3, iron flame book summary, iron flame book cover, iron flame book near me | The exact `book summary` modifier appears; order and cover queries are secondary | Keep `iron flame book summary` as the primary; cover and “near me” are retail intent and out of scope |
| `onyx storm` | onyx storm book, onyx storm paperback, onyx storm ending, onyx storm summary, onyx storm release date, onyx storm wing and claw edition, onyx storm series, onyx storm ending explained, onyx storm map, onyx storm book 4 | Summary and release date are strong; “ending explained” is a spoiler-first query | Target summary, release date, and content notes; do not optimize for “ending explained” as an entry query |
| `onyx storm book` | onyx storm book, onyx storm book 4, onyx storm book series, onyx storm book 1, onyx storm book paperback, onyx storm books in order, onyx storm book summary, onyx storm book series in order, onyx storm book cover, onyx storm book release date | Confirms the book-summary and series-order modifiers | Primary stays `onyx storm book summary`; order intent routes to the reading-order page |
| `the empyrean series` | the empyrean series, the empyrean series book 4, the empyrean series by rebecca yarros, the empyrean series in order, the empyrean series tv show, the empyrean series threshing day, the empyrean series book 5 release date, the empyrean series special edition, the empyrean series book 1, the empyrean series characters | The exact series name is a real query; author and order modifiers are common | Own the exact series phrase on the pillar page; exclude book 4, book 5, TV, and special-edition shopping |
| `empyrean series` | empyrean series, empyrean series book 4, empyrean series book 4 release date, empyrean series order, empyrean series tv show, empyrean series release dates, empyrean series characters, empyrean series map, empyrean series threshing day, empyrean series special edition | Confirms `empyrean series order` and `release dates`; the tail is heavily future-book and adaptation led | Pillar covers the series and release dates; reading order owns the order query; future books are excluded |
| `empyrean series reading order` | empyrean series reading order, empyrean series book order, empyrean series book list, rebecca yarros empyrean series reading order, summarize the empyrean series reading order books and lore, what book series to read next | Exact-match reading-order intent is clear and narrow | Dedicated reading-order page; this is its primary keyword |
| `empyrean books` | empyrean books, empyrean books in order, empyrean books release dates, empyrean books 4 and 5, empyrean books rebecca yarros, empyrean books series, empyrean books special edition, empyrean books map, empyrean books hardcover, empyrean books sprayed edges | Order and release-date intent recur; special editions are retail intent | Use `empyrean books publication order` as a secondary; exclude special editions and sprayed edges |

### What the evidence changed

- **“Summary” is the right modifier for book pages.** Each book returned a `summary` variant in autocomplete, while the bare title returned a mix of adaptation, cast, and shopping intent. The book pages therefore target `<book> book summary`, not the bare title.
- **Reading order deserves its own URL.** The exact query `empyrean series reading order` returned a coherent cluster (`book order`, `book list`, `by Rebecca Yarros`). Folding that into the pillar would weaken both pages.
- **Content notes are a real differentiator.** `trigger warnings`, `spicy chapters`, and `spice level` appeared across the book queries. These are handled as secondary terms and on-page sections, not as thin standalone pages.
- **The most visible tail is out of scope.** Book 4, book 5, TV/film, graphic novel, special editions, and “ending explained” appear repeatedly. They are deliberately excluded because the brief limits the site to the first three books and the site cannot verify future publication news.

## 4. Keyword map

Each editorial page has one primary keyword and three secondary keywords. Trust pages use short navigational labels rather than volume-led targets.

| Page | URL | Primary keyword | Secondary keywords | Intent | Priority | Word target |
| --- | --- | --- | --- | --- | --- | --- |
| Home | `/` | Empyrean Club (brand) | Empyrean series guide; Fourth Wing, Iron Flame, Onyx Storm; reading order | Brand / navigational | Support | Landing page, no minimum |
| Series pillar | `/the-empyrean-series/` | the empyrean series | empyrean series books; how many books in the empyrean series; rebecca yarros empyrean series | Informational | High | 1,200–1,600 |
| Fourth Wing | `/fourth-wing/` | fourth wing book summary | fourth wing summary; fourth wing characters; fourth wing trigger warnings | Informational / commercial investigation | High | 800–1,400 |
| Iron Flame | `/iron-flame/` | iron flame book summary | iron flame vs fourth wing; iron flame trigger warnings; do you need to read fourth wing before iron flame | Informational / commercial investigation | High | 800–1,400 |
| Onyx Storm | `/onyx-storm/` | onyx storm book summary | onyx storm release date; onyx storm trigger warnings; onyx storm vs iron flame | Informational / commercial investigation | High | 800–1,400 |
| Reading order | `/empyrean-series-reading-order/` | empyrean series reading order | empyrean series order; what order to read fourth wing; empyrean books publication order | Informational / how-to | High | 800–1,400 |
| About | `/about/` | about Empyrean Club | Empyrean Club editorial policy; Empyrean Club author | Navigational / trust | Utility | No minimum |
| Contact | `/contact/` | contact Empyrean Club | Empyrean Club corrections; Empyrean Club email | Navigational / trust | Utility | No minimum |
| Privacy policy | `/privacy-policy/` | Empyrean Club privacy policy | Empyrean Club cookies; Empyrean Club contact data | Trust | Utility | No minimum |

### Implemented word counts

| Page | Words | Target | Result |
| --- | ---: | --- | --- |
| Series pillar | 1,591 | 1,200–1,600 | Pass |
| Fourth Wing | 1,400 | 800–1,400 | Pass |
| Iron Flame | 1,321 | 800–1,400 | Pass |
| Onyx Storm | 1,156 | 800–1,400 | Pass |
| Reading order | 980 | 800–1,400 | Pass |

Word counts exclude frontmatter, MDX imports, and HTML tags. They include headings, FAQ copy, and spoiler-section text. The count is produced by `npm run audit:content`.

## 5. Page-by-page rationale

### Home — brand and entry point

**Primary label:** Empyrean Club (brand)
**Job:** Explain what the site is, establish the spoiler-safe promise, and route readers to the reading order or a book guide.

The home page does **not** try to own `the empyrean series`. That phrase belongs to the pillar. The home title uses the brand plus the three book titles, which is how a new visitor is most likely to recognize the site in a search result. The homepage FAQ answers series-level questions, but the detailed answers live on the pillar.

### Series pillar — `the empyrean series`

**Job:** Answer “what is this series, how many books are there, who is it for, and where do I start?” in one place.

This is the head-term page. It covers the world, the three books, reader fit, content notes, and the official series name. It links to every book guide and to the reading order. It does not reproduce publisher synopses or wiki text, and it does not speculate about later books.

### Book pages — `<book> book summary`

**Job:** Help a reader decide whether to start or continue the series without spoiling the book.

Each book page targets its own exact `book summary` phrase, then supports that intent with a spoiler-free summary, character context, themes, content warnings, an optional spoiler section, and an FAQ. The pages share a template but not a primary keyword.

- **Fourth Wing** owns the entry point. Its secondary terms cover the summary variant, characters, and content warnings.
- **Iron Flame** owns the “what changes in book two” angle and the comparison with book one.
- **Onyx Storm** owns the third-book release date and the comparison with *Iron Flame*.

“Ending explained” is intentionally not a target. A reader searching for the ending usually wants the twist immediately, which conflicts with the site’s spoiler-first contract. The spoiler content still exists, but it sits behind a labeled `<details>` element and is not used as the page’s search promise.

### Reading order — `empyrean series reading order`

**Job:** Give the sequence, the release dates, and the reasons not to read out of order.

This page owns the order cluster. It is deliberately shorter than the pillar and more direct: the answer appears immediately, followed by a table, a “why order matters” section, and common questions. It links back to the pillar for worldbuilding and to each book for summaries.

### Trust pages — brand and utility

**Job:** Make the site accountable.

About, Contact, and Privacy are not volume pages. They use brand and trust labels (`about Empyrean Club`, `contact Empyrean Club`, `Empyrean Club privacy policy`) so the site’s ownership, corrections process, and data practices are easy to find. They link back to the editorial pages and are included in the sitemap.

## 6. Cannibalization control

The risk on a five-page site is not that two pages use the same word. It is that two pages promise the same answer to the same query. The rules below keep that from happening.

| Query cluster | Owner | Supporting use elsewhere | Guardrail |
| --- | --- | --- | --- |
| `the empyrean series` | Series pillar | Home uses the brand and book titles; book pages use their own titles | No other page uses the exact phrase as its primary keyword or title lead |
| `empyrean series reading order` | Reading order | Pillar and book pages link with “reading order” anchors | Only the reading-order page uses the exact phrase in its title, H1, and URL |
| `fourth wing book summary` | Fourth Wing | Home and pillar mention the book; reading order lists it | No second summary page; character and content-note questions stay on the book page |
| `iron flame book summary` | Iron Flame | Pillar and reading order mention the book | No separate “Iron Flame characters” or “Iron Flame warnings” page |
| `onyx storm book summary` | Onyx Storm | Pillar and reading order mention the book | No separate release-date page; the date is a section on the book page |
| `how many empyrean books` | Series pillar | Reading order answers the count in sequence context | Pillar owns the definition and the three-book scope; reading order links to it |
| `empyrean series order` | Reading order | Pillar lists the books in order as a table | Pillar lists; reading order explains and owns the sequence query |
| `empyrean series spicy` | Home FAQ and book content notes | Book pages expand the answer by title | No standalone “spice level” page; the answer differs by book |
| Brand and trust terms | About, Contact, Privacy | Footer and author box link to them | No editorial page competes for `contact` or `privacy policy` |

### Deliberate overlap

Two overlaps are intentional and documented:

1. **The pillar lists the books; the reading order explains the sequence.** A reader who lands on either page should be able to see the order. The pillar’s list is a table of contents for the series; the reading-order page is the dedicated answer and owns the query.
2. **The pillar and reading order both mention how many books exist.** The pillar answers “what is in scope,” while the reading order answers “where does the count put me in the sequence?” The answers are consistent, and the pages cross-link rather than compete.

These overlaps are monitored after launch through Search Console’s query-page report. If Google consistently ranks the wrong page for a query, the fix is to adjust the title/H1 of the supporting page, not to add another article.

## 7. Intent-to-format mapping

| Reader intent | Example query | Page that serves it | Format | Next step |
| --- | --- | --- | --- | --- |
| Understand the series | the empyrean series | Pillar | Explainer with fact file, book table, reader-fit section, FAQ | Reading order or first book |
| Decide whether to start | fourth wing book summary | Fourth Wing | Spoiler-free summary, characters, themes, warnings, verdict | Iron Flame |
| Continue the series | iron flame book summary | Iron Flame | Recap of what changes, warnings, verdict | Onyx Storm |
| Catch up before book three | onyx storm book summary | Onyx Storm | Setup, release details, warnings, spoiler section | Reading order or series hub |
| Avoid reading out of order | empyrean series reading order | Reading order | Direct answer, table, why-order section, FAQ | First book |
| Check content safety | fourth wing trigger warnings | Book page content-notes section | Plain-language notes and a heat-scale explanation | Book page verdict |
| Verify the site | about Empyrean Club | About | Author, editorial policy, spoiler policy, disclosure | Contact |
| Send a correction | contact Empyrean Club | Contact | Form, email, response expectations | Privacy |

## 8. Queries deliberately not targeted

| Excluded cluster | Why it is excluded |
| --- | --- |
| Book 4 / book 5 release dates | Outside the three-book scope; future publication news is speculative and belongs to the official author page |
| TV, film, cast, graphic novel | Outside the book scope; the site has no verified adaptation reporting |
| “Ending explained” as an entry query | Spoiler-first intent conflicts with the site’s spoiler-safe promise; the spoiler sections are labeled, not optimized as landing pages |
| Read online free, PDF, EPUB, audiobook downloads | Piracy or retail intent; not appropriate for a fan guide |
| Merchandise, special editions, sprayed edges, “near me” | Shopping intent outside the brief |
| Fan theories, ships, “who ends up with whom” | Speculative and out of scope |
| Author biography beyond publishing facts | Thin unless properly sourced; the About page covers the site owner, not a biography of the author |
| “Fourth Wing age rating” as a standalone page | Answered in the book FAQ and content notes; a separate page would be thin and cannibalize the book guide |

## 9. On-page placement rules

The content schema and the build-time audit enforce the basics:

- Title: one per page, frontmatter maximum 70 characters; every rendered title is 52 characters or fewer.
- Meta description: 150–160 characters in the audit target; every page is 150–157.
- H1: exactly one per page.
- Primary keyword: in the first 100 words and in at least one H2 on every editorial page.
- URL: short, hyphenated, trailing slash, no dates or stop-word padding.
- FAQ: at least three visible question/answer pairs; every editorial page has five.
- Internal links: 3–5 unique links in the body of every editorial page.
- External links: 2–3 unique authoritative links per editorial page, pointing to the official author pages or the publisher.
- Schema: `Article` on the pillar and reading order, `Book` on the three book pages, `FAQPage` wherever an FAQ is visible.

## 10. Measurement plan

There is no ranking guarantee, and the site has not been deployed. After launch:

1. **Verify the property** in Google Search Console and Bing Webmaster Tools, then submit `sitemap-index.xml`.
2. **Baseline the query-page map.** For each target query, record which URL receives impressions. A mismatch is the first cannibalization signal.
3. **Watch CTR before position.** A page ranking in positions 4–10 with a low CTR usually needs a title and description rewrite, not more words.
4. **Review the “how many books” and “reading order” queries together.** These are the two most likely overlap points.
5. **Refresh on official changes.** If the author page changes a release detail, update the affected book page, the pillar, and the reading order in the same pass.
6. **Do not chase excluded queries.** A surge in “book 4” impressions is not a reason to break the three-book scope; it is a reason to keep the official-page link prominent.

## 11. Limitations

- **No volume data.** The priority order is based on exact-match autocomplete presence, intent clarity, and scope fit. It is not a revenue or traffic forecast.
- **Autocomplete is personalized and volatile.** Results can vary by location, account state, and date. The evidence table is a snapshot, not a permanent ranking.
- **SERP layouts change.** AI overviews, featured snippets, and shopping units can change the click opportunity for informational queries. The site is written to be extractable (direct answers, tables, FAQs) but cannot control the layout.
- **New-domain authority is unknown.** The site has no backlink profile and no Search Console history. Competitive difficulty is therefore unmeasured.
- **The custom domain is not configured.** Canonicals and sitemap URLs use the Vercel production host `https://empyrean-club-theta.vercel.app` until a branded domain is attached.
- **Trust-page labels are not volume targets.** They exist for clarity and accountability, not to compete for commercial keywords.

## 12. Revision log

| Date | Change |
| --- | --- |
| 2026-12-01 | Initial autocomplete capture, SERP intent review, keyword map, and cannibalization rules |
| 2026-12-01 | Reduced every editorial page from four secondary keywords to three to match the brief; tightened the content schema to a maximum of three |
| 2026-12-01 | Added navigational keyword labels to About, Contact, and Privacy for consistent metadata |
| 2026-12-01 | Re-ran the content audit after the keyword changes; all five editorial pages pass |
