// The source icon beside a heading or value. It opens a panel that says how the
// value was reached, what in it is this app's own, and links to the pages where
// it can be checked. In the PDF it becomes a number that points to the source list.
import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ExternalLink, Info, X } from 'lucide-react';
import { t, tb } from '../i18n';
import type { Bi } from '../data/jyotishReadings';
import { getFieldDerivation } from '../data/fieldDerivations';
import { BASIS, DERIVATION_LINKS, FIELD_SOURCES, type Basis, type FieldSource } from '../data/fieldSources';
import type { SourceKind, SourceLink } from '../data/sources';

/** True inside the PDF, where a panel cannot open. */
export const PrintedSources = createContext(false);

/** Every key an icon can use, in the order the PDF numbers them. */
export const SOURCE_KEYS = [...Object.keys(DERIVATION_LINKS), ...Object.keys(FIELD_SOURCES)];
export const sourceNumber = (field: string) => SOURCE_KEYS.indexOf(field) + 1;

export interface ResolvedSource {
  label: string;
  how: string;
  formula?: string;
  meaning?: string;
  own?: string;
  /** Prose citation, for the entries that carry one. */
  cited?: string;
  basis: Basis;
  links: SourceLink[];
}

/** Everything known about a field, in the chosen language. */
export function resolveSource(field: string): ResolvedSource | null {
  const own = (FIELD_SOURCES as Record<string, FieldSource>)[field];
  if (own) return { label: tb(own.label), how: tb(own.how), own: own.own && tb(own.own), basis: own.basis, links: own.links };
  const d = getFieldDerivation(field);
  const links = DERIVATION_LINKS[field];
  if (!d || !links) return null;
  return { label: t(d.label), how: t(d.derivation), formula: d.formula && t(d.formula), meaning: t(d.analysis), cited: t(d.source), basis: d.basis, links };
}

