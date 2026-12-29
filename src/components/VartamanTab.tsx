import KarmaUdayaPrinciples from './KarmaUdayaPrinciples';
import React, { useMemo } from 'react';
import { CurrentPeriod } from './LifeReadings';
import { getKarmaUdaya } from '../data/karmaUdaya';
import { fmtDate } from '../i18n';
import { AnalysisSynthesizer, UserProfile, getTodayContext } from '../lib/engineFacade';
import { KarmaAshtadal, KarmaPetalData } from './KarmaAshtadal';
import { KARMA_SADHANA } from '../data/sadhana';

import { calculateKarmaProfile } from '../lib/karmaEngine';
import { PANCH_SAMVAY } from '../data/jainCosmology';
import FieldInfo from './FieldInfo';

const GUNASTHANA_DATA: Record<number, { name: string; description: string; advice: string }> = {
  1: {
    name: 'प्रथम गुणस्थान (मिथ्यादृष्टि)',
    description: 'आत्मा अभी सत्य और असत्य के बीच भेद नहीं कर पा रही। मिथ्यात्व कर्म का प्रबल उदय है।',
    advice: 'सत्संग, स्वाध्याय और तत्त्व-चिंतन से मिथ्यात्व को दूर करने का प्रयास करें। णमोकार मंत्र का नियमित जाप करें।'
  },
  2: {
    name: 'द्वितीय गुणस्थान (सासादन सम्यग्दृष्टि)',
    description: 'सम्यग्दर्शन की एक झलक मिली है किंतु कर्म-उदय के कारण वह स्थिर नहीं है। यह एक संक्रमण काल है।',
    advice: 'इस अस्थिरता को स्वीकार करें। तीर्थ-दर्शन और शास्त्र-श्रवण से सम्यक् श्रद्धान को पुनः स्थिर करें।'
  },
  3: {
    name: 'तृतीय गुणस्थान (मिश्र)',
    description: 'सम्यग्दर्शन और मिथ्यादर्शन दोनों का मिश्रण है। आत्मा सत्य की ओर उन्मुख है लेकिन संशय बना रहता है।',
    advice: 'संदेह को दूर करने के लिए जिनवाणी का गहन अध्ययन करें। गुरु की शरण में जाएँ।'
  },
  4: {
    name: 'चतुर्थ गुणस्थान (अविरत सम्यग्दृष्टि)',
    description: 'सम्यग्दर्शन प्राप्त है — सत्य और असत्य का बोध है। परंतु "अविरत" होने के कारण संयम अभी पूरी तरह नहीं आया।',
    advice: 'श्रद्धा को आचरण में उतारें। छोटे-छोटे त्याग और अणुव्रतों को अपनाएँ।'
  }
};

function GunasthanaDescription({ name, gunasthana, dominantKarma, dashaLord }: { name: string; gunasthana: number; dominantKarma: string; dashaLord: string }) {
  const g = Math.max(1, Math.min(4, gunasthana));
  const data = GUNASTHANA_DATA[g];
  return (
    <p>
      {name} जी, शास्त्रों के आलोक में आपकी वर्तमान कर्म स्थिति को देखते हुए, आप {data.name} की भूमिका में विचरण कर रहे हैं।{' '}
      {data.description}{' '}
      {dominantKarma} कर्म का उदय और वर्तमान {dashaLord} दशा इस स्थिति को प्रभावित कर रहे हैं।{' '}
      <span className="block mt-3 text-base text-orange-800"><strong>मार्गदर्शन:</strong> {data.advice}</span>
    </p>
  );
}


interface VartamanTabProps {
  profile: UserProfile;
  part?: 1 | 2 | 3;
  forExport?: boolean;
}

