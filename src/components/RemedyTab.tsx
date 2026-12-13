import React, { useState } from 'react';
import JaapSadhana from './JaapSadhana';
import YantraSadhana from './YantraSadhana';
import ViseshPujas from './ViseshPujas';
import TantraSadhana from './TantraSadhana';
import { BookOpen, Layers, Flower2, Flame, ShieldCheck } from 'lucide-react';
import { UserProfile, getTodayContext } from '../lib/engineFacade';
import { getKarmaSadhana } from '../data/sadhana';
import { BHAKTAMAR_SADHANA_CATALOG } from '../data/bhaktamarTraditionalAssignments';
import { LITURGICAL_STOTRAS, NAMOKAR_CRISIS_PRESCRIPTION } from '../data/liturgicalStotras';
import { generateRemedies } from '../lib/remedyEngine';
import { calculateRuleScore } from '../lib/intelligence/ruleScoring';
import { composeNarrativeBundle } from '../lib/narrativeComposer';
import DecisionTraceCard from './DecisionTraceCard';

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

  const today = getTodayContext();
  const decision = calculateRuleScore(profile, today, profile.dominantKarma);
  const narrative = composeNarrativeBundle(profile, today, decision);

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

      <div className="bg-white p-4 sm:p-6 rounded-2xl border border-gray-200 shadow-sm">
        {activeSubTab === 'samanya' && (() => {
          const sadhana = getKarmaSadhana(profile.dominantKarmaEn);
          const combined = generateRemedies(profile);
          const today = getTodayContext();
  const decision = calculateRuleScore(profile, today, profile.dominantKarma);
  const narrative = composeNarrativeBundle(profile, today, decision);

  return (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-orange-900 border-b border-orange-200 pb-2">दैनिक जैन जीवन-चर्या (आपके प्रबळ कर्म अनुसार)</h3>
              <p className="text-gray-700">
                सामान्य उपाय कोई चमत्कार नहीं हैं, बल्कि ये आपके उदय में आए <strong>{profile.dominantKarma}</strong> कर्म की तीव्रता को कम करने के लिए दैनिक जीवन-शैली में सुधार हैं। {sadhana.dailyManifestation}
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
                  अतः इनका खनन/धारण हिंसा का कारक है (मूलाचार, रत्नकरंड श्रावकाचार)। इसलिए यह इंजन आपको केवल
                  <strong> मंत्र + तप + दान + भावना</strong> के आगम-आधारित उपाय सुझाता है; रत्न या ग्रह-शांति विक्रय वस्तुओं की अनुशंसा नहीं करता।
                </p>
              </div>

              {/* ── Bhaktamar prescription allotted to THIS birth ───────────────
                  The engine used to compute the eligible set for the dominant
                  karma and then show only its first element, so 8 shlokas of 48
                  were reachable across every possible birth. Eligibility is
                  traditional; the allotment within it is this engine's own and
                  the provenance line below says so. */}
              {combined.bhaktamarPrimary && (
                <div className="bg-fuchsia-50 p-5 rounded-xl border border-fuchsia-200">
                  <span className="block text-sm font-bold text-fuchsia-700 uppercase mb-2">
                    आपके जन्म-नक्षत्र ({profile.birthNakshatraHindi}) हेतु नियत भक्तामर श्लोक
                  </span>
                  <p className="text-gray-900 text-sm leading-relaxed font-medium">{combined.bhaktamarShloka}</p>
                  {combined.bhaktamarPrimary.firstLine && (
                    <p className="text-base text-fuchsia-950 mt-2 leading-relaxed" lang="sa">
                      {combined.bhaktamarPrimary.firstLine}
                      <span className="block text-[11px] text-fuchsia-700 mt-1">
                        दिगम्बर ४८-श्लोकी पाठ की आरम्भिक पंक्ति। श्वेताम्बर पाठ में ४४ श्लोक हैं, अतः क्रमांक भिन्न हो सकता है —
                        अपनी पुस्तक में इसी पंक्ति से श्लोक पहचानें।
                      </span>
                    </p>
                  )}
                  <p className="text-gray-800 text-sm leading-relaxed mt-2">{combined.bhaktamarMantra}</p>
                  <p className="text-gray-800 text-sm leading-relaxed mt-1">{combined.bhaktamarProtocol}</p>
                  {combined.bhaktamarPrimary.versePending && (
                    <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 mt-3">
                      इस श्लोक की संस्कृत पंक्ति अभी मुद्रित संस्करण से सत्यापित नहीं है — इसीलिए यहाँ उद्धृत नहीं की गई।
                      यह इंजन अप्रमाणित पद्य-पाठ नहीं गढ़ता।
                    </p>
                  )}

                  {combined.bhaktamarAlternates.length > 0 && (
                    <div className="mt-4">
                      <span className="block text-xs font-bold text-fuchsia-700 uppercase mb-2">
                        इसी कर्म हेतु विहित अन्य श्लोक ({combined.bhaktamarAlternates.length})
                      </span>
                      <div className="grid sm:grid-cols-2 gap-2">
                        {combined.bhaktamarAlternates.map((a) => (
                          <div key={a.shlokaNumber} className="bg-white rounded-lg border border-fuchsia-100 px-3 py-2">
                            <span className="text-xs font-bold text-fuchsia-900">श्लोक {a.shlokaNumber} — {a.name}</span>
                            <p className="text-[11px] text-gray-600 mt-0.5">{a.targetAffliction}</p>
                            <p className="text-[11px] text-gray-500 mt-0.5">{a.repetitionShloka}× जाप | {a.direction} | {a.timeWindow}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <p className="text-[11px] text-fuchsia-800 bg-white/70 border border-fuchsia-200 rounded-lg px-3 py-2 mt-3 leading-relaxed">
                    {combined.bhaktamarProvenance}
                  </p>
                </div>
              )}

              {/* Bhaktamar graha-shanti mapping (blueprint §B.4) */}
              <div className="bg-violet-50 p-5 rounded-xl border border-violet-200">
                <span className="block text-sm font-bold text-violet-700 uppercase mb-3">भक्तामर स्तोत्र — ग्रह-शांति मैपिंग (पारम्परिक)</span>
                <div className="space-y-2">
                  {BHAKTAMAR_SADHANA_CATALOG.map(b => (
                    <div key={b.shlokaNumber} className="bg-white p-3 rounded-lg border border-violet-100">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="font-bold text-sm text-violet-900">श्लोक {b.shlokaNumber} — {b.planetaryTarget === 'All' ? 'सर्व ग्रह' : b.planetaryTarget}</span>
                        <span className="text-xs font-bold px-2 py-0.5 rounded-full border border-violet-200 bg-white text-violet-700">{b.jaapCount}× जाप</span>
                      </div>
                      <p className="text-xs text-gray-600 mt-1">{b.remedyTarget}</p>
                    </div>
                  ))}
                </div>
                {/* Applied-interpretation label. The audit's point: the
                    Navagraha-Tirthankara and graha-shloka correspondences come
                    from practitioner material, not a canonical Digambar text,
                    and must be presented as a living convention rather than
                    core doctrine. */}
                <p className="text-[11px] text-violet-900 bg-white/80 border border-violet-300 rounded-lg px-3 py-2 mt-3 leading-relaxed">
                  <strong>प्रयुक्त व्याख्या (आगम-विधान नहीं):</strong> यह ग्रह-श्लोक सम्बन्ध मानतुंगाचार्य की
                  परम्परागत चिकित्सा-सूची एवं प्रचलित साधक-सामग्री से है — किसी दिगम्बर आगम-ग्रंथ का
                  शब्दशः विधान नहीं। इसे जीवित परम्परा की प्रथा मानें, मूल सिद्धांत नहीं। स्मरण रहे कि
                  ग्रह <strong>निमित्त</strong> हैं, कारण नहीं — कोई श्लोक ग्रह को नहीं बदलता, वह आपके
                  भाव को बदलता है।
                </p>
                <p className="text-[11px] text-violet-700 mt-2">पूर्ण विधि (दिशा/समय/सोमैटिक क्रम) हेतु जाप साधना टैब देखें — वहाँ के पूर्ण प्रवेश प्राथमिक हैं।</p>
              </div>

              {/* Liturgical remedies (blueprint §B.6) */}
              <div className="bg-teal-50 p-5 rounded-xl border border-teal-200">
                <span className="block text-sm font-bold text-teal-700 uppercase mb-3">आगम-लौकिक स्तोत्र एवं माला-विधि</span>
                <div className="grid sm:grid-cols-3 gap-3">
                  {LITURGICAL_STOTRAS.map(s => (
                    <div key={s.key} className="bg-white p-3 rounded-lg border border-teal-100">
                      <h4 className="font-bold text-sm text-teal-900">{s.hindiName}</h4>
                      <p className="text-[11px] text-gray-500 mb-1">{s.attribution}</p>
                      <p className="text-xs text-gray-700">{s.application}</p>
                      <p className="text-xs text-teal-800 font-medium mt-1">{s.target}</p>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-teal-900 mt-3">
                  <strong>महा-संकट जाप:</strong> {NAMOKAR_CRISIS_PRESCRIPTION.totalJap} बार णमोकार — {NAMOKAR_CRISIS_PRESCRIPTION.occasionHindi} में
                  (प्रतिदिन ≈ {NAMOKAR_CRISIS_PRESCRIPTION.dailyJap}) — {NAMOKAR_CRISIS_PRESCRIPTION.purposeHindi}
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-rose-200 shadow-sm">
                <span className="block text-sm font-bold text-rose-600 uppercase mb-2">विशेष व्यक्तिगत उपाय ({profile.dominantKarma} कर्म शमन हेतु)</span>
                <p className="text-gray-800 font-medium text-sm leading-relaxed">{combined.karmaRemedy}</p>
                <p className="text-rose-800 text-sm mt-2">{narrative.karmaManifestation}</p>
                <div className="mt-4 grid sm:grid-cols-2 gap-4">
                  <div className="bg-rose-50 p-3 rounded-lg border border-rose-100">
                    <span className="block text-[11px] font-bold text-rose-500 uppercase mb-1">यंत्र / मंडल स्थापना</span>
                    <p className="text-rose-900 text-sm font-medium">{combined.yantraRecommendation}</p>
                  </div>
                  <div className="bg-rose-50 p-3 rounded-lg border border-rose-100">
                    <span className="block text-[11px] font-bold text-rose-500 uppercase mb-1">तपस्या / उपवास</span>
                    <p className="text-rose-900 text-sm font-medium">{combined.tapasyaRecommendation}</p>
                  </div>
                </div>
                <p className="text-rose-700 font-medium text-sm mt-4 pt-3 border-t border-rose-100">
                  <strong>सर्वोत्तम तिथियाँ:</strong> {combined.recommendedTithi}
                </p>
              </div>

              <DecisionTraceCard decision={decision} compact />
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
