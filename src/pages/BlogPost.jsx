import { Fragment, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Clock, ArrowLeft, ArrowRight, Lightbulb, Share2 } from 'lucide-react';
import Seo, { breadcrumbLd } from '../components/Seo.jsx';
import AdSlot from '../components/AdSlot.jsx';
import { CtaPair, CtaBand } from '../components/ui.jsx';
import { BrandIcon } from '../components/BrandIcons.jsx';
import BlogInfographic from '../components/BlogInfographics.jsx';
import { POSTS, getPost } from '../data/blog.js';
import { POST_SERVICE, getService, servicePath } from '../data/services.js';
import { COACH } from '../data/content.js';
import { SITE } from '../config.js';
import NotFound from './NotFound.jsx';

const fmt = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

function Block({ b }) {
  if (b.h2) return <h2 id={slugify(b.h2)}>{b.h2}</h2>;
  if (b.p) return <p>{b.p}</p>;
  if (b.ul) return <ul>{b.ul.map((x) => <li key={x}>{x}</li>)}</ul>;
  if (b.ol) return <ol>{b.ol.map((x) => <li key={x}>{x}</li>)}</ol>;
  if (b.quote) return <blockquote><p>{b.quote}</p>{b.cite && <cite>{b.cite}</cite>}</blockquote>;
  if (b.tip) return <aside className="nugget"><Lightbulb aria-hidden="true" /><p>{b.tip}</p></aside>;
  return null;
}

function ReadingProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const on = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const h = document.documentElement.scrollHeight - window.innerHeight;
        setP(h > 0 ? window.scrollY / h : 0);
      });
    };
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return <div className="read-progress" style={{ transform: `scaleX(${p})` }} aria-hidden="true" />;
}

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPost(slug);
  if (!post) return <NotFound />;

  const url = `${SITE.url}/blog/${post.slug}`;
  const toc = post.body.filter((b) => b.h2).map((b) => b.h2);
  // Same-category articles first, then the newest of the rest.
  const related = POSTS.filter((p) => p.slug !== post.slug)
    .sort((a, b) => (b.category === post.category) - (a.category === post.category) || b.date.localeCompare(a.date))
    .slice(0, 3);
  // The coaching service this article points to (POST_SERVICE in src/data/services.js).
  const service = getService(POST_SERVICE[post.slug]);
  const half = Math.floor(post.body.length / 2);
  const firstH2 = post.body.findIndex((b) => b.h2); // the "at a glance" infographic sits after the intro
  // Social networks can't preview SVG covers, so link previews use the site's raster share image.
  const shareImage = post.cover.endsWith('.svg') ? '/images/og-cover.jpg' : post.cover;

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    image: SITE.url + shareImage,
    datePublished: post.date,
    dateModified: post.updated || post.date,
    author: { '@type': 'Person', '@id': `${SITE.url}/about#rohini`, name: COACH.name, url: `${SITE.url}/about` },
    publisher: { '@type': 'Organization', name: 'Radiant Best', logo: { '@type': 'ImageObject', url: `${SITE.url}/favicon-512.png` } },
    mainEntityOfPage: url,
    keywords: post.keywords.join(', '),
    articleSection: post.category,
  };
  const faqLd = post.faq?.length ? {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: post.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  } : null;

  const share = (net) => {
    const u = encodeURIComponent(url); const t = encodeURIComponent(post.title);
    return { whatsapp: `https://wa.me/?text=${t}%20${u}`, linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` }[net];
  };

  return (
    <>
      <Seo
        title={post.metaTitle.replace(' | Coaching Nuggets', '')}
        description={post.description}
        image={shareImage}
        type="article"
        jsonLd={[articleLd, faqLd, breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }, { name: post.title, path: `/blog/${post.slug}` }])].filter(Boolean)}
      />
      <meta name="keywords" content={post.keywords.join(', ')} />
      <meta property="article:published_time" content={post.date} />
      {post.updated && <meta property="article:modified_time" content={post.updated} />}
      <ReadingProgress />

      <article className="post">
        <header className="post-hero">
          <div className="container narrow">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link><span>/</span><Link to="/blog">Coaching Nuggets</Link><span>/</span><span aria-current="page">{post.category}</span>
            </nav>
            <span className="chip mint">{post.category}</span>
            <h1 className="h-xl">{post.title}</h1>
            <p className="lead">{post.excerpt}</p>
            <div className="post-byline">
              <img src={COACH.portrait} alt="" />
              <div>
                <strong>{COACH.name}</strong>
                <span><time dateTime={post.date}>{fmt(post.date)}</time> · <Clock aria-hidden="true" /> {post.readMins} min read</span>
              </div>
            </div>
          </div>
        </header>

        <div className="container narrow">
          <figure className="post-cover">
            <img src={post.cover} alt={post.coverAlt} />
            {post.coverCredit && (
              <figcaption className="post-cover-credit">
                Photo: <a href={post.coverCredit.photo} target="_blank" rel="noopener noreferrer">{post.coverCredit.name}</a> on Unsplash
              </figcaption>
            )}
          </figure>

          <div className="post-layout">
            <div className="prose">
              {toc.length > 2 && (
                <nav className="toc" aria-label="In this article">
                  <strong>In this article</strong>
                  <ol>{toc.map((h) => <li key={h}><a href={`#${slugify(h)}`}>{h}</a></li>)}</ol>
                </nav>
              )}
              {post.body.map((b, i) => (
                <Fragment key={i}>
                  {i === firstH2 && <BlogInfographic slug={post.slug} />}
                  <Block b={b} />
                  {i === half && <AdSlot slot="inArticle" />}
                </Fragment>
              ))}

              {post.faq?.length > 0 && (
                <section className="post-faq" aria-labelledby="faq-h">
                  <h2 id="faq-h">Frequently asked questions</h2>
                  {post.faq.map((f) => (
                    <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
                  ))}
                </section>
              )}

              <div className="post-share">
                <span><Share2 aria-hidden="true" /> Share this nugget</span>
                <a href={share('whatsapp')} target="_blank" rel="noopener noreferrer" aria-label="Share on WhatsApp"><BrandIcon name="whatsapp" /></a>
                <a href={share('linkedin')} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn"><BrandIcon name="linkedin" /></a>
              </div>

              {service && (
                <aside className="post-service card" aria-label="Related coaching service">
                  <span className="eyebrow">Coaching for this</span>
                  <p><strong>{service.name}:</strong> {service.short}</p>
                  <Link to={servicePath(service.slug)} className="text-link">See how this coaching works <ArrowRight /></Link>
                </aside>
              )}

              <div className="post-author card">
                <img src={COACH.portrait} alt={COACH.name} loading="lazy" />
                <div>
                  <strong>About the author</strong>
                  <p className="muted">{COACH.name} is the Lead Coach at <span className="bw">Radiant Best</span>, an ICF Professional Certified Coach and HR leader with two decades of corporate experience. <Link to="/about" className="accent-mint">Read more</Link></p>
                  <CtaPair />
                </div>
              </div>
            </div>
          </div>

          <Link to="/blog" className="text-link" style={{ marginTop: 32 }}><ArrowLeft /> All Coaching Nuggets</Link>
        </div>
      </article>

      <section className="section alt" aria-labelledby="rel-h">
        <div className="container">
          <h2 id="rel-h" className="h-lg" style={{ marginBottom: 32 }}>More Coaching Nuggets</h2>
          <div className="grid-3">
            {related.map((p) => (
              <Link key={p.slug} to={`/blog/${p.slug}`} className="post-card">
                <div className="post-card-img"><img src={p.cover} alt={p.coverAlt} loading="lazy" /></div>
                <span className="chip mint">{p.category}</span>
                <h3>{p.title}</h3>
                <p className="muted">{p.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
