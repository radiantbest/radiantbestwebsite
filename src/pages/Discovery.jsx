import { Link, useNavigate } from 'react-router-dom';
import { CalendarCheck, MessagesSquare, Map } from 'lucide-react';
import Seo, { breadcrumbLd } from '../components/Seo.jsx';
import VueIsland from '../components/VueIsland.jsx';
import InquiryForm from '../vue/InquiryForm.vue';
import { Reveal } from '../components/ui.jsx';

const NEXT = [
  { icon: CalendarCheck, when: 'Before', title: 'We fix a time that suits you', text: 'Within one working day we confirm a 30-minute slot, by video or in person in Mumbai.' },
  { icon: MessagesSquare, when: 'During', title: 'A confidential, no-pressure conversation', text: 'Talk through your goals and challenges, get a feel for how coaching works and ask whatever you like.' },
  { icon: Map, when: 'After', title: 'A clear recommendation', text: 'We suggest how to proceed and which programme fits. There is no obligation and no hard sell.' },
];

export default function Discovery() {
  const navigate = useNavigate();
  return (
    <>
      <Seo
        title="Request a Free Discovery Session"
        description="Book a free, confidential leadership coaching discovery session with Radiant Best, in person in Mumbai or by video worldwide."
        jsonLd={breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Free Discovery Session', path: '/free-discovery-session' }])}
      />

      <section className="disc-hero">
        <div className="disc-glow" aria-hidden="true" />
        <div className="disc-grid">
          <Reveal className="disc-left">
            <nav className="breadcrumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span>/ Free Discovery Session</span></nav>
            <h1 className="disc-title">Every coaching engagement starts with a conversation.</h1>
            <div className="disc-copy">
              <p className="disc-sub">Schedule your free discovery session.</p>
              <p>A 30-minute, confidential conversation with Rohini Basangar (ICF PCC) to explore where you are, where you want to be, and how coaching can help you get there.</p>
            </div>
          </Reveal>
          <Reveal className="disc-right" delay={120}>
            <VueIsland component={InquiryForm} props={{ variant: 'discovery', source: 'discovery-page', onNavigate: (p) => navigate(p) }} />
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="next-h">
        <div className="container">
          <Reveal className="section-head center">
            <p className="eyebrow">What happens next</p>
            <h2 id="next-h" className="h-lg">Before, during and after the call</h2>
          </Reveal>
          <div className="grid-3">
            {NEXT.map(({ icon: I, when, title, text }, i) => (
              <Reveal key={when} className="card next-step" delay={i * 100}>
                <span className="next-when">0{i + 1} · {when}</span>
                <span className="icon-tile"><I /></span>
                <h3 className="h-md">{title}</h3>
                <p className="muted">{text}</p>
              </Reveal>
            ))}
          </div>
          <p className="center-note">Prefer to ask a question first? <Link to="/inquiry" className="accent-mint">Send an inquiry</Link>.</p>
        </div>
      </section>
    </>
  );
}
