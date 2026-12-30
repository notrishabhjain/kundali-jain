// Where each thing on screen can be checked: the links behind every source icon.
//
// Every address here was opened and read before it was added.
// Source: references/sources.md
import type { Bi, ReadingGraha } from './jyotishReadings';

const b = (hi: string, en: string): Bi => ({ hi, en });

export type SourceKind = 'book' | 'web' | 'code' | 'note';
export interface SourceLink { kind: SourceKind; title: Bi; where: Bi; url: string }

const REPO = 'https://github.com/notrishabhjain/kundali-jain/blob/main/';

/** Bharatiya Jyotish: printed page -> page of the scan on jainqq.org. The two
 *  drift apart by 17 or 18, so each page used is listed. */
const BJ_SCAN: Record<number, number> = {
  128: 145, 146: 163,
  62: 79, 63: 80, 114: 131, 116: 133, 117: 134, 118: 135, 119: 136, 120: 137, 121: 138, 122: 139, 123: 140, 158: 175, 159: 176, 177: 195,
  178: 196, 179: 197, 180: 198, 181: 199, 184: 201, 185: 202, 187: 204, 188: 205, 191: 208, 195: 213, 196: 214, 198: 216, 199: 217, 200: 218,
  227: 244, 231: 248, 232: 249, 236: 253, 241: 258, 242: 259, 243: 260, 249: 266, 250: 267, 251: 268, 252: 269, 254: 271, 255: 272, 256: 273,
  257: 274, 258: 275, 261: 278, 262: 279, 263: 280, 264: 281, 265: 282, 266: 283, 295: 312, 305: 322, 309: 326, 311: 328, 312: 329, 315: 332,
  316: 333, 317: 334, 319: 336, 320: 337, 321: 338, 322: 339, 323: 340, 324: 341, 329: 346, 330: 347, 331: 348, 332: 349, 334: 351, 335: 352,
  336: 353, 337: 354, 338: 355, 339: 356, 346: 363, 347: 364, 349: 366, 350: 367, 351: 368, 353: 370, 354: 371, 355: 372, 364: 381, 365: 382,
  366: 383, 367: 384, 369: 386, 370: 387, 371: 388, 372: 389, 373: 390, 374: 391, 375: 392, 376: 393, 377: 394, 379: 396, 380: 397, 381: 398,
  382: 399, 383: 400, 384: 401, 385: 402, 454: 471, 456: 473, 458: 475, 460: 477, 467: 486, 471: 490, 472: 491, 473: 492, 479: 498, 482: 501,
  483: 502, 484: 503, 485: 506,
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

const PD_DOC: Record<number, number> = {
  1: 1621573, 2: 1621574, 3: 1621575, 4: 1621576, 6: 1621578, 8: 1621580, 9: 1621581, 15: 1621587, 19: 1621591, 20: 1621592, 23: 1621595, 24: 1621596,
};
/** A second copy of the same translation. The leaf with the Sun in houses 1-6 is in it. */
export const PD_COPY: SourceLink = {
  kind: 'book', title: b('फलदीपिका, मन्त्रेश्वर (वैदिक), दूसरी प्रति', 'Phaladeepika, Mantreswara (Vedic), second copy'), where: b('अध्याय 8, श्लोक 1-4', 'chapter 8, verses 1-4'),
  url: 'https://github.com/rajeshmammidi/extraction_app/blob/30257dd30bdd49079f3fe3c355699f741705b610/data/input/Mantreswaras-Phaladeepika.txt',
};
/** How near the Sun each graha sets. */
export const SURYA_SIDDHANTA: SourceLink = {
  kind: 'book', title: b('सूर्यसिद्धान्त', 'Surya Siddhanta'), where: b('9/6-9 और 10/1, ग्रहों के अस्त होने के अंश', '9.6-9 and 10.1, degrees at which the grahas set'),
  url: 'https://github.com/maximally0/jyotisha-corpus/blob/7df55f31ea0ceb06a71174bbc4e01198899f298b/texts/TXT-surya-siddhanta-burgess1860/full.txt',
};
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

const jqq = (id: string, scan: number, title: Bi, where: Bi): SourceLink => ({ kind: 'book', title, where, url: `https://jainqq.org/explore/${id}/${scan}` });
const BDS_T = b('भद्रबाहु संहिता', 'Bhadrabahu Samhita'), KPC_T = b('केवलज्ञानप्रश्नचूडामणि, डॉ. नेमिचन्द्र शास्त्री', 'Kevalajnana Prashna Chudamani, Dr. Nemichandra Shastri');
const PP_T = b('प्रतिष्ठा प्रदीप, पं. नाथूलाल जैन', 'Pratishtha Pradip, Pt. Nathulal Jain');
export const BDS_NIMITTA = jqq('023114', 21, BDS_T, b('प्रस्तावना पृ. 19, ग्रह फल नहीं देते, सूचना देते हैं', 'introduction p. 19: the grahas do not give results, they give notice'));
export const KPC_AMRITA = jqq('002323', 29, KPC_T, b('पृ. 27-28, अमृतसिद्धि योग', 'pp. 27-28, amrita-siddhi yoga'));
export const KPC_FAULTS = jqq('002323', 167, KPC_T, b('पृ. 165-166, मुहूर्त के दोष', 'pp. 165-166, faults of a muhurta'));
export const KPC_MANTRA = jqq('002323', 187, KPC_T, b('पृ. 185, मंत्रसिद्धि का मुहूर्त', 'p. 185, the time for a mantra'));
export const PP_YOGA = jqq('002630', 54, PP_T, b('पृ. 16, सर्वार्थसिद्धि योग', 'p. 16, sarvartha-siddhi yoga'));
export const PP_SIX_GHATI = jqq('002630', 55, PP_T, b('पृ. 17, छह घड़ी की तिथि', 'p. 17, a tithi of six ghatis'));
export const PP_KUNDAKUNDA = jqq('002630', 300, PP_T, b('पृ. 232-233, आचार्य सिंहनन्दि का श्लोक', 'pp. 232-233, the verse of Acharya Simhanandi'));
export const PP_RAVI = jqq('002630', 56, PP_T, b('पृ. 18, रवि योग', 'p. 18, ravi yoga'));
export const MC_DAY = jqq('002342', 290, b('मुहूर्तचिन्तामणि (जैन ग्रंथ नहीं)', 'Muhurta Chintamani (not a Jain book)'), b('पृ. 274-275, दुर्मुहूर्त और अभिजित', 'pp. 274-275, durmuhurta and abhijit'));
const eoj = (url: string, title: Bi, where: Bi): SourceLink => ({ kind: 'web', title: b('जैन विश्वकोश, जम्बूद्वीप हस्तिनापुर', 'Encyclopedia of Jainism, Jambudweep Hastinapur'), where: b(`${title.hi}: ${where.hi}`, `${title.en}: ${where.en}`), url });
export const KARMA_DAHAN = eoj('https://encyclopediaofjainism.com/%e0%a5%a8%e0%a5%af-%e0%a4%95%e0%a4%b0%e0%a5%8d%e0%a4%ae%e0%a4%a6%e0%a4%b9%e0%a4%a8-%e0%a4%b5%e0%a5%8d%e0%a4%b0%e0%a4%a4-%e0%a4%b5%e0%a4%bf%e0%a4%a7%e0%a4%bf/', b('कर्मदहन व्रत विधि', 'Karma-dahan vrat'), b('156 मंत्र, तिथि सहित', '156 mantras with their tithis'));
export const BHAKTAMAR_VRAT = eoj('https://encyclopediaofjainism.com/%e0%a5%ab%e0%a5%a7-%e0%a4%ad%e0%a4%95%e0%a5%8d%e0%a4%a4%e0%a4%be%e0%a4%ae%e0%a4%b0-%e0%a4%b5%e0%a5%8d%e0%a4%b0%e0%a4%a4-%e0%a4%b5%e0%a4%bf%e0%a4%a7%e0%a4%bf/', b('भक्तामर व्रत विधि', 'Bhaktamar vrat'), b('48 मंत्र और 108 जाप', '48 mantras and 108 repetitions'));
export const BHAKTAMAR_RIDDHI = eoj('https://encyclopediaofjainism.com/176480-2/', b('भक्तामर की ऋद्धियाँ', 'Riddhis of the Bhaktamar'), b('48 ऋद्धि-मंत्र', '48 riddhi mantras'));
export const ADINATH_PUJA = eoj('https://encyclopediaofjainism.com/%e0%a4%b6%e0%a5%8d%e0%a4%b0%e0%a5%80-%e0%a4%86%e0%a4%a6%e0%a4%bf%e0%a4%a8%e0%a4%be%e0%a4%a5-%e0%a4%9c%e0%a4%bf%e0%a4%a8%e0%a4%aa%e0%a5%82%e0%a4%9c%e0%a4%be-2/', b('श्री आदिनाथ जिनपूजा', 'Shri Adinath puja'), b('आठ द्रव्य और पाँच कल्याणक के अर्घ्य', 'the eight offerings and the five kalyanak arghyas'));
/** The vrat that wears down each karma: its story, its fast and its mantra. */
const NIVARAN: Record<string, string> = {
  Gyanavaraniya: 'https://encyclopediaofjainism.com/%e0%a5%a7%e0%a5%ad%e0%a5%ac-%e0%a4%9c%e0%a5%8d%e0%a4%9e%e0%a4%be%e0%a4%a8%e0%a4%be%e0%a4%b5%e0%a4%b0%e0%a4%a3%e0%a5%80%e0%a4%af%e0%a4%95%e0%a4%b0%e0%a5%8d%e0%a4%ae%e0%a4%a8%e0%a4%bf%e0%a4%b5/',
  Darshanavaraniya: 'https://encyclopediaofjainism.com/%e0%a5%a7%e0%a5%ad%e0%a5%ad-%e0%a4%a6%e0%a4%b0%e0%a5%8d%e0%a4%b6%e0%a4%a8%e0%a4%be%e0%a4%b5%e0%a4%b0%e0%a4%a3%e0%a5%80%e0%a4%af%e0%a4%95%e0%a4%b0%e0%a5%8d%e0%a4%ae%e0%a4%a8%e0%a4%bf%e0%a4%b5-2/',
  Vedaniya: 'https://encyclopediaofjainism.com/%e0%a5%a7%e0%a5%ad%e0%a5%ae%e0%a4%b5%e0%a5%87%e0%a4%a6%e0%a4%a8%e0%a5%80%e0%a4%af%e0%a4%95%e0%a4%b0%e0%a5%8d%e0%a4%ae%e0%a4%a8%e0%a4%bf%e0%a4%b5%e0%a4%be%e0%a4%b0%e0%a4%a3-%e0%a4%b5%e0%a5%8d/',
  Mohaniya: 'https://encyclopediaofjainism.com/%e0%a5%a7%e0%a5%ad%e0%a5%af-%e0%a4%ae%e0%a5%8b%e0%a4%b9%e0%a4%a8%e0%a5%80%e0%a4%af%e0%a4%95%e0%a4%b0%e0%a5%8d%e0%a4%ae-%e0%a4%a8%e0%a4%bf%e0%a4%b5%e0%a4%be%e0%a4%b0%e0%a4%a3-%e0%a4%b5/',
  Ayushya: 'https://encyclopediaofjainism.com/%e0%a5%a7%e0%a5%ae%e0%a5%a6-%e0%a4%86%e0%a4%af%e0%a5%81%e0%a4%95%e0%a4%b0%e0%a5%8d%e0%a4%ae%e0%a4%a8%e0%a4%bf%e0%a4%b5%e0%a4%be%e0%a4%b0%e0%a4%a3-%e0%a4%b5%e0%a5%8d%e0%a4%b0%e0%a4%a4%e0%a4%95/',
  Naam: 'https://encyclopediaofjainism.com/%e0%a5%a7%e0%a5%ae%e0%a5%a7-%e0%a4%a8%e0%a4%be%e0%a4%ae%e0%a4%95%e0%a4%b0%e0%a5%8d%e0%a4%ae%e0%a4%a8%e0%a4%bf%e0%a4%b5%e0%a4%be%e0%a4%b0%e0%a4%a3-%e0%a4%b5%e0%a5%8d%e0%a4%b0%e0%a4%a4%e0%a4%95/',
  Gotra: 'https://encyclopediaofjainism.com/%e0%a5%a7%e0%a5%ae%e0%a5%a8-%e0%a4%97%e0%a5%8b%e0%a4%a4%e0%a5%8d%e0%a4%b0%e0%a4%95%e0%a4%b0%e0%a5%8d%e0%a4%ae%e0%a4%a8%e0%a4%bf%e0%a4%b5%e0%a4%be%e0%a4%b0%e0%a4%a3-%e0%a4%b5%e0%a5%8d%e0%a4%b0/',
  Antaraya: 'https://encyclopediaofjainism.com/%e0%a5%a7%e0%a5%ae%e0%a5%a9-%e0%a4%85%e0%a4%82%e0%a4%a4%e0%a4%b0%e0%a4%be%e0%a4%af%e0%a4%95%e0%a4%b0%e0%a5%8d%e0%a4%ae%e0%a4%a8%e0%a4%bf%e0%a4%b5%e0%a4%be%e0%a4%b0%e0%a4%a3-%e0%a4%b5%e0%a5%8d/',
};
export const karmaNivaran = (karmaEn: string): SourceLink => eoj(NIVARAN[karmaEn], b('कर्म-निवारण व्रत', 'Karma-nivaran vrat'), b('कथा, विधि और मंत्र', 'story, method and mantra'));
const nikky = (path: string, title: Bi, where: Bi): SourceLink => ({ kind: 'web', title, where, url: `https://nikkyjain.github.io/jainDataBase/${encodeURI(path)}/html/index.html` });
export const TATTVARTHA = nikky('teeka/01_द्रव्यानुयोग/13_तत्त्वार्थसूत्र--आचार्य-उमास्वामी', b('तत्त्वार्थसूत्र', 'Tattvarthasutra'), b('मूल सूत्र, अर्थ सहित', 'the sutras with meaning'));
export const SAMAYIK_PATH = nikky('poojas/06_पाठ/17_सामायिक-पाठ--आचार्य-अमितगति', b('सामायिक पाठ, आचार्य अमितगति', 'Samayik Path, Acharya Amitagati'), b('पूरा पाठ', 'full text'));
export const ALOCHANA_PATH = nikky('poojas/06_पाठ/13_आलोचना-पाठ--पण्डित-जौहरिलाल', b('आलोचना पाठ, पं. जौहरीलाल', 'Alochana Path, Pt. Jauharilal'), b('पूरा पाठ', 'full text'));
export const LAGHU_PRATIKRAMAN = nikky('poojas/06_पाठ/36_लघु-प्रतिक्रमण', b('लघु प्रतिक्रमण', 'Short pratikraman'), b('पूरा पाठ', 'full text'));
export const TLP7 = extract('TLP-7__nakshatra_spans_graha_heights.md', b('तिलोयपण्णत्ती और त्रिलोकसार', 'Tiloyapannatti and Trilokasara'), b('7/470-472 और 398-400, नक्षत्रों का विस्तार', '7.470-472 and 398-400, spans of the stars'));

const file = (path: string, title: Bi, where: Bi, kind: SourceKind = 'code'): SourceLink => ({ kind, title, where, url: REPO + path });
/** The calculation itself, for anyone who wants to read or rerun it. */
export const code = (path: string, where: Bi) => file(path, b('इस ऐप की गणना (कोड)', 'This app’s calculation (code)'), where);
export const ASTRONOMY = code('src/lib/astronomy.ts', b('सूर्य-चन्द्र: Meeus, Astronomical Algorithms; लाहिड़ी अयनांश', 'Sun and Moon: Meeus, Astronomical Algorithms; Lahiri ayanamsa'));
export const PLANETS = code('src/lib/planets.ts', b('ग्रह: VSOP87 (astronomy-engine); लग्न: Meeus अ. १२, २२', 'Planets: VSOP87 (astronomy-engine); rising sign: Meeus ch. 12, 22'));
export const BACKTEST = file('references/golden/panchang-backtest.json', b('जाँच के नमूने', 'Test cases'), b('प्रकाशित पंचांग और पर्व-तिथियों से मिलान', 'matched against published panchang and festival dates'));
export const CALENDAR_TEST = file('references/golden/digambar-calendars.json', b('जाँच के नमूने', 'Test cases'), b('छपे दिगम्बर कैलेंडरों से मिलान', 'matched against printed Digambar calendars'));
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
