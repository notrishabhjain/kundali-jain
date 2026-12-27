// React's JSX runtime with one addition: text on its way into an HTML element
// goes through t(), which looks up the English when that is the language and
// settles on one set of digits. Components are written once, in Hindi.
import * as R from 'react/jsx-runtime';
import { t } from './index';

export type { JSX } from 'react';
export const Fragment = R.Fragment;

const ATTRS = ['title', 'placeholder', 'aria-label', 'alt', 'label'];

function children(c: unknown): unknown {
  if (typeof c === 'string') return t(c);
  if (!Array.isArray(c)) return c;
  // {n}{" वर्ष शेष"} reaches here in pieces; a phrase is looked up whole.
  const out: unknown[] = [];
  let run = '';
  let from = -1;
  const flush = () => {
    if (from >= 0) {
      out.push(t(run));
      // Keep the slot count, so sibling elements keep their positions.
      while (out.length < from + pieces) out.push(null);
    }
    run = ''; from = -1; pieces = 0;
  };
  let pieces = 0;
  c.forEach((x, i) => {
    if (typeof x === 'string' || typeof x === 'number') {
      if (from < 0) from = i;
      run += x; pieces++;
    } else { flush(); out.push(x); }
  });
  flush();
  return out;
}

function props(type: unknown, p: Record<string, unknown>): Record<string, unknown> {
  if (!p) return p;
  if (typeof type !== 'string' && type !== R.Fragment) return p;
  if (p['data-no-translate'] !== undefined) return p;
  const next: Record<string, unknown> = { ...p };
  if ('children' in p) next.children = children(p.children);
  for (const a of ATTRS) if (typeof p[a] === 'string') next[a] = t(p[a] as string);
  return next;
}

export const jsx = (type: never, p: never, key?: string) => R.jsx(type, props(type, p) as never, key);
export const jsxs = (type: never, p: never, key?: string) => R.jsxs(type, props(type, p) as never, key);
export const jsxDEV = jsx;
