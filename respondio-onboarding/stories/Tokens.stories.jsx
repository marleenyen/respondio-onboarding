import source from '../tokens/tokens.css?raw';
import './Tokens.css';

export default { title: 'Tokens', parameters: { controls: { disable: true } } };
const tokens = [...source.matchAll(/^\s+(--[\w-]+):\s*([^;]+);/gm)].map(([, name, value]) => ({ name, value }));
const list = (prefix, sample) => () => (
  <ul className="tokens">
    {tokens.filter(({ name }) => name.startsWith(prefix)).map(({ name, value }) => (
      <li key={name} ref={(element) => element?.style.setProperty('--sample', `var(${name})`)}>
        <span className={`tokens__${sample}`}>{sample === 'text' ? 'Connect Gmail' : ''}</span><code>{name}</code><span>{value}</span>
      </li>
    ))}
  </ul>
);
export const Colour = { render: list('--color-', 'swatch') };
export const FontSize = { name: 'Font size', render: list('--font-size-', 'text') };
export const Spacing = { render: list('--space-', 'bar') };
export const Radius = { render: list('--radius-', 'corner') };
