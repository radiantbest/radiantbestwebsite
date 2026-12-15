// One infographic per blog post, keyed by slug.
// Built from semantic HTML (lists, tables) plus decorative lucide icons, so the
// text stays selectable, accessible and responsive. Styles: src/styles/infographics.css
import {
  ArrowRight,
  Ban,
  BatteryCharging,
  Check,
  Coins,
  Compass,
  Dumbbell,
  Ear,
  Eye,
  EyeOff,
  GlassWater,
  GraduationCap,
  Hand,
  Handshake,
  Hourglass,
  Lightbulb,
  Lock,
  Map as MapIcon,
  Megaphone,
  MessageCircleQuestionMark,
  MessagesSquare,
  Mic,
  NotebookPen,
  RefreshCw,
  Rocket,
  ShieldCheck,
  Signpost,
  Target,
  ThumbsUp,
  Timer,
  TrendingUp,
  UserX,
  Users,
  UsersRound,
  VolumeOff,
  Wrench,
  X,
} from 'lucide-react';

const ICON = { 'aria-hidden': true, focusable: 'false', strokeWidth: 1.8 };

function IgHead({ kicker, title }) {
  return (
    <header className="ig-head">
      <p className="ig-kicker">{kicker}</p>
      <h3 className="ig-title">{title}</h3>
    </header>
  );
}

