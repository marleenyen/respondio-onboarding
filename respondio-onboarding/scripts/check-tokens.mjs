// Fails if a component, screen or story uses a fixed colour or size instead of a token.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const files = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
  entry.isDirectory() ? files(join(dir, entry.name)) : /\.(css|jsx)$/.test(entry.name) ? [join(dir, entry.name)] : []);
const tokens = readFileSync('tokens/tokens.css', 'utf8');
const problems = [];
const all = ['components', 'current', 'screens', 'stories'].flatMap(files);

for (const file of all) {
  readFileSync(file, 'utf8').split('\n').forEach((line, index) => {
    const where = `${file}:${index + 1}`;
    if (file.endsWith('.css') && !line.includes('@media') && /#[0-9a-f]{3,8}\b|\brgba?\(|\b\d*\.?\d+(px|rem|em)\b/i.test(line)) problems.push(`${where} fixed value: ${line.trim()}`);
    if (file.endsWith('.jsx') && /style=\{\{|['"]#[0-9a-f]{6}['"]/i.test(line)) problems.push(`${where} inline style: ${line.trim()}`);
    for (const [, name] of line.matchAll(/var\((--[\w-]+)/g)) if (!['--sample', '--card-tint'].includes(name) && !tokens.includes(`${name}:`)) problems.push(`${where} unknown token ${name}`);
  });
}
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log(`OK: ${all.length} files use tokens only`);
