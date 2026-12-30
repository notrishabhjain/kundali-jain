// Reads the same chart by the rules of the Vedic Phaladeepika, so that the
// comparison screen can put it beside this app's own reading.
//
// Method. Source: PD-VSS 15.1-7, 9-10, 13-14, 17-19, 25 (judging a bhava), 2.21-23, 27
// (friendship, benefic and malefic), 3.1, 3.11 (navamsha), 4.22-23 (least strength), 9.20
// (retrograde, vargottama), 20.30 (combust), 23.3-21 and 24.37 (ashtakavarga), ch. 6 (yogas).
// The book gives no degrees for combustion; they are from Surya Siddhanta 9.6-9, 10.1.
// It sends the reader elsewhere for the sum of the six strengths; the sum is the one
// this app makes for BJ-NCS pp. 227-242, held against the least values of 4.22-23.
// The other side of each comparison. Source: BJ-NCS pp. 254-257, 305-317, 324
//
// This app's own, and said so on screen: one point per rule on both sides, calling two
// statements the same, partly the same or different by whether each is favourable,
// cautionary or both, and taking the last tenth before a boundary as the sandhi.
// Left out on purpose: the 22nd drekkana and Mandi (15.7-8), which the book uses to
// judge death, and the rest of 15.8.
import {
  BENEFIC, DASHA_BY_RASHI, FRIENDS, GRAHA_IN_BHAVA, GRAHA_KEYS, GRAHA_NAME, LAGNA_SIGN, RASHI_LORD, RASHI_NAME,
  type Bi, type PlacementReading, type ReadingGraha,
} from '../data/jyotishReadings';
import {
  PD_BHAVA_VERSES, PD_FRIENDS, PD_GRAHA_IN_BHAVA, PD_KARAKA, PD_LAGNA_SIGN, PD_PERIOD, PD_RAHU_GOOD_PERIOD, PD_RAHU_GOOD_SIGNS,
  PD_SATURN_RISING_WELL, PD_WANING_MOON_RISING,
} from '../data/vedicReadings';
import { BHAVA } from '../data/jyotishReadings';
import { ashtakavarga, type Ashtakavarga } from './ashtakavarga';
import { buildChalit } from './chalit';
import { SEVEN, type SevenGraha } from './strength';
import { isVargottama, vargaSign } from './vargas';
import { beneficsOf, DIGNITY_TEXT, dignityOf, fullSight, signOf, type ChartReading, type Dignity, type ReadingInput, type Verdict } from './readingEngine';

export type Match = 'same' | 'partly' | 'different' | 'none';
export interface VedicReason { good: boolean; text: Bi; verse: string }
export interface VedicHouse { house: number; verdict: Verdict; score: number; reasons: VedicReason[] }
export interface GrahaRow {
  /** Ashtakavarga points of the graha in its own rashi, 0-8. */
  points: number | null;
  graha: ReadingGraha; house: number; rashi: Bi; jain: PlacementReading; vedic: PlacementReading; verses: string; match: Match }
export interface AreaRow { house: number; name: Bi; jain: Verdict; vedic: VedicHouse; match: Match }
export interface YogaRow { name: Bi; rule: Bi; jain: boolean | null; vedic: boolean; result: Bi; page: number | null; verse: string; match: Match }
export interface PeriodRow { graha: ReadingGraha; jain: PlacementReading; vedic: PlacementReading; verses: string; match: Match; helps: Bi[]; harms: Bi[] }
export interface ShiftRow { graha: ReadingGraha; whole: number; chalit: number }
export interface Comparison {
  grahas: GrahaRow[];
  areas: AreaRow[];
  yogas: YogaRow[];
  maha: PeriodRow;
  antar: PeriodRow;
  lagna: { rashi: Bi; jain: Bi; vedic: Bi };
  /** Grahas that change house by the boundary chart. */
  shifts: ShiftRow[];
  sameFriendship: boolean;
  /** The two books disagree on whether the Moon at birth is benefic. */
  moonDiffers: boolean;
  ashtaka: Ashtakavarga;
  /** Six strengths against the least the book asks for, in rupas. */
  strength: { graha: SevenGraha; total: number; least: number }[];
  combust: ReadingGraha[];
  vargottama: ReadingGraha[];
  tally: Record<'grahas' | 'areas', Record<Exclude<Match, 'none'>, number>>;
}

