import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo, { breadcrumbLd, businessLd } from '../components/Seo.jsx';
import Icon from '../components/Icon.jsx';
import { Reveal, CtaPair, CtaBand, PageHero } from '../components/ui.jsx';
import { SERVICES, SERVICE_PAGES, MODES, getService, servicePath } from '../data/services.js';
import { FAQ_CATEGORIES } from '../data/faq.js';
import { POSTS } from '../data/blog.js';
import { SITE } from '../config.js';
import NotFound from './NotFound.jsx';

const FAQ_BY_ID = Object.fromEntries(FAQ_CATEGORIES.flatMap((c) => c.items.map((i) => [i.id, i])));

// One page per coaching service: /services/<slug>. Content comes from src/data/services.js.
export default function ServicePage() {
  const { slug } = useParams();
  const s = getService(slug);
  const page = SERVICE_PAGES[slug];
  if (!s || !page) return <NotFound />;

  const path = servicePath(s.slug);
  const faqs = page.faqs.map((id) => FAQ_BY_ID[id]).filter(Boolean);
  const posts = page.posts.map((p) => POSTS.find((x) => x.slug === p)).filter(Boolean);
  const others = SERVICES.filter((x) => x.slug !== s.slug);

  const serviceLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE.url}${path}#service`,
    name: s.name,
    serviceType: 'Leadership coaching',
    description: page.description,
    url: SITE.url + path,
    audience: { '@type': 'Audience', audienceType: s.who },
    provider: { '@id': businessLd['@id'] },
    areaServed: businessLd.areaServed,
    availableChannel: [
      { '@type': 'ServiceChannel', name: 'In person in Mumbai', availableLanguage: 'English' },
      { '@type': 'ServiceChannel', name: 'Video call, worldwide', availableLanguage: 'English' },
    ],
  };

  return (
    <>
      <Seo
        title={page.title}
        description={page.description}
        jsonLd={[serviceLd, breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, { name: s.name, path }])]}
      />

      <PageHero
        eyebrow="Leadership coaching · Mumbai & online"
        title={s.name}
        lead={s.tagline}
        crumbs={[{ label: 'Services', to: '/services' }, { label: s.name }]}
      >
        <p className="svc-who"><span>Who it’s for:</span> {s.who}</p>
        <CtaPair className="svc-page-ctas" />
      </PageHero>

      <section className="section" aria-labelledby="svc-focus-h">
        <div className="container svc-page">
          <Reveal>
            <h2 id="svc-focus-h" className="h-lg">What the coaching focuses on</h2>
            <ul className="dot-list svc-points">
              {s.points.map(([b, t]) => <li key={b}><strong>{b}</strong> {t}</li>)}
            </ul>
          </Reveal>

          <Reveal>
            <h2 className="h-lg">How an engagement runs</h2>
            <p className="muted">A typical sequence. We agree the exact shape with you, and your organisation if it is sponsoring the coaching, before the first session.</p>
            <ol className="flow">
              {s.flow.map(([t, d], i) => (
                <li key={t} style={{ '--d': `${i * 70}ms` }}>
                  <span className="flow-num">{i + 1}</span>
                  <strong>{t}</strong>
                  <span>{d}</span>
                </li>
              ))}
            </ol>
            <p className="svc-icf">ICF focus: {s.icf}</p>
          </Reveal>

          <Reveal>
            <h2 className="h-lg">Where the sessions happen</h2>
            <div className="svc-modes-grid svc-page-modes">
              {MODES.map((m) => (
                <div key={m.title} className="svc-mini gold">
                  <Icon name={m.icon} />
                  <div><strong>{m.title}</strong><p className="muted">{m.text}</p></div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {faqs.length > 0 && (
        <section className="section alt" aria-labelledby="svc-faq-h">
          <div className="container svc-page">
            <h2 id="svc-faq-h" className="h-lg">Questions leaders ask before they start</h2>
            <div className="svc-faqs">
              {faqs.map((f) => (
                <Reveal key={f.id} className="card svc-faq">
                  <h3>{f.q}</h3>
                  <p>{f.short}</p>
                  <Link to={`/faq#${f.id}`} className="text-link">Read the full answer <ArrowRight /></Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {posts.length > 0 && (
        <section className="section" aria-labelledby="svc-read-h">
          <div className="container">
            <h2 id="svc-read-h" className="h-lg" style={{ marginBottom: 32 }}>Further reading from Coaching Nuggets</h2>
            <div className="grid-3">
              {posts.map((p) => (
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
      )}

      <section className="section alt" aria-labelledby="svc-other-h">
        <div className="container svc-page">
          <h2 id="svc-other-h" className="h-lg">Other coaching services</h2>
          <ul className="svc-other">
            {others.map((o) => (
              <li key={o.slug}>
                <Link to={servicePath(o.slug)} className="card hover">
                  <span className="icon-tile"><Icon name={o.icon} /></span>
                  <span><strong>{o.name}</strong><span className="muted">{o.short}</span></span>
                </Link>
              </li>
            ))}
          </ul>
          <Link to="/services" className="text-link">Compare all seven services <ArrowRight /></Link>
        </div>
      </section>

      <CtaBand
        title={`Is ${s.name} right for you?`}
        text="Start with a free, confidential discovery session. We’ll look at what you want to change and whether coaching is the right way to get there."
      />
    </>
  );
}
