# Project Specs — Ren & Ash Home Co. Website

## What the app does and who uses it

A marketing/lead-generation website for Ren & Ash Home Co., a handyman/home repair business based in Pulaski, WI and mainly serving the Green Bay area, owned/operated by Kyle Novak. Visitors are local homeowners looking for small home repair and maintenance help. The site's job is to:

- Explain who Ren & Ash is and what they do
- List services offered
- Build trust (licensed/insured, reviews, owner story)
- Get visitors to request an estimate — by phone, email, or the online quote-request form
- Show the service area (Green Bay + 17 neighboring communities)

There is no login, no user accounts, and no e-commerce — it's a static informational site with one conversion goal: get a lead to reach out.

## Tech stack

- Plain HTML, CSS, and a small amount of vanilla JavaScript — output is still static HTML, no client-side framework
- **Build step (added for SEO phase, 2026-08-26):** a minimal static-site tool (Eleventy) shares one header/nav/footer/schema template across all pages at build time, instead of hand-duplicating that markup into every file. Requires Node/npm locally to run `build`; the deployed output is plain static HTML/CSS/JS — hosting requirements don't change.
- One shared stylesheet (`styles.css`) for all pages
- No database — there is no dynamic data on the site
- No auth — entire site is public
- Hosting: **Netlify** (serves the site over HTTPS, which the quote-request embed requires). Code lives on GitHub at `Kyletn84/renandash-site`; changes are published by pushing to the `master` branch.
- Domain: renandash.com (live on Netlify; www.renandash.com redirects to it)

## Pages and user flows

All pages are public, no authenticated areas.

- **`/` (Home)** — Hero with tagline/phone CTA, trust badges, services grid, owner bio/story (short excerpt + expandable full story), repeated CTA
- **`/gallery/`** — Before-and-after photos and short descriptions of completed jobs, from `src/_data/projects.js`.
- **`/contact/`** — Hero CTA (call/email), trust bar, embedded "Request a Quote" form (Handyman Champion, via iframe), hours, phone/email, review link, service area blurb
- **`/services/[service-slug]/`** — one page per real service line (15 pages; see Service Pages below)
- **`/service-area/[city-slug]/`** — one page per priority city (5 pages; see Location Pages below)

**Primary flow:** Visitor lands on Home, a service page, or a city page (via search) → reads about services/trust signals → clicks "Get a Free Estimate" → lands on Contact → calls, emails, or fills out the embedded quote form.

**Secondary flow:** Visitor leaves a Google review via the review button (footer on every page, or QR code on printed mailers).

### Service pages (Priority 2 of SEO plan)

One page per service, using the locked 15-item service list. Each needs a unique H1, unique meta title/description, 300–500 words of genuinely useful non-duplicated copy, a call+estimate CTA above the fold, and internal links to 2–3 related service or location pages.

Slugs: `drywall-repair`, `painting`, `tv-mounting`, `dryer-vent-cleaning`, `fence-repair`, `deck-repair`, `gutter-cleaning`, `furniture-assembly`, `picture-mirror-hanging`, `electrical-ceiling-fan-installation`, `punch-list-repairs`, `general-maintenance`, `light-plumbing`, `aging-in-place-installations`, `commercial-residential-property-maintenance`.

### Location pages (Priority 2 of SEO plan)

Confirmed priority cities (2026-08-26): **Green Bay, De Pere, Ashwaubenon, Howard, Shawano** — first 5 pages, not the full 5-county town list. Each page gets genuinely varied intro copy (not template find/replace) to avoid thin/duplicate content penalties.

Slugs: `green-bay`, `de-pere`, `ashwaubenon`, `howard`, `shawano`.

Longer-term (not in this phase): combine into `/services/[service-slug]/[city-slug]/` pages, but only for the top 3–4 services × top 3–4 cities — not every combination.

## Data models and where data is stored

None. The site has no backend and stores no data itself.

