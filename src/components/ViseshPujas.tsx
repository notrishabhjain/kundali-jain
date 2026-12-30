import React from 'react';
import type { UserProfile } from '../lib/engineFacade';
import { getDashaSadhana, getKarmaSadhana } from '../data/sadhana';
import { EIGHT_OFFERINGS, KALYANAKS, PUJA_STEPS, SOLAH_KARAN } from '../data/practice';
import { b } from '../data/bi';
import NavagrahaVidhan from './NavagrahaVidhan';
import { Bullets, Facts, Panel, Recite, Say, Steps, Sub } from './PracticeUi';

// Source: references/golden/kalyanak-sources.json, and jainFestivals.ts
const importantDates = [
  { date: 'कार्तिक कृष्ण अमावस्या', name: 'महावीर स्वामी', event: 'मोक्ष कल्याणक (दीपावली)' },
  { date: 'मार्गशीर्ष कृष्ण १०', name: 'महावीर स्वामी', event: 'तप कल्याणक' },
  { date: 'चैत्र शुक्ल १३', name: 'महावीर स्वामी', event: 'जन्म कल्याणक' },
  { date: 'पौष कृष्ण ११', name: 'पार्श्वनाथ', event: 'जन्म और तप कल्याणक' },
  { date: 'चैत्र कृष्ण ४', name: 'पार्श्वनाथ', event: 'ज्ञान कल्याणक' },
  { date: 'श्रावण शुक्ल ७', name: 'पार्श्वनाथ', event: 'मोक्ष कल्याणक (मुकुट सप्तमी)' },
  { date: 'ज्येष्ठ कृष्ण १४', name: 'शांतिनाथ', event: 'जन्म, तप और मोक्ष कल्याणक' },
  { date: 'मार्गशीर्ष शुक्ल ११', name: 'मल्लिनाथ', event: 'जन्म और तप कल्याणक' },
  { date: 'चैत्र कृष्ण ९', name: 'ऋषभदेव', event: 'जन्म और तप कल्याणक' },
  { date: 'वैशाख शुक्ल ३', name: 'ऋषभदेव', event: 'प्रथम आहार (अक्षय तृतीया)' },
];

export default function ViseshPujas({ profile, part }: { profile: UserProfile; part?: 1 | 2 | 3 }) {
  const { puja, tapasya } = getKarmaSadhana(profile.dominantKarmaEn);
  return (
    <div className="space-y-6">
      {(!part || part === 1) && (
        <>
          <Panel title={b('आपके मुख्य कर्म की पूजा', 'Puja for your main karma')} field="karmaPuja">
            <Facts rows={[
              [b('आराध्य', 'Worshipped'), puja.tirthankara],
              [b('दिन', 'Days'), puja.tithi],
              [b('पूजा', 'Puja'), puja.vidhi],
              [tapasya.name ? { hi: tapasya.name, en: 'Vrat' } : b('व्रत', 'Vrat'), tapasya.description],
              [b('इस दशा में', 'In this period'), getDashaSadhana(profile.currentDasha.lord).bestTithi],
              [b('भाव', 'Intent'), puja.benefit],
            ]} />
          </Panel>
          <Panel title={b('पूजा की विधि', 'How to do puja')} field="puja"><Steps items={PUJA_STEPS} /></Panel>
          <Panel title={b('आठ द्रव्य और उनकी भावना', 'The eight offerings and their intent')} field="ashtaDravya">
            <table className="w-full text-sm text-gray-900">
              <tbody>
                {EIGHT_OFFERINGS.map((o) => (
                  <tr key={o.item.hi} className="border-b border-gray-200 last:border-0 align-top">
                    <th scope="row" className="py-2 pr-3 text-left text-orange-900"><Say t={o.item} /></th>
                    <td className="py-2 pr-3" lang="sa">{o.purpose}</td>
                    <td className="py-2"><Say t={o.meaning} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Panel>
        </>
      )}

      {(!part || part === 2) && (
        <>
          <Panel title={b('पंच कल्याणक', 'The five kalyanaks')} field="panchKalyanak"
            note={b('अर्घ्य श्री आदिनाथ की पूजा से हैं।', 'The arghyas are from the puja of Shri Adinatha.')}>
            {KALYANAKS.map((k) => (
              <div key={k.name.hi} className="space-y-2">
                <Sub t={k.name} />
                <p className="text-sm text-gray-900 leading-relaxed"><Say t={k.event} /> <Say t={k.reflect} className="text-orange-900" /></p>
                <Recite>{k.arghya}</Recite>
              </div>
            ))}
          </Panel>
          <Panel title={b('मुख्य कल्याणक तिथियाँ', 'Main kalyanak dates')} field="panchKalyanak">
            <ul className="divide-y divide-gray-200 text-sm text-gray-900">
              {importantDates.map((d) => (
                <li key={d.date + d.name} className="py-2 grid grid-cols-3 gap-3"><span className="font-bold">{d.date}</span><span>{d.name}</span><span>{d.event}</span></li>
              ))}
            </ul>
          </Panel>
          <Panel title={b('सोलहकारण भावना', 'The sixteen contemplations')} field="solahKaran"
            note={b('ये तीर्थंकर नामकर्म के कारण हैं। रोज़ एक पर 5 मिनट चिन्तन करें।', 'These are the causes of Tirthankara naam karma. Reflect on one for 5 minutes each day.')}>
            <Bullets items={SOLAH_KARAN} columns />
          </Panel>
        </>
      )}

      {(!part || part === 3) && <NavagrahaVidhan profile={profile} />}
    </div>
  );
}
