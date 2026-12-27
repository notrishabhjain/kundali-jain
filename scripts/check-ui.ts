// Readability guard: text must stand out from what it sits on.
//
// WCAG 2.1 AA asks for 4.5:1. The app once shipped cream text on saffron, about
// 2:1, and the chart on the first screen could not be read. Two passes:
//   1. every shade from 400 up is readable on a white card;
//   2. wherever one className sets both a background and a text colour, the pair
//      is readable. Colours resolve through @theme in src/index.css.
import { readFileSync, readdirSync } from 'node:fs';

const css = readFileSync('src/index.css', 'utf8');
const color = new Map<string, string>([['white', '#ffffff'], ['black', '#000000']]);
for (const [, name, hex] of css.matchAll(/--color-([a-z]+-\d+):\s*(#[0-9a-f]{6})/gi)) color.set(name, hex);

const lum = (hex: string) =>
  [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    .reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
const ratio = (a: string, b: string) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const errors: string[] = [];
let checks = 0;

function files(): string[] {
  return ['src/App.tsx', ...readdirSync('src/components').filter((f) => f.endsWith('.tsx')).map((f) => `src/components/${f}`)];
}

const all = files().map((f) => readFileSync(f, 'utf8')).join('\n');
for (const [name, hex] of color) {
  if (!(Number(name.split('-')[1]) >= 400)) continue;
  checks++;
  const r = ratio(hex, '#ffffff');
  if (r < 4.5 && new RegExp(`(?<![:-])text-${name}\\b`).test(all)) errors.push(`text-${name} is ${r.toFixed(2)}:1 on white`);
}

for (const f of files()) {
  // Each quoted run of classes is one state of one element.
  for (const [, classes] of readFileSync(f, 'utf8').matchAll(/["'`]([^"'`\n]*\b(?:bg|text)-[^"'`\n]*)["'`]/g)) {
    const pick = (kind: string) => classes.split(/\s+/).map((c) => c.match(new RegExp(`^${kind}-([a-z]+(?:-\\d+)?)$`))?.[1]).find((n) => n && color.has(n));
    const bg = pick('bg');
    const fg = pick('text');
    if (!bg || !fg) continue;
    checks++;
    const r = ratio(color.get(bg)!, color.get(fg)!);
    if (r < 4.5) errors.push(`${f}: text-${fg} on bg-${bg} is ${r.toFixed(2)}:1`);
  }
}

if (errors.length || checks < 100) {
  console.error(`check-ui: ${errors.length} problem(s) in ${checks} checks`);
  errors.forEach((e) => console.error(`- ${e}`));
  process.exit(1);
}
console.log(`check-ui: ok — ${checks} colour pairs at 4.5:1 or better`);
