import { useEffect, useRef, useState } from 'react';

interface Props {
  name: string;
  /** The live site. Without one (a desktop app) the frame is a window, not a link. */
  href?: string;
  /** Text for the title bar when there is no site to name */
  label?: string;
  video: string;
  poster: string;
}

const canPlayWebm = () =>
  typeof document !== 'undefined' && document.createElement('video').canPlayType('video/webm; codecs="vp9"') !== '';

const reducedQuery = '(prefers-reduced-motion: reduce)';

/**
 * A silent loop recorded on the project's live site, framed as a browser window.
 * It downloads only near the viewport, plays only while on screen, can be paused,
 * and waits for a press when the visitor prefers reduced motion. The frame opens the site;
 * for a desktop app it is a plain window recorded in the app itself.
 */
const ProjectPreview = ({ name, href, label, video, poster }: Props) => {
  const stage = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const onScreen = useRef(false);
  const [supported] = useState(canPlayWebm);
  const [near, setNear] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [reduced, setReduced] = useState(() => window.matchMedia(reducedQuery).matches);
  const host = href ? new URL(href).host : label ?? name;

  useEffect(() => {
    const mq = window.matchMedia(reducedQuery);
    const on = () => setReduced(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  // fetch the clip only once the card is close to the viewport
  useEffect(() => {
    const el = stage.current;
    if (!el || !supported) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: '600px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [supported]);

  // play while at least a third of it is on screen, pause when it leaves
  useEffect(() => {
    const el = stage.current;
    const v = vid.current;
    if (!el || !v || !near) return;
    v.muted = true;
    const io = new IntersectionObserver(
      ([e]) => {
        onScreen.current = e.isIntersecting;
        if (e.isIntersecting) {
          if (!userPaused.current && !reduced) v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [near, reduced]);

  useEffect(() => {
    if (reduced) vid.current?.pause();
  }, [reduced]);

  const toggle = () => {
    const v = vid.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
    } else {
      userPaused.current = true;
      v.pause();
    }
  };

  const media = supported ? (
    <video
      ref={vid}
      className="preview__media"
      src={near ? video : undefined}
      poster={poster}
      width={1120}
      height={700}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      onPlay={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
    />
  ) : (
    <img className="preview__media" src={poster} width={1120} height={700} alt="" loading="lazy" decoding="async" />
  );

  return (
    <figure className="preview">
      <div ref={stage} className="preview__stage">
        {href ? (
          <a
            className="preview__frame"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${name}: open the live site in a new tab`}
          >
            <span className="preview__bar" aria-hidden="true">
              <span className="preview__dots">
                <i />
                <i />
                <i />
              </span>
              <span className="preview__host">{host}</span>
              <span className="preview__open">
                Open
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 11 11 5M6 5h5v5" />
                </svg>
              </span>
            </span>
            {media}
          </a>
        ) : (
          <div className="preview__frame preview__frame--app">
            <span className="preview__bar" aria-hidden="true">
              <span className="preview__dots">
                <i />
                <i />
                <i />
              </span>
              <span className="preview__host">{host}</span>
            </span>
            {media}
          </div>
        )}
        {supported && (
          <button
            type="button"
            className="preview__toggle"
            onClick={toggle}
            aria-label={playing ? `Pause the ${name} preview` : `Play the ${name} preview`}
          >
            {playing ? (
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <rect x="4" y="3" width="2.75" height="10" rx="0.8" />
                <rect x="9.25" y="3" width="2.75" height="10" rx="0.8" />
              </svg>
            ) : (
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M5 3.2v9.6c0 .5.55.8.97.53l7.4-4.8a.63.63 0 0 0 0-1.06l-7.4-4.8A.63.63 0 0 0 5 3.2Z" />
              </svg>
            )}
          </button>
        )}
      </div>
      <figcaption className="preview__cap">{href ? 'Recorded on the live site' : 'Recorded in the desktop app'}</figcaption>
    </figure>
  );
};

export default ProjectPreview;
