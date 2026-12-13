import { useEffect, useRef, useState } from 'react';
import { brandify } from './ui.jsx';

/* "Your leadership journey": a looping progress chart.
   A line draws itself along "time spent with us", pausing at each milestone (Awareness → Action →
   Acceptance) and ending on "Your Radiant Best". It then rests, and is erased from its start so the
   next loop flows on without a hard reset. Pauses off-screen; static for prefers-reduced-motion. */

const VB = { w: 600, h: 320 };
// Rise, settle, rise again: the plateaus are where each phase is consolidated.
const PTS = [[6, 294], [116, 252], [176, 260], [262, 192], [300, 186], [352, 196], [430, 126], [466, 120], [514, 130], [572, 64]];
const NODES = [
  { idx: 1, key: 'Awareness', text: 'Awareness: close the gap between how you see yourself and how others experience you.' },
  { idx: 4, key: 'Action', text: 'Action: turn insight into experiments on the job, practised between sessions.' },
  { idx: 7, key: 'Acceptance', text: 'Acceptance: own the change so new habits last, at work and at home.' },
];
const END = PTS[PTS.length - 1];
const CAPTION_START = 'We start from where you are today.';
const CAPTION_END = 'Change that lasts, at work and at home: your Radiant Best.';

// Catmull-Rom spline through the points → smooth cubic Bézier path that passes through every milestone.
function smoothPath(p) {
  let d = `M ${p[0][0]} ${p[0][1]}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${c1[0].toFixed(1)} ${c1[1].toFixed(1)}, ${c2[0].toFixed(1)} ${c2[1].toFixed(1)}, ${p2[0]} ${p2[1]}`;
  }
  return d;
}
const D = smoothPath(PTS);
const AREA = `${D} L ${END[0]} ${VB.h} L ${PTS[0][0]} ${VB.h} Z`;

// Timeline (ms)
const DRAW = 1150; // per segment between milestones
const REST = 380;  // pause on each milestone
const HOLD = 2100; // rest on the finished journey
const ERASE = 1600;
const GAP = 450;
const easeInOut = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);

function buildTimeline(fracs) {
  // fracs: path fractions of the 3 milestones; the drawing runs 0 → f1 → f2 → f3 → 1
  const stops = [0, ...fracs, 1];
  const segs = [];
  let t = 0;
  for (let i = 0; i < stops.length - 1; i++) {
    segs.push({ t0: t, t1: t + DRAW, a: stops[i], b: stops[i + 1] });
    t += DRAW + (i < stops.length - 2 ? REST : 0);
  }
  const drawEnd = t;
  return { segs, drawEnd, holdEnd: drawEnd + HOLD, eraseEnd: drawEnd + HOLD + ERASE, total: drawEnd + HOLD + ERASE + GAP };
}

function frameAt(t, tl) {
  // head/tail as path fractions; tipAlpha for the arrow
  if (t < tl.drawEnd) {
    let head = 0;
    for (const s of tl.segs) {
      if (t >= s.t1) head = s.b;
      else if (t >= s.t0) { head = s.a + (s.b - s.a) * easeInOut((t - s.t0) / DRAW); break; }
      else break;
    }
    return { head, tail: 0, tipAlpha: Math.min(1, t / 250 + 0.15) };
  }
  if (t < tl.holdEnd) return { head: 1, tail: 0, tipAlpha: 1 };
  if (t < tl.eraseEnd) {
    const k = easeInOut((t - tl.holdEnd) / ERASE);
    return { head: 1, tail: k, tipAlpha: k > 0.8 ? 1 - (k - 0.8) / 0.2 : 1 };
  }
  return { head: 0, tail: 0, tipAlpha: (t - tl.eraseEnd) / GAP * 0.15 };
}

