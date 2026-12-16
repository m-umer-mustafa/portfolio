import { useEffect, useRef, useState } from 'react';
import { person } from '@/data/portfolio';
import Wordmark from './Wordmark';

const CopyIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
    <rect x="5" y="5" width="8.5" height="8.5" rx="2" />
    <path d="M10.5 3.2V3a1.5 1.5 0 0 0-1.5-1.5H3.5A1.5 1.5 0 0 0 2 3v5.5A1.5 1.5 0 0 0 3.5 10h.3" />
  </svg>
);
const CheckIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m3 8.5 3.2 3L13 4.5" />
  </svg>
);

const SiteFooter = () => {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${person.email}`;
    }
  };

  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="foot" aria-labelledby="contact-title">
      <div className="foot__panel">
        <div className="foot__lines" aria-hidden="true">
          <span style={{ ['--c' as string]: 'var(--models)' }} />
          <span style={{ ['--c' as string]: 'var(--web)' }} />
        </div>

        <div className="wrap">
          <div className="foot__grid">
            <div className="foot__main">
              <h2 id="contact-title" className="foot__label">
                End of the line. Start a conversation about your role or project.
              </h2>
              <div className="foot__big">
                <div className="foot__email-row">
                  <a className="foot__big-link link" href={`mailto:${person.email}`}>
                    {person.email}

                  </a>
                  <button type="button" className="copy-btn" onClick={copy}>
                    <span className="swap">
                      <span data-on={String(!copied)}>
                        <CopyIcon />
                      </span>
                      <span data-on={String(copied)}>
                        <CheckIcon />
                      </span>
                    </span>
                    <span aria-live="polite">{copied ? 'Copied' : 'Copy email'}</span>
                  </button>
                </div>
                <a className="foot__big-link link" href={person.whatsapp} target="_blank" rel="noopener noreferrer">
                  WhatsApp me
                </a>
              </div>
            </div>

            <div>
              <h3 className="foot__label">Elsewhere</h3>
              <ul className="foot__list">
                <li>
                  <a className="link" href={person.github} target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                </li>
                <li>
                  <a className="link" href={person.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a className="link" href={person.resume} target="_blank" rel="noopener">
                    Resume (PDF)
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="foot__label">Call or visit</h3>
              <ul className="foot__list">
                <li>
                  <a className="link num" href={person.phoneHref}>
                    {person.phoneDisplay}
                  </a>
                </li>
                <li>
                  <p>Islamabad, Pakistan</p>
                </li>
                <li>
                  <p>Available now, on-site, hybrid or remote</p>
                </li>
              </ul>
            </div>
          </div>

          <div className="foot__base">
            <span>
              © {year} {person.name}. Built with React and TypeScript.
            </span>
            <a href="#top">
              Back to the top
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M8 13V3M4 7l4-4 4 4" />
              </svg>
            </a>
          </div>
        </div>

        <Wordmark />
      </div>
    </footer>
  );
};

export default SiteFooter;
