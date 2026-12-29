// Where each thing on screen can be checked: the links behind every source icon.
//
// Every address here was opened and read before it was added, except the two
// marked `note`, which lead to this project's own working notes.
// Source: references/sources.md
import type { Bi, ReadingGraha } from './jyotishReadings';

const b = (hi: string, en: string): Bi => ({ hi, en });

export type SourceKind = 'book' | 'web' | 'code' | 'note';
export interface SourceLink { kind: SourceKind; title: Bi; where: Bi; url: string }

const REPO = 'https://github.com/notrishabhjain/kundali-jain/blob/main/';

/** Bharatiya Jyotish: printed page -> page of the scan on jainqq.org. The two
 *  drift apart by 17 or 18, so each page used is listed. */
const BJ_SCAN: Record<number, number> = {
  114: 131, 116: 133, 117: 134, 119: 136, 121: 138, 122: 139, 123: 140, 177: 195, 178: 196, 179: 197, 180: 198, 181: 199, 195: 213, 198: 216, 199: 217, 200: 218,
  254: 271, 255: 272, 256: 273, 257: 274, 258: 275, 261: 278, 262: 279, 263: 280, 264: 281, 265: 282, 266: 283,
  305: 322, 309: 326, 312: 329, 316: 333, 317: 334, 324: 341, 366: 383, 376: 393, 377: 394,
  379: 396, 380: 397, 381: 398, 382: 399, 383: 400, 384: 401, 385: 402,
};
export const bjPages = Object.keys(BJ_SCAN).map(Number);
export function bj(page: number, topic?: Bi): SourceLink {
  const scan = BJ_SCAN[page];
  if (!scan) throw new Error(`Bharatiya Jyotish p. ${page} has not been read`);
  return {
    kind: 'book',
    title: b('भारतीय ज्योतिष, डॉ. नेमिचन्द्र शास्त्री', 'Bharatiya Jyotish, Dr. Nemichandra Shastri'),
    where: b(`पृ. ${page}${topic ? `, ${topic.hi}` : ''}`, `p. ${page}${topic ? `, ${topic.en}` : ''}`),
    url: `https://jainqq.org/explore/002676/${scan}`,
  };
}

/** The passage in the introduction that speaks for wearing gems. */
export const BJ_GEMS: SourceLink = {
  kind: 'book', title: b('भारतीय ज्योतिष, डॉ. नेमिचन्द्र शास्त्री', 'Bharatiya Jyotish, Dr. Nemichandra Shastri'),
  where: b('भूमिका, रत्न धारण पर', 'introduction, on wearing gems'), url: 'https://jainqq.org/explore/002676/40',
};

const PD_DOC: Record<number, number> = { 2: 1621574, 4: 1621576, 6: 1621578, 8: 1621580, 9: 1621581, 15: 1621587, 19: 1621591 };
/** Phaladeepika, the Vedic book used for the comparison. */
export function pd(chapter: number, verses: string): SourceLink {
  const doc = PD_DOC[chapter];
  if (!doc) throw new Error(`Phaladeepika ch. ${chapter} has not been read`);
  return {
    kind: 'book',
    title: b('फलदीपिका, मन्त्रेश्वर (वैदिक)', 'Phaladeepika, Mantreswara (Vedic)'),
    where: b(`अध्याय ${chapter}, श्लोक ${verses}`, `chapter ${chapter}, verses ${verses}`),
    url: `https://www.wisdomlib.org/hinduism/book/phaladeepika-by-mantreswara-text-and-translation/d/doc${doc}.html`,
  };
}

/** A page of JainKosh, which quotes the Digambar texts with verse numbers. */
export const jk = (word: string, en: string): SourceLink => ({
  kind: 'web', title: b('जैनकोष', 'JainKosh'), where: b(`“${word.replace(/_/g, ' ')}” पृष्ठ, मूल ग्रंथों के उद्धरण सहित`, `page on ${en}, quoting the original texts`),
  url: `https://www.jainkosh.org/wiki/${encodeURIComponent(word)}`,
});

const extract = (file: string, title: Bi, where: Bi): SourceLink => ({ kind: 'book', title, where, url: `${REPO}references/extracted/${file}` });
export const GKK = (verses: string) => extract('GKK__abadha_nisheka_udaya_nokarma.md', b('गोम्मटसार कर्मकाण्ड', 'Gommatasara Karmakanda'), b(`गाथा ${verses}, हिन्दी अर्थ सहित`, `verses ${verses}, with meaning`));
export const TLP = extract('TLP-1__tirthankara_kalyanaka_nakshatras.md', b('तिलोयपण्णत्ती', 'Tiloyapannatti'), b('४/५२६-५४९, २४ तीर्थंकरों के जन्म-नक्षत्र', '4/526-549, birth stars of the 24 Tirthankaras'));
export const NGV = extract('NGV__navagraha_vidhan.md', b('नवग्रह-अरिष्ट-निवारक विधान और नवग्रह-शान्ति स्तोत्र', 'Navagraha vidhan and Navagraha-shanti stotra'), b('पूरा पाठ', 'full text'));
export const BKT = extract('BKT-DJW__bhaktamar_48_digambar.md', b('भक्तामर स्तोत्र, आचार्य मानतुंग', 'Bhaktamar Stotra, Acharya Manatunga'), b('दिगम्बर पाठ, ४८ पद्य', 'Digambar text, 48 verses'));
export const VVS = extract('VVS__vrat_vidhan_sangraha.md', b('व्रत विधान संग्रह', 'Vrata Vidhana Sangraha'), b('पर्वों की तिथियाँ', 'dates of the parvas'));
export const SNG: SourceLink = { kind: 'web', title: b('जैन तिथि दर्पण २०२६, सोनगढ़', 'Jain calendar 2026, Songadh'), where: b('छपी हुई तिथियाँ (PDF)', 'printed dates (PDF)'), url: 'https://www.atmadharma.com/downloads/jaincal2026_LIST.pdf' };
export const EOJ: SourceLink = { kind: 'web', title: b('जैन विश्वकोश, जम्बूद्वीप हस्तिनापुर', 'Encyclopedia of Jainism, Jambudweep Hastinapur'), where: b('कल्याणक तिथियाँ २०२४', 'kalyanak dates 2024'), url: 'https://encyclopediaofjainism.com/?p=161986' };

