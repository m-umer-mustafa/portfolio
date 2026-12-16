import { useEffect, useRef, useState } from 'react';
import { useTheme } from 'next-themes';
import { flushSync } from 'react-dom';

const Sun = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4.2" />
    <path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" />
  </svg>
);

const Moon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
    <path d="M20.2 14.6A8.4 8.4 0 0 1 9.4 3.8a8.4 8.4 0 1 0 10.8 10.8Z" />
  </svg>
);

const ThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === 'dark';

  // mobile-native: the status bar follows the in-page theme, not only the OS setting
  // (mapped from resolvedTheme, not read from CSS: this child effect runs before the
  // provider's effect applies the class, so --paper would still be the old value)
  useEffect(() => {
    if (!mounted || !resolvedTheme) return;
    const paper = resolvedTheme === 'dark' ? '#121417' : '#f4f4f1';
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', paper));
  }, [mounted, resolvedTheme]);

  // interrupt-ui: the state changes on the click, not when the view transition gets round
  // to its callback. Quick clicks each flip the intended theme here, and every transition
  // applies the latest intent, so two fast clicks end where they started.
  const intent = useRef<string | null>(null);
  useEffect(() => {
    if (intent.current === resolvedTheme) intent.current = null;
  }, [resolvedTheme]);

  const toggle = () => {
    const current = intent.current ?? (isDark ? 'dark' : 'light');
    intent.current = current === 'dark' ? 'light' : 'dark';
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    const apply = () => {
      if (intent.current) setTheme(intent.current);
    };
    // apple-design: ease the light/dark change instead of an abrupt brightness jump.
    // A new transition skips a running one; its callback still runs with the latest intent.
    if (doc.startViewTransition && !reduce) {
      doc.startViewTransition(() => {
        flushSync(apply);
      });
    } else {
      apply();
    }
  };

  return (
    <button
      type="button"
      className="icon-btn"
      onClick={toggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Light theme' : 'Dark theme'}
    >
      <span className="swap">
        <span data-on={String(!isDark)}>
          <Moon />
        </span>
        <span data-on={String(isDark)}>
          <Sun />
        </span>
      </span>
    </button>
  );
};

export default ThemeToggle;
