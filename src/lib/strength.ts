// The six strengths (shadbala) of the seven grahas.
//
// Source: BJ-NCS pp. 227-242, which works every step on one chart; check-strength
// reruns that chart. Amounts are in kala, sixty to one amsha.
//
//   place     (p. 227-231)  exaltation, odd-even, seven divisions, kendra, drekkana
//   direction (p. 231-232)
//   time      (p. 232-236)  noon-midnight, fortnight, third of the day, lords of the time
//   motion    (p. 236-241)  declination and mean motion
//   nature    (p. 241)
//   sight     (p. 241-242)
//
// The verdict is the book's: under three amsha weak, over six full, between them
// middling (p. 242). Rahu and Ketu are given no strength (p. 229).
//
// Where the book's arithmetic slips (see the extract) the rule is followed, not
// the printed figure.
import { EXALTED, RASHI_LORD, type ReadingGraha } from '../data/jyotishReadings';
import { SEVEN_VARGAS, combinedStanding, vargaSign, type Standing } from './vargas';

export type SevenGraha = Exclude<ReadingGraha, 'Rahu' | 'Ketu'>;
export const SEVEN: SevenGraha[] = ['Surya', 'Chandra', 'Mangal', 'Budha', 'Guru', 'Shukra', 'Shani'];
export type StrengthClass = 'full' | 'middling' | 'weak';

export interface StrengthInput {
  longitude: Record<ReadingGraha, number>;
  lagna: number;
  /** Middle of the tenth house. */
  tenth: number;
  ayanamsa: number;
  /** Sun's hour angle, degrees from true noon, -180 to 180. */
  hourAngle: number;
  /** Sun's hour angle at sunset, degrees. */
  halfDay: number;
  /** Mean sidereal longitudes; `sun` also stands for Mercury and Venus. */
  mean: { sun: number; Mercury: number; Venus: number; Mars: number; Jupiter: number; Saturn: number };
  /** Days since the start of Kali, for the lords of the year and month. */
  kaliDay: number;
  /** Weekday of the birth from sunrise, 0 = Sunday. */
  weekday: number;
  /** Ghati since the weekday began at Lanka, for the lord of the hora. */
  weekdayGhati: number;
}

export interface Strength {
  place: { exaltation: number; oddEven: number; divisions: number; kendra: number; drekkana: number; total: number };
  direction: number;
  time: { noon: number; fortnight: number; third: number; lords: number; total: number };
  motion: { declination: number; mean: number; total: number };
  nature: number;
  sight: number;
  /** Sum in amsha. */
  total: number;
  word: StrengthClass;
}

const norm = (d: number) => ((d % 360) + 360) % 360;
/** Shorter arc between two longitudes, 0-180. */
const arc = (a: number, b: number) => { const d = norm(a - b); return d > 180 ? 360 - d : d; };
const sign = (lon: number) => Math.floor(norm(lon) / 30) % 12;

/** Degree of highest exaltation. Source: BJ-NCS p. 254 */
const EXALTED_AT: Record<SevenGraha, number> = { Surya: 10, Chandra: 3, Mangal: 28, Budha: 15, Guru: 5, Shukra: 27, Shani: 20 };
export const exaltationStrength = (g: SevenGraha, lon: number) => arc(lon, EXALTED[g] * 30 + EXALTED_AT[g] + 180) / 3;

/** Source: BJ-NCS p. 228 */
export function oddEvenStrength(g: SevenGraha, lon: number): number {
  const wantsEven = g === 'Chandra' || g === 'Shukra';
  const fits = (s: number) => (s % 2 === 1) === wantsEven;
  return (fits(sign(lon)) ? 15 : 0) + (fits(vargaSign('navamsha', lon)) ? 15 : 0);
}

const BY_STANDING: Record<Standing, number> = { own: 30, greatFriend: 22.5, friend: 15, neutral: 7.5, enemy: 3.75, greatEnemy: 1.875 };
/** Source: BJ-NCS pp. 230-231 */
export const divisionStrength = (g: SevenGraha, longitude: Record<ReadingGraha, number>) =>
  SEVEN_VARGAS.reduce((t, v) => t + BY_STANDING[combinedStanding(g, RASHI_LORD[vargaSign(v, longitude[g])], longitude)], 0);

