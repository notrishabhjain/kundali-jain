// Which Bhaktamar verse a birth is given to recite.
//
// This app's own, and labelled so on screen: no text read joins a verse to a karma
// or a nakshatra. The karma narrows the 48 verses to those whose teaching bears on
// it (bhaktamar.ts), and the birth star picks one so that a birth always gets the
// same verse. A verse is never given to a Tirthankara either: the hymn praises
// Rishabhanatha alone.

import { NAKSHATRAS } from '../data/nakshatras';
import { versesForKarma, type BhaktamarVerse } from '../data/bhaktamar';

export interface BhaktamarPrescription { primary: BhaktamarVerse; alternates: BhaktamarVerse[] }

export function selectBhaktamarForBirth(nakshatraIndex: number, karmaEn: string): BhaktamarPrescription {
  const own = versesForKarma(karmaEn);
  const eligible = own.length ? own : versesForKarma('Mohaniya');
  const primary = eligible[nakshatraIndex % eligible.length];
  return { primary, alternates: eligible.filter((v) => v !== primary) };
}

/** Verses any birth can be given, for the reachability guard. */
export function measureBhaktamarReach(): { primaries: Set<number>; eligible: Set<number> } {
  const primaries = new Set<number>(), eligible = new Set<number>();
  for (const n of NAKSHATRAS) {
    const r = selectBhaktamarForBirth(n.index, n.karma_type);
    primaries.add(r.primary.number);
    [r.primary, ...r.alternates].forEach((v) => eligible.add(v.number));
  }
  return { primaries, eligible };
}