const file = (path: string, title: Bi, where: Bi, kind: SourceKind = 'code'): SourceLink => ({ kind, title, where, url: REPO + path });
/** The calculation itself, for anyone who wants to read or rerun it. */
export const code = (path: string, where: Bi) => file(path, b('इस ऐप की गणना (कोड)', 'This app’s calculation (code)'), where);
export const ASTRONOMY = code('src/lib/astronomy.ts', b('सूर्य-चन्द्र: Meeus, Astronomical Algorithms; लाहिड़ी अयनांश', 'Sun and Moon: Meeus, Astronomical Algorithms; Lahiri ayanamsa'));
export const PLANETS = code('src/lib/planets.ts', b('ग्रह: JPL के कक्षा-तत्त्व (Standish); लग्न: Meeus अ. १२, २२', 'Planets: JPL orbital elements (Standish); rising sign: Meeus ch. 12, 22'));
export const BACKTEST = file('references/golden/panchang-backtest.json', b('जाँच के नमूने', 'Test cases'), b('प्रकाशित पंचांग और पर्व-तिथियों से मिलान', 'matched against published panchang and festival dates'));
export const CALENDAR_TEST = file('references/golden/digambar-calendars.json', b('जाँच के नमूने', 'Test cases'), b('छपे दिगम्बर कैलेंडरों से मिलान', 'matched against printed Digambar calendars'));
/** Working notes behind older material whose original text has not been seen. */
export const NOTE_GAP = file('references/extracted/GAP_CLOSING_RESEARCH__synthesis.md', b('इस ऐप का शोध-नोट', 'This app’s research note'), b('मूल ग्रंथ से मिलान शेष है', 'not yet matched with an original text'), 'note');
export const NOTE_REPORT = file('references/extracted/Research_Report__computational_specification.md', b('इस ऐप का शोध-नोट', 'This app’s research note'), b('मूल ग्रंथ से मिलान शेष है', 'not yet matched with an original text'), 'note');

/** Pages for a graha's result in a house. A list runs over the page break. */
export function grahaInBhavaPage(g: ReadingGraha, house: number): number {
  switch (g) {
    case 'Surya': return 261;
    case 'Chandra': return house >= 10 ? 262 : 261;
    case 'Mangal': return 262;
    case 'Budha': return house >= 5 ? 263 : 262;
    case 'Guru': return 263;
    case 'Shukra': return 264;
    case 'Shani': return house >= 9 ? 265 : 264;
    case 'Rahu': return 265;
    case 'Ketu': return house >= 11 ? 266 : 265;
  }
}
/** Pages for a graha's period, by the rashi it holds (0 = Mesha). */
export function dashaPage(g: ReadingGraha, rashi: number): number {
  switch (g) {
    case 'Surya': return rashi >= 1 ? 380 : 379;
    case 'Chandra': return 380;
    case 'Mangal': return rashi >= 9 ? 381 : 380;
    case 'Budha': return 381;
    case 'Guru': return 381;
    case 'Shukra': return rashi >= 2 ? 382 : 381;
    case 'Shani': return 382;
    case 'Rahu': return rashi === 11 ? 383 : 382;
    case 'Ketu': return 383;
  }
}

const KARMA_PAGE: Record<string, string> = {
  Gyanavaraniya: 'ज्ञानावरण', Darshanavaraniya: 'दर्शनावरण', Vedaniya: 'वेदनीय', Mohaniya: 'मोहनीय',
  Ayushya: 'आयु', Naam: 'नामकर्म', Gotra: 'गोत्र_कर्म', Antaraya: 'अंतराय',
};
export const karmaPage = (karmaEn: string) => jk(KARMA_PAGE[karmaEn], `${karmaEn} karma`);

/** Places that have a JainKosh page of their own. */
const KSHETRA_PAGE: Record<string, [string, string]> = {
  pawapuri: ['पावा', 'Pava'], girnar: ['ऊर्जयंत', 'Urjayanta (Girnar)'], hastinapur: ['हस्तिनापुर', 'Hastinapur'],
};
export const kshetraPages = (id: string): SourceLink[] => (KSHETRA_PAGE[id] ? [jk(...KSHETRA_PAGE[id])] : []);
