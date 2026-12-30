// Nine grahas, lagna and whole-sign bhavas.
//
// The frame this is presented in matters as much as the numbers. Per CLAUDE.md
// rule 1 and the header of grahas.ts, the grahas are Jyotishi Devs and they are
// NIMITTA — indicative, never causal. A graha does not cause a karma; it marks
// one already bound. This surface reports positions; what they indicate is read
// in readingEngine.ts and shown in LifeReadings.tsx. No gemstones.
import type { UserProfile } from '../lib/engineFacade';
import ChartDiagram from './ChartDiagram';
import FieldInfo from './FieldInfo';
import GrahaStrength from './GrahaStrength';
import { isCombust } from '../lib/combustion';
import type { ReadingGraha } from '../data/jyotishReadings';

const RASHI_HINDI = [
  'मेष', 'वृष', 'मिथुन', 'कर्क', 'सिंह', 'कन्या',
  'तुला', 'वृश्चिक', 'धनु', 'मकर', 'कुम्भ', 'मीन',
];

const NAKSHATRA_HINDI = [
  'अश्विनी', 'भरणी', 'कृत्तिका', 'रोहिणी', 'मृगशिरा', 'आर्द्रा', 'पुनर्वसु', 'पुष्य', 'आश्लेषा',
  'मघा', 'पूर्व फाल्गुनी', 'उत्तर फाल्गुनी', 'हस्त', 'चित्रा', 'स्वाति', 'विशाखा', 'अनुराधा', 'ज्येष्ठा',
  'मूल', 'पूर्वाषाढ़ा', 'उत्तराषाढ़ा', 'श्रवण', 'धनिष्ठा', 'शतभिषा', 'पूर्व भाद्रपद', 'उत्तर भाद्रपद', 'रेवती',
];

const GRAHA_HINDI: Record<string, string> = {
  Surya: 'सूर्य', Chandra: 'चन्द्र', Mangal: 'मंगल', Budha: 'बुध',
  Guru: 'गुरु', Shukra: 'शुक्र', Shani: 'शनि', Rahu: 'राहु', Ketu: 'केतु',
};

/** Degrees as "12° 34'". */
function dms(deg: number): string {
  const d = Math.floor(deg);
  const m = Math.round((deg - d) * 60);
  return m === 60 ? `${d + 1}° 00'` : `${d}° ${String(m).padStart(2, '0')}'`;
}

export default function GrahaChart({ profile, part }: { profile: UserProfile; part?: 'chart' | 'strength' }) {
  const chart = profile.grahaChart;
  if (!chart) {
    return (
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 text-sm text-amber-900">
        जन्म-स्थान के अक्षांश/देशांतर के बिना ग्रह-स्थिति की गणना संभव नहीं है। कृपया जन्म-विवरण में स्थान पुनः भरें।
      </div>
    );
  }

  if (part === 'strength') return <GrahaStrength chart={chart} />;
  const { grahas, bhava } = chart;
  const sun = grahas.find((g) => g.key === 'Surya')!.siderealLongitude;
  const anyPadaUnsure = grahas.some((g) => !g.padaConfident);

  return (
    <div className="space-y-5">
      <div>
        <h2 className="card-title flex items-center gap-2"><span>लग्न कुण्डली और ग्रह</span> <FieldInfo field="grahaPositions" /></h2>
        <p className="muted">
          लग्न {RASHI_HINDI[bhava.lagnaRashiIndex]} {dms(bhava.lagnaLongitude % 30)}, {NAKSHATRA_HINDI[bhava.lagnaNakshatraIndex]} पाद {bhava.lagnaPada}
        </p>
      </div>

      <ChartDiagram chart={chart} />
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <h3 className="font-bold text-gray-900 mb-2">चलित कुण्डली<FieldInfo field="chalit" className="ml-1.5" /></h3>
          <ChartDiagram chart={chart} kind="chalit" />
        </div>
        <div>
          <h3 className="font-bold text-gray-900 mb-2">नवांश कुण्डली<FieldInfo field="navamsha" className="ml-1.5" /></h3>
          <ChartDiagram chart={chart} kind="navamsha" />
        </div>
      </div>
      <p className="text-sm text-gray-700"><span>ऊपर की कुण्डली में हर राशि एक भाव है। चलित में ग्रह भाव की सीमा से रखे गए हैं, और इस ऐप का फल चलित के भाव से पढ़ा गया है।</span><FieldInfo field="bhavaSystem" className="ml-1" /></p>

      <p className="rounded-xl bg-indigo-50 p-3">
        ग्रह ज्योतिषी देव हैं और निमित्त हैं, कारण नहीं। वे पहले से बँधे कर्म के उदय-काल का संकेत देते हैं। उनसे निकला फल “जीवन के क्षेत्र” में कारण सहित लिखा है। रत्न का कोई विधान नहीं है।
      </p>

      <table className="w-full text-xs min-[380px]:text-[13px] sm:text-sm">
        <thead>
          <tr className="text-left text-gray-600 border-b border-gray-300">
            <th className="py-2 pr-1 sm:pr-2">ग्रह</th>
            <th className="py-2 pr-1 sm:pr-2">राशि, अंश</th>
            <th className="py-2 pr-1 sm:pr-2">नक्षत्र, पाद</th>
            <th className="py-2 pr-1 sm:pr-2">भाव</th>
            <th className="py-2">चलित <FieldInfo field="chalit" /></th>
          </tr>
        </thead>
        <tbody>
          {grahas.map((g) => (
            <tr key={g.key} className="border-b border-gray-200 last:border-0">
              <td className="py-2 pr-1 sm:pr-2 font-bold text-gray-900">
                <span>{GRAHA_HINDI[g.key]}</span>
                {g.retrograde && g.key !== 'Rahu' && g.key !== 'Ketu' && <span className="block text-xs font-normal">वक्री</span>}
                {isCombust(g.key as ReadingGraha, g.siderealLongitude, sun, g.retrograde) && <span className="block text-xs font-normal">अस्त</span>}
              </td>
              <td className="py-2 pr-1 sm:pr-2"><span>{RASHI_HINDI[g.rashiIndex]}</span> <span className="whitespace-nowrap">{dms(g.degreeInRashi)}</span></td>
              <td className="py-2 pr-1 sm:pr-2"><span>{NAKSHATRA_HINDI[g.nakshatraIndex]}</span> <span>{g.pada}{g.padaConfident ? '' : ' ≈'}</span></td>
              <td className="py-2 pr-1 sm:pr-2">{bhava.grahaBhava[g.key]}</td>
              <td className={`py-2 ${bhava.grahaChalit[g.key] !== bhava.grahaBhava[g.key] ? 'font-bold text-amber-900' : ''}`}>{bhava.grahaChalit[g.key]}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="muted">
        सूर्य और चन्द्र की गणना मीयस श्रेणी से है, शेष ग्रहों की VSOP87 सिद्धान्त से। किसी ग्रह में त्रुटि एक कला से अधिक नहीं है।
        {anyPadaUnsure ? ' ≈ वाले ग्रह पाद की सीमा पर हैं, इसलिए उनका पाद एक इधर-उधर हो सकता है।' : ''}
      </p>
      {!part && <GrahaStrength chart={chart} />}
    </div>
  );
}
