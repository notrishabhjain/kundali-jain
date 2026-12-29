// The twelve houses with their middles and boundaries, and the house each graha
// falls in by them (chalit chakra).
//
// Source: BJ-NCS pp. 177-181. The first house is centred on the rising degree and
// the tenth on the degree crossing the meridian. The arc from the first to the
// fourth is cut into six, which gives the middles and boundaries of houses 1-3;
// what is left of 30 degrees after one such part gives houses 4-6; the other six
// are opposite. A graha before a boundary belongs to the house behind it and one
// past the boundary to the house ahead (p. 180, note).
const norm = (d: number) => ((d % 360) + 360) % 360;

export interface Chalit {
  /** Middle of houses 1-12, sidereal degrees. */
  middle: number[];
  /** Boundary at the end of houses 1-12. */
  boundary: number[];
}

export function buildChalit(lagna: number, tenth: number): Chalit {
  const part = norm(tenth + 180 - lagna) / 6;
  const rest = 30 - part;
  const middle: number[] = [];
  const boundary: number[] = [];
  let at = lagna;
  for (let h = 0; h < 6; h++) {
    const step = h < 3 ? part : rest;
    middle[h] = norm(at);
    boundary[h] = norm(at + step);
    middle[h + 6] = norm(at + 180);
    boundary[h + 6] = norm(at + step + 180);
    at += 2 * step;
  }
  return { middle, boundary };
}

/** House 1-12 of a longitude. */
export function chalitHouse(c: Chalit, lon: number): number {
  for (let h = 0; h < 12; h++) {
    const start = c.boundary[(h + 11) % 12];
    if (norm(lon - start) < norm(c.boundary[h] - start)) return h + 1;
  }
  return 1;
}
