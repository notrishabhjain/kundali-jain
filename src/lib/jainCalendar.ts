// Which civil day a tithi is OBSERVED on, and the Digambar parvas that follow.
//
// The rule, in two parts:
//   1. A tithi counts for a day only if it still runs six ghati (2 h 24 min)
//      after sunrise.
//   2. A tithi that never does so is lost (kshaya) and is kept on the day it
//      begins. One that does so twice is kept on the first day.
//
// Source: SNG-2026 and EOJ-2024 (references/golden/digambar-calendars.json).
// The rule was tested against both published Digambar calendars, not assumed:
// it gives every usable date, where a plain sunrise rule misses the start of
// Dashalakshana 2026 and Mahavira Janma Kalyanaka 2026. check-calendar enforces it.
// The text of the rule: Pratishtha Pradip p. 17 (six ghati from sunrise, and the
// first day when it falls twice) and pp. 232-233, quoting Acharya Simhanandi's
// Vrata Tithi Nirnaya: "कुन्दकुन्दाद्युपदेशात् रस (६) घटिका ग्राह्या कार्या".
//
// A birth tithi, or the tithi running now, is a different question and stays
// with getJainPanchang and getAnchoredTithi.

import { getElongation, toJulianDay } from './astronomy';
import { anchorLocalHour } from './tithiAnchor';
import { getLunarMonth } from './lunarMonth';
import { JAIN_ANNUAL_FESTIVALS, type JainFestival } from '../data/jainFestivals';
import { TIRTHANKARAS, getKalyanakasForTithi } from '../data/tirthankaras';

const SIX_GHATI_DAYS = 6 / 60;
const ELONGATION_PER_DAY = 12.190749;
// Delhi: the panchang reference used across the app when no place is given.
const REF = { lat: 28.6139, lng: 77.209 };

export interface Place { lat: number; lng: number }

export interface ObservedTithi {
  /** 0-29; 14 is Purnima, 29 is Amavasya. */
  index: number;
  paksha: 'शुक्ल' | 'कृष्ण';
  /** 1-15 within the paksha. */
  num: number;
  masa: string;
  isAdhika: boolean;
  /** Lost tithi, kept on the day it begins. */
  kshaya: boolean;
  /** Second day of a tithi already kept yesterday. */
  repeat: boolean;
}

