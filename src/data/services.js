// Services page data. Each slug doubles as the page anchor (#slug).
export const SERVICES_INTRO = {
  title: 'Seven ways we work with leaders',
  subtitle: 'Every service follows ICF ethics, starts with a clear agreement and tracks progress against the goals you set.',
};

export const SERVICES = [
  {
    slug: 'corporate-empanelled-coach',
    name: 'Corporate Empanelled Coach',
    short: 'An ICF-aligned coach for your organisation’s coaching panel.',
    tagline: 'A coach your HR team can put on the panel with confidence.',
    who: 'HR, L&D and talent leaders building coaching into their leadership development.',
    points: [
      ['Standards you can rely on.', 'ICF-aligned ethics, defined processes and consistent quality across engagements.'],
      ['Clear three-way agreements.', 'Coachee, sponsor and coach roles are documented before sessions begin.'],
      ['Reporting without breaching trust.', 'Themes and progress reported to HR, never confidential content.'],
      ['Easy to run.', 'Coach matching, scheduling and programme check-ins that fit your HR cycle.'],
    ],
    flow: [
      ['Onboarding with HR', 'Programme goals, policies, reporting'],
      ['Coach matching', 'Chemistry sessions and selection'],
      ['Three-way contract', 'Coachee, sponsor and coach'],
      ['Coaching sessions', 'Cadence set to the programme'],
      ['Progress reporting', 'Aggregate themes and attendance'],
      ['Programme review', 'Outcomes and insights for HR'],
    ],
    icf: 'Demonstrates Ethical Practice; Establishes and Maintains Agreements.',
    icon: 'Building2',
  },
  {
    slug: 'team-coaching',
    name: 'Team Coaching',
    short: 'Align the team on purpose, trust and how decisions get made.',
    tagline: 'Develop each person while getting the whole team pulling in the same direction.',
    who: 'Leadership teams, project teams and teams in transition.',
    points: [
      ['The team is the client.', 'We coach the team as a whole, so it can see how it really works together and agree how to reach the goals it shares.'],
      ['Not training or facilitation.', 'We help the team find its own answers instead of delivering a programme to it.'],
      ['Dynamics made visible.', 'Trust, roles, conflict and decision patterns are explored together.'],
      ['Experiments that stick.', 'The team designs and tests new ways of working in real time.'],
    ],
    flow: [
      ['Sponsor and team contract', 'Purpose, ground rules, confidentiality'],
      ['Team diagnostic', 'Dynamics, strengths, friction points'],
      ['Shared purpose', 'Common goals and team agreements'],
      ['Coaching cycles', 'Reflect, experiment, review'],
      ['Embed norms', 'New habits in meetings and decisions'],
      ['Review and next stage', 'Results and ongoing plan'],
    ],
    icf: 'ICF Team Coaching Competencies, built on the eight core competencies.',
    icon: 'Users',
  },
  {
    slug: 'women-leadership-excellence',
    name: 'Women Leadership Excellence',
    short: 'Voice, presence and influence, without trading off wellbeing.',
    tagline: 'Lead with presence. Make a Mark.',
    who: 'Women managers and senior leaders, and the organisations investing in their pipeline.',
    points: [
      ['The system as well as the person.', 'We look at stereotypes, visibility and who gets stretch assignments, alongside confidence and imposter thinking.'],
      ['1:1 + peer circles.', 'One-to-one coaching paired with small peer groups builds a network of support that lasts beyond the programme.'],
      ['Manager in the loop.', 'Three-way check-ins with the line manager turn private insight into real opportunity.'],
      ['Sustainable ambition.', 'Boundaries, energy and values-led goals, so that success doesn’t cost wellbeing.'],
    ],
    flow: [
      ['Confidential intake', 'Goals, context, what success looks like'],
      ['Three-way alignment', 'Coachee, manager and coach agree outcomes'],
      ['1:1 coaching', 'Voice, presence, influence, boundaries'],
      ['Peer circle', 'Shared learning and a trusted network'],
      ['Stretch experiments', 'Visible assignments and sponsorship asks'],
      ['Review and sustain', 'Progress, wins and next ambition'],
    ],
    icf: 'Cultivates Trust and Safety; Evokes Awareness.',
    icon: 'Crown',
  },
  {
    slug: 'cxo-leadership-coaching',
    name: 'CXO Leadership Coaching',
    short: 'A confidential thinking partner for leaders at the very top.',
    tagline: 'A confidential thinking partner at the top.',
    who: 'CEOs, CXOs, founders and board-facing leaders.',
    points: [
      ['Someone to think with.', 'A private space to think aloud, test decisions and question your own assumptions.'],
      ['Enterprise-level focus.', 'Strategy, culture, board dynamics and succession, as well as your personal style.'],
      ['Strict confidentiality.', 'The board or chair is involved only in the ways you agree to.'],
      ['Beyond this quarter.', 'We also look at the leader you want to be remembered as.'],
    ],
    flow: [
      ['Private discovery', 'Context, pressures, aspirations'],
      ['Agreement', 'Scope, cadence, board or chair role'],
      ['Context scan', 'Strategy, culture, stakeholders'],
      ['Thinking sessions', 'Decisions, dilemmas, energy'],
      ['Reflection retreat', 'Extended time to step back and reset'],
      ['Impact review', 'Results and a legacy agenda'],
    ],
    icf: 'Maintains Presence; Listens Actively; Demonstrates Ethical Practice.',
    icon: 'Gem',
  },
  {
    slug: 'executive-leadership-coaching',
    name: 'Executive Leadership Coaching',
    short: 'Sharper influence, stronger execution, aligned stakeholders.',
    tagline: 'Sharper influence, stronger execution, aligned stakeholders.',
    who: 'Senior managers, department heads and functional heads.',
    points: [
      ['Stakeholder-aligned contracting.', 'Coachee, sponsor and line manager agree outcomes upfront, with confidentiality in writing.'],
      ['Evidence first.', '360 feedback and stakeholder insights ground the coaching in how others experience your leadership.'],
      ['Style linked to strategy.', 'We connect how you lead with what the business needs from you.'],
      ['Measured outcomes.', 'Midpoint and closing reviews make progress visible.'],
    ],
    flow: [
      ['Chemistry session', 'Fit, expectations, ways of working'],
      ['Three-way contract', 'Goals, roles, confidentiality'],
      ['Insight gathering', '360 and stakeholder conversations'],
      ['Coaching cycles', 'Awareness, choices, committed action'],
      ['Midpoint review', 'Progress against agreed measures'],
      ['Close and transition', 'Outcomes, learning, sustaining plan'],
    ],
    icf: 'Establishes and Maintains Agreements; Evokes Awareness.',
    icon: 'Briefcase',
  },
  {
    slug: 'emergent-leadership-coaching',
    name: 'Emergent Leadership Coaching',
    short: 'From great individual contributor to confident first-time leader.',
    tagline: 'From great individual contributor to confident leader.',
    who: 'First-time managers, high-potentials and newly promoted team leads.',
    points: [
      ['Built for the role shift.', 'We focus on the move from doing the work to leading others through it.'],
      ['Skills in the flow of work.', 'Delegation, feedback and tough conversations practised on live situations.'],
      ['Manager as coach.', 'Your emerging leaders learn to coach their own teams.'],
      ['A 90-day plan.', 'Clear priorities and quick wins that build credibility early.'],
    ],
    flow: [
      ['Baseline', 'Self-assessment and manager input'],
      ['Role clarity', 'Expectations, strengths and blind spots'],
      ['Skill sprints', 'Delegation, feedback, conversations'],
      ['Apply on the job', 'Small experiments between sessions'],
      ['Reflect and adjust', 'What worked, what to change'],
      ['90-day plan', 'Commitments and a check-in date'],
    ],
    icf: 'Facilitates Client Growth; Establishes and Maintains Agreements.',
    icon: 'Sprout',
  },
  {
    slug: 'holistic-entrepreneur-coaching',
    name: 'Holistic Entrepreneur Coaching',
    short: 'Grow the business by growing the founder, as a whole person.',
    tagline: 'Grow the business by growing the founder.',
    who: 'Founders, co-founders and business owners, from first venture to scale-up.',
    points: [
      ['Founder and venture together.', 'We link your personal leadership to what the business needs next, from first hires to scale.'],
      ['From doer to builder.', 'Delegation, hiring and building a team that runs without you at the centre.'],
      ['Decisions under uncertainty.', 'A sounding board for pricing, funding, pivots and priorities when there is no playbook.'],
      ['Flexible and direct.', 'You are both client and sponsor, so goals, pace and cadence fit your business rhythm.'],
    ],
    flow: [
      ['Discovery', 'Vision, business stage, current pressures'],
      ['Agreement', 'Goals, success measures, session cadence'],
      ['Founder-business map', 'Strengths, gaps and next-stage demands'],
      ['Coaching cycles', 'Awareness, decisions, committed action'],
      ['Build the team', 'Delegation, hiring, co-founder alignment'],
      ['Review and next stage', 'Results, learning and growth plan'],
    ],
    icf: 'Evokes Awareness; Facilitates Client Growth; Establishes and Maintains Agreements.',
    icon: 'Rocket',
  },
];

