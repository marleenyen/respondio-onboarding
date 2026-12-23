import { Art } from '../assets/Art.jsx';
import './CurrentField.css';

/* respond.io's current search field and message box. */
export function CurrentField({ label, icon, multiline = false, value, onChange, placeholder }) {
  const Input = multiline ? 'textarea' : 'input';
  return (
    <div className={`current-field${multiline ? ' current-field--multiline' : ''}`}>
      {icon && <Art name={icon} />}
      <Input aria-label={label} value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} />
    </div>
  );
}
