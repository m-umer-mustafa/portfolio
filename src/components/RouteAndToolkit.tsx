import { interests, person, route, toolkit } from '@/data/portfolio';

export const Route = () => (
  <section id="route" className="section" aria-labelledby="route-title">
    <div className="wrap">
      <div className="section__head">
        <h2 id="route-title" className="section__title">
          Route so far
        </h2>
        <p className="section__lede">
          From pre-engineering in Gujranwala to a computer science degree at FAST NUCES Islamabad, with a remote
          internship on the way.
        </p>
      </div>
      <div className="route">
        <span className="route__track" aria-hidden="true" />
        <span className="route__fill" aria-hidden="true" />
        <ol className="route__list">
        {route.map((r) => (
          <li key={r.title} className={`route__stop${r.when === 'Now' ? ' route__stop--now' : ''}`}>
            <span className="route__dot" aria-hidden="true" />
            <span className="route__when">{r.when}</span>
            <h3 className="route__title">{r.title}</h3>
            <p className="route__place">{r.place}</p>
          </li>
        ))}
        </ol>
      </div>
    </div>
  </section>
);

const keyColor = (line: string) =>
  line === 'models' ? 'var(--models)' : line === 'web' ? 'var(--web)' : undefined;

export const Toolkit = () => (
  <section id="toolkit" className="section" aria-labelledby="toolkit-title">
    <div className="wrap">
      <div className="section__head">
        <h2 id="toolkit-title" className="section__title">
          Toolkit
        </h2>
        <p className="section__lede">
          Read it like a map key: green groups serve the Models line, red the Web line, and split keys serve both.
        </p>
      </div>
      <div className="kit">
        {toolkit.map((g) => (
          <div key={g.group} className="kit__group">
            <h3 className="kit__name">
              <span
                className={`kit__key${g.line === 'both' ? ' kit__key--both' : ''}`}
                style={{ ['--c' as string]: keyColor(g.line) }}
                aria-hidden="true"
              />
              {g.group}
            </h3>
            <ul className="kit__items">
              {g.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="interests">
        <h3>Where I want to go next</h3>
        <ul>
          {interests.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      </div>
      {/* the closing action before the footer */}
      <div className="toolkit__cta">
        <a className="btn btn--solid" href={person.resume} target="_blank" rel="noopener">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" />
          </svg>
          Get the resume
        </a>
      </div>
    </div>
  </section>
);
