// The same chart read by a Digambar scholar's book and by a Vedic one, side by
// side, with what agrees, what differs and why. The Vedic column reports that
// book's claims; it is not this app's reading or advice.
// Source: BJ-NCS and PD-VSS, through src/lib/vedicEngine.ts
import { useState } from 'react';
import { ChevronDown, Minus, Plus } from 'lucide-react';
import { t, tb } from '../i18n';
import type { UserProfile } from '../lib/engineFacade';
import { getReading, readingInput } from '../lib/reading';
import { compareChart, type AreaRow, type Comparison, type Match, type PeriodRow } from '../lib/vedicEngine';
import { GRAHA_NAME, type Bi, type PlacementReading } from '../data/jyotishReadings';
import { bj, dashaPage, grahaInBhavaPage, pd, PD_COPY, type SourceLink } from '../data/sources';
import FieldInfo, { PageLink } from './FieldInfo';
import { VerdictChip } from './LifeReadings';

const b = (hi: string, en: string): Bi => ({ hi, en });

const MATCH: Record<Match, { label: Bi; style: string }> = {
  same: { label: b('समान', 'Same'), style: 'bg-emerald-100 text-emerald-900' },
  partly: { label: b('आंशिक', 'Partly'), style: 'bg-amber-100 text-amber-900' },
  different: { label: b('भिन्न', 'Different'), style: 'bg-rose-100 text-rose-900' },
  none: { label: b('तुलना नहीं', 'Not compared'), style: 'bg-gray-100 text-gray-800' },
};
const MatchChip = ({ match }: { match: Match }) => (
  <span className={`shrink-0 px-2.5 py-0.5 rounded-full text-sm font-semibold ${MATCH[match].style}`} data-no-translate="">{tb(MATCH[match].label)}</span>
);

const SIDE = { jain: b('जैन पुस्तक', 'Jain book'), vedic: b('वैदिक पुस्तक', 'Vedic book') };
function Side({ side, children }: { side: keyof typeof SIDE; children: React.ReactNode }) {
  return (
    <div className={`rounded-xl p-3 ${side === 'jain' ? 'bg-orange-50' : 'bg-indigo-50'}`}>
      <p className={`text-sm font-semibold ${side === 'jain' ? 'text-orange-900' : 'text-indigo-900'}`} data-no-translate="">{tb(SIDE[side])}</p>
      {children}
    </div>
  );
}
const Pair = ({ children }: { children: React.ReactNode }) => <div className="grid sm:grid-cols-2 gap-2 mt-2">{children}</div>;

const NOTHING = b('इस पुस्तक का कथन यहाँ नहीं दिखाया गया।', 'This book’s statement is not shown here.');
function Lines({ r }: { r: PlacementReading }) {
  if (!r.plus && !r.minus) return <p className="text-sm text-gray-700" data-no-translate="">{tb(NOTHING)}</p>;
  return (
    <div data-no-translate="">
      {r.plus && <p className="flex gap-1.5"><Plus className="w-4 h-4 mt-1.5 shrink-0 text-emerald-700" aria-hidden /><span>{tb(r.plus)}</span></p>}
      {r.minus && <p className="flex gap-1.5"><Minus className="w-4 h-4 mt-1.5 shrink-0 text-rose-700" aria-hidden /><span>{tb(r.minus)}</span></p>}
    </div>
  );
}
const page = (n: number) => <PageLink link={bj(n)}>{tb(b(`पृ. ${n}`, `p. ${n}`))}</PageLink>;
/** "ch. 15.5"; two chapters can stand in one reference, as in "15.17, 25". */
const verse = (ref: string) => {
  const [chapter, rest] = ref.split(/\.(.*)/s);
  return <PageLink link={pd(Number(chapter), rest)}>{tb(b(`श्लोक ${ref}`, `verse ${ref}`))}</PageLink>;
};

