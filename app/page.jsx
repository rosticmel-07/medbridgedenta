'use client';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import Loader from './Loader';
import Booking from './Booking';
import { Header, Footer, StickyBar, goBook } from './Chrome';
import { Reveal, Plate, ArchPhoto, Bridge, Guide, SpanPlanner, ServiceIndex, Team, Reviews, EASE } from './parts';
import { CLINIC, PIERS, CARE, doctorById, serviceBySlug, phoneHref } from './client';

function Hero() {
  const reduce = useReducedMotion();
  const line = (i) => (reduce ? {} : { initial: { y: '110%' }, animate: { y: 0 }, transition: { duration: 1, delay: 0.15 + i * 0.12, ease: EASE } });
  return (
    <section className="hero">
      <div className="hero__grid-bg" aria-hidden="true" />
      <div className="wrap hero__in">
        <div className="hero__text">
          <Plate>Стоматологія · Київ, Пимоненка, 4</Plate>
          <h1 className="hero__h">
            <span className="mask"><motion.span {...line(0)}>Архітектура</motion.span></span>
            <span className="mask"><motion.span {...line(1)}>вашої <em>усмішки</em></motion.span></span>
          </h1>
          <Reveal delay={0.5}>
            <p className="hero__sub">Імплантація, All-on-4 / All-on-6, коронки, вініри й ортодонтія. Будуємо міст від зуба, що болить, до усмішки, з якою не хочеться ховатися.</p>
            <div className="hero__acts">
              <button className="btn btn--ink" onClick={goBook}>Записатись онлайн</button>
              <Link href="#gid" className="btn btn--line">Не знаю, до кого мені</Link>
            </div>
          </Reveal>
        </div>
        <Reveal className="hero__photo" delay={0.25} y={40}>
          <ArchPhoto src="/img/mb/kurechko.jpg" alt="Олександр Куречко за роботою" mono caption={<><b>Олександр Куречко</b> засновник клініки, імплантолог</>} />
        </Reveal>
      </div>
      <div className="wrap hero__bridge">
        <dl className="piers">
          {PIERS.map((p, i) => (
            <Reveal key={p.text} className="pier" delay={0.6 + i * 0.1}>
              <dt>{p.n}{p.unit && <small>{p.unit}</small>}</dt>
              <dd>{p.text}</dd>
            </Reveal>
          ))}
        </dl>
        <Bridge n={4} height={120} centered className="only-d hero__span" />
        <p className="hero__src">Цифри — з Instagram клініки і картки Google Maps</p>
      </div>
    </section>
  );
}

