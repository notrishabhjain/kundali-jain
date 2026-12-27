// Bhaktamar Stotra — traditional Digambar healing assignments for shlokas 25–47.
//
// Fills the gap left by BHAKTAMAR_SHLOKAS in sadhana.ts, which carries full
// remedial-matrix entries for shlokas 1–24, 45 and 48 only.
//
// Source: GAP_CLOSING_RESEARCH GR.1 — traditional lineage-dependent assignments
// (Manatunga Acharya, ~7th c. CE; NOT Agamic — devotional tradition).
// Confidence: PARTIAL. Shloka-level Sanskrit first-lines for 25–44 are
// [REQUIRES_RESEARCH] (needs OCR of a standard Digambar edition, e.g. Pt. Ratanlal
// Jain's "Bhaktamar Swadhyay") and are therefore intentionally NOT included here —
// this file never fabricates verse text. Once extracted, promote these rows into
// full BhaktamarShloka entries in sadhana.ts.

import { getBhaktamarFirstLine } from './bhaktamarDigambarText';

export interface TraditionalBhaktamarAssignment {
  shlokaNumber: number;
  name: string;                    // Hindi theme name
  targetKarma: string[];           // karma types addressed
  targetAffliction: string;        // Hindi affliction description
  riddhiKey?: string;              // traditional riddhi vibration key (only where attested)
  repetitionShloka: number;        // default jaap count (Digambar tradition: 108)
  direction: string;
  timeWindow: string;
  /**
   * true until the Sanskrit first-line is verified. All 22 cleared on 2026-12-13
   * against the Digambar text in bhaktamarDigambarText.ts (BKT-DJW, 48/48).
   */
  sanskritVersePending: boolean;
}

const DAWN = 'प्रातःकाल ब्रह्म-मुहूर्त के पश्चात';
const EAST = 'पूर्व';