interface CalcRow { name: Bi; match: Match; jain: Bi; vedic: Bi; note?: Bi }
function calcRows(c: Comparison): CalcRow[] {
  const moved = c.shifts.map((s) => ({ hi: `${GRAHA_NAME[s.graha].hi} ${s.whole} से ${s.chalit}`, en: `${GRAHA_NAME[s.graha].en} ${s.whole} to ${s.chalit}` }));
  const low = c.strength.filter((x) => x.total < x.least).map((x) => x.graha);
  return [
    { name: b('ग्रहों की स्थिति, राशि और लग्न', 'Positions, rashis and rising sign'), match: 'same',
      jain: b('खगोल-गणना और लाहिड़ी अयनांश', 'Astronomy with the Lahiri ayanamsa'), vedic: b('वही गणना', 'The same calculation'),
      note: b('ग्रह कहाँ था, यह खगोल का प्रश्न है, परम्परा का नहीं। इसे किसी भी लाहिड़ी अयनांश वाले सॉफ्टवेयर से मिलाया जा सकता है।', 'Where a graha stood is a question of astronomy, not of tradition. You can compare it with any software that uses the Lahiri ayanamsa.') },
    { name: b('विंशोत्तरी दशा', 'Vimshottari periods'), match: 'same',
      jain: b('कृत्तिका से गिनती, १२० वर्ष', 'Counted from Krittika, 120 years'), vedic: b('वही क्रम, वही वर्ष, वही तिथियाँ', 'The same order, years and dates') },
    { name: b('दृष्टि', 'Aspects'), match: 'same',
      jain: b('सब सातवें को; मंगल ४, ८; गुरु ५, ९; शनि ३, १० को भी', 'All see the seventh; Mars also 4 and 8, Jupiter 5 and 9, Saturn 3 and 10'), vedic: b('पूर्ण दृष्टि के वही नियम', 'The same rules for full sight') },
    { name: b('ग्रहों की मैत्री', 'Friendship of the grahas'), match: c.sameFriendship ? 'same' : 'partly',
      jain: b('स्वामी की राशि नैसर्गिक तालिका से; छह बलों में नैसर्गिक और तात्कालिक, दोनों', 'The natural table for the lord’s sign; natural and temporary together in the six strengths'), vedic: b('वही नैसर्गिक तालिका; स्वामी की राशि में भी तात्कालिक मैत्री जुड़ती है', 'The same natural table; temporary friendship counts for the lord’s sign too') },
    { name: b('शुभ और पाप ग्रह', 'Benefics and malefics'), match: 'partly',
      jain: b('चन्द्र शुक्ल 10 से कृष्ण 5 तक शुभ; पाप ग्रह के साथ बैठा बुध पाप', 'The Moon is benefic from bright 10 to dark 5; Mercury with a malefic is malefic'), vedic: b('बढ़ता चन्द्र शुभ, घटता पाप; पाप ग्रह के साथ बैठा बुध पाप', 'A waxing Moon is benefic and a waning one malefic; Mercury with a malefic is malefic'),
      note: c.moonDiffers ? b('आपके जन्म का चन्द्र एक पुस्तक में शुभ और दूसरी में पाप है, इसलिए यह अन्तर आप पर लागू है।', 'The Moon at your birth is benefic in one book and malefic in the other, so this difference applies to you.') : b('आपके जन्म का चन्द्र दोनों पुस्तकों में एक ही गिना जाता है।', 'Both books count the Moon at your birth the same way.') },
    { name: b('वक्री ग्रह', 'Retrograde grahas'), match: 'different',
      jain: b('पढ़े गए पृष्ठों में वक्री से भाव का निर्णय नहीं बदलता; केवल दशा में फल का समय बदलता है', 'In the pages read, it does not change the verdict on a house, only the timing within a period'), vedic: b('वक्री ग्रह उच्च के समान फल देता है', 'A retrograde graha gives the results of exaltation') },
    { name: b('भाव की सीमा (चलित)', 'House boundaries (chalit)'), match: 'same',
      jain: b('चलित के बिना ग्रह का भाव ठीक ज्ञात नहीं होता; सारा फल चलित से है', 'A graha’s house is not rightly known without the chalit; every reading uses it'), vedic: b('भाव के मध्य में पूरा फल, सन्धि पर कुछ नहीं', 'Full results at the middle of a house, none at the edge'),
      note: moved.length
        ? b(`आपकी कुण्डली में चलित से ये भाव बदलते हैं: ${moved.map((m) => m.hi).join(', ')}।`, `In your chart the chalit moves: ${moved.map((m) => m.en).join(', ')}.`)
        : b('आपकी कुण्डली में हर ग्रह राशि और चलित, दोनों से एक ही भाव में है।', 'In your chart every graha is in the same house by rashi and by chalit.') },
    { name: b('छह बल', 'The six strengths'), match: 'partly',
      jain: b('जोड़ 3 से कम निर्बल, 6 से अधिक पूर्ण बलवान; सब ग्रहों के लिए एक', 'Below 3 is weak and above 6 is fully strong, for every graha alike'), vedic: b('हर ग्रह का अपना न्यूनतम जोड़ है', 'Each graha has its own least sum'),
      note: b(`वैदिक न्यूनतम से कम: ${low.map((g) => GRAHA_NAME[g].hi).join(', ') || 'कोई नहीं'}। जोड़ दोनों ओर एक ही गणना से है।`, `Below the Vedic least: ${low.map((g) => GRAHA_NAME[g].en).join(', ') || 'none'}. The sum is the same calculation on both sides.`) },
    { name: b('अस्त ग्रह', 'Combust grahas'), match: 'same',
      jain: b('अस्त स्वामी से उसके भाव का फल घटता है', 'A combust lord lessens the results of its house'), vedic: b('अस्त ग्रह नीच के समान फल देता है', 'A combust graha gives results like one in debility'),
      note: b(`आपकी कुण्डली में अस्त: ${c.combust.map((g) => GRAHA_NAME[g].hi).join(', ') || 'कोई नहीं'}। अस्त के अंश दोनों पुस्तकों में नहीं हैं; वे सूर्यसिद्धान्त से हैं।`, `Combust in your chart: ${c.combust.map((g) => GRAHA_NAME[g].en).join(', ') || 'none'}. Neither book gives the degrees; they are from the Surya Siddhanta.`) },
    { name: b('नवांश और वर्गोत्तम', 'Navamsha and vargottama'), match: 'same',
      jain: b('राशि और नवांश एक हों तो ग्रह बलवान', 'A graha with the same sign in both is strong'), vedic: b('वर्गोत्तम ग्रह अपनी राशि के समान फल देता है', 'A vargottama graha gives the results of its own sign'),
      note: b(`आपकी कुण्डली में वर्गोत्तम: ${c.vargottama.map((g) => GRAHA_NAME[g].hi).join(', ') || 'कोई नहीं'}।`, `Vargottama in your chart: ${c.vargottama.map((g) => GRAHA_NAME[g].en).join(', ') || 'none'}.`) },
    { name: b('अष्टकवर्ग', 'Ashtakavarga'), match: 'none',
      jain: b('पुस्तक के पढ़े गए पृष्ठों में भाव का निर्णय इससे नहीं होता', 'In the pages read, a house is not judged by it'), vedic: b('हर राशि के अंक; 30 से अधिक शुभ, 25 से कम कष्ट', 'Points for each rashi; more than 30 is good, fewer than 25 shows trouble') },
    { name: b('नक्षत्र', 'Stars'), match: 'partly',
      jain: b('फल के लिए २७ बराबर नक्षत्र; आगम में अभिजित सहित २८ असमान नक्षत्र', '27 equal stars for the reading; the agama counts 28 unequal stars with Abhijit'), vedic: b('२७ बराबर नक्षत्र', '27 equal stars'),
      note: b('आगम के असमान नक्षत्र “कुण्डली” में अलग से दिखाए गए हैं।', 'The unequal stars of the agama are shown separately under “Chart”.') },
    { name: b('आठ कर्मों की दशा', 'Eight-karma sequence'), match: 'different',
      jain: b('कर्मों की स्थिति के अनुपात से; यह इस ऐप की रचना है, पुस्तक की नहीं', 'By the proportion of the karmas’ duration; this is the app’s own, not the book’s'), vedic: b('ऐसी कोई दशा नहीं', 'No such sequence') },
  ];
}

