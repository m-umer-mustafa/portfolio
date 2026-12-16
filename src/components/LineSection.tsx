import { lines, projects, type LineId } from '@/data/portfolio';
import ProjectPreview from '@/components/ProjectPreview';

const ArrowUpRight = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 11 11 5M6 5h5v5" />
  </svg>
);

const copy: Record<LineId, { lede: string }> = {
  models: {
    lede: 'Seven stops in machine learning, NLP and LLM work. Two of them are live right now.',
  },
  web: {
    lede: 'Full-stack apps in React, TypeScript, Node.js, MongoDB and Supabase. Five of them are live right now.',
  },
};

const LineSection = ({ line }: { line: LineId }) => {
  const color = line === 'models' ? 'var(--models)' : 'var(--web)';
  const ink = line === 'models' ? 'var(--models-ink)' : 'var(--web-ink)';
  const stops = projects.filter((p) => p.line === line);

  return (
    <section
      id={line}
      className="section"
      aria-labelledby={`${line}-title`}
      style={{ ['--c' as string]: color, ['--c-ink' as string]: ink }}
    >
      <div className="wrap">
        <div className="section__head">
          <h2 id={`${line}-title`} className="section__title">
            <span className="roundel" aria-hidden="true" />
            {lines[line].name}
          </h2>
          <p className="section__lede">{copy[line].lede}</p>
        </div>

        <ol className="stops">
          {stops.map((p) => (
            <li key={p.id} id={p.id} className="stop">
              <span className="stop__dot" aria-hidden="true" />
              <div className="stop__meta">
                <b>{p.dates}</b>
                <span>{p.kind}</span>
              </div>
              <div className="stop__body">
                <h3 className="stop__name">{p.name}</h3>
                <p className="stop__sum">{p.summary}</p>
                <div className="stop__details">
                  {p.details.map((d) => (
                    <p key={d}>{d}</p>
                  ))}
                </div>
                <ul className="stop__stack" aria-label="Built with">
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                {(p.links.code || p.links.live) && (
                  <div className="stop__links">
                    {p.links.live && (
                      <a className="arrow-link" href={p.links.live} target="_blank" rel="noopener noreferrer">
                        <span className="link link--rest">Open the live site</span>
                        <ArrowUpRight />
                      </a>
                    )}
                    {p.links.code && (
                      <a className="arrow-link" href={p.links.code} target="_blank" rel="noopener noreferrer">
                        <span className="link link--rest">Read the code</span>
                        <ArrowUpRight />
                      </a>
                    )}
                  </div>
                )}
                {p.preview && (
                  <ProjectPreview
                    name={p.name}
                    href={p.links.live}
                    label={p.preview.label}
                    video={p.preview.video}
                    poster={p.preview.poster}
                  />
                )}
              </div>
              {p.metric && (
                <div className="stop__metric">
                  <span className="stop__value num">{p.metric.value}</span>
                  <span className="stop__label">{p.metric.label}</span>
                  {p.extraMetrics && (
                    <div className="stop__extra">
                      {p.extraMetrics.map((m) => (
                        <span key={m.label}>
                          <b className="num">{m.value}</b> {m.label}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default LineSection;
