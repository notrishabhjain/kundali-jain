import React from 'react';
import type { UserProfile } from '../lib/engineFacade';
import { DHYANA_MANTRAS, DHYANA_STEPS, KARMA_DAHAN_YANTRA, LOTUS, NAV_DEVATA } from '../data/practice';
import { b } from '../data/bi';
import { tb } from '../i18n';
import { Bullets, Panel, Recite, Say, Steps } from './PracticeUi';

const ANGLE = { n: 0, ne: 45, e: 90, se: 135, s: 180, sw: 225, w: 270, nw: 315 } as const;

/** Vasunandi Shravakachara 467-468. North is drawn at the top. */
function Lotus() {
  return (
    <svg viewBox="0 0 320 320" className="w-full max-w-xs mx-auto" role="img" aria-label={tb(b('नौ अक्षरों का कमल', 'The lotus of nine letters'))}>
      {LOTUS.filter((p) => p.at !== 'c').map((p) => {
        const a = ANGLE[p.at as keyof typeof ANGLE];
        const r = (a * Math.PI) / 180;
        return (
          <g key={p.at}>
            <path d="M160 128 C128 96 132 48 160 18 C188 48 192 96 160 128Z" transform={`rotate(${a} 160 160)`} fill={a % 90 ? '#FFF7ED' : '#FFEDD5'} stroke="#C2410C" strokeWidth="1.5" />
            <text x={160 + 92 * Math.sin(r)} y={160 - 92 * Math.cos(r)} textAnchor="middle" dominantBaseline="central" fontSize="22" fontWeight="700" fill="#7C2D12" data-no-translate="">{tb(p.letter)}</text>
          </g>
        );
      })}
      <circle cx="160" cy="160" r="33" fill="#C2410C" />
      <text x="160" y="161" textAnchor="middle" dominantBaseline="central" fontSize="28" fontWeight="700" fill="#FFFFFF" data-no-translate="">{tb(LOTUS[0].letter)}</text>
    </svg>
  );
}

export default function YantraSadhana({ part }: { profile: UserProfile; part?: 1 | 2 }) {
  return (
    <div className="space-y-6">
      {part !== 2 && (
        <Panel title={b('नौ अक्षरों का कमल', 'The lotus of nine letters')} field="yantra"
          note={b('यह वसुनन्दि श्रावकाचार 467-468 में बताया गया पदस्थ ध्यान का कमल है।', 'This is the lotus for padastha meditation given in Vasunandi Shravakachara 467-468.')}>
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <Lotus />
            <table className="w-full text-sm text-gray-900">
              <tbody>
                {LOTUS.map((p) => (
                  <tr key={p.at} className="border-b border-gray-200 last:border-0">
                    <th scope="row" className="py-2 pr-3 text-left text-base text-orange-900" data-no-translate="">{tb(p.letter)}</th>
                    <td className="py-2 pr-3 font-bold"><Say t={p.name} /></td>
                    <td className="py-2"><Say t={p.meaning} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Steps items={DHYANA_STEPS} />
        </Panel>
      )}
      {part !== 1 && (
        <>
          <Panel title={b('ध्यान के छोटे-बड़े मंत्र', 'Mantras for meditation, long to short')} field="meditation"
            note={b('लम्बे मंत्र से आरम्भ करें। मन टिकने लगे तो छोटे मंत्र पर आएँ।', 'Begin with a long one. As the mind settles, move to a shorter one.')}>
            {DHYANA_MANTRAS.map((m) => (
              <div key={m.text}>
                <p className="text-xs font-bold text-orange-800 mb-1"><Say t={m.letters} /></p>
                <Recite>{m.text}</Recite>
              </div>
            ))}
          </Panel>
          <Panel title={b('पूजा के नौ आराध्य', 'The nine objects of worship')} field="navDevata"><Bullets items={NAV_DEVATA} columns /></Panel>
          <Panel title={b('कर्म-दहन यंत्र', 'The Karma-dahan yantra')} field="yantra"><p className="text-gray-900 leading-relaxed"><Say t={KARMA_DAHAN_YANTRA} /></p></Panel>
        </>
      )}
    </div>
  );
}
