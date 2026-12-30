// Jain Cosmological and Astrological Framework
//
// Sources (see references/sources.md):
//  - Panch Samvay: JainKosh नियति, समवाय.
//  - What each graha indicates: BJ-NCS pp. 249-251. Its link to a karma: applied.
//  - 28 stars of unequal span: TLP-1 7.470-472, Trilokasara 398-400.
//  - Venus mandalas and vithis: BDS ch. 15. Transit houses: see GOCHARA_VEDHA.

// ─── Panch Samvay (Five-fold Causality Matrix) ───────────────────────────────
// Governs all worldly occurrences through interaction of five vectors.
// Source: JainKosh नियति, समवाय
// The kundali engine treats the first four vectors as a fixed coordinate system;
// Pursharth (free will / sadhana) is the open interface for remedies.
export interface PanchSamvayVector {
  name: string;
  hindiName: string;
  description: string;
}

export const PANCH_SAMVAY: PanchSamvayVector[] = [
  { name: 'Kaal', hindiName: 'काल', description: 'समय: आपका जन्म-क्षण, पंचम काल और चल रही दशा।' },
  { name: 'Swabhav', hindiName: 'स्वभाव', description: 'आपकी अपनी प्रकृति, जो जन्म-नक्षत्र और राशि से पढ़ी जाती है।' },
  { name: 'Purvakrit', hindiName: 'पूर्वकृत कर्म', description: 'पहले बाँधे हुए आठ कर्म, जो अब फल दे रहे हैं।' },
  { name: 'Niyati', hindiName: 'नियति', description: 'जो क्रम तय है: ग्रहों की गति और ऋतु-चक्र।' },
  { name: 'Pursharth', hindiName: 'पुरुषार्थ', description: 'आपका प्रयास: संयम, स्वाध्याय और तप। बदलाव यहीं से आता है।' },
];

// ─── Graha → karma pairing ───────────────────────────────────────────────────
// What each graha indicates is Source: BJ-NCS pp. 249-251 (Moon and lagna also
// p. 242, tenth house p. 256). That grahas make the fruit of karma known and do
// not cause it is Source: BDS introduction p. 19 (Dr. Nemichandra Shastri).
//
// Which karma goes with which graha is THIS APP'S OWN applied reading. No text
// read (BDS, BJ-NCS, KPC, NGV and others, see the BDS extract) pairs a named
// graha with one of the eight karmas, and the screen says so. Until 2026-12-29
// it wrongly named the Bhadrabahu Samhita as the source.
export interface GrahaKarmaMapping {
  graha: string;
  grahaHindi: string;
  indicatedKarma: string;
  karmaHindi: string;
  /** What the book says the graha indicates. */
  indicates: string;
  afflictionIndicator: string;
}

