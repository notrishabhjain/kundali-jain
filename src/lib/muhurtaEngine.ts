// Favourable days, by the rules printed in Digambar books.
//
// Source, by key:
//   BJ-NCS  Bharatiya Jyotish: tithi classes p. 114, weekday and star faults
//           p. 117, weekdays p. 120, gulika pp. 158-159, general faults p. 467,
//           each work pp. 471-485
//   KPC     Kevalajnana Prashna Chudamani, Dr. Nemichandra Shastri's appendices:
//           amrita-siddhi pp. 27-28, faults pp. 165-166, mantra-siddhi p. 185
//   PP      Pratishtha Pradip, Pt. Nathulal Jain: sarvartha-siddhi p. 16, ravi
//           yoga and visha triples p. 18
//   MC      Muhurta Chintamani, NOT a Jain book: durmuhurta and abhijit pp. 274-275.
//           Bharatiya Jyotish takes its star classes from it. Labelled on screen.
//   AGD     Anagara Dharmamrita 8/79 and Kartikeyanupreksha 354, through JainKosh:
//           the three times of worship, three ghati either side of sunrise, noon
//           and sunset
//
// Until 2026-12-29 this file scored days out of 100 from karma levels. No text
// has such a score, so it is gone: a day now either passes the printed rules for
// a work or it does not.
//
// This app's own: at least two hours must be free of every fault, and the
// daylight is checked every quarter of an hour.
import { b as pair, type Bi } from '../data/bi';
import { getElongation, getMoonSiderealLongitude, getSunSiderealLongitude, toJulianDay } from './astronomy';
import { calculateKarana, calculateYoga, getVarjitYogas, isSiddhaCombo } from './calendarEngine';
import { addDays, type Place } from './jainCalendar';
import { getLunarMonth } from './lunarMonth';
import { calculateApparentSunTimes } from './sunriseEngine';

const STAR = 360 / 27;
const starOf = (lon: number) => Math.min(26, Math.floor(lon / STAR));
const weekdayOf = (date: string) => new Date(`${date}T00:00:00Z`).getUTCDay();

const UTTARAS = [11, 20, 25];
const PURVAS = [10, 19, 24];

export type WorkKey = 'mantra' | 'vidhan' | 'study' | 'travel' | 'house' | 'entry' | 'shop' | 'job';
export interface Work {
  key: WorkKey;
  name: Bi;
  /** 0 = Ashwini. */
  stars: number[];
  /** 0 = Sunday. */
  days: number[];
  /** Tithis 1-15 of either fortnight; amavasya is 30. */
  tithis: number[];
  /** Religious work leaves out the rules about a person's own star and rashi. */
  dharma: boolean;
  source: 'BJ' | 'KPC';
  page: number;
}

const ALL_BUT = (...no: number[]) => [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 30].filter((t) => !no.includes(t));
export const WORKS: Work[] = [
  { key: 'mantra', name: pair('मंत्र-जाप का अनुष्ठान', 'Beginning a mantra practice'), dharma: true, source: 'KPC', page: 185,
    stars: [11, 12, 0, 21, 15, 4], days: [0, 1, 3, 4, 5], tithis: [2, 3, 5, 7, 10, 11, 13, 15] },
  { key: 'vidhan', name: pair('विधान या शान्ति-पूजा', 'A vidhan or shanti puja'), dharma: true, source: 'BJ', page: 483,
    stars: [0, 7, 12, ...UTTARAS, 3, 26, 21, 22, 23, 6, 14, 16, 9], days: [1, 3, 4, 5], tithis: ALL_BUT(4, 8, 9, 14, 15, 30) },
  { key: 'study', name: pair('पढ़ाई आरम्भ', 'Beginning a course of study'), dharma: false, source: 'BJ', page: 471,
    stars: [4, 5, 6, 12, 13, 14, 21, 22, 23, 0, 18, ...PURVAS, 7, 8], days: [0, 4, 5], tithis: [2, 3, 5, 6, 10, 11, 12] },
  { key: 'travel', name: pair('यात्रा', 'A journey'), dharma: false, source: 'BJ', page: 473,
    stars: [0, 6, 16, 4, 7, 26, 12, 21, 22], days: [0, 1, 2, 3, 4, 5, 6], tithis: [2, 3, 5, 7, 10, 11, 13] },
  { key: 'house', name: pair('गृह-निर्माण आरम्भ', 'Beginning to build a house'), dharma: false, source: 'BJ', page: 482,
    stars: [4, 7, 16, 22, 23, 13, 12, 14, 3, 26, ...UTTARAS], days: [1, 3, 4, 5, 6], tithis: [2, 3, 5, 7, 10, 11, 13] },
  { key: 'entry', name: pair('नए घर में प्रवेश', 'Moving into a new house'), dharma: false, source: 'BJ', page: 482,
    stars: [...UTTARAS, 3, 4, 13, 16, 26], days: [1, 3, 4, 5, 6], tithis: [2, 3, 5, 6, 7, 10, 11, 12, 13] },
  { key: 'shop', name: pair('दुकान खोलना', 'Opening a shop'), dharma: false, source: 'BJ', page: 484,
    stars: [3, ...UTTARAS, 12, 7, 13, 26, 16, 4, 0], days: [1, 3, 4, 5], tithis: ALL_BUT(4, 9, 14, 30) },
  { key: 'job', name: pair('नौकरी आरम्भ', 'Starting a job'), dharma: false, source: 'BJ', page: 485,
    stars: [12, 13, 16, 26, 0, 4, 7], days: [0, 3, 4, 5], tithis: ALL_BUT(4, 9, 14, 30) },
];

