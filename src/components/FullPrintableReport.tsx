import React, { ReactNode } from 'react';
import Overview from './Overview';
import LifeReadings from './LifeReadings';
import VartamanTab from './VartamanTab';
import BirthChart from './BirthChart';
import KarmaProfile from './KarmaProfile';
import JaapSadhana from './JaapSadhana';
import YantraSadhana from './YantraSadhana';
import ViseshPujas from './ViseshPujas';
import TantraSadhana from './TantraSadhana';
import DharmaMarg from './DharmaMarg';
import VratCalendar from './VratCalendar';
import TirthaYatra from './TirthaYatra';
import MuhurtaCalculator from './MuhurtaCalculator';
import SadhanaDashboard from './SadhanaDashboard';
import { placeIn } from '../data/cities';
import { getLang } from '../i18n';
import { UserProfile } from '../lib/engineFacade';
import { getKarmaSadhana } from '../data/sadhana';
import { ShieldCheck } from 'lucide-react';
import VedicComparison from './VedicComparison';
import FieldInfo, { PrintedSources, SourceList } from './FieldInfo';

interface Props {
  profile: UserProfile;
  forExport?: boolean;
}

/** Numbered pages; the cover and the overview carry no number. */
/** The contents page. Each listed page takes its number from here, so the two cannot differ. */
const CONTENTS = [
  { title: 'वर्तमान विश्लेषण', page: 2 },
  { title: 'अष्ट-कर्म मंडल', page: 3 },
  { title: 'जन्म-नक्षत्र विश्लेषण', page: 5 },
  { title: 'जीवन के क्षेत्र', page: 6 },
  { title: 'लग्न कुण्डली और ग्रह', page: 7 },
  { title: 'ग्रहों के छह बल और दश वर्ग', page: 8 },
  { title: 'वैदिक पद्धति से तुलना', page: 9 },
  { title: 'कर्म मण्डला', page: 10 },
  { title: 'दैनिक चर्या एवं जाप', page: 11 },
  { title: 'उन्नत जाप साधना भाग १', page: 12 },
  { title: 'उन्नत जाप साधना भाग २', page: 13 },
  { title: 'यंत्र साधना भाग १', page: 14 },
  { title: 'यंत्र साधना भाग २', page: 15 },
  { title: 'मुख्य कर्म की पूजा', page: 16 },
  { title: 'पंच कल्याणक', page: 17 },
  { title: 'नवग्रह विधान', page: 18 },
  { title: 'तंत्र साधना', page: 19 },
  { title: 'धर्ममार्ग भाग १', page: 20 },
  { title: 'धर्ममार्ग भाग २', page: 21 },
  { title: 'पाक्षिक व्रत', page: 22 },
  { title: 'तीर्थ यात्रा भाग १', page: 23 },
  { title: 'तीर्थ यात्रा भाग २', page: 24 },
  { title: 'मुहूर्त', page: 25 },
  { title: 'साधना ट्रैकर भाग १', page: 26 },
  { title: 'साधना ट्रैकर भाग २', page: 27 },
  { title: 'स्रोत सूची', page: 28 },
  { title: 'निष्कर्ष', page: 29 },
];
const pageOf = (title: string) => CONTENTS.find((c) => c.title === title)!.page;
const TOTAL = 29;

const ReportPage = ({ children, pageNumber, totalPages }: { children: ReactNode, pageNumber?: number, totalPages?: number }) => (
  <div className="pdf-page bg-white relative flex flex-col mx-auto" style={{
    width: '1024px',
    minHeight: '1448px',
    padding: '3rem',
    pageBreakAfter: 'always',
    breakAfter: 'page',
    boxSizing: 'border-box',
  }}>
    <div className="border-4 border-amber-600/20 rounded-2xl p-8 relative flex flex-col shadow-sm" style={{ minHeight: '1330px' }}>
      {/* Decorative corners */}
      <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-amber-600 rounded-tl-xl" />
      <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-amber-600 rounded-tr-xl" />
      <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-amber-600 rounded-bl-xl" />
      <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-amber-600 rounded-br-xl" />
      
      {/* Header pattern or logo could go here */}
      <div className="w-full flex flex-col container-content relative z-10">
        {children}
      </div>

      {/* Footer */}
      {pageNumber && (
        <div className="mt-auto pt-6 -mb-4 w-full flex justify-between text-amber-900 font-semibold text-sm">
          <span>दिगम्बर जैन कुण्डली रिपोर्ट</span>
          <span>पृष्ठ {pageNumber} {totalPages && `/ ${totalPages}`}</span>
        </div>
      )}
    </div>
  </div>
);

