import { ArrowRight, Heart, Sparkles } from 'lucide-react';
import Seo, { breadcrumbLd } from '../components/Seo.jsx';
import Icon from '../components/Icon.jsx';
import { Reveal, CtaBand, CtaPair } from '../components/ui.jsx';
import { AI_COACHING as A } from '../data/content.js';

function ComparePanel({ tone, icon, eyebrow, id, title, items }) {
  return (
    <div className={`ai-panel ai-panel-${tone}`}>
      <Reveal className="section-head">
        <p className="eyebrow">{icon} {eyebrow}</p>
        <h2 id={id} className="h-lg">{title}</h2>
      </Reveal>
      <div className="ai-list">
        {items.map((x, i) => (
          <Reveal key={x.title} className="ai-item" delay={(i % 2) * 80}>
            <span className="icon-tile"><Icon name={x.icon} /></span>
            <div>
              <h3>{x.title}</h3>
              <p>{x.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export default function AiSmartCoaching() {
  return (
    <>
      <Seo
        title="AI Smart Coaching: Human-Led, AI-Enabled"
        description="AI Smart Coaching at Radiant Best: AI helps with preparation, practice between sessions and nudges, while the coaching conversation itself stays 100% human."
        jsonLd={breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'AI Smart Coaching', path: '/ai-smart-coaching' }])}
      />

      <header className="ai-hero">
        <div className="ai-orbs" aria-hidden="true"><i /><i /><i /></div>
        <div className="container">
          <Reveal>
            <p className="eyebrow gold">New · AI Smart Coaching</p>
            <h1 className="h-display">{A.title}</h1>
            <p className="lead">{A.subtitle}</p>
            <div style={{ marginTop: 30 }}><CtaPair /></div>
          </Reveal>
        </div>
      </header>

      <section className="section" aria-labelledby="ai-use">
        <div className="container">
          <p className="ai-swipe-hint" aria-hidden="true">Swipe to compare <ArrowRight size={15} /></p>
          {/* Two matching panels that make the contrast: cool teal = AI support, warm pink/gold = the human core */}
          <div className="ai-panels">
            <ComparePanel
              tone="ai" icon={<Sparkles size={14} />} eyebrow="AI-enabled support" id="ai-use"
              title={A.aiTitle} items={A.ai}
            />
            <ComparePanel
              tone="human" icon={<Heart size={14} />} eyebrow="The human core"
              title={A.humanTitle.split('100%').flatMap((part, i) => (i ? [<span key={i} className="accent-gold">100%</span>, part] : [part]))}
              items={A.human}
            />
          </div>
        </div>
      </section>
      <CtaBand title="Coaching that’s smarter between sessions, and fully human within them." text="Ask us how AI-supported preparation, practice and progress tracking would work in your own coaching." />
    </>
  );
}
