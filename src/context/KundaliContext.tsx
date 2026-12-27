import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { getLang, setLang as storeLang, type Lang } from '../i18n';
import { native, takeNativeProfile } from '../lib/native';
import { UserProfile, DayContext, getTodayContext, generateUserProfile } from '../lib/engineFacade';

interface KundaliContextValue {
  profile: UserProfile | null;
  setProfile: (p: UserProfile | null) => void;
  today: DayContext;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  lang: Lang;
  setLang: (l: Lang) => void;
}

const KundaliContext = createContext<KundaliContextValue | null>(null);

export function KundaliProvider({ children }: { children: ReactNode }) {
  const [profile, setProfileState] = useState<UserProfile | null>(() => {
    try {
      const picked = takeNativeProfile();
      if (picked) {
        const p = generateUserProfile(picked);
        localStorage.setItem('jain_kundali_profile', JSON.stringify(p));
        return p;
      }
      const saved = localStorage.getItem('jain_kundali_profile');
      if (!saved) return null;
      // Recompute from the birth details. A stored reading is a snapshot: its
      // dasha never moves on, and it keeps text the app has since corrected.
      const stored = JSON.parse(saved) as UserProfile;
      return stored.formData ? generateUserProfile(stored.formData) : stored;
    } catch {
      return null;
    }
  });

  const [today] = useState<DayContext>(() => getTodayContext());
  const [activeTab, setActiveTab] = useState('overview');
  const [lang, setLangState] = useState<Lang>(getLang);
  useEffect(() => { storeLang(lang); native?.setLang(lang); }, [lang]);
  // Android's back button: to the profile first, then out of the app.
  useEffect(() => {
    (window as unknown as { jainBack?: () => boolean }).jainBack = () => {
      if (activeTab === 'overview') return false;
      setActiveTab('overview');
      return true;
    };
  }, [activeTab]);
  // The module must know before the re-render reads any text.
  const setLang = (l: Lang) => { storeLang(l); setLangState(l); };

  const setProfile = (p: UserProfile | null) => {
    if (p) {
      localStorage.setItem('jain_kundali_profile', JSON.stringify(p));
      if (p.formData) native?.saveProfile(JSON.stringify(p.formData));
    } else {
      localStorage.removeItem('jain_kundali_profile');
    }
    setActiveTab('overview');
    setProfileState(p);
  };

  return (
    <KundaliContext.Provider value={{ profile, setProfile, today, activeTab, setActiveTab, lang, setLang }}>
      {children}
    </KundaliContext.Provider>
  );
}

export function useKundali(): KundaliContextValue {
  const ctx = useContext(KundaliContext);
  if (!ctx) throw new Error('useKundali must be used inside KundaliProvider');
  return ctx;
}

export default KundaliContext;
