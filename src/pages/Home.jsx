import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, Star, Quote } from 'lucide-react';
import Seo from '../components/Seo.jsx';
import Dashboard from '../components/Dashboard.jsx';
import Icon from '../components/Icon.jsx';
import { Reveal, CtaPair, CtaBand, MoreLink, brandify } from '../components/ui.jsx';
import { COACHING_INTRO, TESTIMONIALS, COACH } from '../data/content.js';
import { SERVICES, AUDIENCES, MODES } from '../data/services.js';
import { POSTS } from '../data/blog.js';

const TRUST = ['Marathon Group', 'Raymond Group', 'Gunnebo India', 'PhysicsWallah', 'Sanvo Resorts', 'Swayam Realty', 'Dhirty Hands'];

export default function Home() {
  const t = TESTIMONIALS[3];
  return (
    <>
      <Seo
        description="Leadership coaching in Mumbai and online with Rohini Basangar (ICF PCC): CXO, executive, emergent, women leadership, team and entrepreneur coaching."
      />

      {/* ---------- Hero ---------- */}
      <section className="home-hero">
        <div className="hero-glow" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow gold">Leadership coaching · Mumbai &amp; worldwide</p>
            <h1 className="h-display">Become your <em className="serif-it bw">Radiant</em> <em className="serif-it bw">Best</em>.</h1>
            <p className="lead">
              ICF-aligned coaching that helps high-potential individuals, leaders and entrepreneurs make the innermost shift,
              from how they think to how they lead. In person in Mumbai, by video anywhere in the world.
            </p>
            <CtaPair inquiryLabel="Make an Inquiry" inquiryClass="btn-ghost" size="btn-lg" className="hero-ctas" />
            <ul className="hero-proof">
              <li><BadgeCheck aria-hidden="true" /> ICF Professional Certified Coach</li>
              <li><Star aria-hidden="true" /> Top 10 Prominent Business Coaches 2024</li>
            </ul>
          </div>
          <div className="hero-visual">
            <div className="hero-arch">
              <img src="/images/coach-portrait.jpg" alt="Rohini Basangar, Lead Coach at Radiant Best" width="600" height="800" fetchPriority="high" />
            </div>
            <div className="float-card fc-1">
              <span className="fc-label">Lead Coach</span>
              <strong>Rohini Basangar</strong>
              <span className="fc-sub">ICF PCC · 20+ yrs corporate &amp; HR leadership</span>
            </div>
            <div className="float-card fc-2">
              <span className="fc-big">3A</span>
              <span className="fc-sub">Awareness · Action · Acceptance</span>
              <span className="fc-bar"><i /></span>
            </div>
          </div>
        </div>
        <div className="trust-strip" aria-label="Experience and clients">
          <p>Leadership experience and coaching clients across</p>
          <div className="marquee">
            <div className="marquee-track">
              {[...TRUST, ...TRUST].map((n, i) => <span key={i} aria-hidden={i >= TRUST.length}>{n}</span>)}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Introduction to coaching (sits above the dashboard) ---------- */}
      <section className="section intro-coaching" aria-labelledby="intro-title">
        <div className="container">
          <div className="intro-grid">
            <Reveal className="intro-text">
              <p className="eyebrow">Introduction to coaching</p>
              <h2 id="intro-title" className="h-xl">{COACHING_INTRO.title}</h2>
              <p className="lead intro-firstline">{COACHING_INTRO.paragraphs[0]}</p>
              {COACHING_INTRO.paragraphs.slice(1).map((p, i) => <p key={i} className="intro-p">{p}</p>)}
            </Reveal>
            <Reveal className="intro-media" delay={120}>
              <img src="/images/workshop-session.jpg" alt="A coaching conversation in a leadership workshop" loading="lazy" width="1024" height="768" />
              <blockquote>
                You bring the situation. Coaching helps you think it through and decide what to do next.
              </blockquote>
            </Reveal>
          </div>

          <Reveal className="benefits-head">
            <h3 className="h-lg">{COACHING_INTRO.benefitsTitle}</h3>
            <p className="muted">{COACHING_INTRO.benefitsLead}</p>
          </Reveal>
          <div className="benefits-grid">
            {COACHING_INTRO.benefits.map((b, i) => (
              <Reveal key={b.title} className="benefit card hover" delay={(i % 4) * 70}>
                <span className="icon-tile"><Icon name={b.icon} /></span>
                <h4>{b.title}</h4>
                <p>{b.text}</p>
              </Reveal>
            ))}
          </div>
          <Reveal as="p" className="intro-closing">{COACHING_INTRO.closing}</Reveal>
        </div>
      </section>

      {/* ---------- Dashboard ---------- */}
      <section className="section dash-section" aria-labelledby="dash-title">
        <div className="container">
          <Reveal className="section-head center">
            <p className="eyebrow gold">At a glance</p>
            <h2 id="dash-title" className="h-lg">What to expect from coaching with us</h2>
            <p>Our services, the experience behind them and the three stages of how <span className="bw">Radiant Best</span> coaches.</p>
          </Reveal>
          <Reveal><Dashboard /></Reveal>
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section className="section alt" aria-labelledby="svc-title">
        <div className="container">
          <div className="split-head">
            <Reveal className="section-head">
              <p className="eyebrow">Services</p>
              <h2 id="svc-title" className="h-lg">Seven coaching services</h2>
              <p>Each one follows ICF ethics, starts with a clear agreement and measures progress against your goals.</p>
            </Reveal>
            <MoreLink to="/services">View all services</MoreLink>
          </div>
          <div className="svc-grid">
            {SERVICES.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 80}>
                <Link to={`/services#${s.slug}`} className="svc-card card hover">
                  <span className="icon-tile"><Icon name={s.icon} /></span>
                  <h3>{s.name}</h3>
                  <p>{s.short}</p>
                  <span className="svc-more">Learn more <ArrowRight aria-hidden="true" /></span>
                </Link>
              </Reveal>
            ))}
            <Reveal delay={160}>
              <div className="svc-card card svc-card-cta">
                <h3>Not sure where to start?</h3>
                <p>Book a free, no-obligation conversation. We’ll talk through your goals and which kind of coaching suits you.</p>
                <Link to="/free-discovery-session" className="btn btn-discovery btn-sm">Request Free Discovery Session</Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- Who & how ---------- */}
      <section className="section" aria-labelledby="who-title">
        <div className="container">
          <Reveal className="section-head center">
            <p className="eyebrow">Who we coach</p>
            <h2 id="who-title" className="h-lg">For high-potentials, leaders and entrepreneurs</h2>
          </Reveal>
          <div className="grid-3">
            {AUDIENCES.map((a, i) => (
              <Reveal key={a.title} className="card audience" delay={i * 90}>
                <span className="icon-tile"><Icon name={a.icon} /></span>
                <h3 className="h-md">{a.title}</h3>
                <p className="muted">{a.text}</p>
              </Reveal>
            ))}
          </div>
          <div className="modes">
            {MODES.map((m, i) => (
              <Reveal key={m.title} className="mode" delay={i * 100}>
                <span className="icon-tile"><Icon name={m.icon} /></span>
                <div>
                  <span className="chip mint">{m.chip}</span>
                  <h3>{m.title}</h3>
                  <p className="muted">{m.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Testimonial teaser ---------- */}
      <section className="section alt" aria-labelledby="tq-title">
        <div className="container">
          <Reveal className="home-quote">
            <Quote className="home-quote-mark" aria-hidden="true" />
            <h2 id="tq-title" className="visually-hidden">What clients say</h2>
            <blockquote>“{t.highlight}”</blockquote>
            <div className="home-quote-who">
              <img src={t.photo} alt={t.name} loading="lazy" />
              <div><strong>{t.name}</strong><span>{t.role}</span></div>
            </div>
            <MoreLink to="/testimonials">Read all client stories</MoreLink>
          </Reveal>
        </div>
      </section>

      {/* ---------- Coach teaser ---------- */}
      <section className="section" aria-labelledby="coach-title">
        <div className="container coach-teaser">
          <Reveal className="coach-teaser-img">
            <img src="/images/coach-library.jpg" alt="Rohini Basangar" loading="lazy" width="600" height="600" />
          </Reveal>
          <Reveal delay={120}>
            <p className="eyebrow gold">Meet your lead coach</p>
            <h2 id="coach-title" className="h-lg">{COACH.name}</h2>
            <p className="lead">{brandify(COACH.summary)}</p>
            <div className="cta-pair" style={{ marginTop: 26 }}>
              <Link to="/about" className="btn btn-mint">About Rohini <ArrowRight /></Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Blog teaser ---------- */}
      <section className="section alt" aria-labelledby="blog-title">
        <div className="container">
          <div className="split-head">
            <Reveal className="section-head">
              <p className="eyebrow gold">Blog</p>
              <h2 id="blog-title" className="h-lg">Coaching Nuggets</h2>
              <p>Practical ideas for leaders, from the coaching room to your next meeting.</p>
            </Reveal>
            <MoreLink to="/blog">All articles</MoreLink>
          </div>
          <div className="grid-3">
            {POSTS.slice(0, 3).map((p, i) => (
              <Reveal key={p.slug} delay={i * 90}>
                <Link to={`/blog/${p.slug}`} className="post-card">
                  <div className="post-card-img"><img src={p.cover} alt={p.coverAlt} loading="lazy" /></div>
                  <span className="chip mint">{p.category}</span>
                  <h3>{p.title}</h3>
                  <p className="muted">{p.excerpt}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