export default function GrowthJourney() {
  const rootRef = useRef(null);
  const lineRef = useRef(null);
  const glowRef = useRef(null);
  const clipRef = useRef(null);
  const tipRef = useRef(null);
  const nodeRefs = useRef([]);
  const badgeRef = useRef(null);
  const [phase, setPhase] = useState(0); // 0 start, 1..3 milestones, 4 finished

  useEffect(() => {
    const path = lineRef.current;
    if (!path) return;
    const L = path.getTotalLength();

    // Where each milestone sits along the path (nearest sampled point).
    const fracs = NODES.map(({ idx }) => {
      const [x, y] = PTS[idx];
      let best = 0, bestD = Infinity;
      for (let i = 0; i <= 800; i++) {
        const q = path.getPointAtLength((L * i) / 800);
        const d = (q.x - x) ** 2 + (q.y - y) ** 2;
        if (d < bestD) { bestD = d; best = i / 800; }
      }
      return best;
    });
    const tl = buildTimeline(fracs);

    let lastPhase = -1;
    const render = ({ head, tail, tipAlpha }) => {
      const h = head * L, tl0 = tail * L;
      const dash = `0 ${tl0.toFixed(2)} ${Math.max(0, h - tl0).toFixed(2)} ${(L + 10).toFixed(0)}`;
      path.setAttribute('stroke-dasharray', dash);
      glowRef.current?.setAttribute('stroke-dasharray', dash);
      // reveal the soft area fill between tail and head
      const pH = path.getPointAtLength(h), pT = path.getPointAtLength(tl0);
      const clip = clipRef.current;
      if (clip) { clip.setAttribute('x', (tail > 0 ? pT.x : 0).toFixed(1)); clip.setAttribute('width', Math.max(0, pH.x - (tail > 0 ? pT.x : 0)).toFixed(1)); }
      // arrow tip follows the head, rotated along the curve
      const back = path.getPointAtLength(Math.max(0, h - 3));
      const ang = (Math.atan2(pH.y - back.y, pH.x - back.x) * 180) / Math.PI;
      const tip = tipRef.current;
      if (tip) { tip.setAttribute('transform', `translate(${pH.x.toFixed(1)} ${pH.y.toFixed(1)}) rotate(${(h < 1 ? -24 : ang).toFixed(1)})`); tip.style.opacity = tipAlpha.toFixed(2); }
      // milestones light up as the head passes, and dim as the tail passes
      let reached = 0;
      fracs.forEach((f, i) => {
        const on = head >= f - 0.002 && tail < f;
        if (on) reached = i + 1;
        nodeRefs.current[i]?.classList.toggle('on', on);
      });
      const done = head >= 0.999 && tail < 0.9;
      badgeRef.current?.classList.toggle('on', done);
      const ph = done ? 4 : reached;
      if (ph !== lastPhase) { lastPhase = ph; setPhase(ph); }
    };

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { render({ head: 1, tail: 0, tipAlpha: 1 }); return undefined; }

    // Clock that only advances while the chart is on screen and the tab is visible.
    let raf = 0, last = 0, clock = 0, visible = true, pageVisible = !document.hidden;
    const loop = (now) => {
      if (last) clock = (clock + Math.min(now - last, 64)) % tl.total;
      last = now;
      render(frameAt(clock, tl));
      raf = requestAnimationFrame(loop);
    };
    const start = () => { if (!raf && visible && pageVisible) { last = 0; raf = requestAnimationFrame(loop); } };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    render(frameAt(0, tl));

    let io;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop(); }, { threshold: 0.15 });
      io.observe(rootRef.current);
    } else start();
    const onVis = () => { pageVisible = !document.hidden; pageVisible ? start() : stop(); };
    document.addEventListener('visibilitychange', onVis);
    return () => { stop(); io?.disconnect(); document.removeEventListener('visibilitychange', onVis); };
  }, []);

  const caption = phase === 0 ? CAPTION_START : phase === 4 ? CAPTION_END : NODES[phase - 1].text;
  const pct = ([x, y]) => ({ left: `${(x / VB.w) * 100}%`, top: `${(y / VB.h) * 100}%` });

  return (
    <div className="dash-card journey">
      <div className="journey-head">
        <h3 className="dash-card-title">How progress builds in coaching</h3>
        <ul className="journey-legend" aria-hidden="true">
          {NODES.map((n, i) => <li key={n.key} className={phase >= i + 1 ? 'on' : ''}><i />{n.key}</li>)}
        </ul>
      </div>

      <div className="journey-chart" ref={rootRef} role="img"
        aria-label="Animated chart: your progress rises over the time spent with us, through Awareness, Action and Acceptance, to your Radiant Best.">
        <span className="gj-axis gj-axis-y" aria-hidden="true">Your progress</span>
        <div className="gj-plot" aria-hidden="true">
          <svg viewBox={`0 0 ${VB.w} ${VB.h}`} preserveAspectRatio="xMidYMid meet" focusable="false">
            <defs>
              <linearGradient id="gjLine" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#448685" />
                <stop offset="1" stopColor="#9fe3dc" />
              </linearGradient>
              <linearGradient id="gjArea" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#88d4cd" stopOpacity="0.22" />
                <stop offset="1" stopColor="#88d4cd" stopOpacity="0" />
              </linearGradient>
              <clipPath id="gjClip"><rect ref={clipRef} x="0" y="0" width="0" height={VB.h} /></clipPath>
            </defs>
            <g className="gj-grid">
              {[60, 120, 180, 240, 300, 360, 420, 480, 540].map((x) => <line key={`v${x}`} x1={x} x2={x} y1="0" y2={VB.h} />)}
              {[40, 85, 130, 175, 220, 265].map((y) => <line key={`h${y}`} x1="0" x2={VB.w} y1={y} y2={y} />)}
            </g>
            <path d={AREA} fill="url(#gjArea)" clipPath="url(#gjClip)" />
            <path ref={glowRef} className="gj-glow" d={D} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`0 ${VB.w * 3}`} />
            <path ref={lineRef} className="gj-line" d={D} fill="none" stroke="url(#gjLine)" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`0 ${VB.w * 3}`} />
            <g ref={tipRef} className="gj-tip" style={{ opacity: 0 }}>
              <circle r="11" className="gj-tip-glow" />
              <path d="M-8 -7 L3 0 L-8 7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </svg>

          {NODES.map((n, i) => (
            <span key={n.key} ref={(el) => { nodeRefs.current[i] = el; }} className="gj-node" style={pct(PTS[n.idx])}>
              <span className="gj-dot" />
              <span className="gj-chip">{n.key}</span>
            </span>
          ))}
          <span ref={badgeRef} className="gj-badge" style={pct(END)}>Your {brandify('Radiant Best')}</span>
        </div>
        <span className="gj-axis gj-axis-x" aria-hidden="true">Time spent with us</span>
      </div>

      <p key={phase} className="journey-caption">{brandify(caption)}</p>
    </div>
  );
}