// Verses 38-46 each describe one fear and 47 names them all: elephant, lion,
// forest fire, serpent, battle (42, 43), ocean, dropsy, fetters. That follows the
// text itself (BKT-DJW), by the owner's decision of 2026-12-27. Before that these
// verses were filed under prosperity and moksha, and the fears sat on 25-31.
// Fear (bhaya) is a nokashaya of charitra-mohaniya. Source: Tattvarthasutra 8/9
// The wording offers courage, never protection (D16, D19).
export const BHAKTAMAR_TRADITIONAL_ASSIGNMENTS: TraditionalBhaktamarAssignment[] = [
  {
    shlokaNumber: 25,
    name: 'गुणों से पहचान श्लोक',
    targetKarma: ['Antaraya'],
    targetAffliction: 'नाम और पंथ के विवाद में गुणों को भूल जाना',
    repetitionShloka: 108,
    direction: EAST,
    timeWindow: DAWN,
    sanskritVersePending: false
  },
  {
    shlokaNumber: 26,
    name: 'चार नमस्कार श्लोक',
    targetKarma: ['Naam', 'Vedaniya'],
    targetAffliction: 'दुःख में नमस्कार-भाव का छूट जाना',
    repetitionShloka: 108,
    direction: EAST,
    timeWindow: DAWN,
    sanskritVersePending: false
  },
  {
    shlokaNumber: 27,
    name: 'निर्दोष-गुण श्लोक',
    targetKarma: ['Antaraya', 'Vedaniya'],
    targetAffliction: 'अपने दोष न देख पाना और उन पर गर्व करना',
    repetitionShloka: 108,
    direction: EAST,
    timeWindow: DAWN,
    sanskritVersePending: false
  },
  {
    shlokaNumber: 28,
    name: 'अशोक वृक्ष प्रातिहार्य श्लोक',
    targetKarma: ['Ayushya'],
    targetAffliction: 'शोक में मन का डूब जाना',
    repetitionShloka: 21,
    direction: EAST,
    timeWindow: DAWN,
    sanskritVersePending: false
  },
  {
    shlokaNumber: 29,
    name: 'सिंहासन प्रातिहार्य श्लोक',
    targetKarma: ['Vedaniya', 'Ayushya'],
    targetAffliction: 'पद और आसन की चाह',
    repetitionShloka: 108,
    direction: EAST,
    timeWindow: DAWN,
    sanskritVersePending: false
  },
  {
    shlokaNumber: 30,
    name: 'चँवर प्रातिहार्य श्लोक',
    targetKarma: ['Vedaniya', 'Ayushya'],
    targetAffliction: 'सम्मान न मिलने पर खिन्नता',
    riddhiKey: 'ॐ ह्रीं अहं णमो जिणाणं',
    repetitionShloka: 21,
    direction: EAST,
    timeWindow: DAWN,
    sanskritVersePending: false
  },
  {
    shlokaNumber: 31,
    name: 'छत्रत्रय प्रातिहार्य श्लोक',
    targetKarma: ['Antaraya', 'Gotra'],
    targetAffliction: 'अधिकार और प्रभुता का मान',
    repetitionShloka: 108,
    direction: EAST,
    timeWindow: DAWN,
    sanskritVersePending: false
  },
  {
    shlokaNumber: 32,
    name: 'रोग में समता श्लोक',
    targetKarma: ['Vedaniya', 'Naam'],
    targetAffliction: 'रोग के समय समता — चिकित्सा डॉक्टर से ही लें',
    riddhiKey: 'ॐ ह्रीं अहं णमो जिणाणं',
    repetitionShloka: 108,
    direction: EAST,
    timeWindow: 'प्रातःकाल (सूर्योदय के साथ)',
    sanskritVersePending: false
  },
  {
    shlokaNumber: 33,
    name: 'दारिद्र्य-नाश श्लोक',
    targetKarma: ['Gotra', 'Antaraya'],
    targetAffliction: 'दारिद्र्य, ऋण, लाभ-अंतराय (दीपावली पखवाड़े में पाठ विशेष)',
    repetitionShloka: 108,
    direction: EAST,
    timeWindow: 'दीपावली-पखवाड़ा प्रातःकाल',
    sanskritVersePending: false
  },
  {
    shlokaNumber: 34,
    name: 'त्रिलोक-संकट हरण श्लोक',
    targetKarma: ['Mohaniya', 'Ayushya'],
    targetAffliction: 'तीनों लोकों की परिधि-जन्य सर्व-संकट, सर्व-आवरण',
    repetitionShloka: 108,
    direction: EAST,
    timeWindow: DAWN,
    sanskritVersePending: false
  },
  {
    shlokaNumber: 35,
    name: 'ऋद्धि-सिद्धि प्रार्थना (क्रम १) — समृद्धि',
    targetKarma: ['Gotra'],
    targetAffliction: 'उच्च-गोत्र पुण्य-बंध, सांसारिक समृद्धि',
    repetitionShloka: 27,
    direction: EAST,
    timeWindow: DAWN,
    sanskritVersePending: false
  },
  {
    shlokaNumber: 36,
    name: 'ऋद्धि-सिद्धि प्रार्थना (क्रम २) — सफलता',
    targetKarma: ['Antaraya'],
    targetAffliction: 'कार्य-सफलता में बाधक अंतराय',
    repetitionShloka: 27,
    direction: EAST,
    timeWindow: DAWN,
    sanskritVersePending: false
  },
  {
    shlokaNumber: 37,
    name: 'ऋद्धि-सिद्धि प्रार्थना (क्रम ३) — यश',
    targetKarma: ['Naam'],
    targetAffliction: 'अयशःकीर्ति नाम-प्रकृति → यशःकीर्ति बंध',
    repetitionShloka: 27,
    direction: EAST,
    timeWindow: DAWN,
    sanskritVersePending: false
  },
  {
    shlokaNumber: 38,
    name: 'हाथी-भय में अभय श्लोक',
    targetKarma: ['Mohaniya', 'Naam'],
    targetAffliction: 'उन्मत्त हाथी जैसे अचानक सामने आए संकट का भय — भक्ति से साहस; पहले सुरक्षित स्थान पर जाएँ',
    repetitionShloka: 27,
    direction: EAST,
    timeWindow: DAWN,
    sanskritVersePending: false
  },
  {
    shlokaNumber: 39,
    name: 'सिंह-भय में अभय श्लोक',
    targetKarma: ['Mohaniya', 'Charitra Mohaniya'],
    targetAffliction: 'सिंह जैसे हिंसक आक्रमण का भय — भक्ति से साहस; खतरे में तुरन्त सहायता बुलाएँ',
    repetitionShloka: 27,
    direction: EAST,
    timeWindow: DAWN,
    sanskritVersePending: false
  },
  {
    shlokaNumber: 40,
    name: 'दावानल-भय में अभय श्लोक',
    targetKarma: ['Vedaniya', 'Mohaniya', 'Sarva karma kshay'],
    targetAffliction: 'आग का भय — भक्ति से धैर्य; आग लगने पर बाहर निकलें और दमकल बुलाएँ',
    repetitionShloka: 27,
    direction: EAST,
    timeWindow: DAWN,
    sanskritVersePending: false
  },
  {
    shlokaNumber: 41,
    name: 'सर्प-भय में अभय श्लोक',
    targetKarma: ['Vedaniya', 'Mohaniya'],
    targetAffliction: 'सर्प का भय — भक्ति से धैर्य; सर्प-दंश में तुरन्त अस्पताल जाएँ',
    repetitionShloka: 9,
    direction: EAST,
    timeWindow: DAWN,
    sanskritVersePending: false
  },
  {
    shlokaNumber: 42,
    name: 'सेना-भय में अभय श्लोक',
    targetKarma: ['Mohaniya', 'Antaraya'],
    targetAffliction: 'अनेक विरोधियों के सामने भय — भक्ति से साहस, मन में वैर न रखें',
    repetitionShloka: 9,
    direction: EAST,
    timeWindow: DAWN,
    sanskritVersePending: false
  },
  {
    shlokaNumber: 43,
    name: 'रणभूमि-भय में अभय श्लोक',
    targetKarma: ['Charitra Mohaniya', 'Mohaniya'],
    targetAffliction: 'भीषण संघर्ष का भय — भक्ति से धैर्य; जीत की शर्त पर पाठ न करें',
    repetitionShloka: 9,
    direction: EAST,
    timeWindow: DAWN,
    sanskritVersePending: false
  },
  {
    shlokaNumber: 44,
    name: 'समुद्र-भय में अभय श्लोक',
    targetKarma: ['Vedaniya', 'Ayushya', 'Sarva karma kshay'],
    targetAffliction: 'तूफ़ान और जल-संकट का भय — भक्ति से धैर्य; यात्रा में सुरक्षा-नियम मानें',
    repetitionShloka: 9,
    direction: EAST,
    timeWindow: DAWN,
    sanskritVersePending: false
  },
  {
    shlokaNumber: 46,
    name: 'बन्धन-भय में अभय श्लोक',
    targetKarma: ['Mohaniya', 'Antaraya'],
    targetAffliction: 'बेड़ी और कारागार का भय — भक्ति से धैर्य; कानूनी सहायता अवश्य लें',
    repetitionShloka: 9,
    direction: EAST,
    timeWindow: DAWN,
    sanskritVersePending: false
  },
  {
    shlokaNumber: 47,
    name: 'सर्व-भय में अभय श्लोक',
    targetKarma: ['Mohaniya', 'Charitra Mohaniya', 'Darshanavaraniya'],
    targetAffliction: 'हाथी, सिंह, अग्नि, सर्प, युद्ध, समुद्र, रोग और बन्धन — आठों भयों में स्तोत्र का स्मरण',
    repetitionShloka: 9,
    direction: EAST,
    timeWindow: DAWN,
    sanskritVersePending: false
  }
];

