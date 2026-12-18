// Runs after `vite build` (see package.json "build").
// Renders every route to its own static HTML file so each URL serves its real content, title,
// description, canonical link and structured data before any JavaScript runs. Also writes
// sitemap.xml, ads.txt and 404.html, then prints a short SEO check of every page.
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { SITE, ADSENSE } from '../src/config.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ssrDir = join(root, 'dist-ssr');
const { render, POSTS, SERVICES } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href);

const STATIC_ROUTES = [
  '/', '/about', '/services', '/what-sets-us-apart', '/ai-smart-coaching', '/testimonials',
  '/blog', '/faq', '/socials', '/inquiry', '/free-discovery-session', '/privacy-policy', '/terms',
  '/lp/leadership-coaching', '/thank-you/inquiry', '/thank-you/discovery-session', // noindex: left out of the sitemap automatically
];
// Pages where a paid visitor fills in a form or has just converted: no AdSense here, so ad clicks
// don't lead people away from the form you paid to bring them to.
const NO_ADSENSE = ['/inquiry', '/free-discovery-session', '/lp/leadership-coaching', '/thank-you/inquiry', '/thank-you/discovery-session'];
const routes = [...STATIC_ROUTES, ...SERVICES.map((s) => `/services/${s.slug}`), ...POSTS.map((p) => `/blog/${p.slug}`)];

const template = readFileSync(join(dist, 'index.html'), 'utf8');
for (const marker of ['<!--page-head-->', '<!--app-html-->', '<!--adsense-->']) {
  if (!template.includes(marker)) throw new Error(`index.html is missing the ${marker} marker`);
}

