import Seo, { breadcrumbLd } from '../components/Seo.jsx';
import VueIsland from '../components/VueIsland.jsx';
import SocialsGrid from '../vue/SocialsGrid.vue';
import { Reveal, CtaPair } from '../components/ui.jsx';
import { SOCIAL } from '../config.js';

// Until at least one real Instagram/LinkedIn/YouTube link is set in src/config.js this page only lists
// WhatsApp and email, so it is kept out of search results (and the sitemap) as a thin page.
const hasProfiles = [SOCIAL.instagram, SOCIAL.linkedin, SOCIAL.youtube].some(Boolean);

export default function Socials() {
  return (
    <>
      <Seo
        title="Socials: Let’s Connect"
        description="Connect with Radiant Best on WhatsApp, Instagram, LinkedIn, YouTube and email for leadership coaching insights. Like, share, follow and subscribe."
        noindex={!hasProfiles}
        jsonLd={breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Socials', path: '/socials' }])}
      />
      <section className="socials-page">
        <div className="socials-glow" aria-hidden="true" />
        <div className="container">
          <Reveal className="socials-head">
            <p className="eyebrow gold">Socials</p>
            <h1 className="h-display">Let’s Connect!</h1>
            <p className="lead">
              Follow us for short leadership coaching ideas you can use at work.
              If you have a question about coaching, WhatsApp or email is the quickest way to reach us.
            </p>
            <p className="socials-tagline">Like, Share, Follow and Subscribe!</p>
          </Reveal>
          <VueIsland component={SocialsGrid} className="socials-island" />
          <Reveal className="socials-cta">
            <CtaPair />
          </Reveal>
        </div>
      </section>
    </>
  );
}
