import { getKarmaUdaya } from '../data/karmaUdaya';
import React from 'react';
import { Scale, Info, Zap, ShieldAlert, AlertTriangle } from 'lucide-react';
import { UserProfile } from '../lib/engineFacade';
import { calculateKarmaProfile, KarmaState } from '../lib/karmaEngine';
import FieldInfo from './FieldInfo';
import { Panel, Say } from './PracticeUi';
import { b } from '../data/bi';
import { KASHAYA_DEGREES, PASSIONS } from '../data/kashayas';
import { karmaPage } from '../data/sources';

interface KarmaProfileProps {
  profile: UserProfile;
}

interface KarmaRow {
  karmaEn: string;
  name: string;
  color: string;
  barColor: string;
  /**
   * Bar width as a percentage of the track. Driven by the coarse emphasis band,
   * NOT by the engine's internal ordering key — so the bar conveys exactly what
   * the written label conveys and no more. Showing the raw key as a bar would
   * smuggle back the false precision the label was changed to remove.
   */
  barWidth: number;
  emphasisHindi: string;
  inFocus: boolean;
  status: string;
  isDominant: boolean;
  isDashaActive: boolean;
}

const BAND_WIDTH: Record<string, number> = { primary: 100, secondary: 62, background: 28 };

function buildRow(
  karmaEn: string,
  name: string,
  color: string,
  barColor: string,
  ks: KarmaState | undefined,
  profile: UserProfile
): KarmaRow {
  const intensity = ks?.intensity ?? 30;
  const inFocus = ks?.inFocus ?? false;
  const emphasisHindi = ks?.emphasisHindi ?? 'पृष्ठभूमि';
  const isDominant = karmaEn === profile.dominantKarmaEn;
  const isDashaActive = karmaEn === profile.currentDasha?.lord;

  // The status line used to read "तीव्र उदय (85%)" / "निर्जरा-मुख (35%)", which put
  // three distinct technical states on one percentage scale and attached a
  // precision no source supports. An external audit rejected exactly this.
  //
  // It now states what is true of all eight. No number, and no claim that one
  // karma alone is in udaya.
  const status = inFocus ? 'इस काल का चिन्तन-विषय।' : 'उदय में, पर इस काल का मुख्य विषय नहीं।';

  return {
    karmaEn, name, color, barColor,
    barWidth: BAND_WIDTH[ks?.emphasis ?? 'background'],
    emphasisHindi, inFocus, status, isDominant, isDashaActive,
  };
}

