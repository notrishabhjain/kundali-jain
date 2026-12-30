// The six strengths and the ten divisional charts, on the book's worked chart.
// Source: BJ-NCS pp. 168, 181-192, 227-242 (birth of 10 April 1944 in the book)
import type { ReadingGraha } from '../src/data/jyotishReadings';
import {
  SEVEN, declinationStrength, directionStrength, drekkanaStrength, exaltationStrength, fortnightStrength, kendraStrength, motionStrength,
  natureStrength, noonStrength, oddEvenStrength, sightValue, sixStrengths, strengthWord, tableDeclination, thirdStrength, timeLords, type SevenGraha,
} from '../src/lib/strength';
import { combinedStanding, isVargottama, vargaSign, type Varga } from '../src/lib/vargas';
import { computeGrahaChart } from '../src/lib/planets';
import { strengthInput } from '../src/lib/reading';

const deg = (r: number, d: number, m = 0, s = 0) => r * 30 + d + m / 60 + s / 3600;
const fail: string[] = [];
let n = 0;
const ok = (what: string, good: boolean) => { n++; if (!good) fail.push(what); };
const near = (what: string, got: number, want: number, tol = 0.03) => ok(`${what}: ${got.toFixed(3)}, expected ${want}`, Math.abs(got - want) <= tol);

const LAGNA = deg(4, 23, 25, 27);
const TENTH = deg(1, 24, 43, 21);
// Saturn's degree is not legible in the scan; its divisions place it in the first three degrees of Gemini.
const L: Record<ReadingGraha, number> = {
  Surya: deg(0, 10, 7, 34), Chandra: deg(1, 0, 24, 34), Mangal: deg(2, 21, 52, 44), Budha: deg(0, 23, 21, 31),
  Guru: deg(3, 24, 7, 32), Shukra: deg(11, 23, 20, 10), Shani: deg(2, 2), Rahu: deg(3, 8), Ketu: deg(9, 8),
};

// 1. Divisional charts, pp. 181-191
const V: [Varga, Partial<Record<ReadingGraha | 'lagna', number>>][] = [
  ['hora', { lagna: 3, Surya: 4, Chandra: 3, Mangal: 3, Budha: 3, Guru: 4, Shukra: 4, Shani: 4 }],
  ['drekkana', { lagna: 0, Surya: 4, Chandra: 1, Mangal: 10, Budha: 8, Guru: 11, Shukra: 7, Shani: 2, Rahu: 3, Ketu: 9 }],
  // p. 184 names Aquarius for the lagna and p. 186 Gemini for Mars; the book's own tables give Capricorn and Aries.
  ['saptamsha', { lagna: 9, Surya: 2, Chandra: 7, Mangal: 7, Budha: 5, Guru: 2, Shukra: 10, Shani: 2 }],
  ['navamsha', { lagna: 7, Surya: 3, Chandra: 9, Mangal: 0, Budha: 7, Guru: 10, Shukra: 10, Shani: 6 }],
  ['dashamsha', { lagna: 11, Surya: 3, Mangal: 9, Budha: 7, Guru: 7, Shukra: 2, Shani: 2 }],
  ['dvadashamsha', { lagna: 1 }], ['shodashamsha', { lagna: 4 }], ['trimshamsha', { lagna: 2, Surya: 8 }], ['shashtyamsha', { lagna: 2 }],
];
for (const [v, row] of V) for (const [g, want] of Object.entries(row))
  ok(`${v} of ${g}`, vargaSign(v, g === 'lagna' ? LAGNA : L[g as ReadingGraha]) === want);
// p. 186: first of a movable, fifth of a fixed, last of a dual rashi
[deg(0, 1), deg(1, 14), deg(2, 28)].forEach((x) => ok(`${x} vargottama`, isVargottama(x)));
ok('Sun in Aries 10-7 is not vargottama', !isVargottama(L.Surya));

// 2. Friendship, pp. 195-196 with the examples of pp. 230-231
ok('Sun is a great friend of Mars', combinedStanding('Surya', 'Mangal', L) === 'greatFriend');
ok('Moon is a friend of Venus', combinedStanding('Chandra', 'Shukra', L) === 'friend');
ok('Mars is a great friend of the Moon', combinedStanding('Mangal', 'Chandra', L) === 'greatFriend');
ok('Mercury is neutral to the Moon', combinedStanding('Budha', 'Chandra', L) === 'neutral');
ok('Jupiter is a great friend of the Sun', combinedStanding('Guru', 'Surya', L) === 'greatFriend');
ok('Venus is neutral to the Sun', combinedStanding('Shukra', 'Surya', L) === 'neutral');
ok('Saturn is neutral to the Sun', combinedStanding('Shani', 'Surya', L) === 'neutral');
ok('Saturn is a great friend of Mercury', combinedStanding('Shani', 'Budha', L) === 'greatFriend');

