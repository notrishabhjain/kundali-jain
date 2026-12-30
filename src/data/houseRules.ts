// The book's special rules for each house: which arrangement it names, and what it
// says of it. Where a chart meets one, the area shows it with its page.
//
// Source: BJ-NCS pp. 295, 311, 315, 319-323, 329-339, 346-355, 364-375. Every rule was
// matched word for word with the scanned page on 2026-12-30.
// Extract: references/extracted/BJ-NCS__house_rules.md
//
// What the book says here on death, disease, the number or loss of children, and a
// spouse's or parent's harm is left out. "No marriage" (p. 349) and "no happiness from
// brothers" (p. 330) are given as effort to make, because the same pages list other
// arrangements that say the opposite.
import { b, type Bi } from './bi';
import type { ReadingGraha } from './jyotishReadings';

export interface RuleChart {
  /** House of each graha by the chalit. */
  at: Record<ReadingGraha, number>;
  /** Lord of a house, from its rashi in the birth chart. */
  lord: (house: number) => ReadingGraha;
  benefic: (g: ReadingGraha) => boolean;
  /** Full sight of a graha on a house. */
  sees: (g: ReadingGraha, house: number) => boolean;
  /** 0 = Mesha. */
  sign: (g: ReadingGraha) => number;
  dignity: (g: ReadingGraha) => string;
  /** Rashi on a house, 0 = Mesha. */
  rashi: (house: number) => number;
  name: (g: ReadingGraha) => Bi;
}
/** What was found in the chart, or null. */
type When = (c: RuleChart) => Bi | null;
export type Tone = 'good' | 'mixed' | 'care';
export interface HouseRule { house: number; page: number; tone: Tone; when: When; result: Bi }

const SEVEN: ReadingGraha[] = ['Surya', 'Chandra', 'Mangal', 'Budha', 'Guru', 'Shukra', 'Shani'];
const NODES: ReadingGraha[] = [...SEVEN, 'Rahu'];
const KENDRA = [1, 4, 7, 10];
const PLACED = [1, 4, 5, 7, 9, 10];
const say = (ok: boolean, hi: string, en: string): Bi | null => (ok ? b(hi, en) : null);
const goodIn = (c: RuleChart, h: number) => SEVEN.filter((g) => c.at[g] === h && c.benefic(g));
const badIn = (c: RuleChart, h: number) => NODES.filter((g) => c.at[g] === h && !c.benefic(g));
const goodSees = (c: RuleChart, h: number) => SEVEN.filter((g) => c.at[g] !== h && c.benefic(g) && c.sees(g, h));
const badSees = (c: RuleChart, h: number) => NODES.filter((g) => c.at[g] !== h && !c.benefic(g) && c.sees(g, h));
const names = (c: RuleChart, gs: ReadingGraha[]) => b(gs.map((g) => c.name(g).hi).join(', '), gs.map((g) => c.name(g).en).join(', '));

/** The lord of `h` stands in one of `houses`; `needBenefic` where the page asks for it. */
const L = (h: number, houses: number[], needBenefic = false): When => (c) => {
  const g = c.lord(h);
  return say(houses.includes(c.at[g]) && (!needBenefic || c.benefic(g)),
    `भाव ${h} का स्वामी ${c.name(g).hi} भाव ${c.at[g]} में है`, `${c.name(g).en}, lord of house ${h}, is in house ${c.at[g]}`);
};
const swap = (a: number, z: number): When => (c) => say(c.at[c.lord(a)] === z && c.at[c.lord(z)] === a && c.lord(a) !== c.lord(z),
  `भाव ${a} और ${z} के स्वामी एक-दूसरे के भाव में हैं`, `The lords of houses ${a} and ${z} stand in each other’s houses`);
const G = (g: ReadingGraha, houses: number[]): When => (c) => say(houses.includes(c.at[g]), `${c.name(g).hi} भाव ${c.at[g]} में है`, `${c.name(g).en} is in house ${c.at[g]}`);
const inOrSees = (g: ReadingGraha, h: number): When => (c) => say(c.at[g] === h || c.sees(g, h),
  c.at[g] === h ? `${c.name(g).hi} भाव ${h} में है` : `${c.name(g).hi} की पूर्ण दृष्टि भाव ${h} पर है`, c.at[g] === h ? `${c.name(g).en} is in house ${h}` : `${c.name(g).en} looks fully at house ${h}`);
const beneficTouches = (h: number, how: 'in' | 'sees' | 'both'): When => (c) => {
  const gs = [...(how !== 'sees' ? goodIn(c, h) : []), ...(how !== 'in' ? goodSees(c, h) : [])];
  const n = names(c, gs);
  return say(gs.length > 0, `शुभ ग्रह (${n.hi}) भाव ${h} ${how === 'in' ? 'में हैं' : how === 'sees' ? 'को देखते हैं' : 'में हैं या उसे देखते हैं'}`,
    `Benefics (${n.en}) ${how === 'in' ? 'are in' : how === 'sees' ? 'look at' : 'are in or look at'} house ${h}`);
};
const holds = (h: number, kind: 'good' | 'bad' | 'both'): When => (c) => {
  const g = goodIn(c, h), m = badIn(c, h);
  const ok = kind === 'good' ? g.length > 0 && !m.length : kind === 'bad' ? m.length > 0 && !g.length : g.length > 0 && m.length > 0;
  const n = names(c, [...g, ...m]);
  return say(ok, `भाव ${h} में ${kind === 'good' ? 'केवल शुभ' : kind === 'bad' ? 'केवल पाप' : 'शुभ और पाप दोनों'} ग्रह हैं (${n.hi})`,
    `House ${h} holds ${kind === 'good' ? 'only benefics' : kind === 'bad' ? 'only malefics' : 'both kinds of graha'} (${n.en})`);
};
/** The lord of `h` is another graha standing beside `g`. */
const beside = (h: number, g: ReadingGraha): When => (c) => say(c.lord(h) !== g && c.at[c.lord(h)] === c.at[g],
  `भाव ${h} का स्वामी ${c.name(c.lord(h)).hi} ${c.name(g).hi} के साथ है`, `${c.name(c.lord(h)).en}, lord of house ${h}, is with ${c.name(g).en}`);
