import React from 'react';
import type { Bi } from '../data/bi';
import { tb } from '../i18n';
import FieldInfo from './FieldInfo';

/** Text that is already in the chosen language. */
export const Say = ({ t, className }: { t: Bi; className?: string }) => <span data-no-translate="" className={className}>{tb(t)}</span>;

/** The field whose icon stands on the panel around this. */
const PartOf = React.createContext('');

/** A heading inside a panel, covered by the panel's own source icon. */
export const Sub = ({ t }: { t: Bi }) => <h4 className="font-bold text-gray-900" data-part-of={React.useContext(PartOf)}><Say t={t} /></h4>;

export function Panel({ title, field, note, children }: { title: Bi; field: string; note?: Bi; children: React.ReactNode }) {
  return (
    <PartOf.Provider value={field}>
    <section className="bg-white rounded-xl border border-orange-200 p-5 shadow-sm">
      <h3 className="text-lg font-bold text-orange-900"><Say t={title} /><FieldInfo field={field} className="ml-1.5" /></h3>
      {note && <p className="text-sm text-gray-700 mt-1"><Say t={note} /></p>}
      <div className="mt-4 space-y-4">{children}</div>
    </section>
    </PartOf.Provider>
  );
}

/** Sacred text: never translated, romanised by the dictionary in English. */
export const Recite = ({ children }: { children: string }) => (
  <p lang="sa" className="bg-orange-50 border border-orange-200 rounded-lg px-4 py-3 text-lg leading-9 text-center text-gray-900 font-medium">{children}</p>
);

export function Facts({ rows }: { rows: [Bi, React.ReactNode][] }) {
  const part = React.useContext(PartOf);
  return (
    <dl className="grid sm:grid-cols-2 gap-3">
      {rows.map(([k, v]) => (
        <div key={k.hi} className="rounded-lg border border-gray-200 px-4 py-3">
          <dt className="text-xs font-bold text-orange-800" data-part-of={part}><Say t={k} /></dt>
          <dd className="text-sm text-gray-900 mt-1 leading-relaxed">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Steps({ items }: { items: Bi[] }) {
  return (
    <ol className="space-y-2">
      {items.map((s, i) => (
        <li key={s.hi} className="flex gap-3 text-gray-900 leading-relaxed">
          <span className="shrink-0 w-6 h-6 rounded-full bg-orange-100 text-orange-900 text-sm font-bold flex items-center justify-center">{i + 1}</span>
          <Say t={s} />
        </li>
      ))}
    </ol>
  );
}

export function Bullets({ items, columns }: { items: Bi[]; columns?: boolean }) {
  return (
    <ul className={`list-disc pl-5 text-sm text-gray-900 space-y-1.5 ${columns ? 'sm:columns-2' : ''}`}>
      {items.map((s) => <li key={s.hi}><Say t={s} /></li>)}
    </ul>
  );
}
