'use client';
// Клінічні випадки «до/після» з описом: фільтр за напрямком, свайпер карток, модалка-шторка з деталями.
// cases: [{ id, title, intro, done: [..], result, img, tags: [..], doctor? }] — лише реальні роботи з їхнього сайту.
// doctors: { [id]: { name, photo, href? } } — щоб показати лікаря в картці й модалці.
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Carousel from './Carousel';

const rise = { initial: { opacity: 0, y: 32 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } };

export function CaseModal({ c, onClose, doctors = {} }) {
  useEffect(() => {
    document.documentElement.style.overflow = c ? 'hidden' : '';
    return () => { document.documentElement.style.overflow = ''; };
  }, [c]);
  const d = c?.doctor && doctors[c.doctor];
  return (
    <AnimatePresence>
      {c && (
        <motion.div className="b-sheet" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.article className="b-sheet__body" initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', damping: 30, stiffness: 260 }} onClick={(e) => e.stopPropagation()}>
            <button className="b-sheet__x" onClick={onClose} aria-label="Закрити">×</button>
            {c.img && <img className="b-sheet__cover" src={c.img} alt={c.title} />}
            <h3>{c.title}</h3>
            {c.intro && <p className="b-sheet__intro">{c.intro}</p>}
            {c.done?.length > 0 && <div className="b-sheet__cols"><div><small>Що зробили</small><ul className="is-done">{c.done.map((x) => <li key={x}>{x}</li>)}</ul></div></div>}
            {c.result && <p className="b-sheet__res">{c.result}</p>}
            {d && <Link className="b-sheet__doc" href={d.href || `/likari/${c.doctor}/`}>{d.photo && <img src={d.photo} alt="" />}<span><small>Лікар</small><b>{d.name}</b></span>→</Link>}
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Cases({ cases = [], tabs = [['all', 'Усі']], doctors = {}, tag = null, limit = 12, title = true, more = null }) {
  const [f, setF] = useState(tag || 'all');
  const [open, setOpen] = useState(null);
  if (!cases.length) return null;
  const list = cases.filter((c) => f === 'all' || c.tags?.includes(f)).slice(0, limit);
  return (
    <section className="b-cases" id="works">
      {title && (
        <motion.div className="sec-head" {...rise}>
          <span className="kicker kicker--light">Наші роботи</span>
          <h2>{cases.length} історій <em>до і після</em></h2>
          <p>Кожна — з описом лікування й іменем лікаря. Натисніть на роботу, щоб прочитати.</p>
        </motion.div>
      )}
      {!tag && tabs.length > 1 && <div className="b-tabs b-tabs--dark">{tabs.map(([k, l]) => <button key={k} className={f === k ? 'is-on' : ''} onClick={() => setF(k)}>{l}</button>)}</div>}
      <Carousel key={f} slide="80%" desk="31%" tone="dark" label="Роботи">
        {list.map((c) => (
          <button key={c.id} className="b-case" onClick={() => setOpen(c)}>
            <span className="b-case__ph"><img src={c.img} alt={c.title} loading="lazy" /></span>
            <span className="b-case__t">{c.title}</span>
            {c.doctor && doctors[c.doctor] && <small>{doctors[c.doctor].name}</small>}
          </button>
        ))}
      </Carousel>
      {more && <Link href={more.href} className="btn btn--line b-more">{more.label} →</Link>}
      <CaseModal c={open} onClose={() => setOpen(null)} doctors={doctors} />
    </section>
  );
}
