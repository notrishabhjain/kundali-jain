// The birth chart as it is drawn in north India: twelve fixed houses, the first
// at the top centre, counted anticlockwise. The number in each is its rashi.
import { GRAHA_NAME, RASHI_NAME, type ReadingGraha } from '../data/jyotishReadings';
import { getLang, tb } from '../i18n';
import type { GrahaChart } from '../lib/planets';
import { vargaSign } from '../lib/vargas';

/** Centre of each house on a 400 grid, and where its rashi number sits. */
const SPOT: [number, number, number, number][] = [
  [200, 96, 200, 172], [100, 42, 100, 78], [40, 100, 78, 100], [98, 200, 172, 200],
  [40, 300, 78, 300], [100, 362, 100, 322], [200, 304, 200, 228], [300, 362, 300, 322],
  [360, 300, 322, 300], [302, 200, 228, 200], [360, 100, 322, 100], [300, 42, 300, 78],
];
const SHORT: Record<ReadingGraha, string> = {
  Surya: 'Su', Chandra: 'Mo', Mangal: 'Ma', Budha: 'Me', Guru: 'Ju', Shukra: 'Ve', Shani: 'Sa', Rahu: 'Ra', Ketu: 'Ke',
};

/** The birth chart, the same chart with grahas moved by the house boundaries, or the navamsha. */
export type ChartKind = 'lagna' | 'chalit' | 'navamsha';
const TITLE: Record<ChartKind, { hi: string; en: string }> = {
  lagna: { hi: 'लग्न कुण्डली', en: 'Birth chart' }, chalit: { hi: 'चलित कुण्डली', en: 'Chalit chart' }, navamsha: { hi: 'नवांश कुण्डली', en: 'Navamsha chart' },
};

export default function ChartDiagram({ chart, kind = 'lagna' }: { chart: GrahaChart; kind?: ChartKind }) {
  const hi = getLang() === 'hi';
  const { bhava, grahas } = chart;
  const first = kind === 'navamsha' ? vargaSign('navamsha', bhava.lagnaLongitude) : bhava.lagnaRashiIndex;
  const houses = Array.from({ length: 12 }, (_, i) => (first + i) % 12);
  const houseOf = (g: (typeof grahas)[number]) => kind === 'lagna' ? bhava.grahaBhava[g.key] : kind === 'chalit' ? bhava.grahaChalit[g.key]
    : ((vargaSign('navamsha', g.siderealLongitude) - first + 12) % 12) + 1;
  const label = houses.map((r, i) => {
    const here = grahas.filter((g) => houseOf(g) === i + 1).map((g) => tb(GRAHA_NAME[g.key as ReadingGraha]));
    return `${i + 1}: ${tb(RASHI_NAME[r])}${here.length ? ` (${here.join(', ')})` : ''}`;
  }).join('; ');
  return (
    <svg viewBox="0 0 400 400" role="img" aria-label={`${tb(TITLE[kind])}. ${label}`} className="w-full max-w-[420px] mx-auto block">
      <rect x="2" y="2" width="396" height="396" rx="6" fill="#fffdf9" stroke="#6a2115" strokeWidth="3" />
      <path d="M200 2 L398 200 L200 398 L2 200 Z" fill="#fff4e2" stroke="#6a2115" strokeWidth="2" />
      <path d="M2 2 L398 398 M398 2 L2 398" stroke="#6a2115" strokeWidth="2" />
      <path d="M200 2 L299 101 L200 200 L101 101 Z" fill="#fde3bb" stroke="#6a2115" strokeWidth="2" />
      <g data-no-translate="" fontFamily="var(--font-sans)">
        {SPOT.map(([x, y, rx, ry], i) => {
          const here = grahas.filter((g) => houseOf(g) === i + 1);
          const rows = here.map((g) => (hi ? GRAHA_NAME[g.key as ReadingGraha].hi : SHORT[g.key as ReadingGraha])
            + (g.retrograde && g.key !== 'Rahu' && g.key !== 'Ketu' ? (hi ? ' व' : ' R') : ''));
          // Side houses are narrow, so grahas stack; the others pair up.
          const cols = rows.length > 3 ? 2 : 1;
          const lines: string[] = [];
          for (let k = 0; k < rows.length; k += cols) lines.push(rows.slice(k, k + cols).join('  '));
          const step = 21;
          return (
            <g key={i}>
              <text x={rx} y={ry + 5} textAnchor="middle" fontSize="15" fontWeight="600" fill="#83420a">{houses[i] + 1}</text>
              {lines.map((line, k) => (
                <text key={k} x={x} y={y + 6 + (k - (lines.length - 1) / 2) * step} textAnchor="middle" fontSize={lines.length > 3 ? 15 : 17} fontWeight="700" fill="#302820">{line}</text>
              ))}
            </g>
          );
        })}
      </g>
    </svg>
  );
}