// ─── Verified Sanskrit first-lines, shlokas 25–44 (v3 §2 + final resolution) ──
// Source: blueprint-v2 §2 (dedup pass) + final truncation resolution (37/39).
/**
 * ─── UNRELIABLE: Svetambara numbering. Do not render these. ─────────────────
 *
 * This table is named VERIFIED_LINES but an external audit (15 Sep 2026)
 * demonstrated that entry 29 is wrong:
 *
 *   "The standard Digambar Bhaktamar verse 29 begins 'सिंहासने
 *    मणिमयूखशिखाविचित्रे…' and describes Adinath's radiant form on a jeweled
 *    throne. The verse printed in the PDF is not the standard verse 29."
 *
 * Independently confirmed: verse 29 is सिंहासने मणिमयूखशिखाविचित्रे / विभ्राजते
 * तव वपुः कनकावदातम्. The line stored here for 29 — त्वामामनन्ति मुनयः परमं
 * पुमांसम् — is verse 24 of the 44-verse Svetambara recension.
 *
 * That single error is diagnostic of the whole table. The Digambar text has 48
 * verses because it carries the four Pratiharya verses the Svetambara
 * recension lacks, so the two numberings diverge from that point on. A table
 * built against the wrong recension cannot be repaired entry by entry.
 *
 * The file header above already said the right thing — that 25-44 need OCR of a
 * printed Digambar edition and "this file never fabricates verse text". This
 * table was added later in contradiction of that and is now renamed to match
 * reality. Nothing is deleted (CLAUDE.md quality gate), but nothing reads it
 * either: BHAKTAMAR_SADHANA_CATALOG_EXTENDED below now carries no verse lines,
 * and check-doctrine D15 fails the build if any of these strings reaches a
 * rendered surface.
 *
 * Only entry 29 is corrected, because it is the one an external reviewer
 * checked and we independently confirmed.
 */
