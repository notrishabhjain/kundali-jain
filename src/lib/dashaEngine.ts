// Jain karma dasha: an order of contemplation over the eight karmas, in three
// levels (mahādaśā → antardaśā → pratyantardaśā). Not Vedic Vimśottarī.
//
// WHAT RESTS ON TEXT
//  - Order of the eight karmas. Source: GKK §20
//  - Length of each period follows the greatest sthiti of that karma, 30/30/30/70/
//    20/20/30 koḍākoḍī sāgara. Source: GKK §127
//  - Āyu's share is the smallest. Source: GKK §192
//  - The cycle is 120 years, the greatest human lifespan as the fifth ara opens.
//    Source: TLP-1 ch. 4
//
// WHAT IS THIS APP'S OWN ARRANGEMENT (sankalita, labelled so on screen)
//  - Dividing one life among the karmas at all, half a year per koḍākoḍī, equal
//    treatment of sub-periods, and nakshatra-index mod 8 choosing the start.
//    No Digambar text states these; data/karmaUdaya.ts lists where they were looked for.
//  - All eight karmas are in udaya together, so a period names what to work on.
//    It never means that only this karma is bearing fruit. Source: GKK (udaya)
//
// The earlier allotment (15/9/10/28/4/12/8/14, with a 1.4× stretch for Mohaniya
// and Antaraya and a tithi coefficient, PARITY-REPORT-2026) is superseded: it
// claimed to follow sthiti but gave the four equal-sthiti karmas 15, 9, 10 and
// 14 years, and neither multiplier has a textual basis. See
// references/extracted/GKK__abadha_nisheka_udaya_nokarma.md.
import { getNakshatraByDegree } from '../data/nakshatras';
import { DASHA_YEARS, KARMA_UDAYA } from '../data/karmaUdaya';

/** Order in which the text itself lists the eight. Source: GKK §20 */
export const JAIN_DASHA_ORDER: string[] = KARMA_UDAYA.map((k) => k.key);

/** Years per karma in one cycle, derived from sthiti in data/karmaUdaya.ts. */
export const JAIN_DASHA_YEARS: Record<string, number> = DASHA_YEARS;

const CYCLE_YEARS = JAIN_DASHA_ORDER.reduce((t, k) => t + JAIN_DASHA_YEARS[k], 0);

export const JAIN_DASHA_HINDI: Record<string, string> = {
  Gyanavaraniya: 'ज्ञानावरणीय', Darshanavaraniya: 'दर्शनावरणीय', Vedaniya: 'वेदनीय', Mohaniya: 'मोहनीय',
  Ayushya: 'आयुष्य', Naam: 'नाम', Gotra: 'गोत्र', Antaraya: 'अंतराय'
};

export interface AntardashaInfo {
  lord: string;
  lord_hindi: string;
  yearsTotal: number;
  startDate: string;
  endDate: string;
  yearsRemaining: number;
}

export interface PratyantardashInfo {
  lord: string;
  lord_hindi: string;
  startDate: string;
  endDate: string;
  daysRemaining: number;
}

export interface DashaInfo {
  lord: string;
  lord_hindi: string;
  yearsTotal: number;
  startDate: string;
  endDate: string;
  yearsRemaining: number;
  antardasha: string;
  antardasha_hindi: string;
  antardashaInfo: AntardashaInfo;
  pratyantardasha: PratyantardashInfo;
}

const DAY_MS = 86_400_000;
const DAYS_PER_YEAR = 365.2425;

/** Whole days since 1970-01-01, on the civil calendar (no time-zone drift). */
const civilDay = (y: number, m: number, d: number) => {
  const t = new Date(0);
  t.setUTCFullYear(y, m - 1, d);
  return Math.round(t.getTime() / DAY_MS);
};
const dayToDateString = (day: number) => new Date(Math.floor(day) * DAY_MS).toISOString().slice(0, 10);
const round = (n: number, places: number) => Math.round(n * 10 ** places) / 10 ** places;