const FullPrintableReport = ({ profile, forExport }: Props) => {
  return (
    <PrintedSources.Provider value={true}>
    <div className={`${forExport ? 'flex' : 'hidden print:flex'} flex-col bg-white text-black font-sans text-left w-full mx-auto justify-center items-center`} style={{ printColorAdjust: 'exact', WebkitPrintColorAdjust: 'exact', background: '#f1f5f9' }}>
      
      {/* Cover Page */}
      <ReportPage>
        <div className="flex-1 flex flex-col items-center justify-center text-center space-y-10">
          <div className="w-32 h-32 border-8 border-amber-100 rounded-full flex items-center justify-center bg-amber-50 mb-4 shadow-inner">
             {/* Simple Om/Swastik placeholder */}
             <span className="text-6xl text-amber-600 font-serif">ॐ</span>
          </div>
          <h1 data-part-of="cover" className="text-7xl font-serif font-bold text-amber-900 mb-8 border-b-4 border-amber-200 pb-8 inline-block px-12">दिगम्बर जैन कुण्डली</h1>
          <p className="text-4xl text-amber-800 tracking-wide font-medium">आध्यात्मिक कर्म-विश्लेषण एवं साधना मार्ग</p>
          
          <div className="mt-24 w-full max-w-2xl bg-gradient-to-b from-amber-50 to-white px-12 py-10 rounded-2xl border border-amber-200 text-left shadow-lg">
             <h2 className="text-3xl font-bold text-amber-900 mb-8 border-b-2 border-amber-200 pb-4 flex items-center gap-4">
               <span className="bg-amber-100 p-2 rounded-lg text-amber-700">❖</span> जन्म विवरण<FieldInfo field="birthDetails" className="ml-1.5" />
             </h2>
             <div className="space-y-6 text-2xl text-amber-950 font-medium">
               <div className="flex justify-between border-b border-amber-100 pb-3"><span className="text-amber-700">नाम:</span> <span>{profile.name}</span></div>
               <div className="flex justify-between border-b border-amber-100 pb-3"><span className="text-amber-700">जन्म-स्थान:</span> <span>{placeIn(profile.formData?.place ?? '-', getLang())}</span></div>
               <div className="flex justify-between border-b border-amber-100 pb-3"><span className="text-amber-700">जन्म-नक्षत्र:<FieldInfo field="birthNakshatra" className="ml-1" /></span> <span>{profile.birthNakshatraHindi || profile.birthNakshatra}</span></div>
               <div className="flex justify-between border-b border-amber-100 pb-3"><span className="text-amber-700">नक्षत्र स्वभाव (मुहूर्त):<FieldInfo field="nakshatraNature" className="ml-1" /></span> <span>{profile.nakshatraNatureHindi || '-'}</span></div>
               {/* Birth sanctity is printed as its own row, never folded into the
                   muhurta grade above — the two are independent claims. */}
               {profile.nakshatraBirthSanctity === 'param_shubha_by_birth' && (
                 <div className="flex justify-between border-b border-amber-100 pb-3"><span className="text-amber-700">जन्म-सान्निध्य:<FieldInfo field="nakshatraBirthSanctity" className="ml-1" /></span> <span className="font-bold text-amber-800">परम शुभ — तीर्थंकर जन्म-नक्षत्र</span></div>
               )}
               <div className="flex justify-between border-b border-amber-100 pb-3"><span className="text-amber-700">महादशा:<FieldInfo field="mahadasha" className="ml-1" /></span> <span>{profile.currentDasha?.lord_hindi || profile.currentDashaLegacy}</span></div>
               <div className="flex justify-between border-b border-amber-100 pb-3"><span className="text-amber-700">अंतर्दशा:<FieldInfo field="antardasha" className="ml-1" /></span> <span>{profile.currentDasha?.antardashaInfo?.lord_hindi || '-'}</span></div>
               <div className="flex justify-between border-b border-amber-100 pb-3"><span className="text-amber-700">प्रत्यंतर्दशा:<FieldInfo field="pratyantardasha" className="ml-1" /></span> <span>{profile.currentDasha?.pratyantardasha?.lord_hindi || '-'}</span></div>
               <div className="flex justify-between border-b border-amber-100 pb-3"><span className="text-amber-700">प्रमुख कर्म:<FieldInfo field="dominantKarma" className="ml-1" /></span> <span className="font-bold text-red-700">{profile.dominantKarma}</span></div>
               <div className="flex justify-between pb-2"><span className="text-amber-700">आराध्य:<FieldInfo field="tirthankarAffinity" className="ml-1" /></span> <span>श्री {profile.tirthankarAffinity}</span></div>
             </div>
          </div>
          
          <p className="text-amber-700/60 mt-auto pt-20 text-lg font-serif">ग्रह निमित्त हैं, कर्म आपके अपने हैं। बदलाव आपके पुरुषार्थ से आता है।</p>
        </div>
      </ReportPage>

      {/* Index Page */}
      <ReportPage pageNumber={1} totalPages={TOTAL}>
        <div className="py-12 px-8 flex-1 flex flex-col">
          <div className="text-center mb-12">
            <h2 data-part-of="cover" className="text-5xl font-bold text-amber-900 inline-block border-b-4 border-amber-300 pb-4 px-12 relative">
               <span className="absolute -left-8 top-1/2 -translate-y-1/2 text-2xl text-amber-600">❖</span>
               अनुक्रमणिका
               <span className="absolute -right-8 top-1/2 -translate-y-1/2 text-2xl text-amber-600">❖</span>
            </h2>
          </div>
          <div className="w-full max-w-3xl mx-auto space-y-4">
            {CONTENTS.map((item, idx) => (
              <div key={item.title} className="flex items-center gap-4 group">
                <span className="text-xl font-bold text-amber-700 min-w-8">{idx + 1}.</span>
                <span className="text-xl font-bold text-amber-900">{item.title}</span>
                <div className="flex-1 border-b-2 border-dotted border-amber-200 mt-2 mx-2"></div>
                <span className="text-xl font-bold text-amber-600">{item.page}</span>
              </div>
            ))}
          </div>
        </div>
      </ReportPage>

      <ReportPage>
        <div className="w-full"><Overview profile={profile} forExport /></div>
      </ReportPage>

      <ReportPage pageNumber={pageOf('वर्तमान विश्लेषण')} totalPages={TOTAL}>
        <div className="w-full"><VartamanTab profile={profile} part={1} forExport={true} /></div>
      </ReportPage>

      <ReportPage pageNumber={pageOf('अष्ट-कर्म मंडल')} totalPages={TOTAL}>
        <div className="w-full"><VartamanTab profile={profile} part={2} forExport={true} /></div>
      </ReportPage>

      <ReportPage pageNumber={4} totalPages={TOTAL}>
        <div className="w-full"><VartamanTab profile={profile} part={3} forExport={true} /></div>
      </ReportPage>

      <ReportPage pageNumber={pageOf('जन्म-नक्षत्र विश्लेषण')} totalPages={TOTAL}>
        <div className="w-full"><BirthChart profile={profile} part={1} /></div>
      </ReportPage>

      <ReportPage pageNumber={pageOf('जीवन के क्षेत्र')} totalPages={TOTAL}>
        <div className="w-full"><LifeReadings profile={profile} forExport /></div>
      </ReportPage>

      {/* Grahas, lagna and bhavas get a page of their own — the table and the
          twelve-bhava grid do not fit legibly alongside the nakshatra analysis. */}
      <ReportPage pageNumber={pageOf('लग्न कुण्डली और ग्रह')} totalPages={TOTAL}>
        <div className="w-full"><BirthChart profile={profile} part={3} /></div>
      </ReportPage>

      <ReportPage pageNumber={pageOf('ग्रहों के छह बल और दश वर्ग')} totalPages={TOTAL}>
        <div className="w-full"><BirthChart profile={profile} part={4} /></div>
      </ReportPage>

      <ReportPage pageNumber={pageOf('वैदिक पद्धति से तुलना')} totalPages={TOTAL}>
        <div className="w-full"><VedicComparison profile={profile} forExport /></div>
      </ReportPage>

      <ReportPage pageNumber={pageOf('कर्म मण्डला')} totalPages={TOTAL}>
        <div className="w-full"><KarmaProfile profile={profile} /></div>
      </ReportPage>
      
      <ReportPage pageNumber={pageOf('दैनिक चर्या एवं जाप')} totalPages={TOTAL}>
        {(() => {
          const sadhana = getKarmaSadhana(profile.dominantKarmaEn);
          return (
            <div className="w-full">
              <div className="mb-10 text-center">
                <h2 className="text-4xl font-bold text-orange-900 border-b-2 border-orange-200 pb-4 inline-block px-8">उपाय एवं साधना<FieldInfo field="dailyRoutine" className="ml-1.5" /></h2>
                <p className="text-xl text-orange-800 mt-4">आपके {profile.dominantKarma} कर्म के शमन हेतु अनुशंसित महा-साधनाएँ (विस्तृत)</p>
              </div>

              <div className="space-y-8">
                <div className="bg-orange-50 p-8 rounded-2xl border border-orange-200 shadow-sm">
                  <h3 className="text-2xl font-bold text-orange-900 mb-6 flex items-center gap-3"><ShieldCheck className="w-8 h-8 text-orange-600" /> दैनिक जैन जीवन-चर्या<FieldInfo field="dailyRoutine" className="ml-1.5" /></h3>
                  <ul className="space-y-5 text-xl text-orange-950 ml-4">
                    <li className="flex gap-4"><span className="text-orange-500 font-bold">▶</span> <div><strong>प्रातः-नियम:</strong> {sadhana.pratahNiyam}</div></li>
                    <li className="flex gap-4"><span className="text-orange-500 font-bold">▶</span> <div><strong>देव-दर्शन:</strong> प्रतिदिन देव-दर्शन (यह नियम आपके {profile.dominantKarma} कर्म की तीव्रता घटाएगा)।</div></li>
                    <li className="flex gap-4"><span className="text-orange-500 font-bold">▶</span> <div><strong>सायं-नियम:</strong> {sadhana.saayamNiyam}</div></li>
                    <li className="flex gap-4"><span className="text-orange-500 font-bold">▶</span> <div><strong>सामान्य उपाय:</strong> {sadhana.samanyaUpaya}</div></li>
                    <li className="flex gap-4"><span className="text-orange-500 font-bold">▶</span> <div><strong>विशेष उपाय:</strong> {sadhana.visheshUpaya}</div></li>
                  </ul>
                </div>

                <div className="bg-amber-50 p-6 rounded-xl border border-amber-200">
                  <h3 className="text-xl font-bold text-amber-900 mb-3">आपके दिन में<FieldInfo field="eightKarmas" className="ml-1.5" /></h3>
                  <p className="text-lg text-amber-800">{sadhana.dailyManifestation}</p>
                </div>

              </div>
            </div>
          );
        })()}
      </ReportPage>

      <ReportPage pageNumber={pageOf('उन्नत जाप साधना भाग १')} totalPages={TOTAL}>
        <div className="w-full space-y-8 pt-2">
            <div><JaapSadhana profile={profile} part={1} /></div>
        </div>
      </ReportPage>

      <ReportPage pageNumber={pageOf('उन्नत जाप साधना भाग २')} totalPages={TOTAL}>
        <div className="w-full space-y-8 pt-2">
            <div><JaapSadhana profile={profile} part={2} /></div>
        </div>
      </ReportPage>

      <ReportPage pageNumber={pageOf('यंत्र साधना भाग १')} totalPages={TOTAL}>
        <div className="w-full space-y-8 pt-2">
          <h3 className="text-3xl font-bold text-orange-900 border-b-2 border-orange-200 pb-2 mb-4">उन्नत साधना एवं यंत्र स्थापना<FieldInfo field="yantra" className="ml-1.5" /></h3>
          <div><YantraSadhana profile={profile} part={1} /></div>
        </div>
      </ReportPage>

      <ReportPage pageNumber={pageOf('यंत्र साधना भाग २')} totalPages={TOTAL}>
        <div className="w-full space-y-8 pt-2">
          <div><YantraSadhana profile={profile} part={2} /></div>
        </div>
      </ReportPage>

      <ReportPage pageNumber={pageOf('मुख्य कर्म की पूजा')} totalPages={TOTAL}>
        <div className="w-full space-y-8 pt-2">
          <div><ViseshPujas profile={profile} part={1} /></div>
        </div>
      </ReportPage>

      <ReportPage pageNumber={pageOf('पंच कल्याणक')} totalPages={TOTAL}>
        <div className="w-full space-y-8 pt-2">
          <div><ViseshPujas profile={profile} part={2} /></div>
        </div>
      </ReportPage>

      <ReportPage pageNumber={pageOf('नवग्रह विधान')} totalPages={TOTAL}>
        <div className="w-full"><ViseshPujas profile={profile} part={3} /></div>
      </ReportPage>

      <ReportPage pageNumber={pageOf('तंत्र साधना')} totalPages={TOTAL}>
        <div className="w-full space-y-8 pt-2">
          <h3 className="text-3xl font-bold text-orange-900 border-b-2 border-orange-200 pb-2 mb-4">तंत्र साधना<FieldInfo field="anushthaan" className="ml-1.5" /></h3>
          <div><TantraSadhana profile={profile} /></div>
        </div>
      </ReportPage>
      
      <ReportPage pageNumber={pageOf('धर्ममार्ग भाग १')} totalPages={TOTAL}>
        <div className="w-full"><DharmaMarg profile={profile} forExport={true} part={1} /></div>
      </ReportPage>

      <ReportPage pageNumber={pageOf('धर्ममार्ग भाग २')} totalPages={TOTAL}>
        <div className="w-full"><DharmaMarg profile={profile} forExport={true} part={2} /></div>
      </ReportPage>

      <ReportPage pageNumber={pageOf('पाक्षिक व्रत')} totalPages={TOTAL}>
        <div className="w-full"><VratCalendar profile={profile} /></div>
      </ReportPage>

      <ReportPage pageNumber={pageOf('तीर्थ यात्रा भाग १')} totalPages={TOTAL}>
        <div className="w-full"><TirthaYatra profile={profile} forExport={true} part={1} /></div>
      </ReportPage>

      <ReportPage pageNumber={pageOf('तीर्थ यात्रा भाग २')} totalPages={TOTAL}>
        <div className="w-full"><TirthaYatra profile={profile} forExport={true} part={2} /></div>
      </ReportPage>

      <ReportPage pageNumber={pageOf('मुहूर्त')} totalPages={TOTAL}>
        <div className="w-full"><MuhurtaCalculator profile={profile} printable /></div>
      </ReportPage>

      <ReportPage pageNumber={pageOf('साधना ट्रैकर भाग १')} totalPages={TOTAL}>
        <div className="w-full"><SadhanaDashboard profile={profile} forExport={true} part={1} /></div>
      </ReportPage>

      <ReportPage pageNumber={pageOf('साधना ट्रैकर भाग २')} totalPages={TOTAL}>
        <div className="w-full"><SadhanaDashboard profile={profile} forExport={true} part={2} /></div>
      </ReportPage>

      <ReportPage pageNumber={pageOf('स्रोत सूची')} totalPages={TOTAL}>
        <div className="w-full">
          <h2 className="text-2xl font-bold text-gray-900" data-part-of="sources">स्रोत</h2>
          <p className="mt-2 mb-6">रिपोर्ट में शीर्षक के पास लिखी संख्या, जैसे [5], इस सूची का क्रम है। नीली पंक्ति दबाने पर वह पृष्ठ खुलता है।</p>
          <SourceList />
        </div>
      </ReportPage>

      <ReportPage pageNumber={pageOf('निष्कर्ष')} totalPages={TOTAL}>
        <div className="flex-1 w-full flex flex-col items-center justify-center text-center space-y-8 px-12">
          <h2 className="text-5xl font-bold text-amber-900" data-part-of="cover">निष्कर्ष</h2>
          <p className="text-2xl text-amber-800 leading-relaxed">
            यह कुण्डली आपके जीवन के कार्मिक विश्लेषण और आत्म-उद्धार के मार्ग को दर्शाती है। निरंतर अभ्यास और साधना से {profile.dominantKarma} कर्म मन्द हो, यही भावना रखें। धर्म मार्ग पर दृढ़ संकल्पित रहें।
          </p>
          <div className="mt-12 text-amber-500">
            <span className="text-6xl font-serif">ॐ</span>
          </div>
        </div>
      </ReportPage>
      
    </div>
    </PrintedSources.Provider>
  );
};

export default FullPrintableReport;
