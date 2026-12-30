// Turns a computed chart into direct statements, each with its reasons.
//
// Method. Source: BJ-NCS p. 257 (judging a bhava), p. 254 (aspects, dignity),
// pp. 177-181 (houses by their boundaries), p. 195 (friendship), p. 242
// (strength), p. 250 (when the Moon and Mercury are benefic), pp. 252, 255-256
// (significators), pp. 198-202 (Vimshottari), pp. 379-385 (period results),
// p. 366 (rise of fortune). The special rules of each house: data/houseRules.ts.
//
// A graha counts in the house whose boundaries hold it (chalit), because "without
// the chalit the place of a graha is not rightly known" (p. 180). The rashi and
// the lord of a house stay those of the birth chart counted from the lagna.
//
// What is this app's own, and is said so on screen: every rule counts as one
// point, and two points either way decide the word (strong / mixed / needs
// effort). The book lists the rules without weighing them.
//
// The grahas are nimitta. They indicate; the bhavas of the soul bind karma.
// Nothing here speaks of disease, death, the next birth or a guaranteed result.
import {
  BHAVA, BHAVA_PRACTICE, DASHA_BY_RASHI, EXALTED, FORTUNE_YEAR, FRIENDS, FULL_SIGHT,
  GRAHA_IN_BHAVA, GRAHA_KEYS, GRAHA_NAME, LAGNA_SIGN, LORD_PERIOD, MOON_SIGN, RASHI_LORD, RASHI_NAME, VIMSHOTTARI,
  type Bi, type ReadingGraha,
} from '../data/jyotishReadings';
import { mercuryAfflicted, type SevenGraha, type Strength } from './strength';
import { isVargottama } from './vargas';
import { houseRulesFor, type RuleChart, type RuleHit } from '../data/houseRules';

export type { Bi } from '../data/jyotishReadings';

/** Everything the engine needs to know about a chart. */
export interface ReadingInput {
  /** Sidereal longitudes, degrees. */
  longitude: Record<ReadingGraha, number>;
  retrograde: Record<ReadingGraha, boolean>;
  lagna: number;
  /** Middle of the tenth house, sidereal degrees. */
  tenth: number;
  /** House of each graha by the boundary chart, BJ-NCS pp. 177-181. */
  chalit: Record<ReadingGraha, number>;
  strength: Record<SevenGraha, Strength>;
  /** Too near the Sun to be seen. */
  combust: Record<ReadingGraha, boolean>;
  /** Lahiri ayanamsa at birth, for the Western Sun sign. */
  ayanamsa: number;
  /** Birth date, YYYY-MM-DD. */
  dob: string;
}

export type Verdict = 'strong' | 'mixed' | 'weak';
export type Dignity = 'exalted' | 'moola' | 'own' | 'friend' | 'neutral' | 'enemy' | 'debilitated';

/** `page` is where Bharatiya Jyotish states the rule. */
/** `weight` is 0.5 for a graha that helps or harms only a little where it stands. */
export interface Reason { good: boolean; text: Bi; page: number; weight: 1 | 0.5 }
export interface HouseReading {
  house: number;
  name: Bi;
  rashi: Bi;
  /** Rashi in the house, 0 = Mesha. */
  rashiIndex: number;
  lord: ReadingGraha;
  occupants: ReadingGraha[];
  verdict: Verdict;
  verdictLabel: Bi;
  headline: Bi;
  strengths: Bi[];
  cautions: Bi[];
  /** Said when no graha sits in the house. */
  link: Bi | null;
  reasons: Reason[];
  score: number;
  karma: Bi;
  practice: Bi;
  /** The book's special rules for this house that the chart meets. They describe; they
   *  are not counted in the verdict, since most rest on facts already counted above. */
  rules: RuleHit[];
  /** Said when a graha counts here though its rashi belongs to the next house, or the reverse. */
  boundaryNote: Bi | null;
}
export interface PeriodReading {
  graha: ReadingGraha;
  name: Bi;
  start: string;
  end: string;
  startAge: number;
  endAge: number;
}
export interface ChartReading {
  signs: { moon: Bi; sun: Bi; westernSun: Bi; lagna: Bi };
  signNote: Bi;
  boundaryNotes: Bi[];
  summary: Bi;
  mind: Bi;
  watch: Bi;
  strongest: HouseReading[];
  weakest: HouseReading[];
  houses: HouseReading[];
  course: Bi | null;
  fortune: Bi;
  periods: PeriodReading[];
  maha: PeriodReading;
  antar: PeriodReading;
  mahaText: Bi[];
  antarText: Bi[];
  nextMaha: PeriodReading | null;
  nextText: Bi | null;
  /** Rashi of the period lords, 0 = Mesha. */
  mahaRashi: number;
  nextRashi: number | null;
  /** House of each graha by the house boundaries, 1-12. */
  at: Record<ReadingGraha, number>;
}

