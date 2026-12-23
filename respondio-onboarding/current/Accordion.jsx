import { Art } from '../assets/Art.jsx';
import './Accordion.css';

/* respond.io's current onboarding checklist row. Place inside <ol>. */
export function Accordion({ title, open, onToggle, children }) {
  return (
    <li className={`accordion${open ? ' is-open' : ''}`}>
      <button type="button" className="accordion__row" aria-expanded={open} onClick={onToggle}>
        <Art name="check-circle" />
        <span className="accordion__title">{title}</span>
        <Art name="chevron-down" className="accordion__chevron" />
      </button>
      {open && <div className="accordion__body">{children}</div>}
    </li>
  );
}