const pub = ADSENSE.client.trim();
// Width and height of an image in public/ (JPEG, PNG or WebP), read from the file header.
const dimCache = new Map();
function imageSize(src) {
  if (dimCache.has(src)) return dimCache.get(src);
  let dims = null;
  const file = join(dist, decodeURIComponent(src.split(/[?#]/)[0]));
  if (/^\/[^/]/.test(src) && existsSync(file)) {
    const b = readFileSync(file);
    if (b[0] === 0x89 && b[1] === 0x50) dims = [b.readUInt32BE(16), b.readUInt32BE(20)];
    else if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') {
      const kind = b.toString('ascii', 12, 16);
      if (kind === 'VP8X') dims = [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
      else if (kind === 'VP8 ') dims = [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
      else if (kind === 'VP8L') { const n = b.readUInt32LE(21); dims = [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1]; }
    } else if (b[0] === 0xff && b[1] === 0xd8) {
      for (let i = 2; i < b.length - 9;) {
        if (b[i] !== 0xff) { i++; continue; }
        const marker = b[i + 1];
        if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) { dims = [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)]; break; }
        i += 2 + b.readUInt16BE(i + 2);
      }
    }
  }
  dimCache.set(src, dims);
  return dims;
}
// Give every <img> without a size its real width/height, so the page doesn't jump as images load
// (Google's "layout shift" measure). data-auto-size pairs with a rule in base.css.
let imgsSized = 0;
const addImageSizes = (html) => html.replace(/<img\b(?![^>]*\bheight=)[^>]*>/g, (tag) => {
  const src = (tag.match(/\ssrc="([^"]+)"/) || [])[1];
  const d = src && imageSize(src);
  if (!d) return tag;
  imgsSized++;
  return tag.replace(/^<img\b/, `<img width="${d[0]}" height="${d[1]}" data-auto-size`);
});

const verifyHead = SITE.googleSiteVerification ? `<meta name="google-site-verification" content="${SITE.googleSiteVerification}" />\n    ` : '';

const adsenseHead = pub
  ? `<meta name="google-adsense-account" content="${pub}" />\n    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${pub}" crossorigin="anonymous"></script>`
  : '';

// React writes the page's <title>, <meta> and <link> tags first; lift them into <head>.
const HEAD_TAG = /^(?:<title>[\s\S]*?<\/title>|<meta\b[^>]*\/?>|<link\b[^>]*\/?>)/;
function splitHead(html) {
  const tags = [];
  let rest = html;
  for (let m = rest.match(HEAD_TAG); m; m = rest.match(HEAD_TAG)) {
    tags.push(m[0].replace(/^<(title|meta|link)\b/, '<$1 data-prerendered'));
    rest = rest.slice(m[0].length);
  }
  return { head: tags.join('\n    '), body: rest };
}

const fileFor = (route) => (route === '/' ? 'index.html' : `${route.slice(1)}.html`);

async function writePage(route, file) {
  const { head, body } = splitHead(await render(route));
  const html = template
    .replace('<!--page-head-->', verifyHead + head)
    .replace('<!--adsense-->', NO_ADSENSE.includes(route) ? '' : adsenseHead)
    .replace('<!--app-html-->', addImageSizes(body));
  const out = join(dist, file);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  return html;
}

const pages = {};
for (const route of routes) pages[route] = await writePage(route, fileFor(route));
await writePage('/404', '404.html');

// sitemap.xml: blog posts carry their own dates; other pages use the build date.
const today = new Date().toISOString().slice(0, 10);
const postDate = Object.fromEntries(POSTS.map((p) => [`/blog/${p.slug}`, p.updated || p.date]));
const indexable = routes.filter((r) => !/<meta data-prerendered name="robots" content="noindex/.test(pages[r]));
// Each page also lists its photos (share image first), so they can appear in Google Images.
const xml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
function pageImages(html) {
  const og = (html.match(/property="og:image" content="([^"]+)"/) || [])[1];
  const body = [...html.matchAll(/<img\b[^>]*\ssrc="(\/images\/[^"]+\.(?:jpe?g|png|webp))"/g)].map((m) => SITE.url + m[1]);
  return [...new Set([og, ...body].filter(Boolean))].slice(0, 20);
}
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${indexable.map((r) => `  <url>
    <loc>${SITE.url}${r}</loc>
    <lastmod>${postDate[r] || today}</lastmod>
${pageImages(pages[r]).map((u) => `    <image:image><image:loc>${xml(u)}</image:loc></image:image>`).join('\n')}
  </url>`.replace(/\n\n/g, '\n')).join('\n')}
</urlset>
`;
writeFileSync(join(dist, 'sitemap.xml'), sitemap);

// robots.txt: points crawlers at the sitemap on the same domain as SITE.url (src/config.js).
writeFileSync(join(dist, "robots.txt"), `User-agent: *
Allow: /

User-agent: Mediapartners-Google
Allow: /

Sitemap: ${SITE.url}/sitemap.xml
`);

// llms.txt: a plain-text map of the site for AI search tools (ChatGPT, Perplexity, Gemini and others
// that read it): what the business is, and every indexable page with its title and description.
const meta = (html, re) => ((html.match(re) || [])[1] || '').replace(/ \| Radiant Best$/, '').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'");
const llmLine = (r) => `- [${meta(pages[r], /<title[^>]*>([^<]*)<\/title>/)}](${SITE.url}${r}): ${meta(pages[r], /name="description" content="([^"]*)"/)}`;
const group = (test) => indexable.filter(test).map(llmLine).join('\n');
writeFileSync(join(dist, 'llms.txt'), `# ${SITE.name}

> Leadership coaching by ${SITE.leadCoach} (ICF Professional Certified Coach) for high-potential individuals, managers, senior leaders, CXOs and founders. In person in ${SITE.city}, ${SITE.country}, and by video call worldwide. Contact: ${SITE.phoneDisplay}, ${SITE.email}. Every engagement starts with a free discovery session: ${SITE.url}/free-discovery-session

## Coaching services
${group((r) => r === '/services' || r.startsWith('/services/'))}

## About, approach and proof
${group((r) => ['/', '/about', '/what-sets-us-apart', '/ai-smart-coaching', '/testimonials', '/faq'].includes(r))}

## Articles (Coaching Nuggets)
${group((r) => r.startsWith('/blog'))}

## Contact
${group((r) => ['/free-discovery-session', '/inquiry', '/socials'].includes(r))}
`);

// ads.txt: AdSense checks this file. It is filled in from ADSENSE.client in src/config.js.
writeFileSync(join(dist, 'ads.txt'), pub
  ? `google.com, ${pub.replace(/^ca-/, '')}, DIRECT, f08c47fec0942fa0\n`
  : '# Set ADSENSE.client in src/config.js and rebuild: this file is then filled in automatically.\n');

// .htaccess (Apache / Hostinger): 301 the bare domain to the canonical www address, from SITE.url.
const htaccessFile = join(dist, '.htaccess');
if (existsSync(htaccessFile)) {
  const host = new URL(SITE.url).host;
  const bare = host.replace(/^www\./, '');
  const rule = host === bare ? '# (SITE.url has no www, so no host redirect is needed)'
    : `RewriteCond %{HTTP_HOST} ^${bare.replace(/\./g, '\\.')}$ [NC]
  RewriteRule ^ ${SITE.url}%{REQUEST_URI} [R=301,L]`;
  writeFileSync(htaccessFile, readFileSync(htaccessFile, 'utf8').replace('#canonical-host#', rule));
}

rmSync(ssrDir, { recursive: true, force: true });

// ---- SEO check ----
const text = (s) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').trim();
const problems = [];
const seenTitle = new Map();
const seenDesc = new Map();
for (const [route, html] of Object.entries(pages)) {
  const title = text((html.match(/<title[^>]*>([\s\S]*?)<\/title>/) || [, ''])[1]);
  const desc = (html.match(/<meta data-prerendered name="description" content="([^"]*)"/) || [, ''])[1];
  const h1s = (html.match(/<h1\b/g) || []).length;
  const canon = (html.match(/rel="canonical" href="([^"]*)"/) || [, ''])[1];
  const imgsNoAlt = (html.match(/<img\b(?![^>]*\balt=)[^>]*>/g) || []).length;
  if (!title) problems.push(`${route}: no <title>`);
  else if (title.length > 65) problems.push(`${route}: title is ${title.length} chars (aim for ≤ 60): "${title}"`);
  if (!desc) problems.push(`${route}: no meta description`);
  else if (desc.length < 70 || desc.length > 160) problems.push(`${route}: description is ${desc.length} chars (aim for 120–158)`);
  if (h1s !== 1) problems.push(`${route}: ${h1s} <h1> tags (want exactly 1)`);
  const noindex = /name="robots" content="noindex/.test(html);
  if (!noindex && canon !== SITE.url + route) problems.push(`${route}: canonical is "${canon}"`);
  if (imgsNoAlt) problems.push(`${route}: ${imgsNoAlt} image(s) without alt`);
  // Headings should step down one level at a time (h2 -> h3, not h2 -> h4).
  const levels = [...html.matchAll(/<h([1-6])\b/g)].map((m) => +m[1]);
  const skip = levels.findIndex((l, i) => i > 0 && l - levels[i - 1] > 1);
  if (skip > 0) problems.push(`${route}: heading jumps from h${levels[skip - 1]} to h${levels[skip]}`);
  if (seenTitle.has(title)) problems.push(`${route}: same title as ${seenTitle.get(title)}`);
  if (seenDesc.has(desc)) problems.push(`${route}: same description as ${seenDesc.get(desc)}`);
  seenTitle.set(title, route);
  seenDesc.set(desc, route);
}
console.log(`\nPrerendered ${routes.length} pages + 404.html, sitemap.xml (${indexable.length} URLs), robots.txt, llms.txt, ads.txt (${pub ? 'set' : 'placeholder'}). Sized ${imgsSized} images.`);
console.log(problems.length ? `SEO check, ${problems.length} note(s):\n  - ${problems.join('\n  - ')}` : 'SEO check: all pages pass.');
