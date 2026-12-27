// Which grahas stand today in the birth lagna or birth rashi.
//
// The stotra ties the puja to grahas "afflicting the birth lagna and the rashi"
// but does not say how affliction is reckoned. This reads it in the plainest
// way, as occupying that rashi today, and nothing more: no aspects, no
// benefic or malefic grading, no forecast.
// Source: NGV §stotra 7
// [REQUIRES_RESEARCH] a Digambar definition of ग्रह-पीड़ा.
import { getAllGrahaPositions, type GrahaChart, type GrahaKey } from './planets';

export interface GocharMark {
  key: GrahaKey;
  onLagna: boolean;
  onRashi: boolean;
}

export function grahasOnLagnaOrRashi(chart: GrahaChart, on: Date = new Date()): GocharMark[] {
  const rashi = chart.grahas.find((g) => g.key === 'Chandra')?.rashiIndex;
  const jd = on.getTime() / 86_400_000 + 2440587.5;
  return getAllGrahaPositions(jd)
    .map((g) => ({
      key: g.key,
      onLagna: g.rashiIndex === chart.bhava.lagnaRashiIndex,
      onRashi: g.rashiIndex === rashi,
    }))
    .filter((g) => g.onLagna || g.onRashi);
}
