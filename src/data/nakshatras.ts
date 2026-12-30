export type NakshatraNature = 'param_shubha' | 'shubha' | 'mishra' | 'ashubha';
export type KarmaType = 'Gyanavaraniya' | 'Darshanavaraniya' | 'Vedaniya' | 'Mohaniya' | 'Ayushya' | 'Naam' | 'Gotra' | 'Antaraya' | 'Charitra Mohaniya' | 'Sarva karma kshay';

// ─── Sanjna classes and nature ──────────────────
// Classical 7-Sanjna classification (BJ-NCS p. 117):
//   Dhruva: Rohini, U.Phalguni, U.Ashadha, U.Bhadrapada
//   Char  : Punarvasu, Swati, Shravana, Dhanishtha, Shatabhisha
//   Ugra  : Bharani, Magha, Purva Phalguni, Purva Ashadha, Purva Bhadrapada
//   Kshipra: Ashvini, Pushya, Hasta, Abhijit
//   Mridu : Mrigashira, Chitra, Anuradha, Revati
//   Tikshna: Ardra, Ashlesha, Jyeshtha, Mula
//   Mishra: Krittika, Vishakha
//
// Nature derivation rule (documented arbitration):
//   ashubha      ← Ugra ∪ Tikshna
//   mishra       ← Mishra
//   param_shubha ← (tirthankara-birth host) ∧ benefic Sanjna {Dhruva,Char,Kshipra,Mridu}
//   shubha       ← remaining benefic-Sanjna stars
//
// ─── Two independent claims, deliberately NOT merged (decision 2026-09-14) ────
// CLAUDE.md rule 4 reads "Tirthankar nakshatras = param_shubha" with no
// qualifier; the derivation above gates param_shubha behind a benefic Sanjna as
// well. For eight nakshatras they disagree:
//
//   Bharani (Ugra)          शान्तिनाथ (16)
//   Magha (Ugra)            सुमतिनाथ (5)
//   Purva Ashadha (Ugra)    शीतलनाथ (10)
//   Purva Bhadrapada (Ugra) विमलनाथ (13)
//   Mula (Tikshna)          सुविधिनाथ (9)
//   Jyeshtha (Tikshna)      सम्भवनाथ (3)        — added 2026-12-13, see below
//   Krittika (Mishra)       कुन्थुनाथ (17)
//   Vishakha (Mishra)       सुपार्श्वनाथ (7), वासुपूज्य (12), पार्श्वनाथ (23)
//
// They disagree because they are not the same claim. Hosting a Tirthankara
// birth is a fact about sacred history; Sanjna is a muhurta grade describing
// what kind of undertaking the star favours. A star can carry the highest
// sanctity and still be Ugra for the purpose of beginning work. Collapsing the
// two into one enum forces a false choice and silently loses whichever fact
// loses the argument.
//
// ─── Host corrections from Tiloyapannatti (2026-12-13) ────────────────────────
// Four birth nakshatras were re-based on Tiloyapannatti 4/526-549 (see
// references/extracted/TLP-1__tirthankara_kalyanaka_nakshatras.md). Because
// `nature` is DERIVED from host-ship, two natures moved with them — not by
// reclassification, but because the rule's inputs changed:
//   Mrigashira  param_shubha -> shubha   (सम्भवनाथ moved to Jyeshtha)
//   Shatabhisha param_shubha -> shubha   (वासुपूज्य moved to Vishakha)
// And Jyeshtha, now hosting सम्भवनाथ under a Tikshna Sanjna, joins the divergent
// list above. Check-doctrine D11e caught both natures the moment the hosts
// moved, which is the guard working as intended.
//
// So `nature` keeps its Sanjna-derived meaning above and NOTHING is
// reclassified, while `isTirthankaraHost()` / `getBirthSanctity()` expose the
// birth-sanctity claim separately. Both are surfaced in the reading. Neither is
// derived from the other, and `check-doctrine` asserts each independently.
//
// Single source of truth for the sanctity claim is `tirthankaras_born` — it is
// NOT duplicated into a boolean column, because a boolean that must be kept in
// step with the array is a desync waiting to happen.
export type NakshatraSanjna = 'Dhruva' | 'Char' | 'Ugra' | 'Kshipra' | 'Mridu' | 'Tikshna' | 'Mishra';