const bi = (hi: string, en: string): Bi => ({ hi, en });
const norm = (d: number) => ((d % 360) + 360) % 360;
export const signOf = (lon: number) => Math.floor(norm(lon) / 30) % 12;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export const VERDICT_LABEL: Record<Verdict, Bi> = {
  strong: bi('मजबूत', 'Strong'), mixed: bi('मिला-जुला', 'Mixed'), weak: bi('प्रयास चाहिए', 'Needs effort'),
};

/** Source: BJ-NCS pp. 254-255. Moolatrikona is judged by degree. */
export function dignityOf(g: ReadingGraha, lon: number): Dignity {
  const s = signOf(lon);
  const deg = norm(lon) % 30;
  if (g === 'Chandra' && s === 1) return deg <= 3 ? 'exalted' : 'moola';
  if (g === 'Budha' && s === 5) return deg <= 15 ? 'exalted' : deg <= 20 ? 'moola' : 'own';
  if (EXALTED[g] === s) return 'exalted';
  if ((EXALTED[g] + 6) % 12 === s) return 'debilitated';
  const moola: Partial<Record<ReadingGraha, [number, number]>> = {
    Surya: [4, 20], Mangal: [0, 18], Guru: [8, 13], Shukra: [6, 10], Shani: [10, 20],
  };
  const m = moola[g];
  if (m && m[0] === s && deg <= m[1]) return 'moola';
  const lord = RASHI_LORD[s];
  if (lord === g) return 'own';
  const f = FRIENDS[g];
  if (!f) return 'neutral';
  return f.friend.includes(lord) ? 'friend' : f.enemy.includes(lord) ? 'enemy' : 'neutral';
}

export const DIGNITY_TEXT: Record<Dignity, Bi> = {
  exalted: bi('अपनी उच्च राशि', 'its sign of exaltation'), moola: bi('अपनी मूलत्रिकोण राशि', 'its moolatrikona sign'),
  own: bi('अपनी ही राशि', 'its own sign'), friend: bi('मित्र राशि', 'a friendly sign'),
  neutral: bi('सम राशि', 'a neutral sign'), enemy: bi('शत्रु राशि', 'an unfriendly sign'),
  debilitated: bi('अपनी नीच राशि', 'its sign of debility'),
};

/** Does a graha in house `from` look at house `to` with full sight? Source: BJ-NCS p. 254 */
export const fullSight = (g: ReadingGraha, from: number, to: number) => (FULL_SIGHT[g] ?? [7]).includes(((to - from + 12) % 12) + 1);

/**
 * Benefic grahas of one chart. The Moon is benefic from shukla 10 to krishna 5
 * and weak outside it; Mercury turns malefic beside a malefic; Ketu is read as
 * malefic. Source: BJ-NCS pp. 250, 257
 */
export function beneficsOf(longitude: Record<ReadingGraha, number>): Set<ReadingGraha> {
  const out = new Set<ReadingGraha>(['Guru', 'Shukra']);
  const tithi = Math.floor(norm(longitude.Chandra - longitude.Surya) / 12) + 1;
  if (tithi >= 10 && tithi <= 20) out.add('Chandra');
  if (!mercuryAfflicted(longitude)) out.add('Budha');
  return out;
}

/**
 * A malefic in a friend's, a benefic's or its exaltation rashi harms little; a
 * benefic in a malefic's rashi helps little. Source: BJ-NCS p. 257
 */
function forceOf(g: ReadingGraha, benefic: boolean, lon: number): 1 | 0.5 {
  const host = RASHI_LORD[signOf(lon)];
  const kindHost = ['Chandra', 'Budha', 'Guru', 'Shukra'].includes(host);
  if (benefic) return kindHost ? 1 : 0.5;
  return kindHost || ['exalted', 'friend'].includes(dignityOf(g, lon)) ? 0.5 : 1;
}

