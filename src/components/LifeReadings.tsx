// The twelve areas of life and the periods, each statement with its reasons.
import { useState } from 'react';
import { ChevronDown, Dot, Minus, Plus } from 'lucide-react';
import { fmtDate, fmtMonth, tb } from '../i18n';
import type { UserProfile } from '../lib/engineFacade';
import { getReading } from '../lib/reading';
import { GRAHA_NAME } from '../data/jyotishReadings';
import { bj, grahaInBhavaPage, dashaPage, type SourceLink } from '../data/sources';
import { VERDICT_LABEL, type HouseReading, type Verdict } from '../lib/readingEngine';
import FieldInfo, { PageLink } from './FieldInfo';

const CHIP: Record<Verdict, string> = {
  strong: 'bg-emerald-100 text-emerald-900', mixed: 'bg-amber-100 text-amber-900', weak: 'bg-rose-100 text-rose-900',
};
export function VerdictChip({ verdict }: { verdict: Verdict }) {
  return <span className={`shrink-0 px-2.5 py-0.5 rounded-full text-sm font-semibold ${CHIP[verdict]}`} data-no-translate="">{tb(VERDICT_LABEL[verdict])}</span>;
}

/** The pages behind one house: each graha in it, its lord's state, its subject. */
function areaPages(h: HouseReading): SourceLink[] {
  return h.occupants.map((g) => bj(grahaInBhavaPage(g, h.house), { hi: `${GRAHA_NAME[g].hi} भाव ${h.house} में`, en: `${GRAHA_NAME[g].en} in house ${h.house}` }));
}

const sum = (list: HouseReading['reasons']) => list.reduce((t, x) => t + x.weight, 0);

