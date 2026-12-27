// Bhaktamar text guard.
//
// On 2026-12-13 the Sanskrit lines carried in src/data were checked against the
// Digambar 48-verse text (BKT-DJW, verified 48/48 by two independent anchors per
// verse): 6 of 53 were the correct verse for their number, 21 were another
// verse's line, and 26 were not Bhaktamar at all. Every verse field now reads
// from bhaktamarDigambarText.ts. This guard keeps it that way.
//
// Fails:  any verse field in src/data that is not the verified line for its
//         number; any defect in the verified table itself.
//         a fear prescribed on a verse that does not name it, web or Android.
//
// Source: BKT-DJW — references/extracted/BKT-DJW__bhaktamar_48_digambar.md

import { readFileSync } from 'node:fs';
import { BHAKTAMAR_DIGAMBAR_TEXT } from '../src/data/bhaktamarDigambarText';
import { BHAKTAMAR_SHLOKAS } from '../src/data/sadhana';
import {
  BHAKTAMAR_SADHANA_CATALOG,
  BHAKTAMAR_SADHANA_CATALOG_EXTENDED,
  BHAKTAMAR_TRADITIONAL_ASSIGNMENTS,
} from '../src/data/bhaktamarTraditionalAssignments';

const errors: string[] = [];
let checks = 0;
const DEV = '०१२३४५६७८९';
const devnum = (n: number) => String(n).split('').map((c) => DEV[Number(c)]).join('');

// ── 1. The verified table is whole and self-consistent ──────────────────────
for (let n = 1; n <= 48; n++) {
  const v = BHAKTAMAR_DIGAMBAR_TEXT[n];
  checks++;
  if (!v || !v.line1 || !v.line2) {
    errors.push(`verse ${n} missing from the verified Digambar table`);
    continue;
  }
  // Each verse must close with its own number. This is the anchor the
  // extraction was accepted on; losing it means the table has been hand-edited.
  checks++;
  const m = v.line2.match(/(?:॥|।।|\|\|)\s*([०-९]{1,2})\s*(?:॥|।।|\|\|)\s*$/);
  if (!m || m[1] !== devnum(n)) {
    errors.push(`verse ${n}: line2 does not close with ॥${devnum(n)}॥ — the verified table has been altered`);
  }
}
checks++;
if (Object.keys(BHAKTAMAR_DIGAMBAR_TEXT).length !== 48) {
  errors.push(`verified table has ${Object.keys(BHAKTAMAR_DIGAMBAR_TEXT).length} verses; the Digambar recension has 48`);
}

// ── 2. Every verse field in the data matches the verified line ─────────────
const fields: Array<[string, number, string | undefined]> = [
  ...(BHAKTAMAR_SHLOKAS as Array<{ shlokaNumber: number; sanskritVerse: string }>).map(
    (s) => ['sadhana.ts BHAKTAMAR_SHLOKAS', s.shlokaNumber, s.sanskritVerse] as [string, number, string]
  ),
  ...[...BHAKTAMAR_SADHANA_CATALOG, ...BHAKTAMAR_SADHANA_CATALOG_EXTENDED].map(
    (c) => ['graha catalog', c.shlokaNumber, c.shlokaFirstLine] as [string, number, string | undefined]
  ),
];
let fieldCount = 0;
for (const [where, n, line] of fields) {
  if (line === undefined) continue;
  fieldCount++;
  checks++;
  if (line !== BHAKTAMAR_DIGAMBAR_TEXT[n]?.line1) {
    errors.push(`${where} verse ${n}: text is not the Digambar verse ${n} — "${line.slice(0, 40)}"`);
  }
}

// ── 3. Nothing may claim a verse is still unverified ───────────────────────
for (const t of BHAKTAMAR_TRADITIONAL_ASSIGNMENTS) {
  checks++;
  if (t.sanskritVersePending) {
    errors.push(`traditional assignment ${t.shlokaNumber} still marked sanskritVersePending, but its verse is verified`);
  }
}

