# Radiant Best: "AI slop" and AdSense / SEO audit

Prepared 12 December 2026.

## How Google actually judges this

Google does not run an "AI detector" on a site's code or design, and AdSense does not reject a site for looking AI-made. Its published rule for AI content is that it is fine when it is helpful and original. What gets sites rejected or demoted is:

- **Low-value or "scaled" content**: generic text that could sit on any coaching site, padding, rewritten-from-elsewhere articles, and many pages with little substance.
- **Unfinished-looking sites**: placeholder links, empty sections, "coming soon", missing policies, broken pages.
- **Technical gaps**: pages Google can't read properly, duplicate or wrong canonical links, missing privacy and consent disclosures, slow pages.
- **Intrusive pop-ups** on phones (a mobile ranking signal).

So the list below covers everything that reads as AI-made to a human visitor, but the changes were prioritised by what affects AdSense approval and ranking.

Status key: **Changed** = fixed in this round · **Kept** = left as it is, with the reason · **Needs you** = needs a decision, content or an account action from you or the client.

---

## 1. Copy and content (highest impact)

| # | What reads as AI or template | Status |
|---|---|---|
| 1.1 | Stock vocabulary: unlock, elevate, empower, journey (as a metaphor), transformative, seamless, holistic, navigate, thrive, harness, leverage, crucial, meaningful, tailored, and so on | **Changed.** Removed site-wide. The only ones left are inside verbatim testimonials and the service name "Holistic Entrepreneur Coaching" |
| 1.2 | Formula sentences: "It's not just X, it's Y", "Whether you're X, Y or Z…", "Unlike traditional…", "The good news:", "That's the real return on…" | **Changed** |
| 1.3 | Tidy triplets and identical-rhythm bullet lists everywhere | **Changed.** Rhythm varied, lists trimmed |
| 1.4 | Title Case Benefit Headings and colon-subtitle titles on everything | **Changed.** Sentence case, plainer titles |
| 1.5 | Empty closing summaries ("turn challenges into opportunities for growth") | **Changed.** Cut or replaced with something concrete |
| 1.6 | SaaS-dashboard language on a coaching site: "Unlock Leadership at Every Level", "Programme Momentum", "Review Programmes", "Leader Transformation Index", "Built to last / Lifelong" | **Changed.** Now "Coaching for leaders at every level", "In numbers", "See the services", "How progress builds in coaching" |
| 1.7 | Blog posts all built on the same skeleton (story → why → steps → tip → quote → "try it this week"), with filler paragraphs and "science-backed" claims | **Changed.** Structures varied, filler and unsupported claims cut, titles and descriptions rewritten. Slugs and dates unchanged |
| 1.8 | Blog posts were drafted for the site, not written by Rohini from her own practice. This is the single biggest AdSense risk ("low-value content") | **Needs you.** Ask Rohini to add one or two real (anonymised) examples or opinions of her own to each post, and to write the next posts herself or dictate them |
| 1.9 | Only 6 articles. AdSense reviewers typically look for a body of original content | **Needs you.** Aim for 15–20 substantial posts before applying, published over a few weeks rather than all on one day |
| 1.10 | Testimonials contain typos ("by create awareness", "lot of stress", "breakdown") | **Kept** verbatim, because they are the clients' own words. Real, slightly imperfect testimonials read as more genuine than polished ones |
| 1.11 | Generic page descriptions over 200 characters, so Google truncates them | **Changed.** All 120–158 characters, each page unique |
| 1.12 | Provenance comments in the code ("modelled on navigationPanel.png", "after siteAnimation.mp4", "content from the brief's documents", "sample SEO-ready articles") | **Changed.** Removed. These never reached visitors (the production build strips comments), but they are gone from the source too |
| 1.13 | Two ICF ACC certificates both say "Awarded December 2018", one on the image named 2022 | **Needs you.** Confirm the correct year. Wrong credential dates undermine trust (E-E-A-T) |

## 2. Front-end design patterns

These are common in AI-generated sites. They are **not** something Google or AdSense penalises, so most were kept because you chose them; they are listed so you can decide.

