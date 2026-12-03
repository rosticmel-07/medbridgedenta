'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import Carousel from './blocks/Carousel';
import { DOCTORS, GUIDE, SERVICES, SPANS, REVIEWS, RATING, doctorById, serviceBySlug } from './client';
import { days, slotsFor, dayLabel } from './slots';

export const EASE = [0.22, 1, 0.36, 1];

/** Проявлення з-під маски: текст піднімається знизу. */
export function Reveal({ as = 'div', children, delay = 0, className = '', y = 28 }) {
  const reduce = useReducedMotion();
  const M = motion[as];
  if (reduce) { const T = as; return <T className={className}>{children}</T>; }
  return (
    <M className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.8, delay, ease: EASE }}>
      {children}
    </M>
  );
}

/** Табличка-підпис: капітель з трекінгом, як напис на опорі мосту. */
export function Plate({ children, tone = '' }) {
  return <span className={`plate ${tone}`}>{children}</span>;
}

/** Фото в арковому вікні. */
export function ArchPhoto({ src, alt, className = '', caption, mono = false }) {
  return (
    <figure className={`arch ${mono ? 'arch--mono' : ''} ${className}`}>
      <div className="arch__win"><img src={src} alt={alt} loading="eager" /></div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/** Найближчий вільний час лікаря (демо-генератор). Рахується лише в браузері. */
export function useNextFree(docId) {
  const [txt, setTxt] = useState('');
  useEffect(() => {
    for (const d of days(10)) {
      const s = slotsFor(d, docId).find((x) => x.free);
      if (s) { setTxt(`${dayLabel(d)}, ${s.t}`); return; }
    }
  }, [docId]);
  return txt;
}

/* ─────────────── Міст: настил, опори, прольоти ─────────────── */
// n опор рівномірно; між опорами — арки. Малюється при появі на екрані.
export function Bridge({ n = 5, height = 150, className = '', labels, redrawKey, tone = 'ink', centered = false }) {
  const reduce = useReducedMotion();
  const W = 1000; const deck = 70; const base = height - 8;
  const xs = Array.from({ length: n }, (_, i) => (centered ? (W * (i + 0.5)) / n : 60 + (i * (W - 120)) / (n - 1)));
  const t = (delay, dur = 0.9) => (reduce ? { duration: 0 } : { duration: dur, delay, ease: EASE });
  return (
    <svg className={`bridge bridge--${tone} ${className}`} viewBox={`0 0 ${W} ${height}`} preserveAspectRatio="none" aria-hidden="true" key={redrawKey}>
      <motion.path d={`M0 ${base} H${W}`} className="bridge__water" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={t(0)} />
      {xs.slice(0, -1).map((x, i) => (
        <motion.path key={`a${i}`} className="bridge__arch" d={`M${x} ${deck} Q${(x + xs[i + 1]) / 2} ${deck + 62} ${xs[i + 1]} ${deck}`}
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={t(0.45 + i * 0.12, 0.7)} />
      ))}
      <motion.path className="bridge__deck" d={`M8 ${deck} H${W - 8}`} initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={t(0.15, 1.1)} />
      {xs.map((x, i) => (
        <g key={`p${i}`}>
          <motion.rect className="bridge__pier" x={x - 3} y={deck} width="6" height={base - deck} style={{ transformOrigin: `${x}px ${base}px` }}
            initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={t(0.1 + i * 0.1, 0.7)} />
          <motion.circle className="bridge__node" cx={x} cy={deck} r="5" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={t(0.9 + i * 0.1, 0.4)} />
          {labels && <text x={x} y={deck - 16} className="bridge__lbl">{labels[i]}</text>}
        </g>
      ))}
    </svg>
  );
}

/* ─────────────── Фішка 1: «До кого вам?» ─────────────── */
export function Guide({ onBookDoctor }) {
  const [on, setOn] = useState(GUIDE[0].key);
  const g = GUIDE.find((x) => x.key === on);
  const doc = doctorById(g.doctor);
  const svc = g.service && serviceBySlug(g.service);
  const Answer = ({ inline }) => (
    <motion.div key={g.key + (inline ? 'i' : 'p')} className={`guide__ans ${inline ? 'guide__ans--inline' : ''}`}
      initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: EASE }}>
      {!inline && <div className="guide__photo"><img src={doc.photo} alt={doc.named ? doc.name : doc.full} /></div>}
      <Plate tone="plate--brass">Вам до фахівця</Plate>
      <h3 className="guide__who">{g.who}</h3>
      <p>{g.text}</p>
      <div className="guide__acts">
        <button className="btn btn--ink" onClick={() => onBookDoctor(doc.id)}>Записатись{doc.named ? ` до ${doc.name.split(' ')[0]}а` : ''}</button>
        <Link className="lnk" href={svc ? `/poslugy/${svc.slug}/` : `/likari/${doc.id}/`}>{svc ? svc.short : 'Про лікаря'} →</Link>
      </div>
      <small className="guide__src">З гіду MedBridge «Який лікар вам потрібен?»</small>
    </motion.div>
  );
  return (
    <div className="guide">
      <ol className="guide__list" role="radiogroup" aria-label="Що вас турбує">
        {GUIDE.map((x, i) => (
          <li key={x.key}>
            <button role="radio" aria-checked={x.key === on} className={`guide__q ${x.key === on ? 'is-on' : ''}`} onClick={() => setOn(x.key)}>
              <i>{String.fromCharCode(65 + i)}</i>
              <span>{x.ask}</span>
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
            </button>
            {x.key === on && <div className="only-m"><Answer inline /></div>}
          </li>
        ))}
      </ol>
      <div className="guide__panel only-d"><AnimatePresence mode="wait"><Answer /></AnimatePresence></div>
    </div>
  );
}

