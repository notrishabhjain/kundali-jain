import React, { useState, useEffect } from 'react';
import { CheckCircle2, Circle, Trophy, Target, Flame, BookOpen, Shield } from 'lucide-react';
import { UserProfile } from '../lib/engineFacade';
import { getKarmaSadhana } from '../data/sadhana';
import FieldInfo from './FieldInfo';

interface SadhanaDashboardProps {
  profile: UserProfile;
  forExport?: boolean;
  part?: 1 | 2;
}

type Category = 'mantra' | 'vrat' | 'svadhyay' | 'tapasya' | 'sevaa';
type Month = 1 | 2 | 3;

interface SadhanaTask {
  id: string;
  month: Month;
  category: Category;
  title: string;
  description: string;
  karmaEffect: string;
}

const CATEGORY_META: Record<Category, { label: string; color: string; bg: string; border: string; icon: React.ElementType }> = {
  mantra:   { label: 'मंत्र जाप',    color: 'text-amber-700',   bg: 'bg-amber-50',   border: 'border-amber-200',   icon: Flame },
  vrat:     { label: 'व्रत',          color: 'text-rose-700',    bg: 'bg-rose-50',    border: 'border-rose-200',    icon: Target },
  svadhyay: { label: 'स्वाध्याय',    color: 'text-indigo-700',  bg: 'bg-indigo-50',  border: 'border-indigo-200',  icon: BookOpen },
  tapasya:  { label: 'तपस्या',       color: 'text-orange-700',  bg: 'bg-orange-50',  border: 'border-orange-200',  icon: Flame },
  sevaa:    { label: 'सेवा',          color: 'text-emerald-700', bg: 'bg-emerald-50', border: 'border-emerald-200', icon: Shield },
};

const MONTH_LABELS: Record<Month, string> = {
  1: 'माह १: नियम',
  2: 'माह २: मंत्र और व्रत',
  3: 'माह ३: तप और पूजा',
};

