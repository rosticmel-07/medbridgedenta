'use client';
// Пошук по прайсу. groups — як у content/prices.json від scrape.mjs: [{ group, items: [[назва, ціна], ...] }].
// full=false — блок на головну: популярні позиції (popular — точні назви) + пошук + посилання на повний прайс.
// full=true  — сторінка прайсу: пошук + акордеон усіх груп. exclude — RegExp груп, які ховаємо на головній (засоби догляду тощо).
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { motion } from 'motion/react';

const rise = { initial: { opacity: 0, y: 32 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } };
const fmt = (n) => (typeof n === 'number' ? n.toLocaleString('uk-UA').replace(/,/g, ' ') : n);

export default function PriceSearch({ groups = [], full = false, popular = [], exclude = null, phone = null, allHref = '/tsiny/', placeholder = 'Що шукаєте? Наприклад, «пломба»', title = null, lead = null }) {
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(full ? null : -1);
  const list = useMemo(() => groups.filter((g) => full || !exclude || !exclude.test(g.group)), [groups, full, exclude]);
  const hits = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (s.length < 2) return null;
    const score = ([n, , g]) => (g.toLowerCase().includes(s) ? 0 : 2) + (n.toLowerCase().indexOf(s) < 20 ? 0 : 1);
    return list.flatMap((g) => g.items.filter(([n]) => n.toLowerCase().includes(s)).map((it) => [...it, g.group])).sort((x, y) => score(x) - score(y)).slice(0, full ? 80 : 8);
  }, [q, list, full]);
  const total = list.reduce((n, g) => n + g.items.length, 0);
  if (!total) return null;
  const pop = popular.map((name) => list.flatMap((g) => g.items).find(([n]) => n === name)).filter(Boolean);
  return (
    <section className={`b-price ${full ? 'b-price--full' : ''}`} id="prices">
      {!full && (
        <motion.div className="sec-head" {...rise}>
          <span className="kicker">Прайс</span>
          <h2>{title ? <>{title[0]} <em>{title[1]}</em></> : <>{total} цін — <em>знайдіть свою</em></>}</h2>
          {lead && <p>{lead}</p>}
        </motion.div>
      )}
      <div className="b-search">
        <span aria-hidden>⌕</span>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={placeholder} aria-label="Пошук по прайсу" />
        {q && <button onClick={() => setQ('')} aria-label="Очистити">×</button>}
      </div>
      {hits && (
        <div className="b-hits">
          {hits.length
            ? hits.map(([n, p, g], i) => <div key={i} className="prow"><span>{n}<small>{g}</small></span><b>{fmt(p)} ₴</b></div>)
            : <p className="b-note">Нічого не знайшли. Спробуйте інше слово{phone ? ` або зателефонуйте: ${phone}` : ''}.</p>}
        </div>
      )}
      {!hits && full && (
        <div className="acc b-acc">
          {list.map((g, i) => (
            <div key={g.group + i} className={`acc__item ${open === i ? 'is-open' : ''}`}>
              <button className="acc__head" onClick={() => setOpen(open === i ? null : i)}><span>{g.group}</span><small>{g.items.length} поз.</small><i /></button>
              <div className="acc__body"><div>{g.items.map(([n, p], k) => <div key={k} className="prow"><span>{n}</span><b>{fmt(p)} ₴</b></div>)}</div></div>
            </div>
          ))}
        </div>
      )}
      {!full && !hits && (
        <div className="b-popular">
          {pop.map(([n, p]) => <div key={n} className="prow"><span>{n}</span><b>{fmt(p)} ₴</b></div>)}
          {allHref && <Link className="prow__more" href={allHref}>Увесь прайс →</Link>}
        </div>
      )}
    </section>
  );
}