/** Counted on the birth chart, by whole rashis, as the book's example does. Source: BJ-NCS p. 229 */
export const kendraStrength = (lon: number, lagna: number) => [60, 30, 15][((sign(lon) - sign(lagna) + 12) % 12) % 3];

/** Source: BJ-NCS p. 230 */
export function drekkanaStrength(g: SevenGraha, lon: number): number {
  const third = Math.min(2, Math.floor((norm(lon) % 30) / 10));
  const own = g === 'Shukra' || g === 'Chandra' ? 2 : g === 'Budha' || g === 'Shani' ? 1 : 0;
  return third === own ? 15 : 0;
}

/** Source: BJ-NCS p. 231. Each graha is measured from the house where it has none. */
export function directionStrength(g: SevenGraha, lon: number, lagna: number, tenth: number): number {
  const none = g === 'Shani' ? lagna : g === 'Surya' || g === 'Mangal' ? tenth + 180 : g === 'Chandra' || g === 'Shukra' ? tenth : lagna + 180;
  return arc(lon, none) / 3;
}

const NIGHT: SevenGraha[] = ['Chandra', 'Mangal', 'Shani'];
/** Source: BJ-NCS pp. 232-233 */
export function noonStrength(g: SevenGraha, hourAngle: number): number {
  if (g === 'Budha') return 60;
  const fromNoon = Math.abs(hourAngle) / 3;
  return NIGHT.includes(g) ? fromNoon : 60 - fromNoon;
}

/** Mercury in the rashi of a malefic is one. Source: BJ-NCS p. 250 */
export const mercuryAfflicted = (longitude: Record<ReadingGraha, number>) =>
  (['Surya', 'Mangal', 'Shani', 'Rahu', 'Ketu'] as ReadingGraha[]).some((g) => sign(longitude[g]) === sign(longitude.Budha));
const kind = (g: SevenGraha, longitude: Record<ReadingGraha, number>) =>
  g === 'Guru' || g === 'Shukra' || g === 'Chandra' || (g === 'Budha' && !mercuryAfflicted(longitude));

/** Source: BJ-NCS p. 233 */
export function fortnightStrength(g: SevenGraha, longitude: Record<ReadingGraha, number>): number {
  const good = arc(longitude.Chandra, longitude.Surya) / 3;
  return kind(g, longitude) ? good : 60 - good;
}

/**
 * Jupiter always, and one graha for the third of the day or night. Source: BJ-NCS p. 234
 * For the first third of the night the book prints the Sun; the Moon is used,
 * which is the graha it calls strong by night on p. 253.
 */
export function thirdStrength(g: SevenGraha, hourAngle: number, halfDay: number): number {
  if (g === 'Guru') return 60;
  const day = Math.abs(hourAngle) < halfDay;
  const passed = day ? (hourAngle + halfDay) / (2 * halfDay) : norm(hourAngle - halfDay) / (360 - 2 * halfDay);
  const third = Math.min(2, Math.floor(passed * 3));
  return (day ? ['Budha', 'Surya', 'Shani'] : ['Chandra', 'Shukra', 'Mangal'])[third] === g ? 60 : 0;
}

const WEEK: SevenGraha[] = ['Surya', 'Chandra', 'Mangal', 'Budha', 'Guru', 'Shukra', 'Shani'];
/** Lords of the year, month, day and hora. Source: BJ-NCS pp. 234-236 */
export function timeLords(kaliDay: number, weekday: number, weekdayGhati: number) {
  const left = (((Math.floor(kaliDay) - 373) % 2520) + 2520) % 2520;
  const nth = (n: number) => WEEK[(n + 6) % 7];
  return {
    year: nth((Math.floor(left / 360) * 3 + 1) % 7),
    month: nth((Math.floor(left / 30) * 2 + 1) % 7),
    day: WEEK[weekday],
    hora: WEEK[(weekday + 5 * Math.floor((weekdayGhati * 2) / 5)) % 7],
  };
}
const lordStrength = (g: SevenGraha, l: ReturnType<typeof timeLords>) =>
  (l.year === g ? 15 : 0) + (l.month === g ? 30 : 0) + (l.day === g ? 45 : 0) + (l.hora === g ? 60 : 0);

