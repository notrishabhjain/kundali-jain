import { readFileSync } from 'node:fs';

const printable = readFileSync('src/components/FullPrintableReport.tsx', 'utf8');
const mainTabs = readFileSync('src/components/Kundali.tsx', 'utf8');

const groups: Array<{ ui: string; pdf: string }> = [
  { ui: 'वर्तमान', pdf: 'वर्तमान' },
  { ui: 'कुण्डली', pdf: 'जन्म-नक्षत्र विश्लेषण' },
  { ui: 'वैदिक से तुलना', pdf: 'वैदिक पद्धति से तुलना' },
  { ui: 'कर्म', pdf: 'कर्म मण्डला' },
  { ui: 'उपाय', pdf: 'दैनिक चर्या एवं जाप' },
  { ui: 'धर्म मार्ग', pdf: 'धर्ममार्ग भाग १' },
  { ui: 'कैलेंडर', pdf: 'पाक्षिक व्रत' },
  { ui: 'तीर्थ यात्रा', pdf: 'तीर्थ यात्रा भाग १' },
  { ui: 'मुहूर्त', pdf: 'मुहूर्त' },
  { ui: 'रिपोर्ट', pdf: 'निष्कर्ष' },
];

const missing = groups.filter((g) => !mainTabs.includes(g.ui) || !printable.includes(g.pdf));
if (missing.length) {
  console.error('PDF parity guard failed. Missing mapped labels:');
  missing.forEach((m) => console.error(`- UI:${m.ui} <-> PDF:${m.pdf}`));
  process.exit(1);
}
// The printed page numbers run 2, 3, 4 … to the last, contents included.
const contents = Object.fromEntries([...printable.matchAll(/\{ title: '([^']+)', page: (\d+) \}/g)].map((m) => [m[1], Number(m[2])]));
const total = Number(printable.match(/const TOTAL = (\d+)/)![1]);
const printed = [...printable.matchAll(/pageNumber=\{(?:(\d+)|pageOf\('([^']+)'\))\}/g)].map((m) => (m[1] ? Number(m[1]) : contents[m[2]]));
if (printed.length !== total || printed.some((n, i) => n !== i + 1)) {
  console.error(`PDF parity guard failed. Page numbers printed: ${printed.join(', ')}; total ${total}`);
  process.exit(1);
}
console.log('PDF parity guard passed. UI tabs and printable sections are mapped.');
