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
// Reports: the remedial-assignment misalignment on the eight-fear verses, which
//          is an open decision for the project owner, not a text error.
//
// Source: BKT-DJW — references/extracted/BKT-DJW__bhaktamar_48_digambar.md

import { BHAKTAMAR_DIGAMBAR_TEXT } from '../src/data/bhaktamarDigambarText';
import { BHAKTAMAR_SHLOKAS } from '../src/data/sadhana';
import {
  BHAKTAMAR_SADHANA_CATALOG,
  BHAKTAMAR_SADHANA_CATALOG_EXTENDED,
  BHAKTAMAR_TRADITIONAL_ASSIGNMENTS,
} from '../src/data/bhaktamarTraditionalAssignments';

const errors: string[] = [];
const notices: string[] = [];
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

// ── 4. Open decision: remedial assignments vs the eight-fear verses ────────
// In the Digambar text, verses 38-46 DESCRIBE the eight fears in their own
// words, so which fear each addresses is not a matter of lineage. The engine's
// remedial catalogue places those fears on other verses. Reported, not failed:
// re-aligning changes which shloka the reading prescribes, which is the
// project owner's decision.
const FEARS: Array<[RegExp, number[], string]> = [
  [/हाथी|गज|हस्ति/, [38], 'elephant'],
  [/सिंह/, [39], 'lion'],
  [/अग्नि|दावानल/, [40], 'forest-fire'],
  [/सर्प|नाग-विष/, [41], 'serpent'],
  [/सेना|युद्ध|संग्राम/, [42, 43], 'battle'],
  [/जल-यात्रा|समुद्र|जल-विपत्ति/, [44], 'ocean'],
  [/बन्धन|बंधन|कारागार/, [46], 'fetters'],
];
const named = [
  ...(BHAKTAMAR_SHLOKAS as Array<{ shlokaNumber: number; name: string }>),
  ...BHAKTAMAR_TRADITIONAL_ASSIGNMENTS,
];
const misaligned: string[] = [];
for (const e of named) {
  for (const [re, verses, fear] of FEARS) {
    if (re.test(e.name) && !verses.includes(e.shlokaNumber)) {
      misaligned.push(`${e.shlokaNumber} "${e.name}" (${fear} is verse ${verses.join('/')})`);
    }
  }
}
checks++;
if (misaligned.length) {
  notices.push(
    `remedial assignments place ${misaligned.length} of the eight fears on verses whose text is about something else: ` +
      misaligned.join('; ') +
      `. The verse text is now correct; which verse is PRESCRIBED for which affliction is an open decision`
  );
}

// ── Report ──────────────────────────────────────────────────────────────────
console.log(`Bhaktamar text guard — ${checks} checks\n`);
console.log(`  verified Digambar verses   48/48`);
console.log(`  verse fields in src/data   ${fieldCount} checked\n`);
notices.forEach((n) => console.log(`  ! ${n}\n`));
if (errors.length) {
  console.error(`Bhaktamar guard FAILED — ${errors.length}:`);
  errors.forEach((e) => console.error(`- ${e}`));
  process.exit(1);
}
console.log('Bhaktamar guard passed.');
