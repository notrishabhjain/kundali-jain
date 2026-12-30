import { useMemo } from 'react';
import type { UserProfile } from '../lib/engineFacade';
import { getUpcomingVratDates } from '../lib/engineFacade';
import { b } from '../data/bi';
import { NAKSHATRAS } from '../data/nakshatras';
import { getNavatara } from '../lib/navataraEngine';
import { WORKS, findGoodDays, getDayWindows, getDayYogas, type GoodDay, type Work } from '../lib/muhurtaEngine';
import { asIndianClock, getSiderealLongitude, toJulianDay } from '../lib/calendarEngine';
import { tithiName, toDateStr, type Place } from '../lib/jainCalendar';
import { fmtDate, t, tb } from '../i18n';
import FieldInfo from './FieldInfo';

const DELHI: Place = { lat: 28.6139, lng: 77.209 };
const NONE = b('अगले ९० दिनों में कोई दिन सब नियम पूरे नहीं करता।', 'No day in the next 90 passes every rule.');
const paksha = (i: number) => (i < 15 ? 'शुक्ल' : 'कृष्ण');

function WorkDays({ work, days, open }: { work: Work; days: GoodDay[]; open: boolean }) {
  return (
    <details open={open} className="py-3" data-no-translate="">
      <summary className="cursor-pointer font-bold text-gray-900">{tb(work.name)}</summary>
      {days.length === 0 ? <p className="mt-2 text-gray-700">{tb(NONE)}</p> : (
        <ul className="mt-2 space-y-3">
          {days.map((d) => (
            <li key={d.date}>
              <p className="font-semibold text-gray-900">{fmtDate(d.date)}, {d.from}–{d.to}</p>
              <p className="text-gray-700">
                {t(`${d.masa} ${paksha(d.tithiIndex)} ${tithiName(d.tithiIndex)}`)}, {t(NAKSHATRAS[d.star].hindi_name)}
                {d.yogas.length > 0 && <>. {d.yogas.map(tb).join(', ')}</>}
              </p>
            </li>
          ))}
        </ul>
      )}
    </details>
  );
}

export default function MuhurtaCalculator({ profile, printable = false }: { profile: UserProfile; printable?: boolean }) {
  const star = Math.max(0, NAKSHATRAS.findIndex((n) => n.name === profile.birthNakshatra));
  const today = toDateStr(asIndianClock(new Date()));
  const { lat, lng } = profile.formData;
  const place = useMemo<Place>(() => {
    const p = { lat: Number(lat), lng: Number(lng) };
    return lat && lng && Number.isFinite(p.lat) && Number.isFinite(p.lng) ? p : DELHI;
  }, [lat, lng]);

  const now = useMemo(() => {
    const clock = asIndianClock(new Date());
    const time = `${String(clock.getHours()).padStart(2, '0')}:${String(clock.getMinutes()).padStart(2, '0')}`;
    const moon = getSiderealLongitude(toJulianDay(today, time));
    return { navatara: getNavatara(star, Math.min(26, Math.floor(moon / (360 / 27)))), windows: getDayWindows(today, place), yogas: getDayYogas(today, place) };
  }, [today, place, star]);

  const found = useMemo(() => {
    const birth = { star, rashi: Math.floor(profile.moonLongitude / 30) };
    return WORKS.map((work) => ({ work, days: findGoodDays(work, today, place, birth, 90, printable ? 2 : 5) }));
  }, [star, today, place, profile.moonLongitude, printable]);

  const vrats = useMemo(() => getUpcomingVratDates(star, 45).slice(0, 8), [star]);

  return (
    <div className="space-y-6">
      <section className="card">
        <h2 className="card-title">आज का दिन<FieldInfo field="mahayoga" className="ml-1.5" /></h2>
        <div data-no-translate="" className="space-y-1 text-gray-800">
          {now.yogas.good.length > 0 && <p>{tb(b('शुभ योग', 'Good yogas'))}: <strong>{now.yogas.good.map(tb).join(', ')}</strong></p>}
          {now.yogas.faults.length > 0 && <p>{tb(b('दोष', 'Faults'))}: <strong>{now.yogas.faults.map(tb).join(', ')}</strong></p>}
          {now.yogas.good.length + now.yogas.faults.length === 0 && <p>{tb(b('आज सूर्योदय पर कोई विशेष योग या दोष नहीं है।', 'No special yoga or fault stands at sunrise today.'))}</p>}
        </div>
        <h3 className="mt-4 font-bold text-gray-900">नवतारा: {now.navatara.hindi} ({now.navatara.natureHindi})<FieldInfo field="navatara" className="ml-1.5" /></h3>
        <p className="text-gray-700">{now.navatara.guidance}</p>
      </section>

      <section className="card">
        <h2 className="card-title">आज के समय<FieldInfo field="dayWindows" className="ml-1.5" /></h2>
        <p className="muted mb-2">समय आपके जन्म-स्थान के सूर्योदय और सूर्यास्त से है। दूसरे नगर में कुछ मिनट का अन्तर होगा।</p>
        <ul className="divide-y divide-gray-200" data-no-translate="">
          {now.windows.map((w) => (
            <li key={w.name.en + w.from} className="py-3">
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-bold text-gray-900">{tb(w.name)}</span>
                <span className={`shrink-0 font-semibold ${w.good ? 'text-emerald-800' : 'text-rose-800'}`}>{w.from}–{w.to}</span>
              </div>
              <p className="text-sm text-gray-700">{tb(w.note)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="card">
        <h2 className="card-title">काम के लिए शुभ दिन<FieldInfo field="muhurta" className="ml-1.5" /></h2>
        <p className="muted mb-2">इन दिनों तिथि, वार और नक्षत्र तीनों उस काम के नियम से मिलते हैं, और भद्रा, व्यतीपात, वैधृति, गुलिक, क्षय या वृद्धि तिथि नहीं है। सांसारिक काम में आपका जन्म-नक्षत्र और चौथा, आठवाँ, बारहवाँ चन्द्रमा भी छोड़ा गया है।</p>
        <div className="divide-y divide-gray-200">
          {found.map(({ work, days }, i) => <WorkDays key={work.key} work={work} days={days} open={printable || i === 0} />)}
        </div>
        <p className="muted mt-2">विवाह का मुहूर्त दोनों कुण्डलियों से देखा जाता है, इसलिए यहाँ नहीं है। इलाज का दिन डॉक्टर तय करें।</p>
      </section>

      <section className="card">
        <h2 className="card-title">अगले पर्व-दिन और जन्म-नक्षत्र<FieldInfo field="vratDates" className="ml-1.5" /></h2>
        <ul className="divide-y divide-gray-200">
          {vrats.map((v) => (
            <li key={v.date.getTime() + v.vratType} className="py-2 flex justify-between gap-3">
              <span className="text-gray-900 inline-block first-letter:uppercase">{v.vratType === 'nakshatra' ? 'जन्म-नक्षत्र' : v.name}</span>
              <span className="shrink-0 font-semibold text-gray-800" data-no-translate="">{fmtDate(toDateStr(v.date))}</span>
            </li>
          ))}
        </ul>
        <p className="muted mt-2">अष्टमी और चतुर्दशी को शक्ति अनुसार उपवास या एकासन करें। कोई रोग हो तो पहले डॉक्टर से पूछें।</p>
      </section>
    </div>
  );
}
