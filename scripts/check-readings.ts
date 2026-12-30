// Guards the direct readings: complete, explained, in both languages, and
// silent on the subjects the app does not speak about.
// Source: references/extracted/BJ-NCS__graha_bhava_dasha_phala.md
import * as PRACTICE from '../src/data/practice';
import { KASHAYA_DEGREES, PASSIONS } from '../src/data/kashayas';
import { WORKS } from '../src/lib/muhurtaEngine';
import * as DATA from '../src/data/jyotishReadings';
import { generateUserProfile } from '../src/lib/analysisSynthesizer';
import { getReading } from '../src/lib/reading';
import { vimshottariCycle } from '../src/lib/readingEngine';
import { HOUSE_RULES, type RuleChart } from '../src/data/houseRules';
import { bj } from '../src/data/sources';

const errors = new Set<string>();
let checks = 0;
const check = (ok: boolean, msg: string) => { checks++; if (!ok) errors.add(msg); };

type Bi = { hi: string; en: string };
const pairs = (v: unknown, out: Bi[] = []): Bi[] => {
  if (!v || typeof v !== 'object') return out;
  if ('hi' in v && 'en' in v) out.push(v as Bi);
  else Object.values(v).forEach((x) => pairs(x, out));
  return out;
};

// 1. Subjects the app stays silent on, and any promise.
const BANNED: [string, RegExp][] = [
  ['disease', /रोग|बीमार|चिकित्सा से|\b(disease|illness|sick|cure)/i],
  ['death or lifespan', /मृत्यु|(?<!स्)मरण|अल्पायु|दीर्घायु|आयु पूर्ण|\b(death|die|dies|lifespan|long-lived|short-lived)\b/i],
  ['harm to family', /विधवा|विधुर|पुत्रहीन|सन्तानहीन|\b(widow|childless)/i],
  ['next birth', /नरक|तिर्यंच|अगला जन्म|स्वर्ग|\b(hell|heaven|next birth|rebirth)\b/i],
  ['caste', /शूद्र|म्लेच्छ|नीच कुल|\b(caste|low-born)\b/i],
  ['gemstones', /रत्न धारण|नीलम|पुखराज|माणिक|\bgemstone/i],
  ['a guarantee', /निश्चित रूप से|अवश्य (होगा|मिलेगा)|गारंटी|\b(guarantee|certainly will|definitely)/i],
  ['a cause', /ग्रह (के कारण|की वजह से)|\bbecause of (the )?(Sun|Moon|Mars|Mercury|Jupiter|Venus|Saturn|Rahu|Ketu)\b/i],
];
/** Both languages there, and the reader addressed as आप. */
const inspectPair = (p: Bi, where: string) => {
  check(/[ऀ-ॿ]/.test(p.hi) && !/undefined|NaN|\[object/.test(p.hi), `${where}: bad Hindi "${p.hi}"`);
  check(/[A-Za-zā]/.test(p.en) && !/[ऀ-ॿ]|undefined|NaN|\[object/.test(p.en), `${where}: bad English "${p.en}"`);
  check(!/तुम|तेरा|तेरी/.test(p.hi), `${where}: not addressed as आप: "${p.hi}"`);
};
const inspect = (p: Bi, where: string) => {
  inspectPair(p, where);
  for (const [name, re] of BANNED) {
    const m = `${p.hi} ${p.en}`.match(re);
    check(!m, `${where}: speaks of ${name}: "${m?.[0]}" in "${p.en}"`);
  }
};
pairs(DATA).forEach((p) => inspect(p, 'jyotishReadings.ts'));
pairs(PRACTICE).forEach((p) => inspectPair(p, 'practice.ts'));
pairs([KASHAYA_DEGREES, PASSIONS]).forEach((p) => inspectPair(p, 'kashayas.ts'));
pairs(WORKS).forEach((p) => inspectPair(p, 'muhurtaEngine.ts'));

// 2. The tables keep their shape.
for (const g of DATA.GRAHA_KEYS) {
  check(DATA.GRAHA_IN_BHAVA[g].length === 12, `${g}: not twelve houses`);
  check(DATA.DASHA_BY_RASHI[g].length === 12, `${g}: not twelve signs`);
  DATA.GRAHA_IN_BHAVA[g].forEach((r, i) => check(!!(r.plus || r.minus), `${g} in house ${i + 1} says nothing`));
}
check(DATA.VIMSHOTTARI.reduce((t, [, y]) => t + y, 0) === 120, 'Vimshottari does not add to 120 years');

// 2b. The special rules of each house: worded within the limits, linked to a page
// that was read, and each one able to fire.
// Source: references/extracted/BJ-NCS__house_rules.md
for (const [i, x] of HOUSE_RULES.entries()) {
  inspect(x.result, `house rule ${i + 1} (house ${x.house}, p. ${x.page})`);
  check(!!bj(x.page).url && x.house >= 1 && x.house <= 12, `house rule ${i + 1}: page or house`);
}
{
  let seed = 7;
  const roll = (n: number) => { seed = (seed * 48271) % 2147483647; return seed % n; };
  const DIG = ['exalted', 'own', 'friend', 'enemy', 'neutral', 'debilitated'];
  const fired = new Set<number>();
  for (let t = 0; t < 60000 && fired.size < HOUSE_RULES.length; t++) {
    const lagna = roll(12);
    const at = Object.fromEntries(DATA.GRAHA_KEYS.map((g) => [g, 1 + roll(12)])) as RuleChart['at'];
    const dig = Object.fromEntries(DATA.GRAHA_KEYS.map((g) => [g, DIG[roll(6)]]));
    const good = new Set(['Guru', 'Shukra', ...(roll(2) ? ['Chandra'] : []), ...(roll(2) ? ['Budha'] : [])]);
    const chart: RuleChart = {
      at, lord: (h) => DATA.RASHI_LORD[(lagna + h - 1) % 12], benefic: (g) => good.has(g), dignity: (g) => dig[g],
      sees: (g, h) => (DATA.FULL_SIGHT[g] ?? [7]).includes(((h - at[g] + 12) % 12) + 1),
      sign: (g) => (lagna + at[g] - 1) % 12, rashi: (h) => (lagna + h - 1) % 12, name: (g) => DATA.GRAHA_NAME[g],
    };
    HOUSE_RULES.forEach((x, i) => { const w = fired.has(i) ? null : x.when(chart); if (w) { fired.add(i); inspect(w, `reason of house rule ${i + 1}`); } });
  }
  HOUSE_RULES.forEach((x, i) => check(fired.has(i), `house rule ${i + 1} (house ${x.house}, p. ${x.page}) never fires`));
}

// 3. Readings of many births, near midnight and dawn as well as by day.
const PLACES = [['28.61', '77.21'], ['13.08', '80.27'], ['26.14', '91.74'], ['23.02', '72.57']];
const seen = new Set<string>();
for (let i = 0; i < 240; i++) {
  const [lat, lng] = PLACES[i % 4];
  const dob = `${1945 + (i % 75)}-${String(1 + ((i * 5) % 12)).padStart(2, '0')}-${String(1 + ((i * 11) % 28)).padStart(2, '0')}`;
  const time = `${String((i * 7) % 24).padStart(2, '0')}:${String((i * 13) % 60).padStart(2, '0')}`;
  const profile = generateUserProfile({ fullName: 'Test', dob, time, place: 'Test', lat, lng, gender: 'पुरुष' });
  const r = getReading(profile, new Date(2026, 11, 26));
  if (!r) { check(false, `${dob}: no reading`); continue; }
  pairs(r).forEach((p) => inspect(p, `${dob} ${time}`));
  seen.add(r.summary.en);
  check(r.houses.length === 12, `${dob}: not twelve houses`);
  for (const h of r.houses) {
    check(h.reasons.length > 0 || h.score === 0, `${dob} house ${h.house}: a verdict without a reason`);
    const s = h.reasons.reduce((t, x) => t + (x.good ? x.weight : -x.weight), 0);
    check(s === h.score && h.verdict === (s >= 2 ? 'strong' : s <= -2 ? 'weak' : 'mixed'), `${dob} house ${h.house}: the word does not follow from the reasons`);
    check(h.strengths.length + h.cautions.length > 0 || !!h.link || h.reasons.length > 0, `${dob} house ${h.house}: nothing to explain it`);
    check(/\d/.test(h.practice.en), `${dob} house ${h.house}: the practice has no count or time`);
  }
  // The periods run without a gap, and today falls in the one shown.
  r.periods.forEach((p, k) => { if (k) check(p.start === r.periods[k - 1].end, `${dob}: a gap before ${p.graha}`); });
  check(r.maha.start <= '2026-12-26' && r.maha.end >= '2026-12-26', `${dob}: today is outside the period shown`);
  check(r.antar.start >= r.maha.start && r.antar.end <= r.maha.end, `${dob}: the sub-period leaves its period`);
}
check(seen.size > 150, `only ${seen.size} different summaries for 240 births`);

// 4. A Vimshottari anchor worked by hand: Moon at 0 Aries opens with seven full years of Ketu.
{
  const c = vimshottariCycle(0, '2000-01-01');
  check(DATA.VIMSHOTTARI[c[0].i][0] === 'Ketu' && Math.abs(c[0].end - c[0].start - 7 * 365.2425) < 1, 'Moon at 0 Aries must open with Ketu, 7 years');
  const half = vimshottariCycle(360 / 27 / 2, '2000-01-01');
  check(Math.abs(half[0].end - c[0].end + 3.5 * 365.2425) < 1.5, 'half a nakshatra crossed must leave half the period');
}

if (errors.size) {
  console.error(`check-readings: ${errors.size} problem(s) in ${checks} checks`);
  [...errors].slice(0, 40).forEach((e) => console.error(`- ${e}`));
  process.exit(1);
}
console.log(`check-readings: ok — ${checks} checks, ${seen.size} different summaries for 240 births`);
