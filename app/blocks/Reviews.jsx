'use client';
// Відгуки свайпером. list: [{ name, text, date?, src?, href?, hrefLabel? }] — лише дослівні!
// rating: { score: '4.8', count?: 120, source: 'Google Maps' } або null. Порожній list — секція не рендериться.
import { motion } from 'motion/react';
import Carousel from './Carousel';

const rise = { initial: { opacity: 0, y: 32 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } };

export default function Reviews({ list = [], rating = null, title = ['Що пишуть', 'пацієнти'], more = null, id = 'reviews' }) {
  if (!list.length) return null;
  return (
    <section className="b-rev" id={id}>
      <motion.div className="b-rev__head" {...rise}>
        {rating && (
          <div className="b-rev__score">
            <b>{rating.score}</b>
            <div><span className="b-stars" style={{ '--r': rating.score }} aria-hidden /><small>{rating.count ? `${rating.count} відгуків · ` : ''}{rating.source}</small></div>
          </div>
        )}
        {title && <h2>{title[0]} <em>{title[1]}</em></h2>}
      </motion.div>
      <Carousel slide="88%" desk="32%" label="Відгуки">
        {list.map((r, i) => (
          <blockquote key={i} className="b-quote">
            <p>{r.text}</p>
            <footer>
              <b>{r.name}</b>
              <span>{[r.date, r.src].filter(Boolean).join(' · ')}</span>
              {r.href && <a href={r.href}>{r.hrefLabel || 'Детальніше'} →</a>}
            </footer>
          </blockquote>
        ))}
      </Carousel>
      {more && <a className="btn btn--ghost b-more" href={more.href} target="_blank" rel="noreferrer">{more.label} ↗</a>}
    </section>
  );
}