/** Significators of the twelve houses. Source: BJ-NCS pp. 252, 255-256 */
export const KARAKA: ReadingGraha[][] = [
  ['Surya'], ['Guru'], ['Mangal'], ['Chandra', 'Budha'], ['Guru'], ['Shani', 'Mangal'],
  ['Shukra'], ['Shani'], ['Surya', 'Guru'], ['Guru', 'Surya', 'Budha', 'Shani'], ['Guru'], ['Shani'],
];

function judgeHouse(h: number, at: Record<ReadingGraha, number>, input: ReadingInput, lagnaSign: number): HouseReading {
  const benefics = beneficsOf(input.longitude);
  const isBenefic = (g: ReadingGraha) => benefics.has(g);
  const rashi = (lagnaSign + h - 1) % 12;
  const lord = RASHI_LORD[rashi];
  const occupants = GRAHA_KEYS.filter((g) => at[g] === h);
  const sees = (g: ReadingGraha, target: number) => fullSight(g, at[g], target);
  const dignified = (g: ReadingGraha) => ['exalted', 'moola', 'own'].includes(dignityOf(g, input.longitude[g]));
  const reasons: Reason[] = [];
  const add = (good: boolean, hi: string, en: string, page = 257, weight: 1 | 0.5 = 1) =>
    reasons.push({ good, text: weight === 1 ? bi(hi, en) : bi(`${hi} (आधा अंक)`, `${en} (half a point)`), page, weight });
  const force = (g: ReadingGraha) => forceOf(g, isBenefic(g), input.longitude[g]);

  for (const g of occupants) {
    const n = GRAHA_NAME[g];
    if (h === 11) add(true, `${n.hi} ग्यारहवें भाव में है; यहाँ हर ग्रह लाभ का सूचक है`, `${n.en} is in the eleventh house, where every graha indicates gain`);
    else if (h === 8 || h === 12) add(false, `${n.hi} ${h === 8 ? 'आठवें' : 'बारहवें'} भाव में है`, `${n.en} is in the ${h === 8 ? 'eighth' : 'twelfth'} house`);
    else if (g === 'Guru' && occupants.length === 1 && [2, 5, 7].includes(h)) add(false, 'गुरु इस भाव में अकेला है', 'Jupiter is alone in this house');
    else if (occupants.length === 1 && ![3, 6].includes(h) && KARAKA[h - 1].includes(g)) add(false, `इस भाव का कारक ${n.hi} यहाँ अकेला है`, `${n.en}, the significator of this house, stands here alone`);
    else if (isBenefic(g)) add(true, `शुभ ग्रह ${n.hi} इस भाव में है`, `${n.en}, a benefic, is in this house`, 257, force(g));
    else if (h === 3 || h === 6) add(true, `${n.hi} इस भाव में बल देता है`, `${n.en} is a source of strength in this house`);
    else if (g === 'Mangal' && h === 10) add(true, 'मंगल दसवें भाव में है, जो भाग्य का सूचक है', 'Mars is in the tenth house, a mark of fortune');
    else if (dignified(g)) add(true, `${n.hi} यहाँ ${DIGNITY_TEXT[dignityOf(g, input.longitude[g])].hi} में है`, `${n.en} is in ${DIGNITY_TEXT[dignityOf(g, input.longitude[g])].en} here`);
    else add(false, `${n.hi} इस भाव में है, जो दबाव का सूचक है`, `${n.en} is in this house, a mark of strain`, 257, force(g));
  }

  const ln = GRAHA_NAME[lord];
  const dig = dignityOf(lord, input.longitude[lord]);
  // A lord at home in its own house was already counted as an occupant above.
  const counted = at[lord] === h && dignified(lord) && !isBenefic(lord) && ![3, 6, 8, 11, 12].includes(h);
  if (!counted && ['exalted', 'moola', 'own', 'friend'].includes(dig)) add(true, `स्वामी ${ln.hi} ${DIGNITY_TEXT[dig].hi} में है`, `Its lord ${ln.en} is in ${DIGNITY_TEXT[dig].en}`, dig === 'friend' ? 195 : 254);
  if (dig === 'enemy' || dig === 'debilitated') add(false, `स्वामी ${ln.hi} ${DIGNITY_TEXT[dig].hi} में है`, `Its lord ${ln.en} is in ${DIGNITY_TEXT[dig].en}`, dig === 'enemy' ? 195 : 254);
  if (at[lord] === 3 && h !== 3 && !isBenefic(lord)) add(true, `पाप ग्रह ${ln.hi} स्वामी होकर तीसरे भाव में है`, `Its lord ${ln.en}, a malefic, is in the third house`);
  if (input.combust[lord]) add(false, `स्वामी ${ln.hi} सूर्य के पास अस्त है`, `Its lord ${ln.en} is combust, too near the Sun`, 454);
  if (isVargottama(input.longitude[lord])) add(true, `स्वामी ${ln.hi} वर्गोत्तम है: राशि और नवांश एक ही`, `Its lord ${ln.en} is vargottama: the same sign in the birth chart and the navamsha`, 254);
  const power = input.strength[lord as SevenGraha];
  if (power.word === 'full') add(true, `स्वामी ${ln.hi} छह बलों में पूर्ण बलवान है`, `Its lord ${ln.en} is fully strong by the six strengths`, 242);
  if (power.word === 'weak') add(false, `स्वामी ${ln.hi} छह बलों में निर्बल है`, `Its lord ${ln.en} is weak by the six strengths`, 242);
  if ([6, 8, 12].includes(at[lord]) && at[lord] !== h) add(false, `स्वामी ${ln.hi} भाव ${at[lord]} में है`, `Its lord ${ln.en} is in house ${at[lord]}`);

  for (const g of GRAHA_KEYS) {
    if (g === lord) continue;
    const together = at[g] === at[lord];
    if ((together || sees(g, at[lord])) && at[lord] !== h) {
      const n = GRAHA_NAME[g];
      add(isBenefic(g),
        `स्वामी ${ln.hi} ${together ? `${n.hi} के साथ है` : `पर ${n.hi} की दृष्टि है`}`,
        `Its lord ${ln.en} is ${together ? `with ${n.en}` : `seen by ${n.en}`}`, 257, force(g));
    }
  }
  for (const g of GRAHA_KEYS) {
    if (at[g] === h || !sees(g, h)) continue;
    const n = GRAHA_NAME[g];
    if (g === lord) add(true, `स्वामी ${n.hi} अपने भाव को देखता है`, `Its lord ${n.en} looks at its own house`);
    else add(isBenefic(g), `${n.hi} की दृष्टि इस भाव पर है`, `${n.en} looks at this house`, 257, force(g));
  }
  for (const d of [6, 8, 12]) {
    const dl = RASHI_LORD[(lagnaSign + d - 1) % 12];
    if (d !== h && dl !== lord && at[dl] === h) add(false, `भाव ${d} का स्वामी ${GRAHA_NAME[dl].hi} यहाँ है`, `${GRAHA_NAME[dl].en}, lord of house ${d}, is here`);
  }

  // Touched only by its own lord, Venus, Mercury or Jupiter.
  const touching = GRAHA_KEYS.filter((g) => at[g] === h || sees(g, h));
  if (touching.length && touching.every((g) => g === lord || g === 'Shukra' || g === 'Budha' || g === 'Guru')) {
    add(true, 'इस भाव पर केवल स्वामी, शुक्र, बुध या गुरु का प्रभाव है', 'Only its lord, Venus, Mercury or Jupiter touches this house');
  }

  const score = reasons.reduce((t, r) => t + (r.good ? r.weight : -r.weight), 0);
  const verdict: Verdict = score >= 2 ? 'strong' : score <= -2 ? 'weak' : 'mixed';
  const info = BHAVA[h - 1];
  const strengths: Bi[] = [];
  const cautions: Bi[] = [];
  for (const g of occupants) {
    const row = GRAHA_IN_BHAVA[g][h - 1];
    const n = GRAHA_NAME[g];
    // Saturn on the ascendant reads differently in Libra and Capricorn. Source: BJ-NCS p. 264
    if (g === 'Shani' && h === 1 && [6, 9].includes(signOf(input.longitude.Shani))) {
      strengths.push(bi('शनि: आप सम्पन्न और सुखी हैं।', 'Saturn: you are prosperous and content.'));
      continue;
    }
    if (row.plus) strengths.push(bi(`${n.hi}: ${row.plus.hi}।`, `${n.en}: ${row.plus.en}.`));
    if (row.minus) cautions.push(bi(`${n.hi}: ${row.minus.hi}।`, `${n.en}: ${row.minus.en}.`));
  }
  const chart: RuleChart = {
    at, benefic: isBenefic, sees,
    lord: (x) => RASHI_LORD[(lagnaSign + x - 1) % 12],
    sign: (g) => signOf(input.longitude[g]),
    dignity: (g) => dignityOf(g, input.longitude[g]),
    rashi: (x) => (lagnaSign + x - 1) % 12,
    name: (g) => GRAHA_NAME[g],
  };
  const lb = BHAVA[at[lord] - 1];
  const link = occupants.length ? null : at[lord] === h ? null : bi(
    `यह भाव खाली है, इसलिए इसे स्वामी ${ln.hi} से पढ़ा जाता है। ${ln.hi} “${lb.name.hi}” भाव में है: ${lb.subject.hi} से यह क्षेत्र चलता है।`,
    `No graha sits here, so it is read from its lord, ${ln.en}. ${ln.en} is in the house of ${lb.name.en.toLowerCase()}: this area runs through ${lb.subject.en}.`);

  return {
    house: h, name: info.name, rashi: RASHI_NAME[rashi], rashiIndex: rashi, lord, occupants, verdict, verdictLabel: VERDICT_LABEL[verdict],
    headline: info[verdict], rules: houseRulesFor(h, chart), strengths, cautions, link, reasons, score,
    karma: BHAVA_PRACTICE[h - 1].karma, practice: BHAVA_PRACTICE[h - 1].practice, boundaryNote: null,
  };
}