export const SANJNA_CLASS: Record<number, NakshatraSanjna> = {
  0: 'Kshipra', 1: 'Ugra', 2: 'Mishra', 3: 'Dhruva', 4: 'Mridu', 5: 'Tikshna',
  6: 'Char', 7: 'Kshipra', 8: 'Tikshna', 9: 'Ugra', 10: 'Ugra', 11: 'Dhruva',
  12: 'Kshipra', 13: 'Mridu', 14: 'Char', 15: 'Mishra', 16: 'Mridu', 17: 'Tikshna',
  18: 'Tikshna', 19: 'Ugra', 20: 'Dhruva', 21: 'Char', 22: 'Char', 23: 'Char',
  24: 'Ugra', 25: 'Dhruva', 26: 'Mridu'
};

export function getSanjnaHindi(sanjna: NakshatraSanjna): string {
  return ({
    Dhruva: 'ध्रुव (स्थिर)', Char: 'चर (चल)', Ugra: 'उग्र', Kshipra: 'क्षिप्र (शीघ्र)',
    Mridu: 'मृदु', Tikshna: 'तीक्ष्ण', Mishra: 'मिश्र'
  })[sanjna];
}

export interface Nakshatra {
  index: number;            // 0-based (0 = Ashvini)
  name: string;             // English transliteration
  hindi_name: string;       // Devanagari
  start_deg: number;        // Sidereal start degree (0 = Ashvini = 0°)
  end_deg: number;
  nature: NakshatraNature;
  karma_type: KarmaType;
  tirthankaras_born: string[];  // e.g. ["Kunthunatha (17)", "Naminatha (21)"]
}

