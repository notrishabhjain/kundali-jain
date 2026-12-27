import React, { useEffect, useRef, useState } from 'react';
import { Loader2, MapPin } from 'lucide-react';
import { CITIES } from '../data/cities';
import { getLang } from '../i18n';
import { native } from '../lib/native';
import LanguageToggle from './LanguageToggle';
import { BirthFormData } from '../lib/engineFacade';
import { getJainPanchang, getVarjitYogas, isSiddhaCombo } from '../lib/calendarEngine';

interface BirthDataFormProps {
  onSubmit: (data: BirthFormData) => void;
}

// Nominatim (OpenStreetMap) geocoding — free, no API key required
async function geocodeCity(cityName: string): Promise<{ lat: string; lng: string } | null> {
  try {
    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(cityName)}&format=json&limit=1`;
    const res = await fetch(url, { headers: { 'Accept-Language': 'hi,en' } });
    if (!res.ok) return null;
    const data = await res.json();
    if (data.length > 0) {
      const lat = parseFloat(data[0].lat).toFixed(4);
      const lng = parseFloat(data[0].lon).toFixed(4);
      return { lat: String(lat), lng: String(lng) };
    }
  } catch { /* network error — return null, user fills manually */ }
  return null;
}

const norm = (s: string) => s.trim().toLowerCase();
type City = (typeof CITIES)[number];
/** A city from the offline list, named with its state when two share the name. */
const cityLabel = (c: City) => {
  const i = getLang() === 'en' ? 0 : 1;
  return CITIES.filter((x) => x[i] === c[i]).length > 1 ? `${c[i]} (${c[2]})` : c[i];
};
const citiesLike = (q: string) =>
  norm(q).length < 2 ? [] : CITIES.filter((c) => norm(c[0]).startsWith(norm(q)) || c[1].startsWith(q.trim())).slice(0, 6);

const FIELD = 'w-full min-h-12 px-4 py-2.5 bg-white border border-gray-400 rounded-xl text-gray-900';

export default function BirthDataForm({ onSubmit }: BirthDataFormProps) {
  const [data, setData] = useState<BirthFormData>({ fullName: '', dob: '', time: '', place: '', lat: '', lng: '', gender: 'पुरुष' });
  const [looking, setLooking] = useState(false);
  const [manual, setManual] = useState(false);
  const [error, setError] = useState('');
  const set = (patch: Partial<BirthFormData>) => setData((d) => ({ ...d, ...patch }));

  // Look the place up once the typing stops; a later answer never overwrites a newer place.
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const latest = useRef('');
  useEffect(() => () => clearTimeout(timer.current), []);
  const pick = (c: City) => {
    clearTimeout(timer.current);
    latest.current = cityLabel(c);
    setLooking(false);
    setManual(false);
    setError('');
    set({ place: cityLabel(c), lat: String(c[3]), lng: String(c[4]) });
  };
  const onPlace = (place: string) => {
    set({ place, lat: '', lng: '' });
    setError('');
    latest.current = place;
    clearTimeout(timer.current);
    setLooking(false);
    setManual(false);
    if (place.trim().length < 3 || citiesLike(place).length) return;
    timer.current = setTimeout(async () => {
      setLooking(true);
      const found = await geocodeCity(place.trim());
      if (latest.current !== place) return;
      setLooking(false);
      if (found) set(found);
      setManual(!found);
    }, 700);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const typed = data.lat ? undefined : citiesLike(data.place).find((c) => norm(c[0]) === norm(data.place) || c[1] === data.place.trim());
    const form = typed ? { ...data, lat: String(typed[3]), lng: String(typed[4]) } : data;
    const lat = parseFloat(form.lat);
    const lng = parseFloat(form.lng);
    // The rising sign and every house depend on the place, so none is guessed.
    if (!(Math.abs(lat) <= 66) || !(Math.abs(lng) <= 180)) {
      setManual(true);
      setError('जन्म-स्थान के अक्षांश और देशान्तर चाहिए। शहर का नाम फिर से लिखें या संख्याएँ स्वयं भरें।');
      return;
    }
    onSubmit(form);
  };

  const panchang = data.dob ? getJainPanchang(new Date(`${data.dob}T${data.time || '06:00'}:00+05:30`)) : null;
  const varjit = panchang && getVarjitYogas(panchang.varaIndex, panchang.tithiNum);

  return (
    <div className="min-h-screen px-4 py-6 md:py-12">
      <div className="max-w-xl mx-auto">
        <div className="flex flex-wrap justify-end gap-2 mb-6">
          <LanguageToggle />
          {native && <button type="button" className="btn btn-quiet" onClick={() => native?.openTools()}>जाप और अन्य</button>}
        </div>
        <p className="font-semibold text-rose-800">जय जिनेन्द्र</p>
        <h1 className="text-3xl font-bold text-gray-900">दिगम्बर जैन कुण्डली</h1>
        <p className="mt-1 text-gray-700">जन्म का विवरण भरें। सब कुछ आपके इसी फ़ोन या कंप्यूटर पर रहता है; सूची में न मिलने वाले शहर का केवल नाम स्थान खोजने के लिए भेजा जाता है।</p>

        <form onSubmit={submit} className="card mt-6 space-y-5">
          <label className="block">
            <span className="block mb-1 font-semibold text-gray-900">पूरा नाम</span>
            <input type="text" required autoComplete="name" className={FIELD} value={data.fullName} onChange={(e) => set({ fullName: e.target.value })} />
          </label>
          <div className="grid sm:grid-cols-2 gap-5">
            <label className="block">
              <span className="block mb-1 font-semibold text-gray-900">जन्म तिथि</span>
              <input type="date" required className={FIELD} value={data.dob} onChange={(e) => set({ dob: e.target.value })} />
            </label>
            <label className="block">
              <span className="block mb-1 font-semibold text-gray-900">जन्म समय (भारतीय समय)</span>
              <input type="time" required className={FIELD} value={data.time} onChange={(e) => set({ time: e.target.value })} />
            </label>
          </div>
          {panchang && (
            <div className="rounded-xl bg-orange-50 p-3 text-sm text-gray-800">
              <p><strong>उस दिन का पंचांग: </strong><span>{panchang.masa}, {panchang.tithi}, {panchang.vara}</span></p>
              <p>करण: {panchang.karanaHindi}{panchang.isVishtiKarana ? ' (भद्रा)' : ''}</p>
              {varjit?.summaryHindi && <p>{varjit.summaryHindi}</p>}
              {isSiddhaCombo(panchang.varaIndex, panchang.tithiNum) && <p>सिद्ध योग</p>}
              {panchang.jainFestival && <p className="font-semibold">{panchang.jainFestival}</p>}
            </div>
          )}
          <div>
            <label className="block">
              <span className="block mb-1 font-semibold text-gray-900">जन्म स्थान</span>
              <input type="text" required placeholder="शहर का नाम" className={FIELD} value={data.place} onChange={(e) => onPlace(e.target.value)} />
            </label>
            {!data.lat && !manual && citiesLike(data.place).length > 0 && (
              <div className="mt-2 flex flex-wrap gap-2" data-no-translate="">
                {citiesLike(data.place).map((c) => (
                  <button key={`${c[0]}${c[2]}`} type="button" onClick={() => pick(c)} className="min-h-11 px-4 rounded-full border border-gray-400 bg-white text-gray-900">{cityLabel(c)}</button>
                ))}
              </div>
            )}
            <p className="mt-1.5 min-h-6 text-sm text-gray-700 flex items-center gap-1.5" aria-live="polite">
              {looking && <><Loader2 className="w-4 h-4 animate-spin" /><span>स्थान खोज रहे हैं</span></>}
              {!looking && !manual && data.lat && <><MapPin className="w-4 h-4 text-emerald-700" /><span>स्थान मिल गया: {data.lat}, {data.lng}</span></>}
              {!looking && manual && <span>स्थान नहीं मिला। अक्षांश और देशान्तर भरें।</span>}
            </p>
            {manual && (
              <div className="grid grid-cols-2 gap-3">
                <label className="block text-sm"><span className="block mb-1">अक्षांश</span>
                  <input inputMode="decimal" placeholder="28.61" className={FIELD} value={data.lat} onChange={(e) => set({ lat: e.target.value })} /></label>
                <label className="block text-sm"><span className="block mb-1">देशान्तर</span>
                  <input inputMode="decimal" placeholder="77.21" className={FIELD} value={data.lng} onChange={(e) => set({ lng: e.target.value })} /></label>
              </div>
            )}
          </div>
          <fieldset>
            <legend className="mb-1 font-semibold text-gray-900">लिंग</legend>
            <div className="grid grid-cols-3 gap-2">
              {['पुरुष', 'स्त्री', 'अन्य'].map((g) => (
                <label key={g} className={`min-h-12 flex items-center justify-center rounded-xl border font-semibold cursor-pointer focus-within:outline-3 focus-within:outline-orange-500 ${data.gender === g ? 'bg-rose-800 border-rose-800 text-white' : 'bg-white border-gray-400 text-gray-800'}`}>
                  <input type="radio" name="gender" value={g} checked={data.gender === g} onChange={() => set({ gender: g })} className="sr-only" />
                  <span>{g}</span>
                </label>
              ))}
            </div>
          </fieldset>
          {error && <p role="alert" className="text-rose-800 font-semibold">{error}</p>}
          <button type="submit" disabled={looking} className="btn btn-primary w-full min-h-13 text-lg">कुण्डली बनाएँ</button>
        </form>
      </div>
    </div>
  );
}
