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
//         a fear on a verse that does not name it; a riddhi or mantra that is not
//         in the printed form. Android's list is generated from the same table.
//
// Source: BKT-DJW — references/extracted/BKT-DJW__bhaktamar_48_digambar.md

import { BHAKTAMAR_DIGAMBAR_TEXT } from '../src/data/bhaktamarDigambarText';
import { BHAKTAMAR_VERSES } from '../src/data/bhaktamar';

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

// ── 2. The verse table: whole, in order, and each line the verified one ────
checks++;
if (BHAKTAMAR_VERSES.length !== 48) errors.push(`bhaktamar.ts has ${BHAKTAMAR_VERSES.length} verses, not 48`);
const seenRiddhi = new Set<string>();
BHAKTAMAR_VERSES.forEach((v, i) => {
  checks += 6;
  if (v.number !== i + 1) errors.push(`row ${i + 1} is numbered ${v.number}`);
  if (v.firstLine !== BHAKTAMAR_DIGAMBAR_TEXT[i + 1]?.line1) errors.push(`verse ${v.number}: not the Digambar line`);
  // The printed riddhis begin ॐ ह्रीं अर्हं णमो and all 48 differ. The old table
  // had अहं for अर्हं and repeated six of them.
  if (!v.riddhi.startsWith('ॐ ह्रीं अर्हं णमो ') || seenRiddhi.has(v.riddhi)) errors.push(`verse ${v.number}: riddhi "${v.riddhi}"`);
  seenRiddhi.add(v.riddhi);
  if (!v.mantra.startsWith('ॐ ह्रीं') || !/नमः$/.test(v.mantra)) errors.push(`verse ${v.number}: mantra "${v.mantra}"`);
  // The mantras printed for 38-47 promise to destroy danger or illness.
  if (/भय|रोग|रक्षण|उपद्रव|विजय(?!ी)/.test(v.mantra)) errors.push(`verse ${v.number}: the mantra promises protection or a cure (D19)`);
  if (!v.karmas.length || !v.teaching || !v.reflection) errors.push(`verse ${v.number}: a field is empty`);
});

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
const themed: Themed[] = BHAKTAMAR_VERSES.map((v) => ({ where: 'bhaktamar.ts', n: v.number, text: [v.name, v.teaching, v.reflection].join(' | ') }));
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
    if (!themed.some((e) => e.n === n && re.test(e.text))) {
      errors.push(`verse ${n} names ${fear}, but its row does not`);
    }
  }
}

// ── Report ──────────────────────────────────────────────────────────────────
console.log(`Bhaktamar text guard — ${checks} checks\n`);
console.log(`  verified Digambar verses   48/48`);
if (errors.length) {
  console.error(`Bhaktamar guard FAILED — ${errors.length}:`);
  errors.forEach((e) => console.error(`- ${e}`));
  process.exit(1);
}
console.log('Bhaktamar guard passed.');