export const GRAHA_KARMA_MAPPINGS: GrahaKarmaMapping[] = [
  {
    graha: 'Mercury', grahaHindi: 'बुध', indicatedKarma: 'Gyanavaraniya', karmaHindi: 'ज्ञानावरणीय',
    indicates: 'Learning, discernment and speech',
    afflictionIndicator: 'बुध से विद्या, विवेक और वाणी देखी जाती है। ज्ञान ढकने वाला कर्म यहीं दिखता है: याद न रहना या बात न समझा पाना।',
  },
  {
    graha: 'Jupiter', grahaHindi: 'बृहस्पति', indicatedKarma: 'Gyanavaraniya', karmaHindi: 'ज्ञानावरणीय',
    indicates: 'Understanding and knowledge',
    afflictionIndicator: 'गुरु से बुद्धि और ज्ञान देखा जाता है। ज्ञान ढकने वाला कर्म यहाँ शास्त्र और गुरु से दूरी के रूप में दिखता है।',
  },
  {
    graha: 'Sun', grahaHindi: 'सूर्य', indicatedKarma: 'Darshanavaraniya', karmaHindi: 'दर्शनावरणीय',
    indicates: 'The eyes and the self',
    afflictionIndicator: 'सूर्य से नेत्र और आत्मा का विचार होता है। दर्शन ढकने वाला कर्म यहाँ आलस्य, नींद और अनदेखी के रूप में दिखता है।',
  },
  {
    graha: 'Moon', grahaHindi: 'चन्द्र', indicatedKarma: 'Vedaniya', karmaHindi: 'वेदनीय',
    indicates: 'The state of mind',
    afflictionIndicator: 'चन्द्र से मन और चित्त की दशा देखी जाती है। वेदनीय कर्म यहाँ मन के सुख-दुःख के रूप में दिखता है।',
  },
  {
    graha: 'Venus', grahaHindi: 'शुक्र', indicatedKarma: 'Mohaniya', karmaHindi: 'मोहनीय',
    indicates: 'Worldly pleasure and desire',
    afflictionIndicator: 'शुक्र से सांसारिक सुख और इच्छा देखी जाती है। मोहनीय कर्म यहाँ वस्तु और सम्बन्ध के लगाव के रूप में दिखता है।',
  },
  {
    graha: 'Mars', grahaHindi: 'मंगल', indicatedKarma: 'Mohaniya', karmaHindi: 'मोहनीय',
    indicates: 'Excitement and craving',
    afflictionIndicator: 'मंगल उत्तेजना और तृष्णा का सूचक है। मोहनीय कर्म यहाँ क्रोध और उतावलेपन के रूप में दिखता है।',
  },
  {
    graha: 'Saturn', grahaHindi: 'शनि', indicatedKarma: 'Antaraya', karmaHindi: 'अंतराय',
    indicates: 'Hardship and bodily strength',
    afflictionIndicator: 'शनि से विपत्ति और शारीरिक बल देखा जाता है। अन्तराय कर्म यहाँ देर, रुकावट और थकान के रूप में दिखता है।',
  },
  {
    graha: 'Rahu', grahaHindi: 'राहु', indicatedKarma: 'Antaraya', karmaHindi: 'अंतराय',
    indicates: 'Holds back the place it stands in',
    afflictionIndicator: 'राहु जिस स्थान में हो उसकी उन्नति रोकता है, ऐसा पुस्तक कहती है। अन्तराय कर्म भी लाभ और प्रयत्न में रुकावट से पहचाना जाता है।',
  },
  {
    graha: 'Ketu', grahaHindi: 'केतु', indicatedKarma: 'Vedaniya', karmaHindi: 'वेदनीय',
    indicates: 'Pains such as hunger',
    afflictionIndicator: 'केतु से भूख जैसे कष्ट देखे जाते हैं। वेदनीय कर्म का असाता रूप यहाँ शरीर की असुविधा में दिखता है।',
  },
  {
    graha: 'Ascendant (Lagna)', grahaHindi: 'लग्न', indicatedKarma: 'Naam', karmaHindi: 'नाम',
    indicates: 'The body and its form',
    afflictionIndicator: 'लग्न से शरीर और रूप देखा जाता है। शरीर की रचना नाम कर्म का कार्य है; यह अपने रूप की चिन्ता के रूप में दिखता है।',
  },
  {
    graha: 'Sun (10th house)', grahaHindi: 'सूर्य (दशम भाव)', indicatedKarma: 'Gotra', karmaHindi: 'गोत्र',
    indicates: 'Standing and honour',
    afflictionIndicator: 'दसवें भाव से मान-प्रतिष्ठा देखी जाती है और सूर्य उसका एक कारक है। गोत्र कर्म यहाँ पद के अभिमान या हीनता के रूप में दिखता है।',
  },
  {
    graha: 'Saturn (longevity)', grahaHindi: 'शनि (आयु-कारक)', indicatedKarma: 'Ayushya', karmaHindi: 'आयुष्य',
    indicates: 'Lifespan',
    afflictionIndicator: 'पुस्तक शनि से आयु का विचार करती है। यह ऐप आयु की लम्बाई नहीं बताता; यह समय का सदुपयोग करने का स्मरण है।',
  },
];

