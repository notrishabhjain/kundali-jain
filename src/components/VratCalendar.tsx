import React, { useMemo, useState } from 'react';
import { Calendar, Moon, Sun, AlertCircle, Star, Brain, ChevronDown, ChevronUp } from 'lucide-react';
import { UserProfile, getUpcomingVratDates, UpcomingVrat } from '../lib/engineFacade';
import { NAKSHATRAS } from '../data/nakshatras';
import { JAIN_ANNUAL_FESTIVALS, festivalTithiLabel } from '../data/jainFestivals';
import { getObservances, toDateStr, type Observance } from '../lib/jainCalendar';
import { BHAVANAS } from '../data/bhavanas';
import FieldInfo from './FieldInfo';

interface VratCalendarProps {
  profile: UserProfile;
}

const HINDI_DIGITS = ['०','१','२','३','४','५','६','७','८','९'];
const HINDI_MONTHS = ['जनवरी','फरवरी','मार्च','अप्रैल','मई','जून','जुलाई','अगस्त','सितंबर','अक्तूबर','नवंबर','दिसंबर'];

function toHindiNum(n: number): string {
  return String(n).split('').map(c => HINDI_DIGITS[parseInt(c)] ?? c).join('');
}

function formatHindiDate(d: Date): string {
  return `${toHindiNum(d.getDate())} ${HINDI_MONTHS[d.getMonth()]} ${toHindiNum(d.getFullYear())}`;
}

const formatIso = (iso: string): string => formatHindiDate(new Date(`${iso}T12:00:00`));

function formatSpan(o: Observance): string {
  return o.endDate === o.date ? formatIso(o.date) : `${formatIso(o.date)} से ${formatIso(o.endDate)}`;
}

function getTithiLabel(vrat: UpcomingVrat): string {
  const paksha = vrat.paksha === 'shukla' ? 'शुक्ल' : 'कृष्ण';
  return `${paksha} ${toHindiNum(vrat.tithiNum)} (${vrat.tithiHindi})`;
}

function getVratColor(type: UpcomingVrat['vratType']): string {
  switch (type) {
    case 'ashtami':     return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    case 'chaturdashi': return 'bg-rose-100 text-rose-800 border-rose-200';
    case 'nakshatra':   return 'bg-indigo-100 text-indigo-800 border-indigo-200';
    default:            return 'bg-gray-100 text-gray-800 border-gray-200';
  }
}

function getVratTypeLabel(type: UpcomingVrat['vratType']): string {
  switch (type) {
    case 'ashtami':     return 'अष्टमी (पर्व तिथि)';
    case 'chaturdashi': return 'चतुर्दशी (पर्व तिथि)';
    case 'nakshatra':   return 'नक्षत्र आधारित (व्यक्तिगत)';
    default:            return 'पर्व';
  }
}

