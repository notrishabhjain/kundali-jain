import React from 'react';
import type { UserProfile } from '../lib/engineFacade';
import { getNakshatraByName, NAKSHATRAS } from '../data/nakshatras';
import { GRAHA_KARMA_MAPPINGS } from '../data/jainCosmology';
import { tb } from '../i18n';
import FieldInfo from './FieldInfo';
import { MOON_SIGN } from '../data/jyotishReadings';
import { getKarmaSadhana } from '../data/sadhana';
import GrahaChartPanel from './GrahaChart';

interface BirthChartProps {
  profile: UserProfile;
  /** 3 = the graha/lagna panel and 4 = the strengths; each gets its own page in the printed report. */
  part?: 1 | 3 | 4;
}

function Fact({ label, field, children }: { label: string; field: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl bg-gray-50 border border-gray-200 p-3">
      <dt className="text-sm text-gray-600 flex items-center gap-1"><span>{label}</span> <FieldInfo field={field} /></dt>
      <dd className="font-bold text-gray-900">{children}</dd>
    </div>
  );
}

const SPAN = { long_span: 'विस्तृत', short_span: 'संकुचित', abhijit: 'अभिजित', standard: 'मानक' } as Record<string, string>;

export default function BirthChart({ profile, part }: BirthChartProps) {
  const nak = getNakshatraByName(profile.birthNakshatra);
  const name = profile.birthNakshatraHindi || profile.birthNakshatra;
  const grahas = GRAHA_KARMA_MAPPINGS.filter((m) => m.indicatedKarma === profile.dominantKarmaEn.replace('Charitra ', ''));
  const moon = MOON_SIGN[profile.grahaChart?.grahas.find((g) => g.key === 'Chandra')?.rashiIndex ?? -1];
  const karma = getKarmaSadhana(profile.dominantKarmaEn);
  const zodiac = profile.jainZodiacProjection;

  return (
    <div className="space-y-5">
      {(!part || part === 3) && <div className="card"><GrahaChartPanel profile={profile} part={part ? 'chart' : undefined} /></div>}
      {part === 4 && <div className="card"><GrahaChartPanel profile={profile} part="strength" /></div>}

      {(!part || part === 1) && (
        <>
          <section className="card">
            <h2 className="card-title mb-3">आपका जन्म-नक्षत्र: {name}<FieldInfo field="birthNakshatra" className="ml-1.5" /></h2>
            <dl className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <Fact label="पाद" field="nakshatraPada">{profile.nakshatraPada || 1}</Fact>
              <Fact label="मुहूर्त-स्वभाव" field="nakshatraNature">{profile.nakshatraNatureHindi}</Fact>
              <Fact label="नक्षत्र का कर्म" field="dominantKarma">{profile.dominantKarma}</Fact>
              <Fact label="आराध्य" field="tirthankarAffinity">{profile.tirthankarAffinity}</Fact>
            </dl>
            {nak && (
              <div className="mt-4 space-y-3">
                {moon && <p><strong>आपका स्वभाव: </strong><span data-no-translate="">{tb(moon.nature)} {tb(moon.strength)}</span> <FieldInfo field="nature" /></p>}
                <p><strong>ध्यान देने की बात: </strong><span>{karma.dailyManifestation}</span> <FieldInfo field="karmaSutra" /></p>
                <p><strong>प्रातः का नियम: </strong><span>{karma.pratahNiyam}</span></p>
              </div>
            )}
            {/* Birth sanctity and the muhurta grade are two facts, stated together. */}
            {profile.nakshatraStanding && (
              <p className="mt-4 rounded-xl bg-orange-50 p-3">
                <span>{profile.nakshatraStanding}</span> <FieldInfo field="nakshatraBirthSanctity" />
              </p>
            )}
            {profile.gandantWarning && <p className="mt-3 rounded-xl bg-orange-50 p-3">{profile.gandantWarning}</p>}
          </section>

          {grahas.length > 0 && (
            <section className="card">
              <h2 className="card-title">{profile.dominantKarma} कर्म के सूचक ग्रह<FieldInfo field="grahaKarma" className="ml-1.5" /></h2>
              <p className="muted mb-3">ग्रह निमित्त है, कारण नहीं। ग्रह किस बात का सूचक है, यह “भारतीय ज्योतिष” से है। उसे कर्म से जोड़ना इस ऐप की प्रयुक्त व्याख्या है।</p>
              <ul className="space-y-3">
                {grahas.map((m) => <li key={m.graha}><strong>{m.grahaHindi}: </strong><span>{m.afflictionIndicator}</span></li>)}
              </ul>
            </section>
          )}

          {profile.ishtakaal && (
            <section className="card">
              <h2 className="card-title mb-3">काल-गणना<FieldInfo field="ishtakaal" className="ml-1.5" /></h2>
              <dl className="grid md:grid-cols-2 gap-3">
                <Fact label="इष्टकाल" field="ishtakaal">
                  <span>{profile.ishtakaal.ghatis} घटी {profile.ishtakaal.palas} पल {profile.ishtakaal.vipalas} विपल</span>
                  <span className="block text-sm font-normal text-gray-700">सूर्योदय से जन्म तक। आगम की इकाई में {profile.ishtakaal.microState.muhurtas} मुहूर्त {profile.ishtakaal.microState.lavas} लव {profile.ishtakaal.microState.stokas} स्तोक</span>
                </Fact>
                {zodiac && (
                  <Fact label="अभिजित सहित गिनती" field="jainZodiacProjection">
                    <span>{Math.round(zodiac.graduatedMuhurtas)} मुहूर्त</span>
                    <span className="block text-sm font-normal text-gray-700">इस गिनती में नक्षत्र: {NAKSHATRAS.find((n) => n.name === zodiac.activeNakshatra)?.hindi_name ?? 'अभिजित'} ({SPAN[zodiac.spanClass] ?? 'मानक'})</span>
                  </Fact>
                )}
              </dl>
              {zodiac && <p className="muted mt-3">तिलोयपण्णत्ती ७.४७०-४७२ अभिजित सहित अट्ठाईस असमान नक्षत्र गिनती है, इसलिए इसका नक्षत्र आपके जन्म-नक्षत्र से अलग हो सकता है। फल जन्म-नक्षत्र से ही पढ़ा गया है।</p>}
            </section>
          )}
        </>
      )}
    </div>
  );
}
