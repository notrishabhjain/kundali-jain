// The sixteen kashayas: four passions, each in four degrees.
//
// Source: Tattvarthasutra 8/9 (the sixteen); GKK §45 (what each degree destroys);
// GKK §46 (how long its impression lasts); JainKosh उदय, table of udaya by
// gunasthana (the last stage at which each is in udaya).
import { b, type Bi } from './bi';

export interface KashayaDegree {
  key: 'Anantanubandhi' | 'Apratyakhyana' | 'Pratyakhyana' | 'Sanjvalana';
  name: Bi;
  destroys: Bi;
  lasts: Bi;
  /** Last gunasthana at which it is in udaya. Greed of the last degree lasts to 10. */
  lastStage: number;
  sign: Bi;
}

export const KASHAYA_DEGREES: KashayaDegree[] = [
  { key: 'Anantanubandhi', name: b('अनन्तानुबन्धी', 'Anantanubandhi'), destroys: b('सम्यग्दर्शन', 'Right faith'), lasts: b('अनेक भव', 'Many births'), lastStage: 2,
    sign: b('मन की गाँठ जो छह मास बाद भी न खुले', 'A knot in the mind that six months do not loosen') },
  { key: 'Apratyakhyana', name: b('अप्रत्याख्यान', 'Apratyakhyana'), destroys: b('देशचारित्र, यानी अणुव्रत', 'Partial conduct, the small vows'), lasts: b('छह मास', 'Six months'), lastStage: 4,
    sign: b('वह बात जो महीनों याद आती रहे', 'A matter that keeps coming back for months') },
  { key: 'Pratyakhyana', name: b('प्रत्याख्यान', 'Pratyakhyana'), destroys: b('सकलचारित्र, यानी महाव्रत', 'Full conduct, the great vows'), lasts: b('एक पक्ष', 'Fifteen days'), lastStage: 5,
    sign: b('वह बात जो पन्द्रह दिन में उतर जाए', 'A matter that passes within fifteen days') },
  { key: 'Sanjvalana', name: b('संज्वलन', 'Sanjvalana'), destroys: b('यथाख्यात चारित्र', 'Perfect conduct'), lasts: b('अन्तर्मुहूर्त', 'Under 48 minutes'), lastStage: 9,
    sign: b('वह बात जो घड़ी भर में शान्त हो जाए', 'A matter that settles within the hour') },
];

export const PASSIONS: { name: Bi; opposite: Bi }[] = [
  { name: b('क्रोध', 'Anger'), opposite: b('क्षमा', 'Forgiveness') },
  { name: b('मान', 'Pride'), opposite: b('मार्दव', 'Humility') },
  { name: b('माया', 'Deceit'), opposite: b('आर्जव', 'Straightness') },
  { name: b('लोभ', 'Greed'), opposite: b('शौच', 'Contentment') },
];
