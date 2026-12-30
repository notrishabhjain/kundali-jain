import { getLahiriAyanamsa } from './astronomy';
import { readChart, type ChartReading, type ReadingInput } from './readingEngine';
import type { ReadingGraha } from '../data/jyotishReadings';
import type { UserProfile } from './analysisSynthesizer';
import { getHalfDayArc, getMeanLongitude, getSunHourAngle, type GrahaChart } from './planets';
import { isCombust } from './combustion';
import { sixStrengths, type StrengthInput } from './strength';

/** Meridian of Lanka and Ujjain, where the weekday is reckoned to begin at six. */
const LANKA = 75.768;

export function strengthInput(chart: GrahaChart): StrengthInput {
  const { jde, lat, lng } = chart;
  const hourAngle = getSunHourAngle(jde, lng);
  const halfDay = getHalfDayArc(jde, lat);
  // Days since midnight before the first day of Kali, by local mean time. A birth
  // before sunrise still belongs to the weekday that began the morning before.
  const local = jde + lng / 360 - 588465.5;
  const beforeDawn = hourAngle < -halfDay && (local % 1) < 0.5;
  const kaliDay = Math.floor(local) - (beforeDawn ? 1 : 0);
  const mean = (n: Parameters<typeof getMeanLongitude>[0]) => getMeanLongitude(n, jde);
  return {
    longitude: Object.fromEntries(chart.grahas.map((g) => [g.key, g.siderealLongitude])) as Record<ReadingGraha, number>,
    lagna: chart.bhava.lagnaLongitude, tenth: chart.bhava.tenth, ayanamsa: getLahiriAyanamsa(jde), hourAngle, halfDay,
    mean: { sun: mean('Earth'), Mercury: mean('Mercury'), Venus: mean('Venus'), Mars: mean('Mars'), Jupiter: mean('Jupiter'), Saturn: mean('Saturn') },
    // Kali began on a Friday.
    kaliDay, weekday: (kaliDay + 5) % 7,
    weekdayGhati: (((getSunHourAngle(jde, LANKA) + 90 + 360) % 360) / 6),
  };
}

export function readingInput(chart: GrahaChart, dob: string): ReadingInput {
  const longitude = {} as Record<ReadingGraha, number>;
  const retrograde = {} as Record<ReadingGraha, boolean>;
  const combust = {} as Record<ReadingGraha, boolean>;
  const sun = chart.grahas.find((g) => g.key === 'Surya')!.siderealLongitude;
  for (const g of chart.grahas) {
    longitude[g.key as ReadingGraha] = g.siderealLongitude;
    retrograde[g.key as ReadingGraha] = g.retrograde;
    combust[g.key as ReadingGraha] = isCombust(g.key as ReadingGraha, g.siderealLongitude, sun, g.retrograde);
  }
  return {
    longitude, retrograde, combust, lagna: chart.bhava.lagnaLongitude, tenth: chart.bhava.tenth, chalit: chart.bhava.grahaChalit as Record<ReadingGraha, number>,
    strength: sixStrengths(strengthInput(chart)), ayanamsa: getLahiriAyanamsa(chart.jde), dob,
  };
}

const localIso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const cache = new WeakMap<object, { day: string; reading: ChartReading }>();

/** The chart reading for a profile as of today, or null without coordinates. */
export function getReading(profile: UserProfile, on: Date = new Date()): ChartReading | null {
  const chart = profile.grahaChart;
  if (!chart) return null;
  const day = localIso(on);
  const hit = cache.get(chart);
  if (hit?.day === day) return hit.reading;
  const reading = readChart(readingInput(chart, profile.formData.dob), day);
  cache.set(chart, { day, reading });
  return reading;
}