/** Lords of two of the listed pairs of houses stand together in one of `houses`. */
const pairIn = (pairs: string, houses: number[], hi: string, en: string): When => (c) => {
  for (const p of pairs.split(' ')) {
    const [x, y] = p.split('-').map(Number);
    const gx = c.lord(x), gy = c.lord(y);
    if (gx !== gy && c.at[gx] === c.at[gy] && houses.includes(c.at[gx])) {
      return b(`भाव ${x} और ${y} के स्वामी भाव ${c.at[gx]} में साथ हैं: ${hi}`, `The lords of houses ${x} and ${y} are together in house ${c.at[gx]}: ${en}`);
    }
  }
  return null;
};
const all = (...ws: When[]): When => (c) => {
  const f = ws.map((w) => w(c));
  return f.every(Boolean) ? b(f.map((x) => x!.hi).join('; '), f.map((x) => x!.en).join('; ')) : null;
};
const any = (...ws: When[]): When => (c) => ws.map((w) => w(c)).find(Boolean) ?? null;
/** Joins a condition with a silent test, whose words are not needed. */
const only = (w: When, t: (c: RuleChart) => boolean): When => (c) => (t(c) ? w(c) : null);

const r = (house: number, page: number, tone: Tone, when: When, hi: string, en: string): HouseRule => ({ house, page, tone, when, result: b(hi, en) });

