'use client';
// Блог: тизер на головну (свайпер карток) і картка статті для списків.
// post: { slug, title, img?, date?: { h: '28 жовтня 2026' }, read?: 8 } — без тексту, щоб не тягнути весь блог у браузер.
import Link from 'next/link';
import { motion } from 'motion/react';
import Carousel from './Carousel';

const rise = { initial: { opacity: 0, y: 32 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } };

export function PostCard({ p, base = '/blog/' }) {
  return (
    <Link href={`${base}${p.slug}/`} className="b-post">
      {p.img && <span className="b-post__ph"><img src={p.img} alt="" loading="lazy" /></span>}
      <span className="b-post__txt">
        {(p.date?.h || p.read) && <small>{[p.date?.h, p.read && `${p.read} хв`].filter(Boolean).join(' · ')}</small>}
        <b>{p.title}</b>
      </span>
    </Link>
  );
}

export function BlogTeaser({ posts = [], total, title = ['Лікарі', 'пояснюють'], lead, base = '/blog/', kicker = 'Блог' }) {
  if (!posts.length) return null;
  return (
    <section className="b-blog">
      <motion.div className="sec-head" {...rise}>
        <span className="kicker">{kicker}</span>
        <h2>{title[0]} <em>{title[1]}</em></h2>
        {(lead || total) && <p>{lead || `${total} статей простою мовою.`}</p>}
      </motion.div>
      <Carousel slide="78%" desk="31%" label="Статті">
        {posts.map((p) => <PostCard key={p.slug} p={p} base={base} />)}
      </Carousel>
      <Link href={base} className="btn btn--ghost b-more">Усі статті →</Link>
    </section>
  );
}

export default BlogTeaser;