export const addDays = (dateStr: string, n: number): string =>
  new Date(Date.parse(`${dateStr}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);

export const toDateStr = (d: Date): string =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

function atSixGhati(dateStr: string, p: Place): { jde: number; elongation: number; index: number } {
  const jde = toJulianDay(dateStr, '00:00') + anchorLocalHour(dateStr, 'udaya', p.lat, p.lng) / 24 + SIX_GHATI_DAYS;
  const elongation = getElongation(jde);
  return { jde, elongation, index: Math.floor(elongation / 12) };
}

/** The tithi or tithis observed on a civil day. Two only when one is lost. */
export function getObservedTithis(dateStr: string, place: Place = REF): ObservedTithi[] {
  const prev = atSixGhati(addDays(dateStr, -1), place).index;
  const today = atSixGhati(dateStr, place);
  const next = atSixGhati(addDays(dateStr, 1), place).index;

  const make = (index: number, kshaya: boolean): ObservedTithi => {
    // Name the month from the middle of the tithi itself, so a lost tithi beside
    // a new or full moon is not given its neighbour's month.
    let delta = index * 12 + 6 - today.elongation;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    const m = getLunarMonth(today.jde + delta / ELONGATION_PER_DAY);
    return {
      index, kshaya,
      paksha: index < 15 ? 'शुक्ल' : 'कृष्ण',
      num: index < 15 ? index + 1 : index - 14,
      masa: m.name, isAdhika: m.isAdhika,
      repeat: !kshaya && prev === index,
    };
  };
  const out = [make(today.index, false)];
  if ((next - today.index + 30) % 30 === 2) out.push(make((today.index + 1) % 30, true));
  return out;
}

export interface Observance {
  date: string;
  endDate: string;
  kind: 'festival' | 'kalyanak' | 'parva';
  name: string;
  tithiHindi: string;
  festival?: JainFestival;
  /** Set when texts give another tithi for this kalyanak. */
  variantHindi?: string;
}

const TITHI_NAMES = ['प्रतिपदा', 'द्वितीया', 'तृतीया', 'चतुर्थी', 'पंचमी', 'षष्ठी', 'सप्तमी', 'अष्टमी',
  'नवमी', 'दशमी', 'एकादशी', 'द्वादशी', 'त्रयोदशी', 'चतुर्दशी'];
export const tithiName = (index: number): string =>
  index === 14 ? 'पूर्णिमा' : index === 29 ? 'अमावस्या' : TITHI_NAMES[index % 15];

const PARVA_INDEX = new Set([7, 13, 22, 28]);

/**
 * Every parva, kalyanak and ashtami/chaturdashi touching [from, from + days).
 * An intercalary (adhika) month carries only the fortnightly parvas.
 */
export function getObservances(from: string, days: number, place: Place = REF): Observance[] {
  // Longest parva is Solahkaran, about 32 days, so look that far either side.
  const PAD = 34;
  const list: { date: string; tithis: ObservedTithi[] }[] = [];
  for (let i = -PAD; i < days + PAD; i++) {
    const date = addDays(from, i);
    list.push({ date, tithis: getObservedTithis(date, place) });
  }

  const out: Observance[] = [];
  list.forEach(({ date, tithis }, i) => {
    for (const t of tithis) {
      if (t.repeat) continue;
      const label = `${t.masa} ${t.paksha} ${tithiName(t.index)}`;
      if (PARVA_INDEX.has(t.index)) {
        out.push({ date, endDate: date, kind: 'parva', name: `${t.paksha} ${tithiName(t.index)}`, tithiHindi: label });
      }
      if (t.isAdhika) continue;

      const covered = new Set<number>();
      for (const f of JAIN_ANNUAL_FESTIVALS) {
        const paksha = f.tithi_shukla_krishna === 'shukla' ? 'शुक्ल' : 'कृष्ण';
        if (paksha !== t.paksha || f.tithi_num !== t.num || !(f.months as string[]).includes(t.masa)) continue;
        if (f.kalyanakOf) covered.add(f.kalyanakOf);
        let endDate = date;
        if (f.endTithi || f.endsNextPratipada) {
          const endIndex = f.endTithi ? f.endTithi - 1 : 15;
          const end = list.slice(i + 1).find((d) => d.tithis.some((x) => x.index === endIndex && !x.repeat && !x.isAdhika));
          if (!end) continue; // beyond the padded window, so outside the range asked for
          endDate = end.date;
        }
        let start = date;
        if (f.fullDays) {
          const early = addDays(endDate, 1 - f.fullDays);
          if (early < start) start = early;
        }
        out.push({ date: start, endDate, kind: 'festival', name: f.name, tithiHindi: label, festival: f });
      }
      for (const k of getKalyanakasForTithi(t.masa, t.paksha, t.num)) {
        if (covered.has(k.id)) continue;
        out.push({
          date, endDate: date, kind: 'kalyanak',
          name: `${TIRTHANKARAS.find((x) => x.id === k.id)?.hindi_name ?? k.tirthankara} — ${k.eventHindi}`,
          tithiHindi: label, variantHindi: k.variantHindi,
        });
      }
    }
  });

  const last = addDays(from, days - 1);
  return out
    .filter((o) => o.endDate >= from && o.date <= last)
    .sort((a, b) => a.date.localeCompare(b.date));
}

/** The festival line for one day: the shortest parva first, then kalyanaks. */
export function getFestivalLine(dateStr: string, place: Place = REF): string | null {
  const len = (o: Observance) => Date.parse(o.endDate) - Date.parse(o.date);
  const all = getObservances(dateStr, 1, place);
  const names = [
    ...all.filter((o) => o.kind === 'festival').sort((a, b) => len(a) - len(b)),
    ...all.filter((o) => o.kind === 'kalyanak'),
  ].map((o) => o.name);
  return names.length ? names.join(' • ') : null;
}
