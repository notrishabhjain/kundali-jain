// Tirthankara birth-nakshatra guard.
//
// The nakshatra -> Tirthankara mapping sits underneath every reading the app
// produces: it drives tirthankarAffinity, birth sanctity, the derived nature
// grade, and through those the devotional prescription.
//
// ─── Pinned to Tiloyapannatti since 2026-12-13 ──────────────────────────────
// Until then this guard pinned 19-20 entries to a "published record" assembled
// from web sources, and carried four entries as open conflicts that needed
// Tiloyapannatti ch. 4 — whose copies in this project are image-only scans.
//
// JainKosh's तीर्थंकर परिचय सारणी transcribes TLP 4/526-549 (janma), 4/644-667
// (diksha) and 4/679-701 (kevala), with the readings of Padmapurana,
// Harivamshapurana and Mahapurana alongside. Extracted to
//   references/extracted/TLP-1__tirthankara_kalyanaka_nakshatras.md
// All 24 entries are now pinned to TLP. It overturned four engine values and
// settled every open conflict:
//
//   #3  Sambhava   Mrigashirsha -> Jyeshtha   (Mrigashira = Mahapurana variant)
//   #12 Vasupujya  Shatabhisha  -> Vishakha   (Shatabhisha = Padma/Harivamsha)
//   #18 Ara        Revati       -> Rohini     (Revati is his diksha/kevala star)
//   #19 Malli      Purva Ashadha -> Ashvini   (all four texts agree on Ashvini)
//   #13 Vimala     Purva Bhadrapada confirmed (Uttara = Padma/Harivamsha)
//   #11, #23       confirmed, no variant in any of the four texts
//
// #19 overturns a conclusion this guard itself recorded on 2026-09-14 from the
// repo's authoring files. Those files were wrong; the primary text is not
// ambiguous here.
//
// TLP is a transcription via JainKosh, not an OCR of the printed text. The
// pins should be re-checked if a printed edition is ever OCR'd.

import { TIRTHANKARAS } from '../src/data/tirthankaras';
import { NAKSHATRAS } from '../src/data/nakshatras';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// Tiloyapannatti's janma nakshatra for each Tirthankara (its सामान्य reading in
// every row). Source: TLP-1 4/526-549 via references/extracted/TLP-1__tirthankara_kalyanaka_nakshatras.md
const CONFIRMED: Record<number, string> = {
  1: 'Uttara Ashadha',
  2: 'Rohini',
  3: 'Jyeshtha',
  4: 'Punarvasu',
  5: 'Magha',
  6: 'Chitra',
  7: 'Vishakha',
  8: 'Anuradha',
  9: 'Mula',
  10: 'Purva Ashadha',
  11: 'Shravana',
  12: 'Vishakha',
  13: 'Purva Bhadrapada',
  14: 'Revati',
  15: 'Pushya',
  16: 'Bharani',
  17: 'Krittika',
  18: 'Rohini',
  19: 'Ashvini',
  20: 'Shravana',
  21: 'Ashvini',
  22: 'Chitra',
  23: 'Vishakha',
  24: 'Uttara Phalguni',
};

/** Engine value disagrees with the primary text. Empty since TLP was extracted. */
const CONFLICTS: Record<number, { engine: string; published: string; note: string }> = {};

/** Primary text itself unclear. Empty: TLP gives one reading for every row. */
const CONTESTED: Record<number, string> = {};

/**
 * Other Digambar texts' readings where they differ from Tiloyapannatti. Not
 * engine errors — the engine follows TLP — but recorded so the variants stay
 * visible to anyone who meets them in a puja book or a pandit's reckoning.
 */
const VARIANTS: Record<number, string> = {
  3: 'Padmapurana: Purva Ashadha; Mahapurana: Mrigashira',
  5: 'Mahapurana: Chitra',
  12: 'Padmapurana, Harivamshapurana: Shatabhisha',
  13: 'Padmapurana, Harivamshapurana: Uttara Bhadrapada',
  18: 'Mahapurana: Pushya',
  21: 'Mahapurana: Svati',
};

const errors: string[] = [];
const notices: string[] = [];
let checks = 0;

const byId = new Map(TIRTHANKARAS.map((t) => [t.id, t]));
const validNakshatras = new Set(NAKSHATRAS.map((n) => n.name));

// ── Structural integrity ────────────────────────────────────────────────────
checks++;
if (TIRTHANKARAS.length !== 24) {
  errors.push(`expected 24 Tirthankaras, found ${TIRTHANKARAS.length}`);
}