// Each nakshatra = 13°20' = 13.333...°
// 27 nakshatras cover 360°; Abhijit is a secondary star at 276°40' – 280°53'20"
//
// Sources (see references/sources.md):
//  - Tirthankara births: TLP-1 4/526-549.
//  - Seven sanjnas: BJ-NCS p. 117. Raising a benefic star that hosted a birth to
//    param_shubha is this app's own.
//  - Karma type for each star: this app's own arrangement (sankalita). No Digambar
//    text pairs stars with karmas; data/karmaUdaya.ts lists where it was looked for,
//    and the screens say so. A line of traits, of challenges and of practice for each
//    star stood here until 2026-12-30 with no text behind it. The nature now comes
//    from the Moon's rashi (BJ-NCS p. 258) and the practice from data/sadhana.ts.
//  - Abhijit as the 28th star: TLP-1 7.26-28.
export const NAKSHATRAS: Nakshatra[] = [
  {
    index: 0, name: "Ashvini", hindi_name: "अश्विनी",
    start_deg: 0, end_deg: 13.333,
    nature: "param_shubha", karma_type: "Gyanavaraniya",
    tirthankaras_born: ["नमिनाथ (21)", "मल्लिनाथ (19)"]  // Source: TLP-1 4/526-549 via references/extracted/TLP-1__tirthankara_kalyanaka_nakshatras.md
  },
  {
    index: 1, name: "Bharani", hindi_name: "भरणी",
    start_deg: 13.333, end_deg: 26.667,
    nature: "ashubha", karma_type: "Vedaniya",
    tirthankaras_born: ["शान्तिनाथ (16)"]
  },
  {
    index: 2, name: "Krittika", hindi_name: "कृत्तिका",
    start_deg: 26.667, end_deg: 40,
    nature: "mishra", karma_type: "Naam",
    tirthankaras_born: ["कुन्थुनाथ (17)"]
  },
  {
    index: 3, name: "Rohini", hindi_name: "रोहिणी",
    start_deg: 40, end_deg: 53.333,
    nature: "param_shubha", karma_type: "Gyanavaraniya",
    tirthankaras_born: ["अजितनाथ (2)", "अरनाथ (18)"]  // Source: TLP-1 4/526-549 via references/extracted/TLP-1__tirthankara_kalyanaka_nakshatras.md
  },
  {
    index: 4, name: "Mrigashirsha", hindi_name: "मृगशिरा",
    start_deg: 53.333, end_deg: 66.667,
    nature: "shubha", karma_type: "Mohaniya",
    tirthankaras_born: []  // सम्भवनाथ moved to Jyeshtha: Mrigashira is Mahapurana's variant. Source: TLP-1 4/526-549 via references/extracted/TLP-1__tirthankara_kalyanaka_nakshatras.md
  },
  {
    index: 5, name: "Ardra", hindi_name: "आर्द्रा",
    start_deg: 66.667, end_deg: 80,
    nature: "ashubha", karma_type: "Mohaniya",
    tirthankaras_born: []
  },
  {
    index: 6, name: "Punarvasu", hindi_name: "पुनर्वसु",
    start_deg: 80, end_deg: 93.333,
    nature: "param_shubha", karma_type: "Naam",
    tirthankaras_born: ["अभिनन्दननाथ (4)"]
  },
  {
    index: 7, name: "Pushya", hindi_name: "पुष्य",
    start_deg: 93.333, end_deg: 106.667,
    nature: "param_shubha", karma_type: "Gyanavaraniya",
    tirthankaras_born: ["धर्मनाथ (15)"]
  },
  {
    index: 8, name: "Ashlesha", hindi_name: "आश्लेषा",
    start_deg: 106.667, end_deg: 120,
    nature: "ashubha", karma_type: "Mohaniya",
    tirthankaras_born: []
  },
  {
    index: 9, name: "Magha", hindi_name: "मघा",
    start_deg: 120, end_deg: 133.333,
    nature: "ashubha", karma_type: "Gotra",
    tirthankaras_born: ["सुमतिनाथ (5)"]
  },
  {
    index: 10, name: "Purva Phalguni", hindi_name: "पूर्व फाल्गुनी",
    start_deg: 133.333, end_deg: 146.667,
    nature: "ashubha", karma_type: "Vedaniya",
    tirthankaras_born: []
  },
  {
    index: 11, name: "Uttara Phalguni", hindi_name: "उत्तर फाल्गुनी",
    start_deg: 146.667, end_deg: 160,
    nature: "param_shubha", karma_type: "Gyanavaraniya",
    tirthankaras_born: ["महावीर स्वामी (24)"]
  },
  {
    index: 12, name: "Hasta", hindi_name: "हस्त",
    start_deg: 160, end_deg: 173.333,
    nature: "shubha", karma_type: "Antaraya",
    tirthankaras_born: []
  },
  {
    index: 13, name: "Chitra", hindi_name: "चित्रा",
    start_deg: 173.333, end_deg: 186.667,
    nature: "param_shubha", karma_type: "Naam",
    tirthankaras_born: ["पद्मप्रभु (6)", "नेमिनाथ (22)"]
  },
  {
    index: 14, name: "Swati", hindi_name: "स्वाति",
    start_deg: 186.667, end_deg: 200,
    nature: "shubha", karma_type: "Darshanavaraniya",
    tirthankaras_born: []
  },
  {
    index: 15, name: "Vishakha", hindi_name: "विशाखा",
    start_deg: 200, end_deg: 213.333,
    nature: "mishra", karma_type: "Charitra Mohaniya",
    tirthankaras_born: ["सुपार्श्वनाथ (7)", "वासुपूज्य (12)", "पार्श्वनाथ (23)"]  // Source: TLP-1 4/526-549 via references/extracted/TLP-1__tirthankara_kalyanaka_nakshatras.md
  },
  {
    index: 16, name: "Anuradha", hindi_name: "अनुराधा",
    start_deg: 213.333, end_deg: 226.667,
    nature: "param_shubha", karma_type: "Darshanavaraniya",
    tirthankaras_born: ["चन्द्रप्रभु (8)"]
  },
  {
    index: 17, name: "Jyeshtha", hindi_name: "ज्येष्ठा",
    start_deg: 226.667, end_deg: 240,
    nature: "ashubha", karma_type: "Antaraya",
    tirthankaras_born: ["सम्भवनाथ (3)"]  // Source: TLP-1 4/526-549 via references/extracted/TLP-1__tirthankara_kalyanaka_nakshatras.md
  },
  {
    index: 18, name: "Mula", hindi_name: "मूला",
    start_deg: 240, end_deg: 253.333,
    nature: "ashubha", karma_type: "Mohaniya",
    tirthankaras_born: ["सुविधिनाथ (9)"]
  },
  {
    index: 19, name: "Purva Ashadha", hindi_name: "पूर्वाषाढ़ा",
    start_deg: 253.333, end_deg: 266.667,
    nature: "ashubha", karma_type: "Gotra",
    tirthankaras_born: ["शीतलनाथ (10)"]  // Mallinatha REMOVED 2026-12-13. The 2026-09-14 entry here followed the repo's authoring files, and that was wrong: all four Digambar texts give Ashvini. Source: TLP-1 4/526-549 via references/extracted/TLP-1__tirthankara_kalyanaka_nakshatras.md
  },
  {
    index: 20, name: "Uttara Ashadha", hindi_name: "उत्तराषाढ़ा",
    start_deg: 266.667, end_deg: 280,
    nature: "param_shubha", karma_type: "Gyanavaraniya",
    tirthankaras_born: ["ऋषभनाथ (1)"]
  },
  {
    index: 21, name: "Shravana", hindi_name: "श्रवण",
    start_deg: 280, end_deg: 293.333,
    nature: "param_shubha", karma_type: "Gyanavaraniya",
    tirthankaras_born: ["श्रेयांसनाथ (11)", "मुनिसुव्रत (20)"]
  },
  {
    index: 22, name: "Dhanishtha", hindi_name: "धनिष्ठा",
    start_deg: 293.333, end_deg: 306.667,
    nature: "shubha", karma_type: "Naam",
    tirthankaras_born: []
  },
  {
    index: 23, name: "Shatabhisha", hindi_name: "शतभिषा",
    start_deg: 306.667, end_deg: 320,
    nature: "shubha", karma_type: "Vedaniya",
    tirthankaras_born: []  // वासुपूज्य moved to Vishakha: Shatabhisha is the Padma/Harivamsha variant. Source: TLP-1 4/526-549 via references/extracted/TLP-1__tirthankara_kalyanaka_nakshatras.md
  },
  {
    index: 24, name: "Purva Bhadrapada", hindi_name: "पूर्व भाद्रपद",
    start_deg: 320, end_deg: 333.333,
    nature: "ashubha", karma_type: "Mohaniya",
    tirthankaras_born: ["विमलनाथ (13)"]
  },
  {
    index: 25, name: "Uttara Bhadrapada", hindi_name: "उत्तर भाद्रपद",
    start_deg: 333.333, end_deg: 346.667,
    nature: "shubha", karma_type: "Charitra Mohaniya",
    tirthankaras_born: []
  },
  {
    index: 26, name: "Revati", hindi_name: "रेवती",
    start_deg: 346.667, end_deg: 360,
    nature: "param_shubha", karma_type: "Mohaniya",
    tirthankaras_born: ["अनन्तनाथ (14)"]  // अरनाथ moved to Rohini: Revati is his diksha/kevala nakshatra, not his birth. Source: TLP-1 4/526-549 via references/extracted/TLP-1__tirthankara_kalyanaka_nakshatras.md
  }
];

