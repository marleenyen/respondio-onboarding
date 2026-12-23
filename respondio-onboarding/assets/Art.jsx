import art from './art.json';

/* Icons, logos and pictures taken directly from the design SVGs. */
const line = (path) => ({ viewBox: '0 0 18 18', body: `<g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${path}</g>` });
const own = {
  ribbon: line('<circle cx="9" cy="7" r="5.200"/><path d="m9 4.600.8 1.600 1.700.2-1.200 1.200.3 1.700L9 8.500l-1.600.8.3-1.700L6.500 6.400l1.700-.2zM5 10.500 2.500 14l2.300.2 1 2.100L8 12.200M13 10.500l2.500 3.500-2.300.2-1 2.100L10 12.200"/>'),
  tags: line('<path d="M4.500 2h6a2.500 2.500 0 0 1 2.500 2.200l.4 6.300a2.500 2.500 0 0 1-2.400 2.700l-5.500.3A2.500 2.500 0 0 1 2.900 11L2.200 4.700A2.500 2.500 0 0 1 4.500 2Z"/><circle cx="5.700" cy="5.400" r=".9"/><path d="M13.500 4.200c1.300.3 2.100 1.300 2.200 2.500l.5 5.300c.1 2-.9 3.300-2.800 3.500l-4.600.6c-1.500.1-2.500-.4-3.200-1.500"/>'),
  arrow: line('<path d="M16 9H2.500M8.500 3 2.500 9l6 6"/>'),
  'res-play': line('<circle cx="9" cy="9" r="7.5"/><path d="M7.500 6.200v5.600L12 9z"/>'),
  'res-chat': line('<path d="M4 2.500h10A2.500 2.500 0 0 1 16.500 5v5a2.500 2.500 0 0 1-2.500 2.500H9L6 15.500v-3H4A2.500 2.500 0 0 1 1.500 10V5A2.500 2.500 0 0 1 4 2.500Z"/>'),
  'res-demo': line('<rect x="1.500" y="2.500" width="15" height="10" rx="2"/><path d="M6 16h6M9 12.500V16"/>'),
  'res-help': line('<circle cx="9" cy="9" r="7.500"/><path d="M7 7.200c.2-1.200 1-1.700 2-1.700 1.200 0 2 .7 2 1.700 0 1.400-2 1.500-2 3M9 12.700v.1"/>'),
  'res-guide': line('<rect x="2.500" y="1.500" width="13" height="15" rx="2"/><path d="M5.500 5.500h7M5.500 9h7M5.500 12.500h4"/>'),
  eye: { viewBox: '0 0 18 17', body: '<path d="M1.2 8.5C2.9 5.2 5.7 3.4 9 3.4s6.1 1.8 7.8 5.1c-1.7 3.3-4.5 5.1-7.8 5.1S2.9 11.8 1.2 8.5Z" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="9" cy="8.5" r="2.4" fill="currentColor"/>' },
};
export const artNames = [...Object.keys(art), ...Object.keys(own)];

export function Art({ name, label, className }) {
  const { viewBox, body } = art[name] ?? own[name];
  const [, , width, height] = viewBox.split(' ');
  return (
    <svg className={className} viewBox={viewBox} width={width} height={height} fill="none"
      role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}
      dangerouslySetInnerHTML={{ __html: body }} />
  );
}