for (let id = 1; id <= 24; id++) {
  const t = byId.get(id);
  checks++;
  if (!t) {
    errors.push(`Tirthankara #${id} missing from the table`);
    continue;
  }
  checks++;
  if (!t.birth_nakshatra?.trim()) {
    errors.push(`#${id} ${t.name}: birth_nakshatra empty`);
    continue;
  }
  // Every birth nakshatra must be one of the 27 the engine actually knows,
  // otherwise tirthankarAffinity silently fails to resolve.
  checks++;
  if (!validNakshatras.has(t.birth_nakshatra)) {
    errors.push(
      `#${id} ${t.name}: birth_nakshatra "${t.birth_nakshatra}" is not one of the 27 in nakshatras.ts — affinity lookup cannot resolve`
    );
  }
  checks++;
  if (!t.birth_tithi?.trim()) {
    errors.push(`#${id} ${t.name}: birth_tithi empty`);
  }
}

// ── Confirmed entries are pinned ────────────────────────────────────────────
for (const [idStr, expected] of Object.entries(CONFIRMED)) {
  const id = Number(idStr);
  const t = byId.get(id);
  checks++;
  if (t && t.birth_nakshatra !== expected) {
    errors.push(
      `#${id} ${t.name}: birth_nakshatra changed to "${t.birth_nakshatra}"; Tiloyapannatti 4/526-549 gives "${expected}" (see references/extracted/TLP-1__tirthankara_kalyanaka_nakshatras.md)`
    );
  }
}

// ── Unresolved questions stay visible ───────────────────────────────────────
for (const [idStr, c] of Object.entries(CONFLICTS)) {
  const id = Number(idStr);
  const t = byId.get(id);
  if (!t) continue;
  if (t.birth_nakshatra === c.engine) {
    notices.push(
      `#${id} ${t.name}: engine says "${c.engine}", published record says "${c.published}" — ${c.note}`
    );
  } else if (t.birth_nakshatra === c.published) {
    notices.push(
      `#${id} ${t.name}: now set to the published value "${c.published}" — confirm against TLP-1/TLP-3 ch.4 and move this entry to CONFIRMED`
    );
  } else {
    errors.push(
      `#${id} ${t.name}: birth_nakshatra is "${t.birth_nakshatra}", which matches neither the recorded engine value nor the published one — re-verify before changing further`
    );
  }
}

for (const [idStr, why] of Object.entries(CONTESTED)) {
  const t = byId.get(Number(idStr));
  if (t) notices.push(`#${idStr} ${t.name} (engine: ${t.birth_nakshatra}) — ${why}`);
}

// ── Cross-dataset consistency ───────────────────────────────────────────────
// getTirthankarAffinity reads nakshatras.ts `tirthankaras_born`, NOT the
// birth_nakshatra field in tirthankaras.ts. The two are therefore separate
// datasets that can silently disagree — and did: Kunthunatha (17) was listed
// under BOTH Ashvini and Krittika, so Ashvini births were shown Kunthunatha as
// their affinity when the confirmed occupant of Ashvini is Naminatha (21).
{
  const nakshatraOf = new Map<string, string[]>();
  for (const n of NAKSHATRAS) {
    for (const entry of (n as { tirthankaras_born?: string[] }).tirthankaras_born ?? []) {
      if (!nakshatraOf.has(entry)) nakshatraOf.set(entry, []);
      nakshatraOf.get(entry)!.push(n.name);
    }
  }

  // A Tirthankara has exactly one birth nakshatra.
  for (const [entry, homes] of nakshatraOf) {
    checks++;
    if (homes.length > 1) {
      errors.push(
        `${entry} is listed as born in ${homes.length} nakshatras (${homes.join(', ')}) — a Tirthankara has exactly one birth nakshatra`
      );
    }
  }

  // The two datasets must agree on who was born where.
  for (const n of NAKSHATRAS) {
    const claimed = ((n as { tirthankaras_born?: string[] }).tirthankaras_born ?? []).length;
    const implied = TIRTHANKARAS.filter((t) => t.birth_nakshatra === n.name).length;
    checks++;
    if (claimed === implied) continue;
    // A divergence involving a Tirthankara whose nakshatra is under active
    // doctrinal dispute is a KNOWN open question, not new drift: it is reported
    // so it stays visible, but it does not block CI on an unresolved point.
    // Any other divergence is a genuine integrity failure.
    const disputedHere = Object.keys(CONFLICTS)
      .map(Number)
      .filter((id) => {
        const t = byId.get(id);
        return t && (t.birth_nakshatra === n.name || CONFLICTS[id].published === n.name);
      });
    const msg =
      `${n.name}: nakshatras.ts lists ${claimed} Tirthankara birth(s) but tirthankaras.ts implies ${implied} — ` +
      `the two datasets disagree and getTirthankarAffinity reads the former`;
    if (disputedHere.length) {
      notices.push(
        `${msg}; traceable to the unresolved conflict on #${disputedHere.join(', #')}`
      );
    } else {
      errors.push(msg);
    }
  }
}

