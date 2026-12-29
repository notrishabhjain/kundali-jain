// Navagraha-arishta-nivaraka vidhan. The Jina is worshipped; the graha is only
// nimitta. Source: NGV §vidhan, §stotra
import { NAVAGRAHA_VIDHAN, NAVAGRAHA_STEPS, NAVAGRAHA_FRAME, NAVAGRAHA_JAAP_COUNT } from '../data/navagrahaVidhan';
import { grahasOnLagnaOrRashi } from '../lib/navagrahaGochar';
import { UserProfile } from '../lib/engineFacade';
import FieldInfo from './FieldInfo';

const hi = (n: number) => n.toLocaleString('hi-IN-u-nu-deva');

export default function NavagrahaVidhan({ profile }: { profile: UserProfile }) {
  const marks = profile.grahaChart ? grahasOnLagnaOrRashi(profile.grahaChart) : [];
  const markText = (key: string) => {
    const m = marks.find((x) => x.key === key);
    if (!m) return null;
    return m.onLagna && m.onRashi ? 'आज आपके लग्न और राशि में' : m.onLagna ? 'आज आपके लग्न में' : 'आज आपकी राशि में';
  };

  return (
    <section className="bg-white rounded-xl border border-blue-200 p-6 space-y-6">
      <div>
        <h3 className="text-xl font-bold text-blue-900">नवग्रह विधान (चौबीस जिनेन्द्र की पूजा)<FieldInfo field="navagraha" className="ml-1.5" /></h3>
        <p className="text-sm text-gray-700 mt-2">{NAVAGRAHA_FRAME.nimitta}</p>
      </div>

      <ol className="space-y-3 text-sm text-gray-800">
        {NAVAGRAHA_STEPS.map((s, i) => (
          <li key={s.title}><strong className="text-blue-900">{hi(i + 1)}. {s.title}:</strong> {s.text}</li>
        ))}
      </ol>

      <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 text-sm text-gray-800 space-y-2">
        <p className="font-serif text-base text-blue-900">{NAVAGRAHA_FRAME.verse}</p>
        <p>{NAVAGRAHA_FRAME.verseMeaning}</p>
        <p>{NAVAGRAHA_FRAME.selection}</p>
        {profile.grahaChart
          ? marks.length === 0 && <p>आज आपके लग्न या राशि में कोई ग्रह नहीं है। सामान्य क्रम से पूजा करें।</p>
          : <p>जन्म-स्थान के निर्देशांक न होने से यह चयन उपलब्ध नहीं। सामान्य क्रम से पूजा करें।</p>}
      </div>

      <div className="divide-y divide-gray-200 border-y border-gray-200">
        {NAVAGRAHA_VIDHAN.map((g, i) => {
          const mark = markText(g.key);
          return (
            <div key={g.key} className="py-3 grid md:grid-cols-[9rem_1fr] gap-x-4 gap-y-1">
              <div>
                <span className="font-bold text-gray-900">{hi(i + 1)}. {g.hindi}</span>
                {mark && <span className="block text-xs text-blue-800">{mark}</span>}
              </div>
              <div className="text-sm">
                <p className="font-bold text-blue-900">{g.jinaHindi}</p>
                <p className="font-serif text-gray-800">{g.arghyaMantra}</p>
                <p className="text-xs text-gray-600 mt-1">
                  जाप: {hi(NAVAGRAHA_JAAP_COUNT)} णमोकार, पूजा के बाद। पुस्तक में दीर्घ जाप {hi(g.longJaap)} दिया है (ऐच्छिक)।
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="text-sm text-gray-700 space-y-2">
        <p><strong>स्मरण रहे:</strong> {NAVAGRAHA_FRAME.result}</p>
        <p>{NAVAGRAHA_FRAME.variant}</p>
        <p className="text-xs text-gray-600">स्रोत: {NAVAGRAHA_FRAME.source}</p>
      </div>
    </section>
  );
}
