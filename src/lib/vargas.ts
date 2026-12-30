// The divisional charts, combined friendship and vargottama.
//
// Source: BJ-NCS pp. 181-192 (the ten divisions, with a worked example),
// pp. 195-196 (natural, temporary and combined friendship), p. 187 (vargottama).
import { EXALTED, FRIENDS, RASHI_LORD, type ReadingGraha } from '../data/jyotishReadings';

export type Varga = 'rashi' | 'hora' | 'drekkana' | 'saptamsha' | 'navamsha' | 'dashamsha' | 'dvadashamsha' | 'shodashamsha' | 'trimshamsha' | 'shashtyamsha';
export const VARGAS: Varga[] = ['rashi', 'hora', 'drekkana', 'saptamsha', 'navamsha', 'dashamsha', 'dvadashamsha', 'shodashamsha', 'trimshamsha', 'shashtyamsha'];
/** The seven that count towards strength of place. Source: BJ-NCS p. 230 */
export const SEVEN_VARGAS: Varga[] = ['rashi', 'hora', 'drekkana', 'navamsha', 'dvadashamsha', 'trimshamsha', 'saptamsha'];

const norm = (d: number) => ((d % 360) + 360) % 360;
const ODD_THIRTIETHS: [number, number][] = [[5, 0], [10, 10], [18, 8], [25, 2], [30, 6]];
const EVEN_THIRTIETHS: [number, number][] = [[5, 1], [12, 5], [20, 11], [25, 9], [30, 7]];

/** Rashi, 0 = Mesha, that a longitude takes in a division. */
export function vargaSign(v: Varga, longitude: number): number {
  const lon = norm(longitude);
  const s = Math.floor(lon / 30) % 12;
  const d = lon - s * 30;
  const odd = s % 2 === 0;
  // The part a degree falls in; the guard keeps an exact boundary in the next part.
  const part = (n: number) => Math.min(n - 1, Math.floor((d * n) / 30 + 1e-9));
  switch (v) {
    case 'rashi': return s;
    case 'hora': return (d < 15) === odd ? 4 : 3;
    case 'drekkana': return (s + part(3) * 4) % 12;
    case 'saptamsha': return (s + (odd ? 0 : 6) + part(7)) % 12;
    case 'navamsha': return (s * 9 + part(9)) % 12;
    case 'dashamsha': return (s + (odd ? 0 : 8) + part(10)) % 12;
    case 'dvadashamsha': return (s + part(12)) % 12;
    case 'shodashamsha': return ([0, 4, 8][s % 3] + part(16)) % 12;
    case 'trimshamsha': return (odd ? ODD_THIRTIETHS : EVEN_THIRTIETHS).find(([end]) => d < end)![1];
    case 'shashtyamsha': return (s + part(60)) % 12;
  }
}

/** First navamsha of a movable, fifth of a fixed, ninth of a dual rashi: the same rashi in both charts. */
export const isVargottama = (longitude: number) => vargaSign('navamsha', longitude) === vargaSign('rashi', longitude);

export type Standing = 'own' | 'greatFriend' | 'friend' | 'neutral' | 'enemy' | 'greatEnemy';
const BY_SUM: Record<number, Standing> = { 2: 'greatFriend', 1: 'friend', 0: 'neutral', [-1]: 'enemy', [-2]: 'greatEnemy' };

/** Natural and temporary friendship of `g` towards `lord` together. Source: BJ-NCS pp. 195-196 */
export function combinedStanding(g: ReadingGraha, lord: ReadingGraha, longitude: Record<ReadingGraha, number>): Standing {
  if (g === lord) return 'own';
  const f = FRIENDS[g];
  const natural = !f ? 0 : f.friend.includes(lord) ? 1 : f.enemy.includes(lord) ? -1 : 0;
  const away = ((vargaSign('rashi', longitude[lord]) - vargaSign('rashi', longitude[g]) + 12) % 12) + 1;
  return BY_SUM[natural + ([2, 3, 4, 10, 11, 12].includes(away) ? 1 : -1)];
}

/** In how many of the ten divisions a graha is in its own, a great friend's or its exaltation sign. Source: BJ-NCS p. 196 */
export function goodDivisions(g: ReadingGraha, longitude: Record<ReadingGraha, number>): number {
  return VARGAS.filter((v) => {
    const s = vargaSign(v, longitude[g]);
    return EXALTED[g] === s || ['own', 'greatFriend'].includes(combinedStanding(g, RASHI_LORD[s], longitude));
  }).length;
}
