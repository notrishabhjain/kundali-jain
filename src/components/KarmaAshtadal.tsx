import { useState } from 'react';
import { t } from '../i18n';
import FieldInfo from './FieldInfo';

export interface KarmaPetalData {
  id: string;
  name: string;
  /** How far the petal is filled, from the three-value band and never from the
   *  engine's own ordering key: no source gives a measurable amount of karma. */
  fillPercent: number;
  emphasisHindi: string;
  inFocus: boolean;
  manifestation: string;
  nirjaraPractice: string;
}

interface Props {
  karmas: KarmaPetalData[];
  gunasthana: number;
  gunasthanaDeterminable?: boolean;
  forExport?: boolean;
}

/** Eight petals, one per karma. Solid fills, upright labels. */
export function KarmaAshtadal({ karmas, gunasthana, gunasthanaDeterminable, forExport }: Props) {
  const [picked, setPicked] = useState<string>(() => (karmas.find((k) => k.inFocus) ?? karmas[0])?.id);
  const stage = gunasthanaDeterminable ? String(gunasthana) : null;

  if (forExport) {
    return (
      <div className="grid grid-cols-2 gap-3">
        {karmas.map((k) => (
          <div key={k.id} className="border border-gray-300 rounded-xl p-3">
            <h4 className="font-bold text-gray-900">{k.name} कर्म{k.inFocus ? ' (इस काल का विषय)' : ''}<FieldInfo field="eightKarmas" className="ml-1.5" /></h4>
            <p className="text-sm">{k.manifestation}</p>
            <p className="text-sm mt-1"><strong>निर्जरा: </strong><span>{k.nirjaraPractice}</span></p>
          </div>
        ))}
      </div>
    );
  }

  const sel = karmas.find((k) => k.id === picked) ?? karmas[0];
  return (
    <div className="grid md:grid-cols-[340px_1fr] gap-6 items-start">
      <div className="relative w-full max-w-[340px] aspect-square mx-auto">
        <svg viewBox="0 0 340 340" className="absolute inset-0 w-full h-full" aria-hidden>
          {karmas.map((k, i) => (
            <path key={k.id} transform={`rotate(${i * 45} 170 170)`} d="M170 142 C118 108 128 40 170 6 C212 40 222 108 170 142 Z"
              fill={k.id === sel.id ? '#6a2115' : k.inFocus ? '#efbe75' : '#fdeccf'} stroke="#6a2115" strokeWidth="2" />
          ))}
          <circle cx="170" cy="170" r="34" fill="#fff" stroke="#6a2115" strokeWidth="2" />
          <text x="170" y="177" textAnchor="middle" fontSize="20" fontWeight="700" fill="#6a2115">{stage ?? '८'}</text>
        </svg>
        {karmas.map((k, i) => {
          const a = (i * 45 - 90) * (Math.PI / 180);
          return (
            <button key={k.id} onClick={() => setPicked(k.id)} aria-pressed={k.id === sel.id}
              className={`absolute -translate-x-1/2 -translate-y-1/2 w-[74px] min-h-11 text-[13px] leading-tight font-semibold ${k.id === sel.id ? 'text-white' : 'text-gray-900'}`}
              style={{ left: `${50 + Math.cos(a) * 32}%`, top: `${50 + Math.sin(a) * 32}%` }}>
              {/* A soft hyphen lets the long English names break inside the petal. */}
              {t(k.name).replace('avaraniya', 'a\u00advaraniya')}
            </button>
          );
        })}
      </div>
      <div className="min-w-0" aria-live="polite">
        <h3 className="text-xl font-bold text-rose-800">{sel.name} कर्म<FieldInfo field="eightKarmas" className="ml-1.5" /></h3>
        {sel.inFocus && <p className="text-sm font-semibold text-orange-800">इस काल का विषय</p>}
        <h4 className="font-bold text-gray-900 mt-3">आपके दिन में<FieldInfo field="eightKarmas" className="ml-1.5" /></h4>
        <p>{sel.manifestation}</p>
        <h4 className="font-bold text-gray-900 mt-3">निर्जरा का अभ्यास<FieldInfo field="karmaPractice" className="ml-1.5" /></h4>
        <p>{sel.nirjaraPractice}</p>
      </div>
    </div>
  );
}
