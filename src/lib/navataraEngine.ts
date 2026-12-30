// Navatara: nine classes of star, counted from the birth star.
//
// Source: BJ-NCS pp. 62-63 (names, all 27 places), p. 460 (inclusive count,
// remainder of nine) and p. 479 (which are good: 2, 4, 6, 8, 9; which are not:
// 1, 3, 5, 7). KPC p. 165 lists the birth star among what an auspicious work
// avoids. No text says more about each day than good or bad, so neither does this.

export type NavataraKey =
  | 'janma' | 'sampat' | 'vipat' | 'kshema' | 'pratyari'
  | 'sadhana' | 'vadha' | 'mitra' | 'paramMitra';

export interface NavataraAssessment {
  /** 1-based position of today's star from the birth star (1–27) */
  position: number;
  key: NavataraKey;
  hindi: string;
  natureHindi: string;
  guidance: string; // Devanagari, addresses 'आप'
}

const GOOD = 'आज का नक्षत्र आपके जन्म-नक्षत्र से शुभ गिनती पर है। नया कार्य, व्रत या अध्ययन आरम्भ कर सकते हैं।';
const BAD = 'आज का नक्षत्र आपके जन्म-नक्षत्र से अशुभ गिनती पर है। नया सांसारिक कार्य हो सके तो टाल दें। जाप, पूजा और स्वाध्याय के लिए हर दिन शुभ है।';
const JANMA = 'आज आपका जन्म-नक्षत्र है। इसे नए सांसारिक कार्य में छोड़ा जाता है। अपने जन्म-नक्षत्र के तीर्थंकर की पूजा और १०८ बार णमोकार करें।';

const ORDER: { key: NavataraKey; hindi: string; natureHindi: string; guidance: string }[] = [
  { key: 'janma', hindi: 'जन्म तारा', natureHindi: 'सावधानी', guidance: BAD },
  { key: 'sampat', hindi: 'सम्पत्कर तारा', natureHindi: 'शुभ', guidance: GOOD },
  { key: 'vipat', hindi: 'विपत्कर तारा', natureHindi: 'अशुभ', guidance: BAD },
  { key: 'kshema', hindi: 'क्षेमकर तारा', natureHindi: 'शुभ', guidance: GOOD },
  { key: 'pratyari', hindi: 'प्रत्वर तारा', natureHindi: 'अशुभ', guidance: BAD },
  { key: 'sadhana', hindi: 'साधक तारा', natureHindi: 'शुभ', guidance: GOOD },
  { key: 'vadha', hindi: 'निधन तारा', natureHindi: 'अशुभ', guidance: BAD },
  { key: 'mitra', hindi: 'मित्र तारा', natureHindi: 'शुभ', guidance: GOOD },
  { key: 'paramMitra', hindi: 'परममित्र तारा', natureHindi: 'शुभ', guidance: GOOD },
];
/** The tenth and nineteenth stars have names of their own. */
const FIRST = ['जन्म तारा', 'कर्म तारा', 'आधान तारा'];

export function getNavatara(birthNakshatraIndex: number, currentNakshatraIndex: number): NavataraAssessment {
  const b = ((birthNakshatraIndex % 27) + 27) % 27;
  const c = ((currentNakshatraIndex % 27) + 27) % 27;
  const position = ((c - b + 27) % 27) + 1;
  const idx = (position - 1) % 9;
  const base = ORDER[idx];
  return {
    position,
    key: base.key,
    hindi: idx === 0 ? FIRST[(position - 1) / 9] : base.hindi,
    natureHindi: base.natureHindi,
    guidance: position === 1 ? JANMA : base.guidance,
  };
}