const bi = (hi: string, en: string): Bi => ({ hi, en });
const norm = (d: number) => ((d % 360) + 360) % 360;

/** +1 favourable, -1 cautionary, 0 both, null when nothing is shown. */
const tone = (r: PlacementReading) => (r.plus && r.minus ? 0 : r.plus ? 1 : r.minus ? -1 : null);
export function matchTone(a: number | null, b: number | null): Match {
  if (a === null || b === null) return 'none';
  return a === b ? 'same' : a * b === -1 ? 'different' : 'partly';
}
const VALUE: Record<Verdict, number> = { strong: 1, mixed: 0, weak: -1 };

/** Benefic and malefic for one chart. Source: PD-VSS 2.27 */
export function vedicBenefics(longitude: Record<ReadingGraha, number>): Set<ReadingGraha> {
  const waning = norm(longitude.Chandra - longitude.Surya) >= 180;
  const out = new Set<ReadingGraha>(['Guru', 'Shukra']);
  if (!waning) out.add('Chandra');
  const withMalefic = GRAHA_KEYS.some((g) => g !== 'Budha' && !out.has(g) && signOf(longitude[g]) === signOf(longitude.Budha));
  if (!withMalefic) out.add('Budha');
  return out;
}

/** Natural and temporary friendship together. Source: PD-VSS 2.21-23 */
export function vedicStanding(g: ReadingGraha, longitude: Record<ReadingGraha, number>): Dignity {
  const base = dignityOf(g, longitude[g]);
  if (!['friend', 'neutral', 'enemy'].includes(base)) return base;
  const lord = RASHI_LORD[signOf(longitude[g])];
  const f = PD_FRIENDS[g];
  if (!f || lord === g) return base;
  const natural = f.friend.includes(lord) ? 1 : f.enemy.includes(lord) ? -1 : 0;
  const away = ((signOf(longitude[lord]) - signOf(longitude[g]) + 12) % 12) + 1;
  const total = natural + ([2, 3, 4, 10, 11, 12].includes(away) ? 1 : -1);
  return total > 0 ? 'friend' : total < 0 ? 'enemy' : 'neutral';
}

/** Least sum of the six strengths, in rupas. Source: PD-VSS 4.22-23 */
export const PD_LEAST: Record<SevenGraha, number> = { Surya: 6.5, Chandra: 6, Mangal: 5, Budha: 7, Guru: 6.5, Shukra: 5.5, Shani: 5 };
const isSeven = (g: ReadingGraha): g is SevenGraha => g !== 'Rahu' && g !== 'Ketu';

/** Strong and weak as the book uses the words. A combust graha is as one in debility
 *  (20.30); a retrograde one as exalted and a vargottama one as in its own sign (9.20). */
export function vedicPower(input: ReadingInput) {
  const standing = (g: ReadingGraha) => vedicStanding(g, input.longitude);
  const retro = (g: ReadingGraha) => input.retrograde[g] && isSeven(g);
  const varg = (g: ReadingGraha) => isVargottama(input.longitude[g]);
  // Rahu and Ketu are strong in the signs of 4.5.
  const node = (g: ReadingGraha) => (g === 'Rahu' ? [0, 1, 3, 7, 10] : [1, 5, 11]).includes(signOf(input.longitude[g]));
  const strong = (g: ReadingGraha) => !input.combust[g] && (isSeven(g) ? retro(g) || varg(g) || ['exalted', 'moola', 'own', 'friend'].includes(standing(g)) : node(g));
  const weak = (g: ReadingGraha) => input.combust[g] || (isSeven(g) ? !retro(g) && !varg(g) && ['debilitated', 'enemy'].includes(standing(g)) : !node(g));
  return { standing, retro, varg, strong, weak };
}

