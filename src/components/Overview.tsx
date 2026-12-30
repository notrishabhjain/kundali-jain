// First screen: who the chart says you are, in a minute's reading.
import { ArrowRight, TriangleAlert } from 'lucide-react';
import { useKundali } from '../context/KundaliContext';
import { fmtDate, fmtMonth, getLang, tb } from '../i18n';
import type { UserProfile } from '../lib/engineFacade';
import { getReading } from '../lib/reading';
import { getNakshatraByName } from '../data/nakshatras';
import { romanise } from '../i18n/translate';
import ChartDiagram from './ChartDiagram';
import { VerdictChip } from './LifeReadings';
import FieldInfo from './FieldInfo';

export function nakshatraName(profile: UserProfile): string {
  return getLang() === 'en' ? getNakshatraByName(profile.birthNakshatra)?.name ?? romanise(profile.birthNakshatraHindi) : profile.birthNakshatraHindi;
}

export default function Overview({ profile, forExport }: { profile: UserProfile; forExport?: boolean }) {
  const { setActiveTab } = useKundali();
  const r = getReading(profile);
  if (!r || !profile.grahaChart) {
    return <p className="card">जन्म-स्थान के अक्षांश-देशान्तर के बिना कुण्डली नहीं बनती। कृपया जन्म-विवरण में स्थान फिर से भरें।</p>;
  }
  const facts: [string, string, string, string][] = [
    ['जन्म राशि', tb(r.signs.moon), 'चन्द्रमा से', 'birthRashi'],
    ['लग्न', tb(r.signs.lagna), 'जन्म के समय उदित राशि', 'lagna'],
    ['नक्षत्र', nakshatraName(profile), `पाद ${profile.nakshatraPada}`, 'birthNakshatra'],
    ['पश्चिमी सूर्य राशि', tb(r.signs.westernSun), 'अखबार वाली राशि', 'westernSun'],
  ];
  return (
    <div className="space-y-5">
      <section className="grid lg:grid-cols-[420px_1fr] gap-5 items-start">
        <div className="card">
          <h2 className="card-title mb-3">लग्न कुण्डली<FieldInfo field="lagnaChart" className="ml-1.5" /></h2>
          <ChartDiagram chart={profile.grahaChart} />
          <p className="muted mt-3">अंक राशि के हैं (१ मेष से १२ मीन)। ऊपर बीच का खाना पहला भाव है।</p>
        </div>
        <div className="space-y-5 min-w-0">
          <dl className="grid grid-cols-2 gap-3">
            {facts.map(([label, value, note, field]) => (
              <div key={label} className="card !p-4">
                <dt className="text-sm text-gray-600">{label}<FieldInfo field={field} className="ml-1" /></dt>
                <dd className="text-xl font-bold text-rose-800" data-no-translate="">{value}</dd>
                <dd className="text-xs text-gray-600">{note}</dd>
              </div>
            ))}
          </dl>
          <div className="card">
            <h2 className="card-title mb-2">आप कौन हैं<FieldInfo field="self" className="ml-1.5" /></h2>
            <div className="space-y-2" data-no-translate="">
              <p className="font-semibold text-gray-900">{tb(r.summary)}</p>
              <p>{tb(r.mind)}</p>
              <p>{tb(r.watch)}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="card border-l-4 !border-l-indigo-600">
        <h2 className="card-title mb-2">आपकी राशि {tb(r.signs.moon)} क्यों है<FieldInfo field="birthRashi" className="ml-1.5" /></h2>
        <p data-no-translate="">{tb(r.signNote)}</p>
        {r.boundaryNotes.map((n, i) => (
          <p key={i} className="mt-3 flex gap-2 text-gray-800"><TriangleAlert className="w-5 h-5 shrink-0 mt-1 text-orange-600" /><span data-no-translate="">{tb(n)}</span></p>
        ))}
      </section>

      <section className="grid md:grid-cols-2 gap-5">
        {([['आपके मजबूत पक्ष', r.strongest], ['जहाँ ध्यान चाहिए', r.weakest]] as const).map(([title, list]) => (
          <div key={title} className="card">
            <h2 className="card-title mb-3">{title}<FieldInfo field="areaVerdict" className="ml-1.5" /></h2>
            <ul className="space-y-4">
              {list.map((h) => (
                <li key={h.house}>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-semibold text-gray-900" data-no-translate="">{tb(h.name)}</span>
                    <VerdictChip verdict={h.verdict} />
                  </div>
                  <p className="text-sm mt-1" data-no-translate="">{tb(h.headline)}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="card !bg-rose-800 !border-rose-800 text-white">
        <h2 className="text-lg font-bold">इस समय: {tb(r.maha.name)} का काल<FieldInfo field="periodResult" className="ml-1.5" /></h2>
        <p className="text-sm text-rose-50">{fmtDate(r.maha.start)} – {fmtDate(r.maha.end)}</p>
        <div className="mt-3 space-y-1" data-no-translate="">
          {r.mahaText.slice(0, 2).map((x, i) => <p key={i}>{tb(x)}</p>)}
        </div>
        <p className="mt-3 text-rose-50">इसके भीतर {tb(r.antar.name)} की अवधि {fmtMonth(r.antar.end)} तक है।</p>
        <p data-no-translate="">{tb(r.antarText[0])}</p>
        {!forExport && (
          <button className="btn bg-white text-rose-900 mt-4" onClick={() => setActiveTab('life')}>
            जीवन के बारह क्षेत्र देखें <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </section>
    </div>
  );
}
