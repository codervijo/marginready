# Growth Log — marginready.com

> **What this file is for:** an honest, append-only log of growth experiments
> on this site — what was tried, what was measured, what happened. The data
> source is GSC; this file narrates *why*. Future-you (or future-Claude)
> reads this when deciding what to try next, both on this site and on
> related sister sites.

## How to use this (workflow — re-read this when you forget)

**Add an entry whenever you do something growth-relevant.** That includes:
shipping new content, structural SEO changes (sitemap, schema, redirects,
internal linking), tech changes that affect crawl/indexing, marketing
pushes, backlink campaigns. *Not* every code commit — just things you'd
want to point at when GSC numbers move (or fail to).

**Each entry is a hypothesis you can be wrong about.** Commit to a
measurable KPI and an observation window before acting — otherwise "did
this work?" is just a feeling.

### Lifecycle of one entry

1. **Day of action** — append a new dated H2 with `Status: active`, the
   hypothesis, the KPI you'll watch, current baseline numbers, what you
   did, and the date to review (default: today + 28 days, matching GSC's
   reporting window).
2. **Review day** — pull current GSC numbers, compute delta vs baseline.
   Fill in **Result** and **Learning**. Set **Status** to `shipped` (worked,
   keep going), `failed` (didn't pay off, abandon), or extend the review
   another window if results are ambiguous.
3. **Never rewrite older entries.** Wrong hypotheses are the most valuable
   data — they tell you what NOT to repeat on the next site. Append, don't
   edit.

### Where to get the numbers

```bash
cd ~/work/projects/sites/portfolio && uv run portfolio project seo marginready.com
```

That prints the GSC 28d row (impressions / clicks / CTR / position), sitemap
state, and per-URL coverage from the URL Inspection API in one pass. Add
`--refresh` to force fresh URL inspections rather than the cache.

For the whole fleet at once, `uv run portfolio fleet seo`. Or pull from
https://search.google.com/search-console directly.

> **Note (2026-07-31):** this used to read `make run ARGS="gsc sync"`. That
> command no longer exists — GSC moved under `project seo` / `fleet seo`. If the
> command above stops resolving too, check `uv run portfolio --help` rather than
> assuming the data source is gone.

### Format

```
## YYYY-MM-DD — <one-line hypothesis or action>
- **Status:** active | testing | shipped | failed | abandoned
- **Hypothesis:** <what you're betting will work — only on initial / new-bet entries>
- **KPI:** <what GSC metric / query / page>
- **Baseline:** <numbers at start>
- **Action:** <what was done; 1-2 lines>
- **Result:** <numbers after window; "TBD — review YYYY-MM-DD" until then>
- **Learning:** <why it worked / didn't; what to try next; "TBD" until reviewed>
```

---

## 2026-05-28 — TikTok Shop sellers are starved for profit tooling and congregate in…
- **Status:** abandoned *(reviewed 2026-07-31 — never executed; see Learning)*
- **Hypothesis:** TikTok Shop sellers are starved for profit tooling and congregate in high-traffic communities (r/TikTokShop, Facebook seller groups) where pricing and "am I actually making money" questions draw hundreds of comments. By posting genuinely useful breakdowns of TikTok fees and real-profit math — not ads — and offering a free beta to the first 50 sellers, MarginReady earns trust and signups cheaply. Once sellers connect their accounts and enter COGS, the accumulated history and setup create switching costs, turning free beta users into a sticky paid base and a credible source of case-study wins that fuel further organic distribution.
- **KPI:** any GSC traffic — clicks, impressions, indexed-page count
- **Baseline:** 0 clicks / 0 impressions (just deployed)
- **Action:** project scaffolded via `portfolio new bootstrap`; first deploy pending. After deploy: verify in GSC as `sc-domain:marginready.com` and submit the sitemap.
- **Result:** Reviewed 2026-07-31 (36 days past the 2026-06-25 review date).
  **0 clicks / 0 impressions** over GSC's 28d window — unchanged from baseline.
  Coverage: 1 of 5 URLs indexed (20%); only `/` is `submitted_indexed`. Sitemap
  submitted and OK, but last fetched by Google 6 weeks ago.
- **Learning:** **This entry was not reviewable, and that is the finding.** The
  hypothesis was about *community distribution* — posting fee/profit breakdowns
  in r/TikTokShop and Facebook seller groups and offering a free beta. The Action
  line records something else entirely: "project scaffolded, deploy pending." The
  community posting was never done. So the 0 impressions is **not** evidence
  against the hypothesis; it is evidence that nothing was ever shipped to test
  it. The KPI chosen (GSC impressions) also didn't match the hypothesis —
  Reddit/Facebook distribution would show up as referral traffic, not search
  impressions.
  Two process fixes for future entries: (1) an entry's **Action must be the thing
  the Hypothesis bets on**, or it cannot be reviewed — if the action changes,
  close the entry and open a new one; (2) the **KPI must be able to observe the
  channel** the hypothesis names. Marked `abandoned` rather than `failed`
  because an untested bet has not lost — the community-distribution idea remains
  open and unevaluated. What actually shipped instead was SEO content, logged
  separately on 2026-07-30.
- **Status update (2026-07-31):** `active` → `abandoned` (superseded, never executed)

## 2026-07-30 — 0 impressions is a content-supply problem, not a technical one
- **Status:** active
- **Hypothesis:** The site has had ~0 impressions since launch not because of a
  crawl/index defect but because it had exactly **one** page targeting real
  search demand (`/tiktok-shop-fee-calculator/`), and that page was an **orphan**
  — zero inbound internal links, discoverable only via sitemap. Adding a cluster
  of 5 interlinked seller-money pages (2 calculators, 2 guides, 1 hub) and fixing
  the internal-link graph should produce first impressions within one crawl
  cycle, because the fee calculator already proved the format and the queries are
  high-intent commercial ones a 5-page site can plausibly reach.
- **KPI:** GSC impressions (primary), indexed-page count (secondary), clicks
  (tertiary — expected to lag impressions by a cycle)
- **Baseline (GSC sync 2026-07-13):** 0 clicks, 0 impressions. Coverage: `/`
  `submitted_indexed` (last crawl 2026-07-03); `/cogs/`, `/connect/`,
  `/dashboard/` all `url_is_unknown_to_google` (never crawled).
  `/tiktok-shop-fee-calculator/` absent from coverage entirely — it shipped after
  Google's last sitemap download (2026-06-19) and was never IndexNow-submitted.
- **Action:**
  - Diagnosed the orphan: nothing on the site linked to the fee calculator; nav
    was Connect / COGS / Dashboard only.
  - Shipped 5 new indexable pages — `/tools/` (hub), `/tiktok-shop-break-even-calculator/`,
    `/tiktok-shop-roas-calculator/`, `/tiktok-shop-payout-schedule/`,
    `/why-tiktok-shop-payout-is-less-than-sales/` (674–817 words each, FAQPage /
    WebApplication / Article JSON-LD).
  - Fixed the link graph: site-wide footer nav links every content page, homepage
    gained a "Free calculators" section, tools cross-link each other. No content
    page is now more than one click from any other.
  - `noindex, follow` + sitemap exclusion on `/cogs/`, `/connect/`, `/dashboard/`
    (mock-data prototype screens, 69–298 words, zero search intent).
  - Scoped the "Frontend prototype · mock data" footer to the app screens only —
    it was appearing on the public calculator page.
  - Fixed `/connect` → `/connect/` on the homepage (redirect hop).
  - Sitemap goes 5 URLs → 7, all indexable.
- **Result:** Reviewed 2026-09-18 (22 days past the 2026-08-27 review date), via
  `portfolio project seo marginready.com`. GSC 28d: **267 impressions**
  (baseline 0), **0 clicks**, 0.0% CTR, avg position **47.5**. Coverage **5 of
  7 indexed (71%)** (baseline 1 of 5): `/`, `/tiktok-shop-fee-calculator/`,
  `/tiktok-shop-roas-calculator/`, `/tiktok-shop-payout-schedule/`,
  `/why-tiktok-shop-payout-is-less-than-sales/` all `submitted_indexed`, and
  recently crawled (3h to 2w ago). Still `url_is_unknown_to_google`: `/tools/`
  and `/tiktok-shop-break-even-calculator/`. The sitemap was last fetched 3
  months ago.
- **Learning:** **Hypothesis confirmed on impressions.** The count went from 0 to
  267 within one window, and 4 of the 5 newly indexed URLs are content pages
  that were unknown to Google before. That points at supply plus the link graph,
  not technical SEO. Google still hasn't re-fetched the sitemap, so discovery
  came through links, which backs up the 2026-07-31 finding. The operator also
  reports better views after the change. Clicks are still 0: position 47.5 is
  page 5, so the pages are being seen but don't rank high enough to get clicks.
  The next bottleneck is ranking, not discovery. Open question: why are
  `/tools/` and the break-even calculator still undiscovered when the footer
  links to them site-wide? Check before adding more pages. This review didn't
  pull per-page or per-query impression splits.
- **Status update (2026-09-18):** `active` → `shipped`

## 2026-07-31 — pre-deploy baseline: the orphan diagnosis is confirmed by GSC
- **Status:** testing
- **KPI:** GSC per-URL coverage state (does Google know a URL exists at all),
  plus impressions / clicks as the downstream measure
- **Baseline (fresh read, `portfolio project seo marginready.com`, 2026-07-31):**
  - **0 impressions, 0 clicks** (GSC 28d) — unchanged since launch.
  - Coverage **1 of 5 indexed (20%)**. `/` is `submitted_indexed`, crawled 4d ago.
  - `/cogs/`, `/connect/`, `/dashboard/` — `url_is_unknown_to_google`.
  - **`/tiktok-shop-fee-calculator/` — `url_is_unknown_to_google`.**
  - Sitemap submitted and `OK`, but **last fetched by Google 6 weeks ago**.
  - Fleet grade: 🌱 *unproven — young, no traffic yet (nothing else wrong)*; no
    blockers detected.
- **Action:** measurement only — no site change. Taken deliberately *before*
  deploying the 2026-07-30 content cluster (still uncommitted in the working
  tree) so there is a clean pre/post boundary.
- **Result:** The fee calculator has been live and listed in the sitemap since
  ~2026-07-20 and Google **still does not know it exists** 11 days later. Google
  has not re-fetched the sitemap in 6 weeks. This is direct confirmation of the
  2026-07-30 diagnosis: with **zero inbound internal links**, sitemap-only
  discovery did not work — the page was invisible, not merely unranked.
- **Learning:** Two things worth carrying to every other site in the portfolio:
  1. **A sitemap entry is not a discovery mechanism.** Google fetched this
     sitemap once and then not again for 6 weeks. On a low-authority domain,
     crawl scheduling follows links; a URL reachable only from a stale sitemap
     can sit undiscovered indefinitely. Internal links are what actually get a
     page crawled.
  2. **`url_is_unknown_to_google` and "ranks badly" are completely different
     failures** with completely different fixes, and the 0-impressions number
     looks identical for both. Always read per-URL coverage before concluding a
     page "isn't ranking" — it may never have been seen. Checking this earlier
     would have caught the orphan within days of the calculator shipping instead
     of 11 days later.
  This also means the 2026-07-30 cluster is testing **two** changes at once
  (more pages + a real link graph). If impressions arrive, the link-graph fix is
  the more likely cause of *discovery*, and content supply the cause of any
  *breadth* in queries — worth separating when reading the results.
- **Review:** 2026-08-28 (28d), and re-check coverage ~7 days after deploy — the
  fast signal is URLs flipping off `url_is_unknown_to_google`, which should move
  well before impressions do.
- **Review result (2026-09-18):** The fee calculator is now `submitted_indexed`,
  crawled about 2 weeks ago. It had been `url_is_unknown_to_google` at baseline.
  Its sitemap entry wasn't the cause: the sitemap was still last fetched about 3
  months ago. That confirms the link-graph diagnosis. See the 2026-07-30 entry
  for the full numbers.

## 2026-09-18 — v1.C: capture the FBT queries already landing on the fee calculator
- **Status:** shipped for FBT; COGS half abandoned, untested *(re-reviewed 2026-12-30; see Re-review)*
- **Hypothesis:** GSC shows FBT-intent queries ("fulfilled by tiktok calculator",
  "tiktok fbt calculator", "tiktok (fbt calculator)") matched to
  `/tiktok-shop-fee-calculator/` at positions 54–75, a page that only mentions FBT
  in passing. A dedicated FBT calculator page should earn impressions for those
  queries at a better position than the fee calculator gets. A COGS guide targets
  the one input the product itself asks for.
- **KPI:** impressions + average position for queries containing "fbt" or
  "fulfilled by tiktok" (any page), and first impressions for
  `/tiktok-shop-fbt-fee-calculator/` and `/how-to-calculate-cogs-tiktok-shop/`.
  Pull with `portfolio.gsc.query_with_dims(..., dimensions=['query','page'])`.
- **Baseline (GSC 28d, 2026-09-18):** site 267 impressions / 0 clicks / pos 47.5.
  FBT-intent queries, all on the fee calculator: 3 imp @ 74.7, 2 imp @ 62.5,
  1 imp @ 54.0. COGS queries: none visible (most of the site's impressions come
  from queries GSC anonymizes).
- **Action:** shipped `/tiktok-shop-fbt-fee-calculator/` (chargeable-weight rule,
  storage after the 60 free days, return handling, comparison with self-shipping;
  dollar rates are user inputs because TikTok's rate card changed 3× in 2026) and
  `/how-to-calculate-cogs-tiktok-shop/` (landed-cost calculator). Both are linked
  from the footer, `/tools/`, and each other. Replaced stale January FBT figures
  on the fee calculator with a link to the new page.
- **Manual GSC step (2026-09-18):** operator resubmitted `sitemap-index.xml` and
  requested indexing for `/tools/`, `/tiktok-shop-break-even-calculator/`, and both
  new pages. Right after: all 4 still `url_is_unknown_to_google`; GSC still shows
  the sitemap as last fetched 3 months ago.
- **IndexNow ping (2026-09-18):** submitted 6 URLs (both new pages, `/tools/`,
  the break-even, fee, and payout pages) via `portfolio.indexnow.submit_urls`; key
  verified live. Reaches Bing/Yandex/Naver/Seznam/Yep only, **not Google**. Google's
  Indexing API only covers JobPosting/BroadcastEvent pages and the portfolio GSC scope
  is read-only, so Google requests stay a manual Search Console step.
- **Result:** Reviewed 2026-10-23 (7 days late). The `lamill project seo --refresh` run
  and the `gsc.query_with_dims` pull used GSC's 28d window, 2026-09-23 → 10-20, which falls
  entirely after the 09-18 deploy. Saved as `docs/gsc-queries-1023.csv`.
  - `/tiktok-shop-fbt-fee-calculator/` and `/how-to-calculate-cogs-tiktok-shop/`:
    **0 impressions.** Both are still `url_is_unknown_to_google` 5 weeks after shipping
    and after the manual index request.
  - FBT-intent queries: **none in the 28d table on any page** (baseline: 6 imp across
    3 queries, all on the fee calculator, @ 54–75). The 90d table still shows them on the
    fee calculator only, so those impressions predate 09-23.
  - COGS queries: none visible.
  - `/tools/`: still `url_is_unknown_to_google`. `/tiktok-shop-break-even-calculator/`:
    **now `submitted_indexed`**, crawled ~4d ago. This is the first of the 4 requested URLs
    to be discovered.
- **Learning:** **The hypothesis has not been tested, because Google never found the
  pages.** An unindexed page can't earn impressions, so 0 says nothing about whether a
  dedicated FBT page outranks the fee calculator (the same trap as 2026-05-28). The
  FBT queries leaving the fee calculator are probably explained by v1.E removing that
  page's FBT figures. That fits the timing but isn't proven. What happens next depends on
  discovery, which the v1.F review (2026-10-27) tracks. Break-even being indexed after
  the v1.F links went live is the first sign those links work. Re-review 2026-11-20. If
  both pages are still unknown then, close this entry as `abandoned` (untested), not
  `failed`.
- **Re-review (2026-12-30, 40 days late; GSC 2026-11-29 → 12-27, `docs/gsc-queries-1230.csv`):**
  - FBT page: discovered 2026-11-16, indexed. **55 imp / 0 clicks / pos 35.9.** Queries naming
    FBT or "fulfilled by tiktok": 10 imp @ 47.0 across 5 queries, all on this page (baseline
    6 imp @ 67.2, all on the fee calculator).
  - COGS page: still `url_is_unknown_to_google` 15 weeks after shipping. 0 impressions.
- **Re-review learning:** The FBT bet held in direction: the dedicated page took over the intent
  and ranks higher than the fee calculator did. The counts are tiny and the queries differ from
  the baseline ones, so the size of the gain isn't reliable. The COGS bet was never tested. "tiktok
  shop landed cost calculator" (the COGS page's topic) shows `/tools/` (13 imp @ 33.8) and the fee
  calculator (3 @ 4.3) instead, so there is some demand for the page if Google finds it.
- **Status update (2026-12-30):** `testing` → `shipped` (FBT) / `abandoned` (COGS, untested)

## 2026-09-18 — v1.B.1: strengthen the payout schedule page (best position on the site)
- **Status:** shipped *(reviewed 2026-10-23)*
- **Hypothesis:** `/tiktok-shop-payout-schedule/` is the site's strongest page
  (121 imp @ 28.7 over 28d) but ranks ~46 for its head query "tiktok shop payout".
  It had no tool, no worked examples, and its FAQPage schema had no visible FAQ
  (a mismatch). Adding a payout-date estimator, worked timelines, a late-payout
  checklist, and a visible FAQ should improve average position and widen the
  long-tail queries it's shown for ("when does tiktok shop pay you", "payout time").
- **KPI:** page avg position + impressions (28d); position for "tiktok shop payout";
  count of distinct queries matched to the page.
- **Baseline (GSC 2026-09-18):** 28d: 121 imp / 0 clicks / pos 28.7. 90d queries:
  "tiktok shop payout" 29 imp @ 45.7; "when does tiktok shop pay you" 2 @ 45.0;
  "tiktok shop payout time" 1 @ 40.0; "when do you get paid from tiktok shop" 1 @ 37.0;
  "tiktok affiliate payout schedule" 1 @ 53.0; "tiktok withdrawal processing time" 1 @ 52.0.
- **Action:** added the payout-date estimator (delivery date + settlement days →
  initiation, bank window, reserve release), "Three orders, three payout dates"
  examples including a return-hold case, a 6-step "Payout late?" checklist, a visible
  6-question FAQ (FAQ schema now built from the same array), and Failed status +
  automatic payouts (re-verified against Seller Center). Meta description rewritten;
  title and slug unchanged because the page is already indexed.
  Affiliate payout timing deliberately left out: no official source found.
  Operator requested Google indexing for the page in Search Console on
  2026-09-18, and it was also pinged to IndexNow (see the v1.C entry).
- **Result:** Reviewed 2026-10-23, using the GSC 28d window 2026-09-23 → 10-20 (all
  post-deploy).
  - Page: **127 imp / 0 clicks / pos 19.0** (baseline 121 / 0 / 28.7; the 2026-09-23
    checkpoint had 118 @ 22.4).
  - "tiktok shop payout": 33 @ **40.6** (baseline 90d 29 @ 45.7; 09-23 28d 27 @ 42.6).
  - Named queries, 28d: 4 (09-23: 3). New ones: "tiktok shop payment settlement" 3 @ 51.0,
    "tiktok shop seller payouts" 1 @ 37.0. "when does tiktok shop pay you" moved to 1 @ 31.0.
    Named queries account for 38 of the page's 127 impressions; GSC anonymises the rest.
  - Crawled ~4d ago.
- **Learning:** **Worked on position, not yet on clicks.** Average position improved by
  ~10 places at flat impressions, and the head query by ~5. Part of that gain predates
  09-18 (22.4 at the 09-23 checkpoint, a mostly pre-deploy window). The page is also
  confounded by the v1.F in-prose links (2 sentences, deployed 09-29). Still 0 clicks: the
  head query sits on page 4–5, and the 19.0 average is lifted by low-volume long-tail
  queries. The query table still has only 2 queries ranking 11–40, at 1 impression each,
  so there's no query-led reason yet to deepen the page (v1.I).
- **Status update (2026-10-23):** `active` → `shipped`

## 2026-09-18 — v1.A.1: strengthen the fee calculator page (fix uncited claims, target "profit calculator")
- **Status:** failed *(reviewed 2026-10-23)*
- **Hypothesis:** `/tiktok-shop-fee-calculator/` gets the most query variety on the
  site but ranks ~69. It stated fee facts with no on-page source, including an
  unsourced "~20–30% effective take" plus a 3% promo and a UK 9% rate that can't be
  cited now. It also had FAQ schema with no visible FAQ, showed only batch totals
  despite promising "per order", and didn't target "profit calculator", its
  #2–3 query. Fixing these should improve position and CTR for the fee/profit
  calculator queries.
- **KPI:** page avg position + impressions (28d); position for "tiktok shop fee
  calculator", "tiktok shop profit calculator", "tiktok shop calculator".
- **Baseline (GSC 90d, 2026-09-18):** page 143 imp / 0 clicks / pos 68.6. Queries:
  "tiktok shop fee calculator" 12 @ 63.1; "tiktok shop calculator" 8 @ 77.9;
  "tiktok shop profit calculator" 8 @ 70.6; "tiktok shop fees calculator" 7 @ 59.1;
  "tiktok shop shipping calculator" 3 @ 72.3; "tiktok shop revenue calculator" 2 @ 71.5.
- **Action:** rewrote the page. Every fee fact is now cited (Seller Center referral fee
  page, Seller Terms, TX/WV sales tax on referral fees, Modern Retail on the shipping
  reversal), plus a Sources section. Removed the unsourced 20–30%, the 3% promo, and
  UK 9%. Added worked examples ($50 → $32.00 at 64%; $20 creator product → $1.80 at 9%,
  and a −$1.20 loss with ads), guarded by tests. Added a visible 5-question FAQ,
  per-unit net profit in the calculator headline, and "Fulfillment / shipping" labeling.
  Title → "TikTok Shop Fee & Profit Calculator — Net Profit Per Order"; H1 now differs
  from the title; slug unchanged.
  **Open fact question:** one third-party blog (delzonic.com) claims the US referral fee
  rose 6% → 8% on 2026-08-04, with no TikTok source; the other guides checked disagree
  with each other. TikTok's referral fee page (last updated 2026-05-14) says 6%. The page
  uses 6% as an editable default. Operator to confirm in Seller Center.
  Post-deploy (2026-09-18): operator requested Google indexing in Search Console; the
  URL was also pinged to IndexNow (Bing/Yandex/…, not Google).
- **Result:** Reviewed 2026-10-23, using the GSC 28d window 2026-09-23 → 10-20 (all
  post-deploy).
  - Page: **52 imp / 0 clicks / pos 56.2** (2026-09-23 checkpoint, 28d: 102 @ 64.7;
    baseline 90d: 143 @ 68.6).
  - Queries, 28d (09-23 28d figure in parentheses where one exists, else the 90d baseline):
    - "tiktok shop fee calculator": 15 @ 53.5 (10 @ 57.3)
    - "tiktok shop profit calculator": 10 @ **66.8** (7 @ 65.3)
    - "tiktok shop calculator": 2 @ 59.0 (90d 8 @ 77.9)
    - "tiktok shop fees calculator": 1 @ 52.0 (90d 7 @ 59.1)
    - New: "tiktok shop price calculator" 6 @ 57.8 and "tiktok shop affiliate commission
      calculator" 3 @ 69.0.
  - FBT and shipping queries no longer match this page.
- **Learning:** **The bet failed.** Position improved by ~8 places, but impressions
  halved, clicks are still 0, and the named target "profit calculator" didn't move
  (65.3 → 66.8). The title change didn't earn that query. Some of the impression drop is
  probably the FBT and shipping long tail leaving after the FBT figures were removed (see
  v1.C), and site-wide weekly impressions are also down (64 / 54 / 40 for the weeks of
  09-28, 10-05 and 10-12). That attribution isn't proven. Inference, not proven: on a
  low-authority domain, an on-page rewrite (citations, visible FAQ, worked examples) doesn't
  move a page that sits around position 56. The citation fixes still stand on correctness
  grounds. Don't rewrite this page again as a ranking lever; ranking it will take something
  off-page.
- **Status update (2026-10-23):** `active` → `failed`

## 2026-09-23 — checkpoint: 3-month roll-up; the 4 manually requested URLs are still unknown to Google
- **Status:** testing
- **KPI:** per-URL coverage (fast signal), per-page impressions + position (28d),
  weekly impressions trend (90d)
- **Baseline (fresh read, `portfolio project seo marginready.com --refresh` +
  `gsc.query_with_dims`, 2026-09-23):**
  - Site 28d: **244 impressions / 1 click / 0.4% CTR**. Sitemap: 9 URLs, `OK`,
    still last fetched **3 months ago**.
  - Coverage **5 of 9 indexed**. `/` (crawled 5d ago), fee, payout, ROAS (4d ago)
    and payout-less (11d ago) are `submitted_indexed`. Still
    `url_is_unknown_to_google`: `/tools/`, `/tiktok-shop-break-even-calculator/`,
    `/tiktok-shop-fbt-fee-calculator/`, `/how-to-calculate-cogs-tiktok-shop/`.
  - Weekly impressions: 0 every week through 2026-07-27. Week of 08-03: 1.
    Then 61 / 74 / 88 / 35 / 67 / 54 for the weeks of 08-10 through 09-14.
    **First click** came in the week of 09-14.
  - Per page, 28d (90d in parentheses):
    - `/tiktok-shop-payout-schedule/`: 118 imp @ 22.4 (176 @ 31.3)
    - `/tiktok-shop-fee-calculator/`: 102 imp @ 64.7 (151 @ 67.7)
    - `/why-tiktok-shop-payout-is-less-than-sales/`: 24 imp @ 14.2, **1 click**
      (29 @ 21.7)
    - `/tiktok-shop-roas-calculator/`: 13 imp @ 60.2 (30 @ 65.1)
    - `/`: 6 imp @ 1.8 (branded)
  - Queries, 28d: "tiktok shop payout" 27 @ 42.6 (v1.B.1 baseline 29 @ 45.7);
    "tiktok shop fee calculator" 10 @ 57.3 (v1.A.1 baseline 12 @ 63.1);
    "tiktok shop profit calculator" 7 @ 65.3 (was 8 @ 70.6). FBT-intent queries
    ("tiktok fbt calculator" 2 @ 62.5, "tiktok (fbt calculator)" 1 @ 54.0) still
    land on the fee calculator.
- **Action:** measurement only, no site change. It is an early run of the ~09-25
  indexing check in `docs/CLAUDE.md`, plus a 3-month roll-up of growth work.
- **Result:** What worked over 2026-06-23 → 09-23:
  - ✓ **v1.B content cluster + footer link graph (07-31).** Impressions went from
    0 to ~60–90/week within ~10 days of deploy. Every indexed content page came
    from this cluster or got indexed only after this cluster linked to it.
  - ✓ **The payout topic is the site's strongest.** Payout-less is the best-ranked
    content page (14.2) and got the first click. The payout schedule page has the
    most impressions, and its position improved from 31.3 (90d) to 22.4 (28d).
  - ✓ **Trailing-slash canonical (07-10).** No redirect or duplicate problems in
    coverage.
  - ↷ **Fee calculator.** It is seen for the widest range of queries but stays
    around position 65, with no clicks. Visibility is not the problem; ranking is.
  - ✗ **Manual GSC index requests + IndexNow (09-18).** 5 days later, none of the
    4 requested URLs has left `url_is_unknown_to_google`, and the sitemap has not
    been re-fetched.
  - ↷ **v1.A.1 / v1.B.1 / v1.C (09-18).** Too early to judge: GSC lags ~3 days,
    so at most ~2 days of post-deploy data exist. The small position gains above
    mostly predate the changes. Don't credit them to 09-18 yet.
- **Learning:** Internal links are still the only discovery channel that has
  worked on this domain. The sitemap and manual requests haven't moved anything
  within a week. `/tools/` and the break-even calculator have been linked from
  every page's footer since 07-31 and are still unknown after ~8 weeks. Missing
  links aren't the explanation: the break-even calculator also has body-content
  links from `/` and 6 content pages, and `/tools/` has links from `/` and 4 pages.
  The cause is still unexplained. A likely lead, not proven, is Google's crawl
  budget on a low-authority domain: it keeps re-crawling the already-indexed pages
  (4–11d ago) but isn't following their links to new URLs. Diagnose this before
  shipping more pages. Payout
  intent is where the site ranks best, so it is the best topic to expand into
  next.
- **Review:** 2026-10-16, together with the three 2026-09-18 entries. Re-check
  coverage on ~2026-09-30.
- **Review result (2026-10-23):**
  - Site, GSC 28d (09-23 → 10-20): **201 imp / 1 click / 0.5% CTR** (checkpoint: 244 / 1).
  - Coverage **6 of 9 indexed** (was 5): break-even joined. `/tools/`, FBT and COGS are
    still unknown. Sitemap now last fetched **4 months ago**.
  - Weekly impressions, weeks of 09-21 → 10-12: 35 / 64 / 54 / 40. The week of 10-19
    shows 14, but only 2 days of it are in GSC. Total clicks to date: 2.
  - Per page, 28d (checkpoint in parentheses):
    - payout schedule: 127 @ 19.0 (118 @ 22.4)
    - fee calculator: 52 @ 56.2 (102 @ 64.7)
    - **payout-less: 22 @ 4.6, 1 click** (24 @ 14.2)
    - ROAS: 12 @ 44.5 (13 @ 60.2)
    - `/`: 3 @ 3.3
  - Payout-less is now the best-ranked page on the site. It has two confounds: the v1.F
    links (09-29) and the v1.G visible FAQ (10-09), so its gain can't be pinned on one
    change. The payout topic is still the site's strongest. Per-page detail is in the three
    2026-09-18 entries.

## 2026-09-23 — v1.C.1: in-body links from the crawled payout pages to /tools/ and break-even
- **Status:** failed *(reviewed 2026-10-31; see Result)*
- **Hypothesis:** `/tools/` and `/tiktok-shop-break-even-calculator/` stay
  `url_is_unknown_to_google` even though their links are in the server HTML
  (confirmed 2026-09-23 with curl as Googlebot; no JS injection, `robots.txt` is
  `Allow: /`). Most of those links sit in the footer/nav or in small CTA lines at
  the end of each page. Links in the main prose of the two payout pages, which
  Google re-crawls every 4–11 days, with descriptive anchors, should get both URLs
  discovered. `/tools/` in turn links the FBT and COGS pages.
- **KPI:** per-URL coverage for `/tools/`, break-even, FBT and COGS leaving
  `url_is_unknown_to_google`.
- **Baseline (2026-09-23):** all 4 `url_is_unknown_to_google`. Payout schedule was
  crawled 4d ago, payout-less 11d ago. Sitemap `sitemap-index.xml` returns 200 and
  lists all 9 URLs (no `lastmod`), and it is the one registered on
  `sc-domain:marginready.com`; Google last fetched it about 3 months ago.
  `/sitemap.xml` 404s, but that is expected: nothing references it.
- **Action:** payout schedule, "What this means for planning": added in-prose links
  "TikTok Shop break-even price calculator" and "free TikTok Shop seller
  calculators" (`/tools/`). Payout-less, "Working an example end to end": the same
  two links, placed after the worked example. No footer changes and no sitemap
  change.
- **Confound:** both payout pages now differ from their 2026-09-18 v1.B.1
  baselines. The change is small (2 sentences each), but note it at the 10-16
  review.
- **Deployed:** 2026-09-29 (pushed 6 days after the commit); links verified live.
- **Result:** TBD — check coverage ~2026-10-03 (fast signal); review 2026-10-27
  (28d from deploy).
- **Interim coverage check (2026-10-07, `project seo --refresh`):** inconclusive.
  All 4 target URLs are still `url_is_unknown_to_google`. Both payout pages were
  last crawled ~2 weeks ago, which is **before** the 2026-09-29 deploy, so Google hasn't
  yet seen the new links. `/` was crawled 1h ago; the sitemap was still last fetched 3 months
  ago; 5 of 9 indexed (unchanged). The test only starts once a payout page is
  re-crawled after 09-29. If that has happened by 10-27 and the 4 URLs are still
  unknown, the in-body-link hypothesis fails.
- **Result:** Reviewed 2026-10-31 (4 days late), `lamill project seo --refresh`, with
  crawl times from the URL Inspection cache (`portfolio/data/gsc/marginready.com/2026-10-31.json`).
  The test condition was met: both payout pages were re-crawled after the 09-29 deploy
  (payout schedule 2026-10-19 15:07 UTC, payout-less 2026-10-20 02:25 UTC). Both in-body
  links are still live on both pages (curl, 2026-10-31).
  - `/tiktok-shop-break-even-calculator/`: **discovered**, now `submitted_indexed`, first
    crawled 2026-10-19 17:36 UTC. That is 2.5h after the payout schedule crawl.
  - `/tools/`: **still `url_is_unknown_to_google`**, no crawl time. It is linked from
    both re-crawled payout pages in prose and in the nav/footer.
  - FBT and COGS: still unknown, which follows from `/tools/` never being crawled.
  - Index: 6 of 9 (baseline 5 of 9). The sitemap was last downloaded 2026-06-19 (4 months
    ago), so the sitemap wasn't the discovery path either.
  - Score: 1 of the 2 directly linked URLs, and 1 of the 4 in the KPI.
- **Status update (2026-10-31):** `active` → `failed`. The hypothesis bet that the in-body
  links would get both `/tools/` and break-even discovered. `/tools/` was the target that
  mattered, because FBT and COGS are reached through it, and it didn't move. The
  pre-committed fail rule ("all 4 still unknown") isn't literally met, so this is a call
  rather than a mechanical result.
- **Learning:**
  - **Break-even's discovery can't be credited to the in-body links.** Google crawled 6
    pages in one burst on 10-19/20 (fee calculator 12:37, payout schedule 15:07, ROAS 16:25,
    break-even 17:36). Every one of them links break-even in the footer, and break-even
    was manually requested on 09-18. The timing fits the in-body links but fits all of
    those other paths too.
  - **A followed link isn't enough on this domain.** `/tools/` got the same treatment
    from the same crawled pages as break-even and still isn't known. So a crawled page
    linking to a URL doesn't guarantee Google queues it. Google is picking which links
    to follow, probably on crawl budget for a low-authority site. That reading is
    inference; GSC doesn't say why.
  - **Don't repeat this on sister sites** as a discovery fix for an established site
    graph. More internal links from the same few crawled pages is the lever already
    used up here.
  - **Levers not yet tried for `/tools/`, FBT and COGS:** a fresh manual "Request
    indexing" in GSC (the 09-18 request was 6 weeks ago), and external links (the
    link track, which hasn't started). Neither is scheduled. This also decides the
    v1.C re-review on 2026-11-20.
  - **What is enough, ranked (added 2026-10-31):**
    1. External links. This is the only lever that raises how much Google crawls the
       whole domain; Google's crawl budget follows site popularity.
    2. A sitemap that works again. It was last downloaded 2026-06-19 and has no
       `lastmod`, so resubmitting it with `lastmod` is a cheap step.
    3. Manual "Request indexing". It is weak here: the 09-18 request covered all 4 URLs
       and only break-even moved.
    4. Time.
  - **Implication for new pages:** new pages on this domain will probably stay
    undiscovered until lever 1 or 2 works. 3 of the 9 existing URLs already are.

## 2026-09-29 — notes: link track not started, v1.G held, phase IDs renumbered
- **Status:** note. There's no experiment here and nothing to review.
- **Link track:** opened 2026-09-23 as an ongoing experiment (see `docs/prd.md` and
  `docs/links-log.md`). **Nothing has been posted or submitted yet.** Posts need the
  operator's own Reddit/Facebook accounts. The 2026-05-28 lesson applies: don't open
  a hypothesis entry for it until the first post is live, so its Action is real.
  Its KPI (referring domains + referral visits) can't be measured today. Ahrefs has
  0 units until 2026-10-03, and the site has no analytics (placing that in the PRD
  is still an open question to the operator).
- **v1.G deepening held (decision b, 2026-09-23):** the 28d query table has only 2
  queries ranking 11–40, 1 impression each, so there was nothing to deepen from. The
  hold also keeps the 2026-10-16 review attributable to the 09-18 changes, apart from
  the small v1.F link edits (flagged in that entry).
- **Phase renumbering (2026-09-29):** IDs were flattened to canonical two-level
  `vN.X`. Entries above keep their original IDs (append-only). Mapping:
  v1.B.1 → **v1.D**, v1.A.1 → **v1.E**, v1.C.1 → **v1.F**. The "v1.D" in 2026-09-23
  text (deepening / new cluster) is now **v1.G** / **v1.H**.

## 2026-10-09 — v1.G: visible FAQ on the three pages that had FAQ schema only
- **Status:** note. This is a schema/markup correctness fix and not a ranking bet, so it has no
  hypothesis to review.
- **Trigger:** `lamill project check marginready.com` CHECK_095 (live-faq-answers-in-html)
  reported 12 FAQ answers present in FAQPage JSON-LD but missing from body HTML.
- **Action:** `/tiktok-shop-break-even-calculator/`, `/tiktok-shop-roas-calculator/` and
  `/why-tiktok-shop-payout-is-less-than-sales/` each gained a "Common questions" section
  (4 questions each). The visible section and the JSON-LD are built from the same `faq`
  array, as on the fee, payout, FBT and COGS pages. Answer text is unchanged from the
  existing schema. `seo.test.js` now guards it.
- **State (2026-10-09):** committed, **not deployed**. CHECK_095 probes the live site, so it
  has not been re-run against this change.
- **Deployed:** 2026-10-09 (pushed `e0ec362`); 4 visible answers verified live on each of the
  three pages. `lamill project check` re-run after deploy: CHECK_095 passes (78 passed,
  9 failed, was 77 / 10).
- **Site snapshot (2026-10-09, `project seo --refresh`):** GSC 28d 227 impressions /
  2 clicks / 0.9% CTR. 5 of 9 indexed, unchanged; `/tools/`, break-even, FBT and COGS are
  still `url_is_unknown_to_google`. Payout schedule was crawled 1d ago (after the
  2026-09-29 v1.F deploy); payout-less 2w ago. Sitemap still last fetched 3 months ago.
- **Confound:** once deployed, payout-less changes again (about 4 Q&A blocks of text)
  ahead of the 2026-10-16 reviews and the 2026-10-27 v1.F review. Record the deploy date
  here and account for it at both.
- **Phase renumbering (2026-10-09):** this fix took **v1.G**. Deepening the payout pages
  moved v1.G → **v1.H**; new payout-cluster pages moved v1.H → **v1.I**. Entries above
  keep the IDs they were written with (append-only).

## 2026-10-09 — v1.H: homepage share image and longer meta description
- **Status:** note. Conformance fix with no ranking hypothesis, so nothing to review.
- **Trigger:** `lamill project check` CHECK_076 (no `og:image`) and CHECK_071 (homepage
  meta description 112 chars, under the 120–160 range). Both checks read `/` only.
- **Action:** added `public/og.png` (1200×630, brand mark + the homepage title) with
  `og:image`, its width/height/alt and `twitter:image` on `/`. Homepage meta description
  rewritten to 155 chars; it now also mentions the free fee and break-even calculators.
  Content pages untouched: they still have no `og:image`.
- **State (2026-10-09):** committed, **not deployed**. The live checks have not been re-run
  against it.
- **Deployed:** 2026-10-09 (pushed `32489ff`); `og.png` serves 200 `image/png` and the tag is
  live on `/`. `lamill project check` re-run after deploy: CHECK_071 and CHECK_076 pass.
- **Follow-up (2026-10-09):** added `<meta name="robots" content="index, follow">` to `/`
  for CHECK_075. It states the default, so no indexing behaviour changes. Folded into v1.H, no new phase letter. Deployed 2026-10-09 (pushed `07bf497`), tag verified
  live; CHECK_075 passes (81 passed, 6 failed).
- **Confound:** the homepage description is a SERP-facing change on `/` (6 branded
  impressions @ 1.8 over 28d as of 2026-09-23). Record the deploy date here.
- **Phase renumbering (2026-10-09):** this took **v1.H**. Deepening the payout pages moved
  v1.H → **v1.I**; new payout-cluster pages moved v1.I → **v1.J**.

## 2026-10-23 — v1.I: deepen the payout schedule page from Seller Center docs it didn't use
- **Status:** shipped for the long tail; head-query target failed *(reviewed 2026-12-30)*
- **Hypothesis:** `/tiktok-shop-payout-schedule/` gets most of the site's impressions (127 @
  19.0, 28d), but its head query "tiktok shop payout" sits at 40.6. The live SERP for that
  query mixes seller, creator and affiliate intent. Its AI Overview cites Seller Center's
  "Scheduling your payouts" article, which the page doesn't use. That article documents
  things the page lacks or gets wrong: the choice of payout frequency (daily, business-day,
  weekly, monthly), and the named causes and next-day retry for a failed payout. The page
  currently says TikTok documents no failure reasons. Covering the article should improve the
  head query's position and widen the long tail ("payout time", "payout method").
- **KPI:** position + impressions for "tiktok shop payout" (28d); page avg position +
  impressions; count of named queries matched to the page.
- **Baseline (GSC 28d 2026-09-23 → 10-20, pulled 2026-10-23):** page 127 imp / 0 clicks /
  pos 19.0; "tiktok shop payout" 33 @ 40.6; 4 named queries (see `docs/gsc-queries-1023.csv`).
- **Action (2026-10-23, uncommitted):** new section "Daily, weekly or monthly: choosing when
  payouts go out" (options, the missing-date rule, how to change it, that it can't
  speed up settlement). New FAQ on weekly/monthly payouts. The failed-payout FAQ, Finances
  states and late-payout checklist now give TikTok's three named causes and the next-day
  retry. Checklist gained a payout-schedule step. Sources gained "Scheduling your payouts";
  all three Seller Center sources were re-read on 2026-10-23 (verified-as-of → October 2026).
  Follow-up same day, after a skill audit: the H1 no longer repeats the title ("TikTok Shop
  payouts: when the money actually reaches your bank"); meta description cut 161 → 147
  chars and now mentions payout schedules; the schedule section gained a worked example
  (order A paid daily vs weekly-Friday vs monthly-1st), guarded by a test. Title and slug
  unchanged. Payout-less untouched.
- **Deployed:** 2026-10-23 (pushed `8fbe174`); new section and H1 verified live.
- **Result:** Reviewed 2026-12-30 (40 days late). Google's first recorded crawl after the deploy
  was 2026-11-03.

  | | Baseline 09-23 → 10-20 | 10-23 → 11-20 | 11-29 → 12-27 |
  |---|---|---|---|
  | Page | 126 imp / 0 clk @ 19.1 | 230 / 1 @ 12.5 | 270 / 1 @ 21.3 |
  | "tiktok shop payout" | 33 @ 40.6 | 20 @ 49.0 | 24 @ 53.0 |
  | Named queries | 4 | 8 | 25 |

  - The baseline page figure re-pulls as 126 @ 19.1, against 127 @ 19.0 on 2026-10-23.
  - The one click with a visible query (2026-12-08): "what time does tiktok pay out on wednesday".
  - US only: 38 imp @ 41.1 → 69 @ 42.4 (baseline → latest window). GSC's country rows don't add up
    to the page totals, so treat this as partial.
- **Learning:** **The head query got worse (40.6 → 53.0), so the main target failed.** The long tail
  widened as predicted: impressions doubled and named queries went from 4 to 25. Two limits on
  that win. Many of the new queries read as creator payout questions ("when does tiktok pay you",
  "what time does tiktok pay out on monday"), not seller ones. And US position didn't move, so the
  good page average comes mostly from outside the target market. More sections on this page
  probably won't move the head query.
- **Status update (2026-12-30):** `active` → `shipped` (long tail) / `failed` (head query)

## 2026-10-23 — v1.J: page-quality fixes from the skill audit
- **Status:** note. These are correctness and quality fixes with no ranking hypothesis of their
  own; their effects show up in the entries they confound.
- **Trigger:** a `write-lamill-seo-page` audit of all 9 indexable pages (2026-10-23).
- **Action:**
  - Break-even, ROAS and COGS now link "6% referral fee" inline to Seller Center's referral fee
    page (re-read 2026-10-23: 6% from April 1, 2024; no 8% change shown). Break-even and ROAS
    had stated it with no on-page source.
  - `/tools/` hub went from 254 → 732 words. New: the order to use the tools in and which number
    carries into the next one; why fee, break-even and ROAS agree on the same inputs (a claim
    the lib tests check). Removed the uncited $1 minimum from its card text.
  - Meta descriptions cut to ≤ 155 chars on `/tools/` (222 → 151), break-even (230 → 145), ROAS
    (229 → 147), FBT (176 → 148) and COGS (162 → 153). H1 no longer repeats the title on
    break-even, ROAS and COGS. Titles and slugs unchanged.
  - New guards in `seo.test.js`: description ≤ 155, H1 ≠ title, and a Seller Center link
    required wherever "6% referral" appears.
  - Payout-less excluded on purpose (ranks 4.6; held until the 2026-10-27 v1.F review).
- **Confounds:** `/tools/`, FBT and COGS are still `url_is_unknown_to_google`, so their changes
  can't affect anything until they are discovered. Break-even and ROAS H1/description changes
  are SERP-facing: account for them at the next review of either page. The `/tools/` change
  does not affect the v1.F review, which only asks whether the URL is discovered.
- **Deployed:** 2026-10-23 (pushed `ea3bbca`); citations, H1s, `/tools/` hub and FBT description
  verified live. `lamill project check` after deploy: 81 passed, 6 failed (unchanged).
- **Phase renumbering (2026-10-23):** this took **v1.J**; new payout-cluster pages moved
  v1.J → **v1.K**.

## 2026-10-31 — v1.L: affiliate commission page, plus sitemap lastmod as a discovery bet
- **Status:** page shipped, ranking weak; sitemap half never shipped, untested *(reviewed 2026-12-30)*
- **Hypothesis:** Google last downloaded `sitemap-index.xml` on 2026-06-19, and the sitemap
  had no `lastmod`, so it gave Google no reason to come back. Real per-page `lastmod` dates,
  plus a manual resubmit in GSC, should get the sitemap re-fetched. That would give
  `/tools/`, FBT, COGS and the new page a discovery path that doesn't depend on internal
  links (v1.F showed those aren't enough). Separately, the affiliate commission page targets
  `tiktok shop affiliate commission` (Serpstat 390 SV/mo, `docs/keywords.md`).
- **KPI:** (1) the sitemap's GSC `last_downloaded` moves past 2026-06-19; (2) per-URL coverage
  for `/tools/`, FBT, COGS and `/tiktok-shop-affiliate-commission-calculator/` leaving
  `url_is_unknown_to_google`; (3) first impressions for the new page.
- **Baseline (2026-10-31):** sitemap last downloaded 2026-06-19; 6 of 9 URLs indexed;
  `/tools/`, FBT and COGS unknown. The new page doesn't exist yet.
- **Action:** `astro.config.mjs` writes `<lastmod>` from each page file's last git commit,
  and omits it in a shallow clone or when git fails. New page
  `/tiktok-shop-affiliate-commission-calculator/` (calculator, 4 Seller Center citations,
  visible FAQ), linked from the footer and the `/tools/` hub.
- **Confound:** both bets land in the same deploy, so a newly discovered page can't be
  pinned on the sitemap alone unless the GSC `last_downloaded` date moves first.
- **Unverified:** whether Cloudflare Pages builds from a full clone. If it's shallow, the
  deployed sitemap will have no `lastmod` at all, which is honest but is no change. Check
  `curl -s https://marginready.com/sitemap-0.xml | grep -c lastmod` after deploy.
- **Deployed:** by 2026-11-03. Committed 2026-11-02 (`6e30144`) and Google first crawled the
  new page 2026-11-03 12:53 UTC. The exact push date wasn't recorded.
- **Unverified → checked 2026-11-23:** `curl -s https://marginready.com/sitemap-0.xml | grep -c lastmod`
  returns `0`. Cloudflare Pages builds from a shallow clone, so the sitemap half of this bet
  never shipped. It is a no-op, not a failure of the hypothesis.
- **Result:** Reviewed 2026-12-30 (29 days late).
  - KPI 1, sitemap re-fetch: **untested.** `last_downloaded` is still 2026-06-19 (194 days). The
    live sitemap still has 0 `lastmod` tags, so the change never reached Google.
  - KPI 2, discovery: 3 of 4 found (affiliate 11-03, `/tools/` and FBT 11-16). COGS still unknown.
    None of it can be credited to the sitemap.
  - KPI 3, first impressions: met. 36 imp / 0 clicks @ 52.3 for 11-03 → 12-01, then **21 / 0 @ 63.4**
    for 11-29 → 12-27.
  - Target query "tiktok shop affiliate commission": 1 imp @ 68.0, then 7 @ 79.6.
- **Learning:** The page got indexed fast but isn't competitive: at 8 weeks the target query sits
  around position 80. The query with calculator intent does better: "tiktok shop affiliate
  commission calculator" is at 31.0 here (3 imp) and at 8.0 on the fee calculator (3 imp).
  Inference from small counts: this site can rank for "calculator" queries and not for
  informational head terms. The `lastmod` idea needs a full-history build before it can be judged.
- **Status update (2026-12-30):** `active` → page `shipped`, sitemap `abandoned` (untested)

## 2026-11-23 — checkpoint: 9 of 10 indexed; discovery came through internal links, not the sitemap
- **Status:** note. A snapshot, not a new bet. It updates the v1.F (2026-09-23, `failed`) and
  v1.L (2026-10-31) entries without rewriting them.
- **Numbers (`lamill project seo marginready.com --refresh`, 2026-11-23; per-URL crawl times
  from `portfolio/data/gsc/marginready.com/2026-11-24.json`):**
  - GSC 28d: **405 impressions / 1 click / 0.2% CTR / average position ~32**. Compare 227 / 2 /
    0.9% on 2026-10-09.
  - Coverage: **9 of 10 indexed** (2026-10-31: 6 of 9). Only
    `/how-to-calculate-cogs-tiktok-shop/` is still `url_is_unknown_to_google`.
  - Newly discovered: affiliate commission page, crawled 2026-11-03 12:53 UTC, about a day
    after its commit. `/tools/`, crawled 2026-11-16 19:54 UTC. FBT, crawled 2026-11-16 21:55
    UTC, 2h after `/tools/`. FBT is linked from `/tools/`, so this matches the
    "`/tools/` gates FBT and COGS" reading.
  - Sitemap: last downloaded 2026-06-19, unchanged. The live sitemap has no `lastmod`
    (shallow clone, see the v1.L entry).
  - Link track: no posts or submissions logged (`docs/links-log.md` is empty).
- **What this changes:**
  - **v1.F's fail was premature, not wrong.** At 2026-10-31 `/tools/` was still unknown. It was
    discovered 16 days later, and the sitemap played no part, so the path was internal links
    plus time. The 28-day window was too short for discovery on this domain. Use 6–8 weeks for
    discovery KPIs on low-authority sites.
  - **The v1.K/v1.L caveat ("new pages will probably stay undiscovered") was too pessimistic.**
    The affiliate page was crawled within about a day. A footer link from pages Google
    already re-crawls was enough for a new URL. `/tools/` was the slow case, not the rule.
  - Ranked "what is enough" from 2026-10-31 still stands for crawl *volume*. But levers 1
    (external links) and 2 (a working sitemap) are both still untried, and discovery moved
    anyway.
- **Open:** COGS discovery (linked from `/tools/`, so it should follow). The v1.I payout-schedule
  review was due 2026-11-20 and the v1.C re-review is also due 2026-11-20; neither is done yet.


## 2026-11-23 — v1.M: beginner seller page on a low-competition query
- **Status:** active *(discovery reviewed 2026-12-30: met; position review 2027-01-18)*
- **Hypothesis:** `how to sell on tiktok shop for beginners` (DataForSEO 480 SV/mo, KD 2; pages
  ranking now average ~3 referring domains) is winnable for a low-authority site. The live
  SERP (2026-11-23, Treg call `1f81fe69…`) is TikTok's own pages plus setup-step guides
  (Lengow, Printful, Printify) and videos. None does the per-sale money math, so a page that
  answers the setup question **and** shows what one sale leaves can rank on page 1.
- **KPI:** (1) URL discovered and indexed; (2) impressions and average position for the target
  query and the page; (3) impressions for `how to sell on tiktok shop` (2,400–3,600 SV, hard).
- **Baseline (2026-11-23):** page doesn't exist. Site GSC 28d: 405 impressions / 1 click /
  average position ~32.
- **Action:** `/how-to-sell-on-tiktok-shop/` (Article + FAQPage JSON-LD, visible FAQ). The setup
  requirements are cited from TikTok's registration guide (`seller.tiktok.com/how-to-register`,
  read via a rendered fetch, Treg `6036941f…`) and the ads.tiktok.com requirements article; the
  referral fee from the two Seller Center fee pages. 3 worked examples guarded in
  `src/__tests__/how-to-sell.test.js`. Linked from the footer ("Start selling"), the `/tools/`
  hub card list and its "Work through them in this order" intro.
- **Confound:** v1.L's affiliate page review (2026-12-01) overlaps this window; the footer link
  is now on every page.
- **Deployed:** 2026-11-23 (pushed `3d79169`); page, sitemap entry and `/tools/` links verified live.
- **Result (discovery, reviewed 2026-12-30, 9 days late):** **KPI 1 met.** Unknown on 2026-11-26,
  first impressions by 12-01, now indexed (last crawled 12-18).
  Early position read, 11-29 → 12-27: **233 imp / 0 clicks @ 76.8**. Weekly position is slipping:
  71.2, 73.2, 79.4, 85.3 (weeks of 11-30 to 12-21). "how to sell on tiktok shop for beginners":
  1 imp @ 89.0. "how to sell on tiktok shop": 70 @ 84.0.
- **Position result:** TBD — review 2027-01-18 (8 weeks). Page 1 looks unlikely from here.
- **Learning:** TBD.

## 2026-11-23 — v1.N: sales breakdown chart as a linkable image
- **Status:** active
- **Hypothesis:** an original, reusable chart ("Where a $25 TikTok Shop sale goes") gives
  link-track posts and seller-resource roundups something to embed with a credit link. The
  site had no images on content pages, so there was nothing to earn image links with.
- **KPI:** referring domains linking to `/how-to-sell-on-tiktok-shop/` or
  `/charts/tiktok-shop-sale-breakdown.png` (Ahrefs or GSC Links report); embeds found by
  reverse image search. Only meaningful once the link track posts it.
- **Baseline (2026-11-23):** referring domains unknown (never measured; `docs/links-log.md`
  is empty). 0 image assets.
- **Action:** inline SVG on `/how-to-sell-on-tiktok-shop/` (numbers from `calcFees`, same as
  the v1.M examples), table view, download link, embed snippet with a credit link; the PNG
  is also the page's `og:image` (`summary_large_image`). Palette validated (6 adjacent parts,
  worst CVD ΔE 9.1; 3 sub-3:1 hues relieved by in-block labels, legend and table).