export default function VartamanTab({ profile, part, forExport }: VartamanTabProps) {
  // Held steady between renders: the effect below depends on both, and a fresh
  // object each time re-ran it forever and locked up the page.
  const today = useMemo(() => getTodayContext(), []);
  const todaysMessage = useMemo(() => AnalysisSynthesizer.generateTodaysMessage(profile, today), [profile, today]);
  const dashaLord = profile.currentDasha?.lord_hindi || profile.currentDashaLegacy || 'अज्ञात';

  const dynamicKarmas: KarmaPetalData[] = calculateKarmaProfile(
    profile.dominantKarmaEn,
    profile.currentDasha?.lord || 'Guru',
    profile.gunasthana || 4
  ).map(k => ({
    id: k.id,
    name: k.karmaHindi,
    // Band-derived fill, not the engine's internal ordering key. See
    // KarmaPetalData in KarmaAshtadal.tsx for why.
    fillPercent: k.emphasis === 'primary' ? 100 : k.emphasis === 'secondary' ? 62 : 28,
    emphasisHindi: k.emphasisHindi,
    inFocus: k.inFocus,
    manifestation: k.manifestation,
    nirjaraPractice: k.nirjaraPractice
  }));

  const dasha = profile.currentDasha;
  const focus = getKarmaUdaya(dasha?.lord ?? '');

  return (
    <div className="space-y-5">
      {(!part || part === 1) && (
        <>
          <section className="card">
            <h2 className="card-title">आज: {today.tithi}, {today.vara}<FieldInfo field="todayPanchang" className="ml-1.5" /></h2>
            <p className="text-sm text-gray-600">चन्द्र नक्षत्र: {today.nakshatra}</p>
            <p className="mt-3 whitespace-pre-line">{todaysMessage}</p>
          </section>

          {focus && (
            <section className="card !bg-orange-50 !border-orange-300">
              <h2 className="card-title mb-1">आज का अभ्यास<FieldInfo field="karmaPractice" className="ml-1.5" /></h2>
              <p className="text-lg text-gray-900">{focus.sadhanaHindi}</p>
              <p className="mt-2"><strong>क्यों: </strong><span>{focus.dailyHindi}</span></p>
            </section>
          )}

          <CurrentPeriod profile={profile} />

          {/* The karma dasha: what to work on, not what will happen. */}
          {dasha && (
            <section className="card">
              <h2 className="card-title">साधना का क्रम: {dashaLord} कर्म<FieldInfo field="mahadasha" className="ml-1.5" /></h2>
              <p className="mt-1">इस काल में आपकी साधना का मुख्य विषय {dashaLord} कर्म है और उसके भीतर {dasha.antardashaInfo.lord_hindi} कर्म। आठों कर्म साथ-साथ उदय में रहते हैं; यह क्रम बताता है कि अभ्यास कहाँ से शुरू करें।</p>
              <dl className="mt-3 grid sm:grid-cols-3 gap-3">
                {([['महादशा', dasha.lord_hindi, dasha.startDate, dasha.endDate, 'mahadasha'],
                  ['अंतर्दशा', dasha.antardashaInfo.lord_hindi, dasha.antardashaInfo.startDate, dasha.antardashaInfo.endDate, 'antardasha'],
                  ['प्रत्यंतर्दशा', dasha.pratyantardasha.lord_hindi, dasha.pratyantardasha.startDate, dasha.pratyantardasha.endDate, 'pratyantardasha']] as const).map(([label, lord, from, to, field]) => (
                  <div key={label} className="rounded-xl bg-gray-50 border border-gray-200 p-3">
                    <dt className="text-sm text-gray-600 flex items-center gap-1"><span>{label}</span> <FieldInfo field={field} /></dt>
                    <dd className="font-bold text-gray-900">{lord}</dd>
                    <dd className="text-sm text-gray-700">{fmtDate(from)} – {fmtDate(to)}</dd>
                  </div>
                ))}
              </dl>
              <p className="muted mt-3">कर्मों का अनुपात उनकी उत्कृष्ट स्थिति से है। उसे १२० वर्षों में बाँटना और जन्म-नक्षत्र से आरम्भ करना इस ऐप की संकलित रचना है, इसलिए ये तिथियाँ अनुमानित हैं।</p>
            </section>
          )}
        </>
      )}

      {(!part || part === 2) && (
        <>
          <section className="card">
            <h2 className="card-title flex flex-wrap items-center gap-2"><span>आठ कर्म और आप</span> <FieldInfo field="karmaIntensity" forExport={forExport} /></h2>
            <p className="muted mb-5">आठों कर्म उदय में हैं। गहरे रंग की पंखुड़ी चुनी हुई है, पीली पंखुड़ी इस काल का विषय है। किसी भी पंखुड़ी को छूकर पढ़ें।</p>
            <KarmaAshtadal karmas={dynamicKarmas} gunasthana={profile.gunasthana || 1} gunasthanaDeterminable={profile.gunasthanaDeterminable} forExport={forExport} />
          </section>

          {/* SECTION 4: Gunasthana */}
          <section className="card">
            <h2 className="card-title mb-1 flex flex-wrap items-center gap-2"><span>आपका गुणस्थान</span> <FieldInfo field="gunasthana" forExport={forExport} /></h2>
            <div>
              {/* A birth chart cannot settle the gunasthana. Chart-only inference
                  in this engine reached nothing but stages 2 and 3 — sasadana and
                  misra, both transient downfalls from right faith — so every
                  unassessed reading was asserting a spiritual condition it had no
                  basis for. The number is withheld until the person answers for
                  themselves. */}
              {profile.gunasthanaDeterminable && profile.gunasthanaDisplay !== null ? (
                <GunasthanaDescription name={profile.name} gunasthana={profile.gunasthanaDisplay} dominantKarma={profile.dominantKarma} dashaLord={dasha?.lord_hindi || dashaLord} />
              ) : (
                <p>गुणस्थान जन्म-कुण्डली से तय नहीं होता। वह आपकी श्रद्धा, व्रत और कषाय की अवस्था है, जिसे आप स्वयं परखते हैं। पंचम काल में सम्यग्दर्शन, पुण्य-बन्ध और देव-गति का बन्ध सम्भव हैं; मोक्ष इस काल में नहीं है।</p>
              )}
            </div>
          </section>

          <section className="card">
            <h2 className="card-title">पंच समवाय: फल के पाँच कारण<FieldInfo field="panchSamvay" className="ml-1.5" /></h2>
            <p className="muted mb-3">हर घटना इन पाँचों के मिलने से होती है। इनमें पुरुषार्थ आपके हाथ में है।</p>
            <ol className="space-y-3">
              {PANCH_SAMVAY.map((v) => (
                <li key={v.name}>
                  <strong className={v.name === 'Pursharth' ? 'text-rose-800' : 'text-gray-900'}>{v.hindiName}</strong>
                  <p>{v.description}</p>
                </li>
              ))}
            </ol>
          </section>
        </>
      )}
      {(!part || part === 3) && <KarmaUdayaPrinciples lord={dasha?.lord} />}
    </div>
  );
}