export const AUDIENCES = [
  { title: 'High-potential individuals', text: 'Get ready for a bigger role, with a clear view of your strengths, your blind spots and your next career move.', icon: 'TrendingUp' },
  { title: 'Leaders', text: 'First-time managers through to CXOs, leading people, decisions and change.', icon: 'Compass' },
  { title: 'Entrepreneurs', text: 'Grow yourself as fast as your business grows, with a thinking partner who holds you to account.', icon: 'Rocket' },
];

export const MODES = [
  { title: 'In person, within Mumbai', text: 'Face-to-face sessions at your office or at a quiet, confidential venue in Mumbai and the MMR.', icon: 'MapPin', chip: 'Physical' },
  { title: 'Video conferencing, globally', text: 'Secure sessions on Zoom, Google Meet or Microsoft Teams, at a time that suits your time zone.', icon: 'Video', chip: 'Global' },
];

// One page per service at /services/<slug> (src/pages/ServicePage.jsx). The /services page is the hub
// that links to each of them. `faqs` are question ids from src/data/faq.js and `posts` are blog slugs
// from src/data/blog.js: they decide which answers and articles each service page links to (and which
// service each article points back to).
export const SERVICE_PAGES = {
  'corporate-empanelled-coach': {
    title: 'Corporate Panel Leadership Coach in Mumbai',
    description: 'An ICF-aligned empanelled coach for HR and L&D teams in Mumbai and online: three-way agreements, confidential coaching and clear progress reporting.',
    faqs: ['why-should-we-hire-an-icf-credentialed-coach', 'is-leadership-coaching-confidential-what-does-hr-get-to-see', 'how-do-you-measure-the-effectiveness-and-roi-of-coaching'],
    posts: ['measuring-roi-of-executive-coaching', 'coaching-vs-mentoring-vs-training'],
  },
  'team-coaching': {
    title: 'Team Coaching in Mumbai & Online',
    description: 'Team coaching in Mumbai and online for leadership and project teams: shared purpose, trust, clearer decisions and new ways of working that last.',
    faqs: ['what-is-team-coaching', 'what-is-a-coaching-culture-and-how-do-you-build-one', 'what-is-the-coaching-leadership-style'],
    posts: ['coaching-vs-mentoring-vs-training', 'first-time-manager-90-day-plan'],
  },
  'women-leadership-excellence': {
    title: 'Women Leadership Coaching, Mumbai & Online',
    description: 'Women leadership coaching in Mumbai and online: voice, presence, influence and sponsorship, with 1:1 coaching, peer circles and your manager involved.',
    faqs: ['what-is-women-leadership-coaching-and-why-does-it-matter', 'what-is-executive-presence-and-can-it-be-coached', 'is-online-leadership-coaching-as-effective-as-in-person-coaching'],
    posts: ['women-in-leadership-visibility-without-burnout', 'five-second-pause-respond-dont-react'],
  },
  'cxo-leadership-coaching': {
    title: 'CXO and CEO Coaching in Mumbai & Online',
    description: 'CXO and CEO coaching in Mumbai and online: a confidential thinking partner for strategy, culture, board dynamics, succession and your own leadership.',
    faqs: ['why-do-ceos-and-founders-work-with-an-executive-coach', 'is-leadership-coaching-confidential-what-does-hr-get-to-see', 'how-much-does-executive-coaching-cost-in-india'],
    posts: ['self-awareness-gap-why-leaders-derail', 'measuring-roi-of-executive-coaching'],
  },
  'executive-leadership-coaching': {
    title: 'Executive Coaching in Mumbai & Online',
    description: 'Executive coaching in Mumbai and online for senior managers and function heads: 360 feedback, stakeholder-agreed goals, sharper influence, measured results.',
    faqs: ['what-is-the-difference-between-coaching-and-executive-coaching', 'what-is-360-degree-feedback-and-how-is-it-used-in-coaching', 'is-an-executive-coach-worth-it'],
    posts: ['self-awareness-gap-why-leaders-derail', 'five-second-pause-respond-dont-react'],
  },
  'emergent-leadership-coaching': {
    title: 'First-Time Manager Coaching in Mumbai',
    description: 'Coaching for first-time managers and high-potentials in Mumbai and online: delegation, feedback, tough conversations and a 90-day plan for the new role.',
    faqs: ['what-support-do-first-time-managers-need', 'what-is-the-30-60-90-rule-in-leadership', 'what-is-the-70-20-10-rule-for-leadership-development'],
    posts: ['first-time-manager-90-day-plan', 'five-second-pause-respond-dont-react'],
  },
  'holistic-entrepreneur-coaching': {
    title: 'Founder and Entrepreneur Coaching in Mumbai',
    description: 'Coaching for founders and business owners in Mumbai and online: from doer to builder, decisions under uncertainty, hiring and delegation as you grow.',
    faqs: ['do-entrepreneurs-need-a-business-coach-or-a-leadership-coach', 'how-can-coaching-help-a-founder-grow-from-doer-to-leader', 'how-long-does-leadership-coaching-take'],
    posts: ['self-awareness-gap-why-leaders-derail', 'coaching-vs-mentoring-vs-training'],
  },
};

export const getService = (slug) => SERVICES.find((s) => s.slug === slug);
export const servicePath = (slug) => `/services/${slug}`;

// The one service each blog article points readers to ("Coaching for this" box on the article).
export const POST_SERVICE = {
  'five-second-pause-respond-dont-react': 'executive-leadership-coaching',
  'self-awareness-gap-why-leaders-derail': 'executive-leadership-coaching',
  'first-time-manager-90-day-plan': 'emergent-leadership-coaching',
  'women-in-leadership-visibility-without-burnout': 'women-leadership-excellence',
  'coaching-vs-mentoring-vs-training': 'corporate-empanelled-coach',
  'measuring-roi-of-executive-coaching': 'corporate-empanelled-coach',
};
