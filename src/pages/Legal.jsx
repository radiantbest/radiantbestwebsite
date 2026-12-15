import Seo from '../components/Seo.jsx';
import { PageHero } from '../components/ui.jsx';
import { SITE } from '../config.js';

// Have a lawyer review this before launch. AdSense requires the advertising and cookie disclosures below.
const UPDATED = '15 December 2026';
const site = SITE.url.replace('https://', '');
const mail = <a href={`mailto:${SITE.email}`}>{SITE.email}</a>;
const ext = (href, label) => <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>;

function Privacy() {
  return (
    <>
      <p>This policy explains what personal data <span className="bw">Radiant Best</span> (“we”, “us”), a leadership coaching practice in {SITE.city}, India, collects through {site}, why, and what you can do about it. If anything here is unclear, write to {mail}.</p>

      <h2>What we collect</h2>
      <ul>
        <li><strong>What you send us.</strong> When you use the inquiry or discovery session form: your name, email address, mobile number, and, if you choose to add them, your company, designation, the service you are interested in, how you would like to be contacted and your message. If you call, email or WhatsApp us, we receive whatever you share there.</li>
        <li><strong>How you found us.</strong> When you arrive from an ad or a link, we note the source, campaign and search keyword in the web address (such as utm_source or Google’s gclid), the page you landed on, the site that referred you, your device type (mobile, tablet or desktop) and the date of your first visit. This is kept in your browser’s own storage (the first visit for up to 90 days, the current visit until you close the tab) and is only sent to us if you submit a form, together with your form details, so we know which advertising brings genuine enquiries. It never includes anything you type unless you submit.</li>
        <li><strong>What else your browser stores for this site.</strong> Whether the inquiry pop-up has already shown, the date you last sent the form, and, for up to six hours, a copy of your submission so the thank-you page can show it back to you. These stay on your device and you can clear them in your browser settings.</li>
        <li><strong>How the site is used.</strong> We use Google Analytics to count visits and see which pages are read, as described below.</li>
        <li><strong>Advertising cookies and measurement.</strong> We use Google Ads and Google Analytics, and may use Google AdSense, which use cookies as described below.</li>
      </ul>
      <p>Our fonts are stored on our own server, so loading a page does not send your data to a font service.</p>

      <h2>How we use it</h2>
      <p>To reply to your inquiry, arrange a discovery session or coaching engagement you asked for, and keep a record of that correspondence. We also use the “how you found us” details above to see which of our ads and pages bring real enquiries, so we can spend less on advertising that doesn’t. We do not sell personal data, and we do not add you to a mailing list without asking.</p>

      <h2>Who else handles it</h2>
      <ul>
        <li><strong>Form storage and delivery:</strong> the details you send through our forms are stored in a secure database hosted by {ext('https://supabase.com/privacy', 'Supabase')}, which only we can access, and a copy is passed to our inbox by {ext('https://web3forms.com/privacy', 'Web3Forms')}. If neither service is available, the form opens your own email app instead.</li>
        <li><strong>Email and messaging:</strong> we use Gmail and WhatsApp to correspond, under Google’s and WhatsApp’s own privacy policies.</li>
        <li><strong>New-enquiry alerts:</strong> when you submit a form, an email notification with your details is sent to our own inbox through {ext('https://resend.com/legal/privacy-policy', 'Resend')}.</li>
        <li><strong>Advertising and measurement:</strong> Google, as described in the next section.</li>
      </ul>
      <p>We may also disclose information if the law requires it.</p>

      <h2>Advertising and cookies</h2>
      <p><strong>Google Ads.</strong> We advertise this site with Google Ads and use Google’s conversion tracking and may use remarketing:</p>
      <ul>
        <li>When you arrive from one of our ads and later submit a form, call us or tap WhatsApp, Google’s tag records that this action happened, so we can see which ads work. We send Google the action and an enquiry reference number, never your name, email, phone number or message.</li>
        <li>With remarketing, Google may show our ads to people who have visited this site, on Google Search and on other sites and apps. Google uses cookies to do this.</li>
        <li>You can turn off personalised ads, including remarketing, in {ext('https://myadcenter.google.com', 'My Ad Center')} or {ext('https://adssettings.google.com', 'Google Ads Settings')}.</li>
        <li>For visitors in the European Economic Area, the UK and Switzerland, Google’s advertising and measurement cookies stay off by default (Google Consent Mode) unless you give consent. See {ext('https://business.safety.google/privacy/', 'Google’s business data responsibility')} for how Google handles this data.</li>
      </ul>
      <p><strong>Google Analytics.</strong> We use Google Analytics to understand how visitors use this site, so we can improve it:</p>
      <ul>
        <li>Google Analytics sets cookies on your device and records the pages you view, how long you stay, how you arrived (for example from a search or an ad), your device and browser type, and your approximate location (city or region, worked out from your IP address, which Google Analytics does not store or show us).</li>
        <li>When you submit a form, it records that an enquiry was sent and which service it was about, never your name, email, phone number or message.</li>
        <li>We see this only as totals and trends; we cannot identify you from it. Google keeps this data for up to 14 months.</li>
        <li>You can stop Google Analytics from collecting data about your visits with the {ext('https://tools.google.com/dlpage/gaoptout', 'Google Analytics opt-out browser add-on')}, or by blocking or deleting cookies in your browser.</li>
      </ul>
      <p><strong>Google AdSense.</strong> We may display advertisements on this site through Google AdSense. In connection with that:</p>
      <ul>
        <li>Third-party vendors, including Google, use cookies to serve ads based on your previous visits to this website and other websites.</li>
        <li>Google’s use of advertising cookies enables it and its partners to serve ads to you based on your visits to this and other sites on the internet.</li>
        <li>You can opt out of personalised advertising in {ext('https://adssettings.google.com', 'Google Ads Settings')}. You can also opt out of some third-party vendors’ use of cookies for personalised advertising at {ext('https://www.aboutads.info/choices/', 'www.aboutads.info')} or, in Europe, {ext('https://www.youronlinechoices.eu/', 'www.youronlinechoices.eu')}.</li>
        <li>Visitors from the European Economic Area, the UK and Switzerland are asked for consent through Google’s consent message before personalised ads are shown.</li>
      </ul>
      <p>Read more about {ext('https://policies.google.com/technologies/partner-sites', 'how Google uses information from sites that use its services')} and {ext('https://policies.google.com/technologies/ads', 'how Google uses cookies in advertising')}.</p>

      <h2>Coaching confidentiality</h2>
      <p>What you discuss in coaching stays between you and your coach. When an employer sponsors your coaching, we agree up front, in writing, what (if anything) is reported back, and it is never the content of your sessions. We follow the International Coaching Federation (ICF) Code of Ethics.</p>

      <h2>How long we keep it</h2>
      <p>Inquiries that do not lead to an engagement are deleted within 24 months. Records of coaching engagements are kept for as long as the engagement lasts and for as long afterwards as we need them for accounting or legal reasons.</p>

      <h2>Your rights</h2>
      <p>Under India’s Digital Personal Data Protection Act, 2023 (and, where it applies to you, the GDPR), you can ask to see the personal data we hold about you, have it corrected or deleted, or withdraw consent you gave us. Email {mail} and we will respond within 30 days. If you are not satisfied with our response, you may complain to the Data Protection Board of India or your local data protection authority.</p>

      <h2>Children</h2>
      <p>This site and our coaching are meant for adults. We do not knowingly collect data from anyone under 18.</p>

      <h2>Changes to this policy</h2>
      <p>If we change this policy, we will update the date at the top of this page. Significant changes will also be noted on the home page for 30 days.</p>

      <h2>Contact</h2>
      <p>{SITE.leadCoach}, <span className="bw">Radiant Best</span>, {SITE.city}, India · <a href={`tel:${SITE.phoneE164}`}>{SITE.phoneDisplay}</a> · {mail}</p>
    </>
  );
}

