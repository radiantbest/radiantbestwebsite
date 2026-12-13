import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Seo, { breadcrumbLd } from '../components/Seo.jsx';
import Icon from '../components/Icon.jsx';
import { Reveal, CtaPair, CtaBand } from '../components/ui.jsx';
import { SERVICES, SERVICES_INTRO, MODES, AUDIENCES } from '../data/services.js';
import { SITE } from '../config.js';

function ServiceTabs({ active }) {
  const scroller = useRef(null);
  const scrollBy = (d) => scroller.current?.scrollBy({ left: d * 260, behavior: 'smooth' });
  useEffect(() => {
    const el = scroller.current?.querySelector(`[data-slug="${active}"]`);
    if (el && scroller.current) {
      const s = scroller.current;
      const left = el.offsetLeft - s.clientWidth / 2 + el.clientWidth / 2;
      s.scrollTo({ left, behavior: 'smooth' });
    }
  }, [active]);
  return (
    <div className="svc-tabs-wrap">
      <button type="button" className="svc-tabs-arrow" aria-label="Scroll services left" onClick={() => scrollBy(-1)}><ChevronLeft /></button>
      <nav className="svc-tabs" ref={scroller} aria-label="Services">
        {SERVICES.map((s) => (
          <a key={s.slug} href={`#${s.slug}`} data-slug={s.slug} className={active === s.slug ? 'on' : ''}>{s.name}</a>
        ))}
      </nav>
      <button type="button" className="svc-tabs-arrow" aria-label="Scroll services right" onClick={() => scrollBy(1)}><ChevronRight /></button>
    </div>
  );
}

export default function Services() {
  const [active, setActive] = useState(SERVICES[0].slug);

  // Highlight the service currently in view
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    SERVICES.forEach((s) => { const el = document.getElementById(s.slug); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  const ld = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: SERVICES.map((s, i) => ({
      '@type': 'ListItem', position: i + 1,
      item: { '@type': 'Service', name: s.name, description: `${s.tagline} For: ${s.who}`, provider: { '@type': 'Organization', name: 'Radiant Best' }, areaServed: ['Mumbai', 'Worldwide'], url: `${SITE.url}/services#${s.slug}` },
    })),
  };

  return (
    <>
      <Seo
        title="Leadership Coaching Services"
        description="Leadership coaching services: corporate panel coach, team, women leadership, CXO, executive, emergent leader and entrepreneur coaching, in Mumbai or online."
        jsonLd={[ld, breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }])]}
      />

      <header className="svc-hero hero-gradient">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Services</p>
            <h1 className="h-xl">{SERVICES_INTRO.title}</h1>
            <p className="lead">{SERVICES_INTRO.subtitle}</p>
          </Reveal>
        </div>
      </header>

      <div className="svc-tabs-bar">
        <div className="container"><ServiceTabs active={active} /></div>
      </div>

      <section className="section tight svc-modes" aria-label="Who we coach and how">
        <div className="container">
          <div className="svc-modes-grid">
            {AUDIENCES.map((a) => (
              <div key={a.title} className="svc-mini"><Icon name={a.icon} /><div><strong>{a.title}</strong></div></div>
            ))}
            {MODES.map((m) => (
              <div key={m.title} className="svc-mini gold"><Icon name={m.icon} /><div><strong>{m.title}</strong></div></div>
            ))}
          </div>
        </div>
      </section>

      <section className="svc-list" aria-label="Service details">
        <div className="container">
          {SERVICES.map((s) => (
            <article key={s.slug} id={s.slug} className="svc-detail">
              <Reveal>
                <div className="svc-detail-top">
                  <span className="icon-tile"><Icon name={s.icon} /></span>
                  <h2>{s.name}</h2>
                </div>
                <p className="svc-tagline">{s.tagline}</p>
                <p className="svc-who"><span>Who it’s for:</span> {s.who}</p>
                <ul className="dot-list svc-points">
                  {s.points.map(([b, t]) => <li key={b}><strong>{b}</strong> {t}</li>)}
                </ul>
                <p className="flow-label">A sample engagement flow</p>
                <ol className="flow">
                  {s.flow.map(([t, d], i) => (
                    <li key={t} style={{ '--d': `${i * 70}ms` }}>
                      <span className="flow-num">{i + 1}</span>
                      <strong>{t}</strong>
                      <span>{d}</span>
                    </li>
                  ))}
                </ol>
                <hr />
                <p className="svc-see">Want to know how this would work in your situation?</p>
                <CtaPair />
                <p className="svc-icf">ICF focus: {s.icf}</p>
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