const FRAME: { name: Bi; jain: Bi; vedic: Bi; links: SourceLink[] }[] = [
  { name: b('फल कौन देता है', 'Who gives the result'),
    jain: b('ग्रह ज्योतिषी देव हैं और केवल निमित्त हैं। फल आपके अपने बँधे कर्म का है।', 'The grahas are Jyotishi devs and only an indication. The result is of the karma you bound yourself.'),
    vedic: b('पुस्तक ग्रह को फल देने वाला कहती है और हर ग्रह का अधिदेव बताती है।', 'The book speaks of the graha as producing the result and names a presiding deity for each.'), links: [pd(8, '34-35'), pd(2, '27')] },
  { name: b('रत्न', 'Gemstones'),
    jain: b('यह ऐप रत्न नहीं बताता। यह ऐप का निर्णय है: जैन लेखक की अपनी भूमिका रत्न धारण को निरर्थक नहीं मानती।', 'This app does not advise gems. That is the app’s decision: the Jain author’s own introduction says wearing them is not meaningless.'),
    vedic: b('हर ग्रह का एक रत्न बताया गया है।', 'A gem is named for each graha.'), links: [pd(2, '29')] },
  { name: b('आयु, रोग और मृत्यु', 'Lifespan, disease and death'),
    jain: b('नहीं बताए जाते। दोनों पुस्तकों में ऐसे कथन हैं और दोनों ओर से छोड़े गए हैं, क्योंकि आयु-कर्म का निर्णय कुण्डली से नहीं होता।', 'Not given. Both books contain such statements and they are left out on both sides, because ayu karma is not settled by a chart.'),
    vedic: b('पुस्तक बताती है; यहाँ नहीं दिखाए गए।', 'The book gives them; they are not shown here.'), links: [] },
  { name: b('तीर्थंकर और साधना', 'Tirthankaras and practice'),
    jain: b('जन्म-नक्षत्र से तीर्थंकर का स्मरण, और हर क्षेत्र के लिए कर्म और साधना।', 'Remembering the Tirthankara born under your star, and a karma and practice for each area.'),
    vedic: b('पढ़े गए अध्यायों में ऐसा सम्बन्ध नहीं है।', 'No such link in the chapters read.'), links: [] },
];