// ─── Jain Sidereal Geometry — Nakshatra Span Classes ─────────────────────────
// Source: TLP-1 7.470-472; Trilokasara 398-400. Extract: TLP-7__nakshatra_spans_graha_heights.md
//
// Key differences from standard 27-nakshatra Vedic model:
// 1. 28 nakshatras — includes Abhijit (α Lyrae)
// 2. Unequal muhurta spans (not equal 13°20')
// 3. Shravana-first ordering (epoch ~500 BCE summer solstice)
// 4. Total zodiacal circumference: exactly 819 + 27/67 muhurtas
//    (= 27 + 21/67 sidereal days × 30 muhurtas/day)
// 5. Summer solstice epoch (vs Vedanga Jyotisha winter solstice)
//
// Class of each star. Source: TLP-1 7.470-472 and 7.521-524; Trilokasara 398-400.
//   15 muhurta: Shatabhisha, Bharani, Ardra, Swati, Ashlesha, Jyeshtha
//   45 muhurta: the three Uttaras, Punarvasu, Rohini, Vishakha
//   30 muhurta: the other fifteen;  Abhijit 630/67 = 9 27/67
// An earlier research report had Shatabhisha and Jyeshtha at 30, and Purva
// Phalguni and Hasta at 15. Both agamas say otherwise, so it was corrected on
// 2026-12-29.
//
// Verification: (1 × 9 + 27/67) + (6 × 15) + (6 × 45) + (15 × 30) = 819 + 27/67 ✓

export const JAIN_ZODIAC_TOTAL_MUHURTAS = 819 + 27 / 67; // ≈ 819.402985

export type NakshatraSpanClass = 'abhijit' | 'short_span' | 'long_span' | 'standard_span';

export interface JainNakshatraSpan {
  name: string;
  spanClass: NakshatraSpanClass;
  zodiacStretchMuhurtas: number;
  solarConjunctionDays: number;
  solarConjunctionMuhurtas: number;
}

