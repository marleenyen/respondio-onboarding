import { useEffect, useState } from 'react';
import { Art } from '../assets/Art.jsx';
import './Button.css';

export function Button({
  children, variant = 'primary', size = 'sm', icon, iconAfter, label,
  loading = false, disabled = false, block = false, strong = false, type = 'button', href, newTab = false, copyText, onClick, ...rest
}) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return undefined;
    const timer = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(timer);
  }, [copied]);

  const className = ['button', `button--${variant}`, `button--${size}`, block && 'button--block', strong && 'button--strong', loading && 'is-loading'].filter(Boolean).join(' ');
  const content = (
    <>
      {loading && <span className="button__spinner" aria-hidden="true" />}
      {icon && <Art name={icon} />}
      {children && <span className="button__text">{children}</span>}
      {iconAfter && <Art name={iconAfter} />}
      {copyText && <span className="button__copied" role="status">{copied ? 'Copied' : ''}</span>}
    </>
  );

  if (href) {
    return (
      <a className={className} href={href} aria-label={label} onClick={onClick}
        {...(newTab && { target: '_blank', rel: 'noreferrer' })} {...rest}>
        {content}
        {newTab && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    );
  }

  const handleClick = async (event) => {
    if (loading) { event.preventDefault(); return; }
    if (copyText) {
      try { await navigator.clipboard.writeText(copyText); setCopied(true); } catch { setCopied(false); }
    }
    onClick?.(event);
  };
  return (
    <button type={type} className={className} disabled={disabled} aria-disabled={loading || undefined}
      aria-busy={loading || undefined} aria-label={label} onClick={handleClick} {...rest}>
      {content}
    </button>
  );
}
