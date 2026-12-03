'use client';
// Фотогалерея: таби (якщо груп кілька) + свайпер + перегляд на весь екран.
// groups: [{ key, label, photos: ['/img/...jpg'] }] або photos: ['/img/...'] для однієї групи.
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Carousel from './Carousel';

const rise = { initial: { opacity: 0, y: 32 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } };

export default function Gallery({ groups, photos, kicker = 'Фото', title = ['Клініка', 'зсередини'], limit = 16, tall = false, id = 'gallery' }) {
  const list = (groups || [{ key: 'all', label: kicker, photos: photos || [] }]).filter((g) => g.photos?.length);
  const [k, setK] = useState(list[0]?.key);
  const [open, setOpen] = useState(null);
  if (!list.length) return null;
  const g = list.find((x) => x.key === k) || list[0];
  return (
    <section className="b-gal" id={id}>
      <motion.div className="sec-head" {...rise}>
        <span className="kicker">{kicker}</span>
        {title && <h2>{title[0]} <em>{title[1]}</em></h2>}
      </motion.div>
      {list.length > 1 && (
        <div className="b-tabs" role="tablist">
          {list.map((x) => <button key={x.key} role="tab" aria-selected={x.key === g.key} className={x.key === g.key ? 'is-on' : ''} onClick={(e) => { setK(x.key); e.currentTarget.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }); }}>{x.label}</button>)}
        </div>
      )}
      <Carousel key={g.key} slide="80%" desk="31%" label={`Фото: ${g.label}`}>
        {g.photos.slice(0, limit).map((p) => (
          <button key={p} className={`b-gal__ph ${tall ? 'b-gal__ph--tall' : ''}`} onClick={() => setOpen(p)} aria-label="Відкрити фото"><img src={p} alt={g.label} loading="lazy" /></button>
        ))}
      </Carousel>
      <AnimatePresence>
        {open && <motion.div className="b-light" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}><img src={open} alt="" /></motion.div>}
      </AnimatePresence>
    </section>
  );
}
