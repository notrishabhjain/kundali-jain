// Lunar month naming, shared by the birth panchang and the parva calendar.

import { lastNewMoonBefore, nextNewMoonAfter, sankrantiInInterval, getElongation } from './astronomy';

const MASAS = ['चैत्र', 'वैशाख', 'ज्येष्ठ', 'आषाढ़', 'श्रावण', 'भाद्रपद', 'आश्विन', 'कार्तिक', 'मार्गशीर्ष', 'पौष', 'माघ', 'फाल्गुन'];

/**
 * Name of the lunar month containing `jde`.
 *
 * Source: GAP_CLOSING_RESEARCH §GS.4. A lunar month is named for the rāśi the
 * Sun ENTERS during that lunation (Sun enters Meṣa → Chaitra). A lunation with
 * NO solar ingress is an adhika (intercalary) month.
 *
 * This replaces a same-day bucket of tropical solar longitude
 * (`Math.floor(sunLong / 30)`), which was wrong twice over: it used the tropical
 * frame where the sidereal one is required, and a lunar month is not a function
 * of the Sun's position on a single day at all. Substituting sidereal longitude
 * alone does NOT fix it — that yields Phālguna where Chaitra is correct.
 *
 * `scheme` selects the month-boundary convention:
 *   purnimanta — month ends at the full moon; a kṛṣṇa pakṣa carries the FOLLOWING
 *                month's name. Standard across North and Central India, which is
 *                where most Digambar Jain panchāngs are published, and the
 *                convention under which Dīpāvalī is "Kārtika Kṛṣṇa Amāvasyā".
 *   amanta     — month ends at the new moon. Used in Deccan/Karnataka Digambar
 *                communities.
 * Against the back-test corpus: purnimanta 9/9, amanta 7/9 (the two differing
 * rows are both Dīpāvalī, exactly where the conventions diverge).
 */
export type MasaScheme = 'purnimanta' | 'amanta';

export function getLunarMonth(
  jde: number,
  scheme: MasaScheme = 'purnimanta'
): { name: string; index: number; isAdhika: boolean } {
  const newMoonStart = lastNewMoonBefore(jde);
  const newMoonEnd = nextNewMoonAfter(newMoonStart);
  const ingress = sankrantiInInterval(newMoonStart, newMoonEnd);

  if (!ingress) {
    // No sankranti in the lunation — adhika masa. Named for the month it
    // precedes, per standard panchang practice.
    const following = sankrantiInInterval(newMoonEnd, nextNewMoonAfter(newMoonEnd));
    const idx = following ? following.rashi : 0;
    return { name: `अधिक ${MASAS[idx]}`, index: idx, isAdhika: true };
  }

  let index = ingress.rashi;
  if (scheme === 'purnimanta' && getElongation(jde) >= 180) {
    index = (index + 1) % 12;
  }
  return { name: MASAS[index], index, isAdhika: false };
}
