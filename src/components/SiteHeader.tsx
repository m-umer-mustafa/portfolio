import { useEffect, useRef, useState } from 'react';
import ThemeToggle from './ThemeToggle';
import { person } from '@/data/portfolio';

const sections = [
  { id: 'models', label: 'Models', color: 'var(--models)' },
  { id: 'web', label: 'Web', color: 'var(--web)' },
  { id: 'route', label: 'Route' },
  { id: 'toolkit', label: 'Toolkit' },
  { id: 'contact', label: 'Contact' },
];

/** The brand mark: two lines crossing at one ring. */
export const BrandMark = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 26 26" className={className} aria-hidden="true">
    <path d="M13 25V13l8-8" stroke="var(--models)" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M1 17h4l8-4h12" stroke="var(--web)" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="13" cy="13" r="4.5" fill="var(--station)" stroke="var(--ink)" strokeWidth="2.5" />
  </svg>
);

const SiteHeader = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // animation-performance: touch React state only when the threshold is crossed, not on every scroll event
    let last: boolean | null = null;
    const onScroll = () => {
      const next = window.scrollY > 8;
      if (next !== last) {
        last = next;
        setScrolled(next);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // state indication: which part of the map you are on
  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setCurrent(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    const hero = document.getElementById('top');
    const heroIo = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setCurrent(null);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    if (hero) heroIo.observe(hero);
    return () => {
      io.disconnect();
      heroIo.disconnect();
    };
  }, []);

  // menu: Escape closes, focus moves in and back, page does not scroll behind it
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    menuRef.current?.querySelector('a')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <header className="site-header" data-scrolled={scrolled}>
        <div className="wrap site-header__bar">
          <a href="#top" className="brand" aria-label={`${person.name}, back to top`}>
            <BrandMark className="brand__mark" />
            <span>M. Omer Mustafa</span>
          </a>
          <nav className="nav" aria-label="Sections">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="nav__link"
                aria-current={current === s.id ? 'true' : undefined}
              >
                {s.color && <span className="nav__dot" style={{ ['--c' as string]: s.color }} aria-hidden="true" />}
                {s.label}
              </a>
            ))}
          </nav>
          <div className="header-tools">
            <ThemeToggle />
            <button
              ref={btnRef}
              type="button"
              className="icon-btn menu-btn"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((o) => !o)}
            >
              <span className="swap">
                <svg data-on={String(!open)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                  <path d="M4 8h16M4 16h16" />
                </svg>
                <svg data-on={String(open)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </span>
            </button>
          </div>
        </div>
      </header>
      <div
        id="mobile-menu"
        ref={menuRef}
        className="mobile-menu"
        data-open={open}
        aria-hidden={!open}
        // inert keeps closed-menu links out of the tab order
        {...(!open ? { inert: '' } : {})}
      >
        {sections.map((s) => (
          <a key={s.id} href={`#${s.id}`} onClick={() => setOpen(false)}>
            {s.color && <span className="nav__dot" style={{ ['--c' as string]: s.color, width: 14, height: 14 }} aria-hidden="true" />}
            {s.label}
          </a>
        ))}
        <a className="btn btn--solid" href={person.resume} target="_blank" rel="noopener" onClick={() => setOpen(false)}>
          Get the resume
        </a>
      </div>
    </>
  );
};

export default SiteHeader;