// Shravana-first ordering per SP-1 (epoch ~500 BCE).
// Class of each star: TLP-1 7.470-472.
export const JAIN_NAKSHATRAS_ORDERED: JainNakshatraSpan[] = [
  { name: 'Shravana',          spanClass: 'standard_span', zodiacStretchMuhurtas: 30, solarConjunctionDays: 13, solarConjunctionMuhurtas: 12 },
  { name: 'Dhanistha',         spanClass: 'standard_span', zodiacStretchMuhurtas: 30, solarConjunctionDays: 13, solarConjunctionMuhurtas: 12 },
  { name: 'Satabhisha',        spanClass: 'short_span',    zodiacStretchMuhurtas: 15, solarConjunctionDays: 6,  solarConjunctionMuhurtas: 21 },
  { name: 'Purvabhadrapada',   spanClass: 'standard_span', zodiacStretchMuhurtas: 30, solarConjunctionDays: 13, solarConjunctionMuhurtas: 12 },
  { name: 'Uttarabhadrapada',  spanClass: 'long_span',     zodiacStretchMuhurtas: 45, solarConjunctionDays: 20, solarConjunctionMuhurtas: 3  },
  { name: 'Revati',            spanClass: 'standard_span', zodiacStretchMuhurtas: 30, solarConjunctionDays: 13, solarConjunctionMuhurtas: 12 },
  { name: 'Ashwini',           spanClass: 'standard_span', zodiacStretchMuhurtas: 30, solarConjunctionDays: 13, solarConjunctionMuhurtas: 12 },
  { name: 'Bharani',           spanClass: 'short_span',    zodiacStretchMuhurtas: 15, solarConjunctionDays: 6,  solarConjunctionMuhurtas: 21 },
  { name: 'Krittika',          spanClass: 'standard_span', zodiacStretchMuhurtas: 30, solarConjunctionDays: 13, solarConjunctionMuhurtas: 12 },
  { name: 'Rohini',            spanClass: 'long_span',     zodiacStretchMuhurtas: 45, solarConjunctionDays: 20, solarConjunctionMuhurtas: 3  },
  { name: 'Mrigashira',        spanClass: 'standard_span', zodiacStretchMuhurtas: 30, solarConjunctionDays: 13, solarConjunctionMuhurtas: 12 },
  { name: 'Ardra',             spanClass: 'short_span',    zodiacStretchMuhurtas: 15, solarConjunctionDays: 6,  solarConjunctionMuhurtas: 21 },
  { name: 'Punarvasu',         spanClass: 'long_span',     zodiacStretchMuhurtas: 45, solarConjunctionDays: 20, solarConjunctionMuhurtas: 3  },
  { name: 'Pushya',            spanClass: 'standard_span', zodiacStretchMuhurtas: 30, solarConjunctionDays: 13, solarConjunctionMuhurtas: 12 },
  { name: 'Aslesha',           spanClass: 'short_span',    zodiacStretchMuhurtas: 15, solarConjunctionDays: 6,  solarConjunctionMuhurtas: 21 },
  { name: 'Magha',             spanClass: 'standard_span', zodiacStretchMuhurtas: 30, solarConjunctionDays: 13, solarConjunctionMuhurtas: 12 },
  { name: 'Purvaphalguni',     spanClass: 'standard_span', zodiacStretchMuhurtas: 30, solarConjunctionDays: 13, solarConjunctionMuhurtas: 12 },
  { name: 'Uttaraphalguni',    spanClass: 'long_span',     zodiacStretchMuhurtas: 45, solarConjunctionDays: 20, solarConjunctionMuhurtas: 3  },
  { name: 'Hasta',             spanClass: 'standard_span', zodiacStretchMuhurtas: 30, solarConjunctionDays: 13, solarConjunctionMuhurtas: 12 },
  { name: 'Chitra',            spanClass: 'standard_span', zodiacStretchMuhurtas: 30, solarConjunctionDays: 13, solarConjunctionMuhurtas: 12 },
  { name: 'Svati',             spanClass: 'short_span',    zodiacStretchMuhurtas: 15, solarConjunctionDays: 6,  solarConjunctionMuhurtas: 21 },
  { name: 'Vishakha',          spanClass: 'long_span',     zodiacStretchMuhurtas: 45, solarConjunctionDays: 20, solarConjunctionMuhurtas: 3  },
  { name: 'Anuradha',          spanClass: 'standard_span', zodiacStretchMuhurtas: 30, solarConjunctionDays: 13, solarConjunctionMuhurtas: 12 },
  { name: 'Jyestha',           spanClass: 'short_span',    zodiacStretchMuhurtas: 15, solarConjunctionDays: 6,  solarConjunctionMuhurtas: 21 },
  { name: 'Mula',              spanClass: 'standard_span', zodiacStretchMuhurtas: 30, solarConjunctionDays: 13, solarConjunctionMuhurtas: 12 },
  { name: 'Poorvashadha',      spanClass: 'standard_span', zodiacStretchMuhurtas: 30, solarConjunctionDays: 13, solarConjunctionMuhurtas: 12 },
  { name: 'Uttarashadha',      spanClass: 'long_span',     zodiacStretchMuhurtas: 45, solarConjunctionDays: 20, solarConjunctionMuhurtas: 3  },
  { name: 'Abhijit',           spanClass: 'abhijit',       zodiacStretchMuhurtas: 9 + 27 / 67, solarConjunctionDays: 4, solarConjunctionMuhurtas: 6 }
];

// Verify zodiac closure: sum of all spans = 819 + 27/67 ✓
// (1 × (9 + 27/67)) + (6 × 15) + (6 × 45) + (15 × 30) = 819.403

// ─── Jyotish-Loka belt & Vimana metrics (GS.5) ───────────────────────────────
// Source: TLP-1 7.36-108, read through JainKosh ज्योतिष_लोक.
// The Jyotish Chakra belt resides strictly between 790 and 900 yojanas above the
// Madhya Loka plane (thickness exactly 110 yojanas).
export const JYOTISH_LOKA_BELT = {
  minYojaans: 790,
  maxYojaans: 900,
  thicknessYojaans: 110,
  bodies: [
    { key: 'tara',      hindiName: 'तारागण',   heightYojaans: 790 },
    { key: 'surya',     hindiName: 'सूर्य',     heightYojaans: 800 },
    { key: 'chandra',   hindiName: 'चन्द्र',    heightYojaans: 880 },
    { key: 'nakshatra', hindiName: 'नक्षत्र',   heightYojaans: 884 },
    // Grahas scale progressively 888 → 900 (Budha 888, Shukra 891, Guru 894, Mangal 897, Shani 900).
    { key: 'grahas',    hindiName: 'ग्रह (८८८–९००)', heightYojaans: 888 }
  ] as const
};