export const HOUSE_RULES: HouseRule[] = [
  // ── 1. Self ────────────────────────────────────────────────────────────────
  r(1, 319, 'good', L(1, [1]), 'आप बलवान और परिश्रमी हैं, और भूमि से जुड़े हैं', 'You are strong and hard-working, with a tie to land'),
  r(1, 319, 'good', L(1, [2]), 'आप अच्छे काम में लगे, नेतृत्व करने वाले और कृतज्ञ हैं', 'You do good work, lead others and are grateful'),
  r(1, 319, 'good', L(1, [3]), 'आप धार्मिक, दानी और साहसी हैं, और समाज में आदर पाते हैं', 'You are religious, giving and brave, and respected in society'),
  r(1, 320, 'good', L(1, [5]), 'आप त्यागी, विनीत और विद्वान हैं, और प्रतिष्ठा पाते हैं', 'You are selfless, humble and learned, and earn a good name'),
  r(1, 320, 'good', L(1, [7]), 'आप तेजस्वी और शीलवान हैं', 'You have presence and good conduct'),
  r(1, 320, 'good', L(1, [9]), 'आप पुण्यवान, पराक्रमी, स्वाभिमानी और व्रत पालने वाले हैं', 'You are meritorious, bold, self-respecting and keep your vows'),
  r(1, 320, 'good', L(1, [10]), 'आप विद्वान और सुशील हैं, गुरुजनों की सेवा करते हैं और शासन से लाभ पाते हैं', 'You are learned and courteous, serve your elders and gain through the state'),
  r(1, 320, 'good', L(1, [11]), 'आप सुखी, प्रसिद्ध, बली और परिश्रमी हैं', 'You are content, well known, strong and hard-working'),
  r(1, 320, 'mixed', L(1, [12]), 'आप प्रसन्नचित्त हैं और प्रवास करते हैं; कठोर और व्यर्थ बोलने से बचें', 'You are cheerful and live away from home; avoid harsh and idle talk'),
  r(1, 335, 'good', only((c) => { const g = c.lord(1); return b(`लग्न का स्वामी ${c.name(g).hi} उच्च या अपनी राशि में है`, `${c.name(g).en}, lord of the rising sign, is exalted or in its own sign`); }, (c) => ['exalted', 'own', 'moola'].includes(c.dignity(c.lord(1)))), 'आप सुखी हैं', 'You are content'),
  r(1, 335, 'good', (c) => { const l = c.lord(1); const gs = SEVEN.filter((g) => g !== l && c.benefic(g) && (c.at[g] === c.at[l] || c.sees(g, c.at[l]))); const n = names(c, gs); return say(gs.length > 0, `लग्न के स्वामी ${c.name(l).hi} पर शुभ ग्रह का साथ या दृष्टि है (${n.hi})`, `${c.name(l).en}, lord of the rising sign, is with or seen by a benefic (${n.en})`); }, 'सुख का योग है', 'This is an arrangement for contentment'),
  r(1, 334, 'care', (c) => { const hit = (h: number) => badIn(c, h).length + badSees(c, h).length > 0; const lordHit = (l: ReadingGraha) => NODES.some((g) => g !== l && !c.benefic(g) && (c.at[g] === c.at[l] || c.sees(g, c.at[l]))); return say(lordHit(c.lord(1)) && lordHit(c.lord(4)) && hit(1) && hit(4), 'भाव 1 और 4 तथा दोनों के स्वामी पाप ग्रहों से प्रभावित हैं', 'Houses 1 and 4 and both their lords are touched by malefics'); }, 'मन जल्दी दुखी होता है; नियमित सामायिक से उसे सँभालें', 'The mind is easily saddened; steady it with regular samayik'),

  // ── 2. Wealth and speech ───────────────────────────────────────────────────
  r(2, 320, 'good', pairIn('9-11 9-10 9-4 9-5 9-1 9-2 10-11 10-4 10-1 10-5 10-2 11-2 11-4 11-1 11-5 1-2 1-4 1-5 2-4 2-5 4-5', [2, 4, 5, 7], 'पुस्तक के 21 धनी योगों में से एक', 'one of the book’s 21 yogas of wealth'), 'धन का पूरा योग है', 'A full yoga of wealth'),
  r(2, 321, 'care', pairIn('6-2 6-1 6-4 12-4 12-2 12-1 6-10 12-10 6-5 6-7 12-5 12-7 6-9 12-9 6-3 12-3 6-11 12-11 6-8 12-8 6-12', [2], 'पुस्तक के 21 दारिद्र्य योगों में से एक', 'one of the book’s 21 yogas of want'), 'धन टिकने में कठिनाई है; उधार से बचें और बचत का नियम रखें', 'Money is hard to hold; avoid debt and save by rule'),
  r(2, 329, 'good', L(2, [1], true), 'आप धनी, प्रसिद्ध और सुखी हैं', 'You are well off, well known and content'),
  r(2, 329, 'good', L(2, [2], true), 'आप धनवान, धर्मात्मा और दानी हैं, और व्यापार से कमाते हैं', 'You are well off, religious and giving, and earn by trade'),
  r(2, 329, 'good', L(2, [4], true), 'आप सत्यवादी, दयालु और परिश्रमी हैं; घर और व्यापार से लाभ है', 'You are truthful, kind and hard-working, and gain by house and trade'),
  r(2, 329, 'good', L(2, [6], true), 'आप धन जोड़ने में लगे हैं; भूमि, खेती या सेवा के काम से लाभ है', 'You save with care and gain by land, farming or service'),
  r(2, 329, 'good', L(2, [11], true), 'आप प्रसिद्ध व्यापारी, धनी और भाग्यशाली हैं', 'You are a known trader, well off and fortunate'),
  r(2, 329, 'care', L(2, [12], true), 'धन कम टिकता है और प्रवास होता है', 'Little money stays and you live away from home'),
  r(2, 322, 'good', beside2('Chandra', 'Guru'), 'आप धनी हैं', 'You are well off'),
  r(2, 322, 'good', only(G('Rahu', [1, 2, 3, 4, 5, 6, 8, 9, 11, 12]), (c) => [0, 1, 2, 3, 4, 5, 7, 11].includes(c.sign('Rahu'))), 'धन का सहायक योग है; यह लगभग आधी कुण्डलियों में मिलता है', 'A supporting yoga of wealth; about half of all charts have it'),
  r(2, 311, 'good', all(L(9, [2]), L(2, [9]), L(1, PLACED)), 'खड्ग योग: आप बुद्धिमान, शास्त्रज्ञ, कृतज्ञ और वैभव वाले हैं', 'Khadga yoga: you are wise, read in the texts, grateful and prosperous'),
  r(2, 315, 'good', all(G('Guru', [5]), G('Chandra', [3]), G('Surya', [9])), 'कुबेर योग: बहुत धन का योग है', 'Kubera yoga: an arrangement for great wealth'),

  // ── 3. Siblings and courage ────────────────────────────────────────────────
  r(3, 330, 'good', beneficTouches(3, 'both'), 'भाई-बहन का सुख है', 'You have happiness from siblings'),
  r(3, 330, 'good', only((c) => b(`भाव 3 का स्वामी ${c.name(c.lord(3)).hi} उच्च राशि में है`, `${c.name(c.lord(3)).en}, lord of house 3, is exalted`), (c) => c.dignity(c.lord(3)) === 'exalted'), 'भाई-बहन का सुख है', 'You have happiness from siblings'),
  r(3, 331, 'good', only(L(3, KENDRA), (c) => goodIn(c, c.at[c.lord(3)]).some((g) => g !== c.lord(3))), 'शुभ ग्रह के साथ होने से भाइयों का सुख है', 'With a benefic beside it, you have happiness from brothers'),
  r(3, 330, 'care', only(any(L(3, [3, 6, 12]), G('Mangal', [3, 6, 12])), (c) => { const f = (g: ReadingGraha) => [3, 6, 12].includes(c.at[g]) && !goodSees(c, c.at[g]).length; return f(c.lord(3)) || f('Mangal'); }), 'भाई-बहन से सहयोग कम मिलता है; सम्बन्ध आपको बनाना होता है', 'Siblings help less; the bond is yours to build'),
  r(3, 332, 'care', all(G('Shani', [3]), G('Rahu', [3])), 'भाई-बहन का सुख कम है', 'Happiness from siblings is less'),
  r(3, 332, 'good', beside(3, 'Surya'), 'आप वीर हैं', 'You are brave'),
  r(3, 332, 'good', beside(3, 'Chandra'), 'आप में मानसिक धैर्य है', 'You have a patient mind'),
  r(3, 332, 'good', beside(3, 'Budha'), 'आपका साहस सात्त्विक है', 'Your courage is calm and clean'),
  r(3, 332, 'good', beside(3, 'Guru'), 'आप धीर और गुणी हैं', 'You are steady and have good qualities'),
  r(3, 334, 'good', L(3, [5]), 'आप बुद्धिमान हैं और मित्रों की सहायता करते हैं', 'You are intelligent and help your friends'),
  r(3, 334, 'care', L(3, [12]), 'आप बान्धवों से दूर रहते हैं; मित्रों से विरोध बढ़ने न दें', 'You live away from relatives; do not let quarrels with friends grow'),

  // ── 4. Home, mother, peace ─────────────────────────────────────────────────
  r(4, 334, 'good', beneficTouches(4, 'both'), 'मकान का सुख है और विद्या के साथ विनय है (पृ. 336)', 'You have the comfort of a home, and learning with humility (p. 336)'),
  r(4, 334, 'good', inOrSees('Mangal', 4), 'पक्के मकान का योग है', 'An arrangement for a solid house'),
  r(4, 334, 'good', inOrSees('Shani', 4), 'सीमेंट और लोहे के मकान का योग है', 'An arrangement for a house of cement and iron'),
  r(4, 335, 'good', swap(1, 4), 'घर का लाभ है', 'You gain a house'),
  r(4, 335, 'good', all(L(2, [4]), L(11, [4]), L(4, [10, 11])), 'धन सहित घर मिलता है', 'A house comes with wealth'),
  r(4, 338, 'good', L(4, [4]), 'आप अपने धर्म में लगे, कर्तव्यनिष्ठ और सुखी हैं; विद्या में रुचि है', 'You keep to your dharma, do your duty and are content; you care for learning'),
  r(4, 338, 'care', L(4, [8]), 'अपना घर बनने में कठिनाई है', 'A home of your own comes with difficulty'),
  r(4, 338, 'care', L(4, [12]), 'दूसरे के घर में या घर से दूर रहना होता है', 'You live in another’s house or away from home'),
  r(4, 339, 'good', L(4, [9]), 'आप विद्वान, पिता के भक्त और धर्मात्मा हैं; तीर्थों की यात्रा करते हैं', 'You are learned, devoted to your father and religious, and travel to tirthas'),
  r(4, 337, 'good', only(G('Budha', PLACED), (c) => c.sign('Budha') === 5), 'बुध कन्या राशि में है: विद्या, वाहन और सम्पत्ति मिलती है', 'Mercury is in Kanya: learning, vehicles and property come to you'),
  r(4, 335, 'care', (c) => { const l = c.lord(4); const gs = NODES.filter((g) => g !== l && !c.benefic(g) && c.at[g] === c.at[l]); const n = names(c, gs); return say(gs.length > 0, `भाव 4 का स्वामी ${c.name(l).hi} पाप ग्रह के साथ है (${n.hi})`, `${c.name(l).en}, lord of house 4, is with a malefic (${n.en})`); }, 'धन होते हुए भी मन को सुख कम लगता है', 'Even with money the mind feels less at ease'),

  // ── 5. Intellect ───────────────────────────────────────────────────────────
  r(5, 339, 'good', (c) => say(c.sign('Budha') === 5, 'बुध अपनी उच्च राशि कन्या में है', 'Mercury is in Kanya, its sign of exaltation'), 'आप समझदार, बुद्धिमान और विद्वान हैं', 'You are sensible, intelligent and learned'),
  r(5, 339, 'good', G('Budha', [5]), 'आप समझदार, बुद्धिमान और विद्वान हैं', 'You are sensible, intelligent and learned'),
  r(5, 339, 'good', L(5, KENDRA), 'आपकी स्मरण-शक्ति प्रबल है', 'Your memory is strong'),
  r(5, 339, 'good', any(L(10, [1]), L(11, [11])), 'आप में कविता और लेखन की प्रतिभा है', 'You have a gift for poetry and writing'),
  r(5, 339, 'good', any(L(5, [10, 11]), only(L(5, PLACED), (c) => ['own', 'moola', 'friend', 'exalted'].includes(c.dignity(c.lord(5))))), 'आप संस्कृत और शास्त्र सीखने में समर्थ हैं', 'You have an aptitude for Sanskrit and the texts'),
  r(5, 339, 'care', only(all(G('Shani', [5]), G('Rahu', [5]), G('Budha', [12])), (c) => !goodSees(c, 5).length && NODES.some((g) => g !== c.lord(5) && !c.benefic(g) && c.sees(g, c.at[c.lord(5)]))), 'याद रखने में मेहनत लगती है; लिखकर और दोहराकर पढ़ें', 'Remembering takes work; study by writing and repeating'),
  r(5, 346, 'good', swap(4, 5), 'आपकी बुद्धि तीव्र है और आप नई बातें खोजते हैं', 'You have a sharp mind and find new things'),
  r(5, 346, 'care', (c) => { const l = c.lord(5), s = c.lord(6); return say(c.at[l] === 6 || (l !== s && c.at[l] === c.at[s]), `भाव 5 का स्वामी ${c.name(l).hi} छठे भाव या उसके स्वामी के साथ है`, `${c.name(l).en}, lord of house 5, is in the sixth house or with its lord`); }, 'प्रतिभा विवाद और चिन्ता में दब जाती है; पढ़ाई को इनसे अलग रखें', 'Talent gets buried in disputes and worry; keep study apart from them'),
  r(5, 346, 'good', L(5, [1]), 'आप शास्त्र और संगीत के जानकार, विचारक और चतुर हैं', 'You know the texts and music, think well and are quick'),
  r(5, 346, 'good', L(5, [5]), 'आप विद्वान, चतुर और समाज में मान्य हैं', 'You are learned, quick and respected'),
  r(5, 347, 'good', L(5, [9]), 'आप विद्वान और संगीतप्रिय हैं, और आसानी से समझते हैं', 'You are learned, love music and grasp things easily'),
  r(5, 347, 'good', L(5, [11]), 'आप कलाविद् और सत्कर्म में लगे हैं', 'You know the arts and do good work'),

  // ── 6. Opposition, service ─────────────────────────────────────────────────
  r(6, 295, 'mixed', L(12, [2, 4, 5, 9, 10]), 'नौकरी का योग है', 'An arrangement for a job in service'),
  r(6, 295, 'good', (c) => say([3, 6, 11].every((h) => ['Surya', 'Mangal', 'Shani'].includes(c.lord(h))) && SEVEN.some((g) => [3, 6, 11].includes(c.at[g]) && ['own', 'moola'].includes(c.dignity(g))), 'भाव 3, 6 और 11 पाप राशियों के हैं और वहाँ अपनी राशि का ग्रह है', 'Houses 3, 6 and 11 have malefic signs and hold a graha in its own sign'), 'पुलिस या सुरक्षा सेवा में अधिकारी होने का योग है', 'An arrangement for an officer in police or security'),
  r(6, 347, 'good', (c) => { const gs = badIn(c, 6); const n = names(c, gs); return say(gs.length > 0, `पाप ग्रह भाव 6 में है (${n.hi})`, `A malefic is in house 6 (${n.en})`); }, 'छठे भाव में यह प्रायः शुभ है', 'In the sixth house this is usually good'),
  r(6, 347, 'care', L(6, [6]), 'विरोध अपने ही लोगों से आता है', 'Opposition comes from your own people'),
  r(6, 347, 'care', only(L(5, [6, 12]), (c) => c.lord(1) !== c.lord(5) && c.sees(c.lord(1), c.at[c.lord(5)])), 'विरोधियों से परेशानी होती है; झगड़े को लम्बा न करें', 'Opponents trouble you; do not prolong a quarrel'),
  r(6, 347, 'good', only(any(G('Rahu', [6]), G('Shani', [6]), G('Mangal', [6])), (c) => goodSees(c, 6).length > 0), 'शुभ ग्रह की दृष्टि भी है: आप विरोध पर विजय पाते हैं', 'A benefic looks on as well: you overcome opposition'),
  r(6, 349, 'mixed', L(6, [1]), 'मध्य आयु में आप परिश्रमी हैं और विरोध पर विजय पाते हैं; आलस्य और चंचलता से बचें', 'In middle age you work hard and overcome opposition; guard against laziness and restlessness'),
  r(6, 349, 'care', L(6, [3]), 'आप संग्रह करते हैं; कुटुम्बियों से मनमुटाव न बढ़ाएँ', 'You store things up; do not let ill feeling with family grow'),
  r(6, 349, 'good', L(6, [9]), 'आप सम्मान पाते हैं, धर्मात्मा हैं और आपके मित्र अच्छे हैं', 'You are respected and religious and have good friends'),
  r(6, 349, 'good', L(6, [10], true), 'आप बलवान, साहसी और ऐश्वर्य वाले हैं', 'You are strong, brave and prosperous'),
  r(6, 349, 'mixed', L(6, [11]), 'व्यापार से लाभ है, पर विरोधियों से कष्ट भी', 'You gain by trade, with some trouble from opponents'),
  r(6, 349, 'mixed', L(6, [12]), 'आप व्यापार से कमाते हैं, पर मन दुखी रहता है', 'You earn by trade, though the mind stays troubled'),

  // ── 7. Marriage and partnership ────────────────────────────────────────────
  r(7, 350, 'good', any(L(7, [1]), only(L(7, [11]), (c) => goodIn(c, 11).some((g) => g !== c.lord(7)))), 'विवाह का योग है', 'An arrangement for marriage'),
  r(7, 350, 'good', (c) => say([1, 5, 6].includes(c.sign('Shukra')), 'शुक्र अपनी या कन्या राशि में है', 'Venus is in its own sign or in Kanya'), 'विवाह का योग है', 'An arrangement for marriage'),
  r(7, 350, 'good', all(L(2, PLACED), L(7, PLACED)), 'विवाह का योग है', 'An arrangement for marriage'),
  r(7, 351, 'good', any(L(1, [1, 2, 7]), L(7, [2])), 'विवाह का योग है', 'An arrangement for marriage'),
  r(7, 351, 'good', any(G('Chandra', [7]), G('Shukra', [7])), 'विवाह का योग है', 'An arrangement for marriage'),
  r(7, 353, 'mixed', only(G('Shukra', [2]), (c) => c.lord(2) !== 'Mangal' && c.at[c.lord(2)] === c.at.Mangal), 'और भाव 2 का स्वामी मंगल के साथ है: पुस्तक विवाह 27वें वर्ष में, दूसरे मत से 22 या 23 में बताती है', 'And the lord of house 2 is with Mars: the book puts marriage in the 27th year, or by another view at 22 or 23'),
  r(7, 353, 'mixed', all(G('Shukra', [3]), L(7, [9])), 'पुस्तक विवाह 27वें या 30वें वर्ष में बताती है', 'The book puts marriage in the 27th or 30th year'),
  r(7, 354, 'care', (c) => say(badIn(c, 7).length > 0 && badIn(c, 2).length > 0, 'भाव 7 और भाव 2, दोनों में पाप ग्रह हैं', 'Both house 7 and house 2 hold malefics'), 'विवाह में देर का संकेत है', 'This points to a late marriage'),
  r(7, 349, 'care', (c) => { const l = c.lord(7); return say(([6, 8, 12].includes(c.at[l]) && !goodIn(c, c.at[l]).some((g) => g !== l)) || c.dignity(l) === 'debilitated', `भाव 7 का स्वामी ${c.name(l).hi} नीच राशि में या भाव 6, 8, 12 में बिना शुभ साथ के है`, `${c.name(l).en}, lord of house 7, is debilitated, or in house 6, 8 or 12 with no benefic beside it`); }, 'विवाह या साझेदारी में रुकावट और अधिक प्रयास का संकेत है', 'This points to obstacles and more effort in marriage or partnership'),
  r(7, 355, 'good', L(7, [7], true), 'आप शीलवान और सुखी हैं और कुटुम्ब भरा-पूरा है', 'You have good conduct, contentment and a full family'),
  r(7, 355, 'good', L(7, [11], true), 'आप गुणवान, दयालु और धनी हैं', 'You have good qualities, kindness and means'),
  r(7, 323, 'good', only(L(7, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]), (c) => c.lord(2) !== c.lord(7) && c.at[c.lord(2)] === c.at[c.lord(7)] && c.sees('Shukra', c.at[c.lord(7)])), 'भाव 2 का स्वामी साथ है और शुक्र देखता है: ससुराल से सहयोग का योग है', 'The lord of house 2 is with it and Venus looks on: support comes from in-laws'),

  // ── 8. Hidden matters ──────────────────────────────────────────────────────
  r(8, 364, 'mixed', L(8, [1]), 'आप सहनशील हैं और शासन से धन पाते हैं, पर मन दुखी रहता है', 'You are patient and gain money through the state, though the mind stays troubled'),
  r(8, 365, 'care', L(8, [2]), 'अभिमान दुख लाता है; वाणी में विनय रखें', 'Pride brings sorrow; keep your speech humble'),
  r(8, 365, 'care', L(8, [3]), 'सुख कम लगता है; बन्धुओं से विरोध न बढ़ाएँ', 'Ease feels short; do not let quarrels with kin grow'),
  r(8, 365, 'good', L(8, [5]), 'आप मेधावी हैं', 'You are bright'),
  r(8, 365, 'care', L(8, [6]), 'जीवन में कई उतार-चढ़ाव आते हैं और विरोधी परेशान करते हैं', 'Life has many ups and downs, and opponents trouble you'),
  r(8, 365, 'care', L(8, [7]), 'दाम्पत्य में कलह की प्रवृत्ति है; पहले सुनें, फिर बोलें', 'There is a pull towards quarrels in marriage; listen first, then speak'),
  r(8, 365, 'good', L(8, [8]), 'आप व्यवसाय करने वाले हैं', 'You are a person of business'),
  r(8, 365, 'mixed', L(8, [10]), 'आप शासन या बड़ी संस्था की सेवा करते हैं; आलस्य से बचें', 'You serve the state or a large body; guard against laziness'),
  r(8, 365, 'mixed', L(8, [11], true), 'आरम्भ कठिन है, मध्य और अन्तिम अवस्था सुखी; आप अच्छे काम में लगे हैं', 'The early years are hard, the middle and later ones content; you do good work'),
  r(8, 320, 'mixed', L(1, [8]), 'आप धन जोड़ते हैं', 'You save money'),
  r(8, 329, 'mixed', L(2, [8], true), 'आप भाग्यशाली और परोपकारी हैं; केवल भाग्य के भरोसे न रहें', 'You are fortunate and help others; do not rely on luck alone'),
  r(8, 370, 'good', swap(6, 8), 'आप प्रतापी हैं', 'You have a commanding presence'),

  // ── 9. Fortune and dharma ──────────────────────────────────────────────────
  r(9, 365, 'mixed', L(11, [9]), 'नौकरी का योग है', 'An arrangement for a job in service'),
  r(9, 365, 'good', only(L(2, [11]), (c) => c.lord(10) !== c.lord(2) && (c.at[c.lord(10)] === 11 || c.sees(c.lord(10), 11))), 'भाव 10 का स्वामी भी साथ है या देखता है: आप भाग्यवान हैं', 'The lord of house 10 is with it or looks on: you are fortunate'),
  r(9, 365, 'good', only(L(9, [2]), (c) => c.lord(10) !== c.lord(9) && (c.at[c.lord(10)] === 2 || c.sees(c.lord(10), 2))), 'भाव 10 का स्वामी भी साथ है या देखता है: आप भाग्यवान हैं', 'The lord of house 10 is with it or looks on: you are fortunate'),
  r(9, 365, 'good', L(9, [1]), 'आप भाग्यवान हैं', 'You are fortunate'),
  r(9, 365, 'care', only(L(9, [6, 8, 12]), (c) => c.dignity(c.lord(9)) === 'enemy'), 'और वह शत्रु राशि में है: भाग्य से पहले पुरुषार्थ फल देता है', 'And it is in an unfriendly sign: effort brings results before luck does'),
  r(9, 366, 'good', any(L(7, [3, 6, 7, 10, 11]), G('Shukra', [3, 6, 7, 10, 11])), 'विवाह के बाद भाग्य बढ़ने का योग है; यह आधे से अधिक कुण्डलियों में मिलता है', 'Fortune rises after marriage; more than half of all charts have this'),
  r(9, 367, 'good', any(only(beneficTouches(9, 'both'), () => true), (c) => { const l = c.lord(9); return say(c.at[l] === 9 || c.sees(l, 9), `भाव 9 का स्वामी ${c.name(l).hi} वहीं है या उसे देखता है`, `${c.name(l).en}, lord of house 9, is there or looks at it`); }), 'आप भाग्यशाली हैं', 'You are fortunate'),
  r(9, 367, 'good', (c) => { const g = (['Surya', 'Mangal', 'Shani'] as ReadingGraha[]).find((x) => c.at[x] === 9 && ['exalted', 'friend'].includes(c.dignity(x))); return g ? b(`${c.name(g).hi} भाव 9 में उच्च या मित्र राशि में है`, `${c.name(g).en} is in house 9, exalted or in a friendly sign`) : null; }, 'भाग्य निरन्तर साथ देता है', 'Fortune stays with you'),
  r(9, 369, 'good', L(9, [4]), 'आप विद्वान, दानी और उद्योगी हैं और मित्रों को सुख देते हैं', 'You are learned, giving and active, and bring happiness to friends'),
  r(9, 369, 'good', L(9, [9]), 'आप भाग्यवान, दानी, श्रद्धालु और सेवा में लगे हैं', 'You are fortunate, giving, full of faith and given to service'),
  r(9, 369, 'good', L(9, [10]), 'आप कठिन काम में भी सफल होते हैं और प्रतिष्ठा पाते हैं', 'You succeed even at hard work and earn a good name'),
  r(9, 369, 'good', L(9, [12]), 'आप विदेश में मान पाते हैं, कला जानते हैं और सेवा से प्रसिद्ध होते हैं', 'You are respected abroad, know the arts and become known by service'),

  // ── 10. Work ───────────────────────────────────────────────────────────────
  r(10, 369, 'good', any(G('Budha', [10]), L(1, [10]), (c) => say(c.lord(1) !== c.lord(10) && c.at[c.lord(1)] === c.at[c.lord(10)], 'भाव 1 और 10 के स्वामी साथ हैं', 'The lords of houses 1 and 10 are together'), only(L(10, PLACED), (c) => goodSees(c, c.at[c.lord(10)]).some((g) => g !== c.lord(10)))), 'व्यापार आपके अनुकूल है', 'Trade suits you'),
  r(10, 369, 'care', L(10, [3, 8, 12]), 'मन चंचल रहने से काम अधूरा रहता है; एक समय एक काम करें', 'A restless mind leaves work unfinished; do one thing at a time'),
  r(10, 369, 'good', any(swap(10, 11), swap(9, 10)), 'आप प्रतापी, अधिकारी और लोगों में मान्य हैं', 'You have presence and authority, and people respect you'),
  r(10, 369, 'care', (c) => say((['Budha', 'Guru', 'Shukra'] as ReadingGraha[]).every((g) => [6, 8, 12].includes(c.at[g]) && NODES.some((m) => m !== g && !c.benefic(m) && c.sees(m, c.at[g]))), 'बुध, गुरु और शुक्र भाव 6, 8 या 12 में हैं और पाप ग्रह उन्हें देखते हैं', 'Mercury, Jupiter and Venus are in houses 6, 8 or 12 and malefics look at them'), 'काम बार-बार रुकते हैं; छोटे लक्ष्य और धैर्य रखें', 'Work stalls again and again; keep small goals and patience'),
  r(10, 370, 'good', all(G('Guru', [5]), G('Chandra', [10])), 'आप बुद्धिमान हैं; अधिकार या तप, दोनों की क्षमता है', 'You are intelligent, with a capacity for authority or for austerity'),
  r(10, 370, 'good', all(L(10, [10]), G('Budha', [10]), G('Guru', [10])), 'आप पुण्य के काम करते हैं', 'You do works of merit'),
  r(10, 371, 'good', (c) => { const gs = goodIn(c, 10); const n = names(c, gs); return say(gs.length > 1, `भाव 10 में दो या अधिक शुभ ग्रह हैं (${n.hi})`, `House 10 holds two or more benefics (${n.en})`); }, 'आप अनेक पुण्य कार्य करते हैं', 'You do many works of merit'),
  r(10, 372, 'good', L(10, [10]), 'आप शासन में मान्य, मुखिया, लेखक और कार्यकुशल हैं', 'You are respected by the state, a leader, a writer and good at your work'),
  r(10, 372, 'good', L(10, [11]), 'आप उद्योगी हैं और व्यापार में बहुत निपुण हैं', 'You are enterprising and very skilled in trade'),

  // ── 11. Gains ──────────────────────────────────────────────────────────────
  r(11, 373, 'good', holds(11, 'good'), 'धन न्याय के मार्ग से आता है', 'Money comes by just means'),
  r(11, 373, 'care', holds(11, 'bad'), 'लाभ में अन्याय के मार्ग का खिंचाव है; अचौर्य का नियम कसकर रखें', 'Gain has a pull towards unjust means; hold firmly to the vow of not stealing'),
  r(11, 373, 'mixed', holds(11, 'both'), 'लाभ के दोनों मार्ग सामने आते हैं; न्याय वाला चुनें', 'Both kinds of gain come before you; choose the just one'),
  r(11, 373, 'good', beneficTouches(11, 'sees'), 'लाभ का योग है', 'An arrangement for gain'),
  r(11, 373, 'care', (c) => { const gs = badSees(c, 11); const n = names(c, gs); return say(gs.length > 0, `पाप ग्रह भाव 11 को देखते हैं (${n.hi})`, `Malefics look at house 11 (${n.en})`); }, 'कुछ हानि भी होती है; जोखिम सीमित रखें', 'There is some loss as well; limit your risks'),
  r(11, 373, 'good', L(11, PLACED), 'धन का अच्छा लाभ है', 'Your gains are good'),
  r(11, 373, 'good', any(swap(9, 11), all(L(11, [10], true), L(10, [9]))), 'प्रचुर सम्पत्ति का योग है', 'An arrangement for ample property'),
  r(11, 374, 'good', L(11, [3]), 'आप सबके प्रिय हैं और कुल में नाम पाते हैं', 'You are liked by all and make a name in your family'),
  r(11, 374, 'good', L(11, [4]), 'आप समय की गति पहचानते हैं और धर्म में लगे हैं', 'You read the times well and keep to dharma'),
  r(11, 374, 'good', L(11, [9]), 'आप ज्ञानवान, शास्त्रज्ञ और श्रद्धालु हैं', 'You are knowing, read in the texts and full of faith'),
  r(11, 374, 'good', L(11, [10]), 'आप उद्योगी और समाज में मान्य हैं और सार्वजनिक काम में भाग लेते हैं', 'You are enterprising and respected, and take part in public work'),
  r(11, 374, 'good', L(11, [11]), 'आप सुशील, हँसमुख और मिलनसार हैं', 'You are courteous, cheerful and friendly'),

  // ── 12. Spending, distance, letting go ─────────────────────────────────────
  r(12, 374, 'good', holds(12, 'good'), 'धन अच्छे मार्ग में खर्च होता है', 'Money is spent on good things'),
  r(12, 374, 'care', holds(12, 'bad'), 'धन व्यर्थ कामों में जाने का खिंचाव है; दान का हिस्सा पहले निकालें', 'Money is drawn to worthless things; set your share for giving aside first'),
  r(12, 374, 'mixed', holds(12, 'both'), 'धन अच्छे और व्यर्थ, दोनों कामों में जाता है', 'Money goes to both good and worthless things'),
  r(12, 374, 'mixed', all(G('Surya', [12]), G('Rahu', [12]), G('Shukra', [12])), 'शासन से जुड़े काम में धन खर्च होता है', 'Money is spent on dealings with the state'),
  r(12, 374, 'mixed', G('Guru', [12]), 'कर और ब्याज में धन जाता है', 'Money goes on tax and interest'),
  r(12, 374, 'care', all(G('Shani', [12]), G('Mangal', [12])), 'भाई के कारण खर्च होता है', 'A brother is a cause of expense'),
  r(12, 375, 'mixed', L(12, [1]), 'आप बहुत यात्रा करते हैं, मधुर बोलते हैं और खुलकर खर्च करते हैं', 'You travel much, speak sweetly and spend freely'),
  r(12, 375, 'mixed', L(12, [3]), 'आप परिश्रमी व्यवसायी हैं और प्रवास करते हैं; धन कम टिकता है', 'You are a hard-working trader who lives away; little money stays'),
  r(12, 375, 'care', L(12, [4]), 'आप अच्छे काम करते हैं, पर आर्थिक संकट आता है', 'You do good work, but money troubles come'),
  r(12, 375, 'mixed', L(12, [9]), 'आप तीर्थयात्रा करते हैं और दानी हैं; आलस्य से बचें', 'You go on pilgrimage and give freely; guard against laziness'),
  r(12, 375, 'good', L(12, [10]), 'आप पवित्र आचरण वाले हैं और जीवन सफलता से बिताते हैं', 'You are clean in conduct and live your life with success'),
  r(12, 375, 'good', L(12, [11]), 'आप दानी, सत्यवादी और मान्य हैं', 'You are giving, truthful and respected'),
];

function beside2(a: ReadingGraha, z: ReadingGraha): When {
  return (c) => say(c.at[a] === c.at[z], `${c.name(a).hi} और ${c.name(z).hi} भाव ${c.at[a]} में साथ हैं`, `${c.name(a).en} and ${c.name(z).en} are together in house ${c.at[a]}`);
}

export interface RuleHit { page: number; tone: Tone; why: Bi; result: Bi }
/** The rules of one house that this chart meets, in the book's order of tone. */
export function houseRulesFor(house: number, chart: RuleChart): RuleHit[] {
  const seen = new Set<string>();
  const order: Tone[] = ['good', 'mixed', 'care'];
  return HOUSE_RULES.filter((x) => x.house === house)
    .map((x) => ({ page: x.page, tone: x.tone, why: x.when(chart), result: x.result }))
    .filter((x): x is RuleHit => x.why !== null)
    // Two rules on one page often say the same thing; the first is enough.
    .filter((x) => !seen.has(x.result.hi) && !!seen.add(x.result.hi))
    .sort((a, z) => order.indexOf(a.tone) - order.indexOf(z.tone));
}
