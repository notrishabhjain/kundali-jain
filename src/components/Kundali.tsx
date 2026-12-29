import React from 'react';
import Overview from './Overview';
import LifeReadings from './LifeReadings';
import VedicComparison from './VedicComparison';
import VartamanTab from './VartamanTab';
import BirthChart from './BirthChart';
import KarmaProfile from './KarmaProfile';
import RemedyTab from './RemedyTab';
import DharmaMarg from './DharmaMarg';
import VratCalendar from './VratCalendar';
import PrintReport from './PrintReport';
import TirthaYatra from './TirthaYatra';
import MuhurtaCalculator from './MuhurtaCalculator';
import SadhanaDashboard from './SadhanaDashboard';
import { Calendar, Flower2, LayoutGrid, Sun, UserRound } from 'lucide-react';
import type { UserProfile } from '../lib/engineFacade';
import { useKundali } from '../context/KundaliContext';

type Tab = 'overview' | 'life' | 'compare' | 'vartaman' | 'kundali' | 'karma' | 'remedies' | 'dharma' | 'calendar' | 'tirtha' | 'muhurta' | 'sadhana' | 'report';

/** Five places to go; a place with more than one screen shows them as a row. */
const GROUPS: { label: string; icon: React.ElementType; tabs: [Tab, string][] }[] = [
  { label: 'परिचय', icon: UserRound, tabs: [['overview', 'परिचय']] },
  { label: 'जीवन फल', icon: LayoutGrid, tabs: [['life', 'जीवन के क्षेत्र'], ['kundali', 'कुण्डली विवरण'], ['compare', 'वैदिक से तुलना']] },
  { label: 'वर्तमान', icon: Sun, tabs: [['vartaman', 'वर्तमान']] },
  { label: 'साधना', icon: Flower2, tabs: [['remedies', 'उपाय'], ['karma', 'कर्म'], ['dharma', 'धर्म मार्ग'], ['sadhana', 'ट्रैकर']] },
  { label: 'कैलेंडर', icon: Calendar, tabs: [['calendar', 'कैलेंडर'], ['muhurta', 'मुहूर्त'], ['tirtha', 'तीर्थ यात्रा']] },
];

const VIEWS: Record<Tab, React.ComponentType<{ profile: UserProfile }>> = {
  overview: Overview, life: LifeReadings, compare: VedicComparison, vartaman: VartamanTab, kundali: BirthChart, karma: KarmaProfile, remedies: RemedyTab,
  dharma: DharmaMarg, calendar: VratCalendar, tirtha: TirthaYatra, muhurta: MuhurtaCalculator, sadhana: SadhanaDashboard, report: PrintReport,
};

export default function Kundali({ profile }: { profile: UserProfile }) {
  const { activeTab, setActiveTab } = useKundali();
  const tab: Tab = activeTab in VIEWS ? (activeTab as Tab) : 'overview';
  const group = GROUPS.find((g) => g.tabs.some(([id]) => id === tab));
  const View = VIEWS[tab];
  const go = (id: Tab) => { setActiveTab(id); window.scrollTo({ top: 0 }); };

  return (
    <div className="pb-24 md:pb-8">
      <nav aria-label="मुख्य" className="print:hidden fixed md:sticky bottom-0 md:bottom-auto md:top-2 inset-x-0 z-40 md:mb-5 bg-white border-t md:border border-gray-200 md:rounded-2xl md:shadow-sm">
        <div className="grid grid-cols-5 md:gap-1 md:p-1.5">
          {GROUPS.map((g) => {
            const on = g === group;
            return (
              <button key={g.label} onClick={() => go(g.tabs[0][0])} aria-current={on ? 'page' : undefined}
                className={`min-h-16 md:min-h-12 flex flex-col md:flex-row items-center justify-center gap-0.5 md:gap-2 text-[13px] md:text-base font-semibold md:rounded-xl ${on ? 'text-rose-800 md:bg-rose-800 md:text-white' : 'text-gray-700 md:hover:bg-gray-100'}`}>
                <g.icon className="w-5 h-5" aria-hidden />
                <span>{g.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {group && group.tabs.length > 1 && (
        <div className="print:hidden flex flex-wrap gap-2 mb-5">
          {group.tabs.map(([id, label]) => (
            <button key={id} onClick={() => go(id)} aria-current={id === tab ? 'page' : undefined}
              className={`min-h-11 px-4 rounded-full text-sm font-semibold border ${id === tab ? 'bg-gray-900 border-gray-900 text-white' : 'bg-white border-gray-300 text-gray-800'}`}>
              {label}
            </button>
          ))}
        </div>
      )}

      <div data-tab={tab}><View key={tab} profile={profile} /></div>

      {tab !== 'report' && (
        <button className="btn btn-quiet print:hidden mt-6" onClick={() => go('report')}>पूरी रिपोर्ट (PDF)</button>
      )}
    </div>
  );
}
