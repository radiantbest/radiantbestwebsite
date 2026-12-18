import Seo, { breadcrumbLd } from '../components/Seo.jsx';
import Icon from '../components/Icon.jsx';
import { Reveal, PageHero, CtaBand } from '../components/ui.jsx';
import { USP } from '../data/content.js';

export default function WhatSetsUsApart() {
  return (
    <>
      <Seo
        title="Why Choose Our Leadership Coaching"
        description="What sets Radiant Best apart: coaching built around you, tied to business outcomes, ICF-credentialed coaches, confidentiality and human-led AI support."
        jsonLd={breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'What Sets Us Apart', path: '/what-sets-us-apart' }])}
      />
      <PageHero
        eyebrow="Why Radiant Best"
        title={USP.title}
        lead="Eight things we hold to in every engagement, from the first conversation to the final review."
        crumbs={[{ label: 'What Sets Us Apart' }]}
      />

      <section className="section" aria-label="Our differentiators">
        <div className="container">
          <div className="usp-grid">
            {USP.items.map((u, i) => (
              <Reveal key={u.title} className="usp card hover" delay={(i % 2) * 110}>
                <span className="usp-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span className="icon-tile"><Icon name={u.icon} /></span>
                <h2 className="h-md">{u.title}</h2>
                <ul className="dot-list">
                  {u.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
