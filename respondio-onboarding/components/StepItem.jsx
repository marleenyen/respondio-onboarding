import { Art } from '../assets/Art.jsx';
import './StepItem.css';

const statusText = { todo: 'To do', locked: 'Locked until the step before is done', checking: 'Checking', done: 'Done' };

/* onCheck makes the box clickable. It gets true to tick and false to untick; `status` decides what the box shows.
   Always place inside a list: <ol><StepItem /></ol> */
export function StepItem({ title, status = 'todo', number, time, current = false, onSelect, onCheck, children }) {
  const numbered = number !== undefined;
  const Row = onSelect || onCheck ? 'button' : 'div';
  const canToggle = status === 'todo' || status === 'done';
  const rowProps = onCheck
    ? { type: 'button', role: 'checkbox', 'aria-checked': status === 'done', 'aria-disabled': !canToggle || undefined, onClick: () => canToggle && onCheck(status === 'todo') }
    : onSelect && { type: 'button', onClick: onSelect, 'aria-current': current || undefined };
  return (
    <li className={['step', numbered ? 'step--numbered' : `step--${status}`, time && 'step--compact', current && 'is-current'].filter(Boolean).join(' ')}>
      <Row className="step__row" {...rowProps}>
        <span className="step__marker" aria-hidden="true">
          {numbered ? number : status === 'done' && <Art name="check" />}
        </span>
        <span className="step__title">{title}</span>
        {time && <span className="step__time">{time}</span>}
      </Row>
      {!numbered && <span className="sr-only" role="status">{statusText[status]}</span>}
      {children && status !== 'locked' && status !== 'done' && <div className="step__body">{children}</div>}
    </li>
  );
}
