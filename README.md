# Radiant Best: Leadership Coaching Website

React 19 (pages, routing, layout) + Vue 3 (inquiry/discovery forms and socials widget), built with Vite.

## Run it

```powershell
npm install
npm run dev        # http://localhost:5173
npm run build      # production files in dist/
npm run preview    # serve the production build locally
```

## Pages (each is its own URL)

| Page | URL |
|---|---|
| Home (hero, Introduction to Coaching, dashboard, services, testimonials, blog teaser) | `/` |
| About the coach + philosophy + certificates | `/about` |
| Services (7 services, engagement flows, "Have a different challenge?" band) | `/services` |
| What Sets Us Apart (USP.docx, two per row) | `/what-sets-us-apart` |
| AI Smart Coaching (aiCoaching.pdf) | `/ai-smart-coaching` |
| Testimonials (animated, after testimonialAnimation.mp4) | `/testimonials` |
| Blog: Coaching Nuggets (6 sample SEO articles) | `/blog`, `/blog/<slug>` |
| Socials | `/socials` |
| Inquiry form | `/inquiry` |
| Free Discovery Session (after demoRequest.png) | `/free-discovery-session` |
| Privacy Policy / Terms (needed for AdSense) | `/privacy-policy`, `/terms` |

The inquiry form also opens as a pop-up shortly after a visitor arrives (once per visit) and when they
reach the bottom of any page (once per page per visit). Timing lives in `src/config.js` → `POPUP`.

## Before going live: edit `src/config.js`

1. **Form delivery**: create a free key at web3forms.com with the.radiantbest@gmail.com and paste it into
   `FORMS.web3formsKey`. Until then, submitting opens the visitor's email app with the details filled in.
2. **Domain**: set `SITE.url` (also replace `https://www.radiantbest.com` in `index.html`,
   `public/robots.txt` and `public/sitemap.xml`).
3. **Social links**: set real Instagram / LinkedIn / YouTube URLs in `SOCIAL`.
4. **AdSense** (after approval): set `ADSENSE.client` and slot ids, uncomment the script in `index.html`,
   and paste your line into `public/ads.txt`.

## Where the content lives

- `src/data/content.js`: coaching intro, USPs, AI coaching, testimonials, coach bio and credentials
- `src/data/services.js`: the seven services and delivery modes
- `src/data/blog.js`: Coaching Nuggets articles (add a new object to publish a post; also add its URL to `public/sitemap.xml`)
- `public/images/`: photos, certificates, logo variants

Sample/placeholder content to review: dashboard figures in `src/components/Dashboard.jsx`, blog articles,
privacy policy and terms text, office hours on the Inquiry page, social handles.

## Hosting

Any static host works. Route rewrites are included for Netlify (`public/_redirects`), Vercel (`vercel.json`)
and Apache/cPanel (`public/.htaccess`), so direct links such as `/about` load correctly.