| # | Pattern | Status |
|---|---|---|
| 2.1 | Dark navy theme with teal/pink radial-gradient glows and glassmorphism (blurred translucent cards) | **Kept**, as you asked for these gradients. Fine for AdSense |
| 2.2 | Uppercase "eyebrow" label with a short line above almost every heading | **Kept.** Reduce to a few key sections if you want a less templated feel |
| 2.3 | An icon in a rounded tile on every list item (lucide icon set) | **Kept.** Icons are consistent and meaningful. Could be replaced by numbers or photos in places |
| 2.4 | Everything fades and slides in on scroll | **Changed, partly.** Content is now visible without JavaScript (it was invisible to crawlers that don't run scripts). The effect itself stays |
| 2.5 | Count-up numbers that started at "0" | **Changed.** The real figures (20+, 1,000+) are now in the page source. They only count up when scrolled into view |
| 2.6 | A product-style "dashboard" on the home page of a service business | **Kept**, at your request, with plain wording (1.6) |
| 2.7 | Gradient strip along the top of the header, "New" pill in the menu | **Kept.** Cosmetic |
| 2.8 | Illustrated SVG blog covers instead of photos | **Kept.** Original and on-brand. Real photos of Rohini's workshops would add authenticity (E-E-A-T) if you have them |
| 2.9 | Social icons and an "@radiantbest" handle pointing at the Instagram, LinkedIn and YouTube home pages (placeholders) | **Changed.** Hidden until real links are set in `src/config.js`. The Socials page is kept out of search until then. **Needs you:** the real profile links |
| 2.10 | Oversized logo images (146–226 KB for a 40 px icon, preloaded on every page) | **Changed.** Now 7–24 KB. Originals saved in `design-originals/` |

## 3. Technical SEO and back end

| # | Issue | Status |
|---|---|---|
| 3.1 | The site was a single-page app: every URL served the same empty HTML with the home page's title and description, and content appeared only after JavaScript ran | **Changed.** The build now prerenders all 18 pages to static HTML, with their full text, title, description, canonical link and structured data. JavaScript then takes over in place |
| 3.2 | Every page had two canonical links, one pointing to the home page, which can make Google treat inner pages as duplicates of the home page | **Changed.** One correct canonical per page |
| 3.3 | Duplicate title, description and social tags (static ones in `index.html` plus each page's own) | **Changed** |
| 3.4 | Hand-written sitemap with every date the same and no way to keep it current | **Changed.** Generated on every build from the real pages. Blog posts use their own dates, and pages set to noindex are left out |
| 3.5 | Unknown URLs returned the home page with a 200 status ("soft 404") | **Changed.** Real 404 page with a 404 status on Apache (`.htaccess`), Netlify and Vercel (`vercel.json`) |
| 3.6 | No redirects for `/about.html`, `/about/` or `/index.html` duplicates | **Changed** (Apache rules; Netlify and Vercel handle it natively) |
| 3.7 | Structured data: business details only on the home page and not linked to the author | **Changed.** ProfessionalService and WebSite on the home page; Person (Rohini) linked as founder and as author of every article; Article, FAQ and Breadcrumb kept |
| 3.8 | Self-written testimonials marked up as reviews | **Kept.** Harmless, but Google won't show stars for a business's own reviews. Remove the markup if you want to be strict |
| 3.9 | Main JavaScript bundle is about 580 KB (React, Vue, animation library) | **Kept for now.** Pages load fine on 4G. Loading the Vue form only when it is needed would roughly halve it |
| 3.10 | Large photos (event-group.jpg 307 KB, certificates ~150 KB each) | **Needs you / later.** Convert to WebP when final photos are chosen |
| 3.11 | Caching and compression headers | **Changed** in `.htaccess` for Apache hosting |
| 3.12 | `www` vs non-`www` and `http` → `https` redirects | **Needs you.** Set in your hosting panel once the domain is live, and update `SITE.url` in `src/config.js` if the domain differs |

## 4. AdSense requirements

| # | Requirement | Status |
|---|---|---|
| 4.1 | Privacy policy with Google's advertising-cookie disclosures and opt-out links | **Changed.** Rewritten around what the site actually does (form provider, browser storage, no own analytics). **Needs you:** have a lawyer check it. The 24-month retention period, 30-day response time and 30-day notice of changes are proposed commitments, so confirm they suit the business |
| 4.2 | Terms of use, about, contact pages | **Done.** Terms now cover advertising, testimonials and governing law |
| 4.3 | Site verification and ads.txt | **Changed.** Set `ADSENSE.client` once in `src/config.js` and rebuild. The verification tag, the AdSense script and `/ads.txt` are then added automatically |
| 4.4 | Consent for EEA, UK and Swiss visitors (Google requires a certified consent tool) | **Needs you.** Turn on Google's own consent message in AdSense → Privacy & messaging → European regulations. It is free and needs no code |
| 4.5 | Intrusive pop-ups | **Changed.** The timed entry pop-up no longer appears on phones (setting `entryOnPhones` in `src/config.js`). The end-of-page pop-up stays. Consider limiting it to once per visit instead of once per page |
| 4.6 | Real contact details and working forms | **Needs you.** Add the Web3Forms key in `src/config.js` (the form falls back to opening the visitor's email app until then) |
| 4.7 | Ads placement | **Done.** Ad slots exist on the blog only and stay hidden until slot IDs are set, so the site never shows empty ad boxes |

## 5. Before applying to AdSense

1. Deploy to the real domain and set `SITE.url` in `src/config.js`.
2. Add the real social links, the Web3Forms key and the corrected certificate date.
3. Grow the blog to 15–20 posts in Rohini's own voice (1.8, 1.9).
4. Register the site in Google Search Console, submit `/sitemap.xml`, and wait until most pages show as indexed.
5. Apply to AdSense, paste the publisher ID into `ADSENSE.client`, rebuild and redeploy, and turn on the consent message (4.4).