// Vimana diameters (exact fractions of a yojana).
export const VIMANA_DIAMETERS_YOJANA = {
  surya: 48 / 61,
  chandra: 56 / 61
};

// Path-wise day/night lengths in muhurtas (GS.5).
// FINAL ARBITRATION (ultimate-blueprint resolution): the Sun is on the
// INNERMOST Mandala at the SUMMER solstice (longest day = 18 muhurtas) and on
// the OUTERMOST Mandala at the WINTER solstice (shortest day = 12). Equinoxes
// = 15/15. This supersedes every earlier path-direction reading.
export const SOLSTICE_DAY_NIGHT_MUHURTAS = {
  summerSolsticeInnermostPath: { day: 18, night: 12 },
  winterSolsticeOutermostPath: { day: 12, night: 18 },
  equinoxes:               { day: 15, night: 15 }
} as const;

// ─── Solar Mandala progression (v3 §A / final ruling) ────────────────────────
// 184 concentric paths; half-transit inner↔outer takes exactly 183 days.
// Day-length change per daily path shift Δ = (18−12)/183 = 2/61 muhurta
// ≈ 1 minute 34.4 seconds per day.
export const MANDALA_PATH_PROGRESSION = {
  totalPaths: 184,
  halfTransitDays: 183,
  dayLengthDeltaMuhurtasPerPath: 2 / 61,
  dayLengthDeltaSecondsPerDay: (2 / 61) * 48 * 60 // ≈ 94.4 s
} as const;

// ─── Moon-revolution / bhabhog arithmetic (final micro-residual) ─────────────
// A yuga holds exactly 67 sidereal lunar months; one sidereal month =
// 27 + 21/67 days = 819 + 27/67 muhurtas. Per-orbit bhabhog parts of 67:
export const MOON_SIDEREAL_MONTH_DAYS = 27 + 21 / 67;
export const MOON_BHABHOG_PARTS_OF_67 = {
  mahatStars:   { count: 6,  muhurtasEach: 45,           partsOf67Each: 45 * 67 },          // 3015
  samaStars:    { count: 15, muhurtasEach: 30,           partsOf67Each: 30 * 67 },          // 2010
  kanishthaStars:{ count: 6, muhurtasEach: 15,           partsOf67Each: 15 * 67 },          // 1005
  abhijit:      { count: 1,  muhurtasExact: '9 + 27/67', partsOf67Total: (9 * 67 + 27) }    // 630
} as const;

// ─── Spatial unit conversions (final micro-residual) ─────────────────────────
export const YOJANA_CONVERSIONS = {
  vyavaharaYojanaKmRange: [12.8, 14.4] as const,
  vyavaharaYojanaMilesRange: [8.0, 9.0] as const,
  pramanaYojanaInVyavaharaYojanas: 500,
  pramanaYojanaKmRange: [6400, 7200] as const,
  rajjuMeters: 1.45e21
} as const;

// ─── Jyotishi-Dev vitals (final micro-residual) ──────────────────────────────
export const JYOTISHI_DEV_VITALS = {
  ayu: {
    chandra:    { maxHindi: '१ पल्योपम + १,००,००० वर्ष', minHindi: '१/४ पल्योपम' },
    surya:      { maxHindi: '१ पल्योपम',                 minHindi: '१/४ पल्योपम' },
    nakshatras: { maxHindi: '१/२ पल्योपम',               minHindi: '१/४ पल्योपम' },
    taras:      { maxHindi: '१/४ पल्योपम',               minHindi: '१/८ पल्योपम' }
  },
  ucchvasaIntervalMuhurtas: 4,   // breath once every ~4 muhurtas
  aharIntervalDays: 4            // mānasik āhar once every ~4 days
} as const;

// ─── Coordinate Transformation: Standard Longitude → Jain Zodiac ─────────────
// Lays the 28 unequal spans round the circle from the start of Ashwini, where
// sidereal longitude is counted from. Abhijit falls between Uttarashadha and
// Shravana (TLP-1 7.26-28). No text read ties the spans to degrees, so setting
// them against a longitude is this app's own step, and the screen says so.