function Founder() {
  const d = doctorById('kurechko');
  return (
    <section className="founder" id="zasnovnyk">
      <div className="wrap founder__in">
        <Reveal className="founder__photo">
          <ArchPhoto src={d.photo} alt="Олександр Куречко в кабінеті клініки" />
        </Reveal>
        <div className="founder__txt">
          <Plate tone="plate--brass">Засновник клініки</Plate>
          <Reveal as="h2" className="h2 h2--light">Олександр Куречко</Reveal>
          <Reveal as="blockquote" className="founder__q" delay={0.1}>
            <p>«{d.quote}»</p>
            <cite>{d.quoteSrc}</cite>
          </Reveal>
          <dl className="facts facts--dark">
            {d.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
          <Link href="/likari/kurechko/" className="lnk lnk--light">Сторінка лікаря →</Link>
        </div>
      </div>
    </section>
  );
}

function Care() {
  const icons = [
    <path key="0" d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z M8.5 12l2.5 2.5 4.5-5" />,
    <path key="1" d="M7 3h10v4l-3 3v11h-4V10L7 7V3z" />,
    <path key="2" d="M4 18h16M6 18l3-8 3 5 3-9 3 12M4 6h4" />,
    <path key="3" d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M9 10h.01M15 10h.01M8.5 15c2 2 5 2 7 0" />,
  ];
  return (
    <section className="care">
      <div className="wrap">
        <Reveal as="h2" className="h2">Варто знати <em>до першого візиту</em></Reveal>
        <ul className="care__list">
          {CARE.map(([t, x], i) => (
            <Reveal as="li" key={t} delay={i * 0.08}>
              <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round">{icons[i]}</g></svg>
              <b>{t}</b>
              <p>{x}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function BookingSection({ preset }) {
  return (
    <section className="book" id="zapys">
      <div className="wrap book__in">
        <div className="book__head">
          <Plate tone="plate--brass">Запис</Plate>
          <h2 className="h2">Записатись <em>без Директу</em></h2>
          <p className="lead">Оберіть лікаря і вільну годину. Адміністратор лише підтвердить візит.</p>
        </div>
        <div className="book__widget" id="zapys-form"><Booking preset={preset} /></div>
        <div className="addr" id="kontakty">
            <div><Plate>Адреса</Plate><p>{CLINIC.address}<br />{CLINIC.district}</p><a className="lnk" href={CLINIC.mapUrl} target="_blank" rel="noopener">Маршрут у Google Maps →</a></div>
            <div><Plate>Графік</Plate>{CLINIC.hours.map(([d, h]) => <p key={d} className="addr__h"><span>{d}</span><b>{h}</b></p>)}</div>
            <div><Plate>Телефон</Plate><p><a href={phoneHref()} className="addr__tel">{CLINIC.phones[0]}</a></p></div>
        </div>
      </div>
    </section>
  );
}

export default function Page() {
  const [ready, setReady] = useState(true);
  const [preset, setPreset] = useState(null);
  useEffect(() => {
    if (!sessionStorage.getItem('mb-loaded') && !location.search.includes('shot')) { setReady(false); sessionStorage.setItem('mb-loaded', '1'); }
  }, []);
  const done = useCallback(() => setReady(true), []);
  const bookDoctor = (id) => { setPreset({ doctor: id, at: Date.now() }); setTimeout(goBook, 30); };
  const bookConsult = () => { setPreset({ service: 'konsultatsiya', at: Date.now() }); setTimeout(goBook, 30); };
  const allon = serviceBySlug('all-on-4');

  return (
    <>
      {!ready && <Loader onDone={done} />}
      <Header />
      <main>
        <Hero />

        <section className="sec sec--paper" id="gid">
          <div className="wrap">
            <div className="sec__head">
              <Plate>Гід по стоматології</Plate>
              <Reveal as="h2" className="h2">Який лікар <em>вам потрібен?</em></Reveal>
              <p className="lead">Оберіть, що турбує, — і побачите, до кого записатись. Пояснення взяті з гіду клініки.</p>
            </div>
            <Guide onBookDoctor={bookDoctor} />
          </div>
        </section>

        <Founder />

        <section className="sec sec--stone" id="prolit">
          <div className="wrap">
            <div className="sec__head sec__head--split">
              <div>
                <Plate>Проліт лікування</Plate>
                <Reveal as="h2" className="h2">Від першого візиту <em>до нової усмішки</em></Reveal>
              </div>
              <Reveal as="blockquote" className="mini-q" delay={0.15}>
                <p>«Лікар розпланував всі мої візити і чудово вклалися в півтора тижні часу.»</p>
                <cite>Митець Київський, відгук у Google</cite>
              </Reveal>
            </div>
            <SpanPlanner onBook={bookConsult} />
          </div>
        </section>

        <section className="sec sec--paper" id="poslugy">
          <div className="wrap">
            <div className="sec__head">
              <Plate>Послуги</Plate>
              <Reveal as="h2" className="h2">Чотири напрями, <em>одна команда</em></Reveal>
              <p className="lead">Вартість лікар назве на консультації, ще до початку лікування.</p>
            </div>
            <ServiceIndex />
          </div>
        </section>

        <section className="sec sec--stone" id="komanda">
          <div className="wrap">
            <div className="sec__head">
              <Plate>Лікарі</Plate>
              <Reveal as="h2" className="h2">Хто <em>вас лікуватиме</em></Reveal>
              <p className="lead">Біля кожного лікаря — найближча вільна година. Натисніть на картку, щоб побачити, з чим до нього йти.</p>
            </div>
            <Team />
          </div>
        </section>

        <Care />

        <section className="sec sec--paper" id="vidguky">
          <div className="wrap">
            <div className="sec__head">
              <Plate>Відгуки</Plate>
              <Reveal as="h2" className="h2">Пацієнти <em>про MedBridge</em></Reveal>
            </div>
            <Reviews story={allon.story} />
          </div>
        </section>

        <BookingSection preset={preset} />
      </main>
      <Footer />
      <StickyBar />
    </>
  );
}
