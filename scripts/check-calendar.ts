// Parva calendar guard.
//
// Checks the calendar a reader sees against dates printed by two Digambar
// calendars, and every kalyanak tithi against the texts that give it.
// Rows left out of the comparison are listed in the fixture with the reason.
//
// Source: references/golden/digambar-calendars.json (SNG-2026, EOJ-2024),
//         references/golden/kalyanak-sources.json (TLP, HP, MP, EOJ)
import { readFileSync } from 'node:fs';
import { JAIN_ANNUAL_FESTIVALS } from '../src/data/jainFestivals';
import { PANCH_KALYANAKAS, TIRTHANKARAS } from '../src/data/tirthankaras';
import { getObservances, getObservedTithis } from '../src/lib/jainCalendar';

const errors: string[] = [];
let checks = 0;
const fail = (ok: boolean, msg: string) => { checks++; if (!ok) errors.push(msg); };
const load = (f: string) => JSON.parse(readFileSync(`references/golden/${f}`, 'utf8'));

const MONTH: Record<string, string> = {
  Chaitra: 'चैत्र', Vaishakha: 'वैशाख', Jyeshtha: 'ज्येष्ठ', Ashadha: 'आषाढ़', Shravana: 'श्रावण', Bhadrapada: 'भाद्रपद',
  Ashvina: 'आश्विन', Kartika: 'कार्तिक', Margashirsha: 'मार्गशीर्ष', Pausha: 'पौष', Magha: 'माघ', Phalguna: 'फाल्गुन',
};

// ── 1. Observed tithi, against each printed day ─────────────────────────────
const cal = load('digambar-calendars.json') as {
  days: { date: string; source: string; num: number; paksha?: 'S' | 'K'; masa?: string }[];
  festivals: { source: string; key: string; start: string; end: string }[];
  excluded: { date: string; source: string; reason: string }[];
};
const perSource: Record<string, number> = {};
for (const d of cal.days) {
  const got = getObservedTithis(d.date);
  const hit = got.some((t) => t.num === d.num
    && (!d.paksha || t.paksha === (d.paksha === 'S' ? 'शुक्ल' : 'कृष्ण'))
    && (!d.masa || t.masa === MONTH[d.masa]));
  fail(hit, `${d.date} ${d.source}: printed ${d.masa ?? ''} ${d.paksha ?? ''}${d.num}, calendar gives ${got.map((t) => `${t.masa} ${t.paksha} ${t.num}`).join(' + ')}`);
  perSource[d.source] = (perSource[d.source] ?? 0) + 1;
}
fail(cal.days.length >= 130, `only ${cal.days.length} printed days in the fixture`);

// ── 2. Parva spans ──────────────────────────────────────────────────────────
const spans = getObservances('2024-01-01', 1200).filter((o) => o.festival);
for (const f of cal.festivals) {
  const hit = spans.some((o) => o.festival!.key === f.key && o.date === f.start && o.endDate === f.end);
  const near = spans.filter((o) => o.festival!.key === f.key && Math.abs(Date.parse(o.date) - Date.parse(f.start)) < 10 * 864e5);
  fail(hit, `${f.key} ${f.source}: printed ${f.start}..${f.end}, calendar gives ${near.map((o) => `${o.date}..${o.endDate}`).join(', ') || 'nothing near'}`);
}

// ── 3. Kalyanaks have a source, and birth tithi agrees with janma ───────────
const src = load('kalyanak-sources.json').tithis as Record<string, Record<string, string[]>>;
for (const p of PANCH_KALYANAKAS) {
  for (const k of ['garbha', 'janma', 'tap', 'jnan', 'moksha'] as const) {
    const v = p[k].replace(/ \(.*/, '');
    fail(Object.values(src[`${p.id}-${k}`] ?? {}).some((l) => l.includes(v)), `${p.name} ${k}: ${v} is in no source`);
  }
  const [m, t] = p.janma.split(' ');
  const want = `${m} ${t[0] === 'S' ? 'Shukla' : 'Krishna'} ${t.slice(1)}`;
  const jina = TIRTHANKARAS.find((x) => x.id === p.id);
  fail(jina?.birth_tithi === want, `${p.name}: birth_tithi "${jina?.birth_tithi}" but janma kalyanak ${want}`);
}

// ── 4. No Svetambara observance, and no parva without a source ──────────────
const NOT_DIGAMBAR = /संवत्सरी|ज्ञान पंचमी|मौन एकादशी|नवपद ओली|मौन अग्यारस/;
for (const f of JAIN_ANNUAL_FESTIVALS) {
  fail(!!f.source, `${f.key} has no source`);
  fail(/१०८ बार|१ बार/.test(f.sadhana), `${f.key}: sadhana has no count`);
}
fail(new Set(JAIN_ANNUAL_FESTIVALS.map((f) => f.key)).size === JAIN_ANNUAL_FESTIVALS.length, 'duplicate parva key');
const A = 'android/app/src/main/java/com/jainkundali/app/domain/';
for (const file of ['src/data/sadhana.ts', 'src/data/jainFestivals.ts', 'src/data/practice.ts', 'src/data/bhaktamar.ts', 'src/lib/muhurtaEngine.ts', 'src/components/VratCalendar.tsx',
  'src/components/ViseshPujas.tsx', 'src/components/YantraSadhana.tsx', 'src/components/SadhanaDashboard.tsx', 'src/components/TirthaYatra.tsx',
  `${A}data/SourcedSadhana.kt`, `${A}data/MantraData.kt`, `${A}data/SourcedCalendar.kt`, `${A}engine/CalendarEngine.kt`]) {
  readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    if (/^\s*(\/\/|\*)/.test(line)) return;
    fail(!NOT_DIGAMBAR.test(line), `${file}:${i + 1} names a Svetambara observance: ${line.trim().slice(0, 80)}`);
    fail(!/एकादशी.{0,12}(उपवास|व्रत)/.test(line), `${file}:${i + 1} gives ekadashi as a fortnightly fast; the parvas are ashtami and chaturdashi (RK §106)`);
  });
}

console.log(`Parva calendar guard — ${checks} checks`);
console.log(`  printed days matched against: ${Object.entries(perSource).map(([s, n]) => `${s} ${n}`).join(', ')}; ${cal.festivals.length} parva spans; ${cal.excluded.length} printed rows excluded as source errors`);
if (errors.length) {
  console.error(`\nFAILED — ${errors.length}:`);
  errors.slice(0, 40).forEach((e) => console.error(`- ${e}`));
  process.exit(1);
}
console.log('Parva calendar guard passed.');