// ─── Vimshottari ─────────────────────────────────────────────────────────────

const DAY = 86_400_000;
const YEAR = 365.2425;
const dayNumber = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  const t = new Date(0);
  t.setUTCFullYear(y, m - 1, d);
  return Math.round(t.getTime() / DAY);
};
const isoOf = (day: number) => new Date(Math.floor(day) * DAY).toISOString().slice(0, 10);

interface Span { i: number; start: number; end: number }
function subdivide(first: number, start: number, end: number): Span[] {
  const out: Span[] = [];
  let used = 0;
  for (let k = 0; k < 9; k++) {
    const i = (first + k) % 9;
    const from = start + ((end - start) * used) / 120;
    used += VIMSHOTTARI[i][1];
    out.push({ i, start: from, end: k === 8 ? end : start + ((end - start) * used) / 120 });
  }
  return out;
}

/** Nine periods from the one running at birth. Source: BJ-NCS pp. 198-202 */
export function vimshottariCycle(moonLon: number, dob: string): Span[] {
  const span = 360 / 27;
  const nak = Math.min(26, Math.floor(norm(moonLon) / span));
  // Counted from Krittika (index 2), remainder by nine.
  const first = (nak - 2 + 27) % 9;
  const crossed = norm(moonLon) / span - nak;
  const start = dayNumber(dob) - crossed * VIMSHOTTARI[first][1] * YEAR;
  return subdivide(first, start, start + 120 * YEAR);
}