- **Confound:** none for rankings; this is a link asset. It does nothing until it's posted.
- **Deployed:** 2026-11-23 (pushed `670fa09`); inline chart, PNG, SVG and og:image verified live.
- **Result:** TBD — review 28 days after the first link-track post that uses it.
- **Learning:** TBD.

## 2026-12-30 — checkpoint: overdue reviews; calculator queries are the part that's moving
- **Status:** note. A snapshot, not a new bet. Reviews are in the v1.C, v1.I, v1.L and v1.M entries.
- **Numbers (GSC 2026-11-29 → 12-27; baseline 2026-09-23 → 10-20):**
  - Site: **857 imp / 1 click @ 42.8** (201 / 1 @ 29.1). 10 of 11 URLs indexed; COGS is unknown.
  - The new beginner page (233 @ 76.8) drags the average down. Without it the site is at ~30.1.
  - `/tiktok-shop-fee-calculator/`: 69 imp @ **18.8** (51 @ 56.4). US only: 41 @ 21.6 (33 @ 60.5).
    Weekly: 78.2 in the week of 11-16, 8.4 and 9.8 in the last two.
  - `/tools/`: 128 imp @ 42.1 (undiscovered at baseline). "tiktok shop fee calculator" 12 @ 8.0.
  - `/why-tiktok-shop-payout-is-less-than-sales/`: 17 imp @ 17.2 (20 / 1 click @ 4.2).