/* ─────────────── Фішка 2: «Проліт лікування» ─────────────── */
export function SpanPlanner({ onBook }) {
  const [k, setK] = useState(SPANS[0].key);
  const sp = SPANS.find((s) => s.key === k);
  const svc = serviceBySlug(sp.service);
  const letters = svc.stages.map((_, i) => String.fromCharCode(65 + i));
  return (
    <div className="span">
      <div className="span__tabs" role="tablist" aria-label="Ваш випадок">
        {SPANS.map((s) => (
          <button key={s.key} role="tab" aria-selected={s.key === k} className={s.key === k ? 'is-on' : ''} onClick={() => setK(s.key)}>
            {s.label}<small>{serviceBySlug(s.service).short}</small>
          </button>
        ))}
      </div>
      <div className="span__stage">
        <Bridge n={svc.stages.length} height={170} labels={letters} redrawKey={k} />
        <ol className="span__steps">
          {svc.stages.map(([t, n], i) => (
            <motion.li key={k + i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.08, duration: 0.5, ease: EASE }}>
              <i>{letters[i]}</i><b>{t}</b><span>{n}</span>
            </motion.li>
          ))}
        </ol>
      </div>
      <div className="span__foot">
        <p>Скільки триває кожен проліт і коли наступний візит, лікар розписує на першій консультації. У вашому плані — дати, а не «десь за пару місяців».</p>
        <div className="span__acts">
          <button className="btn btn--brass" onClick={onBook}>Отримати свій план</button>
          <Link className="lnk" href={`/poslugy/${svc.slug}/`}>{svc.title} →</Link>
        </div>
      </div>
    </div>
  );
}

/* ─────────────── Покажчик послуг з прев'ю за курсором ─────────────── */
export function ServiceIndex() {
  const box = useRef(null);
  const [hover, setHover] = useState(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const move = (e) => {
    const r = box.current.getBoundingClientRect();
    setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
  };
  return (
    <div className="sidx" ref={box} onMouseMove={move} onMouseLeave={() => setHover(null)}>
      {SERVICES.map((s, i) => (
        <Link key={s.slug} href={`/poslugy/${s.slug}/`} className="sidx__row" onMouseEnter={() => setHover(i)}>
          <span className="sidx__plate">{s.plate}</span>
          <span className="sidx__title">{s.title}</span>
          <span className="sidx__lead">{s.lead.split('. ')[0]}.</span>
          <span className="sidx__thumb"><img src={s.photo} alt="" loading="lazy" /></span>
          <svg className="sidx__arr" viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
        </Link>
      ))}
      <AnimatePresence>
        {hover !== null && (
          <motion.div className="sidx__float" style={{ left: pos.x, top: pos.y }} initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.25 }}>
            <img src={SERVICES[hover].photo} alt="" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─────────────── Команда ─────────────── */
function DocCard({ d }) {
  const free = useNextFree(d.id);
  return (
    <Link href={`/likari/${d.id}/`} className="doc">
      <div className="doc__win"><img src={d.photo} alt={d.named ? d.name : d.full} loading="lazy" /></div>
      <div className="doc__txt">
        {d.lead && <Plate tone="plate--brass">Засновник</Plate>}
        <b>{d.named ? d.name : d.full}</b>
        <span>{d.short}</span>
        <small className="doc__free">{free ? <>Вільно: <em>{free}</em></> : ' '}</small>
      </div>
    </Link>
  );
}

export function Team() {
  return (
    <Carousel slide="78%" desk="25%" gap={18} label="Лікарі клініки">
      {DOCTORS.map((d) => <DocCard key={d.id} d={d} />)}
    </Carousel>
  );
}

/* ─────────────── Відгуки ─────────────── */
const Stars = () => (
  <span className="stars" aria-label="5 з 5">
    {[0, 1, 2, 3, 4].map((i) => <svg key={i} viewBox="0 0 20 20" width="14" height="14" aria-hidden="true"><path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.8z" fill="currentColor" /></svg>)}
  </span>
);

export function Reviews({ story }) {
  return (
    <div className="revs">
      <div className="revs__score">
        <span className="revs__n">{RATING.score}</span>
        <Stars />
        <a href={RATING.href} target="_blank" rel="noopener" className="lnk">{RATING.count} відгуків у {RATING.source} →</a>
      </div>
      <Carousel slide="88%" desk="33.333%" gap={18} label="Відгуки пацієнтів">
        {REVIEWS.map((r) => (
          <blockquote key={r.name} className="rev">
            <Stars />
            <p>{r.text}</p>
            <footer><b>{r.name}</b><span>{r.src} · {r.date}</span></footer>
          </blockquote>
        ))}
        {story && (
          <a className="rev rev--video" href={story.href} target="_blank" rel="noopener">
            <img src={story.img} alt="" loading="lazy" />
            <span className="rev__play" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5v14l11-7z" fill="currentColor" /></svg></span>
            <span className="rev__cap"><b>{story.title}</b>{story.text}</span>
          </a>
        )}
      </Carousel>
    </div>
  );
}