export default function SadhanaDashboard({ profile, forExport, part }: SadhanaDashboardProps) {
  const sadhana = getKarmaSadhana(profile.dominantKarmaEn);
  const storageKey = `sadhana90_${profile.name}_${profile.dominantKarmaEn}`;

  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [activeMonth, setActiveMonth] = useState<Month>(1);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) setChecked(JSON.parse(saved));
    } catch { /* ignore */ }
  }, [storageKey]);

  const toggle = (id: string) => {
    setChecked(prev => {
      const next = { ...prev, [id]: !prev[id] };
      try { localStorage.setItem(storageKey, JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  };

  // The vows are from sadhana.ts. Spreading them over three months is this app's own.
  const m = sadhana.primaryMantra;
  const tasks: SadhanaTask[] = [
    { id: 'm1_pratah',   month: 1, category: 'svadhyay', title: 'सुबह का नियम', description: sadhana.pratahNiyam, karmaEffect: sadhana.sutra.meaning },
    { id: 'm1_jaap',     month: 1, category: 'mantra',   title: 'णमोकार 108 बार', description: 'रोज़ एक ही समय पर, अर्थ सोचते हुए।', karmaEffect: 'पाँच परमेष्ठी की भक्ति से भाव शुद्ध होते हैं।' },
    { id: 'm1_sayam',    month: 1, category: 'svadhyay', title: 'शाम का नियम', description: sadhana.saayamNiyam, karmaEffect: 'दिन के दोष देखने से वे दोहराए नहीं जाते।' },
    { id: 'm1_svadhyay', month: 1, category: 'svadhyay', title: 'रोज़ 15 मिनट स्वाध्याय', description: 'तत्त्वार्थसूत्र या रत्नकरण्ड श्रावकाचार पढ़ें।', karmaEffect: 'स्वाध्याय भीतरी तप है (तत्त्वार्थसूत्र 9/20)।' },
    { id: 'm2_mantra',   month: 2, category: 'mantra',   title: 'कर्म का मंत्र 108 बार', description: `${m.text} (${m.timing})`, karmaEffect: m.meaning },
    { id: 'm2_parva',    month: 2, category: 'vrat',     title: 'अष्टमी और चतुर्दशी व्रत', description: 'शक्ति अनुसार उपवास या एकासन। रोग, गर्भ या दवा की स्थिति में पहले चिकित्सक से पूछें।', karmaEffect: 'अनशन बाहरी तप है (तत्त्वार्थसूत्र 9/19)।' },
    { id: 'm2_dhyan',    month: 2, category: 'svadhyay', title: 'कमल का ध्यान 10 मिनट', description: 'नौ अक्षरों के कमल पर मन टिकाएँ।', karmaEffect: 'ध्यान भीतरी तप है (तत्त्वार्थसूत्र 9/20)।' },
    { id: 'm2_seva',     month: 2, category: 'sevaa',    title: 'सप्ताह में एक बार सेवा', description: 'किसी साधु, वृद्ध या रोगी की सेवा करें।', karmaEffect: 'वैयावृत्त्य भीतरी तप है (तत्त्वार्थसूत्र 9/20)।' },
    { id: 'm3_vrat',     month: 3, category: 'tapasya',  title: sadhana.tapasya.name, description: `${sadhana.tapasya.tithi}। ${sadhana.tapasya.description}`, karmaEffect: 'तप से संवर भी होता है और निर्जरा भी (तत्त्वार्थसूत्र 9/3)।' },
    { id: 'm3_puja',     month: 3, category: 'mantra',   title: sadhana.puja.name, description: sadhana.puja.vidhi, karmaEffect: sadhana.puja.benefit },
    { id: 'm3_vishesh',  month: 3, category: 'tapasya',  title: 'सबसे कठिन कारण छोड़ें', description: sadhana.samanyaUpaya, karmaEffect: sadhana.sutra.meaning },
    { id: 'm3_prati',    month: 3, category: 'sevaa',    title: 'रोज़ प्रतिक्रमण', description: 'शाम को दिन के दोषों की क्षमा माँगें।', karmaEffect: 'प्रायश्चित्त भीतरी तप है (तत्त्वार्थसूत्र 9/20)।' },
  ];

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => checked[t.id]).length;
  const progressPercent = Math.round((completedTasks / totalTasks) * 100);
  const monthGoals: Record<Month, string> = {
    1: 'नियम की आदत बनाना',
    2: 'मंत्र, पर्व-व्रत और ध्यान जोड़ना',
    3: 'अपने मुख्य कर्म का व्रत और पूजा करना',
  };

  const activeTasks = tasks.filter(t => t.month === activeMonth);

  if (forExport) {
    const monthsToShow: Month[] = !part ? [1, 2, 3] : part === 1 ? [1, 2] : [3];
    return (
      <div className="space-y-6">
        {(!part || part === 1) && (
          <div className="bg-gradient-to-r from-indigo-50 to-violet-50 p-5 rounded-xl border border-indigo-200">
            <h2 className="text-xl font-bold text-indigo-900 mb-1">९०-दिवसीय साधना ट्रैकर — {profile.name} जी<FieldInfo field="tracker" className="ml-1.5" /></h2>
            <p className="text-indigo-700 text-sm">{profile.dominantKarma} कर्म-निर्जरा अभियान • सम्पूर्ण कार्य-सूची</p>
          </div>
        )}
        {part === 2 && (
          <div className="bg-indigo-50 px-5 py-3 rounded-xl border border-indigo-100">
            <h2 className="font-bold text-indigo-900">साधना ट्रैकर — माह ३ (जारी)<FieldInfo field="tracker" className="ml-1.5" /></h2>
          </div>
        )}
        {monthsToShow.map(m => {
          const mTasks = tasks.filter(t => t.month === m);
          return (
            <div key={m} className="border border-indigo-200 rounded-xl overflow-hidden">
              <div className="bg-indigo-50 px-5 py-3 border-b border-indigo-100">
                <h3 className="font-bold text-indigo-900">{MONTH_LABELS[m]}<FieldInfo field="tracker" className="ml-1.5" /></h3>
                <p className="text-xs text-indigo-600 mt-0.5">लक्ष्य: {monthGoals[m]}</p>
              </div>
              <div className="divide-y divide-gray-100">
                {mTasks.map(task => {
                  const cat = CATEGORY_META[task.category];
                  const CatIcon = cat.icon;
                  return (
                    <div key={task.id} className="flex items-start gap-3 px-5 py-3">
                      <div className="mt-0.5 shrink-0 text-gray-300"><Circle className="w-5 h-5" /></div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-0.5">
                          <h4 className="font-bold text-gray-900 text-sm">{task.title}<FieldInfo field="tracker" className="ml-1.5" /></h4>
                          <span className={`text-xs font-bold px-2 py-0.5 rounded border flex items-center gap-1 ${cat.bg} ${cat.border} ${cat.color}`}>
                            <CatIcon className="w-3 h-3" />{cat.label}
                          </span>
                        </div>
                        <p className="text-xs text-gray-600 leading-relaxed">{task.description}</p>
                        <p className="text-xs mt-1 text-orange-700 font-medium">कारण: {task.karmaEffect}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
        {(!part || part === 2) && (
          <div className="bg-orange-50 p-4 rounded-xl border border-orange-200">
            <p className="text-orange-800 text-sm leading-relaxed text-center italic">
              छोटा नियम भी रोज़ निभे तो आदत बदलती है।
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">

      {/* Header + overall progress */}
      <div className="bg-gradient-to-r from-indigo-50 to-violet-50 p-6 rounded-xl border border-indigo-200">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h2 className="text-2xl font-bold text-indigo-900 mb-1">९०-दिवसीय साधना ट्रैकर<FieldInfo field="tracker" className="ml-1.5" /></h2>
            <p className="text-indigo-700">{profile.name} जी का व्यक्तिगत {profile.dominantKarma} कर्म-निर्जरा अभियान</p>
          </div>
          <div className="text-right shrink-0">
            <div className="text-4xl font-bold text-indigo-800">{progressPercent}%</div>
            <div className="text-sm text-indigo-600">{completedTasks}/{totalTasks} पूर्ण</div>
          </div>
        </div>
        <div className="mt-4 h-3 bg-indigo-100 rounded-full overflow-hidden border border-indigo-200">
          <div className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full transition-all duration-500" style={{ width: `${progressPercent}%` }} />
        </div>
        {completedTasks === totalTasks && (
          <div className="mt-3 flex items-center gap-2 text-amber-700 font-bold">
            <Trophy className="w-5 h-5 text-amber-500" /> आपका ९०-दिन का साधना संकल्प पूर्ण हुआ। अनुमोदना!
          </div>
        )}
      </div>

      {/* Month selector */}
      <div className="grid grid-cols-3 gap-3">
        {([1, 2, 3] as Month[]).map(m => {
          const mTasks = tasks.filter(t => t.month === m);
          const mDone = mTasks.filter(t => checked[t.id]).length;
          return (
            <button
              key={m}
              onClick={() => setActiveMonth(m)}
              className={`p-4 rounded-xl border-2 text-left transition-all ${activeMonth === m ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 bg-white hover:border-indigo-300'}`}
            >
              <div className="text-xs font-bold uppercase text-gray-500 mb-1 tracking-wide">माह {m}</div>
              <div className="font-bold text-gray-900 text-sm">{MONTH_LABELS[m].split(':')[1]?.trim()}</div>
              <div className={`text-xs mt-2 font-bold ${mDone === mTasks.length ? 'text-emerald-600' : 'text-gray-400'}`}>
                {mDone}/{mTasks.length} ✓
              </div>
            </button>
          );
        })}
      </div>

      {/* Active month goal */}
      <div className="bg-amber-50 px-5 py-3 rounded-xl border border-amber-200 flex items-center gap-3">
        <Target className="w-5 h-5 text-amber-600 shrink-0" />
        <p className="text-sm text-amber-900"><strong>लक्ष्य:</strong> {monthGoals[activeMonth]}</p>
      </div>

      {/* Task list */}
      <div className="space-y-3">
        {activeTasks.map(task => {
          const isDone = !!checked[task.id];
          const cat = CATEGORY_META[task.category];
          const CatIcon = cat.icon;
          return (
            <div
              key={task.id}
              onClick={() => toggle(task.id)}
              className={`cursor-pointer rounded-xl border-2 p-4 flex items-start gap-4 transition-all select-none ${
                isDone ? 'border-emerald-300 bg-emerald-50/50' : 'border-gray-200 bg-white hover:border-indigo-300 hover:shadow-sm'
              }`}
            >
              <div className={`mt-0.5 shrink-0 ${isDone ? 'text-emerald-500' : 'text-gray-300'}`}>
                {isDone ? <CheckCircle2 className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <h4 className={`font-bold ${isDone ? 'line-through text-gray-400' : 'text-gray-900'}`}>{task.title}<FieldInfo field="tracker" className="ml-1.5" /></h4>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded border flex items-center gap-1 ${cat.bg} ${cat.border} ${cat.color}`}>
                    <CatIcon className="w-3 h-3" />{cat.label}
                  </span>
                </div>
                <p className={`text-sm leading-relaxed ${isDone ? 'text-gray-400' : 'text-gray-600'}`}>{task.description}</p>
                {!isDone && (
                  <p className="text-xs mt-1.5 text-orange-700 font-medium">कारण: {task.karmaEffect}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Category summary */}
      <div className="grid sm:grid-cols-3 gap-4">
        {(['mantra', 'vrat', 'tapasya'] as Category[]).map(cat => {
          const catTasks = tasks.filter(t => t.category === cat);
          const catDone = catTasks.filter(t => checked[t.id]).length;
          const meta = CATEGORY_META[cat];
          const CatIcon = meta.icon;
          const pct = catTasks.length ? (catDone / catTasks.length) * 100 : 0;
          return (
            <div key={cat} className={`p-4 rounded-xl border ${meta.bg} ${meta.border}`}>
              <div className="flex items-center gap-2 mb-2">
                <CatIcon className={`w-4 h-4 ${meta.color}`} />
                <span className={`font-bold text-sm ${meta.color}`}>{meta.label}</span>
              </div>
              <div className="text-2xl font-bold text-gray-900">{catDone}/{catTasks.length}</div>
              <div className="h-1.5 bg-gray-200 rounded-full mt-2 overflow-hidden">
                <div className={`h-full rounded-full transition-all ${cat === 'mantra' ? 'bg-amber-500' : cat === 'vrat' ? 'bg-rose-500' : 'bg-orange-500'}`} style={{ width: `${pct}%` }} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Inspiration */}
      <div className="bg-orange-50 p-5 rounded-xl border border-orange-200">
        <p className="text-orange-800 text-sm leading-relaxed text-center italic">
          छोटा नियम भी रोज़ निभे तो आदत बदलती है।
        </p>
      </div>

    </div>
  );
}