- **What this changes:**
  - **The v1.A.1 `failed` verdict (2026-10-23) looks premature.** Its page improved ~38 places with
    no edit to the page itself since. The cause isn't known: the September rewrite taking time, `/tools/` and
    the other calculators being indexed from 11-16, or a Google update all fit. Per-query counts are
    3–8 impressions, so confirm it holds before building on it.
  - Calculator queries are reaching page 1–2; informational head terms sit at 50–90. That favours
    calculator-led pages over guides when choosing among the planned pages (v1.P–v1.R).
  - Clicks are still ~1 per 28 days. More impressions haven't become traffic.
- **Constraint (operator, 2026-12-30):** no manual steps. That rules out Search Console indexing
  requests and hand-made link posts, so plans have to rely on code, content and automation.
- **Open:** COGS discovery (code-side levers only: in-body links from crawled pages, sitemap
  `lastmod`); `lastmod` needs a non-shallow build; link track still at 0 posts, so v1.N has
  nothing to review. Re-check the fee calculator with v1.M on
  2027-01-18.

## 2026-12-30 — v1.O: get sitemap `lastmod` live (the untested half of v1.L)
- **Status:** active
- **Hypothesis:** Google last downloaded the sitemap on 2026-06-19 and it has never carried a
  `lastmod`. Real per-page dates may get it re-read, which would give COGS a discovery path
  that needs no manual step. Weak bet: Google has to fetch the sitemap once before it can see them.
- **KPI:** (1) live sitemap has `lastmod` tags; (2) GSC `last_downloaded` moves past 2026-06-19;
  (3) COGS leaves `url_is_unknown_to_google`.
- **Baseline (2026-12-30):** 0 `lastmod` tags live; last downloaded 194 days ago; 10 of 11 indexed.
- **Action:** `scripts/git-history.mjs`. Hosted builds fetch full git history before the sitemap is
  written; dates are still omitted if that fails.
- **Confound:** COGS may be discovered through its existing internal links anyway. Credit the
  sitemap only if `last_downloaded` moves first.
- **Deployed:** 2026-12-30 (pushed `2c74cf4`).
- **Result:** KPI 1 met 2026-12-30: 11 of 11 live URLs have `lastmod`. KPIs 2–3 TBD — review
  2027-02-24 (8 weeks).
- **Learning:** TBD.