// Abhijit — special 28th star, between Uttara Ashadha and Shravana
export const ABHIJIT: Nakshatra = {
  index: 27, name: "Abhijit", hindi_name: "अभिजित",
  start_deg: 276.667, end_deg: 280.889,
  nature: "param_shubha", karma_type: "Sarva karma kshay",
  tirthankaras_born: ["ऋषभनाथ (1) — निर्वाण नक्षत्र"]
};

export function getNakshatraByDegree(siderealDeg: number): Nakshatra {
  const normalized = ((siderealDeg % 360) + 360) % 360;
  const index = Math.floor(normalized / (360 / 27));
  return NAKSHATRAS[Math.min(index, 26)];
}

export function getNakshatraPada(siderealDeg: number): number {
  const normalized = ((siderealDeg % 360) + 360) % 360;
  return Math.min(3, Math.floor((normalized % (360 / 27)) / (360 / 108))) + 1; // 1–4
}

export function getNakshatraByName(name: string): Nakshatra | undefined {
  return NAKSHATRAS.find(n =>
    n.name.toLowerCase() === name.toLowerCase() ||
    n.hindi_name === name
  );
}

// ─── Birth sanctity — the second, independent claim ───────────────────────────
// Separate from `nature` by deliberate decision; see the header block. `nature`
// answers "what does this star favour?" (Sanjna, a muhurta grade).
// `getBirthSanctity` answers "was a Tirthankara born under it?" (sacred
// history). Neither is computed from the other.
//
// Source: TLP-1 4/526-549 for the underlying mapping;
// CLAUDE.md rule 4 for the sanctity claim itself.

export type BirthSanctity = 'param_shubha_by_birth' | 'none';

/** True when at least one Tirthankara was born in this nakshatra. */
export function isTirthankaraHost(n: Nakshatra): boolean {
  return (n.tirthankaras_born?.length ?? 0) > 0;
}

export function getBirthSanctity(n: Nakshatra): BirthSanctity {
  return isTirthankaraHost(n) ? 'param_shubha_by_birth' : 'none';
}

/**
 * Hindi label for the sanctity claim. Phrased so it never reads as a muhurta
 * verdict — it states the historical fact and the reverence that follows from
 * it, and leaves the auspiciousness grading to `nature`.
 */
export function getBirthSanctityHindi(n: Nakshatra): string {
  if (!isTirthankaraHost(n)) return 'इस नक्षत्र में किसी तीर्थंकर का जन्म नहीं हुआ';
  const who = n.tirthankaras_born.join(', ');
  return `परम शुभ (जन्म-सान्निध्य) — इस नक्षत्र में ${who} का जन्म हुआ`;
}