export function vedicHouse(h: number, at: Record<ReadingGraha, number>, input: ReadingInput, ashtaka = ashtakavargaOf(input)): VedicHouse {
  const lagnaSign = signOf(input.lagna);
  const lordOf = (x: number) => RASHI_LORD[(lagnaSign + x - 1) % 12];
  const lord = lordOf(h);
  const lagnaLord = lordOf(1);
  const benefic = vedicBenefics(input.longitude);
  const { standing, retro, varg, strong, weak } = vedicPower(input);
  const reasons: VedicReason[] = [];
  const add = (good: boolean, hi: string, en: string, verse: string) => reasons.push({ good, text: bi(hi, en), verse });

  for (const g of GRAHA_KEYS) {
    const here = at[g] === h;
    if (!here && !fullSight(g, at[g], h)) continue;
    const n = GRAHA_NAME[g];
    const hi = here ? 'इस भाव में है' : 'इस भाव को देखता है';
    const en = here ? 'is in this house' : 'looks at this house';
    if (g === lord) add(true, `स्वामी ${n.hi} ${hi}`, `Its lord ${n.en} ${en}`, '15.1');
    else if (here && g === lagnaLord) add(true, `लग्न का स्वामी ${n.hi} ${hi}`, `${n.en}, lord of the rising sign, ${en}`, '15.10');
    else {
      const evil = [6, 8, 12].find((d) => lordOf(d) === g);
      if (here && evil) add(false, `भाव ${evil} का स्वामी ${n.hi} ${hi}`, `${n.en}, lord of house ${evil}, ${en}`, '15.5');
      else add(benefic.has(g), `${benefic.has(g) ? 'शुभ' : 'पाप'} ग्रह ${n.hi} ${hi}`, `${n.en}, a ${benefic.has(g) ? 'benefic' : 'malefic'}, ${en}`, here && [6, 8, 12].includes(h) ? '15.19' : '15.1');
    }
  }

  const ln = GRAHA_NAME[lord];
  const ls = DIGNITY_TEXT[standing(lord)];
  if (input.combust[lord]) add(false, `स्वामी ${ln.hi} अस्त है, जो नीच के समान गिना जाता है`, `Its lord ${ln.en} is combust, which counts like debility`, '20.30');
  else if (retro(lord)) add(true, `स्वामी ${ln.hi} वक्री है, जो उच्च के समान गिना जाता है`, `Its lord ${ln.en} is retrograde, which counts like exaltation`, '9.20');
  else if (varg(lord)) add(true, `स्वामी ${ln.hi} वर्गोत्तम है, जो अपनी राशि के समान गिना जाता है`, `Its lord ${ln.en} is vargottama, which counts like its own sign`, '9.20');
  else if (strong(lord)) add(true, `स्वामी ${ln.hi} ${ls.hi} में है`, `Its lord ${ln.en} is in ${ls.en}`, '15.25');
  else if (weak(lord)) add(false, `स्वामी ${ln.hi} ${ls.hi} में है`, `Its lord ${ln.en} is in ${ls.en}`, '15.3');
  if ([6, 8, 12].includes(at[lord]) && at[lord] !== h) add(false, `स्वामी ${ln.hi} भाव ${at[lord]} में है`, `Its lord ${ln.en} is in house ${at[lord]}`, '15.5');

  if (isSeven(lord)) {
    const total = input.strength[lord].total, least = PD_LEAST[lord];
    add(total >= least, `स्वामी ${ln.hi} का छह बलों का जोड़ ${total.toFixed(1)} है; कम से कम ${least} चाहिए`, `Its lord ${ln.en} has ${total.toFixed(1)} in the six strengths; at least ${least} is asked for`, '4.22-23');
    // Within the last tenth before a boundary the lord is taken as in the sandhi.
    const c = buildChalit(input.lagna, input.tenth);
    const i = at[lord] - 1, lon = input.longitude[lord], mid = c.middle[i];
    const ahead = norm(lon - mid) < 180;
    const reach = ahead ? norm(c.boundary[i] - mid) : norm(mid - c.boundary[(i + 11) % 12]);
    if ((ahead ? norm(lon - mid) : norm(mid - lon)) > 0.9 * reach) add(false, `स्वामी ${ln.hi} भाव की सन्धि पर है, जहाँ फल नहीं मिलता`, `Its lord ${ln.en} stands at the edge of a house, where it gives no result`, '15.13-14');
  }

  const bad = (x: number) => GRAHA_KEYS.some((g) => g !== lord && !benefic.has(g) && at[g] === ((x + 11) % 12) + 1);
  if (bad(h - 1) && bad(h + 1)) add(false, 'यह भाव दोनों ओर से पाप ग्रहों के बीच घिरा है', 'This house is hemmed in by malefics on both sides', '15.6');
  if (at[lord] !== h && bad(at[lord] - 1) && bad(at[lord] + 1)) add(false, `स्वामी ${ln.hi} दोनों ओर से पाप ग्रहों के बीच घिरा है`, `Its lord ${ln.en} is hemmed in by malefics on both sides`, '15.6');
  const spoil = GRAHA_KEYS.filter((g) => g !== lord && !benefic.has(g) && [6, 8, 12].includes(((at[g] - h + 12) % 12) + 1));
  if (spoil.length) add(false, `इस भाव से 6, 8 या 12 में पाप ग्रह हैं: ${spoil.map((g) => GRAHA_NAME[g].hi).join(', ')}`, `Malefics stand 6, 8 or 12 from this house: ${spoil.map((g) => GRAHA_NAME[g].en).join(', ')}`, '15.4');

  const points = ashtaka.sum[(lagnaSign + h - 1) % 12];
  if (points > 30) add(true, `अष्टकवर्ग में इस राशि के ${points} अंक हैं; 30 से अधिक शुभ है`, `The rashi has ${points} points in the ashtakavarga; more than 30 is good`, '24.37');
  if (points < 25) add(false, `अष्टकवर्ग में इस राशि के ${points} अंक हैं; 25 से कम कष्ट का सूचक है`, `The rashi has ${points} points in the ashtakavarga; fewer than 25 shows trouble`, '24.37');

  if (h === 1) {
    const nl = RASHI_LORD[vargaSign('navamsha', input.lagna)];
    if (strong(nl)) add(true, `उदित नवांश का स्वामी ${GRAHA_NAME[nl].hi} बलवान है, जो सुख का सूचक है`, `${GRAHA_NAME[nl].en}, lord of the rising navamsha, is strong, a mark of happiness`, '3.11');
  }

  // Houses 5, 9, 2, 4, 7 and 10 counted from this one.
  const around = GRAHA_KEYS.filter((g) => [2, 4, 5, 7, 9, 10].includes(((at[g] - h + 12) % 12) + 1));
  const good = around.filter((g) => benefic.has(g) || g === lord);
  if (around.length && good.length === around.length) add(true, 'इससे त्रिकोण, २, ४, ७ और १० में केवल शुभ ग्रह या स्वामी हैं', 'Only benefics or its lord stand in the trines and 2, 4, 7, 10 from it', '15.2');
  else if (around.length && !good.length) add(false, 'इससे त्रिकोण, २, ४, ७ और १० में केवल पाप ग्रह हैं', 'Only malefics stand in the trines and 2, 4, 7, 10 from it', '15.2');

  const karaka = PD_KARAKA[h - 1];
  const names = bi(karaka.map((g) => GRAHA_NAME[g].hi).join(', '), karaka.map((g) => GRAHA_NAME[g].en).join(', '));
  if (karaka.every(strong)) add(true, `कारक बलवान है: ${names.hi}`, `The significator is strong: ${names.en}`, '15.17, 25');
  else if (karaka.every(weak)) add(false, `कारक निर्बल है: ${names.hi}`, `The significator is weak: ${names.en}`, '15.17, 25');

  const score = reasons.reduce((t, r) => t + (r.good ? 1 : -1), 0);
  return { house: h, score, reasons, verdict: score >= 2 ? 'strong' : score <= -2 ? 'weak' : 'mixed' };
}

