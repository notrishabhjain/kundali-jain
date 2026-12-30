// When a graha is asta: too near the Sun to be seen.
//
// BJ-NCS uses combustion throughout (pp. 267, 313, 379, 454) but prints no
// degrees in the pages read, so they come from the Surya Siddhanta.
import type { ReadingGraha } from '../data/jyotishReadings';

/** Degrees from the Sun, direct and retrograde. */
export const COMBUST_WITHIN: Partial<Record<ReadingGraha, [number, number]>> = {
  Chandra: [12, 12], Mangal: [17, 17], Budha: [14, 12], Guru: [11, 11], Shukra: [10, 8], Shani: [15, 15],
};

export function isCombust(g: ReadingGraha, longitude: number, sun: number, retrograde: boolean): boolean {
  const limit = COMBUST_WITHIN[g];
  if (!limit) return false;
  const d = Math.abs(((longitude - sun + 540) % 360) - 180);
  return d < limit[retrograde ? 1 : 0];
}