function IgIcon({ icon: Icon, tone = 'mint' }) {
  return (
    <span className={`ig-icon ig-tone-${tone}`}>
      <Icon {...ICON} />
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* 1. The 5-second pause                                               */
/* ------------------------------------------------------------------ */
const PAUSE_STEPS = [
  { icon: Eye, tone: 'pink', title: 'Notice the signal', text: 'A tight jaw, hot face, raised voice or clenched fist usually arrives before the words. Learn your early-warning signs.' },
  { icon: Timer, tone: 'gold', title: 'Clock five seconds', text: 'Breathe out slowly and count. Five seconds lets the thinking brain catch up with the alarm.' },
  { icon: MessageCircleQuestionMark, tone: 'mint', title: 'Ask one question', text: '“What outcome do I want from this conversation?” It shifts you from defending to leading.' },
  { icon: Signpost, tone: 'mint', title: 'Choose your response', text: 'Ask a question, schedule a follow-up or name the issue calmly. You now have options.' },
];

const PAUSE_HABITS = [
  { icon: NotebookPen, title: 'Trigger log', text: 'Note what happened just before each reaction to reveal the pattern.' },
  { icon: GlassWater, title: 'Calming routine', text: 'A short walk, breathing exercise or glass of water before difficult conversations.' },
  { icon: Dumbbell, title: 'Regular exercise', text: 'Lowers overall tension, so the pause is easier to reach.' },
];

function FiveSecondPause() {
  return (
    <figure className="infographic ig-pause">
      <IgHead kicker="The habit at a glance" title="The 5-second pause" />

      <p className="ig-flow">
        <span className="ig-flow-node ig-tone-pink">Trigger</span>
        <span className="ig-flow-gap">
          <span className="ig-flow-line" aria-hidden="true" />
          <span className="ig-flow-label">5 seconds of space</span>
          <span className="ig-flow-line" aria-hidden="true" />
        </span>
        <span className="ig-flow-node ig-tone-mint">Response</span>
      </p>

      <ol className="ig-steps">
        {PAUSE_STEPS.map((s, i) => (
          <li key={s.title} className={`ig-step ig-tone-${s.tone}`}>
            <div className="ig-step-top">
              <IgIcon icon={s.icon} tone={s.tone} />
              <span className="ig-step-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            </div>
            <strong className="ig-item-title">{s.title}</strong>
            <p className="ig-item-text">{s.text}</p>
          </li>
        ))}
      </ol>

      <div className="ig-panel">
        <p className="ig-panel-title">Habits that make the pause easier</p>
        <ul className="ig-habits">
          {PAUSE_HABITS.map((h) => (
            <li key={h.title} className="ig-habit">
              <IgIcon icon={h.icon} tone="gold" />
              <span>
                <strong className="ig-item-title">{h.title}</strong>
                <span className="ig-item-text">{h.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <p className="ig-outcome">
        <ShieldCheck {...ICON} />
        <span><strong>What changes for the team:</strong> problems reach you earlier, people raise risks sooner and feel safer speaking up.</span>
      </p>

      <figcaption className="ig-caption">The four steps of the 5-second pause, and the everyday habits that lower your baseline stress.</figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* 2. The self-awareness gap                                           */
/* ------------------------------------------------------------------ */
const GAP_SIGNS = [
  { icon: VolumeOff, text: 'Meetings go quiet when you share your view, and disagreement happens afterwards.' },
  { icon: EyeOff, text: 'Engagement survey results or exit interview themes take you by surprise.' },
  { icon: UserX, text: 'Good people leave for roles that look similar on paper.' },
  { icon: Wrench, text: 'You keep solving problems your team should own.' },
  { icon: Hourglass, text: 'You feel busier than ever, but strategic work keeps slipping.' },
];

const GAP_TOOLS = [
  { icon: RefreshCw, title: '360-degree feedback', text: 'Confidential input from managers, peers and team members, so patterns emerge rather than isolated opinions.' },
  { icon: MessagesSquare, title: 'Stakeholder conversations', text: 'Explore how your leadership is experienced and what people need more or less of.' },
  { icon: Compass, title: 'Coaching', text: 'Make sense of the data without defensiveness, choose one or two shifts that matter and practise them for real.' },
];

function SelfAwarenessGap() {
  return (
    <figure className="infographic ig-gap">
      <IgHead kicker="Spot it, then close it" title="The self-awareness gap" />

      <div className="ig-gap-meter">
        <span className="ig-gap-end ig-tone-mint">How you see yourself</span>
        <span className="ig-gap-span">
          <span className="ig-gap-label">The gap</span>
        </span>
        <span className="ig-gap-end ig-tone-pink">How others experience you</span>
      </div>

      <div className="ig-split">
        <section className="ig-panel ig-tone-pink" aria-label="Warning signs">
          <p className="ig-panel-title">Warning signs it is widening</p>
          <ul className="ig-list">
            {GAP_SIGNS.map((s) => (
              <li key={s.text} className="ig-list-item">
                <IgIcon icon={s.icon} tone="pink" />
                <span className="ig-item-text">{s.text}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="ig-panel ig-tone-mint" aria-label="How the gap closes">
          <p className="ig-panel-title">Three tools that close it</p>
          <ol className="ig-list">
            {GAP_TOOLS.map((t, i) => (
              <li key={t.title} className="ig-list-item">
                <IgIcon icon={t.icon} tone="mint" />
                <span>
                  <strong className="ig-item-title"><span className="ig-num-inline" aria-hidden="true">{i + 1}</span>{t.title}</strong>
                  <span className="ig-item-text">{t.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <p className="ig-outcome">
        <Lightbulb {...ICON} />
        <span><strong>Begin with curiosity:</strong> treat feedback as information about your impact, not a verdict on your worth.</span>
      </p>

      <figcaption className="ig-caption">Warning signs of a widening self-awareness gap, and the three tools that make it visible and workable.</figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* 3. First-time manager: 30/60/90                                      */
/* ------------------------------------------------------------------ */
const PHASES = [
  {
    days: 'Days 1–30', title: 'Listen and get clear', icon: Ear, tone: 'mint', fill: '33.33%',
    items: [
      'Agree with your manager what success looks like at 90 days and at one year',
      'Hold one-to-ones with every team member',
      'Map who depends on your team, and who your team depends on',
      'Assess which strengths earned the promotion and which habits may now hold you back',
    ],
    note: 'Ask more questions than you answer.',
  },
  {
    days: 'Days 31–60', title: 'Shift from doing to leading', icon: Handshake, tone: 'gold', fill: '66.66%',
    items: [
      'Delegate outcomes, not tasks: share the “why” and the standard, let people decide the “how”',
      'Give specific, timely, balanced feedback early and often',
      'Prepare for and practise one difficult conversation',
      'Block one hour a week for thinking, not responding',
    ],
  },
  {
    days: 'Days 61–90', title: 'Build momentum', icon: Rocket, tone: 'pink', fill: '100%',
    items: [
      'Secure two or three visible quick wins',
      'Introduce one team ritual, such as a weekly priorities huddle',
      'Review progress with your manager against month-one expectations',
      'Set your next 90-day commitments and a check-in date',
    ],
  },
];

const TRAPS = [
  'Staying the best individual contributor and competing with your own people',
  'Trying to be liked rather than respected; clarity is kinder than vagueness',
  'Going it alone instead of asking for support early',
];

function NinetyDayPlan() {
  return (
    <figure className="infographic ig-plan">
      <IgHead kicker="From doer to leader" title="Your first 90 days as a manager" />

      <ol className="ig-timeline">
        {PHASES.map((p) => (
          <li key={p.days} className={`ig-phase ig-tone-${p.tone}`} style={{ '--fill': p.fill }}>
            <div className="ig-phase-head">
              <IgIcon icon={p.icon} tone={p.tone} />
              <span>
                <span className="ig-phase-days">{p.days}</span>
                <strong className="ig-phase-title">{p.title}</strong>
              </span>
            </div>
            <span className="ig-phase-bar" aria-hidden="true" />
            <ul className="ig-checklist">
              {p.items.map((item) => (
                <li key={item}>
                  <Check {...ICON} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            {p.note && <p className="ig-phase-note">{p.note}</p>}
          </li>
        ))}
      </ol>

      <div className="ig-panel ig-tone-pink ig-traps">
        <p className="ig-panel-title">Three traps to avoid</p>
        <ul className="ig-trap-list">
          {TRAPS.map((t) => (
            <li key={t}>
              <Ban {...ICON} />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>

      <figcaption className="ig-caption">A 30/60/90-day plan for first-time managers: listen, shift from doing to leading, then build momentum.</figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Women in leadership: visibility without burnout                  */
/* ------------------------------------------------------------------ */
const VISIBILITY_MOVES = [
  { icon: Target, title: 'Name your impact', text: 'In business terms: revenue protected, time saved, risk reduced.' },
  { icon: Hand, title: 'Ask for the stretch', text: 'Request one visible assignment explicitly, with a reason.' },
  { icon: Megaphone, title: 'Find sponsors', text: 'Mentors advise you; sponsors speak for you in rooms you are not in.' },
  { icon: Mic, title: 'Speak early', text: 'Contribute in the first ten minutes of a meeting.' },
  { icon: UsersRound, title: 'Build a peer circle', text: 'Perspective, support and a network that compounds over time.' },
];

// Order matches the 2 x 2 grid: top row = sustained energy, right column = high visibility.
const QUADRANTS = [
  { key: 'quiet', vis: 'Low visibility', energy: 'Sustained energy', title: 'Hidden value', text: 'Great work, done quietly, that is not yet speaking for itself.' },
  { key: 'goal', vis: 'High visibility', energy: 'Sustained energy', title: 'Sustainable influence', text: 'Impact that is noticed and built to last. Aim here.' },
  { key: 'hidden', vis: 'Low visibility', energy: 'Drained energy', title: 'Overloaded and unseen', text: 'Delivering consistently and carrying more than your share.' },
  { key: 'burnout', vis: 'High visibility', energy: 'Drained energy', title: 'Burnout track', text: 'Visibility built on exhaustion does not last.' },
];

const ENERGY_HABITS = [
  'Set clear boundaries',
  'Manage your energy as well as your time',
  'Choose goals that fit your values',
  'Say no to low-impact work to make room for what matters',
];

function VisibilityWithoutBurnout() {
  return (
    <figure className="infographic ig-visibility">
      <IgHead kicker="Ambition that lasts" title="Visibility without burnout" />

      <section aria-label="Five ways to build visibility">
        <p className="ig-panel-title">Five ways to build visibility</p>
        <ol className="ig-moves">
          {VISIBILITY_MOVES.map((m, i) => (
            <li key={m.title} className={`ig-move ig-tone-${i % 2 ? 'gold' : 'pink'}`}>
              <div className="ig-step-top">
                <IgIcon icon={m.icon} tone={i % 2 ? 'gold' : 'pink'} />
                <span className="ig-step-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <strong className="ig-item-title">{m.title}</strong>
              <p className="ig-item-text">{m.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="ig-split ig-split-wide">
        <section className="ig-matrix-wrap" aria-label="Visibility and energy">
          <p className="ig-panel-title">Where your effort lands</p>
          <div className="ig-matrix">
            <span className="ig-axis ig-axis-y" aria-hidden="true">Energy <ArrowRight {...ICON} /></span>
            <ul className="ig-quadrants">
              {QUADRANTS.map((q) => (
                <li key={q.key} className={`ig-quad ig-quad-${q.key}`}>
                  <span className="ig-quad-meta">{q.vis} · {q.energy}</span>
                  <strong className="ig-item-title">{q.title}</strong>
                  <span className="ig-item-text">{q.text}</span>
                </li>
              ))}
            </ul>
            <span className="ig-axis ig-axis-x" aria-hidden="true">Visibility <ArrowRight {...ICON} /></span>
          </div>
        </section>

        <div className="ig-stack">
          <section className="ig-panel ig-tone-mint" aria-label="Protect your energy">
            <p className="ig-panel-title ig-with-icon"><BatteryCharging {...ICON} /> Protect your energy</p>
            <ul className="ig-checklist">
              {ENERGY_HABITS.map((h) => (
                <li key={h}>
                  <Check {...ICON} />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </section>
          <p className="ig-outcome ig-tone-gold">
            <NotebookPen {...ICON} />
            <span><strong>Keep a wins file:</strong> five minutes every Friday noting what you delivered and the difference it made.</span>
          </p>
        </div>
      </div>

      <figcaption className="ig-caption">Five ways to build visibility, balanced with the energy habits that keep ambition sustainable.</figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Coaching vs mentoring vs training                                */
/* ------------------------------------------------------------------ */
const APPROACHES = [
  {
    name: 'Training', icon: GraduationCap, tone: 'gold',
    lead: 'A trainer, transferring defined knowledge',
    focus: 'Known skills with a clear right answer, such as financial basics, a feedback model or a new system',
    gap: 'Knowledge',
    delivers: 'Builds the skill, efficiently, for many people at once',
  },
  {
    name: 'Mentoring', icon: MapIcon, tone: 'pink',
    lead: 'A more senior person, sharing experience, advice and networks',
    focus: 'Finding your way around the organisation, career paths and “how things are done here”',
    gap: 'Context or connections',
    delivers: 'Shows how the skill applies locally',
  },
  {
    name: 'Coaching', icon: Compass, tone: 'mint',
    lead: 'You, partnered by a trained coach who listens, asks powerful questions and holds you accountable',
    focus: 'Your challenges, strengths, limiting beliefs and decisions',
    gap: 'Mindset, behaviour, decision-making or a transition',
    delivers: 'Makes the change stick, through answers you own',
  },
];

const COLUMNS = [
  { key: 'lead', label: 'Who leads' },
  { key: 'focus', label: 'Focus' },
  { key: 'gap', label: 'Choose it when the gap is' },
  { key: 'delivers', label: 'What it delivers' },
];

function CoachingMentoringTraining() {
  return (
    <figure className="infographic ig-compare">
      <IgHead kicker="Choose the right tool" title="Coaching vs mentoring vs training" />

      {/* Explicit roles keep table semantics when the narrow layout restyles rows as cards. */}
      <table className="ig-table" role="table">
        <thead role="rowgroup">
          <tr role="row">
            <th scope="col" role="columnheader"><span className="ig-sr">Approach</span></th>
            {COLUMNS.map((c) => <th key={c.key} scope="col" role="columnheader">{c.label}</th>)}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {APPROACHES.map((a) => (
            <tr key={a.name} role="row" className={`ig-tone-${a.tone}`}>
              <th scope="row" role="rowheader">
                <span className="ig-approach">
                  <IgIcon icon={a.icon} tone={a.tone} />
                  {a.name}
                </span>
              </th>
              {COLUMNS.map((c) => (
                <td key={c.key} role="cell" data-label={c.label} className={c.key === 'gap' ? 'ig-cell-gap' : undefined}>
                  {c.key === 'gap' ? <span className="ig-pill">{a[c.key]}</span> : a[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <p className="ig-outcome">
        <Lightbulb {...ICON} />
        <span><strong>Good plans often use all three:</strong> training for the know-how, a mentor for the inside view, and a coach to turn both into lasting habits.</span>
      </p>

      <figcaption className="ig-caption">How coaching, mentoring and training differ, and which development gap each one is best suited to.</figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* 6. Measuring coaching ROI                                           */
/* ------------------------------------------------------------------ */
const LEVELS = [
  { name: 'Reaction', icon: ThumbsUp, q: 'Is the coachee engaged and finding the sessions valuable?' },
  { name: 'Learning', icon: Lightbulb, q: 'What new awareness, perspectives or skills has the leader gained?' },
  { name: 'Behaviour', icon: Users, q: 'What are stakeholders seeing the leader do differently?', how: 'Mini 360 pulses at the midpoint and close' },
  { name: 'Results', icon: TrendingUp, q: 'Which business outcomes moved?', how: 'Engagement, retention, time-to-productivity, delivery, revenue' },
];

function CoachingRoi() {
  return (
    <figure className="infographic ig-roi">
      <IgHead kicker="A measurement framework" title="Four levels of coaching impact" />

      <div className="ig-agree">
        <IgIcon icon={Handshake} tone="gold" />
        <div>
          <p className="ig-item-title">Start with a three-way agreement</p>
          <p className="ig-item-text">Before session one, the coachee, sponsor and coach agree two or three goals and what observable change would look like.</p>
          <ul className="ig-goal-examples">
            <li className="ig-goal-yes"><Check {...ICON} /> <span><span className="ig-sr">Measurable: </span>“Delegates ownership of the monthly forecast to the team”</span></li>
            <li className="ig-goal-no"><X {...ICON} /> <span><span className="ig-sr">Not yet measurable: </span>“Becomes more strategic”</span></li>
          </ul>
        </div>
      </div>

      <ol className="ig-levels">
        {LEVELS.map((l, i) => (
          <li key={l.name} className={`ig-level ig-tone-${i === 3 ? 'gold' : 'mint'}`} style={{ '--i': i }}>
            <div className="ig-level-card">
              <div className="ig-step-top">
                <IgIcon icon={l.icon} tone={i === 3 ? 'gold' : 'mint'} />
                <span className="ig-step-num" aria-hidden="true">L{i + 1}</span>
              </div>
              <strong className="ig-item-title">{l.name}</strong>
              <p className="ig-item-text">{l.q}</p>
              {l.how && <p className="ig-level-how">{l.how}</p>}
            </div>
          </li>
        ))}
      </ol>

      <p className="ig-questions">
        <strong>Ask stakeholders at the start, midpoint and end:</strong>{' '}
        “What should this leader keep doing?” and “What one change would make the biggest difference?”
      </p>

      <div className="ig-split ig-split-3">
        <div className="ig-panel ig-tone-mint">
          <p className="ig-panel-title ig-with-icon"><ShieldCheck {...ICON} /> Report</p>
          <p className="ig-item-text">Attendance, progress against agreed goals and anonymised themes across a cohort.</p>
        </div>
        <div className="ig-panel ig-tone-pink">
          <p className="ig-panel-title ig-with-icon"><Lock {...ICON} /> Keep private</p>
          <p className="ig-item-text">The content of individual coaching conversations, always.</p>
        </div>
        <div className="ig-panel ig-tone-gold">
          <p className="ig-panel-title ig-with-icon"><Coins {...ICON} /> Estimate value</p>
          <p className="ig-item-text">Translate outcomes, such as a retained manager or faster time-to-productivity, into conservative figures the coachee and sponsor agree.</p>
        </div>
      </div>

      <figcaption className="ig-caption">Measuring executive coaching: agree outcomes upfront, track four levels of impact and report themes while protecting confidentiality.</figcaption>
    </figure>
  );
}

export const INFOGRAPHICS = {
  'five-second-pause-respond-dont-react': FiveSecondPause,
  'self-awareness-gap-why-leaders-derail': SelfAwarenessGap,
  'first-time-manager-90-day-plan': NinetyDayPlan,
  'women-in-leadership-visibility-without-burnout': VisibilityWithoutBurnout,
  'coaching-vs-mentoring-vs-training': CoachingMentoringTraining,
  'measuring-roi-of-executive-coaching': CoachingRoi,
};

export default function BlogInfographic({ slug }) {
  const Component = INFOGRAPHICS[slug];
  return Component ? <Component /> : null;
}
