import React from 'react';
import type { UserProfile } from '../lib/engineFacade';
import { getKarmaSadhana } from '../data/sadhana';
import { PLAN, PLAN_RULES } from '../data/practice';
import { b } from '../data/bi';
import { Bullets, Facts, Panel, Recite, Say } from './PracticeUi';

export default function TantraSadhana({ profile }: { profile: UserProfile }) {
  const s = getKarmaSadhana(profile.dominantKarmaEn);
  return (
    <div className="space-y-6">
      <Panel title={b('108 दिन की साधना', 'A 108-day practice')} field="anushthaan"
        note={b('जाप, ध्यान और नियम ग्रंथों से हैं। इन्हें 108 दिनों में बाँटना इस ऐप की रचना है।', 'The jaap, meditation and rules are from the texts. Arranging them over 108 days is this app’s own.')}>
        <ol className="space-y-3">
          {PLAN.map((p) => (
            <li key={p.days.hi} className="rounded-lg border border-gray-200 p-4">
              <p className="text-xs font-bold text-orange-800"><Say t={p.days} /></p>
              <p className="font-bold text-gray-900 mt-0.5"><Say t={p.aim} /></p>
              <p className="text-sm text-gray-900 mt-1 leading-relaxed"><Say t={p.work} /></p>
            </li>
          ))}
        </ol>
      </Panel>
      <Panel title={b('इन दिनों में आपके लिए', 'For you during these days')} field="karmaMantra">
        <p className="text-gray-900 leading-relaxed">{s.dailyManifestation}</p>
        <Recite>{s.primaryMantra.text}</Recite>
        <Facts rows={[
          [b('सुबह का नियम', 'Morning rule'), s.pratahNiyam],
          [b('शाम का नियम', 'Evening rule'), s.saayamNiyam],
          [b('व्रत के दिन', 'Days for the vrat'), s.tapasya.tithi],
          [b('व्रत की विधि', 'How to keep the vrat'), s.tapasya.description],
        ]} />
      </Panel>
      <Panel title={b('नियम', 'Rules')} field="anushthaan"><Bullets items={PLAN_RULES} /></Panel>
    </div>
  );
}