// ── RESOLVED 2026-09-14: the conflict was a category error, not a data bug ──
// This block used to report that N Tirthankara-hosting nakshatras were not
// classified param_shubha, and left the choice open. The choice has been made:
// the two statements are not competing answers to one question, they are answers
// to two different questions, and both are now carried separately.
//
//   nature                  — Sanjna-derived muhurta grade ("what does this star
//                             favour?"). Unchanged; nothing was reclassified.
//   getBirthSanctity()      — Tirthankara-birth sanctity ("was a Tirthankara born
//                             under it?"). New, independent, never derived from
//                             nature.
//
// Enforcement of the separation lives in check-doctrine D11, which is the right
// place for it: D11 asserts BOTH derivations independently and fails if either
// is recomputed from the other. What remains here is a descriptive census, kept
// so the divergence stays visible to anyone reading this guard's output.
{
  const hosting = NAKSHATRAS.filter(
    (n) => (((n as { tirthankaras_born?: string[] }).tirthankaras_born ?? []).length > 0)
  );
  const divergent = hosting.filter((n) => n.nature !== 'param_shubha');
  checks++;
  notices.push(
    `two-claim split (resolved): ${hosting.length}/27 nakshatras host a Tirthankara birth; ` +
      `${divergent.length} of those carry a non-benefic Sanjna and so keep a lower muhurta grade — ` +
      divergent.map((n) => `${n.name}=${n.nature}`).join(', ') +
      `. Both facts are surfaced separately in the reading; enforced by check-doctrine D11 ` +
      `(NAKSHATRA-3WAY finding 3, closed)`
  );
}

// ── Regeneration hazard: the repo's own authoring files are NOT authoritative ─
// CLAUDE.md names tirthankar_data.md as the source for tirthankaras.ts, but the
// engine diverges from it on six birth nakshatras and in four of those the
// PUBLISHED RECORD backs the engine, not the file. The file also shows the
// marks of a column filled by repetition: 16 of its 24 entries give birth,
// diksha, kevalajnana and nirvana the same nakshatra.
//
// Rebuilding tirthankaras.ts from that file would silently reintroduce six
// errors. This check keeps the divergence visible and labelled so it is never
// mistaken for drift that ought to be "corrected" back toward the file.
// Source: NAKSHATRA-3WAY finding 1.
{
  const AUTHORING_FILE_DIVERGENCES: Record<number, string> = {
    5: 'Krittika',
    10: 'Vishakha',
    13: 'Uttara Phalguni',
    15: 'Uttara Bhadrapada',
    17: 'Ashvini',
    18: 'Uttara Ashadha',
  };
  let stillDiverging = 0;
  for (const [idStr, fileValue] of Object.entries(AUTHORING_FILE_DIVERGENCES)) {
    const t = byId.get(Number(idStr));
    checks++;
    if (!t) continue;
    if (t.birth_nakshatra === fileValue) {
      errors.push(
        `#${idStr} ${t.name}: birth_nakshatra is now "${fileValue}", matching tirthankar_data.md. ` +
          `That file is NOT authoritative for this field — the published record backs the engine's ` +
          `previous value. Looks like a regeneration from the authoring file; see NAKSHATRA-3WAY.`
      );
    } else {
      stillDiverging++;
    }
  }
  if (stillDiverging) {
    notices.push(
      `engine deliberately diverges from tirthankar_data.md on ${stillDiverging} birth nakshatras — ` +
        `this is CORRECT, the authoring file is the less reliable witness (NAKSHATRA-3WAY finding 1)`
    );
  }
}