// 3. The strengths. Printed figures, except where the book's sum slips and the rule decides.
near('exaltation of the Moon, p. 228', exaltationStrength('Chandra', L.Chandra), 59 + 8 / 60);
near('exaltation of the Sun, by the rule of p. 227 (printed 59-29)', exaltationStrength('Surya', L.Surya), 59.958);
const row = (what: string, f: (g: SevenGraha) => number, want: (number | null)[]) => SEVEN.forEach((g, i) => { if (want[i] !== null) near(`${what} of ${g}`, f(g), want[i]!); });
row('odd-even, p. 229', (g) => oddEvenStrength(g, L[g]), [15, 30, 30, 15, 15, 15, 30]);
row('kendra, p. 229', (g) => kendraStrength(L[g], LAGNA), [15, 60, 30, 15, 15, 30, 30]);
row('drekkana, p. 230', (g) => drekkanaStrength(g, L[g]), [0, 0, 0, 0, 0, 15, 0]);
near('direction of the Sun, p. 232', directionStrength('Surya', L.Surya, LAGNA, TENTH), 45 + 8 / 60);
near('direction of the Moon, p. 232', directionStrength('Chandra', L.Chandra, LAGNA, TENTH), 8 + 6 / 60);
// 7 ghati 19 pala past noon
const H = (7 + 19 / 60) * 6;
row('noon, p. 233', (g) => noonStrength(g, H), [45.367, 14.633, 14.633, 60, 45.367, 45.367, 14.633]);
near('fortnight of the Moon, p. 233', fortnightStrength('Chandra', L), 6.75, 0.05);
near('fortnight of the Sun, p. 233', fortnightStrength('Surya', L), 53.25, 0.05);
// Day of 32 ghati 6 pala
row('third of the day, p. 234', (g) => thirdStrength(g, H, (32.1 / 2) * 6), [0, 0, 0, 0, 60, 0, 60]);
const lords = timeLords(1842754, 1, 24 + 46 / 60);
ok(`lords, p. 235-236: ${Object.values(lords)}`, Object.values(lords).join() === 'Surya,Mangal,Chandra,Guru');
// The example multiplies by the difference of the ten degrees before (37, not 34), which adds a sixth of a degree.
near('declination of the Sun, p. 237 (printed 13-11)', tableDeclination(L.Surya + 23 + 46 / 60), 11.7 + 0.34 * 3.8928, 0.01);
near('declination strength of the Sun, p. 237', declinationStrength('Surya', L.Surya + 23 + 46 / 60), (37.1903 / 48) * 60, 0.25);
near('motion of Mars, by the rule of p. 237 (printed 28-20)', motionStrength(L.Mangal, deg(3, 8, 0, 24), deg(11, 24, 53, 47)), 31.68);
near('nature of Saturn, p. 241', natureStrength('Shani'), 8 + 34 / 60);
near('nature of the Sun, p. 241', natureStrength('Surya'), 60);
near('sight of Mercury on the Sun, p. 242', sightValue(L.Surya, L.Budha), 0);
near('full sight on the seventh', sightValue(180, 0), 60);
ok('bands of p. 242', strengthWord(2.9) === 'weak' && strengthWord(3.1) === 'middling' && strengthWord(6.1) === 'full');

// 4. Real births: every part within its bounds, and the lords a real weekday.
const words: Record<string, number> = { weak: 0, middling: 0, full: 0 };
for (let k = 0; k < 400; k++) {
  const dob = new Date(Date.UTC(1945, 0, 1 + k * 71)).toISOString().slice(0, 10);
  const chart = computeGrahaChart(dob, `${String((k * 5) % 24).padStart(2, '0')}:${String((k * 17) % 60).padStart(2, '0')}`, 9 + (k % 26), 69 + (k % 27));
  const s = sixStrengths(strengthInput(chart));
  for (const g of SEVEN) {
    const x = s[g];
    words[x.word]++;
    const within = (what: string, v: number, lo: number, hi: number) => ok(`${what} of ${g} on ${dob}: ${v}`, Number.isFinite(v) && v >= lo - 1e-6 && v <= hi + 1e-6);
    within('exaltation', x.place.exaltation, 0, 60);
    within('divisions', x.place.divisions, 7 * 1.875, 210);
    within('direction', x.direction, 0, 60);
    within('noon', x.time.noon, 0, 60);
    within('fortnight', x.time.fortnight, 0, 60);
    within('declination', x.motion.declination, 0, 60);
    within('mean motion', x.motion.mean, 0, 60);
    within('sight', x.sight, -60, 60);
    ok(`word of ${g} on ${dob}`, x.word === strengthWord(x.total));
  }
}
// 5. Weekday from the day count: 10 April 1944 was a Monday, 1,842,725 days into Kali.
{
  const i = strengthInput(computeGrahaChart('1944-04-10', '15:00', 25.55, 84.67));
  ok(`day count ${i.kaliDay}`, Math.floor(i.kaliDay) === 1842725 && i.weekday === 1);
}
if (fail.length) { console.error(`check-strength: FAIL ${fail.length} of ${n}\n${fail.slice(0, 25).join('\n')}`); process.exit(1); }
console.log(`check-strength: ok. ${n} checks, including the book's worked chart. ${JSON.stringify(words)} among 2,800 grahas.`);
