import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { lines, person, projects, type LineId, type Project } from '@/data/portfolio';

type Anchor = 'start' | 'middle' | 'end';
interface Place {
  x: number;
  y: number;
  lx: number;
  ly: number;
  anchor: Anchor;
  /** entrance delay, ms: the station lands as its line passes */
  d: number;
}

/** Short proof shown under each station name on the map. */
const mapNote: Record<string, string> = {
  predictpd: '34.61% SMAPE',
  redactor: '85% recall',
  'commerce-llm': 'Urdu + English',
  'multimodal-rag': 'NDCG@5 0.940',
  'urdu-llm': 'Perplexity 496.69',
  reconnect: 'Live',
  den: '6+ apps',
  roznamcha: 'Live',
  triageboard: 'AI triage, live',
};

/** One arm of a line: drawn from its terminus into the interchange. */
interface Arm {
  line: LineId;
  d: string;
  /** draw delay, ms */
  delay: number;
}

interface Geometry {
  viewBox: string;
  /** four arms that converge on "You are here" */
  arms: Arm[];
  /** static, undrawn track (the Web line continuing past the left edge) */
  stubs: Arm[];
  here: { x: number; y: number; r: number; lx: number; ly: number; anchor: Anchor };
  places: Record<string, Place>;
  label: number;
  note: number;
}

const desk: Geometry = {
  viewBox: '0 0 1440 820',
  // every arm starts at a terminus and ends at the interchange (820,520)
  arms: [
    { line: 'models', d: 'M820 822 V520', delay: 0 },
    { line: 'models', d: 'M1380 340 H1000 L820 520', delay: 0 },
    { line: 'web', d: 'M0 640 H700 L820 520', delay: 60 },
    { line: 'web', d: 'M1380 700 H1180 L1000 520 H820', delay: 60 },
  ],
  // the Web line runs in from beyond the left edge of the screen (the svg overflows to the left)
  stubs: [{ line: 'web', d: 'M-1400 640 H0', delay: 0 }],
  here: { x: 820, y: 520, r: 44, lx: 762, ly: 500, anchor: 'end' },
  label: 21,
  note: 17,
  // station delays = arm delay + the moment the ease-out-cubic draw passes the station
  places: {
    'urdu-llm': { x: 820, y: 748, lx: 850, ly: 744, anchor: 'start', d: 110 },
    'multimodal-rag': { x: 820, y: 636, lx: 850, ly: 632, anchor: 'start', d: 260 },
    'commerce-llm': { x: 1060, y: 340, lx: 1060, ly: 284, anchor: 'middle', d: 200 },
    redactor: { x: 1220, y: 340, lx: 1220, ly: 284, anchor: 'middle', d: 110 },
    predictpd: { x: 1380, y: 340, lx: 1412, ly: 284, anchor: 'end', d: 30 },
    roznamcha: { x: 290, y: 640, lx: 290, ly: 692, anchor: 'middle', d: 200 },
    den: { x: 540, y: 640, lx: 540, ly: 692, anchor: 'middle', d: 320 },
    reconnect: { x: 1380, y: 700, lx: 1412, ly: 752, anchor: 'end', d: 90 },
    triageboard: { x: 1180, y: 700, lx: 1180, ly: 752, anchor: 'middle', d: 230 },
  },
};

const phone: Geometry = {
  viewBox: '0 0 390 540',
  arms: [
    { line: 'models', d: 'M60 544 V415 L195 280', delay: 0 },
    { line: 'models', d: 'M195 40 V280', delay: 0 },
    { line: 'web', d: 'M330 544 V415 L195 280', delay: 60 },
    { line: 'web', d: 'M330 40 V145 L195 280', delay: 60 },
  ],
  stubs: [],
  here: { x: 195, y: 280, r: 32, lx: 152, ly: 252, anchor: 'end' },
  label: 15,
  note: 13,
  places: {
    'urdu-llm': { x: 60, y: 482, lx: 76, ly: 478, anchor: 'start', d: 90 },
    // labels on a diagonal sit above the station, on the open side of the line
    'multimodal-rag': { x: 150, y: 325, lx: 136, ly: 300, anchor: 'end', d: 370 },
    'commerce-llm': { x: 195, y: 200, lx: 179, ly: 196, anchor: 'end', d: 290 },
    redactor: { x: 195, y: 120, lx: 179, ly: 116, anchor: 'end', d: 140 },
    predictpd: { x: 195, y: 40, lx: 179, ly: 36, anchor: 'end', d: 30 },
    roznamcha: { x: 330, y: 482, lx: 314, ly: 478, anchor: 'end', d: 150 },
    den: { x: 240, y: 325, lx: 258, ly: 300, anchor: 'start', d: 430 },
    reconnect: { x: 330, y: 40, lx: 314, ly: 36, anchor: 'end', d: 90 },
    triageboard: { x: 330, y: 120, lx: 314, ly: 116, anchor: 'end', d: 200 },
  },
};

