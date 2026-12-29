// The house-boundary chart, tested on the worked example of the book it follows.
// Source: BJ-NCS pp. 178-181 (rising degree 4-23-25-27, tenth 1-24-43-21).
import { buildChalit, chalitHouse } from '../src/lib/chalit';
import { getLagna, getTenth, computeGrahaChart } from '../src/lib/planets';

const deg = (r: number, d: number, m: number, s: number) => r * 30 + d + m / 60 + s / 3600;
const near = (a: number, b: number) => Math.abs(((a - b + 540) % 360) - 180);
const fail: string[] = [];
let n = 0;
const ok = (what: string, good: boolean) => { n++; if (!good) fail.push(what); };

const c = buildChalit(deg(4, 23, 25, 27), deg(1, 24, 43, 21));
const MIDDLE = [[4, 23, 25, 27], [5, 23, 51, 25], [6, 24, 17, 23], [7, 24, 43, 21], [8, 24, 17, 23], [9, 23, 51, 25], [10, 23, 25, 27], [11, 23, 51, 25], [0, 24, 17, 23], [1, 24, 43, 21], [2, 24, 17, 23], [3, 23, 51, 25]];
const END = [[5, 8, 38, 26], [6, 9, 4, 24], [7, 9, 30, 22], [8, 9, 30, 22], [9, 9, 4, 24], [10, 8, 38, 26], [11, 8, 38, 26], [0, 9, 4, 24], [1, 9, 30, 22], [2, 9, 30, 22], [3, 9, 4, 24], [4, 8, 38, 26]];
MIDDLE.forEach((x, i) => ok(`middle of house ${i + 1}`, near(c.middle[i], deg(...(x as [number, number, number, number]))) < 3 / 3600));
END.forEach((x, i) => ok(`end of house ${i + 1}`, near(c.boundary[i], deg(...(x as [number, number, number, number]))) < 3 / 3600));
// Sun 0-10-7-34 is placed in the ninth, Moon 1-0-24-34 in the ninth, Mars 2-21-52-44 in the eleventh.
ok('Sun in the ninth', chalitHouse(c, deg(0, 10, 7, 34)) === 9);
ok('Moon in the ninth', chalitHouse(c, deg(1, 0, 24, 34)) === 9);
ok('Mars in the eleventh', chalitHouse(c, deg(2, 21, 52, 44)) === 11);

// On real charts: the tenth stands above the horizon, every house is a real arc,
// and no graha moves by more than one house from its whole-rashi place.
for (let k = 0; k < 400; k++) {
  const jde = 2433282.5 + k * 71.37;
  const lat = 8 + (k * 7) % 29;
  const lon = 69 + (k * 11) % 28;
  const lagna = getLagna(jde, lat, lon);
  const arc = (lagna - getTenth(jde, lon) + 360) % 360;
  ok(`tenth above the horizon at ${k}`, arc > 45 && arc < 135);
  const ch = buildChalit(lagna, getTenth(jde, lon));
  ch.middle.forEach((m, i) => ok(`house ${i + 1} holds its middle at ${k}`, chalitHouse(ch, m) === i + 1));
}
let moved = 0;
let total = 0;
for (let k = 0; k < 200; k++) {
  const dob = new Date(Date.UTC(1950, 0, 1 + k * 140)).toISOString().slice(0, 10);
  const chart = computeGrahaChart(dob, `${String(k % 24).padStart(2, '0')}:20`, 10 + (k % 24), 70 + (k % 25));
  for (const g of chart.grahas) {
    const by = (chart.bhava.grahaChalit[g.key] - chart.bhava.grahaBhava[g.key] + 12) % 12;
    total++;
    if (by) moved++;
    ok(`${g.key} moves by more than one house on ${dob}`, by === 0 || by === 1 || by === 11);
  }
}
if (fail.length) { console.error(`FAIL ${fail.length} of ${n}\n${fail.slice(0, 20).join('\n')}`); process.exit(1); }
console.log(`Chalit: ${n} checks pass, including the book's worked example. ${Math.round((moved / total) * 100)}% of grahas change house.`);