/** Declination by the book's own ten-degree table, greatest 24 degrees. Source: BJ-NCS p. 236 */
const DECLINATION = [0, 40, 80, 117, 151, 181, 206, 224, 236, 240];
export function tableDeclination(tropical: number): number {
  const lon = norm(tropical);
  const base = lon > 180 ? 360 - lon : lon;
  const reach = base > 90 ? 180 - base : base;
  const i = Math.min(8, Math.floor(reach / 10));
  const value = (DECLINATION[i] + ((DECLINATION[i + 1] - DECLINATION[i]) * (reach - i * 10)) / 10) / 10;
  return lon > 180 ? -value : value;
}
/** Source: BJ-NCS p. 237 */
export function declinationStrength(g: SevenGraha, tropical: number): number {
  const d = tableDeclination(tropical);
  const part = g === 'Budha' ? Math.abs(d) : g === 'Chandra' || g === 'Shani' ? -d : d;
  return ((24 + part) / 48) * 60;
}

/** Mean motional strength from the anomaly of conjunction. Source: BJ-NCS pp. 237-241 */
export function motionStrength(trueLon: number, meanLon: number, apex: number): number {
  const half = meanLon + (norm(trueLon - meanLon + 180) - 180) / 2;
  return arc(apex, half) / 3;
}

export const natureStrength = (g: SevenGraha) => ((['Shani', 'Mangal', 'Budha', 'Guru', 'Shukra', 'Chandra', 'Surya'].indexOf(g) + 1) * 60) / 7;

/** Sight in quarters at each whole rashi of distance, 0 to 12. Source: BJ-NCS p. 242 */
const SIGHT = [0, 0, 1, 3, 2, 0, 4, 3, 2, 1, 0, 0, 0];
export function sightValue(seen: number, seer: number): number {
  const d = norm(seen - seer) / 30;
  const i = Math.floor(d);
  return (SIGHT[i] + (SIGHT[i + 1] - SIGHT[i]) * (d - i)) * 15;
}
/** Benefic sight divided by five is added, malefic sight divided by four taken away. Source: BJ-NCS p. 242 */
function sightStrength(g: SevenGraha, longitude: Record<ReadingGraha, number>): number {
  let good = 0;
  let hard = 0;
  for (const o of SEVEN) {
    if (o === g) continue;
    const v = sightValue(longitude[g], longitude[o]);
    if (kind(o, longitude)) good += v; else hard += v;
  }
  return good / 5 - hard / 4;
}

export const strengthWord = (amsha: number): StrengthClass => (amsha < 3 ? 'weak' : amsha > 6 ? 'full' : 'middling');

export function sixStrengths(input: StrengthInput): Record<SevenGraha, Strength> {
  const { longitude, lagna, tenth, mean } = input;
  const lords = timeLords(input.kaliDay, input.weekday, input.weekdayGhati);
  const out = {} as Record<SevenGraha, Strength>;
  for (const g of SEVEN) {
    const lon = longitude[g];
    const p = {
      exaltation: exaltationStrength(g, lon), oddEven: oddEvenStrength(g, lon), divisions: divisionStrength(g, longitude),
      kendra: kendraStrength(lon, lagna), drekkana: drekkanaStrength(g, lon),
    };
    const place = { ...p, total: p.exaltation + p.oddEven + p.divisions + p.kendra + p.drekkana };
    const direction = directionStrength(g, lon, lagna, tenth);
    const t = {
      noon: noonStrength(g, input.hourAngle), fortnight: fortnightStrength(g, longitude),
      third: thirdStrength(g, input.hourAngle, input.halfDay), lords: lordStrength(g, lords),
    };
    const time = { ...t, total: t.noon + t.fortnight + t.third + t.lords };
    const declination = declinationStrength(g, lon + input.ayanamsa);
    const motionMean = g === 'Surya' ? declination : g === 'Chandra' ? t.fortnight
      : g === 'Budha' ? motionStrength(lon, mean.sun, mean.Mercury)
        : g === 'Shukra' ? motionStrength(lon, mean.sun, mean.Venus)
          : motionStrength(lon, g === 'Mangal' ? mean.Mars : g === 'Guru' ? mean.Jupiter : mean.Saturn, mean.sun);
    const motion = { declination, mean: motionMean, total: declination + motionMean };
    const nature = natureStrength(g);
    const sight = sightStrength(g, longitude);
    const total = (place.total + direction + time.total + motion.total + nature + sight) / 60;
    out[g] = { place, direction, time, motion, nature, sight, total, word: strengthWord(total) };
  }
  return out;
}