- Quote/estimate requests are captured by the third-party Handyman Champion form (data lives in Kyle's Handyman Champion account, not this repo)
- Reviews are captured by Google (via the Google review link/QR code), not this repo

## Third-party services

- **Handyman Champion** — quote-request form, embedded via `<iframe>` on the Contact page (`app.handymanchampion.com`). Requires the parent page to be served over HTTPS (its CSP `frame-ancestors` policy blocks non-https/`file://` embedding).
- **Google** — review link (`g.page/r/CSNAzEmvCaynEBM/review`), used in footer buttons and on a printed QR code

No API keys, secrets, or `.env` file are involved — everything is a public link/embed.

## SEO / local search plan (added 2026-08-26)

Goal: rank in the local map-pack and organic results for "handyman near me" / "[service] + [city]" searches across Brown, Outagamie, Shawano, Oconto, and Kewaunee counties. Source: Kyle's SEO implementation spec, pasted 2026-08-26. Confirmed inputs: services list unchanged (15 items, still accurate), priority cities are Green Bay/De Pere/Ashwaubenon/Howard/Shawano, Google Business Profile is **already claimed**, no real project photos yet (use placeholders, same pattern as the Gallery page).

**Execution order (code-buildable items only):**
1. Technical SEO basics — mobile-responsive/fast (target 90+ Lighthouse mobile score), unique title/meta description per page, descriptive alt text on every image, exactly one H1 per page with logical H2/H3 structure, fix any broken links
2. Site structure — build the `/services/` and `/service-area/` pages described above
3. `LocalBusiness`/`HomeAndConstructionBusiness` JSON-LD schema sitewide (name, service area, phone, hours, license info), XML sitemap, breadcrumb navigation + schema
4. Search Console / Bing Webmaster Tools verification (Kyle needs to do the actual account verification step; Claude can generate the verification file/meta tag once Kyle has the code)

**Manual/ops action items — not code changes, Kyle owns these:**
- **Priority 1 (Google Business Profile):** already claimed — remaining work is refining categories, service area, hours, Posts cadence, and a review-request process tied to whatever CRM/FSM tool Kyle ends up using (Jobber/Housecall Pro/MotionOps)
- **Priority 4 (citations & backlinks):** NAP consistency check across GBP/Facebook/directories, listings on Yelp/Angi/Nextdoor/BBB/Bing Places, Chamber of Commerce membership, sponsorship/community backlink opportunities

**Ongoing backlog (not blocking this phase):** Priority 5 content/blog — 1–2 posts/month once core site structure is done, covering practical + seasonal (Wisconsin weather) homeowner topics.

**What NOT to do:** no unnatural city-name keyword-stuffing; no near-duplicate city pages (city name swapped, nothing else changed); no cheap directory link packages.

## What "done" looks like

**Phase 1 — launch-ready (in progress):**

- [x] Homepage, Contact, and Gallery pages built with locked copy and shared styling
- [x] Quote-request form embedded on Contact page
- [x] Google review link/QR code in place (site + print)
- [x] Hosting chosen (Netlify) and site deployed over HTTPS
- [x] Domain (renandash.com) pointed at the host
- [ ] Live smoke test: every button, link, and the quote form all confirmed working on the real deployed URL
- [x] Real project photos added to replace the Gallery "Coming Soon" placeholder

**Phase 2 — SEO buildout:**

- [x] Eleventy build step set up, existing 3 pages migrated to shared template with no visual/content regressions (verified via local build + browser check)
- [x] Technical SEO basics applied sitewide (unique titles/meta descriptions per page, breadcrumb nav, exactly one H1 per page — verified programmatically across all 25 pages; alt text was already fine, only image sitewide is the logo)
- [x] 15 service pages built (`/services/[slug]/`)
- [x] 5 location pages built (`/service-area/[slug]/`)
- [x] LocalBusiness (HomeAndConstructionBusiness) schema, Service schema, BreadcrumbList schema, and sitemap.xml added — all verified to parse as valid JSON-LD
- [ ] Search Console + Bing Webmaster Tools verified (joint Kyle/Claude step — needs live deployed site first)

Note: Node.js had to be installed to run the Eleventy build. `winget`'s admin (UAC) elevation got stuck (spawned in a non-interactive session with no way to click "Yes"), so a portable, no-admin Node.js install was used instead, at `C:\Users\novak\AppData\Local\nodejs-portable\`. This is fine for building locally but isn't on system PATH — see CLAUDE.md for how to invoke it.

## Completed task (2026-12-31, live): honest location wording

- The business is based in **Pulaski, WI** and mainly serves Green Bay and nearby communities. The site says it *serves* Green Bay, never that it is *based* there. Structured data uses Pulaski (town only, no street address).

## Completed task (2026-12-31, live): new service area map

- **Replace the embedded Google map** on `/service-area/` with a custom map in brand colors (navy, orange, off-white), built into the site as a drawing (SVG). No Google header, personal name, or profile photo.
- **Shows:** Northeast Wisconsin only, the bay of Green Bay, the service area shaded in orange, and all 18 towns from the service area list (Denmark added 2026-12-31) placed at their real map locations. No home base marker, since the business is based in Pulaski (Kyle, 2026-12-31).
- **Links:** the 5 towns that have pages are clickable, but look the same as the rest (no underlines).
- **Phones:** labels stay readable, and the full town list also appears as text.
- **Boundary:** drawn to include every listed town. The current outline appears to leave out Luxemburg and possibly New Franken.
- **Sources:** town locations and county/shoreline shapes from public government map data. No API key, no cost, no outside service.

**Done when:** all 18 towns are inside the boundary and in the right place, links work, map checked at desktop and phone width, Kyle approves the preview, confirmed live.

## Completed task (2026-12-30, live): project Gallery

- **Replace "Photos Coming Soon"** on `/gallery/` with real jobs. Each job shows a title with the town, before and after photos side by side (stacked on phones, labeled Before and After), and a short description. Bottom of page: "Request an Estimate" and the Google review link.
- **Jobs, in this order:**
  1. Rotted Window Trim Replacement, Seymour (before, after, one rot close-up)
  2. Basement Door Siding Tie-In, Pulaski
  3. Bedroom Shelf Installation, Pulaski
  4. Custom Garage Entry, Pulaski (Kyle confirmed the electrical panel meets Wisconsin code)
- **Photos:** shrunk for the web, hidden location data removed, saved in `images/gallery/`. Only light cropping and brightening; the work itself is never altered.
- **Data:** one file, `src/_data/projects.js`, so adding a job later is a small copy-paste.
- **Not included:** customer names, addresses, or who hired us. Kyle confirmed homeowner permission for all four jobs.
- **Later:** show jobs on matching service and town pages.

**Done when:** build has no errors; page checked at desktop and phone width; no hidden location data in any photo; Kyle approves the preview; confirmed live.

## Completed task (2026-12-30, live): one official web address

- Pages, sitemap, and robots.txt named www.renandash.com as the official address, but Netlify redirects www to renandash.com. All now say `https://renandash.com`, set in `src/_data/site.js` and `robots.txt`.

## Completed task (2026-12-29, live): phone menu width

- The top menu was wider than phone screens, so pages could slide sideways and showed a light strip on the right. On screens 600px and narrower the menu now fits the screen width. Computer view unchanged.

**Done when:** no page is wider than the screen at common phone sizes, Kyle approves the preview, and it is confirmed live.

## Completed task (2026-12-29, live): family photo in the homepage About section

- Add Kyle's family portrait (`images/family.jpg`, cropped and shrunk for the web) to the homepage About section: beside the story on a computer, above it on a phone.
- Children are not named in the photo's description. No caption.
- Temporary: to be replaced by a photo of Kyle with his branded truck.

**Done when:** photo looks right at desktop and phone width, Kyle approves the preview, and it is confirmed live.

## Completed task (2026-12-29, live): estimate wording + workmanship warranty

**1. Estimate and fee wording**
- **Buttons:** every "Get a Free Estimate" button becomes "Request an Estimate". The Contact page headline "Request a Free Estimate" changes to match.
- **Fee badge (every page that has it):** "$99 Dispatch Fee" becomes "$99 On-Site Estimate" (Kyle confirmed 2026-12-29), price visible. The line under it becomes "Credited to your job if you book. Free online estimates from photos."
- **Badge order:** Licensed & Insured, then Free Online Estimates, then $99 On-Site Estimate.
- **Free estimate badge:** title becomes "Free Online Estimates", line under it becomes "Send photos and we'll quote most jobs free".
- **Service and city pages:** sentences saying every job or visit "starts with" a $99 dispatch fee are reworded to match: many jobs can be quoted free from photos; if we need to see it first, an on-site estimate is $99, credited if you book.
- **Search descriptions:** "free estimates" becomes "free online estimates".
- **Not on the website:** the "45 minutes of labor" detail (confirmed it isn't there now), and how long the $99 credit lasts (goes on the quote itself).
- **Not included unless Kyle confirms he charges it:** a "$99 Service Minimum" for small jobs, which would go on the Services page only.

**2. Workmanship warranty**
- **Homepage badge:** a shield-style "Workmanship Warranty" badge directly below the trust bar and above the reviews, reading "1 year on most work" with a short promise and a "See What's Covered" link. No "satisfaction guaranteed" wording.
- **New page `/warranty/`:** the terms from Kyle's warranty PDF (coverage periods, what's covered, what's not, how to get it fixed, fine print), without the blank customer sign-off form. Linked from the badge and the footer.
- The badge and page both state the shorter periods (90 days for caulk, grout, touch-ups and similar; 7 days for cleaning and maintenance), so the 1-year claim isn't overstated.
- The PDF says "no trip fee for a warranty visit"; the web page says "no charge for a warranty visit".

**Done when:** site builds with no errors; no button says "Get a Free Estimate"; badge and warranty page checked at desktop and phone width; warranty page matches the PDF terms; published and confirmed live.

## Completed task (2026-12-18, live): homepage reviews, fee wording, About text

1. **Google reviews on the homepage** — add a "What Customers Are Saying" section right below the trust bar (above Services) on the homepage, showing Kyle's 3 Google Business Profile reviews: star rating, review text, reviewer name, plus a "Read more reviews on Google" link and the existing "Leave a Review" link. Reviews are copied into the site by hand and kept in one data file (`src/_data/reviews.js`), so adding a 4th later is a small copy-paste. No live Google widget/API: that needs an API key or a paid third-party script, and slows the page. No review-star "schema" markup (Google doesn't allow businesses to mark up reviews of themselves on their own site).
2. **"Trip fee" → "Dispatch fee"** — the shared trust-bar badge (on every page) becomes "$99 Dispatch Fee / Credited to your job if you book", and every "$99 trip fee" sentence on the 15 service pages and 5 city pages is reworded to "dispatch fee". Sentences that use "trip" in the normal travel sense (e.g. "we make the trip up from Green Bay") stay as they are.
3. **About section (homepage full story)** — change "I grew up on a small farm, where hard work wasn't something you talked about." to "I grew up on a small farm, where hard work wasn't something you just talked about, it's something you did."

**Done when:** site builds with no errors; homepage shows the 3 reviews (checked at desktop and phone width); no page still says "trip fee"; About sentence updated; changes pushed to GitHub and confirmed live on renandash.com.

Future/ongoing work (not blocking initial launch): combined service+city pages for top combinations, blog/content backlog, any future scheduling/payment integrations.
