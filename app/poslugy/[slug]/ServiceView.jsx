'use client';
import Link from 'next/link';
import { useState } from 'react';
import Booking from '../../Booking';
import { Header, Footer, StickyBar, goBook } from '../../Chrome';
import { Reveal, Plate, ArchPhoto, Bridge, Reviews } from '../../parts';
import { SERVICES, doctorById, CARE } from '../../client';

function Faq({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq">
      {items.map(([q, a], i) => (
        <div key={q} className={`faq__it ${open === i ? 'is-open' : ''}`}>
          <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            <span>{q}</span><i aria-hidden="true" />
          </button>
          <div className="faq__a" hidden={open !== i}><p>{a}</p></div>
        </div>
      ))}
    </div>
  );
}

export default function ServiceView({ slug }) {
  const s = SERVICES.find((x) => x.slug === slug);
  const doc = doctorById(s.doctor);
  const [preset, setPreset] = useState(null);
  const book = () => { setPreset({ at: Date.now() }); setTimeout(goBook, 30); };
  const letters = s.stages.map((_, i) => String.fromCharCode(65 + i));
  const idx = SERVICES.findIndex((x) => x.slug === slug);
  const next = SERVICES[(idx + 1) % SERVICES.length];
  const guarantee = s.tag === 'implant' || s.tag === 'allon';

  return (
    <>
      <Header onBook={book} />
      <main className="page">
        <nav className="crumbs wrap" aria-label="Навігація"><Link href="/">Головна</Link><span>/</span><Link href="/#poslugy">Послуги</Link><span>/</span><b>{s.short}</b></nav>

        <section className={`shero wrap ${s.photoTall ? 'shero--tall' : ''}`}>
          <div className="shero__txt">
            <Plate tone="plate--brass">{s.plate} · послуга {idx + 1} з {SERVICES.length}</Plate>
            <Reveal as="h1" className="h1">{s.title}</Reveal>
            <Reveal as="p" className="shero__lead" delay={0.1}>{s.lead}</Reveal>
            <div className="dhero__acts">
              <button className="btn btn--ink" onClick={book}>Записатись на консультацію</button>
              <span className="free-pill">Вартість — <b>на консультації</b></span>
            </div>
          </div>
          <Reveal className="shero__photo" y={36}>
            <ArchPhoto src={s.photo} alt={s.title} />
          </Reveal>
        </section>

        {s.before && (
          <section className="wrap ba">
            <figure><img src={s.before} alt="Усмішка до" loading="lazy" /><figcaption>До</figcaption></figure>
            <figure><img src={s.after} alt="Усмішка після" loading="lazy" /><figcaption>Після</figcaption></figure>
            <p className="ba__note">Ілюстрація з гіду клініки в Instagram.</p>
          </section>
        )}

        <section className="sec sec--stone">
          <div className="wrap">
            <Plate>Етапи</Plate>
            <h2 className="h2">Проліт <em>лікування</em></h2>
            <div className="span span--static">
              <div className="span__stage">
                <Bridge n={s.stages.length} height={170} labels={letters} />
                <ol className="span__steps">
                  {s.stages.map(([t, n], i) => <li key={t}><i>{letters[i]}</i><b>{t}</b><span>{n}</span></li>)}
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section className="sec sec--paper">
          <div className="wrap two">
            <div>
              <Plate>Що входить</Plate>
              <h2 className="h2">Коротко <em>про послугу</em></h2>
              <ul className="ticks">{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
              {guarantee && <p className="guarantee"><b>{CARE[0][0]}.</b> {CARE[0][1]}</p>}
            </div>
            <div>
              <Plate>Хто робить</Plate>
              <Link href={`/likari/${doc.id}/`} className="other other--big">
                <img src={doc.photo} alt="" loading="lazy" />
                <span><b>{doc.named ? doc.name : doc.full}</b><small>{doc.role}</small><em className="lnk">Сторінка лікаря →</em></span>
              </Link>
              <Plate>Питання</Plate>
              <Faq items={s.faq} />
            </div>
          </div>
        </section>

        {s.story && (
          <section className="sec sec--stone">
            <div className="wrap">
              <Plate>Історія пацієнтки</Plate>
              <h2 className="h2">Відгуки <em>і досвід</em></h2>
              <Reviews story={s.story} />
            </div>
          </section>
        )}

        <section className="book" id="zapys">
          <div className="wrap book__in">
            <div className="book__head">
              <Plate tone="plate--brass">Запис</Plate>
              <h2 className="h2">{s.short}: <em>оберіть час</em></h2>
              <p className="lead">Послугу вже обрано. Почнемо з консультації: огляд, знімки і ваш план з датами візитів.</p>
            </div>
            <div className="book__widget" id="zapys-form"><Booking preset={preset} lockService={s.slug} /></div>
          </div>
        </section>

        <section className="wrap nextsvc">
          <Link href={`/poslugy/${next.slug}/`}>
            <small>Наступна послуга</small>
            <b>{next.title}</b>
            <svg viewBox="0 0 24 24" width="32" height="32" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg>
          </Link>
        </section>
      </main>
      <Footer />
      <StickyBar onBook={book} />
    </>
  );
}
