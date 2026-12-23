import { Art } from '../assets/Art.jsx';
import './CurrentCard.css';

/* respond.io's current cards: tone "channel", "conversation", "incoming" or "outgoing". */
export function CurrentCard({ tone, title, meta, description, logo, badge, tint, footer, selected = false, level = 2, children }) {
  const Heading = `h${level}`;
  return (
    <section className={['current-card', `current-card--${tone}`, tint && `current-card--tint-${tint}`, selected && 'is-selected'].filter(Boolean).join(' ')}>
      {badge && <span className={`current-card__badge current-card__badge--${badge.toLowerCase()}`}>{badge === 'Popular' && <Art name="ribbon" />}{badge}</span>}
      {logo && <Art name={logo} className="current-card__logo" />}
      <div className="current-card__main">
        <header className="current-card__header">
          <Heading className="current-card__title">{title}</Heading>
          {meta && <span className="current-card__meta">{meta}</span>}
        </header>
        {description && <p className="current-card__description">{description}</p>}
        {children && <div className="current-card__body">{children}</div>}
        {footer && <div className="current-card__footer">{footer}</div>}
      </div>
    </section>
  );
}