/**
 * The two claims read together, for the narrative layer. Where they diverge the
 * sentence says so plainly rather than letting one silently override the other:
 * a star may carry Tirthankara-birth sanctity and still be Ugra or Tikshna for
 * the purpose of beginning an undertaking.
 */
export function describeNakshatraStanding(n: Nakshatra): string {
  const sanjna = SANJNA_CLASS[n.index];
  const host = isTirthankaraHost(n);
  const benefic = sanjna === 'Dhruva' || sanjna === 'Char' || sanjna === 'Kshipra' || sanjna === 'Mridu';
  if (host && benefic) {
    return `${getBirthSanctityHindi(n)}। मुहूर्त-दृष्टि से भी यह ${getSanjnaHindi(sanjna)} संज्ञा का शुभ नक्षत्र है।`;
  }
  if (host && !benefic) {
    return `${getBirthSanctityHindi(n)}। मुहूर्त-दृष्टि इससे भिन्न है: संज्ञा ${getSanjnaHindi(sanjna)} है, ` +
      `अतः नवीन कार्य-आरम्भ हेतु यह नक्षत्र संयत नहीं माना जाता। दोनों बातें साथ सत्य हैं — ` +
      `जन्म-सान्निध्य का माहात्म्य पृथक् है, कार्यारम्भ की योग्यता पृथक्।`;
  }
  return `इस नक्षत्र में किसी तीर्थंकर का जन्म नहीं हुआ। संज्ञा ${getSanjnaHindi(sanjna)} है।`;
}

/** Every nakshatra where the two claims point in different directions. */
export function getDivergentStandingNakshatras(): Nakshatra[] {
  return NAKSHATRAS.filter((n) => {
    const sanjna = SANJNA_CLASS[n.index];
    const benefic = sanjna === 'Dhruva' || sanjna === 'Char' || sanjna === 'Kshipra' || sanjna === 'Mridu';
    return isTirthankaraHost(n) && !benefic;
  });
}

// ─── Prashnavyakarana Kula families (GN.1) ────────────────────────────────────
// Source: BJ-NCS ch. 1, p. 58, quoting the Prashnavyakarana Sutra:
//   "ता कहंते कुला उवकुला कुलावकुला आहितोति वदेज्जा? तत्थ खलु इमा बारस कुला बारस
//    उवकुला चत्तारि कुलावकुला पण्णता॥"
//   (12 Kula + 12 Upakula + 4 Kulopakula = 28, with Abhijit.)
//
// Keyed by the `index` field of NAKSHATRAS (0–26) plus 27 = Abhijit.
export type NakshatraKulaFamily = 'kula' | 'upakula' | 'kulopakula';

const KULA_INDICES = [22, 25, 0, 2, 4, 7, 9, 11, 13, 15, 18, 20];          // Dhanishtha, U.Bhadrapada, Ashvini, Krittika, Mrigashira, Pushya, Magha, U.Phalguni, Chitra, Vishakha, Mula, U.Ashadha
const UPAKULA_INDICES = [21, 24, 26, 1, 3, 6, 8, 10, 12, 14, 17, 19];      // Shravana, P.Bhadrapada, Revati, Bharani, Rohini, Punarvasu, Ashlesha, P.Phalguni, Hasta, Svati, Jyeshtha, P.Ashadha
const KULOPAKULA_INDICES = [27, 23, 5, 16];                                 // Abhijit, Shatabhisha, Ardra, Anuradha

export const NAKSHATRA_KULA_ASSIGNMENTS: Record<number, NakshatraKulaFamily> = (() => {
  const map: Record<number, NakshatraKulaFamily> = {};
  for (const i of KULA_INDICES) map[i] = 'kula';
  for (const i of UPAKULA_INDICES) map[i] = 'upakula';
  for (const i of KULOPAKULA_INDICES) map[i] = 'kulopakula';
  return map;
})();

export const KULA_FAMILY_HINDI: Record<NakshatraKulaFamily, string> = {
  kula: 'कुल (मुख्य)',
  upakula: 'उपकुल (अधीन मुख्य)',
  kulopakula: 'कुलोपकुल (लघु मुख्य)'
};

export function getNakshatraKula(index: number): { family: NakshatraKulaFamily; hindi: string } {
  // Abhijit is a standalone entry (index 27); other indices map through NAKSHATRAS.
  const family = NAKSHATRA_KULA_ASSIGNMENTS[index] || 'kulopakula';
  return { family, hindi: KULA_FAMILY_HINDI[family] };
}
