import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, ZoomIn, Quote } from 'lucide-react';
import Seo, { breadcrumbLd } from '../components/Seo.jsx';
import { Reveal, CtaPair, CtaBand, CountUp, Lightbox, brandify } from '../components/ui.jsx';
import { COACH } from '../data/content.js';
import { SITE } from '../config.js';

export default function About() {
  const [lb, setLb] = useState(null);
  const personLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE.url}/about#rohini`,
    name: COACH.name,
    jobTitle: 'Lead Coach, Radiant Best',
    image: SITE.url + COACH.portrait,
    worksFor: { '@type': 'Organization', name: 'Radiant Best' },
    hasCredential: COACH.credentials.map((c) => ({ '@type': 'EducationalOccupationalCredential', name: c.title, recognizedBy: { '@type': 'Organization', name: c.issuer } })),
    address: { '@type': 'PostalAddress', addressLocality: 'Mumbai', addressCountry: 'IN' },
  };

  return (
    <>
      <Seo
        title="Rohini Basangar, ICF PCC Leadership Coach"
        description="Rohini Basangar, Lead Coach at Radiant Best: ICF PCC, HR leader with 20+ years of corporate experience, and a SiliconIndia Top 10 Business Coach 2024."
        image={COACH.portrait}
        jsonLd={[personLd, breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }])]}
      />

      <section className="about-hero">
        <div className="container about-hero-grid">
          <Reveal className="about-hero-copy">
            <nav className="breadcrumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span>/ About</span></nav>
            <p className="eyebrow gold">About the coach</p>
            <h1 className="h-xl">{COACH.name}</h1>
            <p className="about-role">{COACH.title} · {COACH.credential}</p>
            <p className="lead">{brandify(COACH.summary)}</p>
            <CtaPair />
          </Reveal>
          <Reveal className="about-hero-img" delay={120}>
            <img src={COACH.portrait} alt="Rohini Basangar, ICF PCC leadership coach" width="600" height="800" fetchPriority="high" />
            <div className="about-badge"><strong>ICF</strong><span>PCC</span></div>
          </Reveal>
        </div>
      </section>

      <section className="section tight about-stats" aria-label="Highlights">
        <div className="container grid-4">
          {COACH.stats.map((s, i) => (
            <Reveal key={s.label} className="stat" delay={i * 80}>
              <strong><CountUp value={s.value} suffix={s.suffix} /></strong>
              <span>{s.label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="story-title">
        <div className="container about-story">
          <Reveal className="about-story-imgs">
            <img src="/images/coach-desk.jpg" alt="Rohini at work" loading="lazy" />
            <img src="/images/coach-saree.jpg" alt="Rohini Basangar portrait" loading="lazy" />
          </Reveal>
          <Reveal delay={100}>
            <p className="eyebrow">Her story</p>
            <h2 id="story-title" className="h-lg">From HR leadership to coaching</h2>
            {COACH.bio.map((p, i) => <p key={i} className="about-p">{brandify(p)}</p>)}
            <div className="exp-chips">
              {COACH.experience.map((e) => <span key={e} className="chip">{e}</span>)}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section alt" aria-labelledby="phil-title">
        <div className="container">
          <Reveal className="section-head center">
            <p className="eyebrow gold">Coaching philosophy</p>
            <h2 id="phil-title" className="h-lg">Awareness. Action. Acceptance.</h2>
            <p>{COACH.philosophy.lead}</p>
          </Reveal>
          <div className="phases">
            {COACH.philosophy.phases.map((p, i) => (
              <Reveal key={p.title} className="phase card" delay={i * 110}>
                <span className="phase-num">0{i + 1}</span>
                <h3 className="h-md">{p.title}</h3>
                <p className="muted">{p.text}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="phil-quote">
            <Quote aria-hidden="true" />
            <p>{COACH.philosophy.quote}</p>
            <p className="phil-quote-by">– {COACH.philosophy.quoteBy}</p>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="topics-title">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">Topics we explore</p>
            <h2 id="topics-title" className="h-lg">We all need help to realise what we want most</h2>
          </Reveal>
          <ol className="topics">
            {COACH.topics.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={(i % 4) * 60}>
                <span className="topic-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{t}</h3>
                <p className="muted">{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section alt" aria-labelledby="cred-title">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow gold">Credentials &amp; recognition</p>
            <h2 id="cred-title" className="h-lg">Certificates and recognition</h2>
            <p>Tap a certificate to view it in full.</p>
          </Reveal>
          <div className="cert-grid">
            {COACH.credentials.map((c, i) => (
              <Reveal key={c.src} delay={(i % 2) * 90}>
                <button type="button" className="cert" onClick={() => setLb(c)} aria-label={`View certificate: ${c.title}`}>
                  <span className="cert-img"><img src={c.src} alt={`${c.title}, ${c.issuer}`} loading="lazy" /><ZoomIn className="cert-zoom" aria-hidden="true" /></span>
                  <span className="cert-meta"><strong>{c.title}</strong><span>{c.issuer} · {c.year}</span></span>
                </button>
              </Reveal>
            ))}
          </div>

          <Reveal className="feature card">
            <img src={COACH.feature.image} alt="SiliconIndia magazine cover featuring Rohini Basangar" loading="lazy" />
            <div>
              <p className="eyebrow">In the press</p>
              <h3 className="h-md">{COACH.feature.title}</h3>
              <p className="muted">{COACH.feature.text}</p>
              <a className="text-link" href={COACH.feature.link} target="_blank" rel="noopener noreferrer">Read the feature <ExternalLink /></a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="gal-title">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">In action</p>
            <h2 id="gal-title" className="h-lg">Workshops, programmes and talks</h2>
          </Reveal>
          <div className="gallery">
            {COACH.gallery.map((g, i) => (
              <Reveal key={g.src} className={`g-${i}`} delay={i * 70}>
                <button type="button" onClick={() => setLb(g)} aria-label={`View photo: ${g.alt}`}><img src={g.src} alt={g.alt} loading="lazy" /></button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Ready to become your Radiant Best?" text="Start with a free discovery session: a confidential conversation about where you are, where you want to be, and whether coaching with Rohini is the right fit." />
      <Lightbox item={lb} onClose={() => setLb(null)} />
    </>
  );
}
