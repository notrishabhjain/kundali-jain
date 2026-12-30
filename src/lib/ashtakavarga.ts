// Ashtakavarga of the Vedic Phaladeepika: the places counted from each graha and
// the lagna where a graha does good. Used on the comparison screen only.
//
// Source: PD-VSS 23.3-9. For Venus from Mars the verses read 5 and the book's own
// summary (24.34-35) reads 4; 4 is used, because with it all eight rows of that
// summary add up. The total is 337 either way.
import type { ReadingGraha } from '../data/jyotishReadings';
import { SEVEN, type SevenGraha } from './strength';

type Row = Record<SevenGraha | 'lagna', string>;
export const PLACES: Record<SevenGraha, Row> = {
  Surya: { Surya: '1 2 4 7 8 9 10 11', Chandra: '3 6 10 11', Mangal: '1 2 4 7 8 9 10 11', Budha: '3 5 6 9 10 11 12', Guru: '5 6 9 11', Shukra: '6 7 12', Shani: '1 2 4 7 8 9 10 11', lagna: '3 4 6 10 11 12' },
  Chandra: { Surya: '3 6 7 8 10 11', Chandra: '1 3 6 7 10 11', Mangal: '2 3 5 6 9 10 11', Budha: '1 3 4 5 7 8 10 11', Guru: '1 2 4 7 8 10 11', Shukra: '3 4 5 7 9 10 11', Shani: '3 5 6 11', lagna: '3 6 10 11' },
  Mangal: { Surya: '3 5 6 10 11', Chandra: '3 6 11', Mangal: '1 2 4 7 8 10 11', Budha: '3 5 6 11', Guru: '6 10 11 12', Shukra: '6 8 11 12', Shani: '1 4 7 8 9 10 11', lagna: '1 3 6 10 11' },
  Budha: { Surya: '5 6 9 11 12', Chandra: '2 4 6 8 10 11', Mangal: '1 2 4 7 8 9 10 11', Budha: '1 3 5 6 9 10 11 12', Guru: '6 8 11 12', Shukra: '1 2 3 4 5 8 9 11', Shani: '1 2 4 7 8 9 10 11', lagna: '1 2 4 6 8 10 11' },
  Guru: { Surya: '1 2 3 4 7 8 9 10 11', Chandra: '2 5 7 9 11', Mangal: '1 2 4 7 8 10 11', Budha: '1 2 4 5 6 9 10 11', Guru: '1 2 3 4 7 8 10 11', Shukra: '2 5 6 9 10 11', Shani: '3 5 6 12', lagna: '1 2 4 5 6 7 9 10 11' },
  Shukra: { Surya: '8 11 12', Chandra: '1 2 3 4 5 8 9 11 12', Mangal: '3 4 6 9 11 12', Budha: '3 5 6 9 11', Guru: '5 8 9 10 11', Shukra: '1 2 3 4 5 8 9 10 11', Shani: '3 4 5 8 9 10 11', lagna: '1 2 3 4 5 8 9 11' },
  Shani: { Surya: '1 2 4 7 8 10 11', Chandra: '3 6 11', Mangal: '3 5 6 10 11 12', Budha: '6 8 9 10 11 12', Guru: '5 6 11 12', Shukra: '6 11 12', Shani: '3 5 6 11', lagna: '1 3 4 6 10 11' },
};
/** Good points each graha gives in all. */
export const POINTS_OF: Record<SevenGraha, number> = { Surya: 48, Chandra: 49, Mangal: 39, Budha: 54, Guru: 56, Shukra: 52, Shani: 39 };

export interface Ashtakavarga {
  /** points[g][rashi], 0 to 8, 0 = Mesha. */
  points: Record<SevenGraha, number[]>;
  /** Sum of the seven in each rashi. */
  sum: number[];
}

/** Signs only: where each graha and the lagna stand, 0 = Mesha. */
export function ashtakavarga(sign: Record<ReadingGraha, number>, lagna: number): Ashtakavarga {
  const points = {} as Record<SevenGraha, number[]>;
  const sum = Array<number>(12).fill(0);
  for (const g of SEVEN) {
    points[g] = Array<number>(12).fill(0);
    for (const from of [...SEVEN, 'lagna'] as const) {
      const start = from === 'lagna' ? lagna : sign[from];
      for (const p of PLACES[g][from].split(' ')) {
        const s = (start + Number(p) - 1) % 12;
        points[g][s]++;
        sum[s]++;
      }
    }
  }
  return { points, sum };
}