export const ashtakavargaOf = (input: ReadingInput) =>
  ashtakavarga(Object.fromEntries(GRAHA_KEYS.map((g) => [g, signOf(input.longitude[g])])) as Record<ReadingGraha, number>, signOf(input.lagna));

/** The areas a graha helps or harms in its own period, by where it stands from each.
 *  Source: PD-VSS 15.7 */
function periodAreas(g: ReadingGraha, at: Record<ReadingGraha, number>, input: ReadingInput): { helps: Bi[]; harms: Bi[] } {
  const { strong, weak } = vedicPower(input);
  const benefic = vedicBenefics(input.longitude).has(g);
  const helps: Bi[] = [], harms: Bi[] = [];
  for (let h = 1; h <= 12; h++) {
    const from = ((at[g] - h + 12) % 12) + 1;
    const eighth = RASHI_LORD[(signOf(input.lagna) + h + 6) % 12];
    if (strong(g) && (benefic ? [1, 4, 5, 7, 9, 10] : [3, 6, 11]).includes(from)) helps.push(BHAVA[h - 1].name);
    else if (weak(g) && (eighth === g || [6, 7, 8].includes(from))) harms.push(BHAVA[h - 1].name);
  }
  return { helps, harms };
}

function yogas(at: Record<ReadingGraha, number>, input: ReadingInput): YogaRow[] {
  const from = (a: number, b_: number) => ((b_ - a + 12) % 12) + 1;
  const kendra = (a: number, b_: number) => [1, 4, 7, 10].includes(from(a, b_));
  const moon = at.Chandra;
  const five: ReadingGraha[] = ['Mangal', 'Budha', 'Guru', 'Shukra', 'Shani'];
  const vb = vedicBenefics(input.longitude);
  const atPlace = (origin: number, n: number, list: readonly ReadingGraha[] = GRAHA_KEYS) => list.filter((g) => from(origin, at[g]) === n);
  const out: YogaRow[] = [];
  const add = (name: Bi, rule: Bi, jain: boolean | null, vedic: boolean, result: Bi, page: number | null, verse: string) =>
    out.push({ name, rule, jain, vedic, result, page, verse, match: jain === null ? 'none' : jain === vedic ? 'same' : 'different' });

  const great: [ReadingGraha, Bi, Bi, number | null][] = [
    ['Mangal', bi('रुचक', 'Ruchaka'), bi('साहस, यश और नेतृत्व', 'courage, fame and leadership'), 316],
    ['Budha', bi('भद्र', 'Bhadra'), bi('तीव्र बुद्धि, धन और यश', 'a keen mind, wealth and fame'), 316],
    ['Guru', bi('हंस', 'Hamsa'), bi('शास्त्र-ज्ञान, गुण और अच्छा आचरण', 'learning in scripture, virtue and good conduct'), 317],
    ['Shukra', bi('मालव्य', 'Malavya'), bi('धन, वाहन, विद्या और उत्साह', 'wealth, vehicles, learning and energy'), 317],
    ['Shani', bi('शश', 'Shasha'), bi('अधिकार, अच्छे सेवक और बल', 'authority, good helpers and strength'), null],
  ];
  for (const [g, name, result, page] of great) {
    const seated = ['exalted', 'moola', 'own'].includes(dignityOf(g, input.longitude[g]));
    const n = GRAHA_NAME[g];
    add(name, page
      ? bi(`${n.hi} अपनी या उच्च राशि में केन्द्र में। जैन पुस्तक केन्द्र लग्न से गिनती है, वैदिक पुस्तक लग्न या चन्द्र से।`, `${n.en} in its own or exaltation sign in a kendra. The Jain book counts the kendra from the rising sign, the Vedic book from the rising sign or the Moon.`)
      : bi(`${n.hi} अपनी या उच्च राशि में केन्द्र में। जैन पुस्तक के पढ़े गए पाठ में यह योग नहीं मिला।`, `${n.en} in its own or exaltation sign in a kendra. This yoga was not found in the text of the Jain book.`),
    page ? seated && kendra(1, at[g]) : null, seated && (kendra(1, at[g]) || kendra(moon, at[g])), result, page, '6.1-4');
  }

  const gs = dignityOf('Guru', input.longitude.Guru);
  const company = GRAHA_KEYS.filter((g) => g !== 'Guru' && (at[g] === at.Guru || fullSight(g, at[g], at.Guru)));
  add(bi('गजकेसरी', 'Gajakesari'),
    bi('गुरु और चन्द्र एक-दूसरे से केन्द्र में। जैन पुस्तक में शर्त कड़ी है: गुरु नीच या शत्रु राशि में न हो और केवल शुभ ग्रह उसे देखें या साथ हों।', 'Jupiter and the Moon in kendras from each other. The Jain book is stricter: Jupiter must not be in its debility or an unfriendly sign, and only benefics may join or see it.'),
    (kendra(1, at.Guru) || kendra(moon, at.Guru)) && gs !== 'debilitated' && gs !== 'enemy' && company.length > 0 && company.every((g) => BENEFIC.includes(g)),
    kendra(at.Guru, moon), bi('ऊँचा पद, यश, तेज बुद्धि और प्रभावशाली वाणी', 'high position, fame, a sharp mind and commanding speech'), 309, '6.14, 16');

  const second = atPlace(moon, 2, five).length > 0;
  const twelfth = atPlace(moon, 12, five).length > 0;
  const same = bi('दोनों पुस्तकों का नियम एक है।', 'Both books give the same rule.');
  const rule = (hi: string, en: string) => bi(`${hi} ${same.hi}`, `${en} ${same.en}`);
  add(bi('सुनफा', 'Sunapha'), rule('चन्द्र से दूसरे भाव में सूर्य के अलावा कोई ग्रह।', 'A graha other than the Sun in the second house from the Moon.'), second && !twelfth, second && !twelfth, bi('अपनी कमाई का धन और बुद्धि का यश', 'self-earned wealth and a name for wisdom'), 324, '6.5-6');
  add(bi('अनफा', 'Anapha'), rule('चन्द्र से बारहवें भाव में सूर्य के अलावा कोई ग्रह।', 'A graha other than the Sun in the twelfth house from the Moon.'), twelfth && !second, twelfth && !second, bi('प्रभाव, यश और सन्तोष', 'influence, fame and contentment'), 324, '6.5-6');
  add(bi('दुरधरा', 'Durudhara'), rule('चन्द्र से दूसरे और बारहवें, दोनों भावों में ग्रह।', 'Grahas in both the second and the twelfth house from the Moon.'), second && twelfth, second && twelfth, bi('दानी स्वभाव, धन, वाहन और सेवक', 'a generous nature, wealth, vehicles and helpers'), 324, '6.5, 7');
  const alone = !second && !twelfth;
  const helped = GRAHA_KEYS.some((g) => g !== 'Surya' && g !== 'Chandra' && (at[g] === moon || kendra(1, at[g])));
  add(bi('केमद्रुम', 'Kemadruma'), bi('चन्द्र के दोनों ओर कोई ग्रह नहीं। जैन पुस्तक यह भी चाहती है कि चन्द्र के साथ और लग्न से केन्द्र में कोई ग्रह न हो।', 'No graha on either side of the Moon. The Jain book also requires that none is with the Moon or in a kendra from the rising sign.'),
    alone && !helped, alone, bi('दोनों पुस्तकें इसे अभाव और अकेलेपन का सूचक कहती हैं', 'both books read this as a mark of want and little support'), 312, '6.5, 7');

  const amala = (benefic: (g: ReadingGraha) => boolean) => [1, moon].some((o) => { const t = atPlace(o, 10); return t.length > 0 && t.every(benefic); });
  add(bi('अमला (अमलकीर्ति)', 'Amala (Amalakirti)'), bi('लग्न या चन्द्र से दसवें भाव में केवल शुभ ग्रह। वैदिक पुस्तक घटते चन्द्र को शुभ नहीं गिनती।', 'Only benefics in the tenth house from the rising sign or the Moon. The Vedic book does not count a waning Moon as benefic.'),
    amala((g) => BENEFIC.includes(g)), amala((g) => vb.has(g)), bi('निर्मल यश, दान और सदाचार', 'a spotless name, generosity and good conduct'), 309, '6.19-20');

  const adhi = (origin: number) => (['Budha', 'Guru', 'Shukra'] as ReadingGraha[]).every((g) => [6, 7, 8].includes(from(origin, at[g])));
  add(bi('अधियोग', 'Adhiyoga'), bi('बुध, गुरु और शुक्र चन्द्र से छठे, सातवें या आठवें भाव में। वैदिक पुस्तक इसे लग्न से भी गिनती है।', 'Mercury, Jupiter and Venus in the sixth, seventh or eighth house from the Moon. The Vedic book also counts it from the rising sign.'),
    adhi(moon), adhi(moon) || adhi(1), bi('नेतृत्व, स्थायी धन और यश', 'leadership, lasting wealth and fame'), 312, '6.42-43');

  add(bi('शकट', 'Shakata'), bi('नाम एक है, नियम अलग। जैन पुस्तक: सब ग्रह लग्न और सातवें भाव में। वैदिक पुस्तक: चन्द्र गुरु से छठे, आठवें या बारहवें हो और लग्न से केन्द्र में न हो।', 'The same name, a different rule. Jain book: all grahas in the first and seventh houses. Vedic book: the Moon sixth, eighth or twelfth from Jupiter and not in a kendra from the rising sign.'),
    GRAHA_KEYS.every((g) => at[g] === 1 || at[g] === 7), [6, 8, 12].includes(from(at.Guru, moon)) && !kendra(1, moon), bi('भाग्य का बार-बार घटना-बढ़ना', 'fortune that keeps rising and falling'), 305, '6.14, 17');
  return out;
}

