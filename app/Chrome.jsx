'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { BRAND, CLINIC, SERVICES, DOCTORS, phoneHref } from './client';

export function Mark({ size = 34 }) {
  return (
    <svg className="mark" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="31" fill="var(--ink)" />
      <path d="M12 42 Q32 14 52 42" fill="none" stroke="var(--brass-2)" strokeWidth="2.4" />
      <path d="M10 42h44" stroke="var(--paper)" strokeWidth="2.4" />
      <path d="M22 42v-9M32 42v-14M42 42v-9" stroke="var(--paper)" strokeWidth="1.6" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="MedBridge — на головну">
      <Mark />
      <span className="logo__txt"><b>MedBridge</b><small>Dental &amp; Implant Studio</small></span>
    </Link>
  );
}

export function goBook() {
  const el = document.getElementById(window.innerWidth < 1000 ? 'zapys-form' : 'zapys') || document.getElementById('zapys');
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  else window.location.href = '/#zapys';
}

const NAV = [['/#gid', 'До кого вам'], ['/#poslugy', 'Послуги'], ['/#komanda', 'Лікарі'], ['/#vidguky', 'Відгуки'], ['/#kontakty', 'Контакти']];

export function Header({ onBook = goBook }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => { document.documentElement.style.overflow = open ? 'hidden' : ''; }, [open]);

  return (
    <header className={`hdr ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="hdr__in">
        <Logo />
        <nav className="hdr__nav" aria-label="Розділи">
          {NAV.map(([h, t]) => <Link key={h} href={h}>{t}</Link>)}
        </nav>
        <a className="hdr__tel" href={phoneHref()}>{CLINIC.phones[0]}</a>
        <button className="btn btn--ink hdr__cta" onClick={onBook}>Записатись</button>
        <button className="hdr__burger" aria-label={open ? 'Закрити меню' : 'Меню'} aria-expanded={open} onClick={() => setOpen(!open)}>
          <i /><i />
        </button>
      </div>
      {open && (
        <div className="drawer">
          <nav aria-label="Меню">
            {NAV.map(([h, t], i) => <Link key={h} href={h} onClick={() => setOpen(false)}><small>{String.fromCharCode(65 + i)}</small>{t}</Link>)}
          </nav>
          <div className="drawer__foot">
            <a href={phoneHref()} className="drawer__tel">{CLINIC.phones[0]}</a>
            <span>{CLINIC.address}</span>
            <button className="btn btn--brass btn--block" onClick={() => { setOpen(false); setTimeout(onBook, 60); }}>Записатись онлайн</button>
          </div>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="ftr" id="kontakty-ftr">
      <div className="ftr__arc" aria-hidden="true">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none"><path d="M0 118 Q600 -40 1200 118" fill="none" stroke="currentColor" strokeWidth="1" /></svg>
      </div>
      <div className="wrap ftr__grid">
        <div>
          <Logo />
          <p className="ftr__note">{CLINIC.district}, {CLINIC.address}</p>
        </div>
        <div>
          <h4 className="plate">Послуги</h4>
          {SERVICES.map((s) => <Link key={s.slug} href={`/poslugy/${s.slug}/`}>{s.title}</Link>)}
        </div>
        <div>
          <h4 className="plate">Лікарі</h4>
          {DOCTORS.map((d) => <Link key={d.id} href={`/likari/${d.id}/`}>{d.named ? d.name : d.full}</Link>)}
        </div>
        <div>
          <h4 className="plate">Зв’язок</h4>
          <a href={phoneHref()}>{CLINIC.phones[0]}</a>
          <a href={`mailto:${CLINIC.email}`}>{CLINIC.email}</a>
          <a href={CLINIC.instagram} target="_blank" rel="noopener">Instagram</a>
          <a href={CLINIC.facebook} target="_blank" rel="noopener">Facebook</a>
        </div>
      </div>
      <div className="wrap ftr__base">
        <span>© {new Date().getFullYear()} {BRAND.full}</span>
        <span>{BRAND.concept}</span>
      </div>
    </footer>
  );
}

export function StickyBar({ onBook = goBook, label = 'Записатись онлайн' }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => {
      const z = document.getElementById('zapys');
      const zr = z?.getBoundingClientRect();
      const inBook = zr && zr.top < window.innerHeight && zr.bottom > 0;
      setShow(window.scrollY > 600 && !inBook);
    };
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <div className={`sticky ${show ? 'is-on' : ''}`} aria-hidden={!show}>
      <a href={phoneHref()} className="sticky__tel" tabIndex={show ? 0 : -1} aria-label="Подзвонити">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z" fill="currentColor" /></svg>
      </a>
      <button className="btn btn--brass" tabIndex={show ? 0 : -1} onClick={onBook}>{label}</button>
    </div>
  );
}
