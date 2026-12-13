import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { COACH } from '../data/content.js';
import { CountUp } from './ui.jsx';
import GrowthJourney from './GrowthJourney.jsx';

// Home dashboard: top bar, hero card, and two cards below (key-numbers carousel + growth chart).

const MOMENTUM = [
  { big: '7', sup: '', title: 'Coaching services', text: 'All seven follow ICF ethics, with clear three-way agreements and progress measured against agreed goals.' },
  { big: '1,000', sup: '+', title: 'Workforce led as an HR leader', text: 'Rohini’s two decades in corporate roles, across engineering, manufacturing and real estate, shape how she coaches.' },
  { big: '2', sup: '', title: 'Ways to be coached', text: 'Face to face within Mumbai, or by secure video call wherever you are.' },
  { big: '6–9', sup: 'mo', title: 'Typical team coaching programme', text: 'A foundation phase, a team diagnostic, coaching cycles and a final review of what has stuck, against agreed success measures.' },
  { big: '360', sup: '°', title: 'Evidence-led coaching', text: 'We start from 360 feedback and stakeholder input, so the work is based on how others actually experience your leadership.' },
];

function Momentum() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = MOMENTUM.length;
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => setI((v) => (v + 1) % n), 5200);
    return () => clearTimeout(t);
  }, [i, paused, n]);
  const s = MOMENTUM[i];
  return (
    <div className="dash-card momentum" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <h3 className="dash-card-title">In numbers</h3>
      <div className="momentum-body" aria-live="polite">
        <div key={i} className="momentum-slide">
          <p className="momentum-big">{s.big}<sup>{s.sup}</sup> <ArrowUpRight className="momentum-arrow" aria-hidden="true" /></p>
          <p className="momentum-text"><span>{s.title}</span> {s.text}</p>
        </div>
      </div>
      <div className="momentum-nav">
        <button type="button" aria-label="Previous highlight" onClick={() => setI((i - 1 + n) % n)}><ChevronLeft /></button>
        <div className="momentum-bars" role="tablist" aria-label="Highlights">
          {MOMENTUM.map((m, k) => (
            <button key={k} type="button" role="tab" aria-selected={k === i} aria-label={m.title} className={k === i ? 'on' : k < i ? 'done' : ''} onClick={() => setI(k)}>
              <span style={k === i && !paused ? { animationDuration: '5.2s' } : undefined} />
            </button>
          ))}
        </div>
        <button type="button" aria-label="Next highlight" onClick={() => setI((i + 1) % n)}><ChevronRight /></button>
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <div className="dashboard" aria-label="Radiant Best overview dashboard">
      {/* Top bar (the sidebar's page navigation was removed: the site header already covers it) */}
      <div className="dash-top">
        <Link to="/" className="dash-logo" aria-label="Radiant Best home">
          <img src="/images/monogram-light.png" alt="" width="34" height="34" />
          <span><span className="bw">Radiant</span> <span className="bw">Best</span></span>
        </Link>
        <Link to="/about" className="panel-profile dash-profile">
          <img src={COACH.portrait} alt="" loading="lazy" />
          <div><strong>{COACH.name}</strong><span>Lead Coach · ICF PCC</span></div>
        </Link>
      </div>

      <div className="dash-main">
        <div className="dash-hero">
          <div className="dash-hero-bg" aria-hidden="true" />
          <div className="dash-hero-copy">
            <h3>Coaching for leaders<br />at every level</h3>
            <Link to="/services" className="btn btn-white btn-sm">See the services</Link>
          </div>
          <div className="dash-hero-stat">
            <span>Years of corporate &amp; HR leadership experience</span>
            <strong><CountUp value="20" suffix="+" /></strong>
          </div>
        </div>
        <div className="dash-row">
          <Momentum />
          <GrowthJourney />
        </div>
      </div>
    </div>
  );
}
