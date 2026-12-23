import { useId, useLayoutEffect, useRef } from 'react';
import { Button } from './Button.jsx';
import './Dialog.css';

/* A pop-up over the page. Show it by rendering it, and stop rendering it in onClose. */
export function Dialog({ title, description, onClose, className = '', children }) {
  const id = useId();
  const ref = useRef(null);
  // A layout effect closes it before it leaves the page, so focus goes back to the button that opened it.
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element.open) element.showModal();
    return () => element.close();
  }, []);

  return (
    <dialog ref={ref} className={`dialog ${className}`.trim()} aria-labelledby={`${id}-title`}
      onCancel={(event) => { event.preventDefault(); onClose?.(); }}>
      <header className="dialog__header">
        <h2 className="dialog__title" id={`${id}-title`}>{title}</h2>
        <Button variant="icon" icon="close" label="Close" onClick={onClose} />
      </header>
      {description && <p className="dialog__description">{description}</p>}
      <div className="dialog__body">{children}</div>
    </dialog>
  );
}