const lineColor = (l: LineId) => (l === 'models' ? 'var(--models)' : 'var(--web)');
const lineInk = (l: LineId) => (l === 'models' ? 'var(--models-ink)' : 'var(--web-ink)');

interface MapProps {
  g: Geometry;
  className: string;
  activeId: string | null;
  onEnter?: (p: Project, el: SVGGraphicsElement) => void;
  onLeave?: () => void;
  idPrefix: string;
}

const MetroMap = ({ g, className, activeId, onEnter, onLeave, idPrefix }: MapProps) => (
  <svg
    className={`map ${className}`}
    viewBox={g.viewBox}
    preserveAspectRatio="xMaxYMax meet"
    data-enter=""
    role="group"
    aria-label="Map of projects on two lines, Models and Web, crossing at Muhammad Omer Mustafa"
  >
    <defs>
      <clipPath id={`${idPrefix}-here-clip`}>
        <circle cx={g.here.x} cy={g.here.y} r={g.here.r - 6} />
      </clipPath>
    </defs>
    {g.stubs.map((a) => (
      <path key={a.d} className="map__line map__line--still" d={a.d} stroke={lineColor(a.line)} />
    ))}
    {/* web arms first so the Models line reads on top at the interchange */}
    {[...g.arms]
      .sort((a, b) => (a.line === b.line ? 0 : a.line === 'web' ? -1 : 1))
      .map((a) => (
        <path
          key={a.d}
          className="map__line"
          d={a.d}
          stroke={lineColor(a.line)}
          pathLength={1}
          style={{ ['--d' as string]: `${a.delay}ms` }}
        />
      ))}

    {projects.map((p) => {
      const pl = g.places[p.id];
      if (!pl) return null;
      const r = g === desk ? 13 : 10;
      return (
        <a
          key={p.id}
          href={`#${p.id}`}
          className="map__station"
          data-active={activeId === p.id}
          aria-label={`${p.name}, ${lines[p.line].name}${p.metric ? `: ${p.metric.value} ${p.metric.label}` : ''}`}
          style={{ ['--c' as string]: lineColor(p.line), ['--c-ink' as string]: lineInk(p.line) }}
          onPointerEnter={(e) => onEnter?.(p, e.currentTarget.querySelector('circle.map__dot') as SVGGraphicsElement)}
          onPointerLeave={() => onLeave?.()}
          onFocus={(e) => onEnter?.(p, e.currentTarget.querySelector('circle.map__dot') as SVGGraphicsElement)}
          onBlur={() => onLeave?.()}
        >
          <g className="map__pop" style={{ ['--d' as string]: `${pl.d}ms` }}>
            {/* gestures: a 44px+ touch target on the phone map even at 320px wide (stations sit 80+ apart) */}
            <circle className="map__hit" cx={pl.x} cy={pl.y} r={r * (g === desk ? 2.6 : 2.8)} />
            <circle className="map__ring" cx={pl.x} cy={pl.y} r={r + 9} />
            <circle className="map__dot" cx={pl.x} cy={pl.y} r={r} />
            <text x={pl.lx} y={pl.ly} textAnchor={pl.anchor} className="map__label" style={{ fontSize: g.label }}>
              {p.short}
              <tspan
                x={pl.lx}
                dy={g.note + 6}
                className={`map__note${mapNote[p.id] === 'Live' ? ' map__note--strong' : ''}`}
                style={{ fontSize: g.note }}
              >
                {mapNote[p.id]}
              </tspan>
            </text>
          </g>
        </a>
      );
    })}

    {/* the interchange lands last, as the four arms arrive */}
    <g className="map__pop" style={{ ['--d' as string]: '600ms' }}>
      {/* a "you are here" ping: three slow rings once the map has drawn, then still */}
      <circle className="map__ping" cx={g.here.x} cy={g.here.y} r={g.here.r} aria-hidden="true" />
      <circle className="map__here-ring" cx={g.here.x} cy={g.here.y} r={g.here.r} />
      <image
        href={person.photo}
        x={g.here.x - g.here.r + 6}
        y={g.here.y - g.here.r + 6}
        width={(g.here.r - 6) * 2}
        height={(g.here.r - 6) * 2}
        clipPath={`url(#${idPrefix}-here-clip)`}
        preserveAspectRatio="xMidYMid slice"
      />
      <text x={g.here.lx} y={g.here.ly} textAnchor={g.here.anchor} className="map__here-label" style={{ fontSize: g.label - 2 }}>
        You are here
        <tspan x={g.here.lx} dy={g.note + 6} className="map__note" style={{ fontSize: g.note }}>
          Omer, at the interchange
        </tspan>
      </text>
    </g>
  </svg>
);

interface PanelState {
  p: Project;
  left: number;
  /** y of the top of the station or its label, whichever is higher (map coordinates) */
  above: number;
  /** y of the bottom of the station or its label, whichever is lower */
  below: number;
  /** the station's x inside the panel, for the transform origin */
  ox: number;
  instant: boolean;
}