/** The same cycle beginning with Ashwini, where 0 degrees lies. */
const FROM_ASHWINI = [
  ...JAIN_NAKSHATRAS_ORDERED.slice(JAIN_NAKSHATRAS_ORDERED.findIndex((n) => n.name === 'Ashwini')),
  ...JAIN_NAKSHATRAS_ORDERED.slice(0, JAIN_NAKSHATRAS_ORDERED.findIndex((n) => n.name === 'Ashwini')),
];

export interface JainZodiacProjection {
  graduatedMuhurtas: number;
  activeNakshatra: string;
  balanceWithinNakshatraMuhurtas: number;
  spanClass: NakshatraSpanClass;
}

export function calculateJainZodiacProjection(standardLongitude: number): JainZodiacProjection {
  const gradMuhurtas = (((standardLongitude % 360) + 360) % 360 / 360.0) * JAIN_ZODIAC_TOTAL_MUHURTAS;

  let accumulated = 0.0;
  for (const n of FROM_ASHWINI) {
    const end = accumulated + n.zodiacStretchMuhurtas;
    if (gradMuhurtas >= accumulated && gradMuhurtas < end) {
      return {
        graduatedMuhurtas: gradMuhurtas,
        activeNakshatra: n.name,
        balanceWithinNakshatraMuhurtas: end - gradMuhurtas,
        spanClass: n.spanClass
      };
    }
    accumulated = end;
  }
  // Rounding at the very end of the circle.
  const last = FROM_ASHWINI[FROM_ASHWINI.length - 1];
  return {
    graduatedMuhurtas: gradMuhurtas,
    activeNakshatra: last.name,
    balanceWithinNakshatraMuhurtas: 0,
    spanClass: last.spanClass
  };
}

// ─── Ishtakaal Calculation ────────────────────────────────────────────────────
// Elapsed time between the APPARENT astronomical sunrise and the precise birth
// moment (umbilical cord severance).
// Source: BJ-NCS p. 128 (ishtakaal, ghati, pala, vipala), pp. 146-147 (rules).
//
//  - 1 day = 60 ghati;  1 ghati = 24 minutes = 60 pala;  1 pala = 60 vipala
//
// The agama counts in smaller units of breath. Source: JainKosh गणित, table of time.
//  - 7 ucchvasa = 1 stoka;  7 stoka = 1 lava;  77 lava = 1 muhurta = 2 ghati
//
// Until 2026-12-30 this file had stoka and lava the other way round and hung them
// below the vipala; no text does that.
//
// Formulas:
//  Ghatis  = ⌊Ishtakaal(hours) × 2.5⌋
//  Palas   = ⌊(Ishtakaal × 2.5 − Ghatis) × 60⌋
//  Vipalas = ⌊((Ishtakaal × 2.5 − Ghatis) × 60 − Palas) × 60⌋

export interface IshtakaalResult {
  ghatis: number;
  palas: number;
  vipalas: number;
  equivalentMuhurtas: number;
  microState: {
    /** The same span in the units of the agama. */
    muhurtas: number;
    lavas: number;
    stokas: number;
  };
  formatted: string;
}

export function calculateIshtakaal(
  birthTimeHHMM: string,
  sunriseTimeHHMM: string
): IshtakaalResult {
  function toDecimalHours(hhmm: string): number {
    const parts = hhmm.split(':').map(Number);
    return (parts[0] || 0) + (parts[1] || 0) / 60 + (parts[2] || 0) / 3600;
  }

  const birthH = toDecimalHours(birthTimeHHMM);
  const sunriseH = toDecimalHours(sunriseTimeHHMM || '06:00');

  // Birth before sunrise belongs to the preceding astronomical day.
  // Source: BJ-NCS p. 146
  const deltaT = birthH >= sunriseH ? birthH - sunriseH : (birthH + 24) - sunriseH;

  const ishtakaalGhatis = deltaT * 2.5;
  const G = Math.floor(ishtakaalGhatis);
  const P = Math.floor((ishtakaalGhatis - G) * 60);
  const V = Math.floor(((ishtakaalGhatis - G) * 60 - P) * 60);
  const equivalentMuhurtas = ishtakaalGhatis / 2;

  const inStoka = Math.floor(equivalentMuhurtas * 77 * 7 + 1e-9);
  const muhurtas = Math.floor(inStoka / 539);
  const lavas = Math.floor((inStoka % 539) / 7);
  const stokas = inStoka % 7;

  return {
    ghatis: G,
    palas: P,
    vipalas: V,
    equivalentMuhurtas: Math.round(equivalentMuhurtas * 100) / 100,
    microState: { muhurtas, lavas, stokas },
    formatted: `${G} घटी ${P} पल ${V} विपल (${Math.round(equivalentMuhurtas * 10) / 10} मुहूर्त)`
  };
}

