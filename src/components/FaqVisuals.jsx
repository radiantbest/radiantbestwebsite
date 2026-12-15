// Small animated diagrams shown inside FAQ answers (/faq). Each one is plain HTML/SVG with its text in
// the markup, so it stays readable by screen readers and search engines. The animations are pure CSS
// (src/styles/faq.css) and replay each time the answer is opened (`.faq-item.open .fv ...`).
import {
  Award, BarChart3, BookOpen, Briefcase, Compass, Ear, Eye, GraduationCap, Handshake, HeartHandshake,
  Lightbulb, Lock, MessageCircleQuestionMark, Mic, Shirt, ShieldCheck, Smile, Sprout, Target, TrendingUp,
  UserRound, Users, UsersRound, Wrench,
} from 'lucide-react';

const I = { 'aria-hidden': true, focusable: 'false', strokeWidth: 1.8 };
const d = (i) => ({ '--i': i });

function Fig({ kind, title, children, caption }) {
  return (
    <figure className={`fv fv-k-${kind}`}>
      {title && <p className="fv-title">{title}</p>}
      {children}
      {caption && <figcaption className="fv-cap">{caption}</figcaption>}
    </figure>
  );
}

function Compare() {
  const rows = [
    [Compass, 'Coaching', 'You find the answer. The coach asks the questions.', 'mint'],
    [Sprout, 'Mentoring', 'A mentor shares advice from their own experience.', 'gold'],
    [Wrench, 'Consulting', 'A consultant diagnoses the problem and prescribes the fix.', 'pink'],
    [GraduationCap, 'Training', 'A trainer teaches a set skill, often to a group.', 'sky'],
  ];
  return (
    <Fig kind="compare" title="Who holds the answer?">
      <ul className="fv-cards">
        {rows.map(([Ic, h, t, tone], i) => (
          <li key={h} className={`fv-card t-${tone}`} style={d(i)}>
            <span className="fv-ic"><Ic {...I} /></span>
            <strong>{h}</strong>
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </Fig>
  );
}

function WhyHow() {
  return (
    <Fig kind="whyhow" title="Different directions">
      <div className="fv-axis">
        <div className="fv-side left">
          <strong>Therapy</strong>
          <span>Looks back to heal: <em>why?</em></span>
        </div>
        <div className="fv-line" aria-hidden="true"><i className="l" /><b className="now">Now</b><i className="r" /></div>
        <div className="fv-side right">
          <strong>Coaching</strong>
          <span>Looks ahead to act: <em>how?</em></span>
        </div>
      </div>
    </Fig>
  );
}

function Timeline() {
  const sessions = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  return (
    <Fig kind="timeline" title="A typical engagement" caption="Most engagements run four to six months, with a session of one to two hours every two to four weeks.">
      <div className="fv-track" aria-hidden="true">
        <span className="fv-fill" />
        <span className="fv-range"><b>4 to 6 months</b></span>
        {sessions.map((s) => <i key={s} className="fv-dot" style={{ ...d(s), left: `${5 + s * 10}%` }} />)}
      </div>
      <ol className="fv-months" aria-hidden="true">
        {[1, 2, 3, 4, 5, 6].map((m) => <li key={m}>Month {m}</li>)}
      </ol>
    </Fig>
  );
}

function Agreement() {
  return (
    <Fig kind="agreement" title="A three-way agreement">
      <div className="fv-tri">
        <svg viewBox="0 0 300 200" aria-hidden="true" className="fv-tri-lines">
          <path d="M150 28 L40 168 L260 168 Z" pathLength="1" />
        </svg>
        <span className="fv-node n1" style={d(0)}><UserRound {...I} />Leader</span>
        <span className="fv-node n2" style={d(1)}><Briefcase {...I} />Sponsor (HR or manager)</span>
        <span className="fv-node n3" style={d(2)}><Handshake {...I} />Coach</span>
        <span className="fv-lock" aria-hidden="true"><Lock {...I} /></span>
      </div>
      <div className="fv-two">
        <div className="fv-box ok"><strong>Shared with HR</strong><span>Goals, attendance and progress themes</span></div>
        <div className="fv-box no"><strong>Stays private</strong><span>Everything said in sessions</span></div>
      </div>
    </Fig>
  );
}

/* Short bars put their label just past the end of the bar instead of inside it. */
function Bar({ cls, w, label }) {
  return <span className={`fv-bar ${cls} ${w < 0.45 ? 'out' : ''}`} style={{ '--w': w }}><b>{label}</b></span>;
}

function Credentials({ table }) {
  const edu = [60, 125, 200];
  const exp = [100, 500, 2500];
  return (
    <Fig kind="credentials" title="The three credential levels" caption="Every level also needs mentor coaching, a performance evaluation and an exam.">
      <div className="fv-legend" aria-hidden="true"><span className="e">Coach education</span><span className="x">Coaching experience</span></div>
      <ul className="fv-cred">
        {table.rows.map((r, i) => (
          <li key={r[0]} style={d(i)}>
            <strong className="fv-cred-name">{r[0].split(':')[0]}<small>{r[0].split(':')[1]}</small></strong>
            <div className="fv-bars">
              <Bar cls="e" w={edu[i] / 200} label={`${r[1]} education`} />
              <Bar cls="x" w={Math.max(0.04, exp[i] / 2500)} label={`${r[2]} coaching`} />
            </div>
          </li>
        ))}
      </ul>
    </Fig>
  );
}

function Competencies() {
  const domains = [
    ['Foundation', ['Demonstrates Ethical Practice', 'Embodies a Coaching Mindset']],
    ['Co-creating the relationship', ['Establishes and Maintains Agreements', 'Cultivates Trust and Safety', 'Maintains Presence']],
    ['Communicating effectively', ['Listens Actively', 'Evokes Awareness']],
    ['Cultivating learning and growth', ['Facilitates Client Growth']],
  ];
  let n = 0;
  return (
    <Fig kind="competencies" title="Eight competencies in four domains">
      <div className="fv-domains">
        {domains.map(([h, list], di) => (
          <section key={h} className="fv-domain" style={d(di)}>
            <h4>{h}</h4>
            <ol>
              {list.map((c) => { n += 1; return <li key={c} style={d(n)}><span className="fv-num">{n}</span>{c}</li>; })}
            </ol>
          </section>
        ))}
      </div>
    </Fig>
  );
}

function Levels() {
  const steps = [
    [Smile, 'Reaction', 'How the leader rates the coaching'],
    [Lightbulb, 'Learning', 'The insight and skills they gain'],
    [Eye, 'Behaviour', 'Change others can see at work'],
    [TrendingUp, 'Results', 'Engagement, retention, delivery'],
  ];
  return (
    <Fig kind="levels" title="Four levels of impact">
      <ol className="fv-steps">
        {steps.map(([Ic, h, t], i) => (
          <li key={h} style={d(i)}>
            <span className="fv-ic"><Ic {...I} /></span>
            <strong>{i + 1}. {h}</strong>
            <span>{t}</span>
          </li>
        ))}
      </ol>
    </Fig>
  );
}

function Donut() {
  const segs = [[70, 'Challenging experiences', 'mint'], [20, 'Relationships: feedback, mentoring, coaching', 'gold'], [10, 'Formal training', 'pink']];
  const C = 2 * Math.PI * 40;
  let off = 0;
  return (
    <Fig kind="donut" title="Where leaders learn">
      <div className="fv-donut-wrap">
        <svg viewBox="0 0 100 100" className="fv-donut" aria-hidden="true">
          <circle cx="50" cy="50" r="40" className="track" />
          {segs.map(([p, , tone], i) => {
            const len = (p / 100) * C;
            const el = <circle key={tone} cx="50" cy="50" r="40" className={`seg t-${tone}`} style={{ ...d(i), '--len': len, '--gap': C - len, '--off': -off }} />;
            off += len;
            return el;
          })}
          <text x="50" y="47" className="big">70·20·10</text>
          <text x="50" y="60" className="small">model</text>
        </svg>
        <ul className="fv-key">
          {segs.map(([p, t, tone], i) => (
            <li key={t} className={`t-${tone}`} style={d(i)}><b>{p}%</b>{t}</li>
          ))}
        </ul>
      </div>
    </Fig>
  );
}

function Radial() {
  const nodes = [['Manager', Briefcase], ['Peers', UsersRound], ['Direct reports', Users], ['Clients', HeartHandshake], ['Self-assessment', UserRound]];
  return (
    <Fig kind="radial" title="Feedback from every direction">
      <div className="fv-orbit">
        <svg viewBox="0 0 300 300" aria-hidden="true" className="fv-spokes">
          {nodes.map((_, i) => {
            const a = (-90 + i * 72) * (Math.PI / 180);
            return <line key={i} x1="150" y1="150" x2={150 + Math.cos(a) * 112} y2={150 + Math.sin(a) * 112} pathLength="1" style={d(i)} />;
          })}
          <circle cx="150" cy="150" r="112" className="ring" />
        </svg>
        <span className="fv-centre"><Target {...I} />Leader</span>
        {nodes.map(([label, Ic], i) => {
          const a = (-90 + i * 72) * (Math.PI / 180);
          return (
            <span key={label} className="fv-sat" style={{ ...d(i), left: `${50 + Math.cos(a) * 37.3}%`, top: `${50 + Math.sin(a) * 37.3}%` }}>
              <Ic {...I} />{label}
            </span>
          );
        })}
      </div>
    </Fig>
  );
}

function Split() {
  return (
    <Fig kind="split" title="Who does the talking?">
      <div className="fv-splitbar">
        <span className="a"><Mic {...I} /><b>About 70%</b> Leader talks and thinks</span>
        <span className="b"><Ear {...I} /><b>About 30%</b> Coach</span>
      </div>
      <p className="fv-note"><MessageCircleQuestionMark {...I} />The coach’s 30% is mostly listening, reflecting and asking questions.</p>
    </Fig>
  );
}

function FourCs() {
  const cs = [[Award, 'Competence', 'Skill'], [ShieldCheck, 'Confidence', 'Self-belief'], [Handshake, 'Connection', 'Relationships'], [BookOpen, 'Character', 'Integrity']];
  return (
    <Fig kind="fourcs" title="Four outcomes of good coaching">
      <ul className="fv-tiles">
        {cs.map(([Ic, h, t], i) => (
          <li key={h} style={d(i)}><span className="fv-ic"><Ic {...I} /></span><strong>{h}</strong><span>{t}</span></li>
        ))}
      </ul>
    </Fig>
  );
}

function Phases() {
  const ph = [['Days 1 to 30', 'Listen and learn'], ['Days 31 to 60', 'Lead and secure early wins'], ['Days 61 to 90', 'Build momentum and direction']];
  return (
    <Fig kind="phases" title="The first 90 days">
      <ol className="fv-phases">
        <span className="fv-rail" aria-hidden="true"><i /></span>
        {ph.map(([h, t], i) => (
          <li key={h} style={d(i)}><span className="fv-pin">{(i + 1) * 30}</span><strong>{h}</strong><span>{t}</span></li>
        ))}
      </ol>
    </Fig>
  );
}

function Pillars() {
  const p = [[BarChart3, 'Gravitas', 'Composure and judgement'], [Mic, 'Communication', 'Clarity and brevity'], [Shirt, 'Appearance', 'How you show up']];
  return (
    <Fig kind="pillars" title="What executive presence rests on">
      <div className="fv-temple">
        <span className="fv-cap-stone">Executive presence</span>
        <ul>
          {p.map(([Ic, h, t], i) => (
            <li key={h} style={d(i)}><Ic {...I} /><strong>{h}</strong><span>{t}</span></li>
          ))}
        </ul>
        <span className="fv-base" aria-hidden="true" />
      </div>
    </Fig>
  );
}

const VISUALS = {
  compare: Compare, 'why-how': WhyHow, timeline: Timeline, agreement: Agreement, credentials: Credentials,
  competencies: Competencies, levels: Levels, donut: Donut, radial: Radial, split: Split, 'four-cs': FourCs,
  phases: Phases, pillars: Pillars,
};

/* Diagrams that show the same facts as a list or table in the answer, and so replace it. */
export const REPLACES = { credentials: 'table', competencies: 'bullets' };

export default function FaqVisual({ kind, item }) {
  const V = VISUALS[kind];
  if (!V) return null;
  const table = item.body.find((b) => b && b.table)?.table;
  return <V table={table} />;
}
