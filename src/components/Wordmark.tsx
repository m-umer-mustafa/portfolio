import { useEffect, useLayoutEffect, useRef, useState } from 'react';

/**
 * The footer wordmark, "OMER MUSTAFA", cropped by the panel's bottom edge.
 *
 * Three layers of motion, all written straight to each letter's transform (no React state per
 * frame), all off under prefers-reduced-motion:
 *  1. Arrival (scroll-driven, reversible): as the terminus scrolls in, the letters spring up
 *     from below the crop one after another, each tipping upright as it rises.
 *  2. The two lines (once per arrival, or on a click/tap): the Models line and the Web line run
 *     across the name in opposite directions and cross in the middle; every letter hops and
 *     takes a line's colour as it passes.
 *  3. Pointer (fine pointers only): letters near the cursor stretch up out of the crop and take
 *     their word's line colour, OMER green, MUSTAFA red.
 */

const NAME = 'OMER MUSTAFA';
const VIEW_W = 1000;

interface Letter {
  ch: string;
  x: number;
  /** centre, in wordmark units */
  cx: number;
  /** 0 = OMER, 1 = MUSTAFA */
  word: 0 | 1;
}

type RGB = [number, number, number];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
// a touch of overshoot so each letter lands rather than stops
const easeOutBack = (t: number) => {
  const c = 1.3;
  return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
};
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const parse = (s: string): RGB => {
  const v = s.trim();
  if (v.startsWith('#')) {
    let h = v.slice(1);
    if (h.length === 3) h = h.replace(/./g, (c) => c + c);
    const n = parseInt(h.slice(0, 6), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  const m = v.match(/[\d.]+/g);
  return m && m.length >= 3 ? [+m[0], +m[1], +m[2]] : [128, 128, 128];
};
const mix = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const css = (c: RGB) => `rgb(${c[0] | 0} ${c[1] | 0} ${c[2] | 0})`;

/** set once as a single spaced line, then split into letters at exactly the positions it gave */
const useLetters = () => {
  const measureRef = useRef<SVGTextElement>(null);
  const [letters, setLetters] = useState<Letter[] | null>(null);
  useEffect(() => {
    let live = true;
    const run = () => {
      const t = measureRef.current;
      if (!t || !live) return;
      try {
        const out: Letter[] = [];
        const space = NAME.indexOf(' ');
        for (let i = 0; i < NAME.length; i++) {
          if (NAME[i] === ' ') continue;
          const r = t.getExtentOfChar(i);
          out.push({ ch: NAME[i], x: t.getStartPositionOfChar(i).x, cx: r.x + r.width / 2, word: i < space ? 0 : 1 });
        }
        setLetters(out);
      } catch {
        // leave the single line in place
      }
    };
    run();
    document.fonts?.ready.then(run);
    return () => {
      live = false;
    };
  }, []);
  return { measureRef, letters };
};

// the two lines' run across the name
const RUN = 1150; // ms for a head to cross
const LAG = 260; // the tail follows the head
const REACH = 230; // how far behind the head a letter is still lifting, in wordmark units
const FROM = -140;
const TO = VIEW_W + 140;

const Wordmark = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const { measureRef, letters } = useLetters();

  useLayoutEffect(() => {
    const svg = svgRef.current;
    if (!svg || !letters) return;
    const panel = svg.closest('.foot__panel') as HTMLElement | null;
    if (!panel) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const els = Array.from(svg.querySelectorAll<SVGTextElement>('.foot__letter'));
    const stubs = Array.from(panel.querySelectorAll<HTMLElement>('.foot__lines span'));
    const trainG = svg.querySelector<SVGRectElement>('.foot__train--models');
    const trainR = svg.querySelector<SVGRectElement>('.foot__train--web');
    const n = els.length;

    // colours come from the theme; re-read when it changes
    let ink: RGB = [0, 0, 0];
    let green: RGB = [0, 0, 0];
    let red: RGB = [0, 0, 0];
    const readColors = () => {
      const cs = getComputedStyle(svg);
      ink = parse(cs.getPropertyValue('--foot-ink'));
      green = parse(cs.getPropertyValue('--models'));
      red = parse(cs.getPropertyValue('--web'));
    };
    readColors();
    const themeWatch = new MutationObserver(() => {
      readColors();
      kick();
    });
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style'] });

    // scroll geometry, in document coordinates
    let start = 0;
    let end = 1;
    const measure = () => {
      const vh = window.innerHeight;
      const top = panel.getBoundingClientRect().top + window.scrollY;
      end = Math.max(0, document.documentElement.scrollHeight - vh - 2);
      start = Math.min(top - vh * 0.55, end - 80);
    };
    measure();

    // pointer, in wordmark units
    let px = -1e4;
    let near = 0; // 0..1, how close the pointer is to the wordmark vertically
    const hov = new Float32Array(n);

    let sweepT0 = -1;
    let armed = true;
    let visible = false;
    let raf = 0;
    let last = performance.now();
    const written: string[] = new Array(n).fill('');
    const writtenFill: string[] = new Array(n).fill('');

    const sweep = (now: number) => {
      if (sweepT0 >= 0 && now - sweepT0 < RUN + LAG) return;
      sweepT0 = now;
      kick();
    };

    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(64, now - last);
      last = now;
      const p = clamp01((window.scrollY - start) / Math.max(1, end - start));

      if (armed && p >= 0.995) {
        armed = false;
        sweep(now);
      } else if (p < 0.5) {
        armed = true;
      }

      // the two lines
      let headG = FROM;
      let headR = TO;
      let sweeping = false;
      if (sweepT0 >= 0) {
        const t = now - sweepT0;
        if (t < RUN + LAG) {
          sweeping = true;
          const h = easeInOut(clamp01(t / RUN));
          const tl = easeInOut(clamp01((t - LAG) / RUN));
          headG = FROM + (TO - FROM) * h;
          const tailG = FROM + (TO - FROM) * tl;
          headR = TO - (TO - FROM) * h;
          const tailR = TO - (TO - FROM) * tl;
          trainG?.setAttribute('x', String(tailG));
          trainG?.setAttribute('width', String(Math.max(0, headG - tailG)));
          trainR?.setAttribute('x', String(headR));
          trainR?.setAttribute('width', String(Math.max(0, tailR - headR)));
        } else {
          sweepT0 = -1;
          trainG?.setAttribute('width', '0');
          trainR?.setAttribute('width', '0');
        }
      }

      // the line stubs at the top of the panel run in first
      const stubP = easeOut(clamp01(p / 0.35));
      stubs.forEach((s) => {
        s.style.transform = stubP >= 1 ? '' : `scaleY(${stubP.toFixed(3)})`;
      });

      let settling = false;
      const k = 1 - Math.exp(-dt / 90);
      for (let i = 0; i < n; i++) {
        const L = letters[i];
        // 1. arrival: staggered across the first half of the run, each letter in half the run
        const s = (i / Math.max(1, n - 1)) * 0.5;
        const e = clamp01((p - s) / 0.5);
        const rise = e >= 1 ? 1 : easeOutBack(e);
        // 2. the lines: a hop as each head passes
        const g = headG - L.cx;
        const r = L.cx - headR;
        const bumpG = sweeping && g >= 0 && g <= REACH ? Math.sin((Math.PI * g) / REACH) : 0;
        const bumpR = sweeping && r >= 0 && r <= REACH ? Math.sin((Math.PI * r) / REACH) : 0;
        const bump = Math.max(bumpG, bumpR);
        // 3. pointer: a gaussian around the cursor, damped toward its target
        const d = (px - L.cx) / 120;
        const target = near * Math.exp(-d * d);
        hov[i] += (target - hov[i]) * k;
        if (Math.abs(target - hov[i]) > 0.002) settling = true;
        const h = hov[i];

        const y = (1 - rise) * 118 - bump * 16;
        const rot = (1 - rise) * 12;
        const sy = 1 + h * 0.22 + bump * 0.06;
        const tf =
          Math.abs(y) < 0.05 && Math.abs(rot) < 0.05 && Math.abs(sy - 1) < 0.002
            ? ''
            : `translate(0px, ${y.toFixed(2)}px) rotate(${rot.toFixed(2)}deg) scale(1, ${sy.toFixed(4)})`;
        if (tf !== written[i]) {
          els[i].style.transform = tf;
          written[i] = tf;
        }

        let c = ink;
        const own = L.word === 0 ? green : red;
        if (h > 0.004) c = mix(c, own, Math.min(1, h * 1.1));
        if (bumpG > 0) c = mix(c, green, bumpG);
        if (bumpR > 0) c = mix(c, red, bumpR);
        const fill = c === ink ? '' : css(c);
        if (fill !== writtenFill[i]) {
          els[i].style.fill = fill;
          writtenFill[i] = fill;
        }
      }

      if ((visible || sweeping || settling) && !raf) raf = requestAnimationFrame(frame);
    };

    const kick = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    // paint the starting state before the first frame, so the name never flashes in place
    frame(performance.now());
    cancelAnimationFrame(raf);
    raf = 0;

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) kick();
      },
      { rootMargin: '25% 0px 25% 0px' },
    );
    io.observe(panel);

    const ro = new ResizeObserver(() => {
      measure();
      kick();
    });
    ro.observe(document.body);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const r = svg.getBoundingClientRect();
      px = ((e.clientX - r.left) / r.width) * VIEW_W;
      // full strength over the name, fading out over the 200px above it
      near = clamp01(1 - (r.top - e.clientY) / 200) * (e.clientY <= r.bottom + 8 ? 1 : 0);
      kick();
    };
    const onLeave = () => {
      near = 0;
      kick();
    };
    const onTap = () => sweep(performance.now());

    panel.addEventListener('pointermove', onMove);
    panel.addEventListener('pointerleave', onLeave);
    svg.addEventListener('click', onTap);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      themeWatch.disconnect();
      panel.removeEventListener('pointermove', onMove);
      panel.removeEventListener('pointerleave', onLeave);
      svg.removeEventListener('click', onTap);
      els.forEach((el) => {
        el.style.transform = '';
        el.style.fill = '';
      });
      stubs.forEach((s) => (s.style.transform = ''));
    };
  }, [letters]);

  return (
    // sized to its natural width (no glyph stretching); only the spacing absorbs the last few units
    <svg ref={svgRef} className="foot__mark" viewBox={`0 0 ${VIEW_W} 88`} aria-hidden="true" focusable="false">
      {/* the line that sets the spacing; shown as is until it has been split into letters */}
      <text
        ref={measureRef}
        x="0"
        y="106"
        fontSize="140"
        textLength={VIEW_W}
        lengthAdjust="spacing"
        letterSpacing="-4"
        visibility={letters ? 'hidden' : undefined}
      >
        {NAME}
      </text>
      {letters && (
        <g>
          {letters.map((l) => (
            <text key={`${l.ch}-${l.x}`} className="foot__letter" x={l.x} y="106" fontSize="140">
              {l.ch}
            </text>
          ))}
        </g>
      )}
      {/* the two lines that run across the name; zero width until they run */}
      <rect className="foot__train foot__train--models" x="0" y="30" width="0" height="9" rx="4.5" />
      <rect className="foot__train foot__train--web" x="0" y="50" width="0" height="9" rx="4.5" />
    </svg>
  );
};

export default Wordmark;
