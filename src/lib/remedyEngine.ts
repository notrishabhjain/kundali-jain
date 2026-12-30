// The remedies shown for a chart: the practice for its main karma, for the karma
// of the running period, and the Bhaktamar verses read with that karma.
//
// Source: src/data/sadhana.ts (Karma-dahan and karma-nivaran vrats, Tattvarthasutra
// 6/10-27) and src/data/bhaktamar.ts. Which karma a chart points to is this
// engine's own choice of what to attend to; see karmaEngine.ts.
import { getDashaSadhana, getKarmaSadhana } from '../data/sadhana';
import { BHAKTAMAR_COUNT, BHAKTAMAR_VIDHI, type BhaktamarVerse } from '../data/bhaktamar';
import { getNakshatraByName } from '../data/nakshatras';
import { selectBhaktamarForBirth } from './bhaktamarSelector';
import type { UserProfile } from './analysisSynthesizer';

export interface CombinedRemedy {
  primarySadhana: string;
  dashaRemedy: string;
  karmaRemedy: string;
  recommendedTithi: string;
  tapasyaRecommendation: string;
  bhaktamarShloka: string;
  bhaktamarMantra: string;
  bhaktamarProtocol: string;
  bhaktamarPrimary: BhaktamarVerse;
  /** Every other verse read with the same karma. */
  bhaktamarAlternates: BhaktamarVerse[];
}

export function generateRemedies(profile: UserProfile): CombinedRemedy {
  const own = getKarmaSadhana(profile.dominantKarmaEn);
  const period = getDashaSadhana(profile.currentDasha.lord);
  const { primary, alternates } = selectBhaktamarForBirth(getNakshatraByName(profile.birthNakshatra)?.index ?? 0, profile.dominantKarmaEn);
  return {
    primarySadhana: `${own.primaryMantra.text}: ${own.primaryMantra.count} बार, ${own.primaryMantra.timing}।`,
    dashaRemedy: period.dashaSadhana,
    karmaRemedy: own.visheshUpaya,
    recommendedTithi: own.tapasya.tithi,
    tapasyaRecommendation: `${own.tapasya.name}: ${own.tapasya.description}`,
    bhaktamarShloka: `भक्तामर स्तोत्र श्लोक ${primary.number}: ${primary.name}`,
    bhaktamarMantra: primary.mantra,
    bhaktamarProtocol: `${BHAKTAMAR_VIDHI}, ${BHAKTAMAR_COUNT} बार।`,
    bhaktamarPrimary: primary,
    bhaktamarAlternates: alternates,
  };
}