// ─── Bhadrabahu Samhita: Venus Mandala System ─────────────────────────────────
// Six mandalas from Bharani. Source: BDS 15.7-44, pp. 264-270.
// Every result is about rain, crops and countries. The text says nothing here
// about one person, so this never enters a birth reading.
export interface VenusMandala {
  id: number;
  name: string;
  hindiName: string;
  nakshatras: string[];
  /** Grade given in BDS 15.10-12. */
  grade: 'madhyama' | 'nindita' | 'shreshtha';
  indicator: string;
  indicatorHindi: string;
  verses: string;
}

export const VENUS_MANDALAS: VenusMandala[] = [
  {
    id: 1, name: 'Rakta', hindiName: 'रक्त', grade: 'madhyama', verses: '15.14-18',
    nakshatras: ['Bharani', 'Krittika', 'Rohini', 'Mrigashira'],
    indicator: 'middling rain and crops', indicatorHindi: 'मध्यम वर्षा और मध्यम उपज',
  },
  {
    id: 2, name: 'Parusha', hindiName: 'परुष', grade: 'madhyama', verses: '15.19-23',
    nakshatras: ['Ardra', 'Punarvasu', 'Pushya', 'Ashlesha'],
    indicator: 'uneven rain, autumn crop damaged', indicatorHindi: 'असमान वर्षा, शरद की उपज को हानि',
  },
  {
    id: 3, name: 'Rochana', hindiName: 'रोचन', grade: 'nindita', verses: '15.24-27',
    nakshatras: ['Magha', 'Purva Phalguni', 'Uttara Phalguni', 'Hasta', 'Chitra'],
    indicator: 'loss of grain and stores', indicatorHindi: 'अन्न और भण्डार की हानि',
  },
  {
    id: 4, name: 'Urdhva', hindiName: 'ऊर्ध्व', grade: 'shreshtha', verses: '15.28-32',
    nakshatras: ['Svati', 'Vishakha', 'Anuradha'],
    indicator: 'good rain and plenty', indicatorHindi: 'अच्छी वर्षा और सुभिक्ष',
  },
  {
    id: 5, name: 'Chanda', hindiName: 'चण्ड', grade: 'nindita', verses: '15.33-39',
    nakshatras: ['Jyeshtha', 'Mula', 'Purvashadha', 'Uttarashadha', 'Shravana'],
    indicator: 'drought and scarcity', indicatorHindi: 'अनावृष्टि और दुर्भिक्ष',
  },
  {
    id: 6, name: 'Tikshna', hindiName: 'तीक्ष्ण', grade: 'shreshtha', verses: '15.40-44',
    nakshatras: ['Dhanishtha', 'Shatabhisha', 'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati', 'Ashwini'],
    indicator: 'graded best, though grain is dear and late rain fails', indicatorHindi: 'श्रेष्ठ कहा गया, पर अन्न महँगा और पिछली वर्षा का अभाव',
  },
];

export function getVenusMandalaForNakshatra(nakshatraName: string): VenusMandala | undefined {
  return VENUS_MANDALAS.find(m => m.nakshatras.includes(nakshatraName));
}

