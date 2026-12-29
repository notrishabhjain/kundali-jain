import { getLahiriAyanamsa } from './astronomy';
import { readChart, type ChartReading, type ReadingInput } from './readingEngine';
import type { ReadingGraha } from '../data/jyotishReadings';
import type { UserProfile } from './analysisSynthesizer';
import type { GrahaChart } from './planets';

export function readingInput(chart: GrahaChart, dob: string): ReadingInput {
  const longitude = {} as Record<ReadingGraha, number>;
  const retrograde = {} as Record<ReadingGraha, boolean>;
  for (const g of chart.grahas) {
    longitude[g.key as ReadingGraha] = g.siderealLongitude;
    retrograde[g.key as ReadingGraha] = g.retrograde;
  }
  return { longitude, retrograde, lagna: chart.bhava.lagnaLongitude, chalit: chart.bhava.grahaChalit as Record<ReadingGraha, number>, ayanamsa: getLahiriAyanamsa(chart.jde), dob };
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