/** Star that burns each weekday. Source: BJ-NCS p. 117; PP p. 16 */
const DAGDHA_STAR = [1, 13, 20, 22, 11, 17, 26];
/** Source: KPC pp. 27-28, quoting Acharya Vasunandi */
const AMRITA_SIDDHI = [[12, 6, 7], [4, 3], [0, 26], [16, 23], [...UTTARAS, 7], [21, 26], [15, 2, 3, 21]];
/** Source: PP p. 16 */
const SARVARTHA_SIDDHI = [
  [12, 18, ...UTTARAS, 7, 0], [21, 3, 4, 7, 16], [0, 25, 2, 8], [3, 16, 12, 2, 4], [26, 16, 0, 6, 7], [26, 16, 0, 6, 21], [21, 3, 14],
];
/** Weekday, tithi and star that spoil a siddhi yoga when they meet. Source: PP p. 18 */
const VISHA_TRIPLE: [number, number][] = [[5, 12], [6, 4], [7, 0], [8, 16], [9, 7], [10, 26], [11, 3]];
/** Stars from the Sun's to the Moon's, inclusive. Source: PP p. 18 */
const RAVI = [4, 6, 9, 10, 13, 20];

const YOGA_NAME = {
  siddha: pair('सिद्ध योग', 'Siddha yoga'), amrita: pair('अमृत-सिद्धि योग', 'Amrita-siddhi yoga'),
  sarvartha: pair('सर्वार्थ-सिद्धि योग', 'Sarvartha-siddhi yoga'), ravi: pair('रवि योग', 'Ravi yoga'),
};

/** Yogas that favour a beginning when this weekday, tithi and star meet. */
export function goodYogas(weekday: number, tithi: number, star: number, sunStar: number): Bi[] {
  const [vt, vs] = VISHA_TRIPLE[weekday];
  if (tithi === vt && star === vs) return [];
  const out: Bi[] = [];
  if (isSiddhaCombo(weekday, tithi)) out.push(YOGA_NAME.siddha);
  if (AMRITA_SIDDHI[weekday].includes(star)) out.push(YOGA_NAME.amrita);
  if (SARVARTHA_SIDDHI[weekday].includes(star)) out.push(YOGA_NAME.sarvartha);
  if (RAVI.includes(((star - sunStar + 27) % 27) + 1)) out.push(YOGA_NAME.ravi);
  return out;
}
/** Faults of a weekday with a tithi or star. */
export function weekdayFaults(weekday: number, tithi: number, star: number): Bi[] {
  const v = getVarjitYogas(weekday, tithi);
  const [vt, vs] = VISHA_TRIPLE[weekday];
  return [
    ...(v.dagdha ? [pair('दग्ध तिथि', 'burnt tithi')] : []),
    ...(v.visha || (tithi === vt && star === vs) ? [pair('विष योग', 'visha yoga')] : []),
    ...(v.hutashan ? [pair('हुताशन योग', 'hutashana yoga')] : []),
    ...(DAGDHA_STAR[weekday] === star ? [pair('दग्ध नक्षत्र', 'burnt star')] : []),
  ];
}

interface Slot { hour: number; tithiIndex: number; star: number; sunStar: number; rashi: number; blocked: boolean }
interface DayLimbs { date: string; weekday: number; excluded: boolean; masa: string; slots: Slot[] }