// ─── Gochara base-house table (GG.4) ─────────────────────────────────────────
// Good transit houses from the birth Moon, and the house whose occupant blocks
// each one (vedha). Sun, Moon and Jupiter: Source: BJ-NCS pp. 243, 471-472, which
// calls the Moon in house 1 middling. The rest and every vedha: Muhurta
// Chintamani pp. 140-141 (not a Jain book); the Shvetambara Arambhasiddhi 2.41-44
// agrees, but prints 4 where it has 5 for Mars and Saturn in house 11.
// BJ-NCS p. 243 calls results by transit coarse, so this never decides a reading.
export const GOCHARA_VEDHA: Record<string, Record<number, number>> = {
  Sun: { 3: 9, 6: 12, 10: 4, 11: 5 },
  Moon: { 3: 9, 6: 12, 7: 2, 10: 4, 11: 8 },
  Mars: { 3: 12, 6: 9, 11: 5 },
  Mercury: { 2: 5, 4: 3, 6: 9, 8: 1, 10: 8, 11: 12 },
  Jupiter: { 2: 12, 5: 4, 7: 3, 9: 10, 11: 8 },
  Venus: { 1: 8, 2: 7, 3: 1, 4: 10, 5: 9, 8: 5, 9: 11, 11: 3, 12: 6 },
  Saturn: { 3: 12, 6: 9, 11: 5 },
};
export const GOCHARA_AUSPICIOUS_HOUSES: Record<string, number[]> = Object.fromEntries(
  Object.entries(GOCHARA_VEDHA).map(([g, houses]) => [g, Object.keys(houses).map(Number)]));

const GOCHARA_GRAHA_HINDI: Record<string, string> = {
  Sun: 'सूर्य', Moon: 'चन्द्र', Mars: 'मंगल', Mercury: 'बुध',
  Jupiter: 'गुरु', Venus: 'शुक्र', Saturn: 'शनि'
};

/** True when a graha transiting `houseFromMoon` (1–12) is auspicious for the native. */
export function isGocharaAuspicious(grahaEn: string, houseFromMoon: number): boolean {
  const houses = GOCHARA_AUSPICIOUS_HOUSES[grahaEn];
  return Array.isArray(houses) && houses.includes(houseFromMoon);
}

export function getGocharaSummary(grahaEn: string, houseFromMoon: number): string {
  const hindi = GOCHARA_GRAHA_HINDI[grahaEn] || grahaEn;
  if (isGocharaAuspicious(grahaEn, houseFromMoon)) {
    return `${hindi} का आपकी चन्द्र-राशि से ${houseFromMoon}वें भाव में गोचर शुभ है।`;
  }
  return `${hindi} का ${houseFromMoon}वें भाव में गोचर साधना-दृष्टि से सावधानी माँगता है — नियमित णमोकार जाप बढ़ाएँ।`;
}

// ─── Bhadrabahu Samhita: Venus Veethi (Orbital Lane) ─────────────────────────
// Nine lanes from the northernmost to the southernmost. Source: BDS 15.45-73,
// pp. 270-274. The verse puts Svati in Aja and the Hindi puts it in Vaishvanara;
// the verse is followed. Like the mandalas, these speak of countries and crops.
export interface VenusVeethi {
  name: string;
  hindiName: string;
  nakshatras: string[];
  verses: string;
}

export const VENUS_VEETHIS: VenusVeethi[] = [
  { name: 'Naga', hindiName: 'नाग', nakshatras: ['Ashwini', 'Bharani', 'Krittika'], verses: '15.70' },
  { name: 'Gaja', hindiName: 'गज', nakshatras: ['Rohini', 'Mrigashira', 'Ardra'], verses: '15.68' },
  { name: 'Airavana', hindiName: 'ऐरावण', nakshatras: ['Punarvasu', 'Pushya', 'Ashlesha'], verses: '15.65-66' },
  { name: 'Vrisha', hindiName: 'वृष', nakshatras: ['Magha', 'Purva Phalguni', 'Uttara Phalguni'], verses: '15.64' },
  { name: 'Go', hindiName: 'गो', nakshatras: ['Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati'], verses: '15.62' },
  { name: 'Jaradgava', hindiName: 'जरद्गव', nakshatras: ['Shravana', 'Dhanishtha', 'Shatabhisha'], verses: '15.60' },
  { name: 'Aja', hindiName: 'अज', nakshatras: ['Hasta', 'Chitra', 'Vishakha', 'Svati'], verses: '15.57' },
  { name: 'Mriga', hindiName: 'मृग', nakshatras: ['Anuradha', 'Jyeshtha', 'Mula'], verses: '15.55' },
  { name: 'Vaishvanara', hindiName: 'वैश्वानर', nakshatras: ['Purvashadha', 'Uttarashadha', 'Abhijit'], verses: '15.53' },
];