function Terms() {
  return (
    <>
      <p>These terms apply to your use of {site}. By using the site you agree to them; if you don’t agree, please stop using it.</p>

      <h2>Information, not advice</h2>
      <p>Articles and other material on this site are general information about leadership and coaching. They are not medical, psychological, legal or financial advice, and coaching is not therapy. If you are dealing with a mental health concern, please speak to a qualified professional.</p>

      <h2>Client stories and results</h2>
      <p>Testimonials are shared with the clients’ permission, in their own words. Every person and situation is different, and we cannot promise that you will get the same results.</p>

      <h2>Coaching engagements</h2>
      <p>Coaching is provided under a separate written agreement that sets out scope, fees, scheduling, cancellation and confidentiality. If that agreement and these terms ever conflict, the agreement applies.</p>

      <h2>Our content</h2>
      <p>The text, photographs, illustrations, the <span className="bw">Radiant Best</span> name and the logo belong to <span className="bw">Radiant Best</span> or are used with permission. You are welcome to share links to our pages and to quote short passages with credit. Please ask before reproducing anything more.</p>

      <h2>Advertising</h2>
      <p>The site may show ads served by Google. Ads are chosen by Google, not by us, and appearing on this site does not mean we endorse the advertiser. See our <a href="/privacy-policy">privacy policy</a> for how advertising cookies work and how to opt out.</p>

      <h2>Links to other sites</h2>
      <p>We link to other websites where it is useful. We do not control them and are not responsible for their content or privacy practices.</p>

      <h2>Liability</h2>
      <p>We take care to keep this site accurate and available, but we cannot guarantee that it will always be either. To the extent the law allows, we are not liable for loss arising from your use of the site.</p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of India, and the courts of {SITE.city} have jurisdiction.</p>

      <h2>Contact</h2>
      <p>Questions about these terms: {mail}.</p>
    </>
  );
}

export default function Legal({ kind }) {
  const isPrivacy = kind === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms of Use';
  return (
    <>
      <Seo
        title={title}
        description={isPrivacy
          ? 'How Radiant Best collects, uses and protects your data: inquiry forms, cookies, Google Analytics and Google ads, and how to exercise your rights.'
          : 'The terms that apply when you use the Radiant Best website: use of content, coaching engagements, advertising, external links and how to contact us.'}
      />
      <PageHero title={title} lead={`Last updated ${UPDATED}`} crumbs={[{ label: title }]} />
      <section className="section">
        <div className="container narrow prose">{isPrivacy ? <Privacy /> : <Terms />}</div>
      </section>
    </>
  );
}