/** Sunrise and sunset as Indian clock hours; 6 and 18 where the Sun does neither. */
function sunHours(date: string, place: Place): { rise: number; set: number } {
  const s = calculateApparentSunTimes(date, place.lat, place.lng);
  return s.polarDay || s.polarNight ? { rise: 6, set: 18 } : { rise: s.sunriseLocalHours, set: s.sunsetLocalHours };
}
const indexAt = (date: string, hour: number) => Math.floor(getElongation(toJulianDay(date, '00:00') + hour / 24) / 12);

function dayLimbs(date: string, place: Place): DayLimbs {
  const weekday = weekdayOf(date);
  const { rise, set } = sunHours(date, place);
  const today = indexAt(date, rise);
  const next = indexAt(addDays(date, 1), rise);
  const prev = indexAt(addDays(date, -1), rise);
  // A lost or doubled tithi. Source: BJ-NCS p. 467
  const uneven = (next - today + 30) % 30 !== 1 || (today - prev + 30) % 30 === 0;
  const month = getLunarMonth(toJulianDay(date, '00:00') + rise / 24);
  const [gFrom, gTo] = gulikaPart(weekday, rise, set);
  const slots: Slot[] = [];
  for (let hour = rise; hour + 0.25 <= set; hour += 0.25) {
    const jde = toJulianDay(date, '00:00') + (hour + 0.125) / 24;
    const elong = getElongation(jde);
    const moon = getMoonSiderealLongitude(jde);
    const sunLon = getSunSiderealLongitude(jde);
    const tithiIndex = Math.floor(elong / 12);
    const yoga = calculateYoga(sunLon, moon).index;
    slots.push({
      hour, tithiIndex, star: starOf(moon), sunStar: starOf(sunLon), rashi: Math.floor(moon / 30),
      // Bhadra, vyatipata, vaidhriti and gulika. Source: BJ-NCS p. 467
      blocked: calculateKarana(tithiIndex + 1, elong - tithiIndex * 12 >= 6).isVishti || yoga === 16 || yoga === 26 || (hour + 0.25 > gFrom && hour < gTo),
    });
  }
  return { date, weekday, excluded: uneven || month.isAdhika, masa: month.name, slots };
}

const toClock = (hour: number) => {
  const m = (Math.round(hour * 60) + 1440) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
};

export interface GoodDay {
  date: string;
  from: string;
  to: string;
  tithiIndex: number;
  masa: string;
  star: number;
  yogas: Bi[];
}

const TWO_HOURS = 8;
const tithiNumber = (index: number) => (index === 29 ? 30 : (index % 15) + 1);

/** Next days, within `days`, on which a work passes every printed rule. */
export function findGoodDays(work: Work, from: string, place: Place, birth: { star: number; rashi: number }, days = 90, limit = 6): GoodDay[] {
  const out: GoodDay[] = [];
  for (let i = 0; i < days && out.length < limit; i++) {
    const date = addDays(from, i);
    if (!work.days.includes(weekdayOf(date))) continue;
    const day = limbs(date, place);
    if (day.excluded) continue;
    const fits = (s: Slot) => {
      const tithi = tithiNumber(s.tithiIndex);
      if (s.blocked || !work.tithis.includes(tithi) || !work.stars.includes(s.star)) return false;
      if (weekdayFaults(day.weekday, Math.min(tithi, 15), s.star).length) return false;
      if (work.dharma) return true;
      // The birth star, and the Moon in the 4th, 8th or 12th from the birth rashi.
      // Source: KPC p. 165; BJ-NCS p. 472
      return s.star !== birth.star && ![3, 7, 11].includes((s.rashi - birth.rashi + 12) % 12);
    };
    let best: Slot[] = [];
    let run: Slot[] = [];
    for (const s of day.slots) {
      run = fits(s) ? [...run, s] : [];
      if (run.length > best.length) best = run;
    }
    if (best.length < TWO_HOURS) continue;
    const s = best[0];
    out.push({
      date, from: toClock(s.hour), to: toClock(best[best.length - 1].hour + 0.25), tithiIndex: s.tithiIndex, masa: day.masa, star: s.star,
      yogas: goodYogas(day.weekday, Math.min(tithiNumber(s.tithiIndex), 15), s.star, s.sunStar),
    });
  }
  return out;
}
const seen = new Map<string, DayLimbs>();
function limbs(date: string, place: Place): DayLimbs {
  const key = `${date}|${place.lat}|${place.lng}`;
  let day = seen.get(key);
  if (!day) {
    if (seen.size > 400) seen.clear();
    seen.set(key, day = dayLimbs(date, place));
  }
  return day;
}

// ─── The day's fixed parts ───────────────────────────────────────────────────