export default function VratCalendar({ profile }: VratCalendarProps) {
  const [expandedBhavana, setExpandedBhavana] = useState<number | null>(null);

  const birthNakshatraIndex = useMemo(() => {
    const idx = NAKSHATRAS.findIndex(n => n.name === profile.birthNakshatra);
    return idx >= 0 ? idx : 0;
  }, [profile.birthNakshatra]);

  const upcomingVrats = useMemo(
    () => getUpcomingVratDates(birthNakshatraIndex, 60).slice(0, 8),
    [birthNakshatraIndex]
  );

  // One year of dated parvas, plus the kalyanaks of the next 60 days.
  const { nextByKey, kalyanaks } = useMemo(() => {
    const from = toDateStr(new Date());
    const all = getObservances(from, 400);
    const next = new Map<string, Observance>();
    for (const o of all) if (o.festival && !next.has(o.festival.key)) next.set(o.festival.key, o);
    const limit = Date.parse(from) + 60 * 864e5;
    return { nextByKey: next, kalyanaks: all.filter((o) => o.kind === 'kalyanak' && Date.parse(o.date) < limit) };
  }, []);
  const festivals = useMemo(
    () => [...JAIN_ANNUAL_FESTIVALS].sort((a, b) =>
      (nextByKey.get(a.key)?.date ?? '9').localeCompare(nextByKey.get(b.key)?.date ?? '9')),
    [nextByKey]
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
        <h2 className="text-2xl font-bold text-blue-900 flex items-center gap-2">
          <Calendar className="w-6 h-6 text-blue-600" /> व्रत एवं साधना कैलेंडर<FieldInfo field="vratDates" className="ml-1.5" />
        </h2>
        <p className="text-blue-800 mt-2">
          यह कैलेंडर आपके व्यक्तिगत जन्म-नक्षत्र ({profile.birthNakshatraHindi || profile.birthNakshatra}) और जैन पंचांग के अनुसार आगामी ६० दिनों की अनुकूल तिथियाँ प्रस्तुत करता है।
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center flex-wrap gap-4">
          <h3 className="text-xl font-bold text-gray-800">आगामी व्रत तिथियाँ<FieldInfo field="vratDates" className="ml-1.5" /></h3>
          <div className="flex gap-4 text-sm font-medium flex-wrap">
            <span className="flex items-center gap-1.5"><Moon className="w-4 h-4 text-indigo-500" /> नक्षत्र व्रत</span>
            <span className="flex items-center gap-1.5"><Sun className="w-4 h-4 text-rose-500" /> चतुर्दशी</span>
            <span className="flex items-center gap-1.5"><Sun className="w-4 h-4 text-emerald-500" /> अष्टमी</span>
          </div>
        </div>

        <div className="p-6 divide-y divide-gray-100">
          {upcomingVrats.length === 0 ? (
            <p className="text-gray-500 text-center py-4">तिथियाँ गणना में त्रुटि — कृपया पुनः लोड करें।</p>
          ) : upcomingVrats.map((vrat, idx) => (
            <div key={idx} className="py-4 first:pt-0 last:pb-0 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 mb-1 flex-wrap">
                  <span className="font-bold text-lg text-gray-900">{vrat.name}</span>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${getVratColor(vrat.vratType)}`}>
                    {getVratTypeLabel(vrat.vratType)}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-gray-600 text-sm">
                  <span>{formatHindiDate(vrat.date)}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-300" />
                  <span>{getTithiLabel(vrat)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-amber-50 rounded-2xl border border-amber-200 p-6 flex items-start gap-4">
        <AlertCircle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <h4 className="font-bold text-amber-900 mb-1">जैन पंचांग संदर्भ<FieldInfo field="vratDates" className="ml-1.5" /></h4>
          <p className="text-amber-800 text-sm leading-relaxed">
            जैन आगम के अनुसार प्रत्येक अष्टमी और चतुर्दशी को 'पर्व तिथि' माना जाता है। इन दिनों हरी सब्जी (सचित्त) का त्याग और ब्रह्मचर्य का पालन करना श्रावक का मूल कर्तव्य है। आपके '{profile.dominantKarma}' कर्म की प्रबलता को देखते हुए, इन पर्व तिथियों पर शक्ति अनुसार उपवास या एकासन करें; रोग, गर्भ या दवा की स्थिति में पहले चिकित्सक से पूछें।
          </p>
        </div>
      </div>

      {/* Annual Jain Festivals */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-gray-50/50 flex items-center gap-2">
          <Star className="w-5 h-5 text-amber-500" />
          <h3 className="text-xl font-bold text-gray-800">वार्षिक जैन पर्व-कैलेंडर<FieldInfo field="parva" className="ml-1.5" /></h3>
        </div>
        <div className="p-6 grid sm:grid-cols-2 gap-4">
          {festivals.map((festival) => (
            <div key={festival.key} className={`rounded-xl border p-4 ${festival.color}`}>
              <div className="mb-2">
                <h4 className="font-bold text-base">{festival.name}<FieldInfo field="parva" className="ml-1.5" /></h4>
                <span className="text-sm">
                  {festivalTithiLabel(festival)}
                </span>
              </div>
              {nextByKey.has(festival.key) && (
                <p className="text-sm font-bold mb-1">{formatSpan(nextByKey.get(festival.key)!)}</p>
              )}
              <p className="font-semibold mb-1">{festival.karma_benefit}</p>
              <p className="text-sm">{festival.sadhana}</p>
              <p className="text-xs mt-1">स्रोत: {festival.source}</p>
            </div>
          ))}
        </div>
      </div>

      {kalyanaks.length > 0 && (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100 bg-gray-50/50">
            <h3 className="text-xl font-bold text-gray-800">आगामी कल्याणक (६० दिन)<FieldInfo field="panchKalyanak" className="ml-1.5" /></h3>
          </div>
          <div className="p-6 divide-y divide-gray-100">
            {kalyanaks.map((k) => (
              <div key={k.date + k.name} className="py-3 first:pt-0 last:pb-0">
                <p className="font-bold text-gray-900">{k.name}</p>
                <p className="text-sm text-gray-600">{formatIso(k.date)} — {k.tithiHindi}</p>
                {k.variantHindi && <p className="text-xs text-gray-500 mt-0.5">अन्य ग्रंथों में — {k.variantHindi}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      <p className="text-xs text-gray-600 leading-relaxed">
        तिथि उसी दिन मानी गई है जिस दिन वह सूर्योदय के बाद कम से कम छह घड़ी (२ घंटे २४ मिनट) रहे; गणना दिल्ली के सूर्योदय से है।
        केवल सूर्योदय-तिथि मानने वाले पंचांग या सरकारी अवकाश में एक दिन का अंतर हो सकता है। अपने मंदिर के पंचांग को प्रमाण मानें।
      </p>

      {/* 12 Bhavanas Contemplation Guide */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-violet-50/50 flex items-center gap-2">
          <Brain className="w-5 h-5 text-violet-500" />
          <h3 className="text-xl font-bold text-gray-800">१२ भावनाएँ (अनुप्रेक्षाएँ)<FieldInfo field="bhavana" className="ml-1.5" /></h3>
        </div>
        <p className="px-6 pt-4 text-sm text-gray-600">
          जैन आगम (तत्त्वार्थसूत्र ९.७) के अनुसार ये बारह चिंतन-ध्यान कषायों को मंद करते हैं और कर्म-निर्जरा में सहायक होते हैं। आपके {profile.dominantKarma} कर्म की प्रबलता में विशेष उपयोगी भावनाएँ नीचे चिह्नित हैं।
        </p>
        <div className="p-6 grid sm:grid-cols-2 gap-3">
          {BHAVANAS.map((b) => (
            <div key={b.id} className="border border-violet-100 rounded-xl overflow-hidden">
              <button
                onClick={() => setExpandedBhavana(expandedBhavana === b.id ? null : b.id)}
                className="w-full flex items-center justify-between px-4 py-3 bg-violet-50/60 hover:bg-violet-100/60 transition-colors text-left gap-2"
              >
                <div>
                  <span className="font-bold text-violet-900 text-sm">{b.nameHindi}</span>
                  <span className="ml-2 text-[10px] text-violet-500 font-medium">{b.sanskritName}</span>
                </div>
                {expandedBhavana === b.id ? <ChevronUp className="w-4 h-4 text-violet-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-violet-400 shrink-0" />}
              </button>
              {expandedBhavana === b.id && (
                <div className="px-4 py-3 space-y-2 bg-white">
                  <p className="text-xs text-gray-700 leading-relaxed">{b.contemplationHindi}</p>
                  <p className="text-[11px] text-violet-700 font-medium">कर्म-प्रभाव: {b.karmaEffect}</p>
                  <p className="text-[11px] text-gray-500 italic">{b.practiceHindi}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
