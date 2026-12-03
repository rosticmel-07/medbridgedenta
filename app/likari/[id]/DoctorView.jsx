'use client';
import Link from 'next/link';
import { useState } from 'react';
import Booking from '../../Booking';
import { Header, Footer, StickyBar, goBook } from '../../Chrome';
import { Reveal, Plate, ArchPhoto, useNextFree } from '../../parts';
import { DOCTORS, SERVICES, GUIDE, doctorById } from '../../client';

export default function DoctorView({ id }) {
  const d = doctorById(id);
  const free = useNextFree(d.id);
  const [preset, setPreset] = useState({ doctor: d.id, at: 0 });
  const book = () => { setPreset({ doctor: d.id, at: Date.now() }); setTimeout(goBook, 30); };
  const svcs = SERVICES.filter((s) => d.tags.includes(s.tag));
  const asks = GUIDE.filter((g) => g.doctor === d.id);
  const others = DOCTORS.filter((x) => x.id !== d.id);
  const title = d.named ? d.name : d.full;
  const idx = DOCTORS.findIndex((x) => x.id === d.id);

  return (
    <>
      <Header onBook={book} />
      <main className="page">
        <nav className="crumbs wrap" aria-label="Навігація"><Link href="/">Головна</Link><span>/</span><Link href="/#komanda">Лікарі</Link><span>/</span><b>{title}</b></nav>

        <section className="dhero wrap">
          <Reveal className="dhero__photo" y={36}>
            <ArchPhoto src={d.photo} alt={title} mono={!d.named} caption={!d.named ? 'Ілюстрація напряму' : undefined} />
          </Reveal>
          <div className="dhero__txt">
            <Plate tone="plate--brass">Лікар {String.fromCharCode(65 + idx)} · {d.role}</Plate>
            <Reveal as="h1" className="h1">{title}</Reveal>
            <Reveal as="p" className="dhero__intro" delay={0.1}>{d.intro}</Reveal>
            {!d.named && <p className="note">Ім’я, фото й досвід лікаря підставимо з команди клініки — у відкритих джерелах їх немає.</p>}
            <div className="dhero__acts">
              <button className="btn btn--ink" onClick={book}>Записатись{d.named ? ` до ${d.name.split(' ')[0]}а` : ''}</button>
              {free && <span className="free-pill">Найближче вільно: <b>{free}</b></span>}
            </div>
          </div>
        </section>

        {d.quote && (
          <section className="sec sec--ink">
            <div className="wrap quote-big">
              <Plate tone="plate--brass">Від першої особи</Plate>
              <Reveal as="blockquote"><p>«{d.quote}»</p><cite>{d.quoteSrc}</cite></Reveal>
            </div>
          </section>
        )}

        <section className="sec sec--paper">
          <div className="wrap two">
            <div>
              <Plate>З чим іти до лікаря</Plate>
              <h2 className="h2">Записуйтесь, <em>якщо</em></h2>
              <ul className="ticks">
                {d.treats.map((t) => <li key={t}>{t}</li>)}
              </ul>
              {asks.length > 0 && (
                <div className="asks">
                  {asks.map((g) => <p key={g.key}><b>{g.who}.</b> {g.text}</p>)}
                </div>
              )}
            </div>
            <div>
              <Plate>Коротко</Plate>
              <dl className="facts">
                {d.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
              </dl>
              {d.advice && (
                <blockquote className="mini-q mini-q--card"><p>«{d.advice}»</p><cite>{d.adviceSrc}</cite></blockquote>
              )}
            </div>
          </div>
        </section>

        {svcs.length > 0 && (
          <section className="sec sec--stone">
            <div className="wrap">
              <Plate>Послуги лікаря</Plate>
              <h2 className="h2">Що <em>робить</em></h2>
              <div className="svc-links">
                {svcs.map((s) => (
                  <Link key={s.slug} href={`/poslugy/${s.slug}/`} className="svc-link">
                    <img src={s.photo} alt="" loading="lazy" />
                    <span><small>{s.plate}</small><b>{s.title}</b></span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="book" id="zapys">
          <div className="wrap book__in">
            <div className="book__head">
              <Plate tone="plate--brass">Запис</Plate>
              <h2 className="h2">До лікаря <em>{d.named ? d.name.split(' ')[0] + 'а' : d.name.toLowerCase() + 'а'}</em></h2>
              <p className="lead">Лікар уже обраний. Залишилось вибрати послугу і час.</p>
            </div>
            <div className="book__widget" id="zapys-form"><Booking preset={preset} /></div>
          </div>
        </section>

        <section className="sec sec--paper">
          <div className="wrap">
            <Plate>Інші лікарі</Plate>
            <div className="others">
              {others.map((o) => (
                <Link key={o.id} href={`/likari/${o.id}/`} className="other">
                  <img src={o.photo} alt="" loading="lazy" />
                  <span><b>{o.named ? o.name : o.full}</b><small>{o.short}</small></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <StickyBar onBook={book} />
    </>
  );
}
