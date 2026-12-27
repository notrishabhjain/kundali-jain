/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Kundali from './components/Kundali';
import BirthDataForm from './components/BirthDataForm';
import LanguageToggle from './components/LanguageToggle';
import { generateUserProfile, InvalidEphemerisEpochError } from './lib/analysisSynthesizer';
import { native } from './lib/native';
import { useKundali } from './context/KundaliContext';

export default function App() {
  const { profile, setProfile, lang } = useKundali();
  const [epochError, setEpochError] = React.useState<string | null>(null);

  if (!profile) {
    return (
      <React.Fragment key={lang}>
        {epochError && (
          <div className="max-w-2xl mx-auto mt-4 px-4 py-3 rounded-lg border border-red-300 bg-red-50 text-red-800 text-sm font-medium" role="alert">
            {epochError}
          </div>
        )}
        <BirthDataForm
          onSubmit={(data) => {
            // Source: PARITY-REPORT-2026 — invalid birth epochs produce a blocking
            // UI warning instead of a fabricated fallback chart.
            try {
              setEpochError(null);
              setProfile(generateUserProfile(data));
            } catch (e) {
              if (e instanceof InvalidEphemerisEpochError) {
                setEpochError(e.message);
              } else {
                throw e;
              }
            }
          }}
        />
      </React.Fragment>
    );
  }

  // Keyed by language, so memoised text is rebuilt when it changes.
  return (
    <div key={lang} className="print:bg-white min-h-screen font-sans">
      <header className="print:hidden bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-rose-800">दिगम्बर जैन कुण्डली</p>
            <h1 className="text-xl font-bold text-gray-900" data-no-translate="">{profile.name}</h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <LanguageToggle />
            <button className="btn btn-quiet" onClick={() => setProfile(null)}>नई कुण्डली</button>
            {native && <button className="btn btn-quiet" onClick={() => native?.openTools()}>जाप और अन्य</button>}
          </div>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-5">
        <Kundali profile={profile} />
      </main>
    </div>
  );
}