/** Eight parts of the day from the weekday's lord; Saturn's is gulika. Source: BJ-NCS pp. 158-159 */
function gulikaPart(weekday: number, rise: number, set: number): [number, number] {
  const part = (set - rise) / 8;
  const n = 6 - weekday;
  return [rise + n * part, rise + (n + 1) * part];
}
/** The night's parts begin with the fifth lord from the day's. Source: BJ-NCS p. 159 */
export const gulikaNightPart = (weekday: number) => (6 - ((weekday + 4) % 7)) + 1;
export const gulikaDayPart = (weekday: number) => 7 - weekday;

/** Source: Anagara Dharmamrita 8/79. A ghati is 24 minutes. */
const THREE_GHATI = 3 * 0.4;

/** Which of the day's fifteen muhurtas are durmuhurta. Source: MC pp. 274-275 */
export const DURMUHURTA: number[][] = [[14], [9, 12], [4], [8], [6, 12], [4, 9], [1, 2]];

export interface DayWindow { key: 'worship' | 'abhijit' | 'gulika' | 'gulikaNight' | 'durmuhurta'; name: Bi; from: string; to: string; good: boolean; note: Bi }

export function getDayWindows(date: string, place: Place): DayWindow[] {
  const { rise, set } = sunHours(date, place);
  const weekday = weekdayOf(date);
  const muhurta = (set - rise) / 15;
  const night = (rise + 24 - set) / 8;
  const [gFrom, gTo] = gulikaPart(weekday, rise, set);
  const gn = gulikaNightPart(weekday);
  const noon = (rise + set) / 2;
  const out: DayWindow[] = ([[rise, pair('सुबह की सामायिक', 'Morning samayika')], [noon, pair('दोपहर की सामायिक', 'Noon samayika')], [set, pair('शाम की सामायिक', 'Evening samayika')]] as const)
    .map(([mid, name]) => ({ key: 'worship', name, from: toClock(mid - THREE_GHATI), to: toClock(mid + THREE_GHATI), good: true,
      note: pair('सामायिक, वन्दना और जाप का काल। शास्त्र में हर सन्ध्या पर छह घड़ी तक का समय कहा है।', 'The time for samayika, worship and recitation. The texts give up to six ghati at each of the three junctions.') }));
  // On Wednesday the eighth muhurta is itself counted as durmuhurta.
  if (weekday !== 3) out.push({ key: 'abhijit', name: pair('अभिजित मुहूर्त', 'Abhijit muhurta'), from: toClock(rise + 7 * muhurta), to: toClock(rise + 8 * muhurta), good: true,
    note: pair('दिन के पन्द्रह भागों में आठवाँ। हर शुभ कार्य के लिए अच्छा।', 'The eighth of the day’s fifteen parts. Good for every auspicious work.') });
  out.push({ key: 'gulika', name: pair('गुलिक काल, दिन', 'Gulika, day'), from: toClock(gFrom), to: toClock(gTo), good: false,
    note: pair('दिन के आठ भागों में शनि का भाग। नया शुभ कार्य इसमें आरम्भ न करें।', 'Saturn’s part of the day’s eight. Do not begin an auspicious work in it.') });
  DURMUHURTA[weekday].forEach((n) => out.push({ key: 'durmuhurta', name: pair('दुर्मुहूर्त', 'Durmuhurta'), from: toClock(rise + (n - 1) * muhurta), to: toClock(rise + n * muhurta), good: false,
    note: pair('यह भाग मुहूर्त चिन्तामणि से है, जो जैन ग्रंथ नहीं है। नया कार्य टालना चाहें तो टालें।', 'This part comes from Muhurta Chintamani, which is not a Jain text. Avoid beginning new work in it if you wish.') }));
  out.push({ key: 'gulikaNight', name: pair('गुलिक काल, रात', 'Gulika, night'), from: toClock(set + (gn - 1) * night), to: toClock(set + gn * night), good: false,
    note: pair('रात के आठ भागों में शनि का भाग।', 'Saturn’s part of the night’s eight.') });
  return out;
}

/** The yogas and faults of the day as it stands at sunrise. */
export function getDayYogas(date: string, place: Place): { good: Bi[]; faults: Bi[] } {
  const first = limbs(date, place).slots[0];
  if (!first) return { good: [], faults: [] };
  const weekday = weekdayOf(date);
  const tithi = Math.min(tithiNumber(first.tithiIndex), 15);
  return { good: goodYogas(weekday, tithi, first.star, first.sunStar), faults: weekdayFaults(weekday, tithi, first.star) };
}
