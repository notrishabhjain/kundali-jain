// What the texts say about when karma bears fruit, shown beside the dasha so a
// reader can see which part is āgama and which is this app's arrangement.
// Source: GKK §127, §155-162, §69-85; Tattvarthasutra 6/10-27
import { KARMA_UDAYA, KARMA_TIMING_RULES, DASHA_BASIS_HINDI, DASHA_YEARS, getKarmaUdaya } from '../data/karmaUdaya';
import FieldInfo from './FieldInfo';

export default function KarmaUdayaPrinciples({ lord }: { lord?: string }) {
  const current = lord ? getKarmaUdaya(lord) : undefined;
  return (
    <section className="bg-white p-6 rounded-xl border border-amber-100 shadow-sm space-y-6">
      <h2 className="text-2xl font-bold text-amber-900 border-b border-amber-100 pb-2">दशा का आधार: कर्म कब और कैसे फलता है<FieldInfo field="karmaTiming" className="ml-1.5" /></h2>

      {current && (
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm text-gray-800 space-y-2">
          <p className="text-lg font-bold text-amber-900">इस काल में चिन्तन का विषय: {current.hindi} कर्म</p>
          <p><strong>स्वभाव:</strong> {current.simileHindi}</p>
          <p><strong>आपके दिन में:</strong> {current.dailyHindi}</p>
          <p><strong>किस निमित्त से फलता है:</strong> {current.nokarmaHindi}</p>
          <p><strong>किससे बँधता है:</strong> {current.causeHindi} <span className="text-amber-800">({current.causeSource})</span></p>
          <p><strong>आपकी साधना:</strong> {current.sadhanaHindi}</p>
        </div>
      )}

      <ol className="space-y-3 text-sm text-gray-800">
        {KARMA_TIMING_RULES.map((r) => (
          <li key={r.title}>
            <strong className="text-amber-900">{r.title}।</strong> {r.text}{' '}
            <span className="text-xs text-gray-600">({r.source})</span>
          </li>
        ))}
      </ol>

      <div className="overflow-x-auto">
        <table className="w-full text-xs sm:text-sm break-words">
          <thead>
            <tr className="text-left text-gray-600 border-b border-amber-200">
              <th className="py-2 pr-2 sm:pr-3">कर्म</th>
              <th className="py-2 pr-2 sm:pr-3">उत्कृष्ट स्थिति</th>
              <th className="py-2 pr-2 sm:pr-3">उसकी आबाधा</th>
              <th className="py-2">दशा-वर्ष</th>
            </tr>
          </thead>
          <tbody>
            {KARMA_UDAYA.map((k) => (
              <tr key={k.key} className={`border-b border-gray-100 ${k.key === lord ? 'bg-amber-50 font-bold' : ''}`}>
                <td className="py-1.5 pr-2 sm:pr-3 [overflow-wrap:anywhere] min-w-16">{k.hindi}</td>
                <td className="py-1.5 pr-2 sm:pr-3">{k.sthitiHindi}</td>
                <td className="py-1.5 pr-2 sm:pr-3">{k.abadhaHindi}</td>
                <td className="py-1.5">{DASHA_YEARS[k.key].toLocaleString('hi-IN-u-nu-deva')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="text-sm text-gray-700 space-y-2 border-t border-amber-100 pt-4">
        <p>{DASHA_BASIS_HINDI.agama}</p>
        <p>{DASHA_BASIS_HINDI.sankalita}</p>
      </div>
    </section>
  );
}