const cache = new WeakMap<ChartReading, Comparison>();

/** Both readings of one chart, row by row. */
export function compareChart(input: ReadingInput, reading: ChartReading): Comparison {
  const hit = cache.get(reading);
  if (hit) return hit;
  const { at } = reading;
  const ashtaka = ashtakavargaOf(input);
  const waningMoon = norm(input.longitude.Chandra - input.longitude.Surya) >= 180;

  const grahas = GRAHA_KEYS.map((g): GrahaRow => {
    // Saturn rising in Libra or Capricorn reads differently. Source: BJ-NCS p. 264
    const jain = g === 'Shani' && at[g] === 1 && [6, 9].includes(signOf(input.longitude.Shani))
      ? { plus: bi('आप सम्पन्न और सुखी हैं', 'You are prosperous and content'), minus: null } : GRAHA_IN_BHAVA[g][at[g] - 1];
    let vedic = PD_GRAHA_IN_BHAVA[g][at[g] - 1];
    if (at[g] === 1 && g === 'Chandra' && waningMoon) vedic = PD_WANING_MOON_RISING;
    if (at[g] === 1 && g === 'Shani' && ['exalted', 'moola', 'own'].includes(dignityOf(g, input.longitude[g]))) vedic = PD_SATURN_RISING_WELL;
    return { graha: g, points: isSeven(g) ? ashtaka.points[g][signOf(input.longitude[g])] : null, house: at[g], rashi: RASHI_NAME[signOf(input.longitude[g])], jain, vedic, verses: PD_BHAVA_VERSES[g], match: matchTone(tone(jain), tone(vedic)) };
  });

  const areas = reading.houses.map((x): AreaRow => {
    const vedic = vedicHouse(x.house, at, input, ashtaka);
    return { house: x.house, name: x.name, jain: x.verdict, vedic, match: matchTone(VALUE[x.verdict], VALUE[vedic.verdict]) };
  });

  const period = (g: ReadingGraha): PeriodRow => {
    const s = signOf(input.longitude[g]);
    const jain = DASHA_BY_RASHI[g][s];
    const vedic = g === 'Rahu' && PD_RAHU_GOOD_SIGNS.includes(s) ? PD_RAHU_GOOD_PERIOD : PD_PERIOD[g];
    return { graha: g, jain, vedic, verses: vedic.verses, match: matchTone(tone(jain), tone(vedic)), ...periodAreas(g, at, input) };
  };

  const shifts = GRAHA_KEYS.map((g): ShiftRow => ({ graha: g, whole: ((signOf(input.longitude[g]) - signOf(input.lagna) + 12) % 12) + 1, chalit: at[g] })).filter((r) => r.whole !== r.chalit);
  const set = (x: ReadingGraha[] = []) => [...x].sort().join();
  const sameFriendship = GRAHA_KEYS.every((g) => set(FRIENDS[g]?.friend) === set(PD_FRIENDS[g]?.friend) && set(FRIENDS[g]?.enemy) === set(PD_FRIENDS[g]?.enemy));
  const count = (list: { match: Match }[]) => ({
    same: list.filter((r) => r.match === 'same').length, partly: list.filter((r) => r.match === 'partly').length, different: list.filter((r) => r.match === 'different').length,
  });
  const lagnaSign = signOf(input.lagna);
  const result: Comparison = {
    grahas, areas, yogas: yogas(at, input), maha: period(reading.maha.graha), antar: period(reading.antar.graha),
    lagna: { rashi: RASHI_NAME[lagnaSign], jain: LAGNA_SIGN[lagnaSign].nature, vedic: PD_LAGNA_SIGN[lagnaSign] },
    shifts, sameFriendship, moonDiffers: vedicBenefics(input.longitude).has('Chandra') !== beneficsOf(input.longitude).has('Chandra'), ashtaka,
    strength: SEVEN.map((g) => ({ graha: g, total: input.strength[g].total, least: PD_LEAST[g] })),
    combust: GRAHA_KEYS.filter((g) => input.combust[g]), vargottama: GRAHA_KEYS.filter((g) => isVargottama(input.longitude[g])),
    tally: { grahas: count(grahas), areas: count(areas) },
  };
  cache.set(reading, result);
  return result;
}