// ── nakshatra karma_type is faithful to its authoring file ──────────────────
// Unlike birth_nakshatra, this field matches JAIN NAKSHATRA RULING FRAMEWORK.md
// exactly on all 27 entries. It is the basis of every reading's "dominant
// karma", so the agreement is pinned here: a future edit that drifts from the
// authoring file is real drift, not a correction, because there is no competing
// witness saying otherwise. Source: NAKSHATRA-3WAY.
{
  const fw = readFileSync(join(process.cwd(), 'JAIN NAKSHATRA RULING FRAMEWORK.md'), 'utf8');
  const fwKarma = new Map<string, string>();
  const fwNature = new Map<string, string>();
  for (const m of fw.matchAll(/"([^"]+)":\s*\{\s*nature:\s*"(\w+)"[^}]*karma_type:\s*"([^"]+)"/g)) {
    fwNature.set(m[1], m[2]);
    fwKarma.set(m[1], m[3]);
  }

  let karmaMatches = 0;
  for (const n of NAKSHATRAS) {
    const want = fwKarma.get(n.name);
    if (!want) continue;
    checks++;
    if ((n as { karma_type?: string }).karma_type === want) karmaMatches++;
    else {
      errors.push(
        `${n.name}: karma_type is "${(n as { karma_type?: string }).karma_type}" but the authoring file ` +
          `says "${want}". This field agreed on all 27 entries when verified; a change is drift, ` +
          `and it drives every reading's dominant karma.`
      );
    }
  }
  if (karmaMatches) {
    notices.push(`nakshatra karma_type: ${karmaMatches}/27 faithful to the authoring file (pinned)`);
  }

  // ── nature: divergence from the authoring file, now explained ─────────────
  // The engine changed 15 of 27 natures from the authoring file — 10 toward more
  // auspicious, 5 toward less, including Vishakha (two Tirthankaras) demoted from
  // param_shubha to mishra. This guard used to conclude that the field "follows
  // no single rule".
  //
  // That conclusion was wrong, and the mistake was mine: I was measuring `nature`
  // against CLAUDE.md rule 4 when it in fact implements the Sanjna derivation
  // documented at the head of nakshatras.ts. check-doctrine D11e now verifies
  // every one of the 27 values against that derivation, and all 27 conform. The
  // field does follow a single rule — just not the rule I was checking it
  // against. Vishakha is Mishra-Sanjna, so mishra is exactly right.
  //
  // What survives is the useful part: a census of where the engine parts company
  // with the authoring file, so the divergence stays visible and is never
  // mistaken for drift to be "corrected" back.
  const RANK: Record<string, number> = { ashubha: 0, mishra: 1, shubha: 2, param_shubha: 3 };
  const demotedHosts: string[] = [];
  for (const n of NAKSHATRAS) {
    const was = fwNature.get(n.name);
    if (!was || was === n.nature) continue;
    const hosts = TIRTHANKARAS.filter((t) => t.birth_nakshatra === n.name).length;
    checks++;
    if (hosts > 0 && RANK[n.nature] < RANK[was]) {
      demotedHosts.push(`${n.name} (${hosts} Tirthankara${hosts > 1 ? 's' : ''}) ${was} -> ${n.nature}`);
    }
  }
  if (demotedHosts.length) {
    notices.push(
      `nature diverges from the authoring file for ${demotedHosts.length} Tirthankara-hosting nakshatras: ` +
        `${demotedHosts.join('; ')}. This is the Sanjna derivation applied correctly, not inconsistency — ` +
        `each of these stars is Ugra, Tikshna or Mishra. Their Tirthankara-birth sanctity is carried ` +
        `separately and is unaffected. All 27 values verified against the derivation by check-doctrine D11e`
    );
  }
}

// ── Variant readings in other Digambar texts ────────────────────────────────
for (const [id, v] of Object.entries(VARIANTS)) {
  checks++;
  notices.push(`#${id} variant reading (engine follows Tiloyapannatti): ${v}`);
}

// ── Report ──────────────────────────────────────────────────────────────────
const confirmedCount = Object.keys(CONFIRMED).length;
console.log('Tirthankara birth-nakshatra guard\n');
console.log(`  entries               ${TIRTHANKARAS.length}/24`);
console.log(`  verified & pinned     ${confirmedCount}/24 against Tiloyapannatti 4/526-549`);
console.log(`  unresolved            ${Object.keys(CONFLICTS).length} conflicting, ${Object.keys(CONTESTED).length} contested`);
console.log(`  assertions            ${checks}`);

if (notices.length) {
  console.log('\n  Notes (not failures — recorded variants and documented divergences):');
  notices.forEach((n) => console.log(`    ! ${n}`));
}

if (errors.length) {
  console.error(`\nTirthankara guard FAILED — ${errors.length} issues:`);
  errors.forEach((e) => console.error(`- ${e}`));
  process.exit(1);
}

console.log('\nTirthankara guard passed.');