export interface DashaSpan {
  lord: string;
  lord_hindi: string;
  /** Days since 1970-01-01; end is exclusive and equals the next start. */
  start: number;
  end: number;
}

/** The eight periods inside [start, end), beginning with `firstIndex`. */
export function subdivideDasha(firstIndex: number, start: number, end: number): DashaSpan[] {
  const out: DashaSpan[] = [];
  let used = 0;
  for (let i = 0; i < 8; i++) {
    const lord = JAIN_DASHA_ORDER[(firstIndex + i) % 8];
    const from = start + ((end - start) * used) / CYCLE_YEARS;
    used += JAIN_DASHA_YEARS[lord];
    const to = i === 7 ? end : start + ((end - start) * used) / CYCLE_YEARS;
    out.push({ lord, lord_hindi: JAIN_DASHA_HINDI[lord], start: from, end: to });
  }
  return out;
}

/** The 120-year cycle a birth falls in. It opens before birth, by the part of
 *  the birth nakshatra the Moon had already crossed. */
export function dashaCycle(siderealDeg: number, dobStr: string): DashaSpan[] {
  const nakshatra = getNakshatraByDegree(siderealDeg);
  const first = nakshatra.index % 8;
  const span = 360 / 27;
  const inside = (((siderealDeg % 360) + 360) % 360) - nakshatra.index * span;
  const elapsed = Math.max(0, Math.min(1, inside / span));
  const [y, m, d] = dobStr.split('-').map(Number);
  const start = civilDay(y, m, d) - elapsed * JAIN_DASHA_YEARS[JAIN_DASHA_ORDER[first]] * DAYS_PER_YEAR;
  return subdivideDasha(first, start, start + CYCLE_YEARS * DAYS_PER_YEAR);
}

export function calculateDasha(siderealDeg: number, dobStr: string, on: Date = new Date()): DashaInfo {
  const [by, bm, bd] = dobStr.split('-').map(Number);
  // A birth date still to come is read as of the birth itself.
  const today = Math.max(civilDay(on.getFullYear(), on.getMonth() + 1, on.getDate()), civilDay(by, bm, bd));
  let cycle = dashaCycle(siderealDeg, dobStr);
  // Past 120 years the same order simply repeats.
  while (today >= cycle[7].end) {
    cycle = subdivideDasha(JAIN_DASHA_ORDER.indexOf(cycle[0].lord), cycle[7].end, cycle[7].end + CYCLE_YEARS * DAYS_PER_YEAR);
  }
  const at = (spans: DashaSpan[]) => spans.find((s) => today < s.end) ?? spans[7];
  const index = (s: DashaSpan) => JAIN_DASHA_ORDER.indexOf(s.lord);

  const maha = at(cycle);
  const antar = at(subdivideDasha(index(maha), maha.start, maha.end));
  const prat = at(subdivideDasha(index(antar), antar.start, antar.end));
  const years = (days: number) => Math.max(0, days) / DAYS_PER_YEAR;

  return {
    lord: maha.lord,
    lord_hindi: maha.lord_hindi,
    yearsTotal: round(years(maha.end - maha.start), 1),
    startDate: dayToDateString(maha.start),
    endDate: dayToDateString(maha.end),
    yearsRemaining: round(years(maha.end - today), 1),
    antardasha: antar.lord,
    antardasha_hindi: antar.lord_hindi,
    antardashaInfo: {
      lord: antar.lord,
      lord_hindi: antar.lord_hindi,
      yearsTotal: round(years(antar.end - antar.start), 2),
      startDate: dayToDateString(antar.start),
      endDate: dayToDateString(antar.end),
      yearsRemaining: round(years(antar.end - today), 1),
    },
    pratyantardasha: {
      lord: prat.lord,
      lord_hindi: prat.lord_hindi,
      startDate: dayToDateString(prat.start),
      endDate: dayToDateString(prat.end),
      daysRemaining: Math.round(Math.max(0, prat.end - today)),
    },
  };
}
