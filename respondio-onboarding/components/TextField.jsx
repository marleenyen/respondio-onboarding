import { useId, useState } from 'react';
import { Art } from '../assets/Art.jsx';
import { Button } from './Button.jsx';
import './TextField.css';

export function TextField({
  label, hideLabel = false, value, onChange, type = 'text', masked = false, placeholder,
  info, error, rules, aside, copyable = false, readOnly = false, disabled = false, ...rest
}) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const secret = type === 'password';
  const describedBy = [error && `${id}-error`, rules && `${id}-rules`].filter(Boolean).join(' ') || undefined;

  return (
    <div className="field">
      <div className={hideLabel ? 'sr-only' : 'field__label'}>
        <label htmlFor={id}>{label}</label>
        {info && (
          <span className="field__info" onMouseEnter={() => setInfoOpen(true)} onMouseLeave={() => setInfoOpen(false)}
            onKeyDown={(event) => event.key === 'Escape' && setInfoOpen(false)}>
            <button type="button" aria-label={`What is ${label}?`} aria-describedby={infoOpen ? `${id}-info` : undefined}
              onFocus={() => setInfoOpen(true)} onBlur={() => setInfoOpen(false)} onClick={() => setInfoOpen(true)}>
              <Art name="info" />
            </button>
            {infoOpen && <span className="field__tooltip" role="tooltip" id={`${id}-info`}>{info}</span>}
          </span>
        )}
      </div>
      <div className={['field__box', error && 'has-error', readOnly && 'is-readonly', disabled && 'is-disabled'].filter(Boolean).join(' ')}>
        <input id={id} type={masked || (secret && !visible) ? 'password' : 'text'} value={value} placeholder={placeholder}
          readOnly={readOnly} disabled={disabled} aria-invalid={error ? true : undefined} aria-describedby={describedBy}
          autoComplete="off" spellCheck={false} onChange={(event) => onChange?.(event.target.value)} {...rest} />
        {secret && (
          <Button variant="icon" icon={visible ? 'eye' : 'eye-off'} label={visible ? `Hide ${label}` : `Show ${label}`}
            disabled={disabled} onClick={() => setVisible(!visible)} />
        )}
        {copyable && <Button variant="icon" icon="copy" label={`Copy ${label}`} copyText={value} />}
      </div>
      {rules && (
        <ul className="field__rules" id={`${id}-rules`}>
          {rules.map((rule) => (
            <li key={rule.label} className={rule.met ? 'is-met' : undefined}>
              <span className="field__rule-mark" aria-hidden="true"><Art name="check" /></span>
              {rule.label}<span className="sr-only">{rule.met ? ', done' : ', not yet'}</span>
            </li>
          ))}
        </ul>
      )}
      {(error || aside) && (
        <div className="field__below">
          <p className="field__error" id={`${id}-error`} role="alert">{error}</p>
          {aside && <p className="field__aside">{aside}</p>}
        </div>
      )}
    </div>
  );
}