export const BHAKTAMAR_LINES_UNVERIFIED_SVETAMBARA_NUMBERING: Record<number, string> = {
  25: 'किं शर्वरीषु शशिनाह्नि विवस्वता वा',
  26: 'मन्ये वरं हरिहरादय एव दृष्टाः',
  27: 'ज्ञानं यथा त्वयि विभाति कृतावकाशं',
  28: 'बुद्धस्त्वमेव विबुधाचितबुद्धिबोधात्',
  // Corrected 2026-09-22 from the Svetambara-numbered line, per external
  // audit and independent confirmation. This one IS the Digambar verse 29.
  29: 'सिंहासने मणिमयूखशिखाविचित्रे विभ्राजते तव वपुः कनकावदातम्',
  30: 'त्वं पावनं सुविमलं परिचिन्त्य रूपं',
  31: 'द्योतान्तरं तव वपुः प्रविभक्तभासम्',
  32: 'स्वर्गापवर्ग-गम-मार्ग-विमार्गणेष्टः',
  33: 'छत्रत्रयं तव विभाति शशाङ्ककान्तम्',
  34: 'गम्भीरतारवरशब्दमनोहरं ते',
  35: 'मन्दारसुन्दरनमेरुसुपर्णपुष्पैः',
  36: 'पादौ पदानि तव यत्र जिनेन्द्र जातानि',
  37: 'श्यामावदातयमुनोदरवारिभङ्गयोग्याभिरासु तरलास्विव जाह्नवीषु',
  38: 'छत्रत्रयेण तव चारुशशाङ्ककान्तम्',
  39: 'उन्मग्नभीमभुजङ्गोदरदीप्तरत्नद्युतिव्यतिकरशबलप्रभामयूखम्',
  40: 'यस्मिन्निह्नत शिखिनोऽप्यनुकूलवाता',
  41: 'रक्ताश्रुसिक्तवपुषो द्रुतमापतन्तः',
  42: 'वज्रं किमत्र यदि ते त्रिदशाङ्गनाभिः',
  43: 'त्वत्कीर्तनेन मनुजा मनुजत्वमेव',
  44: 'आक्रान्तभीमभुजङ्गमुच्छ्रितशिखं'
};

export function getBhaktamarAssignment(shlokaNumber: number): TraditionalBhaktamarAssignment | undefined {
  return BHAKTAMAR_TRADITIONAL_ASSIGNMENTS.find(s => s.shlokaNumber === shlokaNumber);
}

// ─── Planetary remedy mapping (blueprint §B.4) ────────────────────────────────
// Traditional shloka ↔ graha assignments wired as a FALLBACK layer — full
// BhaktamarShloka entries in sadhana.ts always take precedence.
export interface BhaktamarSadhana {
  shlokaNumber: number;
  /**
   * Optional, and absent wherever the line has not been confirmed against a
   * printed Digambar edition. The UI must render the shloka NUMBER and omit the
   * text rather than print an unverified or mis-numbered verse.
   */
  shlokaFirstLine?: string;
  planetaryTarget: string;   // graha name or 'All'
  remedyTarget: string;
  jaapCount: number;
}