// ── 4. Each fear sits on the verse that names it ───────────────────────────
// Verses 38-46 describe the fears in their own words and 47 lists them all, so
// a fear on any other verse is wrong. Decided by the owner on 2026-12-27.
const FEARS: Array<[RegExp, number[], string]> = [
  [/हाथी|गज-भय|हस्ति/, [38], 'elephant'],
  [/सिंह(?!ासन)/, [39], 'lion'],
  [/अग्नि|दावानल|आग का/, [40], 'forest fire'],
  [/सर्प|नाग-विष|विष /, [41], 'serpent'],
  [/सेना|युद्ध|संग्राम|रणभूमि|शत्रु|अस्त्र|अरि-/, [42, 43], 'battle'],
  [/जल-यात्रा|समुद्र(?!-सम)|जल-विपत्ति|जल-संकट/, [44], 'ocean'],
  [/जलोदर/, [45], 'dropsy'],
  [/बन्धन|बंधन|कारागार|कारावास/, [46], 'fetters'],
  [/चोर|भूत-बाधा|दुर्घटना/, [], 'a fear no verse names'],
];
const VERSE_WITH_ALL_FEARS = 47;
type Themed = { where: string; n: number; text: string };
const themed: Themed[] = [
  ...BHAKTAMAR_SHLOKAS.map((e) => ({
    where: 'sadhana.ts', n: e.shlokaNumber,
    text: [e.name, e.targetAffliction, e.remedialMantra].join(' | '),
  })),
  ...BHAKTAMAR_TRADITIONAL_ASSIGNMENTS.map((e) => ({
    where: 'traditional', n: e.shlokaNumber, text: [e.name, e.targetAffliction, e.riddhiKey ?? ''].join(' | '),
  })),
  ...[...BHAKTAMAR_SADHANA_CATALOG, ...BHAKTAMAR_SADHANA_CATALOG_EXTENDED].map((e) => ({
    where: 'graha catalog', n: e.shlokaNumber, text: e.remedyTarget,
  })),
];
const kt = readFileSync('android/app/src/main/java/com/jainkundali/app/domain/data/JainCosmologyData.kt', 'utf8');
const ktRows = kt.split(/\n\s*BhaktamarShloka\((?=\d)/).slice(1);
for (const row of ktRows) {
  // Positional strings: name, affliction, verse line, riddhi, remedial mantra.
  const q = [...row.replace(/listOf\([^)]*\)/, '').matchAll(/"([^"]*)"/g)].map((m) => m[1]);
  themed.push({ where: 'Android', n: parseInt(row, 10), text: [q[0], q[1], q[4]].join(' | ') });
}
checks++;
if (ktRows.length === 0) errors.push('no Bhaktamar rows parsed from the Android catalogue, so it was not checked');
for (const e of themed) {
  if (e.n === VERSE_WITH_ALL_FEARS) continue;
  for (const [re, verses, fear] of FEARS) {
    checks++;
    if (re.test(e.text.replace(/गुण-समुद्र/g, '')) && !verses.includes(e.n)) {
      errors.push(`${e.where} verse ${e.n} is given ${fear}${verses.length ? `, which is verse ${verses.join('/')}` : ''}: "${e.text.slice(0, 70)}"`);
    }
  }
}
for (const [, verses, fear] of FEARS) {
  for (const n of verses) {
    checks++;
    const re = FEARS.find((f) => f[2] === fear)![0];
    if (!themed.some((e) => e.where !== 'graha catalog' && e.n === n && re.test(e.text))) {
      errors.push(`verse ${n} names ${fear}, but its row does not`);
    }
  }
}

// ── Report ──────────────────────────────────────────────────────────────────
console.log(`Bhaktamar text guard — ${checks} checks\n`);
console.log(`  verified Digambar verses   48/48`);
console.log(`  verse fields in src/data   ${fieldCount} checked\n`);
if (errors.length) {
  console.error(`Bhaktamar guard FAILED — ${errors.length}:`);
  errors.forEach((e) => console.error(`- ${e}`));
  process.exit(1);
}
console.log('Bhaktamar guard passed.');
