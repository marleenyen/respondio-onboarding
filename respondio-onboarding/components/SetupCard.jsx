import { useId } from 'react';
import { Art } from '../assets/Art.jsx';
import './SetupCard.css';

/* One setup task: its steps, its progress, or a tutorial video with chapters. Not a general card. */
export function SetupCard({ title, meta, description, progress, media, children }) {
  const id = useId();
  const complete = progress && progress.done === progress.total;
  return (
    <section className={`setup-card${media ? ' setup-card--media' : ''}`} aria-labelledby={`${id}-title`}>
      {media && <div className="setup-card__media">{media}</div>}
      <div className="setup-card__main">
        <header className="setup-card__header">
          <h2 className="setup-card__title" id={`${id}-title`}>
            {title}{progress && ` (${progress.done}/${progress.total})`}
          </h2>
          {progress && <span className={`setup-card__count${complete ? ' is-complete' : ''}`} aria-hidden="true"><Art name="tick" /></span>}
          {meta && <span className="setup-card__meta">{meta}</span>}
        </header>
        {description && <p className="setup-card__description">{description}</p>}
        {children && <div className="setup-card__body">{children}</div>}
      </div>
    </section>
  );
}