function Area({ row, forExport }: { row: AreaRow; forExport?: boolean }) {
  const [open, setOpen] = useState(!!forExport);
  return (
    <li className="py-3">
      <div className="flex items-center justify-between gap-3"><h3 className="font-bold text-gray-900" data-no-translate="">{tb(row.name)}<FieldInfo field="compareArea" className="ml-1" /></h3><MatchChip match={row.match} /></div>
      <div className="flex flex-wrap gap-x-5 gap-y-2 mt-1">
        <span className="inline-flex items-center gap-2 text-sm"><span data-no-translate="">{tb(SIDE.jain)}</span> <VerdictChip verdict={row.jain} /></span>
        <span className="inline-flex items-center gap-2 text-sm"><span data-no-translate="">{tb(SIDE.vedic)}</span> <VerdictChip verdict={row.vedic.verdict} /></span>
      </div>
      <button className="min-h-11 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-700" aria-expanded={open} onClick={() => setOpen(!open)}>
        वैदिक निर्णय के कारण <ChevronDown className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <ul className="text-sm space-y-1">
          {row.vedic.reasons.map((r, i) => (
            <li key={i} className="flex gap-2">
              {r.good ? <Plus className="w-4 h-4 mt-1 shrink-0 text-emerald-700" aria-hidden /> : <Minus className="w-4 h-4 mt-1 shrink-0 text-rose-700" aria-hidden />}
              <span><span data-no-translate="">{tb(r.text)}</span> {verse(r.verse)}</span>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

function Period({ title, row, rashi }: { title: Bi; row: PeriodRow; rashi: number }) {
  return (
    <div className="mt-4">
      <div className="flex items-center justify-between gap-3"><h3 className="font-bold text-gray-900" data-no-translate="">{tb(title)}: {tb(GRAHA_NAME[row.graha])}<FieldInfo field="compareDasha" className="ml-1" /></h3><MatchChip match={row.match} /></div>
      <Pair>
        <Side side="jain"><Lines r={row.jain} />{page(dashaPage(row.graha, rashi))}</Side>
        <Side side="vedic">
          <Lines r={row.vedic} />
          {verse(`19.${row.verses}`)}
          {(row.helps.length > 0 || row.harms.length > 0) && (
            <p className="mt-1 text-sm" data-no-translate="">
              {row.helps.length > 0 && tb(b(`इस काल में बढ़ने वाले क्षेत्र: ${row.helps.map((x) => x.hi).join('; ')}। `, `Areas that grow in this period: ${row.helps.map((x) => x.en).join('; ')}. `))}
              {row.harms.length > 0 && tb(b(`दबाव वाले क्षेत्र: ${row.harms.map((x) => x.hi).join('; ')}। `, `Areas under strain: ${row.harms.map((x) => x.en).join('; ')}. `))}
              {verse('15.7')}
            </p>
          )}
        </Side>
      </Pair>
    </div>
  );
}

function Tally({ title, n }: { title: Bi; n: { same: number; partly: number; different: number } }) {
  return (
    <div className="rounded-xl bg-gray-50 border border-gray-200 p-3">
      <p className="font-semibold text-gray-900" data-no-translate="">{tb(title)}</p>
      <p className="mt-1 flex flex-wrap gap-2">
        {(['same', 'partly', 'different'] as const).map((k) => <span key={k} className={`px-2.5 py-0.5 rounded-full text-sm font-semibold ${MATCH[k].style}`} data-no-translate="">{tb(MATCH[k].label)}: {n[k]}</span>)}
      </p>
    </div>
  );
}

export default function VedicComparison({ profile, forExport }: { profile: UserProfile; forExport?: boolean }) {
  const reading = getReading(profile);
  const chart = profile.grahaChart;
  if (!reading || !chart) return <p className="card">जन्म-स्थान के अक्षांश-देशान्तर के बिना भाव नहीं बनते। कृपया जन्म-विवरण में स्थान फिर से भरें।</p>;
  const input = readingInput(chart, profile.formData.dob);
  const c = compareChart(input, reading);
  const signOf = (g: keyof typeof input.longitude) => Math.floor(input.longitude[g] / 30) % 12;
  const formed = c.yogas.filter((y) => y.jain || y.vedic);
  const absent = c.yogas.filter((y) => !y.jain && !y.vedic);

  return (
    <div className="space-y-5">
      <section className="card">
        <h2 className="card-title">वैदिक पद्धति से तुलना<FieldInfo field="comparison" className="ml-1.5" /></h2>
        <p className="mt-1">आपकी एक ही कुण्डली दो पुस्तकों से पढ़ी गई है: दिगम्बर विद्वान डॉ. नेमिचन्द्र शास्त्री की “भारतीय ज्योतिष” और वैदिक परम्परा की “फलदीपिका”।</p>
        <div className="grid sm:grid-cols-2 gap-3 mt-3">
          <Tally title={b('नौ ग्रहों के फल', 'Results of the nine grahas')} n={c.tally.grahas} />
          <Tally title={b('बारह क्षेत्रों के निर्णय', 'Verdicts on the twelve areas')} n={c.tally.areas} />
        </div>
        <p className="mt-3">समानता को प्रमाण न मानें। जैन लेखक की पुस्तक स्वयं बृहज्जातक और बृहत्पाराशर होरा को उद्धृत करती है, इसलिए दोनों की जड़ बहुत जगह एक है। भिन्नता बताती है कि कौन-सा कथन पद्धति पर निर्भर है।</p>
        <p className="muted mt-2">वैदिक पक्ष उस पुस्तक का कथन है, इस ऐप की सलाह नहीं।</p>
      </section>

      <section className="card">
        <h2 className="card-title">गणना में क्या समान और क्या भिन्न<FieldInfo field="compareCalculation" className="ml-1.5" /></h2>
        <ul className="divide-y divide-gray-200">
          {calcRows(c).map((r) => (
            <li key={r.name.en} className="py-3">
              <div className="flex items-center justify-between gap-3"><h3 className="font-bold text-gray-900" data-no-translate="">{tb(r.name)}<FieldInfo field="compareCalculation" className="ml-1" /></h3><MatchChip match={r.match} /></div>
              <Pair>
                <Side side="jain"><p data-no-translate="">{tb(r.jain)}</p></Side>
                <Side side="vedic"><p data-no-translate="">{tb(r.vedic)}</p></Side>
              </Pair>
              {r.note && <p className="mt-2 text-sm text-gray-700" data-no-translate="">{tb(r.note)}</p>}
            </li>
          ))}
        </ul>
      </section>

      <section className="card">
        <h2 className="card-title">वर्तमान काल का फल<FieldInfo field="compareDasha" className="ml-1.5" /></h2>
        <Period title={b('मुख्य काल', 'Main period')} row={c.maha} rashi={reading.mahaRashi} />
        <Period title={b('भीतर की अवधि', 'Sub-period')} row={c.antar} rashi={signOf(c.antar.graha)} />
        <p className="muted mt-3" data-no-translate="">{tb(b('भीतर की अवधि के लिए उस ग्रह के काल का सामान्य फल दिखाया गया है।', 'For the sub-period, the general result of that graha’s period is shown.'))}</p>
      </section>

      <section className="card">
        <h2 className="card-title">बारह क्षेत्रों का निर्णय<FieldInfo field="compareArea" className="ml-1.5" /></h2>
        <p className="muted">दोनों ओर हर नियम का एक अंक है। वैदिक पक्ष में तात्कालिक मैत्री, वक्री और वर्गोत्तम ग्रह, कारक, घिराव और अष्टकवर्ग भी गिने गए हैं।</p>
        <ul className="divide-y divide-gray-200">{c.areas.map((r) => <Area key={r.house} row={r} forExport={forExport} />)}</ul>
      </section>

      <section className="card">
        <h2 className="card-title">नौ ग्रहों के फल<FieldInfo field="compareGraha" className="ml-1.5" /></h2>
        <ul className="divide-y divide-gray-200">
          {c.grahas.map((g) => (
            <li key={g.graha} className="py-3">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-bold text-gray-900" data-no-translate="">{tb(GRAHA_NAME[g.graha])}<FieldInfo field="compareGraha" className="ml-1" /> <span className="font-normal text-sm text-gray-600">{tb(b(`भाव ${g.house}, ${g.rashi.hi}`, `house ${g.house}, ${g.rashi.en}`))}</span></h3>
                <MatchChip match={g.match} />
              </div>
              <Pair>
                <Side side="jain"><Lines r={g.jain} />{page(grahaInBhavaPage(g.graha, g.house))}</Side>
                <Side side="vedic">
                  <Lines r={g.vedic} />
                  {g.points !== null && <p className="text-sm text-gray-800" data-no-translate="">{tb(b(`अपने अष्टकवर्ग में इस राशि के 8 में ${g.points} अंक: ${g.points > 4 ? 'अनुकूल' : g.points < 4 ? 'प्रतिकूल' : 'साधारण'}`, `${g.points} of 8 points for this rashi in its own ashtakavarga: ${g.points > 4 ? 'favourable' : g.points < 4 ? 'unfavourable' : 'ordinary'}`))} {verse('23.10-11')}</p>}
                  {g.graha === 'Surya' && g.house <= 6 ? <PageLink link={PD_COPY}>{tb(b('श्लोक 8.1-3, दूसरी प्रति', 'verses 8.1-3, second copy'))}</PageLink> : verse(`8.${g.verses}`)}
                </Side>
              </Pair>
            </li>
          ))}
        </ul>
      </section>

      <section className="card">
        <h2 className="card-title">योग<FieldInfo field="compareYoga" className="ml-1.5" /></h2>
        {!formed.length && <p>जाँचे गए योगों में से कोई योग आपकी कुण्डली में नहीं बनता।</p>}
        <ul className="divide-y divide-gray-200">
          {formed.map((y) => (
            <li key={y.name.en} className="py-3">
              <div className="flex items-center justify-between gap-3"><h3 className="font-bold text-gray-900" data-no-translate="">{tb(y.name)}<FieldInfo field="compareYoga" className="ml-1" /></h3><MatchChip match={y.match} /></div>
              <p className="mt-1" data-no-translate="">{tb(y.result)}</p>
              <p className="mt-1 text-sm text-gray-700" data-no-translate="">{tb(y.rule)}</p>
              <p className="mt-1 text-sm flex flex-wrap items-center gap-x-4">
                <span>{t(y.jain === null ? 'जैन पुस्तक: नहीं मिला' : y.jain ? 'जैन पुस्तक: बनता है' : 'जैन पुस्तक: नहीं बनता')} {y.page && page(y.page)}</span>
                <span>{t(y.vedic ? 'वैदिक पुस्तक: बनता है' : 'वैदिक पुस्तक: नहीं बनता')} {verse(y.verse)}</span>
              </p>
            </li>
          ))}
        </ul>
        <p className="muted mt-2" data-no-translate="">{tb(b(`दोनों पुस्तकों से नहीं बनते: ${absent.map((y) => y.name.hi).join(', ')}। गजकेसरी में अस्त गुरु की शर्त नहीं जाँची गई।`, `Not formed by either book: ${absent.map((y) => y.name.en).join(', ')}. For Gajakesari, whether Jupiter is combust was not checked.`))}</p>
      </section>

      <section className="card">
        <h2 className="card-title">लग्न से स्वभाव: {tb(c.lagna.rashi)}<FieldInfo field="compareLagna" className="ml-1.5" /></h2>
        <Pair>
          <Side side="jain"><p data-no-translate="">{tb(c.lagna.jain)}</p></Side>
          <Side side="vedic"><p data-no-translate="">{tb(c.lagna.vedic)}</p></Side>
        </Pair>
      </section>

      <section className="card">
        <h2 className="card-title">मान्यता का अन्तर<FieldInfo field="compareFrame" className="ml-1.5" /></h2>
        <ul className="divide-y divide-gray-200">
          {FRAME.map((f) => (
            <li key={f.name.en} className="py-3">
              <h3 className="font-bold text-gray-900" data-no-translate="">{tb(f.name)}<FieldInfo field="compareFrame" className="ml-1" /></h3>
              <Pair>
                <Side side="jain"><p data-no-translate="">{tb(f.jain)}</p></Side>
                <Side side="vedic"><p data-no-translate="">{tb(f.vedic)}</p>{f.links.map((l) => <span key={l.where.en} className="mr-3"><PageLink link={l}>{tb(l.where)}</PageLink></span>)}</Side>
              </Pair>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