function Area({ h, open: start }: { h: HouseReading; open: boolean }) {
  const [open, setOpen] = useState(start);
  const good = h.reasons.filter((x) => x.good);
  const hard = h.reasons.filter((x) => !x.good);
  return (
    <article className="card">
      <header className="flex items-start justify-between gap-3">
        <div>
          <h3 className="card-title" data-no-translate="">{tb(h.name)}<FieldInfo field="area" extra={areaPages(h)} className="ml-1.5" /></h3>
          <p className="text-sm text-gray-600">भाव {h.house}, {tb(h.rashi)} राशि</p>
        </div>
        <VerdictChip verdict={h.verdict} />
      </header>
      <p className="mt-3 font-semibold text-gray-900" data-no-translate="">{tb(h.headline)}</p>
      {h.link && <p className="mt-2" data-no-translate="">{tb(h.link)}</p>}
      <div className="mt-2 space-y-2" data-no-translate="">
        {h.strengths.map((s, i) => <p key={`s${i}`} className="flex gap-2"><Plus className="w-5 h-5 mt-1 shrink-0 text-emerald-700" aria-hidden /><span>{tb(s)}</span></p>)}
        {h.cautions.map((s, i) => <p key={`c${i}`} className="flex gap-2"><Minus className="w-5 h-5 mt-1 shrink-0 text-rose-700" aria-hidden /><span>{tb(s)}</span></p>)}
      </div>
      {h.rules.length > 0 && (
        <div className="mt-3 border-l-4 border-indigo-200 pl-3">
          <h4 className="text-sm font-semibold text-indigo-900">पुस्तक के विशेष नियम<FieldInfo field="houseRules" className="ml-1" /></h4>
          <ul className="mt-1 space-y-1.5" data-no-translate="">
            {h.rules.map((x, i) => (
              <li key={i} className="flex gap-2">
                {x.tone === 'good' ? <Plus className="w-5 h-5 mt-1 shrink-0 text-emerald-700" aria-hidden /> : x.tone === 'care' ? <Minus className="w-5 h-5 mt-1 shrink-0 text-rose-700" aria-hidden /> : <Dot className="w-5 h-5 mt-1 shrink-0 text-amber-700" aria-hidden />}
                <span>
                  {tb(x.result)}{tb({ hi: '।', en: '.' })}
                  {open && <span className="block text-sm text-gray-600">{tb(x.why)} <PageLink link={bj(x.page)}>{tb({ hi: `पृ. ${x.page}`, en: `p. ${x.page}` })}</PageLink></span>}
                </span>
              </li>
            ))}
          </ul>
          {h.rules.some((x) => x.tone === 'good') && h.rules.some((x) => x.tone === 'care') && (
            <p className="mt-1.5 text-sm text-gray-600" data-no-translate="">{tb({ hi: 'पुस्तक के ये नियम एक-दूसरे से अलग हैं। दोनों ओर के नियम मिलें तो दोनों बातें कुछ-कुछ दिखती हैं।', en: 'The book lists these rules separately. When they point both ways, expect some of each.' })}</p>
          )}
        </div>
      )}
      {h.boundaryNote && <p className="mt-3 text-sm text-gray-700"><span data-no-translate="">{tb(h.boundaryNote)}</span><FieldInfo field="chalit" className="ml-1" /></p>}
      {h.verdict !== 'strong' && (
        <div className="mt-3 rounded-xl bg-orange-50 p-3">
          <p className="text-sm font-semibold text-orange-900">क्या करें (कर्म: {tb(h.karma)})<FieldInfo field="bhavaPractice" className="ml-1.5" /></p>
          <p data-no-translate="">{tb(h.practice)}</p>
        </div>
      )}
      <button className="mt-3 min-h-11 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-700" aria-expanded={open} onClick={() => setOpen(!open)}>
        ऐसा क्यों कहा गया <ChevronDown className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="text-sm space-y-2 border-t border-gray-200 pt-3">
          <p>पक्ष में {sum(good)} अंक, विपक्ष में {sum(hard)} अंक।</p>
          <ul className="space-y-1" data-no-translate="">
            {[...good, ...hard].map((x, i) => (
              <li key={i} className="flex gap-2">
                {x.good ? <Plus className="w-4 h-4 mt-1 shrink-0 text-emerald-700" aria-hidden /> : <Minus className="w-4 h-4 mt-1 shrink-0 text-rose-700" aria-hidden />}
                <span>{tb(x.text)} <PageLink link={bj(x.page)}>{tb({ hi: `पृ. ${x.page}`, en: `p. ${x.page}` })}</PageLink></span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}

export function PeriodTimeline({ profile }: { profile: UserProfile }) {
  const r = getReading(profile);
  if (!r) return null;
  return (
    <section className="card">
      <h2 className="card-title">जीवन के काल<FieldInfo field="vimshottari" className="ml-1.5" /></h2>
      <p className="muted mb-3">विंशोत्तरी दशा: जन्म-नक्षत्र से नौ ग्रहों के काल। ग्रह उस समय का संकेत है, कारण आपके अपने कर्म हैं।</p>
      <ol className="divide-y divide-gray-200">
        {r.periods.map((p) => {
          const now = p.start === r.maha.start;
          return (
            <li key={p.start} className={`flex justify-between gap-3 py-2 px-2 rounded-lg ${now ? 'bg-orange-100 font-semibold' : ''}`}>
              <span><span data-no-translate="">{tb(p.name)}</span>{now && <span className="ml-2 text-sm text-orange-900">अभी</span>}</span>
              <span className="text-right text-sm">
                <span className="block">{fmtMonth(p.start)} – {fmtMonth(p.end)}</span>
                <span className="block text-gray-600">आयु {p.startAge}–{p.endAge}</span>
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export function CurrentPeriod({ profile }: { profile: UserProfile }) {
  const r = getReading(profile);
  if (!r) return null;
  return (
    <section className="card">
      <h2 className="card-title">इस समय: {tb(r.maha.name)} का काल<FieldInfo field="periodResult" extra={[bj(dashaPage(r.maha.graha, r.mahaRashi))]} className="ml-1.5" /></h2>
      <p className="text-sm text-gray-600">{fmtDate(r.maha.start)} – {fmtDate(r.maha.end)}</p>
      <div className="mt-2 space-y-2" data-no-translate="">{r.mahaText.map((x, i) => <p key={i}>{tb(x)}</p>)}</div>
      <h3 className="font-bold text-gray-900 mt-4">इसके भीतर: {tb(r.antar.name)} की अवधि<FieldInfo field="antarResult" className="ml-1.5" /></h3>
      <p className="text-sm text-gray-600">{fmtDate(r.antar.start)} – {fmtDate(r.antar.end)}</p>
      <div className="mt-2 space-y-2" data-no-translate="">{r.antarText.map((x, i) => <p key={i}>{tb(x)}</p>)}</div>
      {r.nextMaha && r.nextText && (
        <>
          <h3 className="font-bold text-gray-900 mt-4">इसके बाद: {tb(r.nextMaha.name)} का काल, {fmtMonth(r.nextMaha.start)} से<FieldInfo field="periodResult" extra={[bj(dashaPage(r.nextMaha.graha, r.nextRashi!))]} className="ml-1.5" /></h3>
          <p data-no-translate="">{tb(r.nextText)}</p>
        </>
      )}
    </section>
  );
}

export default function LifeReadings({ profile, forExport }: { profile: UserProfile; forExport?: boolean }) {
  const r = getReading(profile);
  if (!r) return <p className="card">जन्म-स्थान के अक्षांश-देशान्तर के बिना भाव नहीं बनते। कृपया जन्म-विवरण में स्थान फिर से भरें।</p>;
  // What people ask about first comes first.
  const order = [10, 2, 11, 7, 4, 5, 9, 1, 3, 6, 12, 8];
  return (
    <div className="space-y-5">
      <CurrentPeriod profile={profile} />
      <section className="card">
        <h2 className="card-title mb-1">भाग्य और जीवन की दिशा<FieldInfo field="fortune" className="ml-1.5" /></h2>
        <div className="space-y-2" data-no-translate="">
          {r.course && <p>{tb(r.course)}</p>}
          <p>{tb(r.fortune)}</p>
        </div>
      </section>
      <div className="grid md:grid-cols-2 gap-5 items-start">
        {order.map((n) => <Area key={n} h={r.houses[n - 1]} open={!!forExport} />)}
      </div>
      <PeriodTimeline profile={profile} />
      <section className="card">
        <h2 className="card-title mb-1">यह फल कहाँ से आया<FieldInfo field="readingMethod" className="ml-1.5" /></h2>
        <p>ग्रहों की स्थिति जन्म-समय और स्थान से गणना की गई है। भाव, स्वामी, दृष्टि और दशा के फल दिगम्बर विद्वान डॉ. नेमिचन्द्र शास्त्री की “भारतीय ज्योतिष” से हैं। नियमों को बराबर गिनकर “मजबूत / मिला-जुला / प्रयास चाहिए” लिखना इस ऐप की अपनी रीति है।</p>
        <p className="mt-2">ग्रह निमित्त हैं: वे संकेत देते हैं, कर्म आप स्वयं बाँधते और छोड़ते हैं। रोग, आयु और अगले जन्म की गति यहाँ नहीं बताई जाती, क्योंकि कुण्डली से इनका निर्णय नहीं होता। रोग में डॉक्टर से मिलें।</p>
      </section>
    </div>
  );
}