const PANEL_W = 300;

const HeroMap = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const [panel, setPanel] = useState<PanelState | null>(null);
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<number>();

  const show = useCallback((p: Project, dot: SVGGraphicsElement) => {
    const box = mapRef.current?.getBoundingClientRect();
    if (!box || !dot) return;
    window.clearTimeout(closeTimer.current);
    const r = dot.getBoundingClientRect();
    const label = dot.parentElement?.querySelector('text')?.getBoundingClientRect();
    const cx = r.left + r.width / 2 - box.left;
    // anchors: above whichever is higher (station or label), below whichever is lower
    const above = Math.min(r.top, label ? label.top : r.top) - box.top;
    const below = Math.max(r.bottom, label ? label.bottom : r.bottom) - box.top;
    const left = Math.min(Math.max(cx - PANEL_W / 2, 12), box.width - PANEL_W - 12);
    setPanel((prev) => ({
      p,
      left,
      above,
      below,
      ox: cx - left,
      // emil: once one station panel is open, moving to the next is instant
      instant: Boolean(prev && open),
    }));
    setOpen(true);
  }, [open]);

  const hide = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), 90);
  }, []);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  // open above the station unless that would run under the fixed header; then open below.
  // Measured before paint, so the panel never flashes in the wrong place.
  const panelRef = useRef<HTMLDivElement>(null);
  const [place, setPlace] = useState<'above' | 'below'>('above');
  useLayoutEffect(() => {
    if (!panel || !panelRef.current || !mapRef.current) return;
    const h = panelRef.current.offsetHeight;
    const mapTop = mapRef.current.getBoundingClientRect().top;
    const headerBottom = document.querySelector('.site-header')?.getBoundingClientRect().bottom ?? 0;
    setPlace(mapTop + panel.above - 12 - h < headerBottom + 8 ? 'below' : 'above');
  }, [panel]);

  const activeId = open && panel ? panel.p.id : null;
  const p = panel?.p;

  return (
    <section id="top" className="hero" aria-labelledby="hero-title" data-enter="">
      <div className="wrap hero__text" data-enter-text="">
        <h1 id="hero-title" className="hero__title" style={{ ['--d' as string]: '0ms' }}>
          Two lines, one engineer.
        </h1>
        <p className="hero__intro" style={{ ['--d' as string]: '90ms', ['--rise' as string]: '10px' }}>
          I'm <strong>{person.name}</strong>, a full-stack and AI/ML engineer in Islamabad. I ship React and
          TypeScript products and ML systems that report their numbers. Available now, on-site, hybrid or remote.
        </p>
        <div className="hero__actions" style={{ ['--d' as string]: '160ms', ['--rise' as string]: '6px' }}>
          <a className="btn btn--solid" href={person.resume} target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" />
            </svg>
            Get the resume
          </a>
          <a className="btn btn--line" href={`mailto:${person.email}`}>
            Email me
          </a>
        </div>
      </div>

      <div className="hero__map" ref={mapRef}>
        <MetroMap g={desk} className="map--desk" activeId={activeId} onEnter={show} onLeave={hide} idPrefix="desk" />
        <MetroMap g={phone} className="map--phone" activeId={null} idPrefix="phone" />
        {p && (
          <div
            ref={panelRef}
            className="station-panel"
            data-open={open}
            data-instant={panel?.instant}
            data-place={place}
            aria-hidden="true"
            style={{
              left: panel!.left,
              top: place === 'above' ? panel!.above - 12 : panel!.below + 12,
              translate: place === 'above' ? '0 -100%' : 'none',
              // origin-aware: the panel grows out of the station it belongs to
              ['--origin' as string]: `${panel!.ox}px ${place === 'above' ? '100%' : '0%'}`,
              ['--c' as string]: lineColor(p.line),
              ['--c-ink' as string]: lineInk(p.line),
            }}
          >
            <div className="station-panel__line">
              <span className="roundel" style={{ ['--c' as string]: lineColor(p.line) }} />
              {lines[p.line].name} · {p.dates}
            </div>
            <div className="station-panel__name">{p.name}</div>
            <p className="station-panel__sum">{p.summary}</p>
            {p.metric && (
              <div className="station-panel__metric">
                <b className="num">{p.metric.value}</b>
                <span>{p.metric.label}</span>
              </div>
            )}
          </div>
        )}
      </div>

      <ul className="legend" aria-label="Map key">
        <li>
          <span className="legend__swatch" style={{ ['--c' as string]: 'var(--models)' }} aria-hidden="true" />
          Models line: ML, NLP and LLMs
        </li>
        <li>
          <span className="legend__swatch" style={{ ['--c' as string]: 'var(--web)' }} aria-hidden="true" />
          Web line: full-stack apps
        </li>
      </ul>
    </section>
  );
};

export default HeroMap;
