import { useNavigate } from 'react-router-dom';
import { Phone, Mail, MapPin, Video, Clock } from 'lucide-react';
import Seo, { breadcrumbLd } from '../components/Seo.jsx';
import VueIsland from '../components/VueIsland.jsx';
import InquiryForm from '../vue/InquiryForm.vue';
import { Reveal } from '../components/ui.jsx';
import { BrandIcon } from '../components/BrandIcons.jsx';
import { SITE, SOCIAL } from '../config.js';

export default function Inquiry() {
  const navigate = useNavigate();
  return (
    <>
      <Seo
        title="Contact a Leadership Coach in Mumbai"
        description="Contact Radiant Best for leadership coaching in Mumbai or online. Call +91 99690 44441, email the.radiantbest@gmail.com or send an inquiry."
        jsonLd={[
          { '@context': 'https://schema.org', '@type': 'ContactPage', name: 'Inquiry', url: `${SITE.url}/inquiry` },
          breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Inquiry', path: '/inquiry' }]),
        ]}
      />
      <section className="section inquiry-page hero-gradient">
        <div className="container">
          <div className="inquiry-shell">
            <Reveal className="inquiry-form">
              <p className="eyebrow magenta">Inquiry</p>
              <h1 className="rb-heading">Let’s work <span className="accent-gold">together</span>.</h1>
              <p className="muted" style={{ marginBottom: 26 }}>Tell us a little about you and we’ll get back to you within one working day.</p>
              <VueIsland component={InquiryForm} props={{ variant: 'inquiry', source: 'inquiry-page', onNavigate: (p) => navigate(p) }} />
            </Reveal>
            <Reveal className="inquiry-visual" delay={120}>
              <div className="iv-frame">
                <img src="/images/workshop-flipchart.jpg" alt="Rohini Basangar coaching a leadership team at a flip chart" />
                <div className="iv-caption">
                  <p>A bigger role, a team going through change, a business to build: tell us what you are working on, and we’ll suggest where to start on becoming your <span>Radiant Best</span>.</p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="contact-cards">
            <a className="contact-card" href={`tel:${SITE.phoneE164}`}><Phone aria-hidden="true" /><span>Call</span><strong>{SITE.phoneDisplay}</strong></a>
            <a className="contact-card" href={SOCIAL.whatsapp} target="_blank" rel="noopener noreferrer"><BrandIcon name="whatsapp" /><span>WhatsApp</span><strong>{SITE.phoneDisplay}</strong></a>
            <a className="contact-card" href={`mailto:${SITE.email}`}><Mail aria-hidden="true" /><span>Email</span><strong>{SITE.email}</strong></a>
            <div className="contact-card"><MapPin aria-hidden="true" /><span>In person</span><strong>Mumbai &amp; MMR</strong></div>
            <div className="contact-card"><Video aria-hidden="true" /><span>Online</span><strong>Worldwide, by video</strong></div>
            <div className="contact-card"><Clock aria-hidden="true" /><span>Hours</span><strong>Mon–Sat, 9am–7pm IST</strong></div>
          </div>
        </div>
      </section>
    </>
  );
}
