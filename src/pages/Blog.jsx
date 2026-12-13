import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Clock, ArrowRight } from 'lucide-react';
import Seo, { breadcrumbLd } from '../components/Seo.jsx';
import AdSlot from '../components/AdSlot.jsx';
import { Reveal, PageHero, CtaBand } from '../components/ui.jsx';
import { POSTS, BLOG_CATEGORIES } from '../data/blog.js';
import { SITE } from '../config.js';

const fmt = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export default function Blog() {
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return POSTS.filter((p) => (cat === 'All' || p.category === cat) && (!s || `${p.title} ${p.excerpt} ${p.keywords.join(' ')}`.toLowerCase().includes(s)));
  }, [cat, q]);
  const [feature, ...rest] = list;

  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Coaching Nuggets by Radiant Best',
    url: `${SITE.url}/blog`,
    description: 'Practical leadership coaching insights for leaders, high-potentials and entrepreneurs.',
    publisher: { '@type': 'Organization', name: 'Radiant Best' },
    blogPost: POSTS.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: `${SITE.url}/blog/${p.slug}`, datePublished: p.date, image: SITE.url + p.cover, author: { '@type': 'Person', name: SITE.leadCoach } })),
  };

  return (
    <>
      <Seo
        title="Coaching Nuggets: Leadership Coaching Blog"
        description="Leadership coaching blog by Rohini Basangar: practical articles on self-awareness, first-time managers, women in leadership and executive coaching ROI."
        jsonLd={[ld, breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }])]}
      />
      <PageHero
        eyebrow="Blog"
        eyebrowClass="gold"
        leadClass="accent-mint"
        title="Coaching Nuggets"
        lead="Short, practical articles by Rohini Basangar, drawn from her coaching work with leaders."
        crumbs={[{ label: 'Blog' }]}
      />

      <section className="section tight">
        <div className="container">
          <div className="blog-tools">
            <div className="blog-cats" role="tablist" aria-label="Filter by topic">
              {['All', ...BLOG_CATEGORIES].map((c) => (
                <button key={c} type="button" role="tab" aria-selected={cat === c} className={`chip ${cat === c ? 'mint' : ''}`} onClick={() => setCat(c)}>{c}</button>
              ))}
            </div>
            <label className="blog-search">
              <Search aria-hidden="true" />
              <span className="visually-hidden">Search articles</span>
              <input type="search" placeholder="Search articles" value={q} onChange={(e) => setQ(e.target.value)} />
            </label>
          </div>

          {!feature && <p className="muted" style={{ padding: '40px 0' }}>No articles match that search yet. Try another topic.</p>}

          {feature && (
            <Reveal>
              <Link to={`/blog/${feature.slug}`} className="post-feature">
                <div className="post-feature-img"><img src={feature.cover} alt={feature.coverAlt} /></div>
                <div className="post-feature-body">
                  <span className="chip mint">{feature.category}</span>
                  <h2 className="h-lg">{feature.title}</h2>
                  <p className="muted">{feature.excerpt}</p>
                  <p className="post-meta"><time dateTime={feature.date}>{fmt(feature.date)}</time> · <Clock aria-hidden="true" /> {feature.readMins} min read</p>
                  <span className="text-link">Read article <ArrowRight /></span>
                </div>
              </Link>
            </Reveal>
          )}

          <AdSlot slot="blogList" format="auto" layout="" />

          <div className="grid-3 post-grid">
            {rest.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 80}>
                <Link to={`/blog/${p.slug}`} className="post-card">
                  <div className="post-card-img"><img src={p.cover} alt={p.coverAlt} loading="lazy" /></div>
                  <span className="chip mint">{p.category}</span>
                  <h3>{p.title}</h3>
                  <p className="muted">{p.excerpt}</p>
                  <p className="post-meta"><time dateTime={p.date}>{fmt(p.date)}</time> · {p.readMins} min read</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Want to apply this to your own situation?" text="In a free discovery session we can look at the challenges you are facing and what to try first." />
    </>
  );
}