export default function KarmaProfile({ profile }: KarmaProfileProps) {
  // Dynamic computation: intensity reflects dasha + dominance + gunasthana
  const karmaStates = calculateKarmaProfile(
    profile.dominantKarmaEn,
    profile.currentDasha?.lord || 'Mohaniya',
  );
  const findKs = (en: string) => karmaStates.find(k => k.karmaEn === en);

  const ghatiyaKarmas: KarmaRow[] = [
    buildRow('Gyanavaraniya',    'ज्ञानावरणीय', 'bg-amber-100 border-amber-300 text-amber-900', 'bg-amber-500', findKs('Gyanavaraniya'),    profile),
    buildRow('Darshanavaraniya', 'दर्शनावरणीय', 'bg-blue-100 border-blue-300 text-blue-900',     'bg-blue-500',  findKs('Darshanavaraniya'), profile),
    buildRow('Mohaniya',         'मोहनीय',       'bg-rose-100 border-rose-400 text-rose-900',     'bg-rose-500',  findKs('Mohaniya'),         profile),
    buildRow('Antaraya',         'अंतराय',       'bg-slate-100 border-slate-300 text-slate-900',   'bg-slate-500', findKs('Antaraya'),         profile),
  ];

  const aghatiyaKarmas: KarmaRow[] = [
    buildRow('Vedaniya', 'वेदनीय', 'bg-emerald-50 border-emerald-200 text-emerald-800',  'bg-emerald-500',  findKs('Vedaniya'), profile),
    buildRow('Ayushya',  'आयुष्य',  'bg-indigo-50 border-indigo-200 text-indigo-800',    'bg-indigo-500',   findKs('Ayushya'),  profile),
    buildRow('Naam',     'नाम',    'bg-purple-50 border-purple-200 text-purple-800',     'bg-purple-500',   findKs('Naam'),     profile),
    buildRow('Gotra',    'गोत्र',   'bg-fuchsia-50 border-fuchsia-200 text-fuchsia-800', 'bg-fuchsia-500',  findKs('Gotra'),    profile),
  ];

  const allKarmas = [...ghatiyaKarmas, ...aghatiyaKarmas];
  const dominantRow = allKarmas.find(k => k.isDominant);
  const dashaRow = allKarmas.find(k => k.isDashaActive);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="bg-rose-50 p-6 rounded-xl border border-rose-200 ">
        <h2 className="text-2xl font-bold text-rose-900 mb-2 flex items-center gap-2">
          <Scale className="w-6 h-6 text-rose-600" /> अष्ट-कर्म मण्डला (आपका संचित कर्म-चक्र)<FieldInfo field="eightKarmas" className="ml-1.5" />
        </h2>
        <p className="text-rose-800 mb-3">
          जैन दर्शन के अनुसार आत्मा अनन्त शक्तिशाली है, किंतु वह ८ प्रकार के कर्मों से आच्छादित है।
          आठों कर्म सत्ता में भी हैं और प्रतिसमय उदय में भी। नक्षत्र और दशा केवल यह सुझाते हैं
          कि आप अभी किस कर्म पर ध्यान दें (<strong>प्रमुख</strong>)। शेष का क्रम गोम्मटसार कर्मकाण्ड १९२ के अनुसार है —
          बँधने वाले द्रव्य का सबसे बड़ा भाग वेदनीय का और सबसे छोटा आयु का।
        </p>
        <div className="grid sm:grid-cols-3 gap-3 mt-3">
          <div className="bg-white p-3 rounded-lg border border-rose-100">
            <span className="text-[10px] font-bold text-rose-500 uppercase block mb-1">जन्म-नक्षत्र का कर्म<FieldInfo field="dominantKarma" className="ml-1.5" /></span>
            <span className="text-base font-bold text-rose-800">{profile.dominantKarma}</span>
            <span className="block text-xs text-rose-600 mt-0.5">चिन्तन का विषय</span>
          </div>
          <div className="bg-white p-3 rounded-lg border border-rose-100">
            <span className="text-[10px] font-bold text-rose-500 uppercase block mb-1">वर्तमान दशा कर्म<FieldInfo field="mahadasha" className="ml-1.5" /></span>
            <span className="text-base font-bold text-rose-800">{profile.currentDasha?.lord_hindi || '-'}</span>
            <span className="block text-xs text-rose-600 mt-0.5">चिन्तन का विषय</span>
          </div>
          <div className="bg-white p-3 rounded-lg border border-rose-100">
            <span className="text-[10px] font-bold text-rose-500 uppercase block mb-1">उदय में कर्म<FieldInfo field="eightKarmas" className="ml-1.5" /></span>
            <span className="text-base font-bold text-rose-800">आठों</span>
            <span className="block text-xs text-rose-600 mt-0.5">प्रतिसमय, साथ-साथ</span>
          </div>
        </div>
      </div>

      <div>
        {/* Detailed Status */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-rose-100 shadow-sm overflow-hidden">
            <div className="bg-rose-50/80 border-b border-rose-100 p-4">
              <h3 className="font-bold text-rose-900 flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-rose-600" /> घाती कर्म (आत्म-घातक)<FieldInfo field="eightKarmas" className="ml-1.5" />
              </h3>
              <p className="text-xs text-rose-700 mt-1">ये कर्म आत्मा के मूल गुणों (ज्ञान, दर्शन, सुख, वीर्य) का घात करते हैं। इन्हें नष्ट करना मुख्य ध्येय है।</p>
            </div>
            <div className="p-4 grid md:grid-cols-2 gap-4">
              {ghatiyaKarmas.map((k, i) => (
                <div key={i} className={`p-3 rounded-xl border ${k.color} ${k.isDominant ? 'shadow-md ring-2 ring-rose-400 ring-offset-1' : ''}`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                    <span className="font-bold flex items-center gap-1.5 flex-wrap">
                      {k.isDominant && <Zap className="w-4 h-4 text-rose-600" />}
                      {k.name}
                      <FieldInfo field="eightKarmas" extra={[karmaPage(k.karmaEn)]} />
                      {k.isDashaActive && <span className="text-[10px] bg-amber-200 text-amber-900 px-1.5 py-0.5 rounded font-bold uppercase tracking-wide">वर्तमान दशा</span>}
                    </span>
                    <span className="text-sm font-bold flex items-center gap-2">
                      <span className="text-[10px] uppercase tracking-wider">{k.inFocus ? 'चिन्तन-विषय' : 'सत्ता + उदय'}</span>
                      <span className="bg-white px-2 py-0.5 rounded-full border border-current/20 text-sm">{k.emphasisHindi}</span>
                    </span>
                  </div>
                  <div className="w-full h-2 bg-white/60 rounded-full overflow-hidden border border-current/10 mb-2">
                    <div className={`h-full ${k.barColor} rounded-full transition-all duration-700`} style={{ width: `${k.barWidth}%` }} />
                  </div>
                  <p className="text-xs leading-relaxed opacity-90">{k.status}</p>
                  <p className="text-xs leading-relaxed mt-1"><strong>दैनिक प्रभाव:</strong> {getKarmaUdaya(k.karmaEn)?.dailyHindi}</p>
                  <p className="text-xs leading-relaxed"><strong>निर्जरा साधना:</strong> {findKs(k.karmaEn)?.insight.sadhanaName} — {findKs(k.karmaEn)?.insight.count} बार ({findKs(k.karmaEn)?.insight.timing})</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-indigo-100 shadow-sm overflow-hidden">
            <div className="bg-indigo-50/80 border-b border-indigo-100 p-4">
              <h3 className="font-bold text-indigo-900 flex items-center gap-2">
                <Info className="w-5 h-5 text-indigo-600" /> अघाती कर्म (शारीरिक / बाह्य)<FieldInfo field="eightKarmas" className="ml-1.5" />
              </h3>
              <p className="text-xs text-indigo-700 mt-1">ये कर्म केवल शरीर, आयु, सुख-सुविधाओं का निर्धारण करते हैं। ज्ञानी इनसे प्रभावित नहीं होते।</p>
            </div>
            <div className="p-4 grid md:grid-cols-2 gap-4">
              {aghatiyaKarmas.map((k, i) => (
                <div key={i} className={`p-3 rounded-xl border ${k.color} ${k.isDominant ? 'ring-2 ring-indigo-400 ring-offset-1 shadow-md' : ''}`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                    <span className="font-bold flex items-center gap-1.5 flex-wrap">
                      {k.isDominant && <Zap className="w-4 h-4 text-indigo-600" />}
                      {k.name}
                      <FieldInfo field="eightKarmas" extra={[karmaPage(k.karmaEn)]} />
                      {k.isDashaActive && <span className="text-[10px] bg-amber-200 text-amber-900 px-1.5 py-0.5 rounded font-bold uppercase tracking-wide">वर्तमान दशा</span>}
                    </span>
                    <span className="text-sm font-bold flex items-center gap-2">
                      <span className="text-[10px] uppercase tracking-wider">{k.inFocus ? 'चिन्तन-विषय' : 'सत्ता + उदय'}</span>
                      <span className="bg-white px-2 py-0.5 rounded-full border border-current/20 text-sm">{k.emphasisHindi}</span>
                    </span>
                  </div>
                  <div className="w-full h-2 bg-white/60 rounded-full overflow-hidden border border-current/10 mb-2">
                    <div className={`h-full ${k.barColor} rounded-full transition-all duration-700`} style={{ width: `${k.barWidth}%` }} />
                  </div>
                  <p className="text-xs leading-relaxed opacity-90">{k.status}</p>
                  <p className="text-xs leading-relaxed mt-1"><strong>दैनिक प्रभाव:</strong> {getKarmaUdaya(k.karmaEn)?.dailyHindi}</p>
                  <p className="text-xs leading-relaxed"><strong>निर्जरा साधना:</strong> {findKs(k.karmaEn)?.insight.sadhanaName} — {findKs(k.karmaEn)?.insight.count} बार ({findKs(k.karmaEn)?.insight.timing})</p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Pancham Kaal reminder — Digambar Jain rule */}
      <div className="bg-amber-50 border-l-4 border-amber-500 p-5 rounded-xl">
        <h4 className="font-bold text-amber-900 flex items-center gap-2 mb-2">
          <AlertTriangle className="w-5 h-5 text-amber-600" /> पंचम काल का सिद्धान्त (दिगम्बर मान्यता)<FieldInfo field="panchamKaal" className="ml-1.5" />
        </h4>
        <p className="text-amber-950 text-sm leading-relaxed">
          हम वर्तमान में पंचम काल (दुषमा) में हैं, जो ईस्वी पूर्व 525 के लगभग आरम्भ हुआ और लगभग
          21,000 वर्षों तक रहेगा। इस काल में मोक्ष असम्भव है, क्योंकि चारित्र मोहनीय कर्म का
          सर्वथा क्षय सम्भव नहीं। तथापि — सम्यग्दर्शन, पुण्य-बन्ध और
           देव-गति का बन्ध इस काल में भी सम्भव है। आपकी साधना का लक्ष्य यही तीन हैं —
          मोक्ष नहीं, अपितु सम्यक्त्व और शुभ गति का बन्ध।
        </p>
      </div>

      <Panel title={b('कषाय कितना गहरा है', 'How deep a passion runs')} field="kashaya"
        note={b('क्रोध, मान, माया और लोभ, हर एक चार गहराई का होता है। देखें कि आपकी बात मन में कितने दिन रहती है।', 'Anger, pride, deceit and greed each have four depths. See how long a matter stays in your mind.')}>
        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm text-gray-900">
            <thead>
              <tr className="text-left text-orange-900 border-b border-orange-200">
                {[b('गहराई', 'Depth'), b('संस्कार रहता है', 'Impression lasts'), b('क्या रोकता है', 'What it blocks'), b('पहचान', 'How to tell')].map((h) => (
                  <th key={h.hi} scope="col" className="py-2 pr-3"><Say t={h} /></th>
                ))}
              </tr>
            </thead>
            <tbody>
              {KASHAYA_DEGREES.map((d) => (
                <tr key={d.key} className="border-b border-gray-200 last:border-0 align-top">
                  <th scope="row" className="py-2 pr-3 text-left [overflow-wrap:anywhere] min-w-[4.5rem]"><Say t={d.name} /></th>
                  <td className="py-2 pr-3"><Say t={d.lasts} /></td>
                  <td className="py-2 pr-3"><Say t={d.destroys} /></td>
                  <td className="py-2"><Say t={d.sign} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-sm text-gray-900">
          {PASSIONS.map((p) => <li key={p.name.hi} className="rounded-lg border border-gray-200 px-3 py-2"><strong><Say t={p.name} /></strong><br /><Say t={p.opposite} /></li>)}
        </ul>
        <p className="text-sm text-gray-900"><Say t={b('हर शाम 5 मिनट देखें कि आज कौन-सा कषाय आया, और उसके नीचे लिखे गुण का एक काम करें।', 'For 5 minutes each evening see which passion arose today, and do one act of the virtue written under it.')} /></p>
      </Panel>
    </div>
  );
}
