import React, { useState } from 'react';
import JaapSadhana from './JaapSadhana';
import YantraSadhana from './YantraSadhana';
import ViseshPujas from './ViseshPujas';
import TantraSadhana from './TantraSadhana';
import { ChevronDown, BookOpen, Layers, Flower2, Flame, ShieldCheck } from 'lucide-react';
import { UserProfile } from '../lib/engineFacade';
import { getKarmaSadhana } from '../data/sadhana';
import { RECITATIONS } from '../data/practice';
import { b } from '../data/bi';
import { Facts, Panel, Recite, Say, Sub } from './PracticeUi';
import { generateRemedies } from '../lib/remedyEngine';
import FieldInfo from './FieldInfo';

type RemedySubTab = 'samanya' | 'jaap' | 'yantra' | 'puja' | 'tantra';

interface RemedyTabProps {
  profile: UserProfile;
}

export default function RemedyTab({ profile }: RemedyTabProps) {
  const [activeSubTab, setActiveSubTab] = useState<RemedySubTab>('samanya');

  const getBtnClass = (tab: RemedySubTab) => 
    `flex-1 py-2 px-3 rounded-lg text-sm font-bold flex items-center justify-center gap-1.5 transition-colors ${
      activeSubTab === tab 
        ? 'bg-white text-orange-900 shadow-sm border border-orange-200' 
        : 'text-orange-700 hover:bg-orange-100/80'
    }`;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
      {/* Sub Navigation */}
      <div className="bg-orange-100/50 p-2 rounded-xl flex flex-wrap gap-2">
        <button onClick={() => setActiveSubTab('samanya')} className={getBtnClass('samanya')}>
          <ShieldCheck className="w-4 h-4" /> सामान्य उपाय
        </button>
        <button onClick={() => setActiveSubTab('jaap')} className={getBtnClass('jaap')}>
          <BookOpen className="w-4 h-4" /> जाप साधना
        </button>
        <button onClick={() => setActiveSubTab('yantra')} className={getBtnClass('yantra')}>
          <Layers className="w-4 h-4" /> यंत्र साधना
        </button>
        <button onClick={() => setActiveSubTab('puja')} className={getBtnClass('puja')}>
          <Flower2 className="w-4 h-4" /> विशेष पूजा
        </button>
        <button onClick={() => setActiveSubTab('tantra')} className={getBtnClass('tantra')}>
          <Flame className="w-4 h-4" /> महा-साधना
        </button>
      </div>

      <div>
        {activeSubTab === 'samanya' && (() => {
          const sadhana = getKarmaSadhana(profile.dominantKarmaEn);
          const combined = generateRemedies(profile);
          return (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-orange-900 border-b border-orange-200 pb-2">दैनिक जैन जीवन-चर्या (आपके प्रबल कर्म अनुसार)<FieldInfo field="dailyRoutine" className="ml-1.5" /></h3>
              <p className="text-gray-700">
                उपाय चमत्कार नहीं हैं। ये रोज़ के अभ्यास हैं, जो {profile.dominantKarma} कर्म के बन्ध के कारण घटाते हैं। यह कर्म ऐसे दिखता है: {sadhana.dailyManifestation}
              </p>

              <div className="grid md:grid-cols-2 gap-6 mt-4">
                <div className="bg-orange-50/50 p-5 rounded-xl border border-orange-100">
                  <span className="block text-sm font-bold text-gray-500 mb-1">प्रातःकालीन नियम</span>
                  <p className="text-gray-800 text-sm leading-relaxed">{sadhana.pratahNiyam}</p>
                </div>

                <div className="bg-orange-50/50 p-5 rounded-xl border border-orange-100">
                  <span className="block text-sm font-bold text-gray-500 mb-1">सायं-नियम</span>
                  <p className="text-gray-800 text-sm leading-relaxed">{sadhana.saayamNiyam}</p>
                </div>
              </div>

              <div className="bg-amber-50 p-5 rounded-xl border border-amber-200">
                <span className="block text-sm font-bold text-amber-700 uppercase mb-2">सामान्य उपाय (कर्म अनुसार)</span>
                <p className="text-gray-800 text-sm leading-relaxed">{sadhana.samanyaUpaya}</p>
              </div>

              <div className="bg-blue-50 p-5 rounded-xl border border-blue-200">
                <span className="block text-sm font-bold text-blue-700 uppercase mb-2">दशा उपाय ({profile.currentDasha.lord_hindi} अनुसार)</span>
                <p className="text-gray-800 text-sm leading-relaxed">{combined.dashaRemedy}</p>
              </div>

              {/* Doctrinal note (GAP_CLOSING_RESEARCH GV.4): gemstones are NOT an
                  Agama-grounded remedy — they require himsa to Prithvikaya
                  (earth-bodied) beings (Mulachara §5, Ratnakaranda Shravakachara).
                  This engine prescribes only mantra + tapas + dana + bhavana. */}
              <div className="bg-stone-50 p-4 rounded-xl border border-stone-300">
                <span className="block text-sm font-bold text-stone-700 uppercase mb-1">सिद्धांत-टिप्पणी (रत्न-धारण पर)</span>
                <p className="text-stone-800 text-sm leading-relaxed">
                  जैन आगम रत्न-धारण को शमन-उपाय नहीं मानते। रत्न पृथ्वीकाय (स्थावर एकेंद्रिय) जीवों से निकले होते हैं,
                  अतः इनका खनन/धारण हिंसा का कारक है (मूलाचार, रत्नकरंड श्रावकाचार)। इसलिए यह ऐप आपको केवल
                   मंत्र + तप + दान + भावना के आगम-आधारित उपाय सुझाता है; रत्न या ग्रह-शांति विक्रय वस्तुओं की अनुशंसा नहीं करता।
                </p>
              </div>

              <Panel title={b('आपके लिए भक्तामर का श्लोक', 'Your Bhaktamar verse')} field="bhaktamar">
                <p className="font-bold text-gray-900">{combined.bhaktamarShloka}</p>
                <Recite>{combined.bhaktamarPrimary.firstLine}</Recite>
                <p className="text-gray-900 leading-relaxed">{combined.bhaktamarPrimary.teaching}</p>
                <p className="text-orange-900 leading-relaxed">{combined.bhaktamarPrimary.reflection}</p>
                <Facts rows={[
                  [b('ऋद्धि', 'Riddhi'), <span lang="sa">{combined.bhaktamarPrimary.riddhi}</span>],
                  [b('मंत्र', 'Mantra'), <span lang="sa">{combined.bhaktamarMantra}</span>],
                  [b('कैसे', 'How'), combined.bhaktamarProtocol],
                ]} />
                <details>
                  <summary className="cursor-pointer min-h-11 flex items-center font-bold text-orange-900"><Say t={b('इसी कर्म के और श्लोक', 'More verses for this karma')} /><ChevronDown className="w-4 h-4 ml-1.5" aria-hidden /></summary>
                  <ul className="mt-2 space-y-2 text-sm text-gray-900">
                    {combined.bhaktamarAlternates.map((v) => <li key={v.number}><strong>{`श्लोक ${v.number}: ${v.name}`}</strong> <span>{v.teaching}</span></li>)}
                  </ul>
                </details>
              </Panel>

              <Panel title={b('रोज़ के पाठ', 'Daily recitations')} field="recitations">
                {RECITATIONS.map((r) => (
                  <div key={r.name.hi}>
                    <Sub t={r.name} />
                    <p className="text-sm text-gray-800"><Say t={r.by} /></p>
                    <p className="text-sm text-gray-900"><strong><Say t={r.how} />:</strong> <Say t={r.why} /></p>
                  </div>
                ))}
              </Panel>

              <div className="bg-white p-5 rounded-xl border border-rose-200 shadow-sm">
                <span className="block text-sm font-bold text-rose-600 uppercase mb-2">विशेष व्यक्तिगत उपाय ({profile.dominantKarma} कर्म शमन हेतु)</span>
                <p className="text-gray-800 font-medium text-sm leading-relaxed">{combined.karmaRemedy}</p>
                <p className="text-rose-800 text-sm mt-2">{sadhana.dailyManifestation}</p>
                <div className="mt-4 bg-rose-50 p-3 rounded-lg border border-rose-100">
                  <span className="block text-xs font-bold text-rose-800 mb-1">व्रत</span>
                  <p className="text-rose-900 text-sm font-medium">{combined.tapasyaRecommendation}</p>
                </div>
                <p className="text-rose-700 font-medium text-sm mt-4 pt-3 border-t border-rose-100">
                  <strong>सर्वोत्तम तिथियाँ:</strong> {combined.recommendedTithi}
                </p>
              </div>

            </div>
          );
        })()}
        {activeSubTab === 'jaap' && <JaapSadhana profile={profile} />}
        {activeSubTab === 'yantra' && <YantraSadhana profile={profile} />}
        {activeSubTab === 'puja' && <ViseshPujas profile={profile} />}
        {activeSubTab === 'tantra' && <TantraSadhana profile={profile} />}
      </div>
    </div>
  );
}
