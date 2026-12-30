// English gate. Two passes:
//   1. every Hindi string in src/ has an English entry (closed panels included)
//   2. every screen, rendered in English for several births, shows no Devanagari
//   (and every Hindi string written in the Android app's own screens)
// Sacred text has the entry "~" and is written in Latin letters.
import { readdirSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { extract } from './i18n-extract';
import { EN } from '../src/i18n/en';
import { createTranslator } from '../src/i18n/translate';

const HI = /[\u0900-\u097F]/;
const store = new Map<string, string>([['jain_kundali_lang', 'en']]);
(globalThis as Record<string, unknown>).localStorage = {
  getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v), removeItem: (k: string) => void store.delete(k),
};

const BIRTHS = [
  ['1990-01-01', '06:30', 28.61, 77.21, 'Male'], ['1985-06-15', '14:45', 19.08, 72.88, 'Female'],
  ['2001-11-23', '23:10', 13.08, 80.27, 'Male'], ['1978-03-09', '03:05', 23.18, 75.78, 'Female'],
  ['1996-08-30', '09:50', 26.91, 75.79, 'Male'], ['1969-12-04', '18:20', 22.57, 88.36, 'Female'],
] as const;

async function main() {
  const problems: string[] = [];
  const tr = createTranslator(EN);
  let n = 0;
  for (const { file, text } of extract()) {
    n++;
    if (HI.test(tr.translate(text).replace(/\{\d\}/g, ''))) problems.push(`${file}: no English for "${text.slice(0, 90)}"`);
  }
  // The Android app's own screens use the same dictionary. TranslatorTest covers the
  // text they build from data; this covers what is written in them.
  const app = 'android/app/src/main/java/com/jainkundali/app';
  const kotlin = ['ui', 'update'].flatMap((d) => (readdirSync(join(app, d), { recursive: true }) as string[]).map((f) => join(app, d, f))).filter((f) => f.endsWith('.kt'));
  let k0 = 0;
  for (const file of kotlin) {
    const code = readFileSync(file, 'utf8').replace(/^\s*(\/\/|\*|\/\*).*$/gm, '').replace(/\\u([0-9A-Fa-f]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
    for (const [, raw] of code.matchAll(/"((?:[^"\\$\n]|\\.|\$\{[^}]*\}|\$\w+)*)"/g)) {
      if (!HI.test(raw) || raw === 'हिन्दी') continue; // the switch names Hindi in Hindi
      k0++;
      if (HI.test(tr.translate(raw.replace(/\$\{[^}]*\}|\$\w+/g, '5')))) problems.push(`${basename(file)}: no English for "${raw}"`);
    }
  }
  if (k0 < 50) problems.push(`only ${k0} strings found in the Android screens, so they were not checked`);
  const React = (await import('react')).default;
  const { renderToStaticMarkup } = await import('react-dom/server');
  const { KundaliProvider } = await import('../src/context/KundaliContext');
  const { generateUserProfile } = await import('../src/lib/engineFacade');
  const names = ['Kundali', 'Overview', 'LifeReadings', 'VedicComparison', 'VartamanTab', 'BirthChart', 'KarmaProfile', 'RemedyTab', 'DharmaMarg', 'VratCalendar', 'PrintReport',
    'TirthaYatra', 'MuhurtaCalculator', 'SadhanaDashboard', 'JaapSadhana', 'YantraSadhana', 'ViseshPujas', 'TantraSadhana', 'FullPrintableReport', 'BirthDataForm'];
  const left = new Map<string, string>();
  let screens = 0;
  // Then the full report for one birth under every nakshatra: the Moon moves about one a day.
  const everyStar = Array.from({ length: 27 }, (_, i) => [new Date(Date.UTC(1972, 4, 1 + i)).toISOString().slice(0, 10), '12:00', '23.02', '72.57', 'अन्य']);
  for (const [k, [dob, time, lat, lng, gender]] of [...BIRTHS, ...everyStar].entries()) {
    const profile = generateUserProfile({ fullName: 'Test', dob, time, place: 'City', lat, lng, gender } as never);
    for (const name of k < BIRTHS.length ? names : ['FullPrintableReport', 'TirthaYatra']) {
      const View = (await import(`../src/components/${name}.tsx`)).default;
      // The switch names Hindi in Hindi; a radio button's value is not shown.
      const html = renderToStaticMarkup(React.createElement(KundaliProvider, null, React.createElement(View, { profile, onSubmit() {} })))
        .replace(/<div role="group".*?<\/div>/g, '').replace(/ value="[^"]*"/g, '');
      screens++;
      if (/>\s*~\s*</.test(html)) problems.push(`${name} ${dob}: a bare "~" on screen`);
      for (const m of html.replace(/&quot;/g, '"').replace(/&#x27;/g, "'").matchAll(/(?:^|>|")([^<>"]*[\u0900-\u097F][^<>"]*)/g)) left.set(m[1].trim(), `${name} ${dob}`);
    }
  }
  for (const [text, where] of left) problems.push(`${where}: Devanagari on screen: "${text.slice(0, 160)}"`);
  if (problems.length) {
    console.error(`check-english: ${problems.length} problem(s)\n` + problems.join('\n'));
    process.exit(1);
  }
  console.log(`check-english: ok — ${n} web and ${k0} Android strings, ${screens} screens rendered in English`);
}
main();
