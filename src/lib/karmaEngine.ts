// 8-karma analysis engine — Digambar karma-siddhānta.
//
// Source:
//  - The eight karmas and their causes: Tattvarthasutra 8/1, 8/4, 6/10-27.
//  - All eight mool prakritis are in sattā and udaya together: GKK (udaya-prakarana).
//  - The order of the weights below, and nothing more: GKK §192-193.
//
// External audit, 15 Sep 2026. An outside reviewer found that this file turned a
// horoscope into karma percentages, which no text does. So:
//  (a) No number from here reaches a screen. `intensity` only sorts the eight, and
//      `emphasis` is the band the UI may show (check-doctrine D13).
//  (b) Udaya, sattā and nirjarā are not bands of one quantity. Nirjarā is what
//      sādhana produces and is never read off a chart (D14).
//
// Removed 2026-12-30, because no text gives them: 15 points for "two ghātiyā karmas in
// udaya together" (all four are, in everyone up to stage 10), points taken off for
// a higher gunasthana, and the line quoted for it as a classical verse.
import { KARMA_SADHANA } from '../data/sadhana';
import type { KarmaInsight } from '../types/karmaInsights';

/**
 * Qualitative emphasis band. This is what the reading may show. It deliberately
 * has three coarse values and no numeric form: the underlying weights are this
 * engine's own construction, and a band is the most they can honestly carry.
 */
export type KarmaEmphasis = 'primary' | 'secondary' | 'background';

export const EMPHASIS_HINDI: Record<KarmaEmphasis, string> = {
  primary: 'प्रमुख',
  secondary: 'गौण',
  background: 'पृष्ठभूमि',
};

export interface KarmaState {
  id: string;
  karmaEn: string;
  karmaHindi: string;
  /**
   * @internal Relative ordering key ONLY — never render this, and never render
   * anything derived from it that looks like a measurement. It exists so the
   * eight karmas can be sorted and the lotus petals sized. It is not a
   * percentage, not an intensity the tradition recognises, and not reproducible
   * from any catalogued source. check-doctrine D13 fails the build if a digit
   * from this field reaches a rendered surface.
   */
  intensity: number;
  /** The band the UI shows in place of the old percentage. */
  emphasis: KarmaEmphasis;
  emphasisHindi: string;
  /**
   * The karma this reading asks the person to attend to: the birth nakshatra's
   * or the current dasha's. It is not a claim that the others are not fruiting;
   * all eight are in sattā and udaya together. Source: GKK (udaya-prakarana)
   */
  inFocus: boolean;
  manifestation: string;
  nirjaraPractice: string;
  insight: KarmaInsight;
}


// Ordering weight. Only the ORDER is textual: of the matter bound at each
// moment vedaniya takes the largest share, then mohaniya, then the three other
// ghatiya karmas equally, then naam and gotra equally, and ayu the least. The
// digits merely encode that order and are never shown.
// Source: GKK §192-193
const ALL_KARMAS = [
  { en: 'Gyanavaraniya', hi: 'ज्ञानावरणीय', base: 50 },
  { en: 'Darshanavaraniya', hi: 'दर्शनावरणीय', base: 50 },
  { en: 'Vedaniya', hi: 'वेदनीय', base: 70 },
  { en: 'Mohaniya', hi: 'मोहनीय', base: 60 },
  { en: 'Ayushya', hi: 'आयुष्य', base: 20 },
  { en: 'Naam', hi: 'नाम', base: 40 },
  { en: 'Gotra', hi: 'गोत्र', base: 40 },
  { en: 'Antaraya', hi: 'अंतराय', base: 50 }
];

export function calculateKarmaProfile(dominantKarmaEn: string, dashaLord: string): KarmaState[] {
  const effectiveDominant = dominantKarmaEn === 'Charitra Mohaniya' ? 'Mohaniya' : dominantKarmaEn;

  return ALL_KARMAS.map(karma => {
    const sadhana = KARMA_SADHANA[karma.en];
    let intensity = karma.base;
    // All eight mool prakritis are in sattā and in udaya at every moment of an
    // embodied life in this era. So neither condition can single one out; what
    // the birth nakshatra and the dasha give is only which karma to attend to.
    // Source: GKK (udaya-prakarana, mool prakriti udaya by gunasthana)
    let inFocus = false;

    if (karma.en === effectiveDominant) {
      intensity += 30;
      inFocus = true;
    }

    // dashaLord is a Jain karma name (e.g. 'Mohaniya') — directly boost the active dasha karma
    if (karma.en === dashaLord) {
      intensity += 20;
      inFocus = true;
    }

    // Qualitative band — the only form of this quantity the UI may show.
    const emphasis: KarmaEmphasis =
      inFocus ? 'primary' : karma.base >= 50 ? 'secondary' : 'background';

    const manifestation = sadhana
      ? sadhana.dailyManifestation
      : karma.hi;

    const nirjaraPractice = sadhana
      ? `${sadhana.primaryMantra.count} बार ${sadhana.primaryMantra.text} (${sadhana.primaryMantra.timing})। ${sadhana.samanyaUpaya}`
      : '108 बार णमोकार मंत्र का जाप (प्रातःकाल)।';

    const insight: KarmaInsight = sadhana
      ? {
          karmaNameDevanagari: sadhana.karmaHindi,
          dailyManifestation: sadhana.dailyManifestation,
          sadhanaName: sadhana.primaryMantra.text,
          count: sadhana.primaryMantra.count,
          timing: sadhana.primaryMantra.timing,
          whyThisReducesKarma: sadhana.primaryMantra.karmaEffect,
        }
      : {
          karmaNameDevanagari: karma.hi,
          dailyManifestation: 'दैनिक जीवन में यह कर्म निर्णय, संबंध और मानसिक स्थिरता को प्रभावित कर सकता है।',
          sadhanaName: 'णमोकार मंत्र',
          count: 108,
          timing: 'प्रातःकाल',
          whyThisReducesKarma: 'सम्यक् भावना के साथ नियमित जप से कर्म-निर्जरा का मार्ग प्रशस्त होता है।',
        };

    return {
      id: karma.en.toLowerCase().replace(/\s+/g, '_'),
      karmaEn: karma.en,
      karmaHindi: karma.hi,
      intensity: Math.min(100, intensity),
      emphasis,
      emphasisHindi: EMPHASIS_HINDI[emphasis],
      inFocus,
      manifestation,
      nirjaraPractice,
      insight
    };
  });
}
