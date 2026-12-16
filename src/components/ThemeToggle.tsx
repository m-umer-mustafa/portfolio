import { useEffect, useRef, useState } from 'react';
import { useTheme } from 'next-themes';
import { flushSync } from 'react-dom';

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

  // The switch is a stretch of the map: a day station and a night station on one
  // short line, with the "you are here" ring riding between them.
  return (
    <button
      type="button"
      className="metro-toggle"
      data-night={String(isDark)}
      onClick={toggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Ride to the day station' : 'Ride to the night station'}
    >
      <svg viewBox="0 0 72 32" width="72" height="32" aria-hidden="true">
        <line x1="14" y1="16" x2="58" y2="16" className="mt-track" />
        <line x1="14" y1="16" x2="58" y2="16" className="mt-ridden" />
        <g className="mt-stop">
          <circle cx="14" cy="16" r="7.5" />
          <circle cx="14" cy="16" r="2.3" className="mt-glyph" />
          <path d="M14 10.6v1.4M14 20v1.4M8.6 16H10M18 16h1.4M10.2 12.2l1 1M16.8 18.8l1 1M10.2 19.8l1-1M16.8 13.2l1-1" className="mt-rays" />
        </g>
        <g className="mt-stop">
          <circle cx="58" cy="16" r="7.5" />
          <path d="M61.2 18.1a4.3 4.3 0 0 1-5.3-5.3 4.3 4.3 0 1 0 5.3 5.3Z" className="mt-glyph" />
        </g>
        <circle cx="14" cy="16" r="11" className="mt-here" />
      </svg>
    </button>
  );
};
export default ThemeToggle;