const ordinal = (n: number) => {
  const t = n % 100;
  return `${n}${t > 10 && t < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] ?? 'th'}`;
};

// ─── The whole reading ───────────────────────────────────────────────────────

export function readChart(input: ReadingInput, today: string): ChartReading {
  const lagnaSign = signOf(input.lagna);
  const at = input.chalit;
  const houses = Array.from({ length: 12 }, (_, i) => judgeHouse(i + 1, at, input, lagnaSign));
  const byRashi = (g: ReadingGraha) => ((signOf(input.longitude[g]) - lagnaSign + 12) % 12) + 1;
  for (const x of houses) {
    const into = GRAHA_KEYS.filter((g) => at[g] === x.house && byRashi(g) !== x.house);
    const out = GRAHA_KEYS.filter((g) => at[g] !== x.house && byRashi(g) === x.house);
    if (!into.length && !out.length) continue;
    x.boundaryNote = bi(
      `भाव की सीमा (चलित) से: ${[...into.map((g) => `${GRAHA_NAME[g].hi} ${RASHI_NAME[signOf(input.longitude[g])].hi} राशि में है पर इसी भाव में गिना गया है`), ...out.map((g) => `${GRAHA_NAME[g].hi} भाव ${at[g]} में गिना गया है`)].join('; ')}।`,
      `By the house boundaries (chalit): ${[...into.map((g) => `${GRAHA_NAME[g].en} is in ${RASHI_NAME[signOf(input.longitude[g])].en} but counts in this house`), ...out.map((g) => `${GRAHA_NAME[g].en} counts in house ${at[g]}`)].join('; ')}.`);
  }

  const moonSign = signOf(input.longitude.Chandra);
  const sunSign = signOf(input.longitude.Surya);
  const westSign = signOf(input.longitude.Surya + input.ayanamsa);
  const signs = { moon: RASHI_NAME[moonSign], sun: RASHI_NAME[sunSign], westernSun: RASHI_NAME[westSign], lagna: RASHI_NAME[lagnaSign] };
  const signNote = westSign === moonSign
    ? bi(`आपकी जन्म राशि ${signs.moon.hi} है, क्योंकि जन्म के समय चन्द्रमा इसी राशि में था। कुण्डली में राशि चन्द्रमा से देखी जाती है। संयोग से पश्चिमी पद्धति की सूर्य राशि भी यही है।`,
      `Your birth sign is ${signs.moon.en}, because the Moon was there when you were born. A kundali takes the sign from the Moon. Your Western Sun sign happens to be the same.`)
    : bi(`आपकी जन्म राशि ${signs.moon.hi} है, क्योंकि जन्म के समय चन्द्रमा इसी राशि में था। अखबार और पश्चिमी ऐप सूर्य से राशि बताते हैं; उस हिसाब से आप ${signs.westernSun.hi} हैं। दोनों सही हैं, पर कुण्डली में चन्द्र राशि ही चलती है।`,
      `Your birth sign is ${signs.moon.en}, because the Moon was there when you were born. Newspapers and Western apps go by the Sun, and by that count you are ${signs.westernSun.en}. Both are correct, but a kundali uses the Moon sign.`);

  const boundaryNotes: Bi[] = [];
  const intoMoon = norm(input.longitude.Chandra) % 30;
  const moonGap = Math.min(intoMoon, 30 - intoMoon);
  if (moonGap < 1.5) {
    const other = RASHI_NAME[(moonSign + (intoMoon < 15 ? 11 : 1)) % 12];
    const hours = Math.max(0.5, Math.round((moonGap / 0.549) * 2) / 2);
    const later = intoMoon >= 15;
    boundaryNotes.push(bi(
      `चन्द्रमा राशि की सीमा के पास है। जन्म समय लगभग ${hours} घंटे ${later ? 'बाद' : 'पहले'} का होता तो राशि ${other.hi} होती। जन्म समय एक बार प्रमाण-पत्र से मिला लें।`,
      `The Moon is close to a sign boundary. A birth about ${hours} hours ${later ? 'later' : 'earlier'} would make the sign ${other.en}. Check the birth time against your certificate.`));
  }
  const intoLagna = norm(input.lagna) % 30;
  const lagnaGap = Math.min(intoLagna, 30 - intoLagna);
  if (lagnaGap < 2.5) {
    const other = RASHI_NAME[(lagnaSign + (intoLagna < 15 ? 11 : 1)) % 12];
    boundaryNotes.push(bi(
      `लग्न राशि की सीमा के पास है। जन्म समय में लगभग १५ मिनट का अन्तर लग्न को ${other.hi} कर सकता है, और तब भाव बदल जाते हैं।`,
      `The rising sign is close to a boundary. A difference of about 15 minutes in the birth time can make it ${other.en}, which would change the houses.`));
  }

  const ranked = [...houses].filter((x) => ![6, 8, 12].includes(x.house)).sort((a, z) => z.score - a.score || a.house - z.house);
  // At least one of each; beyond that only what earned the word.
  const strongest = ranked.slice(0, 3).filter((x, i) => i === 0 || x.verdict === 'strong');
  const weakest = [...ranked].reverse().slice(0, 3).filter((x, i) => i === 0 || x.verdict === 'weak');
  const m = MOON_SIGN[moonSign];
  const l = LAGNA_SIGN[lagnaSign];
  const summary = bi(
    `आप ${l.nature.hi} व्यक्ति हैं। आपका सबसे मजबूत क्षेत्र “${strongest[0].name.hi}” है और सबसे अधिक ध्यान “${weakest[0].name.hi}” को चाहिए।`,
    `You are ${l.nature.en}. Your strongest area is “${strongest[0].name.en}”, and “${weakest[0].name.en}” needs the most attention.`);
  const mind = bi(`${m.nature.hi} ${m.strength.hi}`, `${m.nature.en} ${m.strength.en}`);
  const selfCaution = houses[0].cautions[0];
  const watch = m.watch
    ? bi(`आपको ${m.watch.hi} से सावधान रहना है।`, `Watch out for ${m.watch.en}.`)
    : selfCaution ?? weakest[0].headline;

  // Rise of fortune
  const ninthLord = RASHI_LORD[(lagnaSign + 8) % 12];
  const yearByLord = FORTUNE_YEAR[ninthLord]!;
  const seventhLord = RASHI_LORD[(lagnaSign + 6) % 12];
  const afterMarriage = [3, 6, 7, 10, 11].includes(at[seventhLord]) || [3, 6, 7, 10, 11].includes(at.Shukra);
  const parts: Bi[] = [];
  const running = Math.floor((Math.max(dayNumber(today), dayNumber(input.dob)) - dayNumber(input.dob)) / YEAR) + 1;
  const ahead = (from: number, to: number): Bi => running < from ? bi('यह समय आगे है।', 'That is still ahead of you.')
    : running > to ? bi('यह समय आ चुका है।', 'That has already come.')
      : bi('यह समय अभी चल रहा है।', 'You are in it now.');
  if (l.rise) {
    const [from, to] = l.rise;
    const w = ahead(from, to);
    parts.push(from === to
      ? bi(`आपके लग्न से भाग्योदय ${from} वर्ष की आयु के आसपास है। ${w.hi}`, `By your rising sign, fortune rises around the age of ${from}. ${w.en}`)
      : bi(`आपके लग्न से भाग्योदय का समय ${from} से ${to} वर्ष की आयु है। ${w.hi}`, `By your rising sign, fortune rises between the ages of ${from} and ${to}. ${w.en}`));
  }
  const y = ahead(yearByLord, yearByLord);
  parts.push(bi(`भाग्य के स्वामी ${GRAHA_NAME[ninthLord].hi} से ${yearByLord}वाँ वर्ष मुख्य मोड़ है। ${y.hi}`,
    `By ${GRAHA_NAME[ninthLord].en}, the lord of fortune, your ${ordinal(yearByLord)} year is the main turning point. ${y.en}`));
  if (afterMarriage) parts.push(bi('विवाह के बाद भी भाग्य खुलता है।', 'Fortune also opens after marriage.'));
  const fortune = bi(parts.map((x) => x.hi).join(' '), parts.map((x) => x.en).join(' '));

  // Periods
  const birth = dayNumber(input.dob);
  const now = Math.max(dayNumber(today), birth);
  let cycle = vimshottariCycle(input.longitude.Chandra, input.dob);
  if (now >= cycle[8].end) cycle = subdivide(cycle[0].i, cycle[8].end, cycle[8].end + 120 * YEAR);
  const toPeriod = (s: Span): PeriodReading => {
    const start = Math.max(s.start, birth);
    const graha = VIMSHOTTARI[s.i][0];
    return {
      graha, name: GRAHA_NAME[graha], start: isoOf(start), end: isoOf(s.end),
      startAge: Math.floor((start - birth) / YEAR), endAge: Math.floor((s.end - birth) / YEAR),
    };
  };
  const mahaIndex = cycle.findIndex((s) => now < s.end);
  const mahaSpan = cycle[mahaIndex];
  const antarSpan = subdivide(mahaSpan.i, mahaSpan.start, mahaSpan.end).find((s) => now < s.end)!;
  const maha = toPeriod(mahaSpan);
  const antar = toPeriod(antarSpan);

  const ruled = (g: ReadingGraha) => houses.filter((x) => RASHI_LORD[(lagnaSign + x.house - 1) % 12] === g).map((x) => x.house);
  const periodText = (g: ReadingGraha): Bi[] => {
    const n = GRAHA_NAME[g];
    const s = signOf(input.longitude[g]);
    const row = DASHA_BY_RASHI[g][s];
    const out: Bi[] = [];
    const where = bi(`${n.hi} आपकी कुण्डली में ${RASHI_NAME[s].hi} राशि और “${BHAVA[at[g] - 1].name.hi}” भाव में है।`,
      `In your chart ${n.en} is in ${RASHI_NAME[s].en}, in the house of ${BHAVA[at[g] - 1].name.en.toLowerCase()}.`);
    if (row.plus) out.push(bi(`यह समय इनका है: ${row.plus.hi}।`, `This period is about ${row.plus.en}.`));
    if (input.combust[g] || dignityOf(g, input.longitude[g]) === 'debilitated') {
      // Source: BJ-NCS p. 379
      out.push(input.combust[g]
        ? bi(`${n.hi} सूर्य के पास अस्त है, इसलिए इस काल का फल धीमा है और मेहनत अधिक माँगता है।`, `${n.en} is combust, too near the Sun, so this period gives slowly and asks for more effort.`)
        : bi(`${n.hi} नीच राशि में है, इसलिए इस काल का फल धीमा है और मेहनत अधिक माँगता है।`, `${n.en} is in its sign of debility, so this period gives slowly and asks for more effort.`));
    }
    if (row.minus) out.push(bi(`इसमें सावधानी की बात: ${row.minus.hi}।`, `Take care over ${row.minus.en}.`));
    const r = ruled(g);
    if (r.length) out.push(bi(`मुख्य विषय: ${r.map((x) => LORD_PERIOD[x - 1].hi).join('; ')}।`, `Main themes: ${r.map((x) => LORD_PERIOD[x - 1].en).join('; ')}.`));
    // Source: BJ-NCS p. 384, by drekkana, reversed for a retrograde graha
    let third = Math.min(2, Math.floor((norm(input.longitude[g]) % 30) / 10));
    if (input.retrograde[g] && g !== 'Rahu' && g !== 'Ketu') third = 2 - third;
    const when = [bi('आरम्भ', 'beginning'), bi('बीच', 'middle'), bi('अन्त', 'end')][third];
    out.push(bi(`${where.hi} यह विषय इस काल के ${when.hi} में सबसे साफ दिखता है।`, `${where.en} This theme shows most clearly at the ${when.en} of the period.`));
    return out;
  };
  const mahaText = periodText(maha.graha);

  // Sub-period, by class of the two grahas. Source: BJ-NCS pp. 384-385
  const benefics = beneficsOf(input.longitude);
  const mg = benefics.has(maha.graha);
  const ag = benefics.has(antar.graha);
  const antarText: Bi[] = [];
  if (maha.graha === antar.graha) antarText.push(bi('यह इस काल की आरम्भिक अवधि है; इसकी दिशा यहीं तय होती है।', 'This is the opening stretch of the period and sets its direction.'));
  else if (mg && ag) antarText.push(bi('यह अनुकूल समय है: धन, सम्मान और सुख बढ़ते हैं।', 'This is a favourable stretch: money, respect and comfort grow.'));
  else if (mg) antarText.push(bi('इस अवधि का पहला भाग सुखद है और दूसरे भाग में मेहनत अधिक है।', 'The first half of this stretch is pleasant and the second half asks for more effort.'));
  else if (ag) antarText.push(bi('इस अवधि का पहला भाग मेहनत का है और दूसरा भाग सुख का।', 'The first half of this stretch is hard work and the second half is happy.'));
  else antarText.push(bi('यह संयम का समय है: खर्च और विवाद दोनों रोकें।', 'This is a time for restraint: hold back both spending and disputes.'));
  if (maha.graha !== antar.graha) {
    const from = ((at[antar.graha] - at[maha.graha] + 12) % 12) + 1;
    if (from === 6 || from === 8) antarText.push(bi('काम या स्थान में बदलाव का दबाव है; जल्दी में निर्णय न लें।', 'There is pressure to change work or place; do not decide in a hurry.'));
    const row = GRAHA_IN_BHAVA[antar.graha][at[antar.graha] - 1];
    const line = row.plus ?? row.minus;
    if (line) antarText.push(bi(`इस समय यह पक्ष सामने रहता है: ${line.hi}।`, `This side of you is in front now: ${line.en}.`));
  }

  const nextSpan = cycle[mahaIndex + 1];
  const nextMaha = nextSpan ? toPeriod(nextSpan) : null;
  const nextText = nextMaha ? periodText(nextMaha.graha)[0] : null;

  return {
    signs, signNote, boundaryNotes, summary, mind, watch, strongest, weakest, houses,
    course: l.course, fortune, periods: cycle.map(toPeriod), maha, antar, mahaText, antarText, nextMaha, nextText,
    mahaRashi: signOf(input.longitude[maha.graha]), nextRashi: nextMaha && signOf(input.longitude[nextMaha.graha]), at,
  };
}
