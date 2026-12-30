// The six strengths of each graha and its place in the ten divisional charts.
import { GRAHA_KEYS, GRAHA_NAME, type Bi, type ReadingGraha } from '../data/jyotishReadings';
import { tb } from '../i18n';
import type { GrahaChart } from '../lib/planets';
import { strengthInput } from '../lib/reading';
import { SEVEN, sixStrengths, type StrengthClass } from '../lib/strength';
import { VARGAS, goodDivisions, isVargottama, vargaSign, type Varga } from '../lib/vargas';
import FieldInfo from './FieldInfo';

const b = (hi: string, en: string): Bi => ({ hi, en });
const WORD: Record<StrengthClass, { label: Bi; style: string }> = {
  full: { label: b('पूर्ण बलवान', 'Fully strong'), style: 'bg-emerald-100 text-emerald-900' },
  middling: { label: b('मध्यम', 'Middling'), style: 'bg-amber-100 text-amber-900' },
  weak: { label: b('निर्बल', 'Weak'), style: 'bg-rose-100 text-rose-900' },
};
const VARGA_NAME: Record<Varga, Bi> = {
  rashi: b('राशि', 'Rashi'), hora: b('होरा', 'Hora'), drekkana: b('द्रेष्काण', 'Drekkana'), saptamsha: b('सप्तमांश', 'Saptamsha'),
  navamsha: b('नवांश', 'Navamsha'), dashamsha: b('दशमांश', 'Dashamsha'), dvadashamsha: b('द्वादशांश', 'Dvadashamsha'),
  shodashamsha: b('षोडशांश', 'Shodashamsha'), trimshamsha: b('त्रिंशांश', 'Trimshamsha'), shashtyamsha: b('षष्ट्यंश', 'Shashtyamsha'),
};
const SHORT: Record<ReadingGraha, Bi> = {
  Surya: b('सू', 'Su'), Chandra: b('चं', 'Mo'), Mangal: b('मं', 'Ma'), Budha: b('बु', 'Me'), Guru: b('गु', 'Ju'),
  Shukra: b('शु', 'Ve'), Shani: b('श', 'Sa'), Rahu: b('रा', 'Ra'), Ketu: b('के', 'Ke'),
};
const PARTS = [b('स्थान', 'Place'), b('दिशा', 'Direction'), b('काल', 'Time'), b('चेष्टा', 'Motion'), b('निसर्ग', 'Nature'), b('दृष्टि', 'Sight')];
const one = (n: number) => (n / 60).toFixed(1).replace(/^-0\.0$/, '0.0');

export default function GrahaStrength({ chart }: { chart: GrahaChart }) {
  const input = strengthInput(chart);
  const all = sixStrengths(input);
  const { longitude, lagna } = input;
  const same = GRAHA_KEYS.filter((g) => isVargottama(longitude[g]));
  return (
    <>
      <section className="border-t border-gray-200 pt-4">
        <h2 className="card-title">ग्रहों के छह बल<FieldInfo field="shadbala" className="ml-1.5" /></h2>
        <p className="muted mb-3">बल अंशों में है। तीन से कम निर्बल, छह से अधिक पूर्ण बलवान, बीच में मध्यम। राहु और केतु का बल पुस्तक में नहीं है।</p>
        <ul className="divide-y divide-gray-200" data-no-translate="">
          {SEVEN.map((g) => {
            const s = all[g];
            const parts = [s.place.total, s.direction, s.time.total, s.motion.total, s.nature, s.sight];
            return (
              <li key={g} className="py-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-bold text-gray-900">{tb(GRAHA_NAME[g])} <span className="font-normal">{s.total.toFixed(1)}</span></span>
                  <span className={`shrink-0 px-2.5 py-0.5 rounded-full text-sm font-semibold ${WORD[s.word].style}`}>{tb(WORD[s.word].label)}</span>
                </div>
                <dl className="mt-1 grid grid-cols-3 sm:grid-cols-6 gap-x-3 text-sm">
                  {PARTS.map((name, i) => <div key={name.en} className="flex gap-1"><dt className="text-gray-600" data-part-of="shadbala">{tb(name)}</dt><dd className="font-semibold text-gray-900">{one(parts[i])}</dd></div>)}
                </dl>
              </li>
            );
          })}
        </ul>
      </section>
      <section className="border-t border-gray-200 pt-4">
        <h2 className="card-title">दश वर्ग<FieldInfo field="vargas" className="ml-1.5" /></h2>
        <p className="muted mb-3">हर वर्ग में ग्रह किस राशि में है। अंक राशि के हैं (१ मेष से १२ मीन)। अन्तिम पंक्ति में यह गिनती है कि ग्रह कितने वर्गों में अपनी, अधिमित्र या उच्च राशि में है।</p>
        <table className="w-full table-fixed text-xs sm:text-sm text-center" data-no-translate="">
          <thead>
            <tr className="text-gray-600 border-b border-gray-300">
              <th className="py-1.5 text-left w-[24%] font-semibold">{tb(b('वर्ग', 'Division'))}</th>
              <th className="font-semibold">{tb(b('ल', 'As'))}</th>
              {GRAHA_KEYS.map((g) => <th key={g} className="font-semibold">{tb(SHORT[g])}</th>)}
            </tr>
          </thead>
          <tbody>
            {VARGAS.map((v) => (
              <tr key={v} className="border-b border-gray-200">
                <th className="py-1.5 text-left font-semibold text-gray-900 break-words">{tb(VARGA_NAME[v])}</th>
                <td>{vargaSign(v, lagna) + 1}</td>
                {GRAHA_KEYS.map((g) => <td key={g}>{vargaSign(v, longitude[g]) + 1}</td>)}
              </tr>
            ))}
            <tr className="font-bold text-gray-900">
              <th className="py-1.5 text-left">{tb(b('शुभ वर्ग', 'Good ones'))}</th>
              <td>–</td>
              {GRAHA_KEYS.map((g) => <td key={g}>{goodDivisions(g, longitude)}</td>)}
            </tr>
          </tbody>
        </table>
        <p className="mt-3" data-no-translate="">
          {same.length
            ? tb(b(`वर्गोत्तम ग्रह (राशि और नवांश एक ही): ${same.map((g) => GRAHA_NAME[g].hi).join(', ')}। इनका फल शुभ कहा गया है।`, `Vargottama grahas (the same sign in rashi and navamsha): ${same.map((g) => GRAHA_NAME[g].en).join(', ')}. The book calls their results good.`))
            : tb(b('आपकी कुण्डली में कोई ग्रह वर्गोत्तम नहीं है।', 'No graha in your chart is vargottama.'))}
        </p>
      </section>
    </>
  );
}