const BASIS_STYLE: Record<Basis, string> = {
  ganita: 'bg-sky-100 text-sky-900', agama: 'bg-emerald-100 text-emerald-900', grantha: 'bg-indigo-100 text-indigo-900',
  sankalita: 'bg-amber-100 text-amber-900', shesh: 'bg-rose-100 text-rose-900',
};
export function BasisChip({ basis }: { basis: Basis }) {
  return <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${BASIS_STYLE[basis]}`} data-no-translate="">{tb(BASIS[basis].name)}</span>;
}

const KIND: Record<SourceKind, Bi> = {
  book: { hi: 'पुस्तक', en: 'Book' }, web: { hi: 'वेब पृष्ठ', en: 'Web page' }, code: { hi: 'गणना', en: 'Calculation' }, note: { hi: 'शोध-नोट', en: 'Research note' },
};
export function SourceLinks({ links, printed }: { links: SourceLink[]; printed?: boolean }) {
  return (
    <ul className={printed ? 'space-y-0.5' : 'space-y-1'} data-no-translate="">
      {links.map((l) => (
        <li key={l.url + l.where.en}>
          <a href={l.url} target="_blank" rel="noopener noreferrer"
            className={`inline-flex items-start gap-1.5 text-indigo-800 underline underline-offset-2 ${printed ? '' : 'py-1.5'}`}>
            {!printed && <ExternalLink className="w-4 h-4 mt-1 shrink-0" aria-hidden />}
            <span>{tb(l.title)}, {tb(l.where)}{(l.kind === 'note' || l.kind === 'code') && !printed ? ` (${tb(KIND[l.kind])})` : ''}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** A short reference beside one statement, such as "p. 257", straight to its page. */
export function PageLink({ link, children }: { link: SourceLink; children: React.ReactNode }) {
  return <a className="inline-block py-1 text-indigo-800 underline underline-offset-2 whitespace-nowrap" href={link.url} target="_blank" rel="noopener noreferrer" data-no-translate="">{children}</a>;
}

interface FieldInfoProps {
  /** Key into fieldSources.ts or fieldDerivations.ts. */
  field: string;
  /** Print the whole explanation in place. */
  forExport?: boolean;
  /** Pages for this one value, listed before the general ones. */
  extra?: SourceLink[];
  className?: string;
}

const WIDTH = 380;
const MARGIN = 12;

export default function FieldInfo({ field, forExport, extra = [], className = '' }: FieldInfoProps) {
  const [at, setAt] = useState<{ left: number; top?: number; bottom?: number; room: number } | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const printed = useContext(PrintedSources);
  const open = at !== null;

  useEffect(() => {
    if (!open) return;
    panel.current?.focus({ preventScroll: true });
    // A scroll still finishing when the icon is pressed must not close the panel.
    const since = Date.now();
    const down = (e: MouseEvent) => {
      const n = e.target as Node;
      if (!panel.current?.contains(n) && !button.current?.contains(n)) setAt(null);
    };
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setAt(null); button.current?.focus(); } };
    const away = (e: Event) => { if (Date.now() - since > 250 && !panel.current?.contains(e.target as Node)) setAt(null); };
    document.addEventListener('mousedown', down);
    document.addEventListener('keydown', key);
    window.addEventListener('resize', away);
    window.addEventListener('scroll', away, true);
    return () => {
      document.removeEventListener('mousedown', down);
      document.removeEventListener('keydown', key);
      window.removeEventListener('resize', away);
      window.removeEventListener('scroll', away, true);
    };
  }, [open]);

  const s = resolveSource(field);
  if (!s) return null;

  if (forExport) {
    return (
      <span className={`block w-full mt-2 font-normal rounded-lg border border-gray-200 bg-gray-50 p-3 text-xs text-gray-800 ${className}`} data-source={field}>
        <span className="flex items-center gap-2 mb-1"><strong data-no-translate="">{s.label}</strong> <BasisChip basis={s.basis} /></span>
        <span className="block" data-no-translate="">{s.how}</span>
        {s.formula && <span className="block mt-1 bg-white border border-gray-200 rounded px-2 py-1" data-no-translate="">{s.formula}</span>}
        {s.meaning && <span className="block mt-1" data-no-translate="">{s.meaning}</span>}
        <span className="block mt-1 text-gray-600">स्रोत सूची में क्रम {sourceNumber(field)}</span>
      </span>
    );
  }
  if (printed) return <sup className={`text-xs font-semibold ${className}`} data-source={field}>[{sourceNumber(field)}]</sup>;

  const toggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (open) return setAt(null);
    const r = button.current!.getBoundingClientRect();
    const width = Math.min(WIDTH, window.innerWidth - MARGIN * 2);
    const left = Math.max(MARGIN, Math.min(r.left + r.width / 2 - width / 2, window.innerWidth - width - MARGIN));
    const below = window.innerHeight - r.bottom - MARGIN * 2;
    const above = r.top - MARGIN * 2;
    setAt(below >= 320 || below >= above ? { left, top: r.bottom + 6, room: below } : { left, bottom: window.innerHeight - r.top + 6, room: above });
  };

  return (
    <span className={`inline-flex align-middle ${className}`} data-source={field}>
      <button ref={button} type="button" onClick={toggle} aria-expanded={open} aria-haspopup="dialog" aria-label={`${s.label}: ${t('स्रोत और विधि')}`} data-no-translate=""
        className="p-1.5 -m-1 rounded-full opacity-80 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-current">
        <Info className="w-[18px] h-[18px]" aria-hidden />
      </button>
      {open && createPortal(
        <div ref={panel} role="dialog" aria-label={s.label} tabIndex={-1} onClick={(e) => e.stopPropagation()}
          className="fixed z-[60] overflow-y-auto overscroll-contain rounded-2xl border border-gray-300 bg-white text-gray-800 shadow-xl p-4 text-left text-sm leading-relaxed outline-none"
          style={{ left: at.left, top: at.top, bottom: at.bottom, width: Math.min(WIDTH, window.innerWidth - MARGIN * 2), maxHeight: at.room }}>
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-bold text-base text-gray-900" data-no-translate="">{s.label}</p>
              <BasisChip basis={s.basis} />
            </div>
            <button type="button" className="p-2.5 -m-2" aria-label="बंद करें" onClick={() => setAt(null)}><X className="w-5 h-5" /></button>
          </div>
          <p className="mt-2" data-no-translate="">{s.how}</p>
          {s.formula && <p className="mt-2 rounded-lg bg-gray-100 px-2.5 py-1.5" data-no-translate="">{s.formula}</p>}
          {s.meaning && <p className="mt-2" data-no-translate="">{s.meaning}</p>}
          {s.own && <p className="mt-2"><strong>ऐप का अपना भाग: </strong><span data-no-translate="">{s.own}</span></p>}
          <p className="mt-3 font-bold text-gray-900">यहाँ जाँचें</p>
          <SourceLinks links={[...extra, ...s.links].filter((l, i, all) => all.findIndex((x) => x.url === l.url) === i)} />
          {s.cited && <p className="mt-2 text-gray-600"><span>उद्धरण: </span><span data-no-translate="">{s.cited}</span></p>}
          <p className="mt-2 text-gray-600" data-no-translate="">{tb(BASIS[s.basis].note)}</p>
        </div>, document.body)}
    </span>
  );
}

/** The numbered list the PDF ends with. */
export function SourceList() {
  return (
    <ol className="space-y-3 text-sm">
      {SOURCE_KEYS.map((k, i) => {
        const s = resolveSource(k)!;
        return (
          <li key={k} className="flex gap-3">
            <span className="font-bold w-8 shrink-0 text-right">{i + 1}.</span>
            <div className="min-w-0">
              <span className="font-bold text-gray-900 mr-2" data-no-translate="">{s.label}</span> <BasisChip basis={s.basis} />
              <SourceLinks links={s.links} printed />
            </div>
          </li>
        );
      })}
    </ol>
  );
}