export const BHAKTAMAR_SADHANA_CATALOG: BhaktamarSadhana[] = [
  {
    shlokaNumber: 2,
    shlokaFirstLine: getBhaktamarFirstLine(2),
    planetaryTarget: 'Mercury',
    remedyTarget: 'बुद्धि-स्पष्टता की भावना',
    jaapCount: 108
  },
  {
    shlokaNumber: 7,
    shlokaFirstLine: getBhaktamarFirstLine(7),
    planetaryTarget: 'Sun',
    remedyTarget: 'संकट में धैर्य',
    jaapCount: 108
  },
  {
    shlokaNumber: 15,
    shlokaFirstLine: getBhaktamarFirstLine(15),
    planetaryTarget: 'Mars',
    remedyTarget: 'क्रोध के समय मन को मेरु की तरह अचल रखने की भावना',
    jaapCount: 108
  },
  {
    shlokaNumber: 25,
    shlokaFirstLine: getBhaktamarFirstLine(25),
    planetaryTarget: 'Saturn',
    remedyTarget: 'विलंब और दीर्घ दुःख में धैर्य की भावना',
    jaapCount: 1008
  },
  {
    shlokaNumber: 36,
    shlokaFirstLine: getBhaktamarFirstLine(36),
    planetaryTarget: 'Rahu',
    remedyTarget: 'मोह और भ्रम के समय जिन-चरणों का स्मरण',
    jaapCount: 108
  },
  {
    shlokaNumber: 44,
    shlokaFirstLine: getBhaktamarFirstLine(44),
    planetaryTarget: 'All',
    remedyTarget: 'समुद्र जैसे अथाह संकट में धैर्य',
    jaapCount: 1008
  },
  {
    shlokaNumber: 48,
    shlokaFirstLine: getBhaktamarFirstLine(48),
    planetaryTarget: 'All',
    remedyTarget: 'स्तोत्र-माला को कंठ में धारण करने की भावना',
    jaapCount: 108
  }
];

export function getBhaktamarForGraha(grahaEn: string): BhaktamarSadhana[] {
  const hits = BHAKTAMAR_SADHANA_CATALOG.filter(
    s => s.planetaryTarget === grahaEn || s.planetaryTarget === 'All'
  );
  // Exact-graha matches first, universal remedies after.
  return hits.sort((a, b) =>
    (a.planetaryTarget === 'All' ? 1 : 0) - (b.planetaryTarget === 'All' ? 1 : 0)
  );
}

// Additional graha-targeted rows from v3 §2 (completing the planetary map).
export const BHAKTAMAR_SADHANA_CATALOG_EXTENDED: BhaktamarSadhana[] = [
  { shlokaNumber: 26, shlokaFirstLine: getBhaktamarFirstLine(26), planetaryTarget: 'Mercury', remedyTarget: 'बुद्धि-विकास, धर्म-मार्ग स्पष्टता', jaapCount: 108 },
  { shlokaNumber: 31, shlokaFirstLine: getBhaktamarFirstLine(31), planetaryTarget: 'Sun', remedyTarget: 'ज्योति-प्रकाश — यश एवं सौर-तेज', jaapCount: 108 },
  { shlokaNumber: 33, shlokaFirstLine: getBhaktamarFirstLine(33), planetaryTarget: 'Moon', remedyTarget: 'चन्द्र अरिष्ट शमन, भावनात्मक स्थैर्य', jaapCount: 108 },
  { shlokaNumber: 35, shlokaFirstLine: getBhaktamarFirstLine(35), planetaryTarget: 'Venus', remedyTarget: 'समृद्धि एवं लौकिक शांति', jaapCount: 108 },
  { shlokaNumber: 40, shlokaFirstLine: getBhaktamarFirstLine(40), planetaryTarget: 'Ketu', remedyTarget: 'दावानल-भय में धैर्य', jaapCount: 108 },
  { shlokaNumber: 41, shlokaFirstLine: getBhaktamarFirstLine(41), planetaryTarget: 'Mars', remedyTarget: 'सर्प-भय और क्रोध में धैर्य', jaapCount: 108 }
];

/** Full graha lookup across base + extended catalogs. */
export function getBhaktamarForGrahaFull(grahaEn: string): BhaktamarSadhana[] {
  const all = [...BHAKTAMAR_SADHANA_CATALOG, ...BHAKTAMAR_SADHANA_CATALOG_EXTENDED];
  return all
    .filter(s => s.planetaryTarget === grahaEn || s.planetaryTarget === 'All')
    .sort((a, b) => (a.planetaryTarget === 'All' ? 1 : 0) - (b.planetaryTarget === 'All' ? 1 : 0));
}

/**
 * Returns the traditional assignment for any shloka 1–48 that lacks a full
 * BhaktamarShloka entry in sadhana.ts's remedial matrix. Full entries win —
 * this is the completion layer, never a replacement.
 */
export function getBhaktamarThemeFallback(shlokaNumber: number): TraditionalBhaktamarAssignment | undefined {
  return getBhaktamarAssignment(shlokaNumber);
}
